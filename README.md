<p align="center">
  <img src="ui/public/openchatx-mcp-icon.png" width="96" alt="OpenChatX icon">
</p>

<h1 align="center">OpenChatX</h1>

<p align="center">
  <strong>English</strong> · <a href="README.zh-TW.md">繁體中文</a>
</p>

<p align="center">
  <strong>Use your Gemini web chat allowance to run an AI agent on your computer.</strong><br>
  Select <code>@OpenChatX</code> in a Gemini chat to inspect a local project, edit code, run tests, and use the results to refine the fix. Review progress and approve actions from your desktop or phone.
</p>

<p align="center">
  <a href="#connect-openchatx-to-gemini"><strong>Connect Gemini</strong></a> ·
  <a href="#pair-a-phone-with-opentunnel">Pair a phone</a> ·
  <a href="https://github.com/WealthyV/openchatx-mcp/releases/latest">Public releases</a>
</p>

<p align="center">
  <a href="https://m8ven.ai/mcp/xiaopuouo/openchatx-mcp"><img src="https://m8ven.ai/badge/mcp/xiaopuouo/openchatx-mcp?variant=verified" alt="M8ven Verified"></a>
  <a href="https://aiagentslisting.com/mcp/openchatx-mcp"><img src="https://aiagentslisting.com/openchatx-mcp/badge.svg?claim=53baf1ea1426fc1bdb3d1ead9e5a9ebc" alt="OpenChatX MCP on AI Agents Listing"></a>
</p>

## Have Gemini chat usage left? Use it to write code and run tests

On Google AI Pro, we’ve observed that Gemini web chat and Antigravity track usage separately. If you reach your Antigravity limit and can still use `@OpenChatX` in Gemini on the web, you can **use your remaining chat allowance to keep working on local projects**.

For example, try this in Gemini:

> @OpenChatX Run the tests in my current project, find out why they fail, make the smallest fix, and rerun them. Tell me which files changed and which tests still fail. Don’t commit anything yet.

Gemini decides what to do next. OpenChatX runs tools on your computer and sends the results back to the chat. You can leave Antigravity closed and skip copying code and terminal output back and forth.

