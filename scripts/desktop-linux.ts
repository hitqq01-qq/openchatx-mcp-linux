import { execFileSync } from "node:child_process"
import { chmod, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"

const repositoryRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const outputRoot = join(repositoryRoot, "dist-desktop")
const linuxRoot = join(outputRoot, "linux")
const runtimeRoot = join(linuxRoot, "runtime")
const runtimeBin = join(runtimeRoot, "bin")
const cacheRoot = join(outputRoot, "cache", "linux")
const nodeVersion = process.versions.node
const tunnelClientVersion = process.env.OPENCHATX_TUNNEL_CLIENT_VERSION?.trim() || "v0.0.22"

if (process.platform !== "linux") {
  throw new Error("OpenChatX Linux Desktop packaging must run on Linux.")
}
if (process.arch !== "x64") {
  throw new Error(
    `The first Linux Desktop build targets x64; current architecture is ${process.arch}.`
  )
}

await buildDesktop()

async function buildDesktop(): Promise<void> {
  run("npm", ["run", "build"])
  run("npm", ["--prefix", "ui", "run", "build"])
  await rm(linuxRoot, { recursive: true, force: true })
  await mkdir(runtimeBin, { recursive: true })
  await Promise.all([
    copyTree("dist", join(runtimeRoot, "dist")),
    copyTree("ui/dist", join(runtimeRoot, "ui/dist")),
    copyFile(
      "ui/public/openchatx-mcp-icon.png",
      join(runtimeRoot, "ui/public/openchatx-mcp-icon.png")
    ),
    copyTree("store", join(runtimeRoot, "store")),
    copyTree("src/tools/start-here/prompts", join(runtimeRoot, "src/tools/start-here/prompts")),
    copyFile(
      "src/tools/start-here/AGENTS.template.md",
      join(runtimeRoot, "src/tools/start-here/AGENTS.template.md")
    ),
    copyFile(
      "src/tools/start-here/AGENTS.migration-baseline.md",
      join(runtimeRoot, "src/tools/start-here/AGENTS.migration-baseline.md")
    ),
    copyTree("toolboxes", join(runtimeRoot, "defaults/toolboxes")),
    copyFile(
      "desktop/runtime-defaults/mcp-servers.json",
      join(runtimeRoot, "defaults/mcp-servers.json")
    ),
    copyFile(
      "desktop/runtime-defaults/subagents.json",
      join(runtimeRoot, "defaults/subagents.json")
    ),
  ])
  await writeRuntimePackageJson(join(runtimeRoot, "package.json"))
  await writeLinuxDesktopConfig(join(runtimeRoot, ".openchatx/config.toml"))
  await installRuntimeDependencies()
  const nodeExecutable = await ensureLinuxNode()
  await cp(nodeExecutable, join(runtimeBin, "node"))
  await chmod(join(runtimeBin, "node"), 0o755)
  const tunnelClient = await ensureLinuxTunnelClient()
  await cp(tunnelClient, join(runtimeBin, "tunnel-client"))
  await chmod(join(runtimeBin, "tunnel-client"), 0o755)
  run("npm", ["--prefix", "desktop/linux", "run", "package"])
}

async function writeRuntimePackageJson(destination: string): Promise<void> {
  const raw: unknown = JSON.parse(await readFile(join(repositoryRoot, "package.json"), "utf8"))
  if (!isRecord(raw) || !isRecord(raw.dependencies))
    throw new Error("package.json is missing dependencies.")
  const dependencies = Object.fromEntries(
    Object.entries(raw.dependencies).filter(([name]) => name !== "pm2")
  )
  await writeFile(
    destination,
    `${JSON.stringify(
      {
        name: raw.name,
        version: raw.version,
        private: true,
        type: "module",
        dependencies,
        overrides: raw.overrides,
      },
      null,
      2
    )}\n`,
    "utf8"
  )
}

async function writeLinuxDesktopConfig(destination: string): Promise<void> {
  await mkdir(dirname(destination), { recursive: true })
  await writeFile(
    destination,
    [
      'state_dir = "~/.openchatx-mcp"',
      "port = 8001",
      "",
      "[shell]",
      'path = "/bin/bash"',
      "rtk = false",
      "",
      "[tunnel]",
      'profile = "openchatx"',
      "health_port = 8080",
      "",
      "[tailnet_ui]",
      "enabled = false",
      'cli_path = ""',
      'socket_path = ""',
      "",
      "[mcp]",
      'tool_output = "compact"',
      "",
      "[tools]",
      "apply_patch = false",
      "",
    ].join("\n"),
    "utf8"
  )
}

async function installRuntimeDependencies(): Promise<void> {
  run("npm", ["install", "--omit=dev", "--no-audit", "--no-fund", "--no-package-lock"], {
    cwd: runtimeRoot,
  })
}

async function ensureLinuxNode(): Promise<string> {
  const folderName = `node-v${nodeVersion}-linux-x64`
  const extracted = join(cacheRoot, folderName)
  const executable = join(extracted, "bin/node")
  try {
    await readFile(executable)
    return executable
  } catch {
    // Download the official Linux Node.js distribution for the build architecture.
  }
  await mkdir(cacheRoot, { recursive: true })
  const archive = join(cacheRoot, `${folderName}.tar.gz`)
  run("curl", [
    "--fail",
    "--location",
    "--retry",
    "2",
    "--output",
    archive,
    `https://nodejs.org/dist/v${nodeVersion}/${folderName}.tar.gz`,
  ])
  run("tar", ["-xzf", archive, "-C", cacheRoot])
  return executable
}

async function ensureLinuxTunnelClient(): Promise<string> {
  const assetName = `tunnel-client-${tunnelClientVersion}-linux-amd64.zip`
  const releaseCache = join(cacheRoot, "tunnel-client", tunnelClientVersion)
  const extracted = join(releaseCache, "extracted")
  const executable = join(extracted, "tunnel-client")
  try {
    await readFile(executable)
    return executable
  } catch {
    // Download the pinned official Linux tunnel-client release.
  }
  await mkdir(extracted, { recursive: true })
  const archive = join(releaseCache, assetName)
  run("curl", [
    "--fail",
    "--location",
    "--retry",
    "2",
    "--output",
    archive,
    `https://github.com/openai/tunnel-client/releases/download/${tunnelClientVersion}/${assetName}`,
  ])
  run("unzip", ["-q", "-o", archive, "-d", extracted])
  await chmod(executable, 0o755)
  return executable
}

async function copyTree(source: string, destination: string): Promise<void> {
  await mkdir(dirname(destination), { recursive: true })
  await cp(join(repositoryRoot, source), destination, { recursive: true })
}

async function copyFile(source: string, destination: string): Promise<void> {
  await mkdir(dirname(destination), { recursive: true })
  await cp(join(repositoryRoot, source), destination)
}

function run(command: string, args: string[], options: { cwd?: string } = {}): void {
  execFileSync(command, args, { cwd: options.cwd ?? repositoryRoot, stdio: "inherit" })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}
