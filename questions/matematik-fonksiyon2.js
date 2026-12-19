// MATEMATİK · TYT temel matematik — Mutlak değer temel, fonksiyonlar 2 ve denklem sistemleri (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-fonksiyon2.js bağımsız olarak (sayı doğrusunda adım adım yürüyerek, tam sayıları tek tek deneyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 9, celdiriciIsaret: true, ...t });
  const addM = add("mat-mutlak"), addF = add("mat-fonksiyon"), addC = add("mat-cebir");
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: mutlak değerin anlamı ----------
  addM({
    id: "mat-tyt-mutlak-temel", level: 1,
    vars: { a: { min: 2, max: 15 }, b: { min: 1, max: 12 }, c: { min: 13, max: 25 }, x: "a + c - b", d1: "b - a - c", d2: "a + b + c", d3: "c - b - a", d4: "a + c - b + 2" },
    where: ["x != d3", ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "|−{a}| + |{b} − {c}| işleminin sonucu kaçtır?",
      "What is |−{a}| + |{b} − {c}|?",
      "Wie groß ist |−{a}| + |{b} − {c}|?"),
    steps: {
      tr: ["Mutlak değer, sayının sıfıra uzaklığıdır; sonuç hiçbir zaman negatif olmaz.", "|−{a}| = {a}; {b} − {c} = {=b-c} olduğundan |{b} − {c}| = {=c-b}.", "{a} + {=c-b} = {x}. (Sık hata: içi negatif olan mutlak değeri olduğu gibi bırakmak.)"],
      en: ["The absolute value is the distance from zero; it is never negative.", "|−{a}| = {a}; since {b} − {c} = {=b-c}, |{b} − {c}| = {=c-b}.", "{a} + {=c-b} = {x}. (Common mistake: leaving a negative inside as it is.)"],
      de: ["Der Betrag ist der Abstand zur Null; er ist nie negativ.", "|−{a}| = {a}; wegen {b} − {c} = {=b-c} ist |{b} − {c}| = {=c-b}.", "{a} + {=c-b} = {x}. (Häufiger Fehler: einen negativen Inhalt unverändert lassen.)"],
    },
    // Kurgular: işlem, sayı doğrusunda uzaklık, |x| = a köklerinin çarpımı, simetrik iki mutlak değer, sıcaklık değişimi
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 15 }, b: { min: 1, max: 15 }, x: "a + b", d1: "abs(b - a)", d2: "b", d3: "a", d4: "a + b + 1" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Sayı doğrusunda A noktası −{a} sayısına, B noktası {b} sayısına karşılık geliyor. A ile B arasındaki uzaklık kaç birimdir?",
          "On the number line, point A is at −{a} and point B at {b}. How many units apart are A and B?",
          "Auf dem Zahlenstrahl liegt A bei −{a} und B bei {b}. Wie viele Einheiten sind A und B voneinander entfernt?"),
        steps: {
          tr: ["İki nokta arası uzaklık |B − A| ile bulunur.", "|{b} − (−{a})| = |{b} + {a}|.", "= {x} birim. (Sık hata: işaretleri karıştırıp {=abs(b-a)} bulmak.)"],
          en: ["The distance between two points is |B − A|.", "|{b} − (−{a})| = |{b} + {a}|.", "= {x} units. (Common mistake: mixing up the signs and getting {=abs(b-a)}.)"],
          de: ["Der Abstand zweier Punkte ist |B − A|.", "|{b} − (−{a})| = |{b} + {a}|.", "= {x} Einheiten. (Häufiger Fehler: Vorzeichen verwechseln und {=abs(b-a)} erhalten.)"],
        } },
      { vars: { a: { min: 2, max: 12 }, x: "0 - a * a", d1: "a * a", d2: "0", d3: "2 * a", d4: "0 - 2 * a" },
        where: [...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "|x| = {a} denklemini sağlayan x değerlerinin çarpımı kaçtır?",
          "What is the product of the values of x that satisfy |x| = {a}?",
          "Wie groß ist das Produkt der Lösungen von |x| = {a}?"),
        steps: {
          tr: ["Sıfıra uzaklığı {a} olan iki sayı vardır: {a} ve −{a}.", "Çarpımları: {a} · (−{a}).", "= {x}. (Sık hata: yalnız pozitif kökü alıp {=a*a} demek.)"],
          en: ["Two numbers are {a} away from zero: {a} and −{a}.", "Their product: {a} · (−{a}).", "= {x}. (Common mistake: taking only the positive root and saying {=a*a}.)"],
          de: ["Zwei Zahlen haben von der Null den Abstand {a}: {a} und −{a}.", "Ihr Produkt: {a} · (−{a}).", "= {x}. (Häufiger Fehler: nur die positive Lösung nehmen und {=a*a} sagen.)"],
        } },
      { vars: { a: { min: 3, max: 20 }, b: { min: 21, max: 50 }, x: "2 * (b - a)", d1: "0", d2: "b - a", d3: "2 * (a + b)", d4: "a + b" },
        where: ["x > 0", ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci tahtaya yazılan |{a} − {b}| ve |{b} − {a}| ifadelerinin değerlerini topluyor. Doğru hesaplarsa hangi sonucu bulur?",
          "A student adds the values of |{a} − {b}| and |{b} − {a}| written on the board. What result does she get if she calculates correctly?",
          "Ein Schüler addiert die Werte von |{a} − {b}| und |{b} − {a}| an der Tafel. Welches Ergebnis erhält er bei richtiger Rechnung?"),
        steps: {
          tr: ["Bir sayı ile ters işaretlisinin mutlak değeri eşittir: |{a} − {b}| = |{b} − {a}|.", "|{b} − {a}| = {=b-a}.", "{=b-a} + {=b-a} = {x}. (Sık hata: iki terimin birbirini götürdüğünü sanıp 0 demek.)"],
          en: ["A number and its opposite have the same absolute value: |{a} − {b}| = |{b} − {a}|.", "|{b} − {a}| = {=b-a}.", "{=b-a} + {=b-a} = {x}. (Common mistake: thinking the terms cancel and saying 0.)"],
          de: ["Eine Zahl und ihre Gegenzahl haben denselben Betrag: |{a} − {b}| = |{b} − {a}|.", "|{b} − {a}| = {=b-a}.", "{=b-a} + {=b-a} = {x}. (Häufiger Fehler: denken, die Terme heben sich auf, und 0 sagen.)"],
        } },
      { vars: { a: { min: 2, max: 14 }, b: { min: 3, max: 20 }, x: "a + b", d1: "b - a", d2: "a", d3: "b", d4: "a + b - 2" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "°C", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kış günü sabah sıcaklık −{a} °C iken öğleden sonra {b} °C oluyor. Sıcaklık kaç °C değişmiştir?",
          "On a winter day the temperature is −{a} °C in the morning and {b} °C in the afternoon. By how many °C did it change?",
          "An einem Wintertag sind es morgens −{a} °C und nachmittags {b} °C. Um wie viele °C hat sich die Temperatur geändert?"),
        steps: {
          tr: ["Değişim miktarı iki değer arasındaki uzaklıktır: |{b} − (−{a})|.", "= |{b} + {a}|.", "= {x} °C. (Sık hata: eksi işaretini atlayıp {=b-a} °C demek.)"],
          en: ["The change is the distance between the two values: |{b} − (−{a})|.", "= |{b} + {a}|.", "= {x} °C. (Common mistake: dropping the minus sign and saying {=b-a} °C.)"],
          de: ["Die Änderung ist der Abstand der beiden Werte: |{b} − (−{a})|.", "= |{b} + {a}|.", "= {x} °C. (Häufiger Fehler: das Minus übersehen und {=b-a} °C sagen.)"],
        } },
    ],
  });

  // ---------- 2) Zor: fonksiyonlar 2 ----------
  addF({
    id: "mat-tyt-fonksiyon-ileri", level: 3,
    vars: { a: { min: 2, max: 5 }, b: { min: 1, max: 9 }, k: { min: 1, max: 4 }, x: "a * (a * k + b) + b", d1: "a * k + b", d2: "a * a * k + b", d3: "pow(a * k + b, 2)", d4: "a * (a * k + b)" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "f(x) = {poly:a,b} olduğuna göre f(f({k})) kaçtır?",
      "Given f(x) = {poly:a,b}, what is f(f({k}))?",
      "Es gilt f(x) = {poly:a,b}. Wie groß ist f(f({k}))?"),
    steps: {
      tr: ["İçten dışa doğru çalışılır: f({k}) = {a} · {k} + {b} = {=a*k+b}.", "Sonra f({=a*k+b}) = {a} · {=a*k+b} + {b}.", "= {x}. (Sık hata: f({k}) değerinin karesini almak.)"],
      en: ["Work from the inside out: f({k}) = {a} · {k} + {b} = {=a*k+b}.", "Then f({=a*k+b}) = {a} · {=a*k+b} + {b}.", "= {x}. (Common mistake: squaring f({k}).)"],
      de: ["Von innen nach außen: f({k}) = {a} · {k} + {b} = {=a*k+b}.", "Dann f({=a*k+b}) = {a} · {=a*k+b} + {b}.", "= {x}. (Häufiger Fehler: f({k}) quadrieren.)"],
    },
    // Kurgular: kendisiyle bileşke, parçalı fonksiyon, iki değerden doğrusal fonksiyon, kesirli fonksiyonun tersi, sabit artışlı fonksiyon
    scenarios: [
      {},
      { vars: { c: { min: 2, max: 5 }, p: { min: 6, max: 9 }, q: { min: 0, max: 4 }, x: "p * p + 2 * q + 1", d1: "2 * p + 1 + q * q", d2: "p * p + q * q", d3: "2 * p + 2 * q + 2", d4: "p * p + 2 * q" },
        where: ["q < c", "c < p", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f fonksiyonu x ≥ {c} için f(x) = x², x değeri {c} sayısından küçükken f(x) = 2x + 1 olarak tanımlanıyor. f({p}) + f({q}) kaçtır?",
          "The function f is defined by f(x) = x² for x ≥ {c} and f(x) = 2x + 1 when x is less than {c}. What is f({p}) + f({q})?",
          "Die Funktion f ist für x ≥ {c} durch f(x) = x² und für x kleiner als {c} durch f(x) = 2x + 1 definiert. Wie groß ist f({p}) + f({q})?"),
        steps: {
          tr: ["{p} ≥ {c} olduğundan f({p}) = {p}² = {=p*p}.", "{q} sayısı {c} sayısından küçük olduğundan f({q}) = 2 · {q} + 1 = {=2*q+1}.", "{=p*p} + {=2*q+1} = {x}. (Sık hata: iki değere aynı kuralı uygulamak.)"],
          en: ["Since {p} ≥ {c}, f({p}) = {p}² = {=p*p}.", "Since {q} is less than {c}, f({q}) = 2 · {q} + 1 = {=2*q+1}.", "{=p*p} + {=2*q+1} = {x}. (Common mistake: using the same rule for both values.)"],
          de: ["Wegen {p} ≥ {c} ist f({p}) = {p}² = {=p*p}.", "Da {q} kleiner als {c} ist, gilt f({q}) = 2 · {q} + 1 = {=2*q+1}.", "{=p*p} + {=2*q+1} = {x}. (Häufiger Fehler: für beide Werte dieselbe Regel nehmen.)"],
        } },
      { vars: { m: { min: 1, max: 12 }, s: { min: 2, max: 7 }, k: { min: 4, max: 9 }, n: "m + s", x: "m + (k - 1) * s", d1: "k * s", d2: "m + k * s", d3: "n + k * s", d4: "k * m" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f doğrusal bir fonksiyondur. f(1) = {m} ve f(2) = {n} olduğuna göre f({k}) kaçtır?",
          "f is a linear function with f(1) = {m} and f(2) = {n}. What is f({k})?",
          "f ist eine lineare Funktion mit f(1) = {m} und f(2) = {n}. Wie groß ist f({k})?"),
        steps: {
          tr: ["Doğrusal fonksiyonda x her 1 arttığında değer aynı miktarda artar: {n} − {m} = {s}.", "1 ile {k} arasında {=k-1} adım vardır: artış {=k-1} · {s} = {=(k-1)*s}.", "f({k}) = {m} + {=(k-1)*s} = {x}."],
          en: ["In a linear function the value grows by the same amount for each step of 1: {n} − {m} = {s}.", "From 1 to {k} there are {=k-1} steps: increase {=k-1} · {s} = {=(k-1)*s}.", "f({k}) = {m} + {=(k-1)*s} = {x}."],
          de: ["Bei einer linearen Funktion wächst der Wert pro Schritt 1 um denselben Betrag: {n} − {m} = {s}.", "Von 1 bis {k} sind es {=k-1} Schritte: Zuwachs {=k-1} · {s} = {=(k-1)*s}.", "f({k}) = {m} + {=(k-1)*s} = {x}."],
        } },
      { vars: { a: { min: 1, max: 4 }, c: { min: 1, max: 5 }, x: { min: 6, max: 15 }, d: { min: 5, max: 9 }, b: "d * (x - c) - a * x", d1: "(b - c * d) / (d - a)", d2: "(b + c * d) / (d + a)", d3: "d", d4: "x + 1" },
        where: ["d > a", "b > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "f(x) = ({poly:a,b}) / (x − {c}) fonksiyonu için f⁻¹({d}) kaçtır?",
          "For f(x) = ({poly:a,b}) / (x − {c}), what is f⁻¹({d})?",
          "Für f(x) = ({poly:a,b}) / (x − {c}): Wie groß ist f⁻¹({d})?"),
        steps: {
          tr: ["f⁻¹({d}) = t ise f(t) = {d}: ({a}t + {b}) / (t − {c}) = {d}.", "{a}t + {b} = {d}t − {=c*d} ⇒ {=d-a}t = {=b+c*d}.", "t = {=b+c*d}/{=d-a} = {x}. (Sık hata: f({d}) değerini hesaplamak.)"],
          en: ["If f⁻¹({d}) = t, then f(t) = {d}: ({a}t + {b}) / (t − {c}) = {d}.", "{a}t + {b} = {d}t − {=c*d} ⇒ {=d-a}t = {=b+c*d}.", "t = {=b+c*d}/{=d-a} = {x}. (Common mistake: computing f({d}) instead.)"],
          de: ["Ist f⁻¹({d}) = t, so gilt f(t) = {d}: ({a}t + {b}) / (t − {c}) = {d}.", "{a}t + {b} = {d}t − {=c*d} ⇒ {=d-a}t = {=b+c*d}.", "t = {=b+c*d}/{=d-a} = {x}. (Häufiger Fehler: f({d}) berechnen.)"],
        } },
      { vars: { a: { min: 2, max: 9 }, b: { min: 1, max: 20 }, k: { min: 5, max: 15 }, x: "b + a * k", d1: "a * k", d2: "b + a * (k - 1)", d3: "b * k", d4: "a + b * k" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir f fonksiyonu için f(0) = {b} ve her x için f(x + 1) − f(x) = {a} veriliyor. f({k}) kaçtır?",
          "For a function f, f(0) = {b} and f(x + 1) − f(x) = {a} for every x. What is f({k})?",
          "Für eine Funktion f gilt f(0) = {b} und f(x + 1) − f(x) = {a} für alle x. Wie groß ist f({k})?"),
        steps: {
          tr: ["Her adımda değer {a} artar.", "0 ile {k} arasında {k} adım vardır: toplam artış {k} · {a} = {=k*a}.", "f({k}) = {b} + {=k*a} = {x}. (Sık hata: bir adım eksik sayıp {=b+a*(k-1)} bulmak.)"],
          en: ["Each step adds {a}.", "From 0 to {k} there are {k} steps: total increase {k} · {a} = {=k*a}.", "f({k}) = {b} + {=k*a} = {x}. (Common mistake: counting one step too few and getting {=b+a*(k-1)}.)"],
          de: ["Jeder Schritt addiert {a}.", "Von 0 bis {k} sind es {k} Schritte: Zuwachs {k} · {a} = {=k*a}.", "f({k}) = {b} + {=k*a} = {x}. (Häufiger Fehler: einen Schritt zu wenig zählen und {=b+a*(k-1)} erhalten.)"],
        } },
    ],
  });

  // ---------- 3) Zor: iki bilinmeyenli problemler ----------
  addC({
    id: "mat-tyt-denklem-sistemi", level: 3,
    vars: { t: { min: 3, max: 20 }, c: { min: 3, max: 25 }, H: "t + c", B: "4 * t + 2 * c", x: "t", d1: "c", d2: "B / 4", d3: "(B - 2 * H) / 4", d4: "H / 2" },
    where: ["t != c", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir çiftlikte tavuk ve tavşanların toplam sayısı {H}, toplam bacak sayısı {B} olarak sayılıyor. Çiftlikte kaç tavşan vardır?",
      "On a farm there are {H} chickens and rabbits in total, with {B} legs altogether. How many rabbits are there?",
      "Auf einem Hof gibt es insgesamt {H} Hühner und Kaninchen mit zusammen {B} Beinen. Wie viele Kaninchen sind es?"),
    steps: {
      tr: ["Hepsi tavuk olsaydı 2 · {H} = {=2*H} bacak olurdu.", "Fazla {=B-2*H} bacak tavşanlardan gelir; her tavşan tavuktan 2 bacak fazladır.", "Tavşan: {=B-2*H} / 2 = {x}. (Sık hata: bacak sayısını 4'e bölmek.)"],
      en: ["If all were chickens there would be 2 · {H} = {=2*H} legs.", "The extra {=B-2*H} legs come from rabbits; each rabbit has 2 legs more than a chicken.", "Rabbits: {=B-2*H} / 2 = {x}. (Common mistake: dividing the legs by 4.)"],
      de: ["Wären alle Hühner, gäbe es 2 · {H} = {=2*H} Beine.", "Die zusätzlichen {=B-2*H} Beine kommen von Kaninchen; jedes hat 2 Beine mehr als ein Huhn.", "Kaninchen: {=B-2*H} / 2 = {x}. (Häufiger Fehler: die Beine durch 4 teilen.)"],
    },
    // Kurgular: tavuk-tavşan, iki fiyatlı bilet, bozuk para, iki denklem, doğru-yanlış puanı
    scenarios: [
      {},
      { vars: { p: { values: [20, 30, 40, 50] }, q: { values: [60, 70, 80, 100] }, x: { min: 5, max: 40 }, y: { min: 5, max: 40 }, N: "x + y", Tt: "p * x + q * y", d1: "y", d2: "N / 2", d3: "Tt / (p + q)", d4: "x + 5" },
        where: ["x != y", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir tiyatroda öğrenci bileti {p} TL, tam bilet {q} TL'dir. Bir gösteri için toplam {N} bilet satılmış ve {Tt} TL gelir elde edilmiştir. Kaç öğrenci bileti satılmıştır?",
          "At a theatre a student ticket costs {p} TL and a full ticket {q} TL. For one show {N} tickets were sold for {Tt} TL in total. How many student tickets were sold?",
          "Im Theater kostet eine Schülerkarte {p} TL, eine Vollkarte {q} TL. Für eine Vorstellung wurden {N} Karten für insgesamt {Tt} TL verkauft. Wie viele Schülerkarten waren es?"),
        steps: {
          tr: ["Öğrenci bileti x, tam bilet y olsun: x + y = {N} ve {p}x + {q}y = {Tt}.", "Hepsi tam bilet olsaydı gelir {q} · {N} = {=q*N} TL olurdu; aradaki {=q*N-Tt} TL fark öğrenci biletlerinden gelir.", "Her öğrenci bileti {=q-p} TL eksik: x = {=q*N-Tt} / {=q-p} = {x}."],
          en: ["Let x be student tickets and y full tickets: x + y = {N} and {p}x + {q}y = {Tt}.", "If all were full tickets the income would be {q} · {N} = {=q*N} TL; the gap of {=q*N-Tt} TL comes from student tickets.", "Each student ticket is {=q-p} TL less: x = {=q*N-Tt} / {=q-p} = {x}."],
          de: ["x Schülerkarten, y Vollkarten: x + y = {N} und {p}x + {q}y = {Tt}.", "Wären alle Vollkarten, wären es {q} · {N} = {=q*N} TL; die Differenz von {=q*N-Tt} TL kommt von Schülerkarten.", "Jede Schülerkarte kostet {=q-p} TL weniger: x = {=q*N-Tt} / {=q-p} = {x}."],
        } },
      { vars: { x: { min: 3, max: 30 }, f: { min: 3, max: 30 }, n: "x + f", S: "10 * x + 5 * f", d1: "f", d2: "S / 10", d3: "n / 2", d4: "x + 2" },
        where: ["x != f", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kumbarada yalnız 5 TL'lik ve 10 TL'lik madenî paralar var. Toplam {n} para bulunuyor ve kumbaradaki para {S} TL ediyor. Kumbarada kaç tane 10 TL'lik para vardır?",
          "A money box holds only 5 TL and 10 TL coins. There are {n} coins worth {S} TL in total. How many 10 TL coins are there?",
          "In einer Spardose sind nur 5-TL- und 10-TL-Münzen: insgesamt {n} Münzen im Wert von {S} TL. Wie viele 10-TL-Münzen sind es?"),
        steps: {
          tr: ["Hepsi 5 TL'lik olsaydı 5 · {n} = {=5*n} TL ederdi.", "Fazla {=S-5*n} TL, 10 TL'liklerden gelir; her biri 5 TL fazladır.", "10 TL'lik sayısı: {=S-5*n} / 5 = {x}."],
          en: ["If all were 5 TL coins, they would be worth 5 · {n} = {=5*n} TL.", "The extra {=S-5*n} TL comes from 10 TL coins, each worth 5 TL more.", "Number of 10 TL coins: {=S-5*n} / 5 = {x}."],
          de: ["Wären alle 5-TL-Münzen, wären es 5 · {n} = {=5*n} TL.", "Die zusätzlichen {=S-5*n} TL stammen von 10-TL-Münzen, je 5 TL mehr.", "Anzahl der 10-TL-Münzen: {=S-5*n} / 5 = {x}."],
        } },
      { vars: { x: { min: 2, max: 15 }, y: { min: 1, max: 12 }, A: "3 * x + 2 * y", Bb: "x + 2 * y", d1: "y", d2: "(A + Bb) / 4", d3: "A - Bb", d4: "x + 1" },
        where: ["x != y", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "3x + 2y = {A} ve x + 2y = {Bb} denklem sistemini sağlayan x değeri kaçtır?",
          "Which value of x satisfies the system 3x + 2y = {A} and x + 2y = {Bb}?",
          "Welcher Wert von x löst das System 3x + 2y = {A} und x + 2y = {Bb}?"),
        steps: {
          tr: ["İkinci denklem birinciden taraf tarafa çıkarılır; 2y terimleri gider.", "2x = {A} − {Bb} = {=A-Bb}.", "x = {x}. (Sık hata: farkı 2'ye bölmeyi unutmak.)"],
          en: ["Subtract the second equation from the first; the 2y terms cancel.", "2x = {A} − {Bb} = {=A-Bb}.", "x = {x}. (Common mistake: forgetting to divide the difference by 2.)"],
          de: ["Die zweite Gleichung von der ersten abziehen; die 2y fallen weg.", "2x = {A} − {Bb} = {=A-Bb}.", "x = {x}. (Häufiger Fehler: die Differenz nicht durch 2 teilen.)"],
        } },
      { vars: { n: { values: [20, 30, 40, 50] }, x: { min: 10, max: 40 }, P: "4 * x - (n - x)", d1: "P / 4", d2: "n - x", d3: "(P - n) / 5", d4: "x - 1" },
        where: ["x < n", "P > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} soruluk bir denemede her doğru cevap 4 puan kazandırıyor, her yanlış cevap 1 puan götürüyor. Bütün soruları cevaplayan bir öğrenci {P} puan aldığına göre kaç soruyu doğru cevaplamıştır?",
          "In a {n}-question test each right answer earns 4 points and each wrong answer loses 1 point. A student who answered every question scored {P} points. How many answers were right?",
          "In einem Test mit {n} Fragen bringt jede richtige Antwort 4 Punkte, jede falsche kostet 1 Punkt. Ein Schüler beantwortete alle Fragen und erhielt {P} Punkte. Wie viele Antworten waren richtig?"),
        steps: {
          tr: ["Doğru sayısı d ise yanlış sayısı {n} − d.", "4d − ({n} − d) = {P} ⇒ 5d = {P} + {n} = {=P+n}.", "d = {=P+n} / 5 = {x}. (Sık hata: yanlışların götürdüğü puanı hesaba katmamak.)"],
          en: ["If d answers are right, {n} − d are wrong.", "4d − ({n} − d) = {P} ⇒ 5d = {P} + {n} = {=P+n}.", "d = {=P+n} / 5 = {x}. (Common mistake: ignoring the points lost for wrong answers.)"],
          de: ["Sind d richtig, so sind {n} − d falsch.", "4d − ({n} − d) = {P} ⇒ 5d = {P} + {n} = {=P+n}.", "d = {=P+n} / 5 = {x}. (Häufiger Fehler: die Abzüge für falsche Antworten vergessen.)"],
        } },
    ],
  });
})();
