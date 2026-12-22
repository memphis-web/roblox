/* 教材共用小工具：總管清單、屬性清單（依實際分類順序）。各週資料檔先載入這個檔案。 */
(function (root) {
  const SVC = ["Players", "Lighting", "ServerScriptService", "ReplicatedStorage", "StarterGui", "StarterPack"];
  /* 總管：Workspace 底下的物件（字串或 {n, d, k}），其餘行數用服務補滿到 max 行 */
  function EX(children = [], max = 9, svc = SVC) {
    const rows = [{ n: "Workspace", k: "▾" }];
    children.forEach(c => rows.push(typeof c === "string" ? { n: c, d: 1 } : Object.assign({ d: 1 }, c)));
    for (const s of svc) { if (rows.length >= max) break; rows.push({ n: s, k: s === "Lighting" ? "▸" : "" }); }
    return rows.slice(0, max);
  }
  /* 零件屬性：依「外觀 → 資料 → 轉換 → 碰撞 → 零件」順序，只列出 keys 指定的項目 */
  const ORDER = [
    ["外觀", ["BrickColor", "Color", "Material", "Reflectance", "Transparency"]],
    ["資料", ["Locked", "Name", "Parent"]],
    ["轉換", ["Size", "Position", "Orientation"]],
    ["碰撞", ["CanCollide", "CanTouch"]],
    ["零件", ["Anchored", "Shape"]]
  ];
  const DEF = { BrickColor: ["Medium stone grey", "#A3A2A5"], Color: ["163, 162, 165", "#A3A2A5"], Material: "Plastic", Reflectance: "0", Transparency: "0", Locked: false, Name: "Part", Parent: "Workspace", Size: "4, 1, 2", Position: "0, 0.5, 0", Orientation: "0, 0, 0", CanCollide: true, CanTouch: true, Anchored: false, Shape: "Block" };
  function PP(values = {}, keys) {
    keys = keys || Object.keys(values);
    const out = [];
    ORDER.forEach(([h, list]) => {
      const pick = list.filter(k => keys.includes(k));
      if (!pick.length) return;
      out.push({ h });
      pick.forEach(k => { const v = k in values ? values[k] : DEF[k]; out.push(Array.isArray(v) ? { n: k, v: v[0], sw: v[1] } : { n: k, v }); });
    });
    return out;
  }
  root.K = { EX, PP, SVC };
})(typeof window !== "undefined" ? window : globalThis);
