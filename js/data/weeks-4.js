/* Roblox Studio 遊戲設計課程：W17–W21 課程資料（網站與投影片共用） */
(function (root) {
  const W = (root.WEEKS = root.WEEKS || []);

  /* ---------------- W17 ---------------- */
  W.push({
    w: 17, stage: 3, icon: "🎉", color: "#F25F5C",
    title: "回合制派對遊戲：遊戲迴圈",
    zone: "派對廣場", life: "下課玩的鬼抓人、一二三木頭人",
    hook: "下課玩一二三木頭人：大家集合、喊口令、開始玩、分出勝負，再來一輪！很多多人遊戲都是這樣「一輪接一輪」。今天你要做出派對遊戲的心臟——遊戲迴圈。",
    product: "會自動倒數、開始、結束、再來一輪的回合制小遊戲",
    goals: [
      "說出遊戲的四個狀態：大廳 → 倒數 → 比賽 → 結算",
      "會用函式把重複的程式打包（teleportAll）",
      "會把狀態文字顯示在每位玩家的畫面上",
      "會用 Studio 在一台電腦上模擬 2 位玩家測試"
    ],
    lesson1: [
      { t: "0–5", d: "拆解一二三木頭人：有哪幾個「階段」？" },
      { t: "5–15", d: "模擬器：遊戲狀態機" },
      { t: "15–35", d: "跟做：大廳、場地、遊戲迴圈範本" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "小 Bug：倒數一瞬間就結束？" },
      { t: "5–15", d: "示範狀態顯示與多人測試（用戶端與伺服器）" },
      { t: "15–35", d: "三級任務：倒數傳送 → 狀態顯示 → 存活者加分" },
      { t: "35–40", d: "兩人測試展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "蓋大廳和場地", body: "在派對廣場蓋一個<b>大廳</b>（等待區）和一個<b>比賽場地</b>，兩邊分開。各放一個方塊當出生點：<b>LobbySpawn</b>、<b>ArenaSpawn</b>（Anchored、CanCollide 取消、Transparency 1）。", tip: "原本的 SpawnLocation 放在大廳裡。" },
      { title: "放狀態盒子", body: "Explorer 的 <b>ReplicatedStorage</b> ＋ <b>StringValue</b> → 改名 <b>Status</b>。這是一個存文字的盒子，伺服器寫、每位玩家讀。", tip: "ReplicatedStorage 是伺服器和玩家都看得到的共用櫃子。" },
      { title: "遊戲迴圈程式", body: "ServerScriptService ＋ Script，打入「遊戲迴圈」程式碼。注意 <code>teleportAll</code> 是我們自己做的函式：一次把所有人搬到某個地方。", tip: "函式寫一次，大廳和場地都能用，這就是「打包」的好處。" },
      { title: "狀態顯示在畫面上", body: "StarterGui ＋ ScreenGui → ＋ TextLabel（Size <code>{0.5,0},{0.08,0}</code>、Position <code>{0.25,0},{0.02,0}</code>、TextScaled）→ 在 TextLabel ＋ <b>LocalScript</b>，打入「狀態顯示」程式碼。", tip: "Changed 事件：盒子裡的文字一改變，畫面就跟著更新。" },
      { title: "一人先測", body: "按播放：畫面上方開始倒數，10 秒後被傳到場地，30 秒後回到大廳，一直重複。", tip: "測試時可以把 10、30 改成 3、5，比較快看到結果。" },
      { title: "兩人測試", body: "「測試（Test）」分頁 → <b>用戶端與伺服器（Clients and Servers）</b> → 玩家數選 <b>2</b> → <b>開始</b>。會開出伺服器視窗和 Player1、Player2 兩個視窗。用 <kbd>Win</kbd>+<kbd>←</kbd>／<kbd>→</kbd> 左右排好，點哪個視窗就控制哪個玩家。", tip: "結束時按「清理（Cleanup）」，所有測試視窗會一起關閉。" },
      { title: "加入比賽規則", body: "讓比賽有挑戰：把 W5 的碎玻璃鋪滿場地（地板會碎！），或放 W15 的砲台、W4 的旋轉掃把。", tip: "從自己冒險島其他區域複製過來就好。" },
      { title: "存檔", body: "Ctrl+S 存到 Roblox；另存 W17 到伺服器。下週小組專案會用這個遊戲迴圈當基礎！", tip: "" }
    ],
    codes: [
      {
        title: "遊戲迴圈", where: "ServerScriptService 裡的 Script（ReplicatedStorage 裡要有 StringValue「Status」）",
        code: "local status = game.ReplicatedStorage.Status\nlocal arenaSpawn = workspace.ArenaSpawn\nlocal lobbySpawn = workspace.LobbySpawn\n\nlocal function teleportAll(target)\n    for _, player in game.Players:GetPlayers() do\n        if player.Character then\n            player.Character:PivotTo(target.CFrame + Vector3.new(0, 4, 0))\n        end\n    end\nend\n\nwhile true do\n    for i = 10, 1, -1 do\n        status.Value = \"下一回合倒數：\" .. i\n        task.wait(1)\n    end\n    teleportAll(arenaSpawn)\n    for i = 30, 1, -1 do\n        status.Value = \"比賽中！剩下 \" .. i .. \" 秒\"\n        task.wait(1)\n    end\n    teleportAll(lobbySpawn)\n    status.Value = \"回合結束！\"\n    task.wait(3)\nend",
        notes: { 1: "找到狀態盒子", 5: "自己做一個函式 teleportAll：把所有人搬到 target", 6: "每一位玩家……", 8: "……搬到目標上方 4 格（W10 學過 PivotTo）", 13: "遊戲迴圈：一輪接一輪，永遠重複", 14: "【倒數】從 10 數到 1", 15: "把倒數文字寫進狀態盒子", 18: "【開始】全部傳送到場地", 19: "【比賽】30 秒", 23: "【結算】全部傳回大廳", 24: "顯示回合結束", 25: "休息 3 秒，再開始下一輪" }
      },
      {
        title: "狀態顯示", where: "放在畫面 TextLabel 裡的 LocalScript",
        code: "local status = game.ReplicatedStorage:WaitForChild(\"Status\")\nlocal label = script.Parent\n\nlabel.Text = status.Value\nstatus.Changed:Connect(function()\n    label.Text = status.Value\nend)",
        notes: { 1: "等狀態盒子準備好", 4: "先顯示目前的狀態", 5: "盒子裡的文字一改變（Changed）……", 6: "……就把畫面上的文字更新" }
      }
    ],
    tasks: {
      green: { title: "倒數＋傳送", goal: "遊戲會自動倒數 10 秒，把玩家傳到場地，30 秒後傳回大廳，一直重複。", hints: ["LobbySpawn、ArenaSpawn 名稱要一致", "Status 放在 ReplicatedStorage"], check: ["會自動倒數", "會傳送到場地再傳回大廳", "會一直重複"] },
      yellow: { title: "狀態顯示＋兩人測試", goal: "狀態文字顯示在每位玩家畫面上方；用 2 位玩家測試成功。", hints: ["TextLabel 裡用 LocalScript", "測試分頁 → 用戶端與伺服器 → 2 位玩家"], check: ["兩個玩家視窗都看到相同倒數", "兩人都會被傳送"] },
      red: { title: "存活者加分", goal: "比賽結束時，還活著（在場地上）的玩家加 1 分。", hints: ["回合結束前，用 for 迴圈檢查每位玩家的 Humanoid.Health > 0", "需要 W8 的計分板"], check: ["存活的玩家加分", "掉下去的玩家不加分"] }
    },
    bug: {
      intro: "小 Bug 的派對遊戲：倒數一瞬間就跳到 1，馬上開始比賽。哪一行出問題？",
      code: "while true do\n    for i = 10, 1, -1 do\n        status.Value = \"下一回合倒數：\" .. i\n    end\n    teleportAll(arenaSpawn)\n    task.wait(30)\nend",
      line: 3, lang: "lua",
      explain: "倒數迴圈裡沒有等待，10 個數字一瞬間就跑完了。在第 3 行後面加上 task.wait(1)。"
    },
    exit: [
      { q: "回合制遊戲的四個狀態順序是？", o: ["比賽→大廳→結算→倒數", "大廳→倒數→比賽→結算", "結算→比賽→大廳→倒數", "倒數→結算→大廳→比賽"], a: 1, e: "等待、準備、比賽、結算，然後重來。" },
      { q: "為什麼要把傳送寫成 teleportAll 函式？", o: ["比較好看", "同樣的動作要做兩次，打包起來寫一次就好", "會比較快", "一定要"], a: 1, e: "函式＝把重複的動作打包。" },
      { q: "想在一台電腦測試 2 位玩家，要用？", o: ["播放", "用戶端與伺服器（2 位玩家）", "發布", "工具箱"], a: 1, e: "Studio 內建多人測試。" }
    ],
    practice: [
      { type: "order", q: "把遊戲迴圈的一輪排好", lines: ["大廳等待", "倒數 10 秒", "傳送到場地", "比賽 30 秒", "傳回大廳並結算"] },
      { type: "mc", q: "StringValue 放在 ReplicatedStorage 的原因是？", o: ["伺服器和每位玩家都讀得到", "比較安全", "會自動倒數", "可以發光"], a: 0, e: "ReplicatedStorage 是共用櫃子。" },
      { type: "predict", q: "status.Changed 事件在什麼時候觸發？", o: ["遊戲開始時一次", "Status 的值改變時", "玩家跳躍時", "每秒一次"], a: 1, e: "Changed＝值改變了。" },
      { type: "bug", q: "哪一行讓函式沒有作用？", code: "local function teleportAll(target)\n    for _, player in game.Players:GetPlayers() do\n        player.Character:PivotTo(target.CFrame)\n    end\nend\n\nteleportAll()", line: 7, e: "呼叫函式時沒有給 target（要傳到哪裡），應該寫 teleportAll(arenaSpawn)。" },
      { type: "tf", q: "多人測試時，伺服器視窗的 Output 會顯示 Script 的錯誤，玩家視窗的 Output 會顯示 LocalScript 的錯誤。", a: true, e: "要看對視窗才找得到錯誤。" }
    ],
    paper: { title: "我的派對遊戲狀態圖", prompt: "挑一個你喜歡的多人遊戲或下課遊戲，畫出它的狀態圖（方框＋箭頭）：有哪些狀態？什麼時候換到下一個？每個狀態多久？" },
    sims: ["state"],
    vocab: [
      { t: "遊戲迴圈", d: "大廳→倒數→比賽→結算，一輪接一輪" },
      { t: "遊戲狀態", d: "遊戲現在在哪個階段" },
      { t: "StringValue", d: "存一段文字的盒子" },
      { t: "Changed 事件", d: "值改變時發出的通知" },
      { t: "用戶端與伺服器", d: "Studio 在一台電腦模擬多位玩家的測試方式" }
    ],
    teacher: {
      key: ["用下課遊戲拆解「狀態」，再看狀態機模擬器", "務必帶全班做一次「用戶端與伺服器」多人測試（教室電腦建議 2 位玩家）", "下週小組專案以本週遊戲迴圈為基礎；請學生在下週前確認能否使用 Team Create"],
      pitfalls: [
        { p: "多人測試開很久沒反應", f: "關閉其他程式、玩家數改 2" },
        { p: "畫面沒有狀態文字", f: "LocalScript 要放在 TextLabel 裡；Status 名稱一致" },
        { p: "傳送到地底", f: "ArenaSpawn 上方要空曠，偏移 +4" },
        { p: "倒數一下就結束", f: "for 迴圈裡要有 task.wait(1)" }
      ],
      prep: ["教師機先測試「用戶端與伺服器」可正常開啟", "一二三木頭人規則卡", "提醒家長同意書中 Team Create 年齡檢查事項（W18 前）"]
    },
    next: "下週是第三階段總專案：小組合作打造多人派對生存競技場！"
  });

  /* ---------------- W18 ---------------- */
  W.push({
    w: 18, stage: 3, icon: "🏟️", color: "#3D5A80", project: true,
    title: "階段總專案：多人派對生存競技場",
    zone: "競技場", life: "班際競賽",
    hook: "班際競賽要靠全班合作！今天 3～4 人一組，每個人負責一部分：有人蓋場地、有人做機關、有人寫程式、有人設計介面和音效，最後合體成一款大家都能玩的派對生存遊戲。",
    product: "小組合作的多人派對生存競技場",
    goals: [
      "會分工並遵守命名與分區規則",
      "會用 Team Create 協作，或匯出模型再合併",
      "整合遊戲迴圈、危險機關、計分與狀態顯示",
      "會用多人測試檢查整體玩法"
    ],
    lesson1: [
      { t: "0–10", d: "小組企劃單：遊戲名稱、玩法、勝負條件、分工表、各自的顏色區與命名前綴" },
      { t: "10–38", d: "各自建造負責的部分（Team Create 或各自的檔案）" },
      { t: "38–40", d: "存檔（模型合併組：先匯出 .rbxm）" }
    ],
    lesson2: [
      { t: "0–15", d: "合併成一份作品（Team Create 組繼續完成）" },
      { t: "15–30", d: "用戶端與伺服器多人測試＋修正" },
      { t: "30–40", d: "組內互評＋組長存檔交件" }
    ],
    steps: [
      { title: "分組與分工", body: "3～4 人一組，角色：<b>場景建築師</b>（大廳、場地）、<b>機關工程師</b>（危險機關）、<b>程式設計師</b>（遊戲迴圈、計分）、<b>介面與音效設計師</b>（狀態顯示、音樂）。每個人都要負責至少一段程式。", tip: "把分工寫在企劃單上，誰做什麼一目了然。" },
      { title: "約定規則", body: "每人一個顏色區域（紅、藍、綠、黃）只在自己的區域建造；每人一個命名前綴（例如 <code>R_</code>）；<b>計分板只能由一個人寫</b>；共用的 Status、RemoteEvent 名稱寫在分工表上。", tip: "這些約定能避免合併時打架！" },
      { title: "選擇合作方式", body: "全組都已完成 Roblox 年齡檢查 → 用 <b>Team Create</b> 同時編輯（組長「存到 Roblox」→ 按「協作（Collaborate）」→ 加入組員為「編輯」）。否則 → 用<b>模型匯出合併</b>（下一步）。兩種方式評分一樣。", tip: "詳細步驟在教師頁和課程規劃「教師操作指南」。" },
      { title: "匯出自己的作品", body: "（模型合併組）建好後，全選自己的東西 → <kbd>Ctrl</kbd>+<kbd>G</kbd> → 改名例如 <code>R_小明的陷阱區</code> → 在 Explorer 按右鍵 → <b>另存為檔案（Save to File）</b> → 存成 .rbxm 到伺服器的組別資料夾。", tip: "ServerScriptService 裡的程式放進一個資料夾一起匯出。" },
      { title: "組長合併", body: "組長開啟組別基底檔 → 對 Workspace 按右鍵 → <b>從檔案插入（Insert from File）</b> → 一個一個插入組員的 .rbxm → 程式資料夾拖到 ServerScriptService，介面拖到 StarterGui。", tip: "每插入一個就按播放測一次，問題比較好找。" },
      { title: "檢查衝突", body: "合併後檢查：計分板只有一支程式、Status 只有一個、程式裡找的名字和實際名稱一樣（包含前綴）。", tip: "Output 有紅字，先看是哪一支程式。" },
      { title: "多人測試", body: "用「用戶端與伺服器」開 2 位玩家，從頭玩一輪：倒數、傳送、機關、計分、結算都正常嗎？", tip: "組員分別操作 Player1、Player2。" },
      { title: "互評與交件", body: "每人填組內互評（我負責了什麼、誰幫了我）→ 組長 Ctrl+S 存到 Roblox → 另存 <code>第N組_合併版.rbxl</code> 到伺服器組別資料夾。", tip: "" }
    ],
    codes: [],
    tasks: {
      green: { title: "達成必備條件", goal: "大廳、比賽場地、回合迴圈、至少 1 種危險機關、計分板、狀態顯示。", hints: ["以 W17 遊戲迴圈為基礎", "危險機關可用碎玻璃、砲台、旋轉掃把、岩漿"], check: ["有大廳與場地", "回合會自動進行", "有危險機關", "有計分板", "畫面有狀態顯示", "2 人測試成功"] },
      yellow: { title: "商店或道具", goal: "加入商店（W12）或場上可撿的道具（例如加速鞋、護盾）。", hints: ["商店用 W12 的 RemoteEvent 範本", "道具可用 W8 金幣的寫法改成加速"], check: ["道具或商店可以使用", "效果正確"] },
      red: { title: "隨機比賽模式", goal: "每一輪隨機選一種比賽模式（例如地板消失、躲砲彈、搶金幣）。", hints: ["local modes = {\"地板消失\", \"躲砲彈\"}", "local mode = modes[math.random(1, #modes)]，再用 if 決定開啟哪些機關"], check: ["每輪模式可能不同", "狀態顯示目前模式"] }
    },
    bug: {
      intro: "合併後，計分板上每個人都有兩個 Coins 欄位。是哪個合併問題造成的？",
      code: "ServerScriptService\n  └ R_小明_伺服器程式\n      └ Leaderboard（建立 leaderstats）\n  └ B_小華_伺服器程式\n      └ Leaderboard（建立 leaderstats）\n  └ GameLoop",
      line: 5, lang: "text",
      explain: "兩個人都寫了建立計分板的程式，合併後每位玩家被建立了兩次。依分工表，只保留一支 Leaderboard。"
    },
    exit: [
      { q: "合併前最重要的約定是？", o: ["大家用一樣的顏色", "分區、命名前綴、計分板只由一人寫", "不寫程式", "越多零件越好"], a: 1, e: "事先約定，合併時才不會衝突。" },
      { q: "組員還沒完成年齡檢查，可以怎麼合作？", o: ["不能合作", "各自建造後匯出 .rbxm，由組長合併", "用別人的帳號", "全部給組長做"], a: 1, e: "模型匯出合併不需要年齡檢查。" },
      { q: "合併後要用什麼方式測試多人玩法？", o: ["只按播放", "用戶端與伺服器（2 位玩家）", "發布到網路", "不用測試"], a: 1, e: "Studio 內建多人測試最方便。" }
    ],
    practice: [
      { type: "match", q: "把小組角色和工作配對", pairs: [["場景建築師", "大廳與場地"], ["機關工程師", "危險機關"], ["程式設計師", "遊戲迴圈與計分"], ["介面與音效設計師", "狀態顯示與音樂"]] },
      { type: "order", q: "把模型合併的步驟排好", lines: ["組員把自己的東西群組並加上前綴", "組員另存為檔案（.rbxm）到組別資料夾", "組長開啟基底檔", "組長從檔案插入每個 .rbxm", "把程式和介面拖到正確位置", "多人測試並修正"] },
      { type: "tf", q: "為了保險，每個人都寫一支建立計分板的程式比較好。", a: false, e: "計分板只能建立一次，兩支會重複。" },
      { type: "mc", q: "組內互評最主要的目的是？", o: ["找人罵", "看見每個人的貢獻，也學會感謝", "決定誰當組長", "比較誰畫得好"], a: 1, e: "合作的成果屬於每一位成員。" },
      { type: "tf", q: "只匯入自己組員交的 .rbxm，來路不明的模型檔不要開。", a: true, e: "模型檔可能藏有程式，要注意安全。" }
    ],
    paper: { title: "小組企劃單與分工表", prompt: "遊戲名稱／玩法一句話／勝負條件／分工表（姓名、角色、顏色區、命名前綴、負責的程式）／共用名稱表（Status、RemoteEvent……）。" },
    sims: [],
    vocab: [
      { t: "Team Create", d: "多人同時編輯同一個作品（需年齡檢查）" },
      { t: ".rbxm", d: "Roblox 模型檔，可以匯出再匯入" },
      { t: "命名前綴", d: "名稱前面加上代號，避免撞名" },
      { t: "合併衝突", d: "兩人的東西放在一起時互相干擾" }
    ],
    rubric: true,
    teacher: {
      key: ["分組時兼顧能力差異，每組至少一位程式較強的學生", "第 1 節前 10 分鐘一定要完成分工表與共用名稱表", "Team Create 與模型合併兩種方式可混用，評分標準相同；詳細步驟見課程規劃文件第十三節"],
      pitfalls: [
        { p: "Team Create 跳出年齡檢查提示", f: "該組改用模型匯出合併" },
        { p: "匯入後東西不在原位", f: "用移動工具搬到該顏色區" },
        { p: "計分板重複", f: "只保留一支 Leaderboard" },
        { p: "程式找不到物件", f: "名稱要包含前綴，與匯入後實際名稱一致" }
      ],
      prep: ["分組名單", "伺服器建立各組資料夾與基底檔", "列印企劃單、分工表、組內互評表", "評分規準投影片"]
    },
    next: "第四階段開始！下週讓你的遊戲在手機和平板上也好玩，並用除錯清單把 Bug 一網打盡。"
  });

  /* ---------------- W19 ---------------- */
  W.push({
    w: 19, stage: 4, icon: "📱", color: "#3D9A8B",
    title: "跨裝置優化與除錯",
    zone: "全島", life: "用手機、平板玩遊戲",
    hook: "很多人用手機和平板玩 Roblox！你的遊戲在小螢幕上按鈕會不會跑出畫面？今天從三個階段作品中挑一件（或整座冒險島），變身成「品管工程師」，讓它在每種裝置都好玩、沒有 Bug。",
    product: "優化後的作品（跨裝置介面＋除錯紀錄）",
    goals: [
      "會用裝置模擬器檢查手機、平板畫面",
      "會用 Scale、UIAspectRatioConstraint、TextScaled 修正介面",
      "會用除錯清單和 print 找出並修好 Bug",
      "知道哪些設計會讓遊戲變慢"
    ],
    lesson1: [
      { t: "0–5", d: "比一比：同一個介面在手機和電腦上長得一樣嗎？" },
      { t: "5–15", d: "模擬器：Scale 與 Offset 螢幕對照；示範裝置模擬器" },
      { t: "15–35", d: "跟做：檢查並修正自己的介面" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "除錯清單 7 步驟複習" },
      { t: "5–15", d: "示範 print 追蹤與效能檢查" },
      { t: "15–35", d: "三級任務：手機不跑版 → 修 3 個問題 → 手機衝刺按鈕" },
      { t: "35–40", d: "同學互測＋出口卡＋存檔" }
    ],
    steps: [
      { title: "選作品", body: "從天空之城（W7）、密室逃脫（W13）、競技場（W18）中挑一件，或把整座冒險島當作品。另存一份新檔 <code>W19_座號_姓名.rbxl</code> 再開始改。", tip: "改之前先備份，改壞了還能回來。" },
      { title: "開裝置模擬器", body: "「測試（Test）」分頁 → <b>裝置（Device）</b> → 選一款手機（例如 iPhone）或平板，畫面會變成那個裝置的大小。按播放看介面。", tip: "也可以切換直向、橫向。" },
      { title: "修正跑版的介面", body: "找出跑出畫面或疊在一起的按鈕：Size、Position 改用 <b>Scale</b>（例如 <code>{0.15,0}</code>），不要用 Offset 的大數字。", tip: "先玩模擬器的「Scale 與 Offset」看差別。" },
      { title: "固定形狀與文字", body: "在按鈕裡 ＋ <b>UIAspectRatioConstraint</b>，按鈕在不同螢幕都維持一樣的長寬比；勾 <b>TextScaled</b>，文字會自動縮放填滿。", tip: "手機上按鈕至少要大到手指按得到。" },
      { title: "照除錯清單檢查", body: "打開秘笈庫的<b>除錯清單</b>，逐項檢查：Output 紅字、名稱大小寫、end 數量、Script 位置、Anchored、迴圈的 task.wait。", tip: "把找到的問題寫在除錯紀錄單上。" },
      { title: "用 print 追蹤", body: "某個功能沒反應？在程式每一步加 print（參考程式碼卡），看 Output 停在哪一步，問題就在那附近。", tip: "修好後記得把多餘的 print 刪掉。" },
      { title: "效能檢查", body: "遊戲變慢常見原因：零件太多（裝飾可以少一點）、沒錨定的零件太多一直在算物理、迴圈等待太短、砲彈沒有用 Debris 清除。", tip: "不需要動的零件都勾 Anchored。" },
      { title: "同學互測", body: "請同學在裝置模擬器下玩你的遊戲，記錄問題 → 修正 → 存檔。", tip: "" }
    ],
    codes: [
      {
        title: "用 print 追蹤問題", where: "示範：在金幣程式加上追蹤用的 print",
        code: "local coin = script.Parent\nprint(\"1. 金幣程式開始了\")\n\ncoin.Touched:Connect(function(hit)\n    print(\"2. 被碰到了：\", hit.Name)\n    local player = game.Players:GetPlayerFromCharacter(hit.Parent)\n    print(\"3. 找到的玩家：\", player)\n    if player then\n        player.leaderstats.Coins.Value += 1\n        print(\"4. 加分完成\")\n    end\nend)",
        notes: { 2: "看到這行，代表程式有被執行", 5: "看到這行，代表 Touched 有觸發；也會印出碰到什麼", 7: "如果印出 nil，代表碰到的不是玩家", 10: "沒看到這行？問題就在第 8–9 行" }
      },
      {
        title: "手機衝刺按鈕（🔴 挑戰用）", where: "StarterPlayer → StarterPlayerScripts 裡的 LocalScript",
        code: "local CAS = game:GetService(\"ContextActionService\")\nlocal player = game.Players.LocalPlayer\n\nlocal function sprint(actionName, state)\n    local character = player.Character\n    local humanoid = character and character:FindFirstChild(\"Humanoid\")\n    if not humanoid then return end\n    if state == Enum.UserInputState.Begin then\n        humanoid.WalkSpeed = 32\n    elseif state == Enum.UserInputState.End then\n        humanoid.WalkSpeed = 16\n    end\nend\n\nCAS:BindAction(\"Sprint\", sprint, true, Enum.KeyCode.LeftShift)\nCAS:SetTitle(\"Sprint\", \"衝刺\")",
        notes: { 1: "ContextActionService：同時支援鍵盤和手機按鈕的服務", 2: "LocalPlayer＝正在玩的這位玩家自己", 4: "衝刺函式：按下和放開時都會被呼叫", 8: "按下時……", 9: "……跑得快", 10: "放開時……", 11: "……恢復正常速度", 15: "綁定動作：鍵盤按 Left Shift；第三個參數 true＝在手機上自動產生按鈕", 16: "手機按鈕上顯示「衝刺」" }
      }
    ],
    tasks: {
      green: { title: "手機不跑版", goal: "在手機模擬器下，所有介面都在畫面內、不重疊、按得到。", hints: ["Size、Position 改用 Scale", "按鈕加 UIAspectRatioConstraint"], check: ["手機直向、橫向都正常", "文字看得清楚"] },
      yellow: { title: "修好 3 個問題", goal: "照除錯清單找出並修好至少 3 個問題，寫在除錯紀錄單。", hints: ["Output 紅字是最好的線索", "用 print 追蹤沒反應的功能"], check: ["除錯紀錄單有 3 筆", "Output 沒有紅字"] },
      red: { title: "手機衝刺按鈕", goal: "加入電腦按 Shift、手機按螢幕按鈕都能衝刺的功能。", hints: ["參考「手機衝刺按鈕」程式碼卡", "LocalScript 放在 StarterPlayerScripts"], check: ["電腦按 Shift 會衝刺", "手機模擬時出現衝刺按鈕"] }
    },
    bug: {
      intro: "小 Bug 的開始按鈕在電腦上很正常，在手機上卻跑到畫面外面了。哪一個設定造成的？",
      code: "StartButton\n  Size = {0, 400}, {0, 120}\n  Position = {0, 900}, {0, 500}\n  TextScaled = true",
      line: 3, lang: "text",
      explain: "Position 用 Offset 900 像素，手機螢幕寬度不到 900 就會跑出去。改用 Scale，例如 {0.4, 0}, {0.6, 0}。Size 也建議改用 Scale。"
    },
    exit: [
      { q: "想讓介面在不同螢幕都在同樣比例的位置，要用？", o: ["Offset", "Scale", "Anchored", "Transparency"], a: 1, e: "Scale 是螢幕的幾成。" },
      { q: "某功能沒反應，Output 也沒紅字，最好的方法是？", o: ["重灌 Studio", "加 print 追蹤程式跑到哪", "刪掉重寫", "放棄"], a: 1, e: "print 能看出程式停在哪一步。" },
      { q: "下面哪個「不會」讓遊戲變慢？", o: ["零件太多", "很多沒錨定的零件", "迴圈有適當的 task.wait", "砲彈從不清除"], a: 2, e: "有適當等待的迴圈是好的寫法。" }
    ],
    practice: [
      { type: "mc", q: "UIAspectRatioConstraint 的作用是？", o: ["讓按鈕變透明", "固定介面的長寬比例", "讓文字變大", "播放音樂"], a: 1, e: "不同螢幕都維持一樣形狀。" },
      { type: "predict", q: "Output 只印出「1. 金幣程式開始了」，碰到金幣後什麼都沒印，問題最可能在？", o: ["Touched 沒有觸發（金幣不能被碰觸或名稱錯）", "加分那一行", "leaderstats", "print 壞了"], a: 0, e: "第 2 個 print 沒出現，代表 Touched 沒觸發。" },
      { type: "order", q: "把除錯清單的前四步排好", lines: ["看 Output 有沒有紅字", "檢查名字大小寫", "數一數 end 夠不夠", "確認 Script 放對地方"] },
      { type: "tf", q: "ContextActionService 的 BindAction 第三個參數設成 true，手機上會自動出現按鈕。", a: true, e: "這樣手機玩家也能使用。" },
      { type: "match", q: "把問題和解法配對", pairs: [["手機上按鈕跑出畫面", "改用 Scale"], ["Studio 卡住", "迴圈加 task.wait"], ["砲彈越來越多", "用 Debris 清除"], ["建築倒塌", "勾 Anchored"]] }
    ],
    paper: { title: "除錯紀錄單", prompt: "記錄你找到的每個問題：在哪裡、發生什麼事、原因是什麼、怎麼修好的、修好了沒。至少 3 筆。" },
    sims: ["scaleui", "loop"],
    vocab: [
      { t: "裝置模擬器", d: "在電腦上模擬手機、平板的螢幕" },
      { t: "UIAspectRatioConstraint", d: "固定介面長寬比例的元件" },
      { t: "TextScaled", d: "文字自動縮放填滿" },
      { t: "ContextActionService", d: "同時支援鍵盤與手機按鈕的服務" },
      { t: "效能", d: "遊戲跑得順不順" }
    ],
    teacher: {
      key: ["本週是「品管週」：讓學生體會修改與優化也是創作的一部分", "除錯紀錄單作為本週任務的主要依據", "介面若是學生從未做過，至少完成 W20 會用到的開始畫面"],
      pitfalls: [
        { p: "找不到裝置模擬器", f: "測試分頁的「裝置」；Studio 版本不同位置可能略異" },
        { p: "改了 Scale 還是怪", f: "Offset 要歸零，並檢查 AnchorPoint" },
        { p: "衝刺按鈕沒出現", f: "LocalScript 要放在 StarterPlayerScripts；只在手機模擬時才出現" },
        { p: "print 太多看不完", f: "加上編號，修好後刪除" }
      ],
      prep: ["一個故意跑版的示範介面", "除錯紀錄單", "除錯清單海報"]
    },
    next: "下週替你的遊戲做包裝：取名、寫說明、做開始畫面，並舉辦班級試玩測試會！"
  });

  /* ---------------- W20 ---------------- */
  W.push({
    w: 20, stage: 4, icon: "📦", color: "#6A994E",
    title: "遊戲包裝與試玩測試",
    zone: "全島", life: "幫 App 寫商店介紹",
    hook: "下載 App 前，大家都會先看名稱、圖片和介紹。今天替你的遊戲做「包裝」：取一個好名字、寫一段吸引人的說明、做一個開始畫面，再舉辦班級試玩測試會，聽聽玩家怎麼說！",
    product: "有標題畫面與操作說明、依回饋修正的完整版作品",
    goals: [
      "會為遊戲取名並寫出清楚的說明",
      "會做有「開始」按鈕的標題畫面",
      "會用試玩測試表收集回饋",
      "會依回饋做出至少 2 項修正"
    ],
    lesson1: [
      { t: "0–5", d: "比一比：哪個 App 介紹讓你最想下載？為什麼？" },
      { t: "5–15", d: "示範標題畫面與操作說明" },
      { t: "15–35", d: "跟做：取名、寫說明、做標題畫面、截圖設計封面" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–20", d: "班級試玩測試會：輪流到同學電腦試玩，填試玩測試表" },
      { t: "20–35", d: "依回饋修正" },
      { t: "35–40", d: "存成最終版交件＋出口卡" }
    ],
    steps: [
      { title: "取遊戲名稱", body: "好名字要<b>短、好記、說得出玩法</b>，例如「雲端大逃亡」比「我的遊戲 3」好太多。寫下 3 個候選，問同學最喜歡哪一個。", tip: "名稱和說明都不要放真實姓名、學校。" },
      { title: "寫一句話介紹", body: "格式：「在＿＿＿裡，你要＿＿＿，才能＿＿＿！」例如「在漂浮的天空之城裡，你要穿越 8 道機關，才能拿到勇者之旗！」", tip: "再補上 3 行操作說明：怎麼移動、怎麼互動、怎麼獲勝。" },
      { title: "做標題畫面", body: "StarterGui ＋ ScreenGui（改名 TitleGui）→ ＋ Frame（Size <code>{1,0},{1,0}</code> 蓋滿整個畫面）→ Frame 裡放遊戲名稱 TextLabel、介紹 TextLabel、<b>開始</b> TextButton。", tip: "全部用 Scale，手機也不會跑版（W19 學過）。" },
      { title: "開始按鈕程式", body: "在開始按鈕裡 ＋ <b>LocalScript</b>，打入「開始畫面」程式碼。播放：先看到標題畫面，按「開始」才進入遊戲。", tip: "要加操作說明頁，可以再做一個 Frame，按「說明」按鈕切換。" },
      { title: "設計遊戲封面", body: "在遊戲裡找一個最好看的角度，按 Studio 的截圖或用鍵盤 <kbd>PrtSc</kbd> 截圖，再用小畫家加上遊戲名稱，存成封面圖。", tip: "封面要讓人一眼看出遊戲在玩什麼。" },
      { title: "試玩測試會", body: "同學輪流到你的電腦試玩（只按播放、不改 Studio），每件作品至少 3 位同學填「試玩測試表」：好玩程度、難度、遇到的 Bug、最喜歡的地方。", tip: "作者在旁邊安靜觀察，不要一直提示，才看得到真正的問題。" },
      { title: "依回饋修正", body: "從試玩測試表中挑出至少 2 項修正：太難的關卡、看不懂的說明、Bug……逐一修好。", tip: "如果很多人卡在同一個地方，那裡一定要改。" },
      { title: "最終版交件", body: "Ctrl+S 存到 Roblox；另存 <code>W20_座號_姓名_最終版.rbxl</code> 到伺服器。作品維持「個人使用」，不公開給陌生玩家。", tip: "下週發表會就用這個版本！" }
    ],
    codes: [
      {
        title: "開始畫面", where: "放在開始按鈕（StartButton）裡的 LocalScript",
        code: "local button = script.Parent\nlocal titleFrame = button.Parent\n\nbutton.MouseButton1Click:Connect(function()\n    titleFrame.Visible = false\nend)",
        notes: { 1: "button＝開始按鈕", 2: "按鈕的爸爸＝整個標題畫面 Frame", 4: "按下開始時……", 5: "……把標題畫面藏起來，玩家就能開始玩了" }
      }
    ],
    tasks: {
      green: { title: "標題畫面＋操作說明", goal: "遊戲有名稱、一句話介紹、3 行操作說明，以及按了才開始的標題畫面。", hints: ["Frame 的 Size 設 {1,0},{1,0} 蓋滿畫面", "開始按鈕用 LocalScript"], check: ["有標題畫面", "按開始後能玩", "有操作說明"] },
      yellow: { title: "依回饋修正 2 項", goal: "收集至少 3 份試玩測試表，依回饋修正 2 項以上。", hints: ["優先修很多人都提到的問題", "在測試表上註記「已修正」"], check: ["有 3 份測試表", "完成 2 項修正"] },
      red: { title: "新手教學關", goal: "做一個新手教學關：用 NPC 或提示文字一步一步教玩家怎麼玩。", hints: ["用 W9 的 NPC 對話框", "用觸發區塊在玩家走到時顯示提示"], check: ["新玩家不看說明也能學會操作"] }
    },
    bug: {
      intro: "小 Bug 的開始按鈕按了沒反應。他的設定哪一項錯了？",
      code: "TitleGui（ScreenGui）放在 StarterGui\nTitleFrame（Frame）Size = {1,0},{1,0}\nStartButton 裡放的是 Script\n程式：titleFrame.Visible = false",
      line: 3, lang: "text",
      explain: "介面按鈕的程式要用 LocalScript，用一般 Script 不會正常處理點擊（W12 學過）。"
    },
    exit: [
      { q: "哪一個遊戲名稱最好？", o: ["我的遊戲 3", "雲端大逃亡", "aaaa", "王小明的遊戲"], a: 1, e: "短、好記、說得出玩法，而且不放真實姓名。" },
      { q: "同學試玩時，作者應該？", o: ["一直告訴他怎麼玩", "安靜觀察並記錄他卡在哪裡", "幫他玩", "離開座位"], a: 1, e: "觀察才看得到玩家真正的問題。" },
      { q: "標題畫面的 Frame 要蓋滿整個畫面，Size 要設？", o: ["{0,100},{0,100}", "{1,0},{1,0}", "{0.5,0},{0.5,0}", "{0,0},{0,0}"], a: 1, e: "Scale 1＝螢幕的 100%。" }
    ],
    practice: [
      { type: "mc", q: "一句話介紹「在＿裡，你要＿，才能＿！」主要是說明？", o: ["遊戲的場景、玩法和目標", "作者是誰", "用了幾個零件", "程式有幾行"], a: 0, e: "讓玩家一看就懂要做什麼。" },
      { type: "tf", q: "遊戲說明裡可以寫上自己的真實姓名和學校。", a: false, e: "保護個人資料，不寫真實姓名、學校。" },
      { type: "order", q: "把試玩測試會的流程排好", lines: ["同學到作者電腦前試玩", "作者安靜觀察", "試玩者填寫測試表", "作者整理回饋", "依回饋修正作品"] },
      { type: "predict", q: "按下開始按鈕後執行 titleFrame.Visible = false，畫面會？", o: ["標題畫面消失，看到遊戲", "整個遊戲關閉", "沒變化", "標題畫面變大"], a: 0, e: "Visible＝false 就是藏起來。" },
      { type: "match", q: "把回饋和修正方式配對", pairs: [["第 5 關太難", "拉近跳板距離"], ["不知道要做什麼", "加操作說明或新手教學"], ["按鈕在手機上按不到", "改用 Scale 並加大按鈕"]] }
    ],
    paper: { title: "遊戲商店介紹頁", prompt: "像 App 商店一樣設計你的遊戲介紹頁：遊戲名稱、封面草圖、一句話介紹、3 行操作說明、3 個特色。" },
    sims: [],
    vocab: [
      { t: "標題畫面", d: "遊戲開始前的第一個畫面" },
      { t: "試玩測試", d: "請別人玩你的遊戲，找出問題" },
      { t: "回饋", d: "玩家給你的意見與建議" },
      { t: "最終版", d: "修正完成、準備發表的版本" }
    ],
    teacher: {
      key: ["結合國語文：一句話介紹與操作說明的寫作", "試玩測試會強調「只按播放、不改 Studio」", "作品維持個人使用，不公開給陌生玩家"],
      pitfalls: [
        { p: "標題畫面沒出現", f: "TitleGui 要放在 StarterGui；Frame 的 Visible 要勾" },
        { p: "按開始後畫面還是被擋住", f: "其他 Frame 也要一起藏起來，或全部放在 TitleFrame 裡" },
        { p: "試玩時間不夠", f: "每人試玩限時 3 分鐘，用計時器" }
      ],
      prep: ["列印試玩測試表", "App 商店介紹頁範例", "計時器"]
    },
    next: "下週是最後一週：創客發表會！準備好介紹你最得意的作品吧！"
  });

  /* ---------------- W21 ---------------- */
  W.push({
    w: 21, stage: 4, icon: "🏆", color: "#E9B949",
    title: "創客發表會與作品互評",
    zone: "全島", life: "學校成果發表會",
    hook: "21 週前，你放下了第一塊積木；現在，你做出了一整座冒險島！今天是創客發表會：上台介紹你的作品，試玩同學的遊戲，給彼此最真誠的回饋，也回頭看看自己學會了多少。",
    product: "作品發表、互評與學習歷程回顧",
    goals: [
      "能在 2 分鐘內清楚介紹自己的作品",
      "能說明自己最得意的一段程式和修好的最難 Bug",
      "能用具體的句子給同學回饋",
      "能回顧 21 週的學習並訂下新目標"
    ],
    lesson1: [
      { t: "0–5", d: "發表會規則與回饋句型說明" },
      { t: "5–38", d: "發表會：每人（或每組）2 分鐘，投影示範＋介紹" },
      { t: "38–40", d: "整理心得" }
    ],
    lesson2: [
      { t: "0–20", d: "試玩攤位：輪流試玩同學作品，填互評表" },
      { t: "20–30", d: "班級獎項頒發" },
      { t: "30–40", d: "學習歷程回顧：「我的 21 週」與下一個挑戰" }
    ],
    steps: [
      { title: "準備 2 分鐘發表", body: "用這個順序：①遊戲名稱與一句話介紹 → ②示範玩一段 → ③<b>我最得意的一段程式</b> → ④<b>我修好的最難 Bug</b> → ⑤如果有更多時間，我還想加什麼。", tip: "先在座位上計時練習一次。" },
      { title: "準備示範畫面", body: "發表前開好作品，停在最精彩的地方。程式要介紹的那一段，先在 Studio 打開。", tip: "老師的電腦投影時，從伺服器開你的最終版檔案。" },
      { title: "上台發表", body: "面向同學、聲音清楚。示範時邊玩邊說明，不要只顧著玩。", tip: "緊張很正常，照著五個步驟說就不會忘詞。" },
      { title: "當個好觀眾", body: "聽同學發表時，在互評表記下：⭐ 我最喜歡的地方、💡 我學到的技巧、🌠 一個建議。", tip: "回饋句型：「我喜歡……因為……」「如果……會更好」。" },
      { title: "試玩攤位", body: "作品在各自的電腦上開著，大家輪流到不同攤位試玩（只按播放、不改 Studio），至少試玩 3 件作品並填互評。", tip: "每件作品試玩 3 分鐘。" },
      { title: "班級獎項", body: "依互評結果頒發：最有創意、最好玩、最佳美術、最強 Bug 獵人、最佳合作。", tip: "每個人都有值得被看見的地方！" },
      { title: "我的 21 週", body: "到課程網站首頁看看你的徽章牆，再填寫學習歷程：最難忘的一週、最大的進步、還想學什麼。", tip: "" },
      { title: "繼續創作", body: "作品都存在你的 Roblox 雲端，在家也能繼續做。記得遵守網路安全守則，作品保持個人使用。", tip: "下一個挑戰：做一款全新的遊戲，從企劃單開始！" }
    ],
    codes: [],
    tasks: {
      green: { title: "完成 2 分鐘發表", goal: "依五個步驟完成作品發表。", hints: ["先在座位上計時練習", "準備好最得意的程式畫面"], check: ["有介紹名稱與玩法", "有示範", "有說明一段程式或一個 Bug"] },
      yellow: { title: "具體的互評", goal: "試玩至少 3 件作品，每件都寫出具體的優點和建議。", hints: ["用回饋句型", "寫出是哪一關、哪個功能"], check: ["3 份互評", "每份都有具體優點和建議"] },
      red: { title: "下一款遊戲企劃", goal: "寫一份全新遊戲的企劃單，說明會用到哪些 21 週學過的技能。", hints: ["參考 W7、W13 的企劃單格式", "列出要用到的週次技能"], check: ["有名稱、玩法、勝負條件", "列出至少 5 項會用到的技能"] }
    },
    bug: {
      intro: "下面是小 Bug 寫的四句回饋，哪一句最沒有幫助？",
      code: "1. 我喜歡第 3 關的旋轉掃把，因為時機很難抓很刺激\n2. 如果終點旗子更大一點，會更容易找到\n3. 爛遊戲\n4. 商店的加速鞋讓我可以抄近路，設計得很聰明",
      line: 3, lang: "text",
      explain: "「爛遊戲」沒有說出原因，也沒有建議，只會讓人難過。好的回饋要具體，並說出怎麼改。"
    },
    exit: [
      { q: "發表時最需要說明的是？", o: ["用了幾個零件", "最得意的程式和修好的最難 Bug", "花了幾個小時", "誰最會玩"], a: 1, e: "說出你的思考和解決問題的過程。" },
      { q: "哪一句是好的回饋？", o: ["還好", "我喜歡你的密室謎題，因為線索藏得很巧妙", "看不懂", "不好玩"], a: 1, e: "具體說出喜歡什麼、為什麼。" },
      { q: "課程結束後，想在家繼續做作品要怎麼做？", o: ["沒辦法", "登入 Studio 打開存在 Roblox 雲端的作品", "重做一次", "用別人的帳號"], a: 1, e: "作品都存在自己的 Roblox 雲端。" }
    ],
    practice: [
      { type: "match", q: "把技能和學會的週次配對", pairs: [["Touched 事件", "W5"], ["while 迴圈", "W6"], ["計分板 leaderstats", "W8"], ["RemoteEvent", "W12"], ["遊戲迴圈", "W17"]] },
      { type: "mc", q: "下面哪一個「不是」好的網路安全習慣？", o: ["不告訴別人密碼", "不點陌生連結", "在遊戲裡公開自己的學校", "遇到怪訊息告訴大人"], a: 2, e: "學校、住址都是個人資料，不能公開。" },
      { type: "order", q: "把發表的五個步驟排好", lines: ["遊戲名稱與一句話介紹", "示範玩一段", "我最得意的一段程式", "我修好的最難 Bug", "我還想加什麼"] },
      { type: "predict", q: "下面程式會印出什麼？\nlocal n = 0\nfor i = 1, 3 do\n  n = n + i\nend\nprint(n)", o: ["3", "6", "1", "0"], a: 1, e: "0+1+2+3＝6。綜合了變數與 for 迴圈！" },
      { type: "tf", q: "給同學回饋時，只要說「很好玩」就夠了。", a: false, e: "要說出具體喜歡什麼、為什麼，再給一個建議。" }
    ],
    paper: { title: "我的 21 週學習歷程", prompt: "最難忘的一週是＿＿，因為＿＿。我最大的進步是＿＿。我最得意的作品是＿＿。下一個想挑戰的遊戲是＿＿，會用到＿＿等技能。" },
    sims: [],
    vocab: [
      { t: "發表", d: "向別人介紹自己的作品與想法" },
      { t: "互評", d: "同學之間互相給回饋" },
      { t: "學習歷程", d: "回顧自己學會了什麼、怎麼進步的" }
    ],
    rubric: false,
    teacher: {
      key: ["發表評量依「發表與互評 10%」：發表內容＋給同學回饋的品質", "營造正向氣氛：先說優點再給建議", "獎項設計讓不同特長的學生都有被肯定的機會"],
      pitfalls: [
        { p: "發表超時", f: "使用計時器，1 分 45 秒時提醒" },
        { p: "作品開不起來", f: "發表前一節確認每人最終版都在伺服器" },
        { p: "回饋流於形式", f: "示範好與不好的回饋，提供句型卡" }
      ],
      prep: ["發表順序表與計時器", "互評表、回饋句型卡", "獎狀", "學習歷程單"]
    },
    next: "恭喜完成 21 週的冒險！繼續創作，下一座島等你去打造！"
  });
})(typeof window !== "undefined" ? window : globalThis);
