// FİZİK · 9. sınıf basınç ve kaldırma — aile-6 kalıpları (Muzaffer-A8, 2026-12-06).
// Basınç: katı basıncı (kolay/orta/zor), U borusunda karışmayan sıvılar, hidrolik (iki adım).
// Kaldırma: kaldırma kuvveti, dinamometre-özkütle, karışmayan sıvılarda askıda cisim, gemi/yük, yüzen kaptan atılan cismin seviye etkisi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 N/kg, su 1 g/cm³.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile6.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const dist = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
  // basit sahne: zemin + (isteğe bağlı) üst etiket
  const sahne = (f, h, yz, zk) => { const s = f.svg(320, h); s.add(f.zemin(zk || "plain", 20, 300, yz)); return s; };

  // ---------- Aile "kati-basinci" (9 | basınç, kolay): P = F / A ----------
  {
    QB.add({
      id: "fiz9-basinc-kati-dogrudan", subject: "fizik", topic: "basinc", grade: 9, level: 1,
      aile: "kati-basinci", unit: "Pa",
      scenarios: [
        { // k1 masadaki kitap (tek yüzey, kütle verilmiş)
          vars: { m: { values: [1, 1.2, 1.5, 2] }, A: { values: [300, 400, 500, 600] }, P: "m * 10 / (A / 10000)", d1: "m * 10 / A", d2: "m / (A / 10000)", d3: "m * 10 / (A / 100)", d4: "m * 10 * A" },
          where: [isInt("P"), ...dist(["P", "d1", "d2", "d3", "d4"], 0)],
          answer: "P", decimals: 0, unit: "Pa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = sahne(f, 156, 100, "parke"); s.add(f.cisimSekli(160, 90, 130, 20, "blok", { et: "m = " + f.$("m") + " kg" }), f.dimH(95, 225, 128, FC(f, "A = " + f.$("A") + " cm²", "A = " + f.$("A") + " cm²", "A = " + f.$("A") + " cm²"), true, true)); return s; },
          text: X((w) => w("Kütlesi {m} kg olan kalın bir kitap, masanın üzerinde düz biçimde duruyor. Kitabın masaya değen yüzeyinin alanı {A} cm² olduğuna göre kitabın masaya uyguladığı basınç kaç Pa'dır? (g = 10 N/kg)",
            "A thick book of mass {m} kg lies flat on a table. The area of the book's surface in contact with the table is {A} cm². What pressure does the book exert on the table, in Pa? (g = 10 N/kg)",
            "Ein dickes Buch der Masse {m} kg liegt flach auf einem Tisch. Die Auflagefläche des Buches beträgt {A} cm². Welchen Druck übt das Buch auf den Tisch aus, in Pa? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Kitabın ağırlığı yüzeye dik kuvvettir: F = m·g = {m} · 10 = {=m*10:1} N.", "The book's weight is the force normal to the surface: F = m·g = {m} · 10 = {=m*10:1} N.", "Die Gewichtskraft wirkt senkrecht auf die Fläche: F = m·g = {m} · 10 = {=m*10:1} N."),
            w("Alan SI'ye çevrilir: A = {A} cm² = {=A/10000} m². Basınç P = F / A = {=m*10:1} / {=A/10000} = {=m*10/(A/10000):0} Pa.", "Convert the area: A = {A} cm² = {=A/10000} m². Pressure P = F / A = {=m*10:1} / {=A/10000} = {=m*10/(A/10000):0} Pa.", "Fläche umrechnen: A = {A} cm² = {=A/10000} m². Druck p = F / A = {=m*10:1} / {=A/10000} = {=m*10/(A/10000):0} Pa."),
          ]),
        },
        { // k2 dört ayaklı fil
          vars: { m: { values: [3, 4, 5, 6] }, A: { values: [500, 600, 800, 1000] }, P: "25000 * m / A", d1: "100000 * m / A", d2: "2500 * m / A", d3: "10 * m / (4 * A)", d4: "6250 * m / A" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 156, 110);
            s.add(f.rect(100, 48, 120, 42, "obj", 16), f.rect(66, 54, 38, 30, "obj", 12), f.polyline([[70, 80], [62, 104]], "ln thick"), f.rect(110, 88, 14, 22, "obj"), f.rect(130, 88, 14, 22, "obj"), f.rect(178, 88, 14, 22, "obj"), f.rect(198, 88, 14, 22, "obj"),
              f.text(160, 69, "m = " + f.$("m") + " t", { halo: true }), f.text(160, 140, FC(f, "her ayağın alanı: " + f.$("A") + " cm²", "area of each foot: " + f.$("A") + " cm²", "Fläche je Fuß: " + f.$("A") + " cm²"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} ton olan bir fil, dört ayağı üzerinde hareketsiz duruyor. Ayaklarının her birinin zemine temas eden alanı {A} cm² ise filin zemine uyguladığı basınç kaç kPa'dır? (Ağırlık dört ayağa eşit dağılır, g = 10 N/kg)",
            "An elephant of mass {m} tonnes stands motionless on its four feet. Each foot touches the ground over an area of {A} cm². What pressure does the elephant exert on the ground, in kPa? (The weight is shared equally among the four feet; g = 10 N/kg)",
            "Ein Elefant mit {m} t Masse steht ruhig auf seinen vier Füßen. Jeder Fuß berührt den Boden mit {A} cm². Welchen Druck übt der Elefant auf den Boden aus, in kPa? (Die Gewichtskraft verteilt sich gleichmäßig auf vier Füße; g = 10 N/kg)")),
          steps: X((w) => [
            w("Ağırlık: F = m·g = {=m*1000:0} kg · 10 = {=m*10000:0} N. Toplam temas alanı: 4 · {A} cm² = {=4*A} cm² = {=4*A/10000} m².", "Weight: F = m·g = {=m*1000:0} kg · 10 = {=m*10000:0} N. Total contact area: 4 · {A} cm² = {=4*A} cm² = {=4*A/10000} m².", "Gewichtskraft: F = m·g = {=m*1000:0} kg · 10 = {=m*10000:0} N. Gesamte Auflagefläche: 4 · {A} cm² = {=4*A} cm² = {=4*A/10000} m²."),
            w("P = F / A = {=m*10000:0} / {=4*A/10000} = {=m*10000/(4*A/10000):0} Pa = {=25000*m/A:1} kPa.", "P = F / A = {=m*10000:0} / {=4*A/10000} = {=m*10000/(4*A/10000):0} Pa = {=25000*m/A:1} kPa.", "p = F / A = {=m*10000:0} / {=4*A/10000} = {=m*10000/(4*A/10000):0} Pa = {=25000*m/A:1} kPa."),
          ]),
        },
        { // k3 ekskavatör, iki palet
          vars: { m: { values: [8, 10, 12, 15, 20] }, A: { values: [2, 2.5, 4, 5] }, P: "5 * m / A", d1: "10 * m / A", d2: "m / (2 * A)", d3: "5000 * m / A", d4: "5 * m * A" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 156, 108);
            s.add(f.rect(88, 90, 144, 18, "obj", 9), f.rect(116, 58, 96, 32, "obj", 4), f.rect(170, 34, 42, 24, "obj", 3), f.polyline([[116, 68], [60, 38], [48, 72]], "ln thick"),
              f.text(150, 74, "m = " + f.$("m") + " t", { halo: true }), f.dimH(88, 232, 126, FC(f, "her palet: A = " + f.$("A") + " m²", "each track: A = " + f.$("A") + " m²", "je Kette: A = " + f.$("A") + " m²"), true, true));
            return s;
          },
          text: X((w) => w("Kütlesi {m} ton olan bir ekskavatör, iki paletiyle yatay zeminde duruyor. Paletlerin her birinin zemine temas eden alanı {A} m² olduğuna göre ekskavatörün zemine uyguladığı basınç kaç kPa'dır? (g = 10 N/kg)",
            "An excavator of mass {m} tonnes stands on level ground on its two tracks. Each track touches the ground over {A} m². What pressure does the excavator exert on the ground, in kPa? (g = 10 N/kg)",
            "Ein Bagger mit {m} t Masse steht auf seinen zwei Ketten auf ebenem Boden. Jede Kette berührt den Boden mit {A} m². Welchen Druck übt der Bagger auf den Boden aus, in kPa? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Ağırlık F = m·g = {=m*1000:0} · 10 = {=m*10000:0} N; toplam temas alanı 2 · {A} = {=2*A:1} m².", "Weight F = m·g = {=m*1000:0} · 10 = {=m*10000:0} N; total contact area 2 · {A} = {=2*A:1} m².", "Gewichtskraft F = m·g = {=m*1000:0} · 10 = {=m*10000:0} N; gesamte Auflagefläche 2 · {A} = {=2*A:1} m²."),
            w("P = F / A = {=m*10000:0} / {=2*A:1} = {=m*10000/(2*A):0} Pa = {=5*m/A:1} kPa.", "P = F / A = {=m*10000:0} / {=2*A:1} = {=m*10000/(2*A):0} Pa = {=5*m/A:1} kPa.", "p = F / A = {=m*10000:0} / {=2*A:1} = {=m*10000/(2*A):0} Pa = {=5*m/A:1} kPa."),
          ]),
        },
        { // k4 buzda paten (tek ayak, ince bıçak)
          vars: { m: { values: [50, 60, 70] }, L: { values: [20, 25, 30] }, w: { values: [2, 3, 4] }, A: "L * w / 10", P: "m / (10 * A)", d1: "m / A", d2: "m / (20 * A)", d3: "m / (100 * A)", d4: "m * 10 / A" },
          where: [isInt("P", 2), "P >= 0.8", ...dist(["P", "d1", "d2", "d3", "d4"], 2)],
          answer: "P", decimals: 2, unit: "MPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 150, 100, "buz");
            s.add(f.polyline([[118, 42], [160, 42], [162, 70], [200, 76], [204, 92], [118, 92]], "ln"), f.rect(114, 94, 96, 6, "obj"), f.line(130, 92, 130, 94), f.line(190, 92, 190, 94),
              f.arrow(140, 6, 140, 40, "acc", 8), f.text(150, 18, "m = " + f.$("m") + " kg", { a: "start", halo: true }), f.text(162, 128, FC(f, "bıçak: " + f.$("L") + " cm × " + f.$("w") + " mm", "blade: " + f.$("L") + " cm × " + f.$("w") + " mm", "Kufe: " + f.$("L") + " cm × " + f.$("w") + " mm"), { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir artistik patenci, buz üzerinde tek ayağının patenine yaslanarak duruyor. Paten bıçağının buza değen kısmı {L} cm uzunluğunda ve {w} mm genişliğindedir. Patenin buza uyguladığı basınç kaç MPa'dır? (1 MPa = 10⁶ Pa, g = 10 N/kg)",
            "A figure skater of mass {m} kg balances on one skate on ice. The part of the blade touching the ice is {L} cm long and {w} mm wide. What pressure does the blade exert on the ice, in MPa? (1 MPa = 10⁶ Pa, g = 10 N/kg)",
            "Eine Eiskunstläuferin mit {m} kg Masse steht auf einem Schlittschuh auf dem Eis. Der Teil der Kufe, der das Eis berührt, ist {L} cm lang und {w} mm breit. Welchen Druck übt die Kufe auf das Eis aus, in MPa? (1 MPa = 10⁶ Pa, g = 10 N/kg)")),
          steps: X((w) => [
            w("F = m·g = {m} · 10 = {=m*10:0} N. Temas alanı A = {L} cm · {=w/10:1} cm = {A:1} cm² = {=A/10000} m².", "F = m·g = {m} · 10 = {=m*10:0} N. Contact area A = {L} cm · {=w/10:1} cm = {A:1} cm² = {=A/10000} m².", "F = m·g = {m} · 10 = {=m*10:0} N. Auflagefläche A = {L} cm · {=w/10:1} cm = {A:1} cm² = {=A/10000} m²."),
            w("P = F / A = {=m*10:0} / {=A/10000} = {=m*10/(A/10000):0} Pa = {P:2} MPa.", "P = F / A = {=m*10:0} / {=A/10000} = {=m*10/(A/10000):0} Pa = {P:2} MPa.", "p = F / A = {=m*10:0} / {=A/10000} = {=m*10/(A/10000):0} Pa = {P:2} MPa."),
          ]),
        },
        { // k5 bisiklet + sürücü, iki lastik
          vars: { m: { values: [60, 75, 80, 90] }, A: { values: [10, 12, 15] }, P: "50 * m / A", d1: "100 * m / A", d2: "5 * m / A", d3: "500 * m / A", d4: "50 * m * A" },
          where: [isInt("P"), "P >= 200", ...dist(["P", "d1", "d2", "d3", "d4"], 0)],
          answer: "P", decimals: 0, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = sahne(f, 150, 108); s.add(f.simgeBuyuk("bike", 160, 86, 2.1), f.text(160, 30, "m = " + f.$("m") + " kg", { halo: true }), f.text(160, 134, FC(f, "her lastiğin temas alanı: " + f.$("A") + " cm²", "contact area of each tyre: " + f.$("A") + " cm²", "Auflagefläche je Reifen: " + f.$("A") + " cm²"), { cls: "mut" })); return s; },
          text: X((w) => w("Bisikletiyle birlikte kütlesi {m} kg olan bir sürücü, yatay yolda dururken iki lastiğin her biri yola {A} cm²'lik alanla değiyor. Ağırlık iki lastiğe eşit dağılıyorsa lastiklerin yola uyguladığı basınç kaç kPa'dır? (g = 10 N/kg)",
            "A cyclist and bicycle together have a mass of {m} kg. Standing on a level road, each of the two tyres touches the road over {A} cm². If the weight is shared equally by the two tyres, what pressure do the tyres exert on the road, in kPa? (g = 10 N/kg)",
            "Radfahrer und Fahrrad haben zusammen {m} kg Masse. Im Stand berührt jeder der beiden Reifen die waagerechte Straße mit {A} cm². Verteilt sich die Gewichtskraft gleichmäßig auf beide Reifen, welchen Druck üben die Reifen auf die Straße aus, in kPa? (g = 10 N/kg)")),
          steps: X((w) => [
            w("F = m·g = {m} · 10 = {=m*10:0} N; toplam temas alanı 2 · {A} cm² = {=2*A} cm² = {=2*A/10000} m².", "F = m·g = {m} · 10 = {=m*10:0} N; total contact area 2 · {A} cm² = {=2*A} cm² = {=2*A/10000} m².", "F = m·g = {m} · 10 = {=m*10:0} N; gesamte Auflagefläche 2 · {A} cm² = {=2*A} cm² = {=2*A/10000} m²."),
            w("P = F / A = {=m*10:0} / {=2*A/10000} = {=m*10/(2*A/10000):0} Pa = {P:0} kPa.", "P = F / A = {=m*10:0} / {=2*A/10000} = {=m*10/(2*A/10000):0} Pa = {P:0} kPa.", "p = F / A = {=m*10:0} / {=2*A/10000} = {=m*10/(2*A/10000):0} Pa = {P:0} kPa."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kati-basinci" (9 | basınç, orta): ters soru — dayanım sınırından alan, kütle ya da kuvvet ----------
  {
    QB.add({
      id: "fiz9-basinc-kati-dayanim-ters", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "kati-basinci", unit: "cm²",
      scenarios: [
        { // k1 ince buz: en küçük levha alanı
          vars: { m: { values: [50, 60, 70, 80] }, P: { values: [20, 25, 40, 50] }, A: "100 * m / P", d1: "10 * m / P", d2: "50 * m / P", d3: "200 * m / P", d4: "m / P" },
          where: [isInt("A"), ...dist(["A", "d1", "d2", "d3", "d4"], 0)],
          answer: "A", decimals: 0, unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = sahne(f, 156, 108, "buz"); s.add(f.rect(96, 100, 128, 8, "obj"), f.kisi(160, 100, 56, 1), f.text(160, 138, FC(f, "tahta levha: A = ?", "wooden board: A = ?", "Holzbrett: A = ?"), { cls: "b", halo: true }), f.text(40, 20, FC(f, "buz: en çok " + f.$("P") + " kPa", "ice: at most " + f.$("P") + " kPa", "Eis: höchstens " + f.$("P") + " kPa"), { a: "start", cls: "mut" }), f.text(300, 20, "m = " + f.$("m") + " kg", { a: "end", cls: "mut" })); return s; },
          text: X((w) => w("Bir gölün buz tabakası, çatlamadan en çok {P} kPa'lık basınca dayanabiliyor. Kütlesi {m} kg olan bir kişi, buzun üzerine yerleştirdiği tahta bir levhanın ortasında hareketsiz duruyor. Levhanın kütlesi ihmal edildiğine göre levhanın buza değen alanı en az kaç cm² olmalıdır? (g = 10 N/kg)",
            "The ice sheet on a lake can bear a pressure of at most {P} kPa without cracking. A person of mass {m} kg stands motionless in the middle of a wooden board laid on the ice. Ignoring the board's mass, what is the smallest area of the board in contact with the ice, in cm²? (g = 10 N/kg)",
            "Die Eisdecke eines Sees hält höchstens {P} kPa Druck aus, ohne zu brechen. Eine Person mit {m} kg Masse steht ruhig in der Mitte eines Holzbretts auf dem Eis. Die Masse des Bretts wird vernachlässigt. Wie groß muss die Auflagefläche des Bretts auf dem Eis mindestens sein, in cm²? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Buza uygulanan kuvvet kişinin ağırlığıdır: F = m·g = {m} · 10 = {=m*10:0} N. Dayanım sınırı P = {P} kPa = {=P*1000:0} Pa.", "The force on the ice is the person's weight: F = m·g = {m} · 10 = {=m*10:0} N. The limit is P = {P} kPa = {=P*1000:0} Pa.", "Die Kraft auf das Eis ist die Gewichtskraft: F = m·g = {m} · 10 = {=m*10:0} N. Grenzdruck p = {P} kPa = {=P*1000:0} Pa."),
            w("A = F / P = {=m*10:0} / {=P*1000:0} = {=m*10/(P*1000):3} m² = {A:0} cm².", "A = F / P = {=m*10:0} / {=P*1000:0} = {=m*10/(P*1000):3} m² = {A:0} cm².", "A = F / p = {=m*10:0} / {=P*1000:0} = {=m*10/(P*1000):3} m² = {A:0} cm²."),
          ]),
        },
        { // k2 vinç destek ayakları: en büyük kütle (ton)
          vars: { P: { values: [100, 150, 200, 250] }, A: { values: [0.2, 0.25, 0.4, 0.5] }, M: "0.4 * P * A", d1: "0.1 * P * A", d2: "P * A", d3: "4 * P * A", d4: "0.04 * P * A" },
          where: [isInt("M", 1), ...dist(["M", "d1", "d2", "d3", "d4"], 1)],
          answer: "M", decimals: 1, unit: "ton", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 150, 106);
            s.add(f.rect(104, 58, 112, 36, "obj", 4), f.rect(168, 34, 40, 24, "obj", 3), f.polyline([[110, 62], [60, 30]], "ln thick"), f.rect(88, 98, 30, 8, "obj"), f.rect(202, 98, 30, 8, "obj"), f.line(104, 94, 104, 98), f.line(216, 94, 216, 98),
              f.text(150, 76, "M = ?", { cls: "b", halo: true }), f.text(160, 132, FC(f, "4 destek ayağı, her biri " + f.$("A") + " m²", "4 outriggers, each " + f.$("A") + " m²", "4 Stützen, je " + f.$("A") + " m²"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir mobil vinç, zemine dört destek ayağıyla oturuyor; ayakların her birinin zemine değen alanı {A} m²'dir. Zemin çökmeden en çok {P} kPa'lık basınca dayanabildiğine göre vinç ve yükünün toplam kütlesi en çok kaç ton olabilir? (Ağırlık dört ayağa eşit dağılır, g = 10 N/kg)",
            "A mobile crane rests on the ground on four outriggers, each touching the ground over {A} m². The ground can bear at most {P} kPa without sinking. What is the largest possible total mass of the crane and its load, in tonnes? (The weight is shared equally by the four outriggers; g = 10 N/kg)",
            "Ein Mobilkran steht auf vier Stützen, die den Boden mit je {A} m² berühren. Der Boden hält höchstens {P} kPa aus, ohne einzusinken. Wie groß darf die Gesamtmasse von Kran und Last höchstens sein, in t? (Die Gewichtskraft verteilt sich gleichmäßig auf die vier Stützen; g = 10 N/kg)")),
          steps: X((w) => [
            w("Toplam temas alanı 4 · {A} = {=4*A:2} m²; taşınabilecek en büyük kuvvet F = P · A = {=P*1000:0} · {=4*A:2} = {=P*1000*4*A:0} N.", "Total contact area 4 · {A} = {=4*A:2} m²; the largest force the ground can carry is F = P · A = {=P*1000:0} · {=4*A:2} = {=P*1000*4*A:0} N.", "Gesamte Auflagefläche 4 · {A} = {=4*A:2} m²; größte tragbare Kraft F = p · A = {=P*1000:0} · {=4*A:2} = {=P*1000*4*A:0} N."),
            w("F = m·g olduğundan m = {=P*1000*4*A/10:0} kg = {M:1} ton.", "Since F = m·g, m = {=P*1000*4*A/10:0} kg = {M:1} tonnes.", "Wegen F = m·g gilt m = {=P*1000*4*A/10:0} kg = {M:1} t."),
          ]),
        },
        { // k3 dolap: kütle
          vars: { P: { values: [1, 1.5, 2, 2.5] }, A: { values: [2000, 2500, 3000, 4000] }, m: "P * A / 100", d1: "P * A / 10", d2: "P * A", d3: "P * A / 1000", d4: "P * A / 10000" },
          where: [isInt("m", 1), "m >= 20", ...dist(["m", "d1", "d2", "d3", "d4"], 1)],
          answer: "m", decimals: 1, unit: "kg", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = sahne(f, 156, 104, "parke"); s.add(f.rect(120, 14, 80, 90, "obj", 2), f.line(160, 14, 160, 104, "thin"), f.dot(154, 60, 2), f.dot(166, 60, 2), f.text(160, 40, "m = ?", { cls: "b", halo: true }), f.dimH(120, 200, 130, FC(f, "taban alanı " + f.$("A") + " cm²", "base area " + f.$("A") + " cm²", "Grundfläche " + f.$("A") + " cm²"), true, true)); return s; },
          text: X((w) => w("Taban alanı {A} cm² olan boş bir dolap, yatay zemine tabanı üzerinde oturuyor ve zemine {P} kPa basınç uyguluyor. Dolabın kütlesi kaç kg'dır? (g = 10 N/kg)",
            "An empty cupboard with a base area of {A} cm² stands on its base on level ground and exerts a pressure of {P} kPa on it. What is the mass of the cupboard, in kg? (g = 10 N/kg)",
            "Ein leerer Schrank mit {A} cm² Grundfläche steht auf waagerechtem Boden und übt {P} kPa Druck auf ihn aus. Wie groß ist die Masse des Schranks, in kg? (g = 10 N/kg)")),
          steps: X((w) => [
            w("P = F / A olduğundan F = P · A = {=P*1000:0} Pa · {=A/10000:2} m² = {=P*1000*A/10000:1} N.", "Since P = F / A, F = P · A = {=P*1000:0} Pa · {=A/10000:2} m² = {=P*1000*A/10000:1} N.", "Wegen p = F / A gilt F = p · A = {=P*1000:0} Pa · {=A/10000:2} m² = {=P*1000*A/10000:1} N."),
            w("Kuvvet ağırlığa eşittir: m = F / g = {=P*1000*A/10000:1} / 10 = {m:1} kg.", "The force equals the weight: m = F / g = {=P*1000*A/10000:1} / 10 = {m:1} kg.", "Die Kraft ist die Gewichtskraft: m = F / g = {=P*1000*A/10000:1} / 10 = {m:1} kg."),
          ]),
        },
        { // k4 otomobil lastiği: bir lastiğin temas alanı
          vars: { m: { values: [1000, 1200, 1500, 1600] }, P: { values: [200, 250, 300, 400] }, A: "25 * m / P", d1: "100 * m / P", d2: "250 * m / P", d3: "12.5 * m / P", d4: "2.5 * m / P" },
          where: [isInt("A"), ...dist(["A", "d1", "d2", "d3", "d4"], 0)],
          answer: "A", decimals: 0, unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = sahne(f, 150, 106); s.add(f.car(80, 102, 160, ""), f.text(160, 54, "m = " + f.$("m") + " kg", { halo: true }), f.text(160, 134, FC(f, "yol: P = " + f.$("P") + " kPa", "road: P = " + f.$("P") + " kPa", "Straße: p = " + f.$("P") + " kPa"), { cls: "mut" })); return s; },
          text: X((w) => w("Kütlesi {m} kg olan bir otomobil, yatay yolda dört lastiği üzerinde duruyor. Lastiklerin yola uyguladığı basınç {P} kPa'dır. Ağırlık dört lastiğe eşit dağıldığına göre bir lastiğin yola değen alanı kaç cm²'dir? (g = 10 N/kg)",
            "A car of mass {m} kg stands on a level road on its four tyres, which exert a pressure of {P} kPa on the road. If the weight is shared equally by the four tyres, what is the contact area of one tyre, in cm²? (g = 10 N/kg)",
            "Ein Auto mit {m} kg Masse steht auf ebener Straße auf seinen vier Reifen, die {P} kPa Druck auf die Straße ausüben. Verteilt sich die Gewichtskraft gleichmäßig auf die vier Reifen, wie groß ist die Auflagefläche eines Reifens, in cm²? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Bir lastiğe düşen kuvvet F = m·g / 4 = {=m*10:0} / 4 = {=m*10/4:1} N.", "The force on one tyre is F = m·g / 4 = {=m*10:0} / 4 = {=m*10/4:1} N.", "Die Kraft auf einen Reifen ist F = m·g / 4 = {=m*10:0} / 4 = {=m*10/4:1} N."),
            w("A = F / P = {=m*10/4:1} / {=P*1000:0} = {=m*10/4/(P*1000):4} m² = {A:0} cm².", "A = F / P = {=m*10/4:1} / {=P*1000:0} = {=m*10/4/(P*1000):4} m² = {A:0} cm².", "A = F / p = {=m*10/4:1} / {=P*1000:0} = {=m*10/4/(P*1000):4} m² = {A:0} cm²."),
          ]),
        },
        { // k5 raptiye: tahtaya batmak için gereken kuvvet
          vars: { P: { values: [100, 150, 200] }, A: { values: [0.05, 0.1, 0.2] }, F: "P * A", d1: "P / A", d2: "P * A / 1000", d3: "P * A * 1000", d4: "P * A * 10" },
          where: [isInt("F", 1), ...dist(["F", "d1", "d2", "d3", "d4"], 1)],
          answer: "F", decimals: 1, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = sahne(f, 150, 108, "parke"); s.add(f.rect(138, 38, 44, 7, "obj", 3), f.rect(156, 45, 8, 20, "obj"), f.poly([[156, 65], [164, 65], [160, 106]], "obj"), f.arrow(160, 6, 160, 36, "acc", 8), f.text(172, 20, "F = ?", { a: "start", cls: "b", halo: true }), f.text(160, 134, FC(f, "uç alanı: " + f.$("A") + " mm²", "tip area: " + f.$("A") + " mm²", "Spitzenfläche: " + f.$("A") + " mm²"), { cls: "mut" })); return s; },
          text: X((w) => w("Bir raptiyenin ucu, tahtaya batabilmek için tahtayı en az {P} MPa'lık bir basınçla zorlamalıdır. Raptiyenin ucunun alanı {A} mm² ise raptiyeyi tahtaya batırmak için başparmakla uygulanması gereken en küçük kuvvet kaç N'dur? (1 MPa = 10⁶ Pa, 1 mm² = 10⁻⁶ m²)",
            "To penetrate wood, the tip of a drawing pin has to press on the wood with a pressure of at least {P} MPa. If the area of the tip is {A} mm², what is the smallest force, in N, the thumb must apply to push the pin into the wood? (1 MPa = 10⁶ Pa, 1 mm² = 10⁻⁶ m²)",
            "Damit eine Reißzwecke ins Holz eindringt, muss ihre Spitze mit mindestens {P} MPa auf das Holz drücken. Die Spitze hat {A} mm² Fläche. Wie groß muss die Kraft des Daumens mindestens sein, in N? (1 MPa = 10⁶ Pa, 1 mm² = 10⁻⁶ m²)")),
          steps: X((w) => [
            w("Birimler: P = {P} MPa = {=P*1000000:0} Pa, A = {A} mm² = {=A/1000000:7} m².", "Units: P = {P} MPa = {=P*1000000:0} Pa, A = {A} mm² = {=A/1000000:7} m².", "Einheiten: p = {P} MPa = {=P*1000000:0} Pa, A = {A} mm² = {=A/1000000:7} m²."),
            w("F = P · A = {=P*1000000:0} · {=A/1000000:7} = {F:1} N.", "F = P · A = {=P*1000000:0} · {=A/1000000:7} = {F:1} N.", "F = p · A = {=P*1000000:0} · {=A/1000000:7} = {F:1} N."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kati-basinci" (9 | basınç, zor): kesme, katmanlı sütun, ayak sayısı, yüzey değişimi (iki adım) ----------
  {
    QB.add({
      id: "fiz9-basinc-kati-kesme-degisim", subject: "fizik", topic: "basinc", grade: 9, level: 3,
      aile: "kati-basinci", unit: "kPa",
      scenarios: [
        { // k1 betondan blok: üst 1/n kısmı kesilip atılıyor
          vars: { m: { values: [20, 30, 40, 60, 80] }, A: { values: [200, 250, 400, 500] }, n: { values: [2, 4, 5] }, P1: "100 * m / A", P: "P1 * (n - 1) / n", d1: "P1", d2: "P1 / n", d3: "P1 * (n + 1) / n", d4: "P1 * n" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 156, 112), H = 84, top = 112 - H, hc = H / v.n;
            s.add(f.rect(110, top, 100, H, "obj", 2), f.dashed(96, top + hc, 224, top + hc), f.rect(110, top, 100, hc, "ghost"), f.text(160, top + hc / 2, FC(f, "kesilip atılacak", "cut off and removed", "wird abgeschnitten"), { size: 10, halo: true }),
              f.text(160, top + hc + (H - hc) / 2, "m = " + f.$("m") + " kg", { halo: true }), f.text(236, top + hc / 2, FC(f, "1/" + f.$("n"), "1/" + f.$("n"), "1/" + f.$("n")), { a: "start", cls: "mut" }), f.dimH(110, 210, 134, "A = " + f.$("A") + " cm²", true, true));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg, taban alanı {A} cm² olan türdeş, dikdörtgenler prizması biçimli bir beton blok, tabanı üzerinde yatay zeminde duruyor. Bloğun üstteki, yüksekliğin 1/{n} oranındaki kısmı yatay bir kesitle kesilip bloktan ayrılıyor. Geriye kalan parçanın zemine uyguladığı basınç kaç kPa'dır? (g = 10 N/kg)",
            "A uniform concrete block shaped like a rectangular prism, with a mass of {m} kg and a base area of {A} cm², stands on its base on level ground. The top 1/{n} of its height is cut off horizontally and removed. What pressure does the remaining piece exert on the ground, in kPa? (g = 10 N/kg)",
            "Ein homogener quaderförmiger Betonblock mit {m} kg Masse und {A} cm² Grundfläche steht auf seiner Grundfläche auf ebenem Boden. Das oberste 1/{n} seiner Höhe wird waagerecht abgeschnitten und entfernt. Welchen Druck übt das Reststück auf den Boden aus, in kPa? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Blok türdeş ve kesit sabit olduğundan kalan kütle, kalan yükseklikle orantılıdır: m' = m · ({n} − 1) / {n} = {=m*(n-1)/n:1} kg.", "The block is uniform with a constant cross-section, so the remaining mass is proportional to the remaining height: m' = m · ({n} − 1) / {n} = {=m*(n-1)/n:1} kg.", "Der Block ist homogen mit konstantem Querschnitt, die Restmasse ist also proportional zur Resthöhe: m' = m · ({n} − 1) / {n} = {=m*(n-1)/n:1} kg."),
            w("Taban alanı değişmez: P = m'·g / A = {=m*(n-1)/n*10:1} / {=A/10000} = {=m*(n-1)/n*10/(A/10000):0} Pa = {P:1} kPa.", "The base area is unchanged: P = m'·g / A = {=m*(n-1)/n*10:1} / {=A/10000} = {=m*(n-1)/n*10/(A/10000):0} Pa = {P:1} kPa.", "Die Grundfläche bleibt gleich: p = m'·g / A = {=m*(n-1)/n*10:1} / {=A/10000} = {=m*(n-1)/n*10/(A/10000):0} Pa = {P:1} kPa."),
          ]),
        },
        { // k2 beton temel + tuğla duvar (katmanlı sütun)
          vars: { r1: { values: [2400, 2500] }, h1: { values: [1, 2] }, r2: { values: [1600, 1800, 2000] }, h2: { values: [2, 3, 4] }, P: "10 * (r1 * h1 + r2 * h2) / 1000", d1: "10 * r2 * h2 / 1000", d2: "10 * r1 * h1 / 1000", d3: "P / 10", d4: "10 * (r1 + r2) * (h1 + h2) / 2 / 1000" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 150, 112), t2 = v.h2 * 15, t1 = v.h1 * 15;
            s.add(f.rect(130, 112 - t1, 80, t1, "obj"), f.rect(130, 112 - t1 - t2, 80, t2, "ghost"), f.line(130, 112 - t1 - t2, 210, 112 - t1 - t2),
              f.text(170, 112 - t1 / 2, FC(f, "beton temel", "concrete base", "Betonfundament"), { size: 10, halo: true }), f.text(170, 112 - t1 - t2 / 2, FC(f, "tuğla duvar", "brick wall", "Ziegelwand"), { size: 10, halo: true }),
              f.text(218, 112 - t1 / 2, "ρ₁ = " + f.$("r1"), { a: "start", size: 10, cls: "mut" }), f.text(218, 112 - t1 - t2 / 2, "ρ₂ = " + f.$("r2"), { a: "start", size: 10, cls: "mut" }),
              f.dimV(116, 112 - t1, 112, "h₁ = " + f.$("h1") + " m", true, true), f.dimV(116, 112 - t1 - t2, 112 - t1, "h₂ = " + f.$("h2") + " m", true, true));
            return s;
          },
          text: X((w) => w("Bir bahçe duvarı, özkütlesi {r1} kg/m³ olan {h1} m yüksekliğinde bir beton temel ile onun üstündeki özkütlesi {r2} kg/m³ olan {h2} m yüksekliğinde bir tuğla duvardan oluşuyor. Temel ve duvarın yatay kesiti aynıdır ve her ikisi de türdeştir. Temelin zemine uyguladığı basınç kaç kPa'dır? (g = 10 N/kg)",
            "A garden wall consists of a concrete base {h1} m high with a density of {r1} kg/m³ and, on top of it, a brick wall {h2} m high with a density of {r2} kg/m³. The base and the wall have the same horizontal cross-section and both are uniform. What pressure does the base exert on the ground, in kPa? (g = 10 N/kg)",
            "Eine Gartenmauer besteht aus einem {h1} m hohen Betonfundament mit der Dichte {r1} kg/m³ und einer darauf stehenden, {h2} m hohen Ziegelwand mit der Dichte {r2} kg/m³. Fundament und Wand haben denselben waagerechten Querschnitt und sind homogen. Welchen Druck übt das Fundament auf den Boden aus, in kPa? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Türdeş prizmada basınç P = ρ·g·h'dır (kesit alanı sadeleşir). Duvarın temele uyguladığı basınç: P₂ = {r2} · 10 · {h2} = {=r2*10*h2:0} Pa.", "In a uniform prism the pressure is P = ρ·g·h (the cross-section cancels). Pressure of the wall on the base: P₂ = {r2} · 10 · {h2} = {=r2*10*h2:0} Pa.", "Im homogenen Prisma ist p = ρ·g·h (der Querschnitt kürzt sich). Druck der Wand auf das Fundament: p₂ = {r2} · 10 · {h2} = {=r2*10*h2:0} Pa."),
            w("Temelin kendi ağırlığından gelen basınç: P₁ = {r1} · 10 · {h1} = {=r1*10*h1:0} Pa. Zemindeki toplam basınç P = P₁ + P₂ = {=10*(r1*h1+r2*h2):0} Pa = {P:1} kPa.", "Pressure from the base's own weight: P₁ = {r1} · 10 · {h1} = {=r1*10*h1:0} Pa. Total pressure on the ground P = P₁ + P₂ = {=10*(r1*h1+r2*h2):0} Pa = {P:1} kPa.", "Druck durch das Eigengewicht des Fundaments: p₁ = {r1} · 10 · {h1} = {=r1*10*h1:0} Pa. Gesamtdruck auf den Boden p = p₁ + p₂ = {=10*(r1*h1+r2*h2):0} Pa = {P:1} kPa."),
          ]),
        },
        { // k3 dikey kesilip üst üste konan parçalar
          vars: { m: { values: [12, 18, 24, 30, 36, 40] }, A: { values: [150, 200, 300, 400, 600] }, n: { values: [2, 3, 4] }, P1: "100 * m / A", P: "P1 * n / (n - 1)", d1: "P1", d2: "P1 * (2 * n - 1) / n", d3: "P1 * (n - 1) / n", d4: "P1 * (n + 2) / (n + 1)" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 150, 108), wb = 140 * (v.n - 1) / v.n, ws = 140 / v.n, x0 = 90;
            s.add(f.rect(x0, 68, wb, 40, "obj"), f.rect(x0, 28, ws, 40, "ghost"), f.text(x0 + wb / 2, 88, FC(f, "büyük parça", "larger piece", "größeres Stück"), { size: 10, halo: true }), f.text(x0 + ws / 2, 48, FC(f, "küçük", "small", "klein"), { size: 10, halo: true }),
              f.dimH(x0, x0 + wb, 128, FC(f, "alt parçanın taban alanı A′", "base area A′ of the lower piece", "Grundfläche A′ des unteren Stücks"), true, true), f.text(x0 + wb + 12, 48, "A/" + f.$("n"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg ve taban alanı {A} cm² olan türdeş bir beton blok, düşey bir kesitle, taban alanı bütünün 1/{n} oranında olan küçük bir parça ile kalan büyük parçaya ayrılıyor. Küçük parça, büyük parçanın üst yüzeyine (tamamen onun üstünde kalacak biçimde) konuyor. Büyük parçanın zemine uyguladığı basınç kaç kPa'dır? (g = 10 N/kg)",
            "A uniform concrete block of mass {m} kg and base area {A} cm² is split by a vertical cut into a small piece, whose base is 1/{n} of the whole base, and a larger piece. The small piece is placed on top of the larger piece (completely on its upper face). What pressure does the larger piece exert on the ground, in kPa? (g = 10 N/kg)",
            "Ein homogener Betonblock mit {m} kg Masse und {A} cm² Grundfläche wird durch einen senkrechten Schnitt in ein kleines Stück mit 1/{n} der Grundfläche und ein größeres Stück geteilt. Das kleine Stück wird (vollständig) auf die Oberseite des größeren gelegt. Welchen Druck übt das größere Stück auf den Boden aus, in kPa? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Alt parçanın taban alanı A' = A · ({n} − 1) / {n} = {=A*(n-1)/n:1} cm² = {=A*(n-1)/n/10000} m².", "The lower piece has base area A' = A · ({n} − 1) / {n} = {=A*(n-1)/n:1} cm² = {=A*(n-1)/n/10000} m².", "Die Grundfläche des unteren Stücks ist A' = A · ({n} − 1) / {n} = {=A*(n-1)/n:1} cm² = {=A*(n-1)/n/10000} m²."),
            w("Zemine iki parçanın toplam ağırlığı (m·g = {=m*10:0} N) alt parçanın tabanından iletilir: P = m·g / A' = {=m*10/(A*(n-1)/n/10000):0} Pa = {P:1} kPa.", "The weight of both pieces (m·g = {=m*10:0} N) is transmitted through the lower piece's base: P = m·g / A' = {=m*10/(A*(n-1)/n/10000):0} Pa = {P:1} kPa.", "Die Gewichtskraft beider Stücke (m·g = {=m*10:0} N) wird über die Grundfläche des unteren Stücks übertragen: p = m·g / A' = {=m*10/(A*(n-1)/n/10000):0} Pa = {P:1} kPa."),
          ]),
        },
        { // k4 masa: bir ayak kısa, üç ayak üzerinde duruyor
          vars: { ma: { values: [10, 15, 20] }, my: { values: [20, 25, 30, 40, 50] }, a: { values: [4, 5, 6, 8] }, mt: "ma + my", P3: "100 * mt / (3 * a)", P4: "25 * mt / a", D: "25 * mt / (3 * a)", d1: "P3", d2: "P4", d3: "P3 + P4", d4: "2 * D" },
          where: [isInt("D", 1), ...dist(["D", "d1", "d2", "d3", "d4"], 1)],
          answer: "D", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 150, 106);
            s.add(f.rect(100, 40, 120, 7, "obj"), f.rect(106, 47, 6, 59, "obj"), f.rect(130, 47, 6, 59, "obj"), f.rect(190, 47, 6, 59, "obj"), f.rect(208, 47, 6, 50, "obj"), f.cisimSekli(160, 28, 64, 24, "blok", { et: "m = " + f.$("my") + " kg", size: 9 }),
              f.text(238, 98, FC(f, "kısa ayak", "short leg", "kurzes Bein"), { a: "start", size: 10, cls: "mut" }), f.text(160, 132, FC(f, "masa " + f.$("ma") + " kg, her ayak " + f.$("a") + " cm²", "table " + f.$("ma") + " kg, each leg " + f.$("a") + " cm²", "Tisch " + f.$("ma") + " kg, je Bein " + f.$("a") + " cm²"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Kütlesi {ma} kg olan dört ayaklı bir masanın üzerine kütlesi {my} kg olan bir bilgisayar konuyor. Masanın ayaklarından biri diğerlerinden kısa olduğu için masa yalnız üç ayağı üzerinde duruyor. Ayakların her birinin zemine değen alanı {a} cm² olduğuna göre dört ayağı da zemine değseydi olacak duruma kıyasla zemine uygulanan basınç kaç kPa artmıştır? (Ağırlık, zemine değen ayaklara eşit dağılır; g = 10 N/kg)",
            "A computer of mass {my} kg is placed on a four-legged table of mass {ma} kg. One leg is shorter than the others, so the table stands on only three legs. Each leg touches the ground over {a} cm². By how many kPa is the pressure on the ground greater than it would have been if all four legs had touched the ground? (The weight is shared equally by the legs that touch the ground; g = 10 N/kg)",
            "Ein Computer mit {my} kg Masse steht auf einem vierbeinigen Tisch mit {ma} kg Masse. Ein Bein ist kürzer als die anderen, deshalb steht der Tisch nur auf drei Beinen. Jedes Bein berührt den Boden mit {a} cm². Um wie viel kPa ist der Druck auf den Boden größer, als wenn alle vier Beine den Boden berührten? (Die Gewichtskraft verteilt sich gleichmäßig auf die Beine mit Bodenkontakt; g = 10 N/kg)")),
          steps: X((w) => [
            w("Toplam ağırlık F = ({ma} + {my}) · 10 = {=mt*10:0} N. Üç ayakla: P₃ = F / (3a) = {=mt*10:0} / {=3*a/10000} = {=mt*10/(3*a/10000):0} Pa.", "Total weight F = ({ma} + {my}) · 10 = {=mt*10:0} N. On three legs: P₃ = F / (3a) = {=mt*10:0} / {=3*a/10000} = {=mt*10/(3*a/10000):0} Pa.", "Gesamte Gewichtskraft F = ({ma} + {my}) · 10 = {=mt*10:0} N. Auf drei Beinen: p₃ = F / (3a) = {=mt*10:0} / {=3*a/10000} = {=mt*10/(3*a/10000):0} Pa."),
            w("Dört ayakla: P₄ = F / (4a) = {=mt*10/(4*a/10000):0} Pa. Artış ΔP = P₃ − P₄ = {=mt*10/(3*a/10000)-mt*10/(4*a/10000):0} Pa = {D:1} kPa.", "On four legs: P₄ = F / (4a) = {=mt*10/(4*a/10000):0} Pa. Increase ΔP = P₃ − P₄ = {=mt*10/(3*a/10000)-mt*10/(4*a/10000):0} Pa = {D:1} kPa.", "Auf vier Beinen: p₄ = F / (4a) = {=mt*10/(4*a/10000):0} Pa. Zunahme Δp = p₃ − p₄ = {=mt*10/(3*a/10000)-mt*10/(4*a/10000):0} Pa = {D:1} kPa."),
          ]),
        },
        { // k5 kayak ve bot: kar üzerindeki basınç farkı
          vars: { m: { values: [60, 70, 80] }, As: { values: [250, 300, 400] }, Ak: { values: [1500, 2000, 2500] }, Ps: "50 * m / As", Pk: "50 * m / Ak", D: "Ps - Pk", d1: "Ps", d2: "Pk", d3: "Ps + Pk", d4: "2 * D" },
          where: [isInt("D", 1), ...dist(["D", "d1", "d2", "d3", "d4"], 1)],
          answer: "D", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = sahne(f, 156, 102, "kar");
            s.add(f.kisi(90, 100, 56, 1), f.rect(42, 97, 96, 3, "obj"), f.kisi(236, 100, 56, 1), f.rect(220, 97, 14, 3, "obj"), f.rect(238, 97, 14, 3, "obj"),
              f.text(90, 134, FC(f, "kayak: " + f.$("Ak") + " cm²", "ski: " + f.$("Ak") + " cm²", "Ski: " + f.$("Ak") + " cm²"), { size: 10, cls: "mut" }), f.text(236, 134, FC(f, "bot: " + f.$("As") + " cm²", "boot: " + f.$("As") + " cm²", "Stiefel: " + f.$("As") + " cm²"), { size: 10, cls: "mut" }), f.text(160, 24, "m = " + f.$("m") + " kg", { halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir kayakçı, kayaklarını ayağına takmış hâlde kar üzerinde duruyor; iki kayağın her birinin kara değen alanı {Ak} cm²'dir. Kayakçı kayaklarını çıkarıp aynı yerde botlarıyla duruyor; botların her birinin kara değen alanı {As} cm²'dir. Kayakçının kara uyguladığı basınç kaç kPa artmıştır? (Ekipman kütlesi ihmal edilir, ağırlık iki ayağa eşit dağılır; g = 10 N/kg)",
            "A skier of mass {m} kg stands on snow on skis; each of the two skis touches the snow over {Ak} cm². The skier takes the skis off and stands on the snow in boots; each boot touches the snow over {As} cm². By how many kPa has the pressure on the snow increased? (Ignore the mass of the equipment; the weight is shared equally by the two feet; g = 10 N/kg)",
            "Ein Skifahrer mit {m} kg Masse steht auf Skiern im Schnee; jeder der zwei Ski berührt den Schnee mit {Ak} cm². Er nimmt die Ski ab und steht in Stiefeln im Schnee; jeder Stiefel berührt den Schnee mit {As} cm². Um wie viel kPa hat der Druck auf den Schnee zugenommen? (Die Masse der Ausrüstung wird vernachlässigt; die Gewichtskraft verteilt sich gleichmäßig auf die zwei Füße; g = 10 N/kg)")),
          steps: X((w) => [
            w("Ağırlık F = {m} · 10 = {=m*10:0} N. Kayakla: P₁ = F / (2 · {Ak} cm²) = {=m*10/(2*Ak/10000):0} Pa = {Pk:2} kPa.", "Weight F = {m} · 10 = {=m*10:0} N. On skis: P₁ = F / (2 · {Ak} cm²) = {=m*10/(2*Ak/10000):0} Pa = {Pk:2} kPa.", "Gewichtskraft F = {m} · 10 = {=m*10:0} N. Mit Ski: p₁ = F / (2 · {Ak} cm²) = {=m*10/(2*Ak/10000):0} Pa = {Pk:2} kPa."),
            w("Botla: P₂ = F / (2 · {As} cm²) = {=m*10/(2*As/10000):0} Pa = {Ps:2} kPa. Artış ΔP = P₂ − P₁ = {D:1} kPa.", "In boots: P₂ = F / (2 · {As} cm²) = {=m*10/(2*As/10000):0} Pa = {Ps:2} kPa. Increase ΔP = P₂ − P₁ = {D:1} kPa.", "In Stiefeln: p₂ = F / (2 · {As} cm²) = {=m*10/(2*As/10000):0} Pa = {Ps:2} kPa. Zunahme Δp = p₂ − p₁ = {D:1} kPa."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "u-boru-sivi" (9 | basınç, orta): U borusunda karışmayan sıvılar, ara yüzey hizasında basınç eşitliği ----------
  {
    // U borusu şekli: o {yLA, yRA, A, yLB, B, yRC, C, ad: {sol, sag}, dim}; yükseklik etiketleri yazı olarak verilir
    const uSekil = (f, o) => {
      const x1 = 120, x2 = 220, t = Object.assign({ x1, x2 }, o.tube), s = f.svg(360, 236);
      s.add(f.uTube(t), f.dashed(x1 - 52, t.yLA, x2 + 52, t.yLA));
      if (t.yLB !== undefined) s.add(f.dimV(x1 - 38, t.yLB, t.yLA, "", true), f.text(x1 - 46, (t.yLB + t.yLA) / 2, o.hB, { a: "end", cls: "mut", halo: true }));
      if (t.yRC !== undefined) s.add(f.dimV(x2 + 30, t.yRC, t.yRA, "", false), f.text(x2 + 38, (t.yRC + t.yRA) / 2, o.hC, { a: "start", cls: "mut", halo: true }));
      if (t.yRA !== t.yLA) s.add(f.dashed(x2 + 14, t.yRA, x2 + 62, t.yRA), f.dimV(x2 + 56, Math.min(t.yRA, t.yLA), Math.max(t.yRA, t.yLA), "", false), f.text(x2 + 64, (t.yRA + t.yLA) / 2 + 10, o.dEt, { a: "start", cls: "mut", halo: true }));
      s.add(f.text(x1, 22, o.adSol, { size: 11, halo: true }), f.text(x2, 22, o.adSag, { size: 11, halo: true }));
      return s;
    };
    QB.add({
      id: "fiz9-basinc-u-boru-karismayan", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "u-boru-sivi", unit: "g/cm³",
      scenarios: [
        { // k1 iki kolda farklı sıvı, cıva seviyeleri eşit: bilinmeyen sıvının özkütlesi
          vars: { rc: { values: [1.2, 1.5, 1.6] }, hC: { values: [8, 10, 12, 16] }, hB: "rc * hC / 0.8", d1: "0.8 * hC / hB", d2: "hB / hC", d3: "0.8 * (hB + hC) / hC", d4: "hC / hB" },
          where: [isInt("hB"), "hB <= 30", ...dist(["rc", "d1", "d2", "d3", "d4"], 2)],
          answer: "rc", decimals: 2, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const px = 2.6, y = 140; return uSekil(f, { tube: { yLA: y, yRA: y, A: "liq3-stroke", yLB: y - v.hB * px, B: "liq2-stroke", yRC: y - v.hC * px, C: "liq-stroke" }, hB: "h = " + f.$("hB") + " cm", hC: "h = " + f.$("hC") + " cm", adSol: FC(f, "yağ", "oil", "Öl"), adSag: FC(f, "X sıvısı", "liquid X", "Flüssigkeit X") }); },
          text: X((w) => w("Düşey, iki ucu açık bir U borusunda cıva vardır. Sol koluna özkütlesi 0,8 g/cm³ olan {hB} cm yüksekliğinde yağ, sağ koluna cıvayla ve yağla karışmayan X sıvısından {hC} cm yüksekliğinde konulduğunda iki koldaki cıva yüzeyleri aynı yatay düzlemde kalıyor. X sıvısının özkütlesi kaç g/cm³'tür?",
            "A vertical U-tube open at both ends contains mercury. When a {hB} cm column of oil of density 0.8 g/cm³ is poured into the left arm and a {hC} cm column of a liquid X, which mixes with neither mercury nor oil, is poured into the right arm, the mercury surfaces in the two arms stay at the same horizontal level. What is the density of liquid X, in g/cm³?",
            "In einem senkrechten, beidseitig offenen U-Rohr befindet sich Quecksilber. Gießt man in den linken Schenkel eine {hB} cm hohe Säule Öl der Dichte 0,8 g/cm³ und in den rechten Schenkel eine {hC} cm hohe Säule einer Flüssigkeit X, die sich weder mit Quecksilber noch mit Öl mischt, so liegen die Quecksilberspiegel in beiden Schenkeln auf gleicher Höhe. Wie groß ist die Dichte der Flüssigkeit X, in g/cm³?")),
          steps: X((w) => [
            w("Cıva yüzeyleri aynı düzlemde olduğundan o düzlemde iki koldaki sıvı sütunlarının basıncı eşittir: ρ<sub>yağ</sub>·g·h<sub>B</sub> = ρ<sub>X</sub>·g·h<sub>C</sub>.", "Because the mercury surfaces are level, the pressures of the two liquid columns at that level are equal: ρ<sub>oil</sub>·g·h<sub>B</sub> = ρ<sub>X</sub>·g·h<sub>C</sub>.", "Da die Quecksilberspiegel gleich hoch liegen, sind die Drücke der beiden Flüssigkeitssäulen dort gleich: ρ<sub>Öl</sub>·g·h<sub>B</sub> = ρ<sub>X</sub>·g·h<sub>C</sub>."),
            w("ρ<sub>X</sub> = 0,8 · {hB} / {hC} = {rc:2} g/cm³.", "ρ<sub>X</sub> = 0.8 · {hB} / {hC} = {rc:2} g/cm³.", "ρ<sub>X</sub> = 0,8 · {hB} / {hC} = {rc:2} g/cm³."),
          ]),
        },
        { // k2 tuzlu su tabanlı U borusu: sol koldaki yağ sütununun yüksekliği
          vars: { ry: { values: [0.8, 0.9] }, D: { values: [3, 6, 9, 12] }, hy: "1.2 * D / ry", d1: "D", d2: "D * ry / 1.2", d3: "D / ry", d4: "1.2 * D * ry" },
          where: [isInt("hy"), ...dist(["hy", "d1", "d2", "d3", "d4"], 1)],
          answer: "hy", decimals: 0, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const px = 3, yLA = 140; return uSekil(f, { tube: { yLA, yRA: yLA - v.D * px, A: "liq-stroke", yLB: yLA - v.hy * px, B: "liq2-stroke" }, hB: "h = ?", dEt: FC(f, "Δh = " + f.$("D") + " cm", "Δh = " + f.$("D") + " cm", "Δh = " + f.$("D") + " cm"), adSol: FC(f, "yağ", "oil", "Öl"), adSag: FC(f, "tuzlu su", "brine", "Salzwasser") }); },
          text: X((w) => w("Düşey, iki ucu açık bir U borusunda özkütlesi 1,2 g/cm³ olan tuzlu su vardır. Sol koldaki tuzlu suyun üzerine özkütlesi {ry} g/cm³ olan, tuzlu suyla karışmayan bir yağ dökülünce sağ koldaki tuzlu su yüzeyi, sol koldaki tuzlu su–yağ ara yüzeyinden {D} cm yüksekte dengeye geliyor. Yağ sütununun yüksekliği kaç cm'dir?",
            "A vertical U-tube open at both ends contains brine of density 1.2 g/cm³. When an oil of density {ry} g/cm³, which does not mix with brine, is poured on top of the brine in the left arm, the brine surface in the right arm settles {D} cm above the brine–oil interface in the left arm. How high is the oil column, in cm?",
            "Ein senkrechtes, beidseitig offenes U-Rohr enthält Salzwasser der Dichte 1,2 g/cm³. Gießt man auf das Salzwasser im linken Schenkel ein mit Salzwasser nicht mischbares Öl der Dichte {ry} g/cm³, so stellt sich der Salzwasserspiegel im rechten Schenkel {D} cm über der Grenzfläche Salzwasser–Öl im linken Schenkel ein. Wie hoch ist die Ölsäule, in cm?")),
          steps: X((w) => [
            w("Sol koldaki ara yüzey hizasında basınçlar eşittir: yağ sütununun basıncı = sağ koldaki {D} cm'lik tuzlu su sütununun basıncı.", "At the level of the left-hand interface the pressures are equal: the pressure of the oil column = the pressure of the {D} cm brine column in the right arm.", "In Höhe der linken Grenzfläche sind die Drücke gleich: Druck der Ölsäule = Druck der {D} cm hohen Salzwassersäule im rechten Schenkel."),
            w("ρ<sub>yağ</sub>·h<sub>y</sub> = ρ<sub>tuzlu</sub>·Δh ⇒ h<sub>y</sub> = 1,2 · {D} / {ry} = {hy:0} cm.", "ρ<sub>oil</sub>·h<sub>y</sub> = ρ<sub>brine</sub>·Δh ⇒ h<sub>y</sub> = 1.2 · {D} / {ry} = {hy:0} cm.", "ρ<sub>Öl</sub>·h<sub>y</sub> = ρ<sub>Salz</sub>·Δh ⇒ h<sub>y</sub> = 1,2 · {D} / {ry} = {hy:0} cm."),
          ]),
        },
        { // k3 cıva tabanı: sol kolda su (bilinmeyen yükseklik), sağ kolda yağ
          vars: { hy: { values: [10, 15, 20, 25] }, D: { values: [1, 1.5, 2, 2.5] }, hs: "0.8 * hy + 13.6 * D", d1: "hy + 13.6 * D", d2: "0.8 * hy + D", d3: "hy + D", d4: "(hy + 13.6 * D) * 0.8" },
          where: [isInt("hs", 1), ...dist(["hs", "d1", "d2", "d3", "d4"], 1)],
          answer: "hs", decimals: 1, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const px = 82 / (0.8 * v.hy + 13.6 * 2.5), yLA = 142; return uSekil(f, { tube: { yLA, yRA: yLA - v.D * px, A: "liq3-stroke", yLB: yLA - v.hs * px, B: "liq-stroke", yRC: yLA - v.D * px - v.hy * px, C: "liq2-stroke" }, hB: "h = ?", hC: "h = " + f.$("hy") + " cm", dEt: "Δh = " + f.$("D") + " cm", adSol: FC(f, "su", "water", "Wasser"), adSag: FC(f, "yağ", "oil", "Öl") }); },
          text: X((w) => w("Düşey, iki ucu açık bir U borusunda cıva (13,6 g/cm³) vardır. Sol koluna su, sağ koluna özkütlesi 0,8 g/cm³ olan, suyla ve cıvayla karışmayan bir yağ dökülüyor. Sağ koldaki yağ sütununun yüksekliği {hy} cm olduğunda sağ koldaki cıva yüzeyi sol koldakinden {D} cm yüksekte dengeye geliyor. Sol koldaki su sütununun yüksekliği kaç cm'dir?",
            "A vertical U-tube open at both ends contains mercury (13.6 g/cm³). Water is poured into the left arm and an oil of density 0.8 g/cm³, which mixes with neither water nor mercury, into the right arm. When the oil column in the right arm is {hy} cm high, the mercury surface in the right arm settles {D} cm higher than that in the left arm. How high is the water column in the left arm, in cm?",
            "Ein senkrechtes, beidseitig offenes U-Rohr enthält Quecksilber (13,6 g/cm³). In den linken Schenkel wird Wasser, in den rechten ein Öl der Dichte 0,8 g/cm³ gegossen, das sich weder mit Wasser noch mit Quecksilber mischt. Bei einer Ölsäule von {hy} cm im rechten Schenkel stellt sich der Quecksilberspiegel rechts {D} cm höher ein als links. Wie hoch ist die Wassersäule im linken Schenkel, in cm?")),
          steps: X((w) => [
            w("Sol koldaki cıva yüzeyinin hizasında basınçlar eşittir: sol tarafta yalnız su sütunu; sağ tarafta yağ sütunu + {D} cm cıva sütunu.", "At the level of the left mercury surface the pressures are equal: on the left only the water column; on the right the oil column plus {D} cm of mercury.", "In Höhe des linken Quecksilberspiegels sind die Drücke gleich: links nur die Wassersäule; rechts die Ölsäule plus {D} cm Quecksilber."),
            w("1 · h<sub>s</sub> = 0,8 · {hy} + 13,6 · {D} ⇒ h<sub>s</sub> = {=0.8*hy:1} + {=13.6*D:1} = {hs:1} cm.", "1 · h<sub>w</sub> = 0.8 · {hy} + 13.6 · {D} ⇒ h<sub>w</sub> = {=0.8*hy:1} + {=13.6*D:1} = {hs:1} cm.", "1 · h<sub>W</sub> = 0,8 · {hy} + 13,6 · {D} ⇒ h<sub>W</sub> = {=0.8*hy:1} + {=13.6*D:1} = {hs:1} cm."),
          ]),
        },
        { // k4 cıva tabanı: sol kolda bilinmeyen sıvı; özkütle
          vars: { h: { values: [17, 20, 34, 40] }, D: { values: [1, 2] }, rx: "13.6 * D / h", d1: "h / (13.6 * D)", d2: "13.6 * h / D", d3: "D / h", d4: "13.6 * (h - D) / h" },
          where: [isInt("rx", 2), "rx >= 0.6", "rx <= 1.9", ...dist(["rx", "d1", "d2", "d3", "d4"], 2)],
          answer: "rx", decimals: 2, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const px = 2.1, yLA = 142; return uSekil(f, { tube: { yLA, yRA: yLA - v.D * px * 2, A: "liq3-stroke", yLB: yLA - v.h * px, B: "liq2-stroke" }, hB: "h = " + f.$("h") + " cm", dEt: "Δh = " + f.$("D") + " cm", adSol: FC(f, "X sıvısı", "liquid X", "Flüssigkeit X"), adSag: FC(f, "açık uç", "open end", "offenes Ende") }); },
          text: X((w) => w("Düşey, iki ucu açık bir U borusunda cıva (13,6 g/cm³) vardır. Sol koluna cıvayla karışmayan bilinmeyen bir X sıvısından {h} cm yüksekliğinde konunca sağ koldaki cıva yüzeyi sol koldakinden {D} cm yüksekte dengeye geliyor. X sıvısının özkütlesi kaç g/cm³'tür?",
            "A vertical U-tube open at both ends contains mercury (13.6 g/cm³). When a {h} cm column of an unknown liquid X that does not mix with mercury is poured into the left arm, the mercury surface in the right arm settles {D} cm higher than that in the left arm. What is the density of liquid X, in g/cm³?",
            "Ein senkrechtes, beidseitig offenes U-Rohr enthält Quecksilber (13,6 g/cm³). Gießt man in den linken Schenkel eine {h} cm hohe Säule einer unbekannten, mit Quecksilber nicht mischbaren Flüssigkeit X, so stellt sich der Quecksilberspiegel rechts {D} cm höher ein als links. Wie groß ist die Dichte der Flüssigkeit X, in g/cm³?")),
          steps: X((w) => [
            w("Sol koldaki cıva yüzeyinin hizasında: X sütununun basıncı = sağ koldaki {D} cm cıva sütununun basıncı.", "At the level of the left mercury surface: the pressure of the X column = the pressure of the {D} cm mercury column on the right.", "In Höhe des linken Quecksilberspiegels: Druck der X-Säule = Druck der {D} cm hohen Quecksilbersäule rechts."),
            w("ρ<sub>X</sub> · {h} = 13,6 · {D} ⇒ ρ<sub>X</sub> = {rx:2} g/cm³.", "ρ<sub>X</sub> · {h} = 13.6 · {D} ⇒ ρ<sub>X</sub> = {rx:2} g/cm³.", "ρ<sub>X</sub> · {h} = 13,6 · {D} ⇒ ρ<sub>X</sub> = {rx:2} g/cm³."),
          ]),
        },
        { // k5 cıva tabanı: sol su, sağ bilinmeyen sıvı; özkütle (iki sütun + cıva farkı)
          vars: { rx: { values: [0.7, 0.8, 0.9] }, hy: { values: [10, 15, 20, 25] }, D: { values: [1, 1.5, 2] }, hs: "rx * hy + 13.6 * D", d1: "(hs + 13.6 * D) / hy", d2: "hs / hy", d3: "13.6 * D / hy", d4: "(hs - D) / hy" },
          where: [isInt("hs", 1), ...dist(["rx", "d1", "d2", "d3", "d4"], 2)],
          answer: "rx", decimals: 1, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const px = 82 / (v.hs), yLA = 142; return uSekil(f, { tube: { yLA, yRA: yLA - v.D * px, A: "liq3-stroke", yLB: yLA - v.hs * px, B: "liq-stroke", yRC: yLA - v.D * px - v.hy * px, C: "liq2-stroke" }, hB: "h = " + f.$("hs") + " cm", hC: "h = " + f.$("hy") + " cm", dEt: "Δh = " + f.$("D") + " cm", adSol: FC(f, "su", "water", "Wasser"), adSag: FC(f, "Y sıvısı", "liquid Y", "Flüssigkeit Y") }); },
          text: X((w) => w("Düşey, iki ucu açık bir U borusunda cıva (13,6 g/cm³) vardır. Sol koluna {hs} cm yüksekliğinde su, sağ koluna suyla ve cıvayla karışmayan bilinmeyen bir Y sıvısından {hy} cm yüksekliğinde konunca sağ koldaki cıva yüzeyi sol koldakinden {D} cm yüksekte dengeye geliyor. Y sıvısının özkütlesi kaç g/cm³'tür?",
            "A vertical U-tube open at both ends contains mercury (13.6 g/cm³). A {hs} cm column of water is poured into the left arm and a {hy} cm column of an unknown liquid Y, which mixes with neither water nor mercury, into the right arm; the mercury surface in the right arm settles {D} cm higher than that in the left arm. What is the density of liquid Y, in g/cm³?",
            "Ein senkrechtes, beidseitig offenes U-Rohr enthält Quecksilber (13,6 g/cm³). In den linken Schenkel wird eine {hs} cm hohe Wassersäule, in den rechten eine {hy} cm hohe Säule einer unbekannten Flüssigkeit Y gegossen, die sich weder mit Wasser noch mit Quecksilber mischt; der Quecksilberspiegel rechts steht dann {D} cm höher als links. Wie groß ist die Dichte der Flüssigkeit Y, in g/cm³?")),
          steps: X((w) => [
            w("Sol cıva yüzeyinin hizasında basınçlar eşittir: su sütunu = Y sütunu + {D} cm cıva sütunu. Su sütununun basıncı ∝ 1 · {hs} = {hs:1}; cıva kısmı ∝ 13,6 · {D} = {=13.6*D:1}.", "At the level of the left mercury surface the pressures are equal: water column = Y column + {D} cm of mercury. Water column ∝ 1 · {hs} = {hs:1}; mercury part ∝ 13.6 · {D} = {=13.6*D:1}.", "In Höhe des linken Quecksilberspiegels sind die Drücke gleich: Wassersäule = Y-Säule + {D} cm Quecksilber. Wassersäule ∝ 1 · {hs} = {hs:1}; Quecksilberanteil ∝ 13,6 · {D} = {=13.6*D:1}."),
            w("ρ<sub>Y</sub> · {hy} = {hs:1} − {=13.6*D:1} ⇒ ρ<sub>Y</sub> = {=hs-13.6*D:1} / {hy} = {rx:1} g/cm³.", "ρ<sub>Y</sub> · {hy} = {hs:1} − {=13.6*D:1} ⇒ ρ<sub>Y</sub> = {=hs-13.6*D:1} / {hy} = {rx:1} g/cm³.", "ρ<sub>Y</sub> · {hy} = {hs:1} − {=13.6*D:1} ⇒ ρ<sub>Y</sub> = {=hs-13.6*D:1} / {hy} = {rx:1} g/cm³."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "hidrolik-sistem" (9 | basınç, zor): Pascal ilkesi + ikinci bir fizik adımı ----------
  {
    QB.add({
      id: "fiz9-basinc-hidrolik-iki-adim", subject: "fizik", topic: "basinc", grade: 9, level: 3,
      aile: "hidrolik-sistem", unit: "N",
      scenarios: [
        { // k1 fren: pedal kolu + hidrolik
          vars: { F: { values: [100, 120, 150, 200] }, r: { values: [3, 4, 5] }, a1: { values: [2, 3, 4] }, q: { values: [4, 5, 6] }, a2: "a1 * q", F2: "F * r * q", d1: "F * q", d2: "F * r", d3: "F * r / q", d4: "F * q / r" },
          where: [isInt("F2"), ...dist(["F2", "d1", "d2", "d3", "d4"], 0)],
          answer: "F2", decimals: 0, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => f.hidrolikSekli({ mod: "fren", a1: "A₁ = " + v.a1 + " cm²", a2: "A₂ = " + v.a2 + " cm²", f1: "F = " + v.F + " N" }),
          text: X((w) => w("Bir otomobilin hidrolik frenlerinde pedal kolu, sürücünün pedala uyguladığı kuvveti {r} katına çıkararak ana silindirin küçük pistonuna iletiyor. Sürücü pedala {F} N'luk kuvvet uyguluyor. Küçük pistonun alanı {a1} cm², balata pistonunun alanı {a2} cm² olduğuna göre balata pistonunun diske uyguladığı kuvvet kaç N'dur? (Sıvı sıkıştırılamaz; sürtünmeler ihmal edilir.)",
            "In a car's hydraulic brakes the pedal lever multiplies the force the driver applies to the pedal by {r} before passing it to the small piston of the master cylinder. The driver pushes the pedal with {F} N. The small piston has an area of {a1} cm² and the brake-pad piston an area of {a2} cm². What force does the pad piston exert on the disc, in N? (The liquid is incompressible; ignore friction.)",
            "Bei der hydraulischen Bremse eines Autos vervielfacht der Pedalhebel die Kraft des Fahrers um das {r}-fache, bevor sie auf den kleinen Kolben des Geberzylinders wirkt. Der Fahrer drückt mit {F} N aufs Pedal. Der kleine Kolben hat {a1} cm² Fläche, der Bremsbelagkolben {a2} cm². Welche Kraft übt der Bremsbelagkolben auf die Scheibe aus, in N? (Die Flüssigkeit ist inkompressibel; Reibung wird vernachlässigt.)")),
          steps: X((w) => [
            w("Pedal kolu kuvveti {r} katına çıkarır: küçük pistona F₁ = {F} · {r} = {=F*r:0} N iletilir.", "The pedal lever multiplies the force by {r}: the small piston receives F₁ = {F} · {r} = {=F*r:0} N.", "Der Pedalhebel vervielfacht die Kraft um das {r}-fache: auf den kleinen Kolben wirkt F₁ = {F} · {r} = {=F*r:0} N."),
            w("Pascal ilkesi: F₁ / A₁ = F₂ / A₂ ⇒ F₂ = {=F*r:0} · {a2} / {a1} = {F2:0} N.", "Pascal's principle: F₁ / A₁ = F₂ / A₂ ⇒ F₂ = {=F*r:0} · {a2} / {a1} = {F2:0} N.", "Pascal-Prinzip: F₁ / A₁ = F₂ / A₂ ⇒ F₂ = {=F*r:0} · {a2} / {a1} = {F2:0} N."),
          ]),
        },
        { // k2 pompalanan yük: hacim korunumu ile yükselme
          vars: { a1: { values: [2, 4, 5] }, q: { values: [10, 20, 25] }, n: { values: [10, 15, 20, 25, 30] }, s: { values: [2, 3, 4, 5] }, a2: "a1 * q", x: "n * s / q", d1: "n * s * q", d2: "n * s", d3: "n * s / q * 10", d4: "n * s * a1 / (a2 + a1)" },
          where: [isInt("x", 1), "x <= 15", "x >= 1", ...dist(["x", "d1", "d2", "d3", "d4"], 1)],
          answer: "x", decimals: 1, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => f.hidrolikSekli({ mod: "yuk", a1: "A₁ = " + v.a1 + " cm²", a2: "A₂ = " + v.a2 + " cm²", f1: "F₁", d1: "s = " + v.s + " cm" }),
          text: X((w) => w("Küçük pistonunun alanı {a1} cm², büyük pistonunun alanı {a2} cm² olan bir hidrolik düzenekte küçük piston, her basışta {s} cm aşağı iniyor ve toplam {n} kez basılıyor. Büyük pistonun üzerindeki yük toplam kaç cm yükselir? (Sıvı sıkıştırılamaz, sızıntı yoktur.)",
            "In a hydraulic system the small piston has an area of {a1} cm² and the large piston {a2} cm². The small piston moves down {s} cm on every stroke and is pushed {n} times in total. By how many cm does the load on the large piston rise in total? (The liquid is incompressible and there is no leakage.)",
            "Bei einer hydraulischen Anlage hat der kleine Kolben {a1} cm² und der große Kolben {a2} cm² Fläche. Der kleine Kolben geht bei jedem Hub {s} cm nach unten und wird insgesamt {n}-mal gedrückt. Um wie viel cm steigt die Last auf dem großen Kolben insgesamt? (Die Flüssigkeit ist inkompressibel; es gibt keine Leckage.)")),
          steps: X((w) => [
            w("Küçük pistonun sıvıdan çıkardığı toplam hacim: V = A₁ · n · s = {a1} · {n} · {s} = {=a1*n*s:0} cm³.", "Total volume pushed out of the small cylinder: V = A₁ · n · s = {a1} · {n} · {s} = {=a1*n*s:0} cm³.", "Insgesamt verdrängtes Volumen am kleinen Kolben: V = A₁ · n · s = {a1} · {n} · {s} = {=a1*n*s:0} cm³."),
            w("Bu hacim büyük silindire geçer: x = V / A₂ = {=a1*n*s:0} / {a2} = {x:1} cm.", "This volume enters the large cylinder: x = V / A₂ = {=a1*n*s:0} / {a2} = {x:1} cm.", "Dieses Volumen gelangt in den großen Zylinder: x = V / A₂ = {=a1*n*s:0} / {a2} = {x:1} cm."),
          ]),
        },
        { // k3 pres: küçük pistona konan kütleden balyaya uygulanan kuvvet
          vars: { m: { values: [20, 30, 40, 50] }, a1: { values: [2, 4, 5] }, q: { values: [10, 20, 25, 40] }, a2: "a1 * q", F2: "m * 10 * q / 1000", d1: "m * q / 1000", d2: "m * 10 / q / 1000", d3: "m * 10 * q", d4: "m * 10 * q / 100" },
          where: [isInt("F2", 1), ...dist(["F2", "d1", "d2", "d3", "d4"], 2)],
          answer: "F2", decimals: 1, unit: "kN", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => f.hidrolikSekli({ mod: "pres", a1: "A₁ = " + v.a1 + " cm²", a2: "A₂ = " + v.a2 + " cm²", f1: "m = " + v.m + " kg" }),
          text: X((w) => w("Bir balya presinin küçük pistonunun alanı {a1} cm², büyük pistonunun alanı {a2} cm²'dir. Küçük pistonun üzerine kütlesi {m} kg olan bir demir blok bırakılıyor. Büyük pistonun balyaya uyguladığı kuvvet kaç kN'dur? (g = 10 N/kg; sıvı sıkıştırılamaz, pistonların ağırlıkları ve sürtünme ihmal edilir.)",
            "In a bale press the small piston has an area of {a1} cm² and the large piston {a2} cm². An iron block of mass {m} kg is placed on the small piston. What force does the large piston exert on the bale, in kN? (g = 10 N/kg; the liquid is incompressible; ignore the weights of the pistons and friction.)",
            "Bei einer Ballenpresse hat der kleine Kolben {a1} cm² und der große Kolben {a2} cm² Fläche. Auf den kleinen Kolben wird ein Eisenblock mit {m} kg Masse gelegt. Welche Kraft übt der große Kolben auf den Ballen aus, in kN? (g = 10 N/kg; die Flüssigkeit ist inkompressibel; Gewichte der Kolben und Reibung werden vernachlässigt.)")),
          steps: X((w) => [
            w("Bloğun küçük pistona uyguladığı kuvvet kendi ağırlığıdır: F₁ = m·g = {m} · 10 = {=m*10:0} N.", "The force of the block on the small piston is its weight: F₁ = m·g = {m} · 10 = {=m*10:0} N.", "Die Kraft des Blocks auf den kleinen Kolben ist seine Gewichtskraft: F₁ = m·g = {m} · 10 = {=m*10:0} N."),
            w("Pascal ilkesi: F₂ = F₁ · A₂ / A₁ = {=m*10:0} · {a2} / {a1} = {=m*10*q:0} N = {F2:1} kN.", "Pascal's principle: F₂ = F₁ · A₂ / A₁ = {=m*10:0} · {a2} / {a1} = {=m*10*q:0} N = {F2:1} kN.", "Pascal-Prinzip: F₂ = F₁ · A₂ / A₁ = {=m*10:0} · {a2} / {a1} = {=m*10*q:0} N = {F2:1} kN."),
          ]),
        },
        { // k4 kriko: yükün ağırlığı + Pascal
          vars: { m: { values: [300, 400, 500, 600, 800] }, a1: { values: [2, 4, 5] }, q: { values: [20, 25, 40, 50] }, a2: "a1 * q", F1: "m * 10 / q", d1: "m * 10", d2: "m / q", d3: "m * q", d4: "m * 10 * q" },
          where: [isInt("F1", 1), ...dist(["F1", "d1", "d2", "d3", "d4"], 1)],
          answer: "F1", decimals: 1, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = f.hidrolikSekli({ mod: "kriko", a1: "A₁ = " + v.a1 + " cm²", a2: "A₂ = " + v.a2 + " cm²" }); s.add(f.text(222, 30, "m = " + v.m + " kg", { halo: true })); return s; },
          text: X((w) => w("Küçük pistonunun alanı {a1} cm², büyük pistonunun alanı {a2} cm² olan bir hidrolik kriko ile kütlesi {m} kg olan bir yük, büyük pistonun üzerinde dengede tutulacaktır. Küçük pistona uygulanması gereken en küçük kuvvet kaç N'dur? (g = 10 N/kg; sıvı sıkıştırılamaz, pistonların ağırlıkları ve sürtünme ihmal edilir.)",
            "A hydraulic jack whose small piston has an area of {a1} cm² and large piston {a2} cm² is to hold a load of mass {m} kg in equilibrium on the large piston. What is the smallest force that must be applied to the small piston, in N? (g = 10 N/kg; the liquid is incompressible; ignore the weights of the pistons and friction.)",
            "Mit einem hydraulischen Wagenheber, dessen kleiner Kolben {a1} cm² und dessen großer Kolben {a2} cm² Fläche hat, soll eine Last von {m} kg auf dem großen Kolben im Gleichgewicht gehalten werden. Welche Kraft muss mindestens auf den kleinen Kolben wirken, in N? (g = 10 N/kg; die Flüssigkeit ist inkompressibel; Gewichte der Kolben und Reibung werden vernachlässigt.)")),
          steps: X((w) => [
            w("Yükün ağırlığı büyük pistonun taşıması gereken kuvvettir: F₂ = m·g = {m} · 10 = {=m*10:0} N.", "The weight of the load is the force the large piston must support: F₂ = m·g = {m} · 10 = {=m*10:0} N.", "Die Gewichtskraft der Last muss der große Kolben tragen: F₂ = m·g = {m} · 10 = {=m*10:0} N."),
            w("Pascal ilkesi: F₁ = F₂ · A₁ / A₂ = {=m*10:0} · {a1} / {a2} = {F1:1} N.", "Pascal's principle: F₁ = F₂ · A₁ / A₂ = {=m*10:0} · {a1} / {a2} = {F1:1} N.", "Pascal-Prinzip: F₁ = F₂ · A₁ / A₂ = {=m*10:0} · {a1} / {a2} = {F1:1} N."),
          ]),
        },
        { // k5 berber koltuğu: toplam ağırlıktan sıvı basıncı
          vars: { mk: { values: [20, 25, 30] }, mp: { values: [60, 70, 80] }, a1: { values: [4, 5, 10] }, a2: { values: [100, 125, 200, 250, 400] }, M: "mk + mp", P: "100 * M / a2", d1: "10 * M / a2", d2: "1000 * M / a2", d3: "100 * mp / a2", d4: "M / a2" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", decimals: 1, unit: "kPa", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = f.hidrolikSekli({ mod: "koltuk", a1: "A₁ = " + v.a1 + " cm²", a2: "A₂ = " + v.a2 + " cm²" }); s.add(f.text(222, 100, "M = " + v.M + " kg", { halo: true })); return s; },
          text: X((w) => w("Bir berber koltuğu, büyük pistonunun alanı {a2} cm² olan (küçük pistonunun alanı {a1} cm²) hidrolik bir düzenekle yükseltiliyor. Koltuğun kütlesi {mk} kg, üzerine oturan kişinin kütlesi {mp} kg'dır. Koltuk ve kişi büyük pistonun üzerinde dengede dururken sıvıdaki basınç kaç kPa'dır? (g = 10 N/kg; atmosfer basıncı ve piston ağırlığı ihmal edilir.)",
            "A barber's chair is raised by a hydraulic system whose large piston has an area of {a2} cm² (the small piston has {a1} cm²). The chair has a mass of {mk} kg and the person sitting in it {mp} kg. With the chair and person at rest on the large piston, what is the pressure in the liquid, in kPa? (g = 10 N/kg; ignore atmospheric pressure and the weight of the piston.)",
            "Ein Frisörstuhl wird durch eine hydraulische Anlage angehoben, deren großer Kolben {a2} cm² Fläche hat (der kleine Kolben {a1} cm²). Der Stuhl hat {mk} kg Masse, die darauf sitzende Person {mp} kg. Wie groß ist der Druck in der Flüssigkeit, wenn Stuhl und Person auf dem großen Kolben ruhen, in kPa? (g = 10 N/kg; Luftdruck und Kolbengewicht werden vernachlässigt.)")),
          steps: X((w) => [
            w("Büyük pistonun taşıdığı toplam ağırlık: G = (m<sub>koltuk</sub> + m<sub>kişi</sub>)·g = ({mk} + {mp}) · 10 = {=M*10:0} N.", "Total weight carried by the large piston: G = (m<sub>chair</sub> + m<sub>person</sub>)·g = ({mk} + {mp}) · 10 = {=M*10:0} N.", "Vom großen Kolben getragene Gewichtskraft: G = (m<sub>Stuhl</sub> + m<sub>Person</sub>)·g = ({mk} + {mp}) · 10 = {=M*10:0} N."),
            w("Sıvıdaki basınç P = G / A₂ = {=M*10:0} / {=a2/10000} = {=M*10/(a2/10000):0} Pa = {P:1} kPa.", "Pressure in the liquid P = G / A₂ = {=M*10:0} / {=a2/10000} = {=M*10/(a2/10000):0} Pa = {P:1} kPa.", "Druck in der Flüssigkeit p = G / A₂ = {=M*10:0} / {=a2/10000} = {=M*10/(a2/10000):0} Pa = {P:1} kPa."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kaldirma-kuvveti" (9 | kaldırma, kolay): F_k = d·g·V (batan hacim) ya da yüzme koşulu ----------
  {
    QB.add({
      id: "fiz9-kaldirma-dogrudan-batan", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
      aile: "kaldirma-kuvveti", unit: "N",
      scenarios: [
        { // k1 dereceli silindirde seviye farkı
          vars: { V1: { values: [40, 50, 60, 80] }, dV: { values: [10, 15, 20, 25, 30] }, V2: "V1 + dV", F: "dV / 100", d1: "dV / 10", d2: "V2 / 100", d3: "dV", d4: "dV / 1000" },
          where: ["V2 <= 95", isInt("F", 2), ...dist(["F", "d1", "d2", "d3", "d4"], 3)],
          answer: "F", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => f.silindirSahne(300, 100, [{ x: 50, kat: [{ v: v.V1, cls: "liq", et: FC(f, "su", "water", "Wasser") }], okuma: [{ v: v.V1, et: v.V1 + " cm³" }] }, { x: 200, kat: [{ v: v.V1, cls: "liq" }], cisim: { v: v.dV, kind: "kure" }, okuma: [{ v: v.V2, et: v.V2 + " cm³" }] }]),
          text: X((w) => w("Dereceli bir silindirde {V1} cm³ su vardır. Silindire küçük bir metal cisim tamamen daldırılınca cisim dibe batıyor ve su seviyesi {V2} cm³ çizgisine yükseliyor (su taşmıyor). Suyun cisme uyguladığı kaldırma kuvveti kaç N'dur? (d<sub>su</sub> = 1 g/cm³, g = 10 N/kg)",
            "A graduated cylinder contains {V1} cm³ of water. When a small metal object is completely immersed, it sinks to the bottom and the water level rises to the {V2} cm³ mark (no water spills). What is the buoyant force of the water on the object, in N? (ρ<sub>water</sub> = 1 g/cm³, g = 10 N/kg)",
            "Ein Messzylinder enthält {V1} cm³ Wasser. Taucht man einen kleinen Metallkörper ganz ein, sinkt er auf den Boden und der Wasserspiegel steigt auf die Marke {V2} cm³ (es läuft nichts über). Wie groß ist die Auftriebskraft des Wassers auf den Körper, in N? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 N/kg)")),
          steps: X((w) => [
            w("Cismin hacmi, seviyenin yükselmesine eşittir: V = {V2} − {V1} = {dV} cm³ = {=dV/1000000:6} m³.", "The object's volume equals the rise of the level: V = {V2} − {V1} = {dV} cm³ = {=dV/1000000:6} m³.", "Das Volumen des Körpers entspricht dem Anstieg des Spiegels: V = {V2} − {V1} = {dV} cm³ = {=dV/1000000:6} m³."),
            w("F<sub>k</sub> = d<sub>su</sub> · g · V = 1000 · 10 · {=dV/1000000:6} = {F:2} N.", "F<sub>b</sub> = ρ<sub>water</sub> · g · V = 1000 · 10 · {=dV/1000000:6} = {F:2} N.", "F<sub>A</sub> = ρ<sub>Wasser</sub> · g · V = 1000 · 10 · {=dV/1000000:6} = {F:2} N."),
          ]),
        },
        { // k2 taşırma kabından taşan sıvı hacmi
          vars: { d: { values: [0.8, 0.9, 1.2] }, Vt: { values: [50, 100, 150, 200, 250] }, F: "d * Vt / 100", d1: "d * Vt / 10", d2: "d * Vt", d3: "Vt / 100", d4: "d * Vt / 1000" },
          where: [isInt("F", 2), ...dist(["F", "d1", "d2", "d3", "d4"], 2)],
          answer: "F", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 170);
            s.add(f.tasmaKabi(40, 30, 100, 110, { damla: true }), f.cisimSekli(90, 118, 32, 32, "tas"), f.kapSivi(146, 100, 44, 40, 18, { kind: "tup" }),
              f.text(90, 14, FC(f, "sıvı: d = " + f.$("d") + " g/cm³", "liquid: ρ = " + f.$("d") + " g/cm³", "Flüssigkeit: ρ = " + f.$("d") + " g/cm³")), f.text(204, 112, FC(f, "taşan sıvı", "overflow", "Überlauf"), { a: "start", cls: "mut", size: 11 }), f.text(204, 128, "V = " + f.$("Vt") + " cm³", { a: "start", size: 11 }));
            return s;
          },
          text: X((w) => w("Ağzına kadar özkütlesi {d} g/cm³ olan sıvıyla dolu bir taşırma kabına küçük bir taş tamamen daldırılıyor ve taş dibe batıyor. Kaptan taşan sıvının hacmi {Vt} cm³ ölçülüyor. Sıvının taşa uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
            "A small stone is completely immersed in an overflow can filled to the brim with a liquid of density {d} g/cm³, and it sinks to the bottom. The volume of liquid that overflows is measured as {Vt} cm³. What is the buoyant force of the liquid on the stone, in N? (g = 10 N/kg)",
            "Ein kleiner Stein wird in ein bis zum Rand mit einer Flüssigkeit der Dichte {d} g/cm³ gefülltes Überlaufgefäß ganz eingetaucht und sinkt auf den Boden. Das übergelaufene Flüssigkeitsvolumen beträgt {Vt} cm³. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Stein, in N? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Taşan sıvının hacmi, cismin batan hacmine eşittir: V = {Vt} cm³ = {=Vt/1000000:6} m³; sıvının özkütlesi {=d*1000:0} kg/m³.", "The overflowed volume equals the volume of the submerged object: V = {Vt} cm³ = {=Vt/1000000:6} m³; the liquid's density is {=d*1000:0} kg/m³.", "Das übergelaufene Volumen entspricht dem eingetauchten Volumen: V = {Vt} cm³ = {=Vt/1000000:6} m³; die Dichte der Flüssigkeit ist {=d*1000:0} kg/m³."),
            w("F<sub>k</sub> = d · g · V = {=d*1000:0} · 10 · {=Vt/1000000:6} = {F:2} N.", "F<sub>b</sub> = ρ · g · V = {=d*1000:0} · 10 · {=Vt/1000000:6} = {F:2} N.", "F<sub>A</sub> = ρ · g · V = {=d*1000:0} · 10 · {=Vt/1000000:6} = {F:2} N."),
          ]),
        },
        { // k3 dinamometre: havada ve sıvıda okuma farkı
          vars: { G: { values: [4, 5, 6, 8] }, F: { values: [0.5, 1, 1.5, 2] }, G2: "G - F", d1: "G + G2", d2: "G2", d3: "G", d4: "G2 / G" },
          where: dist(["F", "d1", "d2", "d3", "d4"], 1),
          answer: "F", decimals: 1, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 196);
            s.add(f.dinamometre(70, 8, f.$("G") + " N"), f.cisimSekli(70, 100, 30, 32, "blok"), f.text(70, 184, FC(f, "havada", "in air", "in Luft"), { cls: "mut" }),
              f.kapSivi(150, 72, 120, 100, 72, { kind: "beher" }), f.dinamometre(210, 8, f.$("G2") + " N", { uz: 36 }), f.line(210, 104, 210, 112), f.cisimSekli(210, 128, 30, 32, "blok"), f.text(210, 184, FC(f, "sıvıda", "in the liquid", "in der Flüssigkeit"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir cisim dinamometreye asıldığında dinamometre havada {G} N gösteriyor. Cisim bir sıvıya tamamen daldırıldığında (kabın dibine ve duvarlarına değmiyor) dinamometre {G2} N gösteriyor. Sıvının cisme uyguladığı kaldırma kuvveti kaç N'dur?",
            "When an object hangs from a spring balance, the balance reads {G} N in air. When the object is completely immersed in a liquid (without touching the bottom or the sides of the vessel), the balance reads {G2} N. What is the buoyant force of the liquid on the object, in N?",
            "Hängt ein Körper an einer Federwaage, zeigt sie in Luft {G} N an. Taucht man den Körper vollständig in eine Flüssigkeit (ohne Boden und Wand zu berühren), zeigt die Waage {G2} N. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Körper, in N?")),
          steps: X((w) => [
            w("Havada dinamometre cismin ağırlığını gösterir: G = {G} N. Sıvıda yukarı yönlü kaldırma kuvveti ağırlığın bir kısmını taşır.", "In air the balance shows the object's weight: G = {G} N. In the liquid the upward buoyant force carries part of the weight.", "In Luft zeigt die Waage die Gewichtskraft: G = {G} N. In der Flüssigkeit trägt die Auftriebskraft einen Teil der Gewichtskraft."),
            w("Dengede G = T + F<sub>k</sub> ⇒ F<sub>k</sub> = G − T = {G} − {G2} = {F:1} N.", "In equilibrium G = T + F<sub>b</sub> ⇒ F<sub>b</sub> = G − T = {G} − {G2} = {F:1} N.", "Im Gleichgewicht gilt G = T + F<sub>A</sub> ⇒ F<sub>A</sub> = G − T = {G} − {G2} = {F:1} N."),
          ]),
        },
        { // k4 helyum balonuna havanın kaldırma kuvveti
          vars: { V: { values: [10, 20, 30, 50] }, F: "12 * V", d1: "1.2 * V", d2: "10 * V", d3: "1.2 * V / 10", d4: "10000 * V" },
          where: dist(["F", "d1", "d2", "d3", "d4"], 1),
          answer: "F", decimals: 0, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = f.svg(320, 196); s.add(f.balonSekli(150, 64, 40, 50, { ip: 34, sepet: true, et: "V = " + v.V + " m³", size: 12 }), f.kuvvetOku(236, 100, 36, "F_k = ?"), f.text(150, 184, FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³"), { cls: "mut" })); return s; },
          text: X((w) => w("Havanın özkütlesinin 1,2 kg/m³ olduğu bir yerde hacmi {V} m³ olan helyum dolu bir balon havada duruyor. Havanın balona uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg; balonun ve ipin hacmi ihmal edilir.)",
            "At a place where the density of air is 1.2 kg/m³, a helium-filled balloon of volume {V} m³ hovers in the air. What is the buoyant force of the air on the balloon, in N? (g = 10 N/kg; ignore the volume of the string and the load.)",
            "An einem Ort, wo die Luftdichte 1,2 kg/m³ beträgt, schwebt ein mit Helium gefüllter Ballon mit {V} m³ Volumen in der Luft. Wie groß ist die Auftriebskraft der Luft auf den Ballon, in N? (g = 10 N/kg; das Volumen von Schnur und Last wird vernachlässigt.)")),
          steps: X((w) => [
            w("Hava da bir akışkandır; balonun yer değiştirdiği hava hacmi balonun hacmine eşittir: V = {V} m³.", "Air is a fluid too; the volume of air displaced equals the balloon's volume: V = {V} m³.", "Luft ist ebenfalls ein Fluid; das verdrängte Luftvolumen entspricht dem Ballonvolumen: V = {V} m³."),
            w("F<sub>k</sub> = d<sub>hava</sub> · g · V = 1,2 · 10 · {V} = {F:0} N.", "F<sub>b</sub> = ρ<sub>air</sub> · g · V = 1.2 · 10 · {V} = {F:0} N.", "F<sub>A</sub> = ρ<sub>Luft</sub> · g · V = 1,2 · 10 · {V} = {F:0} N."),
          ]),
        },
        { // k5 yüzen blok: kaldırma kuvveti = ağırlık
          vars: { m: { values: [120, 200, 360, 450] }, V: { values: [150, 250, 400, 500] }, d: { values: [1, 1.2] }, F: "m / 100", d1: "d * V / 100", d2: "m / 1000", d3: "m * 10", d4: "(d * V - m) / 100" },
          where: ["m < 0.9 * d * V", isInt("F", 2), ...dist(["F", "d1", "d2", "d3", "d4"], 2)],
          answer: "F", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = f.svg(320, 172); s.add(f.kapSivi(60, 36, 200, 120, 80, { kind: "akvaryum" }), f.cisimSekli(160, 82, 84, 40, "tahta"), f.text(160, 16, "m = " + f.$("m") + " g,  V = " + f.$("V") + " cm³", { cls: "mut" })); return s; },
          text: X((w) => w("Kütlesi {m} g ve hacmi {V} cm³ olan türdeş bir tahta blok, özkütlesi {d} g/cm³ olan bir sıvıda hacminin bir kısmı sıvının dışında kalacak biçimde yüzüyor. Sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
            "A uniform wooden block of mass {m} g and volume {V} cm³ floats in a liquid of density {d} g/cm³ with part of its volume above the liquid. What is the buoyant force of the liquid on the block, in N? (g = 10 N/kg)",
            "Ein homogener Holzblock mit {m} g Masse und {V} cm³ Volumen schwimmt in einer Flüssigkeit der Dichte {d} g/cm³, wobei ein Teil seines Volumens aus der Flüssigkeit ragt. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block, in N? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Blok yüzdüğüne göre dengededir: kaldırma kuvveti bloğun ağırlığına eşittir (batan hacmi bilmeye gerek yoktur).", "The block floats, so it is in equilibrium: the buoyant force equals the block's weight (the submerged volume need not be known).", "Der Block schwimmt, ist also im Gleichgewicht: die Auftriebskraft ist gleich seiner Gewichtskraft (das eingetauchte Volumen muss nicht bekannt sein)."),
            w("F<sub>k</sub> = G = m·g = {=m/1000:3} kg · 10 = {F:2} N.", "F<sub>b</sub> = G = m·g = {=m/1000:3} kg · 10 = {F:2} N.", "F<sub>A</sub> = G = m·g = {=m/1000:3} kg · 10 = {F:2} N."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kaldirma-dinamometre" (9 | kaldırma, orta): ters sorular — hacim ve özkütle ----------
  {
    QB.add({
      id: "fiz9-kaldirma-dinamometre-ozkutle", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
      aile: "kaldirma-dinamometre", unit: "g/cm³",
      scenarios: [
        { // k1 su ve yağda okuma → hacim
          vars: { V: { values: [100, 150, 200, 250] }, G: { values: [5, 6, 8, 10] }, r2: { values: [0.8, 1.2] }, G1: "G - V / 100", G2: "G - r2 * V / 100", dG: "abs(G2 - G1)", D: "abs(r2 - 1)", d1: "100 * dG", d2: "dG / D", d3: "100 * G1", d4: "100 * (G1 + G2) / (1 + r2)" },
          where: [isInt("G1", 2), isInt("G2", 2), "G1 > 0.5", "G2 > 0.5", ...dist(["V", "d1", "d2", "d3", "d4"], 0)],
          answer: "V", decimals: 0, unit: "cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 196);
            s.add(f.kapSivi(10, 76, 130, 96, 70, { kind: "beher", cls: "liq" }), f.dinamometre(75, 8, f.$("G1") + " N", { uz: 40 }), f.line(75, 108, 75, 114), f.cisimSekli(75, 130, 30, 32, "blok"), f.text(75, 184, FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), { cls: "mut", size: 11 }),
              f.kapSivi(190, 76, 130, 96, 70, { kind: "beher", cls: v.r2 < 1 ? "liq2" : "liq3" }), f.dinamometre(255, 8, f.$("G2") + " N", { uz: 40 }), f.line(255, 108, 255, 114), f.cisimSekli(255, 130, 30, 32, "blok"), f.text(255, 184, (v.r2 < 1 ? FC(f, "yağ", "oil", "Öl") : FC(f, "tuzlu su", "brine", "Salzwasser")) + " (" + f.$("r2") + " g/cm³)", { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir metal cisim dinamometreye asılıp önce özkütlesi 1 g/cm³ olan suya, sonra özkütlesi {r2} g/cm³ olan başka bir sıvıya tamamen daldırılıyor. Dinamometre suda {G1} N, diğer sıvıda {G2} N gösteriyor. Cismin hacmi kaç cm³'tür? (g = 10 N/kg)",
            "A metal object hanging from a spring balance is immersed completely, first in water (1 g/cm³) and then in another liquid of density {r2} g/cm³. The balance reads {G1} N in water and {G2} N in the other liquid. What is the volume of the object, in cm³? (g = 10 N/kg)",
            "Ein an einer Federwaage hängender Metallkörper wird erst in Wasser (1 g/cm³), dann in eine andere Flüssigkeit der Dichte {r2} g/cm³ vollständig eingetaucht. Die Waage zeigt im Wasser {G1} N, in der anderen Flüssigkeit {G2} N. Wie groß ist das Volumen des Körpers, in cm³? (g = 10 N/kg)")),
          steps: X((w) => [
            w("İki okuma arasındaki fark yalnız sıvıların özkütle farkından gelir: ΔT = (d<sub>1</sub> − d<sub>2</sub>)·g·V; |ΔT| = {dG:2} N, |Δd| = {D:1} g/cm³ = {=D*1000:0} kg/m³.", "The difference between the readings comes only from the difference in the liquids' densities: ΔT = (ρ<sub>1</sub> − ρ<sub>2</sub>)·g·V; |ΔT| = {dG:2} N, |Δρ| = {D:1} g/cm³ = {=D*1000:0} kg/m³.", "Der Unterschied der Anzeigen kommt nur vom Dichteunterschied der Flüssigkeiten: ΔT = (ρ<sub>1</sub> − ρ<sub>2</sub>)·g·V; |ΔT| = {dG:2} N, |Δρ| = {D:1} g/cm³ = {=D*1000:0} kg/m³."),
            w("V = |ΔT| / (|Δd|·g) = {dG:2} / ({=D*1000:0} · 10) = {=dG/(D*1000*10):6} m³ = {V:0} cm³.", "V = |ΔT| / (|Δρ|·g) = {dG:2} / ({=D*1000:0} · 10) = {=dG/(D*1000*10):6} m³ = {V:0} cm³.", "V = |ΔT| / (|Δρ|·g) = {dG:2} / ({=D*1000:0} · 10) = {=dG/(D*1000*10):6} m³ = {V:0} cm³."),
          ]),
        },
        { // k2 su ve tuzlu suda okuma → cismin özkütlesi (üç adım)
          vars: { V: { values: [100, 200, 250, 400] }, rc: { values: [2, 2.5, 4, 5] }, G: "rc * V / 100", G1: "G - V / 100", G2: "G - 1.2 * V / 100", d1: "rc - 1", d2: "G1 / G2", d3: "(G1 + G2) / 2", d4: "100 * G2 / V" },
          where: [isInt("G1", 2), isInt("G2", 2), "G2 > 0.5", ...dist(["rc", "d1", "d2", "d3", "d4"], 2)],
          answer: "rc", decimals: 1, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 196);
            s.add(f.kapSivi(10, 76, 130, 96, 70, { kind: "beher", cls: "liq" }), f.dinamometre(75, 8, f.$("G1") + " N", { uz: 40 }), f.line(75, 108, 75, 114), f.cisimSekli(75, 130, 30, 32, "silindir"), f.text(75, 184, FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), { cls: "mut", size: 11 }),
              f.kapSivi(190, 76, 130, 96, 70, { kind: "beher", cls: "liq3" }), f.dinamometre(255, 8, f.$("G2") + " N", { uz: 40 }), f.line(255, 108, 255, 114), f.cisimSekli(255, 130, 30, 32, "silindir"), f.text(255, 184, FC(f, "tuzlu su (1,2 g/cm³)", "brine (1.2 g/cm³)", "Salzwasser (1,2 g/cm³)"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Türdeş bir cisim dinamometreye asılıp önce suya (1 g/cm³), sonra özkütlesi 1,2 g/cm³ olan tuzlu suya tamamen daldırılıyor. Dinamometre suda {G1} N, tuzlu suda {G2} N gösteriyor. Cismin özkütlesi kaç g/cm³'tür? (g = 10 N/kg)",
            "A uniform object hanging from a spring balance is immersed completely, first in water (1 g/cm³) and then in brine of density 1.2 g/cm³. The balance reads {G1} N in water and {G2} N in brine. What is the density of the object, in g/cm³? (g = 10 N/kg)",
            "Ein homogener Körper an einer Federwaage wird erst in Wasser (1 g/cm³), dann in Salzwasser der Dichte 1,2 g/cm³ vollständig eingetaucht. Die Waage zeigt im Wasser {G1} N, im Salzwasser {G2} N. Wie groß ist die Dichte des Körpers, in g/cm³? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Okumalar arasındaki fark: G₁ − G₂ = (1,2 − 1)·g·V ⇒ V = ({G1:2} − {G2:2}) / (200 · 10) = {=(G1-G2)/2000:6} m³ = {V:0} cm³.", "Difference of the readings: T₁ − T₂ = (1.2 − 1)·g·V ⇒ V = ({G1:2} − {G2:2}) / (200 · 10) = {=(G1-G2)/2000:6} m³ = {V:0} cm³.", "Unterschied der Anzeigen: T₁ − T₂ = (1,2 − 1)·g·V ⇒ V = ({G1:2} − {G2:2}) / (200 · 10) = {=(G1-G2)/2000:6} m³ = {V:0} cm³."),
            w("Suda: G = T₁ + d<sub>su</sub>·g·V = {G1:2} + 1000 · 10 · {=V/1000000:6} = {G:2} N ⇒ m = {=G/10:3} kg = {=G*100:0} g.", "In water: G = T₁ + ρ<sub>water</sub>·g·V = {G1:2} + 1000 · 10 · {=V/1000000:6} = {G:2} N ⇒ m = {=G/10:3} kg = {=G*100:0} g.", "Im Wasser: G = T₁ + ρ<sub>Wasser</sub>·g·V = {G1:2} + 1000 · 10 · {=V/1000000:6} = {G:2} N ⇒ m = {=G/10:3} kg = {=G*100:0} g."),
            w("d = m / V = {=G*100:0} g / {V:0} cm³ = {rc:1} g/cm³.", "ρ = m / V = {=G*100:0} g / {V:0} cm³ = {rc:1} g/cm³.", "ρ = m / V = {=G*100:0} g / {V:0} cm³ = {rc:1} g/cm³."),
          ]),
        },
        { // k3 yarısı batık: tam batık kabul edilirse hata
          vars: { r: { values: [2, 2.5, 4, 5] }, f: { values: [0.5, 1, 1.5] }, G: "2 * r * f", G2: "G - f", d1: "G / (G - G2)", d2: "G - G2", d3: "G2 / (G - G2)", d4: "G / (2 * G2)" },
          where: [isInt("G", 1), ...dist(["r", "d1", "d2", "d3", "d4"], 2)],
          answer: "r", decimals: 1, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 196);
            s.add(f.dinamometre(70, 8, f.$("G") + " N"), f.cisimSekli(70, 100, 30, 36, "silindir"), f.text(70, 184, FC(f, "havada", "in air", "in Luft"), { cls: "mut" }),
              f.kapSivi(160, 72, 120, 100, 48, { kind: "beher" }), f.dinamometre(220, 8, f.$("G2") + " N", { uz: 34 }), f.line(220, 102, 220, 106), f.cisimSekli(220, 124, 30, 36, "silindir"), f.text(220, 184, FC(f, "yarısı suda", "half in water", "halb im Wasser"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Silindir biçimli türdeş bir cisim dinamometreye asıldığında dinamometre havada {G} N gösteriyor. Cismin tam yarısı suya batırıldığında (cisim dik, ekseni düşey) dinamometre {G2} N gösteriyor. Cismin özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³, g = 10 N/kg)",
            "A uniform cylindrical object hangs from a spring balance, which reads {G} N in air. When exactly half of the object is lowered into water (axis vertical), the balance reads {G2} N. What is the density of the object, in g/cm³? (ρ<sub>water</sub> = 1 g/cm³, g = 10 N/kg)",
            "Ein homogener Zylinder hängt an einer Federwaage, die in Luft {G} N anzeigt. Wird genau die Hälfte des Körpers (Achse senkrecht) ins Wasser getaucht, zeigt die Waage {G2} N. Wie groß ist die Dichte des Körpers, in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 N/kg)")),
          steps: X((w) => [
            w("Yarı batıkken kaldırma kuvveti: F = G − T = {G:1} − {G2:1} = {f:1} N. Bu kuvvet hacmin yarısına aittir; tam batık olsaydı F' = 2 · {f:1} = {=2*f:1} N olurdu.", "With half the object submerged the buoyant force is F = G − T = {G:1} − {G2:1} = {f:1} N. This belongs to half the volume; fully submerged it would be F' = 2 · {f:1} = {=2*f:1} N.", "Bei halb eingetauchtem Körper ist die Auftriebskraft F = G − T = {G:1} − {G2:1} = {f:1} N. Sie gehört zum halben Volumen; vollständig eingetaucht wäre F' = 2 · {f:1} = {=2*f:1} N."),
            w("F' = d<sub>su</sub>·g·V ve G = d<sub>c</sub>·g·V olduğundan d<sub>c</sub> / d<sub>su</sub> = G / F' ⇒ d<sub>c</sub> = {G:1} / {=2*f:1} · 1 = {r:1} g/cm³.", "F' = ρ<sub>water</sub>·g·V and G = ρ<sub>c</sub>·g·V, so ρ<sub>c</sub> / ρ<sub>water</sub> = G / F' ⇒ ρ<sub>c</sub> = {G:1} / {=2*f:1} · 1 = {r:1} g/cm³.", "F' = ρ<sub>Wasser</sub>·g·V und G = ρ<sub>K</sub>·g·V, also ρ<sub>K</sub> / ρ<sub>Wasser</sub> = G / F' ⇒ ρ<sub>K</sub> = {G:1} / {=2*f:1} · 1 = {r:1} g/cm³."),
          ]),
        },
        { // k4 taşırma kabı: havadaki ağırlık ve taşan su kütlesi → özkütle
          vars: { r: { values: [2, 2.5, 4, 5, 8] }, mt: { values: [50, 80, 100, 120, 200] }, G: "r * mt / 100", d1: "G / mt", d2: "10 * G / mt", d3: "mt / (100 * G)", d4: "1000 * G / mt" },
          where: [isInt("G", 1), ...dist(["r", "d1", "d2", "d3", "d4"], 3)],
          answer: "r", decimals: 1, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 196);
            s.add(f.dinamometre(60, 8, f.$("G") + " N"), f.cisimSekli(60, 100, 30, 32, "tas"), f.text(60, 184, FC(f, "havada", "in air", "in Luft"), { cls: "mut" }),
              f.tasmaKabi(130, 52, 100, 110, { damla: true }), f.cisimSekli(180, 140, 32, 32, "tas"), f.kapSivi(252, 126, 44, 36, 14, { kind: "tup" }), f.text(274, 112, FC(f, "taşan su", "overflow", "Überlauf"), { size: 11, cls: "mut" }), f.text(274, 180, "m = " + f.$("mt") + " g", { size: 11 }));
            return s;
          },
          text: X((w) => w("Bir taş parçası dinamometreye asıldığında dinamometre havada {G} N gösteriyor. Taş, ağzına kadar su dolu bir taşırma kabına tamamen daldırılıyor ve kaptan taşan suyun kütlesi {mt} g ölçülüyor. Taşın özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³, g = 10 N/kg)",
            "A piece of rock hangs from a spring balance, which reads {G} N in air. The rock is completely immersed in an overflow can filled to the brim with water, and the mass of the overflowing water is measured as {mt} g. What is the density of the rock, in g/cm³? (ρ<sub>water</sub> = 1 g/cm³, g = 10 N/kg)",
            "Ein Gesteinsstück hängt an einer Federwaage, die in Luft {G} N anzeigt. Es wird vollständig in ein bis zum Rand mit Wasser gefülltes Überlaufgefäß getaucht; die Masse des übergelaufenen Wassers beträgt {mt} g. Wie groß ist die Dichte des Gesteins, in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 N/kg)")),
          steps: X((w) => [
            w("Taşın hacmi taşan suyun hacmine eşittir: V = {mt} g / (1 g/cm³) = {mt} cm³.", "The rock's volume equals the volume of the overflowed water: V = {mt} g / (1 g/cm³) = {mt} cm³.", "Das Volumen des Steins entspricht dem Volumen des übergelaufenen Wassers: V = {mt} g / (1 g/cm³) = {mt} cm³."),
            w("Taşın kütlesi m = G / g = {G:1} / 10 = {=G/10:2} kg = {=G*100:0} g. Özkütle d = m / V = {=G*100:0} / {mt} = {r:1} g/cm³.", "The rock's mass is m = G / g = {G:1} / 10 = {=G/10:2} kg = {=G*100:0} g. Density ρ = m / V = {=G*100:0} / {mt} = {r:1} g/cm³.", "Die Masse des Steins ist m = G / g = {G:1} / 10 = {=G/10:2} kg = {=G*100:0} g. Dichte ρ = m / V = {=G*100:0} / {mt} = {r:1} g/cm³."),
          ]),
        },
        { // k5 ölçü silindiri + dinamometre
          vars: { r: { values: [2.5, 4, 5, 8] }, V: { values: [20, 30, 40, 50] }, G: "r * V / 100", d1: "G / V", d2: "10 * G / V", d3: "V / (100 * G)", d4: "G * V / 100" },
          where: [isInt("G", 1), ...dist(["r", "d1", "d2", "d3", "d4"], 3)],
          answer: "r", decimals: 1, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(450, 238), V0 = 50, V2 = V0 + v.V;
            s.add(f.dinamometre(40, 8, f.$("G") + " N"), f.cisimSekli(40, 100, 28, 28, "kure"), f.olcuSilindiri(140, 214, 56, 170, { max: 100, kat: [{ v: V0, cls: "liq" }], okuma: [{ v: V0, et: V0 + " cm³" }] }), f.olcuSilindiri(290, 214, 56, 170, { max: 100, kat: [{ v: V0, cls: "liq" }], cisim: { v: v.V, kind: "kure" }, okuma: [{ v: V2, et: V2 + " cm³" }] }));
            return s;
          },
          text: X((w) => w("Bir metal küre dinamometreye asıldığında dinamometre {G} N gösteriyor. Dereceli silindirde 50 cm³ su vardır; küre silindire tamamen daldırılınca su seviyesi {=50+V:0} cm³ çizgisine çıkıyor. Kürenin özkütlesi kaç g/cm³'tür? (g = 10 N/kg)",
            "A metal sphere hangs from a spring balance, which reads {G} N. A graduated cylinder holds 50 cm³ of water; when the sphere is completely immersed, the water level rises to the {=50+V:0} cm³ mark. What is the density of the sphere, in g/cm³? (g = 10 N/kg)",
            "Eine Metallkugel hängt an einer Federwaage, die {G} N anzeigt. Ein Messzylinder enthält 50 cm³ Wasser; taucht man die Kugel vollständig ein, steigt der Wasserspiegel auf die Marke {=50+V:0} cm³. Wie groß ist die Dichte der Kugel, in g/cm³? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Kürenin hacmi seviye farkıdır: V = {=50+V:0} − 50 = {V} cm³. Kütlesi m = G / g = {G:1} / 10 = {=G*100:0} g.", "The sphere's volume is the level difference: V = {=50+V:0} − 50 = {V} cm³. Its mass is m = G / g = {G:1} / 10 = {=G*100:0} g.", "Das Volumen der Kugel ist die Spiegeldifferenz: V = {=50+V:0} − 50 = {V} cm³. Ihre Masse ist m = G / g = {G:1} / 10 = {=G*100:0} g."),
            w("Özkütle d = m / V = {=G*100:0} / {V} = {r:1} g/cm³.", "Density ρ = m / V = {=G*100:0} / {V} = {r:1} g/cm³.", "Dichte ρ = m / V = {=G*100:0} / {V} = {r:1} g/cm³."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kaldirma-karismayan" (9 | kaldırma, orta): karışmayan iki sıvının ara yüzeyinde dengede cisim ----------
  {
    // katman sahnesi: alt sıvı (lh1 px), üst sıvı (lh2 px), cisim ara yüzeyde: üstte kalan yükseklik xt, altta xb (cm), ölçek px/cm
    const katman = (f, o) => {
      const s = f.svg(340, 190), top = 26, h = 156, yb = top + h, yi = yb - o.lh1, ys = yi - o.lh2, px = o.px, bt = yi - o.xt * px, bb = yi + o.xb * px, cw = o.H * px, cx = 100;
      s.add(f.kapSivi(50, top, 190, h, o.lh1, { kind: "beher", cls: o.c1, cls2: o.c2, lh2: o.lh2 }), f.cisimSekli(cx, (bt + bb) / 2, cw, bb - bt, o.kind || "blok", { et: o.et }),
        f.text(250, ys + o.lh2 / 2, o.n2, { a: "start", size: 11, cls: "mut" }), f.text(250, yi + o.lh1 / 2, o.n1, { a: "start", size: 11, cls: "mut" }));
      const xd = cx + cw / 2 + 10;
      if (o.dimT) s.add(f.dimV(xd, bt, yi, "", false), f.text(xd + 8, (bt + yi) / 2 - 6, o.dimT, { a: "start", size: 11, cls: "mut", halo: true }));
      if (o.dimB) s.add(f.dimV(xd, yi, bb, "", false), f.text(xd + 8, (yi + bb) / 2 + 6, o.dimB, { a: "start", size: 11, cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz9-kaldirma-karismayan-askida", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
      aile: "kaldirma-karismayan", unit: "g/cm³",
      scenarios: [
        { // k1 yağ-su ara yüzeyinde askıda küp: cismin özkütlesi
          vars: { H: { values: [10, 20] }, x: { values: [2, 4, 5, 6, 8] }, rc: "1 - 0.2 * x / H", d1: "0.8 * x / H", d2: "(H - x) / H", d3: "1 - 0.2 * (H - x) / H", d4: "x / H" },
          where: [isInt("rc", 2), ...dist(["rc", "d1", "d2", "d3", "d4"], 2)],
          answer: "rc", decimals: 2, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => katman(f, { H: v.H, lh1: 70, lh2: 62, px: 3.2, c1: "liq", c2: "liq2", xt: v.x, xb: v.H - v.x, et: "", n1: FC(f, "su", "water", "Wasser"), n2: FC(f, "yağ", "oil", "Öl"), dimT: f.$("x") + " cm", dimB: f.$("H") + " − " + f.$("x") + " cm" }),
          text: X((w) => w("Düşey kenarı {H} cm olan türdeş bir plastik küp, üst üste duran özkütlesi 0,8 g/cm³ olan yağ ile özkütlesi 1 g/cm³ olan suyun ara yüzeyinde, yağ içinde {x} cm'si kalacak biçimde dengede duruyor (küp tamamen sıvıların içindedir). Küpün özkütlesi kaç g/cm³'tür? (Sıvılar karışmaz.)",
            "A uniform plastic cube with a vertical edge of {H} cm rests in equilibrium at the interface between oil (0.8 g/cm³) lying on top of water (1 g/cm³), with {x} cm of its height in the oil (the cube is completely inside the liquids). What is the density of the cube, in g/cm³? (The liquids do not mix.)",
            "Ein homogener Kunststoffwürfel mit {H} cm senkrechter Kantenlänge schwebt an der Grenzfläche zwischen Öl (0,8 g/cm³) über Wasser (1 g/cm³), wobei {x} cm seiner Höhe im Öl liegen (der Würfel ist vollständig von Flüssigkeit umgeben). Wie groß ist die Dichte des Würfels, in g/cm³? (Die Flüssigkeiten mischen sich nicht.)")),
          steps: X((w) => [
            w("Küp dengede: ağırlık = yağın + suyun kaldırma kuvvetleri. Taban alanı A ise yağda V₁ = A·{x}, suda V₂ = A·({H} − {x}) hacim bulunur.", "The cube is in equilibrium: weight = buoyant force of oil + buoyant force of water. With base area A, the volume in oil is V₁ = A·{x}, in water V₂ = A·({H} − {x}).", "Der Würfel ist im Gleichgewicht: Gewichtskraft = Auftrieb des Öls + Auftrieb des Wassers. Bei der Grundfläche A liegen V₁ = A·{x} im Öl und V₂ = A·({H} − {x}) im Wasser."),
            w("d<sub>c</sub>·A·{H} = 0,8·A·{x} + 1·A·({H} − {x}) ⇒ d<sub>c</sub> = (0,8 · {x} + {=H-x:0}) / {H} = {rc:2} g/cm³.", "ρ<sub>c</sub>·A·{H} = 0.8·A·{x} + 1·A·({H} − {x}) ⇒ ρ<sub>c</sub> = (0.8 · {x} + {=H-x:0}) / {H} = {rc:2} g/cm³.", "ρ<sub>K</sub>·A·{H} = 0,8·A·{x} + 1·A·({H} − {x}) ⇒ ρ<sub>K</sub> = (0,8 · {x} + {=H-x:0}) / {H} = {rc:2} g/cm³."),
          ]),
        },
        { // k2 ters: özkütle verilmiş, yağda kalan yükseklik
          vars: { H: { values: [10, 20] }, rc: { values: [0.84, 0.88, 0.9, 0.92, 0.96] }, x: "5 * H * (1 - rc)", d1: "H * (1 - rc)", d2: "H * rc", d3: "H - x", d4: "100 * (1 - rc)" },
          where: [isInt("x"), "x < H", ...dist(["x", "d1", "d2", "d3", "d4"], 1)],
          answer: "x", decimals: 0, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => katman(f, { H: v.H, lh1: 70, lh2: 62, px: 3.2, c1: "liq", c2: "liq2", xt: v.x, xb: v.H - v.x, et: "", n1: FC(f, "su", "water", "Wasser"), n2: FC(f, "yağ", "oil", "Öl"), dimT: "x = ?", dimB: "" }),
          text: X((w) => w("Özkütlesi {rc} g/cm³ ve düşey kenarı {H} cm olan türdeş bir küp, üst üste duran özkütlesi 0,8 g/cm³ olan yağ ile özkütlesi 1 g/cm³ olan suyun ara yüzeyinde, tamamen sıvıların içinde dengede duruyor. Küpün yağ içinde kalan yüksekliği kaç cm'dir? (Sıvılar karışmaz.)",
            "A uniform cube of density {rc} g/cm³ and vertical edge {H} cm rests in equilibrium completely inside the liquids, at the interface between oil (0.8 g/cm³) lying on top of water (1 g/cm³). How many cm of its height lie in the oil? (The liquids do not mix.)",
            "Ein homogener Würfel der Dichte {rc} g/cm³ mit {H} cm senkrechter Kantenlänge schwebt vollständig in den Flüssigkeiten an der Grenzfläche zwischen Öl (0,8 g/cm³) über Wasser (1 g/cm³). Wie viele cm seiner Höhe liegen im Öl? (Die Flüssigkeiten mischen sich nicht.)")),
          steps: X((w) => [
            w("Dengede ağırlık = toplam kaldırma: {rc}·{H} = 0,8·x + 1·({H} − x) (A sadeleşir; x yağdaki yükseklik).", "In equilibrium weight = total buoyancy: {rc}·{H} = 0.8·x + 1·({H} − x) (A cancels; x is the height in oil).", "Im Gleichgewicht gilt Gewichtskraft = gesamter Auftrieb: {rc}·{H} = 0,8·x + 1·({H} − x) (A kürzt sich; x ist die Höhe im Öl)."),
            w("{=rc*H:2} = {H} − 0,2·x ⇒ x = ({H} − {=rc*H:2}) / 0,2 = {x:0} cm.", "{=rc*H:2} = {H} − 0.2·x ⇒ x = ({H} − {=rc*H:2}) / 0.2 = {x:0} cm.", "{=rc*H:2} = {H} − 0,2·x ⇒ x = ({H} − {=rc*H:2}) / 0,2 = {x:0} cm."),
          ]),
        },
        { // k3 cıva–su ara yüzeyinde metal küp: cıvada kalan derinlik
          vars: { H: { values: [8, 12, 16, 20] }, rc: { values: [4.15, 7.3, 10.45] }, xb: "H * (rc - 1) / 12.6", d1: "H * rc / 13.6", d2: "H / 2", d3: "H - xb", d4: "H * (rc - 1) / 13.6" },
          where: [isInt("xb"), ...dist(["xb", "d1", "d2", "d3", "d4"], 1)],
          answer: "xb", decimals: 0, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => katman(f, { H: v.H, lh1: 70, lh2: 62, px: 3, c1: "liq3", c2: "liq", xt: v.H - v.xb, xb: v.xb, et: "", n1: FC(f, "cıva", "mercury", "Quecksilber"), n2: FC(f, "su", "water", "Wasser"), dimT: "", dimB: "x = ?", kind: "blok" }),
          text: X((w) => w("Özkütlesi {rc} g/cm³ olan türdeş bir metal küpün düşey kenarı {H} cm'dir. Küp, özkütlesi 13,6 g/cm³ olan cıvanın üzerinde duran 1 g/cm³ özkütleli suyla cıvanın ara yüzeyinde, tamamen sıvıların içinde dengede yüzüyor. Küpün cıva içinde kalan yüksekliği kaç cm'dir?",
            "A uniform metal cube of density {rc} g/cm³ has a vertical edge of {H} cm. It floats in equilibrium, completely inside the liquids, at the interface between mercury (13.6 g/cm³) and the water (1 g/cm³) lying on top of it. How many cm of the cube's height lie in the mercury?",
            "Ein homogener Metallwürfel der Dichte {rc} g/cm³ hat {H} cm senkrechte Kantenlänge. Er schwimmt vollständig eingetaucht an der Grenzfläche zwischen Quecksilber (13,6 g/cm³) und dem darauf liegenden Wasser (1 g/cm³). Wie viele cm seiner Höhe liegen im Quecksilber?")),
          steps: X((w) => [
            w("Dengede ağırlık = cıvanın + suyun kaldırma kuvvetleri: {rc}·{H} = 13,6·x + 1·({H} − x).", "In equilibrium weight = buoyancy of mercury + of water: {rc}·{H} = 13.6·x + 1·({H} − x).", "Im Gleichgewicht gilt Gewichtskraft = Auftrieb des Quecksilbers + des Wassers: {rc}·{H} = 13,6·x + 1·({H} − x)."),
            w("12,6·x = {=rc*H:2} − {H} ⇒ x = {=rc*H-H:2} / 12,6 = {xb:0} cm.", "12.6·x = {=rc*H:2} − {H} ⇒ x = {=rc*H-H:2} / 12.6 = {xb:0} cm.", "12,6·x = {=rc*H:2} − {H} ⇒ x = {=rc*H-H:2} / 12,6 = {xb:0} cm."),
          ]),
        },
        { // k4 dinamometreye asılı cisim iki sıvı katmanında: dinamometre okuması
          vars: { V: { values: [200, 250, 400, 500] }, V1: { values: [50, 100, 150] }, G: { values: [4, 5, 6, 8] }, F: "(0.8 * V1 + (V - V1)) / 100", T: "G - F", d1: "G - V / 100", d2: "G - 0.8 * V / 100", d3: "G + F", d4: "F" },
          where: [isInt("T", 2), "T >= 0.5", "V1 <= 0.6 * V", ...dist(["T", "d1", "d2", "d3", "d4"], 2)],
          answer: "T", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(330, 240), top = 78, h = 150, yb = top + h, lh1 = 58, lh2 = 44, yi = yb - lh1, ys = yi - lh2, Hb = 60, bt = yi - (v.V1 / v.V) * Hb, bb = bt + Hb;
            s.add(f.kapSivi(60, top, 150, h, lh1, { kind: "beher", cls: "liq", cls2: "liq2", lh2 }), f.dinamometre(135, 6, "T = ?", { uz: bt - 72 }), f.cisimSekli(135, (bt + bb) / 2, 44, Hb, "blok"),
              f.text(220, ys + lh2 / 2, FC(f, "yağ (0,8 g/cm³)", "oil (0.8 g/cm³)", "Öl (0,8 g/cm³)"), { a: "start", size: 10, cls: "mut" }), f.text(220, yi + lh1 / 2, FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), { a: "start", size: 10, cls: "mut" }),
              f.text(104, (bt + yi) / 2, "V₁", { a: "end", size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Havada {G} N gelen, hacmi {V} cm³ olan türdeş bir cisim dinamometreye asılıp, üst üste duran özkütlesi 0,8 g/cm³ olan yağ ve özkütlesi 1 g/cm³ olan su katmanlarına tamamen daldırılıyor; hacminin {V1} cm³'ü yağ içindedir. Dinamometre kaç N gösterir? (Sıvılar karışmaz, g = 10 N/kg)",
            "An object of volume {V} cm³ that weighs {G} N in air hangs from a spring balance and is immersed completely in layers of oil (0.8 g/cm³) lying on top of water (1 g/cm³); {V1} cm³ of its volume is in the oil. What does the balance read, in N? (The liquids do not mix; g = 10 N/kg)",
            "Ein Körper mit {V} cm³ Volumen, der in Luft {G} N wiegt, hängt an einer Federwaage und wird vollständig in übereinander liegende Schichten aus Öl (0,8 g/cm³) und Wasser (1 g/cm³) getaucht; {V1} cm³ seines Volumens liegen im Öl. Was zeigt die Waage an, in N? (Die Flüssigkeiten mischen sich nicht; g = 10 N/kg)")),
          steps: X((w) => [
            w("Yağdaki kaldırma kuvveti: 800 · 10 · {=V1/1000000:6} = {=0.8*V1/100:2} N. Sudaki kısım ({=V-V1:0} cm³): 1000 · 10 · {=(V-V1)/1000000:6} = {=(V-V1)/100:2} N.", "Buoyant force in the oil: 800 · 10 · {=V1/1000000:6} = {=0.8*V1/100:2} N. In the water part ({=V-V1:0} cm³): 1000 · 10 · {=(V-V1)/1000000:6} = {=(V-V1)/100:2} N.", "Auftrieb im Öl: 800 · 10 · {=V1/1000000:6} = {=0.8*V1/100:2} N. Im Wasseranteil ({=V-V1:0} cm³): 1000 · 10 · {=(V-V1)/1000000:6} = {=(V-V1)/100:2} N."),
            w("Toplam F<sub>k</sub> = {F:2} N; dinamometre T = G − F<sub>k</sub> = {G} − {F:2} = {T:2} N.", "Total F<sub>b</sub> = {F:2} N; the balance reads T = G − F<sub>b</sub> = {G} − {F:2} = {T:2} N.", "Gesamter Auftrieb F<sub>A</sub> = {F:2} N; die Waage zeigt T = G − F<sub>A</sub> = {G} − {F:2} = {T:2} N."),
          ]),
        },
        { // k5 üstte bilinmeyen sıvı: özkütlesi
          vars: { H: { values: [8, 12] }, q: { values: [1, 2, 3] }, rc: { values: [0.85, 0.9, 0.95] }, x: "q * H / 4", rt: "(rc - (1 - q / 4)) / (q / 4)", d1: "rc * q / 4", d2: "rc - (1 - q / 4)", d3: "(rc - q / 4) / (1 - q / 4)", d4: "rc" },
          where: [isInt("rt", 2), "rt >= 0.6", "rt <= 0.95", ...dist(["rt", "d1", "d2", "d3", "d4"], 2)],
          answer: "rt", decimals: 2, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => katman(f, { H: v.H, lh1: 70, lh2: 62, px: 4, c1: "liq", c2: "liq2", xt: v.x, xb: v.H - v.x, et: "", n1: FC(f, "su", "water", "Wasser"), n2: FC(f, "X sıvısı", "liquid X", "Flüssigkeit X"), dimT: f.$("x") + " cm", dimB: f.$("H") + " − " + f.$("x") + " cm" }),
          text: X((w) => w("Düşey kenarı {H} cm ve özkütlesi {rc} g/cm³ olan türdeş bir küp, suyun üzerinde duran, suyla karışmayan bilinmeyen bir X sıvısı ile suyun ara yüzeyinde, tamamen sıvıların içinde dengede duruyor; küpün {x} cm'lik üst kısmı X sıvısındadır. X sıvısının özkütlesi kaç g/cm³'tür? (d<sub>su</sub> = 1 g/cm³)",
            "A uniform cube with a vertical edge of {H} cm and a density of {rc} g/cm³ rests in equilibrium completely inside the liquids, at the interface between water and an unknown liquid X lying on top of it (which does not mix with water); the upper {x} cm of the cube is in liquid X. What is the density of liquid X, in g/cm³? (ρ<sub>water</sub> = 1 g/cm³)",
            "Ein homogener Würfel mit {H} cm senkrechter Kantenlänge und der Dichte {rc} g/cm³ schwebt vollständig in den Flüssigkeiten an der Grenzfläche zwischen Wasser und einer darauf liegenden, mit Wasser nicht mischbaren unbekannten Flüssigkeit X; die obersten {x} cm des Würfels liegen in der Flüssigkeit X. Wie groß ist die Dichte der Flüssigkeit X, in g/cm³? (ρ<sub>Wasser</sub> = 1 g/cm³)")),
          steps: X((w) => [
            w("Dengede ağırlık = X'in + suyun kaldırma kuvvetleri: {rc}·{H} = d<sub>X</sub>·{x} + 1·({H} − {x}) (A sadeleşir).", "In equilibrium weight = buoyancy of X + of water: {rc}·{H} = ρ<sub>X</sub>·{x} + 1·({H} − {x}) (A cancels).", "Im Gleichgewicht gilt Gewichtskraft = Auftrieb von X + von Wasser: {rc}·{H} = ρ<sub>X</sub>·{x} + 1·({H} − {x}) (A kürzt sich)."),
            w("d<sub>X</sub> = ({=rc*H:2} − {=H-x:0}) / {x} = {rt:2} g/cm³.", "ρ<sub>X</sub> = ({=rc*H:2} − {=H-x:0}) / {x} = {rt:2} g/cm³.", "ρ<sub>X</sub> = ({=rc*H:2} − {=H-x:0}) / {x} = {rt:2} g/cm³."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kaldirma-gemi-yuk" (9 | kaldırma, orta): yüzen düzgün kesitli gövdenin su çizgisi ve yük ----------
  {
    // gemi sahnesi: o {px (önceki su çizgisinin şimdikinden yukarıda kalan piksel farkı), yuk, et (Δh etiketi), alt (alt yazı)}
    const gemiSahne = (f, o) => {
      const s = f.svg(340, 176), yw1 = 72, yw0 = yw1 + o.px;
      s.add(f.rect(12, yw1, 316, 140 - yw1, "liq"), f.line(12, yw1, 328, yw1, "liq-edge"), f.gemiSekli(50, 48, 170, 40, { kabin: true, yuk: o.yuk || 0 }), f.dashed(12, yw0, 328, yw0), f.dimV(250, yw0, yw1, "", false), f.text(258, yw0 + 12, o.et, { a: "start", size: 11, halo: true }));
      if (o.alt) s.add(f.text(170, 160, o.alt, { cls: "mut", size: 11 }));
      return s;
    };
    QB.add({
      id: "fiz9-kaldirma-gemi-yuk-seviye", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
      aile: "kaldirma-gemi-yuk", unit: "ton",
      scenarios: [
        { // k1 yük mavnası: batma farkından yükün kütlesi
          vars: { A: { values: [100, 200, 250, 400] }, dh: { values: [10, 20, 25, 40] }, M: "A * dh / 100", d1: "A * dh / 10", d2: "A * dh", d3: "A * dh / 1000", d4: "A * dh * 10" },
          where: [isInt("M", 1), ...dist(["M", "d1", "d2", "d3", "d4"], 1)],
          answer: "M", decimals: 1, unit: "ton", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => gemiSahne(f, { px: 10, yuk: 2, et: "Δh = " + f.$("dh") + " cm", alt: FC(f, "su hattı kesiti A = " + f.$("A") + " m²", "waterline area A = " + f.$("A") + " m²", "Wasserlinienfläche A = " + f.$("A") + " m²") }),
          text: X((w) => w("Su hattındaki kesiti dikdörtgen olan ve alanı {A} m² olan bir yük mavnasına yük yükleniyor. Yük yüklenince mavna, su içinde {dh} cm daha derine batıyor. Yüklenen yükün kütlesi kaç tondur? (d<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; mavnanın yanları düşeydir.)",
            "Cargo is loaded onto a barge whose cross-section at the waterline is a rectangle of area {A} m². After loading, the barge sinks {dh} cm deeper into the water. What is the mass of the cargo, in tonnes? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; the sides of the barge are vertical.)",
            "Auf einen Frachtkahn, dessen Querschnitt in der Wasserlinie ein Rechteck von {A} m² ist, wird Fracht geladen. Nach dem Beladen taucht der Kahn {dh} cm tiefer ins Wasser ein. Wie groß ist die Masse der Fracht, in t? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; die Seitenwände des Kahns sind senkrecht.)")),
          steps: X((w) => [
            w("Ek batan hacim: ΔV = A · Δh = {A} · {=dh/100:2} = {=A*dh/100:1} m³.", "Extra submerged volume: ΔV = A · Δh = {A} · {=dh/100:2} = {=A*dh/100:1} m³.", "Zusätzlich eingetauchtes Volumen: ΔV = A · Δh = {A} · {=dh/100:2} = {=A*dh/100:1} m³."),
            w("Yüzme dengesi: ek kaldırma kuvveti yükün ağırlığına eşittir. m = d<sub>su</sub> · ΔV = 1000 · {=A*dh/100:1} = {=A*dh*10:0} kg = {M:1} ton.", "Floating equilibrium: the extra buoyant force equals the weight of the cargo. m = ρ<sub>water</sub> · ΔV = 1000 · {=A*dh/100:1} = {=A*dh*10:0} kg = {M:1} tonnes.", "Schwimmgleichgewicht: der zusätzliche Auftrieb ist gleich der Gewichtskraft der Fracht. m = ρ<sub>Wasser</sub> · ΔV = 1000 · {=A*dh/100:1} = {=A*dh*10:0} kg = {M:1} t."),
          ]),
        },
        { // k2 feribot: araçlar binince batma
          vars: { n: { values: [5, 10, 15, 20] }, ma: { values: [1000, 1200, 1500] }, A: { values: [300, 400, 500, 600, 800] }, dh: "n * ma / (10 * A)", d1: "n * ma / (100 * A)", d2: "n * ma / A", d3: "n * ma / (1000 * A)", d4: "n * A / (10 * ma)" },
          where: [isInt("dh", 1), "dh <= 30", ...dist(["dh", "d1", "d2", "d3", "d4"], 2)],
          answer: "dh", decimals: 1, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => gemiSahne(f, { px: 10, yuk: 3, et: "Δh = ?", alt: FC(f, f.$("n") + " otomobil, her biri " + f.$("ma") + " kg", f.$("n") + " cars of " + f.$("ma") + " kg each", f.$("n") + " Autos zu je " + f.$("ma") + " kg") }),
          text: X((w) => w("Su hattındaki kesiti dikdörtgen olan ve alanı {A} m² olan bir feribota, her biri {ma} kg kütleli {n} otomobil biniyor. Feribot su içinde kaç cm daha derine batar? (d<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; feribotun yanları düşeydir.)",
            "{n} cars of {ma} kg each drive onto a ferry whose cross-section at the waterline is a rectangle of area {A} m². By how many cm does the ferry sink deeper into the water? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; the sides of the ferry are vertical.)",
            "Auf eine Fähre, deren Querschnitt in der Wasserlinie ein Rechteck von {A} m² ist, fahren {n} Autos zu je {ma} kg. Um wie viel cm taucht die Fähre tiefer ins Wasser ein? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; die Seitenwände der Fähre sind senkrecht.)")),
          steps: X((w) => [
            w("Eklenen kütle: m = {n} · {ma} = {=n*ma:0} kg. Dengede ek kaldırma kuvveti bu ağırlığa eşittir: d<sub>su</sub>·g·ΔV = m·g ⇒ ΔV = m / d<sub>su</sub> = {=n*ma/1000:2} m³.", "Added mass: m = {n} · {ma} = {=n*ma:0} kg. In equilibrium the extra buoyant force equals this weight: ρ<sub>water</sub>·g·ΔV = m·g ⇒ ΔV = m / ρ<sub>water</sub> = {=n*ma/1000:2} m³.", "Zusätzliche Masse: m = {n} · {ma} = {=n*ma:0} kg. Im Gleichgewicht ist der zusätzliche Auftrieb gleich dieser Gewichtskraft: ρ<sub>Wasser</sub>·g·ΔV = m·g ⇒ ΔV = m / ρ<sub>Wasser</sub> = {=n*ma/1000:2} m³."),
            w("Δh = ΔV / A = {=n*ma/1000:2} / {A} = {=n*ma/1000/A:4} m = {dh:1} cm.", "Δh = ΔV / A = {=n*ma/1000:2} / {A} = {=n*ma/1000/A:4} m = {dh:1} cm.", "Δh = ΔV / A = {=n*ma/1000:2} / {A} = {=n*ma/1000/A:4} m = {dh:1} cm."),
          ]),
        },
        { // k3 nehirden denize: sudaki batma azalır
          vars: { M: { values: [3000, 6000, 9000, 12000] }, A: { values: [1500, 2000, 3000, 4000] }, r2: { values: [1.2, 1.25] }, dh: "100 * M * (1 - 1 / r2) / A", d1: "100 * M * (r2 - 1) / A", d2: "100 * M / (r2 * A)", d3: "M * (1 - 1 / r2) / A", d4: "100 * M * (1 - 1 / r2) / (r2 * A)" },
          where: [isInt("dh", 1), "dh <= 100", "dh >= 5", ...dist(["dh", "d1", "d2", "d3", "d4"], 1)],
          answer: "dh", decimals: 1, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 176), yL = 70, yR = 78;
            s.add(f.rect(8, yL, 156, 136 - yL, "liq"), f.line(8, yL, 164, yL, "liq-edge"), f.gemiSekli(22, 46, 120, 40, { kabin: true, yuk: 2 }), f.rect(176, yR, 156, 136 - yR, "liq3"), f.line(176, yR, 332, yR, "liq-edge"), f.gemiSekli(190, 46, 120, 40, { kabin: true, yuk: 2 }),
              f.dashed(176, yL, 332, yL), f.dimV(322, yL, yR, "", false), f.text(86, 154, FC(f, "nehir: 1 g/cm³", "river: 1 g/cm³", "Fluss: 1 g/cm³"), { cls: "mut", size: 11 }), f.text(254, 154, FC(f, "deniz: " + f.$("r2") + " g/cm³", "sea: " + f.$("r2") + " g/cm³", "Meer: " + f.$("r2") + " g/cm³"), { cls: "mut", size: 11 }), f.text(318, 104, "Δh = ?", { a: "end", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Yükü ile birlikte kütlesi {M} ton olan bir gemi, özkütlesi 1 g/cm³ olan bir nehirden özkütlesi {r2} g/cm³ olan denize geçiyor. Geminin su hattındaki kesiti dikdörtgen olup alanı {A} m²'dir ve yanları düşeydir. Gemi denizde nehirdekine göre kaç cm daha az batar?",
            "A ship with its cargo has a mass of {M} tonnes and sails from a river (1 g/cm³) into the sea (density {r2} g/cm³). Its cross-section at the waterline is a rectangle of area {A} m² with vertical sides. By how many cm less does the ship sink in the sea than in the river?",
            "Ein Schiff mit Ladung hat {M} t Masse und fährt aus einem Fluss (1 g/cm³) ins Meer (Dichte {r2} g/cm³). Sein Querschnitt in der Wasserlinie ist ein Rechteck von {A} m² mit senkrechten Seiten. Um wie viel cm weniger taucht das Schiff im Meer ein als im Fluss?")),
          steps: X((w) => [
            w("Yüzen gemide batan hacim V = m / d: nehirde V₁ = {=M*1000:0} kg / 1000 = {M} m³; denizde V₂ = {=M*1000:0} / {=r2*1000:0} = {=M/r2:1} m³.", "For a floating ship the submerged volume is V = m / ρ: in the river V₁ = {=M*1000:0} kg / 1000 = {M} m³; in the sea V₂ = {=M*1000:0} / {=r2*1000:0} = {=M/r2:1} m³.", "Bei einem schwimmenden Schiff ist das eingetauchte Volumen V = m / ρ: im Fluss V₁ = {=M*1000:0} kg / 1000 = {M} m³; im Meer V₂ = {=M*1000:0} / {=r2*1000:0} = {=M/r2:1} m³."),
            w("Azalan hacim ΔV = {=M-M/r2:1} m³; Δh = ΔV / A = {=M-M/r2:1} / {A} = {=(M-M/r2)/A:3} m = {dh:1} cm.", "Decrease in volume ΔV = {=M-M/r2:1} m³; Δh = ΔV / A = {=M-M/r2:1} / {A} = {=(M-M/r2)/A:3} m = {dh:1} cm.", "Abnahme des Volumens ΔV = {=M-M/r2:1} m³; Δh = ΔV / A = {=M-M/r2:1} / {A} = {=(M-M/r2)/A:3} m = {dh:1} cm."),
          ]),
        },
        { // k4 yüzer iskele: kaç kişi çıktı
          vars: { A: { values: [10, 20, 30, 40, 50] }, dh: { values: [8, 10, 12, 16, 20] }, m: { values: [60, 80] }, n: "10 * A * dh / m", d1: "A * dh / m", d2: "100 * A * dh / m", d3: "5 * A * dh / m", d4: "m / (10 * A * dh)" },
          where: [isInt("n"), "n <= 100", "n >= 5", ...dist(["n", "d1", "d2", "d3", "d4"], 1)],
          answer: "n", decimals: 0, unit: { tr: "kişi", en: "people", de: "Personen" }, distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 176), yw1 = 84, yw0 = yw1 + 10;
            s.add(f.rect(12, yw1, 316, 140 - yw1, "liq"), f.line(12, yw1, 328, yw1, "liq-edge"), f.rect(50, 58, 200, 40, "obj"), f.kisi(90, 58, 34, 1), f.kisi(130, 58, 34, 1), f.kisi(170, 58, 34, 1), f.kisi(210, 58, 34, 1),
              f.dashed(12, yw0, 328, yw0), f.dimV(270, yw0, yw1, "", false), f.text(278, yw0 + 12, "Δh = " + f.$("dh") + " cm", { a: "start", size: 11, halo: true }), f.text(150, 160, FC(f, "iskele alanı A = " + f.$("A") + " m²", "pontoon area A = " + f.$("A") + " m²", "Pontonfläche A = " + f.$("A") + " m²"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Su üzerinde yüzen, alt yüzeyi dikdörtgen biçimli ve alanı {A} m² olan yüzer bir iskeleye ortalama kütlesi {m} kg olan kişiler çıkıyor. İskele, çıkan kişilerin ağırlığıyla suda {dh} cm daha derine batıyor. İskeleye kaç kişi çıkmıştır? (d<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; iskelenin yanları düşeydir.)",
            "People of average mass {m} kg step onto a floating pontoon whose underside is a rectangle of area {A} m². Under their weight the pontoon sinks {dh} cm deeper into the water. How many people have stepped onto it? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; the sides of the pontoon are vertical.)",
            "Auf einen schwimmenden Ponton mit rechteckiger Unterseite von {A} m² steigen Personen mit durchschnittlich {m} kg Masse. Unter ihrer Gewichtskraft taucht der Ponton {dh} cm tiefer ins Wasser ein. Wie viele Personen sind aufgestiegen? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; die Seitenwände des Pontons sind senkrecht.)")),
          steps: X((w) => [
            w("Ek batan hacim ΔV = A · Δh = {A} · {=dh/100:2} = {=A*dh/100:1} m³; ek kaldırma kuvveti sudan taşan ağırlıkla ölçülür: ΔM = d<sub>su</sub> · ΔV = {=A*dh*10:0} kg.", "Extra submerged volume ΔV = A · Δh = {A} · {=dh/100:2} = {=A*dh/100:1} m³; the extra buoyant force corresponds to a mass ΔM = ρ<sub>water</sub> · ΔV = {=A*dh*10:0} kg.", "Zusätzlich eingetauchtes Volumen ΔV = A · Δh = {A} · {=dh/100:2} = {=A*dh/100:1} m³; der zusätzliche Auftrieb entspricht einer Masse ΔM = ρ<sub>Wasser</sub> · ΔV = {=A*dh*10:0} kg."),
            w("Kişi sayısı n = ΔM / m = {=A*dh*10:0} / {m} = {n:0}.", "Number of people n = ΔM / m = {=A*dh*10:0} / {m} = {n:0}.", "Anzahl der Personen n = ΔM / m = {=A*dh*10:0} / {m} = {n:0}."),
          ]),
        },
        { // k5 laboratuvar: kutuya bilye eklenince batma derinliği
          vars: { A: { values: [100, 150, 200, 250] }, m0: { values: [300, 400, 500] }, n: { values: [2, 3, 4] }, h: "(m0 + n * 100) / A", d1: "m0 / A", d2: "n * 100 / A", d3: "(m0 + n) / A", d4: "(m0 + n * 100) / (2 * A)" },
          where: [isInt("h", 1), "h <= 9", ...dist(["h", "d1", "d2", "d3", "d4"], 1)],
          answer: "h", decimals: 1, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(330, 190), top = 20, hh = 130, lh = 76, ys = top + hh - lh;
            s.add(f.kapSivi(70, top, 200, hh, lh, { kind: "beher" }), f.poly([[104, ys - 20], [108, ys + 30], [204, ys + 30], [208, ys - 20]], "obj"), f.dimV(220, ys, ys + 30, "", false), f.text(228, ys + 15, "h = ?", { a: "start", cls: "b", halo: true }), f.text(280, 70, FC(f, "su", "water", "Wasser"), { a: "start", cls: "mut", size: 11 }));
            for (let i = 0; i < v.n; i++) s.add(f.circle(130 + i * 22, ys + 18, 7, "obj"));
            s.add(f.text(155, 174, FC(f, "kutu: m = " + f.$("m0") + " g, taban A = " + f.$("A") + " cm²", "box: m = " + f.$("m0") + " g, base A = " + f.$("A") + " cm²", "Schale: m = " + f.$("m0") + " g, Boden A = " + f.$("A") + " cm²"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Taban alanı {A} cm² olan, yanları düşey ve kütlesi {m0} g olan boş bir plastik kutu bir kapta suda yüzüyor. Kutunun içine kütleleri 100 g olan {n} bilye konuyor ve kutu yüzmeye devam ediyor. Kutu, suda kaç cm derinliğe batmıştır? (d<sub>su</sub> = 1 g/cm³)",
            "An empty plastic box of mass {m0} g with vertical sides and a base area of {A} cm² floats in a vessel of water. {n} marbles of 100 g each are placed in the box and it keeps floating. To what depth, in cm, is the box submerged? (ρ<sub>water</sub> = 1 g/cm³)",
            "Eine leere Kunststoffschale mit senkrechten Wänden, {m0} g Masse und {A} cm² Bodenfläche schwimmt in einem Gefäß mit Wasser. In die Schale werden {n} Kugeln zu je 100 g gelegt, und sie schwimmt weiter. Wie tief, in cm, taucht die Schale ein? (ρ<sub>Wasser</sub> = 1 g/cm³)")),
          steps: X((w) => [
            w("Toplam kütle: m = {m0} + {n} · 100 = {=m0+n*100:0} g. Yüzdüğüne göre kaldırma kuvveti bu ağırlığa eşittir: d<sub>su</sub>·V<sub>batan</sub> = m ⇒ V<sub>batan</sub> = {=m0+n*100:0} cm³.", "Total mass: m = {m0} + {n} · 100 = {=m0+n*100:0} g. Because it floats, the buoyant force equals this weight: ρ<sub>water</sub>·V<sub>sub</sub> = m ⇒ V<sub>sub</sub> = {=m0+n*100:0} cm³.", "Gesamtmasse: m = {m0} + {n} · 100 = {=m0+n*100:0} g. Weil sie schwimmt, ist der Auftrieb gleich dieser Gewichtskraft: ρ<sub>Wasser</sub>·V<sub>eing</sub> = m ⇒ V<sub>eing</sub> = {=m0+n*100:0} cm³."),
            w("Yanlar düşey olduğundan V = A · h ⇒ h = {=m0+n*100:0} / {A} = {h:1} cm.", "Because the sides are vertical, V = A · h ⇒ h = {=m0+n*100:0} / {A} = {h:1} cm.", "Weil die Wände senkrecht sind, gilt V = A · h ⇒ h = {=m0+n*100:0} / {A} = {h:1} cm."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kaldirma-seviye" (9 | kaldırma, zor): yüzen kaptan suya geçen cismin su seviyesine etkisi ----------
  {
    // önce/sonra sahnesi: sol kap yüzen düzenek, sağ kap sonraki durum; o {kind, cls, sol(f,y), sag(f,y), alt: [sol, sağ]}; seviye farkı 6 px (şematik)
    const onceSonra = (f, o) => {
      const s = f.svg(380, 200), top = 44, hh = 120, lh = 66, y1 = top + hh - lh, y2 = y1 + 6;
      s.add(f.kapSivi(20, top, 130, hh, lh, { kind: o.kind || "beher", cls: o.cls || "liq" }), o.sol(f, y1), f.kapSivi(210, top, 130, hh, lh - 6, { kind: o.kind || "beher", cls: o.cls || "liq" }), o.sag(f, y2),
        f.arrow(160, 100, 200, 100, "acc", 8), f.dashed(150, y1, 352, y1), f.dimV(350, y1, y2, "", false), f.text(356, y2 + 12, "Δh", { a: "start", size: 11, halo: true }),
        f.text(85, 186, o.alt[0], { cls: "mut", size: 11 }), f.text(275, 186, o.alt[1], { cls: "mut", size: 11 }));
      return s;
    };
    const kutu = (f, x, y) => f.poly([[x - 28, y - 20], [x - 24, y + 8], [x + 24, y + 8], [x + 28, y - 20]], "obj");
    QB.add({
      id: "fiz9-kaldirma-tasan-seviye-degisim", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
      aile: "kaldirma-seviye", unit: "cm",
      scenarios: [
        { // k1 akvaryum: yüzen kutudaki taş suya bırakılıyor
          vars: { m: { values: [400, 600, 800, 1000] }, rs: { values: [2, 2.5, 4, 5] }, A: { values: [1000, 1500, 2000, 2500] }, dh: "m * (1 - 1 / rs) / A", d1: "m / A", d2: "m / (rs * A)", d3: "m * (1 - 1 / rs) / A * 10", d4: "m * (1 + 1 / rs) / A" },
          where: [isInt("dh", 2), "dh >= 0.1", "dh <= 2", ...dist(["dh", "d1", "d2", "d3", "d4"], 2)],
          answer: "dh", decimals: 2, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => onceSonra(f, { kind: "akvaryum", sol: (f, y) => kutu(f, 85, y) + f.cisimSekli(85, y - 8, 22, 16, "tas"), sag: (f, y) => kutu(f, 275, y) + f.cisimSekli(310, 150, 22, 16, "tas"), alt: [FC(f, "taş kutunun içinde", "stone in the box", "Stein in der Schale"), FC(f, "taş suya bırakıldı", "stone dropped in", "Stein im Wasser")] }),
          text: X((w) => w("Tabanı {A} cm² olan dikdörtgenler prizması biçimli bir akvaryumdaki suda küçük bir plastik kutu yüzüyor; kutunun içinde kütlesi {m} g, özkütlesi {rs} g/cm³ olan bir taş vardır. Taş kutudan alınıp doğrudan suya bırakılıyor (taş dibe batıyor, kutu yüzmeye devam ediyor, su taşmıyor). Akvaryumdaki su seviyesi kaç cm alçalır? (d<sub>su</sub> = 1 g/cm³)",
            "A small plastic box floats on the water of a rectangular aquarium with a base of {A} cm²; inside the box is a stone of mass {m} g and density {rs} g/cm³. The stone is taken out of the box and dropped directly into the water (it sinks, the box keeps floating, no water spills). By how many cm does the water level in the aquarium fall? (ρ<sub>water</sub> = 1 g/cm³)",
            "In einem quaderförmigen Aquarium mit {A} cm² Grundfläche schwimmt eine kleine Kunststoffschale; darin liegt ein Stein mit {m} g Masse und der Dichte {rs} g/cm³. Der Stein wird aus der Schale genommen und direkt ins Wasser gelegt (er sinkt, die Schale schwimmt weiter, nichts läuft über). Um wie viel cm sinkt der Wasserspiegel im Aquarium? (ρ<sub>Wasser</sub> = 1 g/cm³)")),
          steps: X((w) => [
            w("Taş kutudayken kutu + taş yüzer: taşın ağırlığını desteklemek için ek {m} g su yer değiştirir ⇒ ΔV₁ = {m} cm³.", "While the stone is in the box, box + stone float: to support the stone's weight an extra {m} g of water is displaced ⇒ ΔV₁ = {m} cm³.", "Liegt der Stein in der Schale, schwimmt Schale + Stein: um die Gewichtskraft des Steins zu tragen, werden zusätzlich {m} g Wasser verdrängt ⇒ ΔV₁ = {m} cm³."),
            w("Taş dibe batınca yalnız kendi hacmini yer değiştirir: ΔV₂ = m / d = {m} / {rs} = {=m/rs:1} cm³. Yer değiştiren hacim {=m-m/rs:1} cm³ azalır.", "Once the stone sinks it displaces only its own volume: ΔV₂ = m / ρ = {m} / {rs} = {=m/rs:1} cm³. The displaced volume decreases by {=m-m/rs:1} cm³.", "Sinkt der Stein, verdrängt er nur sein eigenes Volumen: ΔV₂ = m / ρ = {m} / {rs} = {=m/rs:1} cm³. Das verdrängte Volumen nimmt um {=m-m/rs:1} cm³ ab."),
            w("Seviye değişimi Δh = (ΔV₁ − ΔV₂) / A = {=m-m/rs:1} / {A} = {dh:2} cm (alçalır).", "Change of level Δh = (ΔV₁ − ΔV₂) / A = {=m-m/rs:1} / {A} = {dh:2} cm (falls).", "Änderung des Spiegels Δh = (ΔV₁ − ΔV₂) / A = {=m-m/rs:1} / {A} = {dh:2} cm (sinkt)."),
          ]),
        },
        { // k2 gölet: bottaki çapa göle atılıyor (mm)
          vars: { m: { values: [200, 400, 500, 800, 1000] }, rs: { values: [5, 8] }, A: { values: [100, 200, 400, 500] }, dh: "m * (1 - 1 / rs) / A", d1: "m / A", d2: "m / (rs * A)", d3: "m * (1 - 1 / rs) / A / 10", d4: "m * (1 + 1 / rs) / A" },
          where: [isInt("dh", 1), "dh >= 1", "dh <= 20", ...dist(["dh", "d1", "d2", "d3", "d4"], 1)],
          answer: "dh", decimals: 1, unit: "mm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => onceSonra(f, { kind: "havuz", sol: (f, y) => f.gemiSekli(48, y - 14, 74, 18, { kabin: true }) + f.cisimSekli(70, y - 24, 18, 14, "tas"), sag: (f, y) => f.gemiSekli(238, y - 14, 74, 18, { kabin: true }) + f.cisimSekli(300, 154, 18, 14, "tas"), alt: [FC(f, "çapa botta", "anchor in the boat", "Anker im Boot"), FC(f, "çapa suya atıldı", "anchor thrown in", "Anker im Wasser")] }),
          text: X((w) => w("Yüzey alanı {A} m² olan küçük bir gölette yüzen botun içinde kütlesi {m} kg, özkütlesi {rs} g/cm³ olan bir demir çapa vardır. Çapa bottan alınıp göle atılıyor (çapa dibe batıyor, bot yüzmeye devam ediyor; gölün kıyıları düşeydir). Göldeki su seviyesi kaç mm alçalır? (d<sub>su</sub> = 1000 kg/m³)",
            "A boat floats on a small pond with a surface area of {A} m²; in the boat is an iron anchor of mass {m} kg and density {rs} g/cm³. The anchor is taken out and thrown into the pond (it sinks, the boat keeps floating; the banks of the pond are vertical). By how many mm does the water level of the pond fall? (ρ<sub>water</sub> = 1000 kg/m³)",
            "Auf einem kleinen Teich mit {A} m² Oberfläche schwimmt ein Boot; darin liegt ein Eisenanker mit {m} kg Masse und der Dichte {rs} g/cm³. Der Anker wird aus dem Boot genommen und in den Teich geworfen (er sinkt, das Boot schwimmt weiter; die Ufer des Teichs sind senkrecht). Um wie viel mm sinkt der Wasserspiegel des Teichs? (ρ<sub>Wasser</sub> = 1000 kg/m³)")),
          steps: X((w) => [
            w("Çapa botta iken ağırlığını taşımak için ΔV₁ = m / d<sub>su</sub> = {m} / 1000 = {=m/1000:2} m³ su yer değiştirir.", "While the anchor is in the boat, it displaces ΔV₁ = m / ρ<sub>water</sub> = {m} / 1000 = {=m/1000:2} m³ of water to carry its weight.", "Liegt der Anker im Boot, verdrängt er zur Aufnahme seiner Gewichtskraft ΔV₁ = m / ρ<sub>Wasser</sub> = {m} / 1000 = {=m/1000:2} m³ Wasser."),
            w("Suda yalnız kendi hacmini yer değiştirir: ΔV₂ = m / ({rs} · 1000) = {=m/(rs*1000):3} m³. Azalan hacim {=m/1000-m/(rs*1000):3} m³.", "In the water it displaces only its own volume: ΔV₂ = m / ({rs} · 1000) = {=m/(rs*1000):3} m³. The displaced volume decreases by {=m/1000-m/(rs*1000):3} m³.", "Im Wasser verdrängt er nur sein eigenes Volumen: ΔV₂ = m / ({rs} · 1000) = {=m/(rs*1000):3} m³. Das verdrängte Volumen nimmt um {=m/1000-m/(rs*1000):3} m³ ab."),
            w("Δh = ΔV / A = {=m/1000-m/(rs*1000):3} / {A} = {=(m/1000-m/(rs*1000))/A:5} m = {dh:1} mm.", "Δh = ΔV / A = {=m/1000-m/(rs*1000):3} / {A} = {=(m/1000-m/(rs*1000))/A:5} m = {dh:1} mm.", "Δh = ΔV / A = {=m/1000-m/(rs*1000):3} / {A} = {=(m/1000-m/(rs*1000))/A:5} m = {dh:1} mm."),
          ]),
        },
        { // k3 tuzlu su
          vars: { m: { values: [360, 600, 720, 960] }, rs: { values: [2, 3, 4, 6] }, A: { values: [800, 1000, 1200, 2000] }, dh: "m * (1 / 1.2 - 1 / rs) / A", d1: "m * (1 - 1 / rs) / A", d2: "m * (1 / 1.2 + 1 / rs) / A", d3: "m / (1.2 * A)", d4: "m * (1.2 - 1 / rs) / A" },
          where: [isInt("dh", 2), "dh >= 0.05", "dh <= 3", ...dist(["dh", "d1", "d2", "d3", "d4"], 2)],
          answer: "dh", decimals: 2, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => onceSonra(f, { kind: "beher", cls: "liq3", sol: (f, y) => kutu(f, 85, y) + f.cisimSekli(85, y - 8, 22, 16, "tas"), sag: (f, y) => kutu(f, 275, y) + f.cisimSekli(310, 150, 22, 16, "tas"), alt: [FC(f, "taş kutuda (tuzlu su)", "stone in box (brine)", "Stein in Schale (Sole)"), FC(f, "taş tuzlu suda", "stone in the brine", "Stein in der Sole")] }),
          text: X((w) => w("Tabanı {A} cm² olan silindirik bir kapta özkütlesi 1,2 g/cm³ olan tuzlu su vardır; suda yüzen küçük bir kutunun içinde kütlesi {m} g, özkütlesi {rs} g/cm³ olan bir metal parça bulunuyor. Parça kutudan alınıp tuzlu suya bırakılıyor (dibe batıyor, kutu yüzmeye devam ediyor, sıvı taşmıyor). Kaptaki sıvı seviyesi kaç cm alçalır?",
            "A cylindrical vessel with a base of {A} cm² contains brine of density 1.2 g/cm³; a small box floating in it holds a metal piece of mass {m} g and density {rs} g/cm³. The piece is taken out of the box and dropped into the brine (it sinks, the box keeps floating, nothing spills). By how many cm does the liquid level in the vessel fall?",
            "Ein zylindrisches Gefäß mit {A} cm² Bodenfläche enthält Salzwasser der Dichte 1,2 g/cm³; in der darin schwimmenden Schale liegt ein Metallstück mit {m} g Masse und der Dichte {rs} g/cm³. Das Stück wird aus der Schale genommen und ins Salzwasser gelegt (es sinkt, die Schale schwimmt weiter, nichts läuft über). Um wie viel cm sinkt der Flüssigkeitsspiegel im Gefäß?")),
          steps: X((w) => [
            w("Parça kutudayken ağırlığını taşımak için yer değiştiren tuzlu su hacmi ΔV₁ = m / d = {m} / 1,2 = {=m/1.2:1} cm³.", "While the piece is in the box, the volume of brine displaced to carry its weight is ΔV₁ = m / ρ = {m} / 1.2 = {=m/1.2:1} cm³.", "Liegt das Stück in der Schale, ist das zur Aufnahme seiner Gewichtskraft verdrängte Solevolumen ΔV₁ = m / ρ = {m} / 1,2 = {=m/1.2:1} cm³."),
            w("Dibe batınca yalnız kendi hacmini yer değiştirir: ΔV₂ = {m} / {rs} = {=m/rs:1} cm³. Azalan hacim {=m/1.2-m/rs:1} cm³.", "On the bottom it displaces only its own volume: ΔV₂ = {m} / {rs} = {=m/rs:1} cm³. The displaced volume decreases by {=m/1.2-m/rs:1} cm³.", "Am Boden verdrängt es nur sein eigenes Volumen: ΔV₂ = {m} / {rs} = {=m/rs:1} cm³. Das verdrängte Volumen nimmt um {=m/1.2-m/rs:1} cm³ ab."),
            w("Δh = ΔV / A = {=m/1.2-m/rs:1} / {A} = {dh:2} cm.", "Δh = ΔV / A = {=m/1.2-m/rs:1} / {A} = {dh:2} cm.", "Δh = ΔV / A = {=m/1.2-m/rs:1} / {A} = {dh:2} cm."),
          ]),
        },
        { // k4 iple sarkıtılan taş: seviye yükselmesinden dinamometre okuması
          vars: { A: { values: [50, 80, 100, 120, 200] }, dh: { values: [1, 1.5, 2, 2.5, 3] }, G: { values: [4, 5, 6, 8] }, V: "A * dh", Fk: "V / 100", T: "G - Fk", d1: "G - Fk / 2", d2: "G + Fk", d3: "Fk", d4: "G - V / 1000" },
          where: [isInt("V"), isInt("T", 1), "T >= 0.5", ...dist(["T", "d1", "d2", "d3", "d4"], 1)],
          answer: "T", decimals: 1, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(330, 230), top = 70, hh = 130, lh = 70, ys = top + hh - lh, dy = 8;
            s.add(f.kapSivi(60, top, 120, hh, lh, { kind: "beher" }), f.dinamometre(120, 6, "T = ?", { uz: 36 }), f.line(120, 102, 120, ys + 28), f.cisimSekli(120, ys + 44, 30, 32, "tas"), f.dashed(190, ys + dy, 250, ys + dy), f.dashed(190, ys, 250, ys), f.dimV(236, ys, ys + dy, "", false),
              f.text(244, ys + dy + 14, "Δh = " + f.$("dh") + " cm", { a: "start", size: 11, halo: true }), f.text(120, 216, FC(f, "G = " + f.$("G") + " N (havada), kap tabanı A = " + f.$("A") + " cm²", "G = " + f.$("G") + " N (in air), vessel base A = " + f.$("A") + " cm²", "G = " + f.$("G") + " N (in Luft), Gefäßboden A = " + f.$("A") + " cm²"), { cls: "mut", size: 10 }));
            return s;
          },
          text: X((w) => w("Havada dinamometreyle {G} N ölçülen bir taş, tabanı {A} cm² olan silindirik bir kaptaki suya iple tamamen daldırılıyor (taş kaba ya da kabın tabanına değmiyor, su taşmıyor). Taş daldırılınca kaptaki su seviyesi {dh} cm yükseliyor. Dinamometre kaç N gösterir? (d<sub>su</sub> = 1 g/cm³, g = 10 N/kg)",
            "A stone that weighs {G} N in air on a spring balance is lowered completely into the water of a cylindrical vessel with a base of {A} cm² (it touches neither the vessel nor its bottom, and no water spills). The water level rises by {dh} cm. What does the balance read, in N? (ρ<sub>water</sub> = 1 g/cm³, g = 10 N/kg)",
            "Ein Stein, der an der Federwaage in Luft {G} N anzeigt, wird an einer Schnur ganz in das Wasser eines zylindrischen Gefäßes mit {A} cm² Bodenfläche getaucht (er berührt weder Gefäß noch Boden, nichts läuft über). Der Wasserspiegel steigt um {dh} cm. Was zeigt die Waage an, in N? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 N/kg)")),
          steps: X((w) => [
            w("Taşın hacmi, suyun yükselmesiyle yer değiştiren hacme eşittir: V = A · Δh = {A} · {dh} = {V:0} cm³.", "The stone's volume equals the volume displaced by the rise of the water: V = A · Δh = {A} · {dh} = {V:0} cm³.", "Das Volumen des Steins entspricht dem durch den Anstieg verdrängten Volumen: V = A · Δh = {A} · {dh} = {V:0} cm³."),
            w("Kaldırma kuvveti F<sub>k</sub> = d<sub>su</sub>·g·V = 1000 · 10 · {=V/1000000:6} = {Fk:2} N.", "Buoyant force F<sub>b</sub> = ρ<sub>water</sub>·g·V = 1000 · 10 · {=V/1000000:6} = {Fk:2} N.", "Auftriebskraft F<sub>A</sub> = ρ<sub>Wasser</sub>·g·V = 1000 · 10 · {=V/1000000:6} = {Fk:2} N."),
            w("Dengede T = G − F<sub>k</sub> = {G} − {Fk:2} = {T:1} N.", "In equilibrium T = G − F<sub>b</sub> = {G} − {Fk:2} = {T:1} N.", "Im Gleichgewicht gilt T = G − F<sub>A</sub> = {G} − {Fk:2} = {T:1} N."),
          ]),
        },
        { // k5 içinde taş donmuş buz parçası eriyor
          vars: { m: { values: [100, 150, 200, 300] }, rs: { values: [2, 2.5, 4, 5] }, mb: { values: [200, 300, 400] }, A: { values: [200, 300, 400, 500] }, dh: "m * (1 - 1 / rs) / A", d1: "m / A", d2: "m / (rs * A)", d3: "(m + mb) / A", d4: "(mb + m) * (1 - 1 / rs) / A" },
          where: [isInt("dh", 2), "dh >= 0.1", "dh <= 3", ...dist(["dh", "d1", "d2", "d3", "d4"], 2)],
          answer: "dh", decimals: 2, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => onceSonra(f, { kind: "beher", sol: (f, y) => f.cisimSekli(85, y - 2, 56, 34, "buz") + f.cisimSekli(85, y + 2, 16, 12, "tas"), sag: (f, y) => f.cisimSekli(275, 150, 18, 14, "tas"), alt: [FC(f, "buz + taş yüzüyor", "ice + stone floating", "Eis + Stein schwimmen"), FC(f, "buz eridi, taş dipte", "ice melted, stone at bottom", "Eis geschmolzen, Stein am Boden")] }),
          text: X((w) => w("Tabanı {A} cm² olan silindirik bir kapta, içinde kütlesi {m} g, özkütlesi {rs} g/cm³ olan bir taş donmuş {mb} g kütleli bir buz parçası suda yüzüyor. Buz tamamen eriyor ve taş kabın dibine batıyor (su taşmıyor). Kaptaki su seviyesi kaç cm alçalır? (d<sub>su</sub> = 1 g/cm³; buz erirken kütlesi değişmez, kütlesi {mb} g olan buzun erimesinden oluşan suyun hacmi {mb} cm³'tür.)",
            "In a cylindrical vessel with a base of {A} cm², an ice piece of mass {mb} g that has a stone of mass {m} g and density {rs} g/cm³ frozen inside it floats in water. The ice melts completely and the stone sinks to the bottom (no water spills). By how many cm does the water level fall? (ρ<sub>water</sub> = 1 g/cm³; the mass does not change when ice melts, so {mb} g of ice gives {mb} cm³ of water.)",
            "In einem zylindrischen Gefäß mit {A} cm² Bodenfläche schwimmt ein Eisstück mit {mb} g Masse, in dem ein Stein mit {m} g Masse und der Dichte {rs} g/cm³ eingefroren ist. Das Eis schmilzt vollständig und der Stein sinkt auf den Boden (nichts läuft über). Um wie viel cm sinkt der Wasserspiegel? (ρ<sub>Wasser</sub> = 1 g/cm³; beim Schmelzen bleibt die Masse gleich, aus {mb} g Eis entstehen {mb} cm³ Wasser.)")),
          steps: X((w) => [
            w("Buz + taş yüzerken toplam ağırlıklarına eşit su yer değiştirir: V₁ = ({mb} + {m}) g / (1 g/cm³) = {=mb+m:0} cm³.", "While ice + stone float they displace water equal to their total weight: V₁ = ({mb} + {m}) g / (1 g/cm³) = {=mb+m:0} cm³.", "Solange Eis + Stein schwimmen, verdrängen sie Wasser entsprechend ihrer gesamten Gewichtskraft: V₁ = ({mb} + {m}) g / (1 g/cm³) = {=mb+m:0} cm³."),
            w("Buz eriyince {mb} cm³ su olur (seviyeye katkısı değişmez); taş yalnız kendi hacmini kaplar: V₂ = {mb} + {m} / {rs} = {=mb+m/rs:1} cm³.", "Once the ice melts it becomes {mb} cm³ of water (no change in level contribution); the stone occupies only its own volume: V₂ = {mb} + {m} / {rs} = {=mb+m/rs:1} cm³.", "Nach dem Schmelzen ergibt das Eis {mb} cm³ Wasser (kein Beitrag zur Änderung); der Stein nimmt nur sein eigenes Volumen ein: V₂ = {mb} + {m} / {rs} = {=mb+m/rs:1} cm³."),
            w("Δh = (V₁ − V₂) / A = {=m-m/rs:1} / {A} = {dh:2} cm.", "Δh = (V₁ − V₂) / A = {=m-m/rs:1} / {A} = {dh:2} cm.", "Δh = (V₁ − V₂) / A = {=m-m/rs:1} / {A} = {dh:2} cm."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================
  // AÇIK UÇLU (yazılı) kalıplar — 9 | basınç (3) ve 9 | kaldırma (3); aynı ailelerin kolay/orta/zor yazılı karşılıkları (Muzaffer-A6c, 2026-12-07)
  // ======================================================================================
  // ---------- 9 | basınç, açık uçlu, kolay — aile "kati-basinci": dikdörtgenler prizması, üç yüzey ----------
  {
    const { X, L3, FC } = QB.ORTAK;
    // ölçekli eğik görünüş: en uzun kenar (a) sabit genişliğe sığar; derinlik b 0,4 ölçekle (kabine perspektifi) çizilir
    // mod: "tek" | "yuk" (üstte ikinci cisim) | "kuvvet" (elle bastırma) | "iki" (iki yönelim yan yana)
    const blokFig = (mod) => (v, f) => {
      const s = f.svg(320, 184), iki = mod === "iki" || mod === "ikiyuk", k = (iki ? 72 : 130) / v.a, w = v.a * k, h = Math.max(3, v.c * k), dz = v.b * k * 0.4, x0 = iki ? 24 : 48, yG = 128;
      s.add(f.zemin("plain", 14, 306, yG), f.prizma(x0, yG, w, h, { dz }));
      if (iki) { const sep = FC(f, ", ", ", ", " · "); s.add(f.text(160, 180, "a = " + f.$("a") + " cm" + sep + "b = " + f.$("b") + " cm" + sep + "c = " + f.$("c") + " cm; m = " + f.$("m") + " kg", { cls: "mut" })); }
      else s.add(f.text(x0 + w + dz + 6, yG - 8, "c = " + f.$("c") + " cm", { a: "start", cls: "mut" }), f.text(x0 + w + dz + 6, yG - h - dz - 6, "b = " + f.$("b") + " cm", { a: "start", cls: "mut" }),
        f.dimH(x0, x0 + w, yG + 12, "a = " + f.$("a") + " cm", true), f.text(160, 180, "m = " + f.$("m") + " kg", { cls: "mut" }));
      if (mod === "yuk" || mod === "ikiyuk") {
        const wt = w * 0.42, ht = Math.max(16, wt * 0.45), dt = dz * 0.42;
        const xt = x0 + dz * 0.45 + 14, yt = yG - h - dz * 0.35;
        s.add(f.prizma(xt, yt, wt, ht, { dz: dt }), f.text(xt + (wt + dt) / 2, yt - ht - dt - 11, "m₂ = " + f.$("m2") + " kg", { halo: true }));
      } else if (mod === "kuvvet") {
        const cx = x0 + w / 2 + dz / 2, cy = yG - h - dz / 2;
        s.add(f.arrow(cx, cy - 40, cx, cy, "acc"), f.text(cx + 8, cy - 44, "F = " + f.$("Fe") + " N", { a: "start", halo: true }));
      }
      if (iki) {
        const x1 = 184;
        if (mod === "ikiyuk") { const wt2 = Math.min(w * 0.42, v.c * k * 2.2 + 8), ht2 = Math.max(16, wt2 * 0.45); s.add(f.prizma(x1 + (v.c * k) / 2 - wt2 / 2, yG - v.a * k - dz * 0.35, wt2, ht2, { dz: dz * 0.42 })); }
        s.add(f.prizma(x1, yG, v.c * k, v.a * k, { dz }), f.text(x0 + (w + dz) / 2, 152, FC(f, "en geniş yüzeyde", "on largest face", "auf größter Fläche"), { cls: "mut", size: 11 }), f.text(x1 + (v.c * k + dz) / 2, 152, FC(f, "en küçük yüzeyde", "on smallest face", "auf kleinster Fläche"), { cls: "mut", size: 11 }));
      }
      return s;
    };
    QB.add({
      id: "fiz9-basinc-yaz-prizma-yuzey", subject: "fizik", topic: "basinc", grade: 9, level: 1,
      aile: "kati-basinci",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "Pa", answer: "P1", decimals: 0,
          text: L3("Cisim, en geniş yüzeyi (a × b) üzerinde durduğunda (varsa üstündeki yük ya da ek kuvvet dahil) zemine uyguladığı basınç kaç Pa'dır? (g = 10 N/kg)", "What pressure does the object exert on the ground when it rests on its largest face (a × b), including any load or extra force on top? Give the answer in Pa. (g = 10 N/kg)", "Welchen Druck übt der Körper auf den Boden aus, wenn er auf seiner größten Fläche (a × b) liegt (eine Auflast oder Zusatzkraft eingeschlossen)? Angabe in Pa. (g = 10 N/kg)"),
          solution: L3("A₁ = {a} · {b} = {=a*b:0} cm² = {=a*b/10000:4} m². Zemine etkiyen kuvvet: F = m·g + F<sub>ek</sub> = {=m*10:1} + {Fx:1} = {Ft:1} N (ek yük ya da kuvvet yoksa F<sub>ek</sub> = 0). P₁ = F / A₁ = {Ft:1} / {=a*b/10000:4} = {P1:0} Pa.", "A₁ = {a} · {b} = {=a*b:0} cm² = {=a*b/10000:4} m². Force on the ground: F = m·g + F<sub>extra</sub> = {=m*10:1} + {Fx:1} = {Ft:1} N (F<sub>extra</sub> = 0 if there is no extra load or force). P₁ = F / A₁ = {Ft:1} / {=a*b/10000:4} = {P1:0} Pa.", "A₁ = {a} · {b} = {=a*b:0} cm² = {=a*b/10000:4} m². Kraft auf den Boden: F = m·g + F<sub>zus</sub> = {=m*10:1} + {Fx:1} = {Ft:1} N (F<sub>zus</sub> = 0, wenn keine Auflast oder Zusatzkraft vorhanden ist). p₁ = F / A₁ = {Ft:1} / {=a*b/10000:4} = {P1:0} Pa.") },
        { kind: "number", points: 2, unit: "Pa", answer: "P2", decimals: 0,
          text: L3("Cisim en küçük yüzeyi (b × c) üzerine dikildiğinde (yük ya da ek kuvvet aynı kalıyor) zemine uyguladığı basınç kaç Pa'dır?", "What pressure does the object exert on the ground when it stands on its smallest face (b × c), with the load or extra force unchanged? Give the answer in Pa.", "Welchen Druck übt der Körper aus, wenn er auf seiner kleinsten Fläche (b × c) steht (Auflast bzw. Zusatzkraft unverändert)? Angabe in Pa."),
          solution: L3("A₂ = {b} · {c} = {=b*c:0} cm² = {=b*c/10000:4} m². Kuvvet değişmez: P₂ = F / A₂ = {Ft:1} / {=b*c/10000:4} = {P2:0} Pa.", "A₂ = {b} · {c} = {=b*c:0} cm² = {=b*c/10000:4} m². The force is unchanged: P₂ = F / A₂ = {Ft:1} / {=b*c/10000:4} = {P2:0} Pa.", "A₂ = {b} · {c} = {=b*c:0} cm² = {=b*c/10000:4} m². Die Kraft bleibt gleich: p₂ = F / A₂ = {Ft:1} / {=b*c/10000:4} = {P2:0} Pa.") },
        { kind: "number", points: 1, unit: "×", answer: "r", decimals: 1,
          text: L3("Cismi en geniş yüzeyinden en küçük yüzeyine çevirince basınç kaç katına çıkar?", "By what factor does the pressure increase when the object is turned from its largest face onto its smallest face?", "Um welchen Faktor steigt der Druck, wenn der Körper von der größten auf die kleinste Fläche gedreht wird?"),
          solution: L3("Kuvvet aynı kaldığı için P ∝ 1 / A: P₂ / P₁ = A₁ / A₂ = ({a} · {b}) / ({b} · {c}) = {r:1}.", "The force stays the same, so P ∝ 1 / A: P₂ / P₁ = A₁ / A₂ = ({a} · {b}) / ({b} · {c}) = {r:1}.", "Die Kraft bleibt gleich, also p ∝ 1 / A: p₂ / p₁ = A₁ / A₂ = ({a} · {b}) / ({b} · {c}) = {r:1}.") },
      ],
      scenarios: [
        { // k1 tuğla, tek başına
          vars: { a: { values: [20, 24, 25] }, b: { values: [10, 12] }, c: { values: [5, 6] }, m: { values: [2, 2.4, 3, 3.6, 4.8] }, Fx: { values: [0] }, Ft: "10 * m + Fx", P1: "10000 * Ft / (a * b)", P2: "10000 * Ft / (b * c)", r: "a / c" },
          where: [isInt("P1"), isInt("P2"), isInt("r", 1)],
          figure: blokFig("tek"),
          text: X((w) => w("Boyutları a = {a} cm, b = {b} cm, c = {c} cm olan dikdörtgenler prizması biçimli, kütlesi {m} kg olan bir tuğla yatay zemine bırakılıyor (şekil, ölçeklidir; b derinliktir).",
            "A brick shaped like a rectangular box with dimensions a = {a} cm, b = {b} cm, c = {c} cm and mass {m} kg is placed on level ground (figure, to scale; b is the depth).",
            "Ein quaderförmiger Ziegel mit den Maßen a = {a} cm, b = {b} cm, c = {c} cm und einer Masse von {m} kg wird auf waagerechten Boden gelegt (Abbildung maßstäblich; b ist die Tiefe).")),
        },
        { // k2 buz kalıbı, üstünde çuval
          vars: { a: { values: [50, 60, 80] }, b: { values: [25, 30, 40] }, c: { values: [10, 20] }, m: { values: [20, 24, 30, 36, 48] }, m2: { values: [5, 10, 12, 15, 20] }, Fx: "10 * m2", Ft: "10 * m + Fx", P1: "10000 * Ft / (a * b)", P2: "10000 * Ft / (b * c)", r: "a / c" },
          where: [isInt("P1"), isInt("P2"), isInt("r", 1)],
          figure: blokFig("yuk"),
          text: X((w) => w("Bir lokantanın soğuk deposunda a = {a} cm, b = {b} cm, c = {c} cm boyutlarında, kütlesi {m} kg olan dikdörtgenler prizması biçimli bir buz kalıbının üzerine kütlesi {m2} kg olan bir balık kasası konmuştur (şekil, ölçeklidir). Kasa buzun en geniş yüzeyine oturur.",
            "In a restaurant's cold store a fish crate of mass {m2} kg is placed on a block of ice shaped like a rectangular box, a = {a} cm, b = {b} cm, c = {c} cm and of mass {m} kg (figure, to scale). The crate rests on the largest face of the ice.",
            "In einem Kühlraum steht eine Fischkiste mit {m2} kg Masse auf einem quaderförmigen Eisblock mit a = {a} cm, b = {b} cm, c = {c} cm und {m} kg Masse (Abbildung maßstäblich). Die Kiste liegt auf der größten Fläche des Eises.")),
        },
        { // k3 beton blok: iki yönelim yan yana çizilir
          vars: { a: { values: [40, 50, 60] }, b: { values: [20, 25, 30] }, c: { values: [10, 15] }, m: { values: [24, 30, 36, 45, 60] }, Fx: { values: [0] }, Ft: "10 * m + Fx", P1: "10000 * Ft / (a * b)", P2: "10000 * Ft / (b * c)", r: "a / c" },
          where: [isInt("P1"), isInt("P2"), isInt("r", 1)],
          figure: blokFig("iki"),
          text: X((w) => w("Bir inşaat sahasında a = {a} cm, b = {b} cm, c = {c} cm boyutlarında, kütlesi {m} kg olan dikdörtgenler prizması biçimli bir beton blok önce en geniş yüzeyi üzerinde duruyor, sonra bir vinçle kaldırılıp en küçük yüzeyi üzerine dikiliyor (şekil, ölçeklidir).",
            "On a building site a concrete block shaped like a rectangular box, a = {a} cm, b = {b} cm, c = {c} cm and of mass {m} kg, first rests on its largest face and is then lifted by a crane and stood on its smallest face (figure, to scale).",
            "Auf einer Baustelle liegt ein quaderförmiger Betonblock mit a = {a} cm, b = {b} cm, c = {c} cm und {m} kg Masse zunächst auf seiner größten Fläche und wird dann mit einem Kran auf seine kleinste Fläche gestellt (Abbildung maßstäblich).")),
        },
        { // k4 kitap, elle bastırma
          vars: { a: { values: [30, 25] }, b: { values: [20, 15] }, c: { values: [4, 5, 3, 2] }, m: { values: [0.6, 0.9, 1.2, 1.5, 1.8] }, Fe: { values: [6, 9, 12, 15, 18, 24] }, Fx: "Fe", Ft: "10 * m + Fx", P1: "10000 * Ft / (a * b)", P2: "10000 * Ft / (b * c)", r: "a / c" },
          where: [isInt("P1"), isInt("P2"), isInt("r", 1), "c < b"],
          figure: blokFig("kuvvet"),
          text: X((w) => w("Kütlesi {m} kg olan kalın bir ansiklopedi, a = {a} cm, b = {b} cm, c = {c} cm boyutlarındaki dikdörtgenler prizması biçiminde kabul ediliyor. Masanın üzerindeki bu kitaba bir öğrenci eliyle düşey olarak aşağı doğru F = {Fe} N'luk kuvvet uyguluyor (şekil, ölçeklidir).",
            "A thick encyclopedia of mass {m} kg is treated as a rectangular box of a = {a} cm, b = {b} cm, c = {c} cm. A student presses vertically down on this book on a table with a hand force F = {Fe} N (figure, to scale).",
            "Ein dickes Lexikon mit {m} kg Masse wird als Quader mit a = {a} cm, b = {b} cm, c = {c} cm betrachtet. Ein Schüler drückt mit der Hand mit F = {Fe} N senkrecht nach unten auf dieses auf einem Tisch liegende Buch (Abbildung maßstäblich).")),
        },
        { // k5 çelik levha, üstünde kasa
          vars: { a: { values: [100, 120, 150] }, b: { values: [20, 25, 30] }, c: { values: [10, 12, 15] }, m: { values: [60, 75, 90, 120, 150] }, m2: { values: [30, 40, 60, 80] }, Fx: "10 * m2", Ft: "10 * m + Fx", P1: "10000 * Ft / (a * b)", P2: "10000 * Ft / (b * c)", r: "a / c" },
          where: [isInt("P1"), isInt("P2"), isInt("r", 1)],
          figure: blokFig("ikiyuk"),
          text: X((w) => w("Bir atölyede a = {a} cm, b = {b} cm, c = {c} cm boyutlarında, kütlesi {m} kg olan dikdörtgenler prizması biçimli bir çelik kutu profil betonarme zeminde duruyor; profilin üzerinde kütlesi {m2} kg olan bir alet kasası durmaktadır. Profil önce yatık biçimde (en geniş yüzeyi altta), sonra kasayla birlikte dikilerek (en küçük yüzeyi üstünde, kasa üstte) zemine oturtuluyor (şekil, ölçeklidir).",
            "In a workshop a steel box section shaped like a rectangular box, a = {a} cm, b = {b} cm, c = {c} cm and of mass {m} kg, rests on a concrete floor; a tool chest of mass {m2} kg stands on top of it. The section is first placed lying flat (largest face down) and then stood on its smallest face with the chest on top (figure, to scale).",
            "In einer Werkstatt liegt ein quaderförmiges Stahlkastenprofil mit a = {a} cm, b = {b} cm, c = {c} cm und {m} kg Masse auf einem Betonboden; darauf steht eine Werkzeugkiste mit {m2} kg Masse. Das Profil wird zuerst flach (größte Fläche unten) und dann mit der Kiste obenauf auf die kleinste Fläche gestellt (Abbildung maßstäblich).")),
        },
      ],
    });
  }

  // ---------- 9 | basınç, açık uçlu, orta — aile "sivi-derinlik": sıvı basıncı, toplam basınç, kapağa etkiyen kuvvet ----------
  {
    const { X, L3, FC } = QB.ORTAK;
    const derinFig = (kind, cls, ad) => (v, f) => {
      const s = f.svg(320, 178);
      s.add(f.kapSivi(70, 22, 180, 130, 100, { kind, cls }), f.dimV(100, 52, 112, "h = " + f.$("h") + " m", false, true), f.rect(246, 102, 8, 20, "obj"), f.text(160, 12, FC(f, ad[0], ad[1], ad[2]) + " (d = " + f.$("d") + " g/cm³)", { cls: "mut" }), f.text(160, 170, FC(f, "kapak: A = " + f.$("A") + " cm²", "hatch: A = " + f.$("A") + " cm²", "Klappe: A = " + f.$("A") + " cm²"), { cls: "mut" }));
      return s;
    };
    QB.add({
      id: "fiz9-basinc-yaz-sivi-derinlik", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "sivi-derinlik",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "kPa", answer: "P", decimals: 1,
          text: L3("Sıvı yüzeyinden h derinlikteki kapağın bulunduğu noktada yalnız sıvının oluşturduğu basınç kaç kPa'dır? (g = 10 N/kg)", "What pressure, in kPa, does the liquid alone produce at the depth h of the hatch? (g = 10 N/kg)", "Welchen Druck in kPa erzeugt allein die Flüssigkeit in der Tiefe h der Klappe? (g = 10 N/kg)"),
          solution: L3("d = {d} g/cm³ = {=d*1000:0} kg/m³. P = d · g · h = {=d*1000:0} · 10 · {h} = {=d*10000*h:0} Pa = {P:1} kPa.", "ρ = {d} g/cm³ = {=d*1000:0} kg/m³. P = ρ · g · h = {=d*1000:0} · 10 · {h} = {=d*10000*h:0} Pa = {P:1} kPa.", "ρ = {d} g/cm³ = {=d*1000:0} kg/m³. p = ρ · g · h = {=d*1000:0} · 10 · {h} = {=d*10000*h:0} Pa = {P:1} kPa.") },
        { kind: "number", points: 2, unit: "kPa", answer: "Pt", decimals: 1,
          text: L3("Sıvının yüzeyi açık hava ile temas ediyor ve açık hava basıncı {P0} kPa'dır. Aynı noktadaki toplam basınç kaç kPa'dır?", "The surface of the liquid is open to the air, whose pressure is {P0} kPa. What is the total pressure at the same point, in kPa?", "Die Flüssigkeitsoberfläche ist zur Luft hin offen, deren Druck {P0} kPa beträgt. Wie groß ist der Gesamtdruck am selben Punkt in kPa?"),
          solution: L3("Toplam basınç = açık hava basıncı + sıvı basıncı = {P0} + {P:1} = {Pt:1} kPa.", "Total pressure = atmospheric pressure + liquid pressure = {P0} + {P:1} = {Pt:1} kPa.", "Gesamtdruck = Luftdruck + Flüssigkeitsdruck = {P0} + {P:1} = {Pt:1} kPa.") },
        { kind: "number", points: 2, unit: "N", answer: "F", decimals: 1,
          text: L3("Kapağın alanı {A} cm² ise sıvının kapağa uyguladığı kuvvet kaç N'dur? (Yalnız sıvı basıncını alın; kapak küçük olduğundan basınç kapak boyunca sabit kabul edilir.)", "The hatch has an area of {A} cm². What force does the liquid exert on it, in N? (Use the liquid pressure only; the hatch is small, so take the pressure as constant over it.)", "Die Klappe hat eine Fläche von {A} cm². Welche Kraft übt die Flüssigkeit auf sie aus, in N? (Nur den Flüssigkeitsdruck verwenden; die Klappe ist klein, der Druck gilt als konstant.)"),
          solution: L3("F = P · A = {=P*1000:0} Pa · {=A/10000:4} m² = {F:1} N.", "F = P · A = {=P*1000:0} Pa · {=A/10000:4} m² = {F:1} N.", "F = p · A = {=P*1000:0} Pa · {=A/10000:4} m² = {F:1} N.") },
      ],
      scenarios: [
        { // k1 akvaryum
          vars: { d: { values: [1] }, h: { values: [0.3, 0.4, 0.5, 0.6] }, A: { values: [100, 200, 250, 400] }, P0: { values: [100] }, P: "10 * d * h", Pt: "P0 + P", F: "P * A / 10" },
          where: [isInt("P", 1), isInt("F", 1)],
          figure: derinFig("akvaryum", "liq", ["su", "water", "Wasser"]),
          text: X((w) => w("Büyük bir akvaryumun yan camında, su yüzeyinden h = {h} m aşağıda, alanı {A} cm² olan küçük bir bakım kapağı bulunuyor (şekil). Akvaryum suyla doludur.",
            "In the side glass of a large aquarium, h = {h} m below the water surface, there is a small service hatch of area {A} cm² (figure). The aquarium is full of water.",
            "In der Seitenscheibe eines großen Aquariums befindet sich h = {h} m unter der Wasseroberfläche eine kleine Wartungsklappe mit {A} cm² Fläche (Abbildung). Das Aquarium ist mit Wasser gefüllt.")),
        },
        { // k2 yağ tankı
          vars: { d: { values: [0.8] }, h: { values: [2, 3, 4, 5] }, A: { values: [50, 100, 200, 250] }, P0: { values: [100] }, P: "10 * d * h", Pt: "P0 + P", F: "P * A / 10" },
          where: [isInt("P", 1), isInt("F", 1)],
          figure: derinFig("beher", "liq2", ["yağ", "oil", "Öl"]),
          text: X((w) => w("Bir deponun silindirik tankında özkütlesi {d} g/cm³ olan yağ vardır. Tankın yan duvarında, yağ yüzeyinden h = {h} m aşağıda, alanı {A} cm² olan bir boşaltma kapağı bulunuyor (şekil).",
            "A cylindrical storage tank holds oil of density {d} g/cm³. In its side wall, h = {h} m below the oil surface, there is a discharge hatch of area {A} cm² (figure).",
            "Ein zylindrischer Lagertank enthält Öl der Dichte {d} g/cm³. In seiner Seitenwand befindet sich h = {h} m unter der Ölfläche eine Ablassklappe mit {A} cm² Fläche (Abbildung).")),
        },
        { // k3 baraj
          vars: { d: { values: [1] }, h: { values: [10, 15, 20, 30, 40] }, A: { values: [100, 200, 250, 500] }, P0: { values: [100] }, P: "10 * d * h", Pt: "P0 + P", F: "P * A / 10" },
          where: [isInt("P", 1), isInt("F", 1)],
          figure: derinFig("havuz", "liq", ["baraj gölü", "reservoir", "Stausee"]),
          text: X((w) => w("Bir baraj gölünün duvarında, göl yüzeyinden h = {h} m derinde, alanı {A} cm² olan küçük bir denetim kapağı bulunuyor (şekil). Gölün suyu tatlıdır.",
            "In the wall of a dam, h = {h} m below the surface of the reservoir, there is a small inspection hatch of area {A} cm² (figure). The reservoir holds fresh water.",
            "In der Mauer einer Talsperre befindet sich h = {h} m unter dem Wasserspiegel eine kleine Kontrollklappe mit {A} cm² Fläche (Abbildung). Der Stausee enthält Süßwasser.")),
        },
        { // k4 Ölü Deniz
          vars: { d: { values: [1.2] }, h: { values: [5, 10, 15, 20] }, A: { values: [20, 50, 100, 250] }, P0: { values: [100] }, P: "10 * d * h", Pt: "P0 + P", F: "P * A / 10" },
          where: [isInt("P", 1), isInt("F", 1)],
          figure: derinFig("havuz", "liq3", ["çok tuzlu su", "very salty water", "stark salziges Wasser"]),
          text: X((w) => w("Bir araştırma kabininin camında, özkütlesi {d} g/cm³ olan çok tuzlu su yüzeyinden h = {h} m aşağıda, alanı {A} cm² olan küçük bir gözlem kapağı bulunuyor (şekil).",
            "A research cabin has a small observation hatch of area {A} cm² h = {h} m below the surface of very salty water of density {d} g/cm³ (figure).",
            "Eine Forschungskabine hat h = {h} m unter der Oberfläche von stark salzhaltigem Wasser der Dichte {d} g/cm³ eine kleine Beobachtungsklappe mit {A} cm² Fläche (Abbildung).")),
        },
        { // k5 cıva
          vars: { d: { values: [13.6] }, h: { values: [0.1, 0.2, 0.25, 0.5] }, A: { values: [5, 10, 20] }, P0: { values: [100] }, P: "10 * d * h", Pt: "P0 + P", F: "P * A / 10" },
          where: [isInt("P", 1), isInt("F", 1)],
          figure: derinFig("beher", "liq3", ["cıva", "mercury", "Quecksilber"]),
          text: X((w) => w("Bir laboratuvarda özkütlesi {d} g/cm³ olan cıva dolu geniş bir tüpün yan yüzünde, cıva yüzeyinden h = {h} m aşağıda, alanı {A} cm² olan küçük bir cam pencere bulunuyor (şekil).",
            "In a laboratory a wide tube is filled with mercury of density {d} g/cm³. In its side, h = {h} m below the mercury surface, there is a small glass window of area {A} cm² (figure).",
            "In einem Labor ist ein weites Rohr mit Quecksilber der Dichte {d} g/cm³ gefüllt. In seiner Seite befindet sich h = {h} m unter der Quecksilberoberfläche ein kleines Glasfenster mit {A} cm² Fläche (Abbildung).")),
        },
      ],
    });
  }

  // ---------- 9 | basınç, açık uçlu, zor — aile "hidrolik-sistem": F₁ elde edilişi (doğrudan, kol, kütle, çok basış) + Pascal + hacim korunumu + iş ----------
  {
    const { X, L3, FC } = QB.ORTAK;
    // ortak U gövde (sol dar, sağ geniş silindir) + kurguya özel donanım; etiketler tüp duvarlarından uzakta
    const hidFig = (mod) => (v, f) => {
      const s = f.svg(340, 184), base = 150, A1 = "A₁ = " + f.$("A1") + " cm²", A2 = "A₂ = " + v.A1 * v.r + " cm²";
      s.add(f.rect(40, 90, 40, base - 90, "liq"), f.rect(170, 100, 120, base - 100, "liq"), f.rect(40, base - 25, 250, 25, "liq"),
        f.polyline([[40, 66], [40, base], [290, base], [290, 78]]), f.polyline([[80, 66], [80, base - 25], [170, base - 25], [170, 78]]),
        f.rect(38, 82, 44, 8, "obj"), f.rect(168, 92, 124, 8, "obj"), f.text(60, base + 15, A1, { size: 11, cls: "mut" }), f.text(230, base + 15, A2, { size: 11, cls: "mut" }));
      if (mod === "dogrudan") {        // araç krikosu: doğrudan kuvvet, yük
        s.add(f.rect(190, 52, 80, 40, "obj", 4), f.text(230, 72, FC(f, "araç", "car", "Auto"), { halo: true }), f.arrow(60, 24, 60, 80, "acc"), f.text(94, 30, "F₁ = " + f.$("F1") + " N", { a: "start", halo: true }), f.text(94, 50, "s₁ = " + f.$("s1") + " cm", { a: "start", cls: "mut", halo: true }));
      } else if (mod === "pres") {     // balya presi: üstte sabit plaka
        s.add(f.rect(186, 52, 92, 40, "obj", 3), f.text(232, 72, FC(f, "balya", "bale", "Ballen"), { halo: true }), f.rect(176, 30, 112, 10, "obj"), f.line(182, 40, 182, 92, "ln thick"), f.line(282, 40, 282, 92, "ln thick"),
          f.arrow(60, 24, 60, 80, "acc"), f.text(94, 30, "F₁ = " + f.$("F1") + " N", { a: "start", halo: true }), f.text(94, 50, "s₁ = " + f.$("s1") + " cm", { a: "start", cls: "mut", halo: true }));
      } else if (mod === "kol") {      // pedal kolu: kuvvet kolun ucunda, kol oranı n
        s.add(f.line(14, 30, 60, 82, "ln thick"), f.dot(14, 30, 3), f.arrow(2, 70, 22, 46, "acc", 6), f.text(94, 30, "Fp = " + f.$("Fp") + " N", { a: "start", halo: true }), f.text(94, 50, FC(f, "kol oranı: " + v.n, "lever ratio: " + v.n, "Hebelverhältnis: " + v.n), { a: "start", cls: "mut", halo: true }),
          f.rect(196, 48, 70, 44, "obj", 4), f.circle(231, 70, 16, "ghost"), f.text(231, 34, FC(f, "tekerlek diski", "wheel disc", "Radscheibe"), { size: 10, cls: "mut", halo: true }));
      } else if (mod === "kutle") {    // küçük pistona konan kütle
        s.add(f.rect(46, 44, 28, 38, "obj", 3), f.text(60, 63, "m₁", { halo: true }), f.text(94, 40, "m₁ = " + f.$("m1") + " kg", { a: "start", halo: true }), f.text(94, 58, "s₁ = " + f.$("s1") + " cm", { a: "start", cls: "mut", halo: true }),
          f.rect(196, 44, 72, 48, "obj", 4), f.text(232, 68, FC(f, "yük", "load", "Last"), { halo: true }));
      } else {                          // ayak pompası: n basış
        s.add(f.line(12, 26, 62, 74, "ln thick"), f.dot(12, 26, 3), f.text(94, 30, f.$("n") + " " + FC(f, "basış", "strokes", "Hübe"), { a: "start", halo: true }), f.text(94, 50, FC(f, "her basış " + v.s + " cm", "each stroke " + v.s + " cm", "je Hub " + v.s + " cm"), { a: "start", cls: "mut", halo: true }),
          f.rect(200, 62, 64, 30, "obj", 6), f.rect(212, 40, 40, 22, "obj", 4), f.text(232, 32, FC(f, "koltuk + kişi", "chair + person", "Stuhl + Person"), { size: 10, cls: "mut", halo: true }));
      }
      return s;
    };
    QB.add({
      id: "fiz9-basinc-yaz-hidrolik-is", subject: "fizik", topic: "basinc", grade: 9, level: 3,
      aile: "hidrolik-sistem",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "F2", decimals: 0,
          text: L3("Küçük pistona iletilen kuvvet F₁ = {F1} N ise büyük pistonun uyguladığı kuvvet F₂ kaç N'dur?", "If the force on the small piston is F₁ = {F1} N, what force F₂ does the large piston exert, in N?", "Beträgt die Kraft auf den kleinen Kolben F₁ = {F1} N, welche Kraft F₂ übt dann der große Kolben aus, in N?"),
          solution: L3("A₂ / A₁ = {=A1*r:0} / {A1} = {r:0}. Pascal ilkesi: F₁ / A₁ = F₂ / A₂ ⇒ F₂ = F₁ · A₂ / A₁ = {F1} · {r:0} = {F2:0} N.", "A₂ / A₁ = {=A1*r:0} / {A1} = {r:0}. Pascal's principle: F₁ / A₁ = F₂ / A₂ ⇒ F₂ = F₁ · A₂ / A₁ = {F1} · {r:0} = {F2:0} N.", "A₂ / A₁ = {=A1*r:0} / {A1} = {r:0}. Pascal-Prinzip: F₁ / A₁ = F₂ / A₂ ⇒ F₂ = F₁ · A₂ / A₁ = {F1} · {r:0} = {F2:0} N.") },
        { kind: "number", points: 2, unit: "cm", answer: "x", decimals: 1,
          text: L3("Küçük piston toplam s₁ = {s1} cm aşağı itilirse büyük piston kaç cm yükselir? (Sıvı sıkıştırılamaz, sızıntı yoktur.)", "If the small piston is pushed down a total of s₁ = {s1} cm, by how many cm does the large piston rise? (The liquid is incompressible and there are no leaks.)", "Wird der kleine Kolben insgesamt um s₁ = {s1} cm nach unten gedrückt, um wie viele cm steigt der große Kolben? (Die Flüssigkeit ist inkompressibel, es gibt keine Lecks.)"),
          solution: L3("Hacim korunur: A₁ · s₁ = A₂ · x ⇒ x = s₁ · A₁ / A₂ = {s1} / {r:0} = {x:1} cm.", "Volume is conserved: A₁ · s₁ = A₂ · x ⇒ x = s₁ · A₁ / A₂ = {s1} / {r:0} = {x:1} cm.", "Das Volumen bleibt erhalten: A₁ · s₁ = A₂ · x ⇒ x = s₁ · A₁ / A₂ = {s1} / {r:0} = {x:1} cm.") },
        { kind: "number", points: 3, unit: "J", answer: "W", decimals: 1,
          text: L3("Küçük pistona uygulanan kuvvetin yaptığı iş kaç J'dür? Büyük pistonun yaptığı iş ile karşılaştırıp yorumlayın.", "How much work, in J, does the force on the small piston do? Compare it with the work done on the large piston and comment.", "Welche Arbeit in J verrichtet die Kraft am kleinen Kolben? Vergleichen Sie sie mit der Arbeit am großen Kolben und kommentieren Sie."),
          partial: [{ points: 1, text: L3("s₁ = {s1} cm = {=s1/100:2} m dönüşümünü yapar.", "Converts s₁ = {s1} cm = {=s1/100:2} m.", "Rechnet s₁ = {s1} cm = {=s1/100:2} m um.") }],
          solution: L3("W₁ = F₁ · s₁ = {F1} · {=s1/100:2} = {W:1} J. Büyük pistonun işi: W₂ = F₂ · x = {F2:0} · {=x/100:3} = {=F2*x/100:1} J. İki iş eşittir: hidrolik düzenek kuvveti kazandırır, ama iş kazancı sağlamaz (enerji korunur).", "W₁ = F₁ · s₁ = {F1} · {=s1/100:2} = {W:1} J. Work on the large piston: W₂ = F₂ · x = {F2:0} · {=x/100:3} = {=F2*x/100:1} J. The two are equal: a hydraulic system multiplies force but gives no gain in work (energy is conserved).", "W₁ = F₁ · s₁ = {F1} · {=s1/100:2} = {W:1} J. Arbeit am großen Kolben: W₂ = F₂ · x = {F2:0} · {=x/100:3} = {=F2*x/100:1} J. Beide sind gleich: Die Anlage vervielfacht die Kraft, aber nicht die Arbeit (Energieerhaltung).") },
      ],
      scenarios: [
        { // k1 araç krikosu: F₁ doğrudan
          vars: { F1: { values: [100, 150, 200, 250] }, A1: { values: [2, 4, 5] }, r: { values: [20, 25, 40] }, s1: { values: [20, 25, 40, 50] }, F2: "F1 * r", x: "s1 / r", W: "F1 * s1 / 100" },
          where: [isInt("x", 1), isInt("W", 1), "x >= 0.5"],
          figure: hidFig("dogrudan"),
          text: X((w) => w("Bir oto lastikçisindeki hidrolik krikonun küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {=A1*r:0} cm²'dir. Usta küçük pistona doğrudan F₁ = {F1} N'luk kuvvet uyguluyor ve küçük piston {s1} cm iniyor (şekil).",
            "In a tyre shop's hydraulic jack the small piston has an area of {A1} cm² and the large piston {=A1*r:0} cm². The mechanic applies a force F₁ = {F1} N directly to the small piston, which moves down {s1} cm (figure).",
            "Beim hydraulischen Wagenheber einer Reifenwerkstatt hat der kleine Kolben {A1} cm² und der große Kolben {=A1*r:0} cm² Fläche. Der Mechaniker übt direkt F₁ = {F1} N auf den kleinen Kolben aus, der sich {s1} cm nach unten bewegt (Abbildung).")),
        },
        { // k2 balya presi: sıkıştırma
          vars: { F1: { values: [200, 300, 400, 500] }, A1: { values: [4, 5, 10] }, r: { values: [10, 20, 25, 50] }, s1: { values: [10, 20, 25, 50] }, F2: "F1 * r", x: "s1 / r", W: "F1 * s1 / 100" },
          where: [isInt("x", 1), isInt("W", 1), "x >= 0.4"],
          figure: hidFig("pres"),
          text: X((w) => w("Bir geri dönüşüm tesisindeki hidrolik balya presinin küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {=A1*r:0} cm²'dir. Küçük pistona F₁ = {F1} N'luk kuvvet uygulanıyor ve küçük piston {s1} cm iniyor; balya, büyük piston ile sabit üst plaka arasında sıkışıyor (şekil).",
            "In a recycling plant's hydraulic baler the small piston has an area of {A1} cm² and the large piston {=A1*r:0} cm². A force F₁ = {F1} N acts on the small piston, which moves down {s1} cm; the bale is squeezed between the large piston and a fixed upper plate (figure).",
            "Bei der hydraulischen Ballenpresse einer Recyclinganlage hat der kleine Kolben {A1} cm² und der große Kolben {=A1*r:0} cm² Fläche. Auf den kleinen Kolben wirkt F₁ = {F1} N, er bewegt sich {s1} cm nach unten; der Ballen wird zwischen dem großen Kolben und einer festen Deckplatte gepresst (Abbildung).")),
        },
        { // k3 pedal kolu: F₁ = Fp · n
          vars: { Fp: { values: [40, 50, 60, 80, 100] }, n: { values: [3, 4, 5] }, F1: "Fp * n", A1: { values: [2, 4, 5] }, r: { values: [4, 5, 10] }, s1: { values: [10, 15, 20, 30] }, F2: "F1 * r", x: "s1 / r", W: "F1 * s1 / 100" },
          where: [isInt("x", 1), isInt("W", 1), "x >= 1"],
          figure: hidFig("kol"),
          text: X((w) => w("Bir kamyonun hidrolik fren sisteminde pedal kolu, sürücünün pedala uyguladığı F<sub>p</sub> = {Fp} N'luk kuvveti {n} katına çıkararak ana silindirin küçük pistonuna iletir (F₁ = {Fp} · {n} = {F1} N). Ana silindir pistonunun alanı {A1} cm², tekerlek silindirinin pistonunun alanı {=A1*r:0} cm²'dir; ana piston {s1} cm iner (şekil).",
            "In a lorry's hydraulic brake the pedal lever multiplies the force F<sub>p</sub> = {Fp} N applied by the driver by {n} and passes it to the small piston of the master cylinder (F₁ = {Fp} · {n} = {F1} N). The master piston has an area of {A1} cm², the wheel-cylinder piston {=A1*r:0} cm²; the master piston moves down {s1} cm (figure).",
            "Bei der Hydraulikbremse eines Lkw vervielfacht der Pedalhebel die vom Fahrer aufgebrachte Kraft F<sub>p</sub> = {Fp} N um das {n}-fache und gibt sie an den kleinen Kolben des Geberzylinders weiter (F₁ = {Fp} · {n} = {F1} N). Der Geberkolben hat {A1} cm², der Radkolben {=A1*r:0} cm² Fläche; der Geberkolben bewegt sich {s1} cm nach unten (Abbildung).")),
        },
        { // k4 küçük pistona konan kütle: F₁ = m₁·g
          vars: { m1: { values: [20, 30, 40, 50] }, F1: "10 * m1", A1: { values: [4, 5, 10] }, r: { values: [25, 40, 50] }, s1: { values: [40, 50, 80, 100] }, F2: "F1 * r", x: "s1 / r", W: "F1 * s1 / 100" },
          where: [isInt("x", 1), isInt("W", 1), "x >= 0.8"],
          figure: hidFig("kutle"),
          text: X((w) => w("Bir tamirhanedeki hidrolik platformun küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {=A1*r:0} cm²'dir. Küçük pistonun üzerine kütlesi {m1} kg olan bir ağırlık konuyor (g = 10 N/kg); ağırlık yavaşça {s1} cm iniyor ve büyük pistonun üzerindeki yükü kaldırıyor (şekil).",
            "The small piston of a garage's hydraulic platform has an area of {A1} cm² and the large piston {=A1*r:0} cm². A weight of mass {m1} kg is placed on the small piston (g = 10 N/kg); it slowly descends {s1} cm and lifts the load on the large piston (figure).",
            "Der kleine Kolben einer hydraulischen Hebebühne hat {A1} cm², der große Kolben {=A1*r:0} cm² Fläche. Auf den kleinen Kolben wird ein Gewicht von {m1} kg gelegt (g = 10 N/kg); es sinkt langsam {s1} cm ab und hebt die Last auf dem großen Kolben (Abbildung).")),
        },
        { // k5 ayak pompası: n basış, s1 = n·s
          vars: { F1: { values: [50, 75, 100, 150] }, n: { values: [10, 15, 20, 25] }, s: { values: [2, 4, 5] }, s1: "n * s", A1: { values: [2, 4, 5] }, r: { values: [10, 20, 25] }, F2: "F1 * r", x: "s1 / r", W: "F1 * s1 / 100" },
          where: [isInt("x", 1), isInt("W", 1), "x >= 0.8"],
          figure: hidFig("pompa"),
          text: X((w) => w("Bir berber koltuğunu yükselten hidrolik düzeneğin küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {=A1*r:0} cm²'dir. Berber ayak pompasıyla küçük pistona her basışta F₁ = {F1} N'luk kuvvet uyguluyor; küçük piston her basışta {s} cm iniyor ve koltuk {n} kez pompalanarak yükseltiliyor (şekil).",
            "A barber's chair is raised by a hydraulic system whose small piston has an area of {A1} cm² and whose large piston has {=A1*r:0} cm². With a foot pump the barber applies F₁ = {F1} N to the small piston on every stroke; the small piston moves down {s} cm per stroke and the chair is raised by {n} strokes (figure).",
            "Ein Friseurstuhl wird von einer Hydraulik angehoben, deren kleiner Kolben {A1} cm² und deren großer Kolben {=A1*r:0} cm² Fläche hat. Mit der Fußpumpe übt der Friseur bei jedem Hub F₁ = {F1} N auf den kleinen Kolben aus; der kleine Kolben bewegt sich je Hub {s} cm nach unten, der Stuhl wird mit {n} Hüben angehoben (Abbildung).")),
        },
      ],
    });
  }

  // ---------- 9 | kaldırma, açık uçlu, kolay — aile "kaldirma-yuzen": yüzen blokta kaldırma kuvveti, batan hacim ----------
  {
    const { X, L3, FC } = QB.ORTAK;
    const yuzenFig = (kind, cls, ad) => (v, f) => {
      const s = f.svg(320, 178), p = v.dc / v.ds;
      s.add(f.kapSivi(70, 30, 180, 120, 70, { kind: "beher", cls }), f.cisimSekli(160, 62 + 36 * p, 56, 36, kind),
        f.text(160, 14, "V = " + f.$("V") + " cm³", { halo: true }), f.text(160, 170, FC(f, ad[0], ad[1], ad[2]) + " (d = " + f.$("ds") + " g/cm³)", { cls: "mut" }));
      return s;
    };
    QB.add({
      id: "fiz9-kaldirma-yaz-yuzen-blok", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
      aile: "kaldirma-yuzen",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "F", decimals: 2,
          text: L3("Cisim yüzerken sıvının ona uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg)", "What buoyant force does the liquid exert on the floating object, in N? (g = 10 N/kg)", "Welche Auftriebskraft übt die Flüssigkeit auf den schwimmenden Körper aus, in N? (g = 10 N/kg)"),
          solution: L3("Cismin kütlesi m = d<sub>c</sub> · V = {dc} · {V} = {m:0} g = {=m/1000:3} kg. Yüzen cisimde kaldırma kuvveti ağırlığa eşittir: F = m·g = {=m/1000:3} · 10 = {F:2} N.", "Mass of the object m = ρ<sub>o</sub> · V = {dc} · {V} = {m:0} g = {=m/1000:3} kg. For a floating object the buoyant force equals the weight: F = m·g = {=m/1000:3} · 10 = {F:2} N.", "Masse des Körpers m = ρ<sub>K</sub> · V = {dc} · {V} = {m:0} g = {=m/1000:3} kg. Beim Schwimmen ist die Auftriebskraft gleich der Gewichtskraft: F = m·g = {=m/1000:3} · 10 = {F:2} N.") },
        { kind: "number", points: 2, unit: "cm³", answer: "Vb", decimals: 1,
          text: L3("Cismin sıvı içinde kalan (batan) kısmının hacmi kaç cm³'tür?", "What is the volume of the part of the object that is below the liquid surface, in cm³?", "Wie groß ist das Volumen des Körperteils unter der Flüssigkeitsoberfläche, in cm³?"),
          solution: L3("F = d<sub>s</sub> · g · V<sub>b</sub> ⇒ V<sub>b</sub> = m / d<sub>s</sub> = {m:0} g / {ds} g/cm³ = {Vb:1} cm³.", "F = ρ<sub>l</sub> · g · V<sub>b</sub> ⇒ V<sub>b</sub> = m / ρ<sub>l</sub> = {m:0} g / {ds} g/cm³ = {Vb:1} cm³.", "F = ρ<sub>Fl</sub> · g · V<sub>b</sub> ⇒ V<sub>b</sub> = m / ρ<sub>Fl</sub> = {m:0} g / {ds} g/cm³ = {Vb:1} cm³.") },
        { kind: "number", points: 1, unit: "%", answer: "p", decimals: 1,
          text: L3("Cismin hacminin yüzde kaçı sıvının içindedir?", "What percentage of the object's volume is below the liquid surface?", "Wie viel Prozent des Körpervolumens befinden sich unter der Flüssigkeitsoberfläche?"),
          solution: L3("V<sub>b</sub> / V = {Vb:1} / {V} = {=Vb/V:3} ⇒ %{p:1}. (Aynı sonuç d<sub>c</sub> / d<sub>s</sub> = {dc} / {ds} ile de bulunur.)", "V<sub>b</sub> / V = {Vb:1} / {V} = {=Vb/V:3} ⇒ {p:1} %. (The same result follows from ρ<sub>o</sub> / ρ<sub>l</sub> = {dc} / {ds}.)", "V<sub>b</sub> / V = {Vb:1} / {V} = {=Vb/V:3} ⇒ {p:1} %. (Dasselbe ergibt sich aus ρ<sub>K</sub> / ρ<sub>Fl</sub> = {dc} / {ds}.)") },
      ],
      scenarios: [
        { // k1 tahta blok, su
          vars: { V: { values: [200, 400, 500, 1000] }, dc: { values: [0.5, 0.6, 0.75] }, ds: { values: [1] }, m: "dc * V", F: "m / 100", Vb: "m / ds", p: "100 * dc / ds" },
          where: [isInt("m"), isInt("F", 2), isInt("Vb", 1), isInt("p", 1)],
          figure: yuzenFig("tahta", "liq", ["su", "water", "Wasser"]),
          text: X((w) => w("Hacmi {V} cm³ olan türdeş bir tahta blok, özkütlesi {ds} g/cm³ olan suyun yüzeyinde yatay durumda yüzüyor. Tahtanın özkütlesi {dc} g/cm³'tür (şekil).",
            "A uniform wooden block of volume {V} cm³ floats in water of density {ds} g/cm³. The wood has a density of {dc} g/cm³ (figure).",
            "Ein homogener Holzblock mit {V} cm³ Volumen schwimmt in Wasser der Dichte {ds} g/cm³. Das Holz hat eine Dichte von {dc} g/cm³ (Abbildung).")),
        },
        { // k2 buz parçası
          vars: { V: { values: [100, 200, 500, 1000] }, dc: { values: [0.9] }, ds: { values: [1, 1.2] }, m: "dc * V", F: "m / 100", Vb: "m / ds", p: "100 * dc / ds" },
          where: [isInt("m"), isInt("F", 2), isInt("Vb", 1), isInt("p", 1)],
          figure: yuzenFig("buz", "liq", ["sıvı", "liquid", "Flüssigkeit"]),
          text: X((w) => w("Bir bardağa özkütlesi {ds} g/cm³ olan bir sıvı konulmuş; hacmi {V} cm³ olan bir buz parçası bu sıvının yüzeyinde yüzüyor. Buzun özkütlesi {dc} g/cm³'tür (şekil).",
            "A glass holds a liquid of density {ds} g/cm³; a piece of ice of volume {V} cm³ floats on it. The ice has a density of {dc} g/cm³ (figure).",
            "In einem Glas befindet sich eine Flüssigkeit der Dichte {ds} g/cm³; ein Eisstück mit {V} cm³ Volumen schwimmt darauf. Eis hat eine Dichte von {dc} g/cm³ (Abbildung).")),
        },
        { // k3 mantar
          vars: { V: { values: [50, 100, 200, 400] }, dc: { values: [0.2, 0.25, 0.4] }, ds: { values: [1] }, m: "dc * V", F: "m / 100", Vb: "m / ds", p: "100 * dc / ds" },
          where: [isInt("m"), isInt("F", 2), isInt("Vb", 1), isInt("p", 1)],
          figure: yuzenFig("mantar", "liq", ["su", "water", "Wasser"]),
          text: X((w) => w("Hacmi {V} cm³ olan türdeş bir mantar tıpa, özkütlesi {ds} g/cm³ olan suda yüzüyor. Mantarın özkütlesi {dc} g/cm³'tür (şekil).",
            "A uniform cork of volume {V} cm³ floats in water of density {ds} g/cm³. The cork has a density of {dc} g/cm³ (figure).",
            "Ein homogener Korken mit {V} cm³ Volumen schwimmt in Wasser der Dichte {ds} g/cm³. Kork hat eine Dichte von {dc} g/cm³ (Abbildung).")),
        },
        { // k4 plastik blok yağda
          vars: { V: { values: [200, 400, 500, 1000] }, dc: { values: [0.4, 0.6, 0.72] }, ds: { values: [0.8] }, m: "dc * V", F: "m / 100", Vb: "m / ds", p: "100 * dc / ds" },
          where: [isInt("m"), isInt("F", 2), isInt("Vb", 1), isInt("p", 1)],
          figure: yuzenFig("blok", "liq2", ["yağ", "oil", "Öl"]),
          text: X((w) => w("Hacmi {V} cm³ olan türdeş bir köpük plastik blok, özkütlesi {ds} g/cm³ olan makine yağının yüzeyinde yüzüyor. Plastiğin özkütlesi {dc} g/cm³'tür (şekil).",
            "A uniform foam-plastic block of volume {V} cm³ floats on machine oil of density {ds} g/cm³. The plastic has a density of {dc} g/cm³ (figure).",
            "Ein homogener Schaumstoffblock mit {V} cm³ Volumen schwimmt auf Maschinenöl der Dichte {ds} g/cm³. Der Kunststoff hat eine Dichte von {dc} g/cm³ (Abbildung).")),
        },
        { // k5 kütük, tuzlu su
          vars: { V: { values: [500, 1000, 2000] }, dc: { values: [0.6, 0.72, 0.9] }, ds: { values: [1.2] }, m: "dc * V", F: "m / 100", Vb: "m / ds", p: "100 * dc / ds" },
          where: [isInt("m"), isInt("F", 2), isInt("Vb", 1), isInt("p", 1)],
          figure: yuzenFig("kutuk", "liq3", ["tuzlu su", "salt water", "Salzwasser"]),
          text: X((w) => w("Hacmi {V} cm³ olan türdeş bir ahşap kütük, özkütlesi {ds} g/cm³ olan çok tuzlu bir gölün yüzeyinde yüzüyor. Ahşabın özkütlesi {dc} g/cm³'tür (şekil).",
            "A uniform wooden log of volume {V} cm³ floats on a very salty lake of density {ds} g/cm³. The wood has a density of {dc} g/cm³ (figure).",
            "Ein homogener Holzstamm mit {V} cm³ Volumen schwimmt auf einem stark salzhaltigen See der Dichte {ds} g/cm³. Das Holz hat eine Dichte von {dc} g/cm³ (Abbildung).")),
        },
      ],
    });
  }

  // ---------- 9 | kaldırma, açık uçlu, orta — aile "kaldirma-terazi": dinamometreyle batırılan cisim, terazi okuması ----------
  {
    const { X, L3, FC } = QB.ORTAK;
    const teraziFig = (kind, cls) => (v, f) => {
      const s = f.svg(340, 224);
      s.add(f.kapSivi(60, 80, 140, 100, 70, { kind: "beher", cls }), f.dinamometre(130, 6, "T = ?", { uz: 50 }), f.line(130, 116, 130, 122), f.cisimSekli(130, 140, 36, 36, kind),
        f.terazi(60, 180, 140, "M₀ = " + f.$("M0") + " g"), f.text(255, 140, "d = " + f.$("ds") + " g/cm³", { a: "start", cls: "mut", size: 11 }), f.text(255, 156, "V = " + f.$("V") + " cm³", { a: "start", cls: "mut", size: 11 }));
      return s;
    };
    QB.add({
      id: "fiz9-kaldirma-yaz-terazi-okuma", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
      aile: "kaldirma-terazi",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "Fk", decimals: 2,
          text: L3("Cisim sıvıya tamamen batırıldığında (kabın dibine ve duvarlarına değmiyor, sıvı taşmıyor) sıvının cisme uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg)", "When the object is fully immersed (not touching the bottom or walls, no overflow) what buoyant force does the liquid exert on it, in N? (g = 10 N/kg)", "Wie groß ist die Auftriebskraft in N, wenn der Körper vollständig eingetaucht ist (berührt weder Boden noch Wand, kein Überlaufen)? (g = 10 N/kg)"),
          solution: L3("Cismin hacmi kadar sıvı yer değiştirir: F = d<sub>s</sub> · g · V = {=ds*1000:0} · 10 · {=V/1000000:6} = {Fk:2} N.", "The object displaces its own volume of liquid: F = ρ · g · V = {=ds*1000:0} · 10 · {=V/1000000:6} = {Fk:2} N.", "Der Körper verdrängt sein eigenes Volumen an Flüssigkeit: F = ρ · g · V = {=ds*1000:0} · 10 · {=V/1000000:6} = {Fk:2} N.") },
        { kind: "number", points: 2, unit: "N", answer: "T", decimals: 2,
          text: L3("Cismin kütlesi m = {m:0} g'dır. Cisim batırıldığında dinamometre kaç N gösterir?", "The object has a mass of m = {m:0} g. How many N does the spring balance read once the object is immersed?", "Der Körper hat eine Masse von m = {m:0} g. Wie viele N zeigt die Federwaage an, wenn der Körper eingetaucht ist?"),
          solution: L3("Ağırlık G = m·g = {=m/1000:3} · 10 = {=m/100:2} N. Dinamometre: T = G − F = {=m/100:2} − {Fk:2} = {T:2} N.", "Weight G = m·g = {=m/1000:3} · 10 = {=m/100:2} N. Spring balance: T = G − F = {=m/100:2} − {Fk:2} = {T:2} N.", "Gewichtskraft G = m·g = {=m/1000:3} · 10 = {=m/100:2} N. Federwaage: T = G − F = {=m/100:2} − {Fk:2} = {T:2} N.") },
        { kind: "number", points: 3, unit: "g", answer: "Mt", decimals: 1,
          text: L3("Kap, sıvı ve kabın tabanının altındaki hassas terazi, cisim batırılmadan önce M₀ = {M0} g gösteriyor. Cisim dinamometreyle tamamen batırıldığında terazi kaç g gösterir?", "Before the object is immersed, the sensitive balance under the container reads M₀ = {M0} g. How many g does the balance read when the object is held fully immersed by the spring balance?", "Bevor der Körper eingetaucht wird, zeigt die empfindliche Waage unter dem Gefäß M₀ = {M0} g. Wie viele g zeigt die Waage, wenn der Körper an der Federwaage vollständig eingetaucht gehalten wird?"),
          partial: [{ points: 1, text: L3("Cismin sıvıya kaldırma kuvvetiyle aynı büyüklükte tepki kuvveti uyguladığını belirtir.", "States that the object pushes on the liquid with a force equal to the buoyant force.", "Nennt, dass der Körper mit einer der Auftriebskraft gleich großen Kraft auf die Flüssigkeit drückt.") }],
          solution: L3("Etki-tepki: cisim, sıvıya kaldırma kuvvetine eşit F = {Fk:2} N'luk kuvveti aşağı doğru uygular; terazi bu kuvveti ek kütle olarak okur: ΔM = F / g = {=Fk/10*1000:1} g = d<sub>s</sub> · V. Terazi: M = M₀ + ΔM = {M0} + {=ds*V:1} = {Mt:1} g.", "Action–reaction: the object pushes down on the liquid with a force equal to the buoyant force, F = {Fk:2} N; the balance reads this as extra mass: ΔM = F / g = {=Fk/10*1000:1} g = ρ · V. Balance: M = M₀ + ΔM = {M0} + {=ds*V:1} = {Mt:1} g.", "Actio–Reactio: Der Körper drückt mit einer der Auftriebskraft gleichen Kraft F = {Fk:2} N auf die Flüssigkeit; die Waage zeigt dies als Zusatzmasse: ΔM = F / g = {=Fk/10*1000:1} g = ρ · V. Waage: M = M₀ + ΔM = {M0} + {=ds*V:1} = {Mt:1} g.") },
      ],
      scenarios: [
        { // k1 su, çelik küre
          vars: { M0: { values: [500, 600, 800, 1000] }, V: { values: [20, 30, 50, 60] }, dc: { values: [7.8] }, ds: { values: [1] }, m: "dc * V", Fk: "ds * V / 100", T: "(m - ds * V) / 100", Mt: "M0 + ds * V" },
          where: [isInt("m"), isInt("Fk", 2), isInt("T", 2), isInt("Mt", 1)],
          figure: teraziFig("kure", "liq"),
          text: X((w) => w("Bir terazinin üzerindeki su dolu kaba, dinamometreye asılı hacmi {V} cm³ olan bir çelik küre (özkütlesi {dc} g/cm³) tamamen batırılıyor; küre kaba değmiyor (şekil). Suyun özkütlesi {ds} g/cm³'tür.",
            "A steel ball (density {dc} g/cm³, volume {V} cm³) hanging from a spring balance is lowered fully into a container of water standing on a balance, without touching the container (figure). The water has a density of {ds} g/cm³.",
            "Eine an einer Federwaage hängende Stahlkugel (Dichte {dc} g/cm³, Volumen {V} cm³) wird vollständig in ein auf einer Waage stehendes Wassergefäß getaucht, ohne es zu berühren (Abbildung). Wasser hat eine Dichte von {ds} g/cm³.")),
        },
        { // k2 su, alüminyum blok
          vars: { M0: { values: [400, 500, 750, 900] }, V: { values: [20, 40, 50, 100] }, dc: { values: [2.7] }, ds: { values: [1] }, m: "dc * V", Fk: "ds * V / 100", T: "(m - ds * V) / 100", Mt: "M0 + ds * V" },
          where: [isInt("m"), isInt("Fk", 2), isInt("T", 2), isInt("Mt", 1)],
          figure: teraziFig("blok", "liq"),
          text: X((w) => w("Bir kimya laboratuvarında, terazinin üzerindeki su dolu behere dinamometreyle asılı hacmi {V} cm³ olan bir alüminyum blok (özkütlesi {dc} g/cm³) tamamen daldırılıyor; blok behere değmiyor (şekil). Suyun özkütlesi {ds} g/cm³'tür.",
            "In a chemistry lab an aluminium block (density {dc} g/cm³, volume {V} cm³) on a spring balance is lowered fully into a beaker of water on a balance, without touching the beaker (figure). The water has a density of {ds} g/cm³.",
            "In einem Chemielabor wird ein an einer Federwaage hängender Aluminiumblock (Dichte {dc} g/cm³, Volumen {V} cm³) vollständig in ein auf einer Waage stehendes Becherglas mit Wasser getaucht, ohne es zu berühren (Abbildung). Wasser hat eine Dichte von {ds} g/cm³.")),
        },
        { // k3 tuzlu su, bakır
          vars: { M0: { values: [500, 600, 800, 1000] }, V: { values: [10, 20, 50] }, dc: { values: [8.9] }, ds: { values: [1.2] }, m: "dc * V", Fk: "ds * V / 100", T: "(m - ds * V) / 100", Mt: "M0 + ds * V" },
          where: [isInt("m"), isInt("Fk", 2), isInt("T", 2), isInt("Mt", 1)],
          figure: teraziFig("silindir", "liq3"),
          text: X((w) => w("Bir kuyumcu tuzlu su dolu kabı teraziye koyuyor ve dinamometreye asılı, hacmi {V} cm³ olan bir bakır silindiri (özkütlesi {dc} g/cm³) tamamen batırıyor; silindir kaba değmiyor (şekil). Tuzlu suyun özkütlesi {ds} g/cm³'tür.",
            "A jeweller puts a container of salt water on a balance and lowers a copper cylinder (density {dc} g/cm³, volume {V} cm³) hanging from a spring balance fully into it, without touching the container (figure). The salt water has a density of {ds} g/cm³.",
            "Ein Juwelier stellt ein Gefäß mit Salzwasser auf eine Waage und taucht einen an einer Federwaage hängenden Kupferzylinder (Dichte {dc} g/cm³, Volumen {V} cm³) vollständig ein, ohne das Gefäß zu berühren (Abbildung). Salzwasser hat eine Dichte von {ds} g/cm³.")),
        },
        { // k4 yağ, cam
          vars: { M0: { values: [400, 500, 600, 800] }, V: { values: [50, 100, 200] }, dc: { values: [2.5] }, ds: { values: [0.8] }, m: "dc * V", Fk: "ds * V / 100", T: "(m - ds * V) / 100", Mt: "M0 + ds * V" },
          where: [isInt("m"), isInt("Fk", 2), isInt("T", 2), isInt("Mt", 1)],
          figure: teraziFig("blok", "liq2"),
          text: X((w) => w("Bir atölyede terazinin üzerindeki yağ dolu kaba, dinamometreye asılı hacmi {V} cm³ olan bir cam blok (özkütlesi {dc} g/cm³) tamamen batırılıyor; blok kaba değmiyor (şekil). Yağın özkütlesi {ds} g/cm³'tür.",
            "In a workshop a glass block (density {dc} g/cm³, volume {V} cm³) hanging from a spring balance is lowered fully into a container of oil standing on a balance, without touching the container (figure). The oil has a density of {ds} g/cm³.",
            "In einer Werkstatt wird ein an einer Federwaage hängender Glasblock (Dichte {dc} g/cm³, Volumen {V} cm³) vollständig in ein auf einer Waage stehendes Gefäß mit Öl getaucht, ohne es zu berühren (Abbildung). Öl hat eine Dichte von {ds} g/cm³.")),
        },
        { // k5 gliserin, plastik küre
          vars: { M0: { values: [500, 600, 700, 900] }, V: { values: [40, 80, 200] }, dc: { values: [1.5] }, ds: { values: [1.25] }, m: "dc * V", Fk: "ds * V / 100", T: "(m - ds * V) / 100", Mt: "M0 + ds * V" },
          where: [isInt("m"), isInt("Fk", 2), isInt("T", 2), isInt("Mt", 1)],
          figure: teraziFig("kure", "liq3"),
          text: X((w) => w("Özkütlesi {ds} g/cm³ olan gliserin dolu bir kap teraziye konuyor; dinamometreye asılı, hacmi {V} cm³ olan bir plastik küre (özkütlesi {dc} g/cm³) gliserine tamamen batırılıyor ve kaba değmiyor (şekil).",
            "A container of glycerine of density {ds} g/cm³ stands on a balance; a plastic ball (density {dc} g/cm³, volume {V} cm³) hanging from a spring balance is lowered fully into the glycerine without touching the container (figure).",
            "Ein Gefäß mit Glycerin der Dichte {ds} g/cm³ steht auf einer Waage; eine an einer Federwaage hängende Plastikkugel (Dichte {dc} g/cm³, Volumen {V} cm³) wird vollständig in das Glycerin getaucht, ohne das Gefäß zu berühren (Abbildung).")),
        },
      ],
    });
  }

  // ---------- 9 | kaldırma, açık uçlu, zor — aile "kaldirma-batirma": yüzen cismi batırmak için gereken kuvvet, seviye yükselmesi ----------
  {
    const { X, L3, FC } = QB.ORTAK;
    const batirFig = (kind, cls) => (v, f) => {
      const s = f.svg(320, 178), p = v.dc / v.ds, cy = 62 + 36 * p;
      s.add(f.kapSivi(70, 30, 180, 120, 70, { kind: "beher", cls }), f.cisimSekli(160, cy, 56, 36, kind), f.kuvvetOku(160, cy - 18 - 40, cy - 18, "F = ?"),
        f.text(160, 134, "d = " + f.$("ds") + " g/cm³", { cls: "mut", size: 11, halo: true }), f.text(160, 170, FC(f, "kabın taban alanı A = " + f.$("A") + " cm², V = " + f.$("V") + " cm³", "container base area A = " + f.$("A") + " cm², V = " + f.$("V") + " cm³", "Gefäßboden A = " + f.$("A") + " cm², V = " + f.$("V") + " cm³"), { cls: "mut" }));
      return s;
    };
    QB.add({
      id: "fiz9-kaldirma-yaz-batirma-kuvveti", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
      aile: "kaldirma-batirma",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "cm³", answer: "Vb", decimals: 1,
          text: L3("Cisim kendi hâlinde serbestçe yüzerken hacminin kaç cm³'ü sıvının içindedir?", "While the object floats freely, how many cm³ of its volume are below the liquid surface?", "Wie viele cm³ seines Volumens liegen unter der Flüssigkeitsoberfläche, solange der Körper frei schwimmt?"),
          solution: L3("Yüzme: kaldırma kuvveti = ağırlık ⇒ d<sub>s</sub> · V<sub>b</sub> = d<sub>c</sub> · V ⇒ V<sub>b</sub> = {dc} · {V} / {ds} = {Vb:1} cm³.", "Floating: buoyant force = weight ⇒ ρ<sub>l</sub> · V<sub>b</sub> = ρ<sub>o</sub> · V ⇒ V<sub>b</sub> = {dc} · {V} / {ds} = {Vb:1} cm³.", "Schwimmen: Auftriebskraft = Gewichtskraft ⇒ ρ<sub>Fl</sub> · V<sub>b</sub> = ρ<sub>K</sub> · V ⇒ V<sub>b</sub> = {dc} · {V} / {ds} = {Vb:1} cm³.") },
        { kind: "number", points: 3, unit: "N", answer: "F", decimals: 2,
          text: L3("Cismi, tamamen sıvının içine girecek ve dengede kalacak biçimde yavaşça aşağı doğru bastırmak için gereken en küçük kuvvet kaç N'dur? (g = 10 N/kg)", "What is the smallest downward force needed to push the object slowly down until it is completely submerged and held in equilibrium, in N? (g = 10 N/kg)", "Welche kleinste Kraft nach unten ist nötig, um den Körper langsam so weit herunterzudrücken, dass er vollständig eingetaucht im Gleichgewicht bleibt, in N? (g = 10 N/kg)"),
          partial: [{ points: 1, text: L3("Tam batık durumda kaldırma kuvvetini d<sub>s</sub> · g · V olarak yazar.", "Writes the buoyant force when fully submerged as ρ<sub>l</sub> · g · V.", "Schreibt die Auftriebskraft bei vollständigem Eintauchen als ρ<sub>Fl</sub> · g · V.") }],
          solution: L3("Tam batık: kaldırma kuvveti F<sub>k</sub> = d<sub>s</sub> · g · V = {=ds*1000:0} · 10 · {=V/1000000:6} = {=ds*V/100:2} N. Ağırlık G = {=dc*V/100:2} N. Denge: F + G = F<sub>k</sub> ⇒ F = {=ds*V/100:2} − {=dc*V/100:2} = {F:2} N.", "Fully submerged: F<sub>b</sub> = ρ<sub>l</sub> · g · V = {=ds*1000:0} · 10 · {=V/1000000:6} = {=ds*V/100:2} N. Weight G = {=dc*V/100:2} N. Equilibrium: F + G = F<sub>b</sub> ⇒ F = {=ds*V/100:2} − {=dc*V/100:2} = {F:2} N.", "Vollständig eingetaucht: F<sub>A</sub> = ρ<sub>Fl</sub> · g · V = {=ds*1000:0} · 10 · {=V/1000000:6} = {=ds*V/100:2} N. Gewichtskraft G = {=dc*V/100:2} N. Gleichgewicht: F + G = F<sub>A</sub> ⇒ F = {=ds*V/100:2} − {=dc*V/100:2} = {F:2} N.") },
        { kind: "number", points: 2, unit: "cm", answer: "dh", decimals: 1,
          text: L3("Kabın taban alanı A kadardır ve sıvı taşmaz. Cisim bastırılarak tamamen batırıldığında kaptaki sıvı seviyesi kaç cm yükselir?", "The container has a base area A and the liquid does not overflow. By how many cm does the liquid level rise when the object is pushed fully under?", "Das Gefäß hat die Bodenfläche A und die Flüssigkeit läuft nicht über. Um wie viele cm steigt der Flüssigkeitsspiegel, wenn der Körper vollständig untergetaucht wird?"),
          solution: L3("Ek olarak yer değiştiren hacim: ΔV = V − V<sub>b</sub> = {V} − {Vb:1} = {=V-Vb:1} cm³. Seviye: Δh = ΔV / A = {=V-Vb:1} / {A} = {dh:1} cm.", "Extra displaced volume: ΔV = V − V<sub>b</sub> = {V} − {Vb:1} = {=V-Vb:1} cm³. Level: Δh = ΔV / A = {=V-Vb:1} / {A} = {dh:1} cm.", "Zusätzlich verdrängtes Volumen: ΔV = V − V<sub>b</sub> = {V} − {Vb:1} = {=V-Vb:1} cm³. Spiegel: Δh = ΔV / A = {=V-Vb:1} / {A} = {dh:1} cm.") },
      ],
      scenarios: [
        { // k1 tahta blok, su
          vars: { V: { values: [500, 1000, 2000] }, dc: { values: [0.5, 0.6, 0.75] }, ds: { values: [1] }, A: { values: [100, 200, 250, 400] }, Vb: "dc * V / ds", F: "(ds - dc) * V / 100", dh: "(V - Vb) / A" },
          where: [isInt("Vb", 1), isInt("F", 2), isInt("dh", 1)],
          figure: batirFig("tahta", "liq"),
          text: X((w) => w("Hacmi {V} cm³ olan türdeş bir tahta blok (özkütlesi {dc} g/cm³), özkütlesi {ds} g/cm³ olan suyun yüzeyinde yüzüyor. Bir kişi blokta parmağıyla düşey olarak aşağı doğru bastırıyor (şekil).",
            "A uniform wooden block (density {dc} g/cm³, volume {V} cm³) floats on water of density {ds} g/cm³. A person pushes vertically down on it with a finger (figure).",
            "Ein homogener Holzblock (Dichte {dc} g/cm³, Volumen {V} cm³) schwimmt auf Wasser der Dichte {ds} g/cm³. Eine Person drückt mit dem Finger senkrecht nach unten darauf (Abbildung).")),
        },
        { // k2 şamandıra
          vars: { V: { values: [200, 400, 500] }, dc: { values: [0.2, 0.25, 0.4] }, ds: { values: [1] }, A: { values: [100, 200, 250, 400] }, Vb: "dc * V / ds", F: "(ds - dc) * V / 100", dh: "(V - Vb) / A" },
          where: [isInt("Vb", 1), isInt("F", 2), isInt("dh", 1)],
          figure: batirFig("kutuk", "liq"),
          text: X((w) => w("Hacmi {V} cm³ olan türdeş bir köpük şamandıra (özkütlesi {dc} g/cm³), özkütlesi {ds} g/cm³ olan suyun yüzeyinde duruyor. Bir balıkçı onu sırığıyla düşey olarak aşağı doğru bastırıyor (şekil).",
            "A uniform foam float (density {dc} g/cm³, volume {V} cm³) floats on water of density {ds} g/cm³. An angler pushes it vertically down with a pole (figure).",
            "Eine homogene Schaumstoffboje (Dichte {dc} g/cm³, Volumen {V} cm³) schwimmt auf Wasser der Dichte {ds} g/cm³. Ein Angler drückt sie mit einer Stange senkrecht nach unten (Abbildung).")),
        },
        { // k3 buz tuzlu suda
          vars: { V: { values: [100, 200, 400, 500] }, dc: { values: [0.9] }, ds: { values: [1.2] }, A: { values: [100, 150, 200, 250] }, Vb: "dc * V / ds", F: "(ds - dc) * V / 100", dh: "(V - Vb) / A" },
          where: [isInt("Vb", 1), isInt("F", 2), isInt("dh", 1)],
          figure: batirFig("buz", "liq3"),
          text: X((w) => w("Özkütlesi {ds} g/cm³ olan tuzlu su dolu bir kapta, hacmi {V} cm³ olan bir buz kalıbı (özkütlesi {dc} g/cm³) yüzüyor. Kalıp, bir kaşıkla düşey olarak aşağı doğru bastırılıyor (şekil).",
            "An ice cube (density {dc} g/cm³, volume {V} cm³) floats in a container of salt water of density {ds} g/cm³. It is pushed vertically down with a spoon (figure).",
            "Ein Eiswürfel (Dichte {dc} g/cm³, Volumen {V} cm³) schwimmt in einem Gefäß mit Salzwasser der Dichte {ds} g/cm³. Er wird mit einem Löffel senkrecht nach unten gedrückt (Abbildung).")),
        },
        { // k4 mantar, yağ
          vars: { V: { values: [100, 200, 400] }, dc: { values: [0.2, 0.4] }, ds: { values: [0.8] }, A: { values: [100, 150, 200, 250] }, Vb: "dc * V / ds", F: "(ds - dc) * V / 100", dh: "(V - Vb) / A" },
          where: [isInt("Vb", 1), isInt("F", 2), isInt("dh", 1)],
          figure: batirFig("mantar", "liq2"),
          text: X((w) => w("Özkütlesi {ds} g/cm³ olan zeytinyağı dolu bir kapta, hacmi {V} cm³ olan bir mantar parçası (özkütlesi {dc} g/cm³) yüzüyor. Mantar, bir çubukla düşey olarak aşağı doğru bastırılıyor (şekil).",
            "A piece of cork (density {dc} g/cm³, volume {V} cm³) floats in a container of olive oil of density {ds} g/cm³. It is pushed vertically down with a rod (figure).",
            "Ein Stück Kork (Dichte {dc} g/cm³, Volumen {V} cm³) schwimmt in einem Gefäß mit Olivenöl der Dichte {ds} g/cm³. Es wird mit einem Stab senkrecht nach unten gedrückt (Abbildung).")),
        },
        { // k5 plastik kasa, çok tuzlu su
          vars: { V: { values: [500, 1000, 2000] }, dc: { values: [0.6, 0.72, 0.9] }, ds: { values: [1.2] }, A: { values: [250, 400, 500] }, Vb: "dc * V / ds", F: "(ds - dc) * V / 100", dh: "(V - Vb) / A" },
          where: [isInt("Vb", 1), isInt("F", 2), isInt("dh", 1)],
          figure: batirFig("blok", "liq3"),
          text: X((w) => w("Özkütlesi {ds} g/cm³ olan çok tuzlu su dolu bir havuzcukta, hacmi {V} cm³ olan türdeş bir plastik blok (özkütlesi {dc} g/cm³) yüzüyor. Bir yüzücü, bloğu eliyle düşey olarak aşağı doğru bastırıyor (şekil).",
            "A uniform plastic block (density {dc} g/cm³, volume {V} cm³) floats in a small pool of very salty water of density {ds} g/cm³. A swimmer pushes it vertically down with a hand (figure).",
            "Ein homogener Kunststoffblock (Dichte {dc} g/cm³, Volumen {V} cm³) schwimmt in einem kleinen Becken mit stark salzhaltigem Wasser der Dichte {ds} g/cm³. Ein Schwimmer drückt ihn mit der Hand senkrecht nach unten (Abbildung).")),
        },
      ],
    });
  }
  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
