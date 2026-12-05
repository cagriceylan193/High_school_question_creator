// FİZİK · Kaldırma kuvveti — kalıp çeşitlendirme (Maarif 2026, 9. sınıf Akışkanlar):
//   FİZ.9.3.5 kaldırma kuvvetini etkileyen değişkenler (dinamometre deneylerinde kontrol değişkeni yargıları;
//   aynı cismin dört sıvıdaki kaldırma kuvvetlerinin sıralanması), FİZ.9.3.6 kaldırma kuvveti ile basınç
//   kuvvetleri arasındaki ilişki (üst ve alt yüzeydeki basınçtan kaldırma kuvveti — şekilli; duba yazılısı),
//   çok adımlı hesap: kütüklerden yapılmış salın taşıyabileceği kişi sayısı.
// grade: 10 (eski programda kaldırma kuvveti 10. sınıftaydı; TYT kapsamında), Maarif sınıfı _mufredat.js'te 9.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// g = 10 m/s², d_su = 1 g/cm³ = 1000 kg/m³.
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "kaldirma", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const sgn = (x) => `((${x}) > 0) - ((${x}) < 0)`;
  const differs = (a, b) => [["K", "L"], ["L", "M"], ["K", "M"]]
    .map(([p, q]) => `${sgn(`${a(p)} - ${a(q)}`)} != ${sgn(`${b(p)} - ${b(q)}`)}`).join(" or ");
  const chain = (k, xs) => `{if:${k} == 1|${xs[0]}|{if:${k} == 2|${xs[1]}|${xs[2]}}}`;

  const oc = QB.MAARIF && QB.MAARIF.outcomes["FİZ.9.3.6"];
  if (oc && !oc.en) Object.assign(oc, {
    en: "Making inferences about the relationship between the buoyant force and the force caused by pressure in liquids",
    de: "Schlüsse zum Zusammenhang zwischen der Auftriebskraft und der vom Flüssigkeitsdruck verursachten Kraft ziehen",
  });

  // ---------- 1) Kütük salı: en çok kaç kişi (çok adımlı) ----------
  // Sal tamamen batana (üst yüzeyi su hizasına gelene) kadar: V · d_su · g = (m_sal + m_malzeme + n · m_kişi) · g.
  add({
    id: "fiz9-kaldirma-sal-kisi-sayisi", level: 3,
    vars: {
      N: { values: [6, 8, 10, 12] },
      Vl: { values: [0.1, 0.12, 0.15, 0.2, 0.25] },        // bir kütüğün hacmi (m³)
      dw: { values: [500, 600, 700] },                      // tahta özkütlesi (kg/m³)
      mx: { values: [100, 120, 150, 200, 250] },            // kamp malzemesi sandığı (kg)
      mp: { values: [70, 75, 80] },                         // bir kişinin donanımıyla kütlesi (kg)
      V: "N * Vl",
      ms: "V * dw",                                         // salın kütlesi
      r: "(V * 1000 - ms - mx) / mp",                       // kişi sayısının üst sınırı
      n: "floor(r + 0.000001)",
      d1: "floor((V * 1000 - mx) / mp + 0.000001)",          // salın kendi ağırlığı unutuldu
      d2: "floor((V * 1000 - ms) / mp + 0.000001)",          // kamp malzemesi unutuldu
      d3: "n + 1",                                           // yukarı yuvarlandı (son kişi binince sal batar)
      d4: "floor((ms - mx) / mp + 0.000001)",                // kaldırma kuvveti yerine tahtanın kütlesi kullanıldı
    },
    where: ["r >= 2", "r <= 30", "not (" + isInt("r") + ")", "d4 >= 1", ...distinct(["n", "d1", "d2", "d3", "d4"], 0)],
    answer: "n", decimals: 0, unit: T("kişi", "people", "Personen"),
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir doğa kampında, her birinin hacmi {Vl} m³ olan {N} kütük yan yana bağlanarak bir sal yapılıyor. Kütüklerin yapıldığı tahtanın özkütlesi {dw} kg/m³'tür. Sala {mx} kg kütleli kamp malzemesi yükleniyor. Donanımıyla birlikte her birinin kütlesi {mp} kg olan kişiler, salın üst yüzeyi göl suyunun altına inmeden sala en çok kaç kişi binebilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; iplerin kütlesi ve hacmi önemsizdir.)",
      "At a nature camp, {N} logs, each with a volume of {Vl} m³, are tied side by side to make a raft. The wood of the logs has a density of {dw} kg/m³. {mx} kg of camping supplies are loaded onto the raft. People whose mass including their gear is {mp} kg each climb on. At most how many people can board the raft without its top surface going below the surface of the lake? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; the mass and volume of the ropes are negligible.)",
      "In einem Naturcamp werden {N} Baumstämme mit je {Vl} m³ Volumen nebeneinander zu einem Floß zusammengebunden. Das Holz hat die Dichte {dw} kg/m³. Auf das Floß werden {mx} kg Campingausrüstung geladen. Wie viele Personen, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf das Floß steigen, ohne dass seine Oberseite unter die Wasseroberfläche des Sees sinkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Masse und Volumen der Seile sind vernachlässigbar.)",
    ),
    scenarios: [
      {}, // 1: doğa kampı
      { // 2: nehir geçişi
        text: T(
          "Bir nehri geçmek isteyen bir ekip, her birinin hacmi {Vl} m³ olan {N} kütüğü yan yana bağlayarak bir sal yapıyor. Kütüklerin yapıldığı tahtanın özkütlesi {dw} kg/m³'tür. Sala {mx} kg kütleli malzeme yükleniyor. Donanımıyla birlikte her birinin kütlesi {mp} kg olan kişiler, salın üst yüzeyi nehir suyunun altına inmeden sala en çok kaç kişi binebilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; iplerin kütlesi ve hacmi önemsizdir.)",
          "A team wanting to cross a river ties {N} logs, each of volume {Vl} m³, side by side to make a raft. The wood of the logs has a density of {dw} kg/m³. {mx} kg of equipment is loaded on the raft. How many people, each with equipment having a mass of {mp} kg, can board the raft at most without its top surface sinking below the river surface? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; the mass and volume of the ropes are negligible.)",
          "Ein Team, das einen Fluss überqueren will, bindet {N} Baumstämme mit je {Vl} m³ Volumen nebeneinander zu einem Floß zusammen. Das Holz hat die Dichte {dw} kg/m³. Auf das Floß werden {mx} kg Material geladen. Wie viele Personen, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf das Floß steigen, ohne dass seine Oberseite unter die Wasseroberfläche des Flusses sinkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Masse und Volumen der Seile sind vernachlässigbar.)"),
      },
      { // 3: gölde bilimsel örnekleme
        text: T(
          "Göl biyolojisi üzerine çalışan bir grup, her birinin hacmi {Vl} m³ olan {N} kütüğü yan yana bağlayarak bir örnekleme salı yapıyor. Kütüklerin yapıldığı tahtanın özkütlesi {dw} kg/m³'tür. Sala {mx} kg kütleli ölçüm cihazları yükleniyor. Donanımıyla birlikte her birinin kütlesi {mp} kg olan araştırmacılar, salın üst yüzeyi göl suyunun altına inmeden sala en çok kaç kişi binebilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; iplerin kütlesi ve hacmi önemsizdir.)",
          "A group studying lake biology ties {N} logs, each of volume {Vl} m³, side by side to make a sampling raft. The wood of the logs has a density of {dw} kg/m³. {mx} kg of measuring instruments are loaded on the raft. How many researchers, each with equipment having a mass of {mp} kg, can board the raft at most without its top surface sinking below the lake surface? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; the mass and volume of the ropes are negligible.)",
          "Eine Gruppe, die Seebiologie erforscht, bindet {N} Baumstämme mit je {Vl} m³ Volumen nebeneinander zu einem Probenahmefloß zusammen. Das Holz hat die Dichte {dw} kg/m³. Auf das Floß werden {mx} kg Messgeräte geladen. Wie viele Forscher, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf das Floß steigen, ohne dass seine Oberseite unter die Wasseroberfläche des Sees sinkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Masse und Volumen der Seile sind vernachlässigbar.)"),
      },
      { // 4: izci kampı
        text: T(
          "Bir izci kampında gençler, her birinin hacmi {Vl} m³ olan {N} kütüğü yan yana bağlayarak bir yarış salı yapıyor. Kütüklerin yapıldığı tahtanın özkütlesi {dw} kg/m³'tür. Sala {mx} kg kütleli kamp erzağı yükleniyor. Donanımıyla birlikte her birinin kütlesi {mp} kg olan izciler, salın üst yüzeyi su yüzeyinin altına inmeden sala en çok kaç kişi binebilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; iplerin kütlesi ve hacmi önemsizdir.)",
          "At a scout camp, the young people tie {N} logs, each of volume {Vl} m³, side by side to make a race raft. The wood of the logs has a density of {dw} kg/m³. {mx} kg of camp supplies are loaded on the raft. How many scouts, each with equipment having a mass of {mp} kg, can board the raft at most without its top surface sinking below the water surface? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; the mass and volume of the ropes are negligible.)",
          "In einem Pfadfinderlager binden die Jugendlichen {N} Baumstämme mit je {Vl} m³ Volumen nebeneinander zu einem Rennfloß zusammen. Das Holz hat die Dichte {dw} kg/m³. Auf das Floß werden {mx} kg Lagerproviant geladen. Wie viele Pfadfinder, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf das Floß steigen, ohne dass seine Oberseite unter die Wasseroberfläche sinkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Masse und Volumen der Seile sind vernachlässigbar.)"),
      },
      { // 5: sel / kurtarma
        text: T(
          "Sel bölgesinde mahsur kalanları taşımak için bir ekip, her birinin hacmi {Vl} m³ olan {N} kütüğü yan yana bağlayarak bir sal yapıyor. Kütüklerin yapıldığı tahtanın özkütlesi {dw} kg/m³'tür. Sala {mx} kg kütleli yardım malzemesi yükleniyor. Donanımıyla birlikte her birinin kütlesi {mp} kg olan kişiler, salın üst yüzeyi su yüzeyinin altına inmeden sala en çok kaç kişi binebilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; iplerin kütlesi ve hacmi önemsizdir.)",
          "To carry people stranded in a flood zone, a team ties {N} logs, each of volume {Vl} m³, side by side to make a raft. The wood of the logs has a density of {dw} kg/m³. {mx} kg of relief supplies are loaded on the raft. How many people, each with equipment having a mass of {mp} kg, can board the raft at most without its top surface sinking below the water surface? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; the mass and volume of the ropes are negligible.)",
          "Um in einem Flutgebiet eingeschlossene Menschen zu transportieren, bindet ein Team {N} Baumstämme mit je {Vl} m³ Volumen nebeneinander zu einem Floß zusammen. Das Holz hat die Dichte {dw} kg/m³. Auf das Floß werden {mx} kg Hilfsgüter geladen. Wie viele Personen, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf das Floß steigen, ohne dass seine Oberseite unter die Wasseroberfläche sinkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Masse und Volumen der Seile sind vernachlässigbar.)"),
      },
    ],
  });

  // ---------- 2) Üst ve alt yüzeydeki basınçtan kaldırma kuvveti (şekilli, FİZ.9.3.6) ----------
  add({
    id: "fiz9-kaldirma-basinc-farki-blok", level: 2,
    vars: {
      dl: { values: [800, 1000, 1200] },                    // sıvı özkütlesi (kg/m³) — soruda verilmez
      h1: { values: [10, 15, 20, 25, 30, 40] },             // üst yüzeyin derinliği (cm)
      c: { values: [10, 15, 20, 25] },                      // blok yüksekliği (cm)
      A: { values: [100, 150, 200, 250, 300, 400] },        // taban alanı (cm²)
      P1: "dl * 10 * h1 / 100",                             // Pa
      P2: "dl * 10 * (h1 + c) / 100",
      F: "(P2 - P1) * A / 10000",                           // N
      d1: "P2 * A / 10000",                                 // yalnız alt yüzeydeki kuvvet
      d2: "(P1 + P2) * A / 10000",                          // kuvvetler toplandı
      d3: "P1 * A / 10000",                                 // yalnız üst yüzeydeki kuvvet
      d4: "(P2 - P1) * A / 100",                            // cm² → m² çevirmesi 100 ile yapıldı
    },
    where: [isInt("F * 10"), "F >= 5", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Dikdörtgenler prizması biçimindeki bir blok, bir iple asılarak şekildeki gibi bir sıvının içinde tutuluyor; bloğun üst ve alt yüzeyleri yataydır ve her birinin alanı {A} cm²'dir. Bloğun üst yüzeyine yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa, alt yüzeyine yerleştirilen algılayıcı ise {P2} Pa olarak ölçüyor. Buna göre sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (Açık hava basıncı ölçümlere katılmamıştır.)",
      "A block shaped like a rectangular box hangs from a string and is held inside a liquid as shown; its top and bottom faces are horizontal, each with an area of {A} cm². A pressure sensor on the top face measures the liquid pressure as {P1} Pa, and a sensor on the bottom face measures {P2} Pa. What is the buoyant force exerted by the liquid on the block, in N? (Atmospheric pressure is not included in the readings.)",
      "Ein quaderförmiger Block hängt an einer Schnur und wird wie abgebildet in einer Flüssigkeit gehalten; Ober- und Unterseite sind waagerecht und haben je die Fläche {A} cm². Ein Drucksensor an der Oberseite misst den Flüssigkeitsdruck {P1} Pa, ein Sensor an der Unterseite {P2} Pa. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block in N? (Der Luftdruck ist in den Messwerten nicht enthalten.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 230);
      const x0 = 20, w = 190, top = 30, bot = 212, surf = 52, px = 2.4;
      const yt = surf + v.h1 * px, yb = yt + v.c * px, bw = 100, cx = 112, bx = cx - bw / 2, sx = bx + bw - 10;
      s.add(
        f.vessel(x0, top, w, bot - top, bot - surf),
        f.line(x0, surf, x0 + w, surf, "liq-edge"),
        f.line(cx, 8, cx, yt), f.line(cx - 25, 8, cx + 25, 8, "ln thick"),
        f.rect(bx, yt, bw, yb - yt, "obj"),
        f.text(cx - 4, (yt + yb) / 2, "A = " + f.$("A") + " cm²", { size: 10 }),
        f.dashed(sx, yt, 222, yt), f.dashed(sx, yb, 222, yb),
        f.dot(sx, yt, 3.5), f.dot(sx, yb, 3.5),
        f.text(226, yt, "P_1 = " + f.$("P1") + " Pa", { a: "start", size: 11 }),
        f.text(226, yb, "P_2 = " + f.$("P2") + " Pa", { a: "start", size: 11 }),
      );
      return s;
    },
    scenarios: [
      {}, // 1: blok
      { // 2: metal blok
        text: T(
          "Dikdörtgenler prizması biçimindeki bir metal blok, bir iple asılarak şekildeki gibi bir sıvının içinde tutuluyor; bloğun üst ve alt yüzeyleri yataydır ve her birinin alanı {A} cm²'dir. Bloğun üst yüzeyine yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa, alt yüzeyine yerleştirilen algılayıcı ise {P2} Pa olarak ölçüyor. Buna göre sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (Açık hava basıncı ölçümlere katılmamıştır.)",
          "A rectangular metal block is held in a liquid, hanging from a string as shown; its top and bottom faces are horizontal and each has an area of {A} cm². A pressure sensor on the top face reads a liquid pressure of {P1} Pa and a sensor on the bottom face reads {P2} Pa. What is the buoyant force the liquid exerts on the block, in N? (Atmospheric pressure is not included in the readings.)",
          "Ein quaderförmiger Metallblock wird wie abgebildet an einer Schnur in einer Flüssigkeit gehalten; seine Ober- und Unterseite sind waagerecht und haben je eine Fläche von {A} cm². Ein Drucksensor auf der Oberseite misst einen Flüssigkeitsdruck von {P1} Pa, einer auf der Unterseite {P2} Pa. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block in N? (Der Luftdruck ist in den Messwerten nicht enthalten.)"),
      },
      { // 3: beton blok / deney
        text: T(
          "Bir deniz laboratuvarında dikdörtgenler prizması biçimindeki bir beton model blok, bir halatla asılarak şekildeki gibi bir sıvının içinde tutuluyor; bloğun üst ve alt yüzeyleri yataydır ve her birinin alanı {A} cm²'dir. Üst yüzeye yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa, alt yüzeye yerleştirilen algılayıcı ise {P2} Pa olarak ölçüyor. Buna göre sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (Açık hava basıncı ölçümlere katılmamıştır.)",
          "In a marine lab, a rectangular concrete model block is held in a liquid, hanging from a rope as shown; its top and bottom faces are horizontal and each has an area of {A} cm². A pressure sensor on the top face reads a liquid pressure of {P1} Pa and a sensor on the bottom face reads {P2} Pa. What is the buoyant force the liquid exerts on the block, in N? (Atmospheric pressure is not included in the readings.)",
          "In einem Meereslabor wird ein quaderförmiger Beton-Modellblock wie abgebildet an einem Seil in einer Flüssigkeit gehalten; seine Ober- und Unterseite sind waagerecht und haben je eine Fläche von {A} cm². Ein Drucksensor auf der Oberseite misst einen Flüssigkeitsdruck von {P1} Pa, einer auf der Unterseite {P2} Pa. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block in N? (Der Luftdruck ist in den Messwerten nicht enthalten.)"),
      },
      { // 4: yağ tankı
        text: T(
          "Bir yakıt deposunun test düzeneğinde dikdörtgenler prizması biçimindeki bir çelik blok, zincirle asılarak şekildeki gibi bir sıvının içinde tutuluyor; bloğun üst ve alt yüzeyleri yataydır ve her birinin alanı {A} cm²'dir. Üst yüzeye yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa, alt yüzeye yerleştirilen algılayıcı ise {P2} Pa olarak ölçüyor. Buna göre sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (Açık hava basıncı ölçümlere katılmamıştır.)",
          "In the test set-up of a fuel tank, a rectangular steel block is held in a liquid, hanging from a chain as shown; its top and bottom faces are horizontal and each has an area of {A} cm². A pressure sensor on the top face reads a liquid pressure of {P1} Pa and a sensor on the bottom face reads {P2} Pa. What is the buoyant force the liquid exerts on the block, in N? (Atmospheric pressure is not included in the readings.)",
          "Im Prüfaufbau eines Kraftstofftanks wird ein quaderförmiger Stahlblock wie abgebildet an einer Kette in einer Flüssigkeit gehalten; seine Ober- und Unterseite sind waagerecht und haben je eine Fläche von {A} cm². Ein Drucksensor auf der Oberseite misst einen Flüssigkeitsdruck von {P1} Pa, einer auf der Unterseite {P2} Pa. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block in N? (Der Luftdruck ist in den Messwerten nicht enthalten.)"),
      },
      { // 5: ahşap/cam akvaryum
        text: T(
          "Bir okul laboratuvarında dikdörtgenler prizması biçimindeki bir plastik blok, ince bir iple asılarak şekildeki gibi bir sıvının içinde tutuluyor; bloğun üst ve alt yüzeyleri yataydır ve her birinin alanı {A} cm²'dir. Üst yüzeye yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa, alt yüzeye yerleştirilen algılayıcı ise {P2} Pa olarak ölçüyor. Buna göre sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (Açık hava basıncı ölçümlere katılmamıştır.)",
          "In a school lab, a rectangular plastic block is held in a liquid, hanging from a thin string as shown; its top and bottom faces are horizontal and each has an area of {A} cm². A pressure sensor on the top face reads a liquid pressure of {P1} Pa and a sensor on the bottom face reads {P2} Pa. What is the buoyant force the liquid exerts on the block, in N? (Atmospheric pressure is not included in the readings.)",
          "In einem Schullabor wird ein quaderförmiger Kunststoffblock wie abgebildet an einem dünnen Faden in einer Flüssigkeit gehalten; seine Ober- und Unterseite sind waagerecht und haben je eine Fläche von {A} cm². Ein Drucksensor auf der Oberseite misst einen Flüssigkeitsdruck von {P1} Pa, einer auf der Unterseite {P2} Pa. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block in N? (Der Luftdruck ist in den Messwerten nicht enthalten.)"),
      },
    ],
  });

  // ---------- 3) Dinamometre deneyleri: hangi karşılaştırma hangi değişkeni test eder? (yargı, FİZ.9.3.5) ----------
  // Bir değişkenin etkisi, yalnız o değişkenin farklı olduğu iki deneyle test edilir (diğerleri kontrol değişkeni).
  // Yanılgılı öğrenci: o değişken farklıysa (başka değişkenler de farklı olsa) test edilebilir sanır; ayrıca
  // dinamometrenin sıvıdaki değerini kaldırma kuvveti sanır.
  const ROW = ["K", "L", "M"];
  const neq = (p, q) => `(m${p} != m${q}) + (V${p} != V${q}) + (d${p} != d${q})`;
  const dif = (p, q, a) => `if(${a} == 1, m${p} != m${q}, if(${a} == 2, V${p} != V${q}, d${p} != d${q}))`;
  const LIQ = { tr: ["yağ", "su", "tuzlu su"], en: ["oil", "water", "salt water"], de: ["Öl", "Wasser", "Salzwasser"] };
  add({
    id: "fiz9-kaldirma-deney-degisken-yargi", level: 3,
    // Satırlar doğrudan kurulur (ret örneklemesi s = 1 durumlarını seyrekleştirirdi): L, K'den; M, II. yargının
    // çiftindeki satırdan (q) türetilir. s = 1 → yalnız sorulan değişken değişir; s = 0 → sorulanla birlikte bir
    // değişken daha (b) değişir. Değişen değişkenin yeni değeri listede (o) adım ileridedir.
    vars: {
      imK: { min: 0, max: 2 }, iVK: { min: 0, max: 2 }, iK: { min: 0, max: 2 },
      a1: { min: 1, max: 3 }, s1: { values: [0, 1] }, e1: { values: [1, 2] },
      b1: "pick(a1, pick(e1, 2, 3), pick(e1, 1, 3), pick(e1, 1, 2))",
      o1m: { values: [1, 2] }, o1V: { values: [1, 2] }, o1d: { values: [1, 2] },
      imL: "if(a1 == 1 or (s1 == 0 and b1 == 1), (imK + o1m) % 3, imK)",
      iVL: "if(a1 == 2 or (s1 == 0 and b1 == 2), (iVK + o1V) % 3, iVK)",
      iL: "if(a1 == 3 or (s1 == 0 and b1 == 3), (iK + o1d) % 3, iK)",
      q: { values: [0, 1] },                                // II. yargının çifti: q = 1 → L–M, q = 0 → K–M
      imP: "if(q, imL, imK)", iVP: "if(q, iVL, iVK)", iP: "if(q, iL, iK)",
      a2: { min: 1, max: 3 }, s2: { values: [0, 1] }, e2: { values: [1, 2] },
      b2: "pick(a2, pick(e2, 2, 3), pick(e2, 1, 3), pick(e2, 1, 2))",
      o2m: { values: [1, 2] }, o2V: { values: [1, 2] }, o2d: { values: [1, 2] },
      imM: "if(a2 == 1 or (s2 == 0 and b2 == 1), (imP + o2m) % 3, imP)",
      iVM: "if(a2 == 2 or (s2 == 0 and b2 == 2), (iVP + o2V) % 3, iVP)",
      iM: "if(a2 == 3 or (s2 == 0 and b2 == 3), (iP + o2d) % 3, iP)",
      s3: { values: [0, 1] },
      mK: "pick(imK + 1, 200, 300, 400)", mL: "pick(imL + 1, 200, 300, 400)", mM: "pick(imM + 1, 200, 300, 400)",
      VK: "pick(iVK + 1, 50, 100, 150)", VL: "pick(iVL + 1, 50, 100, 150)", VM: "pick(iVM + 1, 50, 100, 150)",
      dK: "pick(iK + 1, 0.8, 1, 1.2)", dL: "pick(iL + 1, 0.8, 1, 1.2)", dM: "pick(iM + 1, 0.8, 1, 1.2)",
      GK: "mK / 100", GL: "mL / 100", GM: "mM / 100",                         // havada (N)
      FK: "VK * dK / 100", FL: "VL * dL / 100", FM: "VM * dM / 100",          // kaldırma kuvveti (N)
      gK: "GK - FK", gL: "GL - FL", gM: "GM - FM",                            // sıvıda (N)
      mP: "if(q, mL, mK)", VP: "if(q, VL, VK)", dP: "if(q, dL, dK)",
      y1: dif("K", "L", "a1"), y2: dif("P", "M", "a2"),
    },
    where: [
      // güvenlik: kurgu gereği sağlanır (s = 1 → tek fark; s = 0 → iki fark, biri sorulan değişken)
      `if(s1, ${dif("K", "L", "a1")} and ${neq("K", "L")} == 1, ${dif("K", "L", "a1")} and ${neq("K", "L")} == 2)`,
      `if(s2, ${dif("P", "M", "a2")} and ${neq("P", "M")} == 1, ${dif("P", "M", "a2")} and ${neq("P", "M")} == 2)`,
      "abs(FM - gM) > 0.05",
    ],
    statements: [
      {
        text: T(
          "K ve L deneyleri karşılaştırılarak kaldırma kuvvetinin " + chain("a1", ["cismin kütlesine", "cismin hacmine", "sıvının özkütlesine"]) + " bağlı olup olmadığı test edilebilir.",
          "Comparing experiments K and L can test whether the buoyant force depends on " + chain("a1", ["the mass of the object", "the volume of the object", "the density of the liquid"]) + ".",
          "Durch den Vergleich der Versuche K und L lässt sich prüfen, ob die Auftriebskraft von " + chain("a1", ["der Masse des Körpers", "dem Volumen des Körpers", "der Dichte der Flüssigkeit"]) + " abhängt.",
        ),
        truth: "s1",
      },
      {
        text: T(
          "{if:q|L|K} ve M deneyleri karşılaştırılarak kaldırma kuvvetinin " + chain("a2", ["cismin kütlesine", "cismin hacmine", "sıvının özkütlesine"]) + " bağlı olup olmadığı test edilebilir.",
          "Comparing experiments {if:q|L|K} and M can test whether the buoyant force depends on " + chain("a2", ["the mass of the object", "the volume of the object", "the density of the liquid"]) + ".",
          "Durch den Vergleich der Versuche {if:q|L|K} und M lässt sich prüfen, ob die Auftriebskraft von " + chain("a2", ["der Masse des Körpers", "dem Volumen des Körpers", "der Dichte der Flüssigkeit"]) + " abhängt.",
        ),
        truth: "s2",
      },
      {
        text: T("M deneyinde cisme etki eden kaldırma kuvveti {if:s3|{FM}|{gM}} N'dur.",
          "In experiment M the buoyant force on the object is {if:s3|{FM}|{gM}} N.",
          "Im Versuch M beträgt die Auftriebskraft auf den Körper {if:s3|{FM}|{gM}} N."),
        truth: "s3",
      },
    ],
    lures: [["y1", "y2", "1 - s3"]],
    text: T(
      "Bir öğrenci, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu araştırmak için türdeş cisimleri dinamometreye asıp önce havada, sonra bir sıvının içine tamamen daldırarak ölçüm yapıyor. Üç deneyin verileri tabloda verilmiştir. Buna göre,",
      "To investigate which variables the buoyant force depends on, a student hangs uniform objects from a spring balance and takes readings first in air and then with the object fully immersed in a liquid. The data from three experiments are given in the table. Accordingly,",
      "Um zu untersuchen, wovon die Auftriebskraft abhängt, hängt eine Schülerin homogene Körper an einen Kraftmesser und misst zuerst in Luft und dann bei vollständigem Eintauchen in eine Flüssigkeit. Die Daten dreier Versuche stehen in der Tabelle.",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 196);
      const L = LIQ[f.lang] || LIQ.tr;
      const H = f.t({ tr: ["Deney", "Kütle (g)", "Hacim (cm³)", "Sıvı", "d_{sıvı} (g/cm³)", "Havada (N)", "Sıvıda (N)"],
        en: ["Experiment", "Mass (g)", "Volume (cm³)", "Liquid", "d_{liquid} (g/cm³)", "In air (N)", "In liquid (N)"],
        de: ["Versuch", "Masse (g)", "Volumen (cm³)", "Flüssigkeit", "d_{Fl} (g/cm³)", "In Luft (N)", "Eingetaucht (N)"] });
      const col = (key, fmt) => ROW.map((n) => fmt(v[key + n]));
      s.add(f.table(4, 4, [136, 66, 66, 66], 26, [
        [H[0], ...ROW],
        [H[1], ...col("m", f.n)], [H[2], ...col("V", f.n)],
        [H[3], ...col("i", (i) => L[i])], [H[4], ...col("d", f.n)],
        [H[5], ...col("G", f.n)], [H[6], ...col("g", f.n)],
      ]));
      return s;
    },
    scenarios: [
      {}, // 1: öğrenci
      { // 2: fizik kulübü
        text: T(
          "Bir fizik kulübü üyeleri, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu araştırmak için türdeş cisimleri dinamometreye asıp önce havada, sonra bir sıvının içine tamamen daldırarak ölçüm yapıyor. Üç deneyin verileri tabloda verilmiştir. Buna göre,",
          "To investigate which variables the buoyant force depends on, members of a physics club hang uniform objects from a spring balance and take readings first in air and then with the object fully immersed in a liquid. The data from three experiments are given in the table. Accordingly,",
          "Um zu untersuchen, wovon die Auftriebskraft abhängt, hängen Mitglieder eines Physikclubs homogene Körper an einen Kraftmesser und messen zuerst in Luft und dann bei vollständigem Eintauchen in eine Flüssigkeit. Die Daten dreier Versuche stehen in der Tabelle."),
      },
      { // 3: öğretmen
        text: T(
          "Bir fizik öğretmeni, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu göstermek için türdeş cisimleri dinamometreye asıp sınıfta önce havada, sonra bir sıvının içine tamamen daldırarak ölçüm yapıyor. Üç deneyin verileri tabloda verilmiştir. Buna göre,",
          "To show which variables the buoyant force depends on, a physics teacher hangs uniform objects from a spring balance in class and takes readings first in air and then with the object fully immersed in a liquid. The data from three experiments are given in the table. Accordingly,",
          "Um zu zeigen, wovon die Auftriebskraft abhängt, hängt eine Physiklehrerin im Unterricht homogene Körper an einen Kraftmesser und misst zuerst in Luft und dann bei vollständigem Eintauchen in eine Flüssigkeit. Die Daten dreier Versuche stehen in der Tabelle."),
      },
      { // 4: mühendis
        text: T(
          "Bir deniz mühendisi, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu denemek için model gövdeleri dinamometreye asıp önce havada, sonra bir sıvının içine tamamen daldırarak ölçüm yapıyor. Üç deneyin verileri tabloda verilmiştir. Buna göre,",
          "To test which variables the buoyant force depends on, a marine engineer hangs model hulls from a spring balance and takes readings first in air and then with the hull fully immersed in a liquid. The data from three experiments are given in the table. Accordingly,",
          "Um zu testen, wovon die Auftriebskraft abhängt, hängt ein Schiffbauingenieur Modellrümpfe an einen Kraftmesser und misst zuerst in Luft und dann bei vollständigem Eintauchen in eine Flüssigkeit. Die Daten dreier Versuche stehen in der Tabelle."),
      },
      { // 5: dalgıç eğitmeni
        text: T(
          "Bir dalış eğitmeni, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu anlatmak için türdeş ağırlıkları dinamometreye asıp önce havada, sonra bir sıvının içine tamamen daldırarak ölçüm yapıyor. Üç deneyin verileri tabloda verilmiştir. Buna göre,",
          "To explain which variables the buoyant force depends on, a diving instructor hangs uniform weights from a spring balance and takes readings first in air and then with the weight fully immersed in a liquid. The data from three experiments are given in the table. Accordingly,",
          "Um zu erklären, wovon die Auftriebskraft abhängt, hängt ein Tauchlehrer homogene Gewichte an einen Kraftmesser und misst zuerst in Luft und dann bei vollständigem Eintauchen in eine Flüssigkeit. Die Daten dreier Versuche stehen in der Tabelle."),
      },
    ],
  });

  // ---------- 4) Aynı cisim dört sıvıda: kaldırma kuvvetlerinin sıralanması (FİZ.9.3.5) ----------
  // Yüzen/askıda cisimde F = G; batan cisimde F = V · d_sıvı · g < G.
  // Yanılgılar: kaldırma kuvveti her zaman sıvının özkütlesiyle artar; batan hacim büyükse kuvvet büyüktür.
  // Cisim en az iki sıvıda yüzer (yüzdüğü sıvılarda kuvvetler eşittir); böylece "özkütle sırası" yanılgısı doğruyla çakışmaz.
  const DS = [0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.5];
  const L4 = ["K", "L", "M", "N"];
  const sum4 = (fn) => L4.map(fn).join(" + ");
  add({
    id: "fiz9-kaldirma-ayni-cisim-dort-sivi-siralama", level: 2,
    vars: {
      m: { values: [60, 80, 90, 105, 120, 150, 180, 220] },
      V: { values: [100, 120, 150, 200] },
      dK: { values: DS }, dL: { values: DS }, dM: { values: DS }, dN: { values: DS },
      dc: "m / V",
      FK: "min(m, V * dK)", FL: "min(m, V * dL)", FM: "min(m, V * dM)", FN: "min(m, V * dN)",   // gram-kuvvet
      bK: "min(V, m / dK)", bL: "min(V, m / dL)", bM: "min(V, m / dM)", bN: "min(V, m / dN)",   // batan hacim
      nf: sum4((x) => `(d${x} > dc)`),
    },
    where: [
      "dK != dL", "dK != dM", "dK != dN", "dL != dM", "dL != dN", "dM != dN",
      ...L4.map((x) => `abs(dc - d${x}) > 0.01`),
      "nf >= 2", "nf <= 3", "dc >= 0.5", "dc <= 1.4",
    ],
    items: { K: "FK", L: "FL", M: "FM", N: "FN" },
    lures: [{ K: "dK", L: "dL", M: "dM", N: "dN" }, { K: "bK", L: "bL", M: "bM", N: "bN" }],
    symbol: "F",
    text: T(
      "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir cisim, sırasıyla özkütleleri {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N kaplarına ayrı ayrı bırakılıyor. Cisim her kapta dengeye geldiğinde ona etki eden kaldırma kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> ve F<sub>N</sub> arasındaki ilişki nedir? (Kaplar, cismin tamamen batabileceği kadar derindir.)",
      "A uniform object of mass {m} g and volume {V} cm³ is placed, one at a time, into deep containers K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³ respectively. How are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> and F<sub>N</sub> of the buoyant forces on the object related once it is in equilibrium in each container? (The containers are deep enough for the object to be fully submerged.)",
      "Ein homogener Körper der Masse {m} g und mit dem Volumen {V} cm³ wird nacheinander in die tiefen Gefäße K, L, M und N gegeben, die Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ enthalten. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> und F<sub>N</sub> der Auftriebskräfte auf den Körper, wenn er in jedem Gefäß im Gleichgewicht ist? (Die Gefäße sind tief genug, dass der Körper ganz untertauchen kann.)",
    ),
    scenarios: [
      {}, // 1: türdeş cisim
      { // 2: plastik top
        text: T(
          "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir plastik top, sırasıyla özkütleleri {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N kaplarına ayrı ayrı bırakılıyor. Top her kapta dengeye geldiğinde ona etki eden kaldırma kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> ve F<sub>N</sub> arasındaki ilişki nedir? (Kaplar, topun tamamen batabileceği kadar derindir.)",
          "A uniform plastic ball of mass {m} g and volume {V} cm³ is released separately into deep containers K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³. When the ball has settled in each container, how are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> and F<sub>N</sub> of the buoyant forces on it related? (The containers are deep enough for the ball to submerge completely.)",
          "Ein homogener Plastikball der Masse {m} g und des Volumens {V} cm³ wird nacheinander in tiefe Gefäße K, L, M und N mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ gegeben. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> und F<sub>N</sub> der Auftriebskräfte, wenn der Ball in jedem Gefäß zur Ruhe gekommen ist? (Die Gefäße sind tief genug, damit der Ball ganz untertauchen kann.)"),
      },
      { // 3: ahşap blok
        text: T(
          "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir ahşap blok, sırasıyla özkütleleri {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N tanklarına ayrı ayrı bırakılıyor. Blok her tankta dengeye geldiğinde ona etki eden kaldırma kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> ve F<sub>N</sub> arasındaki ilişki nedir? (Tanklar, bloğun tamamen batabileceği kadar derindir.)",
          "A uniform wooden block of mass {m} g and volume {V} cm³ is released separately into deep tanks K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³. When the block has settled in each tank, how are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> and F<sub>N</sub> of the buoyant forces on it related? (The tanks are deep enough for the block to submerge completely.)",
          "Ein homogener Holzblock der Masse {m} g und des Volumens {V} cm³ wird nacheinander in tiefe Tanks K, L, M und N mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ gegeben. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> und F<sub>N</sub> der Auftriebskräfte, wenn der Block in jedem Tank zur Ruhe gekommen ist? (Die Tanks sind tief genug, damit der Block ganz untertauchen kann.)"),
      },
      { // 4: şamandıra
        text: T(
          "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir model şamandıra, sırasıyla özkütleleri {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N havuzlarına ayrı ayrı bırakılıyor. Şamandıra her havuzda dengeye geldiğinde ona etki eden kaldırma kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> ve F<sub>N</sub> arasındaki ilişki nedir? (Havuzlar, şamandıranın tamamen batabileceği kadar derindir.)",
          "A uniform model buoy of mass {m} g and volume {V} cm³ is released separately into deep pools K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³. When the buoy has settled in each pool, how are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> and F<sub>N</sub> of the buoyant forces on it related? (The pools are deep enough for the buoy to submerge completely.)",
          "Eine homogene Modellboje der Masse {m} g und des Volumens {V} cm³ wird nacheinander in tiefe Becken K, L, M und N mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ gegeben. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> und F<sub>N</sub> der Auftriebskräfte, wenn die Boje in jedem Becken zur Ruhe gekommen ist? (Die Becken sind tief genug, damit die Boje ganz untertauchen kann.)"),
      },
      { // 5: mantar / yumurta
        text: T(
          "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir deney cismi, bir mutfak laboratuvarında sırasıyla özkütleleri {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N sürahilerine ayrı ayrı bırakılıyor. Cisim her sürahide dengeye geldiğinde ona etki eden kaldırma kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> ve F<sub>N</sub> arasındaki ilişki nedir? (Sürahiler, cismin tamamen batabileceği kadar derindir.)",
          "In a kitchen lab, a uniform test object of mass {m} g and volume {V} cm³ is released separately into deep jugs K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³. When the object has settled in each jug, how are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> and F<sub>N</sub> of the buoyant forces on it related? (The jugs are deep enough for the object to submerge completely.)",
          "In einem Küchenlabor wird ein homogener Probekörper der Masse {m} g und des Volumens {V} cm³ nacheinander in tiefe Krüge K, L, M und N mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ gegeben. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> und F<sub>N</sub> der Auftriebskräfte, wenn der Körper in jedem Krug zur Ruhe gekommen ist? (Die Krüge sind tief genug, damit der Körper ganz untertauchen kann.)"),
      },
    ],
  });

  // ---------- 5) Yazılı: nehirde duba (MEB yazılı biçimi, kısmi puanlı, FİZ.9.3.6) ----------
  QB.add({
    id: "yazili-kaldirma-duba",
    subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    outcome: "FİZ.9.3.6",
    vars: {
      a: { values: [10, 12, 15, 16, 20] },
      b: { values: [4, 5, 6] },
      H: { values: [2, 2.5, 3] },
      M: { values: [24, 30, 36, 40, 48, 60] },              // boş duba (ton)
      mc: { values: [20, 30, 40, 50, 60, 80, 100] },        // yük (ton)
      Ab: "a * b",
      h0: "M / Ab",                                         // boş hâlde batma derinliği (m)
      F: "(M + mc) * 1000 * 10 / 1000",                     // yüklüyken alt yüzeydeki basınç kuvveti (kN)
      h1: "(M + mc) / Ab",
      mx: "Ab * (H - 0.5) - M",                             // 0,5 m borda kalacak biçimde en büyük yük (ton)
    },
    where: [isInt("h0 * 100"), isInt("mx"), "h1 <= H - 0.5", "mx > mc"],
    text: T(
      "Bir nehirde yük taşımak için kullanılan dikdörtgenler prizması biçimindeki çelik bir dubanın taban boyutları {a} m × {b} m, yüksekliği {H} m'dir. Boş dubanın kütlesi {M} tondur. Duba suda dik ve yatay olarak yüzmektedir. (d<sub>nehir</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
      "A steel pontoon shaped like a rectangular box, used for carrying cargo on a river, has a base of {a} m × {b} m and a height of {H} m. The empty pontoon has a mass of {M} tonnes. It floats upright and level in the water. (ρ<sub>river</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
      "Ein quaderförmiger Stahlponton für den Gütertransport auf einem Fluss hat eine Grundfläche von {a} m × {b} m und eine Höhe von {H} m. Der leere Ponton hat die Masse {M} t. Er schwimmt aufrecht und waagerecht im Wasser. (ρ<sub>Fluss</sub> = 1000 kg/m³, g = 10 m/s², 1 t = 1000 kg; den Luftdruck nicht berücksichtigen.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "m", answer: "h0", decimals: 2,
        text: T("Boş duba suya kaç m batar?", "How deep, in m, does the empty pontoon sink into the water?", "Wie tief (in m) taucht der leere Ponton ins Wasser ein?"),
        partial: [{ points: 1, text: T("Yüzme koşulunu yazar: kaldırma kuvveti = ağırlık (V<sub>batan</sub> · d · g = m · g).",
          "Writes the floating condition: buoyant force = weight (V<sub>sub</sub> · ρ · g = m · g).",
          "Schreibt die Schwimmbedingung: Auftriebskraft = Gewichtskraft (V<sub>eingetaucht</sub> · ρ · g = m · g).") }],
        solution: T("Yüzen cisimde F<sub>k</sub> = G: {a} · {b} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.",
          "For a floating body F<sub>b</sub> = G: {a} · {b} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.",
          "Für einen schwimmenden Körper gilt F<sub>A</sub> = G: {a} · {b} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m."),
      },
      {
        kind: "number", points: 3, unit: "kN", answer: "F", decimals: 0,
        text: T("Dubaya {mc} ton yük konuyor. Bu durumda suyun dubanın alt (taban) yüzeyine uyguladığı basınç kuvveti kaç kN'dur?",
          "{mc} tonnes of cargo are loaded onto the pontoon. What force, in kN, does the water pressure then exert on the bottom face of the pontoon?",
          "Der Ponton wird mit {mc} t Ladung beladen. Welche Kraft in kN übt der Wasserdruck dann auf die Bodenfläche des Pontons aus?"),
        partial: [{ points: 1, text: T("Yüklü dubanın batma derinliğini bulur: h = {=M+mc} / {Ab} = {h1:2} m.",
          "Finds the draught of the loaded pontoon: h = {=M+mc} / {Ab} = {h1:2} m.",
          "Bestimmt die Eintauchtiefe des beladenen Pontons: h = {=M+mc} / {Ab} = {h1:2} m.") }],
        solution: T("Batma derinliği h = ({M} + {mc}) / {Ab} = {h1:2} m. Tabandaki basınç P = h · d · g = {=h1*10000:0} Pa; kuvvet F = P · A = {=h1*10000:0} · {Ab} = {=F*1000:0} N = {F} kN. Yan yüzeylerdeki kuvvetler birbirini götürdüğünden bu kuvvet kaldırma kuvvetine, yani toplam ağırlığa ({=M+mc} t · 10 = {F} kN) eşittir.",
          "Draught h = ({M} + {mc}) / {Ab} = {h1:2} m. Pressure on the bottom P = h · ρ · g = {=h1*10000:0} Pa; force F = P · A = {=h1*10000:0} · {Ab} = {=F*1000:0} N = {F} kN. The forces on the side faces cancel, so this force is the buoyant force and equals the total weight ({=M+mc} t · 10 = {F} kN).",
          "Eintauchtiefe h = ({M} + {mc}) / {Ab} = {h1:2} m. Druck am Boden p = h · ρ · g = {=h1*10000:0} Pa; Kraft F = p · A = {=h1*10000:0} · {Ab} = {=F*1000:0} N = {F} kN. Die Kräfte auf die Seitenflächen heben sich auf; diese Kraft ist also die Auftriebskraft und gleich der gesamten Gewichtskraft ({=M+mc} t · 10 = {F} kN)."),
      },
      {
        kind: "number", points: 3, unit: T("ton", "t", "t"), answer: "mx", decimals: 0,
        text: T("Güvenlik için dubanın su üstünde kalan yüksekliği en az 0,5 m olmalıdır. Duba en çok kaç ton yük taşıyabilir?",
          "For safety, at least 0.5 m of the pontoon's height must stay above the water. What is the largest load, in tonnes, the pontoon can carry?",
          "Aus Sicherheitsgründen müssen mindestens 0,5 m der Pontonhöhe über dem Wasser bleiben. Wie viele Tonnen Ladung kann der Ponton höchstens tragen?"),
        partial: [{ points: 1, text: T("En büyük batma derinliğini {H} − 0,5 = {=H-0.5} m olarak alır.",
          "Takes the largest draught as {H} − 0.5 = {=H-0.5} m.",
          "Setzt die größte Eintauchtiefe zu {H} − 0,5 = {=H-0.5} m an.") }],
        solution: T("En büyük batan hacim: {Ab} · {=H-0.5} = {=Ab*(H-0.5)} m³ → en büyük kaldırma kuvveti {=Ab*(H-0.5)} t'luk kütlenin ağırlığını dengeler. Yük: {=Ab*(H-0.5)} − {M} = {mx} ton.",
          "Largest submerged volume: {Ab} · {=H-0.5} = {=Ab*(H-0.5)} m³ → the largest buoyant force balances the weight of {=Ab*(H-0.5)} t. Load: {=Ab*(H-0.5)} − {M} = {mx} t.",
          "Größtes eingetauchtes Volumen: {Ab} · {=H-0.5} = {=Ab*(H-0.5)} m³ → die größte Auftriebskraft trägt die Gewichtskraft von {=Ab*(H-0.5)} t. Ladung: {=Ab*(H-0.5)} − {M} = {mx} t."),
      },
      {
        kind: "select", points: 2,
        text: T("Yüklü duba, nehrin döküldüğü denize (d<sub>deniz</sub> = 1025 kg/m³) geçiyor. Dubanın batma derinliği nasıl değişir?",
          "The loaded pontoon moves from the river into the sea (ρ<sub>sea</sub> = 1025 kg/m³). How does its draught change?",
          "Der beladene Ponton fährt vom Fluss ins Meer (ρ<sub>Meer</sub> = 1025 kg/m³). Wie ändert sich seine Eintauchtiefe?"),
        change: { before: "h1", after: "(M + mc) / Ab / 1.025" },
        solution: T("Duba yine yüzer; kaldırma kuvveti ağırlığa eşit kalır. Sıvının özkütlesi büyüdüğü için aynı kuvvet daha küçük batan hacimle sağlanır: h = {h1:2} / 1,025 ≈ {=h1/1.025:2} m. Batma derinliği azalır.",
          "The pontoon still floats; the buoyant force still equals the weight. Since the liquid is denser, the same force needs a smaller submerged volume: h = {h1:2} / 1.025 ≈ {=h1/1.025:2} m. The draught decreases.",
          "Der Ponton schwimmt weiter; die Auftriebskraft bleibt gleich der Gewichtskraft. Weil die Flüssigkeit dichter ist, genügt ein kleineres eingetauchtes Volumen: h = {h1:2} / 1,025 ≈ {=h1/1.025:2} m. Die Eintauchtiefe nimmt ab."),
      },
      {
        kind: "text", points: 3,
        text: T("Kaldırma kuvvetinin dubanın yüzeylerine etki eden sıvı basınç kuvvetlerinden nasıl oluştuğunu açıklayınız. Duba yüklendikçe kaldırma kuvvetinin neden arttığını bu açıklamayla ilişkilendiriniz.",
          "Explain how the buoyant force arises from the liquid pressure forces on the faces of the pontoon. Relate this to why the buoyant force increases as the pontoon is loaded.",
          "Erkläre, wie die Auftriebskraft aus den Druckkräften der Flüssigkeit auf die Flächen des Pontons entsteht. Begründe damit, warum die Auftriebskraft beim Beladen zunimmt."),
        model: T("Sıvı basıncı derinlikle artar ve yüzeylere dik etki eder. Dubanın karşılıklı yan yüzeylerine aynı derinliklerde eşit ve zıt yönlü kuvvetler etki ettiği için bunlar birbirini götürür. Üst yüzey suyun dışında olduğundan suyun uyguladığı net kuvvet, alt yüzeye etki eden yukarı yönlü basınç kuvvetidir: F = h · d · g · A; bu kuvvet kaldırma kuvvetidir. Duba yüklendikçe daha çok batar, alt yüzeyin derinliği h artar; alt yüzeydeki basınç ve dolayısıyla kaldırma kuvveti artar ve yeni ağırlığı dengeler (boşken {h0:2} m, {mc} ton yükle {h1:2} m).",
          "Liquid pressure increases with depth and acts perpendicular to surfaces. The forces on opposite side faces of the pontoon are equal and opposite at the same depths, so they cancel. Since the top face is out of the water, the net force of the water is the upward pressure force on the bottom face: F = h · ρ · g · A; this is the buoyant force. As the pontoon is loaded it sinks deeper, the depth h of the bottom face increases, so the pressure on the bottom and hence the buoyant force increase and balance the new weight (empty {h0:2} m, with {mc} t of cargo {h1:2} m).",
          "Der Flüssigkeitsdruck nimmt mit der Tiefe zu und wirkt senkrecht auf Flächen. Auf gegenüberliegende Seitenflächen wirken in gleicher Tiefe gleich große, entgegengesetzte Kräfte; sie heben sich auf. Da die Oberseite außerhalb des Wassers liegt, ist die resultierende Kraft des Wassers die nach oben gerichtete Druckkraft auf die Bodenfläche: F = h · ρ · g · A; das ist die Auftriebskraft. Beim Beladen sinkt der Ponton tiefer, die Tiefe h der Bodenfläche wächst; damit wachsen der Druck am Boden und die Auftriebskraft und gleichen die neue Gewichtskraft aus (leer {h0:2} m, mit {mc} t Ladung {h1:2} m)."),
        rubric: [
          { points: 1, text: T("Yan yüzeylerdeki basınç kuvvetlerinin birbirini götürdüğünü belirtir.",
            "States that the pressure forces on the side faces cancel.",
            "Gibt an, dass sich die Druckkräfte auf die Seitenflächen aufheben.") },
          { points: 1, text: T("Kaldırma kuvvetini alt yüzeydeki (alt ve üst yüzeyler arasındaki) basınç kuvveti farkıyla açıklar.",
            "Explains the buoyant force as the pressure force on the bottom face (the difference between bottom and top).",
            "Erklärt die Auftriebskraft als Druckkraft auf die Bodenfläche (Differenz zwischen unten und oben).") },
          { points: 1, text: T("Yüklendikçe derinliğin, dolayısıyla basıncın ve kaldırma kuvvetinin arttığını ilişkilendirir.",
            "Links loading to greater depth, hence greater pressure and buoyant force.",
            "Verknüpft Beladung mit größerer Tiefe, also größerem Druck und größerer Auftriebskraft.") },
        ],
      },
    ],
    scenarios: [
      {}, // 1: nehir dubası
      { // 2: liman
        text: T(
          "Bir limanda konteyner taşımak için kullanılan dikdörtgenler prizması biçimindeki çelik bir dubanın taban boyutları {a} m × {b} m, yüksekliği {H} m'dir. Boş dubanın kütlesi {M} tondur. Duba suda dik ve yatay olarak yüzmektedir. (d<sub>nehir</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A rectangular steel pontoon used to carry containers in a harbour has a base of {a} m × {b} m and a height of {H} m. The empty pontoon has a mass of {M} tonnes. The pontoon floats upright and level in the water. (ρ<sub>river</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
          "Ein quaderförmiger Stahlponton zum Containertransport in einem Hafen hat eine Grundfläche von {a} m × {b} m und eine Höhe von {H} m. Der leere Ponton hat eine Masse von {M} Tonnen. Der Ponton schwimmt aufrecht und waagerecht im Wasser. (ρ<sub>Fluss</sub> = 1000 kg/m³, g = 10 m/s², 1 Tonne = 1000 kg; Luftdruck unberücksichtigt.) Beantworte die folgenden Fragen."),
      },
      { // 3: baraj gölü inşaat
        text: T(
          "Bir baraj gölünde inşaat malzemesi taşımak için kullanılan dikdörtgenler prizması biçimindeki çelik bir dubanın taban boyutları {a} m × {b} m, yüksekliği {H} m'dir. Boş dubanın kütlesi {M} tondur. Duba suda dik ve yatay olarak yüzmektedir. (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A rectangular steel pontoon used to carry building material on a reservoir has a base of {a} m × {b} m and a height of {H} m. The empty pontoon has a mass of {M} tonnes. The pontoon floats upright and level in the water. (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
          "Ein quaderförmiger Stahlponton zum Transport von Baumaterial auf einem Stausee hat eine Grundfläche von {a} m × {b} m und eine Höhe von {H} m. Der leere Ponton hat eine Masse von {M} Tonnen. Der Ponton schwimmt aufrecht und waagerecht im Wasser. (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s², 1 Tonne = 1000 kg; Luftdruck unberücksichtigt.) Beantworte die folgenden Fragen."),
      },
      { // 4: kanal / sanayi
        text: T(
          "Bir kanalda fabrika ürünlerini taşımak için kullanılan dikdörtgenler prizması biçimindeki çelik bir dubanın taban boyutları {a} m × {b} m, yüksekliği {H} m'dir. Boş dubanın kütlesi {M} tondur. Duba suda dik ve yatay olarak yüzmektedir. (d<sub>kanal suyu</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A rectangular steel pontoon used to carry factory goods on a canal has a base of {a} m × {b} m and a height of {H} m. The empty pontoon has a mass of {M} tonnes. The pontoon floats upright and level in the water. (ρ<sub>canal water</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
          "Ein quaderförmiger Stahlponton zum Transport von Fabrikwaren auf einem Kanal hat eine Grundfläche von {a} m × {b} m und eine Höhe von {H} m. Der leere Ponton hat eine Masse von {M} Tonnen. Der Ponton schwimmt aufrecht und waagerecht im Wasser. (ρ<sub>Kanalwasser</sub> = 1000 kg/m³, g = 10 m/s², 1 Tonne = 1000 kg; Luftdruck unberücksichtigt.) Beantworte die folgenden Fragen."),
      },
      { // 5: köprü yapımı
        text: T(
          "Bir köprü inşaatında vinç taşımak için kullanılan dikdörtgenler prizması biçimindeki çelik bir dubanın taban boyutları {a} m × {b} m, yüksekliği {H} m'dir. Boş dubanın kütlesi {M} tondur. Duba suda dik ve yatay olarak yüzmektedir. (d<sub>nehir</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A rectangular steel pontoon used to carry a crane at a bridge construction site has a base of {a} m × {b} m and a height of {H} m. The empty pontoon has a mass of {M} tonnes. The pontoon floats upright and level in the water. (ρ<sub>river</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
          "Ein quaderförmiger Stahlponton zum Transport eines Krans auf einer Brückenbaustelle hat eine Grundfläche von {a} m × {b} m und eine Höhe von {H} m. Der leere Ponton hat eine Masse von {M} Tonnen. Der Ponton schwimmt aufrecht und waagerecht im Wasser. (ρ<sub>Fluss</sub> = 1000 kg/m³, g = 10 m/s², 1 Tonne = 1000 kg; Luftdruck unberücksichtigt.) Beantworte die folgenden Fragen."),
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-kaldirma-sal-kisi-sayisi": {
      tr: [
        "Salın hacmi: V = {N} · {Vl} = {V} m³. Salın kütlesi: m<sub>sal</sub> = V · d<sub>tahta</sub> = {V} · {dw} = {ms} kg.",
        "Sal en çok tamamen batana kadar yük alabilir. Bu durumda kaldırma kuvveti F<sub>k</sub> = V · d<sub>su</sub> · g = {V} · 1000 · 10 = {=V*10000} N; yani en çok {=V*1000} kg'lık toplam kütleyi taşır.",
        "Sal ve kamp malzemesi dışında kalan pay: {=V*1000} − {ms} − {mx} = {=V*1000-ms-mx} kg.",
        "Kişi sayısı: {=V*1000-ms-mx} / {mp} ≈ {r:2}. Kişi sayısı tam sayı olmalı ve sınırı aşmamalı; bir kişi daha binerse sal batar. En çok {n} kişi binebilir.",
        "(Sık hatalar: salın kendi ağırlığını ya da kamp malzemesini unutmak; sonucu yukarı yuvarlamak; kaldırma kuvveti yerine tahtanın kütlesini kullanmak.)",
      ],
      en: [
        "Volume of the raft: V = {N} · {Vl} = {V} m³. Mass of the raft: m<sub>raft</sub> = V · ρ<sub>wood</sub> = {V} · {dw} = {ms} kg.",
        "The raft can take load at most until it is completely submerged. Then the buoyant force is F<sub>b</sub> = V · ρ<sub>water</sub> · g = {V} · 1000 · 10 = {=V*10000} N, so it can carry a total mass of at most {=V*1000} kg.",
        "What is left after the raft and the supplies: {=V*1000} − {ms} − {mx} = {=V*1000-ms-mx} kg.",
        "Number of people: {=V*1000-ms-mx} / {mp} ≈ {r:2}. It must be a whole number not exceeding this limit; one more person would sink the raft. At most {n} people can board.",
        "(Common mistakes: forgetting the raft's own weight or the supplies; rounding up; using the mass of the wood instead of the buoyant force.)",
      ],
      de: [
        "Volumen des Floßes: V = {N} · {Vl} = {V} m³. Masse des Floßes: m<sub>Floß</sub> = V · ρ<sub>Holz</sub> = {V} · {dw} = {ms} kg.",
        "Das Floß kann höchstens so lange beladen werden, bis es ganz eingetaucht ist. Dann ist die Auftriebskraft F<sub>A</sub> = V · ρ<sub>Wasser</sub> · g = {V} · 1000 · 10 = {=V*10000} N; es trägt also höchstens {=V*1000} kg Gesamtmasse.",
        "Nach Abzug von Floß und Ausrüstung bleiben: {=V*1000} − {ms} − {mx} = {=V*1000-ms-mx} kg.",
        "Personenzahl: {=V*1000-ms-mx} / {mp} ≈ {r:2}. Sie muss ganzzahlig sein und darf die Grenze nicht überschreiten; eine weitere Person würde das Floß versenken. Höchstens {n} Personen.",
        "(Häufige Fehler: das Eigengewicht des Floßes oder die Ausrüstung vergessen; aufrunden; statt der Auftriebskraft die Masse des Holzes verwenden.)",
      ],
    },
    "fiz9-kaldirma-basinc-farki-blok": {
      tr: [
        "Yan yüzeylere aynı derinliklerde eşit ve zıt yönlü basınç kuvvetleri etki eder; bunlar birbirini götürür.",
        "Üst yüzeye aşağı yönlü F<sub>1</sub> = P<sub>1</sub> · A, alt yüzeye yukarı yönlü F<sub>2</sub> = P<sub>2</sub> · A kuvveti etki eder. A = {A} cm² = {=A/10000} m².",
        "F<sub>1</sub> = {P1} · {=A/10000} = {d3:1} N, F<sub>2</sub> = {P2} · {=A/10000} = {d1:1} N.",
        "Kaldırma kuvveti, sıvının uyguladığı net (yukarı yönlü) kuvvettir: F<sub>k</sub> = F<sub>2</sub> − F<sub>1</sub> = (P<sub>2</sub> − P<sub>1</sub>) · A = {=P2-P1} · {=A/10000} = {F:1} N.",
        "(Sık hatalar: yalnız alt yüzeydeki kuvveti almak; iki kuvveti toplamak; cm²'yi m²'ye 100 ile çevirmek.)",
      ],
      en: [
        "On the side faces, equal and opposite pressure forces act at the same depths; they cancel.",
        "A downward force F<sub>1</sub> = P<sub>1</sub> · A acts on the top face and an upward force F<sub>2</sub> = P<sub>2</sub> · A on the bottom face. A = {A} cm² = {=A/10000} m².",
        "F<sub>1</sub> = {P1} · {=A/10000} = {d3:1} N, F<sub>2</sub> = {P2} · {=A/10000} = {d1:1} N.",
        "The buoyant force is the net (upward) force of the liquid: F<sub>b</sub> = F<sub>2</sub> − F<sub>1</sub> = (P<sub>2</sub> − P<sub>1</sub>) · A = {=P2-P1} · {=A/10000} = {F:1} N.",
        "(Common mistakes: taking only the force on the bottom face; adding the two forces; converting cm² to m² with a factor of 100.)",
      ],
      de: [
        "Auf die Seitenflächen wirken in gleicher Tiefe gleich große, entgegengesetzte Druckkräfte; sie heben sich auf.",
        "Auf die Oberseite wirkt nach unten F<sub>1</sub> = p<sub>1</sub> · A, auf die Unterseite nach oben F<sub>2</sub> = p<sub>2</sub> · A. A = {A} cm² = {=A/10000} m².",
        "F<sub>1</sub> = {P1} · {=A/10000} = {d3:1} N, F<sub>2</sub> = {P2} · {=A/10000} = {d1:1} N.",
        "Die Auftriebskraft ist die resultierende (nach oben gerichtete) Kraft der Flüssigkeit: F<sub>A</sub> = F<sub>2</sub> − F<sub>1</sub> = (p<sub>2</sub> − p<sub>1</sub>) · A = {=P2-P1} · {=A/10000} = {F:1} N.",
        "(Häufige Fehler: nur die Kraft auf die Unterseite nehmen; beide Kräfte addieren; cm² mit dem Faktor 100 in m² umrechnen.)",
      ],
    },
    "fiz9-kaldirma-deney-degisken-yargi": {
      tr: [
        "Bir değişkenin etkisini test etmek için yalnız o değişkenin farklı, diğer değişkenlerin (kontrol değişkenleri) aynı olduğu iki deney karşılaştırılmalıdır. Kaldırma kuvveti, havadaki ve sıvıdaki dinamometre değerlerinin farkıdır: F<sub>K</sub> = {GK} − {gK} = {FK} N, F<sub>L</sub> = {GL} − {gL} = {FL} N, F<sub>M</sub> = {GM} − {gM} = {FM} N.",
        "I. K ve L deneylerinde farklı olan değişken sayısı {=" + neq("K", "L") + "}. " + "{if:s1|Yalnız istenen değişken farklı; karşılaştırma uygundur|İstenen değişkenin yanında başka değişken(ler) de farklı; kuvvetteki değişimin nedeni ayırt edilemez}" + " → I. yargı {if:s1|doğru|yanlış}.",
        "II. {if:q|L|K} ve M deneylerinde farklı olan değişken sayısı {=" + neq("P", "M") + "}. " + "{if:s2|Yalnız istenen değişken farklı; karşılaştırma uygundur|İstenen değişkenin yanında başka değişken(ler) de farklı; karşılaştırma uygun değildir}" + " → II. yargı {if:s2|doğru|yanlış}.",
        "III. M deneyinde kaldırma kuvveti {GM} − {gM} = {FM} N'dur; {gM} N dinamometrenin sıvıdaki değeridir (ağırlık − kaldırma kuvveti) → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "To test the effect of one variable, compare two experiments in which only that variable differs and all others (the control variables) are the same. The buoyant force is the difference between the spring-balance readings in air and in the liquid: F<sub>K</sub> = {GK} − {gK} = {FK} N, F<sub>L</sub> = {GL} − {gL} = {FL} N, F<sub>M</sub> = {GM} − {gM} = {FM} N.",
        "I. Number of variables that differ between K and L: {=" + neq("K", "L") + "}. " + "{if:s1|Only the variable in question differs; the comparison is valid|Besides the variable in question, other variable(s) also differ; the cause of a change in the force cannot be identified}" + " → statement I is {if:s1|true|false}.",
        "II. Number of variables that differ between {if:q|L|K} and M: {=" + neq("P", "M") + "}. " + "{if:s2|Only the variable in question differs; the comparison is valid|Besides the variable in question, other variable(s) also differ; the comparison is not valid}" + " → statement II is {if:s2|true|false}.",
        "III. In experiment M the buoyant force is {GM} − {gM} = {FM} N; {gM} N is the spring-balance reading in the liquid (weight − buoyant force) → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Um die Wirkung einer Variablen zu prüfen, vergleicht man zwei Versuche, in denen nur diese Variable verschieden ist und alle anderen (die Kontrollvariablen) gleich sind. Die Auftriebskraft ist die Differenz der Kraftmesserwerte in Luft und in der Flüssigkeit: F<sub>K</sub> = {GK} − {gK} = {FK} N, F<sub>L</sub> = {GL} − {gL} = {FL} N, F<sub>M</sub> = {GM} − {gM} = {FM} N.",
        "I. Anzahl der Variablen, die sich zwischen K und L unterscheiden: {=" + neq("K", "L") + "}. " + "{if:s1|Nur die betrachtete Variable ist verschieden; der Vergleich ist geeignet|Außer der betrachteten Variablen sind noch andere verschieden; die Ursache einer Kraftänderung lässt sich nicht zuordnen}" + " → Aussage I ist {if:s1|richtig|falsch}.",
        "II. Anzahl der Variablen, die sich zwischen {if:q|L|K} und M unterscheiden: {=" + neq("P", "M") + "}. " + "{if:s2|Nur die betrachtete Variable ist verschieden; der Vergleich ist geeignet|Außer der betrachteten Variablen sind noch andere verschieden; der Vergleich ist nicht geeignet}" + " → Aussage II ist {if:s2|richtig|falsch}.",
        "III. Im Versuch M ist die Auftriebskraft {GM} − {gM} = {FM} N; {gM} N ist der Kraftmesserwert in der Flüssigkeit (Gewichtskraft − Auftriebskraft) → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz9-kaldirma-ayni-cisim-dort-sivi-siralama": {
      tr: [
        "Cismin özkütlesi: d<sub>c</sub> = {m} / {V} = {dc:2} g/cm³. Özkütlesi cisminkinden büyük olan sıvıda cisim yüzer ve F<sub>k</sub> = G olur; küçük olan sıvıda batar ve F<sub>k</sub> = V · d<sub>sıvı</sub> · g < G olur.",
        "K ({dK} g/cm³): {if:dK > dc|yüzer → F<sub>K</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>K</sub> = {V} · {dK} = {FK} g'lık kütlenin ağırlığı}.",
        "L ({dL} g/cm³): {if:dL > dc|yüzer → F<sub>L</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>L</sub> = {V} · {dL} = {FL} g'lık kütlenin ağırlığı}.",
        "M ({dM} g/cm³): {if:dM > dc|yüzer → F<sub>M</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>M</sub> = {V} · {dM} = {FM} g'lık kütlenin ağırlığı}.",
        "N ({dN} g/cm³): {if:dN > dc|yüzer → F<sub>N</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>N</sub> = {V} · {dN} = {FN} g'lık kütlenin ağırlığı}.",
        "Yüzdüğü sıvılarda kaldırma kuvvetleri eşittir (ağırlığa eşit), sıvı ne kadar yoğun olursa olsun. (Sık hatalar: kaldırma kuvvetini her zaman sıvının özkütlesiyle artan sanmak; batan hacmi büyük olanın kuvvetini büyük sanmak.)",
      ],
      en: [
        "Density of the object: ρ<sub>o</sub> = {m} / {V} = {dc:2} g/cm³. In a liquid denser than the object it floats and F<sub>b</sub> = G; in a less dense liquid it sinks and F<sub>b</sub> = V · ρ<sub>liquid</sub> · g < G.",
        "K ({dK} g/cm³): {if:dK > dc|floats → F<sub>K</sub> = G (weight of {m} g)|sinks → F<sub>K</sub> = weight of {V} · {dK} = {FK} g}.",
        "L ({dL} g/cm³): {if:dL > dc|floats → F<sub>L</sub> = G (weight of {m} g)|sinks → F<sub>L</sub> = weight of {V} · {dL} = {FL} g}.",
        "M ({dM} g/cm³): {if:dM > dc|floats → F<sub>M</sub> = G (weight of {m} g)|sinks → F<sub>M</sub> = weight of {V} · {dM} = {FM} g}.",
        "N ({dN} g/cm³): {if:dN > dc|floats → F<sub>N</sub> = G (weight of {m} g)|sinks → F<sub>N</sub> = weight of {V} · {dN} = {FN} g}.",
        "In all liquids in which it floats the buoyant forces are equal (equal to the weight), however dense the liquid. (Common mistakes: thinking the buoyant force always increases with the liquid's density; thinking the larger submerged volume means the larger force.)",
      ],
      de: [
        "Dichte des Körpers: ρ<sub>K</sub> = {m} / {V} = {dc:2} g/cm³. In einer dichteren Flüssigkeit schwimmt er und F<sub>A</sub> = G; in einer weniger dichten sinkt er und F<sub>A</sub> = V · ρ<sub>Fl</sub> · g < G.",
        "K ({dK} g/cm³): {if:dK > dc|schwimmt → F<sub>K</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>K</sub> = Gewichtskraft von {V} · {dK} = {FK} g}.",
        "L ({dL} g/cm³): {if:dL > dc|schwimmt → F<sub>L</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>L</sub> = Gewichtskraft von {V} · {dL} = {FL} g}.",
        "M ({dM} g/cm³): {if:dM > dc|schwimmt → F<sub>M</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>M</sub> = Gewichtskraft von {V} · {dM} = {FM} g}.",
        "N ({dN} g/cm³): {if:dN > dc|schwimmt → F<sub>N</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>N</sub> = Gewichtskraft von {V} · {dN} = {FN} g}.",
        "In allen Flüssigkeiten, in denen er schwimmt, sind die Auftriebskräfte gleich (gleich der Gewichtskraft), egal wie dicht die Flüssigkeit ist. (Häufige Fehler: annehmen, die Auftriebskraft wachse immer mit der Dichte der Flüssigkeit; annehmen, größeres eingetauchtes Volumen bedeute größere Kraft.)",
      ],
    },
  });
})();
