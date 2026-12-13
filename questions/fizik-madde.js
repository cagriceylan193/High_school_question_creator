// FİZİK · Madde, basınç, kaldırma kuvveti, ısı
// Tüm sorular ve şekiller bu proje için özgün olarak yazılmıştır.
// level: 1 = kolay, 2 = orta, 3 = zor.  g = 10 m/s².
(function () {
  "use strict";

  const T = (tr, en, de) => ({ tr, en, de });
  // Kapta sıvı + kap etiketleri
  const L = (f, x, y, s, o) => f.text(x, y, s, o);
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const distinct = (exprs, k) => {
    const q = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${q} * (${exprs[i]})) != round(${q} * (${exprs[j]}))`);
    return out;
  };

  // --- Madde ve özellikleri ----------------------------------------------------

  QB.add({
    id: "fiz-madde-karisim-hacim",
    subject: "fizik",
    topic: "madde",
    grade: 9,
    level: 2,
    vars: {
      d1: { values: [0.8, 1, 1.2, 1.5, 2] },
      d2: { values: [0.8, 1, 1.2, 1.5, 2, 2.5] },
      V1: { min: 100, max: 400, step: 100 },
      V2: { min: 100, max: 400, step: 100 },
      dk: "(d1 * V1 + d2 * V2) / (V1 + V2)",
    },
    where: ["d1 != d2", "abs(dk * 100 - round(dk * 100)) < 0.000001"],
    answer: "dk",
    decimals: 2,
    unit: "g/cm³",
    distractors: ["(d1 + d2) / 2", "(d1 * V2 + d2 * V1) / (V1 + V2)", "d1 * d2 / (d1 + d2)", "dk + 0.2"],
    text: {
      tr: "Özkütlesi {d1} g/cm³ olan X sıvısından {V1} cm³ ve özkütlesi {d2} g/cm³ olan Y sıvısından {V2} cm³ alınarak şekildeki gibi türdeş bir karışım hazırlanıyor. Karışımın özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmiyor.)",
      en: "{V1} cm³ of liquid X (density {d1} g/cm³) and {V2} cm³ of liquid Y (density {d2} g/cm³) are mixed into a uniform mixture as shown. What is the density of the mixture in g/cm³? (The total volume does not change on mixing.)",
      de: "{V1} cm³ der Flüssigkeit X (Dichte {d1} g/cm³) und {V2} cm³ der Flüssigkeit Y (Dichte {d2} g/cm³) werden wie abgebildet zu einer homogenen Mischung vermischt. Wie groß ist die Dichte der Mischung in g/cm³? (Das Gesamtvolumen ändert sich beim Mischen nicht.)",
    },
    figure: (v, f) => {
      const s = f.svg(340, 150);
      const k = 0.1, H = 90, y = 20;
      s.add(
        f.vessel(20, y, 70, H, v.V1 * k, "liq"), L(f, 55, 128, "X"), L(f, 55, 144, f.$("V1") + " cm³", { cls: "mut" }),
        L(f, 112, y + H / 2, "+", { size: 20 }),
        f.vessel(135, y, 70, H, v.V2 * k, "liq2"), L(f, 170, 128, "Y"), L(f, 170, 144, f.$("V2") + " cm³", { cls: "mut" }),
        f.arrow(215, y + H / 2, 245, y + H / 2),
        f.vessel(255, y, 70, H, (v.V1 + v.V2) * k, "liq3"), L(f, 290, 128, "X + Y"),
      );
      return s;
    },
    scenarios: [
      {},
      { // 2: ters soru — karışımın özkütlesi verilmiş, Y'nin özkütlesi isteniyor
        vars: {
          d1: { values: [0.8, 1, 1.2, 1.5] }, d2: { values: [1.2, 1.5, 2, 2.5] },
          V1: { min: 100, max: 400, step: 100 }, V2: { min: 100, max: 400, step: 100 },
          dk: "(d1 * V1 + d2 * V2) / (V1 + V2)",
        },
        where: ["d1 != d2", isInt("dk * 100"), "V1 != V2", ...distinct(["d2", "2 * dk - d1", "dk + d1", "(dk * (V1 + V2) - d1) / V2 + 0.3"], 2)],
        answer: "d2", decimals: 1, unit: "g/cm³",
        distractors: ["2 * dk - d1", "dk + d1", "(dk * (V1 + V2) - d1) / V2 + 0.3", "dk * (V1 + V2) / V2"],
        text: {
          tr: "Özkütlesi {d1} g/cm³ olan X sıvısından {V1} cm³ ile Y sıvısından {V2} cm³ karıştırılarak türdeş bir karışım hazırlanıyor. Karışımın özkütlesi {dk} g/cm³ ölçüldüğüne göre Y sıvısının özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmiyor.)",
          en: "A uniform mixture is made from {V1} cm³ of liquid X (density {d1} g/cm³) and {V2} cm³ of liquid Y. The density of the mixture is measured as {dk} g/cm³. What is the density of liquid Y in g/cm³? (The total volume does not change on mixing.)",
          de: "Aus {V1} cm³ der Flüssigkeit X (Dichte {d1} g/cm³) und {V2} cm³ der Flüssigkeit Y wird eine homogene Mischung hergestellt. Für die Mischung werden {dk} g/cm³ gemessen. Wie groß ist die Dichte der Flüssigkeit Y in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 150), k = 0.1, H = 90, y = 20;
          s.add(
            f.vessel(20, y, 70, H, v.V1 * k, "liq"), L(f, 55, 128, "X · " + f.n(v.d1) + " g/cm³"), L(f, 55, 144, f.$("V1") + " cm³", { cls: "mut" }),
            L(f, 112, y + H / 2, "+", { size: 20 }),
            f.vessel(135, y, 70, H, v.V2 * k, "liq2"), L(f, 170, 128, "Y · ?"), L(f, 170, 144, f.$("V2") + " cm³", { cls: "mut" }),
            f.arrow(215, y + H / 2, 245, y + H / 2),
            f.vessel(255, y, 70, H, (v.V1 + v.V2) * k, "liq3"), L(f, 290, 128, f.n(v.dk) + " g/cm³"),
          );
          return s;
        },
        steps: {
          tr: ["Toplam hacim V = {V1} + {V2} = {=V1+V2} cm³; karışımın kütlesi m = d<sub>k</sub> · V = {dk} · {=V1+V2} = {=dk*(V1+V2)} g.", "X'in kütlesi m<sub>1</sub> = {d1} · {V1} = {=d1*V1} g. Y'nin kütlesi m<sub>2</sub> = {=dk*(V1+V2)} − {=d1*V1} = {=dk*(V1+V2)-d1*V1} g.", "d<sub>2</sub> = m<sub>2</sub> / V<sub>2</sub> = {=dk*(V1+V2)-d1*V1} / {V2} = {d2} g/cm³.", "(Sık hata: özkütleleri hacimlerden bağımsız ortalamak: 2 · {dk} − {d1}.)"],
          en: ["Total volume V = {V1} + {V2} = {=V1+V2} cm³; mass of the mixture m = ρ<sub>mix</sub> · V = {dk} · {=V1+V2} = {=dk*(V1+V2)} g.", "Mass of X: m<sub>1</sub> = {d1} · {V1} = {=d1*V1} g. Mass of Y: m<sub>2</sub> = {=dk*(V1+V2)} − {=d1*V1} = {=dk*(V1+V2)-d1*V1} g.", "ρ<sub>2</sub> = m<sub>2</sub> / V<sub>2</sub> = {=dk*(V1+V2)-d1*V1} / {V2} = {d2} g/cm³.", "(Common mistake: averaging the densities regardless of volumes: 2 · {dk} − {d1}.)"],
          de: ["Gesamtvolumen V = {V1} + {V2} = {=V1+V2} cm³; Masse der Mischung m = ρ<sub>Misch</sub> · V = {dk} · {=V1+V2} = {=dk*(V1+V2)} g.", "Masse von X: m<sub>1</sub> = {d1} · {V1} = {=d1*V1} g. Masse von Y: m<sub>2</sub> = {=dk*(V1+V2)} − {=d1*V1} = {=dk*(V1+V2)-d1*V1} g.", "ρ<sub>2</sub> = m<sub>2</sub> / V<sub>2</sub> = {=dk*(V1+V2)-d1*V1} / {V2} = {d2} g/cm³.", "(Häufiger Fehler: die Dichten unabhängig von den Volumina mitteln: 2 · {dk} − {d1}.)"],
        },
      },
      { // 3: üç sıvının karışımı
        vars: {
          d1: { values: [0.8, 0.9] }, d2: { values: [1, 1.1] }, d3: { values: [1.2, 1.3, 1.5] },
          V1: { min: 100, max: 400, step: 100 }, V2: { min: 100, max: 400, step: 100 }, V3: { min: 100, max: 400, step: 100 },
          dk: "(d1 * V1 + d2 * V2 + d3 * V3) / (V1 + V2 + V3)",
        },
        where: [isInt("dk * 1000"), "V1 + V2 + V3 <= 900", ...distinct(["dk", "(d1 + d2 + d3) / 3", "(d1 * V1 + d3 * V3) / (V1 + V3)", "(d1 * V3 + d2 * V2 + d3 * V1) / (V1 + V2 + V3)", "3 / (1 / d1 + 1 / d2 + 1 / d3)"], 3)],
        answer: "dk", decimals: 3, unit: "g/cm³",
        distractors: ["(d1 + d2 + d3) / 3", "(d1 * V1 + d3 * V3) / (V1 + V3)", "(d1 * V3 + d2 * V2 + d3 * V1) / (V1 + V2 + V3)", "3 / (1 / d1 + 1 / d2 + 1 / d3)"],
        text: {
          tr: "Özkütleleri sırasıyla {d1}, {d2} ve {d3} g/cm³ olan X, Y ve Z sıvılarından sırasıyla {V1} cm³, {V2} cm³ ve {V3} cm³ alınarak şekildeki gibi türdeş bir karışım hazırlanıyor. Karışımın özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmiyor.)",
          en: "Uniform mixture is prepared as shown from {V1} cm³ of liquid X (density {d1} g/cm³), {V2} cm³ of liquid Y (density {d2} g/cm³) and {V3} cm³ of liquid Z (density {d3} g/cm³). What is the density of the mixture in g/cm³? (The total volume does not change on mixing.)",
          de: "Wie abgebildet wird eine homogene Mischung aus {V1} cm³ der Flüssigkeit X (Dichte {d1} g/cm³), {V2} cm³ der Flüssigkeit Y (Dichte {d2} g/cm³) und {V3} cm³ der Flüssigkeit Z (Dichte {d3} g/cm³) hergestellt. Wie groß ist die Dichte der Mischung in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        },
        figure: (v, f) => {
          const s = f.svg(400, 150), k = 0.09, H = 90, y = 20;
          s.add(
            f.vessel(10, y, 60, H, v.V1 * k, "liq"), L(f, 40, 128, "X"), L(f, 40, 144, f.$("V1") + " cm³", { cls: "mut" }),
            L(f, 80, y + H / 2, "+", { size: 18 }),
            f.vessel(90, y, 60, H, v.V2 * k, "liq2"), L(f, 120, 128, "Y"), L(f, 120, 144, f.$("V2") + " cm³", { cls: "mut" }),
            L(f, 160, y + H / 2, "+", { size: 18 }),
            f.vessel(170, y, 60, H, v.V3 * k, "liq3"), L(f, 200, 128, "Z"), L(f, 200, 144, f.$("V3") + " cm³", { cls: "mut" }),
            f.arrow(240, y + H / 2, 275, y + H / 2),
            f.vessel(290, y, 70, H, (v.V1 + v.V2 + v.V3) * k, "liq"), L(f, 325, 128, "X + Y + Z"),
          );
          return s;
        },
        steps: {
          tr: ["Her sıvının kütlesi m = d · V: m<sub>X</sub> = {=d1*V1} g, m<sub>Y</sub> = {=d2*V2} g, m<sub>Z</sub> = {=d3*V3} g.", "Toplam kütle {=d1*V1+d2*V2+d3*V3} g; toplam hacim {=V1+V2+V3} cm³ (karışınca değişmez).", "d<sub>k</sub> = {=d1*V1+d2*V2+d3*V3} / {=V1+V2+V3} = {dk:3} g/cm³.", "(Sık hata: üç özkütlenin aritmetik ortalaması: {=(d1+d2+d3)/3:3}.)"],
          en: ["Mass of each liquid m = ρ · V: m<sub>X</sub> = {=d1*V1} g, m<sub>Y</sub> = {=d2*V2} g, m<sub>Z</sub> = {=d3*V3} g.", "Total mass {=d1*V1+d2*V2+d3*V3} g; total volume {=V1+V2+V3} cm³ (unchanged on mixing).", "ρ<sub>mix</sub> = {=d1*V1+d2*V2+d3*V3} / {=V1+V2+V3} = {dk:3} g/cm³.", "(Common mistake: the arithmetic mean of the three densities: {=(d1+d2+d3)/3:3}.)"],
          de: ["Masse jeder Flüssigkeit m = ρ · V: m<sub>X</sub> = {=d1*V1} g, m<sub>Y</sub> = {=d2*V2} g, m<sub>Z</sub> = {=d3*V3} g.", "Gesamtmasse {=d1*V1+d2*V2+d3*V3} g; Gesamtvolumen {=V1+V2+V3} cm³ (ändert sich beim Mischen nicht).", "ρ<sub>Misch</sub> = {=d1*V1+d2*V2+d3*V3} / {=V1+V2+V3} = {dk:3} g/cm³.", "(Häufiger Fehler: das arithmetische Mittel der drei Dichten: {=(d1+d2+d3)/3:3}.)"],
        },
      },
      { // 4: X'ten kütle, Y'den hacim verilmiş
        vars: {
          d1: { values: [0.8, 1.2, 1.5, 2] }, d2: { values: [1, 1.5, 1.8, 2.5] },
          V1: { values: [100, 200, 250, 300, 400] }, V2: { min: 100, max: 400, step: 100 },
          m1: "d1 * V1", dk: "(m1 + d2 * V2) / (V1 + V2)",
        },
        where: ["d1 != d2", isInt("dk * 100"), ...distinct(["dk", "(d1 + d2) / 2", "(m1 + d2 * V2) / (m1 + V2)", "(m1 + d2 * V2) / V2"], 2)],
        answer: "dk", decimals: 2, unit: "g/cm³",
        distractors: ["(d1 + d2) / 2", "(m1 + d2 * V2) / (m1 + V2)", "(m1 + d2 * V2) / V2", "d1 * d2 / (d1 + d2)"],
        text: {
          tr: "Bir laborant, özkütlesi {d1} g/cm³ olan X sıvısından terazide {m1} g tartıyor; özkütlesi {d2} g/cm³ olan Y sıvısından ise dereceli silindirle {V2} cm³ ölçüyor. İki sıvıyı aynı kapta birleştirip karıştırınca oluşan karışımın özkütlesi kaç g/cm³ olur? (Toplam hacim karışınca değişmiyor.)",
          en: "A lab technician weighs {m1} g of liquid X (density {d1} g/cm³) on a balance and measures {V2} cm³ of liquid Y (density {d2} g/cm³) with a measuring cylinder. The two liquids are combined and stirred in one container. What is the density of the resulting mixture in g/cm³? (The total volume does not change on mixing.)",
          de: "Eine Laborantin wiegt {m1} g der Flüssigkeit X (Dichte {d1} g/cm³) auf einer Waage ab und misst {V2} cm³ der Flüssigkeit Y (Dichte {d2} g/cm³) mit einem Messzylinder. Beide Flüssigkeiten werden in einem Gefäß vereinigt und gerührt. Wie groß ist die Dichte der entstandenen Mischung in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 150), k = 0.1, H = 90, y = 20;
          s.add(
            f.vessel(20, y, 70, H, v.V1 * k, "liq"), L(f, 55, 128, "X"), L(f, 55, 144, f.$("m1") + " g", { cls: "mut" }),
            L(f, 112, y + H / 2, "+", { size: 20 }),
            f.vessel(135, y, 70, H, v.V2 * k, "liq2"), L(f, 170, 128, "Y"), L(f, 170, 144, f.$("V2") + " cm³", { cls: "mut" }),
            f.arrow(215, y + H / 2, 245, y + H / 2),
            f.vessel(255, y, 70, H, (v.V1 + v.V2) * k, "liq3"), L(f, 290, 128, "X + Y"),
          );
          return s;
        },
        steps: {
          tr: ["X'in hacmi V<sub>1</sub> = m<sub>1</sub> / d<sub>1</sub> = {m1} / {d1} = {V1} cm³; Y'nin kütlesi m<sub>2</sub> = {d2} · {V2} = {=d2*V2} g.", "Toplam kütle {=m1+d2*V2} g, toplam hacim {V1} + {V2} = {=V1+V2} cm³.", "d<sub>k</sub> = {=m1+d2*V2} / {=V1+V2} = {dk} g/cm³.", "(Sık hata: kütleyi hacim gibi toplamak: {m1} + {V2}.)"],
          en: ["Volume of X: V<sub>1</sub> = m<sub>1</sub> / ρ<sub>1</sub> = {m1} / {d1} = {V1} cm³; mass of Y: m<sub>2</sub> = {d2} · {V2} = {=d2*V2} g.", "Total mass {=m1+d2*V2} g, total volume {V1} + {V2} = {=V1+V2} cm³.", "ρ<sub>mix</sub> = {=m1+d2*V2} / {=V1+V2} = {dk} g/cm³.", "(Common mistake: adding a mass to a volume: {m1} + {V2}.)"],
          de: ["Volumen von X: V<sub>1</sub> = m<sub>1</sub> / ρ<sub>1</sub> = {m1} / {d1} = {V1} cm³; Masse von Y: m<sub>2</sub> = {d2} · {V2} = {=d2*V2} g.", "Gesamtmasse {=m1+d2*V2} g, Gesamtvolumen {V1} + {V2} = {=V1+V2} cm³.", "ρ<sub>Misch</sub> = {=m1+d2*V2} / {=V1+V2} = {dk} g/cm³.", "(Häufiger Fehler: eine Masse zu einem Volumen addieren: {m1} + {V2}.)"],
        },
      },
      { // 5: karışıma su katılıyor (seyreltme)
        vars: {
          d1: { values: [1.2, 1.5, 1.8, 2] },
          V1: { values: [100, 200, 300, 400] }, Vw: { values: [100, 200, 300, 400, 500] },
          dk: "(d1 * V1 + Vw) / (V1 + Vw)",
        },
        where: [isInt("dk * 100"), "Vw != V1", ...distinct(["dk", "(d1 + 1) / 2", "(d1 * V1 + Vw) / V1", "d1 * V1 / (V1 + Vw)"], 2)],
        answer: "dk", decimals: 2, unit: "g/cm³",
        distractors: ["(d1 + 1) / 2", "(d1 * V1 + Vw) / V1", "d1 * V1 / (V1 + Vw)", "dk + 0.2"],
        text: {
          tr: "Özkütlesi {d1} g/cm³ olan X sıvısından {V1} cm³ alınıp üzerine {Vw} cm³ saf su (d = 1 g/cm³) ekleniyor ve iyice karıştırılıyor. Oluşan türdeş karışımın özkütlesi kaç g/cm³'tür? (X sıvısı su ile karışabilir; toplam hacim değişmiyor.)",
          en: "{V1} cm³ of liquid X (density {d1} g/cm³) is taken, {Vw} cm³ of pure water (ρ = 1 g/cm³) is added and the whole is stirred well. What is the density of the resulting uniform mixture in g/cm³? (X is miscible with water; the total volume does not change.)",
          de: "Von der Flüssigkeit X (Dichte {d1} g/cm³) werden {V1} cm³ genommen, {Vw} cm³ reines Wasser (ρ = 1 g/cm³) werden zugegeben und gut gerührt. Wie groß ist die Dichte der entstandenen homogenen Mischung in g/cm³? (X ist mit Wasser mischbar; das Gesamtvolumen ändert sich nicht.)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 150), k = 0.1, H = 90, y = 20;
          s.add(
            f.vessel(20, y, 70, H, v.V1 * k, "liq2"), L(f, 55, 128, "X"), L(f, 55, 144, f.$("V1") + " cm³", { cls: "mut" }),
            L(f, 112, y + H / 2, "+", { size: 20 }),
            f.vessel(135, y, 70, H, v.Vw * k, "liq"), L(f, 170, 128, f.t({ tr: "su", en: "water", de: "Wasser" })), L(f, 170, 144, f.$("Vw") + " cm³", { cls: "mut" }),
            f.arrow(215, y + H / 2, 245, y + H / 2),
            f.vessel(255, y, 70, H, (v.V1 + v.Vw) * k, "liq3"), L(f, 290, 128, f.t({ tr: "karışım", en: "mixture", de: "Mischung" })),
          );
          return s;
        },
        steps: {
          tr: ["Suyun kütlesi 1 · {Vw} = {Vw} g; X'in kütlesi {d1} · {V1} = {=d1*V1} g.", "Toplam kütle {=d1*V1+Vw} g, toplam hacim {V1} + {Vw} = {=V1+Vw} cm³.", "d<sub>k</sub> = {=d1*V1+Vw} / {=V1+Vw} = {dk} g/cm³. Karışımın özkütlesi {d1} ile 1 arasındadır ✓."],
          en: ["Mass of the water 1 · {Vw} = {Vw} g; mass of X {d1} · {V1} = {=d1*V1} g.", "Total mass {=d1*V1+Vw} g, total volume {V1} + {Vw} = {=V1+Vw} cm³.", "ρ<sub>mix</sub> = {=d1*V1+Vw} / {=V1+Vw} = {dk} g/cm³. The density lies between {d1} and 1 ✓."],
          de: ["Masse des Wassers 1 · {Vw} = {Vw} g; Masse von X {d1} · {V1} = {=d1*V1} g.", "Gesamtmasse {=d1*V1+Vw} g, Gesamtvolumen {V1} + {Vw} = {=V1+Vw} cm³.", "ρ<sub>Misch</sub> = {=d1*V1+Vw} / {=V1+Vw} = {dk} g/cm³. Die Dichte liegt zwischen {d1} und 1 ✓."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-madde-karisim-kutle",
    subject: "fizik",
    topic: "madde",
    grade: 9,
    level: 3,
    vars: {
      d1: { values: [1, 1.5, 2, 3, 4] },
      d2: { values: [2, 3, 4, 6, 8] },
      dk: "2 * d1 * d2 / (d1 + d2)",
    },
    where: ["d1 < d2", "abs(dk * 10 - round(dk * 10)) < 0.000001"],
    answer: "dk",
    decimals: 2,
    unit: "g/cm³",
    distractors: ["(d1 + d2) / 2", "d1 * d2 / (d1 + d2)", "sqrt(d1 * d2)", "d2 - d1"],
    text: {
      tr: "Özkütleleri {d1} g/cm³ ve {d2} g/cm³ olan iki sıvıdan <b>eşit kütlelerde</b> alınarak türdeş bir karışım hazırlanıyor. Karışımın özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmiyor.)",
      en: "<b>Equal masses</b> of two liquids with densities {d1} g/cm³ and {d2} g/cm³ are mixed into a uniform mixture. What is the density of the mixture in g/cm³? (The total volume does not change on mixing.)",
      de: "Von zwei Flüssigkeiten mit den Dichten {d1} g/cm³ und {d2} g/cm³ werden <b>gleiche Massen</b> zu einer homogenen Mischung vermischt. Wie groß ist die Dichte der Mischung in g/cm³? (Das Gesamtvolumen ändert sich beim Mischen nicht.)",
    },
    scenarios: [
      {},
      { // 2: üç sıvıdan eşit kütle
        vars: { d1: { values: [1, 2, 3] }, d2: { values: [2, 3, 4, 6] }, d3: { values: [3, 4, 6, 8, 12] }, dk: "3 / (1 / d1 + 1 / d2 + 1 / d3)" },
        where: ["d1 < d2", "d2 < d3", isInt("dk * 100"), ...distinct(["dk", "(d1 + d2 + d3) / 3", "2 / (1 / d1 + 1 / d3)", "d1 * d2 * d3 / (d1 * d2 + d2 * d3 + d1 * d3)", "3 / (d1 + d2 + d3)"], 2)],
        answer: "dk", decimals: 2, unit: "g/cm³",
        distractors: ["(d1 + d2 + d3) / 3", "2 / (1 / d1 + 1 / d3)", "d1 * d2 * d3 / (d1 * d2 + d2 * d3 + d1 * d3)", "3 / (d1 + d2 + d3)"],
        text: {
          tr: "Bir öğrenci, aynı kapta karışabilen X, Y ve Z sıvılarının her birinden terazide aynı kütleyi (<b>eşit kütle</b>) tartıp kaba boşaltıyor. Sıvıların özkütleleri sırasıyla {d1}, {d2} ve {d3} g/cm³'tür. Kaptaki türdeş karışımın özkütlesi kaç g/cm³ olur? (Toplam hacim karışınca değişmiyor.)",
          en: "A student weighs the same mass (<b>equal masses</b>) of each of the miscible liquids X, Y and Z on a balance and pours them all into one container. Their densities are {d1}, {d2} and {d3} g/cm³ respectively. What is the density of the uniform mixture in the container, in g/cm³? (The total volume does not change on mixing.)",
          de: "Eine Schülerin wiegt von den mischbaren Flüssigkeiten X, Y und Z jeweils dieselbe Masse (<b>gleiche Massen</b>) ab und gießt alles in ein Gefäß. Ihre Dichten betragen {d1}, {d2} bzw. {d3} g/cm³. Wie groß ist die Dichte der homogenen Mischung im Gefäß in g/cm³? (Das Gesamtvolumen ändert sich beim Mischen nicht.)",
        },
        steps: {
          tr: ["Her sıvıdan m kütlesi alınsın: toplam kütle 3m. Hacimler V<sub>i</sub> = m / d<sub>i</sub>.", "Toplam hacim V = m · (1/{d1} + 1/{d2} + 1/{d3}) = m · {=1/d1+1/d2+1/d3:3}.", "d<sub>k</sub> = 3m / V = 3 / {=1/d1+1/d2+1/d3:3} = {dk:2} g/cm³.", "(Sık hata: eşit kütlede özkütlelerin aritmetik ortalaması alınır: {=(d1+d2+d3)/3:2}.)"],
          en: ["Take a mass m of each liquid: total mass 3m. The volumes are V<sub>i</sub> = m / ρ<sub>i</sub>.", "Total volume V = m · (1/{d1} + 1/{d2} + 1/{d3}) = m · {=1/d1+1/d2+1/d3:3}.", "ρ<sub>mix</sub> = 3m / V = 3 / {=1/d1+1/d2+1/d3:3} = {dk:2} g/cm³.", "(Common mistake: taking the arithmetic mean of the densities for equal masses: {=(d1+d2+d3)/3:2}.)"],
          de: ["Von jeder Flüssigkeit werde die Masse m genommen: Gesamtmasse 3m. Die Volumina sind V<sub>i</sub> = m / ρ<sub>i</sub>.", "Gesamtvolumen V = m · (1/{d1} + 1/{d2} + 1/{d3}) = m · {=1/d1+1/d2+1/d3:3}.", "ρ<sub>Misch</sub> = 3m / V = 3 / {=1/d1+1/d2+1/d3:3} = {dk:2} g/cm³.", "(Häufiger Fehler: bei gleichen Massen das arithmetische Mittel der Dichten bilden: {=(d1+d2+d3)/3:2}.)"],
        },
      },
      { // 3: kütle oranı n : 1
        vars: { d1: { values: [0.8, 1, 1.2, 1.5] }, d2: { values: [1, 1.5, 2, 2.5, 3] }, n: { values: [2, 3] }, dk: "(n + 1) / (n / d1 + 1 / d2)" },
        where: ["d1 != d2", isInt("dk * 100"), ...distinct(["dk", "(d1 + d2) / 2", "(n * d1 + d2) / (n + 1)", "(n + 1) / (1 / d1 + n / d2)", "2 / (1 / d1 + 1 / d2)"], 2)],
        answer: "dk", decimals: 2, unit: "g/cm³",
        distractors: ["(d1 + d2) / 2", "(n * d1 + d2) / (n + 1)", "(n + 1) / (1 / d1 + n / d2)", "2 / (1 / d1 + 1 / d2)"],
        text: {
          tr: "Özkütlesi {d1} g/cm³ olan X sıvısının kütlesi, özkütlesi {d2} g/cm³ olan Y sıvısının kütlesinin {n} katıdır. İki sıvı karıştırılarak türdeş bir karışım hazırlanıyor. Karışımın özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmiyor.)",
          en: "The mass of liquid X (density {d1} g/cm³) is {n} times the mass of liquid Y (density {d2} g/cm³). The two liquids are mixed into a uniform mixture. What is the density of the mixture in g/cm³? (The total volume does not change on mixing.)",
          de: "Die Masse der Flüssigkeit X (Dichte {d1} g/cm³) ist {n}-mal so groß wie die Masse der Flüssigkeit Y (Dichte {d2} g/cm³). Beide werden zu einer homogenen Mischung vermischt. Wie groß ist die Dichte der Mischung in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        },
        steps: {
          tr: ["Y'nin kütlesi m olsun; X'inki {n}m. Toplam kütle {=n+1}m.", "Hacimler: V<sub>X</sub> = {n}m / {d1}, V<sub>Y</sub> = m / {d2}; toplam V = m · ({n}/{d1} + 1/{d2}) = m · {=n/d1+1/d2:3}.", "d<sub>k</sub> = {=n+1}m / V = {=n+1} / {=n/d1+1/d2:3} = {dk:2} g/cm³.", "(Sık hata: kütle oranını hacim oranı sanıp d = ({n}·{d1} + {d2}) / {=n+1} yazmak.)"],
          en: ["Let the mass of Y be m; that of X is {n}m. Total mass {=n+1}m.", "Volumes: V<sub>X</sub> = {n}m / {d1}, V<sub>Y</sub> = m / {d2}; total V = m · ({n}/{d1} + 1/{d2}) = m · {=n/d1+1/d2:3}.", "ρ<sub>mix</sub> = {=n+1}m / V = {=n+1} / {=n/d1+1/d2:3} = {dk:2} g/cm³.", "(Common mistake: treating the mass ratio as a volume ratio and writing ρ = ({n}·{d1} + {d2}) / {=n+1}.)"],
          de: ["Die Masse von Y sei m; die von X ist {n}m. Gesamtmasse {=n+1}m.", "Volumina: V<sub>X</sub> = {n}m / {d1}, V<sub>Y</sub> = m / {d2}; Gesamtvolumen V = m · ({n}/{d1} + 1/{d2}) = m · {=n/d1+1/d2:3}.", "ρ<sub>Misch</sub> = {=n+1}m / V = {=n+1} / {=n/d1+1/d2:3} = {dk:2} g/cm³.", "(Häufiger Fehler: das Massenverhältnis als Volumenverhältnis behandeln: ρ = ({n}·{d1} + {d2}) / {=n+1}.)"],
        },
      },
      { // 4: ters soru — eşit kütle karışımın özkütlesi verilmiş, Y'nin özkütlesi isteniyor
        vars: { d1: { values: [1, 1.5, 2, 3, 4] }, d2: { values: [2, 3, 4, 6, 8] }, dk: "2 * d1 * d2 / (d1 + d2)" },
        where: ["d1 < d2", isInt("dk * 10"), ...distinct(["d2", "2 * dk - d1", "dk + d1", "d1 * dk / (d1 + dk)", "dk * d1 / (2 * dk - d1)"], 2)],
        answer: "d2", decimals: 1, unit: "g/cm³",
        distractors: ["2 * dk - d1", "dk + d1", "d1 * dk / (d1 + dk)", "dk * d1 / (2 * dk - d1)"],
        text: {
          tr: "Özkütlesi {d1} g/cm³ olan X sıvısı ile özkütlesi bilinmeyen Y sıvısından <b>eşit kütlelerde</b> alınıp karıştırılıyor. Türdeş karışımın özkütlesi {dk} g/cm³ ölçüldüğüne göre Y sıvısının özkütlesi kaç g/cm³'tür? (Sıvılar karışınca toplam hacim değişmiyor.)",
          en: "Equal masses of liquid X (density {d1} g/cm³) and of liquid Y, whose density is unknown, are mixed. The uniform mixture has a measured density of {dk} g/cm³. What is the density of liquid Y in g/cm³? (The total volume does not change on mixing.)",
          de: "Von der Flüssigkeit X (Dichte {d1} g/cm³) und der Flüssigkeit Y mit unbekannter Dichte werden <b>gleiche Massen</b> gemischt. Für die homogene Mischung werden {dk} g/cm³ gemessen. Wie groß ist die Dichte der Flüssigkeit Y in g/cm³? (Beim Mischen ändert sich das Gesamtvolumen nicht.)",
        },
        steps: {
          tr: ["Her sıvıdan m alınsın: toplam kütle 2m, toplam hacim m/{d1} + m/d<sub>2</sub>.", "d<sub>k</sub> = 2m / (m/{d1} + m/d<sub>2</sub>) → 2/{dk} = 1/{d1} + 1/d<sub>2</sub>.", "1/d<sub>2</sub> = {=2/dk:3} − {=1/d1:3} = {=2/dk-1/d1:3} → d<sub>2</sub> = {d2} g/cm³.", "Sağlama: 2 · {d1} · {d2} / ({d1} + {d2}) = {dk} ✓."],
          en: ["Take a mass m of each liquid: total mass 2m, total volume m/{d1} + m/ρ<sub>2</sub>.", "ρ<sub>mix</sub> = 2m / (m/{d1} + m/ρ<sub>2</sub>) → 2/{dk} = 1/{d1} + 1/ρ<sub>2</sub>.", "1/ρ<sub>2</sub> = {=2/dk:3} − {=1/d1:3} = {=2/dk-1/d1:3} → ρ<sub>2</sub> = {d2} g/cm³.", "Check: 2 · {d1} · {d2} / ({d1} + {d2}) = {dk} ✓."],
          de: ["Von jeder Flüssigkeit werde die Masse m genommen: Gesamtmasse 2m, Gesamtvolumen m/{d1} + m/ρ<sub>2</sub>.", "ρ<sub>Misch</sub> = 2m / (m/{d1} + m/ρ<sub>2</sub>) → 2/{dk} = 1/{d1} + 1/ρ<sub>2</sub>.", "1/ρ<sub>2</sub> = {=2/dk:3} − {=1/d1:3} = {=2/dk-1/d1:3} → ρ<sub>2</sub> = {d2} g/cm³.", "Probe: 2 · {d1} · {d2} / ({d1} + {d2}) = {dk} ✓."],
        },
      },
      { // 5: eşit kütlede iki metalden alaşım (gerçek metal çiftleri)
        vars: { p: { values: [1, 2, 3, 4] }, d1: "pick(p, 8.9, 8.9, 11.3, 19.3)", d2: "pick(p, 7.1, 7.3, 7.3, 10.5)", dk: "2 * d1 * d2 / (d1 + d2)" },
        where: [...distinct(["dk", "(d1 + d2) / 2", "sqrt(d1 * d2)", "d1 * d2 / (d1 + d2)", "dk + 0.3"], 2)],
        answer: "dk", decimals: 2, unit: "g/cm³",
        distractors: ["(d1 + d2) / 2", "sqrt(d1 * d2)", "d1 * d2 / (d1 + d2)", "dk + 0.3"],
        text: {
          tr: "Bir atölyede {if:p == 1|bakır (8,9 g/cm³) ile çinko (7,1 g/cm³)|{if:p == 2|bakır (8,9 g/cm³) ile kalay (7,3 g/cm³)|{if:p == 3|kurşun (11,3 g/cm³) ile kalay (7,3 g/cm³)|altın (19,3 g/cm³) ile gümüş (10,5 g/cm³)}}} <b>eşit kütlelerde</b> eritilip karıştırılarak türdeş bir alaşım elde ediliyor. Alaşımın özkütlesi yaklaşık kaç g/cm³'tür? (Karışınca toplam hacim değişmediği kabul ediliyor.)",
          en: "In a workshop, {if:p == 1|copper (8.9 g/cm³) and zinc (7.1 g/cm³)|{if:p == 2|copper (8.9 g/cm³) and tin (7.3 g/cm³)|{if:p == 3|lead (11.3 g/cm³) and tin (7.3 g/cm³)|gold (19.3 g/cm³) and silver (10.5 g/cm³)}}} are melted in <b>equal masses</b> and mixed into a uniform alloy. What is the density of the alloy, approximately, in g/cm³? (The total volume is assumed not to change on mixing.)",
          de: "In einer Werkstatt werden {if:p == 1|Kupfer (8,9 g/cm³) und Zink (7,1 g/cm³)|{if:p == 2|Kupfer (8,9 g/cm³) und Zinn (7,3 g/cm³)|{if:p == 3|Blei (11,3 g/cm³) und Zinn (7,3 g/cm³)|Gold (19,3 g/cm³) und Silber (10,5 g/cm³)}}} in <b>gleichen Massen</b> geschmolzen und zu einer homogenen Legierung vermischt. Wie groß ist die Dichte der Legierung ungefähr in g/cm³? (Es wird angenommen, dass sich das Gesamtvolumen beim Mischen nicht ändert.)",
        },
        steps: {
          tr: ["Her metalden m kütlesi alınsın: toplam kütle 2m. Hacimler m/{d1} ve m/{d2}.", "d<sub>k</sub> = 2m / (m/{d1} + m/{d2}) = 2 / ({=1/d1:4} + {=1/d2:4}) = 2 / {=1/d1+1/d2:4}.", "d<sub>k</sub> ≈ {dk:2} g/cm³; iki özkütle arasında ve ortalamadan ({=(d1+d2)/2:2}) biraz küçüktür ✓."],
          en: ["Take a mass m of each metal: total mass 2m. The volumes are m/{d1} and m/{d2}.", "ρ<sub>alloy</sub> = 2m / (m/{d1} + m/{d2}) = 2 / ({=1/d1:4} + {=1/d2:4}) = 2 / {=1/d1+1/d2:4}.", "ρ<sub>alloy</sub> ≈ {dk:2} g/cm³; it lies between the two densities and slightly below their average ({=(d1+d2)/2:2}) ✓."],
          de: ["Von jedem Metall werde die Masse m genommen: Gesamtmasse 2m. Die Volumina sind m/{d1} und m/{d2}.", "ρ<sub>Legierung</sub> = 2m / (m/{d1} + m/{d2}) = 2 / ({=1/d1:4} + {=1/d2:4}) = 2 / {=1/d1+1/d2:4}.", "ρ<sub>Legierung</sub> ≈ {dk:2} g/cm³; sie liegt zwischen den beiden Dichten und etwas unter ihrem Mittelwert ({=(d1+d2)/2:2}) ✓."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-madde-kup-siralama",
    subject: "fizik",
    topic: "madde",
    grade: 9,
    level: 2,
    vars: {
      aK: { values: [1, 2, 3] },
      aL: { values: [1, 2, 3] },
      aM: { values: [1, 2, 3] },
      dK: { values: [1, 2, 3, 4, 8] },
      dL: { values: [1, 2, 3, 4, 8] },
      dM: { values: [1, 2, 3, 4, 8] },
      mK: "dK * aK^3",
      mL: "dL * aL^3",
      mM: "dM * aM^3",
    },
    where: ["!(aK == aL and aL == aM)", "!(dK == dL and dL == dM)", "!(mK > mL and mL > mM and dK > dL and dL > dM)"],
    items: { K: "dK", L: "dL", M: "dM" },
    symbol: "d",
    text: {
      tr: "Türdeş K, L, M küplerinin kenar uzunlukları şekildeki gibi sırasıyla {aK} cm, {aL} cm, {aM} cm; kütleleri ise {mK} g, {mL} g ve {mM} g'dır. Küplerin özkütleleri d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> arasındaki ilişki nedir?",
      en: "Uniform cubes K, L, M have edge lengths {aK} cm, {aL} cm and {aM} cm as shown, and masses {mK} g, {mL} g and {mM} g. How do their densities d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> compare?",
      de: "Die homogenen Würfel K, L, M haben wie abgebildet die Kantenlängen {aK} cm, {aL} cm und {aM} cm sowie die Massen {mK} g, {mL} g und {mM} g. Wie verhalten sich ihre Dichten d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> zueinander?",
    },
    figure: (v, f) => {
      const s = f.svg(360, 150);
      const base = 112, u = 26;
      // en büyük küp (3 cm) perspektifiyle 102 birim yer kaplar; sağdaki küp kesilmesin
      [["K", v.aK, v.mK, 18], ["L", v.aL, v.mL, 133], ["M", v.aM, v.mM, 248]].forEach(([n, a, m, x]) => {
        const w = a * u, dz = w * 0.3;
        s.add(
          f.poly([[x, base - w], [x + dz, base - w - dz], [x + w + dz, base - w - dz], [x + w, base - w]], "obj"),
          f.poly([[x + w, base - w], [x + w + dz, base - w - dz], [x + w + dz, base - dz], [x + w, base]], "obj"),
          f.rect(x, base - w, w, w, "obj"),
          f.text(x + w / 2, base - w / 2, n),
          f.text(x + w / 2, base + 14, f.n(a) + " cm", { cls: "mut" }),
          f.text(x + w / 2, base + 30, f.n(m) + " g", { cls: "mut" }),
        );
      });
      s.add(f.line(10, base, 352, base, "thin"));
      return s;
    },
    scenarios: [
      {},
      { // 2: bilyeler (yarıçap + kütle)
        vars: {
          rK: { values: [1, 2, 3] }, rL: { values: [1, 2, 3] }, rM: { values: [1, 2, 3] },
          mK: { values: [10, 20, 30, 40, 60, 80, 100, 150, 200, 300] }, mL: { values: [10, 20, 30, 40, 60, 80, 100, 150, 200, 300] }, mM: { values: [10, 20, 30, 40, 60, 80, 100, 150, 200, 300] },
          dK: "mK / (4.18879 * rK^3)", dL: "mL / (4.18879 * rL^3)", dM: "mM / (4.18879 * rM^3)",
        },
        where: [...distinct(["mK / rK^3", "mL / rL^3", "mM / rM^3"], 4), "dK >= 0.7", "dL >= 0.7", "dM >= 0.7", "dK <= 22", "dL <= 22", "dM <= 22"],
        text: {
          tr: "İçi dolu K, L, M bilyelerinin yarıçapları şekildeki gibi sırasıyla {rK} cm, {rL} cm, {rM} cm; kütleleri ise {mK} g, {mL} g ve {mM} g'dır. Bilyelerin özkütleleri d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> arasındaki ilişki nedir? (Kürenin hacmi V = (4/3)πr³)",
          en: "The solid balls K, L, M have radii {rK} cm, {rL} cm and {rM} cm as shown, and masses {mK} g, {mL} g and {mM} g. How do their densities d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> compare? (Volume of a sphere V = (4/3)πr³)",
          de: "Die massiven Kugeln K, L, M haben wie abgebildet die Radien {rK} cm, {rL} cm und {rM} cm sowie die Massen {mK} g, {mL} g und {mM} g. Wie verhalten sich ihre Dichten d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> zueinander? (Kugelvolumen V = (4/3)πr³)",
        },
        figure: (v, f) => {
          const s = f.svg(360, 150), u = 15, cy = 66;
          [["K", v.rK, v.mK, 60], ["L", v.rL, v.mL, 180], ["M", v.rM, v.mM, 300]].forEach(([n, r, m, cx]) => {
            s.add(f.circle(cx, cy, r * u, "obj"), f.text(cx, cy, n), f.text(cx, 124, "r = " + f.n(r) + " cm", { cls: "mut" }), f.text(cx, 140, f.n(m) + " g", { cls: "mut" }));
          });
          return s;
        },
        steps: {
          tr: ["Küre için V = (4/3)πr³ ve d = m / V. Üç bilyede de (4/3)π ortaktır; karşılaştırma için m / r³ yeter ama özkütleleri bulalım.", "d<sub>K</sub> = {mK} / ((4/3)π·{rK}³) ≈ {dK:2}, d<sub>L</sub> = {mL} / ((4/3)π·{rL}³) ≈ {dL:2}, d<sub>M</sub> = {mM} / ((4/3)π·{rM}³) ≈ {dM:2} g/cm³.", "Büyükten küçüğe karşılaştırılır. (Sık hata: yarıçapı değil kütleyi karşılaştırmak ya da hacmi r² ile bulmak.)"],
          en: ["For a sphere V = (4/3)πr³ and ρ = m / V. The factor (4/3)π is common to all three, so m / r³ alone would decide, but let us find the densities.", "ρ<sub>K</sub> = {mK} / ((4/3)π·{rK}³) ≈ {dK:2}, ρ<sub>L</sub> = {mL} / ((4/3)π·{rL}³) ≈ {dL:2}, ρ<sub>M</sub> = {mM} / ((4/3)π·{rM}³) ≈ {dM:2} g/cm³.", "Compare them from largest to smallest. (Common mistake: comparing masses instead, or using r² for the volume.)"],
          de: ["Für eine Kugel gilt V = (4/3)πr³ und ρ = m / V. Der Faktor (4/3)π ist allen gemeinsam, m / r³ würde genügen, wir berechnen aber die Dichten.", "ρ<sub>K</sub> = {mK} / ((4/3)π·{rK}³) ≈ {dK:2}, ρ<sub>L</sub> = {mL} / ((4/3)π·{rL}³) ≈ {dL:2}, ρ<sub>M</sub> = {mM} / ((4/3)π·{rM}³) ≈ {dM:2} g/cm³.", "Vergleiche sie vom größten zum kleinsten. (Häufiger Fehler: stattdessen die Massen vergleichen oder r² für das Volumen verwenden.)"],
        },
      },
      { // 3: dikdörtgen prizmalar (üç ayrı kenar)
        vars: {
          xK: { values: [1, 2, 3, 4] }, yK: { values: [1, 2, 3] }, zK: { values: [1, 2, 3] },
          xL: { values: [1, 2, 3, 4] }, yL: { values: [1, 2, 3] }, zL: { values: [1, 2, 3] },
          xM: { values: [1, 2, 3, 4] }, yM: { values: [1, 2, 3] }, zM: { values: [1, 2, 3] },
          dK: { values: [0.9, 2.7, 7.8, 8.9, 11.3] }, dL: { values: [0.9, 2.7, 7.8, 8.9, 11.3] }, dM: { values: [0.9, 2.7, 7.8, 8.9, 11.3] },
          VK: "xK * yK * zK", VL: "xL * yL * zL", VM: "xM * yM * zM",
          mK: "dK * VK", mL: "dL * VL", mM: "dM * VM",
        },
        where: ["!(dK == dL and dL == dM)", "!(VK == VL and VL == VM)", "!(mK > mL and mL > mM and dK > dL and dL > dM)", "VK != VL or dK != dL"],
        text: {
          tr: "Türdeş K, L, M dikdörtgenler prizmalarının ayrıt uzunlukları şekilde verilmiştir; kütleleri sırasıyla {mK} g, {mL} g ve {mM} g'dır. Prizmaların özkütleleri d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> arasındaki ilişki nedir?",
          en: "The edge lengths of the uniform rectangular blocks K, L, M are given in the figure; their masses are {mK} g, {mL} g and {mM} g. How do their densities d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> compare?",
          de: "Die Kantenlängen der homogenen Quader K, L, M sind in der Abbildung angegeben; ihre Massen betragen {mK} g, {mL} g und {mM} g. Wie verhalten sich ihre Dichten d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(360, 160), base = 108, u = 14;
          [["K", v.xK, v.yK, v.zK, v.mK, 14], ["L", v.xL, v.yL, v.zL, v.mL, 129], ["M", v.xM, v.yM, v.zM, v.mM, 244]].forEach(([n, a, b, c, m, x]) => {
            s.add(f.prizma(x, base, a * u, b * u, { dz: c * u * 0.5, et: n }),
              f.text(x + (a * u + c * u * 0.5) / 2, base + 14, f.n(a) + " × " + f.n(b) + " × " + f.n(c) + " cm", { cls: "mut" }),
              f.text(x + (a * u + c * u * 0.5) / 2, base + 30, f.n(m) + " g", { cls: "mut" }));
          });
          s.add(f.line(8, base, 352, base, "thin"));
          return s;
        },
        steps: {
          tr: ["Prizmanın hacmi üç ayrıtın çarpımıdır: V<sub>K</sub> = {xK}·{yK}·{zK} = {VK} cm³, V<sub>L</sub> = {xL}·{yL}·{zL} = {VL} cm³, V<sub>M</sub> = {xM}·{yM}·{zM} = {VM} cm³.", "d = m / V: d<sub>K</sub> = {mK} / {VK} = {dK} g/cm³, d<sub>L</sub> = {mL} / {VL} = {dL} g/cm³, d<sub>M</sub> = {mM} / {VM} = {dM} g/cm³.", "Bu değerler karşılaştırılır. (Sık hata: kütlesi ya da hacmi büyük olanı daha yoğun saymak.)"],
          en: ["The volume of a block is the product of the three edges: V<sub>K</sub> = {xK}·{yK}·{zK} = {VK} cm³, V<sub>L</sub> = {xL}·{yL}·{zL} = {VL} cm³, V<sub>M</sub> = {xM}·{yM}·{zM} = {VM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {VK} = {dK} g/cm³, ρ<sub>L</sub> = {mL} / {VL} = {dL} g/cm³, ρ<sub>M</sub> = {mM} / {VM} = {dM} g/cm³.", "Compare these values. (Common mistake: calling the block with the larger mass or volume the denser one.)"],
          de: ["Das Volumen eines Quaders ist das Produkt der drei Kanten: V<sub>K</sub> = {xK}·{yK}·{zK} = {VK} cm³, V<sub>L</sub> = {xL}·{yL}·{zL} = {VL} cm³, V<sub>M</sub> = {xM}·{yM}·{zM} = {VM} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {VK} = {dK} g/cm³, ρ<sub>L</sub> = {mL} / {VL} = {dL} g/cm³, ρ<sub>M</sub> = {mM} / {VM} = {dM} g/cm³.", "Vergleiche diese Werte. (Häufiger Fehler: den Quader mit größerer Masse oder größerem Volumen für den dichteren halten.)"],
        },
      },
      { // 4: silindirler (yarıçap + yükseklik)
        vars: {
          rK: { values: [1, 2, 3] }, rL: { values: [1, 2, 3] }, rM: { values: [1, 2, 3] },
          hK: { values: [2, 3, 4, 6] }, hL: { values: [2, 3, 4, 6] }, hM: { values: [2, 3, 4, 6] },
          mK: { values: [20, 30, 40, 60, 80, 100, 150, 200, 300, 400, 600] }, mL: { values: [20, 30, 40, 60, 80, 100, 150, 200, 300, 400, 600] }, mM: { values: [20, 30, 40, 60, 80, 100, 150, 200, 300, 400, 600] },
          dK: "mK / (3.14159 * rK^2 * hK)", dL: "mL / (3.14159 * rL^2 * hL)", dM: "mM / (3.14159 * rM^2 * hM)",
        },
        where: [...distinct(["mK / (rK^2 * hK)", "mL / (rL^2 * hL)", "mM / (rM^2 * hM)"], 4), "dK >= 0.7", "dL >= 0.7", "dM >= 0.7", "dK <= 22", "dL <= 22", "dM <= 22"],
        text: {
          tr: "Türdeş K, L, M silindirlerinin taban yarıçapları ve yükseklikleri şekilde verilmiştir; kütleleri sırasıyla {mK} g, {mL} g ve {mM} g'dır. Silindirlerin özkütleleri d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> arasındaki ilişki nedir? (Silindirin hacmi V = πr²h)",
          en: "The base radii and heights of the uniform cylinders K, L, M are given in the figure; their masses are {mK} g, {mL} g and {mM} g. How do their densities d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> compare? (Volume of a cylinder V = πr²h)",
          de: "Grundkreisradien und Höhen der homogenen Zylinder K, L, M sind in der Abbildung angegeben; ihre Massen betragen {mK} g, {mL} g und {mM} g. Wie verhalten sich ihre Dichten d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> zueinander? (Zylindervolumen V = πr²h)",
        },
        figure: (v, f) => {
          const s = f.svg(360, 160), base = 100, u = 12;
          [["K", v.rK, v.hK, v.mK, 60], ["L", v.rL, v.hL, v.mL, 180], ["M", v.rM, v.hM, v.mM, 300]].forEach(([n, r, h, m, cx]) => {
            s.add(f.cisimSekli(cx, base - (h * u) / 2, 2 * r * u, h * u, "silindir", { et: n }),
              f.text(cx, base + 14, "r = " + f.n(r) + " cm, h = " + f.n(h) + " cm", { cls: "mut" }), f.text(cx, base + 30, f.n(m) + " g", { cls: "mut" }));
          });
          s.add(f.line(8, base, 352, base, "thin"));
          return s;
        },
        steps: {
          tr: ["V = πr²h: V<sub>K</sub> = π·{rK}²·{hK} ≈ {=3.14159*rK^2*hK:1} cm³, V<sub>L</sub> = π·{rL}²·{hL} ≈ {=3.14159*rL^2*hL:1} cm³, V<sub>M</sub> = π·{rM}²·{hM} ≈ {=3.14159*rM^2*hM:1} cm³.", "d = m / V: d<sub>K</sub> ≈ {dK:2}, d<sub>L</sub> ≈ {dL:2}, d<sub>M</sub> ≈ {dM:2} g/cm³.", "(Sık hata: yarıçapın karesini unutup V = π·r·h almak.)"],
          en: ["V = πr²h: V<sub>K</sub> = π·{rK}²·{hK} ≈ {=3.14159*rK^2*hK:1} cm³, V<sub>L</sub> = π·{rL}²·{hL} ≈ {=3.14159*rL^2*hL:1} cm³, V<sub>M</sub> = π·{rM}²·{hM} ≈ {=3.14159*rM^2*hM:1} cm³.", "ρ = m / V: ρ<sub>K</sub> ≈ {dK:2}, ρ<sub>L</sub> ≈ {dL:2}, ρ<sub>M</sub> ≈ {dM:2} g/cm³.", "(Common mistake: forgetting to square the radius and using V = π·r·h.)"],
          de: ["V = πr²h: V<sub>K</sub> = π·{rK}²·{hK} ≈ {=3.14159*rK^2*hK:1} cm³, V<sub>L</sub> = π·{rL}²·{hL} ≈ {=3.14159*rL^2*hL:1} cm³, V<sub>M</sub> = π·{rM}²·{hM} ≈ {=3.14159*rM^2*hM:1} cm³.", "ρ = m / V: ρ<sub>K</sub> ≈ {dK:2}, ρ<sub>L</sub> ≈ {dL:2}, ρ<sub>M</sub> ≈ {dM:2} g/cm³.", "(Häufiger Fehler: den Radius nicht quadrieren und V = π·r·h rechnen.)"],
        },
      },
      { // 5: içi boşluklu küpler — madde özkütlesi
        vars: {
          aK: { values: [3, 4, 5] }, aL: { values: [3, 4, 5] }, aM: { values: [3, 4, 5] },
          eK: { values: [0, 1, 2] }, eL: { values: [0, 1, 2] }, eM: { values: [0, 1, 2] },
          dK: { values: [2.7, 7.8, 8.9, 11.3] }, dL: { values: [2.7, 7.8, 8.9, 11.3] }, dM: { values: [2.7, 7.8, 8.9, 11.3] },
          mK: "dK * (aK^3 - eK^3)", mL: "dL * (aL^3 - eL^3)", mM: "dM * (aM^3 - eM^3)",
        },
        where: ["!(dK == dL and dL == dM)", "!(eK == eL and eL == eM)", "!(aK == aL and aL == aM)", "!(mK > mL and mL > mM and dK > dL and dL > dM)", "eK + eL + eM >= 2"],
        text: {
          tr: "K, L, M küpleri aynı cins olmayan metallerden yapılmıştır; her birinin içinde küp biçiminde bir boşluk vardır (boşluk kenarı 0 ise küp içi doludur). Küplerin dış kenarları, boşluk kenarları ve kütleleri şekildeki gibidir. Metallerin özkütleleri d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> arasındaki ilişki nedir? (Özkütle, yalnızca metalin kapladığı hacme göre bulunur.)",
          en: "Cubes K, L, M are made of different metals; each has a cube-shaped cavity inside (if the cavity edge is 0, the cube is solid). Their outer edges, cavity edges and masses are as shown. How do the densities d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> of the metals compare? (Density is found from the volume the metal itself occupies.)",
          de: "Die Würfel K, L, M bestehen aus verschiedenen Metallen; jeder hat innen einen würfelförmigen Hohlraum (bei Hohlraumkante 0 ist der Würfel massiv). Außenkanten, Hohlraumkanten und Massen sind wie abgebildet. Wie verhalten sich die Dichten d<sub>K</sub>, d<sub>L</sub>, d<sub>M</sub> der Metalle zueinander? (Die Dichte bezieht sich nur auf das Volumen, das das Metall selbst einnimmt.)",
        },
        figure: (v, f) => {
          const s = f.svg(360, 186), base = 124, u = 14;
          [["K", v.aK, v.eK, v.mK, 18], ["L", v.aL, v.eL, v.mL, 133], ["M", v.aM, v.eM, v.mM, 248]].forEach(([n, a, e, m, x]) => {
            const w = a * u;
            s.add(f.prizma(x, base, w, w, { bos: e * u }), f.text(x + w / 2, base - w - 14 - w * 0.3, n, { cls: "b" }),
              f.text(x + (w * 1.3) / 2, base + 14, "a = " + f.n(a) + " cm", { cls: "mut" }), f.text(x + (w * 1.3) / 2, base + 30, f.t({ tr: "boşluk ", en: "cavity ", de: "Hohlraum " }) + f.n(e) + " cm", { cls: "mut" }), f.text(x + (w * 1.3) / 2, base + 46, f.n(m) + " g", { cls: "mut" }));
          });
          s.add(f.line(8, base, 352, base, "thin"));
          return s;
        },
        steps: {
          tr: ["Metalin hacmi = dış hacim − boşluk hacmi: V = a³ − e³. V<sub>K</sub> = {aK}³ − {eK}³ = {=aK^3-eK^3} cm³, V<sub>L</sub> = {aL}³ − {eL}³ = {=aL^3-eL^3} cm³, V<sub>M</sub> = {aM}³ − {eM}³ = {=aM^3-eM^3} cm³.", "d = m / V: d<sub>K</sub> = {mK} / {=aK^3-eK^3} = {dK} g/cm³, d<sub>L</sub> = {mL} / {=aL^3-eL^3} = {dL} g/cm³, d<sub>M</sub> = {mM} / {=aM^3-eM^3} = {dM} g/cm³.", "(Sık hata: boşluğu hesaba katmadan m / a³ ile bölmek; bu, cismin ortalama özkütlesidir, metalin özkütlesi değil.)"],
          en: ["Volume of the metal = outer volume − cavity volume: V = a³ − e³. V<sub>K</sub> = {aK}³ − {eK}³ = {=aK^3-eK^3} cm³, V<sub>L</sub> = {aL}³ − {eL}³ = {=aL^3-eL^3} cm³, V<sub>M</sub> = {aM}³ − {eM}³ = {=aM^3-eM^3} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {=aK^3-eK^3} = {dK} g/cm³, ρ<sub>L</sub> = {mL} / {=aL^3-eL^3} = {dL} g/cm³, ρ<sub>M</sub> = {mM} / {=aM^3-eM^3} = {dM} g/cm³.", "(Common mistake: dividing by a³ without the cavity; that gives the average density of the body, not the density of the metal.)"],
          de: ["Volumen des Metalls = Außenvolumen − Hohlraumvolumen: V = a³ − e³. V<sub>K</sub> = {aK}³ − {eK}³ = {=aK^3-eK^3} cm³, V<sub>L</sub> = {aL}³ − {eL}³ = {=aL^3-eL^3} cm³, V<sub>M</sub> = {aM}³ − {eM}³ = {=aM^3-eM^3} cm³.", "ρ = m / V: ρ<sub>K</sub> = {mK} / {=aK^3-eK^3} = {dK} g/cm³, ρ<sub>L</sub> = {mL} / {=aL^3-eL^3} = {dL} g/cm³, ρ<sub>M</sub> = {mM} / {=aM^3-eM^3} = {dM} g/cm³.", "(Häufiger Fehler: ohne Hohlraum durch a³ teilen; das ergibt die mittlere Dichte des Körpers, nicht die Dichte des Metalls.)"],
        },
      },
    ],
  });

  // --- Basınç ------------------------------------------------------------------

  QB.add({
    id: "fiz-basinc-kaplar-siralama",
    subject: "fizik",
    topic: "basinc",
    grade: 10,
    level: 2,
    vars: {
      hK: { values: [10, 20, 30, 40] },
      hL: { values: [10, 20, 30, 40] },
      hM: { values: [10, 20, 30, 40] },
      dK: { values: [1, 2, 3] },
      dL: { values: [1, 2, 3] },
      dM: { values: [1, 2, 3] },
      wK: { values: [40, 60, 80] },
      wL: { values: [40, 60, 80] },
      wM: { values: [40, 60, 80] },
    },
    where: ["!(hK*dK == hL*dL and hL*dL == hM*dM)", "!(hK == hL and hL == hM)"],
    items: { K: "hK * dK", L: "hL * dL", M: "hM * dM" },
    symbol: "P",
    text: {
      tr: "Taban alanları farklı K, L, M kaplarında, özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³ olan sıvılar vardır. Sıvı yükseklikleri şekildeki gibi {hK} cm, {hL} cm ve {hM} cm'dir. Kapların tabanlarındaki sıvı basınçları P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir?",
      en: "Containers K, L, M with different base areas hold liquids of densities {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. The liquid heights are {hK} cm, {hL} cm and {hM} cm as shown. How do the liquid pressures at the bottoms, P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, compare?",
      de: "In den Gefäßen K, L, M mit unterschiedlichen Grundflächen befinden sich Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Die Füllhöhen betragen wie abgebildet {hK} cm, {hL} cm und {hM} cm. Wie verhalten sich die Bodendrücke P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> zueinander?",
    },
    figure: (v, f) => {
      const s = f.svg(360, 175);
      const bottom = 125, px = 2.2, H = 100;
      s.add(f.olcekIzgara(30, 350, bottom, px, { birimY: bottom - H - 8 }));
      [["K", v.hK, v.dK, v.wK, 50], ["L", v.hL, v.dL, v.wL, 160], ["M", v.hM, v.dM, v.wM, 270]].forEach(([n, h, d, w, x], i) => {
        s.add(
          f.vessel(x + (80 - w) / 2, bottom - H, w, H, h * px, ["liq", "liq2", "liq3"][d - 1]),
          f.text(x + 40, bottom + 16, n),
          f.text(x + 40, bottom + 34, f.n(d) + " g/cm³", { cls: "mut" }),
        );
      });
      return s;
    },
    scenarios: [
      {}, // 1: kaplar
      { // 2: laboratuvar; Erlenmeyer, beher ve huni biçimli kaplar
        text: {
          tr: "Bir kimya laboratuvarında Erlenmeyer şişesi (K), beher (L) ve huni biçimli bir kap (M) şekildeki gibi dikey tutulmuştur; içlerinde özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³ olan çözeltiler vardır. Çözelti yükseklikleri {hK} cm, {hL} cm ve {hM} cm'dir. Kapların tabanlarındaki sıvı basınçları P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir?",
          en: "In a chemistry lab an Erlenmeyer flask (K), a beaker (L) and a funnel-shaped vessel (M) stand upright as shown; they contain solutions of densities {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. The solution heights are {hK} cm, {hL} cm and {hM} cm. How do the liquid pressures at the bottoms, P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, compare?",
          de: "In einem Chemielabor stehen ein Erlenmeyerkolben (K), ein Becherglas (L) und ein trichterförmiges Gefäß (M) wie abgebildet aufrecht; sie enthalten Lösungen der Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Die Füllhöhen betragen {hK} cm, {hL} cm und {hM} cm. Wie verhalten sich die Bodendrücke P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(360, 175), bottom = 125, px = 2.2, H = 100;
          const grid = (s, f, bottom, px, H) => s.add(f.olcekIzgara(30, 350, bottom, px, { birimY: bottom - H - 8 }));
          grid(s, f, bottom, px, H);
          const kinds = ["flask", "beaker", "funnel"], names = [f.t({ tr: "Erlenmeyer", en: "flask", de: "Kolben" }), f.t({ tr: "beher", en: "beaker", de: "Becherglas" }), f.t({ tr: "huni", en: "funnel", de: "Trichter" })];
          [["K", v.hK, v.dK, 50], ["L", v.hL, v.dL, 160], ["M", v.hM, v.dM, 270]].forEach(([n, h, d, x], i) => {
            const xl = (t) => (kinds[i] === "flask" ? x + 25 * (t / H) : kinds[i] === "funnel" ? x + 25 - 25 * (t / H) : x + 10), xr = (t) => (kinds[i] === "flask" ? x + 80 - 25 * (t / H) : kinds[i] === "funnel" ? x + 55 + 25 * (t / H) : x + 70), hh = h * px;
            s.add(f.poly([[xl(0), bottom], [xr(0), bottom], [xr(hh), bottom - hh], [xl(hh), bottom - hh]], ["liq", "liq2", "liq3"][d - 1]),
              f.polyline([[xl(H), bottom - H], [xl(0), bottom], [xr(0), bottom], [xr(H), bottom - H]], "ln"), f.text(x + 40, bottom + 16, n + " (" + names[i] + ")"), f.text(x + 40, bottom + 34, f.n(d) + " g/cm³", { cls: "mut" }));
          });
          return s;
        },
      },
      { // 3: üstü kapalı tanklar; sıvı üstünde gaz basıncı
        vars: { hK: { values: [10, 20, 30, 40] }, hL: { values: [10, 20, 30, 40] }, hM: { values: [10, 20, 30, 40] }, dK: { values: [1, 2, 3] }, dL: { values: [1, 2, 3] }, dM: { values: [1, 2, 3] }, wK: { values: [40, 60, 80] }, wL: { values: [40, 60, 80] }, wM: { values: [40, 60, 80] },
          gK: { values: [0, 2, 4, 6] }, gL: { values: [0, 2, 4, 6] }, gM: { values: [0, 2, 4, 6] } },
        where: ["gK != gL or gL != gM", "round(100 * (gK + hK * dK / 10)) != round(100 * (gL + hL * dL / 10))", "round(100 * (gK + hK * dK / 10)) != round(100 * (gM + hM * dM / 10))", "round(100 * (gL + hL * dL / 10)) != round(100 * (gM + hM * dM / 10))"],
        items: { K: "gK + hK * dK / 10", L: "gL + hL * dL / 10", M: "gM + hM * dM / 10" },
        text: {
          tr: "Bir tesiste üstü kapalı K, L, M depolama tanklarında özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³ olan sıvılar vardır. Sıvı yükseklikleri {hK} cm, {hL} cm ve {hM} cm; sıvının üstündeki gazın basıncı (atmosfer basıncının üstündeki kısmı) ise sırasıyla {gK} kPa, {gL} kPa ve {gM} kPa'dır. (g = 10 m/s²) Tankların tabanlarındaki toplam basınçlar P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir?",
          en: "In a plant, closed storage tanks K, L, M hold liquids of densities {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. The liquid heights are {hK} cm, {hL} cm and {hM} cm, and the gas above the liquid is at a pressure (above atmospheric) of {gK} kPa, {gL} kPa and {gM} kPa respectively. (g = 10 m/s²) How do the total pressures at the tank bottoms, P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, compare?",
          de: "In einer Anlage enthalten die geschlossenen Lagertanks K, L, M Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Die Füllhöhen betragen {hK} cm, {hL} cm und {hM} cm; das Gas über der Flüssigkeit steht unter einem Überdruck (über dem Luftdruck) von {gK} kPa, {gL} kPa bzw. {gM} kPa. (g = 10 m/s²) Wie verhalten sich die Gesamtdrücke an den Tankböden P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(360, 190), bottom = 140, px = 2.2, H = 100;
          const grid = (s, f, bottom, px, H) => s.add(f.olcekIzgara(30, 350, bottom, px, { birimY: bottom - H - 8 }));
          grid(s, f, bottom, px, H);
          [["K", v.hK, v.dK, v.gK, 50], ["L", v.hL, v.dL, v.gL, 160], ["M", v.hM, v.dM, v.gM, 270]].forEach(([n, h, d, g, x]) => {
            s.add(f.vessel(x, bottom - H, 80, H, h * px, ["liq", "liq2", "liq3"][d - 1]), f.line(x - 3, bottom - H, x + 83, bottom - H, "ln thick"), f.circle(x + 40, bottom - H - 14, 11, "obj"),
              f.text(x + 40, bottom - H - 14, f.n(g), { size: 10 }), f.line(x + 40, bottom - H - 3, x + 40, bottom - H), f.text(x + 40, bottom + 16, n), f.text(x + 40, bottom + 34, f.n(d) + " g/cm³ · " + f.n(g) + " kPa", { cls: "mut", size: 11 }));
          });
          return s;
        },
        steps: T(
          ["Tabandaki toplam basınç, sıvının üstündeki gaz basıncı ile sıvı sütununun basıncının toplamıdır: P = P<sub>gaz</sub> + h · d · g.", "Sıvı basıncı (kPa): d · h / 10 — K: {dK} · {hK} / 10 = {=dK*hK/10:1}, L: {dL} · {hL} / 10 = {=dL*hL/10:1}, M: {dM} · {hM} / 10 = {=dM*hM/10:1}.", "Toplam: P<sub>K</sub> = {gK} + {=dK*hK/10:1} = {=gK+dK*hK/10:1} kPa, P<sub>L</sub> = {gL} + {=dL*hL/10:1} = {=gL+dL*hL/10:1} kPa, P<sub>M</sub> = {gM} + {=dM*hM/10:1} = {=gM+dM*hM/10:1} kPa. Değerler karşılaştırılır."],
          ["The total pressure at the bottom is the gas pressure above the liquid plus the pressure of the liquid column: p = p<sub>gas</sub> + h · ρ · g.", "Liquid pressure (kPa): ρ · h / 10 — K: {dK} · {hK} / 10 = {=dK*hK/10:1}, L: {dL} · {hL} / 10 = {=dL*hL/10:1}, M: {dM} · {hM} / 10 = {=dM*hM/10:1}.", "Total: p<sub>K</sub> = {gK} + {=dK*hK/10:1} = {=gK+dK*hK/10:1} kPa, p<sub>L</sub> = {gL} + {=dL*hL/10:1} = {=gL+dL*hL/10:1} kPa, p<sub>M</sub> = {gM} + {=dM*hM/10:1} = {=gM+dM*hM/10:1} kPa. Compare the values."],
          ["Der Gesamtdruck am Boden ist der Gasdruck über der Flüssigkeit plus der Druck der Flüssigkeitssäule: p = p<sub>Gas</sub> + h · ρ · g.", "Flüssigkeitsdruck (kPa): ρ · h / 10 — K: {dK} · {hK} / 10 = {=dK*hK/10:1}, L: {dL} · {hL} / 10 = {=dL*hL/10:1}, M: {dM} · {hM} / 10 = {=dM*hM/10:1}.", "Gesamt: p<sub>K</sub> = {gK} + {=dK*hK/10:1} = {=gK+dK*hK/10:1} kPa, p<sub>L</sub> = {gL} + {=dL*hL/10:1} = {=gL+dL*hL/10:1} kPa, p<sub>M</sub> = {gM} + {=dM*hM/10:1} = {=gM+dM*hM/10:1} kPa. Die Werte werden verglichen."]),
      },
      { // 4: sürahiler; tabandan z cm yukarıdaki noktadaki basınç
        vars: { hK: { values: [20, 30, 40] }, hL: { values: [20, 30, 40] }, hM: { values: [20, 30, 40] }, dK: { values: [1, 2, 3] }, dL: { values: [1, 2, 3] }, dM: { values: [1, 2, 3] }, wK: { values: [40, 60, 80] }, wL: { values: [40, 60, 80] }, wM: { values: [40, 60, 80] },
          zK: { values: [5, 10, 15] }, zL: { values: [5, 10, 15] }, zM: { values: [5, 10, 15] } },
        where: ["zK < hK", "zL < hL", "zM < hM", "round((hK - zK) * dK) != round((hL - zL) * dL)", "round((hK - zK) * dK) != round((hM - zM) * dM)", "round((hL - zL) * dL) != round((hM - zM) * dM)", "!(hK == hL and hL == hM)"],
        items: { K: "(hK - zK) * dK", L: "(hL - zL) * dL", M: "(hM - zM) * dM" },
        text: {
          tr: "Bir mutfakta, taban alanları farklı K, L, M sürahilerinde özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³ olan içecekler vardır. İçecek yükseklikleri {hK} cm, {hL} cm ve {hM} cm'dir. Her sürahide, tabandan sırasıyla {zK} cm, {zL} cm ve {zM} cm yukarıda duran birer üzüm tanesi bulunuyor. Üzümlerin bulunduğu noktalardaki sıvı basınçları P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir?",
          en: "In a kitchen, jugs K, L, M with different base areas hold drinks of densities {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. The liquid heights are {hK} cm, {hL} cm and {hM} cm. In each jug a grape hangs {zK} cm, {zL} cm and {zM} cm above the bottom respectively. How do the liquid pressures at the grapes, P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, compare?",
          de: "In einer Küche befinden sich in den Krügen K, L, M mit unterschiedlichen Grundflächen Getränke der Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Die Füllhöhen betragen {hK} cm, {hL} cm und {hM} cm. In jedem Krug schwebt eine Weintraube {zK} cm, {zL} cm bzw. {zM} cm über dem Boden. Wie verhalten sich die Flüssigkeitsdrücke an den Trauben P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(380, 175), bottom = 125, px = 2.2, H = 100;
          const grid = (s, f, bottom, px, H) => s.add(f.olcekIzgara(30, 352, bottom, px, { birimY: bottom - H - 8, sag: true }));
          grid(s, f, bottom, px, H);
          [["K", v.hK, v.dK, v.wK, v.zK, 50], ["L", v.hL, v.dL, v.wL, v.zL, 160], ["M", v.hM, v.dM, v.wM, v.zM, 270]].forEach(([n, h, d, w, z, x]) => {
            const xv = x + (80 - w) / 2, yg = bottom - z * px;
            s.add(f.vessel(xv, bottom - H, w, H, h * px, ["liq", "liq2", "liq3"][d - 1]), f.circle(x + 40, yg, 5, "lamp"), f.dimV(xv - 8, yg, bottom, "z = " + f.n(z), true), f.text(x + 40, bottom + 16, n), f.text(x + 40, bottom + 34, f.n(d) + " g/cm³", { cls: "mut" }));
          });
          return s;
        },
        steps: T(
          ["Bir noktadaki sıvı basıncı P = d · g · (yüzeyden derinlik)'tir; derinlik = sıvı yüksekliği − noktanın tabandan yüksekliği.", "K: ({hK} − {zK}) = {=hK-zK} cm derinlik, d = {dK}; L: ({hL} − {zL}) = {=hL-zL} cm, d = {dL}; M: ({hM} − {zM}) = {=hM-zM} cm, d = {dM}.", "Karşılaştırılacak çarpımlar (derinlik · d): K = {=(hK-zK)*dK}, L = {=(hL-zL)*dL}, M = {=(hM-zM)*dM}."],
          ["The pressure at a point is p = ρ · g · (depth below the surface); depth = liquid height − height of the point above the bottom.", "K: ({hK} − {zK}) = {=hK-zK} cm deep, ρ = {dK}; L: ({hL} − {zL}) = {=hL-zL} cm, ρ = {dL}; M: ({hM} − {zM}) = {=hM-zM} cm, ρ = {dM}.", "Products to compare (depth · ρ): K = {=(hK-zK)*dK}, L = {=(hL-zL)*dL}, M = {=(hM-zM)*dM}."],
          ["Der Druck an einem Punkt ist p = ρ · g · (Tiefe unter der Oberfläche); Tiefe = Füllhöhe − Höhe des Punktes über dem Boden.", "K: ({hK} − {zK}) = {=hK-zK} cm tief, ρ = {dK}; L: ({hL} − {zL}) = {=hL-zL} cm, ρ = {dL}; M: ({hM} − {zM}) = {=hM-zM} cm, ρ = {dM}.", "Zu vergleichende Produkte (Tiefe · ρ): K = {=(hK-zK)*dK}, L = {=(hL-zL)*dL}, M = {=(hM-zM)*dM}."]),
      },
      { // 5: yağ ve su katmanlı kaplar
        vars: { aK: { values: [10, 20, 30] }, aL: { values: [10, 20, 30] }, aM: { values: [10, 20, 30] }, yK: { values: [10, 20, 30] }, yL: { values: [10, 20, 30] }, yM: { values: [10, 20, 30] }, wK: { values: [40, 60, 80] }, wL: { values: [40, 60, 80] }, wM: { values: [40, 60, 80] } },
        where: ["round(10 * (aK + 0.8 * yK)) != round(10 * (aL + 0.8 * yL))", "round(10 * (aK + 0.8 * yK)) != round(10 * (aM + 0.8 * yM))", "round(10 * (aL + 0.8 * yL)) != round(10 * (aM + 0.8 * yM))", "!(aK == aL and aL == aM)"],
        items: { K: "aK + 0.8 * yK", L: "aL + 0.8 * yL", M: "aM + 0.8 * yM" },
        text: {
          tr: "Bir sergide, taban alanları farklı K, L, M akvaryumlarında altta su (1 g/cm³), üstte onun üzerinde yüzen yağ (0,8 g/cm³) tabakası vardır. Su tabakalarının kalınlıkları sırasıyla {aK} cm, {aL} cm ve {aM} cm; yağ tabakalarının kalınlıkları {yK} cm, {yL} cm ve {yM} cm'dir. Akvaryumların tabanlarındaki sıvı basınçları P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir?",
          en: "At an exhibition, aquariums K, L, M with different base areas hold water (1 g/cm³) at the bottom and a layer of oil (0.8 g/cm³) floating on top. The water layers are {aK} cm, {aL} cm and {aM} cm thick; the oil layers {yK} cm, {yL} cm and {yM} cm. How do the liquid pressures at the bottoms, P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, compare?",
          de: "Auf einer Ausstellung enthalten die Aquarien K, L, M mit unterschiedlichen Grundflächen unten Wasser (1 g/cm³) und darauf schwimmend eine Ölschicht (0,8 g/cm³). Die Wasserschichten sind {aK} cm, {aL} cm und {aM} cm dick, die Ölschichten {yK} cm, {yL} cm und {yM} cm. Wie verhalten sich die Bodendrücke P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(360, 175), bottom = 125, px = 1.5, H = 100;
          [["K", v.aK, v.yK, v.wK, 50], ["L", v.aL, v.yL, v.wL, 160], ["M", v.aM, v.yM, v.wM, 270]].forEach(([n, a, y, w, x]) => {
            const xv = x + (80 - w) / 2;
            s.add(f.vessel(xv, bottom - H, w, H, a * px, "liq"), f.rect(xv, bottom - (a + y) * px, w, y * px, "liq2"), f.polyline([[xv, bottom - H], [xv, bottom], [xv + w, bottom], [xv + w, bottom - H]], "ln"),
              f.text(xv + w / 2, bottom - a * px / 2, f.n(a) + " cm", { size: 11, halo: true }), f.text(xv + w / 2, bottom - a * px - y * px / 2, f.n(y) + " cm", { size: 11, halo: true }), f.text(x + 40, bottom + 16, n));
          });
          s.add(f.text(180, 164, f.t({ tr: "altta su (1 g/cm³), üstte yağ (0,8 g/cm³)", en: "water (1 g/cm³) below, oil (0.8 g/cm³) above", de: "unten Wasser (1 g/cm³), oben Öl (0,8 g/cm³)" }), { size: 11, cls: "mut" }));
          return s;
        },
        steps: T(
          ["Tabandaki basınç, üstteki yağın ve alttaki suyun basınçlarının toplamıdır: P = g · (d<sub>su</sub> · h<sub>su</sub> + d<sub>yağ</sub> · h<sub>yağ</sub>).", "g ortak olduğundan {aK} · 1 + 0,8 · {yK} gibi toplamları karşılaştırmak yeter: K = {=aK+0.8*yK:1}, L = {=aL+0.8*yL:1}, M = {=aM+0.8*yM:1}.", "Kabın şekli ve taban alanı sonucu etkilemez."],
          ["The pressure at the bottom is the sum of the pressures of the oil above and the water below: p = g · (ρ<sub>water</sub> · h<sub>water</sub> + ρ<sub>oil</sub> · h<sub>oil</sub>).", "g is common, so compare sums such as {aK} · 1 + 0.8 · {yK}: K = {=aK+0.8*yK:1}, L = {=aL+0.8*yL:1}, M = {=aM+0.8*yM:1}.", "The shape and base area of the container do not matter."],
          ["Der Druck am Boden ist die Summe der Drücke des Öls oben und des Wassers unten: p = g · (ρ<sub>W</sub> · h<sub>W</sub> + ρ<sub>Öl</sub> · h<sub>Öl</sub>).", "g ist gemeinsam, also genügt der Vergleich der Summen wie {aK} · 1 + 0,8 · {yK}: K = {=aK+0.8*yK:1}, L = {=aL+0.8*yL:1}, M = {=aM+0.8*yM:1}.", "Form und Grundfläche des Gefäßes spielen keine Rolle."]),
      },
    ],
  });

  QB.add({
    id: "fiz-basinc-u-borusu",
    subject: "fizik",
    topic: "basinc",
    grade: 10,
    level: 3,
    vars: {
      dY: { values: [0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9] },
      hY: { values: [8, 10, 12, 16, 20, 24] },
      hS: "dY * hY",
    },
    where: "hS == round(hS)",
    answer: "dY",
    decimals: 2,
    unit: "g/cm³",
    distractors: ["hY / hS", "hS / (hY + hS)", "(hY - hS) / hY", "dY + 0.25"],
    text: {
      tr: "Düşey kesiti şekildeki gibi olan U borusunda su ile suyla karışmayan Y sıvısı dengededir. Y sıvısı sütununun yüksekliği {hY} cm'dir; sol koldaki su yüzeyi ise iki sıvının ayrılma yüzeyinden {hS} cm yukarıdadır. Y sıvısının özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
      en: "Water and liquid Y, which does not mix with water, are in equilibrium in the U-tube shown. The column of Y is {hY} cm high, and the water surface in the left arm is {hS} cm above the boundary between the two liquids. What is the density of Y in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
      de: "Im abgebildeten U-Rohr befinden sich Wasser und eine mit Wasser nicht mischbare Flüssigkeit Y im Gleichgewicht. Die Säule von Y ist {hY} cm hoch, die Wasseroberfläche im linken Schenkel liegt {hS} cm über der Grenzfläche der beiden Flüssigkeiten. Wie groß ist die Dichte von Y in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
    },
    figure: (v, f) => {
      const s = f.svg(290, 235);
      const px = 4.5, yI = 165, top = 40;
      const yL = yI - v.hS * px, yT = yI - v.hY * px;
      s.add(
        f.path(`M83,${yL} L83,170 A50,50 0 0 0 183,170 L183,${yI}`, "liq-stroke"),
        f.path(`M183,${yI} L183,${yT}`, "liq2-stroke"),
        f.path(`M70,${top} L70,170 A63,63 0 0 0 196,170 L196,${top}`),
        f.path(`M96,${top} L96,170 A37,37 0 0 0 170,170 L170,${top}`),
        f.dashed(40, yI, 240, yI),
        f.dimV(214, yT, yI, f.$("hY") + " cm"),
        f.dimV(52, yL, yI, f.$("hS") + " cm", true),
        f.text(183, (yT + yI) / 2, "Y"),
        f.text(133, 220, f.t({ tr: "su", en: "water", de: "Wasser" }), { size: 12 }),
      );
      return s;
    },
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(290, 235);
        const px = 4.5, yI = 165, top = 40;
        const yL = yI - v.hS * px, yT = yI - v.hY * px;
        s.add(
          f.path(`M83,${yL} L83,170 A50,50 0 0 0 183,170 L183,${yI}`, "liq-stroke"),
          f.path(`M183,${yI} L183,${yT}`, "liq2-stroke"),
          f.path(`M70,${top} L70,170 A63,63 0 0 0 196,170 L196,${top}`),
          f.path(`M96,${top} L96,170 A37,37 0 0 0 170,170 L170,${top}`),
          f.dashed(40, yI, 240, yI),
          f.dimV(214, yT, yI, f.$("hY") + " cm"),
          f.dimV(52, yL, yI, f.$("hS") + " cm", true),
          f.text(183, (yT + yI) / 2, "Y"),
          f.text(133, 220, f.t({ tr: "su", en: "water", de: "Wasser" }), { size: 12 }),
        );
        return s;
      },
    },
    scenarios: [
      {}, // 1: U borusu su + Y
      { // 2: cıvalı U borusu; sol koldaki cıvanın üstüne dökülen su sütunu
        vars: {
          D: { values: [1, 1.5, 2, 2.5, 3] }, hw: "13.6 * D",
          d1: "D / 13.6", d2: "12.6 * D", d3: "13.6 * D / 2", d4: "14.6 * D", d5: "D",
        },
        where: ["round(10 * hw) != round(10 * d2)", "round(10 * hw) != round(10 * d4)", "round(10 * hw) != round(10 * d3)", "round(10 * D) != round(10 * d1)"],
        answer: "hw", decimals: 1, unit: "cm",
        distractors: ["d2", "d4", "d3", "d1", "d5"],
        text: {
          tr: "İki kolu da açık, düşey bir U borusunda cıva (d = 13,6 g/cm³) vardır. Sol kolda cıvanın üstüne su dökülünce cıva, sol kolda alçalıp sağ kolda yükseliyor; dengede sol koldaki cıva yüzeyi, sağ koldaki cıva yüzeyinden {D} cm aşağıdadır. Sol koldaki su sütununun yüksekliği kaç cm'dir? (d<sub>su</sub> = 1 g/cm³; sağ kolda cıvanın üstünde başka sıvı yoktur)",
          en: "A vertical U-tube open at both ends contains mercury (ρ = 13.6 g/cm³). When water is poured onto the mercury in the left arm, the mercury sinks in the left arm and rises in the right; in equilibrium the mercury surface in the left arm is {D} cm below the mercury surface in the right arm. How high is the water column in the left arm, in cm? (ρ<sub>water</sub> = 1 g/cm³; there is no other liquid above the mercury in the right arm)",
          de: "Ein senkrechtes, beidseitig offenes U-Rohr enthält Quecksilber (ρ = 13,6 g/cm³). Wird im linken Schenkel Wasser auf das Quecksilber gegossen, sinkt das Quecksilber links und steigt rechts; im Gleichgewicht liegt die Quecksilberoberfläche links {D} cm unter der rechts. Wie hoch ist die Wassersäule im linken Schenkel, in cm? (ρ<sub>Wasser</sub> = 1 g/cm³; über dem Quecksilber rechts steht keine andere Flüssigkeit)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 235), px = 2.6, yRA = 150, yLA = yRA + v.D * px, yLB = yLA - v.hw * px, x1 = 120, x2 = 220;
          s.add(f.uTube({ x1, x2, yLA, yRA, A: "liq3-stroke", yLB, B: "liq-stroke" }), f.dashed(x1 + 20, yRA, x2 + 40, yRA), f.dashed(x1 - 40, yLA, x1 + 16, yLA),
            f.dimV(x2 + 36, yRA, yLA, "Δ = " + f.$("D") + " cm", false), f.dimV(x1 - 36, yLB, yLA, "h = ?", true),
            f.text(x1, (yLB + yLA) / 2, f.t({ tr: "su", en: "water", de: "Wasser" }), { size: 11, halo: true }), f.text((x1 + x2) / 2, 212, f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }), { size: 12, halo: true }));
          return s;
        },
        steps: {
          tr: ["Cıvanın aynı sıvı içinde, aynı yatay düzlemdeki noktalarında basınç eşittir. Seçilecek düzlem, sol koldaki cıva yüzeyinden (alt seviye) geçen yataydır.", "Sol kolda bu düzlemin üstünde h cm su var; sağ kolda aynı düzlemin üstünde {D} cm cıva sütunu var (cıva sağda {D} cm yüksekte). P<sub>0</sub> iki tarafta da var, sadeleşir: h · 1 = {D} · 13,6.", "h = 13,6 · {D} = {hw:1} cm. (Sık hatalar: 13,6 yerine 12,6 almak, {D} cm'yi doğrudan yazmak, 13,6'ya bölmek.)"],
          en: ["Pressure is equal at points at the same level in the same liquid. Choose the horizontal plane through the lower mercury surface (left arm).", "Above that plane the left arm holds h cm of water; the right arm holds a mercury column {D} cm high (the right mercury surface is {D} cm higher). P<sub>0</sub> acts on both sides and cancels: h · 1 = {D} · 13.6.", "h = 13.6 · {D} = {hw:1} cm. (Common mistakes: using 12.6 instead of 13.6, writing {D} cm directly, dividing by 13.6.)"],
          de: ["In derselben Flüssigkeit herrscht auf gleicher Höhe gleicher Druck. Wähle die Ebene durch die untere Quecksilberoberfläche (linker Schenkel).", "Über dieser Ebene steht links eine Wassersäule von h cm; rechts steht eine Quecksilbersäule von {D} cm (die rechte Oberfläche liegt {D} cm höher). P<sub>0</sub> wirkt auf beiden Seiten und kürzt sich: h · 1 = {D} · 13,6.", "h = 13,6 · {D} = {hw:1} cm. (Häufige Fehler: 12,6 statt 13,6, {D} cm direkt angeben, durch 13,6 teilen.)"],
        },
      },
      { // 3: sağ kolda pistonlu U borusu; sol kolda su yüzeyinin yükselmesi
        vars: {
          m: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, A: { values: [10, 20, 25, 40, 50] }, dh: "m * 1000 / A",
          d1: "m * 100 / A", d2: "dh / 2", d3: "dh * 2", d4: "m * 1000 / (A + 10)", d5: "m * 10 / A",
        },
        where: ["dh >= 4", "dh <= 25", "round(10 * dh) != round(10 * d2)", "round(10 * dh) != round(10 * d3)", "round(10 * dh) != round(10 * d4)", "round(10 * dh) != round(10 * d1)", "round(10 * dh) != round(10 * d5)", "round(10 * d4) != round(10 * d1)", "round(10 * d4) != round(10 * d2)", "round(10 * d4) != round(10 * d3)", "round(10 * d4) != round(10 * d5)"],
        answer: "dh", decimals: 1, unit: "cm",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Her iki kolunun kesit alanı {A} cm² olan düşey bir U borusunda su vardır; sağ kolun üstü, borunun içinde sürtünmesiz ve sızdırmaz hareket eden hafif bir pistonla kapatılmıştır, sol kol açıktır. Pistonun üzerine {m} kg'lık bir kütle konunca piston dengeye gelirken su sağ kolda alçalıp sol kolda yükseliyor. Dengede sol koldaki su yüzeyi sağdakinden kaç cm yüksektedir? (g = 10 m/s²; pistonun kütlesi ihmal edilecek; d<sub>su</sub> = 1 g/cm³)",
          en: "A vertical U-tube, each arm of cross-section {A} cm², contains water; the top of the right arm is closed by a light piston that moves in the tube without friction and without leaking, the left arm is open. When a {m} kg mass is placed on the piston, the water sinks in the right arm and rises in the left. In equilibrium, how many cm higher is the water surface in the left arm than in the right? (g = 10 m/s²; neglect the piston's mass; ρ<sub>water</sub> = 1 g/cm³)",
          de: "Ein senkrechtes U-Rohr mit je {A} cm² Querschnitt pro Schenkel enthält Wasser; der rechte Schenkel ist oben durch einen leichten, reibungsfrei und dicht beweglichen Kolben verschlossen, der linke ist offen. Legt man eine Masse von {m} kg auf den Kolben, sinkt das Wasser rechts und steigt links. Wie viel cm höher liegt im Gleichgewicht die Wasseroberfläche links als rechts? (g = 10 m/s²; Kolbenmasse vernachlässigen; ρ<sub>Wasser</sub> = 1 g/cm³)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 235), px = 3, yRA = 135, yLA = yRA - v.dh * px, x1 = 120, x2 = 220;
          s.add(f.uTube({ x1, x2, yLA, yRA, A: "liq-stroke" }), f.rect(x2 - 12, yRA - 8, 24, 8, "obj"), f.rect(x2 - 9, yRA - 28, 18, 20, "obj"),
            f.dashed(x1 - 40, yLA, x1 + 16, yLA), f.dashed(x1 - 40, yRA, x2 + 16, yRA), f.dimV(x1 - 36, yLA, yRA, "Δh = ?", true),
            f.text(x2 + 22, yRA - 24, "m = " + f.$("m") + " kg", { a: "start", halo: true }), f.text(x2 + 22, yRA - 8, "A = " + f.$("A") + " cm²", { a: "start", size: 11, cls: "mut", halo: true }),
            f.text((x1 + x2) / 2, 212, f.t({ tr: "su", en: "water", de: "Wasser" }), { size: 12, halo: true }));
          return s;
        },
        steps: {
          tr: ["Kütle ile piston, suya ek basınç uygular: ΔP = m g / A = {m} · 10 / ({A} · 10<sup>−4</sup>) = {=m*10/(A*0.0001):0} Pa.", "Sol kol açık olduğundan, aynı yatay düzlemde iki kolda basınç eşit olmalıdır: sol kolda fazladan Δh yüksekliğinde su sütunu, bu ek basıncı dengeler: ρ g Δh = ΔP.", "Δh = ΔP / (ρ g) = {=m*10/(A*0.0001):0} / (1000 · 10) = {=m*10/(A*0.0001)/10000*100:1} cm = {dh:1} cm. (Sık hatalar: alan birimini m²'ye çevirmemek, kütleyi yükseklik sanmak.)"],
          en: ["The mass and piston add pressure to the water: ΔP = m g / A = {m} · 10 / ({A} · 10<sup>−4</sup>) = {=m*10/(A*0.0001):0} Pa.", "The left arm is open, so at the same level pressure must be equal: the extra water column Δh in the left arm balances this extra pressure: ρ g Δh = ΔP.", "Δh = ΔP / (ρ g) = {=m*10/(A*0.0001):0} / (1000 · 10) = {=m*10/(A*0.0001)/10000*100:1} cm = {dh:1} cm. (Common mistakes: not converting the area to m², treating the mass as a height.)"],
          de: ["Masse und Kolben üben zusätzlichen Druck auf das Wasser aus: ΔP = m g / A = {m} · 10 / ({A} · 10<sup>−4</sup>) = {=m*10/(A*0.0001):0} Pa.", "Der linke Schenkel ist offen; auf gleicher Höhe muss der Druck gleich sein: Die zusätzliche Wassersäule Δh links gleicht diesen Zusatzdruck aus: ρ g Δh = ΔP.", "Δh = ΔP / (ρ g) = {=m*10/(A*0.0001):0} / (1000 · 10) = {=m*10/(A*0.0001)/10000*100:1} cm = {dh:1} cm. (Häufige Fehler: Fläche nicht in m² umrechnen, die Masse als Höhe behandeln.)"],
        },
      },
      { // 4: yağ ve su; iki sıvı yüzeyi arasındaki yükseklik farkı verilmiş
        vars: {
          hY: { values: [10, 15, 20, 25, 30] }, dY: { values: [0.6, 0.7, 0.75, 0.8, 0.9] }, ds: "hY * (1 - dY)", hS: "hY - ds",
          d1: "ds / hY * 2", d2: "hY / hS", d3: "(hY + ds) / hY", d4: "hS / (hY + hS)", d5: "1 - dY / 2",
        },
        where: ["abs(ds * 2 - round(ds * 2)) < 0.000001", "ds >= 2", ...["dY", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(100 * (${a})) != round(100 * (${b}))`))],
        answer: "dY", decimals: 2, unit: "g/cm³",
        distractors: ["d2", "d3", "d4", "d1", "d5"],
        text: {
          tr: "Düşey, iki ucu açık bir U borusunda su ile suyla karışmayan Y sıvısı dengededir. Y sıvısının sütun yüksekliği {hY} cm'dir ve sağ koldaki Y yüzeyi, sol koldaki su yüzeyinden {ds} cm yukarıdadır. Y sıvısının özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
          en: "Water and a liquid Y that does not mix with it are in equilibrium in a vertical U-tube open at both ends. The column of Y is {hY} cm high, and the surface of Y in the right arm is {ds} cm above the water surface in the left arm. What is the density of Y in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
          de: "In einem senkrechten, beidseitig offenen U-Rohr stehen Wasser und eine nicht mischbare Flüssigkeit Y im Gleichgewicht. Die Säule von Y ist {hY} cm hoch, und die Oberfläche von Y im rechten Schenkel liegt {ds} cm über der Wasseroberfläche im linken Schenkel. Wie groß ist die Dichte von Y in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 235), px = Math.min(3.6, 110 / v.hY), yI = 165, yL = yI - v.hS * px, yT = yI - v.hY * px, x1 = 120, x2 = 220;
          s.add(f.uTube({ x1, x2, yLA: yL, yRA: yI, A: "liq-stroke", yRC: yT, C: "liq2-stroke" }), f.dashed(x1 - 40, yL, x2 + 40, yL), f.dashed(x1 + 20, yI, x2 + 40, yI),
            f.dimV(x2 + 36, yT, yL, "Δ = " + f.$("ds") + " cm", false), f.dimV(x1 - 36, yT, yI, "h = " + f.$("hY") + " cm", true),
            f.text(x2, (yT + yI) / 2, "Y", { size: 12, halo: true }), f.text((x1 + x2) / 2, 212, f.t({ tr: "su", en: "water", de: "Wasser" }), { size: 12, halo: true }));
          return s;
        },
        steps: {
          tr: ["Su yüzeyi sol kolda {hS} cm = {hY} − {ds} cm yüksekliktedir: iki sıvının ayrılma yüzeyinden ölçülen su sütunu {hS} cm, Y sütunu {hY} cm.", "Ayrılma yüzeyinden geçen yatay düzlemde basınçlar eşittir: {hS} · 1 = {hY} · d<sub>Y</sub>.", "d<sub>Y</sub> = {hS} / {hY} = {dY:2} g/cm³. (Sık hatalar: yükseklik farkını {hS} yerine kullanmak, oranı ters yazmak.)"],
          en: ["The left water surface is {hS} cm = {hY} − {ds} cm above the boundary, so the water column measured from the boundary is {hS} cm and the Y column is {hY} cm.", "At the horizontal plane through the boundary the pressures are equal: {hS} · 1 = {hY} · ρ<sub>Y</sub>.", "ρ<sub>Y</sub> = {hS} / {hY} = {dY:2} g/cm³. (Common mistakes: using the height difference instead of {hS}, inverting the ratio.)"],
          de: ["Die linke Wasseroberfläche liegt {hS} cm = {hY} − {ds} cm über der Grenzfläche: Die Wassersäule ab Grenzfläche ist {hS} cm, die Y-Säule {hY} cm.", "In der waagerechten Ebene durch die Grenzfläche sind die Drücke gleich: {hS} · 1 = {hY} · ρ<sub>Y</sub>.", "ρ<sub>Y</sub> = {hS} / {hY} = {dY:2} g/cm³. (Häufige Fehler: die Höhendifferenz statt {hS} verwenden, das Verhältnis umkehren.)"],
        },
      },
      { // 5: kesit alanları farklı kollu U borusu; dar koldaki yağın suyu itmesi
        vars: {
          r: { values: [2, 3, 4] }, dO: { values: [0.75, 0.8, 0.9] }, ho: { values: [10, 15, 20, 25, 30, 40] }, x: "dO * ho * r / (r + 1)",
          d1: "dO * ho", d2: "dO * ho / 2", d3: "dO * ho / (r + 1)", d4: "dO * ho / r", d5: "dO * ho * r / (r - 1)",
        },
        where: ["abs(x * 10 - round(x * 10)) < 0.000001", "x <= 28", "x >= 3", ...["x", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(10 * (${a})) != round(10 * (${b}))`))],
        answer: "x", decimals: 1, unit: "cm",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Kesit alanları farklı iki kollu, açık uçlu bir U borusunda su vardır; sağ kolun kesit alanı sol kolunkinin {r} katıdır ve başlangıçta iki kolda su aynı seviyededir. Dar olan sol kolda suyun üstüne, suyla karışmayan, özkütlesi {dO} g/cm³ olan yağdan {ho} cm yüksekliğinde bir sütun dökülüyor. Dengeye gelince sol koldaki su yüzeyi ilk seviyesinden kaç cm aşağıdadır? (d<sub>su</sub> = 1 g/cm³; sıvılar borudan taşmıyor)",
          en: "A U-tube open at both ends has arms of different cross-sections and contains water; the right arm's cross-section is {r} times the left arm's, and initially the water is at the same level in both. A {ho} cm column of oil (density {dO} g/cm³, immiscible with water) is poured onto the water in the narrow left arm. In equilibrium, how many cm below its initial level is the water surface in the left arm? (ρ<sub>water</sub> = 1 g/cm³; nothing overflows)",
          de: "Ein beidseitig offenes U-Rohr mit unterschiedlich weiten Schenkeln enthält Wasser; der Querschnitt des rechten Schenkels ist das {r}-Fache des linken, und anfangs steht das Wasser in beiden gleich hoch. Auf das Wasser im engen linken Schenkel wird eine {ho} cm hohe Ölsäule (Dichte {dO} g/cm³, nicht mischbar) gegossen. Wie viele cm unter dem Anfangsniveau liegt im Gleichgewicht die Wasseroberfläche im linken Schenkel? (ρ<sub>Wasser</sub> = 1 g/cm³; nichts läuft über)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 235), px = 2, y0 = 112, y = (v.x / v.r) * px, yWL = y0 + v.x * px, yWR = y0 - y, yOT = yWL - v.ho * px, xl = 90, xm = 120, xr = 190, xr2 = 260, yb = 200;
          s.add(f.rect(xl, yWL, xm - xl, yb - yWL, "liq"), f.rect(xm, 176, xr - xm, yb - 176, "liq"), f.rect(xr, yWR, xr2 - xr, yb - yWR, "liq"), f.rect(xl, yOT, xm - xl, yWL - yOT, "liq2"),
            f.polyline([[xl, 40], [xl, yb], [xr2, yb], [xr2, 40]]), f.polyline([[xm, 40], [xm, 176], [xr, 176], [xr, 40]]),
            f.dashed(xl - 36, y0, xr2 + 30, y0), f.dashed(xl - 36, yWL, xr2 + 30, yWL), f.dimV(xr2 + 22, y0, yWL, "x = ?", false), f.dimV(xl - 30, yOT, yWL, f.$("ho") + " cm", true),
            f.text((xl + xm) / 2, (yOT + yWL) / 2, f.t({ tr: "yağ", en: "oil", de: "Öl" }), { size: 11, halo: true }), f.text((xr + xr2) / 2, yb - 12, f.t({ tr: "su", en: "water", de: "Wasser" }), { size: 12, halo: true }),
            f.text((xl + xm) / 2, 28, "A", { cls: "b", halo: true }), f.text((xr + xr2) / 2, 28, f.$("r") + "A", { cls: "b", halo: true }), f.text(xm + 14, 214, "ρ = " + f.$("dO") + " g/cm³", { a: "start", size: 11, cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Sol koldaki su x kadar alçalır, sağ koldaki y kadar yükselir. Hacim korunur: A · x = {r}A · y ⇒ y = x / {r}.", "Sol koldaki su yüzeyinin bulunduğu yatay düzlemde basınçlar eşittir. Solda yağ sütunu: {dO} · {ho}; sağda bu düzlemin üstünde x + y yüksekliğinde su: (x + y) · 1.", "{dO} · {ho} = x + x / {r} ⇒ x = {dO} · {ho} / (1 + 1/{r}) = {x:1} cm. (Sık hatalar: kolları eşit saymak (x = {=dO*ho/2:1}), yağ basıncını doğrudan yazmak, hacim korunumunu atlamak.)"],
          en: ["The water in the left arm drops by x and rises by y in the right arm. Volume is conserved: A · x = {r}A · y ⇒ y = x / {r}.", "At the horizontal level of the left water surface the pressures are equal. Left: oil column {dO} · {ho}; right: above that level a water column of height x + y: (x + y) · 1.", "{dO} · {ho} = x + x / {r} ⇒ x = {dO} · {ho} / (1 + 1/{r}) = {x:1} cm. (Common mistakes: treating the arms as equal (x = {=dO*ho/2:1}), quoting the oil pressure directly, skipping volume conservation.)"],
          de: ["Das Wasser sinkt links um x und steigt rechts um y. Das Volumen bleibt erhalten: A · x = {r}A · y ⇒ y = x / {r}.", "In der waagerechten Ebene der linken Wasseroberfläche sind die Drücke gleich. Links: Ölsäule {dO} · {ho}; rechts: darüber eine Wassersäule der Höhe x + y: (x + y) · 1.", "{dO} · {ho} = x + x / {r} ⇒ x = {dO} · {ho} / (1 + 1/{r}) = {x:1} cm. (Häufige Fehler: die Schenkel gleich behandeln (x = {=dO*ho/2:1}), den Öldruck direkt angeben, Volumenerhaltung auslassen.)"],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-basinc-tugla",
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    subject: "fizik",
    topic: "basinc",
    grade: 10,
    level: 2,
    vars: {
      a: { values: [16, 20, 24, 30] },
      b: { values: [8, 10, 12, 15] },
      c: { values: [4, 5, 6] },
    },
    where: ["a > b", "b > c"],
    answer: "a / c",
    unit: "",
    decimals: 2,
    distractors: ["b / c", "a / b", "a * b / (c * c)", "(a + b) / c"],
    text: {
      tr: "Boyutları {a} cm, {b} cm ve {c} cm olan dikdörtgenler prizması biçimindeki türdeş tuğla, yatay zemine farklı yüzeyleri üzerine konulabiliyor. Tuğlanın zemine uyguladığı <b>en büyük</b> basıncın <b>en küçük</b> basınca oranı kaçtır?",
      en: "A uniform brick in the shape of a rectangular box measures {a} cm × {b} cm × {c} cm and can be placed on the floor on any of its faces. What is the ratio of the <b>largest</b> to the <b>smallest</b> pressure the brick can exert on the floor?",
      de: "Ein homogener quaderförmiger Ziegel hat die Maße {a} cm × {b} cm × {c} cm und kann auf jede seiner Flächen auf den Boden gelegt werden. Wie groß ist das Verhältnis des <b>größten</b> zum <b>kleinsten</b> Druck, den der Ziegel auf den Boden ausüben kann?",
    },
    figure: (v, f) => {
      const s = f.svg(320, 150);
      const k = 6, x = 50, y = 118, w = v.a * k, h = v.c * k, dz = v.b * k * 0.45;
      s.add(
        f.poly([[x, y - h], [x + dz, y - h - dz * 0.6], [x + w + dz, y - h - dz * 0.6], [x + w, y - h]], "obj"),
        f.poly([[x + w, y - h], [x + w + dz, y - h - dz * 0.6], [x + w + dz, y - dz * 0.6], [x + w, y]], "obj"),
        f.rect(x, y - h, w, h, "obj"),
        f.text(x + w / 2, y + 16, f.$("a") + " cm", { cls: "mut", halo: true }),
        f.text(x - 8, y - h / 2, f.$("c") + " cm", { cls: "mut", a: "end" }),
        f.text(x + w + dz + 6, y - dz * 0.6 - h / 2, f.$("b") + " cm", { cls: "mut", a: "start" }),
        f.ground(10, 310, y),
      );
      return s;
    },
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(320, 150);
        const k = 6, x = 50, y = 118, w = v.a * k, h = v.c * k, dz = v.b * k * 0.45;
        s.add(
          f.poly([[x, y - h], [x + dz, y - h - dz * 0.6], [x + w + dz, y - h - dz * 0.6], [x + w, y - h]], "obj"),
          f.poly([[x + w, y - h], [x + w + dz, y - h - dz * 0.6], [x + w + dz, y - dz * 0.6], [x + w, y]], "obj"),
          f.rect(x, y - h, w, h, "obj"),
          f.text(x + w / 2, y + 14, f.$("a") + " cm", { cls: "mut" }),
          f.text(x - 8, y - h / 2, f.$("c") + " cm", { cls: "mut", a: "end" }),
          f.text(x + w + dz + 6, y - dz * 0.6 - h / 2, f.$("b") + " cm", { cls: "mut", a: "start" }),
          f.ground(10, 310, y),
        );
        return s;
      },
    },
    scenarios: [
      {}, // 1: tuğla
      { // 2: üst üste iki kasa; alttaki kasanın zemine basıncı
        vars: {
          m1: { values: [20, 30, 40, 50] }, m2: { values: [10, 15, 20, 30] }, A1: { values: [400, 500, 800, 1000] }, A2: { values: [100, 200, 250, 400] },
          P: "(m1 + m2) * 100 / A1", d1: "m1 * 100 / A1", d2: "(m1 + m2) * 100 / (A1 + A2)", d3: "m2 * 100 / A2", d4: "(m1 + m2) * 100 / A2", d5: "m1 * 100 / A1 + m2 * 100 / A2",
        },
        where: ["A2 < A1", "abs(P * 4 - round(P * 4)) < 0.000001", ...["P", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(100 * (${a})) != round(100 * (${b}))`))],
        answer: "P", decimals: 2, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Bir depoda kütlesi {m1} kg, taban alanı {A1} cm² olan bir kasanın üstüne, kütlesi {m2} kg, taban alanı {A2} cm² olan ikinci bir kasa şekildeki gibi yerleştirilmiştir. Alttaki kasanın yatay zemine uyguladığı basınç kaç kPa'dır? (g = 10 m/s²)",
          en: "In a warehouse a crate of mass {m2} kg and base area {A2} cm² is placed on top of a crate of mass {m1} kg and base area {A1} cm², as shown. What pressure does the lower crate exert on the horizontal floor, in kPa? (g = 10 m/s²)",
          de: "In einem Lager steht auf einer Kiste von {m1} kg Masse und {A1} cm² Grundfläche eine zweite Kiste von {m2} kg Masse und {A2} cm² Grundfläche, wie abgebildet. Welchen Druck übt die untere Kiste auf den waagerechten Boden aus, in kPa? (g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 190), w1 = 4 * Math.sqrt(v.A1) + 20, w2 = 4 * Math.sqrt(v.A2) + 20, cx = 150, yg = 150, h1 = 46, h2 = 40;
          s.add(f.rect(cx - w1 / 2, yg - h1, w1, h1, "obj"), f.rect(cx - w2 / 2, yg - h1 - h2, w2, h2, "obj"), f.ground(30, 270, yg),
            f.text(cx, yg - h1 / 2, f.$("m1") + " kg", { halo: true }), f.text(cx, yg - h1 - h2 / 2, f.$("m2") + " kg", { halo: true }),
            f.text(cx + w1 / 2 + 8, yg - h1 / 2, "A₁ = " + f.$("A1") + " cm²", { a: "start", size: 11, cls: "mut", halo: true }), f.text(cx + w2 / 2 + 8, yg - h1 - h2 / 2, "A₂ = " + f.$("A2") + " cm²", { a: "start", size: 11, cls: "mut", halo: true }),
            f.text(cx, 176, f.t({ tr: "P = ?", en: "p = ?", de: "p = ?" }), { halo: true }));
          return s;
        },
        steps: {
          tr: ["Alttaki kasa zemine hem kendi ağırlığını hem de üstteki kasanın ağırlığını iletir: F = (m<sub>1</sub> + m<sub>2</sub>) g = ({m1} + {m2}) · 10 = {=(m1+m2)*10} N.", "Zemine temas eden yüzey, alttaki kasanın tabanıdır: A<sub>1</sub> = {A1} cm² = {=A1/10000:4} m².", "P = F / A<sub>1</sub> = {=(m1+m2)*10} / {=A1/10000:4} = {=(m1+m2)*10/(A1/10000):0} Pa = {P:2} kPa. (Sık hatalar: yalnız alt kasanın ağırlığını almak, alanları toplamak, üst kasanın alanını kullanmak.)"],
          en: ["The lower crate transmits both its own weight and the weight of the upper crate to the floor: F = (m<sub>1</sub> + m<sub>2</sub>) g = ({m1} + {m2}) · 10 = {=(m1+m2)*10} N.", "The contact surface with the floor is the base of the lower crate: A<sub>1</sub> = {A1} cm² = {=A1/10000:4} m².", "p = F / A<sub>1</sub> = {=(m1+m2)*10} / {=A1/10000:4} = {=(m1+m2)*10/(A1/10000):0} Pa = {P:2} kPa. (Common mistakes: using only the lower crate's weight, adding the areas, using the upper crate's area.)"],
          de: ["Die untere Kiste überträgt sowohl ihr eigenes Gewicht als auch das der oberen Kiste auf den Boden: F = (m<sub>1</sub> + m<sub>2</sub>) g = ({m1} + {m2}) · 10 = {=(m1+m2)*10} N.", "Die Kontaktfläche zum Boden ist die Grundfläche der unteren Kiste: A<sub>1</sub> = {A1} cm² = {=A1/10000:4} m².", "p = F / A<sub>1</sub> = {=(m1+m2)*10} / {=A1/10000:4} = {=(m1+m2)*10/(A1/10000):0} Pa = {P:2} kPa. (Häufige Fehler: nur das Gewicht der unteren Kiste nehmen, die Flächen addieren, die Fläche der oberen Kiste verwenden.)"],
        },
      },
      { // 3: masanın kenarından sarkan blok; temas alanı küçülünce basınç
        vars: {
          m: { values: [12, 18, 24, 30, 36] }, l: { values: [30, 40, 50, 60] }, x: { values: [10, 15, 20] }, w: { values: [20, 30] }, P: "m * 100 / ((l - x) * w)",
          d1: "m * 100 / (l * w)", d2: "m * 100 / (x * w)", d3: "m * 100 / ((l + x) * w)", d4: "m * 10 / ((l - x) * w)", d5: "m * 100 / ((l - x) * (w - 10))",
        },
        where: ["x < l / 2", "abs(P * 10 - round(P * 10)) < 0.000001", ...["P", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(100 * (${a})) != round(100 * (${b}))`))],
        answer: "P", decimals: 1, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Kütlesi {m} kg olan türdeş, dikdörtgen tabanlı bir tahta blok (boyu {l} cm, eni {w} cm) bir masanın üzerine, boyunun {x} cm'lik kısmı masanın kenarından dışarı sarkacak biçimde konmuştur ve dengededir. Bloğun masaya uyguladığı basınç kaç kPa'dır? (g = 10 m/s²)",
          en: "A uniform wooden block of mass {m} kg with a rectangular base ({l} cm long, {w} cm wide) lies on a table so that {x} cm of its length overhangs the table edge, and it is in equilibrium. What pressure does the block exert on the table, in kPa? (g = 10 m/s²)",
          de: "Ein homogener Holzblock der Masse {m} kg mit rechteckiger Grundfläche ({l} cm lang, {w} cm breit) liegt so auf einem Tisch, dass {x} cm seiner Länge über die Tischkante ragen; er ist im Gleichgewicht. Welchen Druck übt der Block auf den Tisch aus, in kPa? (g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 170), k = 3.2, xl = 40, yt = 112, tx = xl + 20, bw = v.l * k;
          const edge = 230, x0 = edge - (v.l - v.x) * k, h = 34;
          s.add(f.rect(tx, yt, edge + 10 - tx, 8, "obj"), f.line(edge - 14, yt + 8, edge - 14, 160), f.line(tx + 14, yt + 8, tx + 14, 160), f.rect(x0, yt - h, bw, h, "obj"), f.ground(tx - 20, edge + 20, 160),
            f.dimH(x0, x0 + bw, yt - h - 14, "l = " + f.$("l") + " cm", false), f.dimH(edge, x0 + bw, yt + 20, "x = " + f.$("x") + " cm", true),
            f.dashed(edge, yt - h - 6, edge, yt + 24), f.text(x0 + (edge - x0) / 2, yt - h / 2, f.$("m") + " kg", { halo: true }),
            f.text(tx + 40, yt + 24, f.t({ tr: "masa", en: "table", de: "Tisch" }), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Blok, masaya yalnız masanın üstünde kalan kısmıyla temas eder: temas boyu {l} − {x} = {=l-x} cm, eni {w} cm; temas alanı A = {=l-x} · {w} = {=(l-x)*w} cm² = {=(l-x)*w/10000:4} m².", "Bloğun ağırlığı tamamen bu alana yüklenir: F = m g = {m} · 10 = {=m*10} N.", "P = F / A = {=m*10} / {=(l-x)*w/10000:4} = {=m*10/((l-x)*w/10000):0} Pa = {P:1} kPa. (Sık hatalar: sarkan kısmı da alana katmak ({=m*100/(l*w):1} kPa), yalnız sarkan kısmı almak, cm²'yi m²'ye çevirmemek.)"],
          en: ["The block touches the table only with the part that is still above it: contact length {l} − {x} = {=l-x} cm, width {w} cm; contact area A = {=l-x} · {w} = {=(l-x)*w} cm² = {=(l-x)*w/10000:4} m².", "The block's whole weight acts on this area: F = m g = {m} · 10 = {=m*10} N.", "p = F / A = {=m*10} / {=(l-x)*w/10000:4} = {=m*10/((l-x)*w/10000):0} Pa = {P:1} kPa. (Common mistakes: including the overhanging part ({=m*100/(l*w):1} kPa), using only the overhang, not converting cm² to m².)"],
          de: ["Der Block berührt den Tisch nur mit dem Teil, der noch auf ihm liegt: Kontaktlänge {l} − {x} = {=l-x} cm, Breite {w} cm; Kontaktfläche A = {=l-x} · {w} = {=(l-x)*w} cm² = {=(l-x)*w/10000:4} m².", "Das gesamte Gewicht des Blocks wirkt auf diese Fläche: F = m g = {m} · 10 = {=m*10} N.", "p = F / A = {=m*10} / {=(l-x)*w/10000:4} = {=m*10/((l-x)*w/10000):0} Pa = {P:1} kPa. (Häufige Fehler: den überstehenden Teil mitrechnen ({=m*100/(l*w):1} kPa), nur den Überstand nehmen, cm² nicht in m² umrechnen.)"],
        },
      },
      { // 4: çivinin ucu; kuvvet / uç alanı
        vars: {
          F: { values: [60, 80, 100, 120, 150] }, At: { values: [0.5, 1, 2] }, Ah: { values: [50, 80, 100, 200] }, P: "F / At",
          d1: "F / Ah", d2: "F / (At + Ah)", d3: "F * At", d4: "F / At / 1000", d5: "F / At * 1000",
        },
        where: ["abs(P * 2 - round(P * 2)) < 0.000001", ...["P", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`))],
        answer: "P", decimals: 1, unit: "MPa",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Bir marangoz, çekiçle çivinin başına {F} N'luk bir kuvvet uygulayarak çiviyi tahtaya çakıyor. Çivinin başının alanı {Ah} mm², ucunun alanı {At} mm²'dir. Kuvvet çivi boyunca olduğu gibi iletildiğine göre çivinin ucu tahtaya kaç MPa basınç uygular? (1 MPa = 10<sup>6</sup> Pa)",
          en: "A carpenter drives a nail into a plank by hitting its head with a hammer that exerts a force of {F} N. The nail's head has an area of {Ah} mm² and its tip an area of {At} mm². Assuming the force is transmitted unchanged along the nail, what pressure does the tip exert on the plank, in MPa? (1 MPa = 10<sup>6</sup> Pa)",
          de: "Ein Tischler schlägt einen Nagel mit einem Hammer, der eine Kraft von {F} N ausübt, in ein Brett. Der Nagelkopf hat eine Fläche von {Ah} mm², die Spitze eine Fläche von {At} mm². Die Kraft werde unverändert durch den Nagel übertragen; welchen Druck übt die Spitze auf das Brett aus, in MPa? (1 MPa = 10<sup>6</sup> Pa)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 190), cx = 130;
          s.add(f.rect(40, 130, 200, 40, "obj"), f.rect(cx - 30, 22, 60, 14, "obj"), f.rect(cx - 3, 36, 6, 88, "obj"), f.poly([[cx - 3, 124], [cx + 3, 124], [cx, 138]], "obj"),
            f.arrow(cx, 6, cx, 22, "acc", 8), f.text(cx + 12, 8, "F = " + f.$("F") + " N", { a: "start", halo: true }),
            f.text(cx + 40, 29, f.t({ tr: "baş: ", en: "head: ", de: "Kopf: " }) + f.$("Ah") + " mm²", { a: "start", size: 11, cls: "mut", halo: true }),
            f.text(cx + 14, 112, f.t({ tr: "uç: ", en: "tip: ", de: "Spitze: " }) + f.$("At") + " mm²", { a: "start", size: 11, cls: "mut", halo: true }), f.text(240, 150, f.t({ tr: "tahta", en: "plank", de: "Brett" }), { a: "end", size: 11, cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Kuvvet çivi boyunca değişmeden iletilir: uçtaki kuvvet F = {F} N. Basınçta yalnız uç alanı kullanılır: A = {At} mm² = {At} · 10<sup>−6</sup> m².", "P = F / A = {F} / ({At} · 10<sup>−6</sup>) = {=F/At*1e6:0} Pa.", "P = {P:1} MPa. (Sık hatalar: baş alanıyla bölmek ({=F/Ah:1} MPa), mm²'yi m²'ye 10<sup>−3</sup> ile çevirmek, iki alanı toplamak.)"],
          en: ["The force is transmitted unchanged along the nail: the force at the tip is F = {F} N. Only the tip area counts: A = {At} mm² = {At} · 10<sup>−6</sup> m².", "p = F / A = {F} / ({At} · 10<sup>−6</sup>) = {=F/At*1e6:0} Pa.", "p = {P:1} MPa. (Common mistakes: dividing by the head area ({=F/Ah:1} MPa), converting mm² to m² with 10<sup>−3</sup>, adding the two areas.)"],
          de: ["Die Kraft wird unverändert durch den Nagel übertragen: An der Spitze wirkt F = {F} N. Nur die Spitzenfläche zählt: A = {At} mm² = {At} · 10<sup>−6</sup> m².", "p = F / A = {F} / ({At} · 10<sup>−6</sup>) = {=F/At*1e6:0} Pa.", "p = {P:1} MPa. (Häufige Fehler: durch die Kopffläche teilen ({=F/Ah:1} MPa), mm² mit 10<sup>−3</sup> in m² umrechnen, die Flächen addieren.)"],
        },
      },
      { // 5: türdeş silindirik beton direk; basınç = ρ g h
        vars: {
          rho: { values: [1800, 2000, 2400, 2500, 2700] }, h: { values: [1, 1.5, 2, 3, 4] }, A: { values: [400, 900, 2500] }, P: "rho * 10 * h / 1000",
          d1: "rho * h / 1000", d2: "rho * h / 10", d3: "rho * h / 200", d4: "(rho - 1000) * 10 * h / 1000", d5: "rho * 10 * h / 1000 + 101.3",
        },
        where: ["abs(P * 10 - round(P * 10)) < 0.000001", ...["P", "d1", "d2", "d3", "d4", "d5"].flatMap((a, i, arr) => arr.slice(i + 1).map((b) => `round(10 * (${a})) != round(10 * (${b}))`))],
        answer: "P", decimals: 1, unit: "kPa",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: {
          tr: "Bir şantiyede özkütlesi {rho} kg/m³ olan türdeş malzemeden, yüksekliği {h} m ve taban alanı {A} cm² olan dik silindir biçimli bir direk yatay zemine dikey olarak dikilmiştir. Direğin zemine uyguladığı basınç kaç kPa'dır? (g = 10 m/s²)",
          en: "On a building site a vertical cylindrical post of uniform material of density {rho} kg/m³, height {h} m and base area {A} cm² stands upright on level ground. What pressure does the post exert on the ground, in kPa? (g = 10 m/s²)",
          de: "Auf einer Baustelle steht ein senkrechter zylindrischer Pfosten aus homogenem Material der Dichte {rho} kg/m³, Höhe {h} m und Grundfläche {A} cm² aufrecht auf waagerechtem Boden. Welchen Druck übt der Pfosten auf den Boden aus, in kPa? (g = 10 m/s²)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 200), k = Math.min(40, 130 / v.h), h = v.h * k, w = Math.max(8, Math.sqrt(v.A) / 100 * k), cx = 190, yg = 170;
          s.add(f.rect(cx - w / 2, yg - h, w, h, "obj"), f.line(cx - w / 2, yg - h + 8, cx + w / 2, yg - h + 8, "thin"), f.ground(60, 320, yg),
            f.dimV(cx + w / 2 + 28, yg - h, yg, "h = " + f.$("h") + " m", false), f.text(cx - w / 2 - 8, yg - h / 2, "ρ = " + f.$("rho") + " kg/m³", { a: "end", size: 11, halo: true }),
            f.text(cx, yg + 22, "A = " + f.$("A") + " cm²", { size: 11, cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Dik silindirde ağırlık G = ρ V g = ρ A h g'dir ve zemine A alanıyla yüklenir: P = G / A = ρ A h g / A = ρ g h. Taban alanı sadeleşir.", "P = {rho} · 10 · {h} = {=rho*10*h:0} Pa.", "P = {P:1} kPa. (Sık hatalar: g'yi unutmak, ρ − 1000 ile çarpmak, atmosfer basıncını eklemek.)"],
          en: ["For a vertical cylinder the weight is W = ρ V g = ρ A h g, acting on the area A: p = W / A = ρ A h g / A = ρ g h. The base area cancels.", "p = {rho} · 10 · {h} = {=rho*10*h:0} Pa.", "p = {P:1} kPa. (Common mistakes: forgetting g, multiplying by ρ − 1000, adding atmospheric pressure.)"],
          de: ["Beim senkrechten Zylinder ist das Gewicht G = ρ V g = ρ A h g und wirkt auf die Fläche A: p = G / A = ρ A h g / A = ρ g h. Die Grundfläche kürzt sich.", "p = {rho} · 10 · {h} = {=rho*10*h:0} Pa.", "p = {P:1} kPa. (Häufige Fehler: g vergessen, mit ρ − 1000 rechnen, den Luftdruck addieren.)"],
        },
      },
    ],
  });

  // --- Kaldırma kuvveti -------------------------------------------------------

  QB.add({
    id: "fiz-kaldirma-yuzen",
    subject: "fizik",
    topic: "kaldirma",
    grade: 10,
    level: 2,
    vars: {
      n: { values: [3, 4, 5, 6] },
      k: { min: 1, max: "n - 1" },
      dS: { values: [0.8, 1, 1.2, 1.5] },
      dC: "dS * k / n",
    },
    where: "abs(dC * 100 - round(dC * 100)) < 0.000001",
    answer: "dC",
    decimals: 2,
    unit: "g/cm³",
    distractors: ["dS * (n - k) / n", "dS * n / k", "k / n", "dS"],
    text: {
      tr: "Eşit bölmeli türdeş bir cisim, özkütlesi {dS} g/cm³ olan sıvıda şekildeki gibi dengededir. Cismin {n} eşit bölmesinden {k} tanesi sıvının içindedir. Cismin özkütlesi kaç g/cm³'tür?",
      en: "A uniform object divided into equal sections floats in equilibrium in a liquid of density {dS} g/cm³ as shown. {k} of its {n} equal sections are below the surface. What is the density of the object in g/cm³?",
      de: "Ein homogener, in gleiche Abschnitte geteilter Körper schwimmt wie abgebildet im Gleichgewicht in einer Flüssigkeit der Dichte {dS} g/cm³. {k} seiner {n} gleichen Abschnitte befinden sich unter der Oberfläche. Wie groß ist die Dichte des Körpers in g/cm³?",
    },
    figure: (v, f) => {
      const s = f.svg(260, 190);
      const yS = 80, part = 18, w = 60, x = 100;
      const yB = yS + v.k * part;
      s.add(f.vessel(30, 30, 200, 140, 170 - yS, "liq"));
      for (let i = 0; i < v.n; i++) s.add(f.rect(x, yB - (i + 1) * part, w, part, "obj"));
      s.add(f.line(30, yS, 230, yS, "liq-edge"), f.text(36, 158, f.$("dS") + " g/cm³", { cls: "mut", a: "start", size: 11 }));
      return s;
    },
    scenarios: [
      { // 1: kabın içinde eşit bölmeli cisim (derin kap: cisim tabana değmez)
        figure: (v, f) => {
          const s = f.svg(260, 210), yS = 70, part = Math.min(18, 84 / v.n), w = 60, x = 100, yB = yS + v.k * part;
          s.add(f.vessel(30, 20, 200, 176, 196 - yS, "liq"));
          for (let i = 0; i < v.n; i++) s.add(f.rect(x, yB - (i + 1) * part, w, part, "obj"));
          s.add(f.line(30, yS, 230, yS, "liq-edge"), f.text(36, 184, f.$("dS") + " g/cm³", { cls: "mut", a: "start", size: 11 }));
          return s;
        },
      },
      { // 2: gölde dikey yüzen tahta direk (dS = 1 g/cm³, ahşap özkütlesi)
        vars: { n: { values: [4, 5, 6] }, k: { min: 2, max: "n - 1" }, dS: { values: [1] }, dC: "dS * k / n" },
        where: "abs(dC * 100 - round(dC * 100)) < 0.000001",
        distractors: ["dS * (n - k) / n", "dS * n / k", "k / n + 0.5", "dS"],
        text: {
          tr: "Bir göl iskelesinin yanında, eşit bölmelere ayrılmış türdeş bir tahta direk suda dik olarak yüzüyor. Direğin {n} eşit bölmesinden {k} tanesi göl suyunun (d = {dS} g/cm³) içindedir. Direğin yapıldığı tahtanın özkütlesi kaç g/cm³'tür?",
          en: "Beside a lake pier, a uniform wooden pole divided into equal sections floats upright in the water. {k} of its {n} equal sections are below the surface of the lake water (ρ = {dS} g/cm³). What is the density of the wood in g/cm³?",
          de: "Neben einem Seesteg schwimmt ein in gleiche Abschnitte geteilter, homogener Holzpfahl senkrecht im Wasser. {k} seiner {n} gleichen Abschnitte liegen unter der Oberfläche des Seewassers (ρ = {dS} g/cm³). Wie groß ist die Dichte des Holzes in g/cm³?",
        },
        figure: (v, f) => {
          const s = f.svg(260, 200), part = 13, ys = 90, w = 26, cx = 130;
          s.add(f.kapSivi(14, 40, 232, 140, 140 - (ys - 40), { kind: "havuz" }));
          const yb = ys + v.k * part;
          for (let i = 0; i < v.n; i++) s.add(f.cisimSekli(cx, yb - (i + 0.5) * part, w, part, "tahta"));
          s.add(f.text(24, 170, f.$("dS") + " g/cm³", { a: "start", size: 11, cls: "mut", halo: true }));
          s.add(f.text(cx + 30, 24, f.t({ tr: "tahta direk", en: "wooden pole", de: "Holzpfahl" }), { a: "start", size: 11, cls: "mut", halo: true }), f.line(cx + 28, 30, cx + 14, ys - (v.n - v.k) * part + 6, "thin"));
          return s;
        },
      },
      { // 3: sıvı ölçer çubuk (areometre): bilinmeyen sıvının özkütlesi
        vars: { n: { values: [4, 5, 6, 8] }, k: { min: 1, max: "n - 1" }, dC: { values: [0.5, 0.6, 0.75, 0.8] }, dS: "dC * n / k" },
        where: ["abs(dS * 100 - round(dS * 100)) < 0.000001", "dS >= 0.8", "dS <= 1.6"],
        answer: "dS", decimals: 2,
        distractors: ["dC * k / n", "dC * (n - k) / n", "dC * n / (n - k)", "n / k"],
        text: {
          tr: "Özkütlesi {dC} g/cm³ olan, eşit bölmeli türdeş bir plastik çubuk, özkütlesi bilinmeyen bir X sıvısında dik olarak yüzüyor ve {n} eşit bölmesinden {k} tanesi sıvının içinde kalıyor. X sıvısının özkütlesi kaç g/cm³'tür?",
          en: "A uniform plastic rod of density {dC} g/cm³, divided into equal sections, floats upright in a liquid X of unknown density, with {k} of its {n} equal sections below the surface. What is the density of liquid X in g/cm³?",
          de: "Ein homogener Kunststoffstab der Dichte {dC} g/cm³, in gleiche Abschnitte geteilt, schwimmt senkrecht in einer Flüssigkeit X unbekannter Dichte; {k} seiner {n} gleichen Abschnitte liegen unter der Oberfläche. Wie groß ist die Dichte der Flüssigkeit X in g/cm³?",
        },
        steps: {
          tr: ["Çubuk yüzdüğü için kaldırma kuvveti ağırlığa eşittir: V<sub>batan</sub> · d<sub>X</sub> · g = V · d<sub>çubuk</sub> · g.", "V<sub>batan</sub> / V = {k} / {n} olduğundan d<sub>X</sub> = d<sub>çubuk</sub> · V / V<sub>batan</sub> = {dC} · {n} / {k}.", "d<sub>X</sub> = {dS:2} g/cm³. (Sık hata: oranı ters yazıp {dC} · {k} / {n} bulmak.)"],
          en: ["The rod floats, so the buoyant force equals its weight: V<sub>sub</sub> · ρ<sub>X</sub> · g = V · ρ<sub>rod</sub> · g.", "Since V<sub>sub</sub> / V = {k} / {n}, ρ<sub>X</sub> = ρ<sub>rod</sub> · V / V<sub>sub</sub> = {dC} · {n} / {k}.", "ρ<sub>X</sub> = {dS:2} g/cm³. (Common mistake: inverting the ratio and getting {dC} · {k} / {n}.)"],
          de: ["Der Stab schwimmt, also ist die Auftriebskraft gleich der Gewichtskraft: V<sub>ein</sub> · ρ<sub>X</sub> · g = V · ρ<sub>Stab</sub> · g.", "Mit V<sub>ein</sub> / V = {k} / {n} folgt ρ<sub>X</sub> = ρ<sub>Stab</sub> · V / V<sub>ein</sub> = {dC} · {n} / {k}.", "ρ<sub>X</sub> = {dS:2} g/cm³. (Häufiger Fehler: das Verhältnis umdrehen und {dC} · {k} / {n} erhalten.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 200), part = 12, ys = 70, w = 22, cx = 100;
          s.add(f.kapSivi(40, 36, 120, 150, 150 - (ys - 36), { kind: "beher" }));
          const yb = ys + v.k * part;
          for (let i = 0; i < v.n; i++) s.add(f.cisimSekli(cx, yb - (i + 0.5) * part, w, part, "blok"));
          s.add(f.text(168, 150, "X", { a: "start", size: 14, halo: true }), f.text(168, ys - 10, f.t({ tr: "çubuk", en: "rod", de: "Stab" }), { a: "start", size: 11, cls: "mut", halo: true }),
            f.text(200, 100, f.$("dC") + " g/cm³", { a: "start", size: 11, cls: "mut", halo: true }), f.line(198, 100, cx + 12, ys + 10, "thin"));
          return s;
        },
      },
      { // 4: iki sıvı katmanı (yağ üstte, su altta): askıda kalan bölmeli blok
        vars: { n: { values: [4, 5, 6, 8] }, a: { min: 1, max: "n - 1" }, b: "n - a", dy: { values: [0.8, 0.9] }, dC: "(a * 1 + b * dy) / n" },
        where: "abs(dC * 100 - round(dC * 100)) < 0.000001",
        distractors: ["(1 + dy) / 2", "a / n", "b * dy / n", "(a * dy + b) / n"],
        text: {
          tr: "Bir kapta özkütlesi 1 g/cm³ olan su ile onun üstünde özkütlesi {dy} g/cm³ olan yağ katmanı bulunuyor. Eşit bölmeli türdeş bir blok, tamamen sıvıların içinde askıda kalıyor; bloğun {n} eşit bölmesinden {a} tanesi suda, {b} tanesi yağdadır. Bloğun özkütlesi kaç g/cm³'tür?",
          en: "A container holds water (1 g/cm³) with a layer of oil of density {dy} g/cm³ on top of it. A uniform block divided into equal sections hangs completely inside the liquids; {a} of its {n} equal sections are in the water and {b} are in the oil. What is the density of the block in g/cm³?",
          de: "In einem Gefäß befindet sich Wasser (1 g/cm³) mit einer Ölschicht der Dichte {dy} g/cm³ darüber. Ein homogener Block, in gleiche Abschnitte geteilt, schwebt vollständig in den Flüssigkeiten; {a} seiner {n} gleichen Abschnitte liegen im Wasser, {b} im Öl. Wie groß ist die Dichte des Blocks in g/cm³?",
        },
        steps: {
          tr: ["Blok askıda olduğu için kaldırma kuvveti ağırlığa eşittir; kaldırma kuvvetini iki sıvı birlikte oluşturur: V<sub>su</sub> · d<sub>su</sub> · g + V<sub>yağ</sub> · d<sub>yağ</sub> · g = V · d<sub>blok</sub> · g.", "Hacim oranları bölme sayısıdır: d<sub>blok</sub> = ({a} · 1 + {b} · {dy}) / {n}.", "d<sub>blok</sub> = {dC:2} g/cm³. (Sık hata: iki özkütlenin düz ortalamasını almak.)"],
          en: ["The block is suspended, so the buoyant force equals its weight; both liquids contribute: V<sub>w</sub> · ρ<sub>w</sub> · g + V<sub>oil</sub> · ρ<sub>oil</sub> · g = V · ρ<sub>block</sub> · g.", "The volume fractions are the section counts: ρ<sub>block</sub> = ({a} · 1 + {b} · {dy}) / {n}.", "ρ<sub>block</sub> = {dC:2} g/cm³. (Common mistake: simply averaging the two densities.)"],
          de: ["Der Block schwebt, also ist die Auftriebskraft gleich der Gewichtskraft; beide Flüssigkeiten tragen bei: V<sub>W</sub> · ρ<sub>W</sub> · g + V<sub>Öl</sub> · ρ<sub>Öl</sub> · g = V · ρ<sub>Block</sub> · g.", "Die Volumenanteile sind die Abschnittszahlen: ρ<sub>Block</sub> = ({a} · 1 + {b} · {dy}) / {n}.", "ρ<sub>Block</sub> = {dC:2} g/cm³. (Häufiger Fehler: einfach den Mittelwert beider Dichten nehmen.)"],
        },
        figure: (v, f) => {
          const s = f.svg(260, 210), part = Math.min(18, 104 / v.n), gap = 18, hw = v.a * part + gap, ho = v.b * part + 14, x0 = 50, cx = 105;
          s.add(f.kapSivi(x0, 190 - hw - ho - 8, 130, hw + ho + 8, hw, { kind: "beher", cls: "liq", cls2: "liq2", lh2: ho + 8 }));
          const yb = 190 - gap;
          for (let i = 0; i < v.n; i++) s.add(f.cisimSekli(cx, yb - (i + 0.5) * part, 36, part, "blok"));
          s.add(f.text(188, 190 - hw / 2, f.t({ tr: "su", en: "water", de: "Wasser" }), { a: "start", size: 11, cls: "mut" }), f.text(188, 190 - hw - ho / 2 - 4, f.t({ tr: "yağ", en: "oil", de: "Öl" }) + " " + f.$("dy"), { a: "start", size: 11, cls: "mut" }));
          return s;
        },
      },
      { // 5: tatlı sudan tuzlu suya geçiş: kaç bölme dışarıda kalır
        vars: { n: { values: [6, 8, 10, 12] }, k: { min: 3, max: "n - 1" }, d2: { values: [1.2, 1.25, 1.5] }, ks: "k / d2", out: "n - ks" },
        where: ["abs(ks - round(ks)) < 0.000001", "ks >= 1", "out >= 2"],
        answer: "out", decimals: 0, unit: { tr: "bölme", en: "sections", de: "Abschnitte" },
        distractors: ["n - k", "ks", "n - k * (2 - d2)", "k"],
        text: {
          tr: "Eşit bölmeli türdeş bir cisim, tatlı suda (d = 1 g/cm³) {n} eşit bölmesinden {k} tanesi suyun içinde kalacak biçimde yüzüyor. Cisim, özkütlesi {d2} g/cm³ olan tuzlu suya alınıp yüzdürülürse bölmelerinden kaç tanesi tuzlu suyun dışında kalır?",
          en: "A uniform object divided into equal sections floats in fresh water (ρ = 1 g/cm³) with {k} of its {n} equal sections below the surface. The object is moved into salt water of density {d2} g/cm³ and floated there. How many of its sections are then above the salt water?",
          de: "Ein homogener, in gleiche Abschnitte geteilter Körper schwimmt in Süßwasser (ρ = 1 g/cm³) so, dass {k} seiner {n} gleichen Abschnitte unter der Oberfläche liegen. Er wird in Salzwasser der Dichte {d2} g/cm³ gebracht und dort schwimmen gelassen. Wie viele seiner Abschnitte ragen dann aus dem Salzwasser heraus?",
        },
        steps: {
          tr: ["Her iki sıvıda da yüzdüğü için kaldırma kuvveti aynı ağırlığa eşittir: V<sub>1</sub> · 1 = V<sub>2</sub> · d<sub>tuzlu</sub> (batan hacimler bölme sayısıyla orantılı).", "Tuzlu suda batan bölme: {k} · 1 / {d2} = {ks} bölme.", "Dışarıda kalan: {n} − {ks} = {out} bölme. (Sık hata: batan bölme sayısını {k} sanmak.)"],
          en: ["It floats in both liquids, so the buoyant force equals the same weight: V<sub>1</sub> · 1 = V<sub>2</sub> · ρ<sub>salt</sub> (submerged volumes are proportional to the section counts).", "Submerged sections in salt water: {k} · 1 / {d2} = {ks} sections.", "Sections above: {n} − {ks} = {out}. (Common mistake: assuming {k} sections stay submerged.)"],
          de: ["Er schwimmt in beiden Flüssigkeiten, also ist die Auftriebskraft jeweils gleich derselben Gewichtskraft: V<sub>1</sub> · 1 = V<sub>2</sub> · ρ<sub>Salz</sub> (die eingetauchten Volumina sind den Abschnittszahlen proportional).", "Eingetauchte Abschnitte im Salzwasser: {k} · 1 / {d2} = {ks} Abschnitte.", "Herausragend: {n} − {ks} = {out} Abschnitte. (Häufiger Fehler: anzunehmen, dass weiterhin {k} Abschnitte eintauchen.)"],
        },
        figure: (v, f) => {
          const s = f.svg(300, 214), part = Math.min(15, 60 / v.n), x = 14, w = 110, ys = 100;
          s.add(f.kapSivi(x, 60, w, 120, 180 - ys, { kind: "beher" }), f.kapSivi(170, 60, w, 120, 180 - ys, { kind: "beher", cls: "liq3" }));
          const yb = ys + v.k * part;
          for (let i = 0; i < v.n; i++) s.add(f.cisimSekli(x + w / 2, yb - (i + 0.5) * part, 34, part, "blok"));
          s.add(f.text(x + w / 2, 198, f.t({ tr: "tatlı su 1 g/cm³", en: "fresh water 1 g/cm³", de: "Süßwasser 1 g/cm³" }), { size: 11, cls: "mut" }),
            f.text(225, 198, f.t({ tr: "tuzlu su", en: "salt water", de: "Salzwasser" }) + " " + f.$("d2") + " g/cm³", { size: 11, cls: "mut" }), f.arrow(130, 120, 166, 120, "acc"));
          return s;
        },
      },
    ],
  });

  QB.add({
    id: "fiz-kaldirma-dinamometre",
    subject: "fizik",
    topic: "kaldirma",
    grade: 10,
    level: 3,
    vars: {
      Fk: { min: 2, max: 10 },
      dC: { values: [2, 2.5, 3, 4, 5] },
      G1: "Fk * dC",
      G2: "G1 - Fk",
    },
    where: "G1 == round(G1)",
    answer: "dC",
    decimals: 1,
    unit: "g/cm³",
    distractors: ["G2 / Fk", "G1 / G2", "Fk / G1 * 10", "dC + 1"],
    text: {
      tr: "Bir cisim havada dinamometreye asıldığında dinamometre {G1} N, cisim tamamen suya batırıldığında ise {G2} N gösteriyor. Cismin özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
      en: "When an object hangs from a spring scale in air, the scale reads {G1} N; when the object is fully submerged in water, it reads {G2} N. What is the density of the object in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
      de: "Hängt ein Körper an einem Kraftmesser in Luft, zeigt dieser {G1} N an; taucht der Körper vollständig in Wasser ein, zeigt er {G2} N an. Wie groß ist die Dichte des Körpers in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
    },
    figure: (v, f) => {
      const s = f.svg(320, 210);
      const meter = (x, reading) => f.line(x, 10, x, 22) + f.rect(x - 14, 22, 28, 54, "obj", 4) +
        f.line(x - 6, 32, x + 6, 32, "thin") + f.line(x - 6, 44, x + 6, 44, "thin") + f.line(x - 6, 56, x + 6, 56, "thin") +
        f.text(x + 22, 49, reading + " N", { a: "start" }) + f.line(x, 76, x, 104);
      s.add(f.line(20, 10, 300, 10), meter(80, f.$("G1")), f.rect(62, 104, 36, 32, "obj"));
      s.add(f.vessel(170, 90, 110, 110, 92, "liq"), meter(225, f.$("G2")), f.line(225, 104, 225, 140), f.rect(207, 140, 36, 32, "obj"));
      s.add(f.text(80, 160, f.t({ tr: "havada", en: "in air", de: "in Luft" }), { cls: "mut" }),
        f.text(225, 192, f.t({ tr: "suda", en: "in water", de: "in Wasser" }), { cls: "mut" }));
      return s;
    },
    scenarios: [
      {}, // 1: cisim havada ve suda (ana şekil)
      { // 2: yarısı suya batırılmış cisim
        vars: { Fk: { min: 2, max: 10 }, dC: { values: [2, 2.5, 3, 4, 5] }, G1: "Fk * dC", G2: "G1 - Fk / 2" },
        where: ["G1 == round(G1)", "G2 == round(G2 * 2) / 2"],
        distractors: ["G2 / Fk", "G1 / (G1 - G2)", "G1 / (2 * G2)", "dC + 1"],
        text: {
          tr: "Türdeş, silindir biçimli bir metal cisim havada dinamometreye asıldığında dinamometre {G1} N gösteriyor. Cisim yarı yüksekliğine kadar suya daldırıldığında dinamometre {G2} N gösteriyor. Cismin özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
          en: "A uniform cylindrical metal object hung from a spring scale in air makes the scale read {G1} N. When the object is lowered into water up to half of its height, the scale reads {G2} N. What is the density of the object in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
          de: "Hängt ein homogener zylinderförmiger Metallkörper in Luft an einem Kraftmesser, zeigt dieser {G1} N an. Wird der Körper bis zur halben Höhe in Wasser getaucht, zeigt er {G2} N an. Wie groß ist die Dichte des Körpers in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        },
        steps: {
          tr: ["Yarısı batık olduğu için kaldırma kuvveti, hacmin yarısının yerini aldığı suyun ağırlığıdır: F<sub>k</sub> = {G1} − {G2} = {=G1-G2:1} N.", "Tamamı batsaydı kaldırma kuvveti iki katı olurdu: F<sub>tam</sub> = {=2*(G1-G2):1} N = V · d<sub>su</sub> · g.", "d<sub>cisim</sub> = G / F<sub>tam</sub> · d<sub>su</sub> = {G1} / {=2*(G1-G2):1} = {dC:1} g/cm³. (Sık hata: kaldırma kuvvetini tam batık sanmak.)"],
          en: ["Only half is submerged, so the buoyant force is the weight of the water displaced by half the volume: F<sub>b</sub> = {G1} − {G2} = {=G1-G2:1} N.", "Fully submerged it would be twice as large: F<sub>full</sub> = {=2*(G1-G2):1} N = V · ρ<sub>water</sub> · g.", "ρ<sub>object</sub> = W / F<sub>full</sub> · ρ<sub>water</sub> = {G1} / {=2*(G1-G2):1} = {dC:1} g/cm³. (Common mistake: treating the force as if fully submerged.)"],
          de: ["Nur die Hälfte ist eingetaucht, die Auftriebskraft ist also die Gewichtskraft des von der halben Körperhälfte verdrängten Wassers: F<sub>A</sub> = {G1} − {G2} = {=G1-G2:1} N.", "Vollständig eingetaucht wäre sie doppelt so groß: F<sub>voll</sub> = {=2*(G1-G2):1} N = V · ρ<sub>W</sub> · g.", "ρ<sub>K</sub> = F<sub>G</sub> / F<sub>voll</sub> · ρ<sub>W</sub> = {G1} / {=2*(G1-G2):1} = {dC:1} g/cm³. (Häufiger Fehler: so rechnen, als wäre der Körper ganz eingetaucht.)"],
        },
        figure: (v, f) => {
          const s = f.svg(320, 214);
          s.add(f.line(20, 10, 300, 10), f.dinamometre(80, 10, f.$("G1") + " N", { uz: 30 }), f.cisimSekli(80, 120, 30, 40, "silindir"), f.text(80, 192, f.t({ tr: "havada", en: "in air", de: "in Luft" }), { size: 12, cls: "mut" }));
          s.add(f.kapSivi(170, 100, 110, 98, 80, {}), f.dinamometre(225, 10, f.$("G2") + " N", { uz: 28 }), f.cisimSekli(225, 118, 30, 40, "silindir"));
          s.add(f.line(171, 118, 279, 118, "liq-edge"), f.text(225, 208, f.t({ tr: "yarısı suda", en: "half in water", de: "halb im Wasser" }), { size: 12, cls: "mut" }));
          return s;
        },
      },
      { // 3: taşırma kabı: taşan suyun hacminden özkütle
        vars: { dC: { values: [2.5, 4, 5, 8] }, Vt: { values: [50, 100, 150, 200] }, G1: "dC * Vt / 100" },
        where: "G1 == round(G1 * 2) / 2",
        decimals: 1,
        distractors: ["G1 * 100 / (Vt * 10)", "Vt / (G1 * 100)", "dC + 1", "G1 * 10 / Vt"],
        text: {
          tr: "Ağırlığı havada dinamometreyle {G1} N ölçülen türdeş bir cisim, ağzına kadar su dolu taşırma kabına tamamen daldırılıyor. Taşan suyun hacmi {Vt} cm³ olarak ölçülüyor. Cismin özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)",
          en: "A uniform object whose weight in air is measured as {G1} N with a spring scale is completely lowered into an overflow can filled with water to the brim. The volume of the water that overflows is measured as {Vt} cm³. What is the density of the object in g/cm³? (ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²)",
          de: "Ein homogener Körper, dessen Gewichtskraft in Luft mit dem Kraftmesser zu {G1} N gemessen wurde, wird vollständig in ein bis zum Rand mit Wasser gefülltes Überlaufgefäß getaucht. Das übergelaufene Wasser hat ein Volumen von {Vt} cm³. Wie groß ist die Dichte des Körpers in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)",
        },
        steps: {
          tr: ["Cisim tamamen battığı için hacmi, taşan suyun hacmine eşittir: V = {Vt} cm³.", "Cismin kütlesi: m = G / g = {G1} / 10 = {=G1/10:2} kg = {=G1*100:0} g.", "d = m / V = {=G1*100:0} / {Vt} = {dC:1} g/cm³. (Sık hata: N ile g'ı karıştırmak.)"],
          en: ["The object is fully submerged, so its volume equals the volume of the overflowed water: V = {Vt} cm³.", "Its mass: m = W / g = {G1} / 10 = {=G1/10:2} kg = {=G1*100:0} g.", "ρ = m / V = {=G1*100:0} / {Vt} = {dC:1} g/cm³. (Common mistake: mixing up N and g.)"],
          de: ["Der Körper ist vollständig eingetaucht, sein Volumen ist also gleich dem Volumen des übergelaufenen Wassers: V = {Vt} cm³.", "Seine Masse: m = F<sub>G</sub> / g = {G1} / 10 = {=G1/10:2} kg = {=G1*100:0} g.", "ρ = m / V = {=G1*100:0} / {Vt} = {dC:1} g/cm³. (Häufiger Fehler: N und g verwechseln.)"],
        },
        figure: (v, f) => {
          const s = f.svg(320, 214);
          s.add(f.line(20, 10, 300, 10), f.dinamometre(70, 10, f.$("G1") + " N", { uz: 30 }), f.cisimSekli(70, 118, 30, 36, "tas"), f.text(70, 192, f.t({ tr: "havada", en: "in air", de: "in Luft" }), { size: 12, cls: "mut" }));
          s.add(f.tasmaKabi(140, 110, 80, 80, { damla: true }), f.dinamometre(180, 10, "", { uz: 60 }), f.cisimSekli(180, 132 + 20, 30, 36, "tas"));
          s.add(f.kapSivi(250, 150, 44, 40, 14, { kind: "tup" }), f.text(272, 138, f.$("Vt") + " cm³", { size: 12, halo: true }), f.text(180, 208, f.t({ tr: "taşırma kabı", en: "overflow can", de: "Überlaufgefäß" }), { size: 12, cls: "mut" }));
          return s;
        },
      },
      { // 4: ters soru: sudaki okumadan havadaki ağırlık
        vars: { Fk: { min: 2, max: 10 }, dC: { values: [2, 2.5, 3, 4, 5] }, G2: "Fk * (dC - 1)", G1: "Fk * dC" },
        where: "G2 == round(G2 * 2) / 2",
        answer: "G1", decimals: 1, unit: "N",
        distractors: ["G2 * dC", "G2 / dC", "G2 + 1", "G2 * (dC - 1)"],
        text: {
          tr: "Özkütlesi {dC} g/cm³ olan türdeş bir cisim, dinamometreye asılıp tamamen suya daldırıldığında dinamometre {G2} N gösteriyor. Aynı cisim havada dinamometreye asılırsa dinamometre kaç N gösterir? (d<sub>su</sub> = 1 g/cm³)",
          en: "A uniform object of density {dC} g/cm³ hangs from a spring scale completely submerged in water, and the scale reads {G2} N. What would the scale read in N if the same object hung in air? (ρ<sub>water</sub> = 1 g/cm³)",
          de: "Ein homogener Körper der Dichte {dC} g/cm³ hängt vollständig in Wasser getaucht an einem Kraftmesser, der {G2} N anzeigt. Wie viel N würde der Kraftmesser anzeigen, wenn derselbe Körper in Luft hinge? (ρ<sub>Wasser</sub> = 1 g/cm³)",
        },
        steps: {
          tr: ["Suda dinamometre, ağırlık ile kaldırma kuvvetinin farkını gösterir: G − F<sub>k</sub> = {G2} N.", "Tamamen batık cisimde G / F<sub>k</sub> = d<sub>cisim</sub> / d<sub>su</sub> = {dC} → F<sub>k</sub> = G / {dC}.", "G − G / {dC} = {G2} → G = {G2} · {dC} / ({dC} − 1) = {G1:1} N. (Sık hata: {G2} değerini ağırlık sanmak.)"],
          en: ["In water the scale shows the difference between weight and buoyant force: W − F<sub>b</sub> = {G2} N.", "For a fully submerged object W / F<sub>b</sub> = ρ<sub>object</sub> / ρ<sub>water</sub> = {dC} → F<sub>b</sub> = W / {dC}.", "W − W / {dC} = {G2} → W = {G2} · {dC} / ({dC} − 1) = {G1:1} N. (Common mistake: taking {G2} as the weight.)"],
          de: ["In Wasser zeigt der Kraftmesser die Differenz aus Gewichts- und Auftriebskraft: F<sub>G</sub> − F<sub>A</sub> = {G2} N.", "Beim vollständig eingetauchten Körper gilt F<sub>G</sub> / F<sub>A</sub> = ρ<sub>K</sub> / ρ<sub>W</sub> = {dC} → F<sub>A</sub> = F<sub>G</sub> / {dC}.", "F<sub>G</sub> − F<sub>G</sub> / {dC} = {G2} → F<sub>G</sub> = {G2} · {dC} / ({dC} − 1) = {G1:1} N. (Häufiger Fehler: {G2} für die Gewichtskraft halten.)"],
        },
        figure: (v, f) => {
          const s = f.svg(320, 214);
          s.add(f.line(20, 10, 300, 10), f.dinamometre(80, 10, "? N", { uz: 30 }), f.cisimSekli(80, 100 + 18, 36, 32, "tas"), f.text(80, 192, f.t({ tr: "havada", en: "in air", de: "in Luft" }), { size: 12, cls: "mut" }));
          s.add(f.kapSivi(170, 90, 110, 100, 84, {}), f.dinamometre(225, 10, f.$("G2") + " N", { uz: 60 }), f.cisimSekli(225, 146, 36, 32, "tas"), f.text(225, 204, f.t({ tr: "suda", en: "in water", de: "in Wasser" }), { size: 12, cls: "mut" }));
          s.add(f.text(80, 150, f.$("dC") + " g/cm³", { size: 11, cls: "mut", halo: true }));
          return s;
        },
      },
      { // 5: terazideki su kabı: dinamometre ile daldırılan cisim terazi okumasını artırır
        vars: { Fk: { min: 2, max: 10 }, dC: { values: [2, 2.5, 3, 4, 5] }, G1: "Fk * dC", G2: "G1 - Fk", dm: "Fk * 100" },
        where: "G1 == round(G1)",
        answer: "dm", decimals: 0, unit: "g",
        distractors: ["G1 * 100", "G2 * 100", "Fk * 10", "(G1 + G2) * 100"],
        text: {
          tr: "Su dolu bir kap terazinin üzerindedir. Dinamometreye asılı bir cisim havada {G1} N gösteriyor. Cisim, kabın tabanına ve yanlarına değmeden tamamen suya daldırıldığında dinamometre {G2} N gösteriyor. Su kaptan taşmadığına göre terazinin okuması kaç g artar? (g = 10 m/s²)",
          en: "A container full of water sits on a scale. A spring scale holding an object reads {G1} N in air. When the object is completely lowered into the water without touching the bottom or the sides, the spring scale reads {G2} N. The water does not overflow. By how many g does the reading of the scale increase? (g = 10 m/s²)",
          de: "Ein mit Wasser gefülltes Gefäß steht auf einer Waage. Ein am Kraftmesser hängender Körper zeigt in Luft {G1} N an. Wird der Körper vollständig ins Wasser getaucht, ohne Boden oder Wand zu berühren, zeigt der Kraftmesser {G2} N an. Das Wasser läuft nicht über. Um wie viel g steigt die Anzeige der Waage? (g = 10 m/s²)",
        },
        steps: {
          tr: ["Kaldırma kuvveti dinamometredeki azalmadır: F<sub>k</sub> = {G1} − {G2} = {Fk} N.", "Cisim suya, suda ise cisme F<sub>k</sub> büyüklüğünde tepki kuvveti uygular; bu kuvvet kaba ve teraziye iletilir: terazideki artış F<sub>k</sub> kadardır.", "Δm = F<sub>k</sub> / g = {Fk} / 10 = {=Fk/10:2} kg = {dm} g. (Sık hata: cismin ağırlığını eklemek.)"],
          en: ["The buoyant force is the decrease in the spring-scale reading: F<sub>b</sub> = {G1} − {G2} = {Fk} N.", "The water pushes up on the object with F<sub>b</sub>, so the object pushes down on the water with F<sub>b</sub> (Newton's third law); this is passed on to the container and the scale: the increase equals F<sub>b</sub>.", "Δm = F<sub>b</sub> / g = {Fk} / 10 = {=Fk/10:2} kg = {dm} g. (Common mistake: adding the object's weight.)"],
          de: ["Die Auftriebskraft ist die Abnahme der Kraftmesseranzeige: F<sub>A</sub> = {G1} − {G2} = {Fk} N.", "Das Wasser drückt mit F<sub>A</sub> nach oben auf den Körper, der Körper nach dem dritten Newtonschen Gesetz mit F<sub>A</sub> nach unten aufs Wasser; das überträgt sich auf Gefäß und Waage: die Zunahme entspricht F<sub>A</sub>.", "Δm = F<sub>A</sub> / g = {Fk} / 10 = {=Fk/10:2} kg = {dm} g. (Häufiger Fehler: das Gewicht des Körpers addieren.)"],
        },
        figure: (v, f) => {
          const s = f.svg(320, 214);
          s.add(f.line(80, 10, 240, 10), f.dinamometre(120, 10, f.$("G2") + " N", { uz: 50 }), f.kapSivi(70, 90, 100, 76, 56, {}), f.cisimSekli(120, 100 + 40, 30, 34, "tas"));
          s.add(f.rect(50, 166, 140, 20, "obj", 3), f.rect(120, 170, 44, 12, "ghost", 2), f.text(142, 176, "m", { size: 11, halo: true }), f.text(210, 176, f.t({ tr: "terazi", en: "scale", de: "Waage" }), { a: "start", size: 12, cls: "mut" }));
          s.add(f.text(250, 40, f.t({ tr: "havada: ", en: "in air: ", de: "in Luft: " }) + f.$("G1") + " N", { a: "end", size: 12, cls: "mut" }));
          return s;
        },
      },
    ],
  });

  QB.add({
    id: "fiz-kaldirma-yargi",
    subject: "fizik",
    topic: "kaldirma",
    grade: 10,
    level: 3,
    vars: {
      dS: { values: [0.8, 1, 1.25] },
      dK: { values: [0.5, 0.8, 1, 1.25, 2] },
      dL: { values: [0.8, 1, 1.25, 2] },
      dM: { values: [0.5, 0.8, 1, 1.25, 2.5] },
    },
    statements: [
      {
        text: {
          tr: "K cismi sıvıda yüzer.",
          en: "Object K floats on the liquid.",
          de: "Körper K schwimmt auf der Flüssigkeit.",
        },
        truth: "dK < dS",
      },
      {
        text: {
          tr: "L cismi sıvının içinde askıda kalır.",
          en: "Object L stays suspended inside the liquid.",
          de: "Körper L schwebt in der Flüssigkeit.",
        },
        truth: "dL == dS",
      },
      {
        text: {
          tr: "M cismine etki eden kaldırma kuvveti, M'nin ağırlığına eşittir.",
          en: "The buoyant force on M equals the weight of M.",
          de: "Die Auftriebskraft auf M ist gleich der Gewichtskraft von M.",
        },
        truth: "dM <= dS",
      },
    ],
    text: {
      tr: "Özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³ olan türdeş K, L, M cisimleri, özkütlesi {dS} g/cm³ olan sıvının bulunduğu derin bir kaba bırakılıyor. Buna göre,",
      en: "Uniform objects K, L and M with densities {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³ are released into a deep container of liquid with density {dS} g/cm³.",
      de: "Die homogenen Körper K, L und M mit den Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³ werden in ein tiefes Gefäß mit einer Flüssigkeit der Dichte {dS} g/cm³ gegeben.",
    },
    scenarios: [
      {}, // 1: farklı özkütleli cisimler tek sıvıda: yüzme/askıda kalma
      { // 2: eşit hacimli toplar: kaldırma kuvvetleri karşılaştırması
        vars: { dS: { values: [0.8, 1, 1.2] }, dK: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, dL: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, dM: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] } },
        where: "dK != dL or dL != dM",
        statements: [
          { text: { tr: "K topuna etki eden kaldırma kuvveti, K'nin ağırlığına eşittir.", en: "The buoyant force on ball K equals the weight of K.", de: "Die Auftriebskraft auf den Ball K ist gleich der Gewichtskraft von K." }, truth: "dK <= dS" },
          { text: { tr: "L topuna etki eden kaldırma kuvveti, M topuna etki edenden büyüktür.", en: "The buoyant force on ball L is greater than that on ball M.", de: "Die Auftriebskraft auf den Ball L ist größer als die auf den Ball M." }, truth: "min(dL, dS) > min(dM, dS)" },
          { text: { tr: "K ve L toplarına etki eden kaldırma kuvvetleri eşittir.", en: "The buoyant forces on balls K and L are equal.", de: "Die Auftriebskräfte auf die Bälle K und L sind gleich." }, truth: "min(dK, dS) == min(dL, dS)" },
        ],
        text: {
          tr: "Hacimleri eşit ve türdeş K, L, M toplarının özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³ ve {dM} g/cm³'tür. Toplar, özkütlesi {dS} g/cm³ olan sıvıyla dolu derin bir havuza bırakılıp dengeye gelmeleri bekleniyor. Buna göre,",
          en: "Uniform balls K, L and M of equal volume have densities of {dK} g/cm³, {dL} g/cm³ and {dM} g/cm³. They are released into a deep pool filled with a liquid of density {dS} g/cm³ and allowed to come to rest. Accordingly,",
          de: "Die homogenen Bälle K, L und M gleichen Volumens haben die Dichten {dK} g/cm³, {dL} g/cm³ und {dM} g/cm³. Sie werden in ein tiefes, mit einer Flüssigkeit der Dichte {dS} g/cm³ gefülltes Becken gegeben und kommen zur Ruhe. Demnach gilt:",
        },
        steps: {
          tr: ["Kural: yüzen ya da askıda kalan topta F<sub>k</sub> = ağırlık = V · d<sub>top</sub> · g; batan topta F<sub>k</sub> = V · d<sub>sıvı</sub> · g. Hacimler eşit olduğundan F<sub>k</sub>, min(d<sub>top</sub>, d<sub>sıvı</sub>) ile orantılıdır.", "I. yargı: d<sub>K</sub> = {dK}, d<sub>sıvı</sub> = {dS}. {if:dK <= dS|K yüzer ya da askıda kalır, F<sub>k</sub> = G; yargı doğrudur.|K batar, F<sub>k</sub> < G; yargı yanlıştır.}", "II. yargı: min(d<sub>L</sub>, d<sub>sıvı</sub>) = {=min(dL,dS)}, min(d<sub>M</sub>, d<sub>sıvı</sub>) = {=min(dM,dS)}. {if:min(dL, dS) > min(dM, dS)|L'ye etki eden kuvvet daha büyüktür; yargı doğrudur.|L'ye etki eden kuvvet daha büyük değildir; yargı yanlıştır.}", "III. yargı: min(d<sub>K</sub>, d<sub>sıvı</sub>) = {=min(dK,dS)}, min(d<sub>L</sub>, d<sub>sıvı</sub>) = {=min(dL,dS)}. {if:min(dK, dS) == min(dL, dS)|Kuvvetler eşittir; yargı doğrudur.|Kuvvetler eşit değildir; yargı yanlıştır.}"],
          en: ["Rule: for a floating or suspended ball F<sub>b</sub> = weight = V · ρ<sub>ball</sub> · g; for a sunk ball F<sub>b</sub> = V · ρ<sub>liquid</sub> · g. With equal volumes F<sub>b</sub> is proportional to min(ρ<sub>ball</sub>, ρ<sub>liquid</sub>).", "Statement I: ρ<sub>K</sub> = {dK}, ρ<sub>liquid</sub> = {dS}. {if:dK <= dS|K floats or is suspended, F<sub>b</sub> = W; the statement is true.|K sinks, F<sub>b</sub> < W; the statement is false.}", "Statement II: min(ρ<sub>L</sub>, ρ<sub>liquid</sub>) = {=min(dL,dS)}, min(ρ<sub>M</sub>, ρ<sub>liquid</sub>) = {=min(dM,dS)}. {if:min(dL, dS) > min(dM, dS)|The force on L is larger; the statement is true.|The force on L is not larger; the statement is false.}", "Statement III: min(ρ<sub>K</sub>, ρ<sub>liquid</sub>) = {=min(dK,dS)}, min(ρ<sub>L</sub>, ρ<sub>liquid</sub>) = {=min(dL,dS)}. {if:min(dK, dS) == min(dL, dS)|The forces are equal; the statement is true.|The forces are not equal; the statement is false.}"],
          de: ["Regel: Beim schwimmenden oder schwebenden Ball ist F<sub>A</sub> = Gewichtskraft = V · ρ<sub>Ball</sub> · g; beim gesunkenen F<sub>A</sub> = V · ρ<sub>Fl</sub> · g. Bei gleichen Volumina ist F<sub>A</sub> proportional zu min(ρ<sub>Ball</sub>, ρ<sub>Fl</sub>).", "Aussage I: ρ<sub>K</sub> = {dK}, ρ<sub>Fl</sub> = {dS}. {if:dK <= dS|K schwimmt oder schwebt, F<sub>A</sub> = F<sub>G</sub>; die Aussage ist richtig.|K sinkt, F<sub>A</sub> < F<sub>G</sub>; die Aussage ist falsch.}", "Aussage II: min(ρ<sub>L</sub>, ρ<sub>Fl</sub>) = {=min(dL,dS)}, min(ρ<sub>M</sub>, ρ<sub>Fl</sub>) = {=min(dM,dS)}. {if:min(dL, dS) > min(dM, dS)|Die Kraft auf L ist größer; die Aussage ist richtig.|Die Kraft auf L ist nicht größer; die Aussage ist falsch.}", "Aussage III: min(ρ<sub>K</sub>, ρ<sub>Fl</sub>) = {=min(dK,dS)}, min(ρ<sub>L</sub>, ρ<sub>Fl</sub>) = {=min(dL,dS)}. {if:min(dK, dS) == min(dL, dS)|Die Kräfte sind gleich; die Aussage ist richtig.|Die Kräfte sind nicht gleich; die Aussage ist falsch.}"],
        },
      },
      { // 3: aynı cisim üç sıvıda dinamometre okumaları
        vars: { dc: { values: [2, 2.5, 3, 4] }, dX: { values: [0.8, 1, 1.2, 1.5] }, dY: { values: [0.8, 1, 1.2, 1.5] }, dZ: { values: [0.8, 1, 1.2, 1.5] } },
        where: ["dX != dZ or dY != dZ", "dX < 1.5 or dY < 1.5 or dZ < 1.5"],
        statements: [
          { text: { tr: "Cisim Z sıvısındayken dinamometre, üç sıvı arasında en küçük değeri gösterir.", en: "With the object in liquid Z, the spring scale shows the smallest value of the three liquids.", de: "Befindet sich der Körper in Flüssigkeit Z, zeigt der Kraftmesser den kleinsten Wert der drei Flüssigkeiten an." }, truth: "dZ > dX and dZ > dY" },
          { text: { tr: "X ve Y sıvılarındaki okumalar eşittir.", en: "The readings in liquids X and Y are equal.", de: "Die Anzeigen in den Flüssigkeiten X und Y sind gleich." }, truth: "dX == dY" },
          { text: { tr: "X sıvısındaki okuma, Y sıvısındakinden büyüktür.", en: "The reading in liquid X is greater than the reading in liquid Y.", de: "Die Anzeige in Flüssigkeit X ist größer als die in Flüssigkeit Y." }, truth: "dX < dY" },
        ],
        text: {
          tr: "Özkütlesi {dc} g/cm³ olan türdeş bir cisim dinamometreye asılıyor ve sırasıyla özkütleleri {dX} g/cm³, {dY} g/cm³ ve {dZ} g/cm³ olan X, Y, Z sıvılarına tamamen daldırılıp ayrı ayrı okuma yapılıyor. Buna göre,",
          en: "A uniform object of density {dc} g/cm³ hangs from a spring scale and is completely submerged one after another in liquids X, Y and Z of densities {dX} g/cm³, {dY} g/cm³ and {dZ} g/cm³, with a reading taken each time. Accordingly,",
          de: "Ein homogener Körper der Dichte {dc} g/cm³ hängt an einem Kraftmesser und wird nacheinander vollständig in die Flüssigkeiten X, Y und Z der Dichten {dX} g/cm³, {dY} g/cm³ und {dZ} g/cm³ getaucht; jedes Mal wird abgelesen. Demnach gilt:",
        },
        steps: {
          tr: ["Cisim her sıvıdan daha yoğun olduğu için tamamen batar; dinamometre okuması G − F<sub>k</sub> = V · g · (d<sub>cisim</sub> − d<sub>sıvı</sub>) olur ve sıvının özkütlesi büyüdükçe azalır.", "I. yargı: d<sub>X</sub> = {dX}, d<sub>Y</sub> = {dY}, d<sub>Z</sub> = {dZ}. {if:dZ > dX and dZ > dY|Z'nin özkütlesi en büyüktür, okuma en küçüktür; yargı doğrudur.|Z'nin özkütlesi en büyük değildir; okuma en küçük değildir; yargı yanlıştır.}", "II. yargı: {if:dX == dY|Özkütleler eşit, kaldırma kuvvetleri ve okumalar eşittir; yargı doğrudur.|Özkütleler eşit olmadığından okumalar eşit değildir; yargı yanlıştır.}", "III. yargı: {if:dX < dY|X'in özkütlesi daha küçük, kaldırma kuvveti daha küçük, okuma daha büyüktür; yargı doğrudur.|X'in özkütlesi daha küçük değildir; okuması daha büyük olamaz; yargı yanlıştır.}"],
          en: ["The object is denser than every liquid, so it is fully submerged; the reading is W − F<sub>b</sub> = V · g · (ρ<sub>object</sub> − ρ<sub>liquid</sub>) and decreases as the liquid's density increases.", "Statement I: ρ<sub>X</sub> = {dX}, ρ<sub>Y</sub> = {dY}, ρ<sub>Z</sub> = {dZ}. {if:dZ > dX and dZ > dY|Z is the densest, so its reading is the smallest; the statement is true.|Z is not the densest, so its reading is not the smallest; the statement is false.}", "Statement II: {if:dX == dY|The densities are equal, so the buoyant forces and readings are equal; the statement is true.|The densities differ, so the readings differ; the statement is false.}", "Statement III: {if:dX < dY|X is less dense, so its buoyant force is smaller and the reading larger; the statement is true.|X is not less dense, so its reading cannot be larger; the statement is false.}"],
          de: ["Der Körper ist dichter als jede Flüssigkeit und taucht daher vollständig ein; die Anzeige ist F<sub>G</sub> − F<sub>A</sub> = V · g · (ρ<sub>K</sub> − ρ<sub>Fl</sub>) und sinkt mit wachsender Dichte der Flüssigkeit.", "Aussage I: ρ<sub>X</sub> = {dX}, ρ<sub>Y</sub> = {dY}, ρ<sub>Z</sub> = {dZ}. {if:dZ > dX and dZ > dY|Z ist am dichtesten, die Anzeige ist am kleinsten; die Aussage ist richtig.|Z ist nicht am dichtesten, die Anzeige ist nicht am kleinsten; die Aussage ist falsch.}", "Aussage II: {if:dX == dY|Die Dichten sind gleich, also auch Auftriebskräfte und Anzeigen; die Aussage ist richtig.|Die Dichten sind verschieden, also auch die Anzeigen; die Aussage ist falsch.}", "Aussage III: {if:dX < dY|X ist weniger dicht, die Auftriebskraft kleiner und die Anzeige größer; die Aussage ist richtig.|X ist nicht weniger dicht, die Anzeige kann nicht größer sein; die Aussage ist falsch.}"],
        },
      },
      { // 4: hava içinde balonlar (ortalama özkütle, kg/m³)
        vars: { dS: { values: [1.2] }, dK: { values: [0.2, 0.9, 1.2, 1.6] }, dL: { values: [0.2, 0.9, 1.2, 1.6] }, dM: { values: [0.2, 0.9, 1.2, 1.6] } },
        where: "dK != dL or dL != dM",
        statements: [
          { text: { tr: "K balonu havada yükselir.", en: "Balloon K rises in the air.", de: "Ballon K steigt in der Luft auf." }, truth: "dK < dS" },
          { text: { tr: "L balonu havada asılı kalır.", en: "Balloon L hovers in the air.", de: "Ballon L schwebt in der Luft." }, truth: "dL == dS" },
          { text: { tr: "M balonuna etki eden kaldırma kuvveti, M'nin ağırlığından büyüktür.", en: "The buoyant force on balloon M is greater than the weight of M.", de: "Die Auftriebskraft auf den Ballon M ist größer als die Gewichtskraft von M." }, truth: "dM < dS" },
        ],
        text: {
          tr: "Gaz, zar ve yükü ile birlikte ortalama özkütleleri sırasıyla {dK} kg/m³, {dL} kg/m³ ve {dM} kg/m³ olan K, L, M balonları, özkütlesi {dS} kg/m³ olan havada serbest bırakılıyor (hava hareketsiz). Buna göre,",
          en: "Balloons K, L and M, whose average densities including gas, skin and load are {dK} kg/m³, {dL} kg/m³ and {dM} kg/m³, are released in air of density {dS} kg/m³ (the air is still). Accordingly,",
          de: "Die Ballons K, L und M, deren mittlere Dichten einschließlich Gas, Hülle und Last {dK} kg/m³, {dL} kg/m³ und {dM} kg/m³ betragen, werden in Luft der Dichte {dS} kg/m³ losgelassen (die Luft ruht). Demnach gilt:",
        },
        steps: {
          tr: ["Hava da bir akışkandır: balonun kaldırma kuvveti, yerini aldığı havanın ağırlığıdır. Ortalama özkütle havanınkinden küçükse balon yükselir, eşitse asılı kalır, büyükse alçalır.", "I. yargı: d<sub>K</sub> = {dK}, d<sub>hava</sub> = {dS}. {if:dK < dS|Balon havadan hafiftir, yükselir; yargı doğrudur.|Balon havadan hafif değildir, yükselmez; yargı yanlıştır.}", "II. yargı: d<sub>L</sub> = {dL}. {if:dL == dS|Özkütleler eşit, kaldırma kuvveti ağırlığa eşittir, balon asılı kalır; yargı doğrudur.|Özkütleler eşit değil, balon asılı kalmaz; yargı yanlıştır.}", "III. yargı: d<sub>M</sub> = {dM}. {if:dM < dS|Balon havadan hafiftir, F<sub>k</sub> > G; yargı doğrudur.|Balon havadan hafif değildir, F<sub>k</sub> ≤ G; yargı yanlıştır.}"],
          en: ["Air is a fluid too: the buoyant force on a balloon is the weight of the air it displaces. If the average density is smaller than that of air the balloon rises, if equal it hovers, if larger it sinks.", "Statement I: ρ<sub>K</sub> = {dK}, ρ<sub>air</sub> = {dS}. {if:dK < dS|The balloon is lighter than air and rises; the statement is true.|The balloon is not lighter than air and does not rise; the statement is false.}", "Statement II: ρ<sub>L</sub> = {dL}. {if:dL == dS|The densities are equal, F<sub>b</sub> = W, so the balloon hovers; the statement is true.|The densities differ, so it does not hover; the statement is false.}", "Statement III: ρ<sub>M</sub> = {dM}. {if:dM < dS|The balloon is lighter than air, F<sub>b</sub> > W; the statement is true.|The balloon is not lighter than air, F<sub>b</sub> ≤ W; the statement is false.}"],
          de: ["Auch Luft ist ein Fluid: Die Auftriebskraft auf einen Ballon ist die Gewichtskraft der verdrängten Luft. Ist die mittlere Dichte kleiner als die der Luft, steigt der Ballon, bei Gleichheit schwebt er, ist sie größer, sinkt er.", "Aussage I: ρ<sub>K</sub> = {dK}, ρ<sub>Luft</sub> = {dS}. {if:dK < dS|Der Ballon ist leichter als Luft und steigt; die Aussage ist richtig.|Der Ballon ist nicht leichter als Luft und steigt nicht; die Aussage ist falsch.}", "Aussage II: ρ<sub>L</sub> = {dL}. {if:dL == dS|Die Dichten sind gleich, F<sub>A</sub> = F<sub>G</sub>, der Ballon schwebt; die Aussage ist richtig.|Die Dichten sind verschieden, er schwebt nicht; die Aussage ist falsch.}", "Aussage III: ρ<sub>M</sub> = {dM}. {if:dM < dS|Der Ballon ist leichter als Luft, F<sub>A</sub> > F<sub>G</sub>; die Aussage ist richtig.|Der Ballon ist nicht leichter als Luft, F<sub>A</sub> ≤ F<sub>G</sub>; die Aussage ist falsch.}"],
        },
      },
      { // 5: kütle ve hacim verilen cisimler (özkütle hesaplanır)
        vars: { m: { values: [240] }, VK: { values: [150, 200, 240, 300, 400, 480] }, VL: { values: [150, 200, 240, 300, 400, 480] }, VM: { values: [150, 200, 240, 300, 400, 480] }, dS: { values: [0.8, 1, 1.2] } },
        where: "VK != VL or VL != VM",
        statements: [
          { text: { tr: "K cismi sıvıda yüzer.", en: "Object K floats on the liquid.", de: "Körper K schwimmt auf der Flüssigkeit." }, truth: "m / VK < dS" },
          { text: { tr: "L cismi sıvının içinde askıda kalır.", en: "Object L stays suspended inside the liquid.", de: "Körper L schwebt in der Flüssigkeit." }, truth: "m / VL == dS" },
          { text: { tr: "M cismi kabın tabanına çöker.", en: "Object M sinks to the bottom of the container.", de: "Körper M sinkt auf den Boden des Gefäßes." }, truth: "m / VM > dS" },
        ],
        text: {
          tr: "Kütleleri {m} g olan türdeş K, L, M cisimlerinin hacimleri sırasıyla {VK} cm³, {VL} cm³ ve {VM} cm³'tür. Cisimler, özkütlesi {dS} g/cm³ olan sıvıyla dolu derin bir kaba bırakılıyor. Buna göre,",
          en: "Uniform objects K, L and M have the same mass of {m} g and volumes of {VK} cm³, {VL} cm³ and {VM} cm³ respectively. They are released into a deep container filled with a liquid of density {dS} g/cm³. Accordingly,",
          de: "Die homogenen Körper K, L und M haben die gleiche Masse von {m} g und die Volumina {VK} cm³, {VL} cm³ und {VM} cm³. Sie werden in ein tiefes, mit einer Flüssigkeit der Dichte {dS} g/cm³ gefülltes Gefäß gegeben. Demnach gilt:",
        },
        steps: {
          tr: ["Önce özkütleleri bulunur: d = m / V. d<sub>K</sub> = {m} / {VK} = {=m/VK:2} g/cm³, d<sub>L</sub> = {m} / {VL} = {=m/VL:2} g/cm³, d<sub>M</sub> = {m} / {VM} = {=m/VM:2} g/cm³. Sıvının özkütlesi {dS} g/cm³.", "I. yargı: {if:m / VK < dS|d<sub>K</sub> < d<sub>sıvı</sub> olduğundan K yüzer; yargı doğrudur.|d<sub>K</sub> < d<sub>sıvı</sub> olmadığından K yüzmez; yargı yanlıştır.}", "II. yargı: {if:m / VL == dS|d<sub>L</sub> = d<sub>sıvı</sub> olduğundan L askıda kalır; yargı doğrudur.|d<sub>L</sub> ≠ d<sub>sıvı</sub> olduğundan L askıda kalmaz; yargı yanlıştır.}", "III. yargı: {if:m / VM > dS|d<sub>M</sub> > d<sub>sıvı</sub> olduğundan M batar ve tabana çöker; yargı doğrudur.|d<sub>M</sub> > d<sub>sıvı</sub> olmadığından M tabana çökmez; yargı yanlıştır.}"],
          en: ["First find the densities: ρ = m / V. ρ<sub>K</sub> = {m} / {VK} = {=m/VK:2} g/cm³, ρ<sub>L</sub> = {m} / {VL} = {=m/VL:2} g/cm³, ρ<sub>M</sub> = {m} / {VM} = {=m/VM:2} g/cm³. The liquid has {dS} g/cm³.", "Statement I: {if:m / VK < dS|ρ<sub>K</sub> < ρ<sub>liquid</sub>, so K floats; the statement is true.|ρ<sub>K</sub> is not below ρ<sub>liquid</sub>, so K does not float; the statement is false.}", "Statement II: {if:m / VL == dS|ρ<sub>L</sub> = ρ<sub>liquid</sub>, so L is suspended; the statement is true.|ρ<sub>L</sub> ≠ ρ<sub>liquid</sub>, so L is not suspended; the statement is false.}", "Statement III: {if:m / VM > dS|ρ<sub>M</sub> > ρ<sub>liquid</sub>, so M sinks to the bottom; the statement is true.|ρ<sub>M</sub> is not above ρ<sub>liquid</sub>, so M does not sink to the bottom; the statement is false.}"],
          de: ["Zuerst die Dichten: ρ = m / V. ρ<sub>K</sub> = {m} / {VK} = {=m/VK:2} g/cm³, ρ<sub>L</sub> = {m} / {VL} = {=m/VL:2} g/cm³, ρ<sub>M</sub> = {m} / {VM} = {=m/VM:2} g/cm³. Die Flüssigkeit hat {dS} g/cm³.", "Aussage I: {if:m / VK < dS|ρ<sub>K</sub> < ρ<sub>Fl</sub>, also schwimmt K; die Aussage ist richtig.|ρ<sub>K</sub> ist nicht kleiner als ρ<sub>Fl</sub>, also schwimmt K nicht; die Aussage ist falsch.}", "Aussage II: {if:m / VL == dS|ρ<sub>L</sub> = ρ<sub>Fl</sub>, also schwebt L; die Aussage ist richtig.|ρ<sub>L</sub> ≠ ρ<sub>Fl</sub>, also schwebt L nicht; die Aussage ist falsch.}", "Aussage III: {if:m / VM > dS|ρ<sub>M</sub> > ρ<sub>Fl</sub>, also sinkt M auf den Boden; die Aussage ist richtig.|ρ<sub>M</sub> ist nicht größer als ρ<sub>Fl</sub>, also sinkt M nicht auf den Boden; die Aussage ist falsch.}"],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-kaldirma-tuz",
    subject: "fizik",
    topic: "kaldirma",
    grade: 10,
    level: 3,
    vars: {
      dC: { values: [0.8, 1, 1.1, 1.2, 1.5] },
      d1: { values: [1, 1.1] },
      d2: { values: [1.2, 1.3] },
    },
    changes: [
      {
        label: { tr: "Kaldırma kuvveti", en: "Buoyant force", de: "Auftriebskraft" },
        before: "min(dC, d1)",
        after: "min(dC, d2)",
      },
      {
        label: { tr: "Batan hacim", en: "Submerged volume", de: "Eingetauchtes Volumen" },
        before: "if(dC <= d1, dC / d1, 1)",
        after: "if(dC <= d2, dC / d2, 1)",
      },
    ],
    text: {
      tr: "Özkütlesi {dC} g/cm³ olan türdeş bir cisim, özkütlesi {d1} g/cm³ olan sıvının bulunduğu derin bir kaba bırakılıyor. Sıvıya tuz eklenerek özkütlesi {d2} g/cm³'e çıkarılırsa cisme etki eden kaldırma kuvveti ve cismin sıvı içindeki hacmi nasıl değişir?",
      en: "A uniform object of density {dC} g/cm³ is placed in a deep container of liquid with density {d1} g/cm³. If salt is added so that the liquid's density rises to {d2} g/cm³, how do the buoyant force on the object and its submerged volume change?",
      de: "Ein homogener Körper der Dichte {dC} g/cm³ wird in ein tiefes Gefäß mit einer Flüssigkeit der Dichte {d1} g/cm³ gegeben. Wie ändern sich die Auftriebskraft auf den Körper und sein eingetauchtes Volumen, wenn durch Zugabe von Salz die Dichte der Flüssigkeit auf {d2} g/cm³ steigt?",
    },
    scenarios: [
      {}, // 1: sıvıya tuz eklenir (özkütle artar)
      { // 2: tuzlu göl suyuna tatlı su eklenir (özkütle azalır)
        vars: { dC: { values: [0.8, 1, 1.1, 1.2] }, d1: { values: [1.2, 1.3] }, d2: { values: [1, 1.1] } },
        text: {
          tr: "Özkütlesi {dC} g/cm³ olan türdeş bir plastik şamandıra, özkütlesi {d1} g/cm³ olan tuzlu bir göl suyunda dengededir. Göle bol miktarda tatlı su karışınca suyun özkütlesi {d2} g/cm³'e düşüyor. Şamandıraya etki eden kaldırma kuvveti ve şamandıranın sıvı içindeki hacmi nasıl değişir?",
          en: "A uniform plastic buoy of density {dC} g/cm³ is in equilibrium in salty lake water of density {d1} g/cm³. After plenty of fresh water flows into the lake, the density of the water drops to {d2} g/cm³. How do the buoyant force on the buoy and its submerged volume change?",
          de: "Eine homogene Kunststoffboje der Dichte {dC} g/cm³ befindet sich in salzigem Seewasser der Dichte {d1} g/cm³ im Gleichgewicht. Nachdem viel Süßwasser in den See geflossen ist, sinkt die Dichte des Wassers auf {d2} g/cm³. Wie ändern sich die Auftriebskraft auf die Boje und ihr eingetauchtes Volumen?",
        },
        steps: {
          tr: ["Yüzen ya da askıda kalan cisimde F<sub>k</sub> = G sabittir; batan cisimde F<sub>k</sub> = V · d<sub>sıvı</sub> · g olur ve sıvının özkütlesiyle birlikte değişir. Özkütle burada azalıyor ({d1} → {d2}).", "Başlangıçta d<sub>cisim</sub> = {dC}, d<sub>sıvı</sub> = {d1}: cisim {if:dC <= d1|yüzer ya da askıda kalır; F<sub>k</sub> = G.|batar; F<sub>k</sub> = V · {d1} · g.} Sonunda d<sub>sıvı</sub> = {d2}: cisim {if:dC <= d2|yüzer ya da askıda kalır; F<sub>k</sub> = G.|batar; F<sub>k</sub> = V · {d2} · g.}", "Kaldırma kuvveti: {if:min(dC, d1) > min(dC, d2)|azalır.|{if:min(dC, d1) < min(dC, d2)|artar.|değişmez.}} Batan hacim: {if:if(dC <= d1, dC / d1, 1) > if(dC <= d2, dC / d2, 1)|azalır.|{if:if(dC <= d1, dC / d1, 1) < if(dC <= d2, dC / d2, 1)|artar.|değişmez.}}"],
          en: ["For a floating or suspended object F<sub>b</sub> = W stays constant; for a sunk object F<sub>b</sub> = V · ρ<sub>liquid</sub> · g changes with the liquid's density. Here the density decreases ({d1} → {d2}).", "At first ρ<sub>object</sub> = {dC}, ρ<sub>liquid</sub> = {d1}: the object {if:dC <= d1|floats or is suspended; F<sub>b</sub> = W.|sinks; F<sub>b</sub> = V · {d1} · g.} At the end ρ<sub>liquid</sub> = {d2}: the object {if:dC <= d2|floats or is suspended; F<sub>b</sub> = W.|sinks; F<sub>b</sub> = V · {d2} · g.}", "Buoyant force: {if:min(dC, d1) > min(dC, d2)|decreases.|{if:min(dC, d1) < min(dC, d2)|increases.|unchanged.}} Submerged volume: {if:if(dC <= d1, dC / d1, 1) > if(dC <= d2, dC / d2, 1)|decreases.|{if:if(dC <= d1, dC / d1, 1) < if(dC <= d2, dC / d2, 1)|increases.|unchanged.}}"],
          de: ["Beim Schwimmen oder Schweben bleibt F<sub>A</sub> = F<sub>G</sub> konstant; beim Sinken ist F<sub>A</sub> = V · ρ<sub>Fl</sub> · g und ändert sich mit der Dichte der Flüssigkeit. Hier sinkt die Dichte ({d1} → {d2}).", "Anfangs ρ<sub>K</sub> = {dC}, ρ<sub>Fl</sub> = {d1}: der Körper {if:dC <= d1|schwimmt oder schwebt; F<sub>A</sub> = F<sub>G</sub>.|sinkt; F<sub>A</sub> = V · {d1} · g.} Am Ende ρ<sub>Fl</sub> = {d2}: der Körper {if:dC <= d2|schwimmt oder schwebt; F<sub>A</sub> = F<sub>G</sub>.|sinkt; F<sub>A</sub> = V · {d2} · g.}", "Auftriebskraft: {if:min(dC, d1) > min(dC, d2)|nimmt ab.|{if:min(dC, d1) < min(dC, d2)|nimmt zu.|bleibt gleich.}} Eingetauchtes Volumen: {if:if(dC <= d1, dC / d1, 1) > if(dC <= d2, dC / d2, 1)|nimmt ab.|{if:if(dC <= d1, dC / d1, 1) < if(dC <= d2, dC / d2, 1)|nimmt zu.|bleibt gleich.}}"],
        },
      },
      { // 3: yük teknesi tatlı sudan Tuz Gölü'ne: ağırlık, kaldırma kuvveti, batan hacim
        vars: { dC: { values: [0.4, 0.5, 0.6, 0.8] }, d1: { values: [1] }, d2: { values: [1.2, 1.3] } },
        changes: [
          { label: { tr: "Teknenin ağırlığı", en: "Weight of the boat", de: "Gewichtskraft des Bootes" }, before: "dC", after: "dC" },
          { label: { tr: "Kaldırma kuvveti", en: "Buoyant force", de: "Auftriebskraft" }, before: "min(dC, d1)", after: "min(dC, d2)" },
          { label: { tr: "Batan hacim", en: "Submerged volume", de: "Eingetauchtes Volumen" }, before: "dC / d1", after: "dC / d2" },
        ],
        text: {
          tr: "Ortalama özkütlesi {dC} g/cm³ olan yüklü bir yük teknesi, özkütlesi {d1} g/cm³ olan tatlı su kanalından, özkütlesi {d2} g/cm³ olan tuzlu göl suyuna geçiyor ve yüzmeyi sürdürüyor. Buna göre teknenin ağırlığı, tekneye etki eden kaldırma kuvveti ve teknenin suya batan hacmi nasıl değişir?",
          en: "A loaded cargo boat of average density {dC} g/cm³ passes from a fresh-water canal of density {d1} g/cm³ into a salty lake of density {d2} g/cm³ and keeps floating. How do the weight of the boat, the buoyant force on it and its submerged volume change?",
          de: "Ein beladenes Frachtboot mit der mittleren Dichte {dC} g/cm³ fährt aus einem Süßwasserkanal der Dichte {d1} g/cm³ in einen Salzsee der Dichte {d2} g/cm³ und schwimmt weiter. Wie ändern sich Gewichtskraft des Bootes, Auftriebskraft und eingetauchtes Volumen?",
        },
        steps: {
          tr: ["Tekne her iki suda da yüzer: ağırlığı değişmez (yük ve gövde aynı) ve F<sub>k</sub> = G olduğundan kaldırma kuvveti de değişmez.", "F<sub>k</sub> = V<sub>batan</sub> · d<sub>su</sub> · g sabit kaldığına göre su daha yoğun olunca V<sub>batan</sub> azalmalıdır: V<sub>batan</sub> / V = d<sub>tekne</sub> / d<sub>su</sub>.", "Oran {=dC/d1:2} → {=dC/d2:2}: batan hacim azalır. Sonuç: ağırlık değişmez, kaldırma kuvveti değişmez, batan hacim azalır."],
          en: ["The boat floats in both waters: its weight does not change (same load and hull) and, since F<sub>b</sub> = W, the buoyant force does not change either.", "With F<sub>b</sub> = V<sub>sub</sub> · ρ<sub>water</sub> · g constant, V<sub>sub</sub> must decrease in the denser water: V<sub>sub</sub> / V = ρ<sub>boat</sub> / ρ<sub>water</sub>.", "The ratio goes from {=dC/d1:2} to {=dC/d2:2}: the submerged volume decreases. Result: weight unchanged, buoyant force unchanged, submerged volume decreases."],
          de: ["Das Boot schwimmt in beiden Gewässern: Seine Gewichtskraft ändert sich nicht (gleiche Ladung und gleicher Rumpf), und wegen F<sub>A</sub> = F<sub>G</sub> bleibt auch die Auftriebskraft gleich.", "Bei konstantem F<sub>A</sub> = V<sub>ein</sub> · ρ<sub>W</sub> · g muss V<sub>ein</sub> im dichteren Wasser kleiner werden: V<sub>ein</sub> / V = ρ<sub>Boot</sub> / ρ<sub>W</sub>.", "Das Verhältnis ändert sich von {=dC/d1:2} auf {=dC/d2:2}: das eingetauchte Volumen nimmt ab. Ergebnis: Gewichtskraft gleich, Auftriebskraft gleich, eingetauchtes Volumen nimmt ab."],
        },
      },
      { // 4: dinamometreyle batık tutulan cisim: tuz eklenince okuma ve kaldırma kuvveti
        vars: { dC: { values: [2, 2.5, 3, 4] }, d1: { values: [1, 1.1] }, d2: { values: [1.2, 1.3] } },
        changes: [
          { label: { tr: "Kaldırma kuvveti", en: "Buoyant force", de: "Auftriebskraft" }, before: "d1", after: "d2" },
          { label: { tr: "Dinamometre okuması", en: "Spring-scale reading", de: "Kraftmesseranzeige" }, before: "dC - d1", after: "dC - d2" },
        ],
        text: {
          tr: "Özkütlesi {dC} g/cm³ olan türdeş bir metal cisim, dinamometreye asılı olarak özkütlesi {d1} g/cm³ olan sıvıya tamamen daldırılmış hâlde duruyor. Sıvıya tuz eklenip karıştırılarak özkütlesi {d2} g/cm³'e çıkarılıyor (cisim yine tamamen sıvıdadır). Cisme etki eden kaldırma kuvveti ve dinamometrenin okuması nasıl değişir?",
          en: "A uniform metal object of density {dC} g/cm³ hangs from a spring scale, completely submerged in a liquid of density {d1} g/cm³. Salt is stirred in until the density of the liquid reaches {d2} g/cm³ (the object is still completely in the liquid). How do the buoyant force on the object and the reading of the spring scale change?",
          de: "Ein homogener Metallkörper der Dichte {dC} g/cm³ hängt an einem Kraftmesser vollständig in eine Flüssigkeit der Dichte {d1} g/cm³ getaucht. Durch Einrühren von Salz steigt die Dichte der Flüssigkeit auf {d2} g/cm³ (der Körper bleibt vollständig in der Flüssigkeit). Wie ändern sich die Auftriebskraft auf den Körper und die Anzeige des Kraftmessers?",
        },
        steps: {
          tr: ["Cisim tamamen batık olduğundan F<sub>k</sub> = V · d<sub>sıvı</sub> · g; V ve g sabit, sıvının özkütlesi {d1} → {d2} arttığı için kaldırma kuvveti artar.", "Dinamometre okuması G − F<sub>k</sub> = V · g · (d<sub>cisim</sub> − d<sub>sıvı</sub>): ağırlık sabit, kaldırma kuvveti arttığı için okuma azalır.", "Sayısal kontrol: (d<sub>cisim</sub> − d<sub>sıvı</sub>) önce {=dC-d1:2}, sonra {=dC-d2:2}. Sonuç: kaldırma kuvveti artar, okuma azalır."],
          en: ["The object is fully submerged, so F<sub>b</sub> = V · ρ<sub>liquid</sub> · g; V and g are constant and the liquid's density rises {d1} → {d2}, so the buoyant force increases.", "The scale reading is W − F<sub>b</sub> = V · g · (ρ<sub>object</sub> − ρ<sub>liquid</sub>): the weight is constant and F<sub>b</sub> grows, so the reading decreases.", "Check: (ρ<sub>object</sub> − ρ<sub>liquid</sub>) goes from {=dC-d1:2} to {=dC-d2:2}. Result: buoyant force increases, reading decreases."],
          de: ["Der Körper ist vollständig eingetaucht, also F<sub>A</sub> = V · ρ<sub>Fl</sub> · g; V und g sind konstant, die Dichte steigt von {d1} auf {d2}, also nimmt die Auftriebskraft zu.", "Die Anzeige ist F<sub>G</sub> − F<sub>A</sub> = V · g · (ρ<sub>K</sub> − ρ<sub>Fl</sub>): Die Gewichtskraft ist konstant und F<sub>A</sub> wächst, also nimmt die Anzeige ab.", "Kontrolle: (ρ<sub>K</sub> − ρ<sub>Fl</sub>) geht von {=dC-d1:2} auf {=dC-d2:2}. Ergebnis: Auftriebskraft nimmt zu, Anzeige nimmt ab."],
        },
      },
      { // 5: yüzen cisme yük eklenir (kayık yüklenir)
        vars: { dC: { values: [0.4, 0.5, 0.6, 0.7] }, dC2: { values: [0.8, 0.9, 1.2, 1.5] }, d1: { values: [1, 1.2] } },
        changes: [
          { label: { tr: "Kaldırma kuvveti", en: "Buoyant force", de: "Auftriebskraft" }, before: "dC", after: "min(dC2, d1)" },
          { label: { tr: "Sıvının dışında kalan hacim", en: "Volume above the liquid", de: "Volumen über der Flüssigkeit" }, before: "1 - dC / d1", after: "max(0, 1 - dC2 / d1)" },
        ],
        text: {
          tr: "Ortalama özkütlesi {dC} g/cm³ olan türdeş bir kayık, özkütlesi {d1} g/cm³ olan suda yüzmektedir. Kayığa yük yüklenince kayık ile yükün ortalama özkütlesi {dC2} g/cm³ oluyor (kayığın hacmi değişmez). Kayığa etki eden kaldırma kuvveti ve kayığın sıvının dışında kalan hacmi nasıl değişir?",
          en: "A uniform boat of average density {dC} g/cm³ floats in water of density {d1} g/cm³. When cargo is loaded, the average density of boat plus cargo becomes {dC2} g/cm³ (the volume of the boat does not change). How do the buoyant force on the boat and the volume of the boat above the liquid change?",
          de: "Ein homogenes Boot mit der mittleren Dichte {dC} g/cm³ schwimmt in Wasser der Dichte {d1} g/cm³. Nach dem Beladen beträgt die mittlere Dichte von Boot und Ladung {dC2} g/cm³ (das Volumen des Bootes ändert sich nicht). Wie ändern sich die Auftriebskraft auf das Boot und das Volumen des Bootes über der Flüssigkeit?",
        },
        steps: {
          tr: ["Yük eklenince toplam ağırlık artar. Yüzme durumunda F<sub>k</sub> = G olduğundan kaldırma kuvveti artar (en fazla V · d<sub>sıvı</sub> · g değerine çıkabilir; kayık batarsa bu üst sınırda kalır).", "Batan hacim oranı = min(d<sub>ort</sub> / d<sub>sıvı</sub>, 1): önce {=dC/d1:2}, sonra {=min(dC2/d1,1):2}.", "Dışarıda kalan oran: önce {=1-dC/d1:2}, sonra {=max(0,1-dC2/d1):2}; azalır. Sonuç: kaldırma kuvveti artar, dışarıdaki hacim azalır."],
          en: ["Loading cargo increases the total weight. While floating F<sub>b</sub> = W, so the buoyant force increases (at most up to V · ρ<sub>liquid</sub> · g; if the boat sinks it stays at this limit).", "Submerged fraction = min(ρ<sub>avg</sub> / ρ<sub>liquid</sub>, 1): first {=dC/d1:2}, then {=min(dC2/d1,1):2}.", "Fraction above the liquid: first {=1-dC/d1:2}, then {=max(0,1-dC2/d1):2}; it decreases. Result: buoyant force increases, volume above the liquid decreases."],
          de: ["Durch die Ladung nimmt die Gesamtgewichtskraft zu. Beim Schwimmen gilt F<sub>A</sub> = F<sub>G</sub>, also nimmt die Auftriebskraft zu (höchstens bis V · ρ<sub>Fl</sub> · g; sinkt das Boot, bleibt sie bei diesem Grenzwert).", "Eingetauchter Anteil = min(ρ<sub>mittel</sub> / ρ<sub>Fl</sub>, 1): zuerst {=dC/d1:2}, dann {=min(dC2/d1,1):2}.", "Anteil über der Flüssigkeit: zuerst {=1-dC/d1:2}, dann {=max(0,1-dC2/d1):2}; er nimmt ab. Ergebnis: Auftriebskraft nimmt zu, Volumen über der Flüssigkeit nimmt ab."],
        },
      },
    ],
  });

  // --- Isı ve sıcaklık ---------------------------------------------------------

  QB.add({
    id: "fiz-isi-q",
    subject: "fizik",
    topic: "isi",
    grade: 9,
    level: 1,
    vars: {
      m: { min: 50, max: 500, step: 50 },
      T1: { min: 10, max: 40, step: 5 },
      T2: { min: 50, max: 90, step: 10 },
    },
    answer: "m * (T2 - T1)",
    unit: "cal",
    distractors: ["m * T2", "m * (T2 + T1)", "m * (T2 - T1) / 2", "m * (T2 - T1) * 2"],
    text: {
      tr: "{m} g suyun sıcaklığını {T1} °C'den {T2} °C'ye çıkarmak için kaç kalori ısı gerekir? (c<sub>su</sub> = 1 cal/g·°C)",
      en: "How many calories of heat are needed to raise the temperature of {m} g of water from {T1} °C to {T2} °C? (c<sub>water</sub> = 1 cal/g·°C)",
      de: "Wie viele Kalorien Wärme sind nötig, um die Temperatur von {m} g Wasser von {T1} °C auf {T2} °C zu erhöhen? (c<sub>Wasser</sub> = 1 cal/g·°C)",
    },
    scenarios: [
      {}, // 1: su ısıtma
      { // 2: alüminyum tencere (özısı farklı)
        answer: "m * 0.2 * (T2 - T1)", unit: "cal",
        distractors: ["m * (T2 - T1)", "m * 0.2 * T2", "m * 0.2 * (T2 + T1)", "m * 0.2 * (T2 - T1) / 2"],
        text: {
          tr: "Kütlesi {m} g olan boş bir alüminyum tencere, soğuk bir mutfakta {T1} °C'dedir. Ocakta sıcaklığı {T2} °C'ye çıkarılıyor. Tencerenin aldığı ısı kaç kalori olur? (c<sub>Al</sub> = 0,2 cal/g·°C)",
          en: "An empty aluminium pot of mass {m} g stands in a cold kitchen at {T1} °C. On the stove its temperature is raised to {T2} °C. How many calories of heat does the pot absorb? (c<sub>Al</sub> = 0.2 cal/g·°C)",
          de: "Ein leerer Aluminiumtopf der Masse {m} g steht in einer kalten Küche bei {T1} °C. Auf dem Herd wird seine Temperatur auf {T2} °C erhöht. Wie viele Kalorien Wärme nimmt der Topf auf? (c<sub>Al</sub> = 0,2 cal/g·°C)",
        },
        steps: {
          tr: ["Isı miktarı: Q = m · c · ΔT; burada c yalnızca alüminyum için 0,2 cal/g·°C'dir (suyunki değil).", "ΔT = {T2} − {T1} = {=T2-T1} °C.", "Q = {m} · 0,2 · {=T2-T1} = {=m*0.2*(T2-T1)} cal. (Sık hata: c yerine 1 yazmak.)"],
          en: ["Heat: Q = m · c · ΔT; here c is that of aluminium only, 0.2 cal/g·°C (not that of water).", "ΔT = {T2} − {T1} = {=T2-T1} °C.", "Q = {m} · 0.2 · {=T2-T1} = {=m*0.2*(T2-T1)} cal. (Common mistake: writing 1 for c.)"],
          de: ["Wärmemenge: Q = m · c · ΔT; hier ist c nur das von Aluminium, 0,2 cal/g·°C (nicht das von Wasser).", "ΔT = {T2} − {T1} = {=T2-T1} °C.", "Q = {m} · 0,2 · {=T2-T1} = {=m*0.2*(T2-T1)} cal. (Häufiger Fehler: 1 für c einsetzen.)"],
        },
      },
      { // 3: elektrikli ısıtıcı, güç × süre → sıcaklık artışı
        vars: { P: { values: [500, 1000, 1500, 2000] }, t: { values: [60, 120, 180, 210, 300, 420] }, m: { values: [0.5, 1, 2] } },
        where: ["round(P * t / (m * 4200) * 10) == P * t / (m * 4200) * 10", "P * t / (m * 4200) >= 5", "P * t / (m * 4200) <= 80", "round(P * t / (m * 4200) * 10) != round(P * t / m * 10)"],
        answer: "P * t / (m * 4200)", unit: "°C", decimals: 1,
        distractors: ["P * t / 4200", "P * t * m / 4200", "P * t / (m * 4200) * 2", "P * t / (2 * m * 4200)"],
        text: {
          tr: "Gücü {P} W olan bir daldırma ısıtıcı, {m} kg su dolu bir kovada {t} saniye çalıştırılıyor. Isıtıcının harcadığı enerjinin tamamı suya aktarıldığına göre suyun sıcaklığı kaç °C artar? (c<sub>su</sub> = 4200 J/kg·°C)",
          en: "An immersion heater of power {P} W runs for {t} seconds in a bucket containing {m} kg of water. If all of the energy the heater uses goes into the water, by how many °C does the water temperature rise? (c<sub>water</sub> = 4200 J/kg·°C)",
          de: "Ein Tauchsieder der Leistung {P} W läuft {t} Sekunden in einem Eimer mit {m} kg Wasser. Wird die gesamte vom Tauchsieder aufgenommene Energie an das Wasser übertragen, um wie viel °C steigt dann die Wassertemperatur? (c<sub>Wasser</sub> = 4200 J/kg·°C)",
        },
        steps: {
          tr: ["Isıtıcının suya verdiği enerji: Q = P · t = {P} · {t} = {=P*t} J.", "Isı miktarı Q = m · c · ΔT → ΔT = Q / (m · c).", "ΔT = {=P*t} / ({m} · 4200) = {=P*t/(m*4200):1} °C. (Sık hatalar: kütleyi bölmeyi unutmak; c değerini atlamak.)"],
          en: ["The energy delivered by the heater: Q = P · t = {P} · {t} = {=P*t} J.", "Heat Q = m · c · ΔT → ΔT = Q / (m · c).", "ΔT = {=P*t} / ({m} · 4200) = {=P*t/(m*4200):1} °C. (Common mistakes: forgetting to divide by the mass; leaving out c.)"],
          de: ["Die vom Tauchsieder gelieferte Energie: Q = P · t = {P} · {t} = {=P*t} J.", "Wärme Q = m · c · ΔT → ΔT = Q / (m · c).", "ΔT = {=P*t} / ({m} · 4200) = {=P*t/(m*4200):1} °C. (Häufige Fehler: das Teilen durch die Masse vergessen; c auslassen.)"],
        },
      },
      { // 4: buzun erimesi, hâl değişimi (sıcaklık değişmez)
        vars: { m: { min: 50, max: 500, step: 50 } },
        answer: "m * 80", unit: "cal",
        distractors: ["m * 0.5 * 80", "m * 40", "m * 160", "m * 540"],
        text: {
          tr: "Bir soğutma çantasında 0 °C'de bulunan {m} g buz, tamamen aynı sıcaklıkta suya dönüşene kadar eriyor. Buzun erirken aldığı ısı kaç kalori olur? (Buzun erime ısısı L<sub>e</sub> = 80 cal/g)",
          en: "In a cool bag, {m} g of ice at 0 °C melts completely into water at the same temperature. How many calories of heat does the ice absorb while melting? (Latent heat of fusion of ice L<sub>f</sub> = 80 cal/g)",
          de: "In einer Kühltasche schmilzt {m} g Eis von 0 °C vollständig zu Wasser derselben Temperatur. Wie viele Kalorien Wärme nimmt das Eis beim Schmelzen auf? (Schmelzwärme von Eis L<sub>s</sub> = 80 cal/g)",
        },
        steps: {
          tr: ["Erime sırasında sıcaklık 0 °C'de sabit kalır; bu yüzden Q = m · c · ΔT değil, hâl değişimi ısısı kullanılır: Q = m · L<sub>e</sub>.", "Q = {m} · 80 = {=m*80} cal. (Sık hata: sıcaklık değişimi varmış gibi c ile çarpmak.)"],
          en: ["During melting the temperature stays at 0 °C, so we use the latent heat, not Q = m · c · ΔT: Q = m · L<sub>f</sub>.", "Q = {m} · 80 = {=m*80} cal. (Common mistake: multiplying by c as if the temperature changed.)"],
          de: ["Beim Schmelzen bleibt die Temperatur bei 0 °C; deshalb gilt nicht Q = m · c · ΔT, sondern die Umwandlungswärme: Q = m · L<sub>s</sub>.", "Q = {m} · 80 = {=m*80} cal. (Häufiger Fehler: mit c multiplizieren, als ändere sich die Temperatur.)"],
        },
      },
      { // 5: kaynayan suyun buharlaşması
        vars: { m: { min: 50, max: 500, step: 50 } },
        answer: "m * 540", unit: "cal",
        distractors: ["m * 80", "m * 100", "m * 640", "m * 270"],
        text: {
          tr: "Bir ütü, 100 °C'de kaynayan {m} g suyu aynı sıcaklıkta tamamen buhara dönüştürüyor. Suyun buharlaşırken aldığı ısı kaç kalori olur? (Suyun buharlaşma ısısı L<sub>b</sub> = 540 cal/g)",
          en: "A steam iron turns {m} g of boiling water at 100 °C completely into steam at the same temperature. How many calories of heat does the water absorb while evaporating? (Latent heat of vaporization of water L<sub>v</sub> = 540 cal/g)",
          de: "Ein Dampfbügeleisen verwandelt {m} g kochendes Wasser von 100 °C vollständig in Dampf derselben Temperatur. Wie viele Kalorien Wärme nimmt das Wasser beim Verdampfen auf? (Verdampfungswärme von Wasser L<sub>v</sub> = 540 cal/g)",
        },
        steps: {
          tr: ["Kaynama ve buharlaşma sırasında sıcaklık 100 °C'de sabittir; hâl değişimi ısısı kullanılır: Q = m · L<sub>b</sub>.", "Q = {m} · 540 = {=m*540} cal. (Sık hata: suyu 100 °C'ye ısıtma ısısını da eklemek ya da erime ısısı 80'i kullanmak.)"],
          en: ["During boiling and evaporation the temperature stays at 100 °C; the latent heat is used: Q = m · L<sub>v</sub>.", "Q = {m} · 540 = {=m*540} cal. (Common mistake: adding the heat for warming to 100 °C or using the latent heat of fusion, 80.)"],
          de: ["Beim Sieden und Verdampfen bleibt die Temperatur bei 100 °C; es gilt die Umwandlungswärme: Q = m · L<sub>v</sub>.", "Q = {m} · 540 = {=m*540} cal. (Häufiger Fehler: die Wärme zum Erwärmen auf 100 °C addieren oder die Schmelzwärme 80 verwenden.)"],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-isi-karisim",
    subject: "fizik",
    topic: "isi",
    grade: 9,
    level: 2,
    vars: {
      m1: { min: 100, max: 500, step: 100 },
      m2: { min: 100, max: 500, step: 100 },
      T1: { min: 10, max: 30, step: 10 },
      T2: { min: 50, max: 90, step: 10 },
      T: "(m1 * T1 + m2 * T2) / (m1 + m2)",
    },
    where: ["T == round(T)", "m1 != m2"],
    answer: "T",
    unit: "°C",
    distractors: ["(T1 + T2) / 2", "(m1 * T2 + m2 * T1) / (m1 + m2)", "T2 - T1", "T + 5"],
    text: {
      tr: "Sıcaklığı {T1} °C olan {m1} g su ile sıcaklığı {T2} °C olan {m2} g su, ısıca yalıtılmış bir kapta karıştırılıyor. Isıl denge sağlandığında karışımın sıcaklığı kaç °C olur?",
      en: "{m1} g of water at {T1} °C is mixed with {m2} g of water at {T2} °C in a thermally insulated container. What is the temperature of the mixture at thermal equilibrium in °C?",
      de: "{m1} g Wasser mit {T1} °C werden in einem wärmeisolierten Gefäß mit {m2} g Wasser mit {T2} °C gemischt. Welche Temperatur in °C hat die Mischung im thermischen Gleichgewicht?",
    },
    scenarios: [
      {}, // 1: iki su, yalıtılmış kap
      { // 2: banyo küveti (musluktan sıcak ve soğuk su)
        text: {
          tr: "Bir banyo deneyinde sıcaklığı {T1} °C olan {m1} g soğuk musluk suyu ile sıcaklığı {T2} °C olan {m2} g sıcak su, ısıca yalıtılmış küçük bir küvet modelinde birbirine karıştırılıyor. Karışım dengeye geldiğinde sıcaklığı kaç °C olur?",
          en: "In a bathing experiment, {m1} g of cold tap water at {T1} °C and {m2} g of hot water at {T2} °C are mixed in a small insulated bathtub model. What is the temperature of the mixture once it reaches equilibrium, in °C?",
          de: "In einem Badeexperiment werden {m1} g kaltes Leitungswasser von {T1} °C und {m2} g heißes Wasser von {T2} °C in einem kleinen isolierten Badewannenmodell gemischt. Welche Temperatur in °C hat die Mischung im Gleichgewicht?",
        },
      },
      { // 3: hedef sıcaklık verilir, sıcak suyun kütlesi sorulur (model değişir)
        vars: { m1: { min: 100, max: 500, step: 100 }, T1: { min: 10, max: 30, step: 10 }, T2: { min: 60, max: 90, step: 10 }, T: { min: 30, max: 70, step: 5 }, m2: "m1 * (T - T1) / (T2 - T)" },
        where: ["T > T1 + 5", "T < T2 - 5", "m2 == round(m2)", "m2 >= 50", "m2 <= 800", "m2 != m1", "round(m2) != round(m1 * (T - T1) / (T2 - T1))", "round(m2) != round(m1 * (T2 - T) / (T - T1))", "round(m2) != round(m1 * (T - T1) / T2)"],
        answer: "m2", unit: "g",
        distractors: ["m1 * (T - T1) / (T2 - T1)", "m1 * (T2 - T) / (T - T1)", "m1", "m1 * (T - T1) / T2"],
        text: {
          tr: "Bir kafede {T1} °C sıcaklıkta {m1} g soğuk su, ısıca yalıtılmış bir sürahiye konuyor. Üzerine sıcaklığı {T2} °C olan sıcak su ekleniyor ve karışımın dengedeki sıcaklığının {T} °C olması isteniyor. Eklenmesi gereken sıcak suyun kütlesi kaç g'dır?",
          en: "In a café, {m1} g of cold water at {T1} °C is placed in an insulated jug. Hot water at {T2} °C is added, and the mixture is to reach an equilibrium temperature of {T} °C. What mass of hot water in g must be added?",
          de: "In einem Café werden {m1} g kaltes Wasser von {T1} °C in eine isolierte Kanne gegeben. Heißes Wasser von {T2} °C wird hinzugefügt, und die Mischung soll im Gleichgewicht {T} °C erreichen. Wie viel Gramm heißes Wasser müssen hinzugefügt werden?",
        },
        steps: {
          tr: ["Sıcak suyun verdiği ısı soğuk suyun aldığı ısıya eşittir: m<sub>2</sub>·(T<sub>2</sub> − T) = m<sub>1</sub>·(T − T<sub>1</sub>).", "m<sub>2</sub> · ({T2} − {T}) = {m1} · ({T} − {T1}) → m<sub>2</sub> · {=T2-T} = {=m1*(T-T1)}.", "m<sub>2</sub> = {=m1*(T-T1)} / {=T2-T} = {m2} g. (Sık hata: sıcaklık farklarını ters yazmak.)"],
          en: ["The heat given by the hot water equals the heat taken by the cold water: m<sub>2</sub>·(T<sub>2</sub> − T) = m<sub>1</sub>·(T − T<sub>1</sub>).", "m<sub>2</sub> · ({T2} − {T}) = {m1} · ({T} − {T1}) → m<sub>2</sub> · {=T2-T} = {=m1*(T-T1)}.", "m<sub>2</sub> = {=m1*(T-T1)} / {=T2-T} = {m2} g. (Common mistake: swapping the temperature differences.)"],
          de: ["Die vom heißen Wasser abgegebene Wärme ist gleich der vom kalten Wasser aufgenommenen: m<sub>2</sub>·(T<sub>2</sub> − T) = m<sub>1</sub>·(T − T<sub>1</sub>).", "m<sub>2</sub> · ({T2} − {T}) = {m1} · ({T} − {T1}) → m<sub>2</sub> · {=T2-T} = {=m1*(T-T1)}.", "m<sub>2</sub> = {=m1*(T-T1)} / {=T2-T} = {m2} g. (Häufiger Fehler: die Temperaturdifferenzen vertauschen.)"],
        },
      },
      { // 4: kahve ve süt
        text: {
          tr: "Termosa sıcaklığı {T2} °C olan {m2} g demli çay, sıcaklığı {T1} °C olan {m1} g soğuk su ile karıştırılıyor (çayın öz ısısı suyunkine eşit alınacak). Termos ısıca yalıtılmış olduğuna göre karışımın dengedeki sıcaklığı kaç °C olur?",
          en: "{m2} g of brewed tea at {T2} °C is mixed with {m1} g of cold water at {T1} °C in a thermos (take the specific heat of tea equal to that of water). Since the thermos is insulated, what is the equilibrium temperature of the mixture in °C?",
          de: "In einer Thermoskanne werden {m2} g aufgebrühter Tee von {T2} °C mit {m1} g kaltem Wasser von {T1} °C gemischt (die spezifische Wärmekapazität von Tee gleich der von Wasser setzen). Welche Gleichgewichtstemperatur in °C hat die Mischung, da die Kanne isoliert ist?",
        },
      },
      { // 5: sıcak suyun verdiği ısı sorulur (model değişir)
        answer: "m1 * (T - T1)", unit: "cal",
        distractors: ["m2 * (T2 - T1)", "m1 * (T2 - T1)", "(m1 + m2) * (T - T1)", "m1 * (T - T1) / 2"],
        where: ["T == round(T)", "m1 != m2", "round(m1 * (T - T1)) != round(m2 * (T2 - T1))", "round(m1 * (T - T1)) != round(m1 * (T2 - T1))", "round(m1 * (T - T1)) != round((m1 + m2) * (T - T1))"],
        text: {
          tr: "Bir kimya laboratuvarında sıcaklığı {T1} °C olan {m1} g su ile sıcaklığı {T2} °C olan {m2} g su, ısıca yalıtılmış bir kapta karıştırılıyor. Dengeye gelene kadar sıcak su, soğuk suya toplam kaç cal ısı vermiştir? (c<sub>su</sub> = 1 cal/g·°C)",
          en: "In a chemistry lab, {m1} g of water at {T1} °C and {m2} g of water at {T2} °C are mixed in an insulated container. How many calories of heat in total did the hot water give to the cold water until equilibrium? (c<sub>water</sub> = 1 cal/g·°C)",
          de: "In einem Chemielabor werden {m1} g Wasser von {T1} °C und {m2} g Wasser von {T2} °C in einem isolierten Gefäß gemischt. Wie viele Kalorien Wärme hat das heiße Wasser bis zum Gleichgewicht insgesamt an das kalte Wasser abgegeben? (c<sub>Wasser</sub> = 1 cal/g·°C)",
        },
        steps: {
          tr: ["Önce denge sıcaklığı: T = (m<sub>1</sub>T<sub>1</sub> + m<sub>2</sub>T<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>) = {=m1*T1+m2*T2} / {=m1+m2} = {T} °C.", "Soğuk suyun aldığı ısı, sıcak suyun verdiğine eşittir: Q = m<sub>1</sub>·c·(T − T<sub>1</sub>) = {m1} · 1 · {=T-T1}.", "Q = {=m1*(T-T1)} cal. Kontrol: sıcak su {m2} · {=T2-T} = {=m2*(T2-T)} cal verir. (Sık hata: ilk sıcaklık farkı T<sub>2</sub> − T<sub>1</sub> ile hesaplamak.)"],
          en: ["First the equilibrium temperature: T = (m<sub>1</sub>T<sub>1</sub> + m<sub>2</sub>T<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>) = {=m1*T1+m2*T2} / {=m1+m2} = {T} °C.", "The heat taken by the cold water equals the heat given by the hot water: Q = m<sub>1</sub>·c·(T − T<sub>1</sub>) = {m1} · 1 · {=T-T1}.", "Q = {=m1*(T-T1)} cal. Check: the hot water gives {m2} · {=T2-T} = {=m2*(T2-T)} cal. (Common mistake: using the initial difference T<sub>2</sub> − T<sub>1</sub>.)"],
          de: ["Zuerst die Gleichgewichtstemperatur: T = (m<sub>1</sub>T<sub>1</sub> + m<sub>2</sub>T<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>) = {=m1*T1+m2*T2} / {=m1+m2} = {T} °C.", "Die vom kalten Wasser aufgenommene Wärme ist gleich der vom heißen abgegebenen: Q = m<sub>1</sub>·c·(T − T<sub>1</sub>) = {m1} · 1 · {=T-T1}.", "Q = {=m1*(T-T1)} cal. Kontrolle: Das heiße Wasser gibt {m2} · {=T2-T} = {=m2*(T2-T)} cal ab. (Häufiger Fehler: mit der Anfangsdifferenz T<sub>2</sub> − T<sub>1</sub> rechnen.)"],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-isi-grafik-erime",
    subject: "fizik",
    topic: "isi",
    grade: 9,
    level: 3,
    vars: {
      P: { values: [100, 200, 400, 500] },
      m: { values: [20, 40, 50, 100] },
      Lh: { values: [40, 60, 80, 100, 120] },
      t1: { min: 2, max: 5 },
      dur: "Lh * m / P",
      t2: "t1 + dur",
      t3: "t2 + 3",
      T0: { values: [-20, -10, 0] },
      Te: { values: [20, 40, 60] },
      T3: "Te + 30",
    },
    where: ["dur == round(dur)", "dur >= 2", "dur <= 12"],
    answer: "Lh",
    unit: "cal/g",
    distractors: ["P * t1 / m", "P * t2 / m", "P * dur / (2 * m)", "Lh + 20"],
    text: {
      tr: "Kütlesi {m} g olan saf bir katı, dakikada {P} cal ısı veren bir ısıtıcıyla ısıtılıyor. Maddenin sıcaklık–zaman grafiği şekildeki gibidir. Maddenin erime ısısı kaç cal/g'dır? (Isı kayıpları önemsizdir.)",
      en: "A {m} g sample of a pure solid is heated by a heater that supplies {P} cal per minute. The temperature–time graph of the substance is shown. What is its latent heat of fusion in cal/g? (Heat losses are negligible.)",
      de: "Eine Probe von {m} g eines reinen Feststoffs wird mit einer Heizung erwärmt, die pro Minute {P} cal abgibt. Das Temperatur-Zeit-Diagramm des Stoffes ist abgebildet. Wie groß ist seine spezifische Schmelzwärme in cal/g? (Wärmeverluste sind vernachlässigbar.)",
    },
    figure: (v, f) => {
      const s = f.svg(340, 220);
      const ymin = Math.min(v.T0, 0) - 10;
      s.add(f.graph({
        x: 60, y: 28, w: 205, h: 150, xmax: v.t3 + 1, ymin, ymax: v.T3 + 10,
        xticks: [v.t1, v.t2, v.t3], yticks: [v.T0, v.Te, v.T3].filter((x) => x !== 0),
        fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t({ tr: "t (dk)", en: "t (min)", de: "t (min)" }), yLabel: f.t({ tr: "Sıcaklık (°C)", en: "Temperature (°C)", de: "Temperatur (°C)" }),
        pts: [[0, v.T0], [v.t1, v.Te], [v.t2, v.Te], [v.t3, v.T3]],
      }));
      return s;
    },
    scenarios: (() => {
      // Ortak çizim: solda düzenek (kap + ısı kaynağı), sağda sıcaklık–zaman eğrisi (kurguya göre başlık, düzenek, değer aralığı değişir)
      const fig = (ad, kap, kapO, kaynak, kaynakEt) => (v, f) => {
        const ymin = Math.min(v.T0, 0) - 10;
        return f.isiSahne({
          kap, kapO: { ...kapO, etiket: f.t(ad) }, kaynak, kaynakEt: kaynakEt && f.t(kaynakEt),
          baslik: f.t(ad), xmax: v.t3 + 1, ymin, ymax: v.T3 + 10,
          xticks: [v.t1, v.t2], yticks: [v.T0, v.Te, v.T3].filter((x) => x !== 0), fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: f.t({ tr: "t (dk)", en: "t (min)", de: "t (min)" }), yLabel: f.t({ tr: "Sıcaklık (°C)", en: "Temperature (°C)", de: "Temperatur (°C)" }),
          curves: [{ pts: [[0, v.T0], [v.t1, v.Te], [v.t2, v.Te], [v.t3, v.T3]] }],
        });
      };
      const dur = ["t1 * 2 == round(t1 * 2)", "dur * 2 == round(dur * 2)", "(t3 - t2) * 2 == round((t3 - t2) * 2)", "t1 >= 1.5", "dur >= 4", "t3 - t2 >= 1.5", "t3 <= 24"];
      return [
        { // 1: saf katı (ana şekil; üç bölüm tek P ile tutarlı)
          vars: { P: { values: [100, 200, 250, 400, 500] }, m: { values: [20, 40, 50, 100] }, Lh: { values: [20, 40, 60, 80] }, T0: { values: [-20, -10, 0, 10, 20] }, Te: { values: [40, 60, 80] }, dT: { values: [20, 30, 40] }, T3: "Te + dT", t1: "m * 0.5 * (Te - T0) / P", dur: "Lh * m / P", t2: "t1 + dur", t3: "t2 + m * 0.8 * dT / P" },
          where: dur,
        },
        { // 2: parafin, test tüpü + ısıtma plakası
          vars: { P: { values: [50, 100, 200, 400] }, m: { values: [20, 40, 50, 100] }, Lh: { values: [40, 50] }, T0: { values: [15, 20, 25] }, Te: { values: [52, 55, 58] }, dT: { values: [20, 25, 30] }, T3: "Te + dT", t1: "m * 0.5 * (Te - T0) / P", dur: "Lh * m / P", t2: "t1 + dur", t3: "t2 + m * 0.6 * dT / P" },
          where: dur,
          figure: fig({ tr: "Parafin", en: "Paraffin", de: "Paraffin" }, "tup", { sivi: 0.55, cls: "liq3" }, "plaka", { tr: "ısıtma plakası", en: "hot plate", de: "Heizplatte" }),
          text: {
            tr: "Bir kimya laboratuvarında kütlesi {m} g olan katı parafin, ısıtma plakasının üstündeki bir test tüpünde dakikada {P} cal ısı alacak biçimde ısıtılıyor. Parafinin sıcaklık–zaman grafiği şekildeki gibidir. Parafinin erime ısısı kaç cal/g'dır? (Isı kayıpları önemsizdir.)",
            en: "In a chemistry lab, {m} g of solid paraffin in a test tube on a hot plate absorbs {P} cal of heat per minute. The temperature–time graph of the paraffin is shown. What is the latent heat of fusion of paraffin in cal/g? (Heat losses are negligible.)",
            de: "In einem Chemielabor wird {m} g festes Paraffin in einem Reagenzglas auf einer Heizplatte so erwärmt, dass es pro Minute {P} cal aufnimmt. Das Temperatur-Zeit-Diagramm des Paraffins ist abgebildet. Wie groß ist die spezifische Schmelzwärme von Paraffin in cal/g? (Wärmeverluste sind vernachlässigbar.)",
          },
        },
        { // 3: lehim külçesi, ocak
          vars: { P: { values: [20, 25, 40, 50, 80, 100] }, m: { values: [50, 100, 200, 250] }, Lh: { values: [8, 10, 12, 14] }, T0: { values: [23, 33, 43] }, Te: { values: [183] }, dT: { values: [30, 40, 50] }, T3: "Te + dT", t1: "m * 0.04 * (Te - T0) / P", dur: "Lh * m / P", t2: "t1 + dur", t3: "t2 + m * 0.04 * dT / P" },
          where: dur,
          figure: fig({ tr: "Lehim", en: "Solder", de: "Lot" }, "blok", { cls: "obj" }, "ocak", { tr: "lehim ocağı", en: "soldering stove", de: "Lötofen" }),
          text: {
            tr: "Bir elektronik atölyesinde kütlesi {m} g olan lehim alaşımı, bir külçe hâlinde lehim ocağında dakikada {P} cal ısı alacak şekilde ısıtılıyor. Lehimin sıcaklık–zaman grafiği şekildeki gibidir. Lehimin erime ısısı kaç cal/g'dır? (Isı kayıpları önemsizdir.)",
            en: "In an electronics workshop, a {m} g ingot of solder alloy is heated on a soldering stove so that it absorbs {P} cal of heat per minute. The temperature–time graph of the solder is shown. What is the latent heat of fusion of the solder in cal/g? (Heat losses are negligible.)",
            de: "In einer Elektronikwerkstatt wird ein Barren aus Lotlegierung der Masse {m} g auf einem Lötofen so erwärmt, dass er pro Minute {P} cal aufnimmt. Das Temperatur-Zeit-Diagramm des Lots ist abgebildet. Wie groß ist die spezifische Schmelzwärme des Lots in cal/g? (Wärmeverluste sind vernachlässigbar.)",
          },
        },
        { // 4: kakao yağı, fincan + benmari
          vars: { P: { values: [25, 50, 100, 200] }, m: { values: [20, 40, 50, 100] }, Lh: { values: [30, 35, 40] }, T0: { values: [10, 14, 18] }, Te: { values: [34] }, dT: { values: [10, 16, 20] }, T3: "Te + dT", t1: "m * 0.5 * (Te - T0) / P", dur: "Lh * m / P", t2: "t1 + dur", t3: "t2 + m * 0.5 * dT / P" },
          where: dur,
          figure: fig({ tr: "Kakao yağı", en: "Cocoa butter", de: "Kakaobutter" }, "fincan", { sivi: 0.5, cls: "liq2" }, "plaka", { tr: "benmari", en: "double boiler", de: "Wasserbad" }),
          text: {
            tr: "Bir çikolata atölyesinde {m} g kakao yağı, benmaride dakikada {P} cal ısı alarak yavaşça ısıtılıyor. Kakao yağının sıcaklık–zaman grafiği şekildeki gibidir. Kakao yağının erime ısısı kaç cal/g'dır? (Isı kayıpları önemsizdir.)",
            en: "In a chocolate workshop, {m} g of cocoa butter is slowly warmed in a double boiler, absorbing {P} cal of heat per minute. The temperature–time graph of the cocoa butter is shown. What is its latent heat of fusion in cal/g? (Heat losses are negligible.)",
            de: "In einer Schokoladenmanufaktur werden {m} g Kakaobutter in einem Wasserbad langsam erwärmt und nehmen dabei pro Minute {P} cal auf. Das Temperatur-Zeit-Diagramm der Kakaobutter ist abgebildet. Wie groß ist ihre spezifische Schmelzwärme in cal/g? (Wärmeverluste sind vernachlässigbar.)",
          },
        },
        { // 5: buz, ısıtıcının gücü sorulur (model değişir)
          vars: { P: { values: [100, 150, 200, 250, 300, 400, 500] }, m: { values: [20, 40, 50, 100] }, Lh: { values: [80] }, T0: { values: [-30, -20, -10] }, Te: { values: [0] }, dT: { values: [30, 40] }, T3: "Te + dT", t1: "m * 0.5 * (Te - T0) / P", dur: "Lh * m / P", t2: "t1 + dur", t3: "t2 + m * 1 * dT / P" },
          where: dur,
          answer: "P", unit: "cal/dk", decimals: 0,
          distractors: ["Lh * m", "Lh * m / t2", "Lh * m / (t3 - t1)", "Lh * m / (2 * dur)"],
          figure: fig({ tr: "Buz", en: "Ice", de: "Eis" }, "kalorimetre", { sivi: 0.12, buz: 4, termo: true, kapak: true, cls: "liq" }, "daldirma", { tr: "daldırma ısıtıcı", en: "immersion heater", de: "Tauchsieder" }),
          text: {
            tr: "Yalıtılmış bir kaba konan {m} g buz, daldırma bir ısıtıcıyla sabit güçte ısıtılıyor. Buzun erime ısısı 80 cal/g'dır. Sıcaklık–zaman grafiği şekildeki gibi olduğuna göre ısıtıcının suya verdiği güç kaç cal/dk'dır? (Isı kayıpları önemsizdir.)",
            en: "{m} g of ice in an insulated container is heated at constant power by an immersion heater. The latent heat of fusion of ice is 80 cal/g. If the temperature–time graph is as shown, how many cal/min does the heater deliver? (Heat losses are negligible.)",
            de: "{m} g Eis in einem isolierten Gefäß werden mit einem Tauchsieder bei konstanter Leistung erwärmt. Die Schmelzwärme von Eis beträgt 80 cal/g. Wie viele cal/min gibt der Tauchsieder ab, wenn das Temperatur-Zeit-Diagramm wie abgebildet verläuft? (Wärmeverluste sind vernachlässigbar.)",
          },
          steps: {
            tr: ["Sıcaklığın 0 °C'de sabit kaldığı bölüm ({t1}–{t2} dk) buzun erimesidir; süre {t2} − {t1} = {dur} dk.", "Erime için gereken ısı: Q = m · L = {m} · 80 = {=m*80} cal.", "Bu ısı {dur} dakikada verildiğine göre güç: P = Q / t = {=m*80} / {dur} = {P} cal/dk. (Sık hata: tüm süreyi ya da ısıtma bölümlerini de katmak.)"],
            en: ["The flat part at 0 °C ({t1}–{t2} min) is the ice melting; its duration is {t2} − {t1} = {dur} min.", "Heat needed for melting: Q = m · L = {m} · 80 = {=m*80} cal.", "This heat is delivered in {dur} minutes, so the power is P = Q / t = {=m*80} / {dur} = {P} cal/min. (Common mistake: including the whole time or the heating segments.)"],
            de: ["Der waagerechte Abschnitt bei 0 °C ({t1}–{t2} min) ist das Schmelzen des Eises; Dauer: {t2} − {t1} = {dur} min.", "Zum Schmelzen nötige Wärme: Q = m · L = {m} · 80 = {=m*80} cal.", "Diese Wärme wird in {dur} Minuten geliefert, also P = Q / t = {=m*80} / {dur} = {P} cal/min. (Häufiger Fehler: die gesamte Zeit oder die Aufheizabschnitte mitzurechnen.)"],
          },
        },
      ];
    })(),
  });
})();
