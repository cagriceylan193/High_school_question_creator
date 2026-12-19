// MATEMATİK · TYT temel matematik — Rasyonel sayılar 2 ve zor problemler (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-rasyonel2.js bağımsız olarak (terimleri tek tek toplayarak, problemleri adım adım yürüterek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 9, celdiriciIsaret: true, ...t });
  const addR = add("mat-rasyonel"), addP = add("mat-problemler");
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Orta: devirli ondalık sayıyı kesre çevirme ----------
  addR({
    id: "mat-tyt-devirli-ondalik", level: 2, kesir: true,
    vars: { a: { min: 1, max: 9 }, b: { min: 0, max: 9 }, x: "(10 * a + b) / 99", d1: "(10 * a + b) / 100", d2: "(10 * a + b) / 90", d3: "(10 * a + b) / 9", d4: "(10 * a + b - a) / 90" },
    where: ["a != b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Virgülden sonra \"{a}{b}\" ikilisi sonsuza kadar tekrar eden 0,{a}{b}{a}{b}{a}{b}… sayısının kesir biçimi aşağıdakilerden hangisidir?",
      "The digits \"{a}{b}\" repeat forever after the decimal point in 0.{a}{b}{a}{b}{a}{b}… Which fraction is equal to this number?",
      "Bei 0,{a}{b}{a}{b}{a}{b}… wiederholt sich die Ziffernfolge „{a}{b}“ nach dem Komma endlos. Welcher Bruch ist gleich dieser Zahl?"),
    steps: {
      tr: ["x = 0,{a}{b}{a}{b}… olsun; devreden kısım iki basamaklı olduğundan 100 ile çarpılır.", "100x = {a}{b},{a}{b}{a}{b}…; çıkarınca 99x = {=10*a+b}.", "x = {=10*a+b}/99 = {=x:k}. (Sık hata: 100'e bölmek; o, devretmeyen 0,{a}{b} olurdu.)"],
      en: ["Let x = 0.{a}{b}{a}{b}…; the repeating block has two digits, so multiply by 100.", "100x = {a}{b}.{a}{b}{a}{b}…; subtracting gives 99x = {=10*a+b}.", "x = {=10*a+b}/99 = {=x:k}. (Common mistake: dividing by 100, which would be the terminating 0.{a}{b}.)"],
      de: ["Sei x = 0,{a}{b}{a}{b}…; die Periode hat zwei Stellen, also mit 100 multiplizieren.", "100x = {a}{b},{a}{b}{a}{b}…; Subtraktion ergibt 99x = {=10*a+b}.", "x = {=10*a+b}/99 = {=x:k}. (Häufiger Fehler: durch 100 teilen; das wäre das abbrechende 0,{a}{b}.)"],
    },
    // Kurgular: iki basamaklı devir, devri ikinci basamakta başlayan, tam kısmı olan, iki devirli sayının toplamı, devirli sayının çarpmaya göre tersi
    scenarios: [
      {},
      { vars: { a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, x: "(10 * a + b - a) / 90", d1: "(10 * a + b) / 90", d2: "(10 * a + b) / 99", d3: "(10 * a + b - a) / 99", d4: "(10 * a + b) / 100" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalnız ikinci basamaktaki {b} rakamının sonsuza kadar tekrar ettiği 0,{a}{b}{b}{b}… sayısının kesir biçimi hangisidir?",
          "In 0.{a}{b}{b}{b}… only the second digit {b} repeats forever. Which fraction is equal to this number?",
          "Bei 0,{a}{b}{b}{b}… wiederholt sich nur die zweite Ziffer {b} endlos. Welcher Bruch ist gleich dieser Zahl?"),
        steps: {
          tr: ["Kural: (tüm basamaklar − devretmeyen kısım) / (devreden basamak kadar 9, devretmeyen basamak kadar 0).", "({a}{b} − {a}) / 90 = {=9*a+b}/90.", "Sadeleştirince: {=x:k}. (Sık hata: devretmeyen {a} sayısını çıkarmamak.)"],
          en: ["Rule: (all digits − non-repeating part) / (a 9 for each repeating digit, a 0 for each non-repeating digit).", "({a}{b} − {a}) / 90 = {=9*a+b}/90.", "Simplified: {=x:k}. (Common mistake: not subtracting the non-repeating {a}.)"],
          de: ["Regel: (alle Ziffern − nichtperiodischer Teil) / (eine 9 je Periodenziffer, eine 0 je Vorperiodenziffer).", "({a}{b} − {a}) / 90 = {=9*a+b}/90.", "Gekürzt: {=x:k}. (Häufiger Fehler: die Vorperiode {a} nicht abziehen.)"],
        } },
      { vars: { c: { min: 1, max: 4 }, a: { min: 1, max: 8 }, x: "c + a / 9", d1: "c + a / 10", d2: "(c + a) / 9", d3: "c * a / 9", d4: "c + a / 99" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Virgülden sonraki {a} rakamı sonsuza kadar tekrar eden {c},{a}{a}{a}… sayısı hangi kesre eşittir?",
          "In {c}.{a}{a}{a}… the digit {a} after the decimal point repeats forever. Which fraction is this number equal to?",
          "Bei {c},{a}{a}{a}… wiederholt sich die Ziffer {a} nach dem Komma endlos. Welchem Bruch ist die Zahl gleich?"),
        steps: {
          tr: ["Tam kısım ile devirli kısım ayrılır: {c} + 0,{a}{a}{a}…", "0,{a}{a}{a}… = {a}/9.", "{c} + {a}/9 = {=9*c+a}/9 = {=x:k}."],
          en: ["Split the whole part and the repeating part: {c} + 0.{a}{a}{a}…", "0.{a}{a}{a}… = {a}/9.", "{c} + {a}/9 = {=9*c+a}/9 = {=x:k}."],
          de: ["Ganzen Teil und Periode trennen: {c} + 0,{a}{a}{a}…", "0,{a}{a}{a}… = {a}/9.", "{c} + {a}/9 = {=9*c+a}/9 = {=x:k}."],
        } },
      { vars: { a: { min: 1, max: 7 }, b: { min: 1, max: 7 }, x: "(a + b) / 9", d1: "(a + b) / 10", d2: "(a + b) / 18", d3: "a * b / 9", d4: "(a + b) / 99" },
        where: ["a != b", "a + b <= 8", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "0,{a}{a}{a}… + 0,{b}{b}{b}… toplamının sonucu hangi kesirdir? (Her iki sayıda da virgülden sonraki rakam sonsuza kadar tekrar eder.)",
          "What fraction is 0.{a}{a}{a}… + 0.{b}{b}{b}…? (In both numbers the digit after the decimal point repeats forever.)",
          "Welcher Bruch ist 0,{a}{a}{a}… + 0,{b}{b}{b}…? (In beiden Zahlen wiederholt sich die Ziffer nach dem Komma endlos.)"),
        steps: {
          tr: ["0,{a}{a}{a}… = {a}/9 ve 0,{b}{b}{b}… = {b}/9.", "Paydalar eşit: ({a} + {b})/9.", "Sonuç: {=x:k}. (Sık hata: devirli sayıları 10'a bölünmüş gibi almak.)"],
          en: ["0.{a}{a}{a}… = {a}/9 and 0.{b}{b}{b}… = {b}/9.", "Same denominators: ({a} + {b})/9.", "Result: {=x:k}. (Common mistake: treating the repeating decimals as tenths.)"],
          de: ["0,{a}{a}{a}… = {a}/9 und 0,{b}{b}{b}… = {b}/9.", "Gleiche Nenner: ({a} + {b})/9.", "Ergebnis: {=x:k}. (Häufiger Fehler: die periodischen Zahlen wie Zehntel behandeln.)"],
        } },
      { vars: { a: { values: [2, 4, 5, 7, 8] }, x: "9 / a", d1: "10 / a", d2: "a / 9", d3: "99 / a", d4: "9 / (a + 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "y = 0,{a}{a}{a}… (virgülden sonraki {a} rakamı sonsuza kadar tekrar ediyor) olduğuna göre 1/y kaçtır?",
          "Let y = 0.{a}{a}{a}… (the digit {a} after the decimal point repeats forever). What is 1/y?",
          "Sei y = 0,{a}{a}{a}… (die Ziffer {a} nach dem Komma wiederholt sich endlos). Wie groß ist 1/y?"),
        steps: {
          tr: ["y = {a}/9.", "Çarpmaya göre tersi pay ile paydanın yer değiştirmesidir.", "1/y = 9/{a} = {=x:k}. (Sık hata: y'yi {a}/10 sanıp 10/{a} bulmak.)"],
          en: ["y = {a}/9.", "The reciprocal swaps numerator and denominator.", "1/y = 9/{a} = {=x:k}. (Common mistake: taking y as {a}/10 and getting 10/{a}.)"],
          de: ["y = {a}/9.", "Der Kehrwert vertauscht Zähler und Nenner.", "1/y = 9/{a} = {=x:k}. (Häufiger Fehler: y als {a}/10 nehmen und 10/{a} erhalten.)"],
        } },
    ],
  });

  // ---------- 2) Zor: terimleri sadeleşen toplamlar ve çarpımlar ----------
  addR({
    id: "mat-tyt-sadelesen-toplam", level: 3, kesir: true,
    vars: { n: { min: 5, max: 20 }, x: "n / (n + 1)", d1: "1 / (n + 1)", d2: "(n - 1) / n", d3: "(n + 1) / n", d4: "1 / n" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "1/(1·2) + 1/(2·3) + 1/(3·4) + … + 1/({n}·{=n+1}) toplamı kaçtır?",
      "What is the sum 1/(1·2) + 1/(2·3) + 1/(3·4) + … + 1/({n}·{=n+1})?",
      "Wie groß ist die Summe 1/(1·2) + 1/(2·3) + 1/(3·4) + … + 1/({n}·{=n+1})?"),
    steps: {
      tr: ["Her terim iki kesrin farkıdır: 1/(k·(k + 1)) = 1/k − 1/(k + 1).", "Toplam: (1 − 1/2) + (1/2 − 1/3) + … + (1/{n} − 1/{=n+1}); aradaki terimler birbirini götürür.", "Kalan: 1 − 1/{=n+1} = {=x:k}."],
      en: ["Each term is a difference of two fractions: 1/(k·(k + 1)) = 1/k − 1/(k + 1).", "Sum: (1 − 1/2) + (1/2 − 1/3) + … + (1/{n} − 1/{=n+1}); the middle terms cancel.", "What remains: 1 − 1/{=n+1} = {=x:k}."],
      de: ["Jeder Summand ist eine Differenz zweier Brüche: 1/(k·(k + 1)) = 1/k − 1/(k + 1).", "Summe: (1 − 1/2) + (1/2 − 1/3) + … + (1/{n} − 1/{=n+1}); die mittleren Glieder heben sich auf.", "Es bleibt: 1 − 1/{=n+1} = {=x:k}."],
    },
    // Kurgular: ardışık çarpımların tersleri, (1 − 1/k) çarpımı, (1 + 1/k) çarpımı, ardışık tek sayılar, yarımların toplamı
    scenarios: [
      {},
      { vars: { n: { min: 5, max: 20 }, x: "1 / n", d1: "(n - 1) / n", d2: "1 / (n - 1)", d3: "1 / (2 * n)", d4: "1 / (n + 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "(1 − 1/2) · (1 − 1/3) · (1 − 1/4) · … · (1 − 1/{n}) çarpımı kaçtır?",
          "What is the product (1 − 1/2) · (1 − 1/3) · (1 − 1/4) · … · (1 − 1/{n})?",
          "Wie groß ist das Produkt (1 − 1/2) · (1 − 1/3) · (1 − 1/4) · … · (1 − 1/{n})?"),
        steps: {
          tr: ["Her parantez tek kesir olarak yazılır: 1/2 · 2/3 · 3/4 · … · {=n-1}/{n}.", "Her payın bir önceki paydayla sadeleştiği görülür.", "Geriye ilk pay ile son payda kalır: 1/{n} = {=x:k}."],
          en: ["Write each bracket as one fraction: 1/2 · 2/3 · 3/4 · … · {=n-1}/{n}.", "Each numerator cancels with the previous denominator.", "Only the first numerator and the last denominator remain: 1/{n} = {=x:k}."],
          de: ["Jede Klammer als einen Bruch schreiben: 1/2 · 2/3 · 3/4 · … · {=n-1}/{n}.", "Jeder Zähler kürzt sich mit dem vorigen Nenner.", "Es bleiben der erste Zähler und der letzte Nenner: 1/{n} = {=x:k}."],
        } },
      { vars: { n: { min: 5, max: 20 }, x: "(n + 1) / 2", d1: "(n + 1) / n", d2: "n / 2", d3: "(n + 2) / 2", d4: "(n - 1) / 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kumbaradaki para birinci ay kendisinin 1/2'si kadar, ikinci ay 1/3'ü kadar, üçüncü ay 1/4'ü kadar artıyor ve bu böyle sürüp son ay 1/{n} kadar artıyor. Sonunda para, başlangıçtakinin kaç katı olur?",
          "The money in a piggy bank grows by 1/2 of itself in the first month, by 1/3 in the second month, by 1/4 in the third, and so on, until it grows by 1/{n} in the last month. How many times the starting amount is it in the end?",
          "Das Geld in einer Spardose wächst im ersten Monat um 1/2 seines Werts, im zweiten um 1/3, im dritten um 1/4 und so weiter, im letzten Monat um 1/{n}. Das Wievielfache des Anfangsbetrags ist es am Ende?"),
        steps: {
          tr: ["Her ay para (1 + 1/k) ile çarpılır; çarpanlar tek kesir olarak yazılır: 3/2 · 4/3 · 5/4 · … · {=n+1}/{n}.", "Her payda bir sonraki payla sadeleşir.", "Geriye son pay ile ilk payda kalır: {=n+1}/2 = {=x:k}."],
          en: ["Each month the money is multiplied by (1 + 1/k); written as single fractions: 3/2 · 4/3 · 5/4 · … · {=n+1}/{n}.", "Each denominator cancels with the next numerator.", "The last numerator and the first denominator remain: {=n+1}/2 = {=x:k}."],
          de: ["Jeden Monat wird das Geld mit (1 + 1/k) multipliziert; als einzelne Brüche: 3/2 · 4/3 · 5/4 · … · {=n+1}/{n}.", "Jeder Nenner kürzt sich mit dem nächsten Zähler.", "Es bleiben der letzte Zähler und der erste Nenner: {=n+1}/2 = {=x:k}."],
        } },
      { vars: { n: { min: 5, max: 12 }, m: "2 * n - 1", x: "n / (2 * n + 1)", d1: "2 * n / (2 * n + 1)", d2: "1 / (2 * n + 1)", d3: "n / (2 * n - 1)", d4: "(n + 1) / (2 * n + 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "S = 1/3 + 1/15 + 1/35 + … + 1/{=m*(m+2)} toplamında her terimin paydası ardışık iki tek sayının çarpımıdır. Buna göre S kaçtır?",
          "In the sum S = 1/3 + 1/15 + 1/35 + … + 1/{=m*(m+2)}, every denominator is the product of two consecutive odd numbers. What is S?",
          "In der Summe S = 1/3 + 1/15 + 1/35 + … + 1/{=m*(m+2)} ist jeder Nenner das Produkt zweier aufeinanderfolgender ungerader Zahlen. Wie groß ist S?"),
        steps: {
          tr: ["Paydalar 1·3, 3·5, …, {m}·{=m+2} biçimindedir. Paydadaki çarpanların farkı 2 olduğu için: 1/(k·(k + 2)) = (1/2) · (1/k − 1/(k + 2)).", "Toplam: (1/2) · (1 − 1/3 + 1/3 − 1/5 + … + 1/{m} − 1/{=m+2}) = (1/2) · (1 − 1/{=m+2}).", "= (1/2) · {=m+1}/{=m+2} = {=x:k}. (Sık hata: 1/2 çarpanını unutmak.)"],
          en: ["The denominators are 1·3, 3·5, …, {m}·{=m+2}. The factors in each denominator differ by 2, so 1/(k·(k + 2)) = (1/2) · (1/k − 1/(k + 2)).", "Sum: (1/2) · (1 − 1/3 + 1/3 − 1/5 + … + 1/{m} − 1/{=m+2}) = (1/2) · (1 − 1/{=m+2}).", "= (1/2) · {=m+1}/{=m+2} = {=x:k}. (Common mistake: forgetting the factor 1/2.)"],
          de: ["Die Nenner sind 1·3, 3·5, …, {m}·{=m+2}. Die Faktoren im Nenner unterscheiden sich um 2, also 1/(k·(k + 2)) = (1/2) · (1/k − 1/(k + 2)).", "Summe: (1/2) · (1 − 1/3 + 1/3 − 1/5 + … + 1/{m} − 1/{=m+2}) = (1/2) · (1 − 1/{=m+2}).", "= (1/2) · {=m+1}/{=m+2} = {=x:k}. (Häufiger Fehler: den Faktor 1/2 vergessen.)"],
        } },
      { vars: { n: { min: 3, max: 8 }, x: "1 - 1 / pow(2, n)", d1: "1 / pow(2, n)", d2: "1", d3: "1 - 1 / pow(2, n + 1)", d4: "n / pow(2, n)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir pastanın önce yarısı, sonra kalanın yarısı, sonra yine kalanın yarısı yeniyor ve bu böyle toplam {n} kez sürüyor. Pastanın kaçta kaçı yenmiştir?",
          "First half of a cake is eaten, then half of what is left, then again half of what is left, and so on, {n} times in all. What fraction of the cake has been eaten?",
          "Von einem Kuchen wird zuerst die Hälfte gegessen, dann die Hälfte des Rests, dann wieder die Hälfte des Rests, insgesamt {n}-mal. Welcher Anteil des Kuchens ist gegessen?"),
        steps: {
          tr: ["Her seferde kalan yarıya iner: {n} kez sonra kalan (1/2)<sup>{n}</sup> = 1/{=pow(2,n)}.", "Yenen kısım = 1 − kalan.", "1 − 1/{=pow(2,n)} = {=x:k}. (Aynı sonuç 1/2 + 1/4 + … + 1/{=pow(2,n)} toplamıdır.)"],
          en: ["Each time the remainder halves: after {n} times, (1/2)<sup>{n}</sup> = 1/{=pow(2,n)} is left.", "Eaten part = 1 − what is left.", "1 − 1/{=pow(2,n)} = {=x:k}. (The same as the sum 1/2 + 1/4 + … + 1/{=pow(2,n)}.)"],
          de: ["Jedes Mal halbiert sich der Rest: nach {n}-mal bleibt (1/2)<sup>{n}</sup> = 1/{=pow(2,n)}.", "Gegessener Teil = 1 − Rest.", "1 − 1/{=pow(2,n)} = {=x:k}. (Dasselbe wie die Summe 1/2 + 1/4 + … + 1/{=pow(2,n)}.)"],
        } },
    ],
  });

  // ---------- 3) Zor: çok adımlı problemler ----------
  addP({
    id: "mat-tyt-cok-adimli-problem", level: 3,
    vars: { p: { values: [10, 20, 25, 30, 40] }, q: { values: [10, 20, 25, 30, 50] }, x: "100 - (100 - p) * (100 - q) / 100", d1: "p + q", d2: "abs(p - q)", d3: "(p + q) / 2", d4: "p * q / 100" },
    where: ["p != q", "x == round(x)", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir mağaza bir ürünün fiyatında önce %{p} indirim yapıyor, ardından indirimli fiyat üzerinden %{q} daha indirim yapıyor. Bu iki indirim, ilk fiyat üzerinden tek seferde yüzde kaçlık bir indirime eşittir?",
      "A shop first takes {p}% off the price of an item, then another {q}% off the reduced price. What single percentage discount on the original price is this equal to?",
      "Ein Geschäft senkt einen Preis zuerst um {p} % und den reduzierten Preis dann noch einmal um {q} %. Welchem einmaligen Rabatt auf den Ausgangspreis entspricht das?"),
    steps: {
      tr: ["İlk fiyat 100 kabul edilir. %{p} indirimden sonra {=100-p} kalır.", "{=100-p} üzerinden %{q} indirim: {=100-p} · {=100-q}/100 = {=(100-p)*(100-q)/100}.", "Toplam indirim: 100 − {=(100-p)*(100-q)/100} = %{x}. (Sık hata: yüzdeleri toplayıp %{=p+q} demek.)"],
      en: ["Take the original price as 100. After {p}% off, {=100-p} is left.", "{q}% off {=100-p}: {=100-p} · {=100-q}/100 = {=(100-p)*(100-q)/100}.", "Total discount: 100 − {=(100-p)*(100-q)/100} = {x}%. (Common mistake: adding the percentages to get {=p+q}%.)"],
      de: ["Ausgangspreis 100. Nach {p} % Rabatt bleiben {=100-p}.", "{q} % Rabatt auf {=100-p}: {=100-p} · {=100-q}/100 = {=(100-p)*(100-q)/100}.", "Gesamtrabatt: 100 − {=(100-p)*(100-q)/100} = {x} %. (Häufiger Fehler: die Prozente addieren und {=p+q} % sagen.)"],
    },
    // Kurgular: art arda indirim, yaş oranları, karşılıklı hareket sonrası varış, dolduran ve boşaltan musluk, karışıma su ekleme
    scenarios: [
      {},
      { vars: { x: { min: 4, max: 15 }, a: { min: 3, max: 6 }, b: { min: 2, max: 4 }, n: "x * (a - b) / (b - 1)", d1: "a * x", d2: "x + n", d3: "n", d4: "x - 1" },
        where: ["a > b", "n == round(n)", "n >= 2", "n <= 40", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bugün bir annenin yaşı kızının yaşının {a} katıdır. {n} yıl sonra annenin yaşı kızının yaşının {b} katı olacaktır. Kızın bugünkü yaşı kaçtır?",
          "Today a mother is {a} times as old as her daughter. In {n} years she will be {b} times as old as her daughter. How old is the daughter today?",
          "Heute ist eine Mutter {a}-mal so alt wie ihre Tochter. In {n} Jahren wird sie {b}-mal so alt sein wie die Tochter. Wie alt ist die Tochter heute?"),
        steps: {
          tr: ["Kızın yaşı k ise annenin yaşı {a}k.", "{n} yıl sonra: {a}k + {n} = {b}(k + {n}), yani {=a-b}k = {=b*n-n}.", "k = {=b*n-n}/{=a-b} = {x}. (Sık hata: {n} yılı yalnız birine eklemek.)"],
          en: ["If the daughter is k, the mother is {a}k.", "In {n} years: {a}k + {n} = {b}(k + {n}), so {=a-b}k = {=b*n-n}.", "k = {=b*n-n}/{=a-b} = {x}. (Common mistake: adding the {n} years to only one of them.)"],
          de: ["Ist die Tochter k Jahre alt, so die Mutter {a}k.", "In {n} Jahren: {a}k + {n} = {b}(k + {n}), also {=a-b}k = {=b*n-n}.", "k = {=b*n-n}/{=a-b} = {x}. (Häufiger Fehler: die {n} Jahre nur bei einer Person addieren.)"],
        } },
      { vars: { v1: { values: [40, 50, 60, 80] }, v2: { values: [60, 70, 80, 90, 100, 120] }, t: { min: 2, max: 4 }, D: "(v1 + v2) * t", x: "v2 * t / v1", d1: "v1 * t / v2", d2: "D / v1", d3: "t", d4: "D / v2" },
        where: ["v1 != v2", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aralarında {D} km olan A ve B şehirlerinden iki araç aynı anda birbirine doğru yola çıkıyor. A'dan çıkanın hızı saatte {v1} km, B'den çıkanınki saatte {v2} km'dir. Karşılaştıktan sonra A'dan çıkan araç B'ye kaç saatte varır?",
          "Two cars set off at the same time towards each other from towns A and B, which are {D} km apart. The car from A drives at {v1} km/h, the one from B at {v2} km/h. After they meet, how many hours does the car from A need to reach B?",
          "Zwei Autos fahren gleichzeitig von den {D} km entfernten Städten A und B aufeinander zu. Das Auto aus A fährt {v1} km/h, das aus B {v2} km/h. Wie viele Stunden braucht das Auto aus A nach dem Treffen noch bis B?"),
        steps: {
          tr: ["Karşılaşma süresi: {D} / ({v1} + {v2}) = {t} saat.", "Bu sürede B'den çıkan {=v2*t} km yol almıştır; A'dan çıkanın B'ye kalan yolu budur.", "{=v2*t} / {v1} = {x} saat. (Sık hata: kalan yolu kendi hızı yerine öbür aracın hızıyla bölmek.)"],
          en: ["Time until they meet: {D} / ({v1} + {v2}) = {t} hours.", "Meanwhile the car from B has covered {=v2*t} km, which is what the car from A still has to drive to B.", "{=v2*t} / {v1} = {x} hours. (Common mistake: dividing the remaining distance by the other car's speed.)"],
          de: ["Zeit bis zum Treffen: {D} / ({v1} + {v2}) = {t} Stunden.", "In dieser Zeit hat das Auto aus B {=v2*t} km zurückgelegt; genau so weit hat das Auto aus A noch bis B.", "{=v2*t} / {v1} = {x} Stunden. (Häufiger Fehler: den Restweg durch die Geschwindigkeit des anderen Autos teilen.)"],
        } },
      { vars: { a: { min: 2, max: 12 }, b: { min: 3, max: 24 }, x: "a * b / (b - a)", d1: "b - a", d2: "a * b / (a + b)", d3: "(a + b) / 2", d4: "a + b" },
        where: ["b > a", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Boş bir havuzu bir musluk tek başına {a} saatte dolduruyor; havuzun dibindeki gider ise dolu havuzu {b} saatte boşaltıyor. Havuz boşken musluk ve gider birlikte açılırsa havuz kaç saatte dolar?",
          "A tap alone fills an empty pool in {a} hours; the drain at the bottom empties a full pool in {b} hours. If the tap and the drain are opened together while the pool is empty, how many hours does it take to fill?",
          "Ein Hahn füllt ein leeres Becken allein in {a} Stunden; der Abfluss leert das volle Becken in {b} Stunden. Wie viele Stunden dauert es, bis das leere Becken voll ist, wenn Hahn und Abfluss zugleich offen sind?"),
        steps: {
          tr: ["Musluk saatte havuzun 1/{a} kadarını doldurur, gider 1/{b} kadarını boşaltır.", "Birlikte bir saatte: 1/{a} − 1/{b} = {=b-a}/{=a*b}.", "Dolma süresi: {=a*b}/{=b-a} = {x} saat. (Sık hata: iki oranı toplamak; o, iki musluğun birlikte doldurmasıdır.)"],
          en: ["The tap fills 1/{a} of the pool per hour, the drain empties 1/{b}.", "Together per hour: 1/{a} − 1/{b} = {=b-a}/{=a*b}.", "Time to fill: {=a*b}/{=b-a} = {x} hours. (Common mistake: adding the rates, which would be two taps filling together.)"],
          de: ["Der Hahn füllt 1/{a} des Beckens pro Stunde, der Abfluss leert 1/{b}.", "Zusammen pro Stunde: 1/{a} − 1/{b} = {=b-a}/{=a*b}.", "Füllzeit: {=a*b}/{=b-a} = {x} Stunden. (Häufiger Fehler: die Raten addieren; das wären zwei füllende Hähne.)"],
        } },
      { vars: { A: { values: [100, 200, 300, 400] }, p: { values: [10, 20, 30, 40, 50] }, B: { values: [100, 200, 300] }, q: { values: [10, 20, 30, 40, 50, 60] }, W: { values: [100, 200, 300, 400, 500] },
          x: "(p * A + q * B) / (A + B + W)", d1: "(p * A + q * B) / (A + B)", d2: "(p + q) / 2", d3: "(p * A + q * B) / (A + B + W) + 5", d4: "(p + q) / 2 - 5" },
        where: ["p != q", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Şeker oranı %{p} olan {A} gram şerbet ile şeker oranı %{q} olan {B} gram şerbet karıştırılıyor. Karışıma {W} gram su eklenince yeni karışımın şeker oranı yüzde kaç olur?",
          "{A} g of syrup with {p}% sugar is mixed with {B} g of syrup with {q}% sugar. Then {W} g of water is added. What is the sugar percentage of the new mixture?",
          "{A} g Sirup mit {p} % Zucker werden mit {B} g Sirup mit {q} % Zucker gemischt. Dann kommen {W} g Wasser dazu. Wie viel Prozent Zucker hat die neue Mischung?"),
        steps: {
          tr: ["Şeker miktarı: {A} · {p}/100 + {B} · {q}/100 = {=(p*A+q*B)/100} g.", "Su şeker katmaz, yalnız toplam kütleyi artırır: {A} + {B} + {W} = {=A+B+W} g.", "Oran: {=(p*A+q*B)/100} / {=A+B+W} · 100 = %{x}. (Sık hata: eklenen suyu toplam kütleye katmamak.)"],
          en: ["Sugar: {A} · {p}/100 + {B} · {q}/100 = {=(p*A+q*B)/100} g.", "Water adds no sugar, only mass: {A} + {B} + {W} = {=A+B+W} g.", "Percentage: {=(p*A+q*B)/100} / {=A+B+W} · 100 = {x}%. (Common mistake: leaving the added water out of the total mass.)"],
          de: ["Zucker: {A} · {p}/100 + {B} · {q}/100 = {=(p*A+q*B)/100} g.", "Wasser bringt keinen Zucker, nur Masse: {A} + {B} + {W} = {=A+B+W} g.", "Anteil: {=(p*A+q*B)/100} / {=A+B+W} · 100 = {x} %. (Häufiger Fehler: das zugegebene Wasser nicht zur Gesamtmasse zählen.)"],
        } },
    ],
  });
})();
