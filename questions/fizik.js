// FİZİK · Temel şablonlar
// level: 1 = kolay, 2 = orta, 3 = zor.
// Yer çekimi ivmesi g = 10 m/s² alınmıştır (lise konvansiyonu).
// Konu anahtarları (topic) i18n.js içindeki "topics" listesinde tanımlıdır.

// --- Madde ve özellikleri -----------------------------------------------------

QB.add({
  id: "fiz-madde-yogunluk",
  subject: "fizik",
  topic: "madde",
  grade: 9,
  level: 1,
  vars: {
    V: { min: 10, max: 50, step: 5 },
    d: { values: [0.8, 1.5, 2, 2.5, 2.7, 4, 7.8, 8.9] },
    m: "d * V",
  },
  answer: "d",
  decimals: 1,
  unit: "g/cm³",
  distractors: ["V / m", "d * 2", "d + 1", "m / (2 * V)"],
  text: {
    tr: "Kütlesi {m} g olan bir cismin hacmi {V} cm³'tür. Cismin yoğunluğu kaç g/cm³'tür?",
    en: "An object has a mass of {m} g and a volume of {V} cm³. What is its density in g/cm³?",
    de: "Ein Körper hat die Masse {m} g und das Volumen {V} cm³. Wie groß ist seine Dichte in g/cm³?",
  },
});

// --- Hareket ------------------------------------------------------------------

