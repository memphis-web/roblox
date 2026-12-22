/* 共用功能：導覽列、吉祥物、儲存、程式碼卡、練習題引擎 */
(function () {
  const STAGES = {
    1: { name: "第一階段：3D 建造師", color: "#2E9CCA" },
    2: { name: "第二階段：互動魔法師", color: "#6A4C93" },
    3: { name: "第三階段：遊戲設計師", color: "#E07A5F" },
    4: { name: "第四階段：作品優化與發表", color: "#3D9A8B" }
  };
  /* 尚未開放的週次（目前全部開放） */
  const LATER = []; // 42 週版：開放與否改看 js/data/wXX.js 是否已載入

  const MASCOT = `<svg viewBox="0 0 120 120" class="mascot" aria-label="方塊仔 Blocky">
    <ellipse cx="60" cy="112" rx="34" ry="6" fill="rgba(0,0,0,.15)"/>
    <rect x="22" y="22" width="76" height="76" rx="14" fill="#FFC93C" stroke="#1D2B3A" stroke-width="4"/>
    <rect x="22" y="22" width="76" height="22" rx="12" fill="#FF8C42" stroke="#1D2B3A" stroke-width="4"/>
    <circle cx="46" cy="62" r="9" fill="#fff" stroke="#1D2B3A" stroke-width="3"/><circle cx="48" cy="63" r="4" fill="#1D2B3A"/>
    <circle cx="74" cy="62" r="9" fill="#fff" stroke="#1D2B3A" stroke-width="3"/><circle cx="76" cy="63" r="4" fill="#1D2B3A"/>
    <path d="M47 80 Q60 90 73 80" fill="none" stroke="#1D2B3A" stroke-width="4" stroke-linecap="round"/>
    <circle cx="36" cy="76" r="5" fill="#FF9AA2"/><circle cx="84" cy="76" r="5" fill="#FF9AA2"/>
    <rect x="54" y="8" width="12" height="16" rx="3" fill="#2E9CCA" stroke="#1D2B3A" stroke-width="3"/>
  </svg>`;
  const BUG = `<svg viewBox="0 0 120 120" class="mascot" aria-label="小 Bug">
    <ellipse cx="60" cy="72" rx="34" ry="30" fill="#7BC950" stroke="#1D2B3A" stroke-width="4"/>
    <line x1="60" y1="44" x2="60" y2="100" stroke="#1D2B3A" stroke-width="3"/>
    <circle cx="60" cy="38" r="18" fill="#5AA832" stroke="#1D2B3A" stroke-width="4"/>
    <path d="M50 22 Q44 8 36 10 M70 22 Q76 8 84 10" fill="none" stroke="#1D2B3A" stroke-width="3" stroke-linecap="round"/>
    <circle cx="53" cy="36" r="4" fill="#fff"/><circle cx="67" cy="36" r="4" fill="#fff"/>
    <circle cx="54" cy="37" r="2" fill="#1D2B3A"/><circle cx="68" cy="37" r="2" fill="#1D2B3A"/>
    <path d="M54 46 Q60 50 66 46" fill="none" stroke="#1D2B3A" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="44" cy="70" r="6" fill="#1D2B3A" opacity=".5"/><circle cx="76" cy="80" r="6" fill="#1D2B3A" opacity=".5"/>
  </svg>`;

  /* ---------- 儲存（只存在本機瀏覽器） ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("rbx:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("rbx:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  function qs(name) { return new URLSearchParams(location.search).get(name); }
  function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ---------- 導覽列 ---------- */
  function header(active) {
    const links = [["index.html", "🏝️ 冒險島地圖", "home"], ["lab.html", "🧪 模擬實驗室", "lab"], ["practice.html", "✏️ 練習區", "practice"], ["tips.html", "📘 秘笈庫", "tips"], ["teacher.html", "🍎 教師頁", "teacher"]];
    const bar = el(`<header class="topbar"><div class="in">
      <a class="brand" href="index.html">${MASCOT.replace('class="mascot"', "")}<span>Roblox 冒險島創客課・42 週</span></a>
      <nav class="nav">${links.map(l => `<a href="${l[0]}" class="${l[2] === active ? "on" : ""}">${l[1]}</a>`).join("")}</nav>
    </div></header>`);
    document.body.prepend(bar);
    document.body.append(el(`<div class="foot">國小高年級 Roblox Studio 遊戲設計課程 ・ 學習進度只存在這台電腦的瀏覽器 ・ Roblox 為 Roblox Corporation 之商標，本站為教學用途，與 Roblox 官方無關</div>`));
  }

  /* ---------- Lua 語法上色 ---------- */
  const KW = /^(local|function|end|if|then|else|elseif|while|do|for|in|return|true|false|nil|and|or|not|break|repeat|until)$/;
  const BI = /^(game|workspace|script|print|task|math|Instance|Vector3|CFrame|TweenInfo|Enum|BrickColor|Color3|UDim2|string|table)$/;
  function hlLua(line) {
    let out = "", i = 0;
    while (i < line.length) {
      const rest = line.slice(i);
      let m;
      if (rest.startsWith("--")) { out += `<span class="cm">${esc(rest)}</span>`; break; }
      if ((m = rest.match(/^"([^"\\]|\\.)*"/))) { out += `<span class="st">${esc(m[0])}</span>`; i += m[0].length; continue; }
      if ((m = rest.match(/^\d+(\.\d+)?/))) { out += `<span class="nu">${m[0]}</span>`; i += m[0].length; continue; }
      if ((m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/))) {
        const w = m[0];
        out += KW.test(w) ? `<span class="kw">${w}</span>` : BI.test(w) ? `<span class="bi">${w}</span>` : w;
        i += w.length; continue;
      }
      out += esc(rest[0]); i++;
    }
    return out || " ";
  }

  /* 程式碼卡：可點每一行看白話註解 */
  function codeCard(c) {
    const lines = c.code.split("\n");
    const box = el(`<div class="codecard"><div class="ch"><b>💻 ${esc(c.title)}</b><small>${esc(c.where || "")}</small>
      <button class="btn small copy">📋 複製程式</button></div>
      <pre class="code"></pre><div class="notebar">👆 點有黃色記號的那一行，看「白話註解」。</div></div>`);
    const pre = box.querySelector(".code"), bar = box.querySelector(".notebar");
    lines.forEach((ln, i) => {
      const n = i + 1, note = c.notes && c.notes[n];
      const d = el(`<div class="ln${note ? " has" : ""}"><span>${hlLua(ln)}</span></div>`);
      if (note) {
        d.title = note;
        d.addEventListener("click", () => {
          pre.querySelectorAll(".sel").forEach(x => x.classList.remove("sel"));
          d.classList.add("sel");
          bar.innerHTML = `<b>第 ${n} 行：</b>${esc(note)}`;
        });
      }
      pre.append(d);
    });
    box.querySelector(".copy").addEventListener("click", e => {
      const done = () => { e.target.textContent = "✅ 已複製"; setTimeout(() => (e.target.textContent = "📋 複製程式"), 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(c.code).then(done, () => fallbackCopy(c.code, done)); else fallbackCopy(c.code, done);
    });
    return box;
  }
  function fallbackCopy(text, cb) { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); cb(); }

  /* 可點選行的程式（找錯題用） */
  function clickCode(code, lang, onPick) {
    const pre = el(`<pre class="code ${lang === "text" ? "textcode" : ""}"></pre>`);
    code.split("\n").forEach((ln, i) => {
      const d = el(`<div class="ln has"><span>${lang === "text" ? esc(ln) || " " : hlLua(ln)}</span></div>`);
      d.addEventListener("click", () => onPick(i + 1, d, pre));
      pre.append(d);
    });
    return pre;
  }

  /* ---------- 練習題引擎 ---------- */
  const TYPE_NAME = { tf: "是非", mc: "選擇", predict: "預測結果", bug: "找錯", order: "排順序", match: "配對", click: "看圖點位置" };
  function renderQ(p, idx, onDone) {
    const box = el(`<div class="q"><div class="qt"><span class="tag">${TYPE_NAME[p.type] || ""}</span>${idx}. ${esc(p.q)}</div><div class="body"></div><div class="fb"></div></div>`);
    const body = box.querySelector(".body"), fb = box.querySelector(".fb");
    let answered = false;
    const finish = (ok, msg) => {
      if (answered) return; answered = true;
      fb.className = "fb show " + (ok ? "ok" : "bad");
      fb.innerHTML = (ok ? "✅ 答對了！" : "❌ 再想想：") + " " + esc(msg || p.e || "");
      onDone && onDone(ok);
    };
    if (p.type === "tf") {
      const row = el(`<div class="tfrow"><button class="opt">⭕ 對</button><button class="opt">❌ 錯</button></div>`);
      [...row.children].forEach((b, i) => b.addEventListener("click", () => {
        if (answered) return; const pick = i === 0, ok = pick === p.a;
        b.classList.add(ok ? "ok" : "bad"); if (!ok) row.children[p.a ? 0 : 1].classList.add("ok");
        finish(ok);
      }));
      body.append(row);
    } else if (p.type === "mc" || p.type === "predict") {
      /* 選項每次隨機排列，避免學生背答案位置 */
      const opts = el(`<div class="opts"></div>`), ord = p.keep ? p.o.map((_, i) => i) : shuffle(p.o.map((_, i) => i));
      ord.forEach((i, pos) => {
        const b = el(`<button class="opt" data-i="${i}">${String.fromCharCode(65 + pos)}. ${esc(p.o[i])}</button>`);
        b.addEventListener("click", () => {
          if (answered) return; const ok = i === p.a;
          b.classList.add(ok ? "ok" : "bad"); opts.querySelector(`[data-i="${p.a}"]`).classList.add("ok"); finish(ok);
        });
        opts.append(b);
      });
      body.append(opts);
    } else if (p.type === "bug") {
      body.append(el(`<div class="muted" style="margin-bottom:6px">👉 點選你認為有錯的那一行</div>`));
      body.append(clickCode(p.code, p.lang || "lua", (n, d, pre) => {
        if (answered) return; const ok = n === p.line;
        d.classList.add(ok ? "hit-ok" : "hit-bad"); pre.children[p.line - 1].classList.add("hit-ok");
        finish(ok, `答案是第 ${p.line} 行。${p.e || ""}`);
      }));
    } else if (p.type === "click") {
      /* 看圖點位置：在 Studio 示意圖上點出正確位置 */
      body.append(el(`<div class="muted" style="margin-bottom:6px">👉 直接在下面的圖上點一下</div>`));
      const box2 = el(`<div class="clickmock">${StudioMock.render(Object.assign({}, p.mock, { focus: [] }))}</div>`);
      const rc = StudioMock.targets(Object.assign({}, p.mock, { focus: [p.ans] }))[0];
      box2.addEventListener("click", ev => {
        if (answered || !rc) return;
        const svg = box2.querySelector("svg"), r = svg.getBoundingClientRect();
        const x = (ev.clientX - r.left) * 960 / r.width, y = (ev.clientY - r.top) * 560 / r.height;
        const pad2 = 8, ok = x >= rc[0] - pad2 && x <= rc[0] + rc[2] + pad2 && y >= rc[1] - pad2 && y <= rc[1] + rc[3] + pad2;
        const ns = "http://www.w3.org/2000/svg";
        const dot = document.createElementNS(ns, "circle"); dot.setAttribute("cx", x); dot.setAttribute("cy", y); dot.setAttribute("r", 9); dot.setAttribute("fill", ok ? "#2E7D32" : "#C62828"); dot.setAttribute("stroke", "#fff"); dot.setAttribute("stroke-width", 3);
        const hit = document.createElementNS(ns, "rect"); ["x", "y", "width", "height"].forEach((a, i) => hit.setAttribute(a, rc[i] - 3)); hit.setAttribute("width", rc[2] + 6); hit.setAttribute("height", rc[3] + 6); hit.setAttribute("rx", 5); hit.setAttribute("fill", "none"); hit.setAttribute("stroke", "#2E7D32"); hit.setAttribute("stroke-width", 4);
        svg.append(hit, dot);
        finish(ok, ok ? (p.e || "") : "綠框才是正確位置。" + (p.e || ""));
      });
      body.append(box2);
    } else if (p.type === "order") {
      const ans = el(`<div class="order-ans"><span class="muted">👇 依序點下面的卡片，排到這裡</span></div>`);
      const pool = el(`<div class="order-pool"></div>`);
      const tools = el(`<div style="display:flex;gap:8px;margin-top:8px"><button class="btn small ghost">↺ 重排</button><button class="btn small">✔ 檢查</button></div>`);
      let picked = [];
      const draw = () => {
        pool.innerHTML = ""; ans.innerHTML = picked.length ? "" : `<span class="muted">👇 依序點下面的卡片，排到這裡</span>`;
        picked.forEach(k => { const c = el(`<button class="chip">${esc(p.lines[k])}</button>`); c.onclick = () => { if (answered) return; picked = picked.filter(x => x !== k); draw(); }; ans.append(c); });
        order.filter(k => !picked.includes(k)).forEach(k => { const c = el(`<button class="chip">${esc(p.lines[k])}</button>`); c.onclick = () => { if (answered) return; picked.push(k); draw(); }; pool.append(c); });
      };
      const order = shuffle(p.lines.map((_, i) => i));
      tools.children[0].onclick = () => { if (!answered) { picked = []; draw(); } };
      tools.children[1].onclick = () => {
        if (picked.length < p.lines.length) { fb.className = "fb show bad"; fb.textContent = "還有積木沒排上去喔！"; return; }
        const ok = picked.every((k, i) => p.lines[k] === p.lines[i]);
        finish(ok, ok ? "順序完全正確！" : "正確順序是：\n" + p.lines.join("\n"));
        if (!ok) fb.style.whiteSpace = "pre-wrap";
      };
      draw(); body.append(ans, pool, tools);
    } else if (p.type === "match") {
      const rights = shuffle(p.pairs.map(x => x[1]));
      const sels = [];
      p.pairs.forEach(pr => {
        const row = el(`<div class="matchrow"><span class="l">${esc(pr[0])}</span>→ <select><option value="">請選擇</option>${rights.map(r => `<option>${esc(r)}</option>`).join("")}</select></div>`);
        sels.push(row.querySelector("select")); body.append(row);
      });
      const chk = el(`<button class="btn small" style="margin-top:8px">✔ 檢查</button>`);
      chk.onclick = () => {
        if (sels.some(s => !s.value)) { fb.className = "fb show bad"; fb.textContent = "每一個都要選喔！"; return; }
        let all = true;
        sels.forEach((s, i) => { const ok = s.value === p.pairs[i][1]; s.className = ok ? "ok" : "bad"; all = all && ok; });
        finish(all, all ? "全部配對正確！" : "紅框的再想想。正確：" + p.pairs.map(x => x[0] + "→" + x[1]).join("、"));
      };
      body.append(chk);
    }
    return box;
  }
  function quiz(container, items, opts = {}) {
    let done = 0, right = 0;
    const score = el(`<div class="score"></div>`);
    items.forEach((p, i) => container.append(renderQ(p, i + 1, ok => {
      done++; if (ok) right++;
      if (done === items.length) {
        score.className = "score show"; score.innerHTML = `🎉 完成！答對 ${right} / ${items.length} 題` + (opts.badgeMsg && right === items.length ? `　${opts.badgeMsg}` : "");
        opts.onFinish && opts.onFinish(right, items.length);
      }
    })));
    container.append(score);
  }

  function weekById(n) { return (window.WEEKS || []).find(w => w.w === +n); }
  function pad(n) { return String(n).padStart(2, "0"); }

  /* 請假自學完成碼：W05-座號-兩碼檢查碼（老師在教師頁核對） */
  function doneCode(w, seat) {
    seat = parseInt(seat, 10); if (!(seat > 0 && seat < 100)) return "";
    let h = 2166136261;
    for (const c of `rbx42|${w}|${seat}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    return `W${pad(w)}-${pad(seat)}-${(h % 1296).toString(36).toUpperCase().padStart(2, "0")}`;
  }
  window.RBX = { doneCode, STAGES, LATER, MASCOT, BUG, store, esc, qs, el, shuffle, header, hlLua, codeCard, clickCode, renderQ, quiz, weekById, pad };
})();
