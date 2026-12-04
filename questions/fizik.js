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
  where: "(x1 + x2) % (t1 + t2) == 0",
  answer: "(x1 + x2) / (t1 + t2)",
  unit: { tr: "km/sa", en: "km/h", de: "km/h" },
  distractors: ["(x1 / t1 + x2 / t2) / 2", "x1 + x2", "(x1 + x2) / 2", "x1 / t1"],
  text: {
    tr: "Bir araç önce {x1} km yolu {t1} saatte, ardından {x2} km yolu {t2} saatte alıyor. Aracın tüm yolculuk boyunca ortalama hızı kaç km/sa'tir?",
    en: "A car first covers {x1} km in {t1} h, then {x2} km in {t2} h. What is its average speed for the whole trip in km/h?",
    de: "Ein Auto fährt zuerst {x1} km in {t1} h und danach {x2} km in {t2} h. Wie groß ist seine Durchschnittsgeschwindigkeit für die ganze Fahrt in km/h?",
  },
});

QB.add({
  id: "fiz-hareket-ivme",
  subject: "fizik",
  topic: "hareket",
  grade: 10,
  level: 1,
  vars: {
    a: { min: 1, max: 5 },
    t: { min: 2, max: 10 },
  },
  answer: "a * t",
  unit: "m/s",
  distractors: ["a * t * t / 2", "a + t", "a * t * t", "t / a"],
  text: {
    tr: "Durgun hâlden harekete geçen bir araç {a} m/s² sabit ivmeyle hızlanıyor. {t} saniye sonra aracın hızı kaç m/s olur?",
    en: "A car starts from rest and accelerates uniformly at {a} m/s². What is its speed after {t} seconds?",
    de: "Ein Auto fährt aus dem Stand los und beschleunigt gleichmäßig mit {a} m/s². Wie groß ist seine Geschwindigkeit nach {t} Sekunden?",
  },
});

QB.add({
  id: "fiz-hareket-ivmeli-yol",
  subject: "fizik",
  topic: "hareket",
  grade: 10,
  level: 2,
  vars: {
    a: { values: [2, 4, 6, 8] },
    t: { min: 2, max: 8 },
  },
  answer: "a * t^2 / 2",
  unit: "m",
  distractors: ["a * t^2", "a * t", "a * t / 2", "a * t^2 / 4"],
  text: {
    tr: "Durgun hâlden harekete geçen bir cisim {a} m/s² sabit ivmeyle {t} saniye hareket ediyor. Cisim bu sürede kaç metre yol alır?",
    en: "An object starts from rest and moves with a constant acceleration of {a} m/s² for {t} seconds. How far does it travel in metres?",
    de: "Ein Körper startet aus der Ruhe und bewegt sich {t} Sekunden lang mit der konstanten Beschleunigung {a} m/s². Welche Strecke legt er in Metern zurück?",
  },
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
