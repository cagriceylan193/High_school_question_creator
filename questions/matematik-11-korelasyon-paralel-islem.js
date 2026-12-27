// MATEMATİK · 11. sınıf (Maarif MAT.11.1 iki nicel değişken; MAT.11.2 dörtgenler; MAT.11.3.7–11.3.8 fonksiyonlarda dört
// işlem): serpme diyagramı ve korelasyonun yorumu, paralelkenar ve dikdörtgenin özellikleri, grafikten fonksiyonlarla
// işlem (şekilli). Kalıplar 11. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-korelasyon-paralel-islem.js noktaları tek tek sayar, dörtgeni
// koordinatlarla kurup uzunlukları hesaplar ve fonksiyonları grafikteki iki noktadan yeniden kurar.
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

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    (o.yazi || []).forEach(([x, y, t]) => { if (y >= ya && y <= yb) s.add(f.text(X(x), Y(y) - 8, t, { size: 13, cls: "b", halo: true })); });
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  const tip = (t, i) => { const x = 1 + i; return t === 1 ? [x, x + ((i * 7) % 3) - 1] : t === 2 ? [x, 9 - x + ((i * 5) % 3) - 1] : [x, [6, 2, 7, 3, 5, 8, 2, 5][i]]; };
  const paneller = (f, tipler) => {
    const s = f.svg(310, 210);
    tipler.forEach((t, k) => { const ox = 12 + (k % 2) * 150, oy = 8 + Math.floor(k / 2) * 100, X = (x) => ox + 14 + x * 13, Y = (y) => oy + 82 - y * 8;
      s.add(f.rect(ox, oy, 140, 92, "thin"), f.text(ox + 8, oy + 16, String(k + 1), { size: 12, cls: "b", a: "start" }));
      for (let i = 0; i < 8; i++) { const [x, y] = tip(t, i); s.add(f.dot(X(x), Y(y), 3)); } });
    return s;
  };
  const serpme = (f, pts, o) => {
    const s = f.svg(310, 240), X = (x) => 40 + x * 24, Y = (y) => 196 - y * 15;
    s.add(f.arrow(36, 196, 296, 196), f.arrow(40, 200, 40, 14));
    for (let v = 2; v <= 10; v += 2) s.add(f.text(X(v), 210, String(v), { size: 10 }), f.text(32, Y(v) + 4, String(v), { size: 10, a: "end" }));
    if (o.dogru) { const [a, b] = o.dogru; s.add(f.line(X(0), Y(b), X(10), Y(a * 10 + b), "dash")); }
    pts.forEach(([x, y], i) => { s.add(f.dot(X(x), Y(y), 3.5)); if (o.ad) s.add(f.text(X(x) + 6, Y(y) - 6, "P" + (i + 1), { size: 10, a: "start", halo: true })); });
    if (o.not) s.add(f.text(170, 234, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const dortgen = (f, P, ad, o) => {
    const s = f.svg(310, 210);
    s.add(f.poly(P, "liq"));
    P.forEach((p, i) => { const cx = P.reduce((t, q) => t + q[0], 0) / 4, cy = P.reduce((t, q) => t + q[1], 0) / 4, dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy); s.add(f.text(p[0] + (dx / d) * 14, p[1] + (dy / d) * 14 + 4, ad[i], { size: 13, cls: "b" })); });
    (o.cizgi || []).forEach(([a, b]) => s.add(f.line(a[0], a[1], b[0], b[1], "dash")));
    (o.etiket || []).forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, halo: true })));
    (o.nokta || []).forEach(([p, t, dx, dy]) => s.add(f.dot(p[0], p[1], 3), f.text(p[0] + dx, p[1] + dy, t, { size: 12, cls: "b" })));
    return s;
  };
  const ikiDogru = (f, v, o) => grafik(f, [[(x) => v.m1 * x + v.n1, -4, 6], [(x) => v.m2 * x + v.n2, -4, 6]], Object.assign({ x: [-4, 6.5], y: [-10, 12], nokta: [[0, v.n1, ""], [1, v.m1 + v.n1, ""], [0, v.n2, ""], [1, v.m2 + v.n2, ""]], yazi: [[-3.5, v.m1 * -3.5 + v.n1, "f"], [5.2, v.m2 * 5.2 + v.n2, "g"]] }, o));
  const PK = [[60, 160], [230, 160], [270, 50], [100, 50]];

  const SEKIL = {
    "mat-11-korelasyon-yorum": [
      (v, f) => paneller(f, [v.t1, v.t2, v.t3, v.t4]),
      (v, f) => serpme(f, [[1, v.y1], [3, v.y2], [4, v.y3], [6, v.y4], [7, v.y5], [9, v.y6]], { dogru: [1, 1] }),
      (v, f) => tablo(f, [["", "A", "B", "C", "D", "E"], ["r", ...[v.k1, v.k2, v.k3, v.k4, v.k5].map((k) => (k < 0 ? "−" : "") + "0," + Math.abs(k))]]),
      (v, f) => serpme(f, [1, 2, 3, 4, 5, 6].map((i) => (i === v.o ? [i + 1, i + 1 > 5 ? 1 : 9] : [i + 1, i + 1 + (i % 2 ? 0.5 : -0.5)])), { ad: true }),
      (v, f) => serpme(f, [[1, v.a - 1], [2, v.a + 0.5], [4, v.a + (v.b - v.a) / 3], [6, v.a + (2 * (v.b - v.a)) / 3 + 0.6], [8, v.b], [9, v.b + (v.b - v.a) / 6 - 0.5]].map(([x, y]) => [x, Math.max(0.3, Math.min(10.5, y))]), { dogru: [(v.b - v.a) / 6, v.a - (2 * (v.b - v.a)) / 6], not: L(f, "eğilim doğrusu", "trend line", "Trendlinie") }),
    ],
    "mat-11-paralelkenar-ozellik": [
      (v, f) => dortgen(f, PK, ["A", "B", "C", "D"], { cizgi: [[PK[0], [175, 50]]], nokta: [[[175, 50], "E", -4, -8]], etiket: [[70, 104, String(v.p)], [145, 176, String(v.q)]] }),
      (v, f) => dortgen(f, PK, ["A", "B", "C", "D"], { cizgi: [[PK[0], PK[2]], [PK[1], PK[3]]], nokta: [[[165, 105], "O", 8, 16]] }),
      (v, f) => dortgen(f, PK, ["A", "B", "C", "D"], { cizgi: [[[100, 50], [100, 160]]], etiket: [[145, 176, String(v.a)], [112, 108, String(v.ha)], [62, 100, String(v.b)]] }),
      (v, f) => { const R = [[50, 170], [260, 170], [260, 40], [50, 40]]; return dortgen(f, R, ["A", "B", "C", "D"], { cizgi: [[R[0], R[2]], [R[1], R[3]]], nokta: [[[155, 105], "O", 0, 20]], etiket: [[155, 186, String(6 * v.j)], [274, 108, String(8 * v.j)]] }); },
      (v, f) => { const R = [[90, 180], [240, 180], [240, 30], [90, 30]]; return dortgen(f, R, ["A", "B", "C", "D"], { cizgi: [[R[0], R[2]]], etiket: [[175, 98, String(v.d)]] }); },
    ],
    "mat-11-fonk-grafik-islem": [
      (v, f) => ikiDogru(f, v, {}),
      (v, f) => ikiDogru(f, v, {}),
      (v, f) => ikiDogru(f, v, {}),
      (v, f) => ikiDogru(f, v, {}),
      (v, f) => grafik(f, [[(q) => v.p * q, 0, 10], [(q) => v.c * q + v.F, 0, 10]], { x: [-0.5, 10.5], y: [-5, Math.max(10 * v.p, 10 * v.c + v.F) + 10], nokta: [[10, 10 * v.p, "G"], [10, 10 * v.c + v.F, "M"], [0, v.F, ""]], not: L(f, "TL – adet", "TL – units", "TL – Stück") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Serpme diyagramı ve korelasyonun yorumu ----------
  add({
    id: "mat-11-korelasyon-yorum", topic: "mat-veri", level: 2,
    ...K({ t1: { min: 1, max: 3 }, t2: { min: 1, max: 3 }, t3: { min: 1, max: 3 }, t4: { min: 1, max: 3 }, x: "if(t1 == 1, 1, 0) + if(t2 == 1, 1, 0) + if(t3 == 1, 1, 0) + if(t4 == 1, 1, 0)", d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" }, ["x >= 1", "x <= 3"],
      T("Şekilde dört ayrı değişken çiftine ait serpme diyagramları verilmiştir. Bu diyagramların kaç tanesinde iki değişken arasında pozitif yönlü (biri artarken diğeri de artan) bir ilişki görülür?",
        "The figure shows scatter plots for four different pairs of variables. In how many of them is there a positive relationship (one increases as the other increases)?",
        "Die Abbildung zeigt Streudiagramme für vier verschiedene Merkmalspaare. In wie vielen gibt es einen positiven Zusammenhang (das eine wächst, wenn das andere wächst)?"),
      S(["Pozitif ilişkide noktalar soldan sağa yükselen bir bant oluşturur; negatifte alçalan bir bant, ilişki yoksa belirgin bir yön yoktur.", "Diyagramlar tek tek incelenir; yükselen bant görülenler sayılır.", "Pozitif ilişki gösteren diyagram sayısı {x}."],
        ["In a positive relationship the points form a band rising from left to right; a negative one falls, and with no relationship there is no clear direction.", "Check each plot and count the rising bands.", "Plots with a positive relationship: {x}."],
        ["Bei positivem Zusammenhang bilden die Punkte ein von links nach rechts steigendes Band, bei negativem ein fallendes, ohne Zusammenhang keine klare Richtung.", "Jedes Diagramm prüfen und steigende Bänder zählen.", "Diagramme mit positivem Zusammenhang: {x}."])),
    // Kurgular: dört diyagramda yön, eğilim doğrusunun üstündeki noktalar, katsayılardan güçlü ilişki sayısı, ilişkiyi bozan nokta, eğilim doğrusuyla tahmin
    scenarios: [
      {},
      K({ y1: { min: 0, max: 5 }, y2: { min: 1, max: 7 }, y3: { min: 2, max: 8 }, y4: { min: 4, max: 10 }, y5: { min: 5, max: 10 }, y6: { min: 7, max: 10 }, x: "if(y1 > 2, 1, 0) + if(y2 > 4, 1, 0) + if(y3 > 5, 1, 0) + if(y4 > 7, 1, 0) + if(y5 > 8, 1, 0) + if(y6 > 10, 1, 0)", d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" }, ["y1 != 2", "y2 != 4", "y3 != 5", "y4 != 7", "y5 != 8", "x >= 1", "x <= 3"],
        T("Şekilde altı noktalı bir serpme diyagramı ve verilere uygun çizilen y = x + 1 eğilim doğrusu verilmiştir. Noktalardan kaç tanesi eğilim doğrusunun üst tarafında kalır?",
          "The figure shows a scatter plot of six points and the trend line y = x + 1. How many of the points lie above the trend line?",
          "Die Abbildung zeigt ein Streudiagramm mit sechs Punkten und die Trendlinie y = x + 1. Wie viele Punkte liegen oberhalb der Trendlinie?"),
        S(["Bir nokta (a, b) için b &gt; a + 1 ise nokta doğrunun üstündedir.", "Apsisler 1, 3, 4, 6, 7, 9 için doğrunun değerleri 2, 4, 5, 7, 8, 10.", "Ordinatları bu değerlerden büyük olan nokta sayısı {x}."],
          ["A point (a, b) lies above the line if b &gt; a + 1.", "For x = 1, 3, 4, 6, 7, 9 the line gives 2, 4, 5, 7, 8, 10.", "Points with a larger y-value: {x}."],
          ["Ein Punkt (a, b) liegt oberhalb, wenn b &gt; a + 1.", "Für x = 1, 3, 4, 6, 7, 9 liefert die Gerade 2, 4, 5, 7, 8, 10.", "Punkte mit größerem y-Wert: {x}."])),
      K({ k1: { min: -9, max: 9 }, k2: { min: -9, max: 9 }, k3: { min: -9, max: 9 }, k4: { min: -9, max: 9 }, k5: { min: -9, max: 9 }, x: "if(abs(k1) >= 7, 1, 0) + if(abs(k2) >= 7, 1, 0) + if(abs(k3) >= 7, 1, 0) + if(abs(k4) >= 7, 1, 0) + if(abs(k5) >= 7, 1, 0)", d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" }, ["k1 != 0", "k2 != 0", "k3 != 0", "k4 != 0", "k5 != 0", "x >= 1", "x <= 2", "k1 < 0 || k2 < 0 || k3 < 0 || k4 < 0 || k5 < 0"],
        T("A, B, C, D ve E değişken çiftleri için hesaplanan korelasyon katsayıları (r) şekildeki tabloda verilmiştir. |r| ≥ 0,7 olduğunda ilişki güçlü sayılıyor. Kaç değişken çiftinde güçlü bir ilişki vardır?",
          "The table gives the correlation coefficients (r) for the variable pairs A, B, C, D and E. A relationship counts as strong when |r| ≥ 0.7. For how many pairs is the relationship strong?",
          "Die Tabelle gibt die Korrelationskoeffizienten (r) der Merkmalspaare A, B, C, D und E an. Ein Zusammenhang gilt als stark, wenn |r| ≥ 0,7. Bei wie vielen Paaren ist er stark?"),
        S(["Güç için yalnız katsayının mutlak değerine bakılır; işaret yönü gösterir.", "Mutlak değeri 0,7 veya daha büyük olan katsayılar sayılır; negatif bir katsayı da güçlü olabilir.", "Güçlü ilişki sayısı {x}."],
          ["Strength depends only on the absolute value; the sign gives the direction.", "Count coefficients with absolute value 0.7 or more; a negative one can be strong too.", "Strong relationships: {x}."],
          ["Für die Stärke zählt nur der Betrag; das Vorzeichen gibt die Richtung an.", "Gezählt werden Koeffizienten mit Betrag ab 0,7; auch ein negativer kann stark sein.", "Starke Zusammenhänge: {x}."])),
      K({ o: { min: 1, max: 6 }, x: "o", d1: "if(o <= 1, 2, 1)", d2: "if(o <= 2, 3, 2)", d3: "if(o <= 3, 4, 3)", d4: "if(o <= 4, 5, 4)" }, [],
        T("Şekildeki serpme diyagramında P1–P6 noktaları neredeyse bir doğru üzerinde dizilmiştir; yalnız biri bu dizilişten belirgin biçimde uzaktır. Hangi nokta veriden çıkarılırsa iki değişken arasındaki ilişki en çok güçlenir? Noktanın numarasını yazınız.",
          "In the scatter plot, P1–P6 lie almost on a line; only one is clearly away from this pattern. Removing which point strengthens the relationship most? Give the point's number.",
          "Im Streudiagramm liegen P1–P6 fast auf einer Geraden; nur einer weicht deutlich ab. Durch Entfernen welches Punktes wird der Zusammenhang am stärksten? Gib die Nummer des Punktes an."),
        S(["Diğer noktalar sağa doğru düzenli olarak yükselen dar bir bant oluşturuyor.", "P{o} bu banttan çok uzaktadır; ilişkiyi zayıflatan aykırı bir noktadır.", "Bu nokta çıkarılırsa ilişki güçlenir: {x}."],
          ["The other points form a narrow band rising steadily to the right.", "P{o} lies far from this band; it is an outlier that weakens the relationship.", "Removing it strengthens the relationship: {x}."],
          ["Die übrigen Punkte bilden ein schmales, nach rechts gleichmäßig steigendes Band.", "P{o} liegt weit davon entfernt; es ist ein Ausreißer, der den Zusammenhang schwächt.", "Ohne ihn wird der Zusammenhang stärker: {x}."])),
      K({ a: { min: 1, max: 5 }, e: { min: 1, max: 3 }, b: "a + 2 * e", x: "a + e", d1: "b", d2: "a", d3: "a + b", d4: "a + e + 1" }, [],
        T("Bir serpme diyagramı için çizilen eğilim doğrusu (2, {a}) ve (8, {b}) noktalarından geçiyor (şekil). Bu doğruya göre x = 5 için y değerinin tahmini kaçtır?",
          "The trend line drawn for a scatter plot passes through (2, {a}) and (8, {b}) (figure). Using this line, what is the predicted y for x = 5?",
          "Die Trendlinie eines Streudiagramms geht durch (2, {a}) und (8, {b}) (Abbildung). Welcher y-Wert wird damit für x = 5 vorhergesagt?"),
        S(["Doğrunun eğimi ({b} − {a}) / (8 − 2) = {=2*e} / 6.", "x = 2'den x = 5'e 3 birim gidilir; y, 3 · {=2*e} / 6 = {e} artar.", "Tahmin {a} + {e} = {x}."],
          ["Slope ({b} − {a}) / (8 − 2) = {=2*e} / 6.", "From x = 2 to x = 5 is 3 units; y rises by 3 · {=2*e} / 6 = {e}.", "Prediction {a} + {e} = {x}."],
          ["Steigung ({b} − {a}) / (8 − 2) = {=2*e} / 6.", "Von x = 2 bis x = 5 sind es 3 Einheiten; y steigt um 3 · {=2*e} / 6 = {e}.", "Vorhersage {a} + {e} = {x}."])),
    ],
  });

  // ---------- 2) Paralelkenar, dikdörtgen ve kare ----------
  add({
    id: "mat-11-paralelkenar-ozellik", topic: "mat-geometri", level: 2,
    ...K({ p: { min: 3, max: 12 }, g: { min: 1, max: 10 }, q: "p + g", x: "g", d1: "p", d2: "q", d3: "p + q", d4: "x + 2" }, ["g != p"],
      T("ABCD paralelkenarında A açısının açıortayı [DC] kenarını E noktasında kesiyor (şekil). |AD| = {p} cm ve |AB| = {q} cm olduğuna göre |EC| kaç cm'dir?",
        "In parallelogram ABCD the bisector of angle A meets side [DC] at E (figure). If |AD| = {p} cm and |AB| = {q} cm, how long is |EC| in cm?",
        "Im Parallelogramm ABCD schneidet die Winkelhalbierende von A die Seite [DC] in E (Abbildung). Wie lang ist |EC| in cm, wenn |AD| = {p} cm und |AB| = {q} cm?"),
      S(["[AE] açıortay olduğundan DAE ve EAB açıları eşittir; AB ∥ DC olduğundan EAB ile AED açıları da eşittir.", "ADE üçgeni ikizkenardır: |DE| = |AD| = {p} cm.", "|DC| = |AB| = {q} cm ⇒ |EC| = {q} − {p} = {x} cm."],
        ["[AE] bisects angle A, so angles DAE and EAB are equal; since AB ∥ DC, angles EAB and AED are equal too.", "Triangle ADE is isosceles: |DE| = |AD| = {p} cm.", "|DC| = |AB| = {q} cm ⇒ |EC| = {q} − {p} = {x} cm."],
        ["[AE] halbiert den Winkel A, also sind DAE und EAB gleich; wegen AB ∥ DC sind auch EAB und AED gleich.", "Dreieck ADE ist gleichschenklig: |DE| = |AD| = {p} cm.", "|DC| = |AB| = {q} cm ⇒ |EC| = {q} − {p} = {x} cm."]), { unit: "cm" }),
    // Kurgular: açıortayla ikizkenar üçgen, köşegenlerin birbirini ortalaması, iki yükseklikle alan, dikdörtgende AOB çevresi, köşegeni bilinen karenin alanı
    scenarios: [
      {},
      K({ t: { min: 2, max: 8 }, p: { min: 1, max: 3 }, h: { min: 1, max: 3 }, r: "p + h", q2: { min: 1, max: 9 }, s: "q2 - h * t", x: "2 * (p * t + q2)", d1: "p * t + q2", d2: "t", d3: "x + 2", d4: "2 * t" }, [],
        T("ABCD paralelkenarında köşegenler O noktasında kesişiyor (şekil). |AO| = {if:p == 1||{p}}t + {q2} ve |OC| = {r}t {if:s < 0|− {=0-s}|+ {s}} birim olduğuna göre |AC| kaç birimdir?",
          "In parallelogram ABCD the diagonals meet at O (figure). If |AO| = {if:p == 1||{p}}t + {q2} and |OC| = {r}t {if:s < 0|− {=0-s}|+ {s}} units, how long is |AC|?",
          "Im Parallelogramm ABCD schneiden sich die Diagonalen in O (Abbildung). Wie lang ist |AC|, wenn |AO| = {if:p == 1||{p}}t + {q2} und |OC| = {r}t {if:s < 0|− {=0-s}|+ {s}} Einheiten?"),
        S(["Paralelkenarın köşegenleri birbirini ortalar: |AO| = |OC|.", "{if:p == 1||{p}}t + {q2} = {r}t {if:s < 0|− {=0-s}|+ {s}} ⇒ t = {t}; |AO| = {=p*t+q2}.", "|AC| = 2 · {=p*t+q2} = {x}."],
          ["The diagonals of a parallelogram bisect each other: |AO| = |OC|.", "{if:p == 1||{p}}t + {q2} = {r}t {if:s < 0|− {=0-s}|+ {s}} ⇒ t = {t}; |AO| = {=p*t+q2}.", "|AC| = 2 · {=p*t+q2} = {x}."],
          ["Die Diagonalen eines Parallelogramms halbieren sich: |AO| = |OC|.", "{if:p == 1||{p}}t + {q2} = {r}t {if:s < 0|− {=0-s}|+ {s}} ⇒ t = {t}; |AO| = {=p*t+q2}.", "|AC| = 2 · {=p*t+q2} = {x}."])),
      K({ b: { min: 4, max: 15 }, hb: { min: 2, max: 9 }, ha: { min: 2, max: 9 }, a: "b * hb / ha", x: "hb", d1: "ha", d2: "a * ha", d3: "b", d4: "hb + 1" }, ["(b * hb) % ha == 0", "ha < b", "hb < a", "a != b", "ha != hb"],
        T("ABCD paralelkenarında |AB| = {a} cm, |AD| = {b} cm'dir ve [AB] kenarına ait yükseklik {ha} cm'dir (şekil). [AD] kenarına ait yükseklik kaç cm'dir?",
          "In parallelogram ABCD, |AB| = {a} cm, |AD| = {b} cm and the height to side [AB] is {ha} cm (figure). How long is the height to side [AD] in cm?",
          "Im Parallelogramm ABCD ist |AB| = {a} cm, |AD| = {b} cm und die Höhe auf [AB] {ha} cm (Abbildung). Wie lang ist die Höhe auf [AD] in cm?"),
        S(["Alan, herhangi bir kenar ile o kenara ait yüksekliğin çarpımıdır.", "Alan = {a} · {ha} = {=a*ha} cm².", "{b} · h = {=a*ha} ⇒ h = {x} cm."],
          ["The area is any side times the height to that side.", "Area = {a} · {ha} = {=a*ha} cm².", "{b} · h = {=a*ha} ⇒ h = {x} cm."],
          ["Die Fläche ist eine Seite mal die zugehörige Höhe.", "Fläche = {a} · {ha} = {=a*ha} cm².", "{b} · h = {=a*ha} ⇒ h = {x} cm."]), { unit: "cm" }),
      K({ j: { min: 1, max: 6 }, x: "16 * j", d1: "14 * j", d2: "10 * j", d3: "28 * j", d4: "18 * j" }, [],
        T("ABCD dikdörtgeninde |AB| = {=6*j} cm, |BC| = {=8*j} cm'dir ve köşegenler O noktasında kesişiyor (şekil). AOB üçgeninin çevresi kaç cm'dir?",
          "In rectangle ABCD, |AB| = {=6*j} cm, |BC| = {=8*j} cm and the diagonals meet at O (figure). What is the perimeter of triangle AOB in cm?",
          "Im Rechteck ABCD ist |AB| = {=6*j} cm, |BC| = {=8*j} cm, und die Diagonalen schneiden sich in O (Abbildung). Wie groß ist der Umfang des Dreiecks AOB in cm?"),
        S(["Köşegen |AC| = √({=36*j*j} + {=64*j*j}) = {=10*j} cm.", "Dikdörtgenin köşegenleri eşittir ve birbirini ortalar: |AO| = |BO| = {=5*j} cm.", "Çevre {=5*j} + {=5*j} + {=6*j} = {x} cm."],
          ["Diagonal |AC| = √({=36*j*j} + {=64*j*j}) = {=10*j} cm.", "A rectangle's diagonals are equal and bisect each other: |AO| = |BO| = {=5*j} cm.", "Perimeter {=5*j} + {=5*j} + {=6*j} = {x} cm."],
          ["Diagonale |AC| = √({=36*j*j} + {=64*j*j}) = {=10*j} cm.", "Die Diagonalen eines Rechtecks sind gleich lang und halbieren sich: |AO| = |BO| = {=5*j} cm.", "Umfang {=5*j} + {=5*j} + {=6*j} = {x} cm."]), { unit: "cm" }),
      K({ e: { min: 1, max: 10 }, d: "2 * e", x: "2 * e * e", d1: "4 * e * e", d2: "e * e", d3: "2 * e * e + 2", d4: "4 * e" }, ["e != 2"],
        T("Bir kare biçimindeki bahçenin köşegen uzunluğu {d} m'dir (şekil). Bahçenin alanı kaç m²'dir?",
          "A square garden has a diagonal of {d} m (figure). What is its area in m²?",
          "Ein quadratischer Garten hat eine Diagonale von {d} m (Abbildung). Wie groß ist seine Fläche in m²?"),
        S(["Kenar a ise köşegen a√2'dir.", "Kare bir eşkenar dörtgen olduğundan alan köşegenlerin çarpımının yarısıdır: {d} · {d} / 2.", "Alan {x} m²."],
          ["If the side is a, the diagonal is a√2.", "A square is a rhombus, so its area is half the product of the diagonals: {d} · {d} / 2.", "Area {x} m²."],
          ["Ist die Seite a, so ist die Diagonale a√2.", "Ein Quadrat ist eine Raute, also ist die Fläche das halbe Produkt der Diagonalen: {d} · {d} / 2.", "Fläche {x} m²."]), { unit: "m²" }),
    ],
  });

  // ---------- 3) Grafikten fonksiyonlarla dört işlem ----------
  add({
    id: "mat-11-fonk-grafik-islem", topic: "mat-fonksiyon", level: 2,
    ...K({ m1: { min: -3, max: 3 }, n1: { min: -4, max: 5 }, m2: { min: -3, max: 3 }, n2: { min: -4, max: 5 }, a: { min: -2, max: 3 }, fa: "m1 * a + n1", ga: "m2 * a + n2", x: "fa + ga", d1: "abs(fa) + 1", d2: "abs(ga) + 2", d3: "x + 1", d4: "abs(fa - ga) + x" }, ["m1 != 0", "m2 != 0", "m1 != m2", "a != 0", "a != 1"],
      T("Şekilde f ve g doğrusal fonksiyonlarının grafikleri verilmiştir: f grafiği (0, {n1}) ve (1, {=m1+n1}), g grafiği (0, {n2}) ve (1, {=m2+n2}) noktalarından geçiyor. (f + g)({a}) kaçtır?",
        "The figure shows the graphs of linear functions f and g: f passes through (0, {n1}) and (1, {=m1+n1}), g through (0, {n2}) and (1, {=m2+n2}). What is (f + g)({a})?",
        "Die Abbildung zeigt die Graphen der linearen Funktionen f und g: f geht durch (0, {n1}) und (1, {=m1+n1}), g durch (0, {n2}) und (1, {=m2+n2}). Wie groß ist (f + g)({a})?"),
      S(["Eğimler: f için {m1}, g için {m2}; f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}).", "f({a}) = {fa}, g({a}) = {ga}.", "(f + g)({a}) = {fa} + ({ga}) = {x}."],
        ["Slopes: {m1} for f, {m2} for g; f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}).", "f({a}) = {fa}, g({a}) = {ga}.", "(f + g)({a}) = {fa} + ({ga}) = {x}."],
        ["Steigungen: {m1} für f, {m2} für g; f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}).", "f({a}) = {fa}, g({a}) = {ga}.", "(f + g)({a}) = {fa} + ({ga}) = {x}."])),
    // Kurgular: toplam fonksiyonun değeri, çarpım fonksiyonunun değeri, iki grafiğin kesiştiği apsis, bölüm fonksiyonunun değeri, gelir ve gider doğrularından kâr
    scenarios: [
      {},
      K({ m1: { min: -3, max: 3 }, n1: { min: -4, max: 5 }, m2: { min: -3, max: 3 }, n2: { min: -4, max: 5 }, a: { min: -2, max: 3 }, fa: "m1 * a + n1", ga: "m2 * a + n2", x: "fa * ga", d1: "abs(fa + ga) + 1", d2: "abs(fa)", d3: "abs(ga) + x", d4: "x + 1" }, ["m1 != 0", "m2 != 0", "m1 != m2", "a != 0", "a != 1", "abs(fa) >= 2", "abs(ga) >= 2"],
        T("Şekildeki doğrusal f ve g fonksiyonlarından f'nin grafiği (0, {n1}) ve (1, {=m1+n1}), g'nin grafiği (0, {n2}) ve (1, {=m2+n2}) noktalarından geçiyor. f · g çarpım fonksiyonunun x = {a} için değeri kaçtır?",
          "Of the linear functions f and g in the figure, f passes through (0, {n1}) and (1, {=m1+n1}) and g through (0, {n2}) and (1, {=m2+n2}). What is the value of the product f · g at x = {a}?",
          "Von den linearen Funktionen f und g der Abbildung geht f durch (0, {n1}) und (1, {=m1+n1}), g durch (0, {n2}) und (1, {=m2+n2}). Welchen Wert hat das Produkt f · g bei x = {a}?"),
        S(["f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}).", "f({a}) = {fa}, g({a}) = {ga}.", "(f · g)({a}) = ({fa}) · ({ga}) = {x}."],
          ["f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}).", "f({a}) = {fa}, g({a}) = {ga}.", "(f · g)({a}) = ({fa}) · ({ga}) = {x}."],
          ["f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}).", "f({a}) = {fa}, g({a}) = {ga}.", "(f · g)({a}) = ({fa}) · ({ga}) = {x}."])),
      K({ m1: { min: -3, max: 3 }, n1: { min: -4, max: 5 }, m2: { min: -3, max: 3 }, x0: { min: 1, max: 5 }, n2: "n1 + (m1 - m2) * x0", x: "x0", d1: "x0 + 1", d2: "abs(n1 - n2)", d3: "x0 + 2", d4: "abs(m1 * x0 + n1) + 6" }, ["m1 != 0", "m2 != 0", "m1 != m2", "abs(n2) <= 8"],
        T("İki doğrusal fonksiyon için f(0) = {n1}, f(1) = {=m1+n1} olup g(0) = {n2} ve g(1) = {=m2+n2} değerleri biliniyor; grafikleri şekildedir. Fark fonksiyonu f − g hangi x değerinde sıfır olur?",
          "For two linear functions, f(0) = {n1} and f(1) = {=m1+n1}, while g(0) = {n2} and g(1) = {=m2+n2}; their graphs are shown. At which x is the difference f − g zero?",
          "Für zwei lineare Funktionen gilt f(0) = {n1}, f(1) = {=m1+n1} sowie g(0) = {n2} und g(1) = {=m2+n2}; ihre Graphen sind abgebildet. Bei welchem x ist die Differenz f − g null?"),
        S(["(f − g)(x) = 0 ⇔ f(x) = g(x); iki grafiğin kesiştiği noktanın apsisi aranır.", "({m1} − ({m2}))x = {n2} − ({n1}) ⇒ {=m1-m2}x = {=n2-n1}.", "x = {x}."],
          ["(f − g)(x) = 0 ⇔ f(x) = g(x); we need the x-coordinate where the graphs meet.", "({m1} − ({m2}))x = {n2} − ({n1}) ⇒ {=m1-m2}x = {=n2-n1}.", "x = {x}."],
          ["(f − g)(x) = 0 ⇔ f(x) = g(x); gesucht ist die x-Koordinate des Schnittpunkts.", "({m1} − ({m2}))x = {n2} − ({n1}) ⇒ {=m1-m2}x = {=n2-n1}.", "x = {x}."])),
      K({ m1: { min: -3, max: 3 }, n1: { min: -4, max: 5 }, m2: { min: -3, max: 3 }, n2: { min: -4, max: 5 }, a: { min: -2, max: 3 }, fa: "m1 * a + n1", ga: "m2 * a + n2", x: "fa / ga", d1: "abs(fa)", d2: "abs(ga) + x", d3: "abs(fa * ga)", d4: "x + 1" }, ["m1 != 0", "m2 != 0", "m1 != m2", "a != 0", "a != 1", "ga != 0", "fa % ga == 0", "fa / ga >= 2"],
        T("Şekildeki iki doğrudan biri f, diğeri g fonksiyonunun grafiğidir. f doğrusunun eğimi {m1} ve y eksenini kestiği noktanın ordinatı {n1} olarak veriliyor; ikinci doğru olan g için bu değerler sırasıyla {m2} ve {n2} olarak veriliyor. Bölüm fonksiyonu f / g, x = {a} için hangi değeri alır?",
          "One line in the figure is the graph of f, the other of g. Line f has slope {m1} and y-intercept {n1}; for the second line, g, these are {m2} and {n2}. What is the value of the quotient f / g at x = {a}?",
          "Eine Gerade der Abbildung ist der Graph von f, die andere der von g. f hat die Steigung {m1} und den y-Achsenabschnitt {n1}; für die zweite Gerade g sind es {m2} und {n2}. Welchen Wert hat der Quotient f / g bei x = {a}?"),
        S(["f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}); g({a}) ≠ 0 olduğundan bölüm tanımlıdır.", "f({a}) = {fa}, g({a}) = {ga}.", "(f / g)({a}) = {fa} / ({ga}) = {x}."],
          ["f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}); g({a}) ≠ 0, so the quotient is defined.", "f({a}) = {fa}, g({a}) = {ga}.", "(f / g)({a}) = {fa} / ({ga}) = {x}."],
          ["f(x) = {m1}x + ({n1}), g(x) = {m2}x + ({n2}); g({a}) ≠ 0, also ist der Quotient definiert.", "f({a}) = {fa}, g({a}) = {ga}.", "(f / g)({a}) = {fa} / ({ga}) = {x}."])),
      K({ p: { min: 5, max: 15 }, c: { min: 1, max: 12 }, u: { min: 2, max: 10 }, F: "5 * u", x: "10 * (p - c) - F", d1: "10 * p", d2: "10 * c + F", d3: "10 * (p - c)", d4: "x + 10" }, ["c < p", "x > 0"],
        T("Bir atölyede q adet ürünün satışından elde edilen gelir G(q) = {p}q TL, üretim gideri ise M(q) = {c}q + {F} TL'dir (şekil). Kâr fonksiyonu K = G − M olduğuna göre K(10) kaç TL'dir?",
          "A workshop's revenue from selling q items is G(q) = {p}q TL and its production cost is M(q) = {c}q + {F} TL (figure). With profit K = G − M, how many TL is K(10)?",
          "Eine Werkstatt erzielt beim Verkauf von q Stück den Erlös G(q) = {p}q TL; die Kosten sind M(q) = {c}q + {F} TL (Abbildung). Wie viel TL ist der Gewinn K = G − M bei K(10)?"),
        S(["K(q) = G(q) − M(q) = {p}q − ({c}q + {F}) = {=p-c}q − {F}.", "K(10) = {=p-c} · 10 − {F}.", "= {x} TL."],
          ["K(q) = G(q) − M(q) = {p}q − ({c}q + {F}) = {=p-c}q − {F}.", "K(10) = {=p-c} · 10 − {F}.", "= {x} TL."],
          ["K(q) = G(q) − M(q) = {p}q − ({c}q + {F}) = {=p-c}q − {F}.", "K(10) = {=p-c} · 10 − {F}.", "= {x} TL."]), { unit: "TL" }),
    ],
  });
})();
