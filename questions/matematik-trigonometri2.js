// MATEMATİK · Trigonometrik fonksiyonlar — AYT (grade 11) ve Maarif 11. sınıf "Nicelikler ve Değişimler (1)" (#224).
// Yönlü açılar ve esas ölçü, birim çember, bir trigonometrik orandan öbürlerini bulma.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-trigonometri2.js bağımsız olarak (açıları birim çemberde dolaşıp Math.sin/cos ile ölçerek,
// denklemlerin köklerini adım adım tarayarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-trigonometri", grade: 11, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const DER = { unit: "°" };

  // ---------- 1) Kolay: esas ölçü ----------
  add({
    id: "mat-ayt-esas-olcu", level: 1,
    ...K({ k: { min: 2, max: 6 }, e: { min: 1, max: 71 }, A: "360 * k + 5 * e", x: "5 * e", d1: "360 - 5 * e", d2: "5 * e + 180", d3: "5 * e + 360", d4: "abs(180 - 5 * e)" },
      [...POS, "5 * e != 180", "5 * e != 90", "5 * e != 270"],
      T("{A}°'lik açının esas ölçüsü kaç derecedir?",
        "What is the principal measure, in degrees, of an angle of {A}°?",
        "Wie groß ist das Hauptmaß eines Winkels von {A}° in Grad?"),
      S(["Esas ölçü, açının 0° ile 360° arasındaki eşidir: 360°'nin katları atılır.", "{A}° = {k} · 360° + {x}°.", "Esas ölçü {x}°."],
        ["The principal measure is the equivalent angle from 0° to 360°: drop whole multiples of 360°.", "{A}° = {k} · 360° + {x}°.", "The principal measure is {x}°."],
        ["Das Hauptmaß ist der gleichwertige Winkel zwischen 0° und 360°: ganze Vielfache von 360° fallen weg.", "{A}° = {k} · 360° + {x}°.", "Das Hauptmaß ist {x}°."]),
      DER),
    // Kurgular: pozitif açı, negatif açı, radyan, aynı esas ölçülü k. açı, saat yönünde dönen yelkovan
    scenarios: [
      {},
      K({ k: { min: 1, max: 5 }, e: { min: 1, max: 71 }, A: "360 * k + 5 * e", x: "360 - 5 * e", d1: "5 * e", d2: "180 - 5 * e", d3: "360 + 5 * e", d4: "abs(360 - 5 * e - 90)" },
        [...POS, "5 * e != 180", "5 * e != 90", "5 * e != 270"],
        T("Bir ışın başlangıç konumundan saat yönünde {A}° döndürülüyor. Saat yönü negatif yön olduğuna göre oluşan −{A}°'lik yönlü açının esas ölçüsü kaç derecedir?",
          "A ray is turned {A}° clockwise from its starting position. Clockwise is the negative direction, so this gives a directed angle of −{A}°. What is its principal measure in degrees?",
          "Ein Strahl wird aus seiner Ausgangslage um {A}° im Uhrzeigersinn gedreht. Der Uhrzeigersinn ist die negative Richtung, es entsteht also ein gerichteter Winkel von −{A}°. Wie groß ist sein Hauptmaß in Grad?"),
        S(["−{A}° = −{k} · 360° − {=5*e}°.", "Negatif açıya 360°'nin katları eklenir: −{=5*e}° + 360° = {x}°.", "Esas ölçü {x}°. (Sık hata: işareti atıp {=5*e}° demek.)"],
          ["−{A}° = −{k} · 360° − {=5*e}°.", "Add multiples of 360° to a negative angle: −{=5*e}° + 360° = {x}°.", "The principal measure is {x}°. (Common mistake: dropping the sign and saying {=5*e}°.)"],
          ["−{A}° = −{k} · 360° − {=5*e}°.", "Zu einem negativen Winkel addiert man Vielfache von 360°: −{=5*e}° + 360° = {x}°.", "Das Hauptmaß ist {x}°. (Häufiger Fehler: das Vorzeichen weglassen und {=5*e}° sagen.)"]),
        DER),
      K({ m: { values: [3, 4, 6] }, k: { min: 1, max: 4 }, r: { min: 1, max: 11 }, n: "2 * k * m + r", x: "180 * r / m", d1: "180 * n / m", d2: "360 - 180 * r / m", d3: "90 * r / m", d4: "180 * r / m + 180" },
        [...POS, "r < 2 * m", "gcd(r, m) == 1", "d4 != 360"],
        T("{n}π/{m} radyanlık açının esas ölçüsü kaç derecedir?",
          "What is the principal measure, in degrees, of an angle of {n}π/{m} radians?",
          "Wie groß ist das Hauptmaß eines Winkels von {n}π/{m} Radiant in Grad?"),
        S(["{n}π/{m} = {k} · 2π + {r}π/{m}; tam turlar atılır.", "{r}π/{m} radyan = {r} · 180° / {m} = {x}°.", "Esas ölçü {x}°."],
          ["{n}π/{m} = {k} · 2π + {r}π/{m}; drop the full turns.", "{r}π/{m} radians = {r} · 180° / {m} = {x}°.", "The principal measure is {x}°."],
          ["{n}π/{m} = {k} · 2π + {r}π/{m}; volle Umdrehungen fallen weg.", "{r}π/{m} rad = {r} · 180° / {m} = {x}°.", "Das Hauptmaß ist {x}°."]),
        DER),
      K({ e: { min: 1, max: 71 }, j: { min: 2, max: 5 }, x: "5 * e + 360 * (j - 1)", d1: "5 * e + 360 * j", d2: "5 * e * j", d3: "5 * e + 180 * (j - 1)", d4: "360 * j - 5 * e" },
        [...POS],
        T("Esas ölçüsü {=5*e}° olan pozitif açılar küçükten büyüğe sıralanıyor. Bu sıradaki {j}. açı kaç derecedir?",
          "The positive angles whose principal measure is {=5*e}° are listed from smallest to largest. How many degrees is the angle in position {j}?",
          "Die positiven Winkel mit dem Hauptmaß {=5*e}° werden der Größe nach geordnet. Wie viel Grad misst der {j}. Winkel?"),
        S(["Esas ölçüsü {=5*e}° olan açılar {=5*e}° + k · 360° biçimindedir.", "Pozitif olanlar k = 0, 1, 2, … için; {j}. açı k = {=j-1} için.", "{=5*e}° + {=j-1} · 360° = {x}°."],
          ["Angles with principal measure {=5*e}° have the form {=5*e}° + k · 360°.", "The positive ones come from k = 0, 1, 2, …; position {j} is k = {=j-1}.", "{=5*e}° + {=j-1} · 360° = {x}°."],
          ["Winkel mit dem Hauptmaß {=5*e}° haben die Form {=5*e}° + k · 360°.", "Die positiven entstehen für k = 0, 1, 2, …; Platz {j} ist k = {=j-1}.", "{=5*e}° + {=j-1} · 360° = {x}°."]),
        DER),
      K({ t: { min: 7, max: 115 }, D: "6 * t", x: "360 - (6 * t) % 360", d1: "(6 * t) % 360", d2: "6 * t", d3: "360 - (6 * t) % 360 + 180", d4: "180 - (6 * t) % 180" },
        [...POS, "(6 * t) % 360 != 0", "(6 * t) % 360 != 180", "t != 60"],
        T("Bir saatin yelkovanı saat yönünde dakikada 6° döner. Saat yönündeki dönüş negatif yönlü kabul edildiğine göre yelkovanın {t} dakikada taradığı yönlü açının esas ölçüsü kaç derecedir?",
          "A clock's minute hand turns 6° per minute clockwise. Taking clockwise turning as negative, what is the principal measure of the directed angle the minute hand sweeps in {t} minutes?",
          "Der Minutenzeiger einer Uhr dreht sich pro Minute um 6° im Uhrzeigersinn. Die Drehung im Uhrzeigersinn gilt als negativ. Wie groß ist das Hauptmaß des gerichteten Winkels, den der Zeiger in {t} Minuten überstreicht?"),
        S(["Yönlü açı: −6° · {t} = −{D}°.", "360°'nin katı eklenerek 0° ile 360° arasına getirilir: −{=(6*t)%360}° + 360°.", "Esas ölçü {x}°."],
          ["Directed angle: −6° · {t} = −{D}°.", "Add a multiple of 360° to bring it between 0° and 360°: −{=(6*t)%360}° + 360°.", "The principal measure is {x}°."],
          ["Gerichteter Winkel: −6° · {t} = −{D}°.", "Man addiert ein Vielfaches von 360°, bis er zwischen 0° und 360° liegt: −{=(6*t)%360}° + 360°.", "Das Hauptmaß ist {x}°."]),
        DER),
    ],
  });

  // ---------- 2) Orta: birim çemberde değerler ----------
  add({
    id: "mat-ayt-birim-cember", level: 2,
    ...K({ a: { min: 2, max: 20 }, b: { min: 2, max: 20 }, x: "(a + b) / 2", d1: "(a - b) / 2", d2: "(b - a) / 2", d3: "a + b", d4: "(a + b) / 2 + 1" },
      ["(a + b) % 2 == 0", "a != b", "x > 0"],
      T("{a} · sin 150° + {b} · cos 300° işleminin sonucu kaçtır?",
        "What is {a} · sin 150° + {b} · cos 300°?",
        "Wie groß ist {a} · sin 150° + {b} · cos 300°?"),
      S(["Birim çemberde 150° ikinci bölgededir: sin 150° = sin 30° = 1/2.", "300° dördüncü bölgededir: cos 300° = cos 60° = 1/2.", "{a} · 1/2 + {b} · 1/2 = {x}."],
        ["On the unit circle 150° is in the second quadrant: sin 150° = sin 30° = 1/2.", "300° is in the fourth quadrant: cos 300° = cos 60° = 1/2.", "{a} · 1/2 + {b} · 1/2 = {x}."],
        ["Am Einheitskreis liegt 150° im zweiten Quadranten: sin 150° = sin 30° = 1/2.", "300° liegt im vierten Quadranten: cos 300° = cos 60° = 1/2.", "{a} · 1/2 + {b} · 1/2 = {x}."])),
    // Kurgular: ikinci ve dördüncü bölge, eksen üzerindeki açılar, üçüncü bölge ve ikinci bölge farkı, tanjant ve kotanjant, kare toplam
    scenarios: [
      {},
      K({ a: { min: 2, max: 15 }, b: { min: 2, max: 15 }, c: { min: 2, max: 30 }, x: "c - a - b", d1: "a + b + c", d2: "c - a + b", d3: "a + b - c", d4: "c + a - b" },
        ["a != b"],
        T("{a} · cos 180° + {b} · sin 270° + {c} · tan 225° işleminin sonucu kaçtır?",
          "What is {a} · cos 180° + {b} · sin 270° + {c} · tan 225°?",
          "Wie groß ist {a} · cos 180° + {b} · sin 270° + {c} · tan 225°?"),
        S(["cos 180° = −1 (birim çemberde (−1, 0) noktası).", "sin 270° = −1 ((0, −1) noktası); tan 225° = tan 45° = 1 (üçüncü bölgede tanjant pozitif).", "−{a} − {b} + {c} = {x}."],
          ["cos 180° = −1 (the point (−1, 0) on the unit circle).", "sin 270° = −1 (the point (0, −1)); tan 225° = tan 45° = 1 (tangent is positive in the third quadrant).", "−{a} − {b} + {c} = {x}."],
          ["cos 180° = −1 (Punkt (−1, 0) am Einheitskreis).", "sin 270° = −1 (Punkt (0, −1)); tan 225° = tan 45° = 1 (im dritten Quadranten ist der Tangens positiv).", "−{a} − {b} + {c} = {x}."])),
      K({ a: { min: 2, max: 20 }, b: { min: 2, max: 30 }, x: "(b - a) / 2", d1: "(a + b) / 2", d2: "(a - b) / 2", d3: "0 - (a + b) / 2", d4: "b - a" },
        ["(b - a) % 2 == 0", "b > a"],
        T("Birim çemberde 210°'lik açının bitim kenarı çemberi P noktasında, 120°'lik açınınki Q noktasında kesiyor. P'nin ordinatı y<sub>P</sub>, Q'nun apsisi x<sub>Q</sub> olduğuna göre {a} · y<sub>P</sub> − {b} · x<sub>Q</sub> kaçtır?",
          "On the unit circle, the terminal side of a 210° angle meets the circle at P and that of a 120° angle at Q. With y<sub>P</sub> the y-coordinate of P and x<sub>Q</sub> the x-coordinate of Q, what is {a} · y<sub>P</sub> − {b} · x<sub>Q</sub>?",
          "Am Einheitskreis schneidet der Endschenkel eines 210°-Winkels den Kreis in P, der eines 120°-Winkels in Q. Mit y<sub>P</sub> als y-Koordinate von P und x<sub>Q</sub> als x-Koordinate von Q: Wie groß ist {a} · y<sub>P</sub> − {b} · x<sub>Q</sub>?"),
        S(["y<sub>P</sub> = sin 210°; 210° üçüncü bölgede: sin 210° = −sin 30° = −1/2.", "x<sub>Q</sub> = cos 120°; 120° ikinci bölgede: cos 120° = −cos 60° = −1/2.", "{a} · (−1/2) − {b} · (−1/2) = ({b} − {a}) / 2 = {x}."],
          ["y<sub>P</sub> = sin 210°; 210° is in the third quadrant: sin 210° = −sin 30° = −1/2.", "x<sub>Q</sub> = cos 120°; 120° is in the second quadrant: cos 120° = −cos 60° = −1/2.", "{a} · (−1/2) − {b} · (−1/2) = ({b} − {a}) / 2 = {x}."],
          ["y<sub>P</sub> = sin 210°; 210° liegt im dritten Quadranten: sin 210° = −sin 30° = −1/2.", "x<sub>Q</sub> = cos 120°; 120° liegt im zweiten Quadranten: cos 120° = −cos 60° = −1/2.", "{a} · (−1/2) − {b} · (−1/2) = ({b} − {a}) / 2 = {x}."])),
      K({ a: { min: 2, max: 20 }, b: { min: 2, max: 20 }, x: "0 - a - b", d1: "a + b", d2: "a - b", d3: "b - a", d4: "0 - a - b - 1" },
        ["a != b"],
        T("{a} · tan 135° + {b} · cot 315° işleminin sonucu kaçtır?",
          "What is {a} · tan 135° + {b} · cot 315°?",
          "Wie groß ist {a} · tan 135° + {b} · cot 315°?"),
        S(["135° ikinci bölgede: tan 135° = −tan 45° = −1.", "315° dördüncü bölgede: cot 315° = −cot 45° = −1.", "−{a} − {b} = {x}."],
          ["135° is in the second quadrant: tan 135° = −tan 45° = −1.", "315° is in the fourth quadrant: cot 315° = −cot 45° = −1.", "−{a} − {b} = {x}."],
          ["135° liegt im zweiten Quadranten: tan 135° = −tan 45° = −1.", "315° liegt im vierten Quadranten: cot 315° = −cot 45° = −1.", "−{a} − {b} = {x}."])),
      K({ a: { min: 2, max: 25 }, x: "3 * a", d1: "a", d2: "2 * a", d3: "4 * a", d4: "0 - 3 * a" },
        [],
        T("{=4*a} · sin² 240° işleminin sonucu kaçtır?",
          "What is {=4*a} · sin² 240°?",
          "Wie groß ist {=4*a} · sin² 240°?"),
        S(["240° üçüncü bölgede: sin 240° = −sin 60° = −√3/2.", "sin² 240° = 3/4 (kare alınca işaret gider).", "{=4*a} · 3/4 = {x}."],
          ["240° is in the third quadrant: sin 240° = −sin 60° = −√3/2.", "sin² 240° = 3/4 (squaring removes the sign).", "{=4*a} · 3/4 = {x}."],
          ["240° liegt im dritten Quadranten: sin 240° = −sin 60° = −√3/2.", "sin² 240° = 3/4 (beim Quadrieren fällt das Vorzeichen weg).", "{=4*a} · 3/4 = {x}."])),
    ],
  });

  // ---------- 3) Orta: bir oran verilince öbür oranlar ----------
  const UC = "pick(u, 3, 5, 8, 7, 20)", UK = "pick(u, 4, 12, 15, 24, 21)", UH = "pick(u, 5, 13, 17, 25, 29)";
  const p = `pick(s, ${UC}, ${UK})`, q = `pick(s, ${UK}, ${UC})`;
  const KS = { kesir: true };
  add({
    id: "mat-ayt-trig-oran", level: 2,
    ...K({ u: { min: 1, max: 5 }, s: { min: 1, max: 2 }, P: p, Q: q, H: UH, x: "(P + Q) / H", d1: "(P - Q) / H", d2: "P / H", d3: "(P + Q) / Q", d4: "(Q - P) / H" },
      ["x > 0"],
      T("x dar açı ve tan x = {P}/{Q} olduğuna göre sin x + cos x kaçtır?",
        "x is an acute angle and tan x = {P}/{Q}. What is sin x + cos x?",
        "x ist ein spitzer Winkel und tan x = {P}/{Q}. Wie groß ist sin x + cos x?"),
      S(["Karşı dik kenar {P}, komşu dik kenar {Q} olan dik üçgende hipotenüs √({P}² + {Q}²) = {H}.", "sin x = {P}/{H}, cos x = {Q}/{H}.", "sin x + cos x = {=P+Q}/{H}."],
        ["In a right triangle with opposite side {P} and adjacent side {Q}, the hypotenuse is √({P}² + {Q}²) = {H}.", "sin x = {P}/{H}, cos x = {Q}/{H}.", "sin x + cos x = {=P+Q}/{H}."],
        ["Im rechtwinkligen Dreieck mit Gegenkathete {P} und Ankathete {Q} ist die Hypotenuse √({P}² + {Q}²) = {H}.", "sin x = {P}/{H}, cos x = {Q}/{H}.", "sin x + cos x = {=P+Q}/{H}."]),
      KS),
    // Kurgular: dar açıda toplam, ikinci bölgede tanjant, kotanjanttan çarpım, üçüncü bölgede fark, tanjanttan oran ifadesi
    scenarios: [
      {},
      K({ u: { min: 1, max: 5 }, s: { min: 1, max: 2 }, P: p, Q: q, H: UH, x: "0 - P / Q", d1: "P / Q", d2: "0 - Q / P", d3: "0 - P / H", d4: "Q / P" },
        [],
        T("90° &lt; x &lt; 180° ve sin x = {P}/{H} olduğuna göre tan x kaçtır?",
          "90° &lt; x &lt; 180° and sin x = {P}/{H}. What is tan x?",
          "90° &lt; x &lt; 180° und sin x = {P}/{H}. Wie groß ist tan x?"),
        S(["Dik üçgende karşı {P}, hipotenüs {H} ise komşu kenar √({H}² − {P}²) = {Q}.", "x ikinci bölgede: cos x negatiftir, cos x = −{Q}/{H}.", "tan x = sin x / cos x = −{P}/{Q}."],
          ["With opposite side {P} and hypotenuse {H}, the adjacent side is √({H}² − {P}²) = {Q}.", "x is in the second quadrant, so cos x is negative: cos x = −{Q}/{H}.", "tan x = sin x / cos x = −{P}/{Q}."],
          ["Mit Gegenkathete {P} und Hypotenuse {H} ist die Ankathete √({H}² − {P}²) = {Q}.", "x liegt im zweiten Quadranten, also ist cos x negativ: cos x = −{Q}/{H}.", "tan x = sin x / cos x = −{P}/{Q}."]),
        KS),
      K({ u: { min: 1, max: 5 }, s: { min: 1, max: 2 }, P: p, Q: q, H: UH, x: "P * Q / (H * H)", d1: "P * Q / H", d2: "P / Q", d3: "(P + Q) / (H * H)", d4: "Q * Q / (H * H)" },
        ["x > 0"],
        T("x dar açı ve cot x = {Q}/{P} olduğuna göre sin x · cos x kaçtır?",
          "x is an acute angle and cot x = {Q}/{P}. What is sin x · cos x?",
          "x ist ein spitzer Winkel und cot x = {Q}/{P}. Wie groß ist sin x · cos x?"),
        S(["cot x = komşu / karşı: komşu {Q}, karşı {P}, hipotenüs {H}.", "sin x = {P}/{H}, cos x = {Q}/{H}.", "sin x · cos x = {=P*Q}/{=H*H}."],
          ["cot x = adjacent / opposite: adjacent {Q}, opposite {P}, hypotenuse {H}.", "sin x = {P}/{H}, cos x = {Q}/{H}.", "sin x · cos x = {=P*Q}/{=H*H}."],
          ["cot x = Ankathete / Gegenkathete: Ankathete {Q}, Gegenkathete {P}, Hypotenuse {H}.", "sin x = {P}/{H}, cos x = {Q}/{H}.", "sin x · cos x = {=P*Q}/{=H*H}."]),
        KS),
      K({ u: { min: 1, max: 5 }, s: { min: 1, max: 2 }, P: p, Q: q, H: UH, x: "(Q - P) / H", d1: "(P + Q) / H", d2: "(P - Q) / H", d3: "0 - (P + Q) / H", d4: "(Q - P) / Q" },
        ["P != Q"],
        T("180° &lt; x &lt; 270° ve cos x = −{Q}/{H} olduğuna göre sin x − cos x kaçtır?",
          "180° &lt; x &lt; 270° and cos x = −{Q}/{H}. What is sin x − cos x?",
          "180° &lt; x &lt; 270° und cos x = −{Q}/{H}. Wie groß ist sin x − cos x?"),
        S(["Dik üçgende komşu {Q}, hipotenüs {H} ise karşı kenar {P}.", "x üçüncü bölgede: sinüs de negatiftir, sin x = −{P}/{H}.", "sin x − cos x = −{P}/{H} + {Q}/{H} = ({Q} − {P})/{H}."],
          ["With adjacent side {Q} and hypotenuse {H}, the opposite side is {P}.", "x is in the third quadrant, so the sine is negative too: sin x = −{P}/{H}.", "sin x − cos x = −{P}/{H} + {Q}/{H} = ({Q} − {P})/{H}."],
          ["Mit Ankathete {Q} und Hypotenuse {H} ist die Gegenkathete {P}.", "x liegt im dritten Quadranten, also ist auch der Sinus negativ: sin x = −{P}/{H}.", "sin x − cos x = −{P}/{H} + {Q}/{H} = ({Q} − {P})/{H}."]),
        KS),
      K({ u: { min: 1, max: 5 }, s: { min: 1, max: 2 }, P: p, Q: q, x: "(P + Q) / (P - Q)", d1: "(P - Q) / (P + Q)", d2: "P / Q", d3: "(P + Q) / Q", d4: "0 - (P + Q) / (P - Q)" },
        ["P != Q"],
        T("tan x = {P}/{Q} olduğuna göre (sin x + cos x) / (sin x − cos x) kaçtır?",
          "tan x = {P}/{Q}. What is (sin x + cos x) / (sin x − cos x)?",
          "tan x = {P}/{Q}. Wie groß ist (sin x + cos x) / (sin x − cos x)?"),
        S(["Pay ve paydayı cos x'e bölelim: (tan x + 1) / (tan x − 1).", "({P}/{Q} + 1) / ({P}/{Q} − 1) = ({P} + {Q}) / ({P} − {Q}).", "Sonuç {=P+Q}/{=P-Q}."],
          ["Divide top and bottom by cos x: (tan x + 1) / (tan x − 1).", "({P}/{Q} + 1) / ({P}/{Q} − 1) = ({P} + {Q}) / ({P} − {Q}).", "The result is {=P+Q}/{=P-Q}."],
          ["Zähler und Nenner durch cos x teilen: (tan x + 1) / (tan x − 1).", "({P}/{Q} + 1) / ({P}/{Q} − 1) = ({P} + {Q}) / ({P} − {Q}).", "Das Ergebnis ist {=P+Q}/{=P-Q}."]),
        KS),
    ],
  });
})();
