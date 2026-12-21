// MATEMATİK · AYT fonksiyonlar, üstel ve logaritmik denklemler — tanım ve görüntü kümesi, logaritmik eşitsizlik,
// üstel denklemlerde değişken değiştirme (#241).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız AYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-fonksiyon4.js bağımsız olarak tam sayıları tek tek deneyerek ve fonksiyonu ince tarayarak
// yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (topic, grade) => (t) => QB.add({ subject: "matematik", topic, grade, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const fonk = add("mat-fonksiyon", 11);
  const log = add("mat-logaritma", 11);

  // ---------- 1) Orta: tanım kümesi ----------
  fonk({
    id: "mat-ayt-tanim-kumesi", level: 2,
    ...K({ a: { min: -6, max: 4 }, w: { min: 2, max: 9 }, b: "a + w", x: "w + 1", d1: "w", d2: "w - 1", d3: "w + 2", d4: "2 * w + 1" },
      [],
      T("f(x) = √({poly:1,0-a}) + √({b} − x) fonksiyonunun en geniş tanım kümesinde kaç tam sayı vardır?",
        "How many integers are in the largest domain of f(x) = √({poly:1,0-a}) + √({b} − x)?",
        "Wie viele ganze Zahlen liegen im größtmöglichen Definitionsbereich von f(x) = √({poly:1,0-a}) + √({b} − x)?"),
      S(["Karekökün içi negatif olamaz: {poly:1,0-a} ≥ 0 ve {b} − x ≥ 0.", "{a} ≤ x ≤ {b}.", "Tam sayılar {a}, … , {b}: {x} tane."],
        ["A square root needs a non-negative inside: {poly:1,0-a} ≥ 0 and {b} − x ≥ 0.", "{a} ≤ x ≤ {b}.", "The integers {a}, …, {b}: {x} of them."],
        ["Unter der Wurzel darf nichts Negatives stehen: {poly:1,0-a} ≥ 0 und {b} − x ≥ 0.", "{a} ≤ x ≤ {b}.", "Die ganzen Zahlen {a}, …, {b}: {x} Stück."])),
    // Kurgular: iki kök, logaritmalı (açık aralık), kesirli ifadenin tanımsız olduğu yerler, kök içinde kesir, kök içinde ikinci derece
    scenarios: [
      {},
      K({ a: { min: -6, max: 4 }, w: { min: 3, max: 10 }, b: "a + w", x: "w - 1", d1: "w + 1", d2: "w", d3: "w - 2", d4: "2 * w - 1" },
        [],
        T("f(x) = log({poly:1,0-a}) + log({b} − x) fonksiyonunun en geniş tanım kümesinde kaç tam sayı vardır?",
          "How many integers are in the largest domain of f(x) = log({poly:1,0-a}) + log({b} − x)?",
          "Wie viele ganze Zahlen liegen im größtmöglichen Definitionsbereich von f(x) = log({poly:1,0-a}) + log({b} − x)?"),
        S(["Logaritmanın içi pozitif olmalı: {poly:1,0-a} &gt; 0 ve {b} − x &gt; 0.", "{a} &lt; x &lt; {b} (uçlar dahil değil).", "{=a+1}, … , {=b-1}: {x} tam sayı."],
          ["The inside of a logarithm must be positive: {poly:1,0-a} &gt; 0 and {b} − x &gt; 0.", "{a} &lt; x &lt; {b} (endpoints excluded).", "{=a+1}, …, {=b-1}: {x} integers."],
          ["Das Argument des Logarithmus muss positiv sein: {poly:1,0-a} &gt; 0 und {b} − x &gt; 0.", "{a} &lt; x &lt; {b} (ohne Randpunkte).", "{=a+1}, …, {=b-1}: {x} ganze Zahlen."])),
      K({ k: { min: 2, max: 9 }, c: { min: -6, max: 6 }, K2: "k * k", x: "2 * k + c", d1: "2 * k", d2: "k + c", d3: "c - 2 * k", d4: "k * k + c" },
        ["c != 0", "abs(c) != k", "x != 0"],
        T("f(x) = (x + 1) / (x<sup>2</sup> − {K2}) fonksiyonunun tanımsız olduğu x değerlerinin toplamı a, en büyüğü b olduğuna göre a + 2b + ({c}) kaçtır?",
          "Let a be the sum and b the largest of the x-values where f(x) = (x + 1) / (x<sup>2</sup> − {K2}) is not defined. What is a + 2b + ({c})?",
          "Sei a die Summe und b der größte der x-Werte, an denen f(x) = (x + 1) / (x<sup>2</sup> − {K2}) nicht definiert ist. Wie groß ist a + 2b + ({c})?"),
        S(["Payda sıfır olamaz: x<sup>2</sup> − {K2} = 0 ⇒ x = −{k} ya da x = {k}.", "a = −{k} + {k} = 0, b = {k}.", "0 + 2 · {k} + ({c}) = {x}."],
          ["The denominator cannot be zero: x<sup>2</sup> − {K2} = 0 ⇒ x = −{k} or x = {k}.", "a = −{k} + {k} = 0, b = {k}.", "0 + 2 · {k} + ({c}) = {x}."],
          ["Der Nenner darf nicht null sein: x<sup>2</sup> − {K2} = 0 ⇒ x = −{k} oder x = {k}.", "a = −{k} + {k} = 0, b = {k}.", "0 + 2 · {k} + ({c}) = {x}."])),
      K({ a: { min: -6, max: 4 }, w: { min: 2, max: 9 }, b: "a + w", x: "w", d1: "w + 1", d2: "w - 1", d3: "w + 2", d4: "2 * w" },
        [],
        T("f(x) = √(({poly:1,0-a}) / ({b} − x)) ifadesini gerçel sayı yapan x tam sayılarının sayısı kaçtır?",
          "For how many integers x is f(x) = √(({poly:1,0-a}) / ({b} − x)) a real number?",
          "Für wie viele ganze Zahlen x ist f(x) = √(({poly:1,0-a}) / ({b} − x)) eine reelle Zahl?"),
        S(["Kesir ≥ 0 olmalı ve payda sıfır olamaz.", "İşaret tablosu: {a} ≤ x &lt; {b} (x = {b} paydayı sıfırlar).", "{a}, … , {=b-1}: {x} tam sayı."],
          ["The fraction must be ≥ 0 and the denominator cannot be zero.", "Sign table: {a} ≤ x &lt; {b} (x = {b} makes the denominator zero).", "{a}, …, {=b-1}: {x} integers."],
          ["Der Bruch muss ≥ 0 sein, und der Nenner darf nicht null werden.", "Vorzeichentabelle: {a} ≤ x &lt; {b} (x = {b} macht den Nenner null).", "{a}, …, {=b-1}: {x} ganze Zahlen."])),
      K({ k: { min: 2, max: 9 }, K2: "k * k", x: "2 * k - 1", d1: "2 * k + 1", d2: "2 * k", d3: "k", d4: "k - 1" },
        [],
        T("f(x) = √(x<sup>2</sup> − {K2}) fonksiyonunun en geniş tanım kümesinde bulunmayan kaç tam sayı vardır?",
          "How many integers are not in the largest domain of f(x) = √(x<sup>2</sup> − {K2})?",
          "Wie viele ganze Zahlen liegen nicht im größtmöglichen Definitionsbereich von f(x) = √(x<sup>2</sup> − {K2})?"),
        S(["x<sup>2</sup> − {K2} ≥ 0 ⇔ x ≤ −{k} ya da x ≥ {k}.", "Tanım kümesinde olmayanlar −{k} &lt; x &lt; {k}.", "−{=k-1}, … , {=k-1}: {x} tam sayı."],
          ["x<sup>2</sup> − {K2} ≥ 0 ⇔ x ≤ −{k} or x ≥ {k}.", "Not in the domain: −{k} &lt; x &lt; {k}.", "−{=k-1}, …, {=k-1}: {x} integers."],
          ["x<sup>2</sup> − {K2} ≥ 0 ⇔ x ≤ −{k} oder x ≥ {k}.", "Nicht im Definitionsbereich: −{k} &lt; x &lt; {k}.", "−{=k-1}, …, {=k-1}: {x} ganze Zahlen."])),
    ],
  });

  // ---------- 2) Orta: görüntü kümesi ----------
  fonk({
    id: "mat-ayt-goruntu-kumesi", level: 2,
    ...K({ m: { min: 2, max: 4 }, c: { min: -5, max: 6 }, a: { min: -3, max: 1 }, w: { min: 2, max: 5 }, b: "a + w", x: "m * w + 1", d1: "w + 1", d2: "m * w", d3: "m * (w + 1)", d4: "m * w + 2" },
      ["c != 0"],
      T("f: [{a}, {b}] → ℝ, f(x) = {m}x " + "{if:c>=0|+ {c}|− {=0-c}}" + " fonksiyonunun görüntü kümesinde kaç tam sayı vardır?",
        "f: [{a}, {b}] → ℝ, f(x) = {m}x " + "{if:c>=0|+ {c}|− {=0-c}}" + ". How many integers are in the range of f?",
        "f: [{a}, {b}] → ℝ, f(x) = {m}x " + "{if:c>=0|+ {c}|− {=0-c}}" + ". Wie viele ganze Zahlen liegen in der Wertemenge von f?"),
      S(["f artan doğrusal fonksiyon: görüntü [f({a}), f({b})].", "f({a}) = {=m*a+c}, f({b}) = {=m*b+c}.", "{=m*a+c} ile {=m*b+c} arasında (uçlar dahil) {x} tam sayı. (Sık hata: yalnız x'in tam sayı değerlerini saymak.)"],
        ["f is an increasing linear function: range [f({a}), f({b})].", "f({a}) = {=m*a+c}, f({b}) = {=m*b+c}.", "From {=m*a+c} to {=m*b+c}: {x} integers. (Common mistake: counting only the integer values of x.)"],
        ["f ist linear und steigend: Wertemenge [f({a}), f({b})].", "f({a}) = {=m*a+c}, f({b}) = {=m*b+c}.", "Von {=m*a+c} bis {=m*b+c}: {x} ganze Zahlen. (Häufiger Fehler: nur ganzzahlige x zählen.)"])),
    // Kurgular: kısıtlı doğrusal, kısıtlı parabolün en büyük değeri, mutlak değerli en küçük değer, kesirli fonksiyonun alamadığı değer, ters parabolün tepe değeri
    scenarios: [
      {},
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "max(a, b) * max(a, b)", d1: "min(a, b) * min(a, b)", d2: "a * a + b * b", d3: "(a + b) * (a + b)", d4: "a * b" },
        ["a != b", "d4 != d1"],
        T("f: [−{a}, {b}] → ℝ, f(x) = x<sup>2</sup> fonksiyonunun alabileceği en büyük değer kaçtır?",
          "f: [−{a}, {b}] → ℝ, f(x) = x<sup>2</sup>. What is the largest value of f?",
          "f: [−{a}, {b}] → ℝ, f(x) = x<sup>2</sup>. Welchen größten Wert nimmt f an?"),
        S(["x<sup>2</sup>, 0'dan uzaklaştıkça büyür.", "Uçların 0'a uzaklıkları {a} ve {b}; büyüğü {=max(a,b)}.", "En büyük değer {=max(a,b)}<sup>2</sup> = {x}."],
          ["x<sup>2</sup> grows as x moves away from 0.", "The endpoints are {a} and {b} away from 0; the larger is {=max(a,b)}.", "The largest value is {=max(a,b)}<sup>2</sup> = {x}."],
          ["x<sup>2</sup> wächst mit dem Abstand von 0.", "Die Ränder sind {a} und {b} von 0 entfernt; der größere ist {=max(a,b)}.", "Größter Wert {=max(a,b)}<sup>2</sup> = {x}."])),
      K({ a: { min: -6, max: 6 }, c: { min: -9, max: 9 }, k: { min: 2, max: 5 }, x: "c", d1: "c + a", d2: "c - a", d3: "k * c", d4: "0" },
        ["a != 0", "c != 0", "abs(c) != abs(a)"],
        T("f(x) = {k} · |{poly:1,0-a}| " + "{if:c>=0|+ {c}|− {=0-c}}" + " fonksiyonunun alabileceği en küçük değer kaçtır?",
          "What is the smallest value of f(x) = {k} · |{poly:1,0-a}| " + "{if:c>=0|+ {c}|− {=0-c}}" + "?",
          "Welchen kleinsten Wert nimmt f(x) = {k} · |{poly:1,0-a}| " + "{if:c>=0|+ {c}|− {=0-c}}" + " an?"),
        S(["|{poly:1,0-a}| ≥ 0 ve x = {a} için 0 olur.", "O noktada f({a}) = {k} · 0 + ({c}).", "En küçük değer {x}."],
          ["|{poly:1,0-a}| ≥ 0 and it is 0 at x = {a}.", "There f({a}) = {k} · 0 + ({c}).", "The smallest value is {x}."],
          ["|{poly:1,0-a}| ≥ 0 und bei x = {a} gleich 0.", "Dort f({a}) = {k} · 0 + ({c}).", "Kleinster Wert {x}."])),
      K({ a: { min: 2, max: 9 }, b: { min: -9, max: 9 }, c: { min: -6, max: 6 }, x: "a", d1: "0 - c", d2: "b / c", d3: "0", d4: "a + 1" },
        ["c != 0", "b != a * c", "b != 0"],
        T("f(x) = ({a}x " + "{if:b>=0|+ {b}|− {=0-b}}" + ") / ({poly:1,c}) fonksiyonunun görüntü kümesinde bulunmayan gerçel sayı kaçtır?",
          "Which real number is not in the range of f(x) = ({a}x " + "{if:b>=0|+ {b}|− {=0-b}}" + ") / ({poly:1,c})?",
          "Welche reelle Zahl liegt nicht in der Wertemenge von f(x) = ({a}x " + "{if:b>=0|+ {b}|− {=0-b}}" + ") / ({poly:1,c})?"),
        S(["y = f(x) yazıp x çekilir: y(x + ({c})) = {a}x + ({b}) ⇒ x(y − {a}) = {b} − ({c})y.", "x = ({b} − ({c})y) / (y − {a}); y = {a} için payda sıfır olur.", "Görüntü kümesinde olmayan değer {x} (başkatsayıların oranı)."],
          ["Write y = f(x) and solve for x: y(x + ({c})) = {a}x + ({b}) ⇒ x(y − {a}) = {b} − ({c})y.", "x = ({b} − ({c})y) / (y − {a}); the denominator is zero for y = {a}.", "The value not in the range is {x} (the ratio of leading coefficients)."],
          ["y = f(x) nach x auflösen: y(x + ({c})) = {a}x + ({b}) ⇒ x(y − {a}) = {b} − ({c})y.", "x = ({b} − ({c})y) / (y − {a}); für y = {a} wird der Nenner null.", "Nicht angenommen wird {x} (Verhältnis der Leitkoeffizienten)."])),
      K({ h: { min: -6, max: 6 }, k: { min: -9, max: 12 }, B: "2 * h", C: "k - h * h", x: "k", d1: "h", d2: "C", d3: "k + h * h", d4: "0 - k" },
        ["h != 0", "C != 0", "k != 0", "abs(h) != abs(k)"],
        T("f(x) = −x<sup>2</sup> " + "{if:B>=0|+ {B}x|− {=0-B}x}" + " " + "{if:C>=0|+ {C}|− {=0-C}}" + " fonksiyonunun görüntü kümesinin en büyük elemanı kaçtır?",
          "What is the largest element of the range of f(x) = −x<sup>2</sup> " + "{if:B>=0|+ {B}x|− {=0-B}x}" + " " + "{if:C>=0|+ {C}|− {=0-C}}" + "?",
          "Welches ist das größte Element der Wertemenge von f(x) = −x<sup>2</sup> " + "{if:B>=0|+ {B}x|− {=0-B}x}" + " " + "{if:C>=0|+ {C}|− {=0-C}}" + "?"),
        S(["Kolları aşağı parabolün en büyük değeri tepe noktasındadır: x = −b/(2a) = {h}.", "f({h}) = −{=h*h} + ({B})({h}) + ({C}).", "= {x}; görüntü kümesi (−∞, {x}]."],
          ["A downward parabola has its largest value at the vertex: x = −b/(2a) = {h}.", "f({h}) = −{=h*h} + ({B})({h}) + ({C}).", "= {x}; the range is (−∞, {x}]."],
          ["Eine nach unten geöffnete Parabel hat ihr Maximum im Scheitel: x = −b/(2a) = {h}.", "f({h}) = −{=h*h} + ({B})({h}) + ({C}).", "= {x}; Wertemenge (−∞, {x}]."])),
    ],
  });

  // ---------- 3) Zor: logaritmik eşitsizlikler ----------
  log({
    id: "mat-ayt-log-esitsizlik", level: 3,
    ...K({ a: { min: -5, max: 5 }, k: { min: 2, max: 5 }, x: "pow(2, k) - 1", d1: "pow(2, k)", d2: "pow(2, k) + a", d3: "2 * k", d4: "pow(2, k) - 2" },
      ["a != 0", "d2 != x", "d2 != d4"],
      T("log<sub>2</sub>({poly:1,0-a}) &lt; {k} eşitsizliğini sağlayan kaç tam sayı vardır?",
        "How many integers satisfy log<sub>2</sub>({poly:1,0-a}) &lt; {k}?",
        "Wie viele ganze Zahlen erfüllen log<sub>2</sub>({poly:1,0-a}) &lt; {k}?"),
      S(["Tanım: {poly:1,0-a} &gt; 0. Taban 2 &gt; 1 olduğundan yön değişmez: {poly:1,0-a} &lt; 2<sup>{k}</sup> = {=pow(2,k)}.", "0 &lt; {poly:1,0-a} &lt; {=pow(2,k)} ⇒ {a} &lt; x &lt; {=a+pow(2,k)}.", "{x} tam sayı. (Sık hata: tanım koşulunu unutmak.)"],
        ["Domain: {poly:1,0-a} &gt; 0. Base 2 &gt; 1, so the direction stays: {poly:1,0-a} &lt; 2<sup>{k}</sup> = {=pow(2,k)}.", "0 &lt; {poly:1,0-a} &lt; {=pow(2,k)} ⇒ {a} &lt; x &lt; {=a+pow(2,k)}.", "{x} integers. (Common mistake: forgetting the domain condition.)"],
        ["Definitionsbereich: {poly:1,0-a} &gt; 0. Basis 2 &gt; 1, also bleibt die Richtung: {poly:1,0-a} &lt; 2<sup>{k}</sup> = {=pow(2,k)}.", "0 &lt; {poly:1,0-a} &lt; {=pow(2,k)} ⇒ {a} &lt; x &lt; {=a+pow(2,k)}.", "{x} ganze Zahlen. (Häufiger Fehler: die Definitionsbedingung vergessen.)"])),
    // Kurgular: taban > 1, taban < 1 (yön değişir), iki logaritmanın toplamı, iki yanlı eşitsizlik, en küçük tam sayı çözümü
    scenarios: [
      {},
      K({ k: { min: 2, max: 5 }, x: "pow(3, k) - 1", d1: "pow(3, k)", d2: "3 * k", d3: "pow(3, k) - 2", d4: "pow(3, k) + 1" },
        [],
        T("log<sub>1/3</sub> x &gt; −{k} eşitsizliğini sağlayan kaç tam sayı vardır?",
          "How many integers satisfy log<sub>1/3</sub> x &gt; −{k}?",
          "Wie viele ganze Zahlen erfüllen log<sub>1/3</sub> x &gt; −{k}?"),
        S(["Taban 1/3 &lt; 1 olduğundan eşitsizliğin yönü değişir: x &lt; (1/3)<sup>−{k}</sup> = {=pow(3,k)}.", "Tanım koşulu x &gt; 0.", "0 &lt; x &lt; {=pow(3,k)}: {x} tam sayı."],
          ["The base 1/3 &lt; 1, so the inequality flips: x &lt; (1/3)<sup>−{k}</sup> = {=pow(3,k)}.", "Domain: x &gt; 0.", "0 &lt; x &lt; {=pow(3,k)}: {x} integers."],
          ["Die Basis 1/3 &lt; 1, also kehrt sich die Ungleichung um: x &lt; (1/3)<sup>−{k}</sup> = {=pow(3,k)}.", "Definitionsbereich: x &gt; 0.", "0 &lt; x &lt; {=pow(3,k)}: {x} ganze Zahlen."])),
      K({ m: { min: 2, max: 9 }, c: { min: 1, max: 5 }, M: "m * (m + c)", x: "m", d1: "m + 1", d2: "m - 1", d3: "m + c", d4: "M" },
        [],
        T("log<sub>{M}</sub> x + log<sub>{M}</sub> ({poly:1,c}) ≤ 1 eşitsizliğini sağlayan kaç tam sayı vardır?",
          "How many integers satisfy log<sub>{M}</sub> x + log<sub>{M}</sub> ({poly:1,c}) ≤ 1?",
          "Wie viele ganze Zahlen erfüllen log<sub>{M}</sub> x + log<sub>{M}</sub> ({poly:1,c}) ≤ 1?"),
        S(["Tanım: x &gt; 0. Toplam, çarpımın logaritmasıdır: x(x + {c}) ≤ {M}.", "x(x + {c}) artandır ve x = {m} için tam {M} olur.", "0 &lt; x ≤ {m}: {x} tam sayı."],
          ["Domain: x &gt; 0. A sum of logs is the log of the product: x(x + {c}) ≤ {M}.", "x(x + {c}) is increasing and equals {M} at x = {m}.", "0 &lt; x ≤ {m}: {x} integers."],
          ["Definitionsbereich: x &gt; 0. Summe der Logarithmen = Logarithmus des Produkts: x(x + {c}) ≤ {M}.", "x(x + {c}) ist steigend und gleich {M} bei x = {m}.", "0 &lt; x ≤ {m}: {x} ganze Zahlen."])),
      K({ a: { min: -6, max: 6 }, k: { min: 2, max: 5 }, x: "pow(2, k) - 2", d1: "pow(2, k) - 1", d2: "pow(2, k)", d3: "2 * k - 1", d4: "pow(2, k) - 3" },
        ["a != 0", "d3 != x", "d3 != d4"],
        T("0 &lt; log<sub>2</sub>({poly:1,0-a}) &lt; {k} koşulunu sağlayan kaç tam sayı vardır?",
          "How many integers satisfy 0 &lt; log<sub>2</sub>({poly:1,0-a}) &lt; {k}?",
          "Wie viele ganze Zahlen erfüllen 0 &lt; log<sub>2</sub>({poly:1,0-a}) &lt; {k}?"),
        S(["Taban 2 &gt; 1: 2<sup>0</sup> &lt; {poly:1,0-a} &lt; 2<sup>{k}</sup>, yani 1 &lt; {poly:1,0-a} &lt; {=pow(2,k)}.", "{=a+1} &lt; x &lt; {=a+pow(2,k)}.", "{x} tam sayı. (Sol uçta logaritma 0 olur; o değer alınmaz.)"],
          ["Base 2 &gt; 1: 2<sup>0</sup> &lt; {poly:1,0-a} &lt; 2<sup>{k}</sup>, i.e. 1 &lt; {poly:1,0-a} &lt; {=pow(2,k)}.", "{=a+1} &lt; x &lt; {=a+pow(2,k)}.", "{x} integers. (At the left end the log is 0, which is excluded.)"],
          ["Basis 2 &gt; 1: 2<sup>0</sup> &lt; {poly:1,0-a} &lt; 2<sup>{k}</sup>, also 1 &lt; {poly:1,0-a} &lt; {=pow(2,k)}.", "{=a+1} &lt; x &lt; {=a+pow(2,k)}.", "{x} ganze Zahlen. (Am linken Rand ist der Logarithmus 0; dieser Wert fällt weg.)"])),
      K({ k: { min: 1, max: 4 }, a: { min: -5, max: 5 }, x: "a + pow(3, k) + 1", d1: "a + pow(3, k)", d2: "pow(3, k) + 1", d3: "a + 3 * k + 1", d4: "a + pow(3, k) + 2" },
        ["a != 0", "d3 != x"],
        T("log<sub>3</sub>({poly:1,0-a}) &gt; {k} eşitsizliğini sağlayan en küçük tam sayı kaçtır?",
          "What is the smallest integer that satisfies log<sub>3</sub>({poly:1,0-a}) &gt; {k}?",
          "Welches ist die kleinste ganze Zahl, die log<sub>3</sub>({poly:1,0-a}) &gt; {k} erfüllt?"),
        S(["Taban 3 &gt; 1: {poly:1,0-a} &gt; 3<sup>{k}</sup> = {=pow(3,k)}.", "x &gt; {=a+pow(3,k)} (bu, tanım koşulunu da sağlar).", "En küçük tam sayı {x}."],
          ["Base 3 &gt; 1: {poly:1,0-a} &gt; 3<sup>{k}</sup> = {=pow(3,k)}.", "x &gt; {=a+pow(3,k)} (which also meets the domain condition).", "The smallest integer is {x}."],
          ["Basis 3 &gt; 1: {poly:1,0-a} &gt; 3<sup>{k}</sup> = {=pow(3,k)}.", "x &gt; {=a+pow(3,k)} (damit ist auch der Definitionsbereich erfüllt).", "Die kleinste ganze Zahl ist {x}."])),
    ],
  });

  // ---------- 4) Orta: üstel denklemlerde değişken değiştirme ----------
  log({
    id: "mat-ayt-ustel-denklem-2", level: 2,
    ...K({ m: { min: 0, max: 4 }, n: { min: 1, max: 5 }, P: "pow(2, m) + pow(2, n)", Q: "pow(2, m + n)", x: "m + n", d1: "P", d2: "Q", d3: "m * n", d4: "m + n + 1" },
      ["m < n", "d3 != x"],
      T("4<sup>x</sup> − {P} · 2<sup>x</sup> + {Q} = 0 denkleminin köklerinin toplamı kaçtır?",
        "What is the sum of the roots of 4<sup>x</sup> − {P} · 2<sup>x</sup> + {Q} = 0?",
        "Wie groß ist die Summe der Lösungen von 4<sup>x</sup> − {P} · 2<sup>x</sup> + {Q} = 0?"),
      S(["2<sup>x</sup> = t dersek 4<sup>x</sup> = t<sup>2</sup>: t<sup>2</sup> − {P}t + {Q} = 0.", "(t − {=pow(2,m)})(t − {=pow(2,n)}) = 0 ⇒ 2<sup>x</sup> = {=pow(2,m)} ya da 2<sup>x</sup> = {=pow(2,n)}.", "x = {m} ya da x = {n}; toplam {x}. (Sık hata: t değerlerinin toplamı olan {P} sayısını vermek.)"],
        ["Let t = 2<sup>x</sup>, so 4<sup>x</sup> = t<sup>2</sup>: t<sup>2</sup> − {P}t + {Q} = 0.", "(t − {=pow(2,m)})(t − {=pow(2,n)}) = 0 ⇒ 2<sup>x</sup> = {=pow(2,m)} or 2<sup>x</sup> = {=pow(2,n)}.", "x = {m} or x = {n}; the sum is {x}. (Common mistake: giving the sum of the t values, {P}.)"],
        ["Setze t = 2<sup>x</sup>, also 4<sup>x</sup> = t<sup>2</sup>: t<sup>2</sup> − {P}t + {Q} = 0.", "(t − {=pow(2,m)})(t − {=pow(2,n)}) = 0 ⇒ 2<sup>x</sup> = {=pow(2,m)} oder 2<sup>x</sup> = {=pow(2,n)}.", "x = {m} oder x = {n}; Summe {x}. (Häufiger Fehler: die Summe der t-Werte, {P}, angeben.)"])),
    // Kurgular: 4^x ile ikinci derece, ortak çarpan parantezi, tabanları eşitleme, 9^x ile ikinci derece, eksi üslü toplam
    scenarios: [
      {},
      K({ k: { min: 1, max: 6 }, j: { min: 1, max: 3 }, c: "pow(2, j) + 1", A: "c - 1", R: "c * pow(2, k)", x: "k", d1: "k + 1", d2: "k - 1", d3: "R / c", d4: "2 * k" },
        ["d3 != x", "d4 != x"],
        T("2<sup>x+{j}</sup> + 2<sup>x</sup> = {R} denklemini sağlayan x kaçtır?",
          "Which x satisfies 2<sup>x+{j}</sup> + 2<sup>x</sup> = {R}?",
          "Welches x erfüllt 2<sup>x+{j}</sup> + 2<sup>x</sup> = {R}?"),
        S(["2<sup>x</sup> ortak çarpan parantezine alınır: 2<sup>x</sup> · (2<sup>{j}</sup> + 1) = 2<sup>x</sup> · {c}.", "2<sup>x</sup> · {c} = {R} ⇒ 2<sup>x</sup> = {=pow(2,k)}.", "x = {x}."],
          ["Factor out 2<sup>x</sup>: 2<sup>x</sup> · (2<sup>{j}</sup> + 1) = 2<sup>x</sup> · {c}.", "2<sup>x</sup> · {c} = {R} ⇒ 2<sup>x</sup> = {=pow(2,k)}.", "x = {x}."],
          ["2<sup>x</sup> ausklammern: 2<sup>x</sup> · (2<sup>{j}</sup> + 1) = 2<sup>x</sup> · {c}.", "2<sup>x</sup> · {c} = {R} ⇒ 2<sup>x</sup> = {=pow(2,k)}.", "x = {x}."])),
      K({ a: { min: 1, max: 9 }, x: "3 * a", d1: "a", d2: "2 * a", d3: "3 * a / 2", d4: "a + 3" },
        ["d4 != x", "d4 != d1", "d4 != d2"],
        T("9<sup>x</sup> ile 27<sup>x − {a}</sup> sayıları eşit olduğuna göre x kaçtır?",
          "The numbers 9<sup>x</sup> and 27<sup>x − {a}</sup> are equal. What is x?",
          "Die Zahlen 9<sup>x</sup> und 27<sup>x − {a}</sup> sind gleich. Wie groß ist x?"),
        S(["Tabanlar 3'ün kuvveti yazılır: 3<sup>2x</sup> = 3<sup>3(x − {a})</sup>.", "2x = 3x − {=3*a}.", "x = {x}."],
          ["Write both bases as powers of 3: 3<sup>2x</sup> = 3<sup>3(x − {a})</sup>.", "2x = 3x − {=3*a}.", "x = {x}."],
          ["Beide Basen als Potenzen von 3: 3<sup>2x</sup> = 3<sup>3(x − {a})</sup>.", "2x = 3x − {=3*a}.", "x = {x}."])),
      K({ m: { min: 0, max: 3 }, n: { min: 1, max: 4 }, P: "pow(3, m) + pow(3, n)", Q: "pow(3, m + n)", x: "n", d1: "m", d2: "pow(3, n)", d3: "m + n", d4: "n + 1" },
        ["m < n", "d3 != x", "d1 != d4"],
        T("9<sup>x</sup> − {P} · 3<sup>x</sup> + {Q} = 0 denkleminin büyük kökü kaçtır?",
          "What is the larger root of 9<sup>x</sup> − {P} · 3<sup>x</sup> + {Q} = 0?",
          "Wie groß ist die größere Lösung von 9<sup>x</sup> − {P} · 3<sup>x</sup> + {Q} = 0?"),
        S(["3<sup>x</sup> = t: t<sup>2</sup> − {P}t + {Q} = 0.", "t = {=pow(3,m)} ya da t = {=pow(3,n)}.", "3<sup>x</sup> = {=pow(3,n)} ⇒ büyük kök x = {x}."],
          ["Let 3<sup>x</sup> = t: t<sup>2</sup> − {P}t + {Q} = 0.", "t = {=pow(3,m)} or t = {=pow(3,n)}.", "3<sup>x</sup> = {=pow(3,n)} ⇒ the larger root is x = {x}."],
          ["Setze 3<sup>x</sup> = t: t<sup>2</sup> − {P}t + {Q} = 0.", "t = {=pow(3,m)} oder t = {=pow(3,n)}.", "3<sup>x</sup> = {=pow(3,n)} ⇒ größere Lösung x = {x}."])),
      K({ k: { min: 1, max: 5 }, P: "pow(2, k) + 1", x: "k", d1: "0 - k", d2: "0", d3: "k + 1", d4: "2 * k" },
        ["d4 != x"],
        T("2<sup>x</sup> + 2<sup>{k}−x</sup> = {P} denkleminin köklerinin en büyüğü kaçtır?",
          "What is the largest root of 2<sup>x</sup> + 2<sup>{k}−x</sup> = {P}?",
          "Wie groß ist die größte Lösung von 2<sup>x</sup> + 2<sup>{k}−x</sup> = {P}?"),
        S(["2<sup>x</sup> = t: t + {=pow(2,k)}/t = {P} ⇒ t<sup>2</sup> − {P}t + {=pow(2,k)} = 0.", "(t − 1)(t − {=pow(2,k)}) = 0 ⇒ 2<sup>x</sup> = 1 ya da 2<sup>x</sup> = {=pow(2,k)}.", "x = 0 ya da x = {k}; en büyüğü {x}."],
          ["Let 2<sup>x</sup> = t: t + {=pow(2,k)}/t = {P} ⇒ t<sup>2</sup> − {P}t + {=pow(2,k)} = 0.", "(t − 1)(t − {=pow(2,k)}) = 0 ⇒ 2<sup>x</sup> = 1 or 2<sup>x</sup> = {=pow(2,k)}.", "x = 0 or x = {k}; the largest is {x}."],
          ["Setze 2<sup>x</sup> = t: t + {=pow(2,k)}/t = {P} ⇒ t<sup>2</sup> − {P}t + {=pow(2,k)} = 0.", "(t − 1)(t − {=pow(2,k)}) = 0 ⇒ 2<sup>x</sup> = 1 oder 2<sup>x</sup> = {=pow(2,k)}.", "x = 0 oder x = {k}; die größte ist {x}."])),
    ],
  });
})();
