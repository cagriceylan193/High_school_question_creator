// FİZİK · basınç (10. sınıf, kolay) — aile-25 (#34): hidrolik sistemler, sıvının yüzeye uyguladığı kuvvet,
// basınç birimleri ve sıvı sütunu eşdeğerleri.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile25.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // hidrolik: dar (sol) ve geniş (sağ) piston; alt satırlarda yazılar
  function hidrolik(f, sol, sag, o) {
    o = o || {};
    const s = f.svg(340, 214);
    s.add(f.rect(60, 90, 30, 70, "liq"), f.rect(190, 90, 100, 70, "liq"), f.rect(60, 150, 230, 30, "liq"),
      f.polyline([[60, 50], [60, 180], [290, 180], [290, 50]], "ln"), f.polyline([[90, 50], [90, 150], [190, 150], [190, 50]], "ln"),
      f.rect(60, 82, 30, 8, "obj"), f.rect(190, 82, 100, 8, "obj"),
      f.text(75, 202, sol, { halo: true }), f.text(240, 202, sag, { halo: true }));
    if (o.F1) s.add(f.arrow(75, 30, 75, 78, "acc", 8), f.text(84, 34, o.F1, { a: "start", halo: true }));
    if (o.yuk) s.add(f.simgeBuyuk("car", 240, 68, 1.3), f.text(240, 28, o.yuk, { halo: true }));
    if (o.F2) s.add(f.arrow(240, 80, 240, 34, "acc", 8), f.text(250, 30, o.F2, { a: "start", halo: true }));
    if (o.d1) s.add(f.dimV(110, 82, 120, o.d1, false, true));
    if (o.d2) s.add(f.dimV(306, 60, 82, o.d2, false, true));
    return s;
  }
  // tank: sıvı dolu kap, yükseklik ölçüsü ve taban yazısı
  function tank(f, hYazi, alt, cls, not) {
    const s = f.svg(320, 200);
    s.add(f.rect(70, 60, 160, 110, cls || "liq"), f.polyline([[70, 30], [70, 170], [230, 170], [230, 30]], "ln"), f.line(70, 60, 230, 60, "thin"),
      f.dimV(256, 60, 170, hYazi, false, true), f.text(150, 190, alt, { halo: true }));
    if (not) s.add(f.text(150, 20, not, { cls: "mut", halo: true }));
    return s;
  }
  // sutunlar: yan yana sıvı sütunları [{x, h, cls, yazi}]
  function sutunlar(f, list, not) {
    const s = f.svg(320, 214);
    for (const c of list) {
      s.add(f.rect(c.x - 30, 160, 60, 24, c.cls), f.polyline([[c.x - 30, 150], [c.x - 30, 184], [c.x + 30, 184], [c.x + 30, 150]], "ln"),
        f.rect(c.x - 6, 160 - c.h, 12, c.h, c.cls), f.rect(c.x - 6, 20, 12, 150, "ghost"), f.text(c.x + 14, 165 - c.h, c.yazi, { a: "start", halo: true }));
    }
    if (not) s.add(f.text(10, 204, not, { a: "start", cls: "mut", halo: true }));
    return s;
  }

  // ---------- Aile "basinc-hidrolik" (10 | basinc | kolay): Pascal ilkesiyle kuvvet büyütme ----------
  QB.add({
    id: "fiz10-basinc-hidrolik-kolay", subject: "fizik", topic: "basinc", grade: 10, level: 1,
    aile: "basinc-hidrolik",
    unit: "N",
    scenarios: [
      { // k1 araç kaldırıcı: kaldırılabilen ağırlık
        vars: { F1: { values: [100, 200, 300] }, A1: { values: [10, 20, 25] }, A2: { values: [500, 1000, 2000] } },
        answer: "F1 * A2 / A1",
        distractors: ["F1 * A1 / A2", "F1 * (A2 - A1)", "F1 + A2 / A1", "F1 * A2 / A1 / 10"],
        figure: (v, f) => hidrolik(f, "A₁ = " + f.n(v.A1) + " cm²", "A₂ = " + f.n(v.A2) + " cm²", { F1: "F₁ = " + f.n(v.F1) + " N", yuk: "G = ?" }),
        text: X((w) => w("Bir oto tamircisindeki hidrolik kaldırıcının küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {A2} cm²'dir. Küçük pistona {F1} N'luk kuvvet uygulandığında büyük piston en fazla kaç N ağırlığındaki bir aracı dengede tutabilir? (Piston ağırlıkları ve sürtünme önemsiz)",
          "In a garage's hydraulic lift the small piston has an area of {A1} cm² and the large piston {A2} cm². When a force of {F1} N is applied to the small piston, what is the largest vehicle weight the large piston can hold in balance, in N? (Ignore piston weights and friction)",
          "Bei einer hydraulischen Hebebühne hat der kleine Kolben {A1} cm², der große {A2} cm². Wird auf den kleinen Kolben {F1} N ausgeübt, welches Fahrzeuggewicht kann der große Kolben höchstens halten, in N? (Kolbengewichte und Reibung vernachlässigbar)")),
        steps: X((w) => [
          w("Pascal ilkesi: basınç sıvının her yerine aynen iletilir, F₁/A₁ = F₂/A₂.", "Pascal's principle: pressure is passed on unchanged, F₁/A₁ = F₂/A₂.", "Pascalsches Prinzip: Der Druck wird unverändert weitergegeben, F₁/A₁ = F₂/A₂."),
          w("F₂ = {F1}·{A2}/{A1} = {=F1*A2/A1} N.", "F₂ = {F1}·{A2}/{A1} = {=F1*A2/A1} N.", "F₂ = {F1}·{A2}/{A1} = {=F1*A2/A1} N.")]),
      },
      { // k2 yükü dengelemek için gereken küçük kuvvet
        vars: { G: { values: [8000, 12000, 16000] }, A1: { values: [20, 40] }, A2: { values: [800, 1600] } },
        answer: "G * A1 / A2",
        distractors: ["G * A2 / A1", "G / A1", "G * A1 / A2 * 2", "G / (A2 - A1)"],
        figure: (v, f) => hidrolik(f, "A₁ = " + f.n(v.A1) + " cm²", "A₂ = " + f.n(v.A2) + " cm²", { F1: "F₁ = ?", yuk: "G = " + f.n(v.G) + " N" }),
        text: X((w) => w("Küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {A2} cm² olan bir hidrolik kaldırıcının büyük pistonu üzerinde {G} N ağırlığında bir otomobil duruyor. Otomobili dengede tutmak için küçük pistona kaç N'luk kuvvet uygulanmalıdır? (Piston ağırlıkları ve sürtünme önemsiz)",
          "A car weighing {G} N stands on the large piston ({A2} cm²) of a hydraulic lift whose small piston has an area of {A1} cm². What force must be applied to the small piston to hold the car in balance, in N? (Ignore piston weights and friction)",
          "Auf dem großen Kolben ({A2} cm²) einer Hebebühne steht ein Auto mit {G} N Gewicht; der kleine Kolben hat {A1} cm². Welche Kraft muss auf den kleinen Kolben wirken, damit das Auto im Gleichgewicht bleibt, in N? (Kolbengewichte und Reibung vernachlässigbar)")),
        steps: X((w) => [
          w("F₁/A₁ = G/A₂ ⇒ F₁ = G·A₁/A₂.", "F₁/A₁ = G/A₂ ⇒ F₁ = G·A₁/A₂.", "F₁/A₁ = G/A₂ ⇒ F₁ = G·A₁/A₂."),
          w("F₁ = {G}·{A1}/{A2} = {=G*A1/A2} N.", "F₁ = {G}·{A1}/{A2} = {=G*A1/A2} N.", "F₁ = {G}·{A1}/{A2} = {=G*A1/A2} N.")]),
      },
      { // k3 yarıçaplar verilir
        vars: { F1: { values: [50, 100, 150] }, r1: { values: [1, 2] }, r2: { values: [6, 8, 10] } },
        answer: "F1 * (r2 / r1) * (r2 / r1)",
        distractors: ["F1 * r2 / r1", "F1 * (r1 / r2) * (r1 / r2)", "2 * F1 * r2 / r1", "F1 * (r2 - r1)"],
        figure: (v, f) => hidrolik(f, "r₁ = " + f.n(v.r1) + " cm", "r₂ = " + f.n(v.r2) + " cm", { F1: "F₁ = " + f.n(v.F1) + " N", F2: "F₂ = ?" }),
        text: X((w) => w("Silindir biçimli pistonlara sahip bir hidrolik preste küçük pistonun yarıçapı {r1} cm, büyük pistonun yarıçapı {r2} cm'dir. Küçük pistona {F1} N'luk kuvvet uygulanınca büyük piston kaç N'luk kuvvet uygular? (Piston ağırlıkları ve sürtünme önemsiz)",
          "In a hydraulic press with cylindrical pistons, the small piston's radius is {r1} cm and the large piston's {r2} cm. When {F1} N is applied to the small piston, what force does the large piston exert, in N? (Ignore piston weights and friction)",
          "In einer hydraulischen Presse mit zylindrischen Kolben hat der kleine Kolben {r1} cm Radius, der große {r2} cm. Welche Kraft übt der große Kolben aus, wenn auf den kleinen {F1} N wirken, in N? (Kolbengewichte und Reibung vernachlässigbar)")),
        steps: X((w) => [
          w("Alanlar yarıçapın karesiyle orantılıdır: A₂/A₁ = ({r2}/{r1})² = {=(r2/r1)*(r2/r1)}.", "Areas scale with radius squared: A₂/A₁ = ({r2}/{r1})² = {=(r2/r1)*(r2/r1)}.", "Flächen wachsen mit dem Radiusquadrat: A₂/A₁ = ({r2}/{r1})² = {=(r2/r1)*(r2/r1)}."),
          w("F₂ = {F1}·{=(r2/r1)*(r2/r1)} = {=F1*(r2/r1)*(r2/r1)} N.", "F₂ = {F1}·{=(r2/r1)*(r2/r1)} = {=F1*(r2/r1)*(r2/r1)} N.", "F₂ = {F1}·{=(r2/r1)*(r2/r1)} = {=F1*(r2/r1)*(r2/r1)} N.")]),
      },
      { // k4 gereken büyük piston alanı
        vars: { F1: { values: [50, 100, 200] }, A1: { values: [5, 10] }, F2: { values: [5000, 10000] } },
        answer: "A1 * F2 / F1", unit: "cm²",
        distractors: ["A1 * F1 / F2", "F2 / F1", "A1 * F2 / F1 / 2", "A1 + F2 / F1"],
        figure: (v, f) => hidrolik(f, "A₁ = " + f.n(v.A1) + " cm²", "A₂ = ?", { F1: "F₁ = " + f.n(v.F1) + " N", F2: "F₂ = " + f.n(v.F2) + " N" }),
        text: X((w) => w("Bir mühendis, küçük pistonunun alanı {A1} cm² olan bir hidrolik sistem tasarlıyor. Küçük pistona {F1} N uygulandığında büyük pistonun {F2} N'luk kuvvet uygulaması isteniyor. Büyük pistonun alanı kaç cm² olmalıdır? (Piston ağırlıkları ve sürtünme önemsiz)",
          "An engineer designs a hydraulic system whose small piston has an area of {A1} cm². With {F1} N on the small piston, the large piston should exert {F2} N. What must the large piston's area be, in cm²? (Ignore piston weights and friction)",
          "Eine Ingenieurin plant ein Hydrauliksystem mit {A1} cm² kleinem Kolben. Bei {F1} N am kleinen Kolben soll der große {F2} N ausüben. Wie groß muss die Fläche des großen Kolbens sein, in cm²? (Kolbengewichte und Reibung vernachlässigbar)")),
        steps: X((w) => [
          w("Kuvvet oranı alan oranına eşittir: A₂/A₁ = F₂/F₁ = {=F2/F1}.", "The force ratio equals the area ratio: A₂/A₁ = F₂/F₁ = {=F2/F1}.", "Kraftverhältnis = Flächenverhältnis: A₂/A₁ = F₂/F₁ = {=F2/F1}."),
          w("A₂ = {A1}·{=F2/F1} = {=A1*F2/F1} cm².", "A₂ = {A1}·{=F2/F1} = {=A1*F2/F1} cm².", "A₂ = {A1}·{=F2/F1} = {=A1*F2/F1} cm².")]),
      },
      { // k5 pistonların yer değiştirmesi (sıvı hacmi korunur)
        vars: { d1: { values: [20, 30, 40, 50] }, A1: { values: [10, 20] }, A2: { values: [200, 400, 500] } },
        where: [E2("d1 * A1 / A2")],
        answer: "d1 * A1 / A2", unit: "cm", decimals: 2,
        distractors: ["d1 * A2 / A1 / 100", "d1 / 2", "d1 * A1 / A2 * 2", "d1"],
        figure: (v, f) => hidrolik(f, "A₁ = " + f.n(v.A1) + " cm²", "A₂ = " + f.n(v.A2) + " cm²", { F1: "", d1: f.n(v.d1) + " cm", d2: "?" }),
        text: X((w) => w("Küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {A2} cm² olan bir hidrolik krikoda küçük piston {d1} cm aşağı itiliyor. Büyük piston kaç cm yükselir? (Sıvı sıkıştırılamaz.)",
          "In a hydraulic jack with a small piston of {A1} cm² and a large piston of {A2} cm², the small piston is pushed down {d1} cm. How far does the large piston rise, in cm? (The liquid is incompressible.)",
          "Bei einem hydraulischen Wagenheber (kleiner Kolben {A1} cm², großer {A2} cm²) wird der kleine Kolben {d1} cm hinuntergedrückt. Um wie viel cm hebt sich der große Kolben? (Die Flüssigkeit ist inkompressibel.)")),
        steps: X((w) => [
          w("Küçük pistonun ittiği sıvı hacmi: {A1}·{d1} = {=A1*d1} cm³; bu hacim büyük pistonun altına geçer.", "Volume pushed by the small piston: {A1}·{d1} = {=A1*d1} cm³; it moves under the large piston.", "Verdrängtes Volumen: {A1}·{d1} = {=A1*d1} cm³; es wandert unter den großen Kolben."),
          w("d₂ = {=A1*d1} / {A2} = {=d1*A1/A2:2} cm.", "d₂ = {=A1*d1} / {A2} = {=d1*A1/A2:2} cm.", "d₂ = {=A1*d1} / {A2} = {=d1*A1/A2:2} cm.")]),
      },
    ],
  });

  // ---------- Aile "basinc-sivi-kuvvet" (10 | basinc | kolay): sıvı basıncının bir yüzeye uyguladığı kuvvet ----------
  QB.add({
    id: "fiz10-basinc-sivi-kuvvet-kolay", subject: "fizik", topic: "basinc", grade: 10, level: 1,
    aile: "basinc-sivi-kuvvet",
    unit: "N",
    scenarios: [
      { // k1 akvaryum tabanına su kuvveti
        vars: { h: { values: [40, 50, 60] }, A: { values: [0.2, 0.5, 1] } },
        answer: "1000 * 10 * (h / 100) * A",
        distractors: ["1000 * 10 * h * A", "1000 * (h / 100) * A", "1000 * 10 * (h / 100)", "500 * 10 * (h / 100) * A"],
        figure: (v, f) => tank(f, "h = " + f.n(v.h) + " cm", FC(f, "taban: ", "base: ", "Boden: ") + f.n(v.A) + " m²", "liq", FC(f, "akvaryum", "aquarium", "Aquarium")),
        text: X((w) => w("Taban alanı {A} m² olan dik kenarlı bir akvaryumda {h} cm yüksekliğinde su vardır. Suyun akvaryum tabanına uyguladığı kuvvet kaç N'dur? (dsu = 1000 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "A straight-sided aquarium with a base area of {A} m² holds water {h} cm deep. What force does the water exert on the base, in N? (dwater = 1000 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Ein Aquarium mit senkrechten Wänden und {A} m² Bodenfläche ist {h} cm hoch mit Wasser gefüllt. Welche Kraft übt das Wasser auf den Boden aus, in N? (dWasser = 1000 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Tabandaki basınç P = d·g·h = 1000·10·{=h/100} = {=10000*h/100} Pa.", "Pressure at the base P = d·g·h = 1000·10·{=h/100} = {=10000*h/100} Pa.", "Bodendruck P = d·g·h = 1000·10·{=h/100} = {=10000*h/100} Pa."),
          w("F = P·A = {=10000*h/100}·{A} = {=10000*h/100*A} N.", "F = P·A = {=10000*h/100}·{A} = {=10000*h/100*A} N.", "F = P·A = {=10000*h/100}·{A} = {=10000*h/100*A} N.")]),
      },
      { // k2 denizaltı penceresi (kN)
        vars: { h: { values: [50, 100, 200] }, A: { values: [100, 200, 400] } },
        answer: "1000 * 10 * h * (A / 10000) / 1000", unit: "kN", decimals: 1,
        distractors: ["1000 * 10 * h * A / 1000", "h * A / 100", "h * A / 10000", "1000 * 10 * h / 1000"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.rect(10, 30, 300, 165, "liq"), f.line(10, 30, 310, 30, "thin"), f.rect(90, 140, 140, 40, "obj"), f.circle(160, 160, 9, "ghost"),
            f.dimV(270, 30, 160, "h = " + f.n(v.h) + " m", false, true), f.text(160, 132, FC(f, "pencere ", "window ", "Fenster ") + f.n(v.A) + " cm²", { halo: true }));
          return s;
        },
        text: X((w) => w("Bir araştırma denizaltısı {h} m derinlikte bekliyor. Denizaltının alanı {A} cm² olan gözlem penceresine suyun dışarıdan uyguladığı kuvvet kaç kN'dur? (dsu = 1000 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "A research submarine waits at a depth of {h} m. What force does the water exert from outside on its viewing window of area {A} cm², in kN? (dwater = 1000 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Ein Forschungs-U-Boot wartet in {h} m Tiefe. Welche Kraft übt das Wasser von außen auf sein {A} cm² großes Beobachtungsfenster aus, in kN? (dWasser = 1000 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("P = d·g·h = 1000·10·{h} = {=10000*h} Pa; A = {A} cm² = {=A/10000} m².", "P = d·g·h = 1000·10·{h} = {=10000*h} Pa; A = {A} cm² = {=A/10000} m².", "P = d·g·h = 1000·10·{h} = {=10000*h} Pa; A = {A} cm² = {=A/10000} m²."),
          w("F = P·A = {=10000*h*A/10000} N = {=h*A/1000:1} kN.", "F = P·A = {=10000*h*A/10000} N = {=h*A/1000:1} kN.", "F = P·A = {=10000*h*A/10000} N = {=h*A/1000:1} kN.")]),
      },
      { // k3 küvet tıpası
        vars: { h: { values: [30, 40, 50] }, A: { values: [10, 20, 25] } },
        where: [E1("10000 * (h / 100) * (A / 10000)")],
        answer: "1000 * 10 * (h / 100) * (A / 10000)", decimals: 1,
        distractors: ["1000 * 10 * h * A / 10000", "h * A / 100", "1000 * 10 * (h / 100) * (A / 100)", "h / 10"],
        figure: (v, f) => {
          const s = tank(f, "h = " + f.n(v.h) + " cm", FC(f, "tıpa ", "plug ", "Stöpsel ") + f.n(v.A) + " cm²", "liq", FC(f, "küvet", "bathtub", "Badewanne"));
          s.add(f.rect(140, 166, 20, 8, "obj"));
          return s;
        },
        text: X((w) => w("İçinde {h} cm yüksekliğinde su bulunan bir küvetin tabanındaki gider deliğini kapatan tıpanın alanı {A} cm²'dir. Suyun tıpaya uyguladığı kuvvet kaç N'dur? (dsu = 1000 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "A bathtub holds water {h} cm deep; the plug covering the drain in its base has an area of {A} cm². What force does the water exert on the plug, in N? (dwater = 1000 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "In einer Badewanne steht das Wasser {h} cm hoch; der Stöpsel im Abfluss hat {A} cm² Fläche. Welche Kraft übt das Wasser auf den Stöpsel aus, in N? (dWasser = 1000 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("P = 1000·10·{=h/100} = {=100*h} Pa; A = {=A/10000} m².", "P = 1000·10·{=h/100} = {=100*h} Pa; A = {=A/10000} m².", "P = 1000·10·{=h/100} = {=100*h} Pa; A = {=A/10000} m²."),
          w("F = {=100*h}·{=A/10000} = {=h*A/100:1} N.", "F = {=100*h}·{=A/10000} = {=h*A/100:1} N.", "F = {=100*h}·{=A/10000} = {=h*A/100:1} N.")]),
      },
      { // k4 pencereye etki eden kuvvetten derinlik
        vars: { F: { values: [3000, 6000, 9000] }, A: { values: [150, 300] } },
        answer: "F / (1000 * 10 * A / 10000)", unit: "m",
        distractors: ["F / (1000 * A / 10000)", "F / A / 10", "F * A / 10000", "F / 1000"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.rect(10, 30, 300, 165, "liq"), f.line(10, 30, 310, 30, "thin"), f.rect(30, 120, 80, 70, "obj"), f.rect(108, 145, 6, 20, "ghost"),
            f.dimV(150, 30, 155, "h = ?", false, true), f.text(200, 110, FC(f, "pencere ", "window ", "Fenster ") + f.n(v.A) + " cm²", { a: "start", halo: true }),
            f.text(200, 136, "F = " + f.n(v.F) + " N", { a: "start", halo: true }), f.text(70, 112, FC(f, "batiskaf", "bathyscaphe", "Tauchkugel"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir dalış kabininin alanı {A} cm² olan yan penceresine su, dışarıdan {F} N'luk kuvvet uyguluyor. Pencere su yüzeyinden kaç m derindedir? (dsu = 1000 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "Water exerts a force of {F} N from outside on the {A} cm² side window of a diving cabin. How deep below the surface is the window, in m? (dwater = 1000 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Wasser übt von außen {F} N auf das {A} cm² große Seitenfenster einer Tauchkabine aus. Wie tief unter der Oberfläche liegt das Fenster, in m? (dWasser = 1000 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("P = F/A = {F} / {=A/10000} = {=F*10000/A} Pa.", "P = F/A = {F} / {=A/10000} = {=F*10000/A} Pa.", "P = F/A = {F} / {=A/10000} = {=F*10000/A} Pa."),
          w("h = P/(d·g) = {=F*10000/A} / 10000 = {=F/A} m.", "h = P/(d·g) = {=F*10000/A} / 10000 = {=F/A} m.", "h = P/(d·g) = {=F*10000/A} / 10000 = {=F/A} m.")]),
      },
      { // k5 yağ tankının tabanı (kN)
        vars: { h: { values: [2, 3, 5] }, A: { values: [2, 4] } },
        answer: "800 * 10 * h * A / 1000", unit: "kN",
        distractors: ["1000 * 10 * h * A / 1000", "800 * h * A / 1000", "800 * 10 * h / 1000", "8 * h"],
        figure: (v, f) => tank(f, "h = " + f.n(v.h) + " m", FC(f, "taban: ", "base: ", "Boden: ") + f.n(v.A) + " m²", "liq2", FC(f, "zeytinyağı tankı", "olive oil tank", "Olivenöltank")),
        text: X((w) => w("Taban alanı {A} m² olan dik kenarlı bir depoda {h} m yüksekliğinde zeytinyağı vardır. Zeytinyağının depo tabanına uyguladığı kuvvet kaç kN'dur? (dyağ = 800 kg/m³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "A straight-sided tank with a base area of {A} m² holds olive oil {h} m deep. What force does the oil exert on the base, in kN? (doil = 800 kg/m³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Ein Tank mit senkrechten Wänden und {A} m² Bodenfläche enthält Olivenöl, {h} m hoch. Welche Kraft übt das Öl auf den Boden aus, in kN? (dÖl = 800 kg/m³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("P = d·g·h = 800·10·{h} = {=8000*h} Pa.", "P = d·g·h = 800·10·{h} = {=8000*h} Pa.", "P = d·g·h = 800·10·{h} = {=8000*h} Pa."),
          w("F = P·A = {=8000*h}·{A} = {=8000*h*A} N = {=8*h*A} kN.", "F = P·A = {=8000*h}·{A} = {=8000*h*A} N = {=8*h*A} kN.", "F = P·A = {=8000*h}·{A} = {=8000*h*A} N = {=8*h*A} kN.")]),
      },
    ],
  });

  // ---------- Aile "basinc-birim-sutun" (10 | basinc | kolay): basınç birimleri ve eşdeğer sıvı sütunları ----------
  QB.add({
    id: "fiz10-basinc-birim-sutun-kolay", subject: "fizik", topic: "basinc", grade: 10, level: 1,
    aile: "basinc-birim-sutun",
    unit: "m",
    scenarios: [
      { // k1 cıva sütununa eşdeğer su sütunu
        vars: { P: { values: [50, 70, 75, 80] } },
        answer: "P * 13.6 / 100", decimals: 2,
        distractors: ["P / 13.6", "P * 13.6", "P / 100", "P * 1.36 / 100"],
        figure: (v, f) => sutunlar(f, [{ x: 90, h: 50, cls: "liq3", yazi: f.n(v.P) + " cmHg" }, { x: 220, h: 130, cls: "liq", yazi: "h = ?" }], FC(f, "dcıva = 13,6 g/cm³", "dHg = 13.6 g/cm³", "dHg = 13,6 g/cm³")),
        text: X((w) => w("Bir yerde açık hava basıncı {P} cmHg'dir. Aynı basıncı su ile ölçen bir barometrede su sütununun yüksekliği kaç m olur? (dcıva = 13,6 g/cm³, dsu = 1 g/cm³)",
          "At a place the atmospheric pressure is {P} cmHg. How tall would the column be in a barometer that uses water instead, in m? (dHg = 13.6 g/cm³, dwater = 1 g/cm³)",
          "An einem Ort beträgt der Luftdruck {P} cmHg. Wie hoch wäre die Säule in einem Wasserbarometer, in m? (dHg = 13,6 g/cm³, dWasser = 1 g/cm³)")),
        steps: X((w) => [
          w("Aynı basınç için sütun yüksekliği özkütleyle ters orantılı: h·1 = {P}·13,6.", "For the same pressure, column height is inversely proportional to density: h·1 = {P}·13.6.", "Bei gleichem Druck ist die Säulenhöhe umgekehrt zur Dichte: h·1 = {P}·13,6."),
          w("h = {=P*13.6} cm = {=P*13.6/100:2} m.", "h = {=P*13.6} cm = {=P*13.6/100:2} m.", "h = {=P*13.6} cm = {=P*13.6/100:2} m.")]),
      },
      { // k2 tansiyon mmHg → kPa
        vars: { P: { values: [80, 90, 120, 140] } },
        answer: "13600 * 10 * (P / 1000) / 1000", unit: "kPa", decimals: 2,
        distractors: ["P / 10", "13600 * 10 * (P / 100) / 1000", "P * 13.6 / 1000", "P / 7.5 / 10"],
        figure: (v, f) => sutunlar(f, [{ x: 140, h: 40 + v.P / 2, cls: "liq3", yazi: f.n(v.P) + " mmHg" }], FC(f, "tansiyon aleti", "blood pressure gauge", "Blutdruckmessgerät")),
        text: X((w) => w("Bir tansiyon aleti, büyük tansiyonu {P} mmHg olarak gösteriyor. Bu basınç kaç kPa'dır? (dcıva = 13600 kg/m³, g = 10 m/s²)",
          "A blood pressure monitor shows a systolic pressure of {P} mmHg. What is this pressure in kPa? (dHg = 13600 kg/m³, g = 10 m/s²)",
          "Ein Blutdruckmessgerät zeigt einen oberen Wert von {P} mmHg. Wie viel kPa sind das? (dHg = 13600 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("{P} mmHg, {=P/1000} m yüksekliğinde cıva sütununun basıncıdır.", "{P} mmHg is the pressure of a mercury column {=P/1000} m tall.", "{P} mmHg ist der Druck einer {=P/1000} m hohen Quecksilbersäule."),
          w("P = 13600·10·{=P/1000} = {=136*P} Pa = {=0.136*P:2} kPa.", "P = 13600·10·{=P/1000} = {=136*P} Pa = {=0.136*P:2} kPa.", "P = 13600·10·{=P/1000} = {=136*P} Pa = {=0.136*P:2} kPa.")]),
      },
      { // k3 yağlı barometre
        vars: { P: { values: [70, 72, 74, 76] } },
        answer: "P * 13.6 / 0.8 / 100", decimals: 2,
        distractors: ["P * 13.6 / 100", "P * 0.8 / 13.6", "P / 0.8 / 100", "P * 13.6 * 0.8 / 100"],
        figure: (v, f) => sutunlar(f, [{ x: 90, h: 50, cls: "liq3", yazi: f.n(v.P) + " cmHg" }, { x: 220, h: 135, cls: "liq2", yazi: "h = ?" }], FC(f, "dyağ = 0,8 g/cm³", "doil = 0.8 g/cm³", "dÖl = 0,8 g/cm³")),
        text: X((w) => w("Cıvalı barometrenin {P} cmHg gösterdiği bir yerde, özkütlesi 0,8 g/cm³ olan yağ ile yapılmış bir barometrede yağ sütunu kaç m yükselir? (dcıva = 13,6 g/cm³)",
          "Where a mercury barometer reads {P} cmHg, how tall is the column in a barometer filled with oil of density 0.8 g/cm³, in m? (dHg = 13.6 g/cm³)",
          "Wo ein Quecksilberbarometer {P} cmHg anzeigt: Wie hoch steht die Säule in einem Barometer mit Öl der Dichte 0,8 g/cm³, in m? (dHg = 13,6 g/cm³)")),
        steps: X((w) => [
          w("Basınçlar eşit: h·0,8 = {P}·13,6 ⇒ h = {=P*13.6/0.8} cm.", "Equal pressures: h·0.8 = {P}·13.6 ⇒ h = {=P*13.6/0.8} cm.", "Gleiche Drücke: h·0,8 = {P}·13,6 ⇒ h = {=P*13.6/0.8} cm."),
          w("h = {=P*13.6/0.8/100:2} m.", "h = {=P*13.6/0.8/100:2} m.", "h = {=P*13.6/0.8/100:2} m.")]),
      },
      { // k4 kPa → su sütunu
        vars: { P: { values: [30, 45, 60, 85] } },
        answer: "P * 1000 / (1000 * 10)", decimals: 1,
        distractors: ["P * 10", "P / 100", "P / 13.6", "P / 5"],
        figure: (v, f) => tank(f, "h = ?", FC(f, "basınç ölçer: ", "gauge: ", "Manometer: ") + f.n(v.P) + " kPa", "liq", FC(f, "su deposu", "water tank", "Wassertank")),
        text: X((w) => w("Bir su deposunun tabanındaki basınç ölçer, suyun oluşturduğu basıncı {P} kPa olarak gösteriyor. Depodaki suyun yüksekliği kaç m'dir? (dsu = 1000 kg/m³, g = 10 m/s²)",
          "A gauge at the bottom of a water tank shows the water pressure as {P} kPa. How deep is the water in the tank, in m? (dwater = 1000 kg/m³, g = 10 m/s²)",
          "Ein Manometer am Boden eines Wassertanks zeigt einen Wasserdruck von {P} kPa. Wie hoch steht das Wasser, in m? (dWasser = 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("P = {P} kPa = {=P*1000} Pa = d·g·h.", "P = {P} kPa = {=P*1000} Pa = d·g·h.", "P = {P} kPa = {=P*1000} Pa = d·g·h."),
          w("h = {=P*1000} / (1000·10) = {=P/10:1} m.", "h = {=P*1000} / (1000·10) = {=P/10:1} m.", "h = {=P*1000} / (1000·10) = {=P/10:1} m.")]),
      },
      { // k5 kPa → cmHg
        vars: { n: { values: [1, 2, 3, 5] }, P: "13.6 * n" },
        answer: "P * 1000 / (13600 * 10) * 100", unit: "cmHg",
        distractors: ["P * 10", "P / 13.6", "P * 13.6", "P"],
        figure: (v, f) => sutunlar(f, [{ x: 140, h: 30 + 18 * v.n, cls: "liq3", yazi: "? cmHg" }], FC(f, "basınç = ", "pressure = ", "Druck = ") + f.n(v.P) + " kPa"),
        text: X((w) => w("Bir boru hattındaki basınç farkı {P} kPa olarak ölçülüyor. Bu basınç farkı kaç cm yüksekliğindeki cıva sütununun basıncına eşittir? (dcıva = 13600 kg/m³, g = 10 m/s²)",
          "The pressure difference in a pipeline is measured as {P} kPa. This equals the pressure of a mercury column how many cm tall? (dHg = 13600 kg/m³, g = 10 m/s²)",
          "Der Druckunterschied in einer Rohrleitung beträgt {P} kPa. Dem Druck einer wie viel cm hohen Quecksilbersäule entspricht das? (dHg = 13600 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("{P} kPa = {=P*1000} Pa = 13600·10·h.", "{P} kPa = {=P*1000} Pa = 13600·10·h.", "{P} kPa = {=P*1000} Pa = 13600·10·h."),
          w("h = {=P*1000} / 136000 = {=P/1360} m = {=10*n} cm.", "h = {=P*1000} / 136000 = {=P/1360} m = {=10*n} cm.", "h = {=P*1000} / 136000 = {=P/1360} m = {=10*n} cm.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
