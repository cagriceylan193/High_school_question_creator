// MATEMATİK · 10. sınıf (Maarif MAT.10.6 analitik inceleme: iki nokta arasındaki uzaklık, doğru parçasını verilen
// oranda bölen nokta, eğim ve eğim açısı, paralel doğrular), kolay düzey: şehir planı ve ızgara bağlamında uzaklık;
// iki nokta ve grafikten eğim; doğru parçasının orta ve bölen noktaları (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-analitik-kolay-uc.js uzaklıkları koordinat farklarından hesaplar,
// eğimi ve bölen noktaları ızgarada adım adım ilerleyerek bulur.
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
  // nokta ve doğru parçalarıyla koordinat düzlemi: P = [[x, y, ad]], K = [[i, j]] nokta indisleriyle doğru parçaları
  const duzlem = (f, P, K, o) => {
    const xs = P.map((p) => p[0]).concat([0]), ys = P.map((p) => p[1]).concat([0]);
    const xa = Math.min(...xs) - 1, xb = Math.max(...xs) + 1.5, ya = Math.min(...ys) - 1, yb = Math.max(...ys) + 1.5;
    return grafik(f, [], { x: [xa, xb], y: [ya, yb], tik: (xb - xa) <= 24 && (yb - ya) <= 24, nokta: P, kesen: (K || []).map(([i, j]) => [P[i][0], P[i][1], P[j][0], P[j][1]]), not: o && o.not });
  };

  const SEKIL = {
    "mat-10-uzaklik-kolay": [
      (v, f) => duzlem(f, [[v.x1, v.y1, "K"], [v.x1 + v.p * v.k, v.y1 + v.q * v.k, "M"]], [[0, 1]], { not: L(f, "1 birim = 1 km", "1 unit = 1 km", "1 Einheit = 1 km") }),
      (v, f) => duzlem(f, [[v.x1, v.y1, "A"], [v.x2, v.y2, "B"]], [[0, 1]], { not: L(f, "bisiklet yolu AB", "cycle path AB", "Radweg AB") }),
      (v, f) => duzlem(f, [[v.a, v.b, "A(" + v.a + ", " + v.b + ")"], [v.a + v.p * v.k, v.b + v.q * v.k, "B"]], [[0, 1]], { not: "|AB| = " + v.r * v.k }),
      (v, f) => duzlem(f, [[v.x1, v.y1, "A"], [v.x1 + v.p * v.k, v.y1, "B"], [v.x1, v.y1 + v.q * v.k, "C"]], [[0, 1], [0, 2], [1, 2]]),
      (v, f) => duzlem(f, [[v.a, v.b, "A(" + v.a + ", " + v.b + ")"], [v.a, -v.b, "A′"]], [[0, 1]], { not: L(f, "A′: A'nın x eksenine göre simetriği", "A′: reflection of A in the x-axis", "A′: Spiegelbild von A an der x-Achse") }),
    ],
    "mat-10-egim-kolay": [
      (v, f) => duzlem(f, [[v.x1, v.y1, "A(" + v.x1 + ", " + v.y1 + ")"], [v.x1 + v.d, v.y1 + v.m * v.d, "B(" + (v.x1 + v.d) + ", " + (v.y1 + v.m * v.d) + ")"]], [[0, 1]]),
      (v, f) => grafik(f, [[(x) => (v.c / v.p) * (x + v.p), -v.p - 1, 2]], { x: [-v.p - 2, 3], y: [-2, v.c + 4], tik: true, nokta: [[-v.p, 0, ""], [0, v.c, ""]] }),
      (v, f) => duzlem(f, [[v.a, v.b, "A(" + v.a + ", " + v.b + ")"], [v.a + v.d, v.b + v.d, "B(" + (v.a + v.d) + ", t)"]], [[0, 1]], { not: L(f, "AB doğrusunun eğim açısı 45°", "the slope angle of AB is 45°", "Steigungswinkel von AB: 45°") }),
      (v, f) => kutu(f, [L(f, "d ∥ k", "d ∥ k", "d ∥ k"), L(f, "d'nin eğimi: " + v.m, "slope of d: " + v.m, "Steigung von d: " + v.m), L(f, "k: (" + v.p + ", " + v.q + ") ve (" + (v.p + 2) + ", t) noktalarından geçer", "k passes through (" + v.p + ", " + v.q + ") and (" + (v.p + 2) + ", t)", "k geht durch (" + v.p + ", " + v.q + ") und (" + (v.p + 2) + ", t)")]),
      (v, f) => duzlem(f, [[0, 0, "O"], [2, 2 * v.m, "B(2, " + 2 * v.m + ")"], [v.kk, v.kk * v.m, "C(t, " + v.kk * v.m + ")"]], [[0, 2]]),
    ],
    "mat-10-bolen-nokta-kolay": [
      (v, f) => duzlem(f, [[v.x1, v.y1, "A"], [v.x1 + 3 * v.u, v.y1 + 3 * v.w, "B"], [v.x1 + v.u, v.y1 + v.w, "P"]], [[0, 1]], { not: "|AP| : |PB| = 1 : 2" }),
      (v, f) => duzlem(f, [[v.x1, v.y1, "A(" + v.x1 + ", " + v.y1 + ")"], [v.mx, v.my, "M(" + v.mx + ", " + v.my + ")"], [2 * v.mx - v.x1, 2 * v.my - v.y1, "B"]], [[0, 2]], { not: L(f, "M, [AB] doğru parçasının orta noktası", "M is the midpoint of [AB]", "M ist der Mittelpunkt von [AB]") }),
      (v, f) => duzlem(f, [[v.x1, v.y1, "A"], [v.x1 + 3 * v.u, v.y1 + 3 * v.w, "B"], [v.x1 + v.u, v.y1 + v.w, "C"], [v.x1 + 2 * v.u, v.y1 + 2 * v.w, "D"]], [[0, 1]], { not: L(f, "|AC| = |CD| = |DB|", "|AC| = |CD| = |DB|", "|AC| = |CD| = |DB|") }),
      (v, f) => duzlem(f, [[v.x1, v.y1, "A(" + v.x1 + ", " + v.y1 + ")"], [v.x1 + v.m * v.u, v.y1 + v.m * v.w, "P(" + (v.x1 + v.m * v.u) + ", " + (v.y1 + v.m * v.w) + ")"], [v.x1 + (v.m + v.n) * v.u, v.y1 + (v.m + v.n) * v.w, "B"]], [[0, 2]], { not: "|AP| : |PB| = " + v.m + " : " + v.n }),
      (v, f) => duzlem(f, [[v.x1, v.y1, "A"], [v.x1 + 5 * v.u, v.y1 + 5 * v.w, "B"], [v.x1 + 2 * v.u, v.y1 + 2 * v.w, "F"]], [[0, 1]], { not: L(f, "|AF| : |FB| = 2 : 3", "|AF| : |FB| = 2 : 3", "|AF| : |FB| = 2 : 3") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const UC = { jo: { min: 1, max: 5 }, p: "pick(jo, 3, 4, 6, 8, 5)", q: "pick(jo, 4, 3, 8, 6, 12)", r: "pick(jo, 5, 5, 10, 10, 13)" };
  // ---------- 1) İki nokta arasındaki uzaklık ----------
  add({
    id: "mat-10-uzaklik-kolay", topic: "mat-analitik", level: 1,
    ...K({ ...UC, k: { min: 1, max: 2 }, x1: { min: -5, max: 4 }, y1: { min: -5, max: 4 }, x: "r * k", d1: "(p + q) * k", d2: "r * k + 1", d3: "q * k", d4: "p * k" }, [],
      T("Bir şehir planı koordinat düzlemine yerleştirilmiştir; kütüphane K({x1}, {y1}), müze M({=x1+p*k}, {=y1+q*k}) noktasındadır ve 1 birim 1 km'dir (şekil). Kütüphane ile müze arasındaki kuş uçuşu uzaklık kaç km'dir?",
        "A city map is placed on a coordinate plane: the library is at K({x1}, {y1}) and the museum at M({=x1+p*k}, {=y1+q*k}), with 1 unit = 1 km (figure). What is the straight-line distance between them in km?",
        "Ein Stadtplan liegt in einem Koordinatensystem: die Bibliothek bei K({x1}, {y1}), das Museum bei M({=x1+p*k}, {=y1+q*k}); 1 Einheit = 1 km (Abbildung). Wie viele km beträgt die Luftlinie zwischen beiden?"),
      S(["Yatay fark {=p*k}, düşey fark {=q*k}.", "|KM|² = {=p*k}² + {=q*k}² = {=r*r*k*k}.", "|KM| = {x} km."],
        ["Horizontal difference {=p*k}, vertical difference {=q*k}.", "|KM|² = {=p*k}² + {=q*k}² = {=r*r*k*k}.", "|KM| = {x} km."],
        ["Waagrechte Differenz {=p*k}, senkrechte Differenz {=q*k}.", "|KM|² = {=p*k}² + {=q*k}² = {=r*r*k*k}.", "|KM| = {x} km."])),
    // Kurgular: şehir planında kuş uçuşu uzaklık, bisiklet yolunun orta noktası, uzaklıktan bilinmeyen ordinat, üçgen bahçenin çevresi, x eksenine göre simetrik iki nokta arası uzaklık
    scenarios: [
      {},
      K({ x1: { min: -6, max: 4 }, y1: { min: -6, max: 4 }, u: { min: 1, max: 5 }, w: { min: 1, max: 5 }, x2: "x1 + 2 * u", y2: "y1 + 2 * w", x: "x1 + u + y1 + w", d1: "x1 + x2 + y1 + y2", d2: "u + w", d3: "x + 1", d4: "x2 + y2" }, ["x > 0"],
        T("Bir parktaki bisiklet yolu A({x1}, {y1}) ve B({x2}, {y2}) noktalarını birleştiren doğru parçasıdır (şekil). Yolun tam ortasına bir çeşme yapılacaktır. Çeşmenin bulunduğu noktanın apsisi ile ordinatının toplamı kaçtır?",
          "A cycle path in a park is the segment from A({x1}, {y1}) to B({x2}, {y2}) (figure). A fountain is built exactly halfway. What is the sum of the coordinates of the fountain?",
          "Ein Radweg im Park ist die Strecke von A({x1}, {y1}) nach B({x2}, {y2}) (Abbildung). Genau in der Mitte entsteht ein Brunnen. Wie groß ist die Summe seiner Koordinaten?"),
        S(["Orta nokta, uçların koordinatlarının ortalamasıdır.", "Apsis ({x1} + {x2}) / 2 = {=x1+u}, ordinat ({y1} + {y2}) / 2 = {=y1+w}.", "Toplam {=x1+u} + {=y1+w} = {x}."],
          ["The midpoint averages the endpoint coordinates.", "x = ({x1} + {x2}) / 2 = {=x1+u}, y = ({y1} + {y2}) / 2 = {=y1+w}.", "The sum is {=x1+u} + {=y1+w} = {x}."],
          ["Der Mittelpunkt mittelt die Koordinaten der Endpunkte.", "x = ({x1} + {x2}) / 2 = {=x1+u}, y = ({y1} + {y2}) / 2 = {=y1+w}.", "Die Summe ist {=x1+u} + {=y1+w} = {x}."])),
      K({ ...UC, k: { min: 1, max: 2 }, a: { min: -4, max: 4 }, b: { min: 1, max: 6 }, x: "b + q * k", d1: "q * k", d2: "b + r * k", d3: "b + p * k", d4: "x + 1" }, [],
        T("A({a}, {b}) ve B({=a+p*k}, t) noktaları arasındaki uzaklık {=r*k} birimdir ve t > {b} veriliyor (şekil). t kaçtır?",
          "The distance between A({a}, {b}) and B({=a+p*k}, t) is {=r*k} units, and t > {b} (figure). What is t?",
          "Der Abstand von A({a}, {b}) und B({=a+p*k}, t) beträgt {=r*k} Einheiten, und t > {b} (Abbildung). Wie groß ist t?"),
        S(["Yatay fark {=p*k}; düşey fark t − {b} olsun.", "{=p*k}² + (t − {b})² = {=r*k}², yani (t − {b})² = {=q*q*k*k}.", "t > {b} olduğundan t − {b} = {=q*k}; t = {x}."],
          ["The horizontal difference is {=p*k}; let the vertical one be t − {b}.", "{=p*k}² + (t − {b})² = {=r*k}², so (t − {b})² = {=q*q*k*k}.", "Since t > {b}, t − {b} = {=q*k}; t = {x}."],
          ["Die waagrechte Differenz ist {=p*k}; die senkrechte sei t − {b}.", "{=p*k}² + (t − {b})² = {=r*k}², also (t − {b})² = {=q*q*k*k}.", "Wegen t > {b} ist t − {b} = {=q*k}; t = {x}."])),
      K({ ...UC, k: { min: 1, max: 2 }, x1: { min: -5, max: 3 }, y1: { min: -5, max: 3 }, x: "(p + q + r) * k", d1: "(p + q) * k", d2: "p * q * k * k / 2", d3: "2 * (p + q) * k", d4: "(p + r) * k" }, [],
        T("Üçgen biçimli bir bahçenin köşe direkleri bir planda A({x1}, {y1}), B({=x1+p*k}, {y1}) ve C({x1}, {=y1+q*k}) noktalarına dikilmiştir; 1 birim 1 metredir (şekil). Bahçenin çevresine kaç metre tel çekilir?",
          "The corner posts of a triangular garden stand at A({x1}, {y1}), B({=x1+p*k}, {y1}) and C({x1}, {=y1+q*k}) on a plan with 1 unit = 1 metre (figure). How many metres of wire go around the garden?",
          "Die Eckpfosten eines dreieckigen Gartens stehen auf einem Plan bei A({x1}, {y1}), B({=x1+p*k}, {y1}) und C({x1}, {=y1+q*k}); 1 Einheit = 1 Meter (Abbildung). Wie viele Meter Draht braucht man rundherum?"),
        S(["AB yatay: |AB| = {=p*k}; AC düşey: |AC| = {=q*k}; A köşesi diktir.", "|BC|² = {=p*k}² + {=q*k}², |BC| = {=r*k}.", "Çevre {=p*k} + {=q*k} + {=r*k} = {x} m."],
          ["AB is horizontal: |AB| = {=p*k}; AC is vertical: |AC| = {=q*k}; the angle at A is right.", "|BC|² = {=p*k}² + {=q*k}², |BC| = {=r*k}.", "The perimeter is {=p*k} + {=q*k} + {=r*k} = {x} m."],
          ["AB ist waagrecht: |AB| = {=p*k}; AC senkrecht: |AC| = {=q*k}; bei A ist ein rechter Winkel.", "|BC|² = {=p*k}² + {=q*k}², |BC| = {=r*k}.", "Der Umfang ist {=p*k} + {=q*k} + {=r*k} = {x} m."])),
      K({ a: { min: -6, max: 6 }, b: { min: 2, max: 9 }, x: "2 * b", d1: "b", d2: "abs(a) + b", d3: "2 * b + 2", d4: "b * b" }, ["a != 0"],
        T("A({a}, {b}) noktasının x eksenine göre simetriği A′ noktasıdır (şekil). |AA′| uzunluğu kaç birimdir?",
          "A′ is the reflection of A({a}, {b}) in the x-axis (figure). How long is |AA′|?",
          "A′ ist das Spiegelbild von A({a}, {b}) an der x-Achse (Abbildung). Wie lang ist |AA′|?"),
        S(["x eksenine göre simetride apsis aynı kalır, ordinatın işareti değişir: A′({a}, {=-b}).", "AA′ düşey bir doğru parçasıdır.", "|AA′| = {b} − ({=-b}) = {x}."],
          ["Reflection in the x-axis keeps x and changes the sign of y: A′({a}, {=-b}).", "AA′ is a vertical segment.", "|AA′| = {b} − ({=-b}) = {x}."],
          ["Die Spiegelung an der x-Achse behält x und ändert das Vorzeichen von y: A′({a}, {=-b}).", "AA′ ist senkrecht.", "|AA′| = {b} − ({=-b}) = {x}."])),
    ],
  });

  // ---------- 2) Eğim ----------
  add({
    id: "mat-10-egim-kolay", topic: "mat-analitik", level: 1,
    ...K({ x1: { min: -5, max: 3 }, y1: { min: -5, max: 3 }, d: { min: 1, max: 3 }, m: { min: 2, max: 5 }, x: "m", d1: "m * d", d2: "d", d3: "m + 1", d4: "m * d + d" }, ["d4 != d1"],
      T("Bir teleferik hattı koordinat düzleminde alt istasyon A({x1}, {y1}) ile üst istasyon B({=x1+d}, {=y1+m*d}) arasında düz bir çizgi olarak gösterilmiştir (şekil). Hattın eğimi kaçtır?",
        "A cable-car line is drawn as a straight line from the lower station A({x1}, {y1}) to the upper station B({=x1+d}, {=y1+m*d}) (figure). What is the slope of the line?",
        "Eine Seilbahn ist als gerade Linie von der Talstation A({x1}, {y1}) zur Bergstation B({=x1+d}, {=y1+m*d}) eingezeichnet (Abbildung). Welche Steigung hat sie?"),
      S(["Eğim = (ordinat farkı) / (apsis farkı).", "({=y1+m*d} − ({y1})) / ({=x1+d} − ({x1})) = {=m*d} / {d}.", "Eğim {x}."],
        ["Slope = (difference in y) / (difference in x).", "({=y1+m*d} − ({y1})) / ({=x1+d} − ({x1})) = {=m*d} / {d}.", "The slope is {x}."],
        ["Steigung = (Differenz in y) / (Differenz in x).", "({=y1+m*d} − ({y1})) / ({=x1+d} − ({x1})) = {=m*d} / {d}.", "Die Steigung ist {x}."])),
    // Kurgular: teleferik hattının eğimi, grafikteki eksen kesişimlerinden eğim, 45° eğim açısından ordinat, paralel doğrularla bilinmeyen ordinat, doğrusal üç noktadan apsis
    scenarios: [
      {},
      K({ p: { min: 1, max: 4 }, e: { min: 1, max: 3 }, c: "e * p", x: "e", d1: "p", d2: "c", d3: "e + p", d4: "c + p" }, ["d4 != d3"],
        T("Şekildeki doğru x eksenini ({=-p}, 0), y eksenini (0, {c}) noktasında kesiyor. Doğrunun eğimi kaçtır?",
          "The line in the figure meets the x-axis at ({=-p}, 0) and the y-axis at (0, {c}). What is its slope?",
          "Die Gerade der Abbildung schneidet die x-Achse in ({=-p}, 0) und die y-Achse in (0, {c}). Welche Steigung hat sie?"),
        S(["({=-p}, 0) noktasından (0, {c}) noktasına giderken x {p} artar, y {c} artar.", "Eğim {c} / {p}.", "= {x}."],
          ["From ({=-p}, 0) to (0, {c}), x grows by {p} and y by {c}.", "Slope {c} / {p}.", "= {x}."],
          ["Von ({=-p}, 0) nach (0, {c}) wächst x um {p} und y um {c}.", "Steigung {c} / {p}.", "= {x}."])),
      K({ a: { min: -4, max: 4 }, b: { min: 1, max: 8 }, d: { min: 2, max: 7 }, x: "b + d", d1: "b - d", d2: "d", d3: "a + d", d4: "b + 2 * d" }, ["d3 != x"],
        T("A({a}, {b}) ve B({=a+d}, t) noktalarından geçen doğrunun eğim açısı 45°'dir (şekil). t kaçtır?",
          "The line through A({a}, {b}) and B({=a+d}, t) has slope angle 45° (figure). What is t?",
          "Die Gerade durch A({a}, {b}) und B({=a+d}, t) hat den Steigungswinkel 45° (Abbildung). Wie groß ist t?"),
        S(["Eğim açısı 45° ise eğim tan 45° = 1.", "(t − {b}) / {d} = 1.", "t = {b} + {d} = {x}."],
          ["A slope angle of 45° means slope tan 45° = 1.", "(t − {b}) / {d} = 1.", "t = {b} + {d} = {x}."],
          ["Steigungswinkel 45° bedeutet Steigung tan 45° = 1.", "(t − {b}) / {d} = 1.", "t = {b} + {d} = {x}."])),
      K({ m: { min: 2, max: 6 }, p: { min: -4, max: 4 }, q: { min: 1, max: 9 }, x: "q + 2 * m", d1: "q + m", d2: "2 * m", d3: "q - 2 * m", d4: "q + 2 * m + 2" }, [],
        T("d ve k paralel doğrulardır. d doğrusunun eğimi {m}; k doğrusu ({p}, {q}) ve ({=p+2}, t) noktalarından geçiyor (şekil). t kaçtır?",
          "d and k are parallel lines. The slope of d is {m}; k passes through ({p}, {q}) and ({=p+2}, t) (figure). What is t?",
          "d und k sind parallel. Die Steigung von d ist {m}; k geht durch ({p}, {q}) und ({=p+2}, t) (Abbildung). Wie groß ist t?"),
        S(["Paralel doğruların eğimleri eşittir: k doğrusunun eğimi {m}.", "(t − {q}) / 2 = {m}.", "t = {q} + {=2*m} = {x}."],
          ["Parallel lines have equal slopes: the slope of k is {m}.", "(t − {q}) / 2 = {m}.", "t = {q} + {=2*m} = {x}."],
          ["Parallele Geraden haben gleiche Steigung: k hat die Steigung {m}.", "(t − {q}) / 2 = {m}.", "t = {q} + {=2*m} = {x}."])),
      K({ m: { min: 1, max: 3 }, kk: { min: 3, max: 9 }, x: "kk", d1: "kk * m", d2: "kk + 1", d3: "kk - 1", d4: "2 * kk" }, ["d1 != d4"],
        T("O(0, 0), B(2, {=2*m}) ve C(t, {=kk*m}) noktaları aynı doğru üzerindedir (şekil). t kaçtır?",
          "The points O(0, 0), B(2, {=2*m}) and C(t, {=kk*m}) lie on one line (figure). What is t?",
          "Die Punkte O(0, 0), B(2, {=2*m}) und C(t, {=kk*m}) liegen auf einer Geraden (Abbildung). Wie groß ist t?"),
        S(["OB doğrusunun eğimi {=2*m} / 2 = {m}.", "OC aynı doğru olduğundan {=kk*m} / t = {m}.", "t = {x}."],
          ["The slope of OB is {=2*m} / 2 = {m}.", "OC is the same line, so {=kk*m} / t = {m}.", "t = {x}."],
          ["Die Steigung von OB ist {=2*m} / 2 = {m}.", "OC ist dieselbe Gerade, also {=kk*m} / t = {m}.", "t = {x}."])),
    ],
  });

  // ---------- 3) Orta ve bölen noktalar ----------
  add({
    id: "mat-10-bolen-nokta-kolay", topic: "mat-analitik", level: 1,
    ...K({ x1: { min: -6, max: 3 }, y1: { min: -6, max: 3 }, u: { min: 1, max: 3 }, w: { min: 1, max: 3 }, x: "2 * x1 + 2 * y1 + 2 * u + 2 * w", d1: "x1 + y1 + u + w", d2: "x1 + y1 + 2 * u + 2 * w", d3: "x1 + y1 + 3 * u + 3 * w", d4: "x + 1" }, ["x1 + y1 + u + w > 0"],
      T("A({x1}, {y1}) ve B({=x1+3*u}, {=y1+3*w}) noktaları veriliyor. [AB] üzerinde |AP| : |PB| = 1 : 2 olan P noktasının koordinatları toplamının 2 katı kaçtır (şekil)?",
        "A({x1}, {y1}) and B({=x1+3*u}, {=y1+3*w}) are given. P on [AB] satisfies |AP| : |PB| = 1 : 2. What is twice the sum of the coordinates of P (figure)?",
        "Gegeben sind A({x1}, {y1}) und B({=x1+3*u}, {=y1+3*w}). P auf [AB] erfüllt |AP| : |PB| = 1 : 2. Wie groß ist das Doppelte der Koordinatensumme von P (Abbildung)?"),
      S(["P, A'dan B'ye giden yolun üçte biridir.", "P = ({x1} + {u}, {y1} + {w}) = ({=x1+u}, {=y1+w}).", "2 · ({=x1+u} + {=y1+w}) = {x}."],
        ["P is a third of the way from A to B.", "P = ({x1} + {u}, {y1} + {w}) = ({=x1+u}, {=y1+w}).", "2 · ({=x1+u} + {=y1+w}) = {x}."],
        ["P liegt ein Drittel des Weges von A nach B.", "P = ({x1} + {u}, {y1} + {w}) = ({=x1+u}, {=y1+w}).", "2 · ({=x1+u} + {=y1+w}) = {x}."])),
    // Kurgular: 1 : 2 oranında bölen nokta, orta noktadan öbür uç, üç eş parçaya bölen noktaların apsisleri toplamı, verilen oranlı noktadan uç noktanın ordinatı, ipin 2 : 3 oranında bölündüğü nokta
    scenarios: [
      {},
      K({ x1: { min: -6, max: 6 }, y1: { min: -6, max: 6 }, mx: { min: -3, max: 8 }, my: { min: -5, max: 5 }, x: "2 * mx - x1", d1: "(mx + x1) / 2", d2: "mx - x1", d3: "2 * my - y1", d4: "2 * mx + x1" }, ["d1 == floor(d1)", "mx != x1"],
        T("[AB] doğru parçasının orta noktası M({mx}, {my}) ve A({x1}, {y1}) veriliyor (şekil). B noktasının apsisi kaçtır?",
          "M({mx}, {my}) is the midpoint of [AB] and A({x1}, {y1}) is given (figure). What is the x-coordinate of B?",
          "M({mx}, {my}) ist der Mittelpunkt von [AB], A({x1}, {y1}) ist gegeben (Abbildung). Welche x-Koordinate hat B?"),
        S(["M orta nokta olduğundan ({x1} + b) / 2 = {mx}; b, B'nin apsisi.", "{x1} + b = {=2*mx}.", "b = {x}."],
          ["As M is the midpoint, ({x1} + b) / 2 = {mx}, where b is the x-coordinate of B.", "{x1} + b = {=2*mx}.", "b = {x}."],
          ["Da M der Mittelpunkt ist, gilt ({x1} + b) / 2 = {mx}, b die x-Koordinate von B.", "{x1} + b = {=2*mx}.", "b = {x}."])),
      K({ x1: { min: -4, max: 5 }, y1: { min: -5, max: 3 }, u: { min: 1, max: 3 }, w: { min: 1, max: 3 }, x: "2 * x1 + 3 * u", d1: "x1 + u", d2: "2 * x1 + 2 * u", d3: "x1 + 3 * u", d4: "2 * x1 + 6 * u" }, ["x > 0"],
        T("A({x1}, {y1}) ve B({=x1+3*u}, {=y1+3*w}) noktalarını birleştiren [AB] doğru parçası C ve D noktalarıyla üç eş parçaya bölünüyor (şekil). C ve D noktalarının apsisleri toplamı kaçtır?",
          "The segment [AB] from A({x1}, {y1}) to B({=x1+3*u}, {=y1+3*w}) is split into three equal parts by C and D (figure). What is the sum of the x-coordinates of C and D?",
          "Die Strecke [AB] von A({x1}, {y1}) nach B({=x1+3*u}, {=y1+3*w}) wird durch C und D in drei gleiche Teile geteilt (Abbildung). Wie groß ist die Summe der x-Koordinaten von C und D?"),
        S(["Her parçada apsis {u} artar.", "C'nin apsisi {=x1+u}, D'nin apsisi {=x1+2*u}.", "Toplam {x}."],
          ["Each part adds {u} to the x-coordinate.", "C has x = {=x1+u}, D has x = {=x1+2*u}.", "The sum is {x}."],
          ["Jeder Teil erhöht x um {u}.", "C hat x = {=x1+u}, D hat x = {=x1+2*u}.", "Die Summe ist {x}."])),
      K({ x1: { min: -4, max: 3 }, y1: { min: -5, max: 2 }, u: { min: 1, max: 2 }, w: { min: 1, max: 2 }, m: { min: 1, max: 3 }, n: { min: 1, max: 3 }, x: "y1 + (m + n) * w", d1: "y1 + m * w", d2: "y1 + n * w", d3: "(m + n) * w", d4: "x + w" }, ["m != n", "x > 0"],
        T("[AB] üzerindeki P noktası için |AP| : |PB| = {m} : {n}; A({x1}, {y1}) ve P({=x1+m*u}, {=y1+m*w}) veriliyor (şekil). B noktasının ordinatı kaçtır?",
          "For P on [AB], |AP| : |PB| = {m} : {n}; A({x1}, {y1}) and P({=x1+m*u}, {=y1+m*w}) are given (figure). What is the y-coordinate of B?",
          "Für P auf [AB] gilt |AP| : |PB| = {m} : {n}; gegeben sind A({x1}, {y1}) und P({=x1+m*u}, {=y1+m*w}) (Abbildung). Welche y-Koordinate hat B?"),
        S(["A'dan P'ye ordinat {=m*w} artıyor; bu {m} parçaya karşılık gelir, bir parça {w}.", "P'den B'ye {n} parça daha vardır: ordinat {=n*w} daha artar.", "B'nin ordinatı {=y1+m*w} + {=n*w} = {x}."],
          ["From A to P, y grows by {=m*w}, which is {m} parts; one part is {w}.", "From P to B there are {n} more parts: y grows by {=n*w}.", "B has y = {=y1+m*w} + {=n*w} = {x}."],
          ["Von A nach P wächst y um {=m*w}, das sind {m} Teile; ein Teil ist {w}.", "Von P nach B kommen {n} Teile: y wächst um {=n*w}.", "B hat y = {=y1+m*w} + {=n*w} = {x}."])),
      K({ x1: { min: -4, max: 4 }, y1: { min: -4, max: 4 }, u: { min: 1, max: 2 }, w: { min: 1, max: 2 }, x: "y1 + 2 * w", d1: "y1 + 3 * w", d2: "y1 + 5 * w", d3: "x1 + 2 * u", d4: "y1 + w" }, ["x > 0", "d3 != x"],
        T("İki direk arasına gerilen bir ip A({x1}, {y1}) noktasından B({=x1+5*u}, {=y1+5*w}) noktasına uzanıyor. İpe, |AF| : |FB| = 2 : 3 olacak biçimde F noktasında bir fener asılıyor (şekil). F noktasının ordinatı kaçtır?",
          "A rope stretched between two poles runs from A({x1}, {y1}) to B({=x1+5*u}, {=y1+5*w}). A lantern hangs at F with |AF| : |FB| = 2 : 3 (figure). What is the y-coordinate of F?",
          "Ein Seil zwischen zwei Masten verläuft von A({x1}, {y1}) nach B({=x1+5*u}, {=y1+5*w}). Bei F mit |AF| : |FB| = 2 : 3 hängt eine Laterne (Abbildung). Welche y-Koordinate hat F?"),
        S(["İp 2 + 3 = 5 eş parçaya bölünür; her parçada ordinat {w} artar.", "F, A'dan 2 parça uzaktadır.", "F'nin ordinatı {y1} + 2 · {w} = {x}."],
          ["The rope splits into 2 + 3 = 5 equal parts; each adds {w} to y.", "F is 2 parts from A.", "F has y = {y1} + 2 · {w} = {x}."],
          ["Das Seil teilt sich in 2 + 3 = 5 gleiche Teile; jeder erhöht y um {w}.", "F liegt 2 Teile von A entfernt.", "F hat y = {y1} + 2 · {w} = {x}."])),
    ],
  });
})();
