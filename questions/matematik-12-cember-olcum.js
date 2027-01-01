// MATEMATİK · 12. sınıf (Maarif MAT.12 Geometrik Şekiller: çemberin elemanları, çemberde açılar, kiriş ve teğet özellikleri,
// daire alanı): çemberde ölçme. Noktanın çembere göre konumu, içteki noktadan en yakın ve en uzak uzaklık, yaydan çevre,
// eş çember zinciri, merkeze eşit uzaklıktaki kirişler; teğetlerle kurulan üçgenin çevresi, iki çemberin ortak kirişi,
// yay uzunluğundan dilim alanı, çembere içten çizilen altıgen ve kare; ortak kirişli dörtgenin alanı, çember ve teğet
// doğru arasındaki kare, çember üzerindeki eşit aralıklı noktalarla açı, çarkın etrafında dönen çark, doğruya teğet üç
// çember; açık uçlu (#305). Metinler ve şekiller bu proje için özgündür. Cevapları tools/solvers-matematik-12-cember-olcum.js
// koordinatlarla ve sayısal aramayla bağımsız bulur.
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
  const OK = { i: v(1, 2, 3, 4, 5), h: "pick(i, 12, 12, 24, 24, 8)", x1: "pick(i, 5, 5, 7, 7, 6)", r1: "pick(i, 13, 13, 25, 25, 10)", x2: "pick(i, 9, 16, 10, 18, 15)", r2: "pick(i, 15, 20, 26, 30, 17)", d: "x1 + x2" };
  // şekiller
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

  // ---------- 1) kolay ----------
  kalip("mat-12-cember-olcum-kolay", "mat-geometri", 12, 1, [
    // 1: noktaların çembere göre konumu
    K({ r: ar(5, 9), d1: ar(1, 14), d2: ar(1, 14), d3: ar(1, 14), d4: ar(1, 14), d5: ar(1, 14) }, "if(d1 < r, 1, 0) + if(d2 < r, 1, 0) + if(d3 < r, 1, 0) + if(d4 < r, 1, 0) + if(d5 < r, 1, 0)", ["y + 1", "y - 1", "y + 2", "5 - y + 3"], ["d1 != r", "d2 != r", "d3 != r", "d4 != r", "d5 != r", "y >= 2", "y <= 4"],
      ["Şekildeki O merkezli çemberin yarıçapı {r} cm'dir. A, B, C, D ve E noktalarının O'ya uzaklıkları şekilde yazılıdır. Bu noktalardan kaç tanesi çemberin iç bölgesindedir?", "The circle with centre O in the figure has radius {r} cm. The distances of the points A, B, C, D and E from O are written in the figure. How many of these points lie inside the circle?", "Der Kreis um O in der Abbildung hat den Radius {r} cm. Die Abstände der Punkte A, B, C, D und E von O stehen in der Abbildung. Wie viele dieser Punkte liegen im Inneren des Kreises?"],
      [["Merkeze uzaklığı yarıçaptan küçük olan nokta iç bölgededir.", "A point closer to the centre than the radius lies inside.", "Ein Punkt, der näher am Mittelpunkt liegt als der Radius, liegt innen."], ["{r} cm'den küçük uzaklıklar sayılır: {y} nokta", "Count the distances below {r} cm: {y} points", "Zähle die Abstände unter {r} cm: {y} Punkte"]],
      { figure: (u, f) => konum(f, u.r, [u.d1, u.d2, u.d3, u.d4, u.d5]) }),
    // 2: içteki noktadan çembere en yakın ve en uzak uzaklık
    K({ p: ar(1, 6), d: ar(1, 5), q: "p + 2 * d" }, "p + d", ["q - p", "p + q", "q", "d"], [],
      ["O merkezli çemberin iç bölgesindeki P noktasından çembere olan en kısa uzaklık {p} cm, en uzun uzaklık {q} cm'dir (şekil). Çemberin yarıçapı kaç cm'dir?", "For a point P inside the circle with centre O, the shortest distance to the circle is {p} cm and the longest is {q} cm (figure). What is the radius of the circle, in cm?", "Für einen Punkt P im Inneren des Kreises um O ist der kürzeste Abstand zum Kreis {p} cm, der längste {q} cm (Abbildung). Wie groß ist der Radius, in cm?"],
      [["En kısa ve en uzak noktalar, P'den geçen çapın uçlarıdır.", "The nearest and farthest points are the ends of the diameter through P.", "Der nächste und der fernste Punkt sind die Enden des Durchmessers durch P."], "2r = {p} + {q} = {=p+q} ⇒ r = {y} cm"],
      { unit: "cm", figure: (u, f) => icNokta(f, u.p, u.q) }),
    // 3: yaydan çevre
    K({ a: v(30, 40, 45, 60, 72, 90, 120), L: ar(2, 12) }, "360 * L / a", ["180 * L / a", "360 / a + L", "720 * L / a", "a * L / 10"], [],
      ["Şekilde O merkezli çemberde merkez açısı {a}° olan yayın uzunluğu {L} cm'dir. Çemberin çevresi kaç cm'dir?", "In the circle with centre O in the figure, the arc with central angle {a}° is {L} cm long. What is the circumference of the circle, in cm?", "Im Kreis um O der Abbildung ist der Bogen zum Mittelpunktswinkel {a}° genau {L} cm lang. Wie groß ist der Umfang des Kreises, in cm?"],
      [["Yay uzunluğu merkez açıyla orantılıdır: {a}° / 360° = {L} / Ç", "Arc length is proportional to the central angle: {a}° / 360° = {L} / C", "Die Bogenlänge ist proportional zum Mittelpunktswinkel: {a}° / 360° = {L} / U"], "Ç = {L} · 360 / {a} = {y} cm"],
      { unit: "cm", figure: (u, f) => yaydan(f, u.a, u.L) }),
    // 4: eş çember zinciri
    K({ n: ar(3, 8), r: ar(2, 6) }, "2 * r * n", ["2 * r * (n - 1)", "r * n", "2 * r * (n + 1)", "4 * r * n"], [],
      ["Yarıçapı {r} cm olan {n} eş madenî para, merkezleri aynı doğru üzerinde olacak biçimde şekildeki gibi yan yana diziliyor; her para komşusuna dıştan teğettir. Dizinin iki ucu arasındaki uzaklık kaç cm'dir?", "{n} identical coins with radius {r} cm are set out in a row as in the figure, with their centres on one line; each coin touches its neighbour from outside. How far apart are the two ends of the row, in cm?", "{n} gleiche Münzen mit {r} cm Radius liegen wie in der Abbildung mit den Mittelpunkten auf einer Geraden nebeneinander; jede berührt ihre Nachbarin von außen. Wie weit liegen die beiden Enden der Reihe auseinander, in cm?"],
      [["Her para çapı kadar yer kaplar: 2 · {r} = {=2*r} cm", "Each coin takes up its diameter: 2 · {r} = {=2*r} cm", "Jede Münze nimmt ihren Durchmesser ein: 2 · {r} = {=2*r} cm"], "{n} · {=2*r} = {y} cm"],
      { unit: "cm", figure: (u, f) => zincir(f, u.n) }),
    // 5: merkeze eşit uzaklıktaki kirişler
    K({ x: ar(2, 9), p: ar(1, 9), q: "3 * x - p" }, "2 * x + p", ["x", "5 * x", "2 * x", "3 * x + p"], ["q > 0"],
      ["Şekildeki O merkezli çemberde [AB] ve [CD] kirişlerinin merkeze uzaklıkları eşittir. |AB| = (2x + {p}) cm ve |CD| = (5x − {q}) cm olduğuna göre |AB| kaç cm'dir?", "In the circle with centre O in the figure, the chords [AB] and [CD] are at equal distances from the centre. If |AB| = (2x + {p}) cm and |CD| = (5x − {q}) cm, how long is |AB|, in cm?", "Im Kreis um O der Abbildung haben die Sehnen [AB] und [CD] denselben Abstand vom Mittelpunkt. Mit |AB| = (2x + {p}) cm und |CD| = (5x − {q}) cm: Wie lang ist |AB|, in cm?"],
      [["Merkeze eşit uzaklıktaki kirişler eşittir.", "Chords at equal distances from the centre are equal.", "Sehnen mit gleichem Mittelpunktsabstand sind gleich lang."], "2x + {p} = 5x − {q} ⇒ 3x = {=p+q} ⇒ x = {x}", "|AB| = 2 · {x} + {p} = {y} cm"],
      { unit: "cm", figure: (u, f) => esKiris(f, u.p, u.q) }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-cember-olcum-orta", "mat-geometri", 12, 2, [
    // 1: iki teğet ve üçüncü teğetle kurulan üçgenin çevresi
    K({ t: ar(5, 20) }, "2 * t", ["t", "3 * t", "4 * t", "2 * t + 2"], [],
      ["P noktasından O merkezli çembere çizilen teğetler çembere A ve B noktalarında değiyor ve |PA| = {t} cm'dir. Küçük AB yayı üzerindeki T noktasında çembere çizilen teğet, [PA] ve [PB]'yi C ve D noktalarında kesiyor (şekil). PCD üçgeninin çevresi kaç cm'dir?", "The tangents from P to the circle with centre O touch it at A and B, and |PA| = {t} cm. The tangent at a point T on the minor arc AB cuts [PA] and [PB] at C and D (figure). What is the perimeter of triangle PCD, in cm?", "Die Tangenten von P an den Kreis um O berühren ihn in A und B, und |PA| = {t} cm. Die Tangente in einem Punkt T des kleinen Bogens AB schneidet [PA] und [PB] in C und D (Abbildung). Wie groß ist der Umfang des Dreiecks PCD, in cm?"],
      [["Bir noktadan çizilen iki teğet parçası eşittir: |CA| = |CT|, |DB| = |DT|, |PA| = |PB|", "Two tangent segments from one point are equal: |CA| = |CT|, |DB| = |DT|, |PA| = |PB|", "Zwei Tangentenabschnitte von einem Punkt sind gleich: |CA| = |CT|, |DB| = |DT|, |PA| = |PB|"], "Ç = |PC| + |CT| + |TD| + |DP| = |PA| + |PB| = {y} cm"],
      { unit: "cm", figure: (u, f) => tegetUcgen(f) }),
    // 2: kesişen iki çemberin ortak kirişi
    K({ ...OK }, "2 * h", ["h", "d", "r1 + r2 - d", "2 * h + 2"], [],
      ["Yarıçapları {r1} cm ve {r2} cm olan iki çemberin merkezleri arasındaki uzaklık {d} cm'dir. Çemberler A ve B noktalarında kesişiyor (şekil). Ortak kiriş [AB] kaç cm'dir?", "Two circles with radii {r1} cm and {r2} cm have centres {d} cm apart. They meet at A and B (figure). How long is the common chord [AB], in cm?", "Zwei Kreise mit den Radien {r1} cm und {r2} cm haben Mittelpunkte im Abstand {d} cm. Sie schneiden sich in A und B (Abbildung). Wie lang ist die gemeinsame Sehne [AB], in cm?"],
      [["[AB] merkezleri birleştiren doğruya diktir ve onu H'de ortalar; |O₁H| = x, |HO₂| = {d} − x.", "[AB] is perpendicular to the line of centres and is bisected by it at H; |O₁H| = x, |HO₂| = {d} − x.", "[AB] steht senkrecht auf der Mittelpunktsgeraden und wird von ihr in H halbiert; |O₁H| = x, |HO₂| = {d} − x."], "{r1}² − x² = {r2}² − ({d} − x)² ⇒ x = {x1}, |AH| = √({r1}² − {x1}²) = {h}", "|AB| = 2 · {h} = {y} cm"],
      { unit: "cm", figure: (u, f) => kesisen(f, u) }),
    // 3: yay uzunluğundan dilim alanı
    K({ r: ar(4, 12), L: ar(3, 15) }, "L * r / 2", ["L * r", "L * r / 4", "L + r", "L * r * r / 2"], ["(L * r) % 2 == 0"],
      ["Şekildeki daire diliminin yarıçapı {r} cm, yay uzunluğu {L} cm'dir. Dilimin alanı kaç cm²'dir?", "The sector in the figure has radius {r} cm and arc length {L} cm. What is its area, in cm²?", "Der Kreisausschnitt der Abbildung hat den Radius {r} cm und die Bogenlänge {L} cm. Wie groß ist seine Fläche, in cm²?"],
      [["Dilim, tüm dairenin L / (2πr) kadarıdır: A = πr² · L / (2πr) = L · r / 2", "The sector is the fraction L / (2πr) of the disc: A = πr² · L / (2πr) = L · r / 2", "Der Ausschnitt ist der Anteil L / (2πr) der Kreisfläche: A = πr² · L / (2πr) = L · r / 2"], "A = {L} · {r} / 2 = {y} cm²"],
      { unit: "cm²", figure: (u, f) => yaydan(f, Math.min(300, Math.max(30, Math.round(((u.L / (6 * u.r)) * 360) / 5) * 5)), u.L) }),
    // 4: çembere içten çizilmiş düzgün altıgen
    K({ r: ar(2, 10), A: "3 * r * r" }, "6 * r", ["3 * r", "12 * r", "6 * r * r", "4 * r"], [],
      ["Alanı {A} cm² olan bir dairenin çemberine, köşeleri çember üzerinde olan bir düzgün altıgen çiziliyor (şekil). Altıgenin çevresi kaç cm'dir? (π = 3 alınız.)", "A regular hexagon with its vertices on the circle is drawn in a disc of area {A} cm² (figure). What is the perimeter of the hexagon, in cm? (Use π = 3.)", "In eine Kreisfläche von {A} cm² wird ein regelmäßiges Sechseck mit den Ecken auf dem Kreis gezeichnet (Abbildung). Wie groß ist der Umfang des Sechsecks, in cm? (π = 3.)"],
      ["3r² = {A} ⇒ r = {r} cm", [["Merkezle iki komşu köşe eşkenar üçgen oluşturur: altıgenin kenarı r.", "The centre and two neighbouring vertices form an equilateral triangle: the side of the hexagon is r.", "Mittelpunkt und zwei benachbarte Ecken bilden ein gleichseitiges Dreieck: die Sechseckseite ist r."][0], ["Merkezle iki komşu köşe eşkenar üçgen oluşturur: altıgenin kenarı r.", "The centre and two neighbouring vertices form an equilateral triangle: the side of the hexagon is r.", "Mittelpunkt und zwei benachbarte Ecken bilden ein gleichseitiges Dreieck: die Sechseckseite ist r."][1], ["Merkezle iki komşu köşe eşkenar üçgen oluşturur: altıgenin kenarı r.", "The centre and two neighbouring vertices form an equilateral triangle: the side of the hexagon is r.", "Mittelpunkt und zwei benachbarte Ecken bilden ein gleichseitiges Dreieck: die Sechseckseite ist r."][2]], "Ç = 6 · {r} = {y} cm"],
      { unit: "cm", figure: (u, f) => icAlti(f, 6) }),
    // 5: çembere içten çizilmiş kare
    K({ r: ar(2, 12), C: "6 * r" }, "2 * r * r", ["r * r", "4 * r * r", "3 * r * r", "2 * r"], [],
      ["Çevresi {C} cm olan bir çembere, köşeleri çember üzerinde olan bir kare çiziliyor (şekil). Karenin alanı kaç cm²'dir? (π = 3 alınız.)", "A square with its vertices on a circle of circumference {C} cm is drawn (figure). What is the area of the square, in cm²? (Use π = 3.)", "In einen Kreis mit dem Umfang {C} cm wird ein Quadrat mit den Ecken auf dem Kreis gezeichnet (Abbildung). Wie groß ist die Fläche des Quadrats, in cm²? (π = 3.)"],
      ["2 · 3 · r = {C} ⇒ r = {r} cm", [["Karenin köşegeni çaptır: {=2*r} cm", "The diagonal of the square is a diameter: {=2*r} cm", "Die Diagonale des Quadrats ist ein Durchmesser: {=2*r} cm"][0], ["Karenin köşegeni çaptır: {=2*r} cm", "The diagonal of the square is a diameter: {=2*r} cm", "Die Diagonale des Quadrats ist ein Durchmesser: {=2*r} cm"][1], ["Karenin köşegeni çaptır: {=2*r} cm", "The diagonal of the square is a diameter: {=2*r} cm", "Die Diagonale des Quadrats ist ein Durchmesser: {=2*r} cm"][2]], ["A = köşegen² / 2 = {=2*r}² / 2 = {y} cm²", "A = diagonal² / 2 = {=2*r}² / 2 = {y} cm²", "A = Diagonale² / 2 = {=2*r}² / 2 = {y} cm²"]],
      { unit: "cm²", figure: (u, f) => icAlti(f, 4) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-cember-olcum-zor", "mat-geometri", 12, 3, [
    // 1: ortak kirişli dörtgenin alanı
    K({ ...OK }, "d * h", ["2 * d * h", "d * h / 2", "r1 * r2", "(r1 + r2) * h"], [],
      ["Yarıçapları {r1} cm ve {r2} cm olan, merkezleri O₁ ve O₂ arasındaki uzaklık {d} cm olan iki çember A ve B noktalarında kesişiyor (şekil). O₁AO₂B dörtgeninin alanı kaç cm²'dir?", "Two circles with radii {r1} cm and {r2} cm and centres O₁, O₂ that are {d} cm apart meet at A and B (figure). What is the area of the quadrilateral O₁AO₂B, in cm²?", "Zwei Kreise mit den Radien {r1} cm und {r2} cm, deren Mittelpunkte O₁ und O₂ {d} cm auseinanderliegen, schneiden sich in A und B (Abbildung). Wie groß ist die Fläche des Vierecks O₁AO₂B, in cm²?"],
      [["[AB] ⟂ [O₁O₂]; kesişim H olsun, |O₁H| = x.", "[AB] ⟂ [O₁O₂]; let H be the intersection, |O₁H| = x.", "[AB] ⟂ [O₁O₂]; H sei der Schnittpunkt, |O₁H| = x."], "{r1}² − x² = {r2}² − ({d} − x)² ⇒ x = {x1} ⇒ |AH| = {h}", ["Köşegenleri dik dörtgen: A = {d} · {=2*h} / 2 = {y} cm²", "Quadrilateral with perpendicular diagonals: A = {d} · {=2*h} / 2 = {y} cm²", "Viereck mit senkrechten Diagonalen: A = {d} · {=2*h} / 2 = {y} cm²"]],
      { unit: "cm²", figure: (u, f) => kesisen(f, u) }),
    // 2: çember ile teğet doğrusu arasındaki kare
    K({ k: ar(1, 4), r: "5 * k" }, "64 * k * k", ["100 * k * k", "50 * k * k", "25 * k * k", "80 * k * k"], [],
      ["Yarıçapı {r} cm olan O merkezli çembere bir doğru teğettir. Bir kenarı bu doğru üzerinde olan bir karenin öbür iki köşesi çemberin üzerindedir (şekil). Karenin alanı kaç cm²'dir?", "A line touches the circle with centre O and radius {r} cm. A square has one side on this line and its other two vertices on the circle (figure). What is the area of the square, in cm²?", "Eine Gerade berührt den Kreis um O mit dem Radius {r} cm. Ein Quadrat liegt mit einer Seite auf dieser Geraden, seine beiden anderen Ecken liegen auf dem Kreis (Abbildung). Wie groß ist die Fläche des Quadrats, in cm²?"],
      [["Karenin kenarı s olsun. Üst köşenin O'ya yatay uzaklığı s/2, dikey uzaklığı s − {r}.", "Let the side be s. The top corner is s/2 across and s − {r} up from O.", "Die Seite sei s. Die obere Ecke liegt s/2 seitlich und s − {r} oberhalb von O."], "(s/2)² + (s − {r})² = {r}² ⇒ (5/4)s² = 2 · {r} · s ⇒ s = 8 · {r} / 5 = {=8*k}", "A = {=8*k}² = {y} cm²"],
      { unit: "cm²", figure: (u, f) => kareTeget(f) }),
    // 3: çember üzerinde eşit aralıklı noktalarla üçgen açısı
    K({ n: v(8, 9, 10, 12, 15, 18, 20), i: ar(1, 4), g: ar(2, 5), j: "i + g" }, "g * 180 / n", ["g * 360 / n", "180 - g * 180 / n", "(g + 1) * 180 / n", "g * 90 / n"], ["j < n", "(g * 180) % n == 0"],
      ["Bir çember üzerinde A₀, A₁, A₂, …, A<sub>{=n-1}</sub> noktaları sırayla ve eşit aralıklarla işaretlenmiştir (şekil). m(A<sub>{i}</sub>A₀A<sub>{j}</sub>) kaç derecedir?", "The points A₀, A₁, A₂, …, A<sub>{=n-1}</sub> are marked in order and evenly spaced on a circle (figure). What is m(A<sub>{i}</sub>A₀A<sub>{j}</sub>), in degrees?", "Auf einem Kreis sind die Punkte A₀, A₁, A₂, …, A<sub>{=n-1}</sub> der Reihe nach in gleichen Abständen markiert (Abbildung). Wie groß ist m(A<sub>{i}</sub>A₀A<sub>{j}</sub>), in Grad?"],
      [["Komşu iki nokta arasındaki yay {=360/n:1}°'dir.", "The arc between two neighbouring points is {=360/n:1}°.", "Der Bogen zwischen zwei Nachbarpunkten ist {=360/n:1}°."], ["A<sub>{i}</sub>A<sub>{j}</sub> yayında {g} aralık var: {g} · {=360/n:1}° = {=g*360/n}°", "The arc A<sub>{i}</sub>A<sub>{j}</sub> has {g} gaps: {g} · {=360/n:1}° = {=g*360/n}°", "Der Bogen A<sub>{i}</sub>A<sub>{j}</sub> hat {g} Abstände: {g} · {=360/n:1}° = {=g*360/n}°"], ["Çevre açı gördüğü yayın yarısıdır: {y}°", "The inscribed angle is half its arc: {y}°", "Der Umfangswinkel ist halb so groß wie sein Bogen: {y}°"]],
      { unit: "°", figure: (u, f) => noktalar(f, u.n, u.i, u.j) }),
    // 4: çarkın etrafında yuvarlanan çark
    K({ m: ar(2, 6), r: ar(2, 6), R: "m * r" }, "m + 1", ["m", "m - 1", "2 * m", "m + 2"], ["m >= 3"],
      ["Yarıçapı {R} cm olan sabit bir çarkın çevresinde, yarıçapı {r} cm olan bir çark kaymadan yuvarlanıyor (şekil). Küçük çark büyük çarkın çevresini bir kez dolaşıp başladığı yere döndüğünde kendi merkezi etrafında kaç tur dönmüş olur?", "A wheel with radius {r} cm rolls without slipping around a fixed wheel with radius {R} cm (figure). When it has gone once round the fixed wheel and is back where it started, how many turns has it made about its own centre?", "Ein Rad mit {r} cm Radius rollt ohne Rutschen um ein festes Rad mit {R} cm Radius (Abbildung). Wie viele Umdrehungen um seinen eigenen Mittelpunkt hat es gemacht, wenn es einmal herum und wieder am Start ist?"],
      [["Küçük çarkın merkezi yarıçapı {R} + {r} = {=R+r} cm olan bir çember çizer.", "The small wheel's centre moves on a circle of radius {R} + {r} = {=R+r} cm.", "Der Mittelpunkt des kleinen Rads läuft auf einem Kreis mit dem Radius {R} + {r} = {=R+r} cm."], "Tur = 2π · {=R+r} / (2π · {r}) = {=R+r} / {r} = {y}"],
      { figure: (u, f) => carklar(f, u.m) }),
    // 5: doğruya teğet iki eş çember arasındaki küçük çember
    K({ k: v(3, 6, 9), R: "4 * k" }, "k", ["2 * k", "3 * k", "R / 3", "k / 3"], [],
      ["Yarıçapları {R} cm olan iki eş çember birbirine dıştan ve bir d doğrusuna teğettir. Bu iki çembere dıştan ve d doğrusuna teğet olan, aralarındaki küçük çemberin yarıçapı kaç cm'dir (şekil)?", "Two equal circles with radius {R} cm touch each other from outside and touch a line d. What is the radius of the small circle between them that touches both circles from outside and the line d (figure), in cm?", "Zwei gleiche Kreise mit {R} cm Radius berühren einander von außen und eine Gerade d. Wie groß ist der Radius des kleinen Kreises dazwischen, der beide Kreise von außen und d berührt (Abbildung), in cm?"],
      [["Büyük merkez ile küçük merkez arası {R} + r; yatay uzaklık {R}, dikey uzaklık {R} − r.", "From a large centre to the small centre: {R} + r; across {R}, up {R} − r.", "Von einem großen zum kleinen Mittelpunkt: {R} + r; waagrecht {R}, senkrecht {R} − r."], "({R} + r)² = {R}² + ({R} − r)² ⇒ 4 · {R} · r = {R}² ⇒ r = {R} / 4 = {y} cm"],
      { unit: "cm", figure: (u, f) => ucCember(f) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-cember-olcum", "mat-geometri", 12, 2, [
    // 1: teğet üçgen
    { vars: { t: ar(5, 20), x: ar(30, 100, 10) }, where: [],
      text: ["P noktasından O merkezli çembere çizilen teğetler çembere A ve B'de değiyor; |PA| = {t} cm ve m(APB) = {x}°'dir. Küçük AB yayı üzerindeki T noktasındaki teğet, [PA] ve [PB]'yi C ve D'de kesiyor (şekil).", "The tangents from P to the circle with centre O touch it at A and B; |PA| = {t} cm and m(APB) = {x}°. The tangent at a point T on the minor arc AB cuts [PA] and [PB] at C and D (figure).", "Die Tangenten von P an den Kreis um O berühren ihn in A und B; |PA| = {t} cm und m(APB) = {x}°. Die Tangente in einem Punkt T des kleinen Bogens AB schneidet [PA] und [PB] in C und D (Abbildung)."],
      figure: (u, f) => tegetUcgen(f),
      parts: [M(["cm", "cm", "cm"], "t", 0, ["|PB| kaç cm'dir?", "How long is |PB|, in cm?", "Wie lang ist |PB|, in cm?"], ["Teğet parçaları eşit: |PB| = |PA| = {t} cm", "Tangent segments are equal: |PB| = |PA| = {t} cm", "Tangentenabschnitte sind gleich: |PB| = |PA| = {t} cm"]),
        M(["cm", "cm", "cm"], "2 * t", 0, ["PCD üçgeninin çevresi kaç cm'dir?", "What is the perimeter of triangle PCD, in cm?", "Wie groß ist der Umfang des Dreiecks PCD, in cm?"], ["|CT| = |CA|, |DT| = |DB| ⇒ Ç = |PA| + |PB| = {=2*t} cm", "|CT| = |CA|, |DT| = |DB| ⇒ P = |PA| + |PB| = {=2*t} cm", "|CT| = |CA|, |DT| = |DB| ⇒ U = |PA| + |PB| = {=2*t} cm"]),
        M(["°", "°", "°"], "180 - x", 0, ["AOB merkez açısı kaç derecedir?", "How large is the central angle AOB, in degrees?", "Wie groß ist der Mittelpunktswinkel AOB, in Grad?"], ["PAOB dörtgeninde A ve B açıları 90°: m(AOB) = 360 − 180 − {x} = {=180-x}°", "In PAOB the angles at A and B are 90°: m(AOB) = 360 − 180 − {x} = {=180-x}°", "In PAOB sind die Winkel bei A und B 90°: m(AOB) = 360 − 180 − {x} = {=180-x}°"])] },
    // 2: ortak kiriş
    { vars: { ...OK }, where: [],
      text: ["Yarıçapları {r1} cm ve {r2} cm olan iki çemberin merkezleri O₁ ve O₂ arasındaki uzaklık {d} cm'dir; çemberler A ve B'de kesişiyor (şekil).", "Two circles with radii {r1} cm and {r2} cm have centres O₁ and O₂ that are {d} cm apart; they meet at A and B (figure).", "Zwei Kreise mit den Radien {r1} cm und {r2} cm haben die Mittelpunkte O₁ und O₂ im Abstand {d} cm; sie schneiden sich in A und B (Abbildung)."],
      figure: (u, f) => kesisen(f, u),
      parts: [M(["cm", "cm", "cm"], "x1", 0, ["O₁ noktasının [AB] kirişine uzaklığı kaç cm'dir?", "How far is O₁ from the chord [AB], in cm?", "Wie weit ist O₁ von der Sehne [AB] entfernt, in cm?"], ["{r1}² − x² = {r2}² − ({d} − x)² ⇒ x = {x1} cm", "{r1}² − x² = {r2}² − ({d} − x)² ⇒ x = {x1} cm", "{r1}² − x² = {r2}² − ({d} − x)² ⇒ x = {x1} cm"]),
        M(["cm", "cm", "cm"], "2 * h", 0, ["Ortak kiriş [AB] kaç cm'dir?", "How long is the common chord [AB], in cm?", "Wie lang ist die gemeinsame Sehne [AB], in cm?"], ["|AH| = √({r1}² − {x1}²) = {h} ⇒ |AB| = {=2*h} cm", "|AH| = √({r1}² − {x1}²) = {h} ⇒ |AB| = {=2*h} cm", "|AH| = √({r1}² − {x1}²) = {h} ⇒ |AB| = {=2*h} cm"]),
        M(["cm²", "cm²", "cm²"], "d * h", 0, ["O₁AO₂B dörtgeninin alanı kaç cm²'dir?", "What is the area of O₁AO₂B, in cm²?", "Wie groß ist die Fläche von O₁AO₂B, in cm²?"], ["{d} · {=2*h} / 2 = {=d*h} cm²", "{d} · {=2*h} / 2 = {=d*h} cm²", "{d} · {=2*h} / 2 = {=d*h} cm²"])] },
    // 3: çark etrafında çark
    { vars: { m: ar(2, 6), r: ar(2, 6), R: "m * r" }, where: ["m >= 3"],
      text: ["Yarıçapı {R} cm olan sabit bir çarkın çevresinde yarıçapı {r} cm olan bir çark kaymadan yuvarlanıyor (şekil; π = 3 alınız).", "A wheel with radius {r} cm rolls without slipping on a fixed wheel with radius {R} cm (figure; use π = 3).", "Ein Rad mit {r} cm Radius rollt ohne Rutschen an einem festen Rad mit {R} cm Radius ab (Abbildung; π = 3)."],
      figure: (u, f) => carklar(f, u.m),
      parts: [M(["cm", "cm", "cm"], "6 * (R + r)", 0, ["Küçük çarkın merkezi, büyük çarkın çevresini bir kez dolaşırken kaç cm yol alır?", "How far does the small wheel's centre travel while going once round the outside of the large wheel, in cm?", "Wie weit bewegt sich der Mittelpunkt des kleinen Rads, während es einmal außen um das große Rad läuft, in cm?"], ["2 · 3 · ({R} + {r}) = {=6*(R+r)} cm", "2 · 3 · ({R} + {r}) = {=6*(R+r)} cm", "2 · 3 · ({R} + {r}) = {=6*(R+r)} cm"]),
        M(["", "", ""], "m + 1", 0, ["Dışarıdan bir kez dolaşınca küçük çark kendi etrafında kaç tur döner?", "Going once round the outside, how many turns does the small wheel make about itself?", "Wie viele Umdrehungen macht das kleine Rad bei einem Umlauf außen?"], ["{=6*(R+r)} / (6 · {r}) = {=m+1}", "{=6*(R+r)} / (6 · {r}) = {=m+1}", "{=6*(R+r)} / (6 · {r}) = {=m+1}"]),
        M(["", "", ""], "m - 1", 0, ["Küçük çark büyük çarkın içinde, çevresine değerek bir kez dolaşırsa kendi etrafında kaç tur döner?", "If the small wheel rolls once round the inside of the large wheel instead, how many turns does it make about itself?", "Wie viele Umdrehungen macht das kleine Rad, wenn es einmal innen am großen Rad herumrollt?"], ["Merkez yarıçapı {R} − {r} olan çember çizer: ({R} − {r}) / {r} = {=m-1}", "The centre moves on a circle of radius {R} − {r}: ({R} − {r}) / {r} = {=m-1}", "Der Mittelpunkt läuft auf einem Kreis mit dem Radius {R} − {r}: ({R} − {r}) / {r} = {=m-1}"])] },
    // 4: kareye içten ve dıştan çizilen çemberler
    { vars: { a: v(2, 4, 6, 8, 10) }, where: [],
      text: ["Kenarı {a} cm olan bir karenin içine kenarlarına teğet bir çember, dışına da köşelerinden geçen bir çember çiziliyor (şekil; π = 3 alınız).", "A circle touching the sides is drawn inside a square with side {a} cm, and a circle through its corners is drawn outside it (figure; use π = 3).", "In ein Quadrat mit der Seite {a} cm wird ein Kreis gezeichnet, der die Seiten berührt, und außen ein Kreis durch die Ecken (Abbildung; π = 3)."],
      figure: (u, f) => { const T = tuval(f, 240, 220), O = [120, 110], s = 110; T.cem(O, (s / 2) * Math.SQRT2).s.add(f.rect(O[0] - s / 2, O[1] - s / 2, s, s, "liq"), f.rect(O[0] - s / 2, O[1] - s / 2, s, s, "ln")); T.cem(O, s / 2).nok(O, "O", 8, 4).yaz([O[0], O[1] + s / 2 + 16], u.a + " cm", { cls: "b" }); return T.s; },
      parts: [M(["cm²", "cm²", "cm²"], "3 * a * a / 4", 0, ["İçteki dairenin alanı kaç cm²'dir?", "What is the area of the inner disc, in cm²?", "Wie groß ist die innere Kreisfläche, in cm²?"], ["r = {a} / 2 ⇒ 3 · ({a}/2)² = {=3*a*a/4} cm²", "r = {a} / 2 ⇒ 3 · ({a}/2)² = {=3*a*a/4} cm²", "r = {a} / 2 ⇒ 3 · ({a}/2)² = {=3*a*a/4} cm²"]),
        M(["", "", ""], "2", 0, ["Dıştaki dairenin alanı içtekinin kaç katıdır?", "How many times the inner area is the outer area?", "Das Wievielfache der inneren Fläche ist die äußere?"], ["R = köşegen / 2 = {a}√2 / 2 ⇒ R² / r² = 2", "R = diagonal / 2 = {a}√2 / 2 ⇒ R² / r² = 2", "R = Diagonale / 2 = {a}√2 / 2 ⇒ R² / r² = 2"]),
        M(["cm²", "cm²", "cm²"], "3 * a * a / 2 - a * a", 0, ["Dıştaki dairenin karenin dışında kalan kısmının alanı kaç cm²'dir?", "What area of the outer disc lies outside the square, in cm²?", "Wie groß ist der Teil der äußeren Kreisfläche außerhalb des Quadrats, in cm²?"], ["3 · {=a*a/2} − {a}² = {=3*a*a/2-a*a} cm²", "3 · {=a*a/2} − {a}² = {=3*a*a/2-a*a} cm²", "3 · {=a*a/2} − {a}² = {=3*a*a/2-a*a} cm²"])] },
    // 5: yerküreye sarılan ip
    { vars: { R: ar(20, 60), D: v(6, 12, 18, 30, 60) }, where: [],
      text: ["Yarıçapı {R} cm olan küre biçimli bir topun ekvatoruna bir ip gergin olarak sarılıyor. Sonra ip {D} cm uzatılıyor ve toptan her yerde eşit uzaklıkta duracak biçimde çember olarak tutuluyor (şekil; π = 3 alınız).", "A string is wrapped tightly round the equator of a ball with radius {R} cm. Then the string is made {D} cm longer and held as a circle at the same distance from the ball everywhere (figure; use π = 3).", "Eine Schnur wird straff um den Äquator eines Balls mit {R} cm Radius gelegt. Dann wird sie um {D} cm verlängert und als Kreis überall im gleichen Abstand vom Ball gehalten (Abbildung; π = 3)."],
      figure: (u, f) => { const T = tuval(f, 240, 220), O = [120, 110]; T.dol(O, 70, "liq").cem(O, 70).cem(O, 86, "dash").cz([O[0] + 70, O[1]], [O[0] + 86, O[1]], "ln").yaz([O[0] + 78, O[1] - 8], "?", { cls: "b" }).cz(O, [O[0] + 70, O[1]], "thin").yaz([O[0] + 35, O[1] - 8], "R", { cls: "b" }); return T.s; },
      parts: [M(["cm", "cm", "cm"], "6 * R", 0, ["İpin ilk uzunluğu kaç cm'dir?", "How long is the string at first, in cm?", "Wie lang ist die Schnur zu Beginn, in cm?"], ["2 · 3 · {R} = {=6*R} cm", "2 · 3 · {R} = {=6*R} cm", "2 · 3 · {R} = {=6*R} cm"]),
        M(["cm", "cm", "cm"], "D / 6", 1, ["İp toptan kaç cm uzakta durur?", "How far from the ball is the string, in cm?", "Wie weit ist die Schnur vom Ball entfernt, in cm?"], ["6(R + x) = 6R + {D} ⇒ x = {D} / 6 = {=D/6:1} cm", "6(R + x) = 6R + {D} ⇒ x = {D} / 6 = {=D/6:1} cm", "6(R + x) = 6R + {D} ⇒ x = {D} / 6 = {=D/6:1} cm"]),
        M(["cm", "cm", "cm"], "D / 6", 1, ["Top yarıçapı {R} cm yerine {=2*R} cm olsaydı, aynı {D} cm uzatmayla ip kaç cm uzakta dururdu?", "If the ball's radius were {=2*R} cm instead of {R} cm, how far away would the string be with the same {D} cm extension?", "Wie weit wäre die Schnur entfernt, wenn der Ball statt {R} cm einen Radius von {=2*R} cm hätte und sie wieder um {D} cm verlängert würde?"], ["Uzaklık yarıçaptan bağımsızdır: {D} / 6 = {=D/6:1} cm", "The distance does not depend on the radius: {D} / 6 = {=D/6:1} cm", "Der Abstand hängt nicht vom Radius ab: {D} / 6 = {=D/6:1} cm"])] },
  ]);
})();
