/* W3 四大工具與貼齊（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const E1 = EX(["Camera", "Terrain", "SpawnLocation", "Baseplate", "Part"]);
  const E2 = EX(["SpawnLocation", "Baseplate", "碼頭地板", "木樁", "木樁"]);
  const PART = (o = {}) => PP(Object.assign({ Name: "Part", Size: "4, 1, 2", Position: "0, 0.5, 0", Orientation: "0, 0, 0" }, o), ["Material", "Name", "Size", "Position", "Orientation", "Anchored"]);
  const plank = (sel, o = {}) => Object.assign({ x: 230, y: 330, w: 150, d: 80, h: 14, c: "#A3A2A5", sel }, o);
  (root.WEEKS = root.WEEKS || []).push({
    w: 3, sem: 1, unit: "A 認識 Studio", icon: "🛠️", color: "#2E9CCA",
    title: "四大工具與貼齊",
    zone: "出發碼頭", life: "蓋碼頭",
    story: "渡輪需要一個可以停靠的地方！今天你是碼頭工程師，要用四大工具把木板和木樁擺得整整齊齊。真正的工程師會量尺寸，所以我們也要學會用「貼齊」和屬性的數字，讓每塊木板都對得剛剛好。",
    product: "冒險島上的「出發碼頭」（地板＋木樁）",
    goals: [
      "會用首頁的「零件」下拉選單插入區塊、球體、楔形、角落楔體、圓柱",
      "會切換選擇、移動、縮放、旋轉四大工具，並拖曳正確的把手",
      "知道貼齊的意思：移動「1 個磚塊」、旋轉「10°」一格一格跳",
      "會在屬性的「轉換」區輸入 Size、Position、Orientation",
      "會用右鍵「重複」（Ctrl+D）複製零件，並在屬性 Name 替零件取名"
    ],
    lesson1: [
      { t: "0–5", d: "故事：渡輪需要碼頭；看完成圖" },
      { t: "5–12", d: "模擬器「四大工具」：箭頭、圓點、圓環" },
      { t: "12–35", d: "步驟卡 1–9：插入零件、四大工具、貼齊、輸入數值" },
      { t: "35–40", d: "步驟卡 10–12：重複、取名、存檔" }
    ],
    lesson2: [
      { t: "0–5", d: "小 Bug 找錯：Size 的 X、Y、Z" },
      { t: "5–33", d: "三級任務：🟢 出發碼頭 → 🟡 燈塔與欄杆 → 🔴 停靠的小船" },
      { t: "33–40", d: "互相參觀碼頭＋出口卡＋存檔" }
    ],
    steps: [
      { part: 1, title: "打開冒險島",
        mock: { scene: "start", user: "同學", recent: ["冒險島_17", "Obby練習_17", "Baseplate"], focus: [{ t: "start", id: "近期" }, { t: "start", id: "冒險島_17" }] },
        acts: [{ d: "開始畫面點 <b>近期</b>", f: 0 }, { d: "點「冒險島_座號」", f: 1 }],
        see: "打開上週建立的灰色地板世界。",
        ifnot: "找不到？點左邊的「體驗」找；還是沒有，請老師從教室伺服器開 W02 檔案。",
        tip: "每週上課第一件事：打開冒險島。" },
      { part: 1, title: "插入一個區塊",
        mock: { scene: "baseplate", spawn: [80, 380], drop: "Part", explorer: E1, focus: [{ t: "tool", id: "Part" }, { t: "dd", id: "區塊" }] },
        acts: [{ d: "按首頁 <b>零件</b> 旁邊的小箭頭", f: 0 }, { d: "選 <b>區塊</b>", f: 1 }],
        see: "畫面中間出現一個灰色方塊，總管多了一個 Part。",
        ifnot: "直接按「零件」按鈕本身也會插入區塊；方塊沒出現在眼前？選 Part 按 F。",
        tip: "零件下拉還有球體、楔形、角落楔體、圓柱，等一下做燈塔會用到。" },
      { part: 1, title: "選擇工具：點一下選取",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true)], explorer: E1, select: "Part", props: PART(), focus: [{ t: "tool", id: "Select" }, { t: "part", id: 0 }] },
        acts: [{ d: "按首頁的 <b>選擇</b>", f: 0 }, { d: "在 3D 視窗點方塊，出現藍色外框就是選取了", f: 1 }],
        see: "方塊有藍色外框，屬性視窗顯示 Part 的設定。",
        ifnot: "點到地板（Baseplate）了？地板很大很容易誤點，改在總管點 Part。",
        tip: "按住 Ctrl 再點，可以一次選好幾個零件。" },
      { part: 1, title: "移動工具：拖曳箭頭",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true)], handles: { kind: "move", at: [305, 290] }, explorer: E1, select: "Part", props: PART(), focus: [{ t: "tool", id: "Move" }, { t: "handle", id: "x" }, { t: "prop", id: "Position" }] },
        acts: [{ d: "按首頁的 <b>移動</b>", f: 0 }, { d: "拖曳<b>紅色箭頭</b>左右移動（綠色上下、藍色前後）", f: 1 }, { d: "看屬性的 <b>Position</b> 數字跟著變", f: 2 }],
        see: "方塊沿著箭頭的方向移動。",
        ifnot: "拖不動？要按住箭頭的尖端拖；抓到方塊中間會變成自由拖曳。",
        tip: "紅＝X（左右）、綠＝Y（上下）、藍＝Z（前後）。" },
      { part: 1, title: "縮放工具：拖曳圓點",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true, { w: 220 })], handles: { kind: "scale", at: [340, 290] }, explorer: E1, select: "Part", props: PART({ Size: "20, 1, 2" }), focus: [{ t: "tool", id: "Scale" }, { t: "handle", id: "x" }, { t: "prop", id: "Size" }] },
        acts: [{ d: "按首頁的 <b>縮放</b>", f: 0 }, { d: "拖曳<b>圓點</b>把木板拉長", f: 1 }, { d: "看屬性的 <b>Size</b>", f: 2 }],
        see: "方塊變長，Size 的第一個數字變大。",
        ifnot: "兩邊一起變長？你可能按住了 Ctrl；放開再拖。",
        tip: "Size 的三個數字是 X（長）、Y（高）、Z（寬）。" },
      { part: 1, title: "旋轉工具：拖曳圓環",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true)], handles: { kind: "rotate", at: [305, 300] }, explorer: E1, select: "Part", props: PART({ Orientation: "0, 30, 0" }), focus: [{ t: "tool", id: "Rotate" }, { rect: [256, 330, 136, 140] }, { t: "prop", id: "Orientation" }] },
        acts: [{ d: "按首頁的 <b>旋轉</b>", f: 0 }, { d: "拖曳<b>圓環</b>轉動方塊", f: 1 }, { d: "看屬性的 <b>Orientation</b>（角度）", f: 2 }],
        see: "方塊轉了一個角度，Orientation 的數字改變。",
        ifnot: "轉得太大？按 <kbd>Ctrl</kbd>+<kbd>Z</kbd> 復原。",
        tip: "Orientation＝方向，三個數字是繞 X、Y、Z 軸轉了幾度。" },
      { part: 1, title: "貼齊：一格一格整齊移動",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true)], handles: { kind: "move", at: [305, 290] }, explorer: E1, select: "Part", props: PART(), focus: [{ t: "tool", id: "Snap" }] },
        acts: [{ d: "看幾何旁邊的兩個勾選框：移動「<b>1 個磚塊</b>」、旋轉「<b>10°</b>」。打勾時，移動會一次跳 1 格、旋轉一次轉 10 度", f: 0 }],
        see: "拖曳箭頭時，方塊一格一格地跳，不會停在奇怪的位置。",
        ifnot: "還是滑來滑去？檢查勾選框有沒有打勾；數字可以點一下直接改，例如改成 2 或 45。",
        tip: "「磚塊」是 Roblox 的長度單位（英文叫 stud），地板上的一格大約就是 1 個磚塊。" },
      { part: 1, title: "精準尺寸：在屬性輸入 Size",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true, { w: 240, d: 110 })], explorer: E1, select: "Part", props: PART({ Size: "20, 1, 12" }), focus: [{ t: "phead", id: "轉換" }, { t: "prop", id: "Size" }] },
        acts: [{ d: "在屬性找到「<b>轉換</b>」分類", f: 0 }, { d: "點 <b>Size</b> 的數字，打 <code>20, 1, 12</code> 按 <kbd>Enter</kbd>", f: 1 }],
        see: "方塊變成長 20、厚 1、寬 12 的木板。",
        ifnot: "數字打完沒變？三個數字之間要用半形逗號，最後按 Enter。",
        tip: "Y 是高度：地板要「扁」，所以中間的數字要小。" },
      { part: 1, title: "精準位置：輸入 Position",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true, { w: 240, d: 110, y: 310 })], explorer: E1, select: "Part", props: PART({ Size: "20, 1, 12", Position: "0, 3, -20" }), focus: [{ t: "prop", id: "Position" }] },
        acts: [{ d: "把 <b>Position</b> 改成 <code>0, 3, -20</code>：中間的 3 讓木板離地 3 格，像架在水面上", f: 0 }],
        see: "木板升高，懸在空中。",
        ifnot: "木板不見了？選 Part 按 F 找它。",
        tip: "等一下用木樁撐住它，第 5 週會學為什麼懸空的零件測試時會掉下來。" },
      { part: 1, title: "重複：一次多做幾根木樁",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(false, { w: 240, d: 110, y: 310 }), { x: 250, y: 400, w: 14, d: 14, h: 90, c: "#8D6E63", sel: true }], open: "Context", selKind: "part", ctxAt: [330, 32], explorer: E1, focus: [{ t: "part", id: 1 }, { t: "item", id: "重複" }] },
        acts: [{ d: "插入一個區塊，用 Size 做成細長的木樁（例如 <code>1, 6, 1</code>），放在木板下面", f: 0 }, { d: "在木樁上按右鍵，選 <b>重複</b>（或按 <kbd>Ctrl</kbd>+<kbd>D</kbd>），再用移動工具拉到另一個角", f: 1 }],
        see: "木板四個角下面各有一根木樁。",
        ifnot: "重複後看不到新的木樁？它和原本的疊在同一個位置，用移動工具拉開就看到了。",
        tip: "重複＝複製＋貼上，一次完成，而且大小完全一樣。" },
      { part: 1, title: "替零件取名",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(true, { w: 240, d: 110, y: 310 })], explorer: E2, select: "碼頭地板", selClass: "Part", props: PART({ Name: "碼頭地板", Size: "20, 1, 12", Position: "0, 3, -20" }), focus: [{ t: "explorer", id: "碼頭地板" }, { t: "prop", id: "Name" }] },
        acts: [{ d: "在總管點選木板", f: 0 }, { d: "在屬性「資料」分類的 <b>Name</b> 打 <code>碼頭地板</code>，按 <kbd>Enter</kbd>；木樁改名為 <code>木樁</code>", f: 1 }],
        see: "總管裡出現「碼頭地板」和「木樁」。",
        ifnot: "改了名字總管沒變？要按 Enter 才會存起來。",
        tip: "好名字讓你一眼就找到東西，之後寫程式也要靠名字找零件。" },
      { part: 1, title: "固定並存檔",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(false, { w: 240, d: 110, y: 310 })], open: "File", explorer: E2, focus: [{ t: "tool", id: "Anchor" }, { t: "item", id: "儲存到 Roblox" }, { t: "item", id: "下載複本" }] },
        acts: [{ d: "選取碼頭的所有零件，按首頁的 <b>固定</b>（第 5 週會解釋原因）", f: 0 }, { d: "<b>檔案 → 儲存到 Roblox</b>", f: 1 }, { d: "<b>檔案 → 下載複本</b>，檔名 <code>W03_座號_姓名</code>", f: 2 }],
        see: "雲端和教室伺服器都有最新的冒險島。",
        ifnot: "固定按鈕找不到？在首頁的「鎖定」右邊。",
        tip: "先雲端、再下載複本，每週都一樣。" },
      /* ---------- 第 2 節 ---------- */
      { part: 2, tier: "g", title: "🟢 出發碼頭",
        mock: { scene: "baseplate", spawn: [80, 380], parts: [plank(false, { w: 240, d: 110, y: 310, c: "#8D6E63" }), { x: 238, y: 400, w: 12, d: 12, h: 90, c: "#6D4C41" }, { x: 466, y: 400, w: 12, d: 12, h: 90, c: "#6D4C41" }], explorer: E2, focus: [{ t: "part", id: 0 }, { t: "part", id: 1 }] },
        acts: [{ d: "完成一片碼頭地板（用 Size 輸入尺寸）", f: 0 }, { d: "下面至少 4 根一樣大的木樁（用重複）", f: 1 }],
        see: "從各個角度看，木樁都剛好頂住地板，沒有穿出來或懸空。",
        ifnot: "對不齊？打開貼齊，或直接在 Position 輸入整數。",
        tip: "用 F 和右鍵拖曳，從下面往上看，檢查有沒有縫隙。" },
      { part: 2, tier: "y", title: "🟡 燈塔與欄杆",
        mock: { scene: "baseplate", spawn: [80, 380], drop: "Part", parts: [plank(false, { w: 240, d: 110, y: 310, c: "#8D6E63" }), { x: 520, y: 330, w: 40, h: 130, c: "#F2F2F2", shape: "cyl" }, { x: 521, y: 205, w: 38, c: "#E53935", shape: "ball" }], explorer: E2, focus: [{ t: "dd", id: "圓柱" }, { t: "dd", id: "球體" }, { t: "part", id: 1 }] },
        acts: [{ d: "插入 <b>圓柱</b>，用旋轉讓它直立，做燈塔塔身", f: 0 }, { d: "插入 <b>球體</b> 放在頂端當燈", f: 1 }, { d: "碼頭邊緣用細長區塊做一排欄杆", f: 2 }],
        see: "碼頭旁有一座燈塔，邊緣有欄杆。",
        ifnot: "圓柱是躺著的？用旋轉把它轉 90 度，或把 Orientation 改成 0, 0, 90。",
        tip: "每做好一個部分就取好名字：燈塔、燈、欄杆。" },
      { part: 2, tier: "r", title: "🔴 停靠的小船",
        mock: { scene: "baseplate", spawn: [80, 380], drop: "Part", parts: [{ x: 120, y: 300, w: 160, d: 70, h: 30, c: "#8D6E63" }, { x: 280, y: 300, w: 50, d: 70, h: 30, c: "#6D4C41", shape: "wedge" }], explorer: E2, focus: [{ t: "dd", id: "楔形" }, { t: "part", id: 1 }] },
        acts: [{ d: "用 <b>楔形</b> 做尖尖的船頭", f: 0 }, { d: "用旋轉和移動把船頭接在船身前面，對得剛剛好", f: 1 }],
        see: "一艘有尖船頭的小船停在碼頭旁邊。",
        ifnot: "楔形的斜面方向不對？用旋轉每次轉 90 度試試看（可以把旋轉貼齊改成 90°）。",
        tip: "挑戰：用角落楔體做船尾的弧度。" }
    ],
    codes: [],
    tasks: {
      green: { title: "出發碼頭", goal: "用四大工具和屬性數值，蓋一座有地板和至少 4 根木樁的碼頭。", hints: ["Size 中間的數字是高度", "用重複（Ctrl+D）做一樣大的木樁"], check: ["地板用 Size 輸入尺寸", "至少 4 根一樣大的木樁", "木樁剛好頂住地板", "零件都有取名字", "儲存到 Roblox 並下載複本"] },
      yellow: { title: "燈塔與欄杆", goal: "用圓柱和球體做燈塔，碼頭邊緣加上欄杆。", hints: ["圓柱躺著就旋轉 90 度", "欄杆可以先做一根再重複"], check: ["燈塔直立", "燈在塔頂", "欄杆排列整齊"] },
      red: { title: "停靠的小船", goal: "用楔形做船頭，組合成一艘小船。", hints: ["旋轉貼齊改成 90° 比較好對", "從上面往下看檢查有沒有對齊"], check: ["船頭和船身接合沒有縫", "船停在碼頭旁"] }
    },
    bug: {
      intro: "小 Bug 想做一塊平平的碼頭地板（長 20、寬 12、厚 1），結果做出一面高高的牆。是哪一行設定錯了？",
      code: "Name = 碼頭地板\nSize = 20, 12, 1\nPosition = 0, 3, -20\nOrientation = 0, 0, 0",
      line: 2, lang: "text",
      explain: "Size 的順序是 X、Y、Z，中間的 Y 是高度。平平的地板要寫 20, 1, 12。"
    },
    exit: [
      { q: "想把方塊拉長，要用哪個工具、拖曳什麼？", o: ["移動工具，拖箭頭", "縮放工具，拖圓點", "旋轉工具，拖圓環", "選擇工具，點兩下"], a: 1, e: "縮放＝圓點；移動＝箭頭；旋轉＝圓環。" },
      { q: "屬性 Size 的三個數字，哪一個是「高度」？", o: ["第一個 X", "第三個 Z", "第二個 Y", "三個都是"], a: 2, e: "Y 是上下方向。" },
      { q: "移動旁邊的「1 個磚塊」打勾，代表什麼？", o: ["移動時一次跳 1 格", "方塊會變成磚塊材質", "只能移動 1 次", "方塊大小變成 1"], a: 0, e: "這是貼齊設定，磚塊是 Roblox 的長度單位。" }
    ],
    practice: {
      basic: [
        { type: "click", q: "在圖上點出「旋轉」工具。", mock: { scene: "baseplate", spawn: [80, 380], explorer: E1 }, ans: { t: "tool", id: "Rotate" }, e: "首頁最左邊那組：選擇、移動、縮放、旋轉、變形。" },
        { type: "tf", q: "Ctrl+D（右鍵選單的「重複」）會複製出一個一模一樣的零件。", a: true, e: "重複＝複製＋貼上，大小、顏色都一樣。" },
        { type: "match", q: "把工具和把手配對", pairs: [["移動", "箭頭"], ["縮放", "圓點"], ["旋轉", "圓環"]] }
      ],
      advanced: [
        { type: "click", q: "想插入一顆球。按下零件的小箭頭後，要點圖上哪一個？", mock: { scene: "baseplate", spawn: [80, 380], drop: "Part", explorer: E1 }, ans: { t: "dd", id: "球體" }, e: "零件下拉：區塊、球體、楔形、角落楔體、圓柱。" },
        { type: "predict", q: "旋轉貼齊是 10°，小美想把木板轉 45°。直接拖圓環會怎樣？", o: ["剛好轉到 45°", "只能轉到 40° 或 50°，停不在 45°", "完全不能轉", "木板會變大"], a: 1, e: "一次轉 10 度，所以會停在 40 或 50。可以把貼齊改成 5° 或 45°，或直接在 Orientation 輸入 45。" },
        { type: "mc", q: "木樁的 Size 是 1, 6, 1。它看起來像什麼？", o: ["扁平的地板", "細長直立的柱子", "很長的橫木", "一顆球"], a: 1, e: "高度（Y）是 6，其他是 1，所以是細長的柱子。" }
      ],
      challenge: [
        { type: "order", q: "排出「做一根和第一根一模一樣的木樁，並放到另一個角」的步驟", lines: ["在總管點選第一根木樁", "按右鍵選「重複」", "選移動工具", "拖曳箭頭把新木樁移到另一個角"] },
        { type: "mc", q: "地板 Size 是 20, 1, 12，Position 是 0, 3, 0。地板的「下表面」離地多高？", o: ["3 格", "2.5 格", "3.5 格", "1 格"], a: 1, e: "Position 是零件的中心，地板厚 1，所以下表面在 3 − 0.5 ＝ 2.5。" },
        { type: "mc", q: "四根木樁要剛好頂到下表面在 2.5 的地板，木樁的 Size 和 Position 哪一組正確？（木樁立在地面上，地面高度是 0）", o: ["Size 1, 2.5, 1｜Position 0, 1.25, 0", "Size 1, 3, 1｜Position 0, 3, 0", "Size 1, 2.5, 1｜Position 0, 2.5, 0", "Size 1, 5, 1｜Position 0, 0, 0"], a: 0, e: "高 2.5 的木樁，中心在一半高度 1.25，下端 0、上端 2.5，剛好頂住。" }
      ]
    },
    paper: { title: "碼頭設計圖", prompt: "在方格紙上畫出碼頭的俯視圖（從上往下看），標出地板的長、寬，以及每根木樁的位置。一格代表 1 個磚塊。" },
    sims: ["tools"],
    vocab: [
      { t: "零件（Part）", d: "Roblox 世界的基本積木：區塊、球體、楔形、角落楔體、圓柱" },
      { t: "移動／縮放／旋轉", d: "拖曳箭頭／圓點／圓環" },
      { t: "貼齊", d: "移動或旋轉時一格一格跳，對得更整齊" },
      { t: "磚塊（stud）", d: "Roblox 的長度單位" },
      { t: "Size", d: "大小：X 長、Y 高、Z 寬" },
      { t: "Position", d: "位置（零件中心點的座標）" },
      { t: "Orientation", d: "方向（轉了幾度）" },
      { t: "重複", d: "複製出一模一樣的零件（Ctrl+D）" }
    ],
    selfstudy: { mins: "70", need: "冒險島_座號（上週建立）" },
    teacher: {
      key: [
        "四大工具對應三種把手：箭頭（移動）、圓點（縮放）、圓環（旋轉）",
        "貼齊預設值依電腦設定可能不同（教室電腦截圖為 1 個磚塊、10°），可示範直接點數字修改",
        "屬性「轉換」區的 Size／Position／Orientation 是精準建造的關鍵；強調 Y 是高度、Position 是中心點",
        "本週先請學生按「固定」，第 5 週再用掉落實驗說明原因"
      ],
      pitfalls: [
        { p: "一直選到 Baseplate", f: "改在總管點選零件；或按首頁的鎖定把 Baseplate 鎖起來" },
        { p: "拖曳時零件黏在其他零件表面", f: "幾何下拉選單裡的貼齊選項會影響吸附，可先用屬性輸入數值" },
        { p: "Size 輸入沒反應", f: "用半形逗號並按 Enter；確認沒有選到多個零件" },
        { p: "重複後以為沒成功", f: "新零件和原本的疊在同一位置，用移動工具拉開" }
      ],
      prep: ["列印方格紙設計圖", "準備碼頭完成圖給學生參考"]
    },
    next: "下週：替零件換上顏色、材質，還要把自己畫的圖貼到牆上，布置夢想房間！"
  });
})(typeof window !== "undefined" ? window : globalThis);
