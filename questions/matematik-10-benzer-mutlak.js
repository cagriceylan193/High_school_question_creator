// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Mutlak değer, MAT.10 Geometrik cisimler): benzer cisimlerde uzunluk, alan ve
// hacim oranları; sayı doğrusunda mutlak değerli eşitsizlik ve denklemler (şekilli) (#269). Kalıplar TYT'de çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm
// metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-benzer-mutlak.js
// büyük cismin ayrıtlarını tek tek büyütüp hacim ve alanı yeniden hesaplayarak, mutlak değer sorularını ise tam
// sayıları tek tek deneyerek bulur.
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
  const sy = (n) => (n < 0 ? "−" : "") + Math.abs(n);
  // iki benzer kutu (eğik izdüşüm); et: [küçük yazılar], [büyük yazılar] (en, derinlik, yükseklik)
  const kutular = (f, a, b, c, k, etK, etB, o = {}) => {
    const s = f.svg(320, 210), dx = 0.5 * Math.cos(Math.PI / 6), dy = 0.5 * Math.sin(Math.PI / 6);
    const olc = Math.min(150 / (k * (a + b * dx)), 150 / (k * (c + b * dy)));
    const kutu = (x0, y0, m, et, cls) => {
      const P = (u, v, w) => [x0 + olc * m * (u + v * dx), y0 - olc * m * (w + v * dy)];
      const A = P(0, 0, 0), B = P(a, 0, 0), C = P(a, b, 0), E = P(0, 0, c), F = P(a, 0, c), G = P(a, b, c), H = P(0, b, c);
      [[A, B, F, E], [B, C, G, F], [E, F, G, H]].forEach((q) => s.add(f.poly(q, cls), f.poly(q, "ln")));
      if (et[0]) s.add(f.text((A[0] + B[0]) / 2, A[1] + 13, et[0], { size: 11, halo: true }));
      if (et[1]) s.add(f.text((B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2 + 8, et[1], { size: 11, halo: true, a: "start" }));
      if (et[2]) s.add(f.text(A[0] - 6, (A[1] + E[1]) / 2, et[2], { size: 11, halo: true, a: "end" }));
      return B[0] + (C[0] - B[0]);
    };
    const sag = kutu(34, 170, 1, etK, "liq");
    kutu(sag + 44, 170, k, etB, "liq2");
    if (o.alt) s.add(f.text(160, 200, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // sayı doğrusu lo..hi; o.aralik: [p, q, solKapali, sagKapali]; o.noktalar: [[x, yazı]]
  const dogru = (f, lo, hi, o = {}) => {
    const s = f.svg(320, 96), x0 = 22, x1 = 298, X = (t) => x0 + ((t - lo) / (hi - lo)) * (x1 - x0), y = 48;
    s.add(f.arrow(x0 - 8, y, x1 + 12, y), f.arrow(x1 - 4, y, x0 - 14, y));
    for (let t = lo; t <= hi; t++) s.add(f.line(X(t), y - 5, X(t), y + 5, "thin"), f.text(X(t), y + 18, sy(t), { size: 10, cls: "mut" }));
    if (o.aralik) {
      const [p, q, sk, gk] = o.aralik;
      s.add(f.line(X(p), y, X(q), y, "plot"), f.circle(X(p), y, 5, sk ? "dot" : "obj"), f.circle(X(q), y, 5, gk ? "dot" : "obj"));
      if (!sk) s.add(f.circle(X(p), y, 5, "ln")); if (!gk) s.add(f.circle(X(q), y, 5, "ln"));
    }
    (o.noktalar || []).forEach(([t, et]) => s.add(f.dot(X(t), y, 4), f.text(X(t), y - 16, et, { size: 12, cls: "b" })));
    if (o.ok) { const [p, q, et] = o.ok; s.add(f.line(X(p), y - 26, X(q), y - 26, "acc"), f.line(X(p), y - 30, X(p), y - 22, "acc"), f.line(X(q), y - 30, X(q), y - 22, "acc"), f.text((X(p) + X(q)) / 2, y - 36, et, { size: 11, halo: true })); }
    if (o.alt) s.add(f.text(160, 88, o.alt, { size: 12, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-benzer-cisim": [
      (v, f) => kutular(f, v.a, v.b, v.c, v.k, [v.a + " cm", v.b + " cm", v.c + " cm"], [v.k * v.a + " cm", "", ""]),
      (v, f) => kutular(f, v.a, v.b, v.c, v.k, [v.a + " cm", v.b + " cm", v.c + " cm"], ["", "", v.k * v.c + " cm"], { alt: f.dimHalo ? f.t({ tr: "Büyük prizmanın yüzey alanı = ?", en: "surface area of the big box = ?", de: "Oberfläche des großen Quaders = ?" }) : "Yüzey alanları oranı = ?" }),
      (v, f) => kutular(f, 2, 2, 3, v.k, ["", "", v.h + " cm"], ["", "", "?"], { alt: f.et("Hacimler oranı ", "volume ratio ", "Volumenverhältnis ") + v.k * v.k * v.k }),
      (v, f) => kutular(f, 2, 2, 2, v.k, [f.et("kova", "bucket", "Eimer"), "", ""], [f.et("depo", "tank", "Tank"), "", ""]),
      (v, f) => kutular(f, 3, 2, 2, v.k, [f.et("maket", "model", "Modell"), "", ""], [f.et("heykel", "statue", "Statue"), "", ""], { alt: f.et("Benzerlik oranı 1 : ", "scale 1 : ", "Maßstab 1 : ") + v.k }),
    ],
    "mat-9-mutlak-dogru": [
      (v, f) => dogru(f, v.a - v.b - 2, v.a + v.b + 2, { noktalar: [[v.a, "a"]], ok: [v.a, v.a + v.b, String(v.b)] }),
      (v, f) => dogru(f, v.a - v.b - 2, v.a + v.b + 2, { aralik: [v.a - v.b, v.a + v.b, false, false] }),
      (v, f) => dogru(f, v.a - v.b - 2, v.a + v.b + 2, { aralik: [v.a - v.b, v.a + v.b, true, true], alt: f.et("Tam sayıların toplamı = ?", "sum of the integers = ?", "Summe der ganzen Zahlen = ?") }),
      (v, f) => dogru(f, v.p - 2, v.q + 2, { aralik: [v.p, v.q, true, true] }),
      (v, f) => dogru(f, v.a - v.b - 2, v.a + v.b + 2, { noktalar: [[v.a - v.b, "x₁"], [v.a + v.b, "x₂"]], ok: [v.a - v.b, v.a, String(v.b)] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Benzer cisimler ----------
  const BK = { a: { min: 1, max: 4 }, b: { min: 1, max: 3 }, c: { min: 1, max: 4 }, k: { min: 2, max: 3 } };
  add({
    id: "mat-10-benzer-cisim", topic: "mat-kati", level: 2,
    ...K({ ...BK, x: "k * k * k * a * b * c", d1: "k * a * b * c", d2: "k * k * a * b * c", d3: "a * b * c", d4: "(k + 1) * (k + 1) * (k + 1) * a * b * c" }, [],
      T("Şekildeki iki dikdörtgenler prizması benzerdir. Küçük prizmanın ayrıtları {a} cm, {b} cm ve {c} cm; büyüğün en ayrıtı {=k*a} cm'dir. Büyük prizmanın hacmi kaç cm³'tür?",
        "The two rectangular boxes are similar. The small one has edges {a} cm, {b} cm and {c} cm; the corresponding width of the big one is {=k*a} cm. What is the volume of the big box in cm³?",
        "Die beiden Quader sind ähnlich. Der kleine hat die Kanten {a} cm, {b} cm und {c} cm; die entsprechende Breite des großen ist {=k*a} cm. Wie groß ist das Volumen des großen Quaders in cm³?"),
      S(["Benzerlik oranı {=k*a} ÷ {a} = {k}.", "Hacimler oranı, benzerlik oranının küpüdür: {k}³ = {=k*k*k}.", "Küçük hacim {=a*b*c} ⇒ büyük hacim {=a*b*c} · {=k*k*k} = {x} cm³."],
        ["Scale factor {=k*a} ÷ {a} = {k}.", "Volumes scale by the cube of the factor: {k}³ = {=k*k*k}.", "Small volume {=a*b*c} ⇒ big volume {=a*b*c} · {=k*k*k} = {x} cm³."],
        ["Ähnlichkeitsfaktor {=k*a} ÷ {a} = {k}.", "Volumina wachsen mit der dritten Potenz: {k}³ = {=k*k*k}.", "Kleines Volumen {=a*b*c} ⇒ großes Volumen {=a*b*c} · {=k*k*k} = {x} cm³."]), { unit: "cm³" }),
    // Kurgular: büyük hacim, yüzey alanı oranından alan, hacim oranından yükseklik, kova sayısı, boya miktarı
    scenarios: [
      {},
      K({ ...BK, A0: "2 * (a * b + b * c + c * a)", x: "k * k * A0", d1: "k * A0", d2: "k * k * k * A0", d3: "A0 + k", d4: "2 * k * A0 + 2" }, [],
        T("Şekildeki benzer iki prizmadan küçüğünün ayrıtları {a} cm, {b} cm ve {c} cm; büyüğün yüksekliği {=k*c} cm'dir. Büyük prizmanın bütün yüzey alanı kaç cm²'dir?",
          "Of the two similar boxes, the small one has edges {a} cm, {b} cm and {c} cm and the big one has height {=k*c} cm. What is the total surface area of the big box in cm²?",
          "Von den beiden ähnlichen Quadern hat der kleine die Kanten {a} cm, {b} cm und {c} cm, der große die Höhe {=k*c} cm. Wie groß ist die Oberfläche des großen Quaders in cm²?"),
        S(["Küçük prizmanın yüzey alanı 2 · ({=a*b} + {=b*c} + {=c*a}) = {A0} cm².", "Benzerlik oranı {k}; alanlar oranı {k}² = {=k*k}.", "Büyük yüzey alanı {A0} · {=k*k} = {x} cm²."],
          ["Small surface area 2 · ({=a*b} + {=b*c} + {=c*a}) = {A0} cm².", "Scale factor {k}; areas scale by {k}² = {=k*k}.", "Big surface area {A0} · {=k*k} = {x} cm²."],
          ["Kleine Oberfläche 2 · ({=a*b} + {=b*c} + {=c*a}) = {A0} cm².", "Faktor {k}; Flächen wachsen mit {k}² = {=k*k}.", "Große Oberfläche {A0} · {=k*k} = {x} cm²."]), { unit: "cm²" }),
      K({ h: { min: 2, max: 9 }, k: { min: 2, max: 4 }, x: "k * h", d1: "k * k * k * h", d2: "k * k * h", d3: "h + k", d4: "k * h + h" }, ["d3 != x"],
        T("Şekildeki benzer iki kutudan büyüğünün hacmi, küçüğünün hacminin {=k*k*k} katıdır. Küçük kutunun yüksekliği {h} cm ise büyük kutunun yüksekliği kaç cm'dir?",
          "The big box has {=k*k*k} times the volume of the similar small box. The small box is {h} cm tall. How tall is the big box in cm?",
          "Die große Schachtel hat das {=k*k*k}-fache Volumen der ähnlichen kleinen. Die kleine ist {h} cm hoch. Wie hoch ist die große in cm?"),
        S(["Hacimler oranı, uzunluklar oranının küpüdür.", "k³ = {=k*k*k} ⇒ k = {k}.", "Büyük yükseklik {h} · {k} = {x} cm."],
          ["The volume ratio is the cube of the length ratio.", "k³ = {=k*k*k} ⇒ k = {k}.", "Big height {h} · {k} = {x} cm."],
          ["Das Volumenverhältnis ist die dritte Potenz des Längenverhältnisses.", "k³ = {=k*k*k} ⇒ k = {k}.", "Große Höhe {h} · {k} = {x} cm."]), { unit: "cm" }),
      K({ k: { min: 2, max: 5 }, x: "k * k * k", d1: "k * k", d2: "3 * k", d3: "k * k * k - 1", d4: "k" }, [],
        T("Şekildeki küp biçimli kova ile küp biçimli deponun ayrıtları oranı 1 : {k} olarak verilmiştir. Boş depoyu doldurmak için kova en az kaç kez tam doldurulup boşaltılmalıdır?",
          "The cube-shaped bucket and the cube-shaped tank have edges in the ratio 1 : {k}. How many full buckets are needed to fill the empty tank?",
          "Der würfelförmige Eimer und der würfelförmige Tank haben Kanten im Verhältnis 1 : {k}. Wie viele volle Eimer braucht man, um den leeren Tank zu füllen?"),
        S(["Ayrıtlar oranı 1 : {k} ise hacimler oranı 1 : {k}³.", "{k}³ = {=k*k*k}.", "Depo {x} kova alır."],
          ["Edges in the ratio 1 : {k} give volumes in the ratio 1 : {k}³.", "{k}³ = {=k*k*k}.", "The tank holds {x} buckets."],
          ["Kanten im Verhältnis 1 : {k} ergeben Volumina im Verhältnis 1 : {k}³.", "{k}³ = {=k*k*k}.", "Der Tank fasst {x} Eimer."])),
      K({ k: { min: 2, max: 6 }, p: { values: [0.5, 1, 1.5, 2] }, x: "p * k * k", d1: "p * k", d2: "p * k * k * k", d3: "p + k", d4: "p * k * k + p" }, [],
        T("Bir heykelin maketi, şekildeki gibi heykelle benzerdir ve benzerlik oranı 1 : {k} olarak verilmiştir. Maketin dış yüzeyini boyamak {p} L boya gerektirdiğine göre heykelin dış yüzeyi için kaç L boya gerekir?",
          "A model is similar to a statue with scale 1 : {k}. Painting the outside of the model takes {p} L of paint. How many litres are needed for the outside of the statue?",
          "Ein Modell ist einer Statue im Maßstab 1 : {k} ähnlich. Für die Außenfläche des Modells braucht man {p} L Farbe. Wie viele Liter braucht man für die Statue?"),
        S(["Boya miktarı yüzey alanıyla orantılıdır.", "Alanlar oranı {k}² = {=k*k}.", "{p} · {=k*k} = {x} L."],
          ["The paint needed is proportional to the surface area.", "Areas scale by {k}² = {=k*k}.", "{p} · {=k*k} = {x} L."],
          ["Die Farbmenge ist proportional zur Oberfläche.", "Flächen wachsen mit {k}² = {=k*k}.", "{p} · {=k*k} = {x} L."]), { unit: "L" }),
    ],
  });

  // ---------- 2) Sayı doğrusunda mutlak değer ----------
  const MD = { a: { min: -4, max: 5 }, b: { min: 1, max: 5 } };
  add({
    id: "mat-9-mutlak-dogru", topic: "mat-mutlak", grade: 9, level: 2,
    ...K({ ...MD, x: "2 * b + 1", d1: "2 * b", d2: "2 * b - 1", d3: "b + 1", d4: "2 * b + 2" }, ["d2 > 0", "d3 != x"],
      T("Şekildeki sayı doğrusunda a = {a} noktası ve a'dan {b} birim uzaklık gösterilmiştir. |x − {a}| ≤ {b} eşitsizliğini sağlayan kaç tam sayı vardır?",
        "The number line shows the point a = {a} and a distance of {b} units from it. How many integers satisfy |x − {a}| ≤ {b}?",
        "Der Zahlenstrahl zeigt den Punkt a = {a} und einen Abstand von {b} Einheiten. Wie viele ganze Zahlen erfüllen |x − {a}| ≤ {b}?"),
      S(["|x − {a}| ≤ {b}: x'in {a} sayısına uzaklığı en çok {b}.", "{=a-b} ≤ x ≤ {=a+b}.", "Tam sayılar: {=a+b} − ({=a-b}) + 1 = {x}."],
        ["|x − {a}| ≤ {b}: the distance from x to {a} is at most {b}.", "{=a-b} ≤ x ≤ {=a+b}.", "Integers: {=a+b} − ({=a-b}) + 1 = {x}."],
        ["|x − {a}| ≤ {b}: der Abstand von x zu {a} ist höchstens {b}.", "{=a-b} ≤ x ≤ {=a+b}.", "Ganze Zahlen: {=a+b} − ({=a-b}) + 1 = {x}."])),
    // Kurgular: kapalı aralıktaki tam sayılar, açık aralık, tam sayıların toplamı, aralıktan yarıçap, denklemin kökleri toplamı
    scenarios: [
      {},
      K({ ...MD, b: { min: 2, max: 6 }, x: "2 * b - 1", d1: "2 * b + 1", d2: "2 * b", d3: "b", d4: "2 * b - 2" }, ["d4 > 0"],
        T("Şekildeki sayı doğrusunda uç noktaları dahil olmayan bir aralık gösterilmiştir. Bu aralık |x − {a}| &lt; {b} eşitsizliğinin çözümü ise aralıkta kaç tam sayı vardır?",
          "The number line shows an interval without its end points. It is the solution of |x − {a}| &lt; {b}. How many integers lie in it?",
          "Der Zahlenstrahl zeigt ein Intervall ohne Randpunkte. Es ist die Lösung von |x − {a}| &lt; {b}. Wie viele ganze Zahlen liegen darin?"),
        S(["{=a-b} &lt; x &lt; {=a+b}; uç noktalar dahil değil.", "Tam sayılar {=a-b+1} ile {=a+b-1} arasındadır (ikisi de dahil).", "Sayı = {=a+b-1} − ({=a-b+1}) + 1 = {x}."],
          ["{=a-b} &lt; x &lt; {=a+b}; the end points are excluded.", "Integers from {=a-b+1} to {=a+b-1}.", "Count = {=a+b-1} − ({=a-b+1}) + 1 = {x}."],
          ["{=a-b} &lt; x &lt; {=a+b}; die Randpunkte gehören nicht dazu.", "Ganze Zahlen von {=a-b+1} bis {=a+b-1}.", "Anzahl = {=a+b-1} − ({=a-b+1}) + 1 = {x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 5 }, x: "(2 * b + 1) * a", d1: "2 * a", d2: "(2 * b + 1) * a + b", d3: "2 * b + 1", d4: "a * b" }, [],
        T("Şekilde |x − {a}| ≤ {b} eşitsizliğinin çözüm aralığı sayı doğrusunda gösterilmiştir. Bu eşitsizliği sağlayan tam sayıların toplamı kaçtır?",
          "The number line shows the solution of |x − {a}| ≤ {b}. What is the sum of the integers that satisfy it?",
          "Der Zahlenstrahl zeigt die Lösung von |x − {a}| ≤ {b}. Wie groß ist die Summe der ganzen Zahlen, die sie erfüllen?"),
        S(["Çözümler {=a-b} ile {=a+b} arasındaki {=2*b+1} tam sayıdır.", "Sayılar {a} etrafında simetriktir: her çiftin ortalaması {a}.", "Toplam = {=2*b+1} · {a} = {x}."],
          ["The solutions are the {=2*b+1} integers from {=a-b} to {=a+b}.", "They are symmetric about {a}: each pair averages {a}.", "Sum = {=2*b+1} · {a} = {x}."],
          ["Die Lösungen sind die {=2*b+1} ganzen Zahlen von {=a-b} bis {=a+b}.", "Sie liegen symmetrisch um {a}: jedes Paar hat den Mittelwert {a}.", "Summe = {=2*b+1} · {a} = {x}."])),
      K({ p: { min: -5, max: 3 }, w: { values: [2, 4, 6, 8] }, q: "p + w", m: "p + w / 2", x: "w / 2", d1: "w", d2: "p + w / 2 + 1", d3: "w / 2 + 1", d4: "w + 1" }, ["d2 != x"],
        T("Şekilde sayı doğrusunda gösterilen [{p}, {q}] kapalı aralığı |x − m| ≤ r biçiminde yazılmıştır. r kaçtır?",
          "The closed interval [{p}, {q}] shown on the number line is written as |x − m| ≤ r. What is r?",
          "Das abgeschlossene Intervall [{p}, {q}] auf dem Zahlenstrahl wird als |x − m| ≤ r geschrieben. Wie groß ist r?"),
        S(["m, aralığın orta noktasıdır: ({p} + {q}) / 2 = {m}.", "r, orta noktadan uçlara uzaklıktır.", "r = ({q} − ({p})) / 2 = {x}."],
          ["m is the midpoint: ({p} + {q}) / 2 = {m}.", "r is the distance from the midpoint to an end.", "r = ({q} − ({p})) / 2 = {x}."],
          ["m ist der Mittelpunkt: ({p} + {q}) / 2 = {m}.", "r ist der Abstand vom Mittelpunkt zu einem Rand.", "r = ({q} − ({p})) / 2 = {x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 5 }, x: "2 * a", d1: "a", d2: "2 * b", d3: "a + b", d4: "2 * a + 2 * b" }, [],
        T("Şekilde |x − {a}| = {b} denkleminin x₁ ve x₂ kökleri sayı doğrusunda gösterilmiştir. x₁ + x₂ toplamı kaçtır?",
          "The roots x₁ and x₂ of |x − {a}| = {b} are shown on the number line. What is x₁ + x₂?",
          "Die Lösungen x₁ und x₂ von |x − {a}| = {b} sind auf dem Zahlenstrahl markiert. Wie groß ist x₁ + x₂?"),
        S(["Kökler, {a} sayısına {b} birim uzaklıktaki iki sayıdır: {=a-b} ve {=a+b}.", "İkisi {a} etrafında simetriktir.", "x₁ + x₂ = 2 · {a} = {x}."],
          ["The roots are the two numbers {b} units from {a}: {=a-b} and {=a+b}.", "They are symmetric about {a}.", "x₁ + x₂ = 2 · {a} = {x}."],
          ["Die Lösungen sind die beiden Zahlen im Abstand {b} von {a}: {=a-b} und {=a+b}.", "Sie liegen symmetrisch um {a}.", "x₁ + x₂ = 2 · {a} = {x}."])),
    ],
  });
})();