QB.add({
  id: "fiz-hareket-yol",
  subject: "fizik",
  topic: "hareket",
  grade: 9,
  level: 1,
  type: "open",
  vars: {
    ad: { type: "name" },
    v: { min: 40, max: 120, step: 20 },
    t: { min: 1, max: 5, step: 0.5 },
  },
  answer: "v * t",
  unit: "km",
  text: {
    tr: "{ad}, otomobiliyle {v} km/sa sabit hızla {t} saat yol alıyor. Bu sürede kaç km yol alır?",
    en: "{ad} drives at a constant {v} km/h for {t} hours. How many kilometres does {ad} travel?",
    de: "{ad} fährt {t} Stunden lang mit konstant {v} km/h. Wie viele Kilometer legt {ad} zurück?",
  },
  // Kurgular: sabit hızla alınan yol; bağlam, birim ve verinin geldiği yer değişir.
  scenarios: [
    {}, // 1: otomobil (ana şablon)
    { // 2: yük gemisi, kalkış/varış saatleri şekilde
      vars: {
        v: { values: [20, 24, 30, 36, 40] },
        h0: { values: [6, 7, 8, 9, 10] },
        m0: { values: [0, 15, 30] },
        t: { values: [1.5, 2, 2.5, 3, 4, 5] },
      },
      text: {
        tr: "Bir yük gemisi K limanından L limanına {v} km/sa sabit hızla, düz bir rota boyunca gidiyor. Geminin kalkış ve varış saatleri şekilde verilmiştir. İki liman arası kaç km'dir?",
        en: "A cargo ship sails from port K to port L along a straight route at a constant {v} km/h. Its departure and arrival times are shown. How many kilometres apart are the two ports?",
        de: "Ein Frachtschiff fährt mit konstant {v} km/h auf gerader Route vom Hafen K zum Hafen L. Abfahrts- und Ankunftszeit sind abgebildet. Wie viele Kilometer liegen die Häfen auseinander?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 96);
        const hm = (min) => String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(Math.round(min % 60)).padStart(2, "0");
        const a = v.h0 * 60 + v.m0, b = a + v.t * 60;
        s.add(f.rect(14, 30, 110, 40, "obj", 6), f.text(69, 50, hm(a), { size: 18 }), f.text(69, 16, f.t({ tr: "Kalkış (K)", en: "Departure (K)", de: "Abfahrt (K)" }), { cls: "mut" }));
        s.add(f.rect(206, 30, 110, 40, "obj", 6), f.text(261, 50, hm(b), { size: 18 }), f.text(261, 16, f.t({ tr: "Varış (L)", en: "Arrival (L)", de: "Ankunft (L)" }), { cls: "mut" }));
        s.add(f.arrow(132, 50, 198, 50, "acc"));
        return s;
      },
      steps: {
        tr: ["Yolculuk süresi, varış saatinden kalkış saati çıkarılarak bulunur: t = {t} sa.", "Sabit hızda yol: x = v · t.", "x = {v} · {t} = {=v*t} km."],
        en: ["The travel time is arrival minus departure: t = {t} h.", "At constant speed the distance is x = v · t.", "x = {v} · {t} = {=v*t} km."],
        de: ["Die Fahrzeit ist Ankunft minus Abfahrt: t = {t} h.", "Bei konstanter Geschwindigkeit gilt s = v · t.", "s = {v} · {t} = {=v*t} km."],
      },
    },
    { // 3: yürüyüş, m/s ve dakika → metre
      vars: {
        ad: { type: "name" },
        v: { values: [1.2, 1.5, 1.6, 2] },
        t: { values: [5, 10, 12, 15, 20, 25] },
      },
      unit: "m",
      answer: "v * t * 60",
      text: {
        tr: "{ad}, okul yolunu {v} m/s sabit süratle yürüyerek {t} dakikada tamamlıyor. Okul yolu kaç metredir?",
        en: "{ad} walks the way to school at a constant {v} m/s and needs {t} minutes. How many metres long is the way?",
        de: "{ad} geht den Schulweg mit konstant {v} m/s und braucht {t} Minuten. Wie viele Meter ist der Weg lang?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 98);
        s.add(f.curve([[20, 70], [90, 40], [170, 62], [240, 30], [310, 50]], "dash"));
        s.add(f.rect(10, 62, 22, 16, "obj", 2), f.text(21, 88, f.t({ tr: "ev", en: "home", de: "Haus" }), { cls: "mut", size: 10 }));
        s.add(f.rect(296, 34, 28, 20, "obj", 2), f.line(310, 34, 310, 22), f.poly([[310, 22], [322, 26], [310, 30]], "obj"), f.text(310, 64, f.t({ tr: "okul", en: "school", de: "Schule" }), { cls: "mut", size: 10 }));
        s.add(f.text(165, 20, f.$("t") + " " + f.t({ tr: "dk", en: "min", de: "min" }) + " · " + f.$("v") + " m/s", { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Süreyi saniyeye çevirelim: t = {t} · 60 = {=t*60} s.", "Sabit süratle yol: x = v · t.", "x = {v} · {=t*60} = {=v*t*60} m."],
        en: ["Convert the time to seconds: t = {t} · 60 = {=t*60} s.", "At constant speed: x = v · t.", "x = {v} · {=t*60} = {=v*t*60} m."],
        de: ["Zeit in Sekunden: t = {t} · 60 = {=t*60} s.", "Bei konstanter Geschwindigkeit: s = v · t.", "s = {v} · {=t*60} = {=v*t*60} m."],
      },
    },
    { // 4: hızlı tren, hız göstergesi panosu, süre dakika
      vars: {
        v: { values: [180, 200, 240, 250, 300] },
        t: { values: [12, 15, 18, 24, 30, 36, 45] },
      },
      where: "(v * t) % 60 == 0",
      answer: "v * t / 60",
      text: {
        tr: "Düz bir hatta sabit hızla giden bir hızlı trenin bilgi ekranı şekildeki gibidir. Tren bu hızla {t} dakika gittiğinde kaç km yol alır?",
        en: "The information display of a high-speed train moving at constant speed on a straight line is shown. How many kilometres does the train travel in {t} minutes at this speed?",
        de: "Die Anzeige eines Hochgeschwindigkeitszugs, der mit konstanter Geschwindigkeit auf gerader Strecke fährt, ist abgebildet. Wie viele Kilometer legt der Zug in {t} Minuten mit dieser Geschwindigkeit zurück?",
      },
      figure: (v, f) => {
        const s = f.svg(300, 92);
        s.add(f.rect(40, 10, 220, 70, "obj", 8), f.rect(52, 22, 196, 46, "thead", 4));
        s.add(f.text(150, 40, f.$("v"), { size: 24, cls: "b" }), f.text(150, 60, f.t({ tr: "km/sa", en: "km/h", de: "km/h" }), { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Ekrandaki hız: v = {v} km/sa. Süreyi saate çevirelim: t = {t} / 60 = {=t/60:2} sa.", "Sabit hızda yol: x = v · t.", "x = {v} · {t} / 60 = {=v*t/60} km."],
        en: ["Speed on the display: v = {v} km/h. Time in hours: t = {t} / 60 = {=t/60:2} h.", "At constant speed: x = v · t.", "x = {v} · {t} / 60 = {=v*t/60} km."],
        de: ["Geschwindigkeit auf der Anzeige: v = {v} km/h. Zeit in Stunden: t = {t} / 60 = {=t/60:2} h.", "Bei konstanter Geschwindigkeit: s = v · t.", "s = {v} · {t} / 60 = {=v*t/60} km."],
      },
    },
    { // 5: şimşek ve gök gürültüsü (ses), metre
      vars: {
        v: 340,
        t: { values: [1.5, 2, 2.5, 3, 4, 5, 6, 7.5] },
      },
      unit: "m",
      text: {
        tr: "Fırtınada bir öğrenci şimşeğin ışığını gördükten {t} s sonra gök gürültüsünü duyuyor. Işığın ulaşma süresi önemsiz ve sesin havadaki sürati {v} m/s olduğuna göre şimşek öğrenciden kaç metre uzakta çakmıştır?",
        en: "During a storm a student hears the thunder {t} s after seeing the lightning. The light's travel time is negligible and the speed of sound in air is {v} m/s. How many metres away did the lightning strike?",
        de: "Bei einem Gewitter hört eine Schülerin den Donner {t} s nachdem sie den Blitz gesehen hat. Die Laufzeit des Lichts ist vernachlässigbar, die Schallgeschwindigkeit in Luft beträgt {v} m/s. Wie viele Meter entfernt schlug der Blitz ein?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 124);
        s.add(f.bulut(30, 34), f.polyline([[70, 38], [60, 62], [72, 62], [62, 92]], "acc"));
        s.add(f.ground(10, 320, 96), f.insan(290, 94));
        s.add(f.dimH(62, 290, 112, "?", true), f.text(180, 50, "Δt = " + f.$("t") + " s", { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Işık neredeyse anında ulaşır; aradaki {t} s sesin yolculuk süresidir.", "Sabit süratle yol: x = v · t.", "x = {v} · {t} = {=v*t} m."],
        en: ["Light arrives almost instantly; the {t} s delay is the sound's travel time.", "At constant speed: x = v · t.", "x = {v} · {t} = {=v*t} m."],
        de: ["Das Licht kommt praktisch sofort an; die {t} s sind die Laufzeit des Schalls.", "Bei konstanter Geschwindigkeit: s = v · t.", "s = {v} · {t} = {=v*t} m."],
      },
    },
  ],
});

QB.add({
  id: "fiz-hareket-ortalama-hiz",
  subject: "fizik",
  topic: "hareket",
  grade: 9,
  level: 2,
  vars: {
    x1: { min: 20, max: 120, step: 20 },
    x2: { min: 20, max: 120, step: 20 },
    t1: { min: 1, max: 4 },
    t2: { min: 1, max: 4 },
  },
  where: ["(x1 + x2) % (t1 + t2) == 0", "t1 != t2", "x1 * t2 != x2 * t1", "(x1 + x2) / 2 != (x1 + x2) / (t1 + t2)"],
  answer: "(x1 + x2) / (t1 + t2)",
  decimals: 1,
  unit: { tr: "km/sa", en: "km/h", de: "km/h" },
  distractors: ["(x1 / t1 + x2 / t2) / 2", "x1 + x2", "(x1 + x2) / 2", "x1 / t1"],
  text: {
    tr: "Bir araç önce {x1} km yolu {t1} saatte, ardından {x2} km yolu {t2} saatte alıyor. Aracın tüm yolculuk boyunca ortalama hızı kaç km/sa'tir?",
    en: "A car first covers {x1} km in {t1} h, then {x2} km in {t2} h. What is its average speed for the whole trip in km/h?",
    de: "Ein Auto fährt zuerst {x1} km in {t1} h und danach {x2} km in {t2} h. Wie groß ist seine Durchschnittsgeschwindigkeit für die ganze Fahrt in km/h?",
  },
  // Kurgular: ortalama sürat = toplam yol / toplam süre; mola, gidiş-dönüş, tablo ve grafik.
  scenarios: [
    {}, // 1: iki bölümlü araç yolculuğu (ana şablon)
    { // 2: bisiklet turu, arada mola
      vars: {
        x1: { values: [12, 15, 18, 20, 24, 30] },
        x2: { values: [10, 12, 15, 18, 20] },
        t1: { values: [1, 1.5, 2] },
        tm: { values: [0.5, 1] },
        t2: { values: [1, 1.5, 2] },
      },
      where: ["((x1 + x2) * 2) % ((t1 + tm + t2) * 2) == 0", "round((x1 + x2) / (t1 + t2), 1) != round((x1 + x2) / (t1 + tm + t2), 1)", "round(x1 / t1, 1) != round((x1 + x2) / (t1 + tm + t2), 1)", "round(x2 / t2, 1) != round((x1 + x2) / (t1 + tm + t2), 1)"],
      answer: "(x1 + x2) / (t1 + tm + t2)",
      distractors: ["(x1 + x2) / (t1 + t2)", "(x1 / t1 + x2 / t2) / 2", "(x1 + x2) / 2", "x1 / t1", "x2 / t2", "x1 / (t1 + tm)", "(x1 + x2) / (t1 + 2 * tm + t2)"],
      decimals: 1,
      text: {
        tr: "Bir bisiklet turunda A'dan B'ye {x1} km yol {t1} saatte alınıyor. B'de {tm} saat mola verildikten sonra B'den C'ye {x2} km yol {t2} saatte alınıyor. Mola dâhil tüm tur boyunca ortalama sürat kaç km/sa'tir?",
        en: "On a cycling tour the {x1} km from A to B take {t1} h. After a {tm} h break at B, the {x2} km from B to C take {t2} h. What is the average speed over the whole tour, including the break, in km/h?",
        de: "Bei einer Radtour werden die {x1} km von A nach B in {t1} h gefahren. Nach {tm} h Pause in B werden die {x2} km von B nach C in {t2} h gefahren. Wie groß ist die Durchschnittsgeschwindigkeit der ganzen Tour einschließlich Pause in km/h?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 96);
        const h = f.t({ tr: "sa", en: "h", de: "h" });
        s.add(f.line(30, 60, 310, 60), f.dot(30, 60, 4), f.dot(170, 60, 4), f.dot(310, 60, 4));
        s.add(f.text(30, 78, "A"), f.text(170, 78, "B"), f.text(310, 78, "C"));
        s.add(f.text(100, 44, f.$("x1") + " km · " + f.$("t1") + " " + h, { cls: "mut" }), f.text(240, 44, f.$("x2") + " km · " + f.$("t2") + " " + h, { cls: "mut" }));
        s.add(f.text(170, 16, f.t({ tr: "mola", en: "break", de: "Pause" }) + " " + f.$("tm") + " " + h, { cls: "b" }), f.line(170, 24, 170, 54, "dash"));
        return s;
      },
      steps: {
        tr: ["Toplam yol: {x1} + {x2} = {=x1+x2} km.", "Toplam süre molayı da içerir: {t1} + {tm} + {t2} = {=t1+tm+t2} sa.", "Ortalama sürat = {=x1+x2} / {=t1+tm+t2} = {=(x1+x2)/(t1+tm+t2):1} km/sa.", "Molayı saymamak ({=(x1+x2)/(t1+t2):1} km/sa) yalnız hareket sırasındaki ortalamayı verir."],
        en: ["Total distance: {x1} + {x2} = {=x1+x2} km.", "Total time includes the break: {t1} + {tm} + {t2} = {=t1+tm+t2} h.", "Average speed = {=x1+x2} / {=t1+tm+t2} = {=(x1+x2)/(t1+tm+t2):1} km/h.", "Leaving out the break ({=(x1+x2)/(t1+t2):1} km/h) gives only the average while moving."],
        de: ["Gesamtstrecke: {x1} + {x2} = {=x1+x2} km.", "Die Gesamtzeit enthält die Pause: {t1} + {tm} + {t2} = {=t1+tm+t2} h.", "Durchschnittsgeschwindigkeit = {=x1+x2} / {=t1+tm+t2} = {=(x1+x2)/(t1+tm+t2):1} km/h.", "Ohne Pause ({=(x1+x2)/(t1+t2):1} km/h) erhält man nur den Mittelwert während der Fahrt."],
      },
    },
    { // 3: gidiş-dönüş, farklı süratler (harmonik ortalama)
      vars: {
        v1: { values: [30, 40, 60, 80, 90] },
        v2: { values: [20, 40, 60, 120] },
        x: { values: [60, 120, 180, 240] },
      },
      where: ["v1 != v2", "(x / v1) * 60 == round((x / v1) * 60)", "(x / v2) * 60 == round((x / v2) * 60)", "(2 * v1 * v2) % (v1 + v2) == 0"],
      answer: "2 * x / (x / v1 + x / v2)",
      distractors: ["(v1 + v2) / 2", "x / (x / v1 + x / v2)", "abs(v1 - v2)", "max(v1, v2)", "2 * x / (x / v1)"],
      text: {
        tr: "Bir minibüs K kentinden {x} km uzaktaki L kentine {v1} km/sa sabit süratle gidiyor ve aynı yoldan {v2} km/sa sabit süratle K'ye geri dönüyor. Minibüsün gidiş-dönüş boyunca ortalama sürati kaç km/sa'tir?",
        en: "A minibus drives from town K to town L, {x} km away, at a constant {v1} km/h and returns along the same road at a constant {v2} km/h. What is its average speed for the round trip in km/h?",
        de: "Ein Kleinbus fährt von Stadt K in die {x} km entfernte Stadt L mit konstant {v1} km/h und auf derselben Straße mit konstant {v2} km/h zurück. Wie groß ist seine Durchschnittsgeschwindigkeit (Bahngeschwindigkeit) für Hin- und Rückfahrt in km/h?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 100);
        const u = " " + f.t({ tr: "km/sa", en: "km/h", de: "km/h" });
        s.add(f.dot(40, 50, 5), f.dot(290, 50, 5), f.text(40, 72, "K"), f.text(290, 72, "L"), f.line(40, 50, 290, 50, "thin"));
        s.add(f.arrow(60, 30, 270, 30, "acc"), f.text(165, 16, f.$("v1") + u, { cls: "mut" }));
        s.add(f.arrow(270, 70, 60, 70, "acc"), f.text(165, 86, f.$("v2") + u, { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Gidiş süresi: {x} / {v1} = {=x/v1:2} sa; dönüş süresi: {x} / {v2} = {=x/v2:2} sa.", "Toplam yol 2 · {x} = {=2*x} km, toplam süre {=x/v1+x/v2:2} sa.", "Ortalama sürat = {=2*x} / {=x/v1+x/v2:2} = {=2*x/(x/v1+x/v2)} km/sa.", "Dikkat: Süratlerin aritmetik ortalaması ({=(v1+v2)/2} km/sa) yanlıştır; yavaş giden bölümde daha uzun süre geçer."],
        en: ["Time there: {x} / {v1} = {=x/v1:2} h; time back: {x} / {v2} = {=x/v2:2} h.", "Total distance 2 · {x} = {=2*x} km, total time {=x/v1+x/v2:2} h.", "Average speed = {=2*x} / {=x/v1+x/v2:2} = {=2*x/(x/v1+x/v2)} km/h.", "Careful: the arithmetic mean of the speeds ({=(v1+v2)/2} km/h) is wrong; more time is spent on the slower leg."],
        de: ["Hinfahrt: {x} / {v1} = {=x/v1:2} h; Rückfahrt: {x} / {v2} = {=x/v2:2} h.", "Gesamtweg 2 · {x} = {=2*x} km, Gesamtzeit {=x/v1+x/v2:2} h.", "Durchschnittsgeschwindigkeit = {=2*x} / {=x/v1+x/v2:2} = {=2*x/(x/v1+x/v2)} km/h.", "Achtung: Das arithmetische Mittel ({=(v1+v2)/2} km/h) ist falsch; auf der langsameren Strecke vergeht mehr Zeit."],
      },
    },
    { // 4: taksi yolculuk kaydı tablosu, üç bölüm, dakika
      vars: {
        x1: { values: [2, 3, 4, 5, 6] },
        x2: { values: [3, 4, 6, 8, 9] },
        x3: { values: [1, 2, 3, 4] },
        t1: { values: [4, 5, 6, 8] },
        t2: { values: [6, 8, 9, 10, 12] },
        t3: { values: [2, 3, 4, 6] },
      },
      where: ["((x1 + x2 + x3) * 60) % (t1 + t2 + t3) == 0", "round((x1 / t1 + x2 / t2 + x3 / t3) / 3 * 60, 1) != (x1 + x2 + x3) * 60 / (t1 + t2 + t3)", "x2 * 60 / t2 != (x1 + x2 + x3) * 60 / (t1 + t2 + t3)"],
      answer: "(x1 + x2 + x3) * 60 / (t1 + t2 + t3)",
      distractors: ["(x1 / t1 + x2 / t2 + x3 / t3) / 3 * 60", "(x1 + x2 + x3) / (t1 + t2 + t3)", "(x1 + x2 + x3) * 60 / (t1 + t2)", "x2 * 60 / t2", "(x1 + x2 + x3) * 60 / (t1 + t2 + t3) / 2"],
      decimals: 1,
      text: {
        tr: "Bir taksinin şehir içi yolculuğunun üç bölümü için alınan yol ve geçen süre tabloda verilmiştir. Taksinin tüm yolculuk boyunca ortalama sürati kaç km/sa'tir?",
        en: "The table gives the distance and time for the three parts of a taxi ride in a city. What is the taxi's average speed for the whole ride in km/h?",
        de: "Die Tabelle gibt Strecke und Zeit für die drei Abschnitte einer Taxifahrt in der Stadt an. Wie groß ist die Durchschnittsgeschwindigkeit des Taxis für die ganze Fahrt in km/h?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 112);
        s.add(f.table(10, 8, [120, 60, 60, 60], 32, [
          [f.t({ tr: "Bölüm", en: "Part", de: "Abschnitt" }), "1", "2", "3"],
          [f.t({ tr: "Yol (km)", en: "Distance (km)", de: "Strecke (km)" }), f.n(v.x1), f.n(v.x2), f.n(v.x3)],
          [f.t({ tr: "Süre (dk)", en: "Time (min)", de: "Zeit (min)" }), f.n(v.t1), f.n(v.t2), f.n(v.t3)],
        ]));
        return s;
      },
      steps: {
        tr: ["Toplam yol: {x1} + {x2} + {x3} = {=x1+x2+x3} km.", "Toplam süre: {t1} + {t2} + {t3} = {=t1+t2+t3} dk = {=(t1+t2+t3)/60:3} sa.", "Ortalama sürat = {=x1+x2+x3} · 60 / {=t1+t2+t3} = {=(x1+x2+x3)*60/(t1+t2+t3):1} km/sa.", "Bölüm süratlerinin ortalamasını almak yanlıştır; bölümlerin süreleri farklıdır."],
        en: ["Total distance: {x1} + {x2} + {x3} = {=x1+x2+x3} km.", "Total time: {t1} + {t2} + {t3} = {=t1+t2+t3} min = {=(t1+t2+t3)/60:3} h.", "Average speed = {=x1+x2+x3} · 60 / {=t1+t2+t3} = {=(x1+x2+x3)*60/(t1+t2+t3):1} km/h.", "Averaging the three part speeds is wrong; the parts take different times."],
        de: ["Gesamtstrecke: {x1} + {x2} + {x3} = {=x1+x2+x3} km.", "Gesamtzeit: {t1} + {t2} + {t3} = {=t1+t2+t3} min = {=(t1+t2+t3)/60:3} h.", "Durchschnittsgeschwindigkeit = {=x1+x2+x3} · 60 / {=t1+t2+t3} = {=(x1+x2+x3)*60/(t1+t2+t3):1} km/h.", "Den Mittelwert der drei Abschnittsgeschwindigkeiten zu bilden ist falsch; die Abschnitte dauern verschieden lang."],
      },
    },
    { // 5: konum–zaman grafiği (iki eğim), m/s
      vars: {
        x1: { values: [20, 30, 40, 60] },
        x2: { values: [20, 30, 40, 60, 80] },
        t1: { values: [2, 4, 5, 10] },
        t2: { values: [2, 4, 5, 6, 10] },
      },
      where: ["((x1 + x2) * 10) % (t1 + t2) == 0", "round((x1 / t1 + x2 / t2) / 2, 1) != round((x1 + x2) / (t1 + t2), 1)", "x1 / t1 != x2 / t2"],
      unit: "m/s",
      decimals: 1,
      text: {
        tr: "Doğrusal bir yolda tek yönde hareket eden bir oyuncak arabanın konum–zaman grafiği şekildeki gibidir. Arabanın 0–{=t1+t2} s aralığındaki ortalama sürati kaç m/s'dir?",
        en: "The position–time graph of a toy car moving in one direction along a straight track is shown. What is its average speed between 0 and {=t1+t2} s in m/s?",
        de: "Das Ort-Zeit-Diagramm eines Spielzeugautos, das sich in einer Richtung auf gerader Bahn bewegt, ist abgebildet. Wie groß ist seine Durchschnittsgeschwindigkeit zwischen 0 und {=t1+t2} s in m/s?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 210);
        s.add(f.graph({
          x: 50, y: 30, w: 220, h: 140, xmax: (v.t1 + v.t2) * 1.15, ymax: (v.x1 + v.x2) * 1.15,
          xticks: [v.t1, v.t1 + v.t2], yticks: [v.x1, v.x1 + v.x2], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: "t (s)", yLabel: f.t({ tr: "Konum (m)", en: "Position (m)", de: "Ort (m)" }), pts: [[0, 0], [v.t1, v.x1], [v.t1 + v.t2, v.x1 + v.x2]],
        }));
        return s;
      },
      steps: {
        tr: ["Grafikten: 0–{t1} s'de {x1} m, {t1}–{=t1+t2} s'de {=x1+x2} − {x1} = {x2} m yol alınır.", "Toplam yol {=x1+x2} m, toplam süre {=t1+t2} s.", "Ortalama sürat = {=x1+x2} / {=t1+t2} = {=(x1+x2)/(t1+t2):1} m/s.", "İki eğimin ortalaması ({=(x1/t1+x2/t2)/2:1} m/s) yanlıştır; süreler eşit değildir."],
        en: ["From the graph: {x1} m in 0–{t1} s and {=x1+x2} − {x1} = {x2} m in {t1}–{=t1+t2} s.", "Total distance {=x1+x2} m, total time {=t1+t2} s.", "Average speed = {=x1+x2} / {=t1+t2} = {=(x1+x2)/(t1+t2):1} m/s.", "The mean of the two slopes ({=(x1/t1+x2/t2)/2:1} m/s) is wrong; the times are not equal."],
        de: ["Aus dem Diagramm: {x1} m in 0–{t1} s und {=x1+x2} − {x1} = {x2} m in {t1}–{=t1+t2} s.", "Gesamtweg {=x1+x2} m, Gesamtzeit {=t1+t2} s.", "Durchschnittsgeschwindigkeit = {=x1+x2} / {=t1+t2} = {=(x1+x2)/(t1+t2):1} m/s.", "Der Mittelwert der beiden Steigungen ({=(x1/t1+x2/t2)/2:1} m/s) ist falsch; die Zeiten sind verschieden."],
      },
    },
  ],

});

QB.add({
  id: "fiz-hareket-ivme",
  subject: "fizik",
  topic: "hareket",
  grade: 10,
  level: 1,
  vars: {
    a: { min: 2, max: 5 },
    t: { min: 3, max: 10 },
  },
  answer: "a * t",
  unit: "m/s",
  distractors: ["a * t * t / 2", "a + t", "a * t * t", "t / a"],
  text: {
    tr: "Durgun hâlden harekete geçen bir araç {a} m/s² sabit ivmeyle hızlanıyor. {t} saniye sonra aracın hızı kaç m/s olur?",
    en: "A car starts from rest and accelerates uniformly at {a} m/s². What is its speed after {t} seconds?",
    de: "Ein Auto fährt aus dem Stand los und beschleunigt gleichmäßig mit {a} m/s². Wie groß ist seine Geschwindigkeit nach {t} Sekunden?",
  },
  // Kurgular: düzgün değişen hızda v = v0 ± a·t; bilinmeyen, yön ve veri biçimi değişir.
  scenarios: [
    {}, // 1: durgun hâlden hızlanan araç (ana şablon)
    { // 2: uçak pistte, kalkış süratine ulaşma süresi
      vars: {
        a: { values: [2, 2.5, 3, 4, 5] },
        v: { values: [60, 70, 75, 80, 90] },
      },
      where: "(v / a) == round(v / a)",
      answer: "v / a",
      unit: "s",
      distractors: ["v * a", "v / (2 * a)", "2 * v / a", "v - a", "v / a / 2 + v / a"],
      text: {
        tr: "Bir yolcu uçağı pist başında durgun hâlden {a} m/s² sabit ivmeyle hızlanıyor. Uçağın havalanması için {v} m/s sürate ulaşması gerekiyor. Uçak kaç saniyede bu sürate ulaşır?",
        en: "A passenger plane accelerates from rest at the start of the runway at a constant {a} m/s². It needs a speed of {v} m/s to take off. After how many seconds does it reach this speed?",
        de: "Ein Passagierflugzeug beschleunigt am Anfang der Startbahn aus der Ruhe mit konstant {a} m/s². Zum Abheben braucht es {v} m/s. Nach wie vielen Sekunden erreicht es diese Geschwindigkeit?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 90);
        s.add(f.rect(10, 62, 320, 16, "thin"), f.dashed(20, 70, 320, 70));
        s.add(f.path("M 30 56 l 60 0 q 10 0 14 -6 l -10 -2 l -50 0 l -10 -12 l -6 0 z", "obj"), f.line(56, 50, 76, 40), f.line(56, 50, 76, 56));
        s.add(f.arrow(112, 50, 170, 50, "acc"), f.text(140, 36, "a = " + f.$("a") + " m/s²", { cls: "mut" }));
        s.add(f.text(285, 40, f.t({ tr: "kalkış: ", en: "take-off: ", de: "Abheben: " }) + f.$("v") + " m/s", { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Durgun hâlden başlayan düzgün hızlanmada v = a · t.", "t = v / a = {v} / {a} = {=v/a} s."],
        en: ["Starting from rest with uniform acceleration: v = a · t.", "t = v / a = {v} / {a} = {=v/a} s."],
        de: ["Aus der Ruhe bei gleichmäßiger Beschleunigung: v = a · t.", "t = v / a = {v} / {a} = {=v/a} s."],
      },
    },
    { // 3: yokuş aşağı bisiklet, ilk hızlı
      vars: {
        ad: { type: "name" },
        v0: { values: [2, 3, 4, 5] },
        a: { values: [0.5, 1, 1.5, 2] },
        t: { values: [3, 4, 5, 6, 8] },
      },
      where: "v0 * a * t != v0 + a * t", answer: "v0 + a * t",
      decimals: 1,
      distractors: ["a * t", "v0 * t + a * t", "v0 + a * t * t / 2", "v0 + a", "v0 * a * t"],
      text: {
        tr: "{ad}, yokuş başında {v0} m/s süratle giderken pedal çevirmeden yokuş aşağı inmeye başlıyor ve bisiklet {a} m/s² sabit ivmeyle hızlanıyor. {t} s sonra bisikletin sürati kaç m/s olur?",
        en: "{ad} is riding at {v0} m/s at the top of a slope and starts rolling down without pedalling; the bicycle speeds up at a constant {a} m/s². What is its speed after {t} s in m/s?",
        de: "{ad} fährt oben am Hang mit {v0} m/s und rollt ohne zu treten bergab; das Fahrrad beschleunigt mit konstant {a} m/s². Wie groß ist seine Geschwindigkeit nach {t} s in m/s?",
      },
      figure: (v, f) => {
        const s = f.svg(320, 130);
        s.add(f.poly([[20, 30], [300, 110], [20, 110]], "thin"), f.circle(70, 34, 7), f.circle(96, 42, 7), f.line(70, 34, 84, 28), f.line(84, 28, 96, 42));
        s.add(f.arrow(110, 40, 160, 54, "acc"), f.text(190, 40, "v₀ = " + f.$("v0") + " m/s", { cls: "mut" }), f.text(200, 60, "a = " + f.$("a") + " m/s²", { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["İlk hızı olan düzgün hızlanmada v = v₀ + a · t.", "Hız artışı: a · t = {a} · {t} = {=a*t} m/s.", "v = {v0} + {=a*t} = {=v0+a*t} m/s."],
        en: ["With an initial speed and uniform acceleration: v = v₀ + a · t.", "Increase in speed: a · t = {a} · {t} = {=a*t} m/s.", "v = {v0} + {=a*t} = {=v0+a*t} m/s."],
        de: ["Mit Anfangsgeschwindigkeit und gleichmäßiger Beschleunigung: v = v₀ + a · t.", "Zunahme: a · t = {a} · {t} = {=a*t} m/s.", "v = {v0} + {=a*t} = {=v0+a*t} m/s."],
      },
    },
    { // 4: fren yapan araç, yavaşlama; iki gösterge
      vars: {
        v0: { values: [20, 24, 25, 30] },
        a: { values: [2, 3, 4, 5] },
        t: { values: [2, 3, 4] },
      },
      where: ["v0 - a * t > 0", "v0 / t != v0 - a * t", "v0 != 2 * a * t"],
      answer: "v0 - a * t",
      distractors: ["v0 + a * t", "a * t", "v0 - a", "v0 - a * t / 2", "v0 / t"],
      text: {
        tr: "Düz bir yolda giden bir otomobilin sürücüsü frene basıyor ve otomobil {a} m/s² büyüklüğünde sabit ivmeyle yavaşlıyor. Frene basıldığı andaki ve {t} s sonraki hız göstergesi şekilde verilmiştir. Soru işaretli değer kaç m/s'dir?",
        en: "The driver of a car on a straight road brakes and the car slows down with a constant deceleration of {a} m/s². The speed display at the moment of braking and {t} s later is shown. What is the missing value in m/s?",
        de: "Die Fahrerin eines Autos auf gerader Straße bremst; das Auto wird mit konstant {a} m/s² langsamer. Die Geschwindigkeitsanzeige beim Bremsbeginn und {t} s später ist abgebildet. Welcher Wert fehlt (in m/s)?",
      },
      figure: (v, f) => {
        const s = f.svg(320, 96);
        s.add(f.ekran(20, 20, 110, 56, f.$("v0"), "m/s"), f.text(75, 10, "t = 0", { cls: "mut" }));
        s.add(f.ekran(190, 20, 110, 56, "?", "m/s"), f.text(245, 10, "t = " + f.$("t") + " s", { cls: "mut" }));
        s.add(f.arrow(138, 48, 182, 48, "acc"), f.text(160, 88, f.t({ tr: "fren", en: "braking", de: "Bremsen" }), { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Yavaşlamada ivme hıza zıt yöndedir: v = v₀ − a · t.", "Hız kaybı: {a} · {t} = {=a*t} m/s.", "v = {v0} − {=a*t} = {=v0-a*t} m/s."],
        en: ["When slowing down the acceleration opposes the velocity: v = v₀ − a · t.", "Loss of speed: {a} · {t} = {=a*t} m/s.", "v = {v0} − {=a*t} = {=v0-a*t} m/s."],
        de: ["Beim Bremsen ist die Beschleunigung der Geschwindigkeit entgegengesetzt: v = v₀ − a · t.", "Geschwindigkeitsabnahme: {a} · {t} = {=a*t} m/s.", "v = {v0} − {=a*t} = {=v0-a*t} m/s."],
      },
    },
    { // 5: oyuncak roket, ilk saniyelerin ölçüm tablosundan
      vars: {
        a: { values: [3, 4, 6, 8, 12] },
        t: { values: [5, 6, 7, 8, 10] },
      },
      text: {
        tr: "Düşey doğrultuda fırlatılan bir model roketin motoru çalışırken hızı düzgün artıyor. İlk saniyelerde ölçülen hız değerleri tabloda verilmiştir. Motor çalışmaya devam ettiğine göre roketin t = {t} s anındaki hızı kaç m/s olur?",
        en: "While its motor is running, the speed of a model rocket launched vertically increases uniformly. The speeds measured in the first seconds are given in the table. If the motor keeps running, what is the rocket's speed at t = {t} s in m/s?",
        de: "Solange der Motor läuft, nimmt die Geschwindigkeit einer senkrecht gestarteten Modellrakete gleichmäßig zu. Die in den ersten Sekunden gemessenen Werte stehen in der Tabelle. Wie groß ist die Geschwindigkeit bei t = {t} s in m/s, wenn der Motor weiterläuft?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 82);
        s.add(f.table(10, 8, [120, 60, 60, 60], 32, [
          [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", "1", "2"],
          [f.t({ tr: "Hız (m/s)", en: "Speed (m/s)", de: "Geschw. (m/s)" }), "0", f.n(v.a), f.n(2 * v.a)],
        ]));
        return s;
      },
      steps: {
        tr: ["Tablodan hız her saniye {a} m/s artıyor: a = {a} m/s².", "Durgun hâlden düzgün hızlanma: v = a · t.", "v = {a} · {t} = {=a*t} m/s."],
        en: ["From the table the speed grows by {a} m/s every second: a = {a} m/s².", "Uniform acceleration from rest: v = a · t.", "v = {a} · {t} = {=a*t} m/s."],
        de: ["Laut Tabelle nimmt die Geschwindigkeit pro Sekunde um {a} m/s zu: a = {a} m/s².", "Gleichmäßige Beschleunigung aus der Ruhe: v = a · t.", "v = {a} · {t} = {=a*t} m/s."],
      },
    },
  ],

});

QB.add({
  id: "fiz-hareket-ivmeli-yol",
  subject: "fizik",
  topic: "hareket",
  grade: 10,
  level: 2,
  vars: {
    a: { values: [2, 4, 6, 8] },
    t: { min: 3, max: 8 },
  },
  answer: "a * t^2 / 2",
  unit: "m",
  distractors: ["a * t^2", "a * t", "a * t / 2", "a * t^2 / 4", "a * t * (t - 1) / 2"],
  text: {
    tr: "Durgun hâlden harekete geçen bir cisim {a} m/s² sabit ivmeyle {t} saniye hareket ediyor. Cisim bu sürede kaç metre yol alır?",
    en: "An object starts from rest and moves with a constant acceleration of {a} m/s² for {t} seconds. How far does it travel in metres?",
    de: "Ein Körper startet aus der Ruhe und bewegt sich {t} Sekunden lang mit der konstanten Beschleunigung {a} m/s². Welche Strecke legt er in Metern zurück?",
  },
  // Kurgular: düzgün hızlanan/yavaşlayan harekette yol; bilinmeyen ve gösterim değişir.
  scenarios: [
    {}, // 1: durgun hâlden hızlanan cisim (ana şablon)
    { // 2: kayakçı, ölçülen yol ve süreden ivme
      vars: {
        ad: { type: "name" },
        a: { values: [1, 1.5, 2, 2.5, 3, 4] },
        t: { values: [5, 6, 8, 10] },
        x: "a * t * t / 2",
      },
      where: "x == round(x)",
      answer: "2 * x / (t * t)",
      unit: "m/s²",
      decimals: 1,
      distractors: ["x / (t * t)", "x / t", "2 * x / t", "x / (2 * t)", "4 * x / (t * t)"],
      text: {
        tr: "{ad}, eğimli bir kayak pistinde durgun hâlden kaymaya başlıyor ve düzgün hızlanarak ilk {t} s içinde {x} m yol alıyor. {ad} adlı kayakçının ivmesi kaç m/s²'dir?",
        en: "{ad} starts from rest on a sloping ski run, speeds up uniformly and covers {x} m in the first {t} s. What is the skier's acceleration in m/s²?",
        de: "{ad} startet auf einer geneigten Skipiste aus der Ruhe, wird gleichmäßig schneller und legt in den ersten {t} s {x} m zurück. Wie groß ist die Beschleunigung in m/s²?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 140);
        s.add(f.line(20, 60, 310, 128), f.line(20, 128, 310, 128, "thin"));
        s.add(f.insan(46, 64, ""), f.line(30, 62, 64, 70, "ln thick"));
        s.add(f.dot(250, 114, 3), f.text(190, 86, f.$("x") + " m · " + f.$("t") + " s", { cls: "mut" }));
        s.add(f.text(100, 52, "v₀ = 0", { cls: "mut", size: 11 }));
        return s;
      },
      steps: {
        tr: ["Durgun hâlden düzgün hızlanmada x = ½ · a · t².", "a = 2x / t² = 2 · {x} / {t}² = {=2*x} / {=t*t}.", "a = {=2*x/(t*t):1} m/s²."],
        en: ["Uniform acceleration from rest: x = ½ · a · t².", "a = 2x / t² = 2 · {x} / {t}² = {=2*x} / {=t*t}.", "a = {=2*x/(t*t):1} m/s²."],
        de: ["Gleichmäßige Beschleunigung aus der Ruhe: s = ½ · a · t².", "a = 2s / t² = 2 · {x} / {t}² = {=2*x} / {=t*t}.", "a = {=2*x/(t*t):1} m/s²."],
      },
    },
    { // 3: fren izi uzunluğu (durana kadar)
      vars: {
        v0: { values: [10, 12, 15, 16, 20, 24] },
        a: { values: [4, 5, 6, 8] },
      },
      where: ["(v0 * v0) % (2 * a) == 0", "a * a != v0"],
      answer: "v0 * v0 / (2 * a)",
      distractors: ["v0 * v0 / a", "v0 / a", "v0 * v0 / (4 * a)", "v0 * a / 2", "v0 * v0 / (2 * a) + v0"],
      text: {
        tr: "Düz bir yolda {v0} m/s hızla giden bir otomobilin sürücüsü frene basıyor; otomobil {a} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak duruyor. Frene basıldığı andan durana kadar otomobil kaç metre yol alır (fren izi uzunluğu)?",
        en: "A car moving at {v0} m/s on a straight road brakes and stops with a constant deceleration of {a} m/s². How many metres does it travel from the moment of braking until it stops (length of the skid mark)?",
        de: "Ein Auto fährt mit {v0} m/s auf gerader Straße, bremst und kommt mit konstant {a} m/s² Verzögerung zum Stehen. Wie viele Meter legt es vom Bremsbeginn bis zum Stillstand zurück (Länge der Bremsspur)?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 110);
        s.add(f.line(10, 80, 330, 80));
        s.add(f.car(30, 78, 46, ""), f.arrow(84, 50, 124, 50, "acc"), f.text(104, 36, f.$("v0") + " m/s", { cls: "mut" }));
        s.add(f.line(60, 74, 280, 74, "ln thick"), f.car(260, 78, 46, ""), f.text(283, 38, "v = 0", { cls: "mut" }));
        s.add(f.dimH(53, 283, 96, "?", true));
        return s;
      },
      steps: {
        tr: ["Durma süresi: t = v₀ / a = {v0} / {a} = {=v0/a:2} s.", "Hız düzgün azaldığı için ortalama hız (v₀ + 0) / 2 = {=v0/2} m/s.", "Yol: x = ortalama hız · t = {=v0/2} · {=v0/a:2} = {=v0*v0/(2*a)} m (ya da x = v₀² / 2a)."],
        en: ["Stopping time: t = v₀ / a = {v0} / {a} = {=v0/a:2} s.", "The speed decreases uniformly, so the mean speed is (v₀ + 0) / 2 = {=v0/2} m/s.", "Distance: x = mean speed · t = {=v0/2} · {=v0/a:2} = {=v0*v0/(2*a)} m (or x = v₀² / 2a)."],
        de: ["Bremszeit: t = v₀ / a = {v0} / {a} = {=v0/a:2} s.", "Die Geschwindigkeit nimmt gleichmäßig ab, die mittlere Geschwindigkeit ist (v₀ + 0) / 2 = {=v0/2} m/s.", "Weg: s = mittlere Geschwindigkeit · t = {=v0/2} · {=v0/a:2} = {=v0*v0/(2*a)} m (oder s = v₀² / 2a)."],
      },
    },
    { // 4: eğik rayda bilye, eşit aralıklı fotoğraf (1:3:5 oranı)
      vars: {
        d1: { values: [2, 3, 4, 5, 6] },
        n: { values: [3, 4, 5] },
      },
      answer: "d1 * n * n",
      unit: "cm",
      distractors: ["d1 * n", "d1 * (2 * n - 1)", "d1 * n * (n + 1) / 2", "d1 * n * n / 2", "2 * d1 * n"],
      text: {
        tr: "Durgun hâlden bırakılan bir bilye, eğik bir rayda düzgün hızlanıyor. Bilyenin eşit zaman aralıklarıyla çekilen fotoğrafları şekilde gösterilmiştir; ilk aralıkta {d1} cm yol alıyor. Bilye bırakıldıktan sonraki ilk {n} aralıkta toplam kaç cm yol alır?",
        en: "A marble released from rest speeds up uniformly on an inclined rail. Photos taken at equal time intervals are shown; in the first interval it travels {d1} cm. How many centimetres does it travel in the first {n} intervals after release?",
        de: "Eine aus der Ruhe losgelassene Murmel wird auf einer schiefen Schiene gleichmäßig schneller. Die Abbildung zeigt Aufnahmen in gleichen Zeitabständen; im ersten Intervall legt sie {d1} cm zurück. Wie viele Zentimeter legt sie in den ersten {n} Intervallen zurück?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 110);
        const X = (k) => 30 + 290 * (k * k) / 16;
        s.add(f.line(20, 84, 330, 84), f.line(20, 90, 330, 90, "thin"));
        for (let k = 0; k <= 4; k++) s.add(f.circle(X(k), 78, 5, k ? "ghost" : "obj"));
        s.add(f.text(X(0), 102, f.t({ tr: "bırakma", en: "release", de: "Start" }), { cls: "mut", size: 10 }));
        s.add(f.dimH(X(0), X(1), 54, f.$("d1") + " cm", false));
        return s;
      },
      steps: {
        tr: ["Durgun hâlden düzgün hızlanmada yol, zamanın karesiyle artar: x ∝ t².", "Eşit aralıklarda alınan yollar 1 : 3 : 5 : … oranındadır; ilk n aralığın toplamı n² birimdir.", "x = {d1} · {n}² = {=d1*n*n} cm."],
        en: ["With uniform acceleration from rest the distance grows with the square of time: x ∝ t².", "Distances in equal intervals are in the ratio 1 : 3 : 5 : …; the first n intervals add up to n² units.", "x = {d1} · {n}² = {=d1*n*n} cm."],
        de: ["Bei gleichmäßiger Beschleunigung aus der Ruhe wächst der Weg mit dem Quadrat der Zeit: s ∝ t².", "In gleichen Intervallen verhalten sich die Wege wie 1 : 3 : 5 : …; die ersten n Intervalle ergeben n² Einheiten.", "s = {d1} · {n}² = {=d1*n*n} cm."],
      },
    },
    { // 5: n. saniyede alınan yol (kızak)
      vars: {
        a: { values: [2, 4, 6, 8] },
        n: { values: [3, 4, 5, 6] },
      },
      answer: "a * (2 * n - 1) / 2",
      distractors: ["a * n * n / 2", "a * n", "a * (n - 1) * (n - 1) / 2", "a * (2 * n + 1) / 2", "a * n * n"],
      text: {
        tr: "Buz üzerinde durgun hâlden çekilmeye başlanan bir kızak {a} m/s² sabit ivmeyle hızlanıyor. Kızak, hareketinin {n}. saniyesinde (t = {=n-1} s ile t = {n} s arasında) kaç metre yol alır?",
        en: "A sledge pulled from rest on ice speeds up at a constant {a} m/s². How many metres does it travel during second number {n} of its motion (between t = {=n-1} s and t = {n} s)?",
        de: "Ein Schlitten wird auf Eis aus der Ruhe gezogen und mit konstant {a} m/s² beschleunigt. Wie viele Meter legt er in der {n}. Sekunde (zwischen t = {=n-1} s und t = {n} s) zurück?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 80);
        s.add(f.arrow(20, 50, 326, 50));
        for (let k = 0; k <= 7; k++) s.add(f.line(30 + k * 40, 45, 30 + k * 40, 55), f.text(30 + k * 40, 68, f.n(k), { cls: "mut", size: 10 }));
        s.add(f.rect(30 + (v.n - 1) * 40, 40, 40, 20, "liq"), f.text(50 + (v.n - 1) * 40, 26, "?", { cls: "b" }), f.text(330, 68, "t (s)", { cls: "mut", size: 10, a: "end" }));
        return s;
      },
      steps: {
        tr: ["t anına kadar alınan yol: x(t) = ½ · a · t².", "x({n}) = ½ · {a} · {n}² = {=a*n*n/2} m; x({=n-1}) = ½ · {a} · {=n-1}² = {=a*(n-1)*(n-1)/2} m.", "{n}. saniyedeki yol: {=a*n*n/2} − {=a*(n-1)*(n-1)/2} = {=a*(2*n-1)/2} m."],
        en: ["Distance up to time t: x(t) = ½ · a · t².", "x({n}) = ½ · {a} · {n}² = {=a*n*n/2} m; x({=n-1}) = ½ · {a} · {=n-1}² = {=a*(n-1)*(n-1)/2} m.", "Distance in second {n}: {=a*n*n/2} − {=a*(n-1)*(n-1)/2} = {=a*(2*n-1)/2} m."],
        de: ["Weg bis zur Zeit t: s(t) = ½ · a · t².", "s({n}) = ½ · {a} · {n}² = {=a*n*n/2} m; s({=n-1}) = ½ · {a} · {=n-1}² = {=a*(n-1)*(n-1)/2} m.", "Weg in der {n}. Sekunde: {=a*n*n/2} − {=a*(n-1)*(n-1)/2} = {=a*(2*n-1)/2} m."],
      },
    },
  ],

});

// --- Kuvvet ve Newton yasaları -----------------------------------------------

QB.add({
  id: "fiz-kuvvet-agirlik",
  subject: "fizik",
  topic: "kuvvet",
  grade: 9,
  level: 1,
  vars: {
    m: { min: 10, max: 100, step: 10 },
  },
  answer: "m * 10",
  unit: "N",
  distractors: ["m", "m / 10", "m + 10", "m * 100"],
  text: {
    tr: "Kütlesi {m} kg olan bir cismin Dünya üzerindeki ağırlığı kaç N'dir? (g = 10 m/s²)",
    en: "What is the weight on Earth of an object with a mass of {m} kg? (g = 10 m/s²)",
    de: "Wie groß ist die Gewichtskraft eines Körpers mit der Masse {m} kg auf der Erde? (g = 10 m/s²)",
  },
  // Kurgular: ağırlık G = m·g; Ay'daki modül, dinamometreden kütle, sabit hızla çekilen yükte halat, masadaki tepki kuvveti.
  scenarios: [
    {}, // 1: Dünya'da ağırlık (ana şablon)
    { // 2: Ay yüzeyindeki keşif modülü
      vars: { m: { min: 100, max: 900, step: 50 } },
      answer: "m * 1.6", distractors: ["m * 10", "m", "m / 1.6", "m * 10 / 1.6"],
      text: {
        tr: "Kütlesi {m} kg olan bir keşif modülü Ay yüzeyine iniyor. Modülün Ay yüzeyindeki ağırlığı kaç N'dir? (g<sub>Ay</sub> = 1,6 m/s²)",
        en: "An exploration module with a mass of {m} kg lands on the Moon. What is its weight on the Moon's surface, in N? (g<sub>Moon</sub> = 1.6 m/s²)",
        de: "Ein Erkundungsmodul mit der Masse {m} kg landet auf dem Mond. Wie groß ist seine Gewichtskraft auf der Mondoberfläche in N? (g<sub>Mond</sub> = 1,6 m/s²)",
      },
      steps: {
        tr: ["Kütle her yerde aynıdır: {m} kg. Ağırlık, bulunulan yerdeki çekim ivmesine bağlıdır: G = m · g<sub>Ay</sub>.", "G = {m} · 1,6 = {=m*1.6} N.", "Aynı modülün Dünya'daki ağırlığı {=m*10} N olurdu; Ay'da yaklaşık 6 kat küçüktür."],
        en: ["Mass is the same everywhere: {m} kg. Weight depends on the local gravitational acceleration: W = m · g<sub>Moon</sub>.", "W = {m} · 1.6 = {=m*1.6} N.", "On Earth the same module would weigh {=m*10} N; on the Moon it is about 6 times less."],
        de: ["Die Masse ist überall gleich: {m} kg. Die Gewichtskraft hängt von der örtlichen Fallbeschleunigung ab: F<sub>G</sub> = m · g<sub>Mond</sub>.", "F<sub>G</sub> = {m} · 1,6 = {=m*1.6} N.", "Auf der Erde wären es {=m*10} N; auf dem Mond etwa 6-mal weniger."],
      },
    },
    { // 3: dinamometreye asılan file; kütle
      vars: { W: { min: 20, max: 150, step: 5 } },
      answer: "W / 10", unit: "kg", decimals: 1, distractors: ["W", "W * 10", "W / 100", "W / 10 + 1"],
      text: {
        tr: "Bir pazarda, düşey tutulan bir dinamometreye asılan bir file meyve durgun hâldeyken dinamometre {W} N gösteriyor. Filedeki meyvelerin kütlesi kaç kg'dır? (Filenin kütlesi önemsiz; g = 10 m/s²)",
        en: "At a market a net bag of fruit hangs at rest from a vertically held spring balance, which reads {W} N. What is the mass of the fruit, in kg? (Ignore the mass of the bag; g = 10 m/s²)",
        de: "Auf einem Markt hängt ein Netz mit Obst ruhig an einem senkrecht gehaltenen Kraftmesser, der {W} N anzeigt. Welche Masse hat das Obst in kg? (Masse des Netzes vernachlässigbar; g = 10 m/s²)",
      },
      steps: {
        tr: ["File durgun olduğundan dinamometrenin kuvveti ağırlığa eşittir: G = {W} N.", "G = m · g → m = G / g.", "m = {W} / 10 = {=W/10:1} kg."],
        en: ["The bag is at rest, so the balance's force equals the weight: W = {W} N.", "W = m · g → m = W / g.", "m = {W} / 10 = {=W/10:1} kg."],
        de: ["Das Netz ruht, also ist die Kraft des Kraftmessers gleich der Gewichtskraft: F<sub>G</sub> = {W} N.", "F<sub>G</sub> = m · g → m = F<sub>G</sub> / g.", "m = {W} / 10 = {=W/10:1} kg."],
      },
    },
    { // 4: sabit hızla yukarı çekilen yük; halat gerilmesi
      distractors: ["m", "m * 10 + m", "m * 10 / 2", "m * 100"],
      text: {
        tr: "Bir inşaatta küçük bir vinç, kütlesi {m} kg olan bir kova harcı sabit hızla düşey olarak yukarı çekiyor. Vinç halatının kovaya uyguladığı kuvvet kaç N'dir? (Hava direnci önemsiz; g = 10 m/s²)",
        en: "On a building site a small hoist lifts a bucket of mortar with a mass of {m} kg vertically at constant velocity. What force does the rope exert on the bucket, in N? (Ignore air resistance; g = 10 m/s²)",
        de: "Auf einer Baustelle zieht ein kleiner Kran einen Eimer Mörtel mit der Masse {m} kg mit konstanter Geschwindigkeit senkrecht nach oben. Welche Kraft übt das Seil auf den Eimer aus, in N? (Luftwiderstand vernachlässigbar; g = 10 m/s²)",
      },
      steps: {
        tr: ["Hız sabit olduğundan ivme sıfırdır; net kuvvet de sıfır olmalıdır (Newton'un 1. yasası).", "Halat kuvveti yukarı, ağırlık aşağı: T − m · g = 0.", "T = {m} · 10 = {=m*10} N (yukarı doğru hareket etse de fazladan kuvvet gerekmez)."],
        en: ["The velocity is constant, so the acceleration and the net force are zero (Newton's first law).", "Rope force up, weight down: T − m · g = 0.", "T = {m} · 10 = {=m*10} N (moving upwards needs no extra force at constant velocity)."],
        de: ["Die Geschwindigkeit ist konstant, also sind Beschleunigung und resultierende Kraft null (erstes newtonsches Gesetz).", "Seilkraft nach oben, Gewichtskraft nach unten: F<sub>S</sub> − m · g = 0.", "F<sub>S</sub> = {m} · 10 = {=m*10} N (bei konstanter Geschwindigkeit nach oben ist keine zusätzliche Kraft nötig)."],
      },
    },
    { // 5: yatay masadaki kitap yığını; tepki kuvveti
      vars: { m: { min: 2, max: 30 } },
      distractors: ["m", "m * 10 / 2", "m * 10 + 10", "m * 100"],
      text: {
        tr: "Yatay bir masanın üzerinde toplam kütlesi {m} kg olan bir kitap yığını duruyor. Masanın kitap yığınına uyguladığı tepki kuvvetinin büyüklüğü kaç N'dir? (g = 10 m/s²)",
        en: "A pile of books with a total mass of {m} kg rests on a horizontal table. What is the magnitude of the normal force exerted by the table on the pile, in N? (g = 10 m/s²)",
        de: "Auf einem waagerechten Tisch liegt ein Bücherstapel mit der Gesamtmasse {m} kg. Wie groß ist die Normalkraft des Tisches auf den Stapel in N? (g = 10 m/s²)",
      },
      steps: {
        tr: ["Yığın durgundur: düşeydeki kuvvetlerin toplamı sıfırdır.", "Tepki kuvveti yukarı, ağırlık aşağı: N = m · g.", "N = {m} · 10 = {=m*10} N."],
        en: ["The pile is at rest: the vertical forces add up to zero.", "Normal force up, weight down: N = m · g.", "N = {m} · 10 = {=m*10} N."],
        de: ["Der Stapel ruht: Die senkrechten Kräfte ergeben zusammen null.", "Normalkraft nach oben, Gewichtskraft nach unten: F<sub>N</sub> = m · g.", "F<sub>N</sub> = {m} · 10 = {=m*10} N."],
      },
    },
  ],
});

QB.add({
  id: "fiz-kuvvet-newton2",
  subject: "fizik",
  topic: "kuvvet",
  grade: 9,
  level: 1,
  vars: {
    m: { min: 2, max: 10 },
    a: { min: 1, max: 8 },
    F: "m * a",
  },
  answer: "a",
  unit: "m/s²",
  distractors: ["F * m", "F - m", "2 * a", "a + 1"],
  text: {
    tr: "Sürtünmesiz yatay bir düzlemde duran {m} kg kütleli bir cisme {F} N'luk yatay bir kuvvet uygulanıyor. Cismin ivmesi kaç m/s²'dir?",
    en: "A horizontal force of {F} N acts on a {m} kg object resting on a frictionless horizontal surface. What is the object's acceleration in m/s²?",
    de: "Auf einen Körper mit der Masse {m} kg, der auf einer reibungsfreien waagerechten Fläche liegt, wirkt eine waagerechte Kraft von {F} N. Wie groß ist seine Beschleunigung in m/s²?",
  },
  // Kurgular: F = m·a; market arabası (kuvvet), ray kızağı (kütle), hız kazanımı (a·t), uzay istasyonunda alet kutusu.
  scenarios: [
    {}, // 1: sürtünmesiz düzlemde ivme (ana şablon)
    { // 2: market arabası; gereken net kuvvet
      vars: { m: { min: 12, max: 40, step: 2 }, a: { values: [0.5, 1, 1.5, 2] }, F: "m * a" },
      answer: "F", unit: "N", distractors: ["m / a", "m + a", "m * 10", "2 * F"],
      text: {
        tr: "Bir müşteri, toplam kütlesi {m} kg olan dolu market arabasını yatay zeminde {a} m/s² ivmeyle hızlandırmak istiyor. Arabaya etki etmesi gereken net kuvvet kaç N'dir?",
        en: "A shopper wants to speed up a loaded shopping trolley with a total mass of {m} kg on level ground at {a} m/s². What net force must act on the trolley, in N?",
        de: "Eine Kundin möchte einen beladenen Einkaufswagen mit der Gesamtmasse {m} kg auf ebenem Boden mit {a} m/s² beschleunigen. Welche resultierende Kraft muss auf den Wagen wirken, in N?",
      },
      steps: {
        tr: ["Newton'un 2. yasası: F<sub>net</sub> = m · a.", "F<sub>net</sub> = {m} · {a}.", "F<sub>net</sub> = {F} N."],
        en: ["Newton's second law: F<sub>net</sub> = m · a.", "F<sub>net</sub> = {m} · {a}.", "F<sub>net</sub> = {F} N."],
        de: ["Zweites newtonsches Gesetz: F<sub>res</sub> = m · a.", "F<sub>res</sub> = {m} · {a}.", "F<sub>res</sub> = {F} N."],
      },
    },
    { // 3: sürtünmesiz rayda deney kızağı; kütle
      vars: { m: { min: 2, max: 10 }, a: { min: 2, max: 8 }, F: "m * a" },
      answer: "m", unit: "kg", distractors: ["F * a", "F - a", "a", "F / 2"],
      text: {
        tr: "Bir laboratuvarda sürtünmesiz bir ray üzerindeki deney kızağına yatay {F} N'luk net kuvvet uygulandığında kızağın ivmesi {a} m/s² ölçülüyor. Kızağın kütlesi kaç kg'dır?",
        en: "In a laboratory a horizontal net force of {F} N acts on a test sled on a frictionless track, and its acceleration is measured as {a} m/s². What is the mass of the sled, in kg?",
        de: "In einem Labor wirkt auf einen Versuchsschlitten auf einer reibungsfreien Schiene eine waagerechte resultierende Kraft von {F} N; seine Beschleunigung wird zu {a} m/s² gemessen. Welche Masse hat der Schlitten in kg?",
      },
      steps: {
        tr: ["F<sub>net</sub> = m · a → m = F<sub>net</sub> / a.", "m = {F} / {a}.", "m = {m} kg."],
        en: ["F<sub>net</sub> = m · a → m = F<sub>net</sub> / a.", "m = {F} / {a}.", "m = {m} kg."],
        de: ["F<sub>res</sub> = m · a → m = F<sub>res</sub> / a.", "m = {F} / {a}.", "m = {m} kg."],
      },
    },
    { // 4: durgun buz kızağının belli süre sonraki hızı
      vars: { m: { min: 2, max: 10 }, a: { min: 1, max: 4 }, F: "m * a", t: { values: [2, 3, 4, 5] } },
      answer: "a * t", unit: "m/s", distractors: ["F * t", "a", "a * t / 2", "F / t"],
      text: {
        tr: "Sürtünmesi önemsiz buz üzerinde durmakta olan {m} kg kütleli bir kızak, {F} N'luk sabit yatay bir kuvvetle {t} s boyunca çekiliyor. Bu sürenin sonunda kızağın hızı kaç m/s olur?",
        en: "A sledge of mass {m} kg at rest on ice with negligible friction is pulled by a constant horizontal force of {F} N for {t} s. What is its speed at the end of this time, in m/s?",
        de: "Ein Schlitten mit der Masse {m} kg ruht auf Eis mit vernachlässigbarer Reibung und wird {t} s lang mit einer konstanten waagerechten Kraft von {F} N gezogen. Wie schnell ist er am Ende dieser Zeit in m/s?",
      },
      steps: {
        tr: ["İvme: a = F / m = {F} / {m} = {a} m/s².", "Durgun başladığı için υ = a · t.", "υ = {a} · {t} = {=a*t} m/s."],
        en: ["Acceleration: a = F / m = {F} / {m} = {a} m/s².", "It starts from rest, so υ = a · t.", "υ = {a} · {t} = {=a*t} m/s."],
        de: ["Beschleunigung: a = F / m = {F} / {m} = {a} m/s².", "Er startet aus der Ruhe, also υ = a · t.", "υ = {a} · {t} = {=a*t} m/s."],
      },
    },
    { // 5: uzay istasyonunda itilen alet kutusu
      text: {
        tr: "Uzay istasyonunda ağırlıksız ortamda süzülen {m} kg kütleli bir alet kutusuna bir astronot {F} N'luk kuvvet uyguluyor. Kutunun ivmesi kaç m/s²'dir?",
        en: "In a space station an astronaut pushes a floating tool box of mass {m} kg, which appears weightless, with a force of {F} N. What is the acceleration of the box, in m/s²?",
        de: "In einer Raumstation schwebt ein Werkzeugkasten mit der Masse {m} kg scheinbar schwerelos; eine Astronautin schiebt ihn mit {F} N. Wie groß ist seine Beschleunigung in m/s²?",
      },
      steps: {
        tr: ["Ağırlıksız ortamda da kütle değişmez; cisim ivmelenmeye karşı yine {m} kg'lık eylemsizlik gösterir.", "Kutuya etki eden net kuvvet astronotun kuvvetidir: a = F / m.", "a = {F} / {m} = {a} m/s²."],
        en: ["Mass does not change in weightlessness; the box still resists acceleration with its {m} kg of inertia.", "The net force on the box is the astronaut's push: a = F / m.", "a = {F} / {m} = {a} m/s²."],
        de: ["Auch in Schwerelosigkeit bleibt die Masse gleich; der Kasten setzt der Beschleunigung weiterhin seine Trägheit von {m} kg entgegen.", "Die resultierende Kraft ist der Schub der Astronautin: a = F / m.", "a = {F} / {m} = {a} m/s²."],
      },
    },
  ],
});

QB.add({
  id: "fiz-kuvvet-net",
  subject: "fizik",
  topic: "kuvvet",
  grade: 9,
  level: 1,
  vars: {
    F1: { min: 10, max: 60, step: 5 },
    F2: { min: 5, max: 40, step: 5 },
  },
  where: "F1 > F2",
  answer: "F1 - F2",
  unit: "N",
  distractors: ["F1 + F2", "F1", "F2", "(F1 + F2) / 2"],
  text: {
    tr: "Bir kutu sağa doğru {F1} N, sola doğru {F2} N'luk iki kuvvetle çekiliyor. Kutuya etki eden net kuvvetin büyüklüğü kaç N'dir?",
    en: "A box is pulled to the right with a force of {F1} N and to the left with a force of {F2} N. What is the magnitude of the net force on the box?",
    de: "Eine Kiste wird mit {F1} N nach rechts und mit {F2} N nach links gezogen. Wie groß ist der Betrag der resultierenden Kraft auf die Kiste?",
  },
  // Kurgular: aynı doğrultudaki kuvvetlerin bileşkesi; halat çekme, aynı yönde çeken iki at, dengeleyici kuvvet, paraşütçü (düşey).
  scenarios: [
    {}, // 1: zıt yönde çekilen kutu (ana şablon)
    { // 2: halat çekme
      vars: { F1: { min: 300, max: 900, step: 50 }, F2: { min: 200, max: 800, step: 50 } },
      text: {
        tr: "Bir halat çekme yarışında sağdaki takım halatı {F1} N, soldaki takım {F2} N kuvvetle çekiyor. Halatın ortasındaki işarete etki eden net kuvvetin büyüklüğü kaç N'dir? (Halatın kütlesi önemsiz)",
        en: "In a tug of war the team on the right pulls the rope with {F1} N and the team on the left with {F2} N. What is the magnitude of the net force on the marker in the middle of the rope, in N? (Ignore the rope's mass)",
        de: "Beim Tauziehen zieht die rechte Mannschaft mit {F1} N und die linke mit {F2} N am Seil. Wie groß ist die resultierende Kraft auf die Markierung in der Seilmitte in N? (Masse des Seils vernachlässigbar)",
      },
      figure: (v, f) => {
        const s = f.svg(300, 90);
        s.add(f.ground(10, 290, 76), f.line(40, 50, 260, 50, "ln thick"), f.rect(146, 44, 8, 12, "obj"), f.insan(40, 76, ""), f.insan(260, 76, ""), f.arrow(262, 30, 296, 30, "acc"), f.arrow(38, 30, 4, 30, "acc"),
          f.text(240, 22, f.$("F1") + " N", { cls: "mut", size: 10, a: "start" }), f.text(60, 22, f.$("F2") + " N", { cls: "mut", size: 10, a: "end" }));
        return s;
      },
      steps: {
        tr: ["Kuvvetler aynı doğrultuda ve zıt yönlüdür.", "F<sub>net</sub> = {F1} − {F2} = {=F1-F2} N.", "Net kuvvet sağdaki takım yönündedir; halat o yöne ivmelenir."],
        en: ["The forces act along the same line in opposite directions.", "F<sub>net</sub> = {F1} − {F2} = {=F1-F2} N.", "The net force points towards the team on the right; the rope accelerates that way."],
        de: ["Die Kräfte wirken auf derselben Linie in Gegenrichtung.", "F<sub>res</sub> = {F1} − {F2} = {=F1-F2} N.", "Die resultierende Kraft zeigt zur rechten Mannschaft; das Seil wird dorthin beschleunigt."],
      },
    },
    { // 3: aynı yönde çeken iki at
      vars: { F1: { min: 200, max: 600, step: 50 }, F2: { min: 150, max: 500, step: 50 } },
      answer: "F1 + F2", distractors: ["F1 - F2", "F1", "F2", "(F1 + F2) / 2"],
      text: {
        tr: "İki at, bir yük arabasını aynı yöne doğru ve aynı doğrultudaki iki halatla çekiyor. Atlardan biri {F1} N, diğeri {F2} N'luk kuvvet uyguluyor. Atların arabaya uyguladığı bileşke kuvvetin büyüklüğü kaç N'dir?",
        en: "Two horses pull a cart in the same direction with two ropes along the same line. One horse pulls with {F1} N, the other with {F2} N. What is the magnitude of the resultant force of the horses on the cart, in N?",
        de: "Zwei Pferde ziehen einen Wagen mit zwei Seilen auf derselben Linie in dieselbe Richtung. Ein Pferd zieht mit {F1} N, das andere mit {F2} N. Wie groß ist die resultierende Kraft der Pferde auf den Wagen in N?",
      },
      steps: {
        tr: ["Kuvvetler aynı doğrultuda ve aynı yönlüdür.", "Bileşke: F<sub>R</sub> = {F1} + {F2}.", "F<sub>R</sub> = {=F1+F2} N (yönü atların çektiği yön)."],
        en: ["The forces act along the same line in the same direction.", "Resultant: F<sub>R</sub> = {F1} + {F2}.", "F<sub>R</sub> = {=F1+F2} N (in the direction the horses pull)."],
        de: ["Die Kräfte wirken auf derselben Linie in dieselbe Richtung.", "Resultierende: F<sub>R</sub> = {F1} + {F2}.", "F<sub>R</sub> = {=F1+F2} N (in Zugrichtung der Pferde)."],
      },
    },
    { // 4: iki kuvvetle çekilen dolabı dengede tutacak üçüncü kuvvet
      text: {
        tr: "Yatay zeminde duran bir dolaba, sağa doğru {F1} N ve sola doğru {F2} N'luk iki yatay kuvvet uygulanıyor. Zemin sürtünmesiz kabul edildiğine göre dolabın durgun kalması için dolaba uygulanması gereken üçüncü yatay kuvvetin büyüklüğü kaç N'dir?",
        en: "Two horizontal forces act on a cupboard standing on level ground: {F1} N to the right and {F2} N to the left. Treating the floor as frictionless, what is the magnitude of the third horizontal force needed to keep the cupboard at rest, in N?",
        de: "Auf einen Schrank auf ebenem Boden wirken zwei waagerechte Kräfte: {F1} N nach rechts und {F2} N nach links. Der Boden gilt als reibungsfrei. Wie groß muss eine dritte waagerechte Kraft sein, damit der Schrank in Ruhe bleibt, in N?",
      },
      steps: {
        tr: ["İlk iki kuvvetin bileşkesi: {F1} − {F2} = {=F1-F2} N (sağa).", "Dolabın durgun kalması için net kuvvet sıfır olmalıdır.", "Üçüncü kuvvet {=F1-F2} N büyüklüğünde ve sola doğru olmalıdır."],
        en: ["Resultant of the first two forces: {F1} − {F2} = {=F1-F2} N (to the right).", "For the cupboard to stay at rest the net force must be zero.", "The third force must be {=F1-F2} N, to the left."],
        de: ["Resultierende der ersten beiden Kräfte: {F1} − {F2} = {=F1-F2} N (nach rechts).", "Damit der Schrank ruht, muss die resultierende Kraft null sein.", "Die dritte Kraft muss {=F1-F2} N betragen, nach links."],
      },
    },
    { // 5: paraşütçüye etki eden ağırlık ve hava direnci (düşey)
      vars: { F1: { min: 600, max: 1000, step: 50 }, F2: { min: 200, max: 900, step: 50 } },
      text: {
        tr: "Paraşütü açılmış bir paraşütçüye ve donanımına aşağı doğru {F1} N'luk ağırlık, yukarı doğru {F2} N'luk hava direnci kuvveti etki ediyor. Paraşütçüye etki eden net kuvvetin büyüklüğü kaç N'dir?",
        en: "A skydiver with an open parachute and equipment experiences a downward weight of {F1} N and an upward air-resistance force of {F2} N. What is the magnitude of the net force on the skydiver, in N?",
        de: "Auf eine Fallschirmspringerin mit geöffnetem Schirm und Ausrüstung wirken nach unten die Gewichtskraft {F1} N und nach oben die Luftwiderstandskraft {F2} N. Wie groß ist die resultierende Kraft in N?",
      },
      steps: {
        tr: ["Ağırlık ve hava direnci aynı (düşey) doğrultuda, zıt yönlüdür.", "F<sub>net</sub> = {F1} − {F2} = {=F1-F2} N.", "Net kuvvet aşağı doğrudur; paraşütçü hızlanır (hava direnci ağırlığa eşit olunca sabit hızla iner)."],
        en: ["Weight and air resistance act along the same (vertical) line in opposite directions.", "F<sub>net</sub> = {F1} − {F2} = {=F1-F2} N.", "The net force points down, so the skydiver speeds up (once air resistance equals the weight, the speed becomes constant)."],
        de: ["Gewichtskraft und Luftwiderstand wirken auf derselben (senkrechten) Linie in Gegenrichtung.", "F<sub>res</sub> = {F1} − {F2} = {=F1-F2} N.", "Die resultierende Kraft zeigt nach unten; die Springerin wird schneller (sind beide gleich groß, sinkt sie mit konstanter Geschwindigkeit)."],
      },
    },
  ],
});

// --- İş ve enerji --------------------------------------------------------------

QB.add({
  id: "fiz-enerji-kinetik",
  subject: "fizik",
  topic: "enerji",
  grade: 9,
  level: 1,
  vars: {
    m: { min: 1, max: 10 },
    v: { min: 2, max: 10, step: 2 },
  },
  answer: "m * v^2 / 2",
  unit: "J",
  distractors: ["m * v", "m * v^2", "m * v / 2", "m * v^2 / 4"],
  text: {
    tr: "Kütlesi {m} kg olan bir cisim {v} m/s hızla hareket ediyor. Cismin kinetik enerjisi kaç J'dür?",
    en: "An object with a mass of {m} kg moves at {v} m/s. What is its kinetic energy in joules?",
    de: "Ein Körper mit der Masse {m} kg bewegt sich mit {v} m/s. Wie groß ist seine kinetische Energie in Joule?",
  },
  // Kurgular: aynı model (E_k = ½mv²); farklı nesneler.
  scenarios: [
    {}, // 1: ana şablon
    { // 2: otomobil
      text: { tr: "Kütlesi {m} kg olan bir araba {v} m/s hızla ilerliyor. Arabanın kinetik enerjisi kaç J'dür?", en: "A car of mass {m} kg moves at {v} m/s. What is its kinetic energy in J?", de: "Ein Auto der Masse {m} kg fährt mit {v} m/s. Wie groß ist seine kinetische Energie in J?" },
    },
    { // 3: top
      text: { tr: "Kütlesi {m} kg olan bir futbol topu {v} m/s hızla hareket ediyor. Topun kinetik enerjisi kaç J'dür?", en: "A football of mass {m} kg moves at {v} m/s. What is its kinetic energy in J?", de: "Ein Fußball der Masse {m} kg bewegt sich mit {v} m/s. Wie groß ist seine kinetische Energie in J?" },
    },
    { // 4: koşucu
      text: { tr: "Kütlesi {m} kg olan bir sporcu {v} m/s hızla koşuyor. Sporcunun kinetik enerjisi kaç J'dür?", en: "An athlete of mass {m} kg runs at {v} m/s. What is the athlete's kinetic energy in J?", de: "Ein Sportler der Masse {m} kg läuft mit {v} m/s. Wie groß ist seine kinetische Energie in J?" },
    },
    { // 5: tren
      text: { tr: "Kütlesi {m} kg olan bir oyuncak tren {v} m/s hızla ilerliyor. Trenin kinetik enerjisi kaç J'dür?", en: "A toy train of mass {m} kg moves at {v} m/s. What is its kinetic energy in J?", de: "Eine Spielzeugeisenbahn der Masse {m} kg fährt mit {v} m/s. Wie groß ist ihre kinetische Energie in J?" },
    },
  ],
});

QB.add({
  id: "fiz-enerji-potansiyel",
  subject: "fizik",
  topic: "enerji",
  grade: 9,
  level: 1,
  type: "open",
  vars: {
    m: { min: 1, max: 20 },
    h: { min: 2, max: 30 },
  },
  answer: "m * 10 * h",
  unit: "J",
  text: {
    tr: "Kütlesi {m} kg olan bir cisim yerden {h} m yüksekliğe çıkarılıyor. Cismin yere göre çekim potansiyel enerjisi kaç J olur? (g = 10 m/s²)",
    en: "An object with a mass of {m} kg is lifted {h} m above the ground. What is its gravitational potential energy relative to the ground in joules? (g = 10 m/s²)",
    de: "Ein Körper mit der Masse {m} kg wird {h} m über den Boden gehoben. Wie groß ist seine Lageenergie bezogen auf den Boden in Joule? (g = 10 m/s²)",
  },
  // Kurgular: aynı model (E_p = m·g·h); farklı nesneler.
  scenarios: [
    {}, // 1: ana şablon
    { // 2: kitap rafı
      text: { tr: "Kütlesi {m} kg olan bir kitap yığını yerden {h} m yüksekteki bir rafa çıkarılıyor. Yığının yere göre çekim potansiyel enerjisi kaç J olur? (g = 10 m/s²)", en: "A pile of books of mass {m} kg is lifted onto a shelf {h} m above the floor. What is its gravitational potential energy relative to the floor, in J? (g = 10 m/s²)", de: "Ein Bücherstapel der Masse {m} kg wird auf ein Regal {h} m über dem Boden gehoben. Wie groß ist seine Gravitationsenergie bezogen auf den Boden in J? (g = 10 m/s²)" },
    },
    { // 3: baraj
      text: { tr: "Kütlesi {m} kg olan bir miktar su, bir barajın yerden {h} m yüksekteki seviyesinde duruyor. Suyun yere göre çekim potansiyel enerjisi kaç J olur? (g = 10 m/s²)", en: "{m} kg of water sits at a level {h} m above the ground in a dam. What is the water's gravitational potential energy relative to the ground, in J? (g = 10 m/s²)", de: "{m} kg Wasser befinden sich in einem Stausee auf einem Niveau {h} m über dem Boden. Wie groß ist die Gravitationsenergie des Wassers bezogen auf den Boden in J? (g = 10 m/s²)" },
    },
    { // 4: alpinist
      text: { tr: "Kütlesi {m} kg olan bir dağcı (ekipmanıyla birlikte) başlangıç noktasından {h} m yüksekliğe tırmanıyor. Dağcının başlangıç noktasına göre çekim potansiyel enerjisi kaç J olur? (g = 10 m/s²)", en: "A climber (with equipment) of mass {m} kg climbs {h} m above the starting point. What is the climber's gravitational potential energy relative to the starting point, in J? (g = 10 m/s²)", de: "Ein Bergsteiger (samt Ausrüstung) der Masse {m} kg steigt {h} m über den Startpunkt. Wie groß ist seine Gravitationsenergie bezogen auf den Startpunkt in J? (g = 10 m/s²)" },
    },
    { // 5: balon/uçurtma
      text: { tr: "Kütlesi {m} kg olan bir meteoroloji balonu yerden {h} m yüksekliğe çıkarılıyor. Balonun yere göre çekim potansiyel enerjisi kaç J olur? (g = 10 m/s²)", en: "A weather balloon of mass {m} kg is raised to {h} m above the ground. What is its gravitational potential energy relative to the ground, in J? (g = 10 m/s²)", de: "Ein Wetterballon der Masse {m} kg wird auf {h} m über dem Boden gebracht. Wie groß ist seine Gravitationsenergie bezogen auf den Boden in J? (g = 10 m/s²)" },
    },
  ],
});

QB.add({
  id: "fiz-enerji-is",
  subject: "fizik",
  topic: "enerji",
  grade: 9,
  level: 1,
  vars: {
    F: { min: 10, max: 100, step: 10 },
    x: { min: 2, max: 15 },
  },
  answer: "F * x",
  unit: "J",
  distractors: ["F + x", "F / x", "F * x / 2", "F * x * 10"],
  text: {
    tr: "Bir kutu, hareket yönünde uygulanan {F} N'luk sabit bir kuvvetle {x} m çekiliyor. Kuvvetin yaptığı iş kaç J'dür?",
    en: "A box is pulled {x} m by a constant force of {F} N acting in the direction of motion. How much work does the force do in joules?",
    de: "Eine Kiste wird mit einer konstanten Kraft von {F} N in Bewegungsrichtung {x} m weit gezogen. Wie viel Arbeit verrichtet die Kraft in Joule?",
  },
  // Kurgular: aynı model (W = F·x); farklı iş.
  scenarios: [
    {}, // 1: ana şablon
    { // 2: yük sürükleme
      text: { tr: "Bir işçi, yatay zeminde bir sandığı hareket yönünde uyguladığı {F} N'luk sabit bir kuvvetle {x} m sürüklüyor. Kuvvetin yaptığı iş kaç J'dür?", en: "A worker drags a crate {x} m along a horizontal floor with a constant force of {F} N in the direction of motion. How much work does the force do, in J?", de: "Ein Arbeiter zieht eine Kiste mit einer konstanten Kraft von {F} N in Bewegungsrichtung {x} m über einen waagerechten Boden. Wie viel Arbeit verrichtet die Kraft in J?" },
    },
    { // 3: alışveriş arabası
      text: { tr: "Bir müşteri, bir alışveriş arabasını hareket yönünde uyguladığı {F} N'luk sabit bir kuvvetle {x} m itiyor. Kuvvetin yaptığı iş kaç J'dür?", en: "A shopper pushes a trolley {x} m with a constant force of {F} N in the direction of motion. How much work does the force do, in J?", de: "Eine Kundin schiebt einen Einkaufswagen mit einer konstanten Kraft von {F} N in Bewegungsrichtung {x} m weit. Wie viel Arbeit verrichtet die Kraft in J?" },
    },
    { // 4: çekme halatı
      text: { tr: "Bir traktör, halatla bağlı bir römorku hareket yönünde uyguladığı {F} N'luk sabit bir kuvvetle {x} m çekiyor. Kuvvetin yaptığı iş kaç J'dür?", en: "A tractor pulls a trailer by a rope {x} m with a constant force of {F} N in the direction of motion. How much work does the force do, in J?", de: "Ein Traktor zieht einen Anhänger mit einem Seil und einer konstanten Kraft von {F} N in Bewegungsrichtung {x} m weit. Wie viel Arbeit verrichtet die Kraft in J?" },
    },
    { // 5: araba itme
      text: { tr: "Arızalanan bir otomobili iki kişi, hareket yönünde uyguladıkları toplam {F} N'luk sabit bir kuvvetle {x} m itiyor. Kuvvetin yaptığı iş kaç J'dür?", en: "Two people push a broken-down car {x} m with a total constant force of {F} N in the direction of motion. How much work does the force do, in J?", de: "Zwei Personen schieben ein liegengebliebenes Auto mit einer konstanten Gesamtkraft von {F} N in Bewegungsrichtung {x} m weit. Wie viel Arbeit verrichtet die Kraft in J?" },
    },
  ],
});

// --- Basınç ----------------------------------------------------------------------

QB.add({
  id: "fiz-basinc-kati",
  subject: "fizik",
  topic: "basinc",
  grade: 10,
  level: 1,
  vars: {
    A: { values: [0.5, 1, 2, 4] },
    P: { min: 100, max: 2000, step: 100 },
    F: "P * A",
  },
  answer: "P",
  unit: "Pa",
  distractors: ["F * A", "2 * P", "P / 2", "P + 100"],
  text: {
    tr: "Ağırlığı {F} N olan bir kutu, yere {A} m²'lik yüzeyiyle oturuyor. Kutunun yere uyguladığı basınç kaç Pa'dır?",
    en: "A box weighing {F} N rests on the floor on a face with an area of {A} m². What pressure does it exert on the floor in pascals?",
    de: "Eine Kiste mit der Gewichtskraft {F} N steht mit einer Fläche von {A} m² auf dem Boden. Welchen Druck übt sie in Pascal auf den Boden aus?",
  },
  scenarios: [
    {}, // 1: kutu
    { // 2: heykel kaidesi
      text: { tr: "Ağırlığı {F} N olan bir heykel, müzede {A} m²'lik taban yüzeyiyle sergi kaidesine oturuyor. Heykelin kaideye uyguladığı basınç kaç Pa'dır?", en: "A statue weighing {F} N stands in a museum on a pedestal with a base area of {A} m². What pressure does it exert on the pedestal in pascals?", de: "Eine Statue mit der Gewichtskraft {F} N steht in einem Museum mit einer Grundfläche von {A} m² auf einem Sockel. Welchen Druck übt sie in Pascal auf den Sockel aus?" },
    },
    { // 3: buzdolabı
      text: { tr: "Ağırlığı {F} N olan bir buzdolabı, mutfak zeminine toplam {A} m²'lik tabanıyla oturuyor. Buzdolabının zemine uyguladığı basınç kaç Pa'dır?", en: "A fridge weighing {F} N rests on the kitchen floor with a total base area of {A} m². What pressure does it exert on the floor in pascals?", de: "Ein Kühlschrank mit der Gewichtskraft {F} N steht mit einer gesamten Standfläche von {A} m² auf dem Küchenboden. Welchen Druck übt er in Pascal auf den Boden aus?" },
    },
    { // 4: beton blok
      text: { tr: "Ağırlığı {F} N olan bir beton blok, inşaat sahasında toprağa {A} m²'lik yüzeyi üzerinde bırakılıyor. Bloğun toprağa uyguladığı basınç kaç Pa'dır?", en: "A concrete block weighing {F} N is placed on the soil at a building site on a face with an area of {A} m². What pressure does it exert on the soil in pascals?", de: "Ein Betonblock mit der Gewichtskraft {F} N wird auf einer Baustelle mit einer Fläche von {A} m² auf den Boden gelegt. Welchen Druck übt er in Pascal auf den Boden aus?" },
    },
    { // 5: sandık / palet
      text: { tr: "Ağırlığı {F} N olan bir yük paleti, depo zeminine {A} m²'lik alt yüzeyiyle oturuyor. Paletin zemine uyguladığı basınç kaç Pa'dır?", en: "A cargo pallet weighing {F} N rests on a warehouse floor on a bottom area of {A} m². What pressure does it exert on the floor in pascals?", de: "Eine Frachtpalette mit der Gewichtskraft {F} N steht mit einer Bodenfläche von {A} m² auf dem Hallenboden. Welchen Druck übt sie in Pascal auf den Boden aus?" },
    },
  ],
});

QB.add({
  id: "fiz-basinc-sivi",
  subject: "fizik",
  topic: "basinc",
  grade: 10,
  level: 1,
  vars: {
    h: { min: 1, max: 20 },
  },
  answer: "h * 10",
  unit: "kPa",
  distractors: ["h", "h * 100", "h * 5", "h * 20"],
  text: {
    tr: "Bir havuzda su yüzeyinden {h} m derinlikteki noktada suyun oluşturduğu basınç kaç kPa'dır? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
    en: "What pressure in kPa does the water exert at a depth of {h} m below the surface of a pool? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
    de: "Welchen Druck in kPa erzeugt das Wasser in einem Becken in {h} m Tiefe unter der Oberfläche? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
  },
  scenarios: [
    {}, // 1: havuz
    { // 2: dalgıç
      text: { tr: "Bir dalgıç, bir gölde su yüzeyinden {h} m derinliğe iniyor. Bu derinlikte suyun oluşturduğu basınç kaç kPa'dır? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)", en: "A diver descends to a depth of {h} m below the surface of a lake. What pressure in kPa does the water exert at this depth? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)", de: "Ein Taucher taucht in einem See bis in {h} m Tiefe unter der Oberfläche. Welchen Druck in kPa erzeugt das Wasser in dieser Tiefe? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)" },
    },
    { // 3: baraj
      text: { tr: "Bir baraj gölünde su yüzeyinden {h} m aşağıda bulunan bir kapağın bulunduğu noktada suyun oluşturduğu basınç kaç kPa'dır? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)", en: "What pressure in kPa does the water exert at the point of a gate located {h} m below the surface of a reservoir? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)", de: "Welchen Druck in kPa erzeugt das Wasser an der Stelle einer Schütze, die {h} m unter der Oberfläche eines Stausees liegt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)" },
    },
    { // 4: denizaltı
      text: { tr: "Tatlı su dolu bir gölde çalışan bir araştırma robotu, su yüzeyinin {h} m altındadır. Robotun bulunduğu noktada suyun oluşturduğu basınç kaç kPa'dır? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)", en: "A research robot working in a freshwater lake is {h} m below the water surface. What pressure in kPa does the water exert at the robot's position? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)", de: "Ein Forschungsroboter in einem Süßwassersee befindet sich {h} m unter der Wasseroberfläche. Welchen Druck in kPa erzeugt das Wasser an seiner Position? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)" },
    },
    { // 5: su deposu musluk
      text: { tr: "Bir su kulesinde su seviyesi, kulenin altındaki bir musluğun {h} m üzerindedir. Musluk hizasında suyun oluşturduğu basınç kaç kPa'dır? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)", en: "In a water tower, the water level is {h} m above a tap at the bottom of the tower. What pressure in kPa does the water exert at the level of the tap? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)", de: "In einem Wasserturm liegt der Wasserspiegel {h} m über einem Hahn am Fuß des Turms. Welchen Druck in kPa erzeugt das Wasser in Höhe des Hahns? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)" },
    },
  ],
});

// --- Elektrik --------------------------------------------------------------------

QB.add({
  id: "fiz-elektrik-ohm",
  subject: "fizik",
  topic: "elektrik",
  grade: 10,
  level: 1,
  vars: {
    R: { min: 2, max: 20 },
    I: { values: [0.5, 1, 1.5, 2, 2.5, 3] },
  },
  where: "!(R == 2 and I == 1)",
  answer: "I * R",
  decimals: 1,
  unit: "V",
  distractors: ["R / I", "I + R", "2 * I * R", "I * R / 2", "I * (R - 1)", "I * (R + 2)", "I * R - 1", "I * R + R"],
  text: {
    tr: "Direnci {R} Ω olan bir iletkenden {I} A akım geçiyor. İletkenin uçları arasındaki potansiyel farkı kaç V'tur?",
    en: "A current of {I} A flows through a conductor with a resistance of {R} Ω. What is the potential difference across it in volts?",
    de: "Durch einen Leiter mit dem Widerstand {R} Ω fließt ein Strom von {I} A. Wie groß ist die Spannung zwischen seinen Enden in Volt?",
  },
  // Kurgular: Ohm yasası (V = I · R), farklı bağlam ve bilinmeyen.
  scenarios: [
    {}, // 1: iletken (ana şablon)
    { // 2: el feneri, seri piller, bilinmeyen akım
      vars: { n: { values: [2, 3, 4] }, R: { values: [3, 4, 5, 6, 10, 12, 15] }, E: "1.5 * n" },
      where: ["(150 * n) % R == 0", "R != 1.5 * n"],
      answer: "E / R",
      decimals: 2,
      unit: "A",
      distractors: ["1.5 / R", "E * R", "R / E", "1.5 * (n + 1) / R", "2 * E / R"],
      text: {
        tr: "Bir el fenerinde her biri 1,5 V olan {n} pil seri bağlanmıştır. Fenerin ampulünün direnci {R} Ω'dur. Pillerin iç direnci önemsiz olduğuna göre ampulden geçen akım kaç A'dir?",
        en: "A torch holds {n} cells of 1.5 V each, connected in series. The resistance of its bulb is {R} Ω. The cells have negligible internal resistance. What current flows through the bulb in amperes?",
        de: "In einer Taschenlampe sind {n} Batterien zu je 1,5 V in Reihe geschaltet. Der Widerstand der Glühlampe beträgt {R} Ω. Der Innenwiderstand der Batterien ist vernachlässigbar. Welcher Strom in Ampere fließt durch die Lampe?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 120);
        s.add(f.rect(20, 36, 236, 48, "thin", 10), f.poly([[256, 36], [300, 18], [300, 102], [256, 84]], "thin"));
        for (let i = 0; i < v.n; i++) s.add(f.rect(32 + i * 54, 46, 48, 28, "obj", 4), f.text(56 + i * 54, 60, "1,5 V", { size: 10 }));
        s.add(f.circle(282, 60, 10, "lamp"), f.text(282, 112, "R = " + f.$("R") + " Ω", { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Seri bağlı pillerin gerilimleri toplanır: E = {n} · 1,5 = {E} V.", "Ohm yasası: I = V / R.", "I = {E} / {R} = {=E/R:2} A."],
        en: ["The voltages of cells in series add: E = {n} · 1.5 = {E} V.", "Ohm's law: I = V / R.", "I = {E} / {R} = {=E/R:2} A."],
        de: ["Die Spannungen in Reihe geschalteter Batterien addieren sich: U = {n} · 1,5 = {E} V.", "Ohmsches Gesetz: I = U / R.", "I = {E} / {R} = {=E/R:2} A."],
      },
    },
    { // 3: deney tablosu, eksik gerilim
      vars: { R: { values: [2, 3, 4, 5, 6, 8, 10, 12] }, I1: { values: [0.5, 1] }, I2: { values: [1.5, 2] }, I3: { values: [2.5, 3, 4] }, V1: "R * I1", V2: "R * I2" },
      where: [],
      answer: "R * I3",
      decimals: 1,
      unit: "V",
      distractors: ["V1 + V2", "R * I3 / 2", "V2 * I3", "R * (I3 - I1)", "R * I3 + V1", "I3 / R", "V2 + I3"],
      text: {
        tr: "Bir öğrenci, sıcaklığı sabit tutulan bir direncin uçlarına farklı gerilimler uygulayıp her seferinde akımı ölçüyor ve sonuçları tabloya yazıyor. Tablodaki boş kutuya yazılması gereken gerilim kaç V'tur?",
        en: "A student applies different voltages to a resistor kept at constant temperature, measures the current each time and records the results in the table. What voltage in volts belongs in the empty cell?",
        de: "Eine Schülerin legt an einen Widerstand mit konstanter Temperatur verschiedene Spannungen an, misst jeweils die Stromstärke und trägt die Ergebnisse in die Tabelle ein. Welche Spannung in Volt gehört in das leere Feld?",
      },
      figure: (v, f) => {
        const s = f.svg(330, 82);
        s.add(f.table(10, 8, [100, 70, 70, 70], 32, [
          [f.t({ tr: "Gerilim (V)", en: "Voltage (V)", de: "Spannung (V)" }), f.n(v.V1), f.n(v.V2), "?"],
          [f.t({ tr: "Akım (A)", en: "Current (A)", de: "Strom (A)" }), f.n(v.I1), f.n(v.I2), f.n(v.I3)],
        ]));
        return s;
      },
      steps: {
        tr: ["Sıcaklık sabitken direnç değişmez; V / I oranı sabittir.", "İlk ölçümden: R = {V1} / {I1} = {R} Ω (ikinci ölçüm de aynı sonucu verir: {V2} / {I2} = {R} Ω).", "Boş kutu: V = I · R = {I3} · {R} = {=R*I3:1} V."],
        en: ["At constant temperature the resistance stays the same; the ratio V / I is constant.", "From the first reading: R = {V1} / {I1} = {R} Ω (the second gives the same: {V2} / {I2} = {R} Ω).", "Empty cell: V = I · R = {I3} · {R} = {=R*I3:1} V."],
        de: ["Bei konstanter Temperatur bleibt der Widerstand gleich; das Verhältnis U / I ist konstant.", "Aus der ersten Messung: R = {V1} / {I1} = {R} Ω (die zweite liefert dasselbe: {V2} / {I2} = {R} Ω).", "Leeres Feld: U = I · R = {I3} · {R} = {=R*I3:1} V."],
      },
    },
    { // 4: uzatma kablosunda gerilim düşmesi
      vars: { lam: { values: [0.01, 0.02, 0.05] }, L: { values: [20, 25, 40, 50] }, I: { values: [4, 5, 8, 10, 12] }, Rk: "lam * L" },
      answer: "I * Rk",
      decimals: 2,
      unit: "V",
      distractors: ["lam * I", "Rk / I", "I / Rk", "I * Rk / 2", "2 * I * Rk"],
      where: ["I * Rk != 2"],
      text: {
        tr: "Bir uzatma kablosunun bakır tellerinin toplam uzunluğu {L} m, telin her metresinin direnci {lam} Ω'dur. Kabloya bağlı bir cihaz {I} A akım çektiğinde kablo tellerinde kaybolan gerilim (tellerin uçları arasındaki toplam potansiyel farkı) kaç V'tur?",
        en: "The copper wires of an extension cable have a total length of {L} m, and each metre of wire has a resistance of {lam} Ω. When a device on the cable draws {I} A, what voltage in volts is lost along the wires (the total potential difference across them)?",
        de: "Die Kupferadern eines Verlängerungskabels sind insgesamt {L} m lang; jeder Meter Draht hat einen Widerstand von {lam} Ω. Wenn ein angeschlossenes Gerät {I} A zieht, welche Spannung in Volt fällt an den Adern ab (gesamte Spannung zwischen ihren Enden)?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 120);
        s.add(f.rect(14, 44, 34, 30, "obj", 4), f.line(4, 52, 14, 52), f.line(4, 66, 14, 66));
        s.add(f.curve([[48, 59], [100, 30], [160, 90], [220, 30], [270, 59]]));
        s.add(f.box(270, 38, 56, 42, f.t({ tr: "cihaz", en: "device", de: "Gerät" })));
        s.add(f.text(160, 108, "L = " + f.$("L") + " m · " + f.$("lam") + " Ω/m", { cls: "mut" }), f.arrow(120, 18, 170, 18, "acc"), f.text(190, 18, "I = " + f.$("I") + " A", { a: "start", cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Kablo tellerinin toplam direnci: R = {lam} Ω/m · {L} m = {Rk:2} Ω.", "Ohm yasası: V = I · R.", "V = {I} A · {Rk:2} Ω = {=I*Rk:2} V. Bu gerilim cihaza ulaşmadan tellerde kaybolur."],
        en: ["Total resistance of the cable wires: R = {lam} Ω/m · {L} m = {Rk:2} Ω.", "Ohm's law: V = I · R.", "V = {I} A · {Rk:2} Ω = {=I*Rk:2} V. This voltage is lost in the wires before reaching the device."],
        de: ["Gesamtwiderstand der Adern: R = {lam} Ω/m · {L} m = {Rk:2} Ω.", "Ohmsches Gesetz: U = I · R.", "U = {I} A · {Rk:2} Ω = {=I*Rk:2} V. Diese Spannung geht in den Adern verloren, bevor sie das Gerät erreicht."],
      },
    },
    { // 5: V–I grafiğinden direnç, yeni gerilimde akım
      vars: { R: { values: [2, 4, 5, 8, 10] }, I1: { values: [2, 3, 4] }, V1: "R * I1", V2: { values: [6, 9, 12, 15, 18, 24, 30] } },
      where: ["V2 != V1", "(V2 * 100) % R == 0", "V2 / R != V2 / V1", "V2 / R != V1 / V2"],
      answer: "V2 / R",
      decimals: 2,
      unit: "A",
      distractors: ["V2 * R", "V2 / V1", "I1 * V2", "V1 / V2", "(V2 + V1) / R", "V2 / (2 * R)"],
      text: {
        tr: "Bir direncin uçları arasındaki potansiyel farkın, direnç üzerinden geçen akıma bağlı grafiği şekildeki gibidir. Bu direncin uçlarına {V2} V uygulanırsa direnç üzerinden kaç A akım geçer?",
        en: "The graph shows the potential difference across a resistor against the current through it. If {V2} V is applied across this resistor, what current in amperes flows through it?",
        de: "Das Diagramm zeigt die Spannung an einem Widerstand in Abhängigkeit von der Stromstärke. Welcher Strom in Ampere fließt, wenn an diesen Widerstand {V2} V angelegt werden?",
      },
      figure: (v, f) => {
        const s = f.svg(340, 220);
        s.add(f.graph({ x: 50, y: 30, w: 200, h: 150, xmax: 1.8 * v.I1, ymax: 1.8 * v.V1, xticks: [v.I1], yticks: [v.V1], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: "I (A)", yLabel: "V (V)", pts: [[0, 0], [1.6 * v.I1, 1.6 * v.V1]] }));
        return s;
      },
      steps: {
        tr: ["Grafik orijinden geçen bir doğrudur; eğimi direnci verir: R = V / I.", "Grafikteki noktadan: R = {V1} / {I1} = {R} Ω.", "Yeni gerilimde: I = V / R = {V2} / {R} = {=V2/R:2} A."],
        en: ["The graph is a straight line through the origin; its slope is the resistance: R = V / I.", "From the marked point: R = {V1} / {I1} = {R} Ω.", "At the new voltage: I = V / R = {V2} / {R} = {=V2/R:2} A."],
        de: ["Das Diagramm ist eine Ursprungsgerade; ihre Steigung ist der Widerstand: R = U / I.", "Aus dem markierten Punkt: R = {V1} / {I1} = {R} Ω.", "Bei der neuen Spannung: I = U / R = {V2} / {R} = {=V2/R:2} A."],
      },
    },
  ],
});

QB.add({
  id: "fiz-elektrik-seri",
  subject: "fizik",
  topic: "elektrik",
  grade: 10,
  level: 2,
  vars: {
    R1: { min: 2, max: 10 },
    R2: { min: 2, max: 10 },
    I: { values: [0.5, 1, 1.5, 2, 2.5, 3, 4] },
    V: "I * (R1 + R2)",
  },
  answer: "I",
  decimals: 1,
  unit: "A",
  distractors: ["V / R1", "V / R2", "2 * I", "I + 1", "V / R1 + V / R2", "I / 2", "I + 0.5"],
  text: {
    tr: "{R1} Ω ve {R2} Ω'luk iki direnç seri bağlanıp {V} V'luk bir üretece bağlanıyor. Devreden geçen akım kaç A'dir?",
    en: "Two resistors of {R1} Ω and {R2} Ω are connected in series to a {V} V source. What current flows in the circuit in amperes?",
    de: "Zwei Widerstände von {R1} Ω und {R2} Ω sind in Reihe an eine Spannungsquelle mit {V} V angeschlossen. Wie groß ist die Stromstärke im Stromkreis in Ampere?",
  },
  // Kurgular: seri devre (aynı akım, gerilimler toplanır), farklı bağlam ve bilinmeyen.
  scenarios: [
    {}, // 1: iki direnç, akım (ana şablon)
    { // 2: süs ışığı zinciri, özdeş lambalar seri
      vars: { V: { values: [110, 220] }, n: { values: [10, 20, 40, 50] }, Rl: { values: [2.2, 5.5, 11, 22] }, Rt: "n * Rl" },
      where: ["round(V * 100 / Rt, 6) == round(V * 100 / Rt)", "V / Rt >= 0.05", "V / Rt <= 5"],
      answer: "V / Rt",
      decimals: 2,
      unit: "A",
      distractors: ["V / Rl", "n * V / Rl", "V / (Rl * 2 * n)", "2 * V / Rt", "V / (n + Rl)"],
      text: {
        tr: "Bir süs ışığı zincirinde her birinin direnci {Rl} Ω olan {n} özdeş lamba seri bağlanmıştır. Zincir {V} V'luk prize takıldığında lambalardan geçen akım kaç A olur?",
        en: "A string of decorative lights has {n} identical lamps in series, each with a resistance of {Rl} Ω. When the string is plugged into a {V} V socket, what current flows through the lamps in amperes?",
        de: "Eine Lichterkette besteht aus {n} gleichen, in Reihe geschalteten Lämpchen mit je {Rl} Ω Widerstand. Welcher Strom in Ampere fließt durch die Lämpchen, wenn die Kette an eine {V}-V-Steckdose angeschlossen wird?",
      },
      figure: (v, f) => {
        const s = f.svg(360, 110);
        s.add(f.rect(10, 40, 30, 26, "obj", 4), f.text(25, 82, f.$("V") + " V", { cls: "mut" }));
        s.add(f.curve([[40, 53], [80, 30], [120, 53], [160, 30], [200, 53], [240, 30], [280, 53], [320, 30], [350, 53]]));
        [80, 160, 240, 320].forEach((x) => s.add(f.line(x, 30, x, 40, "thin"), f.circle(x, 47, 7, "lamp")));
        s.add(f.text(200, 96, f.$("n") + " × " + f.$("Rl") + " Ω", { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["Seri bağlı lambaların dirençleri toplanır: R<sub>eş</sub> = {n} · {Rl} = {Rt} Ω.", "Seri devrede her lambadan aynı akım geçer: I = V / R<sub>eş</sub>.", "I = {V} / {Rt} = {=V/Rt:2} A."],
        en: ["Resistances in series add: R<sub>eq</sub> = {n} · {Rl} = {Rt} Ω.", "In series the same current flows through every lamp: I = V / R<sub>eq</sub>.", "I = {V} / {Rt} = {=V/Rt:2} A."],
        de: ["In Reihe addieren sich die Widerstände: R<sub>ges</sub> = {n} · {Rl} = {Rt} Ω.", "In Reihe fließt durch jedes Lämpchen derselbe Strom: I = U / R<sub>ges</sub>.", "I = {V} / {Rt} = {=V/Rt:2} A."],
      },
    },
    { // 3: voltmetre R1 üzerinde, bilinmeyen R2
      vars: { R1: { values: [2, 3, 4, 5, 6, 8, 10] }, V1: { values: [2, 3, 4, 6, 8] }, V: { values: [12, 18, 24] }, R2: "R1 * (V - V1) / V1" },
      where: ["V1 < V", "R2 == round(R2)", "R2 != R1", "R2 <= 60"],
      answer: "R2",
      decimals: 0,
      unit: "Ω",
      distractors: ["R1 * V1 / (V - V1)", "R1 * V / V1", "R1 * (V + V1) / V1", "V / V1", "R2 + R1 / 2"],
      text: {
        tr: "Şekildeki devrede R<sub>1</sub> = {R1} Ω'luk direnç ile direnci bilinmeyen R<sub>2</sub> direnci, gerilimi {V} V olan üretece seri bağlanmıştır. R<sub>1</sub>'in uçlarına bağlı ideal voltmetre {V1} V gösterdiğine göre R<sub>2</sub> kaç Ω'dur? (Üretecin iç direnci önemsizdir.)",
        en: "In the circuit shown, a resistor R<sub>1</sub> = {R1} Ω and an unknown resistor R<sub>2</sub> are connected in series to a {V} V source. An ideal voltmeter across R<sub>1</sub> reads {V1} V. What is R<sub>2</sub> in ohms? (The internal resistance is negligible.)",
        de: "In der abgebildeten Schaltung liegen ein Widerstand R<sub>1</sub> = {R1} Ω und ein unbekannter Widerstand R<sub>2</sub> in Reihe an einer Spannungsquelle mit {V} V. Ein ideales Voltmeter an R<sub>1</sub> zeigt {V1} V. Wie groß ist R<sub>2</sub> in Ohm? (Der Innenwiderstand ist vernachlässigbar.)",
      },
      figure: (v, f) => {
        const s = f.svg(320, 200);
        s.add(f.resistor(40, 80, 160, 80, "R_1 = " + f.$("R1") + " Ω"), f.resistor(160, 80, 280, 80, "R_2 = ?"));
        s.add(f.line(40, 80, 40, 170), f.line(280, 80, 280, 170), f.battery(40, 170, 280, 170, f.$("V") + " V"));
        s.add(f.line(60, 80, 60, 30), f.line(140, 80, 140, 30), f.line(60, 30, 88, 30), f.line(112, 30, 140, 30), f.circle(100, 30, 12, "obj"), f.text(100, 30, "V"));
        s.add(f.dot(60, 80), f.dot(140, 80), f.text(100, 8, f.$("V1") + " V", { cls: "mut" }));
        return s;
      },
      steps: {
        tr: ["R<sub>1</sub>'den geçen akım: I = V₁ / R₁ = {V1} / {R1} = {=V1/R1:2} A. Seri devrede R<sub>2</sub>'den de aynı akım geçer.", "Gerilimler toplanır: V₂ = V − V₁ = {V} − {V1} = {=V-V1} V.", "R₂ = V₂ / I = {=V-V1} / {=V1/R1:2} = {R2} Ω.", "Kısa yol: Seri dirençlerde gerilim dirençle orantılıdır; R₂ / R₁ = V₂ / V₁ = {=V-V1} / {V1}."],
        en: ["Current through R<sub>1</sub>: I = V₁ / R₁ = {V1} / {R1} = {=V1/R1:2} A. In series the same current flows through R<sub>2</sub>.", "The voltages add: V₂ = V − V₁ = {V} − {V1} = {=V-V1} V.", "R₂ = V₂ / I = {=V-V1} / {=V1/R1:2} = {R2} Ω.", "Shortcut: in series, voltage is proportional to resistance; R₂ / R₁ = V₂ / V₁ = {=V-V1} / {V1}."],
        de: ["Strom durch R<sub>1</sub>: I = U₁ / R₁ = {V1} / {R1} = {=V1/R1:2} A. In Reihe fließt derselbe Strom durch R<sub>2</sub>.", "Die Spannungen addieren sich: U₂ = U − U₁ = {V} − {V1} = {=V-V1} V.", "R₂ = U₂ / I = {=V-V1} / {=V1/R1:2} = {R2} Ω.", "Kurzweg: In Reihe ist die Spannung proportional zum Widerstand; R₂ / R₁ = U₂ / U₁ = {=V-V1} / {V1}."],
      },
    },
    { // 4: lamba + reosta, istenen akım için reosta değeri
      vars: { V: { values: [6, 9, 12, 24] }, RL: { values: [4, 6, 8, 10, 12] }, I: { values: [0.5, 1, 1.5, 2] }, Rx: "V / I - RL" },
      where: ["Rx > 0", "Rx * 10 == round(Rx * 10)", "Rx != RL", "Rx != I * RL", "Rx * 2 != V / I"],
      answer: "Rx",
      decimals: 1,
      unit: "Ω",
      distractors: ["V / I", "V / I + RL", "I * RL", "Rx / 2", "2 * Rx", "V / (2 * I)"],
      text: {
        tr: "Direnci {RL} Ω olan bir lamba, sürgülü bir reosta ile seri olarak {V} V'luk üretece bağlanmıştır. Lambadan {I} A akım geçmesi için reostanın direnci kaç Ω'a ayarlanmalıdır? (Üretecin iç direnci önemsizdir.)",
        en: "A lamp with a resistance of {RL} Ω is connected in series with a sliding rheostat to a {V} V source. To what resistance in ohms must the rheostat be set so that {I} A flows through the lamp? (The internal resistance is negligible.)",
        de: "Eine Lampe mit {RL} Ω Widerstand ist mit einem Schiebewiderstand in Reihe an eine Spannungsquelle mit {V} V angeschlossen. Auf welchen Widerstand in Ohm muss der Schiebewiderstand eingestellt werden, damit {I} A durch die Lampe fließen? (Der Innenwiderstand ist vernachlässigbar.)",
      },
      figure: (v, f) => {
        const s = f.svg(320, 190);
        s.add(f.line(40, 60, 110, 60), f.circle(125, 60, 15, "lamp"), f.line(114, 49, 136, 71, "thin"), f.line(136, 49, 114, 71, "thin"), f.line(140, 60, 170, 60));
        s.add(f.text(125, 30, f.$("RL") + " Ω", { cls: "mut" }), f.resistor(170, 60, 280, 60, ""), f.arrow(200, 85, 252, 38), f.text(226, 98, f.t({ tr: "reosta", en: "rheostat", de: "Schiebewiderstand" }), { cls: "mut" }));
        s.add(f.line(40, 60, 40, 160), f.line(280, 60, 280, 160), f.battery(40, 160, 280, 160, f.$("V") + " V"));
        return s;
      },
      steps: {
        tr: ["Lambadan {I} A geçmesi için devrenin toplam direnci: R<sub>eş</sub> = V / I = {V} / {I} = {=V/I:1} Ω olmalıdır.", "Seri bağlı dirençler toplanır: R<sub>eş</sub> = R<sub>lamba</sub> + R<sub>reosta</sub>.", "R<sub>reosta</sub> = {=V/I:1} − {RL} = {Rx:1} Ω."],
        en: ["For {I} A, the total resistance must be R<sub>eq</sub> = V / I = {V} / {I} = {=V/I:1} Ω.", "Resistances in series add: R<sub>eq</sub> = R<sub>lamp</sub> + R<sub>rheostat</sub>.", "R<sub>rheostat</sub> = {=V/I:1} − {RL} = {Rx:1} Ω."],
        de: ["Für {I} A muss der Gesamtwiderstand R<sub>ges</sub> = U / I = {V} / {I} = {=V/I:1} Ω betragen.", "In Reihe addieren sich die Widerstände: R<sub>ges</sub> = R<sub>Lampe</sub> + R<sub>Schieber</sub>.", "R<sub>Schieber</sub> = {=V/I:1} − {RL} = {Rx:1} Ω."],
      },
    },
    { // 5: LED + koruma direnci (LED üzerinde sabit gerilim)
      vars: { V: { values: [5, 6, 9, 12] }, VL: { values: [2, 3] }, R: { values: [100, 150, 200, 250, 300, 500] }, I: "1000 * (V - VL) / R" },
      where: ["I * 10 == round(I * 10)"],
      answer: "I",
      decimals: 1,
      unit: "mA",
      distractors: ["1000 * V / R", "1000 * VL / R", "1000 * (V + VL) / R", "500 * (V - VL) / R", "100 * (V - VL) / R"],
      text: {
        tr: "Bir LED, koruma amacıyla {R} Ω'luk bir dirençle seri bağlanarak {V} V'luk üretece bağlanıyor. LED ışık verirken uçları arasındaki gerilim {VL} V'ta sabit kalıyor. Devreden geçen akım kaç mA'dir? (Üretecin iç direnci önemsizdir.)",
        en: "An LED is connected in series with a {R} Ω protective resistor to a {V} V source. While the LED is lit, the voltage across it stays constant at {VL} V. What current flows in the circuit in mA? (The internal resistance is negligible.)",
        de: "Eine LED wird mit einem Schutzwiderstand von {R} Ω in Reihe an eine Spannungsquelle mit {V} V angeschlossen. Solange die LED leuchtet, bleibt die Spannung an ihr konstant bei {VL} V. Welcher Strom in mA fließt im Stromkreis? (Der Innenwiderstand ist vernachlässigbar.)",
      },
      figure: (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.resistor(40, 50, 160, 50, f.$("R") + " Ω"), f.line(160, 50, 200, 50), f.poly([[200, 38], [200, 62], [224, 50]], "obj"), f.line(224, 38, 224, 62), f.line(224, 50, 280, 50));
        s.add(f.arrow(214, 30, 228, 16, "thin", 6), f.arrow(222, 34, 236, 20, "thin", 6), f.text(212, 80, "LED · " + f.$("VL") + " V", { cls: "mut" }));
        s.add(f.line(40, 50, 40, 150), f.line(280, 50, 280, 150), f.battery(40, 150, 280, 150, f.$("V") + " V"));
        return s;
      },
      steps: {
        tr: ["Seri devrede gerilimler toplanır: V = V<sub>LED</sub> + V<sub>R</sub>.", "Dirençteki gerilim: V<sub>R</sub> = {V} − {VL} = {=V-VL} V.", "Akım dirençten bulunur: I = V<sub>R</sub> / R = {=V-VL} / {R} = {=(V-VL)/R:4} A.", "1 A = 1000 mA olduğundan I = {I} mA. Aynı akım LED'den de geçer."],
        en: ["In series the voltages add: V = V<sub>LED</sub> + V<sub>R</sub>.", "Voltage across the resistor: V<sub>R</sub> = {V} − {VL} = {=V-VL} V.", "The current follows from the resistor: I = V<sub>R</sub> / R = {=V-VL} / {R} = {=(V-VL)/R:4} A.", "Since 1 A = 1000 mA, I = {I} mA. The same current flows through the LED."],
        de: ["In Reihe addieren sich die Spannungen: U = U<sub>LED</sub> + U<sub>R</sub>.", "Spannung am Widerstand: U<sub>R</sub> = {V} − {VL} = {=V-VL} V.", "Der Strom folgt aus dem Widerstand: I = U<sub>R</sub> / R = {=V-VL} / {R} = {=(V-VL)/R:4} A.", "Wegen 1 A = 1000 mA ist I = {I} mA. Derselbe Strom fließt durch die LED."],
      },
    },
  ],
});
