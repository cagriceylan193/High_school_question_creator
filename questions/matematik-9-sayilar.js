// MATEMATİK · 9. sınıf (Maarif MAT.9.1 Sayılar, MAT.9.2 Nicelikler ve değişimler): bilimsel gösterim, aralıklarda
// kesişim/birleşim/fark (sayı doğrusu şekilli), tablodan doğrusal model (tablo şekilli) (#249).
// Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar. Her kalıp kendi ailesidir; 5 kurgu.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-sayilar.js
// sayıları basamak basamak kurarak, aralıklardaki tam sayıları tek tek deneyerek ve tablodaki ardışık farklardan modeli kurarak yeniden hesaplar.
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
  // sayı doğrusu üzerinde iki aralık: A = [a1, b1), B = (a2, b2]; A üstte, B altta çizilir
  const dogru = (f, v, o = {}) => {
    const s = f.svg(330, 130), lo = v.a1 - 1, hi = v.b2 + 1, X = (t) => 20 + ((t - lo) / (hi - lo)) * 290, y0 = 92;
    s.add(f.arrow(10, y0, 322, y0, "thin", 7));
    for (const t of [v.a1, v.a2, v.b1, v.b2]) s.add(f.line(X(t), y0 - 4, X(t), y0 + 4, "thin"), f.text(X(t), y0 + 17, f.n(t), { size: 12 }));
    const parca = (a, b, y, ka, kb, et, cls) => {
      s.add(f.line(X(a), y, X(b), y, cls), f.dashed(X(a), y, X(a), y0), f.dashed(X(b), y, X(b), y0));
      s.add(f.circle(X(a), y, 4, ka ? "dot" : "obj"), f.circle(X(b), y, 4, kb ? "dot" : "obj"), f.text(X(a) - 12, y, et, { size: 13, a: "end" }));
    };
    parca(v.a1, v.b1, 30, true, false, "A", "acc");
    parca(v.a2, v.b2, 58, false, true, "B", "plot");
    if (o.sonuc) s.add(f.line(X(o.sonuc[0]), y0, X(o.sonuc[1]), y0, "thick"));
    if (o.et) s.add(f.text((X(o.sonuc[0]) + X(o.sonuc[1])) / 2, y0 + 33, o.et, { size: 12 }));
    return s;
  };
  // iki satırlı tablo
  const tablo = (f, bas, xs, ys) => {
    const s = f.svg(330, 70), w0 = 110, w = (320 - w0) / xs.length;
    s.add(f.table(5, 5, [w0, ...xs.map(() => w)], 28, [[bas[0], ...xs.map((t) => (typeof t === "string" ? t : f.n(t)))], [bas[1], ...ys.map((t) => (typeof t === "string" ? t : f.n(t)))]]));
    return s;
  };
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  const SEKIL = {
    "mat-9-aralik": [(v, f) => dogru(f, v, { sonuc: [v.a2, v.b1], et: "A ∩ B" }), (v, f) => dogru(f, v, { sonuc: [v.a1, v.b2], et: "A ∪ B" }), (v, f) => dogru(f, v, { sonuc: [v.a1, v.b2], et: "?" }), (v, f) => dogru(f, v, { sonuc: [v.a1, v.a2], et: "A − B" }), (v, f) => dogru(f, v)],
    "mat-9-dogrusal-model": [
      (v, f) => tablo(f, [t3(f, "Ay", "Month", "Monat"), t3(f, "Birikim (TL)", "Savings (TL)", "Erspart (TL)")], [0, 1, 2, 3], [v.s0, v.s0 + v.m, v.s0 + 2 * v.m, v.s0 + 3 * v.m]),
      (v, f) => tablo(f, [t3(f, "Süre (sa)", "Time (h)", "Zeit (h)"), t3(f, "Boy (cm)", "Length (cm)", "Länge (cm)")], [0, 1, 2, 3], [v.L, v.L - v.r, v.L - 2 * v.r, v.L - 3 * v.r]),
      (v, f) => tablo(f, [t3(f, "Süre (dk)", "Time (min)", "Zeit (min)"), t3(f, "Su (L)", "Water (L)", "Wasser (L)")], [0, 5, 10, 15], [v.v0, v.v0 + 5 * v.k, v.v0 + 10 * v.k, v.v0 + 15 * v.k]),
      (v, f) => tablo(f, [t3(f, "Yükseklik (m)", "Height (m)", "Höhe (m)"), t3(f, "Sıcaklık (°C)", "Temp. (°C)", "Temp. (°C)")], [0, 500, 1000, 1500], [v.T0, v.T0 - 3, v.T0 - 6, v.T0 - 9]),
      (v, f) => tablo(f, [t3(f, "Konuşma (dk)", "Calls (min)", "Telefonat (min)"), t3(f, "Fatura (TL)", "Bill (TL)", "Rechnung (TL)")], [50, 100, 150, 200], [v.F + 50 * v.c, v.F + 100 * v.c, v.F + 150 * v.c, v.F + 200 * v.c]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Bilimsel gösterim ----------
  add({
    id: "mat-9-bilimsel-gosterim", topic: "mat-sayilar", level: 1,
    ...K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, n: { min: 5, max: 14 }, x: "n + 1", d1: "n", d2: "n + 2", d3: "n - 1", d4: "2 * n" },
      [],
      T("{a},{b} · 10<sup>{n}</sup> sayısı kaç basamaklı bir doğal sayıdır?",
        "How many digits does the natural number {a}.{b} · 10<sup>{n}</sup> have?",
        "Wie viele Stellen hat die natürliche Zahl {a},{b} · 10<sup>{n}</sup>?"),
      S(["{a},{b} · 10<sup>{n}</sup> = {a}{b} · 10<sup>{=n-1}</sup>.", "{a}{b} sayısının ardına {=n-1} sıfır gelir: 2 + {=n-1} = {x} basamak."],
        ["{a}.{b} · 10<sup>{n}</sup> = {a}{b} · 10<sup>{=n-1}</sup>.", "{a}{b} is followed by {=n-1} zeros: 2 + {=n-1} = {x} digits."],
        ["{a},{b} · 10<sup>{n}</sup> = {a}{b} · 10<sup>{=n-1}</sup>.", "Auf {a}{b} folgen {=n-1} Nullen: 2 + {=n-1} = {x} Stellen."])),
    // Kurgular: basamak sayısı, çarpımın üssü, bölümün üssü, küçük sayının üssü, ışığın aldığı yol
    scenarios: [
      {},
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, p: { min: 3, max: 9 }, q: { min: 2, max: 8 }, x: "p + q + if(a * b >= 10, 1, 0)", d1: "p + q + if(a * b >= 10, 0, 1)", d2: "p * q", d3: "x + 2", d4: "p + q + 3" },
        ["p != q"],
        T("({a} · 10<sup>{p}</sup>) · ({b} · 10<sup>{q}</sup>) çarpımı bilimsel gösterimle c · 10<sup>k</sup> biçiminde (1 ≤ c &lt; 10) yazılırsa k kaç olur?",
          "The product ({a} · 10<sup>{p}</sup>) · ({b} · 10<sup>{q}</sup>) is written in scientific notation as c · 10<sup>k</sup> (1 ≤ c &lt; 10). What is k?",
          "Das Produkt ({a} · 10<sup>{p}</sup>) · ({b} · 10<sup>{q}</sup>) wird in wissenschaftlicher Schreibweise als c · 10<sup>k</sup> (1 ≤ c &lt; 10) geschrieben. Wie groß ist k?"),
        S(["Katsayılar ve kuvvetler ayrı çarpılır: {=a*b} · 10<sup>{=p+q}</sup>.", "{if:a * b >= 10|{=a*b} = {=a*b/10} · 10 olduğundan üs bir artar: k = {x}.|{=a*b} zaten 1 ile 10 arasındadır: k = {x}.}"],
          ["Multiply the coefficients and the powers separately: {=a*b} · 10<sup>{=p+q}</sup>.", "{if:a * b >= 10|Since {=a*b} = {=a*b/10} · 10, the exponent goes up by one: k = {x}.|{=a*b} is already between 1 and 10: k = {x}.}"],
          ["Koeffizienten und Potenzen getrennt multiplizieren: {=a*b} · 10<sup>{=p+q}</sup>.", "{if:a * b >= 10|Wegen {=a*b} = {=a*b/10} · 10 steigt der Exponent um eins: k = {x}.|{=a*b} liegt schon zwischen 1 und 10: k = {x}.}"])),
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, p: { min: 8, max: 15 }, q: { min: 2, max: 6 }, x: "p - q - if(a < b, 1, 0)", d1: "p - q - if(a < b, 0, 1)", d2: "p + q", d3: "x + 2", d4: "p - q + 2" },
        ["a != b"],
        T("Bir şehirde bir yılda {a} · 10<sup>{p}</sup> litre su tüketiliyor ve şehrin nüfusu {b} · 10<sup>{q}</sup> kişidir. Kişi başına düşen yıllık su miktarı c · 10<sup>k</sup> litre (1 ≤ c &lt; 10) biçiminde yazılırsa k kaç olur?",
          "A city uses {a} · 10<sup>{p}</sup> litres of water a year and has a population of {b} · 10<sup>{q}</sup>. The yearly amount per person is written as c · 10<sup>k</sup> litres (1 ≤ c &lt; 10). What is k?",
          "Eine Stadt verbraucht im Jahr {a} · 10<sup>{p}</sup> Liter Wasser und hat {b} · 10<sup>{q}</sup> Einwohner. Die jährliche Menge pro Person wird als c · 10<sup>k</sup> Liter (1 ≤ c &lt; 10) geschrieben. Wie groß ist k?"),
        S(["Katsayılar ve kuvvetler ayrı bölünür: ({a} : {b}) · 10<sup>{=p-q}</sup>.", "{if:a < b|{a} : {b} sayısı 1'den küçük olduğundan 10 ile çarpılır, üs bir azalır: k = {x}.|{a} : {b} sayısı 1 ile 10 arasındadır: k = {x}.}"],
          ["Divide the coefficients and the powers separately: ({a} : {b}) · 10<sup>{=p-q}</sup>.", "{if:a < b|{a} : {b} is less than 1, so it is multiplied by 10 and the exponent goes down by one: k = {x}.|{a} : {b} is between 1 and 10: k = {x}.}"],
          ["Koeffizienten und Potenzen getrennt dividieren: ({a} : {b}) · 10<sup>{=p-q}</sup>.", "{if:a < b|{a} : {b} ist kleiner als 1, wird also mit 10 multipliziert, und der Exponent sinkt um eins: k = {x}.|{a} : {b} liegt zwischen 1 und 10: k = {x}.}"])),
      K({ z: { min: 3, max: 9 }, a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, x: "z + 1", d1: "z", d2: "z + 2", d3: "z + 3", d4: "2 * z" },
        [],
        T("Bir hücrenin çapı metre cinsinden 0, sayısıyla başlıyor; virgülden sonra {z} tane sıfır ve ardından {a}{b} rakamları geliyor. Bu uzunluk {a},{b} · 10<sup>−k</sup> metre biçiminde yazılırsa k kaçtır?",
          "The diameter of a cell, in metres, starts with 0. and has {z} zeros after the decimal point followed by the digits {a}{b}. If this length is written as {a}.{b} · 10<sup>−k</sup> metres, what is k?",
          "Der Durchmesser einer Zelle in Metern beginnt mit 0, ; nach dem Komma folgen {z} Nullen und dann die Ziffern {a}{b}. Wird die Länge als {a},{b} · 10<sup>−k</sup> Meter geschrieben, wie groß ist k?"),
        S(["Virgül, sıfırdan farklı ilk rakamın ({a}) hemen sağına gelene kadar sağa kaydırılır.", "Bunun için {z} sıfır ve {a} rakamı geçilir: {=z} + 1 = {x} basamak, k = {x}."],
          ["Move the decimal point right until it sits just after the first non-zero digit, {a}.", "That passes {z} zeros and the digit {a}: {z} + 1 = {x} places, so k = {x}."],
          ["Das Komma wird nach rechts verschoben, bis es direkt hinter der ersten Ziffer ungleich null steht, {a}.", "Dabei werden {z} Nullen und die Ziffer {a} überschritten: {z} + 1 = {x} Stellen, also k = {x}."])),
      K({ a: { min: 2, max: 9 }, p: { min: 2, max: 7 }, x: "5 + p + if(3 * a >= 10, 1, 0)", d1: "5 + p", d2: "5 * p", d3: "x + 1", d4: "p + 3" },
        ["d1 != x"],
        T("Işık saniyede yaklaşık 3 · 10<sup>5</sup> km yol alır. Işığın {a} · 10<sup>{p}</sup> saniyede aldığı yol c · 10<sup>k</sup> km (1 ≤ c &lt; 10) biçiminde yazılırsa k kaç olur?",
          "Light travels about 3 · 10<sup>5</sup> km per second. The distance light travels in {a} · 10<sup>{p}</sup> seconds is written as c · 10<sup>k</sup> km (1 ≤ c &lt; 10). What is k?",
          "Licht legt pro Sekunde etwa 3 · 10<sup>5</sup> km zurück. Die Strecke, die Licht in {a} · 10<sup>{p}</sup> Sekunden zurücklegt, wird als c · 10<sup>k</sup> km (1 ≤ c &lt; 10) geschrieben. Wie groß ist k?"),
        S(["Yol = hız · süre = 3 · {a} · 10<sup>{=5+p}</sup> = {=3*a} · 10<sup>{=5+p}</sup>.", "{if:3 * a >= 10|{=3*a} = {=3*a/10} · 10 olduğundan k = {x}.|{=3*a} zaten 1 ile 10 arasındadır: k = {x}.}"],
          ["Distance = speed · time = 3 · {a} · 10<sup>{=5+p}</sup> = {=3*a} · 10<sup>{=5+p}</sup>.", "{if:3 * a >= 10|Since {=3*a} = {=3*a/10} · 10, k = {x}.|{=3*a} is already between 1 and 10: k = {x}.}"],
          ["Strecke = Geschwindigkeit · Zeit = 3 · {a} · 10<sup>{=5+p}</sup> = {=3*a} · 10<sup>{=5+p}</sup>.", "{if:3 * a >= 10|Wegen {=3*a} = {=3*a/10} · 10 ist k = {x}.|{=3*a} liegt schon zwischen 1 und 10: k = {x}.}"])),
    ],
  });

  // ---------- 2) Aralıklar ----------
  const AR = { a1: { min: -6, max: -1 }, g1: { min: 2, max: 5 }, g2: { min: 3, max: 6 }, g3: { min: 2, max: 5 }, a2: "a1 + g1", b1: "a2 + g2", b2: "b1 + g3" };
  add({
    id: "mat-9-aralik", topic: "mat-sayilar", level: 2,
    ...K({ ...AR, x: "b1 - a2 - 1", d1: "b1 - a2", d2: "b1 - a2 + 1", d3: "b2 - a1 + 1", d4: "b1 - a2 + 2" },
      [],
      T("Sayı doğrusunda A = [{a1}, {b1}) ve B = ({a2}, {b2}] aralıkları gösterilmiştir. A ∩ B aralığında kaç tam sayı vardır?",
        "The number line shows the intervals A = [{a1}, {b1}) and B = ({a2}, {b2}]. How many integers are in A ∩ B?",
        "Auf dem Zahlenstrahl sind die Intervalle A = [{a1}, {b1}) und B = ({a2}, {b2}] dargestellt. Wie viele ganze Zahlen liegen in A ∩ B?"),
      S(["Kesişim iki aralığın ortak kısmıdır: A ∩ B = ({a2}, {b1}).", "İki uç da dahil değil; tam sayılar {=a2+1}, …, {=b1-1}: {x} tane."],
        ["The intersection is the common part: A ∩ B = ({a2}, {b1}).", "Neither end is included; the integers are {=a2+1}, …, {=b1-1}: {x} of them."],
        ["Der Durchschnitt ist der gemeinsame Teil: A ∩ B = ({a2}, {b1}).", "Beide Enden gehören nicht dazu; die ganzen Zahlen sind {=a2+1}, …, {=b1-1}: also {x}."])),
    // Kurgular: kesişim, birleşim, birleşimin uzunluğu, fark, eşitsizlik sistemiyle tam sayıların toplamı
    scenarios: [
      {},
      K({ ...AR, x: "b2 - a1 + 1", d1: "b2 - a1", d2: "b2 - a1 - 1", d3: "b1 - a2 - 1", d4: "b2 - a1 + 2" },
        [],
        T("Sayı doğrusunda A = [{a1}, {b1}) ve B = ({a2}, {b2}] aralıkları verilmiştir. A ∪ B kümesinde kaç tam sayı vardır?",
          "The number line shows A = [{a1}, {b1}) and B = ({a2}, {b2}]. How many integers are in A ∪ B?",
          "Auf dem Zahlenstrahl sind A = [{a1}, {b1}) und B = ({a2}, {b2}] gegeben. Wie viele ganze Zahlen liegen in A ∪ B?"),
        S(["Aralıklar örtüştüğü için A ∪ B = [{a1}, {b2}].", "İki uç da dahil: {b2} − ({a1}) + 1 = {x}."],
          ["The intervals overlap, so A ∪ B = [{a1}, {b2}].", "Both ends are included: {b2} − ({a1}) + 1 = {x}."],
          ["Die Intervalle überlappen, also A ∪ B = [{a1}, {b2}].", "Beide Enden gehören dazu: {b2} − ({a1}) + 1 = {x}."])),
      K({ ...AR, x: "b2 - a1", d1: "b2 - a1 + 1", d2: "(b1 - a1) + (b2 - a2)", d3: "b1 - a2", d4: "b2 + a1 + 20" },
        [],
        T("Şekildeki A = [{a1}, {b1}) ve B = ({a2}, {b2}] aralıkları için A ∪ B aralığının uzunluğu kaç birimdir?",
          "For the intervals A = [{a1}, {b1}) and B = ({a2}, {b2}] in the figure, how long is the interval A ∪ B?",
          "Wie lang ist für die abgebildeten Intervalle A = [{a1}, {b1}) und B = ({a2}, {b2}] das Intervall A ∪ B?"),
        S(["A ∪ B = [{a1}, {b2}].", "Uzunluk = {b2} − ({a1}) = {x}; ortak kısım iki kez sayılmaz."],
          ["A ∪ B = [{a1}, {b2}].", "Length = {b2} − ({a1}) = {x}; the common part is not counted twice."],
          ["A ∪ B = [{a1}, {b2}].", "Länge = {b2} − ({a1}) = {x}; der gemeinsame Teil wird nicht doppelt gezählt."])),
      K({ ...AR, x: "a2 - a1 + 1", d1: "a2 - a1", d2: "b1 - a1", d3: "a2 - a1 + 2", d4: "b1 - a2 - 1" },
        [],
        T("Şekilde gösterilen A = [{a1}, {b1}) ve B = ({a2}, {b2}] aralıkları için A − B kümesinde kaç tam sayı vardır?",
          "For the intervals A = [{a1}, {b1}) and B = ({a2}, {b2}] shown, how many integers are in A − B?",
          "Wie viele ganze Zahlen liegen für die dargestellten Intervalle A = [{a1}, {b1}) und B = ({a2}, {b2}] in A \\ B?"),
        S(["A − B, A'nın B'de olmayan kısmıdır: [{a1}, {a2}].", "{a2} sayısı B'de değildir, bu yüzden A − B'ye girer.", "Tam sayılar {a1}, …, {a2}: {x} tane."],
          ["A − B is the part of A not in B: [{a1}, {a2}].", "{a2} is not in B, so it belongs to A − B.", "The integers {a1}, …, {a2}: {x} of them."],
          ["A \\ B ist der Teil von A, der nicht in B liegt: [{a1}, {a2}].", "{a2} liegt nicht in B, gehört also zu A \\ B.", "Ganze Zahlen {a1}, …, {a2}: also {x}."])),
      K({ ...AR, n: "b1 - a2 - 1", x: "n * (a2 + b1) / 2", d1: "n * (a2 + b1) / 2 + b1", d2: "(n + 1) * (a2 + b1) / 2", d3: "a2 + b1", d4: "n * (a2 + b1)" },
        ["a2 + b1 > 0", "n >= 2"],
        T("{a1} ≤ x &lt; {b1} ve {a2} &lt; x ≤ {b2} eşitsizliklerinin ikisini birden sağlayan tam sayıların toplamı kaçtır?",
          "What is the sum of the integers x that satisfy both {a1} ≤ x &lt; {b1} and {a2} &lt; x ≤ {b2}?",
          "Wie groß ist die Summe der ganzen Zahlen x, die sowohl {a1} ≤ x &lt; {b1} als auch {a2} &lt; x ≤ {b2} erfüllen?"),
        S(["İkisini birden sağlayanlar: {a2} &lt; x &lt; {b1}.", "Tam sayılar {=a2+1}, …, {=b1-1}; {n} tane.", "Toplam: {n} · ({=a2+1} + {=b1-1}) / 2 = {x}."],
          ["Both hold when {a2} &lt; x &lt; {b1}.", "The integers {=a2+1}, …, {=b1-1}; {n} of them.", "Sum: {n} · ({=a2+1} + {=b1-1}) / 2 = {x}."],
          ["Beide gelten für {a2} &lt; x &lt; {b1}.", "Die ganzen Zahlen {=a2+1}, …, {=b1-1}; also {n}.", "Summe: {n} · ({=a2+1} + {=b1-1}) / 2 = {x}."])),
    ],
  });

  // ---------- 3) Tablodan doğrusal model ----------
  add({
    id: "mat-9-dogrusal-model", topic: "mat-fonksiyon", level: 1,
    ...K({ s0u: { min: 2, max: 10 }, mu: { min: 2, max: 10 }, s0: "50 * s0u", m: "25 * mu", M: { min: 8, max: 24 }, x: "s0 + M * m", d1: "M * m", d2: "s0 + (M - 1) * m", d3: "s0 + 3 * m * M / 3 + m", d4: "(s0 + m) * M" },
      [],
      T("Tabloda Elif'in kumbarasındaki paranın aylara göre değişimi verilmiştir. Her ay aynı miktarda para eklediğine göre {M}. ayın sonunda kumbarada kaç TL olur?",
        "The table shows how the money in Elif's piggy bank changes month by month. She adds the same amount every month. How many TL will be in it at the end of month {M}?",
        "Die Tabelle zeigt, wie sich das Geld in Elifs Sparschwein Monat für Monat ändert. Sie legt jeden Monat denselben Betrag hinein. Wie viele TL sind nach Monat {M} darin?"),
      S(["Her ay {m} TL artıyor; başlangıç {s0} TL.", "Birikim = {s0} + {m} · ay.", "{M}. ay: {s0} + {m} · {M} = {x} TL."],
        ["It rises by {m} TL each month; it starts at {s0} TL.", "Savings = {s0} + {m} · month.", "Month {M}: {s0} + {m} · {M} = {x} TL."],
        ["Es steigt jeden Monat um {m} TL; der Anfang ist {s0} TL.", "Erspartes = {s0} + {m} · Monat.", "Monat {M}: {s0} + {m} · {M} = {x} TL."])),
    // Kurgular: birikim, eriyen mum, dolan depo, yükseklikle sıcaklık, telefon faturasının sabit ücreti
    scenarios: [
      {},
      K({ r: { min: 2, max: 5 }, n: { min: 6, max: 12 }, L: "r * n", x: "n", d1: "n - 3", d2: "L", d3: "n + 1", d4: "L / 2" },
        ["d4 != n", "d4 != n + 1", "d4 != n - 3"],
        T("Tabloda yanan bir mumun boyunun saatlere göre değişimi verilmiştir. Mum sabit hızla eridiğine göre yakıldıktan kaç saat sonra tamamen biter?",
          "The table shows how the length of a burning candle changes hour by hour. It burns at a constant rate. How many hours after lighting will it be used up?",
          "Die Tabelle zeigt, wie sich die Länge einer brennenden Kerze stündlich ändert. Sie brennt gleichmäßig ab. Nach wie vielen Stunden ist sie aufgebraucht?"),
        S(["Mum her saat {r} cm kısalıyor; başta {L} cm.", "Boy = {L} − {r} · t = 0 ⇒ t = {L} / {r} = {x} saat."],
          ["The candle gets {r} cm shorter each hour; it starts at {L} cm.", "Length = {L} − {r} · t = 0 ⇒ t = {L} / {r} = {x} hours."],
          ["Die Kerze wird jede Stunde {r} cm kürzer; anfangs {L} cm.", "Länge = {L} − {r} · t = 0 ⇒ t = {L} / {r} = {x} Stunden."])),
      K({ v0: { min: 20, max: 80 }, k: { min: 2, max: 8 }, Tm: { min: 25, max: 60 }, x: "v0 + k * Tm", d1: "k * Tm", d2: "v0 + 5 * k * Tm", d3: "v0 + k * (Tm - 5)", d4: "v0 * Tm / 5" },
        ["v0 % 5 == 0", "Tm % 5 == 0"],
        T("Bir depoya musluktan sabit hızla su akıyor. Tabloda depodaki su miktarının dakikalara göre değişimi verilmiştir. Musluk açıldıktan {Tm} dakika sonra depoda kaç litre su olur?",
          "Water flows into a tank at a constant rate. The table shows the amount of water in the tank minute by minute. How many litres are in the tank {Tm} minutes after the tap is opened?",
          "Wasser fließt gleichmäßig in einen Tank. Die Tabelle zeigt die Wassermenge im Tank im Minutentakt. Wie viele Liter sind {Tm} Minuten nach dem Öffnen des Hahns im Tank?"),
        S(["5 dakikada {=5*k} L artıyor; dakikada {k} L.", "Su = {v0} + {k} · t.", "{Tm}. dakika: {v0} + {k} · {Tm} = {x} L."],
          ["It rises by {=5*k} L every 5 minutes; that is {k} L per minute.", "Water = {v0} + {k} · t.", "Minute {Tm}: {v0} + {k} · {Tm} = {x} L."],
          ["Alle 5 Minuten kommen {=5*k} L dazu, also {k} L pro Minute.", "Wasser = {v0} + {k} · t.", "Minute {Tm}: {v0} + {k} · {Tm} = {x} L."])),
      K({ T0: { min: 24, max: 34 }, h: { min: 2, max: 6 }, x: "T0 - 6 * h", d1: "T0 - 3 * h", d2: "T0 - 6 * h - 3", d3: "6 * h", d4: "T0 - 6 * h + 6" },
        ["x > 0"],
        T("Bir dağa tırmanan ekip, yükseldikçe sıcaklığın tablodaki gibi düzenli olarak azaldığını gözlüyor. Ölçüm başladığı yerden {=1000*h} m yukarıda sıcaklık kaç °C olur?",
          "A team climbing a mountain notices that the temperature drops steadily with height, as in the table. What is the temperature {=1000*h} m above the starting point, in °C?",
          "Ein Team, das einen Berg besteigt, beobachtet, dass die Temperatur mit der Höhe gleichmäßig sinkt (siehe Tabelle). Wie viel °C sind es {=1000*h} m über dem Startpunkt?"),
        S(["Her 500 m'de sıcaklık 3 °C düşüyor; 1000 m'de 6 °C.", "{=1000*h} m'de düşüş: 6 · {h} = {=6*h} °C.", "Sıcaklık: {T0} − {=6*h} = {x} °C."],
          ["The temperature drops 3 °C every 500 m, so 6 °C per 1000 m.", "Drop at {=1000*h} m: 6 · {h} = {=6*h} °C.", "Temperature: {T0} − {=6*h} = {x} °C."],
          ["Die Temperatur sinkt alle 500 m um 3 °C, also 6 °C pro 1000 m.", "Abnahme bei {=1000*h} m: 6 · {h} = {=6*h} °C.", "Temperatur: {T0} − {=6*h} = {x} °C."]), { unit: "°C" }),
      K({ F: { min: 40, max: 120 }, c: { min: 1, max: 3 }, x: "F", d1: "F + 50 * c", d2: "50 * c", d3: "F - 50 * c", d4: "F + 100 * c" },
        ["F % 10 == 0", "F > 50 * c"],
        T("Bir telefon tarifesinde fatura, konuşma süresine göre tablodaki gibi doğrusal değişiyor. Hiç konuşma yapılmayan bir ayın faturası (sabit ücret) kaç TL olur?",
          "On a phone plan, the bill changes linearly with call time, as in the table. What is the bill for a month with no calls at all (the fixed fee), in TL?",
          "Bei einem Handytarif ändert sich die Rechnung wie in der Tabelle linear mit der Gesprächszeit. Wie hoch ist die Rechnung in einem Monat ohne Gespräche (die Grundgebühr) in TL?"),
        S(["Her 50 dakikada fatura {=50*c} TL artıyor; dakikası {c} TL.", "Sabit ücret: {=F+50*c} − 50 · {c} = {x} TL."],
          ["The bill rises by {=50*c} TL every 50 minutes; {c} TL per minute.", "Fixed fee: {=F+50*c} − 50 · {c} = {x} TL."],
          ["Die Rechnung steigt alle 50 Minuten um {=50*c} TL, also {c} TL pro Minute.", "Grundgebühr: {=F+50*c} − 50 · {c} = {x} TL."])),
    ],
  });
})();
