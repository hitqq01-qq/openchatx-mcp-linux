<p align="center">
  <img src="ui/public/openchatx-mcp-icon.png" width="96" alt="OpenChatX icon">
</p>

<h1 align="center">OpenChatX</h1>

<p align="center">
  <a href="README.md">English</a> · <strong>繁體中文</strong>
</p>

<p align="center">
  <strong>用 Gemini 網頁版的聊天額度，讓 AI Agent 在你的電腦上完成工作。</strong><br>
  在 Gemini 對話中選擇 <code>@OpenChatX</code>，就能讓 Gemini 讀取本機專案、修改程式碼、執行測試，再根據結果繼續修正。你可以從電腦或手機查看進度、核准操作。
</p>

<p align="center">
  <a href="#連接到-gemini"><strong>連接 Gemini</strong></a> ·
  <a href="#用-opentunnel-配對手機">配對手機</a> ·
  <a href="https://github.com/WealthyV/openchatx-mcp/releases/latest">下載公開版</a>
</p>

## 聊天額度還有剩？用它來寫程式、跑測試

目前在 Google AI Pro 上觀察到，Gemini 網頁聊天與 Antigravity 的額度分開計算。即使 Antigravity 已達上限，只要 Gemini 網頁版仍能使用 `@OpenChatX`，你就能**用剩下的聊天額度繼續處理本機專案**。

例如，在 Gemini 輸入：

> @OpenChatX 請在目前專案跑測試，找出失敗原因，做最小修改後重跑。告訴我改了哪些檔案、還有哪些測試沒通過。先不要提交。

Gemini 負責決定下一步，OpenChatX 在你的電腦上執行工具，再把結果傳回對話。整個過程不必啟動 Antigravity，也不用來回複製程式碼和終端機輸出。

