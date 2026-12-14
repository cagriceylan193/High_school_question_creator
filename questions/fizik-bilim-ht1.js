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
})();
