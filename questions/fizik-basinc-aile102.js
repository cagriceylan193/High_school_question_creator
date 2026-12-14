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
    const x1 = 10, x2 = 250, ys = o.ys || 70, yb = 186, cx = 120, yd = o.yd;
    if (o.dag) s.add(f.path(`M${x1} ${ys} L60 18 L100 46 L150 8 L210 ${ys}`, "ghost"));
    s.add(f.rect(x1, ys, x2 - x1, yb - ys, "liq"), f.line(x1, ys, x2, ys, "liq-edge"), f.ground(x1, x2, yb));
    s.add(f.tekne(cx, ys, "", 70), f.line(cx, ys - 6, cx, yd - 8), f.rect(cx - 5, yd - 8, 10, 16, "obj", 3));
    s.add(f.polyline([[cx + 30, ys - 8], [260, ys - 8], [260, 130]], "thin"));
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


  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
