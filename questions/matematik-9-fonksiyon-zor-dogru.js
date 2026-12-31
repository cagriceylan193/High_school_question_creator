// MATEMATİK · 9. sınıf (Maarif MAT.9.3 doğrusal fonksiyonlar: grafik, eğim, kesişim, doğrusal modeller; problem
// bağlamları), zor düzey: iki doğru ve bir eksenin (ya da düşey bir doğrunun) sınırladığı üçgen ve dörtgen alanı;
// iki koşuldan doğrusal fonksiyonu bulma; doğrusal modelleri karşılaştırma (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-fonksiyon-zor-dogru.js kesişim noktalarını denklem
// sisteminden bulup alanı köşe koordinatlarından (shoelace) hesaplar ve fonksiyonu iki koşuldan yeniden kurar.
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
  const dz = (m, n) => { const a = m === 1 ? "x" : m === -1 ? "−x" : (m < 0 ? "−" + -m : m) + "x"; return n === 0 ? a : a + (n < 0 ? " − " + -n : " + " + n); };
  const sinir = (...v) => { const lo = Math.min(0, ...v), hi = Math.max(0, ...v), p = Math.max(1, Math.ceil((hi - lo) * 0.15)); return [lo - p, hi + p]; };
  const tabloG = (f, satirlar, w0 = 104) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), cw = (290 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 10 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  const SEKIL = {
    "mat-9-iki-dogru-alan": [
      (v, f) => { const [ya, yb] = sinir(v.h); return grafik(f, [[(x) => v.k1 * (x - v.a), v.a - 2, v.p + 1], [(x) => -v.k2 * (x - v.b), v.p - 1, v.b + 2]], { x: sinir(v.a, v.b), y: [ya, yb], nokta: [[v.p, v.h, "P"]], not: "f(x) = " + dz(v.k1, -v.k1 * v.a) + ", g(x) = " + dz(-v.k2, v.k2 * v.b) }); },
      (v, f) => grafik(f, [[(x) => v.m1 * x + v.n1, Math.min(0, v.p) - 1, Math.max(0, v.p) + 1], [(x) => v.m2 * x + v.n2, Math.min(0, v.p) - 1, Math.max(0, v.p) + 1]], { x: sinir(v.p), y: sinir(v.n1, v.n2, v.m1 * v.p + v.n1), nokta: [[v.p, v.m1 * v.p + v.n1, "P"]], not: "f(x) = " + dz(v.m1, v.n1) + ", g(x) = " + dz(v.m2, v.n2) }),
      (v, f) => grafik(f, [[(x) => v.m1 * x + v.n1, v.p - 1, v.c + 1], [(x) => v.m2 * x + v.n2, v.p - 1, v.c + 1]], { x: sinir(v.p, v.c), y: sinir(v.m1 * v.c + v.n1, v.m2 * v.c + v.n2, v.m1 * v.p + v.n1), isaret: [[v.c, "x = " + v.c]], nokta: [[v.p, v.m1 * v.p + v.n1, "P"]], not: "f(x) = " + dz(v.m1, v.n1) + ", g(x) = " + dz(v.m2, v.n2) }),
      (v, f) => grafik(f, [[(x) => v.m * x + v.A0, 0, v.p + 1], [(x) => -v.k * (x - v.b), v.p - 1, v.b + 1]], { x: sinir(v.b), y: sinir(v.q, v.A0), nokta: [[v.p, v.q, "P"]], not: "f(x) = " + dz(v.m, v.A0) + ", g(x) = " + dz(-v.k, v.k * v.b) }),
      (v, f) => grafik(f, [[(x) => v.k1 * (x - v.a), v.a - 1, v.a + 4]], { x: sinir(v.a, v.a + 6), y: sinir(v.k1 * 4), nokta: [[v.a, 0, "A"]], not: L(f, "f(x) = " + dz(v.k1, -v.k1 * v.a) + "; g'nin eğimi −" + v.k2, "f(x) = " + dz(v.k1, -v.k1 * v.a) + "; slope of g is −" + v.k2, "f(x) = " + dz(v.k1, -v.k1 * v.a) + "; Steigung von g ist −" + v.k2) }),
    ],
    "mat-9-iki-kosul-dogrusal": [
      (v, f) => kutu(f, ["f(" + v.a + ") + f(" + v.b + ") = " + v.S + " cm", "f(" + v.b + ") − f(" + v.a + ") = " + v.D + " cm"], { not: L(f, "f(hafta) = boy", "f(week) = height", "f(Woche) = Höhe") }),
      (v, f) => kutu(f, ["f(x + " + v.h + ") = f(x) + " + v.H, "f(" + v.a + ") = " + v.P], { not: L(f, "her x için", "for every x", "für alle x") }),
      (v, f) => kutu(f, ["f(0) = " + v.n, "f(f(0)) = " + v.Z], { not: L(f, "f doğrusal bir fonksiyon", "f is a linear function", "f ist eine lineare Funktion") }),
      (v, f) => kutu(f, ["f(" + dz(v.u, v.vv) + ") = " + dz(v.A, v.B)], { not: L(f, "her x için", "for every x", "für alle x") }),
      (v, f) => kutu(f, ["f(x) + g(x) = " + dz(v.m1 + v.m2, v.n1 + v.n2), "f(x) − g(x) = " + dz(v.m1 - v.m2, v.n1 - v.n2)], { not: L(f, "f ve g doğrusal", "f and g are linear", "f und g sind linear") }),
    ],
    "mat-9-model-karsilastirma": [
      (v, f) => grafik(f, [[(x) => v.a0 + v.a1 * x, 0, v.X + 3], [(x) => v.b0 + v.b1 * x, 0, v.X + 3]], { x: [-1, v.X + 4], y: [-v.b0 * 0.2, v.b0 + v.b1 * (v.X + 4)], nokta: [[0, v.a0, "A"], [0, v.b0, "B"]], not: L(f, "A: " + v.a0 + " + " + v.a1 + "x, B: " + v.b0 + " + " + v.b1 + "x (TL)", "A: " + v.a0 + " + " + v.a1 + "x, B: " + v.b0 + " + " + v.b1 + "x (TL)", "A: " + v.a0 + " + " + v.a1 + "x, B: " + v.b0 + " + " + v.b1 + "x (TL)") }),
      (v, f) => { const s = f.svg(310, 190); [[60, v.h1, "I"], [190, v.h2, "II"]].forEach(([x, hh, ad]) => { const H = 120, d = (hh / v.M) * H; s.add(f.rect(x, 40, 70, H, "thin"), f.rect(x, 40 + H - d, 70, d, "liq"), f.text(x + 35, 178, ad + ": " + hh + " cm", { size: 11 })); }); s.add(f.text(155, 26, L(f, "I dolar: +" + v.r1 + " cm/dk · II boşalır: −" + v.r2 + " cm/dk", "I fills: +" + v.r1 + " cm/min · II drains: −" + v.r2 + " cm/min", "I füllt: +" + v.r1 + " cm/min · II leert: −" + v.r2 + " cm/min"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 130); s.add(f.line(20, 70, 290, 70, "ln"), f.circle(50, 70, 6, "liq2"), f.circle(190, 70, 6, "liq"), f.text(50, 54, "A", { size: 11, cls: "b" }), f.text(190, 54, "B", { size: 11, cls: "b" }), f.line(50, 86, 190, 86, "thin"), f.line(50, 80, 50, 92, "thin"), f.line(190, 80, 190, 92, "thin"), f.text(120, 100, v.e + " m", { size: 11 }), f.arrow(200, 70, 240, 70), f.arrow(60, 60, 100, 60), f.text(155, 118, L(f, "A: " + v.va + " m/s, B: " + v.vb + " m/s", "A: " + v.va + " m/s, B: " + v.vb + " m/s", "A: " + v.va + " m/s, B: " + v.vb + " m/s"), { size: 11, cls: "mut" })); return s; },
      (v, f) => grafik(f, [[(x) => v.p0 + v.p1 * x, 0, 10], [(x) => v.q0 + v.q1 * x, 0, 10]], { x: [-1, 11], y: [-10, Math.max(v.p0 + 10 * v.p1, v.q0 + 10 * v.q1) + 10], nokta: [[0, v.p0, "(0, " + v.p0 + ")"], [5, v.p0 + 5 * v.p1, "(5, " + (v.p0 + 5 * v.p1) + ")"], [0, v.q0, "(0, " + v.q0 + ")"], [5, v.q0 + 5 * v.q1, "(5, " + (v.q0 + 5 * v.q1) + ")"]], not: L(f, "I. ve II. abonelik", "subscriptions I and II", "Abos I und II") }),
      (v, f) => tabloG(f, [[L(f, "Plan", "Plan", "Tarif"), L(f, "Sabit (TL)", "Fixed (TL)", "Fix (TL)"), L(f, "GB başına (TL)", "Per GB (TL)", "Pro GB (TL)")], ["A", String(v.A0), String(v.A1)], ["B", String(v.B0), String(v.B1)], ["C", String(v.C0), String(v.C1)]], 90),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) İki doğrunun sınırladığı alan ----------
  add({
    id: "mat-9-iki-dogru-alan", topic: "mat-fonksiyon", level: 3,
    ...K({ k1: { min: 1, max: 3 }, k2: { min: 1, max: 3 }, w: { min: 1, max: 3 }, a: { min: -3, max: 2 }, b: "a + (k1 + k2) * w", h: "k1 * k2 * w", p: "a + k2 * w", n1: "-k1 * a", nb: "k2 * b", x: "(b - a) * h / 2", d1: "(b - a) * h", d2: "(b - a + 1) * h / 2", d3: "h * h / 2", d4: "(b - a) * (b - a) / 2" }, ["((b - a) * h) % 2 == 0", "b <= 12", "h <= 18"],
      T("f(x) = {poly:0,k1,n1} ve g(x) = {poly:0,-k2,nb} doğrularının grafikleri x ekseniyle birlikte bir üçgen oluşturur (şekil). Bu üçgenin alanı kaç birim karedir?",
        "The graphs of the lines f(x) = {poly:0,k1,n1} and g(x) = {poly:0,-k2,nb} form a triangle together with the x-axis (figure). What is the area of this triangle in square units?",
        "Die Graphen der Geraden f(x) = {poly:0,k1,n1} und g(x) = {poly:0,-k2,nb} bilden zusammen mit der x-Achse ein Dreieck (Abbildung). Wie groß ist sein Flächeninhalt in Flächeneinheiten?"),
      S(["f, x eksenini x = {a} noktasında, g ise x = {b} noktasında keser; taban {=b-a} birimdir.", "f(x) = g(x) çözülünce kesişim noktası P({p}, {h}) bulunur; yükseklik {h} birimdir.", "Alan {=b-a} · {h} / 2 = {x} birim kare."],
        ["f meets the x-axis at x = {a} and g at x = {b}; the base is {=b-a} units.", "Solving f(x) = g(x) gives the intersection P({p}, {h}); the height is {h} units.", "Area {=b-a} · {h} / 2 = {x} square units."],
        ["f schneidet die x-Achse bei x = {a}, g bei x = {b}; die Grundseite ist {=b-a} Einheiten lang.", "Aus f(x) = g(x) folgt der Schnittpunkt P({p}, {h}); die Höhe ist {h} Einheiten.", "Fläche {=b-a} · {h} / 2 = {x} Flächeneinheiten."])),
    // Kurgular: iki doğru ve x ekseni, iki doğru ve y ekseni, iki doğru ve düşey doğru, iki doğru ve iki eksenle dörtgen, alandan ikinci doğrunun x eksenini kestiği nokta
    scenarios: [
      {},
      K({ m1: { min: 1, max: 3 }, m2: { min: -3, max: -1 }, p: { min: 1, max: 4 }, n1: { min: -3, max: 3 }, n2: "n1 + (m1 - m2) * p", x: "(n2 - n1) * p / 2", d1: "(n2 - n1) * p", d2: "(n2 - n1) / 2", d3: "p * p", d4: "(n2 - n1) * (p + 1) / 2" }, ["((m1 - m2) * p * p) % 2 == 0", "n2 <= 14"],
        T("f(x) = {poly:0,m1,n1} ve g(x) = {poly:0,m2,n2} doğruları ile y ekseninin sınırladığı üçgenin alanı kaç birim karedir (şekil)?",
          "What is the area, in square units, of the triangle bounded by the lines f(x) = {poly:0,m1,n1}, g(x) = {poly:0,m2,n2} and the y-axis (figure)?",
          "Wie groß ist der Flächeninhalt des Dreiecks, das von den Geraden f(x) = {poly:0,m1,n1}, g(x) = {poly:0,m2,n2} und der y-Achse begrenzt wird (Abbildung)?"),
        S(["Doğrular y eksenini (0, {n1}) ve (0, {n2}) noktalarında keser; taban {=n2-n1} birimdir.", "f(x) = g(x) için x = {p}; P noktasının y eksenine uzaklığı {p} birimdir.", "Alan {=n2-n1} · {p} / 2 = {x} birim kare."],
          ["The lines meet the y-axis at (0, {n1}) and (0, {n2}); the base is {=n2-n1} units.", "f(x) = g(x) gives x = {p}; P is {p} units from the y-axis.", "Area {=n2-n1} · {p} / 2 = {x} square units."],
          ["Die Geraden schneiden die y-Achse in (0, {n1}) und (0, {n2}); die Grundseite ist {=n2-n1} Einheiten lang.", "Aus f(x) = g(x) folgt x = {p}; P hat von der y-Achse den Abstand {p}.", "Fläche {=n2-n1} · {p} / 2 = {x} Flächeneinheiten."])),
      K({ m1: { min: 1, max: 3 }, m2: { min: -2, max: 0 }, p: { min: -2, max: 2 }, n1: { min: -2, max: 3 }, t: { min: 2, max: 5 }, n2: "n1 + (m1 - m2) * p", c: "p + t", x: "(m1 - m2) * t * t / 2", d1: "(m1 - m2) * t * t", d2: "(m1 - m2) * c * c / 2", d3: "(m1 - m2) * t", d4: "(m1 - m2) * t * t / 2 + t" }, ["((m1 - m2) * t * t) % 2 == 0", "c != t"],
        T("f(x) = {poly:0,m1,n1} ve g(x) = {poly:0,m2,n2} doğruları ile x = {c} doğrusunun sınırladığı üçgenin alanı kaç birim karedir (şekil)?",
          "What is the area, in square units, of the triangle bounded by the lines f(x) = {poly:0,m1,n1}, g(x) = {poly:0,m2,n2} and the line x = {c} (figure)?",
          "Wie groß ist der Flächeninhalt des Dreiecks, das von den Geraden f(x) = {poly:0,m1,n1}, g(x) = {poly:0,m2,n2} und der Geraden x = {c} begrenzt wird (Abbildung)?"),
        S(["f(x) = g(x) için x = {p}; P noktası x = {c} doğrusuna {t} birim uzaktır.", "x = {c} doğrusu üzerinde f({c}) − g({c}) = {=(m1-m2)*t} birimlik kenar oluşur.", "Alan {=(m1-m2)*t} · {t} / 2 = {x} birim kare."],
          ["f(x) = g(x) gives x = {p}; P is {t} units from the line x = {c}.", "On x = {c} the side f({c}) − g({c}) = {=(m1-m2)*t} units is formed.", "Area {=(m1-m2)*t} · {t} / 2 = {x} square units."],
          ["Aus f(x) = g(x) folgt x = {p}; P hat von x = {c} den Abstand {t}.", "Auf x = {c} entsteht die Seite f({c}) − g({c}) = {=(m1-m2)*t} Einheiten.", "Fläche {=(m1-m2)*t} · {t} / 2 = {x} Flächeneinheiten."])),
      K({ p: { min: 1, max: 4 }, m: { min: 1, max: 2 }, k: { min: 1, max: 3 }, w: { min: 1, max: 4 }, b: "p + w", q: "k * w", A0: "q - m * p", kb: "k * b", x: "(b * q + p * A0) / 2", d1: "(A0 + q) * b / 2", d2: "b * q / 2", d3: "b * q", d4: "(b * q + p * A0) / 2 + p" }, ["A0 > 0", "(b * q + p * A0) % 2 == 0"],
        T("f(x) = {poly:0,m,A0} ve g(x) = {poly:0,-k,kb} doğruları ile koordinat eksenlerinin birinci bölgede sınırladığı dörtgenin alanı kaç birim karedir (şekil)?",
          "What is the area, in square units, of the quadrilateral in the first quadrant bounded by the lines f(x) = {poly:0,m,A0}, g(x) = {poly:0,-k,kb} and the coordinate axes (figure)?",
          "Wie groß ist der Flächeninhalt des Vierecks im ersten Quadranten, das von den Geraden f(x) = {poly:0,m,A0}, g(x) = {poly:0,-k,kb} und den Koordinatenachsen begrenzt wird (Abbildung)?"),
        S(["Köşeler O(0, 0), ({b}, 0), P({p}, {q}) ve (0, {A0}) noktalarıdır.", "OP doğru parçası dörtgeni iki üçgene ayırır: {b} · {q} / 2 ve {A0} · {p} / 2.", "Alan {=b*q/2} + {=A0*p/2} = {x} birim kare."],
          ["The vertices are O(0, 0), ({b}, 0), P({p}, {q}) and (0, {A0}).", "The segment OP splits it into two triangles: {b} · {q} / 2 and {A0} · {p} / 2.", "Area {=b*q/2} + {=A0*p/2} = {x} square units."],
          ["Die Ecken sind O(0, 0), ({b}, 0), P({p}, {q}) und (0, {A0}).", "Die Strecke OP teilt es in zwei Dreiecke: {b} · {q} / 2 und {A0} · {p} / 2.", "Fläche {=b*q/2} + {=A0*p/2} = {x} Flächeneinheiten."])),
      K({ k1: { min: 1, max: 3 }, k2: { min: 1, max: 3 }, w: { min: 1, max: 3 }, a: { min: -3, max: 2 }, b: "a + (k1 + k2) * w", h: "k1 * k2 * w", n1: "-k1 * a", Ar: "(b - a) * h / 2", x: "b", d1: "b - a", d2: "h", d3: "b + 1", d4: "2 * b - a" }, ["((b - a) * h) % 2 == 0", "b <= 12", "b > 0", "d1 != x"],
        T("f(x) = {poly:0,k1,n1} doğrusu x eksenini A noktasında keser. Eğimi −{k2} olan bir g doğrusu x eksenini A'nın sağındaki bir noktada keser ve f, g ile x ekseni alanı {Ar} birim kare olan bir üçgen oluşturur (şekil). g doğrusunun x eksenini kestiği noktanın apsisi kaçtır?",
          "The line f(x) = {poly:0,k1,n1} meets the x-axis at A. A line g with slope −{k2} meets the x-axis to the right of A, and f, g and the x-axis form a triangle of area {Ar} square units (figure). What is the x-coordinate of the point where g meets the x-axis?",
          "Die Gerade f(x) = {poly:0,k1,n1} schneidet die x-Achse in A. Eine Gerade g mit der Steigung −{k2} schneidet die x-Achse rechts von A, und f, g und die x-Achse bilden ein Dreieck mit dem Flächeninhalt {Ar} (Abbildung). Welche x-Koordinate hat der Schnittpunkt von g mit der x-Achse?"),
        S(["A({a}, 0); taban t birim olsun. Üçgenin yüksekliği t · {k1} · {k2} / {=k1+k2} olur.", "Alan t² · {=k1*k2} / (2 · {=k1+k2}) = {Ar} eşitliğinden t = {=b-a} bulunur.", "Apsis {a} + {=b-a} = {x}."],
          ["A({a}, 0); let the base be t units. The height is t · {k1} · {k2} / {=k1+k2}.", "From t² · {=k1*k2} / (2 · {=k1+k2}) = {Ar} we get t = {=b-a}.", "The x-coordinate is {a} + {=b-a} = {x}."],
          ["A({a}, 0); die Grundseite sei t. Die Höhe ist t · {k1} · {k2} / {=k1+k2}.", "Aus t² · {=k1*k2} / (2 · {=k1+k2}) = {Ar} folgt t = {=b-a}.", "Die x-Koordinate ist {a} + {=b-a} = {x}."])),
    ],
  });

  // ---------- 2) İki koşuldan doğrusal fonksiyon ----------
  add({
    id: "mat-9-iki-kosul-dogrusal", topic: "mat-fonksiyon", level: 3,
    ...K({ m: { min: 1, max: 5 }, n: { min: 2, max: 9 }, a: { min: 1, max: 4 }, jd: { min: 1, max: 4 }, c: { min: 9, max: 14 }, b: "a + jd", S: "2 * n + m * (a + b)", D: "m * (b - a)", x: "m * c + n", d1: "(S + D) / 2 + (c - b)", d2: "m * c", d3: "m * c - n", d4: "(S + D) / 2" }, ["m != 0", "c != b", "S % 2 == 0"],
      T("Bir fidanın boyu (cm), dikildikten sonra geçen hafta sayısının doğrusal bir f fonksiyonudur. {a}. ve {b}. haftalardaki boylarının toplamı {S} cm, bu iki boy arasındaki fark ise {D} cm'dir (şekil). Fidanın {c}. haftadaki boyu kaç cm olur?",
        "A sapling's height (cm) is a linear function f of the number of weeks since planting. The heights in weeks {a} and {b} add up to {S} cm and differ by {D} cm (figure). What will the height be in week {c}?",
        "Die Höhe eines Setzlings (cm) ist eine lineare Funktion f der Wochen seit dem Pflanzen. Die Höhen in Woche {a} und Woche {b} ergeben zusammen {S} cm und unterscheiden sich um {D} cm (Abbildung). Wie hoch ist der Setzling in Woche {c}?"),
      S(["Eşitlikler toplanınca 2 · f({b}) = {=S+D}, yani f({b}) = {=(S+D)/2}; çıkarılınca f({a}) = {=(S-D)/2}.", "Eğim {D} / {=b-a} = {m}.", "f({c}) = {=(S+D)/2} + {=c-b} · ({m}) = {x}."],
        ["Adding gives 2 · f({b}) = {=S+D}, so f({b}) = {=(S+D)/2}; subtracting gives f({a}) = {=(S-D)/2}.", "Slope {D} / {=b-a} = {m}.", "f({c}) = {=(S+D)/2} + {=c-b} · ({m}) = {x}."],
        ["Addieren ergibt 2 · f({b}) = {=S+D}, also f({b}) = {=(S+D)/2}; Subtrahieren ergibt f({a}) = {=(S-D)/2}.", "Steigung {D} / {=b-a} = {m}.", "f({c}) = {=(S+D)/2} + {=c-b} · ({m}) = {x}."])),
    // Kurgular: toplam ve farktan, adım başına artıştan, f(f(0)) değerinden, iç içe doğrusal ifadeden, f+g ve f−g bilinen iki fonksiyondan
    scenarios: [
      {},
      K({ m: { min: -3, max: 4 }, h: { min: 2, max: 4 }, n: { min: -5, max: 8 }, a: { min: 1, max: 4 }, c: { min: 6, max: 12 }, H: "m * h", P: "m * a + n", x: "m * c + n", d1: "P + H * (c - a)", d2: "P + (c - a)", d3: "m * c", d4: "P + H" }, ["m != 0", "m != 1"],
        T("Doğrusal bir f fonksiyonu için her x gerçek sayısında f(x + {h}) = f(x) + {H} eşitliği sağlanıyor ve f({a}) = {P} olduğu biliniyor (şekil). f({c}) kaçtır?",
          "For a linear function f, f(x + {h}) = f(x) + {H} holds for every real x, and f({a}) = {P} (figure). What is f({c})?",
          "Für eine lineare Funktion f gilt f(x + {h}) = f(x) + {H} für alle reellen x, und es ist f({a}) = {P} (Abbildung). Wie groß ist f({c})?"),
        S(["x değeri {h} arttığında f değeri {H} değişir; eğim {H} / {h} = {m}.", "f({c}) = f({a}) + ({c} − {a}) · ({m}).", "f({c}) = {P} + {=(c-a)*m} = {x}."],
          ["When x increases by {h}, f changes by {H}; the slope is {H} / {h} = {m}.", "f({c}) = f({a}) + ({c} − {a}) · ({m}).", "f({c}) = {P} + {=(c-a)*m} = {x}."],
          ["Steigt x um {h}, ändert sich f um {H}; die Steigung ist {H} / {h} = {m}.", "f({c}) = f({a}) + ({c} − {a}) · ({m}).", "f({c}) = {P} + {=(c-a)*m} = {x}."])),
      K({ m: { min: -3, max: 4 }, n: { min: -4, max: 5 }, c: { min: 2, max: 6 }, Z: "m * n + n", x: "m * c + n", d1: "Z + c", d2: "m * c", d3: "m * c - n", d4: "(m + 1) * c" }, ["m != 0", "n != 0", "m != -1"],
        T("Doğrusal bir f fonksiyonunda f(0) = {n} ve f(f(0)) = {Z} olduğuna göre f({c}) kaçtır (şekil)?",
          "For a linear function f, f(0) = {n} and f(f(0)) = {Z}. What is f({c}) (figure)?",
          "Für eine lineare Funktion f gilt f(0) = {n} und f(f(0)) = {Z}. Wie groß ist f({c}) (Abbildung)?"),
        S(["f(0) = {n} olduğundan f(x) = a · x + {n} yazılır.", "f(f(0)) = f({n}) = a · {n} + {n} = {Z}, buradan a = {m}.", "f({c}) = {m} · {c} + {n} = {x}."],
          ["Since f(0) = {n}, write f(x) = a · x + {n}.", "f(f(0)) = f({n}) = a · {n} + {n} = {Z}, so a = {m}.", "f({c}) = {m} · {c} + {n} = {x}."],
          ["Wegen f(0) = {n} schreibt man f(x) = a · x + {n}.", "f(f(0)) = f({n}) = a · {n} + {n} = {Z}, also a = {m}.", "f({c}) = {m} · {c} + {n} = {x}."])),
      K({ u: { min: 2, max: 3 }, vv: { min: -3, max: 3 }, m: { min: -3, max: 4 }, n: { min: -5, max: 6 }, c: { min: 4, max: 12 }, A: "m * u", B: "m * vv + n", s0: "(c - vv) / u", x: "m * c + n", d1: "A * c + B", d2: "m * c", d3: "A * (c + vv) / u + B", d4: "A * s0" }, ["m != 0", "(c - vv) % u == 0", "vv != 0"],
        T("Her x gerçek sayısı için f({poly:0,u,vv}) = {poly:0,A,B} eşitliğini sağlayan f fonksiyonu veriliyor (şekil). f({c}) kaçtır?",
          "A function f satisfies f({poly:0,u,vv}) = {poly:0,A,B} for every real x (figure). What is f({c})?",
          "Eine Funktion f erfüllt f({poly:0,u,vv}) = {poly:0,A,B} für alle reellen x (Abbildung). Wie groß ist f({c})?"),
        S(["f({c}) için içteki ifadeyi {c} yapan x aranır: {poly:0,u,vv} = {c}.", "Buradan x = {s0}.", "f({c}) = {A} · {s0} + {B} = {x}."],
          ["For f({c}), find the x that makes the inner expression {c}: {poly:0,u,vv} = {c}.", "So x = {s0}.", "f({c}) = {A} · {s0} + {B} = {x}."],
          ["Für f({c}) sucht man das x, für das der innere Term {c} ist: {poly:0,u,vv} = {c}.", "Also x = {s0}.", "f({c}) = {A} · {s0} + {B} = {x}."])),
      K({ m1: { min: -3, max: 4 }, m2: { min: -3, max: 4 }, n1: { min: -5, max: 6 }, n2: { min: -5, max: 6 }, c: { min: 2, max: 7 }, x: "m1 * c + n1", d1: "m2 * c + n2", d2: "(m1 + m2) * c + n1 + n2", d3: "2 * x", d4: "(m1 - m2) * c + n1 - n2" }, ["m1 + m2 != 0", "m1 != m2", "m1 != 0"],
        T("f ve g doğrusal fonksiyonlardır. f(x) + g(x) = {poly:0,m1+m2,n1+n2} ve f(x) − g(x) = {poly:0,m1-m2,n1-n2} olduğuna göre f({c}) kaçtır (şekil)?",
          "f and g are linear functions with f(x) + g(x) = {poly:0,m1+m2,n1+n2} and f(x) − g(x) = {poly:0,m1-m2,n1-n2}. What is f({c}) (figure)?",
          "f und g sind lineare Funktionen mit f(x) + g(x) = {poly:0,m1+m2,n1+n2} und f(x) − g(x) = {poly:0,m1-m2,n1-n2}. Wie groß ist f({c}) (Abbildung)?"),
        S(["Eşitlikler taraf tarafa toplanınca 2 · f(x) = {poly:0,2*m1,2*n1}.", "f(x) = {poly:0,m1,n1}.", "f({c}) = {x}."],
          ["Adding the equations gives 2 · f(x) = {poly:0,2*m1,2*n1}.", "f(x) = {poly:0,m1,n1}.", "f({c}) = {x}."],
          ["Addiert man die Gleichungen, folgt 2 · f(x) = {poly:0,2*m1,2*n1}.", "f(x) = {poly:0,m1,n1}.", "f({c}) = {x}."])),
    ],
  });

  // ---------- 3) Doğrusal modelleri karşılaştırma ----------
  add({
    id: "mat-9-model-karsilastirma", topic: "mat-fonksiyon", level: 3,
    ...K({ jb: { min: 2, max: 6 }, ja: { min: 2, max: 8 }, a1: { min: 2, max: 6 }, jd: { min: 1, max: 4 }, b0: "10 * jb", a0: "b0 + 10 * ja", b1: "a1 + jd", X: "(a0 - b0) / (b1 - a1)", x: "floor(X) + 1", d1: "floor(X)", d2: "floor(X) + 2", d3: "round((a0 + b0) / (a1 + b1))", d4: "a0 - b0" }, ["d3 != x", "d3 != d1", "d3 != d2"],
      T("Bir spor salonunun A tarifesinde aylık sabit ücret {a0} TL ve her saat için {a1} TL, B tarifesinde aylık sabit ücret {b0} TL ve her saat için {b1} TL ödenmektedir (şekil). Bir ayda en az kaç saat kullanılırsa A tarifesi B tarifesinden ucuz olur?",
        "At a gym, plan A costs a monthly fee of {a0} TL plus {a1} TL per hour, and plan B costs {b0} TL plus {b1} TL per hour (figure). What is the least number of hours in a month for which plan A is cheaper than plan B?",
        "In einem Fitnessstudio kostet Tarif A monatlich {a0} TL plus {a1} TL pro Stunde, Tarif B {b0} TL plus {b1} TL pro Stunde (Abbildung). Ab wie vielen Stunden im Monat ist Tarif A günstiger als Tarif B?"),
      S(["A ucuz olmalı: {a0} + {a1} · x < {b0} + {b1} · x.", "{=a0-b0} < {=b1-a1} · x, yani x > {=X:k}.", "Bu koşulu sağlayan en küçük tam sayı {x} saattir."],
        ["A must be cheaper: {a0} + {a1} · x < {b0} + {b1} · x.", "{=a0-b0} < {=b1-a1} · x, so x > {=X:k}.", "The least whole number satisfying this is {x} hours."],
        ["A muss günstiger sein: {a0} + {a1} · x < {b0} + {b1} · x.", "{=a0-b0} < {=b1-a1} · x, also x > {=X:k}.", "Die kleinste ganze Zahl, die das erfüllt, ist {x} Stunden."])),
    // Kurgular: tarifenin ucuzladığı en küçük kullanım, dolan ve boşalan depoda eşit yükseklik, önde başlayana yetişme, grafikten iki aboneliğin farkı, üç tarifeden en ucuzu
    scenarios: [
      {},
      K({ h1: { min: 10, max: 40 }, r1: { min: 2, max: 5 }, r2: { min: 1, max: 4 }, t: { min: 2, max: 8 }, h2: "h1 + (r1 + r2) * t", M: "h2 + 10", x: "h1 + r1 * t", d1: "t", d2: "(h1 + h2) / 2", d3: "h2 - t", d4: "h1 + r2 * t" }, ["r1 != r2"],
        T("I. depodaki su yüksekliği {h1} cm'dir ve her dakika {r1} cm artmaktadır; II. depodaki su yüksekliği {h2} cm'dir ve her dakika {r2} cm azalmaktadır (şekil). İki depodaki su yükseklikleri eşit olduğu anda bu yükseklik kaç cm olur?",
          "The water in tank I is {h1} cm deep and rises by {r1} cm every minute; the water in tank II is {h2} cm deep and falls by {r2} cm every minute (figure). When the two depths are equal, what is that depth in cm?",
          "Das Wasser in Tank I steht {h1} cm hoch und steigt jede Minute um {r1} cm; in Tank II steht es {h2} cm hoch und sinkt jede Minute um {r2} cm (Abbildung). Wie hoch steht das Wasser in cm, wenn beide Höhen gleich sind?"),
        S(["Dakika sayısı a olsun: {h1} + {r1} · a = {h2} − {r2} · a.", "a = {=h2-h1} / {=r1+r2} = {t} dakika.", "Yükseklik {h1} + {r1} · {t} = {x} cm."],
          ["Let a be the number of minutes: {h1} + {r1} · a = {h2} − {r2} · a.", "a = {=h2-h1} / {=r1+r2} = {t} minutes.", "Depth {h1} + {r1} · {t} = {x} cm."],
          ["Sei a die Anzahl der Minuten: {h1} + {r1} · a = {h2} − {r2} · a.", "a = {=h2-h1} / {=r1+r2} = {t} Minuten.", "Höhe {h1} + {r1} · {t} = {x} cm."])),
      K({ t: { min: 4, max: 20 }, vb: { min: 2, max: 5 }, dv: { min: 1, max: 3 }, va: "vb + dv", e: "dv * t", x: "va * t", d1: "t", d2: "vb * t", d3: "e", d4: "va * t + e" }, ["e <= 120", "d3 != d1"],
        T("Düz bir yolda B koşucusu A koşucusunun {e} m önündedir. İkisi aynı anda aynı yöne koşmaya başlıyor; A her saniye {va} m, B her saniye {vb} m koşuyor (şekil). A, B'ye yetiştiği anda A kaç metre koşmuş olur?",
          "On a straight path runner B is {e} m ahead of runner A. They start running in the same direction at the same moment; A runs {va} m every second and B {vb} m (figure). When A catches up with B, how many metres has A run?",
          "Auf einem geraden Weg ist Läufer B {e} m vor Läufer A. Beide laufen gleichzeitig in dieselbe Richtung los; A läuft jede Sekunde {va} m, B {vb} m (Abbildung). Wie viele Meter ist A gelaufen, wenn A B einholt?"),
        S(["Saniye sayısı a olsun: A'nın konumu {va} · a, B'nin konumu {e} + {vb} · a.", "Eşitlikten a = {e} / {dv} = {t} saniye.", "A'nın aldığı yol {va} · {t} = {x} m."],
          ["Let a be the number of seconds: A is at {va} · a, B at {e} + {vb} · a.", "Equating gives a = {e} / {dv} = {t} seconds.", "A runs {va} · {t} = {x} m."],
          ["Sei a die Anzahl der Sekunden: A ist bei {va} · a, B bei {e} + {vb} · a.", "Gleichsetzen ergibt a = {e} / {dv} = {t} Sekunden.", "A läuft {va} · {t} = {x} m."])),
      K({ jp: { min: 3, max: 8 }, p1: { min: 2, max: 6 }, j: { min: 2, max: 4 }, jj: { min: 1, max: 4 }, c: { min: 6, max: 10 }, p0: "10 * jp", q0: "p0 - 10 * j", q1: "p1 + jj", x: "abs(p0 + p1 * c - q0 - q1 * c)", d1: "abs(p0 - q0)", d2: "abs(p1 - q1) * c", d3: "abs(p0 + 5 * p1 - q0 - 5 * q1)", d4: "x + 10" }, ["x != 0", "q0 >= 0", "d3 != x"],
        T("Grafikte iki aboneliğin aylık ücretinin (TL), kullanılan gün sayısına göre doğrusal olarak değiştiği gösterilmiştir (şekil). {c} gün kullanımda iki aboneliğin ücretleri arasında kaç TL fark olur?",
          "The graph shows how the monthly price (TL) of two subscriptions changes linearly with the number of days used (figure). For {c} days of use, by how many TL do the two prices differ?",
          "Das Diagramm zeigt, wie sich der Monatspreis (TL) zweier Abos linear mit der Zahl der Nutzungstage ändert (Abbildung). Um wie viele TL unterscheiden sich die beiden Preise bei {c} Nutzungstagen?"),
        S(["I. abonelik: 5 günde {=5*p1} TL artış, günlük {p1} TL; ücret {p0} + {p1} · gün.", "II. abonelik: günlük {q1} TL; ücret {q0} + {q1} · gün.", "{c} günde {=p0+p1*c} ve {=q0+q1*c} TL; fark {x} TL."],
          ["Subscription I rises {=5*p1} TL in 5 days, {p1} TL a day; price {p0} + {p1} · days.", "Subscription II: {q1} TL a day; price {q0} + {q1} · days.", "For {c} days: {=p0+p1*c} and {=q0+q1*c} TL; difference {x} TL."],
          ["Abo I steigt in 5 Tagen um {=5*p1} TL, also {p1} TL pro Tag; Preis {p0} + {p1} · Tage.", "Abo II: {q1} TL pro Tag; Preis {q0} + {q1} · Tage.", "Bei {c} Tagen: {=p0+p1*c} und {=q0+q1*c} TL; Unterschied {x} TL."])),
      K({ ja: { min: 0, max: 4 }, A1: { min: 8, max: 12 }, jb: { min: 0, max: 4 }, B1: { min: 4, max: 7 }, jc: { min: 0, max: 4 }, C1: { min: 1, max: 3 }, c: { min: 5, max: 20 }, A0: "5 * ja", B0: "40 + 5 * jb", C0: "80 + 5 * jc", cA: "A0 + A1 * c", cB: "B0 + B1 * c", cC: "C0 + C1 * c", x: "min(cA, cB, cC)", d1: "max(cA, cB, cC)", d2: "cA + cB + cC - max(cA, cB, cC) - min(cA, cB, cC)", d3: "min(A1, B1, C1) * c", d4: "min(A0, B0, C0) + min(A1, B1, C1) * c" }, ["cA != cB", "cB != cC", "cA != cC"],
        T("Bir internet şirketinin üç tarifesinde aylık ücret, sabit ücret ile kullanılan her GB için ödenen ücretin toplamıdır (şekil). Ayda {c} GB kullanan biri en ucuz tarifeyi seçerse kaç TL öder?",
          "In an internet provider's three plans, the monthly price is a fixed fee plus a charge for each GB used (figure). Someone using {c} GB a month chooses the cheapest plan. How many TL do they pay?",
          "Bei drei Tarifen eines Internetanbieters setzt sich der Monatspreis aus einer Grundgebühr und einem Betrag pro GB zusammen (Abbildung). Jemand nutzt {c} GB im Monat und wählt den günstigsten Tarif. Wie viele TL zahlt die Person?"),
        S(["A: {A0} + {A1} · {c} = {cA} TL; B: {B0} + {B1} · {c} = {cB} TL.", "C: {C0} + {C1} · {c} = {cC} TL.", "En küçüğü {x} TL."],
          ["A: {A0} + {A1} · {c} = {cA} TL; B: {B0} + {B1} · {c} = {cB} TL.", "C: {C0} + {C1} · {c} = {cC} TL.", "The smallest is {x} TL."],
          ["A: {A0} + {A1} · {c} = {cA} TL; B: {B0} + {B1} · {c} = {cB} TL.", "C: {C0} + {C1} · {c} = {cC} TL.", "Der kleinste Wert ist {x} TL."])),
    ],
  });
})();
