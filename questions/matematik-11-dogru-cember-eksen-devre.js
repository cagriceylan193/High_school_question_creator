// MATEMATİK · 11. sınıf (Maarif MAT.11 Analitik Geometri ve Olasılık): doğru ile çemberin konumu (uzaklık, teğet, kiriş);
// doğrunun eksenlerle oluşturduğu üçgen; seri ve paralel bağlı parçalardan oluşan sistemlerin çalışma olasılığı (şekilli)
// (#286). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-dogru-cember-eksen-devre.js doğru ve çemberi sayısal olarak kesiştirip ölçerek, sistemi her
// parçanın çalışıp çalışmadığını tek tek sayarak bağımsız olarak hesaplar.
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
  // koordinat düzlemi: dünya penceresi, eşit ölçek
  const duzlem = (f, x0, x1, y0, y1, o = {}) => {
    const s = f.svg(320, 230), sc = Math.min(270 / (x1 - x0), 190 / (y1 - y0)), ox = 25 - x0 * sc, oy = 210 + y0 * sc, P = (x, y) => [ox + x * sc, oy - y * sc];
    const [ax0] = P(Math.min(x0, 0), 0), [ax1] = P(x1, 0), [, ay0] = P(0, Math.min(y0, 0)), [, ay1] = P(0, y1); // eksenler O noktasında kesişir
    s.add(f.arrow(ax0, oy, ax1 + 6, oy, "thin"), f.arrow(ox, ay0, ox, ay1 - 6, "thin"), f.text(ax1 + 4, oy + 14, "x", { size: 11 }), f.text(ox - 10, ay1 - 4, "y", { size: 11 }), f.text(ox - 8, oy + 12, "O", { size: 10, halo: true }));
    // ax + by = c doğrusunu pencereye kırparak çiz
    const dogru = (a, b, c, cls, et) => {
      const pts = [];
      if (b !== 0) [x0, x1].forEach((x) => { const y = (c - a * x) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) pts.push([x, y]); });
      if (a !== 0) [y0, y1].forEach((y) => { const x = (c - b * y) / a; if (x >= x0 - 1e-9 && x <= x1 + 1e-9) pts.push([x, y]); });
      if (pts.length < 2) return;
      const [p, q] = [P(...pts[0]), P(...pts[1])];
      s.add(f.line(p[0], p[1], q[0], q[1], cls || "acc"));
      if (et) { const t = p[1] < q[1] ? p : q; s.add(f.text(t[0] + (t[0] > 240 ? -6 : 6), t[1] + 14, et, { size: 11, cls: "b", halo: true, a: t[0] > 240 ? "end" : "start" })); }
    };
    return { s, P, sc, dogru, x0, x1, y0, y1 };
  };
  const dikAyak = (a, b, c, X, Y) => { const t = (c - a * X - b * Y) / (a * a + b * b); return [X + a * t, Y + b * t]; };
  // devre: A, B, C kutuları; yapı türüne göre bağlantı
  const kutu = (f, s, x, y, ad, p) => s.add(f.rect(x - 34, y - 20, 68, 40, "liq", 5), f.rect(x - 34, y - 20, 68, 40, "ln", 5), f.text(x, y - 5, ad, { size: 11, cls: "b" }), f.text(x, y + 10, p, { size: 10 }));
  const devre = (f, tur, v, o = {}) => {
    const s = f.svg(320, 170), PCT = (p) => L(f, "%" + p, p + "%", p + " %"), uc = (x, y) => s.add(f.circle(x, y, 5, "obj"));
    const W = (pts) => s.add(f.polyline(pts, "ln"));
    // yatay tel: kutuların içinden geçmez
    const H = (y, x1, x2, kutular) => { let x = x1; kutular.slice().sort((p, q) => p - q).forEach((c) => { W([[x, y], [c - 34, y]]); x = c + 34; }); W([[x, y], [x2, y]]); };
    if (tur === "seri") { H(80, 20, 300, [110, 210]); kutu(f, s, 110, 80, "A", PCT(v.pA)); kutu(f, s, 210, 80, "B", PCT(v.pB)); }
    else if (tur === "seri3") { H(80, 16, 304, [80, 160, 240]); kutu(f, s, 80, 80, "A", PCT(v.pA)); kutu(f, s, 160, 80, "B", PCT(v.pB)); kutu(f, s, 240, 80, "C", PCT(v.pC)); }
    else if (tur === "paralel") { W([[20, 80], [70, 80]]); W([[250, 80], [300, 80]]); W([[70, 45], [70, 115]]); W([[250, 45], [250, 115]]); H(45, 70, 250, [160]); H(115, 70, 250, [160]); kutu(f, s, 160, 45, "A", PCT(v.pA)); kutu(f, s, 160, 115, "B", PCT(v.pB)); }
    else { W([[16, 80], [50, 80]]); W([[270, 80], [304, 80]]); W([[50, 45], [50, 115]]); W([[270, 45], [270, 115]]); H(45, 50, 270, [115, 205]); H(115, 50, 270, [160]); kutu(f, s, 115, 45, "A", PCT(v.pA)); kutu(f, s, 205, 45, "B", PCT(v.pB)); kutu(f, s, 160, 115, "C", PCT(v.pC)); }
    uc(16, 80); uc(304, 80);
    if (o.ust) s.add(f.text(160, 14, o.ust, { size: 11, cls: "b" }));
    if (o.alt) s.add(f.text(160, 160, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-11-dogru-cember-konum": [
      (v, f) => { const D = duzlem(f, -1, 12, -1, 9), M = D.P(v.a, v.b), H = dikAyak(3, 4, v.k, v.a, v.b), Hp = D.P(...H); D.dogru(3, 4, v.k, "acc", "3x + 4y = " + v.k); D.s.add(f.line(M[0], M[1], Hp[0], Hp[1], "dash"), f.circle(M[0], M[1], 3.5, "obj"), f.text(M[0] - 8, M[1] - 8, "M", { size: 11, cls: "b", halo: true }), f.text((M[0] + Hp[0]) / 2 + 8, (M[1] + Hp[1]) / 2, "?", { size: 13, cls: "b", halo: true })); return D.s; },
      (v, f) => { const D = duzlem(f, -2, 16, -2, 12), M = D.P(v.a, v.b); D.s.add(f.circle(M[0], M[1], v.r * D.sc, "ln"), f.circle(M[0], M[1], 3, "obj"), f.text(M[0] - 8, M[1] - 8, "M", { size: 11, cls: "b", halo: true })); D.dogru(3, 4, 3 * v.a + 4 * v.b + 5 * v.r, "acc", "3x + 4y = k"); D.dogru(3, 4, 3 * v.a + 4 * v.b - 5 * v.r, "acc"); return D.s; },
      (v, f) => { const D = duzlem(f, v.a - 6 * v.s, v.a + 6 * v.s, v.b - 6 * v.s, v.b + 6 * v.s), M = D.P(v.a, v.b); D.s.add(f.circle(M[0], M[1], v.r * D.sc, "ln"), f.circle(M[0], M[1], 3, "obj"), f.text(M[0] - 8, M[1] - 8, "M", { size: 11, cls: "b", halo: true })); D.dogru(3, 4, v.k, "acc", "3x + 4y = " + v.k); const H = D.P(...dikAyak(3, 4, v.k, v.a, v.b)); D.s.add(f.line(M[0], M[1], H[0], H[1], "dash")); return D.s; },
      (v, f) => { const D = duzlem(f, -2, v.a + 6 * v.s, -2 * v.s, 10 * v.s), M = D.P(v.a, v.b); D.s.add(f.circle(M[0], M[1], v.r * D.sc, "ln"), f.circle(M[0], M[1], 3, "obj"), f.text(M[0] + 8, M[1] - 8, "M", { size: 11, cls: "b", halo: true })); const A = D.P(v.a - 3 * v.s, 0), B = D.P(v.a + 3 * v.s, 0); D.s.add(f.line(A[0], A[1], B[0], B[1], "acc thick"), f.text((A[0] + B[0]) / 2, A[1] + 16, "?", { size: 13, cls: "b", halo: true })); return D.s; },
      (v, f) => { const D = duzlem(f, v.a - 4 * v.s, v.a + 5 * v.s, v.b - 3 * v.s, v.b + 6 * v.s), M = D.P(v.a, v.b), Q = D.P(v.a + 3 * v.s, v.b + 4 * v.s); D.s.add(f.circle(M[0], M[1], v.r * D.sc, "ln"), f.circle(M[0], M[1], 3, "obj"), f.text(M[0] + 12, M[1] + 14, "M", { size: 11, cls: "b", halo: true }), f.line(M[0], M[1], Q[0], Q[1], "dash"), f.circle(Q[0], Q[1], 3.5, "acc"), f.text(Q[0] + 8, Q[1] - 6, "P(" + (v.a + 3 * v.s) + ", " + (v.b + 4 * v.s) + ")", { size: 11, cls: "b", a: "start" })); return D.s; },
    ],
    "mat-11-dogru-eksen-ucgen": [
      (v, f) => { const D = duzlem(f, -1, v.p + 2, -1, v.q + 2), A = D.P(v.p, 0), B = D.P(0, v.q), O = D.P(0, 0); D.s.add(f.poly([O, A, B], "liq2")); D.dogru(v.q, v.p, v.p * v.q, "acc"); D.s.add(f.text(A[0], A[1] + 14, String(v.p), { size: 11, cls: "b" }), f.text(B[0] - 10, B[1] + 4, String(v.q), { size: 11, cls: "b", a: "end" }), f.text((O[0] + A[0] + B[0]) / 3, (O[1] + A[1] + B[1]) / 3, L(f, "alan?", "area?", "Fläche?"), { size: 11, cls: "b", halo: true })); return D.s; },
      (v, f) => { const xa = v.c / v.a, yb = v.c / v.b, D = duzlem(f, -1, xa + 2, -1, yb + 2), A = D.P(xa, 0), B = D.P(0, yb), O = D.P(0, 0); D.s.add(f.poly([O, A, B], "liq2")); D.dogru(v.a, v.b, v.c, "acc"); D.s.add(f.text(160, 16, v.a + "x + " + v.b + "y = " + v.c, { size: 12, cls: "b" }), f.text((O[0] + A[0] + B[0]) / 3, (O[1] + A[1] + B[1]) / 3, L(f, "alan?", "area?", "Fläche?"), { size: 11, cls: "b", halo: true })); return D.s; },
      (v, f) => { const D = duzlem(f, -1, v.m + 2, -1, v.n + 2), A = D.P(v.m, 0), B = D.P(0, v.n), O = D.P(0, 0); D.s.add(f.poly([O, A, B], "liq2")); D.dogru(v.n, v.m, v.m * v.n, "acc"); D.s.add(f.text(A[0], A[1] + 14, "?", { size: 13, cls: "b", halo: true }), f.text(B[0] - 10, B[1] + 4, String(v.n), { size: 11, cls: "b", a: "end" }), f.text((O[0] + A[0] + B[0]) / 3, (O[1] + A[1] + B[1]) / 3, L(f, "alan " + v.S, "area " + v.S, "Fläche " + v.S), { size: 11, cls: "b", halo: true })); return D.s; },
      (v, f) => { const D = duzlem(f, -1, 3 * v.s + 2, -1, 4 * v.s + 2), A = D.P(3 * v.s, 0), B = D.P(0, 4 * v.s), O = D.P(0, 0); D.s.add(f.poly([O, A, B], "liq2"), f.poly([O, A, B], "ln")); D.dogru(4, 3, 12 * v.s, "acc"); D.s.add(f.text(160, 16, "4x + 3y = " + 12 * v.s, { size: 12, cls: "b" }), f.text((O[0] + A[0] + B[0]) / 3, (O[1] + A[1] + B[1]) / 3, L(f, "çevre?", "perimeter?", "Umfang?"), { size: 11, cls: "b", halo: true })); return D.s; },
      (v, f) => { const xI = v.w, yI = v.m1 * v.w + v.n1, D = duzlem(f, -1, xI + 3, -1, v.n2 + 2), A = D.P(0, v.n1), B = D.P(0, v.n2), C = D.P(xI, yI); D.s.add(f.poly([A, B, C], "liq2")); D.dogru(-v.m1, 1, v.n1, "acc", "y = " + v.m1 + "x + " + v.n1); D.dogru(v.m2, 1, v.n2, "acc"); D.s.add(f.text(C[0] + 6, C[1] - 10, "y = −" + v.m2 + "x + " + v.n2, { size: 11, cls: "b", halo: true, a: "start" }), f.text((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3, "?", { size: 13, cls: "b", halo: true })); return D.s; },
    ],
    "mat-11-devre-olasilik": [
      (v, f) => devre(f, "seri", v, { ust: L(f, "seri bağlı", "in series", "in Reihe"), alt: L(f, "akım geçme olasılığı = ?", "probability current flows = ?", "Wahrscheinlichkeit für Stromfluss = ?") }),
      (v, f) => devre(f, "paralel", v, { ust: L(f, "paralel bağlı", "in parallel", "parallel"), alt: L(f, "en az biri çalışır = ?", "at least one works = ?", "mindestens eine läuft = ?") }),
      (v, f) => devre(f, "paralel", v, { ust: L(f, "iki pompa", "two pumps", "zwei Pumpen"), alt: L(f, "yalnız biri çalışır = ?", "exactly one works = ?", "genau eine läuft = ?") }),
      (v, f) => devre(f, "seri3", v, { ust: L(f, "üç aşama arka arkaya", "three stages in a row", "drei Stufen hintereinander"), alt: L(f, "hepsi başarılı = ?", "all succeed = ?", "alle erfolgreich = ?") }),
      (v, f) => devre(f, "karma", v, { ust: L(f, "A ve B seri, C paralel", "A and B in series, C in parallel", "A und B in Reihe, C parallel"), alt: L(f, "sistem çalışır = ?", "system works = ?", "System läuft = ?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));
  const BR = { tr: "birim", en: "units", de: "Einheiten" };
  const BK = { tr: "birim kare", en: "square units", de: "Flächeneinheiten" };

  // ---------- 1) Doğru ve çember ----------
  add({
    id: "mat-11-dogru-cember-konum", topic: "mat-analitik", level: 2,
    ...K({ a: { min: 1, max: 6 }, b: { min: 1, max: 5 }, dd: { min: 1, max: 4 }, k: "3 * a + 4 * b + 5 * dd", x: "dd", d1: "5 * dd", d2: "dd + 1", d3: "3 * a + 4 * b", d4: "2 * dd" }, ["k <= 60"],
      T("Analitik düzlemde M({a}, {b}) noktasının 3x + 4y = {k} doğrusuna uzaklığı kaç birimdir (şekil)?",
        "In the coordinate plane, how far is the point M({a}, {b}) from the line 3x + 4y = {k}, in units (figure)?",
        "Wie weit ist der Punkt M({a}, {b}) in der Koordinatenebene von der Geraden 3x + 4y = {k} entfernt, in Einheiten (Abbildung)?"),
      S(["Doğruyu 3x + 4y − {k} = 0 biçiminde yazalım.", "Uzaklık = |3 · {a} + 4 · {b} − {k}| ÷ √(3² + 4²) = |{=3*a+4*b-k}| ÷ 5.", "Uzaklık = {x} birim."],
        ["Write the line as 3x + 4y − {k} = 0.", "Distance = |3 · {a} + 4 · {b} − {k}| ÷ √(3² + 4²) = |{=3*a+4*b-k}| ÷ 5.", "Distance = {x} units."],
        ["Gerade als 3x + 4y − {k} = 0 schreiben.", "Abstand = |3 · {a} + 4 · {b} − {k}| ÷ √(3² + 4²) = |{=3*a+4*b-k}| ÷ 5.", "Abstand = {x} Einheiten."]), { unit: BR }),
    // Kurgular: noktanın doğruya uzaklığı, teğet doğruların sabitleri, doğrunun ayırdığı kiriş, x ekseninin ayırdığı kiriş, dış noktanın çembere en kısa uzaklığı
    scenarios: [
      {},
      K({ a: { min: 2, max: 7 }, b: { min: 2, max: 6 }, r: { min: 1, max: 4 }, R2: "r * r", x: "2 * (3 * a + 4 * b)", d1: "3 * a + 4 * b", d2: "3 * a + 4 * b + 5 * r", d3: "10 * r", d4: "x + 5" }, ["3 * a + 4 * b > 5 * r"],
        T("(x − {a})² + (y − {b})² = {R2} çemberine teğet olan 3x + 4y = k doğruları için k'nin alabileceği değerlerin toplamı kaçtır (şekil)?",
          "Lines 3x + 4y = k are tangent to the circle (x − {a})² + (y − {b})² = {R2}. What is the sum of the possible values of k (figure)?",
          "Die Geraden 3x + 4y = k berühren den Kreis (x − {a})² + (y − {b})² = {R2}. Wie groß ist die Summe der möglichen Werte von k (Abbildung)?"),
        S(["Merkez M({a}, {b}), yarıçap {r}; teğet doğrunun merkeze uzaklığı yarıçapa eşittir.", "|3 · {a} + 4 · {b} − k| ÷ 5 = {r} ⇒ |{=3*a+4*b} − k| = {=5*r}.", "k = {=3*a+4*b+5*r} veya k = {=3*a+4*b-5*r}; toplam {x}."],
          ["Centre M({a}, {b}), radius {r}; a tangent line is at distance equal to the radius from the centre.", "|3 · {a} + 4 · {b} − k| ÷ 5 = {r} ⇒ |{=3*a+4*b} − k| = {=5*r}.", "k = {=3*a+4*b+5*r} or k = {=3*a+4*b-5*r}; sum {x}."],
          ["Mittelpunkt M({a}, {b}), Radius {r}; eine Tangente hat vom Mittelpunkt den Abstand des Radius.", "|3 · {a} + 4 · {b} − k| ÷ 5 = {r} ⇒ |{=3*a+4*b} − k| = {=5*r}.", "k = {=3*a+4*b+5*r} oder k = {=3*a+4*b-5*r}; Summe {x}."]), { level: 3 }),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, s: { min: 1, max: 3 }, r: "5 * s", R2: "r * r", k: "3 * a + 4 * b + 15 * s", x: "8 * s", d1: "4 * s", d2: "6 * s", d3: "10 * s", d4: "3 * s" }, [],
        T("3x + 4y = {k} doğrusu (x − {a})² + (y − {b})² = {R2} çemberini iki noktada kesiyor. Bu iki nokta arasındaki kirişin uzunluğu kaç birimdir (şekil)?",
          "The line 3x + 4y = {k} cuts the circle (x − {a})² + (y − {b})² = {R2} at two points. How long is the chord between them, in units (figure)?",
          "Die Gerade 3x + 4y = {k} schneidet den Kreis (x − {a})² + (y − {b})² = {R2} in zwei Punkten. Wie lang ist die Sehne dazwischen, in Einheiten (Abbildung)?"),
        S(["Merkezin doğruya uzaklığı: |{=3*a+4*b} − {k}| ÷ 5 = {=3*s}.", "Kirişin yarısı: √({r}² − {=3*s}²) = {=4*s}.", "Kiriş = 2 · {=4*s} = {x} birim."],
          ["Distance from the centre to the line: |{=3*a+4*b} − {k}| ÷ 5 = {=3*s}.", "Half the chord: √({r}² − {=3*s}²) = {=4*s}.", "Chord = 2 · {=4*s} = {x} units."],
          ["Abstand des Mittelpunkts von der Geraden: |{=3*a+4*b} − {k}| ÷ 5 = {=3*s}.", "Halbe Sehne: √({r}² − {=3*s}²) = {=4*s}.", "Sehne = 2 · {=4*s} = {x} Einheiten."]), { unit: BR, level: 3 }),
      K({ a: { min: 3, max: 9 }, s: { min: 1, max: 3 }, b: "4 * s", r: "5 * s", R2: "r * r", x: "6 * s", d1: "3 * s", d2: "8 * s", d3: "10 * s", d4: "4 * s" }, [],
        T("(x − {a})² + (y − {b})² = {R2} çemberi x eksenini iki noktada kesiyor. Bu iki nokta arasındaki uzaklık kaç birimdir (şekil)?",
          "The circle (x − {a})² + (y − {b})² = {R2} cuts the x-axis at two points. How far apart are these points, in units (figure)?",
          "Der Kreis (x − {a})² + (y − {b})² = {R2} schneidet die x-Achse in zwei Punkten. Wie weit liegen diese Punkte auseinander, in Einheiten (Abbildung)?"),
        S(["x ekseninde y = 0: (x − {a})² + {b}² = {R2}.", "(x − {a})² = {=R2-b*b} ⇒ x − {a} = ±{=3*s}.", "Uzaklık = 2 · {=3*s} = {x} birim."],
          ["On the x-axis y = 0: (x − {a})² + {b}² = {R2}.", "(x − {a})² = {=R2-b*b} ⇒ x − {a} = ±{=3*s}.", "Distance = 2 · {=3*s} = {x} units."],
          ["Auf der x-Achse ist y = 0: (x − {a})² + {b}² = {R2}.", "(x − {a})² = {=R2-b*b} ⇒ x − {a} = ±{=3*s}.", "Abstand = 2 · {=3*s} = {x} Einheiten."]), { unit: BR }),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, s: { min: 1, max: 3 }, r: { min: 1, max: 14 }, R2: "r * r", px: "a + 3 * s", py: "b + 4 * s", x: "5 * s - r", d1: "5 * s", d2: "5 * s + r", d3: "r", d4: "x + 2" }, ["r < 5 * s"],
        T("P({px}, {py}) noktasının (x − {a})² + (y − {b})² = {R2} çemberi üzerindeki noktalara olan en kısa uzaklığı kaç birimdir (şekil)?",
          "What is the shortest distance from the point P({px}, {py}) to the points of the circle (x − {a})² + (y − {b})² = {R2}, in units (figure)?",
          "Wie groß ist der kleinste Abstand des Punktes P({px}, {py}) zu den Punkten des Kreises (x − {a})² + (y − {b})² = {R2}, in Einheiten (Abbildung)?"),
        S(["Merkez M({a}, {b}), yarıçap {r}.", "|PM| = √({=3*s}² + {=4*s}²) = {=5*s}; P çemberin dışındadır.", "En kısa uzaklık = {=5*s} − {r} = {x} birim."],
          ["Centre M({a}, {b}), radius {r}.", "PM = √({=3*s}² + {=4*s}²) = {=5*s}; P lies outside the circle.", "Shortest distance = {=5*s} − {r} = {x} units."],
          ["Mittelpunkt M({a}, {b}), Radius {r}.", "PM = √({=3*s}² + {=4*s}²) = {=5*s}; P liegt außerhalb des Kreises.", "Kleinster Abstand = {=5*s} − {r} = {x} Einheiten."]), { unit: BR }),
    ],
  });

  // ---------- 2) Doğrunun eksenlerle oluşturduğu üçgen ----------
  add({
    id: "mat-11-dogru-eksen-ucgen", topic: "mat-analitik", level: 1,
    ...K({ p: { min: 2, max: 12 }, q: { min: 2, max: 12 }, x: "p * q / 2", d1: "p * q", d2: "p + q", d3: "p * q / 4", d4: "x + p" }, ["(p * q) % 4 == 0", "p != q"],
      T("x/{p} + y/{q} = 1 doğrusunun koordinat eksenleriyle oluşturduğu üçgenin alanı kaç birim karedir (şekil)?",
        "The line x/{p} + y/{q} = 1 forms a triangle with the coordinate axes. What is its area, in square units (figure)?",
        "Die Gerade x/{p} + y/{q} = 1 bildet mit den Koordinatenachsen ein Dreieck. Wie groß ist seine Fläche, in Flächeneinheiten (Abbildung)?"),
      S(["Doğru x eksenini ({p}, 0), y eksenini (0, {q}) noktasında keser.", "Üçgen dik üçgendir; dik kenarlar {p} ve {q}.", "Alan = {p} · {q} ÷ 2 = {x}."],
        ["The line meets the x-axis at ({p}, 0) and the y-axis at (0, {q}).", "The triangle is right-angled with legs {p} and {q}.", "Area = {p} · {q} ÷ 2 = {x}."],
        ["Die Gerade schneidet die x-Achse in ({p}, 0) und die y-Achse in (0, {q}).", "Das Dreieck ist rechtwinklig mit den Katheten {p} und {q}.", "Fläche = {p} · {q} ÷ 2 = {x}."]), { unit: BK }),
    // Kurgular: eksen kesen biçim, genel denklem, alandan eksen noktası, 3-4-5 çevresi, iki doğru ve y ekseni
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, w: { min: 1, max: 3 }, c: "a * b * w", x: "c * c / (2 * a * b)", d1: "c * c / (a * b)", d2: "c / a + c / b", d3: "c / 2", d4: "x + c" }, ["a != b", "(c * c) % (2 * a * b) == 0"],
        T("{a}x + {b}y = {c} doğrusu ile koordinat eksenleri arasında kalan üçgenin alanı kaç birim karedir (şekil)?",
          "What is the area of the triangle enclosed by the line {a}x + {b}y = {c} and the coordinate axes, in square units (figure)?",
          "Wie groß ist die Fläche des Dreiecks zwischen der Geraden {a}x + {b}y = {c} und den Koordinatenachsen, in Flächeneinheiten (Abbildung)?"),
        S(["y = 0 için x = {c} ÷ {a} = {=c/a}; x = 0 için y = {c} ÷ {b} = {=c/b}.", "Dik kenarlar {=c/a} ve {=c/b}.", "Alan = {=c/a} · {=c/b} ÷ 2 = {x}."],
          ["For y = 0, x = {c} ÷ {a} = {=c/a}; for x = 0, y = {c} ÷ {b} = {=c/b}.", "The legs are {=c/a} and {=c/b}.", "Area = {=c/a} · {=c/b} ÷ 2 = {x}."],
          ["Für y = 0 ist x = {c} ÷ {a} = {=c/a}; für x = 0 ist y = {c} ÷ {b} = {=c/b}.", "Die Katheten sind {=c/a} und {=c/b}.", "Fläche = {=c/a} · {=c/b} ÷ 2 = {x}."]), { unit: BK }),
      K({ n: { min: 2, max: 12 }, m: { min: 2, max: 14 }, S: "m * n / 2", x: "m", d1: "S / n", d2: "2 * S", d3: "n", d4: "m + 2" }, ["(m * n) % 2 == 0", "m != n"],
        T("Birinci bölgede eksenlerle {S} birim karelik bir üçgen oluşturan bir doğru, y eksenini (0, {n}) noktasında kesiyor (şekil). Bu doğru x eksenini hangi noktada keser? (Noktanın apsisini yazınız.)",
          "A line forms a triangle of area {S} square units with the axes in the first quadrant and meets the y-axis at (0, {n}) (figure). Where does it meet the x-axis? (Give the x-coordinate.)",
          "Eine Gerade bildet im ersten Quadranten mit den Achsen ein Dreieck der Fläche {S} Flächeneinheiten und schneidet die y-Achse in (0, {n}) (Abbildung). Wo schneidet sie die x-Achse? (Gib die x-Koordinate an.)"),
        S(["x eksenini (m, 0) noktasında kessin.", "Alan: m · {n} ÷ 2 = {S}.", "m = 2 · {S} ÷ {n} = {x}."],
          ["Let it meet the x-axis at (m, 0).", "Area: m · {n} ÷ 2 = {S}.", "m = 2 · {S} ÷ {n} = {x}."],
          ["Sie schneide die x-Achse in (m, 0).", "Fläche: m · {n} ÷ 2 = {S}.", "m = 2 · {S} ÷ {n} = {x}."]), { level: 2 }),
      K({ s: { min: 1, max: 8 }, c: "12 * s", x: "12 * s", d1: "7 * s", d2: "6 * s", d3: "5 * s", d4: "14 * s" }, [],
        T("4x + 3y = {c} doğrusunun koordinat eksenleriyle oluşturduğu üçgenin çevresi kaç birimdir (şekil)?",
          "What is the perimeter of the triangle formed by the line 4x + 3y = {c} and the coordinate axes, in units (figure)?",
          "Wie groß ist der Umfang des Dreiecks, das die Gerade 4x + 3y = {c} mit den Koordinatenachsen bildet, in Einheiten (Abbildung)?"),
        S(["Eksen kesişimleri: ({=3*s}, 0) ve (0, {=4*s}).", "Hipotenüs: √({=3*s}² + {=4*s}²) = {=5*s}.", "Çevre = {=3*s} + {=4*s} + {=5*s} = {x} birim."],
          ["Axis intercepts: ({=3*s}, 0) and (0, {=4*s}).", "Hypotenuse: √({=3*s}² + {=4*s}²) = {=5*s}.", "Perimeter = {=3*s} + {=4*s} + {=5*s} = {x} units."],
          ["Achsenabschnitte: ({=3*s}, 0) und (0, {=4*s}).", "Hypotenuse: √({=3*s}² + {=4*s}²) = {=5*s}.", "Umfang = {=3*s} + {=4*s} + {=5*s} = {x} Einheiten."]), { unit: BR }),
      K({ m1: { min: 1, max: 3 }, m2: { min: 1, max: 3 }, n1: { min: 1, max: 4 }, w: { min: 1, max: 4 }, n2: "n1 + w * (m1 + m2)", x: "(n2 - n1) * w / 2", d1: "(n2 - n1) * w", d2: "n2 * w / 2", d3: "(n2 - n1) / 2", d4: "x + w" }, ["((n2 - n1) * w) % 2 == 0", "n2 <= 16"],
        T("y = {m1}x + {n1} ve y = −{m2}x + {n2} doğruları ile y ekseni arasında kalan üçgenin alanı kaç birim karedir (şekil)?",
          "What is the area of the triangle enclosed by the lines y = {m1}x + {n1}, y = −{m2}x + {n2} and the y-axis, in square units (figure)?",
          "Wie groß ist die Fläche des Dreiecks zwischen den Geraden y = {m1}x + {n1}, y = −{m2}x + {n2} und der y-Achse, in Flächeneinheiten (Abbildung)?"),
        S(["y eksenindeki köşeler (0, {n1}) ve (0, {n2}); taban {=n2-n1}.", "Kesişim: {m1}x + {n1} = −{m2}x + {n2} ⇒ x = {w}.", "Alan = {=n2-n1} · {w} ÷ 2 = {x}."],
          ["The vertices on the y-axis are (0, {n1}) and (0, {n2}); base {=n2-n1}.", "Intersection: {m1}x + {n1} = −{m2}x + {n2} ⇒ x = {w}.", "Area = {=n2-n1} · {w} ÷ 2 = {x}."],
          ["Die Ecken auf der y-Achse sind (0, {n1}) und (0, {n2}); Grundseite {=n2-n1}.", "Schnittpunkt: {m1}x + {n1} = −{m2}x + {n2} ⇒ x = {w}.", "Fläche = {=n2-n1} · {w} ÷ 2 = {x}."]), { unit: BK, level: 2 }),
    ],
  });

  // ---------- 3) Seri ve paralel sistemlerde olasılık ----------
  const PZ = { i: { min: 5, max: 9 }, j: { min: 5, max: 9 }, pA: "10 * i", pB: "10 * j" };
  add({
    id: "mat-11-devre-olasilik", topic: "mat-olasilik", level: 2,
    ...K({ ...PZ, x: "pA * pB / 100", d1: "(pA + pB) / 2", d2: "100 - (100 - pA) * (100 - pB) / 100", d3: "pA + pB - 100", d4: "x + 10" }, ["i != j"],
      T("Bir elektrik devresinde A ve B anahtarları seri bağlıdır. A'nın kapalı olma olasılığı yüzde {pA}, B'ninki yüzde {pB} olarak biliniyor ve anahtarlar birbirinden bağımsızdır (şekil). Devreden akım geçme olasılığı yüzde kaçtır?",
        "In a circuit, switches A and B are connected in series. A is closed with probability {pA}% and B with probability {pB}%, independently (figure). What is the probability, in percent, that current flows?",
        "In einem Stromkreis sind die Schalter A und B in Reihe geschaltet. A ist mit {pA} % geschlossen, B mit {pB} %, unabhängig voneinander (Abbildung). Mit wie viel Prozent fließt Strom?"),
      S(["Seri bağlı devrede akım için iki anahtar da kapalı olmalıdır.", "P = {pA}/100 · {pB}/100.", "P = yüzde {x}."],
        ["In series, current needs both switches closed.", "P = {pA}/100 · {pB}/100.", "P = {x}%."],
        ["In Reihe müssen beide Schalter geschlossen sein.", "P = {pA}/100 · {pB}/100.", "P = {x} %."]), { unit: "%" }),
    // Kurgular: seri iki anahtar, paralel iki anahtar, yalnız birinin çalışması, üç aşama seri, seri çifte paralel üçüncü
    scenarios: [
      {},
      K({ ...PZ, x: "100 - (100 - pA) * (100 - pB) / 100", d1: "pA * pB / 100", d2: "(pA + pB) / 2", d3: "(100 - pA) * (100 - pB) / 100", d4: "x - 5" }, ["i != j"],
        T("Bir binanın aydınlatmasında A ve B jeneratörleri paralel bağlıdır; ışıkların yanması için en az birinin çalışması yeter. A'nın çalışma olasılığı yüzde {pA}, B'ninki yüzde {pB} olarak biliniyor ve bağımsızdır (şekil). Işıkların yanma olasılığı yüzde kaçtır?",
          "A building's lighting runs on generators A and B in parallel; the lights work if at least one runs. A runs with probability {pA}% and B with {pB}%, independently (figure). What is the probability, in percent, that the lights work?",
          "Die Beleuchtung eines Gebäudes hängt an den parallel geschalteten Generatoren A und B; es reicht, wenn einer läuft. A läuft mit {pA} %, B mit {pB} %, unabhängig (Abbildung). Mit wie viel Prozent brennt das Licht?"),
        S(["Işıkların yanmaması için iki jeneratör de çalışmamalıdır.", "P(ikisi de çalışmaz) = {=100-pA}/100 · {=100-pB}/100 = yüzde {=(100-pA)*(100-pB)/100}.", "P = 100 − {=(100-pA)*(100-pB)/100} = yüzde {x}."],
          ["The lights fail only if both generators fail.", "P(both fail) = {=100-pA}/100 · {=100-pB}/100 = {=(100-pA)*(100-pB)/100}%.", "P = 100 − {=(100-pA)*(100-pB)/100} = {x}%."],
          ["Das Licht fällt nur aus, wenn beide Generatoren ausfallen.", "P(beide fallen aus) = {=100-pA}/100 · {=100-pB}/100 = {=(100-pA)*(100-pB)/100} %.", "P = 100 − {=(100-pA)*(100-pB)/100} = {x} %."]), { unit: "%" }),
      K({ ...PZ, x: "(pA * (100 - pB) + pB * (100 - pA)) / 100", d1: "pA * pB / 100", d2: "100 - (100 - pA) * (100 - pB) / 100", d3: "pA * (100 - pB) / 100", d4: "x + 10" }, ["i != j"],
        T("Bir çiftlikte iki su pompası bağımsız çalışır: A pompasının bir günü sorunsuz geçirme olasılığı yüzde {pA}, B'ninki yüzde {pB} olarak biliniyor (şekil). Bir günde pompalardan yalnız birinin sorunsuz çalışma olasılığı yüzde kaçtır?",
          "On a farm, two water pumps work independently: pump A gets through a day without trouble with probability {pA}%, pump B with {pB}% (figure). What is the probability, in percent, that exactly one pump runs without trouble on a given day?",
          "Auf einem Hof arbeiten zwei Wasserpumpen unabhängig: Pumpe A läuft einen Tag störungsfrei mit {pA} %, Pumpe B mit {pB} % (Abbildung). Mit wie viel Prozent läuft an einem Tag genau eine Pumpe störungsfrei?"),
        S(["Yalnız A: {pA}/100 · {=100-pB}/100 = yüzde {=pA*(100-pB)/100}.", "Yalnız B: {pB}/100 · {=100-pA}/100 = yüzde {=pB*(100-pA)/100}.", "Toplam = yüzde {x}."],
          ["Only A: {pA}/100 · {=100-pB}/100 = {=pA*(100-pB)/100}%.", "Only B: {pB}/100 · {=100-pA}/100 = {=pB*(100-pA)/100}%.", "Total = {x}%."],
          ["Nur A: {pA}/100 · {=100-pB}/100 = {=pA*(100-pB)/100} %.", "Nur B: {pB}/100 · {=100-pA}/100 = {=pB*(100-pA)/100} %.", "Zusammen = {x} %."]), { unit: "%" }),
      K({ ...PZ, k: { min: 5, max: 9 }, pC: "10 * k", x: "pA * pB * pC / 10000", d1: "pA * pB / 100", d2: "(pA + pB + pC) / 3", d3: "x + 10", d4: "100 - x" }, ["(pA * pB * pC) % 10000 == 0", "i != j", "j != k", "i != k", "(pA + pB + pC) % 3 == 0"],
        T("Bir ürün üç aşamalı bir kontrolden geçiyor; her aşamayı geçme olasılıkları sırasıyla yüzde {pA}, yüzde {pB} ve yüzde {pC} olarak biliniyor ve aşamalar bağımsızdır (şekil). Ürünün üç aşamayı da geçme olasılığı yüzde kaçtır?",
          "A product goes through three independent checks, which it passes with probabilities {pA}%, {pB}% and {pC}% (figure). What is the probability, in percent, that it passes all three?",
          "Ein Produkt durchläuft drei unabhängige Prüfungen, die es mit {pA} %, {pB} % und {pC} % besteht (Abbildung). Mit wie viel Prozent besteht es alle drei?"),
        S(["Üç aşama arka arkaya olduğundan olasılıklar çarpılır.", "P = {pA}/100 · {pB}/100 · {pC}/100.", "P = yüzde {x}."],
          ["The three checks come one after another, so the probabilities multiply.", "P = {pA}/100 · {pB}/100 · {pC}/100.", "P = {x}%."],
          ["Die drei Prüfungen folgen aufeinander, also multiplizieren sich die Wahrscheinlichkeiten.", "P = {pA}/100 · {pB}/100 · {pC}/100.", "P = {x} %."]), { unit: "%" }),
      K({ ...PZ, k: { min: 5, max: 9 }, pC: "10 * k", sAB: "pA * pB / 100", x: "100 - (100 - sAB) * (100 - pC) / 100", d1: "sAB", d2: "100 - (100 - pA) * (100 - pB) * (100 - pC) / 10000", d3: "sAB * pC / 100", d4: "pC" }, ["(sAB * pC) % 100 == 0", "((100 - pA) * (100 - pB) * (100 - pC)) % 10000 == 0", "i != j"],
        T("Bir sistemde A ve B parçaları seri bağlıdır; bu seri kol, C parçasıyla paralel bağlıdır. A, B ve C'nin çalışma olasılıkları sırasıyla yüzde {pA}, {pB} ve {pC} olup parçalar bağımsızdır (şekil). Sistemin çalışma olasılığı yüzde kaçtır?",
          "In a system, parts A and B are in series, and this branch is in parallel with part C. A, B and C work with probabilities {pA}%, {pB}% and {pC}%, independently (figure). What is the probability, in percent, that the system works?",
          "In einem System sind A und B in Reihe geschaltet, und dieser Zweig liegt parallel zu C. A, B und C funktionieren mit {pA} %, {pB} % und {pC} %, unabhängig (Abbildung). Mit wie viel Prozent funktioniert das System?"),
        S(["Seri kolun çalışması: {pA}/100 · {pB}/100 = yüzde {sAB}.", "İki kol da çalışmazsa sistem durur: {=100-sAB}/100 · {=100-pC}/100.", "P = 100 − {=(100-sAB)*(100-pC)/100} = yüzde {x}."],
          ["The series branch works: {pA}/100 · {pB}/100 = {sAB}%.", "The system fails only if both branches fail: {=100-sAB}/100 · {=100-pC}/100.", "P = 100 − {=(100-sAB)*(100-pC)/100} = {x}%."],
          ["Der Reihenzweig funktioniert: {pA}/100 · {pB}/100 = {sAB} %.", "Das System fällt nur aus, wenn beide Zweige ausfallen: {=100-sAB}/100 · {=100-pC}/100.", "P = 100 − {=(100-sAB)*(100-pC)/100} = {x} %."]), { unit: "%", level: 3 }),
    ],
  });
})();
