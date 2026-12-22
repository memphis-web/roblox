/* 模擬實驗室：W1–W11 動畫模擬（Canvas 2D 與 three.js） */
(function () {
  const { el, esc } = RBX;
  const REG = {};
  const SIMS = {
    list: () => Object.keys(REG).map(id => ({ id, ...REG[id].meta })),
    mount(id, container) {
      const s = REG[id];
      if (!s) { container.append(el(`<div class="sim">找不到模擬器：${esc(id)}</div>`)); return; }
      s.fn(container);
    }
  };
  function def(id, meta, fn) { REG[id] = { meta, fn }; }

  /* ---------- 共用工具 ---------- */
  function frame(container, title, note, w = 800, h = 400) {
    const box = el(`<div class="sim"><h3>🧪 ${esc(title)}</h3><div class="stage"><canvas width="${w}" height="${h}" tabindex="0"></canvas></div><div class="ctrls"></div>${note ? `<div class="simnote">${note}</div>` : ""}</div>`);
    container.append(box);
    const cv = box.querySelector("canvas"), ctx = cv.getContext("2d"), ctrls = box.querySelector(".ctrls");
    const api = {
      box, cv, ctx, ctrls, W: w, H: h, stage: box.querySelector(".stage"),
      range(label, min, max, step, val, fmt, on) {
        const l = el(`<label>${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><span class="val"></span></label>`);
        const i = l.querySelector("input"), v = l.querySelector(".val");
        const upd = () => { v.textContent = fmt ? fmt(+i.value) : i.value; on && on(+i.value); };
        i.addEventListener("input", upd); ctrls.append(l); upd(); return i;
      },
      seg(opts, cur, on) {
        const s = el(`<div class="seg"></div>`);
        opts.forEach(o => {
          const b = el(`<button>${o[1]}</button>`); if (o[0] === cur) b.classList.add("on");
          b.onclick = () => { s.querySelectorAll("button").forEach(x => x.classList.remove("on")); b.classList.add("on"); on(o[0]); };
          s.append(b);
        });
        ctrls.append(s); return s;
      },
      btn(label, on, ghost) { const b = el(`<button class="btn small ${ghost ? "ghost" : ""}">${label}</button>`); b.onclick = on; ctrls.append(b); return b; },
      check(label, val, on) { const l = el(`<label><input type="checkbox" ${val ? "checked" : ""}> ${label}</label>`); const i = l.querySelector("input"); i.onchange = () => on(i.checked); ctrls.append(l); return i; },
      text(html) { const s = el(`<span>${html}</span>`); ctrls.append(s); return s; },
      pos(e) { const r = cv.getBoundingClientRect(); const p = e.touches ? e.touches[0] : e; return { x: (p.clientX - r.left) * w / r.width, y: (p.clientY - r.top) * h / r.height }; },
      loop(fn) { // 只在看得到時才執行，節省效能
        let vis = true, last = performance.now();
        if ("IntersectionObserver" in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(cv);
        const tick = t => { const dt = Math.min(0.05, (t - last) / 1000); last = t; if (vis) fn(dt, t / 1000); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }
    };
    return api;
  }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function txt(ctx, s, x, y, o = {}) { ctx.font = `${o.b ? "bold " : ""}${o.s || 18}px "Noto Sans TC","Microsoft JhengHei",sans-serif`; ctx.fillStyle = o.c || "#fff"; ctx.textAlign = o.a || "left"; ctx.textBaseline = o.bl || "alphabetic"; ctx.fillText(s, x, y); }
  function hero(ctx, x, y, s = 1, col = "#FFC93C") { // 方塊人（腳底在 x,y）
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "#2E6EB5"; ctx.fillRect(-10, -24, 8, 24); ctx.fillRect(2, -24, 8, 24);
    ctx.fillStyle = "#3BAA5C"; ctx.fillRect(-12, -50, 24, 27);
    ctx.fillStyle = col; ctx.fillRect(-10, -70, 20, 20);
    ctx.fillStyle = "#1D2B3A"; ctx.fillRect(-5, -63, 3, 4); ctx.fillRect(3, -63, 3, 4);
    ctx.restore();
  }
  function codePanel(ctx, lines, x, y, w, cur, o = {}) {
    const lh = o.lh || 24;
    ctx.fillStyle = "#152231"; rr(ctx, x, y, w, lines.length * lh + 16, 10); ctx.fill();
    lines.forEach((l, i) => {
      if (i === cur) { ctx.fillStyle = "#3A5A2A"; ctx.fillRect(x + 4, y + 8 + i * lh, w - 8, lh); }
      ctx.font = `${o.s || 15}px Consolas,monospace`; ctx.fillStyle = i === cur ? "#FFFFFF" : "#B8C7D6"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.fillText(l, x + 12, y + 8 + i * lh + lh / 2);
    });
  }

  /* ================= W1 視角操作練習場（three.js） ================= */
  def("camera", { w: 2, title: "視角操作練習場", desc: "用 WASD、Q/E、右鍵拖曳、滾輪、F 鍵在 3D 世界移動" }, c => {
    const box = el(`<div class="sim"><h3>🧪 視角操作練習場</h3><div class="stage" style="height:420px" tabindex="0"><div class="hud">先點一下畫面 → <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 移動　<kbd>Q</kbd>/<kbd>E</kbd> 下/上　右鍵（或左鍵）拖曳轉頭　滾輪拉近　點零件後按 <kbd>F</kbd> 聚焦<br><b id="camstar">⭐ 找到星星：0 / 3</b></div></div>
      <div class="ctrls"></div><div class="simnote">任務：碼頭附近藏了 3 顆金色星星，用鍵盤滑鼠飛過去找到它們（靠近星星就算找到）！迷路時點一個零件再按 F。</div></div>`);
    c.append(box);
    const stage = box.querySelector(".stage");
    if (!window.THREE) { stage.innerHTML = "<p style='color:#fff;padding:20px'>需要 three.js，請確認 vendor/three.min.js 存在。</p>"; return; }
    const T = THREE, R = new T.WebGLRenderer({ antialias: true });
    R.setPixelRatio(Math.min(2, devicePixelRatio)); stage.append(R.domElement);
    const scene = new T.Scene(); scene.background = new T.Color("#9BD3F0"); scene.fog = new T.Fog("#9BD3F0", 80, 220);
    const cam = new T.PerspectiveCamera(65, 2, 0.1, 500);
    scene.add(new T.HemisphereLight("#ffffff", "#557755", 0.9)); const sun = new T.DirectionalLight("#fff", 0.7); sun.position.set(30, 60, 20); scene.add(sun);
    const base = new T.Mesh(new T.BoxGeometry(200, 1, 200), new T.MeshLambertMaterial({ color: "#6DB36D" })); base.position.y = -0.5; scene.add(base);
    const grid = new T.GridHelper(200, 50, "#4E8F4E", "#5DA35D"); grid.position.y = 0.01; scene.add(grid);
    const sea = new T.Mesh(new T.BoxGeometry(200, 0.6, 60), new T.MeshLambertMaterial({ color: "#3C8DC5", transparent: true, opacity: .85 })); sea.position.set(0, 0.1, -70); scene.add(sea);
    const parts = [];
    const add = (geo, color, x, y, z, name) => { const m = new T.Mesh(geo, new T.MeshLambertMaterial({ color })); m.position.set(x, y, z); m.userData.name = name; scene.add(m); parts.push(m); return m; };
    for (let i = 0; i < 8; i++) add(new T.BoxGeometry(6, 0.6, 3), "#A0703C", 0, 1.2, -42 - i * 3.2, "碼頭木板");
    for (let i = 0; i < 4; i++) { add(new T.CylinderGeometry(.5, .5, 4, 12), "#6B4A2A", -3.5, 0, -42 - i * 7, "木樁"); add(new T.CylinderGeometry(.5, .5, 4, 12), "#6B4A2A", 3.5, 0, -42 - i * 7, "木樁"); }
    add(new T.CylinderGeometry(2.5, 3, 18, 16), "#F2F2F2", 14, 9, -50, "燈塔");
    add(new T.SphereGeometry(2.6, 16, 12), "#E63946", 14, 19.5, -50, "燈塔頂");
    add(new T.BoxGeometry(10, 8, 10), "#E07A5F", -20, 4, -15, "小屋");
    add(new T.ConeGeometry(8, 5, 4), "#7A4E3A", -20, 10.5, -15, "屋頂").rotation.y = Math.PI / 4;
    add(new T.SphereGeometry(4, 12, 10), "#2E8B57", 25, 4, 10, "樹");
    const stars = [];
    [[14, 24, -50], [-20, 15, -15], [0, 2.5, -68]].forEach(p => { const s = new T.Mesh(new T.OctahedronGeometry(1.4), new T.MeshBasicMaterial({ color: "#FFD700" })); s.position.set(...p); scene.add(s); stars.push(s); });
    const selBox = new T.BoxHelper(undefined, "#FFD166"); selBox.visible = false; scene.add(selBox);
    let yaw = 0, pitch = -0.25; const pos = new T.Vector3(0, 8, 20); const keys = {}; let found = 0, sel = null;
    const starHud = box.querySelector("#camstar"); starHud.removeAttribute("id");
    stage.addEventListener("keydown", e => { keys[e.key.toLowerCase()] = true; if (["w", "a", "s", "d", "q", "e", " "].includes(e.key.toLowerCase())) e.preventDefault(); if (e.key.toLowerCase() === "f" && sel) { const t = sel.position.clone(); const dir = new T.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)); pos.copy(t).addScaledVector(dir, 14); } });
    stage.addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; });
    stage.addEventListener("contextmenu", e => e.preventDefault());
    let drag = null, moved = 0;
    stage.addEventListener("pointerdown", e => { stage.focus(); drag = { x: e.clientX, y: e.clientY }; moved = 0; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); yaw -= dx * 0.005; pitch = Math.max(-1.4, Math.min(1.4, pitch - dy * 0.005)); drag = { x: e.clientX, y: e.clientY }; });
    stage.addEventListener("pointerup", e => {
      if (drag && moved < 5) { // 點選零件
        const r = R.domElement.getBoundingClientRect(); const m = new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        const ray = new T.Raycaster(); ray.setFromCamera(m, cam); const hit = ray.intersectObjects(parts)[0];
        sel = hit ? hit.object : null; selBox.visible = !!sel; if (sel) selBox.setFromObject(sel);
        info.textContent = sel ? `已選取：${sel.userData.name}（按 F 聚焦）` : "沒有選取零件";
      }
      drag = null;
    });
    stage.addEventListener("wheel", e => { e.preventDefault(); const dir = new T.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)); pos.addScaledVector(dir, e.deltaY > 0 ? 3 : -3); }, { passive: false });
    const info = el(`<span class="pill">沒有選取零件</span>`); box.querySelector(".ctrls").append(info);
    const reset = el(`<button class="btn small ghost">↺ 回到起點</button>`); reset.onclick = () => { pos.set(0, 8, 20); yaw = 0; pitch = -0.25; stage.focus(); }; box.querySelector(".ctrls").append(reset);
    const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; R.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    new ResizeObserver(resize).observe(stage); resize();
    let last = performance.now();
    const tick = t => {
      const dt = Math.min(.05, (t - last) / 1000); last = t;
      const sp = (keys.shift ? 10 : 25) * dt;
      const fwd = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)), right = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      if (keys.w) pos.addScaledVector(fwd, sp); if (keys.s) pos.addScaledVector(fwd, -sp);
      if (keys.d) pos.addScaledVector(right, sp); if (keys.a) pos.addScaledVector(right, -sp);
      if (keys.e) pos.y += sp; if (keys.q) pos.y = Math.max(1, pos.y - sp);
      cam.position.copy(pos); cam.rotation.set(pitch, yaw, 0, "YXZ");
      stars.forEach(s => { if (!s.visible) return; s.rotation.y += dt * 2; if (s.position.distanceTo(pos) < 6) { s.visible = false; found++; starHud.textContent = `⭐ 找到星星：${found} / 3` + (found === 3 ? "　🎉 全部找到了！" : ""); } });
      R.render(scene, cam); requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  /* ================= W1 四大工具 ================= */
  def("tools", { w: 3, title: "四大工具：選擇、移動、縮放、旋轉", desc: "拖曳把手，看屬性的數字怎麼變" }, c => {
    const S = frame(c, "四大工具：選擇、移動、縮放、旋轉", "選一個工具，再用滑鼠拖曳方塊上的把手：移動拉<b>箭頭</b>、縮放拉<b>圓點</b>、旋轉拉<b>圓環</b>。右邊的<b>屬性</b>（Position、Size、Orientation）會跟著變。");
    const { ctx, W, H } = S; let tool = "move";
    const p = { x: 320, y: 200, w: 120, h: 80, r: 0 };
    S.seg([["select", "選擇"], ["move", "移動"], ["scale", "縮放"], ["rotate", "旋轉"]], "move", v => (tool = v));
    S.btn("↺ 重設", () => Object.assign(p, { x: 320, y: 200, w: 120, h: 80, r: 0 }), true);
    let drag = null;
    const handles = () => {
      if (tool === "move") return [{ k: "mx", x: p.x + p.w / 2 + 50, y: p.y }, { k: "my", x: p.x, y: p.y - p.h / 2 - 50 }];
      if (tool === "scale") return [{ k: "sx", x: p.x + p.w / 2 + 18, y: p.y }, { k: "sy", x: p.x, y: p.y - p.h / 2 - 18 }];
      if (tool === "rotate") return [{ k: "r", x: p.x + Math.cos(p.r) * 90, y: p.y + Math.sin(p.r) * 90 }];
      return [];
    };
    S.cv.addEventListener("pointerdown", e => { const m = S.pos(e); const h = handles().find(h => Math.hypot(h.x - m.x, h.y - m.y) < 22); if (h) { drag = { k: h.k, m, p: { ...p } }; S.cv.setPointerCapture(e.pointerId); } });
    S.cv.addEventListener("pointermove", e => {
      if (!drag) return; const m = S.pos(e), dx = m.x - drag.m.x, dy = m.y - drag.m.y, snap = v => Math.round(v / 10) * 10;
      if (drag.k === "mx") p.x = snap(drag.p.x + dx); if (drag.k === "my") p.y = snap(drag.p.y + dy);
      if (drag.k === "sx") p.w = Math.max(20, snap(drag.p.w + dx * 2)); if (drag.k === "sy") p.h = Math.max(20, snap(drag.p.h - dy * 2));
      if (drag.k === "r") { const a = Math.atan2(m.y - p.y, m.x - p.x); p.r = Math.round(a / (Math.PI / 12)) * (Math.PI / 12); }
    });
    S.cv.addEventListener("pointerup", () => (drag = null));
    S.loop(() => {
      ctx.fillStyle = "#6DB36D"; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255,255,255,.18)"; for (let x = 0; x < 600; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke(); }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = "#A3A3A3"; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.lineWidth = 3; ctx.strokeStyle = tool === "select" || drag ? "#2E9CFF" : "#555"; ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      if (tool === "move") { [["#E63946", p.x + p.w / 2, p.y, 1, 0], ["#2A9D8F", p.x, p.y - p.h / 2, 0, -1]].forEach(([col, x, y, ux, uy]) => { ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ux * 40, y + uy * 40); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + ux * 60, y + uy * 60); ctx.lineTo(x + ux * 40 - uy * 12, y + uy * 40 + ux * 12); ctx.lineTo(x + ux * 40 + uy * 12, y + uy * 40 - ux * 12); ctx.fill(); }); }
      if (tool === "scale") handles().forEach((h, i) => { ctx.fillStyle = i ? "#2A9D8F" : "#E63946"; ctx.beginPath(); ctx.arc(h.x, h.y, 12, 0, 7); ctx.fill(); });
      if (tool === "rotate") { ctx.strokeStyle = "#F4A261"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(p.x, p.y, 90, 0, 7); ctx.stroke(); const h = handles()[0]; ctx.fillStyle = "#F4A261"; ctx.beginPath(); ctx.arc(h.x, h.y, 13, 0, 7); ctx.fill(); }
      ctx.fillStyle = "#F7F9FB"; ctx.fillRect(600, 0, 200, H); txt(ctx, "屬性", 615, 34, { c: "#0A3D62", b: 1, s: 20 });
      [["Position X", (p.x / 10 - 32).toFixed(0)], ["Position Z", (p.y / 10 - 20).toFixed(0)], ["Size X", (p.w / 10).toFixed(0)], ["Size Z", (p.h / 10).toFixed(0)], ["Orientation Y", Math.round(p.r * 180 / Math.PI) + "°"]].forEach((r, i) => { txt(ctx, r[0], 615, 80 + i * 44, { c: "#5B6B7B", s: 15 }); txt(ctx, r[1], 785, 80 + i * 44, { c: "#1D2B3A", b: 1, s: 18, a: "right" }); });
      txt(ctx, tool === "select" ? "選擇：點東西、看設定" : "拖曳彩色把手試試看！", 300, 385, { c: "#fff", b: 1, a: "center" });
    });
  });

  /* ================= W2 Anchored 掉落實驗 ================= */
  def("anchored", { w: 5, title: "Anchored 掉落實驗", desc: "勾或不勾 Anchored，按播放看房子會不會垮" }, c => {
    const S = frame(c, "Anchored 掉落實驗", "勾選哪些零件要 <b>Anchored（錨定）</b>，再按 ▶ 播放。沒錨定、下面又沒東西撐住的零件，就會受重力掉下來！");
    const { ctx, W, H } = S, G = 340;
    const parts = [
      { n: "左牆", x: 260, y: 200, w: 24, h: 140, col: "#E07A5F" }, { n: "右牆", x: 516, y: 200, w: 24, h: 140, col: "#E07A5F" },
      { n: "屋頂", x: 240, y: 70, w: 320, h: 40, col: "#7A4E3A" }, { n: "窗戶", x: 360, y: 230, w: 80, h: 50, col: "#9AD1F5" },
      { n: "招牌", x: 330, y: 10, w: 140, h: 40, col: "#FFC93C" }
    ];
    parts.forEach(p => { p.a = p.n === "左牆" || p.n === "右牆"; p.y0 = p.y; p.vy = 0; });
    let playing = false;
    parts.forEach(p => S.check(`${p.n} Anchored`, p.a, v => (p.a = v)));
    S.btn("▶ 播放", () => { playing = true; }); S.btn("■ 停止並還原", () => { playing = false; parts.forEach(p => { p.y = p.y0; p.vy = 0; }); }, true);
    const support = p => { let floor = G; parts.forEach(q => { if (q === p) return; const over = p.x < q.x + q.w && p.x + p.w > q.x; if (over && q.y >= p.y + p.h - 1) floor = Math.min(floor, q.y); }); return floor; };
    S.loop(dt => {
      if (playing) parts.slice().sort((a, b) => b.y - a.y).forEach(p => { if (p.a) return; const f = support(p); p.vy += 900 * dt; p.y += p.vy * dt; if (p.y + p.h > f) { p.y = f - p.h; p.vy = Math.abs(p.vy) > 120 ? -p.vy * 0.25 : 0; } });
      ctx.fillStyle = "#BFE3F5"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#6DB36D"; ctx.fillRect(0, G, W, H - G);
      parts.forEach(p => { ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, p.w, p.h); ctx.strokeStyle = "#1D2B3A"; ctx.lineWidth = 2; ctx.strokeRect(p.x, p.y, p.w, p.h); txt(ctx, (p.a ? "⚓ " : "") + p.n, p.x + p.w / 2, p.y + p.h / 2 + 6, { c: "#1D2B3A", a: "center", s: 15, b: 1 }); });
      txt(ctx, playing ? "▶ 播放中（物理模擬）" : "編輯模式", 20, 30, { c: "#0A3D62", b: 1 });
    });
  });

  /* ================= W2 材質轉盤 ================= */
  def("material", { w: 4, title: "材質展示轉盤", desc: "比較木材、磚塊、玻璃、霓虹等材質" }, c => {
    const S = frame(c, "材質展示轉盤", "點不同的材質（屬性視窗裡的 <b>Material</b>），想一想：牆、窗、屋頂、燈各適合哪一種？玻璃要配合 Transparency，霓虹會自己發光。");
    const { ctx, W, H } = S; let mat = "Plastic", color = "#E07A5F", t = 0;
    const MATS = ["Plastic", "Wood", "Brick", "Glass", "Neon", "Grass", "Metal", "Sand"];
    const ZHM = { Plastic: "塑膠", Wood: "木材", Brick: "磚塊", Glass: "玻璃", Neon: "霓虹", Grass: "草", Metal: "金屬", Sand: "沙" };
    S.seg(MATS.map(m => [m, ZHM[m]]), mat, v => (mat = v));
    const ci = el(`<label>顏色（Color）<input type="color" value="${color}"></label>`); ci.querySelector("input").oninput = e => (color = e.target.value); S.ctrls.append(ci);
    function face(pts, base, shade) {
      ctx.save(); ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
      const b = pts.reduce((a, p) => [Math.min(a[0], p[0]), Math.min(a[1], p[1]), Math.max(a[2], p[0]), Math.max(a[3], p[1])], [1e9, 1e9, -1e9, -1e9]);
      ctx.globalAlpha = mat === "Glass" ? 0.35 : 1; ctx.fillStyle = mat === "Grass" ? "#5AA832" : mat === "Sand" ? "#E8D29B" : mat === "Metal" ? "#9AA5B1" : base; ctx.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
      ctx.globalAlpha = 1; ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 2;
      if (mat === "Wood") for (let y = b[1]; y < b[3]; y += 12) { ctx.beginPath(); ctx.moveTo(b[0], y); ctx.bezierCurveTo(b[0] + 80, y + 6, b[0] + 160, y - 6, b[2], y + 3); ctx.stroke(); }
      if (mat === "Brick") for (let y = b[1], r = 0; y < b[3]; y += 18, r++) { ctx.beginPath(); ctx.moveTo(b[0], y); ctx.lineTo(b[2], y); ctx.stroke(); for (let x = b[0] + (r % 2) * 22; x < b[2]; x += 44) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 18); ctx.stroke(); } }
      if (mat === "Grass") for (let i = 0; i < 160; i++) { const x = b[0] + Math.random() * (b[2] - b[0]), y = b[1] + Math.random() * (b[3] - b[1]); ctx.strokeStyle = "#3E8E22"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y - 6); ctx.stroke(); }
      if (mat === "Sand") for (let i = 0; i < 260; i++) { ctx.fillStyle = "rgba(150,110,40,.35)"; ctx.fillRect(b[0] + Math.random() * (b[2] - b[0]), b[1] + Math.random() * (b[3] - b[1]), 2, 2); }
      if (mat === "Metal") { ctx.strokeStyle = "rgba(255,255,255,.4)"; for (let x = b[0]; x < b[2]; x += 6) { ctx.beginPath(); ctx.moveTo(x, b[1]); ctx.lineTo(x, b[3]); ctx.stroke(); } }
      if (mat === "Glass") { ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.beginPath(); ctx.moveTo(b[0] + 30, b[1]); ctx.lineTo(b[0] + 60, b[1]); ctx.lineTo(b[0], b[3] - 40); ctx.lineTo(b[0], b[3] - 70); ctx.fill(); }
      ctx.fillStyle = `rgba(0,0,0,${shade})`; if (mat !== "Neon") ctx.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
      ctx.restore(); ctx.strokeStyle = "#1D2B3A"; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke();
    }
    S.loop(dt => {
      t += dt; const night = mat === "Neon";
      ctx.fillStyle = night ? "#14213D" : "#BFE3F5"; ctx.fillRect(0, 0, W, H);
      if (mat === "Glass") { ctx.fillStyle = "#E63946"; ctx.beginPath(); ctx.arc(400, 210, 40, 0, 7); ctx.fill(); txt(ctx, "後面的球", 400, 270, { c: "#1D2B3A", a: "center", s: 14 }); }
      const cx = 400, cy = 220, s = 110, a = Math.sin(t * 0.8) * 0.35;
      const dx = Math.cos(a) * s, dy = Math.sin(a) * s * 0.5;
      const top = [[cx, cy - s * 0.6 - dy], [cx + dx, cy - s * 0.35], [cx, cy - s * 0.1 + dy], [cx - dx, cy - s * 0.35]];
      const left = [[cx - dx, cy - s * 0.35], [cx, cy - s * 0.1 + dy], [cx, cy + s * 0.9 + dy], [cx - dx, cy + s * 0.65]];
      const right = [[cx, cy - s * 0.1 + dy], [cx + dx, cy - s * 0.35], [cx + dx, cy + s * 0.65], [cx, cy + s * 0.9 + dy]];
      if (night) { ctx.shadowColor = color; ctx.shadowBlur = 60; }
      face(left, color, .15); face(right, color, .3); face(top, color, 0); ctx.shadowBlur = 0;
      txt(ctx, `${ZHM[mat]}　Material = ${mat}`, 20, 36, { c: night ? "#fff" : "#0A3D62", b: 1, s: 22 });
      const tips = { Plastic: "最基本的塑膠，適合大部分東西", Wood: "木頭：碼頭、地板、家具", Brick: "磚頭：牆壁、煙囪", Glass: "玻璃：窗戶（記得 Transparency 0.5）", Neon: "霓虹：會發光！燈、招牌、金幣", Grass: "草地：花園、地面", Metal: "金屬：機器、欄杆", Sand: "沙子：沙灘、沙漠" };
      txt(ctx, tips[mat], 20, 380, { c: night ? "#fff" : "#1D2B3A", s: 18 });
    });
  });

  /* ================= W3 地形筆刷 ================= */
  def("brush", { w: 9, title: "地形筆刷實驗", desc: "繪製（新增／減去）、平滑、平地化、海平面" }, c => {
    const S = frame(c, "地形筆刷實驗（側面看）", "選一種工具，在畫面上<b>按住拖曳</b>。試試看：「筆刷大小」和「強度」改變後有什麼不同？用海平面做出湖泊和河流！");
    const { ctx, W, H } = S; const N = 200; let hgt = new Array(N).fill(0).map((_, i) => 90 + Math.sin(i / 18) * 20);
    let tool = "add", size = 12, str = 3, sea = 60, down = false, mx = 0;
    S.seg([["add", "繪製：新增"], ["sub", "繪製：減去"], ["smooth", "平滑"], ["flat", "平地化"], ["sea", "海平面"]], tool, v => (tool = v));
    S.range("筆刷大小", 3, 30, 1, size, v => v, v => (size = v)); S.range("強度", 1, 8, 1, str, v => v, v => (str = v));
    S.btn("🏝️ 產生", () => { const k = Math.random() * 10; hgt = hgt.map((_, i) => 60 + 120 * Math.max(0, Math.sin(i / 60 + k)) * Math.exp(-Math.pow((i - 100) / 70, 2)) + Math.sin(i / 7 + k) * 10); }, true);
    S.btn("🧹 清除", () => { hgt = hgt.map(() => 40); }, true);
    const col = i => (i * W) / N;
    S.cv.addEventListener("pointerdown", e => { down = true; mx = S.pos(e).x; S.cv.setPointerCapture(e.pointerId); });
    S.cv.addEventListener("pointermove", e => { mx = S.pos(e).x; if (down && tool === "sea") sea = Math.max(10, Math.min(300, H - S.pos(e).y)); });
    S.cv.addEventListener("pointerup", () => (down = false));
    let flatH = null;
    S.loop(dt => {
      if (down && tool !== "sea") {
        const ci = Math.round((mx / W) * N);
        if (tool === "flat" && flatH === null) flatH = hgt[Math.max(0, Math.min(N - 1, ci))];
        for (let i = ci - size; i <= ci + size; i++) {
          if (i < 0 || i >= N) continue; const f = Math.cos(((i - ci) / size) * Math.PI / 2), k = str * f * dt * 25;
          if (tool === "add") hgt[i] = Math.min(330, hgt[i] + k);
          if (tool === "sub") hgt[i] = Math.max(5, hgt[i] - k);
          if (tool === "smooth") { const a = (hgt[Math.max(0, i - 2)] + hgt[Math.min(N - 1, i + 2)]) / 2; hgt[i] += (a - hgt[i]) * Math.min(1, k / 10); }
          if (tool === "flat") hgt[i] += (flatH - hgt[i]) * Math.min(1, k / 8);
        }
      } else flatH = null;
      ctx.fillStyle = "#BFE3F5"; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < N; i++) {
        const h = hgt[i], x = col(i), y = H - h;
        ctx.fillStyle = "#7A5C3E"; ctx.fillRect(x, y, W / N + 1, h);
        ctx.fillStyle = h > 230 ? "#F4F7FA" : h > 170 ? "#8D8D8D" : h < sea + 12 ? "#E8D29B" : "#5AA832"; ctx.fillRect(x, y, W / N + 1, 10);
      }
      ctx.fillStyle = "rgba(46,120,200,.55)";
      for (let i = 0; i < N; i++) if (hgt[i] < sea) ctx.fillRect(col(i), H - sea, W / N + 1, sea - hgt[i]);
      ctx.strokeStyle = "rgba(30,90,160,.8)"; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(0, H - sea); ctx.lineTo(W, H - sea); ctx.stroke(); ctx.setLineDash([]);
      txt(ctx, `海平面 ${Math.round(sea)}`, W - 10, H - sea - 6, { c: "#0A3D62", a: "right", s: 14, b: 1 });
      if (tool !== "sea") { ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, 40, (size * W) / N, 0, 7); ctx.stroke(); }
      txt(ctx, "高處自動變成岩石、雪；水邊變沙灘", 14, 28, { c: "#0A3D62", s: 15, b: 1 });
    });
  });

  /* ================= W4 看得到／摸得到 ================= */
  def("collide", { w: 5, title: "看得到？摸得到？", desc: "Transparency 與 CanCollide 的四種組合" }, c => {
    const S = frame(c, "看得到？摸得到？（Transparency × CanCollide）", "改變中間那塊板子的設定，按 ▶ 讓方塊人跑過去。<b>Transparency</b> 決定看不看得到，<b>CanCollide</b> 決定踩不踩得到。打開「老師視角」可以看到隱形的零件。");
    const { ctx, W, H } = S; let tr = 0, cc = true, teacher = false, run = false, hx = 60, hy = 280, vy = 0;
    S.seg([[0, "Transparency 0"], [1, "Transparency 1"]], 0, v => (tr = v));
    S.seg([[true, "CanCollide ✔"], [false, "CanCollide ✘"]], true, v => (cc = v));
    S.check("老師視角（顯示隱形物件）", false, v => (teacher = v));
    S.btn("▶ 跑！", () => { run = true; hx = 60; hy = 280; vy = 0; }); S.btn("↺", () => { run = false; hx = 60; hy = 280; vy = 0; }, true);
    const plat = [[0, 280, 230], [570, 280, 230]], mid = { x: 300, y: 280, w: 200 };
    S.loop(dt => {
      if (run) {
        hx += 150 * dt; let ground = 999;
        plat.forEach(p => { if (hx > p[0] && hx < p[0] + p[2]) ground = p[1]; });
        if (cc && hx > mid.x && hx < mid.x + mid.w) ground = mid.y;
        if (hx > 230 && hx < 300 && hy >= 280) vy = -330;
        vy += 900 * dt; hy += vy * dt; if (hy > ground && hy - vy * dt <= ground + 2) { hy = ground; vy = 0; }
        if (hy > H + 80 || hx > W - 40) run = false;
      }
      ctx.fillStyle = "#BFE3F5"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#E85D04"; ctx.fillRect(0, 360, W, 40); txt(ctx, "岩漿", 400, 388, { a: "center", b: 1 });
      plat.forEach(p => { ctx.fillStyle = "#8D6E63"; ctx.fillRect(p[0], p[1], p[2], 22); });
      if (tr === 0) { ctx.fillStyle = "#9AD1F5"; ctx.fillRect(mid.x, mid.y, mid.w, 22); ctx.strokeStyle = "#1D2B3A"; ctx.strokeRect(mid.x, mid.y, mid.w, 22); }
      else if (teacher) { ctx.setLineDash([6, 5]); ctx.strokeStyle = "#D64545"; ctx.lineWidth = 2; ctx.strokeRect(mid.x, mid.y, mid.w, 22); ctx.setLineDash([]); txt(ctx, "（隱形）", 400, 318, { c: "#D64545", a: "center", s: 14 }); }
      hero(ctx, hx, hy);
      const res = tr === 0 && cc ? "一般地板：看得到、踩得到" : tr === 0 && !cc ? "假地板：看得到，卻會穿過去！" : tr === 1 && cc ? "隱形地板：看不到，卻踩得到！" : "什麼都沒有：看不到也踩不到";
      txt(ctx, res, 20, 36, { c: "#0A3D62", b: 1, s: 22 });
    });
  });

  /* ================= W4 跳躍距離量尺 ================= */
  def("jump", { w: 15, title: "跳躍距離量尺", desc: "跳板間距多少才跳得過？" }, c => {
    const S = frame(c, "跳躍距離量尺", "調整兩塊跳板的間距（studs），按 ▶ 跳！一般角色助跑後大約能跳過 <b>10–12 studs</b>。好的跑酷：大部分關卡 6–9 studs，最後幾關再接近極限。");
    const { ctx, W, H } = S, U = 26; let gap = 8, t = -1, res = "";
    S.range("間距", 2, 16, 1, gap, v => v + " 個磚塊", v => { gap = v; t = -1; res = ""; });
    S.btn("▶ 跳！", () => { t = 0; res = ""; });
    const L = 80, P1 = 240;
    S.loop(dt => {
      const p2 = P1 + gap * U, maxD = 11 * U;
      ctx.fillStyle = "#BFE3F5"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#E85D04"; ctx.fillRect(0, 350, W, 50);
      ctx.fillStyle = "#8D6E63"; ctx.fillRect(L, 260, P1 - L, 24); ctx.fillRect(p2, 260, 200, 24);
      for (let i = 0; i <= gap; i++) { const x = P1 + i * U; ctx.fillStyle = "#0A3D62"; ctx.fillRect(x, 300, 2, i % 2 ? 8 : 14); if (i % 2 === 0) txt(ctx, i, x, 334, { c: "#0A3D62", a: "center", s: 13 }); }
      let hx = 130, hy = 260;
      if (t >= 0) {
        t += dt; const run = Math.min(t, 0.7) / 0.7; hx = 130 + run * (P1 - 130);
        if (t > 0.7) { const k = (t - 0.7) / 0.75; const d = Math.min(k, 1) * maxD; hx = P1 + d; hy = 260 - Math.sin(Math.min(k, 1) * Math.PI) * 110;
          if (k >= 1) { if (P1 + maxD >= p2 + 5) { hx = Math.max(hx, p2 + 20); res = "🎉 成功跳過！"; } else { hy = 260 + (k - 1) * 400; res = "😱 掉進岩漿了！"; } if (k > 1.6) t = -2; } }
      }
      hero(ctx, hx, Math.min(hy, 420));
      txt(ctx, `間距 ${gap} studs　${gap <= 6 ? "簡單" : gap <= 9 ? "剛好" : gap <= 11 ? "很難" : "不可能！"}`, 20, 36, { c: "#0A3D62", b: 1, s: 22 });
      if (res) txt(ctx, res, W / 2, 120, { c: res.includes("成功") ? "#2E9E5B" : "#D64545", b: 1, s: 30, a: "center" });
    });
  });

  /* ================= W4 鉸鏈：轉盤與蹺蹺板 ================= */
  def("hinge", { w: 12, title: "鉸鏈關節：轉盤與蹺蹺板", desc: "HingeConstraint 的 Motor 與 None" }, c => {
    const S = frame(c, "鉸鏈關節：轉盤與蹺蹺板", "<b>轉盤</b>：ActuatorType＝Motor 時會自己轉，AngularVelocity 決定速度和方向；轉盤若勾了 Anchored 就動不了！<b>蹺蹺板</b>：ActuatorType＝None，靠角色的重量傾斜。");
    const { ctx, W, H } = S; let mode = "spin", act = "Motor", vel = 1, anch = false, ang = 0, kid = 0, tilt = 0;
    S.seg([["spin", "轉盤（從上面看）"], ["saw", "蹺蹺板（從側面看）"]], mode, v => (mode = v));
    S.seg([["Motor", "Motor"], ["None", "None"]], act, v => (act = v));
    S.range("AngularVelocity", -3, 3, 0.5, vel, v => v, v => (vel = v));
    S.check("轉盤 Anchored", false, v => (anch = v));
    S.range("角色位置", -1, 1, 0.1, 0, v => (v < -0.05 ? "左" : v > 0.05 ? "右" : "中間"), v => (kid = v));
    S.loop(dt => {
      ctx.fillStyle = "#6DB36D"; ctx.fillRect(0, 0, W, H);
      if (mode === "spin") {
        if (act === "Motor" && !anch) ang += vel * dt;
        ctx.save(); ctx.translate(400, 200); ctx.rotate(ang);
        ctx.fillStyle = "#F4A261"; ctx.beginPath(); ctx.arc(0, 0, 140, 0, 7); ctx.fill(); ctx.strokeStyle = "#1D2B3A"; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = "#E76F51"; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.fillRect(-10, -140, 20, 140); }
        hero(ctx, 90, 0, 0.8, "#FFC93C"); ctx.restore();
        ctx.fillStyle = "#555"; ctx.beginPath(); ctx.arc(400, 200, 14, 0, 7); ctx.fill();
        const st = anch ? "❌ 轉盤被 Anchored 固定住，轉不動" : act === "None" ? "None：沒有馬達，不會自己轉" : vel === 0 ? "速度是 0，不會轉" : `轉動中：${vel > 0 ? "逆時針" : "順時針"}，速度 ${Math.abs(vel)}`;
        txt(ctx, st, 20, 36, { c: "#fff", b: 1, s: 20 });
      } else {
        const target = act === "None" ? kid * 0.35 : 0; tilt += (target - tilt) * Math.min(1, dt * 2.5);
        ctx.fillStyle = "#BFE3F5"; ctx.fillRect(0, 0, W, 300);
        ctx.fillStyle = "#555"; ctx.beginPath(); ctx.moveTo(370, 300); ctx.lineTo(430, 300); ctx.lineTo(400, 240); ctx.fill();
        ctx.save(); ctx.translate(400, 240); ctx.rotate(tilt); ctx.fillStyle = "#A0703C"; ctx.fillRect(-260, -14, 520, 18); hero(ctx, kid * 230, -14); ctx.restore();
        txt(ctx, act === "None" ? "None：角色站哪邊，哪邊就往下" : "Motor 模式會一直轉，不適合做蹺蹺板（請切換成 None）", 20, 36, { c: "#0A3D62", b: 1, s: 20 });
      }
    });
  });

  /* ================= W5 事件流程動畫 ================= */
  def("event", { w: 11, title: "事件流程動畫：Touched 怎麼運作？", desc: "一步一步看碎裂玻璃程式" }, c => {
    const S = frame(c, "事件流程動畫：玻璃怎麼知道被踩到？", "按 ▶ 播放，或用「下一步」慢慢看：角色碰到玻璃 → <b>Touched 事件</b>發出通知 → 執行 <b>breakGlass</b> 函式 → 一行一行改變玻璃的屬性。右邊綠色那一行就是「現在正在執行」的程式。", 800, 420);
    const { ctx, W, H } = S;
    const code = ["local function breakGlass(hit)", "  if 是角色 then", "    glass.Transparency = 0.8", "    task.wait(0.3)", "    glass.CanCollide = false", "    task.wait(3)", "    glass.Transparency = 0.3", "    glass.CanCollide = true", "  end", "end", "glass.Touched:Connect(breakGlass)"];
    const seq = [{ l: -1, d: 1.2, m: "角色走向玻璃……" }, { l: 10, d: 1.2, m: "💥 碰到了！Touched 事件發出通知" }, { l: 0, d: 1, m: "呼叫 breakGlass，hit＝角色的腳" }, { l: 1, d: 1, m: "檢查：碰到的是角色嗎？是！" }, { l: 2, d: 1, m: "玻璃變得很透明" }, { l: 3, d: 0.8, m: "等 0.3 秒……" }, { l: 4, d: 1.6, m: "CanCollide = false，角色掉下去！" }, { l: 5, d: 1.8, m: "等 3 秒……" }, { l: 6, d: 0.8, m: "玻璃恢復顏色" }, { l: 7, d: 1, m: "又可以踩了" }, { l: 9, d: 1, m: "函式結束，等待下一次被碰到" }];
    let k = 0, tt = 0, playing = false;
    const reset = () => { k = 0; tt = 0; };
    S.btn("▶ 播放", () => { if (k >= seq.length - 1) reset(); playing = true; }); S.btn("⏸ 暫停", () => (playing = false), true);
    S.btn("下一步 ⏭", () => { playing = false; k = Math.min(seq.length - 1, k + 1); tt = 0; }, true); S.btn("↺ 重來", () => { playing = false; reset(); }, true);
    S.loop(dt => {
      if (playing) { tt += dt; if (tt > seq[k].d) { tt = 0; if (k < seq.length - 1) k++; else playing = false; } }
      const st = seq[k], prog = Math.min(1, tt / st.d);
      ctx.fillStyle = "#1B2A3A"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#E85D04"; ctx.fillRect(0, 370, 420, 50);
      ctx.fillStyle = "#8D6E63"; ctx.fillRect(0, 250, 120, 20); ctx.fillRect(300, 250, 120, 20);
      const tr = k >= 4 && k <= 7 ? 0.8 : 0.3, solid = !(k >= 6 && k <= 8);
      ctx.fillStyle = `rgba(154,209,245,${1 - tr})`; ctx.fillRect(130, 250, 160, 20); ctx.strokeStyle = solid ? "#9AD1F5" : "#D64545"; ctx.setLineDash(solid ? [] : [5, 4]); ctx.strokeRect(130, 250, 160, 20); ctx.setLineDash([]);
      let hx = 60, hy = 250;
      if (k === 0) hx = 60 + prog * 120; else if (k < 6) hx = 180; else if (k === 6) { hx = 180; hy = 250 + prog * 140; } else { hx = 180; hy = 999; }
      if (hy < 420) hero(ctx, hx, hy);
      if (k === 1) { ctx.strokeStyle = "#FFD166"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(180, 252, 20 + prog * 30, 0, 7); ctx.stroke(); }
      txt(ctx, `Transparency = ${tr}`, 20, 40, { c: "#9AD1F5", s: 16 }); txt(ctx, `CanCollide = ${solid}`, 20, 64, { c: solid ? "#9EE493" : "#FF8A8A", s: 16 });
      txt(ctx, st.m, 20, 120, { c: "#FFD166", b: 1, s: 19 });
      codePanel(ctx, code, 440, 40, 340, st.l);
      txt(ctx, `步驟 ${k + 1} / ${seq.length}`, 440, 30, { c: "#9FB8CF", s: 14 });
    });
  });

  /* ================= W6 迴圈旋轉計數器 ================= */
  def("loop", { w: 14, title: "while 迴圈旋轉計數器", desc: "每次轉幾度？等多久？" }, c => {
    const S = frame(c, "while 迴圈旋轉計數器", "改變「每次轉幾度」和「每次等多久」，看風車速度與迴圈次數。勾選「拿掉 task.wait」看看會發生什麼事（只是模擬，不會真的當機）。");
    const { ctx, W, H } = S; let deg = 2, wait = 0.03, nowait = false, ang = 0, count = 0, acc = 0, freeze = 0;
    S.range("每次轉", 1, 20, 1, deg, v => v + "°", v => (deg = v));
    S.range("task.wait", 0.01, 0.5, 0.01, wait, v => v.toFixed(2) + " 秒", v => (wait = v));
    S.check("拿掉 task.wait", false, v => { nowait = v; freeze = 0; });
    S.btn("↺ 歸零", () => { count = 0; ang = 0; }, true);
    S.loop(dt => {
      if (!nowait) { acc += dt; while (acc >= wait) { acc -= wait; ang += deg; count++; } } else freeze += dt;
      ctx.fillStyle = "#BFE3F5"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#6DB36D"; ctx.fillRect(0, 340, W, 60);
      ctx.fillStyle = "#EEE"; ctx.fillRect(190, 140, 20, 200); ctx.save(); ctx.translate(200, 140); ctx.rotate(-ang * Math.PI / 180);
      ctx.fillStyle = "#F4F7FA"; ctx.strokeStyle = "#1D2B3A"; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); rr(ctx, -8, 0, 16, 110, 6); ctx.fill(); ctx.stroke(); } ctx.restore();
      ctx.fillStyle = "#555"; ctx.beginPath(); ctx.arc(200, 140, 10, 0, 7); ctx.fill();
      codePanel(ctx, ["while true do", "    blade.CFrame = blade.CFrame *", `        CFrame.Angles(0, 0, math.rad(${deg}))`, nowait ? "    -- （task.wait 被拿掉了！）" : `    task.wait(${wait.toFixed(2)})`, "end"], 340, 30, 440, [0, 1, 3][Math.floor(performance.now() / 300) % 3], { s: 14 });
      txt(ctx, `迴圈次數：${count}`, 380, 210, { c: "#0A3D62", b: 1, s: 24 });
      txt(ctx, `每秒約轉 ${nowait ? "∞" : Math.round(deg / wait)} 度`, 380, 250, { c: "#0A3D62", s: 20 });
      if (nowait && freeze > 0.4) {
        ctx.fillStyle = "rgba(255,255,255,.88)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#fff"; ctx.strokeStyle = "#999"; rr(ctx, 170, 110, 460, 170, 10); ctx.fill(); ctx.stroke();
        txt(ctx, "Roblox Studio 沒有回應", 400, 160, { c: "#1D2B3A", b: 1, s: 24, a: "center" });
        txt(ctx, "迴圈沒有休息，電腦一直轉、一直轉……", 400, 200, { c: "#5B6B7B", s: 17, a: "center" });
        txt(ctx, "👉 迴圈裡一定要放 task.wait！", 400, 245, { c: "#D64545", b: 1, s: 20, a: "center" });
      }
    });
  });

  /* ================= W6 Easing 曲線賽跑 ================= */
  def("easing", { w: 31, title: "Easing 曲線賽跑", desc: "Linear、Sine、Bounce、Elastic……哪個最好看？" }, c => {
    const S = frame(c, "Easing 曲線賽跑", "所有方塊都在<b>同樣時間</b>內從左邊移到右邊，但速度變化不同。電梯用 <b>Sine InOut</b> 最舒服；彈跳的東西可以試 <b>Bounce</b>。");
    const { ctx, W, H } = S; let dir = "InOut", dur = 2, t = -0.5;
    const ease = {
      Linear: x => x, Sine: x => 1 - Math.cos(x * Math.PI / 2), Quad: x => x * x, Back: x => 2.70158 * x * x * x - 1.70158 * x * x,
      Bounce: x => 1 - bo(1 - x), Elastic: x => x === 0 || x === 1 ? x : -Math.pow(2, 10 * x - 10) * Math.sin((x * 10 - 10.75) * (2 * Math.PI / 3))
    };
    function bo(x) { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; }
    const apply = (f, x) => dir === "In" ? f(x) : dir === "Out" ? 1 - f(1 - x) : x < .5 ? f(2 * x) / 2 : 1 - f(2 - 2 * x) / 2;
    S.seg([["In", "In"], ["Out", "Out"], ["InOut", "InOut"]], dir, v => (dir = v));
    S.range("時間", 0.5, 4, 0.5, dur, v => v + " 秒", v => (dur = v));
    S.btn("▶ 開跑", () => (t = 0));
    const cols = ["#E63946", "#2E9CCA", "#F4A261", "#6A4C93", "#2E9E5B", "#E9B949"];
    S.loop(dt => {
      if (t >= 0) t += dt;
      const x = Math.max(0, Math.min(1, t / dur));
      ctx.fillStyle = "#F7F9FB"; ctx.fillRect(0, 0, W, H);
      Object.keys(ease).forEach((k, i) => {
        const y = 30 + i * 60; ctx.fillStyle = i % 2 ? "#EEF3F8" : "#fff"; ctx.fillRect(0, y - 10, W, 60);
        txt(ctx, k, 16, y + 26, { c: "#1D2B3A", b: 1, s: 17 });
        ctx.strokeStyle = "#C9D6E2"; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(130, y + 20); ctx.lineTo(760, y + 20); ctx.stroke(); ctx.setLineDash([]);
        const px = 130 + apply(ease[k], x) * 600; ctx.fillStyle = cols[i]; rr(ctx, px, y + 2, 36, 36, 6); ctx.fill();
      });
      txt(ctx, `EasingStyle.???  ・  EasingDirection.${dir}`, W - 16, H - 10, { c: "#5B6B7B", s: 14, a: "right" });
    });
  });

  /* ================= W8 變數盒子 ================= */
  def("variable", { w: 22, title: "變數盒子", desc: "Coins.Value 怎麼變？" }, c => {
    const S = frame(c, "變數盒子：Coins 的數字怎麼變？", "變數就像一個<b>有名字的盒子</b>，裡面放一個數字。程式可以把數字拿出來、加上去、再放回去。點按鈕看看盒子裡的數字怎麼變。");
    const { ctx, W, H } = S; let val = 0, fly = [], last = "Coins.Value = 0";
    const add = (n, icon, code) => { fly.push({ n, icon, t: 0 }); last = code; };
    S.btn("🪙 撿金幣 +1", () => add(1, "🪙", "Coins.Value += 1")); S.btn("💎 撿寶石 +5", () => add(5, "💎", "Coins.Value += 5"));
    S.btn("☠️ 假金幣 −2", () => add(-2, "☠️", "Coins.Value -= 2"), true); S.btn("↺ 歸零", () => { val = 0; last = "Coins.Value = 0"; }, true);
    S.loop(dt => {
      ctx.fillStyle = "#FFF6E5"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#C8955B"; rr(ctx, 470, 150, 220, 170, 14); ctx.fill(); ctx.fillStyle = "#A0703C"; ctx.fillRect(460, 140, 240, 30);
      ctx.fillStyle = "#fff"; rr(ctx, 520, 185, 120, 40, 8); ctx.fill(); txt(ctx, "Coins", 580, 213, { c: "#1D2B3A", b: 1, a: "center", s: 20 });
      txt(ctx, val, 580, 290, { c: "#fff", b: 1, a: "center", s: 54 });
      fly = fly.filter(f => { f.t += dt * 1.6; const x = 120 + (580 - 120) * f.t, y = 220 - Math.sin(f.t * Math.PI) * 140; txt(ctx, f.icon, x, y, { s: 40, a: "center" }); if (f.t >= 1) { val += f.n; return false; } return true; });
      hero(ctx, 120, 330, 1.4);
      codePanel(ctx, [last], 40, 30, 380, 0, { s: 18, lh: 34 });
      txt(ctx, "變數名稱 → Coins　｜　盒子裡的數字 → Coins.Value", 400, 385, { c: "#5B6B7B", a: "center", s: 16 });
    });
  });

  /* ================= W8 debounce 防重複 ================= */
  def("debounce", { w: 18, title: "debounce 防重複觸發", desc: "為什麼碰一下加了好多分？" }, c => {
    const S = frame(c, "debounce：碰一下，為什麼加了好多分？", "角色的腳、腿、身體都會碰到金幣，所以 <b>Touched 會在很短的時間觸發好幾次</b>（黃色閃光）。沒有防重複時，每次都加分；有了 <b>collected</b> 變數，只算第一次。");
    const { ctx, W, H } = S; let on = false, t = -1, score = 0, log = [], hits = [], coinGone = false;
    S.seg([[false, "沒有防重複"], [true, "有防重複（collected）"]], false, v => (on = v));
    S.btn("▶ 走過金幣", () => { t = 0; score = 0; log = []; coinGone = false; hits = [0.2, 0.28, 0.33, 0.41, 0.47, 0.55].map(x => ({ x, done: false })); });
    S.loop(dt => {
      if (t >= 0) { t += dt * 0.35; hits.forEach((h, i) => { if (!h.done && t > h.x) { h.done = true; let added = false; if (!coinGone || !on) { if (!on || !coinGone) { score++; added = true; if (on) coinGone = true; } } log.push(`Touched 第 ${i + 1} 次 → ${added ? "加 1 分 ✅" : "已經撿過了，略過 ⛔"}`); } }); if (t > 1) t = -1; }
      ctx.fillStyle = "#FFF6E5"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#E8D29B"; ctx.fillRect(0, 300, 430, 100);
      const hx = 40 + Math.max(0, t < 0 ? (log.length ? 1 : 0) : t) * 380;
      if (!(on && coinGone)) { ctx.fillStyle = "#FFC93C"; ctx.beginPath(); ctx.ellipse(220, 270, 10, 26, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "#B8860B"; ctx.lineWidth = 2; ctx.stroke(); }
      hits.forEach(h => { if (h.done && t >= 0 && t - h.x < 0.05) { ctx.fillStyle = "rgba(255,209,102,.8)"; ctx.beginPath(); ctx.arc(220, 270, 40, 0, 7); ctx.fill(); } });
      hero(ctx, hx, 300, 1.3);
      txt(ctx, `分數：${score}`, 40, 50, { c: "#0A3D62", b: 1, s: 30 });
      ctx.fillStyle = "#152231"; rr(ctx, 450, 20, 330, 360, 10); ctx.fill(); txt(ctx, "輸出", 465, 46, { c: "#9FB8CF", s: 15, b: 1 });
      log.slice(-12).forEach((l, i) => txt(ctx, l, 465, 76 + i * 26, { c: l.includes("✅") ? "#9EE493" : "#FF9E9E", s: 15 }));
    });
  });

  /* ================= W9 if／else 分岔路 ================= */
  def("ifelse", { w: 23, title: "if／else 分岔路", desc: "金幣夠不夠？NPC 說不同的話" }, c => {
    const S = frame(c, "if／else 分岔路", "拉動「玩家的金幣」，按 ▶ 跟村長說話。小球會依照條件走向不同的路：條件<b>成立</b>走左邊（then），<b>不成立</b>走右邊（else）。也可以換比較符號試試看。", 800, 420);
    const { ctx, W, H } = S; let coins = 3, op = ">=", t = -1, need = 5;
    S.range("玩家的金幣", 0, 10, 1, coins, v => v + " 枚", v => { coins = v; t = -1; });
    S.seg([[">=", ">="], [">", ">"], ["==", "=="], ["<", "<"]], op, v => { op = v; t = -1; });
    S.btn("▶ 跟村長說話", () => (t = 0));
    const test = () => op === ">=" ? coins >= need : op === ">" ? coins > need : op === "==" ? coins === need : coins < need;
    S.loop(dt => {
      ctx.fillStyle = "#F7F9FB"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#6A4C93"; rr(ctx, 260, 30, 280, 60, 30); ctx.fill(); txt(ctx, `if coins.Value ${op} ${need} then`, 400, 68, { a: "center", b: 1, s: 19 });
      ctx.strokeStyle = "#9FB8CF"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(400, 90); ctx.lineTo(400, 140); ctx.lineTo(200, 220); ctx.moveTo(400, 140); ctx.lineTo(600, 220); ctx.stroke();
      txt(ctx, "✔ 成立（then）", 230, 170, { c: "#2E9E5B", b: 1, s: 16 }); txt(ctx, "✘ 不成立（else）", 470, 170, { c: "#D64545", b: 1, s: 16 });
      ctx.fillStyle = "#EAF7EF"; rr(ctx, 60, 220, 280, 110, 14); ctx.fill(); txt(ctx, "「太棒了！這把神殿鑰匙", 200, 262, { c: "#1D6B3E", a: "center", s: 17 }); txt(ctx, "送給你！」🗝️", 200, 290, { c: "#1D6B3E", a: "center", s: 17 });
      ctx.fillStyle = "#FCECEC"; rr(ctx, 460, 220, 280, 110, 14); ctx.fill(); txt(ctx, "「幫我找到 5 枚金幣，", 600, 262, { c: "#8E2424", a: "center", s: 17 }); txt(ctx, "我就給你鑰匙！」", 600, 290, { c: "#8E2424", a: "center", s: 17 });
      const ok = test();
      if (t >= 0) {
        t += dt * 0.7; let bx = 400, by = 90;
        if (t < 0.35) by = 90 + (t / 0.35) * 50; else { const k = Math.min(1, (t - 0.35) / 0.4); bx = 400 + (ok ? -200 : 200) * k; by = 140 + 80 * k; }
        ctx.fillStyle = "#FFC93C"; ctx.beginPath(); ctx.arc(bx, by, 14, 0, 7); ctx.fill(); ctx.strokeStyle = "#1D2B3A"; ctx.lineWidth = 2; ctx.stroke();
        if (t > 0.8) { ctx.strokeStyle = ok ? "#2E9E5B" : "#D64545"; ctx.lineWidth = 5; rr(ctx, ok ? 60 : 460, 220, 280, 110, 14); ctx.stroke(); }
      }
      txt(ctx, `${coins} ${op} ${need} → ${ok ? "true（成立）" : "false（不成立）"}`, 400, 380, { c: ok ? "#2E9E5B" : "#D64545", a: "center", b: 1, s: 22 });
    });
  });

  /* ================= W10 XYZ 座標探險（three.js） ================= */
  def("xyz", { w: 27, title: "XYZ 座標探險", desc: "拖動滑桿把方塊移到寶藏的位置" }, c => {
    const box = el(`<div class="sim"><h3>🧪 XYZ 座標探險</h3><div class="stage" style="height:400px"><div class="hud">紅＝X（左右）　綠＝Y（上下）　藍＝Z（前後）<br>拖曳畫面可以轉動視角</div></div><div class="ctrls"></div><div class="simnote">任務：把灰色方塊移到<b>寶藏</b>的座標上！Position 有三個數字 (X, Y, Z)。找到後會出現下一個寶藏。</div></div>`);
    c.append(box); const stage = box.querySelector(".stage"), ctrls = box.querySelector(".ctrls");
    if (!window.THREE) return;
    const T = THREE, R = new T.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(2, devicePixelRatio)); stage.append(R.domElement);
    const scene = new T.Scene(); scene.background = new T.Color("#DCEFFA");
    const cam = new T.PerspectiveCamera(50, 2, 0.1, 300);
    scene.add(new T.HemisphereLight("#fff", "#88a", 1)); const dl = new T.DirectionalLight("#fff", .5); dl.position.set(10, 20, 15); scene.add(dl);
    scene.add(new T.GridHelper(20, 20, "#7FA7C5", "#B7D2E6"));
    const axis = (dir, col) => { const a = new T.ArrowHelper(dir, new T.Vector3(0, 0, 0), 11, col, 1, .6); scene.add(a); };
    axis(new T.Vector3(1, 0, 0), "#E63946"); axis(new T.Vector3(0, 1, 0), "#2E9E5B"); axis(new T.Vector3(0, 0, 1), "#2E6EB5");
    const part = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshLambertMaterial({ color: "#A3A3A3" })); scene.add(part);
    const chest = new T.Mesh(new T.BoxGeometry(1.2, .9, .9), new T.MeshLambertMaterial({ color: "#E9B949", transparent: true, opacity: .75 })); scene.add(chest);
    const guide = new T.LineSegments(new T.BufferGeometry(), new T.LineDashedMaterial({ color: "#555", dashSize: .3, gapSize: .2 })); scene.add(guide);
    const p = { x: 0, y: 0, z: 0 }; const goals = [[3, 0, 2], [-4, 5, 1], [6, 2, -5], [-2, 8, -3], [0, 3, 6]]; let gi = 0;
    const msg = el(`<span class="pill"></span>`);
    const sl = ["x", "y", "z"].map((k, i) => { const l = el(`<label style="color:${["#E63946", "#2E9E5B", "#2E6EB5"][i]}">${k.toUpperCase()}<input type="range" min="${k === "y" ? 0 : -9}" max="9" step="1" value="0"><span class="val">0</span></label>`); const inp = l.querySelector("input"); inp.oninput = () => { p[k] = +inp.value; l.querySelector(".val").textContent = inp.value; upd(); }; ctrls.append(l); return inp; });
    ctrls.append(msg);
    function upd() {
      part.position.set(p.x, p.y + .5, p.z);
      const g = goals[gi]; chest.position.set(g[0], g[1] + .45, g[2]);
      const pts = [p.x, 0, p.z, p.x, p.y + .5, p.z, 0, 0, p.z, p.x, 0, p.z, p.x, 0, 0, p.x, 0, p.z];
      guide.geometry.setAttribute("position", new T.Float32BufferAttribute(pts, 3)); guide.computeLineDistances();
      if (p.x === g[0] && p.y === g[1] && p.z === g[2]) { msg.innerHTML = `🎉 找到寶藏 (${g.join(", ")})！`; setTimeout(() => { gi = (gi + 1) % goals.length; upd(); }, 1200); }
      else msg.innerHTML = `Position = (${p.x}, ${p.y}, ${p.z})　寶藏在 (${g.join(", ")})`;
    }
    upd();
    let yaw = 0.7, pitch = 0.5, drag = null;
    stage.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener("pointermove", e => { if (!drag) return; yaw -= (e.clientX - drag.x) * .01; pitch = Math.max(.1, Math.min(1.4, pitch + (e.clientY - drag.y) * .01)); drag = { x: e.clientX, y: e.clientY }; });
    stage.addEventListener("pointerup", () => (drag = null));
    const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; R.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    new ResizeObserver(resize).observe(stage); resize();
    const tick = () => { const d = 26; cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + 2, Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(0, 3, 0); chest.rotation.y += .01; R.render(scene, cam); requestAnimationFrame(tick); };
    tick();
  });

  /* ================= W11 天空時鐘 ================= */
  def("sky", { w: 16, title: "天空時鐘 ClockTime", desc: "0–24 點天空與光線變化" }, c => {
    const S = frame(c, "天空時鐘：Lighting.ClockTime", "拖動 ClockTime（0–24），或按 ▶ 讓時間自己走，就像晝夜循環程式。注意：<b>18 點以後到 6 點以前</b>是晚上，路燈會自動亮起（🔴 挑戰任務的條件）。");
    const { ctx, W, H } = S; let time = 12, auto = false; const stars = Array.from({ length: 60 }, () => [Math.random() * W, Math.random() * 220]);
    const slider = S.range("ClockTime", 0, 24, 0.1, time, v => v.toFixed(1), v => (time = v));
    S.btn("▶／⏸ 晝夜循環", () => (auto = !auto));
    const mix = (a, b, k) => a.map((x, i) => Math.round(x + (b[i] - x) * k));
    S.loop(dt => {
      if (auto) { time = (time + dt * 1.2) % 24; slider.value = time; slider.dispatchEvent(new Event("input")); }
      const day = Math.max(0, Math.sin(((time - 6) / 12) * Math.PI));
      const top = mix([10, 15, 40], [70, 150, 230], day), bot = mix([30, 30, 70], [190, 225, 250], day);
      const dusk = Math.max(0, 1 - Math.abs(time - 18) / 1.5) + Math.max(0, 1 - Math.abs(time - 6) / 1.5);
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${top})`); g.addColorStop(1, `rgb(${mix(bot, [250, 140, 80], Math.min(1, dusk))})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      if (day < 0.15) stars.forEach(s => { ctx.fillStyle = `rgba(255,255,255,${0.9 - day * 5})`; ctx.fillRect(s[0], s[1], 2, 2); });
      const a = ((time - 6) / 12) * Math.PI, sx = 400 - Math.cos(a) * 330, sy = 330 - Math.sin(a) * 260;
      if (time > 5.5 && time < 18.5) { ctx.fillStyle = "#FFD166"; ctx.beginPath(); ctx.arc(sx, sy, 30, 0, 7); ctx.fill(); }
      const ma = ((time + 6) % 24 / 12) * Math.PI, mxx = 400 - Math.cos(ma) * 330, myy = 330 - Math.sin(ma) * 260;
      if (time < 6.5 || time > 17.5) { ctx.fillStyle = "#F1F1F1"; ctx.beginPath(); ctx.arc(mxx, myy, 22, 0, 7); ctx.fill(); ctx.fillStyle = `rgb(${top})`; ctx.beginPath(); ctx.arc(mxx + 9, myy - 6, 20, 0, 7); ctx.fill(); }
      const shade = 0.25 + day * 0.75;
      ctx.fillStyle = `rgb(${mix([20, 40, 30], [90, 168, 50], shade)})`; ctx.beginPath(); ctx.moveTo(0, 330); ctx.quadraticCurveTo(250, 270, 500, 320); ctx.quadraticCurveTo(650, 300, 800, 330); ctx.lineTo(800, 400); ctx.lineTo(0, 400); ctx.fill();
      const night = time >= 18 || time < 6;
      ctx.fillStyle = "#333"; ctx.fillRect(612, 230, 6, 90); ctx.fillStyle = night ? "#FFE066" : "#888"; ctx.beginPath(); ctx.arc(615, 225, 12, 0, 7); ctx.fill();
      if (night) { const lg = ctx.createRadialGradient(615, 225, 5, 615, 225, 90); lg.addColorStop(0, "rgba(255,224,102,.55)"); lg.addColorStop(1, "rgba(255,224,102,0)"); ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(615, 225, 90, 0, 7); ctx.fill(); }
      const hh = Math.floor(time), mm = Math.floor((time - hh) * 60);
      txt(ctx, `ClockTime = ${time.toFixed(1)}　（${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}）`, 20, 36, { c: day > 0.5 ? "#0A3D62" : "#fff", b: 1, s: 22 });
      txt(ctx, night ? "🌙 晚上：路燈亮" : "☀️ 白天：路燈熄", 20, 66, { c: day > 0.5 ? "#0A3D62" : "#fff", s: 18 });
    });
  });

  /* ================= W11 粒子調整器 ================= */
  def("particle", { w: 17, title: "粒子調整器 ParticleEmitter", desc: "做出雪、雨、火、螢火蟲" }, c => {
    const S = frame(c, "粒子調整器：ParticleEmitter", "先按上面的預設看看，再自己調 <b>Rate</b>（每秒幾顆）、<b>Speed</b>（速度）、<b>Lifetime</b>（存在幾秒）、<b>Acceleration</b>（重力）。");
    const { ctx, W, H } = S; const P = { rate: 40, speed: 4, life: 5, acc: -2, spread: 20, dir: "Bottom", col: "#FFFFFF", glow: false, size: 4 };
    let ps = [], acc = 0; const inputs = {};
    const presets = { 雪: { rate: 40, speed: 3, life: 6, acc: -1, spread: 30, dir: "Bottom", col: "#FFFFFF", glow: false, size: 5 }, 大雨: { rate: 200, speed: 20, life: 2, acc: -8, spread: 2, dir: "Bottom", col: "#8EC9FF", glow: false, size: 2 }, 營火: { rate: 60, speed: 6, life: 1.5, acc: 2, spread: 25, dir: "Top", col: "#FF7B2E", glow: true, size: 7 }, 螢火蟲: { rate: 4, speed: 1, life: 6, acc: 0, spread: 180, dir: "Top", col: "#D7FF5A", glow: true, size: 4 } };
    const sdiv = el(`<div class="seg"></div>`); Object.keys(presets).forEach(k => { const b = el(`<button>${k}</button>`); b.onclick = () => { Object.assign(P, presets[k]); Object.keys(inputs).forEach(n => { inputs[n].value = P[n]; inputs[n].dispatchEvent(new Event("input")); }); }; sdiv.append(b); }); S.ctrls.append(sdiv);
    inputs.rate = S.range("Rate", 1, 250, 1, P.rate, v => v, v => (P.rate = v));
    inputs.speed = S.range("Speed", 0, 25, 1, P.speed, v => v, v => (P.speed = v));
    inputs.life = S.range("Lifetime", 0.5, 8, 0.5, P.life, v => v, v => (P.life = v));
    inputs.acc = S.range("Acceleration Y", -10, 10, 1, P.acc, v => v, v => (P.acc = v));
    inputs.spread = S.range("SpreadAngle", 0, 180, 5, P.spread, v => v + "°", v => (P.spread = v));
    S.loop(dt => {
      acc += dt * P.rate; while (acc >= 1 && ps.length < 1500) { acc--; const up = P.dir === "Top" ? -1 : 1, a = (Math.random() - .5) * P.spread * Math.PI / 180; ps.push({ x: 400 + (Math.random() - .5) * (P.dir === "Bottom" ? 600 : 60), y: P.dir === "Bottom" ? 40 : 330, vx: Math.sin(a) * P.speed * 12, vy: Math.cos(a) * P.speed * 12 * up, t: 0, ph: Math.random() * 6 }); }
      ctx.fillStyle = P.glow ? "#0F1B2A" : "#2B3A4A"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#555"; if (P.dir === "Bottom") ctx.fillRect(100, 30, 600, 10); else ctx.fillRect(370, 330, 60, 14);
      ps = ps.filter(p => { p.t += dt; p.vy -= P.acc * 12 * dt; p.x += p.vx * dt + (P.spread > 90 ? Math.sin(p.t * 2 + p.ph) * 0.6 : 0); p.y += p.vy * dt; const k = 1 - p.t / P.life; if (k <= 0 || p.y > H + 20 || p.y < -20) return false;
        ctx.globalAlpha = Math.min(1, k * 1.5); if (P.glow) { ctx.shadowColor = P.col; ctx.shadowBlur = 12; } ctx.fillStyle = P.col; ctx.beginPath(); if (P.speed > 15) ctx.fillRect(p.x, p.y, 1.5, 12); else ctx.arc(p.x, p.y, P.size * (P.glow ? k : 1), 0, 7); ctx.fill(); ctx.shadowBlur = 0; ctx.globalAlpha = 1; return true; });
      txt(ctx, `粒子數量：${ps.length}`, 16, H - 14, { c: "#9FB8CF", s: 14 });
      txt(ctx, `EmissionDirection = ${P.dir}`, W - 16, H - 14, { c: "#9FB8CF", s: 14, a: "right" });
    });
  });

  /* ================= W11 for 迴圈倒數 ================= */
  def("forloop", { w: 14, title: "for 迴圈倒數煙火", desc: "for i = 開始, 結束, 每次加多少" }, c => {
    const S = frame(c, "for 迴圈倒數煙火", "設定 for 迴圈的三個數字：<b>開始、結束、每次變化</b>。按 ▶ 看看 Output 會印出什麼，數完就放煙火！如果數字設得不對（例如從 5 往上數到 1），迴圈一次都不會執行。");
    const { ctx, W, H } = S; let a = 5, b = 1, st = -1, out = [], i = null, timer = 0, run = false, fw = [], done = false;
    S.range("開始", -5, 10, 1, a, v => v, v => { a = v; run = false; });
    S.range("結束", -5, 10, 1, b, v => v, v => { b = v; run = false; });
    S.range("每次", -3, 3, 1, st, v => (v > 0 ? "+" + v : v), v => { st = v === 0 ? 1 : v; run = false; });
    S.btn("▶ 執行", () => { out = []; i = a; timer = 0; run = true; done = false; fw = []; if (!(st > 0 ? a <= b : a >= b)) { out.push("（迴圈一次都沒有執行）"); run = false; } });
    S.loop(dt => {
      if (run) { timer += dt; if (timer > 0.6) { timer = 0; if (st > 0 ? i <= b : i >= b) { out.push(`倒數：${i}`); i += st; } else { run = false; done = true; out.push("新年快樂！🎆"); for (let k = 0; k < 120; k++) { const an = Math.random() * 7, sp = 60 + Math.random() * 160; fw.push({ x: 230, y: 150, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, t: 0, c: ["#FF5D8F", "#FFD166", "#06D6A0", "#4CC9F0"][k % 4] }); } } } }
      ctx.fillStyle = "#0F1B2A"; ctx.fillRect(0, 0, W, H);
      fw = fw.filter(p => { p.t += dt; p.vy += 80 * dt; p.x += p.vx * dt; p.y += p.vy * dt; ctx.globalAlpha = Math.max(0, 1 - p.t / 1.8); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fill(); ctx.globalAlpha = 1; return p.t < 1.8; });
      codePanel(ctx, [`for i = ${a}, ${b}, ${st} do`, `    print("倒數：" .. i)`, `    task.wait(1)`, `end`, `fireworks:Emit(100)`], 20, 230, 420, run ? 1 : done ? 4 : -1, { s: 16 });
      if (run && i !== null) txt(ctx, `i = ${i}`, 230, 140, { c: "#FFD166", b: 1, s: 44, a: "center" });
      ctx.fillStyle = "#152231"; rr(ctx, 470, 20, 310, 360, 10); ctx.fill(); txt(ctx, "輸出", 485, 46, { c: "#9FB8CF", s: 15, b: 1 });
      out.slice(-12).forEach((l, k) => txt(ctx, l, 485, 78 + k * 26, { c: "#E6EDF3", s: 16 }));
    });
  });

  /* ================= W12 郵差送信：RemoteEvent ================= */
  def("remote", { w: 30, title: "郵差送信：伺服器與玩家電腦", desc: "FireServer、OnServerEvent 與防作弊" }, c => {
    const S = frame(c, "郵差送信：RemoteEvent 怎麼運作？", "左邊是<b>玩家的電腦</b>（LocalScript），右邊是<b>伺服器</b>（Script）。按「購買」，郵差把信送到伺服器，伺服器檢查金幣後才出貨。再試試「作弊」：玩家電腦自己改金幣，伺服器根本不承認！");
    const { ctx, W, H } = S; let coins = 12, clientCoins = 12, speed = 16, t = -1, phase = "", msg = "", cheat = false;
    S.btn("🛒 購買加速鞋（10 金幣）", () => { if (t < 0) { t = 0; phase = "send"; msg = ""; } });
    S.btn("😈 作弊：自己把金幣改成 999", () => { clientCoins = 999; cheat = true; msg = "玩家電腦顯示 999，但伺服器的帳本沒變！"; }, true);
    S.btn("🪙 撿 5 枚金幣", () => { coins += 5; clientCoins = coins; cheat = false; }, true);
    S.btn("↺ 重設", () => { coins = 12; clientCoins = 12; speed = 16; t = -1; msg = ""; cheat = false; }, true);
    S.loop(dt => {
      if (t >= 0) {
        t += dt;
        if (phase === "send" && t > 1.4) { phase = "check"; t = 0; }
        else if (phase === "check" && t > 1.2) { if (coins >= 10) { coins -= 10; speed = 32; msg = "✅ 伺服器檢查金幣足夠：扣 10 枚，WalkSpeed＝32"; } else msg = "⛔ 伺服器：金幣不足，不出貨！"; clientCoins = coins; cheat = false; phase = "back"; t = 0; }
        else if (phase === "back" && t > 1.2) { t = -1; phase = ""; }
      }
      ctx.fillStyle = "#F7F9FB"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#2E6EB5"; rr(ctx, 30, 60, 230, 260, 16); ctx.fill(); ctx.fillStyle = "#DCEFFA"; rr(ctx, 45, 95, 200, 150, 8); ctx.fill();
      txt(ctx, "💻 玩家的電腦", 145, 86, { a: "center", b: 1 }); txt(ctx, "LocalScript", 145, 300, { a: "center", s: 15 });
      ctx.fillStyle = "#F4A261"; rr(ctx, 85, 190, 120, 40, 8); ctx.fill(); txt(ctx, "🛒 購買", 145, 217, { a: "center", c: "#1D2B3A", b: 1, s: 16 });
      txt(ctx, `畫面上的金幣：${clientCoins}`, 145, 130, { a: "center", c: cheat ? "#D64545" : "#0A3D62", b: 1, s: 17 });
      txt(ctx, `速度：${speed}`, 145, 160, { a: "center", c: "#0A3D62", s: 16 });
      ctx.fillStyle = "#6A4C93"; rr(ctx, 540, 60, 230, 260, 16); ctx.fill();
      txt(ctx, "🏢 伺服器", 655, 86, { a: "center", b: 1 }); txt(ctx, "Script（最後把關）", 655, 300, { a: "center", s: 15 });
      ctx.fillStyle = "#fff"; rr(ctx, 560, 100, 190, 120, 8); ctx.fill();
      txt(ctx, "📒 真正的帳本", 655, 128, { a: "center", c: "#1D2B3A", b: 1, s: 16 }); txt(ctx, `Coins = ${coins}`, 655, 168, { a: "center", c: "#1D2B3A", b: 1, s: 24 }); txt(ctx, `WalkSpeed = ${speed}`, 655, 200, { a: "center", c: "#5B6B7B", s: 15 });
      ctx.strokeStyle = "#C9D6E2"; ctx.setLineDash([8, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(260, 190); ctx.lineTo(540, 190); ctx.stroke(); ctx.setLineDash([]);
      if (phase === "send") { const k = Math.min(1, t / 1.4), x = 270 + k * 240; txt(ctx, "✉️", x, 180, { s: 36 }); txt(ctx, "FireServer(\"SpeedBoots\")", 400, 240, { a: "center", c: "#2E6EB5", b: 1, s: 15 }); }
      if (phase === "check") { txt(ctx, "🔍 檢查：Coins.Value >= 10 ？", 655, 250, { a: "center", c: "#fff", s: 15, b: 1 }); txt(ctx, "OnServerEvent 收到信", 400, 240, { a: "center", c: "#6A4C93", b: 1, s: 15 }); }
      if (phase === "back") { const k = Math.min(1, t / 1.2), x = 510 - k * 240; txt(ctx, "📦", x, 180, { s: 32 }); txt(ctx, "結果同步回玩家電腦", 400, 240, { a: "center", c: "#2E9E5B", b: 1, s: 15 }); }
      if (msg) txt(ctx, msg, 400, 365, { a: "center", c: msg.includes("✅") ? "#2E9E5B" : "#D64545", b: 1, s: 18 });
    });
  });

  /* ================= W12／W19 Scale 與 Offset ================= */
  def("scaleui", { w: 29, title: "Scale 與 Offset 螢幕對照", desc: "同一個按鈕在手機、平板、電腦上的位置" }, c => {
    const S = frame(c, "Scale 與 Offset：同一個按鈕放在三種螢幕", "切換 <b>Scale</b>（螢幕的幾成）或 <b>Offset</b>（固定像素），拖動滑桿。Offset 在電腦上剛好，到手機就可能跑出畫面；Scale 在每種螢幕都在同樣比例的位置。", 800, 420);
    const { ctx, W, H } = S; let mode = "Scale", px = 0.7, py = 0.75, pw = 0.25, ph = 0.15;
    S.seg([["Scale", "用 Scale"], ["Offset", "用 Offset"]], mode, v => (mode = v));
    S.range("Position X", 0, 1, 0.05, px, v => (mode === "Scale" ? v.toFixed(2) : Math.round(v * 1920) + "px"), v => (px = v));
    S.range("Position Y", 0, 1, 0.05, py, v => (mode === "Scale" ? v.toFixed(2) : Math.round(v * 1080) + "px"), v => (py = v));
    S.range("Size X", 0.1, 0.5, 0.05, pw, v => (mode === "Scale" ? v.toFixed(2) : Math.round(v * 1920) + "px"), v => (pw = v));
    const screens = [{ n: "📱 手機 812×375", rw: 812, rh: 375, x: 20, y: 70, w: 230, h: 106 }, { n: "📟 平板 1024×768", rw: 1024, rh: 768, x: 275, y: 70, w: 200, h: 150 }, { n: "🖥️ 電腦 1920×1080", rw: 1920, rh: 1080, x: 500, y: 70, w: 280, h: 158 }];
    S.loop(() => {
      ctx.fillStyle = "#F7F9FB"; ctx.fillRect(0, 0, W, H);
      const code = mode === "Scale" ? `Position = {${px.toFixed(2)}, 0}, {${py.toFixed(2)}, 0}　Size = {${pw.toFixed(2)}, 0}, {${ph.toFixed(2)}, 0}` : `Position = {0, ${Math.round(px * 1920)}}, {0, ${Math.round(py * 1080)}}　Size = {0, ${Math.round(pw * 1920)}}, {0, ${Math.round(ph * 1080)}}`;
      txt(ctx, code, 400, 36, { a: "center", c: "#0A3D62", b: 1, s: 16 });
      screens.forEach(sc => {
        ctx.fillStyle = "#1D2B3A"; rr(ctx, sc.x - 6, sc.y - 6, sc.w + 12, sc.h + 12, 10); ctx.fill();
        ctx.fillStyle = "#9BD3F0"; ctx.fillRect(sc.x, sc.y, sc.w, sc.h); ctx.fillStyle = "#6DB36D"; ctx.fillRect(sc.x, sc.y + sc.h * 0.7, sc.w, sc.h * 0.3);
        let bx, by, bw, bh;
        if (mode === "Scale") { bx = px * sc.w; by = py * sc.h; bw = pw * sc.w; bh = ph * sc.h; }
        else { const k = sc.w / sc.rw; bx = px * 1920 * k; by = py * 1080 * (sc.h / sc.rh); bw = pw * 1920 * k; bh = ph * 1080 * (sc.h / sc.rh); }
        const out = bx + bw > sc.w + 0.5 || by + bh > sc.h + 0.5;
        ctx.save(); ctx.beginPath(); ctx.rect(sc.x, sc.y, sc.w, sc.h); ctx.clip();
        ctx.fillStyle = "#F4A261"; ctx.fillRect(sc.x + bx, sc.y + by, bw, bh); ctx.strokeStyle = "#1D2B3A"; ctx.lineWidth = 2; ctx.strokeRect(sc.x + bx, sc.y + by, bw, bh);
        if (bw > 30 && bh > 12) txt(ctx, "開始", sc.x + bx + bw / 2, sc.y + by + bh / 2 + 5, { a: "center", c: "#1D2B3A", b: 1, s: Math.max(10, Math.min(16, bh * 0.6)) });
        ctx.restore();
        txt(ctx, sc.n, sc.x + sc.w / 2, sc.y + sc.h + 34, { a: "center", c: "#1D2B3A", b: 1, s: 15 });
        txt(ctx, out ? "⚠️ 按鈕跑出畫面了！" : "✅ 正常", sc.x + sc.w / 2, sc.y + sc.h + 60, { a: "center", c: out ? "#D64545" : "#2E9E5B", b: 1, s: 15 });
      });
      txt(ctx, mode === "Scale" ? "Scale：數字是「螢幕的幾成」（0～1），每種螢幕都在一樣的比例位置" : "Offset：數字是「固定幾個像素」，小螢幕裝不下就會跑出去", 400, 390, { a: "center", c: "#5B6B7B", s: 15 });
    });
  });

  /* ================= W14 寵物跟隨 ================= */
  def("pet", { w: 34, title: "寵物跟隨：相對位置與 Lerp", desc: "偏移量與跟隨的平滑度" }, c => {
    const S = frame(c, "寵物跟隨：相對位置與 Lerp（從上面看）", "在畫面上<b>按住拖曳</b>移動主人（方塊人），寵物會跟到「主人的相對位置」。調整偏移 X（左右）、Z（前後）和 Lerp 比例，看寵物個性怎麼變。");
    const { ctx, W, H } = S; let ox = 3, oz = 3, lerp = 0.2;
    const m = { x: 300, y: 200, a: 0 }, pet = { x: 360, y: 260 }, trail = [];
    S.range("偏移 X", -5, 5, 1, ox, v => v, v => (ox = v)); S.range("偏移 Z", -5, 5, 1, oz, v => v, v => (oz = v));
    S.range("Lerp", 0.02, 0.8, 0.02, lerp, v => v.toFixed(2), v => (lerp = v));
    let target = null;
    S.cv.addEventListener("pointerdown", e => { target = S.pos(e); S.cv.setPointerCapture(e.pointerId); });
    S.cv.addEventListener("pointermove", e => { if (target) target = S.pos(e); });
    S.cv.addEventListener("pointerup", () => (target = null));
    let auto = 0;
    S.loop(dt => {
      if (target) { const dx = target.x - m.x, dy = target.y - m.y, d = Math.hypot(dx, dy); if (d > 4) { m.a = Math.atan2(dy, dx); const st = Math.min(d, 220 * dt); m.x += dx / d * st; m.y += dy / d * st; } }
      else { auto += dt * 0.6; const tx = 400 + Math.cos(auto) * 220, ty = 200 + Math.sin(auto * 2) * 110; m.a = Math.atan2(ty - m.y, tx - m.x); m.x += (tx - m.x) * 0.05; m.y += (ty - m.y) * 0.05; }
      const U = 18, fx = Math.cos(m.a), fy = Math.sin(m.a), rx = -fy, ry = fx;
      const gx = m.x + rx * ox * U - fx * oz * U, gy = m.y + ry * ox * U - fy * oz * U;
      const k = 1 - Math.pow(1 - lerp, dt * 33); pet.x += (gx - pet.x) * k; pet.y += (gy - pet.y) * k;
      trail.push([pet.x, pet.y]); if (trail.length > 40) trail.shift();
      ctx.fillStyle = "#8FCB6B"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.5)"; trail.forEach(p => ctx.fillRect(p[0] - 2, p[1] - 2, 4, 4));
      ctx.setLineDash([5, 5]); ctx.strokeStyle = "#E63946"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(gx, gy, 14, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "rgba(0,0,0,.3)"; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(gx, gy); ctx.stroke();
      ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.a); ctx.fillStyle = "#3BAA5C"; ctx.fillRect(-14, -16, 28, 32); ctx.fillStyle = "#FFC93C"; ctx.fillRect(-9, -9, 18, 18); ctx.fillStyle = "#1D2B3A"; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(14, -6); ctx.lineTo(14, 6); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#F4A261"; ctx.beginPath(); ctx.arc(pet.x, pet.y, 12, 0, 7); ctx.fill(); ctx.strokeStyle = "#1D2B3A"; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, "🐶", pet.x, pet.y + 7, { a: "center", s: 18 });
      txt(ctx, `goal = root.CFrame * CFrame.new(${ox}, 2, ${oz})　・　Lerp(goal, ${lerp.toFixed(2)})`, 16, 30, { c: "#0A3D62", b: 1, s: 16 });
      txt(ctx, lerp < 0.08 ? "🐢 慢吞吞" : lerp < 0.35 ? "🐕 乖乖跟隨" : "🐾 超黏人", 16, 385, { c: "#0A3D62", b: 1, s: 18 });
      txt(ctx, "紅色虛線圈＝目標位置；放開滑鼠主人會自己散步", W - 16, 385, { c: "#1D2B3A", s: 14, a: "right" });
    });
  });

  /* ================= W15 拋物線砲台 ================= */
  def("cannon", { w: 36, title: "拋物線砲台", desc: "力量與角度決定落點" }, c => {
    const S = frame(c, "拋物線砲台：調力量和角度，打倒城堡", "調整<b>角度</b>和<b>力量</b>，按 💥 發射。灰點是砲彈飛過的路線。想一想：同樣的力量，幾度飛最遠？");
    const { ctx, W, H } = S; let ang = 35, pow = 120; const G = 360, balls = [], dots = [];
    let blocks = [];
    const castle = () => { blocks = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) blocks.push({ x: 600 + k * 34, y: G - 34 - r * 34, vx: 0, vy: 0, hit: false }); };
    castle(); let ready = true, cool = 0, hits = 0;
    S.range("角度", 5, 85, 5, ang, v => v + "°", v => (ang = v)); S.range("力量", 40, 200, 10, pow, v => v, v => (pow = v));
    S.btn("💥 發射", () => { if (!ready) return; ready = false; cool = 1; const a = ang * Math.PI / 180, v = pow * 3.6; balls.push({ x: 80 + Math.cos(a) * 46, y: G - 40 - Math.sin(a) * 46, vx: Math.cos(a) * v, vy: -Math.sin(a) * v, t: 0 }); dots.length = 0; });
    S.btn("🏰 重堆城堡", () => { castle(); hits = 0; }, true);
    S.loop(dt => {
      if (!ready) { cool -= dt; if (cool <= 0) ready = true; }
      balls.forEach(b => { b.t += dt; b.vy += 600 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (Math.random() < 0.6) dots.push([b.x, b.y]); if (b.y > G - 8) { b.y = G - 8; b.vy *= -0.3; b.vx *= 0.7; }
        blocks.forEach(k => { if (b.x > k.x - 8 && b.x < k.x + 42 && b.y > k.y - 8 && b.y < k.y + 42) { if (!k.hit) hits++; k.hit = true; k.vx += b.vx * 0.4; k.vy += -120 + b.vy * 0.2; } }); });
      for (let i = balls.length - 1; i >= 0; i--) if (balls[i].t > 5 || balls[i].x > W + 50) balls.splice(i, 1);
      blocks.forEach(k => { if (!k.hit) return; k.vy += 600 * dt; k.x += k.vx * dt; k.y += k.vy * dt; if (k.y > G - 34) { k.y = G - 34; k.vy = 0; k.vx *= 0.8; } });
      ctx.fillStyle = "#BFE3F5"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#3C8DC5"; ctx.fillRect(160, G, 400, H - G); ctx.fillStyle = "#E8D29B"; ctx.fillRect(0, G, 160, H - G); ctx.fillRect(560, G, 240, H - G);
      ctx.fillStyle = "#888"; dots.forEach(d => ctx.fillRect(d[0] - 1.5, d[1] - 1.5, 3, 3));
      ctx.save(); ctx.translate(80, G - 40); ctx.rotate(-ang * Math.PI / 180); ctx.fillStyle = "#2B4162"; rr(ctx, -10, -14, 62, 28, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#6B4A2A"; ctx.fillRect(55, G - 40, 50, 40);
      blocks.forEach(k => { ctx.fillStyle = k.hit ? "#D64545" : "#C8955B"; ctx.fillRect(k.x, k.y, 32, 32); ctx.strokeStyle = "#1D2B3A"; ctx.strokeRect(k.x, k.y, 32, 32); });
      balls.forEach(b => { ctx.fillStyle = "#1D2B3A"; ctx.beginPath(); ctx.arc(b.x, b.y, 8, 0, 7); ctx.fill(); });
      txt(ctx, `角度 ${ang}°　力量 ${pow}　${ready ? "✅ 可以發射" : "⏳ 冷卻中……"}`, 16, 32, { c: "#0A3D62", b: 1, s: 18 });
      txt(ctx, `擊中目標：${hits}`, W - 16, 32, { c: "#D64545", b: 1, s: 18, a: "right" });
    });
  });

  /* ================= W16 檢查點賽道 ================= */
  def("checkpoint", { w: 32, title: "檢查點賽道", desc: "依序通過才算數，抄捷徑沒用" }, c => {
    const S = frame(c, "檢查點賽道（從上面看）", "按「正常跑一圈」或「抄捷徑」，看程式怎麼用<b>距離</b>判斷有沒有通過下一個檢查點。虛線圓圈是「距離小於 12」的範圍；只有<b>下一個</b>檢查點會亮黃色。");
    const { ctx, W, H } = S; const cx = 400, cy = 205, RX = 300, RY = 140; let R = 12, mode = null, t = 0, next = 1, start = null, clock = 0, log = [];
    const cps = [0, 0.25, 0.5, 0.75].map((f, i) => ({ n: i + 1, a: Math.PI / 2 + f * Math.PI * 2 }));
    cps.push({ n: 5, a: Math.PI / 2 + Math.PI * 2 * 0.97 });
    const ptA = a => [cx + Math.cos(a) * RX, cy + Math.sin(a) * RY];
    S.btn("▶ 正常跑一圈", () => { mode = "lap"; t = 0; next = 1; start = null; log = []; });
    S.btn("😏 抄捷徑", () => { mode = "cut"; t = 0; next = 1; start = null; log = []; }, true);
    S.range("通過距離", 6, 24, 2, R, v => "< " + v, v => (R = v));
    S.loop(dt => {
      clock += dt; let car = null;
      if (mode) {
        t += dt * 0.12;
        if (mode === "lap") car = ptA(Math.PI / 2 + Math.min(t, 0.985) * Math.PI * 2);
        else { if (t < 0.25) car = ptA(Math.PI / 2 + t * Math.PI * 2); else { const k = Math.min(1, (t - 0.25) / 0.3), a = ptA(Math.PI), b = ptA(Math.PI / 2 + 0.97 * Math.PI * 2); car = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } }
        const cp = cps[next - 1]; if (cp) { const p = ptA(cp.a); if (Math.hypot(car[0] - p[0], car[1] - p[1]) < R * 2.2) { if (next === 1) start = clock; if (next === cps.length) { log.push(`🏁 完成！${(clock - start).toFixed(2)} 秒`); mode = null; next = 1; } else { log.push(`通過 CP${next} → 下一個 CP${next + 1}`); next++; } } }
        if (mode && t > 1.1) { log.push(mode === "cut" ? "❌ 跳過了 CP3、CP4，永遠不會完成！" : ""); mode = null; }
      }
      ctx.fillStyle = "#6DB36D"; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#555"; ctx.lineWidth = 46; ctx.beginPath(); ctx.ellipse(cx, cy, RX, RY, 0, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.ellipse(cx, cy, RX, RY, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      cps.forEach(cp => { const [x, y] = ptA(cp.a), on = cp.n === next && (mode || true); ctx.fillStyle = cp.n === next ? "#FFD166" : cp.n < next ? "#9EE493" : "#E6EDF3"; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill(); txt(ctx, cp.n === cps.length ? "終" : "CP" + cp.n, x, y + 5, { a: "center", c: "#1D2B3A", b: 1, s: 12 }); if (on) { ctx.strokeStyle = "rgba(255,209,102,.9)"; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(x, y, R * 2.2, 0, 7); ctx.stroke(); ctx.setLineDash([]); } });
      if (car) { ctx.fillStyle = "#D64545"; ctx.beginPath(); ctx.arc(car[0], car[1], 11, 0, 7); ctx.fill(); txt(ctx, "🏎️", car[0], car[1] + 7, { a: "center", s: 18 }); }
      txt(ctx, `NextCP = ${next}　${start !== null && mode ? "計時：" + (clock - start).toFixed(1) + " 秒" : ""}`, 16, 30, { c: "#fff", b: 1, s: 18 });
      log.filter(Boolean).slice(-4).forEach((l, i) => txt(ctx, l, cx, cy - 30 + i * 24, { a: "center", c: l.includes("❌") ? "#FFD0D0" : "#fff", b: 1, s: 16 }));
    });
  });

  /* ================= W17 遊戲狀態機 ================= */
  def("state", { w: 37, title: "遊戲狀態機：回合制遊戲迴圈", desc: "大廳 → 倒數 → 比賽 → 結算" }, c => {
    const S = frame(c, "遊戲狀態機：一輪接一輪", "遊戲迴圈會依序經過四個<b>狀態</b>，然後回到開頭。調整倒數和比賽的秒數，看右邊的小遊戲畫面和上方的 Status 文字怎麼變。");
    const { ctx, W, H } = S; let cd = 5, game = 8, st = 0, tl = 0;
    const ST = [{ n: "大廳", c: "#2E9CCA" }, { n: "倒數", c: "#E8A317" }, { n: "比賽", c: "#D64545" }, { n: "結算", c: "#2E9E5B" }];
    S.range("倒數秒數", 3, 10, 1, cd, v => v + " 秒", v => (cd = v)); S.range("比賽秒數", 4, 15, 1, game, v => v + " 秒", v => (game = v));
    const dur = () => [2, cd, game, 3][st];
    const pl = [0, 1, 2].map(i => ({ x: 560 + i * 30, y: 300, c: ["#FFC93C", "#9AD1F5", "#FF9AA2"][i], alive: true }));
    S.loop(dt => {
      tl += dt; if (tl >= dur()) { tl = 0; st = (st + 1) % 4; if (st === 2) pl.forEach(p => (p.alive = true)); }
      const left = Math.ceil(dur() - tl);
      const status = st === 0 ? "等待玩家……" : st === 1 ? `下一回合倒數：${left}` : st === 2 ? `比賽中！剩下 ${left} 秒` : "回合結束！";
      ctx.fillStyle = "#F7F9FB"; ctx.fillRect(0, 0, W, H);
      const pos = [[120, 120], [330, 120], [330, 300], [120, 300]];
      ctx.strokeStyle = "#9FB8CF"; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { const a = pos[i], b = pos[(i + 1) % 4]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ST.forEach((s, i) => { const [x, y] = pos[i], on = i === st; ctx.fillStyle = on ? s.c : "#fff"; ctx.strokeStyle = s.c; ctx.lineWidth = 4; rr(ctx, x - 62, y - 32, 124, 64, 14); ctx.fill(); ctx.stroke(); txt(ctx, s.n, x, y + 7, { a: "center", c: on ? "#fff" : s.c, b: 1, s: 22 }); });
      txt(ctx, "while true do … end", 225, 216, { a: "center", c: "#5B6B7B", s: 15 });
      ctx.fillStyle = "#1D2B3A"; rr(ctx, 460, 20, 320, 44, 8); ctx.fill(); txt(ctx, status, 620, 49, { a: "center", c: "#FFD166", b: 1, s: 18 });
      ctx.fillStyle = "#BFE3F5"; ctx.fillRect(460, 80, 320, 300);
      ctx.fillStyle = "#8D6E63"; ctx.fillRect(470, 320, 120, 14); txt(ctx, "大廳", 530, 352, { a: "center", c: "#1D2B3A", b: 1, s: 14 });
      ctx.fillStyle = "#9AD1F5"; ctx.fillRect(620, 220, 150, 14); txt(ctx, "場地", 695, 252, { a: "center", c: "#1D2B3A", b: 1, s: 14 }); ctx.fillStyle = "#E85D04"; ctx.fillRect(600, 360, 180, 20);
      pl.forEach((p, i) => {
        const inArena = st === 2; const tx = inArena ? 650 + i * 40 : 495 + i * 35, ty = inArena ? (p.alive ? 220 : 370) : 320;
        if (inArena && p.alive && i === 2 && tl > dur() * 0.6) p.alive = false;
        p.x += (tx - p.x) * 0.15; p.y += (ty - p.y) * 0.15; hero(ctx, p.x, p.y, 0.6, p.c);
      });
      if (st === 3) txt(ctx, "存活者 +1 分！", 620, 130, { a: "center", c: "#2E9E5B", b: 1, s: 20 });
    });
  });

  /* ================= W1 安全情境闖關 ================= */
  def("safety", { w: 1, title: "安全情境闖關", desc: "遇到這些情況，你會怎麼做？" }, c => {
    const S = frame(c, "安全情境闖關", "讀完情境，判斷這樣做<b>安全</b>還是<b>不安全</b>。答完會告訴你為什麼。");
    const { ctx, W, H } = S;
    const Q = [
      ["陌生玩家說：「把密碼給我，我就送你 1000 Robux！」你把密碼告訴他。", false, "密碼只有自己和家長知道。送 Robux 換密碼是常見的騙術。"],
      ["註冊帳號時，使用者名稱用自己的真實姓名。", false, "Roblox 註冊頁也提醒：請勿使用真實姓名。用暱稱保護自己。"],
      ["聊天時有人一直罵你，你直接封鎖他，並告訴老師或家長。", true, "封鎖、檢舉、告訴大人，是最好的處理方式。"],
      ["網友約你放學後見面，說他也是小學生。", false, "網路上無法確認對方是誰。不要和網友見面，要告訴大人。"],
      ["下課前先存檔，再登出教室電腦上的帳號。", true, "共用電腦一定要登出，別人才不會用你的帳號。"],
      ["從工具箱拿來的模型，沒檢查就直接放進遊戲。", false, "工具箱的模型可能藏有壞程式。放進來後要檢查裡面有沒有不明的指令碼。"],
      ["想把卡通人物的圖片上傳當貼花放進遊戲。", false, "別人的角色和圖片有著作權，而且上傳的圖片要經過 Roblox 審核。自己畫最安全。"],
      ["看到讓你不舒服的畫面或訊息，先離開遊戲再告訴大人。", true, "保護自己最重要，離開後一定要讓大人知道。"],
      ["和最好的朋友交換帳號密碼，方便幫對方玩。", false, "再好的朋友也不要分享密碼，帳號被盜或被亂用會很麻煩。"],
      ["每玩 30 分鐘就起來走一走、讓眼睛休息。", true, "健康使用 3C，遊戲設計師也要照顧好自己。"]
    ];
    let k = 0, score = 0, ans = null;
    S.btn("✅ 安全", () => pick(true)); S.btn("⚠️ 不安全", () => pick(false), true); S.btn("下一題 ⏭", () => { if (ans !== null && k < Q.length - 1) { k++; ans = null; } }, true); S.btn("↺ 重來", () => { k = 0; score = 0; ans = null; }, true);
    function pick(v) { if (ans !== null) return; ans = v; if (v === Q[k][1]) score++; }
    function wrap(s, x, y, maxW, lh, o) { let line = ""; for (const ch of s) { ctx.font = `${o.b ? "bold " : ""}${o.s}px "Noto Sans TC","Microsoft JhengHei",sans-serif`; if (ctx.measureText(line + ch).width > maxW) { txt(ctx, line, x, y, o); y += lh; line = ch; } else line += ch; } txt(ctx, line, x, y, o); return y; }
    S.loop(() => {
      ctx.fillStyle = "#EAF4FB"; ctx.fillRect(0, 0, W, H);
      txt(ctx, `第 ${k + 1} / ${Q.length} 題　　答對 ${score} 題`, 20, 32, { c: "#0A3D62", b: 1, s: 18 });
      ctx.fillStyle = "#FFFFFF"; rr(ctx, 40, 56, W - 80, 150, 14); ctx.fill();
      wrap(Q[k][0], 64, 98, W - 130, 34, { c: "#1D2B3A", b: 1, s: 22 });
      if (ans !== null) {
        const ok = ans === Q[k][1];
        ctx.fillStyle = ok ? "#E8F5E9" : "#FDECEA"; rr(ctx, 40, 224, W - 80, 140, 14); ctx.fill();
        txt(ctx, (ok ? "答對了！" : "再想想！") + "　這樣做是「" + (Q[k][1] ? "安全" : "不安全") + "」的", 64, 258, { c: ok ? "#1B5E20" : "#B71C1C", b: 1, s: 20 });
        wrap(Q[k][2], 64, 296, W - 130, 30, { c: "#1D2B3A", s: 18 });
        if (k === Q.length - 1) txt(ctx, `🎉 全部完成！答對 ${score} / ${Q.length} 題`, W / 2, 388, { c: "#0A3D62", b: 1, s: 18, a: "center" });
      } else txt(ctx, "按下面的按鈕作答 👇", W / 2, 300, { c: "#607D8B", s: 20, a: "center" });
    });
  });

  /* ================= W6 聯集與挖洞示範 ================= */
  def("csg", { w: 6, title: "聯集與挖洞示範", desc: "把零件設成「取消」，再聯集就能挖洞" }, c => {
    const S = frame(c, "聯集與挖洞示範（從正面看）", "拖曳紅色零件到牆上。按 <b>取消</b> 把它變成「負零件」（半透明紅色），再按 <b>聯集</b>，牆上就挖出一個洞。按 <b>分離</b> 可以拆回原來的零件。");
    const { ctx, W, H } = S;
    let shape = "door", neg = false, merged = false, cut = { x: 330, y: 170 }, drag = null;
    S.seg([["door", "方形（門）"], ["window", "圓柱（圓窗）"]], shape, v => { if (!merged) shape = v; });
    S.btn("取消（Negate）", () => { if (!merged) neg = !neg; });
    S.btn("聯集（Union）", () => { merged = true; });
    S.btn("分離（Separate）", () => { merged = false; }, true);
    S.btn("↺ 重設", () => { neg = false; merged = false; cut = { x: 330, y: 170 }; }, true);
    const wall = { x: 220, y: 90, w: 360, h: 250 };
    const sz = () => shape === "door" ? { w: 90, h: 150 } : { w: 90, h: 90 };
    S.cv.addEventListener("pointerdown", e => { if (merged) return; const m = S.pos(e), z = sz(); if (m.x > cut.x && m.x < cut.x + z.w && m.y > cut.y && m.y < cut.y + z.h) { drag = { dx: m.x - cut.x, dy: m.y - cut.y }; S.cv.setPointerCapture(e.pointerId); } });
    S.cv.addEventListener("pointermove", e => { if (!drag) return; const m = S.pos(e); cut = { x: m.x - drag.dx, y: m.y - drag.dy }; });
    S.cv.addEventListener("pointerup", () => (drag = null));
    function cutPath(z) { ctx.beginPath(); if (shape === "door") ctx.rect(cut.x, cut.y, z.w, z.h); else ctx.arc(cut.x + z.w / 2, cut.y + z.h / 2, z.w / 2, 0, Math.PI * 2); }
    S.loop(() => {
      ctx.fillStyle = "#CFE8F7"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#7D8EA8"; ctx.fillRect(0, 340, W, 60);
      const z = sz();
      const off = document.createElement("canvas"); off.width = W; off.height = H; const o = off.getContext("2d");
      o.fillStyle = "#B8B8B8"; o.fillRect(wall.x, wall.y, wall.w, wall.h);
      if (merged && neg) { o.globalCompositeOperation = "destination-out"; o.beginPath(); if (shape === "door") o.rect(cut.x, cut.y, z.w, z.h); else o.arc(cut.x + z.w / 2, cut.y + z.h / 2, z.w / 2, 0, Math.PI * 2); o.fill(); o.globalCompositeOperation = "source-over"; }
      if (merged && !neg) { o.fillStyle = "#B8B8B8"; o.beginPath(); if (shape === "door") o.rect(cut.x, cut.y, z.w, z.h); else o.arc(cut.x + z.w / 2, cut.y + z.h / 2, z.w / 2, 0, Math.PI * 2); o.fill(); }
      ctx.drawImage(off, 0, 0);
      ctx.strokeStyle = merged ? "#00A2FF" : "#555"; ctx.lineWidth = merged ? 3 : 2; ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
      if (!merged) { ctx.globalAlpha = neg ? 0.45 : 1; ctx.fillStyle = neg ? "#E53935" : "#E07A5F"; cutPath(z); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = "#7A1F1F"; ctx.lineWidth = 2; ctx.setLineDash(neg ? [6, 4] : []); cutPath(z); ctx.stroke(); ctx.setLineDash([]); }
      txt(ctx, merged ? (neg ? "聯集後：牆上挖出洞了！（總管裡變成一個 UnionOperation）" : "聯集後：兩個零件合成一個（沒有挖洞，因為紅色零件不是「取消」）") : (neg ? "紅色零件已設成「取消」：現在選牆和它一起按聯集" : "先把紅色零件拖到牆上，再按「取消」"), 20, 34, { c: "#0A3D62", b: 1, s: 17 });
    });
  });

  /* ================= W7 程式在做什麼 ================= */
  def("script7", { w: 7, title: "程式在做什麼？", desc: "一行一行執行，看招牌和輸出視窗怎麼變" }, c => {
    const S = frame(c, "程式在做什麼？", "按 <b>下一行</b> 讓電腦一行一行執行程式。注意：程式由上往下執行，每一行做一件事。可以換顏色再試一次。");
    const { ctx, W, H } = S;
    const COL = { "Really red": "#FF0000", "Bright blue": "#0D69AC", "Lime green": "#00FF00", "New Yeller": "#FFFF00" };
    let color = "Really red", k = -1, out = [];
    const lines = () => ["print(\"招牌開張囉！\")", "local sign = script.Parent", `sign.BrickColor = BrickColor.new("${color}")`, "sign.Transparency = 0.3", "sign.Material = Enum.Material.Neon"];
    S.seg(Object.keys(COL).map(n => [n, n]), color, v => { color = v; reset(); });
    S.btn("下一行 ⏭", () => { if (k < 4) { k++; if (k === 0) out.push("招牌開張囉！  -  伺服器 - Script:1"); } });
    S.btn("↺ 重來", () => reset(), true);
    function reset() { k = -1; out = []; }
    S.loop((dt, tm) => {
      ctx.fillStyle = "#EAF4FB"; ctx.fillRect(0, 0, W, H);
      codePanel(ctx, lines(), 20, 20, 430, k, { s: 14 });
      const has = i => k >= i;
      ctx.save(); ctx.globalAlpha = has(3) ? 0.7 : 1;
      if (has(4)) { ctx.shadowColor = COL[color]; ctx.shadowBlur = 30 + 8 * Math.sin(tm * 4); }
      ctx.fillStyle = has(2) ? COL[color] : "#A3A2A5"; rr(ctx, 520, 70, 240, 110, 8); ctx.fill(); ctx.restore();
      txt(ctx, "便利商店", 640, 128, { c: "#1D2B3A", b: 1, s: 26, a: "center" });
      ctx.fillStyle = "#7A4E3A"; ctx.fillRect(630, 180, 20, 90);
      txt(ctx, has(1) ? "sign ＝ 這個招牌（script.Parent）" : "", 640, 296, { c: "#0A3D62", s: 15, a: "center" });
      ctx.fillStyle = "#1E1E1E"; rr(ctx, 20, 230, 430, 150, 8); ctx.fill(); txt(ctx, "輸出", 32, 254, { c: "#9FB8CF", s: 14, b: 1 });
      out.forEach((l, i) => txt(ctx, l, 32, 284 + i * 22, { c: "#D4D4D4", s: 14 }));
      txt(ctx, k < 0 ? "按「下一行」開始" : k >= 4 ? "✅ 全部執行完畢" : `正在執行第 ${k + 1} 行`, 640, 360, { c: "#1D2B3A", b: 1, s: 18, a: "center" });
    });
  });

  window.SIMS = SIMS;
})();
