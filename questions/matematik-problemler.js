// MATEMATİK · TYT temel matematik — Problemler (birinci dereceden denklemle çözülen sözel problemler, #212).
//   Üç kalıp (her biri kendi ailesi: kurguları ayrı durumlar olduğundan bir testte üçü birden çıkabilir): kolay (tek bilinmeyenli kısa problemler), orta (yaş, iş, hareket, yüzde),
//   zor (iki adım: yaş farkının kapanması, yetişme, dolduran–boşaltan musluk, kâr, oran değişimi).
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-problemler.js bağımsız olarak (bilinmeyeni tek tek deneyerek ya da durumu
// adım adım benzeterek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-problemler", grade: 9, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const YAS = { tr: "yaşında", en: "years old", de: "Jahre alt" };

  // ---------- 1) Kolay: tek bilinmeyenli kısa problemler ----------
  add({
    id: "mat-tyt-problem-tek-adim", level: 1,
    vars: {
      a: { values: [2, 3, 4, 5, 6] }, x: { min: 4, max: 15 }, b: { min: 2, max: 12 },
      c: "a * x + b", d1: "(c + b) / a", d2: "c / a - b", d3: "(c - b) * a", d4: "c - b - a",
    },
    where: ["(c + b) % a == 0", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir sayının {a} katının {b} fazlası {c} sayısına eşittir. Bu sayı kaçtır?",
      "{b} more than {a} times a number is {c}. What is the number?",
      "Das {a}-Fache einer Zahl, vermehrt um {b}, ist {c}. Wie lautet die Zahl?"),
    steps: {
      tr: ["Sayıya y denirse: {a} · y + {b} = {c}.", "{b} karşı tarafa geçer: {a} · y = {c} − {b} = {=c-b}.", "y = {=c-b} / {a} = {x}. (Sık hata: önce {a} ile bölüp sonra {b} çıkarmak.)"],
      en: ["Call the number y: {a} · y + {b} = {c}.", "Move {b} to the other side: {a} · y = {c} − {b} = {=c-b}.", "y = {=c-b} / {a} = {x}. (Common mistake: dividing by {a} first and then subtracting {b}.)"],
      de: ["Die Zahl sei y: {a} · y + {b} = {c}.", "{b} auf die andere Seite: {a} · y = {c} − {b} = {=c-b}.", "y = {=c-b} / {a} = {x}. (Häufiger Fehler: zuerst durch {a} teilen und dann {b} abziehen.)"],
    },
    // Kurgular: sayı (kat + fazla), anne–kız yaş toplamı, ardışık tek sayılar, bidonun darası, tavuk–koyun ayak sayısı
    scenarios: [
      {},
      { vars: { s: { min: 6, max: 14 }, k: { values: [3, 4, 5] }, S: "s * (k + 1)", x: "s", d1: "S / k", d2: "S / 2", d3: "S / (k - 1)", d4: "k * s" },
        where: ["s * k >= 20", "s * k <= 50", ...POS, ...distinct(ANS)],
        answer: "x", unit: YAS, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir annenin yaşı, kızının yaşının {k} katıdır. Anne ile kızının yaşları toplamı {S} olduğuna göre kızı kaç yaşındadır?",
          "A mother's age is {k} times her daughter's age. The sum of their ages is {S}. How old is the daughter?",
          "Eine Mutter ist {k}-mal so alt wie ihre Tochter. Zusammen sind sie {S} Jahre alt. Wie alt ist die Tochter?"),
        steps: {
          tr: ["Kızın yaşı y ise annenin yaşı {k}y olur.", "y + {k}y = {S} → {=k+1}y = {S}.", "y = {S} / {=k+1} = {x}; annesi {=k*x} yaşındadır."],
          en: ["If the daughter is y years old, the mother is {k}y.", "y + {k}y = {S} → {=k+1}y = {S}.", "y = {S} / {=k+1} = {x}; the mother is {=k*x}."],
          de: ["Ist die Tochter y Jahre alt, so ist die Mutter {k}y.", "y + {k}y = {S} → {=k+1}y = {S}.", "y = {S} / {=k+1} = {x}; die Mutter ist {=k*x}."],
        } },
      { vars: { m: { min: 5, max: 40 }, n0: "2 * m + 1", S: "3 * n0 + 6", x: "n0 + 4", d1: "n0", d2: "n0 + 2", d3: "S / 3 + 1", d4: "n0 + 6" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ardışık üç tek doğal sayının toplamı {S} sayısına eşittir. Bu sayıların en büyüğü kaçtır?",
          "The sum of three consecutive odd natural numbers is {S}. What is the largest of these numbers?",
          "Die Summe dreier aufeinanderfolgender ungerader natürlicher Zahlen ist {S}. Wie heißt die größte dieser Zahlen?"),
        steps: {
          tr: ["Ardışık tek sayılar ikişer artar: y, y + 2, y + 4.", "3y + 6 = {S} → y = ({S} − 6) / 3 = {n0}.", "En büyüğü: {n0} + 4 = {x}. (Sık hata: ardışık tek sayıları birer artırmak.)"],
          en: ["Consecutive odd numbers go up by 2: y, y + 2, y + 4.", "3y + 6 = {S} → y = ({S} − 6) / 3 = {n0}.", "The largest is {n0} + 4 = {x}. (Common mistake: increasing consecutive odd numbers by 1.)"],
          de: ["Aufeinanderfolgende ungerade Zahlen wachsen um 2: y, y + 2, y + 4.", "3y + 6 = {S} → y = ({S} − 6) / 3 = {n0}.", "Die größte ist {n0} + 4 = {x}. (Häufiger Fehler: aufeinanderfolgende ungerade Zahlen um 1 erhöhen.)"],
        } },
      { vars: { B: { min: 2, max: 6 }, Y: { values: [10, 12, 16, 20, 24, 30] }, K: "B + Y", H: "B + Y / 2", x: "B", d1: "K - H", d2: "K / 2", d3: "H / 2", d4: "2 * H - K + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "kg", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Zeytinyağı dolu bir teneke {K} kg, yarısına kadar dolu iken {H} kg geliyor. Boş tenekenin kütlesi kaç kg'dır?",
          "A tin full of olive oil weighs {K} kg, and {H} kg when half full. What is the mass of the empty tin in kg?",
          "Ein mit Olivenöl gefüllter Kanister wiegt {K} kg, halb voll {H} kg. Wie viele kg wiegt der leere Kanister?"),
        steps: {
          tr: ["Dolu ile yarı dolu arasındaki fark yağın yarısıdır: {K} − {H} = {=K-H} kg.", "Yağın tamamı: 2 · {=K-H} = {Y} kg.", "Boş teneke: {K} − {Y} = {x} kg."],
          en: ["The difference between full and half full is half of the oil: {K} − {H} = {=K-H} kg.", "All of the oil: 2 · {=K-H} = {Y} kg.", "Empty tin: {K} − {Y} = {x} kg."],
          de: ["Der Unterschied zwischen voll und halb voll ist die Hälfte des Öls: {K} − {H} = {=K-H} kg.", "Das ganze Öl: 2 · {=K-H} = {Y} kg.", "Leerer Kanister: {K} − {Y} = {x} kg."],
        } },
      { vars: { t: { min: 8, max: 30 }, k: { min: 5, max: 20 }, H: "t + k", F: "2 * t + 4 * k", x: "k", d1: "t", d2: "F / 4", d3: "(F - 2 * H) / 4", d4: "H - F / 4" },
        where: ["t != k", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir çiftlikteki tavuk ve koyunların toplam {H} başı ve {F} ayağı vardır. Çiftlikte kaç koyun vardır?",
          "The chickens and sheep on a farm have {H} heads and {F} legs in total. How many sheep are there on the farm?",
          "Die Hühner und Schafe auf einem Hof haben zusammen {H} Köpfe und {F} Beine. Wie viele Schafe gibt es auf dem Hof?"),
        steps: {
          tr: ["Hepsi tavuk olsaydı 2 · {H} = {=2*H} ayak olurdu.", "Fazla ayaklar koyunlardan gelir; her koyun 2 ayak fazla getirir: {F} − {=2*H} = {=F-2*H}.", "Koyun sayısı: {=F-2*H} / 2 = {x}."],
          en: ["If all were chickens, there would be 2 · {H} = {=2*H} legs.", "The extra legs come from the sheep; each sheep adds 2 more legs: {F} − {=2*H} = {=F-2*H}.", "Number of sheep: {=F-2*H} / 2 = {x}."],
          de: ["Wären alle Hühner, gäbe es 2 · {H} = {=2*H} Beine.", "Die zusätzlichen Beine stammen von den Schafen; jedes bringt 2 Beine mehr: {F} − {=2*H} = {=F-2*H}.", "Anzahl der Schafe: {=F-2*H} / 2 = {x}."],
        } },
    ],
  });

  // ---------- 2) Orta: yaş, iş, hareket, yüzde ----------
  add({
    id: "mat-tyt-problem-orta", level: 2, kesir: true,
    vars: {
      n: { values: [4, 5, 6, 8, 10] }, k: { values: [4, 5, 6, 7] }, m: { values: [2, 3, 4] },
      x: "n * (m - 1) / (k - m)", d1: "k * x", d2: "n * (m - 1)", d3: "x + n", d4: "n * m / (k - m)",
    },
    where: ["m < k", "x == floor(x)", "x >= 3", "x <= 15", ...POS, ...distinct(ANS)],
    answer: "x", unit: YAS, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir babanın bugünkü yaşı, oğlunun yaşının {k} katıdır. {n} yıl sonra babanın yaşı oğlunun yaşının {m} katı olacaktır. Oğul bugün kaç yaşındadır?",
      "A father is now {k} times as old as his son. In {n} years he will be {m} times as old as his son. How old is the son now?",
      "Ein Vater ist heute {k}-mal so alt wie sein Sohn. In {n} Jahren wird er {m}-mal so alt sein wie der Sohn. Wie alt ist der Sohn heute?"),
    steps: {
      tr: ["Oğul bugün y yaşında ise baba {k}y yaşındadır; {n} yıl sonra ikisi de {n} yaş büyür.", "{k}y + {n} = {m} · (y + {n}) → {k}y − {m}y = {m} · {n} − {n} → {=k-m}y = {=n*(m-1)}.", "y = {x}. (Sık hata: yıllar eklenirken yalnız bir kişinin yaşını artırmak.)"],
      en: ["If the son is y now, the father is {k}y; in {n} years both are {n} years older.", "{k}y + {n} = {m} · (y + {n}) → {k}y − {m}y = {m} · {n} − {n} → {=k-m}y = {=n*(m-1)}.", "y = {x}. (Common mistake: adding the years to only one person's age.)"],
      de: ["Ist der Sohn heute y Jahre alt, so ist der Vater {k}y; in {n} Jahren sind beide {n} Jahre älter.", "{k}y + {n} = {m} · (y + {n}) → {k}y − {m}y = {m} · {n} − {n} → {=k-m}y = {=n*(m-1)}.", "y = {x}. (Häufiger Fehler: die Jahre nur zu einem Alter addieren.)"],
    },
    // Kurgular: baba–oğul yaşı (kat değişimi), iki usta birlikte iş, karşılıklı gelen iki araç, zam + indirim, iki kardeş
    scenarios: [
      {},
      { vars: { a: { values: [3, 4, 5, 6, 8, 10, 12] }, b: { values: [4, 6, 8, 12, 15, 20, 24] },
          x: "a * b / (a + b)", d1: "(a + b) / 2", d2: "a + b", d3: "1 / a + 1 / b", d4: "abs(b - a)" },
        where: ["a < b", "x * 60 == round(x * 60)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir duvarı Usta Kerem tek başına {a} günde, Usta Ece tek başına {b} günde boyuyor. İkisi birlikte çalışırsa duvarı kaç günde boyarlar?",
          "Painter Lucas can paint a wall alone in {a} days, and painter Chloe alone in {b} days. If they work together, in how many days do they paint the wall?",
          "Malermeister Jonas streicht eine Wand allein in {a} Tagen, Malermeisterin Lena allein in {b} Tagen. In wie vielen Tagen streichen sie die Wand gemeinsam?"),
        steps: {
          tr: ["Kerem bir günde işin 1/{a} kısmını, Ece 1/{b} kısmını yapar.", "Birlikte bir günde: 1/{a} + 1/{b} = {=1/a+1/b:k}.", "Süre bunun tersidir: {=x:k} gün. (Sık hata: süreleri toplamak ya da ortalamasını almak.)"],
          en: ["Lucas does 1/{a} of the job per day and Chloe 1/{b}.", "Together per day: 1/{a} + 1/{b} = {=1/a+1/b:k}.", "The time is the reciprocal: {=x:k} days. (Common mistake: adding the times or taking their average.)"],
          de: ["Jonas schafft pro Tag 1/{a} der Arbeit, Lena 1/{b}.", "Zusammen pro Tag: 1/{a} + 1/{b} = {=1/a+1/b:k}.", "Die Zeit ist der Kehrwert: {=x:k} Tage. (Häufiger Fehler: die Zeiten addieren oder mitteln.)"],
        } },
      { vars: { D: { values: [180, 240, 300, 360, 420, 450, 480] }, v1: { values: [50, 60, 70, 80] }, v2: { values: [60, 70, 80, 90, 100] },
          x: "D / (v1 + v2)", d1: "D / abs(v2 - v1)", d2: "D / v1", d3: "D / v2", d4: "2 * D / (v1 + v2)" },
        where: ["v1 < v2", "x * 60 == round(x * 60)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aralarında {D} km bulunan iki şehirden bir otomobil saatte {v1} km, bir kamyon saatte {v2} km hızla aynı anda birbirine doğru yola çıkıyor. Kaç saat sonra karşılaşırlar?",
          "A car at {v1} km/h and a truck at {v2} km/h set off at the same time towards each other from two cities {D} km apart. After how many hours do they meet?",
          "Ein Auto mit {v1} km/h und ein Lkw mit {v2} km/h fahren gleichzeitig aus zwei {D} km entfernten Städten aufeinander zu. Nach wie vielen Stunden treffen sie sich?"),
        steps: {
          tr: ["Birbirlerine doğru gittikleri için aradaki uzaklık her saat {v1} + {v2} = {=v1+v2} km azalır.", "Karşılaşma süresi: {D} / {=v1+v2}.", "Süre: {=x:k} saat. (Sık hata: hızların farkını almak; bu aynı yönde gidişte kullanılır.)"],
          en: ["Since they move towards each other, the distance between them shrinks by {v1} + {v2} = {=v1+v2} km every hour.", "Meeting time: {D} / {=v1+v2}.", "Time: {=x:k} hours. (Common mistake: using the difference of the speeds, which is for moving in the same direction.)"],
          de: ["Da sie aufeinander zufahren, nimmt der Abstand jede Stunde um {v1} + {v2} = {=v1+v2} km ab.", "Zeit bis zum Treffen: {D} / {=v1+v2}.", "Zeit: {=x:k} Stunden. (Häufiger Fehler: die Differenz der Geschwindigkeiten nehmen; die gilt bei gleicher Richtung.)"],
        } },
      { vars: { p: { values: [10, 20, 25, 30, 40, 50] }, q: { values: [10, 20, 25, 30, 40] },
          x: "(100 + p) * (100 - q) / 100", d1: "100 + p - q", d2: "100", d3: "(100 + p) * q / 100", d4: "(100 - p) * (100 - q) / 100" },
        where: ["p != q", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir mağaza bir ceketin fiyatına önce %{p} zam yapıyor, sonra yeni fiyat üzerinden %{q} indirim uyguluyor. Ceketin son fiyatı ilk fiyatının yüzde kaçıdır?",
          "A shop first raises the price of a jacket by {p}%, then gives a {q}% discount on the new price. The final price is what percent of the original price?",
          "Ein Geschäft erhöht den Preis einer Jacke zuerst um {p} % und gewährt dann auf den neuen Preis {q} % Rabatt. Wie viel Prozent des ursprünglichen Preises beträgt der Endpreis?"),
        steps: {
          tr: ["İlk fiyat 100 birim alınır. %{p} zamdan sonra: 100 + {p} = {=100+p}.", "Yeni fiyatın %{q} kadarı indirilir: {=100+p} · {=100-q}/100 = {=x:k}.", "Son fiyat ilk fiyatın %{=x:k} kadarıdır. (Sık hata: yüzdeleri doğrudan toplayıp çıkarmak; indirim yeni fiyat üzerinden yapılır.)"],
          en: ["Take the original price as 100 units. After the {p}% rise: 100 + {p} = {=100+p}.", "{q}% of the new price is taken off: {=100+p} · {=100-q}/100 = {=x:k}.", "The final price is {=x:k}% of the original. (Common mistake: simply adding and subtracting the percentages; the discount applies to the new price.)"],
          de: ["Der ursprüngliche Preis sei 100 Einheiten. Nach {p} % Erhöhung: 100 + {p} = {=100+p}.", "Vom neuen Preis werden {q} % abgezogen: {=100+p} · {=100-q}/100 = {=x:k}.", "Der Endpreis ist {=x:k} % des ursprünglichen Preises. (Häufiger Fehler: die Prozente einfach addieren und abziehen; der Rabatt gilt für den neuen Preis.)"],
        } },
      { vars: { d: { values: [2, 3, 4, 5, 6] }, n: { values: [2, 3, 4] }, k: { values: [2, 3, 4] },
          x: "n + d / (k - 1)", d1: "x + d", d2: "d * k", d3: "d / (k - 1)", d4: "n + d * k" },
        where: ["d % (k - 1) == 0", "x >= 4", ...POS, ...distinct(ANS)],
        answer: "x", unit: YAS, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki kardeşten büyüğü küçüğünden {d} yaş büyüktür. {n} yıl önce büyüğün yaşı küçüğün yaşının {k} katıydı. Küçük kardeş bugün kaç yaşındadır?",
          "Of two siblings, the older one is {d} years older than the younger. {n} years ago, the older one was {k} times as old as the younger. How old is the younger sibling now?",
          "Von zwei Geschwistern ist das ältere {d} Jahre älter als das jüngere. Vor {n} Jahren war das ältere {k}-mal so alt wie das jüngere. Wie alt ist das jüngere Geschwister heute?"),
        steps: {
          tr: ["Yaş farkı hiç değişmez: {n} yıl önce de fark {d} idi.", "{n} yıl önce küçük z yaşında ise büyük {k}z yaşındaydı: {k}z − z = {d} → z = {d} / {=k-1} = {=d/(k-1)}.", "Küçük kardeş bugün {=d/(k-1)} + {n} = {x} yaşındadır."],
          en: ["The age difference never changes: {n} years ago it was also {d}.", "If the younger was z then, the older was {k}z: {k}z − z = {d} → z = {d} / {=k-1} = {=d/(k-1)}.", "The younger sibling is now {=d/(k-1)} + {n} = {x} years old."],
          de: ["Der Altersunterschied bleibt immer gleich: vor {n} Jahren war er auch {d}.", "War das jüngere damals z Jahre alt, so das ältere {k}z: {k}z − z = {d} → z = {d} / {=k-1} = {=d/(k-1)}.", "Das jüngere Geschwister ist heute {=d/(k-1)} + {n} = {x} Jahre alt."],
        } },
    ],
  });

  // ---------- 3) Zor: iki adım ----------
  add({
    id: "mat-tyt-problem-iki-adim", level: 3, kesir: true,
    vars: {
      c: { min: 8, max: 20 }, k: { values: [2, 3] }, M: "k * c", S: "M + c", x: "M - c",
      d1: "M", d2: "S / 2", d3: "(M - c) / 2", d4: "M + c",
    },
    where: ["M >= 24", "M <= 48", ...POS, ...distinct(ANS)],
    answer: "x", unit: { tr: "yıl", en: "years", de: "Jahre" }, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir anne ile iki çocuğunun bugünkü yaşları toplamı {S} olup annenin yaşı çocuklarının yaşları toplamının {k} katıdır. Kaç yıl sonra annenin yaşı, iki çocuğunun yaşları toplamına eşit olur?",
      "The present ages of a mother and her two children add up to {S}, and the mother's age is {k} times the sum of her children's ages. In how many years will the mother's age equal the sum of her two children's ages?",
      "Eine Mutter und ihre zwei Kinder sind heute zusammen {S} Jahre alt; die Mutter ist {k}-mal so alt wie die Kinder zusammen. In wie vielen Jahren ist die Mutter so alt wie ihre beiden Kinder zusammen?"),
    steps: {
      tr: ["Çocukların yaşları toplamı y ise anne {k}y: y + {k}y = {S} → y = {c}, anne {M} yaşında.", "t yıl sonra anne {M} + t, çocukların toplamı {c} + 2t olur (iki çocuk, her biri t yaş büyür).", "{M} + t = {c} + 2t → t = {M} − {c} = {x}. (Sık hata: çocukların toplamını yılda yalnız 1 artırmak.)"],
      en: ["If the children's ages add up to y, the mother is {k}y: y + {k}y = {S} → y = {c}, mother {M}.", "In t years the mother is {M} + t and the children together {c} + 2t (two children, each t years older).", "{M} + t = {c} + 2t → t = {M} − {c} = {x}. (Common mistake: increasing the children's total by only 1 per year.)"],
      de: ["Sind die Kinder zusammen y Jahre alt, ist die Mutter {k}y: y + {k}y = {S} → y = {c}, Mutter {M}.", "In t Jahren ist die Mutter {M} + t, die Kinder zusammen {c} + 2t (zwei Kinder, jedes t Jahre älter).", "{M} + t = {c} + 2t → t = {M} − {c} = {x}. (Häufiger Fehler: die Summe der Kinder nur um 1 pro Jahr erhöhen.)"],
    },
    // Kurgular: anne ve iki çocuk (yaş toplamı), arkadan gelip yetişen araç, dolduran–boşaltan musluk, etiket fiyatından
    // indirimle kâr, kız–erkek oranının değişmesi
    scenarios: [
      {},
      { vars: { v1: { values: [40, 50, 60, 70] }, v2: { values: [60, 75, 80, 90, 100, 120] }, h: { values: [1, 2, 3] },
          x: "v1 * h / (v2 - v1)", d1: "v1 * h / (v2 + v1)", d2: "v2 * h / (v2 - v1)", d3: "(v2 - v1) * h / v1", d4: "v1 * h / v2" },
        where: ["v1 < v2", "x <= 8", "x * 60 == round(x * 60)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kamyon saatte {v1} km hızla A şehrinden yola çıkıyor. {h} saat sonra aynı yerden ve aynı yönde bir otomobil saatte {v2} km hızla hareket ediyor. Otomobil yola çıktıktan kaç saat sonra kamyona yetişir?",
          "A truck leaves city A at {v1} km/h. {h} hour(s) later, a car leaves the same place in the same direction at {v2} km/h. How many hours after it sets off does the car catch up with the truck?",
          "Ein Lkw fährt mit {v1} km/h aus Stadt A los. {h} Stunde(n) später fährt vom selben Ort in dieselbe Richtung ein Auto mit {v2} km/h los. Nach wie vielen Stunden Fahrt holt das Auto den Lkw ein?"),
        steps: {
          tr: ["Otomobil yola çıktığında kamyon {v1} · {h} = {=v1*h} km öndedir.", "Aynı yönde gittikleri için aradaki uzaklık her saat {v2} − {v1} = {=v2-v1} km kapanır.", "Yetişme süresi: {=v1*h} / {=v2-v1} = {=x:k} saat."],
          en: ["When the car sets off, the truck is {v1} · {h} = {=v1*h} km ahead.", "Moving in the same direction, the gap closes by {v2} − {v1} = {=v2-v1} km every hour.", "Time to catch up: {=v1*h} / {=v2-v1} = {=x:k} hours."],
          de: ["Beim Start des Autos ist der Lkw {v1} · {h} = {=v1*h} km voraus.", "Bei gleicher Richtung schrumpft der Abstand jede Stunde um {v2} − {v1} = {=v2-v1} km.", "Zeit bis zum Einholen: {=v1*h} / {=v2-v1} = {=x:k} Stunden."],
        } },
      { vars: { a: { values: [3, 4, 5, 6, 8] }, b: { values: [6, 8, 10, 12, 15, 24] },
          x: "a * b / (b - a)", d1: "a * b / (a + b)", d2: "b - a", d3: "(a + b) / 2", d4: "a * b / (b + a) + a" },
        where: ["a < b", "x <= 30", "x * 60 == round(x * 60)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Boş bir su deposunu A musluğu tek başına {a} saatte dolduruyor. Deponun dibindeki B musluğu ise dolu depoyu tek başına {b} saatte boşaltıyor. İki musluk birlikte açılırsa boş depo kaç saatte dolar?",
          "Tap A alone fills an empty water tank in {a} hours. Tap B at the bottom of the tank empties the full tank alone in {b} hours. If both taps are opened together, in how many hours is the empty tank filled?",
          "Hahn A allein füllt einen leeren Wassertank in {a} Stunden. Hahn B am Boden leert den vollen Tank allein in {b} Stunden. In wie vielen Stunden ist der leere Tank voll, wenn beide Hähne gleichzeitig offen sind?"),
        steps: {
          tr: ["A saatte deponun 1/{a} kısmını doldurur, B 1/{b} kısmını boşaltır.", "Birlikte saatte dolan kısım: 1/{a} − 1/{b} = {=1/a-1/b:k}.", "Dolma süresi bunun tersidir: {=x:k} saat. (Sık hata: boşaltan musluğu da dolduruyormuş gibi eklemek.)"],
          en: ["A fills 1/{a} of the tank per hour, B empties 1/{b}.", "Net filling per hour: 1/{a} − 1/{b} = {=1/a-1/b:k}.", "The filling time is the reciprocal: {=x:k} hours. (Common mistake: adding the emptying tap as if it filled too.)"],
          de: ["A füllt pro Stunde 1/{a} des Tanks, B leert 1/{b}.", "Netto pro Stunde: 1/{a} − 1/{b} = {=1/a-1/b:k}.", "Die Füllzeit ist der Kehrwert: {=x:k} Stunden. (Häufiger Fehler: den ablassenden Hahn so addieren, als würde er auch füllen.)"],
        } },
      { vars: { C: { values: [200, 400, 500, 800, 1000] }, p: { values: [40, 50, 60, 80, 100] }, q: { values: [10, 20, 25, 30] },
          E: "C * (100 + p) / 100", x: "E * (100 - q) / 100 - C", d1: "C * (p - q) / 100", d2: "E - C", d3: "E * q / 100", d4: "E * (100 - q) / 100" },
        where: ["x > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir satıcı maliyeti {C} TL olan bir bisikletin etiket fiyatını maliyetin %{p} fazlası olarak belirliyor. Bisikleti etiket fiyatı üzerinden %{q} indirimle satarsa kaç TL kâr eder?",
          "A seller sets the label price of a bicycle that cost {C} TL at {p}% above the cost. If the bicycle is sold at a {q}% discount on the label price, how many TL profit does the seller make?",
          "Ein Händler setzt den Etikettenpreis eines Fahrrads, das {C} TL gekostet hat, {p} % über dem Einkaufspreis fest. Wie viele TL Gewinn macht er, wenn er das Fahrrad mit {q} % Rabatt auf den Etikettenpreis verkauft?"),
        steps: {
          tr: ["Etiket fiyatı: {C} · {=100+p}/100 = {E} TL.", "%{q} indirimli satış fiyatı: {E} · {=100-q}/100 = {=E*(100-q)/100} TL.", "Kâr: {=E*(100-q)/100} − {C} = {=x:k} TL. (Sık hata: yüzdeleri çıkarıp %{=p-q} kâr saymak.)"],
          en: ["Label price: {C} · {=100+p}/100 = {E} TL.", "Sale price after {q}% discount: {E} · {=100-q}/100 = {=E*(100-q)/100} TL.", "Profit: {=E*(100-q)/100} − {C} = {=x:k} TL. (Common mistake: subtracting the percentages and counting a {=p-q}% profit.)"],
          de: ["Etikettenpreis: {C} · {=100+p}/100 = {E} TL.", "Verkaufspreis nach {q} % Rabatt: {E} · {=100-q}/100 = {=E*(100-q)/100} TL.", "Gewinn: {=E*(100-q)/100} − {C} = {=x:k} TL. (Häufiger Fehler: die Prozente abziehen und {=p-q} % Gewinn rechnen.)"],
        } },
      { vars: { a: { values: [2, 3, 4] }, b: { values: [3, 4, 5] }, c: { values: [1, 4, 5, 6] }, d: { values: [1, 3, 4, 5] }, t: { min: 2, max: 8 },
          K: "c * b * t - a * d * t", x: "(a + b) * t", d1: "a * t + b * t + K", d2: "a * t", d3: "b * t", d4: "(c + d) * t" },
        where: ["a < b", "gcd(a, b) == 1", "gcd(c, d) == 1", "c * b > a * d", "K % d == 0", "K / d >= 2", "K / d <= 10", "x >= 15", "x <= 40", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sınıfta kız öğrencilerin sayısının erkek öğrencilerin sayısına oranı {a}/{b} olarak veriliyor. Sınıfa {=K/d} kız öğrenci daha katıldığında bu oran {c}/{d} oluyor. Başlangıçta sınıfta kaç öğrenci vardı?",
          "In a class, the ratio of the number of girls to the number of boys is {a}/{b}. When {=K/d} more girls join the class, this ratio becomes {c}/{d}. How many students were in the class at first?",
          "In einer Klasse ist das Verhältnis der Anzahl der Mädchen zur Anzahl der Jungen {a}/{b}. Als {=K/d} weitere Mädchen dazukommen, wird das Verhältnis {c}/{d}. Wie viele Kinder waren anfangs in der Klasse?"),
        steps: {
          tr: ["Başlangıçta kızlar {a}t, erkekler {b}t kişidir.", "({a}t + {=K/d}) / {b}t = {c}/{d} → {d} · ({a}t + {=K/d}) = {c} · {b}t → {=c*b-a*d}t = {K} → t = {t}.", "Başlangıçtaki öğrenci sayısı: ({a} + {b}) · {t} = {x}."],
          en: ["At first there are {a}t girls and {b}t boys.", "({a}t + {=K/d}) / {b}t = {c}/{d} → {d} · ({a}t + {=K/d}) = {c} · {b}t → {=c*b-a*d}t = {K} → t = {t}.", "Students at first: ({a} + {b}) · {t} = {x}."],
          de: ["Anfangs gibt es {a}t Mädchen und {b}t Jungen.", "({a}t + {=K/d}) / {b}t = {c}/{d} → {d} · ({a}t + {=K/d}) = {c} · {b}t → {=c*b-a*d}t = {K} → t = {t}.", "Anfangs waren es ({a} + {b}) · {t} = {x} Kinder."],
        } },
    ],
  });
  // ---------- 4) Kolay: yüzde, doğru ve ters orantı, ölçek ----------
  add({
    id: "mat-tyt-yuzde-oranti", level: 1,
    vars: {
      p: { values: [10, 15, 20, 25, 30, 40, 60, 75] }, k: { min: 2, max: 12 },
      N: "p * k * 4 / gcd(p * 4, 100)", x: "N * 100 / p", d1: "N * p / 100", d2: "N + p", d3: "x / 2", d4: "N * 100 / (100 - p)",
    },
    where: ["x == round(x)", "x <= 2000", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir okulda öğrencilerin %{p} kadarı okula bisikletle geliyor. Okula bisikletle gelen {N} öğrenci olduğuna göre okulda kaç öğrenci vardır?",
      "At a school, {p}% of the students come to school by bicycle. If {N} students come by bicycle, how many students does the school have?",
      "An einer Schule kommen {p} % der Schülerinnen und Schüler mit dem Fahrrad. Wenn {N} mit dem Fahrrad kommen, wie viele Kinder hat die Schule?"),
    steps: {
      tr: ["Okuldaki öğrenci sayısı y ise y · {p}/100 = {N}.", "y = {N} · 100 / {p}.", "y = {x}. (Sık hata: {N} sayısının %{p} kadarını hesaplamak.)"],
      en: ["If the school has y students, then y · {p}/100 = {N}.", "y = {N} · 100 / {p}.", "y = {x}. (Common mistake: working out {p}% of {N}.)"],
      de: ["Hat die Schule y Kinder, gilt y · {p}/100 = {N}.", "y = {N} · 100 / {p}.", "y = {x}. (Häufiger Fehler: {p} % von {N} ausrechnen.)"],
    },
    // Kurgular: yüzdeden bütünü bulma, indirimli fiyat, doğru orantı (kalem fiyatı), ters orantı (işçi–gün), harita ölçeği
    scenarios: [
      {},
      { vars: { F: { values: [120, 160, 200, 240, 300, 360, 400, 450, 500, 800] }, p: { values: [10, 15, 20, 25, 30, 40] },
          x: "F * (100 - p) / 100", d1: "F * p / 100", d2: "F - p", d3: "F * (100 + p) / 100", d4: "F / (1 + p / 100)" },
        where: ["x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Etiket fiyatı {F} TL olan bir spor ayakkabı %{p} indirimle satılıyor. Ayakkabının indirimli fiyatı kaç TL'dir?",
          "A pair of trainers with a label price of {F} TL is sold at a {p}% discount. What is the discounted price in TL?",
          "Ein Paar Turnschuhe mit dem Etikettenpreis {F} TL wird mit {p} % Rabatt verkauft. Wie viele TL kostet es reduziert?"),
        steps: {
          tr: ["İndirim tutarı: {F} · {p}/100 = {=F*p/100} TL.", "İndirimli fiyat: {F} − {=F*p/100} = {x} TL.", "(Kısaca: fiyatın %{=100-p} kadarı ödenir.)"],
          en: ["Discount: {F} · {p}/100 = {=F*p/100} TL.", "Discounted price: {F} − {=F*p/100} = {x} TL.", "(In short: {=100-p}% of the price is paid.)"],
          de: ["Rabatt: {F} · {p}/100 = {=F*p/100} TL.", "Reduzierter Preis: {F} − {=F*p/100} = {x} TL.", "(Kurz: man zahlt {=100-p} % des Preises.)"],
        } },
      { vars: { a: { min: 2, max: 6 }, u: { values: [4, 5, 6, 8, 12, 15] }, b: { min: 3, max: 12 },
          F: "a * u", x: "b * u", d1: "F * a / b", d2: "F + b - a", d3: "F * b", d4: "x + u" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kırtasiyede aynı türden {a} defter {F} TL'dir. Aynı defterlerden {b} tane alan biri kaç TL öder?",
          "At a stationery shop, {a} notebooks of the same kind cost {F} TL. How many TL does someone pay for {b} of the same notebooks?",
          "In einem Schreibwarenladen kosten {a} gleiche Hefte {F} TL. Wie viele TL zahlt man für {b} solcher Hefte?"),
        steps: {
          tr: ["Defter sayısı ile ödenen para doğru orantılıdır.", "Bir defter: {F} / {a} = {u} TL.", "{b} defter: {b} · {u} = {x} TL."],
          en: ["The number of notebooks and the price are directly proportional.", "One notebook: {F} / {a} = {u} TL.", "{b} notebooks: {b} · {u} = {x} TL."],
          de: ["Anzahl der Hefte und Preis sind direkt proportional.", "Ein Heft: {F} / {a} = {u} TL.", "{b} Hefte: {b} · {u} = {x} TL."],
        } },
      { vars: { n: { values: [4, 5, 6, 8, 9, 10, 12] }, g: { values: [6, 8, 10, 12, 15, 18, 20] }, m: { values: [3, 4, 5, 6, 8, 9, 10, 12, 15] },
          x: "n * g / m", d1: "m * g / n", d2: "g + n - m", d3: "g * m / n + n", d4: "n * g" },
        where: ["n != m", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aynı hızda çalışan {n} işçi bir okulun bahçe duvarını {g} günde örüyor. Aynı hızda çalışan {m} işçi bu duvarı kaç günde örer?",
          "{n} workers working at the same rate build a school's garden wall in {g} days. In how many days do {m} workers working at the same rate build this wall?",
          "{n} gleich schnell arbeitende Arbeiter mauern die Gartenmauer einer Schule in {g} Tagen. In wie vielen Tagen schaffen {m} gleich schnell arbeitende Arbeiter diese Mauer?"),
        steps: {
          tr: ["İşçi sayısı artınca süre azalır: işçi sayısı ile süre ters orantılıdır.", "Toplam iş: {n} · {g} = {=n*g} işçi·gün.", "{m} işçi: {=n*g} / {m} = {x} gün. (Sık hata: doğru orantı kurmak.)"],
          en: ["More workers means less time: the number of workers and the time are inversely proportional.", "Total work: {n} · {g} = {=n*g} worker-days.", "{m} workers: {=n*g} / {m} = {x} days. (Common mistake: using direct proportion.)"],
          de: ["Mehr Arbeiter bedeuten weniger Zeit: Arbeiterzahl und Zeit sind umgekehrt proportional.", "Gesamtarbeit: {n} · {g} = {=n*g} Arbeitertage.", "{m} Arbeiter: {=n*g} / {m} = {x} Tage. (Häufiger Fehler: direkt proportional rechnen.)"],
        } },
      { vars: { o: { values: [50000, 100000, 200000, 250000, 500000] }, c: { values: [2, 3, 4, 5, 6, 8, 12] },
          x: "c * o / 100000", d1: "c * o / 1000", d2: "c * o / 100", d3: "c * o / 1000000", d4: "x * 2" },
        where: ["x == round(x * 10) / 10", "x >= 1", ...POS, ...distinct(ANS)],
        answer: "x", unit: "km", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "1/{o} ölçekli bir haritada iki köy arasındaki uzaklık {c} cm olarak ölçülüyor. Bu iki köy arasındaki gerçek uzaklık kaç km'dir?",
          "On a map with a scale of 1/{o}, the distance between two villages is measured as {c} cm. What is the real distance between the villages in km?",
          "Auf einer Karte im Maßstab 1/{o} sind zwei Dörfer {c} cm voneinander entfernt. Wie viele km beträgt die wirkliche Entfernung?"),
        steps: {
          tr: ["Ölçek 1/{o}: haritadaki 1 cm gerçekte {o} cm'dir.", "Gerçek uzaklık: {c} · {o} = {=c*o} cm.", "1 km = 100 000 cm olduğundan {=c*o} cm = {x} km."],
          en: ["Scale 1/{o}: 1 cm on the map is {o} cm in reality.", "Real distance: {c} · {o} = {=c*o} cm.", "Since 1 km = 100 000 cm, {=c*o} cm = {x} km."],
          de: ["Maßstab 1/{o}: 1 cm auf der Karte sind in Wirklichkeit {o} cm.", "Wirkliche Entfernung: {c} · {o} = {=c*o} cm.", "Da 1 km = 100 000 cm, sind {=c*o} cm = {x} km."],
        } },
    ],
  });
  // ---------- 5) Kolay: sözel ifadeyi cebirsel ifadeye çevirme (ifade şıkları: seçenekler x'e bağlı ifadeler) ----------
  // Seçeneklerin ilki doğrudur; motor her yanlışın doğrudan en az bir x değerinde farklı olduğunu ve ekranda
  // farklı yazıldığını denetler. {poly:a,b} → a·x + b düzgün işaretle.
  add({
    id: "mat-tyt-cebirsel-ifade", level: 1,
    vars: { a: { min: 2, max: 9 }, b: { min: 2, max: 15 } },
    where: ["a != b"],
    ifade: [
      { t: "{poly:a,-b}", f: "a * x - b" },
      { t: "{a}({poly:1,-b})", f: "a * (x - b)" },
      { t: "{poly:-a,b}", f: "b - a * x" },
      { t: "{poly:a,b}", f: "a * x + b" },
      { t: "{poly:b,-a}", f: "b * x - a" },
      { t: "x/{a} − {b}", f: "x / a - b" },
    ],
    text: T(
      "x bir sayıyı göstermek üzere, \"bu sayının {a} katının {b} eksiği\" aşağıdaki ifadelerden hangisiyle gösterilir?",
      "Let x stand for a number. Which expression means \"{b} less than {a} times the number\"?",
      "x stehe für eine Zahl. Welcher Term bedeutet „das {a}-Fache der Zahl, vermindert um {b}“?"),
    steps: {
      tr: ["Sayının {a} katı: {a}x.", "Bunun {b} eksiği: {a}x − {b}.", "(Sık hata: {a}(x − {b}) yazmak; bu, sayının {b} eksiğinin {a} katıdır.)"],
      en: ["{a} times the number: {a}x.", "{b} less than that: {a}x − {b}.", "(Common mistake: writing {a}(x − {b}); that is {a} times the number decreased by {b}.)"],
      de: ["Das {a}-Fache der Zahl: {a}x.", "Um {b} vermindert: {a}x − {b}.", "(Häufiger Fehler: {a}(x − {b}) schreiben; das ist das {a}-Fache der um {b} verminderten Zahl.)"],
    },
    // Kurgular: sayının katı ve eksiği, dikdörtgenin çevresi, baba–oğul yaş toplamı, alışveriş sonrası para, ardışık çift sayılar
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 5 }, b: { min: 1, max: 9 } },
        where: ["a != b"],
        ifade: [
          { t: "{poly:2*(a+1),2*b}", f: "2 * (x + a * x + b)" },
          { t: "{poly:a+1,b}", f: "x + a * x + b" },
          { t: "{poly:2*a+1,2*b}", f: "2 * a * x + x + 2 * b" },
          { t: "{poly:2*(a+1),b}", f: "2 * (a + 1) * x + b" },
          { t: "{poly:a,b,0}", f: "x * (a * x + b)" },
          { t: "{poly:a,b}", f: "a * x + b" },
        ],
        text: T(
          "Bir dikdörtgenin kısa kenarı x cm, uzun kenarı ise kısa kenarın {a} katından {b} cm fazladır. Dikdörtgenin çevresinin cm cinsinden x türünden ifadesi aşağıdakilerden hangisidir?",
          "The short side of a rectangle is x cm, and the long side is {b} cm more than {a} times the short side. Which expression gives the perimeter of the rectangle in cm in terms of x?",
          "Die kurze Seite eines Rechtecks ist x cm lang, die lange Seite ist um {b} cm länger als das {a}-Fache der kurzen Seite. Welcher Term gibt den Umfang des Rechtecks in cm in Abhängigkeit von x an?"),
        steps: {
          tr: ["Uzun kenar: {a}x + {b}.", "Çevre = 2 · (kısa kenar + uzun kenar) = 2 · (x + {a}x + {b}).", "Çevre: {poly:2*(a+1),2*b}. (Sık hatalar: 2 ile çarpmayı unutmak ya da alanı yazmak.)"],
          en: ["Long side: {a}x + {b}.", "Perimeter = 2 · (short side + long side) = 2 · (x + {a}x + {b}).", "Perimeter: {poly:2*(a+1),2*b}. (Common mistakes: forgetting to multiply by 2, or writing the area.)"],
          de: ["Lange Seite: {a}x + {b}.", "Umfang = 2 · (kurze Seite + lange Seite) = 2 · (x + {a}x + {b}).", "Umfang: {poly:2*(a+1),2*b}. (Häufige Fehler: das Verdoppeln vergessen oder den Flächeninhalt angeben.)"],
        } },
      { vars: { a: { min: 2, max: 5 }, n: { min: 2, max: 12 } }, where: [],
        ifade: [
          { t: "{poly:a+1,2*n}", f: "x + n + a * x + n" },
          { t: "{poly:a+1,n}", f: "(a + 1) * x + n" },
          { t: "{poly:a,2*n}", f: "a * x + 2 * n" },
          { t: "{poly:a+1,0}", f: "(a + 1) * x" },
          { t: "{poly:2*(a+1),2*n}", f: "2 * (a + 1) * x + 2 * n" },
          { t: "{poly:a+1,a*n}", f: "(a + 1) * x + a * n" },
        ],
        text: T(
          "Bugün x yaşında olan Mert'in babasının yaşı, Mert'in yaşının {a} katıdır. {n} yıl sonra Mert ile babasının yaşları toplamı aşağıdakilerden hangisi olur?",
          "Ryan is x years old today, and his father is {a} times as old as Ryan. What will the sum of Ryan's and his father's ages be in {n} years?",
          "Ben ist heute x Jahre alt, sein Vater ist {a}-mal so alt wie Ben. Wie groß ist in {n} Jahren die Summe ihrer Alter?"),
        steps: {
          tr: ["Babanın yaşı bugün {a}x.", "{n} yıl sonra Mert x + {n}, babası {a}x + {n} yaşında olur.", "Toplam: x + {n} + {a}x + {n} = {poly:a+1,2*n}. (Sık hata: {n} yılı yalnız bir kez eklemek.)"],
          en: ["The father is {a}x today.", "In {n} years Ryan is x + {n} and his father {a}x + {n}.", "Sum: x + {n} + {a}x + {n} = {poly:a+1,2*n}. (Common mistake: adding the {n} years only once.)"],
          de: ["Der Vater ist heute {a}x.", "In {n} Jahren ist Ben x + {n}, der Vater {a}x + {n}.", "Summe: x + {n} + {a}x + {n} = {poly:a+1,2*n}. (Häufiger Fehler: die {n} Jahre nur einmal addieren.)"],
        } },
      { vars: { k: { min: 2, max: 6 }, p: { values: [15, 20, 25, 30, 35, 40] }, m: { values: [50, 100, 150, 200] } },
        where: ["m != k * p", "m - k * p != -(k * p + m)"],
        ifade: [
          { t: "{poly:1,m-k*p}", f: "x - k * p + m" },
          { t: "{poly:1,-(k*p)-m}", f: "x - k * p - m" },
          { t: "{poly:1,k*p+m}", f: "x + k * p + m" },
          { t: "{poly:1,m-k-p}", f: "x - k - p + m" },
          { t: "{poly:k,m-p}", f: "k * x - p + m" },
          { t: "{poly:1,m-p}", f: "x - p + m" },
        ],
        text: T(
          "Cebinde x TL bulunan Ece, tanesi {p} TL olan defterlerden {k} tane alıyor. Ardından annesi Ece'ye {m} TL harçlık veriyor. Ece'nin son durumdaki parasının TL cinsinden x türünden ifadesi hangisidir?",
          "Emma has x TL in her pocket. She buys {k} notebooks at {p} TL each. Then her mother gives her {m} TL pocket money. Which expression gives the money Emma has now, in TL, in terms of x?",
          "Lea hat x TL in der Tasche. Sie kauft {k} Hefte zu je {p} TL. Danach gibt ihre Mutter ihr {m} TL Taschengeld. Welcher Term gibt Leas Geld jetzt (in TL) in Abhängigkeit von x an?"),
        steps: {
          tr: ["Defterlere ödenen: {k} · {p} = {=k*p} TL; para x − {=k*p} olur.", "Harçlıkla {m} TL eklenir: x − {=k*p} + {m}.", "Sonuç: {poly:1,m-k*p}."],
          en: ["Paid for the notebooks: {k} · {p} = {=k*p} TL; the money becomes x − {=k*p}.", "The pocket money adds {m} TL: x − {=k*p} + {m}.", "Result: {poly:1,m-k*p}."],
          de: ["Für die Hefte: {k} · {p} = {=k*p} TL; das Geld wird x − {=k*p}.", "Das Taschengeld bringt {m} TL dazu: x − {=k*p} + {m}.", "Ergebnis: {poly:1,m-k*p}."],
        } },
      { vars: { n: { values: [3, 4, 5, 6] } }, where: [],
        ifade: [
          { t: "{poly:n,n*(n-1)}", f: "n * x + n * (n - 1)" },
          { t: "{poly:n,n*(n-1)/2}", f: "n * x + n * (n - 1) / 2" },
          { t: "{poly:n,2*n}", f: "n * x + 2 * n" },
          { t: "{poly:n,n*(n+1)}", f: "n * x + n * (n + 1)" },
          { t: "{poly:1,n*(n-1)}", f: "x + n * (n - 1)" },
          { t: "{poly:n,2*(n-1)}", f: "n * x + 2 * (n - 1)" },
        ],
        text: T(
          "En küçüğü x olan ardışık {n} çift sayının toplamı aşağıdakilerden hangisidir?",
          "Which expression is the sum of {n} consecutive even numbers, the smallest of which is x?",
          "Welcher Term ist die Summe von {n} aufeinanderfolgenden geraden Zahlen, deren kleinste x ist?"),
        steps: {
          tr: ["Ardışık çift sayılar ikişer artar: x, x + 2, …, x + {=2*(n-1)}.", "{n} tane x ve 2 + 4 + … + {=2*(n-1)} = {=n*(n-1)} eklenir.", "Toplam: {poly:n,n*(n-1)}. (Sık hata: sayıları birer artırmak.)"],
          en: ["Consecutive even numbers go up by 2: x, x + 2, …, x + {=2*(n-1)}.", "{n} times x plus 2 + 4 + … + {=2*(n-1)} = {=n*(n-1)}.", "Sum: {poly:n,n*(n-1)}. (Common mistake: increasing by 1.)"],
          de: ["Aufeinanderfolgende gerade Zahlen wachsen um 2: x, x + 2, …, x + {=2*(n-1)}.", "{n}-mal x und dazu 2 + 4 + … + {=2*(n-1)} = {=n*(n-1)}.", "Summe: {poly:n,n*(n-1)}. (Häufiger Fehler: um 1 erhöhen.)"],
        } },
    ],
  });
  // ---------- 6) Orta: karışım (yüzde derişim) problemleri ----------
  add({
    id: "mat-tyt-karisim-yuzde", level: 2,
    vars: { m: { values: [100, 150, 200, 300, 400] }, p: { values: [10, 20, 25, 30, 40] }, w: { values: [50, 100, 150, 200] },
      s: "m * p / 100", x: "100 * s / (m + w)", d1: "p - 100 * w / (m + w)", d2: "100 * s / w", d3: "p / 2", d4: "100 * s / m - w / 10" },
    where: ["x == round(x)", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Şeker oranı %{p} olan {m} gram şekerli suya {w} gram saf su ekleniyor. Yeni karışımın şeker oranı yüzde kaçtır?",
      "{w} grams of pure water are added to {m} grams of sugar water with a sugar content of {p}%. What is the sugar content of the new mixture in percent?",
      "Zu {m} Gramm Zuckerwasser mit {p} % Zuckergehalt werden {w} Gramm reines Wasser gegeben. Wie viel Prozent Zucker enthält die neue Mischung?"),
    steps: {
      tr: ["Şeker miktarı: {m} · {p}/100 = {s} g; su eklenince şeker değişmez.", "Yeni karışım: {m} + {w} = {=m+w} g.", "Oran: {s} / {=m+w} · 100 = %{x}."],
      en: ["Amount of sugar: {m} · {p}/100 = {s} g; adding water does not change the sugar.", "New mixture: {m} + {w} = {=m+w} g.", "Content: {s} / {=m+w} · 100 = {x}%."],
      de: ["Zuckermenge: {m} · {p}/100 = {s} g; Wasser ändert die Zuckermenge nicht.", "Neue Mischung: {m} + {w} = {=m+w} g.", "Gehalt: {s} / {=m+w} · 100 = {x} %."],
    },
    // Kurgular: su ekleme, iki karışımı birleştirme, buharlaştırma, tuz ekleme, istenen orana ulaşmak için su miktarı
    scenarios: [
      {},
      { vars: { m1: { values: [100, 200, 300] }, p1: { values: [10, 20, 30] }, m2: { values: [100, 200, 300, 400] }, p2: { values: [40, 50, 60] },
          x: "(m1 * p1 + m2 * p2) / (m1 + m2)", d1: "(p1 + p2) / 2", d2: "p1 + p2", d3: "(m1 * p2 + m2 * p1) / (m1 + m2)", d4: "p2 - p1" },
        where: ["x == round(x)", "m1 != m2", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir eczacı, alkol oranı %{p1} olan {m1} mL çözeltiyle alkol oranı %{p2} olan {m2} mL çözeltiyi karıştırıyor. Karışımın alkol oranı yüzde kaçtır?",
          "A pharmacist mixes {m1} mL of a solution with {p1}% alcohol and {m2} mL of a solution with {p2}% alcohol. What is the alcohol content of the mixture in percent?",
          "Eine Apothekerin mischt {m1} mL einer Lösung mit {p1} % Alkohol und {m2} mL einer Lösung mit {p2} % Alkohol. Wie viel Prozent Alkohol enthält die Mischung?"),
        steps: {
          tr: ["Alkol miktarları: {m1} · {p1}/100 = {=m1*p1/100} mL ve {m2} · {p2}/100 = {=m2*p2/100} mL.", "Toplam alkol {=(m1*p1+m2*p2)/100} mL, toplam çözelti {=m1+m2} mL.", "Oran: {=(m1*p1+m2*p2)/100} / {=m1+m2} · 100 = %{x}. (Sık hata: iki oranın ortalamasını almak; miktarlar farklı.)"],
          en: ["Amounts of alcohol: {m1} · {p1}/100 = {=m1*p1/100} mL and {m2} · {p2}/100 = {=m2*p2/100} mL.", "Total alcohol {=(m1*p1+m2*p2)/100} mL, total solution {=m1+m2} mL.", "Content: {=(m1*p1+m2*p2)/100} / {=m1+m2} · 100 = {x}%. (Common mistake: averaging the two percentages; the amounts differ.)"],
          de: ["Alkoholmengen: {m1} · {p1}/100 = {=m1*p1/100} mL und {m2} · {p2}/100 = {=m2*p2/100} mL.", "Alkohol insgesamt {=(m1*p1+m2*p2)/100} mL, Lösung insgesamt {=m1+m2} mL.", "Gehalt: {=(m1*p1+m2*p2)/100} / {=m1+m2} · 100 = {x} %. (Häufiger Fehler: die beiden Prozentsätze mitteln; die Mengen sind verschieden.)"],
        } },
      { vars: { m: { values: [200, 300, 400, 500, 600] }, p: { values: [10, 12, 15, 20] }, e: { values: [50, 100, 150, 200] },
          s: "m * p / 100", x: "100 * s / (m - e)", d1: "p + 100 * e / m", d2: "100 * s / (m + e)", d3: "p * 2", d4: "100 * s / e" },
        where: ["e < m / 2", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Tuz oranı %{p} olan {m} gram tuzlu su, açık bir kapta güneşte bekletiliyor ve {e} gram suyu buharlaşıyor. Kalan karışımın tuz oranı yüzde kaçtır?",
          "{m} grams of salt water with {p}% salt are left in an open dish in the sun, and {e} grams of water evaporate. What is the salt content of the remaining mixture in percent?",
          "{m} Gramm Salzwasser mit {p} % Salz stehen in einer offenen Schale in der Sonne; {e} Gramm Wasser verdunsten. Wie viel Prozent Salz enthält die übrige Mischung?"),
        steps: {
          tr: ["Tuz miktarı: {m} · {p}/100 = {s} g; buharlaşan yalnız sudur.", "Kalan karışım: {m} − {e} = {=m-e} g.", "Oran: {s} / {=m-e} · 100 = %{x}."],
          en: ["Amount of salt: {m} · {p}/100 = {s} g; only water evaporates.", "Remaining mixture: {m} − {e} = {=m-e} g.", "Content: {s} / {=m-e} · 100 = {x}%."],
          de: ["Salzmenge: {m} · {p}/100 = {s} g; nur Wasser verdunstet.", "Übrige Mischung: {m} − {e} = {=m-e} g.", "Gehalt: {s} / {=m-e} · 100 = {x} %."],
        } },
      { vars: { m: { values: [80, 100, 150, 200, 300, 400] }, p: { values: [10, 20, 25] }, t: { values: [10, 20, 25, 50, 100] },
          s: "m * p / 100", x: "100 * (s + t) / (m + t)", d1: "(p + 100) / 2", d2: "100 * (s + t) / m", d3: "100 * t / (m + t)", d4: "100 * s / (m + t)" },
        where: ["x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir aşçı, tuz oranı %{p} olan {m} gram salamura suyuna {t} gram tuz ekleyip tamamen eritiyor. Yeni salamuranın tuz oranı yüzde kaçtır?",
          "A cook adds {t} grams of salt to {m} grams of brine with {p}% salt and dissolves it completely. What is the salt content of the new brine in percent?",
          "Ein Koch gibt zu {m} Gramm Salzlake mit {p} % Salz {t} Gramm Salz und löst es vollständig auf. Wie viel Prozent Salz enthält die neue Lake?"),
        steps: {
          tr: ["Önceki tuz: {m} · {p}/100 = {s} g; yeni tuz {s} + {t} = {=s+t} g.", "Karışım da tuz kadar artar: {m} + {t} = {=m+t} g.", "Oran: {=s+t} / {=m+t} · 100 = %{x}. (Sık hata: karışımın kütlesini artırmayı unutmak.)"],
          en: ["Salt before: {m} · {p}/100 = {s} g; salt now {s} + {t} = {=s+t} g.", "The mixture also grows by the salt: {m} + {t} = {=m+t} g.", "Content: {=s+t} / {=m+t} · 100 = {x}%. (Common mistake: forgetting that the mass of the mixture increases.)"],
          de: ["Salz vorher: {m} · {p}/100 = {s} g; jetzt {s} + {t} = {=s+t} g.", "Auch die Mischung wird um das Salz schwerer: {m} + {t} = {=m+t} g.", "Gehalt: {=s+t} / {=m+t} · 100 = {x} %. (Häufiger Fehler: vergessen, dass die Masse der Mischung zunimmt.)"],
        } },
      { vars: { m: { values: [100, 200, 300, 400, 600] }, p: { values: [20, 30, 40, 50, 60] }, q: { values: [10, 15, 20, 25, 30] },
          x: "m * p / q - m", d1: "m * q / p", d2: "m * (p - q) / 100", d3: "m * p / q", d4: "m * (p - q) / q / 2" },
        where: ["q < p", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "g", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Limon suyu oranı %{p} olan {m} gram limonata çok ekşi bulunuyor. Limon suyu oranını %{q} değerine indirmek için bu limonataya kaç gram su eklenmelidir?",
          "{m} grams of lemonade with {p}% lemon juice taste too sour. How many grams of water must be added to bring the lemon juice content down to {q}%?",
          "{m} Gramm Limonade mit {p} % Zitronensaft sind zu sauer. Wie viele Gramm Wasser muss man hinzufügen, damit der Zitronensaftanteil auf {q} % sinkt?"),
        steps: {
          tr: ["Limon suyu: {m} · {p}/100 = {=m*p/100} g; su eklenince değişmez.", "Yeni karışımda bu miktar %{q} olmalı: karışım = {=m*p/100} · 100/{q} = {=m*p/q} g.", "Eklenecek su: {=m*p/q} − {m} = {x} g."],
          en: ["Lemon juice: {m} · {p}/100 = {=m*p/100} g; adding water does not change it.", "In the new mixture this must be {q}%: mixture = {=m*p/100} · 100/{q} = {=m*p/q} g.", "Water to add: {=m*p/q} − {m} = {x} g."],
          de: ["Zitronensaft: {m} · {p}/100 = {=m*p/100} g; Wasser ändert das nicht.", "In der neuen Mischung sollen das {q} % sein: Mischung = {=m*p/100} · 100/{q} = {=m*p/q} g.", "Hinzuzufügendes Wasser: {=m*p/q} − {m} = {x} g."],
        } },
    ],
  });
  // ---------- 7) Zor: hareket problemleri (tren–köprü, ortalama hız, akıntı, dairesel pist, gidiş–dönüş) ----------
  add({
    id: "mat-tyt-hareket-problemleri", level: 3,
    vars: { L: { values: [120, 150, 180, 200, 240] }, K: { values: [300, 360, 400, 480, 600, 720] }, v: { values: [15, 20, 24, 25, 30] },
      x: "(L + K) / v", d1: "K / v", d2: "L / v", d3: "(K - L) / v", d4: "(L + K) / (2 * v)" },
    where: ["x == round(x)", "K > L", ...POS, ...distinct(ANS)],
    answer: "x", unit: { tr: "saniye", en: "seconds", de: "Sekunden" }, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{L} m uzunluğundaki bir tren saniyede {v} m sabit hızla {K} m uzunluğundaki bir köprüden geçiyor. Trenin köprüye girmeye başlamasından köprüden tamamen çıkmasına kadar kaç saniye geçer?",
      "A {L} m long train crosses a {K} m long bridge at a constant speed of {v} m/s. How many seconds pass from the moment the train starts to enter the bridge until it has completely left it?",
      "Ein {L} m langer Zug fährt mit konstant {v} m/s über eine {K} m lange Brücke. Wie viele Sekunden vergehen vom Beginn der Auffahrt bis der Zug die Brücke ganz verlassen hat?"),
    steps: {
      tr: ["Tren tamamen çıkana kadar ön ucu köprü boyu + tren boyu kadar yol alır: {K} + {L} = {=K+L} m.", "Süre = yol / hız = {=K+L} / {v}.", "Süre: {x} saniye. (Sık hata: yalnız köprünün uzunluğunu almak.)"],
      en: ["Until the train has left completely, its front travels the bridge length plus the train length: {K} + {L} = {=K+L} m.", "Time = distance / speed = {=K+L} / {v}.", "Time: {x} seconds. (Common mistake: using only the length of the bridge.)"],
      de: ["Bis der Zug ganz herausgefahren ist, legt seine Spitze Brückenlänge plus Zuglänge zurück: {K} + {L} = {=K+L} m.", "Zeit = Weg / Geschwindigkeit = {=K+L} / {v}.", "Zeit: {x} Sekunden. (Häufiger Fehler: nur die Brückenlänge nehmen.)"],
    },
    // Kurgular: tren–köprü, gidiş–dönüş ortalama hız, akıntıda tekne, dairesel pistte zıt yön, iki aşamalı yolculuk
    scenarios: [
      {},
      { vars: { v1: { values: [40, 60, 30, 20] }, v2: { values: [60, 120, 90, 80, 30, 40] },
          x: "2 * v1 * v2 / (v1 + v2)", d1: "(v1 + v2) / 2", d2: "v1 + v2", d3: "abs(v2 - v1)", d4: "v1 * v2 / (v1 + v2)" },
        where: ["v1 != v2", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "km/sa", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir aile şehir merkezinden yayladaki evlerine saatte {v1} km sabit hızla gidip aynı yoldan saatte {v2} km sabit hızla geri dönüyor. Bu gidiş–dönüş yolculuğunun ortalama hızı saatte kaç km'dir?",
          "A family drives from the city centre to their house in the highlands at a constant {v1} km/h and comes back along the same road at a constant {v2} km/h. What is the average speed for the round trip in km/h?",
          "Eine Familie fährt vom Stadtzentrum mit konstant {v1} km/h zu ihrem Haus im Hochland und auf derselben Straße mit konstant {v2} km/h zurück. Wie groß ist die Durchschnittsgeschwindigkeit der Hin- und Rückfahrt in km/h?"),
        steps: {
          tr: ["Yol d km olsun: gidiş d/{v1}, dönüş d/{v2} saat sürer.", "Ortalama hız = toplam yol / toplam süre = 2d / (d/{v1} + d/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}).", "Ortalama hız: {x} km/sa. (Sık hata: iki hızın ortalamasını almak; dönüşte geçen süre farklıdır.)"],
          en: ["Let the distance be d km: the way there takes d/{v1} h, the way back d/{v2} h.", "Average speed = total distance / total time = 2d / (d/{v1} + d/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}).", "Average speed: {x} km/h. (Common mistake: averaging the two speeds; the times are different.)"],
          de: ["Die Strecke sei d km: hin d/{v1} h, zurück d/{v2} h.", "Durchschnitt = Gesamtweg / Gesamtzeit = 2d / (d/{v1} + d/{v2}) = 2 · {v1} · {v2} / ({v1} + {v2}).", "Durchschnittsgeschwindigkeit: {x} km/h. (Häufiger Fehler: die beiden Geschwindigkeiten mitteln; die Zeiten sind verschieden.)"],
        } },
      { vars: { u: { values: [12, 15, 18, 20, 24] }, a: { values: [2, 3, 4, 5, 6] }, D: { values: [36, 48, 60, 72, 90, 120] },
          x: "D / (u + a) + D / (u - a)", d1: "2 * D / u", d2: "D / (u + a)", d3: "2 * D / (u + a)", d4: "D / (u - a)" },
        where: ["a < u", "D % (u + a) == 0", "D % (u - a) == 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Durgun suda saatte {u} km hız yapabilen bir tekne, akıntı hızı saatte {a} km olan bir nehirde iki iskele arasındaki {D} km'lik yolu önce akıntı yönünde gidip sonra akıntıya karşı geri dönüyor. Gidiş–dönüş toplam kaç saat sürer?",
          "A boat that travels at {u} km/h in still water goes the {D} km between two piers on a river with a current of {a} km/h, first downstream and then back upstream. How many hours does the round trip take in total?",
          "Ein Boot, das im stehenden Wasser {u} km/h fährt, legt auf einem Fluss mit {a} km/h Strömung die {D} km zwischen zwei Anlegern zuerst stromabwärts und dann stromaufwärts zurück. Wie viele Stunden dauert Hin- und Rückfahrt insgesamt?"),
        steps: {
          tr: ["Akıntı yönünde hız {u} + {a} = {=u+a} km/sa, akıntıya karşı {u} − {a} = {=u-a} km/sa.", "Gidiş {D} / {=u+a} = {=D/(u+a)} saat, dönüş {D} / {=u-a} = {=D/(u-a)} saat.", "Toplam: {x} saat. (Sık hata: akıntıyı hiç hesaba katmamak.)"],
          en: ["Downstream speed {u} + {a} = {=u+a} km/h, upstream {u} − {a} = {=u-a} km/h.", "There {D} / {=u+a} = {=D/(u+a)} h, back {D} / {=u-a} = {=D/(u-a)} h.", "Total: {x} hours. (Common mistake: ignoring the current.)"],
          de: ["Stromabwärts {u} + {a} = {=u+a} km/h, stromaufwärts {u} − {a} = {=u-a} km/h.", "Hin {D} / {=u+a} = {=D/(u+a)} h, zurück {D} / {=u-a} = {=D/(u-a)} h.", "Insgesamt: {x} Stunden. (Häufiger Fehler: die Strömung nicht berücksichtigen.)"],
        } },
      { vars: { C: { values: [300, 400, 600, 800, 1200] }, v1: { values: [3, 4, 5, 6] }, v2: { values: [2, 4, 5, 6, 7, 10] },
          x: "C / (v1 + v2)", d1: "C / abs(v1 - v2)", d2: "C / v1", d3: "2 * C / (v1 + v2)", d4: "C / (2 * (v1 + v2))" },
        where: ["v1 != v2", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saniye", en: "seconds", de: "Sekunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Çevresi {C} m olan dairesel bir pistte aynı noktadan aynı anda, zıt yönlerde koşmaya başlayan iki koşucunun hızları saniyede {v1} m ve {v2} m'dir. Koşucular kaç saniye sonra ilk kez karşılaşır?",
          "On a circular track with a circumference of {C} m, two runners start from the same point at the same time in opposite directions, at {v1} m/s and {v2} m/s. After how many seconds do they meet for the first time?",
          "Auf einer Rundbahn mit {C} m Umfang starten zwei Läufer gleichzeitig am selben Punkt in entgegengesetzte Richtungen, mit {v1} m/s und {v2} m/s. Nach wie vielen Sekunden treffen sie sich zum ersten Mal?"),
        steps: {
          tr: ["Zıt yönlerde koştuklarında aralarındaki yol her saniye {v1} + {v2} = {=v1+v2} m kapanır.", "İlk karşılaşmada ikisinin aldığı yolların toplamı pistin çevresidir: {C} m.", "Süre: {C} / {=v1+v2} = {x} saniye. (Sık hata: hızların farkını almak; o, aynı yönde koşarken kullanılır.)"],
          en: ["Running in opposite directions, the gap between them closes by {v1} + {v2} = {=v1+v2} m every second.", "At the first meeting their distances add up to the circumference: {C} m.", "Time: {C} / {=v1+v2} = {x} seconds. (Common mistake: using the difference of the speeds; that is for the same direction.)"],
          de: ["In entgegengesetzter Richtung schließt sich der Abstand jede Sekunde um {v1} + {v2} = {=v1+v2} m.", "Beim ersten Treffen ergeben ihre Wege zusammen den Umfang: {C} m.", "Zeit: {C} / {=v1+v2} = {x} Sekunden. (Häufiger Fehler: die Differenz der Geschwindigkeiten nehmen; die gilt bei gleicher Richtung.)"],
        } },
      { vars: { t1: { values: [1, 2, 3] }, v1: { values: [60, 70, 80, 90] }, t2: { values: [2, 3, 4] }, v2: { values: [50, 60, 100, 110] },
          x: "(t1 * v1 + t2 * v2) / (t1 + t2)", d1: "(v1 + v2) / 2", d2: "t1 * v1 + t2 * v2", d3: "(t1 * v2 + t2 * v1) / (t1 + t2)", d4: "(v1 + v2) / (t1 + t2)" },
        where: ["v1 != v2", "t1 != t2", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "km/sa", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir otobüs yolculuğun ilk {t1} saatinde saatte {v1} km, sonraki {t2} saatinde saatte {v2} km sabit hızla gidiyor. Otobüsün tüm yolculuktaki ortalama hızı saatte kaç km'dir?",
          "A coach travels at a constant {v1} km/h for the first {t1} hour(s) of a journey and at a constant {v2} km/h for the next {t2} hours. What is its average speed for the whole journey in km/h?",
          "Ein Reisebus fährt in den ersten {t1} Stunde(n) konstant {v1} km/h und in den nächsten {t2} Stunden konstant {v2} km/h. Wie groß ist seine Durchschnittsgeschwindigkeit für die ganze Fahrt in km/h?"),
        steps: {
          tr: ["Alınan yollar: {t1} · {v1} = {=t1*v1} km ve {t2} · {v2} = {=t2*v2} km; toplam {=t1*v1+t2*v2} km.", "Toplam süre {=t1+t2} saat.", "Ortalama hız: {=t1*v1+t2*v2} / {=t1+t2} = {x} km/sa. (Sık hata: süreler farklıyken hızların ortalamasını almak.)"],
          en: ["Distances: {t1} · {v1} = {=t1*v1} km and {t2} · {v2} = {=t2*v2} km; in total {=t1*v1+t2*v2} km.", "Total time {=t1+t2} hours.", "Average speed: {=t1*v1+t2*v2} / {=t1+t2} = {x} km/h. (Common mistake: averaging the speeds when the times differ.)"],
          de: ["Wege: {t1} · {v1} = {=t1*v1} km und {t2} · {v2} = {=t2*v2} km; zusammen {=t1*v1+t2*v2} km.", "Gesamtzeit {=t1+t2} Stunden.", "Durchschnittsgeschwindigkeit: {=t1*v1+t2*v2} / {=t1+t2} = {x} km/h. (Häufiger Fehler: bei verschiedenen Zeiten die Geschwindigkeiten mitteln.)"],
        } },
    ],
  });
  // ---------- 8) Orta: oran ve orantı (orantılı paylaştırma, ters orantı, karışık oran) ----------
  add({
    id: "mat-tyt-oran-oranti", level: 2,
    vars: { a: { min: 1, max: 5 }, b: { min: 2, max: 7 }, k: { min: 4, max: 15 }, S: "(a + b) * k", x: "a * k",
      d1: "b * k", d2: "S * a / b", d3: "S / (a + b)", d4: "x + k" },
    where: ["a < b", "gcd(a, b) == 1", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "İki doğal sayının oranı {a}/{b} ve toplamları {S} olduğuna göre küçük sayı kaçtır?",
      "The ratio of two natural numbers is {a}/{b} and their sum is {S}. What is the smaller number?",
      "Zwei natürliche Zahlen stehen im Verhältnis {a}/{b}, ihre Summe ist {S}. Wie lautet die kleinere Zahl?"),
    steps: {
      tr: ["Sayılar {a}k ve {b}k biçimindedir.", "{a}k + {b}k = {=a+b}k = {S} → k = {k}.", "Küçük sayı: {a} · {k} = {x}."],
      en: ["The numbers are {a}k and {b}k.", "{a}k + {b}k = {=a+b}k = {S} → k = {k}.", "Smaller number: {a} · {k} = {x}."],
      de: ["Die Zahlen sind {a}k und {b}k.", "{a}k + {b}k = {=a+b}k = {S} → k = {k}.", "Kleinere Zahl: {a} · {k} = {x}."],
    },
    // Kurgular: oran + toplam, ödülün yaşlarla orantılı paylaştırılması, ters orantı (hız–süre), iki oranın birleştirilmesi, sınıf mevcudu oranı ve fark
    scenarios: [
      {},
      { vars: { p: { values: [2, 3, 4] }, q: { values: [3, 4, 5] }, r: { values: [5, 6, 7, 8] }, k: { values: [50, 100, 150, 200, 250] },
          S: "(p + q + r) * k", x: "r * k", d1: "S / 3", d2: "p * k", d3: "(q + r) * k", d4: "S * r / (p + q)" },
        where: ["p < q", "q < r", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir dede {S} TL bayram harçlığını üç torununa yaşlarıyla doğru orantılı olarak paylaştırıyor. Torunların yaşları {p}, {q} ve {r} olduğuna göre en büyük torun kaç TL alır?",
          "A grandfather shares {S} TL of holiday money among his three grandchildren in direct proportion to their ages. The grandchildren are {p}, {q} and {r} years old. How many TL does the oldest grandchild get?",
          "Ein Großvater verteilt {S} TL Feiertagsgeld im direkten Verhältnis zu ihrem Alter an seine drei Enkel. Die Enkel sind {p}, {q} und {r} Jahre alt. Wie viele TL bekommt das älteste Enkelkind?"),
        steps: {
          tr: ["Paylar {p}k, {q}k ve {r}k olur.", "{p}k + {q}k + {r}k = {=p+q+r}k = {S} → k = {k}.", "En büyük torun: {r} · {k} = {x} TL. (Sık hata: parayı eşit bölmek.)"],
          en: ["The shares are {p}k, {q}k and {r}k.", "{p}k + {q}k + {r}k = {=p+q+r}k = {S} → k = {k}.", "Oldest grandchild: {r} · {k} = {x} TL. (Common mistake: sharing the money equally.)"],
          de: ["Die Anteile sind {p}k, {q}k und {r}k.", "{p}k + {q}k + {r}k = {=p+q+r}k = {S} → k = {k}.", "Ältestes Enkelkind: {r} · {k} = {x} TL. (Häufiger Fehler: das Geld gleich aufteilen.)"],
        } },
      { vars: { v1: { values: [40, 50, 60, 80, 90] }, t1: { values: [3, 4, 5, 6] }, v2: { values: [60, 75, 100, 120] },
          x: "v1 * t1 / v2", d1: "v2 * t1 / v1", d2: "t1 * v2 / 60", d3: "t1 + (v2 - v1) / 10", d4: "x + 1" },
        where: ["v1 < v2", "x == round(x * 2) / 2", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kamyon iki şehir arasındaki yolu saatte {v1} km sabit hızla {t1} saatte alıyor. Aynı yolu saatte {v2} km sabit hızla giden bir otomobil kaç saatte alır?",
          "A truck covers the road between two cities at a constant {v1} km/h in {t1} hours. How many hours does a car travelling the same road at a constant {v2} km/h take?",
          "Ein Lkw fährt die Strecke zwischen zwei Städten mit konstant {v1} km/h in {t1} Stunden. Wie viele Stunden braucht ein Auto mit konstant {v2} km/h für dieselbe Strecke?"),
        steps: {
          tr: ["Yol aynı olduğundan hız ile süre ters orantılıdır: hız · süre = sabit.", "{v1} · {t1} = {=v1*t1} km.", "Süre: {=v1*t1} / {v2} = {x} saat. (Sık hata: doğru orantı kurmak.)"],
          en: ["The distance is the same, so speed and time are inversely proportional: speed · time = constant.", "{v1} · {t1} = {=v1*t1} km.", "Time: {=v1*t1} / {v2} = {x} hours. (Common mistake: using direct proportion.)"],
          de: ["Die Strecke bleibt gleich, also sind Geschwindigkeit und Zeit umgekehrt proportional: Geschwindigkeit · Zeit = konstant.", "{v1} · {t1} = {=v1*t1} km.", "Zeit: {=v1*t1} / {v2} = {x} Stunden. (Häufiger Fehler: direkt proportional rechnen.)"],
        } },
      { vars: { a: { values: [2, 3, 4] }, b: { values: [3, 5] }, c: { values: [2, 4, 6] }, d: { values: [3, 5, 7] }, k: { min: 1, max: 5 },
          y: "b * c * k", x: "a * c * k", z: "b * d * k", d1: "a * d * k", d2: "x + z", d3: "y / 2", d4: "z - x" },
        where: ["a < b", "c < d", "gcd(a, b) == 1", "gcd(c, d) == 1", "x != z", ...POS, ...distinct(["x", "d1", "d2", "d3", "d4"])],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x/y = {a}/{b} ve y/z = {c}/{d} olmak üzere y = {y} ise x kaçtır?",
          "Given x/y = {a}/{b} and y/z = {c}/{d}, if y = {y}, what is x?",
          "Es gilt x/y = {a}/{b} und y/z = {c}/{d}. Wenn y = {y} ist, wie groß ist x?"),
        steps: {
          tr: ["x/y = {a}/{b} olduğundan x = y · {a}/{b}.", "y = {y} yazılır: x = {y} · {a} / {b}.", "x = {x}. (y/z oranı x'i bulmak için gerekmez.)"],
          en: ["Since x/y = {a}/{b}, x = y · {a}/{b}.", "Substitute y = {y}: x = {y} · {a} / {b}.", "x = {x}. (The ratio y/z is not needed to find x.)"],
          de: ["Da x/y = {a}/{b}, ist x = y · {a}/{b}.", "y = {y} einsetzen: x = {y} · {a} / {b}.", "x = {x}. (Das Verhältnis y/z braucht man für x nicht.)"],
        } },
      { vars: { a: { min: 2, max: 5 }, b: { min: 3, max: 7 }, k: { min: 2, max: 6 }, F: "(b - a) * k", x: "(a + b) * k", d1: "F * (a + b)", d2: "(b - a) * k * 2", d3: "a * k", d4: "x + F" },
        where: ["a < b", "gcd(a, b) == 1", "x <= 40", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sınıfta kız öğrenci sayısının erkek öğrenci sayısına oranı {a}/{b} olarak veriliyor. Erkek öğrenciler kız öğrencilerden {F} kişi fazla olduğuna göre sınıf mevcudu kaçtır?",
          "In a class, the ratio of the number of girls to the number of boys is {a}/{b}. There are {F} more boys than girls. How many students are in the class?",
          "In einer Klasse ist das Verhältnis der Anzahl der Mädchen zur Anzahl der Jungen {a}/{b}. Es gibt {F} Jungen mehr als Mädchen. Wie viele Kinder hat die Klasse?"),
        steps: {
          tr: ["Kızlar {a}k, erkekler {b}k kişidir.", "Fark: {b}k − {a}k = {=b-a}k = {F} → k = {k}.", "Mevcut: ({a} + {b}) · {k} = {x}."],
          en: ["There are {a}k girls and {b}k boys.", "Difference: {b}k − {a}k = {=b-a}k = {F} → k = {k}.", "Class size: ({a} + {b}) · {k} = {x}."],
          de: ["Es gibt {a}k Mädchen und {b}k Jungen.", "Differenz: {b}k − {a}k = {=b-a}k = {F} → k = {k}.", "Klassengröße: ({a} + {b}) · {k} = {x}."],
        } },
    ],
  });
})();
