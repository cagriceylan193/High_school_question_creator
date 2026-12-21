// MATEMATİK · Analitik inceleme (koordinat düzlemi, uzaklık, orta nokta, eğim) — Maarif 10. sınıf ve TYT (#218).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-analitik.js bağımsız olarak (noktaları ve doğruları tam sayı ızgarasında arayarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-analitik", grade: 10, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  // Pisagor üçlüleri: (3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 6, 10)
  const UCLU = { t: { values: [1, 2, 3, 4] }, dx: "pick(t, 3, 6, 5, 8)", dy: "pick(t, 4, 8, 12, 6)", h: "pick(t, 5, 10, 13, 10)" };

  // ---------- 1) Kolay: iki nokta arası uzaklık ----------
  add({
    id: "mat-tyt-iki-nokta-uzaklik", level: 1,
    vars: { ...UCLU, a: { min: -6, max: 6 }, b: { min: -6, max: 6 }, c: "a + dx", d: "b + dy", x: "h", d1: "dx + dy", d2: "h * h", d3: "abs(c + d - a - b) + 1", d4: "h + 1" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: { tr: "birim", en: "units", de: "Einheiten" }, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Koordinat düzleminde A({a}, {b}) ve B({c}, {d}) noktaları arasındaki uzaklık kaç birimdir?",
      "In the coordinate plane, how many units apart are A({a}, {b}) and B({c}, {d})?",
      "Wie weit sind A({a}, {b}) und B({c}, {d}) im Koordinatensystem voneinander entfernt (in Einheiten)?"),
    steps: {
      tr: ["|AB| = √((x₂ − x₁)² + (y₂ − y₁)²).", "x farkı {dx}, y farkı {dy}: √({dx}² + {dy}²) = √{=dx*dx+dy*dy}.", "|AB| = {x} birim. (Sık hata: farkları doğrudan toplamak.)"],
      en: ["|AB| = √((x₂ − x₁)² + (y₂ − y₁)²).", "x difference {dx}, y difference {dy}: √({dx}² + {dy}²) = √{=dx*dx+dy*dy}.", "|AB| = {x} units. (Common mistake: just adding the differences.)"],
      de: ["|AB| = √((x₂ − x₁)² + (y₂ − y₁)²).", "x-Differenz {dx}, y-Differenz {dy}: √({dx}² + {dy}²) = √{=dx*dx+dy*dy}.", "|AB| = {x} Einheiten. (Häufiger Fehler: die Differenzen einfach addieren.)"],
    },
    // Kurgular: iki nokta, başlangıç noktasına uzaklık, harita ızgarası, bilinmeyen koordinat, eksen üzerindeki uzaklık
    scenarios: [
      {},
      { vars: { ...UCLU, s: { values: [-1, 1] }, x: "h", d1: "dx + dy", d2: "h * h", d3: "abs(dx - dy)", d4: "h + 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "birim", en: "units", de: "Einheiten" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P({=s*dx}, {dy}) noktasının başlangıç noktasına (O(0, 0)) uzaklığı kaç birimdir?",
          "How many units is the point P({=s*dx}, {dy}) from the origin O(0, 0)?",
          "Wie weit ist der Punkt P({=s*dx}, {dy}) vom Ursprung O(0, 0) entfernt (in Einheiten)?"),
        steps: {
          tr: ["|OP| = √(x² + y²).", "√(({=s*dx})² + {dy}²) = √{=dx*dx+dy*dy}.", "|OP| = {x} birim. (Eksi işaretli koordinatın karesi pozitiftir.)"],
          en: ["|OP| = √(x² + y²).", "√(({=s*dx})² + {dy}²) = √{=dx*dx+dy*dy}.", "|OP| = {x} units. (A negative coordinate squared is positive.)"],
          de: ["|OP| = √(x² + y²).", "√(({=s*dx})² + {dy}²) = √{=dx*dx+dy*dy}.", "|OP| = {x} Einheiten. (Das Quadrat einer negativen Koordinate ist positiv.)"],
        } },
      { vars: { ...UCLU, k: { values: [1, 2, 3] }, a: { min: 0, max: 4 }, b: { min: 0, max: 4 }, c: "a + k * dx", d: "b + k * dy", x: "k * h", d1: "k * (dx + dy)", d2: "k * h + k", d3: "abs(k * dx - k * dy)", d4: "k * k * h" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "km", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir şehir haritası birimleri km olan bir koordinat düzlemine yerleştiriliyor. Okul ({a}, {b}), kütüphane ({c}, {d}) noktasındadır. Okul ile kütüphane arasındaki kuş uçuşu uzaklık kaç km'dir?",
          "A town map is placed on a coordinate grid measured in km. The school is at ({a}, {b}) and the library at ({c}, {d}). What is the straight-line distance between them, in km?",
          "Ein Stadtplan liegt in einem Koordinatensystem mit km als Einheit. Die Schule liegt bei ({a}, {b}), die Bücherei bei ({c}, {d}). Wie groß ist die Luftlinie zwischen beiden in km?"),
        steps: {
          tr: ["Doğu-batı farkı {=k*dx} km, kuzey-güney farkı {=k*dy} km.", "Uzaklık = √({=k*dx}² + {=k*dy}²).", "= {x} km. (Sık hata: yol gibi iki farkı toplamak.)"],
          en: ["East-west difference {=k*dx} km, north-south difference {=k*dy} km.", "Distance = √({=k*dx}² + {=k*dy}²).", "= {x} km. (Common mistake: adding the two differences as if walking along streets.)"],
          de: ["Ost-West-Differenz {=k*dx} km, Nord-Süd-Differenz {=k*dy} km.", "Abstand = √({=k*dx}² + {=k*dy}²).", "= {x} km. (Häufiger Fehler: wie auf Straßen beide Differenzen addieren.)"],
        } },
      { vars: { ...UCLU, a: { min: 1, max: 6 }, b: { min: -3, max: 4 }, d: "b + dy", x: "a + dx", d1: "dx + dy", d2: "a + h", d3: "a + dy", d4: "dx" },
        where: ["dx != dy", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "A({a}, {b}) ve B(m, {d}) noktaları arasındaki uzaklık {h} birimdir. m > {a} olduğuna göre m kaçtır?",
          "The distance between A({a}, {b}) and B(m, {d}) is {h} units. Given m > {a}, what is m?",
          "Der Abstand von A({a}, {b}) und B(m, {d}) beträgt {h} Einheiten. Es gilt m > {a}. Wie groß ist m?"),
        steps: {
          tr: ["(m − {a})² + ({d} − ({b}))² = {h}².", "(m − {a})² = {=h*h} − {=dy*dy} = {=dx*dx} ⇒ m − {a} = ±{dx}.", "m > {a} olduğundan m = {a} + {dx} = {x}."],
          en: ["(m − {a})² + ({d} − ({b}))² = {h}².", "(m − {a})² = {=h*h} − {=dy*dy} = {=dx*dx} ⇒ m − {a} = ±{dx}.", "Since m > {a}, m = {a} + {dx} = {x}."],
          de: ["(m − {a})² + ({d} − ({b}))² = {h}².", "(m − {a})² = {=h*h} − {=dy*dy} = {=dx*dx} ⇒ m − {a} = ±{dx}.", "Wegen m > {a}: m = {a} + {dx} = {x}."],
        } },
      { vars: { a: { min: -9, max: -1 }, c: { min: 1, max: 12 }, b: { min: -5, max: 5 }, x: "c - a", d1: "c + a", d2: "abs(a)", d3: "c", d4: "c - a + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "birim", en: "units", de: "Einheiten" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aynı yatay doğru üzerindeki K({a}, {b}) ve L({c}, {b}) noktaları arasındaki uzaklık kaç birimdir?",
          "K({a}, {b}) and L({c}, {b}) lie on the same horizontal line. How many units apart are they?",
          "K({a}, {b}) und L({c}, {b}) liegen auf derselben waagerechten Geraden. Wie weit sind sie voneinander entfernt?"),
        steps: {
          tr: ["y koordinatları aynı olduğundan uzaklık yalnız x farkıdır.", "|{c} − ({a})| = {c} + {=0-a}.", "= {x} birim. (Sık hata: eksi işaretli koordinatı çıkarırken işareti kaçırmak.)"],
          en: ["The y coordinates are equal, so the distance is just the x difference.", "|{c} − ({a})| = {c} + {=0-a}.", "= {x} units. (Common mistake: losing the sign of the negative coordinate.)"],
          de: ["Die y-Koordinaten sind gleich, also zählt nur die x-Differenz.", "|{c} − ({a})| = {c} + {=0-a}.", "= {x} Einheiten. (Häufiger Fehler: das Vorzeichen der negativen Koordinate verlieren.)"],
        } },
    ],
  });

  // ---------- 2) Kolay: orta nokta ve bölen nokta ----------
  add({
    id: "mat-tyt-orta-nokta", level: 1,
    vars: { a: { min: -8, max: 8 }, b: { min: -8, max: 8 }, c: { min: -8, max: 8 }, d: { min: -8, max: 8 }, mx: "(a + c) / 2", my: "(b + d) / 2", x: "mx + my", d1: "a + b + c + d", d2: "mx", d3: "my", d4: "mx + my + 1" },
    where: ["(a + c) % 2 == 0", "(b + d) % 2 == 0", "a != c", ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "A({a}, {b}) ve B({c}, {d}) noktalarını birleştiren doğru parçasının orta noktası M(x, y) ise x + y kaçtır?",
      "M(x, y) is the midpoint of the segment joining A({a}, {b}) and B({c}, {d}). What is x + y?",
      "M(x, y) ist der Mittelpunkt der Strecke von A({a}, {b}) nach B({c}, {d}). Wie groß ist x + y?"),
    steps: {
      tr: ["Orta nokta: x = (x₁ + x₂)/2, y = (y₁ + y₂)/2.", "x = ({a} + {c})/2 = {mx}; y = ({b} + {d})/2 = {my}.", "x + y = {x}. (Sık hata: 2'ye bölmeyi unutmak.)"],
      en: ["Midpoint: x = (x₁ + x₂)/2, y = (y₁ + y₂)/2.", "x = ({a} + {c})/2 = {mx}; y = ({b} + {d})/2 = {my}.", "x + y = {x}. (Common mistake: forgetting to divide by 2.)"],
      de: ["Mittelpunkt: x = (x₁ + x₂)/2, y = (y₁ + y₂)/2.", "x = ({a} + {c})/2 = {mx}; y = ({b} + {d})/2 = {my}.", "x + y = {x}. (Häufiger Fehler: nicht durch 2 teilen.)"],
    },
    // Kurgular: orta nokta, uç nokta bulma, belli oranda bölen nokta, paralelkenarın dördüncü köşesi, iki ev arasında buluşma noktası
    scenarios: [
      {},
      { vars: { a: { min: -6, max: 6 }, b: { min: -6, max: 6 }, mx: { min: -6, max: 6 }, my: { min: -6, max: 6 }, c: "2 * mx - a", d: "2 * my - b", x: "c + d", d1: "mx + my", d2: "(a + mx) / 2 + (b + my) / 2", d3: "a + b", d4: "c + d + 2" },
        where: ["mx != a", "c + d != 0", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "[AB] doğru parçasının orta noktası M({mx}, {my}), A noktası A({a}, {b}) olarak veriliyor. B noktasının koordinatları toplamı kaçtır?",
          "The midpoint of segment [AB] is M({mx}, {my}) and A is A({a}, {b}). What is the sum of the coordinates of B?",
          "Der Mittelpunkt der Strecke [AB] ist M({mx}, {my}), A ist A({a}, {b}). Wie groß ist die Summe der Koordinaten von B?"),
        steps: {
          tr: ["M orta nokta olduğundan B = 2M − A.", "B = (2 · {mx} − ({a}), 2 · {my} − ({b})) = ({c}, {d}).", "{c} + ({d}) = {x}. (Sık hata: A ile M'nin orta noktasını almak.)"],
          en: ["Since M is the midpoint, B = 2M − A.", "B = (2 · {mx} − ({a}), 2 · {my} − ({b})) = ({c}, {d}).", "{c} + ({d}) = {x}. (Common mistake: taking the midpoint of A and M.)"],
          de: ["Da M der Mittelpunkt ist, gilt B = 2M − A.", "B = (2 · {mx} − ({a}), 2 · {my} − ({b})) = ({c}, {d}).", "{c} + ({d}) = {x}. (Häufiger Fehler: den Mittelpunkt von A und M nehmen.)"],
        } },
      { vars: { m: { values: [1, 2, 3] }, n: { values: [1, 2, 3] }, u: { min: 1, max: 4 }, a: { min: -5, max: 5 }, b: { min: -5, max: 5 }, c: "a + (m + n) * u", d: "b + (m + n) * 2", x: "a + m * u", d1: "a + n * u", d2: "(a + c) / 2", d3: "c", d4: "a + m * u + 1" },
        where: ["m != n", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "A({a}, {b}) ve B({c}, {d}) noktaları veriliyor. [AB] üzerindeki P noktası için |AP| : |PB| = {m} : {n} olduğuna göre P noktasının apsisi (x koordinatı) kaçtır?",
          "Given A({a}, {b}) and B({c}, {d}), a point P on [AB] satisfies |AP| : |PB| = {m} : {n}. What is the x coordinate of P?",
          "Gegeben sind A({a}, {b}) und B({c}, {d}). Für einen Punkt P auf [AB] gilt |AP| : |PB| = {m} : {n}. Wie groß ist die x-Koordinate von P?"),
        steps: {
          tr: ["P, A'dan B'ye giden yolun {m}/{=m+n} kadarındadır.", "x farkı: {c} − ({a}) = {=c-a}; bunun {m}/{=m+n} kadarı {=m*u}.", "P'nin apsisi: {a} + {=m*u} = {x}. (Sık hata: oranı B'den ölçmek.)"],
          en: ["P is {m}/{=m+n} of the way from A to B.", "x difference: {c} − ({a}) = {=c-a}; {m}/{=m+n} of it is {=m*u}.", "x of P: {a} + {=m*u} = {x}. (Common mistake: measuring the ratio from B.)"],
          de: ["P liegt bei {m}/{=m+n} des Weges von A nach B.", "x-Differenz: {c} − ({a}) = {=c-a}; davon {m}/{=m+n} sind {=m*u}.", "x-Koordinate von P: {a} + {=m*u} = {x}. (Häufiger Fehler: das Verhältnis von B aus messen.)"],
        } },
      { vars: { a: { min: -5, max: 5 }, b: { min: -5, max: 5 }, p: { min: 2, max: 7 }, q: { min: 1, max: 6 }, r: { min: 1, max: 5 }, s: { min: 1, max: 6 }, x: "(a + p + r) + (b + q + s) - (a + p) - (b + q) + a + b", d1: "a + b + p + q", d2: "(a + p + r) + (b + q + s)", d3: "r + s", d4: "a + b + r + s + 1" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "ABCD bir paralelkenardır. A({a}, {b}), B({=a+p}, {=b+q}) ve C({=a+p+r}, {=b+q+s}) olduğuna göre D köşesinin koordinatları toplamı kaçtır?",
          "ABCD is a parallelogram with A({a}, {b}), B({=a+p}, {=b+q}) and C({=a+p+r}, {=b+q+s}). What is the sum of the coordinates of D?",
          "ABCD ist ein Parallelogramm mit A({a}, {b}), B({=a+p}, {=b+q}) und C({=a+p+r}, {=b+q+s}). Wie groß ist die Summe der Koordinaten von D?"),
        steps: {
          tr: ["Paralelkenarın köşegenleri birbirini ortalar: A + C = B + D.", "D = A + C − B = ({=a+r}, {=b+s}).", "{=a+r} + ({=b+s}) = {x}."],
          en: ["The diagonals of a parallelogram bisect each other: A + C = B + D.", "D = A + C − B = ({=a+r}, {=b+s}).", "{=a+r} + ({=b+s}) = {x}."],
          de: ["Die Diagonalen eines Parallelogramms halbieren sich: A + C = B + D.", "D = A + C − B = ({=a+r}, {=b+s}).", "{=a+r} + ({=b+s}) = {x}."],
        } },
      { vars: { a: { min: 0, max: 10 }, b: { min: 0, max: 10 }, c: { min: 0, max: 10 }, d: { min: 0, max: 10 }, x: "(a + c) / 2", d1: "c - a", d2: "a + c", d3: "(b + d) / 2", d4: "(a + c) / 2 + 1" },
        where: ["(a + c) % 2 == 0", "a != c", "b != d", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir köyün haritasında Elif'in evi ({a}, {b}), Mert'in evi ({c}, {d}) noktasındadır. İki arkadaş evlerini birleştiren doğru parçasının tam ortasında buluşacaktır. Buluşma noktasının apsisi (x koordinatı) kaçtır?",
          "On a village map, Elif's house is at ({a}, {b}) and Mert's at ({c}, {d}). They will meet exactly halfway along the segment joining the houses. What is the x coordinate of the meeting point?",
          "Auf einer Dorfkarte liegt Elifs Haus bei ({a}, {b}), Merts Haus bei ({c}, {d}). Sie treffen sich genau in der Mitte der Verbindungsstrecke. Wie groß ist die x-Koordinate des Treffpunkts?"),
        steps: {
          tr: ["Buluşma noktası iki evin orta noktasıdır.", "Apsis: ({a} + {c}) / 2.", "= {x}."],
          en: ["The meeting point is the midpoint of the two houses.", "x coordinate: ({a} + {c}) / 2.", "= {x}."],
          de: ["Der Treffpunkt ist der Mittelpunkt der beiden Häuser.", "x-Koordinate: ({a} + {c}) / 2.", "= {x}."],
        } },
    ],
  });

  // ---------- 3) Orta: doğrunun eğimi ----------
  add({
    id: "mat-tyt-dogru-egim", level: 2, kesir: true,
    vars: { a: { min: -5, max: 5 }, b: { min: -5, max: 5 }, dx: { min: 1, max: 6 }, dy: { min: -9, max: 9 }, c: "a + dx", d: "b + dy", x: "dy / dx", d1: "dx / dy", d2: "0 - dy / dx", d3: "(d + b) / (c + a)", d4: "dy / dx + 1" },
    where: ["dy != 0", "abs(dy) != dx", "c + a != 0", ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "A({a}, {b}) ve B({c}, {d}) noktalarından geçen doğrunun eğimi kaçtır?",
      "What is the slope of the line through A({a}, {b}) and B({c}, {d})?",
      "Welche Steigung hat die Gerade durch A({a}, {b}) und B({c}, {d})?"),
    steps: {
      tr: ["Eğim = (y₂ − y₁) / (x₂ − x₁).", "({d} − ({b})) / ({c} − ({a})) = {dy}/{dx}.", "Eğim: {=x:k}. (Sık hata: oranı ters alıp x farkını y farkına bölmek.)"],
      en: ["Slope = (y₂ − y₁) / (x₂ − x₁).", "({d} − ({b})) / ({c} − ({a})) = {dy}/{dx}.", "Slope: {=x:k}. (Common mistake: dividing the x difference by the y difference.)"],
      de: ["Steigung = (y₂ − y₁) / (x₂ − x₁).", "({d} − ({b})) / ({c} − ({a})) = {dy}/{dx}.", "Steigung: {=x:k}. (Häufiger Fehler: x-Differenz durch y-Differenz teilen.)"],
    },
    // Kurgular: iki noktadan eğim, denklemden eğim, paralel doğru, iki doğrunun kesişimi, doğru üzerindeki nokta
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 6 }, b: { min: 2, max: 7 }, c: { min: 1, max: 12 }, x: "a / b", d1: "0 - a / b", d2: "b / a", d3: "c / b", d4: "0 - b / a" },
        where: ["a != b", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{if:a == 1||{a}}x − {b}y + {c} = 0 doğrusunun eğimi kaçtır?",
          "What is the slope of the line {if:a == 1||{a}}x − {b}y + {c} = 0?",
          "Welche Steigung hat die Gerade {if:a == 1||{a}}x − {b}y + {c} = 0?"),
        steps: {
          tr: ["Denklem y yalnız bırakılarak yazılır: {b}y = {a}x + {c}.", "y = ({a}/{b})x + {c}/{b}.", "x'in katsayısı eğimdir: {=x:k}. (Sık hata: işareti ters almak.)"],
          en: ["Solve for y: {b}y = {a}x + {c}.", "y = ({a}/{b})x + {c}/{b}.", "The coefficient of x is the slope: {=x:k}. (Common mistake: getting the sign wrong.)"],
          de: ["Nach y auflösen: {b}y = {a}x + {c}.", "y = ({a}/{b})x + {c}/{b}.", "Der Koeffizient von x ist die Steigung: {=x:k}. (Häufiger Fehler: falsches Vorzeichen.)"],
        } },
      { vars: { m: { min: 2, max: 6 }, n: { min: -8, max: 8 }, p: { min: -4, max: 4 }, q: { min: -6, max: 6 }, x: "q - m * p", d1: "q + m * p", d2: "n", d3: "q - p", d4: "m" },
        where: ["x != n", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "y = {poly:m,n} doğrusuna paralel olan ve P({p}, {q}) noktasından geçen doğrunun y eksenini kestiği noktanın ordinatı (y koordinatı) kaçtır?",
          "A line is parallel to y = {poly:m,n} and passes through P({p}, {q}). What is the y coordinate of the point where it crosses the y axis?",
          "Eine Gerade ist parallel zu y = {poly:m,n} und geht durch P({p}, {q}). Bei welchem y-Wert schneidet sie die y-Achse?"),
        steps: {
          tr: ["Paralel doğruların eğimleri eşittir: yeni doğru y = {m}x + k.", "P noktası doğru üzerinde: {q} = {m} · ({p}) + k.", "k = {q} − ({=m*p}) = {x}. (Sık hata: eski doğrunun kesişim değerini, {n}, almak.)"],
          en: ["Parallel lines have equal slopes: the new line is y = {m}x + k.", "P lies on it: {q} = {m} · ({p}) + k.", "k = {q} − ({=m*p}) = {x}. (Common mistake: taking the old intercept, {n}.)"],
          de: ["Parallele Geraden haben gleiche Steigung: neue Gerade y = {m}x + k.", "P liegt darauf: {q} = {m} · ({p}) + k.", "k = {q} − ({=m*p}) = {x}. (Häufiger Fehler: den alten Achsenabschnitt {n} nehmen.)"],
        } },
      { vars: { a: { min: 2, max: 6 }, c: { min: -3, max: 1 }, x: { min: -4, max: 6 }, b: { min: -8, max: 8 }, d: "(a - c) * x + b", d1: "(d - b) / (a + c)", d2: "x + 1", d3: "d - b", d4: "0 - x" },
        where: ["a != c", "x != 0", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "y = {poly:a,b} ve y = {poly:c,d} doğrularının kesim noktasının apsisi (x koordinatı) kaçtır?",
          "What is the x coordinate of the intersection of y = {poly:a,b} and y = {poly:c,d}?",
          "Welche x-Koordinate hat der Schnittpunkt von y = {poly:a,b} und y = {poly:c,d}?"),
        steps: {
          tr: ["Kesim noktasında iki doğrunun y değerleri eşittir: {poly:a,b} = {poly:c,d}.", "({a} − ({c}))x = {d} − ({b}) ⇒ {=a-c}x = {=d-b}.", "x = {x}."],
          en: ["At the intersection the y values are equal: {poly:a,b} = {poly:c,d}.", "({a} − ({c}))x = {d} − ({b}) ⇒ {=a-c}x = {=d-b}.", "x = {x}."],
          de: ["Im Schnittpunkt sind die y-Werte gleich: {poly:a,b} = {poly:c,d}.", "({a} − ({c}))x = {d} − ({b}) ⇒ {=a-c}x = {=d-b}.", "x = {x}."],
        } },
      { vars: { m: { min: -5, max: 6 }, n: { min: -9, max: 9 }, p: { min: -4, max: 5 }, x: "m * p + n", d1: "m + p + n", d2: "m * p - n", d3: "(p - n) / m", d4: "m * p + n + 1" },
        where: ["m != 0", "p != 0", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "A({p}, k) noktası y = {poly:m,n} doğrusu üzerinde olduğuna göre k kaçtır?",
          "The point A({p}, k) lies on the line y = {poly:m,n}. What is k?",
          "Der Punkt A({p}, k) liegt auf der Geraden y = {poly:m,n}. Wie groß ist k?"),
        steps: {
          tr: ["Doğru üzerindeki nokta, doğru denklemini sağlar.", "k = {m} · ({p}) + ({n}).", "k = {x}."],
          en: ["A point on a line satisfies the line's equation.", "k = {m} · ({p}) + ({n}).", "k = {x}."],
          de: ["Ein Punkt auf einer Geraden erfüllt ihre Gleichung.", "k = {m} · ({p}) + ({n}).", "k = {x}."],
        } },
    ],
  });
})();
