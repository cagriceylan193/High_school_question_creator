// FİZİK · elektrostatik (11. sınıf, Maarif 11: FİZ.11.2.1) — aile-38 (#68): 3 kolay test kalıbı.
// Coulomb kuvveti ile denge, deney verisinden/grafikten Coulomb modeli, Coulomb kuvvetinin merkezcil kuvvet olması.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile38.js) yeniden hesaplar. k = 9·10⁹ N·m²/C², g = 10 N/kg.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E0 = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;
  const KS = (w) => w("(k = 9·10⁹ N·m²/C², g = 10 N/kg)", "(k = 9·10⁹ N·m²/C², g = 10 N/kg)", "(k = 9·10⁹ N·m²/C², g = 10 N/kg)");
  const K = (w) => w("(k = 9·10⁹ N·m²/C²)", "(k = 9·10⁹ N·m²/C²)", "(k = 9·10⁹ N·m²/C²)");
  const et = (f, x, y, s, a = "start") => f.text(x, y, s, { a, halo: true });

  // ---------- Aile "coulomb-denge-kuvvet" (11 | elektrostatik | kolay): Coulomb kuvveti + ağırlık/sürtünme/gerilme dengesi ----------
  QB.add({
    id: "fiz11-coulomb-denge-kuvvet-kolay", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
    aile: "coulomb-denge-kuvvet", celdiriciIsaret: true,
    unit: "g",
    scenarios: [
      { // k1 düşey yalıtkan tüpte, tabandaki yükün itmesiyle havada duran boncuk → kütle
        vars: { Q: { values: [40, 60, 80, 120] }, q: { values: [20, 30, 40] }, r: { values: [2, 3, 4] } },
        where: [E2("0.009 * Q * q / (r * r)"), "0.009 * Q * q / (r * r) >= 0.5", "0.009 * Q * q / (r * r) <= 6"],
        answer: "0.009 * Q * q / (r * r)", decimals: 2, unit: "g",
        distractors: ["0.09 * Q * q / (r * r)", "0.9 * Q * q / (r * r)", "0.009 * Q * q / r", "0.0045 * Q * q / (r * r)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), yb = 162, yt = yb - 22 * v.r;
          s.add(f.line(150, 18, 150, 176), f.line(190, 18, 190, 176), f.ground(120, 220, 176),
            f.yuk(170, yb, "+", { r: 11 }), f.yuk(170, yt, "+", { r: 8, size: 11 }),
            et(f, 140, yb, "+" + f.n(v.Q) + " nC", "end"), et(f, 140, yt, "+" + f.n(v.q) + " nC", "end"),
            f.dimV(214, yt, yb, f.n(v.r) + " cm"));
          return s;
        },
        text: X((w) => w("Düşey duran, yalıtkan ve iç yüzeyi sürtünmesiz bir plastik tüpün tabanına +{Q} nC yüklü küçük bir küre sabitlenmiştir. Tüpün içine bırakılan +{q} nC yüklü küçük bir boncuk, sabit kürenin {r} cm yukarısında havada dengede kalıyor. Boncuğun kütlesi kaç g'dır? " + KS(w),
          "A small sphere with charge +{Q} nC is fixed at the bottom of a vertical, insulating plastic tube with a frictionless inner wall. A small bead with charge +{q} nC dropped into the tube stays at rest in mid-air {r} cm above the fixed sphere. What is the mass of the bead, in g? " + KS(w),
          "Am Boden eines senkrechten, isolierenden Kunststoffrohrs mit reibungsfreier Innenwand ist eine kleine Kugel mit der Ladung +{Q} nC befestigt. Eine in das Rohr gegebene kleine Perle mit der Ladung +{q} nC schwebt {r} cm über der festen Kugel in Ruhe. Wie groß ist die Masse der Perle, in g? " + KS(w))),
        steps: X((w) => [
          w("Boncuk dengede: yukarı itme kuvveti ağırlığa eşit, F = m·g. F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁹·{q}·10⁻⁹ / ({=r/100:2})² = {=0.00009*Q*q/(r*r):5} N.", "The bead is in equilibrium: the upward repulsion equals its weight, F = m·g. F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁹·{q}·10⁻⁹ / ({=r/100:2})² = {=0.00009*Q*q/(r*r):5} N.", "Die Perle ist im Gleichgewicht: Die Abstoßung nach oben ist gleich der Gewichtskraft, F = m·g. F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁹·{q}·10⁻⁹ / ({=r/100:2})² = {=0.00009*Q*q/(r*r):5} N."),
          w("m = F/g = {=0.00009*Q*q/(r*r):5} / 10 kg = {=0.009*Q*q/(r*r):2} g.", "m = F/g = {=0.00009*Q*q/(r*r):5} / 10 kg = {=0.009*Q*q/(r*r):2} g.", "m = F/g = {=0.00009*Q*q/(r*r):5} / 10 kg = {=0.009*Q*q/(r*r):2} g.")]),
      },
      { // k2 tavandaki yükün çekimiyle altında asılı kalan küre → uzaklık (ters soru)
        vars: { Q: { values: [60, 80, 100, 120, 150] }, q: { values: [20, 40, 50, 60] }, r: { values: [3, 4, 5, 6] }, m: "0.009 * Q * q / (r * r)" },
        where: [E2("m"), "m >= 0.5", "m <= 5"],
        answer: "r", decimals: 1, unit: "cm",
        distractors: ["r * r", "2 * r", "r / 2", "r * sqrt(2)"],
        figure: (v, f) => {
          const s = f.svg(340, 150), y1 = 46, y2 = y1 + 14 * v.r;
          s.add(f.tavan(120, 220, 18), f.line(170, 18, 170, y1 - 12, "ln thick"), f.yuk(170, y1, "+", { r: 12 }), f.yuk(170, y2, "−", { r: 8, size: 11 }),
            et(f, 188, y1, "+" + f.n(v.Q) + " nC"), et(f, 184, y2, "−" + f.n(v.q) + " nC, " + f.n(v.m) + " g"),
            f.dimV(140, y1, y2, "r = ?", true));
          return s;
        },
        text: X((w) => w("Tavana yalıtkan bir çubukla sabitlenmiş +{Q} nC yüklü küçük bir kürenin tam altında, −{q} nC yüklü ve {m} g kütleli küçük bir küre, çekim kuvveti sayesinde bir an için havada hareketsiz duruyor. İki kürenin merkezleri arasındaki uzaklık r kaç cm'dir? " + KS(w),
          "A small sphere with charge +{Q} nC is fixed to the ceiling by an insulating rod. Directly below it, a small sphere of mass {m} g and charge −{q} nC hangs motionless in mid-air for a moment, held by the attraction. What is the distance r between the centres of the spheres, in cm? " + KS(w),
          "Eine kleine Kugel mit der Ladung +{Q} nC ist mit einem isolierenden Stab an der Decke befestigt. Genau darunter schwebt eine kleine Kugel der Masse {m} g mit der Ladung −{q} nC durch die Anziehung kurz bewegungslos in der Luft. Wie groß ist der Abstand r der Kugelmittelpunkte, in cm? " + KS(w))),
        steps: X((w) => [
          w("Çekim kuvveti ağırlığı dengeler: k·Q·q/r² = m·g → r² = k·Q·q/(m·g).", "The attraction balances the weight: k·Q·q/r² = m·g → r² = k·Q·q/(m·g).", "Die Anziehung hält der Gewichtskraft das Gleichgewicht: k·Q·q/r² = m·g → r² = k·Q·q/(m·g)."),
          w("r² = 9·10⁹·{Q}·10⁻⁹·{q}·10⁻⁹ / ({=m/1000:5}·10) = {=r*r/10000:4} m² → r = {=r/100:2} m = {r} cm.", "r² = 9·10⁹·{Q}·10⁻⁹·{q}·10⁻⁹ / ({=m/1000:5}·10) = {=r*r/10000:4} m² → r = {=r/100:2} m = {r} cm.", "r² = 9·10⁹·{Q}·10⁻⁹·{q}·10⁻⁹ / ({=m/1000:5}·10) = {=r*r/10000:4} m² → r = {=r/100:2} m = {r} cm.")]),
      },
      { // k3 masadaki blok itiliyor ama kaymıyor → statik sürtünme kuvveti
        vars: { Q: { values: [2, 3, 4] }, q: { values: [1, 2, 3] }, r: { values: [10, 15, 30] }, m: { values: [0.5, 1, 2] }, mu: { values: [0.3, 0.4, 0.5] } },
        where: [E1("90 * Q * q / (r * r)"), "mu * m * 10 > 90 * Q * q / (r * r) + 0.2", "abs(mu * m * 10 - 180 * Q * q / (r * r)) > 0.01"],
        answer: "90 * Q * q / (r * r)", decimals: 1, unit: "N",
        distractors: ["mu * m * 10", "mu * m * 10 - 90 * Q * q / (r * r)", "180 * Q * q / (r * r)", "mu * m * 10 + 90 * Q * q / (r * r)"],
        figure: (v, f) => {
          const s = f.svg(340, 172), xb = 60 + 7 * v.r;
          s.add(f.ground(14, 326, 120), f.yukluKure(60, 68, 20, "+", { n: 6, ayak: 32, et: "+" + f.n(v.Q) + " μC" }),
            f.rect(xb - 25, 86, 50, 34, "obj", 2), f.text(xb, 103, "+" + f.n(v.q) + " μC", { size: 12, halo: true }),
            et(f, xb, 70, f.n(v.m) + " kg, μ_s = " + f.n(v.mu), xb > 250 ? "end" : "middle"), f.dimH(60, xb, 144, f.n(v.r) + " cm", true));
          return s;
        },
        text: X((w) => w("Yatay bir masada, yalıtkan ayağı üzerine sabitlenmiş +{Q} μC yüklü kürenin yanında, +{q} μC yüklü {m} kg kütleli küçük bir blok duruyor. Küre ile bloğun merkezleri arası {r} cm'dir; blok ile masa arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olup blok kaymıyor. Masanın bloğa uyguladığı sürtünme kuvveti kaç N'dur? " + KS(w),
          "On a horizontal table, a small block of mass {m} kg with charge +{q} μC rests next to a sphere with charge +{Q} μC fixed on an insulating stand. The centres are {r} cm apart; the coefficient of static friction between block and table is {mu} and the block does not slide. What is the friction force exerted by the table on the block, in N? " + KS(w),
          "Auf einem waagerechten Tisch liegt neben einer auf einem isolierenden Fuß befestigten Kugel mit der Ladung +{Q} μC ein kleiner Klotz der Masse {m} kg mit der Ladung +{q} μC. Die Mittelpunkte sind {r} cm voneinander entfernt; die Haftreibungszahl zwischen Klotz und Tisch ist {mu}, und der Klotz rutscht nicht. Wie groß ist die Reibungskraft des Tisches auf den Klotz, in N? " + KS(w))),
        steps: X((w) => [
          w("İtme kuvveti: F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / ({=r/100:2})² = {=90*Q*q/(r*r):1} N. En büyük statik sürtünme μ<sub>s</sub>·m·g = {=mu*m*10:1} N daha büyük, blok kaymaz.", "Repulsion: F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / ({=r/100:2})² = {=90*Q*q/(r*r):1} N. The maximum static friction μ<sub>s</sub>·m·g = {=mu*m*10:1} N is larger, so the block stays.", "Abstoßung: F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / ({=r/100:2})² = {=90*Q*q/(r*r):1} N. Die maximale Haftreibung μ<sub>s</sub>·m·g = {=mu*m*10:1} N ist größer, der Klotz bleibt liegen."),
          w("Blok dengede olduğundan sürtünme kuvveti itme kuvvetine eşittir: f<sub>s</sub> = {=90*Q*q/(r*r):1} N (μ<sub>s</sub>·m·g değil).", "Since the block is in equilibrium, friction equals the repulsion: f<sub>s</sub> = {=90*Q*q/(r*r):1} N (not μ<sub>s</sub>·m·g).", "Da der Klotz im Gleichgewicht ist, ist die Reibung gleich der Abstoßung: f<sub>H</sub> = {=90*Q*q/(r*r):1} N (nicht μ<sub>s</sub>·m·g).")]),
      },
      { // k4 iple asılı küre, altındaki zıt yük aşağı çeker → ip gerilmesi
        vars: { m: { values: [20, 30, 40, 50] }, Q: { values: [1, 2] }, q: { values: [0.5, 1] }, r: { values: [10, 15, 30] } },
        where: [E2("m / 100 + 90 * Q * q / (r * r)")],
        answer: "m / 100 + 90 * Q * q / (r * r)", decimals: 2, unit: "N",
        distractors: ["m / 100 - 90 * Q * q / (r * r)", "m / 100", "90 * Q * q / (r * r)", "10 * m + 90 * Q * q / (r * r)"],
        figure: (v, f) => {
          const s = f.svg(340, 214), y1 = 70, y2 = y1 + 3.6 * v.r;
          s.add(f.tavan(120, 220, 16), f.line(170, 16, 170, y1 - 10), f.yuk(170, y1, "+", { r: 10, size: 11 }),
            et(f, 186, y1, "+" + f.n(v.q) + " μC, " + f.n(v.m) + " g"), f.text(162, 40, FC(f, "ip", "string", "Faden"), { a: "end", cls: "mut" }),
            f.yuk(170, y2, "−", { r: 12 }), f.line(170, y2 + 12, 170, 202, "ln thick"), f.ground(140, 200, 202), et(f, 188, y2, "−" + f.n(v.Q) + " μC"),
            f.dimV(130, y1, y2, f.n(v.r) + " cm", true));
          return s;
        },
        text: X((w) => w("Tavana yalıtkan bir iple asılı, {m} g kütleli küçük bir kürenin yükü +{q} μC'dur. Kürenin {r} cm altına, yalıtkan ayak üzerinde −{Q} μC yüklü küçük bir küre sabitleniyor ve asılı küre dengede kalıyor. İpteki gerilme kuvveti kaç N olur? " + KS(w),
          "A small sphere of mass {m} g hangs from the ceiling on an insulating string and carries a charge of +{q} μC. A small sphere with charge −{Q} μC is fixed on an insulating stand {r} cm directly below it, and the hanging sphere stays in equilibrium. What is the tension in the string, in N? " + KS(w),
          "Eine kleine Kugel der Masse {m} g hängt an einem isolierenden Faden an der Decke und trägt die Ladung +{q} μC. {r} cm genau darunter wird eine kleine Kugel mit der Ladung −{Q} μC auf einem isolierenden Fuß befestigt; die hängende Kugel bleibt im Gleichgewicht. Wie groß ist die Fadenkraft, in N? " + KS(w))),
        steps: X((w) => [
          w("Ağırlık G = m·g = {=m/1000:3}·10 = {=m/100:2} N; çekim kuvveti F = k·Q·q/r² = {=90*Q*q/(r*r):3} N, ikisi de aşağı yönlüdür.", "Weight G = m·g = {=m/1000:3}·10 = {=m/100:2} N; attraction F = k·Q·q/r² = {=90*Q*q/(r*r):3} N; both point downward.", "Gewichtskraft G = m·g = {=m/1000:3}·10 = {=m/100:2} N; Anziehung F = k·Q·q/r² = {=90*Q*q/(r*r):3} N; beide zeigen nach unten."),
          w("İp bu ikisini dengeler: T = G + F = {=m/100+90*Q*q/(r*r):2} N.", "The string balances both: T = G + F = {=m/100+90*Q*q/(r*r):2} N.", "Der Faden hält beiden das Gleichgewicht: T = G + F = {=m/100+90*Q*q/(r*r):2} N.")]),
      },
      { // k5 dinamometreye asılı küre, altına aynı işaretli yük → dinamometrenin gösterdiği değer azalır
        vars: { m: { values: [100, 150, 200, 250] }, Q: { values: [1, 2, 3] }, q: { values: [0.2, 0.5, 1] }, r: { values: [15, 20, 30] } },
        where: [E2("m / 100 - 90 * Q * q / (r * r)"), "m / 100 - 90 * Q * q / (r * r) >= 0.1", "abs(m / 100 - 180 * Q * q / (r * r)) > 0.01"],
        answer: "m / 100 - 90 * Q * q / (r * r)", decimals: 2, unit: "N",
        distractors: ["m / 100 + 90 * Q * q / (r * r)", "m / 100", "90 * Q * q / (r * r)", "10 * m - 90 * Q * q / (r * r)"],
        figure: (v, f) => {
          const s = f.svg(340, 244), y1 = 102, y2 = y1 + 3.6 * v.r;
          s.add(f.tavan(120, 220, 10), f.dinamometre(170, 10, "?"), f.line(170, 84, 170, y1 - 10), f.yuk(170, y1, "+", { r: 10, size: 11 }),
            et(f, 186, y1, "+" + f.n(v.q) + " μC, " + f.n(v.m) + " g"),
            f.yuk(170, y2, "+", { r: 12 }), f.line(170, y2 + 12, 170, 232, "ln thick"), f.ground(140, 200, 232), et(f, 188, y2, "+" + f.n(v.Q) + " μC"),
            f.dimV(130, y1, y2, f.n(v.r) + " cm", true));
          return s;
        },
        text: X((w) => w("Laboratuvarda bir öğrenci, dinamometrenin kancasına +{q} μC yüklü, {m} g kütleli bir metal bilyeyi ipek iplikle bağlıyor. Sonra +{Q} μC yüklü ikinci bir bilyeyi, plastik bir sehpa üzerinde birincinin {r} cm aşağısına koyuyor. Asılı bilye hareketsiz kaldığına göre dinamometrede okunan değer kaç N'dur? " + KS(w),
          "In the lab a student ties a metal ball of mass {m} g carrying +{q} μC to the hook of a spring balance with a silk thread. Then a second ball carrying +{Q} μC is placed on a plastic stand {r} cm below the first. As the hanging ball stays still, what value is read on the spring balance, in N? " + KS(w),
          "Im Labor bindet eine Schülerin eine Metallkugel der Masse {m} g mit der Ladung +{q} μC mit einem Seidenfaden an den Haken eines Kraftmessers. Dann legt sie eine zweite Kugel mit der Ladung +{Q} μC auf einem Kunststoffständer {r} cm unter die erste. Die hängende Kugel bleibt in Ruhe; welcher Wert wird am Kraftmesser abgelesen, in N? " + KS(w))),
        steps: X((w) => [
          w("Ağırlık G = {=m/1000:2}·10 = {=m/100:2} N (aşağı); itme kuvveti F = k·Q·q/r² = {=90*Q*q/(r*r):3} N (yukarı).", "Weight G = {=m/1000:2}·10 = {=m/100:2} N (down); repulsion F = k·Q·q/r² = {=90*Q*q/(r*r):3} N (up).", "Gewichtskraft G = {=m/1000:2}·10 = {=m/100:2} N (nach unten); Abstoßung F = k·Q·q/r² = {=90*Q*q/(r*r):3} N (nach oben)."),
          w("Dinamometre kalan kuvveti taşır: T = G − F = {=m/100-90*Q*q/(r*r):2} N.", "The spring balance carries the rest: T = G − F = {=m/100-90*Q*q/(r*r):2} N.", "Der Kraftmesser trägt den Rest: T = G − F = {=m/100-90*Q*q/(r*r):2} N.")]),
      },
    ],
  });

  // ---------- Aile "coulomb-veri-grafik" (11 | elektrostatik | kolay): deney verisinden Coulomb modeli ----------
  // doğrusal grafik(ler): o = {xmax, ymax, xt, yt, xL, yL, cizgiler: [[x, y, ad]…] (orijinden (x, y)'ye; ad: uçtaki etiket)}
  function grafFig(f, o) {
    const s = f.svg(340, 180), gx = 58, gy = 34, gw = 166, gh = 112;
    const P = (x, y) => [gx + (x / o.xmax) * gw, gy + gh - (y / o.ymax) * gh];
    const [c0, ...cs] = o.cizgiler;
    s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.xmax, ymax: o.ymax, xticks: o.xt, yticks: o.yt, pts: [[0, 0], [c0[0], c0[1]]],
      fx: (t) => f.n(t), fy: (F) => f.n(F), xLabel: o.xL, yLabel: o.yL }));
    cs.forEach((c) => s.add(f.polyline([P(0, 0), P(c[0], c[1])], "plot")));
    o.cizgiler.forEach((c) => { if (c[2]) { const [px, py] = P(c[0], c[1]); s.add(f.text(px + 6, py - 6, c[2], { a: "start", cls: "b", halo: true })); } });
    if (o.ad) s.add(f.text(330, 14, o.ad, { a: "end", cls: "mut", halo: true }));
    return s;
  }
  QB.add({
    id: "fiz11-coulomb-veri-grafik-kolay", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
    aile: "coulomb-veri-grafik", celdiriciIsaret: true,
    unit: "μC",
    scenarios: [
      { // k1 F–q₂ grafiği (q₁, r sabit) → q₁
        vars: { q1: { values: [2, 3, 5, 6] }, a: { values: [2, 4] } },
        answer: "q1", decimals: 1, unit: "μC",
        distractors: ["q1 / 2", "2 * q1", "10 * q1 / 3", "3 * q1 / 10"],
        figure: (v, f) => grafFig(f, { xmax: 2.5 * v.a, ymax: 0.25 * v.q1 * v.a, xt: [v.a, 2 * v.a], yt: [0.1 * v.q1 * v.a, 0.2 * v.q1 * v.a],
          xL: "q_2 (μC)", yL: "F (N)", cizgiler: [[2 * v.a, 0.2 * v.q1 * v.a]] }),
        text: X((w) => w("Bir deneyde yalıtkan ayaklar üzerindeki iki küçük yüklü kürenin merkezleri arası 30 cm'de sabit tutuluyor. Birinci kürenin yükü q<sub>1</sub> sabit kalırken ikinci kürenin yükü q<sub>2</sub> değiştiriliyor ve aralarındaki kuvvet F ölçülüyor; sonuçlar grafikteki gibidir. q<sub>1</sub> kaç μC'dur? " + K(w),
          "In an experiment two small charged spheres on insulating stands are kept 30 cm apart (centre to centre). The charge q<sub>1</sub> of the first sphere stays fixed while the charge q<sub>2</sub> of the second is varied and the force F between them is measured; the results are shown in the graph. What is q<sub>1</sub>, in μC? " + K(w),
          "In einem Versuch werden zwei kleine geladene Kugeln auf isolierenden Füßen in 30 cm Mittelpunktsabstand gehalten. Die Ladung q<sub>1</sub> der ersten Kugel bleibt fest, die Ladung q<sub>2</sub> der zweiten wird verändert und die Kraft F zwischen ihnen gemessen; das Diagramm zeigt die Ergebnisse. Wie groß ist q<sub>1</sub>, in μC? " + K(w))),
        steps: X((w) => [
          w("Grafikten q<sub>2</sub> = {a} μC iken F = {=0.1*q1*a:1} N okunur. Coulomb yasası: F = k·q<sub>1</sub>·q<sub>2</sub>/r², r = 0,3 m.", "From the graph, F = {=0.1*q1*a:1} N when q<sub>2</sub> = {a} μC. Coulomb's law: F = k·q<sub>1</sub>·q<sub>2</sub>/r², r = 0.3 m.", "Aus dem Diagramm: F = {=0.1*q1*a:1} N bei q<sub>2</sub> = {a} μC. Coulombsches Gesetz: F = k·q<sub>1</sub>·q<sub>2</sub>/r², r = 0,3 m."),
          w("q<sub>1</sub> = F·r²/(k·q<sub>2</sub>) = {=0.1*q1*a:1}·0,09 / (9·10⁹·{a}·10⁻⁶) = {q1}·10⁻⁶ C = {q1} μC.", "q<sub>1</sub> = F·r²/(k·q<sub>2</sub>) = {=0.1*q1*a:1}·0.09 / (9·10⁹·{a}·10⁻⁶) = {q1}·10⁻⁶ C = {q1} μC.", "q<sub>1</sub> = F·r²/(k·q<sub>2</sub>) = {=0.1*q1*a:1}·0,09 / (9·10⁹·{a}·10⁻⁶) = {q1}·10⁻⁶ C = {q1} μC.")]),
      },
      { // k2 F–1/r² grafiği (özdeş yükler) → q
        vars: { q: { values: [2, 3, 4, 5, 6] }, X: { values: [25, 100] } },
        answer: "q", decimals: 1, unit: "μC",
        distractors: ["q * q", "2 * q", "q / 2", "q * sqrt(2)"],
        figure: (v, f) => grafFig(f, { xmax: 1.25 * v.X, ymax: 0.0113 * v.q * v.q * v.X, xt: [v.X], yt: [0.009 * v.q * v.q * v.X],
          xL: "1/r² (m⁻²)", yL: "F (N)", cizgiler: [[1.1 * v.X, 0.0099 * v.q * v.q * v.X]] }),
        text: X((w) => w("Yükleri eşit (q) iki küçük yüklü balon arasındaki uzaklık r değiştirilerek aralarındaki kuvvet F ölçülüyor. F'nin 1/r²'ye göre grafiği şekildeki gibi bir doğrudur. Balonların her birinin yükü q kaç μC'dur? " + K(w),
          "The distance r between two small charged balloons with equal charges q is varied and the force F between them is measured. The graph of F against 1/r² is the straight line shown. What is the charge q of each balloon, in μC? " + K(w),
          "Der Abstand r zweier kleiner geladener Ballons mit gleichen Ladungen q wird verändert und die Kraft F zwischen ihnen gemessen. Das Diagramm von F über 1/r² ist die gezeigte Gerade. Wie groß ist die Ladung q jedes Ballons, in μC? " + K(w))),
        steps: X((w) => [
          w("F = k·q²·(1/r²) olduğundan doğrunun eğimi k·q²'dir: eğim = {=0.009*q*q*X:3} / {X} = {=0.009*q*q:3} N·m².", "Since F = k·q²·(1/r²), the slope of the line is k·q²: slope = {=0.009*q*q*X:3} / {X} = {=0.009*q*q:3} N·m².", "Wegen F = k·q²·(1/r²) ist die Steigung k·q²: Steigung = {=0.009*q*q*X:3} / {X} = {=0.009*q*q:3} N·m²."),
          w("q² = {=0.009*q*q:3} / (9·10⁹) = {=q*q}·10⁻¹² C² → q = {q}·10⁻⁶ C = {q} μC.", "q² = {=0.009*q*q:3} / (9·10⁹) = {=q*q}·10⁻¹² C² → q = {q}·10⁻⁶ C = {q} μC.", "q² = {=0.009*q*q:3} / (9·10⁹) = {=q*q}·10⁻¹² C² → q = {q}·10⁻⁶ C = {q} μC.")]),
      },
      { // k3 burulma terazisi ölçüm tablosu: 3r₀ uzaklıktaki kuvvet (tablodaki boşluk)
        vars: { F0: { values: [36, 72, 108, 144] }, r0: { values: [2, 3, 4, 5] } },
        answer: "F0 / 9", decimals: 0, unit: "mN",
        distractors: ["F0 / 3", "F0 / 6", "F0 / 8", "F0 / 4"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.table(80, 14, [90, 90], 30, [["r (cm)", "F (mN)"], [f.n(v.r0), f.n(v.F0)], [f.n(2 * v.r0), f.n(v.F0 / 4)], [f.n(3 * v.r0), "?"]]));
          return s;
        },
        text: X((w) => w("Bir burulma terazisi deneyinde, yükleri değişmeyen iki küçük kürenin merkezleri arasındaki uzaklık r ve aralarındaki elektriksel kuvvet F ölçülüp tabloya yazılıyor. Tablodaki boş yere yazılması gereken kuvvet kaç mN'dur?",
          "In a torsion balance experiment, the distance r between the centres of two small spheres with unchanged charges and the electric force F between them are measured and recorded in the table. What force belongs in the empty cell of the table, in mN?",
          "In einem Torsionswaagen-Versuch werden der Mittelpunktsabstand r zweier kleiner Kugeln mit unveränderten Ladungen und die elektrische Kraft F zwischen ihnen gemessen und in die Tabelle eingetragen. Welche Kraft gehört in das leere Feld der Tabelle, in mN?")),
        steps: X((w) => [
          w("Tablo: uzaklık 2 katına çıkınca kuvvet 1/4'üne iniyor ({F0} mN → {=F0/4} mN) → F ∝ 1/r².", "Table: when the distance doubles, the force drops from {F0} to {=F0/4}, i.e. to 1/4 → F ∝ 1/r².", "Tabelle: Bei doppeltem Abstand sinkt die Kraft von {F0} auf {=F0/4}, also auf 1/4 → F ∝ 1/r²."),
          w("Uzaklık 3 katı olunca kuvvet 1/9'una iner: F = {F0} / 9 = {=F0/9} mN.", "At three times the distance the force drops to 1/9: F = {F0} / 9 = {=F0/9} mN.", "Beim dreifachen Abstand sinkt die Kraft auf 1/9: F = {F0} / 9 = {=F0/9} mN.")]),
      },
      { // k4 F–(q₁·q₂) grafiği, farklı yük çiftleri aynı uzaklıkta → r
        vars: { r: { values: [10, 15, 20, 30] }, P: { values: [4, 8, 12] } },
        answer: "r", decimals: 0, unit: "cm",
        distractors: ["r * r / 100", "2 * r", "r / 2", "r * sqrt(10)"],
        figure: (v, f) => grafFig(f, { xmax: 1.25 * v.P, ymax: 1.25 * 90 * v.P / (v.r * v.r), xt: [v.P], yt: [90 * v.P / (v.r * v.r)],
          xL: "q_1·q_2 (μC²)", yL: "F (N)", cizgiler: [[1.12 * v.P, 1.12 * 90 * v.P / (v.r * v.r)]] }),
        text: X((w) => w("Farklı yük çiftleri, merkezleri arasındaki uzaklık hep aynı (r) kalacak şekilde yerleştirilip aralarındaki kuvvet ölçülüyor. Kuvvetin yüklerin çarpımına (q<sub>1</sub>·q<sub>2</sub>) göre grafiği şekildeki gibidir. r kaç cm'dir? " + K(w),
          "Different pairs of charges are placed with the same centre-to-centre distance r and the force between them is measured. The graph of the force against the product of the charges (q<sub>1</sub>·q<sub>2</sub>) is shown. What is r, in cm? " + K(w),
          "Verschiedene Ladungspaare werden stets im gleichen Mittelpunktsabstand r aufgestellt und die Kraft zwischen ihnen gemessen. Das Diagramm zeigt die Kraft über dem Produkt der Ladungen (q<sub>1</sub>·q<sub>2</sub>). Wie groß ist r, in cm? " + K(w))),
        steps: X((w) => [
          w("F = (k/r²)·q<sub>1</sub>q<sub>2</sub>: eğim k/r² = {=90*P/(r*r):1} / ({P}·10⁻¹²) = {=9e13/(r*r):0} N/C².", "F = (k/r²)·q<sub>1</sub>q<sub>2</sub>: slope k/r² = {=90*P/(r*r):1} / ({P}·10⁻¹²) = {=9e13/(r*r):0} N/C².", "F = (k/r²)·q<sub>1</sub>q<sub>2</sub>: Steigung k/r² = {=90*P/(r*r):1} / ({P}·10⁻¹²) = {=9e13/(r*r):0} N/C²."),
          w("r² = 9·10⁹ / {=9e13/(r*r):0} = {=r*r/10000:2} m² → r = {=r/100:1} m = {r} cm.", "r² = 9·10⁹ / {=9e13/(r*r):0} = {=r*r/10000:2} m² → r = {=r/100:1} m = {r} cm.", "r² = 9·10⁹ / {=9e13/(r*r):0} = {=r*r/10000:2} m² → r = {=r/100:1} m = {r} cm.")]),
      },
      { // k5 iki düzeneğin F–q₁q₂ doğruları (K, L) → uzaklık oranı
        vars: { i: { values: [1, 2, 3, 4] }, FL: { values: [0.8, 1.6, 3.2] }, FK: "pick(i, 4, 2.25, 6.25, 1.5625) * FL" },
        // i: (K'nin eğimi / L'nin eğimi) = 4, 9/4, 25/4, 25/16 → r_L / r_K = 2, 1,5, 2,5, 1,25
        answer: "pick(i, 2, 1.5, 2.5, 1.25)", decimals: 2, unit: "",
        distractors: ["FK / FL", "1 / pick(i, 2, 1.5, 2.5, 1.25)", "2 * pick(i, 2, 1.5, 2.5, 1.25)", "pick(i, 2, 1.5, 2.5, 1.25) / 2"],
        figure: (v, f) => {
          const FK = v.FK;
          return grafFig(f, { xmax: 5, ymax: 1.25 * FK, xt: [4], yt: [v.FL, FK], xL: "q_1·q_2 (μC²)", yL: "F (N)",
            cizgiler: [[4.4, 1.1 * FK, "K"], [4.4, 1.1 * v.FL, "L"]] });
        },
        text: X((w) => w("K ve L düzeneklerinde, yük çiftleri arasındaki uzaklık her düzenekte kendi içinde sabit (sırasıyla r<sub>K</sub> ve r<sub>L</sub>) tutularak kuvvetin yüklerin çarpımına göre değişimi ölçülüyor; sonuçlar grafikteki gibidir. r<sub>L</sub> / r<sub>K</sub> oranı kaçtır?",
          "In set-ups K and L the force between pairs of charges is measured against the product of the charges, with the separation fixed within each set-up (r<sub>K</sub> and r<sub>L</sub>, respectively); the results are shown in the graph. What is the ratio r<sub>L</sub> / r<sub>K</sub>?",
          "In den Anordnungen K und L wird die Kraft zwischen Ladungspaaren über dem Produkt der Ladungen gemessen, wobei der Abstand in jeder Anordnung fest ist (r<sub>K</sub> bzw. r<sub>L</sub>); das Diagramm zeigt die Ergebnisse. Wie groß ist das Verhältnis r<sub>L</sub> / r<sub>K</sub>?")),
        steps: X((w) => [
          w("Doğruların eğimi k/r²'dir. Aynı q<sub>1</sub>q<sub>2</sub> = 4 μC² için F<sub>K</sub> / F<sub>L</sub> = {FK} / {FL} = r<sub>L</sub>² / r<sub>K</sub>² (kuvvet uzaklığın karesiyle ters orantılı).", "The slope of each line is k/r². For the same q<sub>1</sub>q<sub>2</sub> = 4 μC², F<sub>K</sub> / F<sub>L</sub> = {FK} / {FL} = r<sub>L</sub>² / r<sub>K</sub>² (the force is inversely proportional to the square of the distance).", "Die Steigung jeder Geraden ist k/r². Bei gleichem q<sub>1</sub>q<sub>2</sub> = 4 μC² gilt F<sub>K</sub> / F<sub>L</sub> = {FK} / {FL} = r<sub>L</sub>² / r<sub>K</sub>² (die Kraft ist umgekehrt proportional zum Quadrat des Abstands)."),
          w("r<sub>L</sub> / r<sub>K</sub> = √({FK} / {FL}) = {=pick(i,2,1.5,2.5,1.25):2}.", "r<sub>L</sub> / r<sub>K</sub> = √({FK} / {FL}) = {=pick(i,2,1.5,2.5,1.25):2}.", "r<sub>L</sub> / r<sub>K</sub> = √({FK} / {FL}) = {=pick(i,2,1.5,2.5,1.25):2}.")]),
      },
    ],
  });

  // ---------- Aile "coulomb-cembersel" (11 | elektrostatik | kolay): Coulomb kuvveti merkezcil kuvvettir ----------
  // yörünge şekli: merkez (cx, cy), yarıçap R px; o: {merkez (svg), cisim (svg, yörüngede sağda), ok (hız etiketi), rEt, cerceve}
  function yorFig(f, o) {
    const s = f.svg(340, o.h || 240), cx = o.cx || 150, cy = o.cy || 120, R = o.R;
    if (o.cerceve) s.add(f.rect(10, 6, 320, (o.h || 240) - 12, "thin", 4));
    s.add(f.circle(cx, cy, R, "ghost"), f.line(cx, cy, cx + R, cy, "thin"), o.merkez(cx, cy), o.cisim(cx + R, cy),
      f.arrow(cx + R, cy - 10, cx + R, cy - 48, "acc"), f.text(cx + R + 6, cy - 36, o.ok, { a: "start", cls: "b", halo: true }));
    if (o.rEt) s.add(f.text(cx + R / 2, cy - 11, o.rEt, { cls: "mut", halo: true }));
    if (o.et) o.et(s, cx, cy, R);
    return s;
  }
  QB.add({
    id: "fiz11-coulomb-cembersel-kolay", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
    aile: "coulomb-cembersel", celdiriciIsaret: true,
    unit: "m/s",
    scenarios: [
      { // k1 hava masası: sabit merkez yük etrafında dönen disk → sürat
        vars: { Q: { values: [2, 3, 4, 5, 6] }, q: { values: [1, 2, 3] }, r: { values: [20, 30, 40] }, v: { values: [1, 1.5, 2, 2.5, 3] }, m: "round(900 * Q * q / (r * v * v))" },
        where: [E0("900 * Q * q / (r * v * v)"), "m >= 50", "m <= 250"],
        answer: "v", decimals: 1, unit: "m/s",
        distractors: ["v * v", "v * sqrt(2)", "v / 2", "v * r / 10"],
        figure: (v, f) => yorFig(f, { R: 60 + v.r, cerceve: true, ok: "v = ?", rEt: f.n(v.r) + " cm",
          merkez: (x, y) => f.yuk(x, y, "+", { r: 9, size: 11 }) + f.text(x, y + 22, "+" + f.n(v.Q) + " μC", { halo: true }),
          cisim: (x, y) => f.yuk(x, y, "−", { r: 7, size: 10 }),
          et: (s, cx, cy, R) => s.add(f.text(cx + R + 6, cy + 22, "−" + f.n(v.q) + " μC, " + f.n(v.m) + " g", { a: "start", halo: true })) }),
        text: X((w) => w("Yatay ve sürtünmesiz bir hava masasının ortasına +{Q} μC yüklü küçük bir cisim sabitlenmiştir. −{q} μC yüklü, {m} g kütleli bir disk, bu cismin çevresinde {r} cm yarıçaplı çembersel yörüngede sabit süratle dönüyor. Diskin sürati kaç m/s'dir? " + K(w),
          "A small object with charge +{Q} μC is fixed at the centre of a horizontal, frictionless air table. A puck of mass {m} g and charge −{q} μC moves around it at constant speed on a circle of radius {r} cm. What is the speed of the puck, in m/s? " + K(w),
          "In der Mitte eines waagerechten, reibungsfreien Lufttisches ist ein kleiner Körper mit der Ladung +{Q} μC befestigt. Ein Puck der Masse {m} g mit der Ladung −{q} μC umkreist ihn mit konstantem Geschwindigkeitsbetrag auf einer Kreisbahn mit dem Radius {r} cm. Wie groß ist die Geschwindigkeit des Pucks, in m/s? " + K(w))),
        steps: X((w) => [
          w("Merkezcil kuvveti Coulomb çekimi sağlar: F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / ({=r/100:1})² = {=90*Q*q/(r*r):3} N.", "The Coulomb attraction provides the centripetal force: F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / ({=r/100:1})² = {=90*Q*q/(r*r):3} N.", "Die Coulomb-Anziehung liefert die Zentripetalkraft: F = k·Q·q/r² = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / ({=r/100:1})² = {=90*Q*q/(r*r):3} N."),
          w("F = m·v²/r → v² = F·r/m = {=90*Q*q/(r*r):3}·{=r/100:1} / {=m/1000:3} = {=v*v:2} → v = {v} m/s.", "F = m·v²/r → v² = F·r/m = {=90*Q*q/(r*r):3}·{=r/100:1} / {=m/1000:3} = {=v*v:2} → v = {v} m/s.", "F = m·v²/r → v² = F·r/m = {=90*Q*q/(r*r):3}·{=r/100:1} / {=m/1000:3} = {=v*v:2} → v = {v} m/s.")]),
      },
      { // k2 zıt yüklü özdeş iki disk ortak merkez etrafında döner (yarıçap d/2)
        vars: { q: { values: [1, 2, 3, 4] }, d: { values: [10, 20, 30, 40] }, v: { values: [0.5, 1, 1.5, 2, 3] }, m: "round(450 * q * q / (d * v * v))" },
        where: [E0("450 * q * q / (d * v * v)"), "m >= 50", "m <= 250"],
        answer: "v", decimals: 2, unit: "m/s",
        distractors: ["v * sqrt(2)", "v / sqrt(2)", "v * v", "2 * v"],
        figure: (v, f) => {
          const s = f.svg(340, 190), cx = 170, cy = 92, R = 1.5 * v.d;
          s.add(f.rect(10, 8, 320, 174, "thin", 4), f.circle(cx, cy, R, "ghost"), f.dot(cx, cy, 2.5),
            f.yuk(cx - R, cy, "+", { r: 8, size: 11 }), f.yuk(cx + R, cy, "−", { r: 8, size: 11 }),
            f.arrow(cx - R, cy + 10, cx - R, cy + 44, "acc"), f.arrow(cx + R, cy - 10, cx + R, cy - 44, "acc"),
            f.text(cx + R + 8, cy - 32, "v", { a: "start", cls: "b", halo: true }), f.text(cx - R - 8, cy + 32, "v", { a: "end", cls: "b", halo: true }),
            f.dimH(cx - R, cx + R, 160, "d = " + f.n(v.d) + " cm"),
            f.text(cx, 24, "+" + f.n(v.q) + " μC, −" + f.n(v.q) + " μC; " + f.n(v.m) + " g", { halo: true }));
          return s;
        },
        text: X((w) => w("Yatay, sürtünmesiz bir hava masasında, her birinin kütlesi {m} g olan iki özdeş diskten birinin yükü +{q} μC, diğerinin yükü −{q} μC'dur. Diskler, aralarındaki uzaklık d = {d} cm sabit kalacak şekilde, iki diskin tam ortasındaki nokta çevresinde eşit süratle dönüyor. Disklerin sürati kaç m/s'dir? " + K(w),
          "On a horizontal, frictionless air table two identical pucks of mass {m} g each carry charges +{q} μC and −{q} μC. They revolve with equal speed about the point midway between them, keeping a constant separation d = {d} cm. What is the speed of the pucks, in m/s? " + K(w),
          "Auf einem waagerechten, reibungsfreien Lufttisch tragen zwei gleiche Pucks der Masse je {m} g die Ladungen +{q} μC und −{q} μC. Sie kreisen mit gleichem Geschwindigkeitsbetrag um den Mittelpunkt zwischen ihnen, ihr Abstand bleibt d = {d} cm. Wie groß ist die Geschwindigkeit der Pucks, in m/s? " + K(w))),
        steps: X((w) => [
          w("Çekim kuvveti uzaklık d ile hesaplanır: F = k·q²/d² = {=90*q*q/(d*d):3} N; ama her diskin yörünge yarıçapı d/2 = {=d/200:2} m'dir.", "The attraction uses the separation d: F = k·q²/d² = {=90*q*q/(d*d):3} N; but each puck's orbit radius is d/2 = {=d/200:2} m.", "Die Anziehung hängt vom Abstand d ab: F = k·q²/d² = {=90*q*q/(d*d):3} N; der Bahnradius jedes Pucks ist aber d/2 = {=d/200:2} m."),
          w("F = m·v²/(d/2) → v² = F·(d/2)/m = {=90*q*q/(d*d):3}·{=d/200:2} / {=m/1000:3} = {=v*v:2} → v = {v} m/s.", "F = m·v²/(d/2) → v² = F·(d/2)/m = {=90*q*q/(d*d):3}·{=d/200:2} / {=m/1000:3} = {=v*v:2} → v = {v} m/s.", "F = m·v²/(d/2) → v² = F·(d/2)/m = {=90*q*q/(d*d):3}·{=d/200:2} / {=m/1000:3} = {=v*v:2} → v = {v} m/s.")]),
      },
      { // k3 ters soru: cam levhada metal kürenin çevresinde dönen bilye → merkezdeki yük
        vars: { m: { values: [50, 80, 100, 120] }, v: { values: [1.5, 2, 3] }, r: { values: [20, 30, 40] }, q: { values: [1, 2, 4, 5] } },
        where: [E1("m * v * v * r / (900 * q)"), "m * v * v * r / (900 * q) >= 0.5", "m * v * v * r / (900 * q) <= 10"],
        answer: "m * v * v * r / (900 * q)", decimals: 1, unit: "μC",
        distractors: ["m * v * r / (900 * q)", "m * v * v / (9 * q)", "2 * m * v * v * r / (900 * q)", "m * v * v * r / (1800 * q)"],
        figure: (v, f) => yorFig(f, { R: 60 + v.r, ok: f.n(v.v) + " m/s", rEt: f.n(v.r) + " cm",
          merkez: (x, y) => f.yukluKure(x, y, 13, "", {}) + f.text(x, y + 26, "Q = ?", { halo: true }),
          cisim: (x, y) => f.yuk(x, y, "−", { r: 7, size: 10 }),
          et: (s, cx, cy, R) => s.add(f.text(cx + R + 6, cy + 22, "−" + f.n(v.q) + " μC, " + f.n(v.m) + " g", { a: "start", halo: true })) }),
        text: X((w) => w("Yatay ve sürtünmesiz bir cam levhanın ortasına küçük bir metal küre sabitlenmiştir. −{q} μC yüklü, {m} g kütleli küçük bir bilye, kürenin çevresinde {r} cm yarıçaplı çembersel yörüngede {v} m/s süratle dönüyor. Metal kürenin yükü Q kaç μC'dur? " + K(w),
          "A small metal sphere is fixed at the centre of a horizontal, frictionless glass plate. A small marble of mass {m} g and charge −{q} μC moves around the sphere at {v} m/s on a circle of radius {r} cm. What is the charge Q of the metal sphere, in μC? " + K(w),
          "In der Mitte einer waagerechten, reibungsfreien Glasplatte ist eine kleine Metallkugel befestigt. Eine kleine Murmel der Masse {m} g mit der Ladung −{q} μC umkreist die Kugel mit {v} m/s auf einer Kreisbahn mit dem Radius {r} cm. Wie groß ist die Ladung Q der Metallkugel, in μC? " + K(w))),
        steps: X((w) => [
          w("Gereken merkezcil kuvvet: F = m·v²/r = {=m/1000:3}·{=v*v:2} / {=r/100:1} = {=m*v*v/(10*r):4} N; bunu Coulomb çekimi sağlar.", "Required centripetal force: F = m·v²/r = {=m/1000:3}·{=v*v:2} / {=r/100:1} = {=m*v*v/(10*r):4} N; the Coulomb attraction supplies it.", "Nötige Zentripetalkraft: F = m·v²/r = {=m/1000:3}·{=v*v:2} / {=r/100:1} = {=m*v*v/(10*r):4} N; die Coulomb-Anziehung liefert sie."),
          w("Q = F·r²/(k·q) = {=m*v*v/(10*r):4}·({=r/100:1})² / (9·10⁹·{q}·10⁻⁶) = {=m*v*v*r/(900*q):1} μC.", "Q = F·r²/(k·q) = {=m*v*v/(10*r):4}·({=r/100:1})² / (9·10⁹·{q}·10⁻⁶) = {=m*v*v*r/(900*q):1} μC.", "Q = F·r²/(k·q) = {=m*v*v/(10*r):4}·({=r/100:1})² / (9·10⁹·{q}·10⁻⁶) = {=m*v*v*r/(900*q):1} μC.")]),
      },
      { // k4 atom ölçeği: tek elektronlu atom/iyonda elektronun sürati (yörünge yarıçapı veri)
        vars: { n: { values: [2, 3, 4] }, Z: { values: [1, 2] }, r: "53 * n * n / Z" },
        answer: "sqrt(9e9 * Z * 2.56e-38 / (9.1e-31 * r * 1e-12)) / 1e6", decimals: 2, unit: "10⁶ m/s",
        distractors: ["sqrt(2) * sqrt(9e9 * Z * 2.56e-38 / (9.1e-31 * r * 1e-12)) / 1e6", "2 * sqrt(9e9 * Z * 2.56e-38 / (9.1e-31 * r * 1e-12)) / 1e6",
          "sqrt(9e9 * Z * 2.56e-38 / (9.1e-31 * r * 1e-12)) / 2e6", "sqrt(9e9 * Z * 2.56e-38 / (9.1e-31 * r * 1e-12)) / sqrt(2) / 1e6"],
        figure: (v, f) => yorFig(f, { h: 230, cx: 140, cy: 115, R: 90, ok: "v = ?",
          merkez: (x, y) => f.yuk(x, y, "+", { r: 6, size: 9 }) + f.text(x, y + 18, "+" + (v.Z === 1 ? "" : f.n(v.Z)) + "e", { halo: true }),
          cisim: (x, y) => f.dot(x, y, 3.5),
          et: (s, cx, cy, R) => s.add(f.text(cx + R + 8, cy + 14, "e⁻", { a: "start", halo: true }), f.text(330, 18, "r = " + f.n(v.r) + " pm", { a: "end", halo: true })) }),
        text: X((w) => w("Çekirdeğinin yükü +{Z}e olan tek elektronlu bir {if:Z==1|hidrojen atomunda|helyum iyonunda (He⁺)} elektron, çekirdek çevresinde r = {r} pm yarıçaplı çembersel yörüngede dönüyor. Elektronun sürati kaç ×10⁶ m/s'dir? (k = 9·10⁹ N·m²/C², e = 1,6·10⁻¹⁹ C, elektronun kütlesi 9,1·10⁻³¹ kg; 1 pm = 10⁻¹² m)",
          "In a one-electron {if:Z==1|hydrogen atom|helium ion (He⁺)} whose nucleus has charge +{Z}e, the electron moves around the nucleus on a circular orbit of radius r = {r} pm. What is the electron's speed, in units of 10⁶ m/s? (k = 9·10⁹ N·m²/C², e = 1.6·10⁻¹⁹ C, electron mass 9.1·10⁻³¹ kg; 1 pm = 10⁻¹² m)",
          "In einem Einelektronensystem ({if:Z==1|Wasserstoffatom|Heliumion He⁺}) mit der Kernladung +{Z}e bewegt sich das Elektron auf einer Kreisbahn mit dem Radius r = {r} pm um den Kern. Wie groß ist die Geschwindigkeit des Elektrons, in 10⁶ m/s? (k = 9·10⁹ N·m²/C², e = 1,6·10⁻¹⁹ C, Elektronenmasse 9,1·10⁻³¹ kg; 1 pm = 10⁻¹² m)")),
        steps: X((w) => [
          w("Coulomb çekimi merkezcil kuvvettir: k·({Z}e)·e/r² = m·v²/r → v² = k·{Z}·e²/(m·r).", "The Coulomb attraction is the centripetal force: k·({Z}e)·e/r² = m·v²/r → v² = k·{Z}·e²/(m·r).", "Die Coulomb-Anziehung ist die Zentripetalkraft: k·({Z}e)·e/r² = m·v²/r → v² = k·{Z}·e²/(m·r)."),
          w("v² = 9·10⁹·{Z}·(1,6·10⁻¹⁹)² / (9,1·10⁻³¹·{r}·10⁻¹²) → v ≈ {=sqrt(9e9*Z*2.56e-38/(9.1e-31*r*1e-12))/1e6:2}·10⁶ m/s.", "v² = 9·10⁹·{Z}·(1.6·10⁻¹⁹)² / (9.1·10⁻³¹·{r}·10⁻¹²) → v ≈ {=sqrt(9e9*Z*2.56e-38/(9.1e-31*r*1e-12))/1e6:2}·10⁶ m/s.", "v² = 9·10⁹·{Z}·(1,6·10⁻¹⁹)² / (9,1·10⁻³¹·{r}·10⁻¹²) → v ≈ {=sqrt(9e9*Z*2.56e-38/(9.1e-31*r*1e-12))/1e6:2}·10⁶ m/s.")]),
      },
      { // k5 uzay istasyonunda (ağırlıksız ortam) dönen yüklü küre → kinetik enerji (kütleden bağımsız)
        vars: { Q: { values: [1, 2, 3] }, q: { values: [1, 2] }, r: { values: [25, 30, 45] }, m: { values: [10, 20, 40] } },
        where: [E0("450 * Q * q / r")],
        answer: "450 * Q * q / r", decimals: 0, unit: "mJ",
        distractors: ["900 * Q * q / r", "225 * Q * q / r", "90000 * Q * q / (r * r)", "1800 * Q * q / r"],
        figure: (v, f) => yorFig(f, { R: 60 + v.r, ok: "v", rEt: f.n(v.r) + " cm",
          merkez: (x, y) => f.yuk(x, y, "+", { r: 9, size: 11 }) + f.text(x, y + 22, "+" + f.n(v.Q) + " μC", { halo: true }),
          cisim: (x, y) => f.circle(x, y, 7) + f.text(x, y, "−", { size: 10 }),
          et: (s, cx, cy, R) => s.add(f.text(cx + R + 6, cy + 22, "−" + f.n(v.q) + " μC, " + f.n(v.m) + " g", { a: "start", halo: true }),
            f.text(330, 18, FC(f, "ağırlıksız ortam", "weightless", "schwerelos"), { a: "end", cls: "mut" })) }),
        text: X((w) => w("Uzay istasyonunda (ağırlıksız ortamda) yapılan bir gösteride +{Q} μC yüklü küçük bir küre sabit tutuluyor. −{q} μC yüklü, {m} g kütleli küçük bir top, kürenin çevresinde {r} cm yarıçaplı çembersel yörüngede sabit süratle dönüyor. Topun kinetik enerjisi kaç mJ'dür? " + K(w),
          "In a demonstration on a space station (weightless conditions) a small sphere with charge +{Q} μC is held fixed. A small ball of mass {m} g and charge −{q} μC circles the sphere at constant speed on an orbit of radius {r} cm. What is the kinetic energy of the ball, in mJ? " + K(w),
          "Bei einer Vorführung auf einer Raumstation (schwerelos) wird eine kleine Kugel mit der Ladung +{Q} μC festgehalten. Ein kleiner Ball der Masse {m} g mit der Ladung −{q} μC umkreist die Kugel mit konstantem Geschwindigkeitsbetrag auf einer Bahn mit dem Radius {r} cm. Wie groß ist die kinetische Energie des Balls, in mJ? " + K(w))),
        steps: X((w) => [
          w("Coulomb çekimi merkezcil kuvvettir: k·Q·q/r² = m·v²/r → m·v² = k·Q·q/r. Kütle bilinse de v'yi ayrıca bulmaya gerek yok.", "The Coulomb attraction is the centripetal force: k·Q·q/r² = m·v²/r → m·v² = k·Q·q/r. There is no need to find v separately.", "Die Coulomb-Anziehung ist die Zentripetalkraft: k·Q·q/r² = m·v²/r → m·v² = k·Q·q/r. v muss nicht eigens bestimmt werden."),
          w("E<sub>k</sub> = ½·m·v² = k·Q·q/(2r) = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / (2·{=r/100:2}) = {=0.45*Q*q/r:4} J = {=450*Q*q/r:0} mJ.", "E<sub>k</sub> = ½·m·v² = k·Q·q/(2r) = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / (2·{=r/100:2}) = {=0.45*Q*q/r:4} J = {=450*Q*q/r:0} mJ.", "E<sub>kin</sub> = ½·m·v² = k·Q·q/(2r) = 9·10⁹·{Q}·10⁻⁶·{q}·10⁻⁶ / (2·{=r/100:2}) = {=0.45*Q*q/r:4} J = {=450*Q*q/r:0} mJ.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
