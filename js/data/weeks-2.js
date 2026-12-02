/* Roblox Studio 遊戲設計課程：W7–W11 課程資料（網站與投影片共用） */
(function (root) {
  const W = (root.WEEKS = root.WEEKS || []);

  /* ---------------- W7 ---------------- */
  W.push({
    w: 7, stage: 1, icon: "🏰", color: "#F2A541", project: true,
    title: "階段總專案：天空之城跑酷",
    zone: "天空之城", life: "闖關遊戲大會",
    hook: "園遊會的闖關遊戲，每一關都有不同挑戰！今天你是關卡設計師，把 W1–6 學到的建造、機關、程式全部用上，打造一座漂浮在雲端的「天空之城跑酷」。",
    product: "個人跑酷地圖（8 關以上，含機關與程式）",
    goals: [
      "會填寫遊戲企劃單，先規劃再動手",
      "整合地形、Constraint 機關、Touched 程式、迴圈或 Tween 動畫",
      "會試玩同學作品，給出「一個優點＋一個建議」",
      "依回饋修正自己的作品"
    ],
    lesson1: [
      { t: "0–8", d: "說明專案條件與評分規準；發企劃單" },
      { t: "8–15", d: "填寫企劃單：名稱、故事、8 關、3 種機關" },
      { t: "15–38", d: "開始建造：先做起點、終點與前 4 關" },
      { t: "38–40", d: "存檔" }
    ],
    lesson2: [
      { t: "0–20", d: "完成後 4 關、加入裝飾與終點旗" },
      { t: "20–35", d: "同儕試玩：每人試玩 2 位同學作品，填星星與願望卡" },
      { t: "35–40", d: "依回饋修正＋存檔交件" }
    ],
    steps: [
      { title: "讀懂評分規準", body: "四個向度：<b>功能完整、程式正確、創意設計、可玩性</b>，每項 1–3 分。先看清楚「3 分」要做到什麼。", tip: "規準在下方「三級任務」和教師頁都看得到。" },
      { title: "填寫企劃單", body: "寫下：遊戲名稱、一句話故事（例如「勇者要穿越雲端回到天空之城」）、8 關各是什麼、要用哪 3 種機關。", tip: "先畫草圖再建造，會快很多。" },
      { title: "在天空蓋起點", body: "在冒險島上空（Y 約 200）放 SpawnLocation 和一塊起點平台。下方鋪大片岩漿或雲海，掉下去就重來。", tip: "雲海可以用白色 Neon 零件加 Transparency 0.3。" },
      { title: "依序建造 8 關", body: "照企劃單一關一關做。每做好一關就按播放試跳，不要全部做完才測。", tip: "難度要越來越難：前面簡單，最後一關最刺激。" },
      { title: "放入機關", body: "從 W4–6 選至少 3 種：假地板／隱形牆、馬達轉盤、蹺蹺板、碎裂玻璃、岩漿、風車、Tween 電梯。", tip: "可以從自己冒險島的其他區域複製過來（Ctrl+C、Ctrl+V）。" },
      { title: "終點與裝飾", body: "終點放一支大旗子（圓柱＋Neon 方塊），周圍用地形或零件做出「天空之城」的城堡感。", tip: "記得全部該 Anchored 的都要勾。" },
      { title: "同儕試玩", body: "到同學電腦前試玩，填寫「星星與願望卡」：⭐ 我最喜歡的地方、🌠 我希望可以……", tip: "回饋要具體：「第 3 關跳板太遠」比「太難」更有幫助。" },
      { title: "修正與交件", body: "依至少一則回饋修正 → Ctrl+S 存到 Roblox → 另存 <code>W07_座號_姓名.rbxl</code> 到伺服器。", tip: "交件前自己再從頭玩一次。" }
    ],
    codes: [],
    tasks: {
      green: { title: "達成必備條件", goal: "起點、8 關、1 個 Constraint 機關、1 個 Touched 程式、1 個迴圈或 Tween 動畫、終點。", hints: ["照企劃單一關一關做", "每關做完就測試"], check: ["有 SpawnLocation 起點", "至少 8 關", "至少 1 個 Constraint 機關", "至少 1 個 Touched 程式", "至少 1 個迴圈或 Tween", "有終點"] },
      yellow: { title: "主題與氣氛", goal: "加入地形或零件裝飾，讓地圖有清楚的「天空之城」主題。", hints: ["雲海、城堡、彩虹橋", "不同關卡用不同顏色區分"], check: ["看得出主題", "裝飾不影響跳躍"] },
      red: { title: "隱藏捷徑或彩蛋", goal: "藏一條只有細心玩家才找得到的捷徑，或一個驚喜彩蛋。", hints: ["隱形牆可以做成隱藏橋", "彩蛋可以是寫著你名字的發光招牌"], check: ["有捷徑或彩蛋", "同學試玩時發現會很驚喜"] }
    },
    bug: {
      intro: "小 Bug 的跑酷地圖一播放，角色就出生在地面而不是天上。他漏了什麼？",
      code: "1. 在天上蓋好 8 關\n2. 在天上放了 SpawnLocation\n3. 地面上原本 Baseplate 的 SpawnLocation 沒刪掉\n4. 按播放",
      line: 3, lang: "text",
      explain: "有兩個重生點時，角色可能出生在任何一個。刪除地面的重生點，或把它移到天上。"
    },
    exit: [
      { q: "給同學回饋時，哪一句最有幫助？", o: ["好爛", "很好玩", "第 3 關跳板太遠，可以拉近 2 格", "隨便"], a: 2, e: "具體指出位置和建議，對方才知道怎麼改。" },
      { q: "建造跑酷時，什麼時候該試玩？", o: ["全部做完再試", "每做好一關就試", "不用試", "交件後"], a: 1, e: "邊做邊測，問題比較好找。" },
      { q: "角色出生在錯的地方，最可能的原因是？", o: ["有多個 SpawnLocation", "沒有 Anchored", "沒有存檔", "Material 錯"], a: 0, e: "多個重生點會隨機出生。" }
    ],
    practice: [
      { type: "mc", q: "企劃單最先要寫的是？", o: ["程式碼", "遊戲名稱與一句話故事", "評分", "存檔名稱"], a: 1, e: "先想清楚要做什麼遊戲。" },
      { type: "match", q: "把機關和它用到的技術配對", pairs: [["碎裂玻璃", "Touched 程式"], ["馬達轉盤", "HingeConstraint"], ["上下電梯", "TweenService"], ["旋轉風車", "while 迴圈"]] },
      { type: "tf", q: "跑酷難度應該從第一關就最難。", a: false, e: "由易到難，玩家才玩得下去。" },
      { type: "mc", q: "下列哪一項「不屬於」評分向度？", o: ["功能完整", "程式正確", "零件越多越好", "可玩性"], a: 2, e: "零件數量不是評分重點，好不好玩才是。" },
      { type: "tf", q: "從自己冒險島的其他區域複製機關過來是可以的。", a: true, e: "重複利用自己做過的東西是好習慣。" }
    ],
    paper: { title: "天空之城企劃單", prompt: "遊戲名稱／一句話故事／8 關設計草圖（每關一格，畫側面圖）／我要用的 3 種機關／我想給玩家的驚喜。" },
    sims: [],
    vocab: [
      { t: "企劃單", d: "動手做遊戲前的規劃表" },
      { t: "同儕試玩", d: "請同學玩自己的遊戲並給回饋" },
      { t: "可玩性", d: "遊戲好不好玩、難度合不合理" }
    ],
    rubric: true,
    teacher: {
      key: ["第 1 節前 15 分鐘務必讓每人完成企劃單再動手", "巡堂時檢查是否邊做邊測", "試玩時提供回饋句型：「我喜歡……因為……」「如果……會更好」"],
      pitfalls: [
        { p: "做太大做不完", f: "先完成 8 關必備，再加裝飾" },
        { p: "複製別區機關後程式失效", f: "確認 Script 有跟著零件一起複製" },
        { p: "試玩時改到別人作品", f: "試玩只能按播放，不能動 Studio 編輯" }
      ],
      prep: ["列印企劃單與星星願望卡", "評分規準投影片"]
    },
    next: "第二階段開始！下週到寶藏海灘收集金幣，學會做計分板。"
  });

  /* ---------------- W8 ---------------- */
  W.push({
    w: 8, stage: 2, icon: "🪙", color: "#E9B949",
    title: "尋寶大冒險：金幣收集與計分板",
    zone: "寶藏海灘", life: "超商集點、集點卡",
    hook: "超商買東西會集點，集滿就能換獎品！今天在寶藏海灘撒滿金幣，玩家撿到就加分，右上角還會顯示分數排行榜。",
    product: "金幣收集系統（含計分板）",
    goals: [
      "知道「變數」是可以存數字的盒子",
      "會在 ServerScriptService 建立 leaderstats 計分板",
      "會讓金幣被撿到後加分並消失（Destroy）",
      "會用 debounce 防止一次加很多分"
    ],
    lesson1: [
      { t: "0–5", d: "集點卡討論：店員怎麼記住你有幾點？" },
      { t: "5–15", d: "模擬器：變數盒子" },
      { t: "15–35", d: "跟做：建立計分板 → 播放看到 Coins" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "模擬器：沒有 debounce 時一次加 6 分？" },
      { t: "5–15", d: "示範金幣程式與修 Bug" },
      { t: "15–35", d: "三級任務：10 枚金幣 → 大寶石 → 假金幣與音效" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "建立計分板 Script", body: "Explorer → <b>ServerScriptService</b> → ＋ → <b>Script</b> → 改名 <b>Leaderboard</b>，打入「計分板」程式碼。", tip: "leaderstats 一定要全小寫，Roblox 才認得。" },
      { title: "播放看計分板", body: "按播放 → 畫面右上角出現你的名字和 <b>Coins 0</b>。", tip: "沒出現？檢查 Output 紅字，以及 leaderstats 拼字。" },
      { title: "做一枚金幣", body: "插入 <b>圓柱（Cylinder）</b> → 大小 0.4×3×3 → 黃色、<b>Neon</b> → 旋轉成立起來 → <b>Anchored 勾</b>、<b>CanCollide 取消</b> → 改名 <b>Coin</b>。", tip: "CanCollide 取消，角色才能穿過去「撿」，Touched 還是會觸發。" },
      { title: "金幣程式", body: "在 Coin 裡新增 Script，打入「金幣」程式碼。播放 → 走過金幣 → 分數 +1，金幣消失！", tip: "GetPlayerFromCharacter：從角色找到是哪一位玩家。" },
      { title: "觀察 debounce", body: "把 <code>if player and not collected then</code> 改成 <code>if player then</code>、拿掉 <code>coin:Destroy()</code> 試試：一碰就加好幾分！再改回來。", tip: "Touched 一碰會觸發好多次，所以要用 collected 記住「已經撿過了」。" },
      { title: "讓金幣轉起來", body: "複習 W6：在金幣程式最後加上一個 while 迴圈讓它旋轉（範例在程式碼卡最後）。", tip: "注意：旋轉迴圈要放在最後面，因為它會一直跑不會結束。" },
      { title: "複製撒金幣", body: "選 Coin → Ctrl+D 複製，拉到海灘各處，至少 10 枚。每一枚都有自己的程式。", tip: "可以藏在高處或洞穴裡，增加尋寶樂趣。" },
      { title: "存檔", body: "Ctrl+S 存到 Roblox。下週的 NPC 會要求玩家「收集 5 枚金幣」，所以金幣一定要保留！", tip: "另存 W08 到伺服器。" }
    ],
    codes: [
      {
        title: "計分板", where: "ServerScriptService 裡的 Script",
        code: "-- 每位玩家進入遊戲時建立計分板\ngame.Players.PlayerAdded:Connect(function(player)\n    local leaderstats = Instance.new(\"Folder\")\n    leaderstats.Name = \"leaderstats\"\n    leaderstats.Parent = player\n\n    local coins = Instance.new(\"IntValue\")\n    coins.Name = \"Coins\"\n    coins.Value = 0\n    coins.Parent = leaderstats\nend)",
        notes: { 2: "當有玩家進入遊戲（PlayerAdded）時……", 3: "新做一個資料夾", 4: "名字一定要叫 leaderstats（全小寫），Roblox 才會顯示在右上角", 5: "把資料夾放進這位玩家裡", 7: "新做一個「整數盒子」IntValue", 8: "盒子名稱 Coins，會顯示成計分板的欄位名稱", 9: "一開始是 0 分", 10: "放進 leaderstats 資料夾" }
      },
      {
        title: "金幣", where: "放在 Coin 零件裡的 Script",
        code: "-- 撿到金幣：加 1 分，金幣消失\nlocal coin = script.Parent\nlocal collected = false   -- 記住有沒有被撿過\n\ncoin.Touched:Connect(function(hit)\n    local player = game.Players:GetPlayerFromCharacter(hit.Parent)\n    if player and not collected then\n        collected = true\n        player.leaderstats.Coins.Value += 1\n        coin:Destroy()\n    end\nend)",
        notes: { 3: "變數 collected：還沒被撿＝false", 5: "金幣被碰到時……", 6: "找出碰到的是哪位玩家（不是玩家就會是 nil）", 7: "是玩家，而且還沒被撿過", 8: "立刻記住「撿過了」，防止重複加分", 9: "這位玩家的 Coins 加 1（+= 1 就是加 1）", 10: "Destroy＝把金幣刪掉" }
      },
      {
        title: "金幣旋轉（加在金幣程式最後）", where: "接在金幣程式的最後面",
        code: "while coin.Parent do\n    coin.CFrame = coin.CFrame * CFrame.Angles(0, math.rad(3), 0)\n    task.wait(0.03)\nend",
        notes: { 1: "金幣還在（還沒被 Destroy）就一直轉", 2: "每次轉 3 度，和 W6 風車一樣的寫法" }
      }
    ],
    tasks: {
      green: { title: "10 枚金幣", goal: "做出計分板，海灘上放 10 枚撿到會加分的金幣。", hints: ["做好一枚再複製", "leaderstats 全小寫"], check: ["右上角有 Coins", "撿到加 1 分", "金幣撿到後消失"] },
      yellow: { title: "大寶石 5 分", goal: "再做一種「寶石」，撿到加 5 分。", hints: ["複製金幣，改顏色、形狀", "把 += 1 改成 += 5"], check: ["寶石外觀不同", "撿到加 5 分"] },
      red: { title: "假金幣與音效", goal: "做會扣 2 分的「假金幣」，並讓撿到真金幣時發出音效。", hints: ["假金幣用 -= 2", "在金幣裡放 Sound，Destroy 前先 Play；或用 W11 會學到的方法"], check: ["假金幣扣分", "撿到真金幣有聲音"] }
    },
    bug: {
      intro: "小 Bug 的計分板沒有出現在右上角。哪一行錯了？",
      code: "game.Players.PlayerAdded:Connect(function(player)\n    local leaderstats = Instance.new(\"Folder\")\n    leaderstats.Name = \"Leaderstats\"\n    leaderstats.Parent = player\n    local coins = Instance.new(\"IntValue\")\n    coins.Name = \"Coins\"\n    coins.Parent = leaderstats\nend)",
      line: 3, lang: "lua",
      explain: "名稱必須是全小寫的 \"leaderstats\"，大寫 L 的話 Roblox 不會顯示計分板。"
    },
    exit: [
      { q: "「變數」最像什麼？", o: ["會記數字的盒子", "一種零件", "一種材質", "一個視窗"], a: 0, e: "變數可以存數字或文字，之後可以改。" },
      { q: "計分板資料夾一定要叫什麼名字？", o: ["Leaderstats", "leaderstats", "score", "Coins"], a: 1, e: "全小寫 leaderstats。" },
      { q: "為什麼金幣程式要用 collected 變數？", o: ["讓金幣發光", "防止碰一次加很多分", "讓金幣旋轉", "存檔用"], a: 1, e: "Touched 會觸發很多次，要記住撿過了。" }
    ],
    practice: [
      { type: "predict", q: "玩家撿了 3 枚金幣（各 +1）和 1 顆寶石（+5），分數是？", o: ["4", "8", "9", "15"], a: 1, e: "3＋5＝8。" },
      { type: "bug", q: "哪一行會讓分數沒有增加？", code: "coin.Touched:Connect(function(hit)\n    local player = game.Players:GetPlayerFromCharacter(hit.Parent)\n    if player then\n        player.leaderstats.coins.Value += 1\n        coin:Destroy()\n    end\nend)", line: 4, e: "盒子名稱是 Coins（大寫 C），程式要寫得一模一樣。" },
      { type: "order", q: "把金幣程式排好", lines: ["local coin = script.Parent", "local collected = false", "coin.Touched:Connect(function(hit)", "    local player = game.Players:GetPlayerFromCharacter(hit.Parent)", "    if player and not collected then", "        collected = true", "        player.leaderstats.Coins.Value += 1", "        coin:Destroy()", "    end", "end)"] },
      { type: "mc", q: "coin:Destroy() 的作用是？", o: ["讓金幣變大", "刪除金幣", "複製金幣", "隱藏 3 秒"], a: 1, e: "Destroy＝永久刪除。" },
      { type: "tf", q: "金幣把 CanCollide 取消後，Touched 事件就不會觸發了。", a: false, e: "只要 CanTouch 開著，穿過去也會觸發 Touched。" }
    ],
    paper: { title: "我的集點卡", prompt: "設計冒險島的集點規則：有哪些可以收集的東西？各值幾分？有沒有會扣分的陷阱？集滿幾分可以換什麼？" },
    sims: ["variable", "debounce"],
    vocab: [
      { t: "變數", d: "有名字、可以存資料的盒子" },
      { t: "leaderstats", d: "顯示在右上角的計分板資料夾" },
      { t: "IntValue", d: "存整數的盒子" },
      { t: "Destroy", d: "把物件刪除" },
      { t: "debounce 防重複", d: "記住「已經做過了」，避免重複觸發" }
    ],
    teacher: {
      key: ["變數概念用模擬器的「盒子」比喻", "debounce 一定要讓學生親眼看到 Bug（一次加很多分）", "提醒保留金幣，W9、W12 會用到"],
      pitfalls: [
        { p: "計分板沒出現", f: "leaderstats 拼字、Script 放在 ServerScriptService" },
        { p: "撿到沒加分", f: "Coins 大小寫要和計分板一致" },
        { p: "金幣撿不到", f: "金幣太高或 CanTouch 被關掉" },
        { p: "旋轉迴圈放在前面導致後面不執行", f: "迴圈要放在程式最後" }
      ],
      prep: ["完成的金幣範例", "集點卡實物（引起動機）"]
    },
    next: "下週村長之家的神祕 NPC 會出任務：「幫我找到 5 枚金幣！」"
  });

  /* ---------------- W9 ---------------- */
  W.push({
    w: 9, stage: 2, icon: "🧙", color: "#6A4C93",
    title: "神祕 NPC 的任務",
    zone: "村長之家", life: "幫鄰居跑腿、問路",
    hook: "村長說：「冒險者，幫我找回 5 枚金幣，我就給你神殿鑰匙！」今天你要做一位會說話、會出任務的 NPC，還會依照玩家的表現說不同的話。",
    product: "會依金幣數量說不同台詞的任務 NPC＋點擊寶箱",
    goals: [
      "分辨 ClickDetector（滑鼠點擊）與 ProximityPrompt（靠近按 E）",
      "會在角色頭上做對話框（BillboardGui）",
      "會用 if／else 讓程式依條件做不同的事",
      "會用屬性（Attribute）記住玩家拿到鑰匙"
    ],
    lesson1: [
      { t: "0–5", d: "生活情境：便利商店店員會依你說的話做不同回應" },
      { t: "5–15", d: "示範放入 NPC、做頭頂對話框" },
      { t: "15–35", d: "跟做：ClickDetector 寶箱" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "模擬器：if／else 分岔路" },
      { t: "5–15", d: "示範 ProximityPrompt 對話與 if／else" },
      { t: "15–35", d: "三級任務：打招呼 → 依金幣說話 → 三段式任務" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "放入 NPC", body: "「頭像（Avatar）」分頁 → <b>建立角色（Rig Builder）</b> → 選 <b>Block Rig</b>。Workspace 出現一個角色 → 改名 <b>Villager</b> → 展開它，選 <b>HumanoidRootPart</b> 勾 <b>Anchored</b>。", tip: "只用 Studio 內建的 Rig，不從工具箱抓來路不明的角色。" },
      { title: "頭頂對話框", body: "在 Villager 的 <b>Head</b> 上 ＋ → <b>BillboardGui</b>；Size 設 <code>{0,200},{0,60}</code>、StudsOffset 設 <code>0, 2.5, 0</code>。在 BillboardGui 裡 ＋ → <b>TextLabel</b>，Size 設 <code>{1,0},{1,0}</code>、勾 <b>TextScaled</b>，Text 打「你好，冒險者！」。", tip: "對話框會一直面向玩家。" },
      { title: "點擊寶箱", body: "插入方塊當寶箱（棕色、Wood、Anchored）→ 改名 Chest → 在 Chest 上 ＋ <b>ClickDetector</b>，再 ＋ <b>Script</b>，打入「點擊寶箱」程式碼。播放，滑鼠移上去會變手指，點一下寶箱變金色！", tip: "ClickDetector＝用滑鼠點；適合按鈕、寶箱。" },
      { title: "靠近按 E", body: "在 Villager 的 Head 上 ＋ <b>ProximityPrompt</b>。Properties：ActionText 打「說話」、ObjectText 打「村長」。播放，靠近 NPC 會出現「E 說話」。", tip: "ProximityPrompt＝靠近才出現，手機也能點。" },
      { title: "寫任務程式", body: "在 ProximityPrompt 裡 ＋ Script，打入「任務 NPC」程式碼。", tip: "workspace.Villager.Head.BillboardGui.TextLabel＝一路從 Workspace 找到對話框。" },
      { title: "測試兩種結果", body: "播放：先不撿金幣直接找村長 → 他請你找金幣；撿滿 5 枚再找他 → 他給你鑰匙！", tip: "測試時可以暫時把條件改成 >= 1，比較快。" },
      { title: "看看屬性", body: "播放中，在 Explorer → Players → 你的名字 → Properties 最下方 <b>Attributes</b>，會看到 <b>HasKey = true</b>。", tip: "Attribute 就像在玩家身上貼一張便利貼，下週的鑰匙門會讀它。" },
      { title: "存檔", body: "Ctrl+S 存到 Roblox；另存 W09 到伺服器。", tip: "NPC 下週還會用到！" }
    ],
    codes: [
      {
        title: "點擊寶箱", where: "放在 Chest 零件裡的 Script（Chest 裡要有 ClickDetector）",
        code: "local chest = script.Parent\nlocal click = chest.ClickDetector\n\nclick.MouseClick:Connect(function(player)\n    chest.BrickColor = BrickColor.new(\"Bright yellow\")\n    print(player.Name .. \" 打開了寶箱！\")\nend)",
        notes: { 2: "找到寶箱裡的 ClickDetector", 4: "被滑鼠點擊時，會告訴我們是哪位 player 點的", 5: "寶箱變成亮黃色", 6: "在 Output 說是誰打開的" }
      },
      {
        title: "任務 NPC", where: "放在 Villager.Head 的 ProximityPrompt 裡的 Script",
        code: "local prompt = script.Parent\nlocal label = workspace.Villager.Head.BillboardGui.TextLabel\n\nprompt.Triggered:Connect(function(player)\n    local coins = player.leaderstats.Coins\n    if coins.Value >= 5 then\n        label.Text = \"太棒了！這把神殿鑰匙送給你！\"\n        player:SetAttribute(\"HasKey\", true)\n    else\n        label.Text = \"幫我找到 5 枚金幣，我就給你神殿鑰匙！\"\n    end\nend)",
        notes: { 1: "prompt＝裝著程式的 ProximityPrompt", 2: "找到頭頂對話框的文字", 4: "玩家按下 E（Triggered）時……", 5: "拿到這位玩家的金幣盒子", 6: "如果金幣大於或等於 5……", 7: "NPC 說恭喜的話", 8: "在玩家身上貼一張便利貼：HasKey＝true", 9: "否則（金幣不夠）……", 10: "NPC 請玩家去找金幣", 11: "if 的結束" }
      }
    ],
    tasks: {
      green: { title: "會打招呼的 NPC", goal: "NPC 頭上有對話框，靠近按 E 會說一句話；再做一個點擊會變色的寶箱。", hints: ["先只寫 label.Text = \"…\"，不用 if", "ClickDetector 放在寶箱裡"], check: ["靠近出現 E 提示", "按 E 對話框文字改變", "點寶箱會變色"] },
      yellow: { title: "依金幣說話", goal: "完成任務 NPC：金幣不夠和夠了說不同的話，並給鑰匙。", hints: [">= 是「大於或等於」", "else 後面是「不然的話」"], check: ["兩種情況台詞不同", "拿到鑰匙後 Attributes 出現 HasKey"] },
      red: { title: "三段式任務", goal: "NPC 有三種台詞：第一次見面、任務進行中、完成任務後。", hints: ["用 player:GetAttribute(\"Talked\") 記住說過話", "if … elseif … else … end 可以分三種"], check: ["第一次、進行中、完成後台詞都不同"] }
    },
    bug: {
      intro: "小 Bug 的 NPC 不管金幣多少都說同一句話。哪一行錯了？",
      code: "prompt.Triggered:Connect(function(player)\n    local coins = player.leaderstats.Coins\n    if coins >= 5 then\n        label.Text = \"太棒了！\"\n    else\n        label.Text = \"幫我找金幣！\"\n    end\nend)",
      line: 3, lang: "lua",
      explain: "coins 是「盒子」，要比較的是盒子裡的數字 coins.Value。改成 if coins.Value >= 5 then。"
    },
    exit: [
      { q: "要讓玩家「靠近按 E」互動，要用？", o: ["ClickDetector", "ProximityPrompt", "BillboardGui", "Touched"], a: 1, e: "ProximityPrompt 會在靠近時出現提示。" },
      { q: "if … else … end 的 else 代表？", o: ["而且", "否則（條件不成立時）", "重複", "結束程式"], a: 1, e: "條件不成立時就做 else 的部分。" },
      { q: "金幣 3 枚時，下面哪一句會執行？if coins.Value >= 5 then A else B end", o: ["A", "B", "都會", "都不會"], a: 1, e: "3 不大於等於 5，所以執行 else 的 B。" }
    ],
    practice: [
      { type: "match", q: "把物件和用途配對", pairs: [["ClickDetector", "用滑鼠點擊"], ["ProximityPrompt", "靠近按 E"], ["BillboardGui", "頭上的對話框"], ["Attribute", "貼在物件上的便利貼"]] },
      { type: "predict", q: "金幣有 5 枚，執行後 label 顯示？\nif coins.Value >= 5 then\n  label.Text = \"給你鑰匙\"\nelse\n  label.Text = \"再找找\"\nend", o: ["給你鑰匙", "再找找", "兩個都顯示", "錯誤"], a: 0, e: "5 >= 5 成立。" },
      { type: "bug", q: "哪一行少了東西？", code: "if coins.Value >= 5 then\n    label.Text = \"太棒了\"\nelse\n    label.Text = \"再加油\"", line: 4, e: "if 最後要有 end。" },
      { type: "mc", q: "> 和 >= 的差別是？", o: ["一樣", ">= 包含等於", "> 包含等於", ">= 是小於"], a: 1, e: ">= 是大於或等於。" },
      { type: "tf", q: "從工具箱下載任何 NPC 模型都很安全。", a: false, e: "免費模型可能藏有惡意程式，要用內建 Rig 或老師指定素材。" }
    ],
    paper: { title: "NPC 劇本", prompt: "替村長寫劇本：第一次見面說什麼？任務進行中說什麼？完成後說什麼？每句話的觸發條件是什麼？" },
    sims: ["ifelse"],
    vocab: [
      { t: "NPC", d: "非玩家角色，由電腦控制的角色" },
      { t: "ClickDetector", d: "讓零件可以被滑鼠點擊" },
      { t: "ProximityPrompt", d: "靠近時出現的按鍵提示" },
      { t: "if／else", d: "如果……就……，否則……" },
      { t: "Attribute 屬性", d: "自己加在物件上的資料標籤" }
    ],
    teacher: {
      key: ["ClickDetector 與 ProximityPrompt 對照教學，避免混淆", "if／else 用分岔路模擬器建立圖像", "強調 coins 與 coins.Value 的差別（盒子 vs 盒子裡的數字）"],
      pitfalls: [
        { p: "NPC 倒下或掉下去", f: "HumanoidRootPart 勾 Anchored" },
        { p: "找不到 TextLabel 的路徑錯誤", f: "名字要和 Explorer 一致：Villager、Head、BillboardGui、TextLabel" },
        { p: "對話框不見", f: "BillboardGui 的 Size 用 Offset（200、60），並確認 StudsOffset" },
        { p: "leaderstats 錯誤", f: "這週需要 W8 的計分板，確認它還在" }
      ],
      prep: ["示範 NPC 完成檔", "便利商店情境對話卡"]
    },
    next: "下週到傳送神殿：做出像捷運站一樣的傳送門，還有只讓拿到鑰匙的人通過的鑰匙門！"
  });

  /* ---------------- W10 ---------------- */
  W.push({
    w: 10, stage: 2, icon: "🔑", color: "#2D6A9F",
    title: "傳送門與鑰匙門",
    zone: "傳送神殿", life: "捷運進出站、刷卡過閘門",
    hook: "搭捷運時，刷卡閘門才會打開，進站後一下子就到了另一個地方。今天你要做「刷鑰匙才開的門」和「瞬間移動的傳送門」，把冒險島的關卡串起來！",
    product: "鑰匙門＋多關卡傳送門",
    goals: [
      "知道 X、Y、Z 三個方向的座標",
      "會用 PivotTo 把角色傳送到指定位置",
      "會用 busy 變數防止連續傳送",
      "會讀取玩家的 Attribute 決定門開不開"
    ],
    lesson1: [
      { t: "0–5", d: "捷運地圖：從 A 站到 B 站需要知道什麼？" },
      { t: "5–15", d: "模擬器：XYZ 座標探險" },
      { t: "15–35", d: "跟做：傳送門 A → B" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "小 Bug：傳送到地底下了？" },
      { t: "5–15", d: "示範鑰匙門（讀 HasKey）" },
      { t: "15–35", d: "三級任務：一組傳送門 → 鑰匙門＋三關串聯 → 隨機傳送" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "看懂座標", body: "選任何零件 → Properties 的 <b>Position</b> 有三個數字：<b>X</b>（左右）、<b>Y</b>（上下）、<b>Z</b>（前後）。拖動零件看看數字怎麼變。", tip: "Y 越大越高；地面大約是 Y＝0。" },
      { title: "做傳送門", body: "插入方塊 4×1×4 → 紫色 Neon → Anchored → 改名 <b>Portal</b>。放在神殿入口。", tip: "可以加上 W11 的粒子特效讓它更像傳送門。" },
      { title: "做目的地", body: "在另一個地方（例如天空之城或新關卡）放一個方塊 → 改名 <b>TeleportTarget</b> → Anchored、<b>CanCollide 取消</b>、Transparency 0.5。", tip: "目的地上方要有空間，角色才不會卡在牆裡。" },
      { title: "傳送程式", body: "在 Portal 裡 ＋ Script，打入「傳送門」程式碼。播放，踩上傳送門就瞬間移動！", tip: "+ Vector3.new(0, 4, 0)＝往上 4 格，避免傳到地底。" },
      { title: "做鑰匙門", body: "插入方塊當門（金色、Anchored）→ 改名 <b>KeyDoor</b> → 擋在神殿深處的入口。", tip: "門要比角色高大，才擋得住。" },
      { title: "鑰匙門程式", body: "在 KeyDoor 裡 ＋ Script，打入「鑰匙門」程式碼。", tip: "GetAttribute(\"HasKey\") 會讀 W9 村長貼的便利貼。" },
      { title: "完整測試", body: "播放：撿 5 枚金幣 → 找村長拿鑰匙 → 碰鑰匙門 → 門打開 → 走進傳送門 → 傳到下一關！", tip: "這就是第二階段的任務鏈，W13 密室逃脫會用到。" },
      { title: "存檔", body: "Ctrl+S 存到 Roblox；另存 W10 到伺服器。", tip: "" }
    ],
    codes: [
      {
        title: "傳送門", where: "放在 Portal 零件裡的 Script",
        code: "-- 傳送門：碰到就傳送到 TeleportTarget 上方\nlocal pad = script.Parent\nlocal target = workspace.TeleportTarget\nlocal busy = false\n\npad.Touched:Connect(function(hit)\n    local character = hit.Parent\n    if game.Players:GetPlayerFromCharacter(character) and not busy then\n        busy = true\n        character:PivotTo(target.CFrame + Vector3.new(0, 4, 0))\n        task.wait(1)\n        busy = false\n    end\nend)",
        notes: { 3: "找到目的地零件", 4: "busy：正在傳送中嗎？防止一直重複傳送", 7: "碰到的東西的爸爸＝角色", 8: "是玩家的角色，而且沒有在忙", 9: "標記「忙碌中」", 10: "PivotTo：把整個角色搬到目的地上方 4 格", 11: "等 1 秒", 12: "傳送完成，可以再用了" }
      },
      {
        title: "鑰匙門", where: "放在 KeyDoor 零件裡的 Script",
        code: "-- 鑰匙門：有鑰匙的玩家碰到才會打開\nlocal door = script.Parent\n\ndoor.Touched:Connect(function(hit)\n    local player = game.Players:GetPlayerFromCharacter(hit.Parent)\n    if player and player:GetAttribute(\"HasKey\") then\n        door.Transparency = 0.7\n        door.CanCollide = false\n    end\nend)",
        notes: { 5: "找出是哪位玩家碰到門", 6: "是玩家，而且身上有 HasKey 便利貼", 7: "門變半透明", 8: "門變成穿得過" }
      }
    ],
    tasks: {
      green: { title: "一組傳送門", goal: "做一個傳送門，碰到就傳到目的地。", hints: ["目的地名稱要和程式一樣：TeleportTarget", "目的地上方要空曠"], check: ["碰到傳送門會瞬間移動", "不會傳到地底或牆裡"] },
      yellow: { title: "鑰匙門＋三關串聯", goal: "加上鑰匙門；並用傳送門串起 3 個關卡房間。", hints: ["每個傳送門的目的地取不同名字，程式裡也要改", "例如 Target2、Target3"], check: ["沒鑰匙打不開門", "有鑰匙門會開", "三個房間能依序傳送"] },
      red: { title: "隨機傳送門", goal: "傳送門會隨機傳到 3 個地點其中之一。", hints: ["local targets = {workspace.T1, workspace.T2, workspace.T3}", "local t = targets[math.random(1, 3)]"], check: ["每次傳送的地點不一定一樣"] }
    },
    bug: {
      intro: "小 Bug 的傳送門把玩家傳到地底下了！哪一行要改？",
      code: "pad.Touched:Connect(function(hit)\n    local character = hit.Parent\n    if game.Players:GetPlayerFromCharacter(character) and not busy then\n        busy = true\n        character:PivotTo(target.CFrame + Vector3.new(0, -10, 0))\n        task.wait(1)\n        busy = false\n    end\nend)",
      line: 5, lang: "lua",
      explain: "Y 是上下。-10 會往下 10 格，跑到地底。改成正數，例如 Vector3.new(0, 4, 0)。"
    },
    exit: [
      { q: "座標中哪一個代表「上下」？", o: ["X", "Y", "Z", "W"], a: 1, e: "Y 越大越高。" },
      { q: "把角色搬到某個位置的指令是？", o: ["PivotTo", "Destroy", "print", "Touched"], a: 0, e: "PivotTo 移動整個角色。" },
      { q: "鑰匙門程式怎麼知道玩家有鑰匙？", o: ["看玩家顏色", "讀取 HasKey 屬性", "看分數", "看名字"], a: 1, e: "W9 村長在玩家身上設了 HasKey。" }
    ],
    practice: [
      { type: "predict", q: "零件 Position 是 (10, 5, 0)，加上 Vector3.new(0, 4, 0) 後是？", o: ["(10, 9, 0)", "(14, 5, 0)", "(10, 5, 4)", "(10, 1, 0)"], a: 0, e: "只有 Y 加 4。" },
      { type: "mc", q: "busy 變數的作用是？", o: ["讓門變色", "防止一直重複傳送", "存分數", "讓角色變快"], a: 1, e: "傳送中先標記忙碌，1 秒後再開放。" },
      { type: "bug", q: "哪一行會讓程式找不到目的地？（Explorer 裡的名稱是 TeleportTarget）", code: "local pad = script.Parent\nlocal target = workspace.Teleporttarget\nlocal busy = false", line: 2, e: "名稱大小寫要一致：TeleportTarget。" },
      { type: "tf", q: "目的地零件的 CanCollide 取消，角色才不會被卡住。", a: true, e: "這樣角色可以站在它的位置上。" },
      { type: "match", q: "把座標軸和方向配對", pairs: [["X", "左右"], ["Y", "上下"], ["Z", "前後"]] }
    ],
    paper: { title: "座標尋寶圖", prompt: "在方格紙畫出冒險島俯視圖（X 橫、Z 直），標出 5 個寶藏的 (X, Z) 座標，和同學交換，看誰先找到全部寶藏。" },
    sims: ["xyz"],
    vocab: [
      { t: "座標 X／Y／Z", d: "左右／上下／前後的位置數字" },
      { t: "Vector3", d: "三個數字組成的位置或方向" },
      { t: "PivotTo", d: "把模型（例如角色）整個搬到新位置" },
      { t: "GetAttribute", d: "讀取物件上的屬性便利貼" }
    ],
    teacher: {
      key: ["座標先用模擬器建立空間感，再看 Properties", "強調名稱大小寫一致", "完整任務鏈（金幣 → NPC → 鑰匙門 → 傳送）是 W13 的基礎"],
      pitfalls: [
        { p: "傳到牆裡或地底", f: "目的地上方要空曠，Y 偏移用正數" },
        { p: "一直來回傳送", f: "目的地不要放在另一個傳送門上" },
        { p: "鑰匙門打不開", f: "確認 W9 的 SetAttribute 拼字 HasKey 一致" }
      ],
      prep: ["捷運路線圖", "座標尋寶學習單"]
    },
    next: "下週到四季花園：讓天空日夜變化、下起雪來，還有背景音樂和音效！"
  });

  /* ---------------- W11 ---------------- */
  W.push({
    w: 11, stage: 2, icon: "🌦️", color: "#4C9F70",
    title: "晝夜、天氣與音效魔法",
    zone: "四季花園", life: "颱風天、寒流、梅雨季",
    hook: "臺灣的天氣變化好大：夏天颱風、冬天寒流、春天梅雨。今天你是天氣魔法師，讓冒險島日夜交替、下雪下雨，還要配上背景音樂與音效！",
    product: "會日夜變化、有天氣特效與音效的四季花園",
    goals: [
      "會調整 Lighting 的時間與 Atmosphere 霧氣",
      "會用 ParticleEmitter 做出雪、雨、火等粒子特效",
      "會用 for 迴圈重複固定次數",
      "會放背景音樂並用程式觸發音效"
    ],
    lesson1: [
      { t: "0–5", d: "天氣預報影片：颱風、寒流、晴天各有什麼特徵？" },
      { t: "5–15", d: "模擬器：天空時鐘、粒子調整器" },
      { t: "15–35", d: "跟做：晝夜循環程式、下雪粒子" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "預測：for i = 5, 1, -1 會印出什麼？" },
      { t: "5–15", d: "示範背景音樂、觸發音效、倒數煙火" },
      { t: "15–35", d: "三級任務：晝夜＋粒子 → 天氣區域 → 自動路燈" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "調整時間與光線", body: "Explorer 點 <b>Lighting</b> → Properties 的 <b>ClockTime</b>：改成 <b>6</b>（清晨）、<b>12</b>（中午）、<b>18</b>（傍晚）、<b>0</b>（半夜），看天空變化。", tip: "先玩模擬器的「天空時鐘」。" },
      { title: "加霧氣", body: "在 Lighting 上 ＋ <b>Atmosphere</b>。調 <b>Density</b>（霧的濃度）0.4、<b>Haze</b>（朦朧）2，做出梅雨季的濛濛感。", tip: "Density 太高會什麼都看不見喔。" },
      { title: "晝夜循環程式", body: "在 ServerScriptService ＋ Script，打入「晝夜循環」程式碼。播放，太陽慢慢下山、月亮升起！", tip: "% 24 讓時間超過 24 後回到 0。" },
      { title: "下雪粒子", body: "在花園上空放一塊大方塊（40×1×40、Anchored、Transparency 1、CanCollide 取消）→ 改名 SnowCloud → ＋ <b>ParticleEmitter</b>。設定：<b>Rate</b> 50、<b>Speed</b> 5、<b>Lifetime</b> 6、<b>Acceleration</b> 0, -3, 0、<b>EmissionDirection</b> Bottom、Color 白色。", tip: "改 Texture 可以換成雪花圖案。" },
      { title: "營火與螢火蟲", body: "營火：零件＋ParticleEmitter，Color 橘紅、Speed 3、EmissionDirection Top。螢火蟲：Rate 5、Speed 1、Color 黃綠、LightEmission 1。", tip: "加一個 PointLight 讓營火真的發光。" },
      { title: "背景音樂", body: "「檢視」→ <b>工具箱（Toolbox）</b> → 類別選 <b>音訊（Audio）</b> → 搜尋 calm、nature 等 → 選創作者為 <b>Roblox</b> 的音樂 → 拖進 Workspace。Sound 的 Properties：<b>Looped</b> 勾、<b>Playing</b> 勾、<b>Volume</b> 0.5。", tip: "別人上傳的長音樂多半不能用，選 Roblox 官方提供的最保險。" },
      { title: "觸發音效", body: "做一朵花（零件）→ 從工具箱找一個短音效拖進花裡，改名 <b>Ding</b> → 在花裡 ＋ Script，打入「踩花音效」程式碼。", tip: "音效也可以放進 W8 的金幣，撿到時播放。" },
      { title: "倒數煙火", body: "做一個 Fireworks 零件＋ParticleEmitter（<b>Enabled 取消</b>，才不會一直噴）→ 在 ServerScriptService 寫「倒數煙火」程式碼。", tip: "Emit(100)＝一次噴 100 顆粒子。" }
    ],
    codes: [
      {
        title: "晝夜循環", where: "ServerScriptService 裡的 Script",
        code: "-- 晝夜循環：時間一直往前走\nlocal Lighting = game:GetService(\"Lighting\")\n\nwhile true do\n    Lighting.ClockTime = (Lighting.ClockTime + 0.05) % 24\n    task.wait(0.1)\nend",
        notes: { 2: "找到負責光線的 Lighting", 4: "一直重複", 5: "時間加 0.05 小時；% 24 讓 24 點後回到 0 點", 6: "每 0.1 秒走一次，大約 48 秒過完一天" }
      },
      {
        title: "踩花音效", where: "放在花零件裡的 Script（花裡要有名為 Ding 的 Sound）",
        code: "local flower = script.Parent\nlocal sound = flower.Ding\nlocal playing = false\n\nflower.Touched:Connect(function(hit)\n    if hit.Parent:FindFirstChild(\"Humanoid\") and not playing then\n        playing = true\n        sound:Play()\n        task.wait(1)\n        playing = false\n    end\nend)",
        notes: { 2: "找到花裡的音效 Ding", 3: "防止一直重複播放（跟 W8 debounce 一樣）", 8: "播放音效", 9: "1 秒內不重複播" }
      },
      {
        title: "倒數煙火（for 迴圈）", where: "ServerScriptService 裡的 Script",
        code: "local fireworks = workspace.Fireworks.ParticleEmitter\n\nfor i = 5, 1, -1 do\n    print(\"倒數：\" .. i)\n    task.wait(1)\nend\n\nfireworks:Emit(100)\nprint(\"新年快樂！\")",
        notes: { 1: "找到 Fireworks 零件裡的粒子發射器", 3: "for：i 從 5 開始，數到 1，每次 -1", 4: "印出現在的數字", 5: "等 1 秒", 6: "for 的結束（跑完 5 次才會往下）", 8: "一次噴出 100 顆粒子" }
      }
    ],
    tasks: {
      green: { title: "晝夜＋一種粒子", goal: "完成晝夜循環，並做出一種粒子特效（雪、雨、火、螢火蟲任選）。", hints: ["粒子 Rate 越大越多", "下雪要往下：EmissionDirection Bottom"], check: ["天空會日夜變化", "有一種粒子特效"] },
      yellow: { title: "天氣區域", goal: "踩到「冬天入口」開始下雪並換音樂；踩到「春天入口」停止下雪。", hints: ["SnowCloud.ParticleEmitter.Enabled = true／false", "兩個入口各一支 Touched 程式"], check: ["進冬天會下雪", "進春天雪停", "有背景音樂"] },
      red: { title: "自動路燈", goal: "晚上（18 點後到 6 點前）路燈自動亮，白天自動熄滅。", hints: ["路燈零件放 PointLight", "while 迴圈裡用 if Lighting.ClockTime >= 18 or Lighting.ClockTime < 6 then"], check: ["晚上燈亮", "白天燈熄"] }
    },
    bug: {
      intro: "小 Bug 想倒數 5、4、3、2、1，結果什麼都沒印出來。哪一行錯了？",
      code: "for i = 5, 1 do\n    print(\"倒數：\" .. i)\n    task.wait(1)\nend",
      line: 1, lang: "lua",
      explain: "從 5 數到 1 是「往下數」，要加上第三個數字 -1：for i = 5, 1, -1 do。不寫的話預設是 +1，5 永遠到不了 1。"
    },
    exit: [
      { q: "ClockTime 設成多少是晚上 6 點？", o: ["6", "12", "18", "24"], a: 2, e: "ClockTime 用 24 小時制。" },
      { q: "for i = 1, 3 do print(i) end 會印出？", o: ["1 2 3", "3 2 1", "1 3", "3"], a: 0, e: "從 1 數到 3，每次 +1。" },
      { q: "要讓音樂一直循環播放，要勾？", o: ["Playing", "Looped", "Anchored", "Enabled"], a: 1, e: "Looped＝循環。" }
    ],
    practice: [
      { type: "predict", q: "for i = 5, 1, -1 do print(i) end 會印出？", o: ["1 2 3 4 5", "5 4 3 2 1", "5 1", "什麼都沒有"], a: 1, e: "從 5 往下數到 1。" },
      { type: "match", q: "把天氣和粒子設定配對", pairs: [["下雪", "白色、慢速、往下"], ["營火", "橘紅、往上"], ["螢火蟲", "少量、很慢、發光"], ["大雨", "很多、很快、往下"]] },
      { type: "mc", q: "% 24 的作用是？", o: ["乘以 24", "超過 24 就回到 0 開始", "除以 24", "等 24 秒"], a: 1, e: "% 是取餘數，讓時間循環。" },
      { type: "tf", q: "ParticleEmitter 的 Enabled 取消後，用 Emit(100) 還是能一次噴出粒子。", a: true, e: "Emit 是手動發射，適合煙火。" },
      { type: "bug", q: "哪一行讓音效一直重複播放、很吵？", code: "flower.Touched:Connect(function(hit)\n    if hit.Parent:FindFirstChild(\"Humanoid\") then\n        sound:Play()\n    end\nend)", line: 2, e: "缺少 debounce（playing 變數），Touched 一碰觸發很多次。" }
    ],
    paper: { title: "天氣預報員", prompt: "替冒險島寫一週天氣預報：每天是什麼天氣？要用哪些粒子、光線、音樂來表現？畫出最喜歡的一天。" },
    sims: ["sky", "particle", "forloop"],
    vocab: [
      { t: "Lighting", d: "控制光線、時間、天空的服務" },
      { t: "ClockTime", d: "遊戲中的時間（0–24）" },
      { t: "ParticleEmitter", d: "粒子發射器，做雪、雨、火、煙" },
      { t: "for 迴圈", d: "重複固定次數的迴圈" },
      { t: "Sound", d: "聲音物件，可以播放音樂和音效" }
    ],
    teacher: {
      key: ["這週是第二階段的「喘息週」，程式量較少，重視美感與氣氛", "音訊只用 Roblox 官方提供的，避免版權與無法播放問題", "for 迴圈與 while 迴圈對照"],
      pitfalls: [
        { p: "粒子沒出現", f: "Rate 太小、Lifetime 太短，或 Transparency 被調成 1" },
        { p: "音樂沒聲音", f: "Playing 勾選、Volume > 0；電腦喇叭或耳機" },
        { p: "整個畫面太暗", f: "Lighting 的 Brightness 調高，或 Atmosphere Density 調低" },
        { p: "音效一直重複", f: "加上 playing 防重複變數" }
      ],
      prep: ["耳機（避免教室太吵）", "臺灣天氣照片"]
    },
    next: "下週開一家島嶼商店：設計按鈕介面，讓玩家用金幣買加速鞋！"
  });
})(typeof window !== "undefined" ? window : globalThis);
