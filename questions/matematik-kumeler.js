// MATEMATİK · TYT temel matematik — Kümeler; Sayma ve olasılık (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-kumeler.js bağımsız olarak (elemanları tek tek sayarak, olasılıkta tüm durumları listeleyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 9, celdiriciIsaret: true, ...t });
  const addK = add("mat-kumeler"), addO = add("mat-olasilik");
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: kümelerde eleman sayısı ----------
  addK({
    id: "mat-tyt-kume-eleman-sayisi", level: 1,
    vars: { n: { values: [30, 32, 35, 36, 40, 45] }, a: { min: 10, max: 25 }, b: { min: 8, max: 22 }, c: { min: 3, max: 9 },
      x: "n - (a + b - c)", d1: "n - a - b", d2: "n - (a + b + c)", d3: "a + b - c", d4: "c" },
    where: ["c < a", "c < b", "a + b - c < n", "x != c", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{n} kişilik bir sınıfta {a} öğrenci futbol, {b} öğrenci basketbol oynuyor; {c} öğrenci ise her ikisini de oynuyor. Bu iki sporun hiçbirini oynamayan kaç öğrenci vardır?",
      "In a class of {n}, {a} students play football and {b} play basketball; {c} students play both. How many students play neither sport?",
      "In einer Klasse mit {n} Kindern spielen {a} Fußball und {b} Basketball; {c} spielen beides. Wie viele spielen keine der beiden Sportarten?"),
    steps: {
      tr: ["En az birini oynayanlar: s(F ∪ B) = s(F) + s(B) − s(F ∩ B).", "{a} + {b} − {c} = {=a+b-c}.", "Hiçbirini oynamayan: {n} − {=a+b-c} = {x}. (Sık hata: ikisini de oynayanları iki kez saymak.)"],
      en: ["Students playing at least one: n(F ∪ B) = n(F) + n(B) − n(F ∩ B).", "{a} + {b} − {c} = {=a+b-c}.", "Playing neither: {n} − {=a+b-c} = {x}. (Common mistake: counting those who play both twice.)"],
      de: ["Mindestens eine Sportart: |F ∪ B| = |F| + |B| − |F ∩ B|.", "{a} + {b} − {c} = {=a+b-c}.", "Keine: {n} − {=a+b-c} = {x}. (Häufiger Fehler: wer beides spielt, doppelt zählen.)"],
    },
    // Kurgular: hiçbirini yapmayanlar, birleşimden kesişim, alt küme sayısı, 2 elemanlı alt küme sayısı, yalnız birini yapanlar
    scenarios: [
      {},
      { vars: { a: { min: 6, max: 20 }, b: { min: 5, max: 18 }, c: { min: 2, max: 6 }, u: "a + b - c", x: "c", d1: "u - a", d2: "a + b + u", d3: "u - b", d4: "a + b - c + 1" },
        where: ["c < a", "c < b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "A ve B kümeleri için s(A) = {a}, s(B) = {b} ve s(A ∪ B) = {u} olduğuna göre s(A ∩ B) kaçtır?",
          "For sets A and B, n(A) = {a}, n(B) = {b} and n(A ∪ B) = {u}. What is n(A ∩ B)?",
          "Für die Mengen A und B gilt |A| = {a}, |B| = {b} und |A ∪ B| = {u}. Wie groß ist |A ∩ B|?"),
        steps: {
          tr: ["s(A ∪ B) = s(A) + s(B) − s(A ∩ B).", "{u} = {a} + {b} − s(A ∩ B).", "s(A ∩ B) = {=a+b} − {u} = {x}."],
          en: ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B).", "{u} = {a} + {b} − n(A ∩ B).", "n(A ∩ B) = {=a+b} − {u} = {x}."],
          de: ["|A ∪ B| = |A| + |B| − |A ∩ B|.", "{u} = {a} + {b} − |A ∩ B|.", "|A ∩ B| = {=a+b} − {u} = {x}."],
        } },
      { vars: { n: { min: 3, max: 7 }, x: "pow(2, n)", d1: "n * n", d2: "2 * n", d3: "pow(2, n) - 1", d4: "fact(n)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir pizzacıda pizzaya {n} farklı malzemeden istenenler eklenebiliyor (hiç malzeme eklenmeyebilir de). Kaç farklı pizza siparişi verilebilir?",
          "At a pizzeria, any of {n} different toppings can be added to a pizza (it can also have no topping). How many different pizza orders are possible?",
          "In einer Pizzeria kann man beliebige der {n} verschiedenen Beläge wählen (auch gar keinen). Wie viele verschiedene Pizzabestellungen sind möglich?"),
        steps: {
          tr: ["Her sipariş, {n} malzemeden oluşan kümenin bir alt kümesidir.", "Her malzeme için 2 seçenek var (eklenir ya da eklenmez): 2 · 2 · … · 2 = 2<sup>{n}</sup>.", "Sipariş sayısı: {x}. (Boş küme, yani malzemesiz pizza da sayılır.)"],
          en: ["Each order is a subset of the set of {n} toppings.", "Each topping has 2 options (added or not): 2 · 2 · … · 2 = 2<sup>{n}</sup>.", "Number of orders: {x}. (The empty set, a plain pizza, also counts.)"],
          de: ["Jede Bestellung ist eine Teilmenge der Menge der {n} Beläge.", "Jeder Belag hat 2 Möglichkeiten (drauf oder nicht): 2 · 2 · … · 2 = 2<sup>{n}</sup>.", "Anzahl der Bestellungen: {x}. (Die leere Menge, eine Pizza ohne Belag, zählt mit.)"],
        } },
      { vars: { n: { min: 5, max: 12 }, x: "comb(n, 2)", d1: "perm(n, 2)", d2: "2 * n", d3: "pow(2, n)", d4: "comb(n, 2) + n" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} elemanlı bir kümenin 2 elemanlı alt kümelerinin sayısı kaçtır?",
          "How many 2-element subsets does a set with {n} elements have?",
          "Wie viele zweielementige Teilmengen hat eine Menge mit {n} Elementen?"),
        steps: {
          tr: ["2 elemanlı bir alt kümede sıra önemli değildir: kombinasyon C({n}, 2).", "C({n}, 2) = {n} · {=n-1} / 2.", "Sonuç: {x}. (Sık hata: sıralı seçim, yani {n} · {=n-1} saymak.)"],
          en: ["In a 2-element subset the order does not matter: combination C({n}, 2).", "C({n}, 2) = {n} · {=n-1} / 2.", "Result: {x}. (Common mistake: counting ordered choices, {n} · {=n-1}.)"],
          de: ["In einer zweielementigen Teilmenge spielt die Reihenfolge keine Rolle: C({n}, 2).", "C({n}, 2) = {n} · {=n-1} / 2.", "Ergebnis: {x}. (Häufiger Fehler: geordnet zählen, {n} · {=n-1}.)"],
        } },
      { vars: { a: { min: 10, max: 25 }, b: { min: 8, max: 20 }, c: { min: 3, max: 7 }, x: "a + b - 2 * c", d1: "a + b - c", d2: "a + b", d3: "a - c", d4: "a + b - 3 * c" },
        where: ["c < a", "c < b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir dil kursunda {a} kişi İngilizce, {b} kişi Almanca öğreniyor; {c} kişi ise her iki dili de öğreniyor. Bu iki dilden yalnız birini öğrenen kaç kişi vardır?",
          "At a language school, {a} people learn English and {b} learn German; {c} learn both languages. How many people learn exactly one of the two languages?",
          "In einer Sprachschule lernen {a} Personen Englisch und {b} Deutsch; {c} lernen beide Sprachen. Wie viele lernen genau eine der beiden Sprachen?"),
        steps: {
          tr: ["Yalnız İngilizce: {a} − {c} = {=a-c}.", "Yalnız Almanca: {b} − {c} = {=b-c}.", "Yalnız birini öğrenen: {=a-c} + {=b-c} = {x}."],
          en: ["English only: {a} − {c} = {=a-c}.", "German only: {b} − {c} = {=b-c}.", "Exactly one language: {=a-c} + {=b-c} = {x}."],
          de: ["Nur Englisch: {a} − {c} = {=a-c}.", "Nur Deutsch: {b} − {c} = {=b-c}.", "Genau eine Sprache: {=a-c} + {=b-c} = {x}."],
        } },
    ],
  });

  // ---------- 2) Kolay: sayma (çarpma kuralı, permütasyon, kombinasyon) ----------
  addO({
    id: "mat-tyt-sayma-kurallari", level: 1,
    vars: { a: { min: 2, max: 5 }, b: { min: 3, max: 6 }, c: { min: 2, max: 4 }, x: "a * b * c", d1: "a + b + c", d2: "a * b + c", d3: "x * 2", d4: "a * b" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir lokantanın menüsünde {a} çeşit çorba, {b} çeşit ana yemek ve {c} çeşit tatlı vardır. Birer çorba, ana yemek ve tatlıdan oluşan kaç farklı menü seçilebilir?",
      "A restaurant menu has {a} soups, {b} main courses and {c} desserts. How many different meals of one soup, one main course and one dessert can be chosen?",
      "Auf der Karte eines Restaurants stehen {a} Suppen, {b} Hauptgerichte und {c} Desserts. Wie viele verschiedene Menüs aus je einer Suppe, einem Hauptgericht und einem Dessert gibt es?"),
    steps: {
      tr: ["Seçimler birbirinden bağımsız ve hepsi birlikte yapılıyor: çarpma kuralı.", "{a} · {b} · {c}.", "Menü sayısı: {x}. (Sık hata: seçenekleri toplamak.)"],
      en: ["The choices are independent and all made together: multiplication rule.", "{a} · {b} · {c}.", "Number of meals: {x}. (Common mistake: adding the options.)"],
      de: ["Die Wahlen sind unabhängig und erfolgen alle zusammen: Produktregel.", "{a} · {b} · {c}.", "Anzahl der Menüs: {x}. (Häufiger Fehler: die Möglichkeiten addieren.)"],
    },
    // Kurgular: menü (çarpma), sıraya dizilme (n!), rakamları farklı sayılar, başkan–yardımcı (sıralı), takım seçimi (sırasız)
    scenarios: [
      {},
      { vars: { n: { min: 4, max: 7 }, x: "fact(n)", d1: "n * n", d2: "fact(n) / 2", d3: "pow(2, n)", d4: "fact(n - 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} arkadaş bir fotoğraf için yan yana tek sıra hâlinde dizilecektir. Kaç farklı biçimde dizilebilirler?",
          "{n} friends will stand side by side in a single row for a photo. In how many different ways can they line up?",
          "{n} Freunde stellen sich für ein Foto nebeneinander in eine Reihe. Auf wie viele Arten ist das möglich?"),
        steps: {
          tr: ["Birinci yere {n}, ikinci yere {=n-1} kişi, … son yere 1 kişi gelebilir.", "{n} · {=n-1} · … · 1 = {n}!.", "Dizilim sayısı: {x}."],
          en: ["{n} people can take the first place, {=n-1} the second, … 1 the last.", "{n} · {=n-1} · … · 1 = {n}!.", "Number of arrangements: {x}."],
          de: ["Platz 1: {n} Möglichkeiten, Platz 2: {=n-1}, … letzter Platz: 1.", "{n} · {=n-1} · … · 1 = {n}!.", "Anzahl der Anordnungen: {x}."],
        } },
      { vars: { n: { values: [4, 5, 6] }, x: "perm(n, 3)", d1: "pow(n, 3)", d2: "comb(n, 3)", d3: "3 * n", d4: "perm(n, 3) / 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Sıfır içermeyen {n} farklı rakam kullanılarak, rakamları birbirinden farklı kaç tane üç basamaklı sayı yazılabilir?",
          "Using {n} different non-zero digits, how many three-digit numbers with all different digits can be written?",
          "Wie viele dreistellige Zahlen mit lauter verschiedenen Ziffern lassen sich aus {n} verschiedenen Ziffern (ohne 0) bilden?"),
        steps: {
          tr: ["Yüzler basamağına {n}, onlar basamağına {=n-1}, birler basamağına {=n-2} rakam gelebilir.", "{n} · {=n-1} · {=n-2}.", "Sayı adedi: {x}. (Sık hata: rakam tekrarına izin vermek: {n}³.)"],
          en: ["The hundreds digit has {n} choices, the tens {=n-1}, the units {=n-2}.", "{n} · {=n-1} · {=n-2}.", "Number of numbers: {x}. (Common mistake: allowing repeated digits: {n}³.)"],
          de: ["Hunderterstelle: {n} Möglichkeiten, Zehner: {=n-1}, Einer: {=n-2}.", "{n} · {=n-1} · {=n-2}.", "Anzahl: {x}. (Häufiger Fehler: Wiederholung zulassen: {n}³.)"],
        } },
      { vars: { n: { min: 5, max: 12 }, x: "perm(n, 2)", d1: "comb(n, 2)", d2: "2 * n", d3: "n * n", d4: "perm(n, 2) + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} kişilik bir öğrenci kulübünde bir başkan ve bir başkan yardımcısı seçilecektir. Bu seçim kaç farklı biçimde yapılabilir?",
          "In a student club of {n} members, a president and a vice-president are to be chosen. In how many different ways can this be done?",
          "In einem Schülerclub mit {n} Mitgliedern werden ein Vorsitz und eine Stellvertretung gewählt. Auf wie viele Arten geht das?"),
        steps: {
          tr: ["Görevler farklı olduğu için sıra önemlidir.", "Başkan {n}, yardımcı kalan {=n-1} kişiden seçilir: {n} · {=n-1}.", "Seçim sayısı: {x}. (Sık hata: sırasız seçim, yani C({n}, 2) almak.)"],
          en: ["The roles are different, so the order matters.", "The president from {n}, the vice-president from the remaining {=n-1}: {n} · {=n-1}.", "Number of choices: {x}. (Common mistake: using an unordered choice, C({n}, 2).)"],
          de: ["Die Ämter sind verschieden, die Reihenfolge zählt.", "Vorsitz aus {n}, Stellvertretung aus den übrigen {=n-1}: {n} · {=n-1}.", "Anzahl: {x}. (Häufiger Fehler: ungeordnet wählen, C({n}, 2).)"],
        } },
      { vars: { n: { min: 6, max: 10 }, k: { values: [3, 4] }, x: "comb(n, k)", d1: "perm(n, k)", d2: "n * k", d3: "comb(n, k - 1)", d4: "comb(n, k) * 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğretmen {n} öğrenci arasından bir yarışmaya katılacak {k} kişilik bir takım seçecektir. Takım kaç farklı biçimde seçilebilir?",
          "A teacher chooses a team of {k} from {n} students for a competition. In how many different ways can the team be chosen?",
          "Eine Lehrerin wählt aus {n} Schülerinnen und Schülern ein Team aus {k} Personen für einen Wettbewerb. Auf wie viele Arten geht das?"),
        steps: {
          tr: ["Takımda görev farkı yok: sıra önemsiz, kombinasyon.", "C({n}, {k}) = {n}! / ({k}! · {=n-k}!).", "Takım sayısı: {x}."],
          en: ["There are no different roles in the team: order does not matter, combination.", "C({n}, {k}) = {n}! / ({k}! · {=n-k}!).", "Number of teams: {x}."],
          de: ["Im Team gibt es keine verschiedenen Rollen: Reihenfolge egal, Kombination.", "C({n}, {k}) = {n}! / ({k}! · {=n-k}!).", "Anzahl der Teams: {x}."],
        } },
    ],
  });

  // ---------- 3) Orta: olasılık (kesirli cevap) ----------
  addO({
    id: "mat-tyt-olasilik", level: 2, kesir: true,
    vars: { r: { min: 2, max: 9 }, b: { min: 2, max: 9 }, g: { min: 1, max: 6 }, n: "r + b + g",
      x: "r / n", d1: "r / (b + g)", d2: "1 / 3", d3: "(b + g) / n", d4: "1 / r" },
    where: ["r != b", "r != g", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir torbada {r} kırmızı, {b} mavi ve {g} yeşil bilye vardır. Torbadan rastgele çekilen bir bilyenin kırmızı olma olasılığı kaçtır?",
      "A bag contains {r} red, {b} blue and {g} green marbles. What is the probability that a marble drawn at random is red?",
      "In einem Beutel sind {r} rote, {b} blaue und {g} grüne Murmeln. Wie groß ist die Wahrscheinlichkeit, zufällig eine rote zu ziehen?"),
    steps: {
      tr: ["Tüm durumlar: {r} + {b} + {g} = {n} bilye.", "İstenen durumlar: {r} kırmızı bilye.", "Olasılık: {r}/{n} = {=x:k}. (Sık hata: renk sayısına bakıp 1/3 demek.)"],
      en: ["All outcomes: {r} + {b} + {g} = {n} marbles.", "Favourable outcomes: {r} red marbles.", "Probability: {r}/{n} = {=x:k}. (Common mistake: looking at the number of colours and saying 1/3.)"],
      de: ["Alle Fälle: {r} + {b} + {g} = {n} Murmeln.", "Günstige Fälle: {r} rote Murmeln.", "Wahrscheinlichkeit: {r}/{n} = {=x:k}. (Häufiger Fehler: wegen drei Farben 1/3 sagen.)"],
    },
    // Kurgular: torbadan bilye, iki zarın toplamı, en az bir tura, kartların katı, geri koymadan iki çekiliş
    scenarios: [
      {},
      { vars: { s: { min: 4, max: 10 }, x: "(6 - abs(s - 7)) / 36", d1: "1 / 11", d2: "(6 - abs(s - 7)) / 12", d3: "1 / 6", d4: "(7 - abs(s - 7)) / 36" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki zar birlikte atılıyor. Üst yüzlere gelen sayıların toplamının {s} olma olasılığı kaçtır?",
          "Two dice are rolled together. What is the probability that the numbers on top add up to {s}?",
          "Zwei Würfel werden zusammen geworfen. Wie groß ist die Wahrscheinlichkeit, dass die Augensumme {s} ist?"),
        steps: {
          tr: ["Tüm durumlar: 6 · 6 = 36 sıralı ikili.", "Toplamı {s} olan ikililer sayılır: {=6-abs(s-7)} tane.", "Olasılık: {=6-abs(s-7)}/36 = {=x:k}. (Sık hata: toplamların 11 farklı değeri eşit olasılıklı sanmak.)"],
          en: ["All outcomes: 6 · 6 = 36 ordered pairs.", "Count the pairs with sum {s}: {=6-abs(s-7)} of them.", "Probability: {=6-abs(s-7)}/36 = {=x:k}. (Common mistake: thinking the 11 possible sums are equally likely.)"],
          de: ["Alle Fälle: 6 · 6 = 36 geordnete Paare.", "Paare mit Summe {s} zählen: {=6-abs(s-7)} Stück.", "Wahrscheinlichkeit: {=6-abs(s-7)}/36 = {=x:k}. (Häufiger Fehler: die 11 Summen für gleich wahrscheinlich halten.)"],
        } },
      { vars: { n: { min: 2, max: 5 }, x: "1 - 1 / pow(2, n)", d1: "1 / pow(2, n)", d2: "1 / 2", d3: "n / pow(2, n)", d4: "1 - 1 / (2 * n)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Hilesiz bir madenî para {n} kez atılıyor. En az bir kez tura gelme olasılığı kaçtır?",
          "A fair coin is tossed {n} times. What is the probability of getting tails at least once?",
          "Eine faire Münze wird {n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit, mindestens einmal Zahl zu werfen?"),
        steps: {
          tr: ["\"En az bir tura\"nın tümleyeni \"hiç tura gelmemesi\", yani hep yazı gelmesidir.", "Hep yazı olasılığı: (1/2)<sup>{n}</sup> = 1/{=pow(2,n)}.", "İstenen: 1 − 1/{=pow(2,n)} = {=x:k}."],
          en: ["The complement of \"at least one tails\" is \"no tails\", i.e. heads every time.", "Probability of heads every time: (1/2)<sup>{n}</sup> = 1/{=pow(2,n)}.", "Required: 1 − 1/{=pow(2,n)} = {=x:k}."],
          de: ["Das Gegenereignis von „mindestens einmal Zahl“ ist „nie Zahl“, also immer Kopf.", "Wahrscheinlichkeit für immer Kopf: (1/2)<sup>{n}</sup> = 1/{=pow(2,n)}.", "Gesucht: 1 − 1/{=pow(2,n)} = {=x:k}."],
        } },
      { vars: { N: { values: [20, 24, 30, 36, 40, 50, 60] }, k: { values: [3, 4, 5, 6, 7] }, x: "floor(N / k) / N", d1: "1 / k", d2: "k / N", d3: "(floor(N / k) + 1) / N", d4: "floor(N / k) / (N - 1)" },
        where: ["N % k != 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Üzerinde 1 ile {N} arasındaki tam sayılar birer kez yazılı olan {N} karttan rastgele biri çekiliyor. Çekilen kartın numarasının {k} sayısına tam bölünebilme olasılığı kaçtır?",
          "One of {N} cards numbered from 1 to {N} is drawn at random. What is the probability that the number on the card is divisible by {k}?",
          "Aus {N} Karten mit den Nummern 1 bis {N} wird zufällig eine gezogen. Wie groß ist die Wahrscheinlichkeit, dass ihre Nummer durch {k} teilbar ist?"),
        steps: {
          tr: ["1 ile {N} arasında {k} sayısının katları: {k}, {=2*k}, …; adedi {N} / {k} sayısının tam kısmı = {=floor(N/k)}.", "Tüm durumlar {N}.", "Olasılık: {=floor(N/k)}/{N} = {=x:k}."],
          en: ["Multiples of {k} from 1 to {N}: {k}, {=2*k}, …; their number is the whole part of {N} / {k} = {=floor(N/k)}.", "All outcomes: {N}.", "Probability: {=floor(N/k)}/{N} = {=x:k}."],
          de: ["Vielfache von {k} zwischen 1 und {N}: {k}, {=2*k}, …; ihre Anzahl ist der ganzzahlige Teil von {N} / {k} = {=floor(N/k)}.", "Alle Fälle: {N}.", "Wahrscheinlichkeit: {=floor(N/k)}/{N} = {=x:k}."],
        } },
      { vars: { r: { min: 3, max: 7 }, b: { min: 2, max: 6 }, n: "r + b", x: "r * (r - 1) / (n * (n - 1))", d1: "r * r / (n * n)", d2: "2 * r / n", d3: "r / n", d4: "(r - 1) / (n - 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kutuda {r} limonlu ve {b} çilekli şeker vardır. Kutudan geri konmadan art arda iki şeker alınıyor. İkisinin de limonlu olma olasılığı kaçtır?",
          "A box contains {r} lemon and {b} strawberry sweets. Two sweets are taken one after the other without putting the first back. What is the probability that both are lemon?",
          "In einer Dose sind {r} Zitronen- und {b} Erdbeerbonbons. Nacheinander werden zwei Bonbons ohne Zurücklegen genommen. Wie groß ist die Wahrscheinlichkeit, dass beide Zitrone sind?"),
        steps: {
          tr: ["Birincinin limonlu olma olasılığı: {r}/{n}.", "Geri konmadığı için ikincide {=r-1} limonlu, toplam {=n-1} şeker kalır: {=r-1}/{=n-1}.", "İkisi birden: {r}/{n} · {=r-1}/{=n-1} = {=x:k}. (Sık hata: geri konuyormuş gibi {r}/{n} · {r}/{n} almak.)"],
          en: ["Probability that the first is lemon: {r}/{n}.", "Without replacement, {=r-1} lemon out of {=n-1} sweets remain: {=r-1}/{=n-1}.", "Both: {r}/{n} · {=r-1}/{=n-1} = {=x:k}. (Common mistake: treating it as with replacement, {r}/{n} · {r}/{n}.)"],
          de: ["Wahrscheinlichkeit, dass das erste Zitrone ist: {r}/{n}.", "Ohne Zurücklegen bleiben {=r-1} Zitrone von {=n-1}: {=r-1}/{=n-1}.", "Beide: {r}/{n} · {=r-1}/{=n-1} = {=x:k}. (Häufiger Fehler: wie mit Zurücklegen rechnen, {r}/{n} · {r}/{n}.)"],
        } },
    ],
  });
})();
