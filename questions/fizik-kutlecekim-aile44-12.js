// FİZİK · kütle çekim (12. sınıf) — çoktan seçmeli kalıplar (#111, aile44-12).
//   Newton'un evrensel çekim yasası ile kuvvet oranları (kütle ve uzaklık değişimi, kütle aktarımı, sıfır kuvvet noktası, yükseklikle ağırlık);
//   Kepler'in 3. yasası T² ∝ r³ (iki gezegen, uydular, yerdurağan uydu ile karşılaştırma, kuyruklu yıldız, farklı kütleli yıldız).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile44-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC, L3 } = QB.ORTAK;
  const K44_ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  const K44_yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;
  const K44_AB = (f) => FC(f, "AB", "AU", "AE"); // astronomik birim

  // ---------- fiz12-kutlecekim-kuvvet-oran-kolay: F = G·m₁·m₂/r² oranları ----------
  { // aile kutlecekim-kuvvet-oran
    const figs = {
      1: (v, f) => { // Cavendish düzeneği: iki ölçüm, büyük kürenin kütlesi ve merkezler arası uzaklık değişiyor
        const s = f.svg(340, 196), k = 3.8, xb = 92;
        const sira = (y, no, M, r) => {
          const R = 5.5 * Math.cbrt(M / 10), xs = xb + k * r, uzun = k * r >= 90;
          s.add(f.text(12, y, no, { a: "start", cls: "b", size: 12 }), f.gezegen(xb, y, R, ""), f.circle(xs, y, 5, "obj"),
            f.text(xb, y + R + 13, "M = " + f.n(M) + " kg", { halo: true, size: 12 }), f.text(xs, y - 16, "m", { cls: "b", halo: true, size: 12 }),
            f.line(xb, y, xs, y, "thin"), f.dot(xb, y, 2),
            uzun ? f.text((xb + xs) / 2, y - 12, "r = " + f.n(r) + " cm", { halo: true, size: 12 }) : f.text(xs + 10, y, "r = " + f.n(r) + " cm", { a: "start", halo: true, size: 12 }));
        };
        sira(62, "1.", v.M1, v.r1);
        sira(152, "2.", v.M2, v.r2);
        return s;
      },
      2: (v, f) => { // çift yıldız: kütle aktarımı, uzaklık sabit
        const s = f.svg(340, 180), y = 96, x1 = 82, x2 = 262, R1 = 10 + 2.2 * v.M1, R2 = 8 + 2.2 * v.M2;
        s.add(f.gezegen(x1, y, R1, "", { yildiz: true }), f.gezegen(x2, y, R2, "", { yildiz: true }),
          f.text(x1, y + R1 + 22, "M_1 = " + f.n(v.M1) + " M_☉", { halo: true, size: 12 }), f.text(x2, y + R2 + 22, "M_2 = " + f.n(v.M2) + " M_☉", { halo: true, size: 12 }));
        s.add(f.path(`M ${x1 + 12} ${y - R1 - 6} Q ${(x1 + x2) / 2} ${y - 74} ${x2 - 10} ${y - R2 - 8}`, "acc"), f.arrow(x2 - 18, y - R2 - 14, x2 - 10, y - R2 - 8, "acc", 8),
          f.text((x1 + x2) / 2, y - 62, "Δm = " + f.n(v.dm) + " M_☉", { halo: true, size: 12 }),
          f.dimH(x1, x2, 168, "d " + FC(f, "(sabit)", "(constant)", "(konstant)"), false, true));
        return s;
      },
      3: (v, f) => { // Güneş ve iki gezegen (aynı doğrultuda gösterilmiş)
        const s = f.svg(340, 170), cy = 84, cx = 22, k = 46;
        s.add(f.gezegen(cx, cy, 11, "", { yildiz: true }), f.text(cx + 4, cy - 32, FC(f, "Güneş", "Sun", "Sonne"), { cls: "mut", size: 11, halo: true }));
        const gz = (r, ad, m, yon) => {
          const x = cx + k * r, R = 3.5 + 1.2 * m;
          s.add(f.path(`M ${cx + k * r * Math.cos(0.5)} ${cy - k * r * Math.sin(0.5)} A ${k * r} ${k * r} 0 0 1 ${cx + k * r * Math.cos(0.5)} ${cy + k * r * Math.sin(0.5)}`, "dash"),
            f.circle(x, cy, R, "obj"), f.text(x + 6, r === Math.max(v.rK, v.rL) ? cy - R - 10 : cy - 44, ad + " (" + f.n(m) + " M_⊕)", { a: "start", cls: "b", halo: true, size: 12 }),
            f.dimH(cx, x, cy + yon, "r_" + ad + " = " + f.n(r) + " " + K44_AB(f), yon > 0, true));
        };
        gz(v.rK, "K", v.mK, v.rK < v.rL ? 26 : 54);
        gz(v.rL, "L", v.mL, v.rK < v.rL ? 54 : 26);
        return s;
      },
      4: (v, f) => { // gezegen–uydu arasında giden uzay aracı
        const s = f.svg(340, 170), y = 84, x1 = 50, x2 = 304, R1 = 28, R2 = 28 / Math.sqrt(v.n2) + 4;
        s.add(f.gezegen(x1, y, R1, "M"), f.gezegen(x2, y, R2, ""), f.text(x2, y - R2 - 12, "m", { cls: "b", halo: true, size: 12 }), f.dashed(x1 + R1, y, x2 - R2, y));
        s.add(f.uydu(x1 + R1 + 24, y - 30, ""), f.arrow(x1 + R1 + 42, y - 30, x1 + R1 + 92, y - 30, "acc", 8),
          f.text(x1 + R1 + 24, y - 50, FC(f, "uzay aracı", "spacecraft", "Raumsonde"), { cls: "mut", size: 11, halo: true }),
          f.text(170, 24, "M = " + f.n(v.n2) + "·m", { halo: true, size: 12 }), f.dimH(x1, x2, 150, "d = " + f.n(v.d) + " km", false, true));
        return s;
      },
      5: (v, f) => { // haberleşme uydusu: yerdeki ve yörüngedeki ağırlık
        const s = f.svg(340, 190), xs = 186, ys = 46;
        s.add(f.path("M 10 182 A 440 440 0 0 1 330 182", "obj"), f.text(60, 176, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 11, halo: true }),
          f.text(270, 174, "R = 6400 km", { halo: true, size: 12 }));
        const yy = 182 - (440 - Math.sqrt(440 * 440 - (xs - 170) * (xs - 170)));
        s.add(f.uydu(xs, ys, ""), f.dimV(xs, ys + 8, yy, "h = ?", false, true), f.dot(xs, yy, 2.5),
          f.text(xs + 22, ys - 4, "W = " + f.n(v.W, 1) + " N", { a: "start", halo: true, size: 12 }),
          f.text(14, 104, "W_0 = " + f.n(v.W0) + " N", { a: "start", halo: true, size: 12 }), f.text(14, 122, FC(f, "(yerde)", "(on the ground)", "(am Boden)"), { a: "start", cls: "mut", size: 11, halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-kuvvet-oran-kolay", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
      aile: "kutlecekim-kuvvet-oran",
      celdiriciIsaret: true,
      unit: "", decimals: 2,
      scenarios: [
        { // k1: Cavendish terazisi — büyük küre ve uzaklık değişiyor
          vars: { M1: { values: [80, 160] }, M2: { values: [40, 80, 240, 320] }, r1: { values: [20, 30] }, r2: { values: [10, 15, 40, 60] },
            ans: "(M2 / M1) * (r1 / r2) ^ 2", d1: "(M2 / M1) * (r1 / r2)", d2: "(M2 / M1) * (r2 / r1) ^ 2", d3: "(r1 / r2) ^ 2", d4: "(M1 / M2) * (r1 / r2) ^ 2" },
          where: ["M2 != M1", "ans >= 0.1", "ans <= 40", ...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), K44_yd("ans", 2)],
          answer: "ans", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir Cavendish terazisi deneyinde küçük kurşun küre m sabit tutuluyor. 1. ölçümde M = {M1} kg kütleli büyük kurşun küre, küçük kürenin merkezinden r = {r1} cm uzağa konuyor ve küreler arasındaki çekim kuvveti F ölçülüyor. 2. ölçümde büyük küre yerine M = {M2} kg kütleli bir küre, merkezler arası uzaklık r = {r2} cm olacak şekilde konuyor. 2. ölçümdeki çekim kuvveti F'nin kaç katıdır?",
            "In a Cavendish balance experiment the small lead sphere m is kept the same. In measurement 1 a large lead sphere of mass M = {M1} kg is placed with its centre r = {r1} cm from the centre of the small sphere, and the gravitational force F between them is measured. In measurement 2 it is replaced by a sphere of mass M = {M2} kg with a centre-to-centre distance of r = {r2} cm. The force in measurement 2 is how many times F?",
            "Bei einem Versuch mit der Cavendish-Waage bleibt die kleine Bleikugel m dieselbe. Bei Messung 1 liegt eine große Bleikugel der Masse M = {M1} kg mit ihrem Mittelpunkt r = {r1} cm vom Mittelpunkt der kleinen Kugel entfernt, und die Gravitationskraft F zwischen ihnen wird gemessen. Bei Messung 2 wird sie durch eine Kugel der Masse M = {M2} kg ersetzt, der Mittelpunktsabstand beträgt r = {r2} cm. Das Wievielfache von F ist die Kraft bei Messung 2?")),
          steps: X((w) => [
            w("F = G·M·m/r²; m ve G aynı kaldığından F<sub>2</sub>/F<sub>1</sub> = (M<sub>2</sub>/M<sub>1</sub>)·(r<sub>1</sub>/r<sub>2</sub>)².",
              "F = G·M·m/r²; since m and G are unchanged, F<sub>2</sub>/F<sub>1</sub> = (M<sub>2</sub>/M<sub>1</sub>)·(r<sub>1</sub>/r<sub>2</sub>)².",
              "F = G·M·m/r²; da m und G gleich bleiben, gilt F<sub>2</sub>/F<sub>1</sub> = (M<sub>2</sub>/M<sub>1</sub>)·(r<sub>1</sub>/r<sub>2</sub>)²."),
            w("F<sub>2</sub>/F<sub>1</sub> = ({M2}/{M1})·({r1}/{r2})² = {=M2/M1:3}·{=(r1/r2)^2:4} = {ans:2} ⇒ F<sub>2</sub> = {ans:2}·F.",
              "F<sub>2</sub>/F<sub>1</sub> = ({M2}/{M1})·({r1}/{r2})² = {=M2/M1:3}·{=(r1/r2)^2:4} = {ans:2} ⇒ F<sub>2</sub> = {ans:2}·F.",
              "F<sub>2</sub>/F<sub>1</sub> = ({M2}/{M1})·({r1}/{r2})² = {=M2/M1:3}·{=(r1/r2)^2:4} = {ans:2} ⇒ F<sub>2</sub> = {ans:2}·F."),
          ]),
        },
        { // k2: çift yıldızda kütle aktarımı — toplam kütle ve uzaklık sabitken kuvvet değişir
          vars: { M1: { values: [6, 8, 10] }, M2: { values: [2, 3, 4] }, dm: { values: [1, 2] },
            ans: "(M1 - dm) * (M2 + dm) / (M1 * M2)", d1: "1", d2: "(M1 + dm) * (M2 - dm) / (M1 * M2)", d3: "(M2 + dm) / M2", d4: "(M1 - dm) / M1" },
          where: ["M2 > dm", ...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), K44_yd("ans", 2)],
          answer: "ans", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir çift yıldız sisteminde yıldızların kütleleri M<sub>1</sub> = {M1} M<sub>☉</sub> ve M<sub>2</sub> = {M2} M<sub>☉</sub>'dir (M<sub>☉</sub>: Güneş'in kütlesi). Zamanla birinci yıldızdan ikinciye Δm = {dm} M<sub>☉</sub> kütle aktarılıyor; yıldızların merkezleri arasındaki d uzaklığı ise değişmiyor. Aktarımdan sonra yıldızlar arasındaki çekim kuvveti, aktarımdan önceki kuvvetin kaç katıdır?",
            "In a binary star system the stars have masses M<sub>1</sub> = {M1} M<sub>☉</sub> and M<sub>2</sub> = {M2} M<sub>☉</sub> (M<sub>☉</sub>: mass of the Sun). Over time a mass Δm = {dm} M<sub>☉</sub> is transferred from the first star to the second, while the distance d between their centres does not change. After the transfer, the gravitational force between the stars is how many times the force before the transfer?",
            "In einem Doppelsternsystem haben die Sterne die Massen M<sub>1</sub> = {M1} M<sub>☉</sub> und M<sub>2</sub> = {M2} M<sub>☉</sub> (M<sub>☉</sub>: Sonnenmasse). Im Lauf der Zeit wird die Masse Δm = {dm} M<sub>☉</sub> vom ersten auf den zweiten Stern übertragen; der Abstand d der Mittelpunkte ändert sich nicht. Das Wievielfache der Kraft vor der Übertragung ist die Gravitationskraft zwischen den Sternen danach?")),
          steps: X((w) => [
            w("Aktarımdan sonra kütleler M<sub>1</sub>' = {M1} − {dm} = {=M1-dm} M<sub>☉</sub> ve M<sub>2</sub>' = {M2} + {dm} = {=M2+dm} M<sub>☉</sub>; toplam kütle değişmez ama çarpım değişir.",
              "After the transfer the masses are M<sub>1</sub>' = {M1} − {dm} = {=M1-dm} M<sub>☉</sub> and M<sub>2</sub>' = {M2} + {dm} = {=M2+dm} M<sub>☉</sub>; the total mass is unchanged but the product changes.",
              "Nach der Übertragung gilt M<sub>1</sub>' = {M1} − {dm} = {=M1-dm} M<sub>☉</sub> und M<sub>2</sub>' = {M2} + {dm} = {=M2+dm} M<sub>☉</sub>; die Gesamtmasse bleibt gleich, das Produkt ändert sich."),
            w("d sabit ⇒ F'/F = (M<sub>1</sub>'·M<sub>2</sub>')/(M<sub>1</sub>·M<sub>2</sub>) = ({=M1-dm}·{=M2+dm})/({M1}·{M2}) = {ans:2}.",
              "d constant ⇒ F'/F = (M<sub>1</sub>'·M<sub>2</sub>')/(M<sub>1</sub>·M<sub>2</sub>) = ({=M1-dm}·{=M2+dm})/({M1}·{M2}) = {ans:2}.",
              "d konstant ⇒ F'/F = (M<sub>1</sub>'·M<sub>2</sub>')/(M<sub>1</sub>·M<sub>2</sub>) = ({=M1-dm}·{=M2+dm})/({M1}·{M2}) = {ans:2}."),
          ]),
        },
        { // k3: Güneş'in iki gezegene uyguladığı kuvvetlerin oranı
          vars: { mK: { values: [1, 2, 4] }, mL: { values: [1, 3, 5] }, rK: { values: [1, 2, 3] }, rL: { values: [2, 4, 6] },
            ans: "(mK / mL) * (rL / rK) ^ 2", d1: "(mK / mL) * (rL / rK)", d2: "(mK / mL) * (rK / rL) ^ 2", d3: "(rL / rK) ^ 2", d4: "(mL / mK) * (rL / rK) ^ 2" },
          where: ["rK != rL", "mK != mL", "ans >= 0.1", "ans <= 40", ...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), K44_yd("ans", 2)],
          answer: "ans", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Güneş çevresinde dolanan K ve L gezegenlerinin kütleleri sırasıyla {mK} M<sub>⊕</sub> ve {mL} M<sub>⊕</sub>'dir (M<sub>⊕</sub>: Dünya'nın kütlesi). Belli bir anda gezegenlerin Güneş'in merkezine uzaklıkları r<sub>K</sub> = {rK} AB ve r<sub>L</sub> = {rL} AB'dir (AB: astronomik birim). Güneş'in K'ye uyguladığı çekim kuvvetinin L'ye uyguladığı çekim kuvvetine oranı F<sub>K</sub>/F<sub>L</sub> kaçtır?",
            "Planets K and L orbiting the Sun have masses {mK} M<sub>⊕</sub> and {mL} M<sub>⊕</sub> respectively (M<sub>⊕</sub>: mass of the Earth). At a certain moment their distances from the centre of the Sun are r<sub>K</sub> = {rK} AU and r<sub>L</sub> = {rL} AU (AU: astronomical unit). What is the ratio F<sub>K</sub>/F<sub>L</sub> of the Sun's gravitational force on K to that on L?",
            "Die Planeten K und L umkreisen die Sonne und haben die Massen {mK} M<sub>⊕</sub> bzw. {mL} M<sub>⊕</sub> (M<sub>⊕</sub>: Erdmasse). In einem bestimmten Augenblick sind sie r<sub>K</sub> = {rK} AE und r<sub>L</sub> = {rL} AE vom Sonnenmittelpunkt entfernt (AE: Astronomische Einheit). Wie groß ist das Verhältnis F<sub>K</sub>/F<sub>L</sub> der Gravitationskraft der Sonne auf K zu der auf L?")),
          steps: X((w) => [
            w("Güneş'in kütlesi ve G ortak: F<sub>K</sub>/F<sub>L</sub> = (m<sub>K</sub>/m<sub>L</sub>)·(r<sub>L</sub>/r<sub>K</sub>)².",
              "The Sun's mass and G are common: F<sub>K</sub>/F<sub>L</sub> = (m<sub>K</sub>/m<sub>L</sub>)·(r<sub>L</sub>/r<sub>K</sub>)².",
              "Sonnenmasse und G sind gleich: F<sub>K</sub>/F<sub>L</sub> = (m<sub>K</sub>/m<sub>L</sub>)·(r<sub>L</sub>/r<sub>K</sub>)²."),
            w("F<sub>K</sub>/F<sub>L</sub> = ({mK}/{mL})·({rL}/{rK})² = {=mK/mL:3}·{=(rL/rK)^2:3} = {ans:2}.",
              "F<sub>K</sub>/F<sub>L</sub> = ({mK}/{mL})·({rL}/{rK})² = {=mK/mL:3}·{=(rL/rK)^2:3} = {ans:2}.",
              "F<sub>K</sub>/F<sub>L</sub> = ({mK}/{mL})·({rL}/{rK})² = {=mK/mL:3}·{=(rL/rK)^2:3} = {ans:2}."),
          ]),
        },
        { // k4: gezegen ile uydusu arasında net çekim kuvvetinin sıfır olduğu nokta
          vars: { n2: { values: [16, 25, 36, 49, 64, 81] }, d: { values: [200000, 300000, 400000] }, k: "sqrt(n2)", ans: "d * k / (k + 1)",
            d1: "d / 2", d2: "d * n2 / (n2 + 1)", d3: "d / (k + 1)", d4: "d * k / (k - 1)" },
          where: [...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 0), K44_yd("ans", 0)],
          answer: "ans", unit: "km", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir gezegenin kütlesi M, uydusunun kütlesi m olup M = {n2}·m'dir; merkezleri arasındaki uzaklık d = {d} km'dir. Gezegenden uyduya doğru, merkezleri birleştiren doğru boyunca giden bir uzay aracına etki eden net çekim kuvveti bir noktada sıfır oluyor. Bu nokta gezegenin merkezinden kaç km uzaktadır? (Başka cisimlerin etkisi önemsizdir.)",
            "A planet has mass M and its moon has mass m, with M = {n2}·m; the distance between their centres is d = {d} km. A spacecraft travels from the planet towards the moon along the line joining their centres, and at one point the net gravitational force on it becomes zero. How far from the centre of the planet is this point, in km? (Other bodies have negligible effect.)",
            "Ein Planet hat die Masse M, sein Mond die Masse m, wobei M = {n2}·m gilt; der Abstand ihrer Mittelpunkte beträgt d = {d} km. Eine Raumsonde fliegt vom Planeten aus entlang der Verbindungslinie der Mittelpunkte zum Mond; an einer Stelle wird die resultierende Gravitationskraft auf sie null. Wie weit ist diese Stelle vom Mittelpunkt des Planeten entfernt, in km? (Andere Körper sind vernachlässigbar.)")),
          steps: X((w) => [
            w("Noktanın gezegene uzaklığı x olsun: G·M·m<sub>a</sub>/x² = G·m·m<sub>a</sub>/(d − x)² ⇒ x/(d − x) = √(M/m) = √{n2} = {k}.",
              "Let x be the distance of the point from the planet: G·M·m<sub>s</sub>/x² = G·m·m<sub>s</sub>/(d − x)² ⇒ x/(d − x) = √(M/m) = √{n2} = {k}.",
              "Die Stelle habe den Abstand x vom Planeten: G·M·m<sub>S</sub>/x² = G·m·m<sub>S</sub>/(d − x)² ⇒ x/(d − x) = √(M/m) = √{n2} = {k}."),
            w("x = d·{k}/({k} + 1) = {d}·{k}/{=k+1} ≈ {ans:0} km.",
              "x = d·{k}/({k} + 1) = {d}·{k}/{=k+1} ≈ {ans:0} km.",
              "x = d·{k}/({k} + 1) = {d}·{k}/{=k+1} ≈ {ans:0} km."),
          ]),
        },
        { // k5: ters — uydunun yörüngedeki çekim kuvveti yerdekinin 1/n katı; yükseklik
          vars: { m: { values: [500, 800, 1000] }, n: { values: [4, 6.25, 16, 25] }, W0: "10 * m", W: "W0 / n", ans: "6400 * (sqrt(n) - 1)",
            d1: "6400 * sqrt(n)", d2: "6400 * (n - 1)", d3: "6400 * n", d4: "6400 * (sqrt(n) - 1) / 2" },
          where: [...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 0)],
          answer: "ans", unit: "km", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kütlesi {m} kg olan bir haberleşme uydusunun yeryüzündeki ağırlığı W<sub>0</sub> = {W0} N'dur. Uydu dairesel yörüngesine yerleştirildiğinde Dünya'nın ona uyguladığı çekim kuvveti W = {W:1} N oluyor. Uydunun yerden yüksekliği h kaç km'dir? (Dünya'nın yarıçapı R = 6400 km)",
            "A communications satellite of mass {m} kg has a weight of W<sub>0</sub> = {W0} N on the Earth's surface. Once placed in its circular orbit, the gravitational force of the Earth on it is W = {W:1} N. What is the satellite's height h above the ground, in km? (Radius of the Earth R = 6400 km)",
            "Ein Nachrichtensatellit der Masse {m} kg hat an der Erdoberfläche die Gewichtskraft W<sub>0</sub> = {W0} N. Auf seiner Kreisbahn beträgt die Gravitationskraft der Erde auf ihn W = {W:1} N. In welcher Höhe h über dem Boden befindet sich der Satellit, in km? (Erdradius R = 6400 km)")),
          steps: X((w) => [
            w("Çekim kuvveti merkeze uzaklığın karesiyle ters orantılı: W<sub>0</sub>/W = ((R + h)/R)² ⇒ {W0}/{W:1} = {n} ⇒ (R + h)/R = √{n} = {=sqrt(n)}.",
              "The force is inversely proportional to the square of the distance from the centre: W<sub>0</sub>/W = ((R + h)/R)² ⇒ {W0}/{W:1} = {n} ⇒ (R + h)/R = √{n} = {=sqrt(n)}.",
              "Die Kraft ist umgekehrt proportional zum Quadrat des Abstands vom Mittelpunkt: W<sub>0</sub>/W = ((R + h)/R)² ⇒ {W0}/{W:1} = {n} ⇒ (R + h)/R = √{n} = {=sqrt(n)}."),
            w("R + h = {=sqrt(n)}·6400 = {=6400*sqrt(n)} km ⇒ h = {=6400*sqrt(n)} − 6400 = {ans:0} km.",
              "R + h = {=sqrt(n)}·6400 = {=6400*sqrt(n)} km ⇒ h = {=6400*sqrt(n)} − 6400 = {ans:0} km.",
              "R + h = {=sqrt(n)}·6400 = {=6400*sqrt(n)} km ⇒ h = {=6400*sqrt(n)} − 6400 = {ans:0} km."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-kepler-periyot-orta: Kepler'in 3. yasası T² ∝ r³ ----------
  { // aile kutlecekim-kepler
    const figs = {
      1: (v, f) => { // bir yıldızın iki gezegeni, eş düzlemli dairesel yörüngeler (eğik bakış)
        const s = f.svg(340, 170), cx = 170, cy = 86, aL = 150, aK = aL / v.q;
        s.add(f.yorunge(cx, cy, aL, 0.42 * aL), f.yorunge(cx, cy, aK, 0.42 * aK), f.gezegen(cx, cy, 6, "", { yildiz: true }));
        s.add(f.circle(cx + aK, cy, 4, "obj"), f.text(cx + aK + 4, cy + 16, "K", { cls: "b", halo: true, size: 12 }),
          f.circle(cx - aL, cy, 5, "obj"), f.text(cx - aL + 8, cy - 16, "L", { cls: "b", halo: true, size: 12 }),
          f.text(14, 14, "r_K = " + f.n(v.rK) + " " + K44_AB(f) + ",  T_K = " + f.n(v.TK) + " " + FC(f, "yıl", "yr", "a"), { a: "start", halo: true, size: 12 }),
          f.text(14, 160, "r_L = " + f.n(v.rL, 3) + " " + K44_AB(f) + ",  T_L = ?", { a: "start", halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // bir gezegenin iki uydusu: ölçüm tablosu
        const s = f.svg(340, 150);
        s.add(f.gezegen(50, 72, 26, "", {}), f.path("M 18 64 Q 50 58 82 64", "thin"), f.path("M 20 82 Q 50 88 80 82", "thin"));
        s.add(f.table(96, 24, [60, 112, 60], 30, [[FC(f, "Uydu", "Moon", "Mond"), "r (km)", "T (" + FC(f, "gün", "d", "d") + ")"],
          ["A", f.n(v.rA), f.n(v.TA)], ["B", "?", f.n(v.TB, 3)]]));
        return s;
      },
      3: (v, f) => { // Dünya ve yerdurağan yörünge yayı; yeni uydu
        const s = f.svg(340, 180), cx = 40, cy = 96, R = 30, rg = 30 * 42000 / 6400 * 0.95;
        s.add(f.gezegen(cx, cy, R, ""), f.text(cx, cy, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 10, halo: true }),
          f.path(`M ${cx + rg * Math.cos(0.42)} ${cy - rg * Math.sin(0.42)} A ${rg} ${rg} 0 0 1 ${cx + rg * Math.cos(0.42)} ${cy + rg * Math.sin(0.42)}`, "dash"),
          f.uydu(cx + rg, cy, ""), f.text(cx + rg - 8, cy - 22, "G", { cls: "b", halo: true, size: 12 }), f.dimH(cx, cx + rg, cy + 64, "r_G = 42 000 km", true, true),
          f.text(cx + rg - 22, cy + 22, "T_G = 24 h", { a: "end", halo: true, size: 12 }));
        s.add(f.rect(90, 6, 132, 46, "ghost"), f.uydu(108, 29, ""), f.text(126, 20, "T = " + f.n(v.T) + " h", { a: "start", halo: true, size: 12 }),
          f.text(126, 38, FC(f, "h = ?", "h = ?", "h = ?"), { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // kuyruklu yıldızın eliptik yörüngesi, Güneş odakta
        const s = f.svg(340, 196), a = 140, e = (v.ra - v.rp) / (v.ra + v.rp), fy = 98, fx = 316 - a * (1 - e), y = f.yorungeOdak(fx, fy, a, e), xa = fx - a * (1 + e);
        s.add(y.svg, f.gezegen(fx, fy, 5, "", { yildiz: true }), f.circle(xa, fy, 3.5, "obj"), f.circle(fx + a * (1 - e), fy, 3, "obj"));
        s.add(f.dimH(xa, fx - 12, fy, "r_a = " + f.n(v.ra) + " " + K44_AB(f), false, true),
          f.text(fx - 6, fy + 22, "r_p = " + f.n(v.rp) + " " + K44_AB(f), { a: "end", halo: true, size: 12 }),
          f.text(xa + 8, fy + 22, FC(f, "kuyruklu yıldız", "comet", "Komet"), { a: "start", cls: "mut", size: 11, halo: true }));
        return s;
      },
      5: (v, f) => { // farklı kütleli bir yıldızın gezegeni
        const s = f.svg(340, 170), cx = 150, cy = 86, rp = 20 + 26 * v.r, Rs = 3 + 1.5 * v.n;
        s.add(f.yorunge(cx, cy, rp, 0.5 * rp), f.gezegen(cx, cy, Rs, "", { yildiz: true }), f.circle(cx + rp, cy, 4, "obj"),
          f.text(cx + rp, cy - 14, "P", { cls: "b", halo: true, size: 12 }), f.dimH(cx, cx + rp, cy + 0.5 * rp + 20, "r = " + f.n(v.r) + " " + K44_AB(f), true, true));
        s.add(f.text(326, 28, "M = " + f.n(v.n) + " M_☉", { a: "end", halo: true, size: 12 }),
          f.text(14, 20, FC(f, "Dünya: 1 AB, 1 yıl", "Earth: 1 AU, 1 yr", "Erde: 1 AE, 1 a"), { a: "start", cls: "mut", size: 11, halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-kepler-periyot-orta", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kutlecekim-kepler",
      celdiriciIsaret: true,
      unit: L3("yıl", "years", "Jahre"), decimals: 2,
      scenarios: [
        { // k1: aynı yıldızın iki gezegeni — dış gezegenin periyodu
          vars: { rK: { values: [0.5, 1, 2] }, q: { values: [2.25, 4, 6.25, 9] }, TK: { values: [0.4, 0.6, 0.8, 1.2] }, rL: "q * rK", ans: "TK * q ^ 1.5",
            d1: "TK * q", d2: "TK * q ^ 2", d3: "TK * q ^ (2 / 3)", d4: "TK * sqrt(q)" },
          where: [...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), K44_yd("ans", 2)],
          answer: "ans", unit: L3("yıl", "years", "Jahre"), decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir yıldızın çevresinde dairesel yörüngelerde dolanan iki gezegenden K'nin yörünge yarıçapı r<sub>K</sub> = {rK} AB, dolanım periyodu T<sub>K</sub> = {TK} yıldır. L gezegeninin yörünge yarıçapı r<sub>L</sub> = {rL:3} AB'dir. L gezegeninin dolanım periyodu kaç yıldır?",
            "Two planets move in circular orbits around a star. Planet K has orbital radius r<sub>K</sub> = {rK} AU and orbital period T<sub>K</sub> = {TK} years. Planet L has orbital radius r<sub>L</sub> = {rL:3} AU. What is the orbital period of planet L, in years?",
            "Zwei Planeten umkreisen einen Stern auf Kreisbahnen. Planet K hat den Bahnradius r<sub>K</sub> = {rK} AE und die Umlaufzeit T<sub>K</sub> = {TK} Jahre. Planet L hat den Bahnradius r<sub>L</sub> = {rL:3} AE. Wie groß ist die Umlaufzeit von Planet L in Jahren?")),
          steps: X((w) => [
            w("Aynı yıldız için Kepler'in 3. yasası: T<sub>L</sub>²/T<sub>K</sub>² = r<sub>L</sub>³/r<sub>K</sub>³ ⇒ T<sub>L</sub> = T<sub>K</sub>·(r<sub>L</sub>/r<sub>K</sub>)^(3/2); r<sub>L</sub>/r<sub>K</sub> = {q}.",
              "Kepler's third law for the same star: T<sub>L</sub>²/T<sub>K</sub>² = r<sub>L</sub>³/r<sub>K</sub>³ ⇒ T<sub>L</sub> = T<sub>K</sub>·(r<sub>L</sub>/r<sub>K</sub>)^(3/2); r<sub>L</sub>/r<sub>K</sub> = {q}.",
              "Drittes Keplersches Gesetz für denselben Stern: T<sub>L</sub>²/T<sub>K</sub>² = r<sub>L</sub>³/r<sub>K</sub>³ ⇒ T<sub>L</sub> = T<sub>K</sub>·(r<sub>L</sub>/r<sub>K</sub>)^(3/2); r<sub>L</sub>/r<sub>K</sub> = {q}."),
            w("{q}^(3/2) = {=q^1.5:4} ⇒ T<sub>L</sub> = {TK}·{=q^1.5:4} = {ans:2} yıl.",
              "{q}^(3/2) = {=q^1.5:4} ⇒ T<sub>L</sub> = {TK}·{=q^1.5:4} = {ans:2} years.",
              "{q}^(3/2) = {=q^1.5:4} ⇒ T<sub>L</sub> = {TK}·{=q^1.5:4} = {ans:2} Jahre."),
          ]),
        },
        { // k2: ters — bir gezegenin iki uydusu; periyot oranından yörünge yarıçapı
          vars: { rA: { values: [400000, 500000, 600000] }, TA: { values: [2, 4] }, p: { values: [0.125, 8, 27, 64] }, TB: "TA * p", ans: "rA * p ^ (2 / 3)",
            d1: "rA * p", d2: "rA * sqrt(p)", d3: "rA * p ^ 1.5", d4: "rA * p ^ (1 / 3)" },
          where: [...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 0)],
          answer: "ans", unit: "km", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir gezegenin çevresinde dairesel yörüngelerde dolanan iki uydudan A'nın yörünge yarıçapı {rA} km, dolanım periyodu {TA} gündür. B uydusunun dolanım periyodu {TB:3} gün olarak ölçülüyor. B uydusunun yörünge yarıçapı kaç km'dir?",
            "Two moons move in circular orbits around a planet. Moon A has an orbital radius of {rA} km and an orbital period of {TA} days. The orbital period of moon B is measured as {TB:3} days. What is the orbital radius of moon B, in km?",
            "Zwei Monde umkreisen einen Planeten auf Kreisbahnen. Mond A hat den Bahnradius {rA} km und die Umlaufzeit {TA} Tage. Für Mond B misst man eine Umlaufzeit von {TB:3} Tagen. Wie groß ist der Bahnradius von Mond B in km?")),
          steps: X((w) => [
            w("Aynı merkez cisim: r<sub>B</sub>³/r<sub>A</sub>³ = T<sub>B</sub>²/T<sub>A</sub>² ⇒ r<sub>B</sub>/r<sub>A</sub> = (T<sub>B</sub>/T<sub>A</sub>)^(2/3); T<sub>B</sub>/T<sub>A</sub> = {TB:3}/{TA} = {p}.",
              "Same central body: r<sub>B</sub>³/r<sub>A</sub>³ = T<sub>B</sub>²/T<sub>A</sub>² ⇒ r<sub>B</sub>/r<sub>A</sub> = (T<sub>B</sub>/T<sub>A</sub>)^(2/3); T<sub>B</sub>/T<sub>A</sub> = {TB:3}/{TA} = {p}.",
              "Gleicher Zentralkörper: r<sub>B</sub>³/r<sub>A</sub>³ = T<sub>B</sub>²/T<sub>A</sub>² ⇒ r<sub>B</sub>/r<sub>A</sub> = (T<sub>B</sub>/T<sub>A</sub>)^(2/3); T<sub>B</sub>/T<sub>A</sub> = {TB:3}/{TA} = {p}."),
            w("{p}^(2/3) = {=p^(2/3):4} ⇒ r<sub>B</sub> = {rA}·{=p^(2/3):4} = {ans:0} km.",
              "{p}^(2/3) = {=p^(2/3):4} ⇒ r<sub>B</sub> = {rA}·{=p^(2/3):4} = {ans:0} km.",
              "{p}^(2/3) = {=p^(2/3):4} ⇒ r<sub>B</sub> = {rA}·{=p^(2/3):4} = {ans:0} km."),
          ]),
        },
        { // k3: ters — yerdurağan uydu ile karşılaştırarak yeni uydunun yerden yüksekliği (iki adım)
          vars: { T: { values: [3, 6, 8, 12] }, r: "42000 * (T / 24) ^ (2 / 3)", ans: "r - 6400",
            d1: "r", d2: "42000 * sqrt(T / 24) - 6400", d3: "42000 * T / 24", d4: "(42000 - 6400) * (T / 24) ^ (2 / 3)" },
          where: [...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 0)],
          answer: "ans", unit: "km", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Yerdurağan bir haberleşme uydusu Dünya'nın merkezinden 42 000 km uzaktaki dairesel yörüngede 24 saatte bir dolanıyor. Bir gözlem uydusunun dairesel yörüngedeki dolanım periyodu {T} saattir. Gözlem uydusu yerden kaç km yükseklikte dolanır? (Dünya'nın yarıçapı 6400 km)",
            "A geostationary communications satellite moves in a circular orbit 42 000 km from the centre of the Earth with a period of 24 hours. An observation satellite in a circular orbit has a period of {T} hours. At what height above the ground, in km, does the observation satellite orbit? (Radius of the Earth 6400 km)",
            "Ein geostationärer Nachrichtensatellit umläuft die Erde auf einer Kreisbahn im Abstand 42 000 km vom Erdmittelpunkt in 24 Stunden. Ein Beobachtungssatellit hat auf seiner Kreisbahn eine Umlaufzeit von {T} Stunden. In welcher Höhe über dem Boden, in km, umläuft der Beobachtungssatellit die Erde? (Erdradius 6400 km)")),
          steps: X((w) => [
            w("İki uydu da Dünya çevresinde: r³ ∝ T² ⇒ r = 42 000·({T}/24)^(2/3) = 42 000·{=(T/24)^(2/3):4} ≈ {r:0} km (merkeze uzaklık).",
              "Both orbit the Earth: r³ ∝ T² ⇒ r = 42 000·({T}/24)^(2/3) = 42 000·{=(T/24)^(2/3):4} ≈ {r:0} km (distance from the centre).",
              "Beide umkreisen die Erde: r³ ∝ T² ⇒ r = 42 000·({T}/24)^(2/3) = 42 000·{=(T/24)^(2/3):4} ≈ {r:0} km (Abstand vom Mittelpunkt)."),
            w("Yükseklik h = r − R = {r:0} − 6400 ≈ {ans:0} km.",
              "Height h = r − R = {r:0} − 6400 ≈ {ans:0} km.",
              "Höhe h = r − R = {r:0} − 6400 ≈ {ans:0} km."),
          ]),
        },
        { // k4: kuyruklu yıldız — günberi ve günöte uzaklıklarından yarı büyük eksen, sonra periyot
          vars: { rp: { values: [0.5, 0.6, 1] }, ra: { values: [7, 15, 17, 31, 35] }, a: "(rp + ra) / 2", ans: "a ^ 1.5",
            d1: "ra ^ 1.5", d2: "(rp + ra) ^ 1.5", d3: "a ^ (2 / 3)", d4: "a ^ 2" },
          where: [...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), K44_yd("ans", 1)],
          answer: "ans", unit: L3("yıl", "years", "Jahre"), decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir kuyruklu yıldız, Güneş'in bir odakta bulunduğu eliptik bir yörüngede dolanıyor. Güneş'e en yakın konumda (günberi) uzaklığı {rp} AB, en uzak konumda (günöte) uzaklığı {ra} AB'dir. Kuyruklu yıldızın dolanım periyodu kaç yıldır? (Dünya, Güneş'ten 1 AB uzakta 1 yılda dolanır.)",
            "A comet moves in an elliptical orbit with the Sun at one focus. At its closest point to the Sun (perihelion) its distance is {rp} AU, and at its farthest point (aphelion) {ra} AU. What is the comet's orbital period, in years? (The Earth orbits the Sun at 1 AU in 1 year.)",
            "Ein Komet bewegt sich auf einer Ellipsenbahn, in deren einem Brennpunkt die Sonne steht. Im sonnennächsten Punkt (Perihel) ist er {rp} AE, im sonnenfernsten Punkt (Aphel) {ra} AE von der Sonne entfernt. Wie groß ist die Umlaufzeit des Kometen in Jahren? (Die Erde umläuft die Sonne im Abstand 1 AE in 1 Jahr.)")),
          steps: X((w) => [
            w("Elipste r yerine yarı büyük eksen kullanılır: a = (r<sub>p</sub> + r<sub>a</sub>)/2 = ({rp} + {ra})/2 = {a} AB.",
              "For an ellipse the semi-major axis replaces r: a = (r<sub>p</sub> + r<sub>a</sub>)/2 = ({rp} + {ra})/2 = {a} AU.",
              "Bei einer Ellipse tritt die große Halbachse an die Stelle von r: a = (r<sub>p</sub> + r<sub>a</sub>)/2 = ({rp} + {ra})/2 = {a} AE."),
            w("Dünya ile karşılaştır: T²/1² = a³/1³ ⇒ T = {a}^(3/2) ≈ {ans:1} yıl.",
              "Compare with the Earth: T²/1² = a³/1³ ⇒ T = {a}^(3/2) ≈ {ans:1} years.",
              "Vergleich mit der Erde: T²/1² = a³/1³ ⇒ T = {a}^(3/2) ≈ {ans:1} Jahre."),
          ]),
        },
        { // k5: farklı kütleli yıldız — T² = r³/M (Güneş birimleri)
          vars: { n: { values: [0.5, 1.5, 2, 4] }, r: { values: [0.5, 1, 2, 4] }, ans: "sqrt(r ^ 3 / n)",
            d1: "sqrt(r ^ 3)", d2: "sqrt(r ^ 3 * n)", d3: "r ^ 1.5 / n", d4: "(r ^ 3 / n) ^ (1 / 3)" },
          where: ["ans >= 0.1", "ans <= 12", ...K44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), K44_yd("ans", 2)],
          answer: "ans", unit: L3("yıl", "years", "Jahre"), decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kütlesi Güneş'in kütlesinin {n} katı (M = {n} M<sub>☉</sub>) olan bir yıldızın çevresinde, yıldızdan r = {r} AB uzaklıkta dairesel yörüngede dolanan bir P gezegeni keşfediliyor. P gezegeninin dolanım periyodu kaç yıldır? (Dünya, Güneş'ten 1 AB uzakta 1 yılda dolanır; T² ∝ r³/M)",
            "A planet P is discovered in a circular orbit at r = {r} AU around a star whose mass is {n} times the Sun's mass (M = {n} M<sub>☉</sub>). What is the orbital period of planet P, in years? (The Earth orbits the Sun at 1 AU in 1 year; T² ∝ r³/M)",
            "Um einen Stern, dessen Masse das {n}-Fache der Sonnenmasse beträgt (M = {n} M<sub>☉</sub>), wird ein Planet P auf einer Kreisbahn im Abstand r = {r} AE entdeckt. Wie groß ist die Umlaufzeit von Planet P in Jahren? (Die Erde umläuft die Sonne im Abstand 1 AE in 1 Jahr; T² ∝ r³/M)")),
          steps: X((w) => [
            w("Çekim kuvveti merkezcil kuvveti sağlar: G·M·m/r² = m·4π²·r/T² ⇒ T² = 4π²·r³/(G·M); Dünya–Güneş ile oranla: T²/1² = (r/1)³·(M<sub>☉</sub>/M).",
              "Gravity provides the centripetal force: G·M·m/r² = m·4π²·r/T² ⇒ T² = 4π²·r³/(G·M); ratio with Earth–Sun: T²/1² = (r/1)³·(M<sub>☉</sub>/M).",
              "Die Gravitation liefert die Zentripetalkraft: G·M·m/r² = m·4π²·r/T² ⇒ T² = 4π²·r³/(G·M); Verhältnis zu Erde–Sonne: T²/1² = (r/1)³·(M<sub>☉</sub>/M)."),
            w("T² = {r}³/{n} = {=r^3/n:4} ⇒ T = √{=r^3/n:4} ≈ {ans:2} yıl.",
              "T² = {r}³/{n} = {=r^3/n:4} ⇒ T = √{=r^3/n:4} ≈ {ans:2} years.",
              "T² = {r}³/{n} = {=r^3/n:4} ⇒ T = √{=r^3/n:4} ≈ {ans:2} Jahre."),
          ]),
        },
      ],
    });
  }
})();
