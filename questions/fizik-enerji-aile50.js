// FİZİK · iş, güç ve enerji (11. sınıf, zor) — K14 aile-50 (#108).
//   isi-sicaklik-artisi : mekanik enerji (kinetik, potansiyel, motor işi) sürtünmeyle iç enerjiye dönüşür; dönüşen enerjinin bir kısmı bir cisme
//                         geçer → sıcaklık artışı ΔT = Q/(m·c). Her kurguda iki ayrı adım: (1) dönüşen enerji, (2) ısı → sıcaklık.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile50.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";

  // ================= fiz11-enerji-isi-sicaklik-artisi-zor =================
  {
    const { X, FC } = QB.ORTAK;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    const yarimDegil = (e, d) => `abs(${10 ** d} * (${e}) - floor(${10 ** d} * (${e})) - 0.5) > 0.02`; // tam yarım (…5) yuvarlama sınırında olmasın
    const fig = (kind) => (v, f) => {
      if (kind === "fren") { // otomobil frenle duruyor: başta v, sonda durgun (kesikli)
        const yb = 110, s = f.svg(340, yb + 42);
        s.add(f.zemin("plain", 14, 326, yb), f.car(30, yb, 70, ""), f.arrow(110, yb - 22, 160, yb - 22, "acc", 8), lg(f, 166, yb - 22, "v = " + f.$("v") + " m/s", "start", "b"));
        s.add(`<g opacity="0.45">${f.car(240, yb, 70, "")}</g>`, lg(f, 275, yb - 48, "v = 0", "middle", "b"));
        s.add(lg(f, 14, 18, "m = " + f.$("m") + " kg"), lg(f, 326, 18, FC(f, "diskler: ", "discs: ", "Scheiben: ") + f.$("md") + " kg", "end"));
        s.add(f.dimH(65, 275, yb + 18, FC(f, "frenleme", "braking", "Bremsweg"), true, true));
        return s;
      }
      if (kind === "joule") { // Joule düzeneği: düşen ağırlık, ip, makara, sudaki kanatlı çark
        const s = f.svg(340, 196), yb = 176, xm = 226, ym = 40, hp = 40 * v.h;
        s.add(f.vessel(40, 70, 110, yb - 70, 80), f.line(95, 46, 95, yb - 30, "ln thick"));
        for (const dy of [0, 22]) s.add(f.line(75, yb - 46 + dy, 115, yb - 46 + dy, "ln thick"));
        s.add(f.makara(95, 46, 8), f.makara(xm, ym, 12), f.line(95, 38, xm, ym - 12), f.line(xm + 12, ym, xm + 12, ym + 28));
        s.add(f.nesne("weight", xm - 2, ym + 28, 28, 34, ""), lg(f, xm + 40, ym + 50, "M = " + f.$("M") + " kg"));
        s.add(f.dashed(xm - 8, ym + 62 + hp, xm + 36, ym + 62 + hp), f.dimV(xm - 18, ym + 62, ym + 62 + hp, "h = " + f.$("h") + " m", false, true));
        s.add(lg(f, 46, yb - 9, FC(f, "su: ", "water: ", "Wasser: ") + f.$("ms") + " kg", "start"), lg(f, 330, 14, FC(f, "düşüş sayısı n = ", "number of drops n = ", "Anzahl der Fälle n = ") + f.$("n"), "end"));
        return s;
      }
      if (kind === "mermi") { // kurşun mermi tahta hedefe saplanıyor
        const s = f.svg(340, 134), y0 = 64;
        s.add(f.rect(40, y0 - 5, 22, 10, "obj", 4), f.arrow(70, y0, 130, y0, "acc", 8), lg(f, 100, y0 - 16, "v = " + f.$("v") + " m/s", "middle", "b"));
        s.add(f.rect(230, 16, 40, 92, "obj"), lg(f, 250, 122, FC(f, "tahta hedef", "wooden target", "Holzziel"), "middle"));
        s.add(lg(f, 40, y0 + 22, "m = " + f.$("mg") + " g", "start"), lg(f, 14, 14, FC(f, "kurşun: c = 130 J/(kg·°C)", "lead: c = 130 J/(kg·°C)", "Blei: c = 130 J/(kg·°C)")));
        return s;
      }
      if (kind === "civi") { // çekiç tahtaya çivi çakıyor
        const s = f.svg(340, 170), yt = 120;
        s.add(f.rect(60, yt, 220, 36, "obj"), f.rect(167, yt - 34, 6, 40, "obj"), f.rect(158, yt - 38, 24, 5, "obj"));
        s.add(f.rect(146, 30, 48, 22, "obj", 3), f.line(194, 41, 290, 41, "ln thick"), f.arrow(214, 58, 214, 86, "acc", 8), lg(f, 222, 72, "v = " + f.$("v") + " m/s", "start", "b"));
        s.add(lg(f, 140, 41, FC(f, "çekiç ", "hammer ", "Hammer ") + f.$("M") + " kg", "end"), lg(f, 156, yt - 20, FC(f, "çivi ", "nail ", "Nagel ") + f.$("mg") + " g", "end"));
        s.add(lg(f, 326, 16, "n = " + f.$("n") + FC(f, " vuruş", " blows", " Schläge"), "end"));
        return s;
      }
      // matkap: alüminyum bloğu deliyor
      const s = f.svg(340, 160), yt = 100;
      s.add(f.rect(110, yt, 150, 44, "obj"), lg(f, 185, yt + 31, FC(f, "alüminyum ", "aluminium ", "Aluminium ") + f.$("m") + " kg", "middle"));
      s.add(f.rect(150, 26, 70, 34, "obj", 6), f.rect(176, 60, 18, 12, "obj"), f.line(185, 72, 185, yt + 10, "ln thick"), f.rect(205, 60, 16, 30, "obj", 3));
      s.add(lg(f, 144, 34, "P = " + f.$("P") + " W", "end", "b"), lg(f, 144, 54, "t = " + f.$("t") + " s", "end", "b"));
      return s;
    };
    QB.add({
      id: "fiz11-enerji-isi-sicaklik-artisi-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
      aile: "enerji-isi-sicaklik-artisi", outcome: "FİZ.12.2.5", celdiriciIsaret: true,
      unit: "°C",
      scenarios: [
        { // k1 otomobil frenle duruyor: kinetik enerjinin bir kısmı fren disklerini ısıtır
          vars: { m: { values: [1000, 1200, 1500] }, v: { values: [15, 20, 25] }, md: { values: [20, 24, 30] }, p: { values: [60, 80] },
            E: "0.5 * m * v^2", Q: "p / 100 * E", dT: "Q / (md * 450)" },
          where: ["dT >= 5", "dT <= 45", yarimDegil("dT", 1)],
          answer: "dT", decimals: 1,
          distractors: ["E / (md * 450)", "2 * dT", "dT / 4", "p / 100 * m * v / (2 * md * 450)"],
          figure: fig("fren"),
          text: X((w) => w("Kütlesi {m} kg olan bir otomobil düz yolda v = {v} m/s süratle giderken sürücü fren yapıyor ve otomobil duruyor. Kinetik enerjinin %{p} oranındaki kısmı çelik fren disklerinin iç enerjisine dönüşüyor. Disklerin toplam kütlesi {md} kg ise sıcaklıkları kaç °C artar? (c<sub>çelik</sub> = 450 J/(kg·°C))",
            "A car of mass {m} kg is travelling on a level road at v = {v} m/s when the driver brakes and the car stops. {p}% of the kinetic energy becomes internal energy of the steel brake discs. If the discs have a total mass of {md} kg, by how many °C does their temperature rise? (c<sub>steel</sub> = 450 J/(kg·°C))",
            "Ein Auto der Masse {m} kg fährt auf ebener Straße mit v = {v} m/s, als der Fahrer bremst und das Auto anhält. {p} % der kinetischen Energie werden zu innerer Energie der stählernen Bremsscheiben. Um wie viel °C steigt ihre Temperatur, wenn die Scheiben zusammen {md} kg wiegen? (c<sub>Stahl</sub> = 450 J/(kg·°C))")),
          steps: X((w) => [
            w("1. adım (enerji): E<sub>k</sub> = ½·m·v² = ½·{m}·{v}² = {=E} J; disklere geçen ısı Q = %{p}·E<sub>k</sub> = {=Q} J.",
              "Step 1 (energy): E<sub>k</sub> = ½·m·v² = ½·{m}·{v}² = {=E} J; heat into the discs Q = {p}%·E<sub>k</sub> = {=Q} J.",
              "1. Schritt (Energie): E<sub>kin</sub> = ½·m·v² = ½·{m}·{v}² = {=E} J; Wärme in die Scheiben Q = {p} %·E<sub>kin</sub> = {=Q} J."),
            w("2. adım (sıcaklık): Q = m<sub>d</sub>·c·ΔT → ΔT = {=Q} / ({md}·450) = {=dT:1} °C.",
              "Step 2 (temperature): Q = m<sub>d</sub>·c·ΔT → ΔT = {=Q} / ({md}·450) = {=dT:1} °C.",
              "2. Schritt (Temperatur): Q = m<sub>S</sub>·c·ΔT → ΔT = {=Q} / ({md}·450) = {=dT:1} °C.")]),
        },
        { // k2 Joule düzeneği: düşen ağırlığın potansiyel enerjisi kanatlı çarkla suya aktarılır (n kez)
          vars: { M: { values: [10, 15, 20, 25] }, h: { values: [1.5, 2] }, n: { values: [10, 20, 30] }, ms: { values: [0.4, 0.5, 0.8] },
            W: "n * M * 10 * h", dT: "W / (ms * 4200)" },
          where: ["dT >= 1", "dT <= 12", yarimDegil("dT", 2)],
          answer: "dT", decimals: 2,
          distractors: ["dT / n", "dT / 10", "W / ((M + ms) * 4200)", "2 * dT"],
          figure: fig("joule"),
          text: X((w) => w("Joule'ün deney düzeneğine benzer bir düzenekte M = {M} kg kütleli bir ağırlık h = {h} m yükseklikten sabit süratle iniyor ve ipe bağlı kanatlı çarkı döndürerek kaptaki {ms} kg suyu karıştırıyor. Ağırlık her inişten sonra yeniden yukarı alınıyor ve deney n = {n} kez tekrarlanıyor. Ağırlığın kaybettiği potansiyel enerjinin tamamı suya geçtiğine göre suyun sıcaklığı kaç °C artar? (g = 10 m/s², c<sub>su</sub> = 4200 J/(kg·°C))",
            "In an apparatus similar to Joule's, a weight of mass M = {M} kg descends at constant speed through a height h = {h} m and, via a cord, turns a paddle wheel that stirs {ms} kg of water in a container. After each descent the weight is raised again, and the procedure is repeated n = {n} times. If all the potential energy lost by the weight goes into the water, by how many °C does the water temperature rise? (g = 10 m/s², c<sub>water</sub> = 4200 J/(kg·°C))",
            "In einer Anordnung wie bei Joules Versuch sinkt ein Gewicht der Masse M = {M} kg mit konstanter Geschwindigkeit um h = {h} m und dreht über eine Schnur ein Schaufelrad, das {ms} kg Wasser in einem Gefäß rührt. Nach jedem Absinken wird das Gewicht wieder hochgezogen; der Vorgang wird n = {n}-mal wiederholt. Um wie viel °C steigt die Wassertemperatur, wenn die gesamte vom Gewicht verlorene potenzielle Energie ins Wasser geht? (g = 10 m/s², c<sub>Wasser</sub> = 4200 J/(kg·°C))")),
          steps: X((w) => [
            w("1. adım (enerji): sabit süratle indiği için kinetik enerji değişmez; her inişte suya M·g·h = {M}·10·{h} = {=M*10*h} J, n inişte W = {n}·{=M*10*h} = {=W} J geçer.",
              "Step 1 (energy): since it descends at constant speed its kinetic energy does not change; each descent gives the water M·g·h = {M}·10·{h} = {=M*10*h} J, and n descents give W = {n}·{=M*10*h} = {=W} J.",
              "1. Schritt (Energie): wegen der konstanten Geschwindigkeit ändert sich die kinetische Energie nicht; jedes Absinken gibt M·g·h = {M}·10·{h} = {=M*10*h} J ans Wasser, n-mal also W = {n}·{=M*10*h} = {=W} J."),
            w("2. adım (sıcaklık): ΔT = W/(m<sub>su</sub>·c) = {=W} / ({ms}·4200) = {=dT:2} °C.",
              "Step 2 (temperature): ΔT = W/(m<sub>water</sub>·c) = {=W} / ({ms}·4200) = {=dT:2} °C.",
              "2. Schritt (Temperatur): ΔT = W/(m<sub>Wasser</sub>·c) = {=W} / ({ms}·4200) = {=dT:2} °C.")]),
        },
        { // k3 kurşun mermi tahta hedefe saplanıyor: kinetik enerjinin bir kısmı mermiyi ısıtır
          vars: { mg: { values: [8, 10, 12] }, v: { values: [250, 300, 350, 400] }, p: { values: [40, 50, 60] },
            Ek: "0.5 * mg / 1000 * v^2", Q: "p / 100 * Ek", dT: "Q / (mg / 1000 * 130)" },
          where: ["dT <= 250", "dT >= 50", yarimDegil("dT", 0)],
          answer: "dT", decimals: 0,
          distractors: ["Ek / (mg / 1000 * 130)", "p / 100 * v^2 / 130", "dT / 2", "p / 100 * Ek / 130"],
          figure: fig("mermi"),
          text: X((w) => w("Kütlesi m = {mg} g olan kurşun bir mermi v = {v} m/s süratle yatay giderken kalın bir tahta hedefe saplanıp duruyor. Merminin kinetik enerjisinin %{p} oranındaki kısmı merminin kendi iç enerjisine dönüşüyor. Merminin sıcaklığı kaç °C artar? (c<sub>kurşun</sub> = 130 J/(kg·°C); merminin erimediği kabul ediliyor.)",
            "A lead bullet of mass m = {mg} g moving horizontally at v = {v} m/s embeds itself in a thick wooden target and stops. {p}% of the bullet's kinetic energy becomes internal energy of the bullet itself. By how many °C does the bullet's temperature rise? (c<sub>lead</sub> = 130 J/(kg·°C); assume the bullet does not melt.)",
            "Ein Bleigeschoss der Masse m = {mg} g fliegt waagerecht mit v = {v} m/s, dringt in ein dickes Holzziel ein und bleibt stecken. {p} % seiner kinetischen Energie werden zu innerer Energie des Geschosses selbst. Um wie viel °C steigt seine Temperatur? (c<sub>Blei</sub> = 130 J/(kg·°C); das Geschoss schmilzt nicht.)")),
          steps: X((w) => [
            w("1. adım (enerji): m = {=mg/1000:3} kg; E<sub>k</sub> = ½·m·v² = ½·{=mg/1000:3}·{v}² = {=Ek} J; mermiye kalan ısı Q = %{p}·E<sub>k</sub> = {=Q} J.",
              "Step 1 (energy): m = {=mg/1000:3} kg; E<sub>k</sub> = ½·m·v² = ½·{=mg/1000:3}·{v}² = {=Ek} J; heat kept by the bullet Q = {p}%·E<sub>k</sub> = {=Q} J.",
              "1. Schritt (Energie): m = {=mg/1000:3} kg; E<sub>kin</sub> = ½·m·v² = ½·{=mg/1000:3}·{v}² = {=Ek} J; im Geschoss bleibende Wärme Q = {p} %·E<sub>kin</sub> = {=Q} J."),
            w("2. adım (sıcaklık): ΔT = Q/(m·c) = {=Q} / ({=mg/1000:3}·130) = {=dT:0} °C.",
              "Step 2 (temperature): ΔT = Q/(m·c) = {=Q} / ({=mg/1000:3}·130) = {=dT:0} °C.",
              "2. Schritt (Temperatur): ΔT = Q/(m·c) = {=Q} / ({=mg/1000:3}·130) = {=dT:0} °C.")]),
        },
        { // k4 çekiçle çivi çakma: n vuruşun kinetik enerjisinin bir kısmı çiviyi ısıtır
          vars: { M: { values: [0.4, 0.5, 0.6] }, v: { values: [4, 5, 6] }, n: { values: [10, 15, 20] }, p: { values: [25, 50] }, mg: { values: [8, 10, 12] },
            E1: "0.5 * M * v^2", Q: "p / 100 * n * E1", dT: "Q / (mg / 1000 * 450)" },
          where: ["dT >= 2", "dT <= 80", yarimDegil("dT", 1)],
          answer: "dT", decimals: 1,
          distractors: ["dT / n", "100 * dT / p", "Q / (M * 450)", "2 * dT"],
          figure: fig("civi"),
          text: X((w) => w("Kütlesi {M} kg olan bir çekiç, bir tahtaya çakılan {mg} g kütleli çelik çiviye her seferinde v = {v} m/s süratle çarpıp duruyor. Çekiç çiviye n = {n} kez vuruyor ve her vuruşta çekicin kinetik enerjisinin %{p} oranındaki kısmı çivinin iç enerjisine dönüşüyor. Çivinin ısı kaybı önemsiz olduğuna göre çivinin sıcaklığı kaç °C artar? (c<sub>çelik</sub> = 450 J/(kg·°C))",
            "A hammer of mass {M} kg strikes a {mg} g steel nail being driven into a board, hitting it each time at v = {v} m/s and stopping. The hammer strikes the nail n = {n} times, and in each blow {p}% of the hammer's kinetic energy becomes internal energy of the nail. Neglecting heat loss from the nail, by how many °C does its temperature rise? (c<sub>steel</sub> = 450 J/(kg·°C))",
            "Ein Hammer der Masse {M} kg trifft einen {mg} g schweren Stahlnagel, der in ein Brett geschlagen wird, jedes Mal mit v = {v} m/s und kommt dabei zur Ruhe. Der Hammer schlägt n = {n}-mal zu, und bei jedem Schlag werden {p} % seiner kinetischen Energie zu innerer Energie des Nagels. Um wie viel °C steigt die Temperatur des Nagels, wenn seine Wärmeabgabe vernachlässigt wird? (c<sub>Stahl</sub> = 450 J/(kg·°C))")),
          steps: X((w) => [
            w("1. adım (enerji): bir vuruşta E = ½·M·v² = ½·{M}·{v}² = {=E1:2} J; çiviye geçen toplam ısı Q = {n}·%{p}·{=E1:2} = {=Q:2} J.",
              "Step 1 (energy): per blow E = ½·M·v² = ½·{M}·{v}² = {=E1:2} J; total heat into the nail Q = {n}·{p}%·{=E1:2} = {=Q:2} J.",
              "1. Schritt (Energie): pro Schlag E = ½·M·v² = ½·{M}·{v}² = {=E1:2} J; gesamte Wärme im Nagel Q = {n}·{p} %·{=E1:2} = {=Q:2} J."),
            w("2. adım (sıcaklık): ΔT = Q/(m<sub>çivi</sub>·c) = {=Q:2} / ({=mg/1000:3}·450) = {=dT:1} °C.",
              "Step 2 (temperature): ΔT = Q/(m<sub>nail</sub>·c) = {=Q:2} / ({=mg/1000:3}·450) = {=dT:1} °C.",
              "2. Schritt (Temperatur): ΔT = Q/(m<sub>Nagel</sub>·c) = {=Q:2} / ({=mg/1000:3}·450) = {=dT:1} °C.")]),
        },
        { // k5 matkap: motorun t sürede yaptığı işin bir kısmı alüminyum bloğa ısı olarak geçer (güç → iş → ısı)
          vars: { P: { values: [400, 500, 600, 800] }, t: { values: [20, 30, 40, 60] }, p: { values: [40, 60] }, m: { values: [0.5, 1, 2] },
            W: "P * t", Q: "p / 100 * W", dT: "Q / (m * 900)" },
          where: ["dT >= 2", "dT <= 60", "p / 100 * P / (m * 900) >= 0.1", yarimDegil("dT", 1)],
          answer: "dT", decimals: 1,
          distractors: ["W / (m * 900)", "p / 100 * P / (m * 900)", "(1 - p / 100) * W / (m * 900)", "2 * dT"],
          figure: fig("matkap"),
          text: X((w) => w("Gücü P = {P} W olan bir matkap, kütlesi {m} kg olan alüminyum bir bloğu t = {t} s boyunca deliyor. Matkabın bu sürede yaptığı işin %{p} oranındaki kısmı sürtünmeyle bloğa ısı olarak geçiyor. Bloğun ısı kaybı önemsiz olduğuna göre bloğun sıcaklığı kaç °C artar? (c<sub>alüminyum</sub> = 900 J/(kg·°C))",
            "A drill of power P = {P} W drills into an aluminium block of mass {m} kg for t = {t} s. Through friction, {p}% of the work done by the drill in this time passes into the block as heat. Neglecting heat loss from the block, by how many °C does its temperature rise? (c<sub>aluminium</sub> = 900 J/(kg·°C))",
            "Eine Bohrmaschine der Leistung P = {P} W bohrt t = {t} s lang in einen Aluminiumblock der Masse {m} kg. Durch Reibung gehen {p} % der in dieser Zeit verrichteten Arbeit als Wärme in den Block. Um wie viel °C steigt die Temperatur des Blocks, wenn seine Wärmeabgabe vernachlässigt wird? (c<sub>Aluminium</sub> = 900 J/(kg·°C))")),
          steps: X((w) => [
            w("1. adım (iş): W = P·t = {P}·{t} = {=W} J; bloğa geçen ısı Q = %{p}·W = {=Q} J.",
              "Step 1 (work): W = P·t = {P}·{t} = {=W} J; heat into the block Q = {p}%·W = {=Q} J.",
              "1. Schritt (Arbeit): W = P·t = {P}·{t} = {=W} J; Wärme in den Block Q = {p} %·W = {=Q} J."),
            w("2. adım (sıcaklık): ΔT = Q/(m·c) = {=Q} / ({m}·900) = {=dT:1} °C.",
              "Step 2 (temperature): ΔT = Q/(m·c) = {=Q} / ({m}·900) = {=dT:1} °C.",
              "2. Schritt (Temperatur): ΔT = Q/(m·c) = {=Q} / ({m}·900) = {=dT:1} °C.")]),
        },
      ],
    });
  }
})();
