/* W1 歡迎來到 Roblox 創客樂園（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const OB = EX(["Camera", "Terrain", "SpawnLocation", { n: "（範本的關卡零件）" }]);
  (root.WEEKS = root.WEEKS || []).push({
    w: 1, sem: 1, unit: "A 認識 Studio", icon: "⚓", color: "#2E9CCA",
    title: "歡迎來到 Roblox 創客樂園",
    zone: "出發碼頭", life: "搭渡輪去離島",
    story: "我們要搭渡輪去一座無人島，整個學年把它打造成屬於全班的「冒險島」！出發前，先認識造島工具 Roblox Studio，也要學會保護自己的帳號，當一個安全又有禮貌的數位公民。今天先去玩一個別人做好的闖關遊戲，看看遊戲設計師是怎麼安排關卡的。",
    product: "學習護照（記錄 3 個關卡設計）＋自己的 Obby 練習檔",
    goals: [
      "說出 Roblox Studio 是用來「做」遊戲的工具，Roblox 是用來「玩」遊戲的地方",
      "記住帳號安全三守則：不用真實姓名、密碼只給家長知道、不和網友見面",
      "能登入 Roblox Studio，從「範本」打開 Classic Obby",
      "會用左上角的播放鍵和停止鍵試玩，並說出 3 個關卡設計",
      "會用「儲存至 Roblox 為」替作品取名存檔"
    ],
    lesson1: [
      { t: "0–8", d: "故事：搭渡輪去離島；Roblox 與 Roblox Studio 有什麼不同" },
      { t: "8–18", d: "模擬器「安全情境闖關」＋帳號安全三守則" },
      { t: "18–35", d: "步驟卡 1–6：登入、開範本、認識畫面、試玩" },
      { t: "35–40", d: "步驟卡 7–8：停止與存檔、登出" }
    ],
    lesson2: [
      { t: "0–5", d: "回顧：關卡設計師在想什麼？" },
      { t: "5–30", d: "三級任務：🟢 寫下 3 個關卡設計 → 🟡 找出 SpawnLocation → 🔴 幫一個關卡換顏色" },
      { t: "30–36", d: "分享：你最喜歡哪一關？為什麼？" },
      { t: "36–40", d: "出口卡＋存檔＋登出" }
    ],
    steps: [
      { part: 1, title: "打開 Roblox Studio",
        mock: { scene: "start", user: "同學", recent: ["Baseplate", "Classic Obby", "Flat Terrain"], focus: [{ t: "start", id: "新體驗" }, { t: "start", id: "範本" }], alt: "Studio 開始畫面" },
        acts: [{ d: "雙擊桌面上的 <b>Roblox Studio</b>，用老師發的帳號登入", f: 0 }, { d: "看左邊的選單：<b>新體驗</b>、近期、首頁、體驗、<b>範本</b>、封存", f: 1 }],
        see: "開始畫面上方寫著「你的名字，歡迎」，左邊有一排選單。",
        ifnot: "出現登入畫面？輸入老師發的使用者名稱和密碼。忘記密碼請舉手問老師，不要一直亂試，帳號可能會被鎖住。",
        tip: "在 Roblox 網站和 App 是「玩」遊戲；在 Roblox Studio 是「做」遊戲。" },
      { part: 1, title: "到「範本」找 Classic Obby",
        mock: { scene: "templates", focus: [{ t: "start", id: "範本" }, { t: "chip", id: "全部" }, { t: "tpl", id: "Classic Obby" }] },
        acts: [{ d: "點左邊的 <b>範本</b>", f: 0 }, { d: "上方選 <b>全部</b>", f: 1 }, { d: "點 <b>Classic Obby</b>（跳台闖關範本）", f: 2 }],
        see: "Studio 打開一個有紫白色跳台的闖關遊戲。",
        ifnot: "找不到 Classic Obby？往下捲一點；範本會更新，找不到時改點 Baseplate 以外的任何闖關範本，並告訴老師。",
        tip: "範本＝別人做好的遊戲樣板，可以直接改成自己的作品。Obby 是「障礙闖關」的意思。" },
      { part: 1, title: "認識 Studio 的四個大區塊",
        mock: { scene: "obby", explorer: OB, props: PP({}, ["BrickColor", "Material", "Name", "Anchored"]), place: "Classic Obby", focus: [{ t: "menu", id: "File" }, { t: "tab", id: "Home" }, { rect: [30, 110, 640, 300] }, { t: "explorer", id: "Workspace" }] },
        acts: [{ d: "最上面是<b>選單列</b>：檔案、編輯、檢視……", f: 0 }, { d: "第二排是<b>分頁和工具列</b>，預設在「首頁」", f: 1 }, { d: "中間最大的是 <b>3D 視窗</b>，看到遊戲世界", f: 2 }, { d: "右邊是<b>總管</b>（所有物件的清單）和<b>屬性</b>（選取物件的設定）", f: 3 }],
        see: "你能在畫面上指出這四個區塊。",
        ifnot: "右邊沒有總管或屬性？下週會教怎麼打開，今天先跟同學看同一台。",
        tip: "下週會一個一個認識，今天只要知道大概位置就好。" },
      { part: 1, title: "按播放開始試玩",
        mock: { scene: "obby", explorer: OB, place: "Classic Obby", focus: [{ t: "testmode" }, { t: "play" }] },
        acts: [{ d: "左上角的「<b>測試</b>」選單先不要改", f: 0 }, { d: "按藍色三角形<b>播放鍵</b>（或按 <kbd>F5</kbd>）", f: 1 }],
        see: "畫面變成遊戲畫面，你的角色出現在白色的出生點上。",
        ifnot: "等很久沒反應？範本第一次載入比較慢，等 10 秒再看看。",
        tip: "按播放就是「測試」：用玩家的角度玩自己的作品。" },
      { part: 1, title: "操作角色闖關",
        mock: { scene: "obby", playing: true, heroes: [[110, 405]], explorer: OB, place: "Classic Obby", note: "W A S D 走路｜空白鍵 跳｜按住滑鼠右鍵拖曳 轉視角", focus: [{ rect: [90, 300, 120, 120] }, { rect: [200, 150, 400, 200] }] },
        acts: [{ d: "用 <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 走路，<kbd>空白鍵</kbd> 跳躍", f: 0 }, { d: "按住<b>滑鼠右鍵</b>拖曳，轉動視角看清楚下一個跳台", f: 1 }],
        see: "角色可以一格一格往前跳。",
        ifnot: "按鍵沒反應？先用滑鼠點一下 3D 畫面，再按鍵盤。",
        tip: "邊玩邊想：哪一關最簡單？哪一關最難？為什麼？" },
      { part: 1, title: "停止測試",
        mock: { scene: "obby", playing: true, heroes: [[300, 330]], explorer: OB, place: "Classic Obby", focus: [{ t: "stop" }] },
        acts: [{ d: "按左上角紅色方塊<b>停止鍵</b>（或 <kbd>Shift</kbd>+<kbd>F5</kbd>）", f: 0 }],
        see: "回到編輯畫面，藍色的「測試中」橫條不見了。",
        ifnot: "滑鼠游標不見了？按 <kbd>Shift</kbd>+<kbd>F5</kbd> 一樣可以停止。",
        tip: "測試中改的東西停止後都會還原，所以要先停止再修改。" },
      { part: 1, title: "替作品取名並存檔",
        mock: { scene: "obby", open: "File", explorer: OB, place: "Classic Obby", focus: [{ t: "menu", id: "File" }, { t: "item", id: "儲存至 Roblox 為" }] },
        acts: [{ d: "點最上方的 <b>檔案</b>", f: 0 }, { d: "選 <b>儲存至 Roblox 為</b>，名稱打 <code>Obby練習_座號</code>，按儲存", f: 1 }],
        see: "視窗最上方的標題變成「Obby練習_座號」。",
        ifnot: "跳出年齡或權限的提醒？先按關閉，作品還是會存在自己的帳號裡，告訴老師即可。",
        tip: "作品名稱不要用真實姓名，用「作品名稱＋座號」就好。" },
      { part: 1, title: "下課前登出帳號",
        mock: { scene: "start", user: "同學", recent: ["Obby練習_17", "Classic Obby", "Baseplate"], focus: [{ rect: [20, 80, 160, 24] }] },
        acts: [{ d: "關閉作品回到開始畫面，點左上角自己的帳號名稱，選<b>登出</b>（教室電腦是大家共用的）", f: 0 }],
        see: "下一位同學打開時，看到的是登入畫面而不是你的帳號。",
        ifnot: "找不到登出？請老師協助，千萬不要讓帳號一直登入在共用電腦上。",
        tip: "共用電腦不登出，就像把家裡鑰匙留在門口。" },
      /* ---------- 第 2 節 ---------- */
      { part: 2, tier: "g", title: "🟢 當關卡偵探：寫下 3 個設計",
        mock: { scene: "obby", playing: true, heroes: [[110, 405]], explorer: OB, place: "Obby練習_17", focus: [{ t: "play" }, { rect: [200, 140, 440, 220] }] },
        acts: [{ d: "打開 Obby練習_座號，按播放試玩", f: 0 }, { d: "觀察跳台的<b>距離、高度、大小、顏色</b>，在學習護照寫下 3 個關卡設計", f: 1 }],
        see: "學習護照上有 3 個「我發現的關卡設計」，例如：越後面跳台越小。",
        ifnot: "一直掉下去？沒關係，觀察掉下去的地方，那也是設計師故意安排的難度。",
        tip: "好的設計師會讓難度「由易到難」，讓玩家先熟悉操作。" },
      { part: 2, tier: "y", title: "🟡 找出出生點 SpawnLocation",
        mock: { scene: "obby", explorer: OB, select: "SpawnLocation", selClass: "SpawnLocation", props: PP({ BrickColor: ["Medium stone grey", "#A3A2A5"], Name: "SpawnLocation" }, ["BrickColor", "Material", "Name", "Anchored"]), place: "Obby練習_17", focus: [{ t: "explorer", id: "SpawnLocation" }, { rect: [50, 330, 170, 90] }] },
        acts: [{ d: "停止測試後，在總管點 <b>SpawnLocation</b>", f: 0 }, { d: "看 3D 視窗裡哪個物件出現藍色外框", f: 1 }],
        see: "白色有花紋的平台被框起來，它就是玩家出生的地方。",
        ifnot: "總管裡沒有 SpawnLocation？在總管上方的「搜尋」框打 Spawn 試試看。",
        tip: "遊戲開始時，玩家會出現在 SpawnLocation 上；之後做闖關遊戲會再用到它。" },
      { part: 2, tier: "r", title: "🔴 幫一個關卡換顏色",
        mock: { scene: "obby", drop: "Color", explorer: OB, place: "Obby練習_17", focus: [{ rect: [270, 230, 90, 50] }, { t: "tool", id: "Color" }, { t: "dd", id: "黃色" }] },
        acts: [{ d: "在 3D 視窗點選一個跳台", f: 0 }, { d: "按首頁的 <b>顏色</b> 小箭頭", f: 1 }, { d: "點一個喜歡的顏色，再按播放測試", f: 2 }],
        see: "被選的跳台換了顏色，測試時也看得到。",
        ifnot: "選到整組或選不到？點跳台的正中間；下週會學更精準的選取方法。",
        tip: "顏色可以提示玩家：例如紅色＝危險、綠色＝安全。" }
    ],
    codes: [],
    tasks: {
      green: { title: "關卡偵探", goal: "試玩 Classic Obby，在學習護照寫下 3 個關卡設計。", hints: ["觀察距離、高度、大小、顏色", "想想：為什麼設計師要這樣安排？"], check: ["會用播放鍵開始、停止鍵結束", "寫下 3 個關卡設計", "說出一個「由易到難」的例子", "存成 Obby練習_座號", "下課前登出帳號"] },
      yellow: { title: "找出出生點", goal: "在總管找到 SpawnLocation，並說出它的用途。", hints: ["總管上方有搜尋框", "選到後 3D 視窗會出現藍框"], check: ["找到 SpawnLocation", "說出「玩家從這裡出生」"] },
      red: { title: "換顏色的關卡", goal: "替一個跳台換顏色，並說出這個顏色想提示玩家什麼。", hints: ["先選跳台，再按首頁的顏色", "紅色常代表危險"], check: ["跳台換了顏色", "按播放確認看得到", "說出顏色的意義"] }
    },
    bug: {
      intro: "小 Bug 寫了一張「帳號安全清單」，其中一行是錯的，是哪一行？",
      code: "使用者名稱：Starfish_Builder（不用真實姓名）\n密碼：8 個字元以上，只有自己和家長知道\n網友約見面：說好時間就開心赴約\n被罵或騷擾：封鎖、檢舉，並告訴老師或家長",
      line: 3, lang: "text",
      explain: "網路上無法確定對方是誰，不可以和網友見面，要告訴家長或老師。"
    },
    exit: [
      { q: "註冊 Roblox 帳號時，使用者名稱怎麼取最安全？", o: ["用自己的真實姓名", "班級＋座號＋姓名", "不含真實姓名的暱稱", "生日＋姓名"], a: 2, e: "Roblox 註冊頁也提醒「請勿使用您的真實姓名」。" },
      { q: "在 Studio 裡想試玩範本，要按哪裡？", o: ["檔案 → 發佈", "左上角藍色的播放鍵", "首頁的零件按鈕", "總管的搜尋框"], a: 1, e: "播放鍵在左上角測試控制，快捷鍵是 F5。" },
      { q: "測試時，玩家角色會出現在哪個物件上？", o: ["Baseplate", "Camera", "Terrain", "SpawnLocation"], a: 3, e: "SpawnLocation 是出生點。" }
    ],
    practice: {
      basic: [
        { type: "tf", q: "在教室共用電腦上，下課前要登出自己的帳號。", a: true, e: "不登出的話，下一位同學就能用你的帳號。" },
        { type: "click", q: "在開始畫面上，點出可以看到「所有範本」的選項。", mock: { scene: "start", user: "同學", recent: ["Baseplate", "Classic Obby", "Flat Terrain"] }, ans: { t: "start", id: "範本" }, e: "左邊選單的「範本」。" },
        { type: "mc", q: "Roblox 帳號的密碼可以告訴誰？", o: ["最好的朋友", "說要送 Robux 的人", "只有自己和家長", "班上所有同學"], a: 2, e: "密碼只給自己和家長知道。" }
      ],
      advanced: [
        { type: "click", q: "想停止測試，要點圖上的哪個按鈕？", mock: { scene: "obby", playing: true, heroes: [[110, 405]], explorer: OB }, ans: { t: "stop" }, e: "紅色方塊停止鍵，快捷鍵 Shift+F5。" },
        { type: "match", q: "把開始畫面的選單和用途配對", pairs: [["新體驗", "從頭建立一個新作品"], ["近期", "最近打開過的作品"], ["範本", "別人做好的遊戲樣板"], ["封存", "收起來、暫時不用的作品"]] },
        { type: "predict", q: "遊戲聊天裡有人傳：「點這個連結就能領免費 Robux！」最好的做法是？", o: ["馬上點開看看", "轉傳給朋友一起領", "不要點，檢舉並告訴大人", "回覆自己的帳號密碼"], a: 2, e: "「免費 Robux」連結常是詐騙，不點、檢舉、告訴大人。" }
      ],
      challenge: [
        { type: "order", q: "把「打開範本並存成自己的練習檔」排好順序", lines: ["開始畫面點「範本」", "點 Classic Obby", "按播放試玩，再按停止", "檔案 → 儲存至 Roblox 為", "名稱打 Obby練習_座號"] },
        { type: "mc", q: "Obby 裡一開始的跳台比較近、後面越來越遠，設計師最可能的想法是？", o: ["做錯了", "讓玩家先熟悉操作，再慢慢變難", "讓遊戲很快結束", "隨便放的"], a: 1, e: "「由易到難」是關卡設計的基本原則。" },
        { type: "mc", q: "下面哪一個是「Roblox Studio」才能做的事？", o: ["和朋友一起玩別人的遊戲", "替自己的角色買衣服", "建立遊戲、擺放零件、寫程式", "看排行榜"], a: 2, e: "Studio 是做遊戲的工具。" }
      ]
    },
    paper: { title: "學習護照：我的關卡偵探筆記", prompt: "寫下（或畫出）Classic Obby 的 3 個關卡設計：它長什麼樣子？玩家要怎麼過？設計師為什麼這樣設計？最後寫下你想在冒險島上做什麼。" },
    sims: ["safety"],
    vocab: [
      { t: "Roblox", d: "玩遊戲的平台" },
      { t: "Roblox Studio", d: "做遊戲的工具" },
      { t: "體驗", d: "Roblox 對「遊戲作品」的稱呼" },
      { t: "範本", d: "別人做好的遊戲樣板，可以改成自己的作品" },
      { t: "Obby", d: "障礙闖關遊戲" },
      { t: "SpawnLocation", d: "玩家出生的地方" },
      { t: "測試", d: "按播放，用玩家的角度試玩自己的作品" },
      { t: "數位公民", d: "在網路上安全、守法、有禮貌的人" }
    ],
    selfstudy: { mins: "60", need: "可以登入的 Roblox 帳號與 Roblox Studio" },
    teacher: {
      key: [
        "先釐清 Roblox（玩）與 Roblox Studio（做）的差別，建立「我是設計師」的角色意識",
        "帳號安全三守則：不用真實姓名、密碼只給家長、不和網友見面；搭配模擬器「安全情境闖關」",
        "Roblox 2026 年政策：遊戲預設 16 歲以上、僅受信任的朋友可玩；讓別人遊玩與團隊共同編輯需年齡驗證。本課程只在自己的帳號內製作與測試",
        "關卡設計觀察重點：距離、高度、大小、顏色、由易到難"
      ],
      pitfalls: [
        { p: "學生忘記密碼", f: "教師保留帳號清單；不要讓學生反覆嘗試以免被鎖" },
        { p: "範本載入很慢", f: "先讓全班同時打開範本，再一起講解畫面" },
        { p: "按播放後角色不見或卡住", f: "按停止再重新播放；確認 3D 視窗有被點選" },
        { p: "出現年齡或權限提醒", f: "關閉提醒即可，作品仍存在學生自己的帳號" },
        { p: "下課忘記登出", f: "把「登出」列入出口卡檢查，最後 2 分鐘全班一起登出" }
      ],
      prep: ["確認每位學生的 Roblox 帳號可登入", "列印學習護照", "教室電腦 Studio 已更新（右上角若出現「重新啟動以更新」請先更新）"]
    },
    next: "下週：認識 Studio 每個區塊，建立我們整學年的作品「冒險島」，並學會在 3D 世界自由飛行。"
  });
})(typeof window !== "undefined" ? window : globalThis);
