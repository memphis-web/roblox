/* W6 群組、模型與聯集挖洞（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const EC = EX(["Baseplate", "夢想房間", { n: "城堡", k: "▾" }, { n: "城牆", d: 2 }, { n: "門洞", d: 2 }, { n: "塔樓", d: 2 }]);
  const EU = EX(["Baseplate", "夢想房間", { n: "城堡", k: "▾" }, { n: "Union", d: 2 }, { n: "塔樓", d: 2 }]);
  const E0 = EX(["Baseplate", "夢想房間", "城牆", "塔樓", "塔頂"]);
  const castle = (o = {}) => [
    { x: 160, y: 380, w: 260, d: 30, h: 130, c: "#B8B8B8", sel: o.wall, id: "城牆" },
    { x: 430, y: 390, w: 60, h: 170, c: "#A0A0A0", shape: "cyl", sel: o.tower, id: "塔樓" },
    { x: 425, y: 225, w: 70, d: 0, h: 50, c: "#7A4E3A", shape: "wedge", sel: o.top, id: "塔頂" }
  ].concat(o.neg ? [{ x: 250, y: 380, w: 70, d: 36, h: 90, c: "#E53935", op: 0.45, dash: "#7A1F1F", sel: o.negSel, id: "門洞" }] : []).concat(o.hole ? [{ x: 250, y: 380, w: 70, d: 2, h: 90, c: "#4A4A4A", id: "門洞" }] : []);
  (root.WEEKS = root.WEEKS || []).push({
    w: 6, sem: 1, unit: "B 造型與程式初體驗", icon: "🏰", color: "#3D9A8B",
    title: "群組、模型與聯集挖洞",
    zone: "小屋村", life: "城堡與交通工具",
    story: "小屋村要蓋一座守護全島的城堡！城堡有幾十個零件，一個一個搬會累死。今天學會把零件「組合成模型」，一次搬整座城堡；還要學工程師的魔法：用「取消」做出負零件，在牆上挖出圓窗和拱門。",
    product: "一座有門洞和窗洞的城堡（或交通工具），組合成命名好的模型",
    goals: [
      "會用 Ctrl＋點選一次選好幾個零件",
      "會用「組合成模型」（Ctrl+G）把零件變成模型，並說出模型和資料夾的差別",
      "會用「取消組合」（Ctrl+U）拆開模型",
      "會在模型分頁用「聯集」把零件合成一個，用「取消」做出負零件",
      "會用「取消＋聯集」在牆上挖洞，挖錯時會用「分離」還原"
    ],
    lesson1: [
      { t: "0–5", d: "故事：一個一個搬太累了！" },
      { t: "5–20", d: "步驟卡 1–6：多選、組合成模型、取消組合、資料夾" },
      { t: "20–30", d: "模擬器「聯集與挖洞示範」" },
      { t: "30–40", d: "步驟卡 7–9：聯集、取消、挖洞" }
    ],
    lesson2: [
      { t: "0–5", d: "步驟卡 10–11：分離還原、存檔" },
      { t: "5–33", d: "三級任務：🟢 城堡或交通工具 → 🟡 挖出門窗 → 🔴 雙層巴士" },
      { t: "33–40", d: "作品展示＋出口卡＋存檔" }
    ],
    steps: [
      { part: 1, title: "一次選好幾個零件",
        mock: { scene: "baseplate", parts: castle({ wall: true, tower: true, top: true }), explorer: E0, focus: [{ t: "part", id: "城牆" }, { t: "part", id: "塔樓" }] },
        acts: [{ d: "先點城牆", f: 0 }, { d: "按住 <kbd>Ctrl</kbd> 再點塔樓、塔頂，三個都出現藍框", f: 1 }],
        see: "三個零件同時被選取，屬性視窗只顯示它們共同的設定。",
        ifnot: "點第二個時第一個就取消了？要按住 Ctrl 不放再點。",
        tip: "在總管也可以按住 Ctrl 一個一個點；按住 Shift 可以選一整段。" },
      { part: 1, title: "組合成模型",
        mock: { scene: "baseplate", parts: castle({ wall: true, tower: true, top: true }), drop: "Group", explorer: E0, focus: [{ t: "tool", id: "Group" }, { t: "dd", id: "組合成模型" }] },
        acts: [{ d: "按首頁 <b>群組</b> 的小箭頭", f: 0 }, { d: "選 <b>組合成模型</b>（或直接按 <kbd>Ctrl</kbd>+<kbd>G</kbd>）", f: 1 }],
        see: "總管裡出現一個叫 Model 的新項目，零件都跑到它底下。",
        ifnot: "群組按鈕是灰色的？表示沒有選取零件，先回上一步。",
        tip: "右鍵選單裡也有「組合成模型」，快捷鍵一樣是 Ctrl+G。" },
      { part: 1, title: "替模型取名並展開",
        mock: { scene: "baseplate", parts: castle({ wall: true, tower: true, top: true }), explorer: EC, select: "城堡", selClass: "Model", props: [{ h: "資料" }, { n: "Name", v: "城堡" }, { n: "Parent", v: "Workspace" }, { h: "中心點" }, { n: "WorldPivot", v: "…" }], focus: [{ t: "explorer", id: "城堡" }, { t: "prop", id: "Name" }] },
        acts: [{ d: "在總管點這個 Model，按左邊小箭頭展開看看裡面", f: 0 }, { d: "在屬性的 <b>Name</b> 改成 <code>城堡</code>", f: 1 }],
        see: "總管裡的「城堡」底下有城牆、塔樓……",
        ifnot: "改名後還是 Model？要按 Enter。",
        tip: "模型的圖示是彩色的小方塊組，零件的圖示是一個方塊。" },
      { part: 1, title: "整座城堡一起移動、旋轉",
        mock: { scene: "baseplate", parts: castle({ wall: true, tower: true, top: true }), handles: { kind: "move", at: [320, 280] }, explorer: EC, select: "城堡", selClass: "Model", focus: [{ t: "explorer", id: "城堡" }, { t: "tool", id: "Move" }, { t: "handle", id: "x" }] },
        acts: [{ d: "在總管點「城堡」模型", f: 0 }, { d: "選移動工具", f: 1 }, { d: "拖曳箭頭，整座城堡一起移動（旋轉也一樣）", f: 2 }],
        see: "所有零件一起移動，相對位置都不會亂掉。",
        ifnot: "只有一個零件在動？你選到的是模型裡面的零件，改點總管裡的「城堡」。",
        tip: "在 3D 視窗點模型的零件，通常會選到整個模型；按住 Alt 再點可以選到單一零件。" },
      { part: 1, title: "取消組合：拆開模型",
        mock: { scene: "baseplate", parts: castle({ wall: true, tower: true, top: true }), open: "Context", selKind: "model", ctxAt: [330, 32], explorer: EC, select: "城堡", focus: [{ t: "item", id: "取消組合" }] },
        acts: [{ d: "想拆開時，在模型上按右鍵選 <b>取消組合</b>（<kbd>Ctrl</kbd>+<kbd>U</kbd>），零件會回到 Workspace", f: 0 }],
        see: "總管裡的「城堡」消失，零件又一個一個列出來。",
        ifnot: "拆錯了？按 Ctrl+Z 復原。",
        tip: "練習完記得再按 Ctrl+G 組回來。" },
      { part: 1, title: "模型和資料夾有什麼不同？",
        mock: { scene: "baseplate", parts: castle({}), drop: "Group", explorer: EC, focus: [{ t: "dd", id: "組合成模型" }, { t: "dd", id: "組合成資料夾" }] },
        acts: [{ d: "<b>組合成模型</b>：變成一個整體，可以一起移動、旋轉", f: 0 }, { d: "<b>組合成資料夾</b>（Ctrl+Alt+G）：只是整理收納，像抽屜一樣；它本身沒有位置，要搬動裡面的東西得先選到它們", f: 1 }],
        see: "你能說出：城堡用模型、「全島的樹」這種收納用資料夾。",
        ifnot: "分不清楚？想想：模型是「一台腳踏車」，資料夾是「放腳踏車零件的箱子」。",
        tip: "總管越來越長時，用資料夾分類：建築、裝飾、關卡……" },
      { part: 1, title: "聯集：把零件合成一個",
        mock: { tab: "Model", scene: "baseplate", parts: castle({ wall: true, tower: true }), explorer: E0, focus: [{ t: "tab", id: "Model" }, { t: "tool", id: "Union" }] },
        acts: [{ d: "切到 <b>模型</b> 分頁", f: 0 }, { d: "選好城牆和塔樓，按 <b>聯集</b>（Ctrl+Shift+G）", f: 1 }],
        see: "兩個零件變成一個，總管裡出現 Union（聯集零件）。",
        ifnot: "聯集按鈕是灰色的？聯集要選「兩個以上的零件」，模型不能直接聯集。",
        tip: "聯集後是一個零件，顏色會統一；按「分離」可以拆回來。" },
      { part: 1, title: "取消：做出「負零件」",
        mock: { tab: "Model", scene: "baseplate", parts: castle({ neg: true, negSel: true }), explorer: E0, focus: [{ t: "part", id: "門洞" }, { t: "tool", id: "Negate" }] },
        acts: [{ d: "插入一個區塊，放在牆上想挖門的位置（要穿過牆）", f: 0 }, { d: "選它，按模型分頁的 <b>取消</b>（Ctrl+Shift+N）", f: 1 }],
        see: "區塊變成半透明的紅色，這就是「負零件」。",
        ifnot: "沒有變紅？確認你選的是單一個零件，而且在模型分頁。",
        tip: "負零件就像「橡皮擦」，等一下和牆聯集時會把重疊的地方擦掉。" },
      { part: 1, title: "聯集挖洞：拱門完成！",
        mock: { tab: "Model", scene: "baseplate", parts: castle({ hole: true, wall: true }), explorer: EU, select: "Union", focus: [{ t: "part", id: "城牆" }, { t: "tool", id: "Union" }, { t: "explorer", id: "Union" }] },
        acts: [{ d: "按住 Ctrl 同時選<b>牆</b>和<b>紅色負零件</b>", f: 0 }, { d: "按 <b>聯集</b>，牆上就挖出一個洞", f: 1 }, { d: "總管裡牆和負零件變成一個 <b>Union</b>，把它的 Name 改回 <code>城牆</code>", f: 2 }],
        see: "牆上出現門洞，紅色零件不見了；總管裡多了一個 Union。",
        ifnot: "整面牆不見了？可能負零件比牆還大；按 Ctrl+Z，把負零件縮小一點。",
        tip: "用圓柱當負零件，就能挖出圓窗。" },
      /* ---------- 第 2 節 ---------- */
      { part: 2, title: "挖錯了？用分離還原",
        mock: { tab: "Model", scene: "baseplate", parts: castle({ hole: true, wall: true }), explorer: EC, focus: [{ t: "tool", id: "Separate" }] },
        acts: [{ d: "選聯集零件，按模型分頁的 <b>分離</b>（Ctrl+Shift+U），就拆回原本的牆和負零件，可以重新調整", f: 0 }],
        see: "牆和紅色負零件又分開了。",
        ifnot: "分離按鈕是灰色的？確認選到的是聯集零件。",
        tip: "負零件想變回一般零件，再按一次「取消」。" },
      { part: 2, title: "存檔",
        mock: { scene: "baseplate", parts: castle({ hole: true }), open: "File", explorer: EC, focus: [{ t: "item", id: "儲存到 Roblox" }, { t: "item", id: "下載複本" }] },
        acts: [{ d: "<b>檔案 → 儲存到 Roblox</b>", f: 0 }, { d: "<b>檔案 → 下載複本</b>，檔名 <code>W06_座號_姓名</code>", f: 1 }],
        see: "兩份都存好了。",
        ifnot: "存檔很慢？聯集零件比較複雜，等一下就好。",
        tip: "做大工程前先存一次檔，挖壞了也有備份。" },
      { part: 2, tier: "g", title: "🟢 城堡或交通工具",
        mock: { scene: "baseplate", parts: castle({}), explorer: EC, focus: [{ t: "explorer", id: "城堡" }, { rect: [150, 160, 360, 240] }] },
        acts: [{ d: "用至少 8 個零件做一座城堡或一台交通工具，組合成模型並取名", f: 0 }, { d: "整個模型移到冒險島的小屋村旁邊", f: 1 }],
        see: "總管裡有一個命名好的模型，可以一次移動。",
        ifnot: "零件跑到模型外面？在總管把它拖進模型裡。",
        tip: "城堡：城牆、塔樓、塔頂、城門；交通工具：車身、輪子、車窗。" },
      { part: 2, tier: "y", title: "🟡 用取消挖出門窗",
        mock: { tab: "Model", scene: "baseplate", parts: castle({ neg: true, negSel: true, wall: true }), explorer: E0, focus: [{ t: "tool", id: "Negate" }, { t: "tool", id: "Union" }] },
        acts: [{ d: "做一個方形門洞和一個圓窗（圓柱當負零件）", f: 0 }, { d: "和牆一起聯集", f: 1 }],
        see: "城牆上有門和圓窗，從門洞看得到裡面。",
        ifnot: "挖不穿？負零件要比牆厚，完全穿過牆。",
        tip: "挖好後測試看看，角色能不能走過門洞。" },
      { part: 2, tier: "r", title: "🔴 雙層巴士",
        mock: { tab: "Model", scene: "baseplate", parts: [{ x: 160, y: 390, w: 300, d: 80, h: 150, c: "#E53935", sel: true, id: "車身" }, { x: 190, y: 330, w: 50, d: 84, h: 30, c: "#BFE3F0", id: "車窗" }, { x: 190, y: 405, w: 40, h: 40, c: "#222", shape: "ball", id: "輪子" }], explorer: E0, focus: [{ t: "part", id: "車身" }, { t: "part", id: "車窗" }] },
        acts: [{ d: "做一台兩層的巴士：上下兩排車窗用負零件挖洞", f: 0 }, { d: "輪子、車燈都放進同一個「巴士」模型", f: 1 }],
        see: "一台可以整台移動的雙層巴士。",
        ifnot: "車窗挖完顏色變了？聯集後顏色會統一，可以在屬性把 UsePartColor 打勾。",
        tip: "先做一個車窗負零件，再用「重複」做出一整排，最後一次聯集。" }
    ],
    codes: [],
    tasks: {
      green: { title: "城堡或交通工具", goal: "用至少 8 個零件做城堡或交通工具，組合成模型並取名。", hints: ["Ctrl＋點選一次選多個", "Ctrl+G 組合成模型"], check: ["至少 8 個零件", "組合成一個模型", "模型有取名字", "可以整體移動", "儲存到 Roblox 並下載複本"] },
      yellow: { title: "挖出門窗", goal: "用取消（負零件）和聯集挖出一個門和一個圓窗。", hints: ["負零件要完全穿過牆", "圓窗用圓柱"], check: ["有方形門洞", "有圓窗", "角色可以走過門洞"] },
      red: { title: "雙層巴士", goal: "做一台上下兩排車窗的雙層巴士。", hints: ["先重複出一整排負零件", "所有零件放進同一個模型"], check: ["上下兩排車窗", "輪子在模型裡", "整台可以移動"] }
    },
    bug: {
      intro: "小 Bug 想在牆上挖一個門，結果聯集後只是多了一個紅色方塊黏在牆上，沒有挖出洞。是哪一步出錯？",
      code: "1. 插入一個區塊，放在牆上門的位置\n2. 把區塊移到穿過牆的位置\n3. 直接選牆和區塊按「聯集」\n4. 存檔",
      line: 3, lang: "text",
      explain: "區塊要先按「取消」變成負零件（半透明紅色），再和牆一起聯集才會挖洞。"
    },
    exit: [
      { q: "想把城堡的 20 個零件變成一個可以一起移動的整體，要用哪個功能？", o: ["組合成資料夾", "組合成模型（Ctrl+G）", "聯集", "重複"], a: 1, e: "模型可以整體移動；資料夾只是收納。" },
      { q: "在牆上挖洞，正確的順序是？", o: ["牆和區塊直接聯集", "區塊按「取消」變負零件 → 和牆一起聯集", "牆按「取消」→ 刪除區塊", "區塊按「分離」"], a: 1, e: "負零件＋聯集＝挖洞。" },
      { q: "聯集後發現挖錯位置，想拆回來重新調整，要按？", o: ["分離", "交錯", "取消組合", "鎖定"], a: 0, e: "分離（Ctrl+Shift+U）把聯集零件拆回原本的零件。" }
    ],
    practice: {
      basic: [
        { type: "tf", q: "按住 Ctrl 再點零件，可以一次選取好幾個。", a: true, e: "按住 Ctrl 加選。" },
        { type: "click", q: "在模型分頁裡，點出可以把零件變成「負零件」的按鈕。", mock: { tab: "Model", scene: "baseplate", parts: castle({}), explorer: E0 }, ans: { t: "tool", id: "Negate" }, e: "模型分頁最右邊的「取消」。" },
        { type: "match", q: "把功能和快捷鍵配對", pairs: [["組合成模型", "Ctrl+G"], ["取消組合", "Ctrl+U"], ["聯集", "Ctrl+Shift+G"], ["分離", "Ctrl+Shift+U"]] }
      ],
      advanced: [
        { type: "click", q: "按下群組的小箭頭後，想做一個只用來收納、不需要整體移動的分類，要點哪一個？", mock: { scene: "baseplate", parts: castle({}), drop: "Group", explorer: E0 }, ans: { t: "dd", id: "組合成資料夾" }, e: "資料夾用來整理收納。" },
        { type: "predict", q: "把一個「一般零件」（不是負零件）和牆一起按聯集，會怎樣？", o: ["牆上挖出洞", "兩個合成一個零件，沒有洞", "兩個都消失", "什麼都不會發生"], a: 1, e: "只有負零件才會挖洞，一般零件聯集只會合在一起。" },
        { type: "mc", q: "小明在 3D 視窗點城堡的塔樓，結果選到整座城堡。他只想選塔樓，可以怎麼做？", o: ["按住 Alt 再點，或在總管展開後點塔樓", "把城堡刪掉", "按播放", "按 Ctrl+G"], a: 0, e: "點模型會選到整個模型；在總管展開或按住 Alt 點可以選到單一零件。" }
      ],
      challenge: [
        { type: "order", q: "排出「在牆上挖一扇圓窗」的步驟", lines: ["插入一個圓柱，轉成穿過牆的方向", "把圓柱移到窗戶的位置", "選圓柱，按模型分頁的「取消」", "按住 Ctrl 選牆和紅色圓柱", "按「聯集」"] },
        { type: "mc", q: "負零件比牆還大、完全包住整面牆。聯集後最可能發生什麼？", o: ["牆上出現一個小洞", "整面牆幾乎被擦掉", "牆變成紅色", "牆變得更厚"], a: 1, e: "負零件會擦掉和它重疊的所有部分。" },
        { type: "mc", q: "整理總管時，下面哪一種分法最合理？", o: ["每台車都用資料夾，全島的樹用模型", "每台車用模型，「所有的樹」用資料夾收納", "全部都不要分組", "全部聯集成一個零件"], a: 1, e: "要整體移動的用模型；只是分類收納的用資料夾。" }
      ]
    },
    paper: { title: "城堡（交通工具）設計圖", prompt: "畫出正面圖，標出哪些零件要組成模型、哪裡要用負零件挖洞（門、窗）。寫下模型的名字。" },
    sims: ["csg"],
    vocab: [
      { t: "模型（Model）", d: "把零件組合成一個整體，可以一起移動" },
      { t: "資料夾（Folder）", d: "只用來整理收納的分類" },
      { t: "取消組合", d: "把模型拆開（Ctrl+U）" },
      { t: "聯集（Union）", d: "把多個零件合成一個零件" },
      { t: "取消（Negate）", d: "把零件變成負零件，聯集時會挖掉重疊部分" },
      { t: "分離（Separate）", d: "把聯集零件拆回原本的零件" }
    ],
    selfstudy: { mins: "70", need: "冒險島_座號" },
    teacher: {
      key: [
        "中文介面的「取消」就是 Negate（負零件），注意與「取消組合」（Ungroup）區分",
        "聯集需選取兩個以上零件；只有負零件會在聯集時挖洞",
        "模型與資料夾的差別：可否整體移動",
        "聯集後顏色會統一，可用屬性 UsePartColor 控制"
      ],
      pitfalls: [
        { p: "聯集按鈕是灰色", f: "需選兩個以上的零件；不能直接選模型" },
        { p: "挖洞變成黏上紅方塊", f: "忘了先按「取消」" },
        { p: "整面牆被擦掉", f: "負零件太大，按分離後縮小" },
        { p: "取消與取消組合混淆", f: "取消＝變負零件（模型分頁）；取消組合＝拆開模型（Ctrl+U）" }
      ],
      prep: ["準備城堡完成圖", "列印設計圖學習單"]
    },
    next: "下週：第一次寫程式！讓便利商店的招牌自己說話、自己變色。"
  });
})(typeof window !== "undefined" ? window : globalThis);
