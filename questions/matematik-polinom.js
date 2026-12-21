// MATEMATİK · TYT temel matematik — Polinomlar (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-polinom.js bağımsız olarak (polinomları katsayı dizileriyle çarpıp bölerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-polinom", grade: 9, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: polinomda değer ve derece ----------
  add({
    id: "mat-tyt-polinom-deger", level: 1,
    vars: { a: { min: 1, max: 5 }, b: { min: 1, max: 9 }, c: { min: 1, max: 12 }, k: { min: 2, max: 5 },
      x: "a * k * k + b * k + c", d1: "a * k + b * k + c", d2: "a * 2 * k + b * k + c", d3: "a + b + c", d4: "a * k * k + b * k - c" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "P(x) = {poly:a,b,c} polinomu için P({k}) kaçtır?",
      "For the polynomial P(x) = {poly:a,b,c}, what is P({k})?",
      "Für das Polynom P(x) = {poly:a,b,c}: Wie groß ist P({k})?"),
    steps: {
      tr: ["x yerine {k} yazılır: {a} · {k}² + {b} · {k} + {c}.", "= {=a*k*k} + {=b*k} + {c}.", "P({k}) = {x}. (Sık hata: {k}² yerine 2 · {k} almak.)"],
      en: ["Substitute {k} for x: {a} · {k}² + {b} · {k} + {c}.", "= {=a*k*k} + {=b*k} + {c}.", "P({k}) = {x}. (Common mistake: using 2 · {k} instead of {k}².)"],
      de: ["Für x wird {k} eingesetzt: {a} · {k}² + {b} · {k} + {c}.", "= {=a*k*k} + {=b*k} + {c}.", "P({k}) = {x}. (Häufiger Fehler: 2 · {k} statt {k}² nehmen.)"],
    },
    // Kurgular: değer bulma, katsayılar toplamı, sabit terim, çarpımın derecesi, P(x + 1) verilince
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 4 }, b: { min: 1, max: 6 }, c: { min: 1, max: 6 }, d: { min: 1, max: 5 }, x: "(a + b) * (c + d)", d1: "a + b + c + d", d2: "a * c + b * d", d3: "b * d", d4: "(a + b) * (c + d) + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) = ({poly:a,b}) · ({poly:c,d}) polinomunun katsayılar toplamı kaçtır?",
          "What is the sum of the coefficients of P(x) = ({poly:a,b}) · ({poly:c,d})?",
          "Wie groß ist die Summe der Koeffizienten von P(x) = ({poly:a,b}) · ({poly:c,d})?"),
        steps: {
          tr: ["Bir polinomun katsayılar toplamı P(1)'dir; çarpımı açmaya gerek yoktur.", "P(1) = ({a} + {b}) · ({c} + {d}) = {=a+b} · {=c+d}.", "Katsayılar toplamı: {x}."],
          en: ["The sum of the coefficients of a polynomial is P(1); no need to expand.", "P(1) = ({a} + {b}) · ({c} + {d}) = {=a+b} · {=c+d}.", "Sum of the coefficients: {x}."],
          de: ["Die Summe der Koeffizienten ist P(1); Ausmultiplizieren ist unnötig.", "P(1) = ({a} + {b}) · ({c} + {d}) = {=a+b} · {=c+d}.", "Summe der Koeffizienten: {x}."],
        } },
      { vars: { a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, c: { min: 1, max: 9 }, x: "c - a * b", d1: "c + a * b", d2: "a * b", d3: "c", d4: "c - a - b" },
        where: ["c > a * b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) = (x − {a}) · (x + {b}) + {c} polinomunun sabit terimi kaçtır?",
          "What is the constant term of P(x) = (x − {a}) · (x + {b}) + {c}?",
          "Wie lautet das absolute Glied von P(x) = (x − {a}) · (x + {b}) + {c}?"),
        steps: {
          tr: ["Sabit terim P(0)'dır.", "P(0) = (0 − {a}) · (0 + {b}) + {c} = −{=a*b} + {c}.", "Sabit terim: {x}. (Sık hata: −{a} çarpanının işaretini kaçırmak.)"],
          en: ["The constant term is P(0).", "P(0) = (0 − {a}) · (0 + {b}) + {c} = −{=a*b} + {c}.", "Constant term: {x}. (Common mistake: losing the sign of −{a}.)"],
          de: ["Das absolute Glied ist P(0).", "P(0) = (0 − {a}) · (0 + {b}) + {c} = −{=a*b} + {c}.", "Absolutes Glied: {x}. (Häufiger Fehler: das Vorzeichen von −{a} verlieren.)"],
        } },
      { vars: { m: { min: 2, max: 7 }, n: { min: 2, max: 6 }, x: "m + n", d1: "m * n", d2: "max(m, n)", d3: "m + n - 1", d4: "m + n + 1" },
        where: ["m != n", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) polinomunun derecesi {m}, Q(x) polinomunun derecesi {n} olduğuna göre P(x) · Q(x) polinomunun derecesi kaçtır?",
          "P(x) has degree {m} and Q(x) has degree {n}. What is the degree of P(x) · Q(x)?",
          "P(x) hat den Grad {m}, Q(x) den Grad {n}. Welchen Grad hat P(x) · Q(x)?"),
        steps: {
          tr: ["Çarpımda en büyük dereceli terimler çarpılır: x<sup>{m}</sup> · x<sup>{n}</sup>.", "Üsler toplanır: x<sup>{=m+n}</sup>.", "Derece: {x}. (Sık hata: dereceleri çarpmak.)"],
          en: ["In the product the leading terms multiply: x<sup>{m}</sup> · x<sup>{n}</sup>.", "The exponents add: x<sup>{=m+n}</sup>.", "Degree: {x}. (Common mistake: multiplying the degrees.)"],
          de: ["Im Produkt multiplizieren sich die höchsten Terme: x<sup>{m}</sup> · x<sup>{n}</sup>.", "Die Exponenten addieren sich: x<sup>{=m+n}</sup>.", "Grad: {x}. (Häufiger Fehler: die Grade multiplizieren.)"],
        } },
      { vars: { a: { min: 2, max: 7 }, b: { min: 1, max: 12 }, k: { min: 3, max: 8 }, x: "a * (k - 1) + b", d1: "a * k + b", d2: "a * (k + 1) + b", d3: "a + b", d4: "a * (k - 1) - b" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x + 1) = {poly:a,b} olduğuna göre P({k}) kaçtır?",
          "Given P(x + 1) = {poly:a,b}, what is P({k})?",
          "Es gilt P(x + 1) = {poly:a,b}. Wie groß ist P({k})?"),
        steps: {
          tr: ["P({k}) için parantez içi {k} olmalı: x + 1 = {k}, yani x = {=k-1}.", "P({k}) = {a} · {=k-1} + {b}.", "= {x}. (Sık hata: x yerine doğrudan {k} yazmak.)"],
          en: ["For P({k}) the bracket must equal {k}: x + 1 = {k}, so x = {=k-1}.", "P({k}) = {a} · {=k-1} + {b}.", "= {x}. (Common mistake: putting {k} straight in for x.)"],
          de: ["Für P({k}) muss die Klammer {k} sein: x + 1 = {k}, also x = {=k-1}.", "P({k}) = {a} · {=k-1} + {b}.", "= {x}. (Häufiger Fehler: {k} direkt für x einsetzen.)"],
        } },
    ],
  });

  // ---------- 2) Orta: kalan bulma ve bölünebilme ----------
  add({
    id: "mat-tyt-polinom-kalan", level: 2,
    vars: { a: { min: 1, max: 4 }, b: { min: 1, max: 9 }, c: { min: 1, max: 15 }, k: { min: 2, max: 4 },
      x: "k * k * k + a * k * k + b * k + c", d1: "c", d2: "1 + a + b + c", d3: "0 - k * k * k + a * k * k - b * k + c", d4: "k * k + a * k + b + c" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "P(x) = x³ + {poly:a,b,c} polinomunun x − {k} ile bölümünden kalan kaçtır?",
      "What is the remainder when P(x) = x³ + {poly:a,b,c} is divided by x − {k}?",
      "Welcher Rest bleibt, wenn P(x) = x³ + {poly:a,b,c} durch x − {k} geteilt wird?"),
    steps: {
      tr: ["Kalan teoremi: P(x)'in x − {k} ile bölümünden kalan P({k})'dır.", "P({k}) = {k}³ + {a} · {k}² + {b} · {k} + {c} = {=k*k*k} + {=a*k*k} + {=b*k} + {c}.", "Kalan: {x}. (Sık hata: P(−{k}) hesaplamak.)"],
      en: ["Remainder theorem: the remainder of P(x) divided by x − {k} is P({k}).", "P({k}) = {k}³ + {a} · {k}² + {b} · {k} + {c} = {=k*k*k} + {=a*k*k} + {=b*k} + {c}.", "Remainder: {x}. (Common mistake: computing P(−{k}).)"],
      de: ["Restsatz: Der Rest von P(x) geteilt durch x − {k} ist P({k}).", "P({k}) = {k}³ + {a} · {k}² + {b} · {k} + {c} = {=k*k*k} + {=a*k*k} + {=b*k} + {c}.", "Rest: {x}. (Häufiger Fehler: P(−{k}) berechnen.)"],
    },
    // Kurgular: x − k ile kalan, bölünebilmeden katsayı, x + k ile kalan, x − 1 ile kalan (yüksek üs), bölüm ve kalandan P(k)
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 6 }, k: { min: 2, max: 5 }, b: { min: 1, max: 9 }, x: "a * k * k + b * k - k * k * k", d1: "k * k * k - a * k * k - b * k", d2: "a * k * k + b * k + k * k * k", d3: "a + b - 1", d4: "a * k * k + b * k - k * k * k + k" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) = x³ − {if:a == 1||{a}}x² − {if:b == 1||{b}}x + m polinomu x − {k} ile tam bölünebildiğine göre m kaçtır?",
          "P(x) = x³ − {if:a == 1||{a}}x² − {if:b == 1||{b}}x + m is exactly divisible by x − {k}. What is m?",
          "P(x) = x³ − {if:a == 1||{a}}x² − {if:b == 1||{b}}x + m ist ohne Rest durch x − {k} teilbar. Wie groß ist m?"),
        steps: {
          tr: ["Tam bölünme ⇔ P({k}) = 0.", "{=k*k*k} − {=a*k*k} − {=b*k} + m = 0.", "m = {=a*k*k+b*k} − {=k*k*k} = {x}. (Sık hata: P(1) = 0 yazmak.)"],
          en: ["Exact division ⇔ P({k}) = 0.", "{=k*k*k} − {=a*k*k} − {=b*k} + m = 0.", "m = {=a*k*k+b*k} − {=k*k*k} = {x}. (Common mistake: writing P(1) = 0.)"],
          de: ["Ohne Rest teilbar ⇔ P({k}) = 0.", "{=k*k*k} − {=a*k*k} − {=b*k} + m = 0.", "m = {=a*k*k+b*k} − {=k*k*k} = {x}. (Häufiger Fehler: P(1) = 0 ansetzen.)"],
        } },
      { vars: { a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, k: { min: 1, max: 5 }, x: "k * k - a * k + b", d1: "k * k + a * k + b", d2: "b", d3: "1 - a + b", d4: "k * k - a * k - b" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci {poly:1,a,b} ifadesini x + {k} ifadesine bölüyor. Uzun bölme yapmadan, bu bölmede kalanın kaç olduğunu bulunuz.",
          "A student wants to divide {poly:1,a,b} by x + {k}. Without long division, find the remainder.",
          "Eine Schülerin will {poly:1,a,b} durch x + {k} teilen. Bestimme den Rest ohne schriftliche Division."),
        steps: {
          tr: ["Bölen x + {k} = x − (−{k}); kalan P(−{k})'dır.", "P(−{k}) = (−{k})² + {a} · (−{k}) + {b} = {=k*k} − {=a*k} + {b}.", "Kalan: {x}. (Sık hata: P({k}) hesaplamak.)"],
          en: ["The divisor is x + {k} = x − (−{k}); the remainder is P(−{k}).", "P(−{k}) = (−{k})² + {a} · (−{k}) + {b} = {=k*k} − {=a*k} + {b}.", "Remainder: {x}. (Common mistake: computing P({k}).)"],
          de: ["Der Teiler ist x + {k} = x − (−{k}); der Rest ist P(−{k}).", "P(−{k}) = (−{k})² + {a} · (−{k}) + {b} = {=k*k} − {=a*k} + {b}.", "Rest: {x}. (Häufiger Fehler: P({k}) berechnen.)"],
        } },
      { vars: { n: { values: [10, 15, 20, 25, 50] }, a: { min: 2, max: 9 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, x: "1 + a + b + c", d1: "c", d2: "n + a + b + c", d3: "a + b + c", d4: "1 - a + b + c" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) = x<sup>{n}</sup> + {a}x<sup>3</sup> + {if:b == 1||{b}}x + {c} polinomunun x − 1 ile bölümünden kalan kaçtır?",
          "What is the remainder when P(x) = x<sup>{n}</sup> + {a}x<sup>3</sup> + {if:b == 1||{b}}x + {c} is divided by x − 1?",
          "Welcher Rest bleibt, wenn P(x) = x<sup>{n}</sup> + {a}x<sup>3</sup> + {if:b == 1||{b}}x + {c} durch x − 1 geteilt wird?"),
        steps: {
          tr: ["Kalan P(1)'dir; 1'in her kuvveti 1'dir.", "P(1) = 1 + {a} + {b} + {c}.", "Kalan: {x}. (Üssün büyüklüğü sonucu değiştirmez.)"],
          en: ["The remainder is P(1); every power of 1 is 1.", "P(1) = 1 + {a} + {b} + {c}.", "Remainder: {x}. (The large exponent does not change the result.)"],
          de: ["Der Rest ist P(1); jede Potenz von 1 ist 1.", "P(1) = 1 + {a} + {b} + {c}.", "Rest: {x}. (Der große Exponent ändert nichts.)"],
        } },
      { vars: { k: { min: 2, max: 6 }, q: { min: 2, max: 9 }, r: { min: 1, max: 9 }, m: { min: 1, max: 4 }, x: "m * q + r", d1: "q * (m + k) + r", d2: "q + r", d3: "m * q", d4: "m * q - r" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir P(x) polinomu x − {k} ile bölündüğünde bölüm Q(x), kalan {r} oluyor. Q({=k+m}) = {q} olduğuna göre P({=k+m}) kaçtır?",
          "When a polynomial P(x) is divided by x − {k}, the quotient is Q(x) and the remainder is {r}. Given Q({=k+m}) = {q}, what is P({=k+m})?",
          "Wird ein Polynom P(x) durch x − {k} geteilt, ist der Quotient Q(x) und der Rest {r}. Es gilt Q({=k+m}) = {q}. Wie groß ist P({=k+m})?"),
        steps: {
          tr: ["Bölme özdeşliği: P(x) = (x − {k}) · Q(x) + {r}.", "x = {=k+m} yazılır: P({=k+m}) = ({=k+m} − {k}) · {q} + {r} = {m} · {q} + {r}.", "P({=k+m}) = {x}."],
          en: ["Division identity: P(x) = (x − {k}) · Q(x) + {r}.", "Put x = {=k+m}: P({=k+m}) = ({=k+m} − {k}) · {q} + {r} = {m} · {q} + {r}.", "P({=k+m}) = {x}."],
          de: ["Divisionsidentität: P(x) = (x − {k}) · Q(x) + {r}.", "x = {=k+m} einsetzen: P({=k+m}) = ({=k+m} − {k}) · {q} + {r} = {m} · {q} + {r}.", "P({=k+m}) = {x}."],
        } },
    ],
  });
})();
