// MATEMATİK · 9. sınıf (Maarif MAT.9 Geometrik cisimler, Pisagor bağıntısı): birim küplerden yapılar ve katı cisimlerin
// yüzeyinde en kısa yol (şekilli) (#251). Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-kati-yol.js yapıyı birim küplere açıp yüzleri tek tek sayarak ve
// en kısa yolu açılımda iki nokta arasındaki uzaklık olarak koordinatla ölçerek yeniden hesaplar (π = 3).
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları ----------
  // birim küp yapısı (izometrik): arka sıra u1..u3, ön sıra w1..w3 (sütun yükseklikleri)
  const kupler = (f, v, o = {}) => {
    const H = [[v.u1, v.u2, v.u3], [v.w1, v.w2, v.w3]], a = 24, ox = 120, oy = 112;
    const P = (x, y, z) => [ox + (x - y) * a * 0.866, oy + (x + y) * a * 0.5 - z * a];
    const s = f.svg(280, 230), kup = [];
    H.forEach((sat, i) => sat.forEach((h, j) => { for (let z = 0; z < h; z++) kup.push([j, i, z]); }));
    kup.sort((p, q) => p[0] + p[1] + p[2] - (q[0] + q[1] + q[2]) || p[2] - q[2]);
    if (o.kutu) { const m = v.u1, c = [[0, 0], [3, 0], [3, 2], [0, 2]]; c.forEach(([x, y], k) => { const [x2, y2] = c[(k + 1) % 4], A = P(x, y, m), B = P(x2, y2, m); s.add(f.dashed(A[0], A[1], B[0], B[1])); }); c.forEach(([x, y]) => { const A = P(x, y, 0), B = P(x, y, m); s.add(f.dashed(A[0], A[1], B[0], B[1])); }); }
    for (const [x, y, z] of kup) {
      const yuz = [[[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1], "liq"], [[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1], "liq2"], [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1], "liq3"]];
      for (const yz of yuz) { const pts = yz.slice(0, 4).map((p) => P(...p)); s.add(f.poly(pts, yz[4]), f.poly(pts, "thin")); }
    }
    if (o.taban) { const c = [[0, 0], [3, 0], [3, 2], [0, 2]]; c.forEach(([x, y], k) => { const [x2, y2] = c[(k + 1) % 4], A = P(x, y, 0), B = P(x2, y2, 0); s.add(f.line(A[0], A[1], B[0], B[1], "acc")); }); }
    if (o.on) { const A = P(1.5, 3.6, 0), B = P(1.5, 2.3, 0); s.add(f.arrow(A[0], A[1], B[0], B[1]), f.text(A[0] - 14, A[1] + 6, t3(f, "Ön", "Front", "Vorne"), { size: 12, cls: "b" })); }
    if (o.kenar) { const A = P(3, 2, 0), B = P(3, 1, 0); s.add(f.text((A[0] + B[0]) / 2 + 16, (A[1] + B[1]) / 2 + 14, o.kenar, { size: 12, halo: true })); }
    return s;
  };
  // açılım: genişlikler (yan yana dikdörtgenler), yükseklik; yol A (sol alt) → B
  const acilim = (f, gen, yuk, o) => {
    const top = gen.reduce((t, g) => t + g, 0), sk = 5.4 / Math.max(top, yuk * 1.4), N = { A: [0, 0] }, ken = [];
    let x = 0; const xs = [0];
    gen.forEach((g) => { x += g * sk; xs.push(x); });
    xs.forEach((xx, i) => { N["_a" + i] = [xx, 0]; N["_u" + i] = [xx, yuk * sk]; });
    ken.push(["_a0", "_a" + gen.length], ["_u0", "_u" + gen.length], ["_a0", "_u0"], ["_a" + gen.length, "_u" + gen.length]);
    for (let i = 1; i < gen.length; i++) ken.push({ s: ["_a" + i, "_u" + i], kesik: true });
    N.B = o.Bort ? [xs[xs.length - 1] / 2, yuk * sk] : [xs[xs.length - 1], yuk * sk];
    if (o.Bort) { N._m = [xs[xs.length - 1] / 2, 0]; ken.push({ s: ["_m", "B"], kesik: true }); }
    return f.geoSahne({ noktalar: N, kenarlar: [...ken, { s: ["A", "B"], kesik: true }], dolgu: [{ p: ["_a0", "_a" + gen.length, "_u" + gen.length, "_u0"], cls: "liq" }], isaret: o.Bort ? ["A", "B", "_m"] : ["A", "B"], konum: { A: [-12, 10], B: [o.Bort ? 0 : 12, -12] }, yazi: o.yazi(xs, sk), w: 320, h: 200 });
  };

  const SEKIL = {
    "mat-9-kup-yapi": [
      (v, f) => kupler(f, v, {}),
      (v, f) => kupler(f, v, { taban: true }),
      (v, f) => kupler(f, v, { kutu: true }),
      (v, f) => kupler(f, v, { on: true }),
      (v, f) => kupler(f, v, { kenar: v.e + " cm" }),
    ],
    "mat-9-en-kisa-yol": [
      (v, f) => acilim(f, [v.a, v.b], v.c, { yazi: (xs, sk) => [{ p: [xs[1] / 2, -0.35], et: f.n(v.k * v.a) }, { p: [(xs[1] + xs[2]) / 2, -0.35], et: f.n(v.k * v.b) }, { p: [-0.4, (v.c * sk) / 2], et: f.n(v.k * v.c) }] }),
      (v, f) => acilim(f, [6 * v.r], v.h, { yazi: (xs, sk) => [{ p: [xs[1] / 2, -0.35], et: "2πr = " + 6 * v.r }, { p: [-0.4, (v.h * sk) / 2], et: f.n(v.h) }] }),
      (v, f) => acilim(f, [6 * v.r], v.h, { Bort: true, yazi: (xs, sk) => [{ p: [xs[1] / 4, -0.35], et: f.n(3 * v.r) }, { p: [(3 * xs[1]) / 4, -0.35], et: f.n(3 * v.r) }, { p: [-0.4, (v.h * sk) / 2], et: f.n(v.h) }] }),
      (v, f) => f.katiSekli({ tur: "prizma", a: 2, b: 1.4, c: 1.5, etA: f.n(v.k * v.a), etB: f.n(v.k * v.b), etC: f.n(v.k * v.c), kosegen: true }),
      (v, f) => acilim(f, [6 * v.r, 6 * v.r], v.h, { yazi: (xs, sk) => [{ p: [xs[1] / 2, -0.35], et: f.n(6 * v.r) }, { p: [(xs[1] + xs[2]) / 2, -0.35], et: f.n(6 * v.r) }, { p: [-0.4, (v.h * sk) / 2], et: f.n(v.h) }, { p: [xs[1] / 2, v.h * sk + 0.35], et: t3(f, "1. tur", "1st", "1.") }, { p: [(xs[1] + xs[2]) / 2, v.h * sk + 0.35], et: t3(f, "2. tur", "2nd", "2.") }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Birim küplerden yapılar ----------
  const KY = { u1: { min: 2, max: 4 }, u2: { min: 1, max: 4 }, u3: { min: 1, max: 4 }, w1: { min: 1, max: 4 }, w2: { min: 1, max: 4 }, w3: { min: 1, max: 3 }, n: "u1 + u2 + u3 + w1 + w2 + w3" };
  const MON = ["u1 >= u2", "u2 >= u3", "w1 >= w2", "w2 >= w3", "u1 >= w1", "u2 >= w2", "u3 >= w3", "n >= 9"];
  const TUM = T("Şekildeki yapı birim küplerle 2 × 3'lük bir taban üzerine kurulmuştur; her sütun tabana kadar doludur ve gizli boşluk yoktur. ",
    "The structure is built from unit cubes on a 2 × 3 base; every column is filled down to the base and there are no hidden gaps. ",
    "Das Bauwerk besteht aus Einheitswürfeln auf einer 2 × 3-Grundfläche; jede Säule ist bis zum Boden gefüllt, es gibt keine verdeckten Lücken. ");
  const KT = (tr, en, de) => T(TUM.tr + tr, TUM.en + en, TUM.de + de);
  const ALAN = "12 + 2 * (u1 + u2 + u3) + 2 * (u1 + w1)";
  add({
    id: "mat-9-kup-yapi", topic: "mat-kati", level: 1,
    ...K({ ...KY, x: "n", d1: "n - w3", d2: "n + u1", d3: "6 * u1", d4: "u1 + u2 + u3" }, MON,
      KT("Yapıda kaç birim küp vardır?", "How many unit cubes are in the structure?", "Aus wie vielen Einheitswürfeln besteht das Bauwerk?"),
      S(["Arka sıranın sütunları: {u1} + {u2} + {u3} = {=u1+u2+u3}.", "Ön sıranın sütunları: {w1} + {w2} + {w3} = {=w1+w2+w3}.", "Toplam {x} birim küp."],
        ["Back row columns: {u1} + {u2} + {u3} = {=u1+u2+u3}.", "Front row columns: {w1} + {w2} + {w3} = {=w1+w2+w3}.", "Total {x} unit cubes."],
        ["Säulen der hinteren Reihe: {u1} + {u2} + {u3} = {=u1+u2+u3}.", "Säulen der vorderen Reihe: {w1} + {w2} + {w3} = {=w1+w2+w3}.", "Insgesamt {x} Einheitswürfel."])),
    // Kurgular: küp sayısı, yüzey alanı, prizmaya tamamlama, önden görünüş, hacim
    scenarios: [
      {},
      K({ ...KY, x: ALAN, d1: "6 * n", d2: "x - 6", d3: "4 * n", d4: "x + 4" }, MON,
        KT("Yapının tabanı dahil bütün dış yüzeyi boyanıyor. Boyanan yüzey kaç birimkaredir?",
          "The whole outer surface of the structure, including the base, is painted. How many square units are painted?",
          "Die gesamte Außenfläche des Bauwerks einschließlich der Grundfläche wird gestrichen. Wie viele Flächeneinheiten werden gestrichen?"),
        S(["Üstten ve alttan bakışta 6'şar kare görülür: 12.", "Yapı basamaklı olduğu için her yöndeki yüzler o yönden görünen karelerdir: önden ve arkadan 2 · ({u1} + {u2} + {u3}) = {=2*(u1+u2+u3)}, soldan ve sağdan 2 · ({u1} + {w1}) = {=2*(u1+w1)}.", "Toplam = 12 + {=2*(u1+u2+u3)} + {=2*(u1+w1)} = {x}."],
          ["From above and below 6 squares each: 12.", "Because the structure is stepped, count the squares seen from each side: front and back 2 · ({u1} + {u2} + {u3}) = {=2*(u1+u2+u3)}, left and right 2 · ({u1} + {w1}) = {=2*(u1+w1)}.", "Total = 12 + {=2*(u1+u2+u3)} + {=2*(u1+w1)} = {x}."],
          ["Von oben und unten je 6 Quadrate: 12.", "Da das Bauwerk gestuft ist, zählt man die von jeder Seite sichtbaren Quadrate: vorne und hinten 2 · ({u1} + {u2} + {u3}) = {=2*(u1+u2+u3)}, links und rechts 2 · ({u1} + {w1}) = {=2*(u1+w1)}.", "Summe = 12 + {=2*(u1+u2+u3)} + {=2*(u1+w1)} = {x}."])),
      K({ ...KY, x: "6 * u1 - n", d1: "6 * u1", d2: "n", d3: "6 * u1 - n + u1", d4: "abs(6 * u1 - 2 * n) + 1" }, [...MON, "x >= 2"],
        KT("Yapıya en az kaç birim küp eklenirse kesikli çizgilerle gösterilen, yüksekliği en uzun sütun kadar olan dikdörtgenler prizması elde edilir?",
          "What is the least number of unit cubes to add so that the structure becomes the rectangular box shown dashed, as tall as the tallest column?",
          "Wie viele Einheitswürfel muss man mindestens hinzufügen, damit der gestrichelt gezeigte Quader entsteht, der so hoch ist wie die höchste Säule?"),
        S(["Prizma 2 × 3 × {u1} = {=6*u1} küptür.", "Yapıda {n} küp var: {=6*u1} − {n} = {x}."],
          ["The box has 2 × 3 × {u1} = {=6*u1} cubes.", "The structure has {n}: {=6*u1} − {n} = {x}."],
          ["Der Quader hat 2 × 3 × {u1} = {=6*u1} Würfel.", "Das Bauwerk hat {n}: {=6*u1} − {n} = {x}."])),
      K({ ...KY, x: "u1 + u2 + u3", d1: "w1 + w2 + w3", d2: "n", d3: "u1 + w1", d4: "u1 + u2 + u3 + 3" }, [...MON, "u1 + u2 + u3 > w1 + w2 + w3"],
        KT("Yapıya ok yönünden (önden) bakıldığında kaç birim kare görülür?",
          "Looking at the structure from the direction of the arrow (from the front), how many unit squares are seen?",
          "Wie viele Einheitsquadrate sieht man, wenn man in Pfeilrichtung (von vorne) auf das Bauwerk schaut?"),
        S(["Önden bakışta her sütun hizasında o hizadaki en yüksek sütun görülür.", "Arka sıra her hizada daha yüksektir: {u1} + {u2} + {u3} = {x}."],
          ["From the front, each column line shows its tallest column.", "The back row is taller in every line: {u1} + {u2} + {u3} = {x}."],
          ["Von vorne zeigt jede Reihe ihre höchste Säule.", "Die hintere Reihe ist überall höher: {u1} + {u2} + {u3} = {x}."])),
      K({ ...KY, e: { min: 2, max: 4 }, x: "n * e * e * e", d1: "n * e", d2: "n * e * e", d3: "(n + 1) * e * e * e", d4: "6 * n * e * e" }, MON,
        KT("Her küpün bir kenarı {e} cm ise yapının hacmi kaç cm³'tür?",
          "If each cube has an edge of {e} cm, what is the volume of the structure in cm³?",
          "Jeder Würfel hat die Kantenlänge {e} cm. Wie groß ist das Volumen des Bauwerks in cm³?"),
        S(["Küp sayısı {n}.", "Bir küpün hacmi {e}³ = {=e*e*e} cm³.", "Hacim = {n} · {=e*e*e} = {x} cm³."],
          ["Number of cubes: {n}.", "One cube: {e}³ = {=e*e*e} cm³.", "Volume = {n} · {=e*e*e} = {x} cm³."],
          ["Anzahl der Würfel: {n}.", "Ein Würfel: {e}³ = {=e*e*e} cm³.", "Volumen = {n} · {=e*e*e} = {x} cm³."])),
    ],
  });

  // ---------- 2) Yüzeyde en kısa yol ----------
  add({
    id: "mat-9-en-kisa-yol", topic: "mat-kati", level: 2,
    ...K({ i: { min: 1, max: 6 }, a: "pick(i, 2, 3, 5, 4, 6, 7)", b: "pick(i, 4, 5, 7, 5, 9, 5)", c: "pick(i, 8, 6, 5, 12, 8, 9)", dd: "pick(i, 10, 10, 13, 15, 17, 15)", k: { min: 1, max: 3 }, x: "k * dd", d1: "k * (a + b + c)", d2: "k * (a + b)", d3: "k * (dd + 2)", d4: "k * (a + c)" }, [],
      T("Dikdörtgenler prizması biçimindeki bir kutunun iki yan yüzünün açılımı şekilde verilmiştir (yüzlerin genişlikleri {=k*a} cm ve {=k*b} cm, yükseklik {=k*c} cm). Bir karınca bu iki yüzün üzerinde yürüyerek A köşesinden B köşesine en kısa yoldan gidiyor. Yol kaç cm'dir?",
        "The figure shows the net of two side faces of a box (widths {=k*a} cm and {=k*b} cm, height {=k*c} cm). An ant walks across these two faces from corner A to corner B by the shortest way. How long is the path in cm?",
        "Die Abbildung zeigt das Netz zweier Seitenflächen eines Quaders (Breiten {=k*a} cm und {=k*b} cm, Höhe {=k*c} cm). Eine Ameise läuft über diese beiden Flächen auf dem kürzesten Weg von Ecke A nach Ecke B. Wie lang ist der Weg in cm?"),
      S(["Açılımda en kısa yol A ile B'yi birleştiren doğru parçasıdır.", "Yatay {=k*(a+b)}, dikey {=k*c}: yol² = {=k*(a+b)}² + {=k*c}².", "Yol = {x} cm."],
        ["In the net the shortest path is the straight segment from A to B.", "Across {=k*(a+b)}, up {=k*c}: path² = {=k*(a+b)}² + {=k*c}².", "Path = {x} cm."],
        ["Im Netz ist der kürzeste Weg die Strecke von A nach B.", "Waagerecht {=k*(a+b)}, senkrecht {=k*c}: Weg² = {=k*(a+b)}² + {=k*c}².", "Weg = {x} cm."]), { unit: "cm" }),
    // Kurgular: kutunun iki yüzü, silindirde bir tur, silindirde yarım tur, kutu içinde cisim köşegeni, silindirde iki tur
    scenarios: [
      {},
      K({ i: { min: 1, max: 5 }, r: "pick(i, 1, 2, 4, 3, 5)", h: "pick(i, 8, 5, 7, 24, 16)", dd: "pick(i, 10, 13, 25, 30, 34)", x: "dd", d1: "6 * r + h", d2: "h", d3: "6 * r", d4: "dd + r" }, [],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindirin yan yüzeyinde bir böcek, alttaki A noktasından başlayıp yalnız yan yüzeyde yürüyerek bir tam tur atıyor ve tam üstteki B noktasına çıkıyor. Şekildeki açılıma göre en kısa yol kaç cm'dir? (π = 3)",
          "On the side of a cylinder with radius {r} cm and height {h} cm, a beetle starts at A at the bottom, walks only on the curved surface, goes once around and ends at B directly above A. Using the net, how long is the shortest path in cm? (π = 3)",
          "Auf dem Mantel eines Zylinders mit Radius {r} cm und Höhe {h} cm läuft ein Käfer von A unten nur über die Mantelfläche einmal herum bis zum Punkt B genau über A. Wie lang ist laut Netz der kürzeste Weg in cm? (π = 3)"),
        S(["Yan yüzey açılınca {=6*r} × {h} boyutlu bir dikdörtgen olur (2πr = 2 · 3 · {r}).", "Yol bu dikdörtgenin köşegenidir: √({=6*r}² + {h}²).", "Yol = {x} cm."],
          ["Unrolled, the curved surface is a {=6*r} × {h} rectangle (2πr = 2 · 3 · {r}).", "The path is its diagonal: √({=6*r}² + {h}²).", "Path = {x} cm."],
          ["Abgewickelt ist der Mantel ein {=6*r} × {h}-Rechteck (2πr = 2 · 3 · {r}).", "Der Weg ist seine Diagonale: √({=6*r}² + {h}²).", "Weg = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 5 }, r: "pick(i, 1, 2, 3, 5, 7)", h: "pick(i, 4, 8, 12, 8, 20)", dd: "pick(i, 5, 10, 15, 17, 29)", x: "dd", d1: "3 * r + h", d2: "6 * r", d3: "dd + 3", d4: "h" }, [],
        T("Yarıçapı {r} cm, yüksekliği {h} cm olan silindirde bir karınca alt çemberdeki A noktasından, yalnız yan yüzeyde yürüyerek üst çemberde A'nın tam karşısındaki B noktasına gidiyor. En kısa yol kaç cm'dir? (π = 3)",
          "On a cylinder with radius {r} cm and height {h} cm, an ant walks only on the curved surface from A on the bottom circle to B on the top circle, diametrically opposite A. How long is the shortest path in cm? (π = 3)",
          "Auf einem Zylinder mit Radius {r} cm und Höhe {h} cm läuft eine Ameise nur über den Mantel von A auf dem unteren Kreis zu B auf dem oberen Kreis, A genau gegenüber. Wie lang ist der kürzeste Weg in cm? (π = 3)"),
        S(["Karşı nokta yarım tur ötededir: πr = 3 · {r} = {=3*r}.", "Açılımda yol: √({=3*r}² + {h}²).", "Yol = {x} cm."],
          ["The opposite point is half a turn away: πr = 3 · {r} = {=3*r}.", "In the net: √({=3*r}² + {h}²).", "Path = {x} cm."],
          ["Der gegenüberliegende Punkt ist eine halbe Umdrehung entfernt: πr = 3 · {r} = {=3*r}.", "Im Netz: √({=3*r}² + {h}²).", "Weg = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 8 }, a: "pick(i, 1, 2, 1, 2, 4, 3, 2, 6)", b: "pick(i, 2, 3, 4, 6, 4, 4, 10, 6)", c: "pick(i, 2, 6, 8, 9, 7, 12, 11, 7)", dd: "pick(i, 3, 7, 9, 11, 9, 13, 15, 11)", k: { min: 2, max: 4 }, x: "k * dd", d1: "k * (a + b + c)", d2: "k * (b + c)", d3: "k * (dd + 1)", d4: "k * c" }, [],
        T("Boyutları {=k*a} cm, {=k*b} cm ve {=k*c} cm olan kapalı bir kutunun içine, karşılıklı iki köşesi arasına gergin bir ip bağlanıyor. İpin uzunluğu kaç cm'dir?",
          "Inside a closed box measuring {=k*a} cm, {=k*b} cm and {=k*c} cm, a string is stretched between two opposite corners. How long is the string in cm?",
          "In einer geschlossenen Kiste mit den Maßen {=k*a} cm, {=k*b} cm und {=k*c} cm wird eine Schnur straff zwischen zwei gegenüberliegende Ecken gespannt. Wie lang ist die Schnur in cm?"),
        S(["İp cisim köşegenidir: d² = {=k*a}² + {=k*b}² + {=k*c}².", "d² = {=k*k*dd*dd} ⇒ d = {x} cm."],
          ["The string is the space diagonal: d² = {=k*a}² + {=k*b}² + {=k*c}².", "d² = {=k*k*dd*dd} ⇒ d = {x} cm."],
          ["Die Schnur ist die Raumdiagonale: d² = {=k*a}² + {=k*b}² + {=k*c}².", "d² = {=k*k*dd*dd} ⇒ d = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 5 }, r: "pick(i, 1, 1, 2, 2, 3)", h: "pick(i, 5, 16, 7, 10, 15)", dd: "pick(i, 13, 20, 25, 26, 39)", x: "dd", d1: "12 * r + h", d2: "6 * r + h", d3: "h", d4: "12 * r" }, [],
        T("Yarıçapı {r} cm, yüksekliği {h} cm olan silindirin yan yüzeyine, alttaki bir noktadan başlayıp tam iki tur sararak tam üstteki noktaya varan bir şerit en kısa biçimde sarılıyor. Şeridin uzunluğu kaç cm'dir? (π = 3)",
          "A ribbon is wound as tightly as possible on the side of a cylinder with radius {r} cm and height {h} cm, starting at a point at the bottom, going exactly twice around and ending directly above the start. How long is the ribbon in cm? (π = 3)",
          "Ein Band wird so kurz wie möglich um den Mantel eines Zylinders mit Radius {r} cm und Höhe {h} cm gewickelt: von einem Punkt unten genau zweimal herum bis zum Punkt direkt darüber. Wie lang ist das Band in cm? (π = 3)"),
        S(["İki tur açılımda yan yana iki dikdörtgendir: genişlik 2 · 2πr = {=12*r}, yükseklik {h}.", "Şerit = √({=12*r}² + {h}²) = {x} cm."],
          ["Two turns unroll to two rectangles side by side: width 2 · 2πr = {=12*r}, height {h}.", "Ribbon = √({=12*r}² + {h}²) = {x} cm."],
          ["Zwei Umdrehungen ergeben abgewickelt zwei Rechtecke nebeneinander: Breite 2 · 2πr = {=12*r}, Höhe {h}.", "Band = √({=12*r}² + {h}²) = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
