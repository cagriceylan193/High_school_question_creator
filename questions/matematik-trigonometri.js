// MATEMATİK · Trigonometri — AYT (grade 11) ve Maarif 10. sınıf "Geometrik Şekiller" (#219).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-trigonometri.js bağımsız olarak (Math.sin/cos ile, üçgenleri koordinatlara çizerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-trigonometri", grade: 11, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  // Dik üçgen: karşı (p), komşu (q), hipotenüs (h); üçlüler (3,4,5) (5,12,13) (8,15,17) (7,24,25), ters sırayla da
  const DIK = { t: { values: [1, 2, 3, 4, 5, 6] }, p: "pick(t, 3, 4, 5, 12, 8, 7)", q: "pick(t, 4, 3, 12, 5, 15, 24)", h: "pick(t, 5, 5, 13, 13, 17, 25)" };

  // ---------- 1) Kolay: dik üçgende trigonometrik oranlar ----------
  add({
    id: "mat-ayt-trig-dik-ucgen", level: 1, kesir: true,
    vars: { ...DIK, x: "p / h", d1: "q / h", d2: "p / q", d3: "h / p", d4: "q / p" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "ABC dik üçgeninde C açısı 90°'dir; A açısının karşısındaki kenar {p} cm, A'ya komşu dik kenar {q} cm, hipotenüs {h} cm'dir. sin A kaçtır?",
      "In right triangle ABC the angle at C is 90°; the side opposite A is {p} cm, the leg next to A is {q} cm and the hypotenuse is {h} cm. What is sin A?",
      "Im rechtwinkligen Dreieck ABC ist der Winkel bei C 90°; die Gegenkathete von A ist {p} cm, die Ankathete {q} cm, die Hypotenuse {h} cm. Wie groß ist sin A?"),
    steps: {
      tr: ["sin A = karşı dik kenar / hipotenüs.", "{p}/{h}.", "sin A = {=x:k}. (Sık hata: komşu kenarı kullanıp cos A bulmak.)"],
      en: ["sin A = opposite / hypotenuse.", "{p}/{h}.", "sin A = {=x:k}. (Common mistake: using the adjacent side, which gives cos A.)"],
      de: ["sin A = Gegenkathete / Hypotenuse.", "{p}/{h}.", "sin A = {=x:k}. (Häufiger Fehler: die Ankathete nehmen, das ergibt cos A.)"],
    },
    // Kurgular: sinüs, kosinüs, tanjant, rampa eğimi, sin + cos
    scenarios: [
      {},
      { vars: { ...DIK, x: "q / h", d1: "p / h", d2: "q / p", d3: "h / q", d4: "p / q" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dik kenarları {p} cm ve {q} cm olan bir dik üçgende, {q} cm'lik kenara komşu olan dar açı α ise cos α kaçtır?",
          "A right triangle has legs of {p} cm and {q} cm. If α is the acute angle next to the {q} cm leg, what is cos α?",
          "Ein rechtwinkliges Dreieck hat Katheten von {p} cm und {q} cm. α sei der spitze Winkel an der {q}-cm-Kathete. Wie groß ist cos α?"),
        steps: {
          tr: ["Önce hipotenüs: √({p}² + {q}²) = {h} cm.", "cos α = komşu dik kenar / hipotenüs = {q}/{h}.", "cos α = {=x:k}."],
          en: ["First the hypotenuse: √({p}² + {q}²) = {h} cm.", "cos α = adjacent / hypotenuse = {q}/{h}.", "cos α = {=x:k}."],
          de: ["Zuerst die Hypotenuse: √({p}² + {q}²) = {h} cm.", "cos α = Ankathete / Hypotenuse = {q}/{h}.", "cos α = {=x:k}."],
        } },
      { vars: { ...DIK, x: "p / q", d1: "q / p", d2: "p / h", d3: "q / h", d4: "h / q" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Hipotenüsü {h} cm, bir dik kenarı {q} cm olan dik üçgende, bu {q} cm'lik kenara komşu dar açı β ise tan β kaçtır?",
          "A right triangle has hypotenuse {h} cm and one leg {q} cm. If β is the acute angle next to that leg, what is tan β?",
          "Ein rechtwinkliges Dreieck hat die Hypotenuse {h} cm und eine Kathete von {q} cm. β sei der spitze Winkel an dieser Kathete. Wie groß ist tan β?"),
        steps: {
          tr: ["Öbür dik kenar: √({h}² − {q}²) = {p} cm; bu, β'nın karşısındadır.", "tan β = karşı / komşu = {p}/{q}.", "tan β = {=x:k}. (Sık hata: komşu / karşı alıp cot β bulmak.)"],
          en: ["The other leg: √({h}² − {q}²) = {p} cm, opposite β.", "tan β = opposite / adjacent = {p}/{q}.", "tan β = {=x:k}. (Common mistake: adjacent / opposite, which is cot β.)"],
          de: ["Die andere Kathete: √({h}² − {q}²) = {p} cm, gegenüber von β.", "tan β = Gegenkathete / Ankathete = {p}/{q}.", "tan β = {=x:k}. (Häufiger Fehler: Ankathete / Gegenkathete, das ist cot β.)"],
        } },
      { vars: { ...DIK, k: { values: [10, 20, 50] }, H: "k * p", L: "k * q", x: "p / q", d1: "q / p", d2: "p / h", d3: "H / (L + H)", d4: "q / h" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir rampa yatayda {L} cm ilerlerken {H} cm yükseliyor. Rampanın yerle yaptığı açı θ ise tan θ (rampanın eğimi) kaçtır?",
          "A ramp rises {H} cm over a horizontal run of {L} cm. If θ is the angle between the ramp and the ground, what is tan θ (the slope of the ramp)?",
          "Eine Rampe steigt auf {L} cm waagerechter Strecke um {H} cm. θ sei der Winkel zum Boden. Wie groß ist tan θ (die Steigung)?"),
        steps: {
          tr: ["Yükselme θ açısının karşısındaki, yatay ilerleme komşusundaki dik kenardır.", "tan θ = {H}/{L}.", "Sadeleşince: {=x:k}."],
          en: ["The rise is the leg opposite θ, the run the adjacent leg.", "tan θ = {H}/{L}.", "Simplified: {=x:k}."],
          de: ["Der Anstieg ist die Gegenkathete von θ, die Strecke die Ankathete.", "tan θ = {H}/{L}.", "Gekürzt: {=x:k}."],
        } },
      { vars: { ...DIK, x: "(p + q) / h", d1: "1", d2: "(p + q) / (p * q)", d3: "p / h", d4: "(h + q) / h" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dik kenarları {p} birim ve {q} birim olan bir dik üçgenin dar açılarından biri x ise sin x + cos x kaçtır?",
          "A right triangle has legs {p} and {q}. If x is one of its acute angles, what is sin x + cos x?",
          "Ein rechtwinkliges Dreieck hat die Katheten {p} und {q}. Ist x einer der spitzen Winkel, wie groß ist sin x + cos x?"),
        steps: {
          tr: ["Hipotenüs: √({p}² + {q}²) = {h}.", "Hangi dar açı seçilirse seçilsin sin x + cos x = (iki dik kenarın toplamı) / hipotenüs.", "({p} + {q})/{h} = {=x:k}. (Sık hata: sin² x + cos² x = 1 ile karıştırmak.)"],
          en: ["Hypotenuse: √({p}² + {q}²) = {h}.", "Whichever acute angle it is, sin x + cos x = (sum of the legs) / hypotenuse.", "({p} + {q})/{h} = {=x:k}. (Common mistake: confusing it with sin² x + cos² x = 1.)"],
          de: ["Hypotenuse: √({p}² + {q}²) = {h}.", "Für jeden spitzen Winkel gilt sin x + cos x = (Summe der Katheten) / Hypotenuse.", "({p} + {q})/{h} = {=x:k}. (Häufiger Fehler: Verwechslung mit sin² x + cos² x = 1.)"],
        } },
    ],
  });

  // ---------- 2) Kolay: özel açıların trigonometrik değerleri ----------
  add({
    id: "mat-ayt-trig-ozel-acilar", level: 1, kesir: true,
    vars: { a: { min: 1, max: 8 }, b: { min: 1, max: 8 }, c: { min: 1, max: 6 }, x: "a / 2 + b / 2 + c", d1: "a + b + c", d2: "(a + b) / 2", d3: "a / 2 + b + c", d4: "a / 2 + b / 2 - c" },
    where: ["a != b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{a} · sin 30° + {b} · cos 60° + {c} · tan 45° işleminin sonucu kaçtır?",
      "What is {a} · sin 30° + {b} · cos 60° + {c} · tan 45°?",
      "Wie groß ist {a} · sin 30° + {b} · cos 60° + {c} · tan 45°?"),
    steps: {
      tr: ["sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.", "{a}/2 + {b}/2 + {c}.", "= {=x:k}."],
      en: ["sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.", "{a}/2 + {b}/2 + {c}.", "= {=x:k}."],
      de: ["sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.", "{a}/2 + {b}/2 + {c}.", "= {=x:k}."],
    },
    // Kurgular: toplam, kareler, tümler açılar, sin² + cos², 180° − x
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, x: "a / 2 + 3 * b / 4", d1: "a / 2 + b / 2", d2: "a + b", d3: "a / 4 + 3 * b / 4", d4: "(a + b) / 4" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "sin² 45° ve cos² 30° değerlerini kullanarak {a} · sin² 45° + {b} · cos² 30° toplamını bulunuz.",
          "Using the values of sin² 45° and cos² 30°, find the sum {a} · sin² 45° + {b} · cos² 30°.",
          "Bestimme mit den Werten von sin² 45° und cos² 30° die Summe {a} · sin² 45° + {b} · cos² 30°."),
        steps: {
          tr: ["sin 45° = √2/2 ⇒ sin² 45° = 2/4 = 1/2.", "cos 30° = √3/2 ⇒ cos² 30° = 3/4.", "{a} · 1/2 + {b} · 3/4 = {=x:k}."],
          en: ["sin 45° = √2/2 ⇒ sin² 45° = 2/4 = 1/2.", "cos 30° = √3/2 ⇒ cos² 30° = 3/4.", "{a} · 1/2 + {b} · 3/4 = {=x:k}."],
          de: ["sin 45° = √2/2 ⇒ sin² 45° = 2/4 = 1/2.", "cos 30° = √3/2 ⇒ cos² 30° = 3/4.", "{a} · 1/2 + {b} · 3/4 = {=x:k}."],
        } },
      { vars: { u: { values: [10, 20, 25, 35, 40, 50, 55, 70] }, a: { min: 2, max: 9 }, x: "a", d1: "0", d2: "2 * a", d3: "a / 2", d4: "a + 1" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Tümler açıların özelliğinden yararlanarak {a} · sin {u}° / cos {=90-u}° oranını hesaplayınız.",
          "Using complementary angles, work out the ratio {a} · sin {u}° / cos {=90-u}°.",
          "Berechne mit Hilfe der Komplementwinkel den Quotienten {a} · sin {u}° / cos {=90-u}°."),
        steps: {
          tr: ["{u}° ile {=90-u}° tümler açılardır.", "Tümler açılarda sin x = cos(90° − x): sin {u}° = cos {=90-u}°.", "Kesir 1'e eşittir: {a} · 1 = {x}."],
          en: ["{u}° and {=90-u}° are complementary.", "For complementary angles sin x = cos(90° − x): sin {u}° = cos {=90-u}°.", "The fraction is 1: {a} · 1 = {x}."],
          de: ["{u}° und {=90-u}° ergänzen sich zu 90°.", "Dann gilt sin x = cos(90° − x): sin {u}° = cos {=90-u}°.", "Der Bruch ist 1: {a} · 1 = {x}."],
        } },
      { vars: { u: { values: [17, 23, 38, 52, 64, 71] }, a: { min: 2, max: 9 }, b: { min: 1, max: 9 }, x: "a + b", d1: "a * b", d2: "b", d3: "a", d4: "a + b + 1" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci {a} · sin² {u}° + {a} · cos² {u}° + {b} ifadesini hesap makinesi kullanmadan buluyor. Doğru sonuç kaçtır?",
          "A student works out {a} · sin² {u}° + {a} · cos² {u}° + {b} without a calculator. What is the correct result?",
          "Ein Schüler berechnet {a} · sin² {u}° + {a} · cos² {u}° + {b} ohne Taschenrechner. Was ist das richtige Ergebnis?"),
        steps: {
          tr: ["{a} ortak çarpan: {a} · (sin² {u}° + cos² {u}°).", "Her açı için sin² x + cos² x = 1.", "{a} · 1 + {b} = {x}."],
          en: ["Factor out {a}: {a} · (sin² {u}° + cos² {u}°).", "For every angle sin² x + cos² x = 1.", "{a} · 1 + {b} = {x}."],
          de: ["{a} ausklammern: {a} · (sin² {u}° + cos² {u}°).", "Für jeden Winkel gilt sin² x + cos² x = 1.", "{a} · 1 + {b} = {x}."],
        } },
      { vars: { a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, x: "(b - a) / 2", d1: "(a + b) / 2", d2: "a - b", d3: "(a - b) / 2", d4: "b / 2" },
        where: ["a != b", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{a} · cos 120° + {b} · sin 150° işleminin sonucu kaçtır?",
          "What is {a} · cos 120° + {b} · sin 150°?",
          "Wie groß ist {a} · cos 120° + {b} · sin 150°?"),
        steps: {
          tr: ["cos(180° − x) = −cos x ⇒ cos 120° = −cos 60° = −1/2.", "sin 150° = sin 30° = 1/2.", "{a} · (−1/2) + {b} · 1/2 = {=x:k}. (Sık hata: cos 120° değerini pozitif almak.)"],
          en: ["cos(180° − x) = −cos x ⇒ cos 120° = −cos 60° = −1/2.", "sin 150° = sin 30° = 1/2.", "{a} · (−1/2) + {b} · 1/2 = {=x:k}. (Common mistake: taking cos 120° as positive.)"],
          de: ["cos(180° − x) = −cos x ⇒ cos 120° = −cos 60° = −1/2.", "sin 150° = sin 30° = 1/2.", "{a} · (−1/2) + {b} · 1/2 = {=x:k}. (Häufiger Fehler: cos 120° positiv nehmen.)"],
        } },
    ],
  });

  // ---------- 3) Orta: trigonometrik özdeşlikler ----------
  add({
    id: "mat-ayt-trig-ozdeslik", level: 2, kesir: true,
    vars: { ...DIK, x: "q / h", d1: "p / h", d2: "1 - p / h", d3: "p / q", d4: "h / q" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "x dar açı ve sin x = {p}/{h} olduğuna göre cos x kaçtır?",
      "x is an acute angle with sin x = {p}/{h}. What is cos x?",
      "x ist ein spitzer Winkel mit sin x = {p}/{h}. Wie groß ist cos x?"),
    steps: {
      tr: ["sin² x + cos² x = 1 ⇒ cos² x = 1 − ({p}/{h})² = {=h*h-p*p}/{=h*h}.", "Dar açıda cos x pozitiftir: cos x = √{=h*h-p*p}/{h} = {q}/{h}.", "cos x = {=x:k}. (Sık hata: cos x = 1 − sin x almak.)"],
      en: ["sin² x + cos² x = 1 ⇒ cos² x = 1 − ({p}/{h})² = {=h*h-p*p}/{=h*h}.", "For an acute angle cos x is positive: cos x = √{=h*h-p*p}/{h} = {q}/{h}.", "cos x = {=x:k}. (Common mistake: taking cos x = 1 − sin x.)"],
      de: ["sin² x + cos² x = 1 ⇒ cos² x = 1 − ({p}/{h})² = {=h*h-p*p}/{=h*h}.", "Für einen spitzen Winkel ist cos x positiv: cos x = √{=h*h-p*p}/{h} = {q}/{h}.", "cos x = {=x:k}. (Häufiger Fehler: cos x = 1 − sin x setzen.)"],
    },
    // Kurgular: sin'den cos, cos'tan tan, (sin + cos)², 1 − cos², tan · cot
    scenarios: [
      {},
      { vars: { ...DIK, x: "p / q", d1: "q / p", d2: "p / h", d3: "q / h", d4: "h / p" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x dar açı ve cos x = {q}/{h} olduğuna göre tan x kaçtır?",
          "x is an acute angle with cos x = {q}/{h}. What is tan x?",
          "x ist ein spitzer Winkel mit cos x = {q}/{h}. Wie groß ist tan x?"),
        steps: {
          tr: ["Dik üçgen çizilir: komşu {q}, hipotenüs {h}.", "Karşı dik kenar: √({h}² − {q}²) = {p}.", "tan x = {p}/{q} = {=x:k}."],
          en: ["Draw a right triangle: adjacent {q}, hypotenuse {h}.", "Opposite leg: √({h}² − {q}²) = {p}.", "tan x = {p}/{q} = {=x:k}."],
          de: ["Rechtwinkliges Dreieck: Ankathete {q}, Hypotenuse {h}.", "Gegenkathete: √({h}² − {q}²) = {p}.", "tan x = {p}/{q} = {=x:k}."],
        } },
      { vars: { m: { values: [1, 2, 3, 4] }, n: { values: [5, 8, 9, 10, 12] }, x: "1 + 2 * m / n", d1: "1 + m / n", d2: "2 * m / n", d3: "1 - 2 * m / n", d4: "1" },
        where: ["2 * m < n", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "sin x · cos x = {m}/{n} olduğuna göre (sin x + cos x)² kaçtır?",
          "Given sin x · cos x = {m}/{n}, what is (sin x + cos x)²?",
          "Es gilt sin x · cos x = {m}/{n}. Wie groß ist (sin x + cos x)²?"),
        steps: {
          tr: ["(sin x + cos x)² = sin² x + 2 sin x cos x + cos² x.", "sin² x + cos² x = 1 olduğundan: 1 + 2 · {m}/{n}.", "= {=x:k}. (Sık hata: 2 katını unutmak.)"],
          en: ["(sin x + cos x)² = sin² x + 2 sin x cos x + cos² x.", "Since sin² x + cos² x = 1: 1 + 2 · {m}/{n}.", "= {=x:k}. (Common mistake: forgetting the factor 2.)"],
          de: ["(sin x + cos x)² = sin² x + 2 sin x cos x + cos² x.", "Wegen sin² x + cos² x = 1: 1 + 2 · {m}/{n}.", "= {=x:k}. (Häufiger Fehler: den Faktor 2 vergessen.)"],
        } },
      { vars: { ...DIK, x: "(p * p) / (h * h)", d1: "p / h", d2: "1 - q / h", d3: "(q * q) / (h * h)", d4: "1 - (p * p) / (h * h) + 1 / h" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "cos x = {q}/{h} olduğuna göre 1 − cos² x ifadesinin değeri kaçtır?",
          "Given cos x = {q}/{h}, what is the value of 1 − cos² x?",
          "Es gilt cos x = {q}/{h}. Welchen Wert hat 1 − cos² x?"),
        steps: {
          tr: ["1 − cos² x = sin² x özdeşliği kullanılabilir ya da doğrudan hesaplanır.", "1 − ({q}/{h})² = 1 − {=q*q}/{=h*h} = {=h*h-q*q}/{=h*h}.", "= {=x:k}."],
          en: ["Use 1 − cos² x = sin² x, or compute directly.", "1 − ({q}/{h})² = 1 − {=q*q}/{=h*h} = {=h*h-q*q}/{=h*h}.", "= {=x:k}."],
          de: ["Mit 1 − cos² x = sin² x oder direkt rechnen.", "1 − ({q}/{h})² = 1 − {=q*q}/{=h*h} = {=h*h-q*q}/{=h*h}.", "= {=x:k}."],
        } },
      { vars: { u: { values: [20, 35, 50, 65, 80] }, a: { min: 2, max: 9 }, b: { min: 1, max: 9 }, x: "a + b", d1: "a * b", d2: "a", d3: "a + b + 1", d4: "b" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{a} · tan {u}° · cot {u}° + {b} işleminin sonucu kaçtır?",
          "What is {a} · tan {u}° · cot {u}° + {b}?",
          "Wie groß ist {a} · tan {u}° · cot {u}° + {b}?"),
        steps: {
          tr: ["cot x = 1 / tan x olduğundan tan x · cot x = 1.", "{a} · 1 + {b}.", "= {x}."],
          en: ["Since cot x = 1 / tan x, tan x · cot x = 1.", "{a} · 1 + {b}.", "= {x}."],
          de: ["Wegen cot x = 1 / tan x gilt tan x · cot x = 1.", "{a} · 1 + {b}.", "= {x}."],
        } },
    ],
  });

  // ---------- 4) Orta: üçgenin alanı (iki kenar ve aradaki açı) ----------
  add({
    id: "mat-ayt-ucgen-alan-sin", level: 2,
    vars: { a: { min: 2, max: 14 }, b: { min: 2, max: 14 }, x: "a * b / 4", d1: "a * b / 2", d2: "a * b", d3: "(a + b) / 2", d4: "a * b / 4 + 1" },
    where: ["(a * b) % 4 == 0", ...POS, ...distinct(ANS)],
    answer: "x", unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir ABC üçgeninde |AB| = {a} cm, |AC| = {b} cm ve A açısı 30°'dir. Üçgenin alanı kaç cm²'dir?",
      "In triangle ABC, |AB| = {a} cm, |AC| = {b} cm and angle A is 30°. What is the area in cm²?",
      "Im Dreieck ABC ist |AB| = {a} cm, |AC| = {b} cm und der Winkel bei A 30°. Wie groß ist die Fläche in cm²?"),
    steps: {
      tr: ["Alan = (1/2) · |AB| · |AC| · sin A.", "sin 30° = 1/2: (1/2) · {a} · {b} · (1/2).", "= {x} cm². (Sık hata: sin A çarpanını unutmak.)"],
      en: ["Area = (1/2) · |AB| · |AC| · sin A.", "sin 30° = 1/2: (1/2) · {a} · {b} · (1/2).", "= {x} cm². (Common mistake: forgetting the factor sin A.)"],
      de: ["Fläche = (1/2) · |AB| · |AC| · sin A.", "sin 30° = 1/2: (1/2) · {a} · {b} · (1/2).", "= {x} cm². (Häufiger Fehler: den Faktor sin A vergessen.)"],
    },
    // Kurgular: 30° ile alan, 150° ile alan, alandan kenar, paralelkenar, bahçe
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 16 }, b: { min: 2, max: 16 }, x: "a * b / 4", d1: "a + b", d2: "a * b / 2", d3: "a * b * 3 / 4", d4: "a * b / 4 + 2" },
        where: ["(a * b) % 4 == 0", "a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenarları {a} cm ve {b} cm olan, bu kenarlar arasındaki açısı 150° olan üçgenin alanı kaç cm²'dir?",
          "A triangle has sides {a} cm and {b} cm with an angle of 150° between them. What is its area in cm²?",
          "Ein Dreieck hat die Seiten {a} cm und {b} cm, der eingeschlossene Winkel misst 150°. Wie groß ist die Fläche in cm²?"),
        steps: {
          tr: ["sin 150° = sin (180° − 30°) = sin 30° = 1/2.", "Alan = (1/2) · {a} · {b} · (1/2).", "= {x} cm². (Geniş açının sinüsü de pozitiftir.)"],
          en: ["sin 150° = sin (180° − 30°) = sin 30° = 1/2.", "Area = (1/2) · {a} · {b} · (1/2).", "= {x} cm². (The sine of an obtuse angle is also positive.)"],
          de: ["sin 150° = sin (180° − 30°) = sin 30° = 1/2.", "Fläche = (1/2) · {a} · {b} · (1/2).", "= {x} cm². (Auch der Sinus eines stumpfen Winkels ist positiv.)"],
        } },
      { vars: { x: { min: 2, max: 16 }, b: { min: 2, max: 16 }, S: "x * b / 4", d1: "4 * S / x", d2: "2 * S / b", d3: "S / b", d4: "x + 2" },
        where: ["(x * b) % 4 == 0", "x != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ABC üçgeninde |AC| = {b} cm, A açısı 30° ve alan {S} cm²'dir. |AB| kaç cm'dir?",
          "In triangle ABC, |AC| = {b} cm, angle A is 30° and the area is {S} cm². How long is |AB|?",
          "Im Dreieck ABC ist |AC| = {b} cm, der Winkel bei A 30° und die Fläche {S} cm². Wie lang ist |AB|?"),
        steps: {
          tr: ["Alan = (1/2) · |AB| · {b} · sin 30° = |AB| · {b} / 4.", "{S} = |AB| · {b} / 4 ⇒ |AB| = 4 · {S} / {b}.", "|AB| = {x} cm."],
          en: ["Area = (1/2) · |AB| · {b} · sin 30° = |AB| · {b} / 4.", "{S} = |AB| · {b} / 4 ⇒ |AB| = 4 · {S} / {b}.", "|AB| = {x} cm."],
          de: ["Fläche = (1/2) · |AB| · {b} · sin 30° = |AB| · {b} / 4.", "{S} = |AB| · {b} / 4 ⇒ |AB| = 4 · {S} / {b}.", "|AB| = {x} cm."],
        } },
      { vars: { a: { min: 3, max: 15 }, b: { min: 2, max: 14 }, x: "a * b / 2", d1: "a * b", d2: "a * b / 4", d3: "a + b", d4: "a * b / 2 + a" },
        where: ["(a * b) % 2 == 0", "a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenarları {a} cm ve {b} cm, bu kenarlar arasındaki açısı 30° olan bir paralelkenarın alanı kaç cm²'dir?",
          "A parallelogram has sides {a} cm and {b} cm with a 30° angle between them. What is its area in cm²?",
          "Ein Parallelogramm hat die Seiten {a} cm und {b} cm mit einem Winkel von 30° dazwischen. Wie groß ist die Fläche in cm²?"),
        steps: {
          tr: ["Paralelkenar, köşegeniyle iki eş üçgene ayrılır: alan = {a} · {b} · sin 30°.", "{a} · {b} · 1/2.", "= {x} cm². (Sık hata: üçgendeki gibi bir kez daha 2'ye bölmek.)"],
          en: ["A diagonal splits the parallelogram into two equal triangles: area = {a} · {b} · sin 30°.", "{a} · {b} · 1/2.", "= {x} cm². (Common mistake: halving once more as for a triangle.)"],
          de: ["Eine Diagonale teilt das Parallelogramm in zwei gleiche Dreiecke: Fläche = {a} · {b} · sin 30°.", "{a} · {b} · 1/2.", "= {x} cm². (Häufiger Fehler: wie beim Dreieck noch einmal halbieren.)"],
        } },
      { vars: { a: { values: [20, 30, 40, 50, 60] }, b: { values: [12, 16, 20, 24, 30] }, x: "a * b / 2", d1: "a * b / 4", d2: "a * b", d3: "a + b", d4: "a * b / 2 + 10" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "m²", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Üçgen biçimli bir bahçenin iki duvarı {a} m ve {b} m uzunluğundadır ve bu duvarlar köşede 90° açı yapar. Bahçenin alanı kaç m²'dir? (sin 90° = 1)",
          "A triangular garden has two walls of {a} m and {b} m that meet at a 90° corner. What is the area of the garden in m²? (sin 90° = 1)",
          "Ein dreieckiger Garten hat zwei Mauern von {a} m und {b} m, die sich in einer 90°-Ecke treffen. Wie groß ist die Fläche in m²? (sin 90° = 1)"),
        steps: {
          tr: ["Alan = (1/2) · {a} · {b} · sin 90°.", "sin 90° = 1.", "= {x} m²."],
          en: ["Area = (1/2) · {a} · {b} · sin 90°.", "sin 90° = 1.", "= {x} m²."],
          de: ["Fläche = (1/2) · {a} · {b} · sin 90°.", "sin 90° = 1.", "= {x} m²."],
        } },
    ],
  });

  // ---------- 5) Zor: kosinüs teoremi ----------
  const K60 = { t: { values: [1, 2, 3, 4, 5] }, a: "pick(t, 3, 5, 8, 7, 5)", b: "pick(t, 8, 8, 15, 15, 21)", c: "pick(t, 7, 7, 13, 13, 19)" };
  const K120 = { t: { values: [1, 2, 3, 4] }, a: "pick(t, 3, 7, 5, 6)", b: "pick(t, 5, 8, 16, 10)", c: "pick(t, 7, 13, 19, 14)" };
  add({
    id: "mat-ayt-kosinus-teoremi", level: 3,
    vars: { ...K60, k: { values: [1, 2] }, A: "k * a", B: "k * b", x: "k * c", d1: "A + B", d2: "k * (b - a + 1)", d3: "k * c + k", d4: "k * (c - 1)" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir üçgenin iki kenarı {A} cm ve {B} cm, bu kenarlar arasındaki açı 60°'dir. Üçüncü kenar kaç cm'dir?",
      "Two sides of a triangle are {A} cm and {B} cm with a 60° angle between them. How long is the third side?",
      "Zwei Seiten eines Dreiecks sind {A} cm und {B} cm lang, der eingeschlossene Winkel misst 60°. Wie lang ist die dritte Seite?"),
    steps: {
      tr: ["Kosinüs teoremi: c² = a² + b² − 2ab · cos C.", "cos 60° = 1/2: c² = {A}² + {B}² − {A} · {B} = {=A*A+B*B-A*B}.", "c = {x} cm."],
      en: ["Law of cosines: c² = a² + b² − 2ab · cos C.", "cos 60° = 1/2: c² = {A}² + {B}² − {A} · {B} = {=A*A+B*B-A*B}.", "c = {x} cm."],
      de: ["Kosinussatz: c² = a² + b² − 2ab · cos C.", "cos 60° = 1/2: c² = {A}² + {B}² − {A} · {B} = {=A*A+B*B-A*B}.", "c = {x} cm."],
    },
    // Kurgular: 60° ile kenar, 120° ile kenar, üç kenardan kosinüs, iki gemi, paralelkenarın uzun köşegeni
    scenarios: [
      {},
      { vars: { ...K120, k: { values: [1, 2] }, A: "k * a", B: "k * b", x: "k * c", d1: "A + B", d2: "k * (b - a + 2)", d3: "k * c + k", d4: "k * (c - 2)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir üçgende {A} cm ve {B} cm uzunluğundaki iki kenarın oluşturduğu geniş açı 120° olarak ölçülüyor. Bu geniş açının karşısındaki kenarın uzunluğu kaç cm'dir?",
          "In a triangle, the sides of {A} cm and {B} cm form an obtuse angle of 120°. How long is the side opposite this obtuse angle?",
          "In einem Dreieck bilden die Seiten von {A} cm und {B} cm einen stumpfen Winkel von 120°. Wie lang ist die Seite gegenüber diesem stumpfen Winkel?"),
        steps: {
          tr: ["c² = a² + b² − 2ab · cos 120°.", "cos 120° = −1/2: c² = {A}² + {B}² + {A} · {B} = {=A*A+B*B+A*B}.", "c = {x} cm. (Sık hata: cos 120° değerini pozitif almak.)"],
          en: ["c² = a² + b² − 2ab · cos 120°.", "cos 120° = −1/2: c² = {A}² + {B}² + {A} · {B} = {=A*A+B*B+A*B}.", "c = {x} cm. (Common mistake: taking cos 120° as positive.)"],
          de: ["c² = a² + b² − 2ab · cos 120°.", "cos 120° = −1/2: c² = {A}² + {B}² + {A} · {B} = {=A*A+B*B+A*B}.", "c = {x} cm. (Häufiger Fehler: cos 120° positiv nehmen.)"],
        } },
      { vars: { a: { min: 3, max: 9 }, b: { min: 3, max: 9 }, c: { min: 2, max: 9 }, x: "(a * a + b * b - c * c) / (2 * a * b)", d1: "(a * a + b * b + c * c) / (2 * a * b)", d2: "(a * a + b * b - c * c) / (a * b)", d3: "c / (a + b)", d4: "(a * a - b * b + c * c) / (2 * a * c)" },
        where: ["c < a + b", "a < b + c", "b < a + c", "a != b", "x > 0", "x < 1", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], kesir: true,
        text: T(
          "Kenar uzunlukları |BC| = {a}, |CA| = {b} ve |AB| = {c} birim olan ABC üçgeninde cos C kaçtır?",
          "In triangle ABC with |BC| = {a}, |CA| = {b} and |AB| = {c}, what is cos C?",
          "Im Dreieck ABC mit |BC| = {a}, |CA| = {b} und |AB| = {c}: Wie groß ist cos C?"),
        steps: {
          tr: ["C açısının karşısındaki kenar |AB| = {c}.", "cos C = (a² + b² − c²) / (2ab) = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b}.", "cos C = {=x:k}."],
          en: ["The side opposite C is |AB| = {c}.", "cos C = (a² + b² − c²) / (2ab) = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b}.", "cos C = {=x:k}."],
          de: ["Die Gegenseite von C ist |AB| = {c}.", "cos C = (a² + b² − c²) / (2ab) = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b}.", "cos C = {=x:k}."],
        } },
      { vars: { ...K60, k: { values: [2, 3, 5] }, A: "k * a", B: "k * b", x: "k * c", d1: "A + B", d2: "B - A", d3: "k * c + k", d4: "k * (c - 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "km", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki gemi aynı limandan, rotaları arasında 60° açı olacak biçimde yola çıkıyor. Bir süre sonra biri limandan {A} km, öbürü {B} km uzaktadır. İki gemi arasındaki uzaklık kaç km'dir?",
          "Two ships leave the same port on routes 60° apart. Some time later one is {A} km and the other {B} km from the port. How far apart are the ships, in km?",
          "Zwei Schiffe verlassen denselben Hafen auf Kursen mit 60° Winkel dazwischen. Später ist eines {A} km, das andere {B} km vom Hafen entfernt. Wie weit sind sie voneinander entfernt?"),
        steps: {
          tr: ["Liman ve iki gemi bir üçgen oluşturur; limandaki açı 60°.", "d² = {A}² + {B}² − 2 · {A} · {B} · cos 60° = {=A*A+B*B-A*B}.", "d = {x} km."],
          en: ["The port and the two ships form a triangle with a 60° angle at the port.", "d² = {A}² + {B}² − 2 · {A} · {B} · cos 60° = {=A*A+B*B-A*B}.", "d = {x} km."],
          de: ["Hafen und Schiffe bilden ein Dreieck mit 60° am Hafen.", "d² = {A}² + {B}² − 2 · {A} · {B} · cos 60° = {=A*A+B*B-A*B}.", "d = {x} km."],
        } },
      { vars: { ...K120, x: "c", d1: "a + b", d2: "b - a + 3", d3: "c + 1", d4: "c - 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenarları {a} cm ve {b} cm olan bir paralelkenarın dar açısı 60°'dir. Uzun köşegeni kaç cm'dir?",
          "A parallelogram has sides {a} cm and {b} cm and an acute angle of 60°. How long is its longer diagonal?",
          "Ein Parallelogramm hat die Seiten {a} cm und {b} cm und einen spitzen Winkel von 60°. Wie lang ist die längere Diagonale?"),
        steps: {
          tr: ["Paralelkenarda komşu açılar bütünlerdir: geniş açı 120°; uzun köşegen bu açının karşısındadır.", "d² = {a}² + {b}² − 2 · {a} · {b} · cos 120° = {=a*a+b*b+a*b}.", "d = {x} cm."],
          en: ["Adjacent angles add to 180°: the obtuse angle is 120°, and the longer diagonal is opposite it.", "d² = {a}² + {b}² − 2 · {a} · {b} · cos 120° = {=a*a+b*b+a*b}.", "d = {x} cm."],
          de: ["Nachbarwinkel ergänzen sich zu 180°: der stumpfe Winkel ist 120°, die längere Diagonale liegt ihm gegenüber.", "d² = {a}² + {b}² − 2 · {a} · {b} · cos 120° = {=a*a+b*b+a*b}.", "d = {x} cm."],
        } },
    ],
  });

  // ---------- 6) Zor: sinüs teoremi ve çevrel çember ----------
  add({
    id: "mat-ayt-sinus-teoremi", level: 3,
    vars: { a: { min: 2, max: 20 }, x: "a", d1: "2 * a", d2: "a / 2", d3: "a + 1", d4: "4 * a" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir ABC üçgeninde A açısı 30° ve |BC| = {a} cm'dir. Üçgenin çevrel çemberinin yarıçapı kaç cm'dir?",
      "In triangle ABC, angle A is 30° and |BC| = {a} cm. What is the radius of the circumcircle in cm?",
      "Im Dreieck ABC ist der Winkel bei A 30° und |BC| = {a} cm. Wie groß ist der Umkreisradius in cm?"),
    steps: {
      tr: ["Sinüs teoremi: a / sin A = 2R.", "{a} / (1/2) = 2R ⇒ 2R = {=2*a}.", "R = {x} cm. (Sık hata: 2R değerini cevap sanmak.)"],
      en: ["Law of sines: a / sin A = 2R.", "{a} / (1/2) = 2R ⇒ 2R = {=2*a}.", "R = {x} cm. (Common mistake: giving 2R as the answer.)"],
      de: ["Sinussatz: a / sin A = 2R.", "{a} / (1/2) = 2R ⇒ 2R = {=2*a}.", "R = {x} cm. (Häufiger Fehler: 2R als Antwort angeben.)"],
    },
    // Kurgular: yarıçap, karşı kenar oranı, yarıçaptan kenar, dik üçgenin çevrel çemberi, 150° açılı üçgen
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 15 }, x: "2 * a", d1: "a", d2: "a / 2", d3: "3 * a", d4: "2 * a + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ABC üçgeninde A açısı 30°, B açısı 90° ve |BC| = {a} cm'dir. |AC| kaç cm'dir?",
          "In triangle ABC, angle A is 30°, angle B is 90° and |BC| = {a} cm. How long is |AC|?",
          "Im Dreieck ABC ist der Winkel bei A 30°, bei B 90° und |BC| = {a} cm. Wie lang ist |AC|?"),
        steps: {
          tr: ["Sinüs teoremi: |BC| / sin A = |AC| / sin B.", "{a} / (1/2) = |AC| / 1.", "|AC| = {x} cm. (30°'nin karşısındaki kenar hipotenüsün yarısıdır.)"],
          en: ["Law of sines: |BC| / sin A = |AC| / sin B.", "{a} / (1/2) = |AC| / 1.", "|AC| = {x} cm. (The side opposite 30° is half the hypotenuse.)"],
          de: ["Sinussatz: |BC| / sin A = |AC| / sin B.", "{a} / (1/2) = |AC| / 1.", "|AC| = {x} cm. (Die Seite gegenüber 30° ist die halbe Hypotenuse.)"],
        } },
      { vars: { R: { min: 2, max: 20 }, x: "R", d1: "2 * R", d2: "R / 2", d3: "R + 2", d4: "3 * R" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Köşeleri yarıçapı {R} cm olan bir çemberin üzerinde bulunan ABC üçgeninde A açısı 30°'dir. |BC| kaç cm'dir?",
          "Triangle ABC has its vertices on a circle of radius {R} cm, and angle A is 30°. How long is |BC|?",
          "Die Ecken des Dreiecks ABC liegen auf einem Kreis mit Radius {R} cm, der Winkel bei A ist 30°. Wie lang ist |BC|?"),
        steps: {
          tr: ["Çember, üçgenin çevrel çemberidir: |BC| / sin A = 2R.", "|BC| = 2 · {R} · sin 30° = 2 · {R} · 1/2.", "|BC| = {x} cm."],
          en: ["The circle is the circumcircle: |BC| / sin A = 2R.", "|BC| = 2 · {R} · sin 30° = 2 · {R} · 1/2.", "|BC| = {x} cm."],
          de: ["Der Kreis ist der Umkreis: |BC| / sin A = 2R.", "|BC| = 2 · {R} · sin 30° = 2 · {R} · 1/2.", "|BC| = {x} cm."],
        } },
      { vars: { t: { values: [1, 2, 3, 4] }, k: { values: [1, 2, 3] }, h: "k * pick(t, 10, 26, 34, 50)", x: "h / 2", d1: "h", d2: "h / 4", d3: "h / 2 + k", d4: "2 * h" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Hipotenüsü {h} cm olan bir dik üçgenin çevrel çemberinin yarıçapı kaç cm'dir?",
          "A right triangle has a hypotenuse of {h} cm. What is the radius of its circumcircle?",
          "Ein rechtwinkliges Dreieck hat die Hypotenuse {h} cm. Wie groß ist der Umkreisradius?"),
        steps: {
          tr: ["Dik açı 90°, karşısında hipotenüs: hipotenüs / sin 90° = 2R.", "{h} / 1 = 2R.", "R = {x} cm. (Dik üçgende çevrel çemberin merkezi hipotenüsün orta noktasıdır.)"],
          en: ["The right angle is 90°, opposite the hypotenuse: hypotenuse / sin 90° = 2R.", "{h} / 1 = 2R.", "R = {x} cm. (The circumcentre of a right triangle is the midpoint of the hypotenuse.)"],
          de: ["Der rechte Winkel liegt der Hypotenuse gegenüber: Hypotenuse / sin 90° = 2R.", "{h} / 1 = 2R.", "R = {x} cm. (Der Umkreismittelpunkt ist der Mittelpunkt der Hypotenuse.)"],
        } },
      { vars: { a: { min: 2, max: 18 }, x: "a", d1: "2 * a", d2: "a / 2", d3: "3 * a", d4: "a + 3" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Geniş açısı 150° olan bir üçgende bu açının karşısındaki kenar {a} cm'dir. Üçgenin bütün köşelerinden geçen çemberin yarıçapı kaç cm'dir?",
          "A triangle has an obtuse angle of 150°, and the side opposite it is {a} cm. What is the radius of the circle through all its vertices?",
          "Ein Dreieck hat einen stumpfen Winkel von 150°, die Gegenseite ist {a} cm lang. Wie groß ist der Radius des Kreises durch alle Ecken?"),
        steps: {
          tr: ["sin 150° = sin 30° = 1/2.", "{a} / (1/2) = 2R ⇒ 2R = {=2*a}.", "R = {x} cm."],
          en: ["sin 150° = sin 30° = 1/2.", "{a} / (1/2) = 2R ⇒ 2R = {=2*a}.", "R = {x} cm."],
          de: ["sin 150° = sin 30° = 1/2.", "{a} / (1/2) = 2R ⇒ 2R = {=2*a}.", "R = {x} cm."],
        } },
    ],
  });

  // ---------- 7) Kolay: açı ölçü birimleri ve saat açıları ----------
  add({
    id: "mat-ayt-aci-olcu", level: 1,
    vars: { k: { min: 1, max: 11 }, m: { values: [2, 3, 4, 6, 9, 10, 12] }, x: "180 * k / m", d1: "k * m", d2: "360 * k / m", d3: "180 * m / k", d4: "180 * k / m + 10" },
    where: ["k < 2 * m", "x == round(x)", "gcd(k, m) == 1", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{if:k == 1||{k}}π/{m} radyanlık açı kaç derecedir?",
      "How many degrees is an angle of {if:k == 1||{k}}π/{m} radians?",
      "Wie viel Grad sind {if:k == 1||{k}}π/{m} im Bogenmaß?"),
    steps: {
      tr: ["π radyan = 180°.", "{if:k == 1||{k}}π/{m} = {k} · 180° / {m}.", "= {x}°. (Sık hata: 360° ile çarpmak.)"],
      en: ["π radians = 180°.", "{if:k == 1||{k}}π/{m} = {k} · 180° / {m}.", "= {x}°. (Common mistake: multiplying by 360°.)"],
      de: ["π im Bogenmaß = 180°.", "{if:k == 1||{k}}π/{m} = {k} · 180° / {m}.", "= {x}°. (Häufiger Fehler: mit 360° multiplizieren.)"],
    },
    // Kurgular: radyandan dereceye, esas ölçü, negatif açının esas ölçüsü, saat açısı, tam tur sayısı
    scenarios: [
      {},
      { vars: { e: { min: 10, max: 350 }, n: { min: 1, max: 5 }, A: "e + 360 * n", x: "e", d1: "A - 360", d2: "360 - e", d3: "A % 180", d4: "e + 360" },
        where: ["e % 180 != 0", "n > 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{A}°'lik açının esas ölçüsü kaç derecedir?",
          "What is the principal measure (between 0° and 360°) of an angle of {A}°?",
          "Wie groß ist das Hauptmaß (zwischen 0° und 360°) eines Winkels von {A}°?"),
        steps: {
          tr: ["Esas ölçü 0° ile 360° arasındadır; tam turlar (360°) atılır.", "{A} = {n} · 360 + {e}.", "Esas ölçü: {x}°."],
          en: ["The principal measure lies between 0° and 360°; full turns (360°) are dropped.", "{A} = {n} · 360 + {e}.", "Principal measure: {x}°."],
          de: ["Das Hauptmaß liegt zwischen 0° und 360°; volle Drehungen (360°) fallen weg.", "{A} = {n} · 360 + {e}.", "Hauptmaß: {x}°."],
        } },
      { vars: { e: { min: 10, max: 350 }, x: "360 - e", d1: "e", d2: "180 - e", d3: "360 + e", d4: "360 - e + 10" },
        where: ["e % 90 != 0", "e != 180", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir robot kol saat yönünde {e}° dönüyor; bu dönüş −{e}° olarak yazılır. Robot aynı konuma saatin tersi yönünde dönerek gitseydi 0° ile 360° arasında kaç derece dönmesi gerekirdi?",
          "A robot arm turns {e}° clockwise, written as −{e}°. To reach the same position by turning anticlockwise, how many degrees between 0° and 360° would it need to turn?",
          "Ein Roboterarm dreht sich um {e}° im Uhrzeigersinn, geschrieben −{e}°. Um dieselbe Stellung gegen den Uhrzeigersinn zu erreichen: Um wie viel Grad zwischen 0° und 360° müsste er sich drehen?"),
        steps: {
          tr: ["Negatif açıya 360° eklenerek 0° ile 360° arasına getirilir.", "−{e}° + 360°.", "= {x}°. (Sık hata: yalnız eksiyi atıp {e}° demek.)"],
          en: ["Add 360° to a negative angle to bring it between 0° and 360°.", "−{e}° + 360°.", "= {x}°. (Common mistake: just dropping the minus to get {e}°.)"],
          de: ["Zu einem negativen Winkel 360° addieren, bis er zwischen 0° und 360° liegt.", "−{e}° + 360°.", "= {x}°. (Häufiger Fehler: nur das Minus weglassen, {e}°.)"],
        } },
      { vars: { h: { min: 1, max: 11 }, mm: { values: [0, 10, 20, 30, 40, 50] }, r: "abs(30 * h - 11 * mm / 2)", x: "min(r, 360 - r)", d1: "abs(30 * h - 6 * mm)", d2: "360 - min(r, 360 - r)", d3: "30 * h", d4: "min(r, 360 - r) + 5" },
        where: ["x > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Saat {h}:{if:mm<10|0{mm}|{mm}} iken akrep ile yelkovan arasındaki küçük açı kaç derecedir?",
          "At {h}:{if:mm<10|0{mm}|{mm}}, what is the smaller angle between the hour hand and the minute hand, in degrees?",
          "Um {h}:{if:mm<10|0{mm}|{mm}} Uhr: Wie groß ist der kleinere Winkel zwischen Stunden- und Minutenzeiger in Grad?"),
        steps: {
          tr: ["Yelkovan dakikada 6°, akrep saatte 30° ve dakikada 0,5° döner.", "Akrep: 30 · {h} + 0,5 · {mm} = {=30*h+mm/2}°; yelkovan: 6 · {mm} = {=6*mm}°; fark {r}°.", "Küçük açı: {x}°. (Sık hata: akrebin dakikalarla da ilerlediğini unutmak.)"],
          en: ["The minute hand turns 6° per minute; the hour hand 30° per hour and 0.5° per minute.", "Hour hand: 30 · {h} + 0.5 · {mm} = {=30*h+mm/2}°; minute hand: 6 · {mm} = {=6*mm}°; difference {r}°.", "Smaller angle: {x}°. (Common mistake: forgetting the hour hand also moves with the minutes.)"],
          de: ["Der Minutenzeiger dreht 6° pro Minute; der Stundenzeiger 30° pro Stunde und 0,5° pro Minute.", "Stundenzeiger: 30 · {h} + 0,5 · {mm} = {=30*h+mm/2}°; Minutenzeiger: 6 · {mm} = {=6*mm}°; Differenz {r}°.", "Kleinerer Winkel: {x}°. (Häufiger Fehler: vergessen, dass der Stundenzeiger mitläuft.)"],
        } },
      { vars: { n: { min: 2, max: 9 }, e: { values: [30, 45, 60, 90, 120, 150, 180, 270] }, A: "360 * n + e", x: "n", d1: "n + 1", d2: "floor(A / 180)", d3: "n - 1", d4: "A / 360 * 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir dönme dolap durduğu noktadan başlayarak {A}° dönüyor. Bu sırada kaç tam tur atmıştır?",
          "A Ferris wheel turns through {A}° from where it stopped. How many full turns has it made?",
          "Ein Riesenrad dreht sich von seiner Ruheposition aus um {A}°. Wie viele volle Umdrehungen hat es gemacht?"),
        steps: {
          tr: ["Bir tam tur 360°'dir.", "{A} = {n} · 360 + {e}.", "Tam tur sayısı: {x}; geriye {e}° kalır."],
          en: ["One full turn is 360°.", "{A} = {n} · 360 + {e}.", "Full turns: {x}, with {e}° left over."],
          de: ["Eine volle Umdrehung sind 360°.", "{A} = {n} · 360 + {e}.", "Volle Umdrehungen: {x}; es bleiben {e}°."],
        } },
    ],
  });
})();
