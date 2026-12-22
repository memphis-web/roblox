/* W11 事件與函式：玻璃峽谷（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const EG = EX(["Baseplate", "小鎮建築", { n: "玻璃", k: "▾" }, { n: "Script", d: 2 }, { n: "岩漿", k: "▸" }]);
  const EG0 = EX(["Baseplate", "小鎮建築", "玻璃", "岩漿"]);
  const bridge = (o = {}) => [
    { x: 40, y: 330, w: 120, d: 80, h: 20, c: "#8D6E63", id: "起點" },
    { x: 170, y: 330, w: 90, d: 80, h: 6, c: "#9AD1F5", op: o.broken ? 0.15 : 0.55, sel: o.sel, id: "玻璃" },
    { x: 270, y: 330, w: 90, d: 80, h: 6, c: "#9AD1F5", op: 0.55, id: "玻璃2" },
    { x: 370, y: 330, w: 120, d: 80, h: 20, c: "#8D6E63", id: "終點" },
    { x: 0, y: 440, w: 640, d: 40, h: 10, c: "#FF5722", id: "岩漿", sel: o.lavaSel }
  ];
  const GP = PP({ Name: "玻璃", Material: "Glass", Transparency: "0.3", Anchored: true, CanCollide: true, CanTouch: true }, ["Material", "Transparency", "Name", "CanCollide", "CanTouch", "Anchored"]);
  const C1 = 'local glass = script.Parent\n\nlocal function breakGlass(hit)\n\tprint("碰到我的是：" .. hit.Name)\nend\n\nglass.Touched:Connect(breakGlass)';
  const C2 = 'local glass = script.Parent\n\nlocal function breakGlass(hit)\n\tlocal humanoid = hit.Parent:FindFirstChild("Humanoid")\n\tif humanoid then\n\t\tglass.Transparency = 1\n\t\tglass.CanCollide = false\n\tend\nend\n\nglass.Touched:Connect(breakGlass)';
  const C3 = 'local lava = script.Parent\n\nlocal function burn(hit)\n\tlocal humanoid = hit.Parent:FindFirstChild("Humanoid")\n\tif humanoid then\n\t\thumanoid.Health = 0\n\tend\nend\n\nlava.Touched:Connect(burn)';
  const C4 = 'local glass = script.Parent\nlocal broken = false\n\nlocal function breakGlass(hit)\n\tlocal humanoid = hit.Parent:FindFirstChild("Humanoid")\n\tif humanoid and not broken then\n\t\tbroken = true\n\t\tglass.Transparency = 0.8\n\t\ttask.wait(0.3)\n\t\tglass.CanCollide = false\n\t\ttask.wait(3)\n\t\tglass.Transparency = 0.3\n\t\tglass.CanCollide = true\n\t\tbroken = false\n\tend\nend\n\nglass.Touched:Connect(breakGlass)';
  const show = c => c.replace(/\t/g, "    ");
  (root.WEEKS = root.WEEKS || []).push({
    w: 11, sem: 1, unit: "C 地形、事件與機關", icon: "🌋", color: "#5B8E4F",
    title: "事件與函式：玻璃峽谷",
    zone: "玻璃峽谷", life: "景點的玻璃天空步道",
    story: "冒險島的峽谷上要蓋一座玻璃天空步道，底下是滾燙的岩漿！有些玻璃一踩就碎，有些是真的可以走。今天要學程式設計師最重要的魔法：「事件」——當角色碰到玻璃時，程式才開始動作。",
    product: "會碎的玻璃、會讓角色重來的岩漿，以及真假玻璃橋",
    goals: [
      "說出「事件」的意思：某件事發生時，自動執行一段程式",
      "會用 local function 定義函式，用 Touched:Connect 把事件連到函式",
      "會用 print 看出 hit 是碰到的零件，並用 FindFirstChild(\"Humanoid\") 判斷是不是角色",
      "會用 if……then……end 決定要不要執行",
      "會用 task.wait 等待，並用 broken 變數避免重複觸發"
    ],
    lesson1: [
      { t: "0–5", d: "故事：玻璃天空步道；什麼是事件？（門鈴響了才開門）" },
      { t: "5–12", d: "模擬器「事件流程動畫」" },
      { t: "12–30", d: "步驟卡 1–6：玻璃、Touched、函式、hit、if" },
      { t: "30–40", d: "步驟卡 7–8：碎掉的玻璃、岩漿" }
    ],
    lesson2: [
      { t: "0–10", d: "步驟卡 9–10：等待與恢復、存檔" },
      { t: "10–33", d: "三級任務：🟢 岩漿＋碎玻璃 → 🟡 2×6 真假玻璃橋 → 🔴 3 秒後恢復" },
      { t: "33–40", d: "互玩玻璃橋＋出口卡＋存檔" }
    ],
    steps: [
      { part: 1, title: "做一片玻璃",
        mock: { scene: "baseplate", parts: bridge({ sel: true }), explorer: EG0, select: "玻璃", props: GP, focus: [{ t: "part", id: "玻璃" }, { t: "prop", id: "Transparency" }, { t: "prop", id: "Anchored" }] },
        acts: [{ d: "在兩塊平台之間放一片薄薄的區塊，Name 改成 <code>玻璃</code>", f: 0 }, { d: "Material 選 Glass、Transparency 0.3", f: 1 }, { d: "Anchored 一定要打勾", f: 2 }],
        see: "兩塊平台之間有一片淡藍色的玻璃。",
        ifnot: "玻璃一播放就掉下去？Anchored 沒有勾。",
        tip: "CanTouch 要打勾（預設就是），碰觸事件才會觸發。" },
      { part: 1, title: "插入 Script，認識事件",
        mock: { scene: "script", code: show(C1), explorer: EG, select: "Script", focus: [{ t: "line", id: 3 }, { t: "line", id: 7 }] },
        acts: [{ d: "在玻璃裡插入 Script，先寫一個<b>函式</b> breakGlass：<code>local function 名字(hit) …… end</code> 中間是要做的事", f: 0 }, { d: "最後一行 <code>glass.Touched:Connect(breakGlass)</code>：當玻璃<b>被碰到</b>（Touched 事件），就執行 breakGlass", f: 1 }],
        see: "程式有三段：找到玻璃 → 定義函式 → 連接事件。",
        ifnot: "函式名字要一模一樣，Connect 括號裡不要加 ()。",
        tip: "事件就像門鈴：門鈴響了（被碰到），才去開門（執行函式）。" },
      { part: 1, title: "hit 是什麼？用 print 看看",
        mock: { scene: "baseplate", parts: bridge(), playing: true, heroes: [[215, 328]], explorer: EG, output: ["21:40:12.208  碰到我的是：LeftFoot  -  伺服器 - Script:4", "21:40:12.209  碰到我的是：RightFoot  -  伺服器 - Script:4"], focus: [{ t: "output" }] },
        acts: [{ d: "按播放走上玻璃，看輸出視窗：hit 是「碰到玻璃的零件」，例如角色的 LeftFoot（左腳）", f: 0 }],
        see: "輸出一直出現 LeftFoot、RightFoot……",
        ifnot: "什麼都沒印？確認 Script 在玻璃裡面，而且最後一行有 Connect。",
        tip: "一隻腳每碰一下就觸發一次，所以會印很多行，等一下要處理。" },
      { part: 1, title: "判斷：碰到的是角色嗎？",
        mock: { scene: "script", code: show(C2), explorer: EG, select: "Script", focus: [{ t: "line", id: 4 }, { t: "line", id: 5 }] },
        acts: [{ d: "<code>hit.Parent:FindFirstChild(\"Humanoid\")</code>：腳的上一層是角色，角色裡面有 Humanoid", f: 0 }, { d: "<code>if humanoid then</code>：有找到 Humanoid，才執行下面的程式", f: 1 }],
        see: "只有角色碰到才會碎；掉落的石頭碰到不會碎。",
        ifnot: "if 出現紅字？if 後面要有 then，最後要有 end。",
        tip: "Humanoid 是控制角色生命和走路的物件，有它就表示是角色。" },
      { part: 1, title: "讓玻璃碎掉",
        mock: { scene: "script", code: show(C2), explorer: EG, select: "Script", focus: [{ t: "line", id: 6 }, { t: "line", id: 7 }] },
        acts: [{ d: "<code>glass.Transparency = 1</code>：玻璃消失", f: 0 }, { d: "<code>glass.CanCollide = false</code>：角色會穿過去掉下去", f: 1 }],
        see: "if 裡面的兩行往右縮排，代表它們屬於 if。",
        ifnot: "縮排亂掉？按 Tab 縮排；格式不影響執行，但比較好讀。",
        tip: "這兩行就是第 5 週的 Transparency 和 CanCollide，現在用程式改。" },
      { part: 1, title: "測試：玻璃一踩就碎",
        mock: { scene: "baseplate", parts: bridge({ broken: true }), playing: true, heroes: [[220, 400, 1.1, true]], explorer: EG, focus: [{ t: "part", id: "玻璃" }, { t: "play" }] },
        acts: [{ d: "按播放，走上玻璃：玻璃消失，角色掉下去", f: 0 }, { d: "停止後玻璃又恢復，因為程式只在遊戲中改變", f: 1 }],
        see: "踩上去就掉下去，成功！",
        ifnot: "沒有碎？看輸出有沒有紅字，對照程式的拼字和大小寫。",
        tip: "函式（function）把一群程式包起來取名字，需要時再叫它。" },
      { part: 1, title: "岩漿：碰到就重來",
        mock: { scene: "script", code: show(C3), explorer: EX(["Baseplate", "玻璃", { n: "岩漿", k: "▾" }, { n: "Script", d: 2 }]), select: "Script", focus: [{ t: "line", id: 3 }, { t: "line", id: 6 }] },
        acts: [{ d: "在岩漿零件裡插入 Script，函式取名 burn", f: 0 }, { d: "<code>humanoid.Health = 0</code>：生命值歸零，角色會在出生點重生", f: 1 }],
        see: "角色碰到岩漿就重新開始。",
        ifnot: "角色沒有重生？確認岩漿的 CanTouch 有勾、Script 在岩漿裡。",
        tip: "岩漿：Material 選 Neon、顏色橘紅色，看起來更燙。" },
      { part: 1, title: "等待與恢復：task.wait",
        mock: { scene: "script", code: show(C4), explorer: EG, select: "Script", focus: [{ t: "line", id: 2 }, { t: "line", id: 9 }, { t: "line", id: 11 }] },
        acts: [{ d: "<code>local broken = false</code>：記錄玻璃是不是已經碎了", f: 0 }, { d: "<code>task.wait(0.3)</code>：等 0.3 秒再讓角色掉下去", f: 1 }, { d: "<code>task.wait(3)</code>：等 3 秒後玻璃恢復，broken 改回 false", f: 2 }],
        see: "玻璃碎掉 3 秒後又出現，可以再踩一次。",
        ifnot: "玻璃一直閃個不停？檢查 if 有沒有寫 and not broken。",
        tip: "broken 變數擋住重複觸發，這種技巧叫「防重複」，第 18 週會再深入。" },
      { part: 2, title: "存檔",
        mock: { scene: "baseplate", parts: bridge(), open: "File", explorer: EG, focus: [{ t: "item", id: "儲存到 Roblox" }, { t: "item", id: "下載複本" }] },
        acts: [{ d: "<b>檔案 → 儲存到 Roblox</b>", f: 0 }, { d: "<b>檔案 → 下載複本</b>，檔名 <code>W11_座號_姓名</code>", f: 1 }],
        see: "程式和玻璃峽谷都存好了。",
        ifnot: "存檔前要先停止測試。",
        tip: "做好一片會碎的玻璃，再重複它就有很多片，程式也會一起複製。" },
      { part: 2, tier: "g", title: "🟢 岩漿地板＋碎玻璃",
        mock: { scene: "baseplate", parts: bridge({ lavaSel: true }), explorer: EG, focus: [{ t: "part", id: "岩漿" }, { t: "part", id: "玻璃" }] },
        acts: [{ d: "峽谷底部鋪岩漿（碰到就重來）", f: 0 }, { d: "至少一片會碎的玻璃，測試成功", f: 1 }],
        see: "踩到碎玻璃會掉進岩漿，然後在出生點重生。",
        ifnot: "重生的位置不對？出生點 SpawnLocation 要放在起點平台上。",
        tip: "把 SpawnLocation 移到峽谷起點，玩家才會從那裡重來。" },
      { part: 2, tier: "y", title: "🟡 2×6 真假玻璃橋",
        mock: { scene: "baseplate", parts: [{ x: 40, y: 330, w: 80, d: 80, h: 20, c: "#8D6E63" }].concat([0, 1, 2, 3, 4, 5].flatMap(i => [{ x: 130 + i * 70, y: 300, w: 60, d: 34, h: 5, c: "#9AD1F5", op: 0.55, id: "L" + i }, { x: 130 + i * 70, y: 345, w: 60, d: 34, h: 5, c: "#9AD1F5", op: 0.55, id: "R" + i }])).concat([{ x: 0, y: 440, w: 640, d: 40, h: 10, c: "#FF5722", id: "岩漿" }]), explorer: EG, focus: [{ t: "part", id: "L0" }, { t: "part", id: "R0" }] },
        acts: [{ d: "做 2 排、每排 6 片玻璃，每一列左右兩片中只有一片是真的", f: 0 }, { d: "假的放碎玻璃程式，真的不放程式；兩種外觀要一模一樣", f: 1 }],
        see: "玩家要猜哪一片是真的才能走到對面。",
        ifnot: "一眼就看出真假？檢查兩種玻璃的顏色、材質、透明度是否相同。",
        tip: "把假玻璃做好一片，用重複複製，程式也會跟著複製。" },
      { part: 2, tier: "r", title: "🔴 3 秒後恢復",
        mock: { scene: "script", code: show(C4), explorer: EG, select: "Script", focus: [{ t: "line", id: 6 }, { t: "line", id: 14 }] },
        acts: [{ d: "用 broken 變數和 <code>and not broken</code> 防止重複觸發", f: 0 }, { d: "3 秒後玻璃恢復，broken 改回 false", f: 1 }],
        see: "玻璃碎掉後 3 秒恢復，可以讓下一位玩家挑戰。",
        ifnot: "恢復後踩了不會再碎？最後要記得 broken = false。",
        tip: "可以把 3 秒改成變數，讓不同的玻璃恢復時間不一樣。" }
    ],
    codes: [
      { title: "① 看看是誰碰到玻璃", where: "玻璃 › Script", code: show(C1), notes: { 1: "找到放程式的玻璃。", 3: "local function 定義一個函式，hit 是碰到玻璃的零件。", 4: ".. 可以把文字接在一起；hit.Name 是零件的名字。", 7: "Touched 事件：玻璃被碰到時，執行 breakGlass。" } },
      { title: "② 角色踩到就碎", where: "玻璃 › Script", code: show(C2), notes: { 4: "腳的上一層（Parent）是角色，找角色裡的 Humanoid。", 5: "if 找到了（不是 nil）才往下做。", 6: "完全透明。", 7: "不會撞到，角色就掉下去。", 8: "if 的結尾。" } },
      { title: "③ 岩漿：碰到就重來", where: "岩漿 › Script", code: show(C3), notes: { 6: "生命值歸零，角色會在 SpawnLocation 重生。" } },
      { title: "④ 3 秒後恢復（🔴 挑戰）", where: "玻璃 › Script", code: show(C4), notes: { 2: "記錄玻璃是不是碎了。", 6: "是角色、而且還沒碎，才執行。", 7: "馬上標記成已碎，避免重複觸發。", 9: "task.wait(秒數)：等一下再繼續。", 14: "恢復後改回 false，下一次才能再碎。" } }
    ],
    tasks: {
      green: { title: "岩漿＋碎玻璃", goal: "做出碰到就重來的岩漿，和一踩就碎的玻璃。", hints: ["Touched:Connect(函式名)", "FindFirstChild(\"Humanoid\") 判斷是不是角色"], check: ["玻璃和岩漿都有 Anchored", "玻璃踩了會碎", "岩漿碰到會重生", "出生點在起點", "儲存到 Roblox 並下載複本"] },
      yellow: { title: "真假玻璃橋", goal: "做 2×6 的玻璃橋，每列只有一片是真的。", hints: ["假玻璃放程式、真玻璃不放", "外觀要一模一樣"], check: ["2 排 × 6 列", "每列一真一假", "外觀看不出差別"] },
      red: { title: "3 秒後恢復", goal: "用 broken 和 task.wait 讓玻璃 3 秒後恢復。", hints: ["and not broken", "最後 broken = false"], check: ["不會重複觸發", "3 秒後恢復", "恢復後可以再碎"] }
    },
    bug: {
      intro: "小 Bug 的玻璃怎麼踩都不會碎，一按播放輸出就出現紅字。哪一行有問題？",
      code: 'local glass = script.Parent\n\nlocal function breakGlass(hit)\n    glass.Transparency = 1\n    glass.CanCollide = false\nend\n\nglass.Touched:Connect()',
      line: 8, lang: "lua",
      explain: "Connect 的括號裡要放函式名字：glass.Touched:Connect(breakGlass)。括號空著，事件沒有連到任何函式，所以出現錯誤，玻璃也不會碎。"
    },
    exit: [
      { q: "glass.Touched:Connect(breakGlass) 這一行的意思是？", o: ["馬上執行 breakGlass 一次", "當玻璃被碰到時，執行 breakGlass", "刪除玻璃", "讓玻璃變透明"], a: 1, e: "Connect 把事件和函式連起來，事件發生時才執行。" },
      { q: "為什麼要寫 hit.Parent:FindFirstChild(\"Humanoid\")？", o: ["讓玻璃變大", "判斷碰到玻璃的是不是角色", "讓角色跳高", "印出文字"], a: 1, e: "角色裡面有 Humanoid，找得到就表示是角色。" },
      { q: "task.wait(3) 的作用是？", o: ["讓程式等 3 秒再繼續", "重複 3 次", "讓玻璃變 3 倍大", "印出 3"], a: 0, e: "task.wait(秒數) 讓程式暫停一下。" }
    ],
    practice: {
      basic: [
        { type: "tf", q: "函式定義好之後，不用 Connect 或呼叫，它也會自己執行。", a: false, e: "函式要被呼叫或連接到事件才會執行。" },
        { type: "mc", q: "角色的腳碰到玻璃時，hit 是什麼？", o: ["整個 Workspace", "角色的腳（例如 LeftFoot）", "玻璃自己", "Script"], a: 1, e: "hit 是碰到玻璃的那個零件。" },
        { type: "match", q: "把程式和意思配對", pairs: [["local function breakGlass(hit)", "定義一個叫 breakGlass 的函式"], ["if humanoid then", "如果找到 Humanoid 才執行"], ["task.wait(3)", "等 3 秒"], ["humanoid.Health = 0", "生命值歸零"]] }
      ],
      advanced: [
        { type: "order", q: "排出「碰到就碎」程式的正確順序", lines: ["local glass = script.Parent", "local function breakGlass(hit)", "    glass.Transparency = 1", "end", "glass.Touched:Connect(breakGlass)"] },
        { type: "predict", q: "沒有寫 if humanoid 判斷，一顆從天上掉下來的球打到玻璃，會怎樣？", o: ["玻璃不會碎", "玻璃也會碎", "球會消失", "角色重生"], a: 1, e: "任何零件碰到都會觸發，所以要用 if 判斷是不是角色。" },
        { type: "mc", q: "把 Connect 寫在 local function 定義的「前面」，會怎樣？", o: ["一樣可以執行", "出現錯誤，因為那時函式還沒定義", "程式跑兩次", "玻璃變大"], a: 1, e: "程式由上往下執行，要先定義函式，才能把它連到事件。" }
      ],
      challenge: [
        { type: "mc", q: "沒有 broken 變數時，角色一腳踩上去，輸出印出很多次、玻璃一直閃。原因是？", o: ["電腦太慢", "腳每碰一下就觸發一次事件，函式被執行很多次", "玻璃太大", "task.wait 寫錯"], a: 1, e: "Touched 會觸發很多次，需要用變數防重複。" },
        { type: "predict", q: "🔴 程式最後忘了寫 broken = false，會發生什麼事？", o: ["玻璃恢復後，再也不會碎了", "玻璃永遠不恢復", "出現紅字", "一切正常"], a: 0, e: "broken 一直是 true，if 條件不成立，就不會再碎。" },
        { type: "mc", q: "真假玻璃橋中，玩家一眼就看出哪片是假的。最可能的原因是？", o: ["假玻璃的透明度或顏色和真的不一樣", "程式寫錯", "岩漿太亮", "出生點太遠"], a: 0, e: "外觀要完全相同，才有猜謎的樂趣。" }
      ]
    },
    paper: { title: "事件流程圖", prompt: "用流程圖畫出「玻璃一踩就碎」的過程：角色碰到玻璃 → Touched 事件 → 執行函式 → 是角色嗎？→ 是：玻璃消失、等 3 秒、恢復；否：什麼都不做。再設計你的 2×6 玻璃橋，標出哪幾片是真的。" },
    sims: ["event"],
    vocab: [
      { t: "事件（Event）", d: "某件事發生時發出的通知，例如 Touched（被碰到）" },
      { t: "函式（function）", d: "把一群程式包起來取名字，需要時再執行" },
      { t: "Connect", d: "把事件和函式連起來" },
      { t: "hit", d: "碰到零件的那個零件" },
      { t: "Humanoid", d: "角色裡控制生命和走路的物件" },
      { t: "if……then……end", d: "條件成立才執行" },
      { t: "task.wait", d: "讓程式等幾秒再繼續" }
    ],
    selfstudy: { mins: "90", need: "冒險島_座號" },
    teacher: {
      key: [
        "事件＝門鈴：Touched 發生時才執行 Connect 的函式；函式必須先定義、最後一行才 Connect",
        "hit 是碰觸的零件；hit.Parent:FindFirstChild(\"Humanoid\") 判斷是否為角色",
        "Touched 會多次觸發，用 broken 變數防重複（第 18 週深入 debounce）",
        "程式範例皆可在 Studio 直接執行；縮排以 Tab 表示，網頁上顯示為 4 個空格",
        "輸出中的 LeftFoot、RightFoot 為 R15 角色的零件名稱，實際名稱以 Studio 為準"
      ],
      pitfalls: [
        { p: "Connect 括號裡寫成 breakGlass()", f: "括號裡只放名字，不加 ()" },
        { p: "Connect 寫在函式前面", f: "改到最後一行" },
        { p: "if 少了 then 或 end", f: "對照範例的結構" },
        { p: "玻璃一直閃", f: "加上 broken 防重複" },
        { p: "重生點在峽谷外", f: "把 SpawnLocation 移到起點平台" }
      ],
      prep: ["準備玻璃峽谷範例檔", "列印事件流程圖學習單"]
    },
    next: "下週：用鉸鏈和約束做會開的門和蹺蹺板，讓物理世界動起來！"
  });
})(typeof window !== "undefined" ? window : globalThis);
