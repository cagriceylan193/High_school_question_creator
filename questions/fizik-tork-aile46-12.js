// FİZİK · tork (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-tork-el-arabasi-acik: tek dayanaklı taşıma araçları — tekerlek ekseni / el / taş dayanak; kola gereken kuvvet, dayanağa binen yük ----------
  { // aile tork-el-arabasi (dayanağa göre torklar dengede: F·d<sub>F</sub> = Σ m·g·d; dayanaktaki tepki = ağırlıklar − F; g = 10 m/s²)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const T46_g = ["(g = 10 m/s² alınız.)", "(Take g = 10 m/s².)", "(g = 10 m/s² verwenden.)"];
    const T46_m = (f, x) => f.n(x) + " m";
    // T46_araba: el arabası (yandan, tekerlek sağda), ölçekli: K px/m; yük merkezi tekerlekten dY m, eller dE m geride
    const T46_araba = (f, o) => {
      const K = o.K, xw = o.xw, yz = o.yz, r = 16, y0 = yz - r, xe = xw - K * o.dE, xy = xw - K * o.dY, ue = y0 - 34;
      let g = f.ground(14, 326, yz) + f.circle(xw, y0, r) + f.dot(xw, y0, 2.5) +
        f.poly([[xw - 6, y0 - 32], [xw - K * 0.72, y0 - 32], [xw - K * 0.64, y0 - 8], [xw - 16, y0 - 8]], "obj") +
        f.line(xw - K * 0.62, y0 - 12, xe, ue + 6, "ln thick") + f.line(xw - K * 0.56, y0 - 8, xw - K * 0.62, yz, "ln") + f.line(xw - 14, y0 - 10, xw, y0, "ln");
      g += f.rect(xy - 24, y0 - 58, 48, 26, o.yukCls || "liq2", 2) + f.rect(xy - 24, y0 - 58, 48, 26, "ln", 2) + f.text(xy, y0 - 45, o.yukEt, { size: 11 });
      if (o.F) g += f.arrow(xe, ue, xe, ue - 40, "acc", 8) + f.text(xe + 6, ue - 44, o.F, { a: "start", cls: "b", halo: true, size: 12 });
      g += f.text(xw + 20, y0 + 2, "O", { a: "start", cls: "b", halo: true });
      return g;
    };
    const T46_olcu = (f, x1, x2, y, et, yDik) => f.dashed(x1, yDik, x1, y) + f.dashed(x2, yDik, x2, y) + f.dimH(x1, x2, y, et, false, true);
    const figs = {
      1: (v, f) => { // el arabası: yük + arabanın kendi ağırlık merkezi G; eller tekerlek ekseninden d₂ geride
        const s = f.svg(340, 240), K = 150, xw = 290, yz = 222, y0 = yz - 16, xe = xw - K * v.d2, xg = xw - K * v.d3, xy = xw - K * v.d1;
        s.add(T46_araba(f, { K, xw, yz, dE: v.d2, dY: v.d1, yukEt: f.n(v.m) + " kg", F: "F = ?" }),
          f.dot(xg, y0 - 18, 3.5), f.text(xg, y0 + 2, "G", { cls: "b", halo: true, size: 11 }),
          T46_olcu(f, xy, xw, 112, "d_1 = " + T46_m(f, v.d1), y0 - 60), T46_olcu(f, xg, xw, 82, "d_3 = " + T46_m(f, v.d3), y0 - 22), T46_olcu(f, xe, xw, 52, "d_2 = " + T46_m(f, v.d2), y0 - 28),
          f.text(14, 18, FC(f, "araba: M = ", "barrow: M = ", "Karre: M = ") + f.n(v.M) + " kg", { a: "start", size: 12, halo: true }));
        return s;
      },
      2: (v, f) => { // kürek: arkadaki el aşağı bastırır, öndeki el dayanaktır; toprak kürek ağzında
        const s = f.svg(340, 220), K = 150, xr = 40, xf = xr + K * v.a, xs = xf + K * v.b, y = (x) => 82 + (x - xr) * 0.16;
        s.add(f.line(xr - 10, y(xr - 10), xs - 18, y(xs - 18), "ln thick"), f.rect(xr - 16, y(xr) - 6, 14, 12, "obj", 3),
          f.poly([[xs - 22, y(xs - 22) - 4], [xs + 26, y(xs + 26) + 4], [xs + 22, y(xs + 22) + 14], [xs - 20, y(xs - 20) + 8]], "obj"),
          f.path(`M ${xs - 18} ${y(xs - 18) - 3} Q ${xs + 2} ${y(xs) - 22} ${xs + 22} ${y(xs + 22) + 2} Z`, "liq2"), f.dot(xs, y(xs) - 6, 3),
          f.circle(xf, y(xf), 7, "obj"), f.text(xf + 8, y(xf) - 15, FC(f, "dayanak", "pivot", "Drehpunkt"), { a: "start", size: 11, cls: "mut", halo: true }),
          f.arrow(xr - 6, y(xr) - 44, xr - 6, y(xr) - 8, "acc", 8), f.text(xr + 2, y(xr) - 48, "F_1 = ?", { a: "start", cls: "b", halo: true, size: 12 }),
          f.arrow(xf, y(xf) + 44, xf, y(xf) + 9, "acc", 8), f.text(xf + 8, y(xf) + 40, "F_2 = ?", { a: "start", cls: "b", halo: true, size: 12 }),
          f.text(xs, y(xs) - 34, FC(f, "toprak ", "soil ", "Erde ") + f.n(v.m) + " kg", { size: 12, halo: true }),
          f.dashed(xr - 6, y(xr) + 10, xr - 6, 182), f.dashed(xf, y(xf) + 46, xf, 182), f.dashed(xs, y(xs) + 14, xs, 182),
          f.dimH(xr - 6, xf, 182, "a = " + T46_m(f, v.a), true, true), f.dimH(xf, xs, 182, "b = " + T46_m(f, v.b), true, true));
        return s;
      },
      3: (v, f) => { // levye: taş dayanak, ucu kayanın kenarının altında; kayanın öbür kenarı yerde
        const s = f.svg(340, 266), K = 100, yz = 182, xt = 238, xf = xt - K * v.a, xh = xf - K * v.b, yb = yz - 16;
        s.add(f.ground(14, 326, yz), f.poly([[xt - 4, yb + 2], [322, yz], [318, yz - 62], [230, yz - 76]], "obj"), f.text(276, yz - 38, "M = " + f.n(v.M) + " kg", { size: 12, halo: true }),
          f.line(xh, yb, xt + 4, yb, "ln thick"), f.poly([[xf, yb + 3], [xf - 9, yz], [xf + 9, yz]], "obj"),
          f.arrow(xh + 6, yb - 46, xh + 6, yb - 5, "acc", 8), f.text(xh + 14, yb - 48, "F = ?", { a: "start", cls: "b", halo: true, size: 12 }),
          f.dashed(xh + 6, yb, xh + 6, yz + 58), f.dashed(xt, yb, xt, yz + 28), f.dashed(xf, yz, xf, yz + 58), f.dimH(xh + 6, xf, yz + 58, "b = " + T46_m(f, v.b), true, true), f.dimH(xf, xt, yz + 28, "a = " + T46_m(f, v.a), true, true));
        return s;
      },
      4: (v, f) => { // el arabası ters: yük tekerleğe doğru kaydırılacak (ok), eldeki kuvvet en çok F_m
        const s = f.svg(340, 220), K = 150, xw = 290, yz = 204, y0 = yz - 16, xe = xw - K * v.d2, xy = xw - K * v.d1;
        s.add(T46_araba(f, { K, xw, yz, dE: v.d2, dY: v.d1, yukEt: f.n(v.m) + " kg", yukCls: "liq3" }), f.arrow(xy + 4, y0 - 72, xy + 34, y0 - 72, "acc", 7), f.text(xy + 40, y0 - 72, "x = ?", { a: "start", cls: "b", halo: true, size: 12 }),
          T46_olcu(f, xy, xw, 82, "d_1 = " + T46_m(f, v.d1), y0 - 60), T46_olcu(f, xe, xw, 46, "d_2 = " + T46_m(f, v.d2), y0 - 28),
          f.text(14, 18, "F_m = " + f.n(v.Fm) + " N", { a: "start", size: 12, halo: true }));
        return s;
      },
      5: (v, f) => { // iki tekerlekli valiz: arka yüz yatayla 37°; kol arka yüzün uzantısında, el düşey yukarı çeker
        const s = f.svg(340, 236), K = 150, yz = 214, r = 9, x0 = 60, y0 = yz - r, co = 0.8, si = 0.6;
        const P2 = (a, b) => [x0 + K * (a * co - b * si), y0 - K * (a * si + b * co)];
        const A = P2(0, 0), B = P2(2 * v.c, 0), C = P2(2 * v.c, 2 * v.e), D = P2(0, 2 * v.e), H = P2(v.L, 0), G = P2(v.c, v.e);
        s.add(f.ground(14, 326, yz), f.poly([A, B, C, D], "liq3"), f.poly([A, B, C, D], "ln"), f.line(B[0], B[1], H[0], H[1], "ln thick"), f.circle(H[0], H[1], 5, "obj"),
          f.circle(x0, y0, r), f.dot(x0, y0, 2), f.text(x0 - 14, y0 - 2, "O", { a: "end", cls: "b", halo: true }), f.dot(G[0], G[1], 3.5), f.text(G[0] + 8, G[1] + 2, "G", { a: "start", cls: "b", halo: true, size: 11 }),
          f.path(`M ${x0 + 34} ${y0} A 34 34 0 0 0 ${(x0 + 34 * co).toFixed(1)} ${(y0 - 34 * si).toFixed(1)}`, "thin"), f.text(x0 + 46, y0 - 9, "37°", { a: "start", size: 11, halo: true }),
          f.arrow(H[0], H[1] - 6, H[0], H[1] - 46, "acc", 8), f.text(H[0] - 8, H[1] - 50, "F = ?", { a: "end", cls: "b", halo: true, size: 12 }),
          f.text(326, 120, "m = " + f.n(v.m) + " kg", { a: "end", size: 12, halo: true }), f.text(326, 142, "L = " + T46_m(f, v.L), { a: "end", size: 12, halo: true }),
          f.text(326, 164, "c = " + T46_m(f, v.c) + ", e = " + T46_m(f, v.e), { a: "end", size: 12, halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-el-arabasi-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-el-arabasi", outcome: "FİZ.12.1.2",
      type: "yazili",
      parts: [
        P("N", "F", 0, ["Arabayı dengede tutmak için kollara uygulanması gereken düşey kuvvet kaç N'dur?", "What vertical force must be applied to the handles to hold the barrow in balance, in N?", "Welche senkrechte Kraft in N muss an den Griffen wirken, damit die Karre im Gleichgewicht bleibt?"],
          ["Dönme ekseni tekerleğin mili (O). O'ya göre torklar dengede: F · d<sub>2</sub> = m·g·d<sub>1</sub> + M·g·d<sub>3</sub> ⇒ F · {d2} = {m}·10·{d1} + {M}·10·{d3} = {=10*m*d1} + {=10*M*d3} = {=10*(m*d1+M*d3)} N·m ⇒ F = {=10*(m*d1+M*d3)} / {d2} ≈ {F:1} N.",
            "The axis of rotation is the wheel axle (O). Torques about O balance: F · d<sub>2</sub> = m·g·d<sub>1</sub> + M·g·d<sub>3</sub> ⇒ F · {d2} = {m}·10·{d1} + {M}·10·{d3} = {=10*m*d1} + {=10*M*d3} = {=10*(m*d1+M*d3)} N·m ⇒ F = {=10*(m*d1+M*d3)} / {d2} ≈ {F:1} N.",
            "Drehachse ist die Radachse (O). Gleichgewicht der Drehmomente um O: F · d<sub>2</sub> = m·g·d<sub>1</sub> + M·g·d<sub>3</sub> ⇒ F · {d2} = {m}·10·{d1} + {M}·10·{d3} = {=10*m*d1} + {=10*M*d3} = {=10*(m*d1+M*d3)} N·m ⇒ F = {=10*(m*d1+M*d3)} / {d2} ≈ {F:1} N."]),
        P("N", "N", 0, ["Tekerleğe (zeminin tekerleğe uyguladığı tepki kuvveti) kaç N yük biner?", "What load, in N, rests on the wheel (the normal force from the ground on the wheel)?", "Welche Last in N trägt das Rad (Normalkraft des Bodens auf das Rad)?"],
          ["Düşey kuvvetler dengede: N + F = (m + M)·g ⇒ N = ({m} + {M}) · 10 − {F:1} = {=10*(m+M)} − {F:1} ≈ {N:1} N.",
            "Vertical forces balance: N + F = (m + M)·g ⇒ N = ({m} + {M}) · 10 − {F:1} = {=10*(m+M)} − {F:1} ≈ {N:1} N.",
            "Senkrechte Kräfte im Gleichgewicht: N + F = (m + M)·g ⇒ N = ({m} + {M}) · 10 − {F:1} = {=10*(m+M)} − {F:1} ≈ {N:1} N."]),
      ],
      scenarios: [
        { // k1: inşaatta yüklü el arabası (yük + arabanın kendi ağırlığı) — kola gereken kuvvet, tekerleğe binen yük
          vars: { m: { values: [40, 50, 60, 80] }, M: { values: [12, 15] }, d1: { values: [0.3, 0.4, 0.5] }, d3: { values: [0.5, 0.6] }, d2: { values: [1.2, 1.4, 1.5] },
            F: "10 * (m * d1 + M * d3) / d2", N: "10 * (m + M) - F" },
          figure: figs[1],
          text: X((w) => w("Bir inşaat işçisi, kütlesi M = {M} kg olan el arabasına m = {m} kg kum yüklemiş ve arabayı kollarından düşey yukarı kaldırarak dengede tutuyor. Yatay uzaklıklar tekerleğin milinden (O) ölçülmüştür: kumun ağırlık merkezi d<sub>1</sub> = {d1} m, arabanın kendi ağırlık merkezi (G) d<sub>3</sub> = {d3} m, işçinin elleri d<sub>2</sub> = {d2} m uzaktadır. " + T46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "A construction worker has loaded m = {m} kg of sand into a wheelbarrow of mass M = {M} kg and holds it in balance by lifting the handles vertically. Horizontal distances are measured from the wheel axle (O): the centre of mass of the sand is d<sub>1</sub> = {d1} m away, the barrow's own centre of mass (G) d<sub>3</sub> = {d3} m and the worker's hands d<sub>2</sub> = {d2} m. " + T46_g[1] + " Answer the questions below.",
            "Ein Bauarbeiter hat m = {m} kg Sand in eine Schubkarre der Masse M = {M} kg geladen und hält sie im Gleichgewicht, indem er die Griffe senkrecht anhebt. Waagerechte Abstände von der Radachse (O): Schwerpunkt des Sandes d<sub>1</sub> = {d1} m, Schwerpunkt der Karre selbst (G) d<sub>3</sub> = {d3} m, Hände des Arbeiters d<sub>2</sub> = {d2} m. " + T46_g[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: kürek — öndeki el dayanak: arkadaki elin bastırma kuvveti ve öndeki elin taşıdığı kuvvet
          vars: { m: { values: [3, 4, 5] }, a: { values: [0.4, 0.5, 0.6] }, b: { values: [0.6, 0.7, 0.8] }, F1: "10 * m * b / a", F2: "F1 + 10 * m" },
          figure: figs[2],
          text: X((w) => w("Bir bahçıvan kürekle m = {m} kg toprak kaldırıyor ve küreği yatay doğrultuda dengede tutuyor. Öndeki eli dayanak gibi davranıp sapı yukarı iterken, arkadaki eli sapın ucunu aşağı bastırıyor. Yatay uzaklıklar: iki el arası a = {a} m, öndeki elden toprağın ağırlık merkezine b = {b} m'dir. Küreğin kütlesini ihmal ediniz. " + T46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "A gardener lifts m = {m} kg of soil with a shovel and holds the shovel in balance. The front hand acts as a pivot and pushes the handle up, while the rear hand presses the end of the handle down. Horizontal distances: between the hands a = {a} m, from the front hand to the centre of mass of the soil b = {b} m. Neglect the mass of the shovel. " + T46_g[1] + " Answer the questions below.",
            "Ein Gärtner hebt mit einer Schaufel m = {m} kg Erde und hält die Schaufel im Gleichgewicht. Die vordere Hand wirkt als Drehpunkt und drückt den Stiel nach oben, die hintere Hand drückt das Stielende nach unten. Waagerechte Abstände: zwischen den Händen a = {a} m, von der vorderen Hand zum Schwerpunkt der Erde b = {b} m. Die Masse der Schaufel vernachlässigen. " + T46_g[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "F1", 0, ["Arkadaki elin sapa uyguladığı aşağı yönlü kuvvet (F<sub>1</sub>) kaç N'dur?", "What downward force (F<sub>1</sub>) does the rear hand exert on the handle, in N?", "Welche nach unten gerichtete Kraft (F<sub>1</sub>) übt die hintere Hand auf den Stiel aus, in N?"],
              ["Dayanak öndeki el. Torklar: F<sub>1</sub> · a = m·g·b ⇒ F<sub>1</sub> · {a} = {m} · 10 · {b} = {=10*m*b} N·m ⇒ F<sub>1</sub> = {=10*m*b} / {a} ≈ {F1:1} N.",
                "The pivot is the front hand. Torques: F<sub>1</sub> · a = m·g·b ⇒ F<sub>1</sub> · {a} = {m} · 10 · {b} = {=10*m*b} N·m ⇒ F<sub>1</sub> = {=10*m*b} / {a} ≈ {F1:1} N.",
                "Drehpunkt ist die vordere Hand. Drehmomente: F<sub>1</sub> · a = m·g·b ⇒ F<sub>1</sub> · {a} = {m} · 10 · {b} = {=10*m*b} N·m ⇒ F<sub>1</sub> = {=10*m*b} / {a} ≈ {F1:1} N."]),
            P("N", "F2", 0, ["Öndeki elin sapa uyguladığı yukarı yönlü kuvvet (F<sub>2</sub>) kaç N'dur?", "What upward force (F<sub>2</sub>) does the front hand exert on the handle, in N?", "Welche nach oben gerichtete Kraft (F<sub>2</sub>) übt die vordere Hand auf den Stiel aus, in N?"],
              ["Düşey denge: yukarı F<sub>2</sub>, aşağı F<sub>1</sub> ve toprağın ağırlığı. F<sub>2</sub> = F<sub>1</sub> + m·g = {F1:1} + {=10*m} ≈ {F2:1} N. (Öndeki el, toprağın ağırlığından daha büyük kuvvet taşır.)",
                "Vertical balance: F<sub>2</sub> up, F<sub>1</sub> and the soil's weight down. F<sub>2</sub> = F<sub>1</sub> + m·g = {F1:1} + {=10*m} ≈ {F2:1} N. (The front hand carries more than the weight of the soil.)",
                "Senkrechtes Gleichgewicht: F<sub>2</sub> nach oben, F<sub>1</sub> und das Gewicht der Erde nach unten. F<sub>2</sub> = F<sub>1</sub> + m·g = {F1:1} + {=10*m} ≈ {F2:1} N. (Die vordere Hand trägt mehr als das Gewicht der Erde.)"]),
          ],
        },
        { // k3: levye ile kayanın bir kenarını kaldırma — kayanın öbür kenarı yerde kalır: uçtaki kuvvet Mg/2, eldeki kuvvet
          vars: { M: { values: [80, 100, 120, 150] }, a: { values: [0.1, 0.15, 0.2] }, b: { values: [1.2, 1.5, 1.8] }, Fu: "10 * M / 2", F: "Fu * a / b" },
          figure: figs[3],
          text: X((w) => w("Bir bahçede kütlesi M = {M} kg olan türdeş, dikdörtgen biçimli bir kaya, levyeyle bir kenarından kaldırılmak isteniyor; kayanın öbür kenarı yerde kalıyor. Levyenin ucu kayanın kenarının altındadır; dayanak olarak kullanılan küçük taş uçtan a = {a} m, işçinin elleri dayanaktan b = {b} m uzaktadır (yatay uzaklıklar). Kaya ilk kalkma anında, levye yatay iken düşünülecektir; levyenin kütlesini ihmal ediniz. " + T46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a garden a uniform rectangular rock of mass M = {M} kg is to be lifted at one edge with a crowbar; the other edge stays on the ground. The tip of the bar is under the edge of the rock; the small stone used as a fulcrum is a = {a} m from the tip and the worker's hands are b = {b} m from the fulcrum (horizontal distances). Consider the moment the rock just starts to rise, with the bar horizontal; neglect the mass of the bar. " + T46_g[1] + " Answer the questions below.",
            "In einem Garten soll ein homogener, quaderförmiger Felsblock der Masse M = {M} kg mit einer Brechstange an einer Kante angehoben werden; die andere Kante bleibt auf dem Boden. Die Spitze der Stange liegt unter der Kante des Blocks; der kleine Stein als Drehpunkt ist a = {a} m von der Spitze entfernt, die Hände des Arbeiters b = {b} m vom Drehpunkt (waagerechte Abstände). Betrachtet wird der Moment, in dem sich der Block gerade hebt, bei waagerechter Stange; die Masse der Stange vernachlässigen. " + T46_g[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "Fu", 0, ["Levyenin ucu kayaya en az kaç N'luk kuvvet uygulamalıdır?", "At least what force, in N, must the tip of the bar exert on the rock?", "Welche Kraft in N muss die Spitze der Stange mindestens auf den Block ausüben?"],
              ["Kaya yerde kalan kenarı çevresinde döner. Ağırlık merkezi tam ortada olduğundan ağırlığın kolu kaldırılan kenarınkinin yarısıdır: F<sub>uç</sub> · s = M·g · s/2 ⇒ F<sub>uç</sub> = M·g / 2 = {=10*M} / 2 = {Fu} N.",
                "The rock turns about the edge that stays on the ground. Its centre of mass is in the middle, so the weight's lever arm is half that of the lifted edge: F<sub>tip</sub> · s = M·g · s/2 ⇒ F<sub>tip</sub> = M·g / 2 = {=10*M} / 2 = {Fu} N.",
                "Der Block dreht sich um die Kante am Boden. Sein Schwerpunkt liegt in der Mitte, also ist der Hebelarm des Gewichts halb so groß wie der der angehobenen Kante: F<sub>Spitze</sub> · s = M·g · s/2 ⇒ F<sub>Spitze</sub> = M·g / 2 = {=10*M} / 2 = {Fu} N."]),
            P("N", "F", 1, ["İşçi levyenin ucuna en az kaç N'luk düşey kuvvet uygulamalıdır?", "At least what vertical force, in N, must the worker apply to the end of the bar?", "Welche senkrechte Kraft in N muss der Arbeiter mindestens am Ende der Stange aufbringen?"],
              ["Kaya da levyenin ucuna {Fu} N'luk kuvvetle bastırır (etki–tepki). Dayanağa göre torklar: F · b = F<sub>uç</sub> · a ⇒ F = {Fu} · {a} / {b} ≈ {F:1} N.",
                "The rock presses on the tip of the bar with {Fu} N (action–reaction). Torques about the fulcrum: F · b = F<sub>tip</sub> · a ⇒ F = {Fu} · {a} / {b} ≈ {F:1} N.",
                "Der Block drückt mit {Fu} N auf die Spitze der Stange (actio = reactio). Drehmomente um den Drehpunkt: F · b = F<sub>Spitze</sub> · a ⇒ F = {Fu} · {a} / {b} ≈ {F:1} N."]),
          ],
        },
        { // k4: ters — el arabası: işçinin kaldırabileceği en büyük kuvvet için yük tekerleğe ne kadar yaklaştırılmalı
          vars: { m: { values: [50, 60, 70] }, d1: { values: [0.5, 0.6] }, d2: { values: [1.2, 1.5] }, Fm: { values: [150, 180, 200] },
            F: "10 * m * d1 / d2", dn: "Fm * d2 / (10 * m)", x: "(d1 - dn) * 100" },
          where: ["F > Fm + 20"],
          figure: figs[4],
          text: X((w) => w("Bir el arabasında m = {m} kg'lık çimento torbası taşınıyor. Torbanın ağırlık merkezi tekerleğin milinden yatayda d<sub>1</sub> = {d1} m, kollardaki eller ise d<sub>2</sub> = {d2} m uzaktadır. Arabanın kütlesini ihmal ediniz. Arabayı süren kişi kollara en fazla F<sub>m</sub> = {Fm} N'luk düşey kuvvet uygulayabiliyor. " + T46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "A wheelbarrow carries a bag of cement of mass m = {m} kg. Horizontally, the bag's centre of mass is d<sub>1</sub> = {d1} m and the hands on the handles are d<sub>2</sub> = {d2} m from the wheel axle. Neglect the mass of the barrow. The person pushing it can apply at most F<sub>m</sub> = {Fm} N of vertical force to the handles. " + T46_g[1] + " Answer the questions below.",
            "In einer Schubkarre wird ein Zementsack der Masse m = {m} kg transportiert. Waagerecht ist der Schwerpunkt des Sacks d<sub>1</sub> = {d1} m und sind die Hände an den Griffen d<sub>2</sub> = {d2} m von der Radachse entfernt. Die Masse der Karre vernachlässigen. Die schiebende Person kann höchstens F<sub>m</sub> = {Fm} N senkrechte Kraft an den Griffen aufbringen. " + T46_g[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "F", 0, ["Torba bu konumdayken arabayı dengede tutmak için kollara kaç N'luk düşey kuvvet gerekir?", "With the bag in this position, what vertical force on the handles is needed to hold the barrow in balance, in N?", "Welche senkrechte Kraft in N ist bei dieser Lage des Sacks an den Griffen nötig, um die Karre im Gleichgewicht zu halten?"],
              ["Mile (O) göre torklar: F · d<sub>2</sub> = m·g·d<sub>1</sub> ⇒ F = {m} · 10 · {d1} / {d2} = {=10*m*d1} / {d2} ≈ {F:1} N. Bu, F<sub>m</sub> = {Fm} N'dan büyüktür; kişi arabayı kaldıramaz.",
                "Torques about the axle (O): F · d<sub>2</sub> = m·g·d<sub>1</sub> ⇒ F = {m} · 10 · {d1} / {d2} = {=10*m*d1} / {d2} ≈ {F:1} N. This is more than F<sub>m</sub> = {Fm} N; the person cannot lift the barrow.",
                "Drehmomente um die Achse (O): F · d<sub>2</sub> = m·g·d<sub>1</sub> ⇒ F = {m} · 10 · {d1} / {d2} = {=10*m*d1} / {d2} ≈ {F:1} N. Das ist mehr als F<sub>m</sub> = {Fm} N; die Person kann die Karre nicht anheben."]),
            P("cm", "x", 1, ["Kişinin arabayı kaldırabilmesi için torba tekerleğe doğru en az kaç cm kaydırılmalıdır?", "At least how many cm must the bag be moved toward the wheel for the person to be able to lift the barrow?", "Um wie viele cm muss der Sack mindestens zum Rad hin verschoben werden, damit die Person die Karre anheben kann?"],
              ["F = F<sub>m</sub> olacak yeni uzaklık d: F<sub>m</sub> · d<sub>2</sub> = m·g·d ⇒ d = {Fm} · {d2} / {=10*m} = {dn:3} m. Kaydırma: x = d<sub>1</sub> − d = {d1} − {dn:3} = {=d1-dn:3} m ≈ {x:1} cm.",
                "New distance d for which F = F<sub>m</sub>: F<sub>m</sub> · d<sub>2</sub> = m·g·d ⇒ d = {Fm} · {d2} / {=10*m} = {dn:3} m. Shift: x = d<sub>1</sub> − d = {d1} − {dn:3} = {=d1-dn:3} m ≈ {x:1} cm.",
                "Neuer Abstand d mit F = F<sub>m</sub>: F<sub>m</sub> · d<sub>2</sub> = m·g·d ⇒ d = {Fm} · {d2} / {=10*m} = {dn:3} m. Verschiebung: x = d<sub>1</sub> − d = {d1} − {dn:3} = {=d1-dn:3} m ≈ {x:1} cm."]),
          ],
        },
        { // k5: eğik tutulan iki tekerlekli valiz — ağırlık merkezi arka yüzden e kadar yukarıda: kola düşey kuvvet, tekerleklere binen yük
          vars: { m: { values: [15, 20, 24] }, c: { values: [0.3, 0.35] }, e: { values: [0.1, 0.12] }, L: { values: [0.9, 1] },
            dG: "c * 0.8 - e * 0.6", dH: "L * 0.8", F: "10 * m * dG / dH", N: "10 * m - F" },
          figure: figs[5],
          text: X((w) => w("Kütlesi m = {m} kg olan iki tekerlekli bir valiz, arka yüzü yatayla 37° açı yapacak biçimde eğik tutularak çekiliyor. Tekerleklerin mili (O) arka yüzün alt kenarındadır. Valizin ağırlık merkezi (G), arka yüz boyunca O'dan c = {c} m ötede ve arka yüzden e = {e} m içeridedir (yukarıda). Çekme kolu arka yüzün uzantısındadır; el, O'dan arka yüz boyunca L = {L} m uzakta kolu düşey yukarı kuvvetle tutuyor. (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s² alınız.) Aşağıdaki soruları cevaplayınız.",
            "A two-wheeled suitcase of mass m = {m} kg is pulled while tilted so that its back face makes 37° with the horizontal. The wheel axle (O) is at the lower edge of the back face. The suitcase's centre of mass (G) lies c = {c} m from O along the back face and e = {e} m inside the case from the back face (above it). The pulling handle is an extension of the back face; the hand holds it L = {L} m from O along the back face with a vertical upward force. (Take sin 37° = 0.6, cos 37° = 0.8 and g = 10 m/s².) Answer the questions below.",
            "Ein zweirädriger Koffer der Masse m = {m} kg wird so geneigt gezogen, dass seine Rückseite mit der Waagerechten 37° einschließt. Die Radachse (O) liegt an der Unterkante der Rückseite. Der Schwerpunkt (G) liegt c = {c} m von O entlang der Rückseite und e = {e} m von der Rückseite ins Kofferinnere (darüber). Der Zuggriff verlängert die Rückseite; die Hand hält ihn L = {L} m von O entlang der Rückseite mit einer senkrecht nach oben gerichteten Kraft. (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s² verwenden.) Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "F", 1, ["Valizi bu konumda tutmak için kola uygulanan düşey kuvvet kaç N'dur?", "What vertical force on the handle holds the suitcase in this position, in N?", "Welche senkrechte Kraft in N am Griff hält den Koffer in dieser Lage?"],
              ["O'ya göre yatay kollar: ağırlık için d<sub>G</sub> = c·cos 37° − e·sin 37° = {c}·0,8 − {e}·0,6 = {dG:3} m; el için d<sub>F</sub> = L·cos 37° = {L}·0,8 = {dH:2} m. Torklar: F · d<sub>F</sub> = m·g·d<sub>G</sub> ⇒ F = {=10*m} · {dG:3} / {dH:2} ≈ {F:1} N.",
                "Horizontal lever arms about O: for the weight d<sub>G</sub> = c·cos 37° − e·sin 37° = {c}·0.8 − {e}·0.6 = {dG:3} m; for the hand d<sub>F</sub> = L·cos 37° = {L}·0.8 = {dH:2} m. Torques: F · d<sub>F</sub> = m·g·d<sub>G</sub> ⇒ F = {=10*m} · {dG:3} / {dH:2} ≈ {F:1} N.",
                "Waagerechte Hebelarme um O: für das Gewicht d<sub>G</sub> = c·cos 37° − e·sin 37° = {c}·0,8 − {e}·0,6 = {dG:3} m; für die Hand d<sub>F</sub> = L·cos 37° = {L}·0,8 = {dH:2} m. Drehmomente: F · d<sub>F</sub> = m·g·d<sub>G</sub> ⇒ F = {=10*m} · {dG:3} / {dH:2} ≈ {F:1} N."]),
            P("N", "N", 1, ["Tekerleklere (zeminin uyguladığı düşey tepki kuvveti olarak) kaç N yük biner?", "What load, in N, rests on the wheels (as the vertical normal force from the ground)?", "Welche Last in N tragen die Räder (als senkrechte Normalkraft des Bodens)?"],
              ["Düşey kuvvetler dengede: N + F = m·g ⇒ N = {=10*m} − {F:1} ≈ {N:1} N.",
                "Vertical forces balance: N + F = m·g ⇒ N = {=10*m} − {F:1} ≈ {N:1} N.",
                "Senkrechte Kräfte im Gleichgewicht: N + F = m·g ⇒ N = {=10*m} − {F:1} ≈ {N:1} N."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-tork-donme-kinetik-acik: dönen cisimlerin dönme kinetik enerjisi E = ½·I·ω² (devir/dk → ω; π = 3) ----------
  { // aile tork-donme-kinetik (ω = 2π·n/60 = n/10 rad/s, π = 3; disk I = ½MR², halka I = MR², uçtan dönen çubuk/kanat I = ⅓mL²)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const T46_pi = ["(π = 3 alınız.)", "(Take π = 3.)", "(π = 3 verwenden.)"];
    const T46_dk = (f) => FC(f, "devir/dk", "rpm", "U/min");
    // T46_don: (x, y) merkezli R yarıçaplı, saat yönünün tersine dönmeyi gösteren çeyrek yay + ok ucu (viewBox içinde kalır)
    const T46_don = (f, x, y, R) => f.path(`M ${(x + R).toFixed(1)} ${y} A ${R} ${R} 0 0 0 ${x} ${(y - R).toFixed(1)}`, "thin") + f.arrow(x + 4, y - R, x - 3, y - R, "ln", 6);
    const T46_b = (f, x, y0, satir) => satir.map((t, i) => f.text(x, y0 + 22 * i, t, { a: "start", size: 12, halo: true })).join("");
    const figs = {
      1: (v, f) => { // vakum gövdeli volan (önden): disk yarıçapı ölçekli
        const s = f.svg(340, 220), cx = 110, cy = 110, R = 150 * v.R;
        s.add(f.rect(cx - 96, cy - 96, 192, 192, "ln", 18), f.text(cx - 88, cy - 82, FC(f, "vakum gövde", "vacuum housing", "Vakuumgehäuse"), { a: "start", size: 10, cls: "mut" }),
          f.circle(cx, cy, R, "obj"), f.circle(cx, cy, 8, "thead"), f.circle(cx, cy, 8, "ln"), f.line(cx, cy, cx + R * 0.71, cy + R * 0.71, "thin"),
          f.text(cx + R * 0.36 + 8, cy + R * 0.36 - 6, "R", { size: 12, halo: true }), T46_don(f, cx, cy, R + 9),
          T46_b(f, 222, 50, ["M = " + f.n(v.M) + " kg", "R = " + f.n(v.R) + " m", "n_1 = " + f.n(v.n1) + " " + T46_dk(f), "n_2 = " + f.n(v.n2) + " " + T46_dk(f)]));
        return s;
      },
      2: (v, f) => { // çamaşır makinesi kazanı (önden): ince halka, çamaşırlar duvarda
        const s = f.svg(340, 220), cx = 106, cy = 116, R = 260 * v.R;
        s.add(f.rect(cx - 92, 12, 184, 198, "obj", 8), f.line(cx - 92, 34, cx + 92, 34, "thin"), f.circle(cx + 70, 23, 5, "ln"),
          f.circle(cx, cy, R + 5, "ln"), f.circle(cx, cy, R, "thead"), f.circle(cx, cy, R, "ln"), f.dot(cx, cy, 3));
        for (const a of [30, 140, 250]) s.add(f.circle(cx + (R - 8) * Math.cos(a * Math.PI / 180), cy + (R - 8) * Math.sin(a * Math.PI / 180), 7, "obj"));
        s.add(f.line(cx, cy, cx - R, cy, "thin"), f.text(cx - R / 2, cy - 9, "R", { size: 12, halo: true }), T46_don(f, cx, cy, R + 14),
          T46_b(f, 214, 60, ["M = " + f.n(v.M) + " kg", "R = " + f.n(v.R) + " m", "n = " + f.n(v.n) + " " + T46_dk(f), "Δt = " + f.n(v.t) + " s"]));
        return s;
      },
      3: (v, f) => { // tekmeli çömlekçi çarkı (yandan): altta ağır tekme diski (ölçekli), üstte çark başı
        const s = f.svg(340, 220), cx = 142, R = 200 * v.R, yd = 170;
        s.add(f.ground(14, 326, 200), f.line(cx, 60, cx, 200, "ln thick"), f.rect(cx - 34, 52, 68, 8, "obj", 2), f.path(`M ${cx - 14} 52 Q ${cx} 30 ${cx + 14} 52`, "liq2"),
          f.rect(cx - R, yd - 9, 2 * R, 18, "obj", 3), f.line(cx - R, yd, cx + R, yd, "thin"),
          f.dimH(cx, cx + R, yd - 24, "R = " + f.n(v.R) + " m", false, true), f.dashed(cx + R, yd - 10, cx + R, yd - 24),
          f.arrow(cx - R - 30, yd - 22, cx - R - 4, yd - 8, "acc", 7), f.text(cx - R - 30, yd - 32, FC(f, "tekme", "kick", "Tritt"), { size: 11, cls: "mut", halo: true }),
          T46_b(f, 236, 60, ["M = " + f.n(v.M) + " kg", "W = " + f.n(v.W) + " J"]));
        return s;
      },
      4: (v, f) => { // döner kapı (üstten): dört kanat, yarıçap L ölçekli
        const s = f.svg(340, 236), cx = 118, cy = 118, R = 70 * v.L;
        s.add(f.path(`M ${(cx - R - 6).toFixed(1)} ${cy - 20} A ${R + 6} ${R + 6} 0 0 1 ${(cx - 20).toFixed(1)} ${(cy - R - 4).toFixed(1)}`, "ln thick"),
          f.path(`M ${(cx + R + 6).toFixed(1)} ${cy + 20} A ${R + 6} ${R + 6} 0 0 1 ${(cx + 20).toFixed(1)} ${(cy + R + 4).toFixed(1)}`, "ln thick"), f.dot(cx, cy, 4));
        for (const a of [20, 110, 200, 290]) s.add(f.line(cx, cy, cx + R * Math.cos(a * Math.PI / 180), cy + R * Math.sin(a * Math.PI / 180), "ln thick"));
        s.add(f.text(cx + R * 0.5 * Math.cos(20 * Math.PI / 180), cy + R * 0.5 * Math.sin(20 * Math.PI / 180) + 12, "L", { size: 12, halo: true }), T46_don(f, cx, cy, 24),
          T46_b(f, 222, 60, [FC(f, "kanat: m = ", "wing: m = ", "Flügel: m = ") + f.n(v.m) + " kg", "L = " + f.n(v.L) + " m", "T = " + f.n(v.T) + " s"]));
        return s;
      },
      5: (v, f) => { // helikopter (üstten): Nb kanat, kanat boyu L ölçekli (1 m = 24 px)
        const s = f.svg(340, 236), cx = 120, cy = 118, R = 24 * v.L;
        s.add(f.path(`M ${cx - 16} ${cy} Q ${cx - 16} ${cy - 22} ${cx + 8} ${cy - 20} L ${cx + 18} ${cy - 8} L ${cx + 70} ${cy - 4} L ${cx + 70} ${cy + 4} L ${cx + 18} ${cy + 8} L ${cx + 8} ${cy + 20} Q ${cx - 16} ${cy + 22} ${cx - 16} ${cy} Z`, "obj"));
        for (let i = 0; i < v.Nb; i++) { const a = (35 + 360 * i / v.Nb) * Math.PI / 180; s.add(f.line(cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), "ln thick")); }
        s.add(f.circle(cx, cy, 5, "thead"), f.circle(cx, cy, 5, "ln"), T46_don(f, cx, cy, 30),
          f.text(cx + R * 0.55 * Math.cos(35 * Math.PI / 180) + 10, cy + R * 0.55 * Math.sin(35 * Math.PI / 180) - 2, "L", { size: 12, halo: true }),
          T46_b(f, 240, 50, [FC(f, "kanat: ", "blades: ", "Blätter: ") + v.Nb, "m_k = " + f.n(v.mb) + " kg", "L = " + f.n(v.L) + " m", "n = " + f.n(v.n) + " " + T46_dk(f), "M = " + f.n(v.Mh) + " kg"]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-donme-kinetik-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-donme-kinetik", outcome: "FİZ.12.1.5",
      type: "yazili",
      parts: [
        P("MJ", "E1", 2, ["Volan n<sub>1</sub> devirle dönerken depoladığı dönme kinetik enerjisi kaç MJ'dir?", "How much rotational kinetic energy, in MJ, does the flywheel store while turning at n<sub>1</sub>?", "Wie viel Rotationsenergie in MJ speichert das Schwungrad bei der Drehzahl n<sub>1</sub>?"],
          ["Eylemsizlik momenti: I = ½·M·R² = ½ · {M} · {R}² = {I:3} kg·m². Açısal hız: ω<sub>1</sub> = 2π·n<sub>1</sub> / 60 = 2·3·{n1} / 60 = {w1} rad/s. E<sub>1</sub> = ½·I·ω<sub>1</sub>² = ½ · {I:3} · {w1}² = {=E1*1e6:0} J ≈ {E1:2} MJ.",
            "Moment of inertia: I = ½·M·R² = ½ · {M} · {R}² = {I:3} kg·m². Angular speed: ω<sub>1</sub> = 2π·n<sub>1</sub> / 60 = 2·3·{n1} / 60 = {w1} rad/s. E<sub>1</sub> = ½·I·ω<sub>1</sub>² = ½ · {I:3} · {w1}² = {=E1*1e6:0} J ≈ {E1:2} MJ.",
            "Trägheitsmoment: I = ½·M·R² = ½ · {M} · {R}² = {I:3} kg·m². Winkelgeschwindigkeit: ω<sub>1</sub> = 2π·n<sub>1</sub> / 60 = 2·3·{n1} / 60 = {w1} rad/s. E<sub>1</sub> = ½·I·ω<sub>1</sub>² = ½ · {I:3} · {w1}² = {=E1*1e6:0} J ≈ {E1:2} MJ."]),
        P("MJ", "dE", 2, ["Volan n<sub>1</sub>'den n<sub>2</sub> devre yavaşlarken şebekeye kaç MJ enerji verir? (Kayıpları ihmal ediniz.)", "How much energy, in MJ, does the flywheel deliver to the grid as it slows from n<sub>1</sub> to n<sub>2</sub>? (Neglect losses.)", "Wie viel Energie in MJ gibt das Schwungrad an das Netz ab, wenn es von n<sub>1</sub> auf n<sub>2</sub> abgebremst wird? (Verluste vernachlässigen.)"],
          ["ω<sub>2</sub> = 2·3·{n2} / 60 = {w2} rad/s; E<sub>2</sub> = ½ · {I:3} · {w2}² = {=E2*1e6:0} J ≈ {E2:2} MJ. Verilen enerji = E<sub>1</sub> − E<sub>2</sub> = {E1:2} − {E2:2} ≈ {dE:2} MJ.",
            "ω<sub>2</sub> = 2·3·{n2} / 60 = {w2} rad/s; E<sub>2</sub> = ½ · {I:3} · {w2}² = {=E2*1e6:0} J ≈ {E2:2} MJ. Energy delivered = E<sub>1</sub> − E<sub>2</sub> = {E1:2} − {E2:2} ≈ {dE:2} MJ.",
            "ω<sub>2</sub> = 2·3·{n2} / 60 = {w2} rad/s; E<sub>2</sub> = ½ · {I:3} · {w2}² = {=E2*1e6:0} J ≈ {E2:2} MJ. Abgegebene Energie = E<sub>1</sub> − E<sub>2</sub> = {E1:2} − {E2:2} ≈ {dE:2} MJ."]),
      ],
      scenarios: [
        { // k1: enerji depolayan volan (disk) — n₁'deki enerji, n₂'ye yavaşlarken verilen enerji
          vars: { M: { values: [100, 150, 200] }, R: { values: [0.3, 0.4, 0.5] }, n1: { values: [6000, 9000, 12000] }, n2: { values: [3000, 4500, 6000] },
            I: "M * R * R / 2", w1: "n1 / 10", w2: "n2 / 10", E1: "I * w1 * w1 / 2 / 1e6", E2: "I * w2 * w2 / 2 / 1e6", dE: "E1 - E2" },
          where: ["n2 < n1", "n1 * R <= 4500"],
          figure: figs[1],
          text: X((w) => w("Bir enerji depolama tesisinde, vakum gövde içindeki türdeş disk biçimli çelik bir volanın kütlesi M = {M} kg, yarıçapı R = {R} m'dir (disk için I = ½·M·R²). Gece ucuz elektrikle volan dakikada n<sub>1</sub> = {n1} devire çıkarılıyor; gündüz şebekeye enerji verirken dakikada n<sub>2</sub> = {n2} devre kadar yavaşlıyor. " + T46_pi[0] + " Aşağıdaki soruları cevaplayınız.",
            "In an energy-storage plant a uniform disc-shaped steel flywheel inside a vacuum housing has mass M = {M} kg and radius R = {R} m (for a disc I = ½·M·R²). At night, cheap electricity spins it up to n<sub>1</sub> = {n1} revolutions per minute; during the day, while feeding energy to the grid, it slows down to n<sub>2</sub> = {n2} revolutions per minute. " + T46_pi[1] + " Answer the questions below.",
            "In einer Energiespeicheranlage hat ein homogenes, scheibenförmiges Stahlschwungrad in einem Vakuumgehäuse die Masse M = {M} kg und den Radius R = {R} m (für eine Scheibe I = ½·M·R²). Nachts wird es mit billigem Strom auf n<sub>1</sub> = {n1} Umdrehungen pro Minute gebracht; tagsüber gibt es Energie ans Netz ab und wird dabei auf n<sub>2</sub> = {n2} Umdrehungen pro Minute langsamer. " + T46_pi[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: çamaşır makinesi kazanı (ince halka) — sıkmadaki enerji, frenle durdurmada ortalama güç
          vars: { M: { values: [8, 10, 12] }, R: { values: [0.24, 0.25, 0.26] }, n: { values: [800, 1000, 1200, 1400] }, t: { values: [10, 15, 20] },
            I: "M * R * R", w: "n / 10", E: "I * w * w / 2", Pw: "E / t" },
          figure: figs[2],
          text: X((w) => w("Bir çamaşır makinesinde ıslak çamaşırlar sıkma sırasında kazanın iç duvarına yapışır; kazan ile çamaşırlar birlikte yarıçapı R = {R} m, toplam kütlesi M = {M} kg olan ince bir halka gibi düşünülebilir (I = M·R²). Kazan dakikada n = {n} devirle dönüyor. Program bitince fren kazanı Δt = {t} s'de durduruyor. " + T46_pi[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a washing machine the wet laundry is pressed against the inner wall of the drum during spinning; drum and laundry together can be treated as a thin ring of radius R = {R} m and total mass M = {M} kg (I = M·R²). The drum turns at n = {n} revolutions per minute. When the programme ends, the brake stops the drum in Δt = {t} s. " + T46_pi[1] + " Answer the questions below.",
            "In einer Waschmaschine liegt die nasse Wäsche beim Schleudern an der Trommelwand; Trommel und Wäsche lassen sich zusammen als dünner Ring mit dem Radius R = {R} m und der Gesamtmasse M = {M} kg betrachten (I = M·R²). Die Trommel dreht sich mit n = {n} Umdrehungen pro Minute. Am Programmende bremst die Bremse die Trommel in Δt = {t} s ab. " + T46_pi[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("J", "E", 0, ["Sıkma sırasında kazanın dönme kinetik enerjisi kaç J'dür?", "What is the rotational kinetic energy of the drum during spinning, in J?", "Wie groß ist die Rotationsenergie der Trommel beim Schleudern in J?"],
              ["I = M·R² = {M} · {R}² = {I:4} kg·m². ω = 2π·n / 60 = 2·3·{n} / 60 = {w} rad/s. E = ½·I·ω² = ½ · {I:4} · {w}² ≈ {E:1} J.",
                "I = M·R² = {M} · {R}² = {I:4} kg·m². ω = 2π·n / 60 = 2·3·{n} / 60 = {w} rad/s. E = ½·I·ω² = ½ · {I:4} · {w}² ≈ {E:1} J.",
                "I = M·R² = {M} · {R}² = {I:4} kg·m². ω = 2π·n / 60 = 2·3·{n} / 60 = {w} rad/s. E = ½·I·ω² = ½ · {I:4} · {w}² ≈ {E:1} J."]),
            P("W", "Pw", 1, ["Frenin durdurma süresince harcadığı ortalama güç kaç W'tır?", "What is the average power dissipated by the brake while stopping the drum, in W?", "Welche mittlere Leistung in W setzt die Bremse beim Abbremsen um?"],
              ["Durdurmak için fren, kinetik enerjinin tamamı kadar iş yapar: W = E = {E:1} J. Ortalama güç: P = W / Δt = {E:1} / {t} ≈ {Pw:1} W.",
                "To stop the drum the brake does work equal to all the kinetic energy: W = E = {E:1} J. Average power: P = W / Δt = {E:1} / {t} ≈ {Pw:1} W.",
                "Zum Anhalten verrichtet die Bremse Arbeit gleich der gesamten Rotationsenergie: W = E = {E:1} J. Mittlere Leistung: P = W / Δt = {E:1} / {t} ≈ {Pw:1} W."]),
          ],
        },
        { // k3: ters — tekmeli çömlekçi çarkı: tekmelerle yapılan işten ω ve devir/dk
          vars: { M: { values: [40, 50, 60] }, R: { values: [0.35, 0.4, 0.45] }, W: { values: [200, 300, 400] }, I: "M * R * R / 2", w: "sqrt(2 * W / I)", n: "w * 10" },
          where: ["n >= 60", "n <= 250"],
          figure: figs[3],
          text: X((w) => w("Bir çömlekçi, tekmeli çarkının alttaki ağır tekme diskini ayağıyla iterek döndürüyor. Tekme diski kütlesi M = {M} kg, yarıçapı R = {R} m olan türdeş bir disktir (I = ½·M·R²; çark başının ve milin eylemsizliğini ihmal ediniz). Durgun hâldeki çarka tekmelerle toplam W = {W} J iş yapılıyor; sürtünmeyi ihmal ediniz. " + T46_pi[0] + " Aşağıdaki soruları cevaplayınız.",
            "A potter turns a kick wheel by pushing its heavy lower kick disc with one foot. The kick disc is a uniform disc of mass M = {M} kg and radius R = {R} m (I = ½·M·R²; neglect the inertia of the wheel head and the shaft). Starting from rest, the kicks do a total work of W = {W} J on the wheel; neglect friction. " + T46_pi[1] + " Answer the questions below.",
            "Ein Töpfer dreht eine Tretscheibe, indem er die schwere untere Schwungscheibe mit dem Fuß anstößt. Die Schwungscheibe ist eine homogene Scheibe der Masse M = {M} kg mit dem Radius R = {R} m (I = ½·M·R²; Trägheit von Scheibenkopf und Welle vernachlässigen). Aus der Ruhe verrichten die Tritte insgesamt die Arbeit W = {W} J; Reibung vernachlässigen. " + T46_pi[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("rad/s", "w", 2, ["Çarkın ulaştığı açısal hız kaç rad/s'dir?", "What angular speed, in rad/s, does the wheel reach?", "Welche Winkelgeschwindigkeit in rad/s erreicht die Scheibe?"],
              ["I = ½·M·R² = ½ · {M} · {R}² = {I:4} kg·m². İş–enerji: W = ½·I·ω² ⇒ ω = √(2W / I) = √(2 · {W} / {I:4}) = √{=2*W/I:3} ≈ {w:2} rad/s.",
                "I = ½·M·R² = ½ · {M} · {R}² = {I:4} kg·m². Work–energy: W = ½·I·ω² ⇒ ω = √(2W / I) = √(2 · {W} / {I:4}) = √{=2*W/I:3} ≈ {w:2} rad/s.",
                "I = ½·M·R² = ½ · {M} · {R}² = {I:4} kg·m². Arbeit–Energie: W = ½·I·ω² ⇒ ω = √(2W / I) = √(2 · {W} / {I:4}) = √{=2*W/I:3} ≈ {w:2} rad/s."]),
            P(L3("devir/dk", "rpm", "U/min"), "n", 0, ["Çark dakikada kaç devir yapar?", "How many revolutions per minute does the wheel make?", "Wie viele Umdrehungen pro Minute macht die Scheibe?"],
              ["n = ω · 60 / (2π) = {w:2} · 60 / 6 = {w:2} · 10 ≈ {n:0} devir/dk.",
                "n = ω · 60 / (2π) = {w:2} · 60 / 6 = {w:2} · 10 ≈ {n:0} rpm.",
                "n = ω · 60 / (2π) = {w:2} · 60 / 6 = {w:2} · 10 ≈ {n:0} U/min."]),
          ],
        },
        { // k4: döner kapı (dört kanat, kenarından dönen levha) — kinetik enerji; dönüşü iki kat hızlandırmak için gereken iş
          vars: { m: { values: [40, 50, 60] }, L: { values: [1, 1.2, 1.5] }, T: { values: [6, 8, 10, 12] }, I: "4 * m * L * L / 3", w: "6 / T", E: "I * w * w / 2", Wk: "3 * E" },
          figure: figs[4],
          text: X((w) => w("Bir alışveriş merkezinin döner kapısı, ortadaki düşey eksen çevresinde dönen dört özdeş cam kanattan oluşuyor. Her kanat kütlesi m = {m} kg, genişliği L = {L} m olan, kenarından dönen türdeş bir levhadır (bir kanat için I = ⅓·m·L²). Kapı bir tam turunu T = {T} s'de tamamlıyor. Sürtünmeyi ihmal ediniz. " + T46_pi[0] + " Aşağıdaki soruları cevaplayınız.",
            "The revolving door of a shopping centre consists of four identical glass wings turning about a central vertical axis. Each wing is a uniform panel of mass m = {m} kg and width L = {L} m rotating about its edge (for one wing I = ⅓·m·L²). The door completes one full turn in T = {T} s. Neglect friction. " + T46_pi[1] + " Answer the questions below.",
            "Die Drehtür eines Einkaufszentrums besteht aus vier gleichen Glasflügeln, die sich um eine mittlere senkrechte Achse drehen. Jeder Flügel ist eine homogene Platte der Masse m = {m} kg und der Breite L = {L} m, die sich um ihre Kante dreht (für einen Flügel I = ⅓·m·L²). Die Tür macht eine volle Umdrehung in T = {T} s. Reibung vernachlässigen. " + T46_pi[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("J", "E", 1, ["Kapının dönme kinetik enerjisi kaç J'dür?", "What is the rotational kinetic energy of the door, in J?", "Wie groß ist die Rotationsenergie der Tür in J?"],
              ["I = 4 · ⅓·m·L² = 4 · {m} · {L}² / 3 = {I:2} kg·m². ω = 2π / T = 6 / {T} = {w:3} rad/s. E = ½·I·ω² = ½ · {I:2} · {w:3}² ≈ {E:1} J.",
                "I = 4 · ⅓·m·L² = 4 · {m} · {L}² / 3 = {I:2} kg·m². ω = 2π / T = 6 / {T} = {w:3} rad/s. E = ½·I·ω² = ½ · {I:2} · {w:3}² ≈ {E:1} J.",
                "I = 4 · ⅓·m·L² = 4 · {m} · {L}² / 3 = {I:2} kg·m². ω = 2π / T = 6 / {T} = {w:3} rad/s. E = ½·I·ω² = ½ · {I:2} · {w:3}² ≈ {E:1} J."]),
            P("J", "Wk", 1, ["Bir kişi kapıyı iterek bir turunu T/2 sürede tamamlayacak kadar hızlandırıyor. Kişinin kapıya yaptığı iş kaç J'dür?", "A person pushes the door until it completes one turn in T/2. How much work, in J, does the person do on the door?", "Eine Person schiebt die Tür, bis sie eine Umdrehung in T/2 schafft. Wie viel Arbeit in J verrichtet die Person an der Tür?"],
              ["Süre yarıya inince ω iki katına çıkar: ω' = 2ω = {=2*w:3} rad/s ve E' = ½·I·(2ω)² = 4E = {=4*E:1} J. İş–enerji: W = E' − E = 4E − E = 3 · {E:1} ≈ {Wk:1} J.",
                "Halving the period doubles ω: ω' = 2ω = {=2*w:3} rad/s and E' = ½·I·(2ω)² = 4E = {=4*E:1} J. Work–energy: W = E' − E = 4E − E = 3 · {E:1} ≈ {Wk:1} J.",
                "Halbe Umlaufzeit bedeutet doppeltes ω: ω' = 2ω = {=2*w:3} rad/s und E' = ½·I·(2ω)² = 4E = {=4*E:1} J. Arbeit–Energie: W = E' − E = 4E − E = 3 · {E:1} ≈ {Wk:1} J."]),
          ],
        },
        { // k5: helikopter rotoru (uçtan dönen çubuk kanatlar) — dönme enerjisi; bu enerji helikopteri ne kadar yükseltebilirdi
          vars: { Nb: { values: [2, 3] }, mb: { values: [20, 25, 30] }, L: { values: [3.6, 4, 4.5] }, n: { values: [400, 450, 500] }, Mh: { values: [600, 800, 1000] },
            I: "Nb * mb * L * L / 3", w: "n / 10", E: "I * w * w / 2 / 1000", h: "E * 1000 / (Mh * 10)" },
          figure: figs[5],
          text: X((w) => w("Hafif bir helikopterin ana rotorunda {Nb} özdeş kanat vardır. Her kanat, kütlesi m<sub>k</sub> = {mb} kg, uzunluğu L = {L} m olan ve ucundan dönen türdeş bir çubuk gibi düşünülebilir (bir kanat için I = ⅓·m<sub>k</sub>·L²). Rotor dakikada n = {n} devirle dönüyor; helikopterin toplam kütlesi M = {Mh} kg'dır. " + T46_pi[0] + " (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "The main rotor of a light helicopter has {Nb} identical blades. Each blade can be treated as a uniform rod of mass m<sub>k</sub> = {mb} kg and length L = {L} m rotating about one end (for one blade I = ⅓·m<sub>k</sub>·L²). The rotor turns at n = {n} revolutions per minute; the total mass of the helicopter is M = {Mh} kg. " + T46_pi[1] + " (g = 10 m/s²) Answer the questions below.",
            "Der Hauptrotor eines leichten Hubschraubers hat {Nb} gleiche Blätter. Jedes Blatt lässt sich als homogener Stab der Masse m<sub>k</sub> = {mb} kg und der Länge L = {L} m betrachten, der sich um ein Ende dreht (für ein Blatt I = ⅓·m<sub>k</sub>·L²). Der Rotor dreht sich mit n = {n} Umdrehungen pro Minute; die Gesamtmasse des Hubschraubers ist M = {Mh} kg. " + T46_pi[2] + " (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("kJ", "E", 1, ["Rotorun dönme kinetik enerjisi kaç kJ'dür?", "What is the rotational kinetic energy of the rotor, in kJ?", "Wie groß ist die Rotationsenergie des Rotors in kJ?"],
              ["I = {Nb} · ⅓ · {mb} · {L}² = {I:2} kg·m². ω = 2·3·{n} / 60 = {w} rad/s. E = ½·I·ω² = ½ · {I:2} · {w}² = {=E*1000:0} J ≈ {E:1} kJ.",
                "I = {Nb} · ⅓ · {mb} · {L}² = {I:2} kg·m². ω = 2·3·{n} / 60 = {w} rad/s. E = ½·I·ω² = ½ · {I:2} · {w}² = {=E*1000:0} J ≈ {E:1} kJ.",
                "I = {Nb} · ⅓ · {mb} · {L}² = {I:2} kg·m². ω = 2·3·{n} / 60 = {w} rad/s. E = ½·I·ω² = ½ · {I:2} · {w}² = {=E*1000:0} J ≈ {E:1} kJ."]),
            P("m", "h", 1, ["Motor durduğunda rotorun bu enerjisinin tamamı helikopteri yükseltmeye harcanabilseydi, helikopter kaç m yükselirdi?", "If all of this rotor energy could be used to raise the helicopter after an engine failure, how many metres would it rise?", "Wenn diese gesamte Rotorenergie nach einem Triebwerksausfall zum Anheben des Hubschraubers genutzt werden könnte, um wie viele Meter würde er steigen?"],
              ["E = M·g·h ⇒ h = E / (M·g) = {=E*1000:0} / ({Mh} · 10) ≈ {h:1} m. (Pilotlar, iniş anında bu depolanmış enerjiyi kullanarak düşüşü yumuşatır.)",
                "E = M·g·h ⇒ h = E / (M·g) = {=E*1000:0} / ({Mh} · 10) ≈ {h:1} m. (Pilots use this stored energy to soften the touchdown.)",
                "E = M·g·h ⇒ h = E / (M·g) = {=E*1000:0} / ({Mh} · 10) ≈ {h:1} m. (Piloten nutzen diese gespeicherte Energie, um das Aufsetzen abzufedern.)"]),
          ],
        },
      ],
    });
  }
})();
