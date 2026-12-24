// MATEMATİK · 10. sınıf (Maarif MAT.10 Fonksiyonlar, Üçgenler, Dörtgenler): taksi ücretinde doğrusal fonksiyon;
// ikizkenar üçgende taban ve tepe açıları; kare içindeki üçgenlerin alanları (şekilli) (#284). Kalıplar TYT'de çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm
// metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-taksi-ikizkenar-kare.js ücreti kilometre kilometre ekleyerek, ikizkenar üçgeni koordinatla
// kurup açıları vektörlerle ölçerek, kare içindeki üçgenlerin alanını köşe formülüyle bularak bağımsız olarak hesaplar.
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
  const rad = (d) => (d * Math.PI) / 180;
  // ücret grafiği: doğrular [[a, b, sınıf]], noktalar [[x, etiket, doğru]]
  const ucret = (f, dog, xm, nok, o = {}) => {
    const s = f.svg(320, 226), x0 = 50, y0 = 186, ym = Math.max(...dog.map(([a, b]) => a + b * xm)), X = (x) => x0 + (x / xm) * 240, Y = (y) => y0 - (y / ym) * 160;
    s.add(f.arrow(x0, y0, 312, y0, "thin"), f.arrow(x0, y0, x0, 12, "thin"), f.text(312, y0 - 8, "km", { size: 10, a: "end", cls: "mut" }), f.text(x0 + 6, 16, "TL", { size: 10, a: "start", cls: "mut" }));
    dog.forEach(([a, b, cls], i) => { s.add(f.line(X(0), Y(a), X(xm), Y(a + b * xm), cls || "plot")); if (o.kesen) s.add(f.text(x0 - 6, Y(a), String(a), { size: 10, a: "end" })); if (o.ad) s.add(f.text(X(xm) - 4, Y(a + b * xm) - 10, o.ad[i], { size: 11, cls: "b", a: "end", halo: true })); });
    nok.forEach(([x, et, i]) => { const [a, b] = dog[i || 0], y = a + b * x; s.add(f.dot(X(x), Y(y)), f.line(X(x), y0, X(x), Y(y), "dash"), f.text(X(x), y0 + 13, String(x), { size: 10 })); if (et) s.add(f.text(X(x) - 6, Y(y) - 10, et, { size: 11, cls: "b", a: "end", halo: true })); });
    if (o.alt) s.add(f.text(306, 220, o.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // ikizkenar üçgen: tepe açısı al (derece); etiketler
  const ikiz = (f, al, et) => {
    const s = f.svg(320, 214), be = (180 - al) / 2, w = 200, h = Math.min(150, (w / 2) * Math.tan(rad(be))), ww = (2 * h) / Math.tan(rad(be)), B = [160 - ww / 2, 176], C = [160 + ww / 2, 176], A = [160, 176 - h];
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln"));
    const isaret = (P, Q) => { const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; s.add(f.line(mx - nx * 6, my - ny * 6, mx + nx * 6, my + ny * 6, "ln")); };
    isaret(A, B); isaret(A, C);
    s.add(f.text(A[0], A[1] - 10, "A", { size: 12, cls: "b" }), f.text(B[0] - 8, B[1] + 4, "B", { size: 12, cls: "b", a: "end" }), f.text(C[0] + (et.uzat ? 4 : 8), C[1] + 16, "C", { size: 12, cls: "b", a: "start" }));
    if (et.a) s.add(f.text(A[0], A[1] + 26, et.a, { size: 11, cls: "b", halo: true }));
    if (et.b) s.add(f.text(B[0] + 30, B[1] - 8, et.b, { size: 11, cls: "b", a: "start", halo: true }));
    if (et.c) s.add(f.text(C[0] - 30, C[1] - 8, et.c, { size: 11, cls: "b", a: "end", halo: true }));
    if (et.uzat) s.add(f.line(C[0], C[1], C[0] + 44, C[1], "ln"), f.text(C[0] + 22, C[1] - 8, et.uzat, { size: 11, cls: "b", halo: true }));
    if (et.D) { const Dt = (t) => [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t], BC = Math.hypot(C[0] - B[0], C[1] - B[1]), fark = (t) => Math.abs(Math.hypot(Dt(t)[0] - B[0], Dt(t)[1] - B[1]) - BC); let t = 0; for (let u = 0; u < 0.98; u += 0.001) if (fark(u) < fark(t)) t = u; const D = Dt(t); s.add(f.line(B[0], B[1], D[0], D[1], "acc"), f.dot(D[0], D[1]), f.text(D[0] + 8, D[1] - 4, "D", { size: 12, cls: "b", a: "start" })); if (et.dl) s.add(f.text(B[0] + 44, B[1] - 26, et.dl, { size: 11, cls: "b", a: "start", halo: true })); }
    if (et.H) { s.add(f.line(A[0], A[1], A[0], B[1], "dash"), f.rect(A[0], B[1] - 8, 8, 8, "thin"), f.text(A[0], B[1] + 16, "H", { size: 12, cls: "b" })); if (et.hl) s.add(f.text(A[0] + 6, (A[1] + B[1]) / 2, et.hl, { size: 11, cls: "b", a: "start", halo: true })); }
    if (et.kenar) s.add(f.text((A[0] + B[0]) / 2 - 10, (A[1] + B[1]) / 2, et.kenar, { size: 11, cls: "b", a: "end", halo: true }));
    if (et.taban) s.add(f.text(160, B[1] + 18, et.taban, { size: 11, cls: "b" }));
    if (et.alt) s.add(f.text(308, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // kare ABCD (A sol üst), ek noktalar ve taranmış üçgen
  const kare = (f, a, nok, tri, et) => {
    const s = f.svg(320, 214), k = 150 / a, x0 = 85, y0 = 28, P = (x, y) => [x0 + x * k, y0 + y * k];
    const V = { A: [0, 0], B: [a, 0], C: [a, a], D: [0, a], ...nok };
    s.add(f.rect(x0, y0, a * k, a * k, "ghost"), f.poly(tri.map((n) => P(...V[n])), "liq2"), f.rect(x0, y0, a * k, a * k, "ln"), f.poly(tri.map((n) => P(...V[n])), "ln"));
    const yer = { A: [-8, -6, "end"], B: [8, -6, "start"], C: [8, 12, "start"], D: [-8, 12, "end"] };
    Object.keys(V).forEach((n) => { const p = P(...V[n]); const d = yer[n] || [V[n][0] >= a ? 8 : V[n][0] <= 0 ? -8 : 0, V[n][1] >= a ? 14 : V[n][1] <= 0 ? -8 : 0, V[n][0] >= a ? "start" : V[n][0] <= 0 ? "end" : "middle"]; s.add(f.dot(p[0], p[1]), f.text(p[0] + d[0], p[1] + d[1], n, { size: 12, cls: "b", a: d[2] })); });
    (et.parca || []).forEach(([x1, y1, x2, y2, t]) => { const p = P(x1, y1), q = P(x2, y2), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), u = l < 34 ? 30 : 14; s.add(f.text((p[0] + q[0]) / 2 + (dy / l) * u, (p[1] + q[1]) / 2 - (dx / l) * u, t, { size: 11, cls: "b", halo: true })); });
    if (et.alt) s.add(f.text(160, 206, et.alt, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-taksi-ucret": [
      (v, f) => ucret(f, [[v.a, v.b]], v.d + 2, [[v.d, "?"]], { kesen: true, alt: L(f, "km başı " + v.b + " TL", v.b + " TL per km", v.b + " TL pro km") }),
      (v, f) => ucret(f, [[v.a, v.b]], v.d + 2, [[v.d, v.P + " TL"]], { kesen: true, alt: L(f, "km başı " + v.b + " TL", v.b + " TL per km", v.b + " TL pro km") }),
      (v, f) => ucret(f, [[v.a1, v.b1], [v.a2, v.b2, "dash"]], 2 * v.x + 2, [[v.x, "?"]], { kesen: true, ad: ["A", "B"] }),
      (v, f) => ucret(f, [[v.a, v.b]], 7, [[2, v.a + 2 * v.b + " TL"], [5, v.a + 5 * v.b + " TL"]], { alt: L(f, "açılış ücreti = ?", "base fare = ?", "Grundgebühr = ?") }),
      (v, f) => ucret(f, [[v.a, v.b]], v.e + 2, [[v.dd], [v.e]], { kesen: true, alt: L(f, "fark = ?", "difference = ?", "Unterschied = ?") }),
    ],
    "mat-10-ikizkenar-aci": [
      (v, f) => ikiz(f, v.al, { a: v.al + "°", b: "?" }),
      (v, f) => ikiz(f, 180 - 2 * v.be, { a: "?", b: v.be + "°" }),
      (v, f) => ikiz(f, v.x, { a: "?", uzat: v.e + "°" }),
      (v, f) => ikiz(f, v.al, { a: v.al + "°", D: true, dl: "?", alt: "|BD| = |BC|" }),
      (v, f) => ikiz(f, 2 * (Math.atan(v.m / v.h) * 180) / Math.PI, { H: true, hl: "?", kenar: String(v.c), alt: "|BC| = " + 2 * v.m }),
    ],
    "mat-10-kare-ic-ucgen": [
      (v, f) => kare(f, v.a, { E: [v.a / 2, v.a] }, ["A", "B", "E"], { alt: L(f, "E, [DC] orta noktası; kenar " + v.a + " cm", "E midpoint of [DC]; side " + v.a + " cm", "E Mitte von [DC]; Seite " + v.a + " cm") }),
      (v, f) => kare(f, v.a, { E: [v.a, v.a / 2], F: [v.a / 2, v.a] }, ["A", "E", "F"], { alt: L(f, "E ve F orta noktalar; kenar " + v.a + " cm", "E, F midpoints; side " + v.a + " cm", "E, F Mittelpunkte; Seite " + v.a + " cm") }),
      (v, f) => kare(f, v.a, { E: [v.a, v.p], F: [v.q, v.a] }, ["A", "E", "F"], { parca: [[v.a, 0, v.a, v.p, String(v.p)], [0, v.a, v.q, v.a, String(v.q)]], alt: L(f, "kenar " + v.a + " cm", "side " + v.a + " cm", "Seite " + v.a + " cm") }),
      (v, f) => kare(f, v.a, { E: [v.a, v.a / 2] }, ["A", "E", "C"], { alt: L(f, "E, [BC] orta noktası; kenar " + v.a + " cm", "E midpoint of [BC]; side " + v.a + " cm", "E Mitte von [BC]; Seite " + v.a + " cm") }),
      (v, f) => kare(f, v.x, { E: [v.x / 2, v.x] }, ["A", "B", "E"], { alt: L(f, "A(ABE) = " + v.TT + " cm²", "A(ABE) = " + v.TT + " cm²", "A(ABE) = " + v.TT + " cm²") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const DER = "°";
  const CM2 = "cm²";

  // ---------- 1) Taksi ücreti ----------
  const TX = { a: { min: 20, max: 60 }, b: { min: 10, max: 35 }, d: { min: 3, max: 20 } };
  add({
    id: "mat-10-taksi-ucret", topic: "mat-fonksiyon", level: 1,
    ...K({ ...TX, x: "a + b * d", d1: "b * d", d2: "(a + b) * d", d3: "a + b * (d - 1)", d4: "a + b * (d + 1)" }, [],
      T("Bir taksinin açılış ücreti {a} TL, kilometre başına ücreti {b} TL'dir. Ücret f(x) = {a} + {b}x doğrusal fonksiyonuyla gösterilmiştir (şekil). {d} km yol için kaç TL ödenir?",
        "A taxi charges a base fare of {a} TL plus {b} TL per kilometre. The fare is the linear function f(x) = {a} + {b}x (figure). How much is paid for {d} km, in TL?",
        "Ein Taxi kostet {a} TL Grundgebühr plus {b} TL pro Kilometer. Der Preis ist die lineare Funktion f(x) = {a} + {b}x (Abbildung). Wie viel kosten {d} km, in TL?"),
      S(["f(x) = {a} + {b}x; x yol (km).", "f({d}) = {a} + {b} · {d}.", "f({d}) = {x} TL."],
        ["f(x) = {a} + {b}x; x is the distance (km).", "f({d}) = {a} + {b} · {d}.", "f({d}) = {x} TL."],
        ["f(x) = {a} + {b}x; x ist die Strecke (km).", "f({d}) = {a} + {b} · {d}.", "f({d}) = {x} TL."]), { unit: "TL" }),
    // Kurgular: ücret, ödenen paradan yol, iki firmanın eşitlendiği yol, grafikten açılış ücreti, iki yol arasındaki fark
    scenarios: [
      {},
      K({ ...TX, P: "a + b * d", x: "d", d1: "P / b", d2: "d + 1", d3: "d - 1", d4: "(P + a) / b" }, [],
        T("Açılış ücreti {a} TL, kilometre başı ücreti {b} TL olan bir taksiye {P} TL ödenmiştir (şekil). Kaç km yol gidilmiştir?",
          "A taxi with a base fare of {a} TL and {b} TL per km costs {P} TL for a ride (figure). How many km were driven?",
          "Für eine Taxifahrt mit {a} TL Grundgebühr und {b} TL pro km wurden {P} TL bezahlt (Abbildung). Wie viele km wurden gefahren?"),
        S(["{a} + {b}x = {P}.", "{b}x = {=P-a}.", "x = {x} km."],
          ["{a} + {b}x = {P}.", "{b}x = {=P-a}.", "x = {x} km."],
          ["{a} + {b}x = {P}.", "{b}x = {=P-a}.", "x = {x} km."]), { unit: "km" }),
      K({ x: { min: 2, max: 15 }, b2: { min: 10, max: 25 }, fb: { min: 2, max: 10 }, b1: "b2 + fb", a1: { min: 10, max: 40 }, a2: "a1 + fb * x", d1: "x + 1", d2: "a2 - a1", d3: "2 * x", d4: "x + 2" }, [],
        T("A taksi firmasında ücret {a1} + {b1}x, B firmasında {a2} + {b2}x TL'dir (x: km). Grafikleri şekildeki gibi kesişiyor. Kaç km'lik yolculukta iki firmaya ödenen ücret eşittir?",
          "Taxi firm A charges {a1} + {b1}x TL and firm B {a2} + {b2}x TL (x in km). Their graphs cross as shown. For how many km is the fare the same at both firms?",
          "Taxifirma A verlangt {a1} + {b1}x TL, Firma B {a2} + {b2}x TL (x in km). Die Graphen schneiden sich wie abgebildet. Bei wie vielen km kosten beide gleich viel?"),
        S(["{a1} + {b1}x = {a2} + {b2}x.", "{=b1-b2}x = {=a2-a1}.", "x = {x} km."],
          ["{a1} + {b1}x = {a2} + {b2}x.", "{=b1-b2}x = {=a2-a1}.", "x = {x} km."],
          ["{a1} + {b1}x = {a2} + {b2}x.", "{=b1-b2}x = {=a2-a1}.", "x = {x} km."]), { unit: "km", level: 2 }),
      K({ ...TX, x: "a", d1: "b", d2: "a + 2 * b", d3: "3 * b", d4: "a + b" }, [],
        T("Bir taksinin ücret grafiği şekildeki doğrudur: 2 km için {=a+2*b} TL, 5 km için {=a+5*b} TL ödeniyor. Taksinin açılış ücreti (0 km'deki değer) kaç TL'dir?",
          "A taxi's fare graph is the line shown: 2 km cost {=a+2*b} TL and 5 km cost {=a+5*b} TL. What is the base fare (the value at 0 km), in TL?",
          "Der Preisgraph eines Taxis ist die abgebildete Gerade: 2 km kosten {=a+2*b} TL, 5 km {=a+5*b} TL. Wie hoch ist die Grundgebühr (Wert bei 0 km), in TL?"),
        S(["Eğim: ({=a+5*b} − {=a+2*b}) / (5 − 2) = {b} TL/km.", "Açılış = f(2) − 2 · {b} = {=a+2*b} − {=2*b}.", "Açılış = {x} TL."],
          ["Slope: ({=a+5*b} − {=a+2*b}) / (5 − 2) = {b} TL/km.", "Base fare = f(2) − 2 · {b} = {=a+2*b} − {=2*b}.", "Base fare = {x} TL."],
          ["Steigung: ({=a+5*b} − {=a+2*b}) / (5 − 2) = {b} TL/km.", "Grundgebühr = f(2) − 2 · {b} = {=a+2*b} − {=2*b}.", "Grundgebühr = {x} TL."]), { unit: "TL", level: 2 }),
      K({ ...TX, dd: { min: 2, max: 10 }, gg: { min: 2, max: 10 }, e: "dd + gg", x: "b * gg", d1: "b", d2: "a + b * gg", d3: "gg", d4: "b * (e + dd)" }, [],
        T("Ücreti f(x) = {a} + {b}x TL olan bir taksiyle {dd} km ve {e} km'lik iki ayrı yolculuk yapılıyor (şekil). İki yolculuğun ücretleri arasındaki fark kaç TL'dir?",
          "Two separate rides of {dd} km and {e} km are taken with a taxi charging f(x) = {a} + {b}x TL (figure). By how many TL do the two fares differ?",
          "Mit einem Taxi zum Preis f(x) = {a} + {b}x TL werden zwei Fahrten über {dd} km und {e} km gemacht (Abbildung). Um wie viele TL unterscheiden sich die Preise?"),
        S(["f({e}) − f({dd}) = ({a} + {b} · {e}) − ({a} + {b} · {dd}).", "Açılış ücretleri birbirini götürür: {b} · ({e} − {dd}).", "Fark = {x} TL."],
          ["f({e}) − f({dd}) = ({a} + {b} · {e}) − ({a} + {b} · {dd}).", "The base fares cancel: {b} · ({e} − {dd}).", "Difference = {x} TL."],
          ["f({e}) − f({dd}) = ({a} + {b} · {e}) − ({a} + {b} · {dd}).", "Die Grundgebühren heben sich auf: {b} · ({e} − {dd}).", "Unterschied = {x} TL."]), { unit: "TL" }),
    ],
  });

  // ---------- 2) İkizkenar üçgende açı ----------
  add({
    id: "mat-10-ikizkenar-aci", topic: "mat-geometri", level: 1,
    ...K({ j: { min: 10, max: 70 }, al: "2 * j", x: "(180 - al) / 2", d1: "al", d2: "180 - al", d3: "(180 + al) / 2", d4: "al / 2" }, [],
      T("Şekildeki ABC üçgeninde |AB| = |AC| ve m(BAC) = {al}°'dir. m(ABC) kaç derecedir?",
        "In triangle ABC, |AB| = |AC| and angle BAC = {al}°. What is angle ABC, in degrees?",
        "Im Dreieck ABC ist |AB| = |AC| und ∠BAC = {al}°. Wie groß ist ∠ABC, in Grad?"),
      S(["İkizkenar üçgende taban açıları eşittir: m(B) = m(C).", "2 · m(B) + {al}° = 180°.", "m(B) = {x}°."],
        ["In an isosceles triangle the base angles are equal: B = C.", "2 · B + {al}° = 180°.", "B = {x}°."],
        ["Im gleichschenkligen Dreieck sind die Basiswinkel gleich: β = γ.", "2 · β + {al}° = 180°.", "β = {x}°."]), { unit: DER }),
    // Kurgular: taban açısı, tepe açısı, dış açıdan tepe açısı, BD = BC iken ABD açısı, yükseklik
    scenarios: [
      {},
      K({ be: { min: 30, max: 80 }, x: "180 - 2 * be", d1: "be", d2: "2 * be", d3: "180 - be", d4: "90 - be" }, [],
        T("ABC ikizkenar üçgeninde |AB| = |AC| ve m(ABC) = {be}° olarak veriliyor (şekil). m(BAC) kaç derecedir?",
          "In isosceles triangle ABC, |AB| = |AC| and angle ABC = {be}° (figure). What is angle BAC, in degrees?",
          "Im gleichschenkligen Dreieck ABC ist |AB| = |AC| und ∠ABC = {be}° (Abbildung). Wie groß ist ∠BAC, in Grad?"),
        S(["Taban açıları eşit: m(C) = {be}°.", "m(A) = 180° − 2 · {be}°.", "m(A) = {x}°."],
          ["The base angles are equal: C = {be}°.", "A = 180° − 2 · {be}°.", "A = {x}°."],
          ["Die Basiswinkel sind gleich: γ = {be}°.", "α = 180° − 2 · {be}°.", "α = {x}°."]), { unit: DER }),
      K({ e: { min: 100, max: 170 }, x: "2 * e - 180", d1: "180 - e", d2: "e", d3: "360 - 2 * e", d4: "e - 90" }, [],
        T("Şekildeki ABC üçgeninde |AB| = |AC|'dir. BC kenarı C'den uzatıldığında C köşesinde oluşan dış açı {e}° olduğuna göre m(BAC) kaç derecedir?",
          "In triangle ABC, |AB| = |AC|. When side BC is extended beyond C, the exterior angle at C is {e}°. What is angle BAC, in degrees?",
          "Im Dreieck ABC ist |AB| = |AC|. Verlängert man BC über C hinaus, beträgt der Außenwinkel bei C {e}°. Wie groß ist ∠BAC, in Grad?"),
        S(["İç açı m(C) = 180° − {e}° = {=180-e}°; taban açıları eşit olduğundan m(B) = {=180-e}°.", "m(A) = 180° − 2 · {=180-e}°.", "m(A) = {x}°."],
          ["Interior angle C = 180° − {e}° = {=180-e}°; the base angles are equal, so B = {=180-e}°.", "A = 180° − 2 · {=180-e}°.", "A = {x}°."],
          ["Innenwinkel γ = 180° − {e}° = {=180-e}°; die Basiswinkel sind gleich, also β = {=180-e}°.", "α = 180° − 2 · {=180-e}°.", "α = {x}°."]), { unit: DER, level: 2 }),
      K({ k: { min: 5, max: 13 }, al: "4 * k", be: "90 - 2 * k", x: "90 - 6 * k", d1: "al", d2: "be", d3: "180 - be", d4: "2 * be" }, [],
        T("Şekildeki ABC üçgeninde |AB| = |AC| ve m(BAC) = {al}°'dir. D noktası [AC] üzerinde ve |BD| = |BC| olduğuna göre m(ABD) kaç derecedir?",
          "In triangle ABC, |AB| = |AC| and angle BAC = {al}°. Point D lies on [AC] with |BD| = |BC|. What is angle ABD, in degrees?",
          "Im Dreieck ABC ist |AB| = |AC| und ∠BAC = {al}°. D liegt auf [AC] mit |BD| = |BC|. Wie groß ist ∠ABD, in Grad?"),
        S(["m(B) = m(C) = (180° − {al}°) / 2 = {be}°.", "BCD ikizkenar: m(BDC) = m(C) = {be}° ⇒ m(DBC) = 180° − 2 · {be}° = {al}°.", "m(ABD) = {be}° − {al}° = {x}°."],
          ["B = C = (180° − {al}°) / 2 = {be}°.", "BCD is isosceles: BDC = C = {be}° ⇒ DBC = 180° − 2 · {be}° = {al}°.", "ABD = {be}° − {al}° = {x}°."],
          ["β = γ = (180° − {al}°) / 2 = {be}°.", "BCD ist gleichschenklig: ∠BDC = γ = {be}° ⇒ ∠DBC = 180° − 2 · {be}° = {al}°.", "∠ABD = {be}° − {al}° = {x}°."]), { unit: DER, level: 3 }),
      K({ i: { min: 1, max: 5 }, m: "pick(i, 3, 5, 6, 8, 9)", h: "pick(i, 4, 12, 8, 15, 12)", c: "pick(i, 5, 13, 10, 17, 15)", x: "h", d1: "m", d2: "c - m", d3: "2 * m", d4: "c" }, [],
        T("Şekildeki ABC üçgeninde |AB| = |AC| = {c} cm ve |BC| = {=2*m} cm'dir. A köşesinden BC kenarına inen yükseklik |AH| kaç cm'dir?",
          "In triangle ABC, |AB| = |AC| = {c} cm and |BC| = {=2*m} cm. How long is the altitude |AH| from A to BC, in cm?",
          "Im Dreieck ABC ist |AB| = |AC| = {c} cm und |BC| = {=2*m} cm. Wie lang ist die Höhe |AH| von A auf BC, in cm?"),
        S(["İkizkenar üçgende tepeden inen yükseklik tabanı ortalar: |BH| = {m} cm.", "ABH dik üçgen: |AH|² = {c}² − {m}² = {=h*h}.", "|AH| = {x} cm."],
          ["In an isosceles triangle the altitude from the apex bisects the base: |BH| = {m} cm.", "ABH is a right triangle: |AH|² = {c}² − {m}² = {=h*h}.", "|AH| = {x} cm."],
          ["Im gleichschenkligen Dreieck halbiert die Höhe von der Spitze die Basis: |BH| = {m} cm.", "ABH ist rechtwinklig: |AH|² = {c}² − {m}² = {=h*h}.", "|AH| = {x} cm."]), { unit: "cm", level: 2 }),
    ],
  });

  // ---------- 3) Kare içinde üçgen ----------
  add({
    id: "mat-10-kare-ic-ucgen", topic: "mat-geometri", level: 1,
    ...K({ j: { min: 2, max: 10 }, a: "2 * j", x: "a * a / 2", d1: "a * a / 4", d2: "a * a", d3: "a * a / 8", d4: "3 * a * a / 4" }, [],
      T("Şekildeki ABCD karesinin bir kenarı {a} cm'dir. E noktası [DC] kenarının orta noktası olduğuna göre ABE üçgeninin alanı kaç cm²'dir?",
        "Square ABCD has side {a} cm. E is the midpoint of side [DC]. What is the area of triangle ABE, in cm²?",
        "Das Quadrat ABCD hat die Seitenlänge {a} cm. E ist der Mittelpunkt von [DC]. Wie groß ist die Fläche des Dreiecks ABE, in cm²?"),
      S(["ABE üçgeninin tabanı |AB| = {a} cm.", "E, DC üzerinde olduğundan yükseklik karenin kenarı kadar: {a} cm.", "Alan = {a} · {a} / 2 = {x} cm²."],
        ["Triangle ABE has base |AB| = {a} cm.", "E lies on DC, so the height equals the side: {a} cm.", "Area = {a} · {a} / 2 = {x} cm²."],
        ["Das Dreieck ABE hat die Grundseite |AB| = {a} cm.", "E liegt auf DC, die Höhe ist also die Seitenlänge: {a} cm.", "Fläche = {a} · {a} / 2 = {x} cm²."]), { unit: CM2 }),
    // Kurgular: ABE, iki orta noktalı AEF, keyfi noktalı AEF, AEC, alandan kenar
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, a: "4 * j", x: "3 * a * a / 8", d1: "a * a / 2", d2: "a * a / 4", d3: "a * a / 8", d4: "5 * a * a / 8" }, [],
        T("Kenarı {a} cm olan ABCD karesinde E, [BC] kenarının; F, [CD] kenarının orta noktasıdır (şekil). AEF üçgeninin alanı kaç cm²'dir?",
          "In square ABCD with side {a} cm, E is the midpoint of [BC] and F the midpoint of [CD] (figure). What is the area of triangle AEF, in cm²?",
          "Im Quadrat ABCD mit Seite {a} cm ist E der Mittelpunkt von [BC] und F der von [CD] (Abbildung). Wie groß ist die Fläche des Dreiecks AEF, in cm²?"),
        S(["Kare alanı {=a*a}; dışarıda kalan üç dik üçgen çıkarılır.", "ABE ve ADF: {=a*a/4} cm² ve {=a*a/4} cm²; ECF: {=a*a/8} cm².", "A(AEF) = {=a*a} − {=a*a/4} − {=a*a/4} − {=a*a/8} = {x} cm²."],
          ["The square has area {=a*a}; subtract the three right triangles outside.", "ABE and ADF: {=a*a/4} cm² each; ECF: {=a*a/8} cm².", "A(AEF) = {=a*a} − {=a*a/4} − {=a*a/4} − {=a*a/8} = {x} cm²."],
          ["Das Quadrat hat {=a*a}; man zieht die drei rechtwinkligen Dreiecke außen ab.", "ABE und ADF: je {=a*a/4} cm²; ECF: {=a*a/8} cm².", "A(AEF) = {=a*a} − {=a*a/4} − {=a*a/4} − {=a*a/8} = {x} cm²."]), { unit: CM2, level: 2 }),
      K({ a: { min: 6, max: 16 }, p: { min: 1, max: 15 }, q: { min: 1, max: 15 }, x: "a * a - a * p / 2 - a * q / 2 - (a - p) * (a - q) / 2", d1: "a * a / 2", d2: "a * a - a * p / 2 - a * q / 2", d3: "(a - p) * (a - q) / 2", d4: "a * (p + q) / 2" }, ["p < a", "q < a", "p != q", "round(2 * (a * a - a * p / 2 - a * q / 2 - (a - p) * (a - q) / 2)) == 2 * (a * a - a * p / 2 - a * q / 2 - (a - p) * (a - q) / 2)"],
        T("Kenarı {a} cm olan ABCD karesinde E noktası [BC] üzerinde |BE| = {p} cm, F noktası [DC] üzerinde |DF| = {q} cm olacak biçimde alınıyor (şekil). AEF üçgeninin alanı kaç cm²'dir?",
          "In square ABCD with side {a} cm, E is on [BC] with |BE| = {p} cm and F is on [DC] with |DF| = {q} cm (figure). What is the area of triangle AEF, in cm²?",
          "Im Quadrat ABCD mit Seite {a} cm liegt E auf [BC] mit |BE| = {p} cm und F auf [DC] mit |DF| = {q} cm (Abbildung). Wie groß ist die Fläche des Dreiecks AEF, in cm²?"),
        S(["Kare alanından üç dik üçgen çıkarılır.", "ABE: {a} · {p} / 2; ADF: {a} · {q} / 2; ECF: {=a-p} · {=a-q} / 2.", "A(AEF) = {=a*a} − {=a*p/2} − {=a*q/2} − {=(a-p)*(a-q)/2} = {x} cm²."],
          ["Subtract three right triangles from the square.", "ABE: {a} · {p} / 2; ADF: {a} · {q} / 2; ECF: {=a-p} · {=a-q} / 2.", "A(AEF) = {=a*a} − {=a*p/2} − {=a*q/2} − {=(a-p)*(a-q)/2} = {x} cm²."],
          ["Vom Quadrat werden drei rechtwinklige Dreiecke abgezogen.", "ABE: {a} · {p} / 2; ADF: {a} · {q} / 2; ECF: {=a-p} · {=a-q} / 2.", "A(AEF) = {=a*a} − {=a*p/2} − {=a*q/2} − {=(a-p)*(a-q)/2} = {x} cm²."]), { unit: CM2, level: 3 }),
      K({ j: { min: 2, max: 10 }, a: "2 * j", x: "a * a / 4", d1: "a * a / 2", d2: "a * a / 8", d3: "a * a", d4: "3 * a * a / 8" }, [],
        T("Şekildeki ABCD karesinin kenarı {a} cm ve E, [BC] kenarının orta noktasıdır. AEC üçgeninin alanı kaç cm²'dir?",
          "Square ABCD has side {a} cm and E is the midpoint of [BC]. What is the area of triangle AEC, in cm²?",
          "Das Quadrat ABCD hat die Seite {a} cm, E ist der Mittelpunkt von [BC]. Wie groß ist die Fläche des Dreiecks AEC, in cm²?"),
        S(["AEC üçgeninde taban [EC] alınırsa |EC| = {=a/2} cm.", "A'dan BC doğrusuna uzaklık |AB| = {a} cm.", "Alan = {=a/2} · {a} / 2 = {x} cm²."],
          ["Take [EC] as the base of triangle AEC: |EC| = {=a/2} cm.", "The distance from A to line BC is |AB| = {a} cm.", "Area = {=a/2} · {a} / 2 = {x} cm²."],
          ["Mit [EC] als Grundseite des Dreiecks AEC: |EC| = {=a/2} cm.", "Der Abstand von A zur Geraden BC ist |AB| = {a} cm.", "Fläche = {=a/2} · {a} / 2 = {x} cm²."]), { unit: CM2, level: 2 }),
      K({ x: { min: 4, max: 20 }, TT: "x * x / 2", d1: "TT / x", d2: "2 * x", d3: "TT / 2", d4: "x + 2" }, ["x % 2 == 0"],
        T("Şekildeki ABCD karesinde E, [DC] kenarının orta noktasıdır ve ABE üçgeninin alanı {TT} cm²'dir. Karenin bir kenarı kaç cm'dir?",
          "In square ABCD, E is the midpoint of [DC], and triangle ABE has an area of {TT} cm². How long is a side of the square, in cm?",
          "Im Quadrat ABCD ist E der Mittelpunkt von [DC], das Dreieck ABE hat {TT} cm² Fläche. Wie lang ist eine Seite des Quadrats, in cm?"),
        S(["Kenar a ise A(ABE) = a · a / 2.", "a² / 2 = {TT} ⇒ a² = {=2*TT}.", "a = {x} cm."],
          ["With side a, A(ABE) = a · a / 2.", "a² / 2 = {TT} ⇒ a² = {=2*TT}.", "a = {x} cm."],
          ["Mit Seite a ist A(ABE) = a · a / 2.", "a² / 2 = {TT} ⇒ a² = {=2*TT}.", "a = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
