/* W5 固定、碰撞、存檔與測試（42 週版試作） */
(function (root) {
  const W = (root.WEEKS = root.WEEKS || []);

  /* 本週示意圖共用的 Explorer 與 Properties 內容 */
  const EX = [
    { n: "Workspace", k: "▾" }, { n: "Baseplate", d: 1 },
    { n: "SpawnLocation", d: 1 }, { n: "夢想房間", d: 1, k: "▾" }, { n: "左牆", d: 2 }, { n: "右牆", d: 2 }, { n: "後牆", d: 2 }, { n: "屋頂", d: 2 }, { n: "門簾", d: 2 }
  ];
  const EX2 = EX.slice(0, 3).concat([{ n: "夢想房間", d: 1, k: "▸" }, { n: "隱形牆", d: 1 }, { n: "假地板", d: 1 }]);
  /* 屬性依實際分類順序：外觀 → 資料 → 碰撞 → 零件（Anchored 在最下面的「零件」區） */
  const P = (name, anchored, collide, tr, mat) => [
    { h: "外觀" }, { n: "Material", v: mat || "Plastic" }, { n: "Transparency", v: tr },
    { h: "資料" }, { n: "Name", v: name }, { h: "碰撞" }, { n: "CanCollide", v: collide }, { h: "零件" }, { n: "Anchored", v: anchored }
  ];
  const PM = [{ h: "資料" }, { n: "Name", v: "夢想房間" }, { n: "Parent", v: "Workspace" }, { h: "中心點" }, { n: "WorldPivot", v: "…" }];

  W.push({
    w: 5, sem: 1, unit: "A 認識 Studio", icon: "🏠", color: "#E07A5F",
    title: "固定、碰撞、存檔與測試",
    zone: "小屋村", life: "房子會不會倒？",
    story: "上週你設計了夢想房間。可是一按「播放」，屋頂竟然掉下來了！今天你要當建築檢查員：找出會掉下來的零件、把它們固定好，再做一個像便利商店門口那樣可以穿過去的門簾，最後學會把作品安全地存兩份。",
    product: "可以走進去、不會倒塌的房子（存到雲端＋教室伺服器）",
    goals: [
      "會用左上角的測試控制播放（Test）與停止",
      "知道 Anchored 的用途，能把會掉的零件固定",
      "知道 CanCollide 的用途，能做出可以穿過去的門簾",
      "會「儲存到 Roblox」，並用「下載複本」另存一份到教室伺服器",
      "會用「測試、觀察、記錄、修正」四步驟找 Bug"
    ],
    lesson1: [
      { t: "0–5", d: "情境：播放上週的房子，屋頂掉下來了！為什麼？" },
      { t: "5–12", d: "教師示範：左上角測試控制、Anchored；模擬器「Anchored 掉落實驗」" },
      { t: "12–35", d: "跟做步驟卡 1–10：固定房子、做門簾" },
      { t: "35–40", d: "步驟卡 11–12：存兩份檔案" }
    ],
    lesson2: [
      { t: "0–5", d: "小 Bug 找錯：哪個設定讓房子垮掉？" },
      { t: "5–10", d: "模擬器「看得到？摸得到？」：四種組合" },
      { t: "10–33", d: "三級任務：🟢 可走進去的房子 → 🟡 隱形牆與假地板 → 🔴 Bug 獵人" },
      { t: "33–40", d: "兩位同學展示＋出口卡＋存檔" }
    ],
    steps: [
      /* ---------- 第 1 節：跟著做 ---------- */
      { part: 1, title: "打開上週的作品",
        mock: { scene: "start", focus: [{ t: "start", id: "近期" }, { t: "start", id: "冒險島_17" }], alt: "Studio 開始畫面" },
        acts: [{ d: "在 Studio 開始畫面左邊點 <b>近期（Recent）</b>", f: 0 }, { d: "在「最近的體驗」點你的作品「冒險島_座號」", f: 1 }],
        see: "打開後，看到上週做的夢想房間。",
        ifnot: "清單裡找不到？點左邊的 <b>體驗（Experiences）</b> 再找一次；還是沒有，請老師幫你從教室伺服器開啟 W04 的檔案（<b>檔案 → 從檔案開啟</b>）。",
        tip: "全學年都在同一座冒險島上繼續做，所以每週都打開同一個作品。" },
      { part: 1, title: "認識左上角的測試控制",
        mock: { scene: "house", explorer: EX, props: P("屋頂", false, true, "0", "Wood"), focus: [{ t: "testmode" }, { t: "play" }, { t: "stop" }] },
        acts: [{ d: "<b>測試（Test）下拉選單</b>：選擇測試方式，先用預設的「測試」", f: 0 }, { d: "<b>藍色三角形播放鍵</b>（<kbd>F5</kbd>）：開始測試", f: 1 }, { d: "<b>紅色方塊停止鍵</b>（<kbd>Shift</kbd>+<kbd>F5</kbd>）：結束測試", f: 2 }],
        see: "你知道三個按鈕都在畫面左上角；播放鍵和停止鍵中間的兩條直線是暫停鍵。",
        ifnot: "看到的畫面和舊影片不一樣？新版 Studio 把測試功能從舊的「測試」分頁搬到左上角了，以左上角為準。",
        tip: "測試＝用玩家的角度玩一次自己的作品。「測試」選單裡還有「在此測試」「執行」「團隊測試」「伺服器與客戶端」，後面的單元會用到。" },
      { part: 1, title: "按播放：房子會不會倒？",
        mock: { scene: "fall", playing: true, explorer: EX, props: P("屋頂", false, true, "0", "Wood"), focus: [{ t: "play" }, { rect: [400, 410, 300, 110] }] },
        acts: [{ d: "按藍色播放鍵", f: 0 }, { d: "用 <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 走到房子旁邊看看", f: 1 }],
        see: "屋頂（或其他零件）掉到地上了！",
        ifnot: "什麼都沒掉？代表你上週已經固定好了，可以直接跳到第 9 步。",
        tip: "零件會掉下來是因為「重力」，就像真實世界一樣。" },
      { part: 1, title: "停止測試",
        mock: { scene: "fall", playing: true, explorer: EX, props: P("屋頂", false, true, "0", "Wood"), focus: [{ t: "stop" }] },
        acts: [{ d: "按左上角的紅色方塊停止鍵（或 <kbd>Shift</kbd>+<kbd>F5</kbd>）", f: 0 }],
        see: "測試結束，屋頂回到原本的位置。",
        ifnot: "屋頂停止後還在地上？那是你在編輯模式把它拖下去的，按 <kbd>Ctrl</kbd>+<kbd>Z</kbd> 復原。",
        tip: "測試中改的東西不會被保存，所以修改一定要在停止之後做。" },
      { part: 1, title: "在總管（Explorer）選取屋頂",
        mock: { scene: "house", explorer: EX, props: P("屋頂", false, true, "0", "Wood"), select: "屋頂", focus: [{ t: "explorer", id: "夢想房間" }, { t: "explorer", id: "屋頂" }] },
        acts: [{ d: "點「夢想房間」左邊的小箭頭，把它展開", f: 0 }, { d: "點「屋頂」", f: 1 }],
        see: "3D 畫面中的屋頂出現藍色外框，右邊「屬性」視窗的標題顯示「屋頂」。",
        ifnot: "找不到總管視窗？按<b>首頁（Home）</b>分頁右邊的 <b>總管</b> 按鈕就會打開。也可以直接在 3D 畫面上點屋頂。",
        tip: "零件取一個好名字，以後找東西、寫程式都會很快。" },
      { part: 1, title: "勾選 Anchored",
        mock: { scene: "house", explorer: EX, props: P("屋頂", true, true, "0", "Wood"), select: "屋頂", focus: [{ t: "prop", id: "Anchored" }] },
        acts: [{ d: "在<b>屬性（Properties）</b>視窗往下捲，找到最下面的「<b>零件</b>」分類，把 <b>Anchored</b> 打勾", f: 0 }],
        see: "Anchored 的方框出現勾勾。",
        ifnot: "屬性視窗不見了？按<b>首頁</b>分頁右邊的 <b>屬性</b> 按鈕。找不到 Anchored？看下一張卡的「篩選屬性」妙招。",
        tip: "屬性分成外觀、資料、碰撞、零件等分類，名稱在中文介面裡仍是英文。Anchored＝錨定（固定），像船下錨一樣固定住，不受重力影響。" },
      { part: 1, title: "妙招：用篩選屬性快速找到設定",
        mock: { scene: "house", explorer: EX, props: P("屋頂", true, true, "0", "Wood"), filter: "Anchored", select: "屋頂", focus: [{ t: "filter" }, { t: "prop", id: "Anchored" }] },
        acts: [{ d: "點屬性視窗最上面的「<b>篩選屬性 (Ctrl+Shift+P)</b>」框，打 <code>Anchored</code>", f: 0 }, { d: "清單只剩下 Anchored，直接打勾", f: 1 }],
        see: "屬性清單只顯示名稱有 Anchored 的設定。",
        ifnot: "打字沒反應？先在總管選好零件，再點一下篩選框；要看回全部設定，把框裡的字刪掉。",
        tip: "屬性有幾十個，記不得在哪一區時就用篩選。之後找 CanCollide、Transparency 也一樣。" },
      { part: 1, title: "一次固定整棟房子",
        mock: { scene: "house", explorer: EX, props: PM, select: "夢想房間", selClass: "Model", on: ["Anchor"], focus: [{ t: "explorer", id: "夢想房間" }, { t: "tab", id: "Home" }, { t: "tool", id: "Anchor" }] },
        acts: [{ d: "在總管點「夢想房間」（整個模型 Model）", f: 0 }, { d: "確認上方是 <b>首頁（Home）</b> 分頁", f: 1 }, { d: "按錨形圖示的 <b>固定（Anchor）</b> 按鈕", f: 2 }],
        see: "固定按鈕變成亮起的狀態，房子裡所有零件都固定了。",
        ifnot: "固定按鈕找不到？它在首頁分頁「鎖定」按鈕的右邊。按鈕旁的小箭頭點開還有「按一下物件以固定」開關，打開後在 3D 畫面點哪個零件就固定哪個。",
        tip: "之後做會動的機關（第 12 週起），會動的零件就不能錨定喔！" },
      { part: 1, title: "再測試一次",
        mock: { scene: "fixed", playing: true, explorer: EX, props: P("屋頂", true, true, "0", "Wood"), focus: [{ t: "play" }, { rect: [200, 250, 300, 200] }] },
        acts: [{ d: "按播放", f: 0 }, { d: "繞房子走一圈，檢查每個零件", f: 1 }],
        see: "屋頂和牆壁都停在原位，房子不會倒了！",
        ifnot: "還有東西掉下來？停止測試後找出那個零件，重複第 5–6 步。",
        tip: "這就是工程師說的「修正後再測一次」。" },
      { part: 1, title: "認識 CanCollide：做門簾",
        mock: { scene: "house", explorer: EX, props: P("門簾", true, false, "0.4", "Glass"), select: "門簾", focus: [{ t: "explorer", id: "門簾" }, { t: "prop", id: "CanCollide" }, { t: "prop", id: "Transparency" }] },
        acts: [{ d: "選取門口的「門簾」零件（沒有的話按首頁的 <b>零件</b> 插入一個薄方塊，放在門口）", f: 0 }, { d: "在「<b>碰撞</b>」分類把 <b>CanCollide</b> 的勾取消", f: 1 }, { d: "在「<b>外觀</b>」分類把 <b>Transparency</b> 改成 0.4", f: 2 }],
        see: "門簾變成半透明。",
        ifnot: "Transparency 改不動？點一下數字，刪掉後重新輸入 0.4，再按 <kbd>Enter</kbd>。",
        tip: "CanCollide＝能不能被撞到。就像便利商店門口的塑膠門簾，看得到但可以穿過去。" },
      { part: 1, title: "測試：走進房子",
        mock: { scene: "curtain", playing: true, explorer: EX, props: P("門簾", true, false, "0.4", "Glass"), focus: [{ t: "play" }, { rect: [270, 330, 110, 140] }] },
        acts: [{ d: "按播放", f: 0 }, { d: "走向門簾，穿過去走進房子", f: 1 }],
        see: "角色穿過門簾，走進房子裡。",
        ifnot: "被擋住了？停止後確認選的是門簾而不是牆，而且 CanCollide 真的取消了。",
        tip: "CanCollide 取消、Anchored 勾著＝固定在原地，但可以穿過。" },
      { part: 1, title: "存到 Roblox 雲端",
        mock: { scene: "house", open: "File", explorer: EX, props: P("屋頂", true, true, "0", "Wood"), focus: [{ t: "menu", id: "File" }, { t: "item", id: "儲存到 Roblox" }] },
        acts: [{ d: "點最上方的 <b>檔案（File）</b> 選單", f: 0 }, { d: "選 <b>儲存到 Roblox（Save to Roblox）</b>", f: 1 }],
        see: "作品存到你的 Roblox 帳號；在家登入 Studio，從「近期」就能打開繼續做。",
        ifnot: "跳出視窗要你取名？這是第一次儲存，名稱打「冒險島_座號」，按儲存。",
        tip: "選單裡的「儲存至 Roblox 並附上備註」可以寫下這次改了什麼，像寫日記一樣（例如：W5 固定屋頂、做門簾）。" },
      { part: 1, title: "下載複本到教室伺服器",
        mock: { scene: "house", open: "File", explorer: EX, props: P("屋頂", true, true, "0", "Wood"), focus: [{ t: "menu", id: "File" }, { t: "item", id: "下載複本" }] },
        acts: [{ d: "再點一次 <b>檔案</b>", f: 0 }, { d: "選 <b>下載複本（Download a Copy）</b>，找到 <code>Roblox\\班級\\座號_姓名</code> 資料夾，檔名打 <code>W05_座號_姓名</code>，按存檔", f: 1 }],
        see: "教室伺服器的資料夾裡多了一個 W05_座號_姓名.rbxl。",
        ifnot: "找不到伺服器資料夾？請老師確認網路磁碟有連上；先存到桌面，下課前再請老師協助搬移。",
        tip: "一定要先「儲存到 Roblox」再「下載複本」，兩份才都是最新的。這一份 .rbxl 是交作業和備份用。" },
      /* ---------- 第 2 節：任務提示卡 ---------- */
      { part: 2, tier: "g", title: "🟢 用四步驟檢查整棟房子",
        mock: { scene: "fixed", playing: true, explorer: EX, props: P("屋頂", true, true, "0", "Wood"), focus: [{ t: "play" }, { rect: [180, 230, 360, 240] }, { t: "stop" }] },
        acts: [{ d: "<b>測試</b>：按播放鍵", f: 0 }, { d: "<b>觀察</b>：走遍每個角落，有問題就<b>記錄</b>在 Bug 單", f: 1 }, { d: "按停止後<b>修正</b>，再回到第一步測一次", f: 2 }],
        see: "房子不會倒、門簾穿得過、牆壁撞得到，Bug 單上的問題都打勾了。",
        ifnot: "找不到問題？請同學幫你玩一次，換個人常常會發現新的 Bug。",
        tip: "測試 → 觀察 → 記錄 → 修正，是所有遊戲設計師每天在做的事。" },
      { part: 2, tier: "y", title: "🟡 做一面隱形牆",
        mock: { scene: "invisible", explorer: EX2, props: P("隱形牆", true, true, "1"), select: "隱形牆", focus: [{ t: "prop", id: "Transparency" }, { t: "prop", id: "CanCollide" }] },
        acts: [{ d: "在後院插入一面牆，命名「隱形牆」，<b>Transparency</b> 改成 1", f: 0 }, { d: "<b>CanCollide</b> 保持打勾", f: 1 }],
        see: "測試時看不到牆，角色卻會被擋住。",
        ifnot: "角色直接穿過去了？CanCollide 被取消了，把它勾回來。",
        tip: "做好後放一個小提示（例如地上的箭頭），不然玩家會覺得被騙。" },
      { part: 2, tier: "y", title: "🟡 做一塊假地板",
        mock: { scene: "fakefloor", explorer: EX2, props: P("假地板", true, false, "0"), select: "假地板", focus: [{ t: "explorer", id: "假地板" }, { t: "prop", id: "CanCollide" }] },
        acts: [{ d: "把三塊地板排成一條小路，中間那塊命名「假地板」", f: 0 }, { d: "假地板的 <b>CanCollide</b> 取消勾選（Anchored 要勾著）", f: 1 }],
        see: "測試時，踩上中間那塊會直接掉下去。",
        ifnot: "假地板自己掉下去了？Anchored 沒有勾，記得勾起來。",
        tip: "看得到、踩不到＝假地板；看不到、撞得到＝隱形牆。" },
      { part: 2, tier: "r", title: "🔴 當 Bug 獵人",
        mock: { scene: "fixed", playing: true, explorer: EX, props: P("屋頂", true, true, "0", "Wood"), focus: [{ t: "play" }, { rect: [150, 210, 420, 260] }] },
        acts: [{ d: "到隔壁同學的電腦前，只按播放，不改任何東西", f: 0 }, { d: "找出至少 3 個 Bug，寫在 Bug 單：在哪裡、發生什麼事、怎麼重現", f: 1 }],
        see: "同學依你的 Bug 單修好作品，你們兩個都加分。",
        ifnot: "真的找不到 Bug？改寫 3 個「可以更好玩」的建議。",
        tip: "說「第 2 根柱子會穿過去」比「有 Bug」更有幫助。" }
    ],
    codes: [],
    tasks: {
      green: { title: "可以走進去的房子", goal: "房子按播放後不會倒，門簾可以穿過，作品存了兩份。", hints: ["整棟房子選 Model 後按 Anchor", "門簾：CanCollide 取消、Transparency 0.4"], check: ["按播放屋頂不會掉", "可以穿過門簾走進房子", "牆壁撞得到、不會穿牆", "儲存到 Roblox", "下載複本 W05 檔到教室伺服器"] },
      yellow: { title: "隱形牆與假地板", goal: "在房子後院做一段小挑戰路：至少一面隱形牆和一塊假地板。", hints: ["隱形牆：Transparency 1、CanCollide 打勾", "假地板：CanCollide 取消、Anchored 打勾"], check: ["隱形牆看不到但撞得到", "假地板看得到但會掉下去", "兩個都有 Anchored"] },
      red: { title: "Bug 獵人", goal: "幫同學找出 3 個 Bug，寫成 Bug 單，並協助他修好。", hints: ["只按播放、不改同學的作品", "寫清楚「在哪裡、發生什麼事、怎麼重現」"], check: ["Bug 單有 3 筆", "每筆都寫了位置和重現方法", "同學修好了至少 2 個"] }
    },
    bug: {
      intro: "小 Bug 的房子一按播放就垮了。他的屋頂「屬性」裡哪一項設定錯了？",
      code: "Name = 屋頂\nMaterial = Wood\nAnchored = false（沒勾）\nCanCollide = true\nTransparency = 0",
      line: 3, lang: "text",
      explain: "Anchored 沒有勾，屋頂就會受重力掉下來。把 Anchored 打勾就能固定在原位。"
    },
    exit: [
      { q: "按播放鍵測試時發現屋頂掉了，於是在「測試中」把屋頂的 Anchored 打勾，再按停止。結果會怎樣？", o: ["屋頂已經固定好了", "停止後設定消失，屋頂還是沒有固定", "Studio 會自動存到 Roblox", "屋頂會被刪除"], a: 1, e: "測試中改的東西，停止後都會還原。要先停止，再修改。" },
      { q: "想讓一整棟房子（模型）的所有零件一次固定，最快的方法是？", o: ["一個一個零件勾 Anchored", "把 Transparency 改成 0", "按「鎖定」按鈕", "在總管選整個模型，按首頁分頁的「固定」按鈕"], a: 3, e: "「鎖定」只是讓零件不容易被滑鼠選到，不會防止掉落；要用「固定」。" },
      { q: "便利商店門口的塑膠門簾：要看得到、可以穿過、而且不能掉下來。哪一組設定正確？", o: ["Anchored 勾、CanCollide 不勾", "Anchored 勾、CanCollide 勾", "Anchored 不勾、CanCollide 不勾", "Anchored 不勾、Transparency 1"], a: 0, e: "Anchored 負責不掉，CanCollide 不勾才能穿過；Transparency 只管看不看得到。" }
    ],
    practice: {
      basic: [
        { type: "tf", q: "Anchored 打勾的牆壁，角色走過去會直接穿過去。", a: false, e: "Anchored 只管「會不會掉」；能不能穿過要看 CanCollide。" },
        { type: "click", q: "在圖上點出「停止測試」的按鈕。", mock: { scene: "fall", playing: true, explorer: EX, props: P("屋頂", false, true, "0") }, ans: { t: "stop" }, e: "停止鍵是左上角的紅色方塊，在暫停鍵的右邊。" },
        { type: "click", q: "屬性視窗不見了！在圖上點出可以把它打開的按鈕。", mock: { scene: "house", explorer: EX, select: "屋頂", props: P("屋頂", false, true, "0", "Wood") }, ans: { t: "tool", id: "Properties" }, e: "首頁分頁最右邊有「總管」和「屬性」按鈕。" },
        { type: "mc", q: "測試時發現屋頂掉下來了，正確的處理順序是？", o: ["馬上在測試中勾 Anchored", "直接儲存到 Roblox", "按停止 → 選屋頂 → 勾 Anchored → 再測試一次", "把屋頂刪掉重做"], a: 2, e: "先停止才能保存修改，改完還要再測一次確認。" }
      ],
      advanced: [
        { type: "match", q: "把設定組合和效果配對（都已勾 Anchored）", pairs: [["Transparency 0＋CanCollide 勾", "一般牆壁"], ["Transparency 0＋CanCollide 不勾", "假地板、門簾"], ["Transparency 1＋CanCollide 勾", "隱形牆"], ["Transparency 1＋CanCollide 不勾", "完全感覺不到"]], e: "Transparency 決定看不看得到（0 看得到、1 看不到）；CanCollide 決定撞不撞得到。兩個分開想就不會錯。" },
        { type: "predict", q: "一塊招牌放在 Baseplate 上方半空中，設定是 Anchored 不勾、CanCollide 不勾。按播放後會？", o: ["停在半空中", "掉到 Baseplate 上停住", "掉下去穿過 Baseplate，一直往下掉到看不見", "飛上天"], a: 2, e: "沒錨定會掉；CanCollide 不勾連地板也擋不住，就會穿過去一直往下掉。" },
        { type: "click", q: "已經在總管選好整個「夢想房間」模型。要一次固定全部零件，要按圖上哪個按鈕？", mock: { scene: "house", explorer: EX, select: "夢想房間", selClass: "Model", props: PM }, ans: { t: "tool", id: "Anchor" }, e: "錨形圖示的「固定」按鈕，在「鎖定」右邊。" },
        { type: "predict", q: "整棟房子按了「固定」後，小明又把門框上方「招牌」的 Anchored 取消（招牌下面沒有東西撐著）。按播放後會？", o: ["招牌也不會動", "整棟房子都會倒", "招牌會消失", "只有招牌會掉下來"], a: 3, e: "每個零件的 Anchored 是分開設定的，只有取消的那個零件會受重力影響。" }
      ],
      challenge: [
        { type: "order", q: "把下課前「存兩份」的步驟排好", lines: ["檔案 → 儲存到 Roblox", "檔案 → 下載複本", "找到 Roblox\\班級\\座號_姓名 資料夾", "檔名打 W05_座號_姓名，按存檔"], e: "先存雲端、再下載複本，兩份才都是最新版。" },
        { type: "mc", q: "小華想做一面「看不到、但會擋住角色」的隱形牆。測試時卻發現角色直接穿過去，沒有被擋住。他的設定是 Transparency 1、Anchored 勾、CanCollide 不勾。要改哪一項，牆才會擋住角色？", o: ["Transparency 改成 0", "Anchored 取消", "CanCollide 打勾", "Material 改成 Glass"], a: 2, e: "角色穿過去就是問題所在：CanCollide 不勾＝撞不到。把 CanCollide 勾起來，牆才會擋住角色；Transparency 1 保持看不到。" },
        { type: "predict", q: "小美做假地板時忘了勾 Anchored，設定是 Transparency 0、CanCollide 不勾、Anchored 不勾。按播放後，角色還沒走過去，假地板會怎樣？", o: ["等玩家踩上去才掉", "遊戲一開始假地板就自己往下掉不見了", "假地板變成隱形", "什麼事都沒有"], a: 1, e: "Anchored 沒勾，一開始就受重力往下掉，又穿過地板。所以假地板也要勾 Anchored。" },
        { type: "mc", q: "想做一座「看不到、但可以站上去」的祕密橋，哪一組設定正確？", o: ["Transparency 1、CanCollide 勾、Anchored 勾", "Transparency 0、CanCollide 不勾、Anchored 勾", "Transparency 1、CanCollide 不勾、Anchored 不勾", "Transparency 0.5、CanCollide 勾、Anchored 不勾"], a: 0, e: "看不到＝Transparency 1；站得上去＝CanCollide 勾；不會掉＝Anchored 勾。" },
        { type: "mc", q: "小美在家想接著做這個作品，最方便的方法是？", o: ["到學校伺服器複製檔案", "重新做一次", "用手機打開 .rbxl 檔", "打開 Studio，在「近期」或「從 Roblox 開啟」找到作品"], a: 3, e: "有「儲存到 Roblox」的作品，在任何電腦登入同一個帳號都能打開。" }
      ]
    },
    paper: { title: "Bug 單", prompt: "記錄你（或同學）作品中的問題：在哪裡？發生什麼事？怎麼重現？原因是什麼？修好了沒？至少寫 3 筆。" },
    sims: ["anchored", "collide"],
    vocab: [
      { t: "測試控制", d: "Studio 左上角的「測試」選單、播放鍵、暫停鍵、停止鍵" },
      { t: "Anchored 錨定", d: "勾起來就不受重力影響，固定在原地" },
      { t: "CanCollide 碰撞", d: "勾起來才撞得到、踩得到" },
      { t: "Transparency 透明度", d: "0 看得到，1 看不到" },
      { t: "儲存到 Roblox", d: "存到 Roblox 雲端，在家也能打開" },
      { t: "下載複本", d: "另存一份 .rbxl 檔案到電腦或伺服器，交作業與備份用" },
      { t: "總管／屬性", d: "總管（Explorer）列出所有物件；屬性（Properties）顯示選取物件的設定" },
      { t: "Bug", d: "作品裡不正常的地方" }
    ],
    selfstudy: { mins: "70", need: "上週的夢想房間（沒有的話用 Baseplate 範本蓋一間簡單的房子）" },
    teacher: {
      key: [
        "第一次介紹測試控制：強調在左上角（測試選單、播放、暫停、停止），舊影片裡的「測試」分頁已經不存在",
        "用「按播放屋頂掉下來」製造認知衝突，再引出 Anchored",
        "存檔順序：先「儲存到 Roblox」，再「下載複本」到教室伺服器，兩份才都是最新版",
        "中文介面裡，屬性名稱（Anchored、CanCollide、Transparency）仍是英文，可在屬性視窗上方的「篩選屬性」框搜尋",
        "第 2 節的 Bug 獵人讓學生練習「具體描述問題」，為之後的程式除錯打基礎"
      ],
      pitfalls: [
        { p: "測試中改了東西，停止後不見了", f: "提醒「先停止再修改」；看畫面上方藍色測試橫條判斷狀態" },
        { p: "總管或屬性視窗被關掉", f: "首頁分頁右邊的「總管」「屬性」按鈕，或「視窗」選單" },
        { p: "「固定」按鈕找不到", f: "切到首頁分頁，在「鎖定」右邊（錨形圖示）" },
        { p: "把「鎖定」當成「固定」", f: "鎖定只防止被滑鼠選到，不防止掉落；請用固定" },
        { p: "在家打開是舊版本", f: "下課前一定要「儲存到 Roblox」" },
        { p: "下載複本存錯位置", f: "在存檔視窗上方確認路徑是 Roblox\\班級\\座號_姓名" },
        { p: "門簾穿不過", f: "確認選到門簾而不是牆；CanCollide 取消" }
      ],
      prep: ["準備一棟「沒錨定」的示範房子（屋頂會掉）", "確認教室伺服器資料夾 Roblox\\班級\\座號_姓名 已建立且學生有寫入權限", "列印 Bug 單", "確認教室電腦 Studio 已更新（右上角若出現「重新啟動以更新」請先更新）"]
    },
    next: "下週學「群組、模型與聯集挖洞」：用模型分頁的「取消（Negate）」在牆上挖出門窗，做出城堡或交通工具！"
  });
})(typeof window !== "undefined" ? window : globalThis);
