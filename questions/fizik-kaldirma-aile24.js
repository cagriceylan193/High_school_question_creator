// FİZİK · kaldırma kuvveti (10. sınıf, kolay) — aile-24 (#33): sıvıda bırakılan cismin net kuvveti, sıvı özkütlesini karşılaştırma, ip gerilmesi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile24.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // havuz: sıvılı geniş kap (x 20…220, sıvı yüzeyi y = 60, taban y = 170) ve sağda bilgi satırları
  function havuz(f, satirlar, cls) {
    const s = f.svg(340, 186);
    s.add(f.kapSivi(20, 40, 200, 130, 110, { kind: "akvaryum", cls: cls || "liq" }));
    (satirlar || []).forEach((t, i) => s.add(f.text(234, 56 + i * 28, t[0], { a: "start", cls: t[1] || "", halo: true })));
    return s;
  }
  // hidrometre: alt ucu ağırlıklı ince tüp; (x, ys) sıvı yüzeyi, d batan boy (px)
  function hidrometre(f, x, ys, d) {
    return f.rect(x - 5, ys - 50, 10, 50 + d - 14, "obj", 4) + f.circle(x, ys + d - 9, 9, "obj") + f.dot(x, ys + d - 9, 3);
  }

  // ---------- Aile "kaldirma-net-kuvvet" (10 | kaldirma | kolay): sıvıya bırakılan cisme etki eden net kuvvet ----------
  QB.add({
    id: "fiz10-kaldirma-net-kuvvet-kolay", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
    aile: "kaldirma-net-kuvvet",
    unit: "N", decimals: 2,
    scenarios: [
      { // k1 taş suya bırakılıyor: aşağı yönlü net kuvvet
        vars: { V: { values: [100, 200, 250, 400] }, d: { values: [2.5, 3, 4, 7.5] } },
        where: [E2("(d - 1) * V / 100")],
        answer: "(d - 1) * V / 100",
        distractors: ["d * V / 100", "V / 100", "(d + 1) * V / 100", "(d - 1) * V / 1000"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " cm³"], ["d = " + f.n(v.d) + " g/cm³"], [FC(f, "F (net) = ?", "F (net) = ?", "F (netto) = ?"), "b"]]);
          s.add(f.cisimSekli(110, 110, 44, 30, "tas", {}), f.arrow(110, 128, 110, 160, "acc", 7));
          return s;
        },
        text: X((w) => w("Hacmi {V} cm³ ve özkütlesi {d} g/cm³ olan bir taş, su dolu bir havuzda tamamen suyun içindeyken serbest bırakılıyor. Bırakıldığı anda taşa etki eden net kuvvet kaç N'dur? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²)",
          "A stone with a volume of {V} cm³ and a density of {d} g/cm³ is released while fully under water in a pool. What is the net force on the stone at the moment of release, in N? (Density of water 1 g/cm³, g = 10 m/s²)",
          "Ein Stein mit {V} cm³ Volumen und {d} g/cm³ Dichte wird vollständig unter Wasser in einem Becken losgelassen. Wie groß ist die Nettokraft im Moment des Loslassens, in N? (Wasser 1 g/cm³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Ağırlık: G = {=d*V} g · 10 = {=d*V/100:2} N; kaldırma: F = {V} g su · 10 = {=V/100:2} N.", "Weight: G = {=d*V} g · 10 = {=d*V/100:2} N; buoyancy: F = {V} g of water · 10 = {=V/100:2} N.", "Gewicht: G = {=d*V} g · 10 = {=d*V/100:2} N; Auftrieb: F = {V} g Wasser · 10 = {=V/100:2} N."),
          w("Net kuvvet (aşağı): {=d*V/100:2} − {=V/100:2} = {=(d-1)*V/100:2} N.", "Net force (down): {=d*V/100:2} − {=V/100:2} = {=(d-1)*V/100:2} N.", "Nettokraft (nach unten): {=d*V/100:2} − {=V/100:2} = {=(d-1)*V/100:2} N.")]),
      },
      { // k2 su altında tutulan top bırakılıyor: yukarı net kuvvet
        vars: { V: { values: [500, 800, 1000, 1500] }, d: { values: [0.2, 0.25, 0.4, 0.5] } },
        where: [E2("(1 - d) * V / 100")],
        answer: "(1 - d) * V / 100",
        distractors: ["V / 100", "d * V / 100", "(1 + d) * V / 100", "(1 - d) * V / 1000"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " cm³"], ["d = " + f.n(v.d) + " g/cm³"], [FC(f, "F (net) = ?", "F (net) = ?", "F (netto) = ?"), "b"]]);
          s.add(f.cisimSekli(110, 130, 36, 36, "top", {}), f.arrow(110, 112, 110, 76, "acc", 7));
          return s;
        },
        text: X((w) => w("Bir çocuk, hacmi {V} cm³ ve ortalama özkütlesi {d} g/cm³ olan bir topu havuzda tamamen suyun içine bastırıp bırakıyor. Bırakıldığı anda topa etki eden net kuvvet kaç N'dur? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²)",
          "A child pushes a ball with a volume of {V} cm³ and an average density of {d} g/cm³ fully under the water in a pool and lets it go. What is the net force on the ball at the moment of release, in N? (Density of water 1 g/cm³, g = 10 m/s²)",
          "Ein Kind drückt einen Ball mit {V} cm³ Volumen und mittlerer Dichte {d} g/cm³ ganz unter Wasser und lässt ihn los. Wie groß ist die Nettokraft im Moment des Loslassens, in N? (Wasser 1 g/cm³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kaldırma: {=V/100:2} N; ağırlık: {=d*V/100:2} N.", "Buoyancy: {=V/100:2} N; weight: {=d*V/100:2} N.", "Auftrieb: {=V/100:2} N; Gewicht: {=d*V/100:2} N."),
          w("Net kuvvet (yukarı): {=V/100:2} − {=d*V/100:2} = {=(1-d)*V/100:2} N.", "Net force (up): {=V/100:2} − {=d*V/100:2} = {=(1-d)*V/100:2} N.", "Nettokraft (nach oben): {=V/100:2} − {=d*V/100:2} = {=(1-d)*V/100:2} N.")]),
      },
      { // k3 denizaltının asılı kalması için alınacak su
        vars: { V: { values: [500, 800, 1200, 1500] }, m: { values: [420, 650, 700, 1000, 1100] } },
        where: ["V > m"],
        answer: "V - m", decimals: 0, unit: "t",
        distractors: ["V", "m", "V + m", "(V - m) / 2"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " m³"], ["m = " + f.n(v.m) + " t"], [FC(f, "su = ?", "water = ?", "Wasser = ?"), "b"]], "liq3");
          s.add(f.rect(60, 100, 110, 34, "obj", 17), f.rect(100, 88, 26, 14, "obj", 3), f.rect(85, 120, 60, 10, "liq"));
          return s;
        },
        text: X((w) => w("Dış hacmi {V} m³ olan bir denizaltının tankları boşken kütlesi {m} t'dur. Denizaltının su altında ne batıp ne yükselerek asılı kalabilmesi için tanklarına kaç t su alması gerekir? (Suyun özkütlesi 1 t/m³)",
          "A submarine with an outer volume of {V} m³ has a mass of {m} t with empty tanks. How many tonnes of water must it take into its tanks to hover under water, neither sinking nor rising? (Density of water 1 t/m³)",
          "Ein U-Boot mit {V} m³ Außenvolumen hat mit leeren Tanks {m} t Masse. Wie viele Tonnen Wasser muss es in die Tanks aufnehmen, um unter Wasser zu schweben? (Dichte von Wasser 1 t/m³)")),
        steps: X((w) => [
          w("Tamamen batmışken kaldırma kuvveti {V} t suyun ağırlığına eşittir.", "Fully submerged, the buoyancy equals the weight of {V} t of water.", "Ganz getaucht entspricht der Auftrieb dem Gewicht von {V} t Wasser."),
          w("Asılı kalmak için toplam kütle {V} t olmalı: alınacak su = {V} − {m} = {=V-m} t.", "To hover, the total mass must be {V} t: water to take in = {V} − {m} = {=V-m} t.", "Zum Schweben muss die Gesamtmasse {V} t sein: Wasser = {V} − {m} = {=V-m} t.")]),
      },
      { // k4 su altında bırakılan mantarın ilk ivmesi
        vars: { d: { values: [0.2, 0.25, 0.4, 0.5] } },
        answer: "(1 - d) * 10 / d", decimals: 1, unit: "m/s²",
        distractors: ["10 / d", "(1 - d) * 10", "10", "d * 10 / (1 - d)"],
        figure: (v, f) => {
          const s = havuz(f, [["d = " + f.n(v.d) + " g/cm³"], [FC(f, "su direnci yok", "no water drag", "ohne Wasserwiderstand"), "mut"], ["a = ?", "b"]]);
          s.add(f.cisimSekli(110, 135, 34, 24, "mantar", {}), f.arrow(110, 120, 110, 84, "acc", 7));
          return s;
        },
        text: X((w) => w("Özkütlesi {d} g/cm³ olan bir mantar tıpa, bir akvaryumda tamamen suyun içindeyken serbest bırakılıyor. Suyun direnci önemsiz olduğuna göre tıpanın bırakıldığı andaki ivmesi kaç m/s²'dir? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²)",
          "A cork stopper with a density of {d} g/cm³ is released while fully under water in an aquarium. Ignoring water drag, what is its acceleration at the moment of release, in m/s²? (Density of water 1 g/cm³, g = 10 m/s²)",
          "Ein Korken mit {d} g/cm³ Dichte wird vollständig unter Wasser in einem Aquarium losgelassen. Ohne Wasserwiderstand: Wie groß ist seine Beschleunigung im Moment des Loslassens, in m/s²? (Wasser 1 g/cm³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Hacim V olsun: net kuvvet (1 − {d})·V·g, kütle {d}·V.", "Let the volume be V: net force (1 − {d})·V·g, mass {d}·V.", "Volumen V: Nettokraft (1 − {d})·V·g, Masse {d}·V."),
          w("a = (1 − {d})·10 / {d} = {=(1-d)*10/d:1} m/s².", "a = (1 − {d})·10 / {d} = {=(1-d)*10/d:1} m/s².", "a = (1 − {d})·10 / {d} = {=(1-d)*10/d:1} m/s².")]),
      },
      { // k5 dalgıcın askıda kalması için kurşun kütlesi
        vars: { V: { values: [80, 90, 100, 110] }, M: { values: [74, 78, 85, 96] } },
        where: ["V > M"],
        answer: "V - M", decimals: 0, unit: "kg",
        distractors: ["V", "M", "V + M", "(V - M) / 2"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " L"], ["M = " + f.n(v.M) + " kg"], [FC(f, "kurşun = ?", "lead = ?", "Blei = ?"), "b"]], "liq3");
          s.add(f.kisi(110, 150, 70, 1));
          return s;
        },
        text: X((w) => w("Ekipmanıyla birlikte hacmi {V} L ve kütlesi {M} kg olan bir dalgıç, suyun içinde ne batıp ne yükselerek dengede kalmak istiyor. Beline takması gereken kurşun ağırlığın kütlesi kaç kg'dır? (Suyun özkütlesi 1 kg/L; kurşunun hacmi önemsizdir.)",
          "A diver whose volume with equipment is {V} L and whose mass is {M} kg wants to stay balanced under water, neither sinking nor rising. What mass of lead must the diver wear on the belt, in kg? (Density of water 1 kg/L; the lead's volume is negligible.)",
          "Eine Taucherin hat mit Ausrüstung {V} L Volumen und {M} kg Masse und will unter Wasser schweben. Wie viel Blei muss sie am Gürtel tragen, in kg? (Wasser 1 kg/L; das Bleivolumen ist vernachlässigbar.)")),
        steps: X((w) => [
          w("Kaldırma kuvveti {V} kg suyun ağırlığıdır; denge için toplam kütle {V} kg olmalı.", "The buoyancy is the weight of {V} kg of water; for balance the total mass must be {V} kg.", "Der Auftrieb entspricht {V} kg Wasser; im Gleichgewicht muss die Gesamtmasse {V} kg sein."),
          w("Kurşun = {V} − {M} = {=V-M} kg.", "Lead = {V} − {M} = {=V-M} kg.", "Blei = {V} − {M} = {=V-M} kg.")]),
      },
    ],
  });

  // ---------- Aile "kaldirma-sivi-karsilastirma" (10 | kaldirma | kolay): aynı yüzen cisimle sıvıların özkütlesini karşılaştırma ----------
  QB.add({
    id: "fiz10-kaldirma-sivi-karsilastirma-kolay", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
    aile: "kaldirma-sivi-karsilastirma",
    unit: "g/cm³", decimals: 2,
    scenarios: [
      { // k1 hidrometrenin batan hacmi
        vars: { V1: { values: [30, 40, 60] }, V2: { values: [24, 25, 32, 48, 50] } },
        where: ["V1 != V2", E2("V1 / V2")],
        answer: "V1 / V2",
        distractors: ["V2 / V1", "V1 - V2", "V1 * V2 / 100", "(V1 + V2) / V2"],
        figure: (v, f) => {
          const s = f.svg(340, 180);
          s.add(f.kapSivi(30, 50, 100, 120, 90, { cls: "liq" }), hidrometre(f, 80, 80, 60), f.kapSivi(200, 50, 100, 120, 90, { cls: "liq2" }), hidrometre(f, 250, 80, 60 * v.V2 / v.V1),
            f.text(80, 20, FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.V1) + " cm³", { halo: true }), f.text(250, 20, "X: " + f.n(v.V2) + " cm³", { halo: true }));
          return s;
        },
        text: X((w) => w("Bir hidrometre (yüzen ölçü tüpü) suda yüzerken {V1} cm³'lük kısmı suyun içinde kalıyor. Aynı hidrometre X sıvısında yüzerken {V2} cm³'lük kısmı sıvının içinde kalıyor. X sıvısının özkütlesi kaç g/cm³'tür? (Suyun özkütlesi 1 g/cm³)",
          "A hydrometer (a floating measuring tube) floats in water with {V1} cm³ of it below the surface. Floating in liquid X, {V2} cm³ of it is below the surface. What is the density of liquid X, in g/cm³? (Density of water 1 g/cm³)",
          "Ein Aräometer (schwimmendes Messrohr) taucht in Wasser mit {V1} cm³ ein, in Flüssigkeit X mit {V2} cm³. Welche Dichte hat X, in g/cm³? (Wasser 1 g/cm³)")),
        steps: X((w) => [
          w("Her iki sıvıda kaldırma kuvveti hidrometrenin ağırlığına eşittir: 1·{V1} = d·{V2}.", "In both liquids the buoyancy equals the hydrometer's weight: 1·{V1} = d·{V2}.", "In beiden Flüssigkeiten ist der Auftrieb gleich dem Gewicht: 1·{V1} = d·{V2}."),
          w("d = {V1} / {V2} = {=V1/V2:2} g/cm³.", "d = {V1} / {V2} = {=V1/V2:2} g/cm³.", "d = {V1} / {V2} = {=V1/V2:2} g/cm³.")]),
      },
      { // k2 düzgün kesitli tüpün yağdaki batma derinliği
        vars: { h1: { values: [8, 9, 12] }, d: { values: [0.8, 1.2, 1.5] } },
        where: [E1("h1 / d")],
        answer: "h1 / d", decimals: 1, unit: "cm",
        distractors: ["h1 * d", "h1", "h1 / (d * d)", "h1 + d"],
        figure: (v, f) => {
          const s = f.svg(340, 180), k = 5;
          s.add(f.kapSivi(30, 50, 100, 120, 90, { cls: "liq" }), f.rect(75, 80 - 40, 12, 40 + v.h1 * k, "obj", 2), f.dimV(66, 80, 80 + v.h1 * k, f.n(v.h1) + " cm", true, true),
            f.kapSivi(200, 50, 100, 120, 90, { cls: "liq2" }), f.rect(245, 80 - 40, 12, 40 + v.h1 / v.d * k, "obj", 2), f.dimV(266, 80, 80 + v.h1 / v.d * k, "h = ?", false, true),
            f.text(80, 20, FC(f, "su", "water", "Wasser"), { halo: true }), f.text(250, 20, "d = " + f.n(v.d) + " g/cm³", { halo: true }));
          return s;
        },
        text: X((w) => w("Düzgün kesitli, alt ucu ağırlaştırılmış bir tüp suda dik yüzerken {h1} cm'lik kısmı suyun içindedir. Aynı tüp özkütlesi {d} g/cm³ olan bir sıvıda dik yüzerken kaç cm'lik kısmı sıvının içinde kalır? (Suyun özkütlesi 1 g/cm³)",
          "A uniform tube weighted at its lower end floats upright in water with {h1} cm of it below the surface. How many centimetres of it are below the surface when it floats upright in a liquid with a density of {d} g/cm³? (Density of water 1 g/cm³)",
          "Ein gleichförmiges, unten beschwertes Rohr schwimmt aufrecht in Wasser und taucht {h1} cm ein. Wie tief taucht es aufrecht in eine Flüssigkeit mit {d} g/cm³ ein, in cm? (Wasser 1 g/cm³)")),
        steps: X((w) => [
          w("Kaldırma kuvvetleri eşit: 1·A·{h1} = {d}·A·h.", "Equal buoyancy: 1·A·{h1} = {d}·A·h.", "Gleicher Auftrieb: 1·A·{h1} = {d}·A·h."),
          w("h = {h1} / {d} = {=h1/d:1} cm.", "h = {h1} / {d} = {=h1/d:1} cm.", "h = {h1} / {d} = {=h1/d:1} cm.")]),
      },
      { // k3 gemi nehirden denize geçiyor
        vars: { Vr: { values: [2040, 3060, 4080, 5100] }, ds: { values: [1.02] } },
        answer: "Vr / ds", decimals: 0, unit: "m³",
        distractors: ["Vr * ds", "Vr", "Vr - ds * 100", "Vr / (ds * ds)"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.rect(10, 100, 150, 60, "liq"), f.rect(180, 100, 150, 60, "liq3"), f.line(10, 100, 160, 100, "liq-edge"), f.line(180, 100, 330, 100, "liq-edge"),
            f.poly([[40, 76], [130, 76], [120, 112], [50, 112]], "obj"), f.poly([[210, 74], [300, 74], [290, 106], [220, 106]], "obj"),
            f.text(85, 140, FC(f, "nehir", "river", "Fluss"), { halo: true }), f.text(255, 140, FC(f, "deniz", "sea", "Meer"), { halo: true }),
            f.text(85, 60, f.n(v.Vr) + " m³", { cls: "mut", halo: true }), f.text(255, 60, "V = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir yük gemisi nehirde (tatlı su, 1 t/m³) yüzerken {Vr} m³ su yerinden oynatıyor. Gemi, yükü değişmeden özkütlesi {ds} t/m³ olan deniz suyuna geçince kaç m³ deniz suyunu yerinden oynatır?",
          "A cargo ship floating in a river (fresh water, 1 t/m³) displaces {Vr} m³ of water. With the same load, how many cubic metres of sea water does it displace after moving into sea water with a density of {ds} t/m³?",
          "Ein Frachtschiff verdrängt auf einem Fluss (Süßwasser, 1 t/m³) {Vr} m³ Wasser. Wie viele Kubikmeter Meerwasser ({ds} t/m³) verdrängt es mit gleicher Ladung?")),
        steps: X((w) => [
          w("Yüzen geminin kaldırma kuvveti iki suda da ağırlığına eşittir: 1·{Vr} = {ds}·V.", "The floating ship's buoyancy equals its weight in both waters: 1·{Vr} = {ds}·V.", "Der Auftrieb ist in beiden Gewässern gleich dem Gewicht: 1·{Vr} = {ds}·V."),
          w("V = {Vr} / {ds} = {=Vr/ds:0} m³.", "V = {Vr} / {ds} = {=Vr/ds:0} m³.", "V = {Vr} / {ds} = {=Vr/ds:0} m³.")]),
      },
      { // k4 aynı blok iki sıvıda: batan oranlardan Y'nin özkütlesi
        vars: { dX: { values: [0.8, 1, 1.2] }, p1: { values: [60, 75, 80] }, p2: { values: [50, 60, 40] } },
        where: ["p1 != p2", E2("dX * p1 / p2")],
        answer: "dX * p1 / p2",
        distractors: ["dX * p2 / p1", "dX", "p1 / p2", "dX * p1 / 100"],
        figure: (v, f) => {
          const s = f.svg(340, 180), H = 60;
          s.add(f.kapSivi(30, 50, 100, 120, 80, { cls: "liq" }), f.rect(60, 90 - H * (1 - v.p1 / 100), 40, H, "obj"),
            f.kapSivi(200, 50, 100, 120, 80, { cls: "liq2" }), f.rect(230, 90 - H * (1 - v.p2 / 100), 40, H, "obj"),
            f.text(80, 20, "X: " + f.n(v.dX) + " g/cm³ · %" + f.n(v.p1), { halo: true }), f.text(250, 20, "Y: ? · %" + f.n(v.p2), { halo: true }));
          return s;
        },
        text: X((w) => w("Bir tahta blok, özkütlesi {dX} g/cm³ olan X sıvısında hacminin yüzde {p1} kadarı, Y sıvısında ise yüzde {p2} kadarı sıvının içinde kalacak biçimde yüzüyor. Y sıvısının özkütlesi kaç g/cm³'tür?",
          "A wooden block floats with {p1}% of its volume submerged in liquid X, whose density is {dX} g/cm³, and with {p2}% submerged in liquid Y. What is the density of liquid Y, in g/cm³?",
          "Ein Holzblock schwimmt in Flüssigkeit X ({dX} g/cm³) mit {p1} % seines Volumens eingetaucht, in Flüssigkeit Y mit {p2} %. Welche Dichte hat Y, in g/cm³?")),
        steps: X((w) => [
          w("İki sıvıda kaldırma kuvveti eşit: {dX}·{p1} = d(Y)·{p2}.", "Equal buoyancy in both liquids: {dX}·{p1} = d(Y)·{p2}.", "Gleicher Auftrieb: {dX}·{p1} = d(Y)·{p2}."),
          w("d(Y) = {dX}·{p1} / {p2} = {=dX*p1/p2:2} g/cm³.", "d(Y) = {dX}·{p1} / {p2} = {=dX*p1/p2:2} g/cm³.", "d(Y) = {dX}·{p1} / {p2} = {=dX*p1/p2:2} g/cm³.")]),
      },
      { // k5 geminin kütlesi yer değiştirdiği sudan
        vars: { V: { values: [1500, 2400, 3200, 4500] }, d: { values: [1.02, 1.03] } },
        answer: "d * V", decimals: 1, unit: "t",
        distractors: ["V", "V / d", "d * V * 10", "d * V / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.rect(10, 96, 320, 54, "liq3"), f.line(10, 96, 330, 96, "liq-edge"), f.poly([[90, 66], [250, 66], [234, 116], [106, 116]], "obj"), f.rect(150, 40, 40, 26, "obj"),
            f.text(20, 20, "V = " + f.n(v.V) + " m³", { a: "start", halo: true }), f.text(20, 44, "d = " + f.n(v.d) + " t/m³", { a: "start", halo: true }), f.text(300, 30, "m = ?", { a: "end", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Limanda yüzen bir feribot, özkütlesi {d} t/m³ olan deniz suyunda {V} m³ suyu yerinden oynatıyor. Feribotun yüküyle birlikte kütlesi kaç t'dur?",
          "A ferry floating in a harbour displaces {V} m³ of sea water with a density of {d} t/m³. What is the ferry's mass including its load, in tonnes?",
          "Eine Fähre im Hafen verdrängt {V} m³ Meerwasser mit {d} t/m³. Wie groß ist ihre Masse mit Ladung, in t?")),
        steps: X((w) => [
          w("Yüzen cisimde kaldırma kuvveti ağırlığa eşittir; kütle de yer değiştiren suyun kütlesine eşittir.", "For a floating body the buoyancy equals the weight, so its mass equals the mass of displaced water.", "Beim Schwimmen ist der Auftrieb gleich dem Gewicht; die Masse ist die des verdrängten Wassers."),
          w("m = {d}·{V} = {=d*V:1} t.", "m = {d}·{V} = {=d*V:1} t.", "m = {d}·{V} = {=d*V:1} t.")]),
      },
    ],
  });

  // ---------- Aile "kaldirma-ip-gerilme" (10 | kaldirma | kolay): ipe bağlı yüzer cisimler ve kaldırılan yükler ----------
  QB.add({
    id: "fiz10-kaldirma-ip-gerilme-kolay", subject: "fizik", topic: "kaldirma", grade: 10, level: 1,
    aile: "kaldirma-ip-gerilme",
    unit: "N",
    scenarios: [
      { // k1 dibe bağlı şamandıra
        vars: { V: { values: [0.1, 0.2, 0.25] }, m: { values: [20, 30, 40, 50] } },
        where: ["1000 * V > m"],
        answer: "(1000 * V - m) * 10", decimals: 0,
        distractors: ["1000 * V * 10", "m * 10", "(1000 * V + m) * 10", "(1000 * V - m)"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " m³"], ["m = " + f.n(v.m) + " kg"], ["T = ?", "b"]], "liq3");
          s.add(f.circle(110, 100, 22, "obj"), f.line(110, 122, 110, 166), f.rect(100, 162, 20, 8, "obj"));
          return s;
        },
        text: X((w) => w("Hacmi {V} m³ ve kütlesi {m} kg olan bir şamandıra, deniz dibine bir halatla bağlanmış ve tamamen suyun içinde durmaktadır. Halattaki gerilme kuvveti kaç N'dur? (Suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "A buoy with a volume of {V} m³ and a mass of {m} kg is tied to the sea floor by a rope and stays fully under water. What is the tension in the rope, in N? (Density of water 1000 kg/m³, g = 10 m/s²)",
          "Eine Boje mit {V} m³ Volumen und {m} kg Masse ist mit einem Seil am Meeresgrund befestigt und liegt ganz unter Wasser. Wie groß ist die Seilkraft, in N? (Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kaldırma: 1000·{V}·10 = {=10000*V} N; ağırlık: {m}·10 = {=10*m} N.", "Buoyancy: 1000·{V}·10 = {=10000*V} N; weight: {m}·10 = {=10*m} N.", "Auftrieb: 1000·{V}·10 = {=10000*V} N; Gewicht: {m}·10 = {=10*m} N."),
          w("Denge: T = {=10000*V} − {=10*m} = {=(1000*V-m)*10} N.", "Balance: T = {=10000*V} − {=10*m} = {=(1000*V-m)*10} N.", "Gleichgewicht: T = {=10000*V} − {=10*m} = {=(1000*V-m)*10} N.")]),
      },
      { // k2 vinçle sudan yavaşça çekilen beton blok
        vars: { V: { values: [0.5, 1, 1.5, 2] }, d: { values: [2.4, 2.5] } },
        answer: "(d - 1) * V * 10", decimals: 1, unit: "kN",
        distractors: ["d * V * 10", "V * 10", "(d + 1) * V * 10", "(d - 1) * V"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " m³"], ["d = " + f.n(v.d) + " t/m³"], ["T = ?", "b"]], "liq3");
          s.add(f.line(110, 10, 110, 110), f.rect(85, 110, 50, 34, "obj"), f.text(110, 128, FC(f, "beton", "concrete", "Beton"), { size: 11, halo: true }));
          return s;
        },
        text: X((w) => w("Bir liman inşaatında hacmi {V} m³ ve özkütlesi {d} t/m³ olan beton blok, tamamen suyun içindeyken bir vinçle sabit hızla yukarı çekiliyor. Vinç halatındaki gerilme kuvveti kaç kN'dur? (Suyun özkütlesi 1 t/m³, g = 10 m/s²)",
          "At a harbour site, a concrete block with a volume of {V} m³ and a density of {d} t/m³ is pulled up at constant speed by a crane while fully under water. What is the tension in the crane cable, in kN? (Density of water 1 t/m³, g = 10 m/s²)",
          "Auf einer Hafenbaustelle wird ein Betonblock ({V} m³, {d} t/m³) vollständig unter Wasser mit konstanter Geschwindigkeit von einem Kran hochgezogen. Wie groß ist die Seilkraft, in kN? (Wasser 1 t/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Sabit hız: net kuvvet sıfır, T + F(kaldırma) = G.", "Constant speed: net force zero, T + F(buoyancy) = G.", "Konstante Geschwindigkeit: T + F(Auftrieb) = G."),
          w("T = ({d} − 1)·{V}·10 = {=(d-1)*V*10:1} kN.", "T = ({d} − 1)·{V}·10 = {=(d-1)*V*10:1} kN.", "T = ({d} − 1)·{V}·10 = {=(d-1)*V*10:1} kN.")]),
      },
      { // k3 yere bağlı helyum balonu (havada kaldırma)
        vars: { V: { values: [2, 3, 4, 5] }, m: { values: [1.2, 2, 3] } },
        where: ["1.3 * V > m", E1("(1.3 * V - m) * 10")],
        answer: "(1.3 * V - m) * 10", decimals: 1,
        distractors: ["1.3 * V * 10", "m * 10", "(1.3 * V + m) * 10", "(V - m) * 10"],
        figure: (v, f) => {
          const s = f.svg(340, 180);
          s.add(f.ground(20, 220, 166), f.circle(110, 60, 40, "obj"), f.line(110, 100, 110, 166), f.dot(110, 166, 3),
            f.text(234, 56, "V = " + f.n(v.V) + " m³", { a: "start", halo: true }), f.text(234, 84, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.text(234, 112, "T = ?", { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Hacmi {V} m³ olan helyum dolu bir reklam balonunun (helyum ve zarf dahil) kütlesi {m} kg'dır. Balon yere bir iple bağlı olarak durmaktadır. İpteki gerilme kuvveti kaç N'dur? (Havanın özkütlesi 1,3 kg/m³, g = 10 m/s²)",
          "A helium advertising balloon with a volume of {V} m³ has a total mass (helium and envelope) of {m} kg. It is held by a rope tied to the ground. What is the tension in the rope, in N? (Density of air 1.3 kg/m³, g = 10 m/s²)",
          "Ein heliumgefüllter Werbeballon mit {V} m³ Volumen hat mit Hülle eine Masse von {m} kg. Er ist mit einem Seil am Boden festgebunden. Wie groß ist die Seilkraft, in N? (Luft 1,3 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Havanın kaldırma kuvveti: 1,3·{V}·10 = {=13*V:1} N; ağırlık: {m}·10 = {=10*m:1} N.", "Buoyancy of air: 1.3·{V}·10 = {=13*V:1} N; weight: {m}·10 = {=10*m:1} N.", "Auftrieb in Luft: 1,3·{V}·10 = {=13*V:1} N; Gewicht: {m}·10 = {=10*m:1} N."),
          w("T = {=13*V:1} − {=10*m:1} = {=(1.3*V-m)*10:1} N.", "T = {=13*V:1} − {=10*m:1} = {=(1.3*V-m)*10:1} N.", "T = {=13*V:1} − {=10*m:1} = {=(1.3*V-m)*10:1} N.")]),
      },
      { // k4 iki özdeş halatla tutulan duba
        vars: { V: { values: [0.4, 0.6, 0.8, 1] }, m: { values: [100, 120, 200] } },
        where: ["1000 * V > m"],
        answer: "(1000 * V - m) * 10 / 2", decimals: 0,
        distractors: ["(1000 * V - m) * 10", "1000 * V * 10 / 2", "m * 10 / 2", "(1000 * V + m) * 10 / 2"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " m³"], ["m = " + f.n(v.m) + " kg"], ["T = ?", "b"], [FC(f, "(her halatta)", "(in each rope)", "(je Seil)"), "mut"]], "liq3");
          s.add(f.rect(70, 90, 80, 30, "obj", 6), f.line(84, 120, 84, 166), f.line(136, 120, 136, 166), f.rect(76, 162, 16, 8, "obj"), f.rect(128, 162, 16, 8, "obj"));
          return s;
        },
        text: X((w) => w("Hacmi {V} m³ ve kütlesi {m} kg olan bir duba, göl tabanına iki özdeş halatla bağlanmış ve tamamen suyun içinde durmaktadır. Halatlar düşey kabul edilirse her bir halattaki gerilme kuvveti kaç N'dur? (Suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "A pontoon with a volume of {V} m³ and a mass of {m} kg is tied to the lake bed with two identical ropes and stays fully under water. Taking the ropes as vertical, what is the tension in each rope, in N? (Density of water 1000 kg/m³, g = 10 m/s²)",
          "Ein Schwimmkörper ({V} m³, {m} kg) ist mit zwei gleichen Seilen am Seegrund befestigt und liegt ganz unter Wasser. Die Seile gelten als senkrecht. Wie groß ist die Kraft in jedem Seil, in N? (Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kaldırma − ağırlık = {=10000*V} − {=10*m} = {=(1000*V-m)*10} N; bu kuvveti iki halat paylaşır.", "Buoyancy − weight = {=10000*V} − {=10*m} = {=(1000*V-m)*10} N; the two ropes share it.", "Auftrieb − Gewicht = {=10000*V} − {=10*m} = {=(1000*V-m)*10} N; zwei Seile teilen sich das."),
          w("T = {=(1000*V-m)*10} / 2 = {=(1000*V-m)*5} N.", "T = {=(1000*V-m)*10} / 2 = {=(1000*V-m)*5} N.", "T = {=(1000*V-m)*10} / 2 = {=(1000*V-m)*5} N.")]),
      },
      { // k5 iple batık tutulan bloğun özkütlesi
        vars: { V: { values: [200, 400, 500] }, T: { values: [0.5, 1, 2] } },
        where: ["100 * T < V", E2("1 - 100 * T / V")],
        answer: "1 - 100 * T / V", decimals: 2, unit: "g/cm³",
        distractors: ["100 * T / V", "1 + 100 * T / V", "T / V", "1 - T / V"],
        figure: (v, f) => {
          const s = havuz(f, [["V = " + f.n(v.V) + " cm³"], ["T = " + f.n(v.T) + " N"], ["d = ?", "b"]]);
          s.add(f.rect(90, 92, 40, 30, "obj"), f.line(110, 122, 110, 166), f.rect(100, 162, 20, 8, "obj"));
          return s;
        },
        text: X((w) => w("Hacmi {V} cm³ olan bir tahta blok, akvaryumun tabanına bir iple bağlanmış ve tamamen suyun içinde durmaktadır. İpteki gerilme kuvveti {T} N olduğuna göre bloğun özkütlesi kaç g/cm³'tür? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²)",
          "A wooden block with a volume of {V} cm³ is tied to the bottom of an aquarium by a string and stays fully under water. The tension in the string is {T} N. What is the density of the block, in g/cm³? (Density of water 1 g/cm³, g = 10 m/s²)",
          "Ein Holzblock mit {V} cm³ Volumen ist mit einem Faden am Aquariumboden befestigt und liegt ganz unter Wasser. Die Fadenkraft ist {T} N. Welche Dichte hat der Block, in g/cm³? (Wasser 1 g/cm³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kaldırma: {V} g su → {=V/100:2} N. Ağırlık = {=V/100:2} − {T} = {=V/100-T:2} N.", "Buoyancy: {V} g of water → {=V/100:2} N. Weight = {=V/100:2} − {T} = {=V/100-T:2} N.", "Auftrieb: {V} g Wasser → {=V/100:2} N. Gewicht = {=V/100:2} − {T} = {=V/100-T:2} N."),
          w("Kütle {=10*(V/100-T):1} g; d = {=10*(V/100-T):1} / {V} = {=1-100*T/V:2} g/cm³.", "Mass {=10*(V/100-T):1} g; d = {=10*(V/100-T):1} / {V} = {=1-100*T/V:2} g/cm³.", "Masse {=10*(V/100-T):1} g; d = {=10*(V/100-T):1} / {V} = {=1-100*T/V:2} g/cm³.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
