// FİZİK · manyetizma (eski 10. sınıf bankası, Maarif 11) — aile-43 (#86): akım makarası/halka (merkez alanı), telden bobin (N tel uzunluğundan),
// yük akışından akım ve düz telin alanı. Her ailede kolay (doğrudan) ve orta (ters / durum değişimi) kalıp.
// Tüm sorular, metinler ve şekiller bu proje için özgündür. Cevaplar kodla hesaplanır; tools/dogruluk.js
// bağımsız çözümle (tools/solvers-aile43.js) yeniden hesaplar. μ₀ = 4π·10⁻⁷ T·m/A; halka sorularında π = 3.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const ex = (e, d = 2) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
  const q = (x) => Math.round(x * 10) / 10;
  // çember (yarıçap R) ve elips yolları
  const halka = (f, cx, cy, R, cls = "ln") => f.path(`M${q(cx - R)},${q(cy)}a${q(R)},${q(R)} 0 1,0 ${q(2 * R)},0a${q(R)},${q(R)} 0 1,0 ${q(-2 * R)},0`, cls);
  const elips = (f, cx, cy, rx, ry, cls = "ln") => f.path(`M${q(cx - rx)},${q(cy)}a${q(rx)},${q(ry)} 0 1,0 ${q(2 * rx)},0a${q(rx)},${q(ry)} 0 1,0 ${q(-2 * rx)},0`, cls);

  // ================= Aile m43-halka: halkanın / makaranın merkezindeki alan B = μ₀NI / 2r (π = 3 → B = 6·10⁻⁷·N·I / r) =================

  // ---------- 1) fiz10-manyetizma-halka-merkez-kolay ----------
  {
    QB.add({
      id: "fiz10-manyetizma-halka-merkez-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "m43-halka", outcome: "FİZ.11.2.6", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "μT", decimals: 1,
      scenarios: [
        { // k1 tek halka, ön görünüş: B soruluyor
          vars: { r: { values: [5, 6, 10, 12, 15, 20, 30] }, I: { values: [2, 3, 4, 5, 6, 8, 10] }, B: "60 * I / r" },
          where: [ex("B", 1)],
          answer: "B", distractors: ["2 * B", "B / 2", "B / 100", "B / 3"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 110, cy = 88, R = 20 + v.r * 1.33;
            s.add(halka(f, cx, cy, R), f.arrow(cx - 12, cy - R, cx + 12, cy - R, "acc", 8), f.line(cx, cy, cx + R, cy, "thin"), f.dot(cx, cy, 3),
              f.text(cx - 9, cy + 11, "O", { halo: true }), f.text(cx + R + 8, cy, "r = " + f.$("r") + " cm", { a: "start", halo: true }),
              f.text(210, 24, "I = " + f.$("I") + " A", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Kâğıt düzleminde duran, yarıçapı r = {r} cm olan tek sarımlı çembersel bir iletken halkadan I = {I} A akım geçiyor. Halkanın merkezi O'daki manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "A single circular loop of radius r = {r} cm lies in the plane of the page and carries a current I = {I} A. What is the magnitude of the magnetic field at the centre O of the loop, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Eine einzelne kreisförmige Leiterschleife mit dem Radius r = {r} cm liegt in der Blattebene und führt I = {I} A. Wie groß ist das Magnetfeld im Mittelpunkt O der Schleife, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("Halkanın merkezinde B = μ₀·I / (2r) = 2π·10⁻⁷·I / r = 6·10⁻⁷·I / r (π = 3). Yarıçap: r = {=r/100:3} m.", "At the centre of a loop B = μ₀·I / (2r) = 2π·10⁻⁷·I / r = 6·10⁻⁷·I / r (π = 3). Radius: r = {=r/100:3} m.", "Im Mittelpunkt einer Schleife gilt B = μ₀·I / (2r) = 2π·10⁻⁷·I / r = 6·10⁻⁷·I / r (π = 3). Radius: r = {=r/100:3} m."),
            w("B = 6·10⁻⁷ · {I} / {=r/100:3} = {=60*I/r:1}·10⁻⁶ T = {B:1} μT.", "B = 6·10⁻⁷ · {I} / {=r/100:3} = {=60*I/r:1}·10⁻⁶ T = {B:1} μT.", "B = 6·10⁻⁷ · {I} / {=r/100:3} = {=60*I/r:1}·10⁻⁶ T = {B:1} μT."),
          ]),
        },
        { // k2 N sarımlı yassı makara, perspektif: B soruluyor (mT)
          unit: "mT", decimals: 2,
          vars: { r: { values: [4, 5, 6, 10, 12, 15] }, N: { values: [10, 20, 25, 50, 100] }, I: { values: [0.2, 0.5, 1, 2] }, B: "0.06 * N * I / r" },
          where: [ex("B", 2)],
          answer: "B", distractors: ["B / N", "2 * B", "B / 2", "B / 100"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 150, cy = 92, R = 3.6 * v.r;
            for (let k = 0; k < 3; k++) s.add(elips(f, cx - 9 + 9 * k, cy, 9, R, k === 1 ? "ln" : "thin"));
            s.add(f.dashed(cx - 70, cy, cx + 80, cy), f.dot(cx, cy, 3), f.text(cx + 8, cy + 12, "O", { halo: true }),
              f.dimV(cx - 38, cy - R, cy, "r = " + f.$("r") + " cm", true, true), f.arrow(cx - 8, cy - R - 8, cx + 10, cy - R - 8, "acc", 7),
              f.text(250, 28, "N = " + f.$("N"), { a: "start", halo: true }), f.text(250, 48, "I = " + f.$("I") + " A", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir sensörün ince, yassı makarası yarıçapı r = {r} cm olan N = {N} aynı sarımdan oluşuyor. Makaradan I = {I} A akım geçerken makaranın merkezi O'daki manyetik alan kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "The thin, flat coil of a sensor consists of N = {N} identical turns of radius r = {r} cm. When the coil carries I = {I} A, what is the magnetic field at its centre O, in mT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Die dünne, flache Spule eines Sensors besteht aus N = {N} gleichen Windungen mit dem Radius r = {r} cm. Wie groß ist das Magnetfeld im Mittelpunkt O der Spule bei I = {I} A, in mT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("Her sarım merkezde aynı yönde alan oluşturur: B = N·μ₀·I / (2r) = 6·10⁻⁷·N·I / r. r = {=r/100:3} m.", "Every turn adds to the field in the same direction at the centre: B = N·μ₀·I / (2r) = 6·10⁻⁷·N·I / r. r = {=r/100:3} m.", "Jede Windung liefert im Mittelpunkt ein gleichgerichtetes Feld: B = N·μ₀·I / (2r) = 6·10⁻⁷·N·I / r. r = {=r/100:3} m."),
            w("B = 6·10⁻⁷ · {N} · {I} / {=r/100:3} = {B:2} mT.", "B = 6·10⁻⁷ · {N} · {I} / {=r/100:3} = {B:2} mT.", "B = 6·10⁻⁷ · {N} · {I} / {=r/100:3} = {B:2} mT."),
          ]),
        },
        { // k3 masada yatan halka, ÇAP verilmiş, merkezdeki pusula: akım soruluyor
          unit: "A", decimals: 1,
          vars: { d: { values: [10, 20, 30, 40] }, I: { values: [1, 2, 3, 4, 5] }, B: "120 * I / d" },
          where: [ex("B", 1)],
          answer: "I", distractors: ["2 * I", "I / 2", "4 * I", "I / 4"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 160, rx = 24 + 1.5 * v.d, ry = rx * 0.36, cy = 80;
            s.add(f.line(20, cy + ry + 4, 300, cy + ry + 4, "ln thick"), elips(f, cx, cy, rx, ry), f.arrow(cx - 12, cy - ry, cx + 12, cy - ry, "acc", 7),
              f.pusula(cx, cy, 8, { aci: 90 }), f.dimH(cx - rx, cx + rx, cy + ry + 22, "d = " + f.$("d") + " cm", true, true),
              f.text(cx, 22, "B = " + f.$("B") + " μT", { halo: true }));
            return s;
          },
          text: X((w) => w("Yatay bir masaya konmuş, çapı d = {d} cm olan tek sarımlı çembersel bir halkanın merkezine bir pusula yerleştirilmiş. Halkadan geçen akım, halkanın merkezinde B = {B} μT büyüklüğünde manyetik alan oluşturuyor. Halkadan geçen akım kaç A'dir? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "A single circular loop of diameter d = {d} cm lies on a horizontal table with a compass at its centre. The current in the loop produces a magnetic field of magnitude B = {B} μT at the centre. What is the current in the loop, in A? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Eine einzelne kreisförmige Schleife mit dem Durchmesser d = {d} cm liegt auf einem waagerechten Tisch, in ihrer Mitte steht ein Kompass. Der Strom erzeugt in der Mitte ein Magnetfeld der Stärke B = {B} μT. Wie groß ist die Stromstärke, in A? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("Verilen çaptır: r = d / 2 = {=d/2:1} cm = {=d/200:3} m. Merkezde B = 6·10⁻⁷·I / r.", "The diameter is given: r = d / 2 = {=d/2:1} cm = {=d/200:3} m. At the centre B = 6·10⁻⁷·I / r.", "Gegeben ist der Durchmesser: r = d / 2 = {=d/2:1} cm = {=d/200:3} m. Im Mittelpunkt gilt B = 6·10⁻⁷·I / r."),
            w("I = B·r / (6·10⁻⁷) = {B:1}·10⁻⁶ · {=d/200:3} / (6·10⁻⁷) = {I:1} A.", "I = B·r / (6·10⁻⁷) = {B:1}·10⁻⁶ · {=d/200:3} / (6·10⁻⁷) = {I:1} A.", "I = B·r / (6·10⁻⁷) = {B:1}·10⁻⁶ · {=d/200:3} / (6·10⁻⁷) = {I:1} A."),
          ]),
        },
        { // k4 yandan görünen disk makara: yarıçap soruluyor
          unit: "cm", decimals: 1,
          vars: { r: { values: [4, 5, 6, 10, 12, 15] }, N: { values: [10, 20, 25, 50] }, I: { values: [0.5, 1, 2] }, B: "0.06 * N * I / r" },
          where: [ex("B", 2)],
          answer: "r", distractors: ["2 * r", "r / 2", "3 * r / 2", "r / 3"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 130, cy = 90, R = 3.4 * v.r;
            s.add(f.rect(cx - 7, cy - R, 14, 2 * R, "obj", 3), f.dashed(cx - 80, cy, cx + 150, cy), f.arrow(cx + 12, cy, cx + 78, cy, "acc", 8),
              f.text(cx + 94, cy, "B", { halo: true }), f.dimV(cx - 26, cy - R, cy, "r = ?", true, true),
              f.text(cx, cy + R + 14, FC(f, "yandan görünüş", "side view", "Seitenansicht"), { cls: "mut", halo: true }),
              f.text(224, 26, "N = " + f.$("N"), { a: "start", halo: true }), f.text(224, 46, "I = " + f.$("I") + " A", { a: "start", halo: true }),
              f.text(224, 66, "B = " + f.$("B") + " mT", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Düzgün sarılmış N = {N} sarımlı ince bir disk makaradan I = {I} A akım geçiyor ve makaranın merkezinde B = {B} mT'lık manyetik alan ölçülüyor. Makaranın yarıçapı kaç cm'dir? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "A thin disc-shaped coil of N = {N} evenly wound turns carries I = {I} A, and a field of B = {B} mT is measured at its centre. What is the radius of the coil, in cm? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Durch eine dünne scheibenförmige Spule mit N = {N} gleichmäßig gewickelten Windungen fließen I = {I} A; in ihrer Mitte misst man B = {B} mT. Wie groß ist der Radius der Spule, in cm? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("B = 6·10⁻⁷·N·I / r denkleminden r = 6·10⁻⁷·N·I / B.", "From B = 6·10⁻⁷·N·I / r we get r = 6·10⁻⁷·N·I / B.", "Aus B = 6·10⁻⁷·N·I / r folgt r = 6·10⁻⁷·N·I / B."),
            w("r = 6·10⁻⁷ · {N} · {I} / ({B:2}·10⁻³) = {=r/100:3} m = {r:1} cm.", "r = 6·10⁻⁷ · {N} · {I} / ({B:2}·10⁻³) = {=r/100:3} m = {r:1} cm.", "r = 6·10⁻⁷ · {N} · {I} / ({B:2}·10⁻³) = {=r/100:3} m = {r:1} cm."),
          ]),
        },
        { // k5 düz telden tek halka: tel boyu verilmiş, r = ℓ / 2π (π = 3), B soruluyor
          vars: { l: { values: [36, 60, 72, 90, 120, 180] }, I: { values: [2, 3, 4, 5, 6] }, B: "360 * I / l" },
          where: [ex("B", 1)],
          answer: "B", distractors: ["2 * B", "B / 2", "B / 6", "6 * B"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 232, cy = 104, R = 0.3 * v.l;
            s.add(f.akimTeli(14, 30, 124, 30, { et: "I = " + f.$("I") + " A", off: 13 }), f.dimH(14, 124, 62, "ℓ = " + f.$("l") + " cm", true, true),
              f.arrow(134, 30, 166, 30, "ln", 8), halka(f, cx, cy, R), f.dot(cx, cy, 3), f.text(cx - 9, cy + 11, "O", { halo: true }));
            return s;
          },
          text: X((w) => w("Uzunluğu ℓ = {l} cm olan ince bir iletken tel, uçları birleştirilmeden tek sarımlı bir çembere dönüştürülüyor ve telden I = {I} A akım geçiriliyor. Çemberin merkezi O'daki manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "A thin conducting wire of length ℓ = {l} cm is bent into a single circular turn (the ends are not joined) and carries I = {I} A. What is the magnetic field at the centre O of the circle, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Ein dünner Draht der Länge ℓ = {l} cm wird zu einer einzigen Kreiswindung gebogen (die Enden bleiben getrennt) und führt I = {I} A. Wie groß ist das Magnetfeld im Mittelpunkt O des Kreises, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("Telin boyu çemberin çevresidir: ℓ = 2πr = 6r → r = {=l/6:1} cm = {=l/600:3} m.", "The length of the wire is the circumference: ℓ = 2πr = 6r → r = {=l/6:1} cm = {=l/600:3} m.", "Die Drahtlänge ist der Umfang: ℓ = 2πr = 6r → r = {=l/6:1} cm = {=l/600:3} m."),
            w("B = 6·10⁻⁷ · {I} / {=l/600:3} = {B:1} μT.", "B = 6·10⁻⁷ · {I} / {=l/600:3} = {B:1} μT.", "B = 6·10⁻⁷ · {I} / {=l/600:3} = {B:1} μT."),
          ]),
        },
      ],
    });
  }

  // ---------- 2) fiz10-manyetizma-halka-merkez-ters-orta ----------
  {
    QB.add({
      id: "fiz10-manyetizma-halka-merkez-ters-orta", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "m43-halka", outcome: "FİZ.11.2.6", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "A", decimals: 2,
      scenarios: [
        { // k1 Dünya'nın alanını sıfırlayan halka: akım soruluyor
          vars: { N: { values: [10, 20, 25, 50] }, r: { values: [10, 15, 20, 30] }, BD: { values: [30, 40, 50, 60] }, I: "BD * r / (60 * N)" },
          where: [ex("I", 2)],
          answer: "I", distractors: ["2 * I", "I / 2", "I * N", "I / 3"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 120, cy = 90, R = 20 + v.r * 1.3;
            s.add(halka(f, cx, cy, R), f.pusula(cx, cy, 9, { aci: 0 }), f.line(cx, cy, cx, cy - R, "thin"), f.text(cx - 8, cy - R / 2, "r", { a: "end", halo: true }),
              f.arrow(250, 60, 292, 60, "ln", 8), f.text(270, 44, "B_D", { halo: true }), f.text(250, 112, "N = " + f.$("N"), { a: "start", halo: true }),
              f.text(250, 132, "r = " + f.$("r") + " cm", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Laboratuvarda yatay düzlemde, Dünya'nın manyetik alanının yatay bileşeni B<sub>D</sub> = {BD} μT'dır. Yarıçapı r = {r} cm olan N = {N} sarımlı ince bir makaranın merkezine pusula konuyor ve makara, merkezindeki alan Dünya'nın alanını tam dengeleyecek (büyüklükçe eşit, zıt yönlü) biçimde düzenleniyor. Makaradan geçen akım kaç A'dır? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "In a lab the horizontal component of the Earth's magnetic field is B<sub>D</sub> = {BD} μT. A compass is placed at the centre of a thin coil of N = {N} turns and radius r = {r} cm, and the coil is arranged so that its field at the centre exactly cancels the Earth's field (equal magnitude, opposite direction). What current flows in the coil, in A? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "In einem Labor beträgt die horizontale Komponente des Erdmagnetfelds B<sub>D</sub> = {BD} μT. Ein Kompass steht im Mittelpunkt einer dünnen Spule mit N = {N} Windungen und dem Radius r = {r} cm; die Spule wird so betrieben, dass ihr Feld in der Mitte das Erdfeld genau aufhebt (gleich groß, entgegengesetzt). Wie groß ist der Spulenstrom, in A? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("Alanlar dengelenecekse makaranın merkezdeki alanı B = B<sub>D</sub> = {BD} μT olmalıdır.", "To cancel the Earth's field the coil's central field must be B = B<sub>D</sub> = {BD} μT.", "Zum Aufheben des Erdfelds muss das Spulenfeld in der Mitte B = B<sub>D</sub> = {BD} μT betragen."),
            w("B = 6·10⁻⁷·N·I / r → I = B·r / (6·10⁻⁷·N) = {BD}·10⁻⁶ · {=r/100:3} / (6·10⁻⁷ · {N}) = {I:2} A.", "B = 6·10⁻⁷·N·I / r → I = B·r / (6·10⁻⁷·N) = {BD}·10⁻⁶ · {=r/100:3} / (6·10⁻⁷ · {N}) = {I:2} A.", "B = 6·10⁻⁷·N·I / r → I = B·r / (6·10⁻⁷·N) = {BD}·10⁻⁶ · {=r/100:3} / (6·10⁻⁷ · {N}) = {I:2} A."),
          ]),
        },
        { // k2 telin uzunluğu sabit: N sarım yapılıyor, N soruluyor
          unit: "sarım", decimals: 0,
          vars: { N: { values: [2, 3, 4, 5] }, l: { values: [120, 180, 240, 360, 540] }, I: { values: [1, 2, 3] }, B: "360 * N * N * I / l" },
          where: [ex("B", 1)],
          answer: "N", distractors: ["N + 1", "N - 1", "2 * N", "3 * N + 1"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 230, cy = 96, R = 0.17 * v.l / v.N + 14;
            for (let k = 0; k < 2; k++) s.add(halka(f, cx, cy, R - k * 5, k ? "thin" : "ln"));
            s.add(f.akimTeli(14, 34, 124, 34, { et: "I = " + f.$("I") + " A", off: 13 }), f.dimH(14, 124, 64, "ℓ = " + f.$("l") + " cm", true, true),
              f.arrow(134, 34, 166, 34, "ln", 8), f.dot(cx, cy, 3), f.text(cx + 8, cy + 12, "O", { halo: true }), f.text(cx, cy + R + 16, "N = ?", { halo: true }),
              f.text(20, 128, "B = " + f.$("B") + " μT", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Uzunluğu ℓ = {l} cm olan ince bir iletken tel, yarıçapları eşit N tane halka oluşturacak biçimde (üst üste) sarılıyor ve telden I = {I} A akım geçiriliyor. Halkaların ortak merkezindeki manyetik alan B = {B} μT ölçüldüğüne göre N kaçtır? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "A thin conducting wire of length ℓ = {l} cm is wound into N circular turns of equal radius lying on top of each other, and carries I = {I} A. The field at their common centre is measured as B = {B} μT. What is N? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Ein dünner Draht der Länge ℓ = {l} cm wird zu N übereinanderliegenden Kreiswindungen gleichen Radius gewickelt und führt I = {I} A. Im gemeinsamen Mittelpunkt misst man B = {B} μT. Wie groß ist N? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("Her sarımın çevresi 2πr = 6r olduğundan N·6r = ℓ → r = ℓ / (6N).", "Each turn has circumference 2πr = 6r, so N·6r = ℓ → r = ℓ / (6N).", "Jede Windung hat den Umfang 2πr = 6r, also N·6r = ℓ → r = ℓ / (6N)."),
            w("B = 6·10⁻⁷·N·I / r = 36·10⁻⁷·N²·I / ℓ → N² = B·ℓ / (36·10⁻⁷·I) = {=N*N:0} → N = {N:0}.", "B = 6·10⁻⁷·N·I / r = 36·10⁻⁷·N²·I / ℓ → N² = B·ℓ / (36·10⁻⁷·I) = {=N*N:0} → N = {N:0}.", "B = 6·10⁻⁷·N·I / r = 36·10⁻⁷·N²·I / ℓ → N² = B·ℓ / (36·10⁻⁷·I) = {=N*N:0} → N = {N:0}."),
          ]),
        },
        { // k3 yandan perspektif makara: sarım sayısı soruluyor
          unit: "sarım", decimals: 0,
          vars: { r: { values: [5, 6, 10, 12, 15, 20, 30] }, I: { values: [0.5, 1, 2, 3] }, N: { values: [10, 20, 25, 40, 50, 100] }, B: "0.06 * N * I / r" },
          where: [ex("B", 2)],
          answer: "N", distractors: ["N / 2", "2 * N", "N + 5", "10 * N"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 110, cy = 92, R = 2.2 * v.r;
            for (let k = 0; k < 4; k++) s.add(elips(f, cx - 12 + 8 * k, cy, 8, R, k === 1 || k === 2 ? "ln" : "thin"));
            s.add(f.dashed(cx - 60, cy, cx + 70, cy), f.dot(cx, cy, 3), f.dimV(cx - 38, cy - R, cy, "r = " + f.$("r") + " cm", true, true),
              f.text(230, 30, "I = " + f.$("I") + " A", { a: "start", halo: true }), f.text(230, 54, "B = " + f.$("B") + " mT", { a: "start", halo: true }),
              f.text(230, 78, "N = ?", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r = {r} cm olan ince, yassı bir makaranın tüm sarımları aynı yarıçaptadır. Makaradan I = {I} A akım geçtiğinde merkezindeki manyetik alan B = {B} mT ölçülüyor. Makara kaç sarımdır? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "All turns of a thin, flat coil of radius r = {r} cm have the same radius. With I = {I} A flowing, the field at its centre is measured as B = {B} mT. How many turns does the coil have? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Alle Windungen einer dünnen, flachen Spule mit dem Radius r = {r} cm haben denselben Radius. Bei I = {I} A misst man in der Mitte B = {B} mT. Wie viele Windungen hat die Spule? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("B = 6·10⁻⁷·N·I / r denkleminden N = B·r / (6·10⁻⁷·I).", "From B = 6·10⁻⁷·N·I / r we get N = B·r / (6·10⁻⁷·I).", "Aus B = 6·10⁻⁷·N·I / r folgt N = B·r / (6·10⁻⁷·I)."),
            w("N = {B:2}·10⁻³ · {=r/100:3} / (6·10⁻⁷ · {I}) = {N:0} sarım.", "N = {B:2}·10⁻³ · {=r/100:3} / (6·10⁻⁷ · {I}) = {N:0} turns.", "N = {B:2}·10⁻³ · {=r/100:3} / (6·10⁻⁷ · {I}) = {N:0} Windungen."),
          ]),
        },
        { // k4 durum değişimi: yarıçap büyütülüyor, B korunacak → yeni akım
          vars: { r1: { values: [5, 10, 15, 20] }, r2: { values: [10, 20, 30, 40] }, I1: { values: [1, 2, 3, 4] }, I2: "I1 * r2 / r1" },
          where: ["r2 != r1", ex("I2", 1)],
          answer: "I2", distractors: ["I1 * r1 / r2", "I1 * (r2 - r1)", "I1 + r2 - r1", "I1 * r2 * r2 / (r1 * r1)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), k = 56 / Math.max(v.r1, v.r2), y = 88;
            s.add(halka(f, 80, y, v.r1 * k), f.dot(80, y, 3), f.text(80, y + v.r1 * k + 16, "r₁ = " + f.$("r1") + " cm", { halo: true }), f.text(80, 20, "I₁ = " + f.$("I1") + " A", { halo: true }),
              f.arrow(150, y, 186, y, "ln", 8), halka(f, 262, y, v.r2 * k), f.dot(262, y, 3), f.text(262, y + v.r2 * k + 16, "r₂ = " + f.$("r2") + " cm", { halo: true }), f.text(262, 20, "I₂ = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r₁ = {r1} cm olan tek sarımlı bir halkadan I₁ = {I1} A akım geçiyor. Halka, aynı telden yarıçapı r₂ = {r2} cm olan tek sarımlı başka bir halkaya dönüştürülüyor. Merkezdeki manyetik alanın ilk değerinde kalması için yeni halkadan kaç A akım geçirilmelidir?",
            "A single-turn loop of radius r₁ = {r1} cm carries I₁ = {I1} A. The wire is reshaped into another single-turn loop of radius r₂ = {r2} cm. What current must now flow so that the magnetic field at the centre keeps its original value, in A?",
            "Eine einwindige Schleife mit dem Radius r₁ = {r1} cm führt I₁ = {I1} A. Der Draht wird zu einer anderen einwindigen Schleife mit dem Radius r₂ = {r2} cm umgeformt. Welcher Strom muss nun fließen, damit das Feld im Mittelpunkt unverändert bleibt, in A?")),
          steps: X((w) => [
            w("Tek sarımda B = μ₀·I / (2r) ∝ I / r. Alanın aynı kalması için I₂ / r₂ = I₁ / r₁ olmalıdır.", "For a single turn B = μ₀·I / (2r) ∝ I / r. The field stays the same if I₂ / r₂ = I₁ / r₁.", "Bei einer Windung gilt B = μ₀·I / (2r) ∝ I / r. Das Feld bleibt gleich, wenn I₂ / r₂ = I₁ / r₁ gilt."),
            w("I₂ = I₁·r₂ / r₁ = {I1} · {r2} / {r1} = {I2:2} A.", "I₂ = I₁·r₂ / r₁ = {I1} · {r2} / {r1} = {I2:2} A.", "I₂ = I₁·r₂ / r₁ = {I1} · {r2} / {r1} = {I2:2} A."),
          ]),
        },
        { // k5 çap soruluyor
          unit: "cm", decimals: 1,
          vars: { N: { values: [10, 20, 50] }, I: { values: [0.5, 1, 2, 3] }, d: { values: [8, 10, 12, 16, 20, 24, 30] }, B: "0.12 * N * I / d" },
          where: [ex("B", 2)],
          answer: "d", distractors: ["d / 2", "2 * d", "d / 4", "3 * d / 2"],
          figure: (v, f) => {
            const s = f.svg(320, 170), cx = 120, cy = 90, R = 2 * v.d + 8;
            for (let k = 0; k < 3; k++) s.add(halka(f, cx, cy, R - 4 * k, k ? "thin" : "ln"));
            s.add(f.dimH(cx - R, cx + R, cy, "d = ?", false, true), f.dot(cx, cy, 3),
              f.text(246, 40, "N = " + f.$("N"), { a: "start", halo: true }), f.text(246, 64, "I = " + f.$("I") + " A", { a: "start", halo: true }), f.text(246, 88, "B = " + f.$("B") + " mT", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("N = {N} sarımlı, sarımları iç içe ve yaklaşık aynı yarıçaplı ince bir halka makaradan I = {I} A akım geçerken makaranın merkezinde B = {B} mT ölçülüyor. Makaranın çapı kaç cm'dir? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "A thin ring-shaped coil of N = {N} nested turns of nearly the same radius carries I = {I} A, and B = {B} mT is measured at its centre. What is the diameter of the coil, in cm? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Eine dünne ringförmige Spule aus N = {N} ineinanderliegenden Windungen mit nahezu gleichem Radius führt I = {I} A; in ihrer Mitte misst man B = {B} mT. Wie groß ist der Durchmesser der Spule, in cm? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("r = 6·10⁻⁷·N·I / B = 6·10⁻⁷ · {N} · {I} / ({B:2}·10⁻³) = {=d/200:3} m = {=d/2:1} cm.", "r = 6·10⁻⁷·N·I / B = 6·10⁻⁷ · {N} · {I} / ({B:2}·10⁻³) = {=d/200:3} m = {=d/2:1} cm.", "r = 6·10⁻⁷·N·I / B = 6·10⁻⁷ · {N} · {I} / ({B:2}·10⁻³) = {=d/200:3} m = {=d/2:1} cm."),
            w("Çap istendiği için d = 2r = {d:1} cm (yalnız r'yi yazmak sık hatadır).", "The diameter is asked, so d = 2r = {d:1} cm (giving just r is a common mistake).", "Gefragt ist der Durchmesser: d = 2r = {d:1} cm (nur r anzugeben ist ein häufiger Fehler)."),
          ]),
        },
      ],
    });
  }

  // ================= Aile m43-bobintel: telden bobin — N = ℓ / 2πr, B = μ₀·N·I / L = 2·10⁻⁷·ℓ·I / (r·L) (π sadeleşir) =================
  // pratik birimler: ℓ (m), r (cm), L (cm), I (A) → B (mT) = 2·ℓ·I / (r·L)
  const bobinTel = (f, o) => { // yatay bobin: x, y, w, h, n; L ölçüsü altta
    const s = o.s;
    s.add(f.bobin(o.x, o.y, o.w, o.h, o.n, { akim: 1, cekirdek: !!o.cek }), f.dimH(o.x, o.x + o.w, o.y + o.h + 30, o.Lt, true, true));
    return s;
  };

  // ---------- 3) fiz10-manyetizma-bobin-tel-boyu-kolay ----------
  {
    QB.add({
      id: "fiz10-manyetizma-bobin-tel-boyu-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "m43-bobintel", outcome: "FİZ.11.2.6", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "mT", decimals: 2,
      scenarios: [
        { // k1 karton boru, B soruluyor
          vars: { l: { values: [15, 20, 30, 40, 60] }, r: { values: [1, 1.5, 2, 2.5, 3] }, L: { values: [10, 15, 20, 25, 30] }, I: { values: [0.5, 1, 1.5, 2] }, B: "2 * l * I / (r * L)" },
          where: [ex("B", 2)],
          answer: "B", distractors: ["2 * B", "B / 2", "B / 10", "4 * B"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            bobinTel(f, { s, x: 50, y: 40, w: 150 + v.L, h: 30 + 10 * v.r, n: 9, Lt: "L = " + f.$("L") + " cm" });
            s.add(f.text(290, 24, "I = " + f.$("I") + " A", { halo: true }), f.text(290, 46, "ℓ = " + f.$("l") + " m", { halo: true }), f.text(290, 68, "r = " + f.$("r") + " cm", { halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r = {r} cm olan bir karton borunun üzerine, ℓ = {l} m uzunluğunda ince yalıtkan bir iletken tel tek katman hâlinde düzgün sarılarak L = {L} cm uzunluğunda bir bobin yapılıyor (tüm tel kullanılıyor). Telden I = {I} A akım geçerken bobinin iç kısmındaki manyetik alan kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A thin insulated wire of length ℓ = {l} m is wound evenly in a single layer on a cardboard tube of radius r = {r} cm to make a coil of length L = {L} cm (all of the wire is used). With I = {I} A in the wire, what is the magnetic field inside the coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein dünner isolierter Draht der Länge ℓ = {l} m wird einlagig gleichmäßig auf ein Pappröhrchen mit dem Radius r = {r} cm zu einer Spule der Länge L = {L} cm gewickelt (der ganze Draht wird verwendet). Wie groß ist das Magnetfeld im Inneren bei I = {I} A, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Bir sarımın boyu 2πr olduğundan sarım sayısı N = ℓ / (2πr) = {=l/(2*pi*r/100):1} (≈ {=l/(2*pi*r/100):0}).", "One turn has length 2πr, so the number of turns is N = ℓ / (2πr) = {=l/(2*pi*r/100):1}.", "Eine Windung hat die Länge 2πr, also N = ℓ / (2πr) = {=l/(2*pi*r/100):1}."),
            w("B = μ₀·N·I / L = 4π·10⁻⁷ · ℓ·I / (2πr·L) = 2·10⁻⁷·ℓ·I / (r·L) = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {=L/100:2}) = {B:2} mT (π sadeleşir).", "B = μ₀·N·I / L = 4π·10⁻⁷ · ℓ·I / (2πr·L) = 2·10⁻⁷·ℓ·I / (r·L) = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {=L/100:2}) = {B:2} mT (π cancels).", "B = μ₀·N·I / L = 4π·10⁻⁷ · ℓ·I / (2πr·L) = 2·10⁻⁷·ℓ·I / (r·L) = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {=L/100:2}) = {B:2} mT (π kürzt sich)."),
          ]),
        },
        { // k2 PVC boru, ÇAP verilmiş, uçta daire görünümü
          vars: { l: { values: [20, 30, 40, 60] }, d: { values: [2, 3, 4, 5, 6] }, L: { values: [12, 15, 20, 24, 30] }, I: { values: [0.5, 1, 2] }, B: "4 * l * I / (d * L)" },
          where: [ex("B", 2)],
          answer: "B", distractors: ["B / 2", "2 * B", "B / 4", "4 * B"],
          figure: (v, f) => {
            const s = f.svg(340, 170), cx = 70, cy = 82;
            s.add(halka(f, cx, cy, 34), f.dot(cx, cy, 2), f.line(cx - 34, cy, cx + 34, cy, "thin"), f.text(cx, cy - 12, "d = " + f.$("d") + " cm", { halo: true }), f.text(cx, cy + 50, FC(f, "boru ucu", "tube end", "Rohrende"), { cls: "mut", halo: true }));
            s.add(f.bobin(150, 54, 170, 56, 8, { akim: 1 }), f.dimH(150, 320, 140, "L = " + f.$("L") + " cm", true, true), f.text(236, 24, "ℓ = " + f.$("l") + " m,  I = " + f.$("I") + " A", { halo: true }));
            return s;
          },
          text: X((w) => w("Dış çapı d = {d} cm olan bir PVC borunun üzerine ℓ = {l} m uzunluğundaki ince iletken telin tamamı tek katman hâlinde sarılarak L = {L} cm uzunluğunda bir bobin yapılıyor. Telden I = {I} A akım geçerken bobinin içindeki manyetik alan kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "All of a thin conducting wire of length ℓ = {l} m is wound in one layer on a PVC pipe of outer diameter d = {d} cm to form a coil of length L = {L} cm. With I = {I} A in the wire, what is the magnetic field inside the coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein dünner Leiterdraht der Länge ℓ = {l} m wird vollständig einlagig auf ein PVC-Rohr mit dem Außendurchmesser d = {d} cm zu einer Spule der Länge L = {L} cm gewickelt. Wie groß ist das Magnetfeld im Inneren bei I = {I} A, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Verilen çaptır: r = d / 2 = {=d/2:1} cm. Sarım sayısı N = ℓ / (2πr) = ℓ / (πd).", "The diameter is given: r = d / 2 = {=d/2:1} cm. Number of turns N = ℓ / (2πr) = ℓ / (πd).", "Gegeben ist der Durchmesser: r = d / 2 = {=d/2:1} cm. Windungszahl N = ℓ / (2πr) = ℓ / (πd)."),
            w("B = μ₀·N·I / L = 4·10⁻⁷·ℓ·I / (d·L) = 4·10⁻⁷ · {l} · {I} / ({=d/100:3} · {=L/100:2}) = {B:2} mT.", "B = μ₀·N·I / L = 4·10⁻⁷·ℓ·I / (d·L) = 4·10⁻⁷ · {l} · {I} / ({=d/100:3} · {=L/100:2}) = {B:2} mT.", "B = μ₀·N·I / L = 4·10⁻⁷·ℓ·I / (d·L) = 4·10⁻⁷ · {l} · {I} / ({=d/100:3} · {=L/100:2}) = {B:2} mT."),
          ]),
        },
        { // k3 çivi elektromıknatıs: akım soruluyor
          unit: "A", decimals: 1,
          vars: { l: { values: [20, 30, 40, 50] }, r: { values: [0.5, 1, 1.5, 2] }, L: { values: [5, 8, 10, 12] }, I: { values: [0.5, 1, 1.5, 2, 3] }, B: "2 * l * I / (r * L)" },
          where: [ex("B", 2)],
          answer: "I", distractors: ["2 * I", "I / 2", "4 * I", "I / 4"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 52;
            s.add(f.bobin(90, y, 150, 44, 8, { akim: 1, cekirdek: true }), f.dimH(90, 240, 28, "L = " + f.$("L") + " cm", false, true), f.text(170, 138, "B = " + f.$("B") + " mT", { halo: true }), f.text(290, 60, "r = " + f.$("r") + " cm", { halo: true }),
              f.text(290, 84, "I = ?", { halo: true }), f.text(50, 60, "ℓ = " + f.$("l") + " m", { halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r = {r} cm olan bir çivinin (etkisi yok sayılacak) üzerine ℓ = {l} m uzunluğundaki ince yalıtkan telin tamamı tek katman sarılarak L = {L} cm boyunda bir elektromıknatıs yapılıyor. Bobinin içinde B = {B} mT'lık alan elde edilmesi için telden kaç A akım geçirilmelidir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A thin insulated wire of length ℓ = {l} m is wound completely in one layer on a nail of radius r = {r} cm (ignore the nail's own effect) to make an electromagnet of length L = {L} cm. What current must flow in the wire to obtain a field of B = {B} mT inside the coil, in A? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein dünner isolierter Draht der Länge ℓ = {l} m wird vollständig einlagig auf einen Nagel mit dem Radius r = {r} cm (dessen Wirkung vernachlässigen) zu einem Elektromagneten der Länge L = {L} cm gewickelt. Welcher Strom ist nötig, damit im Inneren B = {B} mT herrschen, in A? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Sarım sayısı N = ℓ / (2πr) ve B = μ₀·N·I / L olduğundan B = 2·10⁻⁷·ℓ·I / (r·L).", "The number of turns is N = ℓ / (2πr) and B = μ₀·N·I / L, so B = 2·10⁻⁷·ℓ·I / (r·L).", "Die Windungszahl ist N = ℓ / (2πr) und B = μ₀·N·I / L, also B = 2·10⁻⁷·ℓ·I / (r·L)."),
            w("I = B·r·L / (2·10⁻⁷·ℓ) = {B:2}·10⁻³ · {=r/100:3} · {=L/100:2} / (2·10⁻⁷ · {l}) = {I:1} A.", "I = B·r·L / (2·10⁻⁷·ℓ) = {B:2}·10⁻³ · {=r/100:3} · {=L/100:2} / (2·10⁻⁷ · {l}) = {I:1} A.", "I = B·r·L / (2·10⁻⁷·ℓ) = {B:2}·10⁻³ · {=r/100:3} · {=L/100:2} / (2·10⁻⁷ · {l}) = {I:1} A."),
          ]),
        },
        { // k4 bobin boyu soruluyor (gerilmiş yay biçimli bobin)
          unit: "cm", decimals: 1,
          vars: { l: { values: [10, 12, 15, 20, 24, 30] }, r: { values: [1, 1.5, 2, 2.5, 3] }, L: { values: [5, 8, 10, 15, 20, 25, 30, 40] }, I: { values: [0.5, 1, 2] }, B: "2 * l * I / (r * L)" },
          where: [ex("B", 2)],
          answer: "L", distractors: ["2 * L", "L / 2", "4 * L", "L / 4"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.bobin(40, 46, 250, 56, 12, { akim: 1 }), f.dimH(40, 290, 128, "L = ?", true, true), f.text(90, 24, "ℓ = " + f.$("l") + " m", { halo: true }), f.text(230, 24, "r = " + f.$("r") + " cm", { halo: true }),
              f.text(170, 156, "I = " + f.$("I") + " A,  B = " + f.$("B") + " mT", { halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r = {r} cm olan, ℓ = {l} m uzunluğunda telin tamamıyla sarılmış esnek (yay gibi gerilebilen) bir bobinden I = {I} A akım geçiyor. Bobinin iç kısmında B = {B} mT'lık düzgün alan elde edildiğine göre bobinin boyu L kaç cm'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A flexible, spring-like coil of radius r = {r} cm is wound from a wire of length ℓ = {l} m (all of it) and carries I = {I} A. The uniform field inside is B = {B} mT. What is the length L of the coil, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine flexible, federartige Spule mit dem Radius r = {r} cm ist aus einem Draht der Länge ℓ = {l} m (ganz verbraucht) gewickelt und führt I = {I} A. Das homogene Feld im Inneren beträgt B = {B} mT. Wie lang ist die Spule, L in cm? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("N = ℓ / (2πr) olduğundan B = 2·10⁻⁷·ℓ·I / (r·L) → L = 2·10⁻⁷·ℓ·I / (r·B).", "With N = ℓ / (2πr), B = 2·10⁻⁷·ℓ·I / (r·L) → L = 2·10⁻⁷·ℓ·I / (r·B).", "Mit N = ℓ / (2πr) ist B = 2·10⁻⁷·ℓ·I / (r·L) → L = 2·10⁻⁷·ℓ·I / (r·B)."),
            w("L = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {B:2}·10⁻³) = {=L/100:3} m = {L:1} cm.", "L = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {B:2}·10⁻³) = {=L/100:3} m = {L:1} cm.", "L = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {B:2}·10⁻³) = {=L/100:3} m = {L:1} cm."),
          ]),
        },
        { // k5 tel makarası: tel uzunluğu soruluyor
          unit: "m", decimals: 1,
          vars: { l: { values: [10, 12, 15, 20, 24, 30, 40] }, r: { values: [1, 1.5, 2, 2.5, 3] }, L: { values: [10, 15, 20, 25, 30] }, I: { values: [0.5, 1, 2] }, B: "2 * l * I / (r * L)" },
          where: [ex("B", 2)],
          answer: "l", distractors: ["2 * l", "l / 2", "4 * l", "l / 4"],
          figure: (v, f) => {
            const s = f.svg(340, 170), cx = 52, cy = 92;
            s.add(halka(f, cx, cy, 30), halka(f, cx, cy, 18, "thin"), f.dot(cx, cy, 3), f.text(cx, cy + 46, "ℓ = ?", { halo: true }),
              f.line(cx + 30, cy, 120, cy - 18, "thin"), f.bobin(120, 56, 190, 44, 8, { akim: 1 }), f.dimH(120, 310, 128, "L = " + f.$("L") + " cm", true, true),
              f.text(215, 20, "r = " + f.$("r") + " cm,  I = " + f.$("I") + " A", { halo: true }), f.text(215, 40, "B = " + f.$("B") + " mT", { halo: true }));
            return s;
          },
          text: X((w) => w("Makaradaki bir iletken tel, yarıçapı r = {r} cm olan bir silindirin üzerine tek katman ve düzgün sarılarak L = {L} cm boyunda bir bobin yapılıyor; telin tamamı kullanılıyor. Telden I = {I} A akım geçtiğinde bobinin içindeki alan B = {B} mT ölçüldüğüne göre kullanılan telin uzunluğu kaç m'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A conducting wire from a spool is wound evenly in one layer on a cylinder of radius r = {r} cm to make a coil of length L = {L} cm, using all of the wire. With I = {I} A the field inside the coil is measured as B = {B} mT. What is the length of the wire used, in m? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein Leiterdraht von einer Spule wird einlagig gleichmäßig auf einen Zylinder mit dem Radius r = {r} cm zu einer Spule der Länge L = {L} cm gewickelt, der ganze Draht wird verbraucht. Bei I = {I} A misst man im Inneren B = {B} mT. Wie lang ist der verwendete Draht, in m? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("B = 2·10⁻⁷·ℓ·I / (r·L) (N = ℓ / 2πr yerine konunca π sadeleşir) → ℓ = B·r·L / (2·10⁻⁷·I).", "B = 2·10⁻⁷·ℓ·I / (r·L) (π cancels when N = ℓ / 2πr is substituted) → ℓ = B·r·L / (2·10⁻⁷·I).", "B = 2·10⁻⁷·ℓ·I / (r·L) (π kürzt sich mit N = ℓ / 2πr) → ℓ = B·r·L / (2·10⁻⁷·I)."),
            w("ℓ = {B:2}·10⁻³ · {=r/100:3} · {=L/100:2} / (2·10⁻⁷ · {I}) = {l:1} m.", "ℓ = {B:2}·10⁻³ · {=r/100:3} · {=L/100:2} / (2·10⁻⁷ · {I}) = {l:1} m.", "ℓ = {B:2}·10⁻³ · {=r/100:3} · {=L/100:2} / (2·10⁻⁷ · {I}) = {l:1} m."),
          ]),
        },
      ],
    });
  }

  // ---------- 4) fiz10-manyetizma-bobin-tel-boyu-ters-orta ----------
  {
    QB.add({
      id: "fiz10-manyetizma-bobin-tel-boyu-ters-orta", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "m43-bobintel", outcome: "FİZ.11.2.6", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "m", decimals: 1,
      scenarios: [
        { // k1 karton boru: tel uzunluğu soruluyor
          vars: { l: { values: [12, 15, 20, 24, 30, 40, 60] }, r: { values: [1, 1.5, 2, 2.5, 3] }, L: { values: [10, 15, 20, 25, 30] }, I: { values: [0.5, 1, 1.5, 2] }, B: "2 * l * I / (r * L)" },
          where: [ex("B", 2)],
          answer: "l", distractors: ["2 * l", "l / 2", "3 * l / 2", "l / 4"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.bobin(50, 44, 150 + v.L, 30 + 10 * v.r, 9, { akim: 1 }), f.dimH(50, 200 + v.L, 44 + 30 + 10 * v.r + 30, "L = " + f.$("L") + " cm", true, true),
              f.text(290, 24, "I = " + f.$("I") + " A", { halo: true }), f.text(290, 46, "B = " + f.$("B") + " mT", { halo: true }), f.text(290, 68, "r = " + f.$("r") + " cm", { halo: true }), f.text(120, 24, "ℓ = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r = {r} cm olan bir borunun üzerine ince iletken tel tek katman ve düzgün sarılarak L = {L} cm boyunda bir bobin yapılıyor. Telden I = {I} A akım geçtiğinde bobinin içinde B = {B} mT'lık alan ölçülüyor. Bobin için kullanılan telin uzunluğu kaç m'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A thin conducting wire is wound evenly in one layer on a tube of radius r = {r} cm to make a coil of length L = {L} cm. With I = {I} A in the wire, a field of B = {B} mT is measured inside the coil. What is the length of wire used, in m? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein dünner Leiterdraht wird einlagig gleichmäßig auf ein Rohr mit dem Radius r = {r} cm zu einer Spule der Länge L = {L} cm gewickelt. Bei I = {I} A misst man im Inneren B = {B} mT. Wie lang ist der verwendete Draht, in m? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Önce sarım sayısı: B = μ₀·N·I / L → N = B·L / (μ₀·I) = {B:2}·10⁻³ · {=L/100:2} / (4π·10⁻⁷ · {I}) (≈ {=B*L/100/(4*pi*1e-4*I):0} sarım).", "First the number of turns: B = μ₀·N·I / L → N = B·L / (μ₀·I) = {B:2}·10⁻³ · {=L/100:2} / (4π·10⁻⁷ · {I}) (≈ {=B*L/100/(4*pi*1e-4*I):0} turns).", "Zuerst die Windungszahl: B = μ₀·N·I / L → N = B·L / (μ₀·I) = {B:2}·10⁻³ · {=L/100:2} / (4π·10⁻⁷ · {I}) (≈ {=B*L/100/(4*pi*1e-4*I):0} Windungen)."),
            w("Tel boyu = N · 2πr = {=B*L/100/(4*pi*1e-4*I)*2*pi*r/100:1} m. (Kısaca ℓ = B·r·L / (2·10⁻⁷·I) = {l:1} m.)", "Wire length = N · 2πr = {=B*L/100/(4*pi*1e-4*I)*2*pi*r/100:1} m. (In short ℓ = B·r·L / (2·10⁻⁷·I) = {l:1} m.)", "Drahtlänge = N · 2πr = {=B*L/100/(4*pi*1e-4*I)*2*pi*r/100:1} m. (Kurz ℓ = B·r·L / (2·10⁻⁷·I) = {l:1} m.)"),
          ]),
        },
        { // k2 boru ÇAPI soruluyor
          unit: "cm", decimals: 1,
          vars: { l: { values: [20, 30, 40, 60] }, d: { values: [2, 3, 4, 5, 6] }, L: { values: [12, 15, 20, 24, 30] }, I: { values: [0.5, 1, 2] }, B: "4 * l * I / (d * L)" },
          where: [ex("B", 2)],
          answer: "d", distractors: ["d / 2", "2 * d", "d / 4", "4 * d"],
          figure: (v, f) => {
            const s = f.svg(340, 170), cx = 66, cy = 86;
            s.add(halka(f, cx, cy, 34), f.dot(cx, cy, 2), f.line(cx - 34, cy, cx + 34, cy, "thin"), f.text(cx, cy - 12, "d = ?", { halo: true }),
              f.bobin(150, 56, 170, 52, 8, { akim: 1 }), f.dimH(150, 320, 138, "L = " + f.$("L") + " cm", true, true), f.text(236, 28, "ℓ = " + f.$("l") + " m,  I = " + f.$("I") + " A", { halo: true }), f.text(66, 152, "B = " + f.$("B") + " mT", { halo: true }));
            return s;
          },
          text: X((w) => w("ℓ = {l} m uzunluğundaki ince iletken telin tamamı, bir silindirik borunun üzerine tek katman ve düzgün sarılarak L = {L} cm boyunda bobin yapılıyor. Telden I = {I} A akım geçerken bobinin içindeki alan B = {B} mT ölçülüyor. Borunun dış çapı kaç cm'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "All of a thin conducting wire of length ℓ = {l} m is wound evenly in one layer on a cylindrical tube to make a coil of length L = {L} cm. With I = {I} A the field inside is measured as B = {B} mT. What is the outer diameter of the tube, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein dünner Leiterdraht der Länge ℓ = {l} m wird vollständig einlagig gleichmäßig auf ein zylindrisches Rohr zu einer Spule der Länge L = {L} cm gewickelt. Bei I = {I} A misst man im Inneren B = {B} mT. Wie groß ist der Außendurchmesser des Rohrs, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("B = 2·10⁻⁷·ℓ·I / (r·L) → r = 2·10⁻⁷·ℓ·I / (B·L) = 2·10⁻⁷ · {l} · {I} / ({B:2}·10⁻³ · {=L/100:2}) = {=d/200:3} m = {=d/2:1} cm.", "B = 2·10⁻⁷·ℓ·I / (r·L) → r = 2·10⁻⁷·ℓ·I / (B·L) = 2·10⁻⁷ · {l} · {I} / ({B:2}·10⁻³ · {=L/100:2}) = {=d/200:3} m = {=d/2:1} cm.", "B = 2·10⁻⁷·ℓ·I / (r·L) → r = 2·10⁻⁷·ℓ·I / (B·L) = 2·10⁻⁷ · {l} · {I} / ({B:2}·10⁻³ · {=L/100:2}) = {=d/200:3} m = {=d/2:1} cm."),
            w("Çap istendiği için d = 2r = {d:1} cm.", "The diameter is asked: d = 2r = {d:1} cm.", "Gefragt ist der Durchmesser: d = 2r = {d:1} cm."),
          ]),
        },
        { // k3 bobin boyu soruluyor (elektromıknatıs çivisi)
          unit: "cm", decimals: 1,
          vars: { l: { values: [10, 15, 20, 30, 40] }, r: { values: [0.5, 1, 1.5, 2] }, L: { values: [5, 8, 10, 12, 16, 20] }, I: { values: [1, 2, 3] }, B: "2 * l * I / (r * L)" },
          where: [ex("B", 2)],
          answer: "L", distractors: ["2 * L", "L / 2", "4 * L", "L / 4"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.bobin(70, 50, 200, 44, 10, { akim: 1, cekirdek: true }), f.dimH(70, 270, 28, "L = ?", false, true), f.text(170, 128, "ℓ = " + f.$("l") + " m,  r = " + f.$("r") + " cm", { halo: true }),
              f.text(170, 150, "I = " + f.$("I") + " A,  B = " + f.$("B") + " mT", { halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r = {r} cm olan bir demir çubuğun (etkisi yok sayılacak) üzerine ℓ = {l} m uzunluğundaki telin tamamı tek katman ve düzgün sarılarak elektromıknatıs yapılıyor. Telden I = {I} A akım geçerken bobinin içindeki alan B = {B} mT olduğuna göre bobin kaç cm uzunluğundadır? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "All of a wire of length ℓ = {l} m is wound evenly in one layer on an iron rod of radius r = {r} cm (ignore the rod's own effect) to make an electromagnet. With I = {I} A the field inside the coil is B = {B} mT. How long is the coil, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein Draht der Länge ℓ = {l} m wird vollständig einlagig gleichmäßig auf einen Eisenstab mit dem Radius r = {r} cm (Eigenwirkung vernachlässigen) zu einem Elektromagneten gewickelt. Bei I = {I} A beträgt das Feld im Inneren B = {B} mT. Wie lang ist die Spule, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("N = ℓ / (2πr) ve B = μ₀·N·I / L → L = 2·10⁻⁷·ℓ·I / (r·B).", "N = ℓ / (2πr) and B = μ₀·N·I / L → L = 2·10⁻⁷·ℓ·I / (r·B).", "N = ℓ / (2πr) und B = μ₀·N·I / L → L = 2·10⁻⁷·ℓ·I / (r·B)."),
            w("L = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {B:2}·10⁻³) = {=L/100:3} m = {L:1} cm.", "L = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {B:2}·10⁻³) = {=L/100:3} m = {L:1} cm.", "L = 2·10⁻⁷ · {l} · {I} / ({=r/100:3} · {B:2}·10⁻³) = {=L/100:3} m = {L:1} cm."),
          ]),
        },
        { // k4 durum değişimi: bobin gerilince L değişir, B korunacak → I₂
          unit: "A", decimals: 2,
          vars: { L1: { values: [10, 12, 15, 20] }, L2: { values: [20, 24, 30, 40, 60] }, I1: { values: [0.5, 1, 1.5, 2] }, I2: "I1 * L2 / L1" },
          where: ["L2 > L1", ex("I2", 2)],
          answer: "I2", distractors: ["I1 * L1 / L2", "I1 * (L2 - L1) / L1", "I1 + L2 - L1", "I1 * L2 * L2 / (L1 * L1)"],
          figure: (v, f) => {
            const k = 200 / v.L2;
            const s = f.svg(340, 170);
            s.add(f.bobin(40, 24, v.L1 * k, 34, 9, { akim: 1, uclar: 0 }), f.dimH(40, 40 + v.L1 * k, 74, "L₁ = " + f.$("L1") + " cm", true, true), f.text(300, 40, "I₁ = " + f.$("I1") + " A", { a: "end", halo: true }),
              f.bobin(40, 98, v.L2 * k, 34, 9, { akim: 1, uclar: 0 }), f.dimH(40, 40 + v.L2 * k, 148, "L₂ = " + f.$("L2") + " cm", true, true), f.text(300, 116, "I₂ = ?", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Esnek bir bobin L₁ = {L1} cm boyundayken I₁ = {I1} A akım geçiriliyor. Bobin (sarım sayısı ve yarıçapı değişmeden) L₂ = {L2} cm boyuna kadar geriliyor. Bobinin içindeki manyetik alanın ilk değerinde kalması için bobinden kaç A akım geçirilmelidir?",
            "A flexible coil of length L₁ = {L1} cm carries I₁ = {I1} A. The coil is stretched to length L₂ = {L2} cm (the number of turns and the radius do not change). What current must flow so that the magnetic field inside keeps its original value, in A?",
            "Eine flexible Spule der Länge L₁ = {L1} cm führt I₁ = {I1} A. Sie wird auf die Länge L₂ = {L2} cm gedehnt (Windungszahl und Radius bleiben gleich). Welcher Strom muss fließen, damit das Feld im Inneren unverändert bleibt, in A?")),
          steps: X((w) => [
            w("B = μ₀·N·I / L ve N aynı kalıyor: B sabit kalacaksa I / L sabit olmalıdır.", "B = μ₀·N·I / L and N does not change: B stays constant if I / L is constant.", "B = μ₀·N·I / L und N bleibt gleich: B bleibt konstant, wenn I / L konstant ist."),
            w("I₂ = I₁·L₂ / L₁ = {I1} · {L2} / {L1} = {I2:2} A.", "I₂ = I₁·L₂ / L₁ = {I1} · {L2} / {L1} = {I2:2} A.", "I₂ = I₁·L₂ / L₁ = {I1} · {L2} / {L1} = {I2:2} A."),
          ]),
        },
        { // k5 durum değişimi: aynı tel daha ince boruya sarılıyor; yeni alan soruluyor
          unit: "mT", decimals: 2,
          vars: { r1: { values: [2, 3, 4, 6] }, r2: { values: [1, 1.5, 2, 3] }, B1: { values: [1, 1.5, 2, 3, 4, 6] }, B2: "B1 * r1 / r2" },
          where: ["r2 < r1", ex("B2", 2)],
          answer: "B2", distractors: ["B1 * r2 / r1", "B1 * (r1 - r2)", "B1 * r1 * r1 / (r2 * r2)", "B1"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.bobin(20, 24, 130, 14 + 8 * v.r1, 7, { akim: 1, uclar: 0 }), f.text(86, 12, "r₁ = " + f.$("r1") + " cm", { halo: true }), f.text(86, 24 + 14 + 8 * v.r1 + 16, "B₁ = " + f.$("B1") + " mT", { halo: true }),
              f.bobin(190, 24, 130, 14 + 8 * v.r2, 7, { akim: 1, uclar: 0 }), f.text(255, 12, "r₂ = " + f.$("r2") + " cm", { halo: true }), f.text(255, 24 + 14 + 8 * v.r2 + 16, "B₂ = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı r₁ = {r1} cm olan bir boruya sarılı bobinden I akımı geçerken bobinin içinde B₁ = {B1} mT'lık alan oluşuyor. Telin tamamı sökülüp aynı uzunlukta (L) bir bobin olacak biçimde yarıçapı r₂ = {r2} cm olan daha ince bir boruya sarılıyor ve aynı I akımı geçiriliyor. Yeni bobinin içindeki manyetik alan kaç mT olur?",
            "With a current I, a coil wound on a tube of radius r₁ = {r1} cm has a field B₁ = {B1} mT inside. The whole wire is unwound and rewound onto a thinner tube of radius r₂ = {r2} cm so that the coil again has the same length L, and the same current I flows. What is the field inside the new coil, in mT?",
            "Bei einem Strom I hat eine auf ein Rohr mit dem Radius r₁ = {r1} cm gewickelte Spule im Inneren das Feld B₁ = {B1} mT. Der ganze Draht wird abgewickelt und auf ein dünneres Rohr mit dem Radius r₂ = {r2} cm gewickelt, sodass die Spule wieder dieselbe Länge L hat; es fließt derselbe Strom I. Wie groß ist das Feld in der neuen Spule, in mT?")),
          steps: X((w) => [
            w("Tel boyu sabit: N = ℓ / (2πr). Daha ince boruya daha çok sarım sığar: N₂ / N₁ = r₁ / r₂.", "The wire length is fixed: N = ℓ / (2πr). A thinner tube takes more turns: N₂ / N₁ = r₁ / r₂.", "Die Drahtlänge bleibt: N = ℓ / (2πr). Auf das dünnere Rohr passen mehr Windungen: N₂ / N₁ = r₁ / r₂."),
            w("B ∝ N (I ve L aynı): B₂ = B₁·r₁ / r₂ = {B1} · {r1} / {r2} = {B2:2} mT.", "B ∝ N (I and L unchanged): B₂ = B₁·r₁ / r₂ = {B1} · {r1} / {r2} = {B2:2} mT.", "B ∝ N (I und L gleich): B₂ = B₁·r₁ / r₂ = {B1} · {r1} / {r2} = {B2:2} mT."),
          ]),
        },
      ],
    });
  }

  // ================= Aile m43-yuk: yük akışı → akım (I = Q / t) → düz telin alanı B = 2·10⁻⁷·I / r =================

  // ---------- 5) fiz10-manyetizma-yuk-akim-alan-kolay ----------
  {
    QB.add({
      id: "fiz10-manyetizma-yuk-akim-alan-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "m43-yuk", outcome: "FİZ.11.2.5", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "μT", decimals: 1,
      scenarios: [
        { // k1 yıldırım kanalı
          vars: { Q: { values: [6, 10, 12, 15, 20, 24, 30] }, t: { values: [0.4, 0.5, 0.6, 1, 1.2, 2] }, r: { values: [10, 20, 25, 40, 50, 100] }, B: "200 * Q / (t * r)" },
          where: [ex("B", 1)],
          answer: "B", distractors: ["B / 2", "2 * B", "B / 1000", "B * 1000"],
          figure: (v, f) => {
            const s = f.svg(340, 170), gx = 94, yb = 146;
            s.add(f.ground(20, 320, yb), f.circle(70, 22, 14, "obj"), f.circle(92, 18, 16, "obj"), f.circle(116, 22, 14, "obj"), f.rect(66, 22, 54, 12, "obj"),
              f.polyline([[gx, 36], [gx + 8, 58], [gx - 2, 70], [gx + 8, 92], [gx - 2, 104], [gx + 4, yb]], "acc"),
              f.dashed(gx + 4, yb - 10, gx + 4 + 70 + v.r * 1.3, yb - 10));
            const px = gx + 4 + 70 + v.r * 1.3;
            s.add(f.dot(px, yb - 10, 4), f.text(px + 10, yb - 22, "P", { halo: true }),
              f.text((gx + 4 + px) / 2, yb - 24, "r = " + f.$("r") + " m", { halo: true }), f.text(240, 40, "Q = " + f.$("Q") + " C", { a: "start", halo: true }), f.text(240, 62, "t = " + f.$("t") + " ms", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir yıldırım kanalından t = {t} ms'de toplam Q = {Q} C yük akıyor; kanalın uzun ve düz olduğu, akımın bu süre boyunca sabit kaldığı varsayılıyor. Kanaldan r = {r} m uzaktaki P noktasında akımın oluşturduğu manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A total charge of Q = {Q} C flows through a lightning channel in t = {t} ms; the channel is taken as long and straight and the current as constant during that time. What magnetic field does the current produce at the point P, r = {r} m from the channel, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Durch einen Blitzkanal fließt in t = {t} ms die Gesamtladung Q = {Q} C; der Kanal gilt als lang und gerade, der Strom in dieser Zeit als konstant. Wie groß ist das Magnetfeld dieses Stroms im Punkt P, r = {r} m vom Kanal entfernt, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Akım şiddeti I = Q / t = {Q} / ({t}·10⁻³) = {=1000*Q/t:0} A.", "The current is I = Q / t = {Q} / ({t}·10⁻³) = {=1000*Q/t:0} A.", "Die Stromstärke ist I = Q / t = {Q} / ({t}·10⁻³) = {=1000*Q/t:0} A."),
            w("B = μ₀·I / (2π·r) = 2·10⁻⁷ · {=1000*Q/t:0} / {r} = {B:1} μT.", "B = μ₀·I / (2π·r) = 2·10⁻⁷ · {=1000*Q/t:0} / {r} = {B:1} μT.", "B = μ₀·I / (2π·r) = 2·10⁻⁷ · {=1000*Q/t:0} / {r} = {B:1} μT."),
          ]),
        },
        { // k2 tel kesitinden geçen yük
          vars: { Q: { values: [12, 15, 20, 30, 45, 60] }, t: { values: [2, 3, 4, 5, 6, 10] }, r: { values: [2, 4, 5, 10] }, B: "20 * Q / (t * r)" },
          where: [ex("B", 1)],
          answer: "B", distractors: ["B / 2", "2 * B", "B / 100", "100 * B"],
          figure: (v, f) => {
            const s = f.svg(340, 160), cx = 80, cy = 82, px = cx + 10 + Math.min(v.r * 14, 150);
            s.add(f.dikTel(cx, cy, true, { r: 13 }), f.text(cx, 44, FC(f, "tel kesiti", "wire cross-section", "Drahtquerschnitt"), { cls: "mut", halo: true }), f.dashed(cx + 13, cy, px - 4, cy), f.dot(px, cy, 4), f.text(px + 10, cy - 12, "P", { halo: true }),
              f.dimH(cx, px, cy + 30, "r = " + f.$("r") + " cm", true, true), f.text(250, 30, "Q = " + f.$("Q") + " C", { a: "start", halo: true }), f.text(250, 52, "t = " + f.$("t") + " s", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Uzun düz bir bakır telin kesitinden t = {t} s'de Q = {Q} C yük geçiyor (akım sabit). Telin eksenine r = {r} cm uzaklıktaki P noktasında manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A charge of Q = {Q} C passes through the cross-section of a long straight copper wire in t = {t} s (constant current). What is the magnetic field at the point P, r = {r} cm from the axis of the wire, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Durch den Querschnitt eines langen geraden Kupferdrahts fließt in t = {t} s die Ladung Q = {Q} C (konstanter Strom). Wie groß ist das Magnetfeld im Punkt P, r = {r} cm von der Drahtachse entfernt, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("I = Q / t = {Q} / {t} = {=Q/t:1} A.", "I = Q / t = {Q} / {t} = {=Q/t:1} A.", "I = Q / t = {Q} / {t} = {=Q/t:1} A."),
            w("B = 2·10⁻⁷ · I / r = 2·10⁻⁷ · {=Q/t:1} / {=r/100:3} = {B:1} μT.", "B = 2·10⁻⁷ · I / r = 2·10⁻⁷ · {=Q/t:1} / {=r/100:3} = {B:1} μT.", "B = 2·10⁻⁷ · I / r = 2·10⁻⁷ · {=Q/t:1} / {=r/100:3} = {B:1} μT."),
          ]),
        },
        { // k3 elektron demeti (katot ışını tüpü), nT
          unit: "nT", decimals: 2,
          vars: { n: { values: [2.5, 5, 6.25, 7.5, 10, 12.5] }, r: { values: [2, 4, 5, 8, 10, 16, 20] }, B: "3.2 * n / r" },
          where: [ex("B", 2)],
          answer: "B", distractors: ["B / 2", "2 * B", "B / 1000", "1000 * B"],
          figure: (v, f) => {
            const s = f.svg(340, 160), y = 66, px = 200;
            s.add(f.rect(14, y - 18, 40, 36, "obj", 4), f.text(34, y + 32, FC(f, "elektron tabancası", "electron gun", "Elektronenkanone"), { cls: "mut", halo: true }), f.line(54, y, 326, y, "ln thick"), f.arrow(250, y - 12, 296, y - 12, "ln", 7),
              f.dashed(px, y + 4, px, y + 62), f.dot(px, y + 62, 4), f.text(px + 12, y + 62, "P", { halo: true }), f.dimV(px - 12, y, y + 62, "r = " + f.$("r") + " cm", true, true),
              f.text(190, 22, "n = " + f.$("n") + "·10¹⁵ e⁻/s", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir katot ışını tüpünde elektron demeti, tüpün ekseni boyunca saniyede n = {n}·10¹⁵ elektron taşıyor (e = 1,6·10⁻¹⁹ C). Demeti uzun ve ince bir akım teli sayarak demetten r = {r} cm uzaktaki P noktasında manyetik alanı kaç nT bulursunuz? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a cathode-ray tube an electron beam carries n = {n}·10¹⁵ electrons per second along the axis of the tube (e = 1.6·10⁻¹⁹ C). Treating the beam as a long thin current-carrying wire, what is the magnetic field at the point P, r = {r} cm from the beam, in nT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einer Kathodenstrahlröhre transportiert ein Elektronenstrahl n = {n}·10¹⁵ Elektronen pro Sekunde entlang der Röhrenachse (e = 1,6·10⁻¹⁹ C). Betrachtet man den Strahl als langen dünnen stromführenden Draht, wie groß ist das Magnetfeld im Punkt P, r = {r} cm vom Strahl entfernt, in nT? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Akım I = n·e = {n}·10¹⁵ · 1,6·10⁻¹⁹ = {=n*1.6e-4:6} A.", "The current is I = n·e = {n}·10¹⁵ · 1.6·10⁻¹⁹ = {=n*1.6e-4:6} A.", "Die Stromstärke ist I = n·e = {n}·10¹⁵ · 1,6·10⁻¹⁹ = {=n*1.6e-4:6} A."),
            w("B = 2·10⁻⁷ · I / r = 2·10⁻⁷ · {=n*1.6e-4:6} / {=r/100:3} = {B:2}·10⁻⁹ T = {B:2} nT.", "B = 2·10⁻⁷ · I / r = 2·10⁻⁷ · {=n*1.6e-4:6} / {=r/100:3} = {B:2}·10⁻⁹ T = {B:2} nT.", "B = 2·10⁻⁷ · I / r = 2·10⁻⁷ · {=n*1.6e-4:6} / {=r/100:3} = {B:2}·10⁻⁹ T = {B:2} nT."),
          ]),
        },
        { // k4 elektroliz barası: süre dakika cinsinden
          vars: { I0: { values: [2, 3, 5, 6, 10] }, t: { values: [5, 10, 20, 30] }, Q: "60 * I0 * t", r: { values: [4, 5, 8, 10] }, B: "20 * I0 / r" },
          where: [ex("B", 1)],
          answer: "B", distractors: ["B / 60", "60 * B", "2 * B", "B / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.vessel(30, 56, 120, 80, 56, "liq"), f.line(60, 20, 60, 100, "ln thick"), f.line(120, 20, 120, 100, "ln thick"), f.text(60, 12, "+", { halo: true }), f.text(120, 12, "−", { halo: true }),
              f.dikTel(250, 66, true, { r: 12 }), f.dashed(262, 66, 300, 66), f.dot(300, 66, 4), f.text(312, 56, "P", { halo: true }), f.dimH(250, 300, 100, "r = " + f.$("r") + " cm", true, true),
              f.text(250, 32, FC(f, "bara", "bus bar", "Stromschiene"), { cls: "mut", halo: true }), f.text(90, 152, "Q = " + f.$("Q") + " C, t = " + f.$("t") + " dk", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir elektroliz banyosunu besleyen uzun düz bara, t = {t} dakikada toplam Q = {Q} C yük taşıyor (akım sabit). Baranın eksenine r = {r} cm uzaktaki P noktasında manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A long straight bus bar feeding an electrolysis bath carries a total charge of Q = {Q} C in t = {t} minutes (constant current). What is the magnetic field at the point P, r = {r} cm from the axis of the bar, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine lange gerade Stromschiene, die ein Elektrolysebad speist, transportiert in t = {t} Minuten die Gesamtladung Q = {Q} C (konstanter Strom). Wie groß ist das Magnetfeld im Punkt P, r = {r} cm von der Schienenachse entfernt, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Süreyi saniyeye çevir: t = {t}·60 = {=60*t:0} s. I = Q / t = {Q} / {=60*t:0} = {I0:1} A.", "Convert the time to seconds: t = {t}·60 = {=60*t:0} s. I = Q / t = {Q} / {=60*t:0} = {I0:1} A.", "Zeit in Sekunden: t = {t}·60 = {=60*t:0} s. I = Q / t = {Q} / {=60*t:0} = {I0:1} A."),
            w("B = 2·10⁻⁷ · {I0:1} / {=r/100:3} = {B:1} μT.", "B = 2·10⁻⁷ · {I0:1} / {=r/100:3} = {B:1} μT.", "B = 2·10⁻⁷ · {I0:1} / {=r/100:3} = {B:1} μT."),
          ]),
        },
        { // k5 ters: ölçülen alandan geçen toplam yük
          unit: "C", decimals: 0,
          vars: { I0: { values: [2, 3, 4, 5, 6, 8] }, r: { values: [2, 4, 5, 10] }, t: { values: [5, 10, 20, 30] }, B: "20 * I0 / r", Q: "I0 * t" },
          where: [ex("B", 1)],
          answer: "Q", distractors: ["2 * Q", "Q / 2", "Q / t", "Q * 10"],
          figure: (v, f) => {
            const s = f.svg(340, 160), y = 60, px = 180;
            s.add(f.akimTeli(20, y, 320, y, { et: "", off: 16 }), f.text(70, y - 14, "t = " + f.$("t") + " s", { halo: true }), f.dashed(px, y, px, y + 66), f.dot(px, y + 66, 4), f.text(px + 12, y + 66, "P", { halo: true }),
              f.dimV(px - 14, y, y + 66, "r = " + f.$("r") + " cm", true, true), f.text(260, y + 56, "B = " + f.$("B") + " μT", { halo: true }), f.text(260, y + 80, "Q = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Uzun düz bir telin r = {r} cm yanındaki P noktasında, telden t = {t} s boyunca sabit bir akım geçerken B = {B} μT'lık manyetik alan ölçülüyor. Bu süre içinde telin kesitinden geçen toplam yük kaç C'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "At the point P, r = {r} cm from a long straight wire, a field of B = {B} μT is measured while a constant current flows through the wire for t = {t} s. What total charge passes through a cross-section of the wire during this time, in C? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Im Punkt P, r = {r} cm von einem langen geraden Draht entfernt, misst man B = {B} μT, während t = {t} s lang ein konstanter Strom durch den Draht fließt. Welche Gesamtladung fließt in dieser Zeit durch einen Querschnitt des Drahts, in C? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("B = 2·10⁻⁷·I / r → I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {=r/100:3} / (2·10⁻⁷) = {I0:1} A.", "B = 2·10⁻⁷·I / r → I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {=r/100:3} / (2·10⁻⁷) = {I0:1} A.", "B = 2·10⁻⁷·I / r → I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {=r/100:3} / (2·10⁻⁷) = {I0:1} A."),
            w("Q = I·t = {I0:1} · {t} = {Q:0} C.", "Q = I·t = {I0:1} · {t} = {Q:0} C.", "Q = I·t = {I0:1} · {t} = {Q:0} C."),
          ]),
        },
      ],
    });
  }

  // ---------- 6) fiz10-manyetizma-yuk-akim-alan-ters-orta ----------
  {
    QB.add({
      id: "fiz10-manyetizma-yuk-akim-alan-ters-orta", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "m43-yuk", outcome: "FİZ.11.2.5", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "ms", decimals: 2,
      scenarios: [
        { // k1 yıldırım: alan ölçülmüş, süre soruluyor
          vars: { Q: { values: [10, 15, 20, 30] }, I0: { values: [10000, 20000, 25000, 40000, 50000] }, r: { values: [20, 25, 40, 50, 100] }, B: "0.2 * I0 / r", t: "1000 * Q / I0" },
          where: [ex("B", 1), ex("t", 2)],
          answer: "t", distractors: ["2 * t", "t / 2", "t / 1000", "1000 * t"],
          figure: (v, f) => {
            const s = f.svg(340, 170), gx = 94, yb = 146, px = gx + 4 + 70 + v.r * 1.3;
            s.add(f.ground(20, 320, yb), f.circle(70, 22, 14, "obj"), f.circle(92, 18, 16, "obj"), f.circle(116, 22, 14, "obj"), f.rect(66, 22, 54, 12, "obj"),
              f.polyline([[gx, 36], [gx + 8, 58], [gx - 2, 70], [gx + 8, 92], [gx - 2, 104], [gx + 4, yb]], "acc"), f.dashed(gx + 4, yb - 10, px, yb - 10),
              f.dot(px, yb - 10, 4), f.text(px + 10, yb - 22, "P", { halo: true }), f.text((gx + 4 + px) / 2, yb - 24, "r = " + f.$("r") + " m", { halo: true }),
              f.text(240, 40, "Q = " + f.$("Q") + " C", { a: "start", halo: true }), f.text(240, 62, "B = " + f.$("B") + " μT", { a: "start", halo: true }), f.text(240, 84, "t = ?", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir yıldırım kanalından toplam Q = {Q} C yük sabit bir akımla boşalıyor (kanal uzun ve düz kabul ediliyor). Kanaldan r = {r} m uzaktaki P noktasında akımın oluşturduğu manyetik alan B = {B} μT ölçülüyor. Boşalma kaç ms sürmüştür? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A total charge of Q = {Q} C is discharged through a lightning channel at a constant current (the channel is taken as long and straight). At the point P, r = {r} m from the channel, the current's magnetic field is measured as B = {B} μT. How long did the discharge last, in ms? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Durch einen Blitzkanal entlädt sich die Gesamtladung Q = {Q} C mit konstantem Strom (der Kanal gilt als lang und gerade). Im Punkt P, r = {r} m vom Kanal entfernt, misst man B = {B} μT. Wie lange dauerte die Entladung, in ms? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("B = 2·10⁻⁷·I / r → I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {r} / (2·10⁻⁷) = {I0:0} A.", "B = 2·10⁻⁷·I / r → I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {r} / (2·10⁻⁷) = {I0:0} A.", "B = 2·10⁻⁷·I / r → I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {r} / (2·10⁻⁷) = {I0:0} A."),
            w("t = Q / I = {Q} / {I0:0} = {=Q/I0:5} s = {t:2} ms.", "t = Q / I = {Q} / {I0:0} = {=Q/I0:5} s = {t:2} ms.", "t = Q / I = {Q} / {I0:0} = {=Q/I0:5} s = {t:2} ms."),
          ]),
        },
        { // k2 elektron demeti: saniyede kaç elektron
          unit: "·10¹⁵ e⁻/s", decimals: 2,
          vars: { n: { values: [2.5, 5, 6.25, 10, 12.5] }, r: { values: [2, 4, 5, 8, 10, 16, 20] }, B: "3.2 * n / r" },
          where: [ex("B", 2)],
          answer: "n", distractors: ["2 * n", "n / 2", "n / 10", "10 * n"],
          figure: (v, f) => {
            const s = f.svg(340, 160), y = 62, px = 190;
            s.add(f.rect(14, y - 18, 40, 36, "obj", 4), f.line(54, y, 326, y, "ln thick"), f.arrow(240, y - 12, 286, y - 12, "ln", 7), f.dashed(px, y + 4, px, y + 60), f.dot(px, y + 60, 4), f.text(px + 12, y + 60, "P", { halo: true }),
              f.dimV(px - 12, y, y + 60, "r = " + f.$("r") + " cm", true, true), f.text(260, y + 56, "B = " + f.$("B") + " nT", { halo: true }), f.text(190, 22, "n = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir katot ışını tüpünde elektron demeti, uzun ve ince bir akım teli gibi davranıyor. Demetten r = {r} cm uzaktaki P noktasında manyetik alan B = {B} nT ölçülüyor. Demet saniyede kaç ·10¹⁵ elektron taşır? (e = 1,6·10⁻¹⁹ C, μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a cathode-ray tube the electron beam behaves like a long thin current-carrying wire. At the point P, r = {r} cm from the beam, the magnetic field is measured as B = {B} nT. How many electrons per second, in units of 10¹⁵, does the beam carry? (e = 1.6·10⁻¹⁹ C, μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einer Kathodenstrahlröhre verhält sich der Elektronenstrahl wie ein langer dünner stromführender Draht. Im Punkt P, r = {r} cm vom Strahl entfernt, misst man B = {B} nT. Wie viele Elektronen pro Sekunde (in Einheiten von 10¹⁵) transportiert der Strahl? (e = 1,6·10⁻¹⁹ C, μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Önce akım: I = B·r / (2·10⁻⁷) = {B:2}·10⁻⁹ · {=r/100:3} / (2·10⁻⁷) = {=n*1.6e-4:6} A.", "First the current: I = B·r / (2·10⁻⁷) = {B:2}·10⁻⁹ · {=r/100:3} / (2·10⁻⁷) = {=n*1.6e-4:6} A.", "Zuerst der Strom: I = B·r / (2·10⁻⁷) = {B:2}·10⁻⁹ · {=r/100:3} / (2·10⁻⁷) = {=n*1.6e-4:6} A."),
            w("Saniyedeki elektron sayısı n = I / e = {=n*1.6e-4:6} / 1,6·10⁻¹⁹ = {n:2}·10¹⁵.", "Electrons per second n = I / e = {=n*1.6e-4:6} / 1.6·10⁻¹⁹ = {n:2}·10¹⁵.", "Elektronen pro Sekunde n = I / e = {=n*1.6e-4:6} / 1,6·10⁻¹⁹ = {n:2}·10¹⁵."),
          ]),
        },
        { // k3 Q–t grafiği: yarıçap soruluyor
          unit: "cm", decimals: 1,
          vars: { I0: { values: [2, 3, 4, 5, 6, 8] }, t1: { values: [2, 3, 4, 5, 6] }, Q1: "I0 * t1", r: { values: [2, 4, 5, 10] }, B: "20 * I0 / r" },
          where: [ex("B", 1)],
          answer: "r", distractors: ["2 * r", "r / 2", "r / 100", "3 * r / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 180);
            s.add(f.graph({ x: 46, y: 24, w: 170, h: 120, xmax: v.t1 * 1.2, ymax: v.Q1 * 1.3, xticks: [v.t1], yticks: [v.Q1], xLabel: "t (s)", yLabel: "Q (C)", pts: [[0, 0], [v.t1, v.Q1]] }),
              f.text(250, 70, "B = " + f.$("B") + " μT", { a: "start", halo: true }), f.text(250, 94, "r = ?", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Uzun düz bir telin kesitinden geçen yükün zamanla değişimi grafikteki gibidir (grafik doğrusaldır; t = {t1} s'de Q = {Q1} C). Telin eksenine r uzaklığındaki bir P noktasında manyetik alan B = {B} μT ölçüldüğüne göre r kaç cm'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "The charge passing through the cross-section of a long straight wire varies with time as in the graph (a straight line; Q = {Q1} C at t = {t1} s). A field of B = {B} μT is measured at a point P at distance r from the axis of the wire. What is r, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Die durch den Querschnitt eines langen geraden Drahts geflossene Ladung ändert sich wie im Diagramm (Gerade; Q = {Q1} C bei t = {t1} s). In einem Punkt P im Abstand r von der Drahtachse misst man B = {B} μT. Wie groß ist r, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Grafiğin eğimi akımdır: I = Q / t = {Q1} / {t1} = {I0:1} A.", "The slope of the graph is the current: I = Q / t = {Q1} / {t1} = {I0:1} A.", "Die Steigung des Diagramms ist der Strom: I = Q / t = {Q1} / {t1} = {I0:1} A."),
            w("r = 2·10⁻⁷·I / B = 2·10⁻⁷ · {I0:1} / ({B:1}·10⁻⁶) = {=r/100:3} m = {r:1} cm.", "r = 2·10⁻⁷·I / B = 2·10⁻⁷ · {I0:1} / ({B:1}·10⁻⁶) = {=r/100:3} m = {r:1} cm.", "r = 2·10⁻⁷·I / B = 2·10⁻⁷ · {I0:1} / ({B:1}·10⁻⁶) = {=r/100:3} m = {r:1} cm."),
          ]),
        },
        { // k4 durum değişimi: aynı yük daha kısa sürede akıyor → alanın aynı kalması için uzaklık
          unit: "cm", decimals: 1,
          vars: { r1: { values: [2, 4, 5, 10] }, t1: { values: [4, 6, 8, 10] }, t2: { values: [2, 3, 4, 5] }, r2: "r1 * t1 / t2" },
          where: ["t2 < t1", ex("r2", 1)],
          answer: "r2", distractors: ["r1 * t2 / t1", "r1 * (t1 - t2)", "r1 + t1 - t2", "r1 * t1 * t1 / (t2 * t2)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y1 = 44, y2 = 118;
            s.add(f.akimTeli(20, y1, 260, y1, { et: "t₁ = " + f.$("t1") + " s", off: -14 }), f.dashed(220, y1, 220, y1 + 34), f.dot(220, y1 + 34, 4), f.text(232, y1 + 34, "P", { a: "start", halo: true }), f.text(232, y1 + 16, "r₁ = " + f.$("r1") + " cm", { a: "start", halo: true }),
              f.akimTeli(20, y2, 260, y2, { et: "t₂ = " + f.$("t2") + " s", off: -14 }), f.dashed(220, y2, 220, y2 + 34), f.dot(220, y2 + 34, 4), f.text(232, y2 + 34, "P'", { a: "start", halo: true }), f.text(232, y2 + 16, "r₂ = ?", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Uzun düz bir telden aynı toplam yük, ilk denemede t₁ = {t1} s'de, ikinci denemede ise t₂ = {t2} s'de geçiriliyor (her denemede akım sabit). İlk denemede telden r₁ = {r1} cm uzaktaki noktada ölçülen manyetik alanın ikinci denemede de aynı değeri vermesi için ölçüm noktası telden kaç cm uzakta olmalıdır?",
            "The same total charge is passed through a long straight wire in t₁ = {t1} s in the first trial and in t₂ = {t2} s in the second (the current is constant in each). In the first trial the field is measured at r₁ = {r1} cm from the wire. At what distance from the wire must the field be measured in the second trial to get the same value, in cm?",
            "Dieselbe Gesamtladung fließt durch einen langen geraden Draht im ersten Versuch in t₁ = {t1} s und im zweiten in t₂ = {t2} s (jeweils konstanter Strom). Im ersten Versuch misst man das Feld im Abstand r₁ = {r1} cm vom Draht. In welchem Abstand muss im zweiten Versuch gemessen werden, um denselben Wert zu erhalten, in cm?")),
          steps: X((w) => [
            w("Aynı Q için I = Q / t: I₂ / I₁ = t₁ / t₂ = {t1} / {t2}. Alan B ∝ I / r olduğundan aynı B için r ∝ I.", "For the same Q, I = Q / t: I₂ / I₁ = t₁ / t₂ = {t1} / {t2}. Since B ∝ I / r, the same B requires r ∝ I.", "Bei gleichem Q ist I = Q / t: I₂ / I₁ = t₁ / t₂ = {t1} / {t2}. Wegen B ∝ I / r erfordert gleiches B r ∝ I."),
            w("r₂ = r₁·t₁ / t₂ = {r1} · {t1} / {t2} = {r2:1} cm.", "r₂ = r₁·t₁ / t₂ = {r1} · {t1} / {t2} = {r2:1} cm.", "r₂ = r₁·t₁ / t₂ = {r1} · {t1} / {t2} = {r2:1} cm."),
          ]),
        },
        { // k5 elektroliz barası: süre dakika cinsinden soruluyor
          unit: "dk", decimals: 1,
          vars: { Q: { values: [1200, 1800, 3000, 3600, 6000] }, I0: { values: [2, 3, 4, 5, 6, 10] }, r: { values: [4, 5, 8, 10] }, B: "20 * I0 / r", t: "Q / (60 * I0)" },
          where: [ex("B", 1), ex("t", 1)],
          answer: "t", distractors: ["60 * t", "t / 60", "2 * t", "t / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.vessel(30, 56, 120, 80, 56, "liq"), f.line(60, 20, 60, 100, "ln thick"), f.line(120, 20, 120, 100, "ln thick"), f.text(60, 12, "+", { halo: true }), f.text(120, 12, "−", { halo: true }),
              f.dikTel(250, 66, true, { r: 12 }), f.dashed(262, 66, 300, 66), f.dot(300, 66, 4), f.text(312, 56, "P", { halo: true }), f.dimH(250, 300, 100, "r = " + f.$("r") + " cm", true, true),
              f.text(90, 152, "Q = " + f.$("Q") + " C", { halo: true }), f.text(250, 132, "B = " + f.$("B") + " μT", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir elektroliz banyosunu besleyen uzun düz bara, sabit akımla toplam Q = {Q} C yük taşıyor. Baranın eksenine r = {r} cm uzaktaki P noktasında B = {B} μT'lık manyetik alan ölçüldüğüne göre bu işlem kaç dakika sürmüştür? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A long straight bus bar feeding an electrolysis bath carries a total charge of Q = {Q} C at a constant current. At the point P, r = {r} cm from the axis of the bar, a field of B = {B} μT is measured. How many minutes did the process last? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine lange gerade Stromschiene, die ein Elektrolysebad speist, transportiert mit konstantem Strom die Gesamtladung Q = {Q} C. Im Punkt P, r = {r} cm von der Schienenachse entfernt, misst man B = {B} μT. Wie viele Minuten dauerte der Vorgang? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {=r/100:3} / (2·10⁻⁷) = {I0:1} A.", "I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {=r/100:3} / (2·10⁻⁷) = {I0:1} A.", "I = B·r / (2·10⁻⁷) = {B:1}·10⁻⁶ · {=r/100:3} / (2·10⁻⁷) = {I0:1} A."),
            w("t = Q / I = {Q} / {I0:1} = {=Q/I0:0} s = {t:1} dakika.", "t = Q / I = {Q} / {I0:1} = {=Q/I0:0} s = {t:1} minutes.", "t = Q / I = {Q} / {I0:1} = {=Q/I0:0} s = {t:1} Minuten."),
          ]),
        },
      ],
    });
  }
})();
