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

  // v2: şekildeki yazılar, çerçeve hesabından önce tek yerde dile uydurulur.
  // 1) Türkçe alt simge sözcükleri en/de'de çevrilir: v_{kaçış} → v_{esc} / v_{Flucht}. Yalnız o dillerde başka anlamı
  //    olmayan sözcükler buradadır ("top" yok: toplam mı, en. "üst" mü belli değil → kalıpta f.t({ tr, en, de }) yaz).
  // 2) Elle yazılmış ondalık ayırıcı düzelir: tr/de virgül, en nokta. Binlik ayırıcı (12.000), saat (08.00) ve (3,5)
  //    gibi ikililer olduğu gibi kalır.
  // 3) Türkçe birim ve yüzde yazımı en/de'de değişir: 30 dk → 30 min, 5 sa → 5 h, km/sa → km/h, %25 → 25% / 25 %.
  const ALT_SIMGE = {
    maks: ["max", "max"], "k,maks": ["k,max", "k,max"], "en büyük": ["max", "max"], "en küçük": ["min", "min"], ort: ["avg", "m"],
    ilk: ["initial", "Anf"], son: ["final", "End"], "k, son": ["k, final", "k, End"], denge: ["eq", "Gl"], sınır: ["limit", "Grenz"], eşit: ["equal", "gleich"],
    hava: ["air", "Luft"], su: ["water", "Wasser"], sıvı: ["liquid", "Fl"], yağ: ["oil", "Öl"], taş: ["stone", "Stein"], beton: ["concrete", "Beton"],
    demir: ["iron", "Eisen"], çelik: ["steel", "Stahl"], bakır: ["copper", "Kupfer"], mantar: ["cork", "Kork"],
    sol: ["left", "links"], sağ: ["right", "rechts"], yukarı: ["up", "auf"], aşağı: ["down", "ab"], arka: ["rear", "hinten"], tepe: ["top", "oben"], çukur: ["dip", "Mulde"],
    taban: ["base", "Boden"], yer: ["ground", "Boden"], duvar: ["wall", "Wand"], yüzey: ["surface", "Oberfl"], kabuk: ["shell", "Schale"], dolu: ["solid", "voll"],
    ip: ["string", "Faden"], yay: ["spring", "Feder"], "yay, max": ["spring, max", "Feder, max"], zincir: ["chain", "Kette"], tekerlek: ["wheel", "Rad"],
    merk: ["c", "Z"], merkezcil: ["c", "Z"], dik: ["n", "n"], dur: ["stop", "Halt"], dön: ["rot", "rot"], açısal: ["ang", "Dreh"], salınım: ["osc", "Schw"], vuru: ["beat", "Schw"],
    foton: ["photon", "Photon"], iyon: ["ion", "Ion"], iy: ["ion", "Ion"], çekirdek: ["nucleus", "Kern"], ızgara: ["grid", "Gitter"], karşı: ["ret", "Gegen"], "k, anot": ["k, anode", "k, Anode"],
    mavi: ["blue", "blau"], kırmızı: ["red", "rot"], optik: ["opt", "opt"], ış: ["rad", "Str"], çekim: ["grav", "Grav"],
    Dünya: ["Earth", "Erde"], Ay: ["Moon", "Mond"], Güneş: ["Sun", "Sonne"], gezegen: ["planet", "Planet"], uydu: ["sat", "Sat"], yörünge: ["orbit", "Bahn"], daire: ["circle", "Kreis"],
    kaçış: ["esc", "Flucht"], geçiş: ["transfer", "Transfer"], çıkış: ["departure", "Abflug"], varış: ["arrival", "Ankunft"],
  };
  function ondalik(s, dil) {
    const kural = dil === "en" ? /(^|[^\d.,])(0,\d+|\d+,\d{1,2})(?![\d,])/g : /(^|[^\d.,])(0\.\d+|\d+\.\d{1,2})(?![\d.])/g;
    return s.replace(kural, (m, once, sayi, i) => {
      const sonra = s.slice(i + m.length);
      if (/[({[]$/.test(once) && /^[)}\]]/.test(sonra)) return m; // (3,5) ikilisi, {1,2} kümesi
      if (/^\d\d\.[0-5]\d$/.test(sayi) && !sonra.trim()) return m; // saat
      return once + (dil === "en" ? sayi.replace(",", ".") : sayi.replace(".", ","));
    });
  }
  function dileUydur(ic, dil) {
    const i = dil === "en" ? 0 : dil === "de" ? 1 : -1;
    if (i >= 0) ic = ic.replace(/(<tspan dy="4"[^>]*>)([^<]+)(?=<)/g, (m, ac, s) => (Array.isArray(ALT_SIMGE[s]) ? ac + ALT_SIMGE[s][i] : m));
    ic = ic.replace(/>([^<>]*\d[.,]\d[^<>]*)(?=<)/g, (m, s) => ">" + ondalik(s, dil));
    return i < 0 ? ic : ic.replace(/>([^<>]*(?:%|dk|sn|sa)[^<>]*)(?=<)/g, (m, s) => ">" + s
      .replace(/%\s?(\d+(?:[.,]\d+)?|\?)/g, i ? "$1 %" : "$1%")
      .replace(/(^|[\d?(/·] ?)(dk|sn|sa)(?=$|[\s,.;:)/])/g, (n, once, b) => once + { dk: "min", sn: "s", sa: "h" }[b]));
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
    "liq3-stroke": { stroke: "#dcd3f2", "stroke-width": 26, fill: "none" },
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
        if (cls.includes("halo")) {
          // PDF çizicisi paint-order bilmiyor: beyaz kenar yazının üstüne biner. Önce beyaz kopya, üstüne yazının kendisi.
          const alt = node.cloneNode(true);
          alt.setAttribute("fill", "#ffffff"); alt.setAttribute("stroke", "#ffffff"); alt.setAttribute("stroke-width", "4"); alt.setAttribute("stroke-linejoin", "round");
          node.parentNode.insertBefore(alt, node);
        }
        continue;
      }
      for (const c of cls) for (const [k, v] of Object.entries(STYLE[c] || {})) node.setAttribute(k, v);
    }
    return new XMLSerializer().serializeToString(root);
  }

  // Şekil yazı tipinin (Kalam) karakter genişlikleri, em (ölçüldü, yukarı yuvarlandı); listede olmayan karakter 0,55.
  const GEN = new Map();
  for (const [w, cs] of [[0.25, "ijl.,:·′'ᵢ¹î•"], [0.31, "1ıIİ;²³ₓⁿˣₑ"], [0.37, "r!/°\"|ℓ*₀₁₂₃₄₅₆₇₈₉⁴⁵⁶⁷⁸⁹"], [0.42, "ftv″τε^ \u00a0"], [0.47, "7acçeğkoöqsşxyzJ[]-äâⁿγνδ⁺⁻⁰₊"],
    [0.52, "09dgpuüF()×θρ∥ηπβ"], [0.57, "?λα456bhnLPSŞTV≤≥μ≠≈√σ"], [0.6, "238CÇEKRUÜY+−ßφ~Σ±÷□"], [0.65, "ABDGĞOÖQXZ=Δ–"], [0.7, "wHNω…"], [0.79, "MWΩΦ½¼"], [0.9, "m%⊙⊥✕↑↓"], [1, "→—←⇒⇔☉⋮⊕"]]) for (const c of cs) GEN.set(c, w);
  // Metin genişliği (px): alt simgeler (tspan font-size) kendi boyunda, "&lt;" tek karakter sayılır
  function metinGen(ic, sz) {
    let w = 0, px = sz;
    for (const t of ic.replace(/ {2,}/g, " ").match(/<[^>]*>|&\w+;|[\s\S]/gu) || []) {
      if (t.length > 1 && t[0] === "<") { const m = /font-size="(\d+)"/.exec(t); px = m ? +m[1] : sz; }
      else w += (GEN.get(t) ?? 0.55) * px;
    }
    return w;
  }
  // v2: çerçeveden taşan yazı için çerçeve [sol, üst, sağ, alt] genişler; yazı yerinde kalır (içeri itilirse çizginin ya da başka
  // yazının üstüne biniyordu). Döndürülmüş yazılara (transform) dokunulmaz.
  function yaziTasma(str, k) {
    for (const [, xs, ys, o1, an, o2, ic] of str.matchAll(/<text x="(-?[\d.]+)" y="(-?[\d.]+)"([^>]*?)text-anchor="(\w+)"([^>]*)>([\s\S]*?)<\/text>/g)) {
      if (!ic) continue;
      const sz = /class="[^"]*\bmut\b/.test(o1 + o2) ? 12 : 14, wd = metinGen(ic, sz) * (/class="[^"]*\bb\b/.test(o1 + o2) ? 1.03 : 1), x = +xs, y = +ys, hh = sz * 0.42;
      const lo = an === "start" ? x : an === "end" ? x - wd : x - wd / 2;
      k[0] = Math.min(k[0], lo - 3); k[1] = Math.min(k[1], y - hh); k[2] = Math.max(k[2], lo + wd + 3); k[3] = Math.max(k[3], y + hh);
    }
  }
  // v2: çerçevede kesilen çizim (tablo kenarı, ok ucu, küçük nesne) için çerçeve [sol, üst, sağ, alt] genişler.
  // Taştığı yönde çerçeve kadar ya da daha büyük olan (gezegen yayı, boydan boya zemin) bilerek kesilir, sayılmaz.
  function cizimTasma(str, W, H, k) {
    const yigin = [[1, 0, 0, 1, 0, 0]], sayi = (t) => (t.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []).map(Number);
    const carp = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
    const tasi = (x, y) => [1, 0, 0, 1, x, y];
    for (const [, kapa, ad, oz] of str.matchAll(/<(\/?)(g|line|rect|circle|ellipse|polygon|polyline|path)\b([^>]*)>/g)) {
      if (ad === "g") {
        if (kapa) { yigin.pop(); continue; }
        let m = yigin[yigin.length - 1];
        for (const [, tur, ic] of (/transform="([^"]*)"/.exec(oz) || ["", ""])[1].matchAll(/(\w+)\(([^)]*)\)/g)) {
          const n = sayi(ic), c = Math.cos((n[0] * Math.PI) / 180), k = Math.sin((n[0] * Math.PI) / 180);
          if (tur === "translate") m = carp(m, tasi(n[0], n[1] || 0));
          else if (tur === "scale") m = carp(m, [n[0], 0, 0, n[1] ?? n[0], 0, 0]);
          else if (tur === "rotate") m = carp(carp(carp(m, tasi(n[1] || 0, n[2] || 0)), [c, k, -k, c, 0, 0]), tasi(-(n[1] || 0), -(n[2] || 0)));
        }
        yigin.push(m); continue;
      }
      const o = (ad2) => +(new RegExp(` ${ad2}="([^"]*)"`).exec(oz) || [0, 0])[1], m = yigin[yigin.length - 1], P = [], elips = (cx, cy, rx, ry) => { for (let i = 0; i < 16; i++) P.push([cx + rx * Math.cos((i * Math.PI) / 8), cy + ry * Math.sin((i * Math.PI) / 8)]); };
      if (ad === "line") P.push([o("x1"), o("y1")], [o("x2"), o("y2")]);
      else if (ad === "rect") { const x = o("x"), y = o("y"), w = o("width"), h = o("height"); P.push([x, y], [x + w, y], [x, y + h], [x + w, y + h]); }
      else if (ad === "circle") elips(o("cx"), o("cy"), o("r"), o("r"));
      else if (ad === "ellipse") elips(o("cx"), o("cy"), o("rx"), o("ry"));
      else if (ad === "path") yolNoktalari((/ d="([^"]*)"/.exec(oz) || [0, ""])[1], sayi, P);
      else { const n = sayi((/ points="([^"]*)"/.exec(oz) || [0, ""])[1]); for (let i = 0; i + 1 < n.length; i += 2) P.push([n[i], n[i + 1]]); }
      const cls = (/ class="([^"]*)"/.exec(oz) || [0, ""])[1], kal = /liq\d?-stroke/.test(cls) ? 13 : /thick|mirror|screen/.test(cls) ? 1.5 : /^(liq\d?|thead|dot|head|acc-head)$/.test(cls) ? 0 : 1;
      const X = P.map(([x, y]) => m[0] * x + m[2] * y + m[4]), Y = P.map(([x, y]) => m[1] * x + m[3] * y + m[5]);
      const x0 = Math.min(...X) - kal, x1 = Math.max(...X) + kal, y0 = Math.min(...Y) - kal, y1 = Math.max(...Y) + kal;
      if (x1 - x0 < W) { k[0] = Math.min(k[0], x0); k[2] = Math.max(k[2], x1); }
      if (y1 - y0 < H) { k[1] = Math.min(k[1], y0); k[3] = Math.max(k[3], y1); }
    }
  }
  // Yol komutlarının üzerinden geçtiği noktalar (eğriler örneklenir) P'ye eklenir
  function yolNoktalari(d, sayi, P) {
    let x = 0, y = 0, bx = 0, by = 0, kx = 0, ky = 0;
    for (const [, kom, ic] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
      const K = kom.toUpperCase(), bagil = kom !== K, n = sayi(ic), adim = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4, A: 7 }[K];
      if (!adim) { x = bx; y = by; continue; }
      for (let i = 0; i + adim <= n.length; i += adim) {
        const a = n.slice(i, i + adim), X = (j) => a[j] + (bagil ? x : 0), Y = (j) => a[j] + (bagil ? y : 0);
        if (K === "H") x = X(0);
        else if (K === "V") y = Y(0);
        else if (K === "A") {
          const nx = X(5), ny = Y(6), f = (a[2] * Math.PI) / 180, c = Math.cos(f), s = Math.sin(f), ux = (c * (x - nx) + s * (y - ny)) / 2, uy = (-s * (x - nx) + c * (y - ny)) / 2;
          let rx = Math.abs(a[0]), ry = Math.abs(a[1]);
          const L = (ux * ux) / (rx * rx) + (uy * uy) / (ry * ry); if (L > 1) { rx *= Math.sqrt(L); ry *= Math.sqrt(L); }
          const q = (a[3] === a[4] ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * uy * uy - ry * ry * ux * ux) / (rx * rx * uy * uy + ry * ry * ux * ux || 1)));
          const vx = (q * rx * uy) / ry, vy = (-q * ry * ux) / rx, cx = c * vx - s * vy + (x + nx) / 2, cy = s * vx + c * vy + (y + ny) / 2, t1 = Math.atan2((uy - vy) / ry, (ux - vx) / rx);
          let dt = Math.atan2((-uy - vy) / ry, (-ux - vx) / rx) - t1; if (a[4] && dt < 0) dt += 2 * Math.PI; if (!a[4] && dt > 0) dt -= 2 * Math.PI;
          for (let j = 1; j < 16; j++) { const t = t1 + (dt * j) / 16; P.push([cx + c * rx * Math.cos(t) - s * ry * Math.sin(t), cy + s * rx * Math.cos(t) + c * ry * Math.sin(t)]); }
          x = nx; y = ny;
        } else if (K === "M" || K === "L") { x = X(0); y = Y(1); if (K === "M" && !i) { bx = x; by = y; } }
        else {
          const ucx = X(adim - 2), ucy = Y(adim - 1), p1 = K === "Q" || K === "C" ? [X(0), Y(1)] : [2 * x - kx, 2 * y - ky], p2 = K === "C" ? [X(2), Y(3)] : K === "S" ? [X(0), Y(1)] : p1, kup = K === "C" || K === "S";
          for (let j = 1; j < 8; j++) { const t = j / 8, u = 1 - t; P.push(kup ? [u * u * u * x + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * ucx, u * u * u * y + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * ucy] : [u * u * x + 2 * u * t * p1[0] + t * t * ucx, u * u * y + 2 * u * t * p1[1] + t * t * ucy]); }
          x = ucx; y = ucy; kx = p2[0]; ky = p2[1]; P.push([x, y]); continue;
        }
        kx = x; ky = y; P.push([x, y]);
      }
    }
  }
  function svg(w, h, aria) {
    const parts = [], v2 = !!(this && this.dimHalo), dil = this && this.lang;
    return {
      w, h,
      add(...xs) { for (const x of xs) if (x) parts.push(String(x)); return this; },
      toString() {
        const ham = parts.join(""), ic = v2 && dil ? dileUydur(ham, dil) : ham, k = [0, 0, w, h]; // çerçeve: sol, üst, sağ, alt
        if (v2) {
          cizimTasma(ic, w, h, k); yaziTasma(ic, k);
          k[0] = Math.floor(k[0]); k[1] = Math.floor(k[1]); if (k[2] > w) k[2] = Math.ceil(k[2]); if (k[3] > h) k[3] = Math.ceil(k[3]);
        }
        const W = v2 ? r(k[2] - k[0]) : w, H = v2 ? r(k[3] - k[1]) : h;
        return `<svg class="fig" viewBox="${k[0]} ${k[1]} ${W} ${H}" width="${W}" height="${H}" role="img"` +
          (aria ? ` aria-label="${esc(aria)}"` : "") + ` xmlns="http://www.w3.org/2000/svg">${ic}</svg>`;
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
  function dimH(x1, x2, y, s, below, halo) {
    return line(x1, y, x2, y, "thin") + line(x1, y - 5, x1, y + 5, "thin") + line(x2, y - 5, x2, y + 5, "thin") +
      text((x1 + x2) / 2, below ? y + 12 : y - 10, s, (halo !== undefined ? halo : this && this.dimHalo) ? { cls: "mut", halo: true } : { cls: "mut" });
  }
  function dimV(x, y1, y2, s, left, halo) {
    return line(x, y1, x, y2, "thin") + line(x - 5, y1, x + 5, y1, "thin") + line(x - 5, y2, x + 5, y2, "thin") +
      text(left ? x - 8 : x + 8, (y1 + y2) / 2, s, (halo !== undefined ? halo : this && this.dimHalo) ? { cls: "mut", halo: true, a: left ? "end" : "start" } : { cls: "mut", a: left ? "end" : "start" });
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

  // ampul(x, y, yarıçap = 12, d): devre ampulü — "lamp" daire + iki ince çapraz; d çapraz yarı boyu (varsayılan round(0,7·yarıçap)).
  // Etiket çağıran yerde (konumu kalıba göre değişir).
  function ampul(x, y, rad = 12, d) {
    if (d == null) d = Math.round(rad * 0.7);
    return circle(x, y, rad, "lamp") + line(x - d, y - d, x + d, y + d, "thin") + line(x + d, y - d, x - d, y + d, "thin");
  }
  // olcuAleti(x, y, etiket, o): devre ölçü aleti — daire + ortada harf. o: {r (yarıçap, 12), cls (harf sınıfı: "b"), size}
  // ampermetre(x, y, o) / voltmetre(x, y, o): etiket "A" / "V" (o.et ile "A_1" gibi değiştirilebilir)
  function olcuAleti(x, y, s, o = {}) {
    return circle(x, y, o.r || 12) + text(x, y, s, { cls: o.cls, size: o.size, halo: o.halo });
  }
  function ampermetre(x, y, o = {}) { return olcuAleti(x, y, o.et || "A", o); }
  function voltmetre(x, y, o = {}) { return olcuAleti(x, y, o.et || "V", o); }
  // kondansator(x1, x2, y, etiket): yatay telde sığaç; levhalar ortada 10 px aralıklı, 28 px boy; etiket üstte
  function kondansator(x1, x2, y, s) {
    const m = (x1 + x2) / 2;
    return line(x1, y, m - 5, y) + line(m + 5, y, x2, y) + line(m - 5, y - 14, m - 5, y + 14, "ln thick") + line(m + 5, y - 14, m + 5, y + 14, "ln thick") +
      (s ? text(m, y - 24, s) : "");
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
    if (o.xLabel) s += text(X(o.xmax) + (o.xLabelDx ?? 22), Y(0), o.xLabel, this && this.dimHalo ? { a: "start", cls: "eks" } : { a: "start" });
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
      case "shot": g = circle(cx, y + h / 2, Math.min(w, h) / 2) + circle(cx, y + h / 2, Math.min(w, h) / 2 - 4, "thin"); break;
      case "rock": g = poly([[x, y + h], [x + w * 0.1, y + h * 0.35], [x + w * 0.4, y], [x + w * 0.75, y + h * 0.15], [x + w, y + h * 0.6], [x + w * 0.9, y + h]]); break;
      case "shot": g = circle(cx, y + h / 2, Math.min(w, h) / 2) + circle(cx, y + h / 2, Math.min(w, h) / 2 - 4, "thin"); break;
      case "rock": g = poly([[x, y + h], [x + w * 0.1, y + h * 0.35], [x + w * 0.4, y], [x + w * 0.75, y + h * 0.15], [x + w, y + h * 0.6], [x + w * 0.9, y + h]]); break;
      case "skate": g = rect(x + 2, y + h - 7, w - 4, 3, "obj", 1) + circle(x + 6, y + h - 2, 2.2) + circle(x + w - 6, y + h - 2, 2.2) + circle(cx, y + 2, 2.5) + line(cx, y + 5, cx, y + h - 7) + line(cx - 4, y + 9, cx + 4, y + 9); break;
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

  // ---- Nesne simgeleri: şekil içinde küçük/büyütülmüş nesne çizimi (şerit yok) ----
  // simge(ad, cx, cy): cx,cy simge merkezi (yaklaşık 40×26 kutu); simgeBuyuk ölçekler.
  // rot (°, saat yönü +; varsayılan 0 = davranış değişmez): simge merkezi (cx, cy) çevresinde döndürülür (eğik yüzeye oturtmak için)
  function simgeBuyuk(ad, cx, cy, k = 1.5, rot = 0) { return `<g transform="${rot ? `rotate(${rot} ${cx} ${cy}) ` : ""}translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${simge(ad, cx, cy)}</g>`; }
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

  // ---- U borusu (kurgu şekilleri): tabanda A sıvısı sol seviyesi yLA, sağ seviyesi yRA; solda üstte B (yLB'ye kadar), sağda üstte C (yRC'ye kadar).
  // Sıvı sınıfları: "liq-stroke" (su), "liq2-stroke" (yağ/Y), "liq3-stroke" (cıva). Kol eksenleri x1=83, x2=183, boru genişliği 26.
  function uTube(o) {
    const x1 = o.x1 || 83, x2 = o.x2 || 183, yb = o.yb || 170, r = (x2 - x1) / 2, top = o.top || 40;
    let g = path(`M${x1},${o.yLA} L${x1},${yb} A${r},${r} 0 0 0 ${x2},${yb} L${x2},${o.yRA}`, o.A || "liq-stroke");
    if (o.yLB !== undefined) g += path(`M${x1},${o.yLB} L${x1},${o.yLA}`, o.B || "liq2-stroke");
    if (o.yRC !== undefined) g += path(`M${x2},${o.yRA} L${x2},${o.yRC}`, o.C || "liq2-stroke");
    const w = 13;
    g += path(`M${x1 - w},${top} L${x1 - w},${yb} A${r + w},${r + w} 0 0 0 ${x2 + w},${yb} L${x2 + w},${top}`) + path(`M${x1 + w},${top} L${x1 + w},${yb} A${r - w},${r - w} 0 0 0 ${x2 - w},${yb} L${x2 - w},${top}`);
    return g;
  }


  // İnce mercek şekli: o = {f (işaretli), u, ho, nesne, goruntu, perde, dim: {u,v}, u2 (ikinci konum, yalnız cisim+görüntü), unit}
  //   o.bos: yalnız cisim + mercek (+ odaklar); o.fYok (bos ile): odak noktaları çizilmez (odak uzaklığı sorulan kurgu)
  function mercekSekli(o) {
    const f = this;
    const s = f.svg(340, 250), Ay = 118, F = o.f, u = o.u, v = 1 / (1 / F - 1 / u), real = v > 0, conv = F > 0;
    const u2 = o.u2 || 0, v2 = u2 ? 1 / (1 / F - 1 / u2) : 0;
    const left = Math.max(u, u2, real ? 0 : -v, Math.abs(F)), right = Math.max(real ? v : 0, u2 ? v2 : 0, Math.abs(F));
    const k = Math.min(14, 292 / (left + right + 0.001)), Vx = 24 + left * k, H = 62;
    // v2: en küçük okun da gövdesi görünür (≥ 13 px), görüntü ve etiketi ölçü çizgilerine inmez; boy oranı korunur
    const yeni = !!f.dimHalo, buyut = [1, Math.abs(v / u)].concat(u2 ? Math.abs(v2 / u2) : []), enB = Math.max(...buyut), uc = (L) => (yeni ? Math.max(2.5, Math.min(6, Math.abs(L) * 0.42)) : 6);
    const ho = !yeni ? Math.min(o.ho || 18, 56 / Math.max(1, Math.abs(v / u), u2 ? Math.abs(v2 / u2) : 0))
      : o.bos ? o.ho || 18 : Math.min(46, (!real ? 80 : o.perde ? 56 : 44) / enB, Math.max(o.ho || 18, 13 / Math.min(...buyut)));
    const xo = Vx - u * k, xi = Vx + v * k, m = -v / u, yi = Ay - m * ho, tip = [xo, Ay - ho], P1 = [Vx, Ay - ho];
    s.add(f.line(8, Ay, 332, Ay, "thin"), f.line(Vx, Ay - H, Vx, Ay + H, "ln thick"));
    const d = conv ? 1 : -1;
    for (const sy of [-1, 1]) s.add(f.polyline([[Vx - 6, Ay + sy * (H - d * 8)], [Vx, Ay + sy * H], [Vx + 6, Ay + sy * (H - d * 8)]]));
    const ext = (A, B, L) => { const dx = A[0] - B[0], dy = A[1] - B[1], n = Math.hypot(dx, dy); return [A[0] + dx / n * L, A[1] + dy / n * L]; };
    s.add(f.arrow(xo, Ay, xo, Ay - ho, "ln", uc(ho)), f.text(Math.min(Math.max(xo, 56), 290), Ay + 30, o.nesne, { size: 11, cls: "mut", halo: true }));
    if (o.bos) {
      if (o.fEt) s.add(f.text(12, 16, o.fEt, { a: "start", cls: "mut" }));
      if (!o.fYok) for (const sx of [-1, 1]) s.add(f.circle(Vx + sx * Math.abs(F) * k, Ay, 2.5, "dot"), f.text(Vx + sx * Math.abs(F) * k, Ay + 14, sx < 0 ? "F" : "F′", { cls: "b", halo: true }));
      s.add(f.dimH(xo, Vx, 186, o.du || ("d₀ = " + u + " cm"), true));
      return s;
    }
    s.add(f.line(tip[0], tip[1], P1[0], P1[1], "dash"), f.line(tip[0], tip[1], Vx, Ay, "dash"));
    if (real) {
      s.add(f.line(P1[0], P1[1], xi, yi, "dash"), f.line(Vx, Ay, xi, yi, "dash"), f.arrow(xi, Ay, xi, yi, "acc", uc(yi - Ay)));
      if (o.perde) s.add(f.line(xi, Ay - 70, xi, Ay + 70, "screen"), f.text(xi, Ay - 80, o.perdeEt || f.t({ tr: "perde", en: "screen", de: "Schirm" }), { size: 11, cls: "mut", halo: true }));
      else s.add(f.text(Math.min(Math.max(xi, 56), 290), yi + (yi > Ay ? 12 : -12), o.goruntu, { size: 11, cls: "mut", halo: true }));
    } else {
      const I = [xi, yi], e1 = ext(P1, I, 60), e2 = ext([Vx, Ay], tip, 60);
      s.add(f.line(P1[0], P1[1], e1[0], e1[1], "dash"), f.line(Vx, Ay, e2[0], e2[1], "dash"), f.line(P1[0], P1[1], xi, yi, "ghost"), f.line(Vx, Ay, xi, yi, "ghost"), f.arrow(xi, Ay, xi, yi, "ghost", uc(yi - Ay)),
        f.text(Math.min(Math.max(xi, 56), 290), yi + (yi < Ay ? -12 : 12), o.goruntu, { size: 11, cls: "mut", halo: true }));
    }
    if (u2) {
      const xo2 = Vx - u2 * k, xi2 = Vx + v2 * k, yi2 = Ay + (v2 / u2) * ho;
      s.add(f.arrow(xo2, Ay, xo2, Ay - ho, "ghost", uc(ho)), f.arrow(xi2, Ay, xi2, yi2, "ghost", uc(yi2 - Ay)), f.text(Math.min(Math.max(xo2, 40), 290), Ay + 46, o.nesne2, { size: 11, cls: "mut", halo: true }));
    }
    const fa = Math.abs(F) * k;
    const fy = (x) => (yeni && real && [xi].concat(u2 ? Vx + v2 * k : []).some((q) => Math.abs(q - x) < 14) ? Ay - 12 : Ay + 14); // v2: F′ yazısı gerçek görüntü okunu örtmez
    if (!o.noF) for (const sx of [-1, 1]) { s.add(f.circle(Vx + sx * fa, Ay, 2.5, "dot"), f.text(Vx + sx * fa, fy(Vx + sx * fa), sx < 0 ? "F" : "F′", { cls: "b", halo: true })); }
    s.add(f.dimH(xo, Vx, 186, o.du || ("d₀ = " + u + " cm"), true));
    if (o.dv) s.add(f.dimH(Math.min(Vx, xi), Math.max(Vx, xi), 208, o.dv, true));
    if (o.dL) s.add(f.dimH(Math.min(xo, xi), Math.max(xo, xi), 230, o.dL, true));
    return s;
  }


  // Küresel ayna şekli (asal eksen yatay, ışık soldan gelir). mod "ray": cisim+görüntü; "torch": ampul + yansıyan demet; "scope": uzak cisim, odak düzlemi.
  function kureselAynaSekli(o) {
    const f = this;
    const s = f.svg(340, 250), Ay = 120, mod = o.mod || "ray", convex = !!o.convex, F = o.f;
    let k, Vx, v = null;
    if (mod === "ray") {
      v = 1 / (1 / (convex ? -F : F) - 1 / o.u);
      const left = Math.max(o.u, convex ? 0 : F * 1.1, v > 0 ? v : 0), right = convex ? Math.max(F, -v) : (v < 0 ? -v : 0);
      k = Math.min(14, 235 / (left + right * 1.05 + 1)); Vx = 20 + (left + 1) * k + (right ? 0 : 20);
      if (Vx > 285) Vx = 285;
    } else if (mod === "torch") { v = o.v; k = 240 / Math.max(o.v, F + o.x, 2 * F) ; Vx = 290; } else { k = 0; Vx = 290; }
    const Rr = mod === "scope" ? 300 : Math.max(60, 2 * F * (mod === "ray" ? k : (k || 1))), Hh = Math.min(72, Rr * 0.7), sag = Rr - Math.sqrt(Rr * Rr - Hh * Hh);
    const sg = (y) => Rr - Math.sqrt(Rr * Rr - y * y);
    const mx = (y) => (convex ? Vx + sg(y) : Vx - sg(y));
    const arc = convex ? `M${Vx + sag},${Ay - Hh} A${Rr},${Rr} 0 0 0 ${Vx + sag},${Ay + Hh}` : `M${Vx - sag},${Ay - Hh} A${Rr},${Rr} 0 0 1 ${Vx - sag},${Ay + Hh}`;
    s.add(f.line(8, Ay, 332, Ay, "thin"), f.path(arc, "ln thick"));
    for (let y = -Hh + 6; y <= Hh - 4; y += 12) { const x = mx(y), d = convex && !f.dimHalo ? -1 : 1; s.add(f.line(x + d * 0.6, Ay + y, x + d * 7, Ay + y + 6, "thin")); }
    if (mod === "ray") {
      // v2: iki okun da gövdesi görünür (≥ 13 px), görüntü çerçevede kalır; boy oranı korunur
      const yeni = !!f.dimHalo, M = Math.abs(v / o.u), uc = (L) => (yeni ? Math.max(2.5, Math.min(6, Math.abs(L) * 0.42)) : 6);
      const ho = !yeni || o.bos ? o.ho || 16 : Math.min(46, (v > 0 ? 50 : 84) / Math.max(1, M), Math.max(o.ho || 16, 13 / Math.min(1, M)));
      const xo = Vx - o.u * k, m = -v / o.u, xi = Vx - v * k, yi = Ay - m * ho;
      const tip = [xo, Ay - ho], P1 = [mx(ho), Ay - ho], real = v > 0;
      s.add(f.arrow(xo, Ay, xo, Ay - ho, "ln", uc(ho)), f.text(Math.max(xo, 70), (real && !o.perde && yi > Ay && Math.abs(xi - Math.max(xo, 70)) < 70) ? Ay - ho - 10 : Ay + 32, o.nesneEt || f.t({ tr: "cisim", en: "object", de: "Gegenstand" }), { size: 11, cls: "mut", halo: true }));
      if (o.bos) {
        if (o.fEt) s.add(f.text(12, 16, o.fEt, { a: "start", cls: "mut" }));
        const xf = convex ? Vx + F * k : Vx - F * k;
        s.add(f.circle(xf, Ay, 2.5, "dot"), f.text(xf, Ay + 14, "F", { cls: "b", halo: true }), f.dimH(xo, Vx, 168, o.uEt || ("u = " + o.uV + (o.unit || " cm")), true));
        return s;
      }
      s.add(f.line(tip[0], tip[1], P1[0], P1[1], "dash"));
      const ext = (A, B, L) => { const dx = A[0] - B[0], dy = A[1] - B[1], n = Math.hypot(dx, dy); return [A[0] + dx / n * L, A[1] + dy / n * L]; };
      if (real) {
        s.add(f.line(P1[0], P1[1], xi, yi, "dash"), f.line(tip[0], tip[1], Vx, Ay, "dash"), f.line(Vx, Ay, xi, yi, "dash"));
        s.add(f.arrow(xi, Ay, xi, yi, "acc", uc(yi - Ay)));
        if (!o.perde) s.add(f.text(xi, yi + (yi > Ay ? 12 : -12), f.t({ tr: "görüntü", en: "image", de: "Bild" }), { size: 11, cls: "mut", halo: true }));
        if (o.perde) s.add(f.line(xi, Ay - 70, xi, Ay + 70, "screen"), f.text(xi, Ay - 80, f.t({ tr: "perde", en: "screen", de: "Schirm" }), { size: 11, cls: "mut", halo: true }));
      } else {
        const I = [xi, yi], e1 = ext(P1, I, 70), e2 = ext([Vx, Ay], I, 70);
        s.add(f.line(P1[0], P1[1], e1[0], e1[1], "dash"), f.line(tip[0], tip[1], Vx, Ay, "dash"), f.line(Vx, Ay, e2[0], e2[1], "dash"), f.line(P1[0], P1[1], xi, yi, "ghost"), f.line(Vx, Ay, xi, yi, "ghost"));
        s.add(f.arrow(xi, Ay, xi, yi, "ghost", uc(yi - Ay)), f.text(xi + 8, yi + (yi < Ay ? -8 : 10), f.t({ tr: "sanal görüntü", en: "virtual image", de: "virtuelles Bild" }), { a: xi > 230 ? "end" : "start", size: 11, cls: "mut", halo: true }));
      }
      const xf = convex ? Vx + F * k : Vx - F * k;
      const fy = v > 0 ? Ay - 12 : Ay + 14, ye = (x) => (yeni && v > 0 && Math.abs(x - xo) < 11 ? xo - 12 : x); // v2: F, C yazısı cisim okunu örtmez
      s.add(f.circle(xf, Ay, 2.5, "dot"), f.text(ye(xf), fy, "F", { cls: "b", halo: true }));
      if (!convex) { const xc = Vx - 2 * F * k; if (xc > 10) s.add(f.circle(xc, Ay, 2.5, "dot"), f.text(ye(xc), fy, "C", { cls: "b", halo: true })); }
      const yu = yeni ? Math.max(168, yi + 28) : 168; // v2: ölçü çizgileri görüntünün altında kalır
      s.add(f.dimH(xo, Vx, yu, o.uEt || ("u = " + o.uV + (o.unit || " cm")), true));
      if (!o.vEt) s.add(f.dimH(Math.min(xi, Vx), Math.max(xi, Vx), yeni ? yu + 30 : 200, "v = ?", true)); else s.add(f.text(xi + 8, yi + 22, o.vEt, { a: "start", cls: "b", halo: true }));
    } else if (mod === "torch") {
      const xb = Vx - (F + o.x) * k, xv = Vx - v * k, xf = Vx - F * k;
      s.add(f.circle(xb, Ay, 6, "lamp"), f.text(xb, Ay - 16, f.t({ tr: "ampul", en: "bulb", de: "Lampe" }), { size: 11, cls: "mut", halo: true }), f.circle(xf, Ay, 2.5, "dot"), f.text(xf, Ay + 14, "F", { cls: "b", halo: true }));
      for (const y of [-40, -22, 22, 40]) { const P = [mx(y), Ay + y]; s.add(f.line(xb + 6, Ay, P[0], P[1], "dash"), f.line(P[0], P[1], xv, Ay, "dash")); }
      s.add(f.dot(xv, Ay, 3), f.text(Math.max(xv - 6, 6), Ay + 14, f.t({ tr: "toplanma noktası", en: "meeting point", de: "Treffpunkt" }), { a: "start", size: 11, cls: "b", halo: true }));
      s.add(f.dimH(xf, xb, 168, "x = " + o.xV + " cm", true), f.dimH(xv, Vx, 200, "v = ?", true), f.dimH(xf, Vx, 232, "f = " + F + " cm", true));
    } else {
      const xF = Vx - 180, th = 0.16;
      for (const sg2 of [1, -1]) for (const y of [-50, 50]) {
        const P = [mx(y), Ay + y], dy = sg2 * th, y0 = P[1] - (P[0] - 14) * dy;
        s.add(f.line(14, y0, P[0], P[1], "dash"), f.line(P[0], P[1], xF, Ay + sg2 * 180 * th, "dash"));
      }
      s.add(f.circle(18, 28, 11, "obj"), f.text(40, 22, f.t({ tr: "Ay", en: "Moon", de: "Mond" }), { a: "start", size: 11, cls: "mut", halo: true }), f.line(xF, Ay - 36, xF, Ay + 36, "dash"), f.rect(xF - 2, Ay - 29, 4, 58, "acc"),
        f.text(xF - 4, Ay - 50, f.t({ tr: "odak düzlemi", en: "focal plane", de: "Brennebene" }), { size: 11, cls: "mut", halo: true }), f.dimH(xF, Vx, 200, "f = " + o.fV + " cm", true));
      s.add(f.text(xF - 4, Ay + 50, f.t({ tr: "görüntü: d = ?", en: "image: d = ?", de: "Bild: d = ?" }), { size: 11, cls: "b", halo: true }));
    }
    return s;
  }


  // Hidrolik düzenek şekli (sol dar silindir + sağ geniş silindir): mod "kriko" | "pres" | "fren" | "yuk" | "koltuk"
  function hidrolikSekli(o) {
    const f = this;
    const s = f.svg(340, 210), base = 170;
    s.add(f.rect(40, 80, 30, base - 80, "liq"), f.rect(160, 90, 120, base - 90, "liq"), f.rect(40, base - 25, 240, 25, "liq"));
    s.add(f.polyline([[40, 40], [40, base], [280, base], [280, 60]]), f.polyline([[70, 40], [70, base - 25], [160, base - 25], [160, 60]]));
    s.add(f.rect(38, 72, 34, 8, "obj"), f.rect(158, 82, 124, 8, "obj"), f.text(55, base + 14, o.a1, { size: 11, cls: "mut" }), f.text(220, base + 14, o.a2, { size: 11, cls: "mut" }));
    if (o.mod === "pres") {
      s.add(f.rect(176, 40, 92, 42, "obj", 3), f.text(222, 61, f.t({ tr: "balya", en: "bale", de: "Ballen" }), { halo: true }), f.rect(150, 22, 140, 10, "obj"), f.line(160, 32, 160, 60, "ln thick"), f.line(280, 32, 280, 60, "ln thick"), f.arrow(55, 22, 55, 66, "acc"), f.text(68, 26, o.f1, { a: "start", halo: true }), f.text(222, 14, "F₂ = ?", { cls: "b", halo: true }));
    } else if (o.mod === "yuk") {
      s.add(f.rect(176, 40, 92, 40, "obj", 4), f.text(222, 60, "G", { halo: true }), f.arrow(55, 22, 55, 66, "acc"), f.text(68, 26, o.f1, { a: "start", halo: true }), f.dimV(24, 80, 100, "", true), f.dimHalo ? f.text(34, 116, o.d1, { a: "end", size: 10, halo: true }) : f.text(2, 116, o.d1, { a: "start", size: 10, halo: true }), f.dimV(296, 58, 90, "x = ?", false), f.text(222, 124, f.t({ tr: "sıvı", en: "liquid", de: "Flüssigkeit" }), { size: 11, cls: "mut", halo: true }));
    } else if (o.mod === "fren") {
      s.add(f.line(14, 14, 55, 66, "ln thick"), f.dot(14, 14, 3), f.arrow(2, 56, 20, 36, "acc", 6), f.text(80, 24, o.f1, { a: "start", size: 11, halo: true }), f.circle(222, 52, 26, "obj"), f.circle(222, 52, 10, "ghost"), f.text(222, 124, f.t({ tr: "fren balatası → diski sıkar", en: "brake pad presses the disc", de: "Bremsbelag presst die Scheibe" }), { size: 10, cls: "mut", halo: true }), f.text(222, 14, "F₂ = ?", { cls: "b", halo: true }));
    } else if (o.mod === "koltuk") {
      s.add(f.rect(176, 52, 92, 26, "obj", 6), f.rect(200, 30, 44, 22, "obj", 4), f.line(222, 78, 222, 82, "ln"), f.text(222, 66, "G", { halo: true }), f.text(222, 120, "P = ?", { cls: "b", halo: true }), f.text(222, 20, f.t({ tr: "koltuk + kişi", en: "chair + person", de: "Stuhl + Person" }), { size: 10, cls: "mut", halo: true }));
    } else {
      s.add(f.rect(176, 40, 92, 36, "obj", 4), f.text(222, 58, "G", { halo: true }), f.arrow(55, 20, 55, 66, "acc"), f.text(68, 22, "F₁ = ?", { a: "start", cls: "b", halo: true }));
    }
    return s;
  }

  // ---- Kütle çekim sahne parçaları (hepsi halo'lu etiket) ----
  // gezegen(cx, cy, R, ad, {yildiz, ic}): yarıçapı R daire; ad (kütle etiketi) daire içinde (ic) ya da altında. yildiz: ışın çizgileri.
  function gezegen(cx, cy, R, ad, o = {}) {
    let g = "";
    if (o.yildiz) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g += line(cx + (R + 3) * Math.cos(a), cy + (R + 3) * Math.sin(a), cx + (R + 9) * Math.cos(a), cy + (R + 9) * Math.sin(a), "thin"); }
    g += circle(cx, cy, R, "obj");
    if (ad) g += o.ic === false ? text(cx, cy + R + (o.yildiz ? 18 : 12), ad, { halo: true, cls: "b" }) : text(cx, cy, ad, { halo: true, cls: "b" });
    return g;
  }
  // uydu(x, y, ad, {ac, yon}): gövde + iki güneş paneli; ad gövdenin üstünde (yon: -1 üst, 1 alt)
  function uydu(x, y, ad, o = {}) {
    const a = o.ac || 0;
    let g = `<g transform="rotate(${a} ${r(x)} ${r(y)})">` + rect(x - 4, y - 4, 8, 8, "obj", 1) + rect(x - 14, y - 2, 8, 4, "obj") + rect(x + 6, y - 2, 8, 4, "obj") + "</g>";
    if (ad) g += text(x, y + (o.yon === 1 ? 15 : -15), ad, { halo: true, cls: "b" });
    return g;
  }
  // yorunge(cx, cy, a, b): merkezli dairesel/eliptik yörünge (kesikli); b verilmezse daire
  function yorunge(cx, cy, a, b) {
    b = b === undefined ? a : b;
    return path(`M${r(cx - a)},${r(cy)} A${r(a)},${r(b)} 0 1 0 ${r(cx + a)},${r(cy)} A${r(a)},${r(b)} 0 1 0 ${r(cx - a)},${r(cy)}`, "dash");
  }
  // yorungeOdak(fx, fy, a, e): odağı (fx, fy) olan, Güneş'e en yakın nokta sağda olan elips. Dönüş {svg, cx, cy, b, nokta(E)}
  function yorungeOdak(fx, fy, a, e) {
    const b = a * Math.sqrt(1 - e * e), cx = fx - a * e;
    return { svg: yorunge(cx, fy, a, b), cx, cy: fy, b, nokta: (E) => [cx + a * Math.cos(E), fy - b * Math.sin(E)] };
  }
  // uzaklik(x1, y1, x2, y2, ad, off): iki cisim arası ölçü çizgisi (doğrudan paralel, off px kaydırılmış), ad ortada
  function uzaklik(x1, y1, x2, y2, ad, off = 0) {
    const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
    const ax = x1 + nx * off, ay = y1 + ny * off, bx = x2 + nx * off, by = y2 + ny * off;
    let g = line(ax, ay, bx, by, "thin") + line(ax - nx * 5, ay - ny * 5, ax + nx * 5, ay + ny * 5, "thin") + line(bx - nx * 5, by - ny * 5, bx + nx * 5, by + ny * 5, "thin");
    if (off) g += line(x1, y1, ax, ay, "dash") + line(x2, y2, bx, by, "dash");
    return g + (ad ? text((ax + bx) / 2 + nx * 11, (ay + by) / 2 + ny * 11, ad, { cls: "mut", halo: true }) : "");
  }
  // yuzeyYukseklik(cx, cy, R, h, aci, ad): merkez (cx,cy), yarıçap R; aci (derece, 0 = sağ, saat yönünün tersi) doğrultusunda
  // yüzeyden R+h'ye ölçü çizgisi (h piksel). Yüzey işaret noktası + yükseklik etiketi. Dönüş: {svg, ux, uy} (üst uç)
  function yuzeyYukseklik(cx, cy, R, h, aci, ad) {
    const a = -aci * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
    const sx = cx + R * c, sy = cy + R * sn, ux = cx + (R + h) * c, uy = cy + (R + h) * sn;
    const nx = -sn, ny = c;
    let g = line(sx, sy, ux, uy, "thin") + line(sx - nx * 4, sy - ny * 4, sx + nx * 4, sy + ny * 4, "thin") + line(ux - nx * 4, uy - ny * 4, ux + nx * 4, uy + ny * 4, "thin");
    if (ad) g += text((sx + ux) / 2 + nx * 12, (sy + uy) / 2 + ny * 12, ad, { cls: "mut", halo: true });
    return { svg: g, sx, sy, ux, uy };
  }
  // kuvvetCifti(x1, y1, x2, y2, uz, ad1, ad2): iki cisim merkezinden birbirine doğru F ve −F okları (uz piksel)
  function kuvvetCifti(x1, y1, x2, y2, uz, ad1 = "F", ad2 = "−F") {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
    return arrow(x1, y1, x1 + ux * uz, y1 + uy * uz, "acc", 8) + arrow(x2, y2, x2 - ux * uz, y2 - uy * uz, "acc", 8) +
      text(x1 + ux * uz * 0.5 + nx * 11, y1 + uy * uz * 0.5 + ny * 11, ad1, { cls: "b", halo: true }) +
      text(x2 - ux * uz * 0.5 + nx * 11, y2 - uy * uz * 0.5 + ny * 11, ad2, { cls: "b", halo: true });
  }

  // ---- Basit harmonik hareket sahne parçaları (hepsi halo'lu etiket; piksel ölçeği kurguya göre ölçekli verilir) ----
  // yayCiz(x1, y1, x2, y2, n, a): (x1,y1)→(x2,y2) arası zikzak yay (uçlarda düz tel); n halka, a genlik px. Doğrultu serbest.
  function yayCiz(x1, y1, x2, y2, n = 9, a = 7) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, e = Math.min(9, L * 0.15), body = L - 2 * e;
    const p = [[x1, y1], [x1 + ux * e, y1 + uy * e]];
    for (let i = 0; i < n; i++) { const t = e + (body * (i + 0.5)) / n, s = i % 2 ? -a : a; p.push([x1 + ux * t + nx * s, y1 + uy * t + ny * s]); }
    p.push([x2 - ux * e, y2 - uy * e], [x2, y2]);
    return polyline(p, "ln");
  }
  // duvar(x, y1, y2, yon): düşey duvar çizgisi + tarama (yon −1: tarama solda, 1: sağda)
  function duvar(x, y1, y2, yon = -1) {
    let s = line(x, y1, x, y2);
    for (let y = y1 + 3; y <= y2 - 7; y += 9) s += line(x, y, x + yon * 7, y + 7, "thin");
    return s;
  }
  // tavan(x1, x2, y): yatay tavan çizgisi + yukarı doğru tarama
  function tavan(x1, x2, y) {
    let s = line(x1, y, x2, y);
    for (let x = x1 + 4; x <= x2; x += 10) s += line(x, y, x - 7, y - 7, "thin");
    return s;
  }
  // olcekIzgara(x1, x2, yAlt, px, o): yatay kesikli ölçek çizgileri + solda değerler (ör. kap yanında 10–40 cm).
  //   o: {min = 10, max = 40, adim = 10, birim = "cm", birimY (birim yazısının y'si; yoksa en üst çizginin 14 px üstü),
  //       sag (değerler solda değil sağda: x2 + 4, sola hizalı)}
  function olcekIzgara(x1, x2, yb, px, o = {}) {
    const fmt = this && this.n ? this.n : String;
    const tx = o.sag ? x2 + 4 : x1 - 4, ta = o.sag ? "start" : "end";
    let g = "";
    for (let h = o.min || 10; h <= (o.max || 40); h += o.adim || 10) g += dashed(x1, yb - h * px, x2, yb - h * px) + text(tx, yb - h * px, fmt(h), { cls: "mut", a: ta });
    return g + text(tx, o.birimY != null ? o.birimY : yb - (o.max || 40) * px - 14, o.birim || "cm", { cls: "mut", a: ta });
  }
  // askiIpi(x, yAski, yUc, yarıGenişlik = 25): üstte kalın askı çubuğu + ondan sarkan düşey ip (ip ucu yUc'de)
  function askiIpi(x, y0, y1, w = 25) { return line(x, y0, x, y1) + line(x - w, y0, x + w, y0, "ln thick"); }
  // makara(x, y, yarıçap, mil = 2.5): makara/kasnak/tambur — daire + mil noktası (ip teğetleri çağıran yerde)
  function makara(x, y, rad, mil = 2.5) { return circle(x, y, rad) + dot(x, y, mil); }
  // yatayYay(o): duvara bağlı yay + yatay zeminde kütle.
  // o: {xW duvar x, yZ zemin y, xc kütle merkezi x, bw, bh, tur (f.nesne türü), ad (kütle etiketi), zemin (f.zemin türü), xEnd zemin sağ ucu,
  //     xO denge noktası x (kesikli çizgi + adO), A genlik px (±A hayalet kütleler + adA ölçü çizgisi), iki: A'yı iki yana da göster}
  function yatayYay(o) {
    const bw = o.bw || 44, bh = o.bh || 30, yZ = o.yZ, x0 = o.xc - bw / 2, ym = yZ - bh / 2;
    let g = zemin(o.zemin || "plain", o.xW, o.xEnd, yZ) + duvar(o.xW, yZ - bh - 16, yZ, -1);
    if (o.xO !== undefined) {
      g += line(o.xO, yZ, o.xO, yZ - bh - 22, "dash");
      if (o.adO) g += text(o.xO, yZ + (o.zemin === "kar" || o.zemin === "buz" || o.zemin === "hali" || o.zemin === "beton" || o.zemin === "parke" ? 26 : 20), o.adO, { cls: "b", halo: true });
    }
    if (o.A) {
      for (const sg of o.iki ? [-1, 1] : [1]) g += rect(o.xO + sg * o.A - bw / 2, yZ - bh, bw, bh, "ghost", 2);
      g += dimH(o.xO, o.xO + o.A, yZ - bh - 14, o.adA || "A", false);
      if (o.iki) g += dimH(o.xO - o.A, o.xO, yZ - bh - 14, o.adA || "A", false);
    }
    g += yayCiz(o.xW, ym, x0, ym, o.n || 9, Math.min(8, bh * 0.24));
    return g + nesne(o.tur || "crate", x0, yZ - bh, bw, bh, o.ad);
  }
  // duseyYay(o): tavandan sarkan yay + asılı kütle.
  // o: {cx, yT tavan y, yc kütle merkezi y (çizilen konum), bw, bh, tur (asılı: weight, bucket, basket, counter), ad, yO denge merkezi y (kesikli çizgi + adO),
  //     A genlik px (±A hayalet + adA ölçü çizgisi sağda), xT tavan yarı genişliği}
  function duseyYay(o) {
    const bw = o.bw || 34, bh = o.bh || 30, yb = o.yc - bh / 2, xT = o.xT || 40;
    let g = tavan(o.cx - xT, o.cx + xT, o.yT) + yayCiz(o.cx, o.yT, o.cx, yb, o.n || 10, 7) + nesne(o.tur || "weight", o.cx - bw / 2, yb, bw, bh, o.ad);
    if (o.yO !== undefined) {
      g += line(o.cx - bw / 2 - 26, o.yO, o.cx + bw / 2 + 26, o.yO, "dash");
      if (o.adO) g += text(o.cx - bw / 2 - 32, o.yO, o.adO, { cls: "b", halo: true, a: "end" });
    }
    if (o.A) {
      for (const sg of [-1, 1]) g += rect(o.cx - bw / 2, o.yO + sg * o.A - bh / 2, bw, bh, "ghost", 2);
      g += dimV(o.cx + bw / 2 + 26, o.yO, o.yO + o.A, o.adA || "A", false);
    }
    return g;
  }
  // sarkac(o): tavandaki noktadan sarkan ip + cisim. o: {px, py (askı noktası), L (ip px), aci (derece, düşeyle), r (cisim yarıçapı), ad (cisim etiketi),
  //   adL (boy etiketi), adAci (açı etiketi), iki (öbür uç hayaleti), tavanW (tavan yarı genişliği)}
  function sarkac(o) {
    const a = ((o.aci || 0) * Math.PI) / 180, r0 = o.r || 9, bx = o.px + o.L * Math.sin(a), by = o.py + o.L * Math.cos(a), W = o.tavanW || 36;
    let g = tavan(o.px - W, o.px + W, o.py) + line(o.px, o.py, o.px, o.py + o.L + r0 + 8, "dash");
    if (o.iki && o.aci) g += circle(o.px - o.L * Math.sin(a), by, r0, "ghost") + line(o.px, o.py, o.px - o.L * Math.sin(a), by, "dash");
    g += line(o.px, o.py, bx, by) + circle(bx, by, r0, "obj") + dot(o.px, o.py, 2.5);
    if (o.ad) g += text(bx, by, o.ad, { halo: true, cls: "b" });
    if (o.aci && o.adAci) {
      const R = Math.min(o.L * 0.42, 34), mid = a / 2;
      g += path(`M${r(o.px)},${r(o.py + R)} A${r(R)},${r(R)} 0 0 ${a > 0 ? 0 : 1} ${r(o.px + R * Math.sin(a))},${r(o.py + R * Math.cos(a))}`, "thin") +
        text(o.px + (R + 10) * Math.sin(mid) * 1.0, o.py + (R + 10) * Math.cos(mid), o.adAci, { cls: "mut", halo: true });
    }
    if (o.adL) g += uzaklik(o.px, o.py, bx, by, o.adL, a >= 0 ? -16 : 16);
    return g;
  }
  // salincak(o): çubuklu tavan çerçevesinden iki halatla sarkan oturaklı salıncak (yandan görünüş). o: {cx, yT (tavan y), L (halat px), w (oturak genişliği, 36),
  //   aci (derece, düşeyle; verilirse salıncak o kadar döner, düşey kesikli çizgi kalır), ad (oturak etiketi), tavanW (tavan yarı genişliği)}
  function salincak(o) {
    const w = o.w || 36, W = o.tavanW || 46, ys = o.yT + o.L;
    let g = tavan(o.cx - W, o.cx + W, o.yT);
    if (o.aci) g += line(o.cx, o.yT, o.cx, ys + 14, "dash");
    let body = line(o.cx - w / 2, o.yT, o.cx - w / 2, ys) + line(o.cx + w / 2, o.yT, o.cx + w / 2, ys) + rect(o.cx - w / 2 - 4, ys, w + 8, 6, "obj", 2);
    if (o.ad) body += text(o.cx, ys + 20, o.ad, { cls: "b", halo: true });
    g += o.aci ? `<g transform="rotate(${-o.aci} ${r(o.cx)} ${r(o.yT)})">${body}</g>` : body;
    return g + dot(o.cx - w / 2, o.yT, 2.5) + dot(o.cx + w / 2, o.yT, 2.5);
  }
  // salinimGrafik(o): konum/hız/ivme–zaman eğrisi. o: {x, y, w, h (çizim kutusu), tur: "x" (cos) | "v" (−sin) | "a" (−cos) | "sin", n (periyot sayısı),
  //   yT: [[normalize değer (−1..1), etiket]], xT: [[periyot kesri, etiket, 'l'|'r' (etiketin eğriden uzak tarafı; boşsa ortada)]], yEt, xEt, nokta: [[periyot kesri, etiket, 'u'|'d']]}
  function salinimGrafik(o) {
    const n = o.n || 2, ym = o.y + o.h / 2, am = o.h / 2 - 8, f = { x: (u) => Math.cos(2 * Math.PI * u), v: (u) => -Math.sin(2 * Math.PI * u), a: (u) => -Math.cos(2 * Math.PI * u), sin: (u) => Math.sin(2 * Math.PI * u) }[o.tur || "x"];
    const X = (u) => o.x + (u / n) * o.w, Y = (val) => ym - val * am;
    let g = "";
    for (const [v, s] of o.yT || []) g += line(o.x, Y(v), o.x + o.w, Y(v), "dash") + text(o.x - 5, Y(v), s, { cls: "mut", a: "end", halo: true });
    for (const [u, s, side] of o.xT || []) g += line(X(u), ym - 4, X(u), ym + 4, "thin") + text(X(u) + (side === "l" ? -4 : side === "r" ? 5 : 0), ym + (o.xAlt === false ? -12 : 13), s, { cls: "mut", halo: true, a: side === "l" ? "end" : side === "r" ? "start" : "middle" });
    const p = [];
    for (let i = 0; i <= 120 * n; i++) { const u = i / 120; p.push([X(u), Y(f(u))]); }
    g += arrow(o.x, o.y + o.h + 2, o.x, o.y - 8) + arrow(o.x - 4, ym, o.x + o.w + 12, ym) + polyline(p, "plot");
    if (o.yEt) g += text(o.x + 6, o.y - 8, o.yEt, { a: "start", halo: true });
    if (o.xEt) g += text(o.x + o.w + 14, ym + 12, o.xEt, { a: "start", halo: true });
    g += text(o.x - 5, ym + 11, "0", { cls: "mut", a: "end", halo: true });
    for (const [u, s, d] of o.nokta || []) g += dot(X(u), Y(f(u)), 3) + (s ? text(X(u) + 5, Y(f(u)) + (d === "u" ? -9 : 11), s, { cls: "mut", a: "start", halo: true }) : "");
    return g;
  }

  // --- Isı sahnesi: termometre, yalıtılmış kap, ısı kaynakları, çubuk, bimetal, buz/buhar, eğri çerçevesi ---
  // termometre(x, yTop, h, doluluk 0..1, etiket): x ortası, tüp yüksekliği h, altında hazne
  function termometre(x, y, h, lvl, s) {
    const fy = y + h * (1 - Math.max(0, Math.min(1, lvl)));
    return rect(x - 4, y, 8, h, "obj", 4) + rect(x - 2, fy, 4, y + h - fy + 2, "liq2") + circle(x, y + h + 7, 8, "liq2") +
      line(x - 4, y + h * 0.25, x - 8, y + h * 0.25, "thin") + line(x - 4, y + h * 0.5, x - 8, y + h * 0.5, "thin") + line(x - 4, y + h * 0.75, x - 8, y + h * 0.75, "thin") +
      (s ? text(x, y - 9, s, { size: 11, cls: "mut", halo: true }) : "");
  }
  // buzKup(x, y, boyut): eğik bir buz küpü (üst yüz + ön yüz)
  function buzKup(x, y, a = 14) {
    return poly([[x, y], [x + a, y], [x + a + 4, y - 4], [x + 4, y - 4]], "obj") + rect(x, y, a, a, "liq3") + polyline([[x, y], [x + a, y], [x + a + 4, y - 4]], "ln") +
      line(x + a, y, x + a, y + a, "thin") + line(x, y + a, x + a, y + a, "thin") + line(x, y, x, y + a, "thin") + line(x + 3, y + 3, x + 6, y + 3, "thin");
  }
  // buhar(x, y, adet, boy): kıvrımlı yükselen buhar çizgileri
  function buhar(x, y, n = 3, h = 24) {
    let out = "";
    for (let i = 0; i < n; i++) { const bx = x + (i - (n - 1) / 2) * 10; out += path(`M${r(bx)} ${r(y)} q-5 ${-h / 4} 0 ${-h / 2} q5 ${-h / 4} 0 ${-h / 2}`, "ghost"); }
    return out;
  }
  // alev(x, y, adet): ısı kaynağının üstünde küçük alevler (y: taban)
  function alev(x, y, n = 3) {
    let out = "";
    for (let i = 0; i < n; i++) { const bx = x + (i - (n - 1) / 2) * 10; out += path(`M${r(bx - 4)} ${r(y)} q-1 -9 4 -14 q5 5 4 14 z`, "acc"); }
    return out;
  }
  // isitici(x, y, w, tür, etiket): y = üst yüzey. tür: "ocak" | "plaka" | "lamba" | "daldirma"
  function isitici(x, y, w, kind = "ocak", s) {
    let out = "";
    if (kind === "ocak") out = rect(x, y, w, 14, "obj", 3) + alev(x + w / 2, y, Math.max(2, Math.round(w / 22))) + line(x + 8, y + 14, x + 4, y + 22, "ln") + line(x + w - 8, y + 14, x + w - 4, y + 22, "ln");
    else if (kind === "plaka") { out = rect(x, y, w, 10, "obj", 2); for (let i = 0; i < 5; i++) out += line(x + 6 + i * (w - 12) / 4, y + 5, x + 6 + i * (w - 12) / 4 + (w - 12) / 8, y + 5, "acc"); }
    else if (kind === "lamba") out = line(x + w / 2, y - 12, x + w / 2, y, "ln") + circle(x + w / 2, y + 8, 8, "lamp") + line(x + w / 2 - 10, y + 22, x + w / 2 - 14, y + 30, "dash") + line(x + w / 2, y + 22, x + w / 2, y + 32, "dash") + line(x + w / 2 + 10, y + 22, x + w / 2 + 14, y + 30, "dash");
    else out = rect(x + w / 2 - 6, y - 16, 12, 16, "obj", 2) + polyline([[x + w / 2, y], [x + w / 2, y + 10], [x + w / 2 - 6, y + 14], [x + w / 2 + 6, y + 18], [x + w / 2, y + 22]], "acc");
    return out + (s ? text(x + w / 2, y + 36, s, { size: 11, cls: "mut", halo: true }) : "");
  }
  // kalorimetre(x, y, w, h, o): yalıtılmış kap. o = { sivi: 0..1, buz: adet, termo: bool, kapak: bool, cls: "liq"|"liq2"|"liq3", etiket }
  function kalorimetre(x, y, w, h, o = {}) {
    const lh = h * (o.sivi ?? 0.6);
    let out = "";
    if (lh > 0) out += rect(x + 5, y + h - lh - 5, w - 10, lh, o.cls || "liq");
    out += polyline([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln thick") + polyline([[x + 5, y + 6], [x + 5, y + h - 5], [x + w - 5, y + h - 5], [x + w - 5, y + 6]], "thin");
    for (let i = 0; i < (o.buz || 0); i++) out += buzKup(x + 12 + (i % 3) * 16, Math.min(y + h - lh - 3, y + h - 17) - Math.floor(i / 3) * 12, 12);
    if (o.kapak) out += rect(x - 3, y - 6, w + 6, 6, "obj");
    if (o.termo) out += termometre(x + w * 0.72, y - 30, h * 0.75, 0.55, "");
    return out + (o.etiket ? text(x + w / 2, y + h + 14, o.etiket, { size: 11, cls: "mut", halo: true }) : "");
  }
  // cubuk(x, y, L, kal, o): duvardan çıkan yatay metal çubuk. o = { ek: genleşme (px), etiket, cls }
  function cubuk(x, y, L, kal, o = {}) {
    let out = rect(x - 12, y - 24, 12, kal + 48, "obj");
    for (let i = 0; i < 6; i++) out += line(x - 12, y - 20 + i * ((kal + 40) / 5), x - 18, y - 14 + i * ((kal + 40) / 5), "thin");
    out += rect(x, y, L, kal, o.cls || "obj");
    if (o.ek) out += rect(x + L, y, o.ek, kal, "ghost");
    return out + (o.etiket ? text(x + L / 2, y + kal / 2, o.etiket, { size: 11, halo: true }) : "");
  }
  // bimetal(x, y, L, kal, bukulme): iki şerit (alt: obj, üst: liq2), sağ uç yukarı (bk>0) ya da aşağı bükülmüş
  function bimetal(x, y, L, kal, bk = 0) {
    const n = 14, up = [], dn = [];
    for (let i = 0; i <= n; i++) { const t = i / n, px = x + L * t, py = y - bk * t * t; up.push([px, py]); dn.push([px, py + kal]); }
    return poly([...up, ...dn.slice().reverse()], "liq2") + polyline(up, "ln") + polyline(dn, "ln") + line(x, y, x, y + kal, "ln thick") + line(up[n][0], up[n][1], dn[n][0], dn[n][1], "ln");
  }
  // isiEgri(o): eksen + (birden çok) eğri + başlık + bölge etiketleri
  // o = { x, y, w, h, xmax, ymin, ymax, xticks, yticks, fx, fy, xLabel, yLabel, baslik, curves: [{pts, cls, label, at: [t, v], dx, dy, a}], bolge: [{t, v, s, a}] }
  function isiEgri(o) {
    const ymin = o.ymin ?? 0;
    const X = (t) => o.x + (t / o.xmax) * o.w, Y = (v) => o.y + o.h - ((v - ymin) / (o.ymax - ymin)) * o.h;
    const cv = o.curves;
    let out = graph({ ...o, pts: cv[0].pts });
    if (cv[0].cls && cv[0].cls !== "plot") out = out.replace(/class="plot"/, `class="${cv[0].cls}"`);
    for (let i = 1; i < cv.length; i++) out += polyline(cv[i].pts.map(([t, v]) => [X(t), Y(v)]), cv[i].cls || "track");
    for (const c of cv) if (c.label) { const [t, v] = c.at || c.pts[c.pts.length - 1]; out += text(X(t) + (c.dx ?? 8), Y(v) + (c.dy ?? 0), c.label, { a: c.a || "start", cls: "b", halo: true }); }
    for (const b of o.bolge || []) out += text(X(b.t), Y(b.v), b.s, { size: 11, cls: "mut", halo: true, a: b.a });
    if (o.baslik) out += text(o.x + o.w / 2, 12, o.baslik, { size: 12, cls: "b" });
    return out;
  }

  // isiKap(x, y, w, h, tür, o): kap/numune. tür: "beher" | "tencere" | "tup" | "fincan" | "blok" | "kalorimetre". o = { sivi, cls, buz, termo, kapak, etiket }
  function isiKap(x, y, w, h, kind, o = {}) {
    const lh = h * (o.sivi ?? 0.6), cls = o.cls || "liq";
    let out = "";
    if (kind === "kalorimetre") return kalorimetre(x, y, w, h, { sivi: o.sivi, cls: o.cls, buz: o.buz, termo: o.termo, kapak: o.kapak }) + (o.etiket ? text(x + w / 2, y - (o.termo ? 40 : 14), o.etiket, { size: 11, cls: "mut", halo: true }) : "");
    if (kind === "blok") out = rect(x, y + h * 0.35, w, h * 0.65, o.cls || "obj", 3) + line(x + 6, y + h * 0.5, x + w * 0.4, y + h * 0.5, "thin");
    else if (kind === "tup") {
      const tw = Math.min(w, 34), tx = x + (w - tw) / 2;
      out = (lh > 0 ? rect(tx + 1, y + h - lh, tw - 2, lh - tw / 2 + 2, cls) + circle(tx + tw / 2, y + h - tw / 2, tw / 2 - 1, cls) : "") +
        path(`M${r(tx)} ${r(y)} L${r(tx)} ${r(y + h - tw / 2)} A${r(tw / 2)} ${r(tw / 2)} 0 0 0 ${r(tx + tw)} ${r(y + h - tw / 2)} L${r(tx + tw)} ${r(y)}`, "ln");
    } else if (kind === "fincan") {
      out = (lh > 0 ? poly([[x + 3, y + h - lh], [x + w - 3, y + h - lh], [x + w - 8, y + h - 3], [x + 8, y + h - 3]], cls) : "") + polyline([[x, y], [x + 6, y + h], [x + w - 6, y + h], [x + w, y]], "ln thick") + path(`M${r(x + w - 2)} ${r(y + h * 0.25)} q14 4 0 ${r(h * 0.4)}`, "ln");
    } else {
      out = (lh > 0 ? rect(x + 1, y + h - lh, w - 2, lh, cls) : "") + polyline([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln thick");
      if (kind === "tencere") out += line(x - 12, y + 8, x, y + 8, "ln thick") + line(x + w, y + 8, x + w + 12, y + 8, "ln thick") + (o.kapak ? rect(x - 2, y - 7, w + 4, 6, "obj", 2) : "");
      else { out += line(x, y + h * 0.3, x + 6, y + h * 0.3, "thin") + line(x, y + h * 0.55, x + 6, y + h * 0.55, "thin") + line(x, y + h * 0.8, x + 6, y + h * 0.8, "thin"); }
    }
    for (let i = 0; i < (o.buz || 0); i++) out += buzKup(x + 8 + (i % 3) * 16, y + h - lh + 2 + Math.floor(i / 3) * 12, 12);
    if (o.termo) out += termometre(x + w * 0.7, y - 26, h * 0.8, 0.5, "");
    return out + (o.etiket ? text(x + w / 2, y - (o.termo ? 40 : 12), o.etiket, { size: 11, cls: "mut", halo: true }) : "");
  }
  // isiSahne(o): solda düzenek (kap + ısı kaynağı), sağda eğri. o = { kap, kapO: {…}, kaynak, kaynakEt, ...isiEgri seçenekleri }
  function isiSahne(o) {
    const s = (this && this.svg ? this : root.QB_FIG).svg(o.W || 380, o.H || 230);
    s.add(isiKap(o.kx ?? 22, o.ky ?? 84, o.kw ?? 84, o.kh ?? 62, o.kap || "beher", o.kapO || {}));
    if (o.kaynak === "daldirma") s.add(isitici((o.kx ?? 22) + (o.kw ?? 84) * 0.1, (o.ky ?? 84) + 6, (o.kw ?? 84) * 0.3, "daldirma"), o.kaynakEt ? text((o.kx ?? 22) + (o.kw ?? 84) / 2, (o.ky ?? 84) + (o.kh ?? 62) + 24, o.kaynakEt, { size: 11, cls: "mut", halo: true }) : "");
    else if (o.kaynak) s.add(isitici(o.sx ?? 16, o.sy ?? 154, o.sw ?? 96, o.kaynak, o.kaynakEt));
    s.add(isiEgri({ x: 200, y: 44, w: 110, h: 140, ...o }));
    return s;
  }

  // isiIkili(o): solda iki kap/numune (K ve L) + her birinin ısı kaynağı, sağda eğriler. o = { kap, kaynak, clsK, clsL, etK, etL, kapOK, kapOL, ...isiEgri }
  function isiIkili(o) {
    const s = (this && this.svg ? this : root.QB_FIG).svg(o.W || 380, o.H || 230), lamp = o.kaynak === "lamba", dal = o.kaynak === "daldirma", ky = lamp ? 92 : 80, kw = 56;
    for (const [x, c, et, ko] of [[8, o.clsK || "liq", o.etK || "K", o.kapOK], [76, o.clsL || "liq2", o.etL || "L", o.kapOL]]) {
      s.add(isiKap(x, ky, kw, 58, o.kap || "beher", { sivi: 0.6, cls: c, etiket: et, kapak: o.kap === "tencere", ...ko }));
      if (lamp) s.add(isitici(x + 8, 28, kw - 16, "lamba")); else if (dal) s.add(isitici(x + 8, ky + 8, 16, "daldirma")); else if (o.kaynak) s.add(isitici(x, ky + 62, kw, o.kaynak));
    }
    s.add(isiEgri({ x: 200, y: 40, w: 110, h: 150, ...o }));
    return s;
  }

  // ---- Kaldırma sahnesi: kap, sıvı, cisim, dinamometre, taşırma kabı, balon, gemi ----
  // kapSivi(x,y,w,h,lh,o): üstü açık kap + sıvı (lh = sıvı yüksekliği px). o.kind: "beher" (ölçek çizgili) | "akvaryum" | "havuz" | "kova" | "tup";
  // o.cls sıvı sınıfı ("liq" su, "liq2" yağ, "liq3" cıva/koyu); o.cls2 + o.lh2: üstte ikinci sıvı katmanı.
  function kapSivi(x, y, w, h, lh, o = {}) {
    const cls = o.cls || "liq", kind = o.kind || "beher", yb = y + h;
    let out = "";
    if (kind === "kova") {
      const t = 6, xi1 = x + t, xi2 = x + w - t;
      if (lh > 0) { const k = lh / h, ins = t * (1 - k); out += poly([[x + ins, yb - lh], [x + w - ins, yb - lh], [xi2, yb], [xi1, yb]], cls); }
      return out + polyline([[x, y], [xi1, yb], [xi2, yb], [x + w, y]], "ln thick");
    }
    if (kind === "tup") {
      const rr = w / 2;
      if (lh > 0) out += rect(x + 1, yb - lh, w - 2, Math.max(0, lh - rr), cls) + (lh > rr ? "" : "");
      out += (lh > 0 ? circle(x + rr, yb - rr, rr - 1, cls) : "");
      return out + path(`M${r(x)} ${r(y)} L${r(x)} ${r(yb - rr)} A${r(rr)} ${r(rr)} 0 0 0 ${r(x + w)} ${r(yb - rr)} L${r(x + w)} ${r(y)}`, "ln");
    }
    if (lh > 0) out += rect(x, yb - lh - (o.lh2 || 0), w, lh + (o.lh2 || 0), cls);
    if (o.lh2 && o.cls2) out = rect(x, yb - lh, w, lh, cls) + rect(x, yb - lh - o.lh2, w, o.lh2, o.cls2);
    if (lh > 0) out += line(x, yb - lh - (o.lh2 || 0), x + w, yb - lh - (o.lh2 || 0), "liq-edge");
    if (o.lh2 && o.cls2) out += line(x, yb - lh, x + w, yb - lh, "liq-edge");
    out += polyline([[x, y], [x, yb], [x + w, yb], [x + w, y]], kind === "beher" ? "ln" : "ln thick");
    if (kind === "beher") for (const f of [0.3, 0.55, 0.8]) out += line(x, y + h * f, x + 6, y + h * f, "thin");
    if (kind === "akvaryum") out += line(x - 6, yb + 1, x + w + 6, yb + 1, "ln thick");
    if (kind === "havuz") for (let xx = x + 10; xx < x + w - 6; xx += 16) out += line(xx, yb - 1, xx + 6, yb - 1, "thin");
    return out;
  }

  // cisimSekli(cx,cy,w,h,kind,o): merkezli katı cisim. kind: blok | kure | tahta | buz | tas | silindir | kutuk | top | mantar. o.et: içine yazı, o.cls: dolgu sınıfı.
  function cisimSekli(cx, cy, w, h, kind, o = {}) {
    const x = cx - w / 2, y = cy - h / 2, c = o.cls || "obj";
    let out;
    if (kind === "kure" || kind === "top") out = circle(cx, cy, Math.min(w, h) / 2, c) + (kind === "top" ? path(`M${r(cx - w / 2)} ${r(cy)} Q${r(cx)} ${r(cy - h * 0.3)} ${r(cx + w / 2)} ${r(cy)}`, "thin") : "");
    else if (kind === "tahta") out = rect(x, y, w, h, c, 2) + line(x + w * 0.15, y + h * 0.3, x + w * 0.85, y + h * 0.3, "thin") + line(x + w * 0.1, y + h * 0.65, x + w * 0.7, y + h * 0.65, "thin");
    else if (kind === "buz") out = rect(x, y, w, h, c, 4) + line(x + w * 0.18, y + h * 0.28, x + w * 0.4, y + h * 0.12, "thin") + line(x + w * 0.62, y + h * 0.82, x + w * 0.84, y + h * 0.66, "thin");
    else if (kind === "tas") out = poly([[x, y + h * 0.7], [x + w * 0.15, y + h * 0.2], [x + w * 0.5, y], [x + w * 0.9, y + h * 0.25], [x + w, y + h * 0.75], [x + w * 0.5, y + h]], c);
    else if (kind === "silindir") out = rect(x, y, w, h, c, 3) + line(x, y + h * 0.18, x + w, y + h * 0.18, "thin");
    else if (kind === "kutuk") out = rect(x, y, w, h, c, h / 2.6) + circle(x + w - h * 0.38, cy, h * 0.22, "ghost");
    else if (kind === "mantar") out = poly([[x + w * 0.1, y], [x + w * 0.9, y], [x + w, y + h], [x, y + h]], c);
    else out = rect(x, y, w, h, c);
    return out + (o.et ? text(cx, cy, o.et, { size: o.size || 11, halo: true }) : "");
  }

  // dinamometre(x,y,oku,o): üst kancası (x,y)'den başlar; gövde y+12…y+60; alt kanca ucu y+60+(o.uz ?? 14). oku: gösterge yazısı. o.sol: yazı solda.
  function dinamometre(x, y, oku, o = {}) {
    const uz = o.uz ?? 14;
    return line(x, y, x, y + 12) + rect(x - 13, y + 12, 26, 48, "obj", 4) + line(x - 6, y + 24, x + 6, y + 24, "thin") + line(x - 6, y + 36, x + 6, y + 36, "thin") +
      line(x - 6, y + 48, x + 6, y + 48, "thin") + line(x, y + 60, x, y + 60 + uz) +
      (oku ? (o.sol ? text(x - 19, y + 36, oku, { a: "end", halo: true }) : text(x + 19, y + 36, oku, { a: "start", halo: true })) : "");
  }

  // kuvvetOku(x,y1,y2,et,o): (x,y1)'den (x,y2)'ye vurgulu ok; etiket yanda (o.sol: solda).
  function kuvvetOku(x, y1, y2, et, o = {}) {
    return arrow(x, y1, x, y2, "acc") + (et ? text(o.sol ? x - 6 : x + 6, (y1 + y2) / 2, et, { a: o.sol ? "end" : "start", cls: "acc", size: 12 }) : "");
  }

  // tasmaKabi(x,y,w,h,o): taşırma kabı; sıvı ağız hizasında (ağız y+h*0.22), sağ üstte oluk. Altına ölçü silindirini kapSivi ile çiz. o.damla: oluktan damla.
  function tasmaKabi(x, y, w, h, o = {}) {
    const sy = y + h * 0.22, yb = y + h;
    let out = rect(x, sy, w, yb - sy, o.cls || "liq") + line(x, sy, x + w, sy, "liq-edge") + polyline([[x, y], [x, yb], [x + w, yb], [x + w, sy + 2]], "ln thick");
    out += polyline([[x + w, y], [x + w, sy - 2], [x + w + 20, sy + 7]], "ln thick");
    if (o.damla) out += circle(x + w + 21, sy + 17, 2.2, "head");
    return out;
  }

  // balonSekli(cx,cy,rx,ry,o): balon (elips) + düğüm + ip (o.ip: ip boyu px). o.sepet: ip ucunda yük kutusu, o.et: balonun içine yazı.
  function balonSekli(cx, cy, rx, ry, o = {}) {
    const yb = cy + ry;
    let out = path(`M${r(cx - rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx + rx)} ${r(cy)} A${r(rx)} ${r(ry)} 0 1 1 ${r(cx - rx)} ${r(cy)} Z`, o.cls || "obj");
    out += poly([[cx, yb], [cx - 4, yb + 6], [cx + 4, yb + 6]], "obj");
    if (o.ip) out += line(cx, yb + 6, cx, yb + 6 + o.ip) + (o.sepet ? rect(cx - 9, yb + 6 + o.ip, 18, 14, "obj", 2) : "");
    return out + (o.et ? text(cx, cy, o.et, { size: o.size || 12, halo: true }) : "");
  }

  // gemiSekli(x,y,w,h,o): gövde (üst kenar y, su çizgisi çağıranda); o.kabin: üst yapı; o.yuk: üstte yük kutusu sayısı. Gövde alt kenarı y+h.
  function gemiSekli(x, y, w, h, o = {}) {
    let out = poly([[x, y], [x + w, y], [x + w - h * 0.6, y + h], [x + h * 0.6, y + h]], o.cls || "obj");
    if (o.kabin) out += rect(x + w * 0.58, y - h * 0.55, w * 0.22, h * 0.55, "obj", 1) + line(x + w * 0.69, y - h * 0.55, x + w * 0.69, y - h * 0.85);
    const n = o.yuk || 0, bw = Math.min(16, (w * 0.5) / Math.max(1, n));
    for (let i = 0; i < n; i++) out += rect(x + w * 0.1 + i * (bw + 2), y - bw, bw, bw, "obj");
    return out;
  }

  // balik(cx,cy,w,o): yandan balık (merkez cx,cy; gövde boyu w, yüksekliği w*0.45) + kuyruk + göz; o.yon = 1 baş sağda (−1 solda), o.et: altta yazı.
  function balik(cx, cy, w, o = {}) {
    const d = o.yon === -1 ? -1 : 1, hw = w / 2, hh = w * 0.225, tx = cx - d * hw;
    let out = path(`M${r(cx + d * hw)} ${r(cy)} Q${r(cx)} ${r(cy - 2 * hh)} ${r(tx)} ${r(cy)} Q${r(cx)} ${r(cy + 2 * hh)} ${r(cx + d * hw)} ${r(cy)} Z`, o.cls || "obj");
    out += poly([[tx + d * 2, cy], [tx - d * w * 0.28, cy - hh], [tx - d * w * 0.28, cy + hh]], o.cls || "obj") + circle(cx + d * hw * 0.55, cy - hh * 0.25, Math.max(1.5, w * 0.03), "head");
    return out + (o.et ? text(cx, cy + hh + 14, o.et, { size: 11, halo: true }) : "");
  }
  // yumurta(cx,cy,w,o): dik duran yumurta (genişlik w, yükseklik 1,3w; alt yarı daha geniş). o.cls: dolgu sınıfı.
  function yumurta(cx, cy, w, o = {}) {
    const a = w / 2, h = w * 1.3;
    return path(`M${r(cx)} ${r(cy + h / 2)} C${r(cx + a * 1.05)} ${r(cy + h / 2)} ${r(cx + a * 1.05)} ${r(cy - h * 0.35)} ${r(cx)} ${r(cy - h / 2)} C${r(cx - a * 1.05)} ${r(cy - h * 0.35)} ${r(cx - a * 1.05)} ${r(cy + h / 2)} ${r(cx)} ${r(cy + h / 2)} Z`, o.cls || "obj");
  }

  // --- Elektrostatik (sahne kütüphanesi) ------------------------------------
  const isr = (q) => (typeof q === "number" ? (q > 0 ? "+" : "−") : q);
  // yuk(x, y, işaret, o): noktasal yük — daire + ortada işaret ("+"/"−"; sayı verilirse > 0 → "+", aksi "−").
  //   o: {r = 12, cls (daire sınıfı, "obj"), yaziCls (ör. "b"), size, et (altta etiket), etDy = 24}
  function yuk(x, y, q, o = {}) {
    return circle(x, y, o.r || 12, o.cls) + text(x, y, isr(q), { cls: o.yaziCls, size: o.size }) + (o.et ? text(x, y + (o.etDy || 24), o.et) : "");
  }
  // yukluKure(cx, cy, R, işaret, o): yalıtkan ayaklı/ayaksız iletken küre; yüzeye yakın n işaret.
  //   işaret: "+", "−", sayı ya da "" (nötr). o: {n = 8, kutup (1: + sağda/− solda, −1 tersi; etki ile kutuplanma), et (üstte ad), ayak (yalıtkan ayak boyu px)}
  function yukluKure(cx, cy, R, q, o = {}) {
    let g = o.ayak ? line(cx, cy + R, cx, cy + R + o.ayak, "ln thick") + line(cx - 14, cy + R + o.ayak, cx + 14, cy + R + o.ayak) : "";
    g += circle(cx, cy, R);
    const n = o.n || 8, rr = R * 0.7, sz = R < 20 ? 10 : 12;
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * (i + 0.5)) / n, px = cx + rr * Math.cos(a), py = cy - rr * Math.sin(a);
      const s = o.kutup ? ((Math.cos(a) > 0) === (o.kutup > 0) ? "+" : "−") : isr(q);
      if (s) g += text(px, py, s, { size: sz });
    }
    return g + (o.et ? text(cx, cy - R - 12, o.et, { cls: "b" }) : "");
  }
  // yukluCubuk(x, y, L, işaret, o): yatay çubuk (sol uç x, eksen y); işaretler çubuk boyunca. o: {h = 12, n (≈ L/22), sap (soldaki tutma yeri px, işaretsiz), et (altta)}
  function yukluCubuk(x, y, L, q, o = {}) {
    const h = o.h || 12, sap = o.sap || 0, n = o.n || Math.max(1, Math.floor((L - sap) / 22));
    let g = rect(x, y - h / 2, L, h, "obj", h / 2) + (sap ? rect(x, y - h / 2, sap, h, "thead", h / 2) : "");
    const s = isr(q);
    if (s) for (let i = 0; i < n; i++) g += text(x + sap + ((L - sap) * (i + 0.5)) / n, y, s, { size: 11 });
    return g + (o.et ? text(x + L / 2, y + h / 2 + 14, o.et) : "");
  }
  // elektroskop(x, y, o): topuz merkezi (x, y); gövde altta (yaklaşık 130 px boy, 84 px en).
  //   o: {yuk ("+"/"−"/"" topuz ve yapraklardaki işaret), topuz + yaprak (etki ile kutuplanma: ayrı işaretler), aci (yaprak açılma yarı açısı °, varsayılan 0 = kapalı), et (üstte ad)}
  function elektroskop(x, y, o = {}) {
    const a = ((o.aci || 0) * Math.PI) / 180, yl = y + 78, Ly = 34, s = o.yuk ? isr(o.yuk) : "";
    let g = rect(x - 42, y + 32, 84, 92, "ghost", 10) + line(x - 46, y + 128, x + 46, y + 128);
    g += line(x, y + 9, x, yl) + rect(x - 9, y + 27, 18, 9, "thead") + circle(x, y, 9);
    g += line(x, yl, x - Ly * Math.sin(a) - 2, yl + Ly * Math.cos(a), "ln thick") + line(x, yl, x + Ly * Math.sin(a) + 2, yl + Ly * Math.cos(a), "ln thick");
    if (s) {
      g += text(x, y, s, { size: 10 });
      if (o.aci) g += text(x - Ly * Math.sin(a) - 12, yl + Ly * Math.cos(a) * 0.6, s, { size: 11 }) + text(x + Ly * Math.sin(a) + 12, yl + Ly * Math.cos(a) * 0.6, s, { size: 11 });
    }
    // etki ile kutuplanma: topuz ve yapraklar ayrı işaretli (o.topuz, o.yaprak; o.yuk ile birlikte kullanılmaz)
    if (!s && (o.topuz || o.yaprak)) {
      const st = o.topuz ? isr(o.topuz) : "", sy = o.yaprak ? isr(o.yaprak) : "";
      if (st) g += text(x, y, st, { size: 10 });
      if (sy) g += text(x - Ly * Math.sin(a) - 12, yl + Ly * Math.cos(a) * 0.6, sy, { size: 11 }) + text(x + Ly * Math.sin(a) + 12, yl + Ly * Math.cos(a) * 0.6, sy, { size: 11 });
    }
    return g + (o.et ? text(x, y - 20, o.et, { cls: "b" }) : "");
  }
  // iciBosKure(cx, cy, R, işaret, o): ağzı üstte açık, içi boş iletken küre (kesit; iki yay = duvar); yük yalnız dış yüzeyde.
  //   işaret: "+", "−", sayı ya da "" (nötr). o: {agiz = 28 (açıklığın yarı açısı °), duvar = 5 (px), n = 8 (işaret sayısı), et (sağ üstte ad), ayak (yalıtkan ayak boyu px)}
  function iciBosKure(cx, cy, R, q, o = {}) {
    const ag = ((o.agiz || 28) * Math.PI) / 180, dw = o.duvar || 5, Ri = R - dw;
    const P = (rad, t) => `${r(cx + rad * Math.cos(t))},${r(cy - rad * Math.sin(t))}`;
    const t1 = Math.PI / 2 + ag, t2 = Math.PI / 2 - ag;
    let g = o.ayak ? line(cx, cy + R, cx, cy + R + o.ayak, "ln thick") + line(cx - 14, cy + R + o.ayak, cx + 14, cy + R + o.ayak) : "";
    g += path(`M${P(R, t1)} A${R},${R} 0 1 0 ${P(R, t2)} L${P(Ri, t2)} A${Ri},${Ri} 0 1 1 ${P(Ri, t1)} Z`, "obj");
    const n = o.n || 8, s = isr(q), sz = 11;
    if (s) for (let i = 0; i < n; i++) {
      const t = t1 + ((2 * Math.PI - 2 * ag) * (i + 0.5)) / n;
      g += text(cx + (R + 8) * Math.cos(t), cy - (R + 8) * Math.sin(t), s, { size: sz });
    }
    return g + (o.et ? text(cx + R * 0.8, cy - R * 0.8 - 6, o.et, { cls: "b", a: "start" }) : "");
  }

  // --- Elektrik devresi (ek) -------------------------------------------------
  // Var olanlar: pil = battery, direnç = resistor, anahtar = switchOpen/switchClosed, ampul, ampermetre, voltmetre, kondansator.
  // diyot(x, y, o): yatay telde diyot; üçgen tabanı x'te, ucu x + yon·b'de (akım yönü). o: {yon = 1, b = 24, h = 12}
  function diyot(x, y, o = {}) {
    const yon = o.yon || 1, b = o.b || 24, h = o.h || 12, u = x + yon * b;
    return poly([[x, y - h], [x, y + h], [u, y]], "obj") + line(u, y - h, u, y + h);
  }
  // reosta(x1, x2, y, etiket): yatay direnç + üstünden çapraz ok (ayarlı direnç)
  function reosta(x1, x2, y, s) {
    const m = (x1 + x2) / 2;
    return resistor(x1, y, x2, y) + arrow(m - 22, y + 14, m + 24, y - 18, "ln", 7) + (s ? text(m, y + 26, s) : "");
  }
  // devreTel(noktalar, düğümler): köşeli tel (polyline) + düğüm noktaları ([[x, y], …], dolu nokta r = 2.5)
  function devreTel(p, d = []) { return polyline(p) + d.map(([x, y]) => dot(x, y, 2.5)).join(""); }

  // --- Manyetizma -------------------------------------------------------------
  // miknatis(x, y, w, h, o): çubuk mıknatıs (sol üst köşe x, y); N yarısı vurgu dolgulu. o: {yon = 1 (N sağda; −1 N solda), N = "N", S = "S", et (üstte ad)}
  function miknatis(x, y, w, h, o = {}) {
    const nSag = (o.yon || 1) > 0, xn = nSag ? x + w / 2 : x;
    const N = o.N || "N", S = o.S || "S";
    return rect(x, y, w, h) + rect(xn, y, w / 2, h, "thead") + polyline([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]) + line(x + w / 2, y, x + w / 2, y + h) +
      text(nSag ? x + (3 * w) / 4 : x + w / 4, y + h / 2, N, { cls: "b" }) + text(nSag ? x + w / 4 : x + (3 * w) / 4, y + h / 2, S, { cls: "b" }) +
      (o.et ? text(x + w / 2, y - 12, o.et, { cls: "b" }) : "");
  }
  // dikTel(x, y, dışarı, o): sayfaya dik akım teli — daire + nokta (⊙, dışarı) ya da çarpı (⊗, içeri). o: {r = 11, nokta = 3, carpi = 6 (çarpı yarı boyu), cls}
  function dikTel(x, y, out, o = {}) {
    const c = o.carpi || 6;
    return circle(x, y, o.r || 11, o.cls) + (out ? dot(x, y, o.nokta || 3) : line(x - c, y - c, x + c, y + c) + line(x - c, y + c, x + c, y - c));
  }
  // akimTeli(x1, y1, x2, y2, o): sayfa düzleminde düz tel + ortada akım oku. o: {et = "I", yon = 1 (1: 1→2), off = 14 (etiketin tele uzaklığı; negatif = öbür yan)}
  function akimTeli(x1, y1, x2, y2, o = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, k = (o.yon || 1) * 12;
    const off = o.off != null ? o.off : 14;
    const ax = off >= 0 ? 9 * uy : -9 * uy, ay = off >= 0 ? -9 * ux : 9 * ux; // ok, etiketin öbür yanında tele paralel
    return line(x1, y1, x2, y2, "ln thick") + arrow(mx - k * ux + ax, my - k * uy + ay, mx + k * ux + ax, my + k * uy + ay, "acc", 9) +
      text(mx - off * uy, my + off * ux, o.et != null ? o.et : "I", { cls: "b" });
  }
  // bobin(x, y, w, h, n, o): yatay eksenli bobin (sol üst x, y; w × h); n sarım: arka yarılar kesikli, ön yarılar düz.
  //   o: {akim (1: ön tellerde aşağıdan yukarı ok, −1 tersi, 0 yok), cekirdek (demir çekirdek), uclar (alt uç telleri, px; 0 yok, varsayılan 18)}
  function bobin(x, y, w, h, n, o = {}) {
    const p = w / n;
    let g = o.cekirdek ? rect(x - 10, y + h * 0.3, w + 20, h * 0.4, "thead") : "";
    for (let i = 0; i < n; i++) g += line(x + i * p + p * 0.6, y, x + (i + 1) * p, y + h, "thin");
    for (let i = 0; i < n; i++) {
      const xa = x + i * p;
      g += line(xa, y + h, xa + p * 0.6, y);
      if (o.akim) {
        const mx = xa + p * 0.3, my = y + h / 2, dx = p * 0.12, dy = h * 0.2;
        g += o.akim > 0 ? arrow(mx - dx, my + dy, mx + dx, my - dy, "acc", 7) : arrow(mx + dx, my - dy, mx - dx, my + dy, "acc", 7);
      }
    }
    const u = o.uclar != null ? o.uclar : 18;
    return g + (u ? line(x, y + h, x - 6, y + h + u) + line(x + w, y + h, x + w + 6, y + h + u) : "");
  }
  // pusula(x, y, r = 9, o): küçük pusula — daire + mil; o.aci (°; 0 = sağ, 90 = yukarı) verilirse iğne: N ucu vurgu renginde.
  //   o: {aci, mil = 1.5}
  function pusula(x, y, rad = 9, o = {}) {
    let g = circle(x, y, rad, "obj");
    if (o.aci != null) {
      const a = (o.aci * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), L = rad * 0.82, w = rad * 0.28;
      g += poly([[x + L * c, y - L * s], [x - w * s, y - w * c], [x + w * s, y + w * c]], "acc-head") + poly([[x - L * c, y + L * s], [x - w * s, y - w * c], [x + w * s, y + w * c]], "obj");
    }
    return g + dot(x, y, o.mil || 1.5);
  }
  // alanDik(x1, x2, y1, y2, adım, işaret = "×"): sayfaya dik düzgün alan simgeleri (× içeri, • dışarı); x1 ≤ x < x2, y1 ≤ y < y2
  function alanDik(x1, x2, y1, y2, adim, s = "×") {
    let g = "";
    for (let x = x1; x < x2; x += adim) for (let y = y1; y < y2; y += adim) g += text(x, y, s, { cls: "mut" });
    return g;
  }

  // --- Vektör -------------------------------------------------------------
  // vektorOk(x1, y1, x2, y2, ad, o): başlangıç noktalı vektör + adı okun soluna (normal yönde off px). o: {off = 11, cls = "acc", nokta = 2.5 (0: yok), yaziCls = "b"}
  function vektorOk(x1, y1, x2, y2, ad, o = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L, off = o.off != null ? o.off : 11;
    return (o.nokta === 0 ? "" : dot(x1, y1, o.nokta || 2.5)) + arrow(x1, y1, x2, y2, o.cls || "acc") +
      (ad ? text((x1 + x2) / 2 + off * nx, (y1 + y2) / 2 + off * ny, ad, { cls: o.yaziCls != null ? o.yaziCls : "b" }) : "");
  }
  // vektorIzgara(o): kareli zemin + vektörler (kare biriminde). o: {x, y (sol üst), cols, rows, c (kare kenarı px),
  //   vektorler: [[ad, i, j, dx, dy], …] (başlangıç i. sütun çizgisi, j. satır çizgisi — j yukarıdan; dx sağa, dy yukarı +),
  //   olcek (alt yazı, ör. "1 kare = 2 N"), eksen (true: sol altta +x/+y okları)}
  function vektorIzgara(o) {
    const c = o.c || 20;
    let g = grid(o.x, o.y, o.cols, o.rows, c);
    for (const [ad, i, j, dx, dy] of o.vektorler || []) {
      const X1 = o.x + i * c, Y1 = o.y + j * c;
      g += vektorOk(X1, Y1, X1 + dx * c, Y1 - dy * c, ad);
    }
    const yb = o.y + o.rows * c;
    if (o.eksen) g += arrow(o.x + 4, yb + 14, o.x + 4 + 2 * c, yb + 14, "ln", 7) + text(o.x + 10 + 2 * c, yb + 14, "+x", { cls: "mut", a: "start" });
    if (o.olcek) g += text(o.x + o.cols * c, yb + 14, o.olcek, { cls: "mut", a: "end" });
    return g;
  }

  // --- Eğik düzlem -----------------------------------------------------------
  // egikDuzlem(o): dik üçgen eğik düzlem + açı yayı (+ isteğe bağlı blok). Taban sol ucu (x, yb), taban uzunluğu L px, eğim aci (°).
  //   o: {x, yb, L, aci, yon = 1 (1: tepe sağda), aciEt (varsayılan "α"; "" yazmaz), cls = "obj",
  //       blok: {s (eğik yüzeyde dipten oran 0–1), w = 34, h = 22, et, cls}, zemin (true: taban boyunca f.ground)}
  //   Not: yüzey noktası için egikNokta(o, s) → [x, y].
  function egikNokta(o, s) {
    const a = (o.aci * Math.PI) / 180, yon = o.yon || 1, x0 = yon > 0 ? o.x : o.x + o.L, d = (o.L / Math.cos(a)) * s;
    return [x0 + yon * d * Math.cos(a), o.yb - d * Math.sin(a)];
  }
  function egikDuzlem(o) {
    const a = (o.aci * Math.PI) / 180, yon = o.yon || 1, H = o.L * Math.tan(a);
    const xd = yon > 0 ? o.x : o.x + o.L, xt = yon > 0 ? o.x + o.L : o.x;
    let g = (o.zemin ? ground(o.x - 20, o.x + o.L + 20, o.yb) : "") + poly([[xd, o.yb], [xt, o.yb], [xt, o.yb - H]], o.cls || "obj");
    const R = 26, e = [xd + yon * R * Math.cos(a), o.yb - R * Math.sin(a)];
    g += path(`M ${r(xd + yon * R)} ${r(o.yb)} A ${R} ${R} 0 0 ${yon > 0 ? 0 : 1} ${r(e[0])} ${r(e[1])}`, "thin");
    const et = o.aciEt != null ? o.aciEt : "α";
    if (et) g += text(xd + yon * (R + 5) * Math.cos(a * 0.4), o.yb - (R + 5) * Math.sin(a * 0.4) - 2, et, { cls: "mut", a: yon > 0 ? "start" : "end" });
    if (o.blok) {
      const b = o.blok, w = b.w || 34, h = b.h || 22, [px, py] = egikNokta(o, b.s != null ? b.s : 0.5);
      const ux = yon * Math.cos(a), uy = -Math.sin(a), nx = yon > 0 ? -Math.sin(a) : Math.sin(a), ny = -Math.cos(a);
      const P = (u, v) => [px + u * ux + v * nx, py + u * uy + v * ny];
      g += poly([P(-w / 2, 0), P(w / 2, 0), P(w / 2, h), P(-w / 2, h)], b.cls || "obj");
      if (b.et) { const [cx, cy] = P(0, h / 2); g += text(cx, cy, b.et, { cls: "b" }); }
    }
    return g;
  }

  // --- Atom ve modern fizik ----------------------------------------------------
  // dikMetin(x, y, s, size): 90° döndürülmüş (aşağıdan yukarı) halo'lu yazı; x,y yazının merkezi. (transform önce yazılır: v2 yaziTasma dokunmaz.)
  const dikMetin = (x, y, s, size = 11) => `<text transform="rotate(-90 ${r(x)} ${r(y)})" x="${r(x)}" y="${r(y)}" text-anchor="middle" dominant-baseline="central" class="halo" font-size="${size}">${label(s)}</text>`;
  // enerjiDuzeyleri(o): yatay enerji düzeyleri (ölçekli) + geçiş okları.
  //   o: {x, y (üst), w, h, duzeyler: [[E, et], …] (E sayı, et sağdaki ad ör. "n = 2"), Emin, Emax (ölçek; varsayılan min/max E),
  //       gecisler: [[i, j, et?], …] (i → j düzey indisi; aşağı = yayınma, yukarı = soğurma), birim = "eV", fmt (E biçimi; varsayılan this.n)}
  //   etDik: true → geçiş etiketleri 90° döndürülmüş, okun soluna (yan oklarla çakışmaz); varsayılan: okun sağında düz yazı.
  function enerjiDuzeyleri(o) {
    const fmt = o.fmt || (this && this.n) || String, D = o.duzeyler, Es = D.map((d) => d[0]);
    const lo = o.Emin != null ? o.Emin : Math.min(...Es), hi = o.Emax != null ? o.Emax : Math.max(...Es);
    const Y = (E) => o.y + o.h - ((E - lo) / (hi - lo || 1)) * o.h, birim = o.birim != null ? o.birim : "eV";
    let g = "";
    for (const [E, et] of D) {
      const y = Y(E);
      g += line(o.x, y, o.x + o.w, y) + text(o.x - 6, y, fmt(E) + (birim ? " " + birim : ""), { cls: "mut", a: "end" }) + (et ? text(o.x + o.w + 6, y, et, { a: "start" }) : "");
    }
    const G = o.gecisler || [];
    G.forEach(([i, j, et], k) => {
      const x = o.x + (o.w * (k + 1)) / (G.length + 1), y1 = Y(D[i][0]), y2 = Y(D[j][0]);
      g += arrow(x, y1, x, y2, "acc", 8) + (et ? (o.etDik ? dikMetin(x - 7, (y1 + y2) / 2, et, 11) : text(x + 5, (y1 + y2) / 2, et, { a: "start", halo: true, size: 11 })) : "");
    });
    return g;
  }
  // fotoelektrik(o): fotosel — vakum tüpü, solda katot (ışık alan levha), sağda anot; gelen ışık dalgalı oklarla, sökülen elektronlar.
  //   o: {x, y (tüp sol üst), w = 150, h = 80, isik = 3 (gelen ışık oku sayısı; 0 yok), elektron = 2, et: {katot, anot, isik} (etiketler), devre (true: alttan pil + ampermetre)}
  //   etAlt: true → K/A etiketleri tüpün altında, elektrot hizasında (varsayılan: tüp kenarının içinde, tüpe değer).
  function fotoelektrik(o) {
    const w = o.w || 150, h = o.h || 80, x = o.x, y = o.y, xk = x + 22, xa = x + w - 22, ym = y + h / 2, et = o.et || {};
    let g = rect(x, y, w, h, "ghost", h / 2) + line(xk, y + 14, xk, y + h - 14, "ln thick") + line(xa, y + 18, xa, y + h - 18, "ln thick");
    const n = o.isik != null ? o.isik : 3;
    for (let i = 0; i < n; i++) {
      const ty = n === 1 ? ym : ym - 18 + (36 * i) / (n - 1), sx = xk - 48, sy = ty - 30;
      let d = `M ${r(sx)} ${r(sy)}`;
      const L = Math.hypot(xk - 4 - sx, ty - sy), ux = (xk - 4 - sx) / L, uy = (ty - sy) / L;
      for (let t = 6; t <= L - 10; t += 6) { const s = (t / 6) % 2 ? 3 : -3; d += ` L ${r(sx + ux * t - uy * s)} ${r(sy + uy * t + ux * s)}`; }
      g += path(d, "acc") + arrow(sx + ux * (L - 10), sy + uy * (L - 10), xk - 3, ty, "acc", 7);
    }
    const ne = o.elektron != null ? o.elektron : 2;
    for (let i = 0; i < ne; i++) {
      const ey = ym - 10 + (20 * i) / Math.max(1, ne - 1), ex = xk + 22 + i * 18;
      g += circle(ex, ey, 4, "obj") + text(ex, ey, "−", { size: 9 }) + arrow(ex + 6, ey, ex + 26, ey, "ln", 6);
    }
    if (o.devre) {
      const yb = y + h + 30, m = (xk + xa) / 2;
      g += polyline([[xk, y + h - 14], [xk, yb], [m - 40, yb]]) + battery(m - 40, yb, m - 4, yb) + line(m - 4, yb, m + 14, yb) + ampermetre(m + 26, yb) + polyline([[m + 38, yb], [xa, yb], [xa, y + h - 18]]);
    }
    if (o.etAlt) {
      if (et.katot) g += text(xk - 8, y + h + 12, et.katot, { cls: "mut", a: "end" });
      if (et.anot) g += text(xa + 8, y + h + 12, et.anot, { cls: "mut", a: "start" });
    } else {
      if (et.katot) g += text(xk - 6, y + h - 8, et.katot, { cls: "mut", a: "end" });
      if (et.anot) g += text(xa + 6, y + h - 10, et.anot, { cls: "mut", a: "start" });
    }
    if (et.isik && n) g += text(xk - 52, ym - 54, et.isik, { cls: "mut", a: "start" });
    return g;
  }
  // atomModeli(cx, cy, o): Bohr modeli — çekirdek + eş merkezli yörüngeler + elektronlar. o: {n = 3 (yörünge), r0 = 22, dr = 18, cekirdek ("+" yazı), elektron: [[yörünge (1..n), aci °], …], et (üstte)}
  function atomModeli(cx, cy, o = {}) {
    const n = o.n || 3, r0 = o.r0 || 22, dr = o.dr || 18;
    let g = "";
    for (let k = 1; k <= n; k++) g += circle(cx, cy, r0 + (k - 1) * dr, "ghost");
    g += circle(cx, cy, 8, "lamp") + (o.cekirdek ? text(cx, cy, o.cekirdek, { size: 10 }) : "");
    for (const [k, aci] of o.elektron || []) {
      const R = r0 + (k - 1) * dr, a = (aci * Math.PI) / 180;
      g += circle(cx + R * Math.cos(a), cy - R * Math.sin(a), 4, "acc-head");
    }
    return g + (o.et ? text(cx, cy - r0 - (n - 1) * dr - 14, o.et, { cls: "b" }) : "");
  }

  // --- Kurgu sahneleri (mekanik): kişi, koşucu, tekne, su, dron, top, bayrak, ekran, bulut, kule (eski questions/_sekil-mekanik.js) ---
  // Ayakta insan: ayak hizası (x, y), etiket başın üstünde
  const insan = (x, y, s) => circle(x, y - 38, 6) + line(x, y - 32, x, y - 14) + line(x, y - 14, x - 7, y) + line(x, y - 14, x + 7, y) +
    line(x, y - 27, x - 9, y - 18) + line(x, y - 27, x + 9, y - 18) + (s ? text(x, y - 54, s) : "");
  // Koşan insan: ayak hizası (x, y)
  const kosucu = (x, y, s) => circle(x + 3, y - 34, 5) + line(x + 2, y - 29, x - 1, y - 14) + line(x - 1, y - 14, x - 9, y) +
    line(x - 1, y - 14, x + 7, y - 5) + line(x + 7, y - 5, x + 5, y) + line(x + 1, y - 25, x + 9, y - 19) + line(x + 1, y - 25, x - 7, y - 21) +
    (s ? text(x - 14, y - 34, s) : "");
  // Tekne (yandan): su hizası y, merkez x
  const tekne = (x, y, s, w = 50) => poly([[x - w / 2, y - 12], [x + w / 2, y - 12], [x + w / 2 - 10, y], [x - w / 2 + 6, y]], "obj") +
    rect(x - 8, y - 22, 18, 10, "obj", 2) + (s ? text(x, y - 32, s) : "");
  // Su yüzeyi: dalgalı çizgi
  const su = (x1, x2, y) => { let d = `M ${x1} ${y}`; for (let x = x1; x < x2; x += 16) d += ` q 4 -4 8 0 q 4 4 8 0`; return path(d, "thin"); };
  // Dron: gövde merkezi (x, y)
  const dron = (x, y, s) => rect(x - 10, y - 3, 20, 7, "obj", 2) + line(x - 10, y - 2, x - 10, y - 8) + line(x + 10, y - 2, x + 10, y - 8) +
    line(x - 17, y - 8, x - 3, y - 8) + line(x + 3, y - 8, x + 17, y - 8) + (s ? text(x, y - 20, s) : "");
  // helikopter(x, y): yandan helikopter (gövde merkezi x, y; ≈ 52×22 px); balon(x, y): sıcak hava balonu (sepet merkezi x, y; ≈ 30×44 px) — K14 aile46
  const helikopter = (x, y) => rect(x - 14, y - 7, 28, 14, "obj", 7) + line(x + 14, y - 2, x + 28, y - 6) + line(x + 28, y - 11, x + 28, y - 1) + line(x - 20, y - 12, x + 20, y - 12) + line(x, y - 12, x, y - 7) + line(x - 12, y + 10, x + 10, y + 10) + line(x - 8, y + 7, x - 8, y + 10) + line(x + 6, y + 7, x + 6, y + 10);
  const balon = (x, y) => circle(x, y - 28, 14) + line(x - 12, y - 20, x - 4, y - 6, "thin") + line(x + 12, y - 20, x + 4, y - 6, "thin") + rect(x - 5, y - 6, 10, 7, "obj", 1);
  // Top / küre
  const top = (x, y, r = 8, s) => circle(x, y, r) + (s ? text(x, y - r - 10, s) : "");
  // Bayrak (direk dibi x, y)
  const bayrak = (x, y, s) => line(x, y, x, y - 30) + poly([[x, y - 30], [x + 14, y - 25], [x, y - 20]], "obj") + (s ? text(x, y + 12, s, { cls: "mut", size: 10 }) : "");
  // Dijital gösterge: kutu + büyük yazı + alt yazı
  const ekran = (x, y, w, h, big, small) => rect(x, y, w, h, "obj", 6) + rect(x + 6, y + 6, w - 12, h - 12, "thead", 4) +
    text(x + w / 2, y + h / 2 - (small ? 6 : 0), big, { size: 18, cls: "b" }) + (small ? text(x + w / 2, y + h / 2 + 12, small, { cls: "mut", size: 10 }) : "");
  // Bulut
  const bulut = (x, y) => path(`M ${x} ${y} q 10 -22 30 -12 q 14 -16 32 -2 q 22 -4 20 16 z`, "obj");
  // Kule / direk
  const kule = (x, yTop, yBot) => rect(x - 6, yTop + 10, 12, yBot - yTop - 10) + rect(x - 16, yTop, 32, 10);

  root.QB_FIG = {
    insan, kosucu, tekne, su, dron, helikopter, balon, top, bayrak, ekran, bulut, kule,
    olcekIzgara, askiIpi, makara, yayCiz, duvar, tavan, yatayYay, duseyYay, sarkac, salincak, salinimGrafik,
    gezegen, uydu, yorunge, yorungeOdak, uzaklik, yuzeyYukseklik, kuvvetCifti,
    uTube, mercekSekli, kureselAynaSekli, hidrolikSekli,
    yuk, yukluKure, yukluCubuk, elektroskop, iciBosKure, diyot, reosta, devreTel, miknatis, dikTel, akimTeli, bobin, pusula, alanDik,
    vektorOk, vektorIzgara, egikDuzlem, egikNokta, enerjiDuzeyleri, fotoelektrik, atomModeli,
    svg, line, dashed, rect, circle, dot, poly, polyline, path, text, arrow,
    simge, inlineStyles, dimH, dimV, ground, grid, vessel, resistor, battery, switchOpen, switchClosed, ampul, kondansator, olcuAleti, ampermetre, voltmetre, graph, wave, curve, termometre, buzKup, buhar, alev, isitici, kalorimetre, cubuk, bimetal, isiEgri, isiKap, isiSahne, isiIkili, kapSivi, cisimSekli, dinamometre, kuvvetOku, tasmaKabi, balonSekli, gemiSekli, balik, yumurta, table, car, box, nesne, zemin, kisi, simgeBuyuk, label, esc,
  };
  // --- Madde sahneleri (özkütle, kılcallık) ---
  // prizma(x, yTaban, w, h, o): perspektifli dikdörtgen prizma; ön yüz sol-alt köşesi (x, yTaban), ön yüz w×h, derinlik o.dz (varsayılan 0,3·w).
  //   o.et: ön yüze yazı, o.cls: dolgu sınıfı ("obj"), o.bos: iç boşluk kenarı (piksel; ön yüzde kesikli kare).
  function prizma(x, yTaban, w, h, o = {}) {
    const F = root.QB_FIG, dz = o.dz !== undefined ? o.dz : w * 0.3, cls = o.cls || "obj", yT = yTaban - h;
    let g = F.poly([[x, yT], [x + dz, yT - dz], [x + w + dz, yT - dz], [x + w, yT]], cls) +
      F.poly([[x + w, yT], [x + w + dz, yT - dz], [x + w + dz, yTaban - dz], [x + w, yTaban]], cls) +
      F.rect(x, yT, w, h, cls);
    if (o.bos) g += F.rect(x + (w - o.bos) / 2, yT + (h - o.bos) / 2, o.bos, o.bos, "ghost");
    if (o.et) g += F.text(x + w / 2, yT + h / 2, o.et, o.etOpt || {});
    return g;
  }
  // olcuSilindiri(x, yTaban, w, h, o): dereceli silindir; ölçek 0..o.max cm³ (h piksel yüksek), alttan üste katmanlar.
  //   o.kat: [{v (cm³), cls ("liq" su, "liq2" yağ, "liq3" koyu sıvı), et (katman adı)}]; o.cisim: {v (cm³), kind ("kure"|"blok"|…), et} tabana oturan batık cisim
  //   (hacmi ilk katmanın üstüne eklenir; cisim.parca: [{n, kind, et, v}] ile cisim yan yana parçalar/çok bilye olarak çizilir); o.adim: sayı etiketi aralığı (50); o.ince: ince çizgi aralığı (10); o.okuma: [{v, et, dy}] sağda seviye çizgisi + etiket (dy: etiketi dikey kaydır).
  function olcuSilindiri(x, yTaban, w, h, o = {}) {
    const F = root.QB_FIG, max = o.max || 100, k = h / max, adim = o.adim || 50, ince = o.ince || 10, cv = o.cisim ? o.cisim.v : 0;
    let g = "", y = yTaban;
    (o.kat || []).forEach((c, i) => {
      const hh = (c.v + (i === 0 ? cv : 0)) * k;
      y -= hh;
      g += F.rect(x, y, w, hh, c.cls || "liq");
      if (c.et && hh >= 15) g += F.text(x + w / 2, y + hh / 2 - (i === 0 && o.cisim ? hh / 4 : 0), c.et, { size: 11, halo: true });
    });
    if (o.cisim && o.cisim.parca) { // parça parça batık cisimler: [{n (adet), kind, et, v (cm³; yarıçap için)}], yan yana yuvalarda; tek parçanın etiketi üstünde
      const P = o.cisim.parca, sw = (w - 12) / P.length, x0 = x + 6;
      P.forEach((p, i) => {
        const n = p.n || 1, cols = Math.min(n, 4), rows = Math.ceil(n / cols), r = n > 1 ? sw / (2 * cols) * 0.92 : Math.max(6, Math.min(sw * 0.4, (p.v || 0) * k / 2));
        for (let q = 0; q < n; q++) {
          const cr = Math.floor(q / cols), inRow = Math.min(cols, n - cr * cols), cc = q - cr * cols;
          g += F.cisimSekli(x0 + sw * i + sw / 2 + (cc - (inRow - 1) / 2) * 2 * r, yTaban - r - cr * 2 * r * 0.9, 2 * r, 2 * r, p.kind || "kure", {});
        }
        if (p.et) g += F.text(x0 + sw * i + sw / 2, yTaban - (n > 1 ? rows * 2 * r * 0.9 : 2 * r) - 6, p.et, { size: 11, halo: true });
      });
    } else if (o.cisim) {
      const r = Math.max(6, Math.min(w * 0.3, cv * k / 2));
      g += F.cisimSekli(x + w / 2, yTaban - r, 2 * r, 2 * r, o.cisim.kind || "kure", { et: o.cisim.et });
    }
    g += F.polyline([[x, yTaban - h - 6], [x, yTaban], [x + w, yTaban], [x + w, yTaban - h - 6]], "ln");
    for (let q = ince; q <= max; q += ince) g += F.line(x, yTaban - q * k, x + (q % adim ? 7 : 12), yTaban - q * k, "thin");
    for (let q = adim; q <= max; q += adim) g += F.text(x - 5, yTaban - q * k, String(q), { cls: "mut", a: "end", size: 11 });
    for (const m of o.okuma || []) g += F.line(x + w, yTaban - m.v * k, x + w + 12, yTaban - m.v * k, "thin") + F.text(x + w + 25, yTaban - m.v * k + (m.dy || 0), m.et, { a: "start", cls: "mut", halo: true });
    return g;
  }
  // terazi(x, yTaban, w, et): silindirin/kabın altındaki hassas terazi; yTaban kabın taban çizgisi, et ekran yazısı (örn. "420 g").
  function terazi(x, yTaban, w, et) {
    const F = root.QB_FIG;
    return F.rect(x - 28, yTaban, w + 56, 10, "obj", 2) + F.rect(x - 18, yTaban + 10, w + 36, 22, "obj", 3) + F.text(x + w / 2, yTaban + 21, et, { size: 12 });
  }
  // esitKolluTerazi(cx, y, w, o): eşit kollu terazi, kefeler kirişin uçlarında üstte; y kiriş (dayanak) yüksekliği, w kiriş uzunluğu.
  // Kefe üst yüzleri y − 14 (o.egim px: sol kefe aşağı, sağ yukarı); kefe genişliği o.kw = 80; ayak tabanı y + 70. Cisimler kefe yüzüne çağıranda konur.
  function esitKolluTerazi(cx, y, w, o = {}) {
    const F = root.QB_FIG, e = o.egim || 0, kw = o.kw || 80, h = w / 2;
    let g = F.poly([[cx, y], [cx - 12, y + 70], [cx + 12, y + 70]], "obj") + F.line(cx - 40, y + 70, cx + 40, y + 70, "ln thick");
    g += F.line(cx - h, y + e, cx + h, y - e, "ln thick") + F.dot(cx, y, 3);
    for (const [sx, ey] of [[-1, e], [1, -e]]) {
      const x = cx + sx * h, yk = y - 14 + ey;
      g += F.line(x, y + ey, x, yk + 4) + F.poly([[x - 10, yk + 4], [x + 10, yk + 4], [x + kw / 2, yk], [x - kw / 2, yk]], "obj");
    }
    return g;
  }
  // asiliNesne(cx, y, kind, o): ipe/tele asılı günlük nesne; (cx, y) asılma noktası (nesne aşağı doğru çizilir).
  //   kind: "lamba" (trafik lambası 24×50), "fener" (28×40), "avize" (36–56 genişlik, 22 yükseklik), "gomlek" (44×39),
  //   "tablo" (o.w = 160, o.h = 74; asılma noktası üst kenar ortası), "salincak" (oturak 40×8 + oturan çocuk; asılma noktası oturak üst ortası).
  function asiliNesne(cx, y, kind, o = {}) {
    const F = root.QB_FIG;
    switch (kind) {
      case "lamba": return F.line(cx, y, cx, y + 4) + F.rect(cx - 12, y + 4, 24, 50, "obj", 3) + [16, 29, 42].map((d) => F.circle(cx, y + d, 5, "obj")).join("");
      case "fener": return F.line(cx, y, cx, y + 10) + F.rect(cx - 14, y + 10, 28, 40, "obj", 4) + F.line(cx - 14, y + 20, cx + 14, y + 20) + F.line(cx - 14, y + 40, cx + 14, y + 40);
      case "avize": return F.poly([[cx - 18, y], [cx + 18, y], [cx + 28, y + 22], [cx - 28, y + 22]], "obj");
      case "gomlek": return F.poly([[cx - 14, y], [cx + 14, y], [cx + 22, y + 9], [cx + 14, y + 13], [cx + 14, y + 39], [cx - 14, y + 39], [cx - 14, y + 13], [cx - 22, y + 9]], "obj");
      case "tablo": { const w = o.w || 160, h = o.h || 74; return F.rect(cx - w / 2, y, w, h, "obj", 2) + F.rect(cx - w / 2 + 12, y + 10, w - 24, h - 20, "ghost", 1); }
      case "salincak": return F.rect(cx - 18, y, 40, 8, "obj", 2) + F.circle(cx + 2, y - 36, 9, "obj") + F.line(cx + 2, y - 27, cx + 2, y, "ln thick");
      default: return "";
    }
  }
  // ustGorunus(x, y, kind, o): yukarıdan görünüş; (x, y) ön uç (sağ kenar ortası), nesne sola uzanır. o.et: içine yazı.
  //   kind: "gemi" (72×24, sivri pruva), "kizak" (64×24 + kızak demiri), "dron" ((x, y) gövde merkezi; 24×8 gövde, 44 pervane çizgisi; o.et altta).
  function ustGorunus(x, y, kind, o = {}) {
    const F = root.QB_FIG, yaz = (tx, ty, cls) => (o.et ? F.text(tx, ty, o.et, { size: 11, cls }) : "");
    switch (kind) {
      case "gemi": return F.poly([[x - 72, y - 12], [x - 14, y - 12], [x, y], [x - 14, y + 12], [x - 72, y + 12]], "obj") + yaz(x - 44, y + 4);
      case "kizak": return F.rect(x - 64, y - 12, 64, 24, "obj", 4) + F.line(x - 68, y + 16, x + 4, y + 16, "ln thick") + yaz(x - 32, y + 4);
      case "dron": return F.rect(x - 12, y - 4, 24, 8, "obj", 2) + F.line(x - 22, y - 6, x + 22, y - 6) + yaz(x, y + 20, "mut");
      default: return "";
    }
  }
  // yapi(x, yb, kind, o): yükseklik sahneleri; yb zemin çizgisi y.
  //   "bina": sol alt köşe x, o.w genişlik, o.h yükseklik, pencere ızgarası (o.kat kat sayısı = 8).
  //   "kuyu": maden kuyusu, ağız ortası x, o.w = 40 genişlik, o.h derinlik (zeminin altına), o.kabin: kabin derinliği (px, ağızdan).
  //   "teleferik": alt istasyon x, üst istasyon (o.x2, o.y2); halat + o.t (0–1) konumunda kabin.
  function yapi(x, yb, kind, o = {}) {
    const F = root.QB_FIG;
    if (kind === "bina") {
      const w = o.w || 60, h = o.h || 140, n = o.kat || 8, kh = (h - 10) / n;
      let g = F.rect(x, yb - h, w, h, "obj", 1);
      for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) g += F.rect(x + 8 + j * ((w - 16) / 3), yb - h + 6 + i * kh, (w - 16) / 3 - 4, kh - 5, "ghost", 0);
      return g;
    }
    if (kind === "kuyu") {
      const w = o.w || 40, h = o.h || 120, ky = yb + (o.kabin != null ? o.kabin : h - 24);
      return F.line(x - w / 2, yb, x - w / 2, yb + h, "ln thick") + F.line(x + w / 2, yb, x + w / 2, yb + h, "ln thick") + F.line(x - w / 2, yb + h, x + w / 2, yb + h, "ln thick") +
        F.line(x, yb - 20, x, ky) + F.line(x - w / 2 - 6, yb - 20, x + w / 2 + 6, yb - 20, "ln thick") + F.rect(x - w / 2 + 6, ky, w - 12, 22, "obj", 2);
    }
    if (kind === "teleferik") {
      const x2 = o.x2, y2 = o.y2, t = o.t != null ? o.t : 0.5, cx = x + (x2 - x) * t, cy = yb - 30 + (y2 - (yb - 30)) * t;
      return F.rect(x - 14, yb - 30, 28, 30, "obj", 1) + F.rect(x2 - 14, y2, 28, 30, "obj", 1) + F.line(x, yb - 30, x2, y2) +
        F.line(cx, cy, cx, cy + 10) + F.rect(cx - 12, cy + 10, 24, 18, "obj", 3);
    }
    return "";
  }
  // barometre(x, yb, hpx, o): cıvalı barometre; x tüp ekseni, yb kap tabanı, hpx kap yüzeyinden cıva sütunu (px).
  //   o.L tüp boyu (px, = hpx + 30), o.et sütun yanına ölçü yazısı (dimV), o.cls sıvı sınıfı ("liq3").
  function barometre(x, yb, hpx, o = {}) {
    const F = root.QB_FIG, L = o.L || hpx + 30, ys = yb - 10, cls = o.cls || "liq3";
    let g = F.rect(x - 28, yb - 16, 56, 16, "obj", 2) + F.rect(x - 26, ys, 52, 9, cls, 0) + F.rect(x - 6, ys - hpx, 12, hpx + 6, cls, 0);
    g += F.line(x - 6, ys + 6, x - 6, ys - L) + F.line(x + 6, ys + 6, x + 6, ys - L) + F.line(x - 6, ys - L, x + 6, ys - L);
    return g + (o.et ? F.dimV(x + 18, ys, ys - hpx, o.et) : "");
  }
  // suYolu(x, yb, kind, o): basınçlı sıvının yükselmesi sahneleri; yb zemin (ya da çıkış) çizgisi y, o.h düşey uzunluk (px).
  //   "fiskiye": x ağız ekseni; ağız + yer altı borusu + o.h boyunda kesikli fışkırma (tepe noktasında küçük damlalar).
  //   "boru": x boru ekseni; zemine dik açık boru (o.L = o.h + 30 boy) içinde o.h yüksekliğinde sıvı (o.cls = "liq").
  //   "baraj": x baraj duvarının alt sol köşesi; sağında yüzeyi yb − o.h olan göl (o.w = 120), duvar dibinden sola türbine giden boru.
  function suYolu(x, yb, kind, o = {}) {
    const F = root.QB_FIG, h = o.h || 100, cls = o.cls || "liq";
    if (kind === "fiskiye") {
      let g = F.line(x - 60, yb + 10, x - 4, yb + 10, "ln thick") + F.line(x - 4, yb + 10, x - 4, yb - 4, "ln thick") + F.line(x + 4, yb + 10, x + 4, yb - 4, "ln thick");
      g += F.rect(x - 6, yb - 10, 12, 8, "obj", 2) + F.line(x, yb - 12, x, yb - h, "dash");
      for (const dx of [-8, 0, 8]) g += F.circle(x + dx, yb - h - (dx ? 0 : 6), 2.5, cls);
      return g;
    }
    if (kind === "boru") {
      const L = o.L || h + 30;
      return F.rect(x - 7, yb - h, 14, h, cls, 0) + F.line(x - 7, yb + 6, x - 7, yb - L, "ln thick") + F.line(x + 7, yb + 6, x + 7, yb - L, "ln thick");
    }
    if (kind === "baraj") {
      const w = o.w || 120, ys = yb - h;
      return F.rect(x + 22, ys, w, h, cls, 0) + F.poly([[x, yb], [x + 22, yb], [x + 22, ys - 10], [x + 10, ys - 10]], "obj") + F.line(x + 22, ys, x + 22 + w, ys) +
        F.line(x + 22 + w, ys, x + 22 + w, yb) + F.line(x + 22, yb, x + 22 + w, yb) + F.line(x + 22, yb - 6, x - 60, yb - 6, "ln thick") + F.circle(x - 70, yb - 6, 10, "obj");
    }
    return "";
  }
  // yayliCubuk(o): tavana yaylarla asılı yatay iletken çubuk (ya da alt kenarı çubuk olan dikdörtgen çerçeve), sayfaya dik düzgün alan bölgesi içinde.
  //   o: {cx, yT tavan y, yc çubuk y, w çubuk boyu px, tek (tek yay ortada; yoksa iki yay çubuk uçlarından o.ic px içeride),
  //       cerceve (çerçeve yüksekliği px; yay çerçevenin üst kenarına bağlanır), alan [x1, x2, y1, y2] alan bölgesi, isaret "×" | "•",
  //       akim 1 (sağa) | −1 (sola) | 0 (ok çubuğun 14 px üstünde; alan simgeleri çubuk/ok şeridinde çizilmez), adI akım etiketi (okun başlangıç ucunda), adB alan etiketi (bölgenin sağ altında), adL bölge genişliği ölçüsü (altta), adK yay etiketi (sol yayın solunda)}
  function yayliCubuk(o) {
    const cx = o.cx, w = o.w || 160, x1 = cx - w / 2, x2 = cx + w / 2, yc = o.yc, ic = o.ic || 16, A = o.alan || [cx - 50, cx + 50, yc - 26, yc + 40];
    const yUst = o.cerceve ? yc - o.cerceve : yc, xs = o.tek ? [cx] : [x1 + ic, x2 - ic];
    let g = rect(A[0], A[2], A[1] - A[0], A[3] - A[2], "ghost", 0) ;
    for (let y = A[2] + 10; y < A[3]; y += 18) if (y < yc - 26 || y > yc + 14) for (let x = A[0] + 10; x < A[1]; x += 20) g += text(x, y, o.isaret || "×", { cls: "mut" });
    g += tavan(Math.min(...xs) - 30, Math.max(...xs) + 30, o.yT);
    for (const x of xs) g += yayCiz(x, o.yT, x, yUst - 3, o.n || 10, 6);
    if (o.cerceve) g += polyline([[x1, yc], [x1, yUst], [x2, yUst], [x2, yc]], "ln thick");
    g += rect(x1, yc - 3, w, 6, "obj", 2);
    if (o.akim) { const L = 44, y = yc - 14; g += arrow(cx - (o.akim * L) / 2, y, cx + (o.akim * L) / 2, y, "acc"); if (o.adI) g += text(cx - o.akim * (L / 2 + 6), y, o.adI, { a: o.akim > 0 ? "end" : "start", cls: "b", halo: true }); }
    if (o.adB) g += text(A[1] + 6, A[3] - 8, o.adB, { a: "start", halo: true });
    if (o.adL) g += dimH(A[0], A[1], A[3] + 10, o.adL, true, true);
    if (o.adK) g += text(xs[0] - 10, (o.yT + yUst) / 2, o.adK, { a: "end", halo: true });
    return g;
  }
  // sigortaliHat(o): sigortalı bir hatta paralel kollar (ev/araç tesisatı şeması). Solda kaynak uçları, üst hatta sigorta (ve istenirse ampermetre),
  //   önce o.on cihazları, sonra o.adet özdeş kol ve o.devam ise "· · ·" (kol sayısı soruluyorsa cevabı göstermez).
  //   o: {x sol uç, y1 üst hat, y2 alt hat, kaynak (sol etiket, ör. "220 V"), sigorta (sigortanın üst etiketi), ampermetre (ana hatta ölçer etiketi),
  //       on [{et}] hatta zaten takılı cihaz kutuları (etiket alt hattın altında), tur "R" | "lamba" | "stant" (direnç ∥ lamba), et (ilk özdeş kolun etiketi),
  //       adet = 3, devam = true, dx kol aralığı}
  function sigortaliHat(o) {
    const x = o.x, y1 = o.y1, y2 = o.y2, ym = (y1 + y2) / 2, tur = o.tur || "R", dx = o.dx || (tur === "stant" ? 70 : 52);
    let g = dot(x, y1, 3) + dot(x, y2, 3) + rect(x + 24, y1 - 7, 36, 14, "obj", 3) + line(x, y1, x + 24, y1);
    if (o.kaynak) g += text(x - 8, ym, o.kaynak, { a: "end", halo: true });
    if (o.sigorta) g += text(x + 42, y1 - 18, o.sigorta, { halo: true });
    let xc = x + 60;
    if (o.ampermetre) { g += line(xc, y1, x + 78, y1) + olcuAleti(x + 90, y1, o.ampermetre); xc = x + 102; }
    let xb = xc + 28;
    const kollar = [];
    for (const c of o.on || []) { kollar.push(xb); g += line(xb, y1, xb, ym - 14) + rect(xb - 16, ym - 14, 32, 28, "obj", 4) + line(xb, ym + 14, xb, y2) + (c.et ? text(xb, y2 + 16, c.et, { halo: true }) : ""); xb += dx; }
    for (let i = 0; i < (o.adet || 3); i++) {
      kollar.push(xb);
      if (tur === "lamba") g += line(xb, y1, xb, ym - 12) + ampul(xb, ym, 12) + line(xb, ym + 12, xb, y2);
      else if (tur === "stant") {
        const a = xb - 12, b = xb + 12;
        g += line(xb, y1, xb, y1 + 14) + line(a, y1 + 14, b, y1 + 14) + line(xb, y2, xb, y2 - 14) + line(a, y2 - 14, b, y2 - 14);
        g += resistor(a, y1 + 14, a, y2 - 14) + line(b, y1 + 14, b, ym - 11) + ampul(b, ym, 11) + line(b, ym + 11, b, y2 - 14);
        g += rect(xb - 24, y1 + 6, 48, y2 - y1 - 12, "ghost", 4);
      } else g += resistor(xb, y1, xb, y2);
      if (i === 0 && o.et) g += tur === "stant" ? text(xb, y2 + 16, o.et, { halo: true }) : text(xb + (tur === "lamba" ? 16 : 11), ym, o.et, { a: "start", halo: true });
      xb += dx;
    }
    const xNokta = kollar[kollar.length - 1] + (tur === "R" ? 30 : tur === "lamba" ? 36 : 46), xEnd = o.devam === false ? kollar[kollar.length - 1] : xNokta + 22;
    if (o.devam !== false) g += text(xNokta, ym, "· · ·", { cls: "b" });
    g += line(xc, y1, xEnd, y1) + line(x, y2, xEnd, y2) + kollar.map((k) => dot(k, y1, 2.5) + dot(k, y2, 2.5)).join("");
    return g;
  }
  Object.assign(root.QB_FIG, { prizma, olcuSilindiri, terazi, esitKolluTerazi, asiliNesne, ustGorunus, yapi, barometre, suYolu, yayliCubuk, sigortaliHat });

  // --- Basınç sahneleri (K14 parti 13): vantuz, kapaklı kap, pistonlu silindir ---
  // vantuz(x, y, w, o): düşey yüzeye (x'te; taramalı duvar solda) yapışmış vantuz — yarım küre kap (yükseklik w), sağda sap ve halka.
  //   o: {kanca = 26 (sap uzunluğu), duvar (duvarın yarı boyu), ic (kabın içine yazı), kuvvet: {et, L = 40 (halkadan sağa çekme oku)}}
  function vantuz(x, y, w, o = {}) {
    const F = root.QB_FIG, k = o.kanca ?? 26, hw = o.duvar ?? Math.max(46, w);
    let g = F.line(x, y - hw, x, y + hw, "ln thick");
    for (let q = -hw + 6; q < hw; q += 10) g += F.line(x, y + q, x - 7, y + q + 7, "thin");
    g += F.path(`M${x} ${y - w / 2} C${x + w * 0.85} ${y - w / 2} ${x + w * 0.85} ${y + w / 2} ${x} ${y + w / 2} Z`, "obj");
    const sx = x + w * 0.64;
    g += F.line(sx, y, sx + k, y) + F.circle(sx + k + 4, y, 4, "obj");
    if (o.ic) g += F.text(x + w * 0.3, y, o.ic, { size: 11 });
    if (o.kuvvet) {
      const L = o.kuvvet.L ?? 40;
      g += F.arrow(sx + k + 10, y, sx + k + 10 + L, y, "acc") + F.text(sx + k + 10 + L / 2, y - 12, o.kuvvet.et, { cls: "b", size: 12 });
    }
    return g;
  }

  // kapakliKap(x, y, w, h, o): kapakla kapalı kap/oda; kapağın dışında ve içinde basınç okları (ok boyu basınçla orantılı çizilir).
  //   o: {kapak: "ust" | "sag", kavanoz (yuvarlak kavanoz), pencere (kapak yan yüzün ortasında kısa cam), dis: {et, L}, ic: {et, L}, n = 3 (ok sayısı), ad (kapak etiketi)}
  function kapakliKap(x, y, w, h, o = {}) {
    const F = root.QB_FIG, n = o.n ?? 3, top = (o.kapak || "ust") === "ust";
    let g = F.rect(x + 1, y + 1, w - 2, h - 2, "thead");
    if (top) {
      g += o.kavanoz ? F.path(`M${x} ${y} L${x} ${y + h - 12} Q${x} ${y + h} ${x + 12} ${y + h} L${x + w - 12} ${y + h} Q${x + w} ${y + h} ${x + w} ${y + h - 12} L${x + w} ${y}`, "ln thick") + F.rect(x + w * 0.1, y - 9, w * 0.8, 9, "obj", 2)
        : F.polyline([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln thick") + F.rect(x - 4, y - 7, w + 8, 7, "obj");
      const ly = o.kavanoz ? y - 9 : y - 7, a0 = o.kavanoz ? x + w * 0.1 : x, a1 = o.kavanoz ? x + w * 0.9 : x + w;
      for (let i = 0; i < n; i++) {
        const ax = a0 + (a1 - a0) * (i + 1) / (n + 1);
        if (o.dis) g += F.arrow(ax, ly - 3 - o.dis.L, ax, ly - 3, "acc", 7);
        if (o.ic) g += F.arrow(ax, y + 3 + o.ic.L, ax, y + 3, "acc", 7);
      }
      if (o.dis) g += F.text(x + w + 12, ly - 3 - o.dis.L / 2, o.dis.et, { a: "start", cls: "b", size: 12 });
      if (o.ic) g += F.text(x + w / 2, y + h - 12, o.ic.et, { cls: "b", size: 12 });
      if (o.ad) g += F.text(x + w + 12, ly + 12, o.ad, { a: "start", halo: true });
    } else {
      const y0 = o.pencere ? y + h * 0.25 : y, y1 = o.pencere ? y + h * 0.75 : y + h;
      g += F.polyline([[x + w, y], [x, y], [x, y + h], [x + w, y + h]], "ln thick");
      if (o.pencere) g += F.line(x + w, y, x + w, y0, "ln thick") + F.line(x + w, y1, x + w, y + h, "ln thick");
      g += F.rect(x + w - 3, y0, 7, y1 - y0, "obj");
      for (let i = 0; i < n; i++) {
        const ay = y0 + (y1 - y0) * (i + 1) / (n + 1);
        if (o.dis) g += F.arrow(x + w + 7 + o.dis.L, ay, x + w + 7, ay, "acc", 7);
        if (o.ic) g += F.arrow(x + w - 7 - o.ic.L, ay, x + w - 7, ay, "acc", 7);
      }
      if (o.dis) g += F.text(x + w + 16, y0 - 12, o.dis.et, { a: "start", cls: "b", size: 12 });
      if (o.ic) g += F.text(x + w * 0.4, y + h / 2, o.ic.et, { cls: "b", size: 12 });
      if (o.ad) g += F.text(x + w + 14, y1 + 12, o.ad, { a: "start", halo: true });
    }
    return g;
  }

  // pistonKap(x, y, w, h, o): silindir + hareketli piston + kapalı gaz. o.yon: "dik" (ağzı yukarı, gaz altta) | "ters" (ağzı aşağı, gaz üstte; piston gazın altında) | "yatay" (ağzı sağda, gaz solda).
  //   o: {gaz = 0.55 (gaz uzunluğunun silindir uzunluğuna oranı), yuk: {et, h = 26} (dik: pistonun üstünde; ters: pistonun altında asılı kutu), su: px (dik: pistonun üstündeki su sütunu),
  //       yay: {et} (yatay: pistonla sağdaki duvar arasında yay), et (gazın içine yazı), kuvvet: {et, L, sap} (yatay: pistonu iten ok yerine el kuvveti; sağdan sola ok; sap: true → pistondan dışarı uzanan sap ve ucunda ok)}
  function pistonKap(x, y, w, h, o = {}) {
    const F = root.QB_FIG, yon = o.yon || "dik", gz = o.gaz ?? 0.55;
    let g = "";
    if (yon === "dik") {
      const py = y + h - gz * h - 8;
      g += F.rect(x + 1, py + 8, w - 2, y + h - py - 8, "thead");
      if (o.su) g += F.rect(x + 1, py - o.su, w - 2, o.su, "liq") + F.line(x + 1, py - o.su, x + w - 1, py - o.su, "liq-edge");
      g += F.polyline([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln thick") + F.rect(x + 2, py, w - 4, 8, "obj");
      if (o.yuk) g += F.box(x + w * 0.2, py - (o.yuk.h ?? 26), w * 0.6, o.yuk.h ?? 26, o.yuk.et);
      if (o.et) g += F.text(x + w / 2, py + 8 + (y + h - py - 8) / 2, o.et, { cls: "b", size: 12 });
    } else if (yon === "ters") {
      const py = y + gz * h;
      g += F.rect(x + 1, y + 1, w - 2, py - y - 1, "thead");
      g += F.polyline([[x, y + h], [x, y], [x + w, y], [x + w, y + h]], "ln thick") + F.rect(x + 2, py, w - 4, 8, "obj");
      if (o.yuk) g += F.line(x + w / 2, py + 8, x + w / 2, py + 14) + F.box(x + w * 0.2, py + 14, w * 0.6, o.yuk.h ?? 26, o.yuk.et);
      if (o.et) g += F.text(x + w / 2, y + (py - y) / 2, o.et, { cls: "b", size: 12 });
    } else {
      const px = x + gz * w, xw = x + w + 54, ym = y + h / 2;
      g += F.rect(x + 1, y + 1, px - x - 1, h - 2, "thead");
      g += F.polyline([[x + w, y], [x, y], [x, y + h], [x + w, y + h]], "ln thick") + F.rect(px, y + 2, 8, h - 4, "obj");
      if (o.yay) {
        const a = px + 8, b = xw, m = 9, pts = [[a, ym]];
        for (let i = 0; i < m; i++) pts.push([a + (b - a) * (i + 0.5) / m, ym + (i % 2 ? 7 : -7)]);
        pts.push([b, ym]);
        g += F.polyline(pts, "ln") + F.line(xw, y - 8, xw, y + h + 8, "ln thick");
        for (let q = -8; q < h + 8; q += 10) g += F.line(xw, y + q, xw + 7, y + q + 7, "thin");
        if (o.yay.et) g += F.text((a + b) / 2, y + h + 18, o.yay.et, { cls: "b", size: 12 });
      }
      if (o.kuvvet && o.kuvvet.sap) { // pistondan silindirin dışına uzanan sap; ucuna dıştan sola doğru el kuvveti
        const rx = x + w + 24, L = o.kuvvet.L ?? 44;
        g += F.line(px + 8, ym, rx, ym, "ln thick") + F.arrow(rx + L, ym, rx, ym, "acc") + F.text(rx + L / 2, ym - 14, o.kuvvet.et, { cls: "b", size: 12 });
      } else if (o.kuvvet) g += F.arrow(px + 8 + (o.kuvvet.L ?? 40), ym, px + 8, ym, "acc") + F.text(px + 8 + (o.kuvvet.L ?? 40) / 2, ym - 14, o.kuvvet.et, { cls: "b", size: 12 });
      if (o.et) g += F.text(x + (px - x) / 2, ym, o.et, { cls: "b", size: 12 });
    }
    return g;
  }
  Object.assign(root.QB_FIG, { vantuz, kapakliKap, pistonKap });

  // --- Soru dosyalarından taşınan ortak sahneler (2+ kalıpta kullanılanlar; SVG bayt bayt eski çizimle aynı) ---
  // Aşağıdaki sahneler f üzerinden çağrılır (this = f: dil, f.$ ve v2 halo ayarı geçerli kalır).
  const kendi = (self) => (self && self.svg ? self : root.QB_FIG);
  // ikiGrafik(o, ptsK, ptsL): iki eğri aynı eksende (graph çerçevesi o ile, f.graph seçenekleri); K vurgu renginde (plot), L koyu kalın (track); sağda K/L göstergesi.
  //   ptsK/ptsL: [[x, y], …] veri koordinatı (o.xmax, o.ymax, o.ymin ölçeği). Dize döndürür (s.add içine).
  function ikiGrafik(o, ptsK, ptsL) {
    const F = kendi(this), ymin = o.ymin ?? 0;
    const X = (t) => o.x + (t / o.xmax) * o.w;
    const Y = (v) => o.y + o.h - ((v - ymin) / (o.ymax - ymin)) * o.h;
    const lx = o.x + o.w + 28, ly = o.y + 6;
    return F.graph({ ...o, pts: ptsK }) +
      F.polyline(ptsL.map(([t, v]) => [X(t), Y(v)]), "track") +
      F.line(lx, ly, lx + 20, ly, "plot") + F.text(lx + 26, ly, "K", { cls: "acc b", a: "start" }) +
      F.line(lx, ly + 20, lx + 20, ly + 20, "track") + F.text(lx + 26, ly + 20, "L", { cls: "b", a: "start" });
  }
  // ikiArac(o): yolda iki araç (K solda, L sağda) + aralarındaki uzaklık. o: {ayniYon (true: ikisi de sağa; false: karşılıklı), vK, vL (hız yazıları), d (uzaklık yazısı)}. SVG nesnesi döndürür.
  function ikiArac(o) {
    const F = kendi(this), s = F.svg(360, 132);
    s.add(F.line(10, 90, 350, 90, "thin"));
    s.add(F.car(30, 88, 46, "K"), F.arrow(80, 50, 120, 50, "acc"), F.text(100, 36, o.vK, { cls: "mut" }));
    if (o.ayniYon) s.add(F.car(270, 88, 46, "L"), F.arrow(320, 50, 352, 50, "acc"), F.text(330, 36, o.vL, { cls: "mut" }));
    else s.add(F.car(280, 88, 46, "L"), F.arrow(276, 50, 236, 50, "acc"), F.text(256, 36, o.vL, { cls: "mut" }));
    s.add(F.dimH(53, o.ayniYon ? 293 : 303, 108, o.d, true));
    return s;
  }
  // karisikDevre(o): R1 seri, (R2 ∥ R3) devresi; üreteç altta. o: {R1, R2, R3, V (hazır etiket yazıları, ör. "R_1 = 10 Ω", "12 V"), anahtar ("open" | "closed" | boş: R3 kolunda anahtar yok), anahtarEt (S etiketi)}. SVG nesnesi döndürür.
  function karisikDevre(o) {
    const F = kendi(this), s = F.svg(340, 210);
    s.add(
      F.resistor(30, 40, 170, 40, o.R1),
      F.resistor(170, 40, 290, 40, o.R2),
      F.line(170, 40, 170, 110), F.line(290, 40, 290, 170), F.line(30, 40, 30, 170),
      F.dot(170, 40), F.dot(290, 110),
      F.battery(30, 170, 290, 170, o.V),
    );
    if (o.anahtar) {
      s.add(o.anahtar === "closed" ? F.switchClosed(170, 110, 215, o.anahtarEt) : F.switchOpen(170, 110, 215, o.anahtarEt));
      s.add(F.resistor(215, 110, 290, 110, o.R3));
    } else s.add(F.resistor(170, 110, 290, 110, o.R3));
    return s;
  }
  // sayiDogrusuSahne(o): zemin + zeminde hareketli (ilk noktada) + metre ölçekli sayı doğrusu; noktalar iki sıra etiketli (yakın noktalar farklı satıra).
  //   o: {kind (f.nesne türü), zem (f.zemin türü), ow, oh (nesne boyu), pts: [{x (m, −30…30), n (ad)}, …]}. SVG nesnesi döndürür (300×190).
  function sayiDogrusuSahne(o) {
    const F = kendi(this), pts = o.pts, ow = o.ow, oh = o.oh;
    const s = F.svg(300, 190), gy = 84, ay = 116, X = (x) => 150 + x * 4.6;
    s.add(F.zemin(o.zem, 8, 292, gy), F.nesne(o.kind, X(pts[0].x) - ow / 2, gy - oh, ow, oh, ""));
    s.add(F.line(8, ay, 292, ay));
    for (let t = -30; t <= 30; t += 10) s.add(F.line(X(t), ay - 3, X(t), ay + 3, "thin"), F.text(X(t), ay - 8, String(t).replace("-", "−"), { cls: "mut", size: 9 }));
    const rows = [];
    pts.forEach((p, i) => {
      let r = 0;
      while (r < 3 && rows.some((q, j) => q === r && Math.abs(X(pts[j].x) - X(p.x)) < 46)) r++;
      rows.push(r);
    });
    pts.forEach((p, i) => {
      const ty = ay + 26 + 14 * rows[i];
      s.add(F.line(X(p.x), ay, X(p.x), ty - 10, "thin"), F.dot(X(p.x), ay, 3.5), F.text(X(p.x), ty, p.n + ": " + String(p.x).replace("-", "−"), { size: 11, cls: "b", halo: true }));
    });
    s.add(F.text(292, ay + 14, "m", { a: "end", cls: "mut", size: 10 }));
    return s;
  }
  // silindirSahne(W, max, cyls, w = 60): yan yana dereceli silindirler (olcuSilindiri) + isteğe bağlı terazi; ortak ölçek 0..max cm³, yükseklik 238.
  //   cyls: [{x, kat, cisim, okuma, M (terazi yazısı)}] (kat/cisim/okuma için olcuSilindiri'ne bak). SVG nesnesi döndürür.
  function silindirSahne(W, max, cyls, w = 60) {
    const F = kendi(this), s = F.svg(W, 238), h = 170, base = 22 + h;
    for (const c of cyls) s.add(F.olcuSilindiri(c.x, base, w, h, { max, adim: max <= 100 ? 20 : 50, ince: max <= 60 ? 5 : 10, kat: c.kat, cisim: c.cisim, okuma: c.okuma }), c.M !== undefined ? F.terazi(c.x, base, w, c.M) : "");
    return s;
  }
  // dusayAtis(o): düşey atış sahnesi (zeminde kişi, tepede cisim + yukarı hız oku). o: {obj ("top" | f.simgeBuyuk adı), v0 (hız etiketi), q (yükseklik etiketi: kesikli üst çizgi + iki ölçü oku; boşsa yok), g (sağ üstte soluk etiket)}. SVG nesnesi döndürür (320×140).
  function dusayAtis(o) {
    const F = kendi(this), s = F.svg(320, 140), yz = 124;
    s.add(F.zemin("plain", 20, 300, yz), F.kisi(80, yz, 54, 1));
    s.add(o.obj === "top" ? F.top(170, 96, 8, "") : F.simgeBuyuk(o.obj, 170, 90, 1),
      F.arrow(170, 78, 170, 34, "acc", 9), F.text(180, 62, o.v0, { a: "start", halo: true }));
    if (o.q) s.add(F.dashed(158, 24, 262, 24), F.arrow(250, 70, 250, 28, "acc", 8), F.arrow(250, 80, 250, yz - 4, "acc", 8), F.text(244, 76, o.q, { a: "end", halo: true }));
    if (o.g) s.add(F.text(300, 20, o.g, { a: "end", cls: "mut", halo: true }));
    return s;
  }
  Object.assign(root.QB_FIG, { ikiGrafik, ikiArac, karisikDevre, sayiDogrusuSahne, silindirSahne, dusayAtis });

  // --- Yeni sahneler (K13): tork, momentum, dalga, enerji, atış, basınç, bağıl hareket. Hepsi SVG parça metni döndürür (s.add içine);
  //   boyutları çağıran seçer. Etiketler halo'lu; konumlar px (SVG y aşağı). ---
  // kaldirac(o): dayanak üzerinde (tahterevalli/kaldıraç/terazi) çubuk + yükler + kuvvet okları + isteğe bağlı kol uzunluğu ölçüleri.
  //   o: {cx, y (dayanak noktasının üstündeki çubuk ekseni y), sol, sag (dayanaktan uç uzaklıkları px), aci (°, + → sağ uç yukarı), th = 8 (çubuk kalınlığı),
  //       dayanak: "ucgen" (varsayılan; altında zemin çizgisi) | "yok", ad (dayanak etiketi, örn. "O"), zemin (false: zemin çizgisi yok),
  //       yukler: [{a (dayanaktan çubuk boyunca px; − sol), tur: "kutu" | "top" | "kisi" | "asili", et, w = 28, h = 24}],
  //       oklar: [{a, yon: 1 (aşağı) | −1 (yukarı), boy = 36, et}] (çubuğa uygulanan kuvvet),
  //       kol: [{a, et}] (zemin altında dayanaktan o noktaya yatay uzaklık ölçüsü; satırlar otomatik alt alta),
  //       kolSira (true: sağ kollar üstte, sol kollar yakından uzağa; satır arası kolAra = 30; sığmayan etiket: sağda ölçü ucunun yanına, solda kendi kesikli çizgisinin sağına), kolAra}
  function kaldirac(o) {
    const F = kendi(this), th = o.th || 8, a = ((o.aci || 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
    const B = (u) => [o.cx + u * ca, o.y - u * sa], nx = sa * (th / 2), ny = ca * (th / 2);
    const yz = o.y + th / 2 + 34;
    let g = "";
    if (o.dayanak !== "yok") {
      g += F.poly([[o.cx, o.y + th / 2], [o.cx - 15, yz], [o.cx + 15, yz]], "obj");
      if (o.zemin !== false) g += F.ground(o.cx - o.sol - 14, o.cx + o.sag + 14, yz);
      if (o.ad) g += F.text(o.cx, yz + 16, o.ad, { cls: "b", halo: true });
    }
    const [lx, ly] = B(-o.sol), [rx, ry] = B(o.sag);
    g += F.poly([[lx - nx, ly - ny], [rx - nx, ry - ny], [rx + nx, ry + ny], [lx + nx, ly + ny]], "obj") + F.dot(o.cx, o.y, 2.5);
    for (const u of o.yukler || []) {
      const [x, y] = B(u.a), yb = y - ny - 0.5, tur = u.tur || "kutu", h = u.h || 24, w = u.w || (tur === "kutu" && u.et ? Math.max(28, 8 * String(u.et).length + 12) : 28);
      if (tur === "kutu") g += F.rect(x - w / 2, yb - h, w, h, "obj") + (u.et ? F.text(x, yb - h / 2, u.et, { halo: true }) : "");
      else if (tur === "top") g += F.circle(x, yb - h / 2, h / 2) + (u.et ? F.text(x, yb - h - 10, u.et, { halo: true }) : "");
      else if (tur === "kisi") g += F.kisi(x, yb, h * 1.8, u.a < 0 ? 1 : -1) + (u.et ? F.text(x, yb - h * 1.8 - 10, u.et, { halo: true }) : "");
      else g += F.line(x, y + ny, x, y + ny + 14) + F.nesne("weight", x - w / 2, y + ny + 14, w, h, "") + (u.et ? F.text(x + w / 2 + 6, y + ny + 14 + h / 2, u.et, { a: "start", halo: true }) : "");
    }
    for (const k of o.oklar || []) {
      const [x, y] = B(k.a), L = k.boy || 36;
      if ((k.yon || 1) > 0) g += F.arrow(x, y - ny - L - 2, x, y - ny - 1, "acc", 8) + (k.et ? F.text(x + 6, y - ny - L - 6, k.et, { a: "start", cls: "b", halo: true }) : "");
      else g += F.arrow(x, y + ny + L + 2, x, y + ny + 1, "acc", 8) + (k.et ? F.text(x + 6, y + ny + L + 8, k.et, { a: "start", cls: "b", halo: true }) : "");
    }
    if (o.kolSira) { // ayrık düzen: sağ kollar üst satırda, sol kollar dayanağa yakından uzağa alt alta; uzun satırın kesikli çizgisi kısa satırın etiketini kesmez
      const kl = o.kol || [], sag = kl.filter((k) => k.a > 0), sol = kl.filter((k) => k.a <= 0).sort((p, q) => q.a - p.a), ara = o.kolAra || 30, wt = (t) => 7 * String(t).length;
      const ust = (o.yukler || []);
      [...sag, ...sol].forEach((k, i) => {
        const x = B(k.a)[0], yy = yz + 40 + ara * i, L = Math.abs(x - o.cx), w = wt(k.et);
        g += F.dashed(x, ust.some((u) => u.a === k.a && u.tur === "asili") ? B(k.a)[1] + ny + 38 : B(k.a)[1] + ny, x, yy);
        g += x < o.cx ? F.dimH(x, o.cx, yy, "", false, true) : F.dimH(o.cx, x, yy, "", false, true);
        if (L >= w + 10) g += F.text((x + o.cx) / 2, yy - 10, k.et, { cls: "mut", halo: true });
        else if (k.a > 0) g += F.text(x + 8, yy, k.et, { cls: "mut", halo: true, a: "start" });
        else g += F.text(Math.max((x + o.cx) / 2 - w / 2, x + 6), yy - 10, k.et, { cls: "mut", halo: true, a: "start" }); // kendi kesikli çizgisinin sağında, ölçünün üstünde
      });
      return g;
    }
    (o.kol || []).forEach((k, i) => {
      const x = B(k.a)[0], yy = yz + 36 + 20 * i;
      g += F.dashed(x, (o.yukler || []).some((u) => u.a === k.a && u.tur === "asili") ? B(k.a)[1] + ny + 38 : B(k.a)[1] + ny, x, yy);
      g += x < o.cx ? F.dimH(x, o.cx, yy, k.et, false, true) : F.dimH(o.cx, x, yy, k.et, false, true);
    });
    return g;
  }
  // elArabasi(o): el arabası (yandan, ön tekerlek sağda) — tork/kaldıraç: dayanak = tekerlek ekseni.
  //   o: {x (ön tekerlek merkezi), yz (zemin y), yuk (yük etiketi; yük tepside kutu), F (el kuvveti etiketi; yukarı ok), ad (eksen etiketi, örn. "O"),
  //       d1, d2 (ölçü etiketleri: eksenden yükün ağırlık merkezine ve ele yatay uzaklık; yukarıda iki ölçü satırı)}.  Tekerlekten ele ≈ 118 px, yük merkezi ≈ 34 px.
  function elArabasi(o) {
    const F = kendi(this), x = o.x, yz = o.yz, r = 13, y0 = yz - r, xe = x - 118, ye = y0 - 30, xg = x - 34;
    let g = F.circle(x, y0, r) + F.dot(x, y0, 2.5) +
      F.poly([[x - 66, y0 - 34], [x + 8, y0 - 34], [x - 2, y0 - 10], [x - 56, y0 - 10]], "obj") +
      F.line(x - 56, y0 - 14, xe, ye) + F.line(x - 50, y0 - 10, x - 62, yz) + F.line(x - 70, yz, x - 54, yz) + F.line(x - 2, y0 - 12, x, y0 - 4);
    g += F.ground(x - 140, x + 30, yz);
    g += F.rect(xg - 18, y0 - 34 - 24, 36, 24, "obj") + (o.yuk ? F.text(xg, y0 - 34 - 12, o.yuk, { halo: true }) : "");
    if (o.F) g += F.arrow(xe, ye + 2, xe, ye - 38, "acc", 8) + F.text(xe + 6, ye - 40, o.F, { a: "start", cls: "b", halo: true });
    if (o.ad) g += F.text(x + 16, y0 + 6, o.ad, { a: "start", cls: "b", halo: true });
    if (o.d1) g += F.dashed(xg, y0 - 60, xg, y0 - 74) + F.dimH(xg, x, y0 - 74, o.d1, false, true);
    if (o.d2) g += F.dashed(xe, ye - 4, xe, y0 - 96) + F.dashed(x, y0 - 70, x, y0 - 96) + F.dimH(xe, x, y0 - 96, o.d2, false, true);
    return g;
  }
  // cubukIp(o): duvara menteşeli yatay çubuk + serbest uçtan duvara/tavana giden eğik ip + asılı yükler. Etiketler ip ve çubuktan uzakta durur.
  //   o: {xw (duvar x), y (çubuk ekseni y), L (çubuk px, sağa), ip: [xa, ya] (ipin duvardaki bağlandığı nokta, çubuğun üstünde), ipEt (gerilme etiketi, ipin üst yanında),
  //       aciEt (ip–çubuk açısı etiketi, uçta yay + açıortayında), ad (menteşe etiketi), yukler: [{a (duvardan px), et}] (asılı yük; etiket sağda),
  //       duvar (false: duvar çizilmez), th = 8}
  function cubukIp(o) {
    const F = kendi(this), th = o.th || 8, xe = o.xw + o.L, [xa, ya] = o.ip;
    let g = o.duvar === false ? "" : F.duvar(o.xw, ya - 6, o.y + 46, -1);
    g += F.rect(o.xw, o.y - th / 2, o.L, th, "obj", 1) + F.line(xe, o.y - th / 2, xa, ya) + F.dot(o.xw, o.y, 2.5);
    if (o.ad) g += F.text(o.xw - 8, o.y + 2, o.ad, { a: "end", cls: "b", halo: true });
    for (const u of o.yukler || []) {
      const x = o.xw + u.a;
      g += F.line(x, o.y + th / 2, x, o.y + th / 2 + 14) + F.nesne("weight", x - 12, o.y + th / 2 + 14, 24, 20, "") + (u.et ? F.text(x + 18, o.y + th / 2 + 28, u.et, { a: "start", halo: true }) : "");
    }
    const ang = Math.atan2(o.y - th / 2 - ya, xe - xa);
    if (o.aciEt) {
      const R = 30, a0 = Math.PI, a1 = Math.PI + ang;
      g += F.path(`M ${r(xe - R)} ${r(o.y - th / 2)} A ${R} ${R} 0 0 1 ${r(xe - R * Math.cos(ang))} ${r(o.y - th / 2 - R * Math.sin(ang))}`, "thin") +
        F.text(xe - (R + 20) * Math.cos(ang / 2), o.y - th / 2 - (R + 20) * Math.sin(ang / 2) + 2, o.aciEt, { cls: "mut", halo: true });
    }
    if (o.ipEt) g += F.text((xe + xa) / 2 + 14, (o.y + ya) / 2 - 12, o.ipEt, { a: "start", cls: "b", halo: true });
    return g;
  }
  // arabaDizisi(o): zeminde yan yana cisimler (araba/bilye/blok…) + her birinin hız oku ve kütle/hız etiketi (momentum, çarpışma).
  //   o: {x1, x2, yz (zemin y), zemin (f.zemin türü, "plain"), araclar: [{x (merkez), tur: "cart" | "block" | "puck" | "sled" | "ball", w = 46, h = 24, r (ball yarıçapı, 9),
  //       et (cisim içi yazı, örn. "2m"), v (hız etiketi; boşsa yazılmaz), yon: 1 | −1 | 0 (ok yönü; 0 ok yok), ok = 34 (ok boyu px), cls (dolgu)}]}
  function arabaDizisi(o) {
    const F = kendi(this), yz = o.yz;
    let g = F.zemin(o.zemin || "plain", o.x1, o.x2, yz);
    for (const c of o.araclar) {
      const w = c.w || 46, h = c.h || 24, top = c.tur === "ball" ? yz - 2 * (c.r || 9) : yz - h;
      if (c.tur === "ball") g += F.circle(c.x, yz - (c.r || 9), c.r || 9, c.cls || "obj") + (c.et ? F.text(c.x, yz - (c.r || 9), c.et, { size: 10, halo: true }) : "");
      else if (c.tur === "block") g += F.rect(c.x - w / 2, yz - h, w, h, c.cls || "obj") + (c.et ? F.text(c.x, yz - h / 2, c.et, { halo: true }) : "");
      else g += F.nesne(c.tur || "cart", c.x - w / 2, yz - h, w, h, c.et || "");
      const L = c.ok || 34, ya = top - 14;
      if (c.yon) g += F.arrow(c.x - c.yon * L / 2, ya, c.x + c.yon * L / 2, ya, "acc", 8);
      if (c.v) g += F.text(c.x, ya - 11, c.v, { cls: c.yon ? "b" : "mut", halo: true });
    }
    return g;
  }
  // onceSonra(o): "önce" ve "sonra" iki panel alt alta (momentum); her panel arabaDizisi seçenekleriyle. SVG nesnesi döndürür.
  //   o: {W = 340, ph = 96 (panel yüksekliği), yz = 78 (panel içi zemin y), x1 = 14, x2 = W − 14, once: [araclar], sonra: [araclar], zemin, etOnce = "Önce", etSonra = "Sonra", etY = 10 (etiket taban çizgisi; Ö noktaları kesilmesin diye 14 verilebilir)}
  function onceSonra(o) {
    const F = kendi(this), W = o.W || 340, ph = o.ph || 96, yz = o.yz || 78, s = F.svg(W, 2 * ph);
    const pan = (araclar) => arabaDizisi.call(F, { x1: o.x1 || 14, x2: o.x2 || W - 14, yz, zemin: o.zemin, araclar });
    s.add(pan(o.once), `<g transform="translate(0 ${ph})">${pan(o.sonra)}</g>`, F.dashed(6, ph, W - 6, ph),
      F.text(8, o.etY || 10, o.etOnce || (F.et ? F.et("Önce", "Before", "Vorher") : "Önce"), { a: "start", cls: "b", halo: true }), F.text(8, ph + (o.etY || 10), o.etSonra || (F.et ? F.et("Sonra", "After", "Nachher") : "Sonra"), { a: "start", cls: "b", halo: true }));
    return s;
  }
  // ipAtmasi(o): gergin ip/yay üzerinde atmalar (Gauss biçimli, üst üste binerse toplanır) + sağ uç (sabit duvar / serbest halka) + yön okları.
  //   o: {x1, x2, y (denge çizgisi), uc: "sabit" | "serbest" | "" (sağ uç), atmalar: [{x (merkez), A (px; + yukarı), s = 14 (genişlik), yon: 1 | −1 | 0 (yayılma oku), et}], denge (true: kesikli denge çizgisi)}
  function ipAtmasi(o) {
    const F = kendi(this), pts = [];
    for (let x = o.x1; x <= o.x2 + 0.01; x += 2) {
      let d = 0;
      for (const a of o.atmalar || []) d += a.A * Math.exp(-(((x - a.x) / (a.s || 14)) ** 2));
      pts.push([x, o.y - d]);
    }
    let g = o.denge ? F.dashed(o.x1, o.y, o.x2, o.y) : "";
    g += F.polyline(pts, "ln thick");
    if (o.uc === "sabit") g += F.duvar(o.x2 + 1, o.y - 30, o.y + 30, 1);
    else if (o.uc === "serbest") g += F.line(o.x2 + 4, o.y - 30, o.x2 + 4, o.y + 30, "ln thick") + F.circle(o.x2 + 4, o.y, 4, "obj");
    for (const a of o.atmalar || []) {
      const up = a.A >= 0, ya = up ? o.y - Math.abs(a.A) - 12 : o.y + Math.abs(a.A) + 12;
      if (a.yon) g += F.arrow(a.x - a.yon * 14, ya, a.x + a.yon * 14, ya, "acc", 7);
      if (a.et) g += F.text(a.x, ya + (up ? -10 : 10), a.et, { cls: "mut", halo: true });
    }
    return g;
  }
  // dalgaKirpma(P, w, x0, x1, y0, y1): P noktasından w yönündeki doğrunun dikdörtgenle kesişen parçası [[x,y],[x,y]] ya da null (ince dalga sahneleri için)
  function dalgaKirpma(P, w, x0, x1, y0, y1) {
    let lo = -1e4, hi = 1e4;
    for (const [p, d, a, b] of [[P[0], w[0], x0, x1], [P[1], w[1], y0, y1]]) {
      if (Math.abs(d) < 1e-9) { if (p < a || p > b) return null; continue; }
      const t1 = (a - p) / d, t2 = (b - p) / d;
      lo = Math.max(lo, Math.min(t1, t2)); hi = Math.min(hi, Math.max(t1, t2));
    }
    return lo < hi ? [[P[0] + lo * w[0], P[1] + lo * w[1]], [P[0] + hi * w[0], P[1] + hi * w[1]]] : null;
  }
  // suDalgaLegeni(o): dalga leğeni üstten görünüş — soldaki derin, sağdaki sığ bölge; düzlem dalga cepheleri sınırda kırılır (λ ve doğrultu değişir).
  //   o: {x, y, w, h (leğen), xb (derin/sığ sınırı, x), lam1, lam2 (dalga boyu px; lam2 < lam1 → sığ), aci1 (gelme açısı °, normale göre; 0 = dik), aci2 (kırılma açısı °; verilmezse sin oranından),
  //       et1, et2 (bölge adları), lamEt1, lamEt2 (aci = 0'da komşu iki cephe arasına dalga boyu ölçüsü), adAci1, adAci2 (açı etiketleri), normal (true: sınırda kesikli normal), ok (true: yayılma okları),
  //       okKalin (true: oklar kalın ve büyük başlı; sığ bölgede kontrast), etKutu (true: bölge adları leğenin altına yazılır, dalga çizgilerine binmez)}
  function suDalgaLegeni(o) {
    const F = kendi(this), a1 = ((o.aci1 || 0) * Math.PI) / 180;
    const a2 = o.aci2 != null ? (o.aci2 * Math.PI) / 180 : Math.asin(Math.min(1, Math.sin(a1) * o.lam2 / o.lam1));
    const x1 = o.x + o.w, y1 = o.y + o.h, yo = o.y + o.h / 2;
    let g = F.rect(o.x, o.y, o.xb - o.x, o.h, "liq") + F.rect(o.xb, o.y, x1 - o.xb, o.h, "thead") + F.rect(o.x, o.y, o.w, o.h, "ghost") + F.line(o.xb, o.y, o.xb, y1, "dash");
    const fronts = [];
    if (Math.abs(a1) < 1e-6) {
      for (let x = o.xb - o.lam1 / 2; x > o.x + 4; x -= o.lam1) fronts.push([[x, o.y + 2], [x, y1 - 2]]);
      for (let x = o.xb + o.lam2 / 2; x < x1 - 4; x += o.lam2) fronts.push([[x, o.y + 2], [x, y1 - 2]]);
    } else {
      const p = o.lam1 / Math.sin(a1);
      for (let k = -40; k <= 40; k++) {
        const B = [o.xb, yo + k * p + p / 2];
        const s1 = dalgaKirpma(B, [-Math.sin(a1), Math.cos(a1)], o.x + 2, o.xb, o.y + 2, y1 - 2), s2 = dalgaKirpma(B, [-Math.sin(a2), Math.cos(a2)], o.xb, x1 - 2, o.y + 2, y1 - 2);
        if (s1) fronts.push(s1); if (s2) fronts.push(s2);
      }
    }
    for (const [A, B] of fronts) g += F.line(A[0], A[1], B[0], B[1], "acc");
    if (o.normal) g += F.dashed(o.xb - 44, yo, o.xb + 44, yo);
    if (o.ok) {
      const L = 34;
      const oc = o.okKalin ? "ln thick" : "ln", oh = o.okKalin ? 11 : 8;
      g += F.arrow(o.x + 16, yo, o.x + 16 + L * Math.cos(a1), yo + L * Math.sin(a1), oc, oh) + F.arrow(o.xb + 20, yo, o.xb + 20 + L * Math.cos(a2), yo + L * Math.sin(a2), oc, oh);
    }
    if (o.etKutu) { // bölge adları leğenin altında (dalga çizgilerine binmez)
      if (o.et1) g += F.text(o.x + 4, y1 + 14, o.et1, { a: "start", cls: "mut", halo: true });
      if (o.et2) g += F.text(x1 - 4, y1 + 14, o.et2, { a: "end", cls: "mut", halo: true });
    } else {
      if (o.et1) g += F.text(o.x + 8, y1 - 10, o.et1, { a: "start", cls: "mut", halo: true });
      if (o.et2) g += F.text(x1 - 8, y1 - 10, o.et2, { a: "end", cls: "mut", halo: true });
    }
    if (Math.abs(a1) < 1e-6) {
      if (o.lamEt1) g += F.dimH(o.xb - o.lam1 * 1.5, o.xb - o.lam1 * 0.5, o.y - 10, o.lamEt1, false, true);
      if (o.lamEt2) g += F.dimH(o.xb + o.lam2 * 0.5, o.xb + o.lam2 * 1.5, o.y - 10, o.lamEt2, false, true);
    } else {
      if (o.adAci1) g += F.text(o.xb - 56, yo - 12, o.adAci1, { cls: "mut", halo: true });
      if (o.adAci2) g += F.text(o.xb + 56, yo - 12, o.adAci2, { cls: "mut", halo: true });
    }
    return g;
  }
  // girisimKaynak(o): iki noktasal kaynağın dairesel dalgaları (ince halkalar) + girişim çizgileri: yapıcı (düz mavi, yol farkı kλ) ve yıkıcı (kesikli, (k+½)λ). İsteğe bağlı P noktası ve S₁P, S₂P çizgileri.
  //   o: {x, y, w, h (alan), s1: [x, y], s2: [x, y], lam (dalga boyu px), n (halka sayısı, 5), cizgi (true: yapıcı/yıkıcı çizgiler), P: [x, y, ad] (inceleme noktası), ad1, ad2 (kaynak etiketleri, "S_1"/"S_2")}
  function girisimKaynak(o) {
    const F = kendi(this), [ax, ay] = o.s1, [bx, by] = o.s2, d = Math.hypot(bx - ax, by - ay), ex = (bx - ax) / d, ey = (by - ay) / d, px = -ey, py = ex, mx = (ax + bx) / 2, my = (ay + by) / 2;
    const ic = (x, y) => x >= o.x && x <= o.x + o.w && y >= o.y && y <= o.y + o.h;
    const kes = (pts, cls) => { let run = [], s = ""; for (const p of pts) { if (ic(p[0], p[1])) run.push(p); else { if (run.length > 1) s += F.polyline(run, cls); run = []; } } return s + (run.length > 1 ? F.polyline(run, cls) : ""); };
    let g = F.rect(o.x, o.y, o.w, o.h, "ghost");
    for (const [cx, cy] of [o.s1, o.s2]) for (let k = 1; k <= (o.n || 5); k++) {
      const pts = []; for (let i = 0; i <= 120; i++) { const t = (2 * Math.PI * i) / 120; pts.push([cx + k * o.lam * Math.cos(t), cy + k * o.lam * Math.sin(t)]); }
      g += kes(pts, "thin");
    }
    if (o.cizgi) {
      const hip = (m, cls) => {
        const a = m / 2, b2 = d * d / 4 - a * a; if (b2 < 0) return "";
        const b = Math.sqrt(b2); let s = "";
        for (const sg of m === 0 ? [0] : [-1, 1]) {
          const pts = []; for (let u = -4; u <= 4; u += 0.05) { const xx = m === 0 ? 0 : sg * a * Math.cosh(u), yy = m === 0 ? u * 60 : b * Math.sinh(u); pts.push([mx + xx * ex + yy * px, my + xx * ey + yy * py]); }
          s += kes(pts, cls);
        }
        return s;
      };
      for (let k = 0; k * o.lam < d; k++) g += hip(k * o.lam, "acc");
      for (let k = 0; (k + 0.5) * o.lam < d; k++) g += hip((k + 0.5) * o.lam, "dash");
    }
    g += F.circle(ax, ay, 4, "obj") + F.circle(bx, by, 4, "obj");
    if (o.ad1) g += F.text(ax - 9, ay, o.ad1, { a: "end", cls: "b", halo: true });
    if (o.ad2) g += F.text(bx - 9, by, o.ad2, { a: "end", cls: "b", halo: true });
    if (o.P) {
      g += F.line(ax, ay, o.P[0], o.P[1], "dash") + F.line(bx, by, o.P[0], o.P[1], "dash") + F.dot(o.P[0], o.P[1], 3.5) + F.text(o.P[0] + 8, o.P[1] + 2, o.P[2] || "P", { a: "start", cls: "b", halo: true });
    }
    return g;
  }
  // profilNokta(o): yol profilinin sık örneklenmiş noktaları [[x, y], …]. o: {x0, x1, yb (taban y), h (yükseklik px), profil: "vadi" (U, uçlar h kadar yüksek) | "tepe" (orta tepe) | "rampa" (soldan rw genişliğinde iniş, sonra düz) |
  //   "cember" (soldan çeyrek çember, yarıçap h, sonra düz) | "ozel" (o.pts: [[x, y], …] kontrol noktaları, Catmull-Rom yumuşatma), rw (rampa genişliği)}
  function profilNokta(o) {
    const p = [], n = 160, xm = (o.x0 + o.x1) / 2, hw = (o.x1 - o.x0) / 2;
    if (o.profil === "ozel") {
      const P = o.pts;
      for (let i = 0; i < P.length - 1; i++) {
        const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
        for (let t = 0; t < 1; t += 0.05) {
          const t2 = t * t, t3 = t2 * t, q = (k) => 0.5 * (2 * b[k] + (-a[k] + c[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t3);
          p.push([q(0), q(1)]);
        }
      }
      p.push(P[P.length - 1]);
      return p;
    }
    for (let i = 0; i <= n; i++) {
      const x = o.x0 + ((o.x1 - o.x0) * i) / n, u = (x - xm) / hw;
      let y;
      if (o.profil === "tepe") y = o.yb - o.h * Math.exp(-((u * 1.9) ** 2));
      else if (o.profil === "rampa") { const rw = o.rw || 100; y = x < o.x0 + rw ? o.yb - o.h * (1 - (x - o.x0) / rw) : o.yb; }
      else if (o.profil === "cember") { const R = o.h, dx = x - o.x0; y = dx < R ? o.yb - R + Math.sqrt(Math.max(0, R * R - (R - dx) * (R - dx))) : o.yb; }
      else y = o.yb - o.h * u * u;
      p.push([x, y]);
    }
    return p;
  }
  // profilY(o, x): profilNokta(o)'nun x'teki yüksekliği (y px) — cisim/seviye yerleştirmek için.
  function profilY(o, x) {
    const p = profilNokta(o);
    for (let i = 1; i < p.length; i++) if (x <= p[i][0] || i === p.length - 1) { const [xa, ya] = p[i - 1], [xb, yb] = p[i]; return xb === xa ? yb : ya + ((yb - ya) * (x - xa)) / (xb - xa); }
    return p[0][1];
  }
  // kaykayYolu(o): eğri/rampa yolu (kaykay pisti, çukur, tepe, çeyrek çember) + yol üzerinde cisimler + seviye çizgileri/yükseklik ölçüleri (enerji korunumu).
  //   o: profilNokta seçenekleri + {nesne: [{x, tur: "top" | "kaykay" | "kisi", et, r = 7}] (yüzeye oturur), seviye: [{y (px), x1, x2, et}] (kesikli yatay çizgi, etiket sağ uçta),
  //       olcu: [{x, y1, y2, et}] (düşey ölçü; y1 üst, y2 alt), dolgu (false: altı boş)}
  function kaykayYolu(o) {
    const F = kendi(this), p = profilNokta(o);
    let g = o.dolgu === false ? "" : F.poly([...p, [o.x1, o.yb + 8], [o.x0, o.yb + 8]], "thead");
    g += F.polyline(p, "track") + F.ground(o.x0 - 4, o.x1 + 4, o.yb + 8);
    for (const s of o.seviye || []) g += F.dashed(s.x1, s.y, s.x2, s.y) + (s.et ? F.text(s.x2 + 4, s.y, s.et, { a: "start", cls: "mut", halo: true }) : "");
    for (const m of o.olcu || []) g += F.dimV(m.x, m.y1, m.y2, m.et, false, true);
    for (const c of o.nesne || []) {
      const y = profilY(o, c.x), rr = c.r || 7, tur = c.tur || "top";
      if (tur === "kaykay") { const ang = (Math.atan2(profilY(o, c.x + 3) - profilY(o, c.x - 3), 6) * 180) / Math.PI; g += `<g transform="rotate(${r(ang)} ${r(c.x)} ${r(y)})">${F.nesne("skate", c.x - 20, y - 24, 40, 24, "")}</g>` + (c.et ? F.text(c.x, y - 40, c.et, { halo: true }) : ""); }
      else if (tur === "kisi") g += F.kisi(c.x, y, 34, 1) + (c.et ? F.text(c.x, y - 44, c.et, { halo: true }) : "");
      else g += F.circle(c.x, y - rr - 1, rr) + (c.et ? F.text(c.x, y - 2 * rr - 10, c.et, { halo: true }) : "");
    }
    return g;
  }
  // yayAtici(o): duvara dayalı sıkıştırılmış yay + kütle + düz zemin (+ isteğe bağlı pürüzlü bölge ve sağda rampa). Enerji: yayın enerjisi → hız/yükseklik.
  //   o: {xW (duvar), yz (zemin y), xb (kütlenin sol kenarı, yay sıkışıkken), bw = 40, bh = 28, tur (f.nesne türü, "block"), ad (kütle etiketi), x2 (zemin sağ ucu),
  //       xDoga (yayın doğal boyundaki kütle sol kenarı: kesikli çizgi + sıkışma ölçüsü), xEt (sıkışma yazısı, örn. "x = 0,2 m"), purus: [xa, xb] (sürtünmeli bölge) , purusEt,
  //       rampa: {x (rampa dibi), L (taban px), aci (°), et (yükseklik etiketi)}}
  function yayAtici(o) {
    const F = kendi(this), bw = o.bw || 40, bh = o.bh || 28, ym = o.yz - bh / 2;
    let g = F.zemin("plain", o.xW, o.x2, o.yz) + F.duvar(o.xW, o.yz - bh - 16, o.yz, -1) + F.yayCiz(o.xW, ym, o.xb, ym, o.n || 8, 7);
    g += F.nesne(o.tur || "crate", o.xb, o.yz - bh, bw, bh, o.ad || "");
    if (o.xDoga != null) {
      g += F.dashed(o.xDoga, o.yz - bh - 20, o.xDoga, o.yz);
      if (o.xEt) g += F.dimH(o.xb, o.xDoga, o.yz - bh - 20, o.xEt, false, true);
    }
    if (o.purus) {
      for (let x = o.purus[0] + 3; x < o.purus[1]; x += 6) g += F.line(x, o.yz, x - 4, o.yz + 5, "ln");
      g += F.line(o.purus[0], o.yz + 2, o.purus[1], o.yz + 2, "ln thick") + (o.purusEt ? F.text((o.purus[0] + o.purus[1]) / 2, o.yz + 18, o.purusEt, { cls: "mut", halo: true }) : "");
    }
    if (o.rampa) {
      const q = o.rampa, H = q.L * Math.tan((q.aci * Math.PI) / 180);
      g += F.egikDuzlem({ x: q.x, yb: o.yz, L: q.L, aci: q.aci, aciEt: "" });
      if (q.et) g += F.dimV(q.x + q.L + 12, o.yz - H, o.yz, q.et, false, true);
    }
    return g;
  }
  // atisYorungesi(o): atış yörüngesi (parabol) + zemin; istenen noktalarda hız vektörü ve bileşenleri; menzil / yükseklik ölçüleri. Ölçekli: yörünge R (menzil) ve aci'dan çizilir.
  //   o: {x0, yb (zemin y), R (menzil px), aci (° ; 0 = yatay atış), h0 (başlangıç yüksekliği px; kule/uçurum), vek: [{t (0..1 yatay konum), tur: "v" | "bilesen" (v + vx + vy), et (v etiketi), etx, ety}],
  //       K = 40 (vx oku px; vy oku eğimle orantılı), nokta: [{t, et}], olcuR (menzil etiketi), olcuH (başlangıçtan tepe noktasına yükseklik etiketi), olcuH0 (kule yüksekliği etiketi), kule (false: kule/masa çizilmez; havada bırakılan cisim), adAci (açı etiketi), masa (true: kule yerine ayaklı masa çizer; varsayılan false)}
  function atisYorungesi(o) {
    const F = kendi(this), h0 = o.h0 || 0, ys = o.yb - h0, ta = Math.tan(((o.aci || 0) * Math.PI) / 180), c = h0 + o.R * ta, K = o.K || 40;
    const Y = (u) => ys - o.R * ta * u + c * u * u, X = (u) => o.x0 + o.R * u, S = (u) => (-o.R * ta + 2 * c * u) / o.R;
    let g = F.zemin("plain", o.x0 - 40, o.x0 + o.R + 40, o.yb);
    if (h0 > 0 && o.kule !== false) g += o.masa ? F.rect(o.x0 - 40, ys, 40, Math.min(5, h0 / 3), "obj") + F.line(o.x0 - 36, ys + Math.min(5, h0 / 3), o.x0 - 36, o.yb, "ln thick") + F.line(o.x0 - 4, ys + Math.min(5, h0 / 3), o.x0 - 4, o.yb, "ln thick") : F.rect(o.x0 - 34, ys, 34, h0, "obj");
    const pts = []; for (let i = 0; i <= 80; i++) pts.push([X(i / 80), Y(i / 80)]);
    g += F.polyline(pts, "plot") + F.dot(o.x0, ys, 3.5);
    for (const n of o.nokta || []) g += F.dot(X(n.t), Y(n.t), 3.5) + (n.et ? F.text(X(n.t) + 9, Y(n.t) - 9, n.et, { a: "start", halo: true }) : "");
    for (const v of o.vek || []) {
      const x = X(v.t), y = Y(v.t), s = S(v.t);
      g += F.dot(x, y, 3);
      if (v.tur === "bilesen") {
        g += F.arrow(x, y, x + K, y, "ln", 7) + (v.etx ? F.text(x + K + 4, y + (s > 0 ? 0 : 10), v.etx, { a: "start", cls: "mut", halo: true }) : "");
        if (Math.abs(s) > 0.02) g += F.arrow(x, y, x, y + K * s, "ln", 7) + (v.ety ? F.text(x - 6, y + (K * s) / 2, v.ety, { a: "end", cls: "mut", halo: true }) : "");
      }
      g += F.arrow(x, y, x + K, y + K * s, "acc", 8) + (v.et ? F.text(x + K + 5, y + K * s + (s > 0 ? 8 : -8), v.et, { a: "start", cls: "b", halo: true }) : "");
    }
    if (o.olcuR) g += F.dimH(o.x0, o.x0 + o.R, o.yb + 20, o.olcuR, true, true);
    if (o.olcuH0 && h0 > 0) g += F.dimV(o.x0 - 46, ys, o.yb, o.olcuH0, true, true);
    if (o.olcuH && ta > 0) { const yt = Y(0.5 * (o.R * ta) / c); g += F.dashed(o.x0 - 30, yt, X(0.5 * (o.R * ta) / c), yt) + F.dimV(o.x0 - 30, yt, ys, o.olcuH, true, true); }
    if (o.adAci && ta > 0) g += F.path(`M ${r(o.x0 + 30)} ${r(ys)} A 30 30 0 0 0 ${r(o.x0 + 30 * Math.cos(Math.atan(ta)))} ${r(ys - 30 * Math.sin(Math.atan(ta)))}`, "thin") + F.text(o.x0 + 48, ys - 8, o.adAci, { a: "start", cls: "mut", halo: true });
    return g;
  }
  // bagil(o): iki şeritli yolda araçlar, yaya/gözlemci ve hız okları (bağıl hareket, iki araç). Şerit 0 üstte, şerit 1 altta.
  //   o: {x1, x2, y0 (üst şerit tekerlek tabanı y), araclar: [{x (sol kenar), serit: 0 | 1, tur: "car" (varsayılan; f.car) | "bus", et (araç adı), v (hız etiketi), yon: 1 | −1, w = 46}],
  //       gozlemci: {x, et} (yol kenarında duran kişi), olcu: [{xa, xb, serit (0|1: ölçü satırı o şeridin altında), et}]}
  function bagil(o) {
    const F = kendi(this), y1 = o.y0 + 72;
    let g = F.line(o.x1, o.y0 - 34, o.x2, o.y0 - 34, "thin") + F.line(o.x1, y1 + 8, o.x2, y1 + 8, "thin") + F.dashed(o.x1, (o.y0 + y1) / 2 - 10, o.x2, (o.y0 + y1) / 2 - 10);
    for (const c of o.araclar) {
      const yb = c.serit ? y1 : o.y0, w = c.w || 46, L = 34, ya = yb - (c.tur !== "bus" && c.et ? 50 : 38);
      g += c.tur === "bus" ? F.rect(c.x, yb - 26, w, 22, "obj", 3) + F.circle(c.x + w * 0.22, yb - 2, 5) + F.circle(c.x + w * 0.78, yb - 2, 5) + (c.et ? F.text(c.x + w / 2, yb - 15, c.et, { halo: true }) : "") : F.car(c.x, yb, w, c.et);
      if (c.yon) g += F.arrow(c.x + w / 2 - c.yon * L / 2, ya, c.x + w / 2 + c.yon * L / 2, ya, "acc", 8);
      if (c.v) g += c.vSag ? F.text(c.x + w + 6, yb - 15, c.v, { cls: "b", a: "start", halo: true }) : F.text(c.x + w / 2, ya - 10, c.v, { cls: "b", halo: true }); // vSag: etiket aracın sağında (şerit ayırıcıya binmesin)
    }
    if (o.gozlemci) g += F.kisi(o.gozlemci.x, y1 + 8 + 38, 36, 1) + F.line(o.gozlemci.x - 14, y1 + 8 + 38, o.gozlemci.x + 14, y1 + 8 + 38, "thin") + (o.gozlemci.et ? F.text(o.gozlemci.x + 26, y1 + 8 + 24, o.gozlemci.et, { a: "start", halo: true }) : "");
    for (const m of o.olcu || []) g += F.dimH(m.xa, m.xb, (m.serit ? y1 : o.y0) + 14, m.et, true, true);
    return g;
  }
  // kapSekilleri(o): taban alanı aynı/farklı, şekli farklı kaplar yan yana, aynı sıvı seviyesi (hidrostatik basınç: P yalnız h ve ρ'ya bağlı).
  //   o: {x (ilk kabın sol kenarı), yb (taban y), h (kap yüksekliği px), kaplar: [{sekil: "silindir" | "koni" (üst dar) | "ters" (üst geniş) | "boyun" (dar boyunlu), w (taban genişliği px, 60), et (altta ad)}],
  //       bosluk = 26, sv = 0.8 (sıvı seviyesi, kap yüksekliğinin oranı), cls = "liq", seviye (true: ortak kesikli seviye çizgisi + seviyeEt), seviyeEt, derinlik: {et} (soldaki kabın seviyeden tabanına dimV)}
  function kapSekilleri(o) {
    const F = kendi(this), sv = o.sv != null ? o.sv : 0.8, gap = o.bosluk || 26, cls = o.cls || "liq";
    const SH = { silindir: [[0, 0], [0, 1]], koni: [[0, 0], [0.3, 1]], ters: [[0.3, 0], [0, 1]], boyun: [[0, 0], [0, 0.45], [0.325, 0.6], [0.325, 1]] };
    let g = "", x = o.x, xEnd = 0;
    for (const k of o.kaplar) {
      const w = k.w || 60, L = SH[k.sekil || "silindir"], P = (q) => [x + q[0] * w, o.yb - q[1] * o.h], M = (q) => [x + (1 - q[0]) * w, o.yb - q[1] * o.h];
      const cut = [];
      for (let i = 0; i < L.length; i++) {
        if (L[i][1] <= sv) cut.push(L[i]);
        if (i + 1 < L.length && L[i][1] < sv && L[i + 1][1] > sv) { const t = (sv - L[i][1]) / (L[i + 1][1] - L[i][1]); cut.push([L[i][0] + t * (L[i + 1][0] - L[i][0]), sv]); }
      }
      g += F.poly([...cut.map(P), ...cut.slice().reverse().map(M)], cls) + F.line(...P(cut[cut.length - 1]), ...M(cut[cut.length - 1]), "liq-edge");
      g += F.polyline([...L.slice().reverse().map(P), ...L.map(M)], "ln thick");
      if (k.et) g += F.text(x + w / 2, o.yb + 16, k.et, { cls: "mut", halo: true });
      xEnd = x + w; x += w + gap;
    }
    const ys = o.yb - sv * o.h;
    if (o.seviye) g += F.dashed(o.x - 10, ys, xEnd + 10, ys) + (o.seviyeEt ? F.text(xEnd + 14, ys, o.seviyeEt, { a: "start", cls: "mut", halo: true }) : "");
    if (o.derinlik) g += F.dimV(o.x - 12, ys, o.yb, o.derinlik.et, true, true);
    return g + F.ground(o.x - 18, xEnd + 18, o.yb);
  }
  Object.assign(root.QB_FIG, { kaldirac, elArabasi, cubukIp, arabaDizisi, onceSonra, ipAtmasi, suDalgaLegeni, girisimKaynak, profilY, kaykayYolu, yayAtici, atisYorungesi, bagil, kapSekilleri });
})(typeof globalThis !== "undefined" ? globalThis : this);

// --- Dalga: kırınım ve iki kaynaklı girişim sahneleri (12. sınıf, aile33) ---
(function (root) {
  "use strict";
  const F0 = () => root.QB_FIG;
  const kendi = (self) => (self && self.svg ? self : F0());
  const r1 = (x) => Math.round(x * 10) / 10;
  // kaynak simgesi (üstten görünüş, sağa yayın): tur "lazer" | "lamba" | "hoparlor" | "verici" | "uretec" (su dalgası üreteci çubuğu, boy h2)
  function kaynakSimge(F, tur, x, y, h2) {
    switch (tur) {
      case "lazer": return F.rect(x - 30, y - 9, 34, 18, "obj", 3) + F.rect(x + 4, y - 4, 5, 8, "obj", 1);
      case "lamba": return F.ampul(x - 18, y, 11) + F.rect(x - 2, y - 10, 10, 20, "obj", 2) + F.line(x + 8, y - 3, x + 8, y + 3, "ln thick");
      case "hoparlor": return F.rect(x - 22, y - 9, 10, 18, "obj", 2) + F.poly([[x - 12, y - 6], [x + 2, y - 15], [x + 2, y + 15], [x - 12, y + 6]], "obj");
      case "verici": return F.rect(x - 26, y - 7, 14, 14, "obj", 2) + F.poly([[x - 12, y - 5], [x + 4, y - 15], [x + 4, y + 15], [x - 12, y + 5]], "obj");
      case "uretec": return F.line(x, y - h2, x, y + h2, "ln thick") + F.rect(x - 10, y - h2 - 14, 20, 10, "obj", 2) + F.line(x, y - h2 - 4, x, y - h2);
      default: return "";
    }
  }
  // kirinimDuzenek(o): kırınım düzeneği üstten görünüş — solda kaynak, gelen düzlem dalga cepheleri, engel (tek yarık / kapı aralığı / kırınım ağı / çubuk dizisi),
  //   engelden çıkan kırınım doğrultuları (merkez doğrusuna göre ±açı), açı yayı, isteğe bağlı perde.
  //   o: {x1, x2 (sahne yatay sınırları), ytop (ışın kırpma üst sınırı), yc (merkez doğrusu), xk (kaynak ağzı), kaynak (kaynakSimge türü), kaynakEt (kaynağın altına),
  //       lamPx (gelen cephe aralığı px; 0 → cephe yok, yalnız ışın), xb (engel), engel: "yarik" | "kapi" | "ag" | "cubuk", ny (engelin yarı boyu), aPx (açıklık, yarik/kapi), dPx (aralık, ag/cubuk),
  //       engelEt (engelin üstüne ad; engelEtAlt: true → altına), aEt (açıklık ölçüsü etiketi, solda), isinlar: [{aci (°), et (uçta etiket), cift (true: alt simetriği de)}], aciEt (ilk ışının açı yayı etiketi),
  //       merkez (true: kesikli merkez doğrusu), perde (perde x'i), perdeEt, kirinimArk (engelden sonra çizilecek dairesel cephe sayısı; lamPx aralıkla), arkYari (true: cepheler yalnız merkez doğrusunun altında)}
  function kirinimDuzenek(o) {
    const F = kendi(this), yc = o.yc, xb = o.xb, ny = o.ny || 70, x2 = o.perde || o.x2;
    let g = kaynakSimge(F, o.kaynak, o.xk, yc, ny * 0.8);
    if (o.kaynakEt) g += F.text(o.xk - 12, yc + (o.kaynak === "uretec" ? ny * 0.8 + 14 : o.lamPx && o.kaynak !== "lazer" ? ny * 0.55 + 12 : 26), o.kaynakEt, { cls: "mut", halo: true, size: 11 });
    // gelen dalga
    const xs0 = o.xk + 14;
    if (o.lamPx) {
      const hh = o.kaynak === "lazer" ? 12 : o.kaynak === "uretec" ? ny * 0.8 : ny * 0.55;
      for (let x = xs0; x < xb - 3; x += o.lamPx) g += F.line(x, yc - hh, x, yc + hh, "thin");
    }
    if (o.kaynak === "lazer" || o.kaynak === "lamba") g += F.line(o.xk + 10, yc, xb, yc, "acc");
    // engel
    const ust = yc - ny, alt = yc + ny;
    if (o.engel === "yarik" || o.engel === "kapi") {
      const a2 = (o.aPx || 8) / 2;
      if (o.engel === "kapi") g += F.rect(xb - 4, ust, 8, ny - a2, "obj") + F.rect(xb - 4, yc + a2, 8, ny - a2, "obj");
      else g += F.line(xb, ust, xb, yc - a2, "ln thick") + F.line(xb, yc + a2, xb, alt, "ln thick");
      if (o.aEt) g += F.dimV(xb - 12, yc - a2, yc + a2, o.aEt, true, true);
    } else if (o.engel === "ag") {
      const d = Math.max(3, o.dPx || 6);
      for (let y = yc - Math.floor(ny / d) * d; y <= alt - d * 0.4; y += d) g += F.line(xb, y + d * 0.3, xb, y + d, "ln thick");
    } else if (o.engel === "cubuk") {
      const d = Math.max(6, o.dPx || 12);
      for (let k = -Math.floor(ny / d); k * d <= ny; k++) g += F.circle(xb, yc + k * d, 2.6, "dot");
    }
    if (o.engelEt) g += F.text(xb, o.engelEtAlt ? alt + 12 : ust - 10, o.engelEt, { cls: "mut", halo: true, size: 11 });
    // engelden sonraki dairesel cepheler
    if (o.kirinimArk && o.lamPx) for (let k = 1; k <= o.kirinimArk; k++) {
      const R = k * o.lamPx, A = Math.min(80, 30 + 6 * k) * Math.PI / 180, y0 = o.arkYari ? yc : yc - R * Math.sin(A), x0 = o.arkYari ? xb + R : xb + R * Math.cos(A);
      g += F.path(`M ${r1(x0)} ${r1(y0)} A ${r1(R)} ${r1(R)} 0 0 1 ${r1(xb + R * Math.cos(A))} ${r1(yc + R * Math.sin(A))}`, "thin");
    }
    if (o.merkez) g += F.dashed(xb, yc, x2, yc);
    if (o.perde) g += F.line(o.perde, ust, o.perde, alt, "screen") + (o.perdeEt ? F.text(o.perde, alt + 12, o.perdeEt, { cls: "mut", halo: true, size: 11 }) : "");
    // kırınım doğrultuları
    const ytop = o.ytop ?? ust - 6;
    (o.isinlar || []).forEach((is, i) => {
      const a = (is.aci * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      const R = Math.min((x2 - xb) / c, s > 1e-6 ? (yc - ytop) / s : 1e9);
      for (const sg of is.cift ? [-1, 1] : [-1]) g += F.arrow(xb, yc, xb + R * c, yc + sg * R * s, "acc", 7);
      if (is.et) { // sağ kenara varan ışın: etiket ucun sol üstüne; üst sınıra varan: ucun üstüne
        const ex = xb + R * c, ey = yc - R * s, sagda = ex > x2 - 2;
        g += F.text(sagda ? ex - 6 : ex, ey - 10, is.et, { a: sagda ? "end" : "middle", halo: true, size: 11 });
      }
      if (i === 0 && o.aciEt) {
        const rA = o.aciR || 34;
        g += F.path(`M ${r1(xb + rA)} ${r1(yc)} A ${rA} ${rA} 0 0 0 ${r1(xb + rA * c)} ${r1(yc - rA * s)}`, "thin");
        if (is.aci < 20) g += F.text(xb + rA + 8, yc - (rA + 8) * Math.tan(a) - 11, o.aciEt, { a: "start", halo: true, size: 12 }); // dar açı: ışının üstüne
        else { // kama içinde başka ışın varsa etiket ikisinin arasına
          const ic = Math.max(0, ...(o.isinlar || []).filter((j) => j.aci < is.aci).map((j) => (j.aci * Math.PI) / 180)), ae = (a + ic) / 2;
          g += F.text(xb + (rA + 11) * Math.cos(ae), yc - (rA + 11) * Math.sin(ae), o.aciEt, { halo: true, size: 12 });
        }
      }
    });
    return g;
  }
  // yansimaAgi(o): yansıtıcı kırınım ağı (CD/DVD yüzeyi) yandan görünüş — üstte lazer dik iner, yüzeydeki izler (ölçekli aralık) ağ gibi davranır, yansıyan mertebe ışınları normalle ±açı yapar.
  //   o: {x1, x2, y0 (yüzey), xc (gelme noktası), ytop, dPx (iz aralığı px), yuzeyEt (yüzeyin altına), lazerEt, isinlar: [{aci, et, cift}], aciEt, dEt (iz aralığı etiketi)}
  function yansimaAgi(o) {
    const F = kendi(this), y0 = o.y0, xc = o.xc, d = Math.max(4, o.dPx || 8), ytop = o.ytop ?? 20;
    let g = F.rect(o.x1, y0, o.x2 - o.x1, 12, "obj");
    for (let x = o.x1 + d / 2; x < o.x2 - 2; x += d) g += F.line(x, y0 + 1, x, y0 + 7, "thin");
    if (o.yuzeyEt) g += F.text((o.x1 + o.x2) / 2, y0 + 24, o.yuzeyEt, { cls: "mut", halo: true, size: 11 });
    if (o.dEt) g += F.text(o.x2 - 4, y0 - 10, o.dEt, { a: "end", cls: "mut", halo: true, size: 11 });
    g += F.rect(xc - 9, ytop, 18, 30, "obj", 3) + F.arrow(xc, ytop + 30, xc, y0, "acc", 7);
    if (o.lazerEt) g += F.text(xc - 14, ytop + 15, o.lazerEt, { a: "end", cls: "mut", halo: true, size: 11 });
    (o.isinlar || []).forEach((is, i) => {
      const a = (is.aci * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      const R = Math.min((y0 - ytop) / c, s > 1e-6 ? (Math.min(xc - o.x1, o.x2 - xc) - 4) / s : 1e9);
      for (const sg of is.cift ? [-1, 1] : [1]) g += F.arrow(xc, y0, xc + sg * R * s, y0 - R * c, "acc", 7);
      if (is.et) { const ex = xc + R * s, ey = y0 - R * c, sagda = ex > o.x2 - 40; g += F.text(sagda ? ex - 6 : ex + 6, sagda ? ey - 10 : ey + 4, is.et, { a: sagda ? "end" : "start", halo: true, size: 11 }); }
      if (i === 0 && o.aciEt) {
        const rA = o.aciR || 40;
        g += F.dashed(xc, y0, xc, y0 - rA - 8);
        g += F.path(`M ${r1(xc)} ${r1(y0 - rA)} A ${rA} ${rA} 0 0 1 ${r1(xc + rA * s)} ${r1(y0 - rA * c)}`, "thin");
        g += F.text(xc + (rA + 11) * Math.sin(a / 2), y0 - (rA + 11) * Math.cos(a / 2), o.aciEt, { halo: true, size: 12 });
      }
    });
    return g;
  }
  // ciftKaynakSahne(o): iki noktasal kaynak üstten görünüş — yatay S₁S₂ (y = ys), isteğe bağlı ölçekli dairesel cepheler, kaynak türü simgesi, d ölçüsü, P noktası ve uzaklık etiketleri,
  //   P'den geçen girişim çizgisi (hiperbol kolu) ve kesikli orta dikme.
  //   o: {x, y, w, h (alan), xm (orta), ys (kaynak y'si), dPx (kaynak arası px), lamPx (cephe aralığı; 0 → cephe yok), n (halka sayısı), tur: "su" | "uc" | "hoparlor" | "anten",
  //       ad1, ad2 (kaynakların dış yanında), dEt (d ölçüsü etiketi, kaynakların altına), altEt (alt yazı), uzak: {r1, r2, d} (P için gerçek uzaklıklar; d verilmezse çizim için seçilir), P (ad), et1, et2 (PS₁, PS₂ etiketleri),
  //       cizgi (true: P'den geçen girişim çizgisi), orta (true: orta dikme), yuru (true: orta dikmeden P'ye yürüme oku), su (true: su zemini), fazEt: [et1, et2] (kaynakların yanına faz işareti)}
  function ciftKaynakSahne(o) {
    const F = kendi(this), xm = o.xm ?? o.x + o.w / 2, ys = o.ys;
    let dPx = o.dPx || 160, P = null;
    if (o.uzak) {
      const { r1: a, r2: b } = o.uzak, D = Math.abs(b - a);
      const d = o.uzak.d || Math.min(0.92 * (a + b), Math.max(1.5 * D, 0.5 * (a + b)));
      const k = Math.min((ys - o.y - 18) / Math.max(a, b), (o.w - 30) / d);
      dPx = d * k;
      const xp = (a * a - b * b + d * d) / (2 * d), yp = Math.sqrt(Math.max(0, a * a - xp * xp));
      P = [xm - dPx / 2 + xp * k, ys - yp * k];
    }
    const s1 = [xm - dPx / 2, ys], s2 = [xm + dPx / 2, ys];
    let g = o.su || o.tur === "su" ? F.rect(o.x, o.y, o.w, o.h, "liq") : "";
    if (o.lamPx) g += F.girisimKaynak({ x: o.x, y: o.y, w: o.w, h: ys - o.y, s1, s2, lam: o.lamPx, n: o.n || 6, cizgi: false }) + F.rect(o.x, o.y, o.w, o.h, "ghost"); // cepheler kaynakların önünde (üst yarı)
    else g += F.rect(o.x, o.y, o.w, o.h, "ghost") + F.circle(s1[0], ys, 4, "obj") + F.circle(s2[0], ys, 4, "obj");
    for (const [sx] of [s1, s2]) {
      if (o.tur === "hoparlor") g += F.rect(sx - 8, ys + 5, 16, 9, "obj", 2) + F.poly([[sx - 5, ys + 5], [sx - 9, ys - 3], [sx + 9, ys - 3], [sx + 5, ys + 5]], "obj");
      else if (o.tur === "anten") g += F.line(sx, ys, sx, ys + 16) + F.line(sx - 6, ys + 16, sx + 6, ys + 16, "ln thick") + F.line(sx - 5, ys - 4, sx + 5, ys - 4, "thin");
      else if (o.tur === "uc") g += F.line(sx, ys, sx, ys + 14, "ln thick");
    }
    if (o.ad1) g += F.text(s1[0] - 12, ys + 10, o.ad1, { a: "end", cls: "b", halo: true });
    if (o.ad2) g += F.text(s2[0] + 12, ys + 10, o.ad2, { a: "start", cls: "b", halo: true });
    if (o.fazEt) { g += F.text(s1[0] + 10, ys + 10, o.fazEt[0], { a: "start", cls: "b", halo: true, size: 12 }); g += F.text(s2[0] - 10, ys + 10, o.fazEt[1], { a: "end", cls: "b", halo: true, size: 12 }); }
    if (o.dEt) g += F.dimH(s1[0], s2[0], ys + 26, o.dEt, true, true);
    if (o.orta) g += F.dashed(xm, ys, xm, o.y + 4);
    const engel = []; // P etiketinin kaçınacağı doğru parçaları
    if (P) engel.push([s1, P], [s2, P]);
    if (P && o.orta) engel.push([[xm, ys], [xm, o.y + 4]]);
    if (P && o.yuru) engel.push([[xm, P[1]], P]);
    if (P && o.cizgi) {
      const Dp = Math.hypot(P[0] - s2[0], P[1] - ys) - Math.hypot(P[0] - s1[0], P[1] - ys); // P'den geçen çizginin piksel yol farkı
      const ah = Dp / 2, bh = Math.sqrt(Math.max(0, dPx * dPx / 4 - ah * ah)), pts = [];
      for (let u = 0; u <= 4; u += 0.04) { const X = xm - ah * Math.cosh(u), Y = ys - bh * Math.sinh(u); if (Y < o.y || X < o.x || X > o.x + o.w) break; pts.push([X, Y]); }
      if (pts.length > 1) { g += F.polyline(pts, "acc"); for (let i = 1; i < pts.length; i++) engel.push([pts[i - 1], pts[i]]); }
    }
    if (P) {
      g += F.dashed(s1[0], ys, P[0], P[1]) + F.dashed(s2[0], ys, P[0], P[1]) + F.dot(P[0], P[1], 3.5) + F.text(...etiketYeri(P, engel), o.P || "P", { cls: "b", halo: true });
      const m1 = [(s1[0] + P[0]) / 2, (ys + P[1]) / 2], m2 = [(s2[0] + P[0]) / 2, (ys + P[1]) / 2];
      if (o.et1) g += F.text(m1[0] - 8, m1[1], o.et1, { a: "end", halo: true, size: 11 });
      if (o.et2) g += F.text(m2[0] + 8, m2[1], o.et2, { a: "start", halo: true, size: 11 });
    }
    if (P && o.yuru) g += F.arrow(xm, P[1], P[0] + (P[0] < xm ? 8 : -8), P[1], "ln", 7);
    if (o.altEt) g += F.text(o.x + o.w / 2, o.y + o.h + 13, o.altEt, { cls: "mut", halo: true, size: 11 });
    return g;
  }
  // P etiketi için 8 aday yerden doğru parçalarına en uzak olanı (kutu ≈ 10×14 px)
  function etiketYeri(P, engel) {
    const uzak = (q, [A, B]) => { const dx = B[0] - A[0], dy = B[1] - A[1], L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((q[0] - A[0]) * dx + (q[1] - A[1]) * dy) / L)); return Math.hypot(q[0] - A[0] - t * dx, q[1] - A[1] - t * dy); };
    let en = null;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4 - Math.PI / 2, q = [P[0] + 13 * Math.cos(a), P[1] + 12 * Math.sin(a)];
      const m = Math.min(...[[-5, -7], [5, -7], [-5, 7], [5, 7], [0, 0]].map(([u, v]) => Math.min(...engel.map((e) => uzak([q[0] + u, q[1] + v], e)))));
      if (!en || m > en[0] + 0.5) en = [m, q];
    }
    return en[1];
  }
  Object.assign(root.QB_FIG, { kirinimDuzenek, yansimaAgi, ciftKaynakSahne });
})(typeof globalThis !== "undefined" ? globalThis : this);

// --- Basınç sahneleri (aile45, #91): üç ayaklı sehpa, kaşe, tıpalı kap / tekne / su kulesi, çok serili grafik ---
(function (root) {
  "use strict";
  const F0 = () => root.QB_FIG;
  const kendi = (self) => (self && self.svg ? self : F0());

  // ucAyak(cx, yb, o): yandan üç ayaklı sehpa (tripod); ayak uçları yb'de (sol, orta, sağ), tepe tablası (cx, yb − H).
  //   o: {H = 90, yayil = 40 (dış ayak ucunun cx'e uzaklığı px), kamera (true: tablada fotoğraf makinesi)}. Ayak uçlarında 8 px pabuç (temas yüzeyi).
  function ucAyak(cx, yb, o = {}) {
    const F = kendi(this), H = o.H || 90, a = o.yayil || 40, yt = yb - H;
    let g = F.line(cx - 4, yt + 7, cx - a, yb - 3, "ln thick") + F.line(cx + 4, yt + 7, cx + a, yb - 3, "ln thick") + F.line(cx, yt + 7, cx + a * 0.3, yb - 3, "ln thick");
    for (const x of [cx - a, cx + a * 0.3, cx + a]) g += F.rect(x - 4, yb - 3, 8, 3, "obj", 1);
    g += F.rect(cx - 10, yt, 20, 7, "obj", 2);
    if (o.kamera) g += F.rect(cx - 21, yt - 24, 42, 24, "obj", 3) + F.rect(cx - 15, yt - 30, 12, 6, "obj", 1) + F.circle(cx + 3, yt - 12, 8, "obj") + F.circle(cx + 3, yt - 12, 4, "obj");
    return g;
  }

  // kase(cx, yb, o): masadaki kâğıda dayanan kaşe (mühür): kauçuk yüz (genişlik w, kâğıda değen yüzey) + gövde + sap + topuz; kâğıt üst yüzü yb.
  //   o: {w = 50, kagit = true (altta kâğıt şeridi)}
  function kase(cx, yb, o = {}) {
    const F = kendi(this), w = o.w || 50;
    let g = o.kagit !== false ? F.rect(cx - w / 2 - 28, yb, w + 56, 3, "thin") : "";
    return g + F.rect(cx - w / 2, yb - 5, w, 5, "liq3") + F.rect(cx - w / 2 - 3, yb - 18, w + 6, 13, "obj", 2) + F.rect(cx - 5, yb - 46, 10, 28, "obj", 2) + F.circle(cx, yb - 55, 10, "obj");
  }

  // tipaSahne(o): sıvının tıpaya/vanaya uyguladığı kuvvet sahneleri (etiketler çağıranda). o.tur:
  //   "kap"  : üstü açık kap, sol üst (x, y), w × h, sıvı yüksekliği lh px (cls = "liq"); o.kuvet: köşeleri yuvarlak küvet + iki ayak.
  //   "tekne": su yüzeyi y, su bölgesi x..x+w, derinliği h; ortası cx'te gövde kesiti (genişlik gw = 120), gövde altı su yüzeyinin dalma px altında, güverte 22 px üstünde.
  //   "kule" : su deposu (sol üst x, y; w × h; sıvı lh) iki ayak üstünde; tabandan inen boru zeminde (yb) sağa döner, xv'de vana (çember + kol).
  //   o.tipalar (kap, tekne): [{yer: "taban" | "sag", u (taban: kabın solundan px; sag: tabandan yukarı px), b = 12 (tıpa boyu px)}]: duvara oturan takoz.
  function tipaSahne(o) {
    const F = kendi(this), cls = o.cls || "liq";
    const tipa = (yer, px, py, b) => yer === "sag"
      ? F.poly([[px - 3, py - b / 2], [px - 3, py + b / 2], [px + 7, py + b / 2 - 2], [px + 7, py - b / 2 + 2]], "obj")
      : F.poly([[px - b / 2, py - 3], [px + b / 2, py - 3], [px + b / 2 - 2, py + 7], [px - b / 2 + 2, py + 7]], "obj");
    let g = "";
    if (o.tur === "tekne") {
      const cx = o.cx, gw = o.gw || 120, yb = o.y + o.dalma;
      g += F.rect(o.x, o.y, o.w, o.h, cls) + F.line(o.x, o.y, o.x + o.w, o.y, "liq-edge");
      g += F.poly([[cx - gw / 2 - 14, o.y - 22], [cx + gw / 2 + 14, o.y - 22], [cx + gw / 2, yb], [cx - gw / 2, yb]], "obj");
      g += F.line(cx - gw / 2 - 6, o.y - 14, cx + gw / 2 + 6, o.y - 14, "thin");
      for (const t of o.tipalar || []) g += tipa("taban", cx - gw / 2 + t.u, yb, t.b || 12);
      return g;
    }
    if (o.tur === "kule") {
      const xb = o.x + o.w / 2, yt = o.y + o.h;
      g += F.rect(o.x, yt - o.lh, o.w, o.lh, cls) + F.line(o.x, yt - o.lh, o.x + o.w, yt - o.lh, "liq-edge") + F.rect(o.x, o.y, o.w, o.h, "ln thick");
      g += F.line(o.x + 8, yt, o.x + 2, o.yb, "ln thick") + F.line(o.x + o.w - 8, yt, o.x + o.w - 2, o.yb, "ln thick");
      g += F.polyline([[xb, yt], [xb, o.yb - 9], [o.xv - 7, o.yb - 9]], "ln thick") + F.circle(o.xv, o.yb - 9, 7, "obj") + F.line(o.xv, o.yb - 16, o.xv, o.yb - 26, "ln thick") + F.line(o.xv - 7, o.yb - 26, o.xv + 7, o.yb - 26, "ln thick");
      g += F.line(o.xv + 7, o.yb - 9, o.xv + 16, o.yb - 9, "ln thick");
      return g + F.ground(o.x - 14, o.xv + 30, o.yb);
    }
    const yb = o.y + o.h, R = o.kuvet ? 14 : 0;
    g += o.kuvet ? F.path(`M${o.x},${yb - o.lh} L${o.x},${yb - R} Q${o.x},${yb} ${o.x + R},${yb} L${o.x + o.w - R},${yb} Q${o.x + o.w},${yb} ${o.x + o.w},${yb - R} L${o.x + o.w},${yb - o.lh} Z`, cls)
      : F.rect(o.x, yb - o.lh, o.w, o.lh, cls);
    g += F.line(o.x, yb - o.lh, o.x + o.w, yb - o.lh, "liq-edge");
    g += o.kuvet ? F.path(`M${o.x - 6},${o.y} L${o.x},${o.y} L${o.x},${yb - R} Q${o.x},${yb} ${o.x + R},${yb} L${o.x + o.w - R},${yb} Q${o.x + o.w},${yb} ${o.x + o.w},${yb - R} L${o.x + o.w},${o.y} L${o.x + o.w + 6},${o.y}`, "ln thick") +
      F.rect(o.x + 14, yb + 1, 10, 8, "obj", 2) + F.rect(o.x + o.w - 24, yb + 1, 10, 8, "obj", 2)
      : F.polyline([[o.x, o.y], [o.x, yb], [o.x + o.w, yb], [o.x + o.w, o.y]], "ln thick");
    for (const t of o.tipalar || []) g += t.yer === "sag" ? tipa("sag", o.x + o.w, yb - t.u, t.b || 12) : tipa("taban", o.x + t.u, yb, t.b || 12);
    return g;
  }

  // cokluGrafik(o): graph(o) ile aynı eksenler + ek seriler. o.seriler: [{pts}] (veri koordinatında);
  //   etiketler: o.etler: [{et, x, y (veri koordinatı), dx = 6, dy = 0, a = "start"}]; o.noktalar: [[x, y]] veri noktası işaretleri.
  function cokluGrafik(o) {
    const F = kendi(this), ymin = o.ymin ?? 0, X = (t) => o.x + (t / o.xmax) * o.w, Y = (v) => o.y + o.h - ((v - ymin) / (o.ymax - ymin)) * o.h;
    let g = F.graph(o);
    for (const s of o.seriler || []) g += F.polyline(s.pts.map(([t, v]) => [X(t), Y(v)]), "plot");
    for (const p of o.noktalar || []) g += F.dot(X(p[0]), Y(p[1]), 3);
    for (const e of o.etler || []) g += F.text(X(e.x) + (e.dx ?? 6), Y(e.y) + (e.dy || 0), e.et, { a: e.a || "start", halo: true, size: 12 });
    return g;
  }

  Object.assign(root.QB_FIG, { ucAyak, kase, tipaSahne, cokluGrafik });
})(typeof globalThis !== "undefined" ? globalThis : this);

// --- Matematik geometri sahneleri (#221): noktalarla çizilen düzlem şekilleri ve katı cisimler ---
(function (root) {
  "use strict";
  const F0 = () => root.QB_FIG;
  const kendi = (self) => (self && self.svg ? self : F0());
  const r = (x) => Math.round(x * 10) / 10;
  const birim = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };

  // geoSahne(o): matematik koordinatlarında (y yukarı) verilen noktalardan, kutuya 1:1 ölçekle sığdırılmış düzlem şekli çizer.
  //   o.noktalar: { A: [x, y], … }  (adı "_" ile başlayan nokta yazılmaz)
  //   o.dolgu: [["A", "B", "C"] | { p: [...], cls: "liq" }, …] dolgulu çokgenler; o.ust: aynısı, çember ve dilimlerin üstüne; o.kenarlar: [["A", "B"] | { s: ["A", "D"], kesik: true }]
  //   o.cemberler: [{ m: "O", r, dolgu }] (r matematik biriminde); o.dilimler / o.yaylar: [{ m: "O", r, a1, a2 (derece) }]
  //   o.etiket: [{ s: ["A", "B"], et: "5 cm", taraf: 1 | -1 }] kenar ortasına, şeklin dışına doğru
  //   o.acilar: [{ k: ["B", "A", "C"], et: "40°", dik, r }] A köşesinde BAC açısı (yay + yazı ya da dik açı imi)
  //   o.esit: [{ s: ["A", "B"], n: 1 }] eşitlik çentikleri; o.isaret: ["O", "D"] nokta imi
  //   o.konum: { A: [dx, dy] } nokta adının kaydırması (px); o.eksen: { xmin, xmax, ymin, ymax } koordinat eksenleri
  //   o.yazi: [{ p: [x, y] (matematik), et, cls }] serbest yazı; o.w, o.h (px, varsayılan 300 × 210), o.pad (30)
  function geoSahne(o) {
    const F = kendi(this);
    const W = o.w || 300, H = o.h || 210, pad = o.pad || 30;
    const P = o.noktalar || {};
    const xs = [], ys = [];
    for (const k in P) { xs.push(P[k][0]); ys.push(P[k][1]); }
    for (const c of o.cemberler || []) { const [cx, cy] = P[c.m]; xs.push(cx - c.r, cx + c.r); ys.push(cy - c.r, cy + c.r); }
    if (o.eksen) { xs.push(o.eksen.xmin, o.eksen.xmax); ys.push(o.eksen.ymin, o.eksen.ymax); }
    for (const y of [...(o.yaylar || []), ...(o.dilimler || [])]) {
      const [cx, cy] = P[y.m];
      for (let t = y.a1; t <= y.a2 + 1e-9; t += Math.max(1, (y.a2 - y.a1) / 36)) { xs.push(cx + y.r * Math.cos((t * Math.PI) / 180)); ys.push(cy + y.r * Math.sin((t * Math.PI) / 180)); }
    }
    for (const y of o.yazi || []) { xs.push(y.p[0]); ys.push(y.p[1]); }
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const sc = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 - y0 || 1));
    const ox = (W - sc * (x1 - x0)) / 2 - sc * x0, oy = (H + sc * (y1 - y0)) / 2 + sc * y0;
    const X = (p) => [ox + sc * p[0], oy - sc * p[1]];
    const Q = {};
    for (const k in P) Q[k] = X(P[k]);
    const adlar = Object.keys(Q).filter((k) => k[0] !== "_");
    const merkez = (() => { const ks = Object.keys(Q); let a = 0, b = 0; for (const k of ks) { a += Q[k][0]; b += Q[k][1]; } return [a / ks.length, b / ks.length]; })();
    const s = F.svg(W, H, o.aria);
    if (o.eksen) {
      const [ax0, ay] = X([o.eksen.xmin, 0]), [ax1] = X([o.eksen.xmax, 0]);
      const [axx, by0] = X([0, o.eksen.ymin]), [, by1] = X([0, o.eksen.ymax]);
      s.add(F.arrow(ax0, ay, ax1 + 10, ay, "thin", 7), F.arrow(axx, by0, axx, by1 - 10, "thin", 7));
      s.add(F.text(ax1 + 8, ay + 12, "x", { cls: "mut" }), F.text(axx - 10, by1 - 8, "y", { cls: "mut" }));
    }
    const dp = (d) => (Array.isArray(d) ? d : d.p);
    for (const d of o.dolgu || []) s.add(F.poly(dp(d).map((k) => Q[k]), Array.isArray(d) ? "obj" : d.cls || "obj"));
    for (const c of o.cemberler || []) { const [cx, cy] = Q[c.m]; s.add(F.circle(cx, cy, c.r * sc, c.cls || (c.dolgu ? "obj" : "ln"))); }
    // Yay ve daire dilimi: a1 → a2 derece (matematik yönü, saat yönünün tersine)
    const yayYol = (y, dilim) => {
      const [cx, cy] = Q[y.m], R = y.r * sc, t1 = (y.a1 * Math.PI) / 180, t2 = (y.a2 * Math.PI) / 180;
      const p1 = [cx + R * Math.cos(t1), cy - R * Math.sin(t1)], p2 = [cx + R * Math.cos(t2), cy - R * Math.sin(t2)];
      const fark = ((y.a2 - y.a1) % 360 + 360) % 360, buyuk = fark > 180 ? 1 : 0;
      const yay = `A${r(R)},${r(R)} 0 ${buyuk} 0 ${r(p2[0])},${r(p2[1])}`;
      return dilim ? `M${r(cx)},${r(cy)} L${r(p1[0])},${r(p1[1])} ${yay} Z` : `M${r(p1[0])},${r(p1[1])} ${yay}`;
    };
    for (const y of o.dilimler || []) s.add(F.path(yayYol(y, true), y.cls || "obj"));
    for (const d of o.ust || []) s.add(F.poly(dp(d).map((k) => Q[k]), Array.isArray(d) ? "obj" : d.cls || "obj"));
    for (const y of o.yaylar || []) s.add(F.path(yayYol(y, false), y.cls || "acc"));
    for (const e of o.kenarlar || []) {
      const [a, b] = Array.isArray(e) ? e : e.s;
      s.add(F.line(Q[a][0], Q[a][1], Q[b][0], Q[b][1], !Array.isArray(e) && e.kesik ? "dash" : "ln"));
    }
    for (const e of o.esit || []) {
      const [a, b] = e.s, A = Q[a], B = Q[b], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      const u = birim([B[0] - A[0], B[1] - A[1]]), n = [-u[1], u[0]];
      for (let i = 0; i < (e.n || 1); i++) {
        const t = (i - ((e.n || 1) - 1) / 2) * 4, c = [m[0] + u[0] * t, m[1] + u[1] * t];
        s.add(F.line(c[0] - n[0] * 5, c[1] - n[1] * 5, c[0] + n[0] * 5, c[1] + n[1] * 5));
      }
    }
    for (const a of o.acilar || []) {
      const [b, v, c] = a.k, V = Q[v];
      const u1 = birim([Q[b][0] - V[0], Q[b][1] - V[1]]), u2 = birim([Q[c][0] - V[0], Q[c][1] - V[1]]);
      if (a.dik) {
        const k = a.r || 10;
        s.add(F.polyline([[V[0] + u1[0] * k, V[1] + u1[1] * k], [V[0] + (u1[0] + u2[0]) * k, V[1] + (u1[1] + u2[1]) * k], [V[0] + u2[0] * k, V[1] + u2[1] * k]], "thin"));
      } else {
        const l1 = Math.hypot(Q[b][0] - V[0], Q[b][1] - V[1]), l2 = Math.hypot(Q[c][0] - V[0], Q[c][1] - V[1]);
        const R = Math.min(a.r || 20, 0.4 * Math.min(l1, l2)), a1 = Math.atan2(u1[1], u1[0]);
        let d = Math.atan2(u2[1], u2[0]) - a1;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        if (a.buyuk) d = d > 0 ? d - 2 * Math.PI : d + 2 * Math.PI;   // 180 dereceden büyük açı
        const p1 = [V[0] + R * Math.cos(a1), V[1] + R * Math.sin(a1)], p2 = [V[0] + R * Math.cos(a1 + d), V[1] + R * Math.sin(a1 + d)];
        s.add(F.path(`M${r(p1[0])},${r(p1[1])} A${r(R)},${r(R)} 0 ${Math.abs(d) > Math.PI ? 1 : 0} ${d > 0 ? 1 : 0} ${r(p2[0])},${r(p2[1])}`, "acc"));
        if (a.et) {
          const orta = a1 + d / 2, dar = Math.abs(d) < 0.75 ? 14 : 0, RR = R + (a.uzak || 13) + dar;
          s.add(F.text(V[0] + RR * Math.cos(orta), V[1] + RR * Math.sin(orta), a.et, { size: 12, halo: true }));
        }
      }
    }
    for (const k of o.isaret || []) s.add(F.dot(Q[k][0], Q[k][1], 3));
    // Bir noktayı ya da kenarı içeren ilk dolgulu çokgenin ağırlık merkezi (yoksa bütün noktalarınki): yazılar şeklin dışına itilir.
    const yerelMerkez = (...ks) => {
      const d0 = (o.dolgu || []).find((pp) => ks.every((k) => dp(pp).includes(k)));
      if (!d0) return merkez;
      const d = dp(d0);
      let a = 0, b = 0; for (const k of d) { a += Q[k][0]; b += Q[k][1]; }
      return [a / d.length, b / d.length];
    };
    for (const e of o.etiket || []) {
      const [a, b] = e.s, A = Q[a], B = Q[b], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], merkez = yerelMerkez(a, b);
      const u = birim([B[0] - A[0], B[1] - A[1]]);
      let n = [-u[1], u[0]];
      const yon = e.taraf || ((m[0] - merkez[0]) * n[0] + (m[1] - merkez[1]) * n[1] >= 0 ? 1 : -1);
      n = [n[0] * yon, n[1] * yon];
      const gen = String(e.et).length * 3.4;   // yazının yarı genişliği (yaklaşık, 12 px)
      // kısa yatay kenarda yazı, iki ucundaki nokta adlarının arasına sığmaz: bir satır daha dışarı (v2)
      const dar = F.dimHalo && Math.abs(u[0]) > 0.7 && Math.hypot(B[0] - A[0], B[1] - A[1]) < 2.2 * gen + 8;
      const d = e.uzak || 9 + 5 * Math.abs(n[1]) + gen * Math.abs(n[0]) + (dar ? 13 : 0);
      s.add(F.text(m[0] + n[0] * d, m[1] + n[1] * d, e.et, { size: 12, halo: true, cls: e.cls }));
    }
    for (const k of adlar) {
      const p = Q[k], kk = o.konum && o.konum[k];
      let dx, dy;
      if (kk) [dx, dy] = kk;
      else { const mm = yerelMerkez(k), u = birim([p[0] - mm[0], p[1] - mm[1]]); dx = u[0] * 12; dy = u[1] * 12; }
      s.add(F.text(p[0] + dx, p[1] + dy, k, { cls: "b" }));
    }
    for (const y of o.yazi || []) { const p = X(y.p); s.add(F.text(p[0], p[1], y.et, { size: 12, halo: true, cls: y.cls })); }
    return s;
  }

  // katiSekli(o): eğik izdüşümle katı cisim. o.tur: "kup" | "prizma" | "silindir" | "koni" | "kure" | "piramit"
  //   kup/prizma: o.a (en), o.b (derinlik), o.c (yükseklik) birimsiz oranlar; o.etA, o.etB, o.etC kenar yazıları; o.kosegen (cisim köşegenini kesik çiz)
  //   silindir/koni: o.r, o.h oranları; o.etR, o.etH; koni için o.etL (ana doğru)
  //   kure: o.etR; piramit: o.a (taban kenarı), o.b (derinlik, varsayılan o.a), o.h; o.etA, o.etB, o.etH, o.etS (yan yüz yüksekliği)
  //   o.etK: cisim köşegeni yazısı (o.kosegen ile); o.icKoni: silindirin içine aynı taban ve yükseklikte koni (kesik)
  //   o.alt: şeklin altına bir satır yazı
  //   o.w, o.h (px) yerine o.W, o.H kullanılır (varsayılan 260 × 200)
  function katiSekli(o) {
    const F = kendi(this);
    const W = o.W || 260, H0 = o.H || 200, H = o.alt ? H0 - 22 : H0;
    const s = F.svg(W, H0, o.aria);
    const yaz = (x, y, et) => (et ? F.text(x, y, et, { size: 12, halo: true }) : "");
    if (o.alt) s.add(yaz(W / 2, H0 - 9, o.alt));
    if (o.tur === "kup" || o.tur === "prizma") {
      const a0 = o.tur === "kup" ? 1 : o.a, b0 = o.tur === "kup" ? 1 : o.b, c0 = o.tur === "kup" ? 1 : o.c;
      const dx = 0.5 * Math.cos(Math.PI / 6), dy = 0.5 * Math.sin(Math.PI / 6);
      const genis = a0 + b0 * dx, yuks = c0 + b0 * dy;
      const k = Math.min((W - 70) / genis, (H - 60) / yuks);
      const x0 = (W - k * genis) / 2, y0 = (H + k * yuks) / 2;
      const p = (u, v, w) => [x0 + k * (u + v * dx), y0 - k * (w + v * dy)];
      const A = p(0, 0, 0), B = p(a0, 0, 0), C = p(a0, b0, 0), D = p(0, b0, 0), E = p(0, 0, c0), Fp = p(a0, 0, c0), G = p(a0, b0, c0), Hh = p(0, b0, c0);
      s.add(F.poly([A, B, Fp, E], "obj"), F.poly([B, C, G, Fp], "obj"), F.poly([E, Fp, G, Hh], "obj"));
      s.add(F.line(A[0], A[1], D[0], D[1], "dash"), F.line(D[0], D[1], C[0], C[1], "dash"), F.line(D[0], D[1], Hh[0], Hh[1], "dash"));
      if (o.kosegen) s.add(F.line(A[0], A[1], G[0], G[1], "acc"), yaz((A[0] + G[0]) / 2 + 10, (A[1] + G[1]) / 2 + 12, o.etK));
      s.add(yaz((A[0] + B[0]) / 2, A[1] + 13, o.etA), yaz((B[0] + C[0]) / 2 + 16, (B[1] + C[1]) / 2 + 8, o.etB), yaz(A[0] - 8, (A[1] + E[1]) / 2, o.etC && o.etC).replace("text-anchor=\"middle\"", "text-anchor=\"end\""));
      return s;
    }
    if (o.tur === "silindir" || o.tur === "koni") {
      const k = Math.min((W - 80) / (2 * o.r), (H - 60) / (o.h + 0.5 * o.r));
      const R = k * o.r, ry = R * 0.28, hh = k * o.h, cx = W / 2, yb = (H + hh) / 2 + ry / 2;
      if (o.tur === "silindir") {
        s.add(F.path(`M${r(cx - R)},${r(yb - hh)} L${r(cx - R)},${r(yb)} A${r(R)},${r(ry)} 0 0 0 ${r(cx + R)},${r(yb)} L${r(cx + R)},${r(yb - hh)}`, "obj"));
        s.add(`<ellipse class="obj" cx="${r(cx)}" cy="${r(yb - hh)}" rx="${r(R)}" ry="${r(ry)}"/>`);
        s.add(F.path(`M${r(cx - R)},${r(yb)} A${r(R)},${r(ry)} 0 0 1 ${r(cx + R)},${r(yb)}`, "dash"));
        s.add(F.line(cx, yb, cx + R, yb, "thin"), F.dot(cx, yb, 2.5), F.line(cx + R + 14, yb, cx + R + 14, yb - hh, "thin"));
        if (o.icKoni) s.add(F.line(cx - R, yb, cx, yb - hh, "dash"), F.line(cx + R, yb, cx, yb - hh, "dash"));
        s.add(yaz(cx + R / 2, yb - 10, o.etR), (o.etH ? F.text(cx + R + 24, yb - hh / 2, o.etH, { size: 12, halo: true, a: "start" }) : ""));
      } else {
        const T = [cx, yb - hh];
        s.add(F.path(`M${r(cx - R)},${r(yb)} L${r(T[0])},${r(T[1])} L${r(cx + R)},${r(yb)} A${r(R)},${r(ry)} 0 0 1 ${r(cx - R)},${r(yb)} Z`, "obj"));
        s.add(F.path(`M${r(cx - R)},${r(yb)} A${r(R)},${r(ry)} 0 0 1 ${r(cx + R)},${r(yb)}`, "dash"));
        s.add(F.line(cx, yb, cx, yb - hh, "dash"), F.line(cx, yb, cx + R, yb, "thin"), F.dot(cx, yb, 2.5));
        s.add(yaz(cx + R / 2, yb - 10, o.etR), (o.etH ? F.text(cx - R / 2 - 8, yb - hh / 2, o.etH, { size: 12, halo: true, a: "end" }) : ""), (o.etL ? F.text(cx + R / 2 + 8, yb - hh / 2 - 4, o.etL, { size: 12, halo: true, a: "start" }) : ""));
      }
      return s;
    }
    if (o.tur === "kure") {
      const R = Math.min(W, H) / 2 - 24, cx = W / 2, cy = H / 2;
      s.add(F.circle(cx, cy, R, "obj"));
      s.add(F.path(`M${r(cx - R)},${r(cy)} A${r(R)},${r(R * 0.28)} 0 0 0 ${r(cx + R)},${r(cy)}`, "ln"), F.path(`M${r(cx - R)},${r(cy)} A${r(R)},${r(R * 0.28)} 0 0 1 ${r(cx + R)},${r(cy)}`, "dash"));
      s.add(F.line(cx, cy, cx + R, cy, "thin"), F.dot(cx, cy, 2.5), yaz(cx + R / 2, cy - 8, o.etR));
      return s;
    }
    // piramit: kare taban, eğik izdüşüm
    const dx = 0.5 * Math.cos(Math.PI / 6), dy = 0.5 * Math.sin(Math.PI / 6);
    const pb = o.b || o.a;
    const genis = o.a + pb * dx, yuks = o.h + pb * dy;
    const k = Math.min((W - 110) / genis, (H - 50) / yuks);
    const x0 = (W - k * genis) / 2 - 18, y0 = (H + k * yuks) / 2 - 6;
    const p = (u, v, w) => [x0 + k * (u + v * dx), y0 - k * (w + v * dy)];
    const A = p(0, 0, 0), B = p(o.a, 0, 0), C = p(o.a, pb, 0), D = p(0, pb, 0), T = p(o.a / 2, pb / 2, o.h), M = p(o.a / 2, pb / 2, 0), N = p(o.a / 2, 0, 0);
    s.add(F.poly([A, B, T], "obj"), F.poly([B, C, T], "obj"));
    s.add(F.line(A[0], A[1], D[0], D[1], "dash"), F.line(D[0], D[1], C[0], C[1], "dash"), F.line(D[0], D[1], T[0], T[1], "dash"));
    s.add(F.line(T[0], T[1], M[0], M[1], "dash"), F.dot(M[0], M[1], 2.5));
    if (o.etS) s.add(F.line(T[0], T[1], N[0], N[1], "acc"));
    s.add(yaz((A[0] + B[0]) / 2, A[1] + 13, o.etA), (o.etH ? F.line(C[0] + 10, T[1], C[0] + 10, M[1], "thin") + F.text(C[0] + 16, (M[1] + T[1]) / 2, o.etH, { size: 12, halo: true, a: "start" }) : ""), yaz((T[0] + N[0]) / 2 - 16, (T[1] + N[1]) / 2, o.etS), yaz((B[0] + C[0]) / 2 + 16, (B[1] + C[1]) / 2 + 8, o.etB));
    return s;
  }

  // Üçgeni kenarlarından kurar: B = (0, 0), C = (a, 0), A üstte (|AB| = c, |AC| = b). Döndürür {A, B, C}.
  function ucgenKenar(a, b, c) {
    const x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(c * c - x * x, 0.0001));
    return { A: [x, y], B: [0, 0], C: [a, 0] };
  }
  // Üçgeni iki açısından (derece) kurar: B = (0, 0), C = (1, 0); B ve C köşesindeki açılar verilir.
  function ucgenAci(bAci, cAci) {
    const b = (bAci * Math.PI) / 180, c = (cAci * Math.PI) / 180, t = Math.sin(c) / Math.sin(b + c);
    return { A: [t * Math.cos(b), t * Math.sin(b)], B: [0, 0], C: [1, 0] };
  }
  // Düzgün çokgen köşeleri (merkez 0, yarıçap 1); adlar önek + sıra ("_1", "_2", …) ya da verilen dizi.
  function duzgunCokgen(n, adlar, don = 0) {
    const out = {};
    for (let i = 0; i < n; i++) {
      const a = Math.PI / 2 + don + (2 * Math.PI * i) / n;
      out[adlar ? adlar[i] : "_" + (i + 1)] = [Math.cos(a), Math.sin(a)];
    }
    return out;
  }

  Object.assign(root.QB_FIG, { geoSahne, katiSekli, ucgenKenar, ucgenAci, duzgunCokgen });
})(typeof globalThis !== "undefined" ? globalThis : this);
