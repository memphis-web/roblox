/* Roblox Studio 遊戲設計課程：W1–W6 課程資料（網站與投影片共用） */
(function (root) {
  const W = (root.WEEKS = root.WEEKS || []);

  /* ---------------- W1 ---------------- */
  W.push({
    w: 1, stage: 1, icon: "⚓", color: "#2E9CCA",
    title: "歡迎來到 Roblox 創客樂園",
    zone: "出發碼頭", life: "搭渡輪去離島玩",
    hook: "今天你要從零開始，蓋出冒險島的第一座碼頭——讓所有冒險者從這裡上岸！就像搭渡輪去離島，第一眼看到的就是碼頭。",
    product: "我的第一座碼頭（10 個以上零件）",
    goals: [
      "說出 3 條 Roblox 網路安全守則",
      "用滑鼠和鍵盤自由移動視角",
      "插入零件並用移動、縮放、旋轉工具調整",
      "把作品存到 Roblox 雲端"
    ],
    lesson1: [
      { t: "0–5", d: "安全守則情境題：「有人說送你 Robux，要你給密碼」怎麼辦？" },
      { t: "5–15", d: "開啟 Studio、認識五大視窗；模擬器：視角操作練習場" },
      { t: "15–35", d: "跟做步驟卡 1–5：視角練習、插入第一個零件" },
      { t: "35–40", d: "存到 Roblox，一句話小結" }
    ],
    lesson2: [
      { t: "0–5", d: "回顧：視角口訣「WASD 走、右鍵轉、F 聚焦」" },
      { t: "5–15", d: "四大工具示範（選取、移動、縮放、旋轉）" },
      { t: "15–35", d: "三級任務：蓋碼頭 → 燈塔 → 小船" },
      { t: "35–40", d: "兩位同學展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "登入並開新作品", body: "開啟 <b>Roblox Studio</b> → 用自己的帳號登入 → 在首頁選 <b>Baseplate（基底板）</b> 範本。畫面中間灰色的大地板就是你的世界。", tip: "密碼只有自己和家人知道，不可以告訴同學！" },
      { title: "認識五大視窗", body: "<b>3D 視窗</b>（中間，看世界）、<b>Explorer</b>（右上，世界裡所有東西的清單）、<b>Properties</b>（右下，選到的東西的設定值）、<b>工具列</b>（上方）、<b>Output</b>（下方，程式說話的地方）。找不到視窗就到「檢視（View）」分頁打開。", tip: "Explorer 像書的目錄，Properties 像角色卡的能力值。" },
      { title: "視角練習", body: "按住 <kbd>滑鼠右鍵</kbd> 拖曳＝轉頭；<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>＝前後左右；<kbd>Q</kbd>/<kbd>E</kbd>＝下降/上升；滾輪＝拉近拉遠；<kbd>Shift</kbd>＋移動＝慢速。", tip: "迷路了？在 Explorer 點一個東西，再按 <kbd>F</kbd> 就會飛到它前面。" },
      { title: "插入第一個零件", body: "上方「首頁（Home）」分頁 → 點 <b>零件（Part）</b> 的小箭頭 → 選 <b>方塊（Block）</b>。地板上會出現一個灰色方塊，Explorer 的 Workspace 底下也多了一個 <b>Part</b>。", tip: "也試試球體（Sphere）、楔形（Wedge）、圓柱（Cylinder）。" },
      { title: "四大工具", body: "<kbd>Ctrl</kbd>+<kbd>1</kbd> 選取、<kbd>Ctrl</kbd>+<kbd>2</kbd> 移動（拉箭頭）、<kbd>Ctrl</kbd>+<kbd>3</kbd> 縮放（拉圓點）、<kbd>Ctrl</kbd>+<kbd>4</kbd> 旋轉（拉圓環）。", tip: "做錯了就按 <kbd>Ctrl</kbd>+<kbd>Z</kbd> 復原。" },
      { title: "複製與刪除", body: "選到零件按 <kbd>Ctrl</kbd>+<kbd>D</kbd> 複製一個一模一樣的（會疊在原位，拉開就看到）；按 <kbd>Delete</kbd> 刪除。", tip: "蓋碼頭的木板就用複製，一塊一塊排出去最快！" },
      { title: "試玩自己的世界", body: "按上方 <b>播放（Play）</b> 或 <kbd>F5</kbd>，你的角色會出現在世界裡，走上碼頭看看。按 <b>停止（Stop）</b> 或 <kbd>Shift</kbd>+<kbd>F5</kbd> 回到編輯。", tip: "播放時改的東西不會留下來，要停止後再改。" },
      { title: "存到 Roblox 雲端", body: "「檔案（File）」→ <b>存到 Roblox（Save to Roblox）</b> → 名稱打「冒險島_座號」→ 儲存。以後按 <kbd>Ctrl</kbd>+<kbd>S</kbd> 就會更新雲端存檔，在家也能接著做。", tip: "另存一份到教室伺服器：檔案 → 另存為檔案 → <code>W01_座號_姓名.rbxl</code>" }
    ],
    codes: [],
    tasks: {
      green: { title: "我的第一座碼頭", goal: "用至少 10 個零件蓋一座可以走上去的碼頭。", hints: ["先放一塊長木板當主步道，再用 Ctrl+D 複製出去", "加幾根圓柱當木樁"], check: ["至少 10 個零件", "按播放時角色能走上碼頭", "已存到 Roblox"] },
      yellow: { title: "燈塔與欄杆", goal: "在碼頭旁加一座燈塔，步道兩旁加欄杆。", hints: ["燈塔＝很高的圓柱＋頂端的球體", "欄杆用細長的方塊，複製後排整齊"], check: ["燈塔至少 3 個零件疊成", "欄杆兩側都有"] },
      red: { title: "停靠的小船", goal: "用楔形和圓柱組出一艘停在碼頭邊的小船。", hints: ["船頭用楔形（Wedge）", "旋轉工具拉圓環可以調角度"], check: ["看得出是一艘船", "船身有用到旋轉"] }
    },
    bug: {
      intro: "小 Bug 把這段「安全守則」寫錯了一條，是哪一條？",
      code: "1. 不告訴別人密碼\n2. 不在遊戲裡說自己讀哪所學校\n3. 有人送免費 Robux 就趕快點連結領取\n4. 遇到不舒服的訊息告訴老師或家人",
      line: 3, lang: "text",
      explain: "「免費 Robux」幾乎都是騙局，點了可能被盜帳號。正確做法：不點、不給密碼、告訴大人。"
    },
    exit: [
      { q: "迷路找不到零件時，選取它之後按哪個鍵可以飛過去？", o: ["F", "G", "Q", "Space"], a: 0, e: "F＝Focus 聚焦，會把鏡頭移到選取的物件前。" },
      { q: "想把方塊拉大，要用哪個工具？", o: ["移動", "縮放", "旋轉", "選取"], a: 1, e: "縮放（Ctrl+3）拉圓點可以改變大小。" },
      { q: "哪一個是安全的做法？", o: ["把密碼告訴好朋友", "在遊戲裡說自己的住址", "遇到怪訊息告訴老師", "點陌生人給的連結"], a: 2, e: "遇到讓人不舒服的事，第一時間告訴信任的大人。" }
    ],
    practice: [
      { type: "tf", q: "Explorer 視窗會列出世界裡所有的東西。", a: true, e: "Explorer 就像世界的目錄。" },
      { type: "tf", q: "播放（Play）時移動的零件，停止後會留在新位置。", a: false, e: "播放中的改變不會保存，要在編輯模式修改。" },
      { type: "mc", q: "按住哪個鍵拖曳可以轉動視角？", o: ["滑鼠左鍵", "滑鼠右鍵", "Shift", "Ctrl"], a: 1, e: "右鍵拖曳＝轉頭看四周。" },
      { type: "mc", q: "Ctrl+D 的功能是？", o: ["刪除", "複製一份", "存檔", "聚焦"], a: 1, e: "D＝Duplicate 複製。" },
      { type: "match", q: "把快捷鍵和功能配對", pairs: [["Ctrl+2", "移動"], ["Ctrl+3", "縮放"], ["Ctrl+4", "旋轉"], ["Ctrl+Z", "復原"]] }
    ],
    paper: { title: "我的冒險島藍圖", prompt: "在方格紙上畫出你的冒險島：標出碼頭在哪裡，並預留 10 個區域給之後的冒險（小屋村、森林河谷、機關叢林……）。" },
    sims: ["camera", "tools"],
    vocab: [
      { t: "Part 零件", d: "世界裡最基本的積木，可以是方塊、球、圓柱、楔形" },
      { t: "Explorer", d: "列出世界中所有物件的清單" },
      { t: "Properties", d: "顯示選到的物件有哪些設定值（顏色、大小、位置……）" },
      { t: "Workspace", d: "放在這裡的東西，玩家在遊戲裡才看得到" }
    ],
    teacher: {
      key: ["第一週重點在「不害怕」：讓每位學生都能自由移動視角、放出零件", "安全守則要用情境題討論，不要只用念的", "第一次存到 Roblox 時，逐步帶全班一起做"],
      pitfalls: [
        { p: "視窗被關掉、版面亂掉", f: "檢視（View）分頁重新打開 Explorer、Properties；或「檔案 → Studio 設定」重設版面" },
        { p: "零件放到很遠找不到", f: "Explorer 點選該 Part → 按 F" },
        { p: "按播放後角色掉下去", f: "Baseplate 被刪除了，用 Ctrl+Z 復原或重開範本" },
        { p: "忘記存檔", f: "下課前 3 分鐘全班一起 Ctrl+S；之後每週固定流程" }
      ],
      prep: ["確認每台電腦可登入 Studio", "準備安全守則情境題 3 題", "準備教室伺服器資料夾 Roblox\\班級\\座號_姓名"]
    },
    next: "下週我們要把碼頭旁邊蓋成「小屋村」，設計你夢想中的房間！"
  });

  /* ---------------- W2 ---------------- */
  W.push({
    w: 2, stage: 1, icon: "🏠", color: "#E07A5F",
    title: "積木建築師：我的夢想小屋",
    zone: "小屋村", life: "設計自己的房間",
    hook: "如果可以自己設計房間，你會放什麼？今天用材質、顏色和群組，在小屋村蓋一棟夢想小屋——還要學會讓房子不會「垮掉」的秘密設定！",
    product: "有牆、門、窗、屋頂的夢想小屋（Model）",
    goals: [
      "會改零件的顏色（Color）與材質（Material）",
      "會用吸附格數與對齊讓零件排整齊",
      "知道 Anchored 的用途，讓建築不會倒塌",
      "會把多個零件群組成一個 Model 並命名"
    ],
    lesson1: [
      { t: "0–5", d: "猜謎：為什麼按播放後屋頂掉下來？" },
      { t: "5–15", d: "示範 Properties：Color、Material；模擬器：材質轉盤" },
      { t: "15–35", d: "跟做：吸附格數、對齊、Ctrl+G 群組與命名" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "模擬器：Anchored 掉落實驗" },
      { t: "5–15", d: "示範用複製快速蓋牆" },
      { t: "15–35", d: "三級任務：小屋 → 家具 → 兩層樓" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "打開上週的冒險島", body: "Studio 首頁 → 「我的遊戲」或「最近」→ 打開「冒險島_座號」。在碼頭旁找一塊空地蓋小屋。", tip: "每週都在同一個冒險島上繼續蓋。" },
      { title: "改顏色", body: "選取零件 → Properties 找到 <b>Color</b> → 點色塊選顏色。也可以用首頁分頁的「顏色」按鈕快速上色。", tip: "同時選多個零件（按住 Ctrl 點選）可以一次改顏色。" },
      { title: "改材質", body: "Properties 找到 <b>Material</b> → 選 <b>Wood（木頭）</b>、<b>Brick（磚）</b>、<b>Glass（玻璃）</b>、<b>Neon（霓虹）</b>……看看哪一種最適合牆、窗、屋頂。", tip: "Glass 要配合 Transparency 0.5 才會透明喔。" },
      { title: "設定吸附格數", body: "「模型（Model）」分頁右側有 <b>移動（Move）</b> 和 <b>旋轉（Rotate）</b> 的吸附設定。移動設 <b>1</b> studs、旋轉設 <b>15</b> 度，零件就會一格一格整齊移動。", tip: "要微調時把移動改成 0.1。" },
      { title: "蓋四面牆", body: "插入一個方塊，縮放成 <b>寬 12、高 8、厚 1</b> 當第一面牆 → Ctrl+D 複製 → 移動、旋轉 90 度成第二面牆……完成四面牆。", tip: "Properties 的 <b>Size</b> 可以直接打數字，比拉的更準。" },
      { title: "門窗與屋頂", body: "門：留一個缺口或用深色方塊；窗：Glass 材質＋Transparency 0.5；屋頂：兩個 <b>楔形（Wedge）</b> 背對背拼成三角形。", tip: "楔形旋轉 180 度就能拼成屋頂另一邊。" },
      { title: "Anchored 固定", body: "按播放 → 屋頂或牆掉下來了？因為零件受重力影響。全選房子的零件 → 首頁分頁按 <b>錨定（Anchor）</b>，或在 Properties 勾選 <b>Anchored</b>。再播放就不會倒了！", tip: "會動的東西（例如之後的機關）才不錨定。" },
      { title: "群組成 Model", body: "全選房子的零件 → <kbd>Ctrl</kbd>+<kbd>G</kbd> → Explorer 出現 <b>Model</b> → 雙擊改名為 <b>夢想小屋</b>。以後點一下就能整棟移動。", tip: "取消群組：Ctrl+U。" }
    ],
    codes: [],
    tasks: {
      green: { title: "夢想小屋", goal: "有四面牆、門、窗、屋頂的小屋，全部 Anchored，群組成 Model。", hints: ["牆用 Size 打數字最整齊", "屋頂用兩個楔形"], check: ["四面牆＋門＋窗＋屋頂", "按播放不會倒", "Explorer 裡有名為「夢想小屋」的 Model"] },
      yellow: { title: "布置房間", goal: "放入床、桌子、檯燈至少 3 種家具。", hints: ["床＝長方塊＋小方塊枕頭", "檯燈的燈罩用 Neon 材質會發亮"], check: ["至少 3 種家具", "家具也群組並命名"] },
      red: { title: "兩層樓", goal: "蓋出有樓梯可以走上去的二樓。", hints: ["樓梯：一個方塊複製後每次往上 1、往前 1", "也可以用楔形當斜坡"], check: ["角色能走上二樓", "二樓有地板不會掉下去"] }
    },
    bug: {
      intro: "小 Bug 蓋的房子一按播放就垮了！他的 Properties 設定哪一項出錯？",
      code: "Material  = Brick\nColor     = 紅色\nAnchored  = false（沒勾）\nCanCollide = true",
      line: 3, lang: "text",
      explain: "Anchored 沒勾，零件就會受重力掉下來。勾選 Anchored 就能固定在原位。"
    },
    exit: [
      { q: "要讓零件固定不動、不受重力影響，要勾哪個設定？", o: ["CanCollide", "Anchored", "Transparency", "Locked"], a: 1, e: "Anchored＝錨定，像船下錨一樣固定住。" },
      { q: "把多個零件組成一個 Model 的快捷鍵是？", o: ["Ctrl+D", "Ctrl+G", "Ctrl+Z", "Ctrl+S"], a: 1, e: "G＝Group 群組。" },
      { q: "想讓窗戶看起來像玻璃，應該怎麼設定？", o: ["Material=Neon", "Material=Glass＋Transparency 0.5", "Anchored 不勾", "Color=黑色"], a: 1, e: "Glass 材質加上一點透明度最像玻璃。" }
    ],
    practice: [
      { type: "mc", q: "下面哪個材質會自己發光？", o: ["Wood", "Brick", "Neon", "Grass"], a: 2, e: "Neon 霓虹材質會發光，適合燈。" },
      { type: "tf", q: "群組成 Model 後，點一下就能整個一起移動。", a: true, e: "Model 就像一個收納盒。" },
      { type: "mc", q: "移動吸附設成 1 studs，代表？", o: ["每次移動 1 格", "只能移動 1 次", "移動速度變 1 倍", "不能移動"], a: 0, e: "吸附格數讓零件一格一格移動，比較整齊。" },
      { type: "tf", q: "會動的機關零件也全部要勾 Anchored。", a: false, e: "勾了 Anchored 就完全不會動，會動的機關不能勾。" },
      { type: "predict", q: "一個沒有 Anchored 的屋頂放在半空中，按播放會？", o: ["停在半空", "掉到地上", "飛上天", "消失"], a: 1, e: "沒錨定就受重力影響掉下來。" }
    ],
    paper: { title: "夢想房間平面圖", prompt: "用方格紙畫出你的夢想房間俯視圖：每一格＝1 stud，標出牆、門、窗和家具的位置與大小。" },
    sims: ["anchored", "material"],
    vocab: [
      { t: "Anchored 錨定", d: "固定零件，不受重力和碰撞影響" },
      { t: "Material 材質", d: "零件表面的質感，例如木頭、磚、玻璃" },
      { t: "Model 模型", d: "把多個零件組在一起的收納盒" },
      { t: "Stud", d: "Roblox 的長度單位，一格＝1 stud" }
    ],
    teacher: {
      key: ["用「按播放屋頂掉下來」製造認知衝突，再引出 Anchored", "強調用 Size 打數字，比拉的準確", "Model 命名是之後寫程式找物件的基礎，要養成習慣"],
      pitfalls: [
        { p: "群組後找不到單一零件", f: "Explorer 展開 Model 的小箭頭；或按住 Alt 點選" },
        { p: "旋轉時角度歪掉", f: "確認旋轉吸附設為 15 或 90 度" },
        { p: "整棟房子掉下去", f: "全選後一次 Anchor" }
      ],
      prep: ["準備一棟「沒錨定」的示範房子", "方格紙學習單"]
    },
    next: "下週要用地形編輯器，把冒險島變出高山、河流和沙灘！"
  });

  /* ---------------- W3 ---------------- */
  W.push({
    w: 3, stage: 1, icon: "⛰️", color: "#5B8E4F",
    title: "魔法地形與自然生態",
    zone: "森林與河谷", life: "臺灣的高山、溪流、海岸",
    hook: "臺灣有高山、溪谷、沙灘和海岸。今天你是大地魔法師，用地形筆刷把冒險島變成有山有水的美麗島嶼！",
    product: "有山、有水、有三種地景的島嶼地形",
    goals: [
      "會用地形編輯器「生成」快速做出島嶼",
      "會用增加、減少、平滑、壓平筆刷雕塑地形",
      "會用繪製材質畫出草地、沙灘、岩石、雪",
      "會用海平面工具做出湖泊與河流"
    ],
    lesson1: [
      { t: "0–5", d: "看臺灣地形照片：高山、溪谷、海岸有什麼不同？" },
      { t: "5–15", d: "示範地形編輯器；模擬器：筆刷大小與強度" },
      { t: "15–35", d: "跟做：生成 → 清除 → 手作山谷" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "回顧四種筆刷" },
      { t: "5–15", d: "示範繪製材質與海平面" },
      { t: "15–35", d: "三級任務：小島 → 三種地景 → 瀑布或洞穴；把碼頭、小屋搬上島" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "開啟地形編輯器", body: "「首頁（Home）」分頁 → <b>地形編輯器（Terrain Editor）</b>。右邊會出現地形工具面板。", tip: "先另存一份到伺服器，地形改壞了可以回來。" },
      { title: "試試「生成」", body: "選 <b>生成（Generate）</b> → 設定地圖大小（選小一點，例如 512）→ 勾選想要的地形（山、丘陵、平原、水）→ 按 <b>生成</b>。幾秒鐘就有一座島！", tip: "看完後可以用「清除（Clear）」全部清掉，改用手作。" },
      { title: "增加與減少", body: "<b>繪製（Draw）</b> 工具：選 <b>增加（Add）</b>，在地上按住左鍵拖曳就會長出土地；選 <b>減少（Subtract）</b> 就會挖洞。", tip: "筆刷「大小」決定一次畫多大，「強度」決定長多快。" },
      { title: "雕塑高山", body: "<b>雕塑（Sculpt）</b> 工具可以把地形慢慢堆高，像捏黏土。在同一個地方多刷幾次就變成高山。", tip: "按住 Shift 拖曳會反過來往下壓。" },
      { title: "平滑與壓平", body: "<b>平滑（Smooth）</b> 讓尖尖的地形變圓滑；<b>壓平（Flatten）</b> 做出平坦的地，適合放房子和碼頭。", tip: "先壓平一塊空地，再把小屋放上去。" },
      { title: "繪製材質", body: "<b>繪製材質（Paint）</b>：選 <b>草（Grass）</b>、<b>沙（Sand）</b>、<b>岩石（Rock）</b>、<b>雪（Snow）</b>，刷在地形上就會換顏色和質感。", tip: "山頂刷雪、海邊刷沙，看起來就很真實。" },
      { title: "海平面：做出水", body: "<b>海平面（Sea Level）</b> 工具：拉出一個範圍、設定高度 → 按 <b>建立（Create）</b>，範圍內低於海平面的地方都會充滿水。", tip: "先在地上挖一條溝，再用海平面填水，就是一條河。" },
      { title: "把碼頭和小屋搬上島", body: "在 Explorer 選取「夢想小屋」Model → 移動到壓平的空地上；碼頭移到海邊。", tip: "整個 Model 移動前先確認已 Anchored。" }
    ],
    codes: [],
    tasks: {
      green: { title: "有山有水的小島", goal: "做出一座有山、有水的小島。", hints: ["可以先用生成，再用筆刷修改", "水用海平面工具"], check: ["有一座山", "有水（湖或海）", "角色能在島上走"] },
      yellow: { title: "三種地景", goal: "島上要有雪山、沙灘、河流三種地景。", hints: ["山頂刷 Snow", "海邊刷 Sand", "挖溝＋海平面＝河"], check: ["有雪山", "有沙灘", "有河流"] },
      red: { title: "瀑布或洞穴", goal: "做出一個瀑布，或一個角色可以走進去的洞穴。", hints: ["洞穴：在山腳用 Subtract 挖進去", "瀑布：高處的水往下流，可在懸崖邊用 Add 畫上 Water 材質"], check: ["角色能走進洞穴，或看得到瀑布"] }
    },
    bug: {
      intro: "小 Bug 想做一條河，可是水一直沒出現。他的步驟哪一步錯了？",
      code: "1. 用 Subtract 挖一條溝\n2. 用 Paint 把溝刷成 Sand\n3. 用海平面工具，把高度設在溝底「下面」\n4. 按建立",
      line: 3, lang: "text",
      explain: "海平面要設在溝底「上面」，比海平面低的地方才會被水填滿。"
    },
    exit: [
      { q: "想讓尖尖的山變圓滑，要用哪個工具？", o: ["增加", "平滑", "壓平", "生成"], a: 1, e: "平滑（Smooth）讓地形變圓滑。" },
      { q: "想在地形上放房子，最好先用哪個工具？", o: ["壓平", "雕塑", "減少", "海平面"], a: 0, e: "壓平做出平坦的空地。" },
      { q: "山頂想看起來像覆蓋白雪，要用？", o: ["繪製材質選 Snow", "海平面", "增加", "Anchored"], a: 0, e: "Paint 工具選 Snow 材質。" }
    ],
    practice: [
      { type: "match", q: "把工具和用途配對", pairs: [["增加 Add", "長出土地"], ["減少 Subtract", "挖洞"], ["壓平 Flatten", "做出平地"], ["海平面 Sea Level", "填滿水"]] },
      { type: "mc", q: "筆刷的「大小」越大，代表？", o: ["一次畫的範圍越大", "畫得越快", "顏色越深", "地形越高"], a: 0, e: "大小決定範圍，強度決定速度。" },
      { type: "tf", q: "地形（Terrain）也會出現在 Explorer 的 Workspace 裡。", a: true, e: "Workspace 底下有 Terrain。" },
      { type: "predict", q: "海平面設在 10，挖到高度 5 的溝會怎樣？", o: ["填滿水", "不會有水", "變成沙", "長出山"], a: 0, e: "低於海平面的地方會充滿水。" },
      { type: "mc", q: "臺灣海邊常見的地景，最適合用哪個材質？", o: ["Snow", "Sand", "Glass", "Neon"], a: 1, e: "沙灘用 Sand。" }
    ],
    paper: { title: "冒險島地形圖", prompt: "畫出冒險島的等高線地圖：用顏色標出高山（棕）、平地（綠）、沙灘（黃）、水（藍），並標出碼頭和小屋的位置。" },
    sims: ["brush"],
    vocab: [
      { t: "Terrain 地形", d: "可以用筆刷雕塑的大地，包含水" },
      { t: "筆刷大小／強度", d: "一次影響的範圍／變化的速度" },
      { t: "海平面", d: "低於這個高度的地方會被水填滿" }
    ],
    teacher: {
      key: ["地形會讓電腦變慢，地圖大小建議 512 以下", "提醒學生先壓平再放建築", "可結合社會科臺灣地形單元"],
      pitfalls: [
        { p: "地形太大電腦變很慢", f: "生成時地圖選小；或用 Clear 重做" },
        { p: "水不見了", f: "海平面高度要高於地面" },
        { p: "小屋浮在半空", f: "用移動工具往下拉，或在下方補地形" }
      ],
      prep: ["臺灣地形照片 3–4 張", "示範用的完整島嶼"]
    },
    next: "下週要在島上蓋「機關叢林」——不寫程式也能做出會轉的機關跑酷！"
  });

  /* ---------------- W4 ---------------- */
  W.push({
    w: 4, stage: 1, icon: "🌀", color: "#8E6CC0",
    title: "物理機關跑酷（免寫程式）",
    zone: "機關叢林", life: "公園體能遊戲場",
    hook: "公園裡的蹺蹺板、旋轉盤、平衡木好好玩！今天不用寫程式，只靠物理設定和「關節零件」，就能做出會轉、會晃的機關跑酷。",
    product: "5 關以上的跑酷路線（含轉盤與蹺蹺板）",
    goals: [
      "分辨 Transparency（看不看得到）與 CanCollide（摸不摸得到）",
      "會放 SpawnLocation 重生點",
      "會用 HingeConstraint 做出馬達轉盤",
      "會用 HingeConstraint 做出會晃動的蹺蹺板"
    ],
    lesson1: [
      { t: "0–5", d: "猜謎：看得到卻穿得過、看不到卻撞得到，怎麼做？" },
      { t: "5–15", d: "模擬器：看得到／摸得到四種組合；跳躍距離量尺" },
      { t: "15–35", d: "跟做：跳板、隱形牆、假地板、重生點" },
      { t: "35–40", d: "互相試玩＋存檔" }
    ],
    lesson2: [
      { t: "0–5", d: "公園遊具大考驗：哪些會轉？哪些會晃？" },
      { t: "5–15", d: "示範 HingeConstraint 馬達轉盤與蹺蹺板" },
      { t: "15–35", d: "三級任務：5 關路線 → 轉盤＋蹺蹺板 → 旋轉掃把" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "放重生點", body: "「模型（Model）」分頁 → <b>重生點（Spawn）</b>。把它放在跑酷起點，角色按播放後會從這裡出現。", tip: "原本 Baseplate 的重生點可以刪掉，避免出現在錯的地方。" },
      { title: "跳板與間距", body: "插入方塊當跳板，<b>Anchored</b> 勾起來。跳板間距先試 <b>8 studs</b>，按播放跳跳看，太難就拉近。", tip: "一般角色最遠大約能跳過 10–12 studs 的空隙。" },
      { title: "假地板（看得到、穿得過）", body: "選一塊跳板 → Properties 把 <b>CanCollide</b> 取消勾選。看起來一樣，踩上去卻會掉下去！", tip: "給玩家一點提示，例如顏色稍微不同，才不會太坑。" },
      { title: "隱形牆（看不到、撞得到）", body: "Properties 把 <b>Transparency</b> 設成 <b>1</b>（完全透明），CanCollide 保持勾選。玩家會撞到看不見的牆。", tip: "Transparency：0＝完全看得到，1＝完全看不到。" },
      { title: "馬達轉盤：放零件", body: "放一個小方塊當<b>底座</b>（Anchored 勾）；上面放一塊扁圓柱或方塊當<b>轉盤</b>（Anchored <b>不勾</b>）。", tip: "轉盤要會動，所以一定不能錨定！" },
      { title: "馬達轉盤：加上關節", body: "「模型」分頁 → <b>約束（Constraints）</b> 選 <b>鉸鏈（Hinge）</b> → 先點底座的<b>上表面</b>，再點轉盤的<b>下表面</b>。Explorer 會出現 HingeConstraint。", tip: "兩個點會各出現一個 Attachment（小綠點）。" },
      { title: "馬達轉盤：設定動力", body: "選 HingeConstraint → Properties：<b>ActuatorType</b> 改成 <b>Motor</b>、<b>AngularVelocity</b> 設 <b>1</b>、<b>MotorMaxTorque</b> 設 <b>1000000000</b>。按播放，轉盤開始轉了！", tip: "AngularVelocity 越大轉越快；負數會反方向轉。" },
      { title: "蹺蹺板", body: "底座（Anchored）＋長木板（不 Anchored），用 Hinge 連接底座<b>側面</b>與木板<b>側面</b>的中間，ActuatorType 保持 <b>None</b>。角色站上去，木板就會往那一邊倒！", tip: "木板太輕會晃太大：Properties 勾 CustomPhysicalProperties，把 Density 調大。" }
    ],
    codes: [],
    tasks: {
      green: { title: "5 關跑酷", goal: "從重生點出發，至少 5 個跳躍關卡，終點放一個大旗子。", hints: ["跳板間距 6–9 studs", "至少一塊假地板或隱形牆"], check: ["有重生點", "至少 5 關", "自己能從頭跳到尾"] },
      yellow: { title: "轉盤與蹺蹺板", goal: "加入一個馬達轉盤和一個蹺蹺板關卡。", hints: ["轉盤不能 Anchored", "MotorMaxTorque 要夠大"], check: ["轉盤會自己轉", "蹺蹺板踩上去會傾斜"] },
      red: { title: "旋轉掃把", goal: "做一根會繞圈掃過跑道的長棍，玩家要跳過它。", hints: ["長棍＋中心底座＋Hinge Motor", "棍子要比跑道高一點點，讓玩家跳得過"], check: ["棍子會繞圈", "玩家可以跳過，也可能被撞下去"] }
    },
    bug: {
      intro: "小 Bug 的馬達轉盤一動也不動。他的設定哪一行錯了？",
      code: "底座 Anchored = true\n轉盤 Anchored = true\nHinge ActuatorType = Motor\nHinge AngularVelocity = 1",
      line: 2, lang: "text",
      explain: "轉盤勾了 Anchored 就被固定住，馬達轉不動。轉盤要取消 Anchored。"
    },
    exit: [
      { q: "想做「看得到但穿得過」的假地板，要改？", o: ["Transparency=1", "CanCollide 取消勾選", "Anchored 取消勾選", "Material=Glass"], a: 1, e: "CanCollide 決定撞不撞得到。" },
      { q: "Transparency 設成 1 代表？", o: ["完全看得到", "半透明", "完全看不到", "變成玻璃"], a: 2, e: "0 看得到，1 看不到。" },
      { q: "馬達轉盤的 ActuatorType 要設成？", o: ["None", "Motor", "Servo", "Anchored"], a: 1, e: "Motor 會讓鉸鏈一直轉。" }
    ],
    practice: [
      { type: "match", q: "把設定組合和效果配對", pairs: [["Transparency 0＋CanCollide 勾", "一般地板"], ["Transparency 0＋CanCollide 不勾", "假地板"], ["Transparency 1＋CanCollide 勾", "隱形牆"], ["Transparency 1＋CanCollide 不勾", "什麼都沒有"]] },
      { type: "tf", q: "轉盤零件要勾 Anchored 才會轉。", a: false, e: "勾了就不會動。" },
      { type: "predict", q: "AngularVelocity 從 1 改成 -2，轉盤會？", o: ["停止", "反方向、轉更快", "同方向、轉更慢", "飛走"], a: 1, e: "負號反方向，數字大轉快。" },
      { type: "mc", q: "SpawnLocation 的用途是？", o: ["讓零件發光", "玩家出生和重生的位置", "讓地形長高", "存檔"], a: 1, e: "重生點決定角色出現的地方。" },
      { type: "tf", q: "蹺蹺板的 Hinge 不設馬達，靠角色的重量傾斜。", a: true, e: "ActuatorType=None 就會自由擺動。" }
    ],
    paper: { title: "公園跑酷關卡設計", prompt: "畫出 3 個以公園遊具為靈感的跑酷關卡側面圖，標出跳板距離（studs）和用到的機關。" },
    sims: ["collide", "jump", "hinge"],
    vocab: [
      { t: "CanCollide", d: "能不能被撞到、踩上去" },
      { t: "Transparency", d: "透明度，0 看得到、1 看不到" },
      { t: "SpawnLocation", d: "角色出生與重生的地方" },
      { t: "HingeConstraint", d: "鉸鏈關節，讓兩個零件像門軸一樣轉動" }
    ],
    teacher: {
      key: ["本週刻意不寫程式，讓學生體會「物理引擎」本身就能做機關", "Constraint 的關鍵：會動的零件不可錨定", "下週的程式會讓這些機關更有變化"],
      pitfalls: [
        { p: "轉盤不轉", f: "檢查轉盤 Anchored、ActuatorType、MotorMaxTorque" },
        { p: "轉盤轉的方向是垂直的（像車輪）", f: "Hinge 要點在上下表面；點到側面就會像車輪轉" },
        { p: "整個轉盤掉下去", f: "底座要 Anchored" },
        { p: "跳不過去", f: "播放實測，間距縮短到 6–8" }
      ],
      prep: ["示範用的轉盤與蹺蹺板", "公園遊具照片"]
    },
    next: "下週寫下第一支程式：踩到就碎掉的玻璃橋，還有碰到就重來的岩漿！"
  });

  /* ---------------- W5 ---------------- */
  W.push({
    w: 5, stage: 1, icon: "🌋", color: "#D1495B",
    title: "第一支程式：碎裂玻璃橋與岩漿",
    zone: "玻璃峽谷", life: "景點的玻璃天空步道",
    hook: "你走過玻璃天空步道嗎？往下看腳會發軟！今天寫下第一支程式，做出「踩到就碎掉」的玻璃橋，還有碰到就要重來的岩漿地板。",
    product: "真假玻璃橋＋岩漿地板",
    goals: [
      "會新增 Script 並用 print 在 Output 顯示文字",
      "看懂 Output 的紅色錯誤訊息",
      "會用程式改零件的屬性（Transparency、CanCollide）",
      "會用 Touched 事件讓「碰到就發生事情」"
    ],
    lesson1: [
      { t: "0–5", d: "看成品預告：玻璃橋怎麼知道被踩到？" },
      { t: "5–15", d: "第一支程式 print；故意打錯看紅字" },
      { t: "15–35", d: "跟做：用程式改顏色 → 岩漿地板" },
      { t: "35–40", d: "存檔＋小結" }
    ],
    lesson2: [
      { t: "0–5", d: "小 Bug 找錯：少了 end" },
      { t: "5–15", d: "模擬器：事件流程動畫" },
      { t: "15–35", d: "三級任務：一片碎玻璃 → 2×6 真假玻璃橋 → 3 秒後恢復" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "打開 Output 視窗", body: "「檢視（View）」分頁 → 點 <b>輸出（Output）</b>。程式說的話和錯誤訊息都會出現在這裡。", tip: "寫程式時 Output 一定要開著！" },
      { title: "新增第一支 Script", body: "Explorer 找到 <b>ServerScriptService</b> → 滑鼠移上去按 <b>＋</b> → 選 <b>Script</b>。會打開程式編輯器，裡面已經有一行 <code>print(\"Hello world!\")</code>。", tip: "Script 的程式會在遊戲開始時執行。" },
      { title: "讓程式說話", body: "把引號裡的字改成 <code>print(\"哈囉，冒險島！\")</code> → 按播放 → 看 Output 出現你寫的字。", tip: "程式裡的標點符號（括號、引號）要用半形英文。" },
      { title: "故意打錯", body: "把 <code>print</code> 改成 <code>prnt</code> → 播放 → Output 出現<b>紅字</b>，告訴你第幾行錯了。改回來就好。", tip: "紅字不可怕，它是在幫你找錯！" },
      { title: "做岩漿地板", body: "插入一個方塊 → 改名 <b>Lava</b> → 橘紅色、Neon 材質、Anchored。在 Lava 上按 <b>＋</b> 新增 <b>Script</b>（程式要放在零件「裡面」）。", tip: "script.Parent 就是「裝著這支程式的零件」。" },
      { title: "寫岩漿程式", body: "照下方程式碼卡打進去：碰到岩漿的如果是角色，就把生命值變 0。播放 → 走上去試試！", tip: "Humanoid 是角色身上管生命值的物件。" },
      { title: "做一片玻璃", body: "插入方塊 → 大小 6×1×6 → 淡藍色、Glass 材質、Transparency 0.3、Anchored → 在玻璃裡新增 Script，打入「碎裂玻璃」程式碼。", tip: "下面放岩漿，掉下去就重來。" },
      { title: "真假玻璃橋", body: "把玻璃排成 2 排 × 6 片：每一排左右兩片，一片放有程式的「假玻璃」，一片放沒程式的「真玻璃」。真假要隨機安排！", tip: "複製假玻璃時，程式會跟著一起複製。" }
    ],
    codes: [
      {
        title: "岩漿地板", where: "放在 Lava 零件裡的 Script",
        code: "-- 岩漿地板：碰到的角色生命歸零\nlocal lava = script.Parent\n\nlava.Touched:Connect(function(hit)\n    local humanoid = hit.Parent:FindFirstChild(\"Humanoid\")\n    if humanoid then\n        humanoid.Health = 0\n    end\nend)",
        notes: { 1: "-- 開頭的是註解，給人看的，電腦會忽略", 2: "把「裝著這支程式的零件」取名叫 lava", 4: "當 lava 被碰到（Touched）時，執行下面的動作；hit 是碰到它的東西", 5: "碰到的東西的「爸爸」裡有沒有 Humanoid？（有的話就是角色）", 6: "如果真的是角色……", 7: "……就把生命值設成 0", 8: "if 的結束", 9: "function 的結束，記得有右括號 )" }
      },
      {
        title: "碎裂玻璃", where: "放在玻璃零件裡的 Script",
        code: "-- 碎裂玻璃：踩到後變透明、可穿過，3 秒後恢復\nlocal glass = script.Parent\n\nlocal function breakGlass(hit)\n    if hit.Parent:FindFirstChild(\"Humanoid\") then\n        glass.Transparency = 0.8\n        task.wait(0.3)\n        glass.CanCollide = false\n        task.wait(3)\n        glass.Transparency = 0.3\n        glass.CanCollide = true\n    end\nend\n\nglass.Touched:Connect(breakGlass)",
        notes: { 4: "自己做一個「函式」叫 breakGlass，把碎掉的動作打包起來", 5: "確認碰到的是角色", 6: "先變得很透明，像要碎掉", 7: "等 0.3 秒，給玩家一點反應時間", 8: "變成穿得過，角色就掉下去了", 9: "等 3 秒", 10: "恢復原本的樣子", 11: "又可以踩了", 15: "把 Touched 事件和 breakGlass 函式「接」在一起" }
      }
    ],
    tasks: {
      green: { title: "岩漿＋一片碎玻璃", goal: "做出岩漿地板，以及一片踩到會碎的玻璃。", hints: ["程式要放在零件裡面", "注意 Touched 的大小寫"], check: ["碰到岩漿會重生", "踩到玻璃會掉下去"] },
      yellow: { title: "2×6 真假玻璃橋", goal: "做一座 6 排的真假玻璃橋，下面是岩漿。", hints: ["做好一片假玻璃後用 Ctrl+D 複製", "真玻璃就是沒有程式的玻璃"], check: ["6 排、每排 2 片", "真假隨機", "走到對面有終點"] },
      red: { title: "會恢復的玻璃＋提示", goal: "玻璃碎掉 3 秒後恢復；並讓玻璃碎掉前先變紅色當提示。", hints: ["在變透明前加一行改 Color", "恢復時把顏色改回來"], check: ["玻璃會恢復", "碎掉前有顏色變化"] }
    },
    bug: {
      intro: "小 Bug 的岩漿程式一播放就出現紅字，錯在哪一行？",
      code: "local lava = script.Parent\n\nlava.Touched:Connect(function(hit)\n    local humanoid = hit.Parent:FindFirstChild(\"Humanoid\")\n    if humanoid then\n        humanoid.Health = 0\nend)",
      line: 7, lang: "lua",
      explain: "if 有開始就要有 end。第 7 行前少了一個 end（if 的 end），最後一行應該有兩個 end：一個給 if、一個給 function。"
    },
    exit: [
      { q: "程式的錯誤訊息會出現在哪個視窗？", o: ["Explorer", "Properties", "Output", "工具箱"], a: 2, e: "Output 會用紅字顯示錯誤。" },
      { q: "「當零件被碰到時」要用哪個事件？", o: ["Touched", "Clicked", "Changed", "Played"], a: 0, e: "Touched＝被碰到。" },
      { q: "script.Parent 指的是？", o: ["整個遊戲", "裝著這支程式的物件", "玩家", "Output 視窗"], a: 1, e: "Parent＝爸爸，就是程式所在的那個零件。" }
    ],
    practice: [
      { type: "order", q: "把岩漿程式排回正確順序", lines: ["local lava = script.Parent", "lava.Touched:Connect(function(hit)", "    local humanoid = hit.Parent:FindFirstChild(\"Humanoid\")", "    if humanoid then", "        humanoid.Health = 0", "    end", "end)"] },
      { type: "bug", q: "哪一行打錯字了？", code: "local glass = script.Parent\nglass.touched:Connect(function(hit)\n    glass.Transparency = 1\nend)", line: 2, e: "Touched 的 T 要大寫，程式會分大小寫。" },
      { type: "predict", q: "task.wait(3) 的作用是？", o: ["等 3 秒再繼續", "重複 3 次", "變透明 3 倍", "刪除 3 個零件"], a: 0, e: "task.wait 讓程式暫停幾秒。" },
      { type: "mc", q: "要讓玻璃「穿得過」，程式要寫？", o: ["glass.Anchored = false", "glass.CanCollide = false", "glass.Transparency = 0", "glass:Destroy()"], a: 1, e: "CanCollide 決定能不能踩。" },
      { type: "tf", q: "程式碼裡的括號和引號要用半形英文符號。", a: true, e: "全形符號電腦看不懂。" }
    ],
    paper: { title: "玻璃橋設計圖", prompt: "畫出你的 2×6 玻璃橋俯視圖，用 ✔ 標真玻璃、✘ 標假玻璃。想一想：怎麼排才不會被一眼看穿？" },
    sims: ["event"],
    vocab: [
      { t: "Script 腳本", d: "寫程式的地方，遊戲開始時會執行" },
      { t: "print", d: "讓程式在 Output 說話，常用來找錯" },
      { t: "Touched 事件", d: "零件被碰到時發出的通知" },
      { t: "function 函式", d: "把一串動作打包、取名字" },
      { t: "task.wait", d: "讓程式等幾秒" }
    ],
    teacher: {
      key: ["第一支程式：一定讓全班先看到 print 成功，建立信心", "故意打錯一次，讓學生不怕紅字", "強調程式放在零件「裡面」，script.Parent 才會指到它"],
      pitfalls: [
        { p: "全形括號或引號", f: "切換成英文輸入法再打程式" },
        { p: "大小寫錯誤（touched、health）", f: "對照程式碼卡逐字檢查" },
        { p: "end 數量不對", f: "數一數：function 1 個、if 1 個" },
        { p: "Script 放在 Workspace 而不是零件裡", f: "把 Script 拖進零件" }
      ],
      prep: ["示範岩漿與玻璃程式", "準備投影「常見錯誤」對照"]
    },
    next: "下週讓世界「動起來」：會自己轉的風車、上上下下的電梯！"
  });

  /* ---------------- W6 ---------------- */
  W.push({
    w: 6, stage: 1, icon: "🌬️", color: "#3D9A8B",
    title: "會動的世界：風車與電梯",
    zone: "風車山丘", life: "海邊風力發電機、百貨公司電梯",
    hook: "海邊的風力發電機一直轉、百貨公司的電梯上上下下——它們都在「重複」做同一件事。今天用迴圈和動畫服務，讓冒險島動起來！",
    product: "會轉的風車＋上下移動的電梯平台",
    goals: [
      "理解 while 迴圈會一直重複",
      "知道迴圈裡一定要有 task.wait",
      "會用 CFrame 讓零件旋轉",
      "會用 TweenService 讓零件平滑移動"
    ],
    lesson1: [
      { t: "0–5", d: "生活中的「一直重複」：時鐘、風車、跑步機" },
      { t: "5–15", d: "模擬器：迴圈旋轉計數器" },
      { t: "15–35", d: "跟做：while 迴圈 → 旋轉風車" },
      { t: "35–40", d: "改參數比賽：誰的風車最快？" }
    ],
    lesson2: [
      { t: "0–5", d: "小 Bug 找錯：沒有 task.wait 的迴圈" },
      { t: "5–15", d: "模擬器：Easing 曲線賽跑；示範 Tween 電梯" },
      { t: "15–35", d: "三級任務：風車 → 電梯 → 風車陣＋城門" },
      { t: "35–40", d: "展示＋出口卡＋存檔" }
    ],
    steps: [
      { title: "先試試 while 迴圈", body: "在 ServerScriptService 新增 Script，打入 <code>local n = 0</code> 和一個 while 迴圈，讓 n 每秒加 1 並 print 出來。播放看 Output 一直數下去。", tip: "while true do … end＝一直重複做中間的事。" },
      { title: "做風車", body: "插入一個細長方塊當<b>塔</b>（Anchored）；再插入一個長扁方塊當<b>葉片</b>，大小約 1×16×2，放在塔頂前方，<b>Anchored 也要勾</b>。", tip: "這次用程式轉，所以葉片要錨定（和上週的馬達不同）。" },
      { title: "讓葉片旋轉", body: "在葉片裡新增 Script，打入下方「風車」程式碼。播放，葉片開始轉！", tip: "math.rad(2)＝把 2 度換成電腦用的單位。" },
      { title: "調速度", body: "把 2 改成 5 會轉更快；把 task.wait(0.03) 改成 0.1 會變慢、變卡。找出最順又最快的組合。", tip: "也可以改成 CFrame.Angles(0, math.rad(2), 0) 試試看水平旋轉。" },
      { title: "做電梯平台", body: "插入一個 8×1×8 的方塊當平台，Anchored 勾，放在一棟高台旁邊。", tip: "Tween 移動的零件要 Anchored。" },
      { title: "Tween 電梯", body: "在平台裡新增 Script，打入「電梯」程式碼。播放：平台會慢慢上升 15 格、再下降，一直重複。", tip: "-1 代表無限次，true 代表會倒著走回來。" },
      { title: "換換看 EasingStyle", body: "把 <code>Enum.EasingStyle.Sine</code> 改成 <b>Linear</b>、<b>Bounce</b>、<b>Elastic</b>，感覺有什麼不同？", tip: "先玩模擬器的 Easing 賽跑，再回來改。" },
      { title: "加到跑酷裡", body: "把風車和電梯放進冒險島的風車山丘：玩家要搭電梯上山，再跳過轉動的葉片。", tip: "下週的總專案會用到它們！" }
    ],
    codes: [
      {
        title: "while 迴圈數數", where: "ServerScriptService 裡的 Script",
        code: "local n = 0\n\nwhile true do\n    n = n + 1\n    print(\"第 \" .. n .. \" 次\")\n    task.wait(1)\nend",
        notes: { 1: "做一個變數 n，一開始是 0", 3: "while true do：一直重複做到 end 為止", 4: "n 變成 n+1，也就是加 1", 5: ".. 可以把文字和數字接在一起", 6: "等 1 秒；迴圈裡一定要有 wait，不然電腦會當機", 7: "迴圈的結束" }
      },
      {
        title: "風車葉片", where: "放在葉片零件裡的 Script（葉片要 Anchored）",
        code: "-- 風車葉片持續旋轉\nlocal blade = script.Parent\n\nwhile true do\n    blade.CFrame = blade.CFrame * CFrame.Angles(0, 0, math.rad(2))\n    task.wait(0.03)\nend",
        notes: { 2: "blade＝裝著這支程式的葉片", 4: "一直重複", 5: "CFrame 是位置＋方向；乘上一個「轉 2 度」，就是在原地再多轉 2 度", 6: "每 0.03 秒轉一次，看起來就很順" }
      },
      {
        title: "Tween 電梯", where: "放在平台零件裡的 Script（平台要 Anchored）",
        code: "-- 電梯：上下來回移動\nlocal TweenService = game:GetService(\"TweenService\")\nlocal platform = script.Parent\n\nlocal info = TweenInfo.new(3, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)\nlocal goal = { Position = platform.Position + Vector3.new(0, 15, 0) }\n\nTweenService:Create(platform, info, goal):Play()",
        notes: { 2: "借用 Roblox 的「動畫服務」TweenService", 5: "動畫設定：3 秒、Sine 曲線、頭尾都慢、-1 無限次、true 會倒回來", 6: "目標：比現在的位置高 15 格", 8: "建立動畫並播放" }
      }
    ],
    tasks: {
      green: { title: "會轉的風車", goal: "做一座葉片會一直轉的風車。", hints: ["葉片要 Anchored", "迴圈裡要有 task.wait"], check: ["葉片會持續旋轉", "Output 沒有紅字"] },
      yellow: { title: "上下電梯", goal: "做一個會上下來回的電梯平台，玩家能搭上去。", hints: ["改 Vector3.new(0, 15, 0) 的 15 調高度", "改 TweenInfo 的 3 調速度"], check: ["平台會上下來回", "角色站上去能被載上去"] },
      red: { title: "風車陣＋城門", goal: "三支不同轉速的風車，加上一扇會滑開再關上的城門。", hints: ["每支風車的角度數字不同", "城門用 Tween 改 Position 往旁邊移"], check: ["三支轉速不同", "城門會開關"] }
    },
    bug: {
      intro: "小 Bug 一按播放，Studio 就卡住不動了！他的風車程式少了什麼？",
      code: "local blade = script.Parent\n\nwhile true do\n    blade.CFrame = blade.CFrame * CFrame.Angles(0, 0, math.rad(2))\nend",
      line: 4, lang: "lua",
      explain: "迴圈裡沒有 task.wait，電腦一秒要轉幾百萬次，忙到當機。在第 4 行後面加上 task.wait(0.03)。"
    },
    exit: [
      { q: "while true do … end 的意思是？", o: ["只做一次", "一直重複做", "做 10 次", "等一秒"], a: 1, e: "true 永遠成立，所以一直重複。" },
      { q: "迴圈裡沒有 task.wait 會怎樣？", o: ["轉得很順", "電腦當機", "零件消失", "沒影響"], a: 1, e: "沒有休息，電腦會忙到卡住。" },
      { q: "想讓平台「平滑地」從 A 移到 B，最適合用？", o: ["TweenService", "print", "Touched", "Anchored"], a: 0, e: "TweenService 專門做平滑動畫。" }
    ],
    practice: [
      { type: "predict", q: "把 math.rad(2) 改成 math.rad(10)，風車會？", o: ["轉更快", "轉更慢", "停止", "反轉"], a: 0, e: "每次轉的角度變大，就轉得更快。" },
      { type: "predict", q: "下面程式 Output 第 3 行會印出什麼？\nlocal n = 0\nwhile true do\n  n = n + 1\n  print(n)\n  task.wait(1)\nend", o: ["1", "2", "3", "0"], a: 2, e: "依序印 1、2、3……第 3 行是 3。" },
      { type: "bug", q: "哪一行會讓電腦當機？", code: "local n = 0\nwhile true do\n    n = n + 1\n    print(n)\nend", line: 4, e: "迴圈中缺少 task.wait，應在 print 後加上。" },
      { type: "mc", q: "TweenInfo.new(3, …) 的 3 代表？", o: ["移動 3 格", "動畫花 3 秒", "重複 3 次", "第 3 種曲線"], a: 1, e: "第一個數字是動畫時間（秒）。" },
      { type: "order", q: "把電梯程式排好", lines: ["local TweenService = game:GetService(\"TweenService\")", "local platform = script.Parent", "local info = TweenInfo.new(3, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)", "local goal = { Position = platform.Position + Vector3.new(0, 15, 0) }", "TweenService:Create(platform, info, goal):Play()"] }
    ],
    paper: { title: "生活中的迴圈", prompt: "找出 5 個生活中「一直重複」的東西（例如紅綠燈），寫下它重複做的事和每次間隔多久，再想想要怎麼用 while 迴圈寫出來。" },
    sims: ["loop", "easing"],
    vocab: [
      { t: "while 迴圈", d: "條件成立時一直重複做" },
      { t: "CFrame", d: "零件的位置＋方向" },
      { t: "TweenService", d: "讓東西平滑變化的動畫服務" },
      { t: "EasingStyle", d: "動畫的速度曲線，例如一開始慢、後來快" }
    ],
    teacher: {
      key: ["先讓學生用 print 迴圈看到「一直重複」，再套到風車", "不要省略「沒有 wait 會當機」的示範（可用模擬器展示，不必真的讓電腦當機）", "Tween 先用範本，學生只改數字"],
      pitfalls: [
        { p: "Studio 卡住", f: "迴圈沒有 task.wait；強制停止後補上" },
        { p: "風車整支塔一起轉", f: "程式放錯零件，要放在葉片裡" },
        { p: "電梯不動", f: "確認 Script 在平台裡、Anchored 勾選" },
        { p: "角色在電梯上滑來滑去", f: "上下移動沒問題；水平移動平台建議放慢速度" }
      ],
      prep: ["準備會當機的示範用模擬器畫面", "風車、電梯完成範例"]
    },
    next: "下週是第一階段總專案：整合所有技能，打造你的「天空之城跑酷」！"
  });
})(typeof window !== "undefined" ? window : globalThis);
