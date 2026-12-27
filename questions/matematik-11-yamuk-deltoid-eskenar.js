// MATEMATİK · 11. sınıf (Maarif MAT.11.2 Geometrik Şekiller: dörtgenlerin kenar, açı, köşegen ve alan özellikleri,
// özel dörtgenler): yamukta orta taban ve alan, deltoidde köşegen ve açı, eşkenar dörtgende kenar, köşegen ve yükseklik
// (şekilli). Kalıplar 11. sınıfta ve AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-yamuk-deltoid-eskenar.js dörtgenleri koordinat düzlemine
// yerleştirip uzunluk, açı ve alanı köşe koordinatlarından ayrıca hesaplar.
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

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const merkez = (pts) => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
  // köşe adlarını merkezden dışarı doğru yazar
  const koseler = (s, f, pts, adlar) => {
    const [cx, cy] = merkez(pts);
    pts.forEach((p, i) => {
      if (!adlar[i]) return;
      const dx = p[0] - cx, dy = p[1] - cy, n = Math.hypot(dx, dy) || 1;
      s.add(f.text(p[0] + (dx / n) * 15, p[1] + (dy / n) * 15 + 4, adlar[i], { size: 13, cls: "b" }));
    });
  };
  // [p, q] kenarının ortasına, şeklin dışına doğru yazı
  const kenar = (s, f, p, q, yazi, c, ic) => {
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    let nx = -(q[1] - p[1]), ny = q[0] - p[0];
    const n = Math.hypot(nx, ny) || 1; nx /= n; ny /= n;
    if ((mx + nx - c[0]) ** 2 + (my + ny - c[1]) ** 2 < (mx - c[0]) ** 2 + (my - c[1]) ** 2) { nx = -nx; ny = -ny; }
    const k = ic ? -12 : 13;
    s.add(f.text(mx + nx * k, my + ny * k + 4, yazi, { size: 12, halo: true }));
  };
  // yamuk: alt taban 240 birim çizilir, üst taban oranla
  const yamuk = (f, o) => {
    const s = f.svg(320, 236), ust = Math.max(70, Math.min(200, 240 * o.oran)), kay = o.dik ? -(240 - ust) / 2 : 0;
    const A = [40, 196], B = [280, 196], C = [160 + ust / 2 + kay, 70], D = [160 - ust / 2 + kay, 70], pts = [A, B, C, D], c = merkez(pts);
    s.add(f.poly(pts, "liq"));
    if (o.kosegen) s.add(f.line(A[0], A[1], C[0], C[1], "thin"), f.line(B[0], B[1], D[0], D[1], "thin"));
    if (o.orta) {
      const E = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2], F = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
      s.add(f.line(E[0], E[1], F[0], F[1], o.ortaKalin ? "ln thick" : "dash"), f.dot(E[0], E[1], 3), f.dot(F[0], F[1], 3));
      s.add(f.text(E[0] - 12, E[1] + 4, "E", { size: 12, cls: "b" }), f.text(F[0] + 12, F[1] + 4, "F", { size: 12, cls: "b" }));
      if (o.ortaYazi) s.add(f.text((E[0] + F[0]) / 2 + (o.kosegen || o.h ? 45 : 0), E[1] - 8, o.ortaYazi, { size: 12, halo: true }));
      if (o.kl) {
        const K = [A[0] + (C[0] - A[0]) / 2, A[1] + (C[1] - A[1]) / 2], Lp = [B[0] + (D[0] - B[0]) / 2, B[1] + (D[1] - B[1]) / 2];
        s.add(f.line(K[0], K[1], Lp[0], Lp[1], "ln thick"), f.dot(K[0], K[1], 3), f.dot(Lp[0], Lp[1], 3));
        s.add(f.text(K[0] + 2, K[1] + 16, "K", { size: 12, cls: "b", halo: true }), f.text(Lp[0] - 2, Lp[1] + 16, "L", { size: 12, cls: "b", halo: true }));
      }
    }
    if (o.raf) o.raf.forEach((yazi, i) => { const t = (i + 1) / (o.raf.length + 1), y = A[1] + (D[1] - A[1]) * t, xl = A[0] + (D[0] - A[0]) * t, xr = B[0] + (C[0] - B[0]) * t; s.add(f.line(xl, y, xr, y, yazi ? "ln thick" : "ln")); if (yazi) s.add(f.text((xl + xr) / 2, y - 6, yazi, { size: 12, halo: true })); });
    if (o.ac) s.add(f.line(A[0], A[1], C[0], C[1], "ln thick"), f.text((A[0] + C[0]) / 2 - 8, (A[1] + C[1]) / 2 - 8, o.ac, { size: 12, a: "end", halo: true }));
    if (o.h) { const hx = D[0] + 6; s.add(f.line(hx, D[1], hx, A[1], "dash"), f.rect(hx, A[1] - 9, 9, 9, "thin"), f.text(hx + 14, (D[1] + A[1]) / 2 + 4, o.h, { size: 12, a: "start", halo: true })); }
    if (o.alt) kenar(s, f, A, B, o.alt, c);
    if (o.ust) kenar(s, f, D, C, o.ust, c);
    if (o.sol) kenar(s, f, A, D, o.sol, c);
    if (o.sag) kenar(s, f, B, C, o.sag, c);
    koseler(s, f, pts, ["A", "B", "C", "D"]);
    if (o.not) s.add(f.text(160, 226, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // deltoid: A üstte, C altta, B solda, D sağda; köşegenler O'da dik kesişir
  const deltoid = (f, o) => {
    const s = f.svg(300, 268), ao = 50 + 40 * Math.min(1, o.ao || 0.5), oc = 70 + 50 * Math.min(1, o.oc || 0.6), u = o.u || 90;
    const O = [150, 20 + ao], A = [150, 20], C = [150, 20 + ao + oc], B = [150 - u, O[1]], D = [150 + u, O[1]], pts = [A, D, C, B], c = merkez(pts);
    s.add(f.poly(pts, "liq"));
    if (o.kosegen !== false) s.add(f.line(A[0], A[1], C[0], C[1], "dash"), f.line(B[0], B[1], D[0], D[1], "dash"), f.rect(O[0], O[1] - 9, 9, 9, "thin"), f.dot(O[0], O[1], 2.5), f.text(O[0] - 10, O[1] + 16, "O", { size: 12, cls: "b", halo: true }));
    koseler(s, f, pts, ["A", "D", "C", "B"]);
    if (o.ab) kenar(s, f, A, B, o.ab, c);
    if (o.ad) kenar(s, f, A, D, o.ad, c);
    if (o.cb) kenar(s, f, C, B, o.cb, c);
    if (o.cd) kenar(s, f, C, D, o.cd, c);
    if (o.aoY) s.add(f.text(O[0] + 8, (A[1] + O[1]) / 2 + 4, o.aoY, { size: 12, a: "start", halo: true }));
    if (o.ocY) s.add(f.text(O[0] + 8, (O[1] + C[1]) / 2 + 4, o.ocY, { size: 12, a: "start", halo: true }));
    if (o.bdY) s.add(f.text((O[0] + D[0]) / 2 + 10, O[1] - 8, o.bdY, { size: 12, halo: true }));
    if (o.acY) s.add(f.text(O[0] + 8, (O[1] + C[1]) / 2 + 4, o.acY, { size: 12, a: "start", halo: true }));
    if (o.aA) s.add(f.text(A[0], A[1] + 30, o.aA, { size: 12, halo: true }));
    if (o.aC) s.add(f.text(C[0], C[1] - 22, o.aC, { size: 12, halo: true }));
    if (o.aB) s.add(f.text(B[0] + 30, B[1] + 4, o.aB, { size: 12, halo: true }));
    if (o.not) s.add(f.text(150, 262, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // eşkenar dörtgen: A sol, B alt, C sağ, D üst (köşegenler yatay ve düşey) ya da yatık çizim (o.yatik)
  const eskenar = (f, o) => {
    const s = f.svg(310, 250);
    let pts;
    if (o.yatik) pts = [[40, 186], [190, 186], [265, 56], [115, 56]];
    else { const p = 110, q = 80 * Math.max(0.55, Math.min(1.05, o.oran || 0.75)); pts = [[155 - p, 112], [155, 112 + q], [155 + p, 112], [155, 112 - q]]; }
    const c = merkez(pts), [A, B, C, D] = pts;
    s.add(f.poly(pts, "liq"));
    if (o.kosegen) { s.add(f.line(A[0], A[1], C[0], C[1], o.sadeceAC ? "ln thick" : "dash")); if (!o.sadeceAC) s.add(f.line(B[0], B[1], D[0], D[1], "dash")); if (!o.yatik) s.add(f.rect(c[0], c[1] - 9, 9, 9, "thin")); }
    if (o.h) { s.add(f.line(D[0], D[1], D[0], A[1], "dash"), f.rect(D[0], A[1] - 9, 9, 9, "thin"), f.text(D[0] + 8, (D[1] + A[1]) / 2 + 4, o.h, { size: 12, a: "start", halo: true })); }
    koseler(s, f, pts, ["A", "B", "C", "D"]);
    if (o.ab) kenar(s, f, A, B, o.ab, c);
    if (o.cd) kenar(s, f, C, D, o.cd, c);
    if (o.acY) s.add(f.text(c[0] + 40, c[1] - 8, o.acY, { size: 12, halo: true }));
    if (o.bdY) s.add(f.text(c[0] + 8, (c[1] + B[1]) / 2 + 8, o.bdY, { size: 12, a: "start", halo: true }));
    if (o.aciA) s.add(f.text(A[0] + 26, A[1] + (o.yatik ? -8 : 4), o.aciA, { size: 12, a: "start", halo: true }));
    if (o.not) s.add(f.text(155, 244, o.not, { size: 12, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-11-yamuk-ozellik": [
      (v, f) => yamuk(f, { oran: v.c / v.a, alt: v.a + " cm", ust: v.c + " cm", raf: ["?", "", ""] }),
      (v, f) => yamuk(f, { oran: v.c / v.a, alt: v.a + " m", ust: "?", orta: true, ortaYazi: v.m + " m" }),
      (v, f) => yamuk(f, { oran: 0.5, orta: true, ortaYazi: "|EF| = " + v.m + " cm", h: v.h + " cm" }),
      (v, f) => yamuk(f, { oran: v.c / v.a, alt: v.a + " cm", ust: v.c + " cm", sag: v.l + " cm", ac: "?", not: L(f, "|AD| = |BC|", "|AD| = |BC|", "|AD| = |BC|") }),
      (v, f) => yamuk(f, { oran: v.c / v.a, alt: v.a + " cm", ust: v.c + " cm", orta: true, kosegen: true, kl: true, not: "|KL| = ?" }),
    ],
    "mat-11-deltoid": [
      (v, f) => deltoid(f, { ao: 0.45, oc: 0.6, kosegen: false, ab: v.p + " cm", cb: v.q + " cm", not: "m(ABC) = m(ADC) = 90°" }),
      (v, f) => deltoid(f, { ao: v.ao / 16, oc: v.oc / 16, ab: v.p + " cm", cb: v.q + " cm", bdY: "|BD| = " + v.bd + " cm" }),
      (v, f) => deltoid(f, { ao: v.m / 20, oc: v.n / 20, aoY: v.m + " m", ocY: v.n + " m", bdY: "|BD| = " + 2 * v.u + " m" }),
      (v, f) => deltoid(f, { ao: 0.45, oc: 0.6, ab: v.p + " cm", cb: v.q + " cm", acY: "|AC| = ?", not: "m(ABC) = 90°" }),
      (v, f) => deltoid(f, { ao: 0.5, oc: 0.9, not: L(f, "çıtaların toplamı " + v.S + " cm", "sticks total " + v.S + " cm", "Stäbe zusammen " + v.S + " cm") }),
    ],
    "mat-11-eskenar-dortgen": [
      (v, f) => eskenar(f, { oran: v.b / v.a, kosegen: true, acY: "|AC| = " + 2 * v.a, bdY: "|BD| = " + 2 * v.b }),
      (v, f) => eskenar(f, { oran: v.b / v.a, kosegen: true, ab: v.s + " m", not: L(f, "alan " + v.A + " m²", "area " + v.A + " m²", "Fläche " + v.A + " m²") }),
      (v, f) => eskenar(f, { oran: v.b / v.a, kosegen: true, bdY: "|BD| = " + 2 * v.b + " cm", not: L(f, "çevre " + 4 * v.s + " cm", "perimeter " + 4 * v.s + " cm", "Umfang " + 4 * v.s + " cm") }),
      (v, f) => eskenar(f, { yatik: true, kosegen: true, sadeceAC: true, aciA: v.al + "°", not: L(f, "[AC]: destek çıtası", "[AC]: support bar", "[AC]: Stützlatte") }),
      (v, f) => eskenar(f, { yatik: true, h: "h = ?", ab: v.s + " cm", not: L(f, "|AC| = " + v.e + " cm, |BD| = " + v.g + " cm", "|AC| = " + v.e + " cm, |BD| = " + v.g + " cm", "|AC| = " + v.e + " cm, |BD| = " + v.g + " cm") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Yamuğun özellikleri ----------
  const IKY = { t: { min: 1, max: 3 }, z: { min: 1, max: 3 }, u: "z * pick(t, 5, 5, 9)", l: "z * pick(t, 13, 13, 15)", m: "z * pick(t, 9, 16, 16)", h: "12 * z", a: "m + u", c: "m - u" };
  add({
    id: "mat-11-yamuk-ozellik", topic: "mat-geometri", level: 2,
    ...K({ c: { min: 20, max: 60 }, q: { min: 3, max: 12 }, a: "c + 4 * q", x: "a - q", d1: "c + 2 * q", d2: "c + q", d3: "a + q", d4: "a - q - 2" }, [],
      T("Yamuk biçimli bir kitaplığın en alttaki rafı {a} cm, en üstteki rafı {c} cm uzunluğundadır. Bu iki rafın arasında, onlara paralel ve aralarındaki uzaklıklar eşit olan üç raf daha vardır (şekil). Alttan ikinci raf kaç cm'dir?",
        "A bookcase shaped like a trapezoid has a bottom shelf {a} cm long and a top shelf {c} cm long. Between them are three more shelves, parallel to them and equally spaced (figure). How long is the second shelf from the bottom, in cm?",
        "Ein trapezförmiges Bücherregal hat ein unterstes Brett von {a} cm und ein oberstes von {c} cm Länge. Dazwischen liegen drei weitere, dazu parallele Bretter in gleichen Abständen (Abbildung). Wie lang ist das zweite Brett von unten in cm?"),
      S(["Raflar yan kenarları dört eş parçaya böler; tabana paralel kesitlerin uzunluğu yükseldikçe eşit adımlarla azalır.", "Her adımda azalma ({a} − {c}) / 4 = {q} cm.", "Alttan ikinci raf = {a} − {q} = {x} cm."],
        ["The shelves cut the legs into four equal parts; parallel cross-sections shrink by equal steps going up.", "Each step removes ({a} − {c}) / 4 = {q} cm.", "Second shelf from the bottom = {a} − {q} = {x} cm."],
        ["Die Bretter teilen die Schenkel in vier gleiche Teile; parallele Querschnitte werden nach oben in gleichen Schritten kürzer.", "Pro Schritt ({a} − {c}) / 4 = {q} cm weniger.", "Zweites Brett von unten = {a} − {q} = {x} cm."]), { unit: "cm" }),
    // Kurgular: eş aralıklı raflar, orta tabandan kısa taban, orta tabanla alan, ikizkenar yamukta köşegen, köşegenler arasındaki parça
    scenarios: [
      {},
      K({ c: { min: 4, max: 30 }, a: { min: 8, max: 60 }, m: "(a + c) / 2", x: "c", d1: "(a - c) / 2", d2: "m", d3: "a + m", d4: "a" }, ["a >= c + 4", "(a + c) % 2 == 0"],
        T("Yamuk biçimli bir tarlanın paralel kenarlarından uzun olanı {a} m'dir. Tarlanın paralel olmayan iki kenarının orta noktaları arasına {m} m uzunluğunda düz bir çit çekilmiştir (şekil). Tarlanın kısa paralel kenarı kaç m'dir?",
          "A field shaped like a trapezoid has a longer parallel side of {a} m. A straight fence {m} m long joins the midpoints of the two non-parallel sides (figure). How long is the shorter parallel side, in m?",
          "Ein trapezförmiges Feld hat eine längere parallele Seite von {a} m. Ein gerader Zaun von {m} m verbindet die Mittelpunkte der beiden nicht parallelen Seiten (Abbildung). Wie lang ist die kürzere parallele Seite in m?"),
        S(["Çit yamuğun orta tabanıdır; orta taban, paralel kenarların ortalamasıdır.", "{m} = ({a} + kısa kenar) / 2.", "Kısa kenar = 2 · {m} − {a} = {x} m."],
          ["The fence is the midline of the trapezoid; the midline is the mean of the parallel sides.", "{m} = ({a} + short side) / 2.", "Short side = 2 · {m} − {a} = {x} m."],
          ["Der Zaun ist die Mittellinie des Trapezes; sie ist der Mittelwert der parallelen Seiten.", "{m} = ({a} + kurze Seite) / 2.", "Kurze Seite = 2 · {m} − {a} = {x} m."]), { unit: "m" }),
      K({ m: { min: 5, max: 30 }, h: { min: 4, max: 20 }, x: "m * h", d1: "m * h / 2", d2: "2 * (m + h)", d3: "2 * m * h", d4: "m * h + h" }, ["(m * h) % 2 == 0"],
        T("Şekildeki yamukta yan kenarların orta noktalarını birleştiren [EF] doğru parçası {m} cm, yamuğun yüksekliği {h} cm'dir. Paralel kenarların uzunlukları verilmediğine göre yamuğun alanı kaç cm²'dir?",
          "In the trapezoid in the figure, the segment [EF] joining the midpoints of the legs is {m} cm and the height is {h} cm. The parallel sides are not given. What is the area of the trapezoid in cm²?",
          "Im Trapez der Abbildung ist die Strecke [EF] zwischen den Mittelpunkten der Schenkel {m} cm lang, die Höhe beträgt {h} cm. Die parallelen Seiten sind nicht gegeben. Wie groß ist die Fläche in cm²?"),
        S(["Alan = (paralel kenarların toplamı) · yükseklik / 2.", "(Paralel kenarların toplamı) / 2, orta taban [EF] uzunluğudur.", "Alan = |EF| · h = {m} · {h} = {x} cm²."],
          ["Area = (sum of the parallel sides) · height / 2.", "(Sum of the parallel sides) / 2 is the midline [EF].", "Area = |EF| · h = {m} · {h} = {x} cm²."],
          ["Fläche = (Summe der parallelen Seiten) · Höhe / 2.", "(Summe der parallelen Seiten) / 2 ist die Mittellinie [EF].", "Fläche = |EF| · h = {m} · {h} = {x} cm²."]), { unit: "cm²" }),
      K({ ...IKY, x: "z * pick(t, 15, 20, 20)", d1: "l", d2: "a", d3: "h", d4: "x + 2 * z" }, [],
        T("İkizkenar yamuk biçimli bir masa tablasının uzun kenarı |AB| = {a} cm, kısa kenarı |DC| = {c} cm ve eğik kenarları {l} cm'dir. Tablanın altına A köşesinden C köşesine çapraz bir destek çubuğu takılacaktır (şekil). Çubuk kaç cm olmalıdır?",
          "A table top shaped like an isosceles trapezoid has long side |AB| = {a} cm, short side |DC| = {c} cm and slanted sides of {l} cm. A diagonal support bar will run from corner A to corner C (figure). How long must the bar be, in cm?",
          "Eine Tischplatte in Form eines gleichschenkligen Trapezes hat die lange Seite |AB| = {a} cm, die kurze Seite |DC| = {c} cm und schräge Seiten von {l} cm. Von Ecke A zu Ecke C wird eine diagonale Stützstange angebracht (Abbildung). Wie lang muss sie in cm sein?"),
        S(["C köşesinden [AB] tabanına CH dikmesi inilir: |HB| = ({a} − {c}) / 2 = {u} cm.", "BCH üçgeninde |CH|² = {l}² − {u}², |CH| = {h} cm; ayrıca |AH| = {a} − {u} = {m} cm.", "ACH üçgeninde |AC|² = {m}² + {h}², |AC| = {x} cm."],
          ["Drop CH from C to base [AB]: |HB| = ({a} − {c}) / 2 = {u} cm.", "In triangle BCH, |CH|² = {l}² − {u}², |CH| = {h} cm; also |AH| = {a} − {u} = {m} cm.", "In triangle ACH, |AC|² = {m}² + {h}², |AC| = {x} cm."],
          ["Lot CH von C auf [AB]: |HB| = ({a} − {c}) / 2 = {u} cm.", "Im Dreieck BCH ist |CH|² = {l}² − {u}², |CH| = {h} cm; außerdem |AH| = {a} − {u} = {m} cm.", "Im Dreieck ACH ist |AC|² = {m}² + {h}², |AC| = {x} cm."]), { unit: "cm" }),
      K({ a2: { min: 6, max: 20 }, c2: { min: 2, max: 12 }, a: "2 * a2", c: "2 * c2", x: "(a - c) / 2", d1: "(a + c) / 2", d2: "a - c", d3: "c2", d4: "a2" }, ["a2 >= c2 + 2"],
        T("Şekildeki ABCD yamuğunda [AB] ∥ [DC], |AB| = {a} cm ve |DC| = {c} cm'dir. [EF] orta tabanı [AC] köşegenini K, [BD] köşegenini L noktasında kesiyor. |KL| kaç cm'dir?",
          "In trapezoid ABCD, [AB] ∥ [DC], |AB| = {a} cm and |DC| = {c} cm. The midline [EF] meets diagonal [AC] at K and diagonal [BD] at L. What is |KL| in cm?",
          "Im Trapez ABCD ist [AB] ∥ [DC], |AB| = {a} cm und |DC| = {c} cm. Die Mittellinie [EF] schneidet die Diagonale [AC] in K und [BD] in L. Wie lang ist |KL| in cm?"),
        S(["ADC üçgeninde E ve K orta noktalar olduğundan |EK| = |DC| / 2 = {c2} cm; BDC üçgeninde de |LF| = {c2} cm.", "Orta taban |EF| = ({a} + {c}) / 2 = {=(a+c)/2} cm.", "|KL| = {=(a+c)/2} − 2 · {c2} = ({a} − {c}) / 2 = {x} cm."],
          ["In triangle ADC, |EK| = |DC| / 2 = {c2} cm; in triangle BDC, |LF| = {c2} cm.", "Midline |EF| = ({a} + {c}) / 2 = {=(a+c)/2} cm.", "|KL| = {=(a+c)/2} − 2 · {c2} = ({a} − {c}) / 2 = {x} cm."],
          ["Im Dreieck ADC ist |EK| = |DC| / 2 = {c2} cm, im Dreieck BDC ist |LF| = {c2} cm.", "Mittellinie |EF| = ({a} + {c}) / 2 = {=(a+c)/2} cm.", "|KL| = {=(a+c)/2} − 2 · {c2} = ({a} − {c}) / 2 = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Deltoid ----------
  add({
    id: "mat-11-deltoid", topic: "mat-geometri", level: 1,
    ...K({ p: { min: 3, max: 15 }, q: { min: 5, max: 24 }, x: "p * q", d1: "p * q / 2", d2: "2 * (p + q)", d3: "p * q + p", d4: "p * p + q" }, ["q > p", "(p * q) % 2 == 0"],
      T("Bir yelkenlinin deltoit biçimli yelkeninde B ve D köşelerindeki açılar diktir. Yelkenin kenarları |AB| = |AD| = {p} cm ve |CB| = |CD| = {q} cm'dir (şekil). Yelken kumaşının alanı kaç cm²'dir?",
        "A sailboat has a kite-shaped sail with right angles at corners B and D. Its sides are |AB| = |AD| = {p} cm and |CB| = |CD| = {q} cm (figure). What is the area of the sail cloth in cm²?",
        "Ein Segelboot hat ein drachenförmiges Segel mit rechten Winkeln bei B und D. Seine Seiten sind |AB| = |AD| = {p} cm und |CB| = |CD| = {q} cm (Abbildung). Wie groß ist die Segelfläche in cm²?"),
      S(["[AC] köşegeni deltoidi eş iki dik üçgene ayırır: ABC ve ADC.", "Her birinin alanı {p} · {q} / 2 = {=p*q/2} cm².", "Deltoidin alanı = 2 · {=p*q/2} = {x} cm²."],
        ["Diagonal [AC] splits the kite into two congruent right triangles, ABC and ADC.", "Each has area {p} · {q} / 2 = {=p*q/2} cm².", "Kite area = 2 · {=p*q/2} = {x} cm²."],
        ["Die Diagonale [AC] teilt das Drachenviereck in zwei kongruente rechtwinklige Dreiecke ABC und ADC.", "Jedes hat die Fläche {p} · {q} / 2 = {=p*q/2} cm².", "Fläche = 2 · {=p*q/2} = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: dik açılı deltoidin alanı, kenarlardan simetri köşegeni, parçalarla alan, dik açılı deltoidde köşegen, çıta toplamıyla uçurtma alanı
    scenarios: [
      {},
      K({ i: { min: 1, max: 3 }, j: { min: 1, max: 3 }, z: { min: 1, max: 2 }, ao: "z * pick(i, 5, 9, 16)", p: "z * pick(i, 13, 15, 20)", oc: "z * pick(j, 5, 9, 16)", q: "z * pick(j, 13, 15, 20)", u: "12 * z", bd: "24 * z", x: "ao + oc", d1: "p + q", d2: "ao + oc + 2 * z", d3: "abs(oc - ao)", d4: "2 * u" }, ["i != j"],
        T("Şekildeki ABCD deltoidinde |AB| = |AD| = {p} cm, |CB| = |CD| = {q} cm ve |BD| = {bd} cm'dir. [AC] köşegeni kaç cm'dir?",
          "In kite ABCD, |AB| = |AD| = {p} cm, |CB| = |CD| = {q} cm and |BD| = {bd} cm. How long is diagonal [AC] in cm?",
          "Im Drachenviereck ABCD ist |AB| = |AD| = {p} cm, |CB| = |CD| = {q} cm und |BD| = {bd} cm. Wie lang ist die Diagonale [AC] in cm?"),
        S(["[AC] simetri eksenidir; [BD] köşegenini O noktasında dik keser ve ortalar: |BO| = {u} cm.", "ABO üçgeninde |AO|² = {p}² − {u}², |AO| = {ao} cm; CBO üçgeninde |OC|² = {q}² − {u}², |OC| = {oc} cm.", "|AC| = {ao} + {oc} = {x} cm."],
          ["[AC] is the axis of symmetry; it bisects [BD] at right angles at O: |BO| = {u} cm.", "In triangle ABO, |AO|² = {p}² − {u}², |AO| = {ao} cm; in triangle CBO, |OC|² = {q}² − {u}², |OC| = {oc} cm.", "|AC| = {ao} + {oc} = {x} cm."],
          ["[AC] ist Symmetrieachse; sie halbiert [BD] senkrecht in O: |BO| = {u} cm.", "Im Dreieck ABO ist |AO|² = {p}² − {u}², |AO| = {ao} cm; im Dreieck CBO ist |OC|² = {q}² − {u}², |OC| = {oc} cm.", "|AC| = {ao} + {oc} = {x} cm."]), { unit: "cm" }),
      K({ m: { min: 3, max: 12 }, n: { min: 4, max: 20 }, u: { min: 3, max: 12 }, x: "(m + n) * u", d1: "2 * (m + n) * u", d2: "m * n", d3: "m * u + n", d4: "(m + n) * u + u" }, ["n > m"],
        T("Deltoid biçimli bir çiçek tarhının köşegenleri O noktasında dik kesişiyor. Şekilde |AO| = {m} m, |OC| = {n} m ve |BD| = {=2*u} m'dir. Tarhın alanı kaç m²'dir?",
          "A flower bed shaped like a kite has diagonals meeting at right angles at O. In the figure |AO| = {m} m, |OC| = {n} m and |BD| = {=2*u} m. What is the area of the bed in m²?",
          "Ein Blumenbeet in Form eines Drachenvierecks hat Diagonalen, die sich in O senkrecht schneiden. In der Abbildung ist |AO| = {m} m, |OC| = {n} m und |BD| = {=2*u} m. Wie groß ist die Fläche in m²?"),
        S(["|AC| = {m} + {n} = {=m+n} m.", "Deltoidin alanı = |AC| · |BD| / 2.", "Alan = {=m+n} · {=2*u} / 2 = {x} m²."],
          ["|AC| = {m} + {n} = {=m+n} m.", "Kite area = |AC| · |BD| / 2.", "Area = {=m+n} · {=2*u} / 2 = {x} m²."],
          ["|AC| = {m} + {n} = {=m+n} m.", "Fläche des Drachenvierecks = |AC| · |BD| / 2.", "Fläche = {=m+n} · {=2*u} / 2 = {x} m²."]), { unit: "m²" }),
      K({ i: { min: 1, max: 3 }, z: { min: 1, max: 3 }, p: "z * pick(i, 3, 5, 8)", q: "z * pick(i, 4, 12, 15)", x: "z * pick(i, 5, 13, 17)", d1: "p + q", d2: "q - p", d3: "2 * p", d4: "x + 3 * z" }, [],
        T("Şekildeki ABCD deltoidinde |AB| = |AD| = {p} cm, |CB| = |CD| = {q} cm ve m(ABC) = 90°'dir. [AC] köşegeni kaç cm'dir?",
          "In kite ABCD, |AB| = |AD| = {p} cm, |CB| = |CD| = {q} cm and m(ABC) = 90°. How long is diagonal [AC] in cm?",
          "Im Drachenviereck ABCD ist |AB| = |AD| = {p} cm, |CB| = |CD| = {q} cm und m(ABC) = 90°. Wie lang ist die Diagonale [AC] in cm?"),
        S(["ABC üçgeni B köşesinde dik açılıdır ve [AC] bu üçgenin hipotenüsüdür.", "Pisagor: |AC|² = {p}² + {q}² = {=x*x}.", "|AC| = {x} cm."],
          ["Triangle ABC has a right angle at B, and [AC] is its hypotenuse.", "Pythagoras: |AC|² = {p}² + {q}² = {=x*x}.", "|AC| = {x} cm."],
          ["Das Dreieck ABC ist bei B rechtwinklig, [AC] ist seine Hypotenuse.", "Pythagoras: |AC|² = {p}² + {q}² = {=x*x}.", "|AC| = {x} cm."]), { unit: "cm" }),
      K({ g2: { min: 5, max: 20 }, dd: { min: 4, max: 20 }, g: "2 * g2", e: "g + dd", S: "e + g", x: "e * g2", d1: "e * g", d2: "g * g2", d3: "e * g2 + dd", d4: "S * g2" }, [],
        T("Bir uçurtmanın birbirine dik iki çıtası vardır ve kâğıdı, köşeleri çıtaların uçlarında olan bir deltoittir (şekil). Çıtaların uzunlukları toplamı {S} cm, uzun çıta kısa çıtadan {dd} cm uzundur. Kâğıdın alanı kaç cm²'dir?",
          "A kite has two perpendicular sticks, and its paper is a kite shape with corners at the ends of the sticks (figure). The sticks total {S} cm, and the long one is {dd} cm longer than the short one. What is the area of the paper in cm²?",
          "Ein Drachen hat zwei senkrechte Stäbe; sein Papier ist ein Drachenviereck mit Ecken an den Stabenden (Abbildung). Die Stäbe sind zusammen {S} cm lang, der lange ist {dd} cm länger als der kurze. Wie groß ist die Papierfläche in cm²?"),
        S(["Kısa çıta k olsun: k + (k + {dd}) = {S}, k = {g} cm; uzun çıta {e} cm.", "Çıtalar deltoidin köşegenleridir; alan = köşegenlerin çarpımı / 2.", "Alan = {e} · {g} / 2 = {x} cm²."],
          ["Let the short stick be k: k + (k + {dd}) = {S}, k = {g} cm; the long one is {e} cm.", "The sticks are the diagonals; area = product of diagonals / 2.", "Area = {e} · {g} / 2 = {x} cm²."],
          ["Der kurze Stab sei k: k + (k + {dd}) = {S}, k = {g} cm; der lange ist {e} cm.", "Die Stäbe sind die Diagonalen; Fläche = Produkt der Diagonalen / 2.", "Fläche = {e} · {g} / 2 = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 3) Eşkenar dörtgen ----------
  const UCLU = { i: { min: 1, max: 3 }, z: { min: 1, max: 3 }, a: "z * pick(i, 3, 5, 8)", b: "z * pick(i, 4, 12, 15)", s: "z * pick(i, 5, 13, 17)" };
  add({
    id: "mat-11-eskenar-dortgen", topic: "mat-geometri", level: 2,
    ...K({ ...UCLU, x: "s", d1: "a + b", d2: "2 * s", d3: "2 * a", d4: "s + 2" }, [],
      T("Eşkenar dörtgen biçimli bir süs karosunun köşegenleri |AC| = {=2*a} cm ve |BD| = {=2*b} cm'dir (şekil). Karonun bir kenarı kaç cm'dir?",
        "A decorative tile shaped like a rhombus has diagonals |AC| = {=2*a} cm and |BD| = {=2*b} cm (figure). How long is one side of the tile in cm?",
        "Eine rautenförmige Zierfliese hat die Diagonalen |AC| = {=2*a} cm und |BD| = {=2*b} cm (Abbildung). Wie lang ist eine Seite der Fliese in cm?"),
      S(["Eşkenar dörtgenin köşegenleri birbirini dik keser ve ortalar.", "Köşegenlerin yarıları {a} cm ve {b} cm olan dik üçgenin hipotenüsü bir kenardır.", "Kenar² = {a}² + {b}² = {=s*s}, kenar = {x} cm."],
        ["The diagonals of a rhombus bisect each other at right angles.", "A side is the hypotenuse of a right triangle with legs {a} cm and {b} cm.", "Side² = {a}² + {b}² = {=s*s}, side = {x} cm."],
        ["Die Diagonalen einer Raute halbieren sich senkrecht.", "Eine Seite ist die Hypotenuse eines rechtwinkligen Dreiecks mit Katheten {a} cm und {b} cm.", "Seite² = {a}² + {b}² = {=s*s}, Seite = {x} cm."]), { unit: "cm" }),
    // Kurgular: köşegenlerden kenar, kenar ve alandan köşegenler toplamı, çevreden köşegen, köşegenin açıortay olması, yükseklik
    scenarios: [
      {},
      K({ ...UCLU, A: "2 * a * b", x: "2 * (a + b)", d1: "a + b", d2: "4 * s", d3: "2 * s", d4: "2 * (a + b) + 2" }, [],
        T("Eşkenar dörtgen biçimli bir parkın bir kenarı {s} m ve alanı {A} m²'dir. Parkın iki köşegeni boyunca yürüyüş yolu yapılmıştır (şekil). İki yolun uzunlukları toplamı kaç m'dir?",
          "A park shaped like a rhombus has side {s} m and area {A} m². Footpaths run along both diagonals (figure). What is the total length of the two paths, in m?",
          "Ein rautenförmiger Park hat die Seite {s} m und die Fläche {A} m². Entlang beider Diagonalen verlaufen Fußwege (Abbildung). Wie lang sind beide Wege zusammen in m?"),
        S(["Köşegenler e ve f olsun: alan e · f / 2 = {A}, yani e · f = {=2*A}.", "Köşegenler birbirini dik ortaladığından (e/2)² + (f/2)² = {s}², yani e² + f² = {=4*s*s}.", "(e + f)² = {=4*s*s} + 2 · {=2*A} = {=x*x}, e + f = {x} m."],
          ["Let the diagonals be e and f: area e · f / 2 = {A}, so e · f = {=2*A}.", "They bisect each other at right angles, so (e/2)² + (f/2)² = {s}², i.e. e² + f² = {=4*s*s}.", "(e + f)² = {=4*s*s} + 2 · {=2*A} = {=x*x}, e + f = {x} m."],
          ["Die Diagonalen seien e und f: Fläche e · f / 2 = {A}, also e · f = {=2*A}.", "Sie halbieren sich senkrecht: (e/2)² + (f/2)² = {s}², also e² + f² = {=4*s*s}.", "(e + f)² = {=4*s*s} + 2 · {=2*A} = {=x*x}, e + f = {x} m."]), { unit: "m" }),
      K({ ...UCLU, x: "2 * a", d1: "a", d2: "2 * b", d3: "2 * s", d4: "2 * a + 2" }, [],
        T("Eşkenar dörtgen biçimli bir pencere çerçevesinin dört kenarı için toplam {=4*s} cm çıta kullanılmıştır. Pencerenin [BD] köşegeni {=2*b} cm olduğuna göre öbür köşegeni [AC] kaç cm'dir (şekil)?",
          "A window frame shaped like a rhombus uses {=4*s} cm of strip for its four sides. Its diagonal [BD] is {=2*b} cm. How long is the other diagonal [AC] in cm (figure)?",
          "Für die vier Seiten eines rautenförmigen Fensterrahmens werden {=4*s} cm Leiste verwendet. Die Diagonale [BD] ist {=2*b} cm lang. Wie lang ist die andere Diagonale [AC] in cm (Abbildung)?"),
        S(["Bir kenar {=4*s} / 4 = {s} cm; köşegenler birbirini dik keser ve ortalar.", "[AC] köşegeninin yarısı: {s}² − {b}² = {=a*a}, yarısı {a} cm.", "|AC| = 2 · {a} = {x} cm."],
          ["One side is {=4*s} / 4 = {s} cm; the diagonals bisect each other at right angles.", "Half of [AC]: {s}² − {b}² = {=a*a}, so half is {a} cm.", "|AC| = 2 · {a} = {x} cm."],
          ["Eine Seite ist {=4*s} / 4 = {s} cm; die Diagonalen halbieren sich senkrecht.", "Hälfte von [AC]: {s}² − {b}² = {=a*a}, also {a} cm.", "|AC| = 2 · {a} = {x} cm."]), { unit: "cm" }),
      K({ a2: { min: 20, max: 54 }, al: "2 * a2", x: "180 - a2", d1: "180 - al", d2: "a2", d3: "180 - 3 * a2", d4: "90 + a2" }, [],
        T("Şekildeki eşkenar dörtgen biçimli bahçe kapısında A köşesindeki açı {al}°'dir. Kapıya [AC] köşegeni boyunca bir destek çıtası çakılıyor. Çıtanın [AB] kenarıyla yaptığı açı ile B köşesindeki açının ölçüleri toplamı kaç derecedir?",
          "In the garden gate shaped like a rhombus, the angle at corner A is {al}°. A support bar is fixed along diagonal [AC]. What is the sum of the angle between the bar and side [AB] and the angle at corner B, in degrees?",
          "Beim rautenförmigen Gartentor ist der Winkel bei A {al}°. Entlang der Diagonale [AC] wird eine Stützlatte befestigt. Wie groß ist die Summe aus dem Winkel zwischen Latte und Seite [AB] und dem Winkel bei B in Grad?"),
        S(["Eşkenar dörtgende köşegen, köşe açısını iki eş parçaya böler: m(BAC) = {al} / 2 = {a2}°.", "Komşu iki açı bütünlerdir: m(ABC) = 180 − {al} = {=180-al}°.", "Toplam = {a2} + {=180-al} = {x}°."],
          ["In a rhombus a diagonal bisects the vertex angle: m(BAC) = {al} / 2 = {a2}°.", "Adjacent angles are supplementary: m(ABC) = 180 − {al} = {=180-al}°.", "Sum = {a2} + {=180-al} = {x}°."],
          ["In einer Raute halbiert eine Diagonale den Eckwinkel: m(BAC) = {al} / 2 = {a2}°.", "Benachbarte Winkel ergänzen sich zu 180°: m(ABC) = 180 − {al} = {=180-al}°.", "Summe = {a2} + {=180-al} = {x}°."]), { unit: "°" }),
      K({ w: { min: 1, max: 4 }, e: "30 * w", g: "40 * w", s: "25 * w", x: "24 * w", d1: "35 * w", d2: "s", d3: "10 * w", d4: "20 * w" }, [],
        T("Şekildeki ABCD eşkenar dörtgeninin bir kenarı {s} cm, köşegenleri |AC| = {e} cm ve |BD| = {g} cm'dir. D köşesinden [AB] kenarına inilen h yüksekliği kaç cm'dir?",
          "Rhombus ABCD has side {s} cm and diagonals |AC| = {e} cm and |BD| = {g} cm. What is the height h from D to side [AB], in cm?",
          "Die Raute ABCD hat die Seite {s} cm und die Diagonalen |AC| = {e} cm und |BD| = {g} cm. Wie groß ist die Höhe h von D auf die Seite [AB] in cm?"),
        S(["Alan köşegenlerle: {e} · {g} / 2 = {=e*g/2} cm².", "Eşkenar dörtgen bir paralelkenardır: alan = kenar · yükseklik.", "h = {=e*g/2} / {s} = {x} cm."],
          ["Area from the diagonals: {e} · {g} / 2 = {=e*g/2} cm².", "A rhombus is a parallelogram: area = side · height.", "h = {=e*g/2} / {s} = {x} cm."],
          ["Fläche über die Diagonalen: {e} · {g} / 2 = {=e*g/2} cm².", "Eine Raute ist ein Parallelogramm: Fläche = Seite · Höhe.", "h = {=e*g/2} / {s} = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
