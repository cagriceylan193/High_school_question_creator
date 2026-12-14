// FİZİK · kutlecekim (12. sınıf) — açık uçlu kalıplar (#79, aile40-12; kütle çekim Maarif programında yok).
//   Kaçış hızı ve enerji (yazılı): Ay dönüş kapsülü, Mars örnek kapsülü, Ceres fırlatıcısı, Phobos'ta sıçrayan astronot, Europa su fıskiyesi;
//   Schwarzschild yarıçapı R = 2GM/c² (yazılı): Güneş, Dünya, nötron yıldızı, Sagittarius A*, insan.
// Gök cisimlerinin kütle ve yarıçapları gerçek değerlerdir. Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // kırık işareti (ölçeksiz uzunluk): düşey/yatay çizgi üzerinde iki eğik kısa çizgi
  // kesikli düşey çizgi y1 (alt) → y2 (üst), yk'de boşluk ve iki eğik çizgi
  const kirikV = (f, x, y1, y2, yk) => f.dashed(x, y1, x, yk + 5) + f.dashed(x, yk - 5, x, y2) + f.line(x - 7, yk + 6, x + 7, yk + 1) + f.line(x - 7, yk - 1, x + 7, yk - 6);
  // kesikli yatay çizgi x1 → x2, xk'de boşluk ve iki eğik çizgi
  const kirikH = (f, x1, x2, y, xk) => f.dashed(x1, y, xk - 5, y) + f.dashed(xk + 5, y, x2, y) + f.line(xk - 6, y + 7, xk - 1, y - 7) + f.line(xk + 1, y + 7, xk + 6, y - 7);
  const G_ET = ["(G = 6,67·10⁻¹¹ N·m²/kg²)", "(G = 6.67·10⁻¹¹ N·m²/kg²)", "(G = 6,67·10⁻¹¹ N·m²/kg²)"];
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];

  // ---------- fiz12-kutlecekim-kacis-enerji-acik: kaçış hızı √(2GM/R); kaçış enerjisi / en büyük yükseklik / sonsuzdaki sürat ----------
  { // aile kutlecekim-kacis-enerji
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const veri = (f, x, y, satirlar) => satirlar.map((t, i) => f.text(x, y + i * 17, t, { a: "start", halo: true, size: 12 })).join("");
    const figs = {
      1: (v, f) => { // Ay yüzeyi (kesit), iniş aracının kalkış basamağı
        const s = f.svg(340, 210), cx = 170, top = 140;
        s.add(f.path(`M0 ${(top + 420 - Math.sqrt(420 * 420 - cx * cx)).toFixed(1)} A420 420 0 0 1 340 ${(top + 420 - Math.sqrt(420 * 420 - cx * cx)).toFixed(1)} L340 ${210} L0 ${210} Z`, "obj"), f.circle(80, 170, 9, "ghost"), f.circle(250, 182, 6, "ghost"),
          f.line(cx - 18, top, cx - 10, top - 14), f.line(cx + 18, top, cx + 10, top - 14), f.rect(cx - 15, top - 26, 30, 14, "obj"),
          f.poly([[cx - 11, top - 26], [cx + 11, top - 26], [cx + 7, top - 42], [cx - 7, top - 42]], "obj"),
          f.arrow(cx, top - 46, cx, top - 92, "acc", 8), f.text(cx + 8, top - 82, "v_k = ?", { a: "start", halo: true, size: 12 }),
          f.text(cx + 22, top - 34, "m = " + f.n(v.m) + " kg", { a: "start", halo: true, size: 12 }),
          veri(f, 20, 22, [FC(f, "Ay", "Moon", "Mond"), "M = " + FC(f, "7,35", "7.35", "7,35") + "·10²² kg", "R = 1737 km"]));
        return s;
      },
      2: (v, f) => { // Mars (tamamı), radyal fırlatma; en yüksek nokta ölçeksiz (kırık)
        const s = f.svg(340, 220), cx = 90, cy = 160, R = 48;
        s.add(f.circle(cx, cy, R, "obj"), f.text(cx, cy + 4, "Mars", { cls: "mut", size: 12 }), f.rect(cx - 4, cy - R - 12, 8, 12, "obj", 2),
          kirikV(f, cx, cy - R - 14, 28, 62), f.dot(cx, 24, 3.5),
          f.arrow(cx + 14, cy - R - 6, cx + 14, cy - R - 42, "acc", 8), f.text(cx + 20, cy - R - 30, "v_0 = " + f.n(v.v0) + " km/s", { a: "start", halo: true, size: 12 }),
          f.dimV(cx - 18, 24, cy - R, "h = ?", true),
          veri(f, 196, 96, ["M = " + FC(f, "6,42", "6.42", "6,42") + "·10²³ kg", "R = 3390 km"]), f.text(196, 140, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // Ceres (tamamı), yüzeydeki fırlatıcıdan radyal dışa; çok uzakta v′
        const s = f.svg(340, 190), cx = 70, cy = 96, R = 46;
        s.add(f.circle(cx, cy, R, "obj"), f.text(cx, cy + 4, "Ceres", { cls: "mut", size: 12 }), f.line(cx + R - 2, cy - 6, cx + R + 14, cy - 6, "ln thick"),
          f.rect(cx + R + 16, cy - 11, 12, 10, "obj", 2), f.arrow(cx + R + 32, cy - 6, cx + R + 74, cy - 6, "acc", 8),
          f.text(cx + R + 18, cy - 24, "v_0 = " + f.n(v.v0) + " m/s", { a: "start", halo: true, size: 12 }),
          kirikH(f, cx + R + 78, 298, cy - 6, 236), f.rect(300, cy - 11, 12, 10, "obj", 2), f.arrow(314, cy - 6, 334, cy - 6, "acc", 7),
          f.text(318, cy - 24, "v′ = ?", { halo: true, size: 12 }), f.text(300, cy + 14, FC(f, "çok uzakta", "very far away", "sehr weit weg"), { cls: "mut", size: 11 }),
          veri(f, 20, 164, ["M = " + FC(f, "9,39", "9.39", "9,39") + "·10²⁰ kg   ,   R = 470 km"]));
        return s;
      },
      4: (v, f) => { // Phobos (küre kabulü), astronot düşey sıçrıyor; en yüksek nokta ölçeksiz
        const s = f.svg(340, 220), cx = 90, cy = 166, R = 44;
        s.add(f.circle(cx, cy, R, "obj"), f.circle(cx - 20, cy - 14, 7, "ghost"), f.text(cx + 4, cy + 22, "Phobos", { cls: "mut", size: 11 }), f.kisi(cx, cy - R, 26, 1),
          kirikV(f, cx, cy - R - 28, 28, 66), f.dot(cx, 24, 3.5),
          f.arrow(cx + 16, cy - R - 8, cx + 16, cy - R - 42, "acc", 8), f.text(cx + 22, cy - R - 30, "v_0 = " + f.n(v.v0) + " m/s", { a: "start", halo: true, size: 12 }),
          f.dimV(cx - 20, 24, cy - R, "h = ?", true),
          veri(f, 196, 100, ["M = " + FC(f, "1,07", "1.07", "1,07") + "·10¹⁶ kg", "R = " + FC(f, "11,3", "11.3", "11,3") + " km"]), f.text(196, 144, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // Europa yüzeyi (kesit, ölçekli: R = 1561 km ↔ 420 px), çatlaktan su fıskiyesi H
        const s = f.svg(340, 220), cx = 170, top = 180, k = 420 / 1561, Hp = v.H * k;
        s.add(f.path(`M0 ${(top + 420 - Math.sqrt(420 * 420 - cx * cx)).toFixed(1)} A420 420 0 0 1 340 ${(top + 420 - Math.sqrt(420 * 420 - cx * cx)).toFixed(1)} L340 ${220} L0 ${220} Z`, "obj"), f.line(cx - 6, top, cx, top + 10), f.line(cx, top + 10, cx + 6, top));
        for (const a of [-14, -7, 0, 7, 14]) { const t = (a * Math.PI) / 180; s.add(f.dashed(cx, top, cx + Hp * Math.tan(t) * 0.9, top - Hp * Math.cos(t))); }
        s.add(f.dimV(cx + 40, top - Hp, top, "H = " + f.n(v.H) + " km"), f.text(cx - 22, top - Hp / 2, "v_0 = ?", { a: "end", halo: true, size: 12 }),
          veri(f, 16, 24, ["Europa", "M = " + FC(f, "4,80", "4.80", "4,80") + "·10²² kg", "R = 1561 km"]),
          f.text(16, 78, FC(f, "(yükseklik ölçekli)", "(height to scale)", "(Höhe maßstäblich)"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
    };
    const VK = (birim, d, M, R, Rm) => [
      `Kaçışta cisim sonsuza (E<sub>p</sub> = 0) en az sıfır süratle ulaşır: ½·m·v<sub>k</sub>² − G·M·m/R = 0 ⇒ v<sub>k</sub> = √(2·G·M/R) = √(2·6,67·10⁻¹¹·${M[0]} / ${Rm[0]}) ≈ {ve:${d}} ${birim}.`,
      `To escape, the body reaches infinity (E<sub>p</sub> = 0) with at least zero speed: ½·m·v<sub>k</sub>² − G·M·m/R = 0 ⇒ v<sub>k</sub> = √(2·G·M/R) = √(2·6.67·10⁻¹¹·${M[1]} / ${Rm[1]}) ≈ {ve:${d}} ${birim}.`,
      `Beim Entweichen erreicht der Körper das Unendliche (E<sub>p</sub> = 0) mit mindestens der Geschwindigkeit null: ½·m·v<sub>k</sub>² − G·M·m/R = 0 ⇒ v<sub>k</sub> = √(2·G·M/R) = √(2·6,67·10⁻¹¹·${M[2]} / ${Rm[2]}) ≈ {ve:${d}} ${birim}.`];
    const QVK = (ad, birim) => [`${ad[0]} yüzeyindeki kaçış hızı (v<sub>k</sub>) kaç ${birim}'dir?`, `What is the escape speed (v<sub>k</sub>) at the surface of ${ad[1]}, in ${birim}?`, `Wie groß ist die Fluchtgeschwindigkeit (v<sub>k</sub>) an der Oberfläche von ${ad[2]} in ${birim}?`];
    QB.add({
      id: "fiz12-kutlecekim-kacis-enerji-acik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kutlecekim-kacis-enerji",
      type: "yazili",
      parts: [P("km/s", "ve", 2, QVK(["Ay'ın", "the Moon", "Mond"], "km/s"), ["v = √(2GM/R)", "v = √(2GM/R)", "v = √(2GM/R)"]),
        P("GJ", "E", 1, ["En küçük kinetik enerji kaç GJ'dür?", "What is the minimum kinetic energy, in GJ?", "Wie groß ist die kleinste kinetische Energie in GJ?"], ["E = GMm/R", "E = GMm/R", "E = GMm/R"])],
      scenarios: [
        { // k1: Ay — dönüş kapsülünün kaçması için gereken en küçük kinetik enerji (GJ)
          vars: { m: { values: [3000, 3500, 4000, 4500, 5000] }, ve: "sqrt(2 * 6.67 * 7.35 * pow(10, 11) / 1737000) / 1000", E: "6.67 * 7.35 * pow(10, 11) * m / 1737000 / pow(10, 9)" },
          figure: figs[1],
          text: X((w) => w("Ay'ın yüzeyinden kalkıp Ay'ın çekiminden tamamen kurtulacak (sonsuz uzaklığa gidebilecek) {m} kg kütleli bir dönüş kapsülü tasarlanıyor. Ay'ın kütlesi M = 7,35·10²² kg, yarıçapı R = 1737 km'dir. Ay'ın dönmesini ve Dünya'nın çekimini önemsemeyiniz; Ay'ın atmosferi yoktur. " + G_ET[0] + " " + SON[0],
            "A return capsule of mass {m} kg is being designed to lift off from the surface of the Moon and escape its gravity completely (reach infinite distance). The Moon has mass M = 7.35·10²² kg and radius R = 1737 km. Ignore the Moon's rotation and the Earth's gravity; the Moon has no atmosphere. " + G_ET[1] + " " + SON[1],
            "Eine Rückkehrkapsel der Masse {m} kg soll von der Mondoberfläche starten und der Anziehung des Mondes vollständig entkommen (unendlich weit fliegen). Der Mond hat die Masse M = 7,35·10²² kg und den Radius R = 1737 km. Vernachlässige die Drehung des Mondes und die Anziehung der Erde; der Mond hat keine Atmosphäre. " + G_ET[2] + " " + SON[2])),
          parts: [
            P("km/s", "ve", 2, QVK(["Ay'ın", "the Moon", "Mond"], "km/s"), VK("km/s", 2, ["7,35·10²²", "7.35·10²²", "7,35·10²²"], 0, ["1,737·10⁶", "1.737·10⁶", "1,737·10⁶"])),
            P("GJ", "E", 1, ["Kapsülün Ay'dan kaçabilmesi için yüzeyden ayrılırken sahip olması gereken en küçük kinetik enerji kaç GJ'dür? (1 GJ = 10⁹ J)", "What is the minimum kinetic energy, in GJ, the capsule must have when it leaves the surface in order to escape from the Moon? (1 GJ = 10⁹ J)", "Welche kinetische Energie in GJ muss die Kapsel beim Verlassen der Oberfläche mindestens haben, um dem Mond zu entkommen? (1 GJ = 10⁹ J)"],
              ["E<sub>k</sub> = ½·m·v<sub>k</sub>² = G·M·m/R = 6,67·10⁻¹¹·7,35·10²²·{m} / 1,737·10⁶ ≈ {E:1}·10⁹ J = {E:1} GJ.",
                "E<sub>k</sub> = ½·m·v<sub>k</sub>² = G·M·m/R = 6.67·10⁻¹¹·7.35·10²²·{m} / 1.737·10⁶ ≈ {E:1}·10⁹ J = {E:1} GJ.",
                "E<sub>k</sub> = ½·m·v<sub>k</sub>² = G·M·m/R = 6,67·10⁻¹¹·7,35·10²²·{m} / 1,737·10⁶ ≈ {E:1}·10⁹ J = {E:1} GJ."])],
        },
        { // k2: Mars — kaçış hızından küçük süratle radyal fırlatılan kapsülün çıkabileceği en büyük yükseklik (km)
          vars: { v0: { values: [2, 2.5, 3, 3.5, 4] }, ve: "sqrt(2 * 6.67 * 6.42 * pow(10, 12) / 3390000) / 1000", h: "3390 * v0 * v0 / (ve * ve - v0 * v0)" },
          figure: figs[2],
          text: X((w) => w("Mars yüzeyindeki bir araştırma istasyonundan bir örnek kapsülü, yüzeye dik doğrultuda yukarı fırlatılıyor; itici çok kısa sürede çalışıp duruyor ve kapsül yüzeyden v<sub>0</sub> = {v0} km/s süratle ayrılıyor. Mars'ın kütlesi M = 6,42·10²³ kg, yarıçapı R = 3390 km'dir. Atmosfer sürtünmesini ve Mars'ın dönmesini önemsemeyiniz. " + G_ET[0] + " " + SON[0],
            "From a research station on the surface of Mars, a sample capsule is launched straight up, perpendicular to the surface; the booster fires only very briefly and the capsule leaves the surface at v<sub>0</sub> = {v0} km/s. Mars has mass M = 6.42·10²³ kg and radius R = 3390 km. Ignore atmospheric drag and the rotation of Mars. " + G_ET[1] + " " + SON[1],
            "Von einer Forschungsstation auf der Marsoberfläche wird eine Probenkapsel senkrecht zur Oberfläche nach oben gestartet; der Antrieb arbeitet nur sehr kurz, und die Kapsel verlässt die Oberfläche mit v<sub>0</sub> = {v0} km/s. Der Mars hat die Masse M = 6,42·10²³ kg und den Radius R = 3390 km. Vernachlässige die Luftreibung und die Drehung des Mars. " + G_ET[2] + " " + SON[2])),
          parts: [
            P("km/s", "ve", 2, QVK(["Mars'ın", "Mars", "Mars"], "km/s"), VK("km/s", 2, ["6,42·10²³", "6.42·10²³", "6,42·10²³"], 0, ["3,39·10⁶", "3.39·10⁶", "3,39·10⁶"])),
            P("km", "h", 0, ["Kapsül Mars yüzeyinden en çok kaç km yükseğe çıkabilir?", "What is the greatest height, in km, the capsule can reach above the surface of Mars?", "Welche größte Höhe in km über der Marsoberfläche kann die Kapsel erreichen?"],
              ["v<sub>0</sub> < v<sub>k</sub> olduğundan kapsül geri düşer. Enerji korunumu: ½·m·v<sub>0</sub>² − G·M·m/R = −G·M·m/(R + h). G·M/R = v<sub>k</sub>²/2 yazılırsa R/(R + h) = 1 − v<sub>0</sub>²/v<sub>k</sub>² ⇒ h = R·v<sub>0</sub>² / (v<sub>k</sub>² − v<sub>0</sub>²) = 3390·{v0}² / ({ve:2}² − {v0}²) ≈ {h:0} km. (h, R ile karşılaştırılabilir olduğundan g sabit alınamaz.)",
                "Since v<sub>0</sub> < v<sub>k</sub>, the capsule falls back. Energy conservation: ½·m·v<sub>0</sub>² − G·M·m/R = −G·M·m/(R + h). With G·M/R = v<sub>k</sub>²/2: R/(R + h) = 1 − v<sub>0</sub>²/v<sub>k</sub>² ⇒ h = R·v<sub>0</sub>² / (v<sub>k</sub>² − v<sub>0</sub>²) = 3390·{v0}² / ({ve:2}² − {v0}²) ≈ {h:0} km. (h is comparable with R, so g cannot be taken as constant.)",
                "Wegen v<sub>0</sub> < v<sub>k</sub> fällt die Kapsel zurück. Energieerhaltung: ½·m·v<sub>0</sub>² − G·M·m/R = −G·M·m/(R + h). Mit G·M/R = v<sub>k</sub>²/2: R/(R + h) = 1 − v<sub>0</sub>²/v<sub>k</sub>² ⇒ h = R·v<sub>0</sub>² / (v<sub>k</sub>² − v<sub>0</sub>²) = 3390·{v0}² / ({ve:2}² − {v0}²) ≈ {h:0} km. (h ist mit R vergleichbar, daher darf g nicht als konstant angenommen werden.)"])],
        },
        { // k3: Ceres — kaçış hızından büyük süratle fırlatılan kapsülün çok uzaktaki sürati
          vars: { v0: { values: [600, 650, 700, 800, 900] }, ve: "sqrt(2 * 6.67 * 9.39 * pow(10, 9) / 470000)", vi: "sqrt(v0 * v0 - ve * ve)" },
          figure: figs[3],
          text: X((w) => w("Cüce gezegen Ceres'in yüzeyine konmuş bir sonda, topladığı örnekleri taşıyan küçük bir kapsülü elektromanyetik bir fırlatıcıyla yüzeye dik doğrultuda v<sub>0</sub> = {v0} m/s süratle uzaya fırlatıyor. Ceres'i kütlesi M = 9,39·10²⁰ kg, yarıçapı R = 470 km olan bir küre kabul ediniz; Ceres'in dönmesini ve Güneş'in çekimini önemsemeyiniz. " + G_ET[0] + " " + SON[0],
            "A probe that has landed on the dwarf planet Ceres uses an electromagnetic launcher to fire a small capsule with its samples into space, perpendicular to the surface, at v<sub>0</sub> = {v0} m/s. Treat Ceres as a sphere of mass M = 9.39·10²⁰ kg and radius R = 470 km; ignore the rotation of Ceres and the Sun's gravity. " + G_ET[1] + " " + SON[1],
            "Eine auf dem Zwergplaneten Ceres gelandete Sonde schießt mit einem elektromagnetischen Katapult eine kleine Kapsel mit Proben senkrecht zur Oberfläche mit v<sub>0</sub> = {v0} m/s ins All. Betrachte Ceres als Kugel mit der Masse M = 9,39·10²⁰ kg und dem Radius R = 470 km; vernachlässige die Drehung von Ceres und die Anziehung der Sonne. " + G_ET[2] + " " + SON[2])),
          parts: [
            P("m/s", "ve", 0, QVK(["Ceres'in", "Ceres", "Ceres"], "m/s"), VK("m/s", 0, ["9,39·10²⁰", "9.39·10²⁰", "9,39·10²⁰"], 0, ["4,7·10⁵", "4.7·10⁵", "4,7·10⁵"])),
            P("m/s", "vi", 0, ["Kapsül Ceres'ten çok uzaklaştığında (sonsuzda) sürati kaç m/s olur?", "What is the capsule's speed, in m/s, when it is very far from Ceres (at infinity)?", "Wie groß ist die Geschwindigkeit der Kapsel in m/s, wenn sie sehr weit von Ceres entfernt ist (im Unendlichen)?"],
              ["v<sub>0</sub> > v<sub>k</sub> olduğundan kapsül kaçar. Enerji korunumu: ½·m·v<sub>0</sub>² − G·M·m/R = ½·m·v′²; 2·G·M/R = v<sub>k</sub>² yazılırsa v′ = √(v<sub>0</sub>² − v<sub>k</sub>²) = √({v0}² − {ve:0}²) ≈ {vi:0} m/s.",
                "Since v<sub>0</sub> > v<sub>k</sub>, the capsule escapes. Energy conservation: ½·m·v<sub>0</sub>² − G·M·m/R = ½·m·v′²; with 2·G·M/R = v<sub>k</sub>², v′ = √(v<sub>0</sub>² − v<sub>k</sub>²) = √({v0}² − {ve:0}²) ≈ {vi:0} m/s.",
                "Wegen v<sub>0</sub> > v<sub>k</sub> entkommt die Kapsel. Energieerhaltung: ½·m·v<sub>0</sub>² − G·M·m/R = ½·m·v′²; mit 2·G·M/R = v<sub>k</sub>² folgt v′ = √(v<sub>0</sub>² − v<sub>k</sub>²) = √({v0}² − {ve:0}²) ≈ {vi:0} m/s."])],
        },
        { // k4: Phobos — astronotun sıçrayışı: kaçış hızı birkaç m/s; çıkabileceği en büyük yükseklik (m), g sabit değil
          vars: { v0: { values: [3, 4, 5, 6, 7] }, ve: "sqrt(2 * 6.67 * 1.07 * pow(10, 5) / 11300)", h: "11300 * v0 * v0 / (ve * ve - v0 * v0)" },
          figure: figs[4],
          text: X((w) => w("Mars'ın küçük uydusu Phobos'ta bir astronotun, yüzeyden dik doğrultuda yukarı v<sub>0</sub> = {v0} m/s süratle sıçradığını düşünelim (Dünya'da bu sürat ancak yaklaşık 1–2 m'lik bir sıçrama sağlar). Phobos'u kütlesi M = 1,07·10¹⁶ kg, yarıçapı R = 11,3 km olan bir küre kabul ediniz; Mars'ın çekimini ve Phobos'un dönmesini önemsemeyiniz. " + G_ET[0] + " " + SON[0],
            "Imagine an astronaut on Mars's small moon Phobos jumping straight up from the surface at v<sub>0</sub> = {v0} m/s (on Earth this speed gives a jump of only about 1–2 m). Treat Phobos as a sphere of mass M = 1.07·10¹⁶ kg and radius R = 11.3 km; ignore the gravity of Mars and the rotation of Phobos. " + G_ET[1] + " " + SON[1],
            "Stell dir vor, eine Astronautin springt auf dem kleinen Marsmond Phobos mit v<sub>0</sub> = {v0} m/s senkrecht nach oben (auf der Erde ergibt diese Geschwindigkeit nur einen Sprung von etwa 1–2 m). Betrachte Phobos als Kugel mit der Masse M = 1,07·10¹⁶ kg und dem Radius R = 11,3 km; vernachlässige die Anziehung des Mars und die Drehung von Phobos. " + G_ET[2] + " " + SON[2])),
          parts: [
            P("m/s", "ve", 1, QVK(["Phobos'un", "Phobos", "Phobos"], "m/s"), VK("m/s", 1, ["1,07·10¹⁶", "1.07·10¹⁶", "1,07·10¹⁶"], 0, ["1,13·10⁴", "1.13·10⁴", "1,13·10⁴"])),
            P("m", "h", 0, ["Astronot yüzeyden en çok kaç m yükseğe çıkar?", "What is the greatest height, in m, the astronaut reaches above the surface?", "Welche größte Höhe in m über der Oberfläche erreicht die Astronautin?"],
              ["v<sub>0</sub> < v<sub>k</sub> olduğundan astronot geri düşer. ½·v<sub>0</sub>² − G·M/R = −G·M/(R + h) ve 2·G·M/R = v<sub>k</sub>² ⇒ h = R·v<sub>0</sub>² / (v<sub>k</sub>² − v<sub>0</sub>²) = 11300·{v0}² / ({ve:2}² − {v0}²) ≈ {h:0} m. Yükseklik yarıçapla karşılaştırılabilir olduğundan g sabit alınamaz.",
                "Since v<sub>0</sub> < v<sub>k</sub>, the astronaut falls back. ½·v<sub>0</sub>² − G·M/R = −G·M/(R + h) and 2·G·M/R = v<sub>k</sub>² ⇒ h = R·v<sub>0</sub>² / (v<sub>k</sub>² − v<sub>0</sub>²) = 11300·{v0}² / ({ve:2}² − {v0}²) ≈ {h:0} m. The height is comparable with the radius, so g cannot be taken as constant.",
                "Wegen v<sub>0</sub> < v<sub>k</sub> fällt die Astronautin zurück. ½·v<sub>0</sub>² − G·M/R = −G·M/(R + h) und 2·G·M/R = v<sub>k</sub>² ⇒ h = R·v<sub>0</sub>² / (v<sub>k</sub>² − v<sub>0</sub>²) = 11300·{v0}² / ({ve:2}² − {v0}²) ≈ {h:0} m. Die Höhe ist mit dem Radius vergleichbar, daher darf g nicht als konstant angenommen werden."])],
        },
        { // k5: Europa — ters: fıskiyenin H yüksekliğe çıkması için sudan gereken en küçük çıkış sürati
          vars: { H: { values: [100, 150, 200, 250] }, ve: "sqrt(2 * 6.67 * 4.8 * pow(10, 11) / 1561000)", v0: "ve * sqrt(H / (1561 + H))" },
          figure: figs[5],
          text: X((w) => w("Hubble Uzay Teleskobu gözlemleri, Jüpiter'in uydusu Europa'nın buzlu kabuğundaki çatlaklardan su fışkırdığını ve fıskiyelerin yüzeyden {H} km kadar yükselebildiğini düşündürmektedir. Europa'nın kütlesi M = 4,80·10²² kg, yarıçapı R = 1561 km'dir; atmosferi yok sayılacak kadar incedir. Jüpiter'in çekimini ve Europa'nın dönmesini önemsemeyiniz. " + G_ET[0] + " " + SON[0],
            "Observations with the Hubble Space Telescope suggest that water erupts from cracks in the icy crust of Jupiter's moon Europa and that the plumes can rise about {H} km above the surface. Europa has mass M = 4.80·10²² kg and radius R = 1561 km; its atmosphere is thin enough to be ignored. Ignore Jupiter's gravity and Europa's rotation. " + G_ET[1] + " " + SON[1],
            "Beobachtungen mit dem Hubble-Weltraumteleskop deuten darauf hin, dass aus Rissen in der Eiskruste des Jupitermondes Europa Wasser austritt und die Fontänen etwa {H} km über die Oberfläche steigen können. Europa hat die Masse M = 4,80·10²² kg und den Radius R = 1561 km; seine Atmosphäre ist so dünn, dass sie vernachlässigt werden kann. Vernachlässige die Anziehung Jupiters und die Drehung Europas. " + G_ET[2] + " " + SON[2])),
          parts: [
            P("m/s", "ve", 0, QVK(["Europa'nın", "Europa", "Europa"], "m/s"), VK("m/s", 0, ["4,80·10²²", "4.80·10²²", "4,80·10²²"], 0, ["1,561·10⁶", "1.561·10⁶", "1,561·10⁶"])),
            P("m/s", "v0", 0, ["Su moleküllerinin çatlaktan dik doğrultuda çıkıp {H} km yüksekliğe ulaşabilmesi için çatlaktan en az kaç m/s süratle çıkmaları gerekir?", "What is the minimum speed, in m/s, with which water molecules must leave the crack vertically to reach a height of {H} km?", "Mit welcher Geschwindigkeit in m/s müssen Wassermoleküle den Riss senkrecht mindestens verlassen, um eine Höhe von {H} km zu erreichen?"],
              ["Tepede sürat sıfır: ½·v<sub>0</sub>² − G·M/R = −G·M/(R + H) ⇒ v<sub>0</sub>² = 2·G·M·H / (R·(R + H)) = v<sub>k</sub>²·H/(R + H) ⇒ v<sub>0</sub> = {ve:0}·√({H} / {=1561+H}) ≈ {v0:0} m/s.",
                "The speed at the top is zero: ½·v<sub>0</sub>² − G·M/R = −G·M/(R + H) ⇒ v<sub>0</sub>² = 2·G·M·H / (R·(R + H)) = v<sub>k</sub>²·H/(R + H) ⇒ v<sub>0</sub> = {ve:0}·√({H} / {=1561+H}) ≈ {v0:0} m/s.",
                "Oben ist die Geschwindigkeit null: ½·v<sub>0</sub>² − G·M/R = −G·M/(R + H) ⇒ v<sub>0</sub>² = 2·G·M·H / (R·(R + H)) = v<sub>k</sub>²·H/(R + H) ⇒ v<sub>0</sub> = {ve:0}·√({H} / {=1561+H}) ≈ {v0:0} m/s."])],
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-kara-delik-acik: kaçış hızı = c olan yarıçap R_s = 2GM/c²; başka kütle, yoğunluk, oran ----------
  { // aile kutlecekim-kara-delik
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const GC = ["(G = 6,67·10⁻¹¹ N·m²/kg², c = 3·10⁸ m/s)", "(G = 6.67·10⁻¹¹ N·m²/kg², c = 3·10⁸ m/s)", "(G = 6,67·10⁻¹¹ N·m²/kg², c = 3·10⁸ m/s)"];
    const TANIM = ["Bir cismin yüzeyindeki kaçış hızı ışık hızına eşit olacak kadar küçük bir yarıçapa sıkıştırılırsa ışık bile kaçamaz ve cisim kara delik olur; bu yarıçapa Schwarzschild yarıçapı (R<sub>s</sub>) denir. ",
      "If a body is squeezed into so small a radius that the escape speed at its surface equals the speed of light, not even light can escape and it becomes a black hole; this radius is called the Schwarzschild radius (R<sub>s</sub>). ",
      "Wird ein Körper auf einen so kleinen Radius zusammengedrückt, dass die Fluchtgeschwindigkeit an seiner Oberfläche gleich der Lichtgeschwindigkeit ist, kann nicht einmal Licht entkommen und er wird zu einem Schwarzen Loch; diesen Radius nennt man Schwarzschild-Radius (R<sub>s</sub>). "];
    const RS = (M, sonuc) => [
      `v<sub>k</sub> = √(2·G·M/R) = c ⇒ R<sub>s</sub> = 2·G·M/c² = 2·6,67·10⁻¹¹·${M[0]} / (3·10⁸)² ${sonuc[0]}`,
      `v<sub>k</sub> = √(2·G·M/R) = c ⇒ R<sub>s</sub> = 2·G·M/c² = 2·6.67·10⁻¹¹·${M[1]} / (3·10⁸)² ${sonuc[1]}`,
      `v<sub>k</sub> = √(2·G·M/R) = c ⇒ R<sub>s</sub> = 2·G·M/c² = 2·6,67·10⁻¹¹·${M[2]} / (3·10⁸)² ${sonuc[2]}`];
    const OLCEKSIZ = (f) => FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)");
    const kd = (f, x, y, r) => f.circle(x, y, r, "dot"); // kara delik: dolu disk
    const figs = {
      1: (v, f) => { // Güneş → sıkıştırılmış hâli; yanında n kat kütleli kara delik
        const s = f.svg(340, 190);
        s.add(f.gezegen(70, 88, 50, FC(f, "Güneş", "Sun", "Sonne"), { yildiz: true }), f.arrow(134, 88, 176, 88, "ln", 8),
          kd(f, 196, 88, 4), f.text(196, 66, "R_s = ?", { halo: true, size: 12 }), kd(f, 280, 88, 9), f.text(280, 62, "R_s' = ?", { halo: true, size: 12 }),
          f.text(280, 112, FC(f, "Güneş'in " + f.n(v.n) + " katı", f.n(v.n) + " × Sun", f.n(v.n) + " × Sonne"), { halo: true, size: 11, cls: "mut" }),
          f.text(70, 168, "M = " + FC(f, "1,99", "1.99", "1,99") + "·10³⁰ kg", { halo: true, size: 12 }), f.text(240, 168, OLCEKSIZ(f), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // Dünya ve merkezdeki (büyütülmüş) R_s küresi
        const s = f.svg(340, 200), cx = 100, cy = 96;
        s.add(f.circle(cx, cy, 66, "obj"), f.circle(cx - 20, cy - 18, 16, "ghost"), f.circle(cx + 24, cy + 20, 12, "ghost"), kd(f, cx, cy, 3),
          f.line(cx + 3, cy - 2, 200, 60, "thin"), f.text(206, 60, "R_s = ?", { a: "start", halo: true, size: 12 }),
          f.text(cx, cy + 82, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 12 }), f.text(206, 110, "M = " + FC(f, "5,97", "5.97", "5,97") + "·10²⁴ kg", { a: "start", halo: true, size: 12 }),
          f.text(206, 134, FC(f, "süper-Dünya: " + f.n(v.n) + " M_{Dünya}", "super-Earth: " + f.n(v.n) + " M_{Earth}", "Supererde: " + f.n(v.n) + " M_{Erde}"), { a: "start", halo: true, size: 12 }),
          f.text(206, 158, OLCEKSIZ(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // nötron yıldızı (yarıçap R) ve içinde aynı kütleli kara deliğin R_s küresi (kesikli)
        const s = f.svg(340, 200), cx = 100, cy = 100, R = 72;
        s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, 30, "ghost"), f.dot(cx, cy, 2.5), f.line(cx, cy, cx + R, cy, "thin"),
          f.text(cx + R + 6, cy + 4, "R = " + f.n(v.R) + " km", { a: "start", halo: true, size: 12 }), f.line(cx, cy, cx - 21, cy + 21, "thin"), f.text(cx - 40, cy + 40, "R_s = ?", { halo: true, size: 12 }),
          f.arrow(cx - 51, cy - 51, cx - 70, cy - 70, "acc", 7), f.text(36, 20, "v_k = ?", { a: "start", halo: true, size: 12 }),
          f.text(200, 36, FC(f, "nötron yıldızı", "neutron star", "Neutronenstern"), { a: "start", cls: "mut", size: 12 }),
          f.text(200, 58, "M = " + f.n(v.n) + " " + FC(f, "M_{Güneş}", "M_{Sun}", "M_{Sonne}"), { a: "start", halo: true, size: 12 }), f.text(200, 176, OLCEKSIZ(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // Sgr A*: kara delik + yığılma diski + yakın yıldızların yörüngeleri
        const s = f.svg(340, 200), cx = 150, cy = 100, el = [];
        for (let i = 0; i <= 48; i++) { const t = (i / 48) * 2 * Math.PI; el.push([cx + 62 * Math.cos(t), cy + 12 * Math.sin(t)]); }
        const yr = (a, b, rot) => { const p = []; for (let i = 0; i <= 48; i++) { const t = (i / 48) * 2 * Math.PI, x = a * Math.cos(t) + a * 0.7, y = b * Math.sin(t), c = Math.cos(rot), sn = Math.sin(rot); p.push([cx + x * c - y * sn, cy + x * sn + y * c]); } return f.polyline(p, "dash"); };
        s.add(yr(70, 36, 0.5), yr(56, 24, -0.9), f.polyline(el, "thin"), kd(f, cx, cy, 14), f.dot(cx + 116, cy + 60, 3), f.dot(cx + 8, cy - 58, 3),
          f.line(cx + 10, cy - 10, 250, 40, "thin"), f.text(330, 30, "R_s = " + f.n(v.Rs10) + "·10¹⁰ m", { a: "end", halo: true, size: 12 }),
          f.text(20, 176, "Sgr A*:  M = ?", { a: "start", halo: true, size: 12 }), f.text(256, 176, OLCEKSIZ(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // iki kara deliğin birleşmesi: sarmal yörünge → tek kara delik, kütle-çekim dalgaları
        const s = f.svg(340, 200), cx = 130, cy = 96, el = [];
        for (let i = 0; i <= 48; i++) { const t = (i / 48) * 2 * Math.PI; el.push([cx + 40 * Math.cos(t), cy + 14 * Math.sin(t)]); }
        s.add(f.polyline(el, "dash"), kd(f, cx - 40, cy, 11), kd(f, cx + 40, cy, 9),
          f.text(cx - 40, cy - 26, "m_1 = " + f.n(v.m1) + " M_⊙", { halo: true, size: 12 }), f.text(cx + 40, cy + 30, "m_2 = " + f.n(v.m2) + " M_⊙", { halo: true, size: 12 }),
          f.arrow(196, cy, 236, cy, "ln", 8), kd(f, 276, cy, 15), f.text(276, cy - 30, "R_s = ?", { halo: true, size: 12 }),
          f.path(`M 300 ${cy - 22} Q 312 ${cy} 300 ${cy + 22}`, "thin"), f.path(`M 310 ${cy - 30} Q 326 ${cy} 310 ${cy + 30}`, "thin"),
          f.text(170, 176, "Δm = " + f.n(v.dm) + " M_⊙ → " + FC(f, "kütle-çekim dalgası", "gravitational waves", "Gravitationswellen"), { halo: true, size: 11, cls: "mut" }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-kara-delik-acik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kutlecekim-kara-delik",
      type: "yazili",
      parts: [P("km", "Rk", 2, ["R<sub>s</sub> kaç km'dir?", "What is R<sub>s</sub>, in km?", "Wie groß ist R<sub>s</sub> in km?"], ["R = 2GM/c²", "R = 2GM/c²", "R = 2GM/c²"]),
        P("km", "Rn", 1, ["Yeni R<sub>s</sub> kaç km'dir?", "What is the new R<sub>s</sub>, in km?", "Wie groß ist das neue R<sub>s</sub> in km?"], ["R ∝ M", "R ∝ M", "R ∝ M"])],
      scenarios: [
        { // k1: Güneş — R_s (km); Güneş'in n katı kütleli yıldız kara deliği (doğru orantı)
          vars: { n: { values: [5, 8, 10, 12, 15, 20] }, Rk: "2 * 6.67 * 1.99 * pow(10, 19) / (9 * pow(10, 16)) / 1000", Rn: "n * Rk" },
          figure: figs[1],
          text: X((w) => w(TANIM[0] + "Kütlesi M = 1,99·10³⁰ kg olan Güneş'in, kütlesi değişmeden bu yarıçapa kadar sıkıştırıldığını düşünelim. " + GC[0] + " " + SON[0],
            TANIM[1] + "Imagine the Sun, of mass M = 1.99·10³⁰ kg, being squeezed down to this radius without any change in its mass. " + GC[1] + " " + SON[1],
            TANIM[2] + "Stell dir vor, die Sonne mit der Masse M = 1,99·10³⁰ kg würde ohne Massenänderung auf diesen Radius zusammengedrückt. " + GC[2] + " " + SON[2])),
          parts: [
            P("km", "Rk", 2, ["Güneş için R<sub>s</sub> kaç km'dir?", "What is R<sub>s</sub> for the Sun, in km?", "Wie groß ist R<sub>s</sub> der Sonne in km?"],
              RS(["1,99·10³⁰", "1.99·10³⁰", "1,99·10³⁰"], ["≈ {=Rk*1000:0} m ≈ {Rk:2} km. (Güneş'in bugünkü yarıçapı yaklaşık 696 000 km'dir.)", "≈ {=Rk*1000:0} m ≈ {Rk:2} km. (The Sun's present radius is about 696,000 km.)", "≈ {=Rk*1000:0} m ≈ {Rk:2} km. (Der heutige Sonnenradius beträgt etwa 696 000 km.)"])),
            P("km", "Rn", 1, ["Gözlenen bir yıldız kütleli kara deliğin kütlesi Güneş'inkinin {n} katıdır. Bu kara deliğin Schwarzschild yarıçapı kaç km'dir?", "An observed stellar-mass black hole has {n} times the mass of the Sun. What is its Schwarzschild radius, in km?", "Ein beobachtetes stellares Schwarzes Loch hat die {n}-fache Sonnenmasse. Wie groß ist sein Schwarzschild-Radius in km?"],
              ["R<sub>s</sub> = 2·G·M/c² kütleyle doğru orantılıdır: R<sub>s</sub>' = {n}·{Rk:2} ≈ {Rn:1} km.", "R<sub>s</sub> = 2·G·M/c² is proportional to the mass: R<sub>s</sub>' = {n}·{Rk:2} ≈ {Rn:1} km.", "R<sub>s</sub> = 2·G·M/c² ist proportional zur Masse: R<sub>s</sub>' = {n}·{Rk:2} ≈ {Rn:1} km."])],
        },
        { // k2: Dünya — R_s (mm); n kat kütleli süper-Dünya'nın R_s küresindeki ortalama yoğunluk (π = 3,14)
          vars: { n: { values: [2, 3, 4, 5, 6, 8] }, Rmm: "2 * 6.67 * 5.97 * pow(10, 13) / (9 * pow(10, 16)) * 1000", R2: "n * Rmm / 1000", V: "4 / 3 * 3.14 * pow(R2, 3)", rho: "n * 5.97 * pow(10, 24) / V / pow(10, 27)" },
          figure: figs[2],
          text: X((w) => w(TANIM[0] + "Kütlesi M = 5,97·10²⁴ kg olan Dünya'nın ve kütlesi Dünya'nınkinin {n} katı olan kayaç bir ötegezegenin (süper-Dünya), kütleleri değişmeden bu yarıçaplara kadar sıkıştırıldığını düşünelim. " + GC[0] + " " + SON[0],
            TANIM[1] + "Imagine the Earth, of mass M = 5.97·10²⁴ kg, and a rocky exoplanet with {n} times the Earth's mass (a super-Earth) each being squeezed down to this radius without any change in mass. " + GC[1] + " " + SON[1],
            TANIM[2] + "Stell dir vor, die Erde mit der Masse M = 5,97·10²⁴ kg und ein Gesteinsexoplanet mit der {n}-fachen Erdmasse (eine Supererde) würden jeweils ohne Massenänderung auf diesen Radius zusammengedrückt. " + GC[2] + " " + SON[2])),
          parts: [
            P("mm", "Rmm", 2, ["Dünya için R<sub>s</sub> kaç mm'dir?", "What is R<sub>s</sub> for the Earth, in mm?", "Wie groß ist R<sub>s</sub> der Erde in mm?"],
              RS(["5,97·10²⁴", "5.97·10²⁴", "5,97·10²⁴"], ["≈ {=Rmm/1000:5} m ≈ {Rmm:2} mm (bir bilye kadar).", "≈ {=Rmm/1000:5} m ≈ {Rmm:2} mm (about the size of a marble).", "≈ {=Rmm/1000:5} m ≈ {Rmm:2} mm (etwa so groß wie eine Murmel)."])),
            P("× 10²⁷ kg/m³", "rho", 2, ["Süper-Dünya'nın bütün kütlesi kendi R<sub>s</sub> yarıçaplı küresinde düzgün dağılsaydı ortalama yoğunluk kaç ·10²⁷ kg/m³ olurdu? (π = 3,14)", "If all of the super-Earth's mass were spread evenly through the sphere of its own radius R<sub>s</sub>, what would the average density be, in units of 10²⁷ kg/m³? (π = 3.14)", "Wäre die gesamte Masse der Supererde gleichmäßig in der Kugel mit ihrem eigenen Radius R<sub>s</sub> verteilt, wie groß wäre die mittlere Dichte in Einheiten von 10²⁷ kg/m³? (π = 3,14)"],
              ["R<sub>s</sub> kütleyle doğru orantılıdır: R<sub>s</sub>' = {n}·{Rmm:2} mm ≈ {=R2*1000:2} mm. V = (4/3)·π·R<sub>s</sub>'³ = (4/3)·3,14·({R2:4} m)³ ≈ {=V*pow(10,6):1}·10⁻⁶ m³; ρ = {n}·5,97·10²⁴ / ({=V*pow(10,6):1}·10⁻⁶) ≈ {rho:2}·10²⁷ kg/m³. (Kütle büyüdükçe R<sub>s</sub>³ daha hızlı büyüdüğünden yoğunluk 1/M² ile azalır.)",
                "R<sub>s</sub> is proportional to the mass: R<sub>s</sub>' = {n}·{Rmm:2} mm ≈ {=R2*1000:2} mm. V = (4/3)·π·R<sub>s</sub>'³ = (4/3)·3.14·({R2:4} m)³ ≈ {=V*pow(10,6):1}·10⁻⁶ m³; ρ = {n}·5.97·10²⁴ / ({=V*pow(10,6):1}·10⁻⁶) ≈ {rho:2}·10²⁷ kg/m³. (As the mass grows, R<sub>s</sub>³ grows faster, so the density falls as 1/M².)",
                "R<sub>s</sub> ist proportional zur Masse: R<sub>s</sub>' = {n}·{Rmm:2} mm ≈ {=R2*1000:2} mm. V = (4/3)·π·R<sub>s</sub>'³ = (4/3)·3,14·({R2:4} m)³ ≈ {=V*pow(10,6):1}·10⁻⁶ m³; ρ = {n}·5,97·10²⁴ / ({=V*pow(10,6):1}·10⁻⁶) ≈ {rho:2}·10²⁷ kg/m³. (Mit wachsender Masse wächst R<sub>s</sub>³ schneller, daher nimmt die Dichte mit 1/M² ab.)"])],
        },
        { // k3: nötron yıldızı — yüzeydeki kaçış hızı (·10⁸ m/s); kaçış hızı c olsun diye yarıçap kaç km'ye inmeli (v ∝ 1/√R ile oran)
          vars: { n: { values: [1.4, 1.6, 1.8, 2] }, R: { values: [10, 11, 12, 13] }, v8: "sqrt(2 * 6.67 * n * 1.99 * pow(10, 19) / (R * 1000)) / pow(10, 8)", Rk: "R * pow(v8 / 3, 2)" },
          figure: figs[3],
          text: X((w) => w(TANIM[0] + "Bir süpernova patlamasından geriye kalan bir nötron yıldızının kütlesi Güneş kütlesinin {n} katı (Güneş'in kütlesi 1,99·10³⁰ kg), yarıçapı ise R = {R} km'dir. " + GC[0] + " " + SON[0],
            TANIM[1] + "A neutron star left over from a supernova explosion has {n} times the mass of the Sun (the Sun's mass is 1.99·10³⁰ kg) and a radius of R = {R} km. " + GC[1] + " " + SON[1],
            TANIM[2] + "Ein Neutronenstern, der nach einer Supernova-Explosion übrig geblieben ist, hat die {n}-fache Sonnenmasse (Sonnenmasse 1,99·10³⁰ kg) und den Radius R = {R} km. " + GC[2] + " " + SON[2])),
          parts: [
            P("× 10⁸ m/s", "v8", 2, ["Nötron yıldızının yüzeyindeki kaçış hızı v<sub>k</sub> kaç ·10⁸ m/s'dir?", "What is the escape speed v<sub>k</sub> at the surface of the neutron star, in units of 10⁸ m/s?", "Wie groß ist die Fluchtgeschwindigkeit v<sub>k</sub> an der Oberfläche des Neutronensterns in Einheiten von 10⁸ m/s?"],
              ["v<sub>k</sub> = √(2·G·M/R) = √(2·6,67·10⁻¹¹·{n}·1,99·10³⁰ / ({R}·10³)) ≈ {v8:2}·10⁸ m/s; bu hız, ışık hızının yaklaşık yüzde {=v8/3*100:0} kadarıdır.",
                "v<sub>k</sub> = √(2·G·M/R) = √(2·6.67·10⁻¹¹·{n}·1.99·10³⁰ / ({R}·10³)) ≈ {v8:2}·10⁸ m/s; that is about {=v8/3*100:0}% of the speed of light.",
                "v<sub>k</sub> = √(2·G·M/R) = √(2·6,67·10⁻¹¹·{n}·1,99·10³⁰ / ({R}·10³)) ≈ {v8:2}·10⁸ m/s; das sind etwa {=v8/3*100:0} % der Lichtgeschwindigkeit."]),
            P("km", "Rk", 2, ["Kütlesi değişmeden yarıçapı kaç km'ye inerse yüzeydeki kaçış hızı ışık hızına eşit olur (yıldız kara deliğe dönüşür)?", "To what radius, in km, would the star have to shrink without losing mass for the escape speed at its surface to equal the speed of light (so that it becomes a black hole)?", "Auf welchen Radius in km müsste der Stern ohne Massenverlust schrumpfen, damit die Fluchtgeschwindigkeit an seiner Oberfläche gleich der Lichtgeschwindigkeit wird (er also zu einem Schwarzen Loch wird)?"],
              ["Kütle sabitken v<sub>k</sub>² ∝ 1/R olduğundan R<sub>s</sub> / R = (v<sub>k</sub> / c)²: R<sub>s</sub> = {R}·({v8:2} / 3)² ≈ {Rk:2} km.",
                "With the mass fixed, v<sub>k</sub>² ∝ 1/R, so R<sub>s</sub> / R = (v<sub>k</sub> / c)²: R<sub>s</sub> = {R}·({v8:2} / 3)² ≈ {Rk:2} km.",
                "Bei fester Masse gilt v<sub>k</sub>² ∝ 1/R, also R<sub>s</sub> / R = (v<sub>k</sub> / c)²: R<sub>s</sub> = {R}·({v8:2} / 3)² ≈ {Rk:2} km."])],
        },
        { // k4: Sgr A* — gözlenen R_s'den kütle (·10³⁶ kg) ve Güneş kütlesi cinsinden (milyon)
          vars: { Rs10: { values: [1.18, 1.2, 1.22, 1.25] }, Mx: "Rs10 * pow(10, 10) * 9 * pow(10, 16) / (2 * 6.67 * pow(10, -11)) / pow(10, 36)", Mg: "Mx * pow(10, 36) / (1.99 * pow(10, 30)) / pow(10, 6)" },
          figure: figs[4],
          text: X((w) => w(TANIM[0] + "Samanyolu'nun merkezindeki süper kütleli kara delik Sagittarius A*'nın çevresinde, Olay Ufku Teleskobu gözlemlerinden Schwarzschild yarıçapı R<sub>s</sub> = {Rs10}·10¹⁰ m olarak bulunmuştur. " + GC[0] + " " + SON[0],
            TANIM[1] + "From Event Horizon Telescope observations, the Schwarzschild radius of Sagittarius A*, the supermassive black hole at the centre of the Milky Way, has been found to be R<sub>s</sub> = {Rs10}·10¹⁰ m. " + GC[1] + " " + SON[1],
            TANIM[2] + "Aus Beobachtungen des Event Horizon Telescope wurde der Schwarzschild-Radius von Sagittarius A*, dem supermassereichen Schwarzen Loch im Zentrum der Milchstraße, zu R<sub>s</sub> = {Rs10}·10¹⁰ m bestimmt. " + GC[2] + " " + SON[2])),
          parts: [
            P("× 10³⁶ kg", "Mx", 2, ["Sagittarius A*'nın kütlesi kaç ·10³⁶ kg'dır?", "What is the mass of Sagittarius A*, in units of 10³⁶ kg?", "Wie groß ist die Masse von Sagittarius A* in Einheiten von 10³⁶ kg?"],
              ["R<sub>s</sub> = 2·G·M/c² ⇒ M = R<sub>s</sub>·c² / (2·G) = {Rs10}·10¹⁰·(3·10⁸)² / (2·6,67·10⁻¹¹) ≈ {Mx:2}·10³⁶ kg.",
                "R<sub>s</sub> = 2·G·M/c² ⇒ M = R<sub>s</sub>·c² / (2·G) = {Rs10}·10¹⁰·(3·10⁸)² / (2·6.67·10⁻¹¹) ≈ {Mx:2}·10³⁶ kg.",
                "R<sub>s</sub> = 2·G·M/c² ⇒ M = R<sub>s</sub>·c² / (2·G) = {Rs10}·10¹⁰·(3·10⁸)² / (2·6,67·10⁻¹¹) ≈ {Mx:2}·10³⁶ kg."]),
            P(L3("milyon", "million", "Millionen"), "Mg", 2, ["Bu kütle Güneş kütlesinin (1,99·10³⁰ kg) kaç milyon katıdır?", "How many million times the Sun's mass (1.99·10³⁰ kg) is this mass?", "Das Wievielmillionenfache der Sonnenmasse (1,99·10³⁰ kg) ist diese Masse?"],
              ["M / M<sub>Güneş</sub> = {Mx:2}·10³⁶ / (1,99·10³⁰) ≈ {Mg:2}·10⁶, yani yaklaşık {Mg:2} milyon Güneş kütlesi.",
                "M / M<sub>Sun</sub> = {Mx:2}·10³⁶ / (1.99·10³⁰) ≈ {Mg:2}·10⁶, i.e. about {Mg:2} million solar masses.",
                "M / M<sub>Sonne</sub> = {Mx:2}·10³⁶ / (1,99·10³⁰) ≈ {Mg:2}·10⁶, also etwa {Mg:2} Millionen Sonnenmassen."])],
        },
        { // k5: iki kara deliğin birleşmesi — son R_s / büyük olanın R_s'si (oran); kütle-çekim dalgasıyla yayılan enerji (E = Δm·c²)
          vars: { m1: { values: [30, 32, 36, 39] }, m2: { values: [22, 25, 28, 29] }, dm: { values: [2, 2.5, 3, 3.5] }, q: "(m1 + m2 - dm) / m1", E47: "dm * 1.99 * 9 / 10" },
          where: ["m2 < m1"],
          figure: figs[5],
          text: X((w) => w(TANIM[0] + "Birbirinin çevresinde sarmal çizerek yaklaşan, kütleleri m<sub>1</sub> = {m1} M<sub>⊙</sub> ve m<sub>2</sub> = {m2} M<sub>⊙</sub> olan iki kara delik birleşip tek bir kara delik oluşturuyor. Birleşme sırasında Δm = {dm} M<sub>⊙</sub> kadar kütle, kütle-çekim dalgası olarak enerjiye dönüşüp uzaya yayılıyor. (M<sub>⊙</sub>: Güneş kütlesi, 1,99·10³⁰ kg) " + GC[0] + " " + SON[0],
            TANIM[1] + "Two black holes of masses m<sub>1</sub> = {m1} M<sub>⊙</sub> and m<sub>2</sub> = {m2} M<sub>⊙</sub> spiral in towards each other and merge into a single black hole. During the merger a mass of Δm = {dm} M<sub>⊙</sub> is turned into energy and radiated into space as gravitational waves. (M<sub>⊙</sub>: solar mass, 1.99·10³⁰ kg) " + GC[1] + " " + SON[1],
            TANIM[2] + "Zwei Schwarze Löcher mit den Massen m<sub>1</sub> = {m1} M<sub>⊙</sub> und m<sub>2</sub> = {m2} M<sub>⊙</sub> nähern sich spiralförmig und verschmelzen zu einem einzigen Schwarzen Loch. Dabei wird die Masse Δm = {dm} M<sub>⊙</sub> in Energie umgewandelt und als Gravitationswellen abgestrahlt. (M<sub>⊙</sub>: Sonnenmasse, 1,99·10³⁰ kg) " + GC[2] + " " + SON[2])),
          parts: [
            P("", "q", 2, ["Birleşmeden sonra oluşan kara deliğin R<sub>s</sub> yarıçapı, birleşmeden önceki büyük kara deliğin R<sub>s</sub> yarıçapının kaç katıdır?", "How many times the radius R<sub>s</sub> of the larger black hole before the merger is the radius R<sub>s</sub> of the final black hole?", "Das Wievielfache des Radius R<sub>s</sub> des größeren Schwarzen Lochs vor der Verschmelzung ist der Radius R<sub>s</sub> des entstandenen Schwarzen Lochs?"],
              ["Son kütle M = {m1} + {m2} − {dm} = {=m1+m2-dm:1} M<sub>⊙</sub>. R<sub>s</sub> = 2·G·M/c² kütleyle doğru orantılı olduğundan R<sub>s,son</sub> / R<sub>s,1</sub> = M / m<sub>1</sub> = {=m1+m2-dm:1} / {m1} ≈ {q:2}.",
                "Final mass M = {m1} + {m2} − {dm} = {=m1+m2-dm:1} M<sub>⊙</sub>. Since R<sub>s</sub> = 2·G·M/c² is proportional to the mass, R<sub>s,final</sub> / R<sub>s,1</sub> = M / m<sub>1</sub> = {=m1+m2-dm:1} / {m1} ≈ {q:2}.",
                "Endmasse M = {m1} + {m2} − {dm} = {=m1+m2-dm:1} M<sub>⊙</sub>. Da R<sub>s</sub> = 2·G·M/c² proportional zur Masse ist, gilt R<sub>s,End</sub> / R<sub>s,1</sub> = M / m<sub>1</sub> = {=m1+m2-dm:1} / {m1} ≈ {q:2}."]),
            P("× 10⁴⁷ J", "E47", 2, ["Kütle-çekim dalgası olarak yayılan enerji kaç ·10⁴⁷ J'dür?", "How much energy is radiated as gravitational waves, in units of 10⁴⁷ J?", "Wie viel Energie wird als Gravitationswellen abgestrahlt, in Einheiten von 10⁴⁷ J?"],
              ["E = Δm·c² = {dm}·1,99·10³⁰·(3·10⁸)² ≈ {E47:2}·10⁴⁷ J.", "E = Δm·c² = {dm}·1.99·10³⁰·(3·10⁸)² ≈ {E47:2}·10⁴⁷ J.", "E = Δm·c² = {dm}·1,99·10³⁰·(3·10⁸)² ≈ {E47:2}·10⁴⁷ J."])],
        },
      ],
    });
  }
})();