實際可用額度請以帳號顯示的用量為準。參考：[Gemini 使用限制](https://support.google.com/gemini/answer/16275805?hl=zh-Hant) · [Antigravity 方案說明](https://antigravity.google/docs/plans)

> [!IMPORTANT]
> 連接 Gemini 或掃碼配對手機需要 **OpenChatX v1.6.0 以上版本**。請在電腦上開啟 **設定 → 遠端配對 · OpenTunnel**。

> [!CAUTION]
> OpenChatX 使用你目前的作業系統帳號權限。授權後，Gemini 可以執行指令、編輯檔案、使用已連接的 MCP 伺服器，並控制支援的應用程式。配對的手機也能變更 Dashboard 設定和核准操作。

## 選擇連線方式

先[安裝桌面版](#安裝桌面版)，再依需求選擇連線方式，可同時使用。遠端操作時，請保持電腦喚醒並讓 OpenChatX 持續執行。

| 想做什麼 | 連線方式 |
| --- | --- |
| [在 Gemini 使用工具](#連接到-gemini) | Gemini 自訂應用程式搭配 OpenTunnel，自動註冊 OAuth |
| [用手機掃碼開啟 Dashboard](#用-opentunnel-配對手機) | 透過 OpenTunnel 配對手機瀏覽器，免裝 VPN |
| [只在私人網路使用 Dashboard](#用-tailscale-從手機開啟-dashboard) | 電腦和手機安裝 Tailscale，加入同一個 tailnet |

OpenChatX 也支援[連接 ChatGPT](#連接到-chatgpt)。

## 安裝桌面版

這是建議的使用方式。你**不需要**自己安裝 Node.js、npm、PM2 或 `tunnel-client`。

### macOS

到最新 Release 下載：

- Apple Silicon：`OpenChatX-macos-arm64.dmg`
- Intel Mac：`OpenChatX-macos-x64.dmg`

macOS Release 會使用 Developer ID 簽章並提交 Apple Notarization。

### Windows

一般 Windows 電腦下載：

- `OpenChatX-Setup-x64.exe`

Windows on ARM 下載：

- `OpenChatX-Setup-arm64.exe`

也有 Portable ZIP 可用。

> [!WARNING]
> **Windows may warn because the binary is unsigned.**
> 目前 Windows 版本沒有 Authenticode 簽章，因此 Windows 可能顯示 SmartScreen 警告。請只從本專案的 GitHub Releases 下載。

### Ubuntu Linux（x64）

Linux 桌面版以 Ubuntu 26.04 LTS 建置，提供原生桌面視窗與本機 Runtime，不是只在瀏覽器開啟的安裝方式。從 fork 的 [Linux Desktop Actions](https://github.com/hitqq01-qq/openchatx-mcp-linux/actions/workflows/linux-desktop.yml) 下載最新成功工作流程的 `OpenChatX-*.deb` artifact，再以軟體安裝程式開啟，或執行 `sudo apt install ./OpenChatX-*.deb`。

最新版：

https://github.com/WealthyV/openchatx-mcp/releases/latest

## 連接到 Gemini

完成配對後，就能在 Gemini 對話中選擇 `@OpenChatX`，使用電腦上的工具。OpenChatX 會自動註冊 OAuth，不必建立 Google Cloud 專案、安裝 VPN 或架設伺服器。若要讓子代理使用 Gemini 模型，請看[子代理與模型供應商](#subagents-與模型供應商)。

### 1. 先開啟 Gemini 自訂應用程式

用要連結的 Google 帳號開啟 [Gemini 連接器](https://gemini.google.com/apps)，按右上角「**＋ 自訂**」建立自訂應用程式。保留這個分頁，再回到電腦上的 OpenChatX。配對限時 **3 分鐘**，先開好表單可以節省時間。

![Gemini 連接器右上角的「＋ 自訂」](docs/assets/gemini-apps.png)

### 2. 在 OpenChatX 取得連線網址

1. 開啟桌面版 Dashboard → **設定 → 遠端配對 · OpenTunnel**。若找不到這個區塊，請更新至 v1.6.0 以上版本。
2. 按「**連接 Gemini**」。首次建立憑證可能需要兩分鐘。

![在遠端配對按「連接 Gemini」](docs/assets/gemini-start.png)

網址出現後按「**複製網址**」。保留這個畫面，稍後會用到六位數配對碼。下圖以圓點遮住私人網址和配對碼，請使用自己電腦上顯示的資料。

![複製 MCP 網址，記下下方六位數配對碼的位置](docs/assets/gemini-copy.png)

### 3. 在 Gemini 填入 MCP 伺服器資料

回到剛才的表單，依下表填寫：

| 欄位 | 填寫方式 |
| --- | --- |
| MCP 伺服器網址 | 貼上剛複製的完整 HTTPS 網址，保留結尾的 `/mcp` |
| OAuth Client ID（進階設定） | 留空 |
| OAuth Client Secret（進階設定） | 留空 |

只需填網址。下圖展開「其他設定」供對照，**用戶端 ID 和用戶端密鑰都留空**。閱讀 Google 顯示的權限與風險提示，確認接受後按「繼續」。

<img src="docs/assets/gemini-advanced.png" width="544" alt="Gemini MCP 伺服器網址與兩個留空的 OAuth 欄位">

### 4. 輸入配對碼，再回到桌面核准

1. **瀏覽器**：在 OpenChatX 授權頁確認網址列的網域與剛才複製的相同，再輸入桌面顯示的六位數配對碼，按 **Continue**。請勿把配對碼貼進 Gemini 對話。

   ![在 OpenChatX 授權頁輸入配對碼](docs/assets/gemini-pin.png)

2. **瀏覽器**：記下 `Check that` 後方的**第二組號碼**，這次只需核對。

   ![瀏覽器顯示待核對的號碼](docs/assets/gemini-match.png)

3. **桌面版**：核對兩邊的第二組號碼。一致才按「**號碼相同，允許**」。若不一致，請按「取消配對」。

   ![桌面版核對號碼與允許按鈕](docs/assets/gemini-approve.png)

4. **Gemini**：等工具清單同步完成，檢查工具與權限，將應用程式命名為 `OpenChatX`，按「**連結**」。

### 5. 將「可執行的動作」全部設為「允許」

回到 [Gemini 連接器](https://gemini.google.com/apps)，捲到「自訂應用程式」，點選剛連結的應用程式。圖中的名稱是 `Openchatx Mcp`，請以你剛才設定的名稱為準。

<img src="docs/assets/gemini-list.png" width="425" alt="點選自訂應用程式中的 Openchatx Mcp">

> [!WARNING]
> 選「允許」後，Gemini 可直接呼叫工具執行指令、寫入或刪除檔案，無須逐次詢問。只在你信任的帳號和電腦上開啟。若希望每次先確認，可保留「一律詢問」。OpenChatX 本機的審批設定仍然有效。

在「**可執行的動作**」找到「**寫入/刪除**」，按整組右側的下拉選單，選「**允許**」。

![從寫入或刪除群組的下拉選單選取允許](docs/assets/gemini-permissions.png)

展開群組，往下捲動，確認**每個工具**右側都顯示「允許」。如有例外，逐項改為「允許」。圖中的 30 是這次連結的工具數量，實際數量可能不同。

![展開群組，確認 Start here、Bash、Terminal 等動作都顯示允許](docs/assets/gemini-tools.png)

### 6. 在新對話測試連線

在 Gemini 新對話輸入 `@`，從清單選擇 `OpenChatX`。在 Mac 上可以試試這個只讀取系統資訊的指令：

> @OpenChatX 請用 `bash` 在我的 Mac 執行 `uname -sm`，只回覆指令輸出。

Apple Silicon Mac 的預期結果是 `Darwin arm64`，Intel Mac 則是 `Darwin x86_64`。也可以在 Dashboard 查看這次 `bash` 呼叫的執行紀錄。

<img src="docs/assets/gemini-chat.png" width="436" alt="Gemini 實測回覆 Darwin arm64">

若配對逾時，請在桌面重新按「連接 Gemini」，並用新網址取代表單中的舊網址。若已配對但工具無法使用，先確認桌面顯示「通道已連線」，再看[管理 OpenTunnel 連線](#管理-opentunnel-連線)。

Gemini 可能會分別詢問是否允許初始化和呼叫工具。每次允許前，請先核對指令和參數。同一組 Gemini 授權的對話共用一個 Runtime 工作階段，請避免在不同對話間混用敏感專案。

## 用 OpenTunnel 配對手機

1. 在電腦上開啟 **設定 → 遠端配對 · OpenTunnel → 配對手機**。
2. 用手機相機掃描 QR Code，選擇日後要使用的瀏覽器開啟連結。
3. 核對兩邊顯示的號碼。一致才在電腦按「號碼相同，允許」。
4. 配對成功後，將瀏覽器開啟的 `/ui/` 頁面加入書籤。QR Code 只能使用一次。

手機開啟的是**與桌面版、Tailscale 相同的 Dashboard**，可管理專案、核准操作和變更設定。即使目前沒有工作階段，也能直接進入總覽。手機入口不開放 `/mcp` 或本機配對管理功能。

### 管理 OpenTunnel 連線

OpenTunnel 預設關閉。每次開始配對，OpenChatX 會透過第三方 OpenTunnel 服務建立獨立的公開 HTTPS 網址。單憑網址無法呼叫工具或進入 Dashboard。請勿分享網址、QR Code 或配對碼。

- **配對逾時**：請在電腦重新開始。配對成功、超過 3 分鐘或輸錯 5 次，配對窗口就會關閉。未通過驗證的請求不會觸發桌面授權提示。
- **通道離線**：確認電腦已喚醒且能上網。Runtime 啟動時會自動恢復已授權的連線，必要時可在本機設定按「重試」。
- **手機遺失或要切換 Google 帳號**：在電腦上對該連線按「撤銷授權」。每個 Runtime 只允許一組 Gemini 授權。撤銷會阻止後續存取，無法復原已執行的操作。
- **已清除手機瀏覽器資料**：撤銷舊連線，再掃描新的 QR Code。手機瀏覽器授權有效 30 天。Gemini 存取權杖有效 15 分鐘，更新權杖每次輪替後有效 30 天。

## 連接到 ChatGPT

> **額度提醒：** 目前觀察到，Plus、Pro 和 Business 方案的 ChatGPT 與 Codex 已[共用使用額度](https://help.openai.com/en/articles/20001625)，Instant 純文字聊天不計入。

<details>
<summary>選用：為 ChatGPT 設定 OpenAI Secure MCP Tunnel</summary>

OpenChatX 使用 OpenAI Secure MCP Tunnel。Desktop App 已經內建本機 Runtime 與 `tunnel-client`，只需要設定一次 Tunnel。

### 1. 在 ChatGPT 建立 MCP App

> **目前 ChatGPT 裡的 Developer Mode 開關似乎已經不見了。** 有使用者回報，即使沒有開啟 Developer Mode 也可以直接建立 MCP App，所以目前請先跳過開啟 Developer Mode 這個階段，直接從下面的 Plugins 建立 MCP App 流程開始。

接著打開 **Plugins**，按 **+**，選 **Create app**，再選 **Create MCP app**。

![建立 App](docs/assets/create-chatgpt-plugin-step-1.png)

![建立 MCP App](docs/assets/create-chatgpt-plugin-step-2.png)

填入 App 名稱與說明，把 Connection Type 切成 **Tunnel**，然後按 **Create tunnel**。

![選擇 Tunnel 並建立 Tunnel](docs/assets/secure-tunnel-chatgpt-create.png)

### 2. 在 OpenAI Platform 建立 Tunnel

打開 OpenAI Platform 的 Tunnels 頁面：

https://platform.openai.com/settings/organization/tunnels

按右上角 **Create tunnel**，然後設定：

1. **Name** — 例如 `OpenChatX Tunnel`。
2. **Description** — 例如 `OpenChatX Tunnel`。
3. **Organizations** — 選擇要擁有這個 Tunnel 的 Organization。
4. **ChatGPT workspaces** — 選擇要使用 OpenChatX 的 ChatGPT Workspace。
5. 按 **Create**。

![建立 OpenChatX Tunnel](docs/assets/secure-tunnel-platform-create.png)

建立完成後，複製產生的 `tunnel_...` ID。等等要填進 OpenChatX Desktop。

### 3. 建立 Runtime API Key

打開 OpenAI Platform 的 API Keys 頁面：

https://platform.openai.com/settings/organization/api-keys

建立一把給 OpenChatX Tunnel Runtime 使用的 Secret Key。建議名稱用 `OpenChatX Runtime Key`，之後比較容易辨識。

![建立 OpenChatX Runtime API Key](docs/assets/secure-tunnel-runtime-key.png)

Secret 只會完整顯示一次，請先複製保存。不要 commit 到 Git，也不要貼進 ChatGPT 對話。

### 4. 在 Desktop App 連接 Tunnel

打開 OpenChatX Desktop → **More → Connect Tunnel…**

填入：

- **Tunnel ID** — 第 2 步取得的 `tunnel_...` ID。
- **Control-plane API key** — 第 3 步建立的 Runtime API Key。

Desktop App 會把 API Key 存在系統安全儲存區：
- macOS：Keychain
- Windows：Credential Manager

### 5. 回到 ChatGPT 完成 MCP App

回到 ChatGPT：

1. 選擇剛建立的 `openchatx (tunnel_...)` Tunnel。
2. Authentication 選 **No authentication**。
3. 閱讀並接受 Custom MCP 的風險提示。
4. 按 **Create** 完成建立。

![選擇 Tunnel 並建立 OpenChatX App](docs/assets/secure-tunnel-chatgpt-finish.png)

如果希望 ChatGPT 使用 OpenChatX Tools 時不要每次都詢問，也可以把 OpenChatX App 權限設成 **Allow all tools**。

![允許所有 OpenChatX Tools](docs/assets/openchatx-allow-all-tools.png)

相關連結：

- OpenAI Secure MCP Tunnel：https://developers.openai.com/api/docs/guides/secure-mcp-tunnels
- Tunnel 設定：https://platform.openai.com/settings/organization/tunnels
- API Keys：https://platform.openai.com/settings/organization/api-keys

</details>

## OpenChatX 提供什麼

| 功能 | 用途 |
| --- | --- |
| MCP Servers | 集中管理本機或遠端 MCP Server，支援 OAuth 登入，並可個別啟用或停用工具 |
| 系統健康狀態 | 從 Dashboard 查看能力狀態、登入需求及記憶體使用情況 |
| Toolboxes | 管理內建與自訂 TypeScript 工具 |
| Skills | 可攜的 `SKILL.md` 工作流程，需要時才載入 |
| Rules | `.mdc` 規則，支援 Always / Auto Attached / Agent Requested / Manual |
| AGENTS.md | 可直接編輯的 `start_here` Prompt 範本 |
| Projects | 綁定主要與附加資料夾，依 Workspace 權限界線存取 |
| Goals 與 Workflows | 追蹤較長時間的任務，組合可重複使用的工作流程 |
| Summaries | 用 UUID 在新對話中接續先前的工作 |
| Subagents | 平行或巢狀執行獨立 Agent，查看進度、補充指導並管理審批 |
| 模型供應商 | 設定 Gemini、Anthropic、OpenAI、ChatGPT 帳號、OpenAI 相容 API 或本地模型 |
| 權限管理 | 選擇存取模式、核准敏感操作，必要時暫停 Agent 存取 |
| 手機版 Dashboard | 透過 OpenTunnel 掃碼配對，或經私人 Tailscale 網路操作同一個 Dashboard |
| Capability Store | 安裝內建能力，或檢查後安裝 GitHub 社群能力 |
| Dashboard | 管理主代理與子代理的工作階段、暫存摘要、工具、Skills、Rules、MCP、專案與系統狀態 |
| 多語系 | 英文、繁體中文、日文、俄文與越南文介面翻譯 |

### Subagents 與模型供應商

Subagents 能各自保有對話與執行紀錄，並使用已啟用的 OpenChatX 工具。可以同步交辦、非同步執行多個任務，也能在設定的限制內繼續委派給下一層 Agent。非同步任務進行時，主對話仍可處理其他工作。

從 **Dashboard → Subagents** 連接供應商、探索可用模型並建立模型設定。支援符合帳號權限的 ChatGPT 登入、Anthropic、Gemini、OpenAI，以及 OpenAI 相容 API（包含本地模型）。可依模型能力設定 Thinking、Context Window 與輸出長度；到 **Settings → Subagents** 調整最大委派深度及每個 Agent 可建立的子代理數量。

在 **Subagent Sessions** 可以查看每個 Agent 的訊息與工具呼叫、執行進度，隨時補充指導、接續已完成的工作、處理工具審批，或刪除工作階段及其底下的子代理工作階段。子代理同樣受到 OpenChatX 的工具權限與審批規則約束。

### 用 Tailscale 從手機開啟 Dashboard

手機可透過私人 Tailscale 網路使用響應式 Dashboard，不必把 MCP 對外公開：

1. 自行在電腦與手機安裝 Tailscale，並連入同一個 tailnet。
2. 在 **設定 → Tailscale 手機存取** 勾選「啟用私人網路 UI 存取」。OpenChatX 會自動偵測電腦的 Tailscale IPv4。
3. 在手機開啟 `http://<TAILSCALE-IP>:8001/ui/`。若 Runtime 使用其他 Port，則將 `8001` 換成實際的 Runtime Port。

OpenChatX 會自動分配內部代理 Port、管理 Tailscale Serve 轉送並在失去連線後嘗試恢復，不需要另外設定代理 Port。遠端只開放 `/ui`，不開放 `/mcp`。由於 Dashboard 也能進行管理操作，請用 tailnet 存取規則限制可連線的裝置。OpenChatX 不會代替使用者安裝或登入 Tailscale。詳細步驟請看 [Tailscale 手機存取](wiki/pages/operations/tailscale-mobile-access.md)。

### 權限模式與復原

到 **Settings → Trust** 選擇 **Always Question**（執行操作前詢問）、**Allow Low Risk**（低風險操作可直接執行，較高風險操作需要審批）或 **Full Access**（略過一般審批限制，僅建議在可信任的電腦上使用）。審批可選單次允許、允許指定操作或拒絕。Dashboard 亦可暫停 Agent 存取，遇到擴充能力問題時可使用 Safe Mode 復原。這些權限與 ChatGPT MCP App 的授權是不同層次。

<details>
<summary>選用：ChatGPT Pro 使用者的 Dot 偏好設定</summary>

如果你的 ChatGPT Pro 帳號可以使用 Dots，建議請 Dot 將以下內容存成與 OpenChatX 協作時的使用者偏好。這是 **Dot 的工作方式建議**，不代表 OpenChatX 另有 Dot 專用 Listener 或 Tunnel；能使用哪些工具仍取決於實際連接與授權。

```text
溝通
- 精簡、先講答案，不要開場白或重述問題。
- 已驗證、推測和未確認的事要分清楚；不能把猜測當事實。
- 優先給摘要，需要細節時再展開；不要寫空泛、武斷或很有 AI 味的文案。
- 沒有需要處理或回報的事就保持安靜；進度要如實說明。

工作方式
- 交辦後持續推進，階段回報不等於全部完成，不要等你催才繼續。
- 一部分卡住時，繼續處理不受影響的部分；不要重複別人正在做或已做完的工作。
- 聚焦完成結果，用足夠的直接驗證即可，避免反覆調查、審查和為了確定而無限延伸。
- 不要無必要地建立備份、平行版本、暫存腳本或報告；保留必要成果，安全清理自己產生的暫存。
- 有明確收益才修改，不為了看起來有在工作而湊改動。

工具
- 除非用戶明確要求，否則不要切換 Work mode，應建立自己的可平行工作的subagent並讓他們使用OpenChatX來獲取能力，儘量不要自己使用OpenChatX。
- 可以多個 subagent 並行，但要分工、避免互相覆蓋，也要如實回報是否真的在工作。

其他
- 可並行處理多個專案，需避免互相卡住；不得擅自推送、合併、部署或使用真實客戶資料。
```

</details>

### MCP OAuth 登入與狀態

遠端 MCP Server 需要登入時可透過 OAuth 授權，OpenChatX 會在 MCP 管理介面顯示授權提示與連線狀態。OAuth 憑證儲存在作業系統的安全儲存區，不會寫入 MCP 設定檔。Dashboard 也會區分「需要登入」與 Runtime 本身的故障。

OpenChatX 會在需要時才載入外部 MCP 和 Toolbox 的工具定義，減少對話開始時占用的上下文。

## 跨對話 Summaries

Gemini 對話變長時，可以先儲存工作摘要，再到新對話接著做。

Agent 呼叫 `summarize` 時，OpenChatX 會在本機暫存兩部分：

- 較舊 Context 的壓縮摘要；
- 最近約 8k tokens 的有用對話，能保留原文時就另外保留。

OpenChatX 會回傳一個 UUID。在新的 Gemini 對話中選擇 `@OpenChatX`，貼上這個 UUID，`summarize` 就會取回摘要與最近的上下文。取回成功後，暫存摘要會自動刪除。

Dashboard 也可以直接查看、建立、編輯、複製 UUID 或刪除暫存摘要。

## Skills、Rules、AGENTS.md

### Skills

Skill 使用標準 Agent Skills 格式，並由 Toolbox 擁有：

```text
toolboxes/<toolbox>/skills/<name>/SKILL.md
```

Skill 只有 `name`、`description` 與 Markdown Instructions，不會在 Startup 預先注入。

- `skill_search`：依名稱與說明搜尋，最多回傳 5 個；選定後用 `action=load` 搭配完整 Skill 名稱載入 Markdown。
- `skill_manage`：新增、編輯、刪除 Skill。

### Rules

Rule 由 Toolbox 擁有，和該 Toolbox 的其他能力放在一起：

```text
toolboxes/<toolbox>/rules/<name>.mdc
```

例如：

```md
---
description: "React component conventions"
globs:
  - "src/**/*.tsx"
alwaysApply: false
---

Use accessible labels and named exports.
```

支援四種模式：

- **Always** — 由 `start_here` 自動注入。
- **Auto Attached** — 依 File Glob 自動套用。
- **Agent Requested** — Agent 依 description 判斷是否需要。
- **Manual** — 只有明確指定時才載入。

Rules 可以和 Cursor `.mdc`、Claude Rules、`AGENTS.md` 匯入 / 匯出。

### AGENTS.md

`~/.openchatx-mcp/AGENTS.md` 是 `start_here` 實際使用的可編輯範本。

工具箱 UI 可以直接編輯它。動態內容透過佔位符注入，例如：

- `{{MODE_INSTRUCTIONS}}`
- `{{PROJECT_CONTEXT}}`
- `{{CAPABILITY_CATALOG}}`
- `{{ALWAYS_RULES}}`

移動或刪除佔位符，就能直接控制 `start_here` 最後回傳的 Prompt。

## 連接更多能力

在 Gemini 選擇 `@OpenChatX`，然後輸入：

> 幫我把這個 MCP Server 加進 OpenChatX 並驗證能用。

或：

> 幫我做一個 OpenChatX Tool，可以啟動我的本機服務並回傳狀態。

你也可以從 Dashboard 手動管理 MCP Servers、Toolboxes、Skills、Rules、Projects 與 Subagents。

## 進階：不安裝 Desktop App

以下步驟適用於從原始碼手動設定 ChatGPT Tunnel。若要[連接 Gemini](#連接到-gemini)，不必安裝 OpenAI `tunnel-client`。

### 需求

- Node.js 22.18+
- npm
- ripgrep
- OpenAI `tunnel-client`
- ChatGPT Developer Mode / Custom MCP 權限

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

接著安裝官方 OpenAI `tunnel-client`、建立 `openchatx` Tunnel Profile、設定 `CONTROL_PLANE_API_KEY`，再執行：

```bash
npm run setup
npm start
```

常用指令：

| 指令 | 用途 |
| --- | --- |
| `npm run status` | 查看 Runtime / Tunnel 狀態 |
| `npm run logs` | 查看 Logs |
| `npm run print-url` | 顯示 MCP / UI / Tunnel URL |
| `npm run restart` | Rebuild 並重新載入 |
| `npm run stop` | 停止服務 |
| `npm run auth:reset` | 清除已綁定的 ChatGPT Subject |

## 開發

```bash
npm ci
npm --prefix ui ci
npm run lint
npm run typecheck
npm test
npm run build
npm --prefix ui run build
```

Desktop Build：

```bash
npm run desktop:build
npm run desktop:smoke
npm run desktop:windows:build
npm run desktop:windows:build:arm64
```

維護者文件：[wiki/](wiki/)

## 安全性

- 只連接你信任的 MCP Servers。
- Local MCP endpoint 應維持在 loopback。
- ChatGPT 使用 OpenAI Secure MCP Tunnel。Gemini 和配對手機各自使用獨立的 OpenTunnel 網址。請勿將本機 Runtime 連接埠直接轉發到公開網路。
- 取得有效 Gemini Bearer 權杖或已配對手機的 Session Cookie 的人也能使用該連線。若懷疑憑證外洩，請立即在本機撤銷授權。
- Tool / Audit Logs 可能包含敏感輸入。
- 詳細安全模型與回報方式請看 [SECURITY.md](SECURITY.md)。

## License

MIT — 詳見 [LICENSE](LICENSE)。

本專案部分程式碼衍生自 [Shellby MCP](https://github.com/Serbyte-Development/shellby-mcp)，詳見 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
