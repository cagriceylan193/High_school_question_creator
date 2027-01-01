// MATEMATİK · 12. sınıf (Maarif MAT.12 Geometrik Cisimler: dik prizma, silindir, piramit, koni, küre; alan ve hacim):
// cisimlerin görünümü ve açınımı. Üstten görünümü sayılı küp yapısı, üçgen prizmanın açınımı, piramidin köşe, ayrıt ve
// yüz sayısı, ölçüleri değişen silindir, süt kutusunun litresi; kutunun yüzeyinde en kısa yol, yanal alandan piramidin
// hacmi, küpün içindeki dört yüzlü, dolduran ve boşaltan musluklar, koniyle aynı yanal alanlı silindir; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgündür. Cevapları tools/solvers-matematik-12-kati-gorunum.js birim küpleri sayarak,
// açınımları tek tek deneyerek ve hacimleri ayrı formüllerle hesaplayarak bağımsız bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekil yardımcıları ----------
  // tablo: ilk sütun başlık; "?" hücresi vurgusuz yazılır
  const tablo = (f, satirlar, { ilk = 104, en = 50, boy = 30, not, ust = 12 } = {}) => {
    const W = ilk + en * (satirlar[0].length - 1) + 10, s = f.svg(Math.max(W, 200), boy * satirlar.length + 14 + (not ? 22 : 0));
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 6 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 6 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: i === 0 && j ? ust : j ? 12 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (not) s.add(et(f, W / 2, boy * satirlar.length + 26, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği; ust: sütun üstü yazılar (yoksa değer), birim: y ekseni adı
  const sutun = (f, adlar, deger, { birim, not, ust } = {}) => {
    const W = 320, H = 230, s = f.svg(W, H), x0 = 40, y0 = H - (not ? 44 : 30), y1 = 34, vmax = Math.max(...deger) * 1.12, bw = (W - x0 - 16) / adlar.length;
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.18; s.add(f.rect(x, y0 - h, bw * 0.64, h, "liq"), f.rect(x, y0 - h, bw * 0.64, h, "ln"), et(f, x + bw * 0.32, y0 + 15, e, { size: 11 }), et(f, x + bw * 0.32, y0 - h - 8, ust ? ust[i] : f.n(deger[i]), { size: 11, halo: true })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: seriler [{d: değerler, ad, cls}], her noktanın değeri yazılır (deger: false ise yazılmaz)
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax } = {}) => {
    const lej = seriler.some((q) => q.ad), W = 320, H = 236 + (lej ? 20 : 0), s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30) - (lej ? 20 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 && Y(t) + 17 < y0 - 12 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) { const lx = 56 + k * 130, ly = H - (not ? 30 : 16); s.add(f.line(lx, ly, lx + 24, ly, q.cls || "plot"), et(f, lx + 30, ly + 4, q.ad, { size: 11, a: "start" })); }
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");

  // ---------- cisim şekilleri ----------
  // eğik izdüşüm: x sağa, y yukarı, z derinlik (sağ üste)
  const iz = (x0, y0, k = 1) => (x, y, z) => [x0 + k * (x + 0.5 * z), y0 - k * (y + 0.38 * z)];
  // kutu: görünen ayrıtlar düz, arkadakiler kesik
  const kutu = (f, s, P, a, b, c, cls = "liq") => {
    const v = (x, y, z) => P(x, y, z);
    s.add(f.poly([v(0, 0, 0), v(a, 0, 0), v(a, c, 0), v(0, c, 0)], cls), f.poly([v(0, c, 0), v(a, c, 0), v(a, c, b), v(0, c, b)], cls), f.poly([v(a, 0, 0), v(a, 0, b), v(a, c, b), v(a, c, 0)], cls));
    [[v(0, 0, 0), v(a, 0, 0)], [v(a, 0, 0), v(a, c, 0)], [v(a, c, 0), v(0, c, 0)], [v(0, c, 0), v(0, 0, 0)], [v(0, c, 0), v(0, c, b)], [v(0, c, b), v(a, c, b)], [v(a, c, b), v(a, c, 0)], [v(a, 0, 0), v(a, 0, b)], [v(a, 0, b), v(a, c, b)]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "ln")));
    [[v(0, 0, 0), v(0, 0, b)], [v(0, 0, b), v(a, 0, b)], [v(0, 0, b), v(0, c, b)]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "dash")));
  };
  // üstten görünüş: her karede o sütundaki küp sayısı
  const ustten = (f, h, sat, sut) => {
    const W = 300, H = 60 + sat * 44, s = f.svg(W, H), w = 44, x0 = (W - sut * w) / 2, y0 = 30;
    for (let i = 0; i < sat; i++) for (let j = 0; j < sut; j++) { const t = h[i * sut + j]; s.add(f.rect(x0 + j * w, y0 + i * w, w, w, t > 2 ? "liq" : "thin"), et(f, x0 + j * w + w / 2, y0 + i * w + w / 2 + 5, String(t), { size: 15, cls: "b" })); }
    s.add(et(f, W / 2, 18, dil(f, "üstten görünüş (sayılar: üst üste küp sayısı)", "top view (numbers: cubes stacked)", "Draufsicht (Zahlen: gestapelte Würfel)"), { size: 11, cls: "mut" }));
    return s;
  };
  // üçgen prizma açınımı: a, b, c dikdörtgen şeridi, iki dik üçgen
  const acinim3 = (f, a, b, c, L) => {
    const k = Math.min(236 / (a + b + c), 170 / (L + 2 * b)), W = 320, H = (L + 2 * b) * k + 40, s = f.svg(W, H), x0 = 16, y0 = 16 + b * k, h = L * k, xa = x0 + a * k;
    let x = x0; [a, b, c].forEach((t, i) => { s.add(f.rect(x, y0, t * k, h, i === 1 ? "liq" : "thin"), f.rect(x, y0, t * k, h, "ln"), et(f, x + (t * k) / 2, y0 + h / 2 + 4, f.n(t) + " cm", { size: 11, cls: "b", halo: true })); x += t * k; });
    s.add(f.poly([[x0, y0], [xa, y0], [xa, y0 - b * k]], "liq"), f.poly([[x0, y0], [xa, y0], [xa, y0 - b * k]], "ln"), f.poly([[x0, y0 + h], [xa, y0 + h], [xa, y0 + h + b * k]], "liq"), f.poly([[x0, y0 + h], [xa, y0 + h], [xa, y0 + h + b * k]], "ln"));
    const xr = x0 + (a + b + c) * k + 14; s.add(f.arrow(xr, y0 + h / 2, xr, y0 + 2, "ln", 5), f.arrow(xr, y0 + h / 2, xr, y0 + h - 2, "ln", 5), et(f, xr + 6, y0 + h / 2 + 4, L + " cm", { size: 12, cls: "b", a: "start", halo: true }));
    return s;
  };
  // n kenarlı düzgün piramit
  const piramit = (f, n) => {
    const W = 260, H = 200, s = f.svg(W, H), cx = 130, cy = 150, rx = 90, ry = 30, T = [cx, 24];
    const P = Array.from({ length: n }, (_, i) => { const t = (2 * Math.PI * i) / n + Math.PI / 2 + 0.3; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
    P.forEach((p, i) => { const q = P[(i + 1) % n], on = p[1] + q[1] > 2 * cy - 4; s.add(f.line(p[0], p[1], q[0], q[1], on ? "ln" : "dash")); });
    P.forEach((p) => s.add(f.line(T[0], T[1], p[0], p[1], p[1] > cy - 2 ? "ln" : "dash")));
    P.forEach((p) => s.add(f.dot(p[0], p[1], 2.6))); s.add(f.dot(T[0], T[1], 2.6));
    return s;
  };
  // iki silindir yan yana
  const silindir = (f, s, cx, yb, r, h, cls = "liq") => {
    s.add(f.rect(cx - r, yb - h, 2 * r, h, cls), f.path(`M${cx - r},${yb} A${r},${r * 0.3} 0 0 0 ${cx + r},${yb}`, "ln"), f.path(`M${cx - r},${yb} A${r},${r * 0.3} 0 0 1 ${cx + r},${yb}`, "dash"), f.circle(cx, yb - h, 0.001, "ln"));
    s.add(f.path(`M${cx - r},${yb - h} A${r},${r * 0.3} 0 0 0 ${cx + r},${yb - h} A${r},${r * 0.3} 0 0 0 ${cx - r},${yb - h}`, "ln"), f.line(cx - r, yb - h, cx - r, yb, "ln"), f.line(cx + r, yb - h, cx + r, yb, "ln"));
  };
  const ikiSilindir = (f, k, m) => {
    const W = 320, H = 200, s = f.svg(W, H), r = 16, h = 120;
    silindir(f, s, 70, 170, r, h, "thin"); silindir(f, s, 210, 170, r * Math.min(k, 3.2) * 0.9, h / m, "liq");
    s.add(et(f, 70, 190, "A", { size: 13, cls: "b" }), et(f, 210, 190, "B", { size: 13, cls: "b" }));
    s.add(et(f, 210, 24, dil(f, "yarıçap × " + k + ", yükseklik ÷ " + m, "radius × " + k + ", height ÷ " + m, "Radius × " + k + ", Höhe ÷ " + m), { size: 11, cls: "mut" }));
    return s;
  };
  // süt kutusu
  const sutKutu = (f, a, b, c) => {
    const W = 260, H = 210, s = f.svg(W, H), k = 130 / Math.max(a, c), P = iz(70, 190, k * 0.9);
    kutu(f, s, P, a, b, c);
    const p = P(a / 2, 0, 0); s.add(et(f, p[0], p[1] + 14, a + " cm", { size: 11, cls: "b" }));
    const q = P(0, c / 2, 0); s.add(et(f, q[0] - 6, q[1], c + " cm", { size: 11, cls: "b", a: "end", halo: true }));
    const r = P(a, 0, b / 2); s.add(et(f, r[0] + 6, r[1] + 4, b + " cm", { size: 11, cls: "b", a: "start" }));
    return s;
  };
  // kutu üzerinde A'dan B'ye yol (ön yüz ve üst yüz üzerinden)
  const kutuYol = (f, a, b, c) => {
    const W = 320, H = 220, s = f.svg(W, H), k = 150 / (a + b * 0.5 + c * 0.2 + 4), P = iz(50, 196, Math.min(k, 9));
    kutu(f, s, P, a, b, c);
    const A = P(0, 0, 0), B = P(a, c, b), M = P(a * (a / (a + b)), c, 0);
    s.add(f.line(A[0], A[1], M[0], M[1], "plot"), f.line(M[0], M[1], B[0], B[1], "plot"), f.dot(A[0], A[1], 3.5), f.dot(B[0], B[1], 3.5), et(f, A[0] - 8, A[1] + 6, "A", { size: 13, cls: "b", a: "end" }), et(f, B[0] + 6, B[1] - 4, "B", { size: 13, cls: "b", a: "start" }));
    const p = P(a / 2, 0, 0), q = P(a, 0, b / 2), r = P(0, c / 2, 0);
    s.add(et(f, p[0], p[1] + 15, a + " cm", { size: 11 }), et(f, q[0] + 8, q[1] + 6, b + " cm", { size: 11, a: "start" }), et(f, r[0] - 6, r[1], c + " cm", { size: 11, a: "end" }));
    return s;
  };
  // küp ve içindeki dört yüzlü
  const kupDort = (f, a) => {
    const W = 260, H = 220, s = f.svg(W, H), P = iz(60, 190, 130 / 1), A = P(0, 0, 0), C = P(1, 0, 1), F = P(1, 1, 0), H2 = P(0, 1, 1);
    kutu(f, s, P, 1, 1, 1, "thin");
    s.add(f.poly([A, C, F], "liq"), f.poly([A, F, H2], "liq"));
    [[A, C], [A, F], [A, H2], [C, F], [C, H2], [F, H2]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "plot")));
    const m = P(0.5, 0, 0); s.add(et(f, m[0], m[1] + 15, a + " cm", { size: 11, cls: "b" }));
    return s;
  };
  // kare piramit: taban ayrıtı, yan yüz yüksekliği
  const kareP = (f, t, etk) => {
    const W = 280, H = 210, s = f.svg(W, H), P = iz(40, 184, 1), b = 140, T = P(b / 2, 140, b / 2), O = P(b / 2, 0, b / 2), M = P(b / 2, 0, 0);
    const K = [P(0, 0, 0), P(b, 0, 0), P(b, 0, b), P(0, 0, b)];
    s.add(f.line(K[0][0], K[0][1], K[1][0], K[1][1], "ln"), f.line(K[1][0], K[1][1], K[2][0], K[2][1], "ln"), f.line(K[2][0], K[2][1], K[3][0], K[3][1], "dash"), f.line(K[3][0], K[3][1], K[0][0], K[0][1], "dash"));
    K.forEach((p, i) => s.add(f.line(T[0], T[1], p[0], p[1], i === 3 ? "dash" : "ln")));
    s.add(f.line(T[0], T[1], O[0], O[1], "dash"), f.line(T[0], T[1], M[0], M[1], "plot"), et(f, M[0], M[1] + 15, t, { size: 11, cls: "b" }), et(f, (T[0] + M[0]) / 2 - 6, (T[1] + M[1]) / 2, etk, { size: 11, cls: "b", a: "end", halo: true }));
    return s;
  };
  // musluklu silindir depo
  const depo = (f, r, h, p, q) => {
    const W = 300, H = 244, s = f.svg(W, H);
    silindir(f, s, 150, 196, 60, 130, "thin");
    s.add(f.rect(60, 30, 40, 8, "obj"), f.line(96, 38, 96, 54, "ln"), et(f, 106, 38, dil(f, "dolduran: " + p + " L/dk", "filling: " + p + " L/min", "füllt: " + p + " L/min"), { size: 11, a: "start" }));
    s.add(f.rect(210, 188, 40, 8, "obj"), f.line(246, 196, 246, 212, "ln"), et(f, 292, 234, dil(f, "boşaltan: " + q + " L/dk", "draining: " + q + " L/min", "leert: " + q + " L/min"), { size: 11, a: "end" }));
    s.add(et(f, 150, 134, "r = " + r + " dm", { size: 12, cls: "b", halo: true }), et(f, 80, 134, "h = " + h + " dm", { size: 12, cls: "b", a: "end", halo: true }));
    return s;
  };
  // koni ve silindir
  const koniSil = (f, r, H0) => {
    const W = 320, H = 210, s = f.svg(W, H), R = 44, yb = 180, hk = 130;
    s.add(f.poly([[80 - R, yb], [80 + R, yb], [80, yb - hk]], "liq"), f.line(80 - R, yb, 80, yb - hk, "ln"), f.line(80 + R, yb, 80, yb - hk, "ln"), f.path(`M${80 - R},${yb} A${R},${R * 0.3} 0 0 0 ${80 + R},${yb}`, "ln"), f.path(`M${80 - R},${yb} A${R},${R * 0.3} 0 0 1 ${80 + R},${yb}`, "dash"), f.line(80, yb, 80, yb - hk, "dash"), f.line(80, yb, 80 + R, yb, "dash"));
    s.add(et(f, 80 + R / 2, yb - 4, "r", { size: 12, cls: "b" }), et(f, 74, yb - hk / 2, "h", { size: 12, cls: "b", a: "end" }), et(f, 80 + R / 2 + 8, yb - hk / 2, "ℓ", { size: 13, cls: "b", a: "start" }));
    silindir(f, s, 230, yb, R, 70, "thin");
    s.add(et(f, 230, yb - 80, "?", { size: 14, cls: "b" }), et(f, 80, 24, dil(f, "koni", "cone", "Kegel"), { size: 11, cls: "mut" }), et(f, 230, 24, dil(f, "silindir", "cylinder", "Zylinder"), { size: 11, cls: "mut" }));
    return s;
  };

  // ---------- 1) kolay ----------
  kalip("mat-12-kati-gorunum-kolay", "mat-kati", 12, 1, [
    // 1: üstten görünüşü sayılı küp yapısı
    K({ h1: ar(1, 4), h2: ar(1, 4), h3: ar(1, 4), h4: ar(1, 4), h5: ar(1, 4), h6: ar(1, 4), a: v(1, 2, 3), n: "h1 + h2 + h3 + h4 + h5 + h6" }, "n * pow(a, 3)", ["n * a * a", "6 * max(h1, h2, h3, h4, h5, h6) * pow(a, 3)", "(n + 6) * pow(a, 3)", "n * 3 * a"], [],
      ["Ayrıtı {a} cm olan eş küpler üst üste ve yan yana yapıştırılarak bir yapı kuruluyor. Şekildeki üstten görünüşte her karedeki sayı, o karenin üstünde üst üste duran küp sayısıdır. Yapının hacmi kaç cm³'tür?", "Identical cubes with edge {a} cm are glued side by side and on top of each other to form a structure. In the top view in the figure, the number in each square tells how many cubes are stacked on it. What is the volume of the structure, in cm³?", "Gleiche Würfel mit {a} cm Kantenlänge werden neben- und übereinander zu einem Bau verklebt. In der Draufsicht der Abbildung gibt jede Zahl an, wie viele Würfel auf dem Feld gestapelt sind. Wie groß ist das Volumen des Baus, in cm³?"],
      [["Küp sayısı: {h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {n}", "Number of cubes: {h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {n}", "Anzahl der Würfel: {h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {n}"], ["Bir küpün hacmi {a}³ = {=pow(a,3)} cm³", "One cube has volume {a}³ = {=pow(a,3)} cm³", "Ein Würfel hat das Volumen {a}³ = {=pow(a,3)} cm³"], "{n} · {=pow(a,3)} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => ustten(f, [u.h1, u.h2, u.h3, u.h4, u.h5, u.h6], 2, 3) }),
    // 2: dik üçgen prizmanın açınımı
    K({ i: v(1, 2, 3), a: "pick(i, 3, 6, 5)", b: "pick(i, 4, 8, 12)", c: "pick(i, 5, 10, 13)", L: ar(5, 15) }, "a * b + (a + b + c) * L", ["a * b / 2 + (a + b + c) * L", "(a + b + c) * L", "a * b + (a + b) * L", "2 * a * b + (a + b + c) * L"], [],
      ["Şekilde tabanları dik üçgen olan bir dik üçgen prizmanın açınımı verilmiştir. Dik üçgenin kenarları {a} cm, {b} cm ve {c} cm, prizmanın yüksekliği {L} cm'dir. Prizmanın yüzey alanı kaç cm²'dir?", "The figure shows the net of a right prism whose bases are right triangles. The triangle's sides are {a} cm, {b} cm and {c} cm, and the prism is {L} cm high. What is the surface area of the prism, in cm²?", "Die Abbildung zeigt das Netz eines geraden Prismas mit rechtwinkligen Dreiecken als Grundflächen. Die Dreiecksseiten sind {a} cm, {b} cm und {c} cm, die Höhe ist {L} cm. Wie groß ist die Oberfläche, in cm²?"],
      [["İki üçgen taban: 2 · ({a} · {b} / 2) = {=a*b} cm²", "Two triangular bases: 2 · ({a} · {b} / 2) = {=a*b} cm²", "Zwei Dreiecksgrundflächen: 2 · ({a} · {b} / 2) = {=a*b} cm²"], ["Yan yüzler tek bir dikdörtgen şerit: ({a} + {b} + {c}) · {L} = {=(a+b+c)*L} cm²", "The side faces form one rectangular strip: ({a} + {b} + {c}) · {L} = {=(a+b+c)*L} cm²", "Die Seitenflächen bilden einen Rechteckstreifen: ({a} + {b} + {c}) · {L} = {=(a+b+c)*L} cm²"], "{=a*b} + {=(a+b+c)*L} = {y} cm²"],
      { unit: "cm²", figure: (u, f) => acinim3(f, u.a, u.b, u.c, u.L) }),
    // 3: piramidin köşe, ayrıt ve yüz sayısı
    K({ n: ar(4, 12) }, "4 * n + 2", ["4 * n", "3 * n + 2", "4 * n + 4", "2 * n + 2"], [],
      ["Tabanı {n} kenarlı bir çokgen olan bir piramidin köşe, ayrıt ve yüz sayılarının toplamı kaçtır? (Şekilde tabanı {n} kenarlı bir piramit çizilmiştir.)", "What is the sum of the numbers of vertices, edges and faces of a pyramid whose base is a polygon with {n} sides? (The figure shows such a pyramid.)", "Wie groß ist die Summe der Anzahlen von Ecken, Kanten und Flächen einer Pyramide, deren Grundfläche ein {n}-Eck ist? (Die Abbildung zeigt eine solche Pyramide.)"],
      [["Köşe: taban {n} + tepe 1 = {=n+1}", "Vertices: {n} on the base + 1 apex = {=n+1}", "Ecken: {n} an der Grundfläche + 1 Spitze = {=n+1}"], ["Ayrıt: tabanda {n}, tepeye {n} = {=2*n}", "Edges: {n} on the base, {n} to the apex = {=2*n}", "Kanten: {n} an der Grundfläche, {n} zur Spitze = {=2*n}"], ["Yüz: {n} yan yüz + 1 taban = {=n+1}; toplam {=n+1} + {=2*n} + {=n+1} = {y}", "Faces: {n} side faces + 1 base = {=n+1}; total {=n+1} + {=2*n} + {=n+1} = {y}", "Flächen: {n} Seitenflächen + 1 Grundfläche = {=n+1}; zusammen {=n+1} + {=2*n} + {=n+1} = {y}"]],
      { figure: (u, f) => piramit(f, u.n) }),
    // 4: yarıçapı ve yüksekliği değişen silindir
    K({ k: v(2, 3, 4), m: v(2, 3, 4), V: ar(10, 40) }, "V * k * k / m", ["V * k / m", "V * k * k * m", "V * k * k", "V * 2 * k / m"], ["(k * k) % m == 0"],
      ["Şekildeki A silindirinin hacmi {V} cm³'tür. B silindirinin yarıçapı A'nın yarıçapının {k} katı, yüksekliği ise A'nın yüksekliğinin 1/{m} katıdır. B silindirinin hacmi kaç cm³'tür?", "Cylinder A in the figure has volume {V} cm³. Cylinder B has {k} times the radius of A and one {m}-th of its height. What is the volume of B, in cm³?", "Zylinder A in der Abbildung hat das Volumen {V} cm³. Zylinder B hat den {k}-fachen Radius von A und ein {m}-tel seiner Höhe. Wie groß ist das Volumen von B, in cm³?"],
      [["V = πr²h: yarıçap {k} katı olunca taban alanı {=k*k} katı olur.", "V = πr²h: {k} times the radius gives {=k*k} times the base area.", "V = πr²h: der {k}-fache Radius ergibt die {=k*k}-fache Grundfläche."], "{V} · {=k*k} / {m} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => ikiSilindir(f, u.k, u.m) }),
    // 5: süt kutusunun litresi
    K({ a: v(5, 6, 8, 10), b: v(5, 6, 8, 10), c: v(15, 20, 24, 25) }, "a * b * c / 1000", ["a * b * c / 100", "a * b * c / 10", "(a + b + c) / 10", "2 * (a * b + b * c + a * c) / 1000"], ["(a * b * c) % 10 == 0"],
      ["Dikdörtgenler prizması biçimindeki bir süt kutusunun iç ölçüleri şekildeki gibi {a} cm, {b} cm ve {c} cm'dir. Kutu ağzına kadar doldurulursa kaç litre süt alır? (1 L = 1000 cm³)", "The inside of a box-shaped milk carton measures {a} cm, {b} cm and {c} cm, as in the figure. How many litres of milk does it hold when full? (1 L = 1000 cm³)", "Ein quaderförmiger Milchkarton hat innen die Maße {a} cm, {b} cm und {c} cm (Abbildung). Wie viele Liter Milch fasst er bis zum Rand? (1 L = 1000 cm³)"],
      ["V = {a} · {b} · {c} = {=a*b*c} cm³", "{=a*b*c} / 1000 = {=a*b*c/1000:2} L"],
      { unit: "L", decimals: 2, figure: (u, f) => sutKutu(f, u.a, u.b, u.c) }),
  ]);

  // ---------- 2) zor ----------
  kalip("mat-12-kati-gorunum-zor", "mat-kati", 12, 3, [
    // 1: kutunun yüzeyinde en kısa yol
    K({ i: v(1, 2, 3, 4, 5, 6), s: "pick(i, 6, 12, 5, 8, 9, 15)", c: "pick(i, 8, 16, 12, 15, 12, 20)", a: "pick(i, 2, 5, 2, 3, 4, 7)", b: "s - a" }, "sqrt(s * s + c * c)", ["a + b + c", "sqrt(a * a + b * b + c * c)", "sqrt((b + c) * (b + c) + a * a)", "sqrt((a + c) * (a + c) + b * b)"], [],
      ["Boyutları {a} cm, {b} cm ve {c} cm olan kutu biçimli bir bloğun A köşesindeki karınca, yüzeyden yürüyerek karşı köşedeki B noktasına gidecektir (şekil). Karıncanın yürüyebileceği en kısa yol kaç cm'dir?", "An ant at corner A of a box-shaped block measuring {a} cm, {b} cm and {c} cm walks over the surface to the opposite corner B (figure). What is the shortest path it can walk, in cm?", "Eine Ameise an der Ecke A eines quaderförmigen Blocks mit den Maßen {a} cm, {b} cm und {c} cm läuft über die Oberfläche zur gegenüberliegenden Ecke B (Abbildung). Wie lang ist der kürzeste Weg, in cm?"],
      [["İki komşu yüz açılıp aynı düzleme getirilince yol bir dikdörtgenin köşegeni olur.", "Unfolding two neighbouring faces into one plane turns the path into the diagonal of a rectangle.", "Klappt man zwei benachbarte Flächen in eine Ebene, wird der Weg zur Diagonale eines Rechtecks."], ["Kısa iki kenarın toplamını uzun kenarla eşlemek en kısa yolu verir: √(({a} + {b})² + {c}²)", "Pairing the sum of the two shorter edges with the longest edge gives the shortest path: √(({a} + {b})² + {c}²)", "Die Summe der zwei kürzeren Kanten mit der längsten Kante gepaart ergibt den kürzesten Weg: √(({a} + {b})² + {c}²)"], "√({=s*s} + {=c*c}) = {y} cm"],
      { unit: "cm", figure: (u, f) => kutuYol(f, u.a, u.b, u.c) }),
    // 2: yanal alandan kare piramidin hacmi
    K({ i: v(1, 2, 3, 4), k: v(1, 2), p: "k * pick(i, 3, 5, 6, 8)", h: "k * pick(i, 4, 12, 8, 15)", s: "k * pick(i, 5, 13, 10, 17)", Y: "4 * p * s" }, "4 * p * p * h / 3", ["4 * p * p * s / 3", "4 * p * p * h", "p * p * h / 3", "2 * p * p * h / 3"], ["(4 * p * p * h) % 3 == 0"],
      ["Kare tabanlı düzgün bir piramidin taban ayrıtı {=2*p} cm, yanal alanı (dört yan yüzün toplam alanı) {Y} cm²'dir (şekil). Piramidin hacmi kaç cm³'tür?", "A regular pyramid with a square base has base edge {=2*p} cm and lateral area (the four side faces together) {Y} cm² (figure). What is its volume, in cm³?", "Eine gerade quadratische Pyramide hat die Grundkante {=2*p} cm und die Mantelfläche (vier Seitenflächen zusammen) {Y} cm² (Abbildung). Wie groß ist ihr Volumen, in cm³?"],
      [["Bir yan yüz: {Y} / 4 = {=p*s} = {=2*p} · h′ / 2 ⇒ yan yüz yüksekliği h′ = {s} cm", "One side face: {Y} / 4 = {=p*s} = {=2*p} · h′ / 2 ⇒ slant height h′ = {s} cm", "Eine Seitenfläche: {Y} / 4 = {=p*s} = {=2*p} · h′ / 2 ⇒ Seitenhöhe h′ = {s} cm"], ["Tepeden tabanın merkezine yükseklik: h = √({s}² − {p}²) = {h} cm", "Height from the apex to the base centre: h = √({s}² − {p}²) = {h} cm", "Höhe von der Spitze zur Grundflächenmitte: h = √({s}² − {p}²) = {h} cm"], "V = (1/3) · {=2*p}² · {h} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => kareP(f, u.p * 2 + " cm", "h′") }),
    // 3: küpün içindeki dört yüzlü
    K({ a: v(3, 6, 9, 12) }, "pow(a, 3) / 3", ["pow(a, 3) / 6", "2 * pow(a, 3) / 3", "pow(a, 3) / 2", "pow(a, 3) / 4"], [],
      ["Ayrıtı {a} cm olan küp biçimli bir tahta bloktan, şekildeki gibi dört köşesi küpün köşeleri olan ve her ayrıtı bir yüz köşegeni olan dört yüzlü bir parça kesilip çıkarılıyor; küpün öbür dört köşesindeki parçalar atılıyor. Elde kalan dört yüzlünün hacmi kaç cm³'tür?", "From a cube-shaped wooden block with edge {a} cm, a four-faced piece is cut out as in the figure: its four corners are corners of the cube and each of its edges is a face diagonal; the pieces at the other four corners of the cube are thrown away. What is the volume of the four-faced piece, in cm³?", "Aus einem würfelförmigen Holzblock mit der Kante {a} cm wird wie in der Abbildung ein Vierflächner herausgeschnitten: seine vier Ecken sind Würfelecken, jede seiner Kanten ist eine Flächendiagonale; die Stücke an den anderen vier Würfelecken fallen weg. Wie groß ist das Volumen des Vierflächners, in cm³?"],
      [["Atılan her köşe parçası, dik kenarları {a} cm olan üç yüzlü bir piramittir: (1/3) · ({a} · {a} / 2) · {a} = {=pow(a,3)/6} cm³", "Each corner piece thrown away is a pyramid with three edges of {a} cm at right angles: (1/3) · ({a} · {a} / 2) · {a} = {=pow(a,3)/6} cm³", "Jedes weggeworfene Eckstück ist eine Pyramide mit drei rechtwinkligen Kanten von {a} cm: (1/3) · ({a} · {a} / 2) · {a} = {=pow(a,3)/6} cm³"], "{=pow(a,3)} − 4 · {=pow(a,3)/6} = {y} cm³"],
      { unit: "cm³", decimals: 1, figure: (u, f) => kupDort(f, u.a) }),
    // 4: dolduran ve boşaltan musluklu depo
    K({ r: v(2, 3, 4), h: ar(5, 12), q: ar(2, 6), d: v(2, 3, 4, 6), p: "q + d", V: "3 * r * r * h" }, "V / d", ["V / p", "V / (p + q)", "V / q", "V / d + q"], ["V % d == 0"],
      ["Taban yarıçapı {r} dm, yüksekliği {h} dm olan silindir biçimli boş bir depoya dakikada {p} L su akıtan bir musluk ile dakikada {q} L su boşaltan bir musluk aynı anda açılıyor (şekil). Depo kaç dakikada dolar? (π = 3 alınız; 1 dm³ = 1 L)", "An empty cylindrical tank with base radius {r} dm and height {h} dm has a tap that fills {p} L per minute and a tap that drains {q} L per minute, both opened at once (figure). After how many minutes is the tank full? (Use π = 3; 1 dm³ = 1 L)", "Ein leerer zylindrischer Tank mit Radius {r} dm und Höhe {h} dm hat einen Hahn, der {p} L pro Minute füllt, und einen, der {q} L pro Minute leert; beide werden gleichzeitig geöffnet (Abbildung). Nach wie vielen Minuten ist der Tank voll? (π = 3; 1 dm³ = 1 L)"],
      ["V = 3 · {r}² · {h} = {V} dm³ = {V} L", ["Her dakika depoya {p} − {q} = {d} L su girer.", "Each minute {p} − {q} = {d} L are added.", "Pro Minute kommen {p} − {q} = {d} L dazu."], ["{V} / {d} = {y} dakika", "{V} / {d} = {y} minutes", "{V} / {d} = {y} Minuten"]],
      { unit: "dk", figure: (u, f) => depo(f, u.r, u.h, u.p, u.q) }),
    // 5: koniyle aynı yanal alanlı silindir
    K({ i: v(1, 2, 3, 4), k: v(1, 2), r: "k * pick(i, 3, 5, 6, 8)", hk: "k * pick(i, 4, 12, 8, 6)", l: "k * pick(i, 5, 13, 10, 10)" }, "3 * r * r * l / 2", ["3 * r * r * hk / 2", "3 * r * r * l", "r * r * l", "3 * r * l / 2"], ["(3 * r * r * l) % 2 == 0"],
      ["Taban yarıçapı {r} cm, yüksekliği {hk} cm olan bir dik koni ile taban yarıçapı aynı olan bir silindirin yanal alanları eşittir (şekil). Silindirin hacmi kaç cm³'tür? (π = 3 alınız.)", "A right cone with base radius {r} cm and height {hk} cm and a cylinder with the same base radius have equal lateral areas (figure). What is the volume of the cylinder, in cm³? (Use π = 3.)", "Ein gerader Kegel mit Radius {r} cm und Höhe {hk} cm und ein Zylinder mit gleichem Radius haben gleiche Mantelflächen (Abbildung). Wie groß ist das Volumen des Zylinders, in cm³? (π = 3.)"],
      [["Koninin ana doğrusu ℓ = √({r}² + {hk}²) = {l} cm", "The cone's slant height is ℓ = √({r}² + {hk}²) = {l} cm", "Die Mantellinie ist ℓ = √({r}² + {hk}²) = {l} cm"], ["πrℓ = 2πrh ⇒ silindirin yüksekliği h = ℓ / 2 = {=l/2} cm", "πrℓ = 2πrh ⇒ the cylinder's height is h = ℓ / 2 = {=l/2} cm", "πrℓ = 2πrh ⇒ die Höhe des Zylinders ist h = ℓ / 2 = {=l/2} cm"], "V = 3 · {r}² · {=l/2} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => koniSil(f, u.r, u.hk) }),
  ]);

  // ---------- 3) açık uçlu ----------
  yazili("yazili-mat-12-kati-gorunum", "mat-kati", 12, 2, [
    // 1: şehir maketi, üstten görünüş
    { vars: { h1: ar(1, 5), h2: ar(1, 5), h3: ar(1, 5), h4: ar(1, 5), h5: ar(1, 5), h6: ar(1, 5), a: v(2, 3), n: "h1 + h2 + h3 + h4 + h5 + h6", M: "max(h1, h2, h3, h4, h5, h6)" }, where: ["M >= 3"],
      text: ["Bir şehir maketi, ayrıtı {a} cm olan eş küplerden yapılmıştır. Şekildeki üstten görünüşte her karedeki sayı, o karede üst üste duran küp sayısıdır.", "A city model is built from identical cubes with edge {a} cm. In the top view in the figure, each number tells how many cubes are stacked on that square.", "Ein Stadtmodell ist aus gleichen Würfeln mit {a} cm Kante gebaut. In der Draufsicht der Abbildung gibt jede Zahl an, wie viele Würfel auf dem Feld gestapelt sind."],
      figure: (u, f) => ustten(f, [u.h1, u.h2, u.h3, u.h4, u.h5, u.h6], 2, 3),
      parts: [M(["", "", ""], "n", 0, ["Maket kaç küpten oluşur?", "How many cubes make up the model?", "Aus wie vielen Würfeln besteht das Modell?"], ["{h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {n}", "{h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {n}", "{h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {n}"]),
        M(["cm³", "cm³", "cm³"], "n * pow(a, 3)", 0, ["Maketin hacmi kaç cm³'tür?", "What is the volume of the model, in cm³?", "Wie groß ist das Volumen des Modells, in cm³?"], ["{n} · {a}³ = {=n*pow(a,3)} cm³", "{n} · {a}³ = {=n*pow(a,3)} cm³", "{n} · {a}³ = {=n*pow(a,3)} cm³"]),
        M(["cm³", "cm³", "cm³"], "(6 * M - n) * pow(a, 3)", 0, ["Maket, tabanı 2 × 3 kare ve yüksekliği en yüksek sütun kadar olan bir cam kutuyla örtülüyor. Kutunun içinde küplerin dışında kalan boşluğun hacmi kaç cm³'tür?", "The model is covered by a glass box whose base is the 2 × 3 squares and whose height equals the tallest column. What volume of the box is not taken up by the cubes, in cm³?", "Das Modell wird mit einem Glaskasten abgedeckt: Grundfläche die 2 × 3 Felder, Höhe wie die höchste Säule. Wie groß ist das Volumen im Kasten außerhalb der Würfel, in cm³?"], ["Kutuya 6 · {M} = {=6*M} küp sığar; boşluk ({=6*M} − {n}) · {=pow(a,3)} = {=(6*M-n)*pow(a,3)} cm³", "The box holds 6 · {M} = {=6*M} cubes; empty space ({=6*M} − {n}) · {=pow(a,3)} = {=(6*M-n)*pow(a,3)} cm³", "Der Kasten fasst 6 · {M} = {=6*M} Würfel; Leerraum ({=6*M} − {n}) · {=pow(a,3)} = {=(6*M-n)*pow(a,3)} cm³"])] },
    // 2: karıncanın yolları
    { vars: { i: v(1, 2, 3, 4, 5, 6), s: "pick(i, 6, 12, 5, 8, 9, 15)", c: "pick(i, 8, 16, 12, 15, 12, 20)", a: "pick(i, 2, 5, 2, 3, 4, 7)", b: "s - a" }, where: [],
      text: ["Boyutları {a} cm, {b} cm ve {c} cm olan kutu biçimli bir bloğun A köşesindeki bir karınca, karşı köşedeki B noktasına gidecektir (şekil).", "An ant at corner A of a box-shaped block measuring {a} cm, {b} cm and {c} cm is going to the opposite corner B (figure).", "Eine Ameise an der Ecke A eines quaderförmigen Blocks mit den Maßen {a} cm, {b} cm und {c} cm will zur gegenüberliegenden Ecke B (Abbildung)."],
      figure: (u, f) => kutuYol(f, u.a, u.b, u.c),
      parts: [M(["cm", "cm", "cm"], "a + b + c", 0, ["Karınca yalnız ayrıtlar üzerinden yürürse en kısa yol kaç cm'dir?", "If the ant walks only along edges, how long is the shortest path, in cm?", "Wie lang ist der kürzeste Weg, wenn die Ameise nur auf Kanten läuft, in cm?"], ["Her yönde bir ayrıt: {a} + {b} + {c} = {=a+b+c} cm", "One edge in each direction: {a} + {b} + {c} = {=a+b+c} cm", "Je eine Kante pro Richtung: {a} + {b} + {c} = {=a+b+c} cm"]),
        M(["cm", "cm", "cm"], "sqrt(s * s + c * c)", 0, ["Karınca yüzeyden yürürse en kısa yol kaç cm'dir?", "If the ant walks over the surface, how long is the shortest path, in cm?", "Wie lang ist der kürzeste Weg über die Oberfläche, in cm?"], ["Açınımda köşegen: √(({a} + {b})² + {c}²) = {=sqrt(s*s+c*c)} cm", "Diagonal in the net: √(({a} + {b})² + {c}²) = {=sqrt(s*s+c*c)} cm", "Diagonale im Netz: √(({a} + {b})² + {c}²) = {=sqrt(s*s+c*c)} cm"]),
        M(["cm³", "cm³", "cm³"], "a * b * c", 0, ["Bloğun hacmi kaç cm³'tür?", "What is the volume of the block, in cm³?", "Wie groß ist das Volumen des Blocks, in cm³?"], ["{a} · {b} · {c} = {=a*b*c} cm³", "{a} · {b} · {c} = {=a*b*c} cm³", "{a} · {b} · {c} = {=a*b*c} cm³"])] },
    // 3: küpten dört yüzlü
    { vars: { a: v(3, 6, 9, 12) }, where: [],
      text: ["Ayrıtı {a} cm olan küp biçimli bir bloktan, köşeleri küpün dört köşesi olan dört yüzlü bir parça şekildeki gibi kesilip çıkarılıyor; öbür dört köşedeki parçalar atılıyor.", "A four-faced piece whose corners are four corners of the cube is cut out of a cube-shaped block with edge {a} cm as in the figure; the pieces at the other four corners are thrown away.", "Aus einem würfelförmigen Block mit der Kante {a} cm wird wie in der Abbildung ein Vierflächner mit vier Würfelecken als Ecken herausgeschnitten; die Stücke an den übrigen vier Ecken fallen weg."],
      figure: (u, f) => kupDort(f, u.a),
      parts: [M(["cm³", "cm³", "cm³"], "pow(a, 3)", 0, ["Küpün hacmi kaç cm³'tür?", "What is the volume of the cube, in cm³?", "Wie groß ist das Volumen des Würfels, in cm³?"], ["{a}³ = {=pow(a,3)} cm³", "{a}³ = {=pow(a,3)} cm³", "{a}³ = {=pow(a,3)} cm³"]),
        M(["cm³", "cm³", "cm³"], "pow(a, 3) / 6", 1, ["Atılan bir köşe parçasının hacmi kaç cm³'tür?", "What is the volume of one corner piece that is thrown away, in cm³?", "Wie groß ist das Volumen eines weggeworfenen Eckstücks, in cm³?"], ["(1/3) · ({a} · {a} / 2) · {a} = {=pow(a,3)/6:1} cm³", "(1/3) · ({a} · {a} / 2) · {a} = {=pow(a,3)/6:1} cm³", "(1/3) · ({a} · {a} / 2) · {a} = {=pow(a,3)/6:1} cm³"]),
        M(["cm³", "cm³", "cm³"], "pow(a, 3) / 3", 0, ["Dört yüzlünün hacmi kaç cm³'tür?", "What is the volume of the four-faced piece, in cm³?", "Wie groß ist das Volumen des Vierflächners, in cm³?"], ["{=pow(a,3)} − 4 · {=pow(a,3)/6:1} = {=pow(a,3)/3} cm³", "{=pow(a,3)} − 4 · {=pow(a,3)/6:1} = {=pow(a,3)/3} cm³", "{=pow(a,3)} − 4 · {=pow(a,3)/6:1} = {=pow(a,3)/3} cm³"])] },
    // 4: iki musluklu depo
    { vars: { r: v(2, 3, 4), h: ar(5, 12), q: ar(2, 6), d: v(2, 3, 4, 6), p: "q + d", V: "3 * r * r * h" }, where: ["V % d == 0", "V % p == 0"],
      text: ["Taban yarıçapı {r} dm, yüksekliği {h} dm olan silindir biçimli bir depo boştur. Dolduran musluk dakikada {p} L su akıtır, boşaltan musluk dakikada {q} L su boşaltır (şekil; π = 3 alınız, 1 dm³ = 1 L).", "A cylindrical tank with base radius {r} dm and height {h} dm is empty. The filling tap adds {p} L per minute and the draining tap removes {q} L per minute (figure; use π = 3, 1 dm³ = 1 L).", "Ein zylindrischer Tank mit Radius {r} dm und Höhe {h} dm ist leer. Der Füllhahn liefert {p} L pro Minute, der Ablasshahn entfernt {q} L pro Minute (Abbildung; π = 3, 1 dm³ = 1 L)."],
      figure: (u, f) => depo(f, u.r, u.h, u.p, u.q),
      parts: [M(["L", "L", "L"], "V", 0, ["Depo kaç L su alır?", "How many litres does the tank hold?", "Wie viele Liter fasst der Tank?"], ["3 · {r}² · {h} = {V} dm³ = {V} L", "3 · {r}² · {h} = {V} dm³ = {V} L", "3 · {r}² · {h} = {V} dm³ = {V} L"]),
        M(["dk", "min", "min"], "V / p", 0, ["Yalnız dolduran musluk açılırsa depo kaç dakikada dolar?", "If only the filling tap is open, after how many minutes is the tank full?", "Nach wie vielen Minuten ist der Tank voll, wenn nur der Füllhahn offen ist?"], ["{V} / {p} = {=V/p} dk", "{V} / {p} = {=V/p} min", "{V} / {p} = {=V/p} min"]),
        M(["dk", "min", "min"], "V / d", 0, ["İki musluk birlikte açılırsa depo kaç dakikada dolar?", "If both taps are open, after how many minutes is the tank full?", "Nach wie vielen Minuten ist der Tank voll, wenn beide Hähne offen sind?"], ["Her dakika {p} − {q} = {d} L artar: {V} / {d} = {=V/d} dk", "It gains {p} − {q} = {d} L per minute: {V} / {d} = {=V/d} min", "Pro Minute {p} − {q} = {d} L mehr: {V} / {d} = {=V/d} min"])] },
    // 5: dik üçgen prizma biçimli çadır açınımı
    { vars: { i: v(1, 2, 3), a: "pick(i, 3, 6, 5)", b: "pick(i, 4, 8, 12)", c: "pick(i, 5, 10, 13)", L: ar(5, 15) }, where: [],
      text: ["Bir kamp çadırı, tabanları dik kenarları {a} dm ve {b} dm olan dik üçgen, uzunluğu {L} dm olan bir dik üçgen prizmadır. Şekilde çadır kumaşının açınımı verilmiştir.", "A camping tent is a right triangular prism whose bases are right triangles with legs {a} dm and {b} dm, and whose length is {L} dm. The figure shows the net of the tent fabric.", "Ein Campingzelt ist ein gerades Dreiecksprisma; die Grundflächen sind rechtwinklige Dreiecke mit den Katheten {a} dm und {b} dm, die Länge ist {L} dm. Die Abbildung zeigt das Netz des Zeltstoffs."],
      figure: (u, f) => acinim3(f, u.a, u.b, u.c, u.L),
      parts: [M(["dm", "dm", "dm"], "c", 0, ["Üçgenin hipotenüsü kaç dm'dir?", "How long is the hypotenuse of the triangle, in dm?", "Wie lang ist die Hypotenuse des Dreiecks, in dm?"], ["√({a}² + {b}²) = {c} dm", "√({a}² + {b}²) = {c} dm", "√({a}² + {b}²) = {c} dm"]),
        M(["dm²", "dm²", "dm²"], "a * b + (a + b + c) * L", 0, ["Çadırın bütün yüzeyi için kaç dm² kumaş gerekir?", "How many dm² of fabric cover the whole tent?", "Wie viele dm² Stoff braucht das ganze Zelt?"], ["2 · ({a} · {b} / 2) + ({a} + {b} + {c}) · {L} = {=a*b+(a+b+c)*L} dm²", "2 · ({a} · {b} / 2) + ({a} + {b} + {c}) · {L} = {=a*b+(a+b+c)*L} dm²", "2 · ({a} · {b} / 2) + ({a} + {b} + {c}) · {L} = {=a*b+(a+b+c)*L} dm²"]),
        M(["dm³", "dm³", "dm³"], "a * b * L / 2", 0, ["Çadırın iç hacmi kaç dm³'tür?", "What is the volume inside the tent, in dm³?", "Wie groß ist das Volumen im Zelt, in dm³?"], ["({a} · {b} / 2) · {L} = {=a*b*L/2} dm³", "({a} · {b} / 2) · {L} = {=a*b*L/2} dm³", "({a} · {b} / 2) · {L} = {=a*b*L/2} dm³"])] },
  ]);
})();
