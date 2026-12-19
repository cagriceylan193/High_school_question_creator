// MATEMATİK · TYT temel matematik — Rasyonel sayılar (kesirli cevap biçimi 'kesir: true' ile, #212).
//   Üç kalıp (her biri kendi ailesi: kurguları ayrı durumlar olduğundan bir testte üçü birden çıkabilir): kolay (kesirlerle dört işlem, günlük durumlarda), orta (parçadan bütünü bulma),
//   zor (iki adım: kalanın kesri, birlikte çalışan musluklar, sekme yüksekliği, iki kesrin ortası, iç içe kesir).
// Cevap ve şıklar sadeleştirilmiş pay/payda olarak gösterilir (engine.js fracString); metinde {=ifade:k}.
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-rasyonel.js bağımsız olarak (tam sayı pay/payda aritmetiğiyle) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-rasyonel", grade: 9, celdiriciIsaret: true, ...t });
  // Kesirler kayan noktada aynı değeri farklı yazabilir: karşılaştırma 6 basamağa yuvarlanarak
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: kesirlerle işlem ----------
  add({
    id: "mat-tyt-kesir-islem-dogrudan", level: 1, kesir: true,
    vars: {
      b: { values: [3, 4, 5, 6, 8] }, d: { values: [3, 4, 5, 6, 8, 10, 12] },
      a: { min: 1, max: "b - 1" }, c: { min: 1, max: "d - 1" },
      x: "a / b + c / d", d1: "(a + c) / (b + d)", d2: "1 - x", d3: "a * c / (b * d)", d4: "abs(a / b - c / d)",
    },
    where: ["b != d", "gcd(a, b) == 1", "gcd(c, d) == 1", "x < 1", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir pizzanın {a}/{b} kısmını Mert, {c}/{d} kısmını Selin yiyor. İkisi birlikte pizzanın ne kadarını yemiştir?",
      "Ryan eats {a}/{b} of a pizza and Grace eats {c}/{d} of it. What fraction of the pizza have they eaten together?",
      "Ben isst {a}/{b} einer Pizza und Sophie {c}/{d} davon. Welchen Bruchteil der Pizza haben die beiden zusammen gegessen?"),
    steps: {
      tr: ["Kesirleri toplamak için paydalar eşitlenir: ortak payda {=lcm(b,d)}.", "{a}/{b} + {c}/{d} = {=a*lcm(b,d)/b}/{=lcm(b,d)} + {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=a*lcm(b,d)/b+c*lcm(b,d)/d}/{=lcm(b,d)}.", "Sadeleştirince: {=x:k}. (Sık hata: payları ve paydaları ayrı ayrı toplamak.)"],
      en: ["To add the fractions, make the denominators equal: common denominator {=lcm(b,d)}.", "{a}/{b} + {c}/{d} = {=a*lcm(b,d)/b}/{=lcm(b,d)} + {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=a*lcm(b,d)/b+c*lcm(b,d)/d}/{=lcm(b,d)}.", "In lowest terms: {=x:k}. (Common mistake: adding numerators and denominators separately.)"],
      de: ["Zum Addieren werden die Nenner gleichnamig gemacht: gemeinsamer Nenner {=lcm(b,d)}.", "{a}/{b} + {c}/{d} = {=a*lcm(b,d)/b}/{=lcm(b,d)} + {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=a*lcm(b,d)/b+c*lcm(b,d)/d}/{=lcm(b,d)}.", "Gekürzt: {=x:k}. (Häufiger Fehler: Zähler und Nenner getrennt addieren.)"],
    },
    // Kurgular: pizza (toplama), su deposu (çıkarma), tarif (tam sayıyla çarpma), peynir paylaşımı (bölme), günün kalan kısmı (1'den çıkarma)
    scenarios: [
      {},
      { vars: { b: { values: [2, 3, 4, 5, 6] }, d: { values: [3, 4, 6, 8, 10, 12] }, a: { min: 1, max: "b - 1" }, c: { min: 1, max: "d - 1" },
          x: "a / b - c / d", d1: "(a - c) / (b - d)", d2: "a / b + c / d", d3: "1 - c / d", d4: "c / d" },
        where: ["b < d", "gcd(a, b) == 1", "gcd(c, d) == 1", "x > 0", "a != c", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir apartmanın su deposunun {a}/{b} kısmı dolu. Gün içinde deponun tamamının {c}/{d} kadarı kadar su kullanılıyor. Akşam deponun ne kadarı dolu kalır?",
          "The water tank of an apartment building is {a}/{b} full. During the day, an amount of water equal to {c}/{d} of the whole tank is used. What fraction of the tank is still full in the evening?",
          "Der Wassertank eines Wohnhauses ist zu {a}/{b} gefüllt. Im Lauf des Tages wird so viel Wasser verbraucht, wie {c}/{d} des ganzen Tanks entspricht. Welcher Bruchteil des Tanks ist am Abend noch gefüllt?"),
        steps: {
          tr: ["Dolu kısımdan kullanılan kısım çıkarılır: {a}/{b} − {c}/{d}.", "Ortak payda {=lcm(b,d)}: {=a*lcm(b,d)/b}/{=lcm(b,d)} − {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=a*lcm(b,d)/b-c*lcm(b,d)/d}/{=lcm(b,d)}.", "Sadeleştirince deponun {=x:k} kadarı dolu kalır."],
          en: ["Subtract the part used from the full part: {a}/{b} − {c}/{d}.", "Common denominator {=lcm(b,d)}: {=a*lcm(b,d)/b}/{=lcm(b,d)} − {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=a*lcm(b,d)/b-c*lcm(b,d)/d}/{=lcm(b,d)}.", "In lowest terms, {=x:k} of the tank is still full."],
          de: ["Vom gefüllten Teil wird der verbrauchte Teil abgezogen: {a}/{b} − {c}/{d}.", "Gemeinsamer Nenner {=lcm(b,d)}: {=a*lcm(b,d)/b}/{=lcm(b,d)} − {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=a*lcm(b,d)/b-c*lcm(b,d)/d}/{=lcm(b,d)}.", "Gekürzt ist noch {=x:k} des Tanks gefüllt."],
        } },
      { vars: { b: { values: [3, 4, 5, 8] }, a: { min: 1, max: "b - 1" }, k: { values: [3, 5, 6, 7] },
          x: "k * a / b", d1: "a / (b * k)", d2: "(a + k) / b", d3: "k * a / (k * b)", d4: "(k * a + 1) / b" },
        where: ["gcd(a, b) == 1", "k % b != 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "su bardağı", en: "cups", de: "Tassen" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kek tarifinde bir kek için {a}/{b} su bardağı süt gerekiyor. Bir pastane aynı tariften {k} kek yapacaktır. Kaç su bardağı süt gerekir?",
          "A cake recipe needs {a}/{b} cup of milk for one cake. A bakery will make {k} cakes from the same recipe. How many cups of milk are needed?",
          "Ein Kuchenrezept braucht für einen Kuchen {a}/{b} Tasse Milch. Eine Konditorei backt {k} Kuchen nach demselben Rezept. Wie viele Tassen Milch werden gebraucht?"),
        steps: {
          tr: ["Bir kek için {a}/{b} su bardağı gerekir; {k} kek için {k} ile çarpılır.", "{k} · {a}/{b} = {=k*a}/{b} (tam sayı yalnız payla çarpılır).", "Sadeleştirince {=x:k} su bardağı süt gerekir."],
          en: ["One cake needs {a}/{b} cup; for {k} cakes multiply by {k}.", "{k} · {a}/{b} = {=k*a}/{b} (the whole number multiplies only the numerator).", "In lowest terms, {=x:k} cups of milk are needed."],
          de: ["Ein Kuchen braucht {a}/{b} Tasse; für {k} Kuchen wird mit {k} multipliziert.", "{k} · {a}/{b} = {=k*a}/{b} (die ganze Zahl multipliziert nur den Zähler).", "Gekürzt werden {=x:k} Tassen Milch gebraucht."],
        } },
      { vars: { b: { values: [2, 3, 4, 5] }, a: { min: 1, max: "2 * b" }, n: { values: [2, 3, 4, 6] },
          x: "a / (b * n)", d1: "a * n / b", d2: "a / (b + n)", d3: "(a / n) * b", d4: "a / b - 1 / n" },
        where: ["gcd(a, b) == 1", "a % n != 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "kg", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir aile köyden getirdiği {a}/{b} kg peyniri {n} komşusuna eşit olarak paylaştırıyor. Her komşuya kaç kg peynir düşer?",
          "A family shares {a}/{b} kg of cheese brought from the village equally among {n} neighbours. How many kg of cheese does each neighbour get?",
          "Eine Familie teilt {a}/{b} kg Käse vom Land gleichmäßig unter {n} Nachbarn auf. Wie viele kg Käse bekommt jeder Nachbar?"),
        steps: {
          tr: ["Eşit paylaştırma bölmedir: {a}/{b} ÷ {n}.", "Bir kesri tam sayıya bölmek, paydayı o sayıyla çarpmaktır: {a}/({b} · {n}) = {a}/{=b*n}.", "Sadeleştirince her komşuya {=x:k} kg düşer."],
          en: ["Sharing equally is division: {a}/{b} ÷ {n}.", "Dividing a fraction by a whole number multiplies the denominator by it: {a}/({b} · {n}) = {a}/{=b*n}.", "In lowest terms, each neighbour gets {=x:k} kg."],
          de: ["Gleichmäßiges Aufteilen ist Division: {a}/{b} ÷ {n}.", "Teilt man einen Bruch durch eine ganze Zahl, wird der Nenner mit ihr multipliziert: {a}/({b} · {n}) = {a}/{=b*n}.", "Gekürzt bekommt jeder Nachbar {=x:k} kg."],
        } },
      { vars: { b: { values: [3, 4, 6, 8] }, d: { values: [3, 4, 6, 8, 12] }, a: { min: 1, max: "b - 1" }, c: { min: 1, max: "d - 1" },
          x: "1 - a / b - c / d", d1: "a / b + c / d", d2: "1 - (a + c) / (b + d)", d3: "1 - a / b", d4: "1 - c / d" },
        where: ["b != d", "gcd(a, b) == 1", "gcd(c, d) == 1", "x > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci bir günün {a}/{b} kısmını uyuyarak, {c}/{d} kısmını okulda geçiriyor. Günün geri kalan kısmı, günün ne kadarıdır?",
          "A student spends {a}/{b} of a day sleeping and {c}/{d} of it at school. What fraction of the day is left?",
          "Eine Schülerin verbringt {a}/{b} eines Tages mit Schlafen und {c}/{d} in der Schule. Welcher Bruchteil des Tages bleibt übrig?"),
        steps: {
          tr: ["Bütün gün 1 kabul edilir; kalan = 1 − {a}/{b} − {c}/{d}.", "Ortak payda {=lcm(b,d)}: {=lcm(b,d)}/{=lcm(b,d)} − {=a*lcm(b,d)/b}/{=lcm(b,d)} − {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=lcm(b,d)-a*lcm(b,d)/b-c*lcm(b,d)/d}/{=lcm(b,d)}.", "Sadeleştirince günün {=x:k} kadarı kalır."],
          en: ["Take the whole day as 1; what is left = 1 − {a}/{b} − {c}/{d}.", "Common denominator {=lcm(b,d)}: {=lcm(b,d)}/{=lcm(b,d)} − {=a*lcm(b,d)/b}/{=lcm(b,d)} − {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=lcm(b,d)-a*lcm(b,d)/b-c*lcm(b,d)/d}/{=lcm(b,d)}.", "In lowest terms, {=x:k} of the day is left."],
          de: ["Der ganze Tag ist 1; der Rest = 1 − {a}/{b} − {c}/{d}.", "Gemeinsamer Nenner {=lcm(b,d)}: {=lcm(b,d)}/{=lcm(b,d)} − {=a*lcm(b,d)/b}/{=lcm(b,d)} − {=c*lcm(b,d)/d}/{=lcm(b,d)} = {=lcm(b,d)-a*lcm(b,d)/b-c*lcm(b,d)/d}/{=lcm(b,d)}.", "Gekürzt bleibt {=x:k} des Tages übrig."],
        } },
    ],
  });

  // ---------- 2) Orta: parçadan bütünü bulma ----------
  add({
    id: "mat-tyt-kesir-parcadan-butun", level: 2, kesir: true,
    vars: {
      b: { values: [3, 4, 5, 6, 8] }, a: { min: 1, max: "b - 1" }, k: { values: [20, 25, 30, 40, 45, 50, 60] },
      x: "b * k", N: "(b - a) * k", d1: "N * b / a", d2: "a * k", d3: "N + a * k / b", d4: "N * (b + a) / b",
    },
    where: ["gcd(a, b) == 1", ...POS, ...distinct(ANS)],
    answer: "x", unit: { tr: "sayfa", en: "pages", de: "Seiten" }, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Defne okuduğu romanın {a}/{b} kısmını bitirdi ve okuması gereken {N} sayfa kaldı. Roman kaç sayfadır?",
      "Chloe has finished {a}/{b} of the novel she is reading, and {N} pages are left to read. How many pages does the novel have?",
      "Emma hat {a}/{b} ihres Romans gelesen; es bleiben noch {N} Seiten. Wie viele Seiten hat der Roman?"),
    steps: {
      tr: ["Kalan kısım: 1 − {a}/{b} = {=b-a}/{b}.", "Romanın {=b-a}/{b} kısmı {N} sayfa ise 1/{b} kısmı {N} / {=b-a} = {k} sayfadır.", "Roman: {b} · {k} = {x} sayfa. (Sık hata: kalan sayfayı okunan kısma karşılık gelmiş gibi almak.)"],
      en: ["Part left: 1 − {a}/{b} = {=b-a}/{b}.", "If {=b-a}/{b} of the novel is {N} pages, then 1/{b} of it is {N} / {=b-a} = {k} pages.", "Novel: {b} · {k} = {x} pages. (Common mistake: treating the pages left as the part already read.)"],
      de: ["Restanteil: 1 − {a}/{b} = {=b-a}/{b}.", "Sind {=b-a}/{b} des Romans {N} Seiten, so ist 1/{b} davon {N} / {=b-a} = {k} Seiten.", "Roman: {b} · {k} = {x} Seiten. (Häufiger Fehler: die übrigen Seiten dem gelesenen Teil zuordnen.)"],
    },
    // Kurgular: roman (kalan sayfa), bidon (kalan litre), sınıf (erkek sayısı → mevcut), bir sayının kesrinin kesri,
    // kumbara (harcanan → tamamı)
    scenarios: [
      {},
      { vars: { b: { values: [3, 4, 5, 6] }, a: { min: 1, max: "b - 1" }, k: { values: [2, 3, 4, 5, 6] },
          x: "b * k", N: "(b - a) * k", d1: "N * b / a", d2: "a * k", d3: "N + a", d4: "N * b" },
        where: ["gcd(a, b) == 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "L", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir bahçıvan dolu bir su bidonundaki suyun {a}/{b} kısmıyla çiçekleri suluyor ve bidonda {N} litre su kalıyor. Bidon tam doluyken kaç litre su alır?",
          "A gardener waters the flowers with {a}/{b} of the water in a full water can, and {N} litres are left in the can. How many litres does the can hold when full?",
          "Ein Gärtner gießt die Blumen mit {a}/{b} des Wassers aus einem vollen Kanister; danach sind noch {N} Liter darin. Wie viele Liter fasst der volle Kanister?"),
        steps: {
          tr: ["Kalan kısım: 1 − {a}/{b} = {=b-a}/{b}.", "{=b-a}/{b} kısım {N} L ise 1/{b} kısım {=N/(b-a)} L.", "Bidon: {b} · {=N/(b-a)} = {x} L."],
          en: ["Part left: 1 − {a}/{b} = {=b-a}/{b}.", "If {=b-a}/{b} is {N} L, then 1/{b} is {=N/(b-a)} L.", "Can: {b} · {=N/(b-a)} = {x} L."],
          de: ["Restanteil: 1 − {a}/{b} = {=b-a}/{b}.", "Sind {=b-a}/{b} gleich {N} L, so ist 1/{b} gleich {=N/(b-a)} L.", "Kanister: {b} · {=N/(b-a)} = {x} L."],
        } },
      { vars: { b: { values: [3, 4, 5, 7, 8] }, a: { min: 1, max: "b - 1" }, k: { values: [3, 4, 5, 6] },
          x: "b * k", N: "(b - a) * k", d1: "a * k", d2: "N * b / a", d3: "N + b", d4: "x + k" },
        where: ["gcd(a, b) == 1", "x >= 15", "x <= 40", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sınıftaki öğrencilerin {a}/{b} kısmı kız öğrencidir. Sınıfta {N} erkek öğrenci olduğuna göre sınıf mevcudu kaçtır?",
          "In a class, {a}/{b} of the students are girls. There are {N} boys in the class. How many students are in the class?",
          "In einer Klasse sind {a}/{b} der Kinder Mädchen. Es gibt {N} Jungen in der Klasse. Wie viele Kinder hat die Klasse?"),
        steps: {
          tr: ["Erkekler sınıfın 1 − {a}/{b} = {=b-a}/{b} kısmıdır.", "{=b-a}/{b} kısım {N} kişi ise 1/{b} kısım {k} kişidir.", "Sınıf mevcudu: {b} · {k} = {x}."],
          en: ["The boys are 1 − {a}/{b} = {=b-a}/{b} of the class.", "If {=b-a}/{b} is {N} students, then 1/{b} is {k} students.", "Class size: {b} · {k} = {x}."],
          de: ["Die Jungen sind 1 − {a}/{b} = {=b-a}/{b} der Klasse.", "Sind {=b-a}/{b} gleich {N} Kinder, so ist 1/{b} gleich {k} Kinder.", "Klassengröße: {b} · {k} = {x}."],
        } },
      { vars: { b: { values: [2, 3, 4, 5] }, d: { values: [3, 4, 5, 6] }, a: { min: 1, max: "b - 1" }, c: { min: 1, max: "d - 1" }, k: { values: [2, 3, 4, 5, 6] },
          x: "b * d * k", N: "a * c * k", d1: "N * a * c / (b * d)", d2: "N * (b + d) / (a + c)", d3: "N * b / a", d4: "N * d / c" },
        where: ["gcd(a, b) == 1", "gcd(c, d) == 1", "a * c > 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sayının {a}/{b} kısmının {c}/{d} kısmı {N} sayısına eşittir. Bu sayı kaçtır?",
          "{c}/{d} of {a}/{b} of a number is equal to {N}. What is the number?",
          "{c}/{d} von {a}/{b} einer Zahl ist gleich {N}. Wie lautet die Zahl?"),
        steps: {
          tr: ["Sayıya y denirse: {c}/{d} · {a}/{b} · y = {N}, yani {=a*c}/{=b*d} · y = {N}.", "Her iki taraf {=b*d}/{=a*c} ile çarpılır: y = {N} · {=b*d} / {=a*c}.", "y = {x}."],
          en: ["Call the number y: {c}/{d} · {a}/{b} · y = {N}, i.e. {=a*c}/{=b*d} · y = {N}.", "Multiply both sides by {=b*d}/{=a*c}: y = {N} · {=b*d} / {=a*c}.", "y = {x}."],
          de: ["Die Zahl sei y: {c}/{d} · {a}/{b} · y = {N}, also {=a*c}/{=b*d} · y = {N}.", "Beide Seiten mit {=b*d}/{=a*c} multiplizieren: y = {N} · {=b*d} / {=a*c}.", "y = {x}."],
        } },
      { vars: { b: { values: [3, 4, 5, 6, 8] }, a: { min: 1, max: "b - 1" }, k: { values: [15, 20, 25, 30, 40, 50] },
          x: "b * k", S: "a * k", d1: "S * a / b", d2: "(b - a) * k", d3: "S + b", d4: "S * b / (b - a)" },
        where: ["gcd(a, b) == 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Can kumbarasındaki paranın {a}/{b} kısmıyla bir kitap alıyor. Kitabın fiyatı {S} TL olduğuna göre kumbarada başlangıçta kaç TL vardı?",
          "Noah buys a book with {a}/{b} of the money in his money box. The book costs {S} TL. How many TL were in the money box at first?",
          "Paul kauft mit {a}/{b} des Geldes aus seiner Spardose ein Buch. Das Buch kostet {S} TL. Wie viele TL waren anfangs in der Spardose?"),
        steps: {
          tr: ["Paranın {a}/{b} kısmı {S} TL.", "1/{b} kısmı {S} / {a} = {k} TL.", "Tamamı: {b} · {k} = {x} TL."],
          en: ["{a}/{b} of the money is {S} TL.", "1/{b} of it is {S} / {a} = {k} TL.", "All of it: {b} · {k} = {x} TL."],
          de: ["{a}/{b} des Geldes sind {S} TL.", "1/{b} davon ist {S} / {a} = {k} TL.", "Insgesamt: {b} · {k} = {x} TL."],
        } },
    ],
  });

  // ---------- 3) Zor: iki adım ----------
  add({
    id: "mat-tyt-kesir-iki-adim", level: 3, kesir: true,
    vars: {
      b: { values: [3, 4, 5] }, d: { values: [3, 4, 5, 6] }, a: { min: 1, max: "b - 1" }, c: { min: 1, max: "d - 1" }, k: { values: [10, 20, 25, 30, 40, 50] },
      x: "b * d * k", R: "(b - a) * (d - c) * k", d1: "R * b * d / (a * c)", d2: "R / (1 - a / b - c / d)", d3: "R * b / (b - a)", d4: "R * d / (d - c)",
    },
    where: ["gcd(a, b) == 1", "gcd(c, d) == 1", ...POS, ...distinct(ANS)],
    answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Elif harçlığının {a}/{b} kısmıyla kitap, kalan paranın {c}/{d} kısmıyla da yemek alıyor. Elif'in geriye {R} TL'si kaldığına göre harçlığı kaç TL'dir?",
      "Olivia spends {a}/{b} of her pocket money on books and {c}/{d} of the remaining money on food. She has {R} TL left. How many TL was her pocket money?",
      "Marie gibt {a}/{b} ihres Taschengelds für Bücher aus und {c}/{d} des restlichen Geldes für Essen. Ihr bleiben {R} TL. Wie viele TL betrug ihr Taschengeld?"),
    steps: {
      tr: ["Kitaptan sonra kalan: 1 − {a}/{b} = {=b-a}/{b}. Yemekten sonra bunun {=d-c}/{d} kısmı kalır.", "Geriye kalan kısım: {=b-a}/{b} · {=d-c}/{d} = {=(b-a)*(d-c)}/{=b*d}; bu {R} TL.", "Harçlık: {R} · {=b*d} / {=(b-a)*(d-c)} = {x} TL. (Sık hata: ikinci kesri bütün paradan almak.)"],
      en: ["Left after the books: 1 − {a}/{b} = {=b-a}/{b}. After the food, {=d-c}/{d} of this is left.", "Part left: {=b-a}/{b} · {=d-c}/{d} = {=(b-a)*(d-c)}/{=b*d}; this is {R} TL.", "Pocket money: {R} · {=b*d} / {=(b-a)*(d-c)} = {x} TL. (Common mistake: taking the second fraction of the whole amount.)"],
      de: ["Nach den Büchern bleibt: 1 − {a}/{b} = {=b-a}/{b}. Nach dem Essen bleibt davon {=d-c}/{d}.", "Restanteil: {=b-a}/{b} · {=d-c}/{d} = {=(b-a)*(d-c)}/{=b*d}; das sind {R} TL.", "Taschengeld: {R} · {=b*d} / {=(b-a)*(d-c)} = {x} TL. (Häufiger Fehler: den zweiten Bruch vom ganzen Betrag nehmen.)"],
    },
    // Kurgular: harçlık (kalanın kesri), iki musluk (birlikte çalışma), sekme yüksekliği (art arda çarpma),
    // iki kesrin tam ortası (toplayıp ikiye bölme), iç içe kesir
    scenarios: [
      {},
      { vars: { p: { values: [3, 4, 5, 6, 8] }, q: { values: [4, 6, 8, 10, 12] }, t: { values: [1, 2] },
          x: "1 - t * (1 / p + 1 / q)", d1: "t * (1 / p + 1 / q)", d2: "1 - t / (p + q)", d3: "1 - t / p", d4: "1 - t * (1 / q)" },
        where: ["p < q", "x > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Boş bir havuzu A musluğu tek başına {p} saatte, B musluğu tek başına {q} saatte dolduruyor. İki musluk birlikte {t} saat açık kaldıktan sonra kapatılıyor. Havuzun dolmayan kısmı havuzun ne kadarıdır?",
          "Tap A alone fills an empty pool in {p} hours, and tap B alone in {q} hours. Both taps are open together for {t} hour(s) and then closed. What fraction of the pool is not yet filled?",
          "Hahn A allein füllt ein leeres Becken in {p} Stunden, Hahn B allein in {q} Stunden. Beide Hähne sind {t} Stunde(n) gemeinsam offen und werden dann geschlossen. Welcher Bruchteil des Beckens ist noch nicht gefüllt?"),
        steps: {
          tr: ["A musluğu saatte havuzun 1/{p} kısmını, B 1/{q} kısmını doldurur; birlikte saatte 1/{p} + 1/{q} = {=1/p+1/q:k}.", "{t} saatte dolan kısım: {t} · {=1/p+1/q:k} = {=t*(1/p+1/q):k}.", "Dolmayan kısım: 1 − {=t*(1/p+1/q):k} = {=x:k}. (Sık hata: süreleri toplayıp 1/({p} + {q}) almak.)"],
          en: ["Tap A fills 1/{p} of the pool per hour and B fills 1/{q}; together 1/{p} + 1/{q} = {=1/p+1/q:k} per hour.", "Filled in {t} hour(s): {t} · {=1/p+1/q:k} = {=t*(1/p+1/q):k}.", "Not filled: 1 − {=t*(1/p+1/q):k} = {=x:k}. (Common mistake: adding the times and taking 1/({p} + {q}).)"],
          de: ["Hahn A füllt pro Stunde 1/{p} des Beckens, B 1/{q}; zusammen 1/{p} + 1/{q} = {=1/p+1/q:k} pro Stunde.", "In {t} Stunde(n) gefüllt: {t} · {=1/p+1/q:k} = {=t*(1/p+1/q):k}.", "Nicht gefüllt: 1 − {=t*(1/p+1/q):k} = {=x:k}. (Häufiger Fehler: die Zeiten addieren und 1/({p} + {q}) nehmen.)"],
        } },
      { vars: { H: { values: [2, 3, 4, 5, 6, 8] }, a: { values: [1, 2, 3] }, b: { values: [3, 4, 5] },
          x: "H * (a / b) * (a / b)", d1: "H * a / b", d2: "H * (a / b) * (a / b) * (a / b)", d3: "H * 2 * a / b", d4: "H - 2 * a / b" },
        where: ["a < b", "gcd(a, b) == 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{H} m yükseklikten bırakılan bir top, yere her çarpışında bir önceki yüksekliğin {a}/{b} kısmı kadar yükseliyor. Top yere ikinci kez çarptıktan sonra en çok kaç metre yükselir?",
          "A ball is dropped from a height of {H} m. Each time it hits the ground, it bounces back up to {a}/{b} of its previous height. To at most how many metres does it rise after hitting the ground for the second time?",
          "Ein Ball wird aus {H} m Höhe fallen gelassen. Bei jedem Aufprall springt er auf {a}/{b} der vorherigen Höhe. Wie viele Meter hoch steigt er höchstens nach dem zweiten Aufprall?"),
        steps: {
          tr: ["Birinci çarpışmadan sonra: {H} · {a}/{b} = {=H*a/b:k} m.", "İkinci çarpışmadan sonra bunun {a}/{b} kısmı: {=H*a/b:k} · {a}/{b}.", "Yükseklik: {=x:k} m."],
          en: ["After the first bounce: {H} · {a}/{b} = {=H*a/b:k} m.", "After the second bounce, {a}/{b} of that: {=H*a/b:k} · {a}/{b}.", "Height: {=x:k} m."],
          de: ["Nach dem ersten Aufprall: {H} · {a}/{b} = {=H*a/b:k} m.", "Nach dem zweiten Aufprall {a}/{b} davon: {=H*a/b:k} · {a}/{b}.", "Höhe: {=x:k} m."],
        } },
      { vars: { b: { values: [2, 3, 4, 5, 6] }, d: { values: [3, 4, 5, 6, 8] }, a: { min: 1, max: "b - 1" }, c: { min: 1, max: "d - 1" },
          x: "(a / b + c / d) / 2", d1: "a / b + c / d", d2: "(a + c) / (b + d)", d3: "abs(c / d - a / b) / 2", d4: "(a + c) / (2 * (b + d))" },
        where: ["b != d", "gcd(a, b) == 1", "gcd(c, d) == 1", "a / b != c / d", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Sayı doğrusu üzerinde {a}/{b} ve {c}/{d} sayılarına karşılık gelen noktaların tam ortasındaki nokta hangi sayıya karşılık gelir?",
          "On the number line, which number corresponds to the point exactly halfway between the points for {a}/{b} and {c}/{d}?",
          "Welche Zahl gehört auf dem Zahlenstrahl zu dem Punkt genau in der Mitte zwischen den Punkten für {a}/{b} und {c}/{d}?"),
        steps: {
          tr: ["İki sayının tam ortası, toplamlarının yarısıdır.", "Toplam: {a}/{b} + {c}/{d} = {=a/b+c/d:k}.", "Yarısı: {=a/b+c/d:k} / 2 = {=x:k}. (Sık hata: payları ve paydaları ayrı ayrı toplamak.)"],
          en: ["The point halfway between two numbers is half of their sum.", "Sum: {a}/{b} + {c}/{d} = {=a/b+c/d:k}.", "Half of it: {=a/b+c/d:k} / 2 = {=x:k}. (Common mistake: adding numerators and denominators separately.)"],
          de: ["Die Mitte zweier Zahlen ist die Hälfte ihrer Summe.", "Summe: {a}/{b} + {c}/{d} = {=a/b+c/d:k}.", "Hälfte: {=a/b+c/d:k} / 2 = {=x:k}. (Häufiger Fehler: Zähler und Nenner getrennt addieren.)"],
        } },
      { vars: { n: { values: [2, 3, 4, 5, 6, 7, 9] }, m: { values: [1, 2, 3] },
          x: "m + 1 / (1 + 1 / n)", d1: "m + 1 + 1 / n", d2: "m + 1 / n", d3: "m + n / (n + 2)", d4: "(m + 1) / (1 + 1 / n)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{m} + 1 / (1 + 1/{n}) işleminin sonucu kaçtır?",
          "What is the value of {m} + 1 / (1 + 1/{n})?",
          "Welchen Wert hat {m} + 1 / (1 + 1/{n})?"),
        steps: {
          tr: ["İçten başlanır: 1 + 1/{n} = {=n+1}/{n}.", "1 / ({=n+1}/{n}) = {n}/{=n+1} (bir sayıya bölmek, tersiyle çarpmaktır).", "{m} + {n}/{=n+1} = {=x:k}."],
          en: ["Start inside: 1 + 1/{n} = {=n+1}/{n}.", "1 / ({=n+1}/{n}) = {n}/{=n+1} (dividing by a number means multiplying by its reciprocal).", "{m} + {n}/{=n+1} = {=x:k}."],
          de: ["Von innen beginnen: 1 + 1/{n} = {=n+1}/{n}.", "1 / ({=n+1}/{n}) = {n}/{=n+1} (durch eine Zahl teilen heißt mit ihrem Kehrwert multiplizieren).", "{m} + {n}/{=n+1} = {=x:k}."],
        } },
    ],
  });
  // ---------- 4) Kolay: kesirleri sıralama (sıralama sorusu; yanılgılar: yalnız paylara ya da yalnız paydalara bakmak) ----------
  const KS = { values: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] };
  const KV = { b: KS, d: KS, f: KS, a: { min: 1, max: "b - 1" }, c: { min: 1, max: "d - 1" }, e: { min: 1, max: "f - 1" } };
  add({
    id: "mat-tyt-kesir-siralama", level: 1,
    vars: KV,
    where: ["a < b", "c < d", "e < f", "gcd(a, b) == 1", "gcd(c, d) == 1", "gcd(e, f) == 1",
      "a / b != c / d", "a / b != e / f", "c / d != e / f", "a != c", "a != e", "c != e", "b != d", "b != f", "d != f"],
    items: { x: "a / b", y: "c / d", z: "e / f" },
    lures: [{ x: "a", y: "c", z: "e" }, { x: "1 / b", y: "1 / d", z: "1 / f" }],
    text: T(
      "x = {a}/{b}, y = {c}/{d} ve z = {e}/{f} sayılarının büyükten küçüğe doğru sıralanışı aşağıdakilerden hangisidir?",
      "Which of the following orders the numbers x = {a}/{b}, y = {c}/{d} and z = {e}/{f} from greatest to least?",
      "Welche Anordnung gibt die Zahlen x = {a}/{b}, y = {c}/{d} und z = {e}/{f} von der größten zur kleinsten an?"),
    steps: {
      tr: ["Kesirleri karşılaştırmak için paydalar eşitlenir (ya da ondalık değerlerine bakılır).", "x ≈ {=a/b:3}, y ≈ {=c/d:3}, z ≈ {=e/f:3}.", "Büyükten küçüğe sıralama buna göre yapılır. (Sık hatalar: yalnız paylara bakmak ya da paydası küçük olanı hep büyük saymak.)"],
      en: ["To compare fractions, make the denominators equal (or look at their decimal values).", "x ≈ {=a/b:3}, y ≈ {=c/d:3}, z ≈ {=e/f:3}.", "Order them from greatest to least accordingly. (Common mistakes: looking only at the numerators, or always taking the one with the smaller denominator as greater.)"],
      de: ["Zum Vergleichen werden die Brüche gleichnamig gemacht (oder ihre Dezimalwerte betrachtet).", "x ≈ {=a/b:3}, y ≈ {=c/d:3}, z ≈ {=e/f:3}.", "Danach wird von groß nach klein geordnet. (Häufige Fehler: nur die Zähler vergleichen oder den Bruch mit dem kleineren Nenner immer für größer halten.)"],
    },
    // Kurgular: düz sayı karşılaştırma, koşucuların aldığı yol, kavanozların doluluğu, sınav başarı oranları, pastadan alınan paylar
    scenarios: [
      {},
      { text: T(
          "Bir koşu yarışında Ali parkurun {a}/{b} kısmını, Can {c}/{d} kısmını, Emre {e}/{f} kısmını koşmuştur. Ali'nin aldığı yol x, Can'ınki y, Emre'ninki z ile gösterilirse doğru sıralama hangisidir?",
          "In a race, Alex has run {a}/{b} of the course, Noah {c}/{d} and Liam {e}/{f}. If the distances covered by Alex, Noah and Liam are x, y and z, which order is correct?",
          "Bei einem Lauf hat Lukas {a}/{b} der Strecke geschafft, Jonas {c}/{d} und Felix {e}/{f}. Sind die zurückgelegten Wege von Lukas, Jonas und Felix x, y und z, welche Anordnung ist richtig?") },
      { text: T(
          "Aynı büyüklükteki üç bal kavanozundan birincisi {a}/{b}, ikincisi {c}/{d}, üçüncüsü {e}/{f} oranında doludur. Kavanozlardaki bal miktarları sırasıyla x, y ve z ise doğru sıralama hangisidir?",
          "Three honey jars of the same size are {a}/{b}, {c}/{d} and {e}/{f} full. If the amounts of honey in the jars are x, y and z, which order is correct?",
          "Drei gleich große Honiggläser sind zu {a}/{b}, {c}/{d} und {e}/{f} gefüllt. Sind die Honigmengen in den Gläsern x, y und z, welche Anordnung ist richtig?") },
      { vars: KV,
        text: T(
          "Bir deneme sınavında üç öğrencinin doğru cevap oranları {a}/{b}, {c}/{d} ve {e}/{f} olarak hesaplanmıştır. Bu oranlar sırasıyla x, y ve z ile gösterilirse doğru sıralama hangisidir?",
          "In a practice exam, the proportions of correct answers of three students are {a}/{b}, {c}/{d} and {e}/{f}. If these proportions are x, y and z, which order is correct?",
          "Bei einer Probeprüfung betragen die Anteile richtiger Antworten dreier Schüler {a}/{b}, {c}/{d} und {e}/{f}. Sind diese Anteile x, y und z, welche Anordnung ist richtig?") },
      { text: T(
          "Bir doğum günü pastasının {a}/{b} kısmını Selin, {c}/{d} kısmını Mert, {e}/{f} kısmını Defne alıyor. Selin, Mert ve Defne'nin aldığı paylar sırasıyla x, y ve z ise doğru sıralama hangisidir?",
          "Grace takes {a}/{b} of a birthday cake, Ryan {c}/{d} and Sophia {e}/{f}. If the shares of Grace, Ryan and Sophia are x, y and z, which order is correct?",
          "Lea nimmt {a}/{b} einer Geburtstagstorte, Ben {c}/{d} und Sophie {e}/{f}. Sind die Anteile von Lea, Ben und Sophie x, y und z, welche Anordnung ist richtig?") },
    ],
  });
  // ---------- 5) Orta: ondalık ve devirli ondalık sayıları kesre çevirme ----------
  add({
    id: "mat-tyt-ondalik-kesir", level: 2, kesir: true,
    vars: {
      a: { min: 1, max: 9 }, b: { min: 1, max: 9 },
      x: "(10 * a + b - a) / 90", d1: "(10 * a + b) / 99", d2: "(10 * a + b) / 90", d3: "(10 * a + b) / 100", d4: "(10 * a + b - a) / 99",
    },
    where: ["a != b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "0,{a}{b}{b}{b}… devirli ondalık sayısında yalnız {b} rakamı sonsuza kadar tekrar etmektedir. Bu sayının rasyonel sayı olarak en sade yazılışı hangisidir?",
      "In the repeating decimal 0.{a}{b}{b}{b}…, only the digit {b} repeats forever. Which fraction in lowest terms is equal to this number?",
      "In der periodischen Dezimalzahl 0,{a}{b}{b}{b}… wiederholt sich nur die Ziffer {b} unendlich oft. Welcher vollständig gekürzte Bruch ist gleich dieser Zahl?"),
    steps: {
      tr: ["Kural: (virgülden sonraki tüm rakamlar − devretmeyen kısım) / (devreden rakam sayısı kadar 9, ardından devretmeyen rakam sayısı kadar 0).", "({a}{b} − {a}) / 90 = {=10*a+b-a}/90.", "Sadeleştirince {=x:k}. (Sık hata: paydayı 99 almak; burada yalnız bir rakam devreder.)"],
      en: ["Rule: (all digits after the point − the non-repeating part) / (as many 9s as repeating digits, followed by as many 0s as non-repeating digits).", "({a}{b} − {a}) / 90 = {=10*a+b-a}/90.", "In lowest terms: {=x:k}. (Common mistake: using 99 as the denominator; only one digit repeats here.)"],
      de: ["Regel: (alle Nachkommaziffern − nicht periodischer Teil) / (so viele 9en wie Periodenziffern, dann so viele 0en wie Vorperiodenziffern).", "({a}{b} − {a}) / 90 = {=10*a+b-a}/90.", "Gekürzt: {=x:k}. (Häufiger Fehler: 99 als Nenner nehmen; hier wiederholt sich nur eine Ziffer.)"],
    },
    // Kurgular: tek rakamı devreden, iki rakamı devreden, sonlu ondalık (kesre), ondalıklı bölme, iki devirli sayının toplamı
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 9 }, b: { min: 0, max: 9 },
          x: "(10 * a + b) / 99", d1: "(10 * a + b) / 100", d2: "(10 * a + b) / 90", d3: "(10 * a + b - a) / 90", d4: "(a + b) / 99" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir hesap makinesi 0,{a}{b}{a}{b}{a}{b}… biçiminde, {a}{b} rakam çiftinin sonsuza kadar tekrar ettiği bir sonuç gösteriyor. Bu sayının en sade kesir biçimi hangisidir?",
          "A calculator shows the result 0.{a}{b}{a}{b}{a}{b}…, in which the pair of digits {a}{b} repeats forever. Which fraction in lowest terms is equal to this number?",
          "Ein Taschenrechner zeigt das Ergebnis 0,{a}{b}{a}{b}{a}{b}…, bei dem sich das Ziffernpaar {a}{b} unendlich wiederholt. Welcher vollständig gekürzte Bruch ist gleich dieser Zahl?"),
        steps: {
          tr: ["İki rakam devrettiği için sayı {a}{b}/99 biçimindedir.", "Doğrulama: {a}{b}/99 bölmesi 0,{a}{b}{a}{b}… verir.", "Sadeleştirince {=x:k}."],
          en: ["Since two digits repeat, the number is {a}{b}/99.", "Check: dividing {a}{b} by 99 gives 0.{a}{b}{a}{b}…", "In lowest terms: {=x:k}."],
          de: ["Da sich zwei Ziffern wiederholen, ist die Zahl {a}{b}/99.", "Probe: {a}{b} geteilt durch 99 ergibt 0,{a}{b}{a}{b}…", "Gekürzt: {=x:k}."],
        } },
      { vars: { m: { values: [5, 15, 25, 35, 45, 55, 65, 75, 85, 95, 12, 36, 48, 64, 84, 96, 125, 375, 625, 875] },
          x: "m / if(m >= 100, 1000, 100)", d1: "m / if(m >= 100, 100, 10)", d2: "m / if(m >= 100, 10000, 1000)", d3: "m / 99", d4: "if(m >= 100, 100, 10) / m" },
        where: ["x < 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir manavda bir torba fındık tartılıyor ve terazide {=x:3} kg yazıyor. Bu ondalık sayının en sade kesir biçimi hangisidir?",
          "At a greengrocer's, a bag of hazelnuts is weighed and the scale shows {=x:3} kg. Which fraction in lowest terms is equal to this decimal number?",
          "Beim Gemüsehändler wird eine Tüte Haselnüsse gewogen; die Waage zeigt {=x:3} kg. Welcher vollständig gekürzte Bruch ist gleich dieser Dezimalzahl?"),
        steps: {
          tr: ["Virgülden sonra {if:m >= 100|üç|iki} basamak var: payda {if:m >= 100|1000|100}.", "{=x:3} = {m}/{if:m >= 100|1000|100}.", "Sadeleştirince {=x:k}."],
          en: ["There are {if:m >= 100|three|two} digits after the point: denominator {if:m >= 100|1000|100}.", "{=x:3} = {m}/{if:m >= 100|1000|100}.", "In lowest terms: {=x:k}."],
          de: ["Nach dem Komma stehen {if:m >= 100|drei|zwei} Ziffern: Nenner {if:m >= 100|1000|100}.", "{=x:3} = {m}/{if:m >= 100|1000|100}.", "Gekürzt: {=x:k}."],
        } },
      { vars: { p: { values: [12, 18, 24, 36, 45, 48, 72, 84, 96] }, q: { values: [3, 4, 6, 8, 12] },
          x: "(p / 10) / (q / 100)", d1: "(p / 10) / (q / 10)", d2: "(p / 100) / (q / 10)", d3: "(p / 10) / (q / 1000)", d4: "(p / 10) * (q / 100)" },
        where: ["p % q == 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{=p/10:1} L ayran, her biri {=q/100:2} L alan küçük şişelere dolduruluyor. Kaç şişe dolar?",
          "{=p/10:1} L of ayran (a yoghurt drink) is poured into small bottles that each hold {=q/100:2} L. How many bottles are filled?",
          "{=p/10:1} L Ayran (ein Joghurtgetränk) werden in kleine Flaschen zu je {=q/100:2} L abgefüllt. Wie viele Flaschen werden voll?"),
        steps: {
          tr: ["Şişe sayısı: {=p/10:1} ÷ {=q/100:2}.", "İki sayı 100 ile genişletilir: {=p*10} ÷ {q}.", "{=p*10} / {q} = {x}."],
          en: ["Number of bottles: {=p/10:1} ÷ {=q/100:2}.", "Multiply both numbers by 100: {=p*10} ÷ {q}.", "{=p*10} / {q} = {x}."],
          de: ["Anzahl der Flaschen: {=p/10:1} ÷ {=q/100:2}.", "Beide Zahlen mit 100 erweitern: {=p*10} ÷ {q}.", "{=p*10} / {q} = {x}."],
        } },
      { vars: { a: { min: 1, max: 8 }, b: { min: 1, max: 8 },
          x: "(a + b) / 9", d1: "(a + b) / 10", d2: "(a + b) / 99", d3: "(a + b) / 18", d4: "(a * b) / 9" },
        where: ["a < b", "a + b <= 9", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "0,{a}{a}{a}… + 0,{b}{b}{b}… toplamının en sade kesir biçimi hangisidir? (Her iki sayıda da tek rakam sonsuza kadar tekrar etmektedir.)",
          "Which fraction in lowest terms is equal to 0.{a}{a}{a}… + 0.{b}{b}{b}…? (In both numbers a single digit repeats forever.)",
          "Welcher vollständig gekürzte Bruch ist gleich 0,{a}{a}{a}… + 0,{b}{b}{b}…? (In beiden Zahlen wiederholt sich eine Ziffer unendlich.)"),
        steps: {
          tr: ["0,{a}{a}{a}… = {a}/9 ve 0,{b}{b}{b}… = {b}/9.", "Toplam: ({a} + {b})/9 = {=a+b}/9.", "Sadeleştirince {=x:k}."],
          en: ["0.{a}{a}{a}… = {a}/9 and 0.{b}{b}{b}… = {b}/9.", "Sum: ({a} + {b})/9 = {=a+b}/9.", "In lowest terms: {=x:k}."],
          de: ["0,{a}{a}{a}… = {a}/9 und 0,{b}{b}{b}… = {b}/9.", "Summe: ({a} + {b})/9 = {=a+b}/9.", "Gekürzt: {=x:k}."],
        } },
    ],
  });
})();
