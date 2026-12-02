/* Roblox Studio 遊戲設計課程：W12–W16 課程資料（網站與投影片共用） */
(function (root) {
  const W = (root.WEEKS = root.WEEKS || []);

  /* ---------------- W12 ---------------- */
  W.push({
    w: 12, stage: 2, icon: "🏪", color: "#C8553D",
    title: "島嶼商店與介面設計",
    zone: "島嶼商店", life: "夜市攤位、福利社",
    hook: "逛夜市時，攤位招牌和價目表一看就懂。今天你要開一家島嶼商店：畫面上有按鈕、有商品，玩家用 W8 撿到的金幣買「加速鞋」！還要學會防止有人作弊亂改金幣。",
    product: "可以開關、用金幣購買道具的商店介面",
    goals: [
      "會用 ScreenGui、Frame、TextButton 做畫面上的介面",
      "知道 Scale 和 Offset 的差別，讓介面在不同螢幕都對齊",
      "分辨 Script（伺服器）與 LocalScript（玩家自己的電腦）",
      "會用 RemoteEvent 範本，讓伺服器檢查金幣後再出貨"
    ],
    lesson1: [
      { t: "0–5", d: "夜市攤位討論：好的招牌和價目表長什麼樣子？" },
      { t: "5–15", d: "示範 ScreenGui 與 Scale／Offset；模擬器：Scale 與 Offset" },
      { t: "15–35", d: "跟做：開店按鈕＋商店視窗，按一下打開、再按一下關閉" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "情境題：如果玩家可以自己改金幣，會發生什麼事？" },
      { t: "5–15", d: "模擬器：郵差送信（RemoteEvent）；示範購買範本" },
      { t: "15–35", d: "三級任務：商店視窗 → 兩種道具 → 金幣不足提示" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "建立 ScreenGui", body: "Explorer 找到 <b>StarterGui</b> → ＋ → <b>ScreenGui</b> → 改名 <b>ShopGui</b>。放在 StarterGui 的介面，每位玩家進遊戲時都會拿到一份。", tip: "介面要在播放時才看得到完整效果。" },
      { title: "做「開店」按鈕", body: "在 ShopGui ＋ <b>TextButton</b> → 改名 <b>OpenShop</b>。Properties：Text 打「🏪 商店」、<b>Size</b> 設 <code>{0.15,0},{0.08,0}</code>、<b>Position</b> 設 <code>{0.02,0},{0.4,0}</code>、勾 <b>TextScaled</b>。", tip: "{0.15,0} 的意思是：寬度＝螢幕的 15%。" },
      { title: "Scale 與 Offset", body: "UDim2 有四個數字：<code>{X Scale, X Offset}, {Y Scale, Y Offset}</code>。<b>Scale</b> 是「螢幕的幾成」（0～1），<b>Offset</b> 是「固定幾個像素」。用 Scale，手機和電腦都會對齊。", tip: "先玩模擬器「Scale 與 Offset 螢幕對照」。" },
      { title: "做商店視窗", body: "在 ShopGui ＋ <b>Frame</b> → 改名 <b>ShopFrame</b>。Size <code>{0.4,0},{0.5,0}</code>、Position <code>{0.3,0},{0.25,0}</code>、背景色選暖色，<b>Visible 取消勾選</b>（一開始先藏起來）。", tip: "可以在 Frame 裡加 UICorner，讓四個角變圓。" },
      { title: "按鈕開關視窗", body: "在 OpenShop 裡 ＋ <b>LocalScript</b>（注意不是 Script！），打入「開關商店」程式碼。播放：按一下打開、再按一下關閉。", tip: "LocalScript 在玩家自己的電腦上執行，專門處理介面。" },
      { title: "放商品按鈕", body: "在 ShopFrame 裡 ＋ <b>TextButton</b> → 改名 <b>BuySpeed</b>，Text 打「👟 加速鞋　10 金幣」，Size <code>{0.8,0},{0.2,0}</code>、Position <code>{0.1,0},{0.2,0}</code>。", tip: "也可以加一個 TextLabel 當商店標題。" },
      { title: "放好 RemoteEvent", body: "Explorer 找到 <b>ReplicatedStorage</b> → ＋ → <b>RemoteEvent</b> → 改名 <b>BuyItem</b>。它就像郵差，把玩家的「我要買」送到伺服器。", tip: "名字要和程式裡的一模一樣。" },
      { title: "購買範本", body: "在 BuySpeed 裡 ＋ <b>LocalScript</b>（送信）；在 ServerScriptService ＋ <b>Script</b>（收信、檢查金幣、出貨）。照兩張程式碼卡打進去。播放：先撿 10 枚金幣，再按購買，看金幣減少、跑步變快！", tip: "金幣永遠由伺服器扣，玩家的電腦不能自己改。" }
    ],
    codes: [
      {
        title: "開關商店", where: "放在 OpenShop 按鈕裡的 LocalScript",
        code: "local button = script.Parent\nlocal frame = button.Parent.ShopFrame\n\nbutton.MouseButton1Click:Connect(function()\n    frame.Visible = not frame.Visible\nend)",
        notes: { 1: "button＝這個開店按鈕", 2: "找到同一個 ShopGui 裡的商店視窗", 4: "按鈕被滑鼠左鍵點擊時……", 5: "not 會把 true 變 false、false 變 true，所以按一下開、再按一下關" }
      },
      {
        title: "購買按鈕（送信）", where: "放在 BuySpeed 按鈕裡的 LocalScript",
        code: "-- LocalScript：玩家按下購買，請伺服器幫忙\nlocal button = script.Parent\nlocal buyEvent = game.ReplicatedStorage:WaitForChild(\"BuyItem\")\n\nbutton.MouseButton1Click:Connect(function()\n    buyEvent:FireServer(\"SpeedBoots\")\nend)",
        notes: { 3: "找到郵差 BuyItem；WaitForChild＝等它準備好再繼續", 5: "按下購買按鈕時……", 6: "FireServer＝把「我要買 SpeedBoots」寄給伺服器" }
      },
      {
        title: "商店伺服器（收信、檢查、出貨）", where: "ServerScriptService 裡的 Script",
        code: "-- Script：由伺服器檢查金幣並扣款\nlocal buyEvent = game.ReplicatedStorage.BuyItem\n\nbuyEvent.OnServerEvent:Connect(function(player, item)\n    local coins = player.leaderstats.Coins\n    if item == \"SpeedBoots\" and coins.Value >= 10 then\n        coins.Value -= 10\n        player.Character.Humanoid.WalkSpeed = 32\n    end\nend)",
        notes: { 4: "伺服器收到信時，會知道是哪位 player 寄的、要買什麼 item", 5: "拿到這位玩家的金幣盒子", 6: "要買的是加速鞋，而且金幣夠 10 枚", 7: "扣 10 枚金幣", 8: "WalkSpeed 走路速度從預設 16 變成 32" }
      }
    ],
    tasks: {
      green: { title: "可以開關的商店", goal: "畫面左邊有「商店」按鈕，按下會打開商店視窗，再按一次關閉。", hints: ["ShopFrame 一開始 Visible 要取消勾選", "程式要用 LocalScript"], check: ["按鈕在手機模擬也看得到", "按一下開、再按一下關"] },
      yellow: { title: "兩種道具", goal: "商店有兩種道具：加速鞋（10 金幣）和跳跳鞋（15 金幣，JumpPower 變大）。", hints: ["複製 BuySpeed 改名 BuyJump，送出 \"JumpBoots\"", "伺服器多寫一段 if item == \"JumpBoots\"……", "跳跳鞋：Humanoid.UseJumpPower = true，JumpPower = 80"], check: ["兩種道具都買得到", "金幣扣的數量正確", "金幣不夠時買不到"] },
      red: { title: "金幣不足提示", goal: "金幣不夠時，商店顯示紅字「金幣不足！」，2 秒後消失。", hints: ["ShopFrame 裡加一個 TextLabel 叫 Message", "LocalScript 先讀 Players.LocalPlayer.leaderstats.Coins.Value 判斷", "就算畫面判斷過，伺服器還是要再檢查一次"], check: ["金幣不足時有紅字提示", "提示會自動消失"] }
    },
    bug: {
      intro: "小 Bug 的商店按鈕按了都沒反應，Output 也沒有紅字。他把程式放在哪裡出錯了？",
      code: "StarterGui\n  └ ShopGui（ScreenGui）\n      └ OpenShop（TextButton）\n          └ Script（開關商店程式）\n      └ ShopFrame（Frame）",
      line: 4, lang: "text",
      explain: "處理按鈕和介面的程式要用 LocalScript。放在介面裡的一般 Script 不會正常處理按鈕點擊，把它換成 LocalScript 就好了。"
    },
    exit: [
      { q: "{0.5,0},{0.5,0} 的 Size 代表？", o: ["寬高各 0.5 像素", "寬高各是螢幕的一半", "寬高各 50 像素", "看不到"], a: 1, e: "Scale 0.5＝螢幕的 50%。" },
      { q: "處理按鈕點擊、介面開關的程式要用？", o: ["Script", "LocalScript", "ModuleScript", "不用程式"], a: 1, e: "介面在玩家自己的電腦上，用 LocalScript。" },
      { q: "為什麼扣金幣要交給伺服器做？", o: ["比較快", "防止玩家作弊亂改金幣", "比較漂亮", "沒有原因"], a: 1, e: "玩家的電腦可能被亂改，伺服器才是最後把關的人。" }
    ],
    practice: [
      { type: "match", q: "把東西和它的工作配對", pairs: [["ScreenGui", "放介面的大畫布"], ["Frame", "一塊底板（視窗）"], ["TextButton", "可以按的按鈕"], ["RemoteEvent", "玩家和伺服器之間的郵差"]] },
      { type: "predict", q: "frame.Visible 原本是 false，執行 frame.Visible = not frame.Visible 之後是？", o: ["false", "true", "錯誤", "nil"], a: 1, e: "not false＝true。" },
      { type: "mc", q: "想讓按鈕在手機和電腦都在螢幕左邊 2% 的位置，Position X 要寫？", o: ["{0,2}", "{0.02,0}", "{2,0}", "{0,0.02}"], a: 1, e: "Scale 寫在前面：0.02＝2%。" },
      { type: "bug", q: "哪一行會讓伺服器收不到信？（ReplicatedStorage 裡的郵差名叫 BuyItem）", code: "local button = script.Parent\nlocal buyEvent = game.ReplicatedStorage:WaitForChild(\"Buyitem\")\nbutton.MouseButton1Click:Connect(function()\n    buyEvent:FireServer(\"SpeedBoots\")\nend)", line: 2, e: "名稱大小寫要一致：BuyItem。" },
      { type: "tf", q: "就算按鈕的 LocalScript 已經檢查過金幣，伺服器也還要再檢查一次。", a: true, e: "玩家電腦上的檢查可以被繞過，伺服器一定要再把關。" }
    ],
    paper: { title: "島嶼商店設計稿", prompt: "畫出你的商店畫面：標題、至少 3 種商品（圖示、名稱、價格、效果）、關閉按鈕。用百分比標出按鈕的位置和大小。" },
    sims: ["remote", "scaleui"],
    vocab: [
      { t: "ScreenGui", d: "貼在玩家螢幕上的介面畫布" },
      { t: "UDim2（Scale／Offset）", d: "介面的大小與位置：螢幕的幾成／固定像素" },
      { t: "LocalScript", d: "在玩家自己的電腦上執行的程式，處理介面" },
      { t: "RemoteEvent", d: "讓玩家電腦和伺服器互相傳訊息的郵差" },
      { t: "WalkSpeed", d: "角色走路速度，預設 16" }
    ],
    teacher: {
      key: ["本週概念最抽象：用「郵差送信」比喻 RemoteEvent，搭配模擬器", "強調 Script 與 LocalScript 放的位置不同", "RemoteEvent 用範本，學生只需改道具名稱與價格"],
      pitfalls: [
        { p: "按鈕沒反應", f: "確認是 LocalScript，並放在按鈕裡" },
        { p: "Infinite yield possible on WaitForChild", f: "ReplicatedStorage 裡沒有 BuyItem 或名稱拼錯" },
        { p: "介面在手機模擬時跑出畫面", f: "Size、Position 改用 Scale" },
        { p: "買了但速度沒變", f: "金幣不足（先撿金幣），或 leaderstats 名稱不一致" }
      ],
      prep: ["示範用的完整商店", "郵差送信情境卡", "提醒學生保留 W8 金幣與計分板"]
    },
    next: "下週是第二階段總專案：把金幣、NPC、鑰匙、傳送、商店全部串起來，打造「地下城密室逃脫」！"
  });

  /* ---------------- W13 ---------------- */
  W.push({
    w: 13, stage: 2, icon: "🗝️", color: "#5E548E", project: true,
    title: "階段總專案：地下城密室逃脫",
    zone: "地下城", life: "校外教學的解謎闖關",
    hook: "密室逃脫要找線索、解謎題、拿鑰匙才能出去！今天你是密室設計師，把 W8–12 學到的金幣、NPC 任務、鑰匙門、傳送門、介面全部串成一條謎題鏈，讓同學來挑戰。",
    product: "3 個房間以上的密室逃脫地圖",
    goals: [
      "會設計「線索 → 謎題 → 鑰匙 → 下一關」的任務鏈",
      "整合計分、NPC、鑰匙門、傳送門與介面",
      "會和同學互相找 Bug 並修正",
      "依規準檢查自己的作品"
    ],
    lesson1: [
      { t: "0–8", d: "說明專案條件與規準；填企劃單（故事、3 個房間、謎題鏈）" },
      { t: "8–38", d: "建造房間 1、2：金幣、NPC、鑰匙門" },
      { t: "38–40", d: "存檔" }
    ],
    lesson2: [
      { t: "0–15", d: "完成房間 3、傳送門、終點與提示介面" },
      { t: "15–30", d: "同學互找 Bug：每找到一個，雙方都加分" },
      { t: "30–40", d: "修正＋存檔交件" }
    ],
    steps: [
      { title: "填寫企劃單", body: "寫下：密室名稱、一句話故事（例如「被困在古老神殿，要找到三把鑰匙才能逃出去」）、3 個房間各自的謎題和通關條件。", tip: "先畫出「謎題鏈」箭頭圖：房間1 → 拿到什麼 → 打開房間2……" },
      { title: "蓋三個房間", body: "用 W2 的建築技巧蓋三個封閉房間（牆壁、天花板都 Anchored）。房間之間先不要相通。", tip: "用 Lighting 把 ClockTime 調暗、加 Atmosphere，地下城的氣氛馬上出來。" },
      { title: "房間 1：收集", body: "放金幣（W8）和任務 NPC（W9）：收集到指定數量後，NPC 給 <b>HasKey</b>。", tip: "金幣可以藏在桌子下、櫃子後面，增加尋寶感。" },
      { title: "房間 2：鑰匙門", body: "房間 1 和 2 之間放鑰匙門（W10）。進入房間 2 後，再出一道新謎題，例如「點對 3 個寶箱的順序」或「在商店買到隱形斗篷」。", tip: "第二把鑰匙可以用不同的屬性名稱，例如 HasKey2。" },
      { title: "房間 3：傳送與終點", body: "解開房間 2 後出現傳送門（W10），傳到房間 3。房間 3 放終點：踩到後顯示「逃脫成功！」。", tip: "終點可以用 W11 的煙火粒子慶祝。" },
      { title: "提示介面", body: "做一個「💡 提示」按鈕（W12），按下顯示目前關卡的提示文字。", tip: "提示不要直接給答案，只給方向。" },
      { title: "互找 Bug", body: "和隔壁同學交換試玩（在作者電腦上），把找到的 Bug 寫在 Bug 單上：在哪裡、發生什麼事、怎麼重現。", tip: "每找到一個 Bug，作者和找到的人都加分！" },
      { title: "修正與交件", body: "依 Bug 單修正 → 從頭玩一次 → Ctrl+S 存到 Roblox → 另存 <code>W13_座號_姓名.rbxl</code> 到伺服器。", tip: "" }
    ],
    codes: [
      {
        title: "限時倒數（🔴 挑戰用）", where: "放在畫面上 TextLabel 裡的 LocalScript",
        code: "-- 限時逃脫：從 180 秒開始倒數\nlocal label = script.Parent\n\nfor t = 180, 0, -1 do\n    label.Text = \"剩餘時間：\" .. t .. \" 秒\"\n    task.wait(1)\nend\n\nlabel.Text = \"⏰ 時間到！再挑戰一次吧！\"",
        notes: { 2: "label＝畫面上顯示時間的文字", 4: "for 迴圈：從 180 數到 0，每次減 1（W11 學過）", 5: "把剩下的秒數顯示出來", 6: "等 1 秒", 9: "數完了，顯示時間到" }
      }
    ],
    tasks: {
      green: { title: "達成必備條件", goal: "3 個房間、金幣或計分、1 位任務 NPC、1 扇鑰匙門、1 個傳送門、1 個介面元素（例如提示按鈕）。", hints: ["從自己冒險島的 W8–12 區域複製元件過來", "每做好一個房間就測試"], check: ["至少 3 個房間", "有金幣或計分", "有任務 NPC", "有鑰匙門", "有傳送門", "有介面元素"] },
      yellow: { title: "氣氛營造", goal: "用燈光、霧氣、音效、粒子營造地下城的神秘氣氛。", hints: ["PointLight 做火把", "背景音樂用 Roblox 官方的神秘音樂"], check: ["有燈光或霧氣變化", "有音效或背景音樂"] },
      red: { title: "限時逃脫", goal: "加入 180 秒倒數計時器，時間到顯示提示。", hints: ["參考「限時倒數」程式碼卡", "倒數文字放在畫面最上方中間"], check: ["倒數會顯示在畫面上", "時間到有提示"] }
    },
    bug: {
      intro: "小 Bug 的密室：玩家拿到鑰匙後，鑰匙門還是打不開。哪一個設定不一致？",
      code: "NPC 程式：player:SetAttribute(\"HasKey\", true)\n鑰匙門程式：player:GetAttribute(\"Haskey\")\n鑰匙門：Anchored ✔\n鑰匙門：CanCollide ✔",
      line: 2, lang: "text",
      explain: "設定的是 HasKey（大寫 K），讀取的卻是 Haskey。屬性名稱的大小寫要完全一樣。"
    },
    exit: [
      { q: "設計密室時，最先要做的是？", o: ["加特效", "畫出謎題鏈", "寫倒數程式", "選音樂"], a: 1, e: "先想好玩家要依序解開什麼，再動手做。" },
      { q: "互找 Bug 時，哪一種寫法最有用？", o: ["「有 Bug」", "「房間 2 的門，拿到鑰匙碰了還是不會開」", "「不好玩」", "「爛」"], a: 1, e: "寫出位置、發生什麼事，作者才能修。" },
      { q: "for t = 180, 0, -1 會跑幾次？", o: ["180 次", "181 次", "179 次", "1 次"], a: 1, e: "從 180 到 0 共 181 個數字。" }
    ],
    practice: [
      { type: "order", q: "把密室的任務鏈排好", lines: ["撿到 5 枚金幣", "找村長拿到鑰匙", "打開鑰匙門進入房間 2", "解開寶箱謎題", "走進傳送門到房間 3", "踩到終點逃脫成功"] },
      { type: "match", q: "把密室元件和它來自哪一週配對", pairs: [["金幣計分", "W8"], ["任務 NPC", "W9"], ["鑰匙門與傳送門", "W10"], ["提示按鈕", "W12"]] },
      { type: "tf", q: "提示按鈕最好直接說出答案，玩家才不會卡住。", a: false, e: "提示給方向就好，直接給答案會失去解謎樂趣。" },
      { type: "mc", q: "同學說「房間 3 進不去」，你第一步應該？", o: ["刪掉房間 3", "自己照他說的路線玩一次，重現問題", "說他不會玩", "直接交件"], a: 1, e: "先重現問題，才找得到原因。" },
      { type: "predict", q: "GetAttribute(\"HasKey\") 在玩家還沒拿到鑰匙時，會得到？", o: ["true", "false", "nil（沒有東西）", "0"], a: 2, e: "還沒設定過的屬性會是 nil，在 if 裡被當成不成立。" }
    ],
    paper: { title: "密室逃脫企劃單＋Bug 單", prompt: "企劃單：密室名稱／一句話故事／3 個房間的謎題與通關條件／謎題鏈箭頭圖。Bug 單：位置／發生什麼事／怎麼重現／是否已修好。" },
    sims: [],
    vocab: [
      { t: "謎題鏈", d: "玩家依序解開的一連串任務" },
      { t: "重現 Bug", d: "照同樣步驟讓錯誤再發生一次，才找得到原因" },
      { t: "nil", d: "「什麼都沒有」，還沒設定的值" }
    ],
    rubric: true,
    teacher: {
      key: ["企劃單一定要畫謎題鏈，避免做成三個不相關的房間", "互找 Bug 是本週亮點：用加分鼓勵找 Bug，而不是嘲笑 Bug", "提醒學生從冒險島其他區域複製元件，不必全部重做"],
      pitfalls: [
        { p: "複製 NPC 後對話框路徑錯誤", f: "程式裡 workspace.Villager 要改成新 NPC 的名字" },
        { p: "兩把鑰匙互相干擾", f: "用不同屬性名稱：HasKey、HasKey2" },
        { p: "房間太暗看不到", f: "加 PointLight 或調高 Brightness" },
        { p: "做不完", f: "先完成必備條件，氣氛與倒數最後再做" }
      ],
      prep: ["列印企劃單與 Bug 單", "評分規準投影片", "示範用的三房間範例"]
    },
    next: "第三階段開始！下週設計一隻會跟著你跑的虛擬萌寵！"
  });

  /* ---------------- W14 ---------------- */
  W.push({
    w: 14, stage: 3, icon: "🐶", color: "#E07A5F",
    title: "我的虛擬萌寵",
    zone: "寵物樂園", life: "養寵物、遛狗",
    hook: "遛狗的時候，狗狗總是跟在你旁邊。今天你要用零件拼出自己的寵物，再寫程式讓牠一直跟在你的右後方，還會開心地上下飄！",
    product: "會跟著主人走的寵物",
    goals: [
      "知道 Model 的 PrimaryPart 是「把手」",
      "理解相對位置：寵物在主人「右後方 3 格」",
      "會用迴圈讓寵物一直追蹤主人",
      "會用 Lerp 讓跟隨變得平滑"
    ],
    lesson1: [
      { t: "0–5", d: "遛狗影片：狗狗都走在主人哪裡？" },
      { t: "5–15", d: "示範拼寵物、設定 PrimaryPart；模擬器：寵物跟隨" },
      { t: "15–35", d: "跟做：用零件拼出寵物、群組、放進 ServerStorage" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "預測：偏移 (0, 5, 0) 寵物會在哪？" },
      { t: "5–15", d: "示範跟隨範本、調整偏移與 Lerp" },
      { t: "15–35", d: "三級任務：跟著走 → 上下飄 → 兩隻排隊" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "拼出寵物", body: "用球、方塊、楔形拼一隻小寵物（小狗、小雞、史萊姆都可以），大小控制在 2～3 studs。", tip: "眼睛用小黑球，耳朵用楔形，很快就很可愛！" },
      { title: "全部 Anchored", body: "全選寵物的零件 → 勾 <b>Anchored</b>，並把 <b>CanCollide</b> 取消（寵物才不會把主人推走）。", tip: "這次是用程式搬動寵物，所以要錨定。" },
      { title: "群組並設定把手", body: "全選 → <kbd>Ctrl</kbd>+<kbd>G</kbd> → 改名 <b>Pet</b> → 選 Pet Model → Properties 的 <b>PrimaryPart</b> 點一下，再點寵物的身體零件。", tip: "PrimaryPart 就像整隻寵物的「把手」，搬動時以它為準。" },
      { title: "放進 ServerStorage", body: "把 Pet 拖到 Explorer 的 <b>ServerStorage</b>。放在這裡的東西玩家看不到，等程式複製出來才會出現。", tip: "這就是「範本」的概念，下週的砲彈也會用到。" },
      { title: "跟隨程式", body: "在 ServerScriptService ＋ Script，打入「寵物跟隨」程式碼。播放，寵物出現在你的右後方，走到哪跟到哪！", tip: "Clone 是「複製一份」，下週會正式學。" },
      { title: "改變位置", body: "把 <code>CFrame.new(3, 2, 3)</code> 改成 <code>(-3, 2, 3)</code>（左後方）、<code>(0, 5, 0)</code>（頭上）、<code>(0, 1, -4)</code>（前面帶路），找出你最喜歡的位置。", tip: "X 左右、Y 上下、Z 前後；在角色座標裡，Z 正的是後面。" },
      { title: "改變跟隨感", body: "把 <code>Lerp(goal, 0.2)</code> 的 0.2 改成 0.05（慢吞吞）和 0.6（很黏人），感覺有什麼不同？", tip: "Lerp＝每次只走「剩下距離的幾成」，所以會越來越慢地靠近。" },
      { title: "存檔", body: "Ctrl+S 存到 Roblox；另存 W14 到伺服器。", tip: "" }
    ],
    codes: [
      {
        title: "寵物跟隨", where: "ServerScriptService 裡的 Script（ServerStorage 裡要有名為 Pet 的 Model）",
        code: "local petTemplate = game.ServerStorage.Pet\n\ngame.Players.PlayerAdded:Connect(function(player)\n    player.CharacterAdded:Connect(function(character)\n        local root = character:WaitForChild(\"HumanoidRootPart\")\n        local pet = petTemplate:Clone()\n        pet.Parent = workspace\n\n        while character.Parent and pet.Parent do\n            local goal = root.CFrame * CFrame.new(3, 2, 3)\n            pet:PivotTo(pet:GetPivot():Lerp(goal, 0.2))\n            task.wait(0.03)\n        end\n        pet:Destroy()\n    end)\nend)",
        notes: { 1: "找到 ServerStorage 裡的寵物範本", 3: "有玩家進入遊戲時……", 4: "……每次他的角色出生（包括重生）時", 5: "找到角色的中心零件 HumanoidRootPart", 6: "Clone＝複製一隻寵物", 7: "放進 Workspace，玩家才看得到", 9: "角色和寵物都還在，就一直重複", 10: "目標位置＝主人位置再往右 3、上 2、後 3（相對位置）", 11: "每次走剩下距離的 20%，看起來很平滑", 14: "角色不見了（例如重生），把舊寵物刪掉" }
      }
    ],
    tasks: {
      green: { title: "跟著走的寵物", goal: "寵物會一直跟在主人旁邊。", hints: ["Pet 要設定 PrimaryPart", "Pet 要放在 ServerStorage"], check: ["寵物會出現", "主人走到哪寵物跟到哪", "寵物不會把主人推走"] },
      yellow: { title: "上下飄的寵物", goal: "寵物跟隨時還會輕輕上下飄。", hints: ["把 2 改成 2 + math.sin(os.clock() * 3) * 0.5", "math.sin 的值會在 -1 到 1 之間來回"], check: ["寵物會上下飄動", "仍然會跟隨"] },
      red: { title: "兩隻排隊", goal: "做兩隻寵物排成一列：第一隻跟主人，第二隻跟第一隻。", hints: ["再複製一隻 pet2", "pet2 的 goal＝pet:GetPivot() * CFrame.new(0, 0, 3)"], check: ["兩隻寵物都會跟", "第二隻跟在第一隻後面"] }
    },
    bug: {
      intro: "小 Bug 的寵物一直把他推來推去，還害他跳不起來。哪個設定錯了？",
      code: "寵物零件 Anchored = true\n寵物零件 CanCollide = true\nPet 的 PrimaryPart = Body\nPet 放在 ServerStorage",
      line: 2, lang: "text",
      explain: "寵物的 CanCollide 開著，就會和主人撞在一起。把寵物所有零件的 CanCollide 取消。"
    },
    exit: [
      { q: "PrimaryPart 的作用是？", o: ["讓寵物發光", "當整個 Model 的把手", "讓寵物會叫", "刪除寵物"], a: 1, e: "移動 Model 時以 PrimaryPart 為準。" },
      { q: "CFrame.new(0, 5, 0) 的偏移，寵物會在主人的？", o: ["前面", "右邊", "頭上", "腳下"], a: 2, e: "Y＝5 是往上 5 格。" },
      { q: "Lerp 的數字從 0.2 改成 0.05，寵物會？", o: ["跟得更緊", "跟得更慢吞吞", "消失", "不會動"], a: 1, e: "每次只走剩下距離的 5%，就會慢慢跟上。" }
    ],
    practice: [
      { type: "predict", q: "主人在 (10, 0, 10)，寵物偏移 (3, 2, 3)（主人面向不變的情況下），寵物大約在？", o: ["(13, 2, 13)", "(3, 2, 3)", "(10, 2, 10)", "(7, 2, 7)"], a: 0, e: "相對位置＝主人位置加上偏移。" },
      { type: "mc", q: "為什麼寵物範本要放在 ServerStorage？", o: ["比較好看", "玩家看不到，等程式複製出來才出現", "會自動跟隨", "可以發光"], a: 1, e: "ServerStorage 是伺服器的倉庫。" },
      { type: "tf", q: "Clone 會把寵物範本「搬走」，ServerStorage 裡就沒有了。", a: false, e: "Clone 是複製一份新的，範本還在。" },
      { type: "bug", q: "哪一行會讓寵物一直留在原地不跟？", code: "while character.Parent and pet.Parent do\n    local goal = root.CFrame * CFrame.new(3, 2, 3)\n    pet:PivotTo(pet:GetPivot():Lerp(goal, 0))\n    task.wait(0.03)\nend", line: 3, e: "Lerp 的比例是 0，代表每次走 0%，永遠不會動。" },
      { type: "match", q: "把 Lerp 比例和寵物個性配對", pairs: [["0.05", "慢吞吞的烏龜"], ["0.2", "乖乖跟隨"], ["0.8", "超黏人"]] }
    ],
    paper: { title: "我的寵物設計圖", prompt: "畫出你的寵物三視圖（前面、側面、上面），標出用了哪些零件、顏色和材質，並設計牠的名字和個性（跟得快還是慢？飄在哪裡？）。" },
    sims: ["pet"],
    vocab: [
      { t: "PrimaryPart", d: "Model 的把手，移動時以它為準" },
      { t: "相對位置", d: "以某個東西為中心的位置，例如「主人右後方」" },
      { t: "Clone", d: "複製一份新的物件" },
      { t: "Lerp", d: "在兩個位置之間取一個比例的點，做出平滑移動" },
      { t: "ServerStorage", d: "伺服器的倉庫，玩家看不到" }
    ],
    teacher: {
      key: ["用遛狗情境理解相對位置", "Lerp 用模擬器滑桿體驗，不必講數學", "本週預覽 Clone，下週正式教"],
      pitfalls: [
        { p: "寵物沒出現", f: "Pet 沒放在 ServerStorage，或名稱不是 Pet" },
        { p: "寵物只有一個零件會跟", f: "沒有群組成 Model 或沒設定 PrimaryPart" },
        { p: "寵物把角色推走", f: "寵物零件 CanCollide 取消" },
        { p: "重生後有兩隻寵物", f: "確認有 pet:Destroy() 那一行" }
      ],
      prep: ["示範寵物範例", "遛狗影片或圖片"]
    },
    next: "下週到海岸砲台：一顆砲彈複製成很多顆，打倒積木城堡！"
  });

  /* ---------------- W15 ---------------- */
  W.push({
    w: 15, stage: 3, icon: "💣", color: "#2B4162",
    title: "砲彈發射器：守城防禦戰",
    zone: "海岸砲台", life: "打水球、投籃的拋物線",
    hook: "投籃和打水球，都會畫出一條彎彎的拋物線。今天你要做一座海岸砲台：點一下就發射砲彈，調整力量和角度，打倒對面的積木城堡！",
    product: "可以點擊發射、會打倒目標的砲台",
    goals: [
      "會用 Clone 從範本複製出很多個物件",
      "會用 ApplyImpulse 推動物體，觀察拋物線",
      "會用 Debris 讓物件幾秒後自動消失",
      "會加冷卻時間，防止一直連發"
    ],
    lesson1: [
      { t: "0–5", d: "投籃比賽：用力大小和角度怎麼影響落點？" },
      { t: "5–15", d: "模擬器：拋物線砲台" },
      { t: "15–35", d: "跟做：砲台、砲彈範本、點擊發射" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "小 Bug：砲彈卡在砲管裡" },
      { t: "5–15", d: "示範積木城堡與擊倒加分" },
      { t: "15–35", d: "三級任務：發射 → 擊倒加分 → 對戰或三連發" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "做砲台", body: "用圓柱做砲管（約 2×6×2），改名 <b>Barrel</b>、Anchored。砲管要斜斜朝上、朝向海面；底座用方塊。", tip: "砲管的「正面（Front）」要朝向發射方向，可以選取後看 Properties 或用旋轉工具調整。" },
      { title: "加點擊偵測", body: "在 Barrel 裡 ＋ <b>ClickDetector</b>（W9 學過）。", tip: "" },
      { title: "做砲彈範本", body: "插入 <b>球（Sphere）</b> → 大小 2×2×2 → 黑色 → 改名 <b>Cannonball</b> → <b>Anchored 不勾</b>（要受物理影響飛出去）→ 拖到 <b>ServerStorage</b>。", tip: "和上週的寵物一樣，範本放在倉庫，等程式 Clone。" },
      { title: "發射程式", body: "在 Barrel 裡 ＋ Script，打入「砲台發射」程式碼。播放 → 點砲管 → 砲彈飛出去！", tip: "LookVector＝砲管正面朝向的方向。" },
      { title: "調力量", body: "把 <code>* 120</code> 改成 60、200，看看砲彈飛多遠。再用旋轉工具調砲管角度，找出射最遠的角度。", tip: "先玩模擬器猜猜看：幾度射最遠？" },
      { title: "堆積木城堡", body: "在海面另一邊用方塊堆一座城堡（Anchored <b>不勾</b>，才會被打倒），每塊取名 <b>Target</b>。", tip: "城堡下面要有地板，不然會自己掉下去。" },
      { title: "冷卻與清除", body: "程式裡的 <code>ready</code> 讓砲台 1 秒內不能連發；<code>Debris:AddItem(ball, 5)</code> 讓砲彈 5 秒後自動消失，不會越積越多讓電腦變慢。", tip: "這和 W8 的 debounce 是同一個想法。" },
      { title: "存檔", body: "Ctrl+S 存到 Roblox；另存 W15 到伺服器。", tip: "下週的賽道和第 18 週競技場都可以用到砲台！" }
    ],
    codes: [
      {
        title: "砲台發射", where: "放在 Barrel 裡的 Script（Barrel 裡要有 ClickDetector，ServerStorage 裡要有 Cannonball）",
        code: "local barrel = script.Parent\nlocal click = barrel.ClickDetector\nlocal Debris = game:GetService(\"Debris\")\nlocal ready = true\n\nclick.MouseClick:Connect(function(player)\n    if not ready then return end\n    ready = false\n\n    local ball = game.ServerStorage.Cannonball:Clone()\n    ball.CFrame = barrel.CFrame * CFrame.new(0, 0, -4)\n    ball:SetAttribute(\"Shooter\", player.Name)\n    ball.Parent = workspace\n    ball:ApplyImpulse(barrel.CFrame.LookVector * 120 * ball.AssemblyMass)\n    Debris:AddItem(ball, 5)\n\n    task.wait(1)\n    ready = true\nend)",
        notes: { 3: "Debris＝自動清潔工，時間到就把東西刪掉", 4: "ready：砲台準備好了嗎？", 7: "還沒準備好就直接結束（return），不發射", 10: "從範本 Clone 一顆新砲彈", 11: "放在砲管前方 4 格", 12: "在砲彈上記下是誰發射的（擊倒加分用）", 13: "放進 Workspace，開始受物理影響", 14: "往砲管正面方向用力一推；乘上質量，大小不同的砲彈都會飛得差不多", 15: "5 秒後自動消失", 17: "冷卻 1 秒" }
      },
      {
        title: "擊倒加分（🟡 進階用）", where: "放在每個 Target 方塊裡的 Script",
        code: "local target = script.Parent\nlocal scored = false\n\ntarget.Touched:Connect(function(hit)\n    if hit.Name == \"Cannonball\" and not scored then\n        scored = true\n        local shooter = game.Players:FindFirstChild(hit:GetAttribute(\"Shooter\") or \"\")\n        if shooter then\n            shooter.leaderstats.Coins.Value += 1\n        end\n        target.BrickColor = BrickColor.new(\"Really red\")\n    end\nend)",
        notes: { 2: "這塊目標加過分了嗎？", 5: "被砲彈打到，而且還沒加過分", 7: "從砲彈上讀出是誰發射的，找到那位玩家", 9: "幫發射的人加 1 分", 11: "被打中的目標變紅色" }
      }
    ],
    tasks: {
      green: { title: "會發射的砲台", goal: "點擊砲管就會發射砲彈，砲彈 5 秒後消失。", hints: ["Cannonball 不能 Anchored", "Cannonball 要放在 ServerStorage"], check: ["點擊會發射", "1 秒內不能連發", "砲彈會自動消失"] },
      yellow: { title: "擊倒加分", goal: "堆一座積木城堡，打中目標就幫發射的人加分。", hints: ["需要 W8 的計分板", "每個 Target 都放「擊倒加分」程式"], check: ["城堡會被打倒", "打中目標會加分", "同一塊只加一次"] },
      red: { title: "對戰或三連發", goal: "做兩座面對面的砲台讓兩人對戰；或讓砲台一次發射三顆砲彈。", hints: ["三連發：用 for i = 1, 3 do … task.wait(0.15) end 包住發射的部分", "對戰：用 W17 會學的多人測試試玩"], check: ["兩座砲台都能用，或一次射三顆"] }
    },
    bug: {
      intro: "小 Bug 的砲彈一出現就卡在砲管裡飛不出去。哪一行要改？",
      code: "local ball = game.ServerStorage.Cannonball:Clone()\nball.CFrame = barrel.CFrame\nball.Parent = workspace\nball:ApplyImpulse(barrel.CFrame.LookVector * 120 * ball.AssemblyMass)",
      line: 2, lang: "lua",
      explain: "砲彈放在砲管的正中央，被砲管卡住了。要往前移出去：barrel.CFrame * CFrame.new(0, 0, -4)。"
    },
    exit: [
      { q: "從範本做出一顆新的砲彈，要用？", o: ["Destroy", "Clone", "print", "Touched"], a: 1, e: "Clone＝複製一份。" },
      { q: "Debris:AddItem(ball, 5) 的作用是？", o: ["5 秒後刪除砲彈", "砲彈變 5 倍大", "發射 5 顆", "冷卻 5 秒"], a: 0, e: "Debris 會在時間到時自動清除。" },
      { q: "砲彈範本為什麼不能勾 Anchored？", o: ["會變色", "會被固定住飛不出去", "會消失", "會變透明"], a: 1, e: "錨定的東西不受物理影響。" }
    ],
    practice: [
      { type: "predict", q: "力量不變，砲管角度從 15° 改成 45°，砲彈通常會？", o: ["飛得更遠", "飛得更近", "一樣遠", "飛不出去"], a: 0, e: "在沒有阻力的情況下，約 45° 射最遠。" },
      { type: "mc", q: "ready 變數的作用和哪一週的什麼概念一樣？", o: ["W5 的 print", "W8 的 debounce 防重複", "W11 的粒子", "W3 的地形"], a: 1, e: "都是用變數記住「現在能不能做」。" },
      { type: "order", q: "把發射的步驟排好", lines: ["local ball = game.ServerStorage.Cannonball:Clone()", "ball.CFrame = barrel.CFrame * CFrame.new(0, 0, -4)", "ball.Parent = workspace", "ball:ApplyImpulse(barrel.CFrame.LookVector * 120 * ball.AssemblyMass)", "Debris:AddItem(ball, 5)"] },
      { type: "tf", q: "for i = 1, 3 do 包住發射程式，就能一次發射 3 顆。", a: true, e: "迴圈重複 3 次，就 Clone 3 顆。" },
      { type: "bug", q: "哪一行讓砲台可以無限連發？", code: "click.MouseClick:Connect(function(player)\n    if not ready then return end\n    -- 發射砲彈……\n    task.wait(1)\n    ready = true\nend)", line: 2, e: "檢查之後忘了把 ready 設成 false，第 2 行後面要加 ready = false。" }
    ],
    paper: { title: "拋物線實驗紀錄", prompt: "記錄 3 種角度（15°、45°、75°）和 3 種力量（60、120、200）各射多遠，畫成表格，找出最遠的組合。生活中還有哪些拋物線？" },
    sims: ["cannon"],
    vocab: [
      { t: "Clone", d: "從範本複製出新的物件" },
      { t: "ApplyImpulse", d: "給物體一個瞬間的推力" },
      { t: "LookVector", d: "零件正面朝向的方向" },
      { t: "Debris", d: "時間到自動刪除物件的服務" },
      { t: "冷卻時間", d: "做完一次後要等一下才能再做" }
    ],
    teacher: {
      key: ["結合自然科「力與運動」：角度、力量與落點", "強調範本（ServerStorage）＋Clone 的模式，W17、W18 還會用", "Debris 避免物件累積拖慢電腦"],
      pitfalls: [
        { p: "砲彈往後飛或往上飛", f: "砲管正面方向不對，用旋轉工具調整，或把 -4 改 4、LookVector 加負號" },
        { p: "砲彈不見了", f: "Cannonball 不在 ServerStorage 或名稱不同" },
        { p: "砲彈掉在腳邊", f: "力量太小，或 Cannonball 太重（Density 太大）" },
        { p: "城堡自己倒", f: "城堡下面要有 Anchored 的地板" }
      ],
      prep: ["示範砲台", "投籃或水球照片", "拋物線紀錄學習單"]
    },
    next: "下週到環島賽道：開賽車、過檢查點、挑戰最快秒數！"
  });

  /* ---------------- W16 ---------------- */
  W.push({
    w: 16, stage: 3, icon: "🏎️", color: "#D1495B",
    title: "賽車競速：檢查點與計時賽",
    zone: "環島賽道", life: "運動會大隊接力、單車環島",
    hook: "運動會大隊接力，一定要依序交棒，不能抄捷徑！今天你要在冒險島外圍蓋一條環島賽道，用檢查點確保玩家照順序跑，還要算出每個人的秒數。",
    product: "有檢查點和計時的賽道",
    goals: [
      "理解「依序通過」的檢查點規則",
      "會用 Magnitude 計算兩個位置的距離",
      "會用 os.clock 計算經過的秒數",
      "會把最佳成績記錄在計分板"
    ],
    lesson1: [
      { t: "0–5", d: "大隊接力：為什麼要依序交棒？" },
      { t: "5–15", d: "模擬器：檢查點賽道" },
      { t: "15–35", d: "跟做：鋪賽道、放入賽車、放檢查點" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "排列題：計時程式的步驟順序" },
      { t: "5–15", d: "示範計時範本與最佳成績" },
      { t: "15–35", d: "三級任務：計時賽 → 最佳成績 → 掉落從檢查點重生" },
      { t: "35–40", d: "班級計時賽＋出口卡＋存檔" }
    ],
    steps: [
      { title: "鋪賽道", body: "用地形的「壓平」或寬方塊（寬 20 以上、Anchored）沿著冒險島外圍鋪一圈賽道，加上彎道和上下坡。", tip: "賽道兩邊放護欄，賽車才不會一直衝出去。" },
      { title: "放入賽車", body: "老師會把官方賽車模型放在伺服器的 <code>Roblox\\共用素材\\</code>。在 Explorer 對 Workspace 按右鍵 → <b>從檔案插入（Insert from File）</b> → 選 <b>RaceCar.rbxm</b>。播放後坐進駕駛座，用 <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 開車。", tip: "賽車的座位是 VehicleSeat，坐上去就能用鍵盤控制。" },
      { title: "做檢查點", body: "在 Workspace 新增 <b>Folder</b> → 改名 <b>Checkpoints</b>。放入大方塊當門框（Anchored、CanCollide 取消、Transparency 0.5），依序命名 <b>CP1</b>、<b>CP2</b>、<b>CP3</b>……CP1 放在起點、最後一個放在終點。", tip: "名字的數字一定要連續，程式靠名字判斷順序。" },
      { title: "計時程式", body: "在 ServerScriptService ＋ Script，打入「檢查點計時」程式碼。播放 → 開過 CP1 開始計時 → 依序通過 → 到終點時 Output 顯示秒數！", tip: "跳過檢查點不會算數，試試抄捷徑看看。" },
      { title: "看懂距離", body: "<code>(root.Position - cp.Position).Magnitude</code> 是「角色和檢查點相距幾格」。小於 12 就算通過，所以坐在賽車裡也能偵測。", tip: "先玩模擬器的檢查點賽道，看圓圈範圍。" },
      { title: "最佳成績", body: "在計分板程式（W8 的 Leaderboard）多加一個 <b>NumberValue</b> 叫 <b>BestTime</b>，到終點時如果比較快就更新（🟡 任務）。", tip: "0 代表還沒有成績。" },
      { title: "班級計時賽", body: "同學輪流到你的電腦試開一圈，記錄秒數。誰最快？哪個彎道最難？", tip: "依回饋調整賽道難度。" },
      { title: "存檔", body: "Ctrl+S 存到 Roblox；另存 W16 到伺服器。", tip: "" }
    ],
    codes: [
      {
        title: "檢查點計時", where: "ServerScriptService 裡的 Script（workspace.Checkpoints 裡放 CP1、CP2、CP3……）",
        code: "local Players = game:GetService(\"Players\")\nlocal checkpoints = workspace.Checkpoints\nlocal total = #checkpoints:GetChildren()\n\nwhile true do\n    for _, player in Players:GetPlayers() do\n        local character = player.Character\n        local root = character and character:FindFirstChild(\"HumanoidRootPart\")\n        if root then\n            local nextIndex = player:GetAttribute(\"NextCP\") or 1\n            local cp = checkpoints:FindFirstChild(\"CP\" .. nextIndex)\n            if cp and (root.Position - cp.Position).Magnitude < 12 then\n                if nextIndex == 1 then\n                    player:SetAttribute(\"StartTime\", os.clock())\n                end\n                if nextIndex == total then\n                    local t = os.clock() - player:GetAttribute(\"StartTime\")\n                    print(player.Name .. \" 完成！\" .. string.format(\"%.2f\", t) .. \" 秒\")\n                    player:SetAttribute(\"NextCP\", 1)\n                else\n                    player:SetAttribute(\"NextCP\", nextIndex + 1)\n                end\n            end\n        end\n    end\n    task.wait(0.1)\nend",
        notes: { 3: "# 是「數一數有幾個」：檢查點總數", 5: "一直重複檢查", 6: "for 迴圈：每一位玩家都檢查一次", 10: "這位玩家下一個要通過的檢查點編號（還沒有就是 1）", 11: "找到那個檢查點，例如 CP2", 12: "角色和檢查點的距離小於 12 格，就算通過", 13: "通過的是第 1 個……", 14: "……記下開始時間", 16: "通過的是最後一個（終點）……", 17: "現在時間減開始時間＝花了幾秒", 18: "%.2f＝顯示到小數點後 2 位", 19: "重設，下一圈從 CP1 開始", 21: "還沒到終點：下一個目標＋1" }
      }
    ],
    tasks: {
      green: { title: "3 個檢查點的計時賽", goal: "賽道上有 CP1～CP3，依序通過後 Output 顯示秒數。", hints: ["Checkpoints 資料夾名稱要一致", "CP 的數字要連續"], check: ["通過終點顯示秒數", "跳過檢查點不會完成"] },
      yellow: { title: "最佳成績上計分板", goal: "計分板多一欄 BestTime，跑出更快的成績就更新。", hints: ["在 W8 計分板加 NumberValue，Name 設 BestTime", "到終點時：if best.Value == 0 or t < best.Value then best.Value = math.floor(t * 100) / 100 end"], check: ["計分板有 BestTime", "跑更快才會更新"] },
      red: { title: "從檢查點重生", goal: "跑步版賽道：掉下去時，從最後通過的檢查點重生。", hints: ["通過檢查點時 SetAttribute(\"LastCP\", 編號)", "player.CharacterAdded 時，用 PivotTo 把角色搬到那個檢查點上方"], check: ["掉下去後從檢查點重生", "第一次進遊戲還是從起點出生"] }
    },
    bug: {
      intro: "小 Bug 的賽道：明明通過了 CP1、CP2、CP3，卻永遠不會完成。Explorer 裡的檢查點名稱哪一個錯了？",
      code: "Workspace\n  └ Checkpoints（Folder）\n      └ CP1\n      └ CP2\n      └ CP 3\n      └ CP4",
      line: 5, lang: "text",
      explain: "「CP 3」中間多了空格，程式找 \"CP\" .. 3 ＝ \"CP3\" 時找不到，就卡在第 3 個。名稱要改成 CP3。"
    },
    exit: [
      { q: "(A.Position - B.Position).Magnitude 算的是？", o: ["A 的大小", "A 和 B 的距離", "B 的顏色", "時間"], a: 1, e: "Magnitude＝向量的長度，也就是距離。" },
      { q: "os.clock() 結束時間減開始時間，得到？", o: ["經過的秒數", "分數", "距離", "玩家人數"], a: 0, e: "兩個時間相減就是經過多久。" },
      { q: "為什麼檢查點的名稱數字要連續？", o: ["比較好看", "程式用 \"CP\" .. 編號 找下一個", "會比較快", "沒有原因"], a: 1, e: "程式依序找 CP1、CP2……，缺號就找不到。" }
    ],
    practice: [
      { type: "order", q: "把計時賽的流程排好", lines: ["通過 CP1，記下開始時間", "依序通過中間的檢查點", "通過最後一個檢查點", "現在時間減開始時間", "顯示完成秒數", "重設回 CP1"] },
      { type: "predict", q: "開始時間 os.clock() 是 100.5，到終點時是 132.75，成績是？", o: ["32.25 秒", "233.25 秒", "100.5 秒", "132.75 秒"], a: 0, e: "132.75 − 100.5 ＝ 32.25。" },
      { type: "mc", q: "string.format(\"%.2f\", 12.3456) 會顯示？", o: ["12", "12.3", "12.35", "12.3456"], a: 2, e: "%.2f＝小數點後 2 位（四捨五入）。" },
      { type: "tf", q: "#checkpoints:GetChildren() 可以算出資料夾裡有幾個檢查點。", a: true, e: "# 用來數數量。" },
      { type: "bug", q: "哪一行會讓 BestTime 永遠不更新？", code: "local best = player.leaderstats.BestTime\nif best.Value == 0 or t > best.Value then\n    best.Value = t\nend", line: 2, e: "要比較快（秒數比較小）才更新，應該是 t < best.Value。" }
    ],
    paper: { title: "環島賽道設計圖", prompt: "畫出賽道俯視圖：標出起點、終點、每個檢查點的位置和編號、最難的彎道。想一想：檢查點要放在哪裡才能防止抄捷徑？" },
    sims: ["checkpoint"],
    vocab: [
      { t: "檢查點", d: "必須依序通過的關卡點" },
      { t: "Magnitude", d: "向量的長度，常用來算距離" },
      { t: "os.clock", d: "目前的時間（秒），相減可以算經過多久" },
      { t: "VehicleSeat", d: "坐上去就能用鍵盤開車的座位" },
      { t: "#", d: "數一數有幾個" }
    ],
    teacher: {
      key: ["賽車模型由老師事先從 Studio 的官方賽車範本中取出，存成 RaceCar.rbxm 放在伺服器共用資料夾", "本週程式較長，學生以填空與改參數為主", "用距離判斷而不是 Touched，坐在車上也能偵測"],
      pitfalls: [
        { p: "車子翻車或卡住", f: "賽道加寬、彎道放緩、加護欄" },
        { p: "永遠不會完成", f: "檢查點名稱不連續或有空格" },
        { p: "attempt to perform arithmetic on nil", f: "沒有先通過 CP1，StartTime 是 nil；確認 CP1 在起點" },
        { p: "電腦變慢", f: "賽道零件太多，改用地形或較大的零件" }
      ],
      prep: ["課前：開 Studio 官方賽車範本，把賽車 Model 右鍵「另存為檔案」成 RaceCar.rbxm，放到伺服器 Roblox\\共用素材\\", "大隊接力照片", "計時賽紀錄表"]
    },
    next: "下週學做「回合制」派對遊戲：大廳等待、倒數、比賽、結算，一輪接一輪！"
  });
})(typeof window !== "undefined" ? window : globalThis);
