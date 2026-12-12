// FİZİK · tork ve denge (11) — iki destek üzerindeki ağır kiriş (tepki kuvvetleri).
// orta (ters): B desteğinin tepkisi verilmiş, yükün kütlesi sorulur; zor: yük x₁'den x₂'ye kayar, B tepkisindeki artış sorulur.
// K14 parti 15, aile-18, 2026-12-07. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile18.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const X0 = 30;

  // ---- şekil: kiriş (ölçekli, 280 px = L), destekler A ve B, yük x'te; konumlar sol uçtan iki cetvel satırında gösterilir ----
  // k: 1 köprü + kamyon · 2 iki sandalye üstünde tahta + kişi · 3 iki ip ile tavana asılı çubuk + lamba · 4 kereste taşıyan iki işçi + asılı kutu · 5 iki dinamometreden asılı metre çubuğu
  const GEO = {
    1: { yb: 104, th: 12, rows: [160, 194], sym: "N" },
    2: { yb: 104, th: 8, rows: [162, 196], sym: "N" },
    3: { yb: 104, th: 10, rows: [160, 194], sym: "T" },
    4: { yb: 108, th: 8, rows: [28, 62], sym: "F" },
    5: { yb: 112, th: 6, rows: [168, 202], sym: "F" },
  };
  const yukCiz = (f, k, xl, G, gh) => {
    const yb = G.yb, top = yb - G.th / 2, bot = yb + G.th / 2;
    if (k === 1) return gh ? f.rect(xl - 22, top - 28, 44, 28, "ghost", 2) : f.nesne("cart", xl - 22, top - 28, 44, 28, "");
    if (k === 2) return gh ? f.rect(xl - 10, top - 54, 20, 54, "ghost", 3) : f.kisi(xl, top, 54, 1);
    if (k === 3) return gh ? f.rect(xl - 11, bot + 16, 22, 26, "ghost", 3) : f.line(xl, bot, xl, bot + 16) + f.nesne("weight", xl - 11, bot + 16, 22, 26, "");
    if (k === 4) return gh ? f.rect(xl - 13, bot + 14, 26, 24, "ghost", 2) : f.line(xl, bot, xl, bot + 14) + f.nesne("crate", xl - 13, bot + 14, 26, 24, "");
    return gh ? f.rect(xl - 9, bot + 14, 18, 26, "ghost", 2) : f.line(xl, bot, xl, bot + 14) + f.nesne("weight", xl - 9, bot + 14, 18, 26, "");
  };
  const destek = (f, k, xA, xB, G, okuB) => {
    const yb = G.yb, bot = yb + G.th / 2;
    let g = "";
    if (k === 1) { const yG = bot + 34; g += f.ground(10, 330, yG); for (const x of [xA, xB]) g += f.poly([[x, bot], [x - 11, yG], [x + 11, yG]]); }
    else if (k === 2) { const yG = bot + 38; g += f.ground(10, 330, yG); for (const x of [xA, xB]) g += f.rect(x - 13, bot, 26, 5, "obj", 1) + f.line(x - 10, bot + 5, x - 10, yG) + f.line(x + 10, bot + 5, x + 10, yG); }
    else if (k === 3) { g += f.tavan(14, 322, 30); for (const x of [xA, xB]) g += f.line(x, 30, x, bot - G.th / 2) + f.circle(x, yb - G.th / 2, 2.4, "dot"); }
    else if (k === 4) { g += f.ground(10, 330, 152); for (const x of [xA, xB]) g += f.kisi(x - 22, 152, 66, 1); }
    else { g += f.rect(8, 22, 324, 6, "obj"); [[xA, ""], [xB, okuB]].forEach(([x, ok]) => { g += f.dinamometre(x, 28, ok, { uz: 8 }) + f.line(x, 28 + 60 + 8, x, yb - G.th / 2); }); }
    return g;
  };
  // cetvel satırı: sol uçtan ölçülen konumlar (items: [{u (m), et}]), etiketler tikin altında; yakın tikler alt/üst dönüşümlü
  const cetvel = (f, X0, pxm, L, y, items) => {
    let g = f.line(X0, y, X0 + L * pxm, y, "thin") + f.line(X0, y - 5, X0, y + 5, "thin");
    let last = -1e9, up = false;
    items.forEach((it) => { const x = X0 + it.u * pxm; up = x - last < 62 ? !up : false; last = x; g += f.line(x, y - 5, x, y + 5, "thin") + f.circle(x, y, 2.2, "dot") + f.text(x, y + (up ? -11 : 12), it.et, { cls: "mut", halo: true }); });
    return g;
  };
  const tb = (k, mod) => (v, f) => {
    const G = GEO[k], L = v.L, pxm = 280 / L, xs = (u) => X0 + u * pxm, yb = G.yb, s = f.svg(340, 220);
    const xA = xs(v.a), xB = xs(v.b), xl = xs(mod === "orta" ? v.x : v.x1), bot = yb + G.th / 2, top = yb - G.th / 2;
    s.add(destek(f, k, xA, xB, G, mod === "orta" ? f.n(v.NB) + " N" : ""), f.rect(X0, yb - G.th / 2, 280, G.th, "obj", 1));
    s.add(yukCiz(f, k, xl, G, false));
    if (mod === "zor") {
      s.add(yukCiz(f, k, xs(v.x2), G, true));
      const dx = xs(v.x2) - xl;
      if (dx >= 56) { const ya = k === 1 ? top - 14 : k === 2 ? top - 24 : bot + (k === 3 ? 29 : k === 4 ? 26 : 27), d0 = k === 2 ? 26 : k === 1 ? 28 : 18; s.add(f.arrow(xl + d0, ya, xs(v.x2) - d0, ya, "acc")); }
    }
    const yA = k === 3 ? 44 : k === 4 ? yb - 16 : k === 5 ? 96 : top - 12;
    s.add(cetvel(f, X0, pxm, L, G.rows[0], [{ u: v.a, et: "a = " + f.n(v.a) + " m" }, { u: v.b, et: "b = " + f.n(v.b) + " m" }]));
    s.add(cetvel(f, X0, pxm, L, G.rows[1], mod === "orta" ? [{ u: v.x, et: "x = " + f.n(v.x) + " m" }] : [{ u: v.x1, et: "x₁ = " + f.n(v.x1) + " m" }, { u: v.x2, et: "x₂ = " + f.n(v.x2) + " m" }]));
    s.add(f.text(8, 10, "L = " + f.n(L) + " m  ·  M = " + f.n(v.M) + " kg", { a: "start", halo: true }));
    const dxA = k === 5 ? 9 : 0, anA = k === 5 ? "start" : "middle";
    s.add(f.text(xA + dxA, yA, "A", { cls: "b", halo: true, a: anA }), f.text(xB + dxA, yA, "B", { cls: "b", halo: true, a: anA }));
    s.add(f.text(332, 10, mod === "orta" ? G.sym + "_B = " + f.n(v.NB) + " N" : "m = " + f.n(v.mk) + " kg", { a: "end", halo: true }));
    if (mod === "orta") s.add(k <= 2 ? f.text(xl, k === 1 ? top - 40 : top - 62, "m = ?", { halo: true, cls: "b" }) : f.text(xl + (k === 3 ? 18 : k === 4 ? 20 : 15), bot + (k === 3 ? 29 : k === 4 ? 26 : 27), "m = ?", { halo: true, cls: "b", a: "start" }));
    return s;
  };

  const NBx = "(M * 10 * (L / 2 - a) + mk * 10 * (x - a)) / (b - a)";
  const ORTA = "(NB * (b - a) - M * 10 * (L / 2 - a)) / (10 * (x - a))";
  const dOrta = ["NB * (b - a) / (10 * (x - a))", "(NB * (b - a) - M * 10 * (L / 2 - a)) / (10 * x)", "NB / 10", "(NB * (b - a) - M * 10 * L / 2) / (10 * (x - a))"];
  const POS = "NB * (b - a) - M * 10 * L / 2 > 0";
  const so = (o) => ({ vars: Object.assign({}, o.vars, { NB: NBx }), where: [ex(NBx, o.dec), POS, "x > a", "x < b", "b > a", "b <= L"], unit: "kg", decimals: o.dec, figure: tb(o.k, "orta"), text: o.text });
  QB.add({
    id: "fiz11-tork-iki-destek-orta", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "tork-iki-destek", outcome: "FİZ.12.1.1",
    answer: ORTA, unit: "kg", decimals: 0, distractors: dOrta,
    steps: X((w) => [
      w("Kiriş dengede: A noktasına göre toplam tork sıfırdır. Kirişin ağırlığı ortasında (A'dan L/2 − a uzakta), yükün ağırlığı A'dan x − a uzaktadır; B'nin tepkisi A'dan b − a uzaktadır.", "The beam is in equilibrium: the total torque about A is zero. The beam's weight acts at its middle (L/2 − a from A), the load's weight acts x − a from A, and the reaction at B acts b − a from A.", "Der Balken ist im Gleichgewicht: Das Gesamtdrehmoment um A ist null. Das Balkengewicht greift in der Mitte an (L/2 − a von A), die Last greift x − a von A entfernt an, die Reaktion in B b − a von A."),
      w("N<sub>B</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x − a) → m = [N<sub>B</sub>·(b − a) − M·g·(L/2 − a)] / [g·(x − a)].", "N<sub>B</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x − a) → m = [N<sub>B</sub>·(b − a) − M·g·(L/2 − a)] / [g·(x − a)].", "N<sub>B</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x − a) → m = [N<sub>B</sub>·(b − a) − M·g·(L/2 − a)] / [g·(x − a)]."),
      w("m = [{NB}·{=b-a:2} − {M}·10·{=L/2-a:2}] / [10·{=x-a:2}] = {=(NB*(b-a)-M*10*(L/2-a))/(10*(x-a)):2} kg.", "m = [{NB}·{=b-a:2} − {M}·10·{=L/2-a:2}] / [10·{=x-a:2}] = {=(NB*(b-a)-M*10*(L/2-a))/(10*(x-a)):2} kg.", "m = [{NB}·{=b-a:2} − {M}·10·{=L/2-a:2}] / [10·{=x-a:2}] = {=(NB*(b-a)-M*10*(L/2-a))/(10*(x-a)):2} kg.")]),
    scenarios: [
      so({ k: 1, dec: 0, vars: { L: { values: [20] }, M: { values: [6000, 8000, 9000] }, a: { values: [2, 3, 4] }, b: { values: [16, 17, 18] }, x: { values: [6, 8, 10, 12, 14] }, mk: { values: [3000, 4000, 5000, 6000, 8000, 9000] } },
        text: X((w) => w("Uzunluğu {L} m, kütlesi {M} kg olan homojen bir köprü kirişi, sol ucundan {a} m ve {b} m uzaklıktaki A ve B ayakları üzerinde yatay durmaktadır. Kirişin sol ucundan {x} m uzakta bir kamyon dururken B ayağının kirişe uyguladığı tepki kuvveti {NB} N'dur. Kamyonun kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform bridge girder of length {L} m and mass {M} kg rests horizontally on supports A and B, {a} m and {b} m from its left end. With a truck standing {x} m from the left end of the girder, the reaction force of support B on the girder is {NB} N. What is the mass of the truck, in kg? (g = 10 m/s²)",
          "Ein homogener Brückenträger der Länge {L} m und der Masse {M} kg liegt waagerecht auf den Stützen A und B, {a} m und {b} m vom linken Ende entfernt. Steht ein Lkw {x} m vom linken Ende des Trägers entfernt, beträgt die Reaktionskraft der Stütze B auf den Träger {NB} N. Welche Masse hat der Lkw (in kg)? (g = 10 m/s²)")) }),
      so({ k: 2, dec: 0, vars: { L: { values: [2, 2.4] }, M: { values: [8, 10, 12] }, a: { values: [0.2, 0.3] }, b: { values: [1.7, 1.8, 2.1] }, x: { values: [0.6, 0.8, 1, 1.2, 1.4] }, mk: { values: [40, 50, 60, 70] } },
        text: X((w) => w("{L} m uzunluğundaki, {M} kg kütleli homojen bir tahta, sol ucundan {a} m ve {b} m uzakta bulunan iki sandalyenin oturağı (A ve B) üzerinde yatay duruyor. Tahtanın sol ucundan {x} m uzakta bir kişi ayakta dururken sağdaki sandalyenin (B) tahtaya uyguladığı tepki kuvveti {NB} N'dur. Kişinin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform plank of length {L} m and mass {M} kg rests horizontally on the seats of two chairs (A and B) located {a} m and {b} m from its left end. With a person standing {x} m from the left end of the plank, the reaction force of the right-hand chair (B) on the plank is {NB} N. What is the person's mass, in kg? (g = 10 m/s²)",
          "Ein homogenes Brett der Länge {L} m und der Masse {M} kg liegt waagerecht auf den Sitzflächen zweier Stühle (A und B), die {a} m und {b} m vom linken Ende entfernt stehen. Steht eine Person {x} m vom linken Ende des Bretts entfernt, beträgt die Reaktionskraft des rechten Stuhls (B) auf das Brett {NB} N. Welche Masse hat die Person (in kg)? (g = 10 m/s²)")) }),
      so({ k: 3, dec: 0, vars: { L: { values: [2, 3] }, M: { values: [10, 20, 30] }, a: { values: [0.25, 0.5] }, b: { values: [1.5, 2.5, 2.75] }, x: { values: [0.5, 0.75, 1, 1.5, 2] }, mk: { values: [4, 5, 8, 10, 12] } },
        text: X((w) => w("{L} m uzunluğundaki, {M} kg kütleli homojen bir çubuk, tavana bağlı iki düşey ip (A ve B) ile yatay asılıdır; iplerin çubuğa bağlandığı noktalar sol uçtan {a} m ve {b} m uzaktadır. Çubuğun sol ucundan {x} m uzağa bir lamba asılınca B ipindeki gerilme {NB} N oluyor. Lambanın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform rod of length {L} m and mass {M} kg hangs horizontally from the ceiling on two vertical ropes (A and B) attached {a} m and {b} m from its left end. When a lamp is hung {x} m from the left end of the rod, the tension in rope B is {NB} N. What is the mass of the lamp, in kg? (g = 10 m/s²)",
          "Ein homogener Stab der Länge {L} m und der Masse {M} kg hängt waagerecht an zwei senkrechten Seilen (A und B) von der Decke; die Seile greifen {a} m und {b} m vom linken Ende an. Wird {x} m vom linken Ende eine Lampe angehängt, beträgt die Seilkraft in B {NB} N. Welche Masse hat die Lampe (in kg)? (g = 10 m/s²)")) }),
      so({ k: 4, dec: 0, vars: { L: { values: [4, 5] }, M: { values: [30, 40, 50] }, a: { values: [0.5, 1] }, b: { values: [3, 3.5, 4] }, x: { values: [1, 1.5, 2, 2.5, 3] }, mk: { values: [20, 30, 40, 50] } },
        text: X((w) => w("İki işçi, {L} m uzunluğundaki ve {M} kg kütleli homojen bir kerestenin altından, sol ucundan {a} m (A işçisi) ve {b} m (B işçisi) uzaktaki noktalardan tutarak yatay biçimde taşıyor. Kerestenin sol ucundan {x} m uzağa bir kutu asılıyken B işçisinin kerestenin altına uyguladığı kuvvet {NB} N'dur. Kutunun kütlesi kaç kg'dır? (g = 10 m/s²)",
          "Two workers carry a uniform timber of length {L} m and mass {M} kg horizontally by holding it from below at points {a} m (worker A) and {b} m (worker B) from its left end. With a box hanging {x} m from the left end, the force worker B exerts on the underside of the timber is {NB} N. What is the mass of the box, in kg? (g = 10 m/s²)",
          "Zwei Arbeiter tragen einen homogenen Balken der Länge {L} m und der Masse {M} kg waagerecht, indem sie ihn von unten an Punkten {a} m (Arbeiter A) und {b} m (Arbeiter B) vom linken Ende halten. Hängt {x} m vom linken Ende eine Kiste, beträgt die Kraft, die Arbeiter B von unten auf den Balken ausübt, {NB} N. Welche Masse hat die Kiste (in kg)? (g = 10 m/s²)")) }),
      so({ k: 5, dec: 2, vars: { L: { values: [1] }, M: { values: [0.1, 0.15, 0.2] }, a: { values: [0.1, 0.2] }, b: { values: [0.8, 0.9] }, x: { values: [0.3, 0.4, 0.5, 0.6, 0.7] }, mk: { values: [0.1, 0.2, 0.3, 0.5] } },
        text: X((w) => w("Boyu {L} m ve kütlesi {M} kg olan homojen bir metre çubuğu, sol uçtan {a} m ve {b} m uzaktaki iki dinamometreyle (A ve B) yatay asılıdır. Çubuğun sol ucundan {x} m uzağa bir kütle asılınca B dinamometresi {NB} N gösteriyor. Asılan kütle kaç kg'dır? (g = 10 m/s²)",
          "A uniform metre rod of length {L} m and mass {M} kg hangs horizontally from two spring balances (A and B) attached {a} m and {b} m from its left end. When a mass is hung {x} m from the left end of the rod, balance B reads {NB} N. What is the hanging mass, in kg? (g = 10 m/s²)",
          "Ein homogener Meterstab der Länge {L} m und der Masse {M} kg hängt waagerecht an zwei Federkraftmessern (A und B), die {a} m und {b} m vom linken Ende angreifen. Wird {x} m vom linken Ende eine Masse angehängt, zeigt Kraftmesser B {NB} N an. Welche Masse hängt am Stab (in kg)? (g = 10 m/s²)")) }),
    ],
  });

  // ====== ZOR: yük x₁'den x₂'ye kayar → B tepkisindeki artış ΔN_B = m·g·(x₂ − x₁)/(b − a) ======
  const DZ = "mk * 10 * (x2 - x1) / (b - a)";
  const dZor = ["mk * 10 * (x2 - x1) / b", "mk * 10 * (x2 - x1) / L", "mk * 10 * (x2 - x1)", "mk * 10 * (x2 - x1) / (2 * (b - a))"];
  const sz = (o) => ({ vars: o.vars, where: [ex(DZ, o.dec), "x1 > a", "x2 < b", "x1 < x2", "b > a", "b <= L"], unit: "N", decimals: o.dec, figure: tb(o.k, "zor"), text: o.text });
  QB.add({
    id: "fiz11-tork-iki-destek-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
    aile: "tork-iki-destek", outcome: "FİZ.12.1.2",
    answer: DZ, unit: "N", decimals: 0, distractors: dZor,
    steps: X((w) => [
      w("1. adım (ilk durum): A'ya göre tork dengesi: N<sub>B1</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x₁ − a). Kirişin ağırlığının torku {=M*10*(L/2-a):1} N·m (sabit).", "Step 1 (initial state): torque balance about A: N<sub>B1</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x₁ − a). The torque of the beam's weight is {=M*10*(L/2-a):1} N·m (constant).", "Schritt 1 (Anfangszustand): Drehmomentgleichgewicht um A: N<sub>B1</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x₁ − a). Das Drehmoment des Balkengewichts beträgt {=M*10*(L/2-a):1} N·m (konstant)."),
      w("2. adım (son durum): yük x₂'ye gelince N<sub>B2</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x₂ − a). Kirişin torku iki durumda da aynı olduğundan fark yalnız yükten gelir.", "Step 2 (final state): with the load at x₂, N<sub>B2</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x₂ − a). The beam's own torque is the same in both states, so the difference comes from the load alone.", "Schritt 2 (Endzustand): Mit der Last bei x₂ gilt N<sub>B2</sub>·(b − a) = M·g·(L/2 − a) + m·g·(x₂ − a). Das Eigendrehmoment des Balkens ist in beiden Zuständen gleich, der Unterschied stammt allein von der Last."),
      w("ΔN<sub>B</sub> = N<sub>B2</sub> − N<sub>B1</sub> = m·g·(x₂ − x₁)/(b − a) = {mk}·10·{=x2-x1:2} / {=b-a:2} = {=mk*10*(x2-x1)/(b-a):2} N.", "ΔN<sub>B</sub> = N<sub>B2</sub> − N<sub>B1</sub> = m·g·(x₂ − x₁)/(b − a) = {mk}·10·{=x2-x1:2} / {=b-a:2} = {=mk*10*(x2-x1)/(b-a):2} N.", "ΔN<sub>B</sub> = N<sub>B2</sub> − N<sub>B1</sub> = m·g·(x₂ − x₁)/(b − a) = {mk}·10·{=x2-x1:2} / {=b-a:2} = {=mk*10*(x2-x1)/(b-a):2} N.")]),
    scenarios: [
      sz({ k: 1, dec: 0, vars: { L: { values: [20] }, M: { values: [6000, 8000, 9000] }, a: { values: [2, 3, 4] }, b: { values: [16, 17, 18] }, x1: { values: [6, 8, 10, 12] }, x2: { values: [8, 10, 12, 14] }, mk: { values: [3000, 4000, 5000, 6000, 8000, 9000] } },
        text: X((w) => w("Uzunluğu {L} m, kütlesi {M} kg olan homojen bir köprü kirişi, sol ucundan {a} m ve {b} m uzaktaki A ve B ayakları üzerinde yatay durmaktadır. Kütlesi {mk} kg olan bir kamyon, kirişin sol ucundan {x1} m uzaktaki konumdan {x2} m uzaktaki konuma ilerliyor. Kamyon ilerleyince B ayağının kirişe uyguladığı tepki kuvveti kaç N artar? (g = 10 m/s²)",
          "A uniform bridge girder of length {L} m and mass {M} kg rests horizontally on supports A and B, {a} m and {b} m from its left end. A truck of mass {mk} kg moves from {x1} m to {x2} m from the left end of the girder. By how many N does the reaction force of support B on the girder increase? (g = 10 m/s²)",
          "Ein homogener Brückenträger der Länge {L} m und der Masse {M} kg liegt waagerecht auf den Stützen A und B, {a} m und {b} m vom linken Ende entfernt. Ein Lkw der Masse {mk} kg fährt von {x1} m auf {x2} m vom linken Ende des Trägers. Um wie viel N nimmt die Reaktionskraft der Stütze B auf den Träger zu? (g = 10 m/s²)")) }),
      sz({ k: 2, dec: 0, vars: { L: { values: [2, 2.4] }, M: { values: [8, 10, 12] }, a: { values: [0.2, 0.3] }, b: { values: [1.7, 1.8, 2.1] }, x1: { values: [0.6, 0.8, 1, 1.2] }, x2: { values: [0.8, 1, 1.2, 1.4] }, mk: { values: [40, 50, 60, 70] } },
        text: X((w) => w("{L} m uzunluğundaki, {M} kg kütleli homojen bir tahta, sol ucundan {a} m ve {b} m uzaktaki iki sandalyenin oturağı (A ve B) üzerinde yatay duruyor. Kütlesi {mk} kg olan bir kişi, tahtanın sol ucundan {x1} m uzaktaki noktadan {x2} m uzaktaki noktaya yürüyor. Sağdaki sandalyenin (B) tahtaya uyguladığı tepki kuvveti kaç N artar? (g = 10 m/s²)",
          "A uniform plank of length {L} m and mass {M} kg rests horizontally on the seats of two chairs (A and B) located {a} m and {b} m from its left end. A person of mass {mk} kg walks from the point {x1} m to the point {x2} m from the left end of the plank. By how many N does the reaction force of the right-hand chair (B) on the plank increase? (g = 10 m/s²)",
          "Ein homogenes Brett der Länge {L} m und der Masse {M} kg liegt waagerecht auf den Sitzflächen zweier Stühle (A und B), die {a} m und {b} m vom linken Ende entfernt stehen. Eine Person der Masse {mk} kg geht vom Punkt {x1} m zum Punkt {x2} m vom linken Ende des Bretts. Um wie viel N nimmt die Reaktionskraft des rechten Stuhls (B) auf das Brett zu? (g = 10 m/s²)")) }),
      sz({ k: 3, dec: 0, vars: { L: { values: [2, 3] }, M: { values: [10, 20, 30] }, a: { values: [0.25, 0.5] }, b: { values: [1.5, 2.5, 2.75] }, x1: { values: [0.5, 0.75, 1, 1.5] }, x2: { values: [0.75, 1, 1.5, 2] }, mk: { values: [4, 5, 8, 10, 12] } },
        text: X((w) => w("{L} m uzunluğundaki, {M} kg kütleli homojen bir çubuk, tavana bağlı iki düşey ip (A ve B) ile yatay asılıdır; iplerin çubuğa bağlandığı noktalar sol uçtan {a} m ve {b} m uzaktadır. Çubuğa asılı {mk} kg kütleli bir lamba, sol uçtan {x1} m uzaktaki noktadan {x2} m uzaktaki noktaya kaydırılıyor. B ipindeki gerilme kaç N artar? (g = 10 m/s²)",
          "A uniform rod of length {L} m and mass {M} kg hangs horizontally from the ceiling on two vertical ropes (A and B) attached {a} m and {b} m from its left end. A lamp of mass {mk} kg hanging from the rod is slid from the point {x1} m to the point {x2} m from the left end. By how many N does the tension in rope B increase? (g = 10 m/s²)",
          "Ein homogener Stab der Länge {L} m und der Masse {M} kg hängt waagerecht an zwei senkrechten Seilen (A und B) von der Decke; die Seile greifen {a} m und {b} m vom linken Ende an. Eine am Stab hängende Lampe der Masse {mk} kg wird vom Punkt {x1} m zum Punkt {x2} m vom linken Ende verschoben. Um wie viel N nimmt die Seilkraft in B zu? (g = 10 m/s²)")) }),
      sz({ k: 4, dec: 0, vars: { L: { values: [4, 5] }, M: { values: [30, 40, 50] }, a: { values: [0.5, 1] }, b: { values: [3, 3.5, 4] }, x1: { values: [1, 1.5, 2, 2.5] }, x2: { values: [1.5, 2, 2.5, 3] }, mk: { values: [20, 30, 40, 50] } },
        text: X((w) => w("İki işçi, {L} m uzunluğundaki ve {M} kg kütleli homojen bir kerestenin altından, sol ucundan {a} m (A işçisi) ve {b} m (B işçisi) uzaktaki noktalardan tutarak yatay biçimde taşıyor. Kerestenin altına asılı {mk} kg kütleli bir kutu, sol uçtan {x1} m uzaktaki noktadan {x2} m uzaktaki noktaya kaydırılıyor. B işçisinin uyguladığı kuvvet kaç N artar? (g = 10 m/s²)",
          "Two workers carry a uniform timber of length {L} m and mass {M} kg horizontally by holding it from below at points {a} m (worker A) and {b} m (worker B) from its left end. A box of mass {mk} kg hanging from the timber is slid from the point {x1} m to the point {x2} m from the left end. By how many N does the force exerted by worker B increase? (g = 10 m/s²)",
          "Zwei Arbeiter tragen einen homogenen Balken der Länge {L} m und der Masse {M} kg waagerecht, indem sie ihn von unten an Punkten {a} m (Arbeiter A) und {b} m (Arbeiter B) vom linken Ende halten. Eine am Balken hängende Kiste der Masse {mk} kg wird vom Punkt {x1} m zum Punkt {x2} m vom linken Ende verschoben. Um wie viel N nimmt die Kraft von Arbeiter B zu? (g = 10 m/s²)")) }),
      sz({ k: 5, dec: 2, vars: { L: { values: [1] }, M: { values: [0.1, 0.15, 0.2] }, a: { values: [0.1, 0.2] }, b: { values: [0.8, 0.9] }, x1: { values: [0.3, 0.4, 0.5, 0.6] }, x2: { values: [0.4, 0.5, 0.6, 0.7] }, mk: { values: [0.1, 0.2, 0.3, 0.5] } },
        text: X((w) => w("Boyu {L} m ve kütlesi {M} kg olan homojen bir metre çubuğu, sol uçtan {a} m ve {b} m uzaktaki iki dinamometreyle (A ve B) yatay asılıdır. Çubuğa asılı {mk} kg kütleli bir cisim, sol uçtan {x1} m uzaktaki noktadan {x2} m uzaktaki noktaya kaydırılıyor. B dinamometresinin gösterdiği değer kaç N artar? (g = 10 m/s²)",
          "A uniform metre rod of length {L} m and mass {M} kg hangs horizontally from two spring balances (A and B) attached {a} m and {b} m from its left end. A body of mass {mk} kg hanging from the rod is slid from the point {x1} m to the point {x2} m from the left end. By how many N does the reading of balance B increase? (g = 10 m/s²)",
          "Ein homogener Meterstab der Länge {L} m und der Masse {M} kg hängt waagerecht an zwei Federkraftmessern (A und B), die {a} m und {b} m vom linken Ende angreifen. Ein am Stab hängender Körper der Masse {mk} kg wird vom Punkt {x1} m zum Punkt {x2} m vom linken Ende verschoben. Um wie viel N nimmt die Anzeige von Kraftmesser B zu? (g = 10 m/s²)")) }),
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
