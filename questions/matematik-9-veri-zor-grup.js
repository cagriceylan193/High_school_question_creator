// MATEMATİK · 9. sınıf (Maarif MAT.9.6 istatistiksel araştırma: tek nicel değişken, histogram, merkezî eğilim ve
// yayılım ölçüleri; standart sapma formülle hesaplanmaz), zor düzey: gruplanmış veride sınıf orta değeriyle tahmin,
// ortanca sınıfı ve eksik sıklık; verilere sabit ekleme ve çarpmanın ortalama ve yayılıma etkisi; ortalama, ortanca
// ve en büyük değer koşullarından bilinmeyen veri (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-veri-zor-grup.js verileri tek tek üretip sıralar, ortalama,
// ortanca ve çeyrekleri doğrudan hesaplar; koşullu sorularda bütün olası listeleri tarar.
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
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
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
  const histogram = (f, s0, w, fr, o) => {
    const s = f.svg(310, 230), n = fr.length, mx = Math.max(...fr), bw = 230 / n, H = 150, X0 = 48, Y0 = 186, Y = (v) => Y0 - (v / mx) * H;
    s.add(f.line(X0, Y0, X0 + 240, Y0, "ln"), f.line(X0, Y0, X0, Y0 - H - 8, "ln"));
    fr.forEach((v, i) => { s.add(f.rect(X0 + i * bw, Y(v), bw, Y0 - Y(v), o && o.vurgu === i ? "liq2" : "liq"), f.rect(X0 + i * bw, Y(v), bw, Y0 - Y(v), "thin")); if (!(o && o.gizli === i)) s.add(f.text(X0 + i * bw + bw / 2, Y(v) - 6, String(v), { size: 11 })); else s.add(f.text(X0 + i * bw + bw / 2, Y(v) - 6, "a", { size: 12, cls: "b" })); });
    for (let i = 0; i < n; i++) s.add(f.text(X0 + i * bw + bw / 2, Y0 + 14, (s0 + i * w) + "–" + (s0 + (i + 1) * w - 1), { size: 10 }));
    s.add(f.text(X0 - 6, Y0 - H - 24, L(f, "sıklık", "frequency", "Häufigkeit"), { size: 10, cls: "mut", a: "start" }));
    if (o && o.not) s.add(f.text(155, 224, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const noktaGrafik = (f, veri, o) => {
    const a = Math.min(...veri), b = Math.max(...veri), say = {}, s = f.svg(310, 170), X = (v) => 30 + ((v - a) / Math.max(1, b - a)) * 250;
    veri.forEach((v) => { say[v] = (say[v] || 0) + 1; s.add(f.circle(X(v), 122 - 16 * say[v], 6, "liq2"), f.circle(X(v), 122 - 16 * say[v], 6, "thin")); });
    s.add(f.line(20, 130, 290, 130, "ln"));
    for (let v = a; v <= b; v++) s.add(f.line(X(v), 127, X(v), 133, "ln"), f.text(X(v), 146, String(v), { size: 10 }));
    if (o && o.not) s.add(f.text(155, 165, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const kartlar = (f, etiket, not) => {
    const n = etiket.length, w = Math.min(40, 270 / n - 6), s = f.svg(310, not ? 120 : 100), x0 = 155 - (n * (w + 6) - 6) / 2;
    etiket.forEach((e, i) => s.add(f.rect(x0 + i * (w + 6), 24, w, 56, "liq"), f.rect(x0 + i * (w + 6), 24, w, 56, "thin"), f.text(x0 + i * (w + 6) + w / 2, 57, String(e), { size: 13, cls: "b" })));
    if (not) s.add(f.text(155, 108, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-gruplanmis-veri": [
      (v, f) => histogram(f, v.s0, 10, [v.f1, v.f2, v.f3, v.f4, v.f5], { not: L(f, "test puanları", "test scores", "Testpunkte") }),
      (v, f) => histogram(f, v.s0, 10, [v.f1, v.f2, v.f3, v.f4, v.f5], { vurgu: 3, not: L(f, "günlük adım sayısı (yüz)", "daily steps (hundreds)", "Tagesschritte (Hunderter)") }),
      (v, f) => histogram(f, v.s0, 10, [v.f1, v.f2, v.f3, v.f4, v.f5], { not: L(f, "bekleme süresi (dakika)", "waiting time (minutes)", "Wartezeit (Minuten)") }),
      (v, f) => histogram(f, v.s0, 10, [v.f1, v.f2, v.f3, v.f4, v.f5], { gizli: 4, not: L(f, "son sınıfın sıklığı silinmiş", "frequency of last class erased", "Häufigkeit der letzten Klasse gelöscht") }),
      (v, f) => histogram(f, v.s0, 10, [v.f1, v.f2, v.f3, v.f4, v.f5], { vurgu: 2, not: L(f, "koşu süresi (saniye)", "running time (seconds)", "Laufzeit (Sekunden)") }),
    ],
    "mat-9-veri-donusum": [
      (v, f) => kutu(f, [L(f, "ortalama: " + v.m, "mean: " + v.m, "Mittelwert: " + v.m), L(f, "çeyrekler açıklığı: " + v.Q, "IQR: " + v.Q, "Quartilsabstand: " + v.Q), L(f, "her puana +" + v.k, "+" + v.k + " to every score", "+" + v.k + " für jede Punktzahl")]),
      (v, f) => kutu(f, [L(f, "çeyrekler açıklığı: " + v.Q + " cm", "IQR: " + v.Q + " cm", "Quartilsabstand: " + v.Q + " cm"), L(f, "her değer × " + v.c + ", sonra + " + v.d, "each value × " + v.c + ", then + " + v.d, "jeder Wert × " + v.c + ", dann + " + v.d)]),
      (v, f) => kutu(f, ["°F = 1,8 · °C + 32", L(f, "ortalama: " + v.C + " °C", "mean: " + v.C + " °C", "Mittelwert: " + v.C + " °C")], { not: L(f, "bir haftalık sıcaklıklar", "temperatures over a week", "Temperaturen einer Woche") }),
      (v, f) => kutu(f, [L(f, "en küçük: " + v.Lo + ", en büyük: " + v.Up, "smallest: " + v.Lo + ", largest: " + v.Up, "kleinster: " + v.Lo + ", größter: " + v.Up), L(f, "ortalama: " + v.m, "mean: " + v.m, "Mittelwert: " + v.m), L(f, "eklenen: " + (v.m - v.a) + " ve " + (v.m + v.a), "added: " + (v.m - v.a) + " and " + (v.m + v.a), "neu: " + (v.m - v.a) + " und " + (v.m + v.a))]),
      (v, f) => kutu(f, [L(f, "her değer × 2, sonra − " + v.d, "each value × 2, then − " + v.d, "jeder Wert × 2, dann − " + v.d), L(f, "yeni ortalama: " + v.Y, "new mean: " + v.Y, "neuer Mittelwert: " + v.Y)]),
    ],
    "mat-9-ortalama-kosul": [
      (v, f) => kartlar(f, ["a", "b", String(v.d), "c", "e"], L(f, "küçükten büyüğe, farklı pozitif tam sayılar", "ascending, distinct positive integers", "aufsteigend, verschiedene positive ganze Zahlen")),
      (v, f) => kartlar(f, ["a", "b", "?", "c", String(v.e)], L(f, "küçükten büyüğe, farklı pozitif tam sayılar", "ascending, distinct positive integers", "aufsteigend, verschiedene positive ganze Zahlen")),
      (v, f) => kartlar(f, ["n", "n + 2", "n + 4", "…", "n + 12"], L(f, "ardışık 7 çift sayı; toplam " + v.S, "7 consecutive even numbers; sum " + v.S, "7 aufeinanderfolgende gerade Zahlen; Summe " + v.S)),
      (v, f) => kartlar(f, [v.v1, v.v2, v.v3, v.v4, v.v5, "x"], L(f, "x en büyük veridir", "x is the largest value", "x ist der größte Wert")),
      (v, f) => kutu(f, [L(f, v.n + " veri, ortalama " + v.m, v.n + " values, mean " + v.m, v.n + " Werte, Mittelwert " + v.m), "+ y", L(f, "yeni ortalama " + (v.m + v.u), "new mean " + (v.m + v.u), "neuer Mittelwert " + (v.m + v.u))]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // Sınıf orta değerleri (10 genişlikli tam sayı sınıfları: s0–s0+9, …): m_i = s0 + 10(i − 1) + 4,5.
  const ORTA = (i) => `(s0 + ${10 * (i - 1)} + 4.5)`;
  const TOPF = "f1 * " + ORTA(1) + " + f2 * " + ORTA(2) + " + f3 * " + ORTA(3) + " + f4 * " + ORTA(4) + " + f5 * " + ORTA(5);
  const BAZ = { js: { min: 1, max: 5 }, s0: "10 * js", f1: { min: 1, max: 9 }, f2: { min: 2, max: 12 }, f3: { min: 2, max: 12 }, f4: { min: 2, max: 12 }, f5: { min: 1, max: 9 }, N: "f1 + f2 + f3 + f4 + f5" };

  // ---------- 1) Gruplanmış veri ----------
  add({
    id: "mat-9-gruplanmis-veri", topic: "mat-veri", level: 3,
    ...K({ ...BAZ, SM: TOPF, x: "SM / N", d1: "(s0 + 25 + s0 + 45) / 2", d2: "x + 5", d3: "x - 5", d4: "SM / 5 / 10" }, ["(10 * SM) % N == 0", "d1 != x"],
      T("Histogramda bir sınavda öğrencilerin aldığı puanlar 10 genişlikli sınıflarla gösterilmiştir. Her sınıftaki puanlar o sınıfın orta değerine eşit kabul edilirse puanların tahmini aritmetik ortalaması kaçtır?",
        "The histogram shows the students' test scores in classes of width 10. If every score in a class is taken to be the class midpoint, what is the estimated mean score?",
        "Das Histogramm zeigt Testpunkte in Klassen der Breite 10. Wenn man jede Punktzahl einer Klasse durch die Klassenmitte ersetzt, wie groß ist der geschätzte Mittelwert?"),
      S(["Sınıf orta değerleri {=s0+4.5:1}, {=s0+14.5:1}, {=s0+24.5:1}, {=s0+34.5:1}, {=s0+44.5:1}.", "Sıklıklarla çarpılıp toplanır: {=SM:1}; öğrenci sayısı {N}.", "Tahmini ortalama {=SM:1} / {N} = {x}."],
        ["Class midpoints {=s0+4.5:1}, {=s0+14.5:1}, {=s0+24.5:1}, {=s0+34.5:1}, {=s0+44.5:1}.", "Multiply by the frequencies and add: {=SM:1}; there are {N} students.", "Estimated mean {=SM:1} / {N} = {x}."],
        ["Klassenmitten {=s0+4.5:1}, {=s0+14.5:1}, {=s0+24.5:1}, {=s0+34.5:1}, {=s0+44.5:1}.", "Mit den Häufigkeiten multiplizieren und addieren: {=SM:1}; {N} Lernende.", "Geschätzter Mittelwert {=SM:1} / {N} = {x}."])),
    // Kurgular: sınıf orta değeriyle tahmini ortalama, belirli değerin üstündekilerin yüzdesi, ortanca sınıfının alt sınırı, tahmini ortalamadan silinmiş sıklık, sınıf içinde eşit dağılımla sayım
    scenarios: [
      {},
      K({ ...BAZ, x: "100 * (f4 + f5) / N", d1: "100 * f4 / N", d2: "100 * (f3 + f4 + f5) / N", d3: "100 - x", d4: "f4 + f5" }, ["(100 * (f4 + f5)) % N == 0", "(100 * f4) % N == 0", "(100 * (f3 + f4 + f5)) % N == 0", "d3 != x", "d4 != x"],
        T("Histogram bir grubun günlük adım sayılarını (yüz adım) göstermektedir. Günde en az {=s0+30} yüz adım atanlar grubun yüzde kaçıdır?",
          "The histogram shows a group's daily step counts (in hundreds). What percentage of the group take at least {=s0+30} hundred steps a day?",
          "Das Histogramm zeigt die täglichen Schritte einer Gruppe (in Hundert). Wie viel Prozent der Gruppe gehen täglich mindestens {=s0+30} Hundert Schritte?"),
        S(["En az {=s0+30} yüz adım: son iki sınıf, {f4} + {f5} = {=f4+f5} kişi.", "Gruptaki kişi sayısı {N}.", "{=f4+f5} / {N} = %{x}."],
          ["At least {=s0+30} hundred steps: the last two classes, {f4} + {f5} = {=f4+f5} people.", "The group has {N} people.", "{=f4+f5} / {N} = {x}%."],
          ["Mindestens {=s0+30} Hundert Schritte: die letzten zwei Klassen, {f4} + {f5} = {=f4+f5} Personen.", "Die Gruppe hat {N} Personen.", "{=f4+f5} / {N} = {x} %."])),
      K({ ...BAZ, h: "(N + 1) / 2", c1: "f1", c2: "f1 + f2", c3: "f1 + f2 + f3", c4: "f1 + f2 + f3 + f4", ix: "1 + if(c1 < h, 1, 0) + if(c2 < h, 1, 0) + if(c3 < h, 1, 0) + if(c4 < h, 1, 0)", x: "s0 + 10 * (ix - 1)", d1: "s0 + 10 * (ix % 5)", d2: "s0 + 10 * ((ix + 1) % 5)", d3: "s0 + 10 * ((ix + 2) % 5)", d4: "s0 + 10 * ((ix + 3) % 5)" }, ["N % 2 == 1"],
        T("Histogram bir sağlık merkezinde hastaların bekleme sürelerini (dakika) göstermektedir. Bekleme sürelerinin ortancası hangi sınıftadır? Bu sınıfın alt sınırını yazınız.",
          "The histogram shows patients' waiting times (minutes) at a health centre. In which class is the median waiting time? Give the lower limit of that class.",
          "Das Histogramm zeigt Wartezeiten (Minuten) in einem Gesundheitszentrum. In welcher Klasse liegt der Median? Geben Sie die untere Grenze dieser Klasse an."),
        S(["{N} veri olduğundan ortanca {=(N+1)/2}. sıradaki veridir.", "Birikimli sıklıklar: {c1}, {c2}, {c3}, {c4}, {N}.", "{=(N+1)/2}. veri {ix}. sınıftadır; alt sınır {x}."],
          ["There are {N} values, so the median is value number {=(N+1)/2}.", "Cumulative frequencies: {c1}, {c2}, {c3}, {c4}, {N}.", "Value number {=(N+1)/2} is in class {ix}; lower limit {x}."],
          ["Es gibt {N} Werte, der Median ist also der {=(N+1)/2}. Wert.", "Kumulierte Häufigkeiten: {c1}, {c2}, {c3}, {c4}, {N}.", "Der {=(N+1)/2}. Wert liegt in Klasse {ix}; untere Grenze {x}."])),
      K({ ...BAZ, SM: TOPF, M: "SM / N", S4: "f1 + f2 + f3 + f4", x: "f5", d1: "f5 + 1", d2: "f5 + 2", d3: "f4", d4: "max(1, f5 - 1)" }, ["(10 * SM) % N == 0", "d3 != x", "d3 != d1", "d3 != d2", "d4 != x", "d4 != d3"],
        T("Histogramda bir sınavın puanları gösterilmiş, son sınıfın sıklığı silinmiştir. Puanlar sınıf orta değerine eşit kabul edildiğinde tahmini ortalama {M:1} bulunmuştur. Silinen sıklık kaçtır?",
          "The histogram shows test scores, but the frequency of the last class is erased. Taking every score as its class midpoint, the estimated mean is {M:1}. What is the erased frequency?",
          "Das Histogramm zeigt Testpunkte; die Häufigkeit der letzten Klasse ist gelöscht. Mit den Klassenmitten ergibt sich der geschätzte Mittelwert {M:1}. Wie groß ist die gelöschte Häufigkeit?"),
        S(["Silinen sıklık a olsun; toplam kişi {S4} + a.", "Orta değerlerle toplam: {=SM-f5*(s0+44.5):1} + a · {=s0+44.5:1} = {M:1} · ({S4} + a).", "Buradan a = {x}."],
          ["Let the erased frequency be a; there are {S4} + a people.", "Midpoint total: {=SM-f5*(s0+44.5):1} + a · {=s0+44.5:1} = {M:1} · ({S4} + a).", "Hence a = {x}."],
          ["Die gelöschte Häufigkeit sei a; es sind {S4} + a Personen.", "Summe mit Klassenmitten: {=SM-f5*(s0+44.5):1} + a · {=s0+44.5:1} = {M:1} · ({S4} + a).", "Also a = {x}."])),
      K({ ...BAZ, x: "f1 + f2 + f3 / 2", d1: "f1 + f2", d2: "f1 + f2 + f3", d3: "x + 1", d4: "f3 / 2" }, ["f3 % 2 == 0", "d4 != d1", "d4 != d3"],
        T("Histogram bir koşudaki derece sürelerini (saniye) göstermektedir. Her sınıftaki süreler sınıf içinde eşit dağılmış kabul edilirse kaç koşucunun süresi {=s0+25} saniyeden azdır?",
          "The histogram shows finishing times (seconds) in a race. If the times are spread evenly within each class, how many runners finished in less than {=s0+25} seconds?",
          "Das Histogramm zeigt Laufzeiten (Sekunden) bei einem Rennen. Wenn die Zeiten innerhalb jeder Klasse gleichmäßig verteilt sind, wie viele Läufer waren schneller als {=s0+25} Sekunden?"),
        S(["İlk iki sınıfın hepsi {=s0+20} saniyeden azdır: {f1} + {f2} = {=f1+f2}.", "{=s0+20}–{=s0+29} sınıfının yarısı {=s0+25} saniyeden azdır: {f3} / 2 = {=f3/2}.", "Toplam {x} koşucu."],
          ["Everyone in the first two classes is under {=s0+20} seconds: {f1} + {f2} = {=f1+f2}.", "Half of the class {=s0+20}–{=s0+29} is under {=s0+25} seconds: {f3} / 2 = {=f3/2}.", "In total {x} runners."],
          ["Alle in den ersten zwei Klassen liegen unter {=s0+20} Sekunden: {f1} + {f2} = {=f1+f2}.", "Die Hälfte der Klasse {=s0+20}–{=s0+29} liegt unter {=s0+25} Sekunden: {f3} / 2 = {=f3/2}.", "Zusammen {x} Läufer."])),
    ],
  });

  // ---------- 2) Verilere ekleme ve çarpma ----------
  add({
    id: "mat-9-veri-donusum", topic: "mat-veri", level: 3,
    ...K({ m: { min: 40, max: 80 }, Q: { min: 6, max: 25 }, k: { min: 3, max: 15 }, x: "m + k + Q", d1: "m + 2 * k + Q", d2: "m + Q", d3: "m + k", d4: "Q + k" }, ["d4 != d3"],
      T("Bir sınavda puanların ortalaması {m}, çeyrekler açıklığı {Q} puandır. Soru hatası nedeniyle her öğrencinin puanına {k} puan ekleniyor (şekil). Yeni ortalama ile yeni çeyrekler açıklığının toplamı kaçtır?",
        "In a test the mean score is {m} and the interquartile range is {Q}. Because of a faulty question, {k} points are added to every score (figure). What is the sum of the new mean and the new interquartile range?",
        "Bei einem Test ist der Mittelwert {m} und der Quartilsabstand {Q}. Wegen einer fehlerhaften Aufgabe bekommt jede Person {k} Punkte dazu (Abbildung). Wie groß ist die Summe aus neuem Mittelwert und neuem Quartilsabstand?"),
      S(["Her veriye {k} eklenince ortalama da {k} artar: {=m+k}.", "Çeyrekler de {k} kayar; aralarındaki fark değişmez: {Q}.", "Toplam {=m+k} + {Q} = {x}."],
        ["Adding {k} to every value raises the mean by {k}: {=m+k}.", "The quartiles shift by {k} too, so their difference stays {Q}.", "Sum {=m+k} + {Q} = {x}."],
        ["Wird zu jedem Wert {k} addiert, steigt der Mittelwert um {k}: {=m+k}.", "Auch die Quartile verschieben sich um {k}; ihr Abstand bleibt {Q}.", "Summe {=m+k} + {Q} = {x}."])),
    // Kurgular: sabit eklemenin ortalama ve çeyrekler açıklığına etkisi, çarpıp eklemenin çeyrekler açıklığına etkisi, Celsius ortalamasından Fahrenheit ortalaması, ortalamaya simetrik iki veri eklenince açıklık, dönüşümden eski ortalama
    scenarios: [
      {},
      K({ Q: { min: 3, max: 20 }, c: { min: 2, max: 5 }, d: { min: 1, max: 9 }, x: "c * Q", d1: "c * Q + d", d2: "Q + d", d3: "c + Q", d4: "c * (Q + d)" }, ["d3 != x"],
        T("Bir fidanlıktaki fidan boylarının çeyrekler açıklığı {Q} cm'dir. Bir yıl sonra her fidanın boyu önce {c} katına çıkıyor, sonra her birine {d} cm ekleniyormuş gibi bir modelle tahmin ediliyor (şekil). Bu modele göre yeni çeyrekler açıklığı kaç cm olur?",
          "The interquartile range of sapling heights in a nursery is {Q} cm. A model predicts the heights a year later by multiplying each by {c} and then adding {d} cm (figure). According to this model, what is the new interquartile range in cm?",
          "Der Quartilsabstand der Höhen in einer Baumschule beträgt {Q} cm. Ein Modell sagt die Höhen nach einem Jahr voraus: jede Höhe mal {c}, dann plus {d} cm (Abbildung). Wie groß ist danach der Quartilsabstand in cm?"),
        S(["Çarpma, çeyrekleri ve aralarındaki farkı {c} katına çıkarır.", "Sabit ekleme bütün verileri aynı miktar kaydırır; fark değişmez.", "Yeni çeyrekler açıklığı {c} · {Q} = {x} cm."],
          ["Multiplying scales the quartiles and their difference by {c}.", "Adding a constant shifts all values equally; the difference is unchanged.", "New interquartile range {c} · {Q} = {x} cm."],
          ["Multiplizieren streckt die Quartile und ihren Abstand mit {c}.", "Eine Konstante verschiebt alle Werte gleich; der Abstand bleibt.", "Neuer Quartilsabstand {c} · {Q} = {x} cm."])),
      K({ jc: { min: 1, max: 8 }, C: "5 * jc", x: "1.8 * C + 32", d1: "1.8 * C", d2: "C + 32", d3: "1.8 * (C + 32)", d4: "2 * C + 30" }, ["d4 != x"],
        T("Bir şehirde bir haftalık günlük sıcaklıkların ortalaması {C} °C'dir. Sıcaklıklar °F = 1,8 · °C + 32 kuralıyla Fahrenheit'a çevrilirse ortalama kaç °F olur (şekil)?",
          "The mean daily temperature in a city over a week is {C} °C. If the temperatures are converted with °F = 1.8 · °C + 32, what is the mean in °F (figure)?",
          "Der Mittelwert der Tagestemperaturen einer Woche beträgt {C} °C. Werden die Werte mit °F = 1,8 · °C + 32 umgerechnet, wie groß ist dann der Mittelwert in °F (Abbildung)?"),
        S(["Her veri aynı kuralla dönüştürüldüğünde ortalama da aynı kurala uyar.", "Ortalama °F = 1,8 · {C} + 32.", "= {x} °F."],
          ["When every value is transformed by the same rule, the mean follows the same rule.", "Mean °F = 1.8 · {C} + 32.", "= {x} °F."],
          ["Wird jeder Wert gleich umgerechnet, folgt der Mittelwert derselben Regel.", "Mittelwert °F = 1,8 · {C} + 32.", "= {x} °F."])),
      K({ m: { min: 30, max: 60 }, gl: { min: 5, max: 15 }, gu: { min: 5, max: 15 }, a: { min: 6, max: 25 }, Lo: "m - gl", Up: "m + gu", x: "max(Up, m + a) - min(Lo, m - a)", d1: "Up - Lo", d2: "2 * a", d3: "Up - Lo + a", d4: "x + 2" }, ["a > gu", "d1 != x", "d2 != x", "d3 != x", "d2 != d1", "d2 != d3", "d2 != d4"],
        T("Bir veri grubunun en küçük değeri {Lo}, en büyük değeri {Up}, ortalaması ise {m} olarak hesaplanmıştır. Gruba {=m-a} ve {=m+a} değerleri eklenince ortalama değişmez (şekil). Yeni veri grubunun açıklığı kaçtır?",
          "A data set has smallest value {Lo}, largest value {Up} and mean {m}. Adding the values {=m-a} and {=m+a} leaves the mean unchanged (figure). What is the range of the new data set?",
          "Ein Datensatz hat den kleinsten Wert {Lo}, den größten {Up} und den Mittelwert {m}. Werden {=m-a} und {=m+a} ergänzt, bleibt der Mittelwert gleich (Abbildung). Wie groß ist die Spannweite des neuen Datensatzes?"),
        S(["Eklenen iki değer ortalamaya eşit uzaklıkta olduğundan ortalama değişmez; açıklık değişebilir.", "Yeni en büyük {=max(Up,m+a)}, yeni en küçük {=min(Lo,m-a)}.", "Açıklık {=max(Up,m+a)} − {=min(Lo,m-a)} = {x}."],
          ["The two added values are equally far from the mean, so the mean stays; the range may change.", "New largest {=max(Up,m+a)}, new smallest {=min(Lo,m-a)}.", "Range {=max(Up,m+a)} − {=min(Lo,m-a)} = {x}."],
          ["Die neuen Werte liegen gleich weit vom Mittelwert, der Mittelwert bleibt; die Spannweite kann sich ändern.", "Neuer größter Wert {=max(Up,m+a)}, neuer kleinster {=min(Lo,m-a)}.", "Spannweite {=max(Up,m+a)} − {=min(Lo,m-a)} = {x}."])),
      K({ m0: { min: 10, max: 40 }, d: { min: 1, max: 15 }, Y: "2 * m0 - d", x: "m0", d1: "Y / 2", d2: "Y + d", d3: "(Y - d) / 2", d4: "m0 + d" }, ["d1 != x", "d3 != x"],
        T("Bir veri grubundaki her değer önce 2 ile çarpılıp sonra {d} azaltılıyor. Yeni verilerin ortalaması {Y} olduğuna göre ilk verilerin ortalaması kaçtır (şekil)?",
          "Every value in a data set is multiplied by 2 and then decreased by {d}. If the new mean is {Y}, what was the original mean (figure)?",
          "Jeder Wert eines Datensatzes wird mit 2 multipliziert und dann um {d} verringert. Der neue Mittelwert ist {Y}. Wie groß war der ursprüngliche Mittelwert (Abbildung)?"),
        S(["Ortalama da aynı işlemlerden geçer: yeni ortalama = 2 · (ilk ortalama) − {d}.", "2 · (ilk ortalama) = {Y} + {d} = {=Y+d}.", "İlk ortalama {x}."],
          ["The mean undergoes the same steps: new mean = 2 · (old mean) − {d}.", "2 · (old mean) = {Y} + {d} = {=Y+d}.", "Old mean {x}."],
          ["Der Mittelwert durchläuft dieselben Schritte: neu = 2 · (alt) − {d}.", "2 · (alt) = {Y} + {d} = {=Y+d}.", "Alter Mittelwert {x}."])),
    ],
  });

  // ---------- 3) Ortalama ve ortanca koşulları ----------
  add({
    id: "mat-9-ortalama-kosul", topic: "mat-veri", level: 3,
    ...K({ d: { min: 4, max: 12 }, m: { min: 6, max: 20 }, x: "5 * m - 2 * d - 4", d1: "5 * m - d", d2: "5 * m - 2 * d", d3: "x - 1", d4: "x + 2" }, ["x > d + 1"],
      T("Birbirinden farklı beş pozitif tam sayının aritmetik ortalaması {m}, ortancası {d} sayısıdır (şekil). Bu sayılardan en büyüğü en çok kaç olabilir?",
        "Five different positive integers have mean {m} and median {d} (figure). At most how large can the greatest of them be?",
        "Fünf verschiedene positive ganze Zahlen haben den Mittelwert {m} und den Median {d} (Abbildung). Wie groß kann die größte höchstens sein?"),
      S(["Toplam 5 · {m} = {=5*m}; en büyüğün büyük olması için öbürleri olabildiğince küçük seçilir.", "Ortancadan küçük iki sayı 1 ve 2, ortancadan büyük olan ilk sayı {=d+1} alınır.", "En büyük {=5*m} − (1 + 2 + {d} + {=d+1}) = {x}."],
        ["The sum is 5 · {m} = {=5*m}; to make the greatest large, keep the others as small as possible.", "Take 1 and 2 below the median and {=d+1} as the next number above it.", "Greatest {=5*m} − (1 + 2 + {d} + {=d+1}) = {x}."],
        ["Die Summe ist 5 · {m} = {=5*m}; die größte wird groß, wenn die anderen möglichst klein sind.", "Unter dem Median 1 und 2, darüber zuerst {=d+1}.", "Größte {=5*m} − (1 + 2 + {d} + {=d+1}) = {x}."])),
    // Kurgular: ortalama ve ortancadan en büyük değerin en büyüğü, ortalama ve en büyükten ortancanın en büyüğü, ardışık çift sayıların toplamından en büyük sayı, ortanca ortalamaya eşitken bilinmeyen veri, yeni veriyle artan ortalama
    scenarios: [
      {},
      K({ e: { min: 15, max: 40 }, d: { min: 4, max: 20 }, S5: "3 + d + d + 1 + e", x: "d", d1: "d + 1", d2: "d - 1", d3: "e - 2", d4: "floor(S5 / 5)" }, ["S5 % 5 == 0", "d <= e - 2", "d3 != x", "d3 != d1", "d4 != x", "d4 != d1", "d4 != d2", "d4 != d3"],
        T("Birbirinden farklı beş pozitif tam sayının ortalaması {=S5/5}, en büyüğü {e} sayısıdır (şekil). Bu sayıların ortancası en çok kaç olabilir?",
          "Five different positive integers have mean {=S5/5} and their greatest is {e} (figure). At most how large can the median be?",
          "Fünf verschiedene positive ganze Zahlen haben den Mittelwert {=S5/5}, die größte ist {e} (Abbildung). Wie groß kann der Median höchstens sein?"),
        S(["Toplam 5 · {=S5/5} = {S5}; ortanca büyük olsun diye en küçük iki sayı 1 ve 2 seçilir.", "Ortanca a ise dördüncü sayı en az a + 1 olur: 1 + 2 + a + (a + 1) + {e} ≤ {S5}.", "2a ≤ {=S5-e-4}, a ≤ {x}; en çok {x}."],
          ["The sum is 5 · {=S5/5} = {S5}; to make the median large, take 1 and 2 as the two smallest.", "If the median is a, the fourth number is at least a + 1: 1 + 2 + a + (a + 1) + {e} ≤ {S5}.", "2a ≤ {=S5-e-4}, a ≤ {x}; at most {x}."],
          ["Die Summe ist 5 · {=S5/5} = {S5}; für einen großen Median wählt man 1 und 2 als kleinste.", "Ist der Median a, ist die vierte Zahl mindestens a + 1: 1 + 2 + a + (a + 1) + {e} ≤ {S5}.", "2a ≤ {=S5-e-4}, a ≤ {x}; höchstens {x}."])),
      K({ n: { min: 2, max: 30 }, S: "7 * (2 * n) + 42", x: "2 * n + 12", d1: "S / 7", d2: "2 * n", d3: "S / 7 + 3", d4: "x + 2" }, [],
        T("Ardışık yedi çift sayının toplamı {S} olduğuna göre bu sayıların en büyüğü kaçtır (şekil)?",
          "The sum of seven consecutive even numbers is {S}. What is the greatest of them (figure)?",
          "Die Summe von sieben aufeinanderfolgenden geraden Zahlen ist {S}. Wie lautet die größte (Abbildung)?"),
        S(["Ardışık çift sayılar ortadaki sayıya göre simetriktir; ortadaki sayı ortalamadır: {S} / 7 = {=S/7}.", "Ortadaki sayıdan sonra üç çift sayı daha vardır.", "En büyük {=S/7} + 6 = {x}."],
          ["Consecutive even numbers are symmetric about the middle one, which is the mean: {S} / 7 = {=S/7}.", "Three more even numbers follow the middle one.", "Greatest {=S/7} + 6 = {x}."],
          ["Aufeinanderfolgende gerade Zahlen liegen symmetrisch zur mittleren, dem Mittelwert: {S} / 7 = {=S/7}.", "Nach der mittleren folgen drei weitere gerade Zahlen.", "Größte {=S/7} + 6 = {x}."])),
      K({ v1: { min: 1, max: 10 }, g2: { min: 1, max: 6 }, g3: { min: 1, max: 6 }, g4: { min: 0, max: 6 }, g5: { min: 1, max: 6 }, v2: "v1 + g2", v3: "v2 + g3", v4: "v3 + g4", v5: "v4 + g5", S5: "v1 + v2 + v3 + v4 + v5", x: "3 * (v3 + v4) - S5", d1: "(v3 + v4) / 2", d2: "x + 1", d3: "S5 / 5", d4: "x - 1" }, ["x > v5", "(v3 + v4) % 2 == 0", "d1 != d3", "d3 != d2", "d3 != d4"],
        T("Şekildeki altı veriden en büyüğü x'tir. Bu verilerin aritmetik ortalaması ortancasına eşit olduğuna göre x kaçtır?",
          "Of the six values in the figure, x is the greatest. If the mean of these values equals their median, what is x?",
          "Von den sechs Werten der Abbildung ist x der größte. Der Mittelwert ist gleich dem Median. Wie groß ist x?"),
        S(["x en büyük olduğundan sıralı listede ortadaki iki veri {v3} ve {v4}; ortanca {=(v3+v4)/2}.", "Ortalama ({S5} + x) / 6 ortancaya eşit olmalı: {S5} + x = 6 · {=(v3+v4)/2}.", "x = {=3*(v3+v4)} − {S5} = {x}."],
          ["Since x is the greatest, the two middle values are {v3} and {v4}; the median is {=(v3+v4)/2}.", "The mean ({S5} + x) / 6 must equal the median: {S5} + x = 6 · {=(v3+v4)/2}.", "x = {=3*(v3+v4)} − {S5} = {x}."],
          ["Da x der größte ist, sind die mittleren Werte {v3} und {v4}; Median {=(v3+v4)/2}.", "Der Mittelwert ({S5} + x) / 6 muss gleich dem Median sein: {S5} + x = 6 · {=(v3+v4)/2}.", "x = {=3*(v3+v4)} − {S5} = {x}."])),
      K({ n: { min: 5, max: 20 }, m: { min: 20, max: 70 }, u: { min: 1, max: 4 }, x: "m + u * (n + 1)", d1: "m + u", d2: "m + n * u", d3: "u * (n + 1)", d4: "x + u" }, ["d3 != d1"],
        T("Ortalaması {m} olan {n} verilik bir gruba y değeri ekleniyor ve yeni ortalama {=m+u} oluyor (şekil). y kaçtır?",
          "A value y is added to a group of {n} values with mean {m}, and the new mean becomes {=m+u} (figure). What is y?",
          "Zu {n} Werten mit dem Mittelwert {m} kommt der Wert y, und der neue Mittelwert ist {=m+u} (Abbildung). Wie groß ist y?"),
        S(["Eski toplam {n} · {m} = {=n*m}.", "Yeni toplam {=n+1} · {=m+u} = {=(n+1)*(m+u)}.", "y = {=(n+1)*(m+u)} − {=n*m} = {x}."],
          ["Old sum {n} · {m} = {=n*m}.", "New sum {=n+1} · {=m+u} = {=(n+1)*(m+u)}.", "y = {=(n+1)*(m+u)} − {=n*m} = {x}."],
          ["Alte Summe {n} · {m} = {=n*m}.", "Neue Summe {=n+1} · {=m+u} = {=(n+1)*(m+u)}.", "y = {=(n+1)*(m+u)} − {=n*m} = {x}."])),
    ],
  });
})();
