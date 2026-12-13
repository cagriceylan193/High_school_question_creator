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
        s.add(f.circle(cx, top + 420, 420, "obj"), f.circle(80, 170, 9, "ghost"), f.circle(250, 182, 6, "ghost"),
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
        s.add(f.circle(cx, top + 420, 420, "obj"), f.line(cx - 6, top, cx, top + 10), f.line(cx, top + 10, cx + 6, top));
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
          f.text(200, 36, FC(f, "nötron yıldızı", "neutron star", "Neutronenstern"), { a: "start", cls: "mut", size: 12 }),
          f.text(200, 58, "M = " + f.n(v.n) + " " + FC(f, "M_{Güneş}", "M_{Sun}", "M_{Sonne}"), { a: "start", halo: true, size: 12 }), f.text(200, 176, OLCEKSIZ(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // Sgr A*: kara delik + yığılma diski + yakın yıldızların yörüngeleri
        const s = f.svg(340, 200), cx = 150, cy = 100, el = [];
        for (let i = 0; i <= 48; i++) { const t = (i / 48) * 2 * Math.PI; el.push([cx + 62 * Math.cos(t), cy + 12 * Math.sin(t)]); }
        const yr = (a, b, rot) => { const p = []; for (let i = 0; i <= 48; i++) { const t = (i / 48) * 2 * Math.PI, x = a * Math.cos(t) + a * 0.7, y = b * Math.sin(t), c = Math.cos(rot), sn = Math.sin(rot); p.push([cx + x * c - y * sn, cy + x * sn + y * c]); } return f.polyline(p, "dash"); };
        s.add(yr(70, 36, 0.5), yr(56, 24, -0.9), f.polyline(el, "thin"), kd(f, cx, cy, 14), f.dot(cx + 116, cy + 60, 3), f.dot(cx + 8, cy - 58, 3),
          f.line(cx + 10, cy - 10, 250, 40, "thin"), f.text(256, 40, "R_s = ?", { a: "start", halo: true, size: 12 }),
          f.text(20, 176, "Sgr A*:  M = " + f.n(v.Mx) + "·10³⁶ kg", { a: "start", halo: true, size: 12 }), f.text(256, 176, OLCEKSIZ(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // insan ve büyütülmüş R_s küresi (büyütme kutusu)
        const s = f.svg(340, 210);
        s.add(f.kisi(70, 190, 130, 1), f.text(70, 204, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }), f.dot(70, 120, 2.5),
          f.line(72, 118, 194, 62, "thin"), f.line(72, 122, 194, 160, "thin"), f.circle(250, 110, 56, "ghost"), kd(f, 250, 110, 4),
          f.text(250, 92, "R_s = ?", { halo: true, size: 12 }), f.text(250, 186, FC(f, "çok büyütülmüş, ölçeksiz", "hugely magnified, not to scale", "stark vergrößert, nicht maßstäblich"), { cls: "mut", size: 11, halo: true }));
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
        { // k3: nötron yıldızı — R_s (km); yıldız yarıçapı R_s'nin kaç katı (sıkılık oranı)
          vars: { n: { values: [1.4, 1.6, 1.8, 2] }, R: { values: [10, 11, 12, 13] }, Rk: "n * 2 * 6.67 * 1.99 * pow(10, 19) / (9 * pow(10, 16)) / 1000", q: "R / Rk" },
          figure: figs[3],
          text: X((w) => w(TANIM[0] + "Bir süpernova patlamasından geriye kalan bir nötron yıldızının kütlesi Güneş kütlesinin {n} katı (Güneş'in kütlesi 1,99·10³⁰ kg), yarıçapı ise R = {R} km'dir. " + GC[0] + " " + SON[0],
            TANIM[1] + "A neutron star left over from a supernova explosion has {n} times the mass of the Sun (the Sun's mass is 1.99·10³⁰ kg) and a radius of R = {R} km. " + GC[1] + " " + SON[1],
            TANIM[2] + "Ein Neutronenstern, der nach einer Supernova-Explosion übrig geblieben ist, hat die {n}-fache Sonnenmasse (Sonnenmasse 1,99·10³⁰ kg) und den Radius R = {R} km. " + GC[2] + " " + SON[2])),
          parts: [
            P("km", "Rk", 2, ["Aynı kütleli bir kara deliğin R<sub>s</sub> yarıçapı kaç km'dir?", "What is the radius R<sub>s</sub> of a black hole with the same mass, in km?", "Wie groß ist der Radius R<sub>s</sub> eines Schwarzen Lochs gleicher Masse in km?"],
              RS(["({n}·1,99·10³⁰)", "({n}·1.99·10³⁰)", "({n}·1,99·10³⁰)"], ["≈ {=Rk*1000:0} m ≈ {Rk:2} km.", "≈ {=Rk*1000:0} m ≈ {Rk:2} km.", "≈ {=Rk*1000:0} m ≈ {Rk:2} km."])),
            P("", "q", 2, ["Nötron yıldızının yarıçapı R, bu R<sub>s</sub> yarıçapının kaç katıdır?", "How many times R<sub>s</sub> is the neutron star's radius R?", "Das Wievielfache von R<sub>s</sub> ist der Radius R des Neutronensterns?"],
              ["R / R<sub>s</sub> = {R} / {Rk:2} ≈ {q:2}. Yarıçap R<sub>s</sub>'nin birkaç katı kadar olduğundan nötron yıldızı kara delik olmaya çok yakın, son derece yoğun bir cisimdir.",
                "R / R<sub>s</sub> = {R} / {Rk:2} ≈ {q:2}. Its radius is only a few times R<sub>s</sub>, so a neutron star is an extremely dense object, very close to being a black hole.",
                "R / R<sub>s</sub> = {R} / {Rk:2} ≈ {q:2}. Der Radius ist nur wenige Male so groß wie R<sub>s</sub>; ein Neutronenstern ist also extrem dicht und einem Schwarzen Loch sehr nahe."])],
        },
        { // k4: Samanyolu merkezindeki Sgr A* — R_s (milyon km); ortalama yoğunluk (dev kara delik seyrek)
          vars: { Mx: { values: [8, 8.2, 8.4, 8.6] }, Rs10: "2 * 6.67 * Mx * pow(10, 25) / (9 * pow(10, 16)) / pow(10, 10)", Rk: "10 * Rs10", V: "4 / 3 * 3.14 * pow(Rs10, 3)", rho: "Mx * 10 / V" },
          figure: figs[4],
          text: X((w) => w(TANIM[0] + "Samanyolu'nun merkezindeki süper kütleli kara delik Sagittarius A*'nın kütlesi, çevresinde dolanan yıldızların yörüngelerinden M = {Mx}·10³⁶ kg olarak hesaplanmıştır. " + GC[0] + " " + SON[0],
            TANIM[1] + "From the orbits of the stars moving around it, the mass of Sagittarius A*, the supermassive black hole at the centre of the Milky Way, has been calculated as M = {Mx}·10³⁶ kg. " + GC[1] + " " + SON[1],
            TANIM[2] + "Aus den Bahnen der Sterne, die es umkreisen, wurde die Masse von Sagittarius A*, dem supermassereichen Schwarzen Loch im Zentrum der Milchstraße, zu M = {Mx}·10³⁶ kg berechnet. " + GC[2] + " " + SON[2])),
          parts: [
            P(L3("milyon km", "million km", "Millionen km"), "Rk", 1, ["Sagittarius A*'nın R<sub>s</sub> yarıçapı kaç milyon km'dir?", "What is the radius R<sub>s</sub> of Sagittarius A*, in million km?", "Wie groß ist der Radius R<sub>s</sub> von Sagittarius A* in Millionen km?"],
              RS(["{Mx}·10³⁶", "{Mx}·10³⁶", "{Mx}·10³⁶"], ["≈ {Rs10:3}·10¹⁰ m ≈ {Rk:1} milyon km (Merkür'ün Güneş'e uzaklığının yaklaşık beşte biri).", "≈ {Rs10:3}·10¹⁰ m ≈ {Rk:1} million km (about one fifth of Mercury's distance from the Sun).", "≈ {Rs10:3}·10¹⁰ m ≈ {Rk:1} Millionen km (etwa ein Fünftel des Abstands Merkur–Sonne)."])),
            P("× 10⁵ kg/m³", "rho", 1, ["Kütlenin R<sub>s</sub> yarıçaplı kürede düzgün dağıldığı kabul edilirse ortalama yoğunluk kaç ·10⁵ kg/m³ olur? (π = 3,14)", "If the mass is taken to be spread evenly through the sphere of radius R<sub>s</sub>, what is the average density, in units of 10⁵ kg/m³? (π = 3.14)", "Nimmt man an, dass die Masse gleichmäßig in der Kugel mit dem Radius R<sub>s</sub> verteilt ist, wie groß ist die mittlere Dichte in Einheiten von 10⁵ kg/m³? (π = 3,14)"],
              ["V = (4/3)·π·R<sub>s</sub>³ = (4/3)·3,14·({Rs10:3}·10¹⁰)³ ≈ {V:2}·10³⁰ m³; ρ = M / V = {Mx}·10³⁶ / ({V:2}·10³⁰) ≈ {rho:1}·10⁵ kg/m³. Bu, suyun yoğunluğunun yalnızca {=rho*100:0} katı kadardır; R<sub>s</sub> kütleyle, hacim kütlenin küpüyle büyüdüğü için dev kara deliklerin ortalama yoğunluğu küçüktür.",
                "V = (4/3)·π·R<sub>s</sub>³ = (4/3)·3.14·({Rs10:3}·10¹⁰)³ ≈ {V:2}·10³⁰ m³; ρ = M / V = {Mx}·10³⁶ / ({V:2}·10³⁰) ≈ {rho:1}·10⁵ kg/m³. That is only about {=rho*100:0} times the density of water; since R<sub>s</sub> grows with the mass and the volume with its cube, giant black holes have a low average density.",
                "V = (4/3)·π·R<sub>s</sub>³ = (4/3)·3,14·({Rs10:3}·10¹⁰)³ ≈ {V:2}·10³⁰ m³; ρ = M / V = {Mx}·10³⁶ / ({V:2}·10³⁰) ≈ {rho:1}·10⁵ kg/m³. Das ist nur etwa das {=rho*100:0}-Fache der Dichte von Wasser; da R<sub>s</sub> mit der Masse, das Volumen aber mit deren Kubus wächst, haben riesige Schwarze Löcher eine kleine mittlere Dichte."])],
        },
        { // k5: insan — R_s (·10⁻²⁵ m); proton yarıçapıyla karşılaştırma (oran)
          vars: { m: { values: [50, 55, 60, 65, 70, 75, 80, 90] }, R25: "2 * 6.67 * m / 9 / pow(10, 27) * pow(10, 25)", q9: "0.84 * pow(10, -15) / (R25 * pow(10, -25)) / pow(10, 9)" },
          figure: figs[5],
          text: X((w) => w(TANIM[0] + "Kütlesi {m} kg olan bir insanın, kütlesi değişmeden bir kara delik olacak kadar sıkıştırıldığını hayal edelim. " + GC[0] + " " + SON[0],
            TANIM[1] + "Imagine a person of mass {m} kg being squeezed, without any change in mass, until they become a black hole. " + GC[1] + " " + SON[1],
            TANIM[2] + "Stell dir vor, ein Mensch der Masse {m} kg würde ohne Massenänderung so stark zusammengedrückt, dass er zu einem Schwarzen Loch wird. " + GC[2] + " " + SON[2])),
          parts: [
            P("× 10⁻²⁵ m", "R25", 2, ["Bu insan için R<sub>s</sub> kaç ·10⁻²⁵ m'dir?", "What is R<sub>s</sub> for this person, in units of 10⁻²⁵ m?", "Wie groß ist R<sub>s</sub> für diesen Menschen in Einheiten von 10⁻²⁵ m?"],
              RS(["{m}", "{m}", "{m}"], ["≈ {R25:2}·10⁻²⁵ m.", "≈ {R25:2}·10⁻²⁵ m.", "≈ {R25:2}·10⁻²⁵ m."])),
            P("× 10⁹", "q9", 2, ["Bir protonun yarıçapı yaklaşık 0,84·10⁻¹⁵ m'dir. Proton yarıçapı bu R<sub>s</sub> yarıçapının kaç katıdır? (Cevabı 10⁹ biriminde yazınız.)", "The radius of a proton is about 0.84·10⁻¹⁵ m. How many times this R<sub>s</sub> is the proton radius? (Give the answer in units of 10⁹.)", "Der Radius eines Protons beträgt etwa 0,84·10⁻¹⁵ m. Das Wievielfache dieses R<sub>s</sub> ist der Protonenradius? (Gib die Antwort in Einheiten von 10⁹ an.)"],
              ["r<sub>p</sub> / R<sub>s</sub> = 0,84·10⁻¹⁵ / ({R25:2}·10⁻²⁵) ≈ {q9:2}·10⁹. Bir insanın kara delik olması için bir protondan milyarlarca kez küçük bir küreye sıkışması gerekir.",
                "r<sub>p</sub> / R<sub>s</sub> = 0.84·10⁻¹⁵ / ({R25:2}·10⁻²⁵) ≈ {q9:2}·10⁹. To become a black hole a person would have to be squeezed into a sphere billions of times smaller than a proton.",
                "r<sub>p</sub> / R<sub>s</sub> = 0,84·10⁻¹⁵ / ({R25:2}·10⁻²⁵) ≈ {q9:2}·10⁹. Um ein Schwarzes Loch zu werden, müsste ein Mensch in eine Kugel gepresst werden, die milliardenfach kleiner ist als ein Proton."])],
        },
      ],
    });
  }
})();
