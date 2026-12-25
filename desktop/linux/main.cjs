const { app, BrowserWindow, Menu, shell } = require("electron")
const { spawn } = require("node:child_process")
const fsSync = require("node:fs")
const fs = require("node:fs/promises")
const path = require("node:path")

const home = app.getPath("home")
app.setPath("userData", path.join(home, ".config", "OpenChatX"))
const runtimeRoot = app.isPackaged
  ? path.join(process.resourcesPath, "runtime")
  : path.resolve(__dirname, "../../dist-desktop/linux/runtime")
const configDirectory = path.join(app.getPath("userData"), "config")
const logsDirectory = path.join(app.getPath("userData"), "logs")
const configPath = path.join(configDirectory, "openchatx.toml")
const runtimeLogPath = path.join(logsDirectory, "runtime.log")
let backendProcess
let ownsBackend = false
let allowQuit = false
let window
let runtimePort = 8001

function log(message) {
  const line = `${new Date().toISOString()} ${message}\n`
  void fs.mkdir(logsDirectory, { recursive: true })
    .then(() => fs.appendFile(path.join(logsDirectory, "desktop.log"), line))
    .catch(() => undefined)
}

async function copyIfMissing(source, destination) {
  try {
    await fs.access(destination)
  } catch {
    await fs.mkdir(path.dirname(destination), { recursive: true })
    await fs.cp(source, destination, { recursive: true, errorOnExist: true, force: false })
  }
}

async function prepareUserFiles() {
  await fs.mkdir(configDirectory, { recursive: true, mode: 0o700 })
  await fs.mkdir(logsDirectory, { recursive: true, mode: 0o700 })
  await fs.mkdir(path.join(app.getPath("userData"), "tunnel-profiles"), { recursive: true, mode: 0o700 })
  await copyIfMissing(path.join(runtimeRoot, ".openchatx", "config.toml"), configPath)
  await copyIfMissing(path.join(runtimeRoot, "defaults", "mcp-servers.json"), path.join(configDirectory, "mcp-servers.json"))
  await copyIfMissing(path.join(runtimeRoot, "defaults", "subagents.json"), path.join(configDirectory, "subagents.json"))
  await copyIfMissing(path.join(runtimeRoot, "defaults", "toolboxes"), path.join(app.getPath("userData"), "toolboxes"))
  const config = await fs.readFile(configPath, "utf8")
  const portMatch = config.match(/^port\s*=\s*(\d+)/m)
  if (portMatch) runtimePort = Number(portMatch[1])
}

async function isRuntimeHealthy() {
  try {
    const response = await fetch(`http://127.0.0.1:${runtimePort}/healthz`, { signal: AbortSignal.timeout(1200) })
    return response.ok
  } catch {
    return false
  }
}

