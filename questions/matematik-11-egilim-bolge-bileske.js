// MATEMATİK · 11. sınıf (Maarif MAT.11.1 İstatistiksel Araştırma Süreci: iki nicel değişkenli veriler, serpme diyagramı,
// eğilim doğrusu, bölgelere göre sayım oranı; MAT.11.3.7 fonksiyonların bileşkesi): eğilim doğrusuyla tahmin,
// ortalama çizgileriyle bölgelere göre sayım, tablodan ve kuraldan bileşke (şekilli). Kalıplar 11. sınıfta ve AYT'de çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te. Korelasyon katsayısı formülle hesaplatılmaz (MAT.11.1).
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-egilim-bolge-bileske.js doğruyu iki noktadan yeniden kurar,
// noktaları tek tek bölgelere ayırıp sayar, bileşkeyi tablodan adım adım okuyarak hesaplar.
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
  // serpme diyagramı: noktalar [[x, y], …]; o.dogru: [m, n] (y = m x + n); o.isaret: [[x, y, ad], …]; o.eksen: [xAd, yAd]
  const serpme = (f, pts, o) => {
    const W = 310, H = 246, s = f.svg(W, H), xs = pts.map((p) => p[0]).concat((o.isaret || []).map((p) => p[0])), ys = pts.map((p) => p[1]).concat((o.isaret || []).map((p) => p[1]));
    const xmax = Math.max(...xs) * 1.12, ymin = Math.min(0, ...ys), ymax = Math.max(...ys) * 1.12 || 1;
    const x0 = 46, x1 = W - 22, y0 = H - 40, y1 = 26, X = (x) => x0 + (x / xmax) * (x1 - x0), Y = (y) => y0 - ((y - ymin) / (ymax - ymin)) * (y0 - y1);
    s.add(f.arrow(x0, y0, x1 + 6, y0), f.arrow(x0, y0, x0, y1 - 10));
    s.add(f.text(x1, y0 + 28, o.eksen[0], { size: 11, cls: "mut", a: "end" }), f.text(x0 + 6, y1 - 12, o.eksen[1], { size: 11, cls: "mut", a: "start" }));
    if (o.dogru) { const [m, n] = o.dogru, xa = 0, xb = xmax / 1.05, ya = Math.max(ymin, Math.min(ymax, m * xa + n)), yb = Math.max(ymin, Math.min(ymax, m * xb + n)); const xa2 = m !== 0 ? (ya - n) / m : xa, xb2 = m !== 0 ? (yb - n) / m : xb; s.add(f.line(X(xa2), Y(ya), X(xb2), Y(yb), "ln")); }
    if (o.ort) { const [mx, my] = o.ort; s.add(f.line(X(mx), y0, X(mx), y1, "dash"), f.line(x0, Y(my), x1, Y(my), "dash")); s.add(f.text(X(mx) + 4, y1 - 2, "x̄", { size: 12, a: "start", halo: true }), f.text(x1 - 4, Y(my) - 6, "ȳ", { size: 12, a: "end", halo: true })); ["I", "II", "III", "IV"].forEach((r, i) => s.add(f.text(i === 0 || i === 3 ? x1 - 10 : x0 + 14, i < 2 ? y1 + 4 : y0 - 6, r, { size: 12, cls: "b", halo: true }))); }
    pts.forEach(([x, y]) => s.add(f.circle(X(x), Y(y), 3.4, "obj")));
    (o.isaret || []).forEach(([x, y, ad]) => { s.add(f.dot(X(x), Y(y), 3.6), f.text(X(x) + 7, Y(y) - 7, ad + "(" + x + ", " + y + ")", { size: 11, a: "start", halo: true })); });
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // eğilim doğrusu çevresinde, verilen sapmalarla 7 nokta
  const etraf = (m, n, xs, sap) => xs.map((x, i) => [x, Math.round((m * x + n + sap[i % sap.length]) * 10) / 10]);
  // bölgelere göre sayım: her bölgeye istenen sayıda nokta (belirlenimci yerleşim)
  const bolgeNokta = (sayi, mx, my) => {
    const out = [], ofs = [[0.25, 0.3], [0.6, 0.15], [0.45, 0.65], [0.8, 0.5], [0.15, 0.8], [0.7, 0.85], [0.35, 0.05], [0.9, 0.2], [0.55, 0.4], [0.05, 0.55], [0.3, 0.9], [0.75, 0.7]];
    const kutu = [[mx, my, 2 * mx, 2 * my], [0, my, mx, 2 * my], [0, 0, mx, my], [mx, 0, 2 * mx, my]];
    sayi.forEach((k, b) => { const [ax, ay, bx, by] = kutu[b]; for (let i = 0; i < k; i++) { const [u, w] = ofs[(i + 3 * b) % ofs.length]; out.push([ax + (bx - ax) * (0.22 + 0.6 * u), ay + (by - ay) * (0.2 + 0.6 * w)]); } });
    return out;
  };
  const tablo = (f, satirlar, o) => {
    const s = f.svg(310, 40 + 30 * satirlar.length + (o.not ? 26 : 0)), cw = 270 / satirlar[0].length;
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 20 + j * cw, y = 20 + i * 30; s.add(f.rect(x, y, cw, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + cw / 2, y + 20, String(h), { size: 13, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (o.not) s.add(f.text(155, 40 + 30 * satirlar.length + 10, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const fonkGrafik = (f, pts, o) => {
    const s = f.svg(300, 236), X = (x) => 40 + x * 36, Y = (y) => 200 - y * 26;
    for (let i = 0; i <= 7; i++) s.add(f.line(X(i), Y(0), X(i), Y(7), "grid")), s.add(f.line(X(0), Y(i), X(7), Y(i), "grid"));
    s.add(f.arrow(X(0), Y(0), X(7) + 14, Y(0)), f.arrow(X(0), Y(0), X(0), Y(7) - 10), f.text(X(7) + 12, Y(0) + 14, "x", { cls: "mut" }), f.text(X(0) - 10, Y(7) - 6, "y", { cls: "mut" }));
    for (let i = 1; i <= 6; i++) s.add(f.text(X(i), Y(0) + 15, String(i), { size: 11 }), f.text(X(0) - 9, Y(i) + 4, String(i), { size: 11, a: "end" }));
    s.add(f.polyline(pts.map(([x, y]) => [X(x), Y(y)]), "plot"));
    s.add(f.text(X(pts[1][0]) + 8, Y(pts[1][1]) - 8, "f", { size: 13, cls: "b", a: "start", halo: true }));
    if (o.not) s.add(f.text(150, 230, o.not, { size: 12, cls: "mut" }));
    return s;
  };

  const SAP = [1.5, -2, 0.8, -1.2, 2.2, -0.6, -1.8];
  const SEKIL = {
    "mat-11-egilim-tahmin": [
      (v, f) => serpme(f, etraf(v.m, v.n, [1, 2, 3, 4, 5, 6, 7].map((i) => (i * (v.x2 + 1)) / 7), SAP), { dogru: [v.m, v.n], isaret: [[v.x1, v.y1, "P"], [v.x2, v.y2, "Q"]], eksen: [L(f, "çalışma süresi (saat)", "study time (h)", "Lernzeit (h)"), L(f, "puan", "score", "Punkte")] }),
      (v, f) => serpme(f, etraf(v.m, v.n, [1, 2, 3, 4, 5, 6, 7].map((i) => (i * (v.x2 + 1)) / 7), SAP), { dogru: [v.m, v.n], isaret: [[v.x1, v.y1, "P"], [v.x2, v.y2, "Q"]], eksen: [L(f, "sıcaklık (°C)", "temperature (°C)", "Temperatur (°C)"), L(f, "satış", "sales", "Verkauf")] }),
      (v, f) => serpme(f, etraf(v.m, v.n, [1, 2, 3, 4, 5, 6].map((i) => (i * (v.x2 + 1)) / 7), SAP), { dogru: [v.m, v.n], isaret: [[v.x1, v.y1, "P"], [v.x2, v.y2, "Q"], [v.xr, v.yr, "R"]], eksen: [L(f, "yaş (ay)", "age (months)", "Alter (Monate)"), L(f, "boy (cm)", "height (cm)", "Höhe (cm)")] }),
      (v, f) => serpme(f, etraf(-v.m, v.n, [1, 2, 3, 4, 5, 6, 7].map((i) => (i * (v.x2 + 1)) / 7), SAP), { dogru: [-v.m, v.n], isaret: [[v.x1, v.y1, "P"], [v.x2, v.y2, "Q"]], eksen: [L(f, "ekran süresi (saat)", "screen time (h)", "Bildschirmzeit (h)"), L(f, "uyku (×10 dk)", "sleep (×10 min)", "Schlaf (×10 min)")] }),
      (v, f) => serpme(f, etraf(v.m, v.n, [1, 2, 3, 4, 5, 6, 7].map((i) => (i * (v.x2 + 1)) / 7), SAP), { dogru: [v.m, v.n], isaret: [[v.x1, v.y1, "P"], [v.x2, v.y2, "Q"]], eksen: [L(f, "reklam (bin TL)", "advertising (thousand TL)", "Werbung (Tsd. TL)"), L(f, "ziyaretçi (yüz)", "visitors (hundreds)", "Besucher (Hundert)")] }),
    ],
    "mat-11-bolge-sayim": [
      (v, f) => serpme(f, bolgeNokta([v.a, v.b, v.c, v.d], 5, 5), { ort: [5, 5], eksen: ["x", "y"], not: L(f, "20 nokta", "20 points", "20 Punkte") }),
      (v, f) => serpme(f, bolgeNokta([v.a, v.b, v.c, v.d], 5, 5), { ort: [5, 5], eksen: ["x", "y"] }),
      (v, f) => serpme(f, bolgeNokta([v.a, v.b, v.c, v.d], 5, 5), { ort: [5, 5], eksen: [L(f, "yaş", "age", "Alter"), L(f, "fiyat", "price", "Preis")], not: L(f, "20 araç", "20 cars", "20 Autos") }),
      (v, f) => serpme(f, bolgeNokta([v.a, v.b, v.c, 0], 5, 5), { ort: [5, 5], eksen: ["x", "y"], not: L(f, "IV. bölgedeki noktalar silinmiştir", "points in region IV are erased", "Punkte im Bereich IV sind gelöscht") }),
      (v, f) => tablo(f, [["x", v.p1, v.p2, v.p3, v.p4, v.p5], ["y", v.q1, v.q2, v.q3, v.q4, v.q5]], { not: L(f, "x̄ + ȳ = ?", "x̄ + ȳ = ?", "x̄ + ȳ = ?") }),
    ],
    "mat-11-bileske-tablo": [
      (v, f) => tablo(f, [["x", 1, 2, 3, 4, 5, 6], ["f(x)", v.f1, v.f2, v.f3, v.f4, v.f5, v.f6], ["g(x)", v.g1, v.g2, v.g3, v.g4, v.g5, v.g6]], {}),
      (v, f) => tablo(f, [["f(x)", "x − " + v.d], ["g(x)", v.k + " · x"]], { not: L(f, "önce indirim, sonra çevirme", "discount first, then convert", "erst Rabatt, dann umrechnen") }),
      (v, f) => fonkGrafik(f, [[0, v.y0], [3, v.y3], [6, v.y6]], { not: "g(x) = x + " + v.c }),
      (v, f) => tablo(f, [["x", 1, 2, 3, 4, 5, 6], ["f(x)", v.f1, v.f2, v.f3, v.f4, v.f5, v.f6]], {}),
      (v, f) => tablo(f, [["x", 1, 2, 3, 4], ["g(x)", v.g1, v.g2, v.g3, v.g4]], { not: "f(x) = " + v.k + "x + " + v.b }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Eğilim doğrusuyla tahmin ----------
  const DOG = { x1: { min: 2, max: 5 }, dx: { min: 2, max: 5 }, x2: "x1 + dx", m: { min: 2, max: 8 }, n: { min: 5, max: 30 }, y1: "m * x1 + n", y2: "m * x2 + n" };
  add({
    id: "mat-11-egilim-tahmin", topic: "mat-veri", level: 2,
    ...K({ ...DOG, e: { min: 1, max: 4 }, x0: "x2 + e", x: "m * x0 + n", d1: "m * x0", d2: "y2 + e", d3: "x + m", d4: "x - m" }, [],
      T("Bir sınıftaki öğrencilerin haftalık çalışma süreleri (saat) ile deneme puanları serpme diyagramında gösterilmiş ve eğilim doğrusu çizilmiştir. Doğru P({x1}, {y1}) ve Q({x2}, {y2}) noktalarından geçmektedir (şekil). Eğilim doğrusuna göre haftada {x0} saat çalışan bir öğrencinin puanı kaç olarak tahmin edilir?",
        "A scatter plot shows the weekly study time (hours) and test scores of the students in a class, with a trend line through P({x1}, {y1}) and Q({x2}, {y2}) (figure). Using the trend line, what score is predicted for a student who studies {x0} hours a week?",
        "Ein Streudiagramm zeigt die wöchentliche Lernzeit (Stunden) und Testpunkte einer Klasse mit einer Trendgeraden durch P({x1}, {y1}) und Q({x2}, {y2}) (Abbildung). Welche Punktzahl sagt die Gerade für eine Person voraus, die {x0} Stunden pro Woche lernt?"),
      S(["Doğrunun eğimi = ({y2} − {y1}) / ({x2} − {x1}) = {m}.", "Doğru: y = {y1} + {m} · (x − {x1}).", "x = {x0} için y = {y1} + {m} · {=x0-x1} = {x}."],
        ["Slope = ({y2} − {y1}) / ({x2} − {x1}) = {m}.", "Line: y = {y1} + {m} · (x − {x1}).", "For x = {x0}: y = {y1} + {m} · {=x0-x1} = {x}."],
        ["Steigung = ({y2} − {y1}) / ({x2} − {x1}) = {m}.", "Gerade: y = {y1} + {m} · (x − {x1}).", "Für x = {x0}: y = {y1} + {m} · {=x0-x1} = {x}."])),
    // Kurgular: tahmin, eğimin anlamı, gerçek değerle tahmin farkı, azalan ilişkide tahmin, hedef değer için x
    scenarios: [
      {},
      K({ ...DOG, x: "m", d1: "m + 1", d2: "y2 - y1", d3: "n", d4: "2 * m" }, [],
        T("Bir dondurmacının günlük satışları ile o günkü hava sıcaklığı serpme diyagramında gösterilmiş ve eğilim doğrusu çizilmiştir. Doğru P({x1}, {y1}) ve Q({x2}, {y2}) noktalarından geçmektedir (şekil). Eğilim doğrusuna göre sıcaklık 1 °C arttığında satışın kaç adet artması beklenir?",
          "An ice-cream seller's daily sales and that day's temperature are shown in a scatter plot with a trend line through P({x1}, {y1}) and Q({x2}, {y2}) (figure). According to the line, by how many units are sales expected to rise when the temperature goes up by 1 °C?",
          "Die Tagesverkäufe eines Eisverkäufers und die Temperatur sind in einem Streudiagramm mit Trendgerade durch P({x1}, {y1}) und Q({x2}, {y2}) dargestellt (Abbildung). Um wie viele Stück steigen die Verkäufe laut Gerade, wenn die Temperatur um 1 °C steigt?"),
        S(["Eğilim doğrusunun eğimi, x bir birim arttığında y'deki ortalama değişimdir.", "Eğim = ({y2} − {y1}) / ({x2} − {x1}) = {=y2-y1} / {dx}.", "Satışın {x} adet artması beklenir."],
          ["The slope of the trend line is the average change in y when x rises by one unit.", "Slope = ({y2} − {y1}) / ({x2} − {x1}) = {=y2-y1} / {dx}.", "Sales are expected to rise by {x}."],
          ["Die Steigung der Trendgeraden ist die mittlere Änderung von y, wenn x um eins steigt.", "Steigung = ({y2} − {y1}) / ({x2} − {x1}) = {=y2-y1} / {dx}.", "Die Verkäufe steigen um {x} Stück."])),
      K({ ...DOG, r: { min: 2, max: 9 }, xr: "x2 + 1", yr: "m * xr + n + r", x: "r", d1: "r + m", d2: "m * xr + n", d3: "2 * r", d4: "r + 1" }, [],
        T("Bir fidanlıktaki fidanların yaşları (ay) ile boyları (cm) serpme diyagramında gösterilmiş; eğilim doğrusu P({x1}, {y1}) ve Q({x2}, {y2}) noktalarından geçmektedir (şekil). R({xr}, {yr}) fidanının gerçek boyu, eğilim doğrusunun tahmininden kaç cm fazladır?",
          "The ages (months) and heights (cm) of seedlings in a nursery are shown in a scatter plot; the trend line passes through P({x1}, {y1}) and Q({x2}, {y2}) (figure). By how many cm is the real height of seedling R({xr}, {yr}) above the trend-line prediction?",
          "Alter (Monate) und Höhe (cm) der Setzlinge einer Baumschule sind in einem Streudiagramm dargestellt; die Trendgerade geht durch P({x1}, {y1}) und Q({x2}, {y2}) (Abbildung). Um wie viele cm liegt die echte Höhe des Setzlings R({xr}, {yr}) über der Vorhersage der Geraden?"),
        S(["Eğim ({y2} − {y1}) / ({x2} − {x1}) = {m}; doğru y = {m}x + {n}.", "x = {xr} için tahmin: {m} · {xr} + {n} = {=m*xr+n} cm.", "Fark = {yr} − {=m*xr+n} = {x} cm."],
          ["Slope ({y2} − {y1}) / ({x2} − {x1}) = {m}; the line is y = {m}x + {n}.", "Prediction for x = {xr}: {m} · {xr} + {n} = {=m*xr+n} cm.", "Difference = {yr} − {=m*xr+n} = {x} cm."],
          ["Steigung ({y2} − {y1}) / ({x2} − {x1}) = {m}; Gerade y = {m}x + {n}.", "Vorhersage für x = {xr}: {m} · {xr} + {n} = {=m*xr+n} cm.", "Differenz = {yr} − {=m*xr+n} = {x} cm."]), { unit: "cm" }),
      K({ x1: { min: 1, max: 3 }, dx: { min: 2, max: 3 }, x2: "x1 + dx", m: { min: 2, max: 6 }, n: { min: 40, max: 70 }, y1: "n - m * x1", y2: "n - m * x2", e: { min: 1, max: 3 }, x0: "x2 + e", x: "n - m * x0", d1: "n - m * x2", d2: "x + m", d3: "m * x0", d4: "x - m" }, ["x - m > 0"],
        T("Gençlerin günlük ekran süreleri (saat) ile gece uyku süreleri (×10 dakika) serpme diyagramında gösterilmiş; eğilim doğrusu P({x1}, {y1}) ve Q({x2}, {y2}) noktalarından geçmektedir (şekil). Eğilim doğrusuna göre günde {x0} saat ekran başında kalan bir gencin uyku süresi kaç tane 10 dakika olarak tahmin edilir?",
          "Young people's daily screen time (hours) and night sleep (×10 minutes) are shown in a scatter plot; the trend line passes through P({x1}, {y1}) and Q({x2}, {y2}) (figure). Using the line, how many 10-minute units of sleep are predicted for someone with {x0} hours of screen time a day?",
          "Tägliche Bildschirmzeit (Stunden) und Nachtschlaf (×10 Minuten) junger Leute sind in einem Streudiagramm dargestellt; die Trendgerade geht durch P({x1}, {y1}) und Q({x2}, {y2}) (Abbildung). Wie viele 10-Minuten-Einheiten Schlaf sagt die Gerade bei {x0} Stunden Bildschirmzeit voraus?"),
        S(["Eğim ({y2} − {y1}) / ({x2} − {x1}) = −{m}; ilişki azalan yönlüdür.", "Doğru: y = {y2} − {m} · (x − {x2}).", "x = {x0} için y = {y2} − {m} · {e} = {x}."],
          ["Slope ({y2} − {y1}) / ({x2} − {x1}) = −{m}; the relationship is decreasing.", "Line: y = {y2} − {m} · (x − {x2}).", "For x = {x0}: y = {y2} − {m} · {e} = {x}."],
          ["Steigung ({y2} − {y1}) / ({x2} − {x1}) = −{m}; der Zusammenhang ist fallend.", "Gerade: y = {y2} − {m} · (x − {x2}).", "Für x = {x0}: y = {y2} − {m} · {e} = {x}."])),
      K({ ...DOG, e: { min: 1, max: 6 }, xt: "x2 + e", yt: "m * xt + n", x: "xt", d1: "xt + 1", d2: "e", d3: "x2", d4: "xt + 2" }, [],
        T("Bir müzenin reklam harcaması (bin TL) ile ziyaretçi sayısı (yüz kişi) serpme diyagramında gösterilmiş; eğilim doğrusu P({x1}, {y1}) ve Q({x2}, {y2}) noktalarından geçmektedir (şekil). Eğilim doğrusuna göre ziyaretçi sayısının {yt} yüz kişi olması için reklama kaç bin TL harcanmalıdır?",
          "A museum's advertising spend (thousand TL) and visitors (hundreds) are shown in a scatter plot; the trend line passes through P({x1}, {y1}) and Q({x2}, {y2}) (figure). By the line, how many thousand TL should be spent to reach {yt} hundred visitors?",
          "Werbeausgaben (Tsd. TL) und Besucherzahlen (Hundert) eines Museums sind in einem Streudiagramm dargestellt; die Trendgerade geht durch P({x1}, {y1}) und Q({x2}, {y2}) (Abbildung). Wie viele Tsd. TL müssen laut Gerade ausgegeben werden, um {yt} Hundert Besucher zu erreichen?"),
        S(["Eğim ({y2} − {y1}) / ({x2} − {x1}) = {m}; doğru y = {m}x + {n}.", "{m}x + {n} = {yt} ⇒ {m}x = {=yt-n}.", "x = {x} bin TL."],
          ["Slope ({y2} − {y1}) / ({x2} − {x1}) = {m}; the line is y = {m}x + {n}.", "{m}x + {n} = {yt} ⇒ {m}x = {=yt-n}.", "x = {x} thousand TL."],
          ["Steigung ({y2} − {y1}) / ({x2} − {x1}) = {m}; Gerade y = {m}x + {n}.", "{m}x + {n} = {yt} ⇒ {m}x = {=yt-n}.", "x = {x} Tsd. TL."])),
    ],
  });

  // ---------- 2) Bölgelere göre sayım ----------
  add({
    id: "mat-11-bolge-sayim", topic: "mat-veri", level: 2,
    ...K({ a: { min: 4, max: 8 }, c: { min: 4, max: 8 }, b: { min: 1, max: 4 }, d: "20 - a - b - c", x: "5 * (a + c)", d1: "5 * (b + d)", d2: "a + c", d3: "5 * a", d4: "5 * (a + c) - 10" }, ["d >= 1", "d <= 5"],
      T("Bir serpme diyagramındaki 20 nokta, x̄ ve ȳ ortalama çizgileriyle dört bölgeye ayrılmıştır (şekil). I ve III. bölgelerdeki noktalar, iki değişkenin birlikte artıp birlikte azaldığını gösterir. Noktaların yüzde kaçı I veya III. bölgededir?",
        "The 20 points of a scatter plot are split into four regions by the mean lines x̄ and ȳ (figure). Points in regions I and III show the two variables rising and falling together. What percent of the points lie in region I or III?",
        "Die 20 Punkte eines Streudiagramms werden durch die Mittelwertlinien x̄ und ȳ in vier Bereiche geteilt (Abbildung). Punkte in den Bereichen I und III zeigen, dass beide Größen gemeinsam steigen und fallen. Wie viel Prozent der Punkte liegen in Bereich I oder III?"),
      S(["Şekilde I. bölgede {a}, III. bölgede {c} nokta vardır.", "I ve III. bölgelerde toplam {=a+c} nokta bulunur.", "{=a+c} / 20 = %{x}."],
        ["The figure shows {a} points in region I and {c} in region III.", "Regions I and III hold {=a+c} points in total.", "{=a+c} / 20 = {x}%."],
        ["Die Abbildung zeigt {a} Punkte in Bereich I und {c} in Bereich III.", "Die Bereiche I und III enthalten zusammen {=a+c} Punkte.", "{=a+c} / 20 = {x} %."]), { unit: "%" }),
    // Kurgular: I ve III. bölgelerin yüzdesi, bölgeler arası fark, azalan ilişkide II ve IV. bölgelerin yüzdesi, sayım oranından eksik sayı, tablodan ortalama noktası
    scenarios: [
      {},
      K({ a: { min: 3, max: 8 }, c: { min: 3, max: 8 }, b: { min: 1, max: 4 }, d: { min: 1, max: 4 }, x: "a + c - b - d", d1: "a + b + c + d", d2: "a + c", d3: "b + d", d4: "a + c - b - d + 2" }, ["a + c > b + d"],
        T("Şekildeki serpme diyagramı x̄ ve ȳ çizgileriyle dört bölgeye ayrılmıştır. I ve III. bölgelerdeki nokta sayısı, II ve IV. bölgelerdeki nokta sayısından kaç fazladır?",
          "The scatter plot in the figure is split into four regions by the lines x̄ and ȳ. How many more points are in regions I and III than in regions II and IV?",
          "Das Streudiagramm der Abbildung ist durch die Linien x̄ und ȳ in vier Bereiche geteilt. Um wie viele Punkte liegen in den Bereichen I und III mehr als in II und IV?"),
        S(["Sayım: I. bölge {a}, II. bölge {b}, III. bölge {c}, IV. bölge {d}.", "I + III = {=a+c}, II + IV = {=b+d}.", "Fark = {=a+c} − {=b+d} = {x}; fark pozitif olduğundan ilişki artan yönlüdür."],
          ["Count: region I {a}, II {b}, III {c}, IV {d}.", "I + III = {=a+c}, II + IV = {=b+d}.", "Difference = {=a+c} − {=b+d} = {x}; it is positive, so the relationship is increasing."],
          ["Zählung: Bereich I {a}, II {b}, III {c}, IV {d}.", "I + III = {=a+c}, II + IV = {=b+d}.", "Differenz = {=a+c} − {=b+d} = {x}; positiv, also steigender Zusammenhang."])),
      K({ b: { min: 4, max: 8 }, d: { min: 4, max: 8 }, a: { min: 1, max: 4 }, c: "20 - a - b - d", x: "5 * (b + d)", d1: "5 * (a + c)", d2: "b + d", d3: "5 * b", d4: "5 * (b + d) + 10" }, ["c >= 1", "c <= 4"],
        T("Bir ilan sitesindeki 20 aracın yaşı ile fiyatı serpme diyagramında gösterilmiş ve x̄, ȳ çizgileriyle dört bölgeye ayrılmıştır (şekil). Araçlar eskidikçe fiyatın düştüğünü gösteren II ve IV. bölgelerde noktaların yüzde kaçı vardır?",
          "The ages and prices of 20 cars on a listing site are shown in a scatter plot split into four regions by the lines x̄ and ȳ (figure). What percent of the points lie in regions II and IV, which show prices falling as cars get older?",
          "Alter und Preis von 20 Autos eines Inseratportals sind in einem Streudiagramm dargestellt, das die Linien x̄ und ȳ in vier Bereiche teilen (Abbildung). Wie viel Prozent der Punkte liegen in den Bereichen II und IV, die sinkende Preise bei älteren Autos zeigen?"),
        S(["Şekilde II. bölgede {b}, IV. bölgede {d} nokta vardır.", "II ve IV. bölgelerde toplam {=b+d} nokta bulunur.", "{=b+d} / 20 = %{x}; ilişki azalan yönlüdür."],
          ["The figure shows {b} points in region II and {d} in region IV.", "Regions II and IV hold {=b+d} points in total.", "{=b+d} / 20 = {x}%; the relationship is decreasing."],
          ["Die Abbildung zeigt {b} Punkte in Bereich II und {d} in Bereich IV.", "Die Bereiche II und IV enthalten zusammen {=b+d} Punkte.", "{=b+d} / 20 = {x} %; der Zusammenhang ist fallend."]), { unit: "%" }),
      K({ b: { min: 1, max: 3 }, d: { min: 1, max: 4 }, r: { min: 2, max: 4 }, a: { min: 2, max: 9 }, c: "r * (b + d) - a", x: "d", d1: "d + 1", d2: "r * (b + d)", d3: "b + d", d4: "d + 2" }, ["c >= 1", "c <= 9"],
        T("Şekildeki serpme diyagramı x̄ ve ȳ çizgileriyle dört bölgeye ayrılmıştır; IV. bölgedeki noktalar silinmiştir. (I ve III. bölgelerdeki nokta sayısı) ÷ (II ve IV. bölgelerdeki nokta sayısı) oranı {r} olduğuna göre IV. bölgede kaç nokta vardır?",
          "The scatter plot in the figure is split into four regions by the lines x̄ and ȳ; the points in region IV are erased. The ratio (points in I and III) ÷ (points in II and IV) is {r}. How many points are in region IV?",
          "Das Streudiagramm der Abbildung ist durch die Linien x̄ und ȳ in vier Bereiche geteilt; die Punkte in Bereich IV sind gelöscht. Das Verhältnis (Punkte in I und III) ÷ (Punkte in II und IV) ist {r}. Wie viele Punkte liegen in Bereich IV?"),
        S(["Şekilden I. bölgede {a}, III. bölgede {c}, II. bölgede {b} nokta sayılır; I + III = {=a+c}.", "{=a+c} ÷ ({b} + IV) = {r} ⇒ {b} + IV = {=b+d}.", "IV. bölgede {x} nokta vardır."],
          ["From the figure: {a} points in region I, {c} in III, {b} in II; I + III = {=a+c}.", "{=a+c} ÷ ({b} + IV) = {r} ⇒ {b} + IV = {=b+d}.", "Region IV has {x} points."],
          ["Aus der Abbildung: {a} Punkte in Bereich I, {c} in III, {b} in II; I + III = {=a+c}.", "{=a+c} ÷ ({b} + IV) = {r} ⇒ {b} + IV = {=b+d}.", "Bereich IV hat {x} Punkte."])),
      K({ mx: { min: 3, max: 9 }, my: { min: 10, max: 40 }, p1: { min: 1, max: 15 }, p2: { min: 1, max: 15 }, p3: { min: 1, max: 15 }, p4: { min: 1, max: 15 }, p5: "5 * mx - p1 - p2 - p3 - p4", q1: { min: 5, max: 50 }, q2: { min: 5, max: 50 }, q3: { min: 5, max: 50 }, q4: { min: 5, max: 50 }, q5: "5 * my - q1 - q2 - q3 - q4", x: "mx + my", d1: "mx + my + 1", d2: "5 * (mx + my)", d3: "my - mx", d4: "mx + my - 2" }, ["p5 >= 1", "p5 <= 20", "q5 >= 5", "q5 <= 60"],
        T("Tabloda beş gözlemin x ve y değerleri verilmiştir. Bu veriler için serpme diyagramı bölgelere ayrılırken x = x̄ ve y = ȳ ortalama çizgileri kullanılacaktır. x̄ + ȳ kaçtır?",
          "The table gives the x and y values of five observations. To split their scatter plot into regions, the mean lines x = x̄ and y = ȳ will be used. What is x̄ + ȳ?",
          "Die Tabelle zeigt die x- und y-Werte von fünf Beobachtungen. Zur Einteilung des Streudiagramms werden die Mittelwertlinien x = x̄ und y = ȳ verwendet. Wie groß ist x̄ + ȳ?"),
        S(["x̄ = ({p1} + {p2} + {p3} + {p4} + {p5}) / 5 = {=5*mx} / 5 = {mx}.", "ȳ = ({q1} + {q2} + {q3} + {q4} + {q5}) / 5 = {=5*my} / 5 = {my}.", "x̄ + ȳ = {x}."],
          ["x̄ = ({p1} + {p2} + {p3} + {p4} + {p5}) / 5 = {=5*mx} / 5 = {mx}.", "ȳ = ({q1} + {q2} + {q3} + {q4} + {q5}) / 5 = {=5*my} / 5 = {my}.", "x̄ + ȳ = {x}."],
          ["x̄ = ({p1} + {p2} + {p3} + {p4} + {p5}) / 5 = {=5*mx} / 5 = {mx}.", "ȳ = ({q1} + {q2} + {q3} + {q4} + {q5}) / 5 = {=5*my} / 5 = {my}.", "x̄ + ȳ = {x}."])),
    ],
  });

  // ---------- 3) Tablodan ve kuraldan bileşke ----------
  const TB = { f1: { min: 1, max: 6 }, f2: { min: 1, max: 6 }, f3: { min: 1, max: 6 }, f4: { min: 1, max: 6 }, f5: { min: 1, max: 6 }, f6: { min: 1, max: 6 } };
  const TG = { g1: { min: 1, max: 6 }, g2: { min: 1, max: 6 }, g3: { min: 1, max: 6 }, g4: { min: 1, max: 6 }, g5: { min: 1, max: 6 }, g6: { min: 1, max: 6 } };
  const FF = (u) => `pick(${u}, f1, f2, f3, f4, f5, f6)`, GG = (u) => `pick(${u}, g1, g2, g3, g4, g5, g6)`;
  add({
    id: "mat-11-bileske-tablo", topic: "mat-fonksiyon", level: 2,
    ...K({ ...TB, ...TG, a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: `${FF(GG("a"))} + ${GG(FF("b"))}`, d1: `${FF("a")} + ${GG("b")}`, d2: `${GG(FF("a"))} + ${FF(GG("b"))}`, d3: `${FF(GG("a"))} + ${GG("b")}`, d4: `${FF("a")} + ${GG(FF("b"))}` }, ["a != b"],
      T("Tabloda f ve g fonksiyonlarının bazı değerleri verilmiştir. (f∘g)({a}) + (g∘f)({b}) toplamı kaçtır?",
        "The table gives some values of the functions f and g. What is (f∘g)({a}) + (g∘f)({b})?",
        "Die Tabelle gibt einige Werte der Funktionen f und g an. Wie groß ist (f∘g)({a}) + (g∘f)({b})?"),
      S(["(f∘g)({a}) = f(g({a})): tablodan g({a}) = {=" + GG("a") + "}, f({=" + GG("a") + "}) = {=" + FF(GG("a")) + "}.", "(g∘f)({b}) = g(f({b})): f({b}) = {=" + FF("b") + "}, g({=" + FF("b") + "}) = {=" + GG(FF("b")) + "}.", "Toplam = {=" + FF(GG("a")) + "} + {=" + GG(FF("b")) + "} = {x}."],
        ["(f∘g)({a}) = f(g({a})): from the table g({a}) = {=" + GG("a") + "}, f({=" + GG("a") + "}) = {=" + FF(GG("a")) + "}.", "(g∘f)({b}) = g(f({b})): f({b}) = {=" + FF("b") + "}, g({=" + FF("b") + "}) = {=" + GG(FF("b")) + "}.", "Sum = {=" + FF(GG("a")) + "} + {=" + GG(FF("b")) + "} = {x}."],
        ["(f∘g)({a}) = f(g({a})): aus der Tabelle g({a}) = {=" + GG("a") + "}, f({=" + GG("a") + "}) = {=" + FF(GG("a")) + "}.", "(g∘f)({b}) = g(f({b})): f({b}) = {=" + FF("b") + "}, g({=" + FF("b") + "}) = {=" + GG(FF("b")) + "}.", "Summe = {=" + FF(GG("a")) + "} + {=" + GG(FF("b")) + "} = {x}."])),
    // Kurgular: tablodan iki bileşke, indirim ve çevirme sırası, grafikten bileşke, f∘f, doğrusal fonksiyonun tersiyle bileşke
    scenarios: [
      {},
      K({ p: { min: 50, max: 500 }, d: { min: 5, max: 50 }, k: { min: 2, max: 9 }, x: "d * (k - 1)", d1: "d * k", d2: "k * (p - d)", d3: "k * p - d", d4: "d" }, ["p > d"],
        T("Bir oyun mağazasında f(x) = x − {d} kuralı fiyata uygulanan indirimi, g(x) = {k}x kuralı ise TL tutarını oyun puanına çevirmeyi gösteriyor (şekil). Fiyatı {p} TL olan bir ürün için (f∘g)({p}) − (g∘f)({p}) farkı kaçtır?",
          "In a game shop, f(x) = x − {d} applies a discount to a price and g(x) = {k}x converts a TL amount into game points (figure). For an item priced {p} TL, what is (f∘g)({p}) − (g∘f)({p})?",
          "In einem Spieleladen beschreibt f(x) = x − {d} einen Rabatt auf den Preis und g(x) = {k}x die Umrechnung eines TL-Betrags in Spielpunkte (Abbildung). Wie groß ist für einen Artikel zu {p} TL die Differenz (f∘g)({p}) − (g∘f)({p})?"),
        S(["(f∘g)({p}) = f({k} · {p}) = {=k*p} − {d} = {=k*p-d}.", "(g∘f)({p}) = g({p} − {d}) = {k} · {=p-d} = {=k*(p-d)}.", "Fark = {=k*p-d} − {=k*(p-d)} = {x}; işlemlerin sırası sonucu değiştirir."],
          ["(f∘g)({p}) = f({k} · {p}) = {=k*p} − {d} = {=k*p-d}.", "(g∘f)({p}) = g({p} − {d}) = {k} · {=p-d} = {=k*(p-d)}.", "Difference = {=k*p-d} − {=k*(p-d)} = {x}; the order of the steps matters."],
          ["(f∘g)({p}) = f({k} · {p}) = {=k*p} − {d} = {=k*p-d}.", "(g∘f)({p}) = g({p} − {d}) = {k} · {=p-d} = {=k*(p-d)}.", "Differenz = {=k*p-d} − {=k*(p-d)} = {x}; die Reihenfolge ändert das Ergebnis."])),
      K({ y0: { min: 1, max: 6 }, s1: { min: -1, max: 1 }, s2: { min: -1, max: 1 }, y3: "y0 + 3 * s1", y6: "y3 + 3 * s2", c: { min: 1, max: 4 }, a: { min: 0, max: 5 }, b: { min: 0, max: 6 }, t: "a + c",
           fa: "if(t <= 3, y0 + s1 * t, y3 + s2 * (t - 3))", fb: "if(b <= 3, y0 + s1 * b, y3 + s2 * (b - 3))", fa0: "if(a <= 3, y0 + s1 * a, y3 + s2 * (a - 3))",
           x: "fa + fb + c", d1: "fa0 + c + fb", d2: "fa + fb", d3: "fa + fb + c + 1", d4: "t + fb + c" }, ["t <= 6", "y3 >= 0", "y3 <= 6", "y6 >= 0", "y6 <= 6"],
        T("Şekilde [0, 6] aralığında tanımlı f fonksiyonunun grafiği verilmiştir; g(x) = x + {c} olarak tanımlanıyor. (f∘g)({a}) + (g∘f)({b}) toplamı kaçtır?",
          "The figure shows the graph of f defined on [0, 6], and g(x) = x + {c}. What is (f∘g)({a}) + (g∘f)({b})?",
          "Die Abbildung zeigt den Graphen von f auf [0, 6], und g(x) = x + {c}. Wie groß ist (f∘g)({a}) + (g∘f)({b})?"),
        S(["(f∘g)({a}) = f({a} + {c}) = f({t}); grafikten f({t}) = {fa}.", "(g∘f)({b}) = f({b}) + {c}; grafikten f({b}) = {fb}, sonuç {=fb+c}.", "Toplam = {fa} + {=fb+c} = {x}."],
          ["(f∘g)({a}) = f({a} + {c}) = f({t}); from the graph f({t}) = {fa}.", "(g∘f)({b}) = f({b}) + {c}; from the graph f({b}) = {fb}, giving {=fb+c}.", "Sum = {fa} + {=fb+c} = {x}."],
          ["(f∘g)({a}) = f({a} + {c}) = f({t}); laut Graph f({t}) = {fa}.", "(g∘f)({b}) = f({b}) + {c}; laut Graph f({b}) = {fb}, also {=fb+c}.", "Summe = {fa} + {=fb+c} = {x}."])),
      K({ ...TB, a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: `${FF(FF("a"))} + ${FF(FF("b"))}`, d1: `${FF("a")} + ${FF("b")}`, d2: `${FF(FF("a"))} + ${FF("b")}`, d3: `${FF("a")} + ${FF(FF("b"))}`, d4: `${FF(FF("a"))} + ${FF(FF("b"))} + 1` }, ["a != b"],
        T("Tabloda f fonksiyonunun değerleri verilmiştir. (f∘f)({a}) + (f∘f)({b}) toplamı kaçtır?",
          "The table gives the values of the function f. What is (f∘f)({a}) + (f∘f)({b})?",
          "Die Tabelle gibt die Werte der Funktion f an. Wie groß ist (f∘f)({a}) + (f∘f)({b})?"),
        S(["(f∘f)({a}) = f(f({a})) = f({=" + FF("a") + "}) = {=" + FF(FF("a")) + "}.", "(f∘f)({b}) = f(f({b})) = f({=" + FF("b") + "}) = {=" + FF(FF("b")) + "}.", "Toplam = {x}."],
          ["(f∘f)({a}) = f(f({a})) = f({=" + FF("a") + "}) = {=" + FF(FF("a")) + "}.", "(f∘f)({b}) = f(f({b})) = f({=" + FF("b") + "}) = {=" + FF(FF("b")) + "}.", "Sum = {x}."],
          ["(f∘f)({a}) = f(f({a})) = f({=" + FF("a") + "}) = {=" + FF(FF("a")) + "}.", "(f∘f)({b}) = f(f({b})) = f({=" + FF("b") + "}) = {=" + FF(FF("b")) + "}.", "Summe = {x}."])),
      K({ k: { min: 2, max: 5 }, b: { min: 1, max: 9 }, t1: { min: 1, max: 12 }, t2: { min: 1, max: 12 }, t3: { min: 1, max: 12 }, t4: { min: 1, max: 12 }, g1: "k * t1 + b", g2: "k * t2 + b", g3: "k * t3 + b", g4: "k * t4 + b", x: "t3", d1: "g3", d2: "t3 + 1", d3: "t2", d4: "t4" }, [],
        T("f(x) = {k}x + {b} fonksiyonu ve tabloda değerleri verilen g fonksiyonu için (f⁻¹∘g)(3) kaçtır?",
          "For f(x) = {k}x + {b} and the function g whose values are in the table, what is (f⁻¹∘g)(3)?",
          "Für f(x) = {k}x + {b} und die Funktion g mit den Werten aus der Tabelle: Wie groß ist (f⁻¹∘g)(3)?"),
        S(["Tablodan g(3) = {g3}.", "f⁻¹({g3}) = y demek f(y) = {g3}, yani {k}y + {b} = {g3}.", "y = ({g3} − {b}) / {k} = {x}."],
          ["From the table, g(3) = {g3}.", "f⁻¹({g3}) = y means f(y) = {g3}, so {k}y + {b} = {g3}.", "y = ({g3} − {b}) / {k} = {x}."],
          ["Aus der Tabelle: g(3) = {g3}.", "f⁻¹({g3}) = y bedeutet f(y) = {g3}, also {k}y + {b} = {g3}.", "y = ({g3} − {b}) / {k} = {x}."])),
    ],
  });
})();
