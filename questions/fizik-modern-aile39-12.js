// FİZİK · modern (12. sınıf) — çoktan seçmeli kalıplar (#74, aile39-12).
//   Fotosel akımı (ışık gücü + dalga boyu → foton sayısı → kuantum verimiyle fotoakım ya da tersi),
//   güneş paneli (ışınım × alan × verim → elektrik gücü → enerji / süre / alan / akım),
//   LED bant aralığı (E_g → foton enerjisi / dalga boyu → foton sayısı, ışık gücü, verim).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile39-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  // yüzde değeri (tr: %70, en: 70%, de: 70 %)
  const yz = (f, n) => FC(f, "%" + f.$(n), f.$(n) + "%", f.$(n) + " %");
  // sola hizalı, halo'lu satırlar
  const lejant = (f, s, x, y0, satir, dy = 20, size = 13) => satir.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true, size })));
  const HC = X((w) => w("h·c = 1240 eV·nm, e = 1,6·10⁻¹⁹ C, 1 eV = 1,6·10⁻¹⁹ J", "h·c = 1240 eV·nm, e = 1.6·10⁻¹⁹ C, 1 eV = 1.6·10⁻¹⁹ J", "h·c = 1240 eV·nm, e = 1,6·10⁻¹⁹ C, 1 eV = 1,6·10⁻¹⁹ J"));

  // ---- ortak sahne parçaları (yalnız figures.js temel parçalarından) ----
  // ışık oku: dalgalı gövde + ok ucu
  const isik = (f, x1, y1, x2, y2, cls = "acc") => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    for (let t = 5; t <= L - 12; t += 5) { const k = (t / 5) % 2 ? 2.5 : -2.5; d += ` L ${(x1 + ux * t - uy * k).toFixed(1)} ${(y1 + uy * t + ux * k).toFixed(1)}`; }
    return f.path(d, cls) + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, cls, 7);
  };
  // güneş: dolu daire + ışın çizgileri
  const gunes = (f, x, y, R = 14) => {
    let g = f.circle(x, y, R, "lamp");
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g += f.line(x + (R + 3) * Math.cos(a), y + (R + 3) * Math.sin(a), x + (R + 9) * Math.cos(a), y + (R + 9) * Math.sin(a), "thin"); }
    return g;
  };
  // LED (yandan): kubbe ucu (x, y − 30), taban y; bacaklar aşağı (ayak boyu b). yon = −1: ters (kubbe aşağı)
  const led = (f, x, y, b = 22, yon = 1, cls = "obj") => {
    const k = -yon;
    return f.path(`M ${x - 10} ${y} L ${x - 10} ${y + k * 16} Q ${x - 10} ${y + k * 30} ${x} ${y + k * 30} Q ${x + 10} ${y + k * 30} ${x + 10} ${y + k * 16} L ${x + 10} ${y} Z`, cls) +
      f.rect(x - 13, yon > 0 ? y : y - 4, 26, 4, "obj", 1) + f.line(x - 5, y + yon * 4, x - 5, y + yon * (4 + b)) + f.line(x + 5, y + yon * 4, x + 5, y + yon * (4 + b * 0.8));
  };
  // güneş paneli (önden, ızgaralı): sol üst (x, y), w × h, c sütun, r satır
  const panel = (f, x, y, w, h, c = 4, r = 2) => {
    let g = f.rect(x, y, w, h, "thead") + f.rect(x, y, w, h, "ln");
    for (let i = 1; i < c; i++) g += f.line(x + (w * i) / c, y, x + (w * i) / c, y + h, "thin");
    for (let j = 1; j < r; j++) g += f.line(x, y + (h * j) / r, x + w, y + (h * j) / r, "thin");
    return g;
  };

  // ---------- fiz12-modern-fotosel-akim-zor: (1) ışık gücü + dalga boyu → saniyedeki foton sayısı, (2) kuantum verimi → fotoakım (ya da tersi) ----------
  { // aile modern-fotosel-akim
    const figs = {
      1: (v, f) => { // otomatik kapı: kasanın bir yanında IR LED, karşı yanda fotodiyot; ışın kapı aralığından geçiyor
        const s = f.svg(340, 214), yb = 186, yi = 140;
        s.add(f.rect(36, 18, 268, 14, "obj"), f.rect(36, 32, 14, yb - 32, "obj"), f.rect(290, 32, 14, yb - 32, "obj"),
          f.rect(54, 36, 44, yb - 36, "ghost"), f.rect(242, 36, 44, yb - 36, "ghost"), f.ground(20, 320, yb),
          f.arrow(98, 48, 70, 48, "ln", 6), f.arrow(242, 48, 270, 48, "ln", 6));
        s.add(f.rect(50, yi - 8, 12, 16, "lamp", 2), f.rect(278, yi - 8, 12, 16, "obj", 2), f.line(62, yi, 270, yi, "acc"), f.arrow(250, yi, 277, yi, "acc", 7));
        s.add(f.text(56, yb + 16, "IR LED", { size: 12, cls: "mut" }), f.text(284, yb + 16, FC(f, "fotodiyot", "photodiode", "Fotodiode"), { size: 12, cls: "mut" }));
        lejant(f, s, 116, 62, ["λ = " + f.$("lam") + " nm", "P = " + f.$("P") + " µW", "η = " + yz(f, "eta")], 22, 13);
        return s;
      },
      2: (v, f) => { // ışık ölçer: lambadan gelen ışık fotosele düşüyor, göstergede akım
        const s = f.svg(340, 200);
        s.add(f.line(60, 0, 60, 14), f.path("M 40 14 L 80 14 L 70 34 L 50 34 Z", "obj"), f.circle(60, 42, 9, "lamp"));
        s.add(isik(f, 76, 50, 196, 82), isik(f, 66, 58, 186, 92), f.text(150, 52, "λ = " + f.$("lam") + " nm", { a: "start", halo: true, size: 13 }));
        s.add(f.rect(180, 88, 120, 104, "obj", 12), f.rect(196, 80, 30, 10, "lamp", 4), f.text(232, 72, FC(f, "fotosel", "photocell", "Fotozelle"), { a: "start", cls: "mut", size: 11 }),
          f.ekran(194, 110, 92, 56, f.$("I") + " µA", FC(f, "akım", "current", "Strom")));
        lejant(f, s, 18, 150, ["η = " + yz(f, "eta")], 20, 13);
        return s;
      },
      3: (v, f) => { // kamera: mercek ışığı algılayıcıdaki tek bir piksele odaklıyor
        const s = f.svg(340, 196);
        s.add(f.rect(118, 28, 190, 128, "ghost", 12), f.path("M 150 50 Q 162 100 150 150 Q 138 100 150 50 Z", "obj"));
        s.add(f.rect(262, 52, 12, 96, "obj"));
        for (let i = 1; i < 8; i++) s.add(f.line(262, 52 + i * 12, 274, 52 + i * 12, "thin"));
        s.add(f.rect(262, 88, 12, 12, "lamp"));
        s.add(f.line(14, 64, 150, 64, "acc"), f.line(14, 136, 150, 136, "acc"), f.line(150, 64, 262, 94, "acc"), f.line(150, 136, 262, 94, "acc"), f.arrow(60, 64, 80, 64, "acc", 7), f.arrow(60, 136, 80, 136, "acc", 7));
        s.add(f.line(274, 94, 290, 94, "thin"), f.text(294, 94, FC(f, "piksel", "pixel", "Pixel"), { a: "start", halo: true, size: 12 }), f.text(150, 166, FC(f, "mercek", "lens", "Linse"), { cls: "mut", size: 11 }));
        lejant(f, s, 14, 184, ["λ = " + f.$("lam") + " nm,  P = " + f.$("Pp") + " pW,  t = " + f.$("t") + " ms"], 20, 12);
        lejant(f, s, 14, 24, ["η = " + yz(f, "eta")], 20, 12);
        return s;
      },
      4: (v, f) => { // sokak lambası direğindeki fotosel; alacakaranlıkta gökyüzü ışığı
        const s = f.svg(340, 210), yb = 196;
        s.add(f.ground(10, 330, yb), f.line(70, yb, 70, 50, "ln thick"), f.polyline([[70, 54], [150, 54]]), f.path("M 136 54 L 176 54 L 168 68 L 144 68 Z", "obj"),
          f.rect(62, 38, 16, 12, "obj", 2), f.circle(70, 40, 4, "lamp"));
        s.add(isik(f, 30, 6, 62, 32), isik(f, 112, 4, 80, 32), f.text(8, 62, FC(f, "fotosel", "photocell", "Fotozelle"), { a: "start", cls: "mut", size: 11 }));
        s.add(f.path(`M 278 ${yb} Q 278 ${yb - 22} 300 ${yb - 22} Q 322 ${yb - 22} 322 ${yb} Z`, "lamp"));
        lejant(f, s, 186, 84, ["λ ≈ " + f.$("lam") + " nm", "P = " + f.$("P") + " µW", "I = " + f.$("I") + " µA"], 22, 13);
        return s;
      },
      5: (v, f) => { // optik duman dedektörü odacığı: LED ışını düz gider, dumandan saçılan ışık fotodiyota iner
        const s = f.svg(340, 206);
        s.add(f.rect(30, 24, 186, 140, "ghost", 16), f.text(128, 14, FC(f, "odacık", "chamber", "Kammer"), { cls: "mut", size: 11 }));
        s.add(f.rect(36, 82, 22, 20, "lamp", 3), f.text(47, 116, "LED", { size: 11, cls: "mut" }), f.line(58, 92, 208, 92, "acc"), f.arrow(188, 92, 210, 92, "acc", 7));
        [[124, 80], [140, 98], [158, 84], [170, 104], [188, 78]].forEach(([x, y]) => s.add(f.circle(x, y, 4, "ghost")));
        s.add(f.text(156, 58, FC(f, "duman", "smoke", "Rauch"), { halo: true, size: 12 }), isik(f, 150, 102, 150, 146));
        s.add(f.rect(138, 148, 24, 14, "obj", 2), f.text(150, 182, FC(f, "fotodiyot", "photodiode", "Fotodiode"), { cls: "mut", size: 11 }));
        lejant(f, s, 236, 64, ["λ = " + f.$("lam") + " nm", "P = " + f.$("P") + " mW", FC(f, "saçılan: ", "scattered: ", "gestreut: ") + yz(f, "fr"), "η = " + yz(f, "eta")], 24, 11);
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-fotosel-akim-zor", subject: "fizik", topic: "modern", grade: 12, level: 3,
      aile: "modern-fotosel-akim", outcome: "FİZ.12.4.3",
      celdiriciIsaret: true,
      unit: "µA", decimals: 1,
      scenarios: [
        { // k1: otomatik kapı sensörü — IR ışın gücü + dalga boyu → foton sayısı → kuantum verimiyle fotoakım
          vars: { lam: { values: [850, 880, 940] }, P: { values: [20, 40, 50, 80] }, eta: { values: [60, 70, 80] }, E: "1240 / lam",
            ans: "eta / 100 * P / E", d1: "P / E", d2: "eta / 100 * P * E", d3: "eta / 100 * P / E * 1.6", d4: "(1 - eta / 100) * P / E" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "µA", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir alışveriş merkezinin otomatik kapısında, kapı kasasının bir yanındaki kızılötesi (IR) LED'in ışını karşı yandaki fotodiyota düşüyor (şekil). Fotodiyota ulaşan ışığın dalga boyu {lam} nm, gücü {P} µW'tır ve fotonların %{eta} kadarı birer fotoelektron oluşturuyor. Kapıdan kimse geçmezken fotodiyottan geçen akım kaç µA'dir? (" + HC.tr + ")",
            "At the automatic door of a shopping centre, the beam of an infrared (IR) LED on one side of the door frame falls on a photodiode on the other side (figure). The light reaching the photodiode has a wavelength of {lam} nm and a power of {P} µW, and {eta}% of its photons each produce one photoelectron. What is the current through the photodiode, in µA, while nobody walks through the door? (" + HC.en + ")",
            "An der automatischen Tür eines Einkaufszentrums fällt der Strahl einer Infrarot-LED (IR) auf einer Seite des Türrahmens auf eine Fotodiode auf der anderen Seite (Abbildung). Das Licht an der Fotodiode hat die Wellenlänge {lam} nm und die Leistung {P} µW; {eta} % seiner Photonen erzeugen je ein Fotoelektron. Wie groß ist der Strom in µA durch die Fotodiode, solange niemand durch die Tür geht? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — foton sayısı: E<sub>foton</sub> = h·c/λ = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>foton</sub> = {P}·10⁻⁶ W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=P/(E*1.6):3}·10¹³ foton/s.",
              "Step 1 — number of photons: E<sub>photon</sub> = h·c/λ = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>photon</sub> = {P}·10⁻⁶ W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=P/(E*1.6):3}·10¹³ photons/s.",
              "Schritt 1 — Photonenzahl: E<sub>Photon</sub> = h·c/λ = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>Photon</sub> = {P}·10⁻⁶ W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=P/(E*1.6):3}·10¹³ Photonen/s."),
            w("2. adım — fotoakım: saniyede sökülen elektron n = %{eta} · N ≈ {=eta/100*P/(E*1.6):3}·10¹³; I = n·e = {=eta/100*P/(E*1.6):3}·10¹³ · 1,6·10⁻¹⁹ C/s ≈ {ans:1}·10⁻⁶ A = {ans:1} µA.",
              "Step 2 — photocurrent: electrons released per second n = {eta}% · N ≈ {=eta/100*P/(E*1.6):3}·10¹³; I = n·e = {=eta/100*P/(E*1.6):3}·10¹³ · 1.6·10⁻¹⁹ C/s ≈ {ans:1}·10⁻⁶ A = {ans:1} µA.",
              "Schritt 2 — Fotostrom: pro Sekunde ausgelöste Elektronen n = {eta} % · N ≈ {=eta/100*P/(E*1.6):3}·10¹³; I = n·e = {=eta/100*P/(E*1.6):3}·10¹³ · 1,6·10⁻¹⁹ C/s ≈ {ans:1}·10⁻⁶ A = {ans:1} µA."),
          ]),
        },
        { // k2: ışık ölçer — göstergedeki akım → saniyedeki elektron → (verim) foton sayısı → ışık gücü (ters)
          vars: { lam: { values: [520, 555, 590] }, I: { values: [2, 3, 5, 8] }, eta: { values: [60, 70, 75] }, E: "1240 / lam",
            ans: "I * E / (eta / 100)", d1: "I * E", d2: "I * E * eta / 100", d3: "I / E / (eta / 100)", d4: "I * E / (1 - eta / 100)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "µW", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir fotoğrafçının ışık ölçerinde, dalga boyu {lam} nm olan ışık bir fotosele düşüyor ve göstergede {I} µA akım okunuyor (şekil). Fotoselde fotonların %{eta} kadarı birer fotoelektron oluşturduğuna göre, fotosele düşen ışığın gücü kaç µW'tır? (" + HC.tr + ")",
            "In a photographer's light meter, light of wavelength {lam} nm falls on a photocell and the display reads a current of {I} µA (figure). If {eta}% of the photons in the photocell each produce one photoelectron, what is the power of the light falling on the photocell, in µW? (" + HC.en + ")",
            "Im Belichtungsmesser einer Fotografin fällt Licht der Wellenlänge {lam} nm auf eine Fotozelle, und die Anzeige zeigt den Strom {I} µA (Abbildung). In der Fotozelle erzeugen {eta} % der Photonen je ein Fotoelektron. Welche Leistung in µW hat das Licht, das auf die Fotozelle fällt? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — elektron ve foton sayısı: n = I/e = {I}·10⁻⁶ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹³ elektron/s; bunlar fotonların %{eta} kadarı olduğundan N = n / {=eta/100:2} ≈ {=I/1.6/(eta/100):3}·10¹³ foton/s.",
              "Step 1 — numbers of electrons and photons: n = I/e = {I}·10⁻⁶ A / 1.6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹³ electrons/s; these are {eta}% of the photons, so N = n / {=eta/100:2} ≈ {=I/1.6/(eta/100):3}·10¹³ photons/s.",
              "Schritt 1 — Elektronen- und Photonenzahl: n = I/e = {I}·10⁻⁶ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹³ Elektronen/s; das sind {eta} % der Photonen, also N = n / {=eta/100:2} ≈ {=I/1.6/(eta/100):3}·10¹³ Photonen/s."),
            w("2. adım — ışık gücü: E<sub>foton</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; P = N·E<sub>foton</sub> ≈ {=I/1.6/(eta/100):3}·10¹³ · {=E*1.6:3}·10⁻¹⁹ J/s ≈ {ans:1}·10⁻⁶ W = {ans:1} µW.",
              "Step 2 — light power: E<sub>photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; P = N·E<sub>photon</sub> ≈ {=I/1.6/(eta/100):3}·10¹³ · {=E*1.6:3}·10⁻¹⁹ J/s ≈ {ans:1}·10⁻⁶ W = {ans:1} µW.",
              "Schritt 2 — Lichtleistung: E<sub>Photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; P = N·E<sub>Photon</sub> ≈ {=I/1.6/(eta/100):3}·10¹³ · {=E*1.6:3}·10⁻¹⁹ J/s ≈ {ans:1}·10⁻⁶ W = {ans:1} µW."),
          ]),
        },
        { // k3: kamera pikseli — ışık gücü → saniyedeki foton → pozlama süresince foton → (verim) elektron → biriken yük
          vars: { lam: { values: [450, 530, 630] }, Pp: { values: [0.2, 0.5, 1, 2] }, t: { values: [10, 20, 40] }, eta: { values: [50, 60, 70] }, E: "1240 / lam",
            ans: "eta / 100 * Pp * t / E", d1: "Pp * t / E", d2: "eta / 100 * Pp * t * E", d3: "eta / 100 * Pp / E", d4: "ans * 10" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "fC", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir dijital kameranın görüntü algılayıcısında tek bir piksele, mercekten geçen dalga boyu {lam} nm ve gücü {Pp} pW olan ışık odaklanıyor (1 pW = 10⁻¹² W). Pikselde fotonların %{eta} kadarı birer elektron serbestleştiriyor ve deklanşör {t} ms açık kalıyor. Pozlama süresince pikselde biriken yük kaç fC'dir? (1 fC = 10⁻¹⁵ C; " + HC.tr + ")",
            "In the image sensor of a digital camera, the lens focuses light of wavelength {lam} nm and power {Pp} pW onto a single pixel (1 pW = 10⁻¹² W). In the pixel {eta}% of the photons each free one electron, and the shutter stays open for {t} ms. What charge, in fC, collects in the pixel during the exposure? (1 fC = 10⁻¹⁵ C; " + HC.en + ")",
            "Im Bildsensor einer Digitalkamera bündelt das Objektiv Licht der Wellenlänge {lam} nm und der Leistung {Pp} pW auf ein einzelnes Pixel (1 pW = 10⁻¹² W). Im Pixel setzen {eta} % der Photonen je ein Elektron frei, und der Verschluss bleibt {t} ms offen. Welche Ladung in fC sammelt sich während der Belichtung im Pixel? (1 fC = 10⁻¹⁵ C; " + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — foton sayısı: E<sub>foton</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>foton</sub> = {Pp}·10⁻¹² W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=Pp/(E*1.6)*10:3}·10⁶ foton/s; {t} ms boyunca ≈ {=Pp/(E*1.6)*t/10:3}·10⁵ foton.",
              "Step 1 — number of photons: E<sub>photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>photon</sub> = {Pp}·10⁻¹² W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=Pp/(E*1.6)*10:3}·10⁶ photons/s; during {t} ms ≈ {=Pp/(E*1.6)*t/10:3}·10⁵ photons.",
              "Schritt 1 — Photonenzahl: E<sub>Photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>Photon</sub> = {Pp}·10⁻¹² W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=Pp/(E*1.6)*10:3}·10⁶ Photonen/s; in {t} ms ≈ {=Pp/(E*1.6)*t/10:3}·10⁵ Photonen."),
            w("2. adım — yük: elektron sayısı n = %{eta} · {=Pp/(E*1.6)*t/10:3}·10⁵ ≈ {=eta/100*Pp/(E*1.6)*t/10:3}·10⁵; Q = n·e ≈ {=eta/100*Pp/(E*1.6)*t/10:3}·10⁵ · 1,6·10⁻¹⁹ C ≈ {ans:2}·10⁻¹⁵ C = {ans:2} fC.",
              "Step 2 — charge: number of electrons n = {eta}% · {=Pp/(E*1.6)*t/10:3}·10⁵ ≈ {=eta/100*Pp/(E*1.6)*t/10:3}·10⁵; Q = n·e ≈ {=eta/100*Pp/(E*1.6)*t/10:3}·10⁵ · 1.6·10⁻¹⁹ C ≈ {ans:2}·10⁻¹⁵ C = {ans:2} fC.",
              "Schritt 2 — Ladung: Elektronenzahl n = {eta} % · {=Pp/(E*1.6)*t/10:3}·10⁵ ≈ {=eta/100*Pp/(E*1.6)*t/10:3}·10⁵; Q = n·e ≈ {=eta/100*Pp/(E*1.6)*t/10:3}·10⁵ · 1,6·10⁻¹⁹ C ≈ {ans:2}·10⁻¹⁵ C = {ans:2} fC."),
          ]),
        },
        { // k4: sokak lambası fotoseli — ışık gücünden foton sayısı, akımdan elektron sayısı → kuantum verimi (%)
          vars: { lam: { values: [500, 550, 600] }, P: { values: [15, 20, 25] }, I: { values: [3, 4, 5, 6] }, E: "1240 / lam",
            ans: "I * E / P * 100", d1: "P / (I * E) * 100", d2: "I / P * 100", d3: "I * E / P * 100 / 1.6", d4: "100 - ans" },
          where: ["ans >= 30", "ans <= 85", ...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          answer: "ans", unit: "%", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Otomatik bir sokak lambasının direğindeki fotosel, akşam alacakaranlığında üzerine düşen gökyüzü ışığını izler. Fotosele dalga boyu yaklaşık {lam} nm olan {P} µW güçte ışık düştüğü anda fotoselden {I} µA akım geçiyor ve lamba yanıyor (şekil). Fotoselin kuantum verimi (fotoelektron oluşturan fotonların oranı) yüzde kaçtır? (" + HC.tr + ")",
            "The photocell on the pole of an automatic street lamp monitors the skylight falling on it at dusk. At the moment when light of wavelength about {lam} nm and power {P} µW falls on the photocell, a current of {I} µA flows through it and the lamp switches on (figure). What is the quantum efficiency of the photocell (the fraction of photons that produce a photoelectron), in percent? (" + HC.en + ")",
            "Die Fotozelle am Mast einer automatischen Straßenlaterne überwacht in der Abenddämmerung das auf sie fallende Himmelslicht. In dem Moment, in dem Licht der Wellenlänge etwa {lam} nm mit der Leistung {P} µW auf die Fotozelle fällt, fließt der Strom {I} µA und die Laterne schaltet sich ein (Abbildung). Wie groß ist die Quantenausbeute der Fotozelle (Anteil der Photonen, die ein Fotoelektron erzeugen) in Prozent? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — gelen foton sayısı: E<sub>foton</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>foton</sub> = {P}·10⁻⁶ W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=P/(E*1.6):3}·10¹³ foton/s.",
              "Step 1 — incoming photons: E<sub>photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>photon</sub> = {P}·10⁻⁶ W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=P/(E*1.6):3}·10¹³ photons/s.",
              "Schritt 1 — einfallende Photonen: E<sub>Photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P/E<sub>Photon</sub> = {P}·10⁻⁶ W / {=E*1.6:3}·10⁻¹⁹ J ≈ {=P/(E*1.6):3}·10¹³ Photonen/s."),
            w("2. adım — sökülen elektronlar: n = I/e = {I}·10⁻⁶ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹³ elektron/s; verim = n/N ≈ {=I/1.6:3} / {=P/(E*1.6):3} ≈ %{ans:0}.",
              "Step 2 — released electrons: n = I/e = {I}·10⁻⁶ A / 1.6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹³ electrons/s; efficiency = n/N ≈ {=I/1.6:3} / {=P/(E*1.6):3} ≈ {ans:0}%.",
              "Schritt 2 — ausgelöste Elektronen: n = I/e = {I}·10⁻⁶ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹³ Elektronen/s; Ausbeute = n/N ≈ {=I/1.6:3} / {=P/(E*1.6):3} ≈ {ans:0} %."),
          ]),
        },
        { // k5: optik duman dedektörü — dumandan saçılan güç → foton sayısı → (verim) alarm akımı
          vars: { lam: { values: [850, 880, 940] }, P: { values: [2, 4, 5] }, fr: { values: [0.1, 0.2, 0.5] }, eta: { values: [60, 70, 80] }, E: "1240 / lam", Ps: "P * fr * 10",
            ans: "eta / 100 * Ps / E", d1: "eta / 100 * P * 1000 / E", d2: "Ps / E", d3: "eta / 100 * Ps * E", d4: "eta / 100 * P * fr / E" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "µA", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Optik bir duman dedektörünün karanlık odacığında, dalga boyu {lam} nm olan kızılötesi LED {P} mW güçle sürekli ışık yayar; fotodiyot ışının doğrultusunda olmadığından normalde ışık almaz (şekil). Odacığa duman girince LED ışığının %{fr} kadarı duman taneciklerinden saçılarak fotodiyota ulaşıyor. Fotodiyotta fotonların %{eta} kadarı birer fotoelektron oluşturduğuna göre, alarmı tetikleyen akım kaç µA'dir? (" + HC.tr + ")",
            "In the dark chamber of an optical smoke detector an infrared LED of wavelength {lam} nm emits light continuously with a power of {P} mW; the photodiode is not in line with the beam, so normally it receives no light (figure). When smoke enters the chamber, {fr}% of the LED light is scattered by the smoke particles onto the photodiode. If {eta}% of the photons in the photodiode each produce one photoelectron, what current, in µA, triggers the alarm? (" + HC.en + ")",
            "In der dunklen Kammer eines optischen Rauchmelders sendet eine Infrarot-LED der Wellenlänge {lam} nm ständig Licht mit der Leistung {P} mW aus; die Fotodiode liegt nicht in Strahlrichtung und erhält normalerweise kein Licht (Abbildung). Dringt Rauch ein, werden {fr} % des LED-Lichts an den Rauchteilchen zur Fotodiode gestreut. In der Fotodiode erzeugen {eta} % der Photonen je ein Fotoelektron. Welcher Strom in µA löst den Alarm aus? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — fotodiyota gelen fotonlar: saçılan güç P<sub>s</sub> = %{fr} · {P} mW = {Ps:1} µW; E<sub>foton</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P<sub>s</sub>/E<sub>foton</sub> ≈ {=Ps/(E*1.6):3}·10¹³ foton/s.",
              "Step 1 — photons reaching the photodiode: scattered power P<sub>s</sub> = {fr}% · {P} mW = {Ps:1} µW; E<sub>photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P<sub>s</sub>/E<sub>photon</sub> ≈ {=Ps/(E*1.6):3}·10¹³ photons/s.",
              "Schritt 1 — Photonen an der Fotodiode: gestreute Leistung P<sub>s</sub> = {fr} % · {P} mW = {Ps:1} µW; E<sub>Photon</sub> = 1240/{lam} ≈ {E:3} eV = {=E*1.6:3}·10⁻¹⁹ J; N = P<sub>s</sub>/E<sub>Photon</sub> ≈ {=Ps/(E*1.6):3}·10¹³ Photonen/s."),
            w("2. adım — alarm akımı: n = %{eta} · N ≈ {=eta/100*Ps/(E*1.6):3}·10¹³ elektron/s; I = n·e ≈ {=eta/100*Ps/(E*1.6):3}·10¹³ · 1,6·10⁻¹⁹ C/s ≈ {ans:2} µA.",
              "Step 2 — alarm current: n = {eta}% · N ≈ {=eta/100*Ps/(E*1.6):3}·10¹³ electrons/s; I = n·e ≈ {=eta/100*Ps/(E*1.6):3}·10¹³ · 1.6·10⁻¹⁹ C/s ≈ {ans:2} µA.",
              "Schritt 2 — Alarmstrom: n = {eta} % · N ≈ {=eta/100*Ps/(E*1.6):3}·10¹³ Elektronen/s; I = n·e ≈ {=eta/100*Ps/(E*1.6):3}·10¹³ · 1,6·10⁻¹⁹ C/s ≈ {ans:2} µA."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-modern-gunes-paneli-zor: (1) ışınım şiddeti × alan × verim → elektrik gücü, (2) enerji / süre / alan / akım ----------
  { // aile modern-gunes-paneli
    const figs = {
      1: (v, f) => { // ev önden: çatı yüzeyi (yamuk) üzerinde iki sıra hâlinde n panel, güneş sağ üstte
        const s = f.svg(340, 210), yb = 194, k = v.n / 2, pw = 22, gap = 4;
        s.add(f.ground(20, 330, yb), f.rect(70, 112, 200, yb - 112, "obj"), f.poly([[50, 112], [290, 112], [250, 50], [90, 50]], "obj"), f.rect(150, 150, 30, 44, "obj"), f.rect(90, 132, 34, 26, "ghost"), f.rect(212, 132, 34, 26, "ghost"));
        for (let r = 0; r < 2; r++) for (let i = 0; i < k; i++) s.add(panel(f, 170 - (k * (pw + gap) - gap) / 2 + i * (pw + gap), 58 + r * 24, pw, 20, 2, 2));
        s.add(gunes(f, 310, 26, 13), isik(f, 292, 40, 262, 58));
        lejant(f, s, 8, 16, ["I = " + f.$("Ir") + " W/m²", "A_1 = " + f.$("Ap") + " m²", "η = " + yz(f, "eta")], 18, 12);
        return s;
      },
      2: (v, f) => { // hesap makinesi: üstte güneş hücresi şeridi; pencereden gelen gün ışığı
        const s = f.svg(340, 200);
        s.add(f.rect(10, 20, 64, 90, "ghost"), f.line(42, 20, 42, 110, "thin"), f.line(10, 65, 74, 65, "thin"), f.text(42, 124, FC(f, "pencere", "window", "Fenster"), { cls: "mut", size: 11 }));
        s.add(f.rect(120, 36, 116, 156, "obj", 10), panel(f, 134, 46, 88, 18, 4, 1), f.rect(134, 72, 88, 24, "thead"));
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s.add(f.rect(136 + c * 22, 104 + r * 21, 16, 14, "obj", 3));
        s.add(isik(f, 78, 40, 130, 52), isik(f, 78, 60, 130, 60));
        lejant(f, s, 250, 54, ["A = " + f.$("A") + " cm²", "I = " + f.$("Ir") + " W/m²", "η = " + yz(f, "eta"), "V = " + f.$("V") + " V"], 22, 12);
        return s;
      },
      3: (v, f) => { // Mars yörüngesinde iki kanatlı uydu, Güneş ışığı soldan
        const s = f.svg(340, 200), cx = 178, cy = 70;
        s.add(gunes(f, 26, 40, 12), isik(f, 46, 52, 100, 62), isik(f, 46, 72, 100, 76));
        s.add(panel(f, cx - 78, cy - 14, 62, 28, 4, 2), panel(f, cx + 16, cy - 14, 62, 28, 4, 2), f.line(cx - 16, cy, cx - 10, cy), f.line(cx + 10, cy, cx + 16, cy),
          f.rect(cx - 10, cy - 12, 20, 24, "obj", 2), f.line(cx, cy + 12, cx, cy + 22), f.circle(cx, cy + 26, 4, "obj"));
        s.add(f.circle(282, 168, 46, "obj"), f.path("M 252 150 Q 264 144 274 152 M 270 182 Q 280 188 292 180", "thin"), f.text(282, 168, "Mars", { cls: "b", halo: true }));
        lejant(f, s, 14, 132, ["I = " + f.$("Ir") + " W/m²", "η = " + yz(f, "eta"), FC(f, "gerekli: ", "needed: ", "benötigt: ") + f.$("Pn") + " W"], 22, 12);
        return s;
      },
      4: (v, f) => { // güneş enerjili sokak lambası: tepede eğik panel, direkte akü, kolda LED başlık
        const s = f.svg(340, 220), yb = 206, x = 120;
        s.add(f.ground(20, 320, yb), f.line(x, yb, x, 46, "ln thick"), f.poly([[x - 36, 46], [x + 30, 26], [x + 34, 36], [x - 32, 56]], "thead"), f.poly([[x - 36, 46], [x + 30, 26], [x + 34, 36], [x - 32, 56]], "ln"));
        s.add(f.polyline([[x, 76], [x + 70, 76]]), f.path(`M ${x + 56} 76 L ${x + 96} 76 L ${x + 88} 88 L ${x + 64} 88 Z`, "obj"), f.text(x + 76, 102, "LED", { size: 11, cls: "mut" }));
        s.add(f.rect(x - 11, 130, 22, 34, "lamp", 2), f.text(x - 18, 147, FC(f, "akü", "battery", "Akku"), { a: "end", cls: "mut", size: 11 }));
        s.add(gunes(f, 30, 30, 13), isik(f, 50, 34, 82, 40));
        lejant(f, s, 196, 120, ["A = " + f.$("A") + " m²", "η = " + yz(f, "eta"), "I = " + f.$("Ir") + " W/m²", "P_L = " + f.$("PL") + " W"], 22, 12);
        return s;
      },
      5: (v, f) => { // karavan: tavanında paneller, içinde akü (kesikli), güneş sol üstte
        const s = f.svg(340, 200), yb = 184;
        s.add(f.ground(20, 330, yb), f.rect(50, 92, 200, 72, "obj", 14), f.rect(70, 108, 40, 26, "ghost"), f.rect(130, 104, 26, 54, "obj", 2), f.circle(110, 168, 13, "obj"), f.circle(198, 168, 13, "obj"),
          f.line(250, 150, 290, 156), f.circle(292, 157, 3, "dot"));
        s.add(panel(f, 70, 80, 64, 10, 4, 1), panel(f, 146, 80, 64, 10, 4, 1), f.rect(176, 118, 46, 26, "ghost"), f.text(199, 131, FC(f, "akü", "battery", "Akku"), { size: 11, cls: "mut" }));
        s.add(gunes(f, 30, 28, 13), isik(f, 48, 40, 84, 74));
        lejant(f, s, 186, 16, ["A = " + f.$("A") + " m²", "η = " + yz(f, "eta"), "I = " + f.$("Ir") + " W/m²", "E = " + f.$("Eb") + " kWh"], 16, 12);
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-gunes-paneli-zor", subject: "fizik", topic: "modern", grade: 12, level: 3,
      aile: "modern-gunes-paneli", outcome: "FİZ.12.4.3",
      celdiriciIsaret: true,
      unit: "kWh", decimals: 1,
      scenarios: [
        { // k1: ev çatısı — toplam alan × ışınım × verim → güç; güç × süre → günlük enerji
          vars: { n: { values: [6, 8, 10, 12] }, Ap: { values: [1.6, 1.7, 2] }, Ir: { values: [800, 900, 1000] }, eta: { values: [18, 20, 22] }, t: { values: [4, 5, 6] },
            Pe: "n * Ap * Ir * eta / 100", ans: "Pe * t / 1000", d1: "n * Ap * Ir * t / 1000", d2: "Ap * Ir * eta / 100 * t / 1000", d3: "Pe / 1000", d4: "Pe * t / 1000 * 3.6" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "kWh", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir evin çatısına her birinin alanı {Ap} m² olan {n} güneş paneli kurulmuştur (şekil). Panellerin verimi %{eta}; panellere dik düşen güneş ışınımının şiddeti {Ir} W/m²'dir ve çatı günde bu şiddette ortalama {t} saat ışık alıyor. Paneller günde kaç kWh elektrik enerjisi üretir?",
            "{n} solar panels, each with an area of {Ap} m², are installed on the roof of a house (figure). The efficiency of the panels is {eta}%; the intensity of the sunlight falling perpendicularly on them is {Ir} W/m², and the roof receives light of this intensity for {t} hours a day on average. How much electrical energy, in kWh, do the panels produce per day?",
            "Auf dem Dach eines Hauses sind {n} Solarmodule mit je {Ap} m² Fläche montiert (Abbildung). Der Wirkungsgrad der Module beträgt {eta} %; die Intensität der senkrecht einfallenden Sonnenstrahlung ist {Ir} W/m², und das Dach erhält diese Strahlung im Mittel {t} Stunden pro Tag. Wie viel elektrische Energie in kWh erzeugen die Module pro Tag?")),
          steps: X((w) => [
            w("1. adım — elektrik gücü: toplam alan A = {n} · {Ap} = {=n*Ap:1} m²; P = I·A·η = {Ir} · {=n*Ap:1} · {=eta/100:2} ≈ {Pe:1} W.",
              "Step 1 — electrical power: total area A = {n} · {Ap} = {=n*Ap:1} m²; P = I·A·η = {Ir} · {=n*Ap:1} · {=eta/100:2} ≈ {Pe:1} W.",
              "Schritt 1 — elektrische Leistung: Gesamtfläche A = {n} · {Ap} = {=n*Ap:1} m²; P = I·A·η = {Ir} · {=n*Ap:1} · {=eta/100:2} ≈ {Pe:1} W."),
            w("2. adım — günlük enerji: E = P·t = {Pe:1} W · {t} h ≈ {ans:1} kWh.",
              "Step 2 — daily energy: E = P·t = {Pe:1} W · {t} h ≈ {ans:1} kWh.",
              "Schritt 2 — Tagesenergie: E = P·t = {Pe:1} W · {t} h ≈ {ans:1} kWh."),
          ]),
        },
        { // k2: hesap makinesi hücresi — cm² alan → m², güç; güç / gerilim → akım
          vars: { A: { values: [2, 3, 4] }, Ir: { values: [100, 150, 200] }, eta: { values: [15, 16, 18] }, V: { values: [1.5, 2] },
            Pm: "A * Ir * eta * 0.001", ans: "Pm / V", d1: "A * Ir * 0.1 / V", d2: "Pm * V", d3: "Pm * 100 / V", d4: "Pm" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "mA", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir hesap makinesinin üstündeki güneş hücresinin alanı {A} cm²'dir. Hesap makinesi, şiddeti {Ir} W/m² olan gün ışığının hücreye dik düştüğü bir pencerenin önünde duruyor (şekil). Hücrenin verimi %{eta} ve hücre {V} V gerilimle çalıştığına göre, hücrenin hesap makinesine verdiği akım kaç mA'dir?",
            "The solar cell on top of a calculator has an area of {A} cm². The calculator lies in front of a window where daylight of intensity {Ir} W/m² falls perpendicularly on the cell (figure). If the efficiency of the cell is {eta}% and the cell works at a voltage of {V} V, what current, in mA, does the cell supply to the calculator?",
            "Die Solarzelle auf einem Taschenrechner hat die Fläche {A} cm². Der Rechner liegt vor einem Fenster, durch das Tageslicht der Intensität {Ir} W/m² senkrecht auf die Zelle fällt (Abbildung). Der Wirkungsgrad der Zelle beträgt {eta} %, und sie arbeitet bei der Spannung {V} V. Welchen Strom in mA liefert die Zelle an den Rechner?")),
          steps: X((w) => [
            w("1. adım — elektrik gücü: A = {A} cm² = {A}·10⁻⁴ m²; P = I·A·η = {Ir} · {A}·10⁻⁴ · {=eta/100:2} = {=Pm/1000:5} W = {Pm:2} mW.",
              "Step 1 — electrical power: A = {A} cm² = {A}·10⁻⁴ m²; P = I·A·η = {Ir} · {A}·10⁻⁴ · {=eta/100:2} = {=Pm/1000:5} W = {Pm:2} mW.",
              "Schritt 1 — elektrische Leistung: A = {A} cm² = {A}·10⁻⁴ m²; P = I·A·η = {Ir} · {A}·10⁻⁴ · {=eta/100:2} = {=Pm/1000:5} W = {Pm:2} mW."),
            w("2. adım — akım: P = V·i ⇒ i = P/V = {Pm:2} mW / {V} V ≈ {ans:2} mA.",
              "Step 2 — current: P = V·i ⇒ i = P/V = {Pm:2} mW / {V} V ≈ {ans:2} mA.",
              "Schritt 2 — Strom: P = U·i ⇒ i = P/U = {Pm:2} mW / {V} V ≈ {ans:2} mA."),
          ]),
        },
        { // k3: Mars yörüngesindeki uydu — 1 m² panelin gücü; gereken güç için en küçük alan (ters)
          vars: { Ir: { values: [500, 590, 650] }, eta: { values: [20, 22, 23] }, Pn: { values: [800, 1000, 1500, 2000] },
            pa: "Ir * eta / 100", ans: "Pn / pa", d1: "Pn / Ir", d2: "Pn * eta / 100 / Ir", d3: "Pn / (Ir * (1 - eta / 100))", d4: "Pn / pa / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "m²", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Mars yörüngesindeki bir keşif uydusunun bulunduğu yerde Güneş ışınımının şiddeti {Ir} W/m²'dir (Dünya yakınındakinden azdır). Uydunun cihazları çalışırken {Pn} W elektrik gücü gerekiyor. Verimi %{eta} olan güneş panelleri ışığa dik tutulduğuna göre, uydunun iki kanadındaki panellerin toplam alanı en az kaç m² olmalıdır (şekil)?",
            "At the position of an exploration satellite orbiting Mars, the intensity of sunlight is {Ir} W/m² (less than near the Earth). The satellite's instruments need {Pn} W of electrical power while working. If its solar panels, of efficiency {eta}%, are held perpendicular to the light, what is the minimum total area, in m², of the panels on the satellite's two wings (figure)?",
            "Am Ort eines Erkundungssatelliten in einer Umlaufbahn um den Mars beträgt die Intensität des Sonnenlichts {Ir} W/m² (weniger als in Erdnähe). Die Instrumente des Satelliten benötigen im Betrieb {Pn} W elektrische Leistung. Die Solarmodule mit dem Wirkungsgrad {eta} % stehen senkrecht zum Licht. Wie groß muss die Gesamtfläche der Module auf den beiden Flügeln mindestens sein, in m² (Abbildung)?")),
          steps: X((w) => [
            w("1. adım — 1 m² panelin elektrik gücü: I·η = {Ir} W/m² · {=eta/100:2} = {pa:1} W/m².",
              "Step 1 — electrical power of 1 m² of panel: I·η = {Ir} W/m² · {=eta/100:2} = {pa:1} W/m².",
              "Schritt 1 — elektrische Leistung von 1 m² Modul: I·η = {Ir} W/m² · {=eta/100:2} = {pa:1} W/m²."),
            w("2. adım — gereken alan: P = I·A·η ⇒ A = P/(I·η) = {Pn} W / {pa:1} W/m² ≈ {ans:1} m².",
              "Step 2 — required area: P = I·A·η ⇒ A = P/(I·η) = {Pn} W / {pa:1} W/m² ≈ {ans:1} m².",
              "Schritt 2 — benötigte Fläche: P = I·A·η ⇒ A = P/(I·η) = {Pn} W / {pa:1} W/m² ≈ {ans:1} m²."),
          ]),
        },
        { // k4: güneş enerjili sokak lambası — gündüz depolanan enerji; gece lambanın yanma süresi
          vars: { A: { values: [0.4, 0.5, 0.6] }, Ir: { values: [600, 700, 800] }, eta: { values: [17, 18, 20] }, tg: { values: [5, 6] }, PL: { values: [30, 40, 50] },
            Eg: "A * Ir * eta / 100 * tg", ans: "Eg / PL", d1: "A * Ir * tg / PL", d2: "A * Ir * eta / 100 / PL", d3: "A * Ir * eta / 100 * 24 / PL", d4: "Eg * 3.6 / PL" },
          where: ["ans >= 4", "ans <= 13", ...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "h", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Güneş enerjili bir sokak lambasının direğinin tepesinde alanı {A} m², verimi %{eta} olan bir panel vardır (şekil). Gündüz panel, ortalama {Ir} W/m² şiddetindeki güneş ışığını {tg} saat boyunca dik alıyor ve ürettiği enerji direkteki aküde depolanıyor. Akü kayıpsız kabul edilirse, gece {PL} W gücündeki LED lamba bu enerjiyle kaç saat yanabilir?",
            "At the top of the pole of a solar street lamp there is a panel of area {A} m² and efficiency {eta}% (figure). During the day the panel receives sunlight of average intensity {Ir} W/m² perpendicularly for {tg} hours, and the energy it produces is stored in the battery on the pole. Assuming the battery has no losses, for how many hours can the {PL} W LED lamp shine at night with this energy?",
            "Oben am Mast einer solarbetriebenen Straßenlaterne befindet sich ein Modul mit der Fläche {A} m² und dem Wirkungsgrad {eta} % (Abbildung). Tagsüber erhält das Modul {tg} Stunden lang senkrecht Sonnenlicht der mittleren Intensität {Ir} W/m²; die erzeugte Energie wird im Akku am Mast gespeichert. Der Akku sei verlustfrei. Wie viele Stunden kann die LED-Lampe mit {PL} W nachts mit dieser Energie leuchten?")),
          steps: X((w) => [
            w("1. adım — depolanan enerji: P = I·A·η = {Ir} · {A} · {=eta/100:2} = {=A*Ir*eta/100:1} W; E = P·t = {=A*Ir*eta/100:1} W · {tg} h = {Eg:1} Wh.",
              "Step 1 — stored energy: P = I·A·η = {Ir} · {A} · {=eta/100:2} = {=A*Ir*eta/100:1} W; E = P·t = {=A*Ir*eta/100:1} W · {tg} h = {Eg:1} Wh.",
              "Schritt 1 — gespeicherte Energie: P = I·A·η = {Ir} · {A} · {=eta/100:2} = {=A*Ir*eta/100:1} W; E = P·t = {=A*Ir*eta/100:1} W · {tg} h = {Eg:1} Wh."),
            w("2. adım — yanma süresi: t = E/P<sub>L</sub> = {Eg:1} Wh / {PL} W ≈ {ans:1} h.",
              "Step 2 — operating time: t = E/P<sub>L</sub> = {Eg:1} Wh / {PL} W ≈ {ans:1} h.",
              "Schritt 2 — Leuchtdauer: t = E/P<sub>L</sub> = {Eg:1} Wh / {PL} W ≈ {ans:1} h."),
          ]),
        },
        { // k5: karavan — panel gücü; boş akünün dolma süresi
          vars: { Eb: { values: [1.2, 1.8, 2.4] }, A: { values: [1.5, 2, 2.5] }, Ir: { values: [700, 800, 900, 1000] }, eta: { values: [18, 20, 22] },
            Pk: "A * Ir * eta / 100", ans: "Eb * 1000 / Pk", d1: "Eb * 1000 / (A * Ir)", d2: "Eb * 1000 * eta / 100 / (A * Ir)", d3: "Eb * 3600 / Pk", d4: "Eb * 100 / Pk" },
          where: ["ans <= 10", ...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "h", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir karavanın tavanındaki, verimi %{eta} olan güneş panellerinin toplam alanı {A} m²'dir (şekil). Karavandaki {Eb} kWh'lik akü tamamen boşalmıştır. Panellere {Ir} W/m² şiddetinde güneş ışığı dik düşerse, akünün tamamen dolması için en az kaç saat gerekir? (Dolum kayıpsız kabul edilsin.)",
            "The solar panels, of efficiency {eta}%, on the roof of a caravan have a total area of {A} m² (figure). The {Eb} kWh battery in the caravan is completely empty. If sunlight of intensity {Ir} W/m² falls perpendicularly on the panels, what is the minimum number of hours needed to charge the battery fully? (Assume charging without losses.)",
            "Die Solarmodule mit dem Wirkungsgrad {eta} % auf dem Dach eines Wohnwagens haben zusammen die Fläche {A} m² (Abbildung). Der Akku mit {Eb} kWh im Wohnwagen ist völlig leer. Fällt Sonnenlicht der Intensität {Ir} W/m² senkrecht auf die Module, wie viele Stunden dauert es mindestens, bis der Akku voll ist? (Laden ohne Verluste.)")),
          steps: X((w) => [
            w("1. adım — panel gücü: P = I·A·η = {Ir} · {A} · {=eta/100:2} = {Pk:1} W.",
              "Step 1 — panel power: P = I·A·η = {Ir} · {A} · {=eta/100:2} = {Pk:1} W.",
              "Schritt 1 — Modulleistung: P = I·A·η = {Ir} · {A} · {=eta/100:2} = {Pk:1} W."),
            w("2. adım — dolum süresi: E = {Eb} kWh = {=Eb*1000:0} Wh; t = E/P = {=Eb*1000:0} Wh / {Pk:1} W ≈ {ans:1} h.",
              "Step 2 — charging time: E = {Eb} kWh = {=Eb*1000:0} Wh; t = E/P = {=Eb*1000:0} Wh / {Pk:1} W ≈ {ans:1} h.",
              "Schritt 2 — Ladedauer: E = {Eb} kWh = {=Eb*1000:0} Wh; t = E/P = {=Eb*1000:0} Wh / {Pk:1} W ≈ {ans:1} h."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-modern-led-bant-zor: (1) bant aralığı ↔ foton enerjisi / dalga boyu (λ = 1240/E_g), (2) akım / ışık gücü → foton sayısı, güç, verim ----------
  { // aile modern-led-bant
    // bant şeması: üstte iletim, altta değerlik bandı; aralıkta elektron iniyor, foton çıkıyor
    const bantSemasi = (f, s, x, y, w, Eg) => {
      s.add(f.rect(x, y, w, 20, "thead"), f.rect(x, y, w, 20, "ln"), f.rect(x, y + 82, w, 20, "liq2"), f.rect(x, y + 82, w, 20, "ln"),
        f.text(x + w / 2, y + 10, FC(f, "iletim bandı", "conduction band", "Leitungsband"), { size: 10 }), f.text(x + w / 2, y + 92, FC(f, "değerlik bandı", "valence band", "Valenzband"), { size: 10 }));
      s.add(f.circle(x + 24, y + 26, 4, "obj"), f.text(x + 24, y + 26, "−", { size: 8 }), f.arrow(x + 24, y + 32, x + 24, y + 78, "ln", 7), f.dimV(x + 8, y + 20, y + 82, Eg, true, true));
      s.add(isik(f, x + 32, y + 51, x + w + 2, y + 51));
    };
    const figs = {
      1: (v, f) => { // kırmızı gösterge LED'i + bant şeması
        const s = f.svg(340, 212);
        s.add(f.rect(30, 132, 120, 50, "obj", 6), led(f, 90, 106, 22, 1, "lamp"), f.text(90, 198, FC(f, "cihaz paneli", "device panel", "Gerätefront"), { cls: "mut", size: 11 }));
        s.add(isik(f, 76, 70, 46, 44), isik(f, 90, 66, 90, 32), isik(f, 104, 70, 134, 44));
        bantSemasi(f, s, 196, 34, 120, "E_g = " + f.$("Eg") + " eV");
        lejant(f, s, 40, 148, ["I = " + f.$("I") + " mA", "η = " + yz(f, "eta")], 18, 12);
        return s;
      },
      2: (v, f) => { // trafik lambası: yeşil bölmede LED kümesi yanıyor
        const s = f.svg(340, 210), x = 96;
        s.add(f.rect(x - 34, 14, 68, 186, "obj", 12), f.circle(x, 50, 22, "ghost"), f.circle(x, 106, 22, "ghost"), f.circle(x, 162, 22, "obj"));
        for (const [dx, dy] of [[0, 0], [-10, -8], [10, -8], [-10, 8], [10, 8], [0, -16], [0, 16], [-17, 0], [17, 0]]) s.add(f.circle(x + dx, 162 + dy, 3.2, "lamp"));
        s.add(isik(f, x + 38, 150, x + 110, 122), isik(f, x + 40, 162, x + 114, 162), isik(f, x + 38, 174, x + 110, 198));
        s.add(f.text(x - 44, 162, FC(f, "yeşil", "green", "grün"), { a: "end", cls: "mut", size: 11 }));
        lejant(f, s, 220, 56, ["λ = " + f.$("lam") + " nm", "P = " + f.$("Pt") + " W"], 24, 13);
        return s;
      },
      3: (v, f) => { // mavi LED çipi devrede: pil + ampermetre, ışık fotometreye
        const s = f.svg(340, 200), y1 = 84, y2 = 172, x1 = 30, x2 = 200;
        s.add(f.polyline([[x1, y1], [100, y1]]), f.diyot(100, y1, { b: 22 }), f.polyline([[122, y1], [x2, y1], [x2, 116]]), f.ampermetre(x2, 128), f.polyline([[x2, 140], [x2, y2], [130, y2]]),
          f.battery(90, y2, 130, y2), f.polyline([[90, y2], [x1, y2], [x1, y1]]));
        s.add(f.arrow(106, 66, 118, 52, "acc", 6), f.arrow(114, 70, 126, 56, "acc", 6), isik(f, 130, 50, 226, 40));
        s.add(f.rect(230, 18, 96, 44, "obj", 6), f.text(278, 32, FC(f, "fotometre", "photometer", "Photometer"), { size: 11, cls: "mut" }), f.text(278, 50, "N = " + f.$("N") + "·10¹⁷ /s", { size: 12 }));
        s.add(f.text(110, 104, "E_g = " + f.$("Eg") + " eV", { size: 12, halo: true }), f.text(110, y2 + 20, "V = " + f.$("V") + " V", { size: 12, halo: true }), f.text(x2 + 18, 128, "I = " + f.$("I") + " mA", { a: "start", size: 12, halo: true }));
        return s;
      },
      4: (v, f) => { // TV kumandası: ucundaki IR LED'den görünmez ışın televizyona
        const s = f.svg(340, 190);
        s.add(f.rect(24, 64, 150, 44, "obj", 20));
        for (let i = 0; i < 4; i++) s.add(f.circle(54 + i * 24, 80, 5, "obj"), f.circle(54 + i * 24, 94, 4, "ghost"));
        s.add(f.path("M 174 78 L 184 78 Q 194 86 184 94 L 174 94 Z", "lamp"), f.text(184, 54, "IR LED", { size: 11, cls: "mut" }));
        s.add(f.line(196, 86, 254, 86, "dash"), f.line(196, 78, 254, 66, "dash"), f.line(196, 94, 254, 106, "dash"), f.arrow(240, 86, 256, 86, "ln", 7), f.text(226, 118, "λ = ?", { cls: "b", halo: true }));
        s.add(f.rect(258, 30, 72, 96, "obj", 4), f.rect(264, 36, 60, 74, "thead"), f.circle(320, 118, 3, "dot"), f.line(294, 126, 294, 140), f.line(278, 140, 310, 140));
        lejant(f, s, 24, 140, ["I = " + f.$("I") + " mA,  η = " + yz(f, "eta"), "P = " + f.$("P", 2) + " mW"], 22, 12);
        return s;
      },
      5: (v, f) => { // UV LED sterilizatör: kapakta ters LED, altta diş fırçası başı
        const s = f.svg(340, 200);
        s.add(f.rect(90, 14, 160, 30, "obj", 8), led(f, 170, 44, 0, -1, "liq3"));
        s.add(isik(f, 160, 82, 130, 140), isik(f, 170, 84, 170, 142), isik(f, 180, 82, 210, 140));
        s.add(f.rect(100, 148, 140, 12, "obj", 6), f.rect(130, 138, 60, 10, "ghost", 3), f.rect(240, 150, 70, 8, "obj", 4), f.rect(84, 160, 172, 30, "ghost", 6));
        s.add(f.text(270, 172, FC(f, "fırça başı", "brush head", "Bürstenkopf"), { cls: "mut", size: 11 }), f.text(258, 30, "UV LED", { a: "start", cls: "mut", size: 11 }));
        lejant(f, s, 12, 60, ["E_g = " + f.$("Eg") + " eV", "P = " + f.$("Po") + " mW", "t = " + f.$("t") + " s"], 22, 12);
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-led-bant-zor", subject: "fizik", topic: "modern", grade: 12, level: 3,
      aile: "modern-led-bant", outcome: "FİZ.12.4.4",
      celdiriciIsaret: true,
      unit: "mW", decimals: 2,
      scenarios: [
        { // k1: kırmızı gösterge LED'i — E_g → foton enerjisi (λ, kırmızı); akım + verim → foton sayısı → ışık gücü
          vars: { Eg: { values: [1.85, 1.9, 1.95, 2] }, I: { values: [10, 15, 20] }, eta: { values: [10, 15, 20] }, lam: "1240 / Eg",
            ans: "eta / 100 * I * Eg", d1: "I * Eg", d2: "eta / 100 * I / Eg", d3: "eta / 100 * I * Eg * 1.6", d4: "(1 - eta / 100) * I * Eg" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "mW", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir cihazın açık/kapalı göstergesindeki kırmızı LED'in yarı iletkeninin bant aralığı (yasak enerji aralığı) E<sub>g</sub> = {Eg} eV'tur (şekil). LED'den {I} mA akım geçiyor ve LED'den geçen elektronların %{eta} kadarı dışarı birer foton yayıyor. Fotonların enerjisi bant aralığına eşit alınırsa, LED'in ışık gücü kaç mW'tır? (" + HC.tr + ")",
            "The semiconductor of the red LED in the on/off indicator of a device has a band gap of E<sub>g</sub> = {Eg} eV (figure). A current of {I} mA flows through the LED, and {eta}% of the electrons passing through it each send one photon out. Taking the photon energy equal to the band gap, what is the light output of the LED, in mW? (" + HC.en + ")",
            "Der Halbleiter der roten LED in der Betriebsanzeige eines Geräts hat die Bandlücke E<sub>g</sub> = {Eg} eV (Abbildung). Durch die LED fließt der Strom {I} mA, und {eta} % der hindurchfließenden Elektronen senden je ein Photon nach außen. Die Photonenenergie sei gleich der Bandlücke. Wie groß ist die Lichtleistung der LED in mW? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — bant aralığından foton: E<sub>foton</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J; λ = 1240/{Eg} ≈ {lam:0} nm (kırmızı).",
              "Step 1 — photon from the band gap: E<sub>photon</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J; λ = 1240/{Eg} ≈ {lam:0} nm (red).",
              "Schritt 1 — Photon aus der Bandlücke: E<sub>Photon</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J; λ = 1240/{Eg} ≈ {lam:0} nm (rot)."),
            w("2. adım — foton sayısı ve güç: n = I/e = {I}·10⁻³ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹⁶ elektron/s; N = %{eta} · n ≈ {=eta/100*I/1.6:3}·10¹⁶ foton/s; P = N·E<sub>foton</sub> ≈ {ans:2}·10⁻³ W = {ans:2} mW.",
              "Step 2 — number of photons and power: n = I/e = {I}·10⁻³ A / 1.6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹⁶ electrons/s; N = {eta}% · n ≈ {=eta/100*I/1.6:3}·10¹⁶ photons/s; P = N·E<sub>photon</sub> ≈ {ans:2}·10⁻³ W = {ans:2} mW.",
              "Schritt 2 — Photonenzahl und Leistung: n = I/e = {I}·10⁻³ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹⁶ Elektronen/s; N = {eta} % · n ≈ {=eta/100*I/1.6:3}·10¹⁶ Photonen/s; P = N·E<sub>Photon</sub> ≈ {ans:2}·10⁻³ W = {ans:2} mW."),
          ]),
        },
        { // k2: yeşil trafik lambası — ölçülen λ → bant aralığı (foton enerjisi); toplam ışık gücü → saniyedeki foton sayısı
          vars: { lam: { values: [505, 520, 530] }, Pt: { values: [1, 1.5, 2] }, Eg: "1240 / lam",
            ans: "Pt * lam / 198.4", d1: "ans * 2.56", d2: "Pt * Eg / 1.6", d3: "ans / 10", d4: "ans * 10" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10¹⁸", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir trafik lambasının yeşil ışığı, InGaN yarı iletkenli LED'lerden oluşan bir modülden gelir (şekil). Ölçümle ışığın dalga boyu {lam} nm, modülün yaydığı toplam ışık gücü {Pt} W bulunuyor. Fotonların enerjisini LED'lerin bant aralığına eşit alarak önce bant aralığını bulunuz; modül saniyede kaç foton yayar? (" + HC.tr + ")",
            "The green light of a traffic light comes from a module of LEDs made of the semiconductor InGaN (figure). Measurements give a wavelength of {lam} nm and a total light output of {Pt} W for the module. Taking the photon energy equal to the band gap of the LEDs, first find the band gap; how many photons does the module emit per second? (" + HC.en + ")",
            "Das grüne Licht einer Ampel stammt aus einem Modul aus LEDs mit dem Halbleiter InGaN (Abbildung). Gemessen werden die Wellenlänge {lam} nm und die gesamte Lichtleistung {Pt} W des Moduls. Die Photonenenergie sei gleich der Bandlücke der LEDs; bestimmen Sie zuerst die Bandlücke. Wie viele Photonen sendet das Modul pro Sekunde aus? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — bant aralığı: E<sub>g</sub> ≈ E<sub>foton</sub> = 1240/{lam} ≈ {Eg:3} eV = {=Eg*1.6:3}·10⁻¹⁹ J.",
              "Step 1 — band gap: E<sub>g</sub> ≈ E<sub>photon</sub> = 1240/{lam} ≈ {Eg:3} eV = {=Eg*1.6:3}·10⁻¹⁹ J.",
              "Schritt 1 — Bandlücke: E<sub>g</sub> ≈ E<sub>Photon</sub> = 1240/{lam} ≈ {Eg:3} eV = {=Eg*1.6:3}·10⁻¹⁹ J."),
            w("2. adım — foton sayısı: N = P/E<sub>foton</sub> = {Pt} W / {=Eg*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁸ foton/s.",
              "Step 2 — number of photons: N = P/E<sub>photon</sub> = {Pt} W / {=Eg*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁸ photons/s.",
              "Schritt 2 — Photonenzahl: N = P/E<sub>Photon</sub> = {Pt} W / {=Eg*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁸ Photonen/s."),
          ]),
        },
        { // k3: LED ampulün mavi çipi — foton sayısı × E_g → ışık gücü; V·I → elektrik gücü; oran → verim (%)
          vars: { N: { values: [2, 3, 4] }, I: { values: [150, 200, 350] }, V: { values: [3, 3.2] }, Eg: { values: [2.6, 2.7, 2.8] }, lam: "1240 / Eg",
            Po: "N * Eg * 16", Pe: "V * I", ans: "Po / Pe * 100", d1: "Po / I * 100", d2: "N * 16 / Pe * 100", d3: "Po / Pe * 10", d4: "100 - ans" },
          where: ["ans >= 12", "ans <= 60", ...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "%", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir LED ampulün içindeki mavi LED çipinin yarı iletkeninin bant aralığı {Eg} eV'tur. Çip {V} V gerilim altında {I} mA akım çekiyor ve bir fotometre çipin saniyede {N}·10¹⁷ foton yaydığını ölçüyor (şekil). Fotonların enerjisi bant aralığına eşit alınırsa, çipin elektrik gücünü ışık gücüne dönüştürme verimi yüzde kaçtır? (" + HC.tr + ")",
            "The semiconductor of the blue LED chip inside an LED bulb has a band gap of {Eg} eV. The chip draws a current of {I} mA at a voltage of {V} V, and a photometer measures that it emits {N}·10¹⁷ photons per second (figure). Taking the photon energy equal to the band gap, what percentage of the electrical power does the chip turn into light power? (" + HC.en + ")",
            "Der Halbleiter des blauen LED-Chips in einer LED-Lampe hat die Bandlücke {Eg} eV. Der Chip nimmt bei der Spannung {V} V den Strom {I} mA auf, und ein Photometer misst, dass er pro Sekunde {N}·10¹⁷ Photonen aussendet (Abbildung). Die Photonenenergie sei gleich der Bandlücke. Wie viel Prozent der elektrischen Leistung wandelt der Chip in Lichtleistung um? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — ışık gücü: E<sub>foton</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J (λ = 1240/{Eg} ≈ {lam:0} nm, mavi); P<sub>ışık</sub> = N·E<sub>foton</sub> = {N}·10¹⁷ · {=Eg*1.6:3}·10⁻¹⁹ ≈ {Po:1} mW.",
              "Step 1 — light power: E<sub>photon</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J (λ = 1240/{Eg} ≈ {lam:0} nm, blue); P<sub>light</sub> = N·E<sub>photon</sub> = {N}·10¹⁷ · {=Eg*1.6:3}·10⁻¹⁹ ≈ {Po:1} mW.",
              "Schritt 1 — Lichtleistung: E<sub>Photon</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J (λ = 1240/{Eg} ≈ {lam:0} nm, blau); P<sub>Licht</sub> = N·E<sub>Photon</sub> = {N}·10¹⁷ · {=Eg*1.6:3}·10⁻¹⁹ ≈ {Po:1} mW."),
            w("2. adım — verim: P<sub>e</sub> = V·I = {V} V · {I} mA = {Pe:0} mW; verim = P<sub>ışık</sub>/P<sub>e</sub> = {Po:1} / {Pe:0} ≈ %{ans:1}.",
              "Step 2 — efficiency: P<sub>e</sub> = V·I = {V} V · {I} mA = {Pe:0} mW; efficiency = P<sub>light</sub>/P<sub>e</sub> = {Po:1} / {Pe:0} ≈ {ans:1}%.",
              "Schritt 2 — Wirkungsgrad: P<sub>e</sub> = U·I = {V} V · {I} mA = {Pe:0} mW; Wirkungsgrad = P<sub>Licht</sub>/P<sub>e</sub> = {Po:1} / {Pe:0} ≈ {ans:1} %."),
          ]),
        },
        { // k4: TV kumandasının IR LED'i — akım + verim → foton sayısı; ışık gücü / foton sayısı → foton enerjisi (E_g) → λ (ters)
          vars: { I: { values: [40, 80, 100] }, eta: { values: [15, 20, 25] }, Eh: { values: [1.31, 1.38, 1.42, 1.46] }, P: "eta / 100 * I * Eh",
            ans: "1240 * eta / 100 * I / P", d1: "1240 * I / P", d2: "1240 * P / (eta / 100 * I)", d3: "ans / 1.6", d4: "ans * 1.6" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          answer: "ans", unit: "nm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir televizyon kumandasının ucundaki kızılötesi LED'den, tuşa basıldığında {I} mA akım geçiyor; LED'den geçen elektronların %{eta} kadarı dışarı birer foton yayıyor. LED'in ışık gücü {P:2} mW ölçülüyor (şekil). Foton enerjisi LED'in bant aralığına eşit alınırsa, LED'in yaydığı ışığın dalga boyu kaç nm'dir? (" + HC.tr + ")",
            "When a button is pressed, a current of {I} mA flows through the infrared LED at the tip of a TV remote control; {eta}% of the electrons passing through the LED each send one photon out. The light output of the LED is measured as {P:2} mW (figure). Taking the photon energy equal to the band gap of the LED, what is the wavelength of the emitted light, in nm? (" + HC.en + ")",
            "Wird eine Taste gedrückt, fließt durch die Infrarot-LED an der Spitze einer Fernbedienung der Strom {I} mA; {eta} % der hindurchfließenden Elektronen senden je ein Photon nach außen. Die Lichtleistung der LED wird zu {P:2} mW gemessen (Abbildung). Die Photonenenergie sei gleich der Bandlücke der LED. Welche Wellenlänge in nm hat das ausgesandte Licht? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — foton sayısı: n = I/e = {I}·10⁻³ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹⁶ elektron/s; N = %{eta} · n ≈ {=eta/100*I/1.6:3}·10¹⁶ foton/s.",
              "Step 1 — number of photons: n = I/e = {I}·10⁻³ A / 1.6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹⁶ electrons/s; N = {eta}% · n ≈ {=eta/100*I/1.6:3}·10¹⁶ photons/s.",
              "Schritt 1 — Photonenzahl: n = I/e = {I}·10⁻³ A / 1,6·10⁻¹⁹ C ≈ {=I/1.6:3}·10¹⁶ Elektronen/s; N = {eta} % · n ≈ {=eta/100*I/1.6:3}·10¹⁶ Photonen/s."),
            w("2. adım — bant aralığı ve dalga boyu: E<sub>foton</sub> = P/N = {P:2}·10⁻³ W / {=eta/100*I/1.6:3}·10¹⁶ s⁻¹ ≈ {=P/(eta/100*I)*1.6:3}·10⁻¹⁹ J = {=P/(eta/100*I):2} eV ≈ E<sub>g</sub>; λ = 1240/{=P/(eta/100*I):2} ≈ {ans:0} nm (kızılötesi).",
              "Step 2 — band gap and wavelength: E<sub>photon</sub> = P/N = {P:2}·10⁻³ W / {=eta/100*I/1.6:3}·10¹⁶ s⁻¹ ≈ {=P/(eta/100*I)*1.6:3}·10⁻¹⁹ J = {=P/(eta/100*I):2} eV ≈ E<sub>g</sub>; λ = 1240/{=P/(eta/100*I):2} ≈ {ans:0} nm (infrared).",
              "Schritt 2 — Bandlücke und Wellenlänge: E<sub>Photon</sub> = P/N = {P:2}·10⁻³ W / {=eta/100*I/1.6:3}·10¹⁶ s⁻¹ ≈ {=P/(eta/100*I)*1.6:3}·10⁻¹⁹ J = {=P/(eta/100*I):2} eV ≈ E<sub>g</sub>; λ = 1240/{=P/(eta/100*I):2} ≈ {ans:0} nm (infrarot)."),
          ]),
        },
        { // k5: diş fırçası sterilizatörünün UV LED'i — E_g → λ (morötesi) ve foton enerjisi; P·t → toplam foton sayısı
          vars: { Eg: { values: [3.4, 3.9, 4.4] }, Po: { values: [5, 10, 20] }, t: { values: [10, 30, 60] }, lam: "1240 / Eg",
            ans: "Po * t / (Eg * 16)", d1: "Po / (Eg * 16)", d2: "Po * t * 60 / (Eg * 16)", d3: "Po * t / (Eg * 1.6)", d4: "Po * t * Eg / 16" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10¹⁷", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir diş fırçası sterilizatörünün kapağındaki UV LED'in yarı iletkeninin bant aralığı {Eg} eV'tur. LED, {Po} mW ışık gücüyle {t} s boyunca fırça başını aydınlatıyor (şekil). Fotonların enerjisi bant aralığına eşit ve ışığın tamamı fırça başına ulaşıyor kabul edilirse, bu sürede fırça başına kaç foton ulaşır? (" + HC.tr + ")",
            "The semiconductor of the UV LED in the lid of a toothbrush steriliser has a band gap of {Eg} eV. The LED illuminates the brush head with a light output of {Po} mW for {t} s (figure). Assuming the photon energy equals the band gap and all the light reaches the brush head, how many photons reach the brush head during this time? (" + HC.en + ")",
            "Der Halbleiter der UV-LED im Deckel eines Zahnbürsten-Sterilisators hat die Bandlücke {Eg} eV. Die LED beleuchtet den Bürstenkopf {t} s lang mit der Lichtleistung {Po} mW (Abbildung). Die Photonenenergie sei gleich der Bandlücke, und das gesamte Licht erreiche den Bürstenkopf. Wie viele Photonen erreichen den Bürstenkopf in dieser Zeit? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — foton enerjisi ve dalga boyu: E<sub>foton</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J; λ = 1240/{Eg} ≈ {lam:0} nm (morötesi, UV).",
              "Step 1 — photon energy and wavelength: E<sub>photon</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J; λ = 1240/{Eg} ≈ {lam:0} nm (ultraviolet, UV).",
              "Schritt 1 — Photonenenergie und Wellenlänge: E<sub>Photon</sub> ≈ E<sub>g</sub> = {Eg} eV = {=Eg*1.6:3}·10⁻¹⁹ J; λ = 1240/{Eg} ≈ {lam:0} nm (ultraviolett, UV)."),
            w("2. adım — foton sayısı: ışık enerjisi E = P·t = {Po}·10⁻³ W · {t} s = {=Po*t/1000:2} J; N = E/E<sub>foton</sub> = {=Po*t/1000:2} J / {=Eg*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁷.",
              "Step 2 — number of photons: light energy E = P·t = {Po}·10⁻³ W · {t} s = {=Po*t/1000:2} J; N = E/E<sub>photon</sub> = {=Po*t/1000:2} J / {=Eg*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁷.",
              "Schritt 2 — Photonenzahl: Lichtenergie E = P·t = {Po}·10⁻³ W · {t} s = {=Po*t/1000:2} J; N = E/E<sub>Photon</sub> = {=Po*t/1000:2} J / {=Eg*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁷."),
          ]),
        },
      ],
    });
  }
})();