async function startRuntime() {
  if (await isRuntimeHealthy()) {
    log("Using an already-running local Runtime.")
    return
  }
  const nodeExecutable = path.join(runtimeRoot, "bin", "node")
  const entryPoint = path.join(runtimeRoot, "dist", "index.js")
  await fs.access(nodeExecutable)
  await fs.access(entryPoint)
  const environment = {
    ...process.env,
    OPENCHATX_PUBLIC_CONFIG: configPath,
    OPENCHATX_EXTERNAL_MCP_CONFIG: path.join(configDirectory, "mcp-servers.json"),
    OPENCHATX_SUBAGENT_CONFIG: path.join(configDirectory, "subagents.json"),
    OPENCHATX_TOOLBOX_ROOT: path.join(app.getPath("userData"), "toolboxes"),
    OPENCHATX_AUDIT_LOG: path.join(logsDirectory, "agent-commands.yaml"),
  }
  const runtimeLogFd = fsSync.openSync(runtimeLogPath, "a", 0o600)
  backendProcess = spawn(nodeExecutable, [entryPoint], {
    cwd: runtimeRoot,
    env: environment,
    detached: true,
    stdio: ["ignore", runtimeLogFd, runtimeLogFd],
  })
  backendProcess.once("error", (error) => log(`Runtime spawn error: ${error.message}`))
  backendProcess.once("exit", (code, signal) => {
    log(`Runtime exited code=${code} signal=${signal}`)
    backendProcess = undefined
    ownsBackend = false
  })
  backendProcess.once("close", () => fsSync.closeSync(runtimeLogFd))
  ownsBackend = true
  log(`Started local Runtime pid=${backendProcess.pid}`)
  const deadline = Date.now() + 90000
  while (Date.now() < deadline) {
    if (await isRuntimeHealthy()) return
    if (!backendProcess || backendProcess.exitCode !== null) break
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  throw new Error(`The local Runtime did not become healthy. Check ${runtimeLogPath} and desktop logs in ${logsDirectory}.`)
}

async function stopRuntime() {
  if (!ownsBackend || !backendProcess?.pid) return
  const pid = backendProcess.pid
  log(`Stopping local Runtime process group pid=${pid}`)
  try {
    process.kill(-pid, "SIGTERM")
  } catch (error) {
    if (error.code !== "ESRCH") log(`Could not stop Runtime cleanly: ${error.message}`)
  }
  const deadline = Date.now() + 5000
  while (Date.now() < deadline && backendProcess && backendProcess.exitCode === null) {
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
  if (backendProcess && backendProcess.exitCode === null) {
    try {
      process.kill(-pid, "SIGKILL")
    } catch (error) {
      if (error.code !== "ESRCH") log(`Could not force-stop Runtime: ${error.message}`)
    }
  }
  ownsBackend = false
}

function createMenu() {
  const template = [
    {
      label: "OpenChatX",
      submenu: [
        { label: "Open Logs Folder", click: () => shell.openPath(logsDirectory) },
        { type: "separator" },
        { role: "quit" },
      ],
    },
    { role: "editMenu" },
    { role: "viewMenu" },
    { role: "windowMenu" },
    {
      label: "Help",
      submenu: [
        { label: "Open Project on GitHub", click: () => shell.openExternal("https://github.com/WealthyV/openchatx-mcp") },
      ],
    },
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

function createWindow() {
  const icon = path.join(runtimeRoot, "ui", "public", "openchatx-mcp-icon.png")
  window = new BrowserWindow({
    width: 1360,
    height: 900,
    minWidth: 900,
    minHeight: 620,
    title: "OpenChatX",
    icon,
    backgroundColor: "#111827",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })
  window.webContents.setWindowOpenHandler(({ url }) => {
    openExternalUrl(url)
    return { action: "deny" }
  })
  window.webContents.on("will-navigate", (event, url) => {
    if (url.startsWith("data:text/html")) return
    if (url.startsWith(`http://127.0.0.1:${runtimePort}/`) || url.startsWith(`http://localhost:${runtimePort}/`)) return
    event.preventDefault()
    openExternalUrl(url)
  })
  window.on("closed", () => { window = undefined })
  return window
}

async function showStartupError(error) {
  log(`Startup failed: ${error.stack || error.message}`)
  if (!window || window.isDestroyed()) return
  const safeMessage = String(error.message).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])
  const safeLogsDirectory = String(logsDirectory).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])
  const html = `<!doctype html><html><meta charset="utf-8"><title>OpenChatX startup error</title><body style="font:16px system-ui;max-width:760px;margin:10vh auto;padding:24px;color:#e5e7eb;background:#111827"><h1>OpenChatX could not start</h1><p>${safeMessage}</p><p>Logs: <code>${safeLogsDirectory}</code></p><button onclick="location.reload()">Retry</button></body></html>`
  await window.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`)
}

function openExternalUrl(value) {
  try {
    const protocol = new URL(value).protocol
    if (protocol === "http:" || protocol === "https:" || protocol === "mailto:") {
      void shell.openExternal(value)
    }
  } catch {
    log(`Blocked invalid external URL: ${value}`)
  }
}

app.on("second-instance", () => {
  if (window) {
    if (window.isMinimized()) window.restore()
    window.focus()
  }
})

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  app.whenReady().then(async () => {
    createMenu()
    createWindow()
    try {
      await prepareUserFiles()
      await startRuntime()
      await window.loadURL(`http://127.0.0.1:${runtimePort}/ui/`)
    } catch (error) {
      await showStartupError(error)
    }
  })
}

app.on("window-all-closed", () => app.quit())
app.on("before-quit", (event) => {
  if (allowQuit) return
  event.preventDefault()
  void stopRuntime().finally(() => {
    allowQuit = true
    app.quit()
  })
})
