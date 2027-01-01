// MATEMATİK · 12. sınıf (Maarif MAT.12 Geometrik Şekiller: çemberin elemanları, çemberde açılar, kiriş ve teğet özellikleri,
// daire alanı): çember planları. Birbirinin merkezinden geçen iki çember, köşegeni çap olan kirişler dörtgeni, iki çemberin
// ortak teğet sayısı, havuz çevresindeki çit, 120° yayın kirişi; çevresi alanına eşit dilim, dik teğetler arasındaki bölge,
// ölçüleri aritmetik dizi olan yaylar, dairesel pistte karşılaşan koşucular, alanı küçük daireye eşit halka; açık uçlu
// çember planları, çember ve kare, teğetler (#305). Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-12-cember-plan.js koordinatlarla, sayısal aramayla ve adım adım sayarak bağımsız bulur.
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

  // ---------- çember şekilleri ----------
  // S(f, W, H): çizim tuvali; açı derece, matematik yönü
  const tuval = (f, W = 300, H = 220) => {
    const s = f.svg(W, H), T = {
      s,
      nk: (c, r, a) => [c[0] + r * Math.cos((a * Math.PI) / 180), c[1] - r * Math.sin((a * Math.PI) / 180)],
      cem: (c, r, cls = "ln") => { s.add(f.circle(c[0], c[1], r, cls)); return T; },
      dol: (c, r, cls = "liq") => { s.add(f.circle(c[0], c[1], r, cls)); return T; },
      cz: (p, q, cls = "ln") => { s.add(f.line(p[0], p[1], q[0], q[1], cls)); return T; },
      nok: (p, ad, dx = 0, dy = -8, o = {}) => { s.add(f.dot(p[0], p[1], 2.8)); if (ad) s.add(et(f, p[0] + dx, p[1] + dy, ad, { size: 12, cls: "b", ...o })); return T; },
      yaz: (p, t, o = {}) => { s.add(et(f, p[0], p[1], t, { size: 12, halo: true, ...o })); return T; },
      orta: (p, q, t, u = 10, o = {}) => { const n = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / n, ny = (q[0] - p[0]) / n; s.add(et(f, (p[0] + q[0]) / 2 + nx * u, (p[1] + q[1]) / 2 + ny * u + 4, t, { size: 12, cls: "b", halo: true, ...o })); return T; },
      dilim: (c, r, a1, a2, cls = "liq") => { const p = T.nk(c, r, a1), q = T.nk(c, r, a2), d = (((a2 - a1) % 360) + 360) % 360; s.add(f.path(`M${c[0]},${c[1]} L${p[0]},${p[1]} A${r},${r} 0 ${d > 180 ? 1 : 0} 0 ${q[0]},${q[1]} Z`, cls)); return T; },
      yay: (c, r, a1, a2, cls = "plot") => { const p = T.nk(c, r, a1), q = T.nk(c, r, a2), d = (((a2 - a1) % 360) + 360) % 360; s.add(f.path(`M${p[0]},${p[1]} A${r},${r} 0 ${d > 180 ? 1 : 0} 0 ${q[0]},${q[1]}`, cls)); return T; },
      dik: (V, A, B, k = 8) => { const u = (P) => { const n = Math.hypot(P[0] - V[0], P[1] - V[1]); return [((P[0] - V[0]) / n) * k, ((P[1] - V[1]) / n) * k]; }, a = u(A), b = u(B); s.add(f.polyline([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], "thin")); return T; },
    };
    return T;
  };
  // P dış noktasından iki teğet; açı yarıçapı r (px), PO uzaklığı d (px)
  const tegetler = (T, O, r, d, aP = 180) => { const P = T.nk(O, d, aP), t = Math.acos(r / d) * 180 / Math.PI, A = T.nk(O, r, aP + t), B = T.nk(O, r, aP - t); return { P, A, B }; };
  const konum = (f, r, ds) => { const T = tuval(f, 320, 220), O = [100, 110], R = 80; T.dol(O, R, "liq").cem(O, R).nok(O, "O", -10, 4); ds.forEach((d, i) => { const a = 30 + i * 72, p = T.nk(O, Math.min((d / r) * R, 98), a); T.nok(p, "ABCDE"[i], 6, -6); T.yaz([238, 50 + i * 26], "|O" + "ABCDE"[i] + "| = " + d + " cm", { a: "start", size: 12 }); }); T.cz(O, T.nk(O, R, 300), "dash").orta(O, T.nk(O, R, 300), r + " cm", 10); return T.s; };
  const icNokta = (f, p, q) => { const T = tuval(f, 320, 200), O = [160, 100], R = 80, d = ((q - p) / (p + q)) * R, P = [O[0] - d, O[1]], A = [O[0] - R, O[1]], B = [O[0] + R, O[1]]; T.cem(O, R).cz(A, B, "dash").nok(O, "O", 0, -8).nok(P, "P", 0, -8).nok(A, "", 0).nok(B, "", 0); T.orta(A, P, p + " cm", 14).orta(P, B, q + " cm", 14); return T.s; };
  const yaydan = (f, a, L) => { const T = tuval(f, 300, 210), O = [150, 110], R = 80; T.cem(O, R, "thin").dilim(O, R, 90 - a / 2, 90 + a / 2).cz(O, T.nk(O, R, 90 - a / 2)).cz(O, T.nk(O, R, 90 + a / 2)).yay(O, R, 90 - a / 2, 90 + a / 2).nok(O, "O", 0, 18); T.yaz([O[0], O[1] - 22], a + "°", { cls: "b" }).yaz(T.nk(O, R + 14, 90), L + " cm", { cls: "b" }); return T.s; };
  const zincir = (f, n) => { const T = tuval(f, 330, 140), r = Math.min(150 / n, 26), x0 = (330 - 2 * r * n) / 2, y = 70; for (let i = 0; i < n; i++) T.dol([x0 + r + 2 * r * i, y], r, "liq").cem([x0 + r + 2 * r * i, y], r); T.cz([x0, y + r + 12], [x0 + 2 * r * n, y + r + 12], "ln").cz([x0, y + r + 6], [x0, y + r + 18]).cz([x0 + 2 * r * n, y + r + 6], [x0 + 2 * r * n, y + r + 18]).yaz([165, y + r + 30], "?", { cls: "b" }); return T.s; };
  const esKiris = (f, p, q) => { const T = tuval(f, 300, 220), O = [150, 110], R = 85, e = 44, w = Math.sqrt(R * R - e * e); const A = [O[0] - w, O[1] - e], B = [O[0] + w, O[1] - e], C = [O[0] - w * 0.2 - e * 0.98, 0], t = 0.5; const C1 = T.nk(O, R, 200), D1 = T.nk(O, R, 200 + 2 * (Math.acos(e / R) * 180 / Math.PI)); T.cem(O, R).cz(A, B).cz(C1, D1).nok(O, "O", 10, 4); const H1 = [O[0], O[1] - e], m = [(C1[0] + D1[0]) / 2, (C1[1] + D1[1]) / 2]; T.cz(O, H1, "dash").cz(O, m, "dash").dik(H1, O, B).dik(m, O, D1); T.yaz([O[0] + 14, O[1] - e / 2 + 4], "k", { cls: "b" }).yaz([(O[0] + m[0]) / 2 - 6, (O[1] + m[1]) / 2 - 4], "k", { cls: "b" }); T.orta(A, B, "AB", -12).orta(C1, D1, "CD", 12); return T.s; };
  const tegetUcgen = (f) => { const T = tuval(f, 320, 210), O = [210, 105], R = 60, { P, A, B } = tegetler(T, O, R, 170); const K = T.nk(O, R, 180), yon = [0, 1], C = [K[0], K[1] - 50], D = [K[0], K[1] + 50]; const tA = (P2, Q, X) => P2; T.cem(O, R).cz(P, A).cz(P, B).nok(A, "A", 4, -8).nok(B, "B", 4, 16).nok(O, "O", 8, 4); const yC = P[1] + ((K[0] - P[0]) / (A[0] - P[0])) * (A[1] - P[1]), yD = P[1] + ((K[0] - P[0]) / (B[0] - P[0])) * (B[1] - P[1]); const Cc = [K[0], yC], Dd = [K[0], yD]; T.s.add(f.poly([P, Cc, Dd], "liq")); T.cz(P, A).cz(P, B).cz(Cc, Dd, "plot").nok(Cc, "C", -10, -6).nok(Dd, "D", -10, 16).nok(K, "T", -12, 4).nok(P, "P", -10, 4); return T.s; };
  const kesisen = (f, u) => { const T = tuval(f, 330, 220), k = 80 / Math.max(u.r1, u.r2), O1 = [165 - u.x1 * k, 110], O2 = [165 + u.x2 * k, 110], A = [165, 110 - u.h * k], B = [165, 110 + u.h * k]; T.cem(O1, u.r1 * k).cem(O2, u.r2 * k).cz(O1, O2, "dash").cz(A, B, "plot").cz(O1, A, "thin").cz(O2, A, "thin").nok(O1, "O₁", -6, 16).nok(O2, "O₂", 6, 16).nok(A, "A", 6, -6).nok(B, "B", 6, 16); T.yaz([O1[0] - 6, O1[1] + 34], "r₁ = " + u.r1 + " cm", { cls: "b", a: "end" }).yaz([O2[0] + 6, O2[1] + 34], "r₂ = " + u.r2 + " cm", { cls: "b", a: "start" }); return T.s; };
  const icAlti = (f, n) => { const T = tuval(f, 240, 210), O = [120, 105], R = 85, P = Array.from({ length: n }, (_, i) => T.nk(O, R, 90 + (360 * i) / n)); T.cem(O, R); T.s.add(f.poly(P, "liq"), f.poly(P, "ln")); T.nok(O, "O", 8, 4).cz(O, P[0], "dash").orta(O, P[0], "r", 8); return T.s; };
  const kareTeget = (f) => { const T = tuval(f, 300, 230), O = [150, 100], R = 80, s = 1.6 * R, yb = O[1] + R; T.cem(O, R).cz([20, yb], [280, yb]); const Q = [[O[0] - s / 2, yb], [O[0] + s / 2, yb], [O[0] + s / 2, yb - s], [O[0] - s / 2, yb - s]]; T.s.add(f.poly(Q, "liq"), f.poly(Q, "ln")); T.nok(O, "O", 8, 4).cz(O, [O[0], O[1] - R], "dash").orta(O, [O[0], O[1] - R], "r", 8).yaz([O[0], yb + 16], dil(f, "teğet doğru", "tangent line", "Tangente"), { size: 11, cls: "mut" }); return T.s; };
  const noktalar = (f, n, i, j) => { const T = tuval(f, 260, 256), O = [130, 124], R = 95, P = Array.from({ length: n }, (_, k) => T.nk(O, R, 270 - (360 * k) / n)); T.cem(O, R); P.forEach((p) => T.nok(p)); T.s.add(f.poly([P[0], P[i], P[j]], "liq"), f.poly([P[0], P[i], P[j]], "ln")); [[0, "A₀"], [i, "A" + String(i).split("").map((c) => "₀₁₂₃₄₅₆₇₈₉"[c]).join("")], [j, "A" + String(j).split("").map((c) => "₀₁₂₃₄₅₆₇₈₉"[c]).join("")]].forEach(([k, e]) => { const q = T.nk(O, R + 16, 270 - (360 * k) / n); T.yaz([q[0], q[1] + 4], e, { cls: "b" }); }); return T.s; };
  const carklar = (f, m) => { const T = tuval(f, 300, 220), O = [130, 120], R = 70, r = R / Math.min(m, 4); T.dol(O, R, "liq").cem(O, R).nok(O, "", 0); const C = T.nk(O, R + r, 30); T.cem(C, r).nok(C, "", 0).cz(C, T.nk(C, r, 100), "plot"); T.yaz([O[0], O[1] + 4], "R", { cls: "b" }).yaz([C[0] + r + 10, C[1]], "r", { cls: "b", a: "start" }); T.s.add(f.path(`M${O[0] + (R + 2 * r + 12) * Math.cos(0.3)},${O[1] - (R + 2 * r + 12) * Math.sin(0.3)} A${R + 2 * r + 12},${R + 2 * r + 12} 0 0 0 ${O[0] + (R + 2 * r + 12) * Math.cos(1.6)},${O[1] - (R + 2 * r + 12) * Math.sin(1.6)}`, "dash")); return T.s; };
  const ucCember = (f) => { const T = tuval(f, 320, 190), R = 64, y0 = 160, A = [160 - R, y0 - R], B = [160 + R, y0 - R], r = R / 4, C = [160, y0 - r]; T.cz([10, y0], [310, y0]).dol(A, R, "liq").cem(A, R).dol(B, R, "liq").cem(B, R).dol(C, r, "liq2").cem(C, r).nok(A, "", 0).nok(B, "", 0); T.cz(A, [A[0], y0], "dash").orta(A, [A[0], y0], "R", 10); T.yaz([C[0], y0 + 15], "r = ?", { cls: "b" }); return T.s; };
  const OK = { i: v(1, 2, 3, 4, 5), h: "pick(i, 12, 12, 24, 24, 8)", x1: "pick(i, 5, 5, 7, 7, 6)", r1: "pick(i, 13, 13, 25, 25, 10)", x2: "pick(i, 9, 16, 10, 18, 15)", r2: "pick(i, 15, 20, 26, 30, 17)", d: "x1 + x2" };
  const DRT = { i: v(1, 2, 3, 4, 5), ab: "pick(i, 7, 15, 16, 25, 33)", bc: "pick(i, 24, 20, 63, 60, 56)", cd: "pick(i, 15, 7, 33, 39, 16)", ad: "pick(i, 20, 24, 56, 52, 63)", ac: "pick(i, 25, 25, 65, 65, 65)" };
  // birbirinin merkezinden geçen iki eş çember
  const esMerkez = (f) => { const T = tuval(f, 300, 210), R = 70, O1 = [115, 105], O2 = [185, 105], A = [150, 105 - R * Math.sin(Math.PI / 3)], B = [150, 105 + R * Math.sin(Math.PI / 3)]; T.cem(O1, R).cem(O2, R); T.s.add(f.poly([O1, A, O2, B], "liq")); T.cz(O1, A).cz(A, O2).cz(O2, B).cz(B, O1).cz(O1, O2, "dash").cz(A, B, "dash").nok(O1, "O₁", -14, 4).nok(O2, "O₂", 14, 4).nok(A, "A", 0, -8).nok(B, "B", 0, 18); return T.s; };
  // köşegeni çap olan kirişler dörtgeni
  const capli = (f, u) => { const T = tuval(f, 280, 230), O = [140, 115], R = 90, A = T.nk(O, R, 180), C = T.nk(O, R, 0), tb = (Math.acos((u.ab * u.ab - u.bc * u.bc) / (u.ac * u.ac)) * 180) / Math.PI, td = (Math.acos((u.cd * u.cd - u.ad * u.ad) / (u.ac * u.ac)) * 180) / Math.PI, B = T.nk(O, R, 180 - (180 - tb) / 1 + 0), D = T.nk(O, R, -td);
    const Bp = T.nk(O, R, 180 - (Math.acos(1 - (u.ab * u.ab) / (2 * (u.ac / 2) ** 2)) * 180) / Math.PI), Dp = T.nk(O, R, 180 + (Math.acos(1 - (u.ad * u.ad) / (2 * (u.ac / 2) ** 2)) * 180) / Math.PI);
    T.cem(O, R); T.s.add(f.poly([A, Bp, C, Dp], "liq")); T.cz(A, Bp).cz(Bp, C).cz(C, Dp).cz(Dp, A).cz(A, C, "dash").nok(O, "O", 0, 16).nok(A, "A", -12, 4).nok(C, "C", 12, 4).nok(Bp, "B", 0, -8).nok(Dp, "D", 0, 18).dik(Bp, A, C).dik(Dp, A, C);
    T.orta(A, Bp, String(u.ab), -12).orta(Bp, C, String(u.bc), -12).orta(C, Dp, String(u.cd), -12); return T.s; };
  // iki çember: yarıçaplar ve merkezler arası (ölçeksiz)
  const ikiCember = (f, R, r, d) => { const T = tuval(f, 320, 170), O1 = [100, 85], O2 = [230, 85]; T.cem(O1, 62).cem(O2, 30).cz(O1, O2, "dash").nok(O1, "", 0).nok(O2, "", 0).cz(O1, T.nk(O1, 62, 120), "thin").cz(O2, T.nk(O2, 30, 60), "thin"); T.yaz([O1[0] - 14, O1[1] - 24], R + " cm", { cls: "b" }).yaz([O2[0] + 18, O2[1] - 22], r + " cm", { cls: "b" }).yaz([165, O1[1] + 16], typeof d === "number" ? "d = " + d + " cm" : "d", { cls: "b" }).yaz([160, 160], dil(f, "şekil ölçekli değildir", "figure not to scale", "nicht maßstäblich"), { size: 10, cls: "mut" }); return T.s; };
  // havuz ve çevresindeki çit
  const havuz = (f) => { const T = tuval(f, 260, 220), O = [130, 110]; T.cem(O, 92, "dash").dol(O, 70, "liq").cem(O, 70).cz([O[0] + 70, O[1]], [O[0] + 92, O[1]]).yaz([O[0] + 81, O[1] - 8], "x", { cls: "b" }).nok(O, "O", 0, 16); T.yaz([O[0], 14], dil(f, "çit", "fence", "Zaun"), { size: 11, cls: "mut" }); return T.s; };
  // 120° yayın kirişi
  const kiris120 = (f) => { const T = tuval(f, 260, 220), O = [130, 116], R = 90, A = T.nk(O, R, 150), B = T.nk(O, R, 30), H = [O[0], A[1]]; T.cem(O, R).cz(A, B).cz(O, A).cz(O, B).cz(O, H, "dash").dik(H, O, B).nok(O, "O", 0, 16).nok(A, "A", -10, 0).nok(B, "B", 10, 0); T.yaz([O[0] + 8, O[1] - 12], "120°", { cls: "b", a: "start" }).yaz([O[0] - 8, (O[1] + H[1]) / 2 + 2], "?", { cls: "b", a: "end" }); return T.s; };
  // dik teğetler
  const dikTeget = (f) => { const T = tuval(f, 280, 220), O = [170, 120], R = 66, P = [O[0] - R, O[1] - R], A = [O[0] - R, O[1]], B = [O[0], O[1] - R]; T.cem(O, R); T.s.add(f.path(`M${P[0]},${P[1]} L${A[0]},${A[1]} A${R},${R} 0 0 1 ${B[0]},${B[1]} Z`, "liq")); T.cz([P[0], P[1] - 10], [A[0], A[1] + 60]).cz([P[0] - 10, P[1]], [B[0] + 80, B[1]]).cz(O, A, "dash").cz(O, B, "dash").dik(P, A, B).nok(P, "P", -10, -6).nok(A, "A", -12, 4).nok(B, "B", 0, -8).nok(O, "O", 8, 14); return T.s; };
  // yaylara ayrılmış çember
  const yaylar = (f, n) => { const T = tuval(f, 240, 220), O = [120, 110], R = 85; T.cem(O, R); let a = 90; for (let k = 0; k < n; k++) { const p = T.nk(O, R, a); T.nok(p); a -= 360 / n + (k - (n - 1) / 2) * (20 / n); } T.yaz([O[0], O[1] + 4], dil(f, n + " yay", n + " arcs", n + " Bögen"), { size: 11, cls: "mut" }); return T.s; };
  // dairesel pist
  const pist = (f) => { const T = tuval(f, 260, 220), O = [130, 110], R = 82; T.cem(O, R + 8, "thin").cem(O, R - 8, "thin").nok(T.nk(O, R, 90), "A", 0, -12).nok(T.nk(O, R, 90), "", 0); T.s.add(f.arrow(O[0] + 20, O[1] - R + 4, O[0] + 50, O[1] - R + 16, "ln", 6), f.arrow(O[0] - 20, O[1] - R + 4, O[0] - 50, O[1] - R + 16, "dash", 6)); T.yaz([O[0], O[1] + 4], "r", { cls: "b" }).cz(O, T.nk(O, R, 250), "dash"); return T.s; };
  // halka
  const halka = (f) => { const T = tuval(f, 240, 220), O = [120, 110]; T.dol(O, 90, "liq").cem(O, 90).dol(O, 52, "liq2").cem(O, 52).cz(O, T.nk(O, 52, 30), "thin").cz(O, T.nk(O, 90, 150), "thin").yaz(T.nk(O, 30, 30), "r", { cls: "b" }).yaz(T.nk(O, 70, 150), "R", { cls: "b" }); return T.s; };
  // dilim
  const dilimSek = (f, a) => { const T = tuval(f, 260, 210), O = [130, 160], R = 120; T.dilim(O, R, 90 - a / 2, 90 + a / 2).cz(O, T.nk(O, R, 90 - a / 2)).cz(O, T.nk(O, R, 90 + a / 2)).yay(O, R, 90 - a / 2, 90 + a / 2, "ln").nok(O, "O", 0, 16).yaz([O[0], O[1] - 22], a + "°", { cls: "b" }).orta(O, T.nk(O, R, 90 + a / 2), "r", -10); return T.s; };

  // ---------- 1) orta ----------
  kalip("mat-12-cember-plan-orta", "mat-geometri", 12, 2, [
    // 1: birbirinin merkezinden geçen iki eş çember
    K({ r: ar(3, 15) }, "4 * r", ["2 * r", "3 * r", "6 * r", "4 * r + 2"], [],
      ["Yarıçapları {r} cm olan O₁ ve O₂ merkezli iki eş çember, her biri öbürünün merkezinden geçecek biçimde çizilmiş ve A, B noktalarında kesişmiştir (şekil). O₁AO₂B dörtgeninin çevresi kaç cm'dir?", "Two equal circles with centres O₁, O₂ and radius {r} cm are drawn so that each passes through the other's centre; they meet at A and B (figure). What is the perimeter of the quadrilateral O₁AO₂B, in cm?", "Zwei gleiche Kreise um O₁ und O₂ mit dem Radius {r} cm gehen jeweils durch den Mittelpunkt des anderen und schneiden sich in A und B (Abbildung). Wie groß ist der Umfang des Vierecks O₁AO₂B, in cm?"],
      [["A her iki çemberin üzerinde: |O₁A| = |O₂A| = {r}; B de öyle.", "A lies on both circles: |O₁A| = |O₂A| = {r}; so does B.", "A liegt auf beiden Kreisen: |O₁A| = |O₂A| = {r}; ebenso B."], "Ç = 4 · {r} = {y} cm"],
      { unit: "cm", figure: (u, f) => esMerkez(f) }),
    // 2: köşegeni çap olan kirişler dörtgeni
    K({ ...DRT }, "ad", ["ac - cd", "ab + bc - cd", "cd", "ac"], [],
      ["ABCD dörtgeninin köşeleri bir çember üzerindedir ve [AC] çemberin çapıdır. |AB| = {ab} cm, |BC| = {bc} cm ve |CD| = {cd} cm olduğuna göre |AD| kaç cm'dir (şekil)?", "The vertices of ABCD lie on a circle, and [AC] is a diameter. If |AB| = {ab} cm, |BC| = {bc} cm and |CD| = {cd} cm, how long is |AD|, in cm (figure)?", "Die Ecken von ABCD liegen auf einem Kreis, und [AC] ist ein Durchmesser. Mit |AB| = {ab} cm, |BC| = {bc} cm und |CD| = {cd} cm: Wie lang ist |AD|, in cm (Abbildung)?"],
      [["Çapı gören çevre açılar dik: B ve D açıları 90°.", "Inscribed angles on a diameter are right angles: the angles at B and D are 90°.", "Umfangswinkel über einem Durchmesser sind rechte Winkel: bei B und D je 90°."], "|AC|² = {ab}² + {bc}² = {=ac*ac}", "|AD| = √({=ac*ac} − {cd}²) = {y} cm"],
      { unit: "cm", figure: (u, f) => capli(f, u) }),
    // 3: iki çemberin ortak teğet sayısı
    K({ R: ar(6, 12), r: ar(1, 4), c: v(1, 2, 3, 4), j: ar(1, 5), m: ar(1, 7), d: "pick(c, R + r + j, R + r, R - r + m, R - r)" }, "pick(c, 4, 3, 2, 1)", ["y % 4 + 1", "(y + 1) % 4 + 1", "(y + 2) % 4 + 1", "5"], ["m < 2 * r"],
      ["Yarıçapları {R} cm ve {r} cm olan iki çemberin merkezleri arasındaki uzaklık {d} cm'dir (şekil ölçekli değildir). Bu iki çemberin ikisine birden teğet olan kaç doğru çizilebilir?", "Two circles with radii {R} cm and {r} cm have centres {d} cm apart (the figure is not to scale). How many lines touch both circles?", "Zwei Kreise mit den Radien {R} cm und {r} cm haben Mittelpunkte im Abstand {d} cm (die Abbildung ist nicht maßstäblich). Wie viele Geraden berühren beide Kreise?"],
      [["Toplam {=R+r}, fark {=R-r}; d = {d} ile karşılaştır.", "Sum {=R+r}, difference {=R-r}; compare with d = {d}.", "Summe {=R+r}, Differenz {=R-r}; vergleiche mit d = {d}."], ["d > R + r: ayrık, 4; d = R + r: dıştan teğet, 3; R − r < d < R + r: kesişen, 2; d = R − r: içten teğet, 1", "d > R + r: apart, 4; d = R + r: touching outside, 3; R − r < d < R + r: crossing, 2; d = R − r: touching inside, 1", "d > R + r: getrennt, 4; d = R + r: außen berührend, 3; R − r < d < R + r: schneidend, 2; d = R − r: innen berührend, 1"], ["Cevap: {y}", "Answer: {y}", "Antwort: {y}"]],
      { figure: (u, f) => ikiCember(f, u.R, u.r, u.d) }),
    // 4: havuz çevresindeki çit
    K({ R: ar(5, 30), L: v(12, 18, 24, 30, 36, 48, 60) }, "L / 6", ["L / 3", "L / 2", "L / 12", "L"], [],
      ["Yarıçapı {R} m olan dairesel bir havuzun çevresine, havuzun kenarından her yerde eşit uzaklıkta dairesel bir çit çekiliyor. Çitin uzunluğu havuzun çevresinden {L} m fazladır (şekil). Çit havuzun kenarından kaç m uzaktadır? (π = 3 alınız.)", "A circular fence is put round a circular pool with radius {R} m, at the same distance from the edge everywhere. The fence is {L} m longer than the pool's circumference (figure). How far is the fence from the edge of the pool, in m? (Use π = 3.)", "Um ein kreisförmiges Becken mit {R} m Radius wird überall im gleichen Abstand vom Rand ein kreisförmiger Zaun gezogen. Der Zaun ist {L} m länger als der Beckenumfang (Abbildung). Wie weit ist der Zaun vom Beckenrand entfernt, in m? (π = 3.)"],
      ["2 · 3 · ({R} + x) − 2 · 3 · {R} = {L}", "6x = {L} ⇒ x = {y} m"],
      { unit: "m", figure: (u, f) => havuz(f) }),
    // 5: 120° yayın kirişinin merkeze uzaklığı
    K({ r: ar(2, 15, 1) }, "r", ["2 * r", "r / 4", "3 * r", "r + 1"], [],
      ["O merkezli, yarıçapı {=2*r} cm olan çemberde AB yayının ölçüsü 120°'dir. [AB] kirişinin merkeze uzaklığı kaç cm'dir (şekil)?", "In the circle with centre O and radius {=2*r} cm, the arc AB measures 120°. How far is the chord [AB] from the centre, in cm (figure)?", "Im Kreis um O mit dem Radius {=2*r} cm misst der Bogen AB 120°. Wie weit ist die Sehne [AB] vom Mittelpunkt entfernt, in cm (Abbildung)?"],
      [["OAB ikizkenar, tepe açısı 120°: taban açıları 30°.", "OAB is isosceles with apex angle 120°: base angles 30°.", "OAB ist gleichschenklig mit Spitzenwinkel 120°: Basiswinkel 30°."], ["30° karşısındaki kenar hipotenüsün yarısı: {=2*r} / 2 = {y} cm", "The side opposite 30° is half the hypotenuse: {=2*r} / 2 = {y} cm", "Die Seite gegenüber 30° ist die halbe Hypotenuse: {=2*r} / 2 = {y} cm"]],
      { unit: "cm", figure: (u, f) => kiris120(f) }),
  ]);

  // ---------- 2) zor ----------
  kalip("mat-12-cember-plan-zor", "mat-geometri", 12, 3, [
    // 1: çevresi alanına sayıca eşit dilim
    K({ a: v(20, 30, 40, 48, 60, 80, 120, 240) }, "240 / a + 2", ["240 / a", "240 / a + 4", "2 * (240 / a + 2)", "240 / a + 1"], [],
      ["Merkez açısı {a}° olan bir daire diliminin çevresinin cm cinsinden değeri, alanının cm² cinsinden değerine eşittir (şekil). Dilimin yarıçapı kaç cm'dir? (π = 3 alınız.)", "For a sector with central angle {a}°, the perimeter in cm has the same value as the area in cm² (figure). What is the radius, in cm? (Use π = 3.)", "Bei einem Kreisausschnitt mit Mittelpunktswinkel {a}° hat der Umfang in cm denselben Zahlenwert wie die Fläche in cm² (Abbildung). Wie groß ist der Radius, in cm? (π = 3.)"],
      ["Yay: 2 · 3 · r · {a} / 360 = {=a/60:2}r; çevre 2r + {=a/60:2}r", "Alan: 3 · r² · {a} / 360 = {=a/120:3}r²", "{=a/120:3}r² = (2 + {=a/60:2})r ⇒ r = {y} cm"],
      { unit: "cm", figure: (u, f) => dilimSek(f, Math.min(u.a, 200)) }),
    // 2: dik kesişen teğetler ile küçük yay arasındaki bölge
    K({ r: v(2, 4, 6, 8, 10, 12) }, "r * r / 4", ["r * r", "3 * r * r / 4", "r * r / 2", "r * r / 8"], [],
      ["P noktasından O merkezli, yarıçapı {r} cm olan çembere çizilen teğetler birbirine diktir ve çembere A, B noktalarında değer. [PA], [PB] ve küçük AB yayı arasında kalan bölgenin alanı kaç cm²'dir (şekil)? (π = 3 alınız.)", "The tangents from P to the circle with centre O and radius {r} cm are perpendicular and touch it at A and B. What is the area of the region between [PA], [PB] and the minor arc AB, in cm² (figure)? (Use π = 3.)", "Die Tangenten von P an den Kreis um O mit dem Radius {r} cm stehen senkrecht aufeinander und berühren ihn in A und B. Wie groß ist die Fläche zwischen [PA], [PB] und dem kleinen Bogen AB, in cm² (Abbildung)? (π = 3.)"],
      [["PAOB'nin dört açısı da dik ve |OA| = |OB| = {r}: PAOB kenarı {r} olan karedir.", "All four angles of PAOB are right and |OA| = |OB| = {r}: PAOB is a square with side {r}.", "Alle vier Winkel von PAOB sind rechte und |OA| = |OB| = {r}: PAOB ist ein Quadrat der Seite {r}."], ["Bölge = kare − çeyrek daire = {=r*r} − 3 · {=r*r} / 4 = {y} cm²", "Region = square − quarter disc = {=r*r} − 3 · {=r*r} / 4 = {y} cm²", "Fläche = Quadrat − Viertelkreis = {=r*r} − 3 · {=r*r} / 4 = {y} cm²"]],
      { unit: "cm²", figure: (u, f) => dikTeget(f) }),
    // 3: ölçüleri aritmetik dizi olan yaylar
    K({ n: v(3, 4, 5, 6, 8, 9), d: ar(2, 20, 2), a: "360 / n - (n - 1) * d / 2" }, "(a + (n - 1) * d) / 2", ["a + (n - 1) * d", "a / 2", "(a + n * d) / 2", "180 / n"], ["a >= 4", "(a + (n - 1) * d) % 2 == 0", "a % 1 == 0"],
      ["Bir çember {n} yaya ayrılmıştır; yayların ölçüleri küçükten büyüğe ortak farkı {d}° olan bir aritmetik dizi oluşturur (şekil). En büyük yayı gören bir çevre açının ölçüsü kaç derecedir?", "A circle is divided into {n} arcs whose measures, from smallest to largest, form an arithmetic sequence with common difference {d}° (figure). What is the measure of an inscribed angle on the largest arc, in degrees?", "Ein Kreis ist in {n} Bögen geteilt; ihre Maße bilden vom kleinsten zum größten eine arithmetische Folge mit der Differenz {d}° (Abbildung). Wie groß ist ein Umfangswinkel über dem größten Bogen, in Grad?"],
      ["{n} · (2a + {=n-1} · {d}) / 2 = 360 ⇒ a = {a}°", ["En büyük yay: {a} + {=n-1} · {d} = {=a+(n-1)*d}°", "Largest arc: {a} + {=n-1} · {d} = {=a+(n-1)*d}°", "Größter Bogen: {a} + {=n-1} · {d} = {=a+(n-1)*d}°"], ["Çevre açı yayın yarısı: {y}°", "The inscribed angle is half the arc: {y}°", "Der Umfangswinkel ist der halbe Bogen: {y}°"]],
      { unit: "°", figure: (u, f) => yaylar(f, u.n) }),
    // 4: dairesel pistte ters yönde koşanlar
    K({ r: ar(10, 40), v1: ar(2, 5), v2: ar(1, 4), k: v(2, 3, 4, 5) }, "k * 6 * r / (v1 + v2)", ["6 * r / (v1 + v2)", "k * 6 * r / v1", "k * 6 * r / (v1 - v2)", "k * 3 * r / (v1 + v2)"], ["v1 > v2", "(k * 6 * r) % (v1 + v2) == 0", "(6 * r) % (v1 + v2) == 0"],
      ["Yarıçapı {r} m olan dairesel bir pistin A noktasından iki koşucu aynı anda, ters yönlerde koşmaya başlıyor; hızları {v1} m/s ve {v2} m/s'dir (şekil). Koşucular başladıktan kaç saniye sonra {k}. kez karşılaşırlar? (π = 3 alınız.)", "Two runners start at the same time from point A of a circular track with radius {r} m and run in opposite directions at {v1} m/s and {v2} m/s (figure). After how many seconds do they meet for the {k}th time? (Use π = 3.)", "Zwei Läufer starten gleichzeitig am Punkt A einer Kreisbahn mit {r} m Radius in entgegengesetzte Richtungen mit {v1} m/s und {v2} m/s (Abbildung). Nach wie vielen Sekunden treffen sie sich zum {k}. Mal? (π = 3.)"],
      [["Pistin çevresi 2 · 3 · {r} = {=6*r} m.", "The track is 2 · 3 · {r} = {=6*r} m long.", "Die Bahn ist 2 · 3 · {r} = {=6*r} m lang."], ["Her karşılaşmaya kadar ikisi birlikte bir tur koşar: {=6*r} / ({v1} + {v2}) = {=6*r/(v1+v2)} s", "Between meetings they cover one lap together: {=6*r} / ({v1} + {v2}) = {=6*r/(v1+v2)} s", "Bis zu jedem Treffen laufen sie zusammen eine Runde: {=6*r} / ({v1} + {v2}) = {=6*r/(v1+v2)} s"], "{k} · {=6*r/(v1+v2)} = {y} s"],
      { unit: "s", figure: (u, f) => pist(f) }),
    // 5: alanı küçük daireye oranlı halka
    K({ r: ar(2, 8), k: v(3, 8, 15), R: "r * sqrt(k + 1)" }, "R", ["r * k", "r * (k + 1)", "r * k / 2", "r + k"], [],
      ["Aynı merkezli iki çemberden küçüğünün yarıçapı {r} cm'dir. İki çember arasındaki halkanın alanı küçük dairenin alanının {k} katıdır (şekil). Büyük çemberin yarıçapı kaç cm'dir?", "Of two concentric circles, the smaller has radius {r} cm. The ring between them has {k} times the area of the small disc (figure). What is the radius of the larger circle, in cm?", "Von zwei konzentrischen Kreisen hat der kleinere den Radius {r} cm. Der Ring dazwischen hat das {k}-Fache der kleinen Kreisfläche (Abbildung). Wie groß ist der Radius des größeren Kreises, in cm?"],
      ["πR² − π{r}² = {k} · π{r}² ⇒ R² = {=k+1} · {=r*r} = {=(k+1)*r*r}", "R = {y} cm"],
      { unit: "cm", figure: (u, f) => halka(f) }),
  ]);

  // ---------- 3) açık uçlu: çember planları ----------
  const uc3 = (t) => [t, t, t];
  yazili("yazili-mat-12-cember-plan", "mat-geometri", 12, 2, [
    // 1: dilim biçimli yelpaze
    { vars: { a: v(30, 60, 120, 240), r0: "240 / a + 2" }, where: [],
      text: ["Bir kartondan merkez açısı {a}° olan daire dilimi biçiminde bir yelpaze kesilecektir. Tasarımcı, kenar şeridinin (iki yarıçap ve yay) cm cinsinden uzunluğunun, yelpazenin cm² cinsinden alanına sayıca eşit olmasını istiyor (şekil; π = 3 alınız).", "A fan in the shape of a sector with central angle {a}° is to be cut from card. The designer wants the length of its edge strip (two radii and the arc) in cm to have the same value as its area in cm² (figure; use π = 3).", "Aus Karton soll ein Fächer in Form eines Kreisausschnitts mit {a}° Mittelpunktswinkel geschnitten werden. Die Länge des Randstreifens (zwei Radien und Bogen) in cm soll denselben Zahlenwert haben wie die Fläche in cm² (Abbildung; π = 3)."],
      figure: (u, f) => dilimSek(f, u.a),
      parts: [M(["cm", "cm", "cm"], "r0", 0, ["Yelpazenin yarıçapı kaç cm olmalıdır?", "What must the radius be, in cm?", "Wie groß muss der Radius sein, in cm?"], uc3("{=a/120:3}r² = 2r + {=a/60:2}r ⇒ r = {r0} cm")),
        M(["cm", "cm", "cm"], "a * r0 / 60", 0, ["Yayın uzunluğu kaç cm'dir?", "How long is the arc, in cm?", "Wie lang ist der Bogen, in cm?"], uc3("2 · 3 · {r0} · {a} / 360 = {=a*r0/60} cm")),
        M(["cm²", "cm²", "cm²"], "a * r0 * r0 / 120", 0, ["Yelpazenin alanı kaç cm²'dir?", "What is the area of the fan, in cm²?", "Wie groß ist die Fläche des Fächers, in cm²?"], uc3("3 · {r0}² · {a} / 360 = {=a*r0*r0/120} cm² = 2 · {r0} + {=a*r0/60}"))] },
    // 2: köşede dik teğetler
    { vars: { r: v(2, 4, 6, 8, 10, 12) }, where: [],
      text: ["Bir odanın dik köşesindeki iki duvar, yarıçapı {r} dm olan dairesel bir masanın kenarına A ve B noktalarında değiyor; köşe P'dir (şekil, üstten görünüş; π = 3 alınız).", "The two walls at a right-angled corner P of a room touch the edge of a round table with radius {r} dm at A and B (figure, seen from above; use π = 3).", "Die zwei Wände an einer rechtwinkligen Zimmerecke P berühren den Rand eines runden Tisches mit {r} dm Radius in A und B (Abbildung, Draufsicht; π = 3)."],
      figure: (u, f) => dikTeget(f),
      parts: [M(["dm", "dm", "dm"], "r", 0, ["|PA| kaç dm'dir?", "How long is |PA|, in dm?", "Wie lang ist |PA|, in dm?"], ["PAOB kare: |PA| = |OB| = {r} dm", "PAOB is a square: |PA| = |OB| = {r} dm", "PAOB ist ein Quadrat: |PA| = |OB| = {r} dm"]),
        M(["dm", "dm", "dm"], "3 * r / 2", 1, ["Masanın köşeye bakan küçük AB yayı kaç dm'dir?", "How long is the small arc AB facing the corner, in dm?", "Wie lang ist der kleine Bogen AB zur Ecke hin, in dm?"], uc3("2 · 3 · {r} / 4 = {=3*r/2:1} dm")),
        M(["dm²", "dm²", "dm²"], "r * r / 4", 0, ["Köşe ile masa arasında kalan bölgenin alanı kaç dm²'dir?", "What is the area between the corner and the table, in dm²?", "Wie groß ist die Fläche zwischen Ecke und Tisch, in dm²?"], uc3("{=r*r} − 3 · {=r*r} / 4 = {=r*r/4} dm²"))] },
    // 3: saat çevresine yerleştirilen işaretler
    { vars: { n: v(4, 5, 6, 8, 9), d: ar(2, 20, 2), a: "360 / n - (n - 1) * d / 2" }, where: ["a >= 4", "(a + (n - 1) * d) % 2 == 0", "a % 1 == 0", "(a + d) % 2 == 0"],
      text: ["Bir tasarımcı dairesel bir saat kadranının kenarına {n} işaret koyuyor; ardışık işaretler arasındaki yayların ölçüleri küçükten büyüğe ortak farkı {d}° olan bir aritmetik dizi oluşturuyor (şekil).", "A designer puts {n} marks round the edge of a round clock face; the arcs between neighbouring marks, from smallest to largest, form an arithmetic sequence with common difference {d}° (figure).", "Eine Designerin setzt {n} Marken an den Rand eines runden Zifferblatts; die Bögen zwischen benachbarten Marken bilden vom kleinsten zum größten eine arithmetische Folge mit der Differenz {d}° (Abbildung)."],
      figure: (u, f) => yaylar(f, u.n),
      parts: [M(["°", "°", "°"], "a", 0, ["En küçük yay kaç derecedir?", "How large is the smallest arc, in degrees?", "Wie groß ist der kleinste Bogen, in Grad?"], uc3("{n} · (2a + {=n-1} · {d}) / 2 = 360 ⇒ a = {a}°")),
        M(["°", "°", "°"], "a + (n - 1) * d", 0, ["En büyük yay kaç derecedir?", "How large is the largest arc, in degrees?", "Wie groß ist der größte Bogen, in Grad?"], uc3("{a} + {=n-1} · {d} = {=a+(n-1)*d}°")),
        M(["°", "°", "°"], "(a + d) / 2", 0, ["İkinci en küçük yayı gören çevre açı kaç derecedir?", "How large is an inscribed angle on the second smallest arc, in degrees?", "Wie groß ist ein Umfangswinkel über dem zweitkleinsten Bogen, in Grad?"], uc3("({a} + {d}) / 2 = {=(a+d)/2}°"))] },
    // 4: alanı eşit iki bölge
    { vars: { r: ar(2, 8), k: v(3, 8, 15), R: "r * sqrt(k + 1)" }, where: [],
      text: ["Bir hedef tahtasının ortasında yarıçapı {r} dm olan bir daire, çevresinde de aynı merkezli bir halka vardır. Halkanın alanı ortadaki dairenin alanının {k} katıdır (şekil; π = 3 alınız).", "A target has a disc of radius {r} dm in the middle and a concentric ring round it. The ring has {k} times the area of the middle disc (figure; use π = 3).", "Eine Zielscheibe hat in der Mitte eine Kreisfläche mit {r} dm Radius und darum einen konzentrischen Ring. Der Ring hat das {k}-Fache der Fläche der Mitte (Abbildung; π = 3)."],
      figure: (u, f) => halka(f),
      parts: [M(["dm²", "dm²", "dm²"], "3 * r * r", 0, ["Ortadaki dairenin alanı kaç dm²'dir?", "What is the area of the middle disc, in dm²?", "Wie groß ist die mittlere Kreisfläche, in dm²?"], uc3("3 · {r}² = {=3*r*r} dm²")),
        M(["dm", "dm", "dm"], "R", 0, ["Tahtanın dış yarıçapı kaç dm'dir?", "What is the outer radius of the target, in dm?", "Wie groß ist der äußere Radius, in dm?"], uc3("R² = {=k+1} · {=r*r} ⇒ R = {R} dm")),
        M(["dm", "dm", "dm"], "6 * R", 0, ["Tahtanın dış çevresi kaç dm'dir?", "What is the outer circumference, in dm?", "Wie groß ist der äußere Umfang, in dm?"], uc3("2 · 3 · {R} = {=6*R} dm"))] },
    // 5: pistte karşılaşma
    { vars: { r: ar(10, 40), v1: ar(2, 5), v2: ar(1, 4) }, where: ["v1 > v2", "(6 * r) % (v1 + v2) == 0", "(6 * r) % (v1 - v2) == 0"],
      text: ["Yarıçapı {r} m olan dairesel bir pistin A noktasından iki bisikletli aynı anda çıkıyor; hızları {v1} m/s ve {v2} m/s'dir (şekil; π = 3 alınız).", "Two cyclists leave point A of a circular track with radius {r} m at the same time, at {v1} m/s and {v2} m/s (figure; use π = 3).", "Zwei Radfahrer starten gleichzeitig am Punkt A einer Kreisbahn mit {r} m Radius, mit {v1} m/s und {v2} m/s (Abbildung; π = 3)."],
      figure: (u, f) => pist(f),
      parts: [M(["m", "m", "m"], "6 * r", 0, ["Pistin uzunluğu kaç m'dir?", "How long is the track, in m?", "Wie lang ist die Bahn, in m?"], uc3("2 · 3 · {r} = {=6*r} m")),
        M(["s", "s", "s"], "6 * r / (v1 + v2)", 0, ["Ters yönlerde giderlerse ilk kez kaç saniye sonra karşılaşırlar?", "If they ride in opposite directions, after how many seconds do they first meet?", "Nach wie vielen Sekunden treffen sie sich zuerst, wenn sie gegeneinander fahren?"], uc3("{=6*r} / ({v1} + {v2}) = {=6*r/(v1+v2)} s")),
        M(["s", "s", "s"], "6 * r / (v1 - v2)", 0, ["Aynı yönde giderlerse hızlı olan yavaşı ilk kez kaç saniye sonra yakalar?", "If they ride in the same direction, after how many seconds does the faster first catch the slower?", "Nach wie vielen Sekunden holt der Schnellere den Langsameren zuerst ein, wenn beide in dieselbe Richtung fahren?"], ["Hız farkıyla bir tur: {=6*r} / ({v1} − {v2}) = {=6*r/(v1-v2)} s", "One lap at the speed difference: {=6*r} / ({v1} − {v2}) = {=6*r/(v1-v2)} s", "Eine Runde mit der Geschwindigkeitsdifferenz: {=6*r} / ({v1} − {v2}) = {=6*r/(v1-v2)} s"])] },
  ]);

  // ---------- 4) açık uçlu: çember ve kare, altıgen, noktalar ----------
  yazili("yazili-mat-12-cember-kare", "mat-geometri", 12, 2, [
    // 1: yol kenarındaki tabela: kare ve çember
    { vars: { k: ar(1, 4), r: "5 * k" }, where: [],
      text: ["Bir tabelada yarıçapı {r} dm olan dairesel bir levha, alt kenarı zemine değecek biçimde duruyor. Levhanın önüne, bir kenarı zeminde ve üst iki köşesi levhanın kenarında olan kare bir pano konuyor (şekil; π = 3 alınız).", "A round board with radius {r} dm stands on the ground, touching it. In front of it a square panel is placed with one side on the ground and its two upper corners on the rim of the board (figure; use π = 3).", "Eine runde Tafel mit {r} dm Radius steht auf dem Boden und berührt ihn. Davor steht ein quadratisches Schild, eine Seite am Boden, die zwei oberen Ecken am Rand der Tafel (Abbildung; π = 3)."],
      figure: (u, f) => kareTeget(f),
      parts: [M(["dm", "dm", "dm"], "8 * k", 0, ["Panonun bir kenarı kaç dm'dir?", "How long is one side of the panel, in dm?", "Wie lang ist eine Seite des Schilds, in dm?"], uc3("(s/2)² + (s − {r})² = {r}² ⇒ s = 8 · {r} / 5 = {=8*k} dm")),
        M(["dm²", "dm²", "dm²"], "64 * k * k", 0, ["Panonun alanı kaç dm²'dir?", "What is the area of the panel, in dm²?", "Wie groß ist das Schild, in dm²?"], uc3("{=8*k}² = {=64*k*k} dm²")),
        M(["dm²", "dm²", "dm²"], "75 * k * k - 64 * k * k", 0, ["Levhanın panonun arkasında kalmayan kısmının alanı kaç dm²'dir? (Pano levhanın tamamen içindedir.)", "What area of the board is not behind the panel, in dm²? (The panel lies completely inside the board.)", "Wie groß ist der Teil der Tafel, der nicht hinter dem Schild liegt, in dm²? (Das Schild liegt ganz innerhalb der Tafel.)"], uc3("3 · {r}² − {=64*k*k} = {=75*k*k-64*k*k} dm²"))] },
    // 2: iki tekerlek arasındaki küçük tekerlek
    { vars: { k: v(2, 3, 4, 5), R: "4 * k" }, where: [],
      text: ["Yarıçapları {R} cm olan iki eş tekerlek yerde yan yana, birbirine değerek duruyor. Aralarına, ikisine ve yere değen küçük bir top sıkışmıştır (şekil; π = 3 alınız).", "Two equal wheels with radius {R} cm stand side by side on the ground, touching each other. A small ball is wedged between them, touching both and the ground (figure; use π = 3).", "Zwei gleiche Räder mit {R} cm Radius stehen nebeneinander auf dem Boden und berühren sich. Dazwischen klemmt ein kleiner Ball, der beide und den Boden berührt (Abbildung; π = 3)."],
      figure: (u, f) => ucCember(f),
      parts: [M(["cm", "cm", "cm"], "2 * R", 0, ["Tekerleklerin yere değdiği noktalar arası kaç cm'dir?", "How far apart are the points where the wheels touch the ground, in cm?", "Wie weit liegen die Berührpunkte der Räder am Boden auseinander, in cm?"], uc3("2 · {R} = {=2*R} cm")),
        M(["cm", "cm", "cm"], "k", 0, ["Topun yarıçapı kaç cm'dir?", "What is the ball's radius, in cm?", "Wie groß ist der Radius des Balls, in cm?"], uc3("({R} + r)² = {R}² + ({R} − r)² ⇒ r = {R} / 4 = {k} cm")),
        M(["cm", "cm", "cm"], "6 * k", 0, ["Topun çevresi kaç cm'dir?", "What is the ball's circumference, in cm?", "Wie groß ist der Umfang des Balls, in cm?"], uc3("2 · 3 · {k} = {=6*k} cm"))] },
    // 3: altıgen masa örtüsü
    { vars: { r: ar(3, 12), T: ar(4, 60) }, where: ["T < r * r / 2"],
      text: ["Yarıçapı {r} dm olan yuvarlak bir masanın üstüne, köşeleri masanın kenarında olan düzgün altıgen bir örtü seriliyor. Kenarı {r} dm olan bir eşkenar üçgenin alanı {T} dm² alınacaktır (şekil; π = 3 alınız).", "A regular hexagonal cloth is laid on a round table with radius {r} dm so that its corners are on the table's edge. Take the area of an equilateral triangle with side {r} dm as {T} dm² (figure; use π = 3).", "Auf einen runden Tisch mit {r} dm Radius wird ein regelmäßiges sechseckiges Tuch gelegt, dessen Ecken am Tischrand liegen. Nimm die Fläche eines gleichseitigen Dreiecks der Seite {r} dm als {T} dm² an (Abbildung; π = 3)."],
      figure: (u, f) => icAlti(f, 6),
      parts: [M(["dm", "dm", "dm"], "6 * r", 0, ["Örtünün çevresi kaç dm'dir?", "What is the perimeter of the cloth, in dm?", "Wie groß ist der Umfang des Tuchs, in dm?"], ["Altıgenin kenarı yarıçapa eşittir: 6 · {r} = {=6*r} dm", "The hexagon's side equals the radius: 6 · {r} = {=6*r} dm", "Die Sechseckseite ist gleich dem Radius: 6 · {r} = {=6*r} dm"]),
        M(["dm²", "dm²", "dm²"], "6 * T", 0, ["Örtünün alanı kaç dm²'dir?", "What is the area of the cloth, in dm²?", "Wie groß ist das Tuch, in dm²?"], uc3("6 · {T} = {=6*T} dm²")),
        M(["dm²", "dm²", "dm²"], "3 * r * r - 6 * T", 0, ["Masanın örtüyle kaplanmayan kısmının alanı kaç dm²'dir?", "What area of the table is not covered, in dm²?", "Wie groß ist die nicht bedeckte Tischfläche, in dm²?"], uc3("3 · {r}² − {=6*T} = {=3*r*r-6*T} dm²"))] },
    // 4: köşegeni çap olan bahçe
    { vars: { ...DRT }, where: [],
      text: ["Dört köşesi dairesel bir meydanın kenarında olan ABCD bahçesinde [AC] meydanın çapıdır. |AB| = {ab} m, |BC| = {bc} m ve |CD| = {cd} m'dir (şekil).", "In the garden ABCD, whose four corners lie on the edge of a round square, [AC] is a diameter. |AB| = {ab} m, |BC| = {bc} m and |CD| = {cd} m (figure).", "Im Garten ABCD, dessen vier Ecken am Rand eines runden Platzes liegen, ist [AC] ein Durchmesser. |AB| = {ab} m, |BC| = {bc} m und |CD| = {cd} m (Abbildung)."],
      figure: (u, f) => capli(f, u),
      parts: [M(["m", "m", "m"], "ac", 0, ["|AC| kaç m'dir?", "How long is |AC|, in m?", "Wie lang ist |AC|, in m?"], ["m(ABC) = 90°: √({ab}² + {bc}²) = {ac} m", "m(ABC) = 90°: √({ab}² + {bc}²) = {ac} m", "m(ABC) = 90°: √({ab}² + {bc}²) = {ac} m"]),
        M(["m", "m", "m"], "ad", 0, ["|AD| kaç m'dir?", "How long is |AD|, in m?", "Wie lang ist |AD|, in m?"], uc3("m(ADC) = 90°: √({ac}² − {cd}²) = {ad} m")),
        M(["m²", "m²", "m²"], "(ab * bc + cd * ad) / 2", 1, ["Bahçenin alanı kaç m²'dir?", "What is the area of the garden, in m²?", "Wie groß ist der Garten, in m²?"], uc3("{ab} · {bc} / 2 + {cd} · {ad} / 2 = {=(ab*bc+cd*ad)/2:1} m²"))] },
    // 5: çember üzerinde eşit aralıklı lambalar
    { vars: { n: v(8, 9, 10, 12, 15, 18, 20), i: ar(1, 4), g: ar(2, 5), j: "i + g" }, where: ["j < n", "(g * 180) % n == 0", "(i * 180) % n == 0"],
      text: ["Dairesel bir meydanın kenarına {n} lamba eşit aralıklarla diziliyor ve sırayla A₀, A₁, …, A<sub>{=n-1}</sub> diye adlandırılıyor (şekil).", "{n} lamps are set at equal spacing round the edge of a round square and named A₀, A₁, …, A<sub>{=n-1}</sub> in order (figure).", "Am Rand eines runden Platzes stehen {n} Lampen in gleichen Abständen, der Reihe nach A₀, A₁, …, A<sub>{=n-1}</sub> genannt (Abbildung)."],
      figure: (u, f) => noktalar(f, u.n, u.i, u.j),
      parts: [M(["°", "°", "°"], "360 / n", 1, ["Komşu iki lambanın merkezden görünme açısı kaç derecedir?", "At what angle are two neighbouring lamps seen from the centre, in degrees?", "Unter welchem Winkel sieht man zwei benachbarte Lampen vom Mittelpunkt aus, in Grad?"], uc3("360° / {n} = {=360/n:1}°")),
        M(["°", "°", "°"], "g * 180 / n", 0, ["m(A<sub>{i}</sub>A₀A<sub>{j}</sub>) kaç derecedir?", "What is m(A<sub>{i}</sub>A₀A<sub>{j}</sub>), in degrees?", "Wie groß ist m(A<sub>{i}</sub>A₀A<sub>{j}</sub>), in Grad?"], uc3("{g} · {=360/n:1}° / 2 = {=g*180/n}°")),
        M(["°", "°", "°"], "i * 180 / n", 0, ["m(A₀A<sub>{j}</sub>A<sub>{i}</sub>) kaç derecedir?", "What is m(A₀A<sub>{j}</sub>A<sub>{i}</sub>), in degrees?", "Wie groß ist m(A₀A<sub>{j}</sub>A<sub>{i}</sub>), in Grad?"], ["A₀A<sub>{i}</sub> yayında {i} aralık var: {i} · {=360/n:1}° / 2 = {=i*180/n}°", "The arc A₀A<sub>{i}</sub> has {i} gaps: {i} · {=360/n:1}° / 2 = {=i*180/n}°", "Der Bogen A₀A<sub>{i}</sub> hat {i} Abstände: {i} · {=360/n:1}° / 2 = {=i*180/n}°"])] },
  ]);

  // ---------- 5) açık uçlu: iki çember ve teğetler ----------
  yazili("yazili-mat-12-cember-tegetler", "mat-geometri", 12, 2, [
    // 1: ortak teğet sayıları
    { vars: { R: ar(6, 12), r: ar(1, 4), j: ar(1, 5), m: ar(1, 7) }, where: ["m < 2 * r"],
      text: ["Yarıçapları {R} cm ve {r} cm olan iki çemberin merkezleri arasındaki uzaklık d cm'dir; ortak teğet sayısı d'ye göre değişir (şekil ölçekli değildir).", "Two circles have radii {R} cm and {r} cm and centres d cm apart; the number of common tangents depends on d (the figure is not to scale).", "Zwei Kreise haben die Radien {R} cm und {r} cm und Mittelpunkte im Abstand d cm; die Anzahl der gemeinsamen Tangenten hängt von d ab (nicht maßstäblich)."],
      figure: (u, f) => ikiCember(f, u.R, u.r, "d"),
      parts: [M(["", "", ""], "4", 0, ["d = {=R+r+j} iken ortak teğet sayısı kaçtır?", "How many common tangents are there for d = {=R+r+j}?", "Wie viele gemeinsame Tangenten gibt es für d = {=R+r+j}?"], ["{=R+r+j} > {R} + {r}: çemberler ayrık, 4 ortak teğet", "{=R+r+j} > {R} + {r}: the circles are apart, 4 common tangents", "{=R+r+j} > {R} + {r}: die Kreise liegen getrennt, 4 gemeinsame Tangenten"]),
        M(["", "", ""], "2", 0, ["d = {=R-r+m} iken ortak teğet sayısı kaçtır?", "How many common tangents are there for d = {=R-r+m}?", "Wie viele gemeinsame Tangenten gibt es für d = {=R-r+m}?"], ["{=R-r} < {=R-r+m} < {=R+r}: çemberler kesişir, 2 ortak teğet", "{=R-r} < {=R-r+m} < {=R+r}: the circles cross, 2 common tangents", "{=R-r} < {=R-r+m} < {=R+r}: die Kreise schneiden sich, 2 gemeinsame Tangenten"]),
        M(["cm", "cm", "cm"], "R + r", 0, ["Tam 3 ortak teğet olması için d kaç cm olmalıdır?", "What must d be, in cm, for exactly 3 common tangents?", "Wie groß muss d sein (in cm), damit es genau 3 gemeinsame Tangenten gibt?"], ["Dıştan teğet olmalı: d = {R} + {r} = {=R+r} cm", "They must touch from outside: d = {R} + {r} = {=R+r} cm", "Sie müssen sich außen berühren: d = {R} + {r} = {=R+r} cm"])] },
    // 2: birbirinin merkezinden geçen çemberler
    { vars: { r: ar(3, 15) }, where: [],
      text: ["Yarıçapları {r} cm olan O₁ ve O₂ merkezli iki eş çemberin her biri öbürünün merkezinden geçiyor; çemberler A ve B'de kesişiyor (şekil).", "Two equal circles with centres O₁, O₂ and radius {r} cm each pass through the other's centre; they meet at A and B (figure).", "Zwei gleiche Kreise um O₁ und O₂ mit dem Radius {r} cm gehen jeweils durch den Mittelpunkt des anderen und schneiden sich in A und B (Abbildung)."],
      figure: (u, f) => esMerkez(f),
      parts: [M(["cm", "cm", "cm"], "r", 0, ["|O₁O₂| kaç cm'dir?", "How long is |O₁O₂|, in cm?", "Wie lang ist |O₁O₂|, in cm?"], ["O₂ birinci çemberin üzerinde: |O₁O₂| = {r} cm", "O₂ lies on the first circle: |O₁O₂| = {r} cm", "O₂ liegt auf dem ersten Kreis: |O₁O₂| = {r} cm"]),
        M(["°", "°", "°"], "120", 0, ["AO₁B açısı kaç derecedir?", "How large is the angle AO₁B, in degrees?", "Wie groß ist der Winkel AO₁B, in Grad?"], ["O₁AO₂ ve O₁BO₂ eşkenar üçgen: 60° + 60° = 120°", "O₁AO₂ and O₁BO₂ are equilateral: 60° + 60° = 120°", "O₁AO₂ und O₁BO₂ sind gleichseitig: 60° + 60° = 120°"]),
        M(["cm", "cm", "cm"], "4 * r", 0, ["O₁AO₂B dörtgeninin çevresi kaç cm'dir?", "What is the perimeter of O₁AO₂B, in cm?", "Wie groß ist der Umfang von O₁AO₂B, in cm?"], uc3("4 · {r} = {=4*r} cm"))] },
    // 3: içteki nokta ve en kısa kiriş
    { vars: { i: v(1, 2, 3, 4), r: "pick(i, 5, 10, 13, 17)", dd: "pick(i, 3, 6, 5, 8)", hh: "pick(i, 4, 8, 12, 15)" }, where: [],
      text: ["Yarıçapı {r} cm olan O merkezli çemberin iç bölgesindeki P noktası O'dan {dd} cm uzaktadır (şekil).", "A point P inside the circle with centre O and radius {r} cm is {dd} cm from O (figure).", "Ein Punkt P im Inneren des Kreises um O mit dem Radius {r} cm ist {dd} cm von O entfernt (Abbildung)."],
      figure: (u, f) => icNokta(f, u.r - u.dd, u.r + u.dd),
      parts: [M(["cm", "cm", "cm"], "r - dd", 0, ["P'nin çembere en kısa uzaklığı kaç cm'dir?", "What is the shortest distance from P to the circle, in cm?", "Wie groß ist der kürzeste Abstand von P zum Kreis, in cm?"], uc3("{r} − {dd} = {=r-dd} cm")),
        M(["cm", "cm", "cm"], "2 * r", 0, ["P'den geçen en uzun kiriş kaç cm'dir?", "How long is the longest chord through P, in cm?", "Wie lang ist die längste Sehne durch P, in cm?"], ["Çap: 2 · {r} = {=2*r} cm", "The diameter: 2 · {r} = {=2*r} cm", "Der Durchmesser: 2 · {r} = {=2*r} cm"]),
        M(["cm", "cm", "cm"], "2 * hh", 0, ["P'den geçen en kısa kiriş kaç cm'dir?", "How long is the shortest chord through P, in cm?", "Wie lang ist die kürzeste Sehne durch P, in cm?"], ["[OP]'ye dik kiriş: 2 · √({r}² − {dd}²) = {=2*hh} cm", "The chord perpendicular to [OP]: 2 · √({r}² − {dd}²) = {=2*hh} cm", "Die Sehne senkrecht zu [OP]: 2 · √({r}² − {dd}²) = {=2*hh} cm"])] },
    // 4: şeritle sarılan para dizisi
    { vars: { n: ar(3, 8), r: ar(2, 6) }, where: [],
      text: ["Yarıçapı {r} cm olan {n} eş madenî para, merkezleri bir doğru üzerinde ve her biri komşusuna değecek biçimde dizilmiştir (şekil; π = 3 alınız).", "{n} identical coins with radius {r} cm are set out with their centres on a line, each touching its neighbour (figure; use π = 3).", "{n} gleiche Münzen mit {r} cm Radius liegen mit den Mittelpunkten auf einer Geraden, jede berührt ihre Nachbarin (Abbildung; π = 3)."],
      figure: (u, f) => zincir(f, u.n),
      parts: [M(["cm", "cm", "cm"], "2 * r * (n - 1)", 0, ["Uçtaki iki paranın merkezleri arası kaç cm'dir?", "How far apart are the centres of the two end coins, in cm?", "Wie weit liegen die Mittelpunkte der beiden Randmünzen auseinander, in cm?"], uc3("{=n-1} · 2 · {r} = {=2*r*(n-1)} cm")),
        M(["cm", "cm", "cm"], "2 * r * n", 0, ["Dizinin bir ucundan öbür ucuna uzunluk kaç cm'dir?", "How long is the row from end to end, in cm?", "Wie lang ist die Reihe von Ende zu Ende, in cm?"], uc3("{n} · 2 · {r} = {=2*r*n} cm")),
        M(["cm", "cm", "cm"], "4 * r * (n - 1) + 6 * r", 0, ["Dizinin çevresine gergin olarak sarılan şerit kaç cm'dir?", "How long is a band stretched tight round the row, in cm?", "Wie lang ist ein straff um die Reihe gespanntes Band, in cm?"], ["İki düz parça 2 · {=2*r*(n-1)}, iki yarım çember bir tam çember 2 · 3 · {r}: {=4*r*(n-1)+6*r} cm", "Two straight parts 2 · {=2*r*(n-1)}, two half circles make one circle 2 · 3 · {r}: {=4*r*(n-1)+6*r} cm", "Zwei gerade Teile 2 · {=2*r*(n-1)}, zwei Halbkreise ergeben einen Kreis 2 · 3 · {r}: {=4*r*(n-1)+6*r} cm"])] },
    // 5: yay uzunluğu verilen dilim
    { vars: { r: ar(4, 12), L: ar(3, 15) }, where: ["(L * r) % 2 == 0", "(60 * L) % r == 0"],
      text: ["Yarıçapı {r} cm olan bir daire diliminin yay uzunluğu {L} cm'dir (şekil; π = 3 alınız).", "A sector with radius {r} cm has arc length {L} cm (figure; use π = 3).", "Ein Kreisausschnitt mit {r} cm Radius hat die Bogenlänge {L} cm (Abbildung; π = 3)."],
      figure: (u, f) => yaydan(f, Math.min(300, Math.max(30, Math.round((60 * u.L) / u.r / 5) * 5)), u.L),
      parts: [M(["cm²", "cm²", "cm²"], "L * r / 2", 0, ["Dilimin alanı kaç cm²'dir?", "What is the area of the sector, in cm²?", "Wie groß ist der Ausschnitt, in cm²?"], uc3("{L} · {r} / 2 = {=L*r/2} cm²")),
        M(["°", "°", "°"], "60 * L / r", 0, ["Dilimin merkez açısı kaç derecedir?", "What is the sector's central angle, in degrees?", "Wie groß ist der Mittelpunktswinkel, in Grad?"], uc3("2 · 3 · {r} · α / 360 = {L} ⇒ α = {=60*L/r}°")),
        M(["cm", "cm", "cm"], "2 * r + L", 0, ["Dilimin çevresi kaç cm'dir?", "What is the perimeter of the sector, in cm?", "Wie groß ist der Umfang des Ausschnitts, in cm?"], uc3("2 · {r} + {L} = {=2*r+L} cm"))] },
  ]);
})();
