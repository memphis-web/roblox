/* W7 程式初體驗：會說話的方塊（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const ES = EX(["Baseplate", "城堡", { n: "招牌", k: "▾" }, { n: "Script", d: 2 }]);
  const ES0 = EX(["Baseplate", "城堡", "招牌"]);
  const sign = (o = {}) => [{ x: 220, y: 300, w: 220, d: 20, h: 90, c: o.c || "#A3A2A5", op: o.op, sel: o.sel, id: "招牌", text: "便利商店", ts: 18 }, { x: 320, y: 400, w: 16, d: 10, h: 100, c: "#6D4C41", id: "柱子" }];
  const C1 = 'print("Hello world!")';
  const C2 = '-- 我的第一個程式：讓招牌說話\nprint("招牌開張囉！")\nprint("歡迎光臨冒險島")';
  const C3 = '-- 找到招牌，存進變數 sign\nlocal sign = script.Parent\n\n-- 改顏色、透明度、材質\nsign.BrickColor = BrickColor.new("Really red")\nsign.Transparency = 0.2\nsign.Material = Enum.Material.Neon';
  const C4 = 'local sign = script.Parent\n\nprint("招牌開張囉！")\nsign.BrickColor = BrickColor.new("New Yeller")\nsign.Material = Enum.Material.Neon\nsign.Size = Vector3.new(12, 4, 1)';
  (root.WEEKS = root.WEEKS || []).push({
    w: 7, sem: 1, unit: "B 造型與程式初體驗", icon: "💬", color: "#3D9A8B",
    title: "程式初體驗：會說話的方塊",
    zone: "小屋村", life: "便利商店招牌",
    story: "小屋村開了第一家便利商店，可是招牌灰灰的、也不會發光。今天你要當程式設計師，寫下人生第一行程式，讓招牌在輸出視窗說話，還會自己變成紅色的霓虹燈！",
    product: "會說話、會變色的便利商店招牌",
    goals: [
      "會用總管的 ⊕ 在零件裡插入 Script，打開程式編輯器",
      "會用 print 在輸出視窗顯示文字，並說出「程式由上往下一行一行執行」",
      "會用 -- 寫註解，說明程式在做什麼",
      "會用 local 建立變數，用 script.Parent 找到放程式的零件",
      "會用程式改 BrickColor、Transparency、Material，並看懂紅色的錯誤訊息"
    ],
    lesson1: [
      { t: "0–5", d: "故事：灰灰的招牌；程式是什麼？" },
      { t: "5–12", d: "模擬器「程式在做什麼？」一行一行執行" },
      { t: "12–32", d: "步驟卡 1–7：插入 Script、print、輸出、註解" },
      { t: "32–40", d: "步驟卡 8–9：變數與 script.Parent" }
    ],
    lesson2: [
      { t: "0–12", d: "步驟卡 10–12：用程式改顏色、看懂錯誤、存檔" },
      { t: "12–33", d: "三級任務：🟢 Hello 招牌 → 🟡 霓虹變色招牌 → 🔴 一次改 3 個屬性" },
      { t: "33–40", d: "分享＋出口卡＋存檔" }
    ],
    steps: [
      { part: 1, title: "做一塊招牌並取名",
        mock: { scene: "baseplate", parts: sign({ sel: true }), explorer: ES0, select: "招牌", props: PP({ Name: "招牌", Size: "10, 4, 1", Anchored: true }, ["BrickColor", "Material", "Transparency", "Name", "Size", "Anchored"]), focus: [{ t: "part", id: "招牌" }, { t: "prop", id: "Name" }, { t: "prop", id: "Anchored" }] },
        acts: [{ d: "插入一個區塊當招牌（Size 例如 10, 4, 1）", f: 0 }, { d: "Name 改成 <code>招牌</code>", f: 1 }, { d: "記得把 <b>Anchored</b> 打勾", f: 2 }],
        see: "總管裡有一個「招牌」零件。",
        ifnot: "招牌倒下來？Anchored 沒有勾。",
        tip: "程式要靠名字找東西，所以先取好名字。" },
      { part: 1, title: "在招牌裡插入 Script",
        mock: { scene: "baseplate", parts: sign({ sel: true }), explorer: ES0, plus: "招牌", select: "招牌", insert: { at: [440, 150] }, focus: [{ t: "plus" }, { t: "ins", id: "Script" }] },
        acts: [{ d: "滑鼠移到總管的「招牌」，按旁邊的 <b>⊕</b>", f: 0 }, { d: "點 <b>Script</b>", f: 1 }],
        see: "招牌底下多了一個 Script，畫面自動切換到程式編輯器。",
        ifnot: "插到 Workspace 去了？在總管把 Script 拖進招牌裡。",
        tip: "Script 放在哪個零件裡面，script.Parent 就代表那個零件。" },
      { part: 1, title: "認識程式編輯器",
        mock: { scene: "script", code: C1, explorer: ES, select: "Script", focus: [{ t: "doctab", id: "Script" }, { t: "line", id: 1 }, { t: "doctab", id: "place" }] },
        acts: [{ d: "上方多了一個 <b>Script</b> 分頁", f: 0 }, { d: "第 1 行已經寫好 <code>print(\"Hello world!\")</code>", f: 1 }, { d: "點左邊的作品分頁可以回到 3D 畫面", f: 2 }],
        see: "黑色的編輯區裡有一行程式，左邊有行號。",
        ifnot: "沒有自動打開？在總管雙擊 Script。",
        tip: "print＝印出來。括號裡、雙引號中的文字會顯示在輸出視窗。" },
      { part: 1, title: "按播放，看輸出視窗",
        mock: { scene: "baseplate", parts: sign(), playing: true, heroes: [[120, 420]], explorer: ES, output: ["20:51:32.205  Hello world!  -  伺服器 - Script:1"], focus: [{ t: "play" }, { t: "output" }] },
        acts: [{ d: "按播放", f: 0 }, { d: "看下方<b>輸出</b>視窗出現 <code>Hello world!</code>，後面寫著「伺服器 - Script:1」", f: 1 }],
        see: "輸出視窗印出 Hello world!，代表程式在伺服器執行了第 1 行。",
        ifnot: "沒有輸出視窗？停止後點 <b>視窗 → 輸出</b> 打開。",
        tip: "「Script:1」表示這句話是 Script 的第 1 行印出來的。" },
      { part: 1, title: "改成你自己的話",
        mock: { scene: "script", code: C2, explorer: ES, select: "Script", focus: [{ t: "line", id: 2 }, { t: "line", id: 3 }] },
        acts: [{ d: "停止測試，回到 Script 分頁，把文字改成 <code>print(\"招牌開張囉！\")</code>", f: 0 }, { d: "再加一行 <code>print(\"歡迎光臨冒險島\")</code>", f: 1 }],
        see: "按播放後，輸出視窗依照順序印出兩句話。",
        ifnot: "出現紅字？檢查雙引號和括號有沒有成對，要用半形（英文）符號。",
        tip: "程式由上往下、一行一行執行，所以先印第 2 行，再印第 3 行。" },
      { part: 1, title: "寫註解：給人看的說明",
        mock: { scene: "script", code: C2, explorer: ES, select: "Script", focus: [{ t: "line", id: 1 }] },
        acts: [{ d: "在最上面加一行 <code>-- 我的第一個程式：讓招牌說話</code>。兩個減號後面的字是<b>註解</b>，電腦不會執行", f: 0 }],
        see: "註解變成綠色的字。",
        ifnot: "註解沒變綠？兩個減號要連在一起，而且是半形的「--」。",
        tip: "好的程式設計師會寫註解，一個月後自己也看得懂。" },
      { part: 1, title: "變數：替東西取一個代號",
        mock: { scene: "script", code: C3, explorer: ES, select: "Script", focus: [{ t: "line", id: 2 }] },
        acts: [{ d: "輸入 <code>local sign = script.Parent</code>：建立一個叫 <b>sign</b> 的變數，裝著「這個程式的上一層」，也就是招牌", f: 0 }],
        see: "local 變成藍色，代表 Studio 認得這個關鍵字。",
        ifnot: "出現紅色底線？檢查 script 和 Parent 的拼字，P 要大寫。",
        tip: "變數像貼了名字的盒子，之後寫 sign 就等於寫招牌。" },
      { part: 1, title: "用程式改顏色、透明度、材質",
        mock: { scene: "script", code: C3, explorer: ES, select: "Script", focus: [{ t: "line", id: 5 }, { t: "line", id: 6 }, { t: "line", id: 7 }] },
        acts: [{ d: "<code>sign.BrickColor = BrickColor.new(\"Really red\")</code>：顏色", f: 0 }, { d: "<code>sign.Transparency = 0.2</code>：透明度", f: 1 }, { d: "<code>sign.Material = Enum.Material.Neon</code>：霓虹材質", f: 2 }],
        see: "程式裡的屬性名稱和屬性視窗的一模一樣。",
        ifnot: "不知道顏色名稱？在屬性 BrickColor 的清單看看，名稱要完全一樣（含大小寫和空格）。",
        tip: "點、等號的意思：「sign 的 BrickColor 設定成……」" },
      { part: 1, title: "測試：招牌變成紅色霓虹",
        mock: { scene: "baseplate", parts: sign({ c: "#FF3B30" }), playing: true, heroes: [[120, 420]], explorer: ES, output: ["20:58:10.114  招牌開張囉！  -  伺服器 - Script:3"], focus: [{ t: "part", id: "招牌" }, { t: "output" }] },
        acts: [{ d: "按播放，招牌變成紅色、發光", f: 0 }, { d: "輸出視窗印出你寫的話", f: 1 }],
        see: "編輯時招牌是灰色，按播放後程式才把它變紅。",
        ifnot: "招牌沒變？檢查 Script 是不是在招牌裡面，以及輸出視窗有沒有紅字。",
        tip: "停止後招牌又變回灰色，因為程式只在遊戲執行時才會跑。" },
      { part: 1, title: "看懂紅色的錯誤訊息",
        mock: { scene: "baseplate", parts: sign(), playing: true, explorer: ES, output: ["21:02:44.531  Workspace.招牌.Script:5: BrickColour is not a valid member of Part \"Workspace.招牌\""], focus: [{ t: "output" }] },
        acts: [{ d: "故意把 BrickColor 打錯成 BrickColour 再播放：輸出出現<b>紅字</b>，告訴你哪一個名稱錯了、在第幾行", f: 0 }],
        see: "看到紅字不要怕，它是電腦給你的提示。",
        ifnot: "不知道是哪一行？紅字裡「Script:5」的 5 就是第 5 行。",
        tip: "錯誤訊息三步驟：讀紅字 → 找行號 → 對照拼字。" },
      { part: 1, title: "存檔",
        mock: { scene: "baseplate", parts: sign(), open: "File", explorer: ES, focus: [{ t: "item", id: "儲存到 Roblox" }, { t: "item", id: "下載複本" }] },
        acts: [{ d: "停止測試後 <b>檔案 → 儲存到 Roblox</b>", f: 0 }, { d: "<b>檔案 → 下載複本</b>，檔名 <code>W07_座號_姓名</code>", f: 1 }],
        see: "程式也一起存起來了。",
        ifnot: "存檔選項是灰色？先按停止。",
        tip: "程式寫在作品裡，存作品就會存到程式。" },
      /* ---------- 第 2 節 ---------- */
      { part: 2, tier: "g", title: "🟢 Hello 招牌",
        mock: { scene: "script", code: C2, explorer: ES, select: "Script", output: ["招牌開張囉！  -  伺服器 - Script:2", "歡迎光臨冒險島  -  伺服器 - Script:3"], focus: [{ t: "line", id: 1 }, { t: "output" }] },
        acts: [{ d: "寫一行註解說明程式要做什麼", f: 0 }, { d: "用 print 印出 3 句招牌的廣告詞，並按播放確認順序", f: 1 }],
        see: "輸出視窗依照順序出現 3 句話。",
        ifnot: "順序不對？程式由上往下執行，調整行的順序。",
        tip: "可以用 print 加表情符號，例如 print(\"🍙 飯糰買一送一\")。" },
      { part: 2, tier: "y", title: "🟡 霓虹變色招牌",
        mock: { scene: "script", code: C3, explorer: ES, select: "Script", focus: [{ t: "line", id: 2 }, { t: "line", id: 5 }] },
        acts: [{ d: "用 local sign = script.Parent 找到招牌", f: 0 }, { d: "把招牌改成你喜歡的顏色＋霓虹材質，測試看看", f: 1 }],
        see: "按播放後招牌變色發光。",
        ifnot: "顏色名稱錯了會出現紅字；可以先用 Really red、Bright blue、New Yeller、Lime green。",
        tip: "Transparency 也可以改，例如 0.2 讓招牌有點透光。" },
      { part: 2, tier: "r", title: "🔴 用變數一次改 3 個屬性",
        mock: { scene: "script", code: C4, explorer: ES, select: "Script", focus: [{ t: "line", id: 1 }, { t: "line", id: 6 }] },
        acts: [{ d: "只寫一次 local sign = script.Parent", f: 0 }, { d: "用 sign 改至少 3 個屬性，其中一個是 Size（用 Vector3.new(長, 高, 寬)）", f: 1 }],
        see: "招牌在遊戲開始時變色、發光、還變大了。",
        ifnot: "Size 出現紅字？Size 要用 Vector3.new(12, 4, 1) 這種寫法，不能直接寫三個數字。",
        tip: "變數的好處：要改的地方只要寫 sign，不用每次都寫 script.Parent。" }
    ],
    codes: [
      { title: "第一個程式：讓招牌說話", where: "招牌 › Script", code: C2, notes: { 1: "註解：兩個減號後面的字給人看，電腦不會執行。", 2: "print 會把雙引號裡的文字印在輸出視窗。", 3: "程式由上往下執行，所以這一句會第二個印出來。" } },
      { title: "用變數改招牌的外觀", where: "招牌 › Script", code: C3, notes: { 2: "local 建立變數；script.Parent 是「放這個程式的零件」，也就是招牌。", 5: "BrickColor.new(\"顏色名稱\") 建立一個顏色，名稱要和清單完全一樣。", 6: "Transparency：0 看得到，1 看不到。", 7: "Enum.Material.Neon＝霓虹材質，會發光。" } },
      { title: "一次改 3 個屬性（🔴 挑戰參考）", where: "招牌 › Script", code: C4, notes: { 1: "只要找一次招牌，存在 sign 裡。", 6: "Size 要用 Vector3.new(長, 高, 寬) 建立。" } }
    ],
    tasks: {
      green: { title: "Hello 招牌", goal: "在招牌裡寫程式，用 print 印出 3 句話，並寫一行註解。", hints: ["⊕ → Script", "文字要放在半形雙引號裡"], check: ["Script 放在招牌裡", "有一行註解", "印出 3 句話", "會看輸出視窗", "儲存到 Roblox 並下載複本"] },
      yellow: { title: "霓虹變色招牌", goal: "用 script.Parent 找到招牌，改顏色和材質。", hints: ["local sign = script.Parent", "sign.Material = Enum.Material.Neon"], check: ["有 local 變數", "顏色改變", "材質變成霓虹"] },
      red: { title: "一次改 3 個屬性", goal: "只寫一次變數，用它改至少 3 個屬性（含 Size）。", hints: ["Size = Vector3.new(12, 4, 1)", "看到紅字就找行號"], check: ["只寫一次 local sign", "改了 3 個以上屬性", "測試沒有紅字"] }
    },
    bug: {
      intro: "小 Bug 的招牌沒有變色，輸出視窗出現紅字。哪一行寫錯了？",
      code: 'local sign = script.Parent\nprint("招牌開張囉！")\nsign.Brickcolor = BrickColor.new("Really red")\nsign.Material = Enum.Material.Neon',
      line: 3, lang: "lua",
      explain: "屬性名稱要完全一樣：BrickColor 的 C 要大寫，寫成 Brickcolor 電腦就不認得。"
    },
    exit: [
      { q: "print(\"你好\") 會讓「你好」出現在哪裡？", o: ["3D 視窗的天空", "輸出視窗", "總管", "屬性視窗"], a: 1, e: "print 的文字會印在輸出視窗。" },
      { q: "Script 放在「招牌」零件裡面，那麼 script.Parent 代表什麼？", o: ["整個 Workspace", "這個 Script 自己", "招牌", "玩家"], a: 2, e: "Parent＝上一層，也就是裝著 Script 的招牌。" },
      { q: "下面哪一行是「註解」，電腦不會執行？", o: ["print(\"嗨\")", "-- 讓招牌變紅色", "local sign = script.Parent", "sign.Transparency = 0.5"], a: 1, e: "兩個減號開頭的是註解。" }
    ],
    practice: {
      basic: [
        { type: "tf", q: "程式會由上往下，一行一行執行。", a: true, e: "所以先寫的先執行。" },
        { type: "click", q: "想在「招牌」裡插入程式。在圖上點出要按的 ⊕。", mock: { scene: "baseplate", parts: sign({ sel: true }), explorer: ES0, plus: "招牌", select: "招牌" }, ans: { t: "plus" }, e: "滑鼠移到零件名稱上會出現 ⊕。" },
        { type: "predict", q: "這段程式按播放後，輸出視窗第一行會印出什麼？\nprint(\"早安\")\nprint(\"午安\")", o: ["午安", "早安", "早安午安", "什麼都沒有"], a: 1, e: "由上往下，先印「早安」。" }
      ],
      advanced: [
        { type: "order", q: "排出正確的程式順序：讓招牌變藍色並印出「完成」", lines: ["local sign = script.Parent", "sign.BrickColor = BrickColor.new(\"Bright blue\")", "print(\"完成\")"] },
        { type: "mc", q: "哪一行可以讓招牌「完全看不見」？", o: ["sign.Transparency = 0", "sign.Transparency = 1", "sign.Material = Enum.Material.Glass", "sign.Anchored = true"], a: 1, e: "Transparency 1 是完全透明。" },
        { type: "match", q: "把程式和效果配對", pairs: [["print(\"嗨\")", "輸出視窗出現「嗨」"], ["-- 嗨", "註解，不會執行"], ["local sign = script.Parent", "用 sign 代表招牌"], ["sign.Material = Enum.Material.Neon", "招牌發光"]] }
      ],
      challenge: [
        { type: "mc", q: "輸出視窗出現：「Script:4 ……is not a valid member……」，最可能的意思是？", o: ["第 4 行的名稱打錯了", "電腦壞了", "要重新開機", "第 4 行太長了"], a: 0, e: "is not a valid member＝找不到這個名稱，通常是拼字或大小寫錯了。" },
        { type: "mc", q: "小美把 Script 插在 Workspace 底下（不在招牌裡），程式寫 local sign = script.Parent，再改 sign.BrickColor。會發生什麼？", o: ["招牌照樣變色", "sign 代表 Workspace，Workspace 沒有 BrickColor，所以出現紅字", "程式自動找到招牌", "什麼都不會發生也不會有紅字"], a: 1, e: "script.Parent 是放程式的地方；放錯位置，sign 就不是招牌了。" },
        { type: "predict", q: "這段程式按播放後，招牌最後是什麼顏色？\nsign.BrickColor = BrickColor.new(\"Really red\")\nsign.BrickColor = BrickColor.new(\"Bright blue\")", o: ["紅色", "藍色", "紫色（混合）", "灰色"], a: 1, e: "兩行都會執行，第二行把紅色改成藍色，最後是藍色。" }
      ]
    },
    paper: { title: "程式設計單：我的招牌", prompt: "畫出你的招牌，寫下它要印出的 3 句廣告詞，以及你想用程式改的 3 個屬性（例如顏色、材質、大小）和要改成什麼。" },
    sims: ["script7"],
    vocab: [
      { t: "Script（指令碼）", d: "放在零件裡、在伺服器執行的程式" },
      { t: "print", d: "把文字印在輸出視窗" },
      { t: "註解", d: "-- 開頭，給人看的說明，電腦不執行" },
      { t: "變數", d: "用 local 建立，像貼了名字的盒子" },
      { t: "script.Parent", d: "放這個程式的上一層物件" },
      { t: "BrickColor.new", d: "用顏色名稱建立顏色" },
      { t: "Enum.Material", d: "材質清單，例如 Enum.Material.Neon" },
      { t: "錯誤訊息", d: "輸出視窗的紅字，會告訴你第幾行出錯" }
    ],
    selfstudy: { mins: "80", need: "冒險島_座號（有招牌零件）" },
    teacher: {
      key: [
        "程式的核心觀念：由上往下逐行執行；屬性名稱與屬性視窗完全相同（大小寫、拼字）",
        "插入方式：總管零件名稱旁的 ⊕ → Script；首頁「指令碼」下拉另有本機指令碼、模組指令碼，之後才會用",
        "輸出格式「伺服器 - Script:1」可用來教「程式在伺服器執行、第幾行」",
        "錯誤訊息三步驟：讀紅字 → 找行號 → 對照拼字；本週示範的錯誤訊息為示意，實際文字以 Studio 為準",
        "顏色名稱需與 BrickColor 清單完全相同，建議先提供 Really red、Bright blue、New Yeller、Lime green"
      ],
      pitfalls: [
        { p: "用全形引號或全形括號", f: "切換成英文輸入法再打符號" },
        { p: "Script 插在 Workspace 而不是招牌裡", f: "在總管把 Script 拖進招牌" },
        { p: "按播放後看不到輸出", f: "視窗 → 輸出" },
        { p: "停止後招牌變回灰色，以為程式沒存", f: "說明程式只在執行時改變外觀，作品本身沒變" },
        { p: "大小寫錯誤（Brickcolor）", f: "請學生對照屬性視窗的拼法" }
      ],
      prep: ["準備招牌完成範例", "列印程式設計單", "確認教室電腦的輸入法切換方式"]
    },
    next: "下週：★小專題 1「夢想小鎮」！把學過的建造和程式用上，蓋出至少 4 棟建築和會變色的招牌。"
  });
})(typeof window !== "undefined" ? window : globalThis);
