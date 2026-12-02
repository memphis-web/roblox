# Roblox 冒險島創客課（完整版：W1–W21）

國小高年級 Roblox Studio 遊戲設計課程互動教學網站。
網址（上傳並啟用 GitHub Pages 後）：https://memphis-web.github.io/Roblox/

## 網站內容

| 頁面 | 檔案 | 內容 |
| --- | --- | --- |
| 冒險島地圖 | index.html | 21 週島嶼地圖、徽章、每週單元清單 |
| 單元頁 | week.html?w=1 ～ 21 | 成品預告、學習目標、上課流程、步驟卡、程式碼卡、模擬實驗、三級任務、小 Bug 找錯、出口卡、課後練習、紙上設計單、名詞小字典 |
| 模擬實驗室 | lab.html | 24 個動畫模擬器 |
| 練習區 | practice.html | 每週課後練習與綜合複習 |
| 秘笈庫 | tips.html | 介面地圖、快捷鍵、存檔、安全守則、除錯清單、程式片段、小字典 |
| 教師頁 | teacher.html | 每週教學重點、卡關處理、課前準備、出口卡答案、投影片下載、可列印學習單 |
| 投影片 | pptx/W01.pptx ～ W21.pptx | 每週上課投影片（備忘稿附教學重點與答案） |

課程內容集中在 `js/data/weeks-1.js`（W1–6）、`weeks-2.js`（W7–11）、`weeks-3.js`（W12–16）、`weeks-4.js`（W17–21），要修改文字或題目改這四個檔即可。

## 上傳到 GitHub（網頁操作）

1. 登入 GitHub（帳號 memphis-web）→ 右上角 **＋** → **New repository**。
2. Repository name 輸入 **Roblox**（大小寫會影響網址），選 **Public**，按 **Create repository**。
3. 在新的儲存庫頁面點 **uploading an existing file**（或 **Add file → Upload files**）。
4. 打開解壓縮後的 `Roblox` 資料夾，**全選裡面所有檔案和資料夾**（css、img、js、pptx、vendor、各 .html、README.md），整批拖進上傳區。
   - 請拖「資料夾裡面的東西」，不要拖整個 Roblox 資料夾本身，否則網址會多一層。
   - `.nojekyll` 是隱藏檔，沒有傳上去也沒關係。
5. 等檔案清單出現後，下方按 **Commit changes**。
6. 到儲存庫的 **Settings → Pages**：Source 選 **Deploy from a branch**，Branch 選 **main**、資料夾 **/(root)** → **Save**。
7. 等 1–3 分鐘，重新整理 Pages 頁面，看到網址 `https://memphis-web.github.io/Roblox/` 就完成了。

### 已上傳過第一批，要更新成完整版
**Add file → Upload files**，把解壓縮後資料夾「裡面」的所有檔案和資料夾整批拖進去（同名檔會被覆蓋，新檔會新增）→ **Commit changes**。約 1–3 分鐘後網站會更新；若沒變化，按 Ctrl+F5 強制重新整理。

### 之後修改
**Add file → Upload files**，把新的或修改過的檔案拖進去（同名檔會被覆蓋）→ **Commit changes**。約 1–3 分鐘後網站會更新；若沒變化，按 Ctrl+F5 強制重新整理。

## 注意
- W16 課前：請先在 Studio 開啟官方「賽車（Racing）」範本，把賽車 Model 按右鍵「另存為檔案」成 `RaceCar.rbxm`，放到教室伺服器 `Roblox\共用素材\`，學生上課時「從檔案插入」。
- 學生的進度、徽章只存在該台電腦的瀏覽器（localStorage），不收集任何學生資料；換電腦或清除瀏覽資料就會歸零。
- 3D 模擬器（視角練習場、XYZ 座標）需要瀏覽器支援 WebGL，學校電腦若太舊可能無法顯示，其他模擬器不受影響。
- 本站為教學用途，與 Roblox 官方無關。
