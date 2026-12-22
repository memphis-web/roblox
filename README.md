# Roblox 冒險島創客課・42 週版（第一批：W1–W11）

國小高年級 Roblox Studio 遊戲設計課程互動教學網站（上下學期共 42 週，每週 2 節 × 40 分鐘）。
網址（上傳並啟用 GitHub Pages 後）：https://memphis-web.github.io/Roblox/

> 目前是 **第一批**：上學期 W1–W11 全部開放（每週都有步驟卡、模擬實驗、三級任務、出口卡、課後練習、自學包與簡報）。W12 以後會顯示「製作中」，接著依序製作第二批 W12–21、第三批 W22–32、第四批 W33–42。

## 網站內容

| 頁面 | 檔案 | 內容 |
| --- | --- | --- |
| 冒險島地圖 | index.html | 上下學期切換、42 週單元地圖、徽章 |
| 單元頁 | week.html?w=1 … w=11 | 本週故事、學習目標、上課流程、**圖文步驟卡**、模擬實驗、三級任務、小 Bug 找錯、出口卡、三級課後練習、紙上設計單、名詞小字典、**請假自學包**、本週簡報下載 |
| 模擬實驗室 | lab.html | 動畫模擬器（已對應到新週次） |
| 練習區 | practice.html | 每週課後練習與綜合複習 |
| 秘笈庫 | tips.html | 新版 Studio 介面地圖、快捷鍵、存檔順序、安全守則、除錯清單 |
| 教師頁 | teacher.html | 完成碼核對、每週簡報下載、教學重點、常見狀況、任務參考答案、截圖替換說明 |
| 簡報 | pptx/W01.pptx … W11.pptx | 每週上課簡報（備忘稿附教學重點與答案） |

### 檔案結構

```
index.html  week.html  lab.html  practice.html  tips.html  teacher.html  README.md  .nojekyll
css/style.css
js/common.js       共用功能（題型、完成碼）
js/catalog.js      42 週目錄（標題、區域、生活情境）
js/studiomock.js   新版 Studio 介面示意圖產生器
js/stepcards.js    圖文步驟卡（播放操作、截圖替換、打勾記錄）
js/sims.js         模擬器
js/data/kit.js     示意圖共用設定（總管、屬性欄位順序）
js/data/w01.js … w11.js   每週內容，一週一個檔
vendor/three.min.js
pptx/W01.pptx … W11.pptx
img/w05/s01.png…   （選用）老師的實際截圖，有放才會顯示
```

## 先在自己電腦預覽（不用上傳）

把壓縮檔解壓縮，直接雙擊資料夾裡的 `index.html`，用 Chrome 或 Edge 開啟即可。所有功能都能在本機使用。

---

## 刪除舊版 21 週網站，換成新版 42 週網站

### 第 1 步：先備份舊版（建議）
1. 登入 GitHub（帳號 memphis-web），打開舊的 **Roblox** 儲存庫。
2. 按綠色的 **Code** 按鈕 → **Download ZIP**，存在電腦裡。萬一以後需要舊內容，還找得回來。

### 第 2 步：刪除舊儲存庫
1. 在 Roblox 儲存庫上方點 **Settings**（齒輪圖示）。
2. 捲到頁面最下方紅色的 **Danger Zone**，按 **Delete this repository**。
3. 依序按 **I want to delete this repository** → **I have read and understand these effects**。
4. 輸入框照畫面提示打 `memphis-web/Roblox`，按 **Delete this repository**。可能會要求再輸入一次 GitHub 密碼或驗證碼。
5. 刪除後舊網址會在幾分鐘內打不開，這是正常的。⚠️ 刪除後無法復原，請確定第 1 步已備份。

### 第 3 步：建立新的 Roblox 儲存庫
1. 右上角 **＋** → **New repository**。
2. Repository name 輸入 **Roblox**（大寫 R，大小寫會影響網址），選 **Public**，按 **Create repository**。

### 第 4 步：上傳新版檔案
1. 在新儲存庫頁面點 **uploading an existing file**。
2. 打開解壓縮後的 `Roblox` 資料夾，**全選裡面所有檔案和資料夾**，整批拖進上傳區。要拖「資料夾裡面的東西」，不要拖整個 Roblox 資料夾。
3. 等檔案清單全部出現，按綠色的 **Commit changes**。

### 第 5 步：開啟網站
1. **Settings → Pages**：Source 選 **Deploy from a branch**，Branch 選 **main**、資料夾 **/(root)**，按 **Save**。
2. 等 1–3 分鐘，打開 `https://memphis-web.github.io/Roblox/`，按 <kbd>Ctrl</kbd>+<kbd>F5</kbd>，看到「Roblox 冒險島創客課・42 週」就完成了。

### 已經上傳過試作版？這樣更新

如果之前已經照上面步驟換成新版（W5 試作版），**不用再刪除儲存庫**，直接照下面「之後每一批怎麼更新」做即可。

### 之後每一批怎麼更新

每一批會給一個新的壓縮檔，裡面是完整網站。到 Roblox 儲存庫 **Add file → Upload files**，把資料夾「裡面」的東西全部拖進去 → **Commit changes**，同名檔會被覆蓋、新檔會加入。1–3 分鐘後生效。

---

## 用自己的截圖替換示意圖（選用）

1. 在 Studio 照步驟操作，按 <kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> 截圖，存成 PNG。
2. 檔名用「s＋兩位數步驟編號」：第 5 週第 3 步 → `s03.png`。
3. 在儲存庫 **Add file → Upload files**，上傳時資料夾要放在 `img/w05/` 裡（電腦上先建 `img/w05/` 資料夾放好截圖，再把 `img` 整個拖進去）。
4. 網頁會自動顯示截圖，並出現「示意圖／實際截圖」切換鈕。截圖中若有學生帳號名稱請先打馬賽克。

## 請假自學完成碼

學生在單元頁「請假自學包」完成四項（步驟卡全部打勾、🟢 基礎任務檢核、出口卡全對、課後練習）並輸入座號後，會出現完成碼，例如 `W05-17-DA`。老師在教師頁貼上即可核對真偽。完成碼只能證明網頁上的自學流程，作品請另外檢查教室伺服器的 .rbxl 檔。

## 注意
- 學生的進度、徽章、座號只存在該台電腦的瀏覽器（localStorage），不收集任何學生資料；換電腦或清除瀏覽資料就會歸零。
- 步驟卡的圖是依教室電腦 Studio 繁體中文介面（2026 年 12 月）繪製的示意圖，與實際畫面可能有些微差異；Roblox 改版時會再更新。
- 3D 模擬器需要瀏覽器支援 WebGL。
- 本站為教學用途，與 Roblox 官方無關。
