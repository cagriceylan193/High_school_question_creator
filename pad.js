/*
 * Çalışma kutusu (soru sayfası)
 * -----------------------------
 * Her sorunun yanında kalem (Apple Pencil / stylus), fare ya da parmakla yazılabilen bir alan.
 *   QBPAD.create(key) → kutu öğesi (pasif: kesikli çerçeve + sağ üstte yuvarlak kalem düğmesi)
 *   QBPAD.image(key)  → { data: "data:image/png…", w, h } (beyaz zemin, koyu mürekkep) ya da null (PDF için)
 * Çizgiler vektör olarak ({ t: "p"|"e", p: [x, y, basınç, …] }) saklanır; boyut ya da tema değişince
 * yeniden çizilir. Kalıcılık: localStorage "qb-pad:<key>" (erişilemezse sessizce yalnız bellekte).
 * Tuval (canvas) yalnız ilk etkinleştirmede ya da kayıtlı çizim varsa oluşturulur.
 */
(function () {
  "use strict";
  const PREFIX = "qb-pad:";
  const INDEX = "qb-pad-index";   // [{ k, n }]: eskiden yeniye anahtar ve kayıt boyu (karakter)
  // Kutuların localStorage'daki toplam üst sınırı (~1,5 MB). Hesap geçmişi (account.js, "qb-accounts")
  // her zaman önceliklidir: yer kalmazsa önce en eski kutular silinir; account.js de gerekirse
  // tüm kutuları silip kendi kaydını yeniden dener.
  const MAX_BYTES = 1500000;
  const PEN_GRACE = 5000;          // son kalem olayından sonra bu süre (ms) parmak/avuç çizmez
  const PEN_W = 2.6, ERASER_W = 22;
  const MIN_W = 180, MIN_H = 120, MAX_H = 1600, MIN_SIDE = 200; // geniş ekranda soruya en az 200 px kalsın
  const PDF_INK = "#1c1c1c";

  const ICON = {
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4.6L15.8 4.8a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z" fill="var(--pad-pencil)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14.2 6.4l3.4 3.4M5.2 15.4l3.4 3.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 20l1.2-4.6 3.4 3.4z" fill="currentColor"/></svg>',
    eraser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8.5 19.5L3.8 14.8a1.6 1.6 0 0 1 0-2.3l8.7-8.7a1.6 1.6 0 0 1 2.3 0l5.4 5.4a1.6 1.6 0 0 1 0 2.3l-8.2 8z"/><path d="M8.6 8.2l7.2 7.2M8.5 19.5H20"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    clear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    grip: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M14 6L6 14M14 10l-4 4M14 14h0"/></svg>',
  };

  // --- Durum ve kalıcılık ---------------------------------------------------------
  const state = new Map();   // key → { s: [çizgi], w, h, on, tool, cleared }
  const live = new Set();    // tuvali olan kutular (tema değişince yeniden çizilir)
  let lastPen = -Infinity;   // son kalem olayı (performance.now); avuç reddi için
  const penRecent = () => performance.now() - lastPen < PEN_GRACE;

  function read(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function load(key) {
    if (state.has(key)) return state.get(key);
    let d = null;
    try { d = JSON.parse(read(PREFIX + key) || "null"); } catch { d = null; }
    const ok = d && typeof d === "object";
    const s = ok && Array.isArray(d.s) ? d.s.filter((x) => x && Array.isArray(x.p) && x.p.length >= 3) : [];
    const st = { s, w: ok && d.w > 0 ? d.w : 0, h: ok && d.h > 0 ? d.h : 0, on: false, tool: "p", cleared: null };
    state.set(key, st);
    return st;
  }
  const timers = new Map();
  function save(key) {
    clearTimeout(timers.get(key));
    timers.set(key, setTimeout(() => flush(key), 250));
  }
  function flush(key) {
    clearTimeout(timers.get(key));
    timers.delete(key);
    const st = state.get(key);
    if (!st) return;
    try {
      let idx;
      try { idx = JSON.parse(localStorage.getItem(INDEX) || "[]"); } catch { idx = []; }
      if (!Array.isArray(idx)) idx = [];
      idx = idx.filter((e) => e && typeof e.k === "string" && e.k !== key);
      const dropOldest = () => { const e = idx.shift(); localStorage.removeItem(PREFIX + e.k); };
      const json = !st.s.length && !st.w && !st.h ? "" : JSON.stringify({ v: 1, w: st.w, h: st.h, s: st.s });
      if (!json || json.length > MAX_BYTES) localStorage.removeItem(PREFIX + key); // çok büyükse yalnız bellekte
      else {
        // Toplam sınır: yeni kayıt sığana kadar en eski kutuları sil
        let total = idx.reduce((a, e) => a + (e.n || 0), 0);
        while (idx.length && total + json.length > MAX_BYTES) { total -= idx[0].n || 0; dropOldest(); }
        // Tarayıcı kotası dolduysa da en eskilerden başlayarak yer aç ve yeniden dene
        for (;;) {
          try { localStorage.setItem(PREFIX + key, json); idx.push({ k: key, n: json.length }); break; } catch (err) {
            if (!idx.length) { localStorage.removeItem(PREFIX + key); break; }
            dropOldest();
          }
        }
      }
      localStorage.setItem(INDEX, JSON.stringify(idx));
    } catch { /* depolama yok: çizim bu oturumda bellekte kalır */ }
  }
  addEventListener("pagehide", () => { for (const k of [...timers.keys()]) flush(k); });

  // --- Çizim ----------------------------------------------------------------------
  // Basınç yalnız kalemde kaydedilir (0 = basınç yok → taban kalınlık).
  function widthOf(t, pr) { return t === "e" ? ERASER_W : PEN_W * (pr > 0 ? 0.4 + 1.2 * pr : 1); }
  function setStyle(ctx, s, ink) {
    ctx.globalCompositeOperation = s.t === "e" ? "destination-out" : "source-over";
    ctx.strokeStyle = ctx.fillStyle = ink;
    ctx.lineCap = ctx.lineJoin = "round";
  }
  // Noktalar P0…Pn-1 orta noktalardan geçen ikinci derece eğrilerle birleşir:
  // parça i: Si → orta(Pi, Pi+1), denetim noktası Pi (S1 = P0, Si = orta(Pi-1, Pi)); son parça Sn-1 → Pn-1 düz.
  function piece(ctx, s, i, last) {
    const p = s.p;
    const x = (k) => p[3 * k], y = (k) => p[3 * k + 1];
    ctx.beginPath();
    if (i === 1) ctx.moveTo(x(0), y(0)); else ctx.moveTo((x(i - 1) + x(i)) / 2, (y(i - 1) + y(i)) / 2);
    if (last) ctx.lineTo(x(i), y(i));
    else ctx.quadraticCurveTo(x(i), y(i), (x(i) + x(i + 1)) / 2, (y(i) + y(i + 1)) / 2);
    ctx.lineWidth = widthOf(s.t, p[3 * i + 2]);
    ctx.stroke();
  }
  function dot(ctx, s) {
    ctx.beginPath();
    ctx.arc(s.p[0], s.p[1], widthOf(s.t, s.p[2]) / 2, 0, Math.PI * 2);
    ctx.fill();
  }
  function drawStroke(ctx, s, ink) {
    const n = s.p.length / 3;
    if (!n) return;
    setStyle(ctx, s, ink);
    if (n === 1) { dot(ctx, s); return; }
    for (let i = 1; i <= n - 2; i++) piece(ctx, s, i, false);
    piece(ctx, s, n - 1, true);
  }

  // --- Kutu -----------------------------------------------------------------------
  function create(key) {
    const { t, el } = UI;
    const st = load(key);
    for (const p of live) if (!p.box.isConnected) { live.delete(p); p.stop(); }

    const box = el("div", { class: "qpad" });
    const cap = el("span", { class: "qpad-cap" }, t("padTitle"));
    const btn = (label, html, extra) => el("button", { type: "button", class: "qpad-tool", "aria-label": label, title: label, html, ...extra });
    const penTool = btn(t("padPen"), ICON.pen, { "aria-pressed": "true" });
    const eraser = btn(t("padEraser"), ICON.eraser, { "aria-pressed": "false" });
    const undo = btn(t("padUndo"), ICON.undo);
    const clear = btn(t("padClear"), ICON.clear);
    const tools = el("div", { class: "qpad-tools", role: "toolbar", "aria-label": t("padTitle") }, penTool, eraser, undo, clear);
    const area = el("div", { class: "qpad-area" });
    const toggle = el("button", { type: "button", class: "qpad-pen", "aria-pressed": "false", "aria-label": t("padToggle"), title: t("padToggle"), html: ICON.pen });
    const grip = el("button", { type: "button", class: "qpad-grip", "aria-label": t("padResize"), title: t("padResize"), html: ICON.grip });
    box.append(el("div", { class: "qpad-bar" }, cap, tools), area, toggle, grip);

    let canvas = null, ctx = null, ro = null, dpr = 1, cw = 0, ch = 0;
    const api = { box, redraw, stop: () => { if (ro) ro.disconnect(); } };

    function applySize() {
      if (st.w) box.style.setProperty("--pad-w", st.w + "px"); else box.style.removeProperty("--pad-w");
      if (st.h) box.style.setProperty("--pad-h", st.h + "px"); else box.style.removeProperty("--pad-h");
    }
    function update() {
      box.classList.toggle("is-on", st.on);
      box.classList.toggle("has-ink", st.s.length > 0);
      toggle.setAttribute("aria-pressed", String(st.on));
      penTool.setAttribute("aria-pressed", String(st.tool === "p"));
      eraser.setAttribute("aria-pressed", String(st.tool === "e"));
      undo.disabled = !st.s.length && !st.cleared;
      clear.disabled = !st.s.length;
    }
    function ink() { return getComputedStyle(area).color || PDF_INK; }
    function redraw() {
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const c = ink();
      for (const s of st.s) drawStroke(ctx, s, c);
    }
    function fit() {
      const w = area.clientWidth, h = area.clientHeight, r = window.devicePixelRatio || 1;
      if (!w || !h || (w === cw && h === ch && r === dpr)) return;
      cw = w; ch = h; dpr = r;
      canvas.width = Math.round(w * r);
      canvas.height = Math.round(h * r);
      redraw();
    }
    function ensureCanvas() {
      if (canvas) return;
      canvas = el("canvas", { class: "qpad-canvas", role: "img", "aria-label": t("padCanvas") });
      ctx = canvas.getContext("2d");
      area.append(canvas);
      bindDraw();
      if (typeof ResizeObserver === "function") { ro = new ResizeObserver(fit); ro.observe(area); }
      live.add(api);
      fit();
    }

    // Kalem / fare / parmak
    function bindDraw() {
      let cur = null, id = null, rect = null;
      // rect her olay grubunda yeniden okunur: çizerken sayfa kayarsa koordinat kaymaz
      function add(ev) {
        const x = Math.round((ev.clientX - rect.left) * 10) / 10, y = Math.round((ev.clientY - rect.top) * 10) / 10;
        const p = cur.p, n0 = p.length / 3;
        if (n0 && Math.hypot(x - p[p.length - 3], y - p[p.length - 2]) < 0.8) return;
        p.push(x, y, ev.pointerType === "pen" && ev.pressure > 0 ? Math.round(ev.pressure * 100) / 100 : 0);
        const n = n0 + 1;
        if (n >= 3) { setStyle(ctx, cur, ink()); piece(ctx, cur, n - 2, false); }
      }
      function end() {
        if (!cur) return;
        const n = cur.p.length / 3;
        setStyle(ctx, cur, ink());
        if (n === 1) dot(ctx, cur); else if (n > 1) piece(ctx, cur, n - 1, true);
        cur = null; id = null;
        update();
        save(key);
      }
      canvas.addEventListener("pointerdown", (e) => {
        if (!st.on || cur) return;
        if (e.pointerType === "pen") lastPen = performance.now();
        else if (e.pointerType === "touch" && (penRecent() || !e.isPrimary)) return; // avuç / ikinci parmak
        if (e.button !== 0 && e.button !== 5) return; // 5: kalemin silgi ucu
        e.preventDefault();
        try { canvas.setPointerCapture(e.pointerId); } catch { /* yok say */ }
        id = e.pointerId;
        rect = canvas.getBoundingClientRect();
        cur = { t: st.tool === "e" || e.button === 5 || (e.buttons & 32) ? "e" : "p", p: [] };
        st.s.push(cur);
        st.cleared = null;
        add(e);
      });
      canvas.addEventListener("pointermove", (e) => {
        if (e.pointerType === "pen") lastPen = performance.now(); // kalem havada gezinirken de
        if (!cur || e.pointerId !== id) return;
        rect = canvas.getBoundingClientRect();
        const list = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [];
        for (const ev of list.length ? list : [e]) add(ev);
      });
      for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(ev, (e) => {
        if (e.pointerType === "pen") lastPen = performance.now();
        if (e.pointerId === id) end();
      });
    }

    toggle.addEventListener("click", () => {
      st.on = !st.on;
      if (st.on) ensureCanvas();
      update();
      if (canvas) fit();
    });
    penTool.addEventListener("click", () => { st.tool = "p"; update(); });
    eraser.addEventListener("click", () => { st.tool = "e"; update(); });
    undo.addEventListener("click", () => {
      if (st.s.length) st.s.pop();
      else if (st.cleared) { st.s = st.cleared; st.cleared = null; }
      redraw(); update(); save(key);
    });
    clear.addEventListener("click", () => {
      if (!st.s.length) return;
      st.cleared = st.s; st.s = [];
      redraw(); update(); save(key);
    });

    // Boyutlandırma: sağ alt köşeden sürükle (fare/dokunma/kalem) ya da ok tuşları
    function setSize(w, h) {
      // Alt alta yerleşimde (telefon ya da yazılı) kutu tam genişliktir: yalnız yükseklik değişir
      const stacked = box.parentElement && getComputedStyle(box.parentElement).flexDirection === "column";
      if (!stacked) {
        const maxW = Math.max(MIN_W, (box.parentElement ? box.parentElement.clientWidth : 600) - MIN_SIDE);
        st.w = Math.round(Math.min(maxW, Math.max(MIN_W, w)));
      }
      st.h = Math.round(Math.min(MAX_H, Math.max(MIN_H, h)));
      applySize();
    }
    let drag = null;
    grip.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      try { grip.setPointerCapture(e.pointerId); } catch { /* yok say */ }
      const r = box.getBoundingClientRect();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, w: r.width, h: r.height };
    });
    grip.addEventListener("pointermove", (e) => {
      if (drag && e.pointerId === drag.id) setSize(drag.w + e.clientX - drag.x, drag.h + e.clientY - drag.y);
    });
    for (const ev of ["pointerup", "pointercancel"]) grip.addEventListener(ev, (e) => {
      if (drag && e.pointerId === drag.id) { drag = null; save(key); }
    });
    grip.addEventListener("keydown", (e) => {
      const d = { ArrowRight: [20, 0], ArrowLeft: [-20, 0], ArrowDown: [0, 20], ArrowUp: [0, -20] }[e.key];
      if (!d) return;
      e.preventDefault();
      const r = box.getBoundingClientRect();
      setSize(r.width + d[0], r.height + d[1]);
      save(key);
    });

    applySize();
    update();
    if (st.s.length) ensureCanvas();
    return box;
  }

  function redrawAll() {
    for (const p of live) {
      if (!p.box.isConnected) { live.delete(p); p.stop(); continue; }
      p.redraw();
    }
  }
  addEventListener("qb-theme", redrawAll);
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redrawAll); } catch { /* eski tarayıcı */ }

  // PDF için: çizimin dolu kısmı, beyaz zemin + koyu mürekkep, 2× çözünürlük
  function image(key) {
    const st = load(key);
    const pens = st.s.filter((s) => s.t !== "e");
    if (!pens.length) return null;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const s of pens) {
      for (let i = 0; i < s.p.length; i += 3) {
        const r = widthOf(s.t, s.p[i + 2]);
        x0 = Math.min(x0, s.p[i] - r); x1 = Math.max(x1, s.p[i] + r);
        y0 = Math.min(y0, s.p[i + 1] - r); y1 = Math.max(y1, s.p[i + 1] + r);
      }
    }
    x0 = Math.max(0, x0 - 8); y0 = Math.max(0, y0 - 8); x1 += 8; y1 += 8;
    const w = Math.max(1, Math.ceil(x1 - x0)), h = Math.max(1, Math.ceil(y1 - y0));
    const S = Math.max(1, Math.min(2, 2400 / Math.max(w, h)));
    const c = document.createElement("canvas");
    c.width = Math.ceil(w * S); c.height = Math.ceil(h * S);
    const g = c.getContext("2d");
    g.setTransform(S, 0, 0, S, -x0 * S, -y0 * S);
    for (const s of st.s) drawStroke(g, s, PDF_INK);
    // Hepsi silindiyse boş görüntü ekleme
    const px = g.getImageData(0, 0, c.width, c.height).data;
    let inked = false;
    for (let i = 3; i < px.length; i += 4) if (px[i] > 24) { inked = true; break; }
    if (!inked) return null;
    const out = document.createElement("canvas");
    out.width = c.width; out.height = c.height;
    const o = out.getContext("2d");
    o.fillStyle = "#ffffff";
    o.fillRect(0, 0, out.width, out.height);
    o.drawImage(c, 0, 0);
    return { data: out.toDataURL("image/png"), w, h };
  }

  // Kutu anahtarı: öğrenci adı ve sınav kodu açık yazılmaz, kısa bir özetle (FNV-1a, 2×32 bit) temsil edilir
  function hash(str) {
    let a = 0x811c9dc5, b = 0x01000193 ^ 0x5bd1e995;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      a = Math.imul(a ^ c, 0x01000193);
      b = Math.imul(b ^ c, 0x5bd1e995) ^ (b >>> 13);
    }
    return (a >>> 0).toString(36) + (b >>> 0).toString(36);
  }
  function key(student, code, qNo, tplId) { return [hash(student + "\u0000" + code), qNo, tplId || "-"].join("|"); }

  window.QBPAD = { create, image, key };
})();
