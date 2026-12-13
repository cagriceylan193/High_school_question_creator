// FİZİK · ısı ve sıcaklık (9. sınıf, kolay) — aile-40 (#70): ısı sığası, ısıtıcıdan alınan ısı ile ısınma,
// ısıl dengede verilen ısı = alınan ısı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  const S = { min: 1, max: 5 };
  const lbl = (f, x, y, s, a) => f.text(x, y, s, { size: 12, halo: true, a: a || "middle" });

  // ---------- 1) fiz9-isi-isi-sigasi-kolay: ısı sığası C = m·c = Q/ΔT ----------
  QB.add({
    id: "fiz9-isi-isi-sigasi-kolay", subject: "fizik", topic: "isi", grade: 9, level: 1,
    aile: "isi-isi-sigasi", outcome: "FİZ.9.4.2", beceri: ["FBAB10"],
    unit: "J/°C", decimals: 0,
    scenarios: [
      { // k1 döküm demir tava: C = m·c
        vars: { m: { values: [0.8, 1.2, 1.5, 2, 2.4, 3] }, C: "450 * m" },
        where: dist(["C", "450 / m", "450", "450000 * m", "450 + m"]),
        answer: "C", distractors: ["450 / m", "450", "450000 * m", "450 + m"],
        figure: (v, f) => {
          const s = f.svg(320, 150), w = 70 + 30 * v.m;
          s.add(f.poly([[60, 54], [60 + w, 54], [52 + w, 82], [68, 82]], "obj"), f.line(60 + w, 58, 60 + w + 70, 48, "ln thick"),
            f.isitici(50, 102, w + 20, "ocak"),
            lbl(f, 60 + w / 2, 34, FC(f, "döküm demir tava", "cast-iron pan", "gusseiserne Pfanne")),
            lbl(f, 60 + w / 2, 68, "m = " + f.$("m") + " kg"),
            f.text(160, 140, "c = 450 J/kg·°C", { cls: "mut", size: 12, halo: true }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan döküm demir bir tava ocak üzerinde duruyor. Demirin öz ısısı 450 J/kg·°C olduğuna göre tavanın ısı sığası kaç J/°C'dir?",
          "A cast-iron pan of mass {m} kg is on a stove. The specific heat of iron is 450 J/kg·°C. What is the heat capacity of the pan, in J/°C?",
          "Eine gusseiserne Pfanne der Masse {m} kg steht auf dem Herd. Die spezifische Wärmekapazität von Eisen beträgt 450 J/(kg·°C). Wie groß ist die Wärmekapazität der Pfanne in J/°C?")),
        steps: X((w) => [
          w("Isı sığası, cismin sıcaklığını 1 °C artırmak için gereken ısıdır: C = m·c (kütle ile öz ısının çarpımı).", "Heat capacity is the heat needed to raise the body's temperature by 1 °C: C = m·c (mass times specific heat).", "Die Wärmekapazität ist die Wärme, die die Temperatur des Körpers um 1 °C erhöht: C = m·c (Masse mal spezifische Wärmekapazität)."),
          w("C = {m} · 450 = {C} J/°C. (Öz ısı 450 J/kg·°C maddeye aittir; ısı sığası kütleyle büyür.)", "C = {m} · 450 = {C} J/°C. (The specific heat 450 J/kg·°C belongs to the material; heat capacity grows with mass.)", "C = {m} · 450 = {C} J/°C. (Die spezifische Wärmekapazität gehört zum Stoff; die Wärmekapazität wächst mit der Masse.)")]),
      },
      { // k2 alüminyum blok deneyi: C = Q/ΔT (ölçümden)
        vars: { m: { values: [0.5, 1.5, 2, 2.5] }, T1: { values: [15, 20, 25] }, dT: { values: [10, 30, 40, 50] }, T2: "T1 + dT", Q: "0.9 * m * dT", C: "1000 * Q / dT" },
        where: [isInt("Q", 1), ...dist(["C", "1000 * Q / T2", "Q / dT", "1000 * Q / (m * dT)", "1000 * Q / T1"])],
        answer: "C", distractors: ["1000 * Q / T2", "Q / dT", "1000 * Q / (m * dT)", "1000 * Q / T1"],
        figure: (v, f) => {
          const s = f.svg(320, 170), bw = 44 + 14 * v.m;
          s.add(f.isiKap(110 - bw / 2, 52, bw, 60, "blok"), f.isitici(60, 112, 100, "plaka"), f.termometre(200, 34, 84, 0.3 + v.dT / 120),
            lbl(f, 110, 46, FC(f, "alüminyum blok", "aluminium block", "Aluminiumblock")), lbl(f, 110, 100, f.$("m") + " kg"),
            lbl(f, 216, 40, "T_1 = " + f.$("T1") + " °C", "start"), lbl(f, 216, 64, "T_2 = " + f.$("T2") + " °C", "start"),
            lbl(f, 110, 146, "Q = " + f.$("Q") + " kJ"));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan alüminyum bir blok, elektrikli bir plaka üzerinde ısıtılıyor. Bloğa {Q} kJ ısı verildiğinde sıcaklığı {T1} °C'den {T2} °C'ye çıkıyor. Isı kaybı olmadığına göre bloğun ısı sığası kaç J/°C'dir?",
          "An aluminium block of mass {m} kg is heated on an electric hot plate. When it receives {Q} kJ of heat, its temperature rises from {T1} °C to {T2} °C. With no heat loss, what is the heat capacity of the block, in J/°C?",
          "Ein Aluminiumblock der Masse {m} kg wird auf einer elektrischen Heizplatte erwärmt. Nach Zufuhr von {Q} kJ Wärme steigt seine Temperatur von {T1} °C auf {T2} °C. Wie groß ist die Wärmekapazität des Blocks in J/°C, wenn keine Wärme verloren geht?")),
        steps: X((w) => [
          w("Isı sığası, verilen ısının sıcaklık değişimine oranıdır: C = Q/ΔT. Q = {Q} kJ = {=1000*Q} J, ΔT = {T2} − {T1} = {dT} °C.", "Heat capacity is the heat supplied divided by the temperature change: C = Q/ΔT. Q = {Q} kJ = {=1000*Q} J, ΔT = {T2} − {T1} = {dT} °C.", "Die Wärmekapazität ist zugeführte Wärme durch Temperaturänderung: C = Q/ΔT. Q = {Q} kJ = {=1000*Q} J, ΔT = {T2} − {T1} = {dT} °C."),
          w("C = {=1000*Q} / {dT} = {C} J/°C. (Kütleye bölünürse öz ısı bulunur; soru ısı sığasını istiyor.)", "C = {=1000*Q} / {dT} = {C} J/°C. (Dividing by the mass would give the specific heat; the question asks for the heat capacity.)", "C = {=1000*Q} / {dT} = {C} J/°C. (Teilt man noch durch die Masse, erhält man die spezifische Wärmekapazität; gefragt ist die Wärmekapazität.)")]),
      },
      { // k3 çelik çaydanlık + içindeki su: toplam ısı sığası
        vars: { mk: { values: [0.4, 0.6, 0.8, 1.2] }, ms: { values: [1, 1.5, 2] }, C: "500 * mk + 4200 * ms" },
        where: dist(["C", "4200 * ms", "500 * mk", "4700 * (mk + ms)", "4200 * ms - 500 * mk"]),
        answer: "C", distractors: ["4200 * ms", "500 * mk", "4700 * (mk + ms)", "4200 * ms - 500 * mk"],
        figure: (v, f) => {
          const s = f.svg(320, 170), h = 50 + 14 * v.ms;
          s.add(f.isiKap(90, 140 - h, 100, h, "tencere", { sivi: 0.45 + 0.1 * v.ms, kapak: true }), f.path(`M190,${148 - h * 0.6} L224,${140 - h} L230,${144 - h}`, "ln thick"),
            f.line(70, 140, 250, 140, "ln"),
            lbl(f, 140, 132 - h * 0.25, FC(f, "su", "water", "Wasser") + ": " + f.$("ms") + " kg"),
            f.text(140, 154, FC(f, "çelik çaydanlık: ", "steel kettle: ", "Stahlkessel: ") + f.$("mk") + " kg", { size: 12, cls: "mut", halo: true }),
            lbl(f, 140, 16, FC(f, "c_{çelik} = 500, c_{su} = 4200 (J/kg·°C)", "c_{steel} = 500, c_{water} = 4200 (J/kg·°C)", "c_{Stahl} = 500, c_{Wasser} = 4200 (J/kg·°C)")));
          return s;
        },
        text: X((w) => w("Kütlesi {mk} kg olan çelik bir çaydanlığın içinde {ms} kg su vardır. Çeliğin öz ısısı 500 J/kg·°C, suyun öz ısısı 4200 J/kg·°C'dir. Çaydanlık ve içindeki suyun birlikte ısı sığası kaç J/°C'dir?",
          "A steel kettle of mass {mk} kg contains {ms} kg of water. The specific heat of steel is 500 J/kg·°C and that of water is 4200 J/kg·°C. What is the combined heat capacity of the kettle and the water in it, in J/°C?",
          "Ein Stahlkessel der Masse {mk} kg enthält {ms} kg Wasser. Die spezifische Wärmekapazität von Stahl beträgt 500 J/(kg·°C), die von Wasser 4200 J/(kg·°C). Wie groß ist die gemeinsame Wärmekapazität von Kessel und Wasser in J/°C?")),
        steps: X((w) => [
          w("Birlikte ısınan cisimlerin ısı sığaları toplanır: C = m<sub>çelik</sub>·c<sub>çelik</sub> + m<sub>su</sub>·c<sub>su</sub>.", "The heat capacities of bodies heated together add up: C = m<sub>steel</sub>·c<sub>steel</sub> + m<sub>water</sub>·c<sub>water</sub>.", "Die Wärmekapazitäten gemeinsam erwärmter Körper addieren sich: C = m<sub>Stahl</sub>·c<sub>Stahl</sub> + m<sub>Wasser</sub>·c<sub>Wasser</sub>."),
          w("C = {mk}·500 + {ms}·4200 = {=500*mk} + {=4200*ms} = {C} J/°C.", "C = {mk}·500 + {ms}·4200 = {=500*mk} + {=4200*ms} = {C} J/°C.", "C = {mk}·500 + {ms}·4200 = {=500*mk} + {=4200*ms} = {C} J/°C.")]),
      },
      { // k4 granit numunenin sıcaklık–ısı grafiği: C = eğimin tersi
        vars: { s: S, T1: "pick(s, 10, 20, 15, 10, 20)", dT: "pick(s, 20, 40, 30, 40, 20)", Q: "pick(s, 6, 16, 12, 32, 10)", T2: "T1 + dT", C: "1000 * Q / dT" },
        where: dist(["C", "1000 * Q / T2", "1000 * Q / T1", "1000 * dT / Q", "Q * dT"]),
        answer: "C", distractors: ["1000 * Q / T2", "1000 * Q / T1", "1000 * dT / Q", "Q * dT"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.isiEgri({ x: 70, y: 40, w: 170, h: 120, xmax: v.Q * 1.25, ymin: 0, ymax: v.T2 * 1.25, xticks: [v.Q], yticks: [v.T1, v.T2], fx: f.n, fy: f.n,
            xLabel: "Q (kJ)", yLabel: "T (°C)", curves: [{ pts: [[0, v.T1], [v.Q, v.T2]] }] }),
            f.text(190, 14, FC(f, "granit numune", "granite sample", "Granitprobe"), { size: 12, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir granit numuneye verilen ısıya bağlı sıcaklık grafiği şekildeki gibidir. Isı kaybı olmadığına göre numunenin ısı sığası kaç J/°C'dir?",
          "The graph shows the temperature of a granite sample against the heat supplied to it. With no heat loss, what is the heat capacity of the sample, in J/°C?",
          "Das Diagramm zeigt die Temperatur einer Granitprobe in Abhängigkeit von der zugeführten Wärme. Wie groß ist die Wärmekapazität der Probe in J/°C, wenn keine Wärme verloren geht?")),
        steps: X((w) => [
          w("Grafikten: {Q} kJ = {=1000*Q} J ısı verilince sıcaklık {T1} °C'den {T2} °C'ye çıkıyor; ΔT = {dT} °C (son sıcaklık değil, sıcaklık farkı).", "From the graph: {Q} kJ = {=1000*Q} J raises the temperature from {T1} °C to {T2} °C; ΔT = {dT} °C (the change, not the final temperature).", "Aus dem Diagramm: {Q} kJ = {=1000*Q} J heben die Temperatur von {T1} °C auf {T2} °C; ΔT = {dT} °C (die Änderung, nicht die Endtemperatur)."),
          w("C = Q/ΔT = {=1000*Q} / {dT} = {C} J/°C.", "C = Q/ΔT = {=1000*Q} / {dT} = {C} J/°C.", "C = Q/ΔT = {=1000*Q} / {dT} = {C} J/°C.")]),
      },
      { // k5 bakır boru: ısı sığasından kütle (ters soru)
        unit: "kg", decimals: 1,
        vars: { C: { values: [780, 1170, 1560, 1950, 2340] }, m: "C / 390" },
        where: dist(["m", "390 / C", "C * 390", "1000 * C / 390", "C - 390"], 1),
        answer: "m", distractors: ["390 / C", "C * 390", "1000 * C / 390", "C - 390"],
        figure: (v, f) => {
          const s = f.svg(320, 140), L = 80 + 30 * v.m;
          s.add(f.rect(160 - L / 2, 62, L, 16, "obj", 8), f.line(160 - L / 2 + 8, 70, 160 + L / 2 - 8, 70, "thin"),
            lbl(f, 160, 40, FC(f, "bakır boru", "copper pipe", "Kupferrohr")),
            lbl(f, 160, 104, "C = " + f.$("C") + " J/°C"),
            f.text(160, 126, "c = 390 J/kg·°C", { size: 12, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir tesisatta kullanılacak bakır borunun ısı sığası {C} J/°C olarak ölçülüyor. Bakırın öz ısısı 390 J/kg·°C olduğuna göre borunun kütlesi kaç kg'dır?",
          "The heat capacity of a copper pipe for a plumbing system is measured as {C} J/°C. The specific heat of copper is 390 J/kg·°C. What is the mass of the pipe, in kg?",
          "Die Wärmekapazität eines Kupferrohrs für eine Installation wird zu {C} J/°C gemessen. Die spezifische Wärmekapazität von Kupfer beträgt 390 J/(kg·°C). Wie groß ist die Masse des Rohrs in kg?")),
        steps: X((w) => [
          w("C = m·c bağıntısından kütle m = C/c olur.", "From C = m·c, the mass is m = C/c.", "Aus C = m·c folgt für die Masse m = C/c."),
          w("m = {C} / 390 = {m} kg.", "m = {C} / 390 = {m} kg.", "m = {C} / 390 = {m} kg.")]),
      },
    ],
  });

  // ---------- 2) fiz9-isi-isitici-sure-kolay: ısıtıcının verdiği ısı = Q = m·c·ΔT ----------
  QB.add({
    id: "fiz9-isi-isitici-sure-kolay", subject: "fizik", topic: "isi", grade: 9, level: 1,
    aile: "isi-isitici-sure", outcome: "FİZ.9.4.2", beceri: ["FBAB10"],
    unit: "s", decimals: 0,
    scenarios: [
      { // k1 su ısıtıcısı (kettle): kaynama süresi
        vars: { P: { values: [1500, 2000, 2400] }, m: { values: [0.5, 1, 1.5] }, T1: { values: [20, 25] }, t: "m * 4200 * (100 - T1) / P" },
        where: [isInt("t"), ...dist(["t", "m * 4200 * 100 / P", "m * 4200 * T1 / P", "1000 * m * 4200 * (100 - T1) / P", "P * (100 - T1) / (m * 4200)"])],
        answer: "t", distractors: ["m * 4200 * 100 / P", "m * 4200 * T1 / P", "1000 * m * 4200 * (100 - T1) / P", "P * (100 - T1) / (m * 4200)"],
        figure: (v, f) => {
          const s = f.svg(320, 170), h = 50 + 20 * v.m;
          s.add(f.rect(100, 146 - h, 80, h, "obj", 10), f.rect(104, 146 - h * 0.7, 72, h * 0.7 - 4, "liq", 6), f.path(`M100,${150 - h} L78,${136 - h} L84,${132 - h} L102,${144 - h}`, "ln thick"),
            f.path(`M180,${150 - h + 6} q26,${h / 2 - 6} 0,${h - 20}`, "ln thick"), f.rect(92, 146, 96, 10, "obj", 3),
            lbl(f, 140, 126 - h * 0.3, f.$("m") + " kg " + FC(f, "su", "water", "Wasser")), lbl(f, 140, 22, FC(f, "su ısıtıcısı, P = ", "kettle, P = ", "Wasserkocher, P = ") + f.$("P") + " W"),
            lbl(f, 250, 90, f.$("T1") + " °C → 100 °C"));
          return s;
        },
        text: X((w) => w("Gücü {P} W olan bir su ısıtıcısında {T1} °C sıcaklıkta {m} kg su vardır. Isıtıcının verdiği ısının tamamı suya geçtiğine göre su kaç saniyede 100 °C'ye ulaşır? (c<sub>su</sub> = 4200 J/kg·°C)",
          "A {P} W kettle contains {m} kg of water at {T1} °C. If all the heat from the kettle goes into the water, in how many seconds does the water reach 100 °C? (c<sub>water</sub> = 4200 J/kg·°C)",
          "Ein Wasserkocher mit {P} W enthält {m} kg Wasser von {T1} °C. Wenn die gesamte Wärme ins Wasser geht: Nach wie vielen Sekunden erreicht das Wasser 100 °C? (c<sub>Wasser</sub> = 4200 J/(kg·°C))")),
        steps: X((w) => [
          w("Suyun alması gereken ısı: Q = m·c·ΔT = {m}·4200·(100 − {T1}) = {=m*4200*(100-T1)} J.", "Heat the water must receive: Q = m·c·ΔT = {m}·4200·(100 − {T1}) = {=m*4200*(100-T1)} J.", "Benötigte Wärme: Q = m·c·ΔT = {m}·4200·(100 − {T1}) = {=m*4200*(100-T1)} J."),
          w("Isıtıcı her saniye {P} J verir: t = Q/P = {=m*4200*(100-T1)} / {P} = {t} s.", "The kettle supplies {P} J every second: t = Q/P = {=m*4200*(100-T1)} / {P} = {t} s.", "Der Kocher liefert {P} J pro Sekunde: t = Q/P = {=m*4200*(100-T1)} / {P} = {t} s.")]),
      },
      { // k2 ispirto ocağı + beher: belli süre sonra son sıcaklık
        unit: "°C",
        vars: { q: { values: [1000, 1500, 2000, 3000] }, t: { values: [2, 3, 4, 5, 6] }, m: { values: [200, 250, 300, 400, 500] }, T1: { values: [15, 20, 25] }, dT: "q * t / m", T2: "T1 + dT" },
        where: [isInt("dT"), "dT >= 10", "T2 <= 90", ...dist(["T2", "dT", "T1 + q / m", "T1 + dT / 2"])],
        answer: "T2", distractors: ["dT", "T1 + q / m", "T1 + dT / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 190), h = 30 + v.m / 10;
          s.add(f.isiKap(90, 106 - h, 80, h, "beher", { sivi: 0.8, termo: true }), f.isitici(80, 126, 100, "ocak"),
            lbl(f, 112, 100 - h * 0.3, f.$("m") + " g"), lbl(f, 230, 128, f.$("q") + " cal/" + FC(f, "dk", "min", "min"), "start"),
            lbl(f, 230, 60, "T_1 = " + f.$("T1") + " °C", "start"), lbl(f, 230, 84, "t = " + f.$("t") + " " + FC(f, "dk", "min", "min"), "start"));
          return s;
        },
        text: X((w) => w("Dakikada {q} cal ısı veren bir ispirto ocağı, beherdeki {T1} °C sıcaklıktaki {m} g suyu ısıtıyor. Ocağın verdiği ısının tamamı suya geçtiğine göre {t} dakika sonra suyun sıcaklığı kaç °C olur? (c<sub>su</sub> = 1 cal/g·°C)",
          "A spirit burner giving {q} cal of heat per minute heats {m} g of water at {T1} °C in a beaker. If all the heat goes into the water, what is the water's temperature after {t} minutes, in °C? (c<sub>water</sub> = 1 cal/g·°C)",
          "Ein Spiritusbrenner, der pro Minute {q} cal Wärme abgibt, erwärmt {m} g Wasser von {T1} °C in einem Becherglas. Wenn die gesamte Wärme ins Wasser geht: Welche Temperatur hat das Wasser nach {t} Minuten, in °C? (c<sub>Wasser</sub> = 1 cal/(g·°C))")),
        steps: X((w) => [
          w("{t} dakikada verilen ısı: Q = {q}·{t} = {=q*t} cal. Sıcaklık artışı ΔT = Q/(m·c) = {=q*t} / ({m}·1) = {dT} °C.", "Heat given in {t} minutes: Q = {q}·{t} = {=q*t} cal. Temperature rise ΔT = Q/(m·c) = {=q*t} / ({m}·1) = {dT} °C.", "In {t} Minuten zugeführte Wärme: Q = {q}·{t} = {=q*t} cal. Temperaturanstieg ΔT = Q/(m·c) = {=q*t} / ({m}·1) = {dT} °C."),
          w("Son sıcaklık ilk sıcaklığa artış eklenerek bulunur: T<sub>son</sub> = {T1} + {dT} = {T2} °C.", "The final temperature is the initial one plus the rise: T<sub>final</sub> = {T1} + {dT} = {T2} °C.", "Endtemperatur = Anfangstemperatur + Anstieg: T<sub>end</sub> = {T1} + {dT} = {T2} °C.")]),
      },
      { // k3 akvaryum ısıtıcısı: güç (ters soru)
        unit: "W",
        vars: { m: { values: [30, 40, 50, 60, 80] }, dT: { values: [1, 2, 3] }, t: { values: [20, 30, 35, 40, 60] }, P: "m * 4200 * dT / (60 * t)" },
        where: [isInt("P"), "P >= 100", "P <= 400", ...dist(["P", "m * 4200 * dT / t", "m * 4200 / (60 * t)", "m * 4200 * dT / (3600 * t)", "4200 * dT / (60 * t)"])],
        answer: "P", distractors: ["m * 4200 * dT / t", "m * 4200 / (60 * t)", "m * 4200 * dT / (3600 * t)", "4200 * dT / (60 * t)"],
        figure: (v, f) => {
          const s = f.svg(320, 170), w = 120 + 1.2 * v.m;
          s.add(f.rect(160 - w / 2, 70, w, 76, "liq", 2), f.polyline([[160 - w / 2, 56], [160 - w / 2, 146], [160 + w / 2, 146], [160 + w / 2, 56]], "ln thick"),
            f.isitici(160 + w / 2 - 50, 72, 30, "daldirma"), f.line(160 - w / 2 - 10, 146, 160 + w / 2 + 10, 146, "ln"),
            lbl(f, 160 - w / 4, 104, f.$("m") + " kg " + FC(f, "su", "water", "Wasser")),
            lbl(f, 160, 22, FC(f, "akvaryum: ", "aquarium: ", "Aquarium: ") + "ΔT = " + f.$("dT") + " °C, t = " + f.$("t") + " " + FC(f, "dk", "min", "min")),
            f.text(160 + w / 2 - 35, 42, FC(f, "ısıtıcı", "heater", "Heizstab"), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir akvaryumda {m} kg su vardır. Suya daldırılan bir akvaryum ısıtıcısı suyun sıcaklığını {t} dakikada {dT} °C artırıyor. Isıtıcının verdiği ısının tamamı suya geçtiğine göre ısıtıcının gücü kaç W'tır? (c<sub>su</sub> = 4200 J/kg·°C)",
          "An aquarium holds {m} kg of water. An immersion aquarium heater raises the water temperature by {dT} °C in {t} minutes. If all its heat goes into the water, what is the heater's power, in W? (c<sub>water</sub> = 4200 J/kg·°C)",
          "Ein Aquarium enthält {m} kg Wasser. Ein eingetauchter Aquarienheizer erhöht die Wassertemperatur in {t} Minuten um {dT} °C. Wenn die gesamte Wärme ins Wasser geht: Welche Leistung hat der Heizer in W? (c<sub>Wasser</sub> = 4200 J/(kg·°C))")),
        steps: X((w) => [
          w("Suyun aldığı ısı: Q = m·c·ΔT = {m}·4200·{dT} = {=m*4200*dT} J. Süre t = {t} dk = {=60*t} s.", "Heat taken by the water: Q = m·c·ΔT = {m}·4200·{dT} = {=m*4200*dT} J. Time t = {t} min = {=60*t} s.", "Vom Wasser aufgenommene Wärme: Q = m·c·ΔT = {m}·4200·{dT} = {=m*4200*dT} J. Zeit t = {t} min = {=60*t} s."),
          w("Güç, saniyede verilen ısıdır: P = Q/t = {=m*4200*dT} / {=60*t} = {P} W.", "Power is the heat given per second: P = Q/t = {=m*4200*dT} / {=60*t} = {P} W.", "Leistung ist die pro Sekunde abgegebene Wärme: P = Q/t = {=m*4200*dT} / {=60*t} = {P} W.")]),
      },
      { // k4 mikrodalga fırında süt: ısıtılan kütle (g)
        unit: "g",
        vars: { P: { values: [600, 800, 1000] }, t: { values: [30, 45, 60, 90] }, T1: { values: [4, 5, 6] }, dT: { values: [30, 40, 50] }, T2: "T1 + dT", m: "P * t / (4 * dT)" },
        where: [isInt("m"), "m >= 100", "m <= 500", ...dist(["m", "P * t / (4 * T2)", "P * t / (4.2 * dT)", "P * t / dT", "60 * P * t / (4 * dT)"])],
        answer: "m", distractors: ["P * t / (4 * T2)", "P * t / (4.2 * dT)", "P * t / dT", "60 * P * t / (4 * dT)"],
        figure: (v, f) => {
          const s = f.svg(320, 170), h = 20 + v.m / 20;
          s.add(f.rect(60, 50, 200, 112, "obj", 8), f.rect(72, 62, 140, 88, "thin", 4), f.line(226, 66, 226, 146, "ln thick"),
            f.isiKap(118, 144 - h, 46, h, "fincan", { sivi: 0.7 }), f.line(80, 144, 204, 144, "thin"),
            lbl(f, 160, 14, FC(f, "süt: ", "milk: ", "Milch: ") + f.$("T1") + " °C → " + f.$("T2") + " °C"),
            lbl(f, 160, 34, "P = " + f.$("P") + " W, t = " + f.$("t") + " s"));
          return s;
        },
        text: X((w) => w("Gücü {P} W olan bir mikrodalga fırında, buzdolabından alınan {T1} °C sıcaklıktaki süt bir kupada {t} s ısıtılıyor ve sıcaklığı {T2} °C oluyor. Fırının verdiği enerjinin tamamı süte geçtiğine göre kupadaki süt kaç gramdır? (c<sub>süt</sub> = 4000 J/kg·°C)",
          "In a {P} W microwave oven, milk taken from the fridge at {T1} °C is heated in a mug for {t} s and reaches {T2} °C. If all the oven's energy goes into the milk, how many grams of milk are in the mug? (c<sub>milk</sub> = 4000 J/kg·°C)",
          "In einer Mikrowelle mit {P} W wird Milch aus dem Kühlschrank ({T1} °C) in einem Becher {t} s lang erwärmt und erreicht {T2} °C. Wenn die gesamte Energie in die Milch geht: Wie viel Gramm Milch sind im Becher? (c<sub>Milch</sub> = 4000 J/(kg·°C))")),
        steps: X((w) => [
          w("Fırının verdiği enerji: Q = P·t = {P}·{t} = {=P*t} J. Sütün sıcaklık artışı ΔT = {T2} − {T1} = {dT} °C.", "Energy from the oven: Q = P·t = {P}·{t} = {=P*t} J. Temperature rise of the milk ΔT = {T2} − {T1} = {dT} °C.", "Abgegebene Energie: Q = P·t = {P}·{t} = {=P*t} J. Temperaturanstieg der Milch ΔT = {T2} − {T1} = {dT} °C."),
          w("m = Q/(c·ΔT) = {=P*t} / (4000·{dT}) = {=m/1000:3} kg = {m} g.", "m = Q/(c·ΔT) = {=P*t} / (4000·{dT}) = {=m/1000:3} kg = {m} g.", "m = Q/(c·ΔT) = {=P*t} / (4000·{dT}) = {=m/1000:3} kg = {m} g.")]),
      },
      { // k5 plaka + tencerede sıvı, sıcaklık–zaman grafiği: öz ısı
        unit: "J/kg·°C",
        vars: { s: S, P: "pick(s, 500, 1000, 800, 600, 1200)", m: "pick(s, 0.5, 2, 1, 0.5, 1.5)", t: "pick(s, 2, 5, 2, 1, 2.5)", c: "pick(s, 2000, 2500, 2400, 1800, 2000)", dT: "60 * P * t / (m * c)", T1: "pick(s, 20, 15, 20, 25, 15)", T2: "T1 + dT" },
        where: dist(["c", "P * t / (m * dT)", "60 * P * t / (m * T2)", "60 * P * t / dT", "3600 * P * t / (m * dT)"]),
        answer: "60 * P * t / (m * dT)", distractors: ["P * t / (m * dT)", "60 * P * t / (m * T2)", "60 * P * t / dT", "3600 * P * t / (m * dT)"],
        figure: (v, f) => {
          const s = f.svg(380, 220);
          s.add(f.isiKap(30, 100, 90, 56, "tencere", { sivi: 0.6, etiket: f.$("m") + " kg" }), f.isitici(24, 160, 102, "plaka", "P = " + f.$("P") + " W"),
            f.isiEgri({ x: 200, y: 44, w: 110, h: 130, xmax: v.t * 1.25, ymin: 0, ymax: v.T2 * 1.2, xticks: [v.t], yticks: [v.T1, v.T2], fx: f.n, fy: f.n,
              xLabel: "t (" + FC(f, "dk", "min", "min") + ")", yLabel: "T (°C)", curves: [{ pts: [[0, v.T1], [v.t, v.T2]] }] }));
          return s;
        },
        text: X((w) => w("Gücü {P} W olan elektrikli bir plaka, tencerede bulunan {m} kg kütleli bir sıvıyı ısıtıyor. Sıvının sıcaklık–zaman grafiği şekildeki gibidir. Plakanın verdiği ısının tamamı sıvıya geçtiğine göre sıvının öz ısısı kaç J/kg·°C'dir?",
          "An electric hot plate of power {P} W heats {m} kg of a liquid in a pot. The temperature–time graph of the liquid is shown. If all the heat goes into the liquid, what is its specific heat, in J/kg·°C?",
          "Eine elektrische Heizplatte mit {P} W erwärmt {m} kg einer Flüssigkeit in einem Topf. Das Temperatur-Zeit-Diagramm der Flüssigkeit ist abgebildet. Wenn die gesamte Wärme in die Flüssigkeit geht: Wie groß ist ihre spezifische Wärmekapazität in J/(kg·°C)?")),
        steps: X((w) => [
          w("Grafikten: {t} dk = {=60*t} s'de sıcaklık {T1} °C'den {T2} °C'ye çıkıyor, ΔT = {dT} °C. Verilen ısı Q = P·t = {P}·{=60*t} = {=60*P*t} J.", "From the graph: in {t} min = {=60*t} s the temperature rises from {T1} °C to {T2} °C, ΔT = {dT} °C. Heat supplied Q = P·t = {P}·{=60*t} = {=60*P*t} J.", "Aus dem Diagramm: In {t} min = {=60*t} s steigt die Temperatur von {T1} °C auf {T2} °C, ΔT = {dT} °C. Zugeführte Wärme Q = P·t = {P}·{=60*t} = {=60*P*t} J."),
          w("c = Q/(m·ΔT) = {=60*P*t} / ({m}·{dT}) = {=60*P*t/(m*dT)} J/kg·°C.", "c = Q/(m·ΔT) = {=60*P*t} / ({m}·{dT}) = {=60*P*t/(m*dT)} J/kg·°C.", "c = Q/(m·ΔT) = {=60*P*t} / ({m}·{dT}) = {=60*P*t/(m*dT)} J/(kg·°C).")]),
      },
    ],
  });

  // ---------- 3) fiz9-isi-isil-denge-kolay: ısıl dengede verilen ısı = alınan ısı ----------
  QB.add({
    id: "fiz9-isi-isil-denge-kolay", subject: "fizik", topic: "isi", grade: 9, level: 1,
    aile: "isi-isil-denge", outcome: "FİZ.9.4.4", beceri: ["FBAB1"],
    unit: "cal", decimals: 0,
    scenarios: [
      { // k1 sıcak demir parça suya: verilen ısı (suyun verisinden)
        vars: { s: S, ms: "pick(s, 200, 300, 400, 250, 500)", Ts: "pick(s, 20, 15, 20, 18, 20)", Td: "pick(s, 25, 20, 24, 24, 23)", mm: "pick(s, 100, 150, 200, 150, 125)", Tm: "pick(s, 125, 120, 104, 124, 143)", Q: "ms * (Td - Ts)" },
        where: dist(["Q", "ms * Td", "mm * (Tm - Td)", "ms * (Tm - Td)", "(ms + mm) * (Td - Ts)"]),
        answer: "Q", distractors: ["ms * Td", "mm * (Tm - Td)", "ms * (Tm - Td)", "(ms + mm) * (Td - Ts)"],
        figure: (v, f) => {
          const s = f.svg(320, 180), h = 40 + v.ms / 20;
          s.add(f.isiKap(110, 150 - h, 100, h, "kalorimetre", { sivi: 0.75 }), f.circle(160, 150 - h * 0.3, 6 + v.mm / 40, "obj"), f.line(90, 150, 230, 150, "ln"),
            lbl(f, 60, 40, FC(f, "su: ", "water: ", "Wasser: ") + f.$("ms") + " g, " + f.$("Ts") + " °C", "start"),
            lbl(f, 60, 64, FC(f, "demir: ", "iron: ", "Eisen: ") + f.$("mm") + " g, " + f.$("Tm") + " °C", "start"),
            f.text(160, 168, "T_{" + FC(f, "denge", "eq", "GG") + "} = " + f.$("Td") + " °C", { size: 12, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Isıca yalıtılmış bir kapta {Ts} °C sıcaklıkta {ms} g su vardır. Sıcaklığı {Tm} °C olan {mm} g'lık demir bir parça suya bırakılıyor ve ısıl denge {Td} °C'de kuruluyor. Isı yalnız demir ile su arasında aktarıldığına göre demir parça kaç cal ısı vermiştir? (c<sub>su</sub> = 1 cal/g·°C)",
          "An insulated container holds {ms} g of water at {Ts} °C. A {mm} g piece of iron at {Tm} °C is dropped into the water, and thermal equilibrium is reached at {Td} °C. If heat is exchanged only between the iron and the water, how many calories did the iron give off? (c<sub>water</sub> = 1 cal/g·°C)",
          "Ein wärmeisoliertes Gefäß enthält {ms} g Wasser von {Ts} °C. Ein {mm} g schweres Eisenstück von {Tm} °C wird ins Wasser gelegt; das thermische Gleichgewicht stellt sich bei {Td} °C ein. Wenn Wärme nur zwischen Eisen und Wasser ausgetauscht wird: Wie viele Kalorien hat das Eisen abgegeben? (c<sub>Wasser</sub> = 1 cal/(g·°C))")),
        steps: X((w) => [
          w("Isıl dengede sıcak cismin verdiği ısı, soğuk cismin aldığı ısıya eşittir. Demirin öz ısısı verilmediğinden suyun aldığı ısı hesaplanır.", "At thermal equilibrium the heat given off by the hot body equals the heat taken by the cold body. The iron's specific heat is not given, so we calculate the heat taken by the water.", "Im thermischen Gleichgewicht ist die vom warmen Körper abgegebene Wärme gleich der vom kalten aufgenommenen. Die spezifische Wärmekapazität von Eisen ist nicht gegeben, also berechnet man die Wärme, die das Wasser aufnimmt."),
          w("Q = m<sub>su</sub>·c<sub>su</sub>·ΔT = {ms}·1·({Td} − {Ts}) = {Q} cal; demir de {Q} cal vermiştir.", "Q = m<sub>water</sub>·c<sub>water</sub>·ΔT = {ms}·1·({Td} − {Ts}) = {Q} cal; so the iron gave off {Q} cal.", "Q = m<sub>Wasser</sub>·c<sub>Wasser</sub>·ΔT = {ms}·1·({Td} − {Ts}) = {Q} cal; das Eisen hat also {Q} cal abgegeben.")]),
      },
      { // k2 ısı sığaları eşit iki blok temasta: denge sıcaklığı
        unit: "°C",
        vars: { TK: { values: [60, 70, 80, 90] }, TL: { values: [10, 20, 30] }, Td: "(TK + TL) / 2" },
        where: [isInt("Td"), ...dist(["Td", "TK - TL", "(TK - TL) / 2", "TK + TL", "TK"])],
        answer: "Td", distractors: ["TK - TL", "(TK - TL) / 2", "TK + TL", "TK"],
        figure: (v, f) => {
          const s = f.svg(320, 160);
          s.add(f.rect(60, 50, 200, 90, "ln thick", 4), f.rect(66, 56, 188, 78, "thin"),
            f.rect(100, 82, 60, 46, "obj", 2), f.rect(160, 92, 70, 36, "liq2", 2),
            lbl(f, 130, 105, "K"), lbl(f, 195, 110, "L"),
            lbl(f, 120, 32, "K: " + f.$("TK") + " °C"), lbl(f, 210, 32, "L: " + f.$("TL") + " °C"),
            f.text(160, 152, "C_K = C_L", { size: 12, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Isıca yalıtılmış bir kutuda, ısı sığaları eşit olan bakır K bloğu ile alüminyum L bloğu birbirine değecek biçimde konuyor. K'nin ilk sıcaklığı {TK} °C, L'ninki {TL} °C'dir. Isı yalnız bloklar arasında aktarıldığına göre ısıl denge sıcaklığı kaç °C'dir?",
          "In an insulated box, a copper block K and an aluminium block L with equal heat capacities are placed in contact. K starts at {TK} °C and L at {TL} °C. If heat is exchanged only between the blocks, what is the equilibrium temperature, in °C?",
          "In einer wärmeisolierten Kiste werden ein Kupferblock K und ein Aluminiumblock L mit gleicher Wärmekapazität in Kontakt gebracht. K hat anfangs {TK} °C, L {TL} °C. Wenn Wärme nur zwischen den Blöcken ausgetauscht wird: Wie groß ist die Gleichgewichtstemperatur in °C?")),
        steps: X((w) => [
          w("K'nin verdiği ısı L'nin aldığına eşit: C·({TK} − T) = C·(T − {TL}). Isı sığaları eşit olduğundan sıcaklık değişimleri de eşittir.", "The heat K gives off equals the heat L takes: C·({TK} − T) = C·(T − {TL}). With equal heat capacities, the temperature changes are equal.", "Die von K abgegebene Wärme gleicht der von L aufgenommenen: C·({TK} − T) = C·(T − {TL}). Bei gleicher Wärmekapazität sind die Temperaturänderungen gleich."),
          w("T = ({TK} + {TL}) / 2 = {Td} °C (K {=TK-Td} °C soğur, L {=Td-TL} °C ısınır).", "T = ({TK} + {TL}) / 2 = {Td} °C (K cools by {=TK-Td} °C, L warms by {=Td-TL} °C).", "T = ({TK} + {TL}) / 2 = {Td} °C (K kühlt um {=TK-Td} °C ab, L erwärmt sich um {=Td-TL} °C).")]),
      },
      { // k3 termosta sıcak su + soğuk su: soğuk suyun aldığı ısıdan denge sıcaklığı
        unit: "°C",
        vars: { mh: { values: [200, 300, 400, 500] }, Th: { values: [70, 80, 90] }, dTh: { values: [10, 20, 30, 40] }, Q: "mh * dTh", Td: "Th - dTh" },
        where: ["Td >= 35", ...dist(["Td", "Q / mh", "Th + Q / mh", "Th / 2", "Th - Q / mh / 2"])],
        answer: "Td", distractors: ["Q / mh", "Th + Q / mh", "Th / 2", "Th - Q / mh / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 180), h = 60 + v.mh / 20;
          s.add(f.rect(50, 168 - h, 70, h, "obj", 10), f.rect(56, 174 - h * 0.85, 58, h * 0.85 - 12, "liq", 6), f.rect(62, 158 - h, 46, 12, "obj", 3),
            lbl(f, 85, 160 - h * 0.4, f.$("mh") + " g"),
            lbl(f, 140, 60, FC(f, "termos: ", "flask: ", "Thermoskanne: ") + f.$("Th") + " °C", "start"),
            lbl(f, 140, 92, FC(f, "soğuk suyun aldığı ısı", "heat taken by cold water", "vom kalten Wasser aufgenommen"), "start"),
            lbl(f, 140, 114, "Q = " + f.$("Q") + " cal", "start"));
          return s;
        },
        text: X((w) => w("Bir termosta {Th} °C sıcaklıkta {mh} g sıcak su vardır. Termosa bir miktar soğuk su ekleniyor; ısıl denge kurulana kadar soğuk su {Q} cal ısı alıyor. Isı yalnız sıcak su ile soğuk su arasında aktarıldığına göre denge sıcaklığı kaç °C'dir? (c<sub>su</sub> = 1 cal/g·°C)",
          "A vacuum flask holds {mh} g of hot water at {Th} °C. Some cold water is added; until thermal equilibrium, the cold water takes {Q} cal of heat. If heat is exchanged only between the hot and the cold water, what is the equilibrium temperature, in °C? (c<sub>water</sub> = 1 cal/g·°C)",
          "Eine Thermoskanne enthält {mh} g heißes Wasser von {Th} °C. Es wird etwas kaltes Wasser zugegeben; bis zum thermischen Gleichgewicht nimmt das kalte Wasser {Q} cal Wärme auf. Wenn Wärme nur zwischen heißem und kaltem Wasser ausgetauscht wird: Wie groß ist die Gleichgewichtstemperatur in °C? (c<sub>Wasser</sub> = 1 cal/(g·°C))")),
        steps: X((w) => [
          w("Soğuk suyun aldığı {Q} cal'yi sıcak su vermiştir: {Q} = {mh}·1·ΔT → sıcak suyun sıcaklık düşüşü ΔT = {dTh} °C.", "The {Q} cal taken by the cold water was given off by the hot water: {Q} = {mh}·1·ΔT → the hot water cools by ΔT = {dTh} °C.", "Die {Q} cal, die das kalte Wasser aufnimmt, gibt das heiße Wasser ab: {Q} = {mh}·1·ΔT → das heiße Wasser kühlt um ΔT = {dTh} °C ab."),
          w("Denge sıcaklığı = {Th} − {dTh} = {Td} °C.", "Equilibrium temperature = {Th} − {dTh} = {Td} °C.", "Gleichgewichtstemperatur = {Th} − {dTh} = {Td} °C.")]),
      },
      { // k4 sıcak alüminyum parça + su: suyun sıcaklık artışı (öz ısı ve kütle oranı)
        unit: "°C",
        vars: { mA: { values: [100, 200, 250, 300, 500] }, ms: { values: [100, 200, 250, 400, 500] }, dTA: { values: [40, 50, 60, 70, 80] }, dTs: "0.2 * mA * dTA / ms" },
        where: [isInt("dTs"), "dTs >= 4", "dTs <= 40", ...dist(["dTs", "dTA", "mA * dTA / ms", "0.2 * dTA", "0.2 * ms * dTA / mA"])],
        answer: "dTs", distractors: ["dTA", "mA * dTA / ms", "0.2 * dTA", "0.2 * ms * dTA / mA"],
        figure: (v, f) => {
          const s = f.svg(320, 180), h = 40 + v.ms / 12;
          s.add(f.isiKap(110, 160 - h, 100, h, "kalorimetre", { sivi: 0.75, kapak: true }), f.rect(140, 150 - 8 - v.mA / 40, 18 + v.mA / 25, 8 + v.mA / 40, "obj", 2), f.line(90, 160, 230, 160, "ln"),
            lbl(f, 60, 30, FC(f, "alüminyum: ", "aluminium: ", "Aluminium: ") + f.$("mA") + " g, ΔT = " + f.$("dTA") + " °C", "start"),
            lbl(f, 60, 54, FC(f, "su: ", "water: ", "Wasser: ") + f.$("ms") + " g", "start"));
          return s;
        },
        text: X((w) => w("Isıca yalıtılmış bir kapta bulunan {ms} g suya, sıcak bir {mA} g'lık alüminyum parça bırakılıyor. Isıl denge kurulana kadar alüminyumun sıcaklığı {dTA} °C azalıyor. Isı yalnız alüminyum ile su arasında aktarıldığına göre suyun sıcaklığı kaç °C artmıştır? (c<sub>Al</sub> = 0,2 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C)",
          "A hot {mA} g piece of aluminium is dropped into {ms} g of water in an insulated container. Until thermal equilibrium, the aluminium's temperature falls by {dTA} °C. If heat is exchanged only between the aluminium and the water, by how many °C does the water's temperature rise? (c<sub>Al</sub> = 0.2 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C)",
          "Ein heißes {mA} g schweres Aluminiumstück wird in {ms} g Wasser in einem wärmeisolierten Gefäß gelegt. Bis zum thermischen Gleichgewicht sinkt die Temperatur des Aluminiums um {dTA} °C. Wenn Wärme nur zwischen Aluminium und Wasser ausgetauscht wird: Um wie viel °C steigt die Wassertemperatur? (c<sub>Al</sub> = 0,2 cal/(g·°C), c<sub>Wasser</sub> = 1 cal/(g·°C))")),
        steps: X((w) => [
          w("Alüminyumun verdiği ısı: Q = m·c·ΔT = {mA}·0,2·{dTA} = {=0.2*mA*dTA} cal.", "Heat given off by the aluminium: Q = m·c·ΔT = {mA}·0.2·{dTA} = {=0.2*mA*dTA} cal.", "Vom Aluminium abgegebene Wärme: Q = m·c·ΔT = {mA}·0,2·{dTA} = {=0.2*mA*dTA} cal."),
          w("Bu ısıyı su alır: ΔT<sub>su</sub> = Q/(m<sub>su</sub>·c<sub>su</sub>) = {=0.2*mA*dTA} / ({ms}·1) = {dTs} °C. (Sıcaklık değişimleri eşit değildir.)", "The water takes this heat: ΔT<sub>water</sub> = Q/(m<sub>water</sub>·c<sub>water</sub>) = {=0.2*mA*dTA} / ({ms}·1) = {dTs} °C. (The temperature changes are not equal.)", "Das Wasser nimmt diese Wärme auf: ΔT<sub>Wasser</sub> = Q/(m<sub>Wasser</sub>·c<sub>Wasser</sub>) = {=0.2*mA*dTA} / ({ms}·1) = {dTs} °C. (Die Temperaturänderungen sind nicht gleich.)")]),
      },
      { // k5 kamp ateşinde ısıtılmış taş kovaya: taşın ilk sıcaklığı (ters soru)
        unit: "°C",
        vars: { mt: { values: [500, 800, 1000] }, ms: { values: [2000, 3000, 4000, 5000] }, Ts: { values: [12, 15, 18] }, dTs: { values: [2, 3, 4, 5] }, Td: "Ts + dTs", Q: "ms * dTs", Tt: "Td + Q / (0.2 * mt)" },
        where: [isInt("Tt"), "Tt >= 80", "Tt <= 300", ...dist(["Tt", "Q / (0.2 * mt)", "Td + Q / mt", "Td + dTs", "Ts + Q / (0.2 * mt)"])],
        answer: "Tt", distractors: ["Q / (0.2 * mt)", "Td + Q / mt", "Td + dTs", "Ts + Q / (0.2 * mt)"],
        figure: (v, f) => {
          const s = f.svg(320, 180), h = 50 + v.ms / 200;
          s.add(f.nesne("bucket", 110, 164 - h, 100, h), f.rect(116, 176 - h * 0.7, 88, h * 0.7 - 14, "liq", 4), f.nesne("rock", 145, 150 - 10 - v.mt / 100, 24 + v.mt / 50, 10 + v.mt / 100),
            f.line(90, 164, 230, 164, "ln"),
            lbl(f, 40, 30, FC(f, "su: ", "water: ", "Wasser: ") + f.$("ms") + " g, " + f.$("Ts") + " °C → " + f.$("Td") + " °C", "start"),
            lbl(f, 40, 54, FC(f, "taş: ", "stone: ", "Stein: ") + f.$("mt") + " g, c = " + f.n(0.2) + " cal/g·°C", "start"));
          return s;
        },
        text: X((w) => w("Kamp ateşinde ısıtılan {mt} g kütleli bir taş, içinde {ms} g su bulunan bir kovaya bırakılıyor. Suyun sıcaklığı {Ts} °C'den {Td} °C'ye çıkıp ısıl denge kuruluyor. Isı yalnız taş ile su arasında aktarıldığına göre taşın kovaya bırakılmadan önceki sıcaklığı kaç °C'dir? (c<sub>taş</sub> = 0,2 cal/g·°C, c<sub>su</sub> = 1 cal/g·°C)",
          "A {mt} g stone heated in a campfire is dropped into a bucket holding {ms} g of water. The water warms from {Ts} °C to {Td} °C and thermal equilibrium is reached. If heat is exchanged only between the stone and the water, what was the stone's temperature before it was dropped in, in °C? (c<sub>stone</sub> = 0.2 cal/g·°C, c<sub>water</sub> = 1 cal/g·°C)",
          "Ein im Lagerfeuer erhitzter Stein der Masse {mt} g wird in einen Eimer mit {ms} g Wasser gelegt. Das Wasser erwärmt sich von {Ts} °C auf {Td} °C, dann herrscht thermisches Gleichgewicht. Wenn Wärme nur zwischen Stein und Wasser ausgetauscht wird: Welche Temperatur hatte der Stein vorher, in °C? (c<sub>Stein</sub> = 0,2 cal/(g·°C), c<sub>Wasser</sub> = 1 cal/(g·°C))")),
        steps: X((w) => [
          w("Suyun aldığı ısı: Q = {ms}·1·({Td} − {Ts}) = {Q} cal; taş da bu kadar ısı vermiştir.", "Heat taken by the water: Q = {ms}·1·({Td} − {Ts}) = {Q} cal; the stone gave off the same amount.", "Vom Wasser aufgenommene Wärme: Q = {ms}·1·({Td} − {Ts}) = {Q} cal; der Stein hat ebenso viel abgegeben."),
          w("Taşın sıcaklık düşüşü ΔT = Q/(m·c) = {Q} / ({mt}·0,2) = {=Q/(0.2*mt)} °C; ilk sıcaklığı = {Td} + {=Q/(0.2*mt)} = {Tt} °C.", "The stone cools by ΔT = Q/(m·c) = {Q} / ({mt}·0.2) = {=Q/(0.2*mt)} °C; its initial temperature = {Td} + {=Q/(0.2*mt)} = {Tt} °C.", "Der Stein kühlt um ΔT = Q/(m·c) = {Q} / ({mt}·0,2) = {=Q/(0.2*mt)} °C ab; Anfangstemperatur = {Td} + {=Q/(0.2*mt)} = {Tt} °C.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
