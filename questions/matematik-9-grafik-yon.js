// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Doğrusal denklem sistemleri, Geometrik şekiller; MAT.10 Veri): denklem
// sistemlerinin grafikle çözümü, yön açıları (pusula) ve kutu grafiği (şekilli) (#251). Kalıplar TYT'de (grade 9) çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te (denklem ve yön 9, kutu grafiği 10). Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-grafik-yon.js doğruları adım adım tarayarak kesişimi bularak, yönleri birim vektörlere
// çevirip aralarındaki açıyı ölçerek ve kutu grafiğinin beş sayısını veri sayısıyla eşleyerek yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları ----------
  // doğru y = m x + b'yi pencereye kırp
  const kirp = (m, b, w) => {
    const P = [];
    for (const x of [w[0], w[1]]) { const y = m * x + b; if (y >= w[2] && y <= w[3]) P.push([x, y]); }
    if (m !== 0) for (const y of [w[2], w[3]]) { const x = (y - b) / m; if (x > w[0] && x < w[1]) P.push([x, y]); }
    P.sort((a, c) => a[0] - c[0]);
    return [P[0], P[P.length - 1]];
  };
  const W = [-2, 9, -2, 10];
  const ikiDogru = (f, v, o = {}) => {
    const [a1, a2] = kirp(v.m1, v.b1, W), [c1, c2] = kirp(v.m2, v.b2, W);
    const N = { _a1: a1, _a2: a2, _c1: c1, _c2: c2, _K: [v.x0, v.y0] };
    const ken = [["_a1", "_a2"], ["_c1", "_c2"]];
    const yazi = [{ p: [a2[0] - 0.6, a2[1] - 0.4], et: "d₁" }, { p: c2[1] > -1.5 ? [c2[0] - 0.4, c2[1] + 0.9] : [c2[0] + 0.5, c2[1] + 0.3], et: "d₂" }];
    if (o.ucgen) { N._T1 = [v.x0 - v.y0, 0]; N._T2 = [v.x0 + v.y0, 0]; }
    if (o.soru) yazi.push({ p: [v.x0 + (o.soru === "?" ? 0.7 : 1.8), v.y0 + 0.1], et: o.soru });
    if (o.kesik) { N._Kx = [v.x0, 0]; N._Ky = [0, v.y0]; ken.push({ s: ["_K", "_Kx"], kesik: true }, { s: ["_K", "_Ky"], kesik: true }); yazi.push({ p: [v.x0, -0.6], et: f.n(v.x0) }); }
    return f.geoSahne({ noktalar: N, kenarlar: ken, dolgu: o.ucgen ? [{ p: ["_T1", "_T2", "_K"], cls: "liq" }] : undefined, isaret: ["_K"], yazi, eksen: { xmin: W[0], xmax: W[1], ymin: W[2], ymax: W[3] }, w: 300, h: 260 });
  };
  // tarife grafiği (şematik): A dik, B yatık; kesişim x = ?
  const tarife = (f, v) => f.geoSahne({
    noktalar: { _A0: [0, 1.2], _A1: [6, 8.4], _B0: [0, 3.6], _B1: [6, 7.2], _K: [4, 6], _Kx: [4, 0] },
    kenarlar: [["_A0", "_A1"], ["_B0", "_B1"], { s: ["_K", "_Kx"], kesik: true }], isaret: ["_K"],
    yazi: [{ p: [-0.55, 1.2], et: f.n(v.f1) }, { p: [-0.55, 3.6], et: f.n(v.f2) }, { p: [4, -0.55], et: "?" }, { p: [6.35, 8.4], et: "A" }, { p: [6.35, 7.2], et: "B" }, { p: [7.0, -0.55], et: "km" }, { p: [0.7, 9.4], et: "TL" }],
    eksen: { xmin: -0.3, xmax: 7.4, ymin: -0.3, ymax: 9.6 }, w: 300, h: 250,
  });
  const paralel = (f, v) => f.geoSahne({
    noktalar: { _a1: [-1, -1], _a2: [6, 6.5], _c1: [1.5, -1.5], _c2: [8, 5.5] },
    kenarlar: [["_a1", "_a2"], ["_c1", "_c2"]],
    yazi: [{ p: [5.2, 7.0], et: "d₁" }, { p: [8.0, 4.6], et: "d₂" }],
    eksen: { xmin: -2, xmax: 9, ymin: -2, ymax: 8 }, w: 300, h: 240,
  });

  // pusula: yönler (kuzeyden saat yönünde derece), adlar; o.yay: [i, j] arasına "?" ; o.geri: ilk yönün tersini kesikli
  const pusula = (f, yonler, adlar, o = {}) => {
    const s = f.svg(260, 240), cx = 130, cy = 122, R = 86, P = (a, L) => [cx + L * Math.sin((a * Math.PI) / 180), cy - L * Math.cos((a * Math.PI) / 180)];
    s.add(f.circle(cx, cy, R, "thin"));
    [[0, "K"], [90, "D"], [180, "G"], [270, "B"]].forEach(([a, h]) => { const q = P(a, R + 12), e = P(a, R); s.add(f.line(cx, cy, e[0], e[1], "thin"), f.text(q[0], q[1] + 4, t3(f, h, { K: "N", D: "E", G: "S", B: "W" }[h], { K: "N", D: "O", G: "S", B: "W" }[h]), { size: 12, cls: "b" })); });
    yonler.forEach((a, i) => { const e = P(a, R * 0.92), q = P(a, R * 0.62); s.add(f.arrow(cx, cy, e[0], e[1])); if (adlar[i]) s.add(f.text(q[0] + 10, q[1] - 4, adlar[i], { size: 11, halo: true })); });
    if (o.geri) { const e = P(yonler[0] + 180, R * 0.92); s.add(f.dashed(cx, cy, e[0], e[1])); }
    if (o.ters) { const e = P(0, R); s.add(f.line(cx, cy, e[0], e[1], "acc")); }
    if (o.yay) { const [a, b] = o.yay, mid = (a + b) / 2 + (o.ters ? 180 : 0), q = P(mid, R * 0.3); s.add(f.text(q[0], q[1] + 4, "?", { size: 14, cls: "b", halo: true })); }
    s.add(f.dot(cx, cy, 3));
    return s;
  };

  // kutu grafiği (şematik ölçek): değerler [min, Q1, ortanca, Q3, max]; birden çok satır olabilir
  const kutu = (f, satirlar, o = {}) => {
    const h = 70 + 72 * satirlar.length, s = f.svg(340, h), x0 = 40, Wd = 260, y0 = h - 34;
    const hepsi = satirlar.flat(), lo = Math.min(...hepsi), hi = Math.max(...hepsi), X = (v) => x0 + ((v - lo) / (hi - lo || 1)) * Wd;
    s.add(f.line(x0 - 10, y0, x0 + Wd + 10, y0, "thin"));
    satirlar.forEach((d, k) => {
      const yc = 40 + k * 72, bh = 26;
      s.add(f.line(X(d[0]), yc, X(d[1]), yc), f.line(X(d[3]), yc, X(d[4]), yc), f.rect(X(d[1]), yc - bh / 2, X(d[3]) - X(d[1]), bh, "liq"), f.rect(X(d[1]), yc - bh / 2, X(d[3]) - X(d[1]), bh, "thin"));
      s.add(f.line(X(d[2]), yc - bh / 2, X(d[2]), yc + bh / 2, "ln thick"), f.line(X(d[0]), yc - 8, X(d[0]), yc + 8), f.line(X(d[4]), yc - 8, X(d[4]), yc + 8));
      d.forEach((v, i) => { const gizli = o.gizle && o.gizle[k] && o.gizle[k].includes(i); s.add(f.text(X(v), yc + (i % 2 ? -bh / 2 - 6 : bh / 2 + 15), gizli ? "?" : f.n(v), { size: 11, halo: true })); });
      if (o.adlar) s.add(f.text(12, yc + 4, o.adlar[k], { size: 12, cls: "b" }));
    });
    if (o.alt) s.add(f.text(x0 + Wd / 2, y0 + 20, o.alt, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-denklem-grafik": [
      (v, f) => ikiDogru(f, v, { soru: "(a, b)" }),
      (v, f) => ikiDogru(f, v, { kesik: true, soru: "?" }),
      (v, f) => ikiDogru(f, v, { ucgen: true }),
      (v, f) => paralel(f, v),
      (v, f) => tarife(f, v),
    ],
    "mat-9-yon-acisi": [
      (v, f) => pusula(f, [v.al, v.be], ["A", "B"], { yay: [v.al, v.be] }),
      (v, f) => pusula(f, [v.al], [f.n(v.al) + "°"], { geri: true }),
      (v, f) => pusula(f, [v.al, v.al + v.ga], [f.n(v.al) + "°", ""], {}),
      (v, f) => pusula(f, [v.al], [f.n(v.al) + "°"], { yay: [v.al, 90] }),
      (v, f) => pusula(f, [v.al, v.be], ["A", "B"], { yay: [v.al, v.be], ters: true }),
    ],
    "mat-10-kutu-grafigi": [
      (v, f) => kutu(f, [[v.mn, v.q1, v.me, v.q3, v.mx]], { alt: t3(f, "Sınav puanı", "Test score", "Testpunkte") }),
      (v, f) => kutu(f, [[v.mn, v.q1, v.me, v.q3, v.mx]], { alt: t3(f, "Günlük adım (yüz)", "Daily steps (hundreds)", "Tägliche Schritte (Hunderte)"), gizle: [[2]] }),
      (v, f) => kutu(f, [[v.mn, v.q1, v.me, v.q3, v.mx]], { alt: t3(f, "Bekleme süresi (dk)", "Waiting time (min)", "Wartezeit (min)"), gizle: [[0]] }),
      (v, f) => kutu(f, [[v.mn, v.q1, v.me, v.q3, v.mx], [v.mn + v.s, v.q1 + v.s, v.me + v.s2, v.q3 + v.s, v.mx + v.s]], { adlar: ["A", "B"] }),
      (v, f) => kutu(f, [[v.mn, v.q1, v.me, v.q3, v.mx]], { alt: "N = " + v.N }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Denklem sisteminin grafikle çözümü ----------
  const DG = { x0: { min: 1, max: 6 }, y0: { min: 1, max: 8 }, m1: { min: 1, max: 3 }, n2: { min: 1, max: 3 }, m2: "0 - n2", b1: "y0 - m1 * x0", b2: "y0 + n2 * x0" };
  const BS = (b) => `{if:${b} < 0| − {=abs(${b})}|{if:${b} > 0| + {${b}}|}}`;
  add({
    id: "mat-9-denklem-grafik", topic: "mat-cebir", level: 1,
    ...K({ ...DG, x: "x0 + y0", d1: "x0 * y0", d2: "b2", d3: "x0 + y0 + 2", d4: "y0 + 1" }, ["b2 <= 9"],
      T("Şekilde d₁: y = {if:m1 == 1||{m1}}x" + BS("b1") + " ve d₂: y = −{if:n2 == 1||{n2}}x + {b2} doğruları verilmiştir. Doğruların kesim noktası (a, b) ise a + b kaçtır?",
        "The figure shows the lines d₁: y = {if:m1 == 1||{m1}}x" + BS("b1") + " and d₂: y = −{if:n2 == 1||{n2}}x + {b2}. If they meet at (a, b), what is a + b?",
        "Die Abbildung zeigt die Geraden d₁: y = {if:m1 == 1||{m1}}x" + BS("b1") + " und d₂: y = −{if:n2 == 1||{n2}}x + {b2}. Sie schneiden sich in (a, b). Wie groß ist a + b?"),
      S(["Kesim noktasında iki doğrunun y'si eşittir: {m1}x" + BS("b1") + " = −{n2}x + {b2}.", "{=m1+n2}x = {=b2-b1} ⇒ a = {x0}, b = {y0}.", "a + b = {x}."],
        ["At the intersection both lines have the same y: {m1}x" + BS("b1") + " = −{n2}x + {b2}.", "{=m1+n2}x = {=b2-b1} ⇒ a = {x0}, b = {y0}.", "a + b = {x}."],
        ["Im Schnittpunkt haben beide Geraden dasselbe y: {m1}x" + BS("b1") + " = −{n2}x + {b2}.", "{=m1+n2}x = {=b2-b1} ⇒ a = {x0}, b = {y0}.", "a + b = {x}."])),
    // Kurgular: kesim noktası, kesim noktasının ordinatı, doğrular ve x ekseni arasındaki üçgen, paralel doğrular, tarife karşılaştırma
    scenarios: [
      {},
      K({ ...DG, x: "y0", d1: "x0", d2: "y0 + m1", d3: "b2 - y0 + 1", d4: "y0 + x0" }, ["b2 <= 9"],
        T("Şekildeki d₁: y = {if:m1 == 1||{m1}}x" + BS("b1") + " ve d₂: y = −{if:n2 == 1||{n2}}x + {b2} doğrularının kesim noktasının apsisi x = {x0} olarak verilmiştir. Kesim noktasının ordinatı kaçtır?",
          "The lines d₁: y = {if:m1 == 1||{m1}}x" + BS("b1") + " and d₂: y = −{if:n2 == 1||{n2}}x + {b2} meet at a point with x-coordinate {x0}. What is its y-coordinate?",
          "Die Geraden d₁: y = {if:m1 == 1||{m1}}x" + BS("b1") + " und d₂: y = −{if:n2 == 1||{n2}}x + {b2} schneiden sich in einem Punkt mit der x-Koordinate {x0}. Wie groß ist seine y-Koordinate?"),
        S(["x = {x0} değeri d₂'de: y = −{n2} · {x0} + {b2} = {y0}.", "Kontrol (d₁): {m1} · {x0}" + BS("b1") + " = {y0}."],
          ["Put x = {x0} into d₂: y = −{n2} · {x0} + {b2} = {y0}.", "Check (d₁): {m1} · {x0}" + BS("b1") + " = {y0}."],
          ["x = {x0} in d₂: y = −{n2} · {x0} + {b2} = {y0}.", "Probe (d₁): {m1} · {x0}" + BS("b1") + " = {y0}."])),
      K({ x0: { min: 2, max: 6 }, y0: { min: 1, max: 6 }, m1: 1, n2: 1, m2: -1, b1: "y0 - x0", b2: "y0 + x0", x: "y0 * y0", d1: "2 * y0 * y0", d2: "y0 * x0", d3: "2 * y0", d4: "y0 * y0 + y0" }, ["b2 <= 9", "x0 >= y0 - 1"],
        T("Şekildeki d₁: y = x" + BS("b1") + " ve d₂: y = −x + {b2} doğruları ile x ekseni bir üçgen oluşturur. Taralı üçgenin alanı kaç birimkaredir?",
          "The lines d₁: y = x" + BS("b1") + " and d₂: y = −x + {b2} form a triangle with the x-axis. What is the area of the shaded triangle?",
          "Die Geraden d₁: y = x" + BS("b1") + " und d₂: y = −x + {b2} bilden mit der x-Achse ein Dreieck. Wie groß ist der Flächeninhalt des schraffierten Dreiecks?"),
        S(["x eksenini kestikleri yerler: d₁ için x = {=x0-y0}, d₂ için x = {b2}; taban {=2*y0}.", "Doğrular ({x0}, {y0}) noktasında kesişir; yükseklik {y0}.", "Alan = {=2*y0} · {y0} / 2 = {x}."],
          ["x-intercepts: d₁ at x = {=x0-y0}, d₂ at x = {b2}; base {=2*y0}.", "The lines meet at ({x0}, {y0}); height {y0}.", "Area = {=2*y0} · {y0} / 2 = {x}."],
          ["Schnitt mit der x-Achse: d₁ bei x = {=x0-y0}, d₂ bei x = {b2}; Grundseite {=2*y0}.", "Die Geraden schneiden sich in ({x0}, {y0}); Höhe {y0}.", "Fläche = {=2*y0} · {y0} / 2 = {x}."])),
      K({ p: { min: 2, max: 5 }, q: { min: 2, max: 9 }, k: { min: 2, max: 3 }, c1: { min: 3, max: 15 }, c2: { min: 3, max: 40 }, x: "q", d1: "k * q", d2: "q + 1", d3: "p", d4: "k" }, ["c2 != k * c1", "p != q"],
        T("Şekildeki d₁: {p}x + ay = {c1} ve d₂: {=k*p}x + {=k*q}y = {c2} doğruları birbirine paraleldir, yani denklem sisteminin çözümü yoktur. Buna göre a kaçtır?",
          "The lines d₁: {p}x + ay = {c1} and d₂: {=k*p}x + {=k*q}y = {c2} are parallel, so the system has no solution. What is a?",
          "Die Geraden d₁: {p}x + ay = {c1} und d₂: {=k*p}x + {=k*q}y = {c2} sind parallel, das System hat also keine Lösung. Wie groß ist a?"),
        S(["Paralel doğrularda x ve y katsayıları orantılıdır: {p} / {=k*p} = a / {=k*q}.", "a = {=k*q} / {k} = {x}; sabitler bu oranda olmadığı için doğrular çakışmaz."],
          ["For parallel lines the x and y coefficients are proportional: {p} / {=k*p} = a / {=k*q}.", "a = {=k*q} / {k} = {x}; the constants are not in this ratio, so the lines do not coincide."],
          ["Bei parallelen Geraden sind die Koeffizienten von x und y proportional: {p} / {=k*p} = a / {=k*q}.", "a = {=k*q} / {k} = {x}; die Konstanten stehen nicht in diesem Verhältnis, die Geraden fallen also nicht zusammen."])),
      K({ r1: { min: 8, max: 15 }, r2: { min: 3, max: 7 }, x0: { min: 3, max: 12 }, f1: { min: 10, max: 30 }, f2: "f1 + (r1 - r2) * x0", x: "x0", d1: "x0 + 2", d2: "f2 - f1", d3: "x0 * 2", d4: "r1 - r2" }, ["d4 != x0"],
        T("Şekilde iki taksi firmasının ücretinin gidilen yola göre grafiği var. A firması açılışta {f1} TL, her km için {r1} TL; B firması açılışta {f2} TL, her km için {r2} TL alıyor. Kaç km'lik yolculukta iki firma aynı ücreti alır?",
          "The figure shows the fares of two taxi companies against distance. A charges {f1} TL to start plus {r1} TL per km; B charges {f2} TL to start plus {r2} TL per km. For how many km do both charge the same?",
          "Die Abbildung zeigt die Fahrpreise zweier Taxiunternehmen in Abhängigkeit vom Weg. A verlangt {f1} TL Grundgebühr und {r1} TL pro km, B {f2} TL Grundgebühr und {r2} TL pro km. Bei wie vielen km kosten beide gleich viel?"),
        S(["A: y = {r1}x + {f1}, B: y = {r2}x + {f2}.", "Eşit: {r1}x + {f1} = {r2}x + {f2} ⇒ {=r1-r2}x = {=f2-f1}.", "x = {x} km (grafiklerin kesiştiği yer)."],
          ["A: y = {r1}x + {f1}, B: y = {r2}x + {f2}.", "Equal: {r1}x + {f1} = {r2}x + {f2} ⇒ {=r1-r2}x = {=f2-f1}.", "x = {x} km (where the graphs cross)."],
          ["A: y = {r1}x + {f1}, B: y = {r2}x + {f2}.", "Gleich: {r1}x + {f1} = {r2}x + {f2} ⇒ {=r1-r2}x = {=f2-f1}.", "x = {x} km (Schnittpunkt der Graphen)."])),
    ],
  });

  // ---------- 2) Yön açıları ----------
  add({
    id: "mat-9-yon-acisi", topic: "mat-geometri", level: 1,
    ...K({ a5: { min: 2, max: 30 }, b5: { min: 4, max: 34 }, al: "5 * a5", be: "5 * b5", x: "be - al", d1: "be + al", d2: "360 - (be - al)", d3: "be", d4: "180 - (be - al)" }, ["be - al >= 30", "be - al <= 150"],
      T("Bir gözlem noktasından A feneri kuzeyden saat yönünde {al}°, B feneri {be}° yönünde görülüyor. Şekle göre iki fenerin yönleri arasındaki açı kaç derecedir?",
        "From an observation point, lighthouse A is seen at a bearing of {al}° and lighthouse B at {be}° (measured clockwise from north). What is the angle between the two directions?",
        "Von einem Beobachtungspunkt aus liegt Leuchtturm A in Richtung {al}° und Leuchtturm B in Richtung {be}° (von Norden im Uhrzeigersinn). Wie groß ist der Winkel zwischen den beiden Richtungen?"),
      S(["İki yön de kuzeyden saat yönünde ölçülür.", "Aradaki açı = {be}° − {al}° = {x}°."],
        ["Both bearings are measured clockwise from north.", "Angle between = {be}° − {al}° = {x}°."],
        ["Beide Richtungen werden von Norden im Uhrzeigersinn gemessen.", "Winkel dazwischen = {be}° − {al}° = {x}°."]), { unit: "°" }),
    // Kurgular: iki yön arası, geri yön, rota değiştirme, doğuya göre açı, büyük açı (ters taraf)
    scenarios: [
      {},
      K({ a5: { min: 2, max: 34 }, al: "5 * a5", x: "al + 180", d1: "180 - al", d2: "360 - al", d3: "al + 90", d4: "al" }, [],
        T("Bir gemi limandan kuzeyden saat yönünde {al}° yönünde ilerliyor. Gemi aynı yoldan limana dönmek isterse hangi yönde (kuzeyden saat yönünde kaç derece) gitmelidir?",
          "A ship leaves port on a bearing of {al}°. To return to port along the same path, on what bearing must it sail?",
          "Ein Schiff verlässt den Hafen in Richtung {al}°. In welche Richtung (in Grad, von Norden im Uhrzeigersinn) muss es fahren, um auf demselben Weg zurückzukehren?"),
        S(["Geri yön, gidiş yönünün tam tersidir: 180° eklenir.", "{al}° + 180° = {x}°."],
          ["The way back is the exact opposite direction: add 180°.", "{al}° + 180° = {x}°."],
          ["Der Rückweg ist die genau entgegengesetzte Richtung: 180° dazu.", "{al}° + 180° = {x}°."]), { unit: "°" }),
      K({ a5: { min: 2, max: 30 }, g5: { min: 4, max: 24 }, al: "5 * a5", ga: "5 * g5", x: "al + ga", d1: "abs(al - ga)", d2: "ga", d3: "al + ga + 180", d4: "360 - al - ga" }, ["x < 270"],
        T("Bir uçak kuzeyden saat yönünde {al}° yönünde uçarken saat yönünde {ga}° dönüyor. Uçağın yeni yönü kuzeyden saat yönünde kaç derecedir?",
          "A plane flying on a bearing of {al}° turns clockwise through {ga}°. What is its new bearing?",
          "Ein Flugzeug fliegt in Richtung {al}° und dreht im Uhrzeigersinn um {ga}°. Welche Richtung hat es nun (in Grad von Norden im Uhrzeigersinn)?"),
        S(["Saat yönünde dönüş yön açısını büyütür.", "{al}° + {ga}° = {x}°."],
          ["A clockwise turn increases the bearing.", "{al}° + {ga}° = {x}°."],
          ["Eine Drehung im Uhrzeigersinn vergrößert den Richtungswinkel.", "{al}° + {ga}° = {x}°."]), { unit: "°" }),
      K({ a5: { min: 1, max: 35 }, al: "5 * a5", x: "abs(al - 90)", d1: "al", d2: "180 - al", d3: "al + 90", d4: "2 * x" }, ["x >= 15", "x != 45"],
        T("Bir yürüyüşçü kuzeyden saat yönünde {al}° yönünde yürüyor. Şekle göre yürüyüş yönü ile doğu yönü arasındaki açı kaç derecedir?",
          "A hiker walks on a bearing of {al}°. What is the angle between the walking direction and due east?",
          "Eine wandernde Person geht in Richtung {al}°. Wie groß ist der Winkel zwischen Gehrichtung und Osten?"),
        S(["Doğu, kuzeyden saat yönünde 90°'dir.", "Aradaki açı |{al}° − 90°| = {x}°."],
          ["East is the bearing 90°.", "The angle between is |{al}° − 90°| = {x}°."],
          ["Osten hat die Richtung 90°.", "Der Winkel dazwischen ist |{al}° − 90°| = {x}°."]), { unit: "°" }),
      K({ a5: { min: 2, max: 20 }, b5: { min: 40, max: 70 }, al: "5 * a5", be: "5 * b5", x: "360 - (be - al)", d1: "be - al", d2: "be + al - 180", d3: "be - 180", d4: "x + 30" }, ["be - al > 190", "be < 355"],
        T("Bir gözlem noktasından A kulesi kuzeyden saat yönünde {al}°, B kulesi {be}° yönünde görülüyor. Kuzey yönünü içine alan, iki yön arasındaki açı (şekilde soru işaretli) kaç derecedir?",
          "From an observation point, tower A is at a bearing of {al}° and tower B at {be}°. What is the angle between the two directions on the side that contains north (marked with a question mark)?",
          "Von einem Beobachtungspunkt aus liegt Turm A in Richtung {al}° und Turm B in Richtung {be}°. Wie groß ist der Winkel zwischen den beiden Richtungen auf der Seite, die Norden enthält (mit Fragezeichen markiert)?"),
        S(["B'den saat yönünde kuzeye {=360-be}°, kuzeyden A'ya {al}° vardır.", "Açı = {=360-be}° + {al}° = {x}°."],
          ["From B clockwise to north is {=360-be}°, from north to A is {al}°.", "Angle = {=360-be}° + {al}° = {x}°."],
          ["Von B im Uhrzeigersinn bis Norden sind es {=360-be}°, von Norden bis A {al}°.", "Winkel = {=360-be}° + {al}° = {x}°."]), { unit: "°" }),
    ],
  });

  // ---------- 3) Kutu grafiği ----------
  const KG = { mn: { min: 10, max: 30 }, a: { min: 3, max: 15 }, b: { min: 3, max: 15 }, c: { min: 3, max: 15 }, d: { min: 3, max: 15 }, q1: "mn + a", me: "q1 + b", q3: "me + c", mx: "q3 + d" };
  add({
    id: "mat-10-kutu-grafigi", topic: "mat-veri", level: 1,
    ...K({ ...KG, x: "q3 - q1", d1: "mx - mn", d2: "me - q1", d3: "q3 - mn", d4: "mx - q1" }, [],
      T("Bir sınıfın sınav puanlarının kutu grafiği şekilde verilmiştir. Çeyrekler açıklığı kaçtır?",
        "The figure shows a box plot of a class's test scores. What is the interquartile range?",
        "Die Abbildung zeigt ein Boxplot der Testpunkte einer Klasse. Wie groß ist der Interquartilsabstand?"),
      S(["Kutunun sol kenarı alt çeyrek Q₁ = {q1}, sağ kenarı üst çeyrek Q₃ = {q3}.", "Çeyrekler açıklığı = Q₃ − Q₁ = {x}."],
        ["The left edge of the box is the lower quartile Q₁ = {q1}, the right edge the upper quartile Q₃ = {q3}.", "Interquartile range = Q₃ − Q₁ = {x}."],
        ["Der linke Rand der Box ist das untere Quartil Q₁ = {q1}, der rechte das obere Quartil Q₃ = {q3}.", "Interquartilsabstand = Q₃ − Q₁ = {x}."])),
    // Kurgular: çeyrekler açıklığı, ortancanın bulunması, en küçük değerin bulunması, iki grubun ortanca farkı, üst çeyrekteki kişi sayısı
    scenarios: [
      {},
      K({ ...KG, x: "me", d1: "(q1 + q3) / 2", d2: "(mn + mx) / 2", d3: "q3 - q1", d4: "me + 1" }, ["(q1 + q3) % 2 == 0", "(mn + mx) % 2 == 0"],
        T("Bir grup öğrencinin günlük adım sayılarının (yüz adım olarak) kutu grafiğinde ortanca silinmiştir. Ortanca, alt çeyrekten {b} büyüktür. Ortanca kaçtır?",
          "In the box plot of a group's daily steps (in hundreds), the median has been erased. The median is {b} more than the lower quartile. What is the median?",
          "Im Boxplot der täglichen Schritte einer Gruppe (in Hunderten) wurde der Median gelöscht. Der Median ist um {b} größer als das untere Quartil. Wie groß ist der Median?"),
        S(["Alt çeyrek Q₁ = {q1}.", "Ortanca = {q1} + {b} = {x}; ortanca, kutunun ortası olmak zorunda değildir."],
          ["Lower quartile Q₁ = {q1}.", "Median = {q1} + {b} = {x}; the median need not be the middle of the box."],
          ["Unteres Quartil Q₁ = {q1}.", "Median = {q1} + {b} = {x}; der Median muss nicht in der Mitte der Box liegen."])),
      K({ ...KG, x: "mn", d1: "q1", d2: "mx - (q3 - q1)", d3: "mn + d", d4: "mx - mn" }, [],
        T("Bir durakta bekleme sürelerinin (dakika) kutu grafiğinde en küçük değer silinmiştir. Verilerin açıklığı (en büyük − en küçük) {=mx-mn} dakika ise en küçük bekleme süresi kaç dakikadır?",
          "In the box plot of waiting times (minutes) at a stop, the minimum has been erased. If the range (maximum − minimum) is {=mx-mn} minutes, what is the shortest waiting time?",
          "Im Boxplot der Wartezeiten (Minuten) an einer Haltestelle wurde das Minimum gelöscht. Die Spannweite (Maximum − Minimum) beträgt {=mx-mn} Minuten. Wie lang ist die kürzeste Wartezeit?"),
        S(["En büyük değer grafikte {mx}.", "En küçük = {mx} − {=mx-mn} = {x} dakika."],
          ["The maximum in the plot is {mx}.", "Minimum = {mx} − {=mx-mn} = {x} minutes."],
          ["Das Maximum im Diagramm ist {mx}.", "Minimum = {mx} − {=mx-mn} = {x} Minuten."])),
      K({ ...KG, s: { min: 3, max: 12 }, s2: { min: 4, max: 20 }, x: "s2", d1: "s", d2: "s2 + s", d3: "me + s2", d4: "abs(s2 - s) + 1" }, ["s2 != s", "s2 > s - b + 1", "s2 < s + c - 1"],
        T("Şekilde A ve B gruplarının puanlarının kutu grafikleri verilmiştir. B grubunun ortancası A grubunun ortancasından kaç puan fazladır?",
          "The figure shows box plots of the scores of groups A and B. By how many points is B's median greater than A's median?",
          "Die Abbildung zeigt Boxplots der Punkte der Gruppen A und B. Um wie viele Punkte ist der Median von B größer als der von A?"),
        S(["A'nın ortancası {me}, B'nin ortancası {=me+s2}.", "Fark = {=me+s2} − {me} = {x}."],
          ["A's median is {me}, B's median is {=me+s2}.", "Difference = {=me+s2} − {me} = {x}."],
          ["Median von A: {me}, Median von B: {=me+s2}.", "Differenz = {=me+s2} − {me} = {x}."])),
      K({ ...KG, u: { min: 5, max: 20 }, N: "4 * u", x: "u", d1: "2 * u", d2: "3 * u", d3: "u + 1", d4: "N" }, [],
        T("Şekildeki kutu grafiği {N} öğrencinin puanlarını göstermektedir (bütün puanlar farklıdır). Puanı {q3} değerinden yüksek olan kaç öğrenci vardır?",
          "The box plot shows the scores of {N} students (all scores are different). How many students scored more than {q3}?",
          "Das Boxplot zeigt die Punkte von {N} Lernenden (alle Punktzahlen sind verschieden). Wie viele haben mehr als {q3} Punkte?"),
        S(["{q3} üst çeyrektir; verilerin dörtte biri bunun üstündedir.", "{N} / 4 = {x} öğrenci."],
          ["{q3} is the upper quartile; a quarter of the data lie above it.", "{N} / 4 = {x} students."],
          ["{q3} ist das obere Quartil; ein Viertel der Daten liegt darüber.", "{N} / 4 = {x} Lernende."])),
    ],
  });
})();
