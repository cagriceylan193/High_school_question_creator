// MATEMATİK · 11. sınıf (Maarif MAT.11 Çember ve daire, MAT.11 Analitik geometri): çembere çizilen teğet parçaları,
// iç teğet çember ve koordinat düzleminde çember (şekilli) (#269). Kalıplar AYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-11-cember-teget.js üçgeni ve dörtgeni
// teğet uzunluklarından, çemberi merkez ve yarıçapından koordinatlarla kurup uzaklıkları ve kesişimleri ölçerek hesaplar.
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
  const rad = Math.PI / 180;
  const sy = (n) => (n < 0 ? "−" + -n : String(n));
  const nk = (a, b) => "(" + sy(a) + ", " + sy(b) + ")";
  // iç teğet çemberli üçgen: kenarlar a = BC, b = CA, c = AB
  const icTeget = (f, a, b, c, o = {}) => {
    const U = f.ucgenKenar(a, b, c), s = (a + b + c) / 2, I = [(a * U.A[0] + b * U.B[0] + c * U.C[0]) / (2 * s), (a * U.A[1] + b * U.B[1] + c * U.C[1]) / (2 * s)];
    const r = Math.sqrt(((s - a) * (s - b) * (s - c)) / s), noktaya = (P, Q, L) => { const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + ((Q[0] - P[0]) * L) / d, P[1] + ((Q[1] - P[1]) * L) / d]; };
    const F = noktaya(U.A, U.B, s - a);
    return f.geoSahne({ noktalar: { A: U.A, B: U.B, C: U.C, _I: I, _F: F }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]], cemberler: [{ m: "_I", r }], isaret: ["_F"], etiket: o.etiket, w: 300, h: 230 });
  };

  const SEKIL = {
    "mat-11-cember-teget": [
      (v, f) => icTeget(f, v.y + v.z, v.x + v.z, v.x + v.y, { etiket: [{ s: ["B", "C"], et: String(v.y + v.z) }, { s: ["C", "A"], et: String(v.x + v.z) }, { s: ["A", "B"], et: String(v.x + v.y) }] }),
      (v, f) => { const A = [(v.r * v.r) / v.d, (v.r * v.x) / v.d]; return f.geoSahne({ noktalar: { O: [0, 0], P: [v.d, 0], A }, kenarlar: [["O", "A"], ["A", "P"], { s: ["O", "P"], kesik: true }], cemberler: [{ m: "O", r: v.r }], acilar: [{ k: ["O", "A", "P"], dik: true }], etiket: [{ s: ["O", "A"], et: String(v.r) }, { s: ["O", "P"], et: String(v.d), taraf: -1 }, { s: ["A", "P"], et: "?" }], w: 300, h: 210 }); },
      (v, f) => { const ta = [80, 190, 280, 350], kose = (t1, t2) => { const m = ((t1 + t2) / 2) * rad, h = ((t2 - t1) / 2) * rad; return [Math.cos(m) / Math.cos(h), Math.sin(m) / Math.cos(h)]; }; return f.geoSahne({ noktalar: { A: kose(ta[0], ta[1]), B: kose(ta[1], ta[2]), C: kose(ta[2], ta[3]), D: kose(ta[3] - 360, ta[0]), _O: [0, 0] }, kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]], cemberler: [{ m: "_O", r: 1 }], etiket: [{ s: ["A", "B"], et: String(v.w + v.x0) }, { s: ["B", "C"], et: String(v.x0 + v.y) }, { s: ["C", "D"], et: String(v.y + v.z) }, { s: ["D", "A"], et: "?" }], w: 280, h: 230 }); },
      (v, f) => { const d = 1 / Math.sin((v.al / 2) * rad), b = (90 - v.al / 2) * rad; return f.geoSahne({ noktalar: { O: [0, 0], P: [d, 0], A: [Math.cos(b), Math.sin(b)], B: [Math.cos(b), -Math.sin(b)] }, kenarlar: [["P", "A"], ["P", "B"], { s: ["O", "A"], kesik: true }, { s: ["O", "B"], kesik: true }], cemberler: [{ m: "O", r: 1 }], acilar: [{ k: ["A", "P", "B"], et: v.al + "°" }, { k: ["A", "O", "B"], et: "?" }], w: 300, h: 210 }); },
      (v, f) => { const r = (v.a + v.b - v.c) / 2; return f.geoSahne({ noktalar: { B: [0, 0], C: [v.a, 0], A: [0, v.b], _I: [r, r], _T: [r, 0] }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["_I", "_T"], kesik: true }], cemberler: [{ m: "_I", r }], acilar: [{ k: ["C", "B", "A"], dik: true }], etiket: [{ s: ["B", "C"], et: String(v.a) }, { s: ["A", "B"], et: String(v.b) }, { s: ["C", "A"], et: String(v.c) }], yazi: [{ p: [r + 0.45 * v.a / 8, r * 0.45], et: "r" }], w: 280, h: 230 }); },
    ],
    "mat-11-cember-koordinat": [
      (v, f) => f.geoSahne({ noktalar: { _M: [v.a, v.b], _P: [v.a + v.ox, v.b + v.oy] }, kenarlar: [{ s: ["_M", "_P"], kesik: true }], cemberler: [{ m: "_M", r: v.r }], isaret: ["_M", "_P"], eksen: { xmin: Math.min(0, v.a - v.r) - 1, xmax: Math.max(0, v.a + v.r) + 1, ymin: Math.min(0, v.b - v.r) - 1, ymax: Math.max(0, v.b + v.r) + 1 }, yazi: [{ p: [v.a - (v.ox > 0 ? 1 : -1) * 1.6, v.b - 0.9], et: "M" + nk(v.a, v.b) }, { p: [v.a + v.ox, v.b + v.oy + (v.oy > 0 ? 0.9 : -0.9)], et: nk(v.a + v.ox, v.b + v.oy) }], w: 280, h: 240 }),
      (v, f) => f.geoSahne({ noktalar: { _M: [v.a, v.b] }, cemberler: [{ m: "_M", r: v.r, dolgu: true }], isaret: ["_M"], eksen: { xmin: -1, xmax: v.a + v.r + 1, ymin: -1, ymax: v.b + v.r + 1 }, w: 260, h: 240 }),
      (v, f) => f.geoSahne({ noktalar: { _M: [v.a, v.b], _T: [v.a, 0] }, kenarlar: [{ s: ["_M", "_T"], kesik: true }], cemberler: [{ m: "_M", r: v.b }], isaret: ["_M", "_T"], eksen: { xmin: -1, xmax: v.a + v.b + 1, ymin: -1, ymax: 2 * v.b + 1 }, yazi: [{ p: [v.a + 1.4, v.b + 0.5], et: "M" + nk(v.a, v.b) }], w: 260, h: 240 }),
      (v, f) => f.geoSahne({ noktalar: { _M: [v.a, v.b], A: [v.a - v.h, 0], B: [v.a + v.h, 0] }, kenarlar: [["A", "B"]], cemberler: [{ m: "_M", r: v.r }], isaret: ["_M"], eksen: { xmin: Math.min(0, v.a - v.r) - 1, xmax: Math.max(0, v.a + v.r) + 1, ymin: Math.min(0, v.b - v.r) - 1, ymax: v.b + v.r + 1 }, yazi: [{ p: [v.a, v.b + 1], et: "M" + nk(v.a, v.b) }], konum: { A: [-10, 12], B: [10, 12] }, w: 280, h: 250 }),
      (v, f) => f.geoSahne({ noktalar: { _M: [v.a, v.b], A: [v.a - v.h, 0], B: [v.a + v.h, 0] }, dolgu: [{ p: ["A", "B", "_M"], cls: "liq2" }], kenarlar: [["A", "_M"], ["B", "_M"]], cemberler: [{ m: "_M", r: v.r }], eksen: { xmin: Math.min(0, v.a - v.r) - 1, xmax: Math.max(0, v.a + v.r) + 1, ymin: Math.min(0, v.b - v.r) - 1, ymax: v.b + v.r + 1 }, yazi: [{ p: [v.a, v.b + 1], et: "M" + nk(v.a, v.b) }], konum: { A: [-10, 12], B: [10, 12] }, w: 280, h: 250 }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Teğet parçaları ----------
  add({
    id: "mat-11-cember-teget", topic: "mat-geometri", level: 2,
    ...K({ x: { min: 1, max: 9 }, y: { min: 1, max: 9 }, z: { min: 1, max: 9 }, d1: "y", d2: "z", d3: "x + y + z", d4: "x + 1" }, ["x + y > z", "y + z > x", "x + z > y"],
      T("Şekilde ABC üçgeninin iç teğet çemberi çizilmiştir. |AB| = {=x+y}, |BC| = {=y+z} ve |CA| = {=x+z} birim olduğuna göre A köşesinden çembere çizilen teğet parçasının uzunluğu kaç birimdir?",
        "The incircle of triangle ABC is drawn. If |AB| = {=x+y}, |BC| = {=y+z} and |CA| = {=x+z}, how long is the tangent segment from vertex A to the circle?",
        "Der Inkreis des Dreiecks ABC ist eingezeichnet. Mit |AB| = {=x+y}, |BC| = {=y+z} und |CA| = {=x+z}: Wie lang ist der Tangentenabschnitt von A an den Kreis?"),
      S(["Bir noktadan çembere çizilen iki teğet parçası eşittir: A, B ve C'den çizilenlere t, u, v diyelim.", "t + u = {=x+y}, u + v = {=y+z}, t + v = {=x+z}; toplayınca t + u + v = {=x+y+z}.", "t = {=x+y+z} − {=y+z} = {x}."],
        ["The two tangent segments from one point to a circle are equal: call those from A, B and C t, u, v.", "t + u = {=x+y}, u + v = {=y+z}, t + v = {=x+z}; adding gives t + u + v = {=x+y+z}.", "t = {=x+y+z} − {=y+z} = {x}."],
        ["Die beiden Tangentenabschnitte von einem Punkt sind gleich lang: die von A, B und C heißen t, u, v.", "t + u = {=x+y}, u + v = {=y+z}, t + v = {=x+z}; addiert t + u + v = {=x+y+z}.", "t = {=x+y+z} − {=y+z} = {x}."])),
    // Kurgular: iç teğet çemberde teğet parçası, dış noktadan teğet boyu, teğetler dörtgeni, teğetler arası açı, dik üçgende iç teğet yarıçapı
    scenarios: [
      {},
      K({ j: { min: 1, max: 7 }, r: "pick(j, 3, 5, 6, 8, 7, 9, 12)", x: "pick(j, 4, 12, 8, 15, 24, 12, 16)", d: "pick(j, 5, 13, 10, 17, 25, 15, 20)", d1: "d - r", d2: "x + 1", d3: "d + r", d4: "r + 1" }, [],
        T("Şekilde O merkezli çemberin yarıçapı {r} birimdir. Çemberin dışındaki P noktasının merkeze uzaklığı {d} birim olduğuna göre P'den çembere çizilen PA teğet parçası kaç birimdir?",
          "The circle with centre O has radius {r}. Point P outside it is {d} units from the centre. How long is the tangent segment PA?",
          "Der Kreis um O hat den Radius {r}. Der Punkt P außerhalb ist {d} vom Mittelpunkt entfernt. Wie lang ist der Tangentenabschnitt PA?"),
        S(["Teğet, değme noktasındaki yarıçapa diktir: OAP dik üçgen.", "|PA|² = |OP|² − |OA|² = {=d*d} − {=r*r} = {=x*x}.", "|PA| = {x}."],
          ["The tangent is perpendicular to the radius at the point of contact: OAP is a right triangle.", "|PA|² = |OP|² − |OA|² = {=d*d} − {=r*r} = {=x*x}.", "|PA| = {x}."],
          ["Die Tangente steht senkrecht auf dem Berührradius: OAP ist rechtwinklig.", "|PA|² = |OP|² − |OA|² = {=d*d} − {=r*r} = {=x*x}.", "|PA| = {x}."])),
      K({ w: { min: 1, max: 8 }, x0: { min: 1, max: 8 }, y: { min: 1, max: 8 }, z: { min: 1, max: 8 }, x: "z + w", d1: "w + 2 * x0 + y - z", d2: "x0 + y", d3: "w + x0 + y + z", d4: "z + w + 1" }, ["d2 != x"],
        T("Şekildeki ABCD dörtgeninin bütün kenarları çembere teğettir. |AB| = {=w+x0}, |BC| = {=x0+y} ve |CD| = {=y+z} birim olduğuna göre |DA| kaç birimdir?",
          "All sides of quadrilateral ABCD touch the circle. If |AB| = {=w+x0}, |BC| = {=x0+y} and |CD| = {=y+z}, how long is |DA|?",
          "Alle Seiten des Vierecks ABCD berühren den Kreis. Mit |AB| = {=w+x0}, |BC| = {=x0+y} und |CD| = {=y+z}: Wie lang ist |DA|?"),
        S(["Her köşeden çizilen iki teğet parçası eşit olduğundan karşılıklı kenarların toplamları eşittir: |AB| + |CD| = |BC| + |DA|.", "{=w+x0} + {=y+z} = {=x0+y} + |DA|.", "|DA| = {=w+x0+y+z} − {=x0+y} = {x}."],
          ["The two tangent segments from each vertex are equal, so opposite sides have equal sums: |AB| + |CD| = |BC| + |DA|.", "{=w+x0} + {=y+z} = {=x0+y} + |DA|.", "|DA| = {=w+x0+y+z} − {=x0+y} = {x}."],
          ["Von jeder Ecke sind die beiden Tangentenabschnitte gleich, also sind die Summen gegenüberliegender Seiten gleich: |AB| + |CD| = |BC| + |DA|.", "{=w+x0} + {=y+z} = {=x0+y} + |DA|.", "|DA| = {=w+x0+y+z} − {=x0+y} = {x}."])),
      K({ al: { values: [30, 40, 50, 60, 70, 80] }, x: "180 - al", d1: "al", d2: "90 - al / 2", d3: "180 - al / 2", d4: "2 * al" }, ["d2 != d1"],
        T("Şekilde P noktasından O merkezli çembere PA ve PB teğetleri çizilmiştir. m(APB) = {al}° olduğuna göre m(AOB) kaç derecedir?",
          "Tangents PA and PB are drawn from P to the circle with centre O. If angle APB is {al}°, what is angle AOB in degrees?",
          "Von P aus sind die Tangenten PA und PB an den Kreis um O gezeichnet. Ist der Winkel APB {al}°, wie groß ist der Winkel AOB?"),
        S(["OA ⟂ PA ve OB ⟂ PB olduğundan A ve B köşelerindeki açılar 90°'dir.", "PAOB dörtgeninin iç açıları toplamı 360°: m(AOB) = 360° − 90° − 90° − {al}°.", "m(AOB) = {x}°."],
          ["OA ⟂ PA and OB ⟂ PB, so the angles at A and B are 90°.", "The angles of quadrilateral PAOB add up to 360°: AOB = 360° − 90° − 90° − {al}°.", "AOB = {x}°."],
          ["OA ⟂ PA und OB ⟂ PB, also sind die Winkel bei A und B je 90°.", "Die Winkel im Viereck PAOB ergeben 360°: AOB = 360° − 90° − 90° − {al}°.", "AOB = {x}°."]), { unit: "°" }),
      K({ j: { min: 1, max: 8 }, a: "pick(j, 3, 6, 5, 9, 8, 12, 7, 20)", b: "pick(j, 4, 8, 12, 12, 15, 16, 24, 21)", c: "pick(j, 5, 10, 13, 15, 17, 20, 25, 29)", x: "(a + b - c) / 2", d1: "(a + b - c) / 2 + 1", d2: "a + b - c", d3: "c - (a + b - c) / 2", d4: "a - (a + b - c) / 2" }, [],
        T("Şekildeki ABC dik üçgeninde dik kenarlar {a} ve {b}, hipotenüs {c} birimdir. Üçgenin iç teğet çemberinin yarıçapı r kaç birimdir?",
          "In right triangle ABC the legs are {a} and {b} and the hypotenuse is {c}. What is the radius r of its incircle?",
          "Im rechtwinkligen Dreieck ABC sind die Katheten {a} und {b}, die Hypotenuse {c}. Wie groß ist der Inkreisradius r?"),
        S(["Dik köşede iç teğet çember, kenarı r olan bir kare oluşturur: dik köşeden teğet parçaları r'dir.", "Hipotenüs, öteki iki köşeden çizilen teğet parçalarının toplamıdır: ({a} − r) + ({b} − r) = {c}.", "2r = {a} + {b} − {c} ⇒ r = {x}."],
          ["At the right angle the incircle forms a square of side r: the tangent segments from that corner are r.", "The hypotenuse is the sum of the tangent segments from the other two corners: ({a} − r) + ({b} − r) = {c}.", "2r = {a} + {b} − {c} ⇒ r = {x}."],
          ["Am rechten Winkel bildet der Inkreis ein Quadrat der Seite r: die Tangentenabschnitte dort sind r.", "Die Hypotenuse ist die Summe der Abschnitte von den beiden anderen Ecken: ({a} − r) + ({b} − r) = {c}.", "2r = {a} + {b} − {c} ⇒ r = {x}."])),
    ],
  });

  // ---------- 2) Koordinat düzleminde çember ----------
  add({
    id: "mat-11-cember-koordinat", topic: "mat-analitik", level: 2,
    ...K({ a: { min: -3, max: 3 }, b: { min: -3, max: 3 }, j: { min: 1, max: 6 }, ox: "pick(j, 3, 4, -3, 6, -8, 5)", oy: "pick(j, 4, -3, 4, 8, 6, 12)", r: "pick(j, 5, 5, 5, 10, 10, 13)", x: "r * r", d1: "r", d2: "abs(ox) + abs(oy)", d3: "r * r + 1", d4: "2 * r" }, [],
      T("Şekildeki çemberin merkezi M({a}, {b}) noktasıdır ve çember ({=a+ox}, {=b+oy}) noktasından geçer. Çemberin denklemi (x − a)² + (y − b)² = r² biçiminde yazılırsa r² kaçtır?",
        "The circle has centre M({a}, {b}) and passes through ({=a+ox}, {=b+oy}). If its equation is written as (x − a)² + (y − b)² = r², what is r²?",
        "Der Kreis hat den Mittelpunkt M({a}, {b}) und geht durch ({=a+ox}, {=b+oy}). Schreibt man seine Gleichung als (x − a)² + (y − b)² = r², wie groß ist r²?"),
      S(["Yarıçap, merkezden çember üzerindeki noktaya uzaklıktır.", "r² = ({=a+ox} − {a})² + ({=b+oy} − {b})² = {=ox*ox} + {=oy*oy}.", "r² = {x}."],
        ["The radius is the distance from the centre to a point on the circle.", "r² = ({=a+ox} − {a})² + ({=b+oy} − {b})² = {=ox*ox} + {=oy*oy}.", "r² = {x}."],
        ["Der Radius ist der Abstand vom Mittelpunkt zu einem Kreispunkt.", "r² = ({=a+ox} − {a})² + ({=b+oy} − {b})² = {=ox*ox} + {=oy*oy}.", "r² = {x}."])),
    // Kurgular: merkez ve noktadan r², genel denklemden yarıçap, x eksenine teğet çemberin sabit terimi, x ekseninde kiriş, kiriş üçgeninin alanı
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, r: { min: 1, max: 5 }, c: "a * a + b * b - r * r", x: "r", d1: "r * r", d2: "a + b", d3: "r + 1", d4: "c" }, ["c > 0", "r < a", "r < b"],
        T("Şekilde denklemi x² + y² − {=2*a}x − {=2*b}y + {c} = 0 olan çember gösterilmiştir. Çemberin yarıçapı kaç birimdir?",
          "The figure shows the circle x² + y² − {=2*a}x − {=2*b}y + {c} = 0. What is its radius?",
          "Die Abbildung zeigt den Kreis x² + y² − {=2*a}x − {=2*b}y + {c} = 0. Wie groß ist sein Radius?"),
        S(["Tam kareye tamamlayalım: (x − {a})² + (y − {b})² = {=a*a} + {=b*b} − {c}.", "r² = {=r*r}.", "r = {x}."],
          ["Complete the squares: (x − {a})² + (y − {b})² = {=a*a} + {=b*b} − {c}.", "r² = {=r*r}.", "r = {x}."],
          ["Quadratische Ergänzung: (x − {a})² + (y − {b})² = {=a*a} + {=b*b} − {c}.", "r² = {=r*r}.", "r = {x}."])),
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, x: "a * a", d1: "b * b", d2: "a * a + b * b", d3: "2 * a", d4: "a * a + 2 * b" }, ["a != b"],
        T("Şekildeki çemberin merkezi ({a}, {b}) noktasıdır ve çember x eksenine teğettir. Çemberin denklemi x² + y² + Dx + Ey + F = 0 biçiminde yazılırsa F kaçtır?",
          "The circle has centre ({a}, {b}) and touches the x axis. If its equation is written as x² + y² + Dx + Ey + F = 0, what is F?",
          "Der Kreis hat den Mittelpunkt ({a}, {b}) und berührt die x-Achse. Schreibt man seine Gleichung als x² + y² + Dx + Ey + F = 0, wie groß ist F?"),
        S(["x eksenine teğet olduğundan yarıçap, merkezin x eksenine uzaklığıdır: r = {b}.", "(x − {a})² + (y − {b})² = {=b*b} açılınca sabit terim {=a*a} + {=b*b} − {=b*b} olur.", "F = {x}."],
          ["It touches the x axis, so the radius is the centre's distance to that axis: r = {b}.", "Expanding (x − {a})² + (y − {b})² = {=b*b} leaves the constant {=a*a} + {=b*b} − {=b*b}.", "F = {x}."],
          ["Er berührt die x-Achse, also ist der Radius der Abstand des Mittelpunkts zur Achse: r = {b}.", "Ausmultipliziert bleibt aus (x − {a})² + (y − {b})² = {=b*b} die Konstante {=a*a} + {=b*b} − {=b*b}.", "F = {x}."])),
      K({ a: { min: -3, max: 3 }, j: { min: 1, max: 5 }, b: "pick(j, 3, 4, 5, 6, 8)", h: "pick(j, 4, 3, 12, 8, 6)", r: "pick(j, 5, 5, 13, 10, 10)", x: "2 * h", d1: "h", d2: "2 * r", d3: "r + b", d4: "2 * h + 2" }, [],
        T("Merkezi ({a}, {b}) ve yarıçapı {r} birim olan şekildeki çember x eksenini A ve B noktalarında kesiyor. |AB| kaç birimdir?",
          "The circle with centre ({a}, {b}) and radius {r} cuts the x axis at A and B. How long is |AB|?",
          "Der Kreis mit Mittelpunkt ({a}, {b}) und Radius {r} schneidet die x-Achse in A und B. Wie lang ist |AB|?"),
        S(["Merkezden x eksenine inen dikme kirişi ortalar; dikmenin boyu {b}.", "Yarım kiriş² = {r}² − {b}² = {=h*h} ⇒ yarım kiriş {h}.", "|AB| = 2 · {h} = {x}."],
          ["The perpendicular from the centre to the x axis bisects the chord; its length is {b}.", "Half-chord² = {r}² − {b}² = {=h*h} ⇒ half-chord {h}.", "|AB| = 2 · {h} = {x}."],
          ["Das Lot vom Mittelpunkt auf die x-Achse halbiert die Sehne; es ist {b} lang.", "Halbe Sehne² = {r}² − {b}² = {=h*h} ⇒ halbe Sehne {h}.", "|AB| = 2 · {h} = {x}."])),
      K({ a: { min: -3, max: 3 }, j: { min: 1, max: 5 }, b: "pick(j, 3, 4, 5, 6, 8)", h: "pick(j, 4, 3, 12, 8, 6)", r: "pick(j, 5, 5, 13, 10, 10)", x: "h * b", d1: "2 * h * b", d2: "r * b", d3: "h * r", d4: "h * b + b" }, [],
        T("Merkezi M({a}, {b}) ve yarıçapı {r} birim olan çember x eksenini A ve B noktalarında kesiyor. Şekildeki AMB üçgeninin alanı kaç birimkaredir?",
          "The circle with centre M({a}, {b}) and radius {r} cuts the x axis at A and B. What is the area of triangle AMB?",
          "Der Kreis mit Mittelpunkt M({a}, {b}) und Radius {r} schneidet die x-Achse in A und B. Wie groß ist der Flächeninhalt des Dreiecks AMB?"),
        S(["Üçgenin yüksekliği M'nin x eksenine uzaklığıdır: {b}.", "Yarım kiriş = √({r}² − {b}²) = {h}, taban |AB| = {=2*h}.", "Alan = {=2*h} · {b} / 2 = {x}."],
          ["The height of the triangle is M's distance to the x axis: {b}.", "Half-chord = √({r}² − {b}²) = {h}, so the base |AB| = {=2*h}.", "Area = {=2*h} · {b} / 2 = {x}."],
          ["Die Höhe des Dreiecks ist der Abstand von M zur x-Achse: {b}.", "Halbe Sehne = √({r}² − {b}²) = {h}, also Grundseite |AB| = {=2*h}.", "Fläche = {=2*h} · {b} / 2 = {x}."])),
    ],
  });
})();
