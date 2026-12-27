// MATEMATİK · 11. sınıf (Maarif MAT.11.2 dörtgenlerin köşegen ve alan özellikleri; MAT.11.3.1 radyan ve esas ölçü;
// MAT.11.3.7-8 fonksiyonların bileşkesi): köşegenleri dik kesişen dörtgenlerde alan, saat ve çarklarda radyan ile
// derece arasında dönüşüm, gerçek yaşam durumlarında iki fonksiyonun bileşkesi (şekilli). Kalıplar 11. sınıfta çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-kosegen-radyan-bileske.js dörtgenleri koordinatla kurup alanı
// ayakkabı bağı formülüyle, açıları radyandan dereceye sayısal çevirerek, bileşkeyi fonksiyonları sırayla uygulayarak bulur.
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
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  // köşegenleri O'da dik kesişen dörtgen: OA, OB, OC, OD piksel uzunlukları ve etiketler
  const dikKosegen = (f, a, b, c, d, et) => {
    const s = f.svg(310, 220), O = [155, 110], A = [O[0] - a, O[1]], B = [O[0], O[1] - b], C = [O[0] + c, O[1]], D = [O[0], O[1] + d];
    s.add(f.poly([A, B, C, D], "liq"), f.poly([A, B, C, D], "thin"), f.line(A[0], A[1], C[0], C[1], "dash"), f.line(B[0], B[1], D[0], D[1], "dash"), f.rect(O[0], O[1] - 9, 9, 9, "thin"));
    [["A", A, -12, 4], ["B", B, 0, -8], ["C", C, 12, 4], ["D", D, 0, 16]].forEach(([t, p, dx, dy]) => s.add(f.text(p[0] + dx, p[1] + dy, t, { size: 13, cls: "b" })));
    (et || []).forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, halo: true })));
    return s;
  };
  const saat = (f, akrep, yelkovan, o) => {
    const s = f.svg(310, 210), cx = 155, cy = 105, R = 80;
    s.add(f.circle(cx, cy, R, "ln"));
    for (let i = 1; i <= 12; i++) { const t = ((90 - 30 * i) * Math.PI) / 180; s.add(f.text(cx + (R - 14) * Math.cos(t), cy - (R - 14) * Math.sin(t) + 4, String(i), { size: 11, cls: "mut" })); }
    const el = (deg, L, cls) => { const t = ((90 - deg) * Math.PI) / 180; return f.line(cx, cy, cx + L * Math.cos(t), cy - L * Math.sin(t), cls); };
    if (akrep !== null) s.add(el(akrep, 34, "plot"));
    if (yelkovan !== null) s.add(el(yelkovan, 50, "plot"));
    s.add(f.dot(cx, cy, 3));
    if (o && o.not) s.add(f.text(155, 204, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const makine = (f, adim, o) => {
    const s = f.svg(310, 110), w = 280 / adim.length;
    adim.forEach((t, i) => { const x = 15 + i * w; s.add(f.rect(x + 4, 30, w - 22, 40, i % 2 ? "liq" : "thin"), f.text(x + w / 2 - 7, 55, t, { size: 12 })); if (i < adim.length - 1) s.add(f.arrow(x + w - 18, 50, x + w + 4, 50)); });
    if (o && o.not) s.add(f.text(155, 100, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-11-kosegen-dik-alan": [
      (v, f) => dikKosegen(f, 60, 50, 90, 60, [[118, 128, "|AC| = " + v.u], [196, 150, "|BD| = " + v.w]]),
      (v, f) => dikKosegen(f, 80, 60, 80, 60, [[155, 126, "|AC| = " + 8 * v.k], [155, 200, L(f, "çevre ", "perimeter ", "Umfang ") + 20 * v.k]]),
      (v, f) => dikKosegen(f, 60, 40, 60, 85, [[110, 126, "|AC| = " + v.u], [196, 150, "|BD| = ?"]]),
      (v, f) => dikKosegen(f, 75, 75, 75, 75, [[118, 128, "|AC| = " + v.d]]),
      (v, f) => dikKosegen(f, 50, 50, 100, 70, [[128, 104, String(v.a)], [180, 104, String(v.c)], [148, 82, String(v.b)], [148, 150, String(v.dd)]]),
    ],
    "mat-11-radyan-saat": [
      (v, f) => saat(f, null, 0, { not: L(f, "yelkovan 12'de", "minute hand at 12", "Minutenzeiger auf 12") }),
      (v, f) => saat(f, 0, null, { not: L(f, "akrep 12'de", "hour hand at 12", "Stundenzeiger auf 12") }),
      (v, f) => saat(f, null, 0, { not: L(f, "yelkovan " + v.L + " cm", "minute hand " + v.L + " cm", "Minutenzeiger " + v.L + " cm") }),
      (v, f) => saat(f, null, null, { not: L(f, "dönme dolap: 1 tur " + v.T + " dakika", "Ferris wheel: 1 turn " + v.T + " min", "Riesenrad: 1 Runde " + v.T + " min") }),
      (v, f) => kutu(f, [v.a + "π / " + v.b + " rad", L(f, "esas ölçü (derece) ?", "principal measure (degrees) ?", "Hauptmaß (Grad) ?")], {}),
    ],
    "mat-11-bileske-model": [
      (v, f) => makine(f, ["x", "f", "g", "?"], { not: "f(x) = " + v.p + "x,  g(x) = x − " + v.q }),
      (v, f) => makine(f, [String(v.a), "− " + v.dd, "× " + v.k, "?"], { not: L(f, "kupon: f,  puan katlama: g", "coupon: f,  points multiplier: g", "Gutschein: f,  Vervielfachung: g") }),
      (v, f) => makine(f, ["t", "r(t)", "A(r)", "?"], { not: "r(t) = " + v.v + "t,  A(r) = 3r²" }),
      (v, f) => makine(f, ["°F", "°C", "K", "?"], { not: "C = (F − 32) / 1,8,   K = C + 273" }),
      (v, f) => makine(f, ["a", "g", "f", String(v.c)], { not: "g(x) = x + " + v.q + ",  f(x) = " + v.p + "x" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Köşegenleri dik dörtgende alan ----------
  add({
    id: "mat-11-kosegen-dik-alan", topic: "mat-geometri", level: 2,
    ...K({ u: { min: 4, max: 20 }, w: { min: 4, max: 20 }, x: "u * w / 2", d1: "u * w", d2: "u + w", d3: "x + u", d4: "x - w" }, ["(u * w) % 2 == 0", "d4 > 0", "u != w"],
      T("Şekildeki dışbükey ABCD dörtgeninin köşegenleri birbirine diktir; |AC| = {u} cm ve |BD| = {w} cm'dir. ABCD dörtgeninin alanı kaç cm²'dir?",
        "The diagonals of the convex quadrilateral ABCD are perpendicular; |AC| = {u} cm and |BD| = {w} cm. What is the area of ABCD in cm²?",
        "Die Diagonalen des konvexen Vierecks ABCD stehen senkrecht aufeinander; |AC| = {u} cm und |BD| = {w} cm. Wie groß ist der Flächeninhalt von ABCD in cm²?"),
      S(["[AC] köşegeni dörtgeni ABC ve ACD üçgenlerine ayırır; ikisinin de yüksekliği [BD] üzerindedir.", "Alan = |AC| · |BD| / 2.", "{u} · {w} / 2 = {x} cm²."],
        ["Diagonal AC splits ABCD into triangles ABC and ACD whose heights lie on BD.", "Area = |AC| · |BD| / 2.", "{u} · {w} / 2 = {x} cm²."],
        ["Die Diagonale AC teilt ABCD in die Dreiecke ABC und ACD, deren Höhen auf BD liegen.", "Fläche = |AC| · |BD| / 2.", "{u} · {w} / 2 = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: iki köşegenden alan, eşkenar dörtgende kenar ve bir köşegenden alan, deltoidde alandan köşegen, kare köşegeninden alan, dört parçadan alan
    scenarios: [
      {},
      K({ k: { min: 1, max: 6 }, x: "24 * k * k", d1: "48 * k * k", d2: "40 * k * k", d3: "20 * k * k", d4: "30 * k * k" }, [],
        T("Çevresi {=20*k} cm olan ABCD eşkenar dörtgeninde AC köşegeni {=8*k} cm'dir (şekil). Eşkenar dörtgenin alanı kaç cm²'dir?",
          "Rhombus ABCD has perimeter {=20*k} cm and diagonal AC = {=8*k} cm (figure). What is its area in cm²?",
          "Die Raute ABCD hat den Umfang {=20*k} cm und die Diagonale AC = {=8*k} cm (Abbildung). Wie groß ist ihr Flächeninhalt in cm²?"),
        S(["Kenar {=20*k} / 4 = {=5*k} cm; köşegenler birbirini dik ortalar: |AO| = {=4*k} cm.", "AOB dik üçgeninde |BO|² = {=5*k}² − {=4*k}² ⇒ |BO| = {=3*k} cm, |BD| = {=6*k} cm.", "Alan {=8*k} · {=6*k} / 2 = {x} cm²."],
          ["Side {=20*k} / 4 = {=5*k} cm; the diagonals bisect each other at right angles: |AO| = {=4*k} cm.", "In right triangle AOB, |BO|² = {=5*k}² − {=4*k}² ⇒ |BO| = {=3*k} cm, |BD| = {=6*k} cm.", "Area {=8*k} · {=6*k} / 2 = {x} cm²."],
          ["Seite {=20*k} / 4 = {=5*k} cm; die Diagonalen halbieren sich senkrecht: |AO| = {=4*k} cm.", "Im rechtwinkligen Dreieck AOB gilt |BO|² = {=5*k}² − {=4*k}² ⇒ |BO| = {=3*k} cm, |BD| = {=6*k} cm.", "Fläche {=8*k} · {=6*k} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ u: { min: 4, max: 20 }, x: { min: 4, max: 24 }, A: "u * x / 2", d1: "A / u", d2: "2 * A", d3: "x + 2", d4: "u" }, ["(u * x) % 2 == 0", "d1 != x", "d4 != x", "d1 % 1 == 0"],
        T("Şekildeki ABCD deltoidinin alanı {A} cm², AC köşegeni {u} cm'dir. BD köşegeninin uzunluğu kaç cm'dir?",
          "Kite ABCD has area {A} cm² and diagonal AC = {u} cm. How long is diagonal BD, in cm?",
          "Das Drachenviereck ABCD hat {A} cm² Fläche und die Diagonale AC = {u} cm. Wie lang ist die Diagonale BD in cm?"),
        S(["Deltoidin köşegenleri diktir; alan |AC| · |BD| / 2.", "{u} · |BD| / 2 = {A} ⇒ |BD| = {=2*A} / {u}.", "|BD| = {x} cm."],
          ["A kite's diagonals are perpendicular; area = |AC| · |BD| / 2.", "{u} · |BD| / 2 = {A} ⇒ |BD| = {=2*A} / {u}.", "|BD| = {x} cm."],
          ["Die Diagonalen eines Drachenvierecks stehen senkrecht; Fläche = |AC| · |BD| / 2.", "{u} · |BD| / 2 = {A} ⇒ |BD| = {=2*A} / {u}.", "|BD| = {x} cm."]), { unit: "cm" }),
      K({ h: { min: 2, max: 15 }, d: "2 * h", x: "2 * h * h", d1: "4 * h * h", d2: "h * h", d3: "4 * h", d4: "x + d" }, [],
        T("Bir karenin köşegeni {d} cm'dir (şekil). Karenin alanı kaç cm²'dir?",
          "A square has diagonal {d} cm (figure). What is its area in cm²?",
          "Ein Quadrat hat die Diagonale {d} cm (Abbildung). Wie groß ist sein Flächeninhalt in cm²?"),
        S(["Kare, köşegenleri eşit ve dik olan bir dörtgendir.", "Alan = köşegen · köşegen / 2.", "{d} · {d} / 2 = {x} cm²."],
          ["A square is a quadrilateral with equal, perpendicular diagonals.", "Area = diagonal · diagonal / 2.", "{d} · {d} / 2 = {x} cm²."],
          ["Ein Quadrat hat gleich lange, senkrechte Diagonalen.", "Fläche = Diagonale · Diagonale / 2.", "{d} · {d} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, c: { min: 2, max: 9 }, dd: { min: 2, max: 9 }, x: "(a + c) * (b + dd) / 2", d1: "(a + c) * (b + dd)", d2: "(a * b + c * dd) / 2", d3: "a + b + c + dd", d4: "x + 2" }, ["((a + c) * (b + dd)) % 2 == 0", "(a * b + c * dd) % 2 == 0"],
        T("Şekildeki ABCD dörtgeninde köşegenler O noktasında dik kesişiyor; |OA| = {a}, |OB| = {b}, |OC| = {c} ve |OD| = {dd} birimdir. ABCD dörtgeninin alanı kaç birimkaredir?",
          "In quadrilateral ABCD the diagonals meet at right angles at O; |OA| = {a}, |OB| = {b}, |OC| = {c} and |OD| = {dd} units. What is the area of ABCD?",
          "Im Viereck ABCD schneiden sich die Diagonalen in O senkrecht; |OA| = {a}, |OB| = {b}, |OC| = {c} und |OD| = {dd} Einheiten. Wie groß ist der Flächeninhalt von ABCD?"),
        S(["|AC| = {a} + {c} = {=a+c} ve |BD| = {b} + {dd} = {=b+dd}.", "Köşegenler dik olduğundan alan |AC| · |BD| / 2.", "{=a+c} · {=b+dd} / 2 = {x}."],
          ["|AC| = {a} + {c} = {=a+c} and |BD| = {b} + {dd} = {=b+dd}.", "With perpendicular diagonals the area is |AC| · |BD| / 2.", "{=a+c} · {=b+dd} / 2 = {x}."],
          ["|AC| = {a} + {c} = {=a+c} und |BD| = {b} + {dd} = {=b+dd}.", "Bei senkrechten Diagonalen ist die Fläche |AC| · |BD| / 2.", "{=a+c} · {=b+dd} / 2 = {x}."])),
    ],
  });

  // ---------- 2) Radyan ve derece ----------
  add({
    id: "mat-11-radyan-saat", topic: "mat-trigonometri", level: 2,
    ...K({ p: { min: 1, max: 7 }, q: { min: 2, max: 6 }, x: "30 * p / q", d1: "60 * p / q", d2: "180 * p / q", d3: "x + 5", d4: "15 * p / q" }, ["(30 * p) % q == 0", "gcd(p, q) == 1", "(15 * p) % q == 0", "x < 60"],
      T("Bir saatin yelkovanı 12'yi gösterirken harekete başlıyor (şekil). Yelkovan saat yönünde ({if:p == 1||{p}}π / {q}) radyanlık bir açı taradığında kaç dakika geçmiş olur?",
        "A clock's minute hand starts at 12 (figure). How many minutes have passed when it has swept an angle of ({if:p == 1||{p}}π / {q}) radians clockwise?",
        "Der Minutenzeiger einer Uhr startet bei 12 (Abbildung). Wie viele Minuten sind vergangen, wenn er im Uhrzeigersinn einen Winkel von ({if:p == 1||{p}}π / {q}) Radiant überstrichen hat?"),
      S(["Yelkovan 60 dakikada 2π radyan döner; 1 dakikada π/30 radyan.", "({if:p == 1||{p}}π / {q}) ÷ (π / 30) = 30 · {p} / {q}.", "{x} dakika."],
        ["The minute hand turns 2π radians in 60 minutes, π/30 per minute.", "({if:p == 1||{p}}π / {q}) ÷ (π / 30) = 30 · {p} / {q}.", "{x} minutes."],
        ["Der Minutenzeiger dreht sich in 60 Minuten um 2π, also π/30 pro Minute.", "({if:p == 1||{p}}π / {q}) ÷ (π / 30) = 30 · {p} / {q}.", "{x} Minuten."]), { unit: "dk" }),
    // Kurgular: yelkovanın taradığı radyandan süre, akrebin taradığı açıdan süre, yelkovan ucunun aldığı yol, dönme dolapta radyandan süre, radyanla verilen açının esas ölçüsü
    scenarios: [
      {},
      K({ k: { min: 1, max: 11 }, x: "k", d1: "2 * k", d2: "30 * k", d3: "k + 1", d4: "12 - k" }, ["d4 != x", "d1 != d4"],
        T("Bir saatin akrebi 12'yi gösterirken harekete başlıyor (şekil). Akrep saat yönünde ({if:k == 1||{k}}π / 6) radyan döndüğünde kaç saat geçmiş olur?",
          "A clock's hour hand starts at 12 (figure). How many hours have passed when it has turned ({if:k == 1||{k}}π / 6) radians clockwise?",
          "Der Stundenzeiger einer Uhr startet bei 12 (Abbildung). Wie viele Stunden sind vergangen, wenn er sich im Uhrzeigersinn um ({if:k == 1||{k}}π / 6) Radiant gedreht hat?"),
        S(["Akrep 12 saatte 2π radyan döner; 1 saatte π/6 radyan.", "({if:k == 1||{k}}π / 6) ÷ (π / 6) = {k}.", "{x} saat."],
          ["The hour hand turns 2π radians in 12 hours, π/6 per hour.", "({if:k == 1||{k}}π / 6) ÷ (π / 6) = {k}.", "{x} hours."],
          ["Der Stundenzeiger dreht sich in 12 Stunden um 2π, also π/6 pro Stunde.", "({if:k == 1||{k}}π / 6) ÷ (π / 6) = {k}.", "{x} Stunden."]), { unit: "saat" }),
      K({ L: { min: 4, max: 15 }, t: { min: 5, max: 55 }, x: "L * t / 10", d1: "L * t / 30", d2: "L * t", d3: "6 * t", d4: "x + L" }, ["(L * t) % 30 == 0", "d1 != d3"],
        T("Bir duvar saatinin yelkovanı {L} cm uzunluğundadır (şekil). Yelkovanın ucu {t} dakikada kaç cm yol alır? (π ≈ 3 alınız.)",
          "A wall clock's minute hand is {L} cm long (figure). How many cm does its tip travel in {t} minutes? (Use π ≈ 3.)",
          "Der Minutenzeiger einer Wanduhr ist {L} cm lang (Abbildung). Wie viele cm legt seine Spitze in {t} Minuten zurück? (π ≈ 3)"),
        S(["Yelkovan dakikada π/30 radyan döner; {t} dakikada {t}π/30 radyan.", "Yay uzunluğu = yarıçap · radyan = {L} · {t}π/30.", "π ≈ 3 ile {L} · {t} · 3 / 30 = {x} cm."],
          ["The minute hand turns π/30 radians per minute; in {t} minutes, {t}π/30 radians.", "Arc length = radius · radians = {L} · {t}π/30.", "With π ≈ 3: {L} · {t} · 3 / 30 = {x} cm."],
          ["Der Minutenzeiger dreht sich pro Minute um π/30; in {t} Minuten um {t}π/30.", "Bogenlänge = Radius · Radiant = {L} · {t}π/30.", "Mit π ≈ 3: {L} · {t} · 3 / 30 = {x} cm."]), { unit: "cm" }),
      K({ j: { min: 1, max: 5 }, T: "pick(j, 12, 18, 24, 30, 36)", m: { min: 1, max: 5 }, x: "T * m / 6", d1: "T * m / 3", d2: "T * m / 12", d3: "x + T", d4: "m * 6" }, ["(T * m) % 12 == 0", "d4 != x"],
        T("Bir dönme dolap bir tam turunu {T} dakikada sabit hızla tamamlıyor (şekil). Bir kabin başlangıçtan itibaren ({if:m == 1||{m}}π / 3) radyanlık açı taradığında kaç dakika geçmiş olur?",
          "A Ferris wheel completes one full turn in {T} minutes at constant speed (figure). How many minutes have passed when a cabin has swept ({if:m == 1||{m}}π / 3) radians?",
          "Ein Riesenrad dreht sich mit konstanter Geschwindigkeit in {T} Minuten einmal (Abbildung). Wie viele Minuten sind vergangen, wenn eine Gondel ({if:m == 1||{m}}π / 3) Radiant überstrichen hat?"),
        S(["Bir tur 2π radyan ve {T} dakika sürer.", "({if:m == 1||{m}}π / 3) / (2π) = {m} / 6 tur.", "{T} · {m} / 6 = {x} dakika."],
          ["One turn is 2π radians and takes {T} minutes.", "({if:m == 1||{m}}π / 3) / (2π) = {m} / 6 of a turn.", "{T} · {m} / 6 = {x} minutes."],
          ["Eine Runde sind 2π Radiant in {T} Minuten.", "({if:m == 1||{m}}π / 3) / (2π) = {m} / 6 Runde.", "{T} · {m} / 6 = {x} Minuten."]), { unit: "dk" }),
      K({ b: { min: 3, max: 6 }, n: { min: 1, max: 3 }, r: { min: 1, max: 11 }, a: "2 * n * b + r", x: "180 * r / b", d1: "180 * a / b", d2: "x + 180", d3: "360 - x", d4: "x + 90" }, ["r < 2 * b", "gcd(a, b) == 1", "(180 * r) % b == 0", "d2 < 360", "d3 != x", "d4 < 360"],
        T("{a}π / {b} radyanlık açının esas ölçüsü (0° ile 360° arasındaki karşılığı) kaç derecedir?",
          "What is the principal measure (the value between 0° and 360°) of an angle of {a}π / {b} radians?",
          "Wie groß ist das Hauptmaß (der Wert zwischen 0° und 360°) eines Winkels von {a}π / {b} Radiant?"),
        S(["{a}π / {b} = {=2*n}π + {r}π / {b}; {=2*n}π tam turlara karşılık gelir.", "Kalan {r}π / {b} radyan.", "{r} · 180° / {b} = {x}°."],
          ["{a}π / {b} = {=2*n}π + {r}π / {b}; {=2*n}π is whole turns.", "Remaining {r}π / {b} radians.", "{r} · 180° / {b} = {x}°."],
          ["{a}π / {b} = {=2*n}π + {r}π / {b}; {=2*n}π sind volle Umdrehungen.", "Rest {r}π / {b} Radiant.", "{r} · 180° / {b} = {x}°."]), { unit: "°" }),
    ],
  });

  // ---------- 3) Gerçek yaşamda bileşke ----------
  add({
    id: "mat-11-bileske-model", topic: "mat-fonksiyon", level: 2,
    ...K({ p: { min: 2, max: 6 }, q: { min: 1, max: 20 }, a: { min: 2, max: 15 }, x: "p * a - q", d1: "p * (a - q)", d2: "p * a + q", d3: "a - q", d4: "x + p" }, ["d1 > 0", "d3 > 0"],
      T("Bir sınav uygulamasında ham puan önce f(x) = {p}x kuralıyla ölçekleniyor, sonra g(x) = x − {q} kuralıyla ceza puanı düşülüyor (şekil). Ham puanı {a} olan öğrencinin son puanı (g∘f)({a}) kaçtır?",
        "In a quiz app, a raw score is first scaled by f(x) = {p}x, then a penalty is subtracted by g(x) = x − {q} (figure). What is the final score (g∘f)({a}) of a student with raw score {a}?",
        "In einer Quiz-App wird die Rohpunktzahl zuerst mit f(x) = {p}x skaliert, dann wird mit g(x) = x − {q} ein Abzug gemacht (Abbildung). Wie groß ist die Endpunktzahl (g∘f)({a}) bei Rohpunktzahl {a}?"),
      S(["Bileşkede önce sağdaki fonksiyon uygulanır: f({a}) = {=p*a}.", "Sonra g: g({=p*a}) = {=p*a} − {q}.", "(g∘f)({a}) = {x}."],
        ["In a composition the right-hand function acts first: f({a}) = {=p*a}.", "Then g: g({=p*a}) = {=p*a} − {q}.", "(g∘f)({a}) = {x}."],
        ["Bei der Verkettung wirkt zuerst die rechte Funktion: f({a}) = {=p*a}.", "Dann g: g({=p*a}) = {=p*a} − {q}.", "(g∘f)({a}) = {x}."])),
    // Kurgular: ölçekleme ve ceza puanı, sıranın önemi (kupon ve puan katlama), yarıçap ve alan, sıcaklık birimleri zinciri, bileşkenin değerinden girdiyi bulma
    scenarios: [
      {},
      K({ k: { min: 2, max: 4 }, dd: { min: 5, max: 40 }, a: { min: 60, max: 200 }, x: "dd * (k - 1)", d1: "dd * k", d2: "dd", d3: "k * a - dd", d4: "dd * (k + 1)" }, ["a > dd"],
        T("Bir mağazada {dd} TL'lik kupon f(x) = x − {dd} ile, puan katlama kampanyası ise g(x) = {k}x ile gösteriliyor; x TL tutarından kazanılan puan bu kurallarla hesaplanıyor (şekil). {a} TL'lik alışverişte (f∘g)({a}) ile (g∘f)({a}) arasındaki fark kaçtır?",
          "At a store a {dd} TL coupon is f(x) = x − {dd} and a points-multiplier campaign is g(x) = {k}x; points from an x TL purchase follow these rules (figure). For a {a} TL purchase, what is the difference between (f∘g)({a}) and (g∘f)({a})?",
          "In einem Geschäft entspricht ein {dd}-TL-Gutschein f(x) = x − {dd} und eine Punktevervielfachung g(x) = {k}x; Punkte aus einem Einkauf von x TL folgen diesen Regeln (Abbildung). Wie groß ist bei {a} TL der Unterschied zwischen (f∘g)({a}) und (g∘f)({a})?"),
        S(["(f∘g)({a}) = f({=k*a}) = {=k*a} − {dd} = {=k*a-dd}.", "(g∘f)({a}) = g({=a-dd}) = {k} · {=a-dd} = {=k*(a-dd)}.", "Fark {=k*a-dd} − {=k*(a-dd)} = {x}; bileşkede sıra önemlidir."],
          ["(f∘g)({a}) = f({=k*a}) = {=k*a} − {dd} = {=k*a-dd}.", "(g∘f)({a}) = g({=a-dd}) = {k} · {=a-dd} = {=k*(a-dd)}.", "Difference {=k*a-dd} − {=k*(a-dd)} = {x}; order matters in a composition."],
          ["(f∘g)({a}) = f({=k*a}) = {=k*a} − {dd} = {=k*a-dd}.", "(g∘f)({a}) = g({=a-dd}) = {k} · {=a-dd} = {=k*(a-dd)}.", "Unterschied {=k*a-dd} − {=k*(a-dd)} = {x}; die Reihenfolge zählt."])),
      K({ v: { min: 1, max: 5 }, t: { min: 1, max: 6 }, x: "3 * v * v * t * t", d1: "3 * v * t", d2: "v * v * t * t", d3: "6 * v * t", d4: "x + 3" }, [],
        T("Durgun suya atılan bir taşın oluşturduğu dalganın yarıçapı t saniye sonra r(t) = {v}t cm, yarıçapı r olan dairenin alanı A(r) = 3r² cm² alınıyor (π ≈ 3, şekil). (A∘r)({t}) kaçtır?",
          "A stone dropped in still water makes a ripple of radius r(t) = {v}t cm after t seconds; a circle of radius r has area A(r) = 3r² cm² (π ≈ 3, figure). What is (A∘r)({t})?",
          "Ein Stein im stillen Wasser erzeugt eine Welle mit Radius r(t) = {v}t cm nach t Sekunden; ein Kreis mit Radius r hat die Fläche A(r) = 3r² cm² (π ≈ 3, Abbildung). Wie groß ist (A∘r)({t})?"),
        S(["Önce r({t}) = {v} · {t} = {=v*t} cm.", "Sonra A({=v*t}) = 3 · {=v*t}².", "(A∘r)({t}) = {x} cm²."],
          ["First r({t}) = {v} · {t} = {=v*t} cm.", "Then A({=v*t}) = 3 · {=v*t}².", "(A∘r)({t}) = {x} cm²."],
          ["Zuerst r({t}) = {v} · {t} = {=v*t} cm.", "Dann A({=v*t}) = 3 · {=v*t}².", "(A∘r)({t}) = {x} cm²."]), { unit: "cm²" }),
      K({ j: { min: 0, max: 10 }, F: "9 * j + 32", x: "5 * j + 273", d1: "5 * j", d2: "F + 273", d3: "x + 5", d4: "x - 5" }, [],
        T("Fahrenheit sıcaklığı g(F) = (F − 32) / 1,8 ile Celsius'a, Celsius sıcaklığı da h(C) = C + 273 ile Kelvin'e çevriliyor (şekil). {F} °F sıcaklığın Kelvin karşılığı (h∘g)({F}) kaçtır?",
          "g(F) = (F − 32) / 1.8 converts Fahrenheit to Celsius and h(C) = C + 273 converts Celsius to Kelvin (figure). What is (h∘g)({F}), the Kelvin value of {F} °F?",
          "g(F) = (F − 32) / 1,8 rechnet Fahrenheit in Celsius um und h(C) = C + 273 Celsius in Kelvin (Abbildung). Wie groß ist (h∘g)({F}), der Kelvin-Wert von {F} °F?"),
        S(["g({F}) = ({F} − 32) / 1,8 = {=5*j} °C.", "h({=5*j}) = {=5*j} + 273.", "(h∘g)({F}) = {x} K."],
          ["g({F}) = ({F} − 32) / 1.8 = {=5*j} °C.", "h({=5*j}) = {=5*j} + 273.", "(h∘g)({F}) = {x} K."],
          ["g({F}) = ({F} − 32) / 1,8 = {=5*j} °C.", "h({=5*j}) = {=5*j} + 273.", "(h∘g)({F}) = {x} K."]), { unit: "K" }),
      K({ p: { min: 2, max: 6 }, q: { min: 1, max: 15 }, x: { min: 1, max: 20 }, c: "p * (x + q)", d1: "c / p", d2: "x + p", d3: "x + 1", d4: "c - q" }, ["d1 != x"],
        T("g(x) = x + {q} ve f(x) = {p}x fonksiyonları için (f∘g)(a) = {c} olduğu biliniyor (şekil). a kaçtır?",
          "For g(x) = x + {q} and f(x) = {p}x it is known that (f∘g)(a) = {c} (figure). What is a?",
          "Für g(x) = x + {q} und f(x) = {p}x ist (f∘g)(a) = {c} bekannt (Abbildung). Wie groß ist a?"),
        S(["(f∘g)(a) = f(a + {q}) = {p}(a + {q}).", "{p}(a + {q}) = {c} ⇒ a + {q} = {=c/p}.", "a = {x}."],
          ["(f∘g)(a) = f(a + {q}) = {p}(a + {q}).", "{p}(a + {q}) = {c} ⇒ a + {q} = {=c/p}.", "a = {x}."],
          ["(f∘g)(a) = f(a + {q}) = {p}(a + {q}).", "{p}(a + {q}) = {c} ⇒ a + {q} = {=c/p}.", "a = {x}."])),
    ],
  });
})();
