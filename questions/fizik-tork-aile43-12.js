// FİZİK · tork (12. sınıf) — yeni kalıplar (#95, aile43-12; 2026-12-13).
//   Kapı kolu ve kuvvet kolu (τ = F·d·sin θ), dönme dengesi (Σ τ = 0), kaymadan yuvarlanan cisimler (enerji + I),
//   kütleli makaralı düzenekler (Newton + tork denklemleri). g = 10 m/s² (metinde belirtilir).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile43-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const lejant = (f, s, x, y0, satir, dy = 20, size = 12) => satir.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true, size })));
  const D5 = ["d1", "d2", "d3", "d4"];

  // ---------- fiz12-tork-kapi-kolu-kolay: τ = F·d·sin θ — kapı, bijon anahtarı, tornavida, pedal, vana çarkı ----------
  { // aile tork-kapi-kolu
    const { X, FC } = QB.ORTAK;
    const figs = {
      1: (v, f) => { // kapı (üstten): menteşe, kol, omuzla itilen nokta
        const s = f.svg(340, 200), xh = 52, yk = 104, sc = 250 / (v.d1 + 0.1), xk = xh + v.d1 * sc, x2 = xh + v.d2 * sc;
        s.add(f.line(8, yk, xh, yk, "ln thick"), f.line(xh + 252, yk, 332, yk, "ln thick"), f.rect(xh, yk - 4, 250, 8, "obj"), f.dot(xh, yk, 4),
          f.circle(xk, yk - 11, 4, "obj"), f.line(xk, yk - 7, xk, yk - 4),
          f.arrow(xk, 30, xk, yk - 17, "acc", 9), f.text(xk - 8, 36, "F_1 = " + f.n(v.F1) + " N", { a: "end", halo: true }),
          f.arrow(x2, 30, x2, yk - 6, "acc", 9), f.text(x2 + 8, 62, "F_2 = ?", { a: "start", halo: true }),
          f.text(xh, 84, FC(f, "menteşe", "hinge", "Scharnier"), { halo: true, cls: "mut", size: 11 }),
          f.dimH(xh, xk, 130, "d_1 = " + f.n(v.d1) + " m", true, true), f.dimH(xh, x2, 158, "d_2 = " + f.n(v.d2) + " m", true, true),
          f.text(330, 190, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "end", cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // bijon anahtarı: tamirci kolun ucuna basıyor, kol yatayla α açısında
        const s = f.svg(340, 220), hx = 74, hy = 150, a = (v.al * Math.PI) / 180, Lp = 168, ex = hx + Lp * Math.cos(a), ey = hy - Lp * Math.sin(a);
        const mx = hx + (Lp / 2) * Math.cos(a) - 22 * Math.sin(a), my = hy - (Lp / 2) * Math.sin(a) - 22 * Math.cos(a);
        let bij = ""; for (let i = 0; i < 5; i++) { const t = (i * 2 * Math.PI) / 5 + 0.6; bij += f.circle(hx + 20 * Math.cos(t), hy + 20 * Math.sin(t), 3, "obj"); }
        s.add(f.ground(10, 330, 206), f.circle(hx, hy, 52, "obj"), f.circle(hx, hy, 32), bij, f.circle(hx, hy, 8, "obj"),
          f.line(hx, hy, ex, ey, "ln thick"), f.kisi(ex, ey - 3, 52, -1),
          f.line(hx + 54, hy, hx + 100, hy, "dash"), f.path(`M ${hx + 66} ${hy} A 66 66 0 0 0 ${hx + 66 * Math.cos(a)} ${hy - 66 * Math.sin(a)}`, "thin"),
          f.text(hx + 76, hy - 9, "α = " + f.n(v.al) + "°", { a: "start", halo: true, size: 12 }),
          f.text(mx, my, "L = ?", { halo: true }), f.text(ex + 16, ey - 36, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
          f.line(hx - 5, hy - 5, hx - 26, 92, "thin"), f.text(hx - 30, 84, FC(f, "somun", "nut", "Mutter"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // tornavida: sap kesiti + teğet kuvvet; yanda tornavida
        const s = f.svg(340, 200), cx = 96, cy = 110, R = 56;
        let ol = ""; for (let i = 0; i < 12; i++) { const t = (i * Math.PI) / 6 + 0.26; ol += f.line(cx + (R - 8) * Math.cos(t), cy + (R - 8) * Math.sin(t), cx + R * Math.cos(t), cy + R * Math.sin(t), "thin"); }
        s.add(f.circle(cx, cy, R, "obj"), ol, f.circle(cx, cy, 5, "obj"), f.line(cx, cy, cx, cy - R, "thin"), f.text(cx - 8, cy - R / 2 + 4, "r = ?", { a: "end", halo: true }),
          f.arrow(cx, cy - R, cx + 70, cy - R, "acc", 9), f.text(cx + 40, cy - R - 13, "F = " + f.n(v.F) + " N", { halo: true }),
          f.text(cx, cy + R + 16, FC(f, "sap kesiti", "handle cross-section", "Griffquerschnitt"), { halo: true, cls: "mut", size: 11 }),
          f.rect(206, 92, 62, 30, "obj", 9), f.line(214, 98, 260, 98, "thin"), f.line(214, 116, 260, 116, "thin"), f.rect(268, 104, 48, 6, "obj"), f.poly([[316, 104], [326, 107], [316, 110]]),
          f.text(262, 70, "τ = " + f.n(v.tau) + " N·m", { halo: true }), f.text(262, 142, FC(f, "tornavida", "screwdriver", "Schraubendreher"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // bisiklet pedalı: (1) krank yatay, (2) krank düşeyle θ açısında
        const s = f.svg(340, 210), L = 70, a = (v.th * Math.PI) / 180, p1 = [62, 124], e1 = [132, 124], p2 = [232, 152], e2 = [232 + L * Math.sin(a), 152 - L * Math.cos(a)];
        const pedal = (x, y) => f.rect(x - 10, y - 3, 20, 6, "obj", 1);
        const disli = (x, y) => f.circle(x, y, 26) + f.circle(x, y, 20, "thin") + f.dot(x, y, 3);
        s.add(disli(p1[0], p1[1]), f.line(p1[0], p1[1], e1[0], e1[1], "ln thick"), pedal(e1[0], e1[1]), f.arrow(e1[0], 66, e1[0], e1[1] - 5, "acc", 9),
          f.text(e1[0], 54, "F_1 = " + f.n(v.F1) + " N", { halo: true }), f.dimH(p1[0], e1[0], 160, "L = 17 cm", true, true), f.text(p1[0], 198, "(1)", { cls: "b" }),
          disli(p2[0], p2[1]), f.line(p2[0], p2[1] - 30, p2[0], 64, "dash"), f.line(p2[0], p2[1], e2[0], e2[1], "ln thick"), pedal(e2[0], e2[1]),
          f.arrow(e2[0], e2[1] - 52, e2[0], e2[1] - 5, "acc", 9), f.text(e2[0] - 8, e2[1] - 46, "F_2 = ?", { a: "end", halo: true }),
          f.path(`M ${p2[0]} ${p2[1] - 40} A 40 40 0 0 1 ${p2[0] + 40 * Math.sin(a)} ${p2[1] - 40 * Math.cos(a)}`, "thin"),
          f.text(p2[0] - 6, p2[1] - 50, "θ = " + f.n(v.th) + "°", { a: "end", halo: true, size: 12 }), f.text(p2[0], 198, "(2)", { cls: "b" }));
        return s;
      },
      5: (v, f) => { // vana çarkı (önden): iki elle kuvvet çifti
        const s = f.svg(340, 232), cx = 170, cy = 116, R = 40 + 70 * v.D;
        let sp = ""; for (let i = 0; i < 4; i++) { const t = (i * Math.PI) / 2 + Math.PI / 4; sp += f.line(cx + 10 * Math.cos(t), cy + 10 * Math.sin(t), cx + (R - 6) * Math.cos(t), cy + (R - 6) * Math.sin(t), "ln thick"); }
        s.add(f.rect(20, 210, 300, 14, "obj"), f.rect(cx - 22, 196, 44, 26, "obj", 3), f.circle(cx, cy, R, "obj"), f.circle(cx, cy, R - 6, "thin"), sp, f.circle(cx, cy, 10, "obj"),
          f.arrow(cx - R, cy, cx - R, cy - 58, "acc", 9), f.text(cx - R - 8, cy - 46, "F = ?", { a: "end", halo: true }),
          f.arrow(cx + R, cy, cx + R, cy + 58, "acc", 9), f.text(cx + R + 8, cy + 46, "F = ?", { a: "start", halo: true }),
          f.dimH(cx - R, cx + R, cy - R - 14, "D = " + f.n(v.D) + " m", false, true), f.dot(cx - R, cy, 3), f.dot(cx + R, cy, 3),
          f.text(326, 198, "τ = " + f.n(v.tau) + " N·m", { a: "end", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-kapi-kolu-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-kapi-kolu", outcome: "FİZ.12.1.1",
      celdiriciIsaret: true,
      unit: "N", decimals: 1,
      scenarios: [
        { // k1: kapı — aynı tork, kuvvet menteşeye daha yakın uygulanırsa gereken kuvvet
          vars: { F1: { values: [12, 15, 18, 20, 24] }, d1: { values: [0.75, 0.8, 0.9] }, d2: { values: [0.15, 0.2, 0.25, 0.3] },
            tau: "F1 * d1", ans: "tau / d2", d1x: "F1 * d2 / d1", d2x: "tau / (d1 - d2)", d3x: "F1 * (d1 / d2) ^ 2", d4x: "tau" },
          where: ["ans <= 150", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[1],
          text: X((w) => w("Bir kapıyı açmak için, menteşe ekseninden d<sub>1</sub> = {d1} m uzaklıktaki kapı koluna kapı yüzeyine dik F<sub>1</sub> = {F1} N büyüklüğünde bir kuvvet uygulamak yetiyor. Elleri dolu olan biri, aynı torku kapıyı menteşeden d<sub>2</sub> = {d2} m uzaklıktaki bir noktadan omzuyla yüzeye dik iterek sağlamak istiyor (şekil). Bu kişinin uygulaması gereken kuvvet kaç N'dur?",
            "To open a door, a force F<sub>1</sub> = {F1} N applied perpendicular to the door at the handle, d<sub>1</sub> = {d1} m from the hinge axis, is just enough. Someone with full hands wants to produce the same torque by pushing the door perpendicularly with a shoulder at d<sub>2</sub> = {d2} m from the hinge (figure). What force, in N, must this person apply?",
            "Um eine Tür zu öffnen, genügt an der Klinke im Abstand d<sub>1</sub> = {d1} m von der Scharnierachse eine senkrecht zur Tür wirkende Kraft F<sub>1</sub> = {F1} N. Jemand mit vollen Händen will dasselbe Drehmoment erzeugen, indem er die Tür im Abstand d<sub>2</sub> = {d2} m vom Scharnier mit der Schulter senkrecht drückt (Abbildung). Welche Kraft in N muss diese Person aufbringen?")),
          steps: X((w) => [
            w("Kapıyı açan tork menteşeye göre: τ = F<sub>1</sub>·d<sub>1</sub> = {F1} · {d1} = {=tau:2} N·m.",
              "Torque about the hinge that opens the door: τ = F<sub>1</sub>·d<sub>1</sub> = {F1} · {d1} = {=tau:2} N·m.",
              "Drehmoment um das Scharnier, das die Tür öffnet: τ = F<sub>1</sub>·d<sub>1</sub> = {F1} · {d1} = {=tau:2} N·m."),
            w("Aynı tork daha kısa kuvvet kolundan: F<sub>2</sub>·d<sub>2</sub> = τ ⇒ F<sub>2</sub> = {=tau:2} / {d2} ≈ {ans:1} N (kuvvet kolu kısaldıkça gereken kuvvet artar).",
              "The same torque with a shorter lever arm: F<sub>2</sub>·d<sub>2</sub> = τ ⇒ F<sub>2</sub> = {=tau:2} / {d2} ≈ {ans:1} N (the shorter the lever arm, the larger the force needed).",
              "Dasselbe Drehmoment mit kürzerem Hebelarm: F<sub>2</sub>·d<sub>2</sub> = τ ⇒ F<sub>2</sub> = {=tau:2} / {d2} ≈ {ans:1} N (je kürzer der Hebelarm, desto größer die nötige Kraft)."),
          ]),
        },
        { // k2: bijon anahtarı — tamircinin ağırlığı, kol yatayla α açısında; ters: gereken kol uzunluğu
          vars: { tau: { values: [150, 200, 250, 300] }, m: { values: [60, 70, 80, 90] }, al: { values: [15, 20, 25, 30] },
            ans: "tau / (m * 10 * cos(al))", d1x: "tau / (m * 10)", d2x: "tau / (m * 10 * sin(al))", d3x: "tau * cos(al) / (m * 10)", d4x: "tau / (m * 10 * cos(al) ^ 2)" },
          where: ["ans >= 0.25", "ans <= 0.6", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "m", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[2],
          text: X((w) => w("Paslanmış bir bijon somununu gevşetmek için somuna τ = {tau} N·m büyüklüğünde tork uygulamak gerekiyor. Kütlesi m = {m} kg olan bir tamirci, bijon anahtarının kolunun ucuna bütün ağırlığıyla basıyor; bu sırada kol yatayla α = {al}° açı yapıyor (şekil). Tamircinin somunu gevşetebilmesi için anahtar kolunun boyu (somunun ekseninden basılan noktaya uzaklık) en az kaç m olmalıdır? (g = 10 m/s², cos {al}° ≈ {=cos(al):3})",
            "To loosen a rusty wheel nut, a torque of τ = {tau} N·m must be applied to it. A mechanic of mass m = {m} kg stands with full weight on the end of the wheel wrench's handle, which makes an angle α = {al}° with the horizontal (figure). What is the minimum length of the handle (from the nut's axis to the point stood on), in m, for the mechanic to loosen the nut? (g = 10 m/s², cos {al}° ≈ {=cos(al):3})",
            "Um eine festgerostete Radmutter zu lösen, muss auf sie ein Drehmoment τ = {tau} N·m wirken. Ein Mechaniker der Masse m = {m} kg stellt sich mit seinem ganzen Gewicht auf das Ende des Radschlüsselgriffs, der dabei mit der Waagerechten den Winkel α = {al}° bildet (Abbildung). Wie lang muss der Griff (von der Achse der Mutter bis zum Auftrittspunkt) mindestens sein, in m, damit der Mechaniker die Mutter lösen kann? (g = 10 m/s², cos {al}° ≈ {=cos(al):3})")),
          steps: X((w) => [
            w("Ağırlık düşeydir; kuvvet kolu, somunun ekseninden ağırlığın etki çizgisine olan dik uzaklıktır: d = L·cos α. Ağırlık m·g = {m} · 10 = {=m*10} N.",
              "The weight is vertical; its lever arm is the perpendicular distance from the nut's axis to its line of action: d = L·cos α. Weight m·g = {m} · 10 = {=m*10} N.",
              "Die Gewichtskraft wirkt senkrecht; ihr Hebelarm ist der senkrechte Abstand von der Achse der Mutter zur Wirkungslinie: d = L·cos α. Gewichtskraft m·g = {m} · 10 = {=m*10} N."),
            w("τ = m·g·L·cos α ⇒ L = τ / (m·g·cos α) = {tau} / ({=m*10} · {=cos(al):3}) ≈ {ans:2} m.",
              "τ = m·g·L·cos α ⇒ L = τ / (m·g·cos α) = {tau} / ({=m*10} · {=cos(al):3}) ≈ {ans:2} m.",
              "τ = m·g·L·cos α ⇒ L = τ / (m·g·cos α) = {tau} / ({=m*10} · {=cos(al):3}) ≈ {ans:2} m."),
          ]),
        },
        { // k3: tornavida — teğet parmak kuvveti, ters: gereken sap yarıçapı (cm)
          vars: { tau: { values: [1.2, 1.5, 1.8, 2.4] }, F: { values: [40, 50, 60, 80] },
            ans: "100 * tau / F", d1x: "tau / F", d2x: "200 * tau / F", d3x: "50 * tau / F", d4x: "100 * tau / (6.28 * F)" },
          where: ["ans >= 1.5", "ans <= 3.5", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "cm", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[3],
          text: X((w) => w("Sıkışmış bir vidayı döndürmek için tornavidanın eksenine göre τ = {tau} N·m büyüklüğünde tork gerekiyor. Bir kişi parmaklarıyla tornavida sapının yüzeyine, sapa teğet doğrultuda en çok F = {F} N büyüklüğünde kuvvet uygulayabiliyor (şekilde sapın kesiti). Bu kişinin vidayı döndürebilmesi için tornavida sapının yarıçapı en az kaç cm olmalıdır?",
            "Turning a stuck screw requires a torque of τ = {tau} N·m about the screwdriver's axis. A person can apply at most a force F = {F} N with the fingers to the surface of the handle, tangent to it (the figure shows the handle's cross-section). What is the minimum radius of the screwdriver handle, in cm, for this person to turn the screw?",
            "Um eine festsitzende Schraube zu drehen, ist um die Achse des Schraubendrehers ein Drehmoment τ = {tau} N·m nötig. Eine Person kann mit den Fingern tangential an der Griffoberfläche höchstens die Kraft F = {F} N aufbringen (Abbildung: Querschnitt des Griffs). Welchen Radius in cm muss der Griff mindestens haben, damit diese Person die Schraube drehen kann?")),
          steps: X((w) => [
            w("Sapa teğet kuvvet yarıçapa diktir; ekse göre kuvvet kolu sapın yarıçapıdır: τ = F·r.",
              "A force tangent to the handle is perpendicular to the radius; its lever arm about the axis is the handle's radius: τ = F·r.",
              "Eine tangentiale Kraft steht senkrecht auf dem Radius; ihr Hebelarm um die Achse ist der Griffradius: τ = F·r."),
            w("r = τ / F = {tau} / {F} = {=tau/F:4} m ≈ {ans:2} cm (kalın saplı tornavida aynı torku daha az kuvvetle verir).",
              "r = τ / F = {tau} / {F} = {=tau/F:4} m ≈ {ans:2} cm (a thicker handle gives the same torque with less force).",
              "r = τ / F = {tau} / {F} = {=tau/F:4} m ≈ {ans:2} cm (ein dickerer Griff liefert dasselbe Drehmoment mit weniger Kraft)."),
          ]),
        },
        { // k4: bisiklet pedalı — krank yatayken F1; krank düşeyle θ açısındayken aynı tork için düşey kuvvet
          vars: { F1: { values: [200, 250, 300, 350, 400] }, th: { values: [30, 40, 50, 60, 70] },
            ans: "F1 / sin(th)", d1x: "F1 * sin(th)", d2x: "F1 / cos(th)", d3x: "F1 * cos(th)", d4x: "F1 / sin(th) ^ 2" },
          where: ["ans <= 700", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 0), yd("ans", 0)],
          answer: "ans", unit: "N", decimals: 0,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[4],
          text: X((w) => w("Bir bisikletin krank kolunun boyu L = 17 cm'dir. Krank kolu yatayken sürücü pedala düşey aşağı doğru F<sub>1</sub> = {F1} N büyüklüğünde kuvvet uygulayarak dişli eksenine göre belli bir tork oluşturuyor (şekil 1). Krank kolu düşeyle θ = {th}° açı yaparken (şekil 2) aynı torku oluşturmak için pedala düşey aşağı doğru kaç N büyüklüğünde kuvvet uygulamalıdır? (sin {th}° ≈ {=sin(th):3})",
            "The crank arm of a bicycle is L = 17 cm long. With the crank horizontal, the rider pushes the pedal vertically downwards with a force F<sub>1</sub> = {F1} N, producing a certain torque about the chainring axis (figure 1). When the crank makes an angle θ = {th}° with the vertical (figure 2), what vertical downward force, in N, must be applied to the pedal to produce the same torque? (sin {th}° ≈ {=sin(th):3})",
            "Die Tretkurbel eines Fahrrads ist L = 17 cm lang. Bei waagerechter Kurbel drückt die Fahrerin das Pedal mit der Kraft F<sub>1</sub> = {F1} N senkrecht nach unten und erzeugt so ein bestimmtes Drehmoment um die Achse des Kettenblatts (Abbildung 1). Welche senkrecht nach unten gerichtete Kraft in N muss auf das Pedal wirken, um dasselbe Drehmoment zu erzeugen, wenn die Kurbel mit der Senkrechten den Winkel θ = {th}° bildet (Abbildung 2)? (sin {th}° ≈ {=sin(th):3})")),
          steps: X((w) => [
            w("Krank yatayken düşey kuvvet krank koluna diktir: τ = F<sub>1</sub>·L = {F1} · 0,17 = {=F1*0.17:1} N·m.",
              "With the crank horizontal, the vertical force is perpendicular to the crank: τ = F<sub>1</sub>·L = {F1} · 0.17 = {=F1*0.17:1} N·m.",
              "Bei waagerechter Kurbel steht die senkrechte Kraft senkrecht auf der Kurbel: τ = F<sub>1</sub>·L = {F1} · 0,17 = {=F1*0.17:1} N·m."),
            w("Krank düşeyle θ açısı yaptığında düşey kuvvet ile krank arasındaki açı da θ olur: τ = F<sub>2</sub>·L·sin θ ⇒ F<sub>2</sub> = F<sub>1</sub> / sin θ = {F1} / {=sin(th):3} ≈ {ans:0} N.",
              "When the crank makes angle θ with the vertical, the angle between the vertical force and the crank is also θ: τ = F<sub>2</sub>·L·sin θ ⇒ F<sub>2</sub> = F<sub>1</sub> / sin θ = {F1} / {=sin(th):3} ≈ {ans:0} N.",
              "Bildet die Kurbel mit der Senkrechten den Winkel θ, so ist auch der Winkel zwischen senkrechter Kraft und Kurbel θ: τ = F<sub>2</sub>·L·sin θ ⇒ F<sub>2</sub> = F<sub>1</sub> / sin θ = {F1} / {=sin(th):3} ≈ {ans:0} N."),
          ]),
        },
        { // k5: vana çarkı — iki elle kuvvet çifti; her elin kuvveti
          vars: { tau: { values: [30, 40, 48, 60, 72, 90] }, D: { values: [0.3, 0.4, 0.5, 0.6] },
            ans: "tau / D", d1x: "2 * tau / D", d2x: "tau / (2 * D)", d3x: "tau * D", d4x: "tau / (D * D)" },
          where: ["ans >= 50", "ans <= 250", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[5],
          text: X((w) => w("Bir su vanasının çarkının çapı D = {D} m'dir ve vanayı açmak için çark eksenine göre τ = {tau} N·m büyüklüğünde tork gerekiyor. Bir tesisatçı çarkı iki eliyle, bir çapın iki ucundan çarka teğet, eşit büyüklükte ve zıt yönlü iki kuvvetle (kuvvet çifti) çeviriyor (şekil). Ellerden her birinin uyguladığı kuvvet en az kaç N olmalıdır?",
            "The handwheel of a water valve has a diameter D = {D} m, and opening the valve requires a torque of τ = {tau} N·m about the wheel's axis. A plumber turns the wheel with both hands, applying two equal and opposite forces tangent to the rim at the two ends of a diameter (a couple) (figure). What is the minimum force, in N, that each hand must apply?",
            "Das Handrad eines Wasserventils hat den Durchmesser D = {D} m; zum Öffnen ist um die Radachse ein Drehmoment τ = {tau} N·m nötig. Ein Installateur dreht das Rad mit beiden Händen an den beiden Enden eines Durchmessers mit zwei gleich großen, entgegengesetzten, tangential wirkenden Kräften (Kräftepaar) (Abbildung). Welche Kraft in N muss jede Hand mindestens aufbringen?")),
          steps: X((w) => [
            w("Her kuvvetin eksene uzaklığı D/2 = {=D/2} m'dir; kuvvet çiftinin iki kuvveti çarkı aynı yönde döndürür, torkları toplanır: τ = F·(D/2) + F·(D/2) = F·D.",
              "Each force acts at D/2 = {=D/2} m from the axis; both forces of the couple turn the wheel the same way, so their torques add: τ = F·(D/2) + F·(D/2) = F·D.",
              "Jede Kraft greift im Abstand D/2 = {=D/2} m von der Achse an; beide Kräfte des Paares drehen das Rad gleichsinnig, ihre Drehmomente addieren sich: τ = F·(D/2) + F·(D/2) = F·D."),
            w("F = τ / D = {tau} / {D} = {ans:1} N.", "F = τ / D = {tau} / {D} = {ans:1} N.", "F = τ / D = {tau} / {D} = {ans:1} N."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-tahterevalli-denge-kolay: Σ τ = 0 — tahterevalli, kantar, mobil süs, omuz sırığı, cetvel ve paralar ----------
  { // aile tork-tahterevalli
    const { X, FC } = QB.ORTAK;
    const figs = {
      1: (v, f) => { // oyun parkı tahterevallisi (4 m, ortadan destekli); ikinci çocuk ölçeksiz konumda
        const s = f.svg(340, 220), k = 68;
        s.add(f.text(188, 136, "O", { a: "start", halo: true, cls: "b" }), f.kaldirac({ cx: 170, y: 110, sol: 136, sag: 136,
          yukler: [{ a: -v.d1 * k, tur: "kisi", et: "m_1 = " + f.n(v.m1) + " kg" }, { a: 92, tur: "kisi", et: "m_2 = " + f.n(v.m2) + " kg" }],
          kol: [{ a: -v.d1 * k, et: "d_1 = " + f.n(v.d1) + " m" }, { a: 92, et: "d_2 = ?" }] }));
        return s;
      },
      2: (v, f) => { // pazar kantarı: asma noktası, kısa kolda çuval, uzun kolda sürgü ağırlığı
        const s = f.svg(340, 200), px = 4.4, xo = 96, yb = 70, xs = xo - v.a * px, xw = xo + v.x * px, xe = xo + 52 * px;
        let ck = ""; for (let c = 10; c <= 50; c += 10) ck += f.line(xo + c * px, yb - 3, xo + c * px, yb - 9, "thin");
        s.add(f.tavan(70, 122, 14), f.line(xo, 14, xo, yb - 9), f.circle(xo, yb - 6, 3), f.rect(xs - 8, yb - 3, xe - xs + 8, 6, "obj"), ck, f.dot(xo, yb, 2.5),
          f.line(xs, yb + 3, xs, yb + 30), f.nesne("bag", xs - 22, yb + 30, 44, 50, ""), f.text(xs, yb + 62, "M = ?", { halo: true }),
          f.circle(xw, yb + 6, 4), f.line(xw, yb + 10, xw, yb + 16), f.nesne("weight", xw - 12, yb + 16, 24, 30, ""), f.text(xw - 18, yb + 44, "m_0 = " + f.n(v.m0) + " kg", { a: "end", halo: true }),
          f.line(xs, yb - 6, xs, yb - 30, "dash"), f.dimH(xs, xo, yb - 26, "a = " + f.n(v.a) + " cm", false, true),
          f.line(xo, yb + 4, xo, 172, "dash"), f.line(xw, yb + 48, xw, 172, "dash"), f.dimH(xo, xw, 168, "x = " + f.n(v.x) + " cm", false, true),
          f.text(xo + 14, 50, FC(f, "asma noktası", "suspension point", "Aufhängepunkt"), { a: "start", halo: true, cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // mobil süs: P'den asılı hafif çubuk, solda yıldız, sağda ay
        const s = f.svg(340, 196), px = 6, xp = 170, yr = 82, xl = xp - v.d1 * px, xr = xp + v.d2 * px;
        const yil = (x, y, R) => { const p = []; for (let i = 0; i < 10; i++) { const t = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? R * 0.45 : R; p.push([x + q * Math.cos(t), y + q * Math.sin(t)]); } return f.poly(p, "obj"); };
        s.add(f.tavan(140, 200, 9), f.line(xp, 9, xp, yr - 2), f.rect(xl - 8, yr - 2, xr - xl + 16, 4, "obj"), f.dot(xp, yr, 3), f.text(xp + 9, yr + 12, "P", { a: "start", halo: true, cls: "b" }),
          f.line(xl, yr + 2, xl, yr + 46), yil(xl, yr + 62, 16), f.text(xl, yr + 92, "m_1 = " + f.n(v.m1) + " g", { halo: true }),
          f.line(xr, yr + 2, xr, yr + 52), f.path(`M ${xr} ${yr + 52} A 15 15 0 1 0 ${xr} ${yr + 80} A 14 14 0 0 1 ${xr} ${yr + 52} Z`, "obj"), f.text(xr, yr + 102, "m_2 = ?", { halo: true }),
          f.line(xl, yr - 4, xl, 50, "dash"), f.line(xr, yr - 4, xr, 32, "dash"),
          f.line(xl, 54, xp, 54, "thin"), f.line(xl, 49, xl, 59, "thin"), f.text(xl - 8, 54, "d_1 = " + f.n(v.d1) + " cm", { a: "end", cls: "mut", halo: true }), f.dimH(xp, xr, 36, "d_2 = " + f.n(v.d2) + " cm", false, true));
        return s;
      },
      4: (v, f) => { // omuz sırığı: iki uçta kova, kişi ölçeksiz konumda
        const s = f.svg(340, 220), yz = 206, hp = 112, xs = 168, ys = yz - 0.75 * hp - 4, xb = 54, xf = 300;
        s.add(f.ground(10, 330, yz), f.kisi(xs, yz, hp, 1), f.rect(xb, ys - 3, xf - xb, 5, "obj"),
          f.line(xf - 4, ys + 2, xf - 4, ys + 24), f.nesne("bucket", xf - 22, ys + 24, 36, 34, ""), f.text(xf - 4, ys + 74, "m_1 = " + f.n(v.m1) + " kg", { halo: true }),
          f.line(xb + 4, ys + 2, xb + 4, ys + 24), f.nesne("bucket", xb - 14, ys + 24, 36, 34, ""), f.text(xb + 4, ys + 74, "m_2 = " + f.n(v.m2) + " kg", { halo: true }),
          f.line(xb, ys - 5, xb, 38, "dash"), f.line(xf, ys - 5, xf, 38, "dash"), f.line(xs, yz - hp - 2, xs, 70, "dash"),
          f.dimH(xb, xf, 42, "L = " + f.n(v.L) + " m", false, true), f.dimH(xs, xf, 74, "x = ?", false, true),
          f.text(xf + 4, ys - 14, FC(f, "ön", "front", "vorn"), { a: "end", halo: true, cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // kalem üstünde cetvel, solda n1 para yığını, n2 para elde
        const s = f.svg(340, 190), x0 = 20, px = 10, yr = 112, xc = x0 + (15 - v.d1) * px;
        let ck = ""; for (let c = 0; c <= 30; c++) ck += f.line(x0 + c * px, yr - 7, x0 + c * px, yr - (c % 5 ? 3 : 0), "thin");
        let sy = ""; for (let c = 0; c <= 30; c += 5) sy += f.text(x0 + c * px, yr + 3, f.n(c), { size: 9, cls: "mut" });
        let pa = ""; for (let i = 0; i < v.n1; i++) pa += f.rect(xc - 9, yr - 7 - 5 * (i + 1), 18, 5, "obj", 1);
        let pb = ""; for (let i = 0; i < v.n2; i++) pb += f.rect(281, 70 - 5 * (i + 1), 18, 5, "ghost", 1);
        s.add(f.rect(x0 - 4, yr - 7, 308, 14, "obj"), ck, sy, f.poly([[170, yr + 7], [176, yr + 10], [176, yr + 17], [170, yr + 20], [164, yr + 17], [164, yr + 10]], "obj"),
          f.line(20, yr + 20, 320, yr + 20), pa, f.text(xc, yr - 20 - 5 * v.n1, "n_1 = " + f.n(v.n1), { halo: true }),
          pb, f.text(290, 18, "n_2 = " + f.n(v.n2), { halo: true }), f.text(250, yr - 24, "? cm", { halo: true, cls: "b" }),
          f.text(176, yr + 34, FC(f, "kalem", "pencil", "Bleistift"), { a: "start", halo: true, cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-tahterevalli-denge-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-tahterevalli", outcome: "FİZ.12.1.2",
      celdiriciIsaret: true,
      unit: "m", decimals: 2,
      scenarios: [
        { // k1: oyun parkı tahterevallisi — ikinci çocuğun desteğe uzaklığı
          vars: { m1: { values: [20, 25, 30, 35, 40] }, m2: { values: [25, 30, 36, 40, 45] }, d1: { values: [1, 1.2, 1.5, 1.6, 1.8] },
            ans: "m1 * d1 / m2", d1x: "m2 * d1 / m1", d2x: "m1 * d1 / (m1 + m2)", d3x: "m2 * d1 / (m1 + m2)", d4x: "d1" },
          where: ["m1 != m2", "ans >= 0.6", "ans <= 2", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "m", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[1],
          text: X((w) => w("Bir oyun parkındaki 4 m uzunluğundaki düzgün tahterevallinin tam ortası O desteğinin üzerindedir (tahtanın ağırlığı desteğe göre tork oluşturmaz). Kütlesi m<sub>1</sub> = {m1} kg olan bir çocuk desteğin solunda d<sub>1</sub> = {d1} m uzaklıkta oturuyor. Kütlesi m<sub>2</sub> = {m2} kg olan arkadaşı, tahterevallinin yatay dengede kalması için desteğin sağında kaç m uzaklığa oturmalıdır? (Şekilde ikinci çocuğun yeri ölçeksizdir.)",
            "A uniform seesaw 4 m long in a playground rests with its exact middle on the support O (the board's weight gives no torque about the support). A child of mass m<sub>1</sub> = {m1} kg sits d<sub>1</sub> = {d1} m to the left of the support. How far to the right of the support, in m, must a friend of mass m<sub>2</sub> = {m2} kg sit so that the seesaw stays balanced horizontally? (The second child's position in the figure is not to scale.)",
            "Eine gleichmäßige, 4 m lange Wippe auf einem Spielplatz liegt mit ihrer Mitte auf dem Auflager O (das Gewicht des Bretts erzeugt um das Auflager kein Drehmoment). Ein Kind der Masse m<sub>1</sub> = {m1} kg sitzt d<sub>1</sub> = {d1} m links vom Auflager. Wie weit rechts vom Auflager in m muss sich ein Freund der Masse m<sub>2</sub> = {m2} kg setzen, damit die Wippe waagerecht im Gleichgewicht bleibt? (Der Platz des zweiten Kindes ist in der Abbildung nicht maßstäblich.)")),
          steps: X((w) => [
            w("O desteğine göre torklar: soldaki çocuk tahtayı saat yönünün tersine, sağdaki saat yönünde döndürmeye çalışır. Denge: Σ τ = 0 ⇒ m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub>.",
              "Torques about O: the left child tends to turn the board anticlockwise, the right one clockwise. Equilibrium: Σ τ = 0 ⇒ m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub>.",
              "Drehmomente um O: das linke Kind dreht das Brett gegen den Uhrzeigersinn, das rechte im Uhrzeigersinn. Gleichgewicht: Σ τ = 0 ⇒ m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub>."),
            w("d<sub>2</sub> = m<sub>1</sub>·d<sub>1</sub> / m<sub>2</sub> = {m1} · {d1} / {m2} ≈ {ans:2} m.", "d<sub>2</sub> = m<sub>1</sub>·d<sub>1</sub> / m<sub>2</sub> = {m1} · {d1} / {m2} ≈ {ans:2} m.", "d<sub>2</sub> = m<sub>1</sub>·d<sub>1</sub> / m<sub>2</sub> = {m1} · {d1} / {m2} ≈ {ans:2} m."),
          ]),
        },
        { // k2: pazar kantarı (sürgülü ağırlık) — çuvalın kütlesi
          vars: { a: { values: [4, 5, 6, 8] }, m0: { values: [0.5, 1, 1.5] }, x: { values: [24, 30, 36, 40, 45, 50] },
            ans: "m0 * x / a", d1x: "m0 * a / x", d2x: "m0 * (x + a) / a", d3x: "m0 * x / (x + a)", d4x: "m0 * x / a / 10" },
          where: ["ans >= 2", "ans <= 15", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "kg", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[2],
          text: X((w) => w("Bir pazar kantarının (sürgülü el terazisi) kolu, asma noktası çevresinde serbestçe dönebilir; kolun ağırlık merkezi asma noktasındadır. Tartılan çuval, asma noktasının bir yanında a = {a} cm uzaklıktaki kancaya asılıdır. Öbür yanda kol üzerinde kaydırılan m<sub>0</sub> = {m0} kg kütleli sürgü ağırlığı asma noktasından x = {x} cm uzaklıktayken kol yatay dengede duruyor (şekil). Çuvalın kütlesi kaç kg'dır?",
            "The beam of a market steelyard (a hand balance with a sliding weight) can turn freely about its suspension point, where its own centre of mass lies. The sack being weighed hangs from a hook a = {a} cm from the suspension point on one side. On the other side the sliding weight of mass m<sub>0</sub> = {m0} kg is moved along the beam; the beam is horizontal and balanced when it is x = {x} cm from the suspension point (figure). What is the mass of the sack, in kg?",
            "Der Balken einer Marktschnellwaage (Handwaage mit Laufgewicht) kann sich frei um seinen Aufhängepunkt drehen, in dem auch sein Schwerpunkt liegt. Der gewogene Sack hängt auf der einen Seite an einem Haken a = {a} cm vom Aufhängepunkt entfernt. Auf der anderen Seite wird das Laufgewicht der Masse m<sub>0</sub> = {m0} kg verschoben; im Abstand x = {x} cm vom Aufhängepunkt hängt der Balken waagerecht im Gleichgewicht (Abbildung). Welche Masse in kg hat der Sack?")),
          steps: X((w) => [
            w("Asma noktasına göre: kolun kendi ağırlığı ve askı ipinin kuvveti tork oluşturmaz. Denge: M·g·a = m<sub>0</sub>·g·x.",
              "About the suspension point the beam's own weight and the force of the hanger give no torque. Equilibrium: M·g·a = m<sub>0</sub>·g·x.",
              "Um den Aufhängepunkt erzeugen das Eigengewicht des Balkens und die Kraft der Aufhängung kein Drehmoment. Gleichgewicht: M·g·a = m<sub>0</sub>·g·x."),
            w("M = m<sub>0</sub>·x / a = {m0} · {x} / {a} ≈ {ans:1} kg (uzaklıkların ikisi de cm olduğundan birim çevirmek gerekmez).",
              "M = m<sub>0</sub>·x / a = {m0} · {x} / {a} ≈ {ans:1} kg (both distances are in cm, so no unit conversion is needed).",
              "M = m<sub>0</sub>·x / a = {m0} · {x} / {a} ≈ {ans:1} kg (beide Abstände sind in cm, eine Umrechnung ist nicht nötig)."),
          ]),
        },
        { // k3: mobil süs — ay süsünün kütlesi (g)
          vars: { m1: { values: [30, 40, 45, 60, 80] }, d1: { values: [8, 10, 12, 15] }, d2: { values: [12, 16, 18, 20, 24] },
            ans: "m1 * d1 / d2", d1x: "m1 * d2 / d1", d2x: "m1", d3x: "m1 * d1 / (d1 + d2)", d4x: "m1 * d2 / (d1 + d2)" },
          where: ["d2 > d1", "ans >= 12", "ans <= 70", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "g", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[3],
          text: X((w) => w("Bir bebek odasının tavanındaki mobil süste, kütlesi önemsiz bir çubuk tavana bağlı bir iple P noktasından asılıdır. Çubuğa P noktasının solunda d<sub>1</sub> = {d1} cm uzaklıkta m<sub>1</sub> = {m1} g kütleli bir yıldız, sağında d<sub>2</sub> = {d2} cm uzaklıkta bir ay süsü asılıdır ve çubuk yatay dengededir (şekil). Ay süsünün kütlesi kaç g'dır?",
            "In a mobile hanging from the ceiling of a nursery, a rod of negligible mass is suspended at point P by a string tied to the ceiling. A star of mass m<sub>1</sub> = {m1} g hangs from the rod d<sub>1</sub> = {d1} cm to the left of P, and a moon decoration hangs d<sub>2</sub> = {d2} cm to the right of P; the rod is horizontal and balanced (figure). What is the mass of the moon decoration, in g?",
            "Bei einem Mobile an der Decke eines Kinderzimmers hängt ein Stab vernachlässigbarer Masse im Punkt P an einer an der Decke befestigten Schnur. Am Stab hängt d<sub>1</sub> = {d1} cm links von P ein Stern der Masse m<sub>1</sub> = {m1} g und d<sub>2</sub> = {d2} cm rechts von P ein Mond; der Stab ist waagerecht im Gleichgewicht (Abbildung). Welche Masse in g hat der Mond?")),
          steps: X((w) => [
            w("P noktasına göre torklar alınır; askı ipinin kuvveti P'den geçtiği için tork oluşturmaz: m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub>.",
              "Take torques about P; the string's force passes through P and gives no torque: m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub>.",
              "Drehmomente um P; die Schnurkraft geht durch P und erzeugt kein Drehmoment: m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub>."),
            w("m<sub>2</sub> = m<sub>1</sub>·d<sub>1</sub> / d<sub>2</sub> = {m1} · {d1} / {d2} ≈ {ans:1} g.", "m<sub>2</sub> = m<sub>1</sub>·d<sub>1</sub> / d<sub>2</sub> = {m1} · {d1} / {d2} ≈ {ans:1} g.", "m<sub>2</sub> = m<sub>1</sub>·d<sub>1</sub> / d<sub>2</sub> = {m1} · {d1} / {d2} ≈ {ans:1} g."),
          ]),
        },
        { // k4: omuz sırığı — dayanak (omuz) yeri bilinmiyor
          vars: { L: { values: [1.5, 1.6, 1.8, 2] }, m1: { values: [10, 12, 15, 18] }, m2: { values: [6, 8, 9, 12] },
            ans: "m2 * L / (m1 + m2)", d1x: "m1 * L / (m1 + m2)", d2x: "L / 2", d3x: "m2 * L / m1", d4x: "m2 * L / (2 * m1)" },
          where: ["m1 > m2", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "m", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[4],
          text: X((w) => w("Bir köylü, L = {L} m uzunluğundaki hafif (kütlesi önemsiz) bir sırığın iki ucuna asılı su kovalarını omzunda taşıyor. Öndeki kovanın kütlesi m<sub>1</sub> = {m1} kg, arkadakinin m<sub>2</sub> = {m2} kg'dır. Sırığın yatay dengede kalması için omuz, sırığın ön ucundan kaç m uzakta olmalıdır? (Şekilde omzun yeri ölçeksizdir.)",
            "A villager carries water buckets hung from the two ends of a light (massless) pole of length L = {L} m on one shoulder. The front bucket has mass m<sub>1</sub> = {m1} kg, the rear one m<sub>2</sub> = {m2} kg. How far from the front end of the pole, in m, must the shoulder be for the pole to stay horizontal and balanced? (The shoulder's position in the figure is not to scale.)",
            "Ein Dorfbewohner trägt auf der Schulter Wassereimer, die an den beiden Enden einer leichten (masselosen) Tragstange der Länge L = {L} m hängen. Der vordere Eimer hat die Masse m<sub>1</sub> = {m1} kg, der hintere m<sub>2</sub> = {m2} kg. Wie weit vom vorderen Ende der Stange in m muss die Schulter liegen, damit die Stange waagerecht im Gleichgewicht bleibt? (Die Lage der Schulter ist in der Abbildung nicht maßstäblich.)")),
          steps: X((w) => [
            w("Omuz dayanak noktasıdır; ön uçtan uzaklığı x olsun. Öndeki kovanın kolu x, arkadakinin L − x'tir. Denge: m<sub>1</sub>·g·x = m<sub>2</sub>·g·(L − x).",
              "The shoulder is the pivot; let its distance from the front end be x. The front bucket's lever arm is x, the rear one's L − x. Equilibrium: m<sub>1</sub>·g·x = m<sub>2</sub>·g·(L − x).",
              "Die Schulter ist der Drehpunkt; ihr Abstand vom vorderen Ende sei x. Der Hebelarm des vorderen Eimers ist x, der des hinteren L − x. Gleichgewicht: m<sub>1</sub>·g·x = m<sub>2</sub>·g·(L − x)."),
            w("x·(m<sub>1</sub> + m<sub>2</sub>) = m<sub>2</sub>·L ⇒ x = {m2} · {L} / {=m1+m2} ≈ {ans:2} m (omuz ağır kovaya daha yakındır).",
              "x·(m<sub>1</sub> + m<sub>2</sub>) = m<sub>2</sub>·L ⇒ x = {m2} · {L} / {=m1+m2} ≈ {ans:2} m (the shoulder is nearer the heavier bucket).",
              "x·(m<sub>1</sub> + m<sub>2</sub>) = m<sub>2</sub>·L ⇒ x = {m2} · {L} / {=m1+m2} ≈ {ans:2} m (die Schulter liegt näher am schwereren Eimer)."),
          ]),
        },
        { // k5: kalem üstünde cetvel + madeni paralar — ikinci yığının cetvel üzerindeki okuması (cm çizgisi)
          vars: { n1: { values: [2, 3, 4, 5, 6] }, d1: { values: [6, 8, 9, 10, 12] }, n2: { values: [3, 4, 5, 6, 8] },
            ans: "15 + n1 * d1 / n2", d1x: "15 + n2 * d1 / n1", d2x: "n1 * d1 / n2", d3x: "15 - n1 * d1 / n2", d4x: "15 + d1" },
          where: ["n1 != n2", "n1 * d1 / n2 >= 3", "n1 * d1 / n2 <= 14", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "cm", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[5],
          text: X((w) => w("30 cm uzunluğundaki düzgün bir cetvel, 15 cm çizgisinin altına konan bir kalemin üzerinde yatay dengededir. Cetvelin {=15-d1} cm çizgisinin üzerine n<sub>1</sub> = {n1} özdeş madeni para üst üste konuyor. Aynı paralardan n<sub>2</sub> = {n2} tanesi üst üste konarak denge yeniden kurulmak isteniyor (şekil). Bu yığın cetvelin kaç cm çizgisinin üzerine konmalıdır?",
            "A uniform 30 cm ruler is balanced horizontally on a pencil placed under its 15 cm mark. A stack of n<sub>1</sub> = {n1} identical coins is placed on the ruler's {=15-d1} cm mark. Balance is to be restored with a stack of n<sub>2</sub> = {n2} of the same coins (figure). On which cm mark of the ruler must this stack be placed?",
            "Ein gleichmäßiges 30-cm-Lineal liegt waagerecht im Gleichgewicht auf einem Bleistift unter seiner 15-cm-Marke. Auf die {=15-d1}-cm-Marke wird ein Stapel aus n<sub>1</sub> = {n1} gleichen Münzen gelegt. Mit einem Stapel aus n<sub>2</sub> = {n2} solchen Münzen soll das Gleichgewicht wiederhergestellt werden (Abbildung). Auf welche cm-Marke des Lineals muss dieser Stapel gelegt werden?")),
          steps: X((w) => [
            w("Cetvelin ağırlık merkezi kalemin üzerindedir, tork oluşturmaz. Birinci yığının kaleme uzaklığı 15 − {=15-d1} = {d1} cm. Her paranın kütlesi m ise: n<sub>1</sub>·m·g·{d1} = n<sub>2</sub>·m·g·d<sub>2</sub>.",
              "The ruler's centre of mass is above the pencil and gives no torque. The first stack is 15 − {=15-d1} = {d1} cm from the pencil. With coin mass m: n<sub>1</sub>·m·g·{d1} = n<sub>2</sub>·m·g·d<sub>2</sub>.",
              "Der Schwerpunkt des Lineals liegt über dem Bleistift und erzeugt kein Drehmoment. Der erste Stapel ist 15 − {=15-d1} = {d1} cm vom Bleistift entfernt. Mit der Münzmasse m: n<sub>1</sub>·m·g·{d1} = n<sub>2</sub>·m·g·d<sub>2</sub>."),
            w("d<sub>2</sub> = {n1} · {d1} / {n2} ≈ {=n1*d1/n2:1} cm; yığın kalemin öbür yanına konmalı: 15 + {=n1*d1/n2:1} ≈ {ans:1} cm çizgisi.",
              "d<sub>2</sub> = {n1} · {d1} / {n2} ≈ {=n1*d1/n2:1} cm; the stack must go on the other side of the pencil: the 15 + {=n1*d1/n2:1} ≈ {ans:1} cm mark.",
              "d<sub>2</sub> = {n1} · {d1} / {n2} ≈ {=n1*d1/n2:1} cm; der Stapel muss auf die andere Seite des Bleistifts: Marke 15 + {=n1*d1/n2:1} ≈ {ans:1} cm."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-yuvarlanan-cisim-zor: kaymadan yuvarlanma — enerji korunumu (I ile) + ikinci fiziksel adım ----------
  { // aile tork-yuvarlanan-cisim
    const { X, FC } = QB.ORTAK;
    // rampa üzerinde, tepeden u px aşağıda duran ρ px yarıçaplı cismin merkezi (rampa (x1, yT) tepesinden (x2, yz) dibine iner)
    const rampaUstu = (x1, yT, x2, yz, u, rho) => { const L = Math.hypot(x2 - x1, yz - yT), c = (x2 - x1) / L, sn = (yz - yT) / L; return [x1 + u * c + rho * sn, yT + u * sn - rho * c]; };
    const figs = {
      1: (v, f) => { // konserve kutusu (dolu silindir) rampadan iniyor
        const s = f.svg(340, 200), yz = 176, hp = 40 + v.h * 120, x1 = 96, x2 = 290, rc = v.r * 400, yT = yz - hp, [cx, cy] = rampaUstu(x1, yT, x2, yz, 26, rc);
        s.add(f.ground(10, 330, yz), f.poly([[x1, yz], [x1, yT], [x2, yz]], "obj"), f.circle(cx, cy, rc), f.circle(cx, cy, rc - 4, "thin"), f.dot(cx, cy, 2),
          f.text(cx + rc + 8, cy - rc - 6, "r = " + f.n(v.r * 100) + " cm", { a: "start", halo: true }),
          f.line(x1 - 4, yT, x1 - 14, yT, "thin"), f.dimV(x1 - 10, yT, yz, "h = " + f.n(v.h) + " m", true, true),
          f.circle(312, yz - rc, rc, "ghost"), f.text(312, yz - 2 * rc - 14, "ω = ?", { halo: true, cls: "b" }));
        return s;
      },
      2: (v, f) => { // bisiklet tekerleği (halka) eğik yolda: uzunluk L, yükseklik h
        const s = f.svg(340, 210), yz = 190, Lp = 216, hp = (Lp * v.h) / v.L, bp = Math.sqrt(Lp * Lp - hp * hp), x1 = 106, x2 = x1 + bp, yT = yz - hp, R = 22;
        const [cx, cy] = rampaUstu(x1, yT, x2, yz, 28, R);
        let tel = ""; for (let i = 0; i < 6; i++) { const t = (i * Math.PI) / 3; tel += f.line(cx, cy, cx + (R - 3) * Math.cos(t), cy + (R - 3) * Math.sin(t), "thin"); }
        const c = bp / Lp, sn = hp / Lp, mx = x1 + 0.38 * bp + 18 * sn, my = yT + 0.38 * hp - 18 * c;
        s.add(f.ground(10, 330, yz), f.poly([[x1, yz], [x1, yT], [x2, yz]], "obj"), f.circle(cx, cy, R), f.circle(cx, cy, R - 3, "thin"), tel, f.dot(cx, cy, 2.5),
          f.text(mx, my, "L = " + f.n(v.L) + " m", { a: "start", halo: true }), f.line(x1 - 4, yT, x1 - 14, yT, "thin"), f.dimV(x1 - 10, yT, yz, "h = " + f.n(v.h) + " m", true, true),
          f.text(x2 - 4, yz - 30, "t = ?", { a: "end", halo: true, cls: "b" }));
        return s;
      },
      3: (v, f) => { // bowling topu dönüş rayının eğimli bölümü (eğri)
        const s = f.svg(340, 216), yz = 190, hp = 30 + v.h * 80, x1 = 120, x2 = 300, yT = yz - hp, R = 17, cx = x1 + 6, cy = yT - R;
        s.add(f.ground(10, 330, yz), f.path(`M ${x1 - 26} ${yT} L ${x1} ${yT} Q ${x1 + 100} ${yT} ${x1 + 130} ${yz - hp * 0.35} Q ${x1 + 160} ${yz} ${x2} ${yz}`, "ln thick"),
          f.line(x1 - 26, yT, x1 - 26, yz, "thin"), f.circle(cx, cy, R, "obj"), f.circle(cx - 5, cy - 6, 2.5), f.circle(cx + 3, cy - 7, 2.5), f.circle(cx - 1, cy + 1, 3),
          f.text(cx + R + 10, cy - 10, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.dimV(x1 - 40, yT, yz, "h = " + f.n(v.h) + " m", true, true),
          f.text(334, yz - hp * 0.75, FC(f, "E_{dön} = ?", "E_{rot} = ?", "E_{rot} = ?"), { a: "end", halo: true, cls: "b" }));
        return s;
      },
      4: (v, f) => { // basketbol topu: pürüzlü rampadan iner, buzlu (sürtünmesiz) rampaya çıkar
        const s = f.svg(340, 200), yz = 176, hp = v.h * 0.8, x1 = 112, xa = 166, xb = 214, x2 = 320, R = 12, yT = yz - hp, [cx, cy] = rampaUstu(x1, yT, xa, yz, 14, R);
        const hb = 120 * 0.8 * 1.05, yB = yz - hb;
        let tr = ""; for (let x = xb + 14; x < x2; x += 18) tr += f.line(x, yz - ((x - xb) * hb) / (x2 - xb) + 4, x + 8, yz - ((x - xb) * hb) / (x2 - xb) - 2 + 4, "thin");
        s.add(f.ground(10, 330, yz), f.poly([[x1, yz], [x1, yT], [xa, yz]], "obj"), f.poly([[xb, yz], [x2, yB], [x2, yz]], "liq"), f.line(xb, yz, x2, yB, "liq-edge"), tr,
          f.circle(cx, cy, R, "obj"), f.path(`M ${cx - R} ${cy} Q ${cx} ${cy - 6} ${cx + R} ${cy}`, "thin"), f.line(cx, cy - R, cx, cy + R, "thin"),
          f.line(x1 - 4, yT, x1 - 14, yT, "thin"), f.dimV(x1 - 10, yT, yz, "h = " + f.n(v.h) + " cm", true, true),
          f.text(x2 - 4, yB - 12, "h' = ?", { a: "end", halo: true, cls: "b" }), f.text(x2 - 4, yz + 14, FC(f, "buz (sürtünmesiz)", "ice (frictionless)", "Eis (reibungsfrei)"), { a: "end", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // masa üstündeki rampadan inen kâğıt rulosu masanın kenarından fırlıyor
        const s = f.svg(340, 236), yf = 204, Hp = v.H * 100, yT = yf - Hp, hp = v.h * 100, xL = 96, xE = 236, xr0 = 108, xr1 = 108 + hp * 1.6, R = 11, [cx, cy] = rampaUstu(xr0, yT - hp, xr1, yT, 10, R);
        s.add(f.line(10, yf, 330, yf), f.ground(10, 330, yf), f.rect(xL, yT, xE - xL, 8, "obj"), f.rect(xL + 6, yT + 8, 8, Hp - 8, "obj"), f.rect(xE - 14, yT + 8, 8, Hp - 8, "obj"),
          f.poly([[xr0, yT], [xr0, yT - hp], [xr1, yT]], "obj"), f.circle(cx, cy, R), f.circle(cx, cy, 4, "thin"),
          f.dimV(xr0 - 8, yT - hp, yT, "h = " + f.n(v.h) + " m", true, true), f.dimV(xL - 10, yT, yf, "H = " + f.n(v.H) + " m", true, true),
          f.path(`M ${xE} ${yT - 6} Q ${xE + 60} ${yT - 6} ${xE + 88} ${yf - 4}`, "dash"), f.dimH(xE, xE + 88, yf + 4, "x = ?", true, true));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-yuvarlanan-cisim-zor", subject: "fizik", topic: "tork", grade: 12, level: 3,
      aile: "tork-yuvarlanan-cisim", outcome: "FİZ.12.1.5",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1: konserve kutusu (dolu silindir) — dipteki sürat, sonra açısal hız
          vars: { h: { values: [0.3, 0.45, 0.6, 0.75, 0.9] }, r: { values: [0.03, 0.035, 0.04, 0.05] },
            v: "sqrt(40 * h / 3)", ans: "v / r", d1x: "sqrt(20 * h) / r", d2x: "sqrt(10 * h) / r", d3x: "v / (2 * r)", d4x: "sqrt(100 * h / 7) / r" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "rad/s", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[1],
          text: X((w) => w("Bir konserve kutusu (dolu, homojen silindir; I = ½·m·r²), h = {h} m yüksekliğindeki bir rampanın tepesinden ilk hızsız bırakılıyor ve kaymadan yuvarlanarak iniyor. Kutunun yarıçapı r = {=100*r} cm'dir (şekil). Kutu rampanın dibine ulaştığında açısal hızı kaç rad/s olur? (g = 10 m/s², enerji kaybı önemsiz)",
            "A tin can (a solid uniform cylinder; I = ½·m·r²) is released from rest at the top of a ramp of height h = {h} m and rolls down without slipping. The can's radius is r = {=100*r} cm (figure). What is its angular speed, in rad/s, when it reaches the bottom of the ramp? (g = 10 m/s², energy losses negligible)",
            "Eine Konservendose (homogener Vollzylinder; I = ½·m·r²) wird oben auf einer Rampe der Höhe h = {h} m aus der Ruhe losgelassen und rollt ohne zu rutschen hinunter. Der Radius der Dose beträgt r = {=100*r} cm (Abbildung). Wie groß ist ihre Winkelgeschwindigkeit in rad/s am Fuß der Rampe? (g = 10 m/s², Energieverluste vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — enerji korunumu (v = ω·r): m·g·h = ½·m·v² + ½·(½·m·r²)·(v/r)² = ¾·m·v² ⇒ v = √(4·g·h/3) = √(4 · 10 · {h} / 3) ≈ {v:3} m/s.",
              "Step 1 — energy conservation (v = ω·r): m·g·h = ½·m·v² + ½·(½·m·r²)·(v/r)² = ¾·m·v² ⇒ v = √(4·g·h/3) = √(4 · 10 · {h} / 3) ≈ {v:3} m/s.",
              "Schritt 1 — Energieerhaltung (v = ω·r): m·g·h = ½·m·v² + ½·(½·m·r²)·(v/r)² = ¾·m·v² ⇒ v = √(4·g·h/3) = √(4 · 10 · {h} / 3) ≈ {v:3} m/s."),
            w("2. adım — kaymadan yuvarlanmada ω = v / r = {v:3} / {r} ≈ {ans:1} rad/s.",
              "Step 2 — rolling without slipping: ω = v / r = {v:3} / {r} ≈ {ans:1} rad/s.",
              "Schritt 2 — Rollen ohne Rutschen: ω = v / r = {v:3} / {r} ≈ {ans:1} rad/s."),
          ]),
        },
        { // k2: bisiklet tekerleği (halka) — dipteki sürat, sonra iniş süresi
          vars: { L: { values: [3, 4, 5, 6, 8] }, h: { values: [0.5, 0.8, 1, 1.2, 1.5] },
            v: "sqrt(10 * h)", ans: "2 * L / v", d1x: "L / sqrt(10 * h)", d2x: "2 * L / sqrt(20 * h)", d3x: "2 * L / sqrt(40 * h / 3)", d4x: "4 * L / sqrt(10 * h)" },
          where: ["h / L >= 0.1", "h / L <= 0.4", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "s", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[2],
          text: X((w) => w("Bir bisikletten sökülmüş tekerlek (kütlesi çemberde toplanmış ince bir halka kabul ediniz; I = m·r²), uzunluğu L = {L} m, yüksekliği h = {h} m olan eğik bir yolun tepesinden ilk hızsız bırakılıyor ve kaymadan yuvarlanıyor (şekil). Tekerlek eğik yolun dibine kaç saniyede ulaşır? (g = 10 m/s²)",
            "A wheel removed from a bicycle (treat it as a thin hoop with all its mass on the rim; I = m·r²) is released from rest at the top of a slope of length L = {L} m and height h = {h} m and rolls without slipping (figure). How many seconds does it take to reach the bottom of the slope? (g = 10 m/s²)",
            "Ein ausgebautes Fahrradrad (als dünner Ring mit der ganzen Masse am Umfang betrachten; I = m·r²) wird oben auf einer schiefen Ebene der Länge L = {L} m und der Höhe h = {h} m aus der Ruhe losgelassen und rollt ohne zu rutschen (Abbildung). Nach wie vielen Sekunden erreicht es den Fuß der schiefen Ebene? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — enerji korunumu (halka, ω = v/r): m·g·h = ½·m·v² + ½·m·r²·(v/r)² = m·v² ⇒ dipte v = √(g·h) = √(10 · {h}) ≈ {v:3} m/s.",
              "Step 1 — energy conservation (hoop, ω = v/r): m·g·h = ½·m·v² + ½·m·r²·(v/r)² = m·v² ⇒ at the bottom v = √(g·h) = √(10 · {h}) ≈ {v:3} m/s.",
              "Schritt 1 — Energieerhaltung (Ring, ω = v/r): m·g·h = ½·m·v² + ½·m·r²·(v/r)² = m·v² ⇒ unten v = √(g·h) = √(10 · {h}) ≈ {v:3} m/s."),
            w("2. adım — ivme sabit olduğundan ortalama sürat v/2: L = (v/2)·t ⇒ t = 2·L / v = 2 · {L} / {v:3} ≈ {ans:2} s.",
              "Step 2 — the acceleration is constant, so the average speed is v/2: L = (v/2)·t ⇒ t = 2·L / v = 2 · {L} / {v:3} ≈ {ans:2} s.",
              "Schritt 2 — die Beschleunigung ist konstant, die mittlere Geschwindigkeit also v/2: L = (v/2)·t ⇒ t = 2·L / v = 2 · {L} / {v:3} ≈ {ans:2} s."),
          ]),
        },
        { // k3: bowling topu (dolu küre) — dipteki sürat, sonra dönme kinetik enerjisi
          vars: { m: { values: [5, 6, 7] }, h: { values: [0.6, 0.8, 1, 1.2, 1.5] },
            v2: "100 * h / 7", ans: "m * v2 / 5", d1x: "5 * m * 10 * h / 7", d2x: "m * 10 * h", d3x: "m * 10 * h / 2", d4x: "2 * m * 10 * h / 5" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "J", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[3],
          text: X((w) => w("Kütlesi m = {m} kg olan bir bowling topu (dolu, homojen küre; I = (2/5)·m·r²), top dönüş rafının h = {h} m yüksekliğindeki eğimli bölümünün tepesinden ilk hızsız bırakılıyor ve kaymadan yuvarlanarak iniyor (şekil). Top eğimli bölümün dibine ulaştığında dönme kinetik enerjisi kaç J olur? (g = 10 m/s²)",
            "A bowling ball of mass m = {m} kg (a solid uniform sphere; I = (2/5)·m·r²) is released from rest at the top of the sloping part of a ball return rack, h = {h} m high, and rolls down without slipping (figure). What is its rotational kinetic energy, in J, when it reaches the bottom of the slope? (g = 10 m/s²)",
            "Eine Bowlingkugel der Masse m = {m} kg (homogene Vollkugel; I = (2/5)·m·r²) wird oben auf dem h = {h} m hohen schrägen Teil eines Kugelrücklaufs aus der Ruhe losgelassen und rollt ohne zu rutschen hinunter (Abbildung). Wie groß ist ihre Rotationsenergie in J am Ende des schrägen Teils? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — enerji korunumu (küre, ω = v/r): m·g·h = ½·m·v² + ½·(2/5)·m·r²·(v/r)² = (7/10)·m·v² ⇒ v² = 10·g·h/7 = {v2:3} m²/s².",
              "Step 1 — energy conservation (sphere, ω = v/r): m·g·h = ½·m·v² + ½·(2/5)·m·r²·(v/r)² = (7/10)·m·v² ⇒ v² = 10·g·h/7 = {v2:3} m²/s².",
              "Schritt 1 — Energieerhaltung (Kugel, ω = v/r): m·g·h = ½·m·v² + ½·(2/5)·m·r²·(v/r)² = (7/10)·m·v² ⇒ v² = 10·g·h/7 = {v2:3} m²/s²."),
            w("2. adım — dönme kinetik enerjisi: E<sub>dön</sub> = ½·I·ω² = ½·(2/5)·m·v² = (1/5) · {m} · {v2:3} ≈ {ans:1} J (potansiyel enerjinin 2/7'si).",
              "Step 2 — rotational kinetic energy: E<sub>rot</sub> = ½·I·ω² = ½·(2/5)·m·v² = (1/5) · {m} · {v2:3} ≈ {ans:1} J (2/7 of the potential energy).",
              "Schritt 2 — Rotationsenergie: E<sub>rot</sub> = ½·I·ω² = ½·(2/5)·m·v² = (1/5) · {m} · {v2:3} ≈ {ans:1} J (2/7 der Lageenergie)."),
          ]),
        },
        { // k4: basketbol topu (içi boş küre) — pürüzlü rampadan iner, buzlu rampada yalnız öteleme enerjisi yüksekliğe döner
          vars: { h: { values: [60, 75, 90, 120, 150] },
            ans: "3 * h / 5", d1x: "h", d2x: "5 * h / 7", d3x: "2 * h / 5", d4x: "h / 2" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 0), yd("ans", 0)],
          answer: "ans", unit: "cm", decimals: 0,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[4],
          text: X((w) => w("Bir basketbol topu (ince cidarlı, içi boş küre; I = (2/3)·m·r²), spor salonunda h = {h} cm yüksekliğindeki pürüzlü bir rampadan ilk hızsız bırakılıyor ve kaymadan yuvarlanarak yatay zemine iniyor. Top sonra yüzeyi buzla kaplı, sürtünmesiz bir rampaya çıkıyor; bu rampada dönme hızı değişmiyor (şekil). Top buzlu rampada en çok kaç cm yükselir?",
            "A basketball (a thin-walled hollow sphere; I = (2/3)·m·r²) is released from rest on a rough ramp h = {h} cm high in a sports hall and rolls down without slipping onto the level floor. It then runs up an ice-covered, frictionless ramp, on which its spin does not change (figure). What maximum height, in cm, does the ball reach on the icy ramp?",
            "Ein Basketball (dünnwandige Hohlkugel; I = (2/3)·m·r²) wird in einer Sporthalle auf einer rauen, h = {h} cm hohen Rampe aus der Ruhe losgelassen und rollt ohne zu rutschen auf den waagerechten Boden. Danach rollt er eine vereiste, reibungsfreie Rampe hinauf, auf der sich seine Drehung nicht ändert (Abbildung). Welche größte Höhe in cm erreicht der Ball auf der Eisrampe?")),
          steps: X((w) => [
            w("1. adım — pürüzlü rampada enerji korunumu: m·g·h = ½·m·v² + ½·(2/3)·m·v² = (5/6)·m·v² ⇒ öteleme enerjisi ½·m·v² = (3/5)·m·g·h, dönme enerjisi (2/5)·m·g·h.",
              "Step 1 — energy conservation on the rough ramp: m·g·h = ½·m·v² + ½·(2/3)·m·v² = (5/6)·m·v² ⇒ translational energy ½·m·v² = (3/5)·m·g·h, rotational energy (2/5)·m·g·h.",
              "Schritt 1 — Energieerhaltung auf der rauen Rampe: m·g·h = ½·m·v² + ½·(2/3)·m·v² = (5/6)·m·v² ⇒ Translationsenergie ½·m·v² = (3/5)·m·g·h, Rotationsenergie (2/5)·m·g·h."),
            w("2. adım — sürtünmesiz rampada topa tork etki etmez, dönme enerjisi değişmez; yalnız öteleme enerjisi potansiyel enerjiye dönüşür: m·g·h' = (3/5)·m·g·h ⇒ h' = 0,6 · {h} = {ans:0} cm.",
              "Step 2 — on the frictionless ramp no torque acts on the ball, so its rotational energy stays; only the translational energy turns into potential energy: m·g·h' = (3/5)·m·g·h ⇒ h' = 0.6 · {h} = {ans:0} cm.",
              "Schritt 2 — auf der reibungsfreien Rampe wirkt kein Drehmoment, die Rotationsenergie bleibt; nur die Translationsenergie wird zu Lageenergie: m·g·h' = (3/5)·m·g·h ⇒ h' = 0,6 · {h} = {ans:0} cm."),
          ]),
        },
        { // k5: kâğıt rulosu (dolu silindir) masa üstü rampadan iner, masanın kenarından yatay atış
          vars: { h: { values: [0.2, 0.3, 0.4, 0.45, 0.6] }, H: { values: [0.75, 0.8, 0.9, 1] },
            v: "sqrt(40 * h / 3)", t: "sqrt(2 * H / 10)", ans: "v * t", d1x: "sqrt(20 * h) * t", d2x: "sqrt(10 * h) * t", d3x: "v * sqrt(H / 10)", d4x: "v * 2 * H / 10" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "m", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[5],
          text: X((w) => w("Sıkıca sarılmış bir kâğıt rulosu (dolu, homojen silindir kabul ediniz; I = ½·m·r²), yüksekliği H = {H} m olan bir masanın üstündeki h = {h} m yüksekliğindeki küçük bir rampadan ilk hızsız bırakılıyor. Rulo kaymadan yuvarlanarak iniyor, masanın yatay yüzeyinde aynı süratle ilerliyor ve masanın kenarından yatay olarak fırlıyor (şekil). Rulo, masanın kenarından yatayda kaç m uzağa düşer? (g = 10 m/s², hava direnci önemsiz)",
            "A tightly wound roll of paper (treat it as a solid uniform cylinder; I = ½·m·r²) is released from rest on a small ramp h = {h} m high standing on a table of height H = {H} m. The roll rolls down without slipping, moves on across the level table top at the same speed and leaves the edge of the table horizontally (figure). How far from the edge of the table, horizontally, in m, does the roll land? (g = 10 m/s², air resistance negligible)",
            "Eine fest gewickelte Papierrolle (als homogener Vollzylinder betrachten; I = ½·m·r²) wird auf einer kleinen, h = {h} m hohen Rampe auf einem Tisch der Höhe H = {H} m aus der Ruhe losgelassen. Sie rollt ohne zu rutschen hinunter, bewegt sich mit gleicher Geschwindigkeit über die waagerechte Tischplatte und verlässt die Tischkante waagerecht (Abbildung). In welchem waagerechten Abstand von der Tischkante in m landet die Rolle? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — rampada enerji korunumu: m·g·h = ½·m·v² + ½·(½·m·r²)·(v/r)² = ¾·m·v² ⇒ v = √(4·g·h/3) = √(4 · 10 · {h} / 3) ≈ {v:3} m/s.",
              "Step 1 — energy conservation on the ramp: m·g·h = ½·m·v² + ½·(½·m·r²)·(v/r)² = ¾·m·v² ⇒ v = √(4·g·h/3) = √(4 · 10 · {h} / 3) ≈ {v:3} m/s.",
              "Schritt 1 — Energieerhaltung auf der Rampe: m·g·h = ½·m·v² + ½·(½·m·r²)·(v/r)² = ¾·m·v² ⇒ v = √(4·g·h/3) = √(4 · 10 · {h} / 3) ≈ {v:3} m/s."),
            w("2. adım — yatay atış: H = ½·g·t² ⇒ t = √(2 · {H} / 10) ≈ {t:3} s; x = v·t ≈ {v:3} · {t:3} ≈ {ans:2} m.",
              "Step 2 — horizontal launch: H = ½·g·t² ⇒ t = √(2 · {H} / 10) ≈ {t:3} s; x = v·t ≈ {v:3} · {t:3} ≈ {ans:2} m.",
              "Schritt 2 — waagerechter Wurf: H = ½·g·t² ⇒ t = √(2 · {H} / 10) ≈ {t:3} s; x = v·t ≈ {v:3} · {t:3} ≈ {ans:2} m."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-agir-makara-zor: kütleli makara — Newton + tork denklemleri (ivme) + ikinci adım ----------
  { // aile tork-agir-makara
    const { X, FC } = QB.ORTAK;
    const blok = (f, x, y, w, h, et) => f.rect(x, y, w, h, "obj", 2) + f.text(x + w / 2, y + h / 2, et, { halo: true, cls: "b" });
    const figs = {
      1: (v, f) => { // kuyu çıkrığı (önden): tambur, ip, kova, su yüzeyi
        const s = f.svg(340, 210), yg = 74;
        let sar = ""; for (let x = 124; x < 218; x += 8) sar += f.line(x, 30, x + 4, 50, "thin");
        s.add(f.ground(10, 128, yg), f.ground(212, 330, yg), f.rect(128, yg, 10, 132, "obj"), f.rect(202, yg, 10, 132, "obj"), f.rect(138, 184, 64, 22, "liq"), f.line(138, 184, 202, 184, "liq-edge"),
          f.rect(108, 22, 10, yg - 22, "obj"), f.rect(222, 22, 10, yg - 22, "obj"), f.rect(118, 28, 104, 24, "obj", 4), sar, f.line(232, 40, 248, 40, "ln thick"), f.line(248, 40, 248, 56, "ln thick"),
          f.line(170, 52, 170, 88), f.nesne("bucket", 155, 86, 30, 28, ""), f.text(170, 14, "M", { halo: true, cls: "b" }), f.text(150, 104, "m", { a: "end", halo: true, cls: "b" }),
          f.line(186, 114, 226, 114, "dash"), f.line(202, 184, 226, 184, "dash"), f.dimV(222, 114, 184, "H = " + f.n(v.H) + " m", false, true));
        lejant(f, s, 14, 26, ["M = " + f.n(v.M) + " kg", "m = " + f.n(v.m) + " kg"], 20);
        return s;
      },
      2: (v, f) => { // Atwood: tavana asılı disk makara, iki asılı kütle
        const s = f.svg(340, 220), cx = 150, cy = 56, R = 28;
        s.add(f.tavan(110, 190, 12), f.line(cx, 12, cx, cy), f.circle(cx, cy, R, "obj"), f.circle(cx, cy, 4, "obj"), f.line(cx, cy, cx + R, cy, "thin"), f.text(cx + R / 2, cy - 9, "r", { halo: true, size: 12 }),
          f.line(cx - R, cy, cx - R, 112), blok(f, cx - R - 20, 112, 40, 32, "m_1"), f.line(cx + R, cy, cx + R, 150), blok(f, cx + R - 22, 150, 44, 40, "m_2"),
          f.path(`M ${cx - 20} ${cy - 34} A 40 40 0 0 1 ${cx + 20} ${cy - 34}`, "acc"), f.text(cx - 40, cy - 30, "ω = ?", { a: "end", halo: true, cls: "b" }));
        lejant(f, s, 232, 60, ["m_1 = " + f.n(v.m1) + " kg", "m_2 = " + f.n(v.m2) + " kg", "M = " + f.n(v.M) + " kg", "r = " + f.n(v.r * 100) + " cm", "t = " + f.n(v.t) + " s"], 22);
        return s;
      },
      3: (v, f) => { // sürtünmesiz masa + kenardaki disk makara + asılı yük
        const s = f.svg(340, 220), yt = 92, px = 252, py = yt - 16, R = 16;
        s.add(f.rect(20, yt, px - 20, 10, "obj"), f.rect(30, yt + 10, 10, 108, "obj"), f.rect(px - 30, yt + 10, 10, 108, "obj"), f.line(10, 210, 330, 210),
          f.line(px - 6, yt, px, py), f.circle(px, py, R, "obj"), f.circle(px, py, 3, "obj"),
          blok(f, 70, yt - 34, 54, 34, "m_1"), f.line(124, py - R, px, py - R), f.line(px + R, py, px + R, 134), blok(f, px + R - 20, 134, 40, 34, "m_2"),
          f.text(px - 4, py - R - 14, "T_1", { a: "end", halo: true, size: 12 }), f.text(px + R + 6, py + 26, "T_2", { a: "start", halo: true, size: 12 }), f.text(px - 22, py + 2, "M", { a: "end", halo: true, cls: "b" }));
        lejant(f, s, 14, 20, ["m_1 = " + f.n(v.m1) + " kg", "m_2 = " + f.n(v.m2) + " kg", "M = " + f.n(v.M) + " kg"], 20);
        return s;
      },
      4: (v, f) => { // duvara takılı mil, yo-yo biçimli makara, göbekten çözülen ip
        const s = f.svg(340, 210), cx = 110, cy = 70, Rf = 44, rp = 14 + v.r * 60;
        s.add(f.duvar(24, 20, 200, -1), f.line(24, 40, cx - 6, cy - 4, "ln thick"), f.line(24, 100, cx - 6, cy + 4, "ln thick"),
          f.circle(cx, cy, Rf, "obj"), f.circle(cx, cy, rp), f.circle(cx, cy, 4, "obj"), f.line(cx, cy, cx - rp, cy, "thin"), f.text(cx - rp / 2, cy - 9, "r", { halo: true, size: 12 }),
          f.line(cx + rp, cy, cx + rp, 140), blok(f, cx + rp - 18, 140, 36, 30, "m"), f.arrow(cx + rp + 30, 142, cx + rp + 30, 190, "acc", 8), f.text(cx + rp + 36, 166, "y = ?", { a: "start", halo: true, cls: "b" }));
        lejant(f, s, 196, 40, ["I = " + f.n(v.I) + " kg·m²", "r = " + f.n(v.r * 100) + " cm", "m = " + f.n(v.m) + " kg", "t = " + f.n(v.t) + " s"], 22);
        return s;
      },
      5: (v, f) => { // çatı kenarındaki kurtarma çıkrığı (ince cidarlı tambur), halatla inen tatbikat mankeni
        const s = f.svg(340, 220), xr = 150, yr = 54, cx = 166, cy = 34, R = 18;
        s.add(f.rect(20, yr, xr - 20, 160, "obj"), f.line(10, 214, 330, 214), f.rect(cx - 4, cy, 8, yr - cy, "obj"), f.circle(cx, cy, R, "obj"), f.circle(cx, cy, R - 3, "thin"), f.circle(cx, cy, 3, "obj"),
          f.line(cx + R, cy, cx + R, 104), f.line(cx + R - 8, 104, cx + R + 8, 104), f.kisi(cx + R, 166, 60, 1), f.line(cx + R, 104, cx + R, 110),
          f.text(cx + R + 10, 80, "T = ?", { a: "start", halo: true, cls: "b" }), f.text(cx - R - 6, cy - 10, "M", { a: "end", halo: true, cls: "b" }), f.text(cx + R - 16, 150, "m", { a: "end", halo: true, cls: "b" }));
        lejant(f, s, 230, 40, ["M = " + f.n(v.M) + " kg", "m = " + f.n(v.m) + " kg"], 22);
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-agir-makara-zor", subject: "fizik", topic: "tork", grade: 12, level: 3,
      aile: "tork-agir-makara", outcome: "FİZ.12.1.5",
      celdiriciIsaret: true,
      unit: "s", decimals: 2,
      scenarios: [
        { // k1: kuyu çıkrığı (dolu silindir tambur) — kovanın ivmesi, sonra su yüzeyine iniş süresi
          vars: { M: { values: [8, 10, 12, 16] }, m: { values: [2, 3, 4] }, H: { values: [6, 8, 10, 12] },
            a: "m * 10 / (m + M / 2)", ans: "sqrt(2 * H / a)", d1x: "sqrt(2 * H / 10)", d2x: "sqrt(2 * H * (m + M) / (10 * m))", d3x: "sqrt(H / a)", d4x: "sqrt(2 * H * M / (10 * m))" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "s", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[1],
          text: X((w) => w("Bir kuyu çıkrığının tamburu, kütlesi M = {M} kg olan dolu, homojen bir silindirdir (I = ½·M·r²) ve sürtünmesiz bir mil çevresinde dönebilir. Tambura sarılı hafif ipin ucundaki m = {m} kg kütleli boş kova, kuyunun ağzında durgun hâlden serbest bırakılıyor; ip tamburda kaymadan çözülüyor (şekil). Kova, H = {H} m aşağıdaki su yüzeyine kaç saniyede ulaşır? (g = 10 m/s²)",
            "The drum of a well windlass is a solid uniform cylinder of mass M = {M} kg (I = ½·M·r²) that can turn about a frictionless axle. An empty bucket of mass m = {m} kg on the end of a light rope wound on the drum is released from rest at the mouth of the well; the rope unwinds without slipping on the drum (figure). How many seconds does the bucket take to reach the water surface H = {H} m below? (g = 10 m/s²)",
            "Die Trommel einer Brunnenwinde ist ein homogener Vollzylinder der Masse M = {M} kg (I = ½·M·r²), der sich um eine reibungsfreie Achse drehen kann. Ein leerer Eimer der Masse m = {m} kg am Ende eines leichten, auf die Trommel gewickelten Seils wird an der Brunnenöffnung aus der Ruhe losgelassen; das Seil wickelt sich ohne zu rutschen ab (Abbildung). Nach wie vielen Sekunden erreicht der Eimer die H = {H} m tiefer liegende Wasseroberfläche? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — kova: m·g − T = m·a; tambur: T·r = I·α = ½·M·r²·(a/r) ⇒ T = ½·M·a. Toplanınca m·g = (m + M/2)·a ⇒ a = {m} · 10 / ({m} + {=M/2}) ≈ {a:3} m/s².",
              "Step 1 — bucket: m·g − T = m·a; drum: T·r = I·α = ½·M·r²·(a/r) ⇒ T = ½·M·a. Adding: m·g = (m + M/2)·a ⇒ a = {m} · 10 / ({m} + {=M/2}) ≈ {a:3} m/s².",
              "Schritt 1 — Eimer: m·g − T = m·a; Trommel: T·r = I·α = ½·M·r²·(a/r) ⇒ T = ½·M·a. Addiert: m·g = (m + M/2)·a ⇒ a = {m} · 10 / ({m} + {=M/2}) ≈ {a:3} m/s²."),
            w("2. adım — durgun hâlden sabit ivmeyle: H = ½·a·t² ⇒ t = √(2 · {H} / {a:3}) ≈ {ans:2} s.",
              "Step 2 — from rest with constant acceleration: H = ½·a·t² ⇒ t = √(2 · {H} / {a:3}) ≈ {ans:2} s.",
              "Schritt 2 — aus der Ruhe mit konstanter Beschleunigung: H = ½·a·t² ⇒ t = √(2 · {H} / {a:3}) ≈ {ans:2} s."),
          ]),
        },
        { // k2: Atwood (disk makara) — ivme, sonra t saniye sonraki açısal hız
          vars: { m1: { values: [2, 3, 4] }, m2: { values: [3, 4, 5, 6] }, M: { values: [2, 4, 6] }, r: { values: [0.1, 0.15, 0.2] }, t: { values: [1, 1.5, 2] },
            a: "(m2 - m1) * 10 / (m1 + m2 + M / 2)", ans: "a * t / r", d1x: "(m2 - m1) * 10 / (m1 + m2) * t / r", d2x: "(m2 - m1) * 10 / (m1 + m2 + M) * t / r", d3x: "a * t", d4x: "a * t / (2 * r)" },
          where: ["m2 > m1", "ans <= 120", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 1), yd("ans", 1)],
          answer: "ans", unit: "rad/s", decimals: 1,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[2],
          text: X((w) => w("Bir Atwood düzeneğinde tavana asılı, sürtünmesiz dönebilen makara; kütlesi M = {M} kg, yarıçapı r = {=100*r} cm olan dolu, homojen bir disktir (I = ½·M·r²). Makaradan kaymadan geçen hafif ipin uçlarında m<sub>1</sub> = {m1} kg ve m<sub>2</sub> = {m2} kg kütleli cisimler asılıdır (şekil). Sistem durgun hâlden serbest bırakıldıktan t = {t} s sonra makaranın açısal hızı kaç rad/s olur? (g = 10 m/s²)",
            "In an Atwood machine the pulley, hung from the ceiling and turning without friction, is a solid uniform disc of mass M = {M} kg and radius r = {=100*r} cm (I = ½·M·r²). Bodies of mass m<sub>1</sub> = {m1} kg and m<sub>2</sub> = {m2} kg hang from the ends of a light rope that runs over the pulley without slipping (figure). What is the pulley's angular speed, in rad/s, t = {t} s after the system is released from rest? (g = 10 m/s²)",
            "Bei einer Atwood-Maschine ist die an der Decke hängende, reibungsfrei drehbare Rolle eine homogene Scheibe der Masse M = {M} kg und des Radius r = {=100*r} cm (I = ½·M·r²). An den Enden eines leichten Seils, das ohne zu rutschen über die Rolle läuft, hängen Körper der Massen m<sub>1</sub> = {m1} kg und m<sub>2</sub> = {m2} kg (Abbildung). Wie groß ist die Winkelgeschwindigkeit der Rolle in rad/s, t = {t} s nachdem das System aus der Ruhe losgelassen wurde? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — m<sub>2</sub>: m<sub>2</sub>·g − T<sub>2</sub> = m<sub>2</sub>·a; m<sub>1</sub>: T<sub>1</sub> − m<sub>1</sub>·g = m<sub>1</sub>·a; makara: (T<sub>2</sub> − T<sub>1</sub>)·r = ½·M·r²·(a/r). Toplanınca a = (m<sub>2</sub> − m<sub>1</sub>)·g / (m<sub>1</sub> + m<sub>2</sub> + M/2) = {=(m2-m1)*10} / {=m1+m2+M/2} ≈ {a:3} m/s².",
              "Step 1 — m<sub>2</sub>: m<sub>2</sub>·g − T<sub>2</sub> = m<sub>2</sub>·a; m<sub>1</sub>: T<sub>1</sub> − m<sub>1</sub>·g = m<sub>1</sub>·a; pulley: (T<sub>2</sub> − T<sub>1</sub>)·r = ½·M·r²·(a/r). Adding: a = (m<sub>2</sub> − m<sub>1</sub>)·g / (m<sub>1</sub> + m<sub>2</sub> + M/2) = {=(m2-m1)*10} / {=m1+m2+M/2} ≈ {a:3} m/s².",
              "Schritt 1 — m<sub>2</sub>: m<sub>2</sub>·g − T<sub>2</sub> = m<sub>2</sub>·a; m<sub>1</sub>: T<sub>1</sub> − m<sub>1</sub>·g = m<sub>1</sub>·a; Rolle: (T<sub>2</sub> − T<sub>1</sub>)·r = ½·M·r²·(a/r). Addiert: a = (m<sub>2</sub> − m<sub>1</sub>)·g / (m<sub>1</sub> + m<sub>2</sub> + M/2) = {=(m2-m1)*10} / {=m1+m2+M/2} ≈ {a:3} m/s²."),
            w("2. adım — açısal ivme α = a / r sabittir: ω = α·t = {a:3} · {t} / {r} ≈ {ans:1} rad/s.",
              "Step 2 — the angular acceleration α = a / r is constant: ω = α·t = {a:3} · {t} / {r} ≈ {ans:1} rad/s.",
              "Schritt 2 — die Winkelbeschleunigung α = a / r ist konstant: ω = α·t = {a:3} · {t} / {r} ≈ {ans:1} rad/s."),
          ]),
        },
        { // k3: masa + kenardaki disk makara — ivme, sonra makaranın iki yanındaki gerilme farkı
          vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [1, 2, 3] }, M: { values: [1, 2, 3, 4] },
            a: "m2 * 10 / (m1 + m2 + M / 2)", ans: "M * a / 2", d1x: "M * a", d2x: "M / 2 * m2 * 10 / (m1 + m2)", d3x: "m2 * (10 - a)", d4x: "m1 * a" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "N", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[3],
          text: X((w) => w("Sürtünmesiz yatay bir masanın üzerindeki m<sub>1</sub> = {m1} kg kütleli blok, hafif bir iple masanın kenarındaki makaradan geçip ucundaki m<sub>2</sub> = {m2} kg kütleli asılı yüke bağlıdır. Makara, kütlesi M = {M} kg olan dolu, homojen bir disktir (I = ½·M·r²), sürtünmesiz döner ve ip makarada kaymaz (şekil). Sistem serbest bırakıldığında ipin düşey kısmındaki gerilme (T<sub>2</sub>) ile yatay kısmındaki gerilme (T<sub>1</sub>) arasındaki fark kaç N olur? (g = 10 m/s²)",
            "A block of mass m<sub>1</sub> = {m1} kg on a frictionless horizontal table is tied to a light rope that runs over a pulley at the table's edge to a hanging load of mass m<sub>2</sub> = {m2} kg. The pulley is a solid uniform disc of mass M = {M} kg (I = ½·M·r²), turns without friction, and the rope does not slip on it (figure). When the system is released, what is the difference, in N, between the tension in the vertical part of the rope (T<sub>2</sub>) and in its horizontal part (T<sub>1</sub>)? (g = 10 m/s²)",
            "Ein Klotz der Masse m<sub>1</sub> = {m1} kg auf einem reibungsfreien waagerechten Tisch ist mit einem leichten Seil verbunden, das über eine Rolle an der Tischkante zu einer hängenden Last der Masse m<sub>2</sub> = {m2} kg führt. Die Rolle ist eine homogene Scheibe der Masse M = {M} kg (I = ½·M·r²), dreht sich reibungsfrei, und das Seil rutscht nicht auf ihr (Abbildung). Um wie viel N unterscheiden sich nach dem Loslassen die Seilkraft im senkrechten Teil (T<sub>2</sub>) und im waagerechten Teil (T<sub>1</sub>)? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — blok: T<sub>1</sub> = m<sub>1</sub>·a; yük: m<sub>2</sub>·g − T<sub>2</sub> = m<sub>2</sub>·a; makara: (T<sub>2</sub> − T<sub>1</sub>)·r = ½·M·r²·(a/r). Toplanınca a = m<sub>2</sub>·g / (m<sub>1</sub> + m<sub>2</sub> + M/2) = {=m2*10} / {=m1+m2+M/2} ≈ {a:3} m/s².",
              "Step 1 — block: T<sub>1</sub> = m<sub>1</sub>·a; load: m<sub>2</sub>·g − T<sub>2</sub> = m<sub>2</sub>·a; pulley: (T<sub>2</sub> − T<sub>1</sub>)·r = ½·M·r²·(a/r). Adding: a = m<sub>2</sub>·g / (m<sub>1</sub> + m<sub>2</sub> + M/2) = {=m2*10} / {=m1+m2+M/2} ≈ {a:3} m/s².",
              "Schritt 1 — Klotz: T<sub>1</sub> = m<sub>1</sub>·a; Last: m<sub>2</sub>·g − T<sub>2</sub> = m<sub>2</sub>·a; Rolle: (T<sub>2</sub> − T<sub>1</sub>)·r = ½·M·r²·(a/r). Addiert: a = m<sub>2</sub>·g / (m<sub>1</sub> + m<sub>2</sub> + M/2) = {=m2*10} / {=m1+m2+M/2} ≈ {a:3} m/s²."),
            w("2. adım — makaranın tork denkleminden T<sub>2</sub> − T<sub>1</sub> = ½·M·a = {=M/2} · {a:3} ≈ {ans:2} N (T<sub>1</sub> ≈ {=m1*a:2} N, T<sub>2</sub> ≈ {=m2*(10-a):2} N).",
              "Step 2 — from the pulley's torque equation T<sub>2</sub> − T<sub>1</sub> = ½·M·a = {=M/2} · {a:3} ≈ {ans:2} N (T<sub>1</sub> ≈ {=m1*a:2} N, T<sub>2</sub> ≈ {=m2*(10-a):2} N).",
              "Schritt 2 — aus der Drehmomentgleichung der Rolle T<sub>2</sub> − T<sub>1</sub> = ½·M·a = {=M/2} · {a:3} ≈ {ans:2} N (T<sub>1</sub> ≈ {=m1*a:2} N, T<sub>2</sub> ≈ {=m2*(10-a):2} N)."),
          ]),
        },
        { // k4: yo-yo biçimli makara (verilen I), sabit mil — ivme, sonra t sürede düşülen yol
          vars: { I: { values: [0.02, 0.03, 0.04, 0.05, 0.08] }, r: { values: [0.1, 0.15, 0.2] }, m: { values: [0.5, 1, 1.5, 2] }, t: { values: [1, 1.5, 2] },
            k: "I / (r * r)", a: "m * 10 / (m + k)", ans: "a * t * t / 2", d1x: "5 * t * t", d2x: "a * t * t", d3x: "m * 10 / (m + I / r) * t * t / 2", d4x: "m * 10 / (m + I) * t * t / 2" },
          where: ["a >= 1", "ans <= 12", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "m", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[4],
          text: X((w) => w("Duvardaki bir desteğe takılı, yatay ve sürtünmesiz bir mil çevresinde dönebilen yo-yo biçimli bir makaranın mile göre eylemsizlik momenti I = {I} kg·m²'dir. Makaranın r = {=100*r} cm yarıçaplı göbeğine hafif bir ip sarılmıştır. İpin ucuna m = {m} kg kütleli bir cisim bağlanıp durgun hâlden serbest bırakılıyor; ip kaymadan çözülüyor (şekil). Cisim t = {t} s sürede kaç m düşer? (g = 10 m/s²)",
            "A yo-yo-shaped spool that can turn about a horizontal, frictionless axle fixed to a wall bracket has a moment of inertia I = {I} kg·m² about the axle. A light string is wound on its hub of radius r = {=100*r} cm. A body of mass m = {m} kg is tied to the end of the string and released from rest; the string unwinds without slipping (figure). How many metres does the body fall in t = {t} s? (g = 10 m/s²)",
            "Eine jojoförmige Spule, die sich um eine waagerechte, reibungsfreie Achse an einer Wandhalterung drehen kann, hat um die Achse das Trägheitsmoment I = {I} kg·m². Auf ihre Nabe mit dem Radius r = {=100*r} cm ist eine leichte Schnur gewickelt. Ein Körper der Masse m = {m} kg wird an das Schnurende gebunden und aus der Ruhe losgelassen; die Schnur wickelt sich ohne zu rutschen ab (Abbildung). Wie viele Meter fällt der Körper in t = {t} s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — cisim: m·g − T = m·a; makara: T·r = I·α = I·a/r ⇒ T = (I/r²)·a, I/r² = {I} / {r}² = {k:2} kg. Toplanınca a = m·g / (m + I/r²) = {=m*10} / ({m} + {k:2}) ≈ {a:3} m/s².",
              "Step 1 — body: m·g − T = m·a; spool: T·r = I·α = I·a/r ⇒ T = (I/r²)·a, I/r² = {I} / {r}² = {k:2} kg. Adding: a = m·g / (m + I/r²) = {=m*10} / ({m} + {k:2}) ≈ {a:3} m/s².",
              "Schritt 1 — Körper: m·g − T = m·a; Spule: T·r = I·α = I·a/r ⇒ T = (I/r²)·a, I/r² = {I} / {r}² = {k:2} kg. Addiert: a = m·g / (m + I/r²) = {=m*10} / ({m} + {k:2}) ≈ {a:3} m/s²."),
            w("2. adım — durgun hâlden: y = ½·a·t² = ½ · {a:3} · {t}² ≈ {ans:2} m.",
              "Step 2 — from rest: y = ½·a·t² = ½ · {a:3} · {t}² ≈ {ans:2} m.",
              "Schritt 2 — aus der Ruhe: y = ½·a·t² = ½ · {a:3} · {t}² ≈ {ans:2} m."),
          ]),
        },
        { // k5: kurtarma çıkrığı (ince cidarlı tambur, I = M·r²) — ivme, sonra halattaki gerilme
          vars: { M: { values: [20, 30, 40, 50] }, m: { values: [60, 70, 80] },
            a: "m * 10 / (m + M)", ans: "M * a", d1x: "m * 10", d2x: "M / 2 * m * 10 / (m + M / 2)", d3x: "m * a", d4x: "m * (10 + a)" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 0), yd("ans", 0)],
          answer: "ans", unit: "N", decimals: 0,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[5],
          text: X((w) => w("Bir yangın tatbikatında, çatı kenarına kurulu kurtarma çıkrığının freni denenmeden önce, tambura sarılı halatın ucundaki m = {m} kg kütleli tatbikat mankeni frensiz olarak serbest bırakılıyor. Tambur, kütlesi M = {M} kg olan ince cidarlı bir silindirdir (kütlesi çevresinde toplanmış; I = M·r²), sürtünmesiz döner ve halat tamburda kaymadan çözülür (şekil). Manken inerken halattaki gerilme kaç N olur? (g = 10 m/s², halatın kütlesi önemsiz)",
            "During a fire drill, before the brake of a rescue winch mounted at the edge of a roof is tested, a training dummy of mass m = {m} kg on the end of the rope wound on its drum is released with the brake off. The drum is a thin-walled cylinder of mass M = {M} kg (mass concentrated at the rim; I = M·r²), turns without friction, and the rope unwinds without slipping (figure). What is the tension in the rope, in N, while the dummy descends? (g = 10 m/s², rope mass negligible)",
            "Bei einer Feuerwehrübung wird vor dem Test der Bremse einer Rettungswinde an einer Dachkante eine Übungspuppe der Masse m = {m} kg am Ende des auf die Trommel gewickelten Seils ungebremst losgelassen. Die Trommel ist ein dünnwandiger Zylinder der Masse M = {M} kg (Masse am Umfang; I = M·r²), dreht sich reibungsfrei, und das Seil wickelt sich ohne zu rutschen ab (Abbildung). Wie groß ist die Seilkraft in N, während die Puppe absinkt? (g = 10 m/s², Seilmasse vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — manken: m·g − T = m·a; tambur: T·r = M·r²·(a/r) ⇒ T = M·a. Toplanınca a = m·g / (m + M) = {=m*10} / {=m+M} ≈ {a:3} m/s².",
              "Step 1 — dummy: m·g − T = m·a; drum: T·r = M·r²·(a/r) ⇒ T = M·a. Adding: a = m·g / (m + M) = {=m*10} / {=m+M} ≈ {a:3} m/s².",
              "Schritt 1 — Puppe: m·g − T = m·a; Trommel: T·r = M·r²·(a/r) ⇒ T = M·a. Addiert: a = m·g / (m + M) = {=m*10} / {=m+M} ≈ {a:3} m/s²."),
            w("2. adım — T = M·a = {M} · {a:3} ≈ {ans:0} N (denetim: m·(g − a) ile aynı; mankenin ağırlığı olan {=m*10} N değerinden küçüktür).",
              "Step 2 — T = M·a = {M} · {a:3} ≈ {ans:0} N (check: equal to m·(g − a); smaller than the dummy's weight of {=m*10} N).",
              "Schritt 2 — T = M·a = {M} · {a:3} ≈ {ans:0} N (Probe: gleich m·(g − a); kleiner als die Gewichtskraft der Puppe von {=m*10} N)."),
          ]),
        },
      ],
    });
  }
})();
