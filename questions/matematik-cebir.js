// MATEMATİK · TYT temel matematik — Denklemler ve çarpanlara ayırma (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-cebir.js bağımsız olarak (tam sayıları tek tek deneyerek, sayıları doğrudan hesaplayarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-cebir", grade: 9, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: birinci dereceden denklemler ----------
  add({
    id: "mat-tyt-birinci-derece-denklem", level: 1,
    vars: { a: { min: 2, max: 9 }, x: { min: 2, max: 15 }, b: { min: 1, max: 20 }, c: "a * x + b",
      d1: "(c + b) / a", d2: "c / a", d3: "c - b - a", d4: "x + 1" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{poly:a,b} = {c} denkleminin çözümü kaçtır?",
      "What is the solution of {poly:a,b} = {c}?",
      "Wie lautet die Lösung von {poly:a,b} = {c}?"),
    steps: {
      tr: ["Sabit terim karşıya işaret değiştirerek geçer: {a}x = {c} − {b} = {=c-b}.", "Her iki yan {a} ile bölünür.", "x = {=c-b}/{a} = {x}."],
      en: ["Move the constant to the other side with the opposite sign: {a}x = {c} − {b} = {=c-b}.", "Divide both sides by {a}.", "x = {=c-b}/{a} = {x}."],
      de: ["Die Konstante mit umgekehrtem Vorzeichen auf die andere Seite: {a}x = {c} − {b} = {=c-b}.", "Beide Seiten durch {a} teilen.", "x = {=c-b}/{a} = {x}."],
    },
    // Kurgular: düz denklem, parantezli denklem, iki yanında x olan, iki bilinmeyenli sistem, sayı problemi
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 6 }, x: { min: 2, max: 12 }, b: { min: 1, max: 9 }, c: "a * (x - b)",
          d1: "c / a - b", d2: "(c - b) / a", d3: "c / a", d4: "x + b" },
        where: ["x > b", "c > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{a}(x − {b}) = {c} denkleminin çözümü kaçtır?",
          "What is the solution of {a}(x − {b}) = {c}?",
          "Wie lautet die Lösung von {a}(x − {b}) = {c}?"),
        steps: {
          tr: ["Her iki yan {a} ile bölünür: x − {b} = {=c/a}.", "{b} karşıya geçer.", "x = {=c/a} + {b} = {x}. (Sık hata: parantezi açarken yalnız x'i {a} ile çarpmak.)"],
          en: ["Divide both sides by {a}: x − {b} = {=c/a}.", "Move {b} to the other side.", "x = {=c/a} + {b} = {x}. (Common mistake: multiplying only x by {a} when opening the bracket.)"],
          de: ["Beide Seiten durch {a} teilen: x − {b} = {=c/a}.", "{b} auf die andere Seite bringen.", "x = {=c/a} + {b} = {x}. (Häufiger Fehler: beim Ausmultiplizieren nur x mit {a} malnehmen.)"],
        } },
      { vars: { a: { min: 5, max: 9 }, c: { min: 2, max: 4 }, x: { min: 2, max: 12 }, b: { min: 1, max: 15 }, d: "(a - c) * x - b",
          d1: "(d - b) / (a - c)", d2: "(d + b) / (a + c)", d3: "x + 2", d4: "x - 1" },
        where: ["d > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{poly:a,-b} = {poly:c,d} denklemini sağlayan x kaçtır?",
          "Which x satisfies {poly:a,-b} = {poly:c,d}?",
          "Welches x erfüllt {poly:a,-b} = {poly:c,d}?"),
        steps: {
          tr: ["x'li terimler sola, sayılar sağa: {a}x − {c}x = {d} + {b}.", "{=a-c}x = {=d+b}.", "x = {=d+b}/{=a-c} = {x}."],
          en: ["Terms with x to the left, numbers to the right: {a}x − {c}x = {d} + {b}.", "{=a-c}x = {=d+b}.", "x = {=d+b}/{=a-c} = {x}."],
          de: ["x-Terme nach links, Zahlen nach rechts: {a}x − {c}x = {d} + {b}.", "{=a-c}x = {=d+b}.", "x = {=d+b}/{=a-c} = {x}."],
        } },
      { vars: { x: { min: 6, max: 30 }, y: { min: 1, max: 20 }, s: "x + y", f: "x - y", d1: "y", d2: "s / 2", d3: "x + 1", d4: "s - 1" },
        where: ["x > y", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x + y = {s} ve x − y = {f} olduğuna göre x kaçtır?",
          "Given x + y = {s} and x − y = {f}, what is x?",
          "Es gilt x + y = {s} und x − y = {f}. Wie groß ist x?"),
        steps: {
          tr: ["İki denklem taraf tarafa toplanır: 2x = {s} + {f} = {=s+f}.", "y'ler birbirini götürür.", "x = {=s+f}/2 = {x}. (Bulunan y = {y} değeri yanlış şık olarak sık seçilir.)"],
          en: ["Add the two equations side by side: 2x = {s} + {f} = {=s+f}.", "The y terms cancel.", "x = {=s+f}/2 = {x}. (The value y = {y} is a common wrong choice.)"],
          de: ["Beide Gleichungen seitenweise addieren: 2x = {s} + {f} = {=s+f}.", "Die y heben sich auf.", "x = {=s+f}/2 = {x}. (Der Wert y = {y} wird oft fälschlich gewählt.)"],
        } },
      { vars: { x: { min: 4, max: 30 }, a: { min: 3, max: 6 }, b: { min: 2, max: 20 }, c: "a * x - b", d1: "(c - b) / a", d2: "c / a", d3: "x + b", d4: "x - 2" },
        where: ["c > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ali aklından bir sayı tutuyor. Bu sayının {a} katından {b} çıkarınca {c} buluyor. Ali'nin tuttuğu sayı kaçtır?",
          "Ali thinks of a number. If he takes {b} away from {a} times the number, he gets {c}. Which number did Ali think of?",
          "Ali denkt sich eine Zahl. Zieht er vom {a}-Fachen der Zahl {b} ab, erhält er {c}. Welche Zahl hat Ali sich gedacht?"),
        steps: {
          tr: ["Tutulan sayı x olsun: {a}x − {b} = {c}.", "{a}x = {c} + {b} = {=c+b}.", "x = {=c+b}/{a} = {x}. (Sık hata: {b} sayısını eklemek yerine çıkarmak.)"],
          en: ["Let the number be x: {a}x − {b} = {c}.", "{a}x = {c} + {b} = {=c+b}.", "x = {=c+b}/{a} = {x}. (Common mistake: subtracting {b} instead of adding it.)"],
          de: ["Die Zahl sei x: {a}x − {b} = {c}.", "{a}x = {c} + {b} = {=c+b}.", "x = {=c+b}/{a} = {x}. (Häufiger Fehler: {b} abziehen statt addieren.)"],
        } },
    ],
  });

  // ---------- 2) Orta: özdeşlikler ve çarpanlara ayırma ----------
  add({
    id: "mat-tyt-carpanlara-ayirma", level: 2,
    vars: { m: { values: [50, 60, 70, 80, 100] }, k: { min: 1, max: 9 }, a: "m + k", b: "m - k", x: "a * a - b * b",
      d1: "pow(a - b, 2)", d2: "a - b", d3: "2 * m * k", d4: "a * a - b * b + 2 * k" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{a}² − {b}² işleminin sonucu kaçtır?",
      "What is {a}² − {b}²?",
      "Wie groß ist {a}² − {b}²?"),
    steps: {
      tr: ["İki kare farkı: a² − b² = (a − b)(a + b).", "({a} − {b}) · ({a} + {b}) = {=a-b} · {=a+b}.", "Sonuç: {x}. (Sık hata: (a − b)² ile karıştırmak.)"],
      en: ["Difference of two squares: a² − b² = (a − b)(a + b).", "({a} − {b}) · ({a} + {b}) = {=a-b} · {=a+b}.", "Result: {x}. (Common mistake: confusing it with (a − b)².)"],
      de: ["Differenz zweier Quadrate: a² − b² = (a − b)(a + b).", "({a} − {b}) · ({a} + {b}) = {=a-b} · {=a+b}.", "Ergebnis: {x}. (Häufiger Fehler: mit (a − b)² verwechseln.)"],
    },
    // Kurgular: iki kare farkı, toplam ve çarpımdan kareler toplamı, x − 1/x verilince, sadeleştirip değer bulma, bahçe alanı farkı
    scenarios: [
      {},
      { vars: { p: { min: 2, max: 9 }, q: { min: 1, max: 8 }, s: "p + q", c: "p * q", x: "s * s - 2 * c", d1: "s * s", d2: "s * s + 2 * c", d3: "s * s - c", d4: "2 * s - c" },
        where: ["p != q", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "a + b = {s} ve a · b = {c} olduğuna göre a² + b² kaçtır?",
          "Given a + b = {s} and a · b = {c}, what is a² + b²?",
          "Es gilt a + b = {s} und a · b = {c}. Wie groß ist a² + b²?"),
        steps: {
          tr: ["(a + b)² = a² + 2ab + b² özdeşliğinden a² + b² = (a + b)² − 2ab.", "{s}² − 2 · {c} = {=s*s} − {=2*c}.", "a² + b² = {x}. (Sık hata: (a + b)² değerini doğrudan cevap sanmak.)"],
          en: ["From (a + b)² = a² + 2ab + b² we get a² + b² = (a + b)² − 2ab.", "{s}² − 2 · {c} = {=s*s} − {=2*c}.", "a² + b² = {x}. (Common mistake: taking (a + b)² as the answer.)"],
          de: ["Aus (a + b)² = a² + 2ab + b² folgt a² + b² = (a + b)² − 2ab.", "{s}² − 2 · {c} = {=s*s} − {=2*c}.", "a² + b² = {x}. (Häufiger Fehler: (a + b)² schon für die Antwort halten.)"],
        } },
      { vars: { t: { min: 2, max: 9 }, x: "t * t + 2", d1: "t * t", d2: "t * t - 2", d3: "2 * t", d4: "t * t + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x − 1/x = {t} olduğuna göre x² + 1/x² kaçtır?",
          "Given x − 1/x = {t}, what is x² + 1/x²?",
          "Es gilt x − 1/x = {t}. Wie groß ist x² + 1/x²?"),
        steps: {
          tr: ["Her iki yanın karesi alınır: (x − 1/x)² = x² − 2 + 1/x².", "{t}² = x² + 1/x² − 2.", "x² + 1/x² = {=t*t} + 2 = {x}. (Sık hata: −2 terimini unutmak.)"],
          en: ["Square both sides: (x − 1/x)² = x² − 2 + 1/x².", "{t}² = x² + 1/x² − 2.", "x² + 1/x² = {=t*t} + 2 = {x}. (Common mistake: forgetting the −2 term.)"],
          de: ["Beide Seiten quadrieren: (x − 1/x)² = x² − 2 + 1/x².", "{t}² = x² + 1/x² − 2.", "x² + 1/x² = {=t*t} + 2 = {x}. (Häufiger Fehler: das −2 vergessen.)"],
        } },
      { vars: { a: { min: 2, max: 9 }, k: { min: 11, max: 40 }, x: "k + a", d1: "k - a", d2: "k * k - a * a", d3: "2 * k", d4: "k + 2 * a" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x = {k} için (x² − {=a*a}) / (x − {a}) ifadesinin değeri kaçtır?",
          "What is the value of (x² − {=a*a}) / (x − {a}) for x = {k}?",
          "Welchen Wert hat (x² − {=a*a}) / (x − {a}) für x = {k}?"),
        steps: {
          tr: ["Pay iki kare farkıdır: x² − {=a*a} = (x − {a})(x + {a}).", "Sadeleşince ifade x + {a} olur.", "x = {k} için: {k} + {a} = {x}."],
          en: ["The numerator is a difference of squares: x² − {=a*a} = (x − {a})(x + {a}).", "After cancelling, the expression is x + {a}.", "For x = {k}: {k} + {a} = {x}."],
          de: ["Der Zähler ist eine Differenz von Quadraten: x² − {=a*a} = (x − {a})(x + {a}).", "Nach dem Kürzen bleibt x + {a}.", "Für x = {k}: {k} + {a} = {x}."],
        } },
      { vars: { n: { min: 12, max: 40 }, k: { min: 2, max: 6 }, x: "(n + k) * (n + k) - n * n", d1: "k * k", d2: "2 * n * k", d3: "4 * k", d4: "(n + k) * (n + k)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "m²", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenarı {n} m olan kare biçimli bir bahçenin her kenarı {k} m uzatılarak yine kare bir bahçe yapılıyor. Bahçenin alanı kaç m² artar?",
          "Each side of a square garden of side {n} m is made {k} m longer, giving a larger square garden. By how many m² does the area grow?",
          "Jede Seite eines quadratischen Gartens mit {n} m Seitenlänge wird um {k} m verlängert, sodass wieder ein Quadrat entsteht. Um wie viele m² wächst die Fläche?"),
        steps: {
          tr: ["Artış: ({n} + {k})² − {n}², iki kare farkıdır.", "({=n+k} − {n})({=n+k} + {n}) = {k} · {=2*n+k}.", "Artış: {x} m². (Sık hata: yalnız {k}² kadar arttığını sanmak.)"],
          en: ["Increase: ({n} + {k})² − {n}², a difference of squares.", "({=n+k} − {n})({=n+k} + {n}) = {k} · {=2*n+k}.", "Increase: {x} m². (Common mistake: thinking it grows by only {k}².)"],
          de: ["Zuwachs: ({n} + {k})² − {n}², eine Differenz von Quadraten.", "({=n+k} − {n})({=n+k} + {n}) = {k} · {=2*n+k}.", "Zuwachs: {x} m². (Häufiger Fehler: nur {k}² Zuwachs annehmen.)"],
        } },
    ],
  });

  // ---------- 3) Orta: ikinci dereceden denklemler ----------
  add({
    id: "mat-tyt-ikinci-derece", level: 2,
    vars: { r: { min: 1, max: 9 }, t: { min: 2, max: 12 }, s: "r + t", p: "r * t", x: "s", d1: "p", d2: "0 - s", d3: "t - r", d4: "s + 1" },
    where: ["r != t", ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "x² − {s}x + {p} = 0 denkleminin köklerinin toplamı kaçtır?",
      "What is the sum of the roots of x² − {s}x + {p} = 0?",
      "Wie groß ist die Summe der Lösungen von x² − {s}x + {p} = 0?"),
    steps: {
      tr: ["ax² + bx + c = 0 için kökler toplamı −b/a'dır.", "Burada a = 1, b = −{s}: kökler toplamı {s}.", "Gerçekten kökler {r} ve {t}: {r} + {t} = {x}. (Sık hata: işareti ters almak.)"],
      en: ["For ax² + bx + c = 0 the sum of the roots is −b/a.", "Here a = 1, b = −{s}: the sum is {s}.", "Indeed the roots are {r} and {t}: {r} + {t} = {x}. (Common mistake: getting the sign wrong.)"],
      de: ["Für ax² + bx + c = 0 ist die Summe der Lösungen −b/a.", "Hier a = 1, b = −{s}: Summe {s}.", "Tatsächlich sind die Lösungen {r} und {t}: {r} + {t} = {x}. (Häufiger Fehler: falsches Vorzeichen.)"],
    },
    // Kurgular: kökler toplamı, büyük kök, bir kökten öbürü, köklerden sabit terim, dikdörtgen alanından kenar
    scenarios: [
      {},
      { vars: { r: { min: 1, max: 9 }, t: { min: 2, max: 12 }, s: "r + t", p: "r * t", x: "max(r, t)", d1: "min(r, t)", d2: "s", d3: "p", d4: "max(r, t) + 1" },
        where: ["r != t", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x² − {s}x + {p} = 0 denkleminin büyük kökü kaçtır?",
          "What is the larger root of x² − {s}x + {p} = 0?",
          "Wie groß ist die größere Lösung von x² − {s}x + {p} = 0?"),
        steps: {
          tr: ["Çarpımı {p}, toplamı {s} olan iki sayı aranır.", "Bu sayılar {=min(r,t)} ve {=max(r,t)}: x² − {s}x + {p} = (x − {=min(r,t)})(x − {=max(r,t)}).", "Kökler {=min(r,t)} ve {=max(r,t)}; büyük kök {x}."],
          en: ["Look for two numbers with product {p} and sum {s}.", "They are {=min(r,t)} and {=max(r,t)}: x² − {s}x + {p} = (x − {=min(r,t)})(x − {=max(r,t)}).", "The roots are {=min(r,t)} and {=max(r,t)}; the larger is {x}."],
          de: ["Gesucht sind zwei Zahlen mit Produkt {p} und Summe {s}.", "Das sind {=min(r,t)} und {=max(r,t)}: x² − {s}x + {p} = (x − {=min(r,t)})(x − {=max(r,t)}).", "Lösungen {=min(r,t)} und {=max(r,t)}; die größere ist {x}."],
        } },
      { vars: { r: { min: 1, max: 9 }, x: { min: 2, max: 12 }, s: "r + x", p: "r * x", d1: "s", d2: "p / s", d3: "s + r", d4: "r" },
        where: ["r != x", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x² − {s}x + {p} = 0 denkleminin bir kökü {r} olduğuna göre öbür kökü kaçtır?",
          "One root of x² − {s}x + {p} = 0 is {r}. What is the other root?",
          "Eine Lösung von x² − {s}x + {p} = 0 ist {r}. Wie lautet die andere?"),
        steps: {
          tr: ["Kökler toplamı −b/a = {s} olur.", "Öbür kök: {s} − {r}.", "= {x}. (Kökler çarpımıyla da denetlenir: {r} · {x} = {p}.)"],
          en: ["The sum of the roots is {s}.", "Other root: {s} − {r}.", "= {x}. (Check with the product: {r} · {x} = {p}.)"],
          de: ["Die Summe der Lösungen ist {s}.", "Andere Lösung: {s} − {r}.", "= {x}. (Probe mit dem Produkt: {r} · {x} = {p}.)"],
        } },
      { vars: { r: { min: 1, max: 9 }, t: { min: 2, max: 9 }, x: "r * t", d1: "r + t", d2: "0 - r * t", d3: "r * t + r + t", d4: "r * t + 1" },
        where: ["r != t", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x² + bx + c = 0 denkleminin kökleri {r} ve {t} olduğuna göre c kaçtır?",
          "The roots of x² + bx + c = 0 are {r} and {t}. What is c?",
          "Die Lösungen von x² + bx + c = 0 sind {r} und {t}. Wie groß ist c?"),
        steps: {
          tr: ["Kökleri bilinen denklem: (x − {r})(x − {t}) = 0.", "Açınca x² − {=r+t}x + {=r*t} = 0.", "c = {x}. (Sık hata: c'yi kökler toplamı sanmak.)"],
          en: ["The equation with these roots: (x − {r})(x − {t}) = 0.", "Expanded: x² − {=r+t}x + {=r*t} = 0.", "c = {x}. (Common mistake: taking c as the sum of the roots.)"],
          de: ["Gleichung mit diesen Lösungen: (x − {r})(x − {t}) = 0.", "Ausmultipliziert: x² − {=r+t}x + {=r*t} = 0.", "c = {x}. (Häufiger Fehler: c für die Summe der Lösungen halten.)"],
        } },
      { vars: { x: { min: 3, max: 12 }, k: { min: 1, max: 6 }, L: "x + k", A: "x * L", d1: "L", d2: "A / 2", d3: "x + 2 * k", d4: "x - 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dikdörtgen biçimli bir odanın uzun kenarı kısa kenarından {k} m fazladır. Odanın alanı {A} m² olduğuna göre kısa kenarı kaç m'dir?",
          "The long side of a rectangular room is {k} m more than the short side. The area of the room is {A} m². How long is the short side, in m?",
          "Die lange Seite eines rechteckigen Zimmers ist {k} m länger als die kurze. Die Fläche beträgt {A} m². Wie lang ist die kurze Seite in m?"),
        steps: {
          tr: ["Kısa kenar x ise uzun kenar x + {k}: x(x + {k}) = {A}.", "x² + {k}x − {A} = 0 denklemi (x − {x})(x + {=x+k}) = 0 biçiminde çarpanlara ayrılır.", "Uzunluk eksi olamaz: x = {x} m."],
          en: ["If the short side is x, the long side is x + {k}: x(x + {k}) = {A}.", "x² + {k}x − {A} = 0 factors as (x − {x})(x + {=x+k}) = 0.", "A length cannot be negative: x = {x} m."],
          de: ["Ist die kurze Seite x, so die lange x + {k}: x(x + {k}) = {A}.", "x² + {k}x − {A} = 0 zerfällt in (x − {x})(x + {=x+k}) = 0.", "Eine Länge ist nicht negativ: x = {x} m."],
        } },
    ],
  });
})();
