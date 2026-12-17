// FİZİK · bilim (9. sınıf) — #164 (ht1): iki adımlı özkütle ölçümü (test, zor) ve bilimsel gösterim + birim zinciri (açık uçlu).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-ht1.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;

  // ---------- fiz9-bilim-ht1-ozkutle-iki-olcum-zor (9 | bilim | zor): hacmi/kütleyi ölç, g/cm³ → kg/m³ ----------
  // Şekil yardımcıları (hepsi 340 × 170)
  const mezur = (f, x, V, stone) => {
    const yb = 140, w = 36;
    let g = f.rect(x, yb - V, w, V, "liq") + f.line(x, yb - 106, x, yb) + f.line(x + w, yb - 106, x + w, yb) + f.line(x, yb, x + w, yb);
    for (const m of [20, 40, 60, 80, 100]) g += f.line(x, yb - m, x + 7, yb - m, "thin") + f.text(x - 4, yb - m, String(m), { cls: "mut", a: "end" });
    g += f.text(x + w / 2, yb - 118, "mL", { cls: "mut" });
    if (stone) g += f.nesne("stone", x + 8, yb - 15, 20, 13);
    return g + f.text(x + w + 6, yb - V, f.n(V) + " mL", { a: "start", halo: true });
  };
  const figMezur = (v, f) => {
    const s = f.svg(340, 170);
    s.add(f.ground(10, 330, 140), mezur(f, 50, v.V1, false), mezur(f, 200, v.V2, true),
      f.arrow(108, 72, 170, 72, "ln", 8), f.text(139, 58, FC(f, "taş atılır", "stone added", "Stein eingelegt"), { cls: "mut" }),
      f.text(170, 14, "m = " + f.n(v.m) + " g", { halo: true }));
    return s;
  };
  const figKup = (v, f) => {
    const s = f.svg(340, 170), a = v.a * 8, x = 130, y = 140 - a;
    s.add(f.ground(10, 330, 140), f.rect(x, y, a, a, "obj"), f.dimH(x, x + a, y - 14, "a = " + f.n(v.a) + " cm", false, true),
      f.text(x + a + 30, 140 - a / 2, "m = " + f.n(v.m) + " g", { a: "start", halo: true }));
    return s;
  };
  const figSivi = (v, f) => {
    const s = f.svg(340, 170);
    s.add(f.ground(10, 330, 150), f.vessel(30, 60, 70, 90, 0), f.vessel(150, 60, 70, 90, 62),
      f.text(65, 40, FC(f, "boş kap", "empty beaker", "leeres Becherglas")), f.text(65, 20, "m₁ = " + f.n(v.m1) + " g", { halo: true }),
      f.text(185, 40, FC(f, "sıvı dolu", "filled with liquid", "mit Flüssigkeit")), f.text(185, 20, "m₂ = " + f.n(v.m2) + " g", { halo: true }),
      f.dimV(236, 88, 150, "", false, true), f.text(244, 119, "V = " + f.n(v.V) + " mL", { a: "start" }));
    return s;
  };
  const figLevha = (v, f) => {
    const s = f.svg(340, 170), L = v.L * 4, W = v.w * 2, e = v.e * 2, x = 60, y = 110;
    s.add(f.ground(10, 330, y + e), f.poly([[x, y], [x + L, y], [x + L + W, y - W * 0.6], [x + W, y - W * 0.6]], "obj"),
      f.rect(x, y, L, e, "obj"), f.poly([[x + L, y], [x + L + W, y - W * 0.6], [x + L + W, y - W * 0.6 + e], [x + L, y + e]], "obj"),
      f.dimH(x, x + L, y + e + 22, "L = " + f.n(v.L) + " cm", true, true),
      f.text(x + L + W / 2 + 30, y - W * 0.3, "w = " + f.n(v.w) + " cm", { a: "start", halo: true }),
      f.line(x + L + W + 4, y - W * 0.6 - 6, x + L + W + 1, y - W * 0.6 + e / 2, "thin"), f.text(x + L + W + 6, y - W * 0.6 - 14, "e = " + f.n(v.e) + " mm", { a: "start", halo: true }),
      f.text(170, 14, "m = " + f.n(v.m) + " g", { halo: true }));
    return s;
  };
  const figKasa = (v, f) => {
    const s = f.svg(340, 170), x = 70, w = v.a * 28, h = v.h * 28, yb = 118;
    s.add(f.ground(10, 330, yb + 12), f.rect(x, yb - h, w, h, "obj"), f.poly([[x + 2, yb - h * 0.85], [x + w * 0.25, yb - h - 8], [x + w * 0.55, yb - h - 14], [x + w * 0.8, yb - h - 6], [x + w - 2, yb - h * 0.85]], "liq"),
      f.rect(x + w + 4, yb - 40, 38, 40, "obj"), f.circle(x + 24, yb + 6, 6), f.circle(x + w - 20, yb + 6, 6), f.circle(x + w + 28, yb + 6, 6),
      f.dimH(x, x + w, yb + 30, "a = " + f.n(v.a) + " m", true, true), f.dimV(x - 14, yb - h, yb, "h = " + f.n(v.h) + " m", true, true),
      f.text(x + w / 2, yb - h - 28, "b = " + f.n(v.b) + " m, m = " + f.n(v.m) + " t", { halo: true }));
    return s;
  };

  QB.add({
    id: "fiz9-bilim-ht1-ozkutle-iki-olcum-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    aile: "ht1-ozkutle", celdiriciIsaret: true,
    unit: "kg/m³", decimals: 0,
    scenarios: [
      { // k1 mezürle taşın hacmi (su yer değiştirme)
        vars: { V1: { values: [40, 50, 60] }, dV: { values: [10, 20, 30] }, rho: { values: [2500, 2700, 3000] }, V2: "V1 + dV", m: "rho * dV / 1000" },
        where: ["V2 <= 90"],
        answer: "m / dV * 1000",
        distractors: ["m / V2 * 1000", "m / dV * 100", "m / dV * 1000000", "m / dV * 10"],
        figure: figMezur,
        text: X((w) => w("Bir öğrenci, düzgün olmayan şekilli bir taşın özkütlesini ölçüyor. Taşın kütlesini terazide {m} g buluyor. Mezürdeki su seviyesi taş atılmadan önce {V1} mL, taş tamamen suya batınca {V2} mL okunuyor. Taşın özkütlesi kaç kg/m³'tür? (1 mL = 1 cm³)",
          "A student measures the density of an irregular stone. A balance gives its mass as {m} g. The water level in a measuring cylinder reads {V1} mL before the stone is dropped in and {V2} mL once the stone is completely submerged. What is the density of the stone in kg/m³? (1 mL = 1 cm³)",
          "Eine Schülerin misst die Dichte eines unregelmäßig geformten Steins. Die Waage zeigt {m} g. Im Messzylinder steht das Wasser vor dem Eintauchen bei {V1} mL und bei vollständig eingetauchtem Stein bei {V2} mL. Wie groß ist die Dichte des Steins in kg/m³? (1 mL = 1 cm³)")),
        steps: X((w) => [
          w("Taşın hacmi, suyun seviye farkıdır: V = {V2} − {V1} = {dV} mL = {dV} cm³.", "The stone's volume is the rise of the water level: V = {V2} − {V1} = {dV} mL = {dV} cm³.", "Das Steinvolumen ist der Anstieg des Wasserstands: V = {V2} − {V1} = {dV} mL = {dV} cm³."),
          w("ρ = m/V = {m}/{dV} = {=m/dV:2} g/cm³; 1 g/cm³ = 1000 kg/m³ olduğundan ρ = {=m/dV*1000:0} kg/m³.", "ρ = m/V = {m}/{dV} = {=m/dV:2} g/cm³; since 1 g/cm³ = 1000 kg/m³, ρ = {=m/dV*1000:0} kg/m³.", "ρ = m/V = {m}/{dV} = {=m/dV:2} g/cm³; wegen 1 g/cm³ = 1000 kg/m³ ist ρ = {=m/dV*1000:0} kg/m³.")]),
      },
      { // k2 küp: ayrıttan hacim
        vars: { a: { values: [2, 4, 10] }, rho: { values: [2500, 7000, 8500] }, m: "rho * a * a * a / 1000" },
        answer: "m / (a * a * a) * 1000",
        distractors: ["m / a * 1000", "m / (a * a) * 1000", "m / (a * a * a) * 100", "m / (a * a * a) * 1000000"],
        figure: figKup,
        text: X((w) => w("Ayrıtı {a} cm olan küp biçimli bir metal bloğun kütlesi terazide {m} g okunuyor. Bloğun özkütlesi kaç kg/m³'tür?",
          "A cube-shaped metal block with edges of {a} cm has a mass of {m} g on a balance. What is the density of the block in kg/m³?",
          "Ein würfelförmiger Metallblock mit der Kantenlänge {a} cm hat auf der Waage eine Masse von {m} g. Wie groß ist seine Dichte in kg/m³?")),
        steps: X((w) => [
          w("Küpün hacmi V = a³ = {a}³ = {=a*a*a} cm³.", "The cube's volume is V = a³ = {a}³ = {=a*a*a} cm³.", "Das Würfelvolumen ist V = a³ = {a}³ = {=a*a*a} cm³."),
          w("ρ = {m}/{=a*a*a} = {=m/(a*a*a):2} g/cm³ = {=m/(a*a*a)*1000:0} kg/m³ (1 g/cm³ = 1000 kg/m³).", "ρ = {m}/{=a*a*a} = {=m/(a*a*a):2} g/cm³ = {=m/(a*a*a)*1000:0} kg/m³ (1 g/cm³ = 1000 kg/m³).", "ρ = {m}/{=a*a*a} = {=m/(a*a*a):2} g/cm³ = {=m/(a*a*a)*1000:0} kg/m³ (1 g/cm³ = 1000 kg/m³).")]),
      },
      { // k3 sıvı: dolu − boş kap
        vars: { V: { values: [50, 100, 200, 250] }, rho: { values: [800, 900, 1200, 1300] }, m1: { values: [80, 120, 150] }, ml: "rho * V / 1000", m2: "m1 + ml" },
        answer: "(m2 - m1) / V * 1000",
        distractors: ["m2 / V * 1000", "(m2 - m1) / V * 100", "(m2 - m1) / V * 1000000", "(m2 - m1) / V * 10"],
        figure: figSivi,
        text: X((w) => w("Bir deneyde boş bir beherin kütlesi {m1} g, içine {V} mL sıvı konunca toplam kütle {m2} g ölçülüyor. Sıvının özkütlesi kaç kg/m³'tür? (1 mL = 1 cm³)",
          "In an experiment an empty beaker has a mass of {m1} g and, with {V} mL of liquid in it, the total mass is {m2} g. What is the density of the liquid in kg/m³? (1 mL = 1 cm³)",
          "Bei einem Versuch hat ein leeres Becherglas eine Masse von {m1} g; mit {V} mL Flüssigkeit beträgt die Gesamtmasse {m2} g. Wie groß ist die Dichte der Flüssigkeit in kg/m³? (1 mL = 1 cm³)")),
        steps: X((w) => [
          w("Sıvının kütlesi m = {m2} − {m1} = {=m2-m1} g.", "The liquid's mass is m = {m2} − {m1} = {=m2-m1} g.", "Die Masse der Flüssigkeit ist m = {m2} − {m1} = {=m2-m1} g."),
          w("ρ = {=m2-m1}/{V} = {=(m2-m1)/V:2} g/cm³ = {=(m2-m1)/V*1000:0} kg/m³.", "ρ = {=m2-m1}/{V} = {=(m2-m1)/V:2} g/cm³ = {=(m2-m1)/V*1000:0} kg/m³.", "ρ = {=m2-m1}/{V} = {=(m2-m1)/V:2} g/cm³ = {=(m2-m1)/V*1000:0} kg/m³.")]),
      },
      { // k4 levha: mm kalınlık → cm
        vars: { L: { values: [20, 30, 40] }, w: { values: [10, 15, 20] }, e: { values: [2, 4, 5] }, rho: { values: [2700, 7800, 8900] }, m: "rho * L * w * e / 10000" },
        where: ["m == round(m)"],
        answer: "m / (L * w * e / 10) * 1000",
        distractors: ["m / (L * w * e) * 1000", "m / (L * w * e / 10)", "m / (L * w * e / 10) * 100", "m / (L * w * e / 100) * 1000"],
        figure: figLevha,
        text: X((w) => w("Dikdörtgen biçimli ince bir metal levhanın boyu {L} cm, eni {w} cm, kalınlığı {e} mm'dir. Levhanın kütlesi {m} g ise özkütlesi kaç kg/m³'tür?",
          "A thin rectangular metal plate is {L} cm long, {w} cm wide and {e} mm thick. If its mass is {m} g, what is its density in kg/m³?",
          "Eine dünne rechteckige Metallplatte ist {L} cm lang, {w} cm breit und {e} mm dick. Wie groß ist ihre Dichte in kg/m³, wenn ihre Masse {m} g beträgt?")),
        steps: X((w) => [
          w("Kalınlık {e} mm = {=e/10} cm; V = {L}·{w}·{=e/10} = {=L*w*e/10} cm³.", "Thickness {e} mm = {=e/10} cm; V = {L}·{w}·{=e/10} = {=L*w*e/10} cm³.", "Dicke {e} mm = {=e/10} cm; V = {L}·{w}·{=e/10} = {=L*w*e/10} cm³."),
          w("ρ = {m}/{=L*w*e/10} = {=m/(L*w*e/10):2} g/cm³ = {=m/(L*w*e/10)*1000:0} kg/m³.", "ρ = {m}/{=L*w*e/10} = {=m/(L*w*e/10):2} g/cm³ = {=m/(L*w*e/10)*1000:0} kg/m³.", "ρ = {m}/{=L*w*e/10} = {=m/(L*w*e/10):2} g/cm³ = {=m/(L*w*e/10)*1000:0} kg/m³.")]),
      },
      { // k5 kamyon kasası: ton ve m³
        vars: { a: { values: [4, 5, 6] }, b: { values: [2, 2.5] }, h: { values: [1, 1.5, 2] }, rho: { values: [1400, 1600, 1800] }, m: "rho * a * b * h / 1000" },
        where: ["m * 10 == round(m * 10)"],
        answer: "m * 1000 / (a * b * h)",
        distractors: ["m / (a * b * h)", "m * 100 / (a * b * h)", "m * 1000 / (a * b)", "m * 1000 / (a + b + h)"],
        figure: figKasa,
        text: X((w) => w("Kasasının iç ölçüleri {a} m × {b} m × {h} m olan bir kamyon, kasasını tam doldurana kadar kumla yükleniyor. Yükün kütlesi kantarda {m} ton ölçülüyor. Kumun (yığın hâlinde) özkütlesi kaç kg/m³'tür? (1 ton = 1000 kg)",
          "A truck whose bed measures {a} m × {b} m × {h} m inside is loaded with sand until the bed is exactly full. The load weighs {m} tonnes on a weighbridge. What is the density of the sand (as piled) in kg/m³? (1 tonne = 1000 kg)",
          "Ein Lkw, dessen Ladefläche innen {a} m × {b} m × {h} m misst, wird bis zum Rand mit Sand beladen. Die Ladung wiegt auf der Fahrzeugwaage {m} Tonnen. Wie groß ist die Dichte des Sandes (geschüttet) in kg/m³? (1 Tonne = 1000 kg)")),
        steps: X((w) => [
          w("Kasa hacmi V = {a}·{b}·{h} = {=a*b*h} m³; kütle {m} t = {=m*1000} kg.", "Bed volume V = {a}·{b}·{h} = {=a*b*h} m³; mass {m} t = {=m*1000} kg.", "Ladevolumen V = {a}·{b}·{h} = {=a*b*h} m³; Masse {m} t = {=m*1000} kg."),
          w("ρ = m/V = {=m*1000}/{=a*b*h} = {=m*1000/(a*b*h):0} kg/m³.", "ρ = m/V = {=m*1000}/{=a*b*h} = {=m*1000/(a*b*h):0} kg/m³.", "ρ = m/V = {=m*1000}/{=a*b*h} = {=m*1000/(a*b*h):0} kg/m³.")]),
      },
    ],
  });

  // ---------- yazili-bilim-ht1-bilimsel-gosterim-zincir (9 | bilim | zor, açık uçlu) ----------
  const SF2 = "round(R / pow(10, floor(log(R)) - 1)) * pow(10, floor(log(R)) - 1)";
  const figIsik = (v, f) => {
    const s = f.svg(340, 150);
    s.add(f.circle(50, 70, 30, "obj"), f.text(50, 70, FC(f, "Güneş", "Sun", "Sonne")), f.circle(280, 70, 9, "obj"), f.text(280, 100, FC(f, "gezegen", "planet", "Planet")),
      f.dimH(80, 271, 40, "d", false, true), f.arrow(84, 70, 266, 70, "acc", 9), f.text(175, 86, FC(f, "ışık", "light", "Licht"), { cls: "mut" }));
    return s;
  };
  const figDizi = (v, f) => {
    const s = f.svg(340, 150);
    for (let i = 0; i < 12; i++) s.add(f.circle(40 + i * 21, 70, 9, "obj"));
    s.add(f.dimH(31, 283, 40, "L", false, true), f.text(40 + 11 * 21 + 40, 70, "…", { a: "start" }), f.text(40, 104, FC(f, "alyuvar", "red cell", "rote Blutzelle"), { cls: "mut", a: "start" }), f.dimH(31, 49, 124, "d", true, true));
    return s;
  };
  const figTablet = (v, f) => {
    const s = f.svg(340, 150);
    s.add(f.rect(40, 30, 90, 90, "obj", 6), f.rect(52, 20, 66, 12, "obj", 2), f.text(85, 78, "1 kg"));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) s.add(f.circle(200 + i * 28, 55 + j * 34, 10, "obj"));
    s.add(f.text(256, 124, FC(f, "tablet", "tablet", "Tablette"), { cls: "mut" }), f.arrow(140, 75, 180, 75, "ln", 8));
    return s;
  };
  const figYildiz = (v, f) => {
    const s = f.svg(340, 150);
    s.add(f.circle(40, 70, 8, "obj"), f.text(40, 94, FC(f, "Güneş", "Sun", "Sonne")), f.circle(300, 70, 5, "obj"), f.text(300, 94, FC(f, "yıldız", "star", "Stern")),
      f.dimH(48, 295, 40, "d", false, true), f.arrow(60, 70, 150, 70, "acc", 9), f.text(105, 88, FC(f, "sonda", "probe", "Sonde"), { cls: "mut" }));
    return s;
  };
  const figSaat = (v, f) => {
    const s = f.svg(340, 150);
    s.add(f.wave(20, 70, 30, 18, 300), f.dimH(20, 140, 112, "Δt", true, true), f.dimH(20, 50, 34, "T", false, true));
    return s;
  };

  QB.add({
    id: "yazili-bilim-ht1-bilimsel-gosterim-zincir", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    type: "yazili", aile: "ht1-bilimsel",
    outcome: "FİZ.9.2.1", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "", answer: "floor(log(Dsi))", decimals: 0,
        text: L3("Verilen büyüklüğü SI birimine çevirip a × 10ⁿ biçiminde (1 ≤ a < 10) yazınız. n kaçtır?", "Convert the given quantity to its SI unit and write it as a × 10ⁿ (1 ≤ a < 10). What is n?", "Rechne die Größe in die SI-Einheit um und schreibe sie als a × 10ⁿ (1 ≤ a < 10). Wie groß ist n?"),
        partial: [{ points: 1, text: L3("Önekin çarpanını (10 üssü) doğru yazar.", "Writes the prefix factor (power of ten) correctly.", "Schreibt den Faktor des Vorsatzes (Zehnerpotenz) richtig.") }],
        solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
      { kind: "number", points: 3, unit: "", answer: "R", decimals: 0,
        text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
        partial: [{ points: 1, text: L3("Tüm büyüklükleri aynı birim sistemine (SI) getirir.", "Brings all quantities into the same unit system (SI).", "Bringt alle Größen in dasselbe Einheitensystem (SI).") }, { points: 1, text: L3("İşlemi doğru kurar (oran ya da çarpım).", "Sets up the operation correctly (ratio or product).", "Stellt die Rechnung richtig auf (Verhältnis oder Produkt).") }],
        solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
      { kind: "number", points: 2, unit: "", answer: SF2, decimals: 0,
        text: L3("Sonucu 2 anlamlı basamakla yazınız (veriler 2 anlamlı basamaklıdır).", "Write the result with 2 significant figures (the data have 2 significant figures).", "Gib das Ergebnis mit 2 signifikanten Stellen an (die Daten haben 2 signifikante Stellen)."),
        partial: [{ points: 1, text: L3("Yuvarlamayı doğru basamakta yapar ama birimi/üssü yanlış yazar.", "Rounds at the right digit but writes the unit/exponent wrongly.", "Rundet an der richtigen Stelle, schreibt aber Einheit/Exponent falsch.") }],
        solution: L3("Sonucun ilk iki anlamlı basamağı korunur, kalan basamaklar yuvarlanır: yaklaşık {=" + SF2 + ":0}.", "Keep the first two significant figures of the result and round the rest: about {=" + SF2 + ":0}.", "Behalte vom Ergebnis die ersten zwei signifikanten Stellen und runde den Rest: etwa {=" + SF2 + ":0}.") },
      { kind: "text", points: 3,
        text: L3("Hesap makinesinin gösterdiği tüm basamaklı sayıyı olduğu gibi yazmanın neden uygun olmadığını anlamlı basamak kavramıyla açıklayınız.", "Using the idea of significant figures, explain why it is not appropriate to write the long number shown on a calculator as it is.", "Erkläre mit dem Begriff der signifikanten Stellen, warum es nicht sinnvoll ist, die lange Zahl des Taschenrechners unverändert anzugeben."),
        model: L3("Sonuç, ölçümlerin ve verilerin belirsizliğinden daha kesin olamaz. Verilerin yalnız 2 anlamlı basamağı güvenilir olduğundan, hesap makinesinin gösterdiği ek basamaklar sahte bir kesinlik verir. Çarpma ve bölmede sonuç, en az anlamlı basamaklı veri kadar anlamlı basamakla verilir; burada yaklaşık {=" + SF2 + ":0}.",
          "A result cannot be more precise than the measurements and data it comes from. Only 2 significant figures of the data are reliable, so the extra digits on the calculator suggest false precision. In multiplication and division the result carries as many significant figures as the least precise datum; here about {=" + SF2 + ":0}.",
          "Ein Ergebnis kann nicht genauer sein als die Messwerte und Daten, aus denen es stammt. Nur 2 signifikante Stellen der Daten sind verlässlich; die zusätzlichen Stellen des Taschenrechners täuschen eine Genauigkeit vor. Bei Multiplikation und Division hat das Ergebnis so viele signifikante Stellen wie der ungenaueste Wert; hier etwa {=" + SF2 + ":0}."),
        rubric: [
          { points: 1, text: L3("Sonucun verilerin belirsizliğinden daha kesin olamayacağını belirtir.", "States that a result cannot be more precise than the data.", "Nennt, dass ein Ergebnis nicht genauer sein kann als die Daten.") },
          { points: 1, text: L3("Sonucun en az anlamlı basamaklı veriye göre (2 anlamlı basamak) verildiğini söyler.", "Says the result follows the datum with the fewest significant figures (2).", "Sagt, dass sich das Ergebnis nach dem Wert mit den wenigsten signifikanten Stellen richtet (2).") },
          { points: 1, text: L3("Sonucu uygun yuvarlamayla yazar.", "Writes the result with suitable rounding.", "Gibt das Ergebnis passend gerundet an.") }] },
    ],
    scenarios: [
      { // k1 ışığın gezegene ulaşma süresi
        vars: { a: { values: [1.1, 1.5, 2.3] }, Dsi: "a * 100000000000", R: "Dsi / 300000000" },
        figure: figIsik,
        text: X((w) => w("Bir gezegen Güneş'e ortalama d = {a} × 10⁸ km uzaklıktadır. Işığın boşluktaki sürati c = 3,0 × 10⁸ m/s alınacaktır. Güneş'ten çıkan ışığın bu gezegene ulaşma süresini bulacaksınız.",
          "A planet is on average d = {a} × 10⁸ km from the Sun. Take the speed of light in vacuum as c = 3.0 × 10⁸ m/s. You will find the time light needs to travel from the Sun to this planet.",
          "Ein Planet ist im Mittel d = {a} × 10⁸ km von der Sonne entfernt. Die Lichtgeschwindigkeit im Vakuum sei c = 3,0 × 10⁸ m/s. Du bestimmst die Zeit, die das Licht von der Sonne zu diesem Planeten braucht.")),
        parts: [
          { text: L3("d uzaklığını metre cinsinden a × 10ⁿ biçiminde yazınız. n kaçtır? (1 km = 10³ m)", "Write the distance d in metres as a × 10ⁿ. What is n? (1 km = 10³ m)", "Schreibe die Entfernung d in Metern als a × 10ⁿ. Wie groß ist n? (1 km = 10³ m)"),
            solution: L3("d = {a} × 10⁸ km = {a} × 10⁸ × 10³ m = {a} × 10¹¹ m; 1 ≤ a < 10 olduğundan n = {=floor(log(Dsi))}.", "d = {a} × 10⁸ km = {a} × 10⁸ × 10³ m = {a} × 10¹¹ m; with 1 ≤ a < 10 this gives n = {=floor(log(Dsi))}.", "d = {a} × 10⁸ km = {a} × 10⁸ × 10³ m = {a} × 10¹¹ m; mit 1 ≤ a < 10 ergibt sich n = {=floor(log(Dsi))}.") },
          { unit: "s", text: L3("Işık bu gezegene kaç saniyede ulaşır? (t = d / c)", "How many seconds does light take to reach this planet? (t = d / c)", "Wie viele Sekunden braucht das Licht bis zu diesem Planeten? (t = d / c)"),
            solution: L3("t = d / c = {=Dsi:0} m / (3,0 × 10⁸ m/s) ≈ {R:1} s.", "t = d / c = {=Dsi:0} m / (3.0 × 10⁸ m/s) ≈ {R:1} s.", "t = d / c = {=Dsi:0} m / (3,0 × 10⁸ m/s) ≈ {R:1} s.") },
          { unit: "s" },
          {},
        ],
      },
      { // k2 alyuvar dizisi
        vars: { d: { values: [6, 7.5, 8] }, Lm: { values: [1.5, 3, 4.5] }, Dsi: "d / 1000000", R: "Lm / 1000 / Dsi" },
        figure: figDizi,
        text: X((w) => w("Bir alyuvarın çapı d = {d} µm'dir. Alyuvarlar yan yana, aralıksız tek sıra hâlinde dizilerek L = {Lm} mm uzunluğunda bir sıra oluşturuluyor. Sırada kaç alyuvar bulunduğunu bulacaksınız.",
          "A red blood cell has a diameter of d = {d} µm. Cells are lined up side by side in a single row without gaps, forming a row of length L = {Lm} mm. You will find how many cells are in the row.",
          "Eine rote Blutzelle hat einen Durchmesser von d = {d} µm. Die Zellen werden lückenlos in einer Reihe nebeneinander gelegt und bilden eine Reihe der Länge L = {Lm} mm. Du bestimmst, wie viele Zellen in der Reihe liegen.")),
        parts: [
          { text: L3("Alyuvarın çapını metre cinsinden a × 10ⁿ biçiminde yazınız. n kaçtır? (1 µm = 10⁻⁶ m)", "Write the diameter of the cell in metres as a × 10ⁿ. What is n? (1 µm = 10⁻⁶ m)", "Schreibe den Durchmesser der Zelle in Metern als a × 10ⁿ. Wie groß ist n? (1 µm = 10⁻⁶ m)"),
            solution: L3("d = {d} µm = {d} × 10⁻⁶ m; 1 ≤ a < 10 olacak biçimde yazınca n = {=floor(log(Dsi))}.", "d = {d} µm = {d} × 10⁻⁶ m; written with 1 ≤ a < 10 this gives n = {=floor(log(Dsi))}.", "d = {d} µm = {d} × 10⁻⁶ m; mit 1 ≤ a < 10 ergibt sich n = {=floor(log(Dsi))}.") },
          { unit: L3("adet", "cells", "Zellen"), text: L3("Sırada kaç alyuvar vardır? (1 mm = 10⁻³ m; sayı = L / d)", "How many cells are in the row? (1 mm = 10⁻³ m; number = L / d)", "Wie viele Zellen liegen in der Reihe? (1 mm = 10⁻³ m; Anzahl = L / d)"),
            solution: L3("L = {Lm} mm = {=Lm/1000:4} m; sayı = L / d = {=Lm/1000:4} / {=Dsi:6} ≈ {R:1}.", "L = {Lm} mm = {=Lm/1000:4} m; number = L / d = {=Lm/1000:4} / {=Dsi:6} ≈ {R:1}.", "L = {Lm} mm = {=Lm/1000:4} m; Anzahl = L / d = {=Lm/1000:4} / {=Dsi:6} ≈ {R:1}.") },
          { unit: L3("adet", "cells", "Zellen") },
          {},
        ],
      },
      { // k3 tablet sayısı (kütle önekleri)
        vars: { a: { values: [2.5, 4, 5] }, Dsi: "a / 1000000", R: "1 / Dsi" },
        figure: figTablet,
        text: X((w) => w("Bir ilaç fabrikasında 1 kg etken madde, her biri {a} mg etken madde içeren tabletlere eşit olarak bölünüyor. Kaç tablet yapılabileceğini bulacaksınız.",
          "In a pharmaceutical factory 1 kg of active ingredient is divided equally into tablets that each contain {a} mg of it. You will find how many tablets can be made.",
          "In einer Pharmafabrik wird 1 kg Wirkstoff gleichmäßig auf Tabletten verteilt, die jeweils {a} mg davon enthalten. Du bestimmst, wie viele Tabletten hergestellt werden können.")),
        parts: [
          { text: L3("Bir tabletteki etken maddenin kütlesini kilogram cinsinden a × 10ⁿ biçiminde yazınız. n kaçtır? (1 mg = 10⁻⁶ kg)", "Write the mass of active ingredient in one tablet in kilograms as a × 10ⁿ. What is n? (1 mg = 10⁻⁶ kg)", "Schreibe die Wirkstoffmasse einer Tablette in Kilogramm als a × 10ⁿ. Wie groß ist n? (1 mg = 10⁻⁶ kg)"),
            solution: L3("{a} mg = {a} × 10⁻⁶ kg; 1 ≤ a < 10 olacak biçimde yazınca n = {=floor(log(Dsi))}.", "{a} mg = {a} × 10⁻⁶ kg; written with 1 ≤ a < 10 this gives n = {=floor(log(Dsi))}.", "{a} mg = {a} × 10⁻⁶ kg; mit 1 ≤ a < 10 ergibt sich n = {=floor(log(Dsi))}.") },
          { unit: L3("tablet", "tablets", "Tabletten"), text: L3("Kaç tablet yapılabilir? (sayı = toplam kütle / bir tabletin kütlesi)", "How many tablets can be made? (number = total mass / mass per tablet)", "Wie viele Tabletten können hergestellt werden? (Anzahl = Gesamtmasse / Masse pro Tablette)"),
            solution: L3("sayı = 1 kg / ({=Dsi:7} kg) ≈ {R:1}.", "number = 1 kg / ({=Dsi:7} kg) ≈ {R:1}.", "Anzahl = 1 kg / ({=Dsi:7} kg) ≈ {R:1}.") },
          { unit: L3("tablet", "tablets", "Tabletten") },
          {},
        ],
      },
      { // k4 ışık yılı → yıl
        vars: { y: { values: [4.2, 8.6, 11] }, Dsi: "y * 9460000000000000", R: "Dsi / 17000 / 31500000" },
        figure: figYildiz,
        text: X((w) => w("Bir yıldız Güneş'ten d = {y} ışık yılı uzaklıktadır. 1 ışık yılı = 9,46 × 10¹⁵ m ve 1 yıl = 3,15 × 10⁷ s alınacaktır. Sabit 17 km/s sürati ile giden bir uzay sondasının bu yıldıza ulaşması için gereken süreyi bulacaksınız.",
          "A star is d = {y} light-years from the Sun. Take 1 light-year = 9.46 × 10¹⁵ m and 1 year = 3.15 × 10⁷ s. You will find the time a space probe travelling at a constant 17 km/s needs to reach this star.",
          "Ein Stern ist d = {y} Lichtjahre von der Sonne entfernt. Nimm 1 Lichtjahr = 9,46 × 10¹⁵ m und 1 Jahr = 3,15 × 10⁷ s. Du bestimmst die Zeit, die eine Raumsonde mit konstant 17 km/s bis zu diesem Stern braucht.")),
        parts: [
          { text: L3("d uzaklığını metre cinsinden a × 10ⁿ biçiminde yazınız. n kaçtır?", "Write the distance d in metres as a × 10ⁿ. What is n?", "Schreibe die Entfernung d in Metern als a × 10ⁿ. Wie groß ist n?"),
            solution: L3("d = {y} × 9,46 × 10¹⁵ m = {=Dsi/pow(10,floor(log(Dsi))):2} × 10ⁿ m; n = {=floor(log(Dsi))}.", "d = {y} × 9.46 × 10¹⁵ m = {=Dsi/pow(10,floor(log(Dsi))):2} × 10ⁿ m; n = {=floor(log(Dsi))}.", "d = {y} × 9,46 × 10¹⁵ m = {=Dsi/pow(10,floor(log(Dsi))):2} × 10ⁿ m; n = {=floor(log(Dsi))}.") },
          { unit: L3("yıl", "years", "Jahre"), text: L3("Sonda yıldıza kaç yılda ulaşır? (önce sürati m/s'ye çevirin)", "In how many years does the probe reach the star? (convert the speed to m/s first)", "Nach wie vielen Jahren erreicht die Sonde den Stern? (Rechne die Geschwindigkeit zuerst in m/s um)"),
            solution: L3("v = 17 km/s = 1,7 × 10⁴ m/s; t = d / v = {=Dsi/17000:0} s = {R:0} yıl.", "v = 17 km/s = 1.7 × 10⁴ m/s; t = d / v = {=Dsi/17000:0} s = {R:0} years.", "v = 17 km/s = 1,7 × 10⁴ m/s; t = d / v = {=Dsi/17000:0} s = {R:0} Jahre.") },
          { unit: L3("yıl", "years", "Jahre") },
          {},
        ],
      },
      { // k5 işlemci çevrim sayısı
        vars: { f0: { values: [2.4, 3, 3.6] }, t0: { values: [1.5, 2.5, 4] }, Dsi: "f0 * 1000000000", R: "Dsi * t0 / 1000" },
        figure: figSaat,
        text: X((w) => w("Bir bilgisayar işlemcisinin saat frekansı f = {f0} GHz'dir. İşlemcinin Δt = {t0} ms içinde kaç saat çevrimi (periyot) tamamladığını bulacaksınız.",
          "The clock frequency of a computer processor is f = {f0} GHz. You will find how many clock cycles (periods) the processor completes in Δt = {t0} ms.",
          "Die Taktfrequenz eines Prozessors beträgt f = {f0} GHz. Du bestimmst, wie viele Taktzyklen (Perioden) der Prozessor in Δt = {t0} ms durchläuft.")),
        parts: [
          { text: L3("Frekansı hertz (Hz = 1/s) cinsinden a × 10ⁿ biçiminde yazınız. n kaçtır? (1 GHz = 10⁹ Hz)", "Write the frequency in hertz (Hz = 1/s) as a × 10ⁿ. What is n? (1 GHz = 10⁹ Hz)", "Schreibe die Frequenz in Hertz (Hz = 1/s) als a × 10ⁿ. Wie groß ist n? (1 GHz = 10⁹ Hz)"),
            solution: L3("f = {f0} GHz = {f0} × 10⁹ Hz; 1 ≤ a < 10 olacak biçimde yazınca n = {=floor(log(Dsi))}.", "f = {f0} GHz = {f0} × 10⁹ Hz; written with 1 ≤ a < 10 this gives n = {=floor(log(Dsi))}.", "f = {f0} GHz = {f0} × 10⁹ Hz; mit 1 ≤ a < 10 ergibt sich n = {=floor(log(Dsi))}.") },
          { unit: L3("çevrim", "cycles", "Zyklen"), text: L3("Δt süresinde kaç çevrim tamamlanır? (1 ms = 10⁻³ s; çevrim sayısı = f · Δt)", "How many cycles are completed in Δt? (1 ms = 10⁻³ s; number of cycles = f · Δt)", "Wie viele Zyklen werden in Δt durchlaufen? (1 ms = 10⁻³ s; Anzahl = f · Δt)"),
            solution: L3("Δt = {t0} ms = {=t0/1000:4} s; çevrim sayısı = {=Dsi:0} · {=t0/1000:4} = {R:0}.", "Δt = {t0} ms = {=t0/1000:4} s; number of cycles = {=Dsi:0} · {=t0/1000:4} = {R:0}.", "Δt = {t0} ms = {=t0/1000:4} s; Anzahl = {=Dsi:0} · {=t0/1000:4} = {R:0}.") },
          { unit: L3("çevrim", "cycles", "Zyklen") },
          {},
        ],
      },
    ],
  });

  // ---------- yazili-bilim-ht1-deney-degiskenler-sonuc (9 | bilim | orta): hipotez, değişkenler, veriden sonuç ----------
  const U2 = (b) => L3(b, b, b);
  const BOS = L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)");
  {
    QB.add({
      id: "yazili-bilim-ht1-deney-degiskenler-sonuc", subject: "fizik", topic: "bilim", grade: 9, level: 2,
      aile: "ht1-bilim-deney", type: "yazili", outcome: "FİZ.9.1.1", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "text", points: 3, text: L3("Bu deneyde bağımsız değişkeni, bağımlı değişkeni ve kontrol edilen (sabit tutulan) en az iki değişkeni yazınız.", "In this experiment, write the independent variable, the dependent variable and at least two controlled (kept constant) variables.", "Nenne in diesem Versuch die unabhängige Variable, die abhängige Variable und mindestens zwei kontrollierte (konstant gehaltene) Variablen."),
          model: BOS,
          rubric: [
            { points: 1, text: L3("Bağımsız değişkeni (deneycinin bilerek değiştirdiği nicelik) doğru yazar.", "Writes the independent variable (the quantity the experimenter changes on purpose) correctly.", "Nennt die unabhängige Variable (die vom Experimentator gezielt veränderte Größe) richtig.") },
            { points: 1, text: L3("Bağımlı değişkeni (ölçülen nicelik) doğru yazar.", "Writes the dependent variable (the measured quantity) correctly.", "Nennt die abhängige Variable (die gemessene Größe) richtig.") },
            { points: 1, text: L3("Sabit tutulması gereken en az iki değişkeni yazar.", "Writes at least two variables that must be kept constant.", "Nennt mindestens zwei Variablen, die konstant gehalten werden müssen.") }] },
        { kind: "number", points: 2, unit: "", answer: "a1", decimals: 2, text: BOS,
          partial: [{ points: 1, text: L3("Doğru veriyi seçer ve işlemi kurar.", "Picks the right data and sets up the operation.", "Wählt die richtigen Daten und stellt die Rechnung auf.") }],
          solution: BOS },
        { kind: "number", points: 2, unit: "", answer: "a2", decimals: 2, text: BOS,
          partial: [{ points: 1, text: L3("İşlemi doğru kurar (fark ya da oran).", "Sets up the operation correctly (difference or ratio).", "Stellt die Rechnung richtig auf (Differenz oder Verhältnis).") }],
          solution: BOS },
        { kind: "text", points: 3, text: L3("Verilen hipotez bu verilerle desteklendi mi? Veriden bir karşılaştırma vererek gerekçelendiriniz ve sonucu güçlendirmek için deneyde ne yapılabileceğini yazınız.", "Is the given hypothesis supported by these data? Justify with a comparison taken from the data and write what could be done in the experiment to make the result more reliable.", "Wird die gegebene Hypothese durch diese Daten gestützt? Begründe mit einem Vergleich aus den Daten und schreibe, was im Versuch getan werden könnte, um das Ergebnis verlässlicher zu machen."),
          model: BOS,
          rubric: [
            { points: 1, text: L3("Hipotezin desteklendiğini/desteklenmediğini açıkça söyler.", "States clearly whether the hypothesis is supported or not.", "Sagt klar, ob die Hypothese gestützt wird oder nicht.") },
            { points: 1, text: L3("Veriden sayısal bir karşılaştırma ile gerekçelendirir.", "Justifies with a numerical comparison from the data.", "Begründet mit einem zahlenmäßigen Vergleich aus den Daten.") },
            { points: 1, text: L3("Deneyin tekrarı, daha fazla örnek ya da ölçüm gibi güvenilirliği artıran bir öneri yazar.", "Writes a suggestion such as repeating the experiment or using more samples or measurements to improve reliability.", "Schreibt einen Vorschlag wie Wiederholung des Versuchs oder mehr Proben bzw. Messungen zur Erhöhung der Verlässlichkeit.") }] },
      ],
      scenarios: [
        { // k1 bitki: ışık süresi → boy
          vars: { s0: { values: [3, 4, 5] }, h4: { values: [8, 9, 10] }, d: { values: [3, 4, 5] }, h8: "h4 + d", h12: "h4 + 2 * d", a1: "(h12 - s0) / 10", a2: "h12 - h4" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 7, yb = 168;
            [[4, v.h4], [8, v.h8], [12, v.h12]].forEach(([k, h], i) => {
              const x = 70 + i * 100;
              s.add(f.rect(x, yb - h * sc, 56, h * sc, "liq"), f.text(x + 28, yb - h * sc - 10, f.n(h) + " cm", { size: 12 }), f.text(x + 28, yb + 14, k + " " + FC(f, "saat/gün", "h/day", "Std./Tag"), { cls: "mut", size: 11 }));
            });
            s.add(f.line(56, yb, 380, yb), f.line(56, 20, 56, yb), f.text(40, 12, FC(f, "boy", "height", "Höhe"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, aynı türden, başlangıç boyu {s0} cm olan fasulye fidelerini aynı saksı toprağında, aynı miktarda su vererek ve aynı sıcaklıkta tutarak yetiştiriyor. Üç gruba günde sırasıyla 4, 8 ve 12 saat ışık veriyor ve 10 gün sonra boyları ölçüyor (şekil). Öğrencinin hipotezi: \"Bitkiler günde ne kadar uzun süre ışık alırsa o kadar çok uzar.\"",
            "A student grows bean seedlings of the same type with an initial height of {s0} cm in the same potting soil, giving the same amount of water and keeping them at the same temperature. The three groups get 4, 8 and 12 hours of light per day, and the heights are measured after 10 days (figure). The student's hypothesis: \"The longer plants receive light per day, the more they grow.\"",
            "Ein Schüler zieht Bohnenkeimlinge derselben Art mit einer Anfangshöhe von {s0} cm in gleicher Blumenerde, gibt gleich viel Wasser und hält sie bei gleicher Temperatur. Die drei Gruppen erhalten täglich 4, 8 bzw. 12 Stunden Licht, nach 10 Tagen werden die Höhen gemessen (Abbildung). Hypothese des Schülers: \"Je länger Pflanzen pro Tag Licht bekommen, desto stärker wachsen sie.\"")),
          parts: [
            { model: L3("Bağımsız değişken: günlük ışık süresi. Bağımlı değişken: 10 gün sonraki bitki boyu. Kontrol değişkenleri: bitki türü ve başlangıç boyu, toprak, verilen su miktarı, ortam sıcaklığı, deney süresi (10 gün).", "Independent variable: hours of light per day. Dependent variable: plant height after 10 days. Controlled variables: plant species and initial height, soil, amount of water, ambient temperature, duration (10 days).", "Unabhängige Variable: Lichtstunden pro Tag. Abhängige Variable: Pflanzenhöhe nach 10 Tagen. Kontrollierte Variablen: Pflanzenart und Anfangshöhe, Erde, Wassermenge, Umgebungstemperatur, Versuchsdauer (10 Tage).") },
            { unit: U2("cm/gün"), text: L3("12 saat ışık alan grubun ortalama büyüme hızı kaç cm/gün'dür?", "What is the average growth rate of the group receiving 12 hours of light, in cm/day?", "Wie groß ist die mittlere Wachstumsrate der Gruppe mit 12 Stunden Licht in cm/Tag?"),
              solution: L3("Büyüme = {h12} − {s0} = {=h12-s0} cm; hız = {=h12-s0} / 10 gün = {a1} cm/gün.", "Growth = {h12} − {s0} = {=h12-s0} cm; rate = {=h12-s0} / 10 days = {a1} cm/day.", "Wachstum = {h12} − {s0} = {=h12-s0} cm; Rate = {=h12-s0} / 10 Tage = {a1} cm/Tag.") },
            { unit: "cm", text: L3("12 saat ışık alan grup, 4 saat ışık alan gruptan 10 günde kaç cm daha fazla uzamıştır?", "By how many cm more did the group with 12 hours of light grow in 10 days than the group with 4 hours?", "Um wie viele cm ist die Gruppe mit 12 Stunden Licht in 10 Tagen stärker gewachsen als die mit 4 Stunden?"),
              solution: L3("Boy farkı = {h12} − {h4} = {a2} cm.", "Height difference = {h12} − {h4} = {a2} cm.", "Höhenunterschied = {h12} − {h4} = {a2} cm.") },
            { model: L3("Evet, hipotez desteklenmiştir: ışık süresi 4 saatten 12 saate çıkınca boy {h4} cm'den {h12} cm'ye yükselmiştir ({a2} cm fark). Sonucu güçlendirmek için her gruba birden fazla fide konup ortalama alınmalı ve deney tekrarlanmalıdır.", "Yes, the hypothesis is supported: when the light time increases from 4 to 12 hours the height rises from {h4} cm to {h12} cm ({a2} cm difference). To strengthen the result, each group should contain several seedlings with the mean taken and the experiment should be repeated.", "Ja, die Hypothese wird gestützt: Steigt die Lichtdauer von 4 auf 12 Stunden, wächst die Höhe von {h4} cm auf {h12} cm ({a2} cm Unterschied). Zur Absicherung sollte jede Gruppe mehrere Keimlinge enthalten (Mittelwert) und der Versuch wiederholt werden.") },
          ],
        },
        { // k2 şeker: sıcaklık → çözünme süresi
          vars: { t60: { values: [20, 40] }, f2: { values: [3, 4, 5] }, t20: "t60 * f2", t40: "t60 * (1 + f2) / 2", a1: "10 / t60", a2: "t20 / t60" },
          figure: (v, f) => {
            const s = f.svg(392, 200), yb = 150;
            [[20, v.t20], [40, v.t40], [60, v.t60]].forEach(([T, t], i) => {
              const x = 50 + i * 110;
              s.add(f.rect(x, yb - 70, 60, 70, "liq"), f.polyline([[x, yb - 82], [x, yb], [x + 60, yb], [x + 60, yb - 82]]), f.text(x + 30, yb - 98, T + " °C", { size: 13 }), f.text(x + 30, yb + 16, "t = " + f.n(t) + " s", { cls: "mut", size: 12 }));
            });
            s.add(f.text(196, 188, FC(f, "her kapta 10 g şeker, 200 mL su", "10 g sugar and 200 mL water in each beaker", "in jedem Becher 10 g Zucker, 200 mL Wasser"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, aynı cins 10 g kesme şekeri eşit boyutlu parçalara ayırıp 200 mL suyun içine atıyor ve aynı hızda karıştırıyor. Suların sıcaklıkları 20 °C, 40 °C ve 60 °C'tir; şekerin tamamen çözünme süreleri şekilde verilmiştir. Hipotez: \"Su ne kadar sıcaksa şeker o kadar çabuk çözünür.\"",
            "A student breaks 10 g of the same kind of sugar into equal pieces, drops it into 200 mL of water and stirs at the same rate. The water temperatures are 20 °C, 40 °C and 60 °C; the times for the sugar to dissolve completely are given in the figure. Hypothesis: \"The warmer the water, the faster the sugar dissolves.\"",
            "Ein Schüler zerteilt 10 g desselben Zuckers in gleich große Stücke, gibt sie in 200 mL Wasser und rührt gleich schnell. Die Wassertemperaturen betragen 20 °C, 40 °C und 60 °C; die Zeiten bis zur vollständigen Auflösung stehen in der Abbildung. Hypothese: \"Je wärmer das Wasser, desto schneller löst sich der Zucker.\"")),
          parts: [
            { model: L3("Bağımsız değişken: suyun sıcaklığı. Bağımlı değişken: şekerin tamamen çözünme süresi. Kontrol değişkenleri: şeker miktarı ve cinsi, parça boyutu, su miktarı, karıştırma hızı.", "Independent variable: temperature of the water. Dependent variable: time to dissolve completely. Controlled variables: amount and type of sugar, piece size, amount of water, stirring rate.", "Unabhängige Variable: Wassertemperatur. Abhängige Variable: Zeit bis zur vollständigen Auflösung. Kontrollierte Variablen: Menge und Art des Zuckers, Stückgröße, Wassermenge, Rührgeschwindigkeit.") },
            { unit: U2("g/s"), text: L3("60 °C'taki suda şekerin ortalama çözünme hızı kaç g/s'dir? (hız = çözünen kütle / süre)", "What is the average dissolving rate of the sugar in the 60 °C water, in g/s? (rate = dissolved mass / time)", "Wie groß ist die mittlere Lösegeschwindigkeit des Zuckers im 60-°C-Wasser in g/s? (Rate = gelöste Masse / Zeit)"),
              solution: L3("Hız = 10 g / {t60} s = {a1} g/s.", "Rate = 10 g / {t60} s = {a1} g/s.", "Rate = 10 g / {t60} s = {a1} g/s.") },
            { unit: U2("kat"), text: L3("20 °C'taki çözünme süresi, 60 °C'tekinin kaç katıdır?", "How many times longer is the dissolving time at 20 °C than at 60 °C?", "Wievielmal länger ist die Lösezeit bei 20 °C als bei 60 °C?"),
              solution: L3("Oran = {t20} s / {t60} s = {a2}.", "Ratio = {t20} s / {t60} s = {a2}.", "Verhältnis = {t20} s / {t60} s = {a2}.") },
            { model: L3("Evet, hipotez desteklenmiştir: sıcaklık 20 °C'tan 60 °C'a çıkınca çözünme süresi {t20} s'den {t60} s'ye düşmüştür ({a2} kat kısalma). Sonucu güçlendirmek için her sıcaklıkta deney birkaç kez tekrarlanıp süreler ortalaması alınmalıdır.", "Yes, the hypothesis is supported: when the temperature rises from 20 °C to 60 °C the dissolving time falls from {t20} s to {t60} s (shorter by a factor of {a2}). To strengthen the result, the experiment should be repeated several times at each temperature and the times averaged.", "Ja, die Hypothese wird gestützt: Steigt die Temperatur von 20 °C auf 60 °C, sinkt die Lösezeit von {t20} s auf {t60} s (um den Faktor {a2} kürzer). Zur Absicherung sollte der Versuch bei jeder Temperatur mehrfach wiederholt und der Mittelwert der Zeiten gebildet werden.") },
          ],
        },
        { // k3 buz: tuz kütlesi → erime süresi
          vars: { t0: { values: [40, 80] }, k1: { values: [2, 4] }, mb: { values: [100, 200] }, t10: "t0 / k1", t5: "(t0 + t10) / 2", a1: "mb / t10", a2: "(t0 - t10) / t0 * 100" },
          figure: (v, f) => {
            const s = f.svg(392, 200), x0 = 70, yb = 160, sc = 1.6;
            const pts = [[0, v.t0], [5, v.t5], [10, v.t10]].map(([g, t]) => [x0 + g * 24, yb - t * sc]);
            s.add(f.line(x0 - 10, yb, x0 + 270, yb), f.line(x0 - 10, 20, x0 - 10, yb), f.polyline(pts, "ln thick"));
            [[0, v.t0], [5, v.t5], [10, v.t10]].forEach(([g, t], i) => s.add(f.dot(pts[i][0], pts[i][1], 4), f.text(pts[i][0] + 12, pts[i][1] - 12, f.n(t) + " " + FC(f, "dk", "min", "Min."), { size: 11, halo: true }), f.text(pts[i][0], yb + 14, g + " g", { cls: "mut", size: 11 })));
            s.add(f.text(x0 - 4, 8, FC(f, "erime süresi", "melting time", "Schmelzzeit"), { a: "start", cls: "mut", size: 11 }), f.text(x0 + 130, 188, FC(f, "tuz miktarı", "amount of salt", "Salzmenge"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, aynı kalıptan çıkmış, her biri {mb} g olan üç buz küpünü aynı boyutlu üç tabağa koyuyor. Tabaklar aynı odada, aynı sıcaklıkta duruyor. Küplerin üzerine sırasıyla 0 g, 5 g ve 10 g sofra tuzu serpiyor ve buzların tamamen erime sürelerini ölçüyor (şekil). Hipotez: \"Buzun üzerindeki tuz miktarı arttıkça buz daha çabuk erir.\"",
            "A student puts three ice cubes of {mb} g each, made in the same mould, on three plates of the same size. The plates stand in the same room at the same temperature. The student sprinkles 0 g, 5 g and 10 g of table salt on the cubes and measures the times for the ice to melt completely (figure). Hypothesis: \"The more salt on the ice, the faster the ice melts.\"",
            "Ein Schüler legt drei Eiswürfel aus derselben Form zu je {mb} g auf drei gleich große Teller. Die Teller stehen im selben Raum bei gleicher Temperatur. Auf die Würfel streut er 0 g, 5 g bzw. 10 g Speisesalz und misst die Zeiten bis zum vollständigen Schmelzen (Abbildung). Hypothese: \"Je mehr Salz auf dem Eis liegt, desto schneller schmilzt es.\"")),
          parts: [
            { model: L3("Bağımsız değişken: buza serpilen tuz miktarı. Bağımlı değişken: buzun tamamen erime süresi. Kontrol değişkenleri: buz kütlesi ve biçimi, tabak, oda sıcaklığı.", "Independent variable: amount of salt sprinkled on the ice. Dependent variable: time for the ice to melt completely. Controlled variables: mass and shape of the ice, plate, room temperature.", "Unabhängige Variable: auf das Eis gestreute Salzmenge. Abhängige Variable: Zeit bis zum vollständigen Schmelzen. Kontrollierte Variablen: Masse und Form des Eises, Teller, Raumtemperatur.") },
            { unit: U2("g/dk"), text: L3("10 g tuz serpilen buzun ortalama erime hızı kaç g/dk'dır? (hız = buz kütlesi / süre)", "What is the average melting rate of the ice with 10 g of salt, in g/min? (rate = mass of ice / time)", "Wie groß ist die mittlere Schmelzrate des Eises mit 10 g Salz in g/Min.? (Rate = Eismasse / Zeit)"),
              solution: L3("Hız = {mb} g / {t10} dk = {a1} g/dk.", "Rate = {mb} g / {t10} min = {a1} g/min.", "Rate = {mb} g / {t10} Min. = {a1} g/Min.") },
            { unit: U2("%"), decimals: 0, text: L3("10 g tuzla erime süresi, tuzsuz erime süresine göre yüzde kaç kısalmıştır?", "By what percentage is the melting time with 10 g of salt shorter than without salt?", "Um wie viel Prozent ist die Schmelzzeit mit 10 g Salz kürzer als ohne Salz?"),
              solution: L3("Kısalma = ({t0} − {t10}) / {t0} · 100 = {a2} %.", "Reduction = ({t0} − {t10}) / {t0} · 100 = {a2} %.", "Verkürzung = ({t0} − {t10}) / {t0} · 100 = {a2} %.") },
            { model: L3("Evet, hipotez desteklenmiştir: tuz miktarı 0 g'dan 10 g'a çıkınca erime süresi {t0} dk'dan {t10} dk'ya düşmüştür (%{a2} kısalma) ve 5 g'da ({t5} dk) ara değer alınmıştır. Güvenilirlik için her tuz miktarında deney tekrarlanmalı, daha fazla tuz miktarı da denenmelidir.", "Yes, the hypothesis is supported: when the salt increases from 0 g to 10 g the melting time falls from {t0} min to {t10} min ({a2} % shorter) and the 5 g value ({t5} min) lies in between. For reliability the experiment should be repeated for each amount of salt and more amounts should be tried.", "Ja, die Hypothese wird gestützt: Steigt die Salzmenge von 0 g auf 10 g, sinkt die Schmelzzeit von {t0} Min. auf {t10} Min. ({a2} % kürzer), und der Wert bei 5 g ({t5} Min.) liegt dazwischen. Zur Verlässlichkeit sollte der Versuch für jede Salzmenge wiederholt und weitere Salzmengen getestet werden.") },
          ],
        },
        { // k4 rampa yüksekliği → süre
          vars: { t15: { values: [0.8, 1, 1.2] }, t10: "t15 * 1.5", t5: "t15 * 2", a1: "1.2 / t15", a2: "1.2 / t15 - 1.2 / t5" },
          figure: (v, f) => {
            const s = f.svg(392, 200), yb = 150;
            [[5, v.t5], [10, v.t10], [15, v.t15]].forEach(([h, t], i) => {
              const x = 52 + i * 112, hp = h * 5;
              s.add(f.poly([[x, yb], [x + 100, yb], [x, yb - hp]], "obj"), f.rect(x + 2, yb - hp - 12, 14, 8, "liq3"), f.circle(x + 5, yb - hp - 3, 3), f.circle(x + 13, yb - hp - 3, 3),
                f.dimV(x - 6, yb - hp, yb, h + " cm", true, true), f.text(x + 62, yb + 16, "t = " + f.n(t) + " s", { cls: "mut", size: 12 }));
            });
            s.add(f.text(196, 188, FC(f, "her rampada yol: 1,2 m", "distance on each ramp: 1.2 m", "Strecke auf jeder Rampe: 1,2 m"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, aynı oyuncak arabayı, aynı malzemeden yapılmış ve boyu hep 1,2 m olan üç rampadan bırakıyor. Rampaların yükseklikleri 5 cm, 10 cm ve 15 cm'dir; araba her seferinde aynı yerden, hızsız bırakılıyor ve rampayı kat etme süresi ölçülüyor (şekil). Hipotez: \"Rampa ne kadar dikse araba o kadar çabuk iner.\"",
            "A student releases the same toy car from three ramps made of the same material, each 1.2 m long. The ramps are 5 cm, 10 cm and 15 cm high; each time the car is released from the same place without a push and the time to cover the ramp is measured (figure). Hypothesis: \"The steeper the ramp, the faster the car comes down.\"",
            "Ein Schüler lässt dasselbe Spielzeugauto von drei Rampen aus demselben Material, jeweils 1,2 m lang, losrollen. Die Rampen sind 5 cm, 10 cm und 15 cm hoch; das Auto wird jedes Mal an derselben Stelle ohne Anstoß losgelassen, und die Zeit für die Rampenstrecke wird gemessen (Abbildung). Hypothese: \"Je steiler die Rampe, desto schneller rollt das Auto hinunter.\"")),
          parts: [
            { model: L3("Bağımsız değişken: rampanın yüksekliği (eğimi). Bağımlı değişken: arabanın rampayı inme süresi. Kontrol değişkenleri: araba, rampa malzemesi ve boyu, bırakma yeri ve biçimi.", "Independent variable: height (slope) of the ramp. Dependent variable: time for the car to come down. Controlled variables: car, ramp material and length, release point and way of release.", "Unabhängige Variable: Höhe (Neigung) der Rampe. Abhängige Variable: Zeit, die das Auto hinunter braucht. Kontrollierte Variablen: Auto, Rampenmaterial und -länge, Startpunkt und Art des Loslassens.") },
            { unit: U2("m/s"), text: L3("15 cm'lik rampadaki ortalama sürat kaç m/s'dir?", "What is the average speed on the 15 cm ramp, in m/s?", "Wie groß ist die mittlere Geschwindigkeit auf der 15-cm-Rampe in m/s?"),
              solution: L3("Ortalama sürat = yol / süre = 1,2 m / {t15} s = {a1} m/s.", "Average speed = distance / time = 1.2 m / {t15} s = {a1} m/s.", "Mittlere Geschwindigkeit = Strecke / Zeit = 1,2 m / {t15} s = {a1} m/s.") },
            { unit: U2("m/s"), text: L3("15 cm'lik rampadaki ortalama sürat, 5 cm'lik rampadakinden kaç m/s fazladır?", "By how many m/s is the average speed on the 15 cm ramp higher than on the 5 cm ramp?", "Um wie viele m/s ist die mittlere Geschwindigkeit auf der 15-cm-Rampe höher als auf der 5-cm-Rampe?"),
              solution: L3("5 cm'de: 1,2 / {t5} = {=1.2/t5:2} m/s; fark = {a1} − {=1.2/t5:2} = {a2} m/s.", "At 5 cm: 1.2 / {t5} = {=1.2/t5:2} m/s; difference = {a1} − {=1.2/t5:2} = {a2} m/s.", "Bei 5 cm: 1,2 / {t5} = {=1.2/t5:2} m/s; Differenz = {a1} − {=1.2/t5:2} = {a2} m/s.") },
            { model: L3("Evet, hipotez desteklenmiştir: yükseklik 5 cm'den 15 cm'e çıkınca iniş süresi {t5} s'den {t15} s'ye düşmüş, ortalama sürat {a2} m/s artmıştır. Güvenilirlik için her rampada araba birkaç kez bırakılıp süreler ortalaması alınmalıdır.", "Yes, the hypothesis is supported: when the height rises from 5 cm to 15 cm the descent time falls from {t5} s to {t15} s and the average speed increases by {a2} m/s. For reliability the car should be released several times on each ramp and the times averaged.", "Ja, die Hypothese wird gestützt: Steigt die Höhe von 5 cm auf 15 cm, sinkt die Fahrzeit von {t5} s auf {t15} s, und die mittlere Geschwindigkeit nimmt um {a2} m/s zu. Zur Verlässlichkeit sollte das Auto auf jeder Rampe mehrfach losgelassen und der Mittelwert der Zeiten gebildet werden.") },
          ],
        },
        { // k5 kap rengi → soğuma
          vars: { T0: { values: [80, 90] }, dB: { values: [12, 15] }, dS: { values: [6, 9] }, Tb: "T0 - dB - 8", Tw: "T0 - dB + 2", Ts: "T0 - dB + 2 + dS", a1: "(T0 - Tb) / 10", a2: "Ts - Tb" },
          figure: (v, f) => {
            const s = f.svg(392, 200), yb = 140;
            [[FC(f, "siyah kap", "black cup", "schwarzer Becher"), v.Tb, "none"], [FC(f, "beyaz kap", "white cup", "weißer Becher"), v.Tw, "obj"], [FC(f, "parlak kap", "shiny cup", "glänzender Becher"), v.Ts, "liq3"]].forEach(([ad, T, cl], i) => {
              const x = 40 + i * 115;
              s.add(f.rect(x, yb - 60, 56, 60, cl, 4), f.polyline([[x, yb - 66], [x, yb], [x + 56, yb], [x + 56, yb - 66]]), f.text(x + 28, yb - 80, "T = " + f.n(T) + " °C", { size: 12 }), f.text(x + 28, yb + 16, ad, { cls: "mut", size: 11 }));
            });
            s.add(f.text(196, 186, FC(f, "başlangıçta 200 mL su, " + v.T0 + " °C; 10 dk sonra ölçüm", "200 mL of water at " + v.T0 + " °C at the start; measured after 10 min", "200 mL Wasser mit " + v.T0 + " °C am Anfang; Messung nach 10 Min."), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, aynı şekil ve boyutta ama dış yüzeyi siyah, beyaz ve parlak (gümüş) renkli üç kaba {T0} °C sıcaklığında 200 mL su dolduruyor. Kaplar aynı odada, aynı yerde bekletiliyor ve 10 dakika sonra suların sıcaklıkları ölçülüyor (şekil). Hipotez: \"Kabın rengi, içindeki suyun soğuma miktarını etkiler.\"",
            "A student fills three cups of the same shape and size, with a black, a white and a shiny (silver) outer surface, with 200 mL of water at {T0} °C. The cups stand in the same room at the same place and after 10 minutes the water temperatures are measured (figure). Hypothesis: \"The colour of the cup affects how much the water inside cools.\"",
            "Ein Schüler füllt drei Becher gleicher Form und Größe mit schwarzer, weißer bzw. glänzender (silberner) Außenfläche mit je 200 mL Wasser von {T0} °C. Die Becher stehen im selben Raum am selben Ort, nach 10 Minuten werden die Wassertemperaturen gemessen (Abbildung). Hypothese: \"Die Farbe des Bechers beeinflusst, wie stark das Wasser darin abkühlt.\"")),
          parts: [
            { model: L3("Bağımsız değişken: kabın dış yüzey rengi. Bağımlı değişken: 10 dk sonraki su sıcaklığı (soğuma miktarı). Kontrol değişkenleri: kabın şekli ve boyutu, su miktarı, suyun başlangıç sıcaklığı, ortam ve bekleme süresi.", "Independent variable: colour of the outer surface of the cup. Dependent variable: water temperature after 10 min (amount of cooling). Controlled variables: shape and size of the cup, amount of water, initial water temperature, surroundings and waiting time.", "Unabhängige Variable: Farbe der Becheraußenfläche. Abhängige Variable: Wassertemperatur nach 10 Min. (Abkühlung). Kontrollierte Variablen: Form und Größe des Bechers, Wassermenge, Anfangstemperatur, Umgebung und Wartezeit.") },
            { unit: U2("°C/dk"), text: L3("Siyah kaptaki suyun ortalama soğuma hızı kaç °C/dk'dır?", "What is the average cooling rate of the water in the black cup, in °C/min?", "Wie groß ist die mittlere Abkühlrate des Wassers im schwarzen Becher in °C/Min.?"),
              solution: L3("Soğuma = {T0} − {Tb} = {=T0-Tb} °C; hız = {=T0-Tb} / 10 dk = {a1} °C/dk.", "Cooling = {T0} − {Tb} = {=T0-Tb} °C; rate = {=T0-Tb} / 10 min = {a1} °C/min.", "Abkühlung = {T0} − {Tb} = {=T0-Tb} °C; Rate = {=T0-Tb} / 10 Min. = {a1} °C/Min.") },
            { unit: "°C", text: L3("10 dk sonra parlak kaptaki su, siyah kaptaki sudan kaç °C daha sıcaktır?", "After 10 min, by how many °C is the water in the shiny cup warmer than in the black cup?", "Um wie viele °C ist das Wasser im glänzenden Becher nach 10 Min. wärmer als im schwarzen?"),
              solution: L3("Fark = {Ts} − {Tb} = {a2} °C.", "Difference = {Ts} − {Tb} = {a2} °C.", "Differenz = {Ts} − {Tb} = {a2} °C.") },
            { model: L3("Evet, hipotez desteklenmiştir: aynı sürede siyah kaptaki su {Tb} °C'a, parlak kaptaki su {Ts} °C'a inmiştir ({a2} °C fark); renk soğumayı etkilemiştir. Güvenilirlik için ölçüm her kapla birkaç kez tekrarlanmalı ve termometre okuma hatası göz önüne alınmalıdır.", "Yes, the hypothesis is supported: in the same time the water in the black cup fell to {Tb} °C and that in the shiny cup to {Ts} °C ({a2} °C difference); colour affected the cooling. For reliability the measurement should be repeated several times with each cup and the reading error of the thermometer should be taken into account.", "Ja, die Hypothese wird gestützt: In derselben Zeit sank das Wasser im schwarzen Becher auf {Tb} °C und im glänzenden auf {Ts} °C ({a2} °C Unterschied); die Farbe beeinflusste die Abkühlung. Zur Verlässlichkeit sollte die Messung mit jedem Becher mehrfach wiederholt und der Ablesefehler des Thermometers berücksichtigt werden.") },
          ],
        },
      ],
    });
  }

  // ---------- yazili-bilim-ht1-turetilmis-nicelik-skaler-vektor (9 | bilim | orta): temel/türetilmiş, birim üssü, skaler/vektörel ----------
  const nots = (s, f, x, y0, arr) => arr.forEach((t, i) => s.add(f.text(x, y0 + 18 * i, t, { a: "start", halo: true, size: 12 })));
  const arac = (f, x, y, ad) => f.rect(x, y - 18, 56, 14, "obj", 3) + f.rect(x + 12, y - 30, 30, 12, "obj", 3) + f.circle(x + 12, y - 2, 6) + f.circle(x + 44, y - 2, 6) + (ad ? f.text(x + 28, y + 16, ad, { cls: "mut", size: 11 }) : "");
  {
    QB.add({
      id: "yazili-bilim-ht1-turetilmis-nicelik-skaler-vektor", subject: "fizik", topic: "bilim", grade: 9, level: 2,
      aile: "ht1-bilim-nicelik", type: "yazili", outcome: "FİZ.9.2.1", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 2, unit: "", answer: "a1", decimals: 0, text: BOS,
          partial: [{ points: 1, text: L3("Niceliğin tanım bağıntısından birimini türetir.", "Derives the unit from the defining relation of the quantity.", "Leitet die Einheit aus der Definitionsgleichung der Größe her.") }],
          solution: BOS },
        { kind: "number", points: 3, unit: "", answer: "a2", decimals: 2, text: BOS,
          partial: [{ points: 1, text: L3("Verileri SI birimlerine çevirir.", "Converts the data to SI units.", "Rechnet die Daten in SI-Einheiten um.") }, { points: 1, text: L3("Bağıntıyı doğru kurar.", "Sets up the relation correctly.", "Stellt die Beziehung richtig auf.") }],
          solution: BOS },
        { kind: "text", points: 3, text: BOS, model: BOS,
          rubric: [
            { points: 1, text: L3("Skaler nicelikleri doğru sıralar.", "Lists the scalar quantities correctly.", "Nennt die skalaren Größen richtig.") },
            { points: 1, text: L3("Vektörel nicelikleri doğru sıralar ve yön gerektirdiğini belirtir.", "Lists the vector quantities correctly and says they need a direction.", "Nennt die vektoriellen Größen richtig und sagt, dass sie eine Richtung brauchen.") },
            { points: 1, text: L3("Temel ve türetilmiş nicelikleri doğru ayırır.", "Separates base and derived quantities correctly.", "Trennt Basis- und abgeleitete Größen richtig.") }] },
      ],
      scenarios: [
        { // k1 basınç
          vars: { F: { values: [200, 300, 600] }, A: { values: [50, 100, 200] }, a1: -2, a2: "F / (A / 10)" },
          figure: (v, f) => {
            const s = f.svg(392, 200);
            s.add(f.rect(100, 96, 110, 54, "obj"), f.ground(60, 250, 150), f.arrow(155, 36, 155, 94, "acc", 9), f.text(155, 24, "F = " + f.n(v.F) + " N", { size: 13 }), f.dimH(100, 210, 184, "A = " + f.n(v.A) + " cm²", false, true));
            return s;
          },
          text: X((w) => w("Bir öğrenci, yatay masada duran bir kutuya dik doğrultuda F = {F} N'luk bir kuvvet uyguluyor; kuvvetin etki ettiği yüzeyin alanı A = {A} cm²'dir (şekil). Basınç, P = F / A bağıntısıyla tanımlanır.",
            "A student applies a force of F = {F} N perpendicular to a box standing on a horizontal table; the area of the surface on which the force acts is A = {A} cm² (figure). Pressure is defined by P = F / A.",
            "Ein Schüler übt auf eine auf einem waagerechten Tisch stehende Kiste senkrecht eine Kraft von F = {F} N aus; die Fläche, auf die die Kraft wirkt, beträgt A = {A} cm² (Abbildung). Der Druck ist durch P = F / A definiert.")),
          parts: [
            { text: L3("Basıncın SI birimi pascal (Pa)'dır. Pa'yı kg, m ve s temel birimleriyle yazdığınızda s'nin üssü kaçtır? (F = m · a bağıntısını kullanın)", "The SI unit of pressure is the pascal (Pa). When you write the Pa in the base units kg, m and s, what is the exponent of s? (use F = m · a)", "Die SI-Einheit des Drucks ist das Pascal (Pa). Wie groß ist der Exponent von s, wenn du Pa in den Basiseinheiten kg, m und s schreibst? (benutze F = m · a)"),
              solution: L3("N = kg · m · s⁻², Pa = N / m² = kg · m⁻¹ · s⁻². Üs: {a1}.", "N = kg · m · s⁻², Pa = N / m² = kg · m⁻¹ · s⁻². The exponent of s is {a1}.", "N = kg · m · s⁻², Pa = N / m² = kg · m⁻¹ · s⁻². Der Exponent von s ist {a1}.") },
            { unit: U2("kPa"), decimals: 1, text: L3("Uygulanan basıncı kPa cinsinden hesaplayınız.", "Calculate the applied pressure in kPa.", "Berechne den ausgeübten Druck in kPa."),
              solution: L3("A = {A} cm² = {=A/10000:4} m²; P = F / A = {F} / {=A/10000:4} = {=a2*1000:0} Pa = {a2} kPa.", "A = {A} cm² = {=A/10000:4} m²; P = F / A = {F} / {=A/10000:4} = {=a2*1000:0} Pa = {a2} kPa.", "A = {A} cm² = {=A/10000:4} m²; P = F / A = {F} / {=A/10000:4} = {=a2*1000:0} Pa = {a2} kPa.") },
            { text: L3("Basınç, kuvvet, kütle ve sıcaklık niceliklerini skaler ve vektörel olarak ayırınız; hangilerinin temel, hangilerinin türetilmiş nicelik olduğunu da yazınız.", "Sort pressure, force, mass and temperature into scalar and vector quantities, and also state which are base and which are derived quantities.", "Ordne Druck, Kraft, Masse und Temperatur in skalare und vektorielle Größen und gib an, welche Basisgrößen und welche abgeleitete Größen sind."),
              model: L3("Skaler: basınç, kütle, sıcaklık (yalnız büyüklük). Vektörel: kuvvet (büyüklük ve yön gerekir). Temel nicelikler: kütle, sıcaklık. Türetilmiş nicelikler: basınç (kuvvet/alan) ve kuvvet (kütle · ivme).", "Scalar: pressure, mass, temperature (magnitude only). Vector: force (magnitude and direction needed). Base quantities: mass, temperature. Derived quantities: pressure (force/area) and force (mass · acceleration).", "Skalar: Druck, Masse, Temperatur (nur Betrag). Vektor: Kraft (Betrag und Richtung nötig). Basisgrößen: Masse, Temperatur. Abgeleitete Größen: Druck (Kraft/Fläche) und Kraft (Masse · Beschleunigung).") },
          ],
        },
        { // k2 kinetik enerji
          vars: { m: { values: [800, 1000, 1200] }, vk: { values: [36, 54, 72] }, a1: 2, a2: "0.5 * m * (vk / 3.6) * (vk / 3.6) / 1000" },
          figure: (v, f) => {
            const s = f.svg(392, 200);
            s.add(f.ground(30, 330, 130), arac(f, 130, 130, ""), f.arrow(196, 106, 270, 106, "acc", 9), f.text(232, 92, "v = " + f.n(v.vk) + " km/h", { size: 13 }), f.text(158, 80, "m = " + f.n(v.m) + " kg", { size: 13 }));
            return s;
          },
          text: X((w) => w("Kütlesi m = {m} kg olan bir otomobil düz bir yolda v = {vk} km/h sabit süratle gidiyor (şekil). Hareket enerjisi E = ½ · m · v² bağıntısıyla bulunur.",
            "A car of mass m = {m} kg moves along a straight road at a constant speed of v = {vk} km/h (figure). Kinetic energy is given by E = ½ · m · v².",
            "Ein Auto der Masse m = {m} kg fährt mit konstanter Geschwindigkeit v = {vk} km/h auf einer geraden Straße (Abbildung). Die kinetische Energie ist E = ½ · m · v².")),
          parts: [
            { text: L3("Enerjinin SI birimi joule (J)'dür. J'u kg, m ve s temel birimleriyle yazdığınızda m'nin üssü kaçtır? (E = ½ · m · v² bağıntısını kullanın)", "The SI unit of energy is the joule (J). When you write the J in the base units kg, m and s, what is the exponent of m? (use E = ½ · m · v²)", "Die SI-Einheit der Energie ist das Joule (J). Wie groß ist der Exponent von m, wenn du J in den Basiseinheiten kg, m und s schreibst? (benutze E = ½ · m · v²)"),
              solution: L3("J = kg · (m/s)² = kg · m² · s⁻². Üs: {a1}.", "J = kg · (m/s)² = kg · m² · s⁻². The exponent of m is {a1}.", "J = kg · (m/s)² = kg · m² · s⁻². Der Exponent von m ist {a1}.") },
            { unit: U2("kJ"), decimals: 1, text: L3("Otomobilin hareket enerjisini kJ cinsinden hesaplayınız.", "Calculate the kinetic energy of the car in kJ.", "Berechne die kinetische Energie des Autos in kJ."),
              solution: L3("v = {vk} km/h = {=vk/3.6:1} m/s; E = ½ · {m} · {=vk/3.6:1}² = {=a2*1000:0} J = {a2} kJ.", "v = {vk} km/h = {=vk/3.6:1} m/s; E = ½ · {m} · {=vk/3.6:1}² = {=a2*1000:0} J = {a2} kJ.", "v = {vk} km/h = {=vk/3.6:1} m/s; E = ½ · {m} · {=vk/3.6:1}² = {=a2*1000:0} J = {a2} kJ.") },
            { text: L3("Enerji, hız, uzunluk ve zaman niceliklerini skaler ve vektörel olarak ayırınız; hangilerinin temel, hangilerinin türetilmiş nicelik olduğunu da yazınız.", "Sort energy, velocity, length and time into scalar and vector quantities, and also state which are base and which are derived quantities.", "Ordne Energie, Geschwindigkeit, Länge und Zeit in skalare und vektorielle Größen und gib an, welche Basisgrößen und welche abgeleitete Größen sind."),
              model: L3("Skaler: enerji, uzunluk, zaman. Vektörel: hız (büyüklük ve yön gerekir). Temel nicelikler: uzunluk, zaman. Türetilmiş nicelikler: enerji (kg · m² · s⁻²) ve hız (uzunluk/zaman).", "Scalar: energy, length, time. Vector: velocity (magnitude and direction needed). Base quantities: length, time. Derived quantities: energy (kg · m² · s⁻²) and velocity (length/time).", "Skalar: Energie, Länge, Zeit. Vektor: Geschwindigkeit (Betrag und Richtung nötig). Basisgrößen: Länge, Zeit. Abgeleitete Größen: Energie (kg · m² · s⁻²) und Geschwindigkeit (Länge/Zeit).") },
          ],
        },
        { // k3 güç
          vars: { W: { values: [12, 18, 24, 36] }, t: { values: [2, 3, 4, 5] }, a1: -3, a2: "W * 1000 / (60 * t)" },
          where: ["W * 1000 / (60 * t) >= 50", "W * 1000 / (60 * t) <= 200"],
          figure: (v, f) => {
            const s = f.svg(392, 200);
            s.add(f.rect(70, 14, 70, 30, "obj", 3), f.text(105, 29, FC(f, "motor", "motor", "Motor"), { size: 12 }), f.line(105, 44, 105, 120), f.rect(85, 120, 40, 36, "liq3"), f.text(105, 138, FC(f, "yük", "load", "Last"), { size: 12 }),
              f.arrow(160, 120, 160, 60, "acc", 9), f.ground(40, 200, 160));
            nots(s, f, 230, 70, ["W = " + f.n(v.W) + " kJ", "t = " + f.n(v.t) + " " + FC(f, "dk", "min", "Min.")]);
            return s;
          },
          text: X((w) => w("Bir vinç motoru, bir yükü kaldırırken {t} dakika boyunca çalışıyor ve bu sürede yük üzerinde toplam W = {W} kJ iş yapıyor (şekil). Güç, P = W / t bağıntısıyla tanımlanır.",
            "A crane motor runs for {t} minutes while lifting a load and does a total work of W = {W} kJ on the load in this time (figure). Power is defined by P = W / t.",
            "Ein Kranmotor läuft beim Heben einer Last {t} Minuten und verrichtet in dieser Zeit insgesamt die Arbeit W = {W} kJ an der Last (Abbildung). Die Leistung ist durch P = W / t definiert.")),
          parts: [
            { text: L3("Gücün SI birimi watt (W)'tır. W'ı kg, m ve s temel birimleriyle yazdığınızda s'nin üssü kaçtır? (W = J / s ve J = kg · m² · s⁻²)", "The SI unit of power is the watt (W). When you write the W in the base units kg, m and s, what is the exponent of s? (W = J / s and J = kg · m² · s⁻²)", "Die SI-Einheit der Leistung ist das Watt (W). Wie groß ist der Exponent von s, wenn du W in den Basiseinheiten kg, m und s schreibst? (W = J / s und J = kg · m² · s⁻²)"),
              solution: L3("W = J / s = kg · m² · s⁻³. Üs: {a1}.", "W = J / s = kg · m² · s⁻³. The exponent of s is {a1}.", "W = J / s = kg · m² · s⁻³. Der Exponent von s ist {a1}.") },
            { unit: U2("W"), decimals: 1, text: L3("Motorun ortalama gücünü watt cinsinden hesaplayınız.", "Calculate the average power of the motor in watts.", "Berechne die mittlere Leistung des Motors in Watt."),
              solution: L3("W = {W} kJ = {=W*1000:0} J; t = {t} dk = {=t*60:0} s; P = {=W*1000:0} / {=t*60:0} = {a2} W.", "W = {W} kJ = {=W*1000:0} J; t = {t} min = {=t*60:0} s; P = {=W*1000:0} / {=t*60:0} = {a2} W.", "W = {W} kJ = {=W*1000:0} J; t = {t} Min. = {=t*60:0} s; P = {=W*1000:0} / {=t*60:0} = {a2} W.") },
            { text: L3("Güç, ivme, kütle ve elektrik akımı şiddeti niceliklerini skaler ve vektörel olarak ayırınız; hangilerinin temel, hangilerinin türetilmiş nicelik olduğunu da yazınız.", "Sort power, acceleration, mass and electric current into scalar and vector quantities, and also state which are base and which are derived quantities.", "Ordne Leistung, Beschleunigung, Masse und elektrische Stromstärke in skalare und vektorielle Größen und gib an, welche Basisgrößen und welche abgeleitete Größen sind."),
              model: L3("Skaler: güç, kütle, elektrik akımı şiddeti. Vektörel: ivme (büyüklük ve yön gerekir). Temel nicelikler: kütle, elektrik akımı şiddeti. Türetilmiş nicelikler: güç (iş/zaman) ve ivme (hız değişimi/zaman).", "Scalar: power, mass, electric current. Vector: acceleration (magnitude and direction needed). Base quantities: mass, electric current. Derived quantities: power (work/time) and acceleration (change of velocity/time).", "Skalar: Leistung, Masse, elektrische Stromstärke. Vektor: Beschleunigung (Betrag und Richtung nötig). Basisgrößen: Masse, elektrische Stromstärke. Abgeleitete Größen: Leistung (Arbeit/Zeit) und Beschleunigung (Geschwindigkeitsänderung/Zeit).") },
          ],
        },
        { // k4 özkütle
          vars: { dd: { values: [2.7, 7.8, 8.9] }, V: { values: [10, 20, 30] }, m: "dd * V", a1: -3, a2: "dd * 1000" },
          figure: (v, f) => {
            const s = f.svg(392, 200);
            s.add(f.rect(70, 100, 56, 70, "liq"), f.polyline([[70, 30], [70, 170], [126, 170], [126, 30]]), f.line(70, 100, 126, 100, "thin"), f.circle(98, 156, 12, "obj"), f.arrow(98, 60, 98, 94, "ln", 7), f.text(98, 20, FC(f, "cisim batırılıyor", "object is immersed", "Körper wird eingetaucht"), { cls: "mut", size: 11 }));
            nots(s, f, 170, 70, ["m = " + f.n(v.m) + " g", FC(f, "su seviyesi " + v.V + " cm³ yükseldi", "water level rose by " + v.V + " cm³", "Wasserstand stieg um " + v.V + " cm³")]);
            return s;
          },
          text: X((w) => w("Bir öğrenci, kütlesi m = {m} g olan katı bir cismi su dolu dereceli bir silindire tamamen batırıyor; su seviyesi {V} cm³ yükseliyor (şekil). Özkütle, d = m / V bağıntısıyla tanımlanır.",
            "A student fully immerses a solid object of mass m = {m} g in a graduated cylinder containing water; the water level rises by {V} cm³ (figure). Density is defined by d = m / V.",
            "Ein Schüler taucht einen festen Körper der Masse m = {m} g vollständig in einen mit Wasser gefüllten Messzylinder; der Wasserstand steigt um {V} cm³ (Abbildung). Die Dichte ist durch d = m / V definiert.")),
          parts: [
            { text: L3("Özkütlenin SI birimi kg/m³'tür. Bu birimi kg ve m temel birimleriyle yazdığınızda m'nin üssü kaçtır?", "The SI unit of density is kg/m³. When you write this unit in the base units kg and m, what is the exponent of m?", "Die SI-Einheit der Dichte ist kg/m³. Wie groß ist der Exponent von m, wenn du diese Einheit in den Basiseinheiten kg und m schreibst?"),
              solution: L3("kg/m³ = kg · m⁻³. Üs: {a1}.", "kg/m³ = kg · m⁻³. The exponent of m is {a1}.", "kg/m³ = kg · m⁻³. Der Exponent von m ist {a1}.") },
            { unit: U2("kg/m³"), decimals: 0, text: L3("Cismin özkütlesini SI biriminde hesaplayınız.", "Calculate the density of the object in SI units.", "Berechne die Dichte des Körpers in SI-Einheiten."),
              solution: L3("m = {m} g = {=m/1000:4} kg; V = {V} cm³ = {=V/1000000:6} m³; d = {=m/1000:4} / {=V/1000000:6} = {a2} kg/m³.", "m = {m} g = {=m/1000:4} kg; V = {V} cm³ = {=V/1000000:6} m³; d = {=m/1000:4} / {=V/1000000:6} = {a2} kg/m³.", "m = {m} g = {=m/1000:4} kg; V = {V} cm³ = {=V/1000000:6} m³; d = {=m/1000:4} / {=V/1000000:6} = {a2} kg/m³.") },
            { text: L3("Özkütle, ağırlık, hacim ve zaman niceliklerini skaler ve vektörel olarak ayırınız; hangilerinin temel, hangilerinin türetilmiş nicelik olduğunu da yazınız.", "Sort density, weight, volume and time into scalar and vector quantities, and also state which are base and which are derived quantities.", "Ordne Dichte, Gewichtskraft, Volumen und Zeit in skalare und vektorielle Größen und gib an, welche Basisgrößen und welche abgeleitete Größen sind."),
              model: L3("Skaler: özkütle, hacim, zaman. Vektörel: ağırlık (kuvvettir; büyüklük ve yön gerekir). Temel nicelik: zaman. Türetilmiş nicelikler: özkütle (kütle/hacim), hacim (uzunluk³) ve ağırlık (kütle · yerçekimi ivmesi).", "Scalar: density, volume, time. Vector: weight (a force; magnitude and direction needed). Base quantity: time. Derived quantities: density (mass/volume), volume (length³) and weight (mass · gravitational acceleration).", "Skalar: Dichte, Volumen, Zeit. Vektor: Gewichtskraft (eine Kraft; Betrag und Richtung nötig). Basisgröße: Zeit. Abgeleitete Größen: Dichte (Masse/Volumen), Volumen (Länge³) und Gewichtskraft (Masse · Fallbeschleunigung).") },
          ],
        },
        { // k5 ivme
          vars: { vk: { values: [36, 54, 72, 108] }, t: { values: [5, 6, 10] }, a1: -2, a2: "vk / 3.6 / t" },
          figure: (v, f) => {
            const s = f.svg(392, 200);
            s.add(f.ground(20, 372, 130), arac(f, 30, 130, "v = 0"), arac(f, 270, 130, "v = " + f.n(v.vk) + " km/h"), f.dimH(86, 270, 80, "Δt = " + f.n(v.t) + " s", false, true), f.arrow(92, 108, 150, 108, "acc", 8), f.text(122, 96, FC(f, "hızlanıyor", "speeding up", "beschleunigt"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Duran bir otomobil, düz bir yolda sabit ivmeyle hızlanıp {t} s sonra v = {vk} km/h hıza ulaşıyor (şekil). İvme, a = Δv / Δt bağıntısıyla tanımlanır.",
            "A car at rest speeds up with constant acceleration along a straight road and reaches a velocity of v = {vk} km/h after {t} s (figure). Acceleration is defined by a = Δv / Δt.",
            "Ein ruhendes Auto beschleunigt auf einer geraden Straße mit konstanter Beschleunigung und erreicht nach {t} s die Geschwindigkeit v = {vk} km/h (Abbildung). Die Beschleunigung ist durch a = Δv / Δt definiert.")),
          parts: [
            { text: L3("İvmenin SI birimi m/s²'dir. Bu birimi m ve s temel birimleriyle yazdığınızda s'nin üssü kaçtır?", "The SI unit of acceleration is m/s². When you write this unit in the base units m and s, what is the exponent of s?", "Die SI-Einheit der Beschleunigung ist m/s². Wie groß ist der Exponent von s, wenn du diese Einheit in den Basiseinheiten m und s schreibst?"),
              solution: L3("(m/s) / s = m · s⁻². Üs: {a1}.", "(m/s) / s = m · s⁻². The exponent of s is {a1}.", "(m/s) / s = m · s⁻². Der Exponent von s ist {a1}.") },
            { unit: U2("m/s²"), decimals: 2, text: L3("Otomobilin ivmesinin büyüklüğünü m/s² cinsinden hesaplayınız.", "Calculate the magnitude of the car's acceleration in m/s².", "Berechne den Betrag der Beschleunigung des Autos in m/s²."),
              solution: L3("v = {vk} km/h = {=vk/3.6:1} m/s; a = Δv / Δt = {=vk/3.6:1} / {t} = {a2} m/s².", "v = {vk} km/h = {=vk/3.6:1} m/s; a = Δv / Δt = {=vk/3.6:1} / {t} = {a2} m/s².", "v = {vk} km/h = {=vk/3.6:1} m/s; a = Δv / Δt = {=vk/3.6:1} / {t} = {a2} m/s².") },
            { text: L3("İvme, sürat, momentum ve sıcaklık niceliklerini skaler ve vektörel olarak ayırınız; hangilerinin temel, hangilerinin türetilmiş nicelik olduğunu da yazınız.", "Sort acceleration, speed, momentum and temperature into scalar and vector quantities, and also state which are base and which are derived quantities.", "Ordne Beschleunigung, Geschwindigkeitsbetrag, Impuls und Temperatur in skalare und vektorielle Größen und gib an, welche Basisgrößen und welche abgeleitete Größen sind."),
              model: L3("Skaler: sürat, sıcaklık. Vektörel: ivme ve momentum (büyüklük ve yön gerekir). Temel nicelik: sıcaklık. Türetilmiş nicelikler: ivme, sürat ve momentum.", "Scalar: speed, temperature. Vector: acceleration and momentum (magnitude and direction needed). Base quantity: temperature. Derived quantities: acceleration, speed and momentum.", "Skalar: Geschwindigkeitsbetrag, Temperatur. Vektor: Beschleunigung und Impuls (Betrag und Richtung nötig). Basisgröße: Temperatur. Abgeleitete Größen: Beschleunigung, Geschwindigkeitsbetrag und Impuls.") },
          ],
        },
      ],
    });
  }
})();
