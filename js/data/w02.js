/* W2 認識 Studio 新介面（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const BP = EX(["Camera", "Terrain", "SpawnLocation", "Baseplate"]);
  const STARS = EX(["Camera", "Terrain", "SpawnLocation", "Baseplate", "星星1", "星星2", "星星3"]);
  const BPP = PP({ BrickColor: ["Dark stone grey", "#636365"], Material: "Plastic", Name: "Baseplate", Size: "2048, 16, 2048", Anchored: true }, ["BrickColor", "Material", "Transparency", "Name", "Size", "Anchored"]);
  (root.WEEKS = root.WEEKS || []).push({
    w: 2, sem: 1, unit: "A 認識 Studio", icon: "🧭", color: "#2E9CCA",
    title: "認識 Studio 新介面",
    zone: "出發碼頭", life: "第一次開電腦教室",
    story: "渡輪靠岸了！眼前是一大片空地，這就是我們整學年要打造的「冒險島」。開工前，建築師要先認識工具箱裡每樣工具放在哪裡，還要學會在 3D 世界裡自由飛行，才能從各種角度看自己的作品。",
    product: "建立整學年的作品「冒險島_座號」，並完成視角尋寶",
    goals: [
      "用 Baseplate 範本建立「冒險島_座號」，並儲存到 Roblox",
      "說出選單列、測試控制、分頁與工具列、3D 視窗、總管、屬性、輸出的位置與用途",
      "視窗不見時，會用首頁的「總管」「屬性」按鈕或「視窗」選單找回來",
      "會用右鍵拖曳、滾輪、W A S D、Q E 控制視角，並用 F 聚焦選取的物件",
      "會用總管的搜尋框快速找到物件"
    ],
    lesson1: [
      { t: "0–5", d: "故事：上岸了！認識冒險島" },
      { t: "5–15", d: "步驟卡 1–2：建立冒險島並第一次存檔" },
      { t: "15–30", d: "步驟卡 3–8：介面地圖、總管、屬性、找回視窗" },
      { t: "30–40", d: "模擬器「視角操作練習場」找 3 顆星星" }
    ],
    lesson2: [
      { t: "0–15", d: "步驟卡 9–11：視角操作、F 聚焦、總管搜尋" },
      { t: "15–33", d: "三級任務：🟢 視角尋寶 → 🟡 搜尋＋F 找星星 → 🔴 計時挑戰" },
      { t: "33–40", d: "出口卡＋關閉尋寶地圖（不要存檔）" }
    ],
    steps: [
      { part: 1, title: "用 Baseplate 範本建立新作品",
        mock: { scene: "templates", focus: [{ t: "start", id: "範本" }, { t: "tpl", id: "Baseplate" }] },
        acts: [{ d: "開始畫面點左邊的 <b>範本</b>", f: 0 }, { d: "點第一個 <b>Baseplate</b>（一片灰色地板的空白世界）", f: 1 }],
        see: "打開一個有灰色格子地板和白色出生點的世界。",
        ifnot: "點成 Classic Baseplate 也沒關係，兩個都是空白地板；照下一步存檔即可。",
        tip: "Baseplate＝底板。整學年都在這一片地上蓋冒險島。" },
      { part: 1, title: "第一次存檔：取名「冒險島_座號」",
        mock: { scene: "baseplate", spawn: [280, 330], open: "File", explorer: BP, place: "Place1", focus: [{ t: "menu", id: "File" }, { t: "item", id: "儲存到 Roblox" }] },
        acts: [{ d: "點 <b>檔案</b>", f: 0 }, { d: "選 <b>儲存到 Roblox</b>，第一次會要你取名，打 <code>冒險島_座號</code>（例如 冒險島_17），按儲存", f: 1 }],
        see: "視窗最上方的標題變成「冒險島_17 - Roblox Studio」。",
        ifnot: "沒有跳出取名視窗？改選「儲存至 Roblox 為」。",
        tip: "這個作品要用一整個學年，名稱一定要正確，下次才能在「近期」找到它。" },
      { part: 1, title: "介面地圖①：最上面兩排",
        mock: { scene: "baseplate", spawn: [280, 330], explorer: BP, focus: [{ t: "menu", id: "File" }, { t: "testmode" }, { t: "tab", id: "Home" }, { t: "tool", id: "Move" }] },
        acts: [{ d: "<b>選單列</b>：檔案、編輯、檢視、外掛程式、測試、視窗、說明", f: 0 }, { d: "<b>測試控制</b>：測試選單、播放、暫停、停止", f: 1 }, { d: "<b>分頁</b>：首頁、虛擬人偶、UI、指令碼、模型、外掛程式", f: 2 }, { d: "<b>工具列</b>：分頁下面那一排按鈕，換分頁就換一組工具", f: 3 }],
        see: "點「模型」分頁，工具列換成另一組按鈕；再點回「首頁」。",
        ifnot: "分頁的字太小看不清楚？把 Studio 視窗放到最大。",
        tip: "這學期大部分時間都用「首頁」分頁。" },
      { part: 1, title: "介面地圖②：總管",
        mock: { scene: "baseplate", spawn: [280, 330], explorer: BP, focus: [{ t: "explorer", id: "Workspace" }, { t: "explorer", id: "SpawnLocation" }, { t: "explorer", id: "Players" }] },
        acts: [{ d: "<b>Workspace</b>：3D 世界裡看得到的東西都在這裡", f: 0 }, { d: "點 Workspace 左邊的小箭頭，看到 <b>SpawnLocation</b>、<b>Baseplate</b>", f: 1 }, { d: "下面的 Players、Lighting……是遊戲的其他設定，之後才會用到", f: 2 }],
        see: "總管像一棵樹，Workspace 展開後列出地板和出生點。",
        ifnot: "清單沒有展開？點 Workspace 前面的 ▸，變成 ▾ 就展開了。",
        tip: "總管＝作品的「目錄」，找東西、改名字、之後放程式都靠它。" },
      { part: 1, title: "介面地圖③：屬性",
        mock: { scene: "baseplate", spawn: [280, 330], explorer: BP, select: "Baseplate", props: BPP, focus: [{ t: "explorer", id: "Baseplate" }, { t: "phead", id: "外觀" }, { t: "prop", id: "Size" }] },
        acts: [{ d: "在總管點 <b>Baseplate</b>", f: 0 }, { d: "看屬性視窗：設定分成<b>外觀</b>、<b>資料</b>、<b>轉換</b>……等分類", f: 1 }, { d: "找到 <b>Size</b>，看看地板有多大", f: 2 }],
        see: "屬性標題變成「屬性：Part \"Baseplate\"」，Size 是 2048, 16, 2048。",
        ifnot: "屬性視窗是空的？表示還沒選取任何東西，先在總管點一下 Baseplate。",
        tip: "屬性名稱在中文介面仍是英文，例如 Size（大小）、Material（材質）。" },
      { part: 1, title: "視窗不見了？用首頁按鈕找回來",
        mock: { scene: "baseplate", spawn: [280, 330], explorer: BP, focus: [{ t: "tool", id: "Explorer" }, { t: "tool", id: "Properties" }, { t: "tool", id: "Toolbox" }] },
        acts: [{ d: "首頁最右邊的 <b>總管</b> 按鈕：打開／關閉總管", f: 0 }, { d: "<b>屬性</b> 按鈕：打開／關閉屬性", f: 1 }, { d: "<b>工具箱</b> 按鈕：打開／關閉工具箱", f: 2 }],
        see: "按一下屬性按鈕，屬性視窗消失；再按一下，又出現了。",
        ifnot: "按了沒反應？確認上方是「首頁」分頁。",
        tip: "不小心按到視窗右上角的 ✕ 很常見，記得這三個按鈕就不怕。" },
      { part: 1, title: "或用「視窗」選單找回來",
        mock: { scene: "baseplate", spawn: [280, 330], open: "Window", explorer: BP, focus: [{ t: "menu", id: "Window" }, { t: "item", id: "輸出" }, { t: "item", id: "重置佈局" }] },
        acts: [{ d: "點最上方的 <b>視窗</b>", f: 0 }, { d: "有打勾的視窗就是開著的；點 <b>輸出</b> 把輸出視窗打開", f: 1 }, { d: "畫面亂掉時，點 <b>重置佈局</b> 回到原本的樣子", f: 2 }],
        see: "3D 視窗下方出現「輸出」視窗。",
        ifnot: "重置佈局後視窗位置不一樣？那就是 Studio 預設的位置，沒關係。",
        tip: "輸出視窗會顯示訊息和錯誤，第 7 週寫程式時很重要。" },
      { part: 1, title: "視角操作：飛起來看世界",
        mock: { scene: "baseplate", spawn: [280, 330], explorer: BP, note: "右鍵拖曳 轉頭｜滾輪 拉近拉遠｜W A S D 前後左右｜Q E 下降上升", focus: [{ rect: [30, 110, 640, 330] }] },
        acts: [{ d: "先點一下 3D 視窗，然後：按住<b>右鍵拖曳</b>轉頭、<b>滾輪</b>拉近拉遠、<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 前後左右、<kbd>Q</kbd><kbd>E</kbd> 下降上升", f: 0 }],
        see: "你可以飛到出生點的正上方往下看。",
        ifnot: "按 W 沒有前進？要先用滑鼠點一下 3D 視窗；或是你正在按住別的鍵。",
        tip: "先在網頁的「視角操作練習場」練習，再到 Studio 試，會更快上手。" },
      { part: 1, title: "迷路了？選取物件按 F",
        mock: { scene: "baseplate", spawn: [280, 330], explorer: BP, select: "SpawnLocation", selClass: "SpawnLocation", focus: [{ t: "explorer", id: "SpawnLocation" }, { rect: [286, 312, 160, 84] }] },
        acts: [{ d: "在總管點 <b>SpawnLocation</b>", f: 0 }, { d: "把滑鼠移到 3D 視窗，按 <kbd>F</kbd>，視角會飛到出生點前面", f: 1 }],
        see: "視角一下子就對準白色出生點。",
        ifnot: "按 F 沒動？滑鼠要在 3D 視窗上，而且要先選取物件。",
        tip: "右鍵選單裡的「縮放為」也是同樣的功能，快捷鍵就是 F。" },
      { part: 1, title: "用總管搜尋找東西",
        mock: { scene: "baseplate", spawn: [280, 330], explorer: BP, focus: [{ t: "expsearch" }] },
        acts: [{ d: "點總管上方的「<b>搜尋</b>」框，打 <code>Spawn</code>，清單只剩下名字有 Spawn 的物件", f: 0 }],
        see: "總管只顯示 SpawnLocation；把字刪掉就恢復完整清單。",
        ifnot: "搜尋不到？檢查英文有沒有打錯，大小寫沒關係。",
        tip: "作品越做越大時，搜尋比一個一個找快很多。" },
      { part: 1, title: "存檔：雲端＋教室伺服器",
        mock: { scene: "baseplate", spawn: [280, 330], open: "File", explorer: BP, focus: [{ t: "item", id: "儲存到 Roblox" }, { t: "item", id: "下載複本" }] },
        acts: [{ d: "<b>檔案 → 儲存到 Roblox</b>", f: 0 }, { d: "<b>檔案 → 下載複本</b>，存到 <code>Roblox\\班級\\座號_姓名</code>，檔名 <code>W02_座號_姓名</code>", f: 1 }],
        see: "雲端和教室伺服器各有一份冒險島。",
        ifnot: "找不到伺服器資料夾？先存到桌面，請老師協助搬移。",
        tip: "每週下課前都做這兩步：先雲端，再下載複本。" },
      /* ---------- 第 2 節 ---------- */
      { part: 2, tier: "g", title: "🟢 視角尋寶：只用視角找星星",
        mock: { scene: "baseplate", spawn: [100, 380], stars: [[520, 170], [300, 220], [610, 330]], open: "File", explorer: STARS, place: "視角尋寶", focus: [{ t: "item", id: "從檔案開啟" }, { t: "star", id: 1 }] },
        acts: [{ d: "<b>檔案 → 從檔案開啟</b>，到教室伺服器打開老師的「視角尋寶.rbxl」", f: 0 }, { d: "只用右鍵、滾輪、W A S D、Q E 飛去找黃色星星（共 5 顆），找到就記在學習單", f: 1 }],
        see: "學習單上記錄了找到的星星位置。",
        ifnot: "飛太遠回不來？選 SpawnLocation 按 F 回到出生點。",
        tip: "這是老師的檔案，玩完直接關閉，不要存檔。" },
      { part: 2, tier: "y", title: "🟡 搜尋＋F：三秒找到星星",
        mock: { scene: "baseplate", spawn: [100, 380], stars: [[520, 170], [300, 220], [610, 330]], explorer: STARS, select: "星星2", place: "視角尋寶", focus: [{ t: "expsearch" }, { t: "explorer", id: "星星2" }, { t: "star", id: 2 }] },
        acts: [{ d: "在總管搜尋框打 <code>星星</code>", f: 0 }, { d: "點其中一顆", f: 1 }, { d: "滑鼠移到 3D 視窗按 <kbd>F</kbd>", f: 2 }],
        see: "視角直接飛到那顆星星前面。",
        ifnot: "搜尋結果是空的？確認打開的是「視角尋寶」檔案。",
        tip: "比一比：用視角慢慢找，和用搜尋＋F，哪個快？" },
      { part: 2, tier: "r", title: "🔴 計時挑戰：重置佈局後救回畫面",
        mock: { scene: "baseplate", spawn: [100, 380], explorer: BP, open: "Window", focus: [{ t: "item", id: "重置佈局" }, { t: "item", id: "總管" }] },
        acts: [{ d: "請同學幫你關掉總管和屬性，然後計時：用「視窗」選單或首頁按鈕把它們找回來", f: 0 }, { d: "挑戰 10 秒內恢復；最後試一次「重置佈局」", f: 1 }],
        see: "總管、屬性、輸出都回到畫面上。",
        ifnot: "還是找不到？到視窗選單看看哪些沒有打勾。",
        tip: "會自己修好畫面，就不怕不小心按錯。" }
    ],
    codes: [],
    tasks: {
      green: { title: "視角尋寶", goal: "只用視角操作，在老師的尋寶地圖找到星星，記錄位置。", hints: ["右鍵拖曳轉頭、滾輪拉近", "迷路就選 SpawnLocation 按 F"], check: ["冒險島_座號已儲存到 Roblox", "會用右鍵、滾輪、WASD、QE 移動視角", "至少找到 3 顆星星", "會用 F 聚焦", "下載複本 W02 檔到教室伺服器"] },
      yellow: { title: "搜尋＋F", goal: "用總管搜尋和 F 鍵，3 秒內飛到指定的星星。", hints: ["搜尋框在總管最上面", "滑鼠要在 3D 視窗上再按 F"], check: ["會用總管搜尋", "會用 F 聚焦到搜尋結果"] },
      red: { title: "救回畫面", goal: "總管和屬性被關掉後，10 秒內找回來。", hints: ["首頁最右邊有總管、屬性按鈕", "視窗選單裡有打勾的才是開著的"], check: ["10 秒內找回總管和屬性", "會用重置佈局"] }
    },
    bug: {
      intro: "小 Bug 整理了視角操作的筆記，其中一行寫錯了，是哪一行？",
      code: "按住右鍵拖曳：轉動視角\n滾輪：左右移動\nW A S D：前後左右飛\nQ / E：下降 / 上升\n選取物件後按 F：飛到物件前面",
      line: 2, lang: "text",
      explain: "滾輪是拉近、拉遠，左右移動要用 A 和 D。"
    },
    exit: [
      { q: "不小心把總管關掉了，最快的找回方法是？", o: ["重新開機", "按首頁最右邊的「總管」按鈕", "重新建立一個新作品", "按播放鍵"], a: 1, e: "首頁的總管、屬性按鈕，或「視窗」選單都能找回來。" },
      { q: "選好一個物件後，想讓視角飛到它前面，要按哪個鍵？", o: ["F", "Q", "Delete", "空白鍵"], a: 0, e: "F＝聚焦（右鍵選單的「縮放為」）。" },
      { q: "整學年的作品「冒險島」第一次存檔，要選哪一個？", o: ["下載複本", "匯出為 .obj", "儲存到 Roblox", "發佈"], a: 2, e: "先儲存到 Roblox 並取名；下載複本是另外存一份備份。" }
    ],
    practice: {
      basic: [
        { type: "tf", q: "按住滑鼠右鍵拖曳，可以轉動 3D 視窗的視角。", a: true, e: "右鍵拖曳＝轉頭看四周。" },
        { type: "click", q: "在圖上點出可以打開或關閉「屬性」視窗的按鈕。", mock: { scene: "baseplate", spawn: [280, 330], explorer: BP }, ans: { t: "tool", id: "Properties" }, e: "首頁最右邊那組按鈕裡的「屬性」。" },
        { type: "mc", q: "總管裡的 Workspace 放的是什麼？", o: ["3D 世界裡看得到的東西", "玩家的帳號密碼", "電腦的檔案", "聊天紀錄"], a: 0, e: "地板、出生點、之後蓋的房子都在 Workspace。" }
      ],
      advanced: [
        { type: "click", q: "輸出視窗不見了。打開「視窗」選單後，要點圖上哪一項？", mock: { scene: "baseplate", spawn: [280, 330], open: "Window", explorer: BP }, ans: { t: "item", id: "輸出" }, e: "視窗選單裡的「輸出」。" },
        { type: "match", q: "把操作和效果配對", pairs: [["滾輪", "拉近、拉遠"], ["Q / E", "下降、上升"], ["右鍵拖曳", "轉動視角"], ["F", "飛到選取的物件前面"]] },
        { type: "predict", q: "滑鼠游標放在總管上（不是 3D 視窗），然後按 W，會發生什麼事？", o: ["視角往前飛", "視角不會動，因為鍵盤操作要先點 3D 視窗", "作品被刪除", "開始測試"], a: 1, e: "要先點一下 3D 視窗，鍵盤才會控制視角。" }
      ],
      challenge: [
        { type: "order", q: "排出「建立整學年作品」的順序", lines: ["開始畫面點「範本」", "點 Baseplate", "檔案 → 儲存到 Roblox", "名稱打 冒險島_座號", "檔案 → 下載複本到教室伺服器"] },
        { type: "mc", q: "小明的屬性視窗是空的，什麼都沒有。最可能的原因是？", o: ["電腦壞了", "他還沒有選取任何物件", "作品沒有存檔", "Baseplate 被刪掉了"], a: 1, e: "屬性只顯示「目前選取」的物件設定。" },
        { type: "mc", q: "作品裡有 200 個零件，想找名字叫「燈塔」的那個，最快的方法是？", o: ["一個一個點", "在總管搜尋框打「燈塔」，再按 F", "重新蓋一個", "按播放去找"], a: 1, e: "搜尋＋F 最快。" }
      ]
    },
    paper: { title: "介面地圖學習單", prompt: "畫出 Studio 畫面的簡圖，標出：選單列、測試控制、分頁與工具列、3D 視窗、總管、屬性、輸出。再寫下「視窗不見時」的兩種救法。" },
    sims: ["camera"],
    vocab: [
      { t: "Baseplate", d: "空白世界的灰色底板" },
      { t: "總管（Explorer）", d: "作品裡所有物件的清單" },
      { t: "屬性（Properties）", d: "選取物件的各種設定" },
      { t: "Workspace", d: "3D 世界裡看得到的東西都放在這裡" },
      { t: "輸出（Output）", d: "顯示訊息和錯誤的視窗" },
      { t: "重置佈局", d: "把視窗恢復成預設位置" },
      { t: "F 聚焦", d: "視角飛到選取的物件前面" }
    ],
    selfstudy: { mins: "70", need: "Roblox Studio；第 2 節的尋寶地圖可改用網頁的「視角操作練習場」" },
    teacher: {
      key: [
        "本週建立整學年作品「冒險島_座號」，務必確認每位學生命名正確並已儲存到 Roblox",
        "介面名稱一律用中文介面用字：總管、屬性、輸出、首頁分頁；屬性名稱保持英文",
        "視窗不見的兩種救法：首頁的總管／屬性／工具箱按鈕、視窗選單（含重置佈局）",
        "視角操作需先點 3D 視窗；F＝聚焦（右鍵選單的「縮放為」）"
      ],
      pitfalls: [
        { p: "作品命名錯誤或存成多份", f: "在開始畫面的「體驗」找到正確的那份，其他可封存" },
        { p: "按 WASD 沒反應", f: "先點 3D 視窗；確認輸入法不是中文注音模式" },
        { p: "視窗被拖到奇怪的位置", f: "視窗 → 重置佈局" },
        { p: "尋寶地圖被學生存檔覆蓋", f: "伺服器上的檔案設為唯讀，或每節課重新複製" }
      ],
      prep: [
        "製作「視角尋寶.rbxl」：開 Baseplate，按指令碼分頁的「指令」打開指令列，貼上下方程式按 Enter，產生 5 顆星星後用「下載複本」存到教室伺服器（設為唯讀）",
        "for i = 1, 5 do local p = Instance.new(\"Part\") p.Name = \"星星\" .. i p.Shape = Enum.PartType.Ball p.Size = Vector3.new(3, 3, 3) p.BrickColor = BrickColor.new(\"New Yeller\") p.Material = Enum.Material.Neon p.Anchored = true p.Position = Vector3.new(math.random(-200, 200), math.random(5, 60), math.random(-200, 200)) p.Parent = workspace end",
        "列印介面地圖學習單"
      ]
    },
    next: "下週：用四大工具（選擇、移動、縮放、旋轉）和貼齊，在冒險島蓋出第一座碼頭！"
  });
})(typeof window !== "undefined" ? window : globalThis);
