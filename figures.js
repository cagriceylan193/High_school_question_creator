/*
 * Şekil kütüphanesi
 * -----------------
 * Şablonlardaki figure(v, f) fonksiyonları bu yardımcılarla SVG çizer.
 * Renkler CSS sınıflarıyla verilir (style.css → ".fig"), böylece şekiller
 * açık/koyu temada ve çıktıda okunur kalır.
 *
 *   figure: (v, f) => {
 *     const s = f.svg(320, 160);
 *     s.add(f.rect(20, 40, 80, 50), f.text(60, 65, "m"));
 *     return s;
 *   }
 *
 * f.n(sayı, ondalık)  → dile göre biçimlenmiş sayı
 * f.$("x")            → x değişkeninin biçimlenmiş değeri
 * f.t({tr, en, de})   → dile göre metin
 * Etiketlerde alt simge: "R_1", "d_{su}"
 */
(function (root) {
  "use strict";
  const r = (x) => Math.round(x * 10) / 10;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // "R_1" → R + alt simge 1 ;  "d_{su}" → d + alt simge su
  function label(s) {
    const parts = String(s).split(/_(\{[^}]*\}|[^\s])/);
    let out = esc(parts[0]);
    for (let i = 1; i < parts.length; i += 2) {
      out += `<tspan dy="4" font-size="10">${esc(parts[i].replace(/[{}]/g, ""))}</tspan>`;
      if (parts[i + 1]) out += `<tspan dy="-4">${esc(parts[i + 1])}</tspan>`;
    }
    return out;
  }

  // PDF ve dışa aktarım için: CSS sınıflarını SVG özniteliklerine çevirir
  // (CSS'in olmadığı yerlerde de şekil aynı görünsün diye; açık tema renkleri).
  const INK = "#18222d", MUTED = "#5a6877", ACCENT = "#2356c4";
  const STYLE = {
    ln: { stroke: INK, "stroke-width": 1.6, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" },
    thick: { "stroke-width": 3 },
    thin: { stroke: MUTED, "stroke-width": 1, fill: "none" },
    dash: { stroke: MUTED, "stroke-width": 1, "stroke-dasharray": "4 3", fill: "none" },
    grid: { stroke: "#dfe5ec", "stroke-width": 1, fill: "none" },
    obj: { fill: "#ffffff", stroke: INK, "stroke-width": 1.6, "stroke-linejoin": "round" },
    ghost: { fill: "none", stroke: MUTED, "stroke-width": 1, "stroke-dasharray": "3 3" },
    dot: { fill: INK, stroke: "none" },
    head: { fill: INK, stroke: "none" },
    acc: { stroke: ACCENT, "stroke-width": 2, fill: "none" },
    "acc-head": { fill: ACCENT, stroke: "none" },
    plot: { stroke: ACCENT, "stroke-width": 2.4, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" },
    track: { stroke: INK, "stroke-width": 2.4, fill: "none" },
    liq: { fill: "#cfe3f7", stroke: "none" },
    liq2: { fill: "#f6dfb3", stroke: "none" },
    liq3: { fill: "#dcd3f2", stroke: "none" },
    "liq-edge": { stroke: "#6d9ccc", "stroke-width": 1.5, fill: "none" },
    "liq-stroke": { stroke: "#cfe3f7", "stroke-width": 26, fill: "none" },
    "liq2-stroke": { stroke: "#f6dfb3", "stroke-width": 26, fill: "none" },
    wire: { fill: "#c9a26a", stroke: INK, "stroke-width": 1 },
    screen: { stroke: INK, "stroke-width": 3 },
    shadow: { stroke: INK, "stroke-width": 7, "stroke-opacity": 0.55 },
    opaque: { stroke: INK, "stroke-width": 5, "stroke-linecap": "round" },
    lamp: { fill: "#ffe48a", stroke: INK, "stroke-width": 1.5 },
    mirror: { stroke: INK, "stroke-width": 3 },
    thead: { fill: "#e6eefc", stroke: "none" },
  };
  function inlineStyles(svgText) {
    const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
    const root = doc.documentElement;
    root.removeAttribute("class");
    for (const node of root.querySelectorAll("*")) {
      const cls = (node.getAttribute("class") || "").split(/\s+/).filter(Boolean);
      node.removeAttribute("class");
      if (node.tagName === "tspan") continue;
      if (node.tagName === "text") {
        // PDF çiziciği alt simgeleri (tspan dy) desteklemiyor: düz yazıya çevir ("R1")
        if (node.querySelector("tspan")) node.textContent = node.textContent;
        node.setAttribute("font-family", "Roboto");
        if (!node.getAttribute("font-size")) node.setAttribute("font-size", cls.includes("mut") ? "12" : "13");
        node.setAttribute("fill", cls.includes("mut") ? MUTED : cls.includes("acc") ? ACCENT : INK);
        if (cls.includes("b")) node.setAttribute("font-weight", "bold");
        if (cls.includes("halo")) { node.setAttribute("stroke", "#ffffff"); node.setAttribute("stroke-width", "4"); node.setAttribute("stroke-linejoin", "round"); node.setAttribute("paint-order", "stroke"); }
        continue;
      }
      for (const c of cls) for (const [k, v] of Object.entries(STYLE[c] || {})) node.setAttribute(k, v);
    }
    return new XMLSerializer().serializeToString(root);
  }

  function svg(w, h, aria) {
    const parts = [];
    return {
      w, h,
      add(...xs) { for (const x of xs) if (x) parts.push(String(x)); return this; },
      toString() {
        return `<svg class="fig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"` +
          (aria ? ` aria-label="${esc(aria)}"` : "") + ` xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
      },
    };
  }

  const line = (x1, y1, x2, y2, cls = "ln") => `<line class="${cls}" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}"/>`;
  const dashed = (x1, y1, x2, y2) => line(x1, y1, x2, y2, "dash");
  const rect = (x, y, w, h, cls = "obj", rx = 0) => `<rect class="${cls}" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"${rx ? ` rx="${rx}"` : ""}/>`;
  const circle = (cx, cy, rad, cls = "obj") => `<circle class="${cls}" cx="${r(cx)}" cy="${r(cy)}" r="${r(rad)}"/>`;
  const dot = (cx, cy, rad = 3) => circle(cx, cy, rad, "dot");
  const pts = (p) => p.map(([x, y]) => `${r(x)},${r(y)}`).join(" ");
  const poly = (p, cls = "obj") => `<polygon class="${cls}" points="${pts(p)}"/>`;
  const polyline = (p, cls = "ln") => `<polyline class="${cls}" points="${pts(p)}"/>`;
  const path = (d, cls = "ln") => `<path class="${cls}" d="${d}"/>`;

  // text(x, y, "metin", { a: "start|middle|end", cls: "mut|acc|b", size })
  function text(x, y, s, o = {}) {
    const a = o.a || "middle";
    return `<text x="${r(x)}" y="${r(y)}" text-anchor="${a}" dominant-baseline="central"` +
      (o.cls || o.halo ? ` class="${[o.cls, o.halo && "halo"].filter(Boolean).join(" ")}"` : "") + (o.size ? ` font-size="${o.size}"` : "") + `>${label(s)}</text>`;
  }

  // Ok: çizgi + üçgen uç. cls "acc" → vurgu rengi
  function arrow(x1, y1, x2, y2, cls = "ln", head = 9) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const bx = x2 - head * Math.cos(ang), by = y2 - head * Math.sin(ang);
    const w = head * 0.5;
    const p1 = [bx + w * Math.sin(ang), by - w * Math.cos(ang)];
    const p2 = [bx - w * Math.sin(ang), by + w * Math.cos(ang)];
    return line(x1, y1, bx, by, cls) + poly([[x2, y2], p1, p2], cls === "acc" ? "acc-head" : "head");
  }

  // Ölçü çizgileri: iki uçta kısa çizgi, ortada etiket
  function dimH(x1, x2, y, s, below) {
    return line(x1, y, x2, y, "thin") + line(x1, y - 5, x1, y + 5, "thin") + line(x2, y - 5, x2, y + 5, "thin") +
      text((x1 + x2) / 2, below ? y + 12 : y - 10, s, { cls: "mut" });
  }
  function dimV(x, y1, y2, s, left) {
    return line(x, y1, x, y2, "thin") + line(x - 5, y1, x + 5, y1, "thin") + line(x - 5, y2, x + 5, y2, "thin") +
      text(left ? x - 8 : x + 8, (y1 + y2) / 2, s, { cls: "mut", a: left ? "end" : "start" });
  }

  // Zemin: çizgi + altında taramalar
  function ground(x1, x2, y) {
    let s = line(x1, y, x2, y);
    for (let x = x1 + 4; x <= x2; x += 10) s += line(x, y + 1, x - 7, y + 8, "thin");
    return s;
  }

  function grid(x, y, cols, rows, cell) {
    let s = "";
    for (let i = 0; i <= cols; i++) s += line(x + i * cell, y, x + i * cell, y + rows * cell, "grid");
    for (let j = 0; j <= rows; j++) s += line(x, y + j * cell, x + cols * cell, y + j * cell, "grid");
    return s;
  }

  // Ağzı açık kap: sol, alt ve sağ duvar. Sıvı yüksekliği h (piksel), sıvı sınıfı cls
  function vessel(x, y, w, h, liquidH, cls = "liq") {
    return (liquidH > 0 ? rect(x, y + h - liquidH, w, liquidH, cls) : "") +
      polyline([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln");
  }

  // --- Devre elemanları -----------------------------------------------------
  // Direnç: (x1,y1)-(x2,y2) arası yatay ya da dikey; ortada zikzak
  function resistor(x1, y1, x2, y2, s) {
    const horiz = Math.abs(y2 - y1) < Math.abs(x2 - x1);
    const len = horiz ? x2 - x1 : y2 - y1;
    const zl = 36 * Math.sign(len), a = (len - zl) / 2;
    const p = [];
    if (horiz) {
      p.push([x1, y1], [x1 + a, y1]);
      for (let i = 1; i <= 6; i++) p.push([x1 + a + (zl * i) / 6 - zl / 12, y1 + (i % 2 ? -6 : 6)]);
      p.push([x1 + a + zl, y1], [x2, y2]);
      return polyline(p) + (s ? text((x1 + x2) / 2, y1 - 17, s) : "");
    }
    p.push([x1, y1], [x1, y1 + a]);
    for (let i = 1; i <= 6; i++) p.push([x1 + (i % 2 ? -6 : 6), y1 + a + (zl * i) / 6 - zl / 12]);
    p.push([x1, y1 + a + zl], [x2, y2]);
    return polyline(p) + (s ? text(x1 + 12, (y1 + y2) / 2, s, { a: "start" }) : "");
  }

  // Üreteç (pil): (x1,y)-(x2,y) yatay tel üzerinde uzun (+) ve kısa (−) plaka
  function battery(x1, y, x2, y2, s) {
    const m = (x1 + x2) / 2;
    return line(x1, y, m - 4, y) + line(m + 4, y, x2, y) +
      line(m - 4, y - 13, m - 4, y + 13) + `<line class="ln thick" x1="${r(m + 4)}" y1="${r(y - 7)}" x2="${r(m + 4)}" y2="${r(y + 7)}"/>` +
      (s ? text(m, y + 26, s) : "");
  }

  // Açık anahtar
  function switchOpen(x1, y, x2, s) {
    return line(x1, y, x1 + 8, y) + dot(x1 + 8, y, 2.5) + line(x1 + 8, y, x2 - 10, y - 14) + dot(x2 - 8, y, 2.5) + line(x2 - 8, y, x2, y) +
      (s ? text((x1 + x2) / 2, y + 18, s) : "");
  }

  // Kapalı anahtar
  function switchClosed(x1, y, x2, s) {
    return line(x1, y, x2, y) + dot(x1 + 8, y, 2.5) + dot(x2 - 8, y, 2.5) + (s ? text((x1 + x2) / 2, y + 18, s) : "");
  }

  // --- Grafik -------------------------------------------------------------
  // o = { x, y, w, h, xmax, ymin, ymax, xticks, yticks, xLabel, yLabel, pts, fx, fy }
  // fx/fy: işaret etiketlerini biçimlendiren fonksiyonlar
  function graph(o) {
    const ymin = o.ymin ?? 0;
    const X = (t) => o.x + (t / o.xmax) * o.w;
    const Y = (v) => o.y + o.h - ((v - ymin) / (o.ymax - ymin)) * o.h;
    const fx = o.fx || String, fy = o.fy || String;
    let s = "";
    for (const t of o.xticks || []) if (t) s += dashed(X(t), Y(o.ymax), X(t), Y(ymin)) + text(X(t), Y(ymin) + 12, fx(t), { cls: "mut" });
    for (const v of o.yticks || []) if (v) s += dashed(X(0), Y(v), X(o.xmax), Y(v)) + text(X(0) - 6, Y(v), fy(v), { cls: "mut", a: "end" });
    s += text(X(0) - 6, Y(0) + (ymin < 0 ? 0 : 10), "0", { cls: "mut", a: "end" });
    s += arrow(X(0), Y(ymin) + 4, X(0), o.y - 14) + arrow(X(0) - 4, Y(0), X(o.xmax) + 18, Y(0));
    if (o.yLabel) s += text(X(0) + 6, o.y - 14, o.yLabel, { a: "start" });
    if (o.xLabel) s += text(X(o.xmax) + 22, Y(0), o.xLabel, { a: "start" });
    s += polyline(o.pts.map(([t, v]) => [X(t), Y(v)]), "plot");
    return s;
  }

  // Sinüs dalgası: (x, ymid) başlangıç, dalga boyu lam piksel, genlik amp piksel, uzunluk len piksel
  function wave(x, ymid, lam, amp, len) {
    const p = [];
    for (let i = 0; i <= len; i += 2) p.push([x + i, ymid - amp * Math.sin((2 * Math.PI * i) / lam)]);
    return polyline(p, "plot");
  }

  // Veri tablosu: rows[0] başlık satırı; widths sütun genişlikleri
  function table(x, y, widths, rowH, rows) {
    const W = widths.reduce((a, b) => a + b, 0), H = rows.length * rowH;
    let s = rect(x, y, W, rowH, "thead");
    rows.forEach((row, ri) => {
      let cx = x;
      row.forEach((cell, ci) => {
        s += text(cx + widths[ci] / 2, y + ri * rowH + rowH / 2, String(cell), ri === 0 ? { cls: "b", size: 12 } : {});
        cx += widths[ci];
      });
    });
    for (let ri = 0; ri <= rows.length; ri++) s += line(x, y + ri * rowH, x + W, y + ri * rowH, ri === 0 || ri === rows.length ? "ln" : "thin");
    let cx = x;
    for (let ci = 0; ci <= widths.length; ci++) { s += line(cx, y, cx, y + H, ci === 0 || ci === widths.length ? "ln" : "thin"); cx += widths[ci] || 0; }
    return s;
  }

  // Noktalardan geçen yumuşak eğri (Catmull-Rom)
  function curve(p, cls = "ln") {
    let d = `M${r(p[0][0])},${r(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${r(c1[0])},${r(c1[1])} ${r(c2[0])},${r(c2[1])} ${r(p2[0])},${r(p2[1])}`;
    }
    return path(d, cls);
  }

  // Basit araç: gövde + iki tekerlek
  function car(x, y, w = 46, s) {
    return rect(x, y - 16, w, 14, "obj", 3) + rect(x + w * 0.2, y - 26, w * 0.55, 11, "obj", 3) +
      circle(x + w * 0.22, y - 1, 5) + circle(x + w * 0.78, y - 1, 5) + (s ? text(x + w / 2, y - 36, s) : "");
  }

  // Kutu (blok) ortasında etiket
  function box(x, y, w, h, s, cls = "obj") {
    return rect(x, y, w, h, cls) + (s ? text(x + w / 2, y + h / 2, s) : "");
  }

  // ---- Kurgu nesneleri (yandan görünüş): nesne(tür, x, y, w, h, etiket) — (x,y) sol üst köşe, alt kenar y+h.
  // Oturan: block, cart, wagon, sled, tray (alt kenar yüzeye değer). Asılı: weight, bucket, basket, counter (ip (x+w/2, y)'ye bağlanır).
  function nesne(k, x, y, w, h, s) {
    const cx = x + w / 2, wh = (px) => circle(px, y + h - 4, 4);
    const handle = path(`M${x + 4},${y + 8} Q${cx},${y - 8} ${x + w - 4},${y + 8}`, "thin");
    let g;
    switch (k) {
      case "bag": g = rect(x, y + 6, w, h - 6, "obj", 12) + poly([[cx - 6, y], [cx + 6, y], [cx + 5, y + 7], [cx - 5, y + 7]]) + line(cx - 5, y + 7, cx + 5, y + 7, "thin"); break;
      case "parcel": g = rect(x, y, w, h, "obj", 1) + line(cx, y, cx, y + h, "thin") + rect(cx - 4, y, 8, h, "thin"); break;
      case "puck": g = rect(x, y + h * 0.25, w, h * 0.75, "obj", 6) + line(x + 5, y + h * 0.4, x + w - 5, y + h * 0.4, "thin"); break;
      case "robot": g = rect(x, y + 10, w, h - 18, "obj", 3) + wh(x + w * 0.22) + wh(x + w * 0.78) + line(cx, y + 10, cx, y + 3) + circle(cx, y + 2, 2); break;
      case "stone": g = rect(x, y + h * 0.3, w, h * 0.7, "obj", h * 0.3) + rect(cx - w * 0.15, y + h * 0.12, w * 0.3, h * 0.2, "obj", 2); break;
      case "ball": g = circle(cx, y + h / 2, Math.min(w, h) / 2); break;
      case "marble": g = circle(cx, y + h / 2, Math.min(w, h) / 2) + path(`M${cx - 6},${y + h / 2 - 8} A9 9 0 0 1 ${cx + 2},${y + h / 2 - 10}`, "thin"); break;
      case "wood": g = rect(x, y, w, h) + line(x, y + h / 3, x + w, y + h / 3, "thin") + line(x, y + 2 * h / 3, x + w, y + 2 * h / 3, "thin"); break;
      case "rubber": g = rect(x, y, w, h, "obj", 8) + [1, 2, 3, 4].map((i) => line(x + i * w / 5, y + 3, x + i * w / 5 - 6, y + h - 3, "thin")).join(""); break;
      case "crate": g = rect(x, y, w, h) + rect(x + 4, y + 4, w - 8, h - 8, "thin") + line(x + 4, y + 4, x + w - 4, y + h - 4, "thin") + line(x + w - 4, y + 4, x + 4, y + h - 4, "thin"); break;
      case "wardrobe": g = rect(x, y, w, h - 4) + line(cx, y + 3, cx, y + h - 7, "thin") + line(cx - 5, y + h * 0.45, cx - 5, y + h * 0.55) + line(cx + 5, y + h * 0.45, cx + 5, y + h * 0.55) + rect(x + 3, y + h - 4, 6, 4) + rect(x + w - 9, y + h - 4, 6, 4); break;
      case "suitcase": g = rect(x, y + 6, w, h - 10, "obj", 5) + path(`M${cx - 8},${y + 6} L${cx - 8},${y + 1} L${cx + 8},${y + 1} L${cx + 8},${y + 6}`) + rect(x + 6, y + h - 4, 7, 4) + rect(x + w - 13, y + h - 4, 7, 4) + line(x + w, y + h / 2 - 2, x + w + 6, y + h / 2 - 2); break;
      case "cart": g = rect(x, y, w, h - 8, "obj", 2) + wh(x + w * 0.22) + wh(x + w * 0.78); break;
      case "wagon": g = poly([[x, y], [x + w, y], [x + w - 5, y + h - 8], [x + 5, y + h - 8]]) + line(x + 2, y + 5, x + w - 2, y + 5, "thin") + wh(x + w * 0.24) + wh(x + w * 0.76); break;
      case "sled": g = rect(x, y, w, h - 10, "obj", 2) + line(x + 7, y + h - 10, x + 7, y + h) + line(x + w - 7, y + h - 10, x + w - 7, y + h) +
        path(`M${x + w + 6},${y + h - 8} Q${x + w + 6},${y + h} ${x + w - 2},${y + h} L${x - 4},${y + h}`); break;
      case "tray": g = poly([[x, y], [x + w, y], [x + w - 7, y + h], [x + 7, y + h]]) + line(x - 3, y, x + w + 3, y); break;
      case "weight": g = circle(cx, y + 3, 3) + rect(cx - 3, y + 6, 6, 7) + rect(x, y + 12, w, h - 12); break;
      case "bucket": g = handle + poly([[x, y + 8], [x + w, y + 8], [x + w - 6, y + h], [x + 6, y + h]]) + line(x + 1, y + 13, x + w - 1, y + 13, "thin"); break;
      case "basket": g = handle + rect(x, y + 10, w, h - 10, "obj", 2) + line(x + w / 3, y + 10, x + w / 3, y + h, "thin") + line(x + 2 * w / 3, y + 10, x + 2 * w / 3, y + h, "thin"); break;
      case "counter": g = circle(cx, y + 4, 4) + poly([[x + 5, y + 9], [x + w - 5, y + 9], [x + w, y + h], [x, y + h]]); break;
      default: g = rect(x, y, w, h);
    }
    const off = { cart: [0, 8], wagon: [0, 8], sled: [0, 10], robot: [10, 8], weight: [12, 0], bucket: [8, 0], basket: [10, 0], counter: [9, 0], puck: [h * 0.25, 0], stone: [h * 0.3, 0] }[k] || [0, 0];
    const tx = k === "wardrobe" ? x + w / 4 : cx;
    return g + (s ? text(tx, y + off[0] + (h - off[0] - off[1]) / 2, s, { halo: true }) : "");
  }

  // Zemin türleri: plain (taralı), hali, kar, buz — nesnelerin alt kenarı y'dedir.
  function zemin(k, x1, x2, y) {
    if (k === "hali") { let t = ""; for (let x = x1 + 4; x < x2; x += 7) t += line(x, y, x, y - 2.5, "thin"); return rect(x1, y, x2 - x1, 7, "liq2") + line(x1, y, x2, y) + t + ground(x1, x2, y + 7); }
    if (k === "cimen") { let t = ""; for (let x = x1 + 5; x < x2; x += 9) t += line(x, y, x - 2, y - 5, "thin") + line(x, y, x + 2, y - 5, "thin"); return line(x1, y, x2, y) + t + ground(x1, x2, y); }
    if (k === "ray") { let t = ""; for (let x = x1 + 4; x < x2 - 6; x += 16) t += rect(x, y + 2, 8, 4, "obj"); return line(x1, y, x2, y, "ln thick") + t; }
    if (k === "beton") { let t = ""; for (let x = x1 + 6; x < x2; x += 17) t += circle(x, y + 3 + (x % 5), 0.9, "dot"); return rect(x1, y, x2 - x1, 8, "liq3") + line(x1, y, x2, y) + t + ground(x1, x2, y + 8); }
    if (k === "parke") { let t = ""; for (let x = x1 + 20; x < x2; x += 26) t += line(x, y, x, y + 8, "thin"); return rect(x1, y, x2 - x1, 8, "liq2") + line(x1, y, x2, y) + t + ground(x1, x2, y + 8); }
    if (k === "kar") return rect(x1, y, x2 - x1, 9, "liq") + line(x1, y, x2, y, "liq-edge") + ground(x1, x2, y + 9);
    if (k === "buz") return rect(x1, y, x2 - x1, 8, "liq") + line(x1, y, x2, y, "liq-edge") + ground(x1, x2, y + 8);
    return ground(x1, x2, y);
  }
  // Ayakta duran kişi (cx, ayak y, boy); dir: kolun uzandığı yön (+1 sağ, -1 sol). Elin konumu: [cx + dir*0.35h, yb - 0.68h].
  function kisi(cx, yb, h = 46, dir = 1) {
    const r = h * 0.11, sh = yb - h * 0.75, hip = yb - h * 0.45;
    return circle(cx, yb - h + r, r) + line(cx, yb - h + 2 * r, cx, hip) + line(cx, hip, cx - h * 0.14, yb) + line(cx, hip, cx + h * 0.14, yb) +
      line(cx, sh, cx + dir * h * 0.35, yb - h * 0.68) + line(cx, sh + 3, cx - dir * h * 0.12, yb - h * 0.5);
  }

  // ---- Kurgu simgeleri: kalıbın kurgusundaki nesneyi gösteren küçük çizim + etiket şeridi ----
  // simge(ad, cx, cy): cx,cy simge merkezi (yaklaşık 40×26 kutu). withIcon(svg, ad, lang): şeklin altına şerit ekler.
  const ICON_LABEL = {
    sled: ["Kızak", "Sled", "Schlitten"], cart: ["Araba", "Cart", "Wagen"], wagon: ["Vagon", "Wagon", "Waggon"],
    car: ["Otomobil", "Car", "Auto"], ball: ["Top", "Ball", "Ball"], puck: ["Disk", "Puck", "Puck"],
    skate: ["Kaykay", "Skateboard", "Skateboard"], crate: ["Kasa / koli", "Crate / box", "Kiste / Paket"],
    person: ["Kişi", "Person", "Person"], bucket: ["Kova", "Bucket", "Eimer"], plank: ["Tahta / çubuk", "Plank / rod", "Brett / Stab"],
    boat: ["Tekne", "Boat", "Boot"], train: ["Tren", "Train", "Zug"], robot: ["Robot araç", "Robot vehicle", "Roboter"],
    scooter: ["Scooter", "Scooter", "Roller"], stone: ["Curling taşı", "Curling stone", "Curlingstein"], cup: ["Kek kalıpları", "Cake cases", "Förmchen"],
    block: ["Takoz ve mermi", "Block and bullet", "Klotz und Geschoss"], rifle: ["Tüfek", "Rifle", "Gewehr"], clay: ["Kil topu", "Clay ball", "Tonkugel"],
    rock: ["Taş / kaya", "Stone / rock", "Stein / Fels"], lift: ["Asansör", "Lift", "Aufzug"], bike: ["Bisiklet", "Bicycle", "Fahrrad"],
    body: ["Cisim", "Object", "Körper"], track: ["Ray / pist", "Track", "Bahn"], plate: ["Levha", "Plate", "Platte"],
  };
  function simgeBuyuk(ad, cx, cy, k = 1.5) { return `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${simge(ad, cx, cy)}</g>`; }
  function simge(ad, cx, cy) {
    const x = cx - 20, y = cy - 13, W = (cx0, cy0, rr) => circle(cx0, cy0, rr, "obj");
    switch (ad) {
      case "sled": return rect(x + 4, y + 4, 30, 12) + path(`M${x},${y + 24} Q${x - 2},${y + 18} ${x + 4},${y + 18} L${x + 36},${y + 18}`) + line(x + 8, y + 16, x + 8, y + 18) + line(x + 30, y + 16, x + 30, y + 18);
      case "cart": return rect(x + 2, y + 6, 36, 11) + W(x + 10, y + 21, 3.5) + W(x + 30, y + 21, 3.5);
      case "wagon": return rect(x + 2, y + 3, 34, 15) + W(x + 10, y + 22, 3.5) + W(x + 28, y + 22, 3.5) + line(x + 36, y + 14, x + 42, y + 14);
      case "car": return poly([[x, y + 18], [x, y + 12], [x + 8, y + 10], [x + 13, y + 3], [x + 28, y + 3], [x + 33, y + 10], [x + 40, y + 12], [x + 40, y + 18]]) + W(x + 10, y + 20, 4) + W(x + 30, y + 20, 4);
      case "ball": case "clay": return W(cx, cy, 11) + (ad === "ball" ? path(`M${cx - 11},${cy} Q${cx},${cy - 7} ${cx + 11},${cy}`, "thin") : "");
      case "puck": return rect(x + 6, y + 9, 28, 9, "obj", 4) + line(x + 6, y + 13, x + 34, y + 13, "thin");
      case "skate": return rect(x + 2, y + 14, 36, 4, "obj", 2) + W(x + 9, y + 22, 3) + W(x + 31, y + 22, 3) + W(cx, y + 2, 3) + line(cx, y + 5, cx, y + 14);
      case "crate": return rect(x + 6, y + 3, 28, 22) + line(x + 6, y + 3, x + 34, y + 25, "thin") + line(x + 34, y + 3, x + 6, y + 25, "thin");
      case "person": return W(cx, y + 3, 3.5) + line(cx, y + 6, cx, y + 17) + line(cx - 8, y + 11, cx + 8, y + 11) + line(cx, y + 17, cx - 6, y + 26) + line(cx, y + 17, cx + 6, y + 26);
      case "bucket": return poly([[x + 8, y + 5], [x + 32, y + 5], [x + 28, y + 24], [x + 12, y + 24]]) + path(`M${x + 8},${y + 5} Q${cx},${y - 4} ${x + 32},${y + 5}`, "thin");
      case "plank": return rect(x, y + 10, 40, 6) + line(x + 8, y + 16, x + 8, y + 26) + line(x + 32, y + 16, x + 32, y + 26);
      case "boat": return poly([[x, y + 14], [x + 40, y + 14], [x + 33, y + 24], [x + 7, y + 24]]) + line(cx, y + 14, cx, y + 2) + poly([[cx, y + 2], [cx + 12, y + 12], [cx, y + 12]]);
      case "train": return rect(x, y + 6, 26, 14) + rect(x + 26, y + 10, 14, 10) + W(x + 7, y + 23, 3) + W(x + 20, y + 23, 3) + W(x + 33, y + 23, 3) + rect(x + 29, y + 2, 5, 8);
      case "robot": return rect(x + 4, y + 11, 32, 9) + rect(x + 12, y + 3, 14, 8) + W(x + 10, y + 23, 3.5) + W(x + 30, y + 23, 3.5) + line(x + 19, y + 3, x + 19, y);
      case "scooter": return line(x + 4, y + 20, x + 36, y + 20, "thick") + line(x + 32, y + 20, x + 30, y + 2) + line(x + 26, y + 2, x + 34, y + 2) + W(x + 8, y + 23, 3.5) + W(x + 34, y + 23, 3.5);
      case "stone": return rect(x + 6, y + 10, 28, 12, "obj", 6) + line(x + 14, y + 10, x + 14, y + 4) + line(x + 26, y + 10, x + 26, y + 4) + line(x + 14, y + 4, x + 26, y + 4);
      case "cup": return poly([[x + 4, y + 4], [x + 18, y + 4], [x + 15, y + 22], [x + 7, y + 22]]) + poly([[x + 22, y + 4], [x + 36, y + 4], [x + 33, y + 22], [x + 25, y + 22]]);
      case "block": return rect(x + 4, y + 8, 22, 16) + line(x + 15, y + 8, x + 15, y - 2) + line(x - 2, y + 15, x + 4, y + 15, "acc") + dot(x - 3, y + 15, 2);
      case "rifle": return rect(x, y + 8, 30, 5) + poly([[x + 30, y + 8], [x + 40, y + 8], [x + 40, y + 12], [x + 30, y + 13]]) + line(x + 8, y + 13, x + 10, y + 24) + line(x + 8, y + 13, x + 16, y + 13);
      case "rock": return poly([[x + 4, y + 24], [x + 9, y + 10], [x + 18, y + 4], [x + 30, y + 8], [x + 36, y + 24]]);
      case "lift": return rect(x + 8, y, 24, 26) + line(cx, y, cx, y + 26, "thin") + dot(x + 4, y + 6, 2);
      case "bike": return W(x + 8, y + 18, 7) + W(x + 32, y + 18, 7) + path(`M${x + 8},${y + 18} L${x + 18},${y + 6} L${x + 32},${y + 18} M${x + 18},${y + 6} L${x + 26},${y + 6} L${x + 32},${y + 18}`);
      case "track": return line(x, y + 22, x + 40, y + 22, "thick") + line(x + 4, y + 22, x + 4, y + 26) + line(x + 14, y + 22, x + 14, y + 26) + line(x + 24, y + 22, x + 24, y + 26) + line(x + 34, y + 22, x + 34, y + 26);
      case "body": return rect(x + 6, y + 4, 28, 18, "obj", 5);
      case "plate": return rect(x + 4, y + 3, 32, 22) + rect(x + 22, y + 10, 8, 8, "ghost");
      default: return "";
    }
  }
  function withIcon(svg, ad, lang) {
    const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    if (!m || !ICON_LABEL[ad]) return svg;
    const W = +m[1], H = +m[2], S = 36, li = lang === "en" ? 1 : lang === "de" ? 2 : 0;
    const strip = line(10, H + 4, W - 10, H + 4, "thin") + simge(ad, 34, H + 4 + S / 2 + 2) + text(62, H + 4 + S / 2 + 2, ICON_LABEL[ad][li], { a: "start", cls: "mut" });
    return svg.replace(/viewBox="0 0 [\d.]+ [\d.]+"/, `viewBox="0 0 ${W} ${H + S + 6}"`).replace(/height="[\d.]+"/, `height="${H + S + 6}"`).replace(/<\/svg>$/, strip + "</svg>");
  }

  root.QB_FIG = {
    svg, line, dashed, rect, circle, dot, poly, polyline, path, text, arrow,
    simge, withIcon, inlineStyles, dimH, dimV, ground, grid, vessel, resistor, battery, switchOpen, switchClosed, graph, wave, curve, table, car, box, nesne, zemin, kisi, simgeBuyuk, label, esc,
    simgeOf: {
      "fiz-kuvvet-iki-blok": ["crate","","","crate","robot"],
      "fiz-kuvvet-surtunme": ["crate","crate","sled","crate","crate"],
      "fiz-kuvvet-yargi": ["crate","","robot","","plank"],
      "maarif-kuvvet-surtunme-deneyi": ["crate","crate","crate","crate","crate"],
      "fiz11-surtunme-acili-cekme": ["crate","crate","","sled","crate"],
      "fiz11-ip-gerilme-surtunmeli": ["crate","crate","sled","wagon","crate"],
      "yazili-limit-hiz-deney": ["cup","cup","cup","cup","cup"],
      "fiz11-itme-ft-grafik-son-hiz": ["body","cart","sled","robot","puck"],
      "fiz11-momentum-durma-suresi-siralama": ["body","sled","cart","stone","wagon"],
      "yazili-momentum-balistik-sarkac": ["block","block","block","block","block"],
      "fiz12-momentum-pt-grafik-net-kuvvet": ["body","car","person","train","bike"],
      "fiz12-itme-sekme-yapisma-siralama": ["ball","ball","ball","ball","ball"],
      "fiz12-tork-delikli-levha-kutle-merkezi": ["plate","plate","plate","plate","plate"],
      "fiz10-guc-zaman-grafik-hiz": ["car","scooter","boat","robot","train"],
      "fiz10-enerji-kaydirak-yargi": ["body","body","body","body","body"],
      "fiz10-enerji-atis-yere-hiz-siralama": ["ball","body","ball","ball","rock"],
      "fiz-enerji-ray-siralama": ["body","wagon","ball","skate","sled"],
      "maarif-enerji-kaykay": ["skate","skate","skate","skate","skate"],
      "fiz10-is-fx-grafik": ["crate","sled","cart","wagon","cart"],
    },
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
