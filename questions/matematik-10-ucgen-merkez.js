// MATEMATİK · 10. sınıf (üçgende yardımcı elemanlar ve özel noktalar): kolay test kalıpları. Ağırlık merkezinin
// ayırdığı alanlar ve parçalar, asılan tabelanın denge noktası; iç teğet çemberde teğet parçaları, çerçevedeki ayna,
// iç teğet merkezinde açı; çevrel çember merkezinde açı, merkezin köşelere eşit uzaklığı, dik ve eşkenar üçgende
// çevrel merkez; zor: ağırlık merkezinden çizilen paralel, açıortay ve kenarortay ayakları, dik üçgende
// ağırlık merkezi, R + r, iç teğet ve çevrel merkezdeki açılar (#306, 9-10 test payı). Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-10-ucgen-merkez.js koordinatlarla bağımsız bulur.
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

  // ---------- üçgen şekilleri ----------
  const od = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const ayak = (P, A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy); return [A[0] + t * dx, A[1] + t * dy]; };
  const ic = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const ucgen = (f, A, B, C, { ad = ["A", "B", "C"], W = 300, H = 220, cls = "liq" } = {}) => {
    const T = tuval(f, W, H), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    if (cls) T.s.add(f.poly([A, B, C], cls));
    T.cz(A, B).cz(B, C).cz(C, A);
    [A, B, C].forEach((P, i) => { if (!ad[i]) return; const dx = P[0] - G[0], dy = P[1] - G[1], n = Math.hypot(dx, dy); T.nok(P, ad[i], (dx / n) * 13, (dy / n) * 13 + 4); });
    return T;
  };
  const tik = (T, f, P, Q, n = 1) => { const M = od(P, Q), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / L, uy = (Q[1] - P[1]) / L; for (let i = 0; i < n; i++) { const c = [M[0] + ux * (i - (n - 1) / 2) * 4, M[1] + uy * (i - (n - 1) / 2) * 4]; T.s.add(f.line(c[0] - uy * 5, c[1] + ux * 5, c[0] + uy * 5, c[1] - ux * 5, "ln")); } return T; };
  const cm = (x) => x + " cm";
  const pickJ = (i, l) => l[i - 1];
  const icMerkez = (A, B, C) => { const a = Math.hypot(B[0] - C[0], B[1] - C[1]), b = Math.hypot(A[0] - C[0], A[1] - C[1]), c = Math.hypot(A[0] - B[0], A[1] - B[1]), p = a + b + c; return [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p]; };
  const cevrel = (A, B, C) => { const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])), q = (P) => P[0] * P[0] + P[1] * P[1]; return [(q(A) * (B[1] - C[1]) + q(B) * (C[1] - A[1]) + q(C) * (A[1] - B[1])) / d, (q(A) * (C[0] - B[0]) + q(B) * (A[0] - C[0]) + q(C) * (B[0] - A[0])) / d]; };
  // V tepeli PVQ açısının açıortayı üzerinde, V'den r uzaklıktaki nokta (açı yazısı için)
  const aciYaz = (V, P, Q, r) => { const u = (X) => { const n = Math.hypot(X[0] - V[0], X[1] - V[1]); return [(X[0] - V[0]) / n, (X[1] - V[1]) / n]; }, a = u(P), b = u(Q), n = Math.hypot(a[0] + b[0], a[1] + b[1]); return [V[0] + ((a[0] + b[0]) / n) * r, V[1] + ((a[1] + b[1]) / n) * r + 4]; };
  // kenarortaylar ve G
  const agirlik = (f, A, B, C, { hepsi = true } = {}) => { const T = ucgen(f, A, B, C), D = od(B, C), E = od(C, A), F = od(A, B), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; T.cz(A, D, "dash"); if (hepsi) T.cz(B, E, "dash").cz(C, F, "dash"); T.nok(G, "G", 10, -4); return { T, D, E, F, G }; };

  kalip("mat-10-agirlik-alan-kolay", "mat-geometri", 10, 1, [
    // 1: GBC alanı
    K({ k: ar(2, 20) }, "k", ["3 * k", "2 * k", "k / 2 + 1", "3 * k / 2"], ["k % 2 == 0"],
      ["ABC üçgeninin alanı {=3*k} cm² ve G noktası üçgenin ağırlık merkezidir (şekil). GBC üçgeninin alanı kaç cm²'dir?", "Triangle ABC has area {=3*k} cm², and G is its centroid (figure). What is the area of triangle GBC, in cm²?", "Das Dreieck ABC hat die Fläche {=3*k} cm², und G ist sein Schwerpunkt (Abbildung). Wie groß ist die Fläche des Dreiecks GBC, in cm²?"],
      [["G, A'dan BC'ye olan yüksekliğin 1/3'ü kadar BC'den yukarıdadır.", "G is one third of the height from A above BC.", "G liegt um ein Drittel der Höhe von A über BC."], ["A(GBC) = A(ABC) / 3 = {y} cm²", "area(GBC) = area(ABC) / 3 = {y} cm²", "Fläche(GBC) = Fläche(ABC) / 3 = {y} cm²"]],
      { figure: (u, f) => { const A = [110, 28], B = [30, 190], C = [270, 190], { T, G } = agirlik(f, A, B, C); T.s.add(f.poly([G, B, C], "liq2")); T.cz(G, B).cz(G, C).yaz([G[0] + 10, 172], "?", { cls: "mut" }).yaz([150, 212], dil(f, "A(ABC) = " + 3 * u.k + " cm²", "area(ABC) = " + 3 * u.k + " cm²", "Fläche(ABC) = " + 3 * u.k + " cm²"), { size: 11, cls: "mut" }); return T.s; } }),
    // 2: kenarortayların ayırdığı altı eş alanlı üçgenden biri
    K({ k: ar(2, 15) }, "k", ["2 * k", "3 * k", "6 * k", "k + 2"], [],
      ["Alanı {=6*k} cm² olan ABC üçgeninde üç kenarortay G ağırlık merkezinde kesişiyor ve üçgeni altı parçaya ayırıyor (şekil). Taralı AFG üçgeninin alanı kaç cm²'dir?", "In triangle ABC with area {=6*k} cm², the three medians meet at the centroid G and cut the triangle into six pieces (figure). What is the area of the shaded triangle AFG, in cm²?", "Im Dreieck ABC mit der Fläche {=6*k} cm² schneiden sich die drei Seitenhalbierenden im Schwerpunkt G und zerlegen das Dreieck in sechs Teile (Abbildung). Wie groß ist die Fläche des schraffierten Dreiecks AFG, in cm²?"],
      [["Kenarortaylar üçgeni eş alanlı altı üçgene ayırır.", "The medians cut the triangle into six triangles of equal area.", "Die Seitenhalbierenden zerlegen das Dreieck in sechs flächengleiche Dreiecke."], ["A(AFG) = {=6*k} / 6 = {y} cm²", "area(AFG) = {=6*k} / 6 = {y} cm²", "Fläche(AFG) = {=6*k} / 6 = {y} cm²"]],
      { figure: (u, f) => { const A = [120, 28], B = [30, 190], C = [270, 190], { T, D, E, F, G } = agirlik(f, A, B, C); T.s.add(f.poly([A, F, G], "liq2")); T.cz(A, F).cz(F, G).nok(D, "D", 0, 17).nok(E, "E", 12, -2).nok(F, "F", -12, -2); tik(T, f, A, F); tik(T, f, F, B); tik(T, f, B, D, 2); tik(T, f, D, C, 2); return T.s; } }),
    // 3: iki kenarortayın ağırlık merkezine kadar olan parçaları
    K({ p: ar(2, 10), q: ar(2, 10) }, "2 * (p + q)", ["p + q", "3 * (p + q)", "2 * p + q", "4 * (p + q)"], ["p != q"],
      ["ABC üçgeninde [AD] ve [BE] kenarortaylarının uzunlukları {=3*p} cm ve {=3*q} cm'dir; bu kenarortaylar G noktasında kesişiyor (şekil). AG + BG toplamı kaç cm'dir?", "In triangle ABC, the medians [AD] and [BE] are {=3*p} cm and {=3*q} cm long and meet at G (figure). What is AG + BG, in cm?", "Im Dreieck ABC sind die Seitenhalbierenden [AD] und [BE] {=3*p} cm und {=3*q} cm lang und schneiden sich in G (Abbildung). Wie groß ist AG + BG, in cm?"],
      [["Ağırlık merkezi her kenarortayı köşeden 2 : 1 oranında böler.", "The centroid divides each median 2 : 1 from the vertex.", "Der Schwerpunkt teilt jede Seitenhalbierende von der Ecke aus im Verhältnis 2 : 1."], ["AG = 2 · {p} = {=2*p} cm, BG = 2 · {q} = {=2*q} cm", "AG = 2 · {p} = {=2*p} cm, BG = 2 · {q} = {=2*q} cm", "AG = 2 · {p} = {=2*p} cm, BG = 2 · {q} = {=2*q} cm"], ["AG + BG = {y} cm", "AG + BG = {y} cm", "AG + BG = {y} cm"]],
      { figure: (u, f) => { const A = [120, 28], B = [30, 190], C = [270, 190], { T, D, E, G } = agirlik(f, A, B, C, { hepsi: false }); T.cz(B, E, "dash").nok(D, "D", 0, 17).nok(E, "E", 12, -2).yaz([ic(A, D, 0.78)[0] + 24, ic(A, D, 0.78)[1]], cm(3 * u.p), { size: 11, a: "start" }).yaz([ic(B, E, 0.2)[0] + 4, ic(B, E, 0.2)[1] - 12], cm(3 * u.q), { size: 11 }); tik(T, f, B, D); tik(T, f, D, C); tik(T, f, C, E, 2); tik(T, f, E, A, 2); return T.s; } }),
    // 4: ağırlık merkezinin böldüğü parçalarla denklem
    K({ p: ar(1, 6), q: ar(1, 5), x: "p + 2 * q" }, "3 * (x + q)", ["x + q", "2 * (x + q)", "3 * x", "4 * (x + q)"], [],
      ["ABC üçgeninin ağırlık merkezi G'dir ve G, [AD] kenarortayı üzerindedir. AG = 3x − {p} cm ve GD = x + {q} cm olduğuna göre AD kaç cm'dir (şekil)?", "G is the centroid of triangle ABC and lies on the median [AD]. Given AG = 3x − {p} cm and GD = x + {q} cm, what is AD, in cm (figure)?", "G ist der Schwerpunkt des Dreiecks ABC und liegt auf der Seitenhalbierenden [AD]. Mit AG = 3x − {p} cm und GD = x + {q} cm: Wie lang ist AD, in cm (Abbildung)?"],
      [["AG = 2 · GD: 3x − {p} = 2x + {=2*q}", "AG = 2 · GD: 3x − {p} = 2x + {=2*q}", "AG = 2 · GD: 3x − {p} = 2x + {=2*q}"], ["x = {x}; GD = {=x+q} cm", "x = {x}; GD = {=x+q} cm", "x = {x}; GD = {=x+q} cm"], ["AD = 3 · GD = {y} cm", "AD = 3 · GD = {y} cm", "AD = 3 · GD = {y} cm"]],
      { figure: (u, f) => { const A = [150, 26], B = [30, 190], C = [280, 190], { T, D, G } = agirlik(f, A, B, C, { hepsi: false }); T.nok(D, "D", 0, 17).yaz([ic(A, G, 0.6)[0] + 8, ic(A, G, 0.6)[1]], "3x − " + u.p, { a: "start", size: 10 }).yaz([od(G, D)[0] + 8, od(G, D)[1]], "x + " + u.q, { a: "start", size: 10 }); tik(T, f, B, D); tik(T, f, D, C); return T.s; } }),
    // 5: ağırlık merkezinin tabana uzaklığı
    K({ k: ar(2, 15) }, "k", ["3 * k", "2 * k", "3 * k / 2", "k + 3"], ["k % 2 == 0"],
      ["Üçgen biçimli bir tabela, ağırlık merkezi G'den tek bir çiviyle duvara asılacaktır. Tabelanın tepe noktası A'nın taban kenarına uzaklığı {=3*k} cm'dir (şekil). Çivi, taban kenarından kaç cm yukarıda olmalıdır?", "A triangular sign is to be hung on the wall by a single nail through its centroid G. The top vertex A is {=3*k} cm from the bottom edge (figure). How many cm above the bottom edge must the nail be?", "Ein dreieckiges Schild soll mit einem einzigen Nagel durch seinen Schwerpunkt G an die Wand gehängt werden. Die Spitze A ist {=3*k} cm von der unteren Kante entfernt (Abbildung). Wie viele cm über der unteren Kante muss der Nagel sitzen?"],
      [["G, [AD] kenarortayını 2 : 1 böler; GD = AD / 3", "G divides the median [AD] 2 : 1; GD = AD / 3", "G teilt die Seitenhalbierende [AD] im Verhältnis 2 : 1; GD = AD / 3"], ["Benzer dik üçgenlerle G'nin tabana uzaklığı da yüksekliğin 1/3'ü: {=3*k} / 3 = {y} cm", "By similar right triangles the distance of G from the base is also one third of the height: {=3*k} / 3 = {y} cm", "Über ähnliche rechtwinklige Dreiecke ist auch der Abstand von G zur Grundseite ein Drittel der Höhe: {=3*k} / 3 = {y} cm"]],
      { figure: (u, f) => { const A = [110, 30], B = [30, 190], C = [270, 190], { T, D, G } = agirlik(f, A, B, C, { hepsi: false }), Hh = [A[0], 190], Gh = [G[0], 190]; T.cz(A, Hh, "thin").cz(G, Gh, "dash").dik(Hh, A, C).dik(Gh, G, C).nok(D, "D", 0, 17).yaz([A[0] - 6, 150], cm(3 * u.k), { a: "end", size: 11 }).yaz([G[0] + 8, 176], "?", { a: "start" }); T.s.add(f.circle(G[0], G[1], 5, "ln")); return T.s; } }),
  ]);

  // iç teğet çemberli üçgen: değme noktaları D (BC), E (CA), F (AB)
  const icTeget = (f, A, B, C) => { const T = ucgen(f, A, B, C), I = icMerkez(A, B, C), D = ayak(I, B, C), E = ayak(I, C, A), F = ayak(I, A, B), r = Math.hypot(I[0] - D[0], I[1] - D[1]); T.s.add(f.circle(I[0], I[1], r, "ln")); T.nok(D, "D", 0, 16).nok(E, "E", 11, -2).nok(F, "F", -11, -2); return { T, I, D, E, F, r }; };

  kalip("mat-10-teget-parca-kolay", "mat-geometri", 10, 1, [
    // 1: kenarlardan teğet parçası
    K({ a: ar(6, 20), b: ar(6, 20), c: ar(6, 20) }, "(b + c - a) / 2", ["(a + b + c) / 2", "(a + b - c) / 2", "(a + c - b) / 2", "a / 2"], ["(b + c - a) % 2 == 0", "a < b + c", "b < a + c", "c < a + b", "a != b", "b != c", "a != c"],
      ["ABC üçgeninin iç teğet çemberi [BC], [CA] ve [AB] kenarlarına D, E ve F noktalarında değiyor. BC = {a} cm, CA = {b} cm ve AB = {c} cm olduğuna göre AF kaç cm'dir (şekil)?", "The incircle of triangle ABC touches the sides [BC], [CA] and [AB] at D, E and F. Given BC = {a} cm, CA = {b} cm and AB = {c} cm, what is AF, in cm (figure)?", "Der Inkreis des Dreiecks ABC berührt die Seiten [BC], [CA] und [AB] in D, E und F. Mit BC = {a} cm, CA = {b} cm und AB = {c} cm: Wie lang ist AF, in cm (Abbildung)?"],
      [["Bir noktadan çembere çizilen teğet parçaları eşittir: AF = AE = x, BF = BD, CD = CE", "Tangent segments from one point are equal: AF = AE = x, BF = BD, CD = CE", "Tangentenabschnitte von einem Punkt sind gleich: AF = AE = x, BF = BD, CD = CE"], ["BD + DC = ({c} − x) + ({b} − x) = {a}", "BD + DC = ({c} − x) + ({b} − x) = {a}", "BD + DC = ({c} − x) + ({b} − x) = {a}"], ["x = ({b} + {c} − {a}) / 2 = {y} cm", "x = ({b} + {c} − {a}) / 2 = {y} cm", "x = ({b} + {c} − {a}) / 2 = {y} cm"]],
      { figure: (u, f) => { const A = [120, 26], B = [30, 190], C = [275, 190], { T, F } = icTeget(f, A, B, C); T.yaz([ic(B, C, 0.78)[0], 207], cm(u.a)).yaz([ic(C, A, 0.3)[0] + 18, ic(C, A, 0.3)[1]], cm(u.b), { a: "start" }).yaz([ic(B, A, 0.3)[0] - 14, ic(B, A, 0.3)[1]], cm(u.c), { a: "end" }).orta(A, F, "?", 12); return T.s; } }),
    // 2: teğet parçalarından çevre
    K({ x: ar(2, 12), p: ar(2, 12), z: ar(2, 12) }, "2 * (x + p + z)", ["x + p + z", "3 * (x + p + z)", "2 * (x + p) + z", "x * p + z"], ["x != p", "p != z", "x != z"],
      ["Üçgen biçimli bir çerçevenin içine, üç kenara da değen yuvarlak bir ayna yerleştiriliyor. A, B ve C köşelerinden aynanın değdiği noktalara kenar boyunca uzaklıklar sırasıyla {x} cm, {p} cm ve {z} cm'dir (şekil). Çerçevenin iç çevresi kaç cm'dir?", "A round mirror touching all three sides is fitted inside a triangular frame. Along the sides, the distances from the corners A, B and C to the touching points are {x} cm, {p} cm and {z} cm (figure). What is the inner perimeter of the frame, in cm?", "In einen dreieckigen Rahmen wird ein runder Spiegel gesetzt, der alle drei Seiten berührt. Entlang der Seiten sind die Ecken A, B und C {x} cm, {p} cm und {z} cm von den Berührpunkten entfernt (Abbildung). Wie groß ist der innere Umfang des Rahmens, in cm?"],
      [["Her köşeden iki eşit teğet parçası çıkar; her kenar iki parçanın toplamıdır.", "Each corner gives two equal tangent segments; each side is the sum of two segments.", "Jede Ecke liefert zwei gleiche Tangentenabschnitte; jede Seite ist die Summe zweier Abschnitte."], ["Çevre = 2 · ({x} + {p} + {z}) = {y} cm", "Perimeter = 2 · ({x} + {p} + {z}) = {y} cm", "Umfang = 2 · ({x} + {p} + {z}) = {y} cm"]],
      { figure: (u, f) => { const A = [130, 26], B = [30, 190], C = [275, 190], { T, D, E, F } = icTeget(f, A, B, C); T.orta(A, F, cm(u.x), 12, { size: 11 }).orta(E, A, cm(u.x), 12, { size: 11 }).orta(F, B, cm(u.p), 12, { size: 11 }).orta(B, D, cm(u.p), 14, { size: 11 }).orta(D, C, cm(u.z), 14, { size: 11 }).orta(C, E, cm(u.z), 12, { size: 11 }); return T.s; } }),
    // 3: bir kenardaki değme noktası
    K({ a: ar(8, 20), t: ar(2, 7), b: ar(6, 20) }, "a - t", ["t", "b - t", "a + t", "a - 2 * t"], ["a - t < b", "t < a / 2"],
      ["ABC üçgeninin iç teğet çemberi [BC]'ye D, [CA]'ya E noktasında değiyor. BC = {a} cm ve BD = {t} cm olduğuna göre CE kaç cm'dir (şekil)?", "The incircle of triangle ABC touches [BC] at D and [CA] at E. Given BC = {a} cm and BD = {t} cm, what is CE, in cm (figure)?", "Der Inkreis des Dreiecks ABC berührt [BC] in D und [CA] in E. Mit BC = {a} cm und BD = {t} cm: Wie lang ist CE, in cm (Abbildung)?"],
      [["DC = {a} − {t} = {y} cm", "DC = {a} − {t} = {y} cm", "DC = {a} − {t} = {y} cm"], ["C'den çizilen teğet parçaları eşit: CE = CD = {y} cm", "The tangent segments from C are equal: CE = CD = {y} cm", "Die Tangentenabschnitte von C sind gleich: CE = CD = {y} cm"]],
      { figure: (u, f) => { const A = [110, 26], B = [30, 190], C = [275, 190], { T, D, E } = icTeget(f, A, B, C); T.orta(B, D, cm(u.t), 14).yaz([236, 40], dil(f, "BC = " + u.a + " cm", "BC = " + u.a + " cm", "BC = " + u.a + " cm"), { size: 11, cls: "mut" }).orta(C, E, "?", 12); return T.s; } }),
    // 4: teğet parçalarının eşitliğiyle denklem
    K({ p: ar(1, 8), q: ar(1, 8), x: "p + q" }, "2 * x - p", ["x", "x + 2 * q", "2 * x", "3 * x - p"], [],
      ["ABC üçgeninin iç teğet çemberi [AB]'ye F, [AC]'ye E noktasında değiyor. AF = 2x − {p} cm ve AE = x + {q} cm olduğuna göre AF kaç cm'dir (şekil)?", "The incircle of triangle ABC touches [AB] at F and [AC] at E. Given AF = 2x − {p} cm and AE = x + {q} cm, what is AF, in cm (figure)?", "Der Inkreis des Dreiecks ABC berührt [AB] in F und [AC] in E. Mit AF = 2x − {p} cm und AE = x + {q} cm: Wie lang ist AF, in cm (Abbildung)?"],
      [["A'dan çizilen teğet parçaları eşit: 2x − {p} = x + {q}", "The tangent segments from A are equal: 2x − {p} = x + {q}", "Die Tangentenabschnitte von A sind gleich: 2x − {p} = x + {q}"], ["x = {x}; AF = {y} cm", "x = {x}; AF = {y} cm", "x = {x}; AF = {y} cm"]],
      { figure: (u, f) => { const A = [140, 26], B = [30, 190], C = [275, 190], { T, E, F } = icTeget(f, A, B, C); T.orta(A, F, "2x − " + u.p, 14, { size: 11 }).orta(E, A, "x + " + u.q, 14, { size: 11 }); return T.s; } }),
    // 5: iç teğet merkezinde açı
    K({ a: ar(30, 110, 10) }, "90 + a / 2", ["180 - a", "90 - a / 2", "2 * a", "180 - a / 2"], [],
      ["ABC üçgeninde m(BAC) = {a}° dir. I noktası üçgenin iç teğet çemberinin merkezidir (şekil). BIC açısının ölçüsü kaç derecedir?", "In triangle ABC, angle BAC measures {a}°. Point I is the centre of the incircle (figure). What is the measure of angle BIC, in degrees?", "Im Dreieck ABC misst der Winkel BAC {a}°. I ist der Mittelpunkt des Inkreises (Abbildung). Wie groß ist der Winkel BIC, in Grad?"],
      [["I açıortayların kesişimidir: m(IBC) + m(ICB) = (m(B) + m(C)) / 2 = (180° − {a}°) / 2", "I is where the bisectors meet: angle IBC + angle ICB = (B + C) / 2 = (180° − {a}°) / 2", "I ist der Schnittpunkt der Winkelhalbierenden: Winkel IBC + Winkel ICB = (B + C) / 2 = (180° − {a}°) / 2"], ["m(BIC) = 180° − {=90-a/2}° = {y}°", "angle BIC = 180° − {=90-a/2}° = {y}°", "Winkel BIC = 180° − {=90-a/2}° = {y}°"]],
      { figure: (u, f) => { const B = [30, 190], C = [270, 190], t = Math.tan(((90 - u.a / 2) * Math.PI) / 180), h = Math.min(165, 120 * t), A = [150, 190 - h], T = ucgen(f, A, B, C), I = icMerkez(A, B, C), r = 190 - I[1]; T.s.add(f.circle(I[0], I[1], r, "ln")); T.cz(B, I, "dash").cz(C, I, "dash").cz(A, I, "dash").nok(I, "I", 10, -4, { a: "start" }).yaz([12, 20], dil(f, "m(BAC) = " + u.a + "°", "angle BAC = " + u.a + "°", "Winkel BAC = " + u.a + "°"), { size: 11, a: "start", cls: "mut" }).yaz([150, I[1] + 18], "?", { size: 11 }); return T.s; } }),
  ]);

  kalip("mat-10-cevrel-merkez-kolay", "mat-geometri", 10, 1, [
    // 1: merkez açı çevre açının iki katı
    K({ a: ar(30, 80, 5) }, "2 * a", ["a", "180 - a", "90 + a / 2", "180 - 2 * a"], ["a % 10 == 0"],
      ["Dar açılı ABC üçgeninde O noktası çevrel çemberin merkezidir ve m(BAC) = {a}° dir (şekil). BOC açısının ölçüsü kaç derecedir?", "In acute triangle ABC, O is the centre of the circumcircle and angle BAC measures {a}° (figure). What is the measure of angle BOC, in degrees?", "Im spitzwinkligen Dreieck ABC ist O der Umkreismittelpunkt, und der Winkel BAC misst {a}° (Abbildung). Wie groß ist der Winkel BOC, in Grad?"],
      [["BOC merkez açısı, aynı BC yayını gören BAC çevre açısının iki katıdır.", "The central angle BOC is twice the inscribed angle BAC on the same arc BC.", "Der Mittelpunktswinkel BOC ist doppelt so groß wie der Umfangswinkel BAC über demselben Bogen BC."], ["m(BOC) = 2 · {a}° = {y}°", "angle BOC = 2 · {a}° = {y}°", "Winkel BOC = 2 · {a}° = {y}°"]],
      { figure: (u, f) => { const T = tuval(f, 300, 230), O = [150, 118], R = 92, tB = 270 - u.a, tC = 270 + u.a, B = T.nk(O, R, tB), C = T.nk(O, R, tC), A = T.nk(O, R, 110); T.s.add(f.poly([A, B, C], "liq")); T.cem(O, R).cz(A, B).cz(B, C).cz(C, A).cz(O, B, "dash").cz(O, C, "dash").nok(O, "O", 0, -8).nok(A, "A", -4, -8).nok(B, "B", -11, 12).nok(C, "C", 11, 12).yaz(T.nk(A, 30, 110 + 180 - 0), u.a + "°", { size: 10 }).yaz([O[0], O[1] + 24], "?", { size: 11 }); return T.s; } }),
    // 2: merkezi köşelere birleştiren ikizkenar üçgen
    K({ a: ar(30, 80, 10) }, "90 - a", ["a", "90 + a", "180 - 2 * a", "a / 2"], ["a != 45"],
      ["Dar açılı ABC üçgeninin çevrel çemberinin merkezi O'dur ve m(BAC) = {a}° dir (şekil). OBC açısının ölçüsü kaç derecedir?", "O is the circumcentre of acute triangle ABC, and angle BAC measures {a}° (figure). What is the measure of angle OBC, in degrees?", "O ist der Umkreismittelpunkt des spitzwinkligen Dreiecks ABC, und der Winkel BAC misst {a}° (Abbildung). Wie groß ist der Winkel OBC, in Grad?"],
      [["m(BOC) = 2 · {a}° = {=2*a}°; OB = OC olduğundan OBC ikizkenardır.", "angle BOC = 2 · {a}° = {=2*a}°; OB = OC, so OBC is isosceles.", "Winkel BOC = 2 · {a}° = {=2*a}°; wegen OB = OC ist OBC gleichschenklig."], ["m(OBC) = (180° − {=2*a}°) / 2 = {y}°", "angle OBC = (180° − {=2*a}°) / 2 = {y}°", "Winkel OBC = (180° − {=2*a}°) / 2 = {y}°"]],
      { figure: (u, f) => { const T = tuval(f, 300, 230), O = [150, 118], R = 92, B = T.nk(O, R, 270 - u.a), C = T.nk(O, R, 270 + u.a), A = T.nk(O, R, 75); T.s.add(f.poly([O, B, C], "liq2")); T.cem(O, R).cz(A, B).cz(B, C).cz(C, A).cz(O, B).cz(O, C).nok(O, "O", 0, -8).nok(A, "A", 4, -8).nok(B, "B", -11, 12).nok(C, "C", 11, 12).yaz(T.nk(A, 30, 75 + 180), u.a + "°", { size: 10 }).yaz(aciYaz(B, O, C, 30), "?", { size: 11 }); return T.s; } }),
    // 3: merkezin köşelere uzaklıkları eşit
    K({ p: ar(1, 8), q: ar(1, 8), x: "p + q" }, "x + p", ["x", "2 * x", "x + q + p + 1", "3 * x"], ["p != q"],
      ["ABC üçgeninin kenar orta dikmeleri O noktasında kesişiyor. OA = x + {p} cm ve OC = 2x − {q} cm olduğuna göre üçgenin çevrel çemberinin yarıçapı kaç cm'dir (şekil)?", "The perpendicular bisectors of triangle ABC meet at O. Given OA = x + {p} cm and OC = 2x − {q} cm, what is the radius of the circumcircle, in cm (figure)?", "Die Mittelsenkrechten des Dreiecks ABC schneiden sich in O. Mit OA = x + {p} cm und OC = 2x − {q} cm: Wie groß ist der Umkreisradius, in cm (Abbildung)?"],
      [["O kenar orta dikmelerinin kesişimidir: OA = OB = OC", "O is where the perpendicular bisectors meet: OA = OB = OC", "O ist der Schnittpunkt der Mittelsenkrechten: OA = OB = OC"], ["x + {p} = 2x − {q}, x = {x}; R = {y} cm", "x + {p} = 2x − {q}, x = {x}; R = {y} cm", "x + {p} = 2x − {q}, x = {x}; R = {y} cm"]],
      { figure: (u, f) => { const A = [120, 30], B = [40, 190], C = [265, 190], O = cevrel(A, B, C), T = ucgen(f, A, B, C), M1 = od(B, C), M2 = od(A, C); T.cz(M1, ic(M1, O, 1.25), "thin").cz(M2, ic(M2, O, 1.35), "thin").dik(M1, O, C).dik(M2, O, C).cz(O, A, "dash").cz(O, C, "dash").nok(O, "O", -12, 4).orta(O, A, "x + " + u.p, 12, { size: 11 }).orta(O, C, "2x − " + u.q, -12, { size: 11 }); return T.s; } }),
    // 4: dik üçgende çevrel merkez hipotenüsün ortasında
    K({ k: ar(1, 6) }, "8 * k", ["6 * k", "10 * k", "5 * k", "7 * k"], [],
      ["C açısı dik olan ABC üçgeninin çevrel çemberinin merkezi O'dur. OC = {=5*k} cm ve AC = {=6*k} cm olduğuna göre BC kaç cm'dir (şekil)?", "In triangle ABC with a right angle at C, O is the circumcentre. Given OC = {=5*k} cm and AC = {=6*k} cm, what is BC, in cm (figure)?", "Im bei C rechtwinkligen Dreieck ABC ist O der Umkreismittelpunkt. Mit OC = {=5*k} cm und AC = {=6*k} cm: Wie lang ist BC, in cm (Abbildung)?"],
      [["Dik üçgende çevrel merkez hipotenüsün ortasıdır: AB = 2 · {=5*k} = {=10*k} cm", "In a right triangle the circumcentre is the midpoint of the hypotenuse: AB = 2 · {=5*k} = {=10*k} cm", "Im rechtwinkligen Dreieck ist der Umkreismittelpunkt die Mitte der Hypotenuse: AB = 2 · {=5*k} = {=10*k} cm"], ["BC = √({=10*k}² − {=6*k}²) = {y} cm", "BC = √({=10*k}² − {=6*k}²) = {y} cm", "BC = √({=10*k}² − {=6*k}²) = {y} cm"]],
      { figure: (u, f) => { const T = tuval(f, 300, 230), C = [70, 196], A = [70, 76], B = [230, 196], O = od(A, B); T.cem(O, 100, "thin"); T.s.add(f.poly([A, B, C], "liq")); T.cz(A, B).cz(B, C).cz(C, A).cz(O, C, "dash").dik(C, A, B).nok(A, "A", -10, 0).nok(B, "B", 10, 12).nok(C, "C", -10, 12).nok(O, "O", 8, -6).orta(C, A, cm(6 * u.k), -16).orta(O, C, cm(5 * u.k), 12, { size: 11 }).orta(C, B, "?", 14); return T.s; } }),
    // 5: eşkenar üçgende merkezler çakışır
    K({ k: ar(2, 12) }, "2 * k", ["k", "3 * k", "3 * k / 2", "4 * k"], ["k % 2 == 0"],
      ["Eşkenar ABC üçgeninin yüksekliği {=3*k} cm'dir (şekil). Bu üçgenin çevrel çemberinin yarıçapı kaç cm'dir?", "The height of equilateral triangle ABC is {=3*k} cm (figure). What is the radius of its circumcircle, in cm?", "Die Höhe des gleichseitigen Dreiecks ABC beträgt {=3*k} cm (Abbildung). Wie groß ist der Umkreisradius, in cm?"],
      [["Eşkenar üçgende yükseklik aynı zamanda kenarortaydır; çevrel merkez ağırlık merkeziyle çakışır.", "In an equilateral triangle the height is also a median; the circumcentre coincides with the centroid.", "Im gleichseitigen Dreieck ist die Höhe zugleich Seitenhalbierende; der Umkreismittelpunkt fällt mit dem Schwerpunkt zusammen."], ["R = (2/3) · {=3*k} = {y} cm", "R = (2/3) · {=3*k} = {y} cm", "R = (2/3) · {=3*k} = {y} cm"]],
      { figure: (u, f) => { const T = tuval(f, 300, 230), O = [150, 125], R = 95, A = T.nk(O, R, 90), B = T.nk(O, R, 210), C = T.nk(O, R, 330), Hh = od(B, C); T.s.add(f.poly([A, B, C], "liq")); T.cem(O, R).cz(A, B).cz(B, C).cz(C, A).cz(A, Hh, "dash").cz(O, C, "dash").dik(Hh, A, C).nok(A, "A", 0, -8).nok(B, "B", -11, 12).nok(C, "C", 11, 12).nok(O, "O", -10, 4).yaz([A[0] - 6, 150], cm(3 * u.k), { a: "end", size: 11 }).orta(O, C, "?", -12); return T.s; } }),
  ]);


  kalip("mat-10-ucgen-merkez-zor", "mat-geometri", 10, 3, [
    // 1: ağırlık merkezinden tabana paralel
    K({ k: ar(2, 15) }, "5 * k", ["4 * k", "6 * k", "3 * k", "9 * k / 2 + 1"], [],
      ["Alanı {=9*k} cm² olan ABC üçgeninin ağırlık merkezi G'dir. G'den [BC]'ye çizilen paralel [AB]'yi K, [AC]'yi L noktasında kesiyor (şekil). KBCL dörtgeninin alanı kaç cm²'dir?", "Triangle ABC has area {=9*k} cm² and centroid G. The line through G parallel to [BC] meets [AB] at K and [AC] at L (figure). What is the area of quadrilateral KBCL, in cm²?", "Das Dreieck ABC hat die Fläche {=9*k} cm² und den Schwerpunkt G. Die Parallele zu [BC] durch G schneidet [AB] in K und [AC] in L (Abbildung). Wie groß ist die Fläche des Vierecks KBCL, in cm²?"],
      [["G, [AD] kenarortayını 2 : 1 böler; AKL ile ABC benzer, oran AG / AD = 2/3", "G divides the median [AD] 2 : 1; AKL is similar to ABC with ratio AG / AD = 2/3", "G teilt die Seitenhalbierende [AD] im Verhältnis 2 : 1; AKL ist ähnlich zu ABC mit dem Verhältnis AG / AD = 2/3"], ["A(AKL) = (2/3)² · {=9*k} = {=4*k} cm²", "area(AKL) = (2/3)² · {=9*k} = {=4*k} cm²", "Fläche(AKL) = (2/3)² · {=9*k} = {=4*k} cm²"], ["A(KBCL) = {=9*k} − {=4*k} = {y} cm²", "area(KBCL) = {=9*k} − {=4*k} = {y} cm²", "Fläche(KBCL) = {=9*k} − {=4*k} = {y} cm²"]],
      { figure: (u, f) => { const A = [120, 26], B = [30, 184], C = [275, 184], D = od(B, C), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], t = (G[1] - A[1]) / (B[1] - A[1]), K0 = ic(A, B, t), L0 = ic(A, C, t), T = ucgen(f, A, B, C, { cls: "" }); T.s.add(f.poly([K0, B, C, L0], "liq2")); T.cz(A, B).cz(B, C).cz(C, A).cz(A, D, "dash").cz(K0, L0, "plot").nok(D, "D", 0, 16).nok(G, "G", 8, -6).nok(K0, "K", -12, 0).nok(L0, "L", 12, 0).yaz([160, 166], "?", { cls: "mut" }).yaz([150, 212], dil(f, "A(ABC) = " + 9 * u.k + " cm²", "area(ABC) = " + 9 * u.k + " cm²", "Fläche(ABC) = " + 9 * u.k + " cm²"), { size: 11, cls: "mut" }); tik(T, f, B, D); tik(T, f, D, C); return T.s; } }),
    // 2: açıortay ve kenarortay ayaklarının arası
    K({ c: ar(3, 9), a: ar(8, 32, 4) }, "a / 4", ["a / 2", "3 * a / 4", "c", "a / 4 + 2"], ["a > 2 * c", "a < 4 * c"],
      ["ABC üçgeninde AB = {c} cm, AC = {=3*c} cm ve BC = {a} cm'dir. [AD] iç açıortay, [AE] kenarortaydır (D ve E, [BC] üzerinde). DE kaç cm'dir (şekil)?", "In triangle ABC, AB = {c} cm, AC = {=3*c} cm and BC = {a} cm. [AD] is the internal bisector and [AE] the median (D and E on [BC]). What is DE, in cm (figure)?", "Im Dreieck ABC gilt AB = {c} cm, AC = {=3*c} cm und BC = {a} cm. [AD] ist die innere Winkelhalbierende und [AE] die Seitenhalbierende (D und E auf [BC]). Wie lang ist DE, in cm (Abbildung)?"],
      [["Açıortay teoremi: BD / DC = AB / AC = 1/3, BD = {a} / 4 = {=a/4} cm", "Angle bisector theorem: BD / DC = AB / AC = 1/3, BD = {a} / 4 = {=a/4} cm", "Winkelhalbierendensatz: BD / DC = AB / AC = 1/3, BD = {a} / 4 = {=a/4} cm"], ["Kenarortay: BE = {a} / 2 = {=a/2} cm", "Median: BE = {a} / 2 = {=a/2} cm", "Seitenhalbierende: BE = {a} / 2 = {=a/2} cm"], ["DE = {=a/2} − {=a/4} = {y} cm", "DE = {=a/2} − {=a/4} = {y} cm", "DE = {=a/2} − {=a/4} = {y} cm"]],
      { figure: (u, f) => { const B = [30, 184], C = [275, 184], A = [80, 60], lb = Math.hypot(A[0] - B[0], A[1] - B[1]), lc = Math.hypot(A[0] - C[0], A[1] - C[1]), D = ic(B, C, lb / (lb + lc)), E = od(B, C), T = ucgen(f, A, B, C); T.cz(A, D, "dash").cz(A, E, "dash").nok(D, "D", 0, 16).nok(E, "E", 0, 16).orta(B, A, cm(u.c), 12).orta(A, C, cm(3 * u.c), -12).yaz([od(D, E)[0], 170], "?", { size: 11 }).yaz([150, 212], dil(f, "BC = " + u.a + " cm", "BC = " + u.a + " cm", "BC = " + u.a + " cm"), { size: 11, cls: "mut" }); return T.s; } }),
    // 3: dik üçgende dik köşeden ağırlık merkezine
    K({ k: ar(1, 8) }, "5 * k", ["15 * k / 2", "10 * k", "3 * k", "6 * k"], ["k % 2 == 0"],
      ["C açısı dik olan ABC üçgeninde AC = {=9*k} cm ve BC = {=12*k} cm'dir. G noktası üçgenin ağırlık merkezi olduğuna göre CG kaç cm'dir (şekil)?", "In triangle ABC with a right angle at C, AC = {=9*k} cm and BC = {=12*k} cm. G is the centroid. What is CG, in cm (figure)?", "Im bei C rechtwinkligen Dreieck ABC gilt AC = {=9*k} cm und BC = {=12*k} cm. G ist der Schwerpunkt. Wie lang ist CG, in cm (Abbildung)?"],
      [["AB = √({=9*k}² + {=12*k}²) = {=15*k} cm; M, AB'nin orta noktası", "AB = √({=9*k}² + {=12*k}²) = {=15*k} cm; M is the midpoint of AB", "AB = √({=9*k}² + {=12*k}²) = {=15*k} cm; M ist die Mitte von AB"], ["Hipotenüse ait kenarortay: CM = AB / 2 = {=15*k/2} cm", "The median to the hypotenuse: CM = AB / 2 = {=15*k/2} cm", "Die Seitenhalbierende zur Hypotenuse: CM = AB / 2 = {=15*k/2} cm"], ["CG = (2/3) · CM = {y} cm", "CG = (2/3) · CM = {y} cm", "CG = (2/3) · CM = {y} cm"]],
      { figure: (u, f) => { const C = [60, 190], B = [260, 190], A = [60, 40], M = od(A, B), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], T = ucgen(f, A, B, C); T.dik(C, A, B).cz(C, M, "dash").nok(M, "M", 8, -6).nok(G, "G", 4, 14).orta(C, A, cm(9 * u.k), -16).orta(B, C, cm(12 * u.k), -16).yaz([od(C, G)[0] - 4, od(C, G)[1] - 8], "?", { size: 11 }); return T.s; } }),
    // 4: dik üçgende çevrel ve iç teğet yarıçaplarının toplamı
    K({ i: ar(1, 6) }, "(pick(i, 6, 5, 8, 9, 20, 7) + pick(i, 8, 12, 15, 12, 21, 24)) / 2", ["pick(i, 10, 13, 17, 15, 29, 25)", "(pick(i, 6, 5, 8, 9, 20, 7) + pick(i, 8, 12, 15, 12, 21, 24) + pick(i, 10, 13, 17, 15, 29, 25)) / 2", "pick(i, 10, 13, 17, 15, 29, 25) / 2", "pick(i, 6, 5, 8, 9, 20, 7) + pick(i, 8, 12, 15, 12, 21, 24) - pick(i, 10, 13, 17, 15, 29, 25)"], [],
      ["Dik kenarları {=pick(i, 6, 5, 8, 9, 20, 7)} cm ve {=pick(i, 8, 12, 15, 12, 21, 24)} cm olan bir dik üçgenin çevrel çemberinin yarıçapı R, iç teğet çemberinin yarıçapı r'dir (şekil). R + r toplamı kaç cm'dir?", "A right triangle has legs {=pick(i, 6, 5, 8, 9, 20, 7)} cm and {=pick(i, 8, 12, 15, 12, 21, 24)} cm; R is the radius of its circumcircle and r the radius of its incircle (figure). What is R + r, in cm?", "Ein rechtwinkliges Dreieck hat die Katheten {=pick(i, 6, 5, 8, 9, 20, 7)} cm und {=pick(i, 8, 12, 15, 12, 21, 24)} cm; R ist der Umkreisradius, r der Inkreisradius (Abbildung). Wie groß ist R + r, in cm?"],
      [["Hipotenüs c = {=pick(i, 10, 13, 17, 15, 29, 25)} cm; çevrel merkez hipotenüsün ortası: R = c / 2", "Hypotenuse c = {=pick(i, 10, 13, 17, 15, 29, 25)} cm; the circumcentre is its midpoint: R = c / 2", "Hypotenuse c = {=pick(i, 10, 13, 17, 15, 29, 25)} cm; der Umkreismittelpunkt ist ihre Mitte: R = c / 2"], ["Dik köşedeki teğet parçaları r'dir: r = (a + b − c) / 2", "The tangent segments at the right angle equal r: r = (a + b − c) / 2", "Die Tangentenabschnitte am rechten Winkel sind r: r = (a + b − c) / 2"], ["R + r = (a + b) / 2 = {y:1} cm", "R + r = (a + b) / 2 = {y:1} cm", "R + r = (a + b) / 2 = {y:1} cm"]],
      { decimals: 1, figure: (u, f) => { const T = tuval(f, 300, 240), C = [74, 190], A = [74, 86], B = [226, 190], O = od(A, B), I = icMerkez(A, B, C), r = 190 - I[1], R = Math.hypot(A[0] - O[0], A[1] - O[1]); T.cem(O, R, "thin"); T.s.add(f.poly([A, B, C], "liq")); T.cz(A, B).cz(B, C).cz(C, A).cem(I, r).dik(C, A, B).cz(O, B, "dash").cz(I, [I[0], 190], "dash").nok(A, "", 0, 0).nok(O, "O", 0, -8).nok(I, "I", -8, -6).orta(O, B, "R", -10).yaz([I[0] + 8, (I[1] + 190) / 2 + 4], "r", { a: "start" }).orta(C, A, cm(pickJ(u.i, [6, 5, 8, 9, 20, 7])), -16, { size: 11 }).orta(B, C, cm(pickJ(u.i, [8, 12, 15, 12, 21, 24])), -16, { size: 11 }); return T.s; } }),
    // 5: iç teğet merkezindeki açıdan çevrel merkezdeki açıya
    K({ w: ar(100, 130, 5) }, "4 * (w - 90)", ["2 * w - 180", "360 - 2 * w", "w", "180 - w / 2"], ["w % 10 == 0"],
      ["Dar açılı ABC üçgeninde I iç teğet çemberin, O çevrel çemberin merkezidir. m(BIC) = {w}° olduğuna göre BOC açısının ölçüsü kaç derecedir (şekil)?", "In acute triangle ABC, I is the incentre and O the circumcentre. Given that angle BIC measures {w}°, what is the measure of angle BOC, in degrees (figure)?", "Im spitzwinkligen Dreieck ABC ist I der Inkreis- und O der Umkreismittelpunkt. Der Winkel BIC misst {w}°. Wie groß ist der Winkel BOC, in Grad (Abbildung)?"],
      [["m(BIC) = 90° + m(A) / 2: {w} = 90 + m(A) / 2, m(A) = {=2*w-180}°", "angle BIC = 90° + A / 2: {w} = 90 + A / 2, A = {=2*w-180}°", "Winkel BIC = 90° + A / 2: {w} = 90 + A / 2, A = {=2*w-180}°"], ["Merkez açı: m(BOC) = 2 · m(A) = {y}°", "Central angle: angle BOC = 2 · A = {y}°", "Mittelpunktswinkel: Winkel BOC = 2 · A = {y}°"]],
      { figure: (u, f) => { const T = tuval(f, 300, 230), O = [150, 118], R = 94, a = 2 * u.w - 180, B = T.nk(O, R, 270 - a), C = T.nk(O, R, 270 + a), A = T.nk(O, R, 90), I = icMerkez(A, B, C); T.s.add(f.poly([A, B, C], "liq")); T.cem(O, R).cz(A, B).cz(B, C).cz(C, A).cz(B, I, "thin").cz(C, I, "thin").cz(O, B, "dash").cz(O, C, "dash").nok(A, "A", -2, -8).nok(B, "B", -11, 12).nok(C, "C", 11, 12).nok(O, "O", 0, -8).nok(I, "I", 0, 16).yaz([12, 20], dil(f, "m(BIC) = " + u.w + "°", "angle BIC = " + u.w + "°", "Winkel BIC = " + u.w + "°"), { size: 11, a: "start", cls: "mut" }).yaz([O[0] + 14, O[1] + 4], "?", { size: 11, a: "start" }); return T.s; } }),
  ]);
})();
