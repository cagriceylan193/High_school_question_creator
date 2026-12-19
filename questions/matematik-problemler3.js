// MATEMATİK · TYT temel matematik — Problemler 3: yaş, sayı-kesir ve hareket problemleri (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-problemler3.js bağımsız olarak (yılları, litreleri, dakikaları tek tek ilerleterek) yeniden hesaplar.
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
  const YIL = { tr: "yıl", en: "years", de: "Jahre" };
  const DK = { tr: "dakika", en: "minutes", de: "Minuten" };

  // ---------- 1) Kolay: yaş problemleri ----------
  add({
    id: "mat-tyt-yas-problemi", level: 1,
    vars: { S: { min: 20, max: 60 }, n: { min: 3, max: 12 }, x: "S + 2 * n", d1: "S + n", d2: "S + 3 * n", d3: "2 * S + n", d4: "S - 2 * n" },
    where: ["S > 2 * n", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "İki kardeşin bugünkü yaşlarının toplamı {S} olarak veriliyor. {n} yıl sonra yaşlarının toplamı kaç olur?",
      "The ages of two siblings add up to {S} today. What will their ages add up to in {n} years?",
      "Die Alter zweier Geschwister ergeben heute zusammen {S}. Wie groß ist die Summe ihrer Alter in {n} Jahren?"),
    steps: {
      tr: ["Her yıl iki kardeşin her biri 1 yaş büyür; toplam yılda 2 artar.", "{n} yılda toplam 2 · {n} = {=2*n} artar.", "{S} + {=2*n} = {x}. (Sık hata: yalnız {n} eklemek.)"],
      en: ["Each year each sibling gets 1 year older; the sum grows by 2 a year.", "In {n} years the sum grows by 2 · {n} = {=2*n}.", "{S} + {=2*n} = {x}. (Common mistake: adding only {n}.)"],
      de: ["Jedes Jahr wird jedes Geschwister 1 Jahr älter; die Summe wächst um 2 pro Jahr.", "In {n} Jahren wächst sie um 2 · {n} = {=2*n}.", "{S} + {=2*n} = {x}. (Häufiger Fehler: nur {n} addieren.)"],
    },
    // Kurgular: toplam yaş ileride, kat ve fark, geçmişte toplam, doğduğunda yaş, kaç yıl sonra iki katı
    scenarios: [
      {},
      { vars: { x: { min: 6, max: 18 }, k: { values: [3, 4, 5] }, f: "(k - 1) * x", d1: "k * x", d2: "f / k", d3: "f - x", d4: "f" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: YIL, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir babanın yaşı oğlunun yaşının {k} katıdır. Baba ile oğlu arasındaki yaş farkı {f} olduğuna göre oğul kaç yaşındadır?",
          "A father is {k} times as old as his son. The difference between their ages is {f}. How old is the son?",
          "Ein Vater ist {k}-mal so alt wie sein Sohn. Der Altersunterschied beträgt {f} Jahre. Wie alt ist der Sohn?"),
        steps: {
          tr: ["Oğul x yaşında ise baba {k}x yaşındadır.", "Fark: {k}x − x = {=k-1}x = {f}.", "x = {f} / {=k-1} = {x} yıl."],
          en: ["If the son is x, the father is {k}x.", "Difference: {k}x − x = {=k-1}x = {f}.", "x = {f} / {=k-1} = {x} years."],
          de: ["Ist der Sohn x Jahre alt, so ist der Vater {k}x.", "Unterschied: {k}x − x = {=k-1}x = {f}.", "x = {f} / {=k-1} = {x} Jahre."],
        } },
      { vars: { T0: { min: 40, max: 90 }, k: { min: 2, max: 8 }, x: "T0 - 3 * k", d1: "T0 - k", d2: "T0 - 2 * k", d3: "T0 + 3 * k", d4: "T0 - 4 * k" },
        where: ["x > 5", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Üç kardeşin bugünkü yaşları toplamı {T0} olarak biliniyor. {k} yıl önce yaşları toplamı kaçtı? (Üçü de {k} yıl önce doğmuştu.)",
          "The ages of three siblings add up to {T0} today. What did their ages add up to {k} years ago? (All three were already born then.)",
          "Die Alter von drei Geschwistern ergeben heute {T0}. Wie groß war die Summe vor {k} Jahren? (Alle drei waren damals schon geboren.)"),
        steps: {
          tr: ["Her kardeş {k} yıl önce {k} yaş küçüktü.", "Toplam 3 · {k} = {=3*k} azalır.", "{T0} − {=3*k} = {x}. (Sık hata: yalnız {k} çıkarmak.)"],
          en: ["{k} years ago each sibling was {k} years younger.", "The sum is smaller by 3 · {k} = {=3*k}.", "{T0} − {=3*k} = {x}. (Common mistake: subtracting only {k}.)"],
          de: ["Vor {k} Jahren war jedes Geschwister {k} Jahre jünger.", "Die Summe ist um 3 · {k} = {=3*k} kleiner.", "{T0} − {=3*k} = {x}. (Häufiger Fehler: nur {k} abziehen.)"],
        } },
      { vars: { a: { min: 20, max: 35 }, x: { min: 5, max: 25 }, S: "2 * x + a", d1: "(S + a) / 2", d2: "S / 2", d3: "S - a", d4: "a" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: YIL, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Elif doğduğunda annesi {a} yaşındaydı. Bugün Elif ile annesinin yaşları toplamı {S} olduğuna göre Elif kaç yaşındadır?",
          "When Elif was born, her mother was {a}. Today Elif's and her mother's ages add up to {S}. How old is Elif?",
          "Als Elif geboren wurde, war ihre Mutter {a}. Heute sind beide zusammen {S} Jahre alt. Wie alt ist Elif?"),
        steps: {
          tr: ["Aradaki yaş farkı hiç değişmez: anne her zaman Elif'ten {a} yaş büyüktür.", "Elif x ise anne x + {a}: x + x + {a} = {S}.", "2x = {=S-a}, x = {x} yıl."],
          en: ["The age difference never changes: the mother is always {a} years older.", "If Elif is x, her mother is x + {a}: x + x + {a} = {S}.", "2x = {=S-a}, x = {x} years."],
          de: ["Der Altersunterschied bleibt immer gleich: die Mutter ist stets {a} Jahre älter.", "Ist Elif x, so die Mutter x + {a}: x + x + {a} = {S}.", "2x = {=S-a}, x = {x} Jahre."],
        } },
      { vars: { B: { min: 4, max: 15 }, x: { min: 2, max: 20 }, A: "2 * B + x", d1: "A - B", d2: "A - 2 * B + 1", d3: "A / 2 - B", d4: "B" },
        where: ["A - B >= 18", ...POS, ...distinct(ANS)],
        answer: "x", unit: YIL, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Annenin yaşı {A}, kızının yaşı {B} olarak veriliyor. Kaç yıl sonra annenin yaşı kızının yaşının 2 katı olur?",
          "A mother is {A} and her daughter is {B}. In how many years will the mother be twice as old as her daughter?",
          "Eine Mutter ist {A}, ihre Tochter {B}. In wie vielen Jahren ist die Mutter doppelt so alt wie die Tochter?"),
        steps: {
          tr: ["t yıl sonra: {A} + t = 2 · ({B} + t).", "{A} + t = {=2*B} + 2t ⇒ t = {A} − {=2*B}.", "t = {x} yıl. (Sık hata: t yılı yalnız birinin yaşına eklemek.)"],
          en: ["In t years: {A} + t = 2 · ({B} + t).", "{A} + t = {=2*B} + 2t ⇒ t = {A} − {=2*B}.", "t = {x} years. (Common mistake: adding t to only one age.)"],
          de: ["In t Jahren: {A} + t = 2 · ({B} + t).", "{A} + t = {=2*B} + 2t ⇒ t = {A} − {=2*B}.", "t = {x} Jahre. (Häufiger Fehler: t nur bei einem Alter addieren.)"],
        } },
    ],
  });

  // ---------- 2) Orta: sayı ve kesir problemleri ----------
  add({
    id: "mat-tyt-sayi-kesir-problemi", level: 2,
    vars: { p: { values: [1, 2, 3] }, q: { values: [3, 4, 5, 6] }, r: { values: [1, 3, 5] }, s: { values: [2, 4, 6, 8] }, u: { min: 2, max: 9 },
      N: "u * q * s", A: "N * p / q", x: "N * r / s", d1: "A * r / s", d2: "N", d3: "A * s / r", d4: "N * r / s + A" },
    where: ["p < q", "r < s", "p * s != r * q", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir sayının {p}/{q} kadarı {A} olduğuna göre aynı sayının {r}/{s} kadarı kaçtır?",
      "{p}/{q} of a number is {A}. What is {r}/{s} of the same number?",
      "{p}/{q} einer Zahl ist {A}. Wie viel ist {r}/{s} derselben Zahl?"),
    steps: {
      tr: ["Önce sayının kendisi bulunur: {A} · {q} / {p} = {N}.", "{r}/{s} kadarı: {N} · {r} / {s}.", "= {x}. (Sık hata: {A} sayısının {r}/{s} kadarını almak.)"],
      en: ["First find the number itself: {A} · {q} / {p} = {N}.", "{r}/{s} of it: {N} · {r} / {s}.", "= {x}. (Common mistake: taking {r}/{s} of {A}.)"],
      de: ["Zuerst die Zahl selbst: {A} · {q} / {p} = {N}.", "{r}/{s} davon: {N} · {r} / {s}.", "= {x}. (Häufiger Fehler: {r}/{s} von {A} nehmen.)"],
    },
    // Kurgular: kesirden kesre, kalanın kesri ile harcama, depo doluluğu, kat ilişkisiyle iki sayı, oranla sınıf mevcudu
    scenarios: [
      {},
      { vars: { k: { min: 2, max: 9 }, K: "6 * k", x: "2 * K", d1: "3 * K", d2: "4 * K / 3", d3: "K + 12", d4: "K * 3 / 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ayşe parasının 1/3 kadarıyla kitap, kalan parasının 1/4 kadarıyla defter alıyor ve geriye {K} TL kalıyor. Ayşe'nin başlangıçta kaç TL'si vardı?",
          "Ayşe spends 1/3 of her money on a book and then 1/4 of what is left on a notebook. She has {K} TL left. How much money did she have at the start?",
          "Ayşe gibt 1/3 ihres Geldes für ein Buch aus und vom Rest 1/4 für ein Heft. Es bleiben {K} TL. Wie viel Geld hatte sie am Anfang?"),
        steps: {
          tr: ["Başlangıç parası P olsun. Kitaptan sonra 2P/3 kalır.", "Defter kalanın 1/4 kadarı; geriye kalanın 3/4 kadarı kalır: 2P/3 · 3/4 = P/2.", "P/2 = {K} ⇒ P = {x} TL. (Sık hata: 1/4 kesrini başlangıç parasına uygulamak.)"],
          en: ["Let the starting money be P. After the book, 2P/3 is left.", "The notebook is 1/4 of the rest; 3/4 of the rest remains: 2P/3 · 3/4 = P/2.", "P/2 = {K} ⇒ P = {x} TL. (Common mistake: applying the 1/4 to the starting money.)"],
          de: ["Das Startgeld sei P. Nach dem Buch bleiben 2P/3.", "Das Heft kostet 1/4 des Rests; 3/4 des Rests bleiben: 2P/3 · 3/4 = P/2.", "P/2 = {K} ⇒ P = {x} TL. (Häufiger Fehler: das 1/4 auf das Startgeld beziehen.)"],
        } },
      { vars: { x: { values: [40, 60, 80, 100, 120, 140, 160, 200] }, L: "x * (3 / 4 - 2 / 5)", d1: "L * 4 / 3", d2: "L * 5 / 2", d3: "x / 2", d4: "L * 20 / 3" },
        where: ["L == round(L)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "L", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir su deposunun 2/5 kadarı doludur. Depoya {L} litre su eklenince deponun 3/4 kadarı doluyor. Depo tamamen dolunca kaç litre su alır?",
          "A water tank is 2/5 full. After {L} litres are added, it is 3/4 full. How many litres does the full tank hold?",
          "Ein Wassertank ist zu 2/5 gefüllt. Nach Zugabe von {L} Litern ist er zu 3/4 voll. Wie viele Liter fasst der volle Tank?"),
        steps: {
          tr: ["Eklenen su, deponun 3/4 − 2/5 = 7/20 kadarıdır.", "Depo hacmi V ise 7V/20 = {L}.", "V = {L} · 20 / 7 = {x} L."],
          en: ["The added water is 3/4 − 2/5 = 7/20 of the tank.", "If the tank holds V, then 7V/20 = {L}.", "V = {L} · 20 / 7 = {x} L."],
          de: ["Das zugegebene Wasser ist 3/4 − 2/5 = 7/20 des Tanks.", "Fasst der Tank V, so gilt 7V/20 = {L}.", "V = {L} · 20 / 7 = {x} L."],
        } },
      { vars: { x: { min: 4, max: 30 }, k: { min: 2, max: 6 }, S: "x * (k + 1)", d1: "k * x", d2: "S / k", d3: "S - k", d4: "S / 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Toplamları {S} olan iki pozitif sayıdan büyüğü küçüğünün {k} katıdır. Küçük sayı kaçtır?",
          "Two positive numbers add up to {S}, and the larger is {k} times the smaller. What is the smaller number?",
          "Zwei positive Zahlen ergeben zusammen {S}; die größere ist das {k}-Fache der kleineren. Wie groß ist die kleinere?"),
        steps: {
          tr: ["Küçük sayı x ise büyük sayı {k}x.", "x + {k}x = {=k+1}x = {S}.", "x = {S} / {=k+1} = {x}. (Büyük sayı {=k*x} yanlış şık olarak sık seçilir.)"],
          en: ["If the smaller number is x, the larger is {k}x.", "x + {k}x = {=k+1}x = {S}.", "x = {S} / {=k+1} = {x}. (The larger number, {=k*x}, is a common wrong choice.)"],
          de: ["Ist die kleinere Zahl x, so die größere {k}x.", "x + {k}x = {=k+1}x = {S}.", "x = {S} / {=k+1} = {x}. (Die größere Zahl {=k*x} wird oft fälschlich gewählt.)"],
        } },
      { vars: { u: { min: 2, max: 5 }, a: { values: [3, 5, 7] }, b: { values: [4, 5, 8] }, M: "u * (a + b)", x: "u * a", d1: "u * b", d2: "M / 2", d3: "M * a / b", d4: "u * a + 1" },
        where: ["a < b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Mevcudu {M} olan bir sınıfta kız öğrencilerin sayısı, erkek öğrencilerin sayısının {a}/{b} kadarıdır. Sınıfta kaç kız öğrenci vardır?",
          "A class has {M} students. The number of girls is {a}/{b} of the number of boys. How many girls are in the class?",
          "Eine Klasse hat {M} Lernende. Die Zahl der Mädchen ist {a}/{b} der Zahl der Jungen. Wie viele Mädchen sind in der Klasse?"),
        steps: {
          tr: ["Kız : erkek = {a} : {b}; toplam {=a+b} pay.", "Bir pay: {M} / {=a+b} = {u}.", "Kızlar: {a} · {u} = {x}. (Sık hata: {M} sayısının {a}/{b} kadarını almak.)"],
          en: ["Girls : boys = {a} : {b}; {=a+b} parts in total.", "One part: {M} / {=a+b} = {u}.", "Girls: {a} · {u} = {x}. (Common mistake: taking {a}/{b} of {M}.)"],
          de: ["Mädchen : Jungen = {a} : {b}; insgesamt {=a+b} Teile.", "Ein Teil: {M} / {=a+b} = {u}.", "Mädchen: {a} · {u} = {x}. (Häufiger Fehler: {a}/{b} von {M} nehmen.)"],
        } },
    ],
  });

  // ---------- 3) Orta: hareket problemleri 2 ----------
  add({
    id: "mat-tyt-hareket-2", level: 2,
    vars: { v2: { values: [40, 50, 60, 70] }, f: { values: [10, 15, 20, 30] }, x: { min: 2, max: 6 }, v1: "v2 + f", d: "f * x", d1: "d / v1", d2: "d / (v1 + v2)", d3: "x + 1", d4: "d / v2" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Aynı yolda aynı yöne giden iki araçtan öndeki saatte {v2} km, arkadaki saatte {v1} km hızla gidiyor. Aralarında {d} km varken arkadaki araç öndekine kaç saat sonra yetişir?",
      "Two cars drive the same way on the same road. The front one goes at {v2} km/h and the one behind at {v1} km/h. They are {d} km apart. After how many hours does the one behind catch up?",
      "Zwei Autos fahren auf derselben Straße in dieselbe Richtung. Das vordere fährt {v2} km/h, das hintere {v1} km/h. Sie sind {d} km voneinander entfernt. Nach wie vielen Stunden holt das hintere auf?"),
    steps: {
      tr: ["Aynı yönde giderken aradaki mesafe saatte {v1} − {v2} = {f} km kapanır.", "Süre = mesafe / kapanma hızı.", "{d} / {f} = {x} saat. (Sık hata: hızları toplamak; o, karşılıklı harekette olur.)"],
      en: ["Going the same way, the gap closes by {v1} − {v2} = {f} km each hour.", "Time = distance / closing speed.", "{d} / {f} = {x} hours. (Common mistake: adding the speeds, which is for moving towards each other.)"],
      de: ["In gleicher Richtung schrumpft der Abstand um {v1} − {v2} = {f} km pro Stunde.", "Zeit = Abstand / Annäherungsgeschwindigkeit.", "{d} / {f} = {x} Stunden. (Häufiger Fehler: die Geschwindigkeiten addieren; das gilt bei Gegenverkehr.)"],
    },
    // Kurgular: arkadan yetişme, dairesel pistte karşılaşma, tünelden geçen tren, akıntıda tekne, iki bölümlü yolculukta ortalama hız
    scenarios: [
      {},
      { vars: { L: { values: [400, 600, 800, 1200] }, a: { values: [100, 150, 200] }, b: { values: [50, 100, 150, 200] }, x: "L / (a + b)", d1: "L / abs(a - b)", d2: "L / a", d3: "2 * L / (a + b)", d4: "L / (a + b) + 1" },
        where: ["a != b", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: DK, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Çevresi {L} m olan dairesel bir pistte iki koşucu aynı noktadan zıt yönlere koşmaya başlıyor. Biri dakikada {a} m, öbürü dakikada {b} m koştuğuna göre ilk kez kaç dakika sonra karşılaşırlar?",
          "Two runners start from the same point on a circular track of {L} m and run in opposite directions, one at {a} m per minute and the other at {b} m per minute. After how many minutes do they meet for the first time?",
          "Zwei Läufer starten am selben Punkt einer {L} m langen Rundbahn in entgegengesetzte Richtungen, einer mit {a} m pro Minute, der andere mit {b} m pro Minute. Nach wie vielen Minuten treffen sie sich zum ersten Mal?"),
        steps: {
          tr: ["Zıt yönde koşarken ikisi birlikte dakikada {a} + {b} = {=a+b} m yol alır.", "İlk karşılaşmada ikisinin toplam yolu pistin çevresi kadardır: {L} m.", "{L} / {=a+b} = {x} dakika."],
          en: ["Running in opposite directions, together they cover {a} + {b} = {=a+b} m per minute.", "At the first meeting their total distance equals the track length: {L} m.", "{L} / {=a+b} = {x} minutes."],
          de: ["In Gegenrichtung legen beide zusammen {a} + {b} = {=a+b} m pro Minute zurück.", "Beim ersten Treffen ist ihr Gesamtweg gleich der Bahnlänge: {L} m.", "{L} / {=a+b} = {x} Minuten."],
        } },
      { vars: { t: { values: [100, 120, 150, 200, 240] }, T0: { values: [300, 400, 500, 600, 800] }, v: { values: [10, 20, 25] }, x: "(t + T0) / v", d1: "T0 / v", d2: "(T0 - t) / v", d3: "t / v", d4: "(t + T0) / v + 5" },
        where: ["x == round(x)", "d2 > 0", ...POS, ...distinct(ANS)],
        answer: "x", unit: "s", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Uzunluğu {t} m olan bir tren, saniyede {v} m sabit hızla {T0} m uzunluğundaki bir tünele giriyor. Trenin tünele girmeye başladığı andan tamamen çıktığı ana kadar kaç saniye geçer?",
          "A train {t} m long enters a tunnel {T0} m long at a constant {v} m/s. How many seconds pass from the moment the front enters until the whole train has left the tunnel?",
          "Ein {t} m langer Zug fährt mit konstant {v} m/s in einen {T0} m langen Tunnel. Wie viele Sekunden vergehen vom Einfahren der Spitze bis der ganze Zug den Tunnel verlassen hat?"),
        steps: {
          tr: ["Trenin tamamen çıkması için önü tünel boyu kadar, sonra da kendi boyu kadar yol almalıdır.", "Toplam yol: {T0} + {t} = {=t+T0} m.", "Süre: {=t+T0} / {v} = {x} s. (Sık hata: yalnız tünel boyunu almak.)"],
          en: ["To leave completely, the front must cover the tunnel length and then the train's own length.", "Total distance: {T0} + {t} = {=t+T0} m.", "Time: {=t+T0} / {v} = {x} s. (Common mistake: using only the tunnel length.)"],
          de: ["Um ganz herauszukommen, muss die Spitze die Tunnellänge und dann noch die Zuglänge zurücklegen.", "Gesamtweg: {T0} + {t} = {=t+T0} m.", "Zeit: {=t+T0} / {v} = {x} s. (Häufiger Fehler: nur die Tunnellänge nehmen.)"],
        } },
      { vars: { v: { values: [12, 15, 18, 20, 24] }, c: { values: [2, 3, 4, 6] }, x: { min: 2, max: 5 }, d: "(v + c) * x", d1: "d / (v - c)", d2: "d / v", d3: "x + 1", d4: "d / c" },
        where: ["c < v", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Durgun suda saatte {v} km hız yapan bir tekne, akıntı hızının saatte {c} km olduğu bir nehirde akıntı yönünde {d} km gidiyor. Bu yolculuk kaç saat sürer?",
          "A boat that does {v} km/h in still water travels {d} km downstream on a river whose current is {c} km/h. How many hours does the trip take?",
          "Ein Boot fährt in ruhigem Wasser {v} km/h. Auf einem Fluss mit {c} km/h Strömung fährt es {d} km stromabwärts. Wie viele Stunden dauert das?"),
        steps: {
          tr: ["Akıntı yönünde hızlar toplanır: {v} + {c} = {=v+c} km/sa.", "Süre = yol / hız.", "{d} / {=v+c} = {x} saat. (Sık hata: akıntıya karşı hızı, {=v-c} km/sa, kullanmak.)"],
          en: ["Downstream the speeds add: {v} + {c} = {=v+c} km/h.", "Time = distance / speed.", "{d} / {=v+c} = {x} hours. (Common mistake: using the upstream speed, {=v-c} km/h.)"],
          de: ["Stromabwärts addieren sich die Geschwindigkeiten: {v} + {c} = {=v+c} km/h.", "Zeit = Weg / Geschwindigkeit.", "{d} / {=v+c} = {x} Stunden. (Häufiger Fehler: die Geschwindigkeit stromaufwärts, {=v-c} km/h, nehmen.)"],
        } },
      { vars: { v1: { values: [40, 60, 80, 90] }, t1: { min: 1, max: 4 }, v2: { values: [50, 70, 100, 120] }, t2: { min: 1, max: 4 }, x: "(v1 * t1 + v2 * t2) / (t1 + t2)", d1: "(v1 + v2) / 2", d2: "(v1 * t1 + v2 * t2) / 2", d3: "max(v1, v2)", d4: "(v1 * t1 + v2 * t2) / (t1 + t2) + 5" },
        where: ["t1 != t2", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "km/sa", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir otobüs yolculuğun ilk {t1} saatinde saatte {v1} km, sonraki {t2} saatinde saatte {v2} km hızla gidiyor. Otobüsün bütün yolculuktaki ortalama hızı saatte kaç km'dir?",
          "A bus drives at {v1} km/h for the first {t1} hours of a trip and at {v2} km/h for the next {t2} hours. What is its average speed for the whole trip, in km/h?",
          "Ein Bus fährt in den ersten {t1} Stunden {v1} km/h und in den nächsten {t2} Stunden {v2} km/h. Wie groß ist seine Durchschnittsgeschwindigkeit für die ganze Fahrt in km/h?"),
        steps: {
          tr: ["Toplam yol: {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} km.", "Toplam süre: {t1} + {t2} = {=t1+t2} saat.", "Ortalama hız: {=v1*t1+v2*t2} / {=t1+t2} = {x} km/sa. (Sık hata: iki hızın ortalamasını almak.)"],
          en: ["Total distance: {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} km.", "Total time: {t1} + {t2} = {=t1+t2} hours.", "Average speed: {=v1*t1+v2*t2} / {=t1+t2} = {x} km/h. (Common mistake: averaging the two speeds.)"],
          de: ["Gesamtweg: {v1} · {t1} + {v2} · {t2} = {=v1*t1+v2*t2} km.", "Gesamtzeit: {t1} + {t2} = {=t1+t2} Stunden.", "Durchschnitt: {=v1*t1+v2*t2} / {=t1+t2} = {x} km/h. (Häufiger Fehler: die beiden Geschwindigkeiten mitteln.)"],
        } },
    ],
  });
})();
