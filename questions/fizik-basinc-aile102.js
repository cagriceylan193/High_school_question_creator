// FİZİK · sıvı basıncı (10. sınıf) — aile102 (#157): taban basınç sensörünün okumasından sıvının kütlesi (orta),
// suya göre ayarlı seviye/derinlik göstergesinin başka koşullarda okunması (orta).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile102.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  const notlar = (f, s, ts, x, y0) => ts.forEach((t, i) => s.add(f.text(x || 334, (y0 || 22) + 20 * i, t, { a: "end", size: 12, halo: true })));
  const SU = (f) => FC(f, "su", "water", "Wasser");
  // Gösterge kutusu: sağ altta, içinde satırlar (sensörün okuduğu değer)
  const ekran = (f, s, satir, x, y) => {
    const w = 132, h = 14 + 18 * satir.length;
    s.add(f.rect(x, y, w, h, "obj", 4));
    satir.forEach((t, i) => s.add(f.text(x + 8, y + 20 + 18 * i, t, { a: "start", size: 12 })));
    return { x, y, w, h };
  };
  // Dik kenarlı depo + sıvı (+ ikinci katman) + taban sensörü + kablo + gösterge.
  // o: {w (px), lh (alt sıvı px), lh2 (üst katman px), cls, cls2, ayak (depo bacaklar üstünde), kapak, sivi, sivi2, ekran: [..], ey}
  const depo = (f, s, o) => {
    const x = 20, y = o.ayak ? 24 : 30, h = o.ayak ? 104 : 150, yb = y + h, w = o.w, cx = x + w / 2;
    s.add(f.kapSivi(x, y, w, h, o.lh, { kind: "havuz", cls: o.cls || "liq", cls2: o.cls2, lh2: o.lh2 }));
    if (o.kapak) s.add(f.line(x - 4, y, x + w + 4, y, "ln thick"));
    if (o.ayak) s.add(f.line(x + 12, yb, x + 4, 192, "ln thick"), f.line(x + w - 12, yb, x + w - 4, 192, "ln thick"), f.line(x + 8, 160, x + w - 8, 160, "thin"), f.ground(x - 10, x + w + 10, 192));
    s.add(f.rect(cx - 7, yb - 7, 14, 7, "obj", 1));
    const ex = 196, ey = o.ey || 128, kart = ekran(f, s, o.ekran, ex, ey);
    const yk = o.ayak ? yb + 6 : yb + 10;
    s.add(f.polyline([[cx, yb], [cx, yk], [x + w + 12, yk], [x + w + 12, ey + kart.h / 2], [ex, ey + kart.h / 2]], "thin"));
    if (o.sivi) s.add(f.text(x + 8, yb - 14, o.sivi, { a: "start", size: 11, halo: true }));
    if (o.sivi2) s.add(f.text(x + 8, yb - o.lh - (o.lh2 || 0) / 2 + 4, o.sivi2, { a: "start", size: 11, halo: true }));
    return { x, y, yb, w, cx, ys: yb - o.lh - (o.lh2 || 0) };
  };
  // Göl kesiti + teknedeki kablodan sarkıtılmış basınç sensörü (derinlik ölçer)
  const golSensor = (f, s, o) => {
    const x1 = 10, x2 = 186, ys = o.ys || 70, yb = 186, cx = 96, yd = o.yd;
    s.add(f.rect(x1, ys, x2 - x1, yb - ys, "liq"), f.line(x1, ys, x2, ys, "liq-edge"), f.ground(x1, x2, yb));
    s.add(f.tekne(cx, ys, "", 70), f.line(cx, ys - 6, cx, yd - 8), f.rect(cx - 5, yd - 8, 10, 16, "obj", 3));
    s.add(f.polyline([[cx + 36, ys - 8], [262, ys - 8], [262, 130]], "thin"));
    ekran(f, s, o.ekran, 196, 130);
  };

  // ---------- fiz10-basinc-sensor-kutle-orta (10 | basinc | orta) ----------
  // Dik kenarlı kapta sıvının tabana uyguladığı kuvvet, sıvının ağırlığına eşittir: P·A = m·g. g = 10 m/s².
  // Sensörler açık hava basıncını saymaz (yalnız sıvının oluşturduğu basıncı gösterir).
  QB.add({
    id: "fiz10-basinc-sensor-kutle-orta", subject: "fizik", topic: "basinc", grade: 10, level: 2,
    aile: "aile102",
    unit: "kg", decimals: 0,
    scenarios: [
      { // k1 dikdörtgen süt tankı: boyutlar + taban basıncı → sütün kütlesi (ton)
        vars: { a: { values: [2, 3] }, b: { values: [4, 5] }, P: { values: [5000, 6000, 8000] } },
        answer: "P * a * b / 10000", unit: "t", decimals: 1,
        distractors: ["P * a * b / 1000", "P / (10 * a * b)", "P * (a + b) / 10000", "P * a * b / 100000"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          const d = depo(f, s, { w: 30 * v.b, lh: 150 * v.P / 10300, kapak: true, cls: "liq2", sivi: FC(f, "süt", "milk", "Milch"), ekran: ["P = " + f.n(v.P) + " Pa"] });
          s.add(f.dimH(d.x, d.x + d.w, d.y - 10, "b = " + f.n(v.b) + " m"));
          notlar(f, s, [FC(f, "taban: ", "base: ", "Boden: ") + f.n(v.a) + " m × " + f.n(v.b) + " m", "g = 10 m/s²"]);
          return s;
        },
        text: X((w) => w("Bir mandıradaki dik kenarlı, kapalı süt tankının tabanı {a} m × {b} m boyutlarında bir dikdörtgendir. Tankın tabanındaki sensör, sütün tabana uyguladığı basıncı (açık hava basıncını saymadan) {P} Pa olarak gösteriyor. Tanktaki sütün kütlesi kaç tondur? (g = 10 m/s²)",
          "In a dairy, a closed upright-walled milk tank has a rectangular base of {a} m × {b} m. A sensor at the bottom shows the pressure the milk exerts on the base (not counting air pressure) as {P} Pa. What is the mass of the milk in the tank, in tonnes? (g = 10 m/s²)",
          "In einer Molkerei hat ein geschlossener Milchtank mit senkrechten Wänden eine rechteckige Grundfläche von {a} m × {b} m. Ein Sensor am Boden zeigt den Druck der Milch auf den Boden (ohne Luftdruck) mit {P} Pa an. Welche Masse hat die Milch im Tank, in Tonnen? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Taban alanı A = {a}·{b} = {=a*b} m². Dik kenarlı kapta sıvının tabana kuvveti, ağırlığına eşittir: F = P·A = {P}·{=a*b} = {=P*a*b} N.", "Base area A = {a}·{b} = {=a*b} m². In an upright-walled tank the force of the liquid on the base equals its weight: F = P·A = {P}·{=a*b} = {=P*a*b} N.", "Grundfläche A = {a}·{b} = {=a*b} m². Bei senkrechten Wänden ist die Kraft der Flüssigkeit auf den Boden gleich ihrem Gewicht: F = P·A = {P}·{=a*b} = {=P*a*b} N."),
          w("m = F/g = {=P*a*b}/10 = {=P*a*b/10} kg = {=P*a*b/10000:1} t.", "m = F/g = {=P*a*b}/10 = {=P*a*b/10} kg = {=P*a*b/10000:1} t.", "m = F/g = {=P*a*b}/10 = {=P*a*b/10} kg = {=P*a*b/10000:1} t.")]),
      },
      { // k2 iki katman: su + üstte yağ; suyun kütlesi bilinir → yağın kütlesi
        vars: { A: { values: [0.5, 1] }, ms: { values: [200, 300, 400] }, my: { values: [80, 120, 160] }, P: "10 * (ms + my) / A" },
        answer: "my",
        distractors: ["P * A / 10", "P * A / 10 + ms", "(P * A / 10 - ms) * 0.8", "(P * A / 10 - ms) / 0.8"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 100;
          depo(f, s, { w: 150, lh: k * v.ms / (1000 * v.A), lh2: k * v.my / (800 * v.A), cls: "liq", cls2: "liq2", sivi: SU(f), sivi2: FC(f, "yağ", "oil", "Öl"), ekran: ["P = " + f.n(v.P) + " Pa"] });
          notlar(f, s, ["A = " + f.n(v.A) + " m²", FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.ms) + " kg", FC(f, "yağ: 0,8 g/cm³", "oil: 0.8 g/cm³", "Öl: 0,8 g/cm³"), "g = 10 m/s²"]);
          return s;
        },
        text: X((w) => w("Taban alanı {A} m² olan dik kenarlı bir depoda {ms} kg su vardır. Suyun üstüne, suyla karışmayan ve özkütlesi 0,8 g/cm³ olan bir yağ dökülüyor. Bundan sonra depo tabanındaki sensör, sıvıların tabana uyguladığı toplam basıncı (açık hava basıncını saymadan) {P} Pa olarak gösteriyor. Depoya dökülen yağın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "An upright-walled tank with a base area of {A} m² contains {ms} kg of water. An oil of density 0.8 g/cm³ that does not mix with water is poured on top of it. Afterwards the sensor at the bottom shows the total pressure of the liquids on the base (not counting air pressure) as {P} Pa. What is the mass of the oil poured into the tank, in kg? (g = 10 m/s²)",
          "Ein Tank mit senkrechten Wänden und der Grundfläche {A} m² enthält {ms} kg Wasser. Darauf wird ein mit Wasser nicht mischbares Öl der Dichte 0,8 g/cm³ gegossen. Danach zeigt der Sensor am Boden den Gesamtdruck der Flüssigkeiten auf den Boden (ohne Luftdruck) mit {P} Pa an. Welche Masse hat das eingefüllte Öl, in kg? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Dik kenarlı kapta tabana etkiyen kuvvet, iki sıvının toplam ağırlığıdır: F = P·A = {P}·{A} = {=P*A} N → toplam kütle {=P*A/10} kg.", "In an upright-walled tank the force on the base is the total weight of both liquids: F = P·A = {P}·{A} = {=P*A} N → total mass {=P*A/10} kg.", "Bei senkrechten Wänden ist die Kraft auf den Boden das Gesamtgewicht beider Flüssigkeiten: F = P·A = {P}·{A} = {=P*A} N → Gesamtmasse {=P*A/10} kg."),
          w("Yağın kütlesi = {=P*A/10} − {ms} = {my} kg (yağın özkütlesi bu hesapta gerekmez).", "Mass of oil = {=P*A/10} − {ms} = {my} kg (the oil's density is not needed here).", "Masse des Öls = {=P*A/10} − {ms} = {my} kg (die Dichte des Öls wird hier nicht gebraucht).")]),
      },
      { // k3 akvaryuma yüzen oyuncak tekne bırakılır: basınç artışından teknenin kütlesi
        vars: { A: { values: [0.2, 0.25, 0.5] }, m: { values: [2, 4, 5] }, P1: { values: [3000, 4000] }, P2: "P1 + 10 * m / A" },
        answer: "m",
        distractors: ["P2 * A / 10", "(P2 - P1) * A", "(P2 - P1) / (10 * A)", "P1 * A / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 300;
          const d = depo(f, s, { w: 160, lh: k * v.P1 / 10000, sivi: SU(f), ekran: [FC(f, "önce: ", "before: ", "vorher: ") + f.n(v.P1) + " Pa", FC(f, "sonra: ", "after: ", "nachher: ") + f.n(v.P2) + " Pa"], ey: 116 });
          s.add(f.tekne(d.cx, d.ys + 6, "", 56));
          notlar(f, s, ["A = " + f.n(v.A) + " m²", "g = 10 m/s²"]);
          return s;
        },
        text: X((w) => w("Taban alanı {A} m² olan dik kenarlı bir akvaryumun tabanındaki sensör, suyun oluşturduğu basıncı {P1} Pa olarak gösteriyor. Akvaryuma bir oyuncak tekne bırakılıyor; tekne suda yüzüyor ve su taşmıyor. Sensör artık {P2} Pa gösteriyor. Teknenin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A sensor at the bottom of an upright-walled aquarium with a base area of {A} m² shows the pressure due to the water as {P1} Pa. A toy boat is put into the aquarium; it floats and no water spills. The sensor now shows {P2} Pa. What is the mass of the boat, in kg? (g = 10 m/s²)",
          "Ein Sensor am Boden eines Aquariums mit senkrechten Wänden und der Grundfläche {A} m² zeigt den Druck des Wassers mit {P1} Pa an. Ein Spielzeugboot wird ins Aquarium gesetzt; es schwimmt, und kein Wasser läuft über. Der Sensor zeigt nun {P2} Pa. Welche Masse hat das Boot, in kg? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Basınç artışı ΔP = {P2} − {P1} = {=P2-P1} Pa → tabana etkiyen kuvvetin artışı ΔF = ΔP·A = {=P2-P1}·{A} = {=(P2-P1)*A} N.", "Pressure rise ΔP = {P2} − {P1} = {=P2-P1} Pa → increase of the force on the base ΔF = ΔP·A = {=P2-P1}·{A} = {=(P2-P1)*A} N.", "Druckanstieg ΔP = {P2} − {P1} = {=P2-P1} Pa → Zunahme der Bodenkraft ΔF = ΔP·A = {=P2-P1}·{A} = {=(P2-P1)*A} N."),
          w("Yüzen tekne kendi ağırlığı kadar su yerini değiştirir; bu ek kuvvet teknenin ağırlığıdır: m = {=(P2-P1)*A}/10 = {m} kg.", "The floating boat displaces its own weight of water; this extra force is the boat's weight: m = {=(P2-P1)*A}/10 = {m} kg.", "Das schwimmende Boot verdrängt sein eigenes Gewicht an Wasser; diese Zusatzkraft ist sein Gewicht: m = {=(P2-P1)*A}/10 = {m} kg.")]),
      },
      { // k4 ters: su kulesindeki deponun su kütlesi bilinir → sensörün gösterdiği basınç (kPa)
        vars: { m: { values: [12, 18, 24] }, A: { values: [4, 6, 8] } },
        answer: "10 * m / A", unit: "kPa", decimals: 1,
        distractors: ["m / A", "100 * m / A", "m * A / 10", "10 * m / A + 100"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 16;
          depo(f, s, { w: 18 * v.A + 30, lh: k * v.m / v.A, ayak: true, kapak: true, sivi: SU(f), ekran: ["P = ? kPa"] });
          notlar(f, s, ["A = " + f.n(v.A) + " m²", FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.m) + " t", "g = 10 m/s²"]);
          return s;
        },
        text: X((w) => w("Bir köyün su kulesinin tepesindeki dik silindir biçimli deponun taban alanı {A} m²'dir ve depoda {m} ton su vardır. Deponun tabanındaki sensör, yalnız suyun oluşturduğu basıncı gösteriyor. Sensör kaç kPa gösterir? (g = 10 m/s²)",
          "The upright cylindrical tank on top of a village water tower has a base area of {A} m² and holds {m} tonnes of water. A sensor at the bottom of the tank shows only the pressure due to the water. What does the sensor show, in kPa? (g = 10 m/s²)",
          "Der senkrechte zylindrische Behälter auf einem Wasserturm eines Dorfes hat die Grundfläche {A} m² und enthält {m} Tonnen Wasser. Ein Sensor am Behälterboden zeigt nur den Druck des Wassers an. Wie viel kPa zeigt der Sensor? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Suyun ağırlığı G = {m}·1000·10 = {=m*10000} N; dik kenarlı kapta bu kuvvetin tamamı tabana etkir.", "Weight of the water G = {m}·1000·10 = {=m*10000} N; in an upright-walled tank all of it acts on the base.", "Gewicht des Wassers G = {m}·1000·10 = {=m*10000} N; bei senkrechten Wänden wirkt es ganz auf den Boden."),
          w("P = G/A = {=m*10000}/{A} = {=10000*m/A:0} Pa = {=10*m/A:1} kPa.", "P = G/A = {=m*10000}/{A} = {=10000*m/A:0} Pa = {=10*m/A:1} kPa.", "P = G/A = {=m*10000}/{A} = {=10000*m/A:0} Pa = {=10*m/A:1} kPa.")]),
      },
      { // k5 aracın yakıt deposu: basınçtan kütle, sonra hacim (litre)
        vars: { A: { values: [0.2, 0.25] }, P: { values: [600, 900, 1200] } },
        answer: "P * A / 7.5", unit: "L", decimals: 0,
        distractors: ["P * A / 10", "0.075 * P * A", "P * A / 75", "P * A / 0.75"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 600;
          depo(f, s, { w: 400 * v.A + 60, lh: k * v.P / 7500, kapak: true, cls: "liq2", sivi: FC(f, "benzin", "petrol", "Benzin"), ekran: ["P = " + f.n(v.P) + " Pa"] });
          notlar(f, s, ["A = " + f.n(v.A) + " m²", "d = 0,75 g/cm³", "g = 10 m/s²"]);
          return s;
        },
        text: X((w) => w("Bir aracın dik kenarlı yakıt deposunun taban alanı {A} m²'dir. Deponun tabanındaki sensör, benzinin oluşturduğu basıncı {P} Pa olarak gösteriyor. Benzinin özkütlesi 0,75 g/cm³ olduğuna göre depoda kaç litre benzin vardır? (g = 10 m/s²)",
          "A vehicle's upright-walled fuel tank has a base area of {A} m². A sensor at the bottom of the tank shows the pressure due to the petrol as {P} Pa. If the density of petrol is 0.75 g/cm³, how many litres of petrol are in the tank? (g = 10 m/s²)",
          "Der Kraftstofftank eines Fahrzeugs hat senkrechte Wände und die Grundfläche {A} m². Ein Sensor am Tankboden zeigt den Druck des Benzins mit {P} Pa an. Wie viele Liter Benzin sind im Tank, wenn die Dichte von Benzin 0,75 g/cm³ beträgt? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Benzinin ağırlığı = P·A = {P}·{A} = {=P*A} N → kütlesi m = {=P*A}/10 = {=P*A/10} kg.", "Weight of the petrol = P·A = {P}·{A} = {=P*A} N → mass m = {=P*A}/10 = {=P*A/10} kg.", "Gewicht des Benzins = P·A = {P}·{A} = {=P*A} N → Masse m = {=P*A}/10 = {=P*A/10} kg."),
          w("Hacim V = m/d = {=P*A/10}/0,75 = {=P*A/7.5} L (0,75 g/cm³ = 0,75 kg/L).", "Volume V = m/ρ = {=P*A/10}/0.75 = {=P*A/7.5} L (0.75 g/cm³ = 0.75 kg/L).", "Volumen V = m/ρ = {=P*A/10}/0,75 = {=P*A/7.5} L (0,75 g/cm³ = 0,75 kg/L).")]),
      },
    ],
  });


  // ---------- fiz10-basinc-seviye-gostergesi-orta (10 | basinc | orta) ----------
  // Göstergeler basıncı ölçer, seviyeyi/derinliği suya (1000 kg/m³) göre hesaplar: h_g = P/(1000·g). g = 10 m/s².
  QB.add({
    id: "fiz10-basinc-seviye-gostergesi-orta", subject: "fizik", topic: "basinc", grade: 10, level: 2,
    aile: "aile102",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 tuzlu gölde suya ayarlı derinlik ölçer → gerçek derinlik
        vars: { d: { values: [1.2, 1.25] }, hg: { values: [6, 12, 18] } },
        answer: "hg / d",
        distractors: ["hg * d", "hg", "hg / (d * d)", "hg * d * d"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          golSensor(f, s, { yd: 70 + 6 * v.hg / v.d, ekran: [FC(f, "ölçer: ", "gauge: ", "Anzeige: ") + f.n(v.hg) + " m"] });
          notlar(f, s, [FC(f, "tuzlu göl", "salt lake", "Salzsee"), "d = " + f.n(v.d) + " g/cm³"]);
          return s;
        },
        text: X((w) => w("Bir derinlik ölçer, sensörüne etkiyen suyun basıncını (açık hava basıncını saymadan) ölçüyor ve derinliği tatlı su (1 g/cm³) için hesaplayarak gösteriyor. Ölçerin sensörü, özkütlesi {d} g/cm³ olan çok tuzlu bir gölde bir tekneden suya sarkıtılıyor ve ölçer {hg} m gösteriyor. Sensörün gerçek derinliği kaç m'dir? (g = 10 m/s²)",
          "A depth gauge measures the water pressure on its sensor (not counting air pressure) and shows the depth calculated for fresh water (1 g/cm³). Its sensor is lowered from a boat into a very salty lake of density {d} g/cm³, and the gauge shows {hg} m. What is the true depth of the sensor, in m? (g = 10 m/s²)",
          "Ein Tiefenmesser misst den Wasserdruck auf seinen Sensor (ohne Luftdruck) und zeigt die für Süßwasser (1 g/cm³) berechnete Tiefe an. Sein Sensor wird von einem Boot in einen sehr salzigen See der Dichte {d} g/cm³ hinabgelassen, und das Gerät zeigt {hg} m an. Wie tief ist der Sensor wirklich, in m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Ölçülen basınç: P = 1000·10·{hg} = {=10000*hg} Pa (ölçer bu basıncı su için {hg} m'ye çevirmiş).", "Measured pressure: P = 1000·10·{hg} = {=10000*hg} Pa (the gauge converted it to {hg} m for water).", "Gemessener Druck: P = 1000·10·{hg} = {=10000*hg} Pa (das Gerät rechnete ihn für Wasser in {hg} m um)."),
          w("Tuzlu suda h = P/(d·g) = {=10000*hg}/({=1000*d}·10) = {=hg/d:1} m.", "In the salt water h = P/(ρ·g) = {=10000*hg}/({=1000*d}·10) = {=hg/d:1} m.", "Im Salzwasser h = P/(ρ·g) = {=10000*hg}/({=1000*d}·10) = {=hg/d:1} m.")]),
      },
      { // k2 cetvel ile gerçek seviye bilinir → sıvının özkütlesi
        vars: { H: { values: [80, 120, 150] }, d: { values: [0.7, 0.8, 0.9] }, hg: "d * H" },
        answer: "hg / H", unit: "g/cm³", decimals: 2,
        distractors: ["H / hg", "1 - hg / H", "hg * hg / (H * H)", "(H + hg) / (2 * H)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 0.9, o = depo(f, s, { w: 150, lh: k * v.H, cls: "liq2", ekran: [FC(f, "gösterge: ", "gauge: ", "Anzeige: ") + f.n(v.hg) + " cm"] });
          s.add(f.dimV(o.x + o.w - 18, o.ys, o.yb, ""));
          notlar(f, s, [FC(f, "cetvel: ", "dipstick: ", "Peilstab: ") + f.n(v.H) + " cm"]);
          return s;
        },
        text: X((w) => w("Bir deponun seviye göstergesi, tabandaki sensörün ölçtüğü sıvı basıncını seviyeye çevirirken sıvıyı su (1 g/cm³) kabul ediyor. Depoya bilinmeyen bir sıvı dolduruluyor. Sıvının yüksekliği bir cetvelle {H} cm ölçülürken gösterge {hg} cm gösteriyor. Sıvının özkütlesi kaç g/cm³'tür?",
          "The level gauge of a tank converts the liquid pressure measured by the bottom sensor into a level, assuming the liquid is water (1 g/cm³). The tank is filled with an unknown liquid. Its height is measured with a dipstick as {H} cm, while the gauge shows {hg} cm. What is the density of the liquid, in g/cm³?",
          "Die Füllstandsanzeige eines Tanks rechnet den vom Bodensensor gemessenen Flüssigkeitsdruck in einen Füllstand um und nimmt dabei Wasser (1 g/cm³) an. Der Tank wird mit einer unbekannten Flüssigkeit gefüllt. Mit einem Peilstab misst man {H} cm Höhe, die Anzeige zeigt {hg} cm. Welche Dichte hat die Flüssigkeit, in g/cm³?")),
        steps: X((w) => [
          w("Sensörün ölçtüğü basınç, {hg} cm su sütununun basıncına eşittir: P = 1·g·{hg} (g/cm³ ve cm ile).", "The pressure the sensor measures equals that of a {hg} cm water column: P = 1·g·{hg} (in g/cm³ and cm).", "Der gemessene Druck ist der einer {hg} cm hohen Wassersäule: P = 1·g·{hg} (in g/cm³ und cm)."),
          w("Aynı basıncı {H} cm sıvı oluşturur: d·g·{H} = 1·g·{hg} → d = {hg}/{H} = {=hg/H:2} g/cm³.", "The same pressure is made by {H} cm of the liquid: ρ·g·{H} = 1·g·{hg} → ρ = {hg}/{H} = {=hg/H:2} g/cm³.", "Denselben Druck erzeugen {H} cm der Flüssigkeit: ρ·g·{H} = 1·g·{hg} → ρ = {hg}/{H} = {=hg/H:2} g/cm³.")]),
      },
      { // k3 su + yağ katmanı: toplam yükseklik ve gösterge → yağ kalınlığı
        vars: { H: { values: [100, 120] }, hy: { values: [20, 30, 40] }, hg: "H - 0.2 * hy" },
        answer: "hy", unit: "cm", decimals: 0,
        distractors: ["H - hg", "(H - hg) / 0.8", "10 * (H - hg)", "2 * (H - hg)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 1.1, o = depo(f, s, { w: 150, lh: k * (v.H - v.hy), lh2: k * v.hy, cls: "liq", cls2: "liq2", sivi: SU(f), sivi2: FC(f, "yağ", "oil", "Öl"), ekran: [FC(f, "gösterge: ", "gauge: ", "Anzeige: ") + f.n(v.hg) + " cm"] });
          s.add(f.dimV(o.x + o.w - 18, o.ys, o.yb, ""));
          notlar(f, s, [FC(f, "toplam: ", "total: ", "gesamt: ") + f.n(v.H) + " cm", FC(f, "yağ: 0,8 g/cm³", "oil: 0.8 g/cm³", "Öl: 0,8 g/cm³")]);
          return s;
        },
        text: X((w) => w("Bir depoda su ve suyun üstünde, suyla karışmayan, özkütlesi 0,8 g/cm³ olan yağ vardır. Sıvıların toplam yüksekliği {H} cm'dir. Deponun seviye göstergesi tabandaki basıncı ölçüp seviyeyi depoda yalnız su (1 g/cm³) varmış gibi hesaplıyor ve {hg} cm gösteriyor. Yağ katmanının kalınlığı kaç cm'dir?",
          "A tank contains water with an oil of density 0.8 g/cm³ on top that does not mix with water. The total height of the liquids is {H} cm. The tank's level gauge measures the pressure at the bottom, calculates the level as if the tank held only water (1 g/cm³), and shows {hg} cm. How thick is the oil layer, in cm?",
          "Ein Tank enthält Wasser und darüber ein mit Wasser nicht mischbares Öl der Dichte 0,8 g/cm³. Die Gesamthöhe der Flüssigkeiten beträgt {H} cm. Die Füllstandsanzeige misst den Druck am Boden, rechnet den Füllstand so, als wäre nur Wasser (1 g/cm³) im Tank, und zeigt {hg} cm. Wie dick ist die Ölschicht, in cm?")),
        steps: X((w) => [
          w("Yağ kalınlığı x olsun. Tabandaki basınç su sütunu cinsinden: 1·({H} − x) + 0,8·x = {hg}.", "Let the oil thickness be x. The bottom pressure in terms of a water column: 1·({H} − x) + 0.8·x = {hg}.", "Die Öldicke sei x. Bodendruck als Wassersäule: 1·({H} − x) + 0,8·x = {hg}."),
          w("{H} − 0,2·x = {hg} → 0,2·x = {=H-hg:0} → x = {hy} cm.", "{H} − 0.2·x = {hg} → 0.2·x = {=H-hg:0} → x = {hy} cm.", "{H} − 0,2·x = {hg} → 0,2·x = {=H-hg:0} → x = {hy} cm.")]),
      },
      { // k4 deniz kıyısına göre ayarlı dalış bilgisayarı dağ gölünde → gerçek derinlik
        vars: { P0: { values: [70, 80, 85] }, hg: { values: [6, 10, 14] } },
        answer: "hg + (100 - P0) / 10",
        distractors: ["hg - (100 - P0) / 10", "hg", "hg * 100 / P0", "hg + (100 - P0)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          golSensor(f, s, { yd: 70 + 6 * (v.hg + (100 - v.P0) / 10), ekran: [FC(f, "bilgisayar: ", "computer: ", "Computer: ") + f.n(v.hg) + " m"] });
          notlar(f, s, [FC(f, "dağ gölü (tatlı su)", "mountain lake (fresh water)", "Bergsee (Süßwasser)"), "P₀ = " + f.n(v.P0) + " kPa"]);
          return s;
        },
        text: X((w) => w("Bir dalış bilgisayarı, sensörüne etkiyen toplam (mutlak) basıncı ölçüyor; bundan deniz kıyısındaki açık hava basıncı olan 100 kPa'ı çıkarıp kalan basınçtan derinliği su (1000 kg/m³) için hesaplıyor. Bu bilgisayar, açık hava basıncının {P0} kPa olduğu yüksek bir dağ gölünde (tatlı su) kullanılıyor ve {hg} m gösteriyor. Dalgıcın gerçek derinliği kaç m'dir? (g = 10 m/s²)",
          "A dive computer measures the total (absolute) pressure on its sensor; it subtracts 100 kPa, the air pressure at the seaside, and calculates the depth from the rest for water (1000 kg/m³). The computer is used in a high mountain lake (fresh water) where the air pressure is {P0} kPa, and it shows {hg} m. What is the diver's true depth, in m? (g = 10 m/s²)",
          "Ein Tauchcomputer misst den gesamten (absoluten) Druck auf seinen Sensor; er zieht 100 kPa, den Luftdruck an der Küste, ab und berechnet aus dem Rest die Tiefe für Wasser (1000 kg/m³). Der Computer wird in einem hoch gelegenen Bergsee (Süßwasser) mit dem Luftdruck {P0} kPa benutzt und zeigt {hg} m. Wie tief ist der Taucher wirklich, in m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Ölçülen toplam basınç: P = 100 + 1000·10·{hg}/1000 = {=100+10*hg} kPa.", "Measured total pressure: P = 100 + 1000·10·{hg}/1000 = {=100+10*hg} kPa.", "Gemessener Gesamtdruck: P = 100 + 1000·10·{hg}/1000 = {=100+10*hg} kPa."),
          w("Gölde suyun oluşturduğu basınç {=100+10*hg} − {P0} = {=100+10*hg-P0} kPa → h = {=100+10*hg-P0}/10 = {=hg+(100-P0)/10:1} m.", "In the lake the water's pressure is {=100+10*hg} − {P0} = {=100+10*hg-P0} kPa → h = {=100+10*hg-P0}/10 = {=hg+(100-P0)/10:1} m.", "Im See ist der Wasserdruck {=100+10*hg} − {P0} = {=100+10*hg-P0} kPa → h = {=100+10*hg-P0}/10 = {=hg+(100-P0)/10:1} m.")]),
      },
      { // k5 zeytinyağı tankı: suya ayarlı gösterge okuması → yağın kütlesi
        vars: { hg: { values: [0.8, 1.2, 1.6] }, A: { values: [2, 3] } },
        answer: "1000 * hg * A", unit: "kg", decimals: 0,
        distractors: ["900 * hg * A", "1000 * hg * A / 0.9", "810 * hg * A", "100 * hg * A"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          depo(f, s, { w: 40 * v.A + 60, lh: 75 * v.hg / 0.9, kapak: true, cls: "liq2", sivi: FC(f, "zeytinyağı", "olive oil", "Olivenöl"), ekran: [FC(f, "gösterge: ", "gauge: ", "Anzeige: ") + f.n(v.hg) + " m"] });
          notlar(f, s, ["A = " + f.n(v.A) + " m²", "d = 0,9 g/cm³"]);
          return s;
        },
        text: X((w) => w("Bir zeytinyağı fabrikasındaki dik kenarlı tankın taban alanı {A} m²'dir. Tankın seviye göstergesi tabandaki basıncı ölçüp seviyeyi sıvı su (1000 kg/m³) imiş gibi hesaplıyor. Tank, özkütlesi 0,9 g/cm³ olan zeytinyağıyla doluyken gösterge {hg} m gösteriyor. Tanktaki zeytinyağının kütlesi kaç kg'dır? (g = 10 m/s²)",
          "An upright-walled tank in an olive oil factory has a base area of {A} m². Its level gauge measures the pressure at the bottom and calculates the level as if the liquid were water (1000 kg/m³). When the tank holds olive oil of density 0.9 g/cm³, the gauge shows {hg} m. What is the mass of the olive oil in the tank, in kg? (g = 10 m/s²)",
          "Ein Tank mit senkrechten Wänden in einer Olivenölfabrik hat die Grundfläche {A} m². Seine Füllstandsanzeige misst den Druck am Boden und rechnet den Füllstand so, als wäre die Flüssigkeit Wasser (1000 kg/m³). Mit Olivenöl der Dichte 0,9 g/cm³ zeigt sie {hg} m an. Welche Masse hat das Olivenöl im Tank, in kg? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Ölçülen basınç P = 1000·10·{hg} = {=10000*hg} Pa. Dik kenarlı tankta yağın ağırlığı G = P·A = {=10000*hg}·{A} = {=10000*hg*A} N.", "Measured pressure P = 1000·10·{hg} = {=10000*hg} Pa. In an upright-walled tank the oil's weight is G = P·A = {=10000*hg}·{A} = {=10000*hg*A} N.", "Gemessener Druck P = 1000·10·{hg} = {=10000*hg} Pa. Bei senkrechten Wänden ist das Gewicht des Öls G = P·A = {=10000*hg}·{A} = {=10000*hg*A} N."),
          w("m = G/g = {=1000*hg*A} kg. (Yağın gerçek yüksekliği {hg}/0,9 = {=hg/0.9:2} m'dir ama kütle için gerekmez.)", "m = G/g = {=1000*hg*A} kg. (The true oil height is {hg}/0.9 = {=hg/0.9:2} m, but it is not needed for the mass.)", "m = G/g = {=1000*hg*A} kg. (Die wahre Ölhöhe ist {hg}/0,9 = {=hg/0.9:2} m, wird für die Masse aber nicht gebraucht.)")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
