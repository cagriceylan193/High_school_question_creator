// MATEMATİK · 10. sınıf (üçgende yardımcı elemanlar): kolay test kalıpları. Aynı alanı iki taban-yükseklik çiftiyle
// yazma, dik üçgende hipotenüse ait yükseklik, paralel doğru üzerindeki tepeler, eşkenar üçgende iç noktanın kenarlara
// uzaklıkları, yüksekliğin ayırdığı taban; orta taban, orta noktalar üçgeninin çevresi ve alanı, orta noktadan çizilen
// paralel; açıortay ve kenar orta dikme üzerindeki noktaların eşit uzaklığı, açıortay ile paralelin kurduğu ikizkenar
// üçgen (#306, 9-10 test payı). Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-10-ucgen-kolay.js koordinatlarla bağımsız bulur.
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
  // ucgen: dolgulu üçgen, köşe adları ağırlık merkezinden dışarı doğru yazılır
  const ucgen = (f, A, B, C, { ad = ["A", "B", "C"], W = 300, H = 220, cls = "liq" } = {}) => {
    const T = tuval(f, W, H), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    if (cls) T.s.add(f.poly([A, B, C], cls));
    T.cz(A, B).cz(B, C).cz(C, A);
    [A, B, C].forEach((P, i) => { if (!ad[i]) return; const dx = P[0] - G[0], dy = P[1] - G[1], n = Math.hypot(dx, dy); T.nok(P, ad[i], (dx / n) * 13, (dy / n) * 13 + 4); });
    return T;
  };
  // tik: [PQ] parçasının ortasına eşlik çentiği
  const tik = (T, f, P, Q, n = 1) => { const M = od(P, Q), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / L, uy = (Q[1] - P[1]) / L; for (let i = 0; i < n; i++) { const c = [M[0] + ux * (i - (n - 1) / 2) * 4, M[1] + uy * (i - (n - 1) / 2) * 4]; T.s.add(f.line(c[0] - uy * 5, c[1] + ux * 5, c[0] + uy * 5, c[1] - ux * 5, "ln")); } return T; };
  const cm = (x) => x + " cm";

  kalip("mat-10-yukseklik-kolay", "mat-geometri", 10, 1, [
    // 1: aynı alan iki taban-yükseklik çiftiyle
    K({ a: ar(6, 16), h: ar(3, 12), b: ar(5, 20) }, "a * h / b", ["h + 1", "a * h / 2", "a - h", "b - h"], ["a * h % b == 0", "b > h", "b != a", "a > h"],
      ["ABC üçgeninde [AH] ⊥ [BC] ve [BK] ⊥ [AC]'dir. BC = {a} cm, AH = {h} cm ve AC = {b} cm olduğuna göre BK kaç cm'dir (şekil)?", "In triangle ABC, [AH] ⊥ [BC] and [BK] ⊥ [AC]. Given BC = {a} cm, AH = {h} cm and AC = {b} cm, what is BK, in cm (figure)?", "Im Dreieck ABC gilt [AH] ⊥ [BC] und [BK] ⊥ [AC]. Mit BC = {a} cm, AH = {h} cm und AC = {b} cm: Wie lang ist BK, in cm (Abbildung)?"],
      [["Alan = BC · AH / 2 = {=a*h/2} cm²", "Area = BC · AH / 2 = {=a*h/2} cm²", "Fläche = BC · AH / 2 = {=a*h/2} cm²"], ["Aynı alan AC · BK / 2: {b} · BK / 2 = {=a*h/2}", "The same area is AC · BK / 2: {b} · BK / 2 = {=a*h/2}", "Dieselbe Fläche ist AC · BK / 2: {b} · BK / 2 = {=a*h/2}"], ["BK = {y} cm", "BK = {y} cm", "BK = {y} cm"]],
      { figure: (u, f) => { const A = [110, 30], B = [30, 190], C = [270, 190], Hh = ayak(A, B, C), Kk = ayak(B, A, C), T = ucgen(f, A, B, C); T.cz(A, Hh, "dash").cz(B, Kk, "dash").dik(Hh, A, C).dik(Kk, B, C).nok(Hh, "H", 0, 16).nok(Kk, "K", 10, -4).orta(B, C, cm(u.a), 16).yaz([A[0] + 12, 120], cm(u.h), { a: "start" }).orta(C, A, cm(u.b), 14).orta(B, Kk, "?", 12); return T.s; } }),
    // 2: dik üçgende hipotenüse ait yükseklik
    K({ k: ar(1, 8) }, "12 * k / 5", ["5 * k", "2 * k", "7 * k / 2", "3 * k / 2"], [],
      ["Dik kenarları {=3*k} m ve {=4*k} m olan dik üçgen biçimli bir bahçede, dik açılı köşeden karşıdaki en uzun kenara en kısa yoldan bir patika yapılacak (şekil). Patika kaç m olur?", "In a right-triangular garden with legs {=3*k} m and {=4*k} m, a path is to run by the shortest route from the right-angled corner to the longest side opposite it (figure). How long is the path, in m?", "In einem rechtwinklig-dreieckigen Garten mit den Katheten {=3*k} m und {=4*k} m soll vom rechtwinkligen Eck auf kürzestem Weg ein Pfad zur gegenüberliegenden längsten Seite führen (Abbildung). Wie lang ist der Pfad, in m?"],
      [["Hipotenüs: √({=3*k}² + {=4*k}²) = {=5*k} m", "Hypotenuse: √({=3*k}² + {=4*k}²) = {=5*k} m", "Hypotenuse: √({=3*k}² + {=4*k}²) = {=5*k} m"], ["En kısa yol hipotenüse dik olan yüksekliktir; alan iki biçimde: {=3*k} · {=4*k} / 2 = {=5*k} · h / 2", "The shortest route is the height to the hypotenuse; the area two ways: {=3*k} · {=4*k} / 2 = {=5*k} · h / 2", "Der kürzeste Weg ist die Höhe auf die Hypotenuse; die Fläche auf zwei Arten: {=3*k} · {=4*k} / 2 = {=5*k} · h / 2"], ["h = {y:1} m", "h = {y:1} m", "h = {y:1} m"]],
      { decimals: 1, figure: (u, f) => { const C = [60, 190], B = [236, 190], A = [60, 58], Hh = ayak(C, A, B), T = ucgen(f, A, B, C, { ad: ["", "", ""] }); T.dik(C, A, B).cz(C, Hh, "dash").dik(Hh, C, B).orta(C, A, u.k * 3 + " m", -16).orta(B, C, u.k * 4 + " m", -16).yaz([od(C, Hh)[0] + 14, od(C, Hh)[1] + 14], "?"); return T.s; } }),
    // 3: paralel doğru üzerindeki tepe, aynı taban
    K({ a: ar(4, 16, 2), h: ar(3, 12) }, "a * h / 2", ["a * h", "a + h", "a * h / 4 + 1", "2 * (a + h)"], [],
      ["Şekilde d ∥ BC'dir; A ve D noktaları d doğrusu üzerindedir. BC = {a} cm ve d ile BC arasındaki uzaklık {h} cm olduğuna göre DBC üçgeninin alanı kaç cm²'dir?", "In the figure d ∥ BC, and the points A and D lie on line d. Given BC = {a} cm and the distance between d and BC is {h} cm, what is the area of triangle DBC, in cm²?", "In der Abbildung ist d ∥ BC; A und D liegen auf der Geraden d. Mit BC = {a} cm und einem Abstand von {h} cm zwischen d und BC: Wie groß ist die Fläche des Dreiecks DBC, in cm²?"],
      [["d üzerindeki her noktanın BC'ye uzaklığı {h} cm'dir; DBC'nin yüksekliği {h} cm", "Every point of d is {h} cm from BC; the height of DBC is {h} cm", "Jeder Punkt von d ist {h} cm von BC entfernt; die Höhe von DBC ist {h} cm"], ["Alan = {a} · {h} / 2 = {y} cm²", "Area = {a} · {h} / 2 = {y} cm²", "Fläche = {a} · {h} / 2 = {y} cm²"]],
      { figure: (u, f) => { const B = [70, 180], C = [210, 180], A = [110, 60], D = [250, 60], T = ucgen(f, A, B, C, { ad: ["A", "B", "C"], W: 310 }); T.s.add(f.poly([D, B, C], "liq2")); T.cz(D, B).cz(D, C).cz([20, 60], [295, 60], "dash").nok(D, "D", 0, -9).yaz([290, 52], "d", { cls: "mut" }).cz([55, 60], [55, 180], "thin").yaz([50, 124], cm(u.h), { a: "end" }).orta(B, C, cm(u.a), 16); return T.s; } }),
    // 4: eşkenar üçgende iç noktanın kenarlara uzaklıkları
    K({ d1: ar(1, 9), d2: ar(1, 9), d3: ar(1, 9) }, "d1 + d2 + d3", ["d1 + d2", "2 * (d1 + d2 + d3)", "d1 * d2 + d3", "d2 + d3 + 1"], ["d1 != d2", "d2 != d3", "d1 != d3"],
      ["Eşkenar ABC üçgeninin iç bölgesindeki bir P noktasının [BC], [CA] ve [AB] kenarlarına uzaklıkları sırasıyla {d1} cm, {d2} cm ve {d3} cm'dir (şekil). Üçgenin yüksekliği kaç cm'dir?", "A point P inside equilateral triangle ABC is {d1} cm, {d2} cm and {d3} cm from the sides [BC], [CA] and [AB] respectively (figure). What is the height of the triangle, in cm?", "Ein Punkt P im Inneren des gleichseitigen Dreiecks ABC hat von den Seiten [BC], [CA] und [AB] die Abstände {d1} cm, {d2} cm und {d3} cm (Abbildung). Wie groß ist die Höhe des Dreiecks, in cm?"],
      [["P köşelere birleştirilince üçgen, tabanları a olan üç üçgene ayrılır.", "Joining P to the vertices splits the triangle into three triangles with base a.", "Verbindet man P mit den Ecken, entstehen drei Dreiecke mit der Grundseite a."], ["a · h / 2 = a · {d1} / 2 + a · {d2} / 2 + a · {d3} / 2", "a · h / 2 = a · {d1} / 2 + a · {d2} / 2 + a · {d3} / 2", "a · h / 2 = a · {d1} / 2 + a · {d2} / 2 + a · {d3} / 2"], ["h = {y} cm", "h = {y} cm", "h = {y} cm"]],
      { figure: (u, f) => { const B = [50, 196], C = [250, 196], A = [150, 23], P = [136, 136], T = ucgen(f, A, B, C), F1 = ayak(P, B, C), F2 = ayak(P, C, A), F3 = ayak(P, A, B); [B, C, A].forEach((q, i) => T.cz(P, q, "thin")); T.cz(P, F1, "dash").cz(P, F2, "dash").cz(P, F3, "dash").dik(F1, P, C).dik(F2, P, A).dik(F3, P, B).nok(P, "P", -10, 2).yaz([P[0] + 11, (P[1] + F1[1]) / 2 + 4], cm(u.d1), { a: "start", size: 11 }).yaz([od(P, F2)[0] + 4, od(P, F2)[1] - 8], cm(u.d2), { size: 11 }).yaz([od(P, F3)[0] - 10, od(P, F3)[1] - 8], cm(u.d3), { size: 11 }); return T.s; } }),
    // 5: çatı ön yüzü, yüksekliğin ayırdığı parçalar
    K({ p: ar(2, 12), q: ar(2, 12), h: ar(3, 12) }, "(p + q) * h / 2", ["(p + q) * h", "p * q", "p * h / 2 + q", "2 * (p + q + h)"], ["(p + q) * h % 2 == 0", "p != q"],
      ["Bir çatının ön yüzü ABC üçgeni biçimindedir. Tepe A'dan tabana indirilen dikme tabanı BH = {p} m ve HC = {q} m olan iki parçaya ayırıyor ve AH = {h} m'dir (şekil). Ön yüzün alanı kaç m²'dir?", "The front face of a roof is triangle ABC. The perpendicular from the top A to the base divides it into BH = {p} m and HC = {q} m, and AH = {h} m (figure). What is the area of the front face, in m²?", "Die Vorderseite eines Daches ist das Dreieck ABC. Das Lot von der Spitze A auf die Grundseite teilt sie in BH = {p} m und HC = {q} m, und AH = {h} m (Abbildung). Wie groß ist die Fläche der Vorderseite, in m²?"],
      [["Taban BC = {p} + {q} = {=p+q} m, yükseklik {h} m", "Base BC = {p} + {q} = {=p+q} m, height {h} m", "Grundseite BC = {p} + {q} = {=p+q} m, Höhe {h} m"], ["Alan = {=p+q} · {h} / 2 = {y} m²", "Area = {=p+q} · {h} / 2 = {y} m²", "Fläche = {=p+q} · {h} / 2 = {y} m²"]],
      { figure: (u, f) => { const B = [30, 180], C = [270, 180], Hh = [30 + (240 * u.p) / (u.p + u.q), 180], A = [Hh[0], 50], T = ucgen(f, A, B, C); T.cz(A, Hh, "dash").dik(Hh, A, C).nok(Hh, "H", 0, 17).orta(B, Hh, u.p + " m", -12).orta(Hh, C, u.q + " m", -12).yaz([A[0] + 8, 122], u.h + " m", { a: "start" }); return T.s; } }),
  ]);

  kalip("mat-10-orta-taban-kolay", "mat-geometri", 10, 1, [
    // 1: orta taban tabanın yarısı
    K({ m: ar(2, 16, 2) }, "m", ["2 * m", "m + 2", "3 * m / 2", "4 * m"], [],
      ["ABC üçgeninde D, [AB] kenarının; E, [AC] kenarının orta noktasıdır. BC = {=2*m} cm olduğuna göre DE kaç cm'dir (şekil)?", "In triangle ABC, D is the midpoint of side [AB] and E is the midpoint of side [AC]. Given BC = {=2*m} cm, what is DE, in cm (figure)?", "Im Dreieck ABC ist D der Mittelpunkt von [AB] und E der Mittelpunkt von [AC]. Mit BC = {=2*m} cm: Wie lang ist DE, in cm (Abbildung)?"],
      [["İki kenarın orta noktalarını birleştiren [DE] orta tabandır: DE ∥ BC ve DE = BC / 2", "[DE], joining the midpoints of two sides, is a midsegment: DE ∥ BC and DE = BC / 2", "[DE] verbindet zwei Seitenmitten (Mittelparallele): DE ∥ BC und DE = BC / 2"], ["DE = {=2*m} / 2 = {y} cm", "DE = {=2*m} / 2 = {y} cm", "DE = {=2*m} / 2 = {y} cm"]],
      { figure: (u, f) => { const A = [140, 30], B = [30, 190], C = [270, 190], D = od(A, B), E = od(A, C), T = ucgen(f, A, B, C); T.cz(D, E, "plot"); tik(T, f, A, D).s; tik(T, f, D, B); tik(T, f, A, E, 2); tik(T, f, E, C, 2); T.nok(D, "D", -12, 2).nok(E, "E", 12, 2).orta(D, E, "?", -10).orta(B, C, cm(2 * u.m), 16); return T.s; } }),
    // 2: orta noktalar üçgeninin çevresi
    K({ a: ar(4, 20), b: ar(4, 20), c: ar(4, 20) }, "(a + b + c) / 2", ["a + b + c", "(a + b + c) / 2 + 2", "a + b", "2 * (a + b + c)"], ["(a + b + c) % 2 == 0", "a < b + c", "b < a + c", "c < a + b", "a != b", "b != c"],
      ["Kenar uzunlukları BC = {a} cm, CA = {b} cm ve AB = {c} cm olan ABC üçgeninde D, E ve F kenarların orta noktalarıdır (şekil). DEF üçgeninin çevresi kaç cm'dir?", "In triangle ABC with BC = {a} cm, CA = {b} cm and AB = {c} cm, D, E and F are the midpoints of the sides (figure). What is the perimeter of triangle DEF, in cm?", "Im Dreieck ABC mit BC = {a} cm, CA = {b} cm und AB = {c} cm sind D, E und F die Seitenmitten (Abbildung). Wie groß ist der Umfang des Dreiecks DEF, in cm?"],
      [["DEF'nin her kenarı karşısındaki ABC kenarının yarısıdır.", "Each side of DEF is half of the opposite side of ABC.", "Jede Seite von DEF ist halb so lang wie die gegenüberliegende Seite von ABC."], ["Çevre = ({a} + {b} + {c}) / 2 = {y} cm", "Perimeter = ({a} + {b} + {c}) / 2 = {y} cm", "Umfang = ({a} + {b} + {c}) / 2 = {y} cm"]],
      { figure: (u, f) => { const A = [120, 28], B = [30, 190], C = [270, 190], D = od(B, C), E = od(C, A), F = od(A, B), T = ucgen(f, A, B, C); T.s.add(f.poly([D, E, F], "liq2")); T.cz(D, E, "plot").cz(E, F, "plot").cz(F, D, "plot").nok(D, "D", 0, 17).nok(E, "E", 12, -2).nok(F, "F", -12, -2).yaz([ic(B, C, 0.8)[0], 207], cm(u.a)).yaz([ic(C, A, 0.25)[0] + 22, ic(C, A, 0.25)[1]], cm(u.b), { a: "start" }).yaz([ic(A, B, 0.3)[0] - 14, ic(A, B, 0.3)[1]], cm(u.c), { a: "end" }); return T.s; } }),
    // 3: orta tabanın kestiği küçük üçgenden büyük üçgene
    K({ S: ar(2, 20) }, "4 * S", ["2 * S", "3 * S", "8 * S", "S + 4"], [],
      ["ABC üçgeninde D ve E, sırasıyla [AB] ve [AC] kenarlarının orta noktalarıdır. ADE üçgeninin alanı {S} cm² olduğuna göre ABC üçgeninin alanı kaç cm²'dir (şekil)?", "In triangle ABC, D and E are the midpoints of [AB] and [AC]. The area of triangle ADE is {S} cm². What is the area of triangle ABC, in cm² (figure)?", "Im Dreieck ABC sind D und E die Mittelpunkte von [AB] und [AC]. Das Dreieck ADE hat die Fläche {S} cm². Wie groß ist die Fläche des Dreiecks ABC, in cm² (Abbildung)?"],
      [["ADE ile ABC benzerdir; benzerlik oranı 1/2", "ADE and ABC are similar with ratio 1/2", "ADE und ABC sind ähnlich mit dem Verhältnis 1/2"], ["Alanlar oranı (1/2)² = 1/4; A(ABC) = 4 · {S} = {y} cm²", "The ratio of areas is (1/2)² = 1/4; area(ABC) = 4 · {S} = {y} cm²", "Das Flächenverhältnis ist (1/2)² = 1/4; Fläche(ABC) = 4 · {S} = {y} cm²"]],
      { figure: (u, f) => { const A = [150, 28], B = [30, 190], C = [270, 190], D = od(A, B), E = od(A, C), T = ucgen(f, A, B, C); T.s.add(f.poly([A, D, E], "liq2")); T.cz(D, E); tik(T, f, A, D); tik(T, f, D, B); tik(T, f, A, E, 2); tik(T, f, E, C, 2); T.nok(D, "D", -12, 2).nok(E, "E", 12, 2).yaz([150, 92], u.S + " cm²", { size: 11 }).yaz([150, 160], "?", { cls: "mut" }); return T.s; } }),
    // 4: orta tabanın ayırdığı yamuk
    K({ k: ar(2, 20) }, "3 * k", ["2 * k", "k", "4 * k", "3 * k + 2"], [],
      ["Alanı {=4*k} cm² olan ABC üçgeninde D ve E, [AB] ve [AC] kenarlarının orta noktalarıdır. DBCE dörtgeninin alanı kaç cm²'dir (şekil)?", "In triangle ABC with area {=4*k} cm², D and E are the midpoints of [AB] and [AC]. What is the area of quadrilateral DBCE, in cm² (figure)?", "Im Dreieck ABC mit der Fläche {=4*k} cm² sind D und E die Mittelpunkte von [AB] und [AC]. Wie groß ist die Fläche des Vierecks DBCE, in cm² (Abbildung)?"],
      [["A(ADE) = A(ABC) / 4 = {k} cm²", "area(ADE) = area(ABC) / 4 = {k} cm²", "Fläche(ADE) = Fläche(ABC) / 4 = {k} cm²"], ["A(DBCE) = {=4*k} − {k} = {y} cm²", "area(DBCE) = {=4*k} − {k} = {y} cm²", "Fläche(DBCE) = {=4*k} − {k} = {y} cm²"]],
      { figure: (u, f) => { const A = [120, 28], B = [30, 184], C = [270, 184], D = od(A, B), E = od(A, C), T = ucgen(f, A, B, C, { cls: "" }); T.s.add(f.poly([D, B, C, E], "liq2")); T.cz(A, B).cz(B, C).cz(C, A).cz(D, E); tik(T, f, A, D); tik(T, f, D, B); tik(T, f, A, E, 2); tik(T, f, E, C, 2); T.nok(D, "D", -12, 2).nok(E, "E", 12, 2).yaz([160, 152], "?", { cls: "mut" }).yaz([150, 212], dil(f, "A(ABC) = " + 4 * u.k + " cm²", "area(ABC) = " + 4 * u.k + " cm²", "Fläche(ABC) = " + 4 * u.k + " cm²"), { size: 11, cls: "mut" }); return T.s; } }),
    // 5: orta noktadan çizilen paralel
    K({ m: ar(2, 15) }, "2 * m", ["m", "3 * m", "m + 2", "4 * m"], [],
      ["ABC üçgeninde D, [AB] kenarının orta noktasıdır. D'den [BC]'ye çizilen paralel [AC] kenarını E noktasında kesiyor. AE = {m} cm olduğuna göre AC kaç cm'dir (şekil)?", "In triangle ABC, D is the midpoint of side [AB]. The line through D parallel to [BC] meets side [AC] at E. Given AE = {m} cm, what is AC, in cm (figure)?", "Im Dreieck ABC ist D der Mittelpunkt von [AB]. Die Parallele zu [BC] durch D schneidet [AC] in E. Mit AE = {m} cm: Wie lang ist AC, in cm (Abbildung)?"],
      [["Bir kenarın orta noktasından diğer kenara paralel çizilen doğru üçüncü kenarı da ortalar: EC = AE", "The line through the midpoint of one side parallel to another side bisects the third side: EC = AE", "Die Parallele durch die Mitte einer Seite halbiert auch die dritte Seite: EC = AE"], ["AC = 2 · {m} = {y} cm", "AC = 2 · {m} = {y} cm", "AC = 2 · {m} = {y} cm"]],
      { figure: (u, f) => { const A = [190, 28], B = [30, 190], C = [260, 190], D = od(A, B), E = od(A, C), T = ucgen(f, A, B, C); T.cz(D, E, "plot"); tik(T, f, A, D); tik(T, f, D, B); T.nok(D, "D", -12, 2).nok(E, "E", 12, 2).orta(A, E, cm(u.m), -18).orta(E, C, "?", -14); return T.s; } }),
  ]);

  // açı kolları: tepe V, kollar doğrultuları a1 ve a2 derece
  const kollar = (f, V, a1, a2, L, W = 300, H = 220) => { const T = tuval(f, W, H); T.s.add(f.poly([V, T.nk(V, L, a1), T.nk(V, L, a2)], "liq")); T.cz(V, T.nk(V, L, a1)).cz(V, T.nk(V, L, a2)); return T; };

  kalip("mat-10-esit-uzaklik-kolay", "mat-geometri", 10, 1, [
    // 1: 60°'lik açının açıortayında nokta
    K({ d: ar(2, 15) }, "2 * d", ["d", "3 * d", "d + 2", "4 * d"], [],
      ["Ölçüsü 60° olan BAC açısının açıortayı üzerindeki bir P noktasının [AB] kenarına uzaklığı {d} cm'dir (şekil). AP kaç cm'dir?", "A point P on the bisector of angle BAC, which measures 60°, is {d} cm from side [AB] (figure). What is AP, in cm?", "Ein Punkt P auf der Winkelhalbierenden des 60°-Winkels BAC hat von [AB] den Abstand {d} cm (Abbildung). Wie lang ist AP, in cm?"],
      [["Açıortay açıyı iki 30°'lik açıya böler; PH ⊥ AB ile APH, 30°-60°-90° üçgenidir.", "The bisector splits the angle into two 30° angles; with PH ⊥ AB, APH is a 30°-60°-90° triangle.", "Die Winkelhalbierende teilt den Winkel in zwei 30°-Winkel; mit PH ⊥ AB ist APH ein 30°-60°-90°-Dreieck."], ["30°'nin karşısındaki kenar hipotenüsün yarısıdır: AP = 2 · {d} = {y} cm", "The side opposite 30° is half the hypotenuse: AP = 2 · {d} = {y} cm", "Die Seite gegenüber 30° ist die halbe Hypotenuse: AP = 2 · {d} = {y} cm"]],
      { figure: (u, f) => { const A = [40, 200], T = kollar(f, A, 0, 60, 210, 300, 230), P = T.nk(A, 180, 30), Hh = [P[0], A[1]]; T.cz(A, T.nk(A, 205, 30), "dash").cz(P, Hh, "dash").dik(Hh, P, A).nok(A, "A", -10, 4).nok(T.nk(A, 210, 0), "B", 0, 16).nok(T.nk(A, 210, 60), "C", 12, 4).nok(P, "P", 0, -9).nok(Hh, "H", 0, 16).yaz([P[0] + 10, (P[1] + Hh[1]) / 2 + 4], cm(u.d), { a: "start" }).orta(A, P, "?", -12).yaz(T.nk(A, 52, 14), "30°", { size: 10 }).yaz(T.nk(A, 52, 46), "30°", { size: 10 }); return T.s; } }),
    // 2: kenar orta dikme üzerindeki nokta uçlara eşit uzaklıkta
    K({ p: ar(1, 8), q: ar(1, 8) }, "2 * p + q", ["p + q", "2 * p + 2 * q", "3 * p + 2 * q", "p + 2 * q"], [],
      ["d doğrusu [AB] doğru parçasının orta dikmesidir ve P noktası d üzerindedir. PA = x + {p} cm ve PB = 2x − {q} cm olduğuna göre PA kaç cm'dir (şekil)?", "Line d is the perpendicular bisector of segment [AB], and point P lies on d. Given PA = x + {p} cm and PB = 2x − {q} cm, what is PA, in cm (figure)?", "Die Gerade d ist die Mittelsenkrechte der Strecke [AB], und P liegt auf d. Mit PA = x + {p} cm und PB = 2x − {q} cm: Wie lang ist PA, in cm (Abbildung)?"],
      [["Orta dikme üzerindeki her nokta uçlara eşit uzaklıktadır: x + {p} = 2x − {q}", "Every point on the perpendicular bisector is equidistant from the endpoints: x + {p} = 2x − {q}", "Jeder Punkt der Mittelsenkrechten ist von den Endpunkten gleich weit entfernt: x + {p} = 2x − {q}"], ["x = {=p+q}; PA = {=p+q} + {p} = {y} cm", "x = {=p+q}; PA = {=p+q} + {p} = {y} cm", "x = {=p+q}; PA = {=p+q} + {p} = {y} cm"]],
      { figure: (u, f) => { const T = tuval(f, 300, 220), A = [50, 180], B = [250, 180], M = [150, 180], P = [150, 50]; T.s.add(f.poly([A, B, P], "liq")); T.cz(A, B).cz(P, A).cz(P, B).cz([150, 20], [150, 205], "dash").dik(M, P, B).nok(A, "A", -10, 4).nok(B, "B", 10, 4).nok(P, "P", 10, -4).nok(M, "", 0, 0).yaz([157, 30], "d", { a: "start", cls: "mut" }).orta(P, A, "x + " + u.p, -14).orta(B, P, "2x − " + u.q, -14); tik(T, f, A, M); tik(T, f, M, B); return T.s; } }),
    // 3: açıortay üzerindeki nokta kollara eşit uzaklıkta
    K({ p: ar(1, 9), q: ar(1, 9) }, "(p + q) / 2 + q", ["(p + q) / 2", "p + q", "2 * q + p", "q + 1"], ["(p + q) % 2 == 0", "p != q"],
      ["P noktası BAC açısının açıortayı üzerindedir. P'den kollara indirilen dikmelerin ayakları H ve K'dir; PH = 3x − {p} cm ve PK = x + {q} cm'dir (şekil). PK kaç cm'dir?", "Point P lies on the bisector of angle BAC. The feet of the perpendiculars from P to the arms are H and K; PH = 3x − {p} cm and PK = x + {q} cm (figure). What is PK, in cm?", "P liegt auf der Winkelhalbierenden des Winkels BAC. Die Lotfußpunkte von P auf die Schenkel sind H und K; PH = 3x − {p} cm und PK = x + {q} cm (Abbildung). Wie lang ist PK, in cm?"],
      [["Açıortay üzerindeki nokta açının kollarına eşit uzaklıktadır: 3x − {p} = x + {q}", "A point on the bisector is equidistant from the arms: 3x − {p} = x + {q}", "Ein Punkt der Winkelhalbierenden ist von den Schenkeln gleich weit entfernt: 3x − {p} = x + {q}"], ["2x = {=p+q}, x = {=(p+q)/2}; PK = {=(p+q)/2} + {q} = {y} cm", "2x = {=p+q}, x = {=(p+q)/2}; PK = {=(p+q)/2} + {q} = {y} cm", "2x = {=p+q}, x = {=(p+q)/2}; PK = {=(p+q)/2} + {q} = {y} cm"]],
      { figure: (u, f) => { const A = [40, 205], T = kollar(f, A, 0, 50, 230, 300, 230), P = T.nk(A, 165, 25), Hh = ayak(P, A, T.nk(A, 230, 0)), Kk = ayak(P, A, T.nk(A, 230, 50)); T.cz(A, T.nk(A, 235, 25), "dash").cz(P, Hh, "dash").cz(P, Kk, "dash").dik(Hh, P, A).dik(Kk, P, A).nok(A, "A", -10, 4).nok(T.nk(A, 230, 0), "B", 0, 16).nok(T.nk(A, 230, 50), "C", 12, 4).nok(P, "P", 12, 4).nok(Hh, "H", 0, 16).nok(Kk, "K", -10, -4).yaz([P[0] + 8, (P[1] + Hh[1]) / 2 + 4], "3x − " + u.p, { a: "start", size: 11 }).yaz([od(P, Kk)[0] + 8, od(P, Kk)[1] - 8], "x + " + u.q, { a: "start", size: 11 }); return T.s; } }),
    // 4: orta dikme üzerindeki tepe, ikizkenar üçgen
    K({ a: ar(30, 80, 10) }, "180 - 2 * a", ["180 - a", "2 * a", "90 - a / 2", "90 + a"], [],
      ["P noktası [AB]'nin orta dikmesi üzerindedir ve m(PAB) = {a}° dir (şekil). APB açısının ölçüsü kaç derecedir?", "Point P lies on the perpendicular bisector of [AB], and angle PAB measures {a}° (figure). What is the measure of angle APB, in degrees?", "P liegt auf der Mittelsenkrechten von [AB], und der Winkel PAB misst {a}° (Abbildung). Wie groß ist der Winkel APB, in Grad?"],
      [["PA = PB olduğundan PAB ikizkenardır: m(PBA) = {a}°", "PA = PB, so PAB is isosceles: angle PBA = {a}°", "Wegen PA = PB ist PAB gleichschenklig: Winkel PBA = {a}°"], ["m(APB) = 180° − 2 · {a}° = {y}°", "angle APB = 180° − 2 · {a}° = {y}°", "Winkel APB = 180° − 2 · {a}° = {y}°"]],
      { figure: (u, f) => { const T = tuval(f, 300, 220), A = [60, 180], B = [240, 180], M = [150, 180], t = Math.tan((u.a * Math.PI) / 180), P = [150, 180 - Math.min(150, 90 * t)]; T.s.add(f.poly([A, B, P], "liq")); T.cz(A, B).cz(P, A).cz(P, B).cz([150, 14], [150, 205], "dash").dik(M, P, B).nok(A, "A", -10, 4).nok(B, "B", 10, 4).nok(P, "P", 0, -9).yaz(T.nk(A, 38, u.a / 2), u.a + "°", { size: 10 }).yaz([150, P[1] + 26], "?", { size: 11 }); tik(T, f, A, M); tik(T, f, M, B); return T.s; } }),
    // 5: açıortay ve paralel ikizkenar üçgen kurar
    K({ m: ar(3, 12), t: ar(3, 14) }, "2 * m + t", ["m + t", "2 * m", "3 * m + t", "2 * t + m"], ["t < 2 * m"],
      ["ABC üçgeninde [AD], A açısının açıortayıdır (D ∈ [BC]). D'den [AB]'ye çizilen paralel [AC]'yi E noktasında kesiyor. AE = {m} cm ve AD = {t} cm olduğuna göre ADE üçgeninin çevresi kaç cm'dir (şekil)?", "In triangle ABC, [AD] is the bisector of angle A (D ∈ [BC]). The line through D parallel to [AB] meets [AC] at E. Given AE = {m} cm and AD = {t} cm, what is the perimeter of triangle ADE, in cm (figure)?", "Im Dreieck ABC ist [AD] die Winkelhalbierende von A (D ∈ [BC]). Die Parallele zu [AB] durch D schneidet [AC] in E. Mit AE = {m} cm und AD = {t} cm: Wie groß ist der Umfang des Dreiecks ADE, in cm (Abbildung)?"],
      [["DE ∥ AB olduğundan m(EDA) = m(DAB) = m(DAE); ADE ikizkenardır: DE = AE = {m} cm", "Since DE ∥ AB, angle EDA = angle DAB = angle DAE; ADE is isosceles: DE = AE = {m} cm", "Wegen DE ∥ AB gilt Winkel EDA = Winkel DAB = Winkel DAE; ADE ist gleichschenklig: DE = AE = {m} cm"], ["Çevre = {m} + {m} + {t} = {y} cm", "Perimeter = {m} + {m} + {t} = {y} cm", "Umfang = {m} + {m} + {t} = {y} cm"]],
      { figure: (u, f) => { const A = [120, 28], B = [30, 190], C = [275, 190], lb = Math.hypot(B[0] - A[0], B[1] - A[1]), lc = Math.hypot(C[0] - A[0], C[1] - A[1]), D = ic(B, C, lb / (lb + lc)), T = ucgen(f, A, B, C), dx = B[0] - A[0], dy = B[1] - A[1], cx = C[0] - A[0], cy = C[1] - A[1], det = cx * -dy - cy * -dx, sE = ((D[0] - A[0]) * -dy - (D[1] - A[1]) * -dx) / det, E = [A[0] + sE * cx, A[1] + sE * cy], yon = (P) => (Math.atan2(A[1] - P[1], P[0] - A[0]) * 180) / Math.PI, aB = yon(B), aD = yon(D), aC = yon(C); T.s.add(f.poly([A, D, E], "liq2")); T.cz(A, D, "dash").cz(D, E, "plot").nok(D, "D", 0, 17).nok(E, "E", 12, 0).orta(A, E, cm(u.m), -16).orta(A, D, cm(u.t), -14).yaz(T.nk(A, 34, (aB + aD) / 2), "•", { size: 10 }).yaz(T.nk(A, 34, (aD + aC) / 2), "•", { size: 10 }); return T.s; } }),
  ]);
})();
