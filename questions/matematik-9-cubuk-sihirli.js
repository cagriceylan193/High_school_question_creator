// MATEMATİK · 9. sınıf (Maarif MAT.9 Üçgenler ve Sayılar): çubuklarla üçgen eşitsizliği; sihirli karelerde eksik sayılar
// (şekilli) (#271). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-cubuk-sihirli.js olası üçüncü kenarları ve üçlüleri tek tek deneyerek, sihirli kareyi
// satır, sütun ve köşegen toplamlarından eksik kutuyu çözerek bulur.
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
  // çubuklar: [[uzunluk, yazı, sınıf]]; o.alt
  const cubuklar = (f, list, o = {}) => {
    const mx = Math.max(...list.map((c) => c[0])), k = 170 / mx, s = f.svg(310, 30 + list.length * 38 + (o.alt ? 20 : 0));
    list.forEach(([L, et, cls], i) => {
      const y = 26 + i * 38;
      s.add(f.rect(40, y - 6, L * k, 12, cls || "liq", 4), f.rect(40, y - 6, L * k, 12, cls === "ghost" ? "ghost" : "ln", 4), f.text(40 + L * k + 8, y, et, { size: 12, a: "start" }));
    });
    if (o.alt) s.add(f.text(155, 30 + list.length * 38 + 6, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // 3 × 3 sihirli kare; hucre: 9 yazı ("" boş)
  const kare = (f, hucre, o = {}) => {
    const s = f.svg(240, o.alt ? 230 : 210), u = 56, x0 = 36, y0 = 18;
    hucre.forEach((et, i) => {
      const r = Math.floor(i / 3), c = i % 3, x = x0 + c * u, y = y0 + r * u;
      s.add(f.rect(x, y, u, u, et === "?" ? "liq2" : et ? "liq" : "obj"), f.rect(x, y, u, u, "ln"));
      if (et) s.add(f.text(x + u / 2, y + u / 2, et, { size: 16, cls: et === "?" ? "b" : undefined }));
    });
    if (o.alt) s.add(f.text(120, 222, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // Lucas düzeni: merkez c, a, b
  const MS = (v) => [v.c - v.b, v.c + v.a + v.b, v.c - v.a, v.c - v.a + v.b, v.c, v.c + v.a - v.b, v.c + v.a, v.c - v.a - v.b, v.c + v.b].map(String);
  const sec = (h, goster, soru) => h.map((e, i) => (i === soru ? "?" : goster.includes(i) ? e : ""));

  const SEKIL = {
    "mat-9-ucgen-cubuk": [
      (v, f) => cubuklar(f, [[v.a, v.a + " cm"], [v.b, v.b + " cm", "liq2"], [Math.max(v.a, v.b), "? cm", "ghost"]]),
      (v, f) => cubuklar(f, [[v.a, v.a + " cm"], [v.b, v.b + " cm", "liq2"], [v.a + v.b - 1, f.et("en uzun ?", "at most ?", "höchstens ?"), "ghost"]]),
      (v, f) => cubuklar(f, [[v.a, v.a + " cm"], [v.b, v.b + " cm", "liq2"], [Math.max(v.a, v.b), "c cm", "ghost"]], { alt: f.et("c'nin alabileceği değerlerin toplamı = ?", "sum of all possible values of c = ?", "Summe aller möglichen Werte von c = ?") }),
      (v, f) => cubuklar(f, Array.from({ length: v.n }, (_, i) => [i + 1, (i + 1) + " cm", ["liq", "liq2", "liq3"][i % 3]])),
      (v, f) => cubuklar(f, [[v.a, v.a + " cm"], [v.b, v.b + " cm", "liq2"], [v.a + v.b - 1, "c cm", "ghost"]], { alt: f.et("c en uzun kenar, üçgen geniş açılı", "c is the longest side, obtuse triangle", "c ist die längste Seite, stumpfwinklig") }),
    ],
    "mat-9-sihirli-kare": [
      (v, f) => kare(f, sec(MS(v), [1, 2, 4, 7], 0)),
      (v, f) => kare(f, sec(MS(v), [4], -1), { alt: f.et("Sihirli toplam = ?", "magic sum = ?", "Zaubersumme = ?") }),
      (v, f) => kare(f, sec(MS(v), [0, 4, 8], -1), { alt: f.et("Dokuz sayının toplamı = ?", "sum of the nine numbers = ?", "Summe der neun Zahlen = ?") }),
      (v, f) => kare(f, sec(MS(v), [0, 8], 4)),
      (v, f) => kare(f, sec(MS(v), [2, 4], 6)),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Çubuklarla üçgen ----------
  const CB = { a: { min: 3, max: 12 }, b: { min: 3, max: 12 } };
  add({
    id: "mat-9-ucgen-cubuk", topic: "mat-geometri", level: 2,
    ...K({ ...CB, x: "2 * min(a, b) - 1", d1: "2 * min(a, b)", d2: "2 * min(a, b) + 1", d3: "a + b - 1", d4: "min(a, b)" }, ["a != b", "d3 != x"],
      T("Uzunlukları {a} cm ve {b} cm olan iki çubuk ile uzunluğu tam sayı (cm) olan üçüncü bir çubuk uç uca getirilerek şekildeki gibi bir üçgen yapılacaktır. Üçüncü çubuğun uzunluğu kaç farklı değer alabilir?",
        "Two sticks of {a} cm and {b} cm and a third stick of whole-number length (cm) are to form a triangle. How many different lengths can the third stick have?",
        "Zwei Stäbe von {a} cm und {b} cm und ein dritter Stab mit ganzzahliger Länge (cm) sollen ein Dreieck bilden. Wie viele verschiedene Längen kann der dritte Stab haben?"),
      S(["Üçgen eşitsizliği: |{a} − {b}| &lt; c &lt; {a} + {b}.", "{=abs(a-b)} &lt; c &lt; {=a+b}.", "Tam sayılar {=abs(a-b)+1} ile {=a+b-1} arasında (ikisi de dahil): {x} değer."],
        ["Triangle inequality: |{a} − {b}| &lt; c &lt; {a} + {b}.", "{=abs(a-b)} &lt; c &lt; {=a+b}.", "Integers from {=abs(a-b)+1} to {=a+b-1}: {x} values."],
        ["Dreiecksungleichung: |{a} − {b}| &lt; c &lt; {a} + {b}.", "{=abs(a-b)} &lt; c &lt; {=a+b}.", "Ganze Zahlen von {=abs(a-b)+1} bis {=a+b-1}: {x} Werte."])),
    // Kurgular: değer sayısı, en uzun değer, değerlerin toplamı, 1..n çubuklardan üçgen sayısı, geniş açılı üçgen
    scenarios: [
      {},
      K({ ...CB, x: "a + b - 1", d1: "a + b", d2: "a + b + 1", d3: "abs(a - b) + 1", d4: "max(a, b)" }, ["a != b"],
        T("Uzunlukları {a} cm ve {b} cm olan iki çubukla, uzunluğu tam sayı olan üçüncü bir çubuk kullanılarak üçgen yapılacaktır. Üçüncü çubuk en çok kaç cm olabilir?",
          "A triangle is made from sticks of {a} cm and {b} cm and a third stick of whole-number length. At most how long can the third stick be?",
          "Aus Stäben von {a} cm und {b} cm und einem dritten mit ganzzahliger Länge wird ein Dreieck gebaut. Wie lang darf der dritte Stab höchstens sein?"),
        S(["Üçüncü kenar diğer ikisinin toplamından küçük olmalı: c &lt; {=a+b}.", "Tam sayı olduğundan en büyük değer {=a+b} − 1.", "c = {x} cm."],
          ["The third side must be less than the sum of the others: c &lt; {=a+b}.", "Being a whole number, its largest value is {=a+b} − 1.", "c = {x} cm."],
          ["Die dritte Seite muss kleiner als die Summe der anderen sein: c &lt; {=a+b}.", "Als ganze Zahl ist ihr größter Wert {=a+b} − 1.", "c = {x} cm."]), { unit: "cm" }),
      K({ ...CB, x: "(2 * min(a, b) - 1) * max(a, b)", d1: "2 * min(a, b) - 1", d2: "(2 * min(a, b) - 1) * min(a, b)", d3: "(a + b) * min(a, b)", d4: "(2 * min(a, b) - 1) * max(a, b) + a" }, ["a != b"],
        T("Kenarları {a} cm, {b} cm ve c cm olan bir üçgende c bir tam sayıdır. c'nin alabileceği bütün değerlerin toplamı kaçtır?",
          "A triangle has sides {a} cm, {b} cm and c cm, where c is a whole number. What is the sum of all possible values of c?",
          "Ein Dreieck hat die Seiten {a} cm, {b} cm und c cm, wobei c ganzzahlig ist. Wie groß ist die Summe aller möglichen Werte von c?"),
        S(["c değerleri {=abs(a-b)+1}, …, {=a+b-1}: {=2*min(a,b)-1} tane.", "Bu sayılar {=max(a,b)} etrafında simetriktir; ortalamaları {=max(a,b)}.", "Toplam = {=2*min(a,b)-1} · {=max(a,b)} = {x}."],
          ["The values of c are {=abs(a-b)+1}, …, {=a+b-1}: {=2*min(a,b)-1} of them.", "They are symmetric about {=max(a,b)}, so their mean is {=max(a,b)}.", "Sum = {=2*min(a,b)-1} · {=max(a,b)} = {x}."],
          ["Die Werte von c sind {=abs(a-b)+1}, …, {=a+b-1}: {=2*min(a,b)-1} Stück.", "Sie liegen symmetrisch um {=max(a,b)}; ihr Mittel ist {=max(a,b)}.", "Summe = {=2*min(a,b)-1} · {=max(a,b)} = {x}."])),
      K({ n: { min: 4, max: 8 }, x: "pick(n - 3, 1, 3, 7, 13, 22)", d1: "comb(n, 3)", d2: "pick(n - 3, 2, 4, 8, 14, 23)", d3: "pick(n - 3, 1, 3, 7, 13, 22) + n", d4: "n - 2" }, ["d4 != x"],
        T("Şekilde uzunlukları 1 cm, 2 cm, …, {n} cm olan {n} çubuk vardır. Bu çubuklardan üç tanesi seçilerek kaç farklı üçgen yapılabilir?",
          "The figure shows {n} sticks of lengths 1 cm, 2 cm, …, {n} cm. How many different triangles can be made by choosing three of them?",
          "Die Abbildung zeigt {n} Stäbe der Längen 1 cm, 2 cm, …, {n} cm. Wie viele verschiedene Dreiecke kann man mit drei davon bilden?"),
        S(["Üç çubuk a &lt; b &lt; c ise üçgen için yalnız a + b &gt; c koşuluna bakmak yeter.", "En uzun çubuk c için uygun (a, b) çiftlerini sayalım: c = 4, 5, …, {n}.", "Toplam {x} üçgen."],
          ["For sticks a &lt; b &lt; c only a + b &gt; c needs checking.", "Count suitable pairs (a, b) for each longest stick c = 4, 5, …, {n}.", "Total {x} triangles."],
          ["Für Stäbe a &lt; b &lt; c genügt die Prüfung a + b &gt; c.", "Zähle passende Paare (a, b) für jeden längsten Stab c = 4, 5, …, {n}.", "Insgesamt {x} Dreiecke."])),
      K({ ...CB, x: "a + b - 1 - floor(sqrt(a * a + b * b))", d1: "a + b - 1 - max(a, b)", d2: "a + b - 1 - floor(sqrt(a * a + b * b)) + 1", d3: "2 * min(a, b) - 1", d4: "floor(sqrt(a * a + b * b))" }, ["a != b", "x >= 1"],
        T("Kenarları {a} cm, {b} cm ve c cm olan üçgende c en uzun kenardır ve tam sayıdır. Üçgen geniş açılı olduğuna göre c kaç farklı değer alabilir?",
          "A triangle has sides {a} cm, {b} cm and c cm, with c the longest side and a whole number. If the triangle is obtuse, how many values can c take?",
          "Ein Dreieck hat die Seiten {a} cm, {b} cm und c cm; c ist die längste Seite und ganzzahlig. Wenn das Dreieck stumpfwinklig ist, wie viele Werte kann c annehmen?"),
        S(["Geniş açı en uzun kenarın karşısındadır: c² &gt; {a}² + {b}² = {=a*a+b*b}.", "Üçgen olması için c &lt; {=a+b}.", "√{=a*a+b*b} &lt; c &lt; {=a+b} ⇒ c = {=floor(sqrt(a*a+b*b))+1}, …, {=a+b-1}: {x} değer."],
          ["The obtuse angle is opposite the longest side: c² &gt; {a}² + {b}² = {=a*a+b*b}.", "For a triangle, c &lt; {=a+b}.", "√{=a*a+b*b} &lt; c &lt; {=a+b} ⇒ c = {=floor(sqrt(a*a+b*b))+1}, …, {=a+b-1}: {x} values."],
          ["Der stumpfe Winkel liegt der längsten Seite gegenüber: c² &gt; {a}² + {b}² = {=a*a+b*b}.", "Für ein Dreieck gilt c &lt; {=a+b}.", "√{=a*a+b*b} &lt; c &lt; {=a+b} ⇒ c = {=floor(sqrt(a*a+b*b))+1}, …, {=a+b-1}: {x} Werte."])),
    ],
  });

  // ---------- 2) Sihirli kare ----------
  const SK = { c: { min: 6, max: 15 }, a: { min: 1, max: 4 }, b: { min: 1, max: 4 } };
  add({
    id: "mat-9-sihirli-kare", topic: "mat-sayilar", level: 2,
    ...K({ ...SK, x: "c - b", d1: "c + b", d2: "c - a", d3: "c", d4: "c - b + 1" }, ["a != b", "c > a + b", "d2 != x"],
      T("Şekildeki 3 × 3 sihirli karede her satır, sütun ve köşegendeki sayıların toplamı eşittir. Soru işaretli kutuya hangi sayı gelmelidir?",
        "In the 3 × 3 magic square every row, column and diagonal has the same sum. Which number belongs in the box with the question mark?",
        "Im 3 × 3-Zauberquadrat haben alle Zeilen, Spalten und Diagonalen dieselbe Summe. Welche Zahl gehört in das Feld mit dem Fragezeichen?"),
      S(["Ortadaki sütundan sihirli toplam: {=c+a+b} + {c} + {=c-a-b} = {=3*c}.", "Soru işaretli kutuya K diyelim. Üst satırda: K + {=c+a+b} + {=c-a} = {=3*c}.", "K = {=3*c} − {=2*c+b} = {x}."],
        ["The middle column gives the magic sum: {=c+a+b} + {c} + {=c-a-b} = {=3*c}.", "Call the box with the question mark K. Top row: K + {=c+a+b} + {=c-a} = {=3*c}.", "K = {=3*c} − {=2*c+b} = {x}."],
        ["Die mittlere Spalte liefert die Zaubersumme: {=c+a+b} + {c} + {=c-a-b} = {=3*c}.", "Das Feld mit dem Fragezeichen heiße K. Obere Zeile: K + {=c+a+b} + {=c-a} = {=3*c}.", "K = {=3*c} − {=2*c+b} = {x}."])),
    // Kurgular: eksik köşe, merkezden sihirli toplam, köşegenden dokuz sayının toplamı, karşılıklı köşelerden merkez, ters köşegenden köşe
    scenarios: [
      {},
      K({ ...SK, x: "3 * c", d1: "c", d2: "9 * c", d3: "2 * c", d4: "3 * c + 3" }, ["a != b", "c > a + b"],
        T("Şekildeki 3 × 3 sihirli karede 1'er kez kullanılan dokuz farklı sayı vardır ve ortadaki kutuda {c} yazmaktadır. Her satır, sütun ve köşegenin toplamı (sihirli toplam) kaçtır?",
          "The 3 × 3 magic square holds nine different numbers and the centre box shows {c}. What is the sum of each row, column and diagonal (the magic sum)?",
          "Das 3 × 3-Zauberquadrat enthält neun verschiedene Zahlen, in der Mitte steht {c}. Wie groß ist die Summe jeder Zeile, Spalte und Diagonale (die Zaubersumme)?"),
        S(["Ortadan geçen dört doğru (orta satır, orta sütun, iki köşegen) toplanınca merkez 4 kez, diğer sayılar 1 kez sayılır: 4S = (dokuz sayının toplamı) + 3 · {c}.", "Dokuz sayının toplamı 3S olduğundan 4S = 3S + 3 · {c}.", "S = 3 · {c} = {x}."],
          ["Adding the four lines through the centre counts the centre 4 times and every other number once: 4S = (sum of all nine) + 3 · {c}.", "The sum of all nine is 3S, so 4S = 3S + 3 · {c}.", "S = 3 · {c} = {x}."],
          ["Die vier Linien durch die Mitte zählen die Mitte 4-mal, alle anderen Zahlen einmal: 4S = (Summe aller neun) + 3 · {c}.", "Die Summe aller neun ist 3S, also 4S = 3S + 3 · {c}.", "S = 3 · {c} = {x}."])),
      K({ ...SK, x: "9 * c", d1: "3 * c", d2: "6 * c", d3: "9 * c + b", d4: "c * c" }, ["a != b", "c > a + b"],
        T("Şekildeki 3 × 3 sihirli karenin bir köşegeninde {=c-b}, {c} ve {=c+b} sayıları vardır. Karedeki dokuz sayının toplamı kaçtır?",
          "One diagonal of the 3 × 3 magic square holds {=c-b}, {c} and {=c+b}. What is the sum of all nine numbers?",
          "Eine Diagonale des 3 × 3-Zauberquadrats enthält {=c-b}, {c} und {=c+b}. Wie groß ist die Summe aller neun Zahlen?"),
        S(["Sihirli toplam, köşegenden: {=c-b} + {c} + {=c+b} = {=3*c}.", "Üç satırın her biri {=3*c} eder.", "Toplam = 3 · {=3*c} = {x}."],
          ["Magic sum from the diagonal: {=c-b} + {c} + {=c+b} = {=3*c}.", "Each of the three rows adds to {=3*c}.", "Total = 3 · {=3*c} = {x}."],
          ["Zaubersumme aus der Diagonale: {=c-b} + {c} + {=c+b} = {=3*c}.", "Jede der drei Zeilen ergibt {=3*c}.", "Summe = 3 · {=3*c} = {x}."])),
      K({ ...SK, x: "c", d1: "2 * c", d2: "c + b", d3: "3 * c", d4: "c - 1" }, ["a != b", "c > a + b", "d2 != d1"],
        T("Şekildeki 3 × 3 sihirli karenin iki karşılıklı köşesinde {=c-b} ve {=c+b} sayıları vardır. Sihirli karede ortadaki sayı, karşılıklı köşelerdeki sayıların ortalamasıdır. Ortadaki kutuya hangi sayı gelir?",
          "Two opposite corners of the 3 × 3 magic square hold {=c-b} and {=c+b}. In a magic square the centre is the mean of any two opposite corners. Which number goes in the centre?",
          "Zwei gegenüberliegende Ecken des 3 × 3-Zauberquadrats enthalten {=c-b} und {=c+b}. Im Zauberquadrat ist die Mitte das Mittel zweier gegenüberliegender Ecken. Welche Zahl steht in der Mitte?"),
        S(["Köşegen toplamı: {=c-b} + m + {=c+b} = S ve S = 3m.", "{=2*c} + m = 3m ⇒ 2m = {=2*c}.", "m = {x}."],
          ["Diagonal sum: {=c-b} + m + {=c+b} = S, and S = 3m.", "{=2*c} + m = 3m ⇒ 2m = {=2*c}.", "m = {x}."],
          ["Diagonalsumme: {=c-b} + m + {=c+b} = S und S = 3m.", "{=2*c} + m = 3m ⇒ 2m = {=2*c}.", "m = {x}."])),
      K({ ...SK, x: "c + a", d1: "c - a", d2: "2 * c", d3: "c", d4: "c + a + 1" }, ["a != b", "c > a + b"],
        T("Şekildeki 3 × 3 sihirli karenin sağ üst köşesinde {=c-a}, ortasında {c} yazıyor. Sol alt köşeye hangi sayı gelmelidir?",
          "The top-right corner of the 3 × 3 magic square shows {=c-a} and the centre shows {c}. Which number belongs in the bottom-left corner?",
          "Im 3 × 3-Zauberquadrat steht oben rechts {=c-a}, in der Mitte {c}. Welche Zahl gehört in die Ecke unten links?"),
        S(["Sihirli toplam 3 · {c} = {=3*c}.", "Soru işaretli kutuya K diyelim. Sağ üstten sol alta köşegen: {=c-a} + {c} + K = {=3*c}.", "K = {=3*c} − {=2*c-a} = {x}."],
          ["Magic sum 3 · {c} = {=3*c}.", "Call the box with the question mark K. Diagonal from top right to bottom left: {=c-a} + {c} + K = {=3*c}.", "K = {=3*c} − {=2*c-a} = {x}."],
          ["Zaubersumme 3 · {c} = {=3*c}.", "Das Feld mit dem Fragezeichen heiße K. Diagonale von oben rechts nach unten links: {=c-a} + {c} + K = {=3*c}.", "K = {=3*c} − {=2*c-a} = {x}."])),
    ],
  });
})();
