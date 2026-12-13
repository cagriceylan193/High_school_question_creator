// FİZİK · dalga (12. sınıf) — aile33 düzeneklerinin zor (iki adım / durum değişimi) üyeleri (issue #50, aile34):
//   kırınım ağı, iki kaynaklı girişim çizgileri, tek yarıkta karanlık doğrultuları.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile34.js) yeniden hesaplar.
// Şekiller: figures.js → kirinimDuzenek, ciftKaynakSahne (+ temel parçalar: ok, nokta, ölçü çizgisi).
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  // adım adım çözüm: st([tr, en, de], [tr, en, de], …)
  const st = (...rows) => X((w) => rows.map((r) => w(r[0], r[1], r[2])));
  const derece = (x) => (Math.asin(Math.min(1, Math.max(0, x))) * 180) / Math.PI;
  const sinir = (x, a, b) => Math.max(a, Math.min(b, x));
  const cizEt = (f) => FC(f, "çizgi/mm", "lines/mm", "Linien/mm");
  const SINIF = { celdiriciIsaret: true, subject: "fizik", topic: "dalga", grade: 12 };
  // yuvarlama sınırında (…5) kalan değerleri ele: e·k'nin kesir kısmı 0,5'e yakın olmasın (k = 10^ondalık)
  const yarimDegil = (e, k) => `abs(${k} * (${e}) - floor(${k} * (${e})) - 0.5) > 0.02`;
  // r, bir tam sayıya çok yakın olmasın (mertebe / doğrultu sayımında sınır durumu: θ ≈ 90°)
  const tamDegil = (r) => [`${r} - floor(${r}) > 0.05`, `${r} - floor(${r}) < 0.95`];
  const r1 = (x) => Math.round(x * 10) / 10;

  // kırınım doğrultusu merkez doğrusunun ALTINA (kirinimDuzenek yalnız üste tek ışın çizer); uçta etiket, isteğe bağlı açı yayı
  const asagiIsin = (f, o) => {
    const a = (o.aci * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
    const R = Math.min((o.x2 - o.xb) / c, sn > 1e-6 ? (o.yc - o.ytop) / sn : 1e9);
    const ex = o.xb + R * c, ey = o.yc + R * sn, sagda = ex > o.x2 - 2;
    let g = f.arrow(o.xb, o.yc, ex, ey, "acc", 7);
    if (o.et) g += f.text(sagda ? ex - 6 : ex, ey + 10, o.et, { a: sagda ? "end" : "middle", halo: true, size: 11 });
    if (o.aciEt) {
      const rA = o.aciR || 30;
      g += f.path(`M ${r1(o.xb + rA)} ${r1(o.yc)} A ${rA} ${rA} 0 0 1 ${r1(o.xb + rA * c)} ${r1(o.yc + rA * sn)}`, "thin");
      g += f.text(o.xb + (rA + 11) * Math.cos(a / 2), o.yc + (rA + 11) * Math.sin(a / 2), o.aciEt, { halo: true, size: 12 });
    }
    return g;
  };
  // ciftKaynakSahne'nin "uzak" seçeneğiyle aynı ölçek: S₁, S₂, P piksel konumları (şekle ek parça koymak için)
  const kaynakYer = (o) => {
    const { r1: a, r2: b, d } = o.uzak, xm = o.x + o.w / 2;
    const k = Math.min((o.ys - o.y - 18) / Math.max(a, b), (o.w - 30) / d), dPx = d * k;
    const xp = (a * a - b * b + d * d) / (2 * d), yp = Math.sqrt(Math.max(0, a * a - xp * xp));
    return { k, s1: [xm - dPx / 2, o.ys], s2: [xm + dPx / 2, o.ys], P: [xm - dPx / 2 + xp * k, o.ys - yp * k] };
  };

  // ======================================================================================
  // fiz12-dalga-kirinim-agi-zor: iki adım — ayar + ölçüm, mertebe çakışması, frekans değişimi, duvar geometrisi, lazer değişimi
  // ======================================================================================
  QB.add({
    ...SINIF, id: "fiz12-dalga-kirinim-agi-zor", level: 3, aile: "dalga-kirinim-agi", outcome: "FİZ.12.3.4",
    unit: "nm", decimals: 0,
    scenarios: [
      { // k1: spektrometre — önce bilinen çizgiyle ağ ayarı (d), sonra cıva lambasının bilinmeyen çizgisi
        vars: { k: { values: [1, 2] }, lam0: "pick(k, 656, 589)", N: { values: [300, 400, 500, 600] }, s0: "round(lam0 * N / 1000000, 3)",
          lt: { values: [405, 436, 546, 577] }, n: { values: [1, 2] }, s1: "round(n * lt * N / 1000000, 3)", ans: "lam0 * s1 / (n * s0)" },
        where: ["s1 >= 0.1", "s1 <= 0.9", "abs(s1 - s0) > 0.04", yarimDegil("ans", 1)],
        answer: "ans",
        distractors: ["lam0 * s1 / s0", "lam0 * s0 / (n * s1)", "lam0 * s1 * sqrt(1 - s0 * s0) / (n * s0 * sqrt(1 - s1 * s1))", "n * lam0 * s1 / s0", "lam0 * s0 * s1 / n", "lam0 * s1 / ((n + 1) * s0)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), xb = 150, yc = 100, x2 = 330, ny = 70;
          s.add(f.kirinimDuzenek({ x2, yc, xk: 52, kaynak: "lamba", kaynakEt: "λ_0 = " + f.$("lam0") + " nm", xb, engel: "ag", ny, dPx: 6,
            engelEt: "N = ?", isinlar: [{ aci: derece(v.s0), et: "λ_0: n = 1" }], aciEt: "θ_0", merkez: true }));
          s.add(asagiIsin(f, { xb, yc, x2, ytop: yc - ny - 6, aci: derece(v.s1), et: "λ = ?: n = " + f.$("n"), aciEt: "θ" }));
          return s;
        },
        text: X((w) => w("Çizgi sayısı bilinmeyen bir kırınım ağı bir spektrometreye yerleştiriliyor; ışık ağa her ölçümde dik gelmektedir. Ağ önce dalga boyu λ<sub>0</sub> = {lam0} nm olan {if:k==1|hidrojen lambasının kırmızı çizgisiyle|sodyum lambasının sarı çizgisiyle} ayarlanıyor: bu çizginin 1. mertebe aydınlığı için sinθ<sub>0</sub> = {s0:3} okunuyor. Sonra lamba yerine bir cıva lambası konuyor ve tayftaki bir çizginin {n}. mertebe aydınlığı için sinθ = {s1:3} okunuyor. Bu çizginin dalga boyu kaç nm'dir?",
          "A diffraction grating with an unknown number of lines is placed in a spectrometer; in every measurement the light falls on it at normal incidence. The grating is first calibrated with the {if:k==1|red line of a hydrogen lamp|yellow line of a sodium lamp}, of wavelength λ<sub>0</sub> = {lam0} nm: for the first-order bright fringe of this line, sinθ<sub>0</sub> = {s0:3} is read. The lamp is then replaced by a mercury lamp, and for the order-{n} bright fringe of one spectral line sinθ = {s1:3} is read. What is the wavelength of this line, in nm?",
          "Ein Beugungsgitter mit unbekannter Linienzahl wird in ein Spektrometer gesetzt; das Licht fällt bei jeder Messung senkrecht darauf. Zuerst wird das Gitter mit der {if:k==1|roten Linie einer Wasserstofflampe|gelben Linie einer Natriumlampe} der Wellenlänge λ<sub>0</sub> = {lam0} nm kalibriert: Für das helle Maximum 1. Ordnung dieser Linie wird sinθ<sub>0</sub> = {s0:3} abgelesen. Dann wird die Lampe durch eine Quecksilberlampe ersetzt, und für das helle Maximum {n}. Ordnung einer Spektrallinie wird sinθ = {s1:3} abgelesen. Welche Wellenlänge in nm hat diese Linie?")),
        steps: st(["Ayar: d·sinθ<sub>0</sub> = 1·λ<sub>0</sub> → d = {lam0} / {s0:3} ≈ {=lam0/s0:0} nm (milimetresinde yaklaşık {=1000000*s0/lam0:0} çizgi).", "Calibration: d·sinθ<sub>0</sub> = 1·λ<sub>0</sub> → d = {lam0} / {s0:3} ≈ {=lam0/s0:0} nm (about {=1000000*s0/lam0:0} lines per mm).", "Kalibrierung: d·sinθ<sub>0</sub> = 1·λ<sub>0</sub> → d = {lam0} / {s0:3} ≈ {=lam0/s0:0} nm (etwa {=1000000*s0/lam0:0} Linien pro mm)."],
          ["Bilinmeyen çizgi, aynı ağ: d·sinθ = n·λ → λ = d·sinθ / n = {=lam0/s0:0} · {s1:3} / {n} ≈ {ans:0} nm.", "Unknown line, same grating: d·sinθ = n·λ → λ = d·sinθ / n = {=lam0/s0:0} · {s1:3} / {n} ≈ {ans:0} nm.", "Unbekannte Linie, gleiches Gitter: d·sinθ = n·λ → λ = d·sinθ / n = {=lam0/s0:0} · {s1:3} / {n} ≈ {ans:0} nm."]),
      },
      { // k2: Güneş ışığı — yüksek mertebelerin üst üste binmesi (n₁·λ₁ = n₂·λ₂)
        vars: { i: { values: [1, 2] }, n1: "pick(i, 3, 4)", n2: "pick(i, 2, 3)", l1: { values: [400, 410, 420, 430, 440, 450, 460] }, N: { values: [100, 150, 200, 250, 300] },
          s: "n1 * l1 * N / 1000000", ans: "n1 * l1 / n2" },
        where: ["s <= 0.9", "ans <= 700", yarimDegil("ans", 1)],
        answer: "ans",
        distractors: ["l1", "n2 * l1 / n1", "n1 * l1", "2 * l1", "n1 * l1 / (n2 + 1)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), xb = 150, yc = 100, x2 = 330, ny = 70, a = derece(v.s);
          s.add(f.kirinimDuzenek({ x2, yc, xk: 52, kaynak: "lamba", kaynakEt: FC(f, "Güneş ışığı", "sunlight", "Sonnenlicht"), xb, engel: "ag", ny, dPx: sinir(2400 / v.N, 4, 20),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), isinlar: [{ aci: a, et: "λ_1: n = " + f.$("n1") }], aciEt: "θ", merkez: true }));
          s.add(asagiIsin(f, { xb, yc, x2, ytop: yc - ny - 6, aci: a, et: "λ_2 = ?: n = " + f.$("n2") }));
          return s;
        },
        text: X((w) => w("Güneş ışığı, milimetresinde {N} çizgi bulunan bir kırınım ağına dik gönderiliyor ve oluşan tayflar perdede inceleniyor. {n1}. mertebe tayfta dalga boyu λ<sub>1</sub> = {l1} nm olan ışığın aydınlığı, {n2}. mertebe tayftaki başka bir rengin aydınlığıyla aynı doğrultuya düşüyor. Bu rengin dalga boyu λ<sub>2</sub> kaç nm'dir?",
          "Sunlight falls at normal incidence on a grating with {N} lines per millimetre, and the spectra are viewed on a screen. In the order-{n1} spectrum, the bright fringe of light of wavelength λ<sub>1</sub> = {l1} nm falls in the same direction as the bright fringe of another colour from the order-{n2} spectrum. What is the wavelength λ<sub>2</sub> of this colour, in nm?",
          "Sonnenlicht fällt senkrecht auf ein Gitter mit {N} Linien pro Millimeter, und die Spektren werden auf einem Schirm betrachtet. Im Spektrum {n1}. Ordnung fällt das Maximum des Lichts der Wellenlänge λ<sub>1</sub> = {l1} nm in dieselbe Richtung wie das Maximum einer anderen Farbe aus dem Spektrum {n2}. Ordnung. Welche Wellenlänge λ<sub>2</sub> in nm hat diese Farbe?")),
        steps: st(["Ortak doğrultu, λ<sub>1</sub> ışığından: sinθ = n<sub>1</sub>·λ<sub>1</sub>/d = {n1} · {l1} · {N} / 10⁶ = {=s:3} (d = 10⁶/{N} nm ≈ {=1000000/N:0} nm).", "Common direction, from the λ<sub>1</sub> light: sinθ = n<sub>1</sub>·λ<sub>1</sub>/d = {n1} · {l1} · {N} / 10⁶ = {=s:3} (d = 10⁶/{N} nm ≈ {=1000000/N:0} nm).", "Gemeinsame Richtung, aus dem λ<sub>1</sub>-Licht: sinθ = n<sub>1</sub>·λ<sub>1</sub>/d = {n1} · {l1} · {N} / 10⁶ = {=s:3} (d = 10⁶/{N} nm ≈ {=1000000/N:0} nm)."],
          ["Aynı doğrultuda {n2}. mertebe: d·sinθ = {n2}·λ<sub>2</sub> → λ<sub>2</sub> = {=1000000/N:0} · {=s:3} / {n2} ≈ {ans:0} nm (n<sub>1</sub>·λ<sub>1</sub> = n<sub>2</sub>·λ<sub>2</sub>).", "Order {n2} in the same direction: d·sinθ = {n2}·λ<sub>2</sub> → λ<sub>2</sub> = {=1000000/N:0} · {=s:3} / {n2} ≈ {ans:0} nm (n<sub>1</sub>·λ<sub>1</sub> = n<sub>2</sub>·λ<sub>2</sub>).", "{n2}. Ordnung in derselben Richtung: d·sinθ = {n2}·λ<sub>2</sub> → λ<sub>2</sub> = {=1000000/N:0} · {=s:3} / {n2} ≈ {ans:0} nm (n<sub>1</sub>·λ<sub>1</sub> = n<sub>2</sub>·λ<sub>2</sub>)."]),
      },
      { // k3: dalga leğeni, tarak biçimli engel (su dalgası ağı) — frekans değişince birinci mertebe doğrultusu (FİZ.12.3.1)
        outcome: "FİZ.12.3.1",
        vars: { d: { values: [4, 5, 6, 8] }, s1: { values: [0.3, 0.4, 0.5, 0.6] }, f1: { values: [6, 8, 10, 12] }, f2: { values: [5, 8, 10, 12, 15, 16, 20] },
          lm1: "d * s1", v: "lm1 * f1", ans: "s1 * f1 / f2" },
        where: ["abs(f2 - f1) > 0.5", "lm1 >= 1", "lm1 <= 3.5", "v >= 10", "v <= 45", "ans >= 0.1", "ans <= 0.9", yarimDegil("ans", 1000)],
        answer: "ans", unit: "", decimals: 3,
        distractors: ["s1 * f2 / f1", "s1", "sqrt(1 - ans * ans)", "ans / sqrt(1 + ans * ans)", "2 * ans"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 5;
          s.add(f.rect(10, 4, 320, 192, "liq"));
          s.add(f.kirinimDuzenek({ x2: 326, yc: 100, xk: 58, kaynak: "uretec", kaynakEt: FC(f, "üreteç", "generator", "Erreger"), lamPx: k * v.lm1, xb: 150, engel: "ag", ny: 72, dPx: k * v.d,
            engelEt: "d = " + f.$("d") + " cm", isinlar: [{ aci: derece(v.s1), et: "n = 1" }], aciEt: "θ_1", merkez: true }));
          s.add(f.text(318, 186, "f_1 = " + f.$("f1") + " Hz → f_2 = " + f.$("f2") + " Hz", { a: "end", cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Bir dalga leğeninde doğrusal dalga üreteci, dalgaları tarak biçimli bir engele dik gönderiyor. Engelde eşit aralıklı çok sayıda dar açıklık vardır; komşu açıklıkların ortaları arası uzaklık d = {d} cm'dir ve engel bir kırınım ağı gibi davranır. Üreteç f<sub>1</sub> = {f1} Hz frekansla çalışırken birinci mertebe en büyük genlik doğrultusu için sinθ<sub>1</sub> = {s1:1} ölçülüyor. Su derinliği değiştirilmeden frekans f<sub>2</sub> = {f2} Hz yapılırsa birinci mertebe doğrultusu için sinθ<sub>2</sub> kaç olur?",
          "In a ripple tank a straight-wave generator sends waves perpendicularly onto a comb-shaped barrier. The barrier has many equally spaced narrow openings; the centres of neighbouring openings are d = {d} cm apart, so the barrier acts as a diffraction grating. With the generator at f<sub>1</sub> = {f1} Hz, sinθ<sub>1</sub> = {s1:1} is measured for the first-order direction of maximum amplitude. If the frequency is changed to f<sub>2</sub> = {f2} Hz without changing the water depth, what will sinθ<sub>2</sub> be for the first-order direction?",
          "In einer Wellenwanne schickt ein Linienerreger Wellen senkrecht auf ein kammförmiges Hindernis. Das Hindernis hat viele gleich weit voneinander entfernte schmale Öffnungen; die Mitten benachbarter Öffnungen liegen d = {d} cm auseinander, sodass das Hindernis wie ein Beugungsgitter wirkt. Bei der Erregerfrequenz f<sub>1</sub> = {f1} Hz wird für die Richtung größter Amplitude 1. Ordnung sinθ<sub>1</sub> = {s1:1} gemessen. Welchen Wert hat sinθ<sub>2</sub> für die Richtung 1. Ordnung, wenn die Frequenz ohne Änderung der Wassertiefe auf f<sub>2</sub> = {f2} Hz gestellt wird?")),
        steps: st(["f<sub>1</sub> iken birinci mertebe: d·sinθ<sub>1</sub> = λ<sub>1</sub> → λ<sub>1</sub> = {d} · {s1:1} = {=lm1:1} cm; v = λ<sub>1</sub>·f<sub>1</sub> = {=lm1:1} · {f1} = {=v:0} cm/s.", "At f<sub>1</sub>, first order: d·sinθ<sub>1</sub> = λ<sub>1</sub> → λ<sub>1</sub> = {d} · {s1:1} = {=lm1:1} cm; v = λ<sub>1</sub>·f<sub>1</sub> = {=lm1:1} · {f1} = {=v:0} cm/s.", "Bei f<sub>1</sub>, 1. Ordnung: d·sinθ<sub>1</sub> = λ<sub>1</sub> → λ<sub>1</sub> = {d} · {s1:1} = {=lm1:1} cm; v = λ<sub>1</sub>·f<sub>1</sub> = {=lm1:1} · {f1} = {=v:0} cm/s."],
          ["Derinlik aynı → v aynı: λ<sub>2</sub> = v / f<sub>2</sub> = {=v:0} / {f2} ≈ {=v/f2:3} cm.", "Same depth → same v: λ<sub>2</sub> = v / f<sub>2</sub> = {=v:0} / {f2} ≈ {=v/f2:3} cm.", "Gleiche Tiefe → gleiches v: λ<sub>2</sub> = v / f<sub>2</sub> = {=v:0} / {f2} ≈ {=v/f2:3} cm."],
          ["sinθ<sub>2</sub> = λ<sub>2</sub> / d = {=v/f2:3} / {d} ≈ {ans:3}.", "sinθ<sub>2</sub> = λ<sub>2</sub> / d = {=v/f2:3} / {d} ≈ {ans:3}.", "sinθ<sub>2</sub> = λ<sub>2</sub> / d = {=v/f2:3} / {d} ≈ {ans:3}."]),
      },
      { // k4: lazer kalem + ağ + duvar — sinθ'dan tanθ'ya, duvarda iki birinci mertebe lekesi arası uzaklık
        vars: { lam: { values: [405, 532, 650] }, N: { values: [300, 400, 500, 600, 800, 1000] }, L: { values: [1, 1.5, 2] },
          s: "lam * N / 1000000", tn: "s / sqrt(1 - s * s)", y: "100 * L * tn", ans: "2 * y" },
        where: ["s >= 0.2", "s <= 0.6", "ans <= 200", yarimDegil("ans", 10)],
        answer: "ans", unit: "cm", decimals: 1,
        distractors: ["y", "2 * L * 100 * s", "L * 100 * s", "2 * L * 100 * s * sqrt(1 - s * s)", "4 * y"],
        figure: (v, f) => {
          const s = f.svg(340, 200), xb = 186, yc = 102, xp = 290, a = derece(v.s), h = (xp - xb) * v.tn;
          s.add(f.kirinimDuzenek({ x2: xp, yc, xk: 44, kaynak: "lazer", kaynakEt: "λ = " + f.$("lam") + " nm", xb, engel: "ag", ny: 76, dPx: sinir(2400 / v.N, 4, 20),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), isinlar: [{ aci: a, et: "n = 1", cift: true }], aciEt: "θ", merkez: true, perde: xp, aciR: 28 }));
          s.add(f.dot(xp, yc - h, 3.5), f.dot(xp, yc + h, 3.5), f.dimV(xp + 14, yc - h, yc + h, "?", false, true), f.dimH(xb, xp, 194, "L = " + f.$("L") + " m", false, true));
          return s;
        },
        text: X((w) => w("Dalga boyu {lam} nm olan bir lazer kalem, milimetresinde {N} çizgi bulunan bir kırınım ağına dik tutuluyor. Ağdan L = {L} m uzaktaki duvar ağa paraleldir. Duvarda merkez lekenin iki yanında oluşan birinci mertebe lekeler arasındaki uzaklık kaç cm'dir?",
          "A laser pointer of wavelength {lam} nm is held perpendicular to a diffraction grating with {N} lines per millimetre. A wall L = {L} m from the grating is parallel to it. On the wall, how far apart are the two first-order spots on either side of the central spot, in cm?",
          "Ein Laserpointer der Wellenlänge {lam} nm wird senkrecht auf ein Beugungsgitter mit {N} Linien pro Millimeter gerichtet. Eine Wand im Abstand L = {L} m vom Gitter steht parallel dazu. Wie weit liegen die beiden Flecke 1. Ordnung links und rechts vom mittleren Fleck auf der Wand auseinander, in cm?")),
        steps: st(["d·sinθ = λ → sinθ = λ·N = {lam} · {N} / 10⁶ = {=s:3}.", "d·sinθ = λ → sinθ = λ·N = {lam} · {N} / 10⁶ = {=s:3}.", "d·sinθ = λ → sinθ = λ·N = {lam} · {N} / 10⁶ = {=s:3}."],
          ["cosθ = √(1 − sin²θ) ≈ {=sqrt(1-s*s):3} → tanθ = sinθ / cosθ ≈ {=tn:3} (açı küçük değil; sinθ ≈ tanθ alınamaz).", "cosθ = √(1 − sin²θ) ≈ {=sqrt(1-s*s):3} → tanθ = sinθ / cosθ ≈ {=tn:3} (the angle is not small, so sinθ ≈ tanθ does not hold).", "cosθ = √(1 − sin²θ) ≈ {=sqrt(1-s*s):3} → tanθ = sinθ / cosθ ≈ {=tn:3} (der Winkel ist nicht klein; sinθ ≈ tanθ gilt nicht)."],
          ["Duvarda bir leke merkezden y = L·tanθ ≈ {=100*L:0} · {=tn:3} ≈ {=y:1} cm uzakta; iki leke arası 2y ≈ {ans:1} cm.", "On the wall one spot is y = L·tanθ ≈ {=100*L:0} · {=tn:3} ≈ {=y:1} cm from the centre; the two spots are 2y ≈ {ans:1} cm apart.", "Auf der Wand liegt ein Fleck y = L·tanθ ≈ {=100*L:0} · {=tn:3} ≈ {=y:1} cm von der Mitte entfernt; die beiden Flecke liegen 2y ≈ {ans:1} cm auseinander."]),
      },
      { // k5: yarım silindir perde, kırmızı lazer yerine kısa dalga boylu lazer — görülen leke sayısındaki artış
        vars: { N: { values: [300, 400, 500, 600, 700, 800] }, l1: { values: [633, 650, 660] }, l2: { values: [405, 450, 488, 520, 532] },
          r1: "1000000 / (N * l1)", r2: "1000000 / (N * l2)", ans: "2 * (floor(r2) - floor(r1))" },
        where: ["ans >= 2", ...tamDegil("r1"), ...tamDegil("r2")],
        answer: "ans", unit: "", decimals: 0,
        distractors: ["floor(r2) - floor(r1)", "2 * floor(r2) + 1", "2 * (floor(r2) - floor(r1)) + 1", "2 * round(r2) - 2 * round(r1)", "2 * floor(r1) + 1", "2 * (floor(r2) - floor(r1)) + 2"],
        figure: (v, f) => {
          const s = f.svg(340, 200), xb = 190, yc = 100, R = 82;
          s.add(f.kirinimDuzenek({ x2: xb + R, yc, xk: 60, kaynak: "lazer", xb, engel: "ag", ny: 34, dPx: sinir(2400 / v.N, 4, 12),
            engelEt: "N = " + f.$("N") + " " + cizEt(f), engelEtAlt: true, merkez: true }));
          s.add(f.path(`M ${xb} ${yc - R} A ${R} ${R} 0 0 1 ${xb} ${yc + R}`, "screen"));
          s.add(f.text(xb + R * 0.72 + 8, yc - R * 0.72 - 6, FC(f, "perde", "screen", "Schirm"), { a: "start", cls: "mut", halo: true, size: 11 }));
          s.add(f.text(12, 150, "λ_1 = " + f.$("l1") + " nm", { a: "start", cls: "mut", halo: true, size: 11 }), f.text(12, 168, "λ_2 = " + f.$("l2") + " nm", { a: "start", cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Milimetresinde {N} çizgi bulunan bir kırınım ağının arkasına, ağı merkez alan yarım silindir biçiminde bir perde konuyor; böylece ağdan hangi doğrultuda ışık çıkarsa perdede bir leke görülüyor. Ağa önce dalga boyu λ<sub>1</sub> = {l1} nm olan kırmızı lazer, sonra dalga boyu λ<sub>2</sub> = {l2} nm olan bir lazer dik gönderiliyor. İkinci lazerle perdede görülen aydınlık leke sayısı (merkez leke dahil) birinciye göre kaç fazladır?",
          "Behind a diffraction grating with {N} lines per millimetre, a half-cylinder screen centred on the grating is set up, so that a spot appears on the screen for every direction in which light leaves the grating. First a red laser of wavelength λ<sub>1</sub> = {l1} nm and then a laser of wavelength λ<sub>2</sub> = {l2} nm is shone perpendicularly onto the grating. How many more bright spots (including the central spot) are seen on the screen with the second laser than with the first?",
          "Hinter einem Beugungsgitter mit {N} Linien pro Millimeter steht ein halbzylinderförmiger Schirm, dessen Mitte das Gitter ist; so erscheint für jede Richtung, in der Licht das Gitter verlässt, ein Fleck auf dem Schirm. Zuerst wird ein roter Laser der Wellenlänge λ<sub>1</sub> = {l1} nm, dann ein Laser der Wellenlänge λ<sub>2</sub> = {l2} nm senkrecht auf das Gitter gerichtet. Wie viele helle Flecke (einschließlich des mittleren) sieht man mit dem zweiten Laser mehr als mit dem ersten?")),
        steps: st(["d = 10⁶/{N} nm ≈ {=1000000/N:0} nm; bir mertebe ancak n·λ < d ise görülür. λ<sub>1</sub>: n < {=r1:2} → n<sub>maks</sub> = {=floor(r1):0}, leke sayısı 2·{=floor(r1):0} + 1 = {=2*floor(r1)+1:0}.", "d = 10⁶/{N} nm ≈ {=1000000/N:0} nm; an order is seen only if n·λ < d. λ<sub>1</sub>: n < {=r1:2} → n<sub>max</sub> = {=floor(r1):0}, number of spots 2·{=floor(r1):0} + 1 = {=2*floor(r1)+1:0}.", "d = 10⁶/{N} nm ≈ {=1000000/N:0} nm; eine Ordnung ist nur sichtbar, wenn n·λ < d. λ<sub>1</sub>: n < {=r1:2} → n<sub>max</sub> = {=floor(r1):0}, Zahl der Flecke 2·{=floor(r1):0} + 1 = {=2*floor(r1)+1:0}."],
          ["λ<sub>2</sub>: n < {=r2:2} → n<sub>maks</sub> = {=floor(r2):0}, leke sayısı {=2*floor(r2)+1:0}.", "λ<sub>2</sub>: n < {=r2:2} → n<sub>max</sub> = {=floor(r2):0}, number of spots {=2*floor(r2)+1:0}.", "λ<sub>2</sub>: n < {=r2:2} → n<sub>max</sub> = {=floor(r2):0}, Zahl der Flecke {=2*floor(r2)+1:0}."],
          ["Artış: {=2*floor(r2)+1:0} − {=2*floor(r1)+1:0} = {ans} leke (her yeni mertebe iki yanda birer leke ekler).", "Increase: {=2*floor(r2)+1:0} − {=2*floor(r1)+1:0} = {ans} spots (each new order adds one spot on each side).", "Zunahme: {=2*floor(r2)+1:0} − {=2*floor(r1)+1:0} = {ans} Flecke (jede neue Ordnung fügt auf jeder Seite einen Fleck hinzu)."]),
      },
    ],
  });

  // ======================================================================================
  // fiz12-dalga-cift-kaynak-cizgi-zor: iki adım — uzak cetvel, kaydırılan kaynak, faz terslenip frekans artırma,
  //   dik üçgen geometrisi (zıt faz), S₁S₂ uzantısının düğüm olması
  // ======================================================================================
  QB.add({
    ...SINIF, id: "fiz12-dalga-cift-kaynak-cizgi-zor", level: 3, aile: "dalga-cift-kaynak-cizgi", outcome: "FİZ.12.3.2",
    unit: "Hz", decimals: 0,
    scenarios: [
      { // k1: leğen, aynı faz, uzaktaki cetvelde iki yandaki birinci düğüm noktaları arası x → λ → v
        vars: { d: { values: [3, 4, 5] }, L: { values: [30, 40, 50, 60] }, lam: { values: [1, 1.2, 1.5, 2] }, f: { values: [8, 10, 12, 15] },
          x: "round(L * lam / d, 1)", ans: "x * d * f / L" },
        where: ["L >= 8 * d", "x <= 0.4 * L", "ans >= 10", "ans <= 40", yarimDegil("ans", 10)],
        answer: "ans", unit: "cm/s", decimals: 1,
        distractors: ["x * d * f / (2 * L)", "2 * x * d * f / L", "x * f", "x * L * f / d", "x * d / (L * f)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), ys = 150, yr = 50, k = (ys - yr) / v.L, xm = 170, h = (v.x / 2) * k;
          s.add(f.ciftKaynakSahne({ x: 10, y: 8, w: 320, h: 160, xm, ys, dPx: v.d * k, tur: "uc", su: true, ad1: "S_1", ad2: "S_2", orta: true, dEt: "d = " + f.$("d") + " cm" }));
          s.add(f.line(22, yr, 318, yr, "ln thick"), f.text(24, yr + 11, FC(f, "cetvel", "ruler", "Lineal"), { a: "start", cls: "mut", halo: true, size: 11 }));
          s.add(f.line(xm, ys, xm - h, yr, "acc"), f.line(xm, ys, xm + h, yr, "acc"), f.dot(xm - h, yr, 3.5), f.dot(xm + h, yr, 3.5));
          s.add(f.dimH(xm - h, xm + h, yr - 14, "x = " + f.n(v.x, 1) + " cm", false, true), f.dimV(300, yr, ys, "L = " + f.$("L") + " cm", true, true));
          s.add(f.text(24, 120, "f = " + f.$("f") + " Hz", { a: "start", cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Bir dalga leğeninde aynı motora bağlı iki uç S<sub>1</sub> ve S<sub>2</sub>, aralarında d = {d} cm olacak biçimde suya aynı fazda dokunarak {f} Hz frekanslı dairesel dalgalar üretiyor. S<sub>1</sub>S<sub>2</sub> doğrusuna paralel ve ondan L = {L} cm uzaktaki bir cetvel boyunca, orta dikmenin iki yanındaki birinci düğüm noktaları arasındaki uzaklık x = {x:1} cm ölçülüyor. L, d'ye göre çok büyük olduğundan cetvel üzerinde orta dikmeye y kadar uzak bir noktanın yol farkı Δx ≈ d·y/L alınabilir. Dalgaların yayılma hızı kaç cm/s'dir?",
          "In a ripple tank two dippers S<sub>1</sub> and S<sub>2</sub> on the same motor touch the water in phase, d = {d} cm apart, and make circular waves of frequency {f} Hz. Along a ruler parallel to the line S<sub>1</sub>S<sub>2</sub> and L = {L} cm away from it, the distance between the first nodal points on the two sides of the perpendicular bisector is measured as x = {x:1} cm. Since L is much larger than d, the path difference of a point on the ruler at a distance y from the bisector can be taken as Δx ≈ d·y/L. What is the speed of the waves, in cm/s?",
          "In einer Wellenwanne tauchen zwei Tupfer S<sub>1</sub> und S<sub>2</sub> am selben Motor im Abstand d = {d} cm gleichphasig ins Wasser und erzeugen Kreiswellen der Frequenz {f} Hz. Entlang eines Lineals parallel zur Geraden S<sub>1</sub>S<sub>2</sub> im Abstand L = {L} cm wird der Abstand der ersten Knotenpunkte links und rechts der Mittelsenkrechten zu x = {x:1} cm gemessen. Da L viel größer als d ist, kann der Gangunterschied eines Punktes des Lineals im Abstand y von der Mittelsenkrechten als Δx ≈ d·y/L genommen werden. Wie groß ist die Ausbreitungsgeschwindigkeit der Wellen in cm/s?")),
        steps: st(["Birinci düğüm çizgisinde Δx = λ/2 → cetvelde orta dikmeye uzaklık y<sub>1</sub> = L·λ/(2d); iki yandaki birinci düğümler arası x = 2y<sub>1</sub> = L·λ/d.", "On the first nodal line Δx = λ/2 → on the ruler the distance from the bisector is y<sub>1</sub> = L·λ/(2d); the first nodes on the two sides are x = 2y<sub>1</sub> = L·λ/d apart.", "Auf der ersten Knotenlinie gilt Δx = λ/2 → auf dem Lineal ist der Abstand zur Mittelsenkrechten y<sub>1</sub> = L·λ/(2d); die ersten Knoten beider Seiten liegen x = 2y<sub>1</sub> = L·λ/d auseinander."],
          ["λ = x·d / L = {x:1} · {d} / {L} = {=x*d/L:2} cm.", "λ = x·d / L = {x:1} · {d} / {L} = {=x*d/L:2} cm.", "λ = x·d / L = {x:1} · {d} / {L} = {=x*d/L:2} cm."],
          ["v = λ·f = {=x*d/L:2} · {f} ≈ {ans:1} cm/s.", "v = λ·f = {=x*d/L:2} · {f} ≈ {ans:1} cm/s.", "v = λ·f = {=x*d/L:2} · {f} ≈ {ans:1} cm/s."]),
      },
      { // k2: ultrason vericileri, alıcı orta dikmede; S₂ ray üzerinde P'den uzaklaştırılıyor → n. kez en zayıf olunca kayma
        vars: { f: { values: [25, 34, 40] }, n: { values: [1, 2, 3] }, r: { values: [30, 40, 50] }, lm: "340 / f", ans: "(n - 0.5) * lm" },
        answer: "ans", unit: "mm", decimals: 2,
        distractors: ["n * lm", "(n - 0.5) * lm / 2", "n * lm / 2", "(n + 0.5) * lm", "(2 * n - 1) * lm", "10 * (n - 0.5) * lm"],
        figure: (v, f) => {
          const s = f.svg(340, 200), o = { x: 10, y: 8, w: 320, h: 160, ys: 126, uzak: { r1: v.r, r2: v.r, d: 0.8 * v.r } };
          const { s2, P } = kaynakYer(o), dx = s2[0] - P[0], dy = s2[1] - P[1], u = Math.hypot(dx, dy), ex = dx / u, ey = dy / u;
          s.add(f.ciftKaynakSahne({ ...o, tur: "hoparlor", ad1: "S_1", P: "P", orta: true, et1: "PS_1 = " + f.$("r") + " cm", et2: "PS_2 = " + f.$("r") + " cm", altEt: "f = " + f.$("f") + " kHz" }));
          s.add(f.text(s2[0] + 14, s2[1] - 6, "S_2", { a: "start", cls: "b", halo: true }));
          s.add(f.dashed(s2[0] + 16 * ex, s2[1] + 16 * ey, s2[0] + 40 * ex, s2[1] + 40 * ey), f.arrow(s2[0] + 16 * ex, s2[1] + 16 * ey, s2[0] + 34 * ex, s2[1] + 34 * ey, "acc", 7));
          return s;
        },
        text: X((w) => w("Bir laboratuvarda aynı sinyal üretecine bağlı iki ultrason vericisi S<sub>1</sub> ve S<sub>2</sub>, aynı fazda {f} kHz frekanslı ses yayıyor. Bir alıcı, iki vericiye de {r} cm uzaklıktaki P noktasındadır. S<sub>1</sub> yerinde kalırken S<sub>2</sub>, P'den uzaklaşacak biçimde PS<sub>2</sub> doğrultusundaki bir ray üzerinde yavaşça kaydırılıyor. Kaydırma boyunca alıcıdaki sinyal {n}. kez en zayıf olduğunda S<sub>2</sub> kaç mm kaydırılmıştır? (Sesin havadaki hızı 340 m/s)",
          "In a laboratory two ultrasonic transmitters S<sub>1</sub> and S<sub>2</sub>, connected to the same signal generator, emit sound of frequency {f} kHz in phase. A receiver is at point P, {r} cm from each transmitter. S<sub>1</sub> stays in place while S<sub>2</sub> is slowly moved along a rail in the direction of PS<sub>2</sub>, away from P. When the signal at the receiver becomes weakest for the {if:n==1|first|{if:n==2|second|third}} time during the move, how many mm has S<sub>2</sub> been moved? (Speed of sound in air: 340 m/s)",
          "In einem Labor senden zwei Ultraschallsender S<sub>1</sub> und S<sub>2</sub> am selben Signalgenerator gleichphasig Schall der Frequenz {f} kHz. Ein Empfänger steht im Punkt P, {r} cm von beiden Sendern entfernt. S<sub>1</sub> bleibt stehen, während S<sub>2</sub> auf einer Schiene in Richtung PS<sub>2</sub> langsam von P weg verschoben wird. Um wie viele mm wurde S<sub>2</sub> verschoben, wenn das Signal am Empfänger während der Verschiebung zum {n}. Mal am schwächsten ist? (Schallgeschwindigkeit in Luft: 340 m/s)")),
        steps: st(["λ = v/f = 340 / ({f}·10³) m = {=lm:2} mm.", "λ = v/f = 340 / ({f}·10³) m = {=lm:2} mm.", "λ = v/f = 340 / ({f}·10³) m = {=lm:2} mm."],
          ["Başta P orta dikme üzerindedir (Δx = 0, en güçlü). S<sub>2</sub> s kadar kayınca yalnız PS<sub>2</sub> s kadar uzar: Δx = s.", "At first P is on the bisector (Δx = 0, strongest). When S<sub>2</sub> moves by s, only PS<sub>2</sub> grows by s: Δx = s.", "Anfangs liegt P auf der Mittelsenkrechten (Δx = 0, am stärksten). Wird S<sub>2</sub> um s verschoben, wächst nur PS<sub>2</sub> um s: Δx = s."],
          ["En zayıf: Δx = (k − ½)·λ; {n}. kez için k = {n} → s = {=n-0.5:1} · {=lm:2} = {ans:2} mm.", "Weakest: Δx = (k − ½)·λ; for time number {n}, k = {n} → s = {=n-0.5:1} · {=lm:2} = {ans:2} mm.", "Am schwächsten: Δx = (k − ½)·λ; beim {n}. Mal ist k = {n} → s = {=n-0.5:1} · {=lm:2} = {ans:2} mm."]),
      },
      { // k3: hoparlörler aynı fazda, P n. kuvvetlendirmede; bir kablo ters bağlanıyor (zıt faz), frekans artırılıyor → ilk en güçlü
        vars: { fi: { values: [1, 2, 3, 4] }, f: "pick(fi, 170, 340, 425, 680)", lm: "340 / f", n: { values: [1, 2, 3] }, a: { values: [3, 4, 5, 6] },
          b: "a + n * lm", ans: "340 * (n + 0.5) / (b - a)" },
        where: [yarimDegil("ans", 1)],
        answer: "ans",
        distractors: ["f * (n + 1) / n", "f * (n - 0.5) / n", "340 * (n + 0.5) / (a + b)", "2 * f", "f", "f / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.ciftKaynakSahne({ x: 10, y: 8, w: 320, h: 160, ys: 150, tur: "hoparlor", ad1: "S_1", ad2: "S_2", uzak: { r1: v.a, r2: v.b }, P: "P", orta: true,
            et1: "PS_1 = " + f.$("a") + " m", et2: "PS_2 = " + f.n(v.b, 1) + " m", altEt: "f = " + f.n(v.f) + " Hz → ?" }));
          return s;
        },
        text: X((w) => w("Bir sahnede aynı amfiye bağlı iki hoparlör S<sub>1</sub> ve S<sub>2</sub>, aynı fazda {=f:0} Hz frekanslı ses yayıyor. Bir dinleyicinin bulunduğu P noktası için PS<sub>1</sub> = {a} m ve PS<sub>2</sub> = {=b:1} m'dir. Teknisyen hoparlörlerden birinin kablo uçlarını ters bağlayınca kaynaklar zıt fazlı oluyor. Ardından amfinin frekansı {=f:0} Hz'ten başlayarak yavaşça artırılıyor. P'de ses ilk kez en güçlü duyulduğunda frekans kaç Hz'tir? (Sesin havadaki hızı 340 m/s)",
          "On a stage two loudspeakers S<sub>1</sub> and S<sub>2</sub>, connected to the same amplifier, emit sound of frequency {=f:0} Hz in phase. For point P, where a listener sits, PS<sub>1</sub> = {a} m and PS<sub>2</sub> = {=b:1} m. A technician swaps the cable ends of one loudspeaker, so the sources are now in antiphase. Then the amplifier frequency is slowly raised, starting from {=f:0} Hz. At what frequency, in Hz, is the sound at P heard loudest for the first time? (Speed of sound in air: 340 m/s)",
          "Auf einer Bühne senden zwei Lautsprecher S<sub>1</sub> und S<sub>2</sub> am selben Verstärker gleichphasig Schall der Frequenz {=f:0} Hz. Für den Punkt P, an dem ein Zuhörer sitzt, gilt PS<sub>1</sub> = {a} m und PS<sub>2</sub> = {=b:1} m. Ein Techniker vertauscht die Kabelenden eines Lautsprechers; die Quellen sind nun gegenphasig. Dann wird die Frequenz des Verstärkers, beginnend bei {=f:0} Hz, langsam erhöht. Bei welcher Frequenz in Hz ist der Ton in P zum ersten Mal am lautesten? (Schallgeschwindigkeit in Luft: 340 m/s)")),
        steps: st(["λ = v/f = 340 / {=f:0} = {=lm:1} m; Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b-a:1} m = {n}·λ: başta P {n}. kuvvetlendirme çizgisindedir.", "λ = v/f = 340 / {=f:0} = {=lm:1} m; Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b-a:1} m = {n}·λ: at first P is on antinodal line {n}.", "λ = v/f = 340 / {=f:0} = {=lm:1} m; Δx = PS<sub>2</sub> − PS<sub>1</sub> = {=b-a:1} m = {n}·λ: anfangs liegt P auf der {n}. Verstärkungslinie."],
          ["Zıt fazda en güçlü ses için Δx = (k − ½)·λ' gerekir; aynı Δx'te P artık en zayıftır. f artınca λ' küçülür, Δx/λ' büyür: f'den sonraki ilk değer Δx/λ' = {n} + ½.", "In antiphase, loudest sound needs Δx = (k − ½)·λ'; with the same Δx, P is now at its weakest. As f rises, λ' shrinks and Δx/λ' grows: the first value after f is Δx/λ' = {n} + ½.", "Bei Gegenphase braucht der lauteste Ton Δx = (k − ½)·λ'; bei gleichem Δx ist P jetzt am leisesten. Mit steigendem f wird λ' kleiner und Δx/λ' größer: der erste Wert nach f ist Δx/λ' = {n} + ½."],
          ["λ' = {=b-a:1} / {=n+0.5:1} ≈ {=(b-a)/(n+0.5):3} m → f' = 340 / λ' ≈ {ans:0} Hz.", "λ' = {=b-a:1} / {=n+0.5:1} ≈ {=(b-a)/(n+0.5):3} m → f' = 340 / λ' ≈ {ans:0} Hz.", "λ' = {=b-a:1} / {=n+0.5:1} ≈ {=(b-a)/(n+0.5):3} m → f' = 340 / λ' ≈ {ans:0} Hz."]),
      },
      { // k4: zıt fazlı iki anten, alıcı S₁'in tam karşısında (dik üçgen) n. kuvvetlendirme çizgisinde → frekans
        vars: { j: { values: [1, 2, 3, 4, 5, 6] }, d: "pick(j, 30, 40, 60, 45, 36, 20)", y: "pick(j, 40, 30, 80, 60, 48, 21)", hyp: "pick(j, 50, 50, 100, 75, 60, 29)",
          dx: "hyp - y", n: { values: [2, 3, 4] }, lm: "dx / (n - 0.5)", ans: "300 / lm" },
        where: ["ans >= 30", "ans <= 200", yarimDegil("ans", 1)],
        answer: "ans", unit: "MHz", decimals: 0,
        distractors: ["300 * n / dx", "300 * (n - 0.5) / d", "300 / (dx * (n - 0.5))", "300 * (n + 0.5) / dx", "150 * (n - 0.5) / dx"],
        figure: (v, f) => {
          const s = f.svg(340, 200), o = { x: 10, y: 8, w: 320, h: 160, ys: 150, uzak: { r1: v.y, r2: v.hyp, d: v.d } };
          const { s1 } = kaynakYer(o), q = 9;
          s.add(f.ciftKaynakSahne({ ...o, tur: "anten", ad1: "S_1", ad2: "S_2", P: "P", cizgi: true, orta: true, et1: "PS_1 = " + f.$("y") + " m", dEt: "d = " + f.$("d") + " m" }));
          s.add(f.polyline([[s1[0], s1[1] - q], [s1[0] + q, s1[1] - q], [s1[0] + q, s1[1]]], "thin"));
          s.add(f.text(320, 18, FC(f, "zıt fazlı antenler", "antennas in antiphase", "gegenphasige Antennen"), { a: "end", cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Düz bir arazide iki radyo anteni S<sub>1</sub> ve S<sub>2</sub>, aralarında d = {d} m olacak biçimde yerleştirilmiş ve aynı frekansta zıt fazda besleniyor. Bir alıcı, S<sub>1</sub>'den S<sub>1</sub>S<sub>2</sub> doğrusuna dik doğrultuda {y} m uzaklıktaki P noktasında en güçlü sinyali alıyor; P, orta dikmeden sonraki {n}. kuvvetlendirme çizgisi üzerindedir. Antenlerin yayın frekansı kaç MHz'tir? (c = 3·10⁸ m/s)",
          "On flat ground two radio antennas S<sub>1</sub> and S<sub>2</sub> are set up d = {d} m apart and fed at the same frequency in antiphase. A receiver gets the strongest signal at point P, which is {y} m from S<sub>1</sub> in the direction perpendicular to the line S<sub>1</sub>S<sub>2</sub>; P lies on antinodal line number {n} after the perpendicular bisector. What is the broadcast frequency of the antennas, in MHz? (c = 3·10⁸ m/s)",
          "Auf ebenem Gelände stehen zwei Funkantennen S<sub>1</sub> und S<sub>2</sub> im Abstand d = {d} m und werden mit gleicher Frequenz gegenphasig gespeist. Ein Empfänger erhält das stärkste Signal im Punkt P, der {y} m von S<sub>1</sub> senkrecht zur Geraden S<sub>1</sub>S<sub>2</sub> entfernt liegt; P liegt auf der {n}. Verstärkungslinie nach der Mittelsenkrechten. Welche Sendefrequenz in MHz haben die Antennen? (c = 3·10⁸ m/s)")),
        steps: st(["PS<sub>2</sub> = √(d² + PS<sub>1</sub>²) = √({d}² + {y}²) = {hyp} m → Δx = {hyp} − {y} = {=dx:0} m.", "PS<sub>2</sub> = √(d² + PS<sub>1</sub>²) = √({d}² + {y}²) = {hyp} m → Δx = {hyp} − {y} = {=dx:0} m.", "PS<sub>2</sub> = √(d² + PS<sub>1</sub>²) = √({d}² + {y}²) = {hyp} m → Δx = {hyp} − {y} = {=dx:0} m."],
          ["Zıt fazda orta dikme düğümdür; n. kuvvetlendirme çizgisinde Δx = (n − ½)·λ → λ = {=dx:0} / {=n-0.5:1} ≈ {=lm:2} m.", "In antiphase the bisector is a nodal line; on antinodal line n, Δx = (n − ½)·λ → λ = {=dx:0} / {=n-0.5:1} ≈ {=lm:2} m.", "Bei Gegenphase ist die Mittelsenkrechte eine Knotenlinie; auf der n-ten Verstärkungslinie gilt Δx = (n − ½)·λ → λ = {=dx:0} / {=n-0.5:1} ≈ {=lm:2} m."],
          ["f = c/λ = 3·10⁸ / {=lm:2} ≈ {ans:0}·10⁶ Hz = {ans:0} MHz.", "f = c/λ = 3·10⁸ / {=lm:2} ≈ {ans:0}·10⁶ Hz = {ans:0} MHz.", "f = c/λ = 3·10⁸ / {=lm:2} ≈ {ans:0}·10⁶ Hz = {ans:0} MHz."]),
      },
      { // k5: leğen, aynı faz, frekans artırılıyor — S₁S₂ uzantısı (Δx = d her yerde) k. kez düğüm olunca f
        vars: { d: { values: [4, 5, 6, 8, 10] }, v: { values: [15, 18, 20, 24, 30] }, k: { values: [2, 3, 4] }, lm: "d / (k - 0.5)", ans: "(k - 0.5) * v / d" },
        where: ["lm >= 1", "lm <= 5", "ans >= 3", "ans <= 20", yarimDegil("ans", 10)],
        answer: "ans", decimals: 1,
        distractors: ["k * v / d", "(k - 0.5) * v / (2 * d)", "(k + 0.5) * v / d", "(k - 1.5) * v / d", "(k - 0.5) * d / v"],
        figure: (v, f) => {
          const s = f.svg(340, 200), ys = 96, dPx = 12 * v.d, xm = 170, x1 = xm - dPx / 2, x2 = xm + dPx / 2;
          s.add(f.ciftKaynakSahne({ x: 10, y: 8, w: 320, h: 170, xm, ys, dPx, tur: "su", ad1: "S_1", ad2: "S_2", dEt: "d = " + f.$("d") + " cm", altEt: "v = " + f.$("v") + " cm/s" }));
          s.add(f.line(16, ys, x1 - 8, ys, "acc"), f.line(x2 + 8, ys, 324, ys, "acc"));
          s.add(f.text((16 + x1) / 2, ys - 12, "?", { halo: true, size: 12 }), f.text((x2 + 324) / 2, ys - 12, "?", { halo: true, size: 12 }));
          s.add(f.text(20, 24, "f ↑", { a: "start", cls: "mut", halo: true, size: 12 }));
          return s;
        },
        text: X((w) => w("Bir dalga leğeninde aynı fazda titreşen iki noktasal kaynak S<sub>1</sub> ve S<sub>2</sub> arasındaki uzaklık d = {d} cm, dalgaların yayılma hızı {v} cm/s'dir. Kaynakların frekansı çok küçük bir değerden başlayarak yavaşça artırılıyor. S<sub>1</sub>S<sub>2</sub> doğrusunun iki kaynağın dışında kalan kısımlarında su yüzeyi {k}. kez tamamen durgun (düğüm) olduğunda frekans kaç Hz'tir?",
          "In a ripple tank two point sources S<sub>1</sub> and S<sub>2</sub> vibrating in phase are d = {d} cm apart, and the waves travel at {v} cm/s. The frequency of the sources is raised slowly, starting from a very small value. At what frequency, in Hz, does the water surface on the parts of the line S<sub>1</sub>S<sub>2</sub> outside the two sources become completely still (nodal) for the {if:k==2|second|{if:k==3|third|fourth}} time?",
          "In einer Wellenwanne sind zwei gleichphasig schwingende Punktquellen S<sub>1</sub> und S<sub>2</sub> d = {d} cm voneinander entfernt; die Wellen breiten sich mit {v} cm/s aus. Die Frequenz der Quellen wird, beginnend bei einem sehr kleinen Wert, langsam erhöht. Bei welcher Frequenz in Hz ist die Wasseroberfläche auf den Teilen der Geraden S<sub>1</sub>S<sub>2</sub> außerhalb der beiden Quellen zum {k}. Mal völlig in Ruhe (Knoten)?")),
        steps: st(["S<sub>1</sub>S<sub>2</sub> doğrusu üzerinde kaynakların dışında kalan her noktada iki kaynağa uzaklıkların farkı aynıdır: Δx = d = {d} cm.", "At every point of the line S<sub>1</sub>S<sub>2</sub> outside the sources, the difference of the distances to the two sources is the same: Δx = d = {d} cm.", "In jedem Punkt der Geraden S<sub>1</sub>S<sub>2</sub> außerhalb der Quellen ist der Unterschied der Abstände zu den Quellen gleich: Δx = d = {d} cm."],
          ["Düğüm için Δx = (k − ½)·λ. f küçükken d/λ ≈ 0 (kuvvetlendirme); f artınca d/λ büyür ve sırayla ½, 3/2, 5/2, … olur. {k}. kez: d = {=k-0.5:1}·λ → λ = {d} / {=k-0.5:1} ≈ {=lm:2} cm.", "Nodal needs Δx = (k − ½)·λ. At small f, d/λ ≈ 0 (constructive); as f rises, d/λ grows and passes ½, 3/2, 5/2, … in turn. Time number {k}: d = {=k-0.5:1}·λ → λ = {d} / {=k-0.5:1} ≈ {=lm:2} cm.", "Knoten verlangt Δx = (k − ½)·λ. Bei kleinem f ist d/λ ≈ 0 (Verstärkung); mit steigendem f wächst d/λ und erreicht nacheinander ½, 3/2, 5/2, … Beim {k}. Mal: d = {=k-0.5:1}·λ → λ = {d} / {=k-0.5:1} ≈ {=lm:2} cm."],
          ["f = v/λ = {v} / {=lm:2} ≈ {ans:1} Hz.", "f = v/λ = {v} / {=lm:2} ≈ {ans:1} Hz.", "f = v/λ = {v} / {=lm:2} ≈ {ans:1} Hz."]),
      },
    ],
  });

  // ======================================================================================
  // fiz12-dalga-tek-yarik-aci-zor: iki adım — lazer değişince yarık ayarı, iki rengin karanlık çakışması,
  //   frekans azaltılınca karanlığın kaybolması, alıcı geometrisi, frekans artınca karanlık doğrultu sayısı
  // ======================================================================================
  QB.add({
    ...SINIF, id: "fiz12-dalga-tek-yarik-aci-zor", level: 3, aile: "dalga-tek-yarik-aci", outcome: "FİZ.12.3.4",
    unit: "µm", decimals: 2,
    scenarios: [
      { // k1: lazer değiştiriliyor — P'deki karanlık yerinde kalsın diye yarık genişliği ayarlanıyor (iki durum)
        vars: { lam1: { values: [633, 650] }, lam2: { values: [405, 450, 532] }, a1: { values: [2, 2.5, 3, 4, 5] }, n2: { values: [1, 2] },
          s: "lam1 / (1000 * a1)", ans: "n2 * lam2 / (1000 * s)" },
        where: ["s >= 0.12", "s <= 0.9", yarimDegil("ans", 100)],
        answer: "ans",
        distractors: ["a1 * lam1 / (n2 * lam2)", "a1 * lam2 / lam1", "(n2 + 0.5) * lam2 / (1000 * s)", "n2 * a1", "(n2 - 0.5) * lam2 / (1000 * s)", "n2 * lam2 / 1000", "a1"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.kirinimDuzenek({ x2: 330, yc: 100, xk: 52, kaynak: "lazer", xb: 150, engel: "yarik", ny: 70, aPx: 14,
            engelEt: "a_1 = " + f.$("a1") + " µm → a_2 = ?", isinlar: [{ aci: derece(v.s), et: "P" }], aciEt: "θ", merkez: true, perde: 318 }));
          s.add(f.text(12, 150, "λ_1 = " + f.$("lam1") + " nm", { a: "start", cls: "mut", halo: true, size: 11 }), f.text(12, 168, "λ_2 = " + f.$("lam2") + " nm", { a: "start", cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Genişliği ayarlanabilen bir yarığa önce dalga boyu λ<sub>1</sub> = {lam1} nm olan kırmızı lazer ışığı dik gönderiliyor; yarık genişliği a<sub>1</sub> = {a1} µm iken birinci karanlık saçak perdedeki P noktasına düşüyor. Sonra lazer, dalga boyu λ<sub>2</sub> = {lam2} nm olan bir lazerle değiştiriliyor. P noktasına bu kez merkezden itibaren {n2}. karanlık saçağın düşmesi için yarık genişliği a<sub>2</sub> kaç µm yapılmalıdır? (1 µm = 1000 nm)",
          "Red laser light of wavelength λ<sub>1</sub> = {lam1} nm first falls at normal incidence on a slit of adjustable width; with the slit width at a<sub>1</sub> = {a1} µm, the first dark fringe falls on point P of the screen. The laser is then replaced by one of wavelength λ<sub>2</sub> = {lam2} nm. To what width a<sub>2</sub>, in µm, must the slit be set so that this time dark fringe number {n2}, counted from the centre, falls on P? (1 µm = 1000 nm)",
          "Auf einen Spalt mit verstellbarer Breite fällt zuerst rotes Laserlicht der Wellenlänge λ<sub>1</sub> = {lam1} nm senkrecht; bei der Spaltbreite a<sub>1</sub> = {a1} µm liegt der erste dunkle Streifen im Punkt P des Schirms. Dann wird der Laser durch einen Laser der Wellenlänge λ<sub>2</sub> = {lam2} nm ersetzt. Auf welche Breite a<sub>2</sub> in µm muss der Spalt eingestellt werden, damit diesmal der {n2}. dunkle Streifen (von der Mitte aus gezählt) auf P fällt? (1 µm = 1000 nm)")),
        steps: st(["P doğrultusu ilk durumdan: a<sub>1</sub>·sinθ = λ<sub>1</sub> → sinθ = {lam1} / {=1000*a1:0} ≈ {=s:3}.", "Direction of P from the first set-up: a<sub>1</sub>·sinθ = λ<sub>1</sub> → sinθ = {lam1} / {=1000*a1:0} ≈ {=s:3}.", "Richtung von P aus dem ersten Aufbau: a<sub>1</sub>·sinθ = λ<sub>1</sub> → sinθ = {lam1} / {=1000*a1:0} ≈ {=s:3}."],
          ["Yeni lazerde P'de {n2}. karanlık: a<sub>2</sub>·sinθ = {n2}·λ<sub>2</sub> → a<sub>2</sub> = {n2} · {lam2} / {=s:3} ≈ {=1000*ans:0} nm ≈ {ans:2} µm.", "With the new laser, dark fringe {n2} at P: a<sub>2</sub>·sinθ = {n2}·λ<sub>2</sub> → a<sub>2</sub> = {n2} · {lam2} / {=s:3} ≈ {=1000*ans:0} nm ≈ {ans:2} µm.", "Mit dem neuen Laser liegt der {n2}. Streifen in P: a<sub>2</sub>·sinθ = {n2}·λ<sub>2</sub> → a<sub>2</sub> = {n2} · {lam2} / {=s:3} ≈ {=1000*ans:0} nm ≈ {ans:2} µm."]),
      },
      { // k2: iki dar bant filtreyle elde edilen iki renk — karanlık saçakların ilk çakıştığı doğrultu
        vars: { i: { values: [1, 2, 3, 4] }, l1: "pick(i, 400, 450, 400, 500)", l2: "pick(i, 600, 600, 500, 600)", Lc: "pick(i, 1200, 1800, 2000, 3000)",
          a: { values: [2, 2.5, 3, 4, 5, 6, 8] }, s: "Lc / (1000 * a)" },
        where: ["s >= 0.15", "s <= 0.9", yarimDegil("s", 1000)],
        answer: "s", unit: "", decimals: 3,
        distractors: ["l2 / (1000 * a)", "(l1 + l2) / (1000 * a)", "l1 / (1000 * a)", "Lc / (2000 * a)", "(l2 - l1) / (1000 * a)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), xb = 160, yc = 104;
          s.add(f.kirinimDuzenek({ x2: 330, yc, xk: 44, kaynak: "lamba", kaynakEt: FC(f, "beyaz ışık", "white light", "weißes Licht"), xb, engel: "yarik", ny: 70, aPx: 16,
            engelEt: "a = " + f.$("a") + " µm", engelEtAlt: true, isinlar: [{ aci: 30, et: FC(f, "ilk ortak karanlık", "first common dark", "erstes gemeinsames Minimum") }], aciEt: "θ", merkez: true, perde: 318 }));
          s.add(f.rect(96, yc - 16, 7, 32, "obj"), f.text(99, yc - 26, FC(f, "filtreler", "filters", "Filter"), { cls: "mut", halo: true, size: 11 }));
          s.add(f.text(99, yc - 62, "λ_1 = " + f.$("l1") + " nm", { cls: "mut", halo: true, size: 11 }), f.text(99, yc - 46, "λ_2 = " + f.$("l2") + " nm", { cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Beyaz ışık ikiye ayrılıp iki farklı dar bant filtreden geçirildikten sonra yeniden birleştiriliyor; böylece yalnız λ<sub>1</sub> = {l1} nm ve λ<sub>2</sub> = {l2} nm dalga boylu ışık içeren bir demet elde ediliyor. Demet, genişliği a = {a} µm olan tek yarığa dik gönderiliyor. Merkezden başlayarak bir yanda ilerlendiğinde, iki ışığın karanlık saçaklarının ilk kez aynı doğrultuya düştüğü yer için sinθ kaçtır? (1 µm = 1000 nm)",
          "White light is split in two, sent through two different narrow-band filters and then recombined, giving a beam that contains only light of wavelengths λ<sub>1</sub> = {l1} nm and λ<sub>2</sub> = {l2} nm. The beam falls at normal incidence on a single slit of width a = {a} µm. Moving outwards from the centre on one side, what is sinθ for the first direction in which dark fringes of the two lights coincide? (1 µm = 1000 nm)",
          "Weißes Licht wird geteilt, durch zwei verschiedene Schmalbandfilter geschickt und wieder vereinigt; so entsteht ein Bündel, das nur Licht der Wellenlängen λ<sub>1</sub> = {l1} nm und λ<sub>2</sub> = {l2} nm enthält. Das Bündel fällt senkrecht auf einen Einzelspalt der Breite a = {a} µm. Wie groß ist sinθ für die erste Richtung auf einer Seite (von der Mitte aus), in der dunkle Streifen beider Lichter zusammenfallen? (1 µm = 1000 nm)")),
        steps: st(["Karanlıklar: λ<sub>1</sub> için a·sinθ = n<sub>1</sub>·{l1} nm, λ<sub>2</sub> için a·sinθ = n<sub>2</sub>·{l2} nm. İlk çakışma: n<sub>1</sub>·{l1} = n<sub>2</sub>·{l2} olan en küçük tam sayılar n<sub>1</sub> = {=Lc/l1:0}, n<sub>2</sub> = {=Lc/l2:0} (ortak değer {Lc} nm).", "Dark fringes: for λ<sub>1</sub>, a·sinθ = n<sub>1</sub>·{l1} nm; for λ<sub>2</sub>, a·sinθ = n<sub>2</sub>·{l2} nm. First coincidence: the smallest whole numbers with n<sub>1</sub>·{l1} = n<sub>2</sub>·{l2} are n<sub>1</sub> = {=Lc/l1:0}, n<sub>2</sub> = {=Lc/l2:0} (common value {Lc} nm).", "Minima: für λ<sub>1</sub> gilt a·sinθ = n<sub>1</sub>·{l1} nm, für λ<sub>2</sub> a·sinθ = n<sub>2</sub>·{l2} nm. Erstes Zusammenfallen: die kleinsten ganzen Zahlen mit n<sub>1</sub>·{l1} = n<sub>2</sub>·{l2} sind n<sub>1</sub> = {=Lc/l1:0}, n<sub>2</sub> = {=Lc/l2:0} (gemeinsamer Wert {Lc} nm)."],
          ["sinθ = {Lc} nm / a = {Lc} / {=1000*a:0} = {s:3}.", "sinθ = {Lc} nm / a = {Lc} / {=1000*a:0} = {s:3}.", "sinθ = {Lc} nm / a = {Lc} / {=1000*a:0} = {s:3}."]),
      },
      { // k3: dalga leğeni, frekans azaltılıyor — en küçük genlik doğrultusunun kaybolduğu sınır frekansı (FİZ.12.3.1)
        outcome: "FİZ.12.3.1",
        vars: { a: { values: [3, 4, 5, 6, 8] }, s: { values: [0.3, 0.4, 0.5, 0.6, 0.75] }, f: { values: [10, 12, 15, 20, 25] }, lm: "a * s", v: "lm * f", ans: "v / a" },
        where: ["lm >= 0.8", "lm <= 3.5", "v >= 10", "v <= 45", yarimDegil("ans", 10)],
        answer: "ans", unit: "Hz", decimals: 1,
        distractors: ["f / s", "f * s / 2", "2 * f * s", "f * sqrt(1 - s * s)", "f * (1 - s)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.rect(10, 4, 320, 192, "liq"));
          s.add(f.kirinimDuzenek({ x2: 326, yc: 100, xk: 58, kaynak: "uretec", kaynakEt: "f = " + f.$("f") + " Hz → ?", lamPx: 8 * v.lm, xb: 150, engel: "yarik", ny: 70, aPx: 8 * v.a, kirinimArk: 3, arkYari: true,
            engelEt: "a = " + f.$("a") + " cm", isinlar: [{ aci: derece(v.s), et: FC(f, "en zayıf", "weakest", "am schwächsten") }], aciEt: "θ", merkez: true }));
          return s;
        },
        text: X((w) => w("Bir dalga leğeninde doğrusal dalgalar, iki engel arasındaki a = {a} cm genişliğindeki aralıktan geçerek kırınıma uğruyor. Üreteç {f} Hz frekansla çalışırken aralığın ardında genliğin en küçük olduğu ilk doğrultu için sinθ = {s:2} ölçülüyor. Su derinliği değiştirilmeden üretecin frekansı yavaşça azaltılıyor. Frekans kaç Hz'in altına inince aralığın ardında hiçbir en küçük genlik doğrultusu oluşmaz?",
          "In a ripple tank straight waves are diffracted as they pass through a gap of width a = {a} cm between two barriers. With the generator at {f} Hz, sinθ = {s:2} is measured for the first direction of minimum amplitude behind the gap. Without changing the water depth, the generator frequency is slowly reduced. Below what frequency, in Hz, is there no direction of minimum amplitude at all behind the gap?",
          "In einer Wellenwanne werden gerade Wellen an einer Öffnung der Breite a = {a} cm zwischen zwei Hindernissen gebeugt. Bei der Erregerfrequenz {f} Hz wird für die erste Richtung kleinster Amplitude hinter der Öffnung sinθ = {s:2} gemessen. Ohne Änderung der Wassertiefe wird die Erregerfrequenz langsam verringert. Unterhalb welcher Frequenz in Hz gibt es hinter der Öffnung überhaupt keine Richtung kleinster Amplitude mehr?")),
        steps: st(["a·sinθ = λ → λ = {a} · {s:2} = {=lm:2} cm; v = λ·f = {=lm:2} · {f} = {=v:1} cm/s (derinlik aynı → v sabit).", "a·sinθ = λ → λ = {a} · {s:2} = {=lm:2} cm; v = λ·f = {=lm:2} · {f} = {=v:1} cm/s (same depth → v constant).", "a·sinθ = λ → λ = {a} · {s:2} = {=lm:2} cm; v = λ·f = {=lm:2} · {f} = {=v:1} cm/s (gleiche Tiefe → v konstant)."],
          ["En küçük genlik doğrultusu için sinθ = λ/a < 1, yani λ < a olmalıdır; sınır λ = a = {a} cm.", "A direction of minimum amplitude needs sinθ = λ/a < 1, i.e. λ < a; the limit is λ = a = {a} cm.", "Eine Richtung kleinster Amplitude verlangt sinθ = λ/a < 1, also λ < a; die Grenze ist λ = a = {a} cm."],
          ["f<sub>sınır</sub> = v / a = {=v:1} / {a} = {ans:1} Hz; frekans bunun altına inince λ > a olur.", "f<sub>limit</sub> = v / a = {=v:1} / {a} = {ans:1} Hz; below this frequency λ > a.", "f<sub>Grenze</sub> = v / a = {=v:1} / {a} = {ans:1} Hz; darunter ist λ > a."]),
      },
      { // k4: mikrodalga, alıcı levhalara paralel doğruda kaydırılıyor; ilk en zayıf sinyalin yeri (L, y) → sinθ → λ → f
        vars: { j: { values: [1, 2, 3, 4, 5, 6] }, L: "pick(j, 40, 60, 45, 56, 60, 80)", y: "pick(j, 30, 25, 24, 33, 32, 39)", hyp: "pick(j, 50, 65, 51, 65, 68, 89)",
          s: "y / hyp", a: { values: [5, 6, 8, 10, 12] }, lm: "a * s", ans: "30 / lm" },
        where: ["ans >= 5", "ans <= 30", yarimDegil("ans", 10)],
        answer: "ans", unit: "GHz", decimals: 1,
        distractors: ["30 * L / (a * y)", "30 * hyp / (a * L)", "15 * hyp / (a * y)", "60 * hyp / (a * y)", "30 * y / (a * hyp)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), xb = 92, yc = 112, k = Math.min(140 / v.L, 84 / v.y), xr = xb + k * v.L, yr = yc - k * v.y;
          s.add(f.kirinimDuzenek({ x2: xr, yc, xk: 40, kaynak: "verici", kaynakEt: "f = ?", xb, engel: "kapi", ny: 58, aPx: 3 * v.a,
            engelEt: FC(f, "metal levhalar, a = ", "metal plates, a = ", "Metallplatten, a = ") + f.$("a") + " cm", isinlar: [{ aci: (Math.atan(v.y / v.L) * 180) / Math.PI }], merkez: true, ytop: 16 }));
          s.add(f.dashed(xr, 24, xr, 176), f.dot(xr, yr, 3.5), f.text(xr + 9, yr - 9, "A", { a: "start", cls: "b", halo: true }));
          s.add(f.dimV(xr + 28, yr, yc, "y = " + f.$("y") + " cm", false, true), f.dimH(xb, xr, 190, "L = " + f.$("L") + " cm", false, true));
          return s;
        },
        text: X((w) => w("Bir mikrodalga vericinin dalgaları, iki metal levha arasındaki a = {a} cm genişliğindeki aralığa dik gönderiliyor. Bir alıcı, aralıktan L = {L} cm uzaklıkta ve levhalara paralel bir doğru boyunca, merkez doğrultusundan başlayarak kaydırılıyor. Alıcı merkez doğrultusundan y = {y} cm uzaklaştığında (A noktası) en zayıf sinyali ilk kez alıyor. Vericinin frekansı kaç GHz'tir? (c = 3·10⁸ m/s)",
          "The waves of a microwave transmitter fall perpendicularly on a gap of width a = {a} cm between two metal plates. A receiver is moved along a line parallel to the plates, L = {L} cm from the gap, starting on the central direction. When it is y = {y} cm from the central direction (point A), it receives the weakest signal for the first time. What is the frequency of the transmitter, in GHz? (c = 3·10⁸ m/s)",
          "Die Wellen eines Mikrowellensenders treffen senkrecht auf eine Öffnung der Breite a = {a} cm zwischen zwei Metallplatten. Ein Empfänger wird entlang einer Geraden parallel zu den Platten im Abstand L = {L} cm von der Öffnung verschoben, beginnend auf der Mittelrichtung. Im Abstand y = {y} cm von der Mittelrichtung (Punkt A) empfängt er zum ersten Mal das schwächste Signal. Welche Frequenz in GHz hat der Sender? (c = 3·10⁸ m/s)")),
        steps: st(["Aralıktan A'ya uzaklık √(L² + y²) = √({L}² + {y}²) = {hyp} cm → sinθ = {y} / {hyp} ≈ {=s:3} (y/L oranı tanθ'dır).", "Distance from the gap to A: √(L² + y²) = √({L}² + {y}²) = {hyp} cm → sinθ = {y} / {hyp} ≈ {=s:3} (the ratio y/L is tanθ).", "Abstand von der Öffnung zu A: √(L² + y²) = √({L}² + {y}²) = {hyp} cm → sinθ = {y} / {hyp} ≈ {=s:3} (das Verhältnis y/L ist tanθ)."],
          ["İlk en zayıf doğrultu: a·sinθ = λ → λ = {a} · {=s:3} ≈ {=lm:2} cm.", "First direction of weakest signal: a·sinθ = λ → λ = {a} · {=s:3} ≈ {=lm:2} cm.", "Erste Richtung schwächsten Signals: a·sinθ = λ → λ = {a} · {=s:3} ≈ {=lm:2} cm."],
          ["f = c/λ = 3·10⁸ / ({=lm:2}·10⁻² m) ≈ {ans:1}·10⁹ Hz = {ans:1} GHz.", "f = c/λ = 3·10⁸ / ({=lm:2}·10⁻² m) ≈ {ans:1}·10⁹ Hz = {ans:1} GHz.", "f = c/λ = 3·10⁸ / ({=lm:2}·10⁻² m) ≈ {ans:1}·10⁹ Hz = {ans:1} GHz."]),
      },
      { // k5: açık kapıdan ses, frekans artırılıyor — bir yandaki en zayıf ses doğrultusu sayısındaki artış
        vars: { a: { values: [0.8, 0.9, 1, 1.2] }, f1: { values: [340, 425, 510, 680] }, f2: { values: [1020, 1360, 1700, 2040] },
          r1: "a * f1 / 340", r2: "a * f2 / 340", ans: "floor(r2) - floor(r1)" },
        where: ["ans >= 1", ...tamDegil("r1"), ...tamDegil("r2")],
        answer: "ans", unit: "", decimals: 0,
        distractors: ["2 * (floor(r2) - floor(r1))", "floor(r2) - floor(r1) + 1", "2 * floor(r2)", "2 * floor(r2) + 1", "floor(r2)", "round(r2) - round(r1)", "floor(r2) + floor(r1)", "f2 / f1", "ceil(r2) - ceil(r1) + 1", "floor(r2) - floor(r1) - 1"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 60;
          s.add(f.kirinimDuzenek({ x2: 330, yc: 100, xk: 52, kaynak: "hoparlor", lamPx: k * (340 / v.f1), xb: 150, engel: "kapi", ny: 70, aPx: k * v.a, kirinimArk: 3, arkYari: true,
            engelEt: FC(f, "kapı, a = ", "door, a = ", "Tür, a = ") + f.$("a") + " m", engelEtAlt: true, merkez: true }));
          s.add(f.text(326, 18, "f_1 = " + f.$("f1") + " Hz → f_2 = " + f.$("f2") + " Hz", { a: "end", cls: "mut", halo: true, size: 11 }));
          return s;
        },
        text: X((w) => w("Bir odadaki hoparlörün sesi, genişliği a = {a} m olan açık bir kapıdan dışarıdaki geniş bir avluya yayılıyor. Hoparlörün frekansı f<sub>1</sub> = {f1} Hz'ten f<sub>2</sub> = {f2} Hz'e çıkarılıyor. Kapının ardında, orta doğrultunun bir yanında sesin en zayıf duyulduğu doğrultuların sayısı kaç artar? (Sesin havadaki hızı 340 m/s)",
          "Sound from a loudspeaker in a room spreads through an open door of width a = {a} m into a wide courtyard. The frequency of the loudspeaker is raised from f<sub>1</sub> = {f1} Hz to f<sub>2</sub> = {f2} Hz. Behind the door, on one side of the central direction, by how much does the number of directions of weakest sound increase? (Speed of sound in air: 340 m/s)",
          "Der Schall eines Lautsprechers in einem Zimmer breitet sich durch eine offene Tür der Breite a = {a} m in einen weiten Hof aus. Die Frequenz des Lautsprechers wird von f<sub>1</sub> = {f1} Hz auf f<sub>2</sub> = {f2} Hz erhöht. Um wie viel nimmt hinter der Tür auf einer Seite der Mittelrichtung die Zahl der Richtungen leisesten Tons zu? (Schallgeschwindigkeit in Luft: 340 m/s)")),
        steps: st(["λ<sub>1</sub> = 340 / {f1} = {=340/f1:2} m; en zayıf doğrultularda a·sinθ = n·λ ve sinθ < 1 → n < a/λ<sub>1</sub> = {=r1:2} → bir yanda {=floor(r1):0} doğrultu.", "λ<sub>1</sub> = 340 / {f1} = {=340/f1:2} m; weakest directions have a·sinθ = n·λ with sinθ < 1 → n < a/λ<sub>1</sub> = {=r1:2} → {=floor(r1):0} direction(s) on one side.", "λ<sub>1</sub> = 340 / {f1} = {=340/f1:2} m; leiseste Richtungen: a·sinθ = n·λ mit sinθ < 1 → n < a/λ<sub>1</sub> = {=r1:2} → {=floor(r1):0} Richtung(en) auf einer Seite."],
          ["λ<sub>2</sub> = 340 / {f2} ≈ {=340/f2:3} m; n < a/λ<sub>2</sub> = {=r2:2} → bir yanda {=floor(r2):0} doğrultu.", "λ<sub>2</sub> = 340 / {f2} ≈ {=340/f2:3} m; n < a/λ<sub>2</sub> = {=r2:2} → {=floor(r2):0} directions on one side.", "λ<sub>2</sub> = 340 / {f2} ≈ {=340/f2:3} m; n < a/λ<sub>2</sub> = {=r2:2} → {=floor(r2):0} Richtungen auf einer Seite."],
          ["Artış: {=floor(r2):0} − {=floor(r1):0} = {ans}.", "Increase: {=floor(r2):0} − {=floor(r1):0} = {ans}.", "Zunahme: {=floor(r2):0} − {=floor(r1):0} = {ans}."]),
      },
    ],
  });
})();
