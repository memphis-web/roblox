/* W4 零件外觀與貼花（42 週版） */
(function (root) {
  const { EX, PP } = root.K;
  const ER = EX(["SpawnLocation", "Baseplate", "碼頭", { n: "夢想房間", k: "▾" }, { n: "地板", d: 2 }, { n: "後牆", d: 2 }, { n: "窗戶", d: 2 }]);
  const ED = EX(["SpawnLocation", "Baseplate", { n: "夢想房間", k: "▾" }, { n: "後牆", d: 2, k: "▾" }, { n: "Decal", d: 3 }]);
  const room = (selWall, extra = []) => [
    { x: 150, y: 400, w: 320, d: 150, h: 12, c: "#C8A97E", id: "地板" },
    { x: 205, y: 300, w: 300, d: 10, h: 150, c: "#F2E6D0", sel: selWall, id: "後牆" },
    { x: 150, y: 400, w: 12, d: 150, h: 150, c: "#F2E6D0", id: "左牆" }
  ].concat(extra);
  const WP = (o = {}) => PP(Object.assign({ Name: "後牆", Material: "Plastic", Reflectance: "0", Transparency: "0", BrickColor: ["Institutional white", "#F2E6D0"] }, o), ["BrickColor", "Material", "Reflectance", "Transparency", "Name", "Anchored"]);
  const DP = (o = {}) => [{ h: "外觀" }, { n: "Color3", v: "255, 255, 255", sw: "#FFFFFF" }, { n: "ColorMapContent", v: o.map || "" }, { n: "Transparency", v: "0" }, { h: "資料" }, { n: "Face", v: o.face || "Front" }, { n: "Name", v: "Decal" }, { n: "Parent", v: "後牆" }];
  const MYDECALS = [{ n: "海報", c: "#F7D6E0" }, { n: "窗景", c: "#BFE3F0" }, { n: "地圖", c: "#E8D8B0" }];
  (root.WEEKS = root.WEEKS || []).push({
    w: 4, sem: 1, unit: "A 認識 Studio", icon: "🎨", color: "#2E9CCA",
    title: "零件外觀與貼花",
    zone: "小屋村", life: "設計自己的房間",
    story: "碼頭蓋好了，往島上走是一片空地「小屋村」。每個人都要在這裡布置一間夢想房間！今天你是室內設計師：木頭地板、磚頭牆、透明玻璃窗，還要把自己畫的圖做成海報貼在牆上。",
    product: "有顏色、材質、玻璃窗和海報的夢想房間",
    goals: [
      "會用首頁的「顏色」和「材質」下拉選單，也會在屬性改 Color、Material",
      "知道 Transparency（透明度）和 Reflectance（反光）的用途，能做出玻璃窗",
      "會用素材管理器的「匯入」上傳自己畫的圖片，並知道要經過審核",
      "會用兩種方法貼上貼花：從工具箱拖到牆上，或複製素材 ID 貼到 ColorMapContent",
      "會用 Face 決定貼花貼在哪一面"
    ],
    lesson1: [
      { t: "0–5", d: "故事：小屋村的室內設計師" },
      { t: "5–10", d: "模擬器「材質展示轉盤」" },
      { t: "10–30", d: "步驟卡 1–7：房間、顏色、材質、玻璃窗" },
      { t: "30–40", d: "步驟卡 8–11：上傳自己畫的圖（等待審核）" }
    ],
    lesson2: [
      { t: "0–15", d: "步驟卡 12–15：兩種方法貼上海報、改 Face" },
      { t: "15–33", d: "三級任務：🟢 夢想房間 → 🟡 牆上貼海報 → 🔴 地板磁磚 Texture" },
      { t: "33–40", d: "房間參觀＋出口卡＋存檔" }
    ],
    steps: [
      { part: 1, title: "蓋出房間的地板和牆",
        mock: { scene: "baseplate", parts: room(false), explorer: ER, focus: [{ t: "part", id: "地板" }, { t: "part", id: "後牆" }, { t: "explorer", id: "夢想房間" }] },
        acts: [{ d: "打開冒險島，在碼頭旁用區塊做一塊<b>地板</b>（例如 Size 16, 1, 12）", f: 0 }, { d: "再做 2～3 面<b>牆</b>（例如 Size 16, 8, 1）", f: 1 }, { d: "選好全部零件按 <kbd>Ctrl</kbd>+<kbd>G</kbd> 組成模型，Name 改成「夢想房間」", f: 2 }],
        see: "總管裡有一個「夢想房間」，展開後是地板和牆。",
        ifnot: "Ctrl+G 沒反應？也可以按右鍵選「組合成模型」；第 6 週會再詳細學。",
        tip: "留一面牆不要做，方便從外面看進去布置。" },
      { part: 1, title: "換顏色：顏色下拉選單",
        mock: { scene: "baseplate", parts: room(true), drop: "Color", explorer: ER, select: "後牆", focus: [{ t: "explorer", id: "後牆" }, { t: "tool", id: "Color" }, { t: "dd", id: "淺藍" }] },
        acts: [{ d: "選取後牆", f: 0 }, { d: "按首頁 <b>顏色</b> 的小箭頭", f: 1 }, { d: "點一個喜歡的顏色", f: 2 }],
        see: "牆壁換成你選的顏色。",
        ifnot: "整個房間都變色了？你選到的是模型，改在總管展開後點單一面牆。",
        tip: "面板下方的「按一下物件以套用顏色」打開後，可以像油漆刷一樣點哪裡塗哪裡。" },
      { part: 1, title: "換材質：材質下拉選單",
        mock: { scene: "baseplate", parts: room(false), drop: "Material", explorer: ER, select: "地板", focus: [{ t: "tool", id: "Material" }, { t: "dd", id: "厚紙板" }, { t: "dd", id: "材質管理器" }] },
        acts: [{ d: "選取地板，按首頁 <b>材質</b> 的小箭頭", f: 0 }, { d: "點一顆材質球試試看", f: 1 }, { d: "想要更多材質（木材、大理石、草……），按下方的 <b>材質管理器</b>", f: 2 }],
        see: "地板表面出現材質紋路。",
        ifnot: "看不出差別？把視角拉近；有些材質要近看才明顯。",
        tip: "材質管理器左邊有分類：陶瓷、混凝土、布料、金屬、石頭、木材……" },
      { part: 1, title: "在屬性看 Color 和 Material",
        mock: { scene: "baseplate", parts: room(true), explorer: ER, select: "後牆", props: WP({ BrickColor: ["Pastel light blue", "#A8D8F0"], Material: "Brick" }), focus: [{ t: "phead", id: "外觀" }, { t: "prop", id: "BrickColor" }, { t: "prop", id: "Material" }] },
        acts: [{ d: "選取後牆，看屬性的「<b>外觀</b>」分類", f: 0 }, { d: "<b>BrickColor</b>（顏色名稱）", f: 1 }, { d: "<b>Material</b>（材質，例如 Brick 就是磚塊）", f: 2 }],
        see: "剛剛用按鈕改的顏色和材質，都記錄在屬性裡。",
        ifnot: "屬性裡是 Color 不是 BrickColor？兩個都是顏色，Color 用數字表示（紅, 綠, 藍）。",
        tip: "屬性裡的材質名稱是英文：Wood 木材、Brick 磚塊、Glass 玻璃、Neon 霓虹。" },
      { part: 1, title: "做玻璃窗：Transparency",
        mock: { scene: "baseplate", parts: room(false, [{ x: 300, y: 260, w: 80, d: 4, h: 60, c: "#9AD1F5", op: 0.5, sel: true, id: "窗戶" }]), explorer: ER, select: "窗戶", props: WP({ Name: "窗戶", Material: "Glass", Transparency: "0.5", BrickColor: ["Light blue", "#9AD1F5"] }), focus: [{ t: "prop", id: "Material" }, { t: "prop", id: "Transparency" }] },
        acts: [{ d: "在牆前放一塊薄區塊當窗戶，Material 選 <b>Glass</b>（玻璃）", f: 0 }, { d: "<b>Transparency</b> 改成 <code>0.5</code>", f: 1 }],
        see: "窗戶變成半透明，可以看到後面。",
        ifnot: "還是不透明？Transparency 要在 0 到 1 之間，0 完全看得到、1 完全看不到。",
        tip: "玻璃材質要搭配 Transparency 才像真的玻璃。" },
      { part: 1, title: "反光：Reflectance",
        mock: { scene: "baseplate", parts: room(false, [{ x: 180, y: 395, w: 60, d: 40, h: 30, c: "#B0B6BE", sel: true, id: "冰箱" }]), explorer: EX(["Baseplate", { n: "夢想房間", k: "▾" }, { n: "地板", d: 2 }, { n: "後牆", d: 2 }, { n: "窗戶", d: 2 }, { n: "冰箱", d: 2 }]), select: "冰箱", props: WP({ Name: "冰箱", Material: "Metal", Reflectance: "0.4", BrickColor: ["Silver", "#B0B6BE"] }), focus: [{ t: "prop", id: "Reflectance" }] },
        acts: [{ d: "做一台冰箱或鏡子，把 <b>Reflectance</b> 改成 <code>0.4</code>，表面會反射周圍的光", f: 0 }],
        see: "零件表面變得亮亮的、會反光。",
        ifnot: "看不出反光？換個角度看，或搭配 Metal（金屬）材質。",
        tip: "反光太高（例如 1）會像鏡子一樣，看起來可能很奇怪，0.2～0.5 比較自然。" },
      { part: 1, title: "打開素材管理器",
        mock: { scene: "baseplate", parts: room(false), bottom: { type: "assets", rows: [] }, explorer: ER, focus: [{ t: "tool", id: "Assets" }, { t: "am", id: "匯入" }] },
        acts: [{ d: "按首頁最右邊的 <b>素材</b>，下方出現「素材管理器」", f: 0 }, { d: "按素材管理器右上角的 <b>匯入</b>", f: 1 }],
        see: "跳出選擇檔案的視窗。",
        ifnot: "素材管理器沒出現？點最上方 <b>視窗 → 素材管理器</b>。",
        tip: "要上傳的圖片請先存在電腦裡，最好是自己畫的（例如用 Inkscape 畫的作品）。" },
      { part: 1, title: "選擇圖片檔",
        mock: { scene: "baseplate", parts: room(false), bottom: { type: "assets", rows: [] }, dialog: { folder: "圖片", files: [{ n: "我的作品", folder: 1 }, { n: "海報.png", sel: 1 }, { n: "窗景.png" }], filename: "海報.png", type: "圖像 (*.bmp *.gif *.jpeg *.jpg *.png *.tga)" }, explorer: ER, focus: [{ t: "dlg", id: "type" }, { t: "dlg", id: "海報.png" }, { t: "dlg", id: "開啟" }] },
        acts: [{ d: "視窗標題寫「開啟 3D 檔案」沒關係，右下角的檔案類型選 <b>圖像</b>（或「所有支援檔案」）", f: 0 }, { d: "點你的 .png 或 .jpg 圖片", f: 1 }, { d: "按 <b>開啟</b>", f: 2 }],
        see: "下方出現「匯入佇列」，裡面有你的圖片。",
        ifnot: "看不到圖片檔？檔案類型可能是「網格檔案」，改成「圖像」就看得到了。",
        tip: "可以上傳 .png、.jpg、.gif、.tga、.bmp 圖片。" },
      { part: 1, title: "開始匯入",
        mock: { scene: "baseplate", parts: room(false), bottom: { type: "queue", rows: [{ n: "海報.png" }] }, explorer: ER, focus: [{ t: "iq", id: "row:海報.png" }, { t: "iq", id: "開始匯入" }] },
        acts: [{ d: "確認匯入佇列裡是你的圖片", f: 0 }, { d: "按藍色的 <b>開始匯入</b>", f: 1 }],
        see: "狀態變成完成，圖片上傳到你的帳號。",
        ifnot: "出現錯誤？可能是圖片太大或格式不對，換一張 1024 像素以內的 .png 再試。",
        tip: "上傳的圖片會經過 Roblox 審核，通過前可能顯示空白，等幾分鐘就好。" },
      { part: 1, title: "在素材管理器找到貼花",
        mock: { scene: "baseplate", parts: room(false), bottom: { type: "assets", rows: [{ n: "海報", id: "116732775573749", type: "貼花" }, { n: "海報", id: "116732775573748", type: "圖像" }] }, explorer: ER, focus: [{ t: "am", id: "tree:同學帳號" }, { t: "am", id: "row:海報貼花" }] },
        acts: [{ d: "左邊點「道具欄」下的自己帳號", f: 0 }, { d: "同一張圖會出現兩筆：<b>貼花</b>和<b>圖像</b>，貼到牆上用的是「貼花」", f: 1 }],
        see: "清單裡有你剛上傳的「海報」。",
        ifnot: "清單沒有？按右上角的重新整理圖示，或等審核完成。",
        tip: "每張圖都有自己的編號（素材 ID），下一張卡的方法二會用到。" },
      /* ---------- 第 2 節 ---------- */
      { part: 2, title: "方法一：從工具箱拖到牆上",
        mock: { scene: "baseplate", parts: room(true), dock: { type: "toolbox", tab: "物品庫", lib: "我的貼花", items: MYDECALS }, explorer: ER, focus: [{ t: "tb:tab", id: "物品庫" }, { t: "tb", id: "lib" }, { t: "tb", id: "海報" }] },
        acts: [{ d: "按首頁的 <b>工具箱</b>，切到 <b>物品庫</b> 分頁", f: 0 }, { d: "下拉選單選 <b>我的貼花</b>", f: 1 }, { d: "把「海報」縮圖<b>拖到牆面上</b>放開", f: 2 }],
        see: "海報出現在你放開的那一面牆上，總管的牆底下多了一個 Decal。",
        ifnot: "貼到地板上了？按 Ctrl+Z 復原，放開滑鼠時要對準牆面。",
        tip: "這是最快的方法，Studio 會自動建立 Decal 並設定好圖片。" },
      { part: 2, title: "方法二①：插入 Decal",
        mock: { scene: "baseplate", parts: room(true), explorer: ER, plus: "後牆", select: "後牆", insert: { at: [440, 150] }, focus: [{ t: "plus" }, { t: "ins", id: "Decal" }] },
        acts: [{ d: "滑鼠移到總管的「後牆」，按名字旁邊的 <b>⊕</b>", f: 0 }, { d: "在「3D 介面」找到 <b>Decal</b> 點一下", f: 1 }],
        see: "後牆底下多了一個 Decal，牆上暫時是空白的。",
        ifnot: "清單太長找不到？在最上面的「搜尋物件」打 Decal。",
        tip: "Decal 一定要放在零件「裡面」（當它的子物件），才知道要貼在哪裡。" },
      { part: 2, title: "方法二②：複製素材 ID",
        mock: { scene: "baseplate", parts: room(false), dock: { type: "toolbox", tab: "物品庫", lib: "我的貼花", items: MYDECALS, ctx: "海報" }, explorer: ED, focus: [{ t: "tb", id: "海報" }, { t: "tb", id: "ctx:複製素材 ID" }] },
        acts: [{ d: "在工具箱「我的貼花」的海報縮圖上按<b>右鍵</b>", f: 0 }, { d: "選 <b>複製素材 ID</b>", f: 1 }],
        see: "素材編號已經複製好了（看不到變化是正常的）。",
        ifnot: "右鍵沒有選單？確認是在縮圖上按右鍵。",
        tip: "素材 ID 是一串很長的數字，每張圖都不一樣。" },
      { part: 2, title: "方法二③：貼到 ColorMapContent",
        mock: { scene: "baseplate", parts: room(false, [{ x: 300, y: 260, w: 90, d: 2, h: 70, c: "#F7D6E0", id: "海報" }]), explorer: ED, select: "Decal", selClass: "Decal", props: DP({ map: "rbxassetid://1167327755…" }), focus: [{ t: "explorer", id: "Decal" }, { t: "prop", id: "ColorMapContent" }] },
        acts: [{ d: "在總管點剛剛插入的 <b>Decal</b>", f: 0 }, { d: "點屬性「外觀」裡 <b>ColorMapContent</b> 右邊的欄位，變成文字框後按 <kbd>Ctrl</kbd>+<kbd>V</kbd> 貼上，按 <kbd>Enter</kbd>", f: 1 }],
        see: "欄位顯示 rbxassetid:// 加上一串數字，牆上出現海報。",
        ifnot: "貼上後沒有圖？確認貼的是「貼花」的 ID；剛上傳的圖可能還在審核，等幾分鐘。",
        tip: "新版 Studio 的貼花圖片屬性叫 ColorMapContent，舊影片裡叫 Texture。" },
      { part: 2, title: "用 Face 決定貼在哪一面",
        mock: { scene: "baseplate", parts: room(false, [{ x: 300, y: 260, w: 90, d: 2, h: 70, c: "#F7D6E0", id: "海報" }]), explorer: ED, select: "Decal", selClass: "Decal", props: DP({ map: "rbxassetid://1167327755…", face: "Back" }), focus: [{ t: "phead", id: "資料" }, { t: "prop", id: "Face" }] },
        acts: [{ d: "海報貼到牆的背面看不到？在屬性「<b>資料</b>」分類", f: 0 }, { d: "把 <b>Face</b> 改成 Front、Back、Left、Right、Top 或 Bottom 試試看", f: 1 }],
        see: "海報換到你要的那一面。",
        ifnot: "每一面都試過還是看不到？檢查 Decal 是不是放在正確的牆底下。",
        tip: "Front＝前面、Back＝後面、Top＝上面、Bottom＝底面、Left／Right＝左右。" },
      { part: 2, tier: "g", title: "🟢 夢想房間",
        mock: { scene: "baseplate", parts: room(false, [{ x: 300, y: 260, w: 80, d: 4, h: 60, c: "#9AD1F5", op: 0.5, id: "窗戶" }, { x: 380, y: 395, w: 70, d: 40, h: 26, c: "#7A4E3A", id: "床" }]), explorer: ER, focus: [{ t: "part", id: "窗戶" }, { t: "part", id: "床" }] },
        acts: [{ d: "房間至少有 1 扇玻璃窗（Glass＋Transparency）", f: 0 }, { d: "至少 3 種材質、2 種顏色，加 1 件家具，最後蓋上<b>屋頂</b>（下週測試會用到）", f: 1 }],
        see: "一間有窗戶、有家具、配色好看的房間。",
        ifnot: "配色亂亂的？選 2～3 個主要顏色就好。",
        tip: "記得把新零件也放進「夢想房間」模型裡（在總管拖曳進去）。" },
      { part: 2, tier: "y", title: "🟡 牆上貼自己畫的海報",
        mock: { scene: "baseplate", parts: room(false, [{ x: 300, y: 260, w: 90, d: 2, h: 70, c: "#F7D6E0", id: "海報", decal: "pic" }]), dock: { type: "toolbox", tab: "物品庫", lib: "我的貼花", items: MYDECALS }, explorer: ED, focus: [{ t: "tb", id: "海報" }, { t: "part", id: "海報" }] },
        acts: [{ d: "上傳自己畫的圖片", f: 0 }, { d: "用方法一或方法二貼到牆上，Face 調到正確的一面", f: 1 }],
        see: "牆上掛著你自己的作品。",
        ifnot: "審核還沒通過？先用方法做好 Decal，下週打開就會出現。",
        tip: "只上傳自己畫的或可以使用的圖片，不要用卡通人物或別人的照片。" },
      { part: 2, tier: "r", title: "🔴 地板磁磚：Texture",
        mock: { scene: "baseplate", parts: room(false), explorer: ER, plus: "地板", select: "地板", insert: { at: [440, 150], search: "Texture" }, focus: [{ t: "plus" }, { t: "ins", id: "Texture" }] },
        acts: [{ d: "在總管「地板」按 <b>⊕</b>", f: 0 }, { d: "搜尋並插入 <b>Texture</b>，ColorMapContent 貼上磁磚圖案的 ID，Face 選 Top", f: 1 }],
        see: "地板鋪滿一格一格重複的磁磚。",
        ifnot: "磁磚太大或太小？調整 Texture 的 StudsPerTileU 和 StudsPerTileV（一塊磁磚佔幾個磚塊）。",
        tip: "Decal 只貼一張；Texture 會像磁磚一樣重複鋪滿整個面。" }
    ],
    codes: [],
    tasks: {
      green: { title: "夢想房間", goal: "用顏色、材質、透明度布置一間有玻璃窗和家具的房間。", hints: ["窗戶：Glass＋Transparency 0.5", "顏色挑 2～3 個主色"], check: ["地板、至少 2 面牆和屋頂", "至少 3 種材質", "至少 2 種顏色", "1 扇玻璃窗", "儲存到 Roblox 並下載複本"] },
      yellow: { title: "牆上貼海報", goal: "上傳自己畫的圖，用貼花貼在牆上。", hints: ["素材 → 匯入 → 檔案類型選圖像", "方法一：工具箱物品庫拖到牆上"], check: ["圖片已上傳", "Decal 在正確的牆底下", "Face 在看得到的一面"] },
      red: { title: "地板磁磚", goal: "用 Texture 做出重複鋪滿的磁磚地板。", hints: ["Texture 也用 ColorMapContent 放圖", "StudsPerTileU／V 控制一塊磁磚的大小"], check: ["Texture 在地板底下", "Face 是 Top", "磁磚大小適中"] }
    },
    bug: {
      intro: "小 Bug 想做一扇「看得到外面」的玻璃窗，結果窗戶完全看不見了。他的哪一行設定有問題？",
      code: "Name = 窗戶\nMaterial = Glass\nTransparency = 1\nCanCollide = true\nAnchored = true",
      line: 3, lang: "text",
      explain: "Transparency 1 是完全透明（看不見）；玻璃窗用 0.3～0.6 才會看得到窗戶又能看到外面。"
    },
    exit: [
      { q: "想做一扇半透明的玻璃窗，哪一組設定最適合？", o: ["Material Glass＋Transparency 0.5", "Material Neon＋Transparency 0", "Material Glass＋Transparency 1", "Material Wood＋Reflectance 1"], a: 0, e: "玻璃材質配上 0.5 左右的透明度最像窗戶。" },
      { q: "新版 Studio 裡，Decal 要放圖片的屬性叫什麼？", o: ["Texture", "Face", "Material", "ColorMapContent"], a: 3, e: "新版叫 ColorMapContent，貼上素材 ID 即可。" },
      { q: "海報貼在牆的背面，從房間裡看不到。要改 Decal 的哪個屬性？", o: ["Transparency", "Face", "Color3", "Name"], a: 1, e: "Face 決定貼在零件的哪一面。" }
    ],
    practice: {
      basic: [
        { type: "click", q: "想用材質管理器挑更多材質。打開材質下拉後，要點圖上哪裡？", mock: { scene: "baseplate", parts: room(false), drop: "Material", explorer: ER }, ans: { t: "dd", id: "材質管理器" }, e: "材質面板最下面的「材質管理器」。" },
        { type: "tf", q: "上傳到 Roblox 的圖片要經過審核，通過前可能看不到。", a: true, e: "所有上傳的圖片都會被審核。" },
        { type: "match", q: "把屬性和用途配對", pairs: [["Transparency", "透明度"], ["Reflectance", "反光程度"], ["Material", "材質"], ["Face", "貼花貼在哪一面"]] }
      ],
      advanced: [
        { type: "click", q: "想把圖片上傳到 Roblox。打開素材管理器後，要按圖上哪個按鈕？", mock: { scene: "baseplate", parts: room(false), bottom: { type: "assets", rows: [] }, explorer: ER }, ans: { t: "am", id: "匯入" }, e: "素材管理器右上角的「匯入」。" },
        { type: "predict", q: "選檔視窗裡只看到資料夾，看不到自己的 .png 圖片，最可能的原因是？", o: ["圖片壞了", "右下角的檔案類型選成「網格檔案」", "電腦沒有網路", "Studio 不能上傳圖片"], a: 1, e: "網格檔案只顯示 3D 模型，改成「圖像」或「所有支援檔案」。" },
        { type: "mc", q: "小美要把同一張花朵圖案鋪滿整片地板，用哪一種比較適合？", o: ["Decal，只會貼一張", "Texture，會重複鋪滿", "Transparency", "SpawnLocation"], a: 1, e: "Texture 會像磁磚一樣重複。" }
      ],
      challenge: [
        { type: "order", q: "排出「上傳圖片並用方法一貼到牆上」的順序", lines: ["首頁按「素材」打開素材管理器", "按「匯入」，檔案類型選圖像", "選圖片按開啟，再按「開始匯入」", "工具箱 → 物品庫 → 我的貼花", "把貼花縮圖拖到牆面上"] },
        { type: "mc", q: "用方法二插入 Decal 後，牆上一片空白。下面哪一個「不是」可能的原因？", o: ["ColorMapContent 還沒貼上素材 ID", "圖片還在審核中", "Face 設在看不到的那一面", "牆的 Anchored 有打勾"], a: 3, e: "Anchored 只管會不會掉下來，和貼花顯示無關。" },
        { type: "mc", q: "為什麼上傳的圖片最好是自己畫的？", o: ["因為別人的圖片檔案比較大", "尊重著作權，也比較容易通過審核", "自己畫的才能用 .png", "Roblox 只收手繪圖"], a: 1, e: "使用別人的角色或照片可能侵犯著作權，也可能審核不通過。" }
      ]
    },
    paper: { title: "房間設計配色表", prompt: "畫出夢想房間的平面圖，標出每樣東西用的顏色和材質（例如：地板＝木材、窗戶＝玻璃＋透明度 0.5），並設計一張要上傳的海報草稿。" },
    sims: ["material"],
    vocab: [
      { t: "Material（材質）", d: "零件表面的質感：木材、磚塊、玻璃、霓虹……" },
      { t: "Transparency", d: "透明度：0 看得到、1 看不到" },
      { t: "Reflectance", d: "反光程度：0～1" },
      { t: "素材管理器", d: "管理和上傳圖片、聲音、模型的地方" },
      { t: "Decal（貼花）", d: "貼在零件某一面的一張圖片" },
      { t: "ColorMapContent", d: "新版 Decal、Texture 放圖片的屬性" },
      { t: "Face", d: "貼花貼在零件的哪一面" },
      { t: "Texture", d: "像磁磚一樣重複鋪滿的圖片" }
    ],
    selfstudy: { mins: "80", need: "冒險島_座號，以及一張自己畫的圖片（.png 或 .jpg）" },
    teacher: {
      key: [
        "顏色與材質兩種改法：首頁下拉選單（直覺）與屬性外觀區（精準），兩者會同步",
        "素材管理器的「匯入」使用新的匯入佇列，選檔視窗標題雖寫「開啟 3D 檔案」，檔案類型可選「圖像」",
        "同一張圖上傳後會出現「貼花」與「圖像」兩筆；貼花用方法一拖曳最簡單",
        "方法二：⊕ 插入 Decal → 工具箱右鍵「複製素材 ID」→ 貼到 ColorMapContent（點下去是文字框）",
        "圖片需經審核；請學生上傳自己的作品，可與 Inkscape 課程的作品結合"
      ],
      pitfalls: [
        { p: "選檔時看不到圖片", f: "右下角檔案類型改成「圖像」或「所有支援檔案」" },
        { p: "貼上 ID 後沒有圖", f: "確認是貼花 ID；可能仍在審核，下週再看" },
        { p: "海報貼到看不到的面", f: "調整 Decal 的 Face" },
        { p: "顏色套到整個模型", f: "選取的是模型，請在總管展開後選單一零件" },
        { p: "學生想上傳卡通人物圖片", f: "說明著作權與審核，改用自己畫的圖" }
      ],
      prep: ["請學生先準備自己畫的圖片（可用 Inkscape 課程作品）", "準備一張示範用的磁磚圖案並先上傳到教師帳號", "列印房間設計配色表"]
    },
    next: "下週：按下播放，房子的屋頂竟然掉下來了？學會固定、碰撞與測試，當個建築檢查員！"
  });
})(typeof window !== "undefined" ? window : globalThis);
