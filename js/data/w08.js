/* W8 ★小專題 1：夢想小鎮（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const ET = EX(["Baseplate", { n: "小鎮建築", k: "▾" }, { n: "夢想房間", d: 2 }, { n: "城堡", d: 2 }, { n: "便利商店", d: 2 }, { n: "麵包店", d: 2 }, { n: "道路", d: 1 }]);
  const town = (o = {}) => [
    { x: 40, y: 430, w: 600, d: 30, h: 4, c: "#6B6B6B", id: "道路" },
    { x: 60, y: 380, w: 90, d: 60, h: 80, c: "#E07A5F", id: "夢想房間", sel: o.s1 },
    { x: 190, y: 380, w: 110, d: 60, h: 110, c: "#B8B8B8", id: "城堡" },
    { x: 340, y: 380, w: 100, d: 60, h: 70, c: "#F2E6D0", id: "便利商店", sel: o.s3 },
    { x: 350, y: 300, w: 80, d: 6, h: 26, c: o.sign || "#A3A2A5", id: "招牌", text: "便利商店", ts: 11 },
    { x: 480, y: 380, w: 90, d: 60, h: 75, c: "#F4C27A", id: "麵包店", sel: o.s4 }
  ];
  const C = 'local sign = script.Parent\n\nprint("夢想小鎮開張囉！")\nsign.BrickColor = BrickColor.new("Lime green")\nsign.Material = Enum.Material.Neon';
  (root.WEEKS = root.WEEKS || []).push({
    w: 8, sem: 1, unit: "B 造型與程式初體驗", icon: "🏘️", color: "#3D9A8B",
    title: "★小專題 1：夢想小鎮",
    zone: "小鎮", life: "我的社區",
    story: "小屋村越來越熱鬧，島主決定把它升級成「夢想小鎮」！你是小鎮規劃師：先畫企劃、再分區蓋房子、鋪道路，最後讓店家招牌亮起來。完成後還要當評審，用評分規準替同學的小鎮打分數、給建議。",
    product: "至少 4 棟建築＋道路＋1 個會變色的招牌，整理成資料夾的夢想小鎮",
    goals: [
      "會依企劃單規劃小鎮的分區與動線",
      "能綜合運用四大工具、外觀、固定、模型與資料夾完成小鎮",
      "能沿用第 7 週的程式，讓至少 1 個招牌在遊戲開始時變色發光",
      "會用檢查清單測試作品，找出並修正 Bug",
      "會用評分規準給同學具體的優點和建議"
    ],
    lesson1: [
      { t: "0–8", d: "說明任務與評分規準；填寫企劃單" },
      { t: "8–38", d: "步驟卡 1–7：分區、蓋房子、資料夾、招牌程式、測試" },
      { t: "38–40", d: "存檔" }
    ],
    lesson2: [
      { t: "0–22", d: "繼續製作：🟢 4 棟＋招牌 → 🟡 小鎮路燈 → 🔴 多個招牌與導覽" },
      { t: "22–36", d: "同儕互評：每人評 2 位同學" },
      { t: "36–40", d: "根據建議修正＋存檔" }
    ],
    steps: [
      { part: 1, title: "看懂任務與評分規準",
        mock: { scene: "baseplate", parts: town(), explorer: ET, focus: [{ rect: [40, 200, 620, 250] }] },
        acts: [{ d: "讀網頁下方的「紙上設計單」和評分規準：建築數量、道路、外觀變化、招牌程式、整理與測試，各占幾顆星", f: 0 }],
        see: "你知道小鎮至少要有 4 棟建築、道路和 1 個會變色的招牌。",
        ifnot: "看不懂評分規準？舉手問老師，或看老師的範例小鎮。",
        tip: "先決定小鎮的主題：海港小鎮？糖果小鎮？未來城市？" },
      { part: 1, title: "畫企劃：分區與道路",
        mock: { scene: "baseplate", parts: [{ x: 40, y: 430, w: 600, d: 30, h: 4, c: "#6B6B6B", id: "道路", sel: true }, { x: 60, y: 380, w: 90, d: 60, h: 2, c: "#D4E8C4", id: "住宅區" }, { x: 340, y: 380, w: 230, d: 60, h: 2, c: "#F8E1C4", id: "商店區" }], explorer: ET, focus: [{ t: "part", id: "道路" }, { t: "part", id: "住宅區" }, { t: "part", id: "商店區" }] },
        acts: [{ d: "用扁扁的區塊先鋪一條<b>道路</b>（例如 Size 60, 0.2, 6，顏色深灰）", f: 0 }, { d: "用淡色薄區塊標出<b>住宅區</b>", f: 1 }, { d: "和<b>商店區</b>，像在地上畫格子", f: 2 }],
        see: "地上有道路和分區，像都市計畫圖。",
        ifnot: "道路浮在空中？Position 的 Y 設成 0.1 左右，貼在地上。",
        tip: "分區標示做好後可以把 Transparency 調高，或最後刪掉。" },
      { part: 1, title: "沿用夢想房間，再複製改造",
        mock: { scene: "baseplate", parts: town({ s1: true }), open: "Context", selKind: "model", ctxAt: [330, 32], explorer: ET, select: "夢想房間", focus: [{ t: "explorer", id: "夢想房間" }, { t: "item", id: "重複" }] },
        acts: [{ d: "在總管選第 4 週的「夢想房間」模型", f: 0 }, { d: "右鍵 <b>重複</b>，移到住宅區，再改顏色和材質變成另一棟房子", f: 1 }],
        see: "小鎮裡有兩棟樣子不一樣的房子。",
        ifnot: "改顏色時整棟都變了？在總管展開模型，只選要改的那面牆。",
        tip: "重複模型很快，但一定要改造，評分規準有「外觀變化」。" },
      { part: 1, title: "蓋商店區：至少 2 間店",
        mock: { scene: "baseplate", parts: town({ s3: true, s4: true }), explorer: ET, focus: [{ t: "part", id: "便利商店" }, { t: "part", id: "麵包店" }] },
        acts: [{ d: "蓋一間<b>便利商店</b>（可以沿用第 7 週的招牌）", f: 0 }, { d: "再蓋一間你喜歡的店：麵包店、書店、冰店……", f: 1 }],
        see: "商店區有兩間不同的店。",
        ifnot: "店蓋好後找不到？在總管搜尋店名，選取後按 F。",
        tip: "每棟建築都組合成模型並取名，例如「麵包店」。" },
      { part: 1, title: "用資料夾整理所有建築",
        mock: { scene: "baseplate", parts: town(), drop: "Group", explorer: ET, focus: [{ t: "dd", id: "組合成資料夾" }, { t: "explorer", id: "小鎮建築" }] },
        acts: [{ d: "按住 Ctrl 選好所有建築模型，按群組下拉的 <b>組合成資料夾</b>（Ctrl+Alt+G）", f: 0 }, { d: "資料夾取名「小鎮建築」", f: 1 }],
        see: "總管裡有一個「小鎮建築」資料夾，打開是各棟建築。",
        ifnot: "按成組合成模型了？按 Ctrl+Z 復原再選一次。",
        tip: "總管整整齊齊，評分規準「整理」那一項就拿到星星了。" },
      { part: 1, title: "讓招牌亮起來",
        mock: { scene: "script", code: C, explorer: EX(["Baseplate", "小鎮建築", { n: "招牌", k: "▾" }, { n: "Script", d: 2 }]), select: "Script", focus: [{ t: "line", id: 1 }, { t: "line", id: 4 }, { t: "line", id: 5 }] },
        acts: [{ d: "在招牌裡插入 Script，寫 <code>local sign = script.Parent</code>", f: 0 }, { d: "改顏色", f: 1 }, { d: "改成霓虹材質", f: 2 }],
        see: "按播放後招牌變色發光，輸出視窗出現開張訊息。",
        ifnot: "出現紅字？看行號，對照屬性名稱的大小寫。",
        tip: "可以直接複製第 7 週的程式，改成你小鎮的顏色。" },
      { part: 1, title: "測試檢查清單",
        mock: { scene: "baseplate", parts: town({ sign: "#3BD16F" }), playing: true, heroes: [[300, 440]], explorer: ET, output: ["21:20:05.330  夢想小鎮開張囉！  -  伺服器 - Script:3"], focus: [{ t: "play" }, { t: "part", id: "招牌" }, { t: "output" }] },
        acts: [{ d: "按播放，走遍整個小鎮", f: 0 }, { d: "檢查：招牌有沒有變色？", f: 1 }, { d: "輸出有沒有紅字？房子會不會倒（Anchored）？會不會穿牆（CanCollide）？", f: 2 }],
        see: "檢查清單每一項都打勾。",
        ifnot: "有東西掉下來？停止後選它，把 Anchored 打勾。",
        tip: "把找到的 Bug 寫在設計單背面，修好一個劃掉一個。" },
      { part: 1, title: "存檔",
        mock: { scene: "baseplate", parts: town(), open: "File", explorer: ET, focus: [{ t: "item", id: "儲存到 Roblox" }, { t: "item", id: "下載複本" }] },
        acts: [{ d: "<b>檔案 → 儲存到 Roblox</b>", f: 0 }, { d: "<b>檔案 → 下載複本</b>，檔名 <code>W08_座號_姓名</code>", f: 1 }],
        see: "小專題的進度存好了。",
        ifnot: "存檔前請先按停止。",
        tip: "小專題做兩節課，下課前都要存。" },
      /* ---------- 第 2 節 ---------- */
      { part: 2, tier: "g", title: "🟢 完成夢想小鎮",
        mock: { scene: "baseplate", parts: town({ sign: "#3BD16F" }), explorer: ET, focus: [{ rect: [40, 200, 620, 250] }, { t: "explorer", id: "小鎮建築" }] },
        acts: [{ d: "至少 4 棟建築、1 條道路、1 個會變色的招牌", f: 0 }, { d: "建築都在「小鎮建築」資料夾裡", f: 1 }],
        see: "評分規準的基本項目全部達成。",
        ifnot: "時間不夠？先求 4 棟都有，再慢慢加細節。",
        tip: "從玩家的高度（播放）看一看，小鎮像不像一個真的社區？" },
      { part: 2, tier: "y", title: "🟡 小鎮路燈",
        mock: { tab: "Model", scene: "baseplate", parts: town().concat([{ x: 300, y: 430, w: 8, h: 90, c: "#4A4A4A", shape: "cyl", id: "燈柱" }, { x: 296, y: 340, w: 18, c: "#FFF2A8", shape: "ball", id: "燈泡" }]), drop: "Effects", explorer: ET, focus: [{ t: "part", id: "燈泡" }, { t: "dd", id: "點光源" }] },
        acts: [{ d: "用圓柱做燈柱、球體做燈泡，燈泡 Material 改成霓虹", f: 0 }, { d: "選燈泡，按模型分頁 <b>效果</b> 的小箭頭，選 <b>點光源</b>", f: 1 }],
        see: "燈泡會發光，周圍的地面也被照亮。",
        ifnot: "看不出亮光？光在白天不明顯，第 16 週會學調成晚上。",
        tip: "做好一盞路燈組成模型，再用重複沿著道路排一排。" },
      { part: 2, tier: "r", title: "🔴 多個招牌＋小鎮導覽",
        mock: { scene: "script", code: 'local sign = script.Parent\n\nprint("歡迎來到夢想小鎮！")\nprint("往前走是麵包店，右轉是城堡")\nsign.BrickColor = BrickColor.new("Bright orange")\nsign.Material = Enum.Material.Neon', explorer: EX(["Baseplate", "小鎮建築", { n: "麵包店招牌", k: "▾" }, { n: "Script", d: 2 }]), select: "Script", focus: [{ t: "line", id: 3 }, { t: "line", id: 5 }] },
        acts: [{ d: "每間店都有自己的招牌程式，用 print 寫出小鎮導覽", f: 0 }, { d: "每個招牌顏色都不一樣", f: 1 }],
        see: "按播放後所有招牌一起亮起來，輸出視窗出現完整的小鎮導覽。",
        ifnot: "輸出順序亂亂的？不同 Script 誰先跑不一定，這是正常的。",
        tip: "每個 Script 都放在自己的招牌裡，script.Parent 才會找對招牌。" },
      { part: 2, title: "同儕互評：當小鎮評審",
        mock: { scene: "baseplate", parts: town({ sign: "#3BD16F" }), playing: true, heroes: [[200, 440]], explorer: ET, focus: [{ t: "play" }, { rect: [40, 200, 620, 250] }] },
        acts: [{ d: "到兩位同學的電腦前，只按播放、不修改作品", f: 0 }, { d: "依評分規準給星星，並寫下 1 個優點和 1 個具體建議", f: 1 }],
        see: "你的互評單寫好了 2 位同學的評語。",
        ifnot: "不知道怎麼寫建議？用「如果……會更好，因為……」的句型。",
        tip: "好的建議要具體：說「道路可以接到城堡門口」比說「不錯」更有幫助。" }
    ],
    codes: [
      { title: "小鎮招牌程式", where: "招牌 › Script", code: C, notes: { 1: "找到放程式的招牌。", 3: "開張訊息會印在輸出視窗。", 4: "換成你小鎮的主題色。", 5: "霓虹材質會發光。" } }
    ],
    tasks: {
      green: { title: "夢想小鎮", goal: "完成至少 4 棟建築、道路與 1 個會變色的招牌，並用資料夾整理。", hints: ["重複模型後一定要改造", "建築放進「小鎮建築」資料夾"], check: ["至少 4 棟建築", "有道路與分區", "1 個會變色的招牌（程式）", "所有建築都固定、不會倒", "完成同儕互評 2 份", "儲存到 Roblox 並下載複本"] },
      yellow: { title: "小鎮路燈", goal: "做一排會發光的路燈。", hints: ["燈泡用霓虹材質", "模型分頁 效果 → 點光源"], check: ["燈泡有點光源", "路燈組成模型", "沿著道路排列"] },
      red: { title: "多個招牌＋導覽", goal: "每間店都有自己的招牌程式，並用 print 做小鎮導覽。", hints: ["每個 Script 放在自己的招牌裡", "每個招牌顏色不同"], check: ["至少 3 個招牌程式", "導覽至少 3 句", "測試沒有紅字"] }
    },
    bug: {
      intro: "小 Bug 的小鎮測試時，麵包店的屋頂掉到地上了。他的檢查清單哪一項沒做好？",
      code: "□ 每棟建築都組合成模型並取名\n□ 所有建築放進「小鎮建築」資料夾\n□ 屋頂和牆的 Anchored 都打勾\n□ 招牌程式沒有紅字",
      line: 3, lang: "text",
      explain: "零件沒有錨定（Anchored），測試時就會受重力掉下來。"
    },
    exit: [
      { q: "評分規準裡「整理」這一項，最適合用什麼方法達成？", o: ["把所有零件聯集成一個", "用資料夾把建築分類、每個模型都取名", "把總管關掉", "刪掉看不到的零件"], a: 1, e: "資料夾＋命名，讓總管一目了然。" },
      { q: "同學的小鎮很棒，下面哪一句是最「具體」的建議？", o: ["不錯喔", "加油", "道路如果接到城堡門口，玩家會更容易找到城堡", "我覺得普通"], a: 2, e: "具體建議要說出「哪裡、怎麼改、為什麼」。" },
      { q: "兩間店的招牌都要變色，Script 應該怎麼放？", o: ["每個招牌裡各放一個 Script", "全部放在 Workspace 一個 Script 就好", "放在 Players 裡", "放在小鎮建築資料夾裡"], a: 0, e: "script.Parent 才會分別找到各自的招牌。" }
    ],
    practice: {
      basic: [
        { type: "tf", q: "互評時可以直接幫同學修改他的作品。", a: false, e: "互評只看、只按播放，用文字給建議。" },
        { type: "click", q: "想把所有建築收進一個分類用的資料夾。打開群組下拉後要點哪一項？", mock: { scene: "baseplate", parts: town(), drop: "Group", explorer: ET }, ans: { t: "dd", id: "組合成資料夾" }, e: "資料夾用來收納分類。" },
        { type: "mc", q: "小鎮企劃最先要做的是？", o: ["寫程式", "決定主題並規劃分區與道路", "上傳海報", "同儕互評"], a: 1, e: "先規劃再動手，蓋起來才不會亂。" }
      ],
      advanced: [
        { type: "click", q: "想在燈泡上加一個會照亮四周的光。打開模型分頁的效果下拉後，要點哪一項？", mock: { tab: "Model", scene: "baseplate", parts: town(), drop: "Effects", explorer: ET }, ans: { t: "dd", id: "點光源" }, e: "點光源會向四面八方發光。" },
        { type: "predict", q: "小明把夢想房間「重複」一次，沒有改任何東西就放在旁邊。依評分規準，「外觀變化」這一項最可能？", o: ["拿滿分", "拿不到星星，因為兩棟一模一樣", "加分", "沒有影響"], a: 1, e: "重複後一定要改造，才有變化。" },
        { type: "order", q: "排出完成小專題的建議順序", lines: ["填企劃單、決定主題", "鋪道路、畫分區", "蓋建築並組成模型", "加上招牌程式", "按播放用檢查清單測試", "修正 Bug 後存檔"] }
      ],
      challenge: [
        { type: "mc", q: "測試時輸出出現：「Workspace.麵包店招牌.Script:4: Brickcolor is not a valid member……」。要先去哪裡修？", o: ["麵包店招牌裡 Script 的第 4 行", "所有招牌的第 1 行", "麵包店的屋頂", "城堡"], a: 0, e: "紅字會寫出是哪個物件的哪個 Script、第幾行。" },
        { type: "mc", q: "小美有 3 個招牌，但只有一個會變色。最可能的原因是？", o: ["另外兩個招牌裡沒有 Script", "招牌太大", "資料夾名稱錯了", "道路太長"], a: 0, e: "每個招牌都要有自己的 Script。" },
        { type: "mc", q: "評分規準中，哪一項最能證明你「測試過」作品？", o: ["作品很大", "檢查清單全部打勾，並修好找到的 Bug", "用了很多顏色", "總管很長"], a: 1, e: "測試→記錄→修正，是設計師的工作流程。" }
      ]
    },
    paper: { title: "夢想小鎮企劃單＋評分規準", prompt: "企劃：小鎮主題、分區圖（住宅區、商店區、道路）、4 棟建築的名稱與外觀、招牌要變成什麼顏色。評分規準（每項 1～3 顆星）：①建築數量與完成度 ②道路與分區 ③外觀變化（顏色、材質、形狀） ④招牌程式 ⑤整理（模型命名、資料夾） ⑥測試與修正。背面寫下互評的優點與建議。" },
    sims: [],
    vocab: [
      { t: "企劃", d: "動手前先想好主題、分區和要做的東西" },
      { t: "評分規準", d: "評分的標準，每一項說清楚怎樣算做得好" },
      { t: "同儕互評", d: "同學之間互相看作品、給具體建議" },
      { t: "點光源", d: "向四面八方發光的光源效果" },
      { t: "檢查清單", d: "測試時逐項確認，避免漏掉 Bug" }
    ],
    selfstudy: { mins: "90", need: "冒險島_座號（含夢想房間、城堡、招牌）" },
    teacher: {
      key: [
        "小專題重點是「綜合運用＋流程」：企劃 → 製作 → 測試 → 互評 → 修正",
        "評分規準 6 項各 1～3 顆星：完成度、道路與分區、外觀變化、招牌程式、整理、測試與修正",
        "互評只能觀看與播放，不得修改他人作品；建議使用「如果……會更好，因為……」句型",
        "多個 Script 的輸出順序不固定，可順勢說明程式同時執行"
      ],
      pitfalls: [
        { p: "整節課都在蓋第一棟", f: "提醒先求 4 棟有基本外型，再加細節" },
        { p: "重複模型後沒改造", f: "對照評分規準「外觀變化」" },
        { p: "互評只寫「讚」", f: "要求寫出 1 個優點＋1 個具體建議" },
        { p: "路燈在白天看不出效果", f: "說明第 16 週會調整 ClockTime" }
      ],
      prep: ["列印企劃單、評分規準與互評單", "準備教師範例小鎮", "安排互評的座位輪替表"]
    },
    next: "下週：打開地形編輯器，一鍵產生山脈和平原，再用筆刷雕出臺灣的高山與溪谷！"
  });
})(typeof window !== "undefined" ? window : globalThis);
