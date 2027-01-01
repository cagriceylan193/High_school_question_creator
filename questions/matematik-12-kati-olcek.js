// MATEMATİK · 12. sınıf (Maarif MAT.12 Geometrik Cisimler: dik prizma, silindir, piramit, koni, küre; alan ve hacim):
// ölçek ve ambalaj. Büyüyen küre, aynı tabanlı prizma ve piramit, ayrıtları toplamından küp, kaba dökülen küp su,
// maketin boya alanı; altıgen ve üçgen prizma kutular, koliye dizilen konserveler, şampuan şişesi, birleştirilen
// küpler; oranlı kutu, benzer şişeler, küreyle aynı yüzeyli silindir, hipotenüs etrafında dönen üçgen, yan ayrıttan
// piramit; açık uçlu (#305). Metinler ve şekiller bu proje için özgündür. Cevapları tools/solvers-matematik-12-kati-olcek.js
// ölçüleri ayrı ayrı bulup hacim ve alanları kendi formülleriyle hesaplayarak bağımsız bulur.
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
  const iz = (x0, y0, k = 1) => (x, y, z) => [x0 + k * (x + 0.5 * z), y0 - k * (y + 0.38 * z)];
  const kutu = (f, s, P, a, b, c, cls = "liq") => {
    const v = (x, y, z) => P(x, y, z);
    s.add(f.poly([v(0, 0, 0), v(a, 0, 0), v(a, c, 0), v(0, c, 0)], cls), f.poly([v(0, c, 0), v(a, c, 0), v(a, c, b), v(0, c, b)], cls), f.poly([v(a, 0, 0), v(a, 0, b), v(a, c, b), v(a, c, 0)], cls));
    [[v(0, 0, 0), v(a, 0, 0)], [v(a, 0, 0), v(a, c, 0)], [v(a, c, 0), v(0, c, 0)], [v(0, c, 0), v(0, 0, 0)], [v(0, c, 0), v(0, c, b)], [v(0, c, b), v(a, c, b)], [v(a, c, b), v(a, c, 0)], [v(a, 0, 0), v(a, 0, b)], [v(a, 0, b), v(a, c, b)]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "ln")));
    [[v(0, 0, 0), v(0, 0, b)], [v(0, 0, b), v(a, 0, b)], [v(0, 0, b), v(0, c, b)]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "dash")));
  };
  const silindir = (f, s, cx, yb, r, h, cls = "liq") => {
    s.add(f.rect(cx - r, yb - h, 2 * r, h, cls), f.path(`M${cx - r},${yb} A${r},${r * 0.3} 0 0 0 ${cx + r},${yb}`, "ln"), f.path(`M${cx - r},${yb} A${r},${r * 0.3} 0 0 1 ${cx + r},${yb}`, "dash"));
    s.add(f.path(`M${cx - r},${yb - h} A${r},${r * 0.3} 0 0 0 ${cx + r},${yb - h} A${r},${r * 0.3} 0 0 0 ${cx - r},${yb - h}`, "ln"), f.line(cx - r, yb - h, cx - r, yb, "ln"), f.line(cx + r, yb - h, cx + r, yb, "ln"));
  };
  const kure = (f, s, cx, cy, r, cls = "liq") => s.add(f.circle(cx, cy, r, cls), f.circle(cx, cy, r, "ln"), f.path(`M${cx - r},${cy} A${r},${r * 0.3} 0 0 0 ${cx + r},${cy}`, "ln"), f.path(`M${cx - r},${cy} A${r},${r * 0.3} 0 0 1 ${cx + r},${cy}`, "dash"));
  const iki = (f, sol, sag, e1, e2, ust) => { const W = 320, H = 210, s = f.svg(W, H); sol(s); sag(s); s.add(et(f, 80, 200, e1, { size: 12, cls: "b" }), et(f, 240, 200, e2, { size: 12, cls: "b" })); if (ust) s.add(et(f, W / 2, 18, ust, { size: 11, cls: "mut" })); return s; };
  // kare piramit ve kare prizma (aynı taban, aynı yükseklik)
  const prizPir = (f) => iki(f, (s) => kutu(f, s, iz(30, 180, 1), 90, 90, 110), (s) => { const P = iz(180, 180, 1), T = P(40, 110, 40), K = [P(0, 0, 0), P(80, 0, 0), P(80, 0, 80), P(0, 0, 80)]; s.add(f.poly([K[0], K[1], T], "liq"), f.poly([K[1], K[2], T], "liq")); [[K[0], K[1]], [K[1], K[2]], [K[0], T], [K[1], T], [K[2], T]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "ln"))); [[K[2], K[3]], [K[3], K[0]], [K[3], T]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "dash"))); }, dil(f, "prizma", "prism", "Prisma"), dil(f, "piramit", "pyramid", "Pyramide"));
  // küp ve kare tabanlı kap
  const kupKap = (f, a, b) => iki(f, (s) => kutu(f, s, iz(40, 170, 80 / Math.max(a, b)), a, a, a), (s) => { const k = 80 / Math.max(a, b); kutu(f, s, iz(170, 170, k), b, b, Math.max(a, b) * 1.2, "thin"); }, dil(f, "küp: " + a + " cm", "cube: " + a + " cm", "Würfel: " + a + " cm"), dil(f, "taban " + b + " × " + b + " cm", "base " + b + " × " + b + " cm", "Boden " + b + " × " + b + " cm"));
  // büyüyen küre
  const ikiKure = (f, k) => iki(f, (s) => kure(f, s, 80, 110, 26, "thin"), (s) => kure(f, s, 230, 110, Math.min(26 * k, 70)), "r", k + "r");
  // maket ve bina
  const maket = (f, k) => iki(f, (s) => kutu(f, s, iz(20, 180, 1), 100, 60, 140), (s) => kutu(f, s, iz(215, 180, 1), 30, 18, 42), dil(f, "bina", "building", "Gebäude"), dil(f, "maket (1 : " + k + ")", "model (1 : " + k + ")", "Modell (1 : " + k + ")"));
  // küp ve ayrıtlar
  const kupAyrit = (f) => { const W = 240, H = 214, s = f.svg(W, H), P = iz(50, 170, 100); kutu(f, s, P, 1, 1, 1); s.add(et(f, W / 2, 204, dil(f, "12 eş ayrıt", "12 equal edges", "12 gleiche Kanten"), { size: 11, cls: "mut" })); return s; };
  // altıgen prizma
  const altigen = (f, a, h) => {
    const W = 260, H = 244, s = f.svg(W, H), cx = 130, yb = 196, r = 60, ht = 130, P = (i, y) => [cx + r * Math.cos((i * Math.PI) / 3), y + r * 0.35 * Math.sin((i * Math.PI) / 3)];
    const ust = [0, 1, 2, 3, 4, 5].map((i) => P(i, yb - ht)), alt = [0, 1, 2, 3, 4, 5].map((i) => P(i, yb));
    s.add(f.poly(ust, "liq"), f.poly(ust, "ln"));
    [0, 1, 2, 3].forEach((i) => s.add(f.line(alt[i][0], alt[i][1], alt[i + 1 > 5 ? 0 : i + 1][0], alt[i + 1 > 5 ? 0 : i + 1][1], "ln")));
    [3, 4, 5].forEach((i) => s.add(f.line(alt[i][0], alt[i][1], alt[(i + 1) % 6][0], alt[(i + 1) % 6][1], "dash")));
    [0, 1, 2, 3].forEach((i) => s.add(f.line(ust[i][0], ust[i][1], alt[i][0], alt[i][1], "ln"))); [4, 5].forEach((i) => s.add(f.line(ust[i][0], ust[i][1], alt[i][0], alt[i][1], "dash")));
    s.add(et(f, (alt[1][0] + alt[2][0]) / 2, alt[1][1] + 16, a + " cm", { size: 11, cls: "b" }), et(f, alt[0][0] + 8, yb - ht / 2, h + " cm", { size: 11, cls: "b", a: "start" }));
    return s;
  };
  // üçgen prizma kutu
  const ucPrizma = (f, a, L) => {
    const W = 300, H = 190, s = f.svg(W, H), A = [40, 160], B = [120, 160], C = [80, 91], d = [150, -50], D = (p) => [p[0] + d[0], p[1] + d[1]];
    s.add(f.poly([A, B, C], "liq"), f.poly([B, D(B), D(C), C], "thin"), f.poly([A, B, C], "ln"));
    [[B, D(B)], [C, D(C)], [D(B), D(C)]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "ln")));
    [[A, D(A)], [D(A), D(B)], [D(A), D(C)]].forEach(([p, q]) => s.add(f.line(p[0], p[1], q[0], q[1], "dash")));
    s.add(et(f, 80, 178, a + " cm", { size: 11, cls: "b" }), et(f, (B[0] + D(B)[0]) / 2 + 10, (B[1] + D(B)[1]) / 2 + 10, L + " cm", { size: 11, cls: "b", a: "start" }));
    return s;
  };
  // koli içinde 2 × 3 konserve (üstten)
  const koli = (f, r) => { const W = 280, H = 200, s = f.svg(W, H), R = 28, x0 = 56, y0 = 44; s.add(f.rect(x0, y0, 6 * R, 4 * R, "thin")); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) s.add(f.circle(x0 + R + 2 * R * j, y0 + R + 2 * R * i, R, "liq"), f.circle(x0 + R + 2 * R * j, y0 + R + 2 * R * i, R, "ln")); s.add(f.line(x0 + R, y0 + R, x0 + 2 * R, y0 + R, "ln"), et(f, x0 + 1.5 * R, y0 + R - 5, r + " cm", { size: 10, cls: "b", halo: true }), et(f, W / 2, 20, dil(f, "üstten görünüş", "top view", "Draufsicht"), { size: 11, cls: "mut" })); return s; };
  // şampuan şişesi
  const sise = (f, a, h) => { const W = 240, H = 220, s = f.svg(W, H), P = iz(70, 196, 1); kutu(f, s, P, 70, 70, 140); const p = P(35, 0, 0), q = P(0, 70, 0); s.add(et(f, p[0], p[1] + 14, a + " cm", { size: 11, cls: "b" }), et(f, q[0] - 6, q[1], h === undefined ? "h" : h + " cm", { size: 11, cls: "b", a: "end" })); return s; };
  // birleştirilen küpler
  const kupler = (f, n) => { const W = 280, H = 210, s = f.svg(W, H), k = 120 / n, P = (x0) => iz(x0, 190, k); for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = n - 1; z >= 0; z--) kutu(f, s, (a, b, c) => P(30)(a + x, b + y, c + z), 1, 1, 1); return s; };
  // dik üçgen hipotenüs etrafında
  const hipotenus = (f, a, b) => { const W = 320, H = 200, s = f.svg(W, H), c = Math.hypot(a, b), k = Math.min(260 / c, 80 / ((a * b) / c)), A = [30, 100], B = [30 + c * k, 100], t = (a * a) / c, C = [30 + t * k, 100 - ((a * b) / c) * k], Cp = [C[0], 100 + ((a * b) / c) * k]; s.add(f.poly([A, C, B, Cp], "liq"), f.poly([A, C, B], "ln"), f.line(A[0], A[1], Cp[0], Cp[1], "dash"), f.line(B[0], B[1], Cp[0], Cp[1], "dash"), f.line(C[0], C[1], Cp[0], Cp[1], "dash"), f.arrow(10, 100, W - 6, 100, "ln", 6)); s.add(et(f, (A[0] + C[0]) / 2 - 6, (A[1] + C[1]) / 2, String(a), { size: 12, cls: "b", a: "end" }), et(f, (B[0] + C[0]) / 2 + 6, (B[1] + C[1]) / 2, String(b), { size: 12, cls: "b", a: "start" }), et(f, (A[0] + B[0]) / 2 + 30, 116, String(c), { size: 12, cls: "b" })); return s; };
  // oranlı kutu
  const oranKutu = (f, a, b, c) => { const W = 280, H = 216, s = f.svg(W, H), k = 130 / Math.max(a + 0.5 * b, c), P = iz(60, 184, k); kutu(f, s, P, a, b, c); const p = P(a / 2, 0, 0), q = P(a, 0, b / 2), r = P(0, c / 2, 0); s.add(et(f, p[0], p[1] + 15, a + "k", { size: 12, cls: "b" }), et(f, q[0] + 8, q[1] + 6, b + "k", { size: 12, cls: "b", a: "start" }), et(f, r[0] - 6, r[1], c + "k", { size: 12, cls: "b", a: "end" })); return s; };
  // benzer iki şişe (silindir gövdeli)
  const siseler = (f, p, q) => iki(f, (s) => silindir(f, s, 80, 180, 16 * p / 2, 24 * p, "thin"), (s) => silindir(f, s, 240, 180, 16 * q / 2, 24 * q), dil(f, "boy " + p + " birim", "height " + p + " units", "Höhe " + p + " Einh."), dil(f, "boy " + q + " birim", "height " + q + " units", "Höhe " + q + " Einh."));
  // küre ve aynı yükseklikte silindir
  const kureSil = (f) => iki(f, (s) => kure(f, s, 80, 110, 55), (s) => silindir(f, s, 240, 165, 55, 110, "thin"), "r", "h = 2r");
  // kare piramit, yan ayrıt
  const pirAyrit = (f, p, e) => { const W = 280, H = 210, s = f.svg(W, H), P = iz(40, 184, 1), b = 140, T = P(b / 2, 140, b / 2), K = [P(0, 0, 0), P(b, 0, 0), P(b, 0, b), P(0, 0, b)], O = P(b / 2, 0, b / 2); s.add(f.line(K[0][0], K[0][1], K[1][0], K[1][1], "ln"), f.line(K[1][0], K[1][1], K[2][0], K[2][1], "ln"), f.line(K[2][0], K[2][1], K[3][0], K[3][1], "dash"), f.line(K[3][0], K[3][1], K[0][0], K[0][1], "dash")); K.forEach((q, i) => s.add(f.line(T[0], T[1], q[0], q[1], i === 1 ? "plot" : i === 3 ? "dash" : "ln"))); s.add(f.line(T[0], T[1], O[0], O[1], "dash"), f.line(O[0], O[1], K[1][0], K[1][1], "dash")); const m = P(b / 2, 0, 0), e2 = [(T[0] + K[1][0]) / 2 + 8, (T[1] + K[1][1]) / 2]; s.add(et(f, m[0], m[1] + 15, 2 * p + " cm", { size: 11, cls: "b" }), et(f, e2[0], e2[1], e + " cm", { size: 11, cls: "b", a: "start", halo: true }), et(f, O[0] - 5, (T[1] + O[1]) / 2, "h", { size: 12, cls: "b", a: "end" })); return s; };

  // ---------- 1) kolay: ölçek ----------
  kalip("mat-12-kati-olcek-kolay", "mat-kati", 12, 1, [
    // 1: yarıçapı k katına çıkan küre
    K({ k: v(2, 3, 4), V: ar(4, 30) }, "V * pow(k, 3)", ["V * k * k", "V * k", "V * 3 * k", "V * pow(k, 3) / 2"], [],
      ["Şekildeki küçük kürenin hacmi {V} cm³'tür. Yarıçapı küçük kürenin yarıçapının {k} katı olan büyük kürenin hacmi kaç cm³'tür?", "The small sphere in the figure has volume {V} cm³. What is the volume, in cm³, of the large sphere whose radius is {k} times the small radius?", "Die kleine Kugel der Abbildung hat das Volumen {V} cm³. Wie groß ist das Volumen der großen Kugel mit dem {k}-fachen Radius, in cm³?"],
      [["V = (4/3)πr³: yarıçap {k} katı olunca hacim {k}³ = {=pow(k,3)} katı olur.", "V = (4/3)πr³: {k} times the radius gives {k}³ = {=pow(k,3)} times the volume.", "V = (4/3)πr³: der {k}-fache Radius ergibt das {k}³ = {=pow(k,3)}-fache Volumen."], "{V} · {=pow(k,3)} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => ikiKure(f, u.k) }),
    // 2: aynı taban ve yükseklikte prizma ile piramit
    K({ V: ar(8, 60) }, "3 * V", ["V", "V / 3", "2 * V", "6 * V"], ["V % 3 != 0"],
      ["Şekildeki kare tabanlı dik prizma ile kare tabanlı dik piramidin tabanları eş ve yükseklikleri eşittir. Piramidin hacmi {V} cm³ olduğuna göre prizmanın hacmi kaç cm³'tür?", "The square-based right prism and the square-based right pyramid in the figure have equal bases and equal heights. The pyramid's volume is {V} cm³. What is the prism's volume, in cm³?", "Das quadratische gerade Prisma und die quadratische gerade Pyramide der Abbildung haben gleiche Grundflächen und gleiche Höhen. Die Pyramide hat {V} cm³. Wie groß ist das Volumen des Prismas, in cm³?"],
      [["Piramit: (1/3) · taban · yükseklik; prizma: taban · yükseklik", "Pyramid: (1/3) · base · height; prism: base · height", "Pyramide: (1/3) · Grundfläche · Höhe; Prisma: Grundfläche · Höhe"], "3 · {V} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => prizPir(f) }),
    // 3: ayrıtları toplamından küpün hacmi
    K({ a: ar(2, 9) }, "pow(a, 3)", ["a * a", "6 * a * a", "pow(a, 3) * 2", "12 * a"], [],
      ["Bir tel, şekildeki gibi bir küpün 12 ayrıtının iskeletini yapmak için kullanılıyor ve {=12*a} cm telin tamamı harcanıyor. Bu küpün hacmi kaç cm³'tür?", "A wire is used to make the frame of the 12 edges of a cube as in the figure, and all {=12*a} cm of wire are used. What is the volume of the cube, in cm³?", "Ein Draht bildet wie in der Abbildung das Gerüst der 12 Kanten eines Würfels; die ganzen {=12*a} cm werden verbraucht. Wie groß ist das Volumen des Würfels, in cm³?"],
      ["Bir ayrıt: {=12*a} / 12 = {a} cm", "V = {a}³ = {y} cm³"],
      { unit: "cm³", figure: (u, f) => kupAyrit(f) }),
    // 4: küpteki su kare tabanlı kaba dökülüyor
    K({ i: v(1, 2, 3, 4), a: "pick(i, 8, 12, 16, 20)", b: "2 * a" }, "pow(a, 3) / (b * b)", ["a", "a / 2", "pow(a, 3) / b", "3 * a / 4"], [],
      ["Ayrıtı {a} cm olan küp biçimli bir kap ağzına kadar su doludur. Bu su, tabanı {b} cm × {b} cm olan kare prizma biçimli boş bir kaba boşaltılıyor (şekil). Kaptaki suyun yüksekliği kaç cm olur?", "A cube-shaped container with edge {a} cm is full of water. The water is poured into an empty square prism container with a {b} cm × {b} cm base (figure). How high does the water stand, in cm?", "Ein würfelförmiges Gefäß mit {a} cm Kante ist voll Wasser. Es wird in ein leeres quadratisches Prismengefäß mit {b} cm × {b} cm Grundfläche gegossen (Abbildung). Wie hoch steht das Wasser, in cm?"],
      ["Su hacmi {a}³ = {=pow(a,3)} cm³", "{b} · {b} · h = {=pow(a,3)} ⇒ h = {=pow(a,3)} / {=b*b} = {y} cm"],
      { unit: "cm", figure: (u, f) => kupKap(f, u.a, u.b) }),
    // 5: maketin boyanacak alanı
    K({ k: v(10, 20, 50), m: ar(2, 9) }, "m * 100", ["m * 10", "m * 1000", "m * 100 / k", "m * 100 * k"], [],
      ["Bir binanın bütün dış yüzeyi {=m*k*k/100} m²'dir. Binanın bütün uzunlukları {k} kat küçültülerek şekildeki maket yapılıyor. Maketin bütün dış yüzeyi kaç cm²'dir? (1 m² = 10 000 cm²)", "The whole outer surface of a building is {=m*k*k/100} m². A model is made by dividing all its lengths by {k} (figure). What is the model's whole outer surface, in cm²? (1 m² = 10 000 cm²)", "Die gesamte Außenfläche eines Gebäudes ist {=m*k*k/100} m². Für das Modell der Abbildung werden alle Längen durch {k} geteilt. Wie groß ist die gesamte Außenfläche des Modells, in cm²? (1 m² = 10 000 cm²)"],
      [["Uzunluklar {k} kat küçülünce alanlar {k}² = {=k*k} kat küçülür.", "Dividing lengths by {k} divides areas by {k}² = {=k*k}.", "Teilt man Längen durch {k}, teilen sich Flächen durch {k}² = {=k*k}."], "{=m*k*k/100} m² / {=k*k} = {=m/100:2} m²", "{=m/100:2} m² = {y} cm²"],
      { unit: "cm²", figure: (u, f) => maket(f, u.k) }),
  ]);

  // ---------- 2) kolay: ambalaj ----------
  kalip("mat-12-kati-paket-kolay", "mat-kati", 12, 1, [
    // 1: altıgen prizma kutunun yanal alanı
    K({ a: ar(2, 6), h: ar(8, 20) }, "6 * a * h", ["3 * a * h", "6 * a + h", "12 * a * h", "a * h"], [],
      ["Bir çay kutusu, tabanı kenarı {a} cm olan düzgün altıgen, yüksekliği {h} cm olan dik prizmadır (şekil). Kutunun yan yüzlerine etiket yapıştırılacaktır. Etiketin alanı kaç cm²'dir?", "A tea box is a right prism whose base is a regular hexagon with side {a} cm and whose height is {h} cm (figure). A label covers its side faces. What is the area of the label, in cm²?", "Eine Teedose ist ein gerades Prisma mit einem regelmäßigen Sechseck der Seite {a} cm als Grundfläche und {h} cm Höhe (Abbildung). Ein Etikett bedeckt die Seitenflächen. Wie groß ist das Etikett, in cm²?"],
      [["Altı eş dikdörtgen yan yüz: her biri {a} · {h} = {=a*h} cm²", "Six equal rectangular side faces: each {a} · {h} = {=a*h} cm²", "Sechs gleiche Rechteck-Seitenflächen: je {a} · {h} = {=a*h} cm²"], "6 · {=a*h} = {y} cm²"],
      { unit: "cm²", figure: (u, f) => altigen(f, u.a, u.h) }),
    // 2: koliye dizilen altı konserve, boşluk
    K({ r: v(2, 3, 4, 5), h: ar(8, 15) }, "6 * r * r * h", ["24 * r * r * h", "18 * r * r * h", "2 * r * r * h", "6 * r * h"], [],
      ["Taban yarıçapı {r} cm, yüksekliği {h} cm olan 6 konserve, şekildeki gibi 2 sıra × 3 sütun dizilip tam sığdıkları, yüksekliği {h} cm olan bir koliye konuyor. Kolinin içinde konservelerin dışında kalan boşluğun hacmi kaç cm³'tür? (π = 3 alınız.)", "Six cans with base radius {r} cm and height {h} cm are set out in 2 rows × 3 columns in a box that they fit exactly and that is {h} cm high (figure). What volume inside the box is not taken up by the cans, in cm³? (Use π = 3.)", "Sechs Dosen mit {r} cm Radius und {h} cm Höhe stehen in 2 Reihen × 3 Spalten in einem genau passenden, {h} cm hohen Karton (Abbildung). Wie groß ist das Volumen im Karton außerhalb der Dosen, in cm³? (π = 3.)"],
      [["Koli: {=4*r} cm × {=6*r} cm × {h} cm = {=24*r*r*h} cm³", "Box: {=4*r} cm × {=6*r} cm × {h} cm = {=24*r*r*h} cm³", "Karton: {=4*r} cm × {=6*r} cm × {h} cm = {=24*r*r*h} cm³"], ["Konserveler: 6 · 3 · {r}² · {h} = {=18*r*r*h} cm³", "Cans: 6 · 3 · {r}² · {h} = {=18*r*r*h} cm³", "Dosen: 6 · 3 · {r}² · {h} = {=18*r*r*h} cm³"], "{=24*r*r*h} − {=18*r*r*h} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => koli(f, u.r) }),
    // 3: üçgen prizma kutunun yanal alanı
    K({ a: ar(4, 9), L: ar(15, 30) }, "3 * a * L", ["a * L", "6 * a * L", "3 * a + L", "3 * a * L / 2"], [],
      ["Bir çikolata kutusu, tabanları kenarı {a} cm olan eşkenar üçgen, uzunluğu {L} cm olan dik üçgen prizmadır (şekil). Kutunun üç dikdörtgen yüzünün toplam alanı kaç cm²'dir?", "A chocolate box is a right triangular prism whose bases are equilateral triangles with side {a} cm and whose length is {L} cm (figure). What is the total area of its three rectangular faces, in cm²?", "Eine Schokoladenschachtel ist ein gerades Dreiecksprisma mit gleichseitigen Dreiecken der Seite {a} cm als Grundflächen und der Länge {L} cm (Abbildung). Wie groß sind die drei Rechteckflächen zusammen, in cm²?"],
      ["3 · {a} · {L} = {y} cm²"],
      { unit: "cm²", figure: (u, f) => ucPrizma(f, u.a, u.L) }),
    // 4: şampuan şişesinin yüksekliği
    K({ a: v(4, 5, 6, 8), h: ar(10, 20) }, "h", ["h + 2", "a * h / 10", "h - 2", "2 * h"], [],
      ["Kare prizma biçimindeki bir şampuan şişesinin tabanının bir kenarı {a} cm'dir ve şişe {=a*a*h} mL şampuan almaktadır (şekil). Şişenin iç yüksekliği kaç cm'dir? (1 mL = 1 cm³)", "A shampoo bottle shaped like a square prism has base side {a} cm and holds {=a*a*h} mL (figure). What is its inner height, in cm? (1 mL = 1 cm³)", "Eine Shampooflasche in Form eines quadratischen Prismas hat die Grundkante {a} cm und fasst {=a*a*h} mL (Abbildung). Wie hoch ist sie innen, in cm? (1 mL = 1 cm³)"],
      ["{a} · {a} · h = {=a*a*h} ⇒ h = {=a*a*h} / {=a*a} = {y} cm"],
      { unit: "cm", figure: (u, f) => sise(f, u.a) }),
    // 5: birleştirilen küplerde yüzey alanı kaybı
    K({ a: v(1, 2, 3), n: v(2, 3) }, "6 * a * a * (pow(n, 3) - n * n)", ["6 * a * a * pow(n, 3)", "6 * a * a * n * n", "6 * a * a * (pow(n, 3) - n)", "a * a * (pow(n, 3) - n * n)"], [],
      ["Ayrıtı {a} cm olan {=pow(n,3)} eş küp, şekildeki gibi birleştirilerek ayrıtı {=n*a} cm olan büyük bir küp yapılıyor. Küplerin ayrı ayrı yüzey alanları toplamı ile büyük küpün yüzey alanı arasındaki fark kaç cm²'dir?", "{=pow(n,3)} identical cubes with edge {a} cm are joined as in the figure into one large cube with edge {=n*a} cm. By how many cm² does the total surface of the separate cubes exceed the surface of the large cube?", "{=pow(n,3)} gleiche Würfel mit {a} cm Kante werden wie in der Abbildung zu einem großen Würfel mit {=n*a} cm Kante zusammengesetzt. Um wie viele cm² übertrifft die Summe der einzelnen Oberflächen die Oberfläche des großen Würfels?"],
      ["Ayrı ayrı: {=pow(n,3)} · 6 · {a}² = {=6*a*a*pow(n,3)} cm²", ["Büyük küp: 6 · {=n*a}² = {=6*a*a*n*n} cm²", "Large cube: 6 · {=n*a}² = {=6*a*a*n*n} cm²", "Großer Würfel: 6 · {=n*a}² = {=6*a*a*n*n} cm²"], "{=6*a*a*pow(n,3)} − {=6*a*a*n*n} = {y} cm²"],
      { unit: "cm²", figure: (u, f) => kupler(f, u.n) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-kati-olcek-zor", "mat-kati", 12, 3, [
    // 1: ayrıtları oranlı kutunun hacminden yüzey alanı
    K({ i: v(1, 2, 3), a: "pick(i, 1, 2, 1)", b: "pick(i, 2, 3, 3)", c: "pick(i, 3, 4, 4)", k: ar(2, 5), V: "a * b * c * pow(k, 3)" }, "2 * (a * b + b * c + a * c) * k * k", ["2 * (a * b + b * c + a * c) * k", "(a * b + b * c + a * c) * k * k", "4 * (a + b + c) * k", "2 * (a * b + b * c + a * c) * pow(k, 3)"], [],
      ["Dikdörtgenler prizması biçimindeki bir kutunun ayrıtları {a} : {b} : {c} oranındadır ve kutunun hacmi {V} cm³'tür (şekil). Kutunun yüzey alanı kaç cm²'dir?", "The edges of a box-shaped container are in the ratio {a} : {b} : {c} and its volume is {V} cm³ (figure). What is its surface area, in cm²?", "Die Kanten eines quaderförmigen Kastens stehen im Verhältnis {a} : {b} : {c}, sein Volumen ist {V} cm³ (Abbildung). Wie groß ist seine Oberfläche, in cm²?"],
      ["{a}k · {b}k · {c}k = {=a*b*c}k³ = {V} ⇒ k³ = {=pow(k,3)} ⇒ k = {k}", ["Ayrıtlar {=a*k}, {=b*k}, {=c*k} cm", "The edges are {=a*k}, {=b*k}, {=c*k} cm", "Die Kanten sind {=a*k}, {=b*k}, {=c*k} cm"], "2 · ({=a*k*b*k} + {=b*k*c*k} + {=a*k*c*k}) = {y} cm²"],
      { unit: "cm²", figure: (u, f) => oranKutu(f, u.a, u.b, u.c) }),
    // 2: benzer iki şişe
    K({ i: v(1, 2, 3, 4), p: "pick(i, 2, 2, 3, 3)", q: "pick(i, 3, 5, 4, 5)", m: ar(2, 8), V: "m * pow(p, 3) * 10" }, "m * pow(q, 3) * 10", ["V * q / p", "V * q * q / (p * p)", "V + m * 10 * (q - p)", "V * (q - p + 1)"], [],
      ["Şekildeki iki şişe birbirinin benzeridir: büyük şişenin bütün uzunlukları küçüğünkilerin {q}/{p} katıdır. Küçük şişe {V} mL aldığına göre büyük şişe kaç mL alır?", "The two bottles in the figure are similar: every length of the large one is {q}/{p} times the corresponding length of the small one. The small bottle holds {V} mL. How many mL does the large bottle hold?", "Die zwei Flaschen der Abbildung sind ähnlich: jede Länge der großen ist das {q}/{p}-Fache der kleinen. Die kleine fasst {V} mL. Wie viele mL fasst die große?"],
      [["Benzer cisimlerde hacimler uzunluk oranının küpüyle orantılıdır: ({q}/{p})³ = {=pow(q,3)}/{=pow(p,3)}", "For similar solids the volumes scale with the cube of the length ratio: ({q}/{p})³ = {=pow(q,3)}/{=pow(p,3)}", "Bei ähnlichen Körpern verhalten sich die Volumina wie die dritte Potenz des Längenverhältnisses: ({q}/{p})³ = {=pow(q,3)}/{=pow(p,3)}"], "{V} · {=pow(q,3)} / {=pow(p,3)} = {y} mL"],
      { unit: "mL", figure: (u, f) => siseler(f, u.p, u.q) }),
    // 3: küreyle aynı yüzey alanlı, yüksekliği çap olan silindirin hacmi
    K({ r: ar(2, 8), A: "12 * r * r" }, "6 * pow(r, 3)", ["4 * pow(r, 3)", "12 * pow(r, 3)", "3 * pow(r, 3)", "2 * pow(r, 3)"], [],
      ["Şekildeki kürenin yüzey alanı {A} cm²'dir. Taban yarıçapı kürenin yarıçapına, yüksekliği kürenin çapına eşit olan silindirin hacmi kaç cm³'tür? (π = 3 alınız.)", "The sphere in the figure has surface area {A} cm². What is the volume, in cm³, of the cylinder whose base radius equals the sphere's radius and whose height equals its diameter? (Use π = 3.)", "Die Kugel der Abbildung hat die Oberfläche {A} cm². Wie groß ist das Volumen des Zylinders, dessen Radius dem Kugelradius und dessen Höhe dem Kugeldurchmesser gleicht, in cm³? (π = 3.)"],
      ["4 · 3 · r² = {A} ⇒ r² = {=r*r} ⇒ r = {r} cm", "V = 3 · {r}² · {=2*r} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => kureSil(f) }),
    // 4: dik üçgen hipotenüs etrafında dönüyor
    K({ k: v(5, 10), a: "3 * k", b: "4 * k", c: "5 * k", hh: "12 * k / 5" }, "hh * hh * c", ["hh * hh * c * 3", "a * a * b", "b * b * a", "hh * c * 3"], [],
      ["Dik kenarları {a} cm ve {b} cm olan bir dik üçgen, {c} cm uzunluğundaki hipotenüsü etrafında 360° döndürülüyor ve şekildeki gibi tabanları ortak iki koniden oluşan bir cisim elde ediliyor. Bu cismin hacmi kaç cm³'tür? (π = 3 alınız.)", "A right triangle with legs {a} cm and {b} cm is turned 360° about its hypotenuse of {c} cm, giving a solid made of two cones with a common base as in the figure. What is the volume of the solid, in cm³? (Use π = 3.)", "Ein rechtwinkliges Dreieck mit den Katheten {a} cm und {b} cm wird um seine {c} cm lange Hypotenuse um 360° gedreht; es entsteht wie in der Abbildung ein Körper aus zwei Kegeln mit gemeinsamer Grundfläche. Wie groß ist sein Volumen, in cm³? (π = 3.)"],
      [["Ortak tabanın yarıçapı, hipotenüse ait yüksekliktir: {a} · {b} / {c} = {hh} cm", "The radius of the common base is the height onto the hypotenuse: {a} · {b} / {c} = {hh} cm", "Der Radius der gemeinsamen Grundfläche ist die Höhe auf die Hypotenuse: {a} · {b} / {c} = {hh} cm"], ["İki koninin yükseklikleri toplamı {c} cm: V = (1/3) · 3 · {hh}² · {c}", "The two cone heights add up to {c} cm: V = (1/3) · 3 · {hh}² · {c}", "Die Kegelhöhen ergeben zusammen {c} cm: V = (1/3) · 3 · {hh}² · {c}"], "V = {y} cm³"],
      { unit: "cm³", figure: (u, f) => hipotenus(f, u.a, u.b) }),
    // 5: yan ayrıttan kare piramidin hacmi
    K({ i: v(1, 2, 3, 4), p: "pick(i, 6, 6, 12, 12)", h: "pick(i, 3, 7, 6, 14)", e: "pick(i, 9, 11, 18, 22)" }, "4 * p * p * h / 3", ["4 * p * p * e / 3", "4 * p * p * h", "p * p * h / 3", "2 * p * p * h"], [],
      ["Kare tabanlı düzgün bir piramidin taban ayrıtı {=2*p} cm, yan ayrıtı {e} cm'dir (şekil). Piramidin hacmi kaç cm³'tür?", "A regular pyramid with a square base has base edge {=2*p} cm and lateral edge {e} cm (figure). What is its volume, in cm³?", "Eine gerade quadratische Pyramide hat die Grundkante {=2*p} cm und die Seitenkante {e} cm (Abbildung). Wie groß ist ihr Volumen, in cm³?"],
      [["Taban köşegeninin yarısı: {p}√2 cm; bunun karesi {=2*p*p}", "Half of the base diagonal: {p}√2 cm; its square is {=2*p*p}", "Halbe Grunddiagonale: {p}√2 cm; ihr Quadrat ist {=2*p*p}"], "h² = {e}² − {=2*p*p} = {=h*h} ⇒ h = {h} cm", "V = (1/3) · {=2*p}² · {h} = {y} cm³"],
      { unit: "cm³", figure: (u, f) => pirAyrit(f, u.p, u.e) }),
  ]);

  // ---------- 4) açık uçlu: ölçek ----------
  yazili("yazili-mat-12-kati-olcek", "mat-kati", 12, 2, [
    // 1: benzer şişeler
    { vars: { i: v(1, 2, 3, 4), p: "pick(i, 2, 2, 3, 3)", q: "pick(i, 3, 5, 4, 5)", m: ar(2, 8), V: "m * pow(p, 3) * 10", E: "m * p * p" }, where: [],
      text: ["Şekildeki iki şişe birbirinin benzeridir. Küçük şişenin boyu {p} birim, büyüğünün boyu {q} birimdir. Küçük şişenin etiketi {E} cm²'dir ve şişe {V} mL alır.", "The two bottles in the figure are similar. The small one is {p} units tall, the large one {q} units. The small bottle's label is {E} cm² and it holds {V} mL.", "Die zwei Flaschen der Abbildung sind ähnlich. Die kleine ist {p} Einheiten hoch, die große {q}. Das Etikett der kleinen ist {E} cm² groß, sie fasst {V} mL."],
      figure: (u, f) => siseler(f, u.p, u.q),
      parts: [M(["", "", ""], "q / p", 2, ["Büyük şişenin uzunlukları küçüğünkilerin kaç katıdır?", "How many times the small lengths are the large lengths?", "Das Wievielfache der kleinen Längen sind die großen?"], ["{q} / {p} = {=q/p:2}", "{q} / {p} = {=q/p:2}", "{q} / {p} = {=q/p:2}"]),
        M(["cm²", "cm²", "cm²"], "E * q * q / (p * p)", 1, ["Büyük şişenin etiketi kaç cm²'dir?", "How large is the large bottle's label, in cm²?", "Wie groß ist das Etikett der großen Flasche, in cm²?"], ["Alanlar oranın karesiyle: {E} · {=q*q}/{=p*p} = {=E*q*q/(p*p):1} cm²", "Areas scale with the square: {E} · {=q*q}/{=p*p} = {=E*q*q/(p*p):1} cm²", "Flächen mit dem Quadrat: {E} · {=q*q}/{=p*p} = {=E*q*q/(p*p):1} cm²"]),
        M(["mL", "mL", "mL"], "m * pow(q, 3) * 10", 0, ["Büyük şişe kaç mL alır?", "How many mL does the large bottle hold?", "Wie viele mL fasst die große Flasche?"], ["Hacimler oranın küpüyle: {V} · {=pow(q,3)}/{=pow(p,3)} = {=m*pow(q,3)*10} mL", "Volumes scale with the cube: {V} · {=pow(q,3)}/{=pow(p,3)} = {=m*pow(q,3)*10} mL", "Volumina mit der dritten Potenz: {V} · {=pow(q,3)}/{=pow(p,3)} = {=m*pow(q,3)*10} mL"])] },
    // 2: hipotenüs etrafında dönen üçgen
    { vars: { k: v(5, 10), a: "3 * k", b: "4 * k", c: "5 * k", hh: "12 * k / 5" }, where: [],
      text: ["Dik kenarları {a} cm ve {b} cm olan bir dik üçgen, hipotenüsü etrafında 360° döndürülerek tabanları ortak iki koniden oluşan bir cisim elde ediliyor (şekil; π = 3 alınız).", "A right triangle with legs {a} cm and {b} cm is turned 360° about its hypotenuse, giving a solid of two cones with a common base (figure; use π = 3).", "Ein rechtwinkliges Dreieck mit den Katheten {a} cm und {b} cm wird um seine Hypotenuse um 360° gedreht; es entsteht ein Körper aus zwei Kegeln mit gemeinsamer Grundfläche (Abbildung; π = 3)."],
      figure: (u, f) => hipotenus(f, u.a, u.b),
      parts: [M(["cm", "cm", "cm"], "hh", 0, ["Ortak tabanın yarıçapı kaç cm'dir?", "What is the radius of the common base, in cm?", "Wie groß ist der Radius der gemeinsamen Grundfläche, in cm?"], ["Hipotenüs {c} cm; yükseklik {a} · {b} / {c} = {hh} cm", "Hypotenuse {c} cm; height {a} · {b} / {c} = {hh} cm", "Hypotenuse {c} cm; Höhe {a} · {b} / {c} = {hh} cm"]),
        M(["cm³", "cm³", "cm³"], "hh * hh * c", 0, ["Cismin hacmi kaç cm³'tür?", "What is the volume of the solid, in cm³?", "Wie groß ist das Volumen, in cm³?"], ["(1/3) · 3 · {hh}² · {c} = {=hh*hh*c} cm³", "(1/3) · 3 · {hh}² · {c} = {=hh*hh*c} cm³", "(1/3) · 3 · {hh}² · {c} = {=hh*hh*c} cm³"]),
        M(["cm²", "cm²", "cm²"], "3 * hh * (a + b)", 0, ["Cismin yüzey alanı kaç cm²'dir?", "What is the surface area of the solid, in cm²?", "Wie groß ist die Oberfläche, in cm²?"], ["İki koninin yanal alanı: 3 · {hh} · {a} + 3 · {hh} · {b} = {=3*hh*(a+b)} cm²", "Lateral areas of the two cones: 3 · {hh} · {a} + 3 · {hh} · {b} = {=3*hh*(a+b)} cm²", "Mantelflächen der zwei Kegel: 3 · {hh} · {a} + 3 · {hh} · {b} = {=3*hh*(a+b)} cm²"])] },
    // 3: oranlı kutu
    { vars: { i: v(1, 2, 3), a: "pick(i, 1, 2, 1)", b: "pick(i, 2, 3, 3)", c: "pick(i, 3, 4, 4)", k: ar(2, 5), V: "a * b * c * pow(k, 3)" }, where: [],
      text: ["Bir kutunun ayrıtları {a} : {b} : {c} oranındadır ve hacmi {V} cm³'tür (şekil).", "The edges of a box are in the ratio {a} : {b} : {c}, and its volume is {V} cm³ (figure).", "Die Kanten eines Kastens stehen im Verhältnis {a} : {b} : {c}, sein Volumen ist {V} cm³ (Abbildung)."],
      figure: (u, f) => oranKutu(f, u.a, u.b, u.c),
      parts: [M(["cm", "cm", "cm"], "c * k", 0, ["Kutunun en uzun ayrıtı kaç cm'dir?", "How long is the longest edge, in cm?", "Wie lang ist die längste Kante, in cm?"], ["{=a*b*c}k³ = {V} ⇒ k = {k}; en uzun ayrıt {c} · {k} = {=c*k} cm", "{=a*b*c}k³ = {V} ⇒ k = {k}; longest edge {c} · {k} = {=c*k} cm", "{=a*b*c}k³ = {V} ⇒ k = {k}; längste Kante {c} · {k} = {=c*k} cm"]),
        M(["cm²", "cm²", "cm²"], "2 * (a * b + b * c + a * c) * k * k", 0, ["Kutunun yüzey alanı kaç cm²'dir?", "What is the surface area, in cm²?", "Wie groß ist die Oberfläche, in cm²?"], ["2 · ({=a*b} + {=b*c} + {=a*c}) · {=k*k} = {=2*(a*b+b*c+a*c)*k*k} cm²", "2 · ({=a*b} + {=b*c} + {=a*c}) · {=k*k} = {=2*(a*b+b*c+a*c)*k*k} cm²", "2 · ({=a*b} + {=b*c} + {=a*c}) · {=k*k} = {=2*(a*b+b*c+a*c)*k*k} cm²"]),
        M(["cm", "cm", "cm"], "4 * (a + b + c) * k", 0, ["Kutunun bütün ayrıtlarının toplam uzunluğu kaç cm'dir?", "What is the total length of all its edges, in cm?", "Wie lang sind alle Kanten zusammen, in cm?"], ["4 · ({=a*k} + {=b*k} + {=c*k}) = {=4*(a+b+c)*k} cm", "4 · ({=a*k} + {=b*k} + {=c*k}) = {=4*(a+b+c)*k} cm", "4 · ({=a*k} + {=b*k} + {=c*k}) = {=4*(a+b+c)*k} cm"])] },
    // 4: yarıçapı artan küre
    { vars: { r: ar(2, 6), k: v(2, 3) }, where: [],
      text: ["Yarıçapı {r} cm olan küre biçimli bir balon, yarıçapı {k} katına çıkana kadar şişiriliyor (şekil; π = 3 alınız).", "A spherical balloon with radius {r} cm is blown up until its radius is {k} times as large (figure; use π = 3).", "Ein kugelförmiger Ballon mit {r} cm Radius wird aufgeblasen, bis sein Radius das {k}-Fache ist (Abbildung; π = 3)."],
      figure: (u, f) => ikiKure(f, u.k),
      parts: [M(["cm³", "cm³", "cm³"], "4 * pow(r, 3)", 0, ["Balonun ilk hacmi kaç cm³'tür?", "What is the balloon's volume at first, in cm³?", "Wie groß ist das Volumen zu Beginn, in cm³?"], ["(4/3) · 3 · {r}³ = {=4*pow(r,3)} cm³", "(4/3) · 3 · {r}³ = {=4*pow(r,3)} cm³", "(4/3) · 3 · {r}³ = {=4*pow(r,3)} cm³"]),
        M(["", "", ""], "pow(k, 3)", 0, ["Son hacim ilk hacmin kaç katıdır?", "How many times the first volume is the final volume?", "Das Wievielfache des ersten Volumens ist das Endvolumen?"], ["{k}³ = {=pow(k,3)}", "{k}³ = {=pow(k,3)}", "{k}³ = {=pow(k,3)}"]),
        M(["cm²", "cm²", "cm²"], "12 * r * r * (k * k - 1)", 0, ["Balonun yüzey alanı kaç cm² artmıştır?", "By how many cm² has the surface area grown?", "Um wie viele cm² ist die Oberfläche gewachsen?"], ["12 · {=k*r}² − 12 · {r}² = {=12*r*r*(k*k-1)} cm²", "12 · {=k*r}² − 12 · {r}² = {=12*r*r*(k*k-1)} cm²", "12 · {=k*r}² − 12 · {r}² = {=12*r*r*(k*k-1)} cm²"])] },
    // 5: yan ayrıtı verilen piramit
    { vars: { i: v(1, 2, 3, 4), p: "pick(i, 6, 6, 12, 12)", h: "pick(i, 3, 7, 6, 14)", e: "pick(i, 9, 11, 18, 22)" }, where: [],
      text: ["Kare tabanlı düzgün bir piramidin taban ayrıtı {=2*p} cm, yan ayrıtı {e} cm'dir (şekil).", "A regular pyramid with a square base has base edge {=2*p} cm and lateral edge {e} cm (figure).", "Eine gerade quadratische Pyramide hat die Grundkante {=2*p} cm und die Seitenkante {e} cm (Abbildung)."],
      figure: (u, f) => pirAyrit(f, u.p, u.e),
      parts: [M(["cm", "cm", "cm"], "h", 0, ["Piramidin yüksekliği kaç cm'dir?", "What is the height of the pyramid, in cm?", "Wie hoch ist die Pyramide, in cm?"], ["h² = {e}² − ({p}√2)² = {=e*e} − {=2*p*p} = {=h*h} ⇒ h = {h} cm", "h² = {e}² − ({p}√2)² = {=e*e} − {=2*p*p} = {=h*h} ⇒ h = {h} cm", "h² = {e}² − ({p}√2)² = {=e*e} − {=2*p*p} = {=h*h} ⇒ h = {h} cm"]),
        M(["cm³", "cm³", "cm³"], "4 * p * p * h / 3", 0, ["Piramidin hacmi kaç cm³'tür?", "What is its volume, in cm³?", "Wie groß ist ihr Volumen, in cm³?"], ["(1/3) · {=2*p}² · {h} = {=4*p*p*h/3} cm³", "(1/3) · {=2*p}² · {h} = {=4*p*p*h/3} cm³", "(1/3) · {=2*p}² · {h} = {=4*p*p*h/3} cm³"]),
        M(["cm", "cm", "cm"], "sqrt(p * p + h * h)", 2, ["Bir yan yüzün yüksekliği kaç cm'dir?", "What is the height of one side face, in cm?", "Wie hoch ist eine Seitenfläche, in cm?"], ["√({p}² + {h}²) = √{=p*p+h*h} ≈ {=sqrt(p*p+h*h):2} cm", "√({p}² + {h}²) = √{=p*p+h*h} ≈ {=sqrt(p*p+h*h):2} cm", "√({p}² + {h}²) = √{=p*p+h*h} ≈ {=sqrt(p*p+h*h):2} cm"])] },
  ]);

  // ---------- 5) açık uçlu: ambalaj ----------
  yazili("yazili-mat-12-kati-paket", "mat-kati", 12, 2, [
    // 1: koli ve konserveler
    { vars: { r: v(2, 3, 4, 5), h: ar(8, 15) }, where: [],
      text: ["Taban yarıçapı {r} cm, yüksekliği {h} cm olan 6 konserve, 2 sıra × 3 sütun dizilerek tam sığdıkları ve yüksekliği {h} cm olan bir koliye konuyor (şekil; π = 3 alınız).", "Six cans with base radius {r} cm and height {h} cm are set out in 2 rows × 3 columns in a box that they fit exactly and that is {h} cm high (figure; use π = 3).", "Sechs Dosen mit {r} cm Radius und {h} cm Höhe stehen in 2 Reihen × 3 Spalten in einem genau passenden, {h} cm hohen Karton (Abbildung; π = 3)."],
      figure: (u, f) => koli(f, u.r),
      parts: [M(["cm³", "cm³", "cm³"], "24 * r * r * h", 0, ["Kolinin hacmi kaç cm³'tür?", "What is the volume of the box, in cm³?", "Wie groß ist das Volumen des Kartons, in cm³?"], ["{=4*r} · {=6*r} · {h} = {=24*r*r*h} cm³", "{=4*r} · {=6*r} · {h} = {=24*r*r*h} cm³", "{=4*r} · {=6*r} · {h} = {=24*r*r*h} cm³"]),
        M(["cm³", "cm³", "cm³"], "18 * r * r * h", 0, ["Konservelerin toplam hacmi kaç cm³'tür?", "What is the total volume of the cans, in cm³?", "Wie groß ist das Volumen aller Dosen, in cm³?"], ["6 · 3 · {r}² · {h} = {=18*r*r*h} cm³", "6 · 3 · {r}² · {h} = {=18*r*r*h} cm³", "6 · 3 · {r}² · {h} = {=18*r*r*h} cm³"]),
        M(["%", "%", "%"], "25", 0, ["Kolinin hacminin yüzde kaçı boş kalır?", "What percentage of the box's volume stays empty?", "Wie viel Prozent des Kartonvolumens bleiben leer?"], ["({=24*r*r*h} − {=18*r*r*h}) / {=24*r*r*h} = 1/4 ⇒ %25", "({=24*r*r*h} − {=18*r*r*h}) / {=24*r*r*h} = 1/4 ⇒ 25%", "({=24*r*r*h} − {=18*r*r*h}) / {=24*r*r*h} = 1/4 ⇒ 25 %"])] },
    // 2: altıgen prizma kutu
    { vars: { a: ar(2, 6), h: ar(8, 20), T: ar(3, 15) }, where: [],
      text: ["Bir çay kutusu, tabanı kenarı {a} cm olan düzgün altıgen, yüksekliği {h} cm olan dik prizmadır (şekil). Kenarı {a} cm olan bir eşkenar üçgenin alanı yaklaşık {T} cm² alınacaktır.", "A tea box is a right prism with a regular hexagonal base of side {a} cm and height {h} cm (figure). Take the area of an equilateral triangle with side {a} cm as about {T} cm².", "Eine Teedose ist ein gerades Prisma mit einem regelmäßigen Sechseck der Seite {a} cm als Grundfläche und {h} cm Höhe (Abbildung). Nimm die Fläche eines gleichseitigen Dreiecks der Seite {a} cm als etwa {T} cm² an."],
      figure: (u, f) => altigen(f, u.a, u.h),
      parts: [M(["cm²", "cm²", "cm²"], "6 * a * h", 0, ["Kutunun yanal alanı kaç cm²'dir?", "What is the lateral area of the box, in cm²?", "Wie groß ist die Mantelfläche, in cm²?"], ["6 · {a} · {h} = {=6*a*h} cm²", "6 · {a} · {h} = {=6*a*h} cm²", "6 · {a} · {h} = {=6*a*h} cm²"]),
        M(["cm²", "cm²", "cm²"], "6 * T", 0, ["Kutunun taban alanı yaklaşık kaç cm²'dir?", "About how large is the base area, in cm²?", "Wie groß ist die Grundfläche ungefähr, in cm²?"], ["Altıgen 6 eşkenar üçgendir: 6 · {T} = {=6*T} cm²", "The hexagon is 6 equilateral triangles: 6 · {T} = {=6*T} cm²", "Das Sechseck besteht aus 6 gleichseitigen Dreiecken: 6 · {T} = {=6*T} cm²"]),
        M(["cm³", "cm³", "cm³"], "6 * T * h", 0, ["Kutunun hacmi yaklaşık kaç cm³'tür?", "About how large is the volume, in cm³?", "Wie groß ist das Volumen ungefähr, in cm³?"], ["{=6*T} · {h} = {=6*T*h} cm³", "{=6*T} · {h} = {=6*T*h} cm³", "{=6*T} · {h} = {=6*T*h} cm³"])] },
    // 3: birleştirilen küpler
    { vars: { a: v(1, 2, 3), n: v(2, 3) }, where: [],
      text: ["Ayrıtı {a} cm olan {=pow(n,3)} eş küp, şekildeki gibi birleştirilerek tek bir büyük küp yapılıyor.", "{=pow(n,3)} identical cubes with edge {a} cm are joined into one large cube as in the figure.", "{=pow(n,3)} gleiche Würfel mit {a} cm Kante werden wie in der Abbildung zu einem großen Würfel zusammengesetzt."],
      figure: (u, f) => kupler(f, u.n),
      parts: [M(["cm", "cm", "cm"], "n * a", 0, ["Büyük küpün ayrıtı kaç cm'dir?", "How long is the edge of the large cube, in cm?", "Wie lang ist die Kante des großen Würfels, in cm?"], ["{n} · {a} = {=n*a} cm", "{n} · {a} = {=n*a} cm", "{n} · {a} = {=n*a} cm"]),
        M(["cm²", "cm²", "cm²"], "6 * n * n * a * a", 0, ["Büyük küpün yüzey alanı kaç cm²'dir?", "What is the surface area of the large cube, in cm²?", "Wie groß ist die Oberfläche des großen Würfels, in cm²?"], ["6 · {=n*a}² = {=6*n*n*a*a} cm²", "6 · {=n*a}² = {=6*n*n*a*a} cm²", "6 · {=n*a}² = {=6*n*n*a*a} cm²"]),
        M(["", "", ""], "if(n == 2, 0, 1)", 0, ["Büyük küpün dışından hiç görünmeyen kaç küçük küp vardır?", "How many small cubes cannot be seen at all from outside the large cube?", "Wie viele kleine Würfel sind von außen überhaupt nicht zu sehen?"], ["İçte kalanlar ({n} − 2)³ = {=pow(n-2,3)}", "The inner ones: ({n} − 2)³ = {=pow(n-2,3)}", "Die inneren: ({n} − 2)³ = {=pow(n-2,3)}"])] },
    // 4: üçgen prizma çikolata kutusu
    { vars: { a: ar(4, 9), L: ar(15, 30), T: ar(7, 35), n: v(6, 8, 12) }, where: [],
      text: ["Bir çikolata kutusu, tabanları kenarı {a} cm olan eşkenar üçgen, uzunluğu {L} cm olan dik üçgen prizmadır (şekil). Taban üçgeninin alanı yaklaşık {T} cm² alınacaktır.", "A chocolate box is a right triangular prism with equilateral bases of side {a} cm and length {L} cm (figure). Take the area of the base triangle as about {T} cm².", "Eine Schokoladenschachtel ist ein gerades Dreiecksprisma mit gleichseitigen Grundflächen der Seite {a} cm und der Länge {L} cm (Abbildung). Nimm die Grundfläche als etwa {T} cm² an."],
      figure: (u, f) => ucPrizma(f, u.a, u.L),
      parts: [M(["cm²", "cm²", "cm²"], "3 * a * L + 2 * T", 0, ["Kutunun yapımında yaklaşık kaç cm² karton kullanılır?", "About how many cm² of card make up the box?", "Wie viele cm² Karton braucht die Schachtel ungefähr?"], ["3 · {a} · {L} + 2 · {T} = {=3*a*L+2*T} cm²", "3 · {a} · {L} + 2 · {T} = {=3*a*L+2*T} cm²", "3 · {a} · {L} + 2 · {T} = {=3*a*L+2*T} cm²"]),
        M(["cm³", "cm³", "cm³"], "T * L", 0, ["Kutunun hacmi yaklaşık kaç cm³'tür?", "About how large is the volume, in cm³?", "Wie groß ist das Volumen ungefähr, in cm³?"], ["{T} · {L} = {=T*L} cm³", "{T} · {L} = {=T*L} cm³", "{T} · {L} = {=T*L} cm³"]),
        M(["cm²", "cm²", "cm²"], "n * (3 * a * L + 2 * T)", 0, ["{n} kutu için toplam kaç cm² karton gerekir?", "How many cm² of card do {n} boxes need?", "Wie viele cm² Karton brauchen {n} Schachteln?"], ["{n} · {=3*a*L+2*T} = {=n*(3*a*L+2*T)} cm²", "{n} · {=3*a*L+2*T} = {=n*(3*a*L+2*T)} cm²", "{n} · {=3*a*L+2*T} = {=n*(3*a*L+2*T)} cm²"])] },
    // 5: şampuan şişesi, büyük boy
    { vars: { a: v(4, 5, 6, 8), h: v(10, 15, 20), p: v(20, 25, 50) }, where: ["(h * (100 + p)) % 100 == 0"],
      text: ["Kare prizma biçimindeki bir şampuan şişesinin taban kenarı {a} cm, iç yüksekliği {h} cm'dir (şekil). Aynı taban ile yapılacak büyük boy şişe %{p} daha fazla şampuan alacaktır.", "A shampoo bottle shaped like a square prism has base side {a} cm and inner height {h} cm (figure). A large size with the same base will hold {p}% more shampoo.", "Eine Shampooflasche in Form eines quadratischen Prismas hat die Grundkante {a} cm und die Innenhöhe {h} cm (Abbildung). Eine große Flasche mit gleicher Grundfläche soll {p} % mehr fassen."],
      figure: (u, f) => sise(f, u.a, u.h),
      parts: [M(["mL", "mL", "mL"], "a * a * h", 0, ["Şişe kaç mL şampuan alır? (1 mL = 1 cm³)", "How many mL does the bottle hold? (1 mL = 1 cm³)", "Wie viele mL fasst die Flasche? (1 mL = 1 cm³)"], ["{a} · {a} · {h} = {=a*a*h} mL", "{a} · {a} · {h} = {=a*a*h} mL", "{a} · {a} · {h} = {=a*a*h} mL"]),
        M(["cm", "cm", "cm"], "h * (100 + p) / 100", 1, ["Büyük boy şişenin iç yüksekliği kaç cm olmalıdır?", "What must the inner height of the large bottle be, in cm?", "Wie hoch muss die große Flasche innen sein, in cm?"], ["Taban aynı, hacim {=(100+p)/100:2} katı ⇒ yükseklik {h} · {=(100+p)/100:2} = {=h*(100+p)/100:1} cm", "Same base, {=(100+p)/100:2} times the volume ⇒ height {h} · {=(100+p)/100:2} = {=h*(100+p)/100:1} cm", "Gleiche Grundfläche, {=(100+p)/100:2}-faches Volumen ⇒ Höhe {h} · {=(100+p)/100:2} = {=h*(100+p)/100:1} cm"]),
        M(["cm²", "cm²", "cm²"], "4 * a * h * (100 + p) / 100", 1, ["Büyük boy şişenin yan yüzlerinin toplam alanı kaç cm²'dir?", "What is the total area of the large bottle's side faces, in cm²?", "Wie groß sind die Seitenflächen der großen Flasche zusammen, in cm²?"], ["4 · {a} · {=h*(100+p)/100:1} = {=4*a*h*(100+p)/100:1} cm²", "4 · {a} · {=h*(100+p)/100:1} = {=4*a*h*(100+p)/100:1} cm²", "4 · {a} · {=h*(100+p)/100:1} = {=4*a*h*(100+p)/100:1} cm²"])] },
  ]);
})();
