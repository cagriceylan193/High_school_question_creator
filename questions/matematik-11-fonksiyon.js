// MATEMATİK · Maarif 11. sınıf — Fonksiyonların bileşkesi ve fonksiyonlarda dört işlem (MAT.11.3.7, MAT.11.3.8) (#224).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (11). Eski programda fonksiyonlar
// 10. sınıf konusudur; kalıplar TYT'de de çıkar.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-fonksiyon.js bağımsız olarak (fonksiyonları JavaScript işlevi olarak kurup uygulayarak,
// bilinmeyenleri tek tek deneyerek, tanım kümesini tam sayıları tarayarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-fonksiyon", grade: 10, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const D = { answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"] };

  // ---------- 1) Kolay: bileşke fonksiyonun değeri ----------
  add({
    id: "mat-11-bileske-deger", level: 1,
    vars: { a: { min: 2, max: 5 }, b: { min: -6, max: 6 }, c: { min: 1, max: 9 }, k: { min: 2, max: 5 },
      x: "a * (k * k - c) + b", d1: "pow(a * k + b, 2) - c", d2: "a * k * k + b - c", d3: "a * (k * k - c)", d4: "k * k - c" },
    where: ["b != 0", ...distinct(ANS)],
    ...D,
    text: T(
      "f(x) = {poly:a,b} ve g(x) = {poly:1,0,-c} olduğuna göre (f∘g)({k}) kaçtır?",
      "Given f(x) = {poly:a,b} and g(x) = {poly:1,0,-c}, what is (f∘g)({k})?",
      "Es gilt f(x) = {poly:a,b} und g(x) = {poly:1,0,-c}. Wie groß ist (f∘g)({k})?"),
    steps: {
      tr: ["(f∘g)({k}) = f(g({k})): önce içteki g uygulanır.", "g({k}) = {k}² − {c} = {=k*k-c}.", "f({=k*k-c}) = {a} · ({=k*k-c}) + ({b}) = {x}. (Sık hata: sırayı karıştırıp g(f({k})) hesaplamak.)"],
      en: ["(f∘g)({k}) = f(g({k})): apply the inner function g first.", "g({k}) = {k}² − {c} = {=k*k-c}.", "f({=k*k-c}) = {a} · ({=k*k-c}) + ({b}) = {x}. (Common mistake: swapping the order and computing g(f({k})).)"],
      de: ["(f∘g)({k}) = f(g({k})): zuerst die innere Funktion g anwenden.", "g({k}) = {k}² − {c} = {=k*k-c}.", "f({=k*k-c}) = {a} · ({=k*k-c}) + ({b}) = {x}. (Häufiger Fehler: die Reihenfolge vertauschen und g(f({k})) berechnen.)"],
    },
    // Kurgular: f∘g değeri, g∘f değeri (sıra değişince sonuç değişir), değer listesiyle verilen fonksiyonlar,
    // indirim ve KDV (fiyat modeli), yol ve yakıt tüketimi (zamana bağlı yakıt)
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 5 }, b: { min: -5, max: 5 }, c: { min: 1, max: 9 }, k: { min: 1, max: 4 },
          x: "pow(a * k + b, 2) - c", d1: "a * (k * k - c) + b", d2: "a * a * k * k + b * b - c", d3: "pow(a * k + b, 2)", d4: "a * k + b - c" },
        where: ["b != 0", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {poly:a,b} ve g(x) = {poly:1,0,-c} olduğuna göre (g∘f)({k}) kaçtır?",
          "Given f(x) = {poly:a,b} and g(x) = {poly:1,0,-c}, what is (g∘f)({k})?",
          "Es gilt f(x) = {poly:a,b} und g(x) = {poly:1,0,-c}. Wie groß ist (g∘f)({k})?"),
        steps: {
          tr: ["(g∘f)({k}) = g(f({k})): bu kez önce f uygulanır.", "f({k}) = {a} · {k} + ({b}) = {=a*k+b}.", "g({=a*k+b}) = ({=a*k+b})² − {c} = {x}. (Sık hata: f∘g ile g∘f aynı sanmak.)"],
          en: ["(g∘f)({k}) = g(f({k})): this time apply f first.", "f({k}) = {a} · {k} + ({b}) = {=a*k+b}.", "g({=a*k+b}) = ({=a*k+b})² − {c} = {x}. (Common mistake: assuming f∘g and g∘f are the same.)"],
          de: ["(g∘f)({k}) = g(f({k})): diesmal zuerst f anwenden.", "f({k}) = {a} · {k} + ({b}) = {=a*k+b}.", "g({=a*k+b}) = ({=a*k+b})² − {c} = {x}. (Häufiger Fehler: f∘g und g∘f für gleich halten.)"],
        } },
      { vars: { p: { min: 2, max: 20 }, q: { min: 2, max: 20 }, r: { min: 2, max: 20 },
          x: "r + p", d1: "q + r", d2: "p + q", d3: "2 * r", d4: "p + q + r" },
        where: ["p != q", "q != r", "p != r", ...distinct(ANS)],
        ...D,
        text: T(
          "f ve g fonksiyonlarının bazı değerleri şöyledir: f(1) = {p}, f(2) = {q}, f(3) = {r}; g(1) = 3, g(2) = 1, g(3) = 2. Buna göre (f∘g)(1) + (f∘g)(2) kaçtır?",
          "Some values of the functions f and g are: f(1) = {p}, f(2) = {q}, f(3) = {r}; g(1) = 3, g(2) = 1, g(3) = 2. What is (f∘g)(1) + (f∘g)(2)?",
          "Einige Werte der Funktionen f und g: f(1) = {p}, f(2) = {q}, f(3) = {r}; g(1) = 3, g(2) = 1, g(3) = 2. Wie groß ist (f∘g)(1) + (f∘g)(2)?"),
        steps: {
          tr: ["(f∘g)(1) = f(g(1)) = f(3) = {r}.", "(f∘g)(2) = f(g(2)) = f(1) = {p}.", "{r} + {p} = {x}. (Sık hata: g'yi atlayıp f(1) + f(2) almak.)"],
          en: ["(f∘g)(1) = f(g(1)) = f(3) = {r}.", "(f∘g)(2) = f(g(2)) = f(1) = {p}.", "{r} + {p} = {x}. (Common mistake: skipping g and taking f(1) + f(2).)"],
          de: ["(f∘g)(1) = f(g(1)) = f(3) = {r}.", "(f∘g)(2) = f(g(2)) = f(1) = {p}.", "{r} + {p} = {x}. (Häufiger Fehler: g überspringen und f(1) + f(2) nehmen.)"],
        } },
      { vars: { E: { values: [200, 300, 400, 500, 600, 800, 1000, 1200] }, p: { values: [10, 20, 25, 40] },
          x: "E * (1 - p / 100) * 1.2", d1: "E * (1 - p / 100 + 0.2)", d2: "E * (1 - p / 100)", d3: "E * 1.2", d4: "E * (1 + p / 100) * 1.2" },
        where: ["round(x) == x", ...distinct(ANS)],
        ...D, unit: "TL",
        text: T(
          "Bir mağazada etiket fiyatı x TL olan ürüne önce %{p} indirim yapılıyor: f(x) = x · (1 − {p}/100). İndirimli fiyata sonra %20 KDV ekleniyor: g(x) = 1,2 · x. Etiket fiyatı {E} TL olan bir ürün için (g∘f)({E}) kaç TL'dir?",
          "In a shop, a product with label price x TL is first discounted by {p}%: f(x) = x · (1 − {p}/100). Then 20% VAT is added to the discounted price: g(x) = 1.2 · x. For a product with label price {E} TL, what is (g∘f)({E}) in TL?",
          "In einem Geschäft wird ein Produkt mit dem Etikettpreis x TL zuerst um {p} % reduziert: f(x) = x · (1 − {p}/100). Danach kommen 20 % Mehrwertsteuer auf den reduzierten Preis: g(x) = 1,2 · x. Wie viel TL ist (g∘f)({E}) für ein Produkt mit dem Etikettpreis {E} TL?"),
        steps: {
          tr: ["Önce indirim: f({E}) = {E} · {=1-p/100} = {=E*(1-p/100)} TL.", "Sonra KDV: g({=E*(1-p/100)}) = 1,2 · {=E*(1-p/100)}.", "= {x} TL. (Sık hata: yüzdeleri toplayıp tek seferde %{=20-p} değişim uygulamak.)"],
          en: ["Discount first: f({E}) = {E} · {=1-p/100} = {=E*(1-p/100)} TL.", "Then VAT: g({=E*(1-p/100)}) = 1.2 · {=E*(1-p/100)}.", "= {x} TL. (Common mistake: adding the percentages and applying a single {=20-p}% change.)"],
          de: ["Zuerst der Rabatt: f({E}) = {E} · {=1-p/100} = {=E*(1-p/100)} TL.", "Dann die Steuer: g({=E*(1-p/100)}) = 1,2 · {=E*(1-p/100)}.", "= {x} TL. (Häufiger Fehler: die Prozente addieren und einmal {=20-p} % anwenden.)"],
        } },
      { vars: { v: { values: [60, 80, 90, 100, 120] }, t: { min: 2, max: 5 }, L: { min: 5, max: 9 },
          x: "L * v * t / 100", d1: "v * t", d2: "L * t", d3: "L * v / 100", d4: "L * v * t / 100 + L" },
        where: ["round(x) == x", ...distinct(ANS)],
        ...D, unit: "L",
        text: T(
          "Bir araç sabit {v} km/sa hızla gidiyor; t saatte aldığı yol s(t) = {v}t km'dir. Araç her 100 km'de {L} litre yakıt harcıyor; s km yolda harcanan yakıt y(s) = {L}s/100 litredir. Buna göre (y∘s)({t}) kaç litredir?",
          "A car travels at a constant {v} km/h; the distance covered in t hours is s(t) = {v}t km. The car uses {L} litres of fuel per 100 km; the fuel used over s km is y(s) = {L}s/100 litres. What is (y∘s)({t}) in litres?",
          "Ein Auto fährt mit konstant {v} km/h; die in t Stunden zurückgelegte Strecke ist s(t) = {v}t km. Es verbraucht {L} Liter pro 100 km; der Verbrauch auf s km ist y(s) = {L}s/100 Liter. Wie viele Liter ist (y∘s)({t})?"),
        steps: {
          tr: ["İçteki fonksiyon: s({t}) = {v} · {t} = {=v*t} km.", "Dıştaki fonksiyon: y({=v*t}) = {L} · {=v*t} / 100.", "= {x} litre. Bileşke, yakıtı doğrudan zamana bağlar."],
          en: ["Inner function: s({t}) = {v} · {t} = {=v*t} km.", "Outer function: y({=v*t}) = {L} · {=v*t} / 100.", "= {x} litres. The composition links fuel directly to time."],
          de: ["Innere Funktion: s({t}) = {v} · {t} = {=v*t} km.", "Äußere Funktion: y({=v*t}) = {L} · {=v*t} / 100.", "= {x} Liter. Die Verkettung verknüpft den Verbrauch direkt mit der Zeit."],
        } },
    ],
  });

  // ---------- 2) Orta: bileşkeden bilinmeyeni bulma (ters soru) ----------
  add({
    id: "mat-11-bileske-bilinmeyen", level: 2,
    vars: { a: { min: 2, max: 5 }, b: { min: -6, max: 6 }, c: { min: -6, max: 6 }, R: "a * c + b",
      x: "c", d1: "R - b", d2: "0 - c", d3: "c + 1", d4: "R" },
    where: ["b != 0", "c != 0", ...distinct(ANS)],
    ...D,
    text: T(
      "f(x) = {poly:a,b} ve g(x) = x + m fonksiyonları için (f∘g)(x) = {poly:a,R} olduğuna göre m kaçtır?",
      "For the functions f(x) = {poly:a,b} and g(x) = x + m, (f∘g)(x) = {poly:a,R}. What is m?",
      "Für die Funktionen f(x) = {poly:a,b} und g(x) = x + m gilt (f∘g)(x) = {poly:a,R}. Wie groß ist m?"),
    steps: {
      tr: ["(f∘g)(x) = f(x + m) = {a}(x + m) + ({b}) = {a}x + {a}m + ({b}).", "Sabit terimler eşitlenir: {a}m + ({b}) = {R}.", "{a}m = {=R-b} ⇒ m = {x}. (Sık hata: {a} ile bölmeyi unutmak.)"],
      en: ["(f∘g)(x) = f(x + m) = {a}(x + m) + ({b}) = {a}x + {a}m + ({b}).", "Match the constant terms: {a}m + ({b}) = {R}.", "{a}m = {=R-b} ⇒ m = {x}. (Common mistake: forgetting to divide by {a}.)"],
      de: ["(f∘g)(x) = f(x + m) = {a}(x + m) + ({b}) = {a}x + {a}m + ({b}).", "Konstante Glieder gleichsetzen: {a}m + ({b}) = {R}.", "{a}m = {=R-b} ⇒ m = {x}. (Häufiger Fehler: die Division durch {a} vergessen.)"],
    },
    // Kurgular: iç fonksiyonun sabiti, f∘g = g∘f olma koşulu, f ve f∘g verilince g'nin değeri,
    // g ve f∘g verilince f'nin değeri, f∘f verilince artan doğrusal f
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 5 }, c: { min: 2, max: 7 }, b: { min: 1, max: 9 },
          x: "b * (c - 1) / (a - 1)", d1: "b * (c - 1)", d2: "b", d3: "b * c", d4: "b * (c - 1) / (a - 1) + 1" },
        where: ["c != a", "round(x) == x", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {poly:a,b} ve g(x) = {c}x + m fonksiyonları için her x gerçek sayısında (f∘g)(x) = (g∘f)(x) oluyor. Buna göre m kaçtır?",
          "For f(x) = {poly:a,b} and g(x) = {c}x + m, (f∘g)(x) = (g∘f)(x) for every real x. What is m?",
          "Für f(x) = {poly:a,b} und g(x) = {c}x + m gilt (f∘g)(x) = (g∘f)(x) für jedes reelle x. Wie groß ist m?"),
        steps: {
          tr: ["(f∘g)(x) = {a}({c}x + m) + {b} = {=a*c}x + {a}m + {b}.", "(g∘f)(x) = {c}({poly:a,b}) + m = {=a*c}x + {=c*b} + m.", "{a}m + {b} = {=c*b} + m ⇒ {=a-1}m = {=b*(c-1)} ⇒ m = {x}."],
          en: ["(f∘g)(x) = {a}({c}x + m) + {b} = {=a*c}x + {a}m + {b}.", "(g∘f)(x) = {c}({poly:a,b}) + m = {=a*c}x + {=c*b} + m.", "{a}m + {b} = {=c*b} + m ⇒ {=a-1}m = {=b*(c-1)} ⇒ m = {x}."],
          de: ["(f∘g)(x) = {a}({c}x + m) + {b} = {=a*c}x + {a}m + {b}.", "(g∘f)(x) = {c}({poly:a,b}) + m = {=a*c}x + {=c*b} + m.", "{a}m + {b} = {=c*b} + m ⇒ {=a-1}m = {=b*(c-1)} ⇒ m = {x}."],
        } },
      { vars: { a: { min: 2, max: 4 }, b: { min: -5, max: 5 }, p: { min: 2, max: 5 }, q: { min: -6, max: 6 }, k: { min: 1, max: 4 },
          A: "a * p", B: "a * q + b",
          x: "p * k + q", d1: "a * p * k + a * q + b", d2: "p * k", d3: "p * k + q + b", d4: "p + q" },
        where: ["b != 0", "q != 0", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {poly:a,b} ve g doğrusal bir fonksiyon olmak üzere (f∘g)(x) = {poly:A,B} veriliyor. Buna göre g({k}) kaçtır?",
          "Let f(x) = {poly:a,b} and let g be a linear function with (f∘g)(x) = {poly:A,B}. What is g({k})?",
          "Es sei f(x) = {poly:a,b} und g eine lineare Funktion mit (f∘g)(x) = {poly:A,B}. Wie groß ist g({k})?"),
        steps: {
          tr: ["f(g(x)) = {a} · g(x) + ({b}) = {poly:A,B}.", "{a} · g(x) = {poly:A,a*q} ⇒ g(x) = {poly:p,q}.", "g({k}) = {p} · {k} + ({q}) = {x}. (Sık hata: (f∘g)({k}) değerini vermek.)"],
          en: ["f(g(x)) = {a} · g(x) + ({b}) = {poly:A,B}.", "{a} · g(x) = {poly:A,a*q} ⇒ g(x) = {poly:p,q}.", "g({k}) = {p} · {k} + ({q}) = {x}. (Common mistake: giving (f∘g)({k}) instead.)"],
          de: ["f(g(x)) = {a} · g(x) + ({b}) = {poly:A,B}.", "{a} · g(x) = {poly:A,a*q} ⇒ g(x) = {poly:p,q}.", "g({k}) = {p} · {k} + ({q}) = {x}. (Häufiger Fehler: (f∘g)({k}) angeben.)"],
        } },
      { vars: { a: { min: 2, max: 5 }, c: { min: 1, max: 5 }, R: { min: -6, max: 9 }, k: { min: 6, max: 10 },
          x: "a * (k - c) + R", d1: "a * k + R", d2: "a * (k + c) + R", d3: "a * (k - c)", d4: "k - c" },
        where: ["R != 0", ...distinct(ANS)],
        ...D,
        text: T(
          "g(x) = x + {c} ve (f∘g)(x) = {poly:a,R} olduğuna göre f({k}) kaçtır?",
          "Given g(x) = x + {c} and (f∘g)(x) = {poly:a,R}, what is f({k})?",
          "Es gilt g(x) = x + {c} und (f∘g)(x) = {poly:a,R}. Wie groß ist f({k})?"),
        steps: {
          tr: ["f(x + {c}) = {poly:a,R}; f({k}) için x + {c} = {k} olmalı.", "x = {k} − {c} = {=k-c}.", "f({k}) = {a} · {=k-c} + ({R}) = {x}. (Sık hata: x yerine doğrudan {k} yazmak.)"],
          en: ["f(x + {c}) = {poly:a,R}; for f({k}) we need x + {c} = {k}.", "x = {k} − {c} = {=k-c}.", "f({k}) = {a} · {=k-c} + ({R}) = {x}. (Common mistake: substituting x = {k} directly.)"],
          de: ["f(x + {c}) = {poly:a,R}; für f({k}) muss x + {c} = {k} sein.", "x = {k} − {c} = {=k-c}.", "f({k}) = {a} · {=k-c} + ({R}) = {x}. (Häufiger Fehler: direkt x = {k} einsetzen.)"],
        } },
      { vars: { a: { min: 2, max: 4 }, b: { min: -5, max: 5 }, k: { min: 1, max: 5 }, A: "a * a", B: "a * b + b",
          x: "a * k + b", d1: "a * a * k + a * b + b", d2: "a * k - b", d3: "a * a * k", d4: "k * (a + b)" },
        where: ["b != 0", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = ax + b (a > 0) artan doğrusal bir fonksiyondur ve (f∘f)(x) = {poly:A,B} oluyor. Buna göre f({k}) kaçtır?",
          "f(x) = ax + b (a > 0) is an increasing linear function and (f∘f)(x) = {poly:A,B}. What is f({k})?",
          "f(x) = ax + b (a > 0) ist eine steigende lineare Funktion und es gilt (f∘f)(x) = {poly:A,B}. Wie groß ist f({k})?"),
        steps: {
          tr: ["(f∘f)(x) = a(ax + b) + b = a²x + ab + b.", "a² = {A} ve a > 0 ⇒ a = {a}; {a}b + b = {B} ⇒ b = {b}.", "f({k}) = {a} · {k} + ({b}) = {x}. (Sık hata: (f∘f)({k}) değerini vermek.)"],
          en: ["(f∘f)(x) = a(ax + b) + b = a²x + ab + b.", "a² = {A} and a > 0 ⇒ a = {a}; {a}b + b = {B} ⇒ b = {b}.", "f({k}) = {a} · {k} + ({b}) = {x}. (Common mistake: giving (f∘f)({k}) instead.)"],
          de: ["(f∘f)(x) = a(ax + b) + b = a²x + ab + b.", "a² = {A} und a > 0 ⇒ a = {a}; {a}b + b = {B} ⇒ b = {b}.", "f({k}) = {a} · {k} + ({b}) = {x}. (Häufiger Fehler: (f∘f)({k}) angeben.)"],
        } },
    ],
  });

  // ---------- 3) Zor: bileşke ile ters fonksiyon ve denklem (iki adım) ----------
  add({
    id: "mat-11-bileske-ters", level: 3,
    vars: { a: { min: 2, max: 4 }, b: { min: -6, max: 6 }, c: { min: 2, max: 4 }, d: { min: -5, max: 5 }, x0: { min: 1, max: 6 },
      R: "a * (c * x0 + d) + b",
      x: "x0", d1: "(R - b) / a", d2: "2 * x0", d3: "0 - x0", d4: "x0 + c" },
    where: ["b != 0", "d != 0", ...distinct(ANS)],
    ...D,
    text: T(
      "f(x) = {poly:a,b} ve g(x) = {poly:c,d} olduğuna göre (f∘g)⁻¹({R}) kaçtır?",
      "Given f(x) = {poly:a,b} and g(x) = {poly:c,d}, what is (f∘g)⁻¹({R})?",
      "Es gilt f(x) = {poly:a,b} und g(x) = {poly:c,d}. Wie groß ist (f∘g)⁻¹({R})?"),
    steps: {
      tr: ["(f∘g)⁻¹({R}) = t ise f(g(t)) = {R}. 1. adım: f(u) = {R} ⇒ {a}u + ({b}) = {R} ⇒ u = g(t) = {=c*x0+d}.", "2. adım: g(t) = {=c*x0+d} ⇒ {c}t + ({d}) = {=c*x0+d} ⇒ t = {x0}.", "Sonuç {x}. Kısaca (f∘g)⁻¹ = g⁻¹∘f⁻¹. (Sık hata: yalnız f⁻¹({R}) değerinde durmak.)"],
      en: ["If (f∘g)⁻¹({R}) = t, then f(g(t)) = {R}. Step 1: f(u) = {R} ⇒ {a}u + ({b}) = {R} ⇒ u = g(t) = {=c*x0+d}.", "Step 2: g(t) = {=c*x0+d} ⇒ {c}t + ({d}) = {=c*x0+d} ⇒ t = {x0}.", "Result {x}. In short (f∘g)⁻¹ = g⁻¹∘f⁻¹. (Common mistake: stopping at f⁻¹({R}).)"],
      de: ["Ist (f∘g)⁻¹({R}) = t, so gilt f(g(t)) = {R}. Schritt 1: f(u) = {R} ⇒ {a}u + ({b}) = {R} ⇒ u = g(t) = {=c*x0+d}.", "Schritt 2: g(t) = {=c*x0+d} ⇒ {c}t + ({d}) = {=c*x0+d} ⇒ t = {x0}.", "Ergebnis {x}. Kurz: (f∘g)⁻¹ = g⁻¹∘f⁻¹. (Häufiger Fehler: bei f⁻¹({R}) aufhören.)"],
    },
    // Kurgular: bileşkenin tersi, değer listesiyle verilen f'nin tersi ile bileşke, bileşkenin sıfırı,
    // üretim süresi ve maliyet (toplam maliyetten zamana), f∘g = g∘f eşitliğini sağlayan x
    scenarios: [
      {},
      { vars: { t: { values: [1, 2, 3, 4] }, k: { min: 1, max: 4 }, m: { min: 2, max: 5 }, n: { min: -4, max: 6 },
          f1: "pick(t, 3, 2, 4, 1)", f2: "pick(t, 4, 3, 1, 4)", f3: "pick(t, 1, 4, 2, 3)", f4: "pick(t, 2, 1, 3, 2)",
          fi: "if(f1 == k, 1, if(f2 == k, 2, if(f3 == k, 3, 4)))", fk: "pick(k, f1, f2, f3, f4)",
          x: "m * fi + n", d1: "m * fk + n", d2: "fi", d3: "m * k + n", d4: "m * fi - n" },
        where: ["n != 0", "fi != fk", ...distinct(ANS)],
        ...D,
        text: T(
          "Bire bir f fonksiyonunun değerleri: f(1) = {f1}, f(2) = {f2}, f(3) = {f3}, f(4) = {f4}. g(x) = {poly:m,n} olduğuna göre (g∘f⁻¹)({k}) kaçtır?",
          "The one-to-one function f has the values f(1) = {f1}, f(2) = {f2}, f(3) = {f3}, f(4) = {f4}. Given g(x) = {poly:m,n}, what is (g∘f⁻¹)({k})?",
          "Die eineindeutige Funktion f hat die Werte f(1) = {f1}, f(2) = {f2}, f(3) = {f3}, f(4) = {f4}. Mit g(x) = {poly:m,n}: Wie groß ist (g∘f⁻¹)({k})?"),
        steps: {
          tr: ["1. adım: f⁻¹({k}) = u ⇔ f(u) = {k}. Listede f({fi}) = {k} olduğundan u = {fi}.", "2. adım: g({fi}) = {m} · {fi} + ({n}).", "= {x}. (Sık hata: f⁻¹ yerine f({k}) = {fk} almak.)"],
          en: ["Step 1: f⁻¹({k}) = u ⇔ f(u) = {k}. The list shows f({fi}) = {k}, so u = {fi}.", "Step 2: g({fi}) = {m} · {fi} + ({n}).", "= {x}. (Common mistake: using f({k}) = {fk} instead of f⁻¹.)"],
          de: ["Schritt 1: f⁻¹({k}) = u ⇔ f(u) = {k}. Laut Liste ist f({fi}) = {k}, also u = {fi}.", "Schritt 2: g({fi}) = {m} · {fi} + ({n}).", "= {x}. (Häufiger Fehler: f({k}) = {fk} statt f⁻¹ nehmen.)"],
        } },
      { vars: { s: { min: 2, max: 7 }, p: { min: 1, max: 20 }, q: "s * s - p",
          x: "s", d1: "s * s", d2: "p", d3: "0 - s", d4: "s + 1" },
        where: ["q >= 1", "p != q", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = x − {p} ve g(x) = x² − {q} olduğuna göre (f∘g)(x) = 0 denkleminin pozitif kökü kaçtır?",
          "Given f(x) = x − {p} and g(x) = x² − {q}, what is the positive root of (f∘g)(x) = 0?",
          "Es gilt f(x) = x − {p} und g(x) = x² − {q}. Wie lautet die positive Lösung von (f∘g)(x) = 0?"),
        steps: {
          tr: ["1. adım: f(u) = 0 ⇔ u = {p}; yani g(x) = {p} olmalı.", "2. adım: x² − {q} = {p} ⇒ x² = {=s*s}.", "x = ±{s}; pozitif kök {x}. (Sık hata: x² değerini cevap sanmak.)"],
          en: ["Step 1: f(u) = 0 ⇔ u = {p}; so we need g(x) = {p}.", "Step 2: x² − {q} = {p} ⇒ x² = {=s*s}.", "x = ±{s}; the positive root is {x}. (Common mistake: giving x² as the answer.)"],
          de: ["Schritt 1: f(u) = 0 ⇔ u = {p}; also muss g(x) = {p} gelten.", "Schritt 2: x² − {q} = {p} ⇒ x² = {=s*s}.", "x = ±{s}; die positive Lösung ist {x}. (Häufiger Fehler: x² als Antwort angeben.)"],
        } },
      { vars: { a: { values: [20, 30, 40, 50] }, c: { min: 2, max: 5 }, F: { values: [100, 150, 200, 250, 300, 400, 500] }, t: { min: 2, max: 10 },
          R: "c * a * t + F",
          x: "t", d1: "(R - F) / c", d2: "t + 1", d3: "c * t", d4: "t + 2" },
        where: [...distinct(ANS)],
        ...D, unit: T("saat", "h", "h"),
        text: T(
          "Bir atölyede t saatte üretilen parça sayısı n(t) = {a}t, n parçanın toplam maliyeti M(n) = {c}n + {F} TL'dir. Bir günün toplam maliyeti (M∘n)(t) = {R} TL olduğuna göre o gün kaç saat çalışılmıştır?",
          "In a workshop, the number of parts made in t hours is n(t) = {a}t, and the total cost of n parts is M(n) = {c}n + {F} TL. One day the total cost was (M∘n)(t) = {R} TL. For how many hours did the workshop run that day?",
          "In einer Werkstatt werden in t Stunden n(t) = {a}t Teile hergestellt; n Teile kosten insgesamt M(n) = {c}n + {F} TL. An einem Tag betrugen die Gesamtkosten (M∘n)(t) = {R} TL. Wie viele Stunden wurde an diesem Tag gearbeitet?"),
        steps: {
          tr: ["1. adım (dıştaki M): {c}n + {F} = {R} ⇒ n = {=(R-F)/c} parça.", "2. adım (içteki n): {a}t = {=(R-F)/c} ⇒ t = {=(R-F)/c} / {a}.", "t = {x} saat. (Sık hata: parça sayısını cevap sanmak.)"],
          en: ["Step 1 (outer M): {c}n + {F} = {R} ⇒ n = {=(R-F)/c} parts.", "Step 2 (inner n): {a}t = {=(R-F)/c} ⇒ t = {=(R-F)/c} / {a}.", "t = {x} hours. (Common mistake: giving the number of parts.)"],
          de: ["Schritt 1 (äußeres M): {c}n + {F} = {R} ⇒ n = {=(R-F)/c} Teile.", "Schritt 2 (inneres n): {a}t = {=(R-F)/c} ⇒ t = {=(R-F)/c} / {a}.", "t = {x} Stunden. (Häufiger Fehler: die Stückzahl angeben.)"],
        } },
      { vars: { p: { values: [3, 5, 7, 9, -3, -5, -7] },
          x: "(1 - p) / 2", d1: "(p - 1) / 2", d2: "1 - p", d3: "p", d4: "(1 + p) / 2" },
        where: [...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {poly:1,p} ve g(x) = x² olduğuna göre (f∘g)(x) = (g∘f)(x) eşitliğini sağlayan x değeri kaçtır?",
          "Given f(x) = {poly:1,p} and g(x) = x², which x satisfies (f∘g)(x) = (g∘f)(x)?",
          "Es gilt f(x) = {poly:1,p} und g(x) = x². Für welches x gilt (f∘g)(x) = (g∘f)(x)?"),
        steps: {
          tr: ["1. adım: (f∘g)(x) = x² + ({p}); (g∘f)(x) = (x + ({p}))² = x² + {=2*p}x + {=p*p}.", "2. adım: x² + ({p}) = x² + {=2*p}x + {=p*p} ⇒ {=2*p}x = {=p-p*p}.", "x = {x}. (Sık hata: işareti ters alıp {=(p-1)/2} bulmak.)"],
          en: ["Step 1: (f∘g)(x) = x² + ({p}); (g∘f)(x) = (x + ({p}))² = x² + {=2*p}x + {=p*p}.", "Step 2: x² + ({p}) = x² + {=2*p}x + {=p*p} ⇒ {=2*p}x = {=p-p*p}.", "x = {x}. (Common mistake: flipping the sign and getting {=(p-1)/2}.)"],
          de: ["Schritt 1: (f∘g)(x) = x² + ({p}); (g∘f)(x) = (x + ({p}))² = x² + {=2*p}x + {=p*p}.", "Schritt 2: x² + ({p}) = x² + {=2*p}x + {=p*p} ⇒ {=2*p}x = {=p-p*p}.", "x = {x}. (Häufiger Fehler: das Vorzeichen umdrehen und {=(p-1)/2} erhalten.)"],
        } },
    ],
  });

  // ---------- 4) Kolay: fonksiyonlarda dört işlem ----------
  add({
    id: "mat-11-fonk-dort-islem", level: 1,
    vars: { a: { min: 1, max: 9 }, b: { min: 2, max: 5 }, c: { min: -6, max: 6 }, k: { min: 2, max: 5 },
      x: "k * k - a + b * k + c", d1: "k * k - a - b * k - c", d2: "k * k + b * k + c", d3: "(k * k - a) * (b * k + c)", d4: "k * k + b * k" },
    where: ["c != 0", ...distinct(ANS)],
    ...D,
    text: T(
      "f(x) = {poly:1,0,-a} ve g(x) = {poly:b,c} olduğuna göre (f + g)({k}) kaçtır?",
      "Given f(x) = {poly:1,0,-a} and g(x) = {poly:b,c}, what is (f + g)({k})?",
      "Es gilt f(x) = {poly:1,0,-a} und g(x) = {poly:b,c}. Wie groß ist (f + g)({k})?"),
    steps: {
      tr: ["(f + g)({k}) = f({k}) + g({k}).", "f({k}) = {=k*k-a}; g({k}) = {=b*k+c}.", "{=k*k-a} + ({=b*k+c}) = {x}. (Sık hata: g'nin sabitini çıkarmak.)"],
      en: ["(f + g)({k}) = f({k}) + g({k}).", "f({k}) = {=k*k-a}; g({k}) = {=b*k+c}.", "{=k*k-a} + ({=b*k+c}) = {x}. (Common mistake: subtracting g's constant.)"],
      de: ["(f + g)({k}) = f({k}) + g({k}).", "f({k}) = {=k*k-a}; g({k}) = {=b*k+c}.", "{=k*k-a} + ({=b*k+c}) = {x}. (Häufiger Fehler: die Konstante von g abziehen.)"],
    },
    // Kurgular: toplam fonksiyonun değeri, çarpım fonksiyonunun değeri, bölüm fonksiyonunun tanımsız olduğu noktalar,
    // fark fonksiyonunun sıfırı, gelir − gider ile kâr fonksiyonu
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 8 }, b: { min: 1, max: 8 }, k: { min: 2, max: 9 },
          x: "(k + a) * (k - b)", d1: "(k + a) + (k - b)", d2: "k * k - a * b", d3: "(k + a) * (k + b)", d4: "k * k + a * b" },
        where: ["k > b", ...distinct(ANS)],
        ...D, unit: "cm²",
        text: T(
          "Bir dikdörtgen panonun uzun kenarı f(x) = x + {a} cm, kısa kenarı g(x) = x − {b} cm ile veriliyor; alanı A = f · g çarpım fonksiyonudur. x = {k} için A({k}) = (f · g)({k}) kaç cm² olur?",
          "The long side of a rectangular board is f(x) = x + {a} cm and the short side is g(x) = x − {b} cm; its area is the product function A = f · g. For x = {k}, what is A({k}) = (f · g)({k}) in cm²?",
          "Die lange Seite einer rechteckigen Tafel ist f(x) = x + {a} cm, die kurze Seite g(x) = x − {b} cm; ihr Flächeninhalt ist die Produktfunktion A = f · g. Wie viel cm² ist A({k}) = (f · g)({k}) für x = {k}?"),
        steps: {
          tr: ["(f · g)({k}) = f({k}) · g({k}).", "f({k}) = {=k+a}; g({k}) = {=k-b}.", "{=k+a} · ({=k-b}) = {x}. (Sık hata: değerleri toplamak.)"],
          en: ["(f · g)({k}) = f({k}) · g({k}).", "f({k}) = {=k+a}; g({k}) = {=k-b}.", "{=k+a} · ({=k-b}) = {x}. (Common mistake: adding the values.)"],
          de: ["(f · g)({k}) = f({k}) · g({k}).", "f({k}) = {=k+a}; g({k}) = {=k-b}.", "{=k+a} · ({=k-b}) = {x}. (Häufiger Fehler: die Werte addieren.)"],
        } },
      { vars: { a: { min: 1, max: 9 }, p: { min: 2, max: 9 },
          x: "0 - p * p", d1: "p * p", d2: "0 - a", d3: "0", d4: "0 - p" },
        where: ["a != p", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = x + {a} ve g(x) = x² − {=p*p} olduğuna göre f/g fonksiyonunun tanımlı olmadığı x değerlerinin çarpımı kaçtır?",
          "Given f(x) = x + {a} and g(x) = x² − {=p*p}, what is the product of the x values where f/g is not defined?",
          "Es gilt f(x) = x + {a} und g(x) = x² − {=p*p}. Wie groß ist das Produkt der x-Werte, an denen f/g nicht definiert ist?"),
        steps: {
          tr: ["f/g, paydanın sıfır olduğu yerde tanımsızdır: g(x) = 0.", "x² − {=p*p} = 0 ⇒ x = {p} veya x = −{p}.", "Çarpım: {p} · (−{p}) = {x}. (Sık hata: f'nin sıfırını, x = −{a}, almak.)"],
          en: ["f/g is not defined where the denominator is zero: g(x) = 0.", "x² − {=p*p} = 0 ⇒ x = {p} or x = −{p}.", "Product: {p} · (−{p}) = {x}. (Common mistake: taking the zero of f, x = −{a}.)"],
          de: ["f/g ist dort nicht definiert, wo der Nenner null ist: g(x) = 0.", "x² − {=p*p} = 0 ⇒ x = {p} oder x = −{p}.", "Produkt: {p} · (−{p}) = {x}. (Häufiger Fehler: die Nullstelle von f, x = −{a}, nehmen.)"],
        } },
      { vars: { a: { min: 3, max: 7 }, c: { min: 1, max: 2 }, b: { min: -6, max: 6 }, x0: { min: -5, max: 6 }, d: "b + (a - c) * x0",
          x: "x0", d1: "0 - x0", d2: "x0 + 1", d3: "d - b", d4: "a - c" },
        where: ["x0 != 0", "b != 0", "d != 0", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {poly:a,b} ve g(x) = {poly:c,d} olduğuna göre (f − g)(x) = 0 eşitliğini sağlayan x kaçtır?",
          "Given f(x) = {poly:a,b} and g(x) = {poly:c,d}, which x satisfies (f − g)(x) = 0?",
          "Es gilt f(x) = {poly:a,b} und g(x) = {poly:c,d}. Für welches x gilt (f − g)(x) = 0?"),
        steps: {
          tr: ["(f − g)(x) = ({poly:a,b}) − ({poly:c,d}) = {poly:a-c,b-d}.", "{poly:a-c,b-d} = 0 ⇒ {=a-c}x = {=d-b}.", "x = {x}. Bu, iki grafiğin kesiştiği noktanın apsisidir."],
          en: ["(f − g)(x) = ({poly:a,b}) − ({poly:c,d}) = {poly:a-c,b-d}.", "{poly:a-c,b-d} = 0 ⇒ {=a-c}x = {=d-b}.", "x = {x}. This is the x-coordinate where the two graphs meet."],
          de: ["(f − g)(x) = ({poly:a,b}) − ({poly:c,d}) = {poly:a-c,b-d}.", "{poly:a-c,b-d} = 0 ⇒ {=a-c}x = {=d-b}.", "x = {x}. Das ist die x-Koordinate des Schnittpunkts der beiden Graphen."],
        } },
      { vars: { p: { values: [40, 45, 50, 60, 75, 80] }, c: { values: [15, 20, 25, 30] }, F: { values: [500, 800, 1000, 1200, 1500] }, n: { values: [50, 60, 80, 100, 120] },
          x: "(p - c) * n - F", d1: "(p - c) * n + F", d2: "p * n", d3: "(p + c) * n - F", d4: "p * n - F" },
        where: ["x > 0", ...distinct(ANS)],
        ...D, unit: "TL",
        text: T(
          "Bir kafede x bardak limonata satışından elde edilen gelir G(x) = {p}x TL, gider ise H(x) = {c}x + {F} TL'dir. Kâr fonksiyonu K = G − H'dir. {n} bardak satıldığında K({n}) kaç TL olur?",
          "At a café, the revenue from selling x glasses of lemonade is G(x) = {p}x TL and the cost is H(x) = {c}x + {F} TL. The profit function is K = G − H. What is K({n}) in TL when {n} glasses are sold?",
          "In einem Café beträgt der Erlös aus x Gläsern Limonade G(x) = {p}x TL, die Kosten H(x) = {c}x + {F} TL. Die Gewinnfunktion ist K = G − H. Wie viel TL ist K({n}), wenn {n} Gläser verkauft werden?"),
        steps: {
          tr: ["K(x) = G(x) − H(x) = {p}x − ({c}x + {F}) = {=p-c}x − {F}.", "K({n}) = {=p-c} · {n} − {F}.", "= {x} TL. (Sık hata: parantezi açarken {F} TL sabit gideri eklemek.)"],
          en: ["K(x) = G(x) − H(x) = {p}x − ({c}x + {F}) = {=p-c}x − {F}.", "K({n}) = {=p-c} · {n} − {F}.", "= {x} TL. (Common mistake: adding the fixed cost {F} TL when removing the brackets.)"],
          de: ["K(x) = G(x) − H(x) = {p}x − ({c}x + {F}) = {=p-c}x − {F}.", "K({n}) = {=p-c} · {n} − {F}.", "= {x} TL. (Häufiger Fehler: beim Auflösen der Klammer die Fixkosten {F} TL addieren.)"],
        } },
    ],
  });

  // ---------- 5) Orta: dört işlemde tanım kümesi ve f, g'yi geri bulma ----------
  add({
    id: "mat-11-fonk-islem-tanim", level: 2,
    vars: { a: { min: -5, max: 4 }, w: { min: 3, max: 9 }, b: "a + w",
      x: "b - a + 1", d1: "b - a", d2: "b - a - 1", d3: "a + b", d4: "b - a + 2" },
    where: [...distinct(ANS)],
    ...D,
    text: T(
      "f(x) = √({poly:1,-a}) ve g(x) = √({b} − x) olduğuna göre f + g fonksiyonunun en geniş tanım kümesinde kaç tam sayı vardır?",
      "Given f(x) = √({poly:1,-a}) and g(x) = √({b} − x), how many integers are in the largest domain of f + g?",
      "Es gilt f(x) = √({poly:1,-a}) und g(x) = √({b} − x). Wie viele ganze Zahlen enthält die größtmögliche Definitionsmenge von f + g?"),
    steps: {
      tr: ["f + g, f ve g'nin ikisinin de tanımlı olduğu yerde tanımlıdır (tanım kümelerinin kesişimi).", "{poly:1,-a} ≥ 0 ⇒ x ≥ {a}; {b} − x ≥ 0 ⇒ x ≤ {b}. Kesişim: [{a}, {b}].", "Tam sayılar: {b} − ({a}) + 1 = {x}. (Sık hata: uç noktalardan birini saymamak.)"],
      en: ["f + g is defined where both f and g are defined (intersection of the domains).", "{poly:1,-a} ≥ 0 ⇒ x ≥ {a}; {b} − x ≥ 0 ⇒ x ≤ {b}. Intersection: [{a}, {b}].", "Integers: {b} − ({a}) + 1 = {x}. (Common mistake: leaving out an endpoint.)"],
      de: ["f + g ist dort definiert, wo f und g beide definiert sind (Schnitt der Definitionsmengen).", "{poly:1,-a} ≥ 0 ⇒ x ≥ {a}; {b} − x ≥ 0 ⇒ x ≤ {b}. Schnitt: [{a}, {b}].", "Ganze Zahlen: {b} − ({a}) + 1 = {x}. (Häufiger Fehler: einen Randpunkt nicht mitzählen.)"],
    },
    // Kurgular: toplamın tanım kümesi (iki kök), çarpımın tanım kümesi (kök ve kesir), bölümün tanımsız noktalarının toplamı,
    // f + g ile f − g verilince f'yi bulma, iki depodaki su miktarının farkı
    scenarios: [
      {},
      { vars: { b: { min: 6, max: 14 }, c: { min: 2, max: 5 },
          x: "b - 1", d1: "b", d2: "b - 2", d3: "c", d4: "b - c" },
        where: [...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = √({b} − x) ve g(x) = 1/(x − {c}) olduğuna göre f · g fonksiyonunun en geniş tanım kümesinde kaç pozitif tam sayı vardır?",
          "Given f(x) = √({b} − x) and g(x) = 1/(x − {c}), how many positive integers are in the largest domain of f · g?",
          "Es gilt f(x) = √({b} − x) und g(x) = 1/(x − {c}). Wie viele positive ganze Zahlen enthält die größtmögliche Definitionsmenge von f · g?"),
        steps: {
          tr: ["f için {b} − x ≥ 0 ⇒ x ≤ {b}; g için x ≠ {c}.", "Pozitif tam sayılar 1, 2, …, {b}: {b} tane; bunlardan {c} çıkarılır.", "{b} − 1 = {x}. (Sık hata: x = {c} değerini de saymak.)"],
          en: ["For f: {b} − x ≥ 0 ⇒ x ≤ {b}; for g: x ≠ {c}.", "Positive integers 1, 2, …, {b}: that is {b} numbers; remove {c}.", "{b} − 1 = {x}. (Common mistake: also counting x = {c}.)"],
          de: ["Für f: {b} − x ≥ 0 ⇒ x ≤ {b}; für g: x ≠ {c}.", "Positive ganze Zahlen 1, 2, …, {b}: das sind {b} Zahlen; {c} fällt weg.", "{b} − 1 = {x}. (Häufiger Fehler: x = {c} mitzählen.)"],
        } },
      { vars: { r1: { min: -6, max: 6 }, r2: { min: -6, max: 6 }, a: { min: 1, max: 9 }, S: "r1 + r2", P: "r1 * r2",
          x: "r1 + r2", d1: "r1 * r2", d2: "0 - r1 - r2", d3: "0 - a", d4: "r1 + r2 - a" },
        where: ["r1 < r2", "r1 != 0", "r2 != 0", "r1 != 0 - a", "r2 != 0 - a", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = x + {a} ve g(x) = {poly:1,-S,P} olduğuna göre f/g fonksiyonunun tanımlı olmadığı x değerlerinin toplamı kaçtır?",
          "Given f(x) = x + {a} and g(x) = {poly:1,-S,P}, what is the sum of the x values where f/g is not defined?",
          "Es gilt f(x) = x + {a} und g(x) = {poly:1,-S,P}. Wie groß ist die Summe der x-Werte, an denen f/g nicht definiert ist?"),
        steps: {
          tr: ["f/g, g(x) = 0 olan yerlerde tanımsızdır.", "{poly:1,-S,P} = (x − ({r1}))(x − ({r2})) ⇒ x = {r1} veya x = {r2}.", "Toplam: {r1} + ({r2}) = {x}. (Sık hata: köklerin çarpımını almak.)"],
          en: ["f/g is not defined where g(x) = 0.", "{poly:1,-S,P} = (x − ({r1}))(x − ({r2})) ⇒ x = {r1} or x = {r2}.", "Sum: {r1} + ({r2}) = {x}. (Common mistake: taking the product of the roots.)"],
          de: ["f/g ist dort nicht definiert, wo g(x) = 0 ist.", "{poly:1,-S,P} = (x − ({r1}))(x − ({r2})) ⇒ x = {r1} oder x = {r2}.", "Summe: {r1} + ({r2}) = {x}. (Häufiger Fehler: das Produkt der Nullstellen nehmen.)"],
        } },
      { vars: { a: { min: 2, max: 6 }, b: { min: -6, max: 6 }, c: { min: 1, max: 5 }, d: { min: -6, max: 6 }, k: { min: 1, max: 5 },
          P: "a + c", Q: "b + d", U: "a - c", V: "b - d",
          x: "a * k + b", d1: "c * k + d", d2: "P * k + Q", d3: "U * k + V", d4: "a * k - b" },
        where: ["a != c", "b != 0", "d != 0", "b != d", ...distinct(ANS)],
        ...D,
        text: T(
          "Doğrusal f ve g fonksiyonları için (f + g)(x) = {poly:P,Q} ve (f − g)(x) = {poly:U,V} veriliyor. Buna göre f({k}) kaçtır?",
          "For linear functions f and g, (f + g)(x) = {poly:P,Q} and (f − g)(x) = {poly:U,V}. What is f({k})?",
          "Für lineare Funktionen f und g gilt (f + g)(x) = {poly:P,Q} und (f − g)(x) = {poly:U,V}. Wie groß ist f({k})?"),
        steps: {
          tr: ["İki eşitlik toplanır: 2f(x) = ({poly:P,Q}) + ({poly:U,V}) = {poly:2*a,2*b}.", "f(x) = {poly:a,b}.", "f({k}) = {a} · {k} + ({b}) = {x}. (Sık hata: (f + g)({k}) değerini vermek.)"],
          en: ["Add the two equations: 2f(x) = ({poly:P,Q}) + ({poly:U,V}) = {poly:2*a,2*b}.", "f(x) = {poly:a,b}.", "f({k}) = {a} · {k} + ({b}) = {x}. (Common mistake: giving (f + g)({k}).)"],
          de: ["Beide Gleichungen addieren: 2f(x) = ({poly:P,Q}) + ({poly:U,V}) = {poly:2*a,2*b}.", "f(x) = {poly:a,b}.", "f({k}) = {a} · {k} + ({b}) = {x}. (Häufiger Fehler: (f + g)({k}) angeben.)"],
        } },
      { vars: { A0: { values: [100, 150, 200, 250, 300] }, a: { values: [10, 15, 20, 25] }, b: { values: [5, 10, 15, 20] }, B0: { values: [500, 600, 700, 800, 900] },
          x: "(B0 - A0) / (a + b)", d1: "2 * (B0 - A0) / (a + b)", d2: "(B0 - A0) / (a + b) + 3", d3: "B0 - A0", d4: "(B0 - A0) / (a + b) - 2" },
        where: ["a != b", "round(x) == x", "x > 3", "B0 - b * x > 0", ...distinct(ANS)],
        ...D, unit: T("dk", "min", "min"),
        text: T(
          "A deposunda t dakika sonra A(t) = {A0} + {a}t litre, B deposunda B(t) = {B0} − {b}t litre su vardır. (A − B)(t) = 0 olduğu, yani iki depodaki su miktarının eşitlendiği an kaçıncı dakikadır?",
          "After t minutes tank A holds A(t) = {A0} + {a}t litres and tank B holds B(t) = {B0} − {b}t litres of water. At which minute is (A − B)(t) = 0, that is, when do the two tanks hold the same amount?",
          "Nach t Minuten enthält Behälter A A(t) = {A0} + {a}t Liter und Behälter B B(t) = {B0} − {b}t Liter Wasser. In welcher Minute gilt (A − B)(t) = 0, also wann enthalten beide gleich viel?"),
        steps: {
          tr: ["(A − B)(t) = {A0} + {a}t − ({B0} − {b}t) = {=a+b}t − {=B0-A0}.", "{=a+b}t − {=B0-A0} = 0 ⇒ t = {=B0-A0} / {=a+b}.", "t = {x} dk. (Sık hata: B'nin azalışını çıkarmak, {=a-b}t yazmak.)"],
          en: ["(A − B)(t) = {A0} + {a}t − ({B0} − {b}t) = {=a+b}t − {=B0-A0}.", "{=a+b}t − {=B0-A0} = 0 ⇒ t = {=B0-A0} / {=a+b}.", "t = {x} min. (Common mistake: subtracting B's decrease and writing {=a-b}t.)"],
          de: ["(A − B)(t) = {A0} + {a}t − ({B0} − {b}t) = {=a+b}t − {=B0-A0}.", "{=a+b}t − {=B0-A0} = 0 ⇒ t = {=B0-A0} / {=a+b}.", "t = {x} min. (Häufiger Fehler: die Abnahme von B abziehen und {=a-b}t schreiben.)"],
        } },
    ],
  });
})();
