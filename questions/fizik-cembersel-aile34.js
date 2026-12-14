// FİZİK · çembersel hareket (12. sınıf eski program; Maarif 11, FİZ.11.1.10) — kolay ve zor kalıplar (tools/iskelet.js ile açıldı, 2026-12-13; issue #50, aile34).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile34.js) yeniden hesaplar. g = 10 m/s², π = 3 (metinde belirtilir).
// Zor kalıplarda her kurguda iki ayrı fizik adımı vardır; steps ikisini ayrı gösterir.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  // where: cevap ve çeldiriciler d ondalıkta pozitif ve birbirinden farklı; cevap yuvarlamada tam yarıya düşmez
  const ayri = (d, ans, ds) => {
    const K = 10 ** d, R = (e) => `round(${K} * (${e}))`, all = [ans, ...ds], w = all.map((e) => `${R(e)} > 0`);
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) w.push(`${R(all[i])} != ${R(all[j])}`);
    w.push(`abs(${K} * (${ans}) - floor(${K} * (${ans})) - 0.5) > 0.001`);
    return w;
  };
  const yaz = (f, x, y, s, o = {}) => f.text(x, y, s, { halo: true, size: 11, ...o });
  const lej = (f, x, y0, satir, dy = 18) => satir.map((t, i) => yaz(f, x, y0 + i * dy, t, { a: "start" })).join("");
  // etiketsiz yatay ölçü çizgisi (etiket yanına ayrıca yazılır)
  const olcu = (f, x1, x2, y) => f.line(x1, y, x2, y, "thin") + f.line(x1, y - 5, x1, y + 5, "thin") + f.line(x2, y - 5, x2, y + 5, "thin");
  const st2 = (a, b) => X((w) => [w(a[0], a[1], a[2]), w(b[0], b[1], b[2])]);
  const DK = { tr: "dev/dk", en: "rpm", de: "U/min" };
  const dk = (f) => FC(f, " dev/dk", " rpm", " U/min");
  // dönme yönü yayı + ok başı; a1 > a0 saat yönü, a1 < a0 saat yönünün tersi (derece, SVG ekseni)
  const donOk = (f, cx, cy, r, a0, a1) => {
    const R = Math.PI / 180, p = (a) => [cx + r * Math.cos(a * R), cy + r * Math.sin(a * R)], [x0, y0] = p(a0), [x1, y1] = p(a1), sg = a1 > a0 ? 1 : -1;
    const tx = -Math.sin(a1 * R) * sg, ty = Math.cos(a1 * R) * sg, nx = -ty, ny = tx;
    return f.path(`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${sg > 0 ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`, "ln") +
      f.poly([[x1 + tx * 7, y1 + ty * 7], [x1 + nx * 4, y1 + ny * 4], [x1 - nx * 4, y1 - ny * 4]], "head");
  };
  // kasnak (önden): dış çember + göbek + mil
  const kasnak = (f, x, y, r, cls = "obj") => f.circle(x, y, r, cls) + f.circle(x, y, Math.max(2.5, Math.min(5, r * 0.25)), "obj") + f.dot(x, y, 1.5);
  // iki kasnak arasındaki açık kayış/zincir: iki dış teğet
  const kayis = (f, x1, y1, r1, x2, y2, r2) => {
    const d = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), b = Math.acos((r1 - r2) / d);
    return [1, -1].map((s) => { const g = a + s * b; return f.line(x1 + r1 * Math.cos(g), y1 + r1 * Math.sin(g), x2 + r2 * Math.cos(g), y2 + r2 * Math.sin(g)); }).join("");
  };
  // dişli çark (önden): z diş, bölüm yarıçapı r
  const disli = (f, cx, cy, r, z, a0 = 0) => {
    const h = Math.min(4, r * 0.14), T = (2 * Math.PI) / z, p = [];
    for (let i = 0; i < z; i++) {
      const b = a0 + i * T;
      [[0, r - h], [0.25, r - h], [0.35, r + h], [0.65, r + h], [0.75, r - h]].forEach(([u, rr]) => p.push([cx + rr * Math.cos(b + u * T), cy + rr * Math.sin(b + u * T)]));
    }
    return f.poly(p, "obj") + f.circle(cx, cy, Math.max(3, r * 0.22), "obj") + f.dot(cx, cy, 1.5);
  };

  // ---------- fiz12-cembersel-kasnak-kolay: kayış/zincir/değme ile bağlı kasnaklarda r₁·f₁ = r₂·f₂; aynı milde f eşit ----------
  { // aile cembersel-kasnak
    const figs = {
      1: (v, f) => { // bisiklet zinciri: aynakol → arka dişli; 4 px/cm
        const s = f.svg(340, 190), y = 92, x1 = 95, x2 = 255, R1 = 4 * v.r1, R2 = 4 * v.r2;
        s.add(kayis(f, x1, y, R1 + 3, x2, y, R2 + 3), disli(f, x1, y, R1, Math.round(R1 / 2.6)), disli(f, x2, y, R2, Math.round(R2 / 2.6)),
          f.line(x1, y, x1 - 30, y + 58, "ln thick"), f.rect(x1 - 40, y + 56, 20, 6, "obj", 2), donOk(f, x1, y, R1 + 12, 200, 290),
          yaz(f, x1, 18, "n_1 = " + f.$("n1") + dk(f)), yaz(f, x1 + 40, y + R1 + 26, "r_1 = " + f.$("r1") + " cm", { a: "start" }),
          yaz(f, x2, y + R2 + 18, "r_2 = " + f.$("r2") + " cm"), yaz(f, x2, y - R2 - 18, FC(f, "arka dişli", "rear sprocket", "Ritzel"), { cls: "mut", size: 10 }),
          yaz(f, x1 + 40, y + R1 + 44, FC(f, "pedal", "pedal", "Pedal"), { cls: "mut", size: 10, a: "start" }));
        return s;
      },
      2: (v, f) => { // motor → kayış → pompa (pompa kasnağı ölçeksiz, çapı soruluyor)
        const s = f.svg(340, 190), y = 95, x1 = 60, x2 = 240, R1 = 1.5 * v.d1, R2 = 46;
        s.add(kayis(f, x1, y, R1, x2, y, R2), kasnak(f, x1, y, R1), kasnak(f, x2, y, R2), donOk(f, x1, y, R1 + 10, 200, 300),
          yaz(f, x1, 28, "n_1 = " + f.$("n1") + dk(f)), yaz(f, x2, 28, "n_2 = " + f.$("n2") + dk(f)),
          yaz(f, x1, y + R1 + 18, "d_1 = " + f.$("d1") + " cm"), yaz(f, x2, y + R2 + 18, "d_2 = ?"),
          yaz(f, x1, 176, FC(f, "motor", "motor", "Motor"), { cls: "mut", size: 10 }), yaz(f, x2, 176, FC(f, "pompa", "pump", "Pumpe"), { cls: "mut", size: 10 }));
        return s;
      },
      3: (v, f) => { // kenetli iki dişli çark; yarıçap diş sayısıyla orantılı (1,4 px/diş)
        const s = f.svg(340, 190), y = 92, r1 = 1.4 * v.z1, r2 = 1.4 * v.z2, x1 = 30 + r1, x2 = x1 + r1 + r2;
        s.add(disli(f, x1, y, r1, v.z1), disli(f, x2, y, r2, v.z2, Math.PI / v.z2), donOk(f, x1, y, r1 + 10, 200, 300), donOk(f, x2, y, r2 + 10, 300, 210),
          yaz(f, x1, y + r1 + 22, "1"), yaz(f, x2, y + r2 + 20, "2"),
          lej(f, 248, 56, ["z_1 = " + f.$("z1"), "z_2 = " + f.$("z2"), "T_1 = " + f.$("T1") + " s"], 22));
        return s;
      },
      4: (v, f) => { // değen üç silindir K–L–M (yan yana); 3 px/cm
        const s = f.svg(340, 190), y = 95, rK = 3 * v.rK, rL = 3 * v.rL, rM = 3 * v.rM, xK = 16 + rK, xL = xK + rK + rL, xM = xL + rL + rM;
        s.add(kasnak(f, xK, y, rK), kasnak(f, xL, y, rL), kasnak(f, xM, y, rM), donOk(f, xK, y, rK + 9, 200, 300),
          yaz(f, xK, y - rK * 0.55, "K", { cls: "b" }), yaz(f, xL, y - rL - 12, "L", { cls: "b" }), yaz(f, xM, y - rM * 0.55, "M", { cls: "b" }),
          lej(f, 250, 50, ["r_K = " + f.$("rK") + " cm", "r_L = " + f.$("rL") + " cm", "r_M = " + f.$("rM") + " cm", "n_K = " + f.$("nK") + dk(f)], 22));
        return s;
      },
      5: (v, f) => { // ayak pedallı dikiş makinesi: volan → kayış → küçük kasnak; el çarkı aynı milde; 2,5 px/cm
        const s = f.svg(340, 200), xv = 90, yv = 140, Rv = 2.5 * v.r1, xk = 200, yk = 46, Rk = 2.5 * v.r2, Re = 2.5 * v.r3;
        s.add(kayis(f, xv, yv, Rv, xk, yk, Rk), kasnak(f, xv, yv, Rv), f.circle(xk, yk, Re, "ghost"), kasnak(f, xk, yk, Rk), donOk(f, xv, yv, Rv + 10, 200, 290),
          yaz(f, xv, yv + Rv * 0.5, FC(f, "volan", "flywheel", "Schwungrad"), { cls: "mut", size: 10 }),
          yaz(f, xk, yk - Re - 12, FC(f, "el çarkı (aynı mil)", "handwheel (same shaft)", "Handrad (gleiche Welle)"), { cls: "mut", size: 10 }),
          lej(f, 240, 96, ["n_1 = " + f.$("n1") + dk(f), "r_1 = " + f.$("r1") + " cm", "r_2 = " + f.$("r2") + " cm", "r_3 = " + f.$("r3") + " cm"], 20));
        return s;
      },
    };
    const k1a = "n1 * r1 / r2", k1d = ["n1 * r2 / r1", "n1", "n1 * r1 * r1 / (r2 * r2)", "6 * n1 * r1 / r2"];
    const k2a = "d1 * n1 / n2", k2d = ["d1 * n2 / n1", "d1", "d1 * n1 / (2 * n2)", "d1 * sqrt(n1 / n2)"];
    const k3a = "z1 / (z2 * T1)", k3d = ["z2 / (z1 * T1)", "1 / T1", "z1 * T1 / z2", "6 * z1 / (z2 * T1)"];
    const k4a = "nK * rK / rM", k4d = ["nK * rK / rL", "nK * rM / rK", "nK", "nK * rL / rM"];
    const k5a = "n1 * r1 / r2", k5d = ["n1 * r1 / r3", "n1 * r2 / r1", "n1", "n1 * r1 / r2 / 60"];
    const esit = (tr, en, de) => [tr, en, de];
    QB.add({
      id: "fiz12-cembersel-kasnak-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-kasnak", outcome: "FİZ.11.1.10", celdiriciIsaret: true,
      unit: DK, decimals: 1,
      scenarios: [
        { // k1 bisiklet zinciri
          vars: { n1: { values: [60, 72, 90] }, r1: { values: [10, 12] }, r2: { values: [4, 5, 6] } },
          where: ayri(1, k1a, k1d),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir bisikletin pedalları dakikada {n1} devirle çevriliyor. Pedallara bağlı ön dişlinin (aynakol) yarıçapı {r1} cm, zincirle bağlı olduğu arka dişlinin yarıçapı {r2} cm'dir. Zincir kaymadığına göre arka dişli dakikada kaç devir yapar?",
            "The pedals of a bicycle are turned at {n1} revolutions per minute. The front sprocket (chainring) attached to the pedals has a radius of {r1} cm, and the rear sprocket linked to it by the chain has a radius of {r2} cm. If the chain does not slip, how many revolutions per minute does the rear sprocket make?",
            "Die Pedale eines Fahrrads werden mit {n1} Umdrehungen pro Minute gedreht. Das vordere Kettenblatt an den Pedalen hat einen Radius von {r1} cm, das über die Kette verbundene hintere Ritzel einen Radius von {r2} cm. Wie viele Umdrehungen pro Minute macht das Ritzel, wenn die Kette nicht rutscht?")),
          steps: st2(esit("Zincir kaymadığından iki dişlinin çevresindeki noktaların çizgisel süratleri eşittir: 2π·r<sub>1</sub>·f<sub>1</sub> = 2π·r<sub>2</sub>·f<sub>2</sub> ⇒ r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub>.",
            "Since the chain does not slip, points on the rims of both sprockets have equal linear speeds: 2π·r<sub>1</sub>·f<sub>1</sub> = 2π·r<sub>2</sub>·f<sub>2</sub> ⇒ r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub>.",
            "Da die Kette nicht rutscht, haben Punkte am Rand beider Zahnräder dieselbe Bahngeschwindigkeit: 2π·r<sub>1</sub>·f<sub>1</sub> = 2π·r<sub>2</sub>·f<sub>2</sub> ⇒ r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub>."),
            ["n<sub>2</sub> = r<sub>1</sub>·n<sub>1</sub> / r<sub>2</sub> = {r1} · {n1} / {r2} = {=n1*r1/r2:1} dev/dk.", "n<sub>2</sub> = r<sub>1</sub>·n<sub>1</sub> / r<sub>2</sub> = {r1} · {n1} / {r2} = {=n1*r1/r2:1} rpm.", "n<sub>2</sub> = r<sub>1</sub>·n<sub>1</sub> / r<sub>2</sub> = {r1} · {n1} / {r2} = {=n1*r1/r2:1} U/min."]),
        },
        { // k2 motor–pompa kayışı: ters soru (kasnak çapı)
          vars: { n1: { values: [1200, 1500, 1800] }, d1: { values: [8, 10, 12] }, n2: { values: [500, 600, 750] } },
          where: [k2a + " <= 45"].concat(ayri(1, k2a, k2d)),
          answer: k2a, distractors: k2d, unit: "cm", figure: figs[2],
          text: X((w) => w("Bir su pompası, bir elektrik motoruna kayışla bağlıdır. Motor milindeki kasnağın çapı {d1} cm'dir ve motor dakikada {n1} devir yapıyor. Pompanın dakikada {n2} devir yapması isteniyor. Kayış kaymadığına göre pompa milindeki kasnağın çapı kaç cm olmalıdır?",
            "A water pump is connected to an electric motor by a belt. The pulley on the motor shaft has a diameter of {d1} cm and the motor turns at {n1} revolutions per minute. The pump is required to turn at {n2} revolutions per minute. If the belt does not slip, what must the diameter of the pulley on the pump shaft be, in cm?",
            "Eine Wasserpumpe ist über einen Riemen mit einem Elektromotor verbunden. Die Riemenscheibe auf der Motorwelle hat einen Durchmesser von {d1} cm, der Motor dreht sich mit {n1} Umdrehungen pro Minute. Die Pumpe soll sich mit {n2} Umdrehungen pro Minute drehen. Welchen Durchmesser muss die Riemenscheibe auf der Pumpenwelle haben, in cm, wenn der Riemen nicht rutscht?")),
          steps: st2(["Kayış kaymadığında iki kasnağın çevre süratleri eşittir; v = π·d·n olduğundan d<sub>1</sub>·n<sub>1</sub> = d<sub>2</sub>·n<sub>2</sub>.", "If the belt does not slip, both rims have the same speed; since v = π·d·n, d<sub>1</sub>·n<sub>1</sub> = d<sub>2</sub>·n<sub>2</sub>.", "Rutscht der Riemen nicht, haben beide Ränder dieselbe Geschwindigkeit; wegen v = π·d·n gilt d<sub>1</sub>·n<sub>1</sub> = d<sub>2</sub>·n<sub>2</sub>."],
            ["d<sub>2</sub> = d<sub>1</sub>·n<sub>1</sub> / n<sub>2</sub> = {d1} · {n1} / {n2} = {=d1*n1/n2:1} cm. (Daha yavaş dönmesi istenen kasnak daha büyüktür.)", "d<sub>2</sub> = d<sub>1</sub>·n<sub>1</sub> / n<sub>2</sub> = {d1} · {n1} / {n2} = {=d1*n1/n2:1} cm. (The pulley that must turn more slowly is the larger one.)", "d<sub>2</sub> = d<sub>1</sub>·n<sub>1</sub> / n<sub>2</sub> = {d1} · {n1} / {n2} = {=d1*n1/n2:1} cm. (Die langsamer drehende Scheibe ist die größere.)"]),
        },
        { // k3 kenetli dişliler: periyottan frekansa, diş sayısı oranı
          vars: { z1: { values: [12, 15, 18] }, z2: { values: [30, 36, 45] }, T1: { values: [0.2, 0.25, 0.5] } },
          where: ayri(2, k3a, k3d),
          answer: k3a, distractors: k3d, unit: { tr: "tur/s", en: "rev/s", de: "U/s" }, decimals: 2, figure: figs[3],
          text: X((w) => w("Birbirine kenetlenmiş iki dişli çarktan küçüğünde {z1}, büyüğünde {z2} diş vardır (dişlerin boyutu aynıdır). Küçük çark bir tam turunu {T1} s'de tamamlıyor. Büyük çark saniyede kaç tur atar?",
            "Of two meshing gear wheels, the small one has {z1} teeth and the large one {z2} teeth (the teeth are the same size). The small wheel completes one full turn in {T1} s. How many turns per second does the large wheel make?",
            "Von zwei ineinandergreifenden Zahnrädern hat das kleine {z1} und das große {z2} Zähne (die Zähne sind gleich groß). Das kleine Rad vollendet eine volle Umdrehung in {T1} s. Wie viele Umdrehungen pro Sekunde macht das große Rad?")),
          steps: st2(["Küçük çarkın frekansı f<sub>1</sub> = 1/T<sub>1</sub> = {=1/T1:2} tur/s. Kenetli çarklarda birim zamanda değme noktasından geçen diş sayısı eşittir: z<sub>1</sub>·f<sub>1</sub> = z<sub>2</sub>·f<sub>2</sub> (diş sayısı yarıçapla orantılıdır).",
            "The frequency of the small wheel is f<sub>1</sub> = 1/T<sub>1</sub> = {=1/T1:2} rev/s. In meshing wheels the same number of teeth pass the contact point per unit time: z<sub>1</sub>·f<sub>1</sub> = z<sub>2</sub>·f<sub>2</sub> (the number of teeth is proportional to the radius).",
            "Frequenz des kleinen Rads: f<sub>1</sub> = 1/T<sub>1</sub> = {=1/T1:2} U/s. Bei ineinandergreifenden Rädern laufen pro Zeiteinheit gleich viele Zähne durch den Berührpunkt: z<sub>1</sub>·f<sub>1</sub> = z<sub>2</sub>·f<sub>2</sub> (die Zähnezahl ist proportional zum Radius)."],
            ["f<sub>2</sub> = z<sub>1</sub>·f<sub>1</sub> / z<sub>2</sub> = {z1} · {=1/T1:2} / {z2} = {=z1/(z2*T1):2} tur/s.", "f<sub>2</sub> = z<sub>1</sub>·f<sub>1</sub> / z<sub>2</sub> = {z1} · {=1/T1:2} / {z2} = {=z1/(z2*T1):2} rev/s.", "f<sub>2</sub> = z<sub>1</sub>·f<sub>1</sub> / z<sub>2</sub> = {z1} · {=1/T1:2} / {z2} = {=z1/(z2*T1):2} U/s."]),
        },
        { // k4 matbaa: değen üç silindir; ara silindir sonucu değiştirmez
          vars: { rK: { values: [6, 8, 10] }, rL: { values: [4, 5] }, rM: { values: [12, 15, 20] }, nK: { values: [150, 180, 240] } },
          where: ayri(1, k4a, k4d),
          answer: k4a, distractors: k4d, figure: figs[4],
          text: X((w) => w("Bir matbaa makinesinde K, L ve M silindirleri sırayla birbirine değerek kaymadan dönüyor: K, L'ye; L de M'ye değiyor. Yarıçapları r<sub>K</sub> = {rK} cm, r<sub>L</sub> = {rL} cm ve r<sub>M</sub> = {rM} cm'dir. K silindiri dakikada {nK} devir yaptığına göre M silindiri dakikada kaç devir yapar?",
            "In a printing machine the cylinders K, L and M turn in contact one after another without slipping: K touches L, and L touches M. Their radii are r<sub>K</sub> = {rK} cm, r<sub>L</sub> = {rL} cm and r<sub>M</sub> = {rM} cm. If cylinder K makes {nK} revolutions per minute, how many revolutions per minute does cylinder M make?",
            "In einer Druckmaschine drehen sich die Walzen K, L und M nacheinander berührend ohne zu rutschen: K berührt L, und L berührt M. Ihre Radien sind r<sub>K</sub> = {rK} cm, r<sub>L</sub> = {rL} cm und r<sub>M</sub> = {rM} cm. Wenn Walze K {nK} Umdrehungen pro Minute macht, wie viele Umdrehungen pro Minute macht Walze M?")),
          steps: st2(["Değen silindirlerde değme noktasındaki çizgisel süratler eşittir: r<sub>K</sub>·n<sub>K</sub> = r<sub>L</sub>·n<sub>L</sub> = r<sub>M</sub>·n<sub>M</sub>. Bu yüzden ara silindir L'nin yarıçapı sonucu değiştirmez.",
            "For cylinders in contact the linear speeds at the contact points are equal: r<sub>K</sub>·n<sub>K</sub> = r<sub>L</sub>·n<sub>L</sub> = r<sub>M</sub>·n<sub>M</sub>. So the radius of the middle cylinder L does not affect the result.",
            "Bei sich berührenden Walzen sind die Bahngeschwindigkeiten an den Berührpunkten gleich: r<sub>K</sub>·n<sub>K</sub> = r<sub>L</sub>·n<sub>L</sub> = r<sub>M</sub>·n<sub>M</sub>. Der Radius der mittleren Walze L ändert das Ergebnis daher nicht."],
            ["n<sub>M</sub> = r<sub>K</sub>·n<sub>K</sub> / r<sub>M</sub> = {rK} · {nK} / {rM} = {=nK*rK/rM:1} dev/dk.", "n<sub>M</sub> = r<sub>K</sub>·n<sub>K</sub> / r<sub>M</sub> = {rK} · {nK} / {rM} = {=nK*rK/rM:1} rpm.", "n<sub>M</sub> = r<sub>K</sub>·n<sub>K</sub> / r<sub>M</sub> = {rK} · {nK} / {rM} = {=nK*rK/rM:1} U/min."]),
        },
        { // k5 dikiş makinesi: volan → kayış → kasnak; el çarkı aynı milde (aynı frekans)
          vars: { n1: { values: [60, 80, 120] }, r1: { values: [15, 18, 20] }, r2: { values: [2, 2.5, 3] }, r3: { values: [5, 6] } },
          where: ayri(1, k5a, k5d),
          answer: k5a, distractors: k5d, figure: figs[5],
          text: X((w) => w("Ayak pedallı eski bir dikiş makinesinde pedal, yarıçapı r<sub>1</sub> = {r1} cm olan büyük volanı dakikada {n1} devirle döndürüyor. Volan, kayışla makinenin üstündeki r<sub>2</sub> = {r2} cm yarıçaplı küçük kasnağı döndürür. Küçük kasnakla aynı mile r<sub>3</sub> = {r3} cm yarıçaplı el çarkı sabitlenmiştir. Kayış kaymadığına göre el çarkı dakikada kaç devir yapar?",
            "In an old treadle sewing machine the treadle turns the large flywheel of radius r<sub>1</sub> = {r1} cm at {n1} revolutions per minute. The flywheel drives, by a belt, the small pulley of radius r<sub>2</sub> = {r2} cm on top of the machine. A handwheel of radius r<sub>3</sub> = {r3} cm is fixed on the same shaft as the small pulley. If the belt does not slip, how many revolutions per minute does the handwheel make?",
            "Bei einer alten Tretnähmaschine dreht das Trittbrett das große Schwungrad mit dem Radius r<sub>1</sub> = {r1} cm mit {n1} Umdrehungen pro Minute. Das Schwungrad treibt über einen Riemen die kleine Riemenscheibe mit dem Radius r<sub>2</sub> = {r2} cm oben an der Maschine an. Auf derselben Welle wie die kleine Scheibe sitzt ein Handrad mit dem Radius r<sub>3</sub> = {r3} cm. Wie viele Umdrehungen pro Minute macht das Handrad, wenn der Riemen nicht rutscht?")),
          steps: st2(["Kayışla bağlı volan ve küçük kasnakta çevre süratleri eşittir: r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {r1} · {n1} / {r2} = {=n1*r1/r2:1} dev/dk.",
            "The belt-linked flywheel and small pulley have equal rim speeds: r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {r1} · {n1} / {r2} = {=n1*r1/r2:1} rpm.",
            "Schwungrad und kleine Scheibe sind über den Riemen verbunden und haben gleiche Randgeschwindigkeiten: r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {r1} · {n1} / {r2} = {=n1*r1/r2:1} U/min."],
            ["El çarkı küçük kasnakla aynı mildedir; aynı sürede aynı sayıda tur atar, yarıçapı önemli değildir: n<sub>3</sub> = n<sub>2</sub> = {=n1*r1/r2:1} dev/dk.",
              "The handwheel is on the same shaft as the small pulley, so it makes the same number of turns in the same time; its radius does not matter: n<sub>3</sub> = n<sub>2</sub> = {=n1*r1/r2:1} rpm.",
              "Das Handrad sitzt auf derselben Welle wie die kleine Scheibe und macht in gleicher Zeit gleich viele Umdrehungen; sein Radius spielt keine Rolle: n<sub>3</sub> = n<sub>2</sub> = {=n1*r1/r2:1} U/min."]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-dusey-tepe-kolay: düşey çemberin tepesinde dolanma sınırı v = √(g·r) ----------
  { // aile cembersel-dusey-tepe
    const figs = {
      1: (v, f) => { // su dolu kova düşey düzlemde döndürülüyor; 50 px/m
        const s = f.svg(340, 200), yb = 192, h = 80, hx = 110 + 0.35 * h, hy = yb - 0.68 * h, rp = 50 * v.r, ty = hy - rp;
        s.add(f.ground(40, 300, yb), f.kisi(110, yb, h, 1), f.circle(hx, hy, rp, "ghost"), f.line(hx, hy, hx, ty + 16, "thin"),
          f.poly([[hx - 7, ty - 4], [hx + 7, ty - 4], [hx + 11, ty + 16], [hx - 11, ty + 16]], "obj"), f.poly([[hx - 6.6, ty - 2.6], [hx + 6.6, ty - 2.6], [hx + 8.3, ty + 6], [hx - 8.3, ty + 6]], "liq"),
          f.arrow(hx + 16, ty - 12, hx + 64, ty - 12), yaz(f, hx + 70, ty - 12, "v = ?", { a: "start" }), yaz(f, hx + 8, hy - rp / 2 + 6, "r = " + f.$("r") + " m", { a: "start" }));
        return s;
      },
      2: (v, f) => { // lunapark taklası (ölçeksiz; yarıçap soruluyor)
        const s = f.svg(340, 200), cx = 170, cy = 104, R = 72, yz = cy + R;
        s.add(f.line(20, yz, 320, yz, "track"), f.circle(cx, cy, R, "track"), f.rect(cx - 16, cy - R + 2, 32, 12, "obj", 3), f.circle(cx - 9, cy - R + 1, 3), f.circle(cx + 9, cy - R + 1, 3),
          f.arrow(cx + 24, cy - R - 12, cx + 70, cy - R - 12), yaz(f, cx + 76, cy - R - 12, "v = " + f.$("v") + " m/s", { a: "start" }),
          f.dashed(cx, cy, cx + R * 0.71, cy + R * 0.71), f.dot(cx, cy, 2.5), yaz(f, cx + 10, cy + 34, "R = ?", { a: "start" }));
        return s;
      },
      3: (v, f) => { // ölüm küresi (motosiklet); 24 px/m
        const s = f.svg(340, 200), cx = 150, cy = 100, R = 14 * v.R + 10;
        s.add(f.circle(cx, cy, R, "obj"), f.dashed(cx - R, cy, cx + R, cy), f.line(cx, cy + R, cx, 198, "ln thick"),
          f.circle(cx - 11, cy - R + 7, 6), f.circle(cx + 11, cy - R + 7, 6), f.line(cx - 11, cy - R + 13, cx + 11, cy - R + 13), f.circle(cx, cy - R + 20, 4),
          f.dashed(cx, cy, cx + R * 0.71, cy - R * 0.71), f.dot(cx, cy, 2.5), yaz(f, cx + R * 0.36 + 8, cy - R * 0.36 + 6, "R = " + f.$("R") + " m", { a: "start" }),
          yaz(f, cx + 22, cy - R - 9, "v_{min} = ?", { a: "start" }));
        return s;
      },
      4: (v, f) => { // ipe bağlı top; 50 px/m
        const s = f.svg(340, 200), yb = 192, h = 72, hx = 120 + 0.35 * h, hy = yb - 0.68 * h, rp = 50 * v.r;
        s.add(f.ground(40, 300, yb), f.kisi(120, yb, h, 1), f.circle(hx, hy, rp, "ghost"), f.line(hx, hy, hx, hy - rp + 7), f.circle(hx, hy - rp, 7),
          donOk(f, hx, hy, rp + 12, 225, 300), yaz(f, hx + 10, hy - rp / 2, "L = " + f.$("r") + " m", { a: "start" }));
        return s;
      },
      5: (v, f) => { // akrobasi uçağı düşey takla (ölçeksiz)
        const s = f.svg(340, 200), cx = 160, cy = 108, R = 80, ty = cy - R;
        s.add(f.circle(cx, cy, R, "ghost"), f.poly([[cx - 22, ty - 2], [cx + 18, ty - 2], [cx + 24, ty + 3], [cx + 18, ty + 7], [cx - 22, ty + 7]], "obj"), f.poly([[cx - 4, ty + 2], [cx + 6, ty + 2], [cx - 2, ty + 16]], "obj"), f.poly([[cx - 22, ty - 2], [cx - 26, ty - 10], [cx - 18, ty - 2]], "obj"),
          f.arrow(cx + 30, ty - 14, cx + 76, ty - 14), yaz(f, cx + 82, ty - 14, "v = ?", { a: "start" }),
          f.dashed(cx, cy, cx + R * 0.71, cy + R * 0.71), f.dot(cx, cy, 2.5), yaz(f, cx + 12, cy + 46, "r = " + f.$("r") + " m", { a: "start" }));
        return s;
      },
    };
    const k1a = "sqrt(10 * r)", k1d = ["sqrt(20 * r)", "10 * r", "sqrt(40 * r)", "sqrt(50 * r)"];
    const k2a = "v * v / 10", k2d = ["v * v / 20", "v / 10", "v * v / 5", "v * v / 50"];
    const k3a = "3.6 * sqrt(10 * R)", k3d = ["3.6 * sqrt(20 * R)", "sqrt(10 * R)", "sqrt(10 * R) / 3.6", "3.6 * sqrt(40 * R)"];
    const k4a = "60 * sqrt(10 * r) / (6 * r)", k4d = ["60 * sqrt(10 / r)", "sqrt(10 * r) / (6 * r)", "60 * sqrt(20 * r) / (6 * r)", "60 * sqrt(10 * r) / (3 * r)"];
    const k5a = "sqrt(10 * r)", k5d = ["sqrt(20 * r)", "10 * r", "sqrt(r / 10)", "sqrt(50 * r)"];
    QB.add({
      id: "fiz12-cembersel-dusey-tepe-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-dusey-tepe", outcome: "FİZ.11.1.10", celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1 su dolu kova
          vars: { r: { values: [0.8, 0.9, 1] } },
          where: ayri(2, k1a, k1d),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir öğrenci içi su dolu bir kovayı, dönme merkezine (omzuna) uzaklığı {r} m olacak biçimde düşey düzlemde döndürüyor. Kova en üst noktadan geçerken suyun dökülmemesi için kovanın bu noktadaki sürati en az kaç m/s olmalıdır? (g = 10 m/s²)",
            "A student swings a bucket full of water in a vertical plane so that its distance from the centre of rotation (the shoulder) is {r} m. What is the least speed the bucket must have at the top so that the water does not spill, in m/s? (g = 10 m/s²)",
            "Ein Schüler schwingt einen mit Wasser gefüllten Eimer in einer senkrechten Ebene, sodass sein Abstand zum Drehpunkt (der Schulter) {r} m beträgt. Welche Mindestgeschwindigkeit in m/s muss der Eimer am höchsten Punkt haben, damit das Wasser nicht ausläuft? (g = 10 m/s²)")),
          steps: st2(["Tepede suyu çembersel yörüngede tutan kuvvetler ağırlık ve kovanın tabanının itmesidir; sınırda taban kuvveti sıfırdır, merkezcil kuvveti yalnız ağırlık sağlar: m·g = m·v²/r.",
            "At the top the forces keeping the water on its circular path are its weight and the push of the bucket's bottom; at the limit the bottom's force is zero and the weight alone provides the centripetal force: m·g = m·v²/r.",
            "Oben halten Gewichtskraft und Druck des Eimerbodens das Wasser auf der Kreisbahn; im Grenzfall ist die Bodenkraft null und die Gewichtskraft allein liefert die Zentripetalkraft: m·g = m·v²/r."],
            ["v<sub>min</sub> = √(g·r) = √(10 · {r}) = {=sqrt(10*r):2} m/s.", "v<sub>min</sub> = √(g·r) = √(10 · {r}) = {=sqrt(10*r):2} m/s.", "v<sub>min</sub> = √(g·r) = √(10 · {r}) = {=sqrt(10*r):2} m/s."]),
        },
        { // k2 lunapark taklası: ters soru (en büyük yarıçap)
          vars: { v: { values: [10, 12, 15] } },
          where: ayri(1, k2a, k2d),
          answer: k2a, distractors: k2d, unit: "m", decimals: 1, figure: figs[2],
          text: X((w) => w("Lunaparktaki bir vagon, düşey düzlemdeki çember biçimli rayın (taklanın) iç yüzeyinde dolanıyor ve rayın en üst noktasından {v} m/s süratle geçiyor. Vagonun en üst noktada raydan ayrılmaması için taklanın yarıçapı en fazla kaç m olabilir? (Sürtünme yok; g = 10 m/s²)",
            "A car at an amusement park runs on the inside of a circular track loop in a vertical plane and passes the highest point of the track at {v} m/s. What is the largest radius the loop may have so that the car does not leave the track at the top, in m? (No friction; g = 10 m/s²)",
            "Ein Wagen im Freizeitpark fährt auf der Innenseite eines kreisförmigen Loopings in einer senkrechten Ebene und passiert den höchsten Punkt mit {v} m/s. Wie groß darf der Radius des Loopings höchstens sein, damit der Wagen oben nicht von der Schiene abhebt, in m? (Keine Reibung; g = 10 m/s²)")),
          steps: st2(["Tepede ray kuvveti N ≥ 0 olmalıdır: N + m·g = m·v²/R ⇒ m·v²/R ≥ m·g. Gereken merkezcil kuvvet en az ağırlık kadar olmalıdır.",
            "At the top the track force must satisfy N ≥ 0: N + m·g = m·v²/R ⇒ m·v²/R ≥ m·g. The required centripetal force must be at least the weight.",
            "Oben muss die Schienenkraft N ≥ 0 sein: N + m·g = m·v²/R ⇒ m·v²/R ≥ m·g. Die nötige Zentripetalkraft muss mindestens gleich der Gewichtskraft sein."],
            ["R ≤ v²/g = {v}² / 10 = {=v*v/10:1} m; en büyük yarıçap {=v*v/10:1} m.", "R ≤ v²/g = {v}² / 10 = {=v*v/10:1} m; the largest radius is {=v*v/10:1} m.", "R ≤ v²/g = {v}² / 10 = {=v*v/10:1} m; der größte Radius ist {=v*v/10:1} m."]),
        },
        { // k3 ölüm küresi: km/h cinsinden en küçük sürat
          vars: { R: { values: [2.5, 3.6, 4.9] } },
          where: ayri(1, k3a, k3d),
          answer: k3a, distractors: k3d, unit: "km/h", decimals: 1, figure: figs[3],
          text: X((w) => w("Bir sirkteki \"ölüm küresi\" gösterisinde bir motosikletçi, yarıçapı {R} m olan içi boş çelik kürenin içinde düşey bir çember boyunca dolanıyor. Motosikletin kürenin en üst noktasından düşmeden geçebilmesi için bu noktadaki sürati en az kaç km/h olmalıdır? (Motosikleti noktasal kabul edin; g = 10 m/s²)",
            "In a circus \"globe of death\" act a motorcyclist rides around a vertical circle inside a hollow steel sphere of radius {R} m. What is the least speed the motorcycle must have at the highest point of the sphere so that it does not fall, in km/h? (Treat the motorcycle as a point; g = 10 m/s²)",
            "In einer Zirkusnummer „Todeskugel“ fährt ein Motorradfahrer im Inneren einer hohlen Stahlkugel mit dem Radius {R} m auf einem senkrechten Kreis. Welche Mindestgeschwindigkeit in km/h muss das Motorrad am höchsten Punkt der Kugel haben, damit es nicht herunterfällt? (Motorrad als Punkt betrachten; g = 10 m/s²)")),
          steps: st2(["Tepede kürenin tepki kuvveti sıfıra inerken merkezcil kuvveti yalnız ağırlık sağlar: m·g = m·v²/R ⇒ v<sub>min</sub> = √(g·R) = √(10 · {R}) = {=sqrt(10*R):2} m/s.",
            "At the top, when the normal force of the sphere drops to zero, the weight alone provides the centripetal force: m·g = m·v²/R ⇒ v<sub>min</sub> = √(g·R) = √(10 · {R}) = {=sqrt(10*R):2} m/s.",
            "Oben, wenn die Normalkraft der Kugel auf null sinkt, liefert die Gewichtskraft allein die Zentripetalkraft: m·g = m·v²/R ⇒ v<sub>min</sub> = √(g·R) = √(10 · {R}) = {=sqrt(10*R):2} m/s."],
            ["km/h'ye çevirelim (1 m/s = 3,6 km/h): v<sub>min</sub> = {=sqrt(10*R):2} · 3,6 = {=3.6*sqrt(10*R):1} km/h.", "Convert to km/h (1 m/s = 3.6 km/h): v<sub>min</sub> = {=sqrt(10*R):2} · 3.6 = {=3.6*sqrt(10*R):1} km/h.", "In km/h umrechnen (1 m/s = 3,6 km/h): v<sub>min</sub> = {=sqrt(10*R):2} · 3,6 = {=3.6*sqrt(10*R):1} km/h."]),
        },
        { // k4 ipe bağlı top: dakikadaki en az tur sayısı
          vars: { r: { values: [0.4, 0.6, 0.9] } },
          where: ayri(1, k4a, k4d),
          answer: k4a, distractors: k4d, unit: { tr: "tur/dk", en: "rev/min", de: "U/min" }, decimals: 1, figure: figs[4],
          text: X((w) => w("Bir çocuk, {r} m uzunluğundaki hafif bir ipin ucuna bağlı küçük bir topu, elini merkez kabul ederek düşey düzlemde döndürüyor. Topun sabit süratle döndüğünü varsayalım. Top en üst noktadayken ipin gevşememesi için top dakikada en az kaç tur atmalıdır? (g = 10 m/s², π = 3)",
            "A child whirls a small ball tied to the end of a light string {r} m long in a vertical plane, with the hand as the centre. Assume that the ball moves at constant speed. How many turns per minute must the ball make at least so that the string does not go slack when the ball is at the top? (g = 10 m/s², π = 3)",
            "Ein Kind schleudert einen kleinen Ball am Ende einer leichten, {r} m langen Schnur in einer senkrechten Ebene, wobei die Hand der Mittelpunkt ist. Der Ball soll sich mit konstanter Geschwindigkeit bewegen. Wie viele Umdrehungen pro Minute muss der Ball mindestens machen, damit die Schnur am höchsten Punkt nicht durchhängt? (g = 10 m/s², π = 3)")),
          steps: st2(["Tepede ipin gerilmesi T ≥ 0 olmalı; sınırda m·g = m·v²/r ⇒ v<sub>min</sub> = √(g·r) = √(10 · {r}) = {=sqrt(10*r):2} m/s.",
            "At the top the tension must satisfy T ≥ 0; at the limit m·g = m·v²/r ⇒ v<sub>min</sub> = √(g·r) = √(10 · {r}) = {=sqrt(10*r):2} m/s.",
            "Oben muss die Seilkraft T ≥ 0 sein; im Grenzfall m·g = m·v²/r ⇒ v<sub>min</sub> = √(g·r) = √(10 · {r}) = {=sqrt(10*r):2} m/s."],
            ["f = v / (2π·r) = {=sqrt(10*r):2} / (2 · 3 · {r}) = {=sqrt(10*r)/(6*r):3} tur/s; dakikada 60 · f = {=60*sqrt(10*r)/(6*r):1} tur.", "f = v / (2π·r) = {=sqrt(10*r):2} / (2 · 3 · {r}) = {=sqrt(10*r)/(6*r):3} rev/s; per minute 60 · f = {=60*sqrt(10*r)/(6*r):1} turns.", "f = v / (2π·r) = {=sqrt(10*r):2} / (2 · 3 · {r}) = {=sqrt(10*r)/(6*r):3} U/s; pro Minute 60 · f = {=60*sqrt(10*r)/(6*r):1} Umdrehungen."]),
        },
        { // k5 akrobasi uçağı: pilot tepede ağırlıksız
          vars: { r: { values: [250, 360, 490, 640] } },
          where: ayri(0, k5a, k5d),
          answer: k5a, distractors: k5d, decimals: 0, figure: figs[5],
          text: X((w) => w("Bir akrobasi uçağı, düşey düzlemde yarıçapı {r} m olan çembersel bir takla atıyor. Çemberin en üst noktasında pilot koltuğuna hiç kuvvet uygulamıyor (kendini ağırlıksız hissediyor). Uçağın bu noktadaki sürati kaç m/s'dir? (g = 10 m/s²)",
            "An aerobatic aircraft flies a circular loop of radius {r} m in a vertical plane. At the highest point of the circle the pilot exerts no force at all on the seat (feels weightless). What is the speed of the aircraft at this point, in m/s? (g = 10 m/s²)",
            "Ein Kunstflugzeug fliegt einen kreisförmigen Looping mit dem Radius {r} m in einer senkrechten Ebene. Am höchsten Punkt übt der Pilot überhaupt keine Kraft auf den Sitz aus (er fühlt sich schwerelos). Wie groß ist die Geschwindigkeit des Flugzeugs an diesem Punkt, in m/s? (g = 10 m/s²)")),
          steps: st2(["Pilot koltuğa kuvvet uygulamıyorsa koltuğun pilota tepkisi de sıfırdır; tepede pilotu çembersel yörüngede tutan tek kuvvet ağırlığıdır: m·g = m·v²/r.",
            "If the pilot exerts no force on the seat, the seat's reaction on the pilot is also zero; at the top the only force keeping the pilot on the circle is the weight: m·g = m·v²/r.",
            "Übt der Pilot keine Kraft auf den Sitz aus, ist auch die Gegenkraft des Sitzes null; oben hält allein die Gewichtskraft den Piloten auf der Kreisbahn: m·g = m·v²/r."],
            ["v = √(g·r) = √(10 · {r}) = {=sqrt(10*r):0} m/s.", "v = √(g·r) = √(10 · {r}) = {=sqrt(10*r):0} m/s.", "v = √(g·r) = √(10 · {r}) = {=sqrt(10*r):0} m/s."]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-platform-kayma-kolay: dönen yatay yüzeyde kayma sınırı μ·m·g = m·ω²·r ----------
  { // aile cembersel-platform-kayma
    const figs = {
      1: (v, f) => { // pikap: plak üzerinde bozuk para; plak yarıçapı 15 cm = 70 px
        const s = f.svg(340, 190), cx = 130, cy = 98, k = 70 / 15, xp = cx + k * v.r;
        s.add(f.rect(20, 18, 220, 162, "obj", 8), f.circle(cx, cy, 70), f.circle(cx, cy, 22, "thin"), f.dot(cx, cy, 3), donOk(f, cx, cy, 78, 200, 260),
          f.line(222, 34, 188, 128, "ln thick"), f.circle(222, 34, 6), f.circle(xp, cy, 6, "obj"), f.dashed(cx, cy, xp - 6, cy), yaz(f, (cx + xp) / 2, cy - 12, "r = " + f.$("r") + " cm"),
          lej(f, 250, 70, ["μ_s = " + f.$("mu"), FC(f, "n_{maks} = ?", "n_{max} = ?", "n_{max} = ?")], 22));
        return s;
      },
      2: (v, f) => { // pasta döner tablası (yandan); tabla yarıçapı 0,17 m = 100 px
        const s = f.svg(340, 190), cx = 160, k = 600, xc = cx + k * v.r, yt = 110;
        s.add(f.rect(cx - 100, yt, 200, 10, "obj", 2), f.rect(cx - 6, yt + 10, 12, 40), f.rect(cx - 50, yt + 50, 100, 10, "obj", 3), f.ground(40, 280, yt + 60), f.dashed(cx, 40, cx, yt + 60),
          f.rect(xc - 9, yt - 16, 18, 16, "obj", 2), f.path(`M ${xc + 9} ${yt - 12} Q ${xc + 16} ${yt - 8} ${xc + 9} ${yt - 4}`), donOk(f, cx, 46, 20, 200, 330),
          olcu(f, cx, xc, yt - 30), yaz(f, xc + 8, yt - 30, "r = " + f.$("r") + " m", { a: "start" }), yaz(f, 40, 30, "ω = " + f.$("omega") + " rad/s", { a: "start" }));
        return s;
      },
      3: (v, f) => { // döner sahne (üstten); sahne yarıçapı 6 m = 84 px
        const s = f.svg(340, 200), cx = 130, cy = 100, k = 14, xs = cx + k * v.r;
        s.add(f.circle(cx, cy, 84), f.dot(cx, cy, 3), donOk(f, cx, cy, 92, 200, 250), f.rect(xs - 9, cy - 9, 18, 18, "obj", 2), f.line(xs - 9, cy - 9, xs + 9, cy + 9, "thin"), f.line(xs + 9, cy - 9, xs - 9, cy + 9, "thin"),
          f.dashed(cx, cy, xs - 9, cy), yaz(f, (cx + xs) / 2, cy - 14, "r = " + f.$("r") + " m"),
          lej(f, 236, 80, ["μ_s = " + f.$("mu"), FC(f, "T_{min} = ?", "T_{min} = ?", "T_{min} = ?")], 22));
        return s;
      },
      4: (v, f) => { // oyun parkı dönme diski (üstten); çocuğun yeri soruluyor
        const s = f.svg(340, 190), cx = 130, cy = 95, R = 80;
        s.add(f.circle(cx, cy, R), f.circle(cx, cy, 8, "obj"), donOk(f, cx, cy, R + 8, 200, 250),
          ...[0, 90, 180, 270].map((a) => f.line(cx + 8 * Math.cos(a * Math.PI / 180), cy + 8 * Math.sin(a * Math.PI / 180), cx + (R - 10) * Math.cos(a * Math.PI / 180), cy + (R - 10) * Math.sin(a * Math.PI / 180), "thin")),
          f.circle(cx + 34, cy - 34, 9, "obj"), f.dashed(cx, cy, cx + 28, cy - 28), yaz(f, cx + 44, cy - 54, FC(f, "çocuk", "child", "Kind"), { cls: "mut", size: 10 }),
          lej(f, 232, 64, ["ω = " + f.$("omega") + " rad/s", "μ_s = " + f.$("mu"), FC(f, "r_{maks} = ?", "r_{max} = ?", "r_{max} = ?")], 22));
        return s;
      },
      5: (v, f) => { // mikrodalga döner camı (üstten); cam yarıçapı 15 cm = 60 px
        const s = f.svg(340, 190), cx = 130, cy = 95, k = 350, xp = cx + k * v.r;
        s.add(f.rect(30, 14, 200, 162, "obj", 6), f.circle(cx, cy, 64, "thin"), f.dot(cx, cy, 3), f.circle(xp, cy, 18, "obj"), f.circle(xp, cy, 11, "thin"), donOk(f, cx, cy, 70, 200, 250),
          f.dashed(cx, cy, xp, cy), yaz(f, (cx + xp) / 2, cy + 32, "r = " + f.$("r") + " m"),
          lej(f, 240, 80, ["μ_s = " + f.$("mu"), FC(f, "ω_{maks} = ?", "ω_{max} = ?", "ω_{max} = ?")], 22));
        return s;
      },
    };
    const k1a = "10 * sqrt(10 * mu / (r / 100))", k1d = ["sqrt(10 * mu / (r / 100))", "60 * sqrt(10 * mu / (r / 100))", "10 * sqrt(mu / (r / 100))", "10 * sqrt(10 * mu * r / 100)"];
    const k2a = "omega * omega * r / 10", k2d = ["omega * r / 10", "omega * omega * r", "10 / (omega * omega * r)", "omega * omega * r / 20"];
    const k3a = "6 * sqrt(r / (10 * mu))", k3d = ["sqrt(r / (10 * mu))", "6 * r / (10 * mu)", "6 * sqrt(10 * mu / r)", "3 * sqrt(r / (10 * mu))"];
    const k4a = "10 * mu / (omega * omega)", k4d = ["10 * mu / omega", "omega * omega / (10 * mu)", "mu / (omega * omega)", "5 * mu / (omega * omega)"];
    const k5a = "sqrt(10 * mu / r)", k5d = ["10 * mu / r", "sqrt(r / (10 * mu))", "sqrt(mu / r)", "sqrt(10 * mu / r) / 6"];
    const sur = (tr, en, de) => [tr, en, de];
    QB.add({
      id: "fiz12-cembersel-platform-kayma-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-platform-kayma", outcome: "FİZ.11.1.10", celdiriciIsaret: true,
      unit: "rad/s", decimals: 2,
      scenarios: [
        { // k1 pikap: en büyük devir/dk
          vars: { r: { values: [8, 10, 12, 14] }, mu: { values: [0.2, 0.25, 0.3] } },
          where: [k1a + " >= 33", k1a + " <= 80"].concat(ayri(1, k1a, k1d)),
          answer: k1a, distractors: k1d, unit: DK, decimals: 1, figure: figs[1],
          text: X((w) => w("Bir pikabın plağı üzerinde, dönme ekseninden {r} cm uzakta küçük bir bozuk para duruyor. Para ile plak arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olduğuna göre, paranın kaymaması için plak dakikada en fazla kaç devir yapabilir? (g = 10 m/s², π = 3)",
            "A small coin lies on the record of a turntable, {r} cm from the rotation axis. The coefficient of static friction between the coin and the record is μ<sub>s</sub> = {mu}. What is the greatest number of revolutions per minute the record can make without the coin slipping? (g = 10 m/s², π = 3)",
            "Auf der Schallplatte eines Plattenspielers liegt {r} cm von der Drehachse entfernt eine kleine Münze. Die Haftreibungszahl zwischen Münze und Platte ist μ<sub>s</sub> = {mu}. Wie viele Umdrehungen pro Minute darf die Platte höchstens machen, damit die Münze nicht rutscht? (g = 10 m/s², π = 3)")),
          steps: st2(["Parayı çembersel yörüngede tutan kuvvet statik sürtünmedir: m·ω²·r ≤ μ<sub>s</sub>·m·g ⇒ ω<sub>maks</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {=r/100:2}) = {=sqrt(10*mu/(r/100)):2} rad/s.",
            "Static friction keeps the coin on its circular path: m·ω²·r ≤ μ<sub>s</sub>·m·g ⇒ ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {=r/100:2}) = {=sqrt(10*mu/(r/100)):2} rad/s.",
            "Die Haftreibung hält die Münze auf der Kreisbahn: m·ω²·r ≤ μ<sub>s</sub>·m·g ⇒ ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {=r/100:2}) = {=sqrt(10*mu/(r/100)):2} rad/s."],
            ["n = 60·ω / (2π) = 60 · {=sqrt(10*mu/(r/100)):2} / 6 = {=10*sqrt(10*mu/(r/100)):1} dev/dk.", "n = 60·ω / (2π) = 60 · {=sqrt(10*mu/(r/100)):2} / 6 = {=10*sqrt(10*mu/(r/100)):1} rpm.", "n = 60·ω / (2π) = 60 · {=sqrt(10*mu/(r/100)):2} / 6 = {=10*sqrt(10*mu/(r/100)):1} U/min."]),
        },
        { // k2 pasta döner tablası: ters soru (en küçük sürtünme katsayısı)
          vars: { omega: { values: [3, 4, 5] }, r: { values: [0.1, 0.12, 0.15] } },
          where: ayri(2, k2a, k2d),
          answer: k2a, distractors: k2d, unit: "", figure: figs[2],
          text: X((w) => w("Pasta süslemede kullanılan bir döner tabla {omega} rad/s sabit açısal hızla dönüyor. Tablanın üzerinde, dönme ekseninden {r} m uzakta duran bir krema fincanı kaymıyor. Fincan ile tabla arasındaki statik sürtünme katsayısı en az kaç olmalıdır? (g = 10 m/s²)",
            "A turntable used for decorating cakes rotates at a constant angular velocity of {omega} rad/s. A cup of cream standing on it {r} m from the rotation axis does not slip. What must the coefficient of static friction between the cup and the turntable be at least? (g = 10 m/s²)",
            "Ein Drehteller zum Verzieren von Torten dreht sich mit der konstanten Winkelgeschwindigkeit {omega} rad/s. Eine Sahnetasse, die {r} m von der Drehachse entfernt darauf steht, rutscht nicht. Wie groß muss die Haftreibungszahl zwischen Tasse und Teller mindestens sein? (g = 10 m/s²)")),
          steps: st2(sur("Fincanın merkezcil kuvvetini statik sürtünme sağlar: F<sub>mk</sub> = m·ω²·r ≤ μ<sub>s</sub>·m·g; kütle sadeleşir.", "Static friction provides the cup's centripetal force: F<sub>c</sub> = m·ω²·r ≤ μ<sub>s</sub>·m·g; the mass cancels.", "Die Haftreibung liefert die Zentripetalkraft der Tasse: F<sub>Z</sub> = m·ω²·r ≤ μ<sub>s</sub>·m·g; die Masse kürzt sich."),
            ["μ<sub>s</sub> ≥ ω²·r / g = {omega}² · {r} / 10 = {=omega*omega*r/10:2}.", "μ<sub>s</sub> ≥ ω²·r / g = {omega}² · {r} / 10 = {=omega*omega*r/10:2}.", "μ<sub>s</sub> ≥ ω²·r / g = {omega}² · {r} / 10 = {=omega*omega*r/10:2}."]),
        },
        { // k3 döner sahne: en kısa tur süresi
          vars: { r: { values: [3, 4, 5] }, mu: { values: [0.3, 0.4, 0.5] } },
          where: ayri(2, k3a, k3d),
          answer: k3a, distractors: k3d, unit: "s", figure: figs[3],
          text: X((w) => w("Bir tiyatronun döner sahnesinde, dönme ekseninden {r} m uzağa ağır bir dekor sandığı konmuştur. Sandık ile sahne zemini arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olduğuna göre, sandığın kaymaması için sahne bir tam turunu en az kaç saniyede tamamlamalıdır? (g = 10 m/s², π = 3)",
            "On the revolving stage of a theatre a heavy scenery chest stands {r} m from the rotation axis. The coefficient of static friction between the chest and the stage floor is μ<sub>s</sub> = {mu}. What is the shortest time in which the stage may complete one full turn without the chest slipping, in s? (g = 10 m/s², π = 3)",
            "Auf der Drehbühne eines Theaters steht {r} m von der Drehachse entfernt eine schwere Kulissenkiste. Die Haftreibungszahl zwischen Kiste und Bühnenboden ist μ<sub>s</sub> = {mu}. In wie vielen Sekunden darf die Bühne eine volle Umdrehung höchstens schnell vollenden, ohne dass die Kiste rutscht? (g = 10 m/s², π = 3)")),
          steps: st2(["Kayma sınırı: m·ω²·r = μ<sub>s</sub>·m·g ⇒ ω<sub>maks</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):3} rad/s.", "Slipping limit: m·ω²·r = μ<sub>s</sub>·m·g ⇒ ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):3} rad/s.", "Rutschgrenze: m·ω²·r = μ<sub>s</sub>·m·g ⇒ ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):3} rad/s."],
            ["En kısa periyot: T<sub>min</sub> = 2π / ω<sub>maks</sub> = 6 / {=sqrt(10*mu/r):3} = {=6*sqrt(r/(10*mu)):2} s.", "Shortest period: T<sub>min</sub> = 2π / ω<sub>max</sub> = 6 / {=sqrt(10*mu/r):3} = {=6*sqrt(r/(10*mu)):2} s.", "Kürzeste Periode: T<sub>min</sub> = 2π / ω<sub>max</sub> = 6 / {=sqrt(10*mu/r):3} = {=6*sqrt(r/(10*mu)):2} s."]),
        },
        { // k4 oyun parkı dönme diski: en uzak oturma yeri
          vars: { omega: { values: [1.5, 2, 2.5] }, mu: { values: [0.4, 0.5, 0.6] } },
          where: [k4a + " <= 2.2"].concat(ayri(2, k4a, k4d)),
          answer: k4a, distractors: k4d, unit: "m", figure: figs[4],
          text: X((w) => w("Oyun parkındaki yatay bir dönme diski {omega} rad/s sabit açısal hızla dönüyor. Diskin üzerine oturan bir çocuk ile disk arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olduğuna göre, çocuk kaymadan oturabilmek için dönme ekseninden en fazla kaç m uzağa oturabilir? (Çocuğu noktasal kabul edin; g = 10 m/s²)",
            "A horizontal spinning disc in a playground rotates at a constant angular velocity of {omega} rad/s. The coefficient of static friction between a child sitting on it and the disc is μ<sub>s</sub> = {mu}. What is the greatest distance from the rotation axis at which the child can sit without slipping, in m? (Treat the child as a point; g = 10 m/s²)",
            "Eine waagerechte Drehscheibe auf einem Spielplatz dreht sich mit der konstanten Winkelgeschwindigkeit {omega} rad/s. Die Haftreibungszahl zwischen einem darauf sitzenden Kind und der Scheibe ist μ<sub>s</sub> = {mu}. In welchem größten Abstand von der Drehachse kann das Kind sitzen, ohne zu rutschen, in m? (Kind als Punkt betrachten; g = 10 m/s²)")),
          steps: st2(["Merkezcil kuvveti statik sürtünme sağlar: m·ω²·r ≤ μ<sub>s</sub>·m·g; kütle sadeleşir, eksenden uzaklaştıkça gereken kuvvet artar.", "Static friction provides the centripetal force: m·ω²·r ≤ μ<sub>s</sub>·m·g; the mass cancels, and the required force grows with the distance from the axis.", "Die Haftreibung liefert die Zentripetalkraft: m·ω²·r ≤ μ<sub>s</sub>·m·g; die Masse kürzt sich, die nötige Kraft wächst mit dem Abstand zur Achse."],
            ["r<sub>maks</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {omega}² = {=10*mu/(omega*omega):2} m.", "r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {omega}² = {=10*mu/(omega*omega):2} m.", "r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {omega}² = {=10*mu/(omega*omega):2} m."]),
        },
        { // k5 mikrodalga döner camı: en büyük açısal hız
          vars: { r: { values: [0.08, 0.1, 0.12] }, mu: { values: [0.3, 0.4] } },
          where: ayri(2, k5a, k5d),
          answer: k5a, distractors: k5d, figure: figs[5],
          text: X((w) => w("Bir mikrodalga fırının yatay döner camının üzerine, merkezi dönme ekseninden {r} m uzakta olacak biçimde küçük bir tabak konmuştur. Tabak ile cam arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olduğuna göre, tabağın kaymaması için cam en fazla kaç rad/s açısal hızla dönebilir? (Tabağı noktasal kabul edin; g = 10 m/s²)",
            "A small plate is placed on the horizontal turntable glass of a microwave oven so that its centre is {r} m from the rotation axis. The coefficient of static friction between the plate and the glass is μ<sub>s</sub> = {mu}. What is the greatest angular velocity of the glass, in rad/s, at which the plate does not slip? (Treat the plate as a point; g = 10 m/s²)",
            "Auf den waagerechten Drehteller einer Mikrowelle wird ein kleiner Teller so gestellt, dass seine Mitte {r} m von der Drehachse entfernt ist. Die Haftreibungszahl zwischen Teller und Glas ist μ<sub>s</sub> = {mu}. Mit welcher größten Winkelgeschwindigkeit in rad/s darf sich das Glas drehen, ohne dass der Teller rutscht? (Teller als Punkt betrachten; g = 10 m/s²)")),
          steps: st2(sur("Tabağı çembersel yörüngede tutan kuvvet statik sürtünmedir: m·ω²·r ≤ μ<sub>s</sub>·m·g.", "Static friction keeps the plate on its circular path: m·ω²·r ≤ μ<sub>s</sub>·m·g.", "Die Haftreibung hält den Teller auf der Kreisbahn: m·ω²·r ≤ μ<sub>s</sub>·m·g."),
            ["ω<sub>maks</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):2} rad/s.", "ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):2} rad/s.", "ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):2} rad/s."]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-kasnak-zor: adım 1 kasnak/dişli aktarımı, adım 2 başka nicelik (sürat, süre, ivme) ----------
  { // aile cembersel-kasnak
    const figs = {
      1: (v, f) => { // bisiklet (yandan); 150 px/m
        const s = f.svg(340, 200), y = 128, R = 150 * v.R, xa = 30 + R, xo = 170, xf = xo + 90 + R * 0.4, r1 = 1.5 * v.r1, r2 = 1.5 * v.r2, ys = 64;
        s.add(f.ground(10, 330, y + R), f.circle(xa, y, R), f.circle(xf, y, R), kayis(f, xa, y, r2, xo, y, r1), disli(f, xa, y, r2, Math.max(8, Math.round(r2 * 1.3))), disli(f, xo, y, r1, Math.round(r1 * 1.3)),
          f.polyline([[xa, y], [xo - 14, ys], [xo + 60, ys + 2], [xf, y]]), f.line(xa, y, xo, y), f.line(xo, y, xo - 14, ys), f.line(xo, y, xo + 60, ys + 2), f.line(xo - 24, ys - 8, xo - 4, ys - 8, "ln thick"), f.line(xo - 14, ys, xo - 14, ys - 8),
          f.line(xo + 60, ys + 2, xo + 56, ys - 14), f.line(xo + 48, ys - 14, xo + 66, ys - 14, "ln thick"), f.line(xo, y, xo + 16, y + 22, "ln thick"),
          lej(f, 14, 16, ["n = " + f.$("n") + FC(f, " dev/dk (pedal)", " rpm (pedals)", " U/min (Pedale)"), "r_1 = " + f.$("r1") + " cm,  r_2 = " + f.$("r2") + " cm,  R = " + f.$("R") + " m"], 18));
        return s;
      },
      2: (v, f) => { // vinç: motor kasnağı → kayış → büyük kasnak; tambur aynı milde, ip yüke iner; 1,2 px/cm
        const s = f.svg(340, 200), y = 80, x1 = 54, x2 = 210, R1 = 1.2 * v.rm + 3, R2 = 1.2 * v.rv, R3 = 1.2 * v.rd, xr = x2 + R3;
        s.add(kayis(f, x1, y, R1, x2, y, R2), kasnak(f, x1, y, R1), kasnak(f, x2, y, R2), f.circle(x2, y, R3, "obj"), f.dot(x2, y, 1.5), donOk(f, x1, y, R1 + 10, 200, 300),
          f.line(xr, y, xr, 160), f.rect(xr - 14, 160, 28, 24, "obj", 2), f.arrow(xr + 26, 182, xr + 26, 150), yaz(f, xr + 34, 166, "v = ?", { a: "start" }),
          lej(f, 14, 124, ["n_1 = " + f.$("nm") + dk(f), "r_1 = " + f.$("rm") + " cm", "r_2 = " + f.$("rv") + " cm", "r_3 = " + f.$("rd") + FC(f, " cm (tambur)", " cm (drum)", " cm (Trommel)")], 18));
        return s;
      },
      3: (v, f) => { // el çırpıcısı: kollu büyük çark → küçük çark → çırpıcı teli
        const s = f.svg(340, 200), y = 64, r1 = 1.05 * v.z1, r2 = 1.05 * v.z2, x1 = 96, x2 = x1 + r1 + r2, w = 4 * v.r;
        s.add(disli(f, x1, y, r1, v.z1), disli(f, x2, y, r2, v.z2, Math.PI / v.z2), f.line(x1, y, x1 - 46, y + 46, "ln thick"), f.rect(x1 - 52, y + 44, 12, 18, "obj", 4), donOk(f, x1, y, r1 + 9, 200, 290),
          f.line(x2, y, x2, 150), f.path(`M ${x2} 120 Q ${x2 + 1.6 * w} 150 ${x2} 186 Q ${x2 - 1.6 * w} 150 ${x2} 120`), f.path(`M ${x2} 126 Q ${x2 + 0.8 * w} 152 ${x2} 186 Q ${x2 - 0.8 * w} 152 ${x2} 126`, "thin"),
          lej(f, 226, 30, ["n_1 = " + f.$("n1") + dk(f), "z_1 = " + f.$("z1"), "z_2 = " + f.$("z2"), "r = " + f.$("r") + " cm"], 20));
        return s;
      },
      4: (v, f) => { // yazıcı: motor dişlisi → silindir dişlisi; silindir aynı milde, kâğıt altından geçer
        const s = f.svg(340, 200), y = 70, r1 = 1.4 * v.z1, r2 = 1.4 * v.z2, x1 = 24 + r1, x2 = x1 + r1 + r2, xr = 282, R = 10 * v.R;
        s.add(disli(f, x1, y, r1, v.z1), disli(f, x2, y, r2, v.z2, Math.PI / v.z2), f.dashed(x2, y, xr, y), yaz(f, (x2 + r2 + 4 + xr - R) / 2, y + 14, FC(f, "aynı mil", "same shaft", "gleiche Welle"), { cls: "mut", size: 10 }),
          kasnak(f, xr, y, R), f.line(190, y + R, 330, y + R, "ln thick"), f.arrow(256, y + R + 14, 306, y + R + 14), yaz(f, 272, y + R + 30, FC(f, "kâğıt (30 cm)", "paper (30 cm)", "Papier (30 cm)"), { cls: "mut", size: 10 }),
          f.dimV(xr + R + 12, y, y + R, "R", false, true),
          lej(f, 18, 150, ["n_1 = " + f.$("n1") + dk(f) + ",  z_1 = " + f.$("z1") + ",  z_2 = " + f.$("z2"), "R = " + f.$("R") + " cm"], 20));
        return s;
      },
      5: (v, f) => { // taşlama makinesi: motor kasnağı → kayış → A; disk aynı milde (önden, eş merkezli)
        const s = f.svg(340, 200), y = 92, x1 = 60, x2 = 220, R1 = 2 * v.rm, RA = 3 * v.rA, RB = 3 * v.rB;
        s.add(kayis(f, x1, y, R1, x2, y, RA), kasnak(f, x1, y, R1), kasnak(f, x2, y, RA), f.circle(x2, y, RB, "ghost"), donOk(f, x1, y, R1 + 10, 200, 300),
          yaz(f, x2, y - RA - 10, "A", { cls: "b" }), yaz(f, x2 + RB * 0.7 + 2, y + RB * 0.7 + 2, FC(f, "disk", "disc", "Scheibe"), { cls: "mut", size: 10, a: "start" }),
          lej(f, 14, 150, ["n_m = " + f.$("nm") + dk(f) + ",  r_m = " + f.$("rm") + " cm", "r_A = " + f.$("rA") + " cm,  " + FC(f, "disk: r = ", "disc: r = ", "Scheibe: r = ") + f.$("rB") + " cm"], 20));
        return s;
      },
    };
    const k1a = "0.1 * R * n * r1 / r2", k1d = ["0.1 * R * n", "0.1 * R * n * r2 / r1", "0.05 * R * n * r1 / r2", "0.2 * R * n * r1 / r2"];
    const k2a = "0.001 * rd * nm * rm / rv", k2d = ["0.001 * rd * nm", "0.001 * nm * rm", "0.001 * rd * nm * rv / rm", "rd * nm * rm / (6000 * rv)"];
    const k3a = "0.001 * r * n1 * z1 / z2", k3d = ["0.001 * r * n1", "0.001 * r * n1 * z2 / z1", "0.1 * r * n1 * z1 / z2", "r * n1 * z1 / (6000 * z2)"];
    const k4a = "0.3 / (0.001 * R * n1 * z1 / z2)", k4d = ["0.3 / (0.001 * R * n1)", "0.3 / (0.001 * R * n1 * z2 / z1)", "0.3 / (R * n1 * z1 / (6000 * z2))", "0.3 * z2 * 60 / (n1 * z1)"];
    const w5 = "(nm * rm / (10 * rA))", k5a = `${w5} * ${w5} * rB / 100`;
    const k5d = ["(nm / 10) * (nm / 10) * rB / 100", `${w5} * rB / 100`, `${w5} * ${w5} * rA / 100`, "(nm * rA / (10 * rm)) * (nm * rA / (10 * rm)) * rB / 100"];
    QB.add({
      id: "fiz12-cembersel-kasnak-zor", subject: "fizik", topic: "cembersel", grade: 12, level: 3,
      aile: "cembersel-kasnak", outcome: "FİZ.11.1.10", celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1 pedal → zincir → arka teker → bisikletin sürati
          vars: { n: { values: [60, 72, 90] }, r1: { values: [10, 12] }, r2: { values: [4, 5, 6] }, R: { values: [0.3, 0.35] } },
          where: [k1a + " <= 15"].concat(ayri(2, k1a, k1d)),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir bisikletli pedalları dakikada {n} devirle çeviriyor. Pedallara bağlı ön dişlinin yarıçapı r<sub>1</sub> = {r1} cm, arka dişlinin yarıçapı r<sub>2</sub> = {r2} cm, arka tekerleğin yarıçapı R = {R} m'dir. Arka dişli arka tekerlekle aynı mildedir; zincir ve tekerlek kaymıyor. Bisikletin sürati kaç m/s'dir? (π = 3)",
            "A cyclist turns the pedals at {n} revolutions per minute. The front sprocket attached to the pedals has a radius r<sub>1</sub> = {r1} cm, the rear sprocket r<sub>2</sub> = {r2} cm and the rear wheel R = {R} m. The rear sprocket is on the same axle as the rear wheel; neither the chain nor the wheel slips. What is the speed of the bicycle, in m/s? (π = 3)",
            "Ein Radfahrer tritt die Pedale mit {n} Umdrehungen pro Minute. Das vordere Kettenblatt an den Pedalen hat den Radius r<sub>1</sub> = {r1} cm, das hintere Ritzel r<sub>2</sub> = {r2} cm und das Hinterrad R = {R} m. Das Ritzel sitzt auf derselben Achse wie das Hinterrad; weder Kette noch Rad rutschen. Wie groß ist die Geschwindigkeit des Fahrrads, in m/s? (π = 3)")),
          steps: st2(["1. adım (zincir aktarımı): r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {r1} · {n} / {r2} = {=n*r1/r2:1} dev/dk = {=n*r1/(r2*60):3} tur/s; arka teker de bu frekansla döner.",
            "Step 1 (chain drive): r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {r1} · {n} / {r2} = {=n*r1/r2:1} rpm = {=n*r1/(r2*60):3} rev/s; the rear wheel turns at the same frequency.",
            "Schritt 1 (Kettenantrieb): r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {r1} · {n} / {r2} = {=n*r1/r2:1} U/min = {=n*r1/(r2*60):3} U/s; das Hinterrad dreht sich mit derselben Frequenz."],
            ["2. adım (tekerin sürati): kaymadan yuvarlanan tekerin merkezi, çevresindeki noktanın çizgisel süratiyle ilerler: v = 2π·R·f = 2 · 3 · {R} · {=n*r1/(r2*60):3} = {=0.1*R*n*r1/r2:2} m/s.",
              "Step 2 (speed of the wheel): the centre of a wheel rolling without slipping moves with the linear speed of its rim: v = 2π·R·f = 2 · 3 · {R} · {=n*r1/(r2*60):3} = {=0.1*R*n*r1/r2:2} m/s.",
              "Schritt 2 (Geschwindigkeit des Rads): Der Mittelpunkt eines schlupffrei rollenden Rads bewegt sich mit der Bahngeschwindigkeit des Randes: v = 2π·R·f = 2 · 3 · {R} · {=n*r1/(r2*60):3} = {=0.1*R*n*r1/r2:2} m/s."]),
        },
        { // k2 motor → kayış → vinç tamburu → yükün sürati
          vars: { nm: { values: [720, 960] }, rm: { values: [4, 5] }, rv: { values: [40, 48, 60] }, rd: { values: [8, 10, 12] } },
          where: ayri(2, k2a, k2d),
          answer: k2a, distractors: k2d, figure: figs[2],
          text: X((w) => w("Bir inşaat vincinde, dakikada {nm} devir yapan elektrik motorunun milindeki r<sub>1</sub> = {rm} cm yarıçaplı kasnak, kayışla r<sub>2</sub> = {rv} cm yarıçaplı büyük bir kasnağı döndürüyor. Büyük kasnakla aynı mile r<sub>3</sub> = {rd} cm yarıçaplı bir tambur takılıdır; yükü taşıyan ip bu tambura sarılıyor. Kayış kaymadığına göre yük kaç m/s süratle yükselir? (İpin kalınlığını ihmal edin; π = 3)",
            "In a construction hoist, the pulley of radius r<sub>1</sub> = {rm} cm on the shaft of an electric motor turning at {nm} revolutions per minute drives, by a belt, a large pulley of radius r<sub>2</sub> = {rv} cm. A drum of radius r<sub>3</sub> = {rd} cm is fixed on the same shaft as the large pulley; the rope carrying the load winds onto this drum. If the belt does not slip, at what speed does the load rise, in m/s? (Neglect the thickness of the rope; π = 3)",
            "In einem Bauaufzug treibt die Riemenscheibe mit dem Radius r<sub>1</sub> = {rm} cm auf der Welle eines Elektromotors, der sich mit {nm} Umdrehungen pro Minute dreht, über einen Riemen eine große Riemenscheibe mit dem Radius r<sub>2</sub> = {rv} cm an. Auf derselben Welle wie die große Scheibe sitzt eine Trommel mit dem Radius r<sub>3</sub> = {rd} cm; das Seil mit der Last wird auf diese Trommel gewickelt. Mit welcher Geschwindigkeit in m/s steigt die Last, wenn der Riemen nicht rutscht? (Seildicke vernachlässigen; π = 3)")),
          steps: st2(["1. adım (kayış): r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {rm} · {nm} / {rv} = {=nm*rm/rv:1} dev/dk = {=nm*rm/(rv*60):3} tur/s; tambur da aynı frekansla döner.",
            "Step 1 (belt): r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {rm} · {nm} / {rv} = {=nm*rm/rv:1} rpm = {=nm*rm/(rv*60):3} rev/s; the drum turns at the same frequency.",
            "Schritt 1 (Riemen): r<sub>1</sub>·n<sub>1</sub> = r<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {rm} · {nm} / {rv} = {=nm*rm/rv:1} U/min = {=nm*rm/(rv*60):3} U/s; die Trommel dreht sich mit derselben Frequenz."],
            ["2. adım (ip sürati): ip tamburun çevresine sarıldığından yükün sürati tamburun çevre süratidir: v = 2π·r<sub>3</sub>·f = 2 · 3 · {=rd/100:2} · {=nm*rm/(rv*60):3} = {=0.001*rd*nm*rm/rv:2} m/s.",
              "Step 2 (rope speed): the rope winds onto the rim of the drum, so the load moves with the rim speed of the drum: v = 2π·r<sub>3</sub>·f = 2 · 3 · {=rd/100:2} · {=nm*rm/(rv*60):3} = {=0.001*rd*nm*rm/rv:2} m/s.",
              "Schritt 2 (Seilgeschwindigkeit): Das Seil wird am Trommelrand aufgewickelt, die Last bewegt sich daher mit der Randgeschwindigkeit der Trommel: v = 2π·r<sub>3</sub>·f = 2 · 3 · {=rd/100:2} · {=nm*rm/(rv*60):3} = {=0.001*rd*nm*rm/rv:2} m/s."]),
        },
        { // k3 el çırpıcısı: dişliler → tel ucunun çizgisel sürati
          vars: { n1: { values: [60, 90, 120] }, z1: { values: [40, 48] }, z2: { values: [10, 12] }, r: { values: [3, 4] } },
          where: ayri(2, k3a, k3d),
          answer: k3a, distractors: k3d, figure: figs[3],
          text: X((w) => w("Elle çevrilen bir mutfak çırpıcısında kol dakikada {n1} devirle çevriliyor; kolla aynı mildeki büyük çarkta z<sub>1</sub> = {z1} diş vardır. Büyük çark, çırpıcı teli taşıyan milin üzerindeki z<sub>2</sub> = {z2} dişli küçük çarkı döndürüyor. Çırpıcı telinin dönme ekseninden en uzak noktası r = {r} cm uzaktadır. Bu noktanın çizgisel sürati kaç m/s'dir? (π = 3)",
            "In a hand-cranked kitchen whisk the handle is turned at {n1} revolutions per minute; the large wheel on the same shaft as the handle has z<sub>1</sub> = {z1} teeth. The large wheel turns the small wheel with z<sub>2</sub> = {z2} teeth on the shaft carrying the whisk wire. The point of the wire farthest from the rotation axis is r = {r} cm away. What is the linear speed of this point, in m/s? (π = 3)",
            "Bei einem handbetriebenen Küchenquirl wird die Kurbel mit {n1} Umdrehungen pro Minute gedreht; das große Rad auf der Kurbelwelle hat z<sub>1</sub> = {z1} Zähne. Es treibt das kleine Rad mit z<sub>2</sub> = {z2} Zähnen auf der Welle des Rührbesens an. Der von der Drehachse am weitesten entfernte Punkt des Besens ist r = {r} cm entfernt. Wie groß ist die Bahngeschwindigkeit dieses Punkts, in m/s? (π = 3)")),
          steps: st2(["1. adım (dişli aktarımı): z<sub>1</sub>·n<sub>1</sub> = z<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {z1} · {n1} / {z2} = {=n1*z1/z2:0} dev/dk = {=n1*z1/(z2*60):2} tur/s.",
            "Step 1 (gear drive): z<sub>1</sub>·n<sub>1</sub> = z<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {z1} · {n1} / {z2} = {=n1*z1/z2:0} rpm = {=n1*z1/(z2*60):2} rev/s.",
            "Schritt 1 (Zahnradantrieb): z<sub>1</sub>·n<sub>1</sub> = z<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {z1} · {n1} / {z2} = {=n1*z1/z2:0} U/min = {=n1*z1/(z2*60):2} U/s."],
            ["2. adım (tel ucunun sürati): v = 2π·r·f = 2 · 3 · {=r/100:2} · {=n1*z1/(z2*60):2} = {=0.001*r*n1*z1/z2:2} m/s.", "Step 2 (speed of the wire tip): v = 2π·r·f = 2 · 3 · {=r/100:2} · {=n1*z1/(z2*60):2} = {=0.001*r*n1*z1/z2:2} m/s.", "Schritt 2 (Geschwindigkeit der Besenspitze): v = 2π·r·f = 2 · 3 · {=r/100:2} · {=n1*z1/(z2*60):2} = {=0.001*r*n1*z1/z2:2} m/s."]),
        },
        { // k4 yazıcı: dişliler → besleme silindiri → kâğıdın geçiş süresi
          vars: { n1: { values: [300, 360, 450] }, z1: { values: [10, 12] }, z2: { values: [30, 36, 40] }, R: { values: [1.5, 2, 2.5] } },
          where: ayri(2, k4a, k4d),
          answer: k4a, distractors: k4d, unit: "s", figure: figs[4],
          text: X((w) => w("Bir yazıcıda, dakikada {n1} devir yapan motor milindeki z<sub>1</sub> = {z1} dişli çark, kâğıt besleme silindirinin milindeki z<sub>2</sub> = {z2} dişli çarka kenetlenmiştir. Besleme silindirinin yarıçapı R = {R} cm'dir ve kâğıt silindirin yüzeyiyle kaymadan ilerler. 30 cm uzunluğundaki bir kâğıt yaprağının silindirin altından tamamen geçmesi kaç saniye sürer? (π = 3)",
            "In a printer, a gear wheel with z<sub>1</sub> = {z1} teeth on the motor shaft, turning at {n1} revolutions per minute, meshes with a gear wheel with z<sub>2</sub> = {z2} teeth on the shaft of the paper feed roller. The feed roller has a radius R = {R} cm, and the paper moves with the roller surface without slipping. How many seconds does it take a sheet of paper 30 cm long to pass completely under the roller? (π = 3)",
            "In einem Drucker greift ein Zahnrad mit z<sub>1</sub> = {z1} Zähnen auf der Motorwelle, die sich mit {n1} Umdrehungen pro Minute dreht, in ein Zahnrad mit z<sub>2</sub> = {z2} Zähnen auf der Welle der Papiereinzugswalze. Die Einzugswalze hat den Radius R = {R} cm, und das Papier bewegt sich ohne zu rutschen mit der Walzenoberfläche. Wie viele Sekunden dauert es, bis ein 30 cm langes Blatt vollständig unter der Walze hindurchgelaufen ist? (π = 3)")),
          steps: st2(["1. adım (dişliler): z<sub>1</sub>·n<sub>1</sub> = z<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {z1} · {n1} / {z2} = {=n1*z1/z2:1} dev/dk = {=n1*z1/(z2*60):3} tur/s; silindir de bu frekansla döner.",
            "Step 1 (gears): z<sub>1</sub>·n<sub>1</sub> = z<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {z1} · {n1} / {z2} = {=n1*z1/z2:1} rpm = {=n1*z1/(z2*60):3} rev/s; the roller turns at this frequency.",
            "Schritt 1 (Zahnräder): z<sub>1</sub>·n<sub>1</sub> = z<sub>2</sub>·n<sub>2</sub> ⇒ n<sub>2</sub> = {z1} · {n1} / {z2} = {=n1*z1/z2:1} U/min = {=n1*z1/(z2*60):3} U/s; die Walze dreht sich mit dieser Frequenz."],
            ["2. adım (kâğıt): kâğıdın sürati silindirin çevre süratidir: v = 2π·R·f = 2 · 3 · {=R/100:3} · {=n1*z1/(z2*60):3} = {=0.001*R*n1*z1/z2:3} m/s; t = L / v = 0,3 / {=0.001*R*n1*z1/z2:3} = {=0.3/(0.001*R*n1*z1/z2):2} s.",
              "Step 2 (paper): the paper moves with the rim speed of the roller: v = 2π·R·f = 2 · 3 · {=R/100:3} · {=n1*z1/(z2*60):3} = {=0.001*R*n1*z1/z2:3} m/s; t = L / v = 0.3 / {=0.001*R*n1*z1/z2:3} = {=0.3/(0.001*R*n1*z1/z2):2} s.",
              "Schritt 2 (Papier): Das Papier bewegt sich mit der Randgeschwindigkeit der Walze: v = 2π·R·f = 2 · 3 · {=R/100:3} · {=n1*z1/(z2*60):3} = {=0.001*R*n1*z1/z2:3} m/s; t = L / v = 0,3 / {=0.001*R*n1*z1/z2:3} = {=0.3/(0.001*R*n1*z1/z2):2} s."]),
        },
        { // k5 taşlama makinesi: kayış → aynı mildeki diskin kenar noktasının merkezcil ivmesi
          vars: { nm: { values: [1200, 1440] }, rm: { values: [5, 6] }, rA: { values: [12, 15, 18] }, rB: { values: [8, 10] } },
          where: ayri(0, k5a, k5d),
          answer: k5a, distractors: k5d, unit: "m/s²", decimals: 0, figure: figs[5],
          text: X((w) => w("Bir atölyedeki taşlama makinesinde, dakikada {nm} devir yapan motorun milindeki r<sub>m</sub> = {rm} cm yarıçaplı kasnak, kayışla r<sub>A</sub> = {rA} cm yarıçaplı A kasnağını döndürüyor. A kasnağıyla aynı mile {rB} cm yarıçaplı bir taşlama diski takılıdır. Kayış kaymadığına göre diskin kenarındaki bir noktanın merkezcil ivmesi kaç m/s²'dir? (π = 3)",
            "In a workshop grinder, the pulley of radius r<sub>m</sub> = {rm} cm on the shaft of a motor turning at {nm} revolutions per minute drives, by a belt, pulley A of radius r<sub>A</sub> = {rA} cm. A grinding disc of radius {rB} cm is fixed on the same shaft as pulley A. If the belt does not slip, what is the centripetal acceleration of a point on the rim of the disc, in m/s²? (π = 3)",
            "In einer Werkstattschleifmaschine treibt die Riemenscheibe mit dem Radius r<sub>m</sub> = {rm} cm auf der Welle eines Motors, der sich mit {nm} Umdrehungen pro Minute dreht, über einen Riemen die Scheibe A mit dem Radius r<sub>A</sub> = {rA} cm an. Auf derselben Welle wie A sitzt eine Schleifscheibe mit dem Radius {rB} cm. Wie groß ist die Zentripetalbeschleunigung eines Punkts am Rand der Schleifscheibe, in m/s², wenn der Riemen nicht rutscht? (π = 3)")),
          steps: st2(["1. adım (kayış): n<sub>A</sub> = r<sub>m</sub>·n<sub>m</sub> / r<sub>A</sub> = {rm} · {nm} / {rA} = {=nm*rm/rA:0} dev/dk. Disk A ile aynı mildedir: ω = 2π·n / 60 = 6 · {=nm*rm/rA:0} / 60 = {=nm*rm/(10*rA):1} rad/s.",
            "Step 1 (belt): n<sub>A</sub> = r<sub>m</sub>·n<sub>m</sub> / r<sub>A</sub> = {rm} · {nm} / {rA} = {=nm*rm/rA:0} rpm. The disc is on the same shaft as A: ω = 2π·n / 60 = 6 · {=nm*rm/rA:0} / 60 = {=nm*rm/(10*rA):1} rad/s.",
            "Schritt 1 (Riemen): n<sub>A</sub> = r<sub>m</sub>·n<sub>m</sub> / r<sub>A</sub> = {rm} · {nm} / {rA} = {=nm*rm/rA:0} U/min. Die Schleifscheibe sitzt auf derselben Welle wie A: ω = 2π·n / 60 = 6 · {=nm*rm/rA:0} / 60 = {=nm*rm/(10*rA):1} rad/s."],
            ["2. adım (merkezcil ivme): a = ω²·r = {=nm*rm/(10*rA):1}² · {=rB/100:2} = {=(nm*rm/(10*rA))*(nm*rm/(10*rA))*rB/100:0} m/s².", "Step 2 (centripetal acceleration): a = ω²·r = {=nm*rm/(10*rA):1}² · {=rB/100:2} = {=(nm*rm/(10*rA))*(nm*rm/(10*rA))*rB/100:0} m/s².", "Schritt 2 (Zentripetalbeschleunigung): a = ω²·r = {=nm*rm/(10*rA):1}² · {=rB/100:2} = {=(nm*rm/(10*rA))*(nm*rm/(10*rA))*rB/100:0} m/s²."]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-dusey-tepe-zor: adım 1 enerji korunumu, adım 2 tepede dinamik (tepki kuvveti / en küçük yükseklik) ----------
  { // aile cembersel-dusey-tepe
    const figs = {
      1: (v, f) => { // lunapark: h yüksekliğinden bırakılan vagon, R yarıçaplı takla; 4 px/m
        const s = f.svg(340, 200), yz = 186, k = 4, x0 = 96, y0 = yz - k * v.h, R = k * v.R, cx = 236;
        s.add(f.path(`M ${x0} ${y0} Q ${x0 + 30} ${yz} ${x0 + 70} ${yz} L 330 ${yz}`, "track"), f.circle(cx, yz - R, R, "track"), f.ground(10, 330, yz + 2),
          f.rect(x0 - 12, y0 - 12, 24, 10, "obj", 3), f.dimV(24, y0, yz, "h = " + f.$("h") + " m", false, true), f.dashed(24, y0, x0 - 14, y0),
          f.dot(cx, yz - R, 2.5), f.dashed(cx, yz - R, cx + R, yz - R), yaz(f, cx + R / 2, yz - R - 10, "R"), f.dot(cx, yz - 2 * R, 3.5), yaz(f, cx, yz - 2 * R - 14, FC(f, "tepe", "top", "oben"), { cls: "mut", size: 10 }),
          lej(f, 270, 18, ["m = " + f.$("m") + " kg", "R = " + f.$("R") + " m"], 18));
        return s;
      },
      2: (v, f) => { // kaykaycı tam boru rampada; 30 px/m
        const s = f.svg(340, 212), R = 30 * v.R, cx = 150, cy = 182 - R;
        s.add(f.circle(cx, cy, R, "track"), f.ground(20, 290, 184), f.line(cx - 12, 176, cx + 12, 176, "ln thick"), f.circle(cx - 8, 179, 2.5), f.circle(cx + 8, 179, 2.5), f.insan(cx, 174),
          f.arrow(cx + 18, 168, cx + 50, 168), yaz(f, cx + 34, 202, "v_0 = " + f.$("v0") + " m/s"), f.dot(cx, cy, 2.5), f.dashed(cx, cy, cx - R * 0.71, cy - R * 0.71), yaz(f, cx - R * 0.36 - 14, cy - R * 0.36 + 2, "R", { a: "end" }),
          lej(f, 252, 24, ["m = " + f.$("m") + " kg", "R = " + f.$("R") + " m"], 18));
        return s;
      },
      3: (v, f) => { // yayla fırlatılan bilye, çember ray; 300 px/m (yarıçap), sıkışma 6 px/cm
        const s = f.svg(340, 200), yz = 180, R = 300 * v.R, cx = 300 - R, xb = 64, xd = xb + 6 * v.x;
        s.add(f.yayAtici({ xW: 14, yz, xb, bw: 20, bh: 20, tur: "marble", x2: 330, xDoga: xd, xEt: "x = " + f.$("x") + " cm" }), f.circle(cx, yz - R, R, "track"),
          f.dot(cx, yz - R, 2.5), f.dashed(cx, yz - R, cx + R, yz - R), yaz(f, cx + R / 2, yz - R + 12, "R"),
          lej(f, 14, 22, ["k = " + f.$("k") + " N/m", "m = 20 g", "R = " + f.$("R") + " m"], 18));
        return s;
      },
      4: (v, f) => { // kızak: h₁ yüksekliğinden kayıp h₂ yüksekliğindeki tümseğin tepesinden geçiyor; 22 px/m
        const s = f.svg(340, 200), yz = 186, k = 22, y1 = yz - k * v.h1, y2 = yz - k * v.h2, xt = 214;
        s.add(f.path(`M 34 ${y1} Q 70 ${yz} 120 ${yz} L 150 ${yz} Q ${xt} ${2 * y2 - yz} 278 ${yz} L 330 ${yz}`, "track"), f.ground(10, 330, yz + 2),
          f.nesne("sled", 22, y1 - 12, 28, 12, ""), f.dimV(16, y1, yz, "h_1", false, true), f.dashed(xt, y2, xt, yz), yaz(f, xt + 6, (y2 + yz) / 2, "h_2", { a: "start" }),
          yaz(f, xt, y2 - 12, FC(f, "tepe", "top", "Kuppe"), { cls: "mut", size: 10 }),
          lej(f, 238, 18, ["h_1 = " + f.$("h1") + " m", "h_2 = " + f.$("h2") + " m", "R = " + f.$("R") + " m", "m = " + f.$("m") + " kg"], 18));
        return s;
      },
      5: (v, f) => { // oyuncak araba pisti: rampa + takla; 3 px/cm (rampa yüksekliği soruluyor, ölçeksiz)
        const s = f.svg(340, 200), yz = 182, R = 3 * v.R, cx = 300 - R;
        s.add(f.path(`M 62 40 Q 92 ${yz} 162 ${yz} L 330 ${yz}`, "track"), f.circle(cx, yz - R, R, "track"), f.ground(10, 330, yz + 2),
          f.rect(52, 26, 22, 10, "obj", 3), f.circle(57, 37, 2.5), f.circle(69, 37, 2.5), f.dimV(16, 40, yz, "h = ?", false, true),
          f.dot(cx, yz - R, 2.5), f.dashed(cx, yz - R, cx + R, yz - R), yaz(f, cx + R / 2, yz - R + 12, "R = " + f.$("R") + " cm"));
        return s;
      },
    };
    const k1a = "m * 20 * (h - 2 * R) / R - 10 * m", k1d = ["m * 20 * (h - 2 * R) / R + 10 * m", "m * 20 * (h - 2 * R) / R", "m * 20 * h / R - 10 * m", "10 * m"];
    const k2a = "m * (v0 * v0 - 40 * R) / R - 10 * m", k2d = ["m * (v0 * v0 - 40 * R) / R + 10 * m", "m * (v0 * v0 - 40 * R) / R", "m * v0 * v0 / R - 10 * m", "10 * m"];
    const v3 = "(k * x * x / 200 - 40 * R)", k3a = `0.02 * ${v3} / R - 0.2`;
    const k3d = [`0.02 * ${v3} / R + 0.2`, `0.02 * ${v3} / R`, "0.02 * k * x * x / 200 / R - 0.2", "0.2"];
    const k4a = "10 * m - m * 20 * (h1 - h2) / R", k4d = ["10 * m + m * 20 * (h1 - h2) / R", "m * 20 * (h1 - h2) / R", "10 * m", "10 * m - m * 10 * (h1 - h2) / R"];
    const k5a = "2.5 * R", k5d = ["2 * R", "3 * R", "0.5 * R", "5 * R"];
    QB.add({
      id: "fiz12-cembersel-dusey-tepe-zor", subject: "fizik", topic: "cembersel", grade: 12, level: 3,
      aile: "cembersel-dusey-tepe", outcome: "FİZ.11.1.10", celdiriciIsaret: true,
      unit: "N", decimals: 0,
      scenarios: [
        { // k1 lunapark vagonu: yükseklikten → takla tepesinde ray kuvveti
          vars: { m: { values: [400, 500, 600] }, h: { values: [24, 27, 30, 33, 36] }, R: { values: [8, 10, 12] } },
          where: ["h > 2.5 * R", "h <= 3.5 * R", k1a + " >= 500"].concat(ayri(0, k1a, k1d)),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Lunaparkta yolcularıyla birlikte kütlesi {m} kg olan bir vagon, yerden {h} m yükseklikteki bir noktadan durgun hâlden harekete geçiyor ve en alt noktası yerde olan, yarıçapı {R} m'lik düşey çember biçimli taklanın iç yüzeyinde dolanıyor. Sürtünme yoksa vagon taklanın en üst noktasından geçerken rayın vagona uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "At an amusement park a car with its passengers, of total mass {m} kg, starts from rest at a point {h} m above the ground and runs on the inside of a vertical circular loop of radius {R} m whose lowest point is on the ground. With no friction, what force does the track exert on the car as it passes the highest point of the loop, in N? (g = 10 m/s²)",
            "Im Freizeitpark startet ein Wagen mit Insassen (Gesamtmasse {m} kg) aus der Ruhe an einem Punkt {h} m über dem Boden und fährt auf der Innenseite eines senkrechten, kreisförmigen Loopings mit dem Radius {R} m, dessen tiefster Punkt auf dem Boden liegt. Welche Kraft übt die Schiene ohne Reibung auf den Wagen aus, wenn er den höchsten Punkt des Loopings passiert, in N? (g = 10 m/s²)")),
          steps: st2(["1. adım (enerji korunumu): taklanın tepesi yerden 2R = {=2*R:0} m yüksektedir. m·g·h = m·g·2R + ½·m·v² ⇒ v² = 2g(h − 2R) = 2 · 10 · ({h} − {=2*R:0}) = {=20*(h-2*R):0} m²/s².",
            "Step 1 (conservation of energy): the top of the loop is 2R = {=2*R:0} m above the ground. m·g·h = m·g·2R + ½·m·v² ⇒ v² = 2g(h − 2R) = 2 · 10 · ({h} − {=2*R:0}) = {=20*(h-2*R):0} m²/s².",
            "Schritt 1 (Energieerhaltung): Der höchste Punkt liegt 2R = {=2*R:0} m über dem Boden. m·g·h = m·g·2R + ½·m·v² ⇒ v² = 2g(h − 2R) = 2 · 10 · ({h} − {=2*R:0}) = {=20*(h-2*R):0} m²/s²."],
            ["2. adım (tepede dinamik): ağırlık ve ray kuvvetinin ikisi de aşağıya, merkeze doğrudur: N + m·g = m·v²/R ⇒ N = {m} · {=20*(h-2*R):0} / {R} − {m} · 10 = {=m*20*(h-2*R)/R-10*m:0} N.",
              "Step 2 (dynamics at the top): weight and track force both point down, towards the centre: N + m·g = m·v²/R ⇒ N = {m} · {=20*(h-2*R):0} / {R} − {m} · 10 = {=m*20*(h-2*R)/R-10*m:0} N.",
              "Schritt 2 (Dynamik oben): Gewichtskraft und Schienenkraft zeigen beide nach unten zum Mittelpunkt: N + m·g = m·v²/R ⇒ N = {m} · {=20*(h-2*R):0} / {R} − {m} · 10 = {=m*20*(h-2*R)/R-10*m:0} N."]),
        },
        { // k2 kaykaycı tam boru: alttaki süratten → tepede yüzey kuvveti
          vars: { m: { values: [50, 60, 70] }, R: { values: [1.5, 2, 2.5] }, v0: { values: [10, 11, 12] } },
          where: ["v0 * v0 > 50 * R", k2a + " <= 30 * m", k2a + " >= 50"].concat(ayri(0, k2a, k2d)),
          answer: k2a, distractors: k2d, figure: figs[2],
          text: X((w) => w("Bir kaykaycı, yarıçapı {R} m olan düşey, çember biçimli bir \"tam boru\" rampanın en alt noktasına {v0} m/s süratle giriyor ve rampanın iç yüzeyinde dolanıyor. Kaykaycı ile kaykayın toplam kütlesi {m} kg'dır. Sürtünme ve hava direnci yoksa, kaykaycı en üst noktadan geçerken rampa yüzeyinin kaykaya uyguladığı kuvvet kaç N'dur? (Kaykaycıyı noktasal cisim kabul edin; g = 10 m/s²)",
            "A skateboarder enters the lowest point of a vertical circular \"full pipe\" of radius {R} m at {v0} m/s and rides around its inner surface. The skateboarder and the board have a total mass of {m} kg. With no friction or air resistance, what force does the surface of the pipe exert on the board as the skateboarder passes the highest point, in N? (Treat the skateboarder as a point; g = 10 m/s²)",
            "Ein Skateboarder fährt mit {v0} m/s in den tiefsten Punkt einer senkrechten, kreisförmigen „Fullpipe“ mit dem Radius {R} m ein und fährt an ihrer Innenseite herum. Skateboarder und Brett haben zusammen die Masse {m} kg. Welche Kraft übt die Rohroberfläche ohne Reibung und Luftwiderstand auf das Brett aus, wenn der Skateboarder den höchsten Punkt passiert, in N? (Skateboarder als Punkt betrachten; g = 10 m/s²)")),
          steps: st2(["1. adım (enerji): en alttan en üste yükseklik 2R = {=2*R:0} m artar: ½·m·v<sub>0</sub>² = ½·m·v² + m·g·2R ⇒ v² = {=v0*v0:0} − 40 · {R} = {=v0*v0-40*R:0} m²/s².",
            "Step 1 (energy): from the bottom to the top the height increases by 2R = {=2*R:0} m: ½·m·v<sub>0</sub>² = ½·m·v² + m·g·2R ⇒ v² = {=v0*v0:0} − 40 · {R} = {=v0*v0-40*R:0} m²/s².",
            "Schritt 1 (Energie): Vom tiefsten zum höchsten Punkt steigt die Höhe um 2R = {=2*R:0} m: ½·m·v<sub>0</sub>² = ½·m·v² + m·g·2R ⇒ v² = {=v0*v0:0} − 40 · {R} = {=v0*v0-40*R:0} m²/s²."],
            ["2. adım (tepede): N + m·g = m·v²/R ⇒ N = {m} · {=v0*v0-40*R:0} / {R} − {m} · 10 = {=m*(v0*v0-40*R)/R-10*m:0} N.", "Step 2 (at the top): N + m·g = m·v²/R ⇒ N = {m} · {=v0*v0-40*R:0} / {R} − {m} · 10 = {=m*(v0*v0-40*R)/R-10*m:0} N.", "Schritt 2 (oben): N + m·g = m·v²/R ⇒ N = {m} · {=v0*v0-40*R:0} / {R} − {m} · 10 = {=m*(v0*v0-40*R)/R-10*m:0} N."]),
        },
        { // k3 yayla fırlatılan bilye: yay enerjisi → tepede ray kuvveti
          vars: { k: { values: [100, 150, 200] }, x: { values: [3, 4] }, R: { values: [0.1, 0.15, 0.2] } },
          where: [`k * x * x / 200 > 50 * R`, k3a + " <= 1.5", k3a + " >= 0.2"].concat(ayri(2, k3a, k3d)),
          answer: k3a, distractors: k3d, decimals: 2, figure: figs[3],
          text: X((w) => w("Yatay bir rayın başında, yay sabiti {k} N/m olan bir yay {x} cm sıkıştırılmış ve önüne 20 g kütleli küçük bir bilye konmuştur. Yay serbest bırakılınca bilye fırlıyor ve yarıçapı {R} m olan düşey çember rayın iç yüzeyinde dolanıyor. Sürtünme yoksa ve bilyenin kendi ekseni etrafındaki dönmesi ihmal edilirse, bilye çemberin en üst noktasından geçerken rayın bilyeye uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "At the start of a horizontal track a spring of spring constant {k} N/m is compressed by {x} cm and a small marble of mass 20 g is placed in front of it. When the spring is released, the marble shoots off and runs around the inside of a vertical circular track of radius {R} m. With no friction, and neglecting the marble's spin, what force does the track exert on the marble as it passes the highest point of the circle, in N? (g = 10 m/s²)",
            "Am Anfang einer waagerechten Bahn ist eine Feder mit der Federkonstante {k} N/m um {x} cm zusammengedrückt, davor liegt eine kleine Murmel der Masse 20 g. Wird die Feder losgelassen, schießt die Murmel los und läuft auf der Innenseite einer senkrechten Kreisbahn mit dem Radius {R} m. Welche Kraft übt die Bahn ohne Reibung und bei vernachlässigter Eigendrehung der Murmel auf diese aus, wenn sie den höchsten Punkt des Kreises passiert, in N? (g = 10 m/s²)")),
          steps: st2(["1. adım (enerji): yayın enerjisi tepede kinetik ve potansiyel enerjiye dönüşür: ½·k·x² = ½·m·v² + m·g·2R ⇒ v² = k·x²/m − 4gR = {k} · {=x/100:2}² / 0,02 − 40 · {R} = {=k*x*x/200-40*R:2} m²/s².",
            "Step 1 (energy): the spring energy becomes kinetic and potential energy at the top: ½·k·x² = ½·m·v² + m·g·2R ⇒ v² = k·x²/m − 4gR = {k} · {=x/100:2}² / 0.02 − 40 · {R} = {=k*x*x/200-40*R:2} m²/s².",
            "Schritt 1 (Energie): Die Federenergie wird oben zu kinetischer und potenzieller Energie: ½·k·x² = ½·m·v² + m·g·2R ⇒ v² = k·x²/m − 4gR = {k} · {=x/100:2}² / 0,02 − 40 · {R} = {=k*x*x/200-40*R:2} m²/s²."],
            ["2. adım (tepede): N + m·g = m·v²/R ⇒ N = 0,02 · {=k*x*x/200-40*R:2} / {R} − 0,2 = {=0.02*(k*x*x/200-40*R)/R-0.2:2} N.", "Step 2 (at the top): N + m·g = m·v²/R ⇒ N = 0.02 · {=k*x*x/200-40*R:2} / {R} − 0.2 = {=0.02*(k*x*x/200-40*R)/R-0.2:2} N.", "Schritt 2 (oben): N + m·g = m·v²/R ⇒ N = 0,02 · {=k*x*x/200-40*R:2} / {R} − 0,2 = {=0.02*(k*x*x/200-40*R)/R-0.2:2} N."]),
        },
        { // k4 kızak: yükseklik farkından sürat → dışbükey tümsek tepesinde zemin tepkisi
          vars: { m: { values: [30, 40, 50] }, h1: { values: [4, 4.5, 5] }, h2: { values: [2.5, 3, 3.5] }, R: { values: [8, 10, 12] } },
          where: ["h1 > h2", k4a + " >= 50"].concat(ayri(0, k4a, k4d)),
          answer: k4a, distractors: k4d, figure: figs[4],
          text: X((w) => w("Kızağıyla birlikte kütlesi {m} kg olan bir çocuk, karlı bir yamaçta yerden h<sub>1</sub> = {h1} m yükseklikteki bir noktadan durgun hâlden kaymaya başlıyor. Kızak, tepe noktası yerden h<sub>2</sub> = {h2} m yüksekte olan ve tepesi yarıçapı R = {R} m'lik çember yayı biçimindeki bir tümsekten geçiyor. Sürtünme yoksa kızak tümseğin tepesinden geçerken zeminin kızağa uyguladığı tepki kuvveti kaç N'dur? (g = 10 m/s²)",
            "A child, of mass {m} kg together with the sled, starts sliding from rest at a point h<sub>1</sub> = {h1} m above the ground on a snowy slope. The sled passes over a bump whose top is h<sub>2</sub> = {h2} m above the ground and is shaped like a circular arc of radius R = {R} m. With no friction, what normal force does the ground exert on the sled as it passes the top of the bump, in N? (g = 10 m/s²)",
            "Ein Kind (Masse mit Schlitten {m} kg) beginnt an einem verschneiten Hang an einem Punkt h<sub>1</sub> = {h1} m über dem Boden aus der Ruhe zu rutschen. Der Schlitten fährt über eine Kuppe, deren höchster Punkt h<sub>2</sub> = {h2} m über dem Boden liegt und die oben die Form eines Kreisbogens mit dem Radius R = {R} m hat. Welche Normalkraft übt der Boden ohne Reibung auf den Schlitten aus, wenn er über die Kuppe fährt, in N? (g = 10 m/s²)")),
          steps: st2(["1. adım (enerji): v² = 2g(h<sub>1</sub> − h<sub>2</sub>) = 2 · 10 · ({h1} − {h2}) = {=20*(h1-h2):0} m²/s².", "Step 1 (energy): v² = 2g(h<sub>1</sub> − h<sub>2</sub>) = 2 · 10 · ({h1} − {h2}) = {=20*(h1-h2):0} m²/s².", "Schritt 1 (Energie): v² = 2g(h<sub>1</sub> − h<sub>2</sub>) = 2 · 10 · ({h1} − {h2}) = {=20*(h1-h2):0} m²/s²."],
            ["2. adım (tümseğin tepesinde): çemberin merkezi aşağıdadır; ağırlık merkeze, tepki kuvveti dışa doğrudur: m·g − N = m·v²/R ⇒ N = {=10*m:0} − {m} · {=20*(h1-h2):0} / {R} = {=10*m-m*20*(h1-h2)/R:0} N.",
              "Step 2 (on top of the bump): the centre of the circle lies below; the weight points towards it and the normal force away from it: m·g − N = m·v²/R ⇒ N = {=10*m:0} − {m} · {=20*(h1-h2):0} / {R} = {=10*m-m*20*(h1-h2)/R:0} N.",
              "Schritt 2 (auf der Kuppe): Der Kreismittelpunkt liegt unten; die Gewichtskraft zeigt zu ihm hin, die Normalkraft von ihm weg: m·g − N = m·v²/R ⇒ N = {=10*m:0} − {m} · {=20*(h1-h2):0} / {R} = {=10*m-m*20*(h1-h2)/R:0} N."]),
        },
        { // k5 oyuncak araba pisti: en küçük bırakma yüksekliği h = 2,5R
          vars: { R: { values: [10, 12, 15, 20] } },
          where: ayri(1, k5a, k5d),
          answer: k5a, distractors: k5d, unit: "cm", decimals: 1, figure: figs[5],
          text: X((w) => w("Bir oyuncak araba pistinde araba, eğik bir rampanın üzerinden durgun hâlden bırakılıyor ve yarıçapı {R} cm olan düşey çember biçimli taklaya giriyor. Sürtünme yoksa, arabanın taklanın en üst noktasından pistten ayrılmadan geçebilmesi için taklanın en alt noktasına göre en az kaç cm yükseklikten bırakılması gerekir? (Arabayı noktasal cisim kabul edin.)",
            "On a toy car track a car is released from rest on a sloping ramp and enters a vertical circular loop of radius {R} cm. With no friction, from what least height above the lowest point of the loop must the car be released so that it passes the highest point of the loop without leaving the track, in cm? (Treat the car as a point.)",
            "Auf einer Spielzeugautobahn wird ein Auto auf einer schrägen Rampe aus der Ruhe losgelassen und fährt in einen senkrechten, kreisförmigen Looping mit dem Radius {R} cm. Aus welcher Mindesthöhe über dem tiefsten Punkt des Loopings muss das Auto ohne Reibung losgelassen werden, damit es den höchsten Punkt passiert, ohne von der Bahn abzuheben, in cm? (Auto als Punkt betrachten.)")),
          steps: st2(["1. adım (tepede sınır): pistin kuvveti sıfıra inerken m·g = m·v²/R ⇒ v² = g·R.", "Step 1 (limit at the top): when the track force drops to zero, m·g = m·v²/R ⇒ v² = g·R.", "Schritt 1 (Grenzfall oben): Sinkt die Bahnkraft auf null, gilt m·g = m·v²/R ⇒ v² = g·R."],
            ["2. adım (enerji): m·g·h = m·g·2R + ½·m·v² = m·g·2R + ½·m·g·R ⇒ h<sub>min</sub> = 2,5·R = 2,5 · {R} = {=2.5*R:1} cm.", "Step 2 (energy): m·g·h = m·g·2R + ½·m·v² = m·g·2R + ½·m·g·R ⇒ h<sub>min</sub> = 2.5·R = 2.5 · {R} = {=2.5*R:1} cm.", "Schritt 2 (Energie): m·g·h = m·g·2R + ½·m·v² = m·g·2R + ½·m·g·R ⇒ h<sub>min</sub> = 2,5·R = 2,5 · {R} = {=2.5*R:1} cm."]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-platform-kayma-zor: adım 1 kayma sınırı ω_maks = √(μg/r), adım 2 başka bilgi (süre, karşılaştırma, yeni konum, sürtünme kuvveti, tur sayısı) ----------
  { // aile cembersel-platform-kayma
    const figs = {
      1: (v, f) => { // fabrika döner tablası (üstten); tabla yarıçapı 1,2 m = 84 px
        const s = f.svg(340, 200), cx = 130, cy = 100, k = 70, xs = cx + k * v.r;
        s.add(f.circle(cx, cy, 84), f.dot(cx, cy, 3), donOk(f, cx, cy, 92, 200, 250), f.rect(xs - 10, cy - 10, 20, 20, "obj", 2), f.line(xs - 10, cy, xs + 10, cy, "thin"),
          f.dashed(cx, cy, xs - 10, cy), yaz(f, (cx + xs) / 2, cy - 14, "r = " + f.$("r") + " m"),
          lej(f, 236, 70, ["α = " + f.$("alpha") + " rad/s²", "μ_s = " + f.$("mu"), "t = 0: ω = 0"], 22));
        return s;
      },
      2: (v, f) => { // laboratuvar döner tablası: iki blok; tabla yarıçapı 0,45 m = 85 px
        const s = f.svg(340, 200), cx = 130, cy = 104, k = 190, x1 = cx + k * v.r1, y2 = cy - k * v.r2;
        s.add(f.circle(cx, cy, 85), f.dot(cx, cy, 3), donOk(f, cx, cy, 93, 120, 170), f.rect(x1 - 8, cy - 7, 16, 14, "obj", 2), f.rect(cx - 8, y2 - 7, 16, 14, "liq3", 2), f.rect(cx - 8, y2 - 7, 16, 14, "ghost", 2),
          f.dashed(cx, cy, x1 - 8, cy), f.dashed(cx, cy, cx, y2 + 7), yaz(f, x1, cy + 18, "1"), yaz(f, cx - 16, y2, "2", { a: "end" }),
          lej(f, 232, 40, [FC(f, "1: tahta", "1: wood", "1: Holz"), "r_1 = " + f.$("r1") + " m", "μ_1 = " + f.$("mu1"), FC(f, "2: lastik", "2: rubber", "2: Gummi"), "r_2 = " + f.$("r2") + " m", "μ_2 = " + f.$("mu2")], 20));
        return s;
      },
      3: (v, f) => { // döner servis tablası (üstten): tuzluk r₁'den r₂'ye taşınıyor; tabla yarıçapı 35 cm = 84 px
        const s = f.svg(340, 200), cx = 130, cy = 100, k = 2.7, x1 = cx + k * v.r1, a = -60 * Math.PI / 180, x2 = cx + k * v.r2 * Math.cos(a), y2 = cy + k * v.r2 * Math.sin(a);
        s.add(f.circle(cx, cy, 84), f.dot(cx, cy, 3), donOk(f, cx, cy, 92, 120, 170), f.circle(x1, cy, 7, "obj"), f.dot(x1, cy, 1.5), f.circle(x2, y2, 7, "ghost"),
          f.dashed(cx, cy, x1 - 7, cy), f.dashed(cx, cy, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a)), yaz(f, (cx + x1) / 2, cy + 14, "r_1"), yaz(f, (cx + x2) / 2 - 14, (cy + y2) / 2, "r_2", { a: "end" }),
          lej(f, 236, 70, ["r_1 = " + f.$("r1") + " cm", "r_2 = " + f.$("r2") + " cm", "n_1 = " + f.$("n1") + dk(f)], 22));
        return s;
      },
      4: (v, f) => { // atlıkarınca (yandan): zeminde çanta; 50 px/m
        const s = f.svg(340, 200), cx = 120, yp = 150, k = 50, xb = cx + k * v.r;
        s.add(f.rect(cx - 110, yp, 220, 12, "obj", 2), f.rect(cx - 5, 40, 10, yp - 40), f.poly([[cx - 100, 52], [cx, 22], [cx + 100, 52]], "obj"), f.dashed(cx, 14, cx, yp + 30), f.ground(0, 250, yp + 44),
          f.line(cx - 90, 52, cx - 90, yp, "thin"), f.line(cx + 90, 52, cx + 90, yp, "thin"), f.nesne("bag", xb - 12, yp - 22, 24, 22, ""), donOk(f, cx, 30, 26, 200, 330),
          f.dimH(cx, xb, yp + 20, "r = " + f.$("r") + " m", true, true),
          lej(f, 246, 50, ["n = " + f.$("n") + dk(f), "m = " + f.$("m") + " kg", "μ_s = " + f.$("mu")], 22));
        return s;
      },
      5: (v, f) => { // çömlekçi çarkı (yandan): tabla üstünde kil parçası; 400 px/m
        const s = f.svg(340, 200), cx = 160, yt = 116, k = 400, xk = cx + k * v.r;
        s.add(f.rect(cx - 100, yt, 200, 12, "obj", 3), f.rect(cx - 8, yt + 12, 16, 22), f.rect(cx - 80, yt + 34, 160, 40, "obj", 6), f.ground(40, 280, yt + 74), f.dashed(cx, 60, cx, yt + 34),
          f.path(`M ${xk - 10} ${yt} Q ${xk - 9} ${yt - 14} ${xk} ${yt - 15} Q ${xk + 9} ${yt - 14} ${xk + 10} ${yt} Z`, "obj"), donOk(f, cx, 66, 18, 200, 330),
          olcu(f, cx, xk, yt - 30), yaz(f, xk + 8, yt - 30, "r = " + f.$("r") + " m", { a: "start" }),
          lej(f, 14, 24, ["α = " + f.$("alpha") + " rad/s²", "μ_s = " + f.$("mu"), "t = 0: ω = 0"], 18));
        return s;
      },
    };
    const k1a = "sqrt(10 * mu / r) / alpha", k1d = ["sqrt(10 * mu / r)", "10 * mu / (r * alpha)", "sqrt(r / (10 * mu)) / alpha", "sqrt(10 * mu / r) * alpha"];
    const w1 = "sqrt(10 * mu1 / r1)", w2 = "sqrt(10 * mu2 / r2)";
    const k2a = `10 * min(${w1}, ${w2})`, k2d = [`10 * max(${w1}, ${w2})`, `min(${w1}, ${w2})`, `60 * min(${w1}, ${w2})`, "10 * min(sqrt(mu1 / r1), sqrt(mu2 / r2))"];
    const k3a = "n1 * sqrt(r1 / r2)", k3d = ["n1 * r1 / r2", "n1 * sqrt(r2 / r1)", "n1", "n1 * r1 * r1 / (r2 * r2)"];
    const k4a = "m * (n / 10) * (n / 10) * r", k4d = ["mu * m * 10", "m * (n / 10) * r", "m * n * n * r", "m * (n / 60) * (n / 60) * r"];
    const k5a = "10 * mu / (12 * r * alpha)", k5d = ["10 * mu / (2 * r * alpha)", "10 * mu / (6 * r * alpha)", "sqrt(10 * mu / r) / alpha", "10 * mu / (r * alpha)"];
    QB.add({
      id: "fiz12-cembersel-platform-kayma-zor", subject: "fizik", topic: "cembersel", grade: 12, level: 3,
      aile: "cembersel-platform-kayma", outcome: "FİZ.11.1.10", celdiriciIsaret: true,
      unit: "s", decimals: 1,
      scenarios: [
        { // k1 fabrika döner tablası: sabit α ile hızlanma → kayma anı
          vars: { r: { values: [0.6, 0.8, 1] }, mu: { values: [0.3, 0.4, 0.5] }, alpha: { values: [0.1, 0.2] } },
          where: ayri(1, k1a, k1d),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir dolum fabrikasındaki yatay döner tabla, durgun hâlden {alpha} rad/s² sabit açısal ivmeyle hızlanmaya başlıyor. Tablanın üzerinde, dönme ekseninden {r} m uzakta bir şişe kasası duruyor; kasa ile tabla arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu}. Kasa, hızlanma başladıktan kaç saniye sonra kaymaya başlar? (Teğetsel ivmenin etkisini ihmal edin; g = 10 m/s²)",
            "A horizontal rotary table in a bottling plant starts from rest with a constant angular acceleration of {alpha} rad/s². A bottle crate stands on the table {r} m from the rotation axis; the coefficient of static friction between the crate and the table is μ<sub>s</sub> = {mu}. How many seconds after the start does the crate begin to slip? (Neglect the effect of the tangential acceleration; g = 10 m/s²)",
            "Ein waagerechter Drehtisch in einer Abfüllanlage beginnt aus der Ruhe mit der konstanten Winkelbeschleunigung {alpha} rad/s² zu drehen. Auf dem Tisch steht {r} m von der Drehachse entfernt eine Flaschenkiste; die Haftreibungszahl zwischen Kiste und Tisch ist μ<sub>s</sub> = {mu}. Wie viele Sekunden nach dem Start beginnt die Kiste zu rutschen? (Wirkung der Tangentialbeschleunigung vernachlässigen; g = 10 m/s²)")),
          steps: st2(["1. adım (kayma sınırı): m·ω²·r = μ<sub>s</sub>·m·g ⇒ ω<sub>maks</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):3} rad/s.", "Step 1 (slipping limit): m·ω²·r = μ<sub>s</sub>·m·g ⇒ ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):3} rad/s.", "Schritt 1 (Rutschgrenze): m·ω²·r = μ<sub>s</sub>·m·g ⇒ ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {r}) = {=sqrt(10*mu/r):3} rad/s."],
            ["2. adım (açısal kinematik): durgun hâlden ω = α·t ⇒ t = ω<sub>maks</sub> / α = {=sqrt(10*mu/r):3} / {alpha} = {=sqrt(10*mu/r)/alpha:1} s.", "Step 2 (angular kinematics): from rest ω = α·t ⇒ t = ω<sub>max</sub> / α = {=sqrt(10*mu/r):3} / {alpha} = {=sqrt(10*mu/r)/alpha:1} s.", "Schritt 2 (Winkelkinematik): aus der Ruhe ω = α·t ⇒ t = ω<sub>max</sub> / α = {=sqrt(10*mu/r):3} / {alpha} = {=sqrt(10*mu/r)/alpha:1} s."]),
        },
        { // k2 iki blok: hangisi önce kayar, o andaki devir/dk
          vars: { r1: { values: [0.2, 0.25] }, mu1: { values: [0.3, 0.4] }, r2: { values: [0.3, 0.4] }, mu2: { values: [0.6, 0.8] } },
          where: [`abs(${w1} - ${w2}) > 0.3`].concat(ayri(1, k2a, k2d)),
          answer: k2a, distractors: k2d, unit: DK, figure: figs[2],
          text: X((w) => w("Laboratuvardaki yatay bir döner tablanın üzerinde, dönme ekseninden r<sub>1</sub> = {r1} m uzakta bir tahta blok (μ<sub>1</sub> = {mu1}) ve r<sub>2</sub> = {r2} m uzakta bir lastik blok (μ<sub>2</sub> = {mu2}) duruyor (μ: tablayla statik sürtünme katsayısı). Tablanın dönme hızı yavaş yavaş artırılıyor. Bloklardan biri kaymaya başladığı anda tabla dakikada kaç devir yapmaktadır? (g = 10 m/s², π = 3)",
            "On a horizontal turntable in a laboratory there is a wooden block (μ<sub>1</sub> = {mu1}) r<sub>1</sub> = {r1} m from the rotation axis and a rubber block (μ<sub>2</sub> = {mu2}) r<sub>2</sub> = {r2} m from it (μ: coefficient of static friction with the table). The rotation rate of the table is increased slowly. How many revolutions per minute is the table making at the moment one of the blocks starts to slip? (g = 10 m/s², π = 3)",
            "Auf einem waagerechten Drehtisch im Labor liegen ein Holzklotz (μ<sub>1</sub> = {mu1}) im Abstand r<sub>1</sub> = {r1} m und ein Gummiklotz (μ<sub>2</sub> = {mu2}) im Abstand r<sub>2</sub> = {r2} m von der Drehachse (μ: Haftreibungszahl zum Tisch). Die Drehzahl des Tisches wird langsam erhöht. Wie viele Umdrehungen pro Minute macht der Tisch in dem Moment, in dem einer der Klötze zu rutschen beginnt? (g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (her blok için sınır): ω<sub>1</sub> = √(μ<sub>1</sub>·g / r<sub>1</sub>) = {=sqrt(10*mu1/r1):2} rad/s; ω<sub>2</sub> = √(μ<sub>2</sub>·g / r<sub>2</sub>) = {=sqrt(10*mu2/r2):2} rad/s. Sınırı küçük olan önce kayar: {if:sqrt(10*mu1/r1) < sqrt(10*mu2/r2)|tahta blok|lastik blok}.",
            "Step 1 (limit for each block): ω<sub>1</sub> = √(μ<sub>1</sub>·g / r<sub>1</sub>) = {=sqrt(10*mu1/r1):2} rad/s; ω<sub>2</sub> = √(μ<sub>2</sub>·g / r<sub>2</sub>) = {=sqrt(10*mu2/r2):2} rad/s. The block with the smaller limit slips first: {if:sqrt(10*mu1/r1) < sqrt(10*mu2/r2)|the wooden block|the rubber block}.",
            "Schritt 1 (Grenze je Klotz): ω<sub>1</sub> = √(μ<sub>1</sub>·g / r<sub>1</sub>) = {=sqrt(10*mu1/r1):2} rad/s; ω<sub>2</sub> = √(μ<sub>2</sub>·g / r<sub>2</sub>) = {=sqrt(10*mu2/r2):2} rad/s. Zuerst rutscht der Klotz mit der kleineren Grenze: {if:sqrt(10*mu1/r1) < sqrt(10*mu2/r2)|der Holzklotz|der Gummiklotz}."],
            ["2. adım (çevirme): n = 60·ω / (2π) = 10 · {=min(sqrt(10*mu1/r1),sqrt(10*mu2/r2)):2} = {=10*min(sqrt(10*mu1/r1),sqrt(10*mu2/r2)):1} dev/dk.", "Step 2 (conversion): n = 60·ω / (2π) = 10 · {=min(sqrt(10*mu1/r1),sqrt(10*mu2/r2)):2} = {=10*min(sqrt(10*mu1/r1),sqrt(10*mu2/r2)):1} rpm.", "Schritt 2 (Umrechnung): n = 60·ω / (2π) = 10 · {=min(sqrt(10*mu1/r1),sqrt(10*mu2/r2)):2} = {=10*min(sqrt(10*mu1/r1),sqrt(10*mu2/r2)):1} U/min."]),
        },
        { // k3 döner servis tablası: ilk konumdan μ, yeni konumda en büyük devir
          vars: { r1: { values: [10, 15, 20] }, r2: { values: [8, 25, 30] }, n1: { values: [30, 40, 60] } },
          where: ["n1 * n1 * r1 / 100000 >= 0.15", "n1 * n1 * r1 / 100000 <= 0.8"].concat(ayri(1, k3a, k3d)),
          answer: k3a, distractors: k3d, unit: DK, figure: figs[3],
          text: X((w) => w("Bir yemek masasının ortasındaki döner servis tablasında, dönme ekseninden r<sub>1</sub> = {r1} cm uzaktaki bir tuzluk, tabla dakikada {n1} devir yaparken tam kaymak üzeredir. Tuzluk aynı tablada dönme ekseninden r<sub>2</sub> = {r2} cm uzağa konursa, kaymaması için tabla dakikada en fazla kaç devir yapabilir? (Sürtünme katsayısı değişmez; g = 10 m/s², π = 3)",
            "On the rotating serving tray in the middle of a dining table, a salt shaker r<sub>1</sub> = {r1} cm from the rotation axis is just about to slip when the tray turns at {n1} revolutions per minute. If the shaker is placed r<sub>2</sub> = {r2} cm from the axis on the same tray, what is the greatest number of revolutions per minute the tray can make without the shaker slipping? (The coefficient of friction does not change; g = 10 m/s², π = 3)",
            "Auf dem Drehteller in der Mitte eines Esstischs ist ein Salzstreuer im Abstand r<sub>1</sub> = {r1} cm von der Drehachse gerade an der Rutschgrenze, wenn sich der Teller mit {n1} Umdrehungen pro Minute dreht. Wie viele Umdrehungen pro Minute darf der Teller höchstens machen, wenn der Streuer auf demselben Teller im Abstand r<sub>2</sub> = {r2} cm steht, ohne dass er rutscht? (Die Reibungszahl ändert sich nicht; g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (sürtünme katsayısı): ω<sub>1</sub> = 2π·n<sub>1</sub>/60 = {=n1/10:1} rad/s; sınırda μ<sub>s</sub>·g = ω<sub>1</sub>²·r<sub>1</sub> ⇒ μ<sub>s</sub> = {=n1/10:1}² · {=r1/100:2} / 10 = {=n1*n1*r1/100000:3}.",
            "Step 1 (coefficient of friction): ω<sub>1</sub> = 2π·n<sub>1</sub>/60 = {=n1/10:1} rad/s; at the limit μ<sub>s</sub>·g = ω<sub>1</sub>²·r<sub>1</sub> ⇒ μ<sub>s</sub> = {=n1/10:1}² · {=r1/100:2} / 10 = {=n1*n1*r1/100000:3}.",
            "Schritt 1 (Reibungszahl): ω<sub>1</sub> = 2π·n<sub>1</sub>/60 = {=n1/10:1} rad/s; an der Grenze μ<sub>s</sub>·g = ω<sub>1</sub>²·r<sub>1</sub> ⇒ μ<sub>s</sub> = {=n1/10:1}² · {=r1/100:2} / 10 = {=n1*n1*r1/100000:3}."],
            ["2. adım (yeni konum): ω<sub>2</sub> = √(μ<sub>s</sub>·g / r<sub>2</sub>) = √({=n1*n1*r1/100000:3} · 10 / {=r2/100:2}) = {=n1/10*sqrt(r1/r2):3} rad/s ⇒ n<sub>2</sub> = 60·ω<sub>2</sub>/(2π) = {=n1*sqrt(r1/r2):1} dev/dk.",
              "Step 2 (new position): ω<sub>2</sub> = √(μ<sub>s</sub>·g / r<sub>2</sub>) = √({=n1*n1*r1/100000:3} · 10 / {=r2/100:2}) = {=n1/10*sqrt(r1/r2):3} rad/s ⇒ n<sub>2</sub> = 60·ω<sub>2</sub>/(2π) = {=n1*sqrt(r1/r2):1} rpm.",
              "Schritt 2 (neue Position): ω<sub>2</sub> = √(μ<sub>s</sub>·g / r<sub>2</sub>) = √({=n1*n1*r1/100000:3} · 10 / {=r2/100:2}) = {=n1/10*sqrt(r1/r2):3} rad/s ⇒ n<sub>2</sub> = 60·ω<sub>2</sub>/(2π) = {=n1*sqrt(r1/r2):1} U/min."]),
        },
        { // k4 atlıkarınca: kayıyor mu? kaymıyorsa sürtünme kuvvetinin o anki değeri
          vars: { m: { values: [4, 5, 6] }, r: { values: [1.5, 2] }, n: { values: [6, 8, 10] }, mu: { values: [0.4, 0.5] } },
          where: ["(n / 10) * (n / 10) * r < 10 * mu"].concat(ayri(2, k4a, k4d)),
          answer: k4a, distractors: k4d, unit: "N", decimals: 2, figure: figs[4],
          text: X((w) => w("Lunaparktaki bir atlıkarınca dakikada {n} devir yapıyor. Atlıkarıncanın zemininde, dönme ekseninden {r} m uzakta {m} kg kütleli bir çanta duruyor; çanta ile zemin arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu}. Bu sırada zeminin çantaya uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s², π = 3)",
            "A merry-go-round at an amusement park makes {n} revolutions per minute. On its floor, {r} m from the rotation axis, there is a bag of mass {m} kg; the coefficient of static friction between the bag and the floor is μ<sub>s</sub> = {mu}. What is the friction force exerted by the floor on the bag at this time, in N? (g = 10 m/s², π = 3)",
            "Ein Karussell im Freizeitpark macht {n} Umdrehungen pro Minute. Auf seinem Boden steht {r} m von der Drehachse entfernt eine Tasche der Masse {m} kg; die Haftreibungszahl zwischen Tasche und Boden ist μ<sub>s</sub> = {mu}. Wie groß ist die Reibungskraft, die der Boden in diesem Moment auf die Tasche ausübt, in N? (g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (çevirme ve kayma denetimi): ω = 2π·n/60 = {=n/10:1} rad/s. Kayma sınırı ω<sub>maks</sub> = √(μ<sub>s</sub>·g / r) = {=sqrt(10*mu/r):2} rad/s > ω olduğundan çanta kaymaz; sürtünme statiktir.",
            "Step 1 (conversion and slip check): ω = 2π·n/60 = {=n/10:1} rad/s. The slipping limit ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = {=sqrt(10*mu/r):2} rad/s > ω, so the bag does not slip; the friction is static.",
            "Schritt 1 (Umrechnung und Rutschprüfung): ω = 2π·n/60 = {=n/10:1} rad/s. Die Rutschgrenze ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = {=sqrt(10*mu/r):2} rad/s > ω, die Tasche rutscht also nicht; die Reibung ist Haftreibung."],
            ["2. adım: statik sürtünme yalnız gereken merkezcil kuvvet kadardır (μ<sub>s</sub>·m·g değildir): f<sub>s</sub> = m·ω²·r = {m} · {=n/10:1}² · {r} = {=m*(n/10)*(n/10)*r:2} N.",
              "Step 2: static friction is only as large as the required centripetal force (it is not μ<sub>s</sub>·m·g): f<sub>s</sub> = m·ω²·r = {m} · {=n/10:1}² · {r} = {=m*(n/10)*(n/10)*r:2} N.",
              "Schritt 2: Die Haftreibung ist nur so groß wie die nötige Zentripetalkraft (nicht μ<sub>s</sub>·m·g): f<sub>s</sub> = m·ω²·r = {m} · {=n/10:1}² · {r} = {=m*(n/10)*(n/10)*r:2} N."]),
        },
        { // k5 çömlekçi çarkı: sabit α ile hızlanma → kaymadan önceki tur sayısı
          vars: { mu: { values: [0.4, 0.5, 0.6] }, r: { values: [0.1, 0.15, 0.2] }, alpha: { values: [0.5, 1] } },
          where: ayri(2, k5a, k5d),
          answer: k5a, distractors: k5d, unit: { tr: "tur", en: "turns", de: "Umdrehungen" }, decimals: 2, figure: figs[5],
          text: X((w) => w("Bir çömlekçi çarkı durgun hâlden {alpha} rad/s² sabit açısal ivmeyle dönmeye başlıyor. Çarkın yatay tablasında, dönme ekseninden {r} m uzakta küçük bir kil parçası duruyor; kil ile tabla arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu}. Kil parçası kaymaya başlayana kadar çark kaç tur döner? (Teğetsel ivmenin etkisini ihmal edin; g = 10 m/s², π = 3)",
            "A potter's wheel starts from rest with a constant angular acceleration of {alpha} rad/s². A small lump of clay lies on its horizontal plate {r} m from the rotation axis; the coefficient of static friction between the clay and the plate is μ<sub>s</sub> = {mu}. How many turns does the wheel make until the clay begins to slip? (Neglect the effect of the tangential acceleration; g = 10 m/s², π = 3)",
            "Eine Töpferscheibe beginnt aus der Ruhe mit der konstanten Winkelbeschleunigung {alpha} rad/s² zu drehen. Auf ihrer waagerechten Platte liegt {r} m von der Drehachse entfernt ein kleines Stück Ton; die Haftreibungszahl zwischen Ton und Platte ist μ<sub>s</sub> = {mu}. Wie viele Umdrehungen macht die Scheibe, bis der Ton zu rutschen beginnt? (Wirkung der Tangentialbeschleunigung vernachlässigen; g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (kayma sınırı): ω<sub>maks</sub>² = μ<sub>s</sub>·g / r = {mu} · 10 / {r} = {=10*mu/r:2} rad²/s².", "Step 1 (slipping limit): ω<sub>max</sub>² = μ<sub>s</sub>·g / r = {mu} · 10 / {r} = {=10*mu/r:2} rad²/s².", "Schritt 1 (Rutschgrenze): ω<sub>max</sub>² = μ<sub>s</sub>·g / r = {mu} · 10 / {r} = {=10*mu/r:2} rad²/s²."],
            ["2. adım (açısal kinematik): ω² = 2·α·θ ⇒ θ = {=10*mu/r:2} / (2 · {alpha}) = {=10*mu/(2*r*alpha):2} rad; tur sayısı = θ / (2π) = {=10*mu/(2*r*alpha):2} / 6 = {=10*mu/(12*r*alpha):2} tur.",
              "Step 2 (angular kinematics): ω² = 2·α·θ ⇒ θ = {=10*mu/r:2} / (2 · {alpha}) = {=10*mu/(2*r*alpha):2} rad; number of turns = θ / (2π) = {=10*mu/(2*r*alpha):2} / 6 = {=10*mu/(12*r*alpha):2}.",
              "Schritt 2 (Winkelkinematik): ω² = 2·α·θ ⇒ θ = {=10*mu/r:2} / (2 · {alpha}) = {=10*mu/(2*r*alpha):2} rad; Anzahl der Umdrehungen = θ / (2π) = {=10*mu/(2*r*alpha):2} / 6 = {=10*mu/(12*r*alpha):2}."]),
        },
      ],
    });
  }
})();
