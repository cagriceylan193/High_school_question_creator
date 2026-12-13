// FİZİK · enerji (sınıf alanı 9 = TYT bankası; Maarif 10, orta) — aile-42 (#72), YAZAR B.
//   ters sorular: güç–enerji–süre (enerji-guc-sure), kinetik enerji oranları (enerji-kinetik-oran), mekanik enerji toplamından h, v, m (enerji-mekanik-toplam).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42.js, YAZAR B bölümü) yeniden hesaplar. g = 10 N/kg.
(function () {
  "use strict";
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const DK = { tr: "dk", en: "min", de: "min" }, SA = { tr: "saat", en: "h", de: "h" };

  // ================= 1) enerji-guc-sure (orta): E = P·t ters ve birim dönüşümü =================
  {
    const { X, FC } = QB.ORTAK;
    const H = (a = "start") => ({ a, halo: true });
    const bilgi = (f, s, x, y, satirlar) => satirlar.forEach((t, i) => s.add(f.text(x, y + 24 * i, t, H())));
    QB.add({
      id: "fiz10-enerji-guc-sure-orta", subject: "fizik", topic: "enerji", grade: 9, level: 2,
      aile: "enerji-guc-sure", outcome: "FİZ.10.2.2", beceri: ["KB2.10"], celdiriciIsaret: true,
      unit: DK, decimals: 1,
      scenarios: [
        { // k1 su ısıtıcısı: gereken enerji (kJ) ve güç (W) → süre (dk)
          vars: { P: { values: [1500, 2000, 2400] }, t: { values: [2, 3, 4, 5] }, E: "P * t * 60 / 1000" },
          answer: "E * 1000 / (P * 60)", distractors: ["E * 1000 / P", "E * 60 / P", "P * 60 / (E * 1000)"],
          figure: (v, f) => {
            const s = f.svg(340, 160);
            s.add(f.rect(40, 132, 100, 10, "obj", 3), f.poly([[56, 130], [124, 130], [116, 54], [64, 54]]), f.rect(78, 46, 24, 8, "obj", 3),
              f.path("M 122 64 Q 150 70 146 98 Q 142 118 120 116"), f.poly([[64, 66], [40, 52], [36, 58], [62, 76]]),
              f.text(90, 154, FC(f, "su ısıtıcısı", "kettle", "Wasserkocher"), { cls: "mut" }));
            bilgi(f, s, 180, 60, ["P = " + f.n(v.P) + " W", FC(f, "gereken enerji: ", "energy needed: ", "benötigte Energie: ") + f.n(v.E) + " kJ"]);
            return s;
          },
          text: X((w) => w("Gücü {P} W olan bir su ısıtıcısı, içindeki suyu kaynatmak için suya {E} kJ enerji aktarmalıdır. Isıtıcının gücünün tamamının suya aktarıldığı kabul edilirse su kaç dakikada kaynar?",
            "A kettle with a power of {P} W has to transfer {E} kJ of energy to the water inside to bring it to the boil. Assuming all of the kettle's power goes into the water, how many minutes does it take to boil?",
            "Ein Wasserkocher mit der Leistung {P} W muss dem Wasser {E} kJ Energie zuführen, damit es kocht. Wenn die gesamte Leistung ins Wasser geht: Nach wie vielen Minuten kocht das Wasser?")),
          steps: X((w) => [
            w("Birimleri eşitle: E = {E} kJ = {=E*1000} J. P = E / t → t = E / P = {=E*1000} / {P} = {=E*1000/P} s.", "Make the units match: E = {E} kJ = {=E*1000} J. P = E / t → t = E / P = {=E*1000} / {P} = {=E*1000/P} s.", "Einheiten angleichen: E = {E} kJ = {=E*1000} J. P = E / t → t = E / P = {=E*1000} / {P} = {=E*1000/P} s."),
            w("1 dk = 60 s → t = {=E*1000/P} / 60 = {=E*1000/(P*60):1} dk.", "1 min = 60 s → t = {=E*1000/P} / 60 = {=E*1000/(P*60):1} min.", "1 min = 60 s → t = {=E*1000/P} / 60 = {=E*1000/(P*60):1} min.")]),
        },
        { // k2 telefon şarjı: batarya enerjisi (Wh) ve şarj gücü (W) → süre (dk)
          decimals: 0,
          vars: { E: { values: [12, 15, 18, 20] }, P: { values: [10, 15, 18, 20, 30] } },
          where: ["E / P >= 0.5", "E / P <= 2", ex("60 * E / P", 0)],
          answer: "60 * E / P", distractors: ["E / P", "60 * P / E", "3600 * E / P"],
          figure: (v, f) => {
            const s = f.svg(340, 160);
            s.add(f.rect(40, 24, 56, 108, "obj", 8), f.rect(46, 34, 44, 84, "thead", 3), f.line(68, 132, 68, 146), f.path("M 68 146 Q 70 156 120 150 L 150 150"),
              f.rect(150, 138, 28, 22, "obj", 3));
            bilgi(f, s, 190, 48, [FC(f, "batarya: ", "battery: ", "Akku: ") + "E = " + f.n(v.E) + " Wh", FC(f, "şarj gücü: ", "charging power: ", "Ladeleistung: ") + "P = " + f.n(v.P) + " W", FC(f, "boştan dolana", "empty to full", "leer bis voll")]);
            return s;
          },
          text: X((w) => w("Bir akıllı telefonun bataryası tam dolu iken {E} Wh (watt-saat) enerji depolar. Boş batarya, telefona ortalama {P} W güç aktaran bir şarj cihazıyla dolduruluyor. Batarya kaç dakikada dolar? (Kayıplar önemsiz)",
            "A smartphone battery stores {E} Wh (watt-hours) of energy when full. The empty battery is charged with a charger that delivers an average power of {P} W to the phone. How many minutes does it take to fill the battery? (Losses negligible)",
            "Ein Smartphone-Akku speichert voll geladen {E} Wh (Wattstunden) Energie. Der leere Akku wird mit einem Ladegerät geladen, das dem Telefon im Mittel {P} W zuführt. Nach wie vielen Minuten ist der Akku voll? (Verluste vernachlässigbar)")),
          steps: X((w) => [
            w("Wh, güç (W) × süre (saat) birimidir: t = E / P = {E} Wh / {P} W = {=E/P:3} saat.", "Wh is power (W) × time (hours): t = E / P = {E} Wh / {P} W = {=E/P:3} h.", "Wh ist Leistung (W) × Zeit (Stunden): t = E / P = {E} Wh / {P} W = {=E/P:3} h."),
            w("1 saat = 60 dk → t = {=E/P:3} · 60 = {=60*E/P:0} dk.", "1 h = 60 min → t = {=E/P:3} · 60 = {=60*E/P:0} min.", "1 h = 60 min → t = {=E/P:3} · 60 = {=60*E/P:0} min.")]),
        },
        { // k3 güneş paneli: günlük ihtiyaç (kWh) ve günlük güneşlenme (saat) → gereken panel gücü (W)
          unit: "W", decimals: 0,
          vars: { E: { values: [6, 8, 10, 12] }, tg: { values: [4, 5, 6] } },
          where: [ex("1000 * E / tg", 0)],
          answer: "1000 * E / tg", distractors: ["E / tg", "1000 * E * tg", "1000 * E / (tg * 60)", "1000 * tg / E"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yz = 150;
            s.add(f.ground(10, 330, yz), f.circle(34, 26, 12, "lamp"), f.poly([[40, 116], [120, 116], [150, 66], [70, 66]]), f.line(60, 91, 135, 91, "thin"),
              f.line(80, 66, 66, 116, "thin"), f.line(110, 66, 96, 116, "thin"), f.line(95, 116, 95, yz),
              f.poly([[200, yz], [200, 104], [236, 78], [272, 104], [272, yz]]), f.rect(226, 124, 20, 26, "obj"));
            bilgi(f, s, 182, 22, [FC(f, "günlük ihtiyaç: ", "daily need: ", "Tagesbedarf: ") + f.n(v.E) + " kWh", FC(f, "güneş: ", "sunshine: ", "Sonne: ") + f.n(v.tg) + FC(f, " saat/gün", " h/day", " h/Tag")]);
            return s;
          },
          text: X((w) => w("Bir evin günlük elektrik enerjisi ihtiyacı {E} kWh'tir. Çatıya kurulacak güneş panelleri, günde ortalama {tg} saat tam güçle çalışabiliyor. Bu ihtiyacı karşılamak için panellerin toplam gücü en az kaç W olmalıdır?",
            "A house needs {E} kWh of electrical energy per day. The solar panels to be installed on the roof can work at full power for an average of {tg} hours a day. What must the total power of the panels be, at least, to meet this need, in W?",
            "Ein Haus braucht täglich {E} kWh elektrische Energie. Die Solarmodule auf dem Dach können im Mittel {tg} Stunden am Tag mit voller Leistung arbeiten. Welche Gesamtleistung müssen die Module mindestens haben, in W?")),
          steps: X((w) => [
            w("P = E / t = {E} kWh / {tg} saat = {=E/tg:3} kW.", "P = E / t = {E} kWh / {tg} h = {=E/tg:3} kW.", "P = E / t = {E} kWh / {tg} h = {=E/tg:3} kW."),
            w("1 kW = 1000 W → P = {=1000*E/tg:0} W.", "1 kW = 1000 W → P = {=1000*E/tg:0} W.", "1 kW = 1000 W → P = {=1000*E/tg:0} W.")]),
        },
        { // k4 elektrikli otomobil: yüzde aralığında şarj → aktarılan enerji → süre (saat)
          unit: SA, decimals: 1,
          vars: { C: { values: [50, 60, 75] }, p1: { values: [10, 20, 30] }, p2: { values: [80, 90] }, P: { values: [7, 11, 22] } },
          where: [ex("C * (p2 - p1) / (100 * P)", 1), "C * (p2 - p1) / (100 * P) >= 1"],
          answer: "C * (p2 - p1) / (100 * P)", distractors: ["C / P", "C * p2 / (100 * P)", "C * (p2 - p1) / (100 * P) * 60", "C * (p2 - p1) / P"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yz = 130;
            s.add(f.ground(10, 330, yz), f.car(30, yz, 120), f.rect(196, 70, 30, 60, "obj", 4), f.rect(202, 78, 18, 10, "thead", 2), f.path("M 196 96 Q 170 96 152 116"),
              f.rect(30, 26, 80, 20, "obj", 2), f.rect(110, 31, 4, 10, "obj"), f.rect(30, 26, 0.8 * v.p1, 20, "liq"));
            s.add(f.text(70, 64, "%" + f.n(v.p1) + " → %" + f.n(v.p2), H("middle")));
            bilgi(f, s, 240, 40, ["C = " + f.n(v.C) + " kWh", "P = " + f.n(v.P) + " kW"]);
            return s;
          },
          text: X((w) => w("Batarya kapasitesi {C} kWh olan bir elektrikli otomobilin bataryası %{p1} doluyken, gücü {P} kW olan bir şarj ünitesine bağlanıyor. Batarya %{p2} doluluğa kaç saatte ulaşır? (Kayıplar önemsiz; şarj gücü sabit)",
            "An electric car with a battery capacity of {C} kWh is connected, at {p1} % charge, to a charging unit of power {P} kW. How many hours does it take for the battery to reach {p2} %? (Losses negligible; constant charging power)",
            "Ein Elektroauto mit {C} kWh Akkukapazität wird bei {p1} % Ladestand an eine Ladestation mit {P} kW angeschlossen. Nach wie vielen Stunden erreicht der Akku {p2} %? (Verluste vernachlässigbar; konstante Ladeleistung)")),
          steps: X((w) => [
            w("Aktarılacak enerji kapasitenin %({p2} − {p1}) = %{=p2-p1} kadarıdır: ΔE = {C} · {=p2-p1} / 100 = {=C*(p2-p1)/100:2} kWh.", "The energy to transfer is ({p2} − {p1}) % = {=p2-p1} % of the capacity: ΔE = {C} · {=p2-p1} / 100 = {=C*(p2-p1)/100:2} kWh.", "Zuzuführen sind ({p2} − {p1}) % = {=p2-p1} % der Kapazität: ΔE = {C} · {=p2-p1} / 100 = {=C*(p2-p1)/100:2} kWh."),
            w("t = ΔE / P = {=C*(p2-p1)/100:2} / {P} = {=C*(p2-p1)/(100*P):1} saat.", "t = ΔE / P = {=C*(p2-p1)/100:2} / {P} = {=C*(p2-p1)/(100*P):1} h.", "t = ΔE / P = {=C*(p2-p1)/100:2} / {P} = {=C*(p2-p1)/(100*P):1} h.")]),
        },
        { // k5 buzdolabı: aylık tüketim (kWh) ve güç (W) → günde kaç saat çalışır
          unit: SA, decimals: 0,
          vars: { P: { values: [100, 120, 150, 200] }, hd: { values: [6, 8, 10, 12] }, E: "P * hd * 30 / 1000" },
          answer: "E * 1000 / (P * 30)", distractors: ["E * 1000 / P", "E * 1000 / (P * 24)", "24 - E * 1000 / (P * 30)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yz = 156;
            s.add(f.ground(10, 330, yz), f.rect(60, 20, 70, 136, "obj", 4), f.line(60, 66, 130, 66), f.line(118, 34, 118, 56), f.line(118, 78, 118, 110), f.rect(66, 152, 8, 4), f.rect(116, 152, 8, 4));
            bilgi(f, s, 170, 50, [FC(f, "kompresör: ", "compressor: ", "Kompressor: ") + "P = " + f.n(v.P) + " W", FC(f, "30 günde: ", "in 30 days: ", "in 30 Tagen: ") + f.n(v.E) + " kWh"]);
            return s;
          },
          text: X((w) => w("Bir buzdolabının kompresörü çalışırken {P} W güç çeker; kompresör gün içinde kendiliğinden çalışıp durur. Buzdolabı 30 günlük bir ayda {E} kWh elektrik enerjisi harcadığına göre kompresör günde ortalama kaç saat çalışmıştır?",
            "A refrigerator's compressor draws {P} W while running; it switches on and off by itself during the day. In a 30-day month the refrigerator uses {E} kWh of electrical energy. On average, for how many hours a day did the compressor run?",
            "Der Kompressor eines Kühlschranks nimmt im Betrieb {P} W auf; er schaltet sich im Laufe des Tages selbst ein und aus. In einem Monat mit 30 Tagen verbraucht der Kühlschrank {E} kWh elektrische Energie. Wie viele Stunden am Tag lief der Kompressor im Mittel?")),
          steps: X((w) => [
            w("Toplam çalışma süresi: P = {P} W = {=P/1000:2} kW → t = E / P = {E} / {=P/1000:2} = {=E*1000/P:0} saat (30 günde).", "Total running time: P = {P} W = {=P/1000:2} kW → t = E / P = {E} / {=P/1000:2} = {=E*1000/P:0} h (in 30 days).", "Gesamte Laufzeit: P = {P} W = {=P/1000:2} kW → t = E / P = {E} / {=P/1000:2} = {=E*1000/P:0} h (in 30 Tagen)."),
            w("Günlük ortalama: {=E*1000/P:0} / 30 = {=E*1000/(P*30):0} saat.", "Daily average: {=E*1000/P:0} / 30 = {=E*1000/(P*30):0} h.", "Täglicher Mittelwert: {=E*1000/P:0} / 30 = {=E*1000/(P*30):0} h.")]),
        },
      ],
    });
  }

  // ================= 2) enerji-kinetik-oran (orta): E_k = ½·m·v² oranlarıyla ters soru =================
  {
    const { X, FC } = QB.ORTAK;
    const H = (a = "start") => ({ a, halo: true });
    const hizOk = (f, x, y, et) => f.arrow(x, y, x + 40, y) + f.text(x + 20, y - 14, et, H("middle"));
    const otobus = (f, x, yb, w) => f.rect(x, yb - 34, w, 28, "obj", 4) + [0, 1, 2, 3].map((i) => f.rect(x + 8 + i * (w - 16) / 4, yb - 30, (w - 16) / 4 - 6, 10, "thead", 2)).join("") +
      f.circle(x + w * 0.2, yb - 5, 5) + f.circle(x + w * 0.8, yb - 5, 5);
    const tir = (f, x, yb) => f.rect(x, yb - 40, 80, 32, "obj", 2) + f.rect(x + 84, yb - 30, 26, 22, "obj", 3) + f.rect(x + 92, yb - 26, 12, 8, "thead", 2) +
      f.circle(x + 14, yb - 4, 5) + f.circle(x + 30, yb - 4, 5) + f.circle(x + 70, yb - 4, 5) + f.circle(x + 98, yb - 4, 5);
    QB.add({
      id: "fiz10-enerji-kinetik-oran-orta", subject: "fizik", topic: "enerji", grade: 9, level: 2,
      aile: "enerji-kinetik-oran", outcome: "FİZ.10.2.4", beceri: ["KB2.4"], celdiriciIsaret: true,
      unit: "km/h", decimals: 0,
      scenarios: [
        { // k1 otomobil: kinetik enerji E1 → E2, ilk sürat verili → son sürat
          vars: { v1: { values: [30, 40, 50, 60] }, k: { values: [1.5, 2, 3] }, E1: { values: [40, 60, 80, 100, 120, 150] }, E2: "E1 * k * k" },
          where: ["v1 * k <= 130", ex("E1 * k * k", 0), "2000 * E1 / ((v1 / 3.6) * (v1 / 3.6)) >= 900", "2000 * E1 / ((v1 / 3.6) * (v1 / 3.6)) <= 2200"], // otomobil kütlesi 900–2200 kg
          answer: "v1 * sqrt(E2 / E1)", distractors: ["v1 * E2 / E1", "v1 * sqrt(E1 / E2)", "v1 * (E2 - E1) / E1"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yz = 110;
            s.add(f.ground(10, 330, yz), f.car(20, yz, 70), hizOk(f, 96, yz - 18, "v_1 = " + f.n(v.v1) + " km/h"), f.text(55, yz - 52, "E_1 = " + f.n(v.E1) + " kJ", H("middle")),
              f.car(190, yz, 70), hizOk(f, 266, yz - 18, "v_2 = ?"), f.text(225, yz - 52, "E_2 = " + f.n(v.E2) + " kJ", H("middle")));
            return s;
          },
          text: X((w) => w("Düz bir yolda {v1} km/h süratle giden bir otomobilin kinetik enerjisi {E1} kJ'dür. Otomobil hızlandıktan sonra kinetik enerjisi {E2} kJ oluyor. Otomobilin yeni sürati kaç km/h'tir? (Kütle değişmiyor.)",
            "A car travelling at {v1} km/h on a straight road has a kinetic energy of {E1} kJ. After speeding up, its kinetic energy is {E2} kJ. What is the car's new speed, in km/h? (The mass does not change.)",
            "Ein Auto fährt mit {v1} km/h auf einer geraden Straße und hat {E1} kJ kinetische Energie. Nach dem Beschleunigen beträgt seine kinetische Energie {E2} kJ. Wie groß ist seine neue Geschwindigkeit, in km/h? (Die Masse ändert sich nicht.)")),
          steps: X((w) => [
            w("Kütle aynı olduğundan E<sub>k</sub> ∝ v²: E<sub>2</sub> / E<sub>1</sub> = {E2} / {E1} = {=E2/E1:2} = (v<sub>2</sub> / v<sub>1</sub>)².", "The mass is the same, so E<sub>k</sub> ∝ v²: E<sub>2</sub> / E<sub>1</sub> = {E2} / {E1} = {=E2/E1:2} = (v<sub>2</sub> / v<sub>1</sub>)².", "Die Masse ist gleich, also E<sub>k</sub> ∝ v²: E<sub>2</sub> / E<sub>1</sub> = {E2} / {E1} = {=E2/E1:2} = (v<sub>2</sub> / v<sub>1</sub>)²."),
            w("v<sub>2</sub> / v<sub>1</sub> = √{=E2/E1:2} = {=sqrt(E2/E1):2} → v<sub>2</sub> = {v1} · {=sqrt(E2/E1):2} = {=v1*sqrt(E2/E1):0} km/h.", "v<sub>2</sub> / v<sub>1</sub> = √{=E2/E1:2} = {=sqrt(E2/E1):2} → v<sub>2</sub> = {v1} · {=sqrt(E2/E1):2} = {=v1*sqrt(E2/E1):0} km/h.", "v<sub>2</sub> / v<sub>1</sub> = √{=E2/E1:2} = {=sqrt(E2/E1):2} → v<sub>2</sub> = {v1} · {=sqrt(E2/E1):2} = {=v1*sqrt(E2/E1):0} km/h.")]),
        },
        { // k2 şehir otobüsü: sürat artınca kinetik enerjideki ARTIŞ (kJ)
          unit: "kJ",
          vars: { v1: { values: [5, 8, 10] }, v2: { values: [10, 12, 15] }, E1: { values: [100, 150, 200, 300, 400, 500, 600, 800] } },
          where: ["v2 > v1", ex("E1 * (v2 * v2 / (v1 * v1) - 1)", 0), "2000 * E1 / (v1 * v1) >= 8000", "2000 * E1 / (v1 * v1) <= 18000"], // otobüs kütlesi 8–18 t
          answer: "E1 * (v2 * v2 / (v1 * v1) - 1)", distractors: ["E1 * v2 * v2 / (v1 * v1)", "E1 * (v2 / v1 - 1)", "E1 * (v2 - v1) * (v2 - v1) / (v1 * v1)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yz = 112;
            s.add(f.ground(10, 330, yz), otobus(f, 16, yz, 100), hizOk(f, 142, yz - 20, "v_1 = " + f.n(v.v1) + " m/s"), f.text(66, yz - 52, "E_1 = " + f.n(v.E1) + " kJ", H("middle")),
              f.text(196, 30, FC(f, "sonra: v_2 = ", "then: v_2 = ", "danach: v_2 = ") + f.n(v.v2) + " m/s", H()), f.text(196, 54, "ΔE = ?", H()));
            return s;
          },
          text: X((w) => w("Bir şehir otobüsü yolcularıyla birlikte {v1} m/s süratle giderken kinetik enerjisi {E1} kJ'dür. Otobüs süratini {v2} m/s'ye çıkarıyor. Otobüsün kinetik enerjisi kaç kJ artmıştır? (Kütle değişmiyor.)",
            "A city bus, with its passengers, has a kinetic energy of {E1} kJ while travelling at {v1} m/s. The bus increases its speed to {v2} m/s. By how many kJ has the bus's kinetic energy increased? (The mass does not change.)",
            "Ein Stadtbus hat mit seinen Fahrgästen bei {v1} m/s eine kinetische Energie von {E1} kJ. Der Bus erhöht seine Geschwindigkeit auf {v2} m/s. Um wie viele kJ hat seine kinetische Energie zugenommen? (Die Masse ändert sich nicht.)")),
          steps: X((w) => [
            w("Yeni kinetik enerji: E<sub>2</sub> = E<sub>1</sub> · (v<sub>2</sub> / v<sub>1</sub>)² = {E1} · ({v2} / {v1})² = {=E1*v2*v2/(v1*v1):0} kJ.", "New kinetic energy: E<sub>2</sub> = E<sub>1</sub> · (v<sub>2</sub> / v<sub>1</sub>)² = {E1} · ({v2} / {v1})² = {=E1*v2*v2/(v1*v1):0} kJ.", "Neue kinetische Energie: E<sub>2</sub> = E<sub>1</sub> · (v<sub>2</sub> / v<sub>1</sub>)² = {E1} · ({v2} / {v1})² = {=E1*v2*v2/(v1*v1):0} kJ."),
            w("Artış: ΔE = E<sub>2</sub> − E<sub>1</sub> = {=E1*v2*v2/(v1*v1):0} − {E1} = {=E1*(v2*v2/(v1*v1)-1):0} kJ.", "Increase: ΔE = E<sub>2</sub> − E<sub>1</sub> = {=E1*v2*v2/(v1*v1):0} − {E1} = {=E1*(v2*v2/(v1*v1)-1):0} kJ.", "Zunahme: ΔE = E<sub>2</sub> − E<sub>1</sub> = {=E1*v2*v2/(v1*v1):0} − {E1} = {=E1*(v2*v2/(v1*v1)-1):0} kJ.")]),
        },
        { // k3 kızak: çocuk inince kütle azalır; aynı kinetik enerji için sürat
          unit: "m/s", decimals: 1,
          vars: { mk: { values: [5, 8, 10] }, n: { values: [4, 9] }, mc: "(n - 1) * mk", v1: { values: [1, 1.5, 2] } },
          where: ["mc <= 45", "mc >= 15"],
          answer: "v1 * sqrt((mk + mc) / mk)", distractors: ["v1 * (mk + mc) / mk", "v1 * sqrt(mk / (mk + mc))", "v1 * mc / mk"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yz = 130;
            s.add(f.zemin("kar", 10, 330, yz), f.nesne("sled", 24, yz - 24, 60, 24, ""), f.kisi(54, yz - 24, 50, 1), hizOk(f, 92, yz - 12, "v_1 = " + f.n(v.v1) + " m/s"),
              f.text(54, 22, FC(f, "çocuk: ", "child: ", "Kind: ") + f.n(v.mc) + " kg", H("middle")), f.text(54, 46, FC(f, "kızak: ", "sledge: ", "Schlitten: ") + f.n(v.mk) + " kg", H("middle")),
              f.nesne("sled", 200, yz - 24, 60, 24, ""), hizOk(f, 268, yz - 12, "v_2 = ?"), f.text(230, 72, FC(f, "aynı E_k", "same E_k", "gleiche E_k"), H("middle")));
            return s;
          },
          text: X((w) => w("Bir çocuk kızağıyla birlikte düz karda {v1} m/s süratle kayıyor; çocuğun kütlesi {mc} kg, kızağın kütlesi {mk} kg'dır. Çocuk indikten sonra boş kızak aynı kinetik enerjiye sahip olacak şekilde itilirse kızağın sürati kaç m/s olur?",
            "A child of mass {mc} kg slides on level snow together with a sledge of mass {mk} kg at {v1} m/s. After the child gets off, the empty sledge is pushed so that it has the same kinetic energy. What is the sledge's speed, in m/s?",
            "Ein Kind der Masse {mc} kg gleitet zusammen mit seinem Schlitten der Masse {mk} kg mit {v1} m/s über ebenen Schnee. Nachdem das Kind abgestiegen ist, wird der leere Schlitten so angeschoben, dass er dieselbe kinetische Energie hat. Wie schnell ist der Schlitten, in m/s?")),
          steps: X((w) => [
            w("Başta toplam kütle {=mk+mc} kg: E<sub>k</sub> = ½ · {=mk+mc} · {v1}² = {=0.5*(mk+mc)*v1*v1:2} J.", "At first the total mass is {=mk+mc} kg: E<sub>k</sub> = ½ · {=mk+mc} · {v1}² = {=0.5*(mk+mc)*v1*v1:2} J.", "Anfangs ist die Gesamtmasse {=mk+mc} kg: E<sub>k</sub> = ½ · {=mk+mc} · {v1}² = {=0.5*(mk+mc)*v1*v1:2} J."),
            w("Boş kızak ({mk} kg): ½ · {mk} · v² = {=0.5*(mk+mc)*v1*v1:2} → v² = {=(mk+mc)*v1*v1/mk:2} → v = {=v1*sqrt((mk+mc)/mk):1} m/s.", "Empty sledge ({mk} kg): ½ · {mk} · v² = {=0.5*(mk+mc)*v1*v1:2} → v² = {=(mk+mc)*v1*v1/mk:2} → v = {=v1*sqrt((mk+mc)/mk):1} m/s.", "Leerer Schlitten ({mk} kg): ½ · {mk} · v² = {=0.5*(mk+mc)*v1*v1:2} → v² = {=(mk+mc)*v1*v1/mk:2} → v = {=v1*sqrt((mk+mc)/mk):1} m/s.")]),
        },
        { // k4 ok: kinetik enerjinin bir yüzdesi kaybolunca sürat
          unit: "m/s",
          vars: { v: { values: [50, 60, 70, 80] }, x: { values: [19, 36, 51, 64] } },
          where: [ex("v * sqrt(1 - x / 100)", 0)],
          answer: "v * sqrt(1 - x / 100)", distractors: ["v * (1 - x / 100)", "v * sqrt(x / 100)", "v * (1 - x / 200)"],
          figure: (v, f) => {
            const s = f.svg(340, 140), y = 64;
            s.add(f.line(30, y, 120, y), f.poly([[120, y], [108, y - 6], [108, y + 6]]), f.line(30, y, 22, y - 7), f.line(30, y, 22, y + 7), f.line(38, y, 30, y - 7), f.line(38, y, 30, y + 7),
              f.text(75, y - 22, "v = " + f.n(v.v) + " m/s", H("middle")), f.circle(300, y, 30), f.circle(300, y, 18), f.circle(300, y, 6), f.line(300, y + 30, 300, 130),
              f.text(190, 112, FC(f, "E_k kaybı: %", "loss of E_k: ", "Verlust an E_k: ") + f.n(v.x) + FC(f, "", " %", " %"), H("middle")));
            return s;
          },
          text: X((w) => w("Bir okçunun yayından çıkan ok {v} m/s süratle hedefe doğru gidiyor. Ok hedefe varana kadar hava direnci nedeniyle kinetik enerjisinin %{x} kadarını kaybediyor. Ok hedefe kaç m/s süratle çarpar? (Ok yatay gidiyor; yükseklik değişimi önemsiz.)",
            "An arrow leaves an archer's bow at {v} m/s towards the target. Before reaching the target it loses {x} % of its kinetic energy because of air resistance. At what speed does the arrow hit the target, in m/s? (The arrow travels horizontally; the change in height is negligible.)",
            "Ein Pfeil verlässt den Bogen mit {v} m/s in Richtung Zielscheibe. Bis zum Ziel verliert er durch den Luftwiderstand {x} % seiner kinetischen Energie. Mit welcher Geschwindigkeit trifft er das Ziel, in m/s? (Der Pfeil fliegt waagerecht; die Höhenänderung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Kalan kinetik enerji, başlangıçtakinin %{=100-x} kadarıdır: E<sub>2</sub> / E<sub>1</sub> = {=(100-x)/100:2}.", "The kinetic energy left is {=100-x} % of the initial value: E<sub>2</sub> / E<sub>1</sub> = {=(100-x)/100:2}.", "Es bleiben {=100-x} % der anfänglichen kinetischen Energie: E<sub>2</sub> / E<sub>1</sub> = {=(100-x)/100:2}."),
            w("Kütle aynı, E<sub>k</sub> ∝ v²: v<sub>2</sub> = v · √{=(100-x)/100:2} = {v} · {=sqrt(1-x/100):1} = {=v*sqrt(1-x/100):0} m/s.", "Same mass, E<sub>k</sub> ∝ v²: v<sub>2</sub> = v · √{=(100-x)/100:2} = {v} · {=sqrt(1-x/100):1} = {=v*sqrt(1-x/100):0} m/s.", "Gleiche Masse, E<sub>k</sub> ∝ v²: v<sub>2</sub> = v · √{=(100-x)/100:2} = {v} · {=sqrt(1-x/100):1} = {=v*sqrt(1-x/100):0} m/s.")]),
        },
        { // k5 tır ve otomobil: kütle ve sürat farklı → tırın kinetik enerjisi
          unit: "kJ",
          vars: { mO: { values: [1000, 1200, 1500] }, vO: { values: [20, 30] }, mT: { values: [12, 15, 18] }, vT: { values: [10, 15] }, EO: "mO * vO * vO / 2000" },
          where: [ex("EO * (1000 * mT / mO) * (vT / vO) * (vT / vO)", 0)],
          answer: "EO * (1000 * mT / mO) * (vT / vO) * (vT / vO)", distractors: ["EO * 1000 * mT / mO", "EO * (1000 * mT / mO) * (vT / vO)", "EO * (mO / (1000 * mT)) * (vT / vO) * (vT / vO)"],
          figure: (v, f) => {
            const s = f.svg(340, 180), y1 = 70, y2 = 160;
            s.add(f.ground(10, 330, y1), f.car(20, y1, 70), hizOk(f, 96, y1 - 18, "v = " + f.n(v.vO) + " m/s"), f.text(210, y1 - 46, "m = " + f.n(v.mO) + " kg", H()), f.text(210, y1 - 22, "E_k = " + f.n(v.EO) + " kJ", H()),
              f.ground(10, 330, y2), tir(f, 16, y2), hizOk(f, 134, y2 - 24, "v = " + f.n(v.vT) + " m/s"), f.text(240, y2 - 46, "m = " + f.n(v.mT) + " t", H()));
            return s;
          },
          text: X((w) => w("Kütlesi {mO} kg olan bir otomobil otoyolda {vO} m/s süratle giderken kinetik enerjisi {EO} kJ'dür. Aynı yolda kütlesi {mT} ton olan bir tır {vT} m/s süratle gidiyor. Tırın kinetik enerjisi kaç kJ'dür?",
            "A car of mass {mO} kg travelling on a motorway at {vO} m/s has a kinetic energy of {EO} kJ. On the same road a lorry of mass {mT} t travels at {vT} m/s. What is the lorry's kinetic energy, in kJ?",
            "Ein Auto der Masse {mO} kg fährt auf der Autobahn mit {vO} m/s und hat {EO} kJ kinetische Energie. Auf derselben Straße fährt ein Lkw der Masse {mT} t mit {vT} m/s. Wie groß ist die kinetische Energie des Lkw, in kJ?")),
          steps: X((w) => [
            w("Oranlar: kütle oranı m<sub>T</sub> / m<sub>O</sub> = {=1000*mT} / {mO} = {=1000*mT/mO:2}; sürat oranı v<sub>T</sub> / v<sub>O</sub> = {vT} / {vO} = {=vT/vO:3}, karesi {=vT*vT/(vO*vO):3}.", "Ratios: mass ratio m<sub>L</sub> / m<sub>C</sub> = {=1000*mT} / {mO} = {=1000*mT/mO:2}; speed ratio v<sub>L</sub> / v<sub>C</sub> = {vT} / {vO} = {=vT/vO:3}, squared {=vT*vT/(vO*vO):3}.", "Verhältnisse: Massenverhältnis m<sub>L</sub> / m<sub>A</sub> = {=1000*mT} / {mO} = {=1000*mT/mO:2}; Geschwindigkeitsverhältnis v<sub>L</sub> / v<sub>A</sub> = {vT} / {vO} = {=vT/vO:3}, Quadrat {=vT*vT/(vO*vO):3}."),
            w("E<sub>k</sub> = ½·m·v² → E<sub>tır</sub> = {EO} · {=1000*mT/mO:2} · {=vT*vT/(vO*vO):3} = {=EO*(1000*mT/mO)*(vT/vO)*(vT/vO):0} kJ.", "E<sub>k</sub> = ½·m·v² → E<sub>lorry</sub> = {EO} · {=1000*mT/mO:2} · {=vT*vT/(vO*vO):3} = {=EO*(1000*mT/mO)*(vT/vO)*(vT/vO):0} kJ.", "E<sub>k</sub> = ½·m·v² → E<sub>Lkw</sub> = {EO} · {=1000*mT/mO:2} · {=vT*vT/(vO*vO):3} = {=EO*(1000*mT/mO)*(vT/vO)*(vT/vO):0} kJ.")]),
        },
      ],
    });
  }

  // ================= 3) enerji-mekanik-toplam (orta): E = m·g·h + ½·m·v² ters (v, h, m) ve korunum =================
  {
    const { X, FC } = QB.ORTAK;
    const H = (a = "start") => ({ a, halo: true });
    QB.add({
      id: "fiz10-enerji-mekanik-toplam-orta", subject: "fizik", topic: "enerji", grade: 9, level: 2,
      aile: "enerji-mekanik-toplam", outcome: "FİZ.10.2.4", beceri: ["KB2.4"], celdiriciIsaret: true,
      unit: "m/s", decimals: 0,
      scenarios: [
        { // k1 dron: E, m, h → sürat
          vars: { m: { values: [1.5, 2, 2.5, 4] }, h: { values: [20, 30, 40, 50] }, v: { values: [4, 5, 6, 8, 10] }, E: "m * 10 * h + m * v * v / 2" },
          where: [ex("m * 10 * h + m * v * v / 2", 0)],
          answer: "sqrt(2 * (E - m * 10 * h) / m)", distractors: ["sqrt(2 * E / m)", "2 * (E - m * 10 * h) / m", "(E - m * 10 * h) / m"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yz = 156, yd = yz - 2.4 * v.h;
            s.add(f.ground(10, 330, yz), f.dron(176, yd), f.arrow(202, yd, 242, yd), f.text(248, yd, "v = ?", H()), f.dashed(120, yd + 4, 160, yd + 4),
              f.dimV(120, yd + 4, yz, "h = " + f.n(v.h) + " m", true, true), f.text(16, 22, "m = " + f.n(v.m) + " kg", H()), f.text(16, 46, "E = " + f.n(v.E) + " J", H()));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir dron yerden {h} m yükseklikte yatay doğrultuda uçuyor. Dronun bu andaki mekanik enerjisi yere göre {E} J olduğuna göre sürati kaç m/s'dir? (g = 10 N/kg)",
            "A drone of mass {m} kg flies horizontally {h} m above the ground. At this moment its mechanical energy relative to the ground is {E} J. What is its speed, in m/s? (g = 10 N/kg)",
            "Eine Drohne der Masse {m} kg fliegt waagerecht in {h} m Höhe über dem Boden. Ihre mechanische Energie bezogen auf den Boden beträgt in diesem Moment {E} J. Wie schnell ist sie, in m/s? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Potansiyel enerji: E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J; kinetik enerji E<sub>k</sub> = E − E<sub>p</sub> = {E} − {=m*10*h} = {=E-m*10*h} J.", "Potential energy: E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J; kinetic energy E<sub>k</sub> = E − E<sub>p</sub> = {E} − {=m*10*h} = {=E-m*10*h} J.", "Potenzielle Energie: E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h} J; kinetische Energie E<sub>k</sub> = E − E<sub>p</sub> = {E} − {=m*10*h} = {=E-m*10*h} J."),
            w("½·m·v² = {=E-m*10*h} → v² = 2 · {=E-m*10*h} / {m} = {=2*(E-m*10*h)/m} → v = {=sqrt(2*(E-m*10*h)/m)} m/s.", "½·m·v² = {=E-m*10*h} → v² = 2 · {=E-m*10*h} / {m} = {=2*(E-m*10*h)/m} → v = {=sqrt(2*(E-m*10*h)/m)} m/s.", "½·m·v² = {=E-m*10*h} → v² = 2 · {=E-m*10*h} / {m} = {=2*(E-m*10*h)/m} → v = {=sqrt(2*(E-m*10*h)/m)} m/s.")]),
        },
        { // k2 yamaç paraşütçüsü: E, m, v → yükseklik
          unit: "m",
          vars: { m: { values: [80, 90, 100] }, v: { values: [8, 10, 12] }, h: { values: [150, 200, 300, 400] }, E: "m * 10 * h + m * v * v / 2" },
          answer: "(E - m * v * v / 2) / (m * 10)", distractors: ["E / (m * 10)", "(E - m * v * v) / (m * 10)", "(E - m * v * v / 2) / m"],
          figure: (v, f) => {
            const s = f.svg(340, 180), yz = 166, ya = yz - 0.24 * v.h, yk = ya - 14; // ya: ayak hizası (ölçekli yükseklik)
            s.add(f.ground(10, 330, yz), f.path(`M 145 ${yk - 40} Q 170 ${yk - 56} 195 ${yk - 40}`), f.line(145, yk - 40, 166, yk - 10, "thin"), f.line(195, yk - 40, 174, yk - 10, "thin"),
              f.kisi(170, ya, 24, 1), f.arrow(204, yk, 244, yk), f.text(250, yk, "v = " + f.n(v.v) + " m/s", H()),
              f.dimV(120, ya, yz, "h = ?", true, true), f.text(16, 22, "m = " + f.n(v.m) + " kg", H()), f.text(16, 46, "E = " + f.n(v.E) + " J", H()));
            return s;
          },
          text: X((w) => w("Donanımıyla birlikte kütlesi {m} kg olan bir yamaç paraşütçüsü {v} m/s süratle süzülüyor. Paraşütçünün bu andaki mekanik enerjisi yere göre {E} J olduğuna göre yerden yüksekliği kaç m'dir? (g = 10 N/kg)",
            "A paraglider, of mass {m} kg with equipment, glides at {v} m/s. At this moment the paraglider's mechanical energy relative to the ground is {E} J. How high above the ground is the paraglider, in m? (g = 10 N/kg)",
            "Ein Gleitschirmflieger mit Ausrüstung (Masse {m} kg) gleitet mit {v} m/s. Seine mechanische Energie bezogen auf den Boden beträgt in diesem Moment {E} J. In welcher Höhe über dem Boden ist er, in m? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Kinetik enerji: E<sub>k</sub> = ½ · {m} · {v}² = {=m*v*v/2} J; potansiyel enerji E<sub>p</sub> = E − E<sub>k</sub> = {E} − {=m*v*v/2} = {=E-m*v*v/2} J.", "Kinetic energy: E<sub>k</sub> = ½ · {m} · {v}² = {=m*v*v/2} J; potential energy E<sub>p</sub> = E − E<sub>k</sub> = {E} − {=m*v*v/2} = {=E-m*v*v/2} J.", "Kinetische Energie: E<sub>k</sub> = ½ · {m} · {v}² = {=m*v*v/2} J; potenzielle Energie E<sub>p</sub> = E − E<sub>k</sub> = {E} − {=m*v*v/2} = {=E-m*v*v/2} J."),
            w("h = E<sub>p</sub> / (m·g) = {=E-m*v*v/2} / {=m*10} = {=(E-m*v*v/2)/(m*10)} m.", "h = E<sub>p</sub> / (m·g) = {=E-m*v*v/2} / {=m*10} = {=(E-m*v*v/2)/(m*10)} m.", "h = E<sub>p</sub> / (m·g) = {=E-m*v*v/2} / {=m*10} = {=(E-m*v*v/2)/(m*10)} m.")]),
        },
        { // k3 leylek: E, h, v → kütle
          unit: "kg", decimals: 1,
          vars: { m: { values: [2.5, 3, 3.5, 4] }, h: { values: [40, 60, 80, 100] }, v: { values: [10, 12, 14] }, E: "m * 10 * h + m * v * v / 2" },
          where: [ex("m * 10 * h + m * v * v / 2", 0)],
          answer: "E / (10 * h + v * v / 2)", distractors: ["E / (10 * h)", "E / (10 * h + v * v)", "2 * E / (v * v)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yz = 156, yk = yz - 1.1 * v.h;
            s.add(f.ground(10, 330, yz), f.path(`M 146 ${yk - 6} Q 158 ${yk - 16} 170 ${yk} Q 182 ${yk - 16} 194 ${yk - 6}`), f.circle(170, yk + 2, 3),
              f.arrow(202, yk, 242, yk), f.text(248, yk, "v = " + f.n(v.v) + " m/s", H()), f.dashed(120, yk + 4, 160, yk + 4), f.dimV(120, yk + 4, yz, "h = " + f.n(v.h) + " m", true, true),
              f.text(16, 22, "E = " + f.n(v.E) + " J", H()), f.text(16, 46, "m = ?", H()));
            return s;
          },
          text: X((w) => w("Göç eden bir leylek, yerden {h} m yükseklikte {v} m/s süratle uçuyor. Leyleğin bu andaki mekanik enerjisi yere göre {E} J olduğuna göre leyleğin kütlesi kaç kg'dır? (g = 10 N/kg)",
            "A migrating stork flies at {v} m/s, {h} m above the ground. At this moment the stork's mechanical energy relative to the ground is {E} J. What is the stork's mass, in kg? (g = 10 N/kg)",
            "Ein ziehender Storch fliegt mit {v} m/s in {h} m Höhe über dem Boden. Seine mechanische Energie bezogen auf den Boden beträgt in diesem Moment {E} J. Welche Masse hat der Storch, in kg? (g = 10 N/kg)")),
          steps: X((w) => [
            w("E = m·g·h + ½·m·v² = m·(g·h + v²/2); her kilogram için enerji g·h + v²/2 = 10 · {h} + {=v*v}/2 = {=10*h+v*v/2} J/kg.", "E = m·g·h + ½·m·v² = m·(g·h + v²/2); the energy per kilogram is g·h + v²/2 = 10 · {h} + {=v*v}/2 = {=10*h+v*v/2} J/kg.", "E = m·g·h + ½·m·v² = m·(g·h + v²/2); die Energie pro Kilogramm ist g·h + v²/2 = 10 · {h} + {=v*v}/2 = {=10*h+v*v/2} J/kg."),
            w("m = E / (g·h + v²/2) = {E} / {=10*h+v*v/2} = {=E/(10*h+v*v/2):1} kg.", "m = E / (g·h + v²/2) = {E} / {=10*h+v*v/2} = {=E/(10*h+v*v/2):1} kg.", "m = E / (g·h + v²/2) = {E} / {=10*h+v*v/2} = {=E/(10*h+v*v/2):1} kg.")]),
        },
        { // k4 planör: korunum, A'dan B'ye alçalınca sürat (sürtünme önemsiz)
          vars: { m: { values: [300, 350, 400] }, hA: { values: [600, 800, 1000] }, vA: { values: [20, 25, 30] }, vB: { values: [30, 35, 40] }, hB: "hA + (vA * vA - vB * vB) / 20" },
          where: ["vB > vA", ex("hA + (vA * vA - vB * vB) / 20", 0)],
          answer: "sqrt(vA * vA + 2 * 10 * (hA - hB))", distractors: ["sqrt(2 * 10 * (hA - hB))", "vA + sqrt(2 * 10 * (hA - hB))", "sqrt(vA * vA + 10 * (hA - hB))"],
          figure: (v, f) => {
            const s = f.svg(340, 180), yz = 172, k = 0.12, yA = yz - k * v.hA, yB = yz - k * v.hB;
            const planor = (x, y) => f.poly([[x - 26, y], [x + 22, y - 2], [x + 28, y + 2], [x - 24, y + 4]]) + f.line(x - 4, y, x + 6, y - 8) + f.poly([[x - 26, y], [x - 30, y - 10], [x - 22, y]]);
            s.add(f.ground(10, 330, yz), planor(70, yA), f.text(70, yA - 18, "A: v_A = " + f.n(v.vA) + " m/s", H("middle")), f.dimV(30, yA + 2, yz, "h_A = " + f.n(v.hA) + " m", false, true),
              f.dashed(110, yA + 6, 240, yB - 2), planor(270, yB), f.text(260, yB - 18, "B: v_B = ?", H("middle")), f.dimV(310, yB + 2, yz, "h_B = " + f.n(v.hB) + " m", true, true),
              f.text(170, 20, "m = " + f.n(v.m) + " kg", H("middle")));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir planör, yerden {hA} m yükseklikteki A noktasından {vA} m/s süratle geçiyor ve alçalarak yerden {hB} m yükseklikteki B noktasına geliyor. Hava sürtünmesinin etkisi önemsiz kabul edilirse planörün B noktasındaki sürati kaç m/s'dir? (g = 10 N/kg)",
            "A glider of mass {m} kg passes point A, {hA} m above the ground, at {vA} m/s and descends to point B, {hB} m above the ground. If air friction is negligible, what is the glider's speed at B, in m/s? (g = 10 N/kg)",
            "Ein Segelflugzeug der Masse {m} kg passiert Punkt A in {hA} m Höhe mit {vA} m/s und sinkt bis zum Punkt B in {hB} m Höhe. Wenn die Luftreibung vernachlässigbar ist: Wie schnell ist es in B, in m/s? (g = 10 N/kg)")),
          steps: X((w) => [
            w("A'daki mekanik enerji: E = m·g·h<sub>A</sub> + ½·m·v<sub>A</sub>² = {=m*10*hA} + {=m*vA*vA/2} = {=m*10*hA+m*vA*vA/2} J; sürtünme olmadığından B'de de aynıdır.", "Mechanical energy at A: E = m·g·h<sub>A</sub> + ½·m·v<sub>A</sub>² = {=m*10*hA} + {=m*vA*vA/2} = {=m*10*hA+m*vA*vA/2} J; with no friction it is the same at B.", "Mechanische Energie in A: E = m·g·h<sub>A</sub> + ½·m·v<sub>A</sub>² = {=m*10*hA} + {=m*vA*vA/2} = {=m*10*hA+m*vA*vA/2} J; ohne Reibung ist sie in B gleich."),
            w("B'de: ½·m·v<sub>B</sub>² = E − m·g·h<sub>B</sub> = {=m*10*hA+m*vA*vA/2} − {=m*10*hB} = {=m*10*(hA-hB)+m*vA*vA/2} J → v<sub>B</sub> = {=sqrt(vA*vA+20*(hA-hB))} m/s.", "At B: ½·m·v<sub>B</sub>² = E − m·g·h<sub>B</sub> = {=m*10*hA+m*vA*vA/2} − {=m*10*hB} = {=m*10*(hA-hB)+m*vA*vA/2} J → v<sub>B</sub> = {=sqrt(vA*vA+20*(hA-hB))} m/s.", "In B: ½·m·v<sub>B</sub>² = E − m·g·h<sub>B</sub> = {=m*10*hA+m*vA*vA/2} − {=m*10*hB} = {=m*10*(hA-hB)+m*vA*vA/2} J → v<sub>B</sub> = {=sqrt(vA*vA+20*(hA-hB))} m/s.")]),
        },
        { // k5 yukarı atılan taş: bir yükseklikteki sürat → tepe noktası yüksekliği (yere göre)
          unit: "m", decimals: 1,
          vars: { m: { values: [0.2, 0.3, 0.5] }, h1: { values: [5, 10, 15, 20] }, v1: { values: [6, 8, 10, 12] } },
          answer: "h1 + v1 * v1 / 20", distractors: ["v1 * v1 / 20", "h1 + v1 * v1 / 10", "h1 + v1 / 20"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yz = 176, y1 = yz - 4 * v.h1;
            s.add(f.ground(10, 330, yz), f.top(140, y1, 7), f.arrow(160, y1 + 14, 160, y1 - 26), f.text(168, y1 - 6, "v_1 = " + f.n(v.v1) + " m/s", H()),
              f.dimV(110, y1, yz, "h_1 = " + f.n(v.h1) + " m", true, true), f.text(230, 24, "m = " + f.n(v.m) + " kg", H()), f.text(230, 48, "h_{max} = ?", H()));
            return s;
          },
          text: X((w) => w("Düşey yukarı fırlatılan {m} kg kütleli bir taş, yerden {h1} m yükseklikteki bir noktadan yukarı doğru {v1} m/s süratle geçiyor. Hava direnci önemsiz olduğuna göre taş yerden en çok kaç m yükseğe çıkar? (g = 10 N/kg)",
            "A stone of mass {m} kg thrown vertically upwards passes a point {h1} m above the ground moving upwards at {v1} m/s. Air resistance is negligible. What is the greatest height above the ground that the stone reaches, in m? (g = 10 N/kg)",
            "Ein senkrecht nach oben geworfener Stein der Masse {m} kg passiert einen Punkt {h1} m über dem Boden mit {v1} m/s nach oben. Der Luftwiderstand ist vernachlässigbar. Welche größte Höhe über dem Boden erreicht der Stein, in m? (g = 10 N/kg)")),
          steps: X((w) => [
            w("O noktadaki mekanik enerji: E = m·g·h<sub>1</sub> + ½·m·v<sub>1</sub>² = {=m*10*h1:1} + {=m*v1*v1/2:1} = {=m*10*h1+m*v1*v1/2:1} J.", "Mechanical energy at that point: E = m·g·h<sub>1</sub> + ½·m·v<sub>1</sub>² = {=m*10*h1:1} + {=m*v1*v1/2:1} = {=m*10*h1+m*v1*v1/2:1} J.", "Mechanische Energie an diesem Punkt: E = m·g·h<sub>1</sub> + ½·m·v<sub>1</sub>² = {=m*10*h1:1} + {=m*v1*v1/2:1} = {=m*10*h1+m*v1*v1/2:1} J."),
            w("Tepe noktasında sürat sıfırdır, enerjinin tamamı potansiyel: m·g·h<sub>max</sub> = E → h<sub>max</sub> = {=m*10*h1+m*v1*v1/2:1} / {=m*10:1} = {=h1+v1*v1/20:1} m.", "At the top the speed is zero and all the energy is potential: m·g·h<sub>max</sub> = E → h<sub>max</sub> = {=m*10*h1+m*v1*v1/2:1} / {=m*10:1} = {=h1+v1*v1/20:1} m.", "Im höchsten Punkt ist die Geschwindigkeit null, die ganze Energie ist potenziell: m·g·h<sub>max</sub> = E → h<sub>max</sub> = {=m*10*h1+m*v1*v1/2:1} / {=m*10:1} = {=h1+v1*v1/20:1} m.")]),
        },
      ],
    });
  }
})();
