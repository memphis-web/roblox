/* Roblox Studio 繁體中文介面示意圖產生器（網頁與投影片共用）
   依老師提供的教室電腦截圖（2026 年 12 月 13 日）重新繪製：選單、測試控制、分頁工具列、總管、屬性、
   地形編輯器、工具箱、素材管理器、匯入佇列、插入物件、程式編輯器、範本畫面。這是示意圖，不是截圖。 */
(function (root) {
  const W = 960, H = 560;
  const C = { bar: "#1F1F1F", mez: "#2A2A2A", panel: "#252526", line: "#3C3C3C", text: "#E6E6E6", mute: "#9DA5B4", off: "#6E6E73", accent: "#3B8EEA", hi: "#FF3B30", sel: "#00A2FF", blue: "#3B6CF6" };
  const FONT = `"Noto Sans CJK TC","Microsoft JhengHei","PingFang TC",Arial,sans-serif`;
  const MONO = `"Noto Sans Mono CJK TC",Consolas,"Courier New",monospace`;

  /* ---------- 選單（名稱、快捷鍵、旗標：c＝打勾、x＝灰色、s＝子選單；"-"＝分隔線） ---------- */
  const MENUS = ["File", "Edit", "View", "Plugins", "TestMenu", "Window", "Help"];
  const M = (s) => s.split("|").map(x => x === "-" ? "-" : (([n, k = "", f = ""]) => [n, k, f])(x.split("~")));
  const MENU_ITEMS = {
    File: M("新增~Ctrl+N|從檔案開啟~Ctrl+O|從 Roblox 開啟~Ctrl+Shift+O|Recent~~s|-|關閉地點~Ctrl+F4|-|匯入~Ctrl+M|匯入 Roblox 模型|匯出為 .obj|匯出為 glTF|-|儲存到 Roblox|儲存至 Roblox 並附上備註~Ctrl+Alt+S|儲存至 Roblox 為|-|發佈~Alt+P|發佈為|管理受眾|-|下載複本|-|體驗設定|虛擬人偶設定|開啟設定|-|Studio 設定~Alt+S|Beta 測試功能|自訂捷徑|-|開啟自動存檔|-|關於 Roblox Studio|-|結束"),
    Edit: M("復原~Ctrl+Z|重做~Ctrl+Y|-|剪下~Ctrl+X|複製~Ctrl+C|貼上~Ctrl+V|貼入~Ctrl+Shift+V|在原位置貼上|在原位置貼入|重複~Ctrl+D|刪除~刪除鍵 (Del)|-|Group~~s|取消組合~Ctrl+U|Lock~~s|全部解鎖|Anchor~~s|全選~Ctrl+A|-|轉換成套件~~x|取得最新版套件~~x|-|儲存為預設 Instance~~x|-|格式化文件|格式化選取內容~Alt+Shift+F"),
    View: M("放大~Ctrl+=|縮小~Ctrl+-|全螢幕~F11|-|顯示檢視選擇器~~c|顯示風向|Show Grid~~s|顯示網格材質|顯示線框圖成像|顯示 UI~~c|-|顯示接合~Alt+W|顯示限制式詳細資料~Alt+D|-|展開指令碼項目~Ctrl+E|摺疊指令碼項目~Ctrl+Shift+E|切換註解~Ctrl+/|-|螢幕擷取畫面|-|靜音"),
    Plugins: M("管理外掛程式|外掛程式資料夾|-|儲存為本機外掛程式~~x|發布為外掛程式~~x"),
    TestMenu: M("Start Test Session~~s|-|Device Simulator|控制器模擬器|玩家模擬器|-|Debug Error~~s|重新載入指令碼~Ctrl+R~x|-|切換用戶端／伺服器檢視~~x|顯示用戶端視角~~x|顯示／隱藏伺服器視角~~x|新增用戶端~~x|-|暫停~~x|暫停用戶端/伺服器~~x|-|停止~Shift+F5~x|結束作業~~x|離開團隊測試~~x|退出用戶端~~x"),
    Window: M("工具箱~~c|屬性~~c|總管~Alt+X~c|輸出~~c|版本歷史紀錄|活動歷史紀錄|素材管理器|插入物件|-|3D~~s|Avatar~~s|Collaboration~~s|Debug~~s|Input~~s|Localization~~s|Performance Summary~~s|Script~~s|-|重置佈局"),
    Help: M("文件|教學|開發者論壇|-|啟動 Studio 導覽|-|開啟紀錄資料夾"),
    Test: M("測試|在此測試|執行|團隊測試|伺服器與客戶端")
  };
  /* 右鍵快選功能表（依截圖；「對其被拖曳物件」為 Studio 原文用字） */
  const CTX = [["剪下", "Ctrl+X"], ["複製", "Ctrl+C"], ["複製為", "▸"], ["貼上", "Ctrl+V"], ["貼入", "Ctrl+Shift+V"], ["在原位置貼上"], ["在原位置貼入"], ["重複", "Ctrl+D"], ["刪除", "刪除鍵 (Del)"], "-",
    ["組合成模型", "Ctrl+G"], ["組合成資料夾", "Ctrl+Alt+G"], ["取消組合", "Ctrl+U"], ["聯集", "Ctrl+Shift+G"], ["交錯", "Ctrl+Shift+I"], ["取消", "Ctrl+Shift+N"], ["分離", "Ctrl+Shift+U"],
    ["Generate", "▸"], ["選擇父項目"], ["選擇子系"], ["縮放為", "F"], ["顯示方向顯示器"], ["對其被拖曳物件", "", 1], "-",
    ["選擇連線方式", "Alt+C"], ["選擇連線 0", "Alt+1"], ["選擇連線 1", "Alt+2"], ["交換 Attachment"], "-",
    ["插入 Part"], ["插入物件……", "Ctrl+I"], "-",
    ["轉換成套件"], ["發佈到套件"], ["復原對套件的變更"], ["取得最新版套件"], ["檢視指令碼變更……"], ["套件詳細資料"], ["全部更新"], ["比較套件版本"], "-", ["說明"]];
  const CTX_OFF = ["顯示方向顯示器", "選擇連線方式", "選擇連線 0", "選擇連線 1", "交換 Attachment", "發佈到套件", "復原對套件的變更", "取得最新版套件", "檢視指令碼變更……", "套件詳細資料", "全部更新", "比較套件版本", "說明"];
  const TABS = ["Home", "Avatar", "UI", "Script", "Model", "Plugins"];
  const ZH = { File: "檔案", Edit: "編輯", View: "檢視", Plugins: "外掛程式", TestMenu: "測試", Window: "視窗", Help: "說明",
    Home: "首頁", Avatar: "虛擬人偶", UI: "UI", Script: "指令碼", Model: "模型",
    Select: "選擇", Move: "移動", Scale: "縮放", Rotate: "旋轉", Transform: "變形", Geometry: "幾何",
    Part: "零件", Terrain: "地形", Character: "角色", GUI: "GUI", NewScript: "指令碼", Import: "匯入",
    Material: "材質", Color: "顏色", Group: "群組", Lock: "鎖定", Anchor: "固定",
    Explorer: "總管", Properties: "屬性", Toolbox: "工具箱", Assets: "素材",
    Pivot: "軸點", Reset: "重置", Effects: "效果", Attachment: "附件", Constraints: "限制式", Joints: "接合", Texture: "Texture", Align: "對齊",
    Union: "聯集", Intersect: "交錯", Separate: "分離", Negate: "取消",
    AvSettings: "設定", Rig: "角色", Setup: "設定", Accessory: "飾品", AutoAnim: "自適應動畫", UGC: "UGC 驗證", AnimEditor: "影片編輯器", Graph: "圖表編輯工具",
    Frame: "框架", Label: "標籤", Input: "輸入", Look: "外觀", Layout: "配置", UIConstraint: "限制式", StyleEditor: "樣式編輯器",
    Back: "返回", Forward: "轉寄", Format: "格式", Find: "尋找", GoTo: "前往指定行", Command: "指令", Output: "輸出",
    Breakpoint: "斷點", CallStack: "呼叫堆疊", Watch: "監看", Analysis: "分析", ScriptActivity: "指令碼活動" };
  const zh = k => ZH[k] || k;
  const BASE = ["Select", "Move", "Scale", "Rotate", "Transform"];
  const TOOLS = {
    Home: [BASE, ["Geometry", "Snap"], ["Part", "Terrain", "Character", "GUI", "NewScript", "Import"], ["Material", "Color", "Group", "Lock", "Anchor"], ["Explorer", "Properties", "Toolbox", "Assets"]],
    Avatar: [BASE, ["Geometry", "Snap"], ["AvSettings"], ["Rig", "Setup", "Accessory", "AutoAnim", "UGC"], ["AnimEditor", "Graph"]],
    UI: [["GUI", "Frame", "Label", "Input", "Look", "Layout", "UIConstraint"], ["StyleEditor"]],
    Script: [["Back", "Forward"], ["NewScript"], ["Format", "Find", "GoTo"], ["Command", "Output"], ["Breakpoint", "CallStack", "Watch"], ["Analysis", "ScriptActivity"]],
    Model: [BASE, ["Geometry", "Snap"], ["Pivot", "Reset"], ["Part", "Effects"], ["Attachment", "Constraints", "Joints"], ["Material", "Color", "Texture", "Group", "Lock", "Anchor"], ["Align"], ["Union", "Intersect", "Separate", "Negate"]],
    Plugins: []
  };
  const DROPTOOLS = ["Geometry", "Part", "GUI", "NewScript", "Material", "Color", "Group", "Lock", "Anchor", "Pivot", "Effects", "Attachment", "Constraints", "Joints"];
  /* 工具按鈕的下拉選單 */
  const DROPS = {
    Part: ["區塊", "球體", "楔形", "角落楔體", "圓柱"],
    Effects: ["橫樑", "爆炸", "火焰", "醒目標示", "粒子發射器", "煙霧", "閃光", "軌跡", "點光源", "聚光燈", "表面光源"],
    Group: ["組合成模型", "組合成資料夾"], NewScript: ["指令碼", "本機指令碼", "模組指令碼"], Attachment: ["接點", "骨骼"], Joints: ["接合", "沒有碰撞"],
    Lock: { toggle: "按下物件以鎖定" }, Anchor: { toggle: "按一下物件以固定" }, Pivot: { check: "貼齊" }
  };
  const MATS = [["混凝土", "#8A8A8A"], ["玄武岩", "#3D3D3D"], ["磚塊", "#B5523B"], ["厚紙板", "#C99A6B"], ["毛毯", "#B9B9C9"], ["陶瓷磚塊", "#D8D2C4"], ["陶土屋瓦", "#D9662E"], ["鵝卵石", "#857A58"], ["塑膠", "#9A9A9A"]];
  const SERVICES = ["Players", "Lighting", "MaterialService", "ReplicatedFirst", "ReplicatedStorage", "ServerScriptService", "ServerStorage", "StarterGui", "StarterPack", "StarterPlayer", "Teams", "SoundService", "TextChatService"];
  const TEMPLATES = ["Baseplate", "Classic Baseplate", "Flat Terrain", "Platformer", "Laser Tag", "[Studio Beta]…", "UGC Homestore", "FPS System", "Racing", "Classic Obby"];
  const TPL_COL = { "Baseplate": "#8FA3BF", "Classic Baseplate": "#8D8580", "Flat Terrain": "#6FA54A", "Platformer": "#2FB5A0", "Laser Tag": "#B8C8DC", "[Studio Beta]…": "#2A3E78", "UGC Homestore": "#BFE3F0", "FPS System": "#7A5CC8", "Racing": "#3A5F8F", "Classic Obby": "#C9D4E8" };
  const START = ["新體驗", "近期", "首頁", "體驗", "範本", "封存"];
  const TERR_TOOLS = { 建立: ["匯入", "產生", "清除"], 編輯: ["選擇", "變形", "填滿", "海平面", "繪製", "雕刻", "平滑", "上色", "平地化"] };
  /* 工具圖示：直接畫向量圖形（避免轉成圖片時 emoji 無法顯示） */
  function icon(name, cx, cy) {
    const st = `fill="none" stroke="#E6E6E6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"`;
    const P = d => `<path d="${d}" ${st}/>`;
    const at = (d) => `<g transform="translate(${cx - 8},${cy - 8})">${d}</g>`;
    switch (name) {
      case "Select": return at(`<path d="M3 1 L3 14 L6.5 10.5 L9 15 L11 14 L8.6 9.6 L13 9.6 Z" fill="#E6E6E6"/>`);
      case "Move": return at(P("M8 1 V15 M1 8 H15 M8 1 L5.5 3.5 M8 1 L10.5 3.5 M8 15 L5.5 12.5 M8 15 L10.5 12.5 M1 8 L3.5 5.5 M1 8 L3.5 10.5 M15 8 L12.5 5.5 M15 8 L12.5 10.5"));
      case "Scale": return at(P("M2 6 V2 H6 M10 14 H14 V10 M2 2 L14 14") + `<rect x="5" y="5" width="6" height="6" ${st}/>`);
      case "Rotate": return at(P("M13 8 A5 5 0 1 1 8 3 M8 3 L10.5 1 M8 3 L10.5 5.2"));
      case "Part": return at(P("M2 5 L8 2 L14 5 L14 11 L8 14 L2 11 Z M2 5 L8 8 L14 5 M8 8 V14"));
      case "Color": return at(`<circle cx="5" cy="6" r="3.2" fill="#E63946"/><circle cx="11" cy="6" r="3.2" fill="#2E9CCA"/><circle cx="8" cy="11" r="3.2" fill="#FFC93C"/>`);
      case "Material": return at(P("M2 2 H14 V14 H2 Z M2 6 H14 M2 10 H14 M6 2 V6 M10 6 V10 M6 10 V14"));
      case "Group": return at(`<rect x="1.5" y="1.5" width="8" height="8" ${st}/><rect x="6.5" y="6.5" width="8" height="8" ${st}/>`);
      case "Lock": return at(`<rect x="3" y="7" width="10" height="7" rx="1.5" ${st}/>` + P("M5 7 V5 A3 3 0 0 1 11 5 V7"));
      case "Anchor": return at(P("M8 4 V14 M4 7 H12 M2.5 10 A5.5 5.5 0 0 0 13.5 10") + `<circle cx="8" cy="2.6" r="1.6" ${st}/>`);
      case "Terrain": return at(P("M1 14 L6 5 L9 10 L11 7 L15 14 Z"));
      case "Toolbox": return at(`<rect x="1.5" y="5" width="13" height="9" rx="1.5" ${st}/>` + P("M6 5 V3 H10 V5 M1.5 9 H14.5"));
      case "Transform": return at(`<rect x="2" y="2" width="12" height="12" ${st}/>` + P("M2 2 L5 5 M14 2 L11 5 M2 14 L5 11 M14 14 L11 11"));
      case "Geometry": return at(P("M8 1.5 L14 5 L14 11 L8 14.5 L2 11 L2 5 Z M8 8 L8 14.5 M8 8 L14 5 M8 8 L2 5"));
      case "Character": case "Rig": return at(`<circle cx="8" cy="3.5" r="2.2" ${st}/>` + P("M3 7 H13 M8 6 V11 M8 11 L5 15 M8 11 L11 15"));
      case "GUI": case "Frame": return at(`<rect x="1.5" y="2.5" width="13" height="11" rx="1.5" ${st}/>` + P("M1.5 5.5 H14.5"));
      case "Import": return at(P("M2 5 L8 2 L14 5 V11 L8 14 L2 11 Z M8 5 V11 M5.5 8.5 L8 11 L10.5 8.5"));
      case "Assets": return at(`<rect x="1.5" y="3" width="10" height="10" rx="1" ${st}/><rect x="4.5" y="1" width="10" height="10" rx="1" ${st}/>`);
      case "Union": return at(`<circle cx="6" cy="8" r="4.5" ${st}/><circle cx="10" cy="8" r="4.5" ${st}/>`);
      case "Negate": return at(`<rect x="2" y="2" width="12" height="12" rx="1" stroke-dasharray="2 2" ${st}/>`);
      case "NewScript": case "Script": case "LocalScript": return at(`<rect x="3" y="1.5" width="10" height="13" rx="1.5" ${st}/>` + P("M5.5 5 H10.5 M5.5 8 H10.5 M5.5 11 H8.5"));
      case "Explorer": return at(P("M2 2 H6 M4 2 V14 M4 6 H9 M4 10 H9 M4 14 H9") + `<rect x="9" y="4" width="5" height="4" ${st}/><rect x="9" y="8" width="5" height="4" ${st}/>`);
      case "Properties": return at(`<rect x="2" y="1.5" width="12" height="13" rx="1.5" ${st}/>` + P("M4.5 5 H11.5 M4.5 8 H11.5 M4.5 11 H9"));
      case "Output": return at(P("M2 3 H14 M2 7 H14 M2 11 H10"));
      default: return at(`<rect x="2.5" y="2.5" width="11" height="11" rx="2.5" ${st}/>` + P("M5.5 8 H10.5"));
    }
  }


  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family='${o.mono ? MONO : FONT}' font-size="${o.s || 12}" fill="${o.c || C.text}"${o.b ? ' font-weight="700"' : ""}${o.a ? ` text-anchor="${o.a}"` : ""}>${esc(s)}</text>`;
  const r = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${o.rx ? ` rx="${o.rx}"` : ""} fill="${f}"${o.s ? ` stroke="${o.s}" stroke-width="${o.sw || 1}"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}/>`;
  const chk = (x, y, on, c = C.accent) => r(x, y, 13, 13, on ? c : "#1E1E1E", { rx: 2, s: "#888" }) + (on ? `<path d="M${x + 3} ${y + 6.5} L${x + 5.5} ${y + 9.5} L${x + 10} ${y + 3.5}" fill="none" stroke="#fff" stroke-width="2"/>` : "");
  const caret = (x, y) => `<polygon points="${x},${y} ${x + 7},${y} ${x + 3.5},${y + 4}" fill="#CFCFCF"/>`;
  const ERRLINE = /error|錯誤|Expected|attempt to|is not a valid member|nil/i;

  /* ---------- 版面與目標座標 ---------- */
  function layout(spec) {
    const L = { rects: {} }, R = L.rects;
    const tab = spec.tab || "Home";
    let x = 10;
    MENUS.forEach(m => { const w = zh(m).length * 13 + 16; R["menu:" + m] = [x, 4, w, 18]; x += w; });
    R["testmode"] = [8, 32, 86, 24]; R["play"] = [98, 32, 26, 24]; R["pause"] = [126, 32, 26, 24]; R["stop"] = [156, 32, 26, 24];
    x = 300; TABS.forEach(tb => { const w = Math.max(44, zh(tb).length * 13 + 24); R["tab:" + tb] = [x, 32, w, 22]; x += w + 4; });
    x = 8; (TOOLS[tab] || []).forEach(g => { g.forEach(tl => { const w = tl === "Snap" ? 84 : Math.max(34, zh(tl).length * 10 + 10) + (DROPTOOLS.includes(tl) ? 6 : 0); R["tool:" + tl] = [x, 60, w, 38]; x += w + 1; }); x += 7; });
    const keys = Object.keys(R).filter(k => k.startsWith("tool:")), endX = x;
    if (endX > W - 6) { const f = (W - 14) / (endX - 8); keys.forEach(k => { const rc = R[k]; R[k] = [8 + (rc[0] - 8) * f, rc[1], rc[2] * f, rc[3]]; }); }
    if (spec.scene === "start" || spec.scene === "templates") { startLayout(L, spec); return L; }
    // 下方面板（輸出／素材管理器／匯入佇列）
    const bot = spec.bottom ? 200 : spec.output ? 96 : 0;
    const dock = spec.dock ? 282 : 0;
    L.view = [18 + dock, 100, 672 - dock, H - 100 - bot];
    L.dock = dock ? [18, 100, dock, H - 100] : null;
    L.bot = bot ? [18 + dock, H - bot, 672 - dock, bot] : null;
    if (spec.output && !spec.bottom) R["output"] = L.bot;
    ["Assistant", "工具箱", "地形編輯器", "對齊工具"].forEach((n, i) => { R["side:" + n] = [1, [104, 176, 228, 304][i], 16, [66, 46, 70, 58][i]]; });
    // 總管與屬性
    const expH = spec.expH || (spec.props ? 220 : H - 100);
    L.exp = [690, 100, 270, expH];
    R["expsearch"] = [694, 124, 262, 18];
    (spec.explorer || []).forEach((it, i) => { if (!R["explorer:" + it.n]) R["explorer:" + it.n] = [694, 146 + i * 19, 262, 18]; });
    if (spec.plus) { const rc = R["explorer:" + spec.plus]; if (rc) { const it = spec.explorer.find(e => e.n === spec.plus); const tx = rc[0] + 6 + (it.d || 0) * 14 + textW((it.k ? it.k + " " : "") + it.n, 12) + 6; R["plus"] = [tx, rc[1] + 2, 14, 14]; } }
    if (spec.props) {
      const py = 100 + expH; L.props = [690, py, 270, H - py];
      R["filter"] = [694, py + 24, 262, 18];
      let rows = spec.props; if (spec.filter) rows = rows.filter(p => p.h || p.n.toLowerCase().includes(spec.filter.toLowerCase())).filter((p, i, a) => !p.h || (a[i + 1] && !a[i + 1].h));
      L.propRows = rows;
      rows.forEach((p, i) => { R[(p.h ? "phead:" : "prop:") + (p.h || p.n)] = [694, py + 46 + i * 19, 262, 18]; });
    }
    if (dock) dockLayout(L, spec);
    if (L.bot && spec.bottom) bottomLayout(L, spec);
    // 選單、右鍵、工具下拉
    if (spec.open === "Context") {
      const [cx, cy] = spec.ctxAt || [330, 28]; let y = cy + 4;
      CTX.forEach(it => { if (it === "-") { y += 5; return; } R["item:" + ctxName(it[0], spec)] = [cx + 4, y, 252, 12.6]; y += 12.8; });
      L.dropdown = [cx, cy, 260, y - cy + 4]; L.ctx = true;
    } else if (spec.open) {
      const items = MENU_ITEMS[spec.open === "Test" ? "Test" : spec.open] || [];
      const [ax, ay, , ah] = spec.open === "Test" ? R["testmode"] : R["menu:" + spec.open];
      let y = ay + ah + 6;
      items.forEach(it => { if (it === "-") { y += 5; return; } R["item:" + it[0]] = [ax + 4, y, 262, 17]; y += 17.5; });
      L.dropdown = [ax, ay + ah + 2, 270, y - ay - ah + 2];
    }
    if (spec.drop) dropLayout(L, spec);
    if (spec.insert) insertLayout(L, spec);
    if (spec.dialog) dialogLayout(L, spec);
    if (spec.scene === "script") { const [vx, vy] = L.view; (spec.code || "").split("\n").forEach((ln, i) => { R["line:" + (i + 1)] = [vx + 36, vy + 34 + i * 20, L.view[2] - 44, 19]; }); R["doctab:Script"] = [vx + 120, vy + 2, 90, 22]; R["doctab:place"] = [vx + 4, vy + 2, 112, 22]; }
    (spec.parts || []).forEach((p, i) => { const [vx, vy] = L.view; if (p.shape === "ball") { R["part:" + (p.id || p.label || i)] = [vx + p.x - 6, vy + p.y - p.w - 6, p.w + 12, p.w + 12]; return; } const ph = p.h || 0, dx = (p.d || 0) * 0.7, dy = (p.d || 0) * 0.4; R["part:" + (p.id || p.label || i)] = [vx + p.x - 2, vy + p.y - ph - dy - 2, p.w + dx + 4, ph + dy + 4]; });
    if (spec.handles) { const [vx, vy] = L.view; const [hx, hy] = spec.handles.at; const X = vx + hx, Y = vy + hy; R["handle:x"] = [X + 52, Y - 8, 34, 16]; R["handle:y"] = [X - 8, Y - 86, 16, 34]; R["handle:z"] = [X - 64, Y + 26, 30, 26]; }
    (spec.stars || []).forEach((s, i) => { const [vx, vy] = L.view; R["star:" + (i + 1)] = [vx + s[0] - 13, vy + s[1] - 13, 26, 26]; });
    return L;
  }
  const fit = (s, px, size) => { s = String(s); if (textW(s, size) <= px) return s; while (s.length > 1 && textW(s + "…", size) > px) s = s.slice(0, -1); return s + "…"; };
  const textW = (s, size) => [...String(s)].reduce((a, ch) => a + (ch.charCodeAt(0) > 255 ? size : size * 0.6), 0);
  function ctxName(n, spec) { if (spec.selKind === "part" && n === "貼入") return "貼入選取項目"; if (spec.selKind === "part" && n === "在原位置貼入") return "在原位置貼入選取項目"; return n; }
  function startLayout(L, spec) {
    const R = L.rects;
    START.forEach((n, i) => { R["start:" + n] = [8, 110 + i * 40, 174, 32]; });
    if (spec.scene === "start") (spec.recent || ["冒險島_17", "Baseplate", "Classic Obby"]).forEach((n, i) => { R["start:" + n] = [210 + i * 245, 150, 228, 200]; });
    else {
      ["全部", "空白", "遊戲內容", "主題"].forEach((n, i) => { R["chip:" + n] = [210 + i * 78, 98, 70, 26]; });
      TEMPLATES.forEach((n, i) => { R["tpl:" + n] = [210 + (i % 5) * 148, 140 + Math.floor(i / 5) * 190, 140, 178]; });
    }
  }
  function dropLayout(L, spec) {
    const R = L.rects, id = spec.drop, [tx] = R["tool:" + id] || [400];
    const d = DROPS[id];
    if (id === "Material") { const x = tx - 4, y = 100; L.drop = [x, y, 244, 330]; MATS.forEach((m, i) => { R["dd:" + m[0]] = [x + 10 + (i % 3) * 76, y + 66 + Math.floor(i / 3) * 76, 70, 70]; }); R["dd:搜尋材質"] = [x + 8, y + 8, 200, 22]; R["dd:生成"] = [x + 8, y + 296, 108, 26]; R["dd:材質管理器"] = [x + 122, y + 296, 114, 26]; return; }
    if (id === "Color") { const x = Math.min(tx - 4, W - 290), y = 100; L.drop = [x, y, 284, 150]; COLORS.forEach((c, i) => { R["dd:" + c[0]] = [x + 14 + (i % 8) * 32, y + 14 + Math.floor(i / 8) * 32, 28, 28]; }); R["dd:toggle"] = [x + 222, y + 116, 46, 22]; return; }
    if (id === "Geometry") { const x = tx, y = 100; L.drop = [x, y, 230, 230]; R["dd:幾何"] = [x + 10, y + 30, 102, 26]; R["dd:物理"] = [x + 114, y + 30, 102, 26]; ["碰撞", "結合表面", "使用邊界框", "對齊至零件"].forEach((n, i) => { R["dd:" + n] = [x + 10, y + 68 + i * 30 + (i > 1 ? 22 : 0), 200, 24]; }); return; }
    if (d && !Array.isArray(d)) { const x = tx - 10, y = 100; L.drop = [x, y, 200, 40]; R["dd:toggle"] = [x + 146, y + 9, 44, 22]; return; }
    const items = d || [];
    const x = tx, y = 100; L.drop = [x, y, 160, items.length * 32 + 10];
    items.forEach((n, i) => { R["dd:" + n] = [x + 6, y + 6 + i * 32, 148, 30]; });
  }
  const COLORS = [["深綠", "#2E5E3A"], ["綠色", "#3BAA5C"], ["淺綠", "#8BD38B"], ["青色", "#04AFEC"], ["藍色", "#2E6EB5"], ["深藍", "#1E2F86"], ["紫色", "#7A3FB5"], ["粉紅", "#F06EB4"],
    ["黃色", "#FFD43B"], ["橘色", "#F39C34"], ["紅色", "#E53935"], ["深紅", "#8E1B1B"], ["棕色", "#7A4E3A"], ["米色", "#E8D8B0"], ["膚色", "#E8B48F"], ["淺灰", "#C8C8C8"],
    ["黑色", "#1B1B1B"], ["深灰", "#4A4A4A"], ["灰色", "#8A8A8A"], ["銀灰", "#B0B6BE"], ["淺藍", "#A8D8F0"], ["淡黃", "#FFF2A8"], ["淡紫", "#D7C3F0"], ["白色", "#FFFFFF"]];
  function dockLayout(L, spec) {
    const R = L.rects, d = spec.dock, [x0, y0, w] = L.dock;
    if (d.type === "terrain") {
      ["建立", "編輯"].forEach((n, i) => { R["terr:tab:" + n] = [x0 + 14 + i * 84, y0 + 24, 80, 26]; });
      const tools = TERR_TOOLS[d.tab || "編輯"];
      tools.forEach((n, i) => { R["terr:tool:" + n] = [x0 + 10 + (i % 3) * 88, y0 + 56 + Math.floor(i / 3) * 56, 84, 52]; });
      let y = y0 + 58 + Math.ceil(tools.length / 3) * 56;
      L.terrRows = terrRows(d.tool || "繪製");
      if (d.scroll) { const k = L.terrRows.findIndex(rw => rw.n === "鎖定平面"); if (k > 0) L.terrRows = L.terrRows.slice(k); }
      L.terrRows.forEach(row => { const h = row.k === "sw" ? 64 : row.k === "btn" ? 30 : 24; R["terr:" + row.n] = [x0 + 10, y, w - 20, h]; if (row.opts) row.opts.forEach((o, i) => { const ow = (w - 120) / row.opts.length; R["terr:" + row.n + ":" + o] = [x0 + 100 + i * ow, y + 1, ow - 2, h - 2]; }); row.y = y; y += h + 4; });
    }
    if (d.type === "toolbox") {
      ["商店", "物品庫", "近期", "創作"].forEach((n, i) => { R["tb:tab:" + n] = [x0 + 6 + i * 68, y0 + 24, 64, 30]; });
      if ((d.tab || "商店") === "物品庫") {
        R["tb:lib"] = [x0 + 8, y0 + 62, 110, 24]; R["tb:search"] = [x0 + 124, y0 + 62, w - 132, 24];
        (d.items || []).forEach((it, i) => { R["tb:" + it.n] = [x0 + 10 + (i % 3) * 88, y0 + 96 + Math.floor(i / 3) * 104, 80, 98]; });
        if (d.libOpen) LIBS.forEach((n, i) => { R["tb:libitem:" + n] = [x0 + 8, y0 + 88 + i * 22, 150, 21]; });
        if (d.ctx) { const rc = R["tb:" + d.ctx]; if (rc) ["在瀏覽器檢視", "複製素材 ID", "編輯素材"].forEach((n, i) => { R["tb:ctx:" + n] = [rc[0] + 40, rc[1] + 40 + i * 24, 140, 23]; }); }
      } else {
        R["tb:search"] = [x0 + 8, y0 + 86, w - 16, 26];
        ["3D 素材", "視覺效果", "2D 素材", "遊戲遊玩", "外掛程式", "音訊"].forEach((n, i) => { R["tb:cat:" + n] = [x0 + 10 + (i % 2) * 132, y0 + 146 + Math.floor(i / 2) * 50, 126, 44]; });
      }
    }
  }
  const LIBS = ["我的模型", "我的外掛程式", "我的語音", "我的貼花", "我的 MeshPart", "我的套件", "我的動畫", "我的影片"];
  function terrRows(tool) {
    const brush = [{ k: "h", n: "筆刷設定" }, { k: "seg", n: "筆刷模式", opts: ["新增", "減去"], v: 0 }, { k: "seg", n: "筆刷形狀", opts: ["球體", "方塊", "圓柱"], v: 0 }, { k: "sl", n: "筆刷大小", v: "8", p: 0.12 }];
    const tail = [{ k: "seg", n: "軸點位置", opts: ["底", "中央", "頂"], v: 1 }, { k: "seg", n: "鎖定平面", opts: ["關閉", "自動", "手動"], v: 0 }, { k: "chk", n: "忽略水域", v: 0 }, { k: "chk", n: "忽略零件", v: 1 }, { k: "h", n: "材質設定" }, { k: "chk", n: "自動材質", v: 0 }, { k: "sw", n: "來源材質" }];
    const sel = [{ k: "h", n: "選擇設定" }, { k: "xyz", n: "大小", v: "24, 4, 20" }, { k: "xyz", n: "位置", v: "-16, 2, -210" }, { k: "chk", n: "貼齊到體素", v: 0 }];
    switch (tool) {
      case "產生": return sel.concat([{ k: "h", n: "生物群系設定" }, { k: "chk", n: "水", v: 0 }, { k: "chk", n: "山脈", v: 1 }, { k: "chk", n: "山丘", v: 1 }, { k: "chk", n: "平原", v: 1 }, { k: "sl", n: "混合", v: "0.4", p: 0.4 }, { k: "chk", n: "洞穴", v: 0 }, { k: "btn", n: "產出" }]);
      case "匯入": return sel.slice(0, 3).concat([{ k: "h", n: "Heightmap 設定" }, { k: "up", n: "Heightmap" }, { k: "btn", n: "匯入", dim: 1 }]);
      case "繪製": return brush.concat([{ k: "seg", n: "貼齊", opts: ["關閉", "體素"], v: 0 }], tail);
      case "雕刻": return brush.concat([{ k: "sl", n: "強度", v: "0.73", p: 0.73 }], tail);
      case "平滑": case "平地化": case "上色": return brush.slice(0, 1).concat(brush.slice(2), [{ k: "sl", n: "強度", v: "0.5", p: 0.5 }]);
      case "海平面": return [{ k: "h", n: "海平面設定" }, { k: "xyz", n: "大小", v: "56, 144, 72" }, { k: "xyz", n: "位置", v: "-132, -72, 88" }, { k: "chk", n: "貼齊到體素", v: 1 }, { k: "btn", n: "蒸發" }, { k: "btn", n: "建立" }];
      case "填滿": return sel.concat([{ k: "h", n: "材質設定" }, { k: "seg", n: "填滿模式", opts: ["填滿", "取代"], v: 0 }, { k: "sw", n: "來源材質" }]);
      default: return [];
    }
  }
  function bottomLayout(L, spec) {
    const R = L.rects, b = spec.bottom, [x0, y0, w] = L.bot;
    if (b.type === "assets") {
      R["am:匯入"] = [x0 + w - 56, y0 + 28, 48, 22]; R["am:search"] = [x0 + 8, y0 + 28, 150, 22];
      ["最近", "上傳", "道具欄", b.user || "同學帳號"].forEach((n, i) => { R["am:tree:" + n] = [x0 + 8, y0 + 58 + i * 22, 140, 20]; });
      (b.rows || []).forEach((row, i) => { R["am:row:" + row.n + (row.type || "")] = [x0 + 160, y0 + 80 + i * 22, w - 168, 21]; });
    }
    if (b.type === "queue") {
      R["iq:開始匯入"] = [x0 + w - 86, y0 + 28, 78, 22]; R["iq:folder"] = [x0 + 8, y0 + 28, 24, 22];
      (b.rows || []).forEach((row, i) => { R["iq:row:" + row.n] = [x0 + 8, y0 + 80 + i * 24, w - 16, 22]; });
    }
  }
  function insertLayout(L, spec) {
    const R = L.rects, ins = spec.insert, [x, y] = ins.at || [470, 150];
    L.ins = [x, y, 230, 0]; R["ins:search"] = [x + 6, y + 6, 190, 22];
    const common = ins.model ? ["Humanoid", "Script", "Accessory", "Pants", "Shirt", "BodyColors", "Model"] : ["Part", "Script", "Folder", "Tool", "SpawnLocation", "MeshPart", "Model"];
    const three = ["ClickDetector", "Decal", "Dialog", "DialogChoice", "DragDetector", "MaterialVariant", "ProximityPrompt", "SurfaceAppearance", "Texture"];
    const q = (ins.search || "").toLowerCase();
    const rows = [];
    if (q) { rows.push({ h: "搜尋結果" }); (["Part", "Script", "LocalScript", "ModuleScript", "Folder", "Tool", "SpawnLocation", "Model", "ClickDetector", "Decal", "Texture", "ProximityPrompt", "PointLight", "SpotLight", "Fire", "Smoke", "Sparkles", "ParticleEmitter", "Sound", "BillboardGui", "SurfaceGui", "TextLabel"]).filter(n => n.toLowerCase().includes(q)).forEach(n => rows.push({ n })); }
    else { rows.push({ h: "常用" }); common.forEach(n => rows.push({ n })); rows.push({ h: "3D 介面" }); three.forEach(n => rows.push({ n })); }
    L.insRows = rows; let yy = y + 34;
    rows.forEach(rw => { if (!rw.h) R["ins:" + rw.n] = [x + 6, yy, 210, 19]; rw.y = yy; yy += 20; });
    L.ins[3] = yy - y + 6;
  }
  function dialogLayout(L, spec) {
    const R = L.rects, d = spec.dialog, x = 170, y = 110, w = 560, h = 320;
    L.dlg = [x, y, w, h];
    ["本機", "桌面", "文件", "圖片", "下載", "網路"].forEach((n, i) => { R["dlg:nav:" + n] = [x + 8, y + 80 + i * 24, 120, 22]; });
    (d.files || []).forEach((f, i) => { R["dlg:" + f.n] = [x + 142, y + 80 + i * 24, w - 152, 22]; });
    R["dlg:filename"] = [x + 220, y + h - 70, 120, 22]; R["dlg:type"] = [x + 346, y + h - 70, 206, 22];
    R["dlg:開啟"] = [x + w - 180, y + h - 38, 80, 26]; R["dlg:取消"] = [x + w - 92, y + h - 38, 80, 26];
  }
  function rectOf(L, tg) {
    if (tg.rect) return tg.rect;
    const R = L.rects;
    if (tg.t === "menu" && tg.id === "Test") tg = { t: "menu", id: "TestMenu" };
    if (tg.t === "prop" && !R["prop:" + tg.id]) return null;
    const k = tg.id != null ? tg.t + ":" + tg.id : tg.t;
    return R[k] || null;
  }

  /* ---------- 3D 場景 ---------- */
  function iso(x, y, w, d, h, col, o = {}) { // x,y＝底面前角
    const dx = d * 0.7, dy = d * 0.4;
    const top = `${x},${y - h} ${x + w},${y - h} ${x + w + dx},${y - h - dy} ${x + dx},${y - h - dy}`;
    const front = `${x},${y} ${x + w},${y} ${x + w},${y - h} ${x},${y - h}`;
    const side = `${x + w},${y} ${x + w + dx},${y - dy} ${x + w + dx},${y - h - dy} ${x + w},${y - h}`;
    const op = o.op != null ? o.op : 1, st = o.dash ? ` stroke="${o.dash}" stroke-dasharray="6 4" stroke-width="2"` : ` stroke="#1D2B3A" stroke-opacity=".35"`;
    let s = `<g opacity="${op}"><polygon points="${front}" fill="${col}"${st}/><polygon points="${side}" fill="${shade(col, -0.25)}"${st}/><polygon points="${top}" fill="${shade(col, 0.15)}"${st}/></g>`;
    if (o.sel) s += `<polygon points="${x - 3},${y + 3} ${x + w + 3},${y + 3} ${x + w + dx + 3},${y - dy} ${x + w + dx + 3},${y - h - dy - 3} ${x + dx - 3},${y - h - dy - 3} ${x - 3},${y - h - 3}" fill="none" stroke="${C.sel}" stroke-width="3"/>`;
    return s;
  }
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let rr = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return "#" + [f(rr), f(g), f(b)].map(v => v.toString(16).padStart(2, "0")).join(""); }
  function hero(x, y, s = 1, fall) {
    return `<g transform="translate(${x},${y}) scale(${s})${fall ? " rotate(18)" : ""}"><rect x="-9" y="-24" width="7" height="24" fill="#2E6EB5"/><rect x="2" y="-24" width="7" height="24" fill="#2E6EB5"/><rect x="-11" y="-50" width="22" height="27" fill="#3BAA5C"/><rect x="-9" y="-70" width="18" height="19" fill="#FFC93C"/><rect x="-5" y="-63" width="3" height="4" fill="#1D2B3A"/><rect x="3" y="-63" width="3" height="4" fill="#1D2B3A"/></g>`;
  }
  function star(x, y, rr = 12) { let p = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? rr * 0.45 : rr; p += `${x + q * Math.cos(a)},${y + q * Math.sin(a)} `; } return `<polygon points="${p}" fill="#FFD43B" stroke="#B8860B" stroke-width="1.5"/>`; }
  function spawnPad(x, y, w = 90) { return iso(x, y, w, 70, 8, "#D9DEE8") + `<g transform="translate(${x + w / 2 + 24},${y - 22}) scale(1,.45)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M0 0 L${18 * Math.cos(i * Math.PI / 4)} ${18 * Math.sin(i * Math.PI / 4)}" stroke="#1D2B3A" stroke-width="5"/>`).join("")}<circle r="9" fill="none" stroke="#1D2B3A" stroke-width="3"/></g>`; }
  function partShape(p, vx, vy) {
    const x = vx + p.x, y = vy + p.y, sel = !!p.sel;
    let s = "";
    if (p.shape === "ball") { const rr = p.w / 2; s = `<circle cx="${x + rr}" cy="${y - rr}" r="${rr}" fill="${p.c}" opacity="${p.op != null ? p.op : 1}" stroke="#1D2B3A" stroke-opacity=".35"/><ellipse cx="${x + rr * 0.7}" cy="${y - rr * 1.3}" rx="${rr * 0.35}" ry="${rr * 0.22}" fill="#fff" opacity=".35"/>` + (sel ? `<circle cx="${x + rr}" cy="${y - rr}" r="${rr + 4}" fill="none" stroke="${C.sel}" stroke-width="3"/>` : ""); }
    else if (p.shape === "cyl") { const rx = p.w / 2, ry = p.w * 0.2; s = `<g opacity="${p.op != null ? p.op : 1}"><rect x="${x}" y="${y - p.h}" width="${p.w}" height="${p.h}" fill="${shade(p.c, -0.1)}"/><ellipse cx="${x + rx}" cy="${y}" rx="${rx}" ry="${ry}" fill="${shade(p.c, -0.2)}"/><ellipse cx="${x + rx}" cy="${y - p.h}" rx="${rx}" ry="${ry}" fill="${shade(p.c, 0.15)}"/></g>` + (sel ? r(x - 4, y - p.h - ry - 4, p.w + 8, p.h + ry * 2 + 8, "none", { s: C.sel, sw: 3 }) : ""); }
    else if (p.shape === "wedge") { const dx = p.d * 0.7, dy = p.d * 0.4; s = `<g opacity="${p.op != null ? p.op : 1}"><polygon points="${x},${y} ${x + p.w},${y} ${x + p.w},${y - p.h}" fill="${p.c}" stroke="#1D2B3A" stroke-opacity=".35"/><polygon points="${x + p.w},${y} ${x + p.w + dx},${y - dy} ${x + p.w + dx},${y - p.h - dy} ${x + p.w},${y - p.h}" fill="${shade(p.c, -0.25)}"/><polygon points="${x},${y} ${x + p.w},${y - p.h} ${x + p.w + dx},${y - p.h - dy} ${x + dx},${y - dy}" fill="${shade(p.c, 0.15)}"/></g>` + (sel ? r(x - 3, y - p.h - dy - 3, p.w + dx + 6, p.h + dy + 6, "none", { s: C.sel, sw: 3 }) : ""); }
    else s = iso(x, y, p.w, p.d || 0, p.h, p.c, { sel, op: p.op, dash: p.dash });
    if (p.decal) s += `<g transform="translate(${x + p.w / 2},${y - p.h / 2})">${p.decal === "star" ? star(0, 0, Math.min(p.w, p.h) * 0.3) : `<rect x="${-p.w * 0.3}" y="${-p.h * 0.3}" width="${p.w * 0.6}" height="${p.h * 0.6}" fill="#FFF7E0" stroke="#7A4E3A"/><circle cx="${-p.w * 0.1}" cy="${-p.h * 0.05}" r="${Math.min(p.w, p.h) * 0.08}" fill="#E07A5F"/><circle cx="${p.w * 0.1}" cy="${-p.h * 0.05}" r="${Math.min(p.w, p.h) * 0.08}" fill="#3B8EEA"/>`}</g>`;
    if (p.text) s += t(x + p.w / 2, y - p.h / 2 + 5, p.text, { s: p.ts || 14, b: 1, a: "middle", c: p.tc || "#1D2B3A" });
    if (p.label) s += t(x + p.w / 2 + (p.d || 0) * 0.35, y + 16, p.label, { s: 11, a: "middle", c: "#1D2B3A", b: 1 });
    return s;
  }
  function handles(h, vx, vy) {
    const X = vx + h.at[0], Y = vy + h.at[1];
    if (h.kind === "rotate") return `<ellipse cx="${X}" cy="${Y}" rx="66" ry="22" fill="none" stroke="#E53935" stroke-width="4"/><ellipse cx="${X}" cy="${Y}" rx="22" ry="62" fill="none" stroke="#2E7D32" stroke-width="4"/><ellipse cx="${X}" cy="${Y}" rx="58" ry="58" fill="none" stroke="#1E40C8" stroke-width="4" opacity=".8"/>`;
    const tip = h.kind === "scale" ? (x, y, c) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>` : (x, y, c, a) => `<polygon points="${x},${y - 7} ${x + 12 * a[0]},${y + 12 * a[1]} ${x},${y + 7}" fill="${c}" transform="rotate(0)"/>`;
    const arrow = (x2, y2, c) => `<line x1="${X}" y1="${Y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="5"/>` + (h.kind === "scale" ? `<circle cx="${x2}" cy="${y2}" r="8" fill="${c}"/>` : `<circle cx="${x2}" cy="${y2}" r="7" fill="${c}"/><circle cx="${x2}" cy="${y2}" r="3" fill="#fff"/>`);
    return arrow(X + 70, Y, "#E53935") + arrow(X - 70, Y, "#E53935") + arrow(X, Y - 70, "#2E7D32") + arrow(X, Y + 50, "#2E7D32") + arrow(X - 50, Y + 40, "#1E40C8") + arrow(X + 45, Y - 36, "#1E40C8");
  }
  function ground(kind, vx, vy, vw, vh, gy) {
    if (kind === "grass") { let s = `<polygon points="${vx},${gy} ${vx + vw},${gy} ${vx + vw},${vy + vh} ${vx},${vy + vh}" fill="#6DB36D"/>`; for (let i = 0; i < 14; i++) s += `<line x1="${vx + i * 50}" y1="${gy}" x2="${vx + i * 50 - 60}" y2="${vy + vh}" stroke="#5FA55F"/>`; return s; }
    if (kind === "none") return "";
    let s = `<polygon points="${vx},${gy} ${vx + vw},${gy} ${vx + vw},${vy + vh} ${vx},${vy + vh}" fill="#7D8EA8"/>`;
    for (let i = -6; i < 20; i++) s += `<line x1="${vx + vw / 2 + i * 26}" y1="${gy}" x2="${vx + vw / 2 + i * 70}" y2="${vy + vh}" stroke="#6E7F99"/>`;
    for (let j = 1; j < 8; j++) { const yy = gy + (vy + vh - gy) * Math.pow(j / 8, 1.6); s += `<line x1="${vx}" y1="${yy}" x2="${vx + vw}" y2="${yy}" stroke="#6E7F99"/>`; }
    return s;
  }
  function island(T, vx, vy, vw, vh) {
    const cx = vx + vw / 2, cy = vy + vh * 0.6;
    let s = `<rect x="${vx}" y="${vy + vh * 0.42}" width="${vw}" height="${vh * 0.58}" fill="${T.water === false ? "#7D8EA8" : "#2F7FBF"}"/>`;
    if (T.water !== false) for (let i = 0; i < 8; i++) s += `<path d="M${vx + 20 + i * 85} ${vy + vh * 0.5 + (i % 3) * 30} q10 -6 20 0 t20 0" stroke="#8CC8F0" fill="none" stroke-width="2"/>`;
    if (T.empty) return s;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${vw * 0.36}" ry="${vh * 0.2}" fill="${T.sand ? "#E8D08A" : "#6DB36D"}"/><ellipse cx="${cx}" cy="${cy - 4}" rx="${vw * 0.31}" ry="${vh * 0.16}" fill="#6DB36D"/>`;
    if (T.mountain) { s += `<polygon points="${cx - 150},${cy - 10} ${cx - 60},${cy - 150} ${cx + 20},${cy - 10}" fill="#7A6A55"/><polygon points="${cx - 40},${cy - 10} ${cx + 40},${cy - 120} ${cx + 130},${cy - 10}" fill="#8A7A60"/>`; if (T.snow) s += `<polygon points="${cx - 85},${cy - 115} ${cx - 60},${cy - 150} ${cx - 35},${cy - 115}" fill="#FFFFFF"/><polygon points="${cx + 20},${cy - 92} ${cx + 40},${cy - 120} ${cx + 62},${cy - 92}" fill="#FFFFFF"/>`; }
    if (T.river) s += `<path d="M${cx - 10} ${cy - 20} C ${cx + 30} ${cy + 10}, ${cx - 30} ${cy + 30}, ${cx + 40} ${cy + vh * 0.2}" stroke="${T.water === false ? "#4F7A45" : "#2F7FBF"}" stroke-width="12" fill="none"/>`;
    if (T.cave) s += `<ellipse cx="${cx - 70}" cy="${cy - 30}" rx="18" ry="14" fill="#2B2B2B"/>`;
    if (T.lake) s += `<ellipse cx="${cx + 120}" cy="${cy + 10}" rx="46" ry="16" fill="#2F7FBF"/>`;
    const k = Math.min(1, vw / 660);
    if (T.flat) s += `<ellipse cx="${cx + 140 * k}" cy="${cy - 6}" rx="${70 * k}" ry="22" fill="#86C27A" stroke="#5FA55F"/>`;
    if (T.road) s += `<path d="M${cx - 240 * k} ${cy + 30} C ${cx - 100 * k} ${cy + 10}, ${cx + 60 * k} ${cy + 50}, ${cx + 230 * k} ${cy + 10}" stroke="#9E9E9E" stroke-width="${14 * k}" fill="none"/>`;
    if (T.terraces) for (let i = 0; i < 4; i++) s += `<path d="M${cx + (55 - i * 4) * k} ${cy - 22 - i * 16} h${(64 - i * 14) * k}" stroke="#3B8E3B" stroke-width="9"/>`;
    if (T.village) [[cx + 100 * k, cy + 20], [cx + 140 * k, cy + 30], [cx + 180 * k, cy + 18]].forEach(([x, y]) => { s += iso(x, y, 22 * k, 16 * k, 18 * k, "#E07A5F") + `<polygon points="${x - 2},${y - 18 * k} ${x + 11 * k},${y - 30 * k} ${x + 24 * k},${y - 18 * k}" fill="#7A4E3A"/>`; });
    return s;
  }
  function scene(name, L, spec) {
    const [vx, vy, vw, vh] = L.view;
    let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC8F0"/><stop offset="1" stop-color="#D8EEFA"/></linearGradient><clipPath id="vclip"><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}"/></clipPath></defs><g clip-path="url(#vclip)">`;
    s += r(vx, vy, vw, vh, "url(#sky)");
    const gy = vy + vh * 0.42;
    const sel = spec.select || "";
    if (name === "script") return s + scriptView(L, spec) + "</g>";
    if (name === "island") s += island(spec.terrain || {}, vx, vy, vw, vh);
    else s += ground(spec.ground || (["house", "fall", "fixed", "curtain", "invisible", "fakefloor"].includes(name) ? "grass" : "grid"), vx, vy, vw, vh, name === "house" || name === "fall" || name === "fixed" || name === "curtain" || name === "invisible" || name === "fakefloor" ? vy + vh * 0.62 : gy);
    const hgy = vy + vh * 0.62, bx = vx + 220 * vw / 672, by = hgy + 70;
    const wall = "#E07A5F", roof = "#7A4E3A";
    if (["house", "fall", "fixed", "curtain"].includes(name)) {
      s += iso(bx, by, 22, 120, 110, wall, { sel: sel === "左牆" });
      s += iso(bx + 22, by - 8, 150, 12, 110, wall, { sel: sel === "後牆" });
      s += iso(bx + 172, by, 22, 120, 110, wall, { sel: sel === "右牆" });
      if (name === "curtain") s += `<g>${iso(bx + 60, by + 2, 70, 6, 90, "#9AD1F5", { op: 0.45, sel: sel === "門簾" })}${hero(bx + 95, by + 2, 1.1)}</g>`;
      else if (name !== "fall") s += iso(bx + 60, by + 2, 70, 6, 90, "#9AD1F5", { op: 0.85, sel: sel === "門簾" });
      if (name === "fall") s += iso(bx + 210, hgy + 120, 200, 90, 26, roof, { sel: sel === "屋頂" }) + t(bx + 330, hgy + 140, "屋頂掉下來了！", { s: 13, c: "#7A1F1F", b: 1 });
      else s += iso(bx - 14, by - 110, 222, 135, 24, roof, { sel: sel === "屋頂" || sel === "夢想房間" });
      if (name === "fixed") s += hero(bx + 280, by + 20, 1.1) + t(bx + 250, by - 150, "屋頂固定住了！", { s: 13, c: "#1D5B2A", b: 1 });
    }
    if (name === "invisible") s += iso(bx + 120, by, 18, 120, 100, "#FFFFFF", { op: 0.15, dash: "#D64545" }) + hero(bx + 100, by + 30, 1.1) + t(bx + 150, by - 140, "（隱形牆：看不到但撞得到）", { s: 13, c: "#7A1F1F", b: 1 });
    if (name === "fakefloor") s += iso(bx, by, 120, 80, 16, "#8D6E63") + iso(bx + 125, by, 110, 80, 16, "#8D6E63", { sel: sel === "假地板" }) + iso(bx + 240, by, 120, 80, 16, "#8D6E63") + hero(bx + 180, by + 50, 1.1, true) + t(bx + 130, by - 80, "踩上去會掉下去！", { s: 13, c: "#7A1F1F", b: 1 });
    if (name === "obby") { s += spawnPad(vx + 60, vy + vh - 40); [[200, 300, 70], [300, 250, 60], [390, 205, 50], [470, 168, 42], [540, 138, 36]].forEach(([x, y, w], i) => { s += iso(vx + x * vw / 672, vy + y * vh / 420, w, w * 0.8, 10, i % 2 ? "#E8ECF6" : "#9B5DE5"); }); }
    if (spec.spawn) s += spawnPad(vx + spec.spawn[0], vy + spec.spawn[1]);
    (spec.parts || []).forEach(p => { s += partShape(p, vx, vy); });
    (spec.heroes || []).forEach(h => { s += hero(vx + h[0], vy + h[1], h[2] || 1.1, h[3]); });
    (spec.stars || []).forEach((st, i) => { s += star(vx + st[0], vy + st[1]); });
    if (spec.brush) s += `<ellipse cx="${vx + spec.brush[0]}" cy="${vy + spec.brush[1]}" rx="${spec.brush[2]}" ry="${spec.brush[2] * 0.55}" fill="#FFFFFF" opacity=".35" stroke="#FFFFFF" stroke-width="2"/>`;
    if (spec.handles) s += handles(spec.handles, vx, vy);
    if (spec.note) s += r(vx + 10, vy + vh - 34, textW(spec.note, 12) + 20, 24, "#000", { rx: 6, op: 0.55 }) + t(vx + 20, vy + vh - 17, spec.note, { s: 12, b: 1 });
    // 檢視方塊
    s += `<g transform="translate(${vx + vw - 54},${vy + 40})"><polygon points="0,-18 18,-8 18,12 0,22 -18,12 -18,-8" fill="#E8ECF2" opacity=".85"/><path d="M-18,-8 L0,2 L18,-8 M0,2 L0,22" fill="none" stroke="#B0B6BE"/>${t(0, 16, "前", { s: 9, a: "middle", c: "#6B7280" })}</g>`;
    if (spec.playing) s += r(vx, vy, vw, vh, "none", { s: "#2E6EEA", sw: 4 }) + r(vx, vy, vw, 22, "#0E6BA8", { op: 0.85 }) + t(vx + 10, vy + 15, "測試中：這時候改的東西，停止後不會被保存", { s: 12, b: 1 });
    return s + "</g>";
  }
  const KW = /\b(local|function|end|if|then|else|elseif|for|in|do|while|return|and|or|not|true|false|nil|repeat|until)\b/g;
  function scriptView(L, spec) {
    const [vx, vy, vw, vh] = L.view;
    let s = r(vx, vy, vw, vh, "#1E1E1E") + r(vx, vy, vw, 26, "#252526");
    s += r(vx + 4, vy + 2, 112, 22, "#2D2D30", { rx: 3 }) + t(vx + 12, vy + 17, (spec.place || "冒險島_17") + "  ✕", { s: 11, c: C.mute });
    s += r(vx + 120, vy + 2, 90, 22, "#1E1E1E", { rx: 3 }) + t(vx + 130, vy + 17, (spec.scriptName || "Script") + "  ✕", { s: 11 });
    (spec.code || "").split("\n").forEach((ln, i) => {
      const y = vy + 48 + i * 20;
      s += t(vx + 26, y, String(i + 1), { s: 12, a: "end", c: "#858585", mono: 1 });
      const cm = ln.indexOf("--");
      const code = cm >= 0 ? ln.slice(0, cm) : ln, com = cm >= 0 ? ln.slice(cm) : "";
      const parts = []; let last = 0; code.replace(/("[^"]*")|\b(local|function|end|if|then|else|elseif|for|in|do|while|return|and|or|not|true|false|nil|repeat|until)\b|\b(\d+(\.\d+)?)\b/g, (m, str, kw, num, _d, off) => { parts.push([code.slice(last, off), "#D4D4D4"]); parts.push([m, str ? "#CE9178" : kw ? "#569CD6" : "#B5CEA8"]); last = off + m.length; return m; });
      parts.push([code.slice(last), "#D4D4D4"]); if (com) parts.push([com, "#6A9955"]);
      s += `<text x="${vx + 38}" y="${y}" font-family='${MONO}' font-size="13" xml:space="preserve">${parts.map(([txt, c]) => `<tspan fill="${c}">${esc(txt)}</tspan>`).join("")}</text>`;
    });
    return s;
  }
  function startScreen(L, spec) {
    let s = r(0, 26, W, H - 26, "#17171A");
    s += r(0, 26, 190, H - 26, "#1E1E22") + t(20, 66, "ROBLOX Studio", { s: 15, b: 1 }) + `<circle cx="30" cy="92" r="9" fill="#C68B59"/>` + t(46, 97, "同學帳號", { s: 13, b: 1 });
    const on = spec.scene === "templates" ? "範本" : (spec.side || "近期");
    START.forEach((n, i) => { const y = 110 + i * 40; s += r(8, y, 174, 32, n === on ? "#2E2E34" : "#1E1E22", { rx: 6 }) + (i === 0 ? `<circle cx="28" cy="${y + 16}" r="9" fill="${C.blue}"/>${t(28, y + 20, "+", { s: 13, b: 1, a: "middle" })}` : `<rect x="20" y="${y + 8}" width="16" height="16" rx="3" fill="none" stroke="#CFCFCF" stroke-width="1.6"/>`) + t(46, y + 21, n, { s: 14, b: 1 }); });
    s += t(26, H - 18, "隱藏側邊欄", { s: 12, b: 1 });
    if (spec.scene === "templates") {
      s += t(210, 80, "所有範本", { s: 22, b: 1 });
      ["全部", "空白", "遊戲內容", "主題"].forEach((n, i) => { const [x, y, w, h] = L.rects["chip:" + n]; s += r(x, y, w, h, i === 0 ? "#F2F2F2" : "#2A2A30", { rx: 13 }) + t(x + w / 2, y + 18, n, { s: 12, a: "middle", c: i === 0 ? "#111" : C.text }); });
      TEMPLATES.forEach(n => { const [x, y, w, h] = L.rects["tpl:" + n]; s += r(x, y, w, h, "#222227", { rx: 8 }) + r(x + 8, y + 8, w - 16, 130, TPL_COL[n], { rx: 4 }) + t(x + 10, y + 162, n, { s: 12, b: 1 }); if (n === "Baseplate" || n === "Classic Obby") s += `<g transform="translate(${x + w / 2},${y + 90}) scale(.6)">${spawnPad(-45, 20)}</g>`; });
      return s;
    }
    s += t(210, 80, (spec.user || "同學") + "，歡迎", { s: 22, b: 1 }) + t(210, 132, "最近的體驗", { s: 18, b: 1 });
    (spec.recent || ["冒險島_17", "Baseplate", "Classic Obby"]).forEach((n, i) => { const x = 210 + i * 245; s += r(x, 150, 228, 200, "#222227", { rx: 10 }) + r(x + 12, 162, 204, 120, i === 0 ? "#6DB36D" : "#8CC8F0", { rx: 4 }) + r(x + 12, 292, 78, 20, "#33333A", { rx: 10 }) + t(x + 51, 306, "遊戲測試員", { s: 10, a: "middle", c: "#CFCFCF" }) + t(x + 12, 334, n, { s: 15, b: 1 }); });
    return s;
  }

  /* ---------- 面板 ---------- */
  function dockPanel(L, spec) {
    const R = L.rects, d = spec.dock, [x0, y0, w, h] = L.dock;
    let s = `<clipPath id="dclip"><rect x="${x0}" y="${y0}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#dclip)">` + r(x0, y0, w, h, C.panel) + `<line x1="${x0 + w}" y1="${y0}" x2="${x0 + w}" y2="${H}" stroke="${C.line}"/>` + r(x0, y0, w, 22, "#2D2D30") + t(x0 + w / 2, y0 + 15, d.type === "terrain" ? "地形編輯器" : "工具箱", { s: 12, a: "middle" });
    if (d.type === "terrain") {
      ["建立", "編輯"].forEach(n => { const [x, y, ww, hh] = R["terr:tab:" + n]; const on = (d.tab || "編輯") === n; s += t(x + ww / 2, y + 18, n, { s: 13, a: "middle", b: on }) + (on ? r(x + 4, y + hh, ww - 8, 3, C.blue) : ""); });
      TERR_TOOLS[d.tab || "編輯"].forEach(n => { const [x, y, ww, hh] = R["terr:tool:" + n]; const on = d.tool === n; s += r(x, y, ww, hh, on ? "#3A3A40" : "transparent", { rx: 4 }) + terrIcon(n, x + ww / 2, y + 20) + t(x + ww / 2, y + 44, n, { s: 12, a: "middle" }); });
      (L.terrRows || []).forEach(row => { const [x, y, ww, hh] = R["terr:" + row.n];
        if (row.k === "h") s += caret(x, y + 9) + t(x + 12, y + 16, row.n, { s: 12, b: 1 });
        else if (row.k === "chk") s += t(x + 12, y + 16, row.n, { s: 12 }) + chk(x + 100, y + 4, !!row.v);
        else if (row.k === "xyz") s += t(x + 12, y + 16, row.n, { s: 12 }) + row.v.split(",").map((v, i) => t(x + 60 + i * 64, y + 16, "XYZ"[i], { s: 11, c: C.mute }) + r(x + 72 + i * 64, y + 3, 46, 18, "#333337", { rx: 3 }) + t(x + 78 + i * 64, y + 16, v.trim(), { s: 11 })).join("");
        else if (row.k === "seg") { s += t(x + 12, y + 16, row.n, { s: 12 }); row.opts.forEach((o, i) => { const [ox, oy, ow, oh] = R["terr:" + row.n + ":" + o]; s += r(ox, oy, ow, oh, i === row.v ? "#4A4A52" : "#2E2E33", { s: "#444" }) + t(ox + ow / 2, oy + 15, o, { s: 11, a: "middle" }); }); }
        else if (row.k === "sl") s += t(x + 12, y + 16, row.n, { s: 12 }) + r(x + 100, y + 3, 38, 18, "#333337", { rx: 3 }) + t(x + 105, y + 16, row.v, { s: 11 }) + r(x + 146, y + 10, ww - 150, 4, "#555", { rx: 2 }) + r(x + 146, y + 10, (ww - 150) * row.p, 4, "#FFFFFF", { rx: 2 }) + `<circle cx="${x + 146 + (ww - 150) * row.p}" cy="${y + 12}" r="7" fill="#fff"/>`;
        else if (row.k === "btn") s += r(x, y, ww, hh, row.dim ? "#3A3A40" : C.blue, { rx: 4 }) + t(x + ww / 2, y + 20, row.n, { s: 13, a: "middle" });
        else if (row.k === "sw") s += t(x + 12, y + 14, row.n, { s: 12 }) + MATS.slice(0, 8).map((m, i) => `<circle cx="${x + 24 + i * 30}" cy="${y + 42}" r="12" fill="${m[1]}"/>`).join("");
        else if (row.k === "up") s += t(x + 12, y + 16, row.n, { s: 12 }) + r(x + 100, y + 2, 40, 20, "#333337", { rx: 3 }) + t(x + 120, y + 16, "⇧", { s: 12, a: "middle" });
      });
    }
    if (d.type === "toolbox") {
      ["商店", "物品庫", "近期", "創作"].forEach(n => { const [x, y, ww, hh] = R["tb:tab:" + n]; const on = (d.tab || "商店") === n; s += t(x + ww / 2, y + 19, n, { s: 12, a: "middle", b: on }) + (on ? r(x + 4, y + hh, ww - 8, 3, C.blue) : ""); });
      if ((d.tab || "商店") === "物品庫") {
        { const [x, y, ww, hh] = R["tb:lib"]; s += r(x, y, ww, hh, "#333337", { rx: 4 }) + t(x + 8, y + 16, d.lib || "我的模型", { s: 12 }) + caret(x + ww - 14, y + 10); }
        { const [x, y, ww, hh] = R["tb:search"]; s += r(x, y, ww, hh, "#333337", { rx: 4 }) + t(x + 8, y + 16, "搜尋", { s: 11, c: C.mute }); }
        (d.items || []).forEach(it => { const [x, y, ww, hh] = R["tb:" + it.n]; s += r(x, y, ww, 72, it.c || "#FFFFFF", { rx: 4 }) + t(x, y + 90, it.n, { s: 11, c: "#7FB2FF" }); });
        if (d.libOpen) { s += r(x0 + 6, y0 + 86, 156, LIBS.length * 22 + 4, "#2B2B2E", { s: "#555", rx: 3 }); LIBS.forEach(n => { const [x, y] = R["tb:libitem:" + n]; s += t(x + 6, y + 15, n, { s: 12 }); }); }
        if (d.ctx && R["tb:ctx:在瀏覽器檢視"]) { const [x, y] = R["tb:ctx:在瀏覽器檢視"]; s += r(x - 4, y - 4, 150, 78, "#2B2B2E", { s: "#555", rx: 3 }); ["在瀏覽器檢視", "複製素材 ID", "編輯素材"].forEach(n => { const [xx, yy] = R["tb:ctx:" + n]; s += t(xx + 6, yy + 16, n, { s: 12 }); }); }
      } else {
        s += t(x0 + 12, y0 + 76, "≡  創作者商店", { s: 13, b: 1 });
        { const [x, y, ww, hh] = R["tb:search"]; s += r(x, y, ww, hh, "#333337", { rx: 4 }) + t(x + 10, y + 17, "搜尋", { s: 12, c: C.mute }); }
        s += t(x0 + 12, y0 + 136, "類別", { s: 13, b: 1 });
        ["3D 素材", "視覺效果", "2D 素材", "遊戲遊玩", "外掛程式", "音訊"].forEach(n => { const [x, y, ww, hh] = R["tb:cat:" + n]; s += r(x, y, ww, hh, "#3A3A40", { rx: 4 }) + t(x + ww / 2, y + 28, n, { s: 12, a: "middle", b: 1 }); });
        s += t(x0 + 12, y0 + 316, "熱門", { s: 13, b: 1 }) + [0, 1, 2].map(i => r(x0 + 12 + i * 88, y0 + 328, 80, 80, ["#555", "#3B8EEA", "#8D6E63"][i], { rx: 4 })).join("");
      }
    }
    return s + "</g>";
  }
  function terrIcon(n, cx, cy) {
    const st = `fill="none" stroke="#E6E6E6" stroke-width="1.8" stroke-linejoin="round"`, g = d => `<path transform="translate(${cx - 12},${cy - 12})" d="${d}" ${st}/>`;
    const hill = "M2 20 L8 9 L13 15 L16 11 L22 20 Z";
    switch (n) {
      case "選擇": return `<path transform="translate(${cx - 8},${cy - 11})" d="M2 1 L2 18 L6.5 13.5 L9.5 20 L12 19 L9 12.5 L15 12.5 Z" fill="#E6E6E6"/>`;
      case "變形": return g("M4 4 H20 V20 H4 Z") + `<circle cx="${cx - 8}" cy="${cy - 8}" r="2.4" fill="#E6E6E6"/><circle cx="${cx + 8}" cy="${cy + 8}" r="2.4" fill="#E6E6E6"/>`;
      case "填滿": return g("M5 12 L12 5 L19 12 L12 19 Z M19 15 q2 3 0 5 q-2 -2 0 -5");
      case "海平面": return g("M2 18 L8 8 L13 14 L17 10 L22 18 Z") + `<path transform="translate(${cx - 12},${cy - 12})" d="M1 16 q3 -2 6 0 t6 0 t6 0 t6 0" stroke="#4FA3E0" fill="none" stroke-width="2"/>`;
      case "繪製": case "產生": return g(hill) + `<path transform="translate(${cx - 12},${cy - 12})" d="M17 1 V7 M14 4 H20" stroke="#3BD16F" stroke-width="2"/>`;
      case "雕刻": return g("M3 21 V8 L8 3 H20 V21 Z") + `<path transform="translate(${cx - 12},${cy - 12})" d="M12 17 V9 M9 12 L12 9 L15 12" stroke="#3BD16F" stroke-width="2" fill="none"/>`;
      case "平滑": return g("M4 18 q8 -10 16 0 Z") + `<ellipse cx="${cx + 3}" cy="${cy - 8}" rx="5" ry="3" fill="#9B6BFF"/>`;
      case "上色": return g(hill) + `<path transform="translate(${cx - 12},${cy - 12})" d="M14 22 L21 13" stroke="#3BD16F" stroke-width="3"/>`;
      case "平地化": return g("M3 20 L7 10 L12 14 L17 8 L21 20 Z") + `<path transform="translate(${cx - 12},${cy - 12})" d="M1 13 H23" stroke="#FF6B6B" stroke-width="2" stroke-dasharray="3 2"/>`;
      case "匯入": return g(hill) + `<path transform="translate(${cx - 12},${cy - 12})" d="M10 22 H2 M5 19 L2 22 L5 25" stroke="#E6E6E6" stroke-width="2" fill="none"/>`;
      case "清除": return g(hill) + `<circle cx="${cx + 8}" cy="${cy + 6}" r="5" fill="#E85D5D"/>`;
      default: return g(hill);
    }
  }
  function bottomPanel(L, spec) {
    const R = L.rects, b = spec.bottom, [x0, y0, w, h] = L.bot;
    let s = r(x0, y0, w, h, "#1E1E1E") + `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.line}"/>` + t(x0 + w / 2, y0 + 15, b.type === "assets" ? "素材管理器" : "匯入佇列", { s: 12, a: "middle" });
    if (b.type === "assets") {
      { const [x, y, ww, hh] = R["am:search"]; s += r(x, y, ww, hh, "#2D2D30", { rx: 3 }) + t(x + 8, y + 15, "搜尋範圍：" + (b.user || "同學帳號"), { s: 10, c: C.mute }); }
      { const [x, y, ww, hh] = R["am:匯入"]; s += r(x, y, ww, hh, "#3A3A40", { rx: 3 }) + t(x + ww / 2, y + 15, "匯入", { s: 12, a: "middle" }); }
      ["最近", "上傳", "道具欄", b.user || "同學帳號"].forEach((n, i) => { const [x, y, ww, hh] = R["am:tree:" + n]; s += (i === 3 ? r(x, y, ww, hh, "#0B3FA8") : "") + t(x + (i % 2 ? 18 : 4), y + 15, n, { s: 12, b: i % 2 === 0 }); });
      s += ["名稱", "編號", "類型"].map((c, i) => t(x0 + 168 + [0, 180, 360][i], y0 + 72, c, { s: 11, c: C.mute })).join("");
      (b.rows || []).forEach(row => { const [x, y, ww, hh] = R["am:row:" + row.n + (row.type || "")]; s += `<line x1="${x}" y1="${y + hh}" x2="${x + ww}" y2="${y + hh}" stroke="#333"/>` + r(x + 4, y + 3, 14, 14, row.type === "圖像" ? "#E0E0E0" : "#FFFFFF", { rx: 2 }) + t(x + 26, y + 15, row.n, { s: 12 }) + t(x + 180, y + 15, row.id || "", { s: 11, c: "#BDBDBD" }) + t(x + 360, y + 15, row.type || "貼花", { s: 12 }); });
    }
    if (b.type === "queue") {
      { const [x, y, ww, hh] = R["iq:開始匯入"]; s += r(x, y, ww, hh, C.blue, { rx: 3 }) + t(x + ww / 2, y + 15, "開始匯入", { s: 12, a: "middle" }); }
      s += r(x0 + 38, y0 + 28, w - 136, 22, "#2D2D30", { rx: 3 }) + t(x0 + 46, y0 + 43, "搜尋匯入佇列", { s: 11, c: C.mute }) + t(x0 + 12, y0 + 43, "▭", { s: 13 });
      s += ["素材", "創作者", "匯入預設集", "狀態"].map((c, i) => t(x0 + 12 + [0, 200, 330, w - 70][i], y0 + 70, c, { s: 11, c: C.mute })).join("");
      (b.rows || []).forEach(row => { const [x, y, ww, hh] = R["iq:row:" + row.n]; s += r(x, y, ww, hh, "#26262A") + t(x + 4, y + 15, row.n, { s: 12 }) + t(x + 192, y + 15, b.user || "同學帳號", { s: 11 }) + t(x + 322, y + 15, "圖像", { s: 11 }) + t(x + ww - 62, y + 15, row.state || "準備就緒", { s: 11, c: row.state === "已完成" ? "#7CD992" : "#CFCFCF" }); });
    }
    return s;
  }
  function insertPanel(L, spec) {
    const R = L.rects, [x, y, w, h] = L.ins;
    let s = r(x, y, w, h, "#2B2B2E", { s: "#555", rx: 3 });
    { const [sx, sy, sw, sh] = R["ins:search"]; s += r(sx, sy, sw, sh, "#1E1E1E", { s: C.blue }) + t(sx + 6, sy + 15, spec.insert.search || "搜尋物件", { s: 12, c: spec.insert.search ? C.text : C.mute }); }
    L.insRows.forEach(rw => { s += rw.h ? t(x + 8, rw.y + 14, rw.h, { s: 12, c: C.mute }) : `<rect x="${x + 10}" y="${rw.y + 4}" width="11" height="11" rx="2" fill="${rw.n === "Script" ? "#E6E6E6" : "#5AB0FF"}"/>` + t(x + 28, rw.y + 14, rw.n, { s: 12 }); });
    return s;
  }
  function dialogPanel(L, spec) {
    const R = L.rects, d = spec.dialog, [x, y, w, h] = L.dlg;
    let s = r(x + 4, y + 4, w, h, "#000", { op: 0.35, rx: 4 }) + r(x, y, w, h, "#FFFFFF", { rx: 4, s: "#999" }) + r(x, y, w, 28, "#F3F3F3", { rx: 4 }) + t(x + 12, y + 19, d.title || "開啟 3D 檔案 (FBX、OBJ、GLB、GLTF)", { s: 12, c: "#111" }) + t(x + w - 16, y + 19, "✕", { s: 12, c: "#111", a: "middle" });
    s += r(x + 40, y + 38, w - 260, 22, "#FFFFFF", { s: "#BBB" }) + t(x + 48, y + 53, "本機 › " + (d.folder || "桌面"), { s: 12, c: "#111" }) + r(x + w - 210, y + 38, 200, 22, "#FFFFFF", { s: "#BBB" }) + t(x + w - 202, y + 53, "搜尋 " + (d.folder || "桌面"), { s: 11, c: "#777" });
    ["本機", "桌面", "文件", "圖片", "下載", "網路"].forEach(n => { const [xx, yy, ww, hh] = R["dlg:nav:" + n]; s += (n === (d.folder || "桌面") ? r(xx, yy, ww, hh, "#CCE4F7") : "") + t(xx + 10, yy + 15, n, { s: 12, c: "#111" }); });
    s += `<line x1="${x + 134}" y1="${y + 72}" x2="${x + 134}" y2="${y + h - 84}" stroke="#DDD"/>` + t(x + 150, y + 74, "名稱", { s: 11, c: "#555" });
    (d.files || []).forEach(f => { const [xx, yy, ww, hh] = R["dlg:" + f.n]; s += (f.sel ? r(xx, yy, ww, hh, "#CCE4F7") : "") + r(xx + 6, yy + 4, 14, 14, f.folder ? "#F2C14E" : "#7FB2FF", { rx: 2 }) + t(xx + 28, yy + 16, f.n, { s: 12, c: "#111" }); });
    s += t(x + 140, y + h - 54, "檔案名稱(N)：", { s: 12, c: "#111" });
    { const [xx, yy, ww, hh] = R["dlg:filename"]; s += r(xx, yy, ww, hh, "#FFF", { s: "#888" }) + t(xx + 6, yy + 16, d.filename || "", { s: 12, c: "#111" }); }
    { const [xx, yy, ww, hh] = R["dlg:type"]; s += r(xx, yy, ww, hh, "#FFF", { s: "#888" }) + t(xx + 6, yy + 16, fit(d.type || "所有支援檔案 (*.fbx *.obj *.gltf *.glb *.bmp *.gif *.jpeg *.jpg *.png *.tga …)", 180, 11), { s: 11, c: "#111" }) + caret(xx + 194, yy + 9); }
    ["開啟", "取消"].forEach(n => { const [xx, yy, ww, hh] = R["dlg:" + n]; s += r(xx, yy, ww, hh, n === "開啟" ? "#E5F1FB" : "#F0F0F0", { s: n === "開啟" ? "#0078D4" : "#AAA", rx: 2 }) + t(xx + ww / 2, yy + 18, n === "開啟" ? "開啟(O)" : "取消", { s: 12, c: "#111", a: "middle" }); });
    return s;
  }
  function dropPanel(L, spec) {
    const R = L.rects, id = spec.drop, [x, y, w, h] = L.drop;
    let s = r(x, y, w, h, "#1F1F22", { s: "#555", rx: 4 });
    if (id === "Material") {
      { const [sx, sy, sw, sh] = R["dd:搜尋材質"]; s += r(sx, sy, sw, sh, "#2D2D30", { rx: 3 }) + t(sx + 8, sy + 15, "搜尋材質", { s: 11, c: C.mute }); }
      ["近期", "已套用", "自訂", "預設"].forEach((n, i) => { s += r(x + 8 + i * 56, y + 36, 52, 22, i === 1 ? "#3A3A40" : "#2D2D30", { rx: 3 }) + t(x + 34 + i * 56, y + 51, n, { s: 11, a: "middle" }); });
      MATS.forEach(m => { const [mx, my, mw, mh] = R["dd:" + m[0]]; s += r(mx, my, mw, mh, "#26262A", { rx: 3 }) + `<circle cx="${mx + mw / 2}" cy="${my + mh / 2 - 6}" r="24" fill="${m[1]}"/><ellipse cx="${mx + mw / 2 - 8}" cy="${my + mh / 2 - 16}" rx="8" ry="5" fill="#fff" opacity=".25"/>` + t(mx + mw / 2, my + mh - 4, m[0], { s: 9, a: "middle", c: "#BDBDBD" }); });
      ["生成", "材質管理器"].forEach(n => { const [bx, by, bw, bh] = R["dd:" + n]; s += r(bx, by, bw, bh, "#2D2D30", { rx: 3, s: "#555" }) + t(bx + bw / 2, by + 17, n, { s: 12, a: "middle" }); });
    } else if (id === "Color") {
      COLORS.forEach(c => { const [cx, cy, cw] = R["dd:" + c[0]]; s += `<polygon points="${[0, 1, 2, 3, 4, 5].map(k => `${cx + cw / 2 + 14 * Math.cos(Math.PI / 6 + k * Math.PI / 3)},${cy + cw / 2 + 14 * Math.sin(Math.PI / 6 + k * Math.PI / 3)}`).join(" ")}" fill="${c[1]}" stroke="#111"/>`; });
      s += t(x + 14, y + 132, "按一下物件以套用顏色", { s: 12 }) + r(x + 222, y + 116, 46, 22, "#3A3A40", { rx: 11 }) + `<circle cx="${x + 234}" cy="${y + 127}" r="8" fill="#9A9A9A"/>`;
    } else if (id === "Geometry") {
      s += t(x + 10, y + 20, "拖曳器模式", { s: 12 });
      ["幾何", "物理"].forEach((n, i) => { const [bx, by, bw, bh] = R["dd:" + n]; s += r(bx, by, bw, bh, i ? "#2D2D30" : "#3A3A40", { rx: 3 }) + t(bx + bw / 2, by + 17, n, { s: 12, a: "middle" }); });
      s += t(x + 10, y + 148, "貼齊", { s: 12 });
      ["碰撞", "結合表面", "使用邊界框", "對齊至零件"].forEach((n, i) => { const [bx, by] = R["dd:" + n]; s += chk(bx, by + 5, i === 3) + t(bx + 22, by + 16, n, { s: 12 }); });
    } else if (DROPS[id] && !Array.isArray(DROPS[id])) {
      const d = DROPS[id]; s += t(x + 10, y + 25, d.toggle || d.check, { s: 12 }) + r(x + 146, y + 9, 44, 22, "#3A3A40", { rx: 11 }) + `<circle cx="${x + 158}" cy="${y + 20}" r="8" fill="#E6E6E6"/>`;
    } else (DROPS[id] || []).forEach((n, i) => { const [ix, iy, iw, ih] = R["dd:" + n]; s += (i === 0 ? r(ix, iy, iw, ih, "#3A3A40", { rx: 3 }) : "") + r(ix + 6, iy + 7, 16, 16, "#8E6FE0", { rx: 3 }) + t(ix + 32, iy + 20, n, { s: 12 }); });
    return s;
  }

  /* ---------- 主繪製 ---------- */
  function render(spec, opt = {}) {
    const L = layout(spec), R = L.rects;
    const tab = spec.tab || "Home";
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="studiomock" role="img" aria-label="${esc(spec.alt || "Roblox Studio 介面示意圖")}">`;
    s += r(0, 0, W, H, "#1B1B1B") + r(0, 0, W, 26, C.bar);
    const menus = spec.scene === "start" || spec.scene === "templates" ? ["File", "Plugins", "Help"] : MENUS;
    menus.forEach(m => { const [x, y, w, h] = R["menu:" + m]; s += (spec.open === m ? r(x, y, w, h, "#3A3A3A", { rx: 3 }) : "") + t(x + 8, 17, zh(m), { s: 12 }); });
    s += t(W / 2 + 60, 17, spec.title || ((spec.scene === "start" || spec.scene === "templates") && !spec.place ? "Roblox Studio" : (spec.place || "冒險島_17") + " - Roblox Studio"), { s: 11, c: C.mute, a: "middle" });
    if (spec.scene === "start" || spec.scene === "templates") s += startScreen(L, spec);
    else {
      s += r(0, 26, W, 74, C.mez) + `<line x1="0" y1="100" x2="${W}" y2="100" stroke="${C.line}"/>`;
      const [tx, ty, tw, th] = R["testmode"]; s += r(tx, ty, tw, th, "#333337", { rx: 4 }) + t(tx + 8, ty + 16, "測試", { s: 12, c: spec.playing ? C.off : C.text }) + caret(tx + tw - 16, ty + 10);
      { const [x, y] = R.play; s += `<polygon points="${x + 8},${y + 6} ${x + 19},${y + 12} ${x + 8},${y + 18}" fill="${C.accent}"/>`; }
      { const [x, y] = R.pause; s += r(x + 7, y + 6, 3.5, 12, spec.playing ? "#E6E6E6" : "#9DA5B4") + r(x + 13, y + 6, 3.5, 12, spec.playing ? "#E6E6E6" : "#9DA5B4") + caret(x + 20, y + 10); }
      { const [x, y] = R.stop; s += r(x + 6, y + 5, 14, 14, spec.playing ? "#E53935" : "#9B2C2C", { rx: 1 }); }
      s += r(190, 38, 16, 12, "none", { s: "#5A7FD6", sw: 1.5, rx: 2 });
      TABS.forEach(tb => { const [x, y, w, h] = R["tab:" + tb]; const on = tb === tab; s += r(x, y, w, h, on ? "#3A3A3A" : "transparent", { rx: 4 }) + t(x + w / 2, y + 16, zh(tb), { s: 12, b: on, a: "middle", c: on ? "#FFFFFF" : C.mute }); });
      (TOOLS[tab] || []).flat().forEach(tl => { const [x, y, w, h] = R["tool:" + tl]; const on = (spec.on || []).includes(tl) || spec.drop === tl;
        if (tl === "Snap") { s += [0, 1].map(k => chk(x + 2, y + 4 + k * 17, true) + r(x + 18, y + 2 + k * 17, w - 20, 15, "#333337", { rx: 3 }) + t(x + 24, y + 13 + k * 17, k ? "10°" : "1 個磚塊", { s: 10, c: "#E0E0E0" })).join(""); return; }
        const dim = (spec.dim || []).includes(tl);
        s += r(x, y, w, h, on ? "#3B4B5E" : "#26262A", { rx: 4 }) + `<g opacity="${dim ? 0.4 : 1}">` + icon(tl, x + w / 2 - (DROPTOOLS.includes(tl) ? 3 : 0), y + 13) + (DROPTOOLS.includes(tl) ? caret(x + w - 10, y + 12) : "") + t(x + w / 2, y + 33, zh(tl), { s: 10, a: "middle", c: tl === "Texture" ? "#8A8A8A" : "#E0E0E0" }) + "</g>"; });
      { const lt = R["tab:" + TABS[TABS.length - 1]]; s += t(lt[0] + lt[2] + 20, 48, "+", { s: 13, c: C.mute }); }
      s += `<circle cx="${W - 70}" cy="44" r="9" fill="none" stroke="#CFCFCF" stroke-width="1.6"/><circle cx="${W - 40}" cy="44" r="11" fill="#C68B59"/>`;
      s += scene(spec.scene || "baseplate", L, spec);
      s += r(0, 100, 18, H - 100, "#1E1E22");
      ["Assistant", "工具箱", "地形編輯器", "對齊工具"].forEach(n => { const [x, y] = R["side:" + n]; s += `<text x="${x + 4}" y="${y + 2}" font-family='${FONT}' font-size="10" fill="#BDBDBD" transform="rotate(90 ${x + 4} ${y + 2})">${esc(n)}</text>`; });
      if (L.dock) s += dockPanel(L, spec);
      if (L.bot && spec.bottom) s += bottomPanel(L, spec);
      else if (L.bot) {
        const [ox, oy, ow, oh] = L.bot; s += r(ox, oy, ow, oh, "#1E1E1E") + `<line x1="${ox}" y1="${oy}" x2="${ox + ow}" y2="${oy}" stroke="${C.line}"/>` + t(ox + ow / 2, oy + 15, "輸出", { s: 12, a: "middle" });
        s += r(ox + 8, oy + 22, 92, 20, "#2D2D30", { rx: 3 }) + t(ox + 14, oy + 36, "所有訊息", { s: 11 }) + caret(ox + 86, oy + 30) + r(ox + 104, oy + 22, 92, 20, "#2D2D30", { rx: 3 }) + t(ox + 110, oy + 36, "所有語境", { s: 11 }) + caret(ox + 182, oy + 30) + r(ox + ow - 170, oy + 22, 140, 20, "#2D2D30", { rx: 3 }) + t(ox + ow - 164, oy + 36, "篩選……", { s: 11, c: C.mute });
        (spec.output || []).forEach((ln, i) => { s += t(ox + 10, oy + 60 + i * 17, ln, { s: 12, c: ERRLINE.test(ln) ? "#FF6B6B" : /Hello|^\d/.test(ln) ? "#D4D4D4" : "#D4D4D4", mono: 1 }); });
      }
      // 總管
      const [ex, ey, ew, eh] = L.exp; s += r(ex, ey, ew, eh, C.panel) + `<line x1="${ex}" y1="${ey}" x2="${ex}" y2="${H}" stroke="${C.line}"/>` + r(ex, ey, ew, 22, "#2D2D30") + t(ex + ew / 2, ey + 15, spec.playing ? "檔案總管／用戶端" : "總管", { s: 12, a: "middle" });
      { const [x, y, w, h] = R["expsearch"]; s += r(x, y, w, h, "#333337", { rx: 3 }) + t(x + 6, y + 13, "搜尋", { s: 11, c: C.mute }); }
      let selDone = false; (spec.explorer || []).forEach((it, i) => { const [x, w, h] = [694, 262, 18], y = 146 + i * 19; const sel = spec.select === it.n && !selDone; if (sel) selDone = true; s += (sel ? r(x, y, w, h, "#0B3FA8") : "") + t(x + 6 + (it.d || 0) * 14, y + 14, (it.k ? it.k + " " : "  ") + it.n, { s: 12, c: sel ? "#FFFFFF" : C.text }); });
      if (R["plus"]) { const [x, y, w] = R["plus"]; s += `<circle cx="${x + 7}" cy="${y + 7}" r="7" fill="#E6E6E6"/><path d="M${x + 3} ${y + 7} H${x + 11} M${x + 7} ${y + 3} V${y + 11}" stroke="#0B3FA8" stroke-width="2"/>`; }
      // 屬性
      if (L.props) {
        const [px, py, pw, ph] = L.props; s += r(px, py, pw, ph, C.panel) + `<line x1="${px}" y1="${py}" x2="${W}" y2="${py}" stroke="${C.line}"/>` + r(px, py, pw, 22, "#2D2D30");
        const ttl = spec.select ? `屬性${spec.playing ? "／用戶端 -" : "："} ${spec.selClass || (spec.selKind === "model" || /房間|模型|城堡|碼頭|Model/.test(spec.select) ? "Model" : "Part")} "${spec.select}"` : "屬性";
        s += t(px + pw / 2, py + 15, ttl, { s: 12, a: "middle" });
        { const [x, y, w, h] = R["filter"]; s += r(x, y, w, h, spec.filter ? "#1E1E1E" : "#2D2D30", { rx: 2, s: spec.filter ? C.blue : null }) + t(x + 6, y + 13, spec.filter || "篩選屬性 (Ctrl+Shift+P)", { s: 11, c: spec.filter ? C.text : "#CFCFCF" }); }
        (L.propRows || []).forEach(p => { const [x, y, w, h] = R[(p.h ? "phead:" : "prop:") + (p.h || p.n)];
          if (p.h) { s += r(x - 4, y, w + 8, h, "#2A2A2E") + caret(x + 4, y + 7) + t(x + 18, y + 14, p.h, { s: 12, b: 1 }); return; }
          s += `<line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="#333"/>` + t(x + 18, y + 14, fit(p.n, 146, 12), { s: 12, c: p.ro ? "#8A8A8A" : C.text });
          if (typeof p.v === "boolean") s += chk(x + 170, y + 2, p.v);
          else s += (p.sw ? r(x + 170, y + 4, 10, 10, p.sw) : "") + t(x + (p.sw ? 186 : 170), y + 14, fit(p.v, p.sw ? 76 : 92, 12), { s: 12, c: p.ro ? "#8A8A8A" : "#CFE3FF" }); });
      }
    }
    if (L.ctx) {
      const [dx, dy, dw, dh] = L.dropdown; s += r(dx, dy, dw, dh, "#2B2B2E", { rx: 4, s: "#555" });
      const k = spec.selKind || "model";
      let off = spec.ctxOff || CTX_OFF.slice();
      if (k !== "multi") off = off.concat(["聯集", "交錯", "取消", "分離"]);
      if (k === "part") off = off.concat(["貼上", "貼入選取項目", "在原位置貼上", "在原位置貼入選取項目", "插入 Part", "轉換成套件"]);
      if (k === "none") off = off.concat(["剪下", "複製", "貼上", "貼入", "在原位置貼上", "在原位置貼入", "重複", "刪除", "組合成模型", "組合成資料夾", "取消組合", "選擇父項目", "選擇子系", "縮放為", "轉換成套件"]);
      let y = dy + 4;
      CTX.forEach(it => { if (it === "-") { s += `<line x1="${dx + 6}" y1="${y + 2}" x2="${dx + dw - 6}" y2="${y + 2}" stroke="#444"/>`; y += 5; return; }
        const nm = ctxName(it[0], spec), c = off.includes(nm) ? C.off : "#E6E6E6";
        s += (it[2] ? t(dx + 8, y + 10, "✓", { s: 10, c }) : "") + t(dx + 22, y + 10, nm, { s: 10, c }) + (it[1] ? t(dx + dw - 8, y + 10, it[1], { s: 9.5, c: c === C.off ? C.off : "#BDBDBD", a: "end" }) : "");
        y += 12.8; });
    } else if (spec.open) {
      const [dx, dy, dw, dh] = L.dropdown; s += r(dx, dy, dw, dh, "#2B2B2E", { rx: 6, s: "#555" });
      let y = dy + 4;
      (MENU_ITEMS[spec.open === "Test" ? "Test" : spec.open] || []).forEach(it => { if (it === "-") { s += `<line x1="${dx + 8}" y1="${y + 3}" x2="${dx + dw - 8}" y2="${y + 3}" stroke="#444"/>`; y += 5; return; }
        const [x, yy] = R["item:" + it[0]]; const c = it[2].includes("x") ? C.off : C.text;
        s += (it[2].includes("c") ? t(x + 6, yy + 13, "✓", { s: 11, c }) : "") + t(x + 22, yy + 13, it[0], { s: 11.5, c }) + (it[1] ? t(x + 254, yy + 13, it[1], { s: 10.5, a: "end", c: it[2].includes("x") ? C.off : "#BDBDBD" }) : "") + (it[2].includes("s") ? t(x + 254, yy + 13, "›", { s: 12, a: "end", c }) : "");
        y = yy + 17.5; });
    }
    if (L.drop) s += dropPanel(L, spec);
    if (L.ins) s += insertPanel(L, spec);
    if (L.dlg) s += dialogPanel(L, spec);
    // 標示框（編號）
    (spec.focus || []).forEach((tg, i) => {
      const rc = rectOf(L, tg); if (!rc) return; const [x, y, w, h] = rc;
      const top = y < 15, bx = top ? x + w + 14 : Math.max(12, x - 3), by = top ? y + h / 2 : y - 3;
      s += `<g class="mk-hi" data-i="${i}"><rect x="${x - 3}" y="${Math.max(1, y - 3)}" width="${w + 6}" height="${h + 6}" rx="6" fill="none" stroke="${C.hi}" stroke-width="3"/><circle cx="${bx}" cy="${by}" r="11" fill="${C.hi}"/>${t(bx, by + 4, String(i + 1), { s: 12, b: 1, a: "middle", c: "#fff" })}</g>`;
    });
    if (opt.cursor !== false) s += `<g class="mk-cursor" style="display:none"><path d="M0 0 L0 22 L6 16 L10 26 L14 24 L10 14 L18 14 Z" fill="#fff" stroke="#000" stroke-width="1.5"/><circle class="mk-ripple" r="4" fill="none" stroke="#FFD166" stroke-width="3" opacity="0"/></g>`;
    s += t(W - 8, H - 6, "示意圖（Studio 繁體中文介面）", { s: 10, c: "#9DA5B4", a: "end" });
    return s + "</svg>";
  }
  function targets(spec) { const L = layout(spec); return (spec.focus || []).map(tg => rectOf(L, tg)); }
  /* 讓檢測程式能列出某個示意圖可標示的所有位置 */
  function keys(spec) { return Object.keys(layout(spec).rects); }
  const SVC = SERVICES;
  root.StudioMock = { render, targets, keys, W, H, SERVICES: SVC, MATS, COLORS };
  if (typeof module !== "undefined") module.exports = root.StudioMock;
})(typeof window !== "undefined" ? window : globalThis);
