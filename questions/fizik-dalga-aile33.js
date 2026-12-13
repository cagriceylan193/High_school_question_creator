// FİZİK · dalga (12. sınıf) — kırınım ağı, iki kaynaklı girişim çizgileri, tek yarıkta karanlık doğrultuları (issue #21, aile33).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile33.js) yeniden hesaplar.
// Şekiller: figures.js → kirinimDuzenek, yansimaAgi, ciftKaynakSahne.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  // adım adım çözüm: st([tr, en, de], [tr, en, de], …)
  const st = (...rows) => X((w) => rows.map((r) => w(r[0], r[1], r[2])));
  const derece = (x) => (Math.asin(Math.min(1, Math.max(0, x))) * 180) / Math.PI;
  const sinir = (x, a, b) => Math.max(a, Math.min(b, x));
  const CIZ = { tr: "çizgi/mm", en: "lines/mm", de: "Linien/mm" };
  const cizEt = (f) => FC(f, "çizgi/mm", "lines/mm", "Linien/mm");
  const SINIF = { celdiriciIsaret: true, subject: "fizik", topic: "dalga", grade: 12 };
  // yuvarlama sınırında (…5) kalan değerleri ele: e·k'nin kesir kısmı 0,5'e yakın olmasın (k = 10^ondalık)
  const yarimDegil = (e, k) => `abs(${k} * (${e}) - floor(${k} * (${e})) - 0.5) > 0.02`;

  // ======================================================================================
  // fiz12-dalga-kirinim-agi-kolay: d·sinθ = n·λ, d = 1/N (doğrudan)
  // ======================================================================================
  QB.add({
    ...SINIF, id: "fiz12-dalga-kirinim-agi-kolay", level: 1, aile: "dalga-kirinim-agi", outcome: "FİZ.12.3.4",
    unit: "", decimals: 3,
    scenarios: [
      { // k1: geçirgen ağ + lazer, n. mertebe
        vars: { N: { values: [100, 200, 300, 400, 500, 600] }, lam: { values: [450, 520, 650] }, n: { values: [1, 2, 3] }, s: "n * lam * N / 1000000" },
        where: ["s >= 0.1", "s <= 0.9", "(n + 1) * s / n <= 0.95"],
        answer: "s",
        distractors: ["(n - 0.5) * lam * N / 1000000", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)", "(n + 1) * s / n", "(n + 0.5) * s / n", "s / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lazer", kaynakEt: "λ = " + f.$("lam") + " nm", xb: 150, engel: "ag", ny: 70, dPx: sinir(2400 / v.N, 4, 20),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), engelEtAlt: true, isinlar: [{ aci: 32, et: "n = " + f.$("n"), cift: true }], aciEt: "θ", merkez: true, perde: 318 }));
          return s;
        },
        text: X((w) => w("Bir kırınım ağının her milimetresinde {N} çizgi vardır. Ağa dik gönderilen, dalga boyu {lam} nm olan tek renkli lazer ışığının {n}. mertebe aydınlık saçağının doğrultusu, merkez doğrultusuyla θ açısı yapıyor. Buna göre sinθ kaçtır? (1 mm = 10⁶ nm)",
          "A diffraction grating has {N} lines per millimetre. Monochromatic laser light of wavelength {lam} nm falls on it at normal incidence. The direction of the order-{n} bright fringe makes an angle θ with the central direction. What is sinθ? (1 mm = 10⁶ nm)",
          "Ein Beugungsgitter hat {N} Linien pro Millimeter. Einfarbiges Laserlicht der Wellenlänge {lam} nm fällt senkrecht darauf. Die Richtung des hellen Maximums {n}. Ordnung schließt mit der Mittelrichtung den Winkel θ ein. Wie groß ist sinθ? (1 mm = 10⁶ nm)")),
        steps: st(["Yarık aralığı d = 1/N = 1/{N} mm = 10⁶/{N} nm ≈ {=1000000/N:1} nm.", "Slit spacing d = 1/N = 1/{N} mm = 10⁶/{N} nm ≈ {=1000000/N:1} nm.", "Spaltabstand d = 1/N = 1/{N} mm = 10⁶/{N} nm ≈ {=1000000/N:1} nm."],
          ["d·sinθ = n·λ → sinθ = n·λ/d = {n} · {lam} · {N} / 10⁶ = {s:3}.", "d·sinθ = n·λ → sinθ = n·λ/d = {n} · {lam} · {N} / 10⁶ = {s:3}.", "d·sinθ = n·λ → sinθ = n·λ/d = {n} · {lam} · {N} / 10⁶ = {s:3}."]),
      },
      { // k2: CD/DVD yüzeyi — yansıtıcı ağ
        vars: { disk: { values: [1, 2] }, dd: "if(disk == 1, 1.6, 0.74)", lam: { values: [405, 450, 532, 650, 780] }, n: { values: [1, 2] }, s: "n * lam / (1000 * dd)" },
        where: ["s >= 0.1", "s <= 0.9", "(n + 0.5) * s / n <= 0.98", yarimDegil("s", 1000)],
        answer: "s",
        distractors: ["(n + 0.5) * s / n", "s / 2", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)", "s / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.yansimaAgi({ x1: 30, x2: 310, y0: 160, xc: 170, ytop: 26, dPx: 8 * v.dd, yuzeyEt: v.disk === 1 ? FC(f, "CD yüzeyi", "CD surface", "CD-Oberfläche") : FC(f, "DVD yüzeyi", "DVD surface", "DVD-Oberfläche"),
            dEt: "d = " + f.n(v.dd, 2) + " µm", lazerEt: "λ = " + f.$("lam") + " nm", isinlar: [{ aci: 35, et: "n = " + f.$("n"), cift: true }], aciEt: "θ" }));
          return s;
        },
        text: X((w) => w("Bir {if:disk==1|CD|DVD} diskinin yansıtıcı yüzeyindeki komşu izler arası uzaklık d = {=dd:2} µm'dir; yüzey yansıtıcı bir kırınım ağı gibi davranır. Yüzeye dik gönderilen {lam} nm dalga boylu lazer ışığının yansıyan {n}. mertebe aydınlık demeti, yüzeyin normaliyle θ açısı yapıyor. Buna göre sinθ kaçtır? (1 µm = 1000 nm)",
          "On the reflective surface of a {if:disk==1|CD|DVD} the spacing of neighbouring tracks is d = {=dd:2} µm, so the surface acts as a reflection grating. Laser light of wavelength {lam} nm is shone perpendicularly onto it. The reflected bright beam of order {n} makes an angle θ with the normal to the surface. What is sinθ? (1 µm = 1000 nm)",
          "Auf der spiegelnden Oberfläche einer {if:disk==1|CD|DVD} beträgt der Abstand benachbarter Spuren d = {=dd:2} µm; die Oberfläche wirkt wie ein Reflexionsgitter. Laserlicht der Wellenlänge {lam} nm fällt senkrecht auf sie. Das reflektierte helle Bündel {n}. Ordnung schließt mit dem Lot auf der Oberfläche den Winkel θ ein. Wie groß ist sinθ? (1 µm = 1000 nm)")),
        steps: st(["d = {=dd:2} µm = {=1000*dd:0} nm; yansıtıcı ağda da aydınlık koşulu d·sinθ = n·λ'dır.", "d = {=dd:2} µm = {=1000*dd:0} nm; for a reflection grating the bright condition is also d·sinθ = n·λ.", "d = {=dd:2} µm = {=1000*dd:0} nm; auch beim Reflexionsgitter gilt für Maxima d·sinθ = n·λ."],
          ["sinθ = n·λ/d = {n} · {lam} / {=1000*dd:0} = {s:3}.", "sinθ = n·λ/d = {n} · {lam} / {=1000*dd:0} = {s:3}.", "sinθ = n·λ/d = {n} · {lam} / {=1000*dd:0} = {s:3}."]),
      },
      { // k3: spektrometre — görülebilecek en yüksek mertebe
        vars: { N: { values: [300, 400, 500, 600, 700, 800] }, lam: { values: [410, 434, 486, 589, 656] }, r: "1000000 / (N * lam)", nm: "floor(r)" },
        where: ["nm >= 2", "r - floor(r) > 0.05", "r - floor(r) < 0.95"],
        answer: "nm", unit: "", decimals: 0,
        distractors: ["nm + 1", "2 * nm + 1", "2 * nm", "nm - 1"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lamba", kaynakEt: "λ = " + f.$("lam") + " nm", xb: 150, engel: "ag", ny: 70, dPx: sinir(2400 / v.N, 4, 20),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), engelEtAlt: true, isinlar: [{ aci: 62, et: FC(f, "n_{maks}", "n_{max}", "n_{max}") }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir spektrometrede, milimetresinde {N} çizgi bulunan kırınım ağına bir gaz lambasından gelen {lam} nm dalga boylu ışık dik gönderiliyor. Dürbün, merkez doğrultusunun bir yanında bu ışığın aydınlık saçaklarını arıyor. Görülebilecek en yüksek mertebe n<sub>maks</sub> kaçtır?",
          "In a spectrometer, light of wavelength {lam} nm from a gas lamp falls at normal incidence on a grating with {N} lines per millimetre. The telescope looks for the bright fringes of this light on one side of the central direction. What is the highest order n<sub>max</sub> that can be seen?",
          "In einem Spektrometer fällt Licht der Wellenlänge {lam} nm aus einer Gaslampe senkrecht auf ein Gitter mit {N} Linien pro Millimeter. Das Fernrohr sucht auf einer Seite der Mittelrichtung die hellen Maxima dieses Lichts. Welches ist die höchste sichtbare Ordnung n<sub>max</sub>?")),
        steps: st(["d = 10⁶/{N} nm ≈ {=1000000/N:1} nm; bir mertebenin görülmesi için sinθ = n·λ/d < 1 olmalıdır.", "d = 10⁶/{N} nm ≈ {=1000000/N:1} nm; an order can be seen only if sinθ = n·λ/d < 1.", "d = 10⁶/{N} nm ≈ {=1000000/N:1} nm; eine Ordnung ist nur sichtbar, wenn sinθ = n·λ/d < 1 gilt."],
          ["n < d/λ = {=1000000/N:1} / {lam} ≈ {=r:2}; n tam sayı olduğundan n<sub>maks</sub> = {nm}.", "n < d/λ = {=1000000/N:1} / {lam} ≈ {=r:2}; n is a whole number, so n<sub>max</sub> = {nm}.", "n < d/λ = {=1000000/N:1} / {lam} ≈ {=r:2}; n ist ganzzahlig, also n<sub>max</sub> = {nm}."]),
      },
      { // k4: mikrodalga + metal çubuk dizisi (cm mertebesinde ağ)
        vars: { f: { values: [7.5, 10, 12.5, 15, 20] }, d: { values: [4, 5, 6, 8, 10, 12] }, lm: "30 / f", s: "lm / d" },
        where: ["s >= 0.1", "s <= 0.475", "abs(round(1000 * s) - 1000 * s) < 0.000001"],
        answer: "s",
        distractors: ["2 * s", "s / 2", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)", "s / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "verici", kaynakEt: "f = " + f.$("f") + " GHz", lamPx: 4 * v.lm, xb: 150, engel: "cubuk", ny: 72, dPx: 4 * v.d,
            engelEt: "d = " + f.$("d") + " cm", isinlar: [{ aci: 30, et: "n = 1", cift: true }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir mikrodalga verici {f} GHz frekanslı dalgalar yayıyor. Dalgalar, aralarında {d} cm bulunan paralel metal çubuklardan oluşan bir diziye dik geliyor; dizi bir kırınım ağı gibi davranır. Birinci mertebe kuvvetli sinyal doğrultusu merkez doğrultusuyla θ açısı yapıyor. Buna göre sinθ kaçtır? (c = 3·10⁸ m/s)",
          "A microwave transmitter emits waves of frequency {f} GHz. The waves fall perpendicularly on a row of parallel metal rods {d} cm apart; the row acts as a diffraction grating. The first-order direction of strong signal makes an angle θ with the central direction. What is sinθ? (c = 3·10⁸ m/s)",
          "Ein Mikrowellensender strahlt Wellen der Frequenz {f} GHz ab. Die Wellen treffen senkrecht auf eine Reihe paralleler Metallstäbe im Abstand {d} cm; die Reihe wirkt wie ein Beugungsgitter. Die Richtung des starken Signals 1. Ordnung schließt mit der Mittelrichtung den Winkel θ ein. Wie groß ist sinθ? (c = 3·10⁸ m/s)")),
        steps: st(["λ = c/f = 3·10⁸ / ({f}·10⁹) m = {=lm:1} cm.", "λ = c/f = 3·10⁸ / ({f}·10⁹) m = {=lm:1} cm.", "λ = c/f = 3·10⁸ / ({f}·10⁹) m = {=lm:1} cm."],
          ["Birinci mertebe: d·sinθ = 1·λ → sinθ = {=lm:1} / {d} = {s:3}.", "First order: d·sinθ = 1·λ → sinθ = {=lm:1} / {d} = {s:3}.", "1. Ordnung: d·sinθ = 1·λ → sinθ = {=lm:1} / {d} = {s:3}."]),
      },
      { // k5: beyaz ışık — iki rengin aynı mertebede sinθ farkı
        vars: { N: { values: [200, 300, 400, 500, 600] }, l1: { values: [400, 450, 480] }, l2: { values: [600, 650, 700] }, n: { values: [1, 2] },
          s1: "n * l1 * N / 1000000", s2: "n * l2 * N / 1000000", ds: "s2 - s1" },
        where: ["s2 <= 0.9", "ds >= 0.05", "s1 + s2 <= 0.98"],
        answer: "ds",
        distractors: ["s2", "s1 + s2", "ds / n", "(n + 1) * ds / n", "s1", "ds / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lamba", kaynakEt: FC(f, "beyaz ışık", "white light", "weißes Licht"), xb: 150, engel: "ag", ny: 70, dPx: sinir(2400 / v.N, 4, 20),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), engelEtAlt: true, isinlar: [{ aci: 38, et: "λ_2" }, { aci: 18, et: "λ_1" }], merkez: true }));
          return s;
        },
        text: X((w) => w("Beyaz ışık, milimetresinde {N} çizgi olan bir kırınım ağına dik gönderiliyor. Oluşan tayfın {n}. mertebesinde dalga boyu λ<sub>1</sub> = {l1} nm olan ışık merkez doğrultusuyla θ<sub>1</sub>, λ<sub>2</sub> = {l2} nm olan ışık θ<sub>2</sub> açısı yapıyor. Buna göre sinθ<sub>2</sub> − sinθ<sub>1</sub> farkı kaçtır?",
          "White light falls at normal incidence on a grating with {N} lines per millimetre. In order {n} of the spectrum, light of wavelength λ<sub>1</sub> = {l1} nm makes an angle θ<sub>1</sub> with the central direction and light of λ<sub>2</sub> = {l2} nm makes an angle θ<sub>2</sub>. What is the difference sinθ<sub>2</sub> − sinθ<sub>1</sub>?",
          "Weißes Licht fällt senkrecht auf ein Gitter mit {N} Linien pro Millimeter. In der {n}. Ordnung des Spektrums schließt Licht der Wellenlänge λ<sub>1</sub> = {l1} nm mit der Mittelrichtung den Winkel θ<sub>1</sub> ein, Licht mit λ<sub>2</sub> = {l2} nm den Winkel θ<sub>2</sub>. Wie groß ist die Differenz sinθ<sub>2</sub> − sinθ<sub>1</sub>?")),
        steps: st(["d = 10⁶/{N} nm; her renk için ayrı ayrı sinθ = n·λ/d = n·λ·N/10⁶.", "d = 10⁶/{N} nm; for each colour separately sinθ = n·λ/d = n·λ·N/10⁶.", "d = 10⁶/{N} nm; für jede Farbe einzeln sinθ = n·λ/d = n·λ·N/10⁶."],
          ["sinθ<sub>1</sub> = {=s1:3}, sinθ<sub>2</sub> = {=s2:3} → sinθ<sub>2</sub> − sinθ<sub>1</sub> = {ds:3}.", "sinθ<sub>1</sub> = {=s1:3}, sinθ<sub>2</sub> = {=s2:3} → sinθ<sub>2</sub> − sinθ<sub>1</sub> = {ds:3}.", "sinθ<sub>1</sub> = {=s1:3}, sinθ<sub>2</sub> = {=s2:3} → sinθ<sub>2</sub> − sinθ<sub>1</sub> = {ds:3}."]),
      },
    ],
  });

  // ======================================================================================
  // fiz12-dalga-kirinim-agi-orta: ölçülen açıdan / konumdan λ, N ya da d (ters soru)
  // ======================================================================================
  QB.add({
    ...SINIF, id: "fiz12-dalga-kirinim-agi-orta", level: 2, aile: "dalga-kirinim-agi", outcome: "FİZ.12.3.4",
    unit: "nm", decimals: 0,
    scenarios: [
      { // k1: gaz lambası, bilinmeyen tayf çizgisi
        vars: { N: { values: [300, 400, 500, 600] }, lt: { values: [434, 486, 546, 589, 656] }, n: { values: [1, 2] }, s: "round(n * lt * N / 1000000, 3)", ans: "s * 1000000 / (n * N)" },
        where: ["s >= 0.1", "s <= 0.9", yarimDegil("ans", 1)],
        answer: "ans",
        distractors: ["n * ans", "ans * n / (n - 0.5)", "ans * n / (n + 1)", "N * s / n", "1000000 / (N * s * n)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lamba", kaynakEt: FC(f, "gaz lambası", "gas lamp", "Gaslampe"), xb: 150, engel: "ag", ny: 70, dPx: sinir(2400 / v.N, 4, 20),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), engelEtAlt: true, isinlar: [{ aci: derece(v.s), et: "n = " + f.$("n") }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir gaz lambasının ışığı, milimetresinde {N} çizgi olan bir kırınım ağına dik gönderiliyor. Tayftaki parlak bir çizginin {n}. mertebe aydınlığının doğrultusu için sinθ = {s:3} ölçülüyor. Bu çizginin dalga boyu kaç nm'dir?",
          "Light from a gas lamp falls at normal incidence on a grating with {N} lines per millimetre. For the order-{n} bright fringe of one bright spectral line, sinθ = {s:3} is measured. What is the wavelength of this line, in nm?",
          "Licht einer Gaslampe fällt senkrecht auf ein Gitter mit {N} Linien pro Millimeter. Für das helle Maximum {n}. Ordnung einer hellen Spektrallinie wird sinθ = {s:3} gemessen. Welche Wellenlänge in nm hat diese Linie?")),
        steps: st(["d = 1/{N} mm = 10⁶/{N} nm ≈ {=1000000/N:1} nm.", "d = 1/{N} mm = 10⁶/{N} nm ≈ {=1000000/N:1} nm.", "d = 1/{N} mm = 10⁶/{N} nm ≈ {=1000000/N:1} nm."],
          ["d·sinθ = n·λ → λ = d·sinθ / n = {=1000000/N:1} · {s:3} / {n} ≈ {ans:0} nm.", "d·sinθ = n·λ → λ = d·sinθ / n = {=1000000/N:1} · {s:3} / {n} ≈ {ans:0} nm.", "d·sinθ = n·λ → λ = d·sinθ / n = {=1000000/N:1} · {s:3} / {n} ≈ {ans:0} nm."]),
      },
      { // k2: lazer + çizgi sayısı bilinmeyen ağ, açı ölçülür → N
        vars: { i: { values: [1, 2, 3] }, th: "pick(i, 30, 37, 53)", sn: "pick(i, 0.5, 0.6, 0.8)", lam: { values: [450, 532, 633, 650] }, n: { values: [1, 2] }, ans: "sn * 1000000 / (n * lam)" },
        where: ["ans >= 150", "ans <= 1200", yarimDegil("ans", 1)],
        answer: "ans", unit: CIZ,
        distractors: ["ans * tan(th) / sn", "cos(th) * 1000000 / (n * lam)", "n * lam / sn", "n * ans", "ans / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lazer", kaynakEt: "λ = " + f.$("lam") + " nm", xb: 150, engel: "ag", ny: 70, dPx: 6,
            engelEt: "N = ?", engelEtAlt: true, isinlar: [{ aci: v.th, et: "n = " + f.$("n"), cift: true }], aciEt: f.n(v.th) + "°", merkez: true, perde: 318 }));
          return s;
        },
        text: X((w) => w("Dalga boyu {lam} nm olan bir lazerin ışığı, çizgi sayısı bilinmeyen bir kırınım ağına dik gönderiliyor. Perdede {n}. mertebe aydınlığın doğrultusu merkez doğrultusuyla {=th:0}° açı yapıyor. Ağın milimetresinde yaklaşık kaç çizgi vardır? (sin {=th:0}° = {=sn:1})",
          "Light from a laser of wavelength {lam} nm falls at normal incidence on a grating whose line density is unknown. On the screen, the direction of the order-{n} bright fringe makes an angle of {=th:0}° with the central direction. About how many lines per millimetre does the grating have? (sin {=th:0}° = {=sn:1})",
          "Licht eines Lasers der Wellenlänge {lam} nm fällt senkrecht auf ein Gitter mit unbekannter Liniendichte. Auf dem Schirm schließt die Richtung des hellen Maximums {n}. Ordnung mit der Mittelrichtung einen Winkel von {=th:0}° ein. Etwa wie viele Linien pro Millimeter hat das Gitter? (sin {=th:0}° = {=sn:1})")),
        steps: st(["d·sinθ = n·λ → d = n·λ / sinθ = {n} · {lam} / {=sn:1} = {=n*lam/sn:1} nm.", "d·sinθ = n·λ → d = n·λ / sinθ = {n} · {lam} / {=sn:1} = {=n*lam/sn:1} nm.", "d·sinθ = n·λ → d = n·λ / sinθ = {n} · {lam} / {=sn:1} = {=n*lam/sn:1} nm."],
          ["1 mm = 10⁶ nm olduğundan N = 10⁶ / d = 10⁶ / {=n*lam/sn:1} ≈ {ans:0} çizgi/mm.", "Since 1 mm = 10⁶ nm, N = 10⁶ / d = 10⁶ / {=n*lam/sn:1} ≈ {ans:0} lines/mm.", "Da 1 mm = 10⁶ nm, ist N = 10⁶ / d = 10⁶ / {=n*lam/sn:1} ≈ {ans:0} Linien/mm."]),
      },
      { // k3: perdede ölçüm (L, y) — önce geometriden sinθ (model değişir)
        vars: { j: { values: [1, 2, 3, 4, 5] }, L: "pick(j, 40, 60, 72, 45, 80)", y: "pick(j, 30, 25, 21, 24, 60)", hyp: "sqrt(L * L + y * y)", sn: "y / hyp",
          N: { values: [400, 500, 600, 700, 800, 900, 1000, 1200] }, ans: "sn * 1000000 / N" },
        where: ["ans >= 400", "ans <= 700", yarimDegil("ans", 1)],
        answer: "ans",
        distractors: ["(y / L) * 1000000 / N", "(L / hyp) * 1000000 / N", "2 * ans", "ans / 2", "y * 1000000 / (100 * N * L)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 1.25, xb = 110, yc = 100, xs = xb + k * v.L, yp = yc - k * v.y;
          s.add(f.kirinimDuzenek({ x2: 330, yc, xk: 44, kaynak: "lazer", xb, engel: "ag", ny: 75, dPx: sinir(2400 / v.N, 4, 20),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), isinlar: [{ aci: (Math.atan(v.y / v.L) * 180) / Math.PI }], merkez: true, perde: xs }));
          s.add(f.dot(xs, yp, 3.5), f.dimV(xs + 12, yp, yc, f.n(v.y) + " cm", false, true), f.dimH(xb, xs, 188, f.n(v.L) + " cm", false, true));
          return s;
        },
        text: X((w) => w("Milimetresinde {N} çizgi olan bir kırınım ağına tek renkli ışık dik gönderiliyor. Ağdan {=L:0} cm uzaktaki perdede, merkez aydınlık ile birinci mertebe aydınlık arasındaki uzaklık {=y:0} cm ölçülüyor. Işığın dalga boyu kaç nm'dir?",
          "Monochromatic light falls at normal incidence on a grating with {N} lines per millimetre. On a screen {=L:0} cm from the grating, the distance between the central bright fringe and the first-order bright fringe is measured as {=y:0} cm. What is the wavelength of the light, in nm?",
          "Einfarbiges Licht fällt senkrecht auf ein Gitter mit {N} Linien pro Millimeter. Auf einem Schirm im Abstand {=L:0} cm vom Gitter wird der Abstand zwischen dem zentralen Maximum und dem Maximum 1. Ordnung zu {=y:0} cm gemessen. Welche Wellenlänge in nm hat das Licht?")),
        steps: st(["Ağdan birinci aydınlığa uzaklık: √({=L:0}² + {=y:0}²) = {=hyp:0} cm.", "Distance from the grating to the first bright fringe: √({=L:0}² + {=y:0}²) = {=hyp:0} cm.", "Abstand vom Gitter zum ersten Maximum: √({=L:0}² + {=y:0}²) = {=hyp:0} cm."],
          ["sinθ = {=y:0} / {=hyp:0} = {=sn:3} (y/L oranı tanθ'dır, sinθ değil).", "sinθ = {=y:0} / {=hyp:0} = {=sn:3} (the ratio y/L is tanθ, not sinθ).", "sinθ = {=y:0} / {=hyp:0} = {=sn:3} (das Verhältnis y/L ist tanθ, nicht sinθ)."],
          ["d = 10⁶/{N} nm ≈ {=1000000/N:1} nm → λ = d·sinθ ≈ {ans:0} nm.", "d = 10⁶/{N} nm ≈ {=1000000/N:1} nm → λ = d·sinθ ≈ {ans:0} nm.", "d = 10⁶/{N} nm ≈ {=1000000/N:1} nm → λ = d·sinθ ≈ {ans:0} nm."]),
      },
      { // k4: bilinmeyen optik disk — iz aralığı d
        vars: { lam: { values: [405, 532, 650] }, disk: { values: [1, 2] }, dd: "if(disk == 1, 1.6, 0.74)", n: { values: [1, 2] }, s: "round(n * lam / (1000 * dd), 3)", ans: "n * lam / (1000 * s)" },
        where: ["s >= 0.2", "s <= 0.9", yarimDegil("ans", 100)],
        answer: "ans", unit: "µm", decimals: 2,
        distractors: ["ans / 2", "2 * ans", "n * lam * s / 1000", "s * 1000 / (n * lam)", "ans * (n + 1) / n"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.yansimaAgi({ x1: 30, x2: 310, y0: 160, xc: 170, ytop: 14, dPx: 9, yuzeyEt: FC(f, "disk yüzeyi", "disc surface", "Disc-Oberfläche"),
            dEt: "d = ?", lazerEt: "λ = " + f.$("lam") + " nm", isinlar: [{ aci: derece(v.s), et: "n = " + f.$("n") }], aciEt: "θ" }));
          return s;
        },
        text: X((w) => w("Bilinmeyen bir optik diskin yansıtıcı yüzeyine dalga boyu {lam} nm olan lazer ışığı dik gönderiliyor. Yansıyan {n}. mertebe aydınlık demetin yüzey normaliyle yaptığı açı için sinθ = {s:3} ölçülüyor. Diskteki komşu izler arası uzaklık d kaç µm'dir?",
          "Laser light of wavelength {lam} nm is shone perpendicularly onto the reflective surface of an unknown optical disc. For the reflected bright beam of order {n}, the angle with the surface normal gives sinθ = {s:3}. What is the spacing d of neighbouring tracks on the disc, in µm?",
          "Laserlicht der Wellenlänge {lam} nm fällt senkrecht auf die spiegelnde Oberfläche einer unbekannten optischen Disc. Für das reflektierte helle Bündel {n}. Ordnung ergibt der Winkel zum Lot sinθ = {s:3}. Wie groß ist der Abstand d benachbarter Spuren der Disc in µm?")),
        steps: st(["Yansıtıcı ağda da d·sinθ = n·λ: d = n·λ / sinθ = {n} · {lam} / {s:3} ≈ {=ans*1000:0} nm.", "For a reflection grating too, d·sinθ = n·λ: d = n·λ / sinθ = {n} · {lam} / {s:3} ≈ {=ans*1000:0} nm.", "Auch beim Reflexionsgitter gilt d·sinθ = n·λ: d = n·λ / sinθ = {n} · {lam} / {s:3} ≈ {=ans*1000:0} nm."],
          ["d ≈ {ans:2} µm; bu değer {if:disk==1|bir CD'nin (1,6 µm)|bir DVD'nin (0,74 µm)} iz aralığına uyar.", "d ≈ {ans:2} µm; this matches the track spacing of {if:disk==1|a CD (1.6 µm)|a DVD (0.74 µm)}.", "d ≈ {ans:2} µm; das passt zum Spurabstand {if:disk==1|einer CD (1,6 µm)|einer DVD (0,74 µm)}."]),
      },
      { // k5: mikrodalga + çubuk dizisi, açı ölçülür → frekans
        vars: { d: { values: [5, 6, 8, 10, 12, 15] }, i: { values: [1, 2, 3] }, th: "pick(i, 30, 37, 53)", sn: "pick(i, 0.5, 0.6, 0.8)", lm: "d * sn", ans: "30 / lm" },
        where: ["lm >= 1", "lm <= 10", yarimDegil("ans", 10)],
        answer: "ans", unit: "GHz", decimals: 1,
        distractors: ["30 / d", "30 / (d * tan(th))", "15 / lm", "60 / lm", "30 * sn / d", "lm / 3"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "verici", kaynakEt: "f = ?", xb: 150, engel: "cubuk", ny: 72, dPx: 4 * v.d,
            engelEt: "d = " + f.$("d") + " cm", isinlar: [{ aci: v.th, et: "n = 1", cift: true }], aciEt: f.n(v.th) + "°", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir mikrodalga vericinin dalgaları, aralarında {d} cm bulunan paralel metal çubuk dizisine dik gönderiliyor. Dizinin arkasında gezdirilen alıcı, merkez doğrultusundan sonraki ilk kuvvetli sinyali (birinci mertebe), merkez doğrultusuyla {=th:0}° açı yapan doğrultuda alıyor. Vericinin frekansı kaç GHz'tir? (sin {=th:0}° = {=sn:1}; c = 3·10⁸ m/s)",
          "The waves of a microwave transmitter fall perpendicularly on a row of parallel metal rods {d} cm apart. A receiver moved behind the row picks up the first strong signal after the central one (first order) in a direction at {=th:0}° to the central direction. What is the frequency of the transmitter, in GHz? (sin {=th:0}° = {=sn:1}; c = 3·10⁸ m/s)",
          "Die Wellen eines Mikrowellensenders treffen senkrecht auf eine Reihe paralleler Metallstäbe im Abstand {d} cm. Ein hinter der Reihe bewegter Empfänger findet das erste starke Signal nach dem mittleren (1. Ordnung) in einer Richtung, die mit der Mittelrichtung {=th:0}° einschließt. Welche Frequenz in GHz hat der Sender? (sin {=th:0}° = {=sn:1}; c = 3·10⁸ m/s)")),
        steps: st(["Birinci mertebe: d·sinθ = λ → λ = {d} · {=sn:1} = {=lm:2} cm = {=lm/100:4} m.", "First order: d·sinθ = λ → λ = {d} · {=sn:1} = {=lm:2} cm = {=lm/100:4} m.", "1. Ordnung: d·sinθ = λ → λ = {d} · {=sn:1} = {=lm:2} cm = {=lm/100:4} m."],
          ["f = c/λ = 3·10⁸ / {=lm/100:4} ≈ {ans:1}·10⁹ Hz = {ans:1} GHz.", "f = c/λ = 3·10⁸ / {=lm/100:4} ≈ {ans:1}·10⁹ Hz = {ans:1} GHz.", "f = c/λ = 3·10⁸ / {=lm/100:4} ≈ {ans:1}·10⁹ Hz = {ans:1} GHz."]),
      },
    ],
  });

  // ======================================================================================
  // fiz12-dalga-cift-kaynak-cizgi-kolay: S₁S₂ doğru parçasını kesen düğüm / katar çizgisi sayısı
  //   aynı faz: katar 2·⌊d/λ⌋ + 1, düğüm 2·⌊d/λ + ½⌋;  zıt faz: düğüm 2·⌊d/λ⌋ + 1, katar 2·⌊d/λ + ½⌋
  // ======================================================================================
  const kesir = (r) => ["abs(" + r + " - round(" + r + ")) > 0.08", "abs(" + r + " - floor(" + r + ") - 0.5) > 0.08"];
  // kolay şekli: dPx sabit, cephe aralığı ölçekli (λ/d)
  const ikiKaynakKolay = (f, o) => {
    const s = f.svg(340, 200), lamPx = 200 / o.r;
    s.add(f.ciftKaynakSahne({ x: 10, y: 8, w: 320, h: 152, ys: 112, dPx: 200, lamPx, n: Math.min(12, Math.ceil(170 / lamPx)), tur: o.tur, su: o.su, ad1: "S_1", ad2: "S_2", dEt: o.dEt, altEt: o.altEt, fazEt: o.fazEt }));
    return s;
  };
  QB.add({
    ...SINIF, id: "fiz12-dalga-cift-kaynak-cizgi-kolay", level: 1, aile: "dalga-cift-kaynak-cizgi", outcome: "FİZ.12.3.2",
    unit: "", decimals: 0,
    scenarios: [
      { // k1: dalga leğeni, aynı faz, düğüm çizgisi
        vars: { d: { values: [6, 7, 8, 9, 10, 11, 12, 13, 14] }, lam: { values: [1.5, 2, 2.5, 3, 4] }, r: "d / lam", ans: "2 * floor(r + 0.5)" },
        where: [...kesir("r"), "ans <= 16"],
        answer: "ans",
        distractors: ["2 * floor(r) + 1", "floor(r + 0.5)", "2 * floor(r + 0.5) + 1", "2 * floor(r + 0.5) - 1", "2 * floor(r + 0.5) + 2", "2 * floor(r + 0.5) - 2"],
        figure: (v, f) => ikiKaynakKolay(f, { r: v.r, tur: "su", dEt: "d = " + f.$("d") + " cm", altEt: "λ = " + f.$("lam") + " cm" }),
        text: X((w) => w("Bir dalga leğeninde aynı fazda titreşen iki noktasal kaynak S<sub>1</sub> ve S<sub>2</sub> arasındaki uzaklık {d} cm'dir. Kaynakların oluşturduğu dairesel dalgaların dalga boyu {lam} cm'dir. S<sub>1</sub>S<sub>2</sub> doğru parçasını kesen düğüm çizgisi sayısı kaçtır?",
          "In a ripple tank two point sources S<sub>1</sub> and S<sub>2</sub> vibrating in phase are {d} cm apart. The circular waves they produce have a wavelength of {lam} cm. How many nodal lines cross the segment S<sub>1</sub>S<sub>2</sub>?",
          "In einer Wellenwanne schwingen zwei punktförmige Quellen S<sub>1</sub> und S<sub>2</sub> gleichphasig im Abstand {d} cm. Die erzeugten Kreiswellen haben die Wellenlänge {lam} cm. Wie viele Knotenlinien schneiden die Strecke S<sub>1</sub>S<sub>2</sub>?")),
        steps: st(["Düğüm çizgilerinde yol farkı |Δx| = ½λ, 3/2·λ, 5/2·λ, …; S<sub>1</sub>S<sub>2</sub> üzerinde |Δx| < d = {d} cm olmalıdır.", "On nodal lines the path difference is |Δx| = ½λ, 3/2·λ, 5/2·λ, …; on S<sub>1</sub>S<sub>2</sub> we need |Δx| < d = {d} cm.", "Auf Knotenlinien ist der Gangunterschied |Δx| = ½λ, 3/2·λ, 5/2·λ, …; auf S<sub>1</sub>S<sub>2</sub> muss |Δx| < d = {d} cm gelten."],
          ["d/λ = {d} / {lam} = {=r:2}: orta dikmenin her yanında {=floor(r+0.5):0} düğüm çizgisi vardır → toplam {ans}.", "d/λ = {d} / {lam} = {=r:2}: there are {=floor(r+0.5):0} nodal lines on each side of the perpendicular bisector → {ans} in total.", "d/λ = {d} / {lam} = {=r:2}: auf jeder Seite der Mittelsenkrechten liegen {=floor(r+0.5):0} Knotenlinien → insgesamt {ans}."]),
      },
      { // k2: iki hoparlör, aynı faz, kuvvetlendirme (katar) çizgisi, λ = v/f
        vars: { f: { values: [340, 425, 680, 850] }, lm: "340 / f", d: { values: [1.3, 1.7, 2.2, 2.6, 3.1, 3.4] }, r: "d / lm", ans: "2 * floor(r) + 1" },
        where: [...kesir("r"), "ans <= 17"],
        answer: "ans",
        distractors: ["2 * floor(r + 0.5)", "2 * floor(r)", "2 * floor(r) + 3", "floor(r) + 1", "2 * floor(r) + 2", "2 * floor(r) - 1", "floor(r)"],
        figure: (v, f) => ikiKaynakKolay(f, { r: v.r, tur: "hoparlor", dEt: "d = " + f.$("d") + " m", altEt: "f = " + f.$("f") + " Hz" }),
        text: X((w) => w("Açık bir alanda iki hoparlör S<sub>1</sub> ve S<sub>2</sub>, aynı fazda {f} Hz frekanslı ses yayıyor. Hoparlörler arası uzaklık {d} m, sesin havadaki hızı 340 m/s'dir. S<sub>1</sub>S<sub>2</sub> doğru parçasını kesen kuvvetlendirme (dalga katarı) çizgisi sayısı kaçtır? (Orta dikme de sayılır.)",
          "In an open area two loudspeakers S<sub>1</sub> and S<sub>2</sub> emit sound of frequency {f} Hz in phase. They are {d} m apart and the speed of sound in air is 340 m/s. How many antinodal (constructive) lines cross the segment S<sub>1</sub>S<sub>2</sub>? (The perpendicular bisector counts too.)",
          "Im Freien senden zwei Lautsprecher S<sub>1</sub> und S<sub>2</sub> gleichphasig Schall der Frequenz {f} Hz. Ihr Abstand beträgt {d} m, die Schallgeschwindigkeit in Luft 340 m/s. Wie viele Verstärkungslinien schneiden die Strecke S<sub>1</sub>S<sub>2</sub>? (Die Mittelsenkrechte zählt mit.)")),
        steps: st(["λ = v/f = 340 / {f} = {=lm:2} m.", "λ = v/f = 340 / {f} = {=lm:2} m.", "λ = v/f = 340 / {f} = {=lm:2} m."],
          ["Kuvvetlendirmede |Δx| = k·λ (k = 0, 1, 2, …) ve |Δx| < d: d/λ = {=r:2} → k = 0, ±1, …, ±{=floor(r):0} → {ans} çizgi.", "Constructive lines have |Δx| = k·λ (k = 0, 1, 2, …) with |Δx| < d: d/λ = {=r:2} → k = 0, ±1, …, ±{=floor(r):0} → {ans} lines.", "Verstärkung bei |Δx| = k·λ (k = 0, 1, 2, …) mit |Δx| < d: d/λ = {=r:2} → k = 0, ±1, …, ±{=floor(r):0} → {ans} Linien."]),
      },
      { // k3: iki anten, ZIT faz, kuvvetlendirme çizgisi, λ = c/f
        vars: { f: { values: [50, 75, 100, 150] }, lm: "300 / f", d: { values: [5, 7, 9, 11, 13, 17] }, r: "d / lm", ans: "2 * floor(r + 0.5)" },
        where: [...kesir("r"), "ans >= 4", "ans <= 16"],
        answer: "ans",
        distractors: ["2 * floor(r) + 1", "2 * floor(r + 0.5) + 1", "floor(r + 0.5)", "2 * floor(r + 0.5) - 1", "2 * floor(r + 0.5) + 2", "2 * floor(r + 0.5) - 2"],
        figure: (v, f) => ikiKaynakKolay(f, { r: v.r, tur: "anten", dEt: "d = " + f.$("d") + " m", altEt: FC(f, "zıt fazlı, f = ", "antiphase, f = ", "gegenphasig, f = ") + f.$("f") + " MHz" }),
        text: X((w) => w("İki radyo anteni S<sub>1</sub> ve S<sub>2</sub>, aralarında {d} m olacak biçimde yerleştirilmiş ve {f} MHz frekansında zıt fazda (aralarında yarım periyot faz farkıyla) besleniyor. Dalgaların hızı 3·10⁸ m/s'dir. S<sub>1</sub>S<sub>2</sub> doğru parçasını kesen kuvvetlendirme çizgisi sayısı kaçtır?",
          "Two radio antennas S<sub>1</sub> and S<sub>2</sub> are placed {d} m apart and are fed at {f} MHz in antiphase (half a period out of phase). The waves travel at 3·10⁸ m/s. How many antinodal (constructive) lines cross the segment S<sub>1</sub>S<sub>2</sub>?",
          "Zwei Funkantennen S<sub>1</sub> und S<sub>2</sub> stehen im Abstand {d} m und werden mit {f} MHz gegenphasig (um eine halbe Periode versetzt) gespeist. Die Wellen breiten sich mit 3·10⁸ m/s aus. Wie viele Verstärkungslinien schneiden die Strecke S<sub>1</sub>S<sub>2</sub>?")),
        steps: st(["λ = c/f = 3·10⁸ / ({f}·10⁶) = {=lm:0} m.", "λ = c/f = 3·10⁸ / ({f}·10⁶) = {=lm:0} m.", "λ = c/f = 3·10⁸ / ({f}·10⁶) = {=lm:0} m."],
          ["Zıt fazda orta dikme düğüm olur; kuvvetlendirmede |Δx| = ½λ, 3/2·λ, … < d. d/λ = {=r:2} → her yanda {=floor(r+0.5):0} çizgi, toplam {ans}.", "In antiphase the bisector is a nodal line; constructive lines have |Δx| = ½λ, 3/2·λ, … < d. d/λ = {=r:2} → {=floor(r+0.5):0} on each side, {ans} in total.", "Bei Gegenphase ist die Mittelsenkrechte eine Knotenlinie; Verstärkung bei |Δx| = ½λ, 3/2·λ, … < d. d/λ = {=r:2} → {=floor(r+0.5):0} auf jeder Seite, insgesamt {ans}."]),
      },
      { // k4: gölet, frekans artırılınca yeni düğüm sayısı (durum değişimi)
        vars: { v: { values: [0.4, 0.5] }, f1: { values: [1.5, 2] }, f2: { values: [3, 4, 5] }, d: { values: [0.32, 0.38, 0.44, 0.52, 0.6, 0.68, 0.76] }, r1: "d * f1 / v", r2: "d * f2 / v", ans: "2 * floor(r2 + 0.5)" },
        where: [...kesir("r2"), "ans <= 16"],
        answer: "ans",
        distractors: ["2 * floor(r1 + 0.5)", "2 * floor(r2) + 1", "floor(r2 + 0.5)", "2 * floor(r2 + 0.5) + 2", "2 * floor(r2 + 0.5) - 1", "2 * floor(r2 + 0.5) + 1", "2 * floor(r2 + 0.5) - 2"],
        figure: (v, f) => ikiKaynakKolay(f, { r: v.r1, tur: "uc", su: true, dEt: "d = " + f.$("d") + " m", altEt: "f_1 = " + f.$("f1") + " Hz → f_2 = " + f.$("f2") + " Hz" }),
        text: X((w) => w("Derinliği her yerde aynı olan sakin bir gölette, aynı motora bağlı iki çubuğun uçları S<sub>1</sub> ve S<sub>2</sub>, aralarında {d} m olacak biçimde suya aynı fazda dokunarak {f1} Hz frekanslı dalgalar üretiyor. Su dalgalarının hızı {v} m/s'dir. Motorun frekansı {f2} Hz'e çıkarılırsa S<sub>1</sub>S<sub>2</sub> doğru parçasını kesen düğüm çizgisi sayısı kaç olur? (Derinlik değişmediği için dalga hızı değişmez.)",
          "In a calm pond of uniform depth, the tips S<sub>1</sub> and S<sub>2</sub> of two rods driven by the same motor touch the water in phase, {d} m apart, and make waves of frequency {f1} Hz. The water waves travel at {v} m/s. If the motor frequency is raised to {f2} Hz, how many nodal lines will cross the segment S<sub>1</sub>S<sub>2</sub>? (The depth does not change, so the wave speed stays the same.)",
          "In einem ruhigen Teich gleicher Tiefe tauchen die Spitzen S<sub>1</sub> und S<sub>2</sub> zweier Stäbe am selben Motor im Abstand {d} m gleichphasig ins Wasser und erzeugen Wellen der Frequenz {f1} Hz. Die Wasserwellen breiten sich mit {v} m/s aus. Wie viele Knotenlinien schneiden die Strecke S<sub>1</sub>S<sub>2</sub>, wenn die Motorfrequenz auf {f2} Hz erhöht wird? (Die Tiefe ändert sich nicht, also bleibt die Wellengeschwindigkeit gleich.)")),
        steps: st(["Hız değişmez, yeni dalga boyu λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {=v/f2:3} m.", "The speed stays the same, so the new wavelength is λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {=v/f2:3} m.", "Die Geschwindigkeit bleibt gleich, neue Wellenlänge λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {=v/f2:3} m."],
          ["d/λ<sub>2</sub> = {=r2:2}; düğümlerde |Δx| = ½λ<sub>2</sub>, 3/2·λ<sub>2</sub>, … < d → her yanda {=floor(r2+0.5):0}, toplam {ans} düğüm çizgisi.", "d/λ<sub>2</sub> = {=r2:2}; nodal lines have |Δx| = ½λ<sub>2</sub>, 3/2·λ<sub>2</sub>, … < d → {=floor(r2+0.5):0} on each side, {ans} nodal lines in total.", "d/λ<sub>2</sub> = {=r2:2}; Knotenlinien bei |Δx| = ½λ<sub>2</sub>, 3/2·λ<sub>2</sub>, … < d → {=floor(r2+0.5):0} auf jeder Seite, insgesamt {ans} Knotenlinien."]),
      },
      { // k5: dalga leğeni, ZIT faz, düğüm çizgisi (orta dikme düğüm)
        vars: { d: { values: [5, 6, 7, 9, 11, 13] }, lam: { values: [2, 2.5, 3, 3.5] }, r: "d / lam", ans: "2 * floor(r) + 1" },
        where: [...kesir("r"), "ans <= 15"],
        answer: "ans",
        distractors: ["2 * floor(r + 0.5)", "2 * floor(r)", "floor(r) + 1", "2 * floor(r) + 3", "2 * floor(r) - 1", "2 * floor(r) + 2"],
        figure: (v, f) => ikiKaynakKolay(f, { r: v.r, tur: "uc", su: true, dEt: "d = " + f.$("d") + " cm", altEt: "λ = " + f.$("lam") + " cm", fazEt: ["↓", "↑"] }),
        text: X((w) => w("Bir dalga leğeninde tek motora bağlı iki uç S<sub>1</sub> ve S<sub>2</sub>, biri suya batarken öteki sudan çıkacak biçimde zıt fazda titreşiyor. Uçlar arası uzaklık {d} cm, dalgaların dalga boyu {lam} cm'dir. S<sub>1</sub>S<sub>2</sub> doğru parçasını kesen düğüm çizgisi sayısı kaçtır?",
          "In a ripple tank two dippers S<sub>1</sub> and S<sub>2</sub> on one motor vibrate in antiphase: one goes into the water while the other comes out. They are {d} cm apart and the wavelength is {lam} cm. How many nodal lines cross the segment S<sub>1</sub>S<sub>2</sub>?",
          "In einer Wellenwanne schwingen zwei Tupfer S<sub>1</sub> und S<sub>2</sub> an einem Motor gegenphasig: Einer taucht ein, während der andere auftaucht. Ihr Abstand beträgt {d} cm, die Wellenlänge {lam} cm. Wie viele Knotenlinien schneiden die Strecke S<sub>1</sub>S<sub>2</sub>?")),
        steps: st(["Zıt fazlı kaynaklarda orta dikme (Δx = 0) düğüm çizgisidir; düğümlerde |Δx| = 0, λ, 2λ, … < d.", "For antiphase sources the bisector (Δx = 0) is a nodal line; nodal lines have |Δx| = 0, λ, 2λ, … < d.", "Bei gegenphasigen Quellen ist die Mittelsenkrechte (Δx = 0) eine Knotenlinie; Knotenlinien bei |Δx| = 0, λ, 2λ, … < d."],
          ["d/λ = {d} / {lam} = {=r:2} → k = 0, ±1, …, ±{=floor(r):0} → {ans} düğüm çizgisi.", "d/λ = {d} / {lam} = {=r:2} → k = 0, ±1, …, ±{=floor(r):0} → {ans} nodal lines.", "d/λ = {d} / {lam} = {=r:2} → k = 0, ±1, …, ±{=floor(r):0} → {ans} Knotenlinien."]),
      },
    ],
  });

  // ======================================================================================
  // fiz12-dalga-cift-kaynak-cizgi-orta: P noktası n. düğüm / katar çizgisinde → λ, f ya da v (ters soru)
  // ======================================================================================
  const ikiKaynakP = (f, o) => {
    const s = f.svg(340, 200);
    s.add(f.ciftKaynakSahne({ x: 10, y: 8, w: 320, h: 160, ys: 150, tur: o.tur, su: o.su, ad1: "S_1", ad2: "S_2", uzak: { r1: o.a, r2: o.b }, P: "P", cizgi: true, orta: true, yuru: o.yuru, fazEt: o.fazEt,
      et1: "PS_1 = " + o.et1, et2: "PS_2 = " + o.et2, altEt: o.altEt }));
    return s;
  };
  QB.add({
    ...SINIF, id: "fiz12-dalga-cift-kaynak-cizgi-orta", level: 2, aile: "dalga-cift-kaynak-cizgi", outcome: "FİZ.12.3.2",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1: dalga leğeni, aynı faz, P n. düğüm çizgisinde → λ
        vars: { lam: { values: [1.2, 1.6, 2, 2.4, 3] }, n: { values: [1, 2, 3] }, a: { values: [8, 10, 12, 14] }, b: "a + (n - 0.5) * lam", ans: "(b - a) / (n - 0.5)" },
        answer: "ans",
        distractors: ["(b - a) / n", "(b - a) / (n + 0.5)", "b - a", "(b - a) * (n - 0.5)", "(a + b) / (2 * n)"],
        figure: (v, f) => ikiKaynakP(f, { tur: "su", a: v.a, b: v.b, et1: f.$("a") + " cm", et2: f.n(v.b, 1) + " cm" }),
        text: X((w) => w("Bir dalga leğeninde aynı fazda titreşen iki noktasal kaynak S<sub>1</sub> ve S<sub>2</sub> dairesel dalgalar üretiyor. P noktası, orta dikmenin S<sub>1</sub> tarafında ve orta dikmeden sayıldığında {n}. düğüm çizgisi üzerindedir. PS<sub>1</sub> = {a} cm ve PS<sub>2</sub> = {=b:1} cm olduğuna göre dalgaların dalga boyu kaç cm'dir?",
          "In a ripple tank two point sources S<sub>1</sub> and S<sub>2</sub> vibrating in phase produce circular waves. Point P lies on the S<sub>1</sub> side of the perpendicular bisector, on nodal line number {n} counted from the bisector. If PS<sub>1</sub> = {a} cm and PS<sub>2</sub> = {=b:1} cm, what is the wavelength of the waves, in cm?",
          "In einer Wellenwanne erzeugen zwei gleichphasig schwingende Punktquellen S<sub>1</sub> und S<sub>2</sub> Kreiswellen. Der Punkt P liegt auf der S<sub>1</sub>-Seite der Mittelsenkrechten, auf der {n}. Knotenlinie von der Mittelsenkrechten aus gezählt. Wie groß ist die Wellenlänge in cm, wenn PS<sub>1</sub> = {a} cm und PS<sub>2</sub> = {=b:1} cm?")),
        steps: st(["Yol farkı Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b:1} − {a} = {=b-a:1} cm.", "Path difference Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b:1} − {a} = {=b-a:1} cm.", "Gangunterschied Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b:1} − {a} = {=b-a:1} cm."],
          ["n. düğüm çizgisinde Δx = (n − ½)·λ → λ = {=b-a:1} / {=n-0.5:1} = {ans:1} cm.", "On nodal line n, Δx = (n − ½)·λ → λ = {=b-a:1} / {=n-0.5:1} = {ans:1} cm.", "Auf der n-ten Knotenlinie gilt Δx = (n − ½)·λ → λ = {=b-a:1} / {=n-0.5:1} = {ans:1} cm."]),
      },
      { // k2: iki hoparlör, aynı faz, P n. kuvvetlendirme çizgisinde → f
        vars: { f: { values: [170, 340, 425, 680, 850] }, lm: "340 / f", n: { values: [1, 2, 3] }, a: { values: [3, 4, 5, 6] }, b: "a + n * lm", ans: "340 * n / (b - a)" },
        answer: "ans", unit: "Hz", decimals: 0,
        distractors: ["340 * (n - 0.5) / (b - a)", "340 / (b - a)", "340 * (n + 1) / (b - a)", "340 * n / (a + b)", "340 * (b - a) / n", "680 * n / (b - a)", "340 * (n + 0.5) / (b - a)"],
        figure: (v, f) => ikiKaynakP(f, { tur: "hoparlor", a: v.a, b: v.b, et1: f.$("a") + " m", et2: f.n(v.b, 1) + " m" }),
        text: X((w) => w("Bir spor salonunda aynı fazda ve aynı frekansta ses yayan iki hoparlör S<sub>1</sub> ve S<sub>2</sub> var. Salondaki P noktası, orta dikme üzerindeki merkez kuvvetlendirme çizgisinden sonra, aynı yandaki {n}. kuvvetlendirme çizgisi üzerindedir. PS<sub>1</sub> = {a} m, PS<sub>2</sub> = {=b:1} m ve sesin havadaki hızı 340 m/s olduğuna göre hoparlörlerin frekansı kaç Hz'tir?",
          "In a sports hall two loudspeakers S<sub>1</sub> and S<sub>2</sub> emit sound in phase at the same frequency. Point P in the hall lies on antinodal line number {n} on one side, counted after the central antinodal line on the perpendicular bisector. If PS<sub>1</sub> = {a} m, PS<sub>2</sub> = {=b:1} m and the speed of sound in air is 340 m/s, what is the frequency of the loudspeakers, in Hz?",
          "In einer Sporthalle senden zwei Lautsprecher S<sub>1</sub> und S<sub>2</sub> gleichphasig Schall gleicher Frequenz. Der Punkt P liegt auf der {n}. Verstärkungslinie einer Seite, gezählt nach der mittleren Verstärkungslinie auf der Mittelsenkrechten. Welche Frequenz in Hz haben die Lautsprecher, wenn PS<sub>1</sub> = {a} m, PS<sub>2</sub> = {=b:1} m und die Schallgeschwindigkeit in Luft 340 m/s beträgt?")),
        steps: st(["Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b-a:1} m; n. kuvvetlendirme çizgisinde Δx = n·λ → λ = {=b-a:1} / {n} = {=lm:2} m.", "Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b-a:1} m; on antinodal line n, Δx = n·λ → λ = {=b-a:1} / {n} = {=lm:2} m.", "Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b-a:1} m; auf der n-ten Verstärkungslinie gilt Δx = n·λ → λ = {=b-a:1} / {n} = {=lm:2} m."],
          ["f = v/λ = 340 / {=lm:2} = {ans:0} Hz.", "f = v/λ = 340 / {=lm:2} = {ans:0} Hz.", "f = v/λ = 340 / {=lm:2} = {ans:0} Hz."]),
      },
      { // k3: leğen, ZIT faz, mantar P'de hareketsiz (n. düğüm) → yayılma hızı
        vars: { f: { values: [5, 8, 10, 12] }, lam: { values: [1.5, 2, 2.5, 3] }, n: { values: [1, 2, 3] }, a: { values: [9, 11, 13] }, b: "a + n * lam", ans: "f * (b - a) / n" },
        where: ["ans >= 10", "ans <= 36"],
        answer: "ans", unit: "cm/s", decimals: 0,
        distractors: ["f * (b - a) / (n - 0.5)", "f * (b - a)", "f * (b - a) / (n + 1)", "2 * f * (b - a) / n", "f * (b - a) / (2 * n)", "f * (b - a) / (n + 0.5)", "f * a / n"],
        figure: (v, f) => ikiKaynakP(f, { tur: "uc", su: true, fazEt: ["↓", "↑"], a: v.a, b: v.b, et1: f.$("a") + " cm", et2: f.n(v.b, 1) + " cm", altEt: "f = " + f.$("f") + " Hz" }),
        text: X((w) => w("Bir dalga leğeninde tek motora bağlı iki uç S<sub>1</sub> ve S<sub>2</sub>, biri suya batarken öteki çıkacak biçimde zıt fazda {f} Hz frekansla titreşiyor; bu yüzden orta dikme bir düğüm çizgisidir. Suyun üstündeki bir mantar parçası P noktasında hiç sallanmıyor ve P, orta dikmeden sonraki {n}. düğüm çizgisi üzerindedir. PS<sub>1</sub> = {a} cm, PS<sub>2</sub> = {=b:1} cm olduğuna göre dalgaların yayılma hızı kaç cm/s'dir?",
          "In a ripple tank two dippers S<sub>1</sub> and S<sub>2</sub> on one motor vibrate in antiphase at {f} Hz (one goes in while the other comes out), so the perpendicular bisector is a nodal line. A piece of cork floating at point P does not move at all, and P lies on nodal line number {n} after the bisector. If PS<sub>1</sub> = {a} cm and PS<sub>2</sub> = {=b:1} cm, what is the speed of the waves, in cm/s?",
          "In einer Wellenwanne schwingen zwei Tupfer S<sub>1</sub> und S<sub>2</sub> an einem Motor gegenphasig mit {f} Hz (einer taucht ein, während der andere auftaucht); daher ist die Mittelsenkrechte eine Knotenlinie. Ein Korkstück im Punkt P bewegt sich überhaupt nicht, und P liegt auf der {n}. Knotenlinie nach der Mittelsenkrechten. Wie groß ist die Ausbreitungsgeschwindigkeit der Wellen in cm/s, wenn PS<sub>1</sub> = {a} cm und PS<sub>2</sub> = {=b:1} cm?")),
        steps: st(["Zıt fazlı kaynaklarda düğümlerde Δx = k·λ; orta dikme k = 0 olduğundan P'de Δx = {n}·λ.", "For antiphase sources nodal lines have Δx = k·λ; the bisector is k = 0, so at P Δx = {n}·λ.", "Bei gegenphasigen Quellen gilt auf Knotenlinien Δx = k·λ; die Mittelsenkrechte ist k = 0, also in P Δx = {n}·λ."],
          ["Δx = {=b:1} − {a} = {=b-a:1} cm → λ = {=b-a:1} / {n} = {=(b-a)/n:2} cm.", "Δx = {=b:1} − {a} = {=b-a:1} cm → λ = {=b-a:1} / {n} = {=(b-a)/n:2} cm.", "Δx = {=b:1} − {a} = {=b-a:1} cm → λ = {=b-a:1} / {n} = {=(b-a)/n:2} cm."],
          ["v = λ·f = {=(b-a)/n:2} · {f} = {ans:0} cm/s.", "v = λ·f = {=(b-a)/n:2} · {f} = {ans:0} cm/s.", "v = λ·f = {=(b-a)/n:2} · {f} = {ans:0} cm/s."]),
      },
      { // k4: iki anten, ZIT faz, alıcı P'de en güçlü sinyal (n. kuvvetlendirme) → frekans
        vars: { f: { values: [50, 60, 75, 100, 150] }, lm: "300 / f", n: { values: [1, 2] }, a: { values: [40, 50, 60, 80] }, b: "a + (n - 0.5) * lm", ans: "300 * (n - 0.5) / (b - a)" },
        answer: "ans", unit: "MHz", decimals: 0,
        distractors: ["300 * n / (b - a)", "300 / (b - a)", "300 * (n + 0.5) / (b - a)", "300 * (b - a) / (n - 0.5)", "150 * (n - 0.5) / (b - a)", "300 * (n - 0.5) / (a + b)"],
        figure: (v, f) => ikiKaynakP(f, { tur: "anten", a: v.a, b: v.b, et1: f.$("a") + " m", et2: f.n(v.b, 1) + " m", altEt: FC(f, "zıt fazlı antenler", "antennas in antiphase", "gegenphasige Antennen") }),
        text: X((w) => w("Bir telsiz istasyonundaki iki anten S<sub>1</sub> ve S<sub>2</sub>, aynı frekansta fakat zıt fazda besleniyor; bu yüzden orta dikme sinyalin alınmadığı bir düğüm çizgisidir. Bir alıcı P noktasında en güçlü sinyali alıyor; P, orta dikmeden sonraki {n}. kuvvetlendirme çizgisi üzerindedir. PS<sub>1</sub> = {a} m ve PS<sub>2</sub> = {=b:1} m olduğuna göre antenlerin yayın frekansı kaç MHz'tir? (c = 3·10⁸ m/s)",
          "Two antennas S<sub>1</sub> and S<sub>2</sub> of a radio station are fed at the same frequency but in antiphase, so the perpendicular bisector is a nodal line where no signal is received. A receiver gets the strongest signal at point P, which lies on antinodal line number {n} after the bisector. If PS<sub>1</sub> = {a} m and PS<sub>2</sub> = {=b:1} m, what is the broadcast frequency, in MHz? (c = 3·10⁸ m/s)",
          "Zwei Antennen S<sub>1</sub> und S<sub>2</sub> einer Funkstation werden mit gleicher Frequenz, aber gegenphasig gespeist; daher ist die Mittelsenkrechte eine Knotenlinie ohne Empfang. Ein Empfänger erhält im Punkt P das stärkste Signal; P liegt auf der {n}. Verstärkungslinie nach der Mittelsenkrechten. Welche Sendefrequenz in MHz haben die Antennen, wenn PS<sub>1</sub> = {a} m und PS<sub>2</sub> = {=b:1} m? (c = 3·10⁸ m/s)")),
        steps: st(["Zıt fazda kuvvetlendirmede Δx = (n − ½)·λ; Δx = {=b:1} − {a} = {=b-a:1} m.", "In antiphase, constructive lines have Δx = (n − ½)·λ; Δx = {=b:1} − {a} = {=b-a:1} m.", "Bei Gegenphase gilt für Verstärkung Δx = (n − ½)·λ; Δx = {=b:1} − {a} = {=b-a:1} m."],
          ["λ = {=b-a:1} / {=n-0.5:1} = {=lm:1} m → f = c/λ = 3·10⁸ / {=lm:1} = {ans:0}·10⁶ Hz = {ans:0} MHz.", "λ = {=b-a:1} / {=n-0.5:1} = {=lm:1} m → f = c/λ = 3·10⁸ / {=lm:1} = {ans:0}·10⁶ Hz = {ans:0} MHz.", "λ = {=b-a:1} / {=n-0.5:1} = {=lm:1} m → f = c/λ = 3·10⁸ / {=lm:1} = {ans:0}·10⁶ Hz = {ans:0} MHz."]),
      },
      { // k5: yürüyen öğrenci, aynı faz, sessiz noktaları sayıyor → o günkü ses hızı
        vars: { i: { values: [1, 2, 3, 4, 5, 6] }, vt: "pick(i, 330, 330, 340, 340, 345, 345)", f: "pick(i, 440, 550, 425, 680, 460, 690)", lm: "vt / f",
          k: { values: [0, 1, 2] }, n: "k + 1", a: { values: [4, 5, 6, 7] }, b: "a + (n - 0.5) * lm", ans: "f * (b - a) / (n - 0.5)" },
        answer: "ans", unit: "m/s", decimals: 0,
        distractors: ["f * (b - a) / n", "f * (b - a) / (n + 0.5)", "f * (b - a)", "f * (b - a) / (n - 0.5) / 2", "2 * f * (b - a) / (n - 0.5)", "f * (b - a) / (n + 1.5)"],
        figure: (v, f) => ikiKaynakP(f, { tur: "hoparlor", yuru: true, a: v.a, b: v.b, et1: f.$("a") + " m", et2: f.n(v.b, 3) + " m", altEt: "f = " + f.n(v.f) + " Hz" }),
        text: X((w) => w("Açık havada, aynı fazda {=f:0} Hz frekanslı ses yayan iki hoparlör S<sub>1</sub> ve S<sub>2</sub> var. Bir öğrenci orta dikmeden başlayıp hoparlörleri birleştiren doğruya paralel yürüyor ve sesi en zayıf duyduğu P noktasında duruyor. {if:k==0|Orta dikme ile P arasında sesin en zayıf duyulduğu başka nokta yoktur.|Orta dikme ile P arasında sesin en zayıf duyulduğu {k} nokta daha vardır.} PS<sub>1</sub> = {a} m ve PS<sub>2</sub> = {=b:3} m olduğuna göre o gün sesin havadaki hızı kaç m/s'dir?",
          "Outdoors, two loudspeakers S<sub>1</sub> and S<sub>2</sub> emit sound of frequency {=f:0} Hz in phase. A student starts on the perpendicular bisector, walks parallel to the line joining the speakers and stops at point P, where the sound is weakest. {if:k==0|Between the bisector and P there is no other point of weakest sound.|Between the bisector and P there {if:k==1|is one other point|are two other points} of weakest sound.} If PS<sub>1</sub> = {a} m and PS<sub>2</sub> = {=b:3} m, what was the speed of sound in air that day, in m/s?",
          "Im Freien senden zwei Lautsprecher S<sub>1</sub> und S<sub>2</sub> gleichphasig Schall der Frequenz {=f:0} Hz. Eine Schülerin startet auf der Mittelsenkrechten, geht parallel zur Verbindungslinie der Lautsprecher und bleibt im Punkt P stehen, wo der Ton am leisesten ist. {if:k==0|Zwischen Mittelsenkrechter und P gibt es keinen weiteren Punkt leisesten Tons.|Zwischen Mittelsenkrechter und P gibt es {if:k==1|einen weiteren Punkt|zwei weitere Punkte} leisesten Tons.} Wie groß war an diesem Tag die Schallgeschwindigkeit in Luft in m/s, wenn PS<sub>1</sub> = {a} m und PS<sub>2</sub> = {=b:3} m?")),
        steps: st(["Aradaki {k} sessiz noktayla birlikte P, orta dikmeden sonraki {=n:0}. düğüm çizgisi üzerindedir: Δx = (n − ½)·λ, n = {=n:0}.", "Together with the {k} quiet point(s) in between, P lies on nodal line number {=n:0} after the bisector: Δx = (n − ½)·λ with n = {=n:0}.", "Mit den {k} leisen Punkten dazwischen liegt P auf der {=n:0}. Knotenlinie nach der Mittelsenkrechten: Δx = (n − ½)·λ mit n = {=n:0}."],
          ["Δx = {=b:3} − {a} = {=b-a:3} m → λ = {=b-a:3} / {=n-0.5:1} = {=lm:2} m.", "Δx = {=b:3} − {a} = {=b-a:3} m → λ = {=b-a:3} / {=n-0.5:1} = {=lm:2} m.", "Δx = {=b:3} − {a} = {=b-a:3} m → λ = {=b-a:3} / {=n-0.5:1} = {=lm:2} m."],
          ["v = λ·f = {=lm:2} · {=f:0} = {ans:0} m/s.", "v = λ·f = {=lm:2} · {=f:0} = {ans:0} m/s.", "v = λ·f = {=lm:2} · {=f:0} = {ans:0} m/s."]),
      },
    ],
  });

  // ======================================================================================
  // fiz12-dalga-tek-yarik-aci-kolay: a·sinθ = n·λ (n. karanlık / en zayıf doğrultu) → sinθ
  // ======================================================================================
  QB.add({
    ...SINIF, id: "fiz12-dalga-tek-yarik-aci-kolay", level: 1, aile: "dalga-tek-yarik-aci", outcome: "FİZ.12.3.4",
    unit: "", decimals: 3,
    scenarios: [
      { // k1: lazer + ayarlı yarık
        vars: { lam: { values: [450, 520, 650] }, a: { values: [1, 1.25, 2, 2.5, 4, 5] }, s: "lam / (1000 * a)" },
        where: ["s >= 0.1", "s <= 0.63", "abs(round(1000 * s) - 1000 * s) < 0.000001", yarimDegil("s", 1000)],
        answer: "s",
        distractors: ["1.5 * s", "s / 2", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)", "s / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lazer", kaynakEt: "λ = " + f.$("lam") + " nm", lamPx: 6, xb: 150, engel: "yarik", ny: 70, aPx: sinir((6 * 1000 * v.a) / v.lam, 8, 70),
            engelEt: "a = " + f.$("a") + " µm", isinlar: [{ aci: 24, et: FC(f, "1. karanlık", "1st dark", "1. Minimum"), cift: true }], aciEt: "θ", merkez: true, perde: 318 }));
          return s;
        },
        text: X((w) => w("Genişliği ayarlanabilen bir yarık a = {a} µm olacak biçimde daraltılıyor ve yarığa dalga boyu {lam} nm olan lazer ışığı dik gönderiliyor. Perdedeki birinci karanlık saçağın (en düşük şiddetin) doğrultusu merkez doğrultusuyla θ açısı yapıyor. Buna göre sinθ kaçtır? (1 µm = 1000 nm)",
          "An adjustable slit is narrowed to a width a = {a} µm, and laser light of wavelength {lam} nm falls on it at normal incidence. The direction of the first dark fringe (minimum intensity) on the screen makes an angle θ with the central direction. What is sinθ? (1 µm = 1000 nm)",
          "Ein verstellbarer Spalt wird auf die Breite a = {a} µm verengt; Laserlicht der Wellenlänge {lam} nm fällt senkrecht darauf. Die Richtung des ersten dunklen Streifens (Minimum) auf dem Schirm schließt mit der Mittelrichtung den Winkel θ ein. Wie groß ist sinθ? (1 µm = 1000 nm)")),
        steps: st(["Tek yarıkta n. karanlık doğrultusu: a·sinθ = n·λ (burada n = 1).", "Single slit, n-th dark direction: a·sinθ = n·λ (here n = 1).", "Einzelspalt, n-tes Minimum: a·sinθ = n·λ (hier n = 1)."],
          ["sinθ = λ/a = {lam} nm / {=1000*a:0} nm = {s:3}.", "sinθ = λ/a = {lam} nm / {=1000*a:0} nm = {s:3}.", "sinθ = λ/a = {lam} nm / {=1000*a:0} nm = {s:3}."]),
      },
      { // k2: ses dalgası, açık kapı aralığı
        vars: { f: { values: [510, 680, 850, 1020, 1360] }, lm: "340 / f", a: { values: [0.8, 0.9, 1, 1.2] }, s: "lm / a" },
        where: ["s >= 0.1", "s <= 0.63", yarimDegil("s", 1000)],
        answer: "s",
        distractors: ["1.5 * s", "s / 2", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)", "a / (lm * 10)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "hoparlor", kaynakEt: "f = " + f.$("f") + " Hz", lamPx: 50 * v.lm, xb: 150, engel: "kapi", ny: 70, aPx: 50 * v.a, kirinimArk: 3, arkYari: true,
            engelEt: FC(f, "kapı, a = ", "door, a = ", "Tür, a = ") + f.$("a") + " m", isinlar: [{ aci: 30, et: FC(f, "en zayıf ses", "weakest sound", "leisester Ton") }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir odadaki hoparlör {f} Hz frekanslı ses yayıyor; ses, genişliği a = {a} m olan açık bir kapıdan koridora geçiyor. Kapının ardında sesin en zayıf duyulduğu ilk doğrultu, kapının orta doğrultusuyla θ açısı yapıyor. Sesin havadaki hızı 340 m/s olduğuna göre sinθ kaçtır?",
          "A loudspeaker in a room emits sound of frequency {f} Hz; the sound passes into the corridor through an open door of width a = {a} m. Behind the door, the first direction of weakest sound makes an angle θ with the line through the middle of the door. If the speed of sound in air is 340 m/s, what is sinθ?",
          "Ein Lautsprecher in einem Zimmer sendet Schall der Frequenz {f} Hz; der Schall gelangt durch eine offene Tür der Breite a = {a} m in den Flur. Hinter der Tür schließt die erste Richtung leisesten Tons mit der Mittellinie der Tür den Winkel θ ein. Wie groß ist sinθ, wenn die Schallgeschwindigkeit in Luft 340 m/s beträgt?")),
        steps: st(["λ = v/f = 340 / {f} = {=lm:3} m.", "λ = v/f = 340 / {f} = {=lm:3} m.", "λ = v/f = 340 / {f} = {=lm:3} m."],
          ["İlk en zayıf doğrultu: a·sinθ = λ → sinθ = {=lm:3} / {a} = {s:3}.", "First direction of weakest sound: a·sinθ = λ → sinθ = {=lm:3} / {a} = {s:3}.", "Erste Richtung leisesten Tons: a·sinθ = λ → sinθ = {=lm:3} / {a} = {s:3}."]),
      },
      { // k3: dalga leğeni, doğrusal su dalgası, engel aralığı (FİZ.12.3.1)
        outcome: "FİZ.12.3.1",
        vars: { lam: { values: [1, 1.5, 2, 2.5, 3] }, a: { values: [4, 5, 6, 8, 10] }, s: "lam / a" },
        where: ["s >= 0.1", "s <= 0.63", "abs(round(1000 * s) - 1000 * s) < 0.000001"],
        answer: "s",
        distractors: ["1.5 * s", "s / 2", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)", "s / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.rect(10, 4, 320, 192, "liq"));
          s.add(f.kirinimDuzenek({ x2: 326, yc: 105, xk: 58, kaynak: "uretec", kaynakEt: FC(f, "üreteç", "generator", "Erreger"), lamPx: 8 * v.lam, xb: 150, engel: "yarik", ny: 70, aPx: 8 * v.a, kirinimArk: 4, arkYari: true,
            engelEt: "a = " + f.$("a") + " cm", isinlar: [{ aci: 30, et: FC(f, "en zayıf", "weakest", "am schwächsten") }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir dalga leğeninde doğrusal dalga üreteci, dalga boyu {lam} cm olan doğrusal dalgalar oluşturuyor. Dalgalar, iki engel arasında bırakılan a = {a} cm genişliğindeki aralıktan geçerek kırınıma uğruyor. Aralığın ardında dalga genliğinin en küçük olduğu ilk doğrultu, aralığın orta doğrultusuyla θ açısı yapıyor. Buna göre sinθ kaçtır?",
          "In a ripple tank a straight-wave generator produces straight waves of wavelength {lam} cm. The waves pass through a gap of width a = {a} cm between two barriers and are diffracted. Behind the gap, the first direction of minimum amplitude makes an angle θ with the line through the middle of the gap. What is sinθ?",
          "In einer Wellenwanne erzeugt ein Linienerreger gerade Wellen der Wellenlänge {lam} cm. Die Wellen laufen durch eine Öffnung der Breite a = {a} cm zwischen zwei Hindernissen und werden gebeugt. Hinter der Öffnung schließt die erste Richtung kleinster Amplitude mit der Mittellinie der Öffnung den Winkel θ ein. Wie groß ist sinθ?")),
        steps: st(["Aralıktan kırınımda ilk en küçük genlik doğrultusu: a·sinθ = λ.", "Diffraction at a gap, first direction of minimum amplitude: a·sinθ = λ.", "Beugung an einer Öffnung, erste Richtung kleinster Amplitude: a·sinθ = λ."],
          ["sinθ = λ/a = {lam} / {a} = {s:3}.", "sinθ = λ/a = {lam} / {a} = {s:3}.", "sinθ = λ/a = {lam} / {a} = {s:3}."]),
      },
      { // k4: mikrodalga + metal levha aralığı
        vars: { f: { values: [7.5, 10, 12.5, 15, 20] }, lm: "30 / f", a: { values: [5, 6, 8, 10, 12] }, s: "lm / a" },
        where: ["s >= 0.1", "s <= 0.63", yarimDegil("s", 1000)],
        answer: "s",
        distractors: ["1.5 * s", "s / 2", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)", "s / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "verici", kaynakEt: "f = " + f.$("f") + " GHz", lamPx: 5 * v.lm, xb: 150, engel: "kapi", ny: 70, aPx: 5 * v.a, kirinimArk: 3, arkYari: true,
            engelEt: FC(f, "metal levhalar, a = ", "metal plates, a = ", "Metallplatten, a = ") + f.$("a") + " cm", isinlar: [{ aci: 26, et: FC(f, "en zayıf sinyal", "weakest signal", "Minimum") }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir mikrodalga verici {f} GHz frekansında dalga yayıyor. Dalgalar, iki metal levha arasında bırakılan a = {a} cm genişliğindeki aralığa dik geliyor. Aralığın ardında gezdirilen alıcının en zayıf sinyali aldığı ilk doğrultu, merkez doğrultusuyla θ açısı yapıyor. Buna göre sinθ kaçtır? (c = 3·10⁸ m/s)",
          "A microwave transmitter emits waves of frequency {f} GHz. The waves fall perpendicularly on a gap of width a = {a} cm between two metal plates. The first direction in which a receiver moved behind the gap picks up the weakest signal makes an angle θ with the central direction. What is sinθ? (c = 3·10⁸ m/s)",
          "Ein Mikrowellensender strahlt Wellen der Frequenz {f} GHz ab. Die Wellen treffen senkrecht auf eine Öffnung der Breite a = {a} cm zwischen zwei Metallplatten. Die erste Richtung, in der ein hinter der Öffnung bewegter Empfänger das schwächste Signal erhält, schließt mit der Mittelrichtung den Winkel θ ein. Wie groß ist sinθ? (c = 3·10⁸ m/s)")),
        steps: st(["λ = c/f = 3·10⁸ / ({f}·10⁹) m = {=lm:1} cm.", "λ = c/f = 3·10⁸ / ({f}·10⁹) m = {=lm:1} cm.", "λ = c/f = 3·10⁸ / ({f}·10⁹) m = {=lm:1} cm."],
          ["a·sinθ = λ → sinθ = {=lm:1} / {a} = {s:3}.", "a·sinθ = λ → sinθ = {=lm:1} / {a} = {s:3}.", "a·sinθ = λ → sinθ = {=lm:1} / {a} = {s:3}."]),
      },
      { // k5: gaz lambası + ince yarık, İKİNCİ karanlık (n = 2)
        vars: { src: { values: [1, 2] }, lam: "pick(src, 589, 546)", a: { values: [2, 2.5, 3, 4, 5] }, s: "2 * lam / (1000 * a)" },
        where: ["s >= 0.1", "s <= 0.76", yarimDegil("s", 1000)],
        answer: "s",
        distractors: ["s / 2", "0.75 * s", "1.25 * s", "s / sqrt(1 + s * s)", "sqrt(1 - s * s)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lamba", kaynakEt: "λ = " + f.n(v.lam) + " nm", xb: 150, engel: "yarik", ny: 70, aPx: sinir((8 * 1000 * v.a) / v.lam, 8, 70),
            engelEt: "a = " + f.$("a") + " µm", isinlar: [{ aci: 32, et: FC(f, "2. karanlık", "2nd dark", "2. Minimum"), cift: true }, { aci: 12, et: FC(f, "1. karanlık", "1st dark", "1. Minimum"), cift: true }], aciEt: "θ", merkez: true, perde: 318 }));
          return s;
        },
        text: X((w) => w("{if:src==1|Bir sodyum lambasının 589 nm|Bir cıva lambasının 546 nm} dalga boylu ışığı, genişliği a = {a} µm olan ince bir yarıktan geçerek perdeye düşüyor. Merkez aydınlığın bir yanındaki ikinci karanlık saçağın doğrultusu, merkez doğrultusuyla θ açısı yapıyor. Buna göre sinθ kaçtır? (1 µm = 1000 nm)",
          "{if:src==1|Light of wavelength 589 nm from a sodium lamp|Light of wavelength 546 nm from a mercury lamp} passes through a narrow slit of width a = {a} µm onto a screen. The direction of the second dark fringe on one side of the central bright fringe makes an angle θ with the central direction. What is sinθ? (1 µm = 1000 nm)",
          "{if:src==1|Licht der Wellenlänge 589 nm einer Natriumlampe|Licht der Wellenlänge 546 nm einer Quecksilberlampe} fällt durch einen schmalen Spalt der Breite a = {a} µm auf einen Schirm. Die Richtung des zweiten dunklen Streifens auf einer Seite des zentralen Maximums schließt mit der Mittelrichtung den Winkel θ ein. Wie groß ist sinθ? (1 µm = 1000 nm)")),
        steps: st(["İkinci karanlık için n = 2: a·sinθ = 2·λ.", "For the second dark fringe n = 2: a·sinθ = 2·λ.", "Für den zweiten dunklen Streifen ist n = 2: a·sinθ = 2·λ."],
          ["sinθ = 2·λ/a = 2 · {=lam:0} / {=1000*a:0} = {s:3}.", "sinθ = 2·λ/a = 2 · {=lam:0} / {=1000*a:0} = {s:3}.", "sinθ = 2·λ/a = 2 · {=lam:0} / {=1000*a:0} = {s:3}."]),
      },
    ],
  });

  // ======================================================================================
  // fiz12-dalga-tek-yarik-aci-orta: karanlık doğrultusundan a, λ ya da f (ters soru)
  // ======================================================================================
  QB.add({
    ...SINIF, id: "fiz12-dalga-tek-yarik-aci-orta", level: 2, aile: "dalga-tek-yarik-aci", outcome: "FİZ.12.3.4",
    unit: "µm", decimals: 2,
    scenarios: [
      { // k1: lazer, genişliği bilinmeyen yarık → a
        vars: { lam: { values: [405, 532, 633, 650] }, at: { values: [1, 1.5, 2, 2.5, 3, 4] }, s: "round(lam / (1000 * at), 3)", ans: "lam / (1000 * s)" },
        where: ["s >= 0.1", "s <= 0.9", yarimDegil("ans", 100)],
        answer: "ans",
        distractors: ["ans / 2", "2 * ans", "lam * s / 1000", "1000 * s / lam", "lam / (1000 * sqrt(1 - s * s))"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "lazer", kaynakEt: "λ = " + f.$("lam") + " nm", xb: 150, engel: "yarik", ny: 70, aPx: 14,
            engelEt: "a = ?", isinlar: [{ aci: derece(v.s), et: FC(f, "1. karanlık", "1st dark", "1. Minimum"), cift: true }], aciEt: "θ", merkez: true, perde: 318 }));
          return s;
        },
        text: X((w) => w("Bir öğrenci, dalga boyu {lam} nm olan lazer ışığını genişliği bilinmeyen bir yarıktan geçiriyor. Perdedeki birinci karanlık saçağın doğrultusu için sinθ = {s:3} ölçülüyor. Yarığın genişliği a kaç µm'dir?",
          "A student sends laser light of wavelength {lam} nm through a slit of unknown width. For the direction of the first dark fringe on the screen, sinθ = {s:3} is measured. What is the width a of the slit, in µm?",
          "Eine Schülerin schickt Laserlicht der Wellenlänge {lam} nm durch einen Spalt unbekannter Breite. Für die Richtung des ersten dunklen Streifens auf dem Schirm wird sinθ = {s:3} gemessen. Wie breit ist der Spalt a in µm?")),
        steps: st(["Birinci karanlık: a·sinθ = λ → a = λ / sinθ.", "First dark fringe: a·sinθ = λ → a = λ / sinθ.", "Erstes Minimum: a·sinθ = λ → a = λ / sinθ."],
          ["a = {lam} / {s:3} ≈ {=ans*1000:0} nm ≈ {ans:2} µm.", "a = {lam} / {s:3} ≈ {=ans*1000:0} nm ≈ {ans:2} µm.", "a = {lam} / {s:3} ≈ {=ans*1000:0} nm ≈ {ans:2} µm."]),
      },
      { // k2: ses, açık pencere, en zayıf ses açısı → frekans
        vars: { a: { values: [0.8, 0.9, 1, 1.2, 1.5] }, i: { values: [1, 2, 3] }, th: "pick(i, 30, 37, 53)", sn: "pick(i, 0.5, 0.6, 0.8)", ans: "340 / (a * sn)" },
        where: ["ans >= 200", "ans <= 1500", yarimDegil("ans", 1)],
        answer: "ans", unit: "Hz", decimals: 0,
        distractors: ["340 * sn / a", "340 / a", "340 / (a * tan(th))", "170 / (a * sn)", "680 / (a * sn)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "hoparlor", kaynakEt: "f = ?", xb: 150, engel: "kapi", ny: 70, aPx: 50 * v.a,
            engelEt: FC(f, "pencere, a = ", "window, a = ", "Fenster, a = ") + f.$("a") + " m", engelEtAlt: true, isinlar: [{ aci: v.th, et: FC(f, "en zayıf ses", "weakest sound", "leisester Ton") }], aciEt: f.n(v.th) + "°", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir müzik odasındaki ses, genişliği a = {a} m olan açık bir pencereden dışarı çıkıyor. Dışarıda sesin en zayıf duyulduğu ilk doğrultu, pencerenin orta doğrultusuyla {=th:0}° açı yapıyor. Sesin havadaki hızı 340 m/s olduğuna göre sesin frekansı kaç Hz'tir? (sin {=th:0}° = {=sn:1})",
          "Sound from a music room leaves through an open window of width a = {a} m. Outside, the first direction of weakest sound makes an angle of {=th:0}° with the line through the middle of the window. If the speed of sound in air is 340 m/s, what is the frequency of the sound, in Hz? (sin {=th:0}° = {=sn:1})",
          "Schall aus einem Musikzimmer tritt durch ein offenes Fenster der Breite a = {a} m nach draußen. Draußen schließt die erste Richtung leisesten Tons mit der Mittellinie des Fensters {=th:0}° ein. Welche Frequenz in Hz hat der Schall, wenn die Schallgeschwindigkeit in Luft 340 m/s beträgt? (sin {=th:0}° = {=sn:1})")),
        steps: st(["İlk en zayıf doğrultu: a·sinθ = λ → λ = {a} · {=sn:1} = {=a*sn:2} m.", "First direction of weakest sound: a·sinθ = λ → λ = {a} · {=sn:1} = {=a*sn:2} m.", "Erste Richtung leisesten Tons: a·sinθ = λ → λ = {a} · {=sn:1} = {=a*sn:2} m."],
          ["f = v/λ = 340 / {=a*sn:2} ≈ {ans:0} Hz.", "f = v/λ = 340 / {=a*sn:2} ≈ {ans:0} Hz.", "f = v/λ = 340 / {=a*sn:2} ≈ {ans:0} Hz."]),
      },
      { // k3: dalga leğeni, aralık ve en küçük genlik açısı → λ (FİZ.12.3.1)
        outcome: "FİZ.12.3.1",
        vars: { a: { values: [4, 5, 6, 8, 10] }, i: { values: [1, 2, 3] }, th: "pick(i, 30, 37, 53)", sn: "pick(i, 0.5, 0.6, 0.8)", ans: "a * sn" },
        where: ["ans >= 1", "ans <= 5"],
        answer: "ans", unit: "cm", decimals: 1,
        distractors: ["a / sn", "a * tan(th)", "a * sn / 2", "2 * a * sn", "a * cos(th)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.rect(10, 4, 320, 194, "liq"));
          s.add(f.kirinimDuzenek({ x2: 326, yc: 105, xk: 58, kaynak: "uretec", kaynakEt: FC(f, "üreteç", "generator", "Erreger"), xb: 150, engel: "yarik", ny: 70, aPx: 8 * v.a,
            engelEt: "a = " + f.$("a") + " cm", engelEtAlt: true, isinlar: [{ aci: v.th, et: FC(f, "en zayıf", "weakest", "am schwächsten") }], aciEt: f.n(v.th) + "°", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir dalga leğeninde doğrusal dalgalar, iki engel arasındaki a = {a} cm genişliğindeki aralıktan geçerek kırınıma uğruyor. Aralığın ardında genliğin en küçük olduğu ilk doğrultu, aralığın orta doğrultusuyla {=th:0}° açı yapıyor. Dalgaların dalga boyu kaç cm'dir? (sin {=th:0}° = {=sn:1})",
          "In a ripple tank straight waves pass through a gap of width a = {a} cm between two barriers and are diffracted. Behind the gap, the first direction of minimum amplitude makes an angle of {=th:0}° with the line through the middle of the gap. What is the wavelength of the waves, in cm? (sin {=th:0}° = {=sn:1})",
          "In einer Wellenwanne laufen gerade Wellen durch eine Öffnung der Breite a = {a} cm zwischen zwei Hindernissen und werden gebeugt. Hinter der Öffnung schließt die erste Richtung kleinster Amplitude mit der Mittellinie der Öffnung {=th:0}° ein. Welche Wellenlänge in cm haben die Wellen? (sin {=th:0}° = {=sn:1})")),
        steps: st(["İlk en küçük genlik doğrultusu: a·sinθ = λ.", "First direction of minimum amplitude: a·sinθ = λ.", "Erste Richtung kleinster Amplitude: a·sinθ = λ."],
          ["λ = {a} · {=sn:1} = {ans:1} cm.", "λ = {a} · {=sn:1} = {ans:1} cm.", "λ = {a} · {=sn:1} = {ans:1} cm."]),
      },
      { // k4: mikrodalga, İKİNCİ en zayıf sinyal doğrultusu → frekans
        vars: { a: { values: [8, 10, 12, 15, 20] }, ft: { values: [10, 12.5, 15, 20, 25] }, lm: "30 / ft", s: "round(2 * lm / a, 3)", ans: "60 / (a * s)" },
        where: ["s >= 0.2", "s <= 0.9", yarimDegil("ans", 10)],
        answer: "ans", unit: "GHz", decimals: 1,
        distractors: ["30 / (a * s)", "45 / (a * s)", "75 / (a * s)", "60 / a", "120 / (a * s)", "a * s / 6"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 105, xk: 52, kaynak: "verici", kaynakEt: "f = ?", xb: 150, engel: "kapi", ny: 70, aPx: 4 * v.a,
            engelEt: FC(f, "metal levhalar, a = ", "metal plates, a = ", "Metallplatten, a = ") + f.$("a") + " cm", engelEtAlt: true, isinlar: [{ aci: derece(v.s), et: FC(f, "2. en zayıf", "2nd weakest", "2. Minimum") }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir mikrodalga vericinin dalgaları, iki metal levha arasındaki a = {a} cm genişliğindeki aralığa dik gönderiliyor. Aralığın ardında gezdirilen alıcı, merkezden itibaren aynı yanda ikinci kez en zayıf sinyali, sinθ = {s:3} olan doğrultuda alıyor. Vericinin frekansı kaç GHz'tir? (c = 3·10⁸ m/s)",
          "The waves of a microwave transmitter fall perpendicularly on a gap of width a = {a} cm between two metal plates. Moving away from the centre on one side, a receiver behind the gap finds the weakest signal for the second time in the direction with sinθ = {s:3}. What is the frequency of the transmitter, in GHz? (c = 3·10⁸ m/s)",
          "Die Wellen eines Mikrowellensenders treffen senkrecht auf eine Öffnung der Breite a = {a} cm zwischen zwei Metallplatten. Ein Empfänger hinter der Öffnung findet, von der Mitte aus auf einer Seite, das schwächste Signal zum zweiten Mal in der Richtung mit sinθ = {s:3}. Welche Frequenz in GHz hat der Sender? (c = 3·10⁸ m/s)")),
        steps: st(["İkinci en zayıf doğrultu: a·sinθ = 2·λ → λ = {a} · {s:3} / 2 = {=a*s/2:2} cm.", "Second direction of weakest signal: a·sinθ = 2·λ → λ = {a} · {s:3} / 2 = {=a*s/2:2} cm.", "Zweites Minimum: a·sinθ = 2·λ → λ = {a} · {s:3} / 2 = {=a*s/2:2} cm."],
          ["f = c/λ = 3·10⁸ / ({=a*s/2:2}·10⁻² m) ≈ {ans:1}·10⁹ Hz = {ans:1} GHz.", "f = c/λ = 3·10⁸ / ({=a*s/2:2}·10⁻² m) ≈ {ans:1}·10⁹ Hz = {ans:1} GHz.", "f = c/λ = 3·10⁸ / ({=a*s/2:2}·10⁻² m) ≈ {ans:1}·10⁹ Hz = {ans:1} GHz."]),
      },
      { // k5: düzenek suya daldırılıyor — suda λ kısalır (model değişir)
        vars: { lam: { values: [532, 633, 650] }, at: { values: [1, 1.5, 2, 2.5, 3] }, s: "round(0.75 * lam / (1000 * at), 3)", ans: "0.75 * lam / (1000 * s)" },
        where: ["s >= 0.1", "s <= 0.9", yarimDegil("ans", 100)],
        answer: "ans",
        distractors: ["lam / (1000 * s)", "lam * 4 / 3 / (1000 * s)", "ans / 2", "0.75 * lam * s / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.rect(10, 6, 320, 172, "liq"));
          s.add(f.kirinimDuzenek({ x2: 330, yc: 100, xk: 52, kaynak: "lazer", kaynakEt: "λ_{hava} = " + f.$("lam") + " nm", xb: 150, engel: "yarik", ny: 66, aPx: 14,
            engelEt: "a = ?", isinlar: [{ aci: derece(v.s), et: FC(f, "1. karanlık", "1st dark", "1. Minimum"), cift: true }], aciEt: "θ", merkez: true, perde: 318 }));
          s.add(f.text(170, 190, FC(f, "su (n = 4/3)", "water (n = 4/3)", "Wasser (n = 4/3)"), { cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Havadaki dalga boyu {lam} nm olan lazer ışığıyla kurulan tek yarık düzeneği, perdesiyle birlikte tümüyle suya (n<sub>su</sub> = 4/3) daldırılıyor. Su içindeki perdede birinci karanlık saçağın doğrultusu için sinθ = {s:3} ölçülüyor. Yarığın genişliği a kaç µm'dir?",
          "A single-slit set-up using laser light of wavelength {lam} nm in air is completely immersed in water (n<sub>water</sub> = 4/3) together with its screen. Under water, sinθ = {s:3} is measured for the direction of the first dark fringe. What is the width a of the slit, in µm?",
          "Ein Einzelspaltaufbau mit Laserlicht der Wellenlänge {lam} nm in Luft wird samt Schirm vollständig in Wasser (n<sub>Wasser</sub> = 4/3) getaucht. Unter Wasser wird für die Richtung des ersten dunklen Streifens sinθ = {s:3} gemessen. Wie breit ist der Spalt a in µm?")),
        steps: st(["Suda frekans değişmez, dalga boyu kısalır: λ<sub>su</sub> = λ / n<sub>su</sub> = {lam} · 3/4 = {=0.75*lam:2} nm.", "In water the frequency stays the same and the wavelength gets shorter: λ<sub>water</sub> = λ / n = {lam} · 3/4 = {=0.75*lam:2} nm.", "Im Wasser bleibt die Frequenz gleich, die Wellenlänge wird kürzer: λ<sub>Wasser</sub> = λ / n = {lam} · 3/4 = {=0.75*lam:2} nm."],
          ["a·sinθ = λ<sub>su</sub> → a = {=0.75*lam:2} / {s:3} ≈ {=ans*1000:0} nm ≈ {ans:2} µm.", "a·sinθ = λ<sub>water</sub> → a = {=0.75*lam:2} / {s:3} ≈ {=ans*1000:0} nm ≈ {ans:2} µm.", "a·sinθ = λ<sub>Wasser</sub> → a = {=0.75*lam:2} / {s:3} ≈ {=ans*1000:0} nm ≈ {ans:2} µm."]),
      },
    ],
  });
})();