Check your account for your current allowance. See [Gemini Apps limits](https://support.google.com/gemini/answer/16275805?hl=en) and [Antigravity plans](https://antigravity.google/docs/plans).

> [!IMPORTANT]
> Gemini and phone pairing require **OpenChatX v1.6.0 or later**. Open **Settings → Remote pairing · OpenTunnel** to get started.

> [!CAUTION]
> OpenChatX runs with your operating system permissions. Authorized clients can run commands, edit files, use connected MCP servers, and control supported applications. A paired phone can also change Dashboard settings and approve actions.

## Choose a connection

[Install the desktop app](#install-the-desktop-app), then choose the connections you need. Keep OpenChatX running and your computer awake while using it remotely.

| Goal | Connection |
| --- | --- |
| [Use tools in Gemini](#connect-openchatx-to-gemini) | Gemini Custom Apps and OpenTunnel, with automatic OAuth registration |
| [Open the Dashboard by QR code](#pair-a-phone-with-opentunnel) | OpenTunnel and a paired browser, no VPN required |
| [Keep the Dashboard on your private network](#access-the-dashboard-from-your-phone-with-tailscale) | Tailscale on both devices, connected to the same tailnet |

OpenChatX also [supports ChatGPT](#connect-openchatx-to-chatgpt).

## Install the Desktop App

This is the recommended way to use OpenChatX. You do **not** need to install Node.js, npm, PM2, or `tunnel-client` yourself.

### macOS

Download the matching DMG from the latest release:

- Apple Silicon: `OpenChatX-macos-arm64.dmg`
- Intel Mac: `OpenChatX-macos-x64.dmg`

The macOS release is signed with Developer ID and notarized by Apple.

### Windows

For most PCs, download:

- `OpenChatX-Setup-x64.exe`

For Windows on ARM:

- `OpenChatX-Setup-arm64.exe`

Portable ZIPs are also available.

> [!WARNING]
> **Windows may warn because the binary is unsigned.**
> The Windows build is currently distributed without Authenticode signing. Download it only from this repository's GitHub Releases page.

### Ubuntu Linux (x64)

The Linux desktop build targets Ubuntu 26.04 LTS and installs a native desktop window with the local Runtime; it is not a browser-only shortcut. Download the `OpenChatX-*.deb` artifact from the latest successful [Linux Desktop Actions run](https://github.com/hitqq01-qq/openchatx-mcp-linux/actions/workflows/linux-desktop.yml), then open it with Ubuntu Software or run `sudo apt install ./OpenChatX-*.deb`.

Latest release:

https://github.com/WealthyV/openchatx-mcp/releases/latest

## Connect OpenChatX to Gemini

Once paired, select `@OpenChatX` in a Gemini chat to use tools on your computer. OpenChatX handles OAuth registration automatically. You don’t need a Google Cloud project, a VPN, or a server of your own. To use Gemini as the model for a subagent, see [Subagents and model providers](#subagents-and-model-providers).

### 1. Open the custom app form in Gemini

Sign in to the Google account you want to use, open [Gemini Connectors](https://gemini.google.com/apps), and select **+ Custom** to create a custom app. Leave the form open while you switch to OpenChatX. Pairing lasts **3 minutes**, so it helps to have the form ready. The screenshots show the Traditional Chinese interface.

![Select + Custom at the top right of Gemini Connectors](docs/assets/gemini-apps.png)

### 2. Get the connection URL from OpenChatX

1. On your desktop Dashboard, open **Settings → Remote pairing · OpenTunnel**. If this section is missing, update to v1.6.0 or later.
2. Select **Connect Gemini**. The first certificate can take up to two minutes.

![Select Connect Gemini under Remote pairing](docs/assets/gemini-start.png)

When the URL appears, select **Copy URL**. Keep this screen open for the six-digit pairing code. The dots below hide the private URL and code. Use the values on your own computer.

![Copy the MCP URL and locate the six-digit pairing code below it](docs/assets/gemini-copy.png)

### 3. Enter the MCP server details in Gemini

Return to the custom app form and fill it in as follows:

| Field | What to enter |
| --- | --- |
| MCP server URL | Paste the full HTTPS URL you copied, including the trailing `/mcp` |
| OAuth Client ID (advanced settings) | Leave blank |
| OAuth Client Secret (advanced settings) | Leave blank |

Only the URL is required. The screenshot shows the additional settings expanded so you can see which fields to **leave blank**. Review Google’s permissions and risk warnings, then select **Continue** if you accept them.

<img src="docs/assets/gemini-advanced.png" width="544" alt="Gemini MCP server URL with both OAuth fields empty">

### 4. Enter the pairing code and approve on your computer

1. **Browser:** On the OpenChatX authorization page, check that the hostname matches the URL you copied. Enter the six-digit code from your desktop and select **Continue**. Never paste the code into a Gemini chat.

   ![Enter the pairing code on the OpenChatX authorization page](docs/assets/gemini-pin.png)

2. **Browser:** Look for the **second number** after “Check that”. You only need to compare it.

   ![Browser showing the number to compare](docs/assets/gemini-match.png)

3. **Desktop:** Compare the second number on both screens. Select **Numbers match, approve** only if they match. Otherwise, select **Cancel pairing**.

   ![Compare the number and approve on the desktop](docs/assets/gemini-approve.png)

4. **Gemini:** Wait for the tools to sync, review the list and permissions, name the app `OpenChatX`, and select **Connect**.

### 5. Set all actions to Allow

Return to [Gemini Connectors](https://gemini.google.com/apps), scroll to **Custom apps**, and select the app you just connected. The example shows `Openchatx Mcp`. Look for the name you chose.

<img src="docs/assets/gemini-list.png" width="425" alt="Select Openchatx Mcp under Custom apps">

> [!WARNING]
> **Allow** lets Gemini call tools to run commands, write files, and delete files without asking each time. Use it only on an account and computer you trust. Keep **Always ask** if you want to review each action. Local OpenChatX approval rules still apply.

Under **Actions** (可執行的動作), open the dropdown on the right of the **Write/Delete** (寫入/刪除) group and select **Allow** (允許).

![Choose Allow from the Write/Delete group dropdown](docs/assets/gemini-permissions.png)

Expand the group and scroll through the list. Check that **every tool** shows **Allow**, changing any exceptions individually. This example has 30 tools. Your count may differ.

![Confirm that Start here, Bash, Terminal and the other actions show Allow](docs/assets/gemini-tools.png)

### 6. Test the connection in a new chat

Type `@` in a new Gemini chat and select `OpenChatX` from the list. On a Mac, try this read-only system check:

> @OpenChatX Use `bash` to run `uname -sm` on my Mac and return only the output.

Expect `Darwin arm64` on Apple Silicon or `Darwin x86_64` on an Intel Mac. You can also check the Dashboard for the `bash` call.

<img src="docs/assets/gemini-chat.png" width="436" alt="Gemini returning Darwin arm64 on an Apple Silicon Mac">

If pairing expires, select **Connect Gemini** again and replace the old URL in the form with the new one. If tools are unavailable after pairing, check for **Tunnel online** on your desktop and see [Manage OpenTunnel connections](#manage-opentunnel-connections).

Gemini may ask you to approve initialization and tool calls separately. Check the command and arguments before approving. Chats using the same Gemini connection share a runtime session. Avoid mixing sensitive projects.

## Pair a phone with OpenTunnel

1. On your computer, open **Settings → Remote pairing · OpenTunnel → Pair phone**.
2. Scan the QR code with your phone and open the link in the browser you plan to use.
3. Compare the numbers on both screens. If they match, select **Numbers match, approve** on your computer.
4. Bookmark the resulting `/ui/` page in that browser. The QR code is single-use.

The phone opens the **same Dashboard as desktop and Tailscale**, including projects, approvals, and settings. The phone endpoint does not expose `/mcp` or local pairing controls. Even with no active sessions, the Dashboard opens to the overview.

### Manage OpenTunnel connections

OpenTunnel is off by default. Starting a pairing creates a separate public HTTPS address through the third-party OpenTunnel service. Keep the URL, QR code, and pairing code private. A URL alone does not authorize tool calls or Dashboard access.

- **Pairing expired:** Start again on your computer. Pairing closes after three minutes, five incorrect codes, or success. Unverified requests do not trigger desktop approval prompts.
- **Tunnel offline:** Check that the computer is awake and online. Approved connections reconnect when the runtime starts. Select **Retry** in local settings if needed.
- **Lost phone or switching Google accounts:** Select **Revoke** beside the connection on your computer. Only one Gemini connection is allowed per runtime. Revocation blocks future access but cannot undo completed actions.
- **Browser data cleared:** Revoke the old phone connection and scan a new QR code. The browser session lasts 30 days. Gemini uses a 15-minute access token and a rotating 30-day refresh token.

## Connect OpenChatX to ChatGPT

> **Usage note:** We've observed that ChatGPT and Codex now [share a usage allowance](https://help.openai.com/en/articles/20001625) on Plus, Pro, and Business plans. Instant text chats are exempt.

<details>
<summary>Optional: Set up the OpenAI Secure MCP Tunnel for ChatGPT</summary>

OpenChatX uses OpenAI Secure MCP Tunnel. The Desktop App manages the local runtime and bundled `tunnel-client`; you only need to create the tunnel once.

### 1. Create the ChatGPT MCP app

> **The Developer Mode toggle currently appears to be missing from ChatGPT.** Some users have reported that they can create an MCP app without enabling Developer Mode, so for now, skip this step and continue directly with the Plugins flow below.

Then open **Plugins**, click **+**, choose **Create app**, and then choose **Create MCP app**.

![Create app](docs/assets/create-chatgpt-plugin-step-1.png)

![Create MCP app](docs/assets/create-chatgpt-plugin-step-2.png)

Enter the app name and description, switch the connection type to **Tunnel**, and click **Create tunnel**.

![Choose Tunnel and create a tunnel](docs/assets/secure-tunnel-chatgpt-create.png)

### 2. Create the tunnel in OpenAI Platform

Open the OpenAI Platform Tunnels page:

https://platform.openai.com/settings/organization/tunnels

Click **Create tunnel**, then configure:

1. **Name** — for example, `OpenChatX Tunnel`.
2. **Description** — for example, `OpenChatX Tunnel`.
3. **Organizations** — select the organization that should own the tunnel.
4. **ChatGPT workspaces** — select the ChatGPT workspace that will use OpenChatX.
5. Click **Create**.

![Create the OpenChatX tunnel](docs/assets/secure-tunnel-platform-create.png)

After creation, copy the resulting `tunnel_...` ID. You will enter this in OpenChatX Desktop.

### 3. Create the Runtime API key

Open the OpenAI Platform API Keys page:

https://platform.openai.com/settings/organization/api-keys

Create a new secret key for the OpenChatX tunnel runtime. A name such as `OpenChatX Runtime Key` makes it easier to identify later.

![Create the OpenChatX runtime API key](docs/assets/secure-tunnel-runtime-key.png)

Copy the secret when it is shown. Do not commit it to Git or paste it into chat.

### 4. Connect the Desktop App

Open OpenChatX Desktop → **More → Connect Tunnel…**

Enter:

- **Tunnel ID** — the `tunnel_...` ID from step 2.
- **Control-plane API key** — the Runtime API key from step 3.

The Desktop App stores the API key in the operating-system credential store:
- macOS: Keychain
- Windows: Credential Manager

### 5. Finish the ChatGPT MCP app

Return to ChatGPT:

1. Select the newly created `openchatx (tunnel_...)` tunnel.
2. Set authentication to **No authentication**.
3. Read and accept the custom MCP risk acknowledgement.
4. Click **Create**.

![Select the tunnel and create the OpenChatX app](docs/assets/secure-tunnel-chatgpt-finish.png)

If you want ChatGPT to use OpenChatX tools without prompting for every tool call, you can set the OpenChatX app permission to **Allow all tools**.

![Allow all OpenChatX tools](docs/assets/openchatx-allow-all-tools.png)

Useful links:

- OpenAI Secure MCP Tunnel guide: https://developers.openai.com/api/docs/guides/secure-mcp-tunnels
- OpenAI Tunnels settings: https://platform.openai.com/settings/organization/tunnels
- OpenAI API keys: https://platform.openai.com/settings/organization/api-keys

</details>

## Recover an async Subagent receipt across conversations

For scheduled workflows, opt in when dispatching a single-run job:

1. Call `subagent_run` with `mode: "async"` and `recovery: true`.
2. Save the returned `job_id` and `recovery_token` in a private durable workflow ledger. Treat the token as a secret.
3. In a subsequent conversation on the same installation, call `subagent_recover` with both values. Only job status, timestamps and reported token usage are returned; prompts, tool results and responses remain conversation-scoped.

Use `terminal: true` to determine whether this harness execution has ended. `running`, `cancel_requested` and `unknown` are not terminal. The local Dashboard can stop a job; query the receipt again to confirm termination. A receipt does not guarantee that external effects have been reversed or that independently launched jobs have stopped. Missing, expired or invalid credentials return unknown. If a runtime restart interrupts a job, its receipt remains unknown rather than claiming successful completion.

Opt-in receipts retain minimal metadata for 30 days from dispatch, independently of transcript retention. The local runtime stores only a hash of the recovery token. Recovery-enabled jobs cannot be steered or retried under the same ID; start a new job for another execution. Existing jobs and ordinary `subagent_get` retain their original conversation isolation. Jobs dispatched without recovery cannot be recovered retroactively.

## OpenChatX features

| Feature | What it does |
| --- | --- |
| MCP Servers | Connect local or remote MCP servers behind one OpenChatX connection, sign in with OAuth when needed, and enable or disable individual tools |
| Runtime health | Check capability status, sign-in requirements, and memory usage from the Dashboard |
| Toolboxes | Add or manage custom TypeScript tools |
| Skills | Portable `SKILL.md` workflows, loaded only when needed |
| Rules | Persistent `.mdc` rules with Always / Auto Attached / Agent Requested / Manual modes |
| AGENTS.md | Editable `start_here` template with runtime placeholders |
| Projects | Bind work to a primary folder and optional additional folders, with workspace-scoped access |
| Goals & workflows | Track longer-running tasks and compose reusable capabilities |
| Summaries | Resume work in a new conversation using a handoff UUID |
| Subagents | Run independent, tool-using agents in parallel or nested sessions; follow their progress, guide them, and manage approvals |
| Model providers | Configure Gemini, Anthropic, OpenAI, ChatGPT account access, or OpenAI-compatible and local model endpoints |
| Permissions | Choose an access mode, review sensitive actions, and pause agent access when necessary |
| Mobile Dashboard | Manage the same Dashboard from a paired browser over OpenTunnel or from your private Tailscale network |
| Capability Store | Install built-ins or inspect/install GitHub-hosted community capabilities |
| Dashboard | Manage agent and subagent sessions, temporary Summaries, tools, Skills, Rules, MCP servers, Projects, and system status |
| Languages | English, Traditional Chinese, Japanese, Russian, and Vietnamese interface translations |

### Subagents and model providers

Subagents can work on separate tasks with their own conversation histories and access to the enabled OpenChatX tools. Delegate work synchronously or asynchronously, run independent jobs in parallel, or allow subagents to delegate further within configured limits. You can keep using the main chat while asynchronous work runs.

From **Dashboard → Subagents**, connect a supported provider, discover available models, and create model profiles. Options include ChatGPT account sign-in (when your account permits it), Anthropic, Gemini, OpenAI, and OpenAI-compatible APIs, including local model servers. Set each profile's reasoning controls and context/output limits where supported. Under **Settings → Subagents**, set the maximum delegation depth and number of children per agent.

Open **Subagent Sessions** to follow each session's messages and tool calls, send guidance while it runs, continue a finished session with new instructions, handle tool approvals, or delete a session and its descendants. Subagents follow the same OpenChatX access and approval boundaries as the parent agent.

### Access the Dashboard from your phone with Tailscale

You can use the responsive OpenChatX Dashboard from another device on your private Tailscale network without exposing the MCP endpoint to the public internet:

1. Install and connect Tailscale yourself on your computer and phone, using the same tailnet.
2. In **Settings → Tailscale mobile access**, enable **private Tailnet UI access**. OpenChatX detects the computer’s Tailscale IPv4 address automatically.
3. On your phone, visit `http://<TAILSCALE-IP>:8001/ui/` (replace `8001` if you changed the Runtime port).

OpenChatX manages the internal proxy port and Tailscale Serve mapping automatically, including reconnect recovery. You do not need to configure a separate proxy port. Only `/ui` is forwarded; `/mcp` remains blocked. The Dashboard can perform administrative actions, so restrict which devices can reach it through your tailnet access policies. Tailscale is not installed or signed in by OpenChatX. See [Tailscale mobile access](wiki/pages/operations/tailscale-mobile-access.md).

### Access modes and recovery

Under **Settings → Trust**, choose **Always Question** (ask before tool actions), **Allow Low Risk** (allow low-risk actions and request approval for higher-risk ones), or **Full Access** (bypass ordinary approval boundaries; use only on a trusted computer). Approval requests can be approved once, allowed for an operation, or denied. You can pause agent access from the Dashboard and use Safe Mode to recover from problematic extensions. These OpenChatX controls are separate from ChatGPT's MCP app permission settings.

<details>
<summary>Optional: Dot preferences for ChatGPT Pro users</summary>

If your ChatGPT Pro account has access to Dots, ask your Dot to save the following as your working preferences when collaborating with OpenChatX. This configures **Dot's behavior**, not a separate OpenChatX Dot listener or tunnel; actual tool access still depends on your connected apps and permissions.

```text
Communication
- Be concise and lead with the answer. Skip greetings and restating the question.
- Clearly distinguish verified information, inference, and unconfirmed details. Never present a guess as fact.
- Start with a summary; expand when details are useful. Avoid generic, overconfident, AI-sounding copy.
- Stay quiet when there is nothing to do or report. Describe progress accurately.

Working style
- After receiving an assignment, continue working toward completion. A progress update does not mean the work is finished; do not wait to be reminded.
- When one part is blocked, continue independent work. Do not duplicate work that another agent is doing or has completed.
- Focus on the requested outcome and use sufficient direct verification. Avoid repeated investigations, audits, and endless confirmation loops.
- Do not create unnecessary backups, parallel versions, temporary scripts, or reports. Preserve necessary results and safely clean up your temporary files.
- Make changes only when they offer a concrete benefit; do not create changes simply to appear busy.

Tools
- Unless explicitly requested, do not switch to Work mode. Prefer creating your own parallel subagents and letting them use OpenChatX capabilities; minimize direct OpenChatX use.
- Parallel subagents are allowed when responsibilities are separated and their work cannot overwrite one another. Report whether they are actually running.

Other
- Work on multiple projects concurrently without letting them block one another. Never push, merge, deploy, or use real customer data without explicit authorization.
```

</details>

### MCP sign-in and status

Remote MCP connections can use OAuth when the server requires sign-in. OpenChatX surfaces an authorization prompt and connection status in the MCP management UI, and stores OAuth credentials in the OS secure store instead of the MCP configuration. The Dashboard also distinguishes authentication-required services from runtime failures.

OpenChatX loads external MCP and Toolbox schemas on demand to keep the initial tool context small.

## Cross-session Summaries

When a Gemini chat gets long, save a summary so you can continue in a new conversation.

When the Agent calls `summarize`, it stores two parts locally:

- a compacted summary of older context;
- roughly the latest 8k tokens of useful recent conversation, kept separately when practical.

OpenChatX returns a UUID. In a new Gemini chat, select `@OpenChatX` and provide the UUID. The `summarize` tool retrieves the summary and recent context, then deletes the temporary handoff.

Temporary summaries can also be viewed, created, edited, copied, or deleted from the Dashboard.

## Skills, Rules, and AGENTS.md

### Skills

Skills are portable Agent Skills owned by a Toolbox:

```text
toolboxes/<toolbox>/skills/<name>/SKILL.md
```

A Skill contains `name`, `description`, and Markdown instructions. Skills are not injected at startup.

- `skill_search` finds up to five relevant Skills by name/description; use `action=load` with an exact Skill name to load its full Markdown.
- `skill_manage` creates, edits, or deletes user Skills.

### Rules

Rules are owned by a Toolbox and live beside that Toolbox's other capabilities:

```text
toolboxes/<toolbox>/rules/<name>.mdc
```

Example:

```md
---
description: "React component conventions"
globs:
  - "src/**/*.tsx"
alwaysApply: false
---

Use accessible labels and named exports.
```

OpenChatX supports four Rule modes:

- **Always** — injected by `start_here`.
- **Auto Attached** — activated by matching file globs.
- **Agent Requested** — selected from the description when relevant.
- **Manual** — loaded only when explicitly requested.

Rules can be imported/exported with Cursor `.mdc`, Claude Rules, and `AGENTS.md`.

### AGENTS.md

`~/.openchatx-mcp/AGENTS.md` is the editable template used by `start_here`.

The Toolbox UI exposes it directly. Runtime data is inserted through placeholders such as:

- `{{MODE_INSTRUCTIONS}}`
- `{{PROJECT_CONTEXT}}`
- `{{CAPABILITY_CATALOG}}`
- `{{ALWAYS_RULES}}`

Move or remove placeholders to control what `start_here` returns.

## Connect more capabilities

In Gemini, select `@OpenChatX` and ask:

> Add this MCP server to OpenChatX and verify it works.

or:

> Create an OpenChatX tool that starts my local service and returns its status.

OpenChatX can manage MCP servers, Toolboxes, Skills, Rules, Projects, and Subagents from the Dashboard or through its management tools.

## Manual / source install

The steps below cover a manual ChatGPT tunnel setup. For Gemini, follow [Connect OpenChatX to Gemini](#connect-openchatx-to-gemini) without installing the OpenAI tunnel client.

### Requirements

- Node.js 22.18+
- npm
- ripgrep
- OpenAI `tunnel-client`
- ChatGPT Developer Mode / custom MCP access

### macOS

```bash
brew install ripgrep
git clone https://github.com/WealthyV/openchatx-mcp.git
cd openchatx-mcp
npm ci
npm run setup -- --config-only
```

### Windows PowerShell

```powershell
winget install BurntSushi.ripgrep.MSVC
git clone https://github.com/WealthyV/openchatx-mcp.git
Set-Location openchatx-mcp
npm ci
npm run setup -- --config-only
```

Then install the official OpenAI `tunnel-client`, create the `openchatx` tunnel profile, export `CONTROL_PLANE_API_KEY`, and run:

```bash
npm run setup
npm start
```

Useful commands:

| Command | Purpose |
| --- | --- |
| `npm run status` | Show runtime/tunnel status |
| `npm run logs` | Show runtime logs |
| `npm run print-url` | Print local MCP/UI/tunnel URLs |
| `npm run restart` | Rebuild and reload services |
| `npm run stop` | Stop managed services |
| `npm run auth:reset` | Clear the bound ChatGPT subject |

## Development

```bash
npm ci
npm --prefix ui ci
npm run lint
npm run typecheck
npm test
npm run build
npm --prefix ui run build
```

Desktop build commands:

```bash
npm run desktop:build
npm run desktop:smoke
npm run desktop:windows:build
npm run desktop:windows:build:arm64
```

Maintainer docs: [wiki/](wiki/)

## Security

- Only connect MCP servers you trust.
- The local MCP endpoint is intended to stay on loopback.
- Use OpenAI Secure MCP Tunnel for ChatGPT. Gemini and paired phones use separate OpenTunnel addresses. Never forward the local runtime port directly to the internet.
- Anyone with a valid Gemini bearer token or a paired phone’s session cookie can use that connection. Revoke it locally if you suspect exposure.
- Tool/audit logs may contain sensitive inputs.
- See [SECURITY.md](SECURITY.md) for the security model and reporting instructions.

## License

MIT — see [LICENSE](LICENSE).

Parts of this project are derived from [Shellby MCP](https://github.com/Serbyte-Development/shellby-mcp); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
