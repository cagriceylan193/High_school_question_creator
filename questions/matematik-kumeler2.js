// MATEMATİK · TYT temel matematik — Kümeler 2, olasılık 2, polinom katsayıları ve yüzde problemleri (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-kumeler2.js bağımsız olarak (kümeleri ve durumları tek tek listeleyerek, polinomları açarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 9, celdiriciIsaret: true, ...t });
  const addK = add("mat-kumeler"), addO = add("mat-olasilik"), addPol = add("mat-polinom"), addP = add("mat-problemler");
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Orta: küme işlemleri ----------
  addK({
    id: "mat-tyt-kume-islemleri", level: 2,
    vars: { N: { min: 30, max: 99 }, x: "floor(N / 2) - floor(N / 6)", d1: "floor(N / 2)", d2: "floor(N / 2) - floor(N / 3)", d3: "floor(N / 6)", d4: "floor(N / 2) + floor(N / 3) - floor(N / 6)" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "A kümesi 1 ile {N} arasındaki (ikisi de dahil) çift sayılardan, B kümesi aynı aralıktaki 3'ün katlarından oluşuyor. A ∖ B kümesinin kaç elemanı vardır?",
      "Set A consists of the even numbers from 1 to {N} (inclusive), set B of the multiples of 3 in the same range. How many elements does A ∖ B have?",
      "Die Menge A enthält die geraden Zahlen von 1 bis {N} (einschließlich), die Menge B die Vielfachen von 3 im selben Bereich. Wie viele Elemente hat A ∖ B?"),
    steps: {
      tr: ["s(A): çift sayılar, {N} / 2 sayısının tam kısmı = {=floor(N/2)}.", "A ∩ B: hem 2'nin hem 3'ün katları, yani 6'nın katları: {=floor(N/6)}.", "s(A ∖ B) = {=floor(N/2)} − {=floor(N/6)} = {x}. (Sık hata: B'nin tüm elemanlarını çıkarmak.)"],
      en: ["n(A): even numbers, the whole part of {N} / 2 = {=floor(N/2)}.", "A ∩ B: multiples of both 2 and 3, i.e. of 6: {=floor(N/6)}.", "n(A ∖ B) = {=floor(N/2)} − {=floor(N/6)} = {x}. (Common mistake: subtracting all elements of B.)"],
      de: ["|A|: gerade Zahlen, ganzzahliger Teil von {N} / 2 = {=floor(N/2)}.", "A ∩ B: Vielfache von 2 und 3, also von 6: {=floor(N/6)}.", "|A ∖ B| = {=floor(N/2)} − {=floor(N/6)} = {x}. (Häufiger Fehler: alle Elemente von B abziehen.)"],
    },
    // Kurgular: fark kümesi (katlar), fark kümesi (sayılar), tümleyen, kartezyen çarpım, iki küme arasındaki kümeler
    scenarios: [
      {},
      { vars: { a: { min: 8, max: 25 }, b: { min: 6, max: 20 }, c: { min: 2, max: 6 }, x: "a - c", d1: "a - b", d2: "a + b - c", d3: "b - c", d4: "a" },
        where: ["c < a", "c < b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir okulda satranç kulübünde {a}, müzik kulübünde {b} öğrenci var; {c} öğrenci her iki kulübe de üyedir. Satranç kulübüne üye olup müzik kulübüne üye olmayan kaç öğrenci vardır?",
          "At a school, {a} students are in the chess club and {b} in the music club; {c} are in both. How many students are in the chess club but not in the music club?",
          "An einer Schule sind {a} Lernende im Schachclub und {b} im Musikclub; {c} sind in beiden. Wie viele sind im Schachclub, aber nicht im Musikclub?"),
        steps: {
          tr: ["İstenen küme S ∖ M: satrançta olup müzikte olmayanlar.", "s(S ∖ M) = s(S) − s(S ∩ M).", "{a} − {c} = {x}. (Sık hata: iki kulübün sayılarını birbirinden çıkarmak.)"],
          en: ["We want C ∖ M: in chess but not in music.", "n(C ∖ M) = n(C) − n(C ∩ M).", "{a} − {c} = {x}. (Common mistake: subtracting one club's size from the other's.)"],
          de: ["Gesucht ist S ∖ M: im Schach-, nicht im Musikclub.", "|S ∖ M| = |S| − |S ∩ M|.", "{a} − {c} = {x}. (Häufiger Fehler: die Clubgrößen voneinander abziehen.)"],
        } },
      { vars: { n: { min: 20, max: 40 }, a: { min: 5, max: 18 }, x: "n - a", d1: "a", d2: "n", d3: "n + a", d4: "n - a - 1" },
        where: ["a < n", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} kişilik bir yolcu grubunu evrensel küme kabul edelim. Bu gruptan {a} kişi gözlük takıyor. Gözlük takanların kümesi A ise A' (A'nın tümleyeni) kaç elemanlıdır?",
          "Take a group of {n} passengers as the universal set. {a} of them wear glasses. If A is the set of people wearing glasses, how many elements does A' (the complement of A) have?",
          "Eine Reisegruppe von {n} Personen sei die Grundmenge. {a} davon tragen eine Brille. Ist A die Menge der Brillenträger, wie viele Elemente hat A' (das Komplement von A)?"),
        steps: {
          tr: ["Tümleyen, evrensel kümede olup A'da olmayan elemanlardır.", "s(A') = s(E) − s(A).", "{n} − {a} = {x}."],
          en: ["The complement holds the elements of the universal set that are not in A.", "n(A') = n(U) − n(A).", "{n} − {a} = {x}."],
          de: ["Das Komplement enthält die Elemente der Grundmenge, die nicht in A sind.", "|A'| = |G| − |A|.", "{n} − {a} = {x}."],
        } },
      { vars: { a: { min: 2, max: 6 }, b: { min: 3, max: 8 }, x: "a * b", d1: "a + b", d2: "pow(2, a + b)", d3: "a * b - 1", d4: "pow(a, b)" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kafede {a} çeşit sandviç ve {b} çeşit içecek var. Sandviçler kümesi A, içecekler kümesi B olmak üzere, (sandviç, içecek) ikililerinden oluşan A × B kümesi kaç elemanlıdır?",
          "A café has {a} kinds of sandwich and {b} kinds of drink. With A the set of sandwiches and B the set of drinks, how many elements does the set A × B of (sandwich, drink) pairs have?",
          "Ein Café hat {a} Sandwichsorten und {b} Getränke. A sei die Menge der Sandwiches, B die der Getränke. Wie viele Elemente hat die Menge A × B der Paare (Sandwich, Getränk)?"),
        steps: {
          tr: ["A × B, ilk bileşeni A'dan, ikinci bileşeni B'den olan sıralı ikililerdir.", "Her sandviç her içecekle eşleşir: s(A × B) = s(A) · s(B).", "{a} · {b} = {x}."],
          en: ["A × B is the set of ordered pairs with the first entry from A and the second from B.", "Each sandwich pairs with each drink: n(A × B) = n(A) · n(B).", "{a} · {b} = {x}."],
          de: ["A × B ist die Menge der geordneten Paare mit erstem Element aus A und zweitem aus B.", "Jedes Sandwich passt zu jedem Getränk: |A × B| = |A| · |B|.", "{a} · {b} = {x}."],
        } },
      { vars: { a: { min: 1, max: 3 }, e: { min: 2, max: 5 }, b: "a + e", x: "pow(2, e)", d1: "pow(2, b)", d2: "pow(2, e) - 1", d3: "e", d4: "pow(2, b) - pow(2, a)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{a} elemanlı bir A kümesi, {b} elemanlı bir B kümesinin alt kümesidir. A ⊆ C ⊆ B koşulunu sağlayan kaç farklı C kümesi vardır?",
          "A set A with {a} elements is a subset of a set B with {b} elements. How many different sets C satisfy A ⊆ C ⊆ B?",
          "Eine Menge A mit {a} Elementen ist Teilmenge einer Menge B mit {b} Elementen. Wie viele Mengen C erfüllen A ⊆ C ⊆ B?"),
        steps: {
          tr: ["C, A'nın bütün elemanlarını mutlaka içerir.", "B'de olup A'da olmayan {e} elemanın her biri C'de olabilir ya da olmayabilir.", "2<sup>{e}</sup> = {x} küme. (Sık hata: B'nin bütün alt kümelerini, 2<sup>{b}</sup>, saymak.)"],
          en: ["C must contain all elements of A.", "Each of the {e} elements in B but not in A may or may not be in C.", "2<sup>{e}</sup> = {x} sets. (Common mistake: counting all subsets of B, 2<sup>{b}</sup>.)"],
          de: ["C enthält auf jeden Fall alle Elemente von A.", "Jedes der {e} Elemente aus B, die nicht in A sind, kann in C sein oder nicht.", "2<sup>{e}</sup> = {x} Mengen. (Häufiger Fehler: alle Teilmengen von B, 2<sup>{b}</sup>, zählen.)"],
        } },
    ],
  });

  // ---------- 2) Zor: olasılık 2 (kesirli cevap) ----------
  addO({
    id: "mat-tyt-olasilik-2", level: 3, kesir: true,
    vars: { m: { min: 3, max: 7 }, b: { min: 2, max: 6 }, x: "comb(m, 2) / comb(m + b, 2)", d1: "m / (m + b)", d2: "pow(m / (m + b), 2)", d3: "comb(m, 2) / perm(m + b, 2)", d4: "1 - comb(m, 2) / comb(m + b, 2)" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{m} kız ve {b} erkek öğrenci arasından rastgele 2 kişilik bir temsilci grubu seçiliyor. Seçilen iki kişinin de kız olma olasılığı kaçtır?",
      "A group of 2 representatives is chosen at random from {m} girls and {b} boys. What is the probability that both chosen are girls?",
      "Aus {m} Mädchen und {b} Jungen werden zufällig 2 Vertreter gewählt. Wie groß ist die Wahrscheinlichkeit, dass beide Mädchen sind?"),
    steps: {
      tr: ["Tüm seçimler: C({=m+b}, 2) = {=comb(m+b,2)}.", "İstenen seçimler: C({m}, 2) = {=comb(m,2)}.", "Olasılık: {=comb(m,2)}/{=comb(m+b,2)} = {=x:k}. (Sık hata: tek bir kişinin kız olma olasılığını vermek.)"],
      en: ["All choices: C({=m+b}, 2) = {=comb(m+b,2)}.", "Favourable choices: C({m}, 2) = {=comb(m,2)}.", "Probability: {=comb(m,2)}/{=comb(m+b,2)} = {=x:k}. (Common mistake: giving the probability for one person only.)"],
      de: ["Alle Auswahlen: C({=m+b}, 2) = {=comb(m+b,2)}.", "Günstige: C({m}, 2) = {=comb(m,2)}.", "Wahrscheinlichkeit: {=comb(m,2)}/{=comb(m+b,2)} = {=x:k}. (Häufiger Fehler: nur die Wahrscheinlichkeit für eine Person angeben.)"],
    },
    // Kurgular: iki kişilik seçim, koşullu olasılık, zarlarda en az bir toplam, yan yana oturma, en az birinin isabeti
    scenarios: [
      {},
      { vars: { N: { values: [30, 36, 40, 48, 50, 60, 72] }, x: "floor(N / 6) / floor(N / 2)", d1: "floor(N / 3) / N", d2: "1 / 6", d3: "floor(N / 6) / N", d4: "1 / 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "1 ile {N} arasındaki (ikisi de dahil) tam sayılardan biri rastgele seçiliyor. Seçilen sayının çift olduğu biliniyorsa 3'e de bölünebilme olasılığı kaçtır?",
          "An integer from 1 to {N} (inclusive) is chosen at random. Given that it is even, what is the probability that it is also divisible by 3?",
          "Eine ganze Zahl von 1 bis {N} (einschließlich) wird zufällig gewählt. Gegeben, dass sie gerade ist: Wie groß ist die Wahrscheinlichkeit, dass sie auch durch 3 teilbar ist?"),
        steps: {
          tr: ["Koşul örnek uzayı daraltır: yalnız çift sayılar, {=floor(N/2)} tane.", "Bunlardan 3'e de bölünenler 6'nın katlarıdır: {=floor(N/6)} tane.", "Olasılık: {=floor(N/6)}/{=floor(N/2)} = {=x:k}. (Sık hata: tüm {N} sayıya bölmek.)"],
          en: ["The condition shrinks the sample space to the even numbers: {=floor(N/2)} of them.", "Those also divisible by 3 are the multiples of 6: {=floor(N/6)}.", "Probability: {=floor(N/6)}/{=floor(N/2)} = {=x:k}. (Common mistake: dividing by all {N} numbers.)"],
          de: ["Die Bedingung verkleinert den Ergebnisraum auf die geraden Zahlen: {=floor(N/2)} Stück.", "Davon durch 3 teilbar sind die Vielfachen von 6: {=floor(N/6)}.", "Wahrscheinlichkeit: {=floor(N/6)}/{=floor(N/2)} = {=x:k}. (Häufiger Fehler: durch alle {N} Zahlen teilen.)"],
        } },
      { vars: { s: { min: 8, max: 11 }, x: "((13 - s) * (14 - s) / 2) / 36", d1: "(13 - s) / 36", d2: "(13 - s) / 11", d3: "((13 - s) * (14 - s) / 2) / 21", d4: "1 - ((13 - s) * (14 - s) / 2) / 36" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki zar birlikte atıldığında üst yüzlerdeki sayıların toplamının en az {s} olma olasılığı kaçtır?",
          "Two dice are rolled together. What is the probability that the numbers on top add up to at least {s}?",
          "Zwei Würfel werden zusammen geworfen. Wie groß ist die Wahrscheinlichkeit, dass die Augensumme mindestens {s} beträgt?"),
        steps: {
          tr: ["Tüm durumlar 36 sıralı ikilidir.", "Toplamı {s} ile 12 arasında olan ikililer sayılır: {=(13-s)*(14-s)/2} tane.", "Olasılık: {=(13-s)*(14-s)/2}/36 = {=x:k}."],
          en: ["There are 36 ordered pairs in all.", "Count the pairs whose sum is from {s} to 12: {=(13-s)*(14-s)/2}.", "Probability: {=(13-s)*(14-s)/2}/36 = {=x:k}."],
          de: ["Insgesamt gibt es 36 geordnete Paare.", "Paare mit Summe von {s} bis 12 zählen: {=(13-s)*(14-s)/2}.", "Wahrscheinlichkeit: {=(13-s)*(14-s)/2}/36 = {=x:k}."],
        } },
      { vars: { n: { min: 4, max: 9 }, x: "2 / n", d1: "1 / n", d2: "2 / (n - 1)", d3: "1 / (n - 1)", d4: "(n - 1) / n" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aralarında Can ile Ece'nin de bulunduğu {n} kişi, düz bir sıradaki {n} sandalyeye rastgele oturuyor. Can ile Ece'nin yan yana oturma olasılığı kaçtır?",
          "{n} people, among them Can and Ece, sit at random on {n} chairs in a straight row. What is the probability that Can and Ece sit next to each other?",
          "{n} Personen, darunter Can und Ece, setzen sich zufällig auf {n} Stühle in einer Reihe. Wie groß ist die Wahrscheinlichkeit, dass Can und Ece nebeneinander sitzen?"),
        steps: {
          tr: ["Tüm oturma biçimleri: {n}!.", "Can ile Ece tek kişi gibi düşünülür: ({=n-1})! · 2 (kendi aralarında 2 sıralama).", "Olasılık: 2 · ({=n-1})! / {n}! = 2/{n} = {=x:k}. (Sık hata: kendi aralarındaki 2 sıralamayı unutmak.)"],
          en: ["All seatings: {n}!.", "Treat Can and Ece as one block: ({=n-1})! · 2 (2 orders within the block).", "Probability: 2 · ({=n-1})! / {n}! = 2/{n} = {=x:k}. (Common mistake: forgetting the 2 orders within the block.)"],
          de: ["Alle Sitzordnungen: {n}!.", "Can und Ece als ein Block: ({=n-1})! · 2 (2 Reihenfolgen im Block).", "Wahrscheinlichkeit: 2 · ({=n-1})! / {n}! = 2/{n} = {=x:k}. (Häufiger Fehler: die 2 Reihenfolgen im Block vergessen.)"],
        } },
      { vars: { p: { values: [1, 2, 3] }, q: { values: [3, 4, 5] }, r: { values: [1, 2] }, t: { values: [3, 5, 6] }, x: "1 - (1 - p / q) * (1 - r / t)", d1: "p / q + r / t", d2: "(p / q) * (r / t)", d3: "(1 - p / q) * (1 - r / t)", d4: "(p / q + r / t) / 2" },
        where: ["p < q", "r < t", "p / q != r / t", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir okçunun hedefi vurma olasılığı {p}/{q}, ikinci bir okçununki ise {r}/{t} olarak veriliyor; atışlar birbirinden bağımsızdır. İkisi birer atış yaptığında hedefin en az bir kez vurulma olasılığı kaçtır?",
          "One archer hits the target with probability {p}/{q}, a second with probability {r}/{t}, independently. If each shoots once, what is the probability that the target is hit at least once?",
          "Ein Bogenschütze trifft mit Wahrscheinlichkeit {p}/{q}, ein zweiter mit {r}/{t}, unabhängig voneinander. Beide schießen einmal. Wie groß ist die Wahrscheinlichkeit, dass das Ziel mindestens einmal getroffen wird?"),
        steps: {
          tr: ["Tümleyen olay: ikisi de ıskalar.", "İkisinin de ıskalama olasılığı: (1 − {p}/{q}) · (1 − {r}/{t}) = {=(1-p/q)*(1-r/t):k}.", "En az bir isabet: 1 − {=(1-p/q)*(1-r/t):k} = {=x:k}. (Sık hata: olasılıkları toplamak.)"],
          en: ["Complement: both miss.", "Probability both miss: (1 − {p}/{q}) · (1 − {r}/{t}) = {=(1-p/q)*(1-r/t):k}.", "At least one hit: 1 − {=(1-p/q)*(1-r/t):k} = {=x:k}. (Common mistake: adding the probabilities.)"],
          de: ["Gegenereignis: beide verfehlen.", "Wahrscheinlichkeit, dass beide verfehlen: (1 − {p}/{q}) · (1 − {r}/{t}) = {=(1-p/q)*(1-r/t):k}.", "Mindestens ein Treffer: 1 − {=(1-p/q)*(1-r/t):k} = {=x:k}. (Häufiger Fehler: die Wahrscheinlichkeiten addieren.)"],
        } },
    ],
  });

  // ---------- 3) Orta: polinomlarda katsayılar ----------
  addPol({
    id: "mat-tyt-polinom-katsayi", level: 2,
    vars: { a: { min: 1, max: 3 }, b: { min: 1, max: 3 }, n: { min: 2, max: 4 }, x: "pow(a + b, n)", d1: "pow(a, n) + pow(b, n)", d2: "(a + b) * n", d3: "pow(b, n)", d4: "pow(a + b, n) - 1" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "P(x) = ({poly:a,b})<sup>{n}</sup> polinomunun katsayılar toplamı kaçtır?",
      "What is the sum of the coefficients of P(x) = ({poly:a,b})<sup>{n}</sup>?",
      "Wie groß ist die Summe der Koeffizienten von P(x) = ({poly:a,b})<sup>{n}</sup>?"),
    steps: {
      tr: ["Katsayılar toplamı P(1)'dir; açmaya gerek yoktur.", "P(1) = ({a} + {b})<sup>{n}</sup> = {=a+b}<sup>{n}</sup>.", "= {x}. (Sık hata: yalnız uç terimlerin katsayılarını toplamak.)"],
      en: ["The sum of the coefficients is P(1); no need to expand.", "P(1) = ({a} + {b})<sup>{n}</sup> = {=a+b}<sup>{n}</sup>.", "= {x}. (Common mistake: adding only the coefficients of the outer terms.)"],
      de: ["Die Summe der Koeffizienten ist P(1); Ausmultiplizieren ist unnötig.", "P(1) = ({a} + {b})<sup>{n}</sup> = {=a+b}<sup>{n}</sup>.", "= {x}. (Häufiger Fehler: nur die Koeffizienten der äußeren Terme addieren.)"],
    },
    // Kurgular: kuvvetin katsayılar toplamı, kuvvetin sabit terimi, çarpımın baş katsayısı, eşit polinomlardan parametre, P(2x − 1) katsayılar toplamı
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 4 }, n: { min: 2, max: 5 }, x: "pow(0 - a, n)", d1: "pow(a, n)", d2: "0 - a * n", d3: "a * n", d4: "pow(0 - a, n) + 1" },
        where: ["a > 1", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) = (x − {a})<sup>{n}</sup> polinomunun sabit terimi kaçtır?",
          "What is the constant term of P(x) = (x − {a})<sup>{n}</sup>?",
          "Wie lautet das absolute Glied von P(x) = (x − {a})<sup>{n}</sup>?"),
        steps: {
          tr: ["Sabit terim P(0)'dır.", "P(0) = (0 − {a})<sup>{n}</sup> = (−{a})<sup>{n}</sup>.", "= {x}. (Sık hata: işareti göz ardı etmek; {n} {if:n%2==0|çift|tek} olduğundan sonuç {if:n%2==0|pozitif|negatif}tir.)"],
          en: ["The constant term is P(0).", "P(0) = (0 − {a})<sup>{n}</sup> = (−{a})<sup>{n}</sup>.", "= {x}. (Common mistake: ignoring the sign; {n} is {if:n%2==0|even|odd}, so the result is {if:n%2==0|positive|negative}.)"],
          de: ["Das absolute Glied ist P(0).", "P(0) = (0 − {a})<sup>{n}</sup> = (−{a})<sup>{n}</sup>.", "= {x}. (Häufiger Fehler: das Vorzeichen übersehen; {n} ist {if:n%2==0|gerade|ungerade}, also ist das Ergebnis {if:n%2==0|positiv|negativ}.)"],
        } },
      { vars: { a: { min: 2, max: 5 }, b: { min: 2, max: 6 }, c: { min: 1, max: 9 }, x: "a * b", d1: "a + b", d2: "a * b * c", d3: "b", d4: "a * b + c" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) = ({poly:a,0,c}) · ({poly:b,-1}) polinomunun baş katsayısı (en yüksek dereceli teriminin katsayısı) kaçtır?",
          "What is the leading coefficient (the coefficient of the highest-degree term) of P(x) = ({poly:a,0,c}) · ({poly:b,-1})?",
          "Wie lautet der Leitkoeffizient (Koeffizient des Terms höchsten Grades) von P(x) = ({poly:a,0,c}) · ({poly:b,-1})?"),
        steps: {
          tr: ["En yüksek dereceli terim, iki çarpanın en yüksek dereceli terimlerinin çarpımıdır.", "{a}x² · {b}x = {=a*b}x³.", "Baş katsayı: {x}."],
          en: ["The highest-degree term is the product of the highest-degree terms of the factors.", "{a}x² · {b}x = {=a*b}x³.", "Leading coefficient: {x}."],
          de: ["Der Term höchsten Grades ist das Produkt der höchsten Terme der Faktoren.", "{a}x² · {b}x = {=a*b}x³.", "Leitkoeffizient: {x}."],
        } },
      { vars: { p: { min: 2, max: 7 }, q: { min: 2, max: 9 }, c: { min: 1, max: 9 }, m: "p + 2", n: "q - 1", x: "m + n", d1: "p + q", d2: "m * n", d3: "m - n", d4: "m + n + 2" },
        where: ["m != n", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "(m − 2)x² + (n + 1)x + {c} = {p}x² + {q}x + {c} eşitliği her x için doğru olduğuna göre m + n kaçtır?",
          "The equality (m − 2)x² + (n + 1)x + {c} = {p}x² + {q}x + {c} holds for every x. What is m + n?",
          "Die Gleichung (m − 2)x² + (n + 1)x + {c} = {p}x² + {q}x + {c} gilt für alle x. Wie groß ist m + n?"),
        steps: {
          tr: ["İki polinom eşitse aynı dereceli terimlerin katsayıları eşittir.", "m − 2 = {p} ⇒ m = {m}; n + 1 = {q} ⇒ n = {n}.", "m + n = {x}."],
          en: ["Two equal polynomials have equal coefficients for each power.", "m − 2 = {p} ⇒ m = {m}; n + 1 = {q} ⇒ n = {n}.", "m + n = {x}."],
          de: ["Gleiche Polynome haben gleiche Koeffizienten bei jeder Potenz.", "m − 2 = {p} ⇒ m = {m}; n + 1 = {q} ⇒ n = {n}.", "m + n = {x}."],
        } },
      { vars: { a: { min: 1, max: 5 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, x: "a + b + c", d1: "4 * a + 2 * b + c", d2: "a - b + c", d3: "c", d4: "a + b + c + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "P(x) = {poly:a,b,c} olduğuna göre P(2x − 1) polinomunun katsayılar toplamı kaçtır?",
          "Given P(x) = {poly:a,b,c}, what is the sum of the coefficients of P(2x − 1)?",
          "Es gilt P(x) = {poly:a,b,c}. Wie groß ist die Summe der Koeffizienten von P(2x − 1)?"),
        steps: {
          tr: ["Q(x) = P(2x − 1) ise katsayılar toplamı Q(1)'dir.", "Q(1) = P(2 · 1 − 1) = P(1).", "P(1) = {a} + {b} + {c} = {x}. (Sık hata: P(2) hesaplamak.)"],
          en: ["If Q(x) = P(2x − 1), the sum of its coefficients is Q(1).", "Q(1) = P(2 · 1 − 1) = P(1).", "P(1) = {a} + {b} + {c} = {x}. (Common mistake: computing P(2).)"],
          de: ["Ist Q(x) = P(2x − 1), so ist die Koeffizientensumme Q(1).", "Q(1) = P(2 · 1 − 1) = P(1).", "P(1) = {a} + {b} + {c} = {x}. (Häufiger Fehler: P(2) berechnen.)"],
        } },
    ],
  });

  // ---------- 4) Kolay: yüzde problemleri ----------
  addP({
    id: "mat-tyt-yuzde-problemi", level: 1,
    vars: { P: { values: [200, 300, 400, 500, 800, 1000, 1200, 1500] }, p: { values: [10, 15, 20, 25, 30, 40] }, x: "P * (100 + p) / 100", d1: "P + p", d2: "P * p / 100", d3: "P * (100 - p) / 100", d4: "P * (100 + 2 * p) / 100" },
    where: ["x == round(x)", ...POS, ...distinct(ANS)],
    answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Fiyatı {P} TL olan bir ayakkabıya %{p} zam yapılıyor. Ayakkabının yeni fiyatı kaç TL olur?",
      "A pair of shoes costing {P} TL goes up in price by {p}%. What is the new price in TL?",
      "Ein Paar Schuhe kostet {P} TL und wird um {p} % teurer. Wie viele TL kostet es jetzt?"),
    steps: {
      tr: ["Zam miktarı: {P} · {p}/100 = {=P*p/100} TL.", "Yeni fiyat = eski fiyat + zam.", "{P} + {=P*p/100} = {x} TL. (Sık hata: yalnız zam miktarını vermek.)"],
      en: ["Increase: {P} · {p}/100 = {=P*p/100} TL.", "New price = old price + increase.", "{P} + {=P*p/100} = {x} TL. (Common mistake: giving only the increase.)"],
      de: ["Aufschlag: {P} · {p}/100 = {=P*p/100} TL.", "Neuer Preis = alter Preis + Aufschlag.", "{P} + {=P*p/100} = {x} TL. (Häufiger Fehler: nur den Aufschlag angeben.)"],
    },
    // Kurgular: zamlı fiyat, indirimli fiyattan ilk fiyat, sınıftaki oran, yüzdesi verilen sayı, nüfus artışı
    scenarios: [
      {},
      { vars: { x: { values: [200, 300, 400, 500, 600, 800, 1000] }, p: { values: [10, 20, 25, 40, 50] }, S: "x * (100 - p) / 100", d1: "S + S * p / 100", d2: "S + p", d3: "S * (100 - p) / 100", d4: "x + 50" },
        where: ["S == round(S)", "d1 == round(d1)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "%{p} indirimle {S} TL'ye satılan bir çantanın indirimden önceki fiyatı kaç TL'dir?",
          "A bag is sold for {S} TL after a {p}% discount. What was its price before the discount, in TL?",
          "Eine Tasche kostet nach {p} % Rabatt {S} TL. Wie viele TL kostete sie vor dem Rabatt?"),
        steps: {
          tr: ["İndirimden sonra ilk fiyatın %{=100-p} kadarı kalır.", "İlk fiyat F ise F · {=100-p}/100 = {S}.", "F = {S} · 100 / {=100-p} = {x} TL. (Sık hata: {S} TL'ye %{p} ekleyip {=S+S*p/100} bulmak.)"],
          en: ["After the discount, {=100-p}% of the original price remains.", "If the original price is F, then F · {=100-p}/100 = {S}.", "F = {S} · 100 / {=100-p} = {x} TL. (Common mistake: adding {p}% to {S} TL to get {=S+S*p/100}.)"],
          de: ["Nach dem Rabatt bleiben {=100-p} % des Ausgangspreises.", "Ist der Ausgangspreis F, so gilt F · {=100-p}/100 = {S}.", "F = {S} · 100 / {=100-p} = {x} TL. (Häufiger Fehler: {p} % zu {S} TL addieren und {=S+S*p/100} erhalten.)"],
        } },
      { vars: { M: { values: [20, 25, 30, 32, 36, 40] }, p: { values: [25, 40, 45, 50, 55, 60, 75] }, x: "M * p / 100", d1: "M - M * p / 100", d2: "p", d3: "M * p / 10", d4: "M * p / 100 + 2" },
        where: ["x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{M} kişilik bir sınıftaki öğrencilerin %{p} kadarı okula otobüsle geliyor. Okula otobüsle gelen kaç öğrenci vardır?",
          "{p}% of the {M} students in a class come to school by bus. How many students come by bus?",
          "{p} % der {M} Lernenden einer Klasse kommen mit dem Bus zur Schule. Wie viele sind das?"),
        steps: {
          tr: ["%{p}, yüzde {p} demektir: {p}/100.", "{M} · {p}/100.", "= {x} öğrenci."],
          en: ["{p}% means {p} out of 100: {p}/100.", "{M} · {p}/100.", "= {x} students."],
          de: ["{p} % bedeutet {p} von 100: {p}/100.", "{M} · {p}/100.", "= {x} Lernende."],
        } },
      { vars: { p: { values: [4, 5, 8, 12, 15, 20, 25, 30] }, x: { values: [40, 60, 80, 100, 120, 150, 200, 250, 300] }, A: "x * p / 100", d1: "A * p", d2: "A * 100 / (100 - p)", d3: "A + p", d4: "x / 2" },
        where: ["A == round(A)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sayının yüzde {p} kadarı {A} olduğuna göre bu sayı kaçtır?",
          "{p} percent of a number is {A}. What is the number?",
          "{p} Prozent einer Zahl sind {A}. Wie heißt die Zahl?"),
        steps: {
          tr: ["Sayı S ise S · {p}/100 = {A}.", "S = {A} · 100 / {p}.", "S = {x}."],
          en: ["If the number is N, then N · {p}/100 = {A}.", "N = {A} · 100 / {p}.", "N = {x}."],
          de: ["Ist die Zahl N, so gilt N · {p}/100 = {A}.", "N = {A} · 100 / {p}.", "N = {x}."],
        } },
      { vars: { N: { values: [20000, 40000, 50000, 80000, 120000, 200000] }, p: { values: [2, 3, 4, 5, 10] }, x: "N * (100 + p) / 100", d1: "N + p * 100", d2: "N * p / 100", d3: "N * (100 + 2 * p) / 100", d4: "N * (100 - p) / 100" },
        where: ["x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Nüfusu {N} olan bir ilçenin nüfusu bir yılda %{p} artıyor. Bir yıl sonra ilçenin nüfusu kaç olur?",
          "A district has a population of {N}, which grows by {p}% in one year. What is the population after one year?",
          "Ein Bezirk hat {N} Einwohner; die Zahl wächst in einem Jahr um {p} %. Wie viele Einwohner sind es nach einem Jahr?"),
        steps: {
          tr: ["Artış: {N} · {p}/100 = {=N*p/100} kişi.", "Yeni nüfus = eski nüfus + artış.", "{N} + {=N*p/100} = {x}."],
          en: ["Increase: {N} · {p}/100 = {=N*p/100} people.", "New population = old population + increase.", "{N} + {=N*p/100} = {x}."],
          de: ["Zuwachs: {N} · {p}/100 = {=N*p/100} Personen.", "Neue Zahl = alte Zahl + Zuwachs.", "{N} + {=N*p/100} = {x}."],
        } },
    ],
  });
})();
