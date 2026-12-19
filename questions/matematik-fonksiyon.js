// MATEMATİK · TYT temel matematik — Fonksiyonlar; Mutlak değer ve eşitsizlikler (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-fonksiyon.js bağımsız olarak (tam sayıları tek tek deneyerek, adım adım yürüyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 9, celdiriciIsaret: true, ...t });
  const addF = add("mat-fonksiyon"), addM = add("mat-mutlak");
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: fonksiyonda değer bulma ----------
  addF({
    id: "mat-tyt-fonksiyon-deger", level: 1,
    vars: { a: { min: 2, max: 9 }, b: { min: 1, max: 15 }, k: { min: 2, max: 9 },
      x: "a * k + b", d1: "a + b + k", d2: "a * k - b", d3: "a * (k + b)", d4: "k + b" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "f(x) = {poly:a,b} fonksiyonu için f({k}) değeri kaçtır?",
      "For the function f(x) = {poly:a,b}, what is f({k})?",
      "Für die Funktion f(x) = {poly:a,b}: Wie groß ist f({k})?"),
    steps: {
      tr: ["x yerine {k} yazılır.", "f({k}) = {a} · {k} + {b}.", "f({k}) = {=a*k} + {b} = {x}."],
      en: ["Substitute {k} for x.", "f({k}) = {a} · {k} + {b}.", "f({k}) = {=a*k} + {b} = {x}."],
      de: ["Für x wird {k} eingesetzt.", "f({k}) = {a} · {k} + {b}.", "f({k}) = {=a*k} + {b} = {x}."],
    },
    // Kurgular: değer bulma, katsayı bulma, bileşke, f(2x − 1) verilince, taksi ücretinden yol
    scenarios: [
      {},
      { vars: { x: { min: 2, max: 9 }, b: { min: 1, max: 12 }, m: { min: 2, max: 8 }, n: "x * m + b", d1: "n / m", d2: "(n + b) / m", d3: "n - b", d4: "x + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f(x) = ax + {b} fonksiyonu için f({m}) = {n} olduğuna göre a kaçtır?",
          "For the function f(x) = ax + {b}, f({m}) = {n}. What is a?",
          "Für die Funktion f(x) = ax + {b} gilt f({m}) = {n}. Wie groß ist a?"),
        steps: {
          tr: ["x yerine {m} yazılır: a · {m} + {b} = {n}.", "a · {m} = {n} − {b} = {=n-b}.", "a = {=n-b} / {m} = {x}."],
          en: ["Substitute {m} for x: a · {m} + {b} = {n}.", "a · {m} = {n} − {b} = {=n-b}.", "a = {=n-b} / {m} = {x}."],
          de: ["Für x wird {m} eingesetzt: a · {m} + {b} = {n}.", "a · {m} = {n} − {b} = {=n-b}.", "a = {=n-b} / {m} = {x}."],
        } },
      { vars: { a: { min: 2, max: 5 }, b: { min: 1, max: 9 }, c: { min: 2, max: 5 }, d: { min: 1, max: 9 }, k: { min: 1, max: 5 },
          x: "a * (c * k + d) + b", d1: "c * (a * k + b) + d", d2: "(a * k + b) + (c * k + d)", d3: "a * c * k + b", d4: "(a * k + b) * (c * k + d)" },
        where: ["a != c", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f(x) = {poly:a,b} ve g(x) = {poly:c,d} fonksiyonları veriliyor. (f∘g)({k}) değeri kaçtır?",
          "The functions f(x) = {poly:a,b} and g(x) = {poly:c,d} are given. What is (f∘g)({k})?",
          "Gegeben sind f(x) = {poly:a,b} und g(x) = {poly:c,d}. Wie groß ist (f∘g)({k})?"),
        steps: {
          tr: ["(f∘g)({k}) = f(g({k})): önce g, sonra f uygulanır.", "g({k}) = {c} · {k} + {d} = {=c*k+d}.", "f({=c*k+d}) = {a} · {=c*k+d} + {b} = {x}. (Sık hata: sırayı ters alıp g(f({k})) bulmak.)"],
          en: ["(f∘g)({k}) = f(g({k})): apply g first, then f.", "g({k}) = {c} · {k} + {d} = {=c*k+d}.", "f({=c*k+d}) = {a} · {=c*k+d} + {b} = {x}. (Common mistake: reversing the order and finding g(f({k})).)"],
          de: ["(f∘g)({k}) = f(g({k})): zuerst g, dann f.", "g({k}) = {c} · {k} + {d} = {=c*k+d}.", "f({=c*k+d}) = {a} · {=c*k+d} + {b} = {x}. (Häufiger Fehler: die Reihenfolge vertauschen, also g(f({k})).)"],
        } },
      { vars: { a: { min: 2, max: 8 }, b: { min: 1, max: 12 }, h: { min: 2, max: 9 }, m: "2 * h - 1",
          x: "a * h + b", d1: "a * m + b", d2: "a * (2 * m - 1) + b", d3: "a * (h - 1) + b", d4: "a * h - b" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f(2x − 1) = {poly:a,b} olduğuna göre f({m}) değeri kaçtır?",
          "Given f(2x − 1) = {poly:a,b}, what is f({m})?",
          "Es gilt f(2x − 1) = {poly:a,b}. Wie groß ist f({m})?"),
        steps: {
          tr: ["f({m}) için parantez içi {m} olmalı: 2x − 1 = {m}.", "Buradan x = {h}.", "f({m}) = {a} · {h} + {b} = {x}. (Sık hata: x yerine doğrudan {m} yazmak.)"],
          en: ["For f({m}) the bracket must equal {m}: 2x − 1 = {m}.", "So x = {h}.", "f({m}) = {a} · {h} + {b} = {x}. (Common mistake: putting {m} straight in for x.)"],
          de: ["Für f({m}) muss die Klammer {m} sein: 2x − 1 = {m}.", "Also x = {h}.", "f({m}) = {a} · {h} + {b} = {x}. (Häufiger Fehler: {m} direkt für x einsetzen.)"],
        } },
      { vars: { a: { values: [8, 10, 12, 15, 20] }, b: { values: [20, 25, 30, 40, 50] }, x: { min: 3, max: 18 }, T: "a * x + b",
          d1: "T / a", d2: "(T + b) / a", d3: "x + 2", d4: "(T - b) / b" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "km", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir şehirde taksi ücreti, gidilen yol x km olmak üzere f(x) = {a}x + {b} TL fonksiyonuyla hesaplanıyor. Bir yolculuğun ücreti {T} TL tuttuğuna göre kaç km yol gidilmiştir?",
          "In a city, the taxi fare for a ride of x km is f(x) = {a}x + {b} TL. A ride cost {T} TL. How many km was the ride?",
          "In einer Stadt kostet eine Taxifahrt über x km f(x) = {a}x + {b} TL. Eine Fahrt kostete {T} TL. Wie viele km war sie lang?"),
        steps: {
          tr: ["f(x) = {T} denklemi kurulur: {a}x + {b} = {T}.", "{a}x = {T} − {b} = {=T-b}.", "x = {=T-b} / {a} = {x} km. (Sık hata: açılış ücreti {b} TL'yi çıkarmayı unutmak.)"],
          en: ["Set f(x) = {T}: {a}x + {b} = {T}.", "{a}x = {T} − {b} = {=T-b}.", "x = {=T-b} / {a} = {x} km. (Common mistake: forgetting to subtract the starting fee of {b} TL.)"],
          de: ["Ansatz f(x) = {T}: {a}x + {b} = {T}.", "{a}x = {T} − {b} = {=T-b}.", "x = {=T-b} / {a} = {x} km. (Häufiger Fehler: die Grundgebühr von {b} TL nicht abziehen.)"],
        } },
    ],
  });

  // ---------- 2) Orta: fonksiyon kuralı bulma (ifade şıkları) ----------
  addF({
    id: "mat-tyt-fonksiyon-kurali", level: 2,
    vars: { a: { min: 2, max: 9 }, b: { min: 1, max: 12 } },
    where: ["a != b"],
    ifade: [
      { t: "(x − {b})/{a}", f: "(x - b) / a" },
      { t: "(x + {b})/{a}", f: "(x + b) / a" },
      { t: "x/{a} + {b}", f: "x / a + b" },
      { t: "{poly:a,-b}", f: "a * x - b" },
      { t: "(x − {a})/{b}", f: "(x - a) / b" },
    ],
    text: T(
      "f(x) = {poly:a,b} fonksiyonunun tersi olan f⁻¹(x) aşağıdakilerden hangisidir?",
      "Which of the following is the inverse function f⁻¹(x) of f(x) = {poly:a,b}?",
      "Welche der folgenden ist die Umkehrfunktion f⁻¹(x) von f(x) = {poly:a,b}?"),
    steps: {
      tr: ["y = {a}x + {b} yazılır ve x yalnız bırakılır.", "{a}x = y − {b}, x = (y − {b})/{a}.", "x ile y yer değiştirir: f⁻¹(x) = (x − {b})/{a}. (Sık hata: işaretleri değiştirmeden bölmek.)"],
      en: ["Write y = {a}x + {b} and solve for x.", "{a}x = y − {b}, x = (y − {b})/{a}.", "Swap x and y: f⁻¹(x) = (x − {b})/{a}. (Common mistake: dividing without reversing the operations.)"],
      de: ["y = {a}x + {b} schreiben und nach x auflösen.", "{a}x = y − {b}, x = (y − {b})/{a}.", "x und y tauschen: f⁻¹(x) = (x − {b})/{a}. (Häufiger Fehler: die Rechenschritte nicht umkehren.)"],
    },
    // Kurgular: ters fonksiyon, bileşke kuralı, f(x + c) verilince f(x), telefon tarifesi, eriyen mum
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 6 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 } },
        where: ["b != c", "a * c != c"],
        ifade: [
          { t: "{poly:a,a*c+b}", f: "a * x + a * c + b" },
          { t: "{poly:a,b+c}", f: "a * x + b + c" },
          { t: "{poly:a,a*b+c}", f: "a * x + a * b + c" },
          { t: "{poly:a,c*b}", f: "a * x + c * b" },
          { t: "{poly:a+1,b+c}", f: "(a + 1) * x + b + c" },
        ],
        text: T(
          "f(x) = {poly:a,b} ve g(x) = {poly:1,c} olduğuna göre (f∘g)(x) aşağıdakilerden hangisidir?",
          "Given f(x) = {poly:a,b} and g(x) = {poly:1,c}, which of the following is (f∘g)(x)?",
          "Gegeben sind f(x) = {poly:a,b} und g(x) = {poly:1,c}. Welcher Term ist (f∘g)(x)?"),
        steps: {
          tr: ["(f∘g)(x) = f(g(x)): f'nin içine g(x) yazılır.", "f(x + {c}) = {a}(x + {c}) + {b}.", "= {poly:a,a*c+b}. (Sık hata: g(f(x)) bulmak, bu {poly:a,b+c} verir.)"],
          en: ["(f∘g)(x) = f(g(x)): put g(x) into f.", "f(x + {c}) = {a}(x + {c}) + {b}.", "= {poly:a,a*c+b}. (Common mistake: finding g(f(x)), which gives {poly:a,b+c}.)"],
          de: ["(f∘g)(x) = f(g(x)): g(x) in f einsetzen.", "f(x + {c}) = {a}(x + {c}) + {b}.", "= {poly:a,a*c+b}. (Häufiger Fehler: g(f(x)) berechnen, das ergibt {poly:a,b+c}.)"],
        } },
      { vars: { a: { min: 2, max: 7 }, b: { min: 1, max: 15 }, c: { min: 1, max: 6 } },
        where: ["b != a * c", "b != c", "b + a * c != c"],
        ifade: [
          { t: "{poly:a,b-a*c}", f: "a * x + b - a * c" },
          { t: "{poly:a,b+a*c}", f: "a * x + b + a * c" },
          { t: "{poly:a,b-c}", f: "a * x + b - c" },
          { t: "{poly:a,b}", f: "a * x + b" },
          { t: "{poly:a,b+c}", f: "a * x + b + c" },
        ],
        text: T(
          "f(x + {c}) = {poly:a,b} olduğuna göre f(x) aşağıdakilerden hangisidir?",
          "Given f(x + {c}) = {poly:a,b}, which of the following is f(x)?",
          "Es gilt f(x + {c}) = {poly:a,b}. Welcher Term ist f(x)?"),
        steps: {
          tr: ["t = x + {c} denirse x = t − {c} olur.", "f(t) = {a}(t − {c}) + {b} = {a}t − {=a*c} + {b}.", "f(x) = {poly:a,b-a*c}. (Sık hata: {c} sayısını eklemek.)"],
          en: ["Let t = x + {c}, so x = t − {c}.", "f(t) = {a}(t − {c}) + {b} = {a}t − {=a*c} + {b}.", "f(x) = {poly:a,b-a*c}. (Common mistake: adding {c} instead.)"],
          de: ["Setze t = x + {c}, also x = t − {c}.", "f(t) = {a}(t − {c}) + {b} = {a}t − {=a*c} + {b}.", "f(x) = {poly:a,b-a*c}. (Häufiger Fehler: {c} addieren.)"],
        } },
      { vars: { a: { values: [5, 8, 10, 12, 15] }, b: { values: [100, 120, 150, 180, 200] } },
        ifade: [
          { t: "{poly:a,b}", f: "a * x + b" },
          { t: "{poly:b,a}", f: "b * x + a" },
          { t: "{a}(x + {b})", f: "a * (x + b)" },
          { t: "{poly:a+b,0}", f: "(a + b) * x" },
          { t: "{poly:a,-b}", f: "a * x - b" },
        ],
        text: T(
          "Bir telefon hattında aylık sabit ücret {b} TL'dir; buna ek olarak kullanılan her GB internet için {a} TL ödenir. Bir ayda x GB kullanan birinin ödeyeceği tutarı veren f(x) fonksiyonu hangisidir?",
          "A phone line has a fixed monthly fee of {b} TL, plus {a} TL for every GB of data used. Which function f(x) gives the amount paid in a month with x GB used?",
          "Ein Handytarif kostet monatlich {b} TL Grundgebühr und zusätzlich {a} TL je verbrauchtem GB. Welche Funktion f(x) gibt den Monatsbetrag bei x GB an?"),
        steps: {
          tr: ["Sabit kısım kullanımdan bağımsızdır: {b} TL.", "Değişen kısım: x GB için {a}x TL.", "f(x) = {poly:a,b}. (Sık hata: sabit ücreti GB başına ücretle karıştırmak.)"],
          en: ["The fixed part does not depend on usage: {b} TL.", "The varying part: {a}x TL for x GB.", "f(x) = {poly:a,b}. (Common mistake: mixing up the fixed fee and the price per GB.)"],
          de: ["Der feste Teil hängt nicht vom Verbrauch ab: {b} TL.", "Der veränderliche Teil: {a}x TL für x GB.", "f(x) = {poly:a,b}. (Häufiger Fehler: Grundgebühr und GB-Preis vertauschen.)"],
        } },
      { vars: { h: { values: [20, 24, 25, 30, 36, 40] }, a: { values: [2, 3, 4, 5] } },
        where: [],
        ifade: [
          { t: "{h} − {a}x", f: "h - a * x" },
          { t: "{poly:a,h}", f: "h + a * x" },
          { t: "{h} − x/{a}", f: "h - x / a" },
          { t: "{a}({h} − x)", f: "a * (h - x)" },
          { t: "{poly:-h,a}", f: "a - h * x" },
        ],
        text: T(
          "Boyu {h} cm olan bir mum yakıldığında her saat {a} cm kısalıyor. Mumun x saat sonraki boyunu (cm) veren f(x) fonksiyonu hangisidir?",
          "A candle {h} cm tall gets {a} cm shorter every hour once it is lit. Which function f(x) gives its height (cm) after x hours?",
          "Eine {h} cm hohe Kerze wird nach dem Anzünden jede Stunde {a} cm kürzer. Welche Funktion f(x) gibt ihre Höhe (cm) nach x Stunden an?"),
        steps: {
          tr: ["Başlangıç boyu {h} cm.", "x saatte toplam {a}x cm kısalır.", "f(x) = {h} − {a}x. (Sık hata: kısalmayı eklemek.)"],
          en: ["Starting height {h} cm.", "In x hours it gets {a}x cm shorter.", "f(x) = {h} − {a}x. (Common mistake: adding the decrease.)"],
          de: ["Anfangshöhe {h} cm.", "In x Stunden wird sie um {a}x cm kürzer.", "f(x) = {h} − {a}x. (Häufiger Fehler: die Abnahme addieren.)"],
        } },
    ],
  });

  // ---------- 3) Orta: mutlak değer ve eşitsizlikler ----------
  addM({
    id: "mat-tyt-mutlak-deger", level: 2,
    vars: { a: { min: 2, max: 12 }, b: { min: 1, max: 9 }, x: "2 * a", d1: "2 * b", d2: "a + b", d3: "a", d4: "2 * a + 2 * b" },
    where: ["a != b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "|x − {a}| = {b} denklemini sağlayan x değerlerinin toplamı kaçtır?",
      "What is the sum of the values of x that satisfy |x − {a}| = {b}?",
      "Wie groß ist die Summe aller x mit |x − {a}| = {b}?"),
    steps: {
      tr: ["Mutlak değer {b} ise içi {b} ya da −{b} olur.", "x − {a} = {b} ⇒ x = {=a+b}; x − {a} = −{b} ⇒ x = {=a-b}.", "Toplam: {=a+b} + ({=a-b}) = {x}. (Sık hata: yalnız pozitif kökü almak.)"],
      en: ["If the absolute value is {b}, the inside is {b} or −{b}.", "x − {a} = {b} ⇒ x = {=a+b}; x − {a} = −{b} ⇒ x = {=a-b}.", "Sum: {=a+b} + ({=a-b}) = {x}. (Common mistake: taking only the positive root.)"],
      de: ["Ist der Betrag {b}, so ist der Inhalt {b} oder −{b}.", "x − {a} = {b} ⇒ x = {=a+b}; x − {a} = −{b} ⇒ x = {=a-b}.", "Summe: {=a+b} + ({=a-b}) = {x}. (Häufiger Fehler: nur die positive Lösung nehmen.)"],
    },
    // Kurgular: denklemin kökleri toplamı, tam sayı çözüm sayısı, tolerans sınırı, doğrusal eşitsizlik, asansör yolu
    scenarios: [
      {},
      { vars: { p: { min: 1, max: 9 }, b: { min: 2, max: 9 }, x: "2 * b + 1", d1: "2 * b", d2: "b + 1", d3: "2 * b - 1", d4: "b" },
        where: ["p != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "|x + {p}| ≤ {b} eşitsizliğini sağlayan kaç tane x tam sayısı vardır?",
          "How many integers x satisfy |x + {p}| ≤ {b}?",
          "Wie viele ganze Zahlen x erfüllen |x + {p}| ≤ {b}?"),
        steps: {
          tr: ["|x + {p}| ≤ {b} ⇔ −{b} ≤ x + {p} ≤ {b}.", "Her yandan {p} çıkarılır: {=-p-b} ≤ x ≤ {=b-p}.", "Bu aralıktaki tam sayılar: {=b-p} − ({=-p-b}) + 1 = {x}. (Sık hata: uç noktalardan birini saymamak.)"],
          en: ["|x + {p}| ≤ {b} ⇔ −{b} ≤ x + {p} ≤ {b}.", "Subtract {p} everywhere: {=-p-b} ≤ x ≤ {=b-p}.", "Integers in this interval: {=b-p} − ({=-p-b}) + 1 = {x}. (Common mistake: leaving out one endpoint.)"],
          de: ["|x + {p}| ≤ {b} ⇔ −{b} ≤ x + {p} ≤ {b}.", "Überall {p} abziehen: {=-p-b} ≤ x ≤ {=b-p}.", "Ganze Zahlen im Intervall: {=b-p} − ({=-p-b}) + 1 = {x}. (Häufiger Fehler: einen Randpunkt nicht mitzählen.)"],
        } },
      { vars: { a: { values: [120, 150, 180, 200, 250] }, b: { values: [2, 3, 4, 5, 6] }, x: "a + b", d1: "a - b", d2: "a + 2 * b", d3: "a", d4: "2 * b" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "mm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir fabrikada üretilen çubukların uzunluğu L (mm) olmak üzere, bir çubuk ancak |L − {a}| ≤ {b} koşulunu sağlarsa kabul ediliyor. Kabul edilen bir çubuğun uzunluğu en fazla kaç mm olabilir?",
          "A factory accepts a rod of length L (mm) only if |L − {a}| ≤ {b}. What is the greatest possible length of an accepted rod, in mm?",
          "Eine Fabrik nimmt einen Stab der Länge L (mm) nur an, wenn |L − {a}| ≤ {b} gilt. Wie lang darf ein angenommener Stab höchstens sein?"),
        steps: {
          tr: ["|L − {a}| ≤ {b} ⇔ −{b} ≤ L − {a} ≤ {b}.", "{=a-b} ≤ L ≤ {=a+b}.", "En büyük uzunluk: {x} mm. (Sık hata: alt sınırı, yani {=a-b} mm'yi vermek.)"],
          en: ["|L − {a}| ≤ {b} ⇔ −{b} ≤ L − {a} ≤ {b}.", "{=a-b} ≤ L ≤ {=a+b}.", "Greatest length: {x} mm. (Common mistake: giving the lower limit, {=a-b} mm.)"],
          de: ["|L − {a}| ≤ {b} ⇔ −{b} ≤ L − {a} ≤ {b}.", "{=a-b} ≤ L ≤ {=a+b}.", "Größte Länge: {x} mm. (Häufiger Fehler: die untere Grenze {=a-b} mm angeben.)"],
        } },
      { vars: { a: { min: 5, max: 9 }, c: { min: 2, max: 3 }, b: { min: 1, max: 12 }, d: { min: 5, max: 30 },
          x: "floor((d + b) / (a - c))", d1: "floor((d + b) / (a - c)) + 1", d2: "floor((d - b) / (a - c))", d3: "floor((d + b) / (a + c))", d4: "floor((d + b) / (a - c)) - 1" },
        where: ["a - c >= 2", "(d + b) % (a - c) != 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{a}x − {b} ≤ {c}x + {d} eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?",
          "What is the greatest integer x that satisfies {a}x − {b} ≤ {c}x + {d}?",
          "Welches ist die größte ganze Zahl x mit {a}x − {b} ≤ {c}x + {d}?"),
        steps: {
          tr: ["x'li terimler bir yana, sayılar öbür yana: {a}x − {c}x ≤ {d} + {b}.", "{=a-c}x ≤ {=d+b}, yani x ≤ {=d+b}/{=a-c} ≈ {=(d+b)/(a-c):2}.", "Bu sınırı aşmayan en büyük tam sayı: {x}."],
          en: ["Terms with x to one side, numbers to the other: {a}x − {c}x ≤ {d} + {b}.", "{=a-c}x ≤ {=d+b}, so x ≤ {=d+b}/{=a-c} ≈ {=(d+b)/(a-c):2}.", "The greatest integer not above this: {x}."],
          de: ["x-Terme auf eine Seite, Zahlen auf die andere: {a}x − {c}x ≤ {d} + {b}.", "{=a-c}x ≤ {=d+b}, also x ≤ {=d+b}/{=a-c} ≈ {=(d+b)/(a-c):2}.", "Die größte ganze Zahl darunter: {x}."],
        } },
      { vars: { p: { min: 1, max: 3 }, q: { min: 5, max: 14 }, r: { min: 1, max: 4 },
          x: "(q + p) + (q - r)", d1: "(q - p) + (q - r)", d2: "r + p", d3: "q + p", d4: "(q + p) + (q + r)" },
        where: ["r != p", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir binada katlar −{p} (en alt bodrum) ile {q} arasında numaralanmıştır. Bir asansör −{p}. kattan {q}. kata çıkıyor, oradan da {r}. kata iniyor. Asansör toplam kaç kat yol almıştır?",
          "In a building the floors are numbered from −{p} (lowest basement) to {q}. A lift goes up from floor −{p} to floor {q}, then down to floor {r}. How many floors did it travel in total?",
          "In einem Gebäude sind die Etagen von −{p} (unterstes Untergeschoss) bis {q} nummeriert. Ein Aufzug fährt von Etage −{p} nach Etage {q} und dann hinunter nach Etage {r}. Wie viele Etagen hat er insgesamt zurückgelegt?"),
        steps: {
          tr: ["İki kat arası uzaklık, numaralarının farkının mutlak değeridir.", "Çıkış: |{q} − (−{p})| = {=q+p}; iniş: |{r} − {q}| = {=q-r}.", "Toplam: {=q+p} + {=q-r} = {x}. (Sık hata: bodrum katın eksi işaretini görmezden gelmek.)"],
          en: ["The distance between two floors is the absolute value of the difference of their numbers.", "Up: |{q} − (−{p})| = {=q+p}; down: |{r} − {q}| = {=q-r}.", "Total: {=q+p} + {=q-r} = {x}. (Common mistake: ignoring the minus sign of the basement.)"],
          de: ["Der Abstand zweier Etagen ist der Betrag der Differenz ihrer Nummern.", "Hinauf: |{q} − (−{p})| = {=q+p}; hinunter: |{r} − {q}| = {=q-r}.", "Insgesamt: {=q+p} + {=q-r} = {x}. (Häufiger Fehler: das Minuszeichen des Untergeschosses übersehen.)"],
        } },
    ],
  });
})();
