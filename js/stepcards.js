/* 圖文步驟卡：示意圖＋播放操作動畫＋教師截圖替換＋完成打勾 */
(function () {
  const { el, esc, store, pad } = RBX;
  const CIRC = "①②③④⑤⑥⑦⑧⑨";

  /* 在示意圖上依序播放每個動作：游標移動、點擊漣漪、目前步驟高亮 */
  function play(fig, step, caption, done) {
    const svg = fig.querySelector("svg"); if (!svg) return;
    const cur = svg.querySelector(".mk-cursor"), rip = svg.querySelector(".mk-ripple");
    const rects = StudioMock.targets(step.mock);
    const acts = step.acts || [];
    const his = [...svg.querySelectorAll(".mk-hi")];
    let i = 0, pos = { x: 480, y: 300 };
    cur.style.display = "";
    his.forEach(h => (h.style.opacity = 0.25));
    const next = () => {
      if (i >= acts.length) { his.forEach(h => (h.style.opacity = 1)); caption.innerHTML = "✅ 示範完畢，換你在 Studio 做做看！"; setTimeout(() => (cur.style.display = "none"), 1200); done && done(); return; }
      const a = acts[i], rc = rects[a.f] || rects[i];
      caption.innerHTML = `<b>${CIRC[i] || i + 1}</b> ${a.d}`;
      his.forEach((h, k) => (h.style.opacity = k === a.f ? 1 : 0.25));
      if (!rc) { i++; setTimeout(next, 1600); return; }
      const to = { x: rc[0] + rc[2] / 2, y: rc[1] + rc[3] / 2 }, from = { ...pos }, t0 = performance.now(), dur = 800;
      const step2 = t => {
        const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        pos = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e };
        cur.setAttribute("transform", `translate(${pos.x},${pos.y})`);
        if (k < 1) requestAnimationFrame(step2);
        else { // 點擊漣漪
          const r0 = performance.now();
          const rp = t2 => { const q = Math.min(1, (t2 - r0) / 500); rip.setAttribute("r", 4 + q * 22); rip.setAttribute("opacity", 1 - q); if (q < 1) requestAnimationFrame(rp); };
          requestAnimationFrame(rp);
          i++; setTimeout(next, 1700);
        }
      };
      requestAnimationFrame(step2);
    };
    next();
  }

  function figure(W, step, idx) {
    const n = idx + 1;
    const fig = el(`<div class="sc-fig"><div class="sc-img"></div>
      <div class="sc-bar"><button class="btn small sc-play">▶ 播放操作</button><span class="sc-cap">按「播放操作」看示範，或照下面的步驟自己做。</span><span class="sc-switch" hidden><button class="on" data-v="mock">示意圖</button><button data-v="shot">實際截圖</button></span></div></div>`);
    const box = fig.querySelector(".sc-img"), cap = fig.querySelector(".sc-cap");
    const drawMock = () => { box.innerHTML = StudioMock.render(step.mock); };
    drawMock();
    // 教師截圖替換：img/w05/s03.png 存在時，預設顯示截圖
    const src = `img/w${pad(W.w)}/s${pad(n)}.png`, im = new Image();
    im.onload = () => {
      const sw = fig.querySelector(".sc-switch"); sw.hidden = false;
      const show = v => { sw.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === v)); if (v === "shot") box.innerHTML = `<img src="${src}" alt="步驟 ${n} 實際截圖">`; else drawMock(); fig.querySelector(".sc-play").disabled = v === "shot"; };
      sw.querySelectorAll("button").forEach(b => (b.onclick = () => show(b.dataset.v)));
      show("shot");
    };
    im.src = src;
    fig.querySelector(".sc-play").onclick = e => { if (!box.querySelector("svg")) return; e.target.disabled = true; play(fig, step, cap, () => (e.target.disabled = false)); };
    return fig;
  }

  function card(W, step, idx) {
    const key = `w${W.w}-step-${idx}`;
    const tierName = { g: "🟢 基礎任務", y: "🟡 進階任務", r: "🔴 挑戰任務" };
    const c = el(`<article class="sc" data-i="${idx}">
      <header class="sc-head"><span class="sc-no">${idx + 1}</span><h3>${esc(step.title)}</h3>
        <span class="sc-tag">${step.part === 1 ? "第 1 節・跟著做" : (tierName[step.tier] || "第 2 節・任務提示")}</span></header>
      <div class="sc-body"><div class="sc-left"></div>
        <div class="sc-right">
          <ol class="sc-acts">${(step.acts || []).map((a, i) => `<li><span class="sc-n">${i + 1}</span><span>${a.d}</span></li>`).join("")}</ol>
          <div class="sc-box see"><b>✅ 完成後你會看到</b><div>${step.see}</div></div>
          ${step.ifnot ? `<div class="sc-box ifnot"><b>⚠️ 如果不一樣</b><div>${step.ifnot}</div></div>` : ""}
          ${step.tip ? `<div class="sc-box tip"><b>💡 小撇步</b><div>${step.tip}</div></div>` : ""}
          <label class="sc-done"><input type="checkbox"> 我做完這一步了</label>
        </div></div></article>`);
    c.querySelector(".sc-left").append(figure(W, step, idx));
    const cb = c.querySelector(".sc-done input"); cb.checked = store.get(key, false);
    cb.onchange = () => { store.set(key, cb.checked); c.classList.toggle("ok", cb.checked); c.dispatchEvent(new CustomEvent("donechange", { bubbles: true })); };
    c.classList.toggle("ok", cb.checked);
    return c;
  }

  /* 步驟卡區：分第 1 節／第 2 節，一次一張或全部展開；自動跳到第一張未完成的卡 */
  function mount(container, W) {
    const steps = W.steps;
    const wrap = el(`<div class="scs"></div>`);
    const nav = el(`<div class="sc-nav noprint">
      <div class="seg sc-parts"><button data-p="1" class="on">第 1 節：跟著做</button><button data-p="2">第 2 節：任務提示卡</button></div>
      <div class="dots"></div>
      <div class="sc-move"><button class="btn small ghost prev">◀ 上一步</button><button class="btn small next">下一步 ▶</button><button class="btn small ghost all">📄 全部展開</button></div>
      <div class="sc-prog"></div></div>`);
    const cards = steps.map((s, i) => card(W, s, i));
    cards.forEach(c => wrap.append(c));
    const dots = nav.querySelector(".dots"), prog = nav.querySelector(".sc-prog");
    let cur = 0, all = false;
    const show = (i, quiet) => {
      cur = Math.max(0, Math.min(steps.length - 1, i));
      cards.forEach((c, k) => c.classList.toggle("on", all || k === cur));
      [...dots.children].forEach((d, k) => { d.classList.toggle("on", k === cur); d.classList.toggle("seen", cards[k].classList.contains("ok")); });
      nav.querySelectorAll(".sc-parts button").forEach(b => b.classList.toggle("on", +b.dataset.p === steps[cur].part));
      if (!all && !quiet) cards[cur].scrollIntoView({ block: "nearest" });
    };
    const upd = () => { const n = cards.filter(c => c.classList.contains("ok")).length; prog.innerHTML = `已完成 <b>${n}</b> / ${steps.length} 步`; [...dots.children].forEach((d, k) => d.classList.toggle("seen", cards[k].classList.contains("ok"))); };
    steps.forEach((s, i) => { const d = el(`<button title="${esc(s.title)}" class="${s.part === 2 ? "p2" : ""}">${i + 1}</button>`); d.onclick = () => show(i); dots.append(d); });
    nav.querySelector(".prev").onclick = () => show(cur - 1);
    nav.querySelector(".next").onclick = () => show(cur + 1);
    nav.querySelector(".all").onclick = e => { all = !all; wrap.classList.toggle("all", all); e.target.textContent = all ? "🗂️ 一張一張看" : "📄 全部展開"; show(cur); };
    nav.querySelectorAll(".sc-parts button").forEach(b => (b.onclick = () => show(steps.findIndex(s => s.part === +b.dataset.p))));
    wrap.addEventListener("donechange", upd);
    container.append(nav, wrap);
    upd();
    const firstTodo = cards.findIndex(c => !c.classList.contains("ok"));
    show(firstTodo < 0 ? 0 : firstTodo, true);
  }

  window.StepCards = { mount, play };
})();
