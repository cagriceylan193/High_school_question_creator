// FİZİK · enerji (9. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile100.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz9-enerji-donusum-yukseklik-kolay: başka biçimdeki enerjinin tamamı çekim potansiyel enerjisine (E = m·g·h, g = 10 m/s²) ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const isInt = (e) => `abs((${e}) - round(${e})) < 0.000001`;
    const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) > 0.05`); return out; };
    const lbl = (f, x, y, s, a) => f.text(x, y, s, { halo: true, a: a || "middle" });
    const sabit = X((w) => w("(g = 10 m/s²; kayıplar ihmal ediliyor.)", "(g = 10 m/s²; losses are neglected.)", "(g = 10 m/s²; Verluste werden vernachlässigt.)"));
    const tx = (tr, en, de) => X((w, d) => w(tr, en, de) + " " + sabit[d]);
    const hk = (E, m) => [`${E} / (10 * ${m})`, `1000 * ${E} / ${m}`, `200 * ${E} / ${m}`, `10000 * ${E} / ${m}`];
    QB.add({
      id: "fiz9-enerji-donusum-yukseklik-kolay", subject: "fizik", topic: "enerji", grade: 9, level: 1,
      aile: "enerji-donusum-yukseklik", celdiriciIsaret: true,
      unit: "m", decimals: 1,
      scenarios: [
        { // k1 besinin kimyasal enerjisi → merdiven çıkan kişinin potansiyel enerjisi
          vars: { E: { values: [120, 150, 200, 240, 300] }, m: { values: [50, 60, 75, 80] }, h: "100 * E / m" },
          where: [isInt("h"), ...dist(["h", ...hk("E", "m")])],
          answer: "h", distractors: hk("E", "m"),
          figure: (v, f) => {
            const s = f.svg(340, 200), st = [];
            for (let k = 0; k < 7; k++) st.push([90 + 24 * k, 156 - 20 * k], [114 + 24 * k, 156 - 20 * k]);
            s.add(f.ground(10, 330, 176), f.polyline([[90, 176], ...st], "ln"), f.insan(52, 176, ""),
              f.dimV(300, 36, 176, "h = ?"), lbl(f, 52, 112, "m = " + f.$("m") + " kg"),
              lbl(f, 20, 20, FC(f, "çikolata: ", "chocolate: ", "Schokolade: ") + f.$("E") + " kJ", "start"));
            return s;
          },
          text: tx("Bir çikolatanın sağladığı enerji {E} kJ'dür. Kütlesi {m} kg olan bir kişi bu enerjinin tamamını merdiven çıkarak potansiyel enerjiye dönüştürebilseydi en fazla kaç m yükselebilirdi?",
            "A chocolate bar provides {E} kJ of energy. If a person of mass {m} kg could turn all of this energy into potential energy by climbing stairs, how many metres could the person rise at most?",
            "Ein Schokoriegel liefert {E} kJ Energie. Könnte eine Person der Masse {m} kg diese Energie beim Treppensteigen vollständig in potentielle Energie umwandeln, wie viele Meter könnte sie höchstens aufsteigen?"),
          steps: X((w) => [
            w("Besindeki kimyasal enerji çekim potansiyel enerjisine dönüşür: E = m·g·h. Önce birimi çevir: {E} kJ = {=1000*E} J.", "The chemical energy of the food turns into gravitational potential energy: E = m·g·h. Convert first: {E} kJ = {=1000*E} J.", "Die chemische Energie der Nahrung wird zu potentieller Energie: E = m·g·h. Zuerst umrechnen: {E} kJ = {=1000*E} J."),
            w("h = E / (m·g) = {=1000*E} / ({m} · 10) = {h} m.", "h = E / (m·g) = {=1000*E} / ({m} · 10) = {h} m.", "h = E / (m·g) = {=1000*E} / ({m} · 10) = {h} m.")]),
        },
        { // k2 bataryanın elektrik enerjisi → vinçle kaldırılabilecek en büyük kütle (ters bilinmeyen)
          unit: "kg",
          vars: { E: { values: [36, 40, 48, 54] }, h: { values: [10, 12, 15, 20, 30] }, m: "100 * E / h" },
          where: [isInt("m"), ...dist(["m", ...hk("E", "h")])],
          answer: "m", distractors: hk("E", "h"),
          figure: (v, f) => {
            const s = f.svg(340, 200), mx = 230, my = 34;
            s.add(f.line(180, 16, 280, 16, "ln thick"), f.line(mx, 16, mx, my - 14), f.makara(mx, my, 14), f.ground(10, 330, 176),
              f.box(40, 146, 60, 30, FC(f, "motor", "motor", "Motor")), f.line(100, 158, mx - 14, my), f.line(mx + 14, my, mx + 14, 150),
              f.box(mx - 4, 150, 36, 26, "m"), f.rect(mx - 4, 74, 36, 26, "ghost"), f.dimV(318, 100, 176, "h = " + f.$("h") + " m", true),
              f.battery(30, 110, 100, 110, ""), lbl(f, 65, 88, FC(f, "batarya: ", "battery: ", "Akku: ") + f.$("E") + " kJ"));
            return s;
          },
          text: tx("Tam dolu bir bataryada {E} kJ enerji depolanmıştır. Bu enerjinin tamamı küçük bir elektrikli vinç motoruyla bir yükü yerden {h} m yüksekliğe çıkarmak için kullanılırsa en fazla kaç kg kütleli yük kaldırılabilir?",
            "A fully charged battery stores {E} kJ of energy. If all of this energy is used by a small electric winch motor to raise a load {h} m above the ground, what is the largest mass, in kg, that can be lifted?",
            "Ein voll geladener Akku speichert {E} kJ Energie. Wird diese Energie vollständig von einem kleinen elektrischen Windenmotor genutzt, um eine Last {h} m über den Boden zu heben, wie groß darf die Masse der Last höchstens sein (in kg)?"),
          steps: X((w) => [
            w("Elektrik enerjisi yükün çekim potansiyel enerjisine dönüşür: E = m·g·h; {E} kJ = {=1000*E} J.", "Electrical energy becomes the load's gravitational potential energy: E = m·g·h; {E} kJ = {=1000*E} J.", "Elektrische Energie wird zur potentiellen Energie der Last: E = m·g·h; {E} kJ = {=1000*E} J."),
            w("m = E / (g·h) = {=1000*E} / (10 · {h}) = {m} kg.", "m = E / (g·h) = {=1000*E} / (10 · {h}) = {m} kg.", "m = E / (g·h) = {=1000*E} / (10 · {h}) = {m} kg.")]),
        },
        { // k3 sıkışmış yayın esneklik enerjisi → sürtünmesiz rampada yükselen oyuncak blok (cm)
          unit: "cm",
          vars: { E: { values: [0.1, 0.15, 0.2, 0.3] }, m: { values: [20, 25, 40, 50] }, h: "10000 * E / m" },
          where: [isInt("h"), ...dist(["h", "100 * E / m", "100000 * E / m", "20000 * E / m", "5000 * E / m"])],
          answer: "h", distractors: ["100 * E / m", "100000 * E / m", "20000 * E / m", "5000 * E / m"],
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.yayAtici({ xW: 20, yz: 160, xb: 66, bw: 34, bh: 24, tur: "block", ad: "m", x2: 330, rampa: { x: 150, L: 120, aci: 35, et: "h = ?" } }),
              lbl(f, 30, 104, "E = " + f.$("E") + " J", "start"), lbl(f, 30, 124, "m = " + f.$("m") + " g", "start"));
            return s;
          },
          text: tx("Oyuncak bir fırlatıcının sıkıştırılmış yayında {E} J esneklik potansiyel enerjisi vardır. Yay serbest bırakılınca {m} g kütleli küçük bir blok sürtünmesiz yatay yolda ilerleyip sürtünmesiz bir rampaya tırmanıyor. Blok rampada yerden en fazla kaç cm yükselir?",
            "The compressed spring of a toy launcher stores {E} J of elastic potential energy. When the spring is released, a small block of mass {m} g moves along a frictionless horizontal track and climbs a frictionless ramp. How many centimetres above the ground can the block rise at most?",
            "Die zusammengedrückte Feder eines Spielzeugwerfers speichert {E} J Spannenergie. Beim Loslassen bewegt sich ein kleiner Klotz der Masse {m} g über eine reibungsfreie waagerechte Bahn und eine reibungsfreie Rampe hinauf. Wie viele Zentimeter über den Boden steigt der Klotz höchstens?"),
          steps: X((w) => [
            w("Yayın esneklik enerjisi, en yüksek noktada tamamen çekim potansiyel enerjisine dönüşür: E = m·g·h; m = {m} g = {=m/1000} kg.", "At the highest point the spring's elastic energy has turned completely into gravitational potential energy: E = m·g·h; m = {m} g = {=m/1000} kg.", "Am höchsten Punkt ist die Spannenergie vollständig zu potentieller Energie geworden: E = m·g·h; m = {m} g = {=m/1000} kg."),
            w("h = E / (m·g) = {E} / ({=m/1000} · 10) = {=100*E/m} m = {h} cm.", "h = E / (m·g) = {E} / ({=m/1000} · 10) = {=100*E/m} m = {h} cm.", "h = E / (m·g) = {E} / ({=m/1000} · 10) = {=100*E/m} m = {h} cm.")]),
        },
        { // k4 baraj: suyun çekim potansiyel enerjisi → en fazla elektrik enerjisi (MJ; bilinmeyen enerji)
          unit: "MJ",
          vars: { m: { values: [2, 5, 10, 20] }, h: { values: [40, 60, 80, 120] }, E: "m * h / 100" },
          where: dist(["E", "m * h / 1000", "m * h / 200", "10 * m * h", "m * h"]),
          answer: "E", distractors: ["m * h / 1000", "m * h / 200", "10 * m * h", "m * h"],
          figure: (v, f) => {
            const s = f.svg(340, 200);
            s.add(f.rect(20, 40, 130, 136, "liq"), f.line(20, 40, 150, 40, "liq-edge"), f.poly([[150, 26], [172, 26], [196, 176], [150, 176]], "obj"),
              f.line(160, 168, 230, 168, "ln thick"), f.box(230, 152, 54, 24, FC(f, "türbin", "turbine", "Turbine")), f.ground(10, 330, 176),
              f.dimV(318, 40, 164, "h = " + f.$("h") + " m", true), lbl(f, 85, 96, "m = " + f.$("m") + " ton"));
            return s;
          },
          text: tx("Bir barajın gölündeki su yüzeyi, aşağıdaki türbinlerden {h} m yüksektedir. Gölden {m} ton suyun türbinlere inmesiyle bu suyun çekim potansiyel enerjisinin tamamı elektrik enerjisine dönüşseydi en fazla kaç MJ elektrik enerjisi elde edilirdi?",
            "The water surface of a dam's reservoir is {h} m above the turbines below. If {m} tonnes of water flowed down to the turbines and all of its gravitational potential energy turned into electrical energy, how many megajoules of electrical energy would be obtained at most?",
            "Die Wasseroberfläche eines Stausees liegt {h} m über den Turbinen darunter. Würde die potentielle Energie von {m} t Wasser, das zu den Turbinen hinabfließt, vollständig in elektrische Energie umgewandelt, wie viele Megajoule elektrische Energie erhielte man höchstens?"),
          steps: X((w) => [
            w("Suyun çekim potansiyel enerjisi elektrik enerjisine dönüşür: E = m·g·h; m = {m} ton = {=1000*m} kg.", "The water's gravitational potential energy becomes electrical energy: E = m·g·h; m = {m} t = {=1000*m} kg.", "Die potentielle Energie des Wassers wird zu elektrischer Energie: E = m·g·h; m = {m} t = {=1000*m} kg."),
            w("E = {=1000*m} · 10 · {h} = {=10000*m*h} J = {E} MJ.", "E = {=1000*m} · 10 · {h} = {=10000*m*h} J = {E} MJ.", "E = {=1000*m} · 10 · {h} = {=10000*m*h} J = {E} MJ.")]),
        },
        { // k5 bisikletlinin kinetik enerjisi → pedal çevirmeden yokuşta çıkabileceği yükseklik
          vars: { E: { values: [2.4, 3.2, 4, 4.8] }, m: { values: [60, 80] }, h: "100 * E / m" },
          where: [isInt("h"), ...dist(["h", ...hk("E", "m")])],
          answer: "h", distractors: hk("E", "m"),
          figure: (v, f) => {
            const s = f.svg(340, 200), o = { x: 110, yb: 176, L: 210, aci: 24, zemin: true, aciEt: "" }, [px, py] = f.egikNokta(o, 0.72);
            s.add(f.ground(10, 110, 176), f.egikDuzlem(o), f.simge("bike", 56, 162), f.line(px, py, 330, py, "dash"), f.dimV(326, py, 176, "h = ?", true),
              lbl(f, 56, 118, "E_k = " + f.$("E") + " kJ"), lbl(f, 56, 138, "m = " + f.$("m") + " kg"));
            return s;
          },
          text: tx("Bisikletiyle birlikte kütlesi {m} kg olan bir bisikletli, yokuşun dibine kinetik enerjisi {E} kJ iken geliyor ve pedal çevirmeden yokuşa tırmanıyor. Sürtünme ve hava direnci yoksa bisikletli yokuşun dibinden en fazla kaç m yükseğe çıkabilir?",
            "A cyclist whose mass together with the bicycle is {m} kg reaches the foot of a hill with {E} kJ of kinetic energy and coasts up the hill without pedalling. With no friction or air resistance, how many metres above the foot of the hill can the cyclist rise at most?",
            "Ein Radfahrer, dessen Masse zusammen mit dem Fahrrad {m} kg beträgt, erreicht den Fuß eines Hügels mit {E} kJ kinetischer Energie und rollt ohne zu treten hinauf. Wie viele Meter über den Fuß des Hügels kann er ohne Reibung und Luftwiderstand höchstens steigen?"),
          steps: X((w) => [
            w("Kinetik enerji, durduğu noktada tamamen çekim potansiyel enerjisine dönüşür: E<sub>k</sub> = m·g·h; {E} kJ = {=1000*E} J.", "At the point where it stops, the kinetic energy has turned completely into gravitational potential energy: E<sub>k</sub> = m·g·h; {E} kJ = {=1000*E} J.", "Am Haltepunkt ist die kinetische Energie vollständig zu potentieller Energie geworden: E<sub>k</sub> = m·g·h; {E} kJ = {=1000*E} J."),
            w("h = {=1000*E} / ({m} · 10) = {h} m.", "h = {=1000*E} / ({m} · 10) = {h} m.", "h = {=1000*E} / ({m} · 10) = {h} m.")]),
        },
      ],
    });
  }
})();
