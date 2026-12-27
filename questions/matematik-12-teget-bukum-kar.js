// MATEMATİK · 12. sınıf (Maarif MAT.12 Çember ve Daire, Türev): çemberde teğet–kiriş açısı ile yay, merkez ve çevre
// açılar; üçüncü dereceden fonksiyonda büküm noktası ve ikinci türev; bir atölyenin kâr parabolünde türevle en büyük kâr
// (şekilli) (#281). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-teget-bukum-kar.js çemberi koordinatla kurup açıları vektörlerle ölçerek, fonksiyonların
// türevlerini sayısal olarak alıp işaret değişimini arayarak, kârı tam sayılarda tek tek deneyerek bağımsız olarak hesaplar.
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
  // çember, A'da yatay teğet, teğet–kiriş açısı th (derece)
  const tegetKiris = (f, th, o = {}) => {
    const s = f.svg(320, 214), cx = 160, cy = 96, r = 72, P = (deg, rr = r) => [cx + rr * Math.cos(rad(deg)), cy - rr * Math.sin(rad(deg))];
    const A = P(-90), B = P(-90 + 2 * th);
    s.add(f.circle(cx, cy, r, "liq"), f.circle(cx, cy, r, "ln"), f.line(30, A[1], 290, A[1], "ln"), f.line(A[0], A[1], B[0], B[1], "ln thick"));
    s.add(f.path(`M${A[0] + 26},${A[1]} A26,26 0 0,0 ${A[0] + 26 * Math.cos(rad(th))},${A[1] - 26 * Math.sin(rad(th))}`, "thin"));
    s.add(f.text(A[0] + 30 * Math.cos(rad(th / 2)), A[1] - 30 * Math.sin(rad(th / 2)) - 2, o.tl, { size: 11, cls: "b", a: "start", halo: true }));
    s.add(f.dot(A[0], A[1]), f.dot(B[0], B[1]), f.text(A[0], A[1] + 14, "A", { size: 11, cls: "b" }));
    const bl = P(-90 + 2 * th, r + 12); s.add(f.text(bl[0], bl[1], "B", { size: 11, cls: "b" }));
    if (o.yay) { const m = P(-90 + th, r + 16); s.add(f.text(m[0], m[1], o.yay, { size: 11, cls: "b", halo: true })); }
    if (o.merkez) { s.add(f.dot(cx, cy), f.line(cx, cy, A[0], A[1], "dash"), f.line(cx, cy, B[0], B[1], "dash"), f.text(cx - 10, cy - 6, "O", { size: 11, cls: "b", a: "end" })); if (o.ml) s.add(f.text(cx + 14 * Math.cos(rad(-90 + th)), cy - 14 * Math.sin(rad(-90 + th)) - 10, o.ml, { size: 11, cls: "b", halo: true })); }
    if (o.oab) { const md = (th + 90) / 2; s.add(f.text(A[0] + 34 * Math.cos(rad(md)), A[1] - 34 * Math.sin(rad(md)), "?", { size: 12, cls: "b", halo: true }), f.text(308, 22, o.oab, { size: 11, cls: "b", a: "end" })); }
    if (o.cevre) { const C = P(90 + th); s.add(f.line(A[0], A[1], C[0], C[1], "dash"), f.line(B[0], B[1], C[0], C[1], "dash"), f.dot(C[0], C[1]), f.text(C[0], C[1] - 10, "C", { size: 11, cls: "b" })); }
    if (o.kucuk) { const D = P(-90 + th), dl = P(-90 + th, r + 12); s.add(f.line(A[0], A[1], D[0], D[1], "dash"), f.line(B[0], B[1], D[0], D[1], "dash"), f.dot(D[0], D[1]), f.text(dl[0], dl[1], "D", { size: 11, cls: "b" }), f.text(308, 22, o.kucuk, { size: 11, cls: "b", a: "end" })); }
    return s;
  };
  // dış noktadan iki teğet: APB = 2q
  const ikiTeget = (f, q) => {
    const s = f.svg(320, 214), r = Math.min(78, 150 * Math.sin(rad(q))), d = r / Math.sin(rad(q)), cx = 44 + r, cy = 104, Px = cx + d;
    const A = [cx + r * Math.cos(rad(90 - q)), cy - r * Math.sin(rad(90 - q))], B = [A[0], 2 * cy - A[1]];
    s.add(f.circle(cx, cy, r, "liq"), f.circle(cx, cy, r, "ln"), f.line(Px, cy, A[0], A[1], "ln"), f.line(Px, cy, B[0], B[1], "ln"), f.line(A[0], A[1], B[0], B[1], "ln thick"));
    s.add(f.dot(A[0], A[1]), f.dot(B[0], B[1]), f.dot(Px, cy), f.text(A[0], A[1] - 10, "A", { size: 11, cls: "b" }), f.text(B[0], B[1] + 16, "B", { size: 11, cls: "b" }), f.text(Px + 10, cy, "P", { size: 11, cls: "b", a: "start" }));
    s.add(f.text(308, 22, "APB = " + 2 * q + "°", { size: 11, cls: "b", a: "end" }), f.text(A[0] + 12, A[1] + 22, "?", { size: 12, cls: "b", a: "start", halo: true }));
    return s;
  };
  // fonksiyon grafiği
  const grafik = (f, fn, x0, x1, o = {}) => {
    const s = f.svg(320, 214), N = 80, xs = [], ys = [];
    for (let i = 0; i <= N; i++) { const x = x0 + ((x1 - x0) * i) / N; xs.push(x); ys.push(fn(x)); }
    let y0 = Math.min(0, ...ys), y1 = Math.max(0, ...ys); const pad = (y1 - y0) * 0.08 || 1; y0 -= pad; y1 += pad;
    const X = (x) => 30 + ((x - x0) / (x1 - x0)) * 270, Y = (y) => 196 - ((y - y0) / (y1 - y0)) * 180;
    s.add(f.arrow(24, Y(0), 312, Y(0), "thin"), f.text(312, Y(0) + 13, "x", { size: 11, a: "end" }));
    if (x0 <= 0 && 0 <= x1) s.add(f.arrow(X(0), 204, X(0), 8, "thin"), f.text(X(0) - 6, 14, "y", { size: 11, a: "end" }));
    s.add(f.polyline(xs.map((x, i) => [X(x), Y(ys[i])]), "plot"));
    (o.dikey || []).forEach((x) => s.add(f.line(X(x), Y(0), X(x), Y(fn(x)), "dash")));
    if (o.teget) { const [a, m] = o.teget, w = (x1 - x0) * 0.22; s.add(f.line(X(a - w), Y(fn(a) - m * w), X(a + w), Y(fn(a) + m * w), "acc")); }
    (o.nokta || []).forEach(([x, et]) => { s.add(f.dot(X(x), Y(fn(x)))); if (et) s.add(f.text(X(x) + 8, Y(fn(x)) - 10, et, { size: 11, cls: "b", a: "start", halo: true })); });
    if (o.alt) s.add(o.altta ? f.text(290, 207, o.alt, { size: 11, cls: "mut", a: "end" }) : f.text(308, 26, o.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };

  const SEKIL = {
    "mat-12-teget-kiris-aci": [
      (v, f) => tegetKiris(f, v.th, { tl: "?", yay: v.yay + "°" }),
      (v, f) => tegetKiris(f, v.th, { tl: v.th + "°", merkez: true, ml: "?" }),
      (v, f) => tegetKiris(f, v.th, { tl: v.th + "°", merkez: true, oab: L(f, "OAB = ?", "OAB = ?", "OAB = ?") }),
      (v, f) => ikiTeget(f, v.q),
      (v, f) => tegetKiris(f, v.th, { tl: v.th + "°", kucuk: "ADB = ?" }),
    ],
    "mat-12-bukum-grafik": [
      (v, f) => grafik(f, (x) => (x - v.p) ** 3 + v.m * (x - v.p) + v.q, v.p - 2.4, v.p + 2.4, { nokta: [[v.p, L(f, "büküm", "inflection", "Wendepunkt")]] }),
      (v, f) => grafik(f, (x) => (x - v.p) ** 3 + v.m * (x - v.p) + v.q, v.p - 2.4, v.p + 2.4, { nokta: [[v.p, "(" + v.p + ", ?)"]], dikey: [v.p] }),
      (v, f) => grafik(f, (x) => (x - v.p) ** 3 + v.m * (x - v.p) + v.q, v.p - 2.4, v.p + 2.4, { nokta: [[v.p]], altta: true, alt: L(f, "f''(x) > 0 nerede?", "where is f''(x) > 0?", "wo ist f''(x) > 0?") }),
      (v, f) => grafik(f, (x) => (x - v.p) ** 3 + v.m * (x - v.p) + v.q, v.p - 2.4, v.p + 2.4, { nokta: [[v.p]], teget: [v.p, v.m], altta: true, alt: L(f, "eğim = ?", "slope = ?", "Steigung = ?") }),
      (v, f) => grafik(f, (x) => -(x ** 3) + 3 * v.p * x * x + v.C5 * x + v.D5, v.p - 2.6, v.p + 2.6, { nokta: [[v.p, L(f, "büküm: x = " + v.p, "inflection: x = " + v.p, "Wendepunkt: x = " + v.p)]] }),
    ],
    "mat-12-kar-maks": [
      (v, f) => grafik(f, (x) => -v.a * x * x + v.b * x - v.c, 0, 2 * v.t + 1, { nokta: [[v.t, L(f, "en büyük kâr", "max profit", "max. Gewinn")]], dikey: [v.t] }),
      (v, f) => grafik(f, (x) => -v.a * x * x + v.b * x - v.c, 0, 2 * v.t + 1, { nokta: [[v.t, "K = ?"]] }),
      (v, f) => grafik(f, (x) => (v.P - v.cc) * x - v.kk * x * x, 0, 2 * v.t + 1, { nokta: [[v.t, "?"]], alt: L(f, "fiyat " + v.P + " TL", "price " + v.P + " TL", "Preis " + v.P + " TL") }),
      (v, f) => grafik(f, (x) => -v.a * (x - v.r1) * (x - v.r2), 0, v.r2 + 2, { nokta: [[v.r1, "?"], [v.r2]], alt: L(f, "kâr ≥ 0", "profit ≥ 0", "Gewinn ≥ 0") }),
      (v, f) => grafik(f, (x) => -v.a * x * x + v.b * x - v.c, 0, 2 * v.t + 1, { nokta: [[v.x0]], teget: [v.x0, v.b - 2 * v.a * v.x0], alt: L(f, "K'(" + v.x0 + ") = ?", "P'(" + v.x0 + ") = ?", "G'(" + v.x0 + ") = ?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Teğet–kiriş açısı ----------
  const TK = { th: { min: 32, max: 75 }, yay: "2 * th" };
  add({
    id: "mat-12-teget-kiris-aci", topic: "mat-geometri", level: 1,
    ...K({ ...TK, x: "th", d1: "2 * th", d2: "180 - th", d3: "90 - th", d4: "180 - 2 * th" }, [],
      T("Şekilde çembere A noktasında teğet olan doğru ve AB kirişi verilmiştir. Teğet ile kiriş arasında kalan AB yayının ölçüsü {yay}° olduğuna göre teğet ile kiriş arasındaki açı kaç derecedir?",
        "The figure shows the tangent to the circle at A and the chord AB. The arc AB lying between the tangent and the chord measures {yay}°. What is the angle between the tangent and the chord, in degrees?",
        "Die Abbildung zeigt die Tangente an den Kreis in A und die Sehne AB. Der Bogen AB zwischen Tangente und Sehne misst {yay}°. Wie groß ist der Winkel zwischen Tangente und Sehne, in Grad?"),
      S(["Teğet–kiriş açısı, gördüğü yayın yarısına eşittir.", "Açı = {yay}° / 2.", "Açı = {x}°."],
        ["A tangent–chord angle is half the arc it cuts off.", "Angle = {yay}° / 2.", "Angle = {x}°."],
        ["Ein Sehnen-Tangenten-Winkel ist halb so groß wie der eingeschlossene Bogen.", "Winkel = {yay}° / 2.", "Winkel = {x}°."]), { unit: "°" }),
    // Kurgular: yaydan açı, merkez açı, OAB açısı, iki teğetten teğet–kiriş açısı, küçük yay üzerindeki çevre açı
    scenarios: [
      {},
      K({ ...TK, x: "2 * th", d1: "th", d2: "180 - 2 * th", d3: "180 - th", d4: "90 + th" }, [],
        T("Şekilde A noktasında çembere teğet olan doğru ile AB kirişi arasındaki açı {th}°'dir. O çemberin merkezi olduğuna göre AOB merkez açısı kaç derecedir?",
          "In the figure the angle between the tangent at A and the chord AB is {th}°. O is the centre of the circle. What is the central angle AOB, in degrees?",
          "In der Abbildung beträgt der Winkel zwischen der Tangente in A und der Sehne AB {th}°. O ist der Kreismittelpunkt. Wie groß ist der Mittelpunktswinkel AOB, in Grad?"),
        S(["Teğet–kiriş açısı gördüğü yayın yarısıdır: yay AB = 2 · {th}° = {=2*th}°.", "Merkez açı, gördüğü yaya eşittir.", "AOB = {x}°."],
          ["The tangent–chord angle is half its arc: arc AB = 2 · {th}° = {=2*th}°.", "A central angle equals its arc.", "AOB = {x}°."],
          ["Der Sehnen-Tangenten-Winkel ist halb so groß wie sein Bogen: Bogen AB = 2 · {th}° = {=2*th}°.", "Ein Mittelpunktswinkel ist so groß wie sein Bogen.", "AOB = {x}°."]), { unit: "°" }),
      K({ th: { min: 32, max: 70 }, x: "90 - th", d1: "th", d2: "2 * th", d3: "180 - 2 * th", d4: "90 + th" }, [],
        T("Çemberin A noktasındaki teğeti ile AB kirişi arasındaki açı {th}°'dir ve O çemberin merkezidir (şekil). OAB üçgeninde OAB açısı kaç derecedir?",
          "The tangent at A and the chord AB make an angle of {th}°, and O is the centre of the circle (figure). In triangle OAB, what is angle OAB, in degrees?",
          "Die Tangente in A und die Sehne AB bilden einen Winkel von {th}°, O ist der Kreismittelpunkt (Abbildung). Wie groß ist im Dreieck OAB der Winkel OAB, in Grad?"),
        S(["Yarıçap teğete diktir: OA ile teğet arasındaki açı 90°.", "Bu 90°, teğet–kiriş açısı ile OAB açısının toplamıdır.", "OAB = 90° − {th}° = {x}°."],
          ["The radius is perpendicular to the tangent: OA and the tangent make 90°.", "This 90° is the tangent–chord angle plus angle OAB.", "OAB = 90° − {th}° = {x}°."],
          ["Der Radius steht senkrecht auf der Tangente: OA und Tangente bilden 90°.", "Diese 90° setzen sich aus dem Sehnen-Tangenten-Winkel und dem Winkel OAB zusammen.", "OAB = 90° − {th}° = {x}°."]), { unit: "°", level: 2 }),
      K({ q: { min: 20, max: 40 }, ph: "2 * q", x: "90 - q", d1: "ph", d2: "180 - ph", d3: "q", d4: "90 + q" }, [],
        T("Şekilde P noktasından çembere çizilen iki teğet çembere A ve B noktalarında değmektedir. APB açısı {ph}° olduğuna göre PAB açısı kaç derecedir?",
          "In the figure the two tangents from P touch the circle at A and B. Angle APB is {ph}°. What is angle PAB, in degrees?",
          "In der Abbildung berühren die beiden Tangenten von P aus den Kreis in A und B. Der Winkel APB beträgt {ph}°. Wie groß ist der Winkel PAB, in Grad?"),
        S(["Dış noktadan çizilen teğet parçaları eşittir: |PA| = |PB|, üçgen ikizkenardır.", "Taban açıları eşit: PAB = PBA = (180° − {ph}°) / 2.", "PAB = {x}°."],
          ["Tangent segments from an outside point are equal: |PA| = |PB|, so the triangle is isosceles.", "The base angles are equal: PAB = PBA = (180° − {ph}°) / 2.", "PAB = {x}°."],
          ["Tangentenabschnitte von einem äußeren Punkt sind gleich lang: |PA| = |PB|, das Dreieck ist gleichschenklig.", "Die Basiswinkel sind gleich: PAB = PBA = (180° − {ph}°) / 2.", "PAB = {x}°."]), { unit: "°" }),
      K({ ...TK, th: { min: 45, max: 75 }, x: "180 - th", d1: "th", d2: "2 * th", d3: "90 + th", d4: "360 - 2 * th" }, [],
        T("A noktasındaki teğet ile AB kirişi arasındaki açı {th}°'dir. D noktası, teğet ile kiriş arasında kalan küçük AB yayı üzerindedir (şekil). ADB açısı kaç derecedir?",
          "The tangent at A and the chord AB make an angle of {th}°. Point D lies on the minor arc AB between the tangent and the chord (figure). What is angle ADB, in degrees?",
          "Die Tangente in A und die Sehne AB bilden einen Winkel von {th}°. Der Punkt D liegt auf dem kleinen Bogen AB zwischen Tangente und Sehne (Abbildung). Wie groß ist der Winkel ADB, in Grad?"),
        S(["Küçük yay AB = 2 · {th}° = {=2*th}°; büyük yay = 360° − {=2*th}° = {=360-2*th}°.", "D küçük yay üzerinde olduğu için ADB açısı büyük yayı görür.", "ADB = {=360-2*th}° / 2 = {x}°."],
          ["Minor arc AB = 2 · {th}° = {=2*th}°; major arc = 360° − {=2*th}° = {=360-2*th}°.", "D is on the minor arc, so angle ADB cuts off the major arc.", "ADB = {=360-2*th}° / 2 = {x}°."],
          ["Kleiner Bogen AB = 2 · {th}° = {=2*th}°; großer Bogen = 360° − {=2*th}° = {=360-2*th}°.", "D liegt auf dem kleinen Bogen, also schließt ADB den großen Bogen ein.", "ADB = {=360-2*th}° / 2 = {x}°."]), { unit: "°", level: 2 }),
    ],
  });

  // ---------- 2) Büküm noktası ----------
  const BK = { p: { min: 1, max: 5 }, m: { min: -12, max: 12 }, q: { min: 1, max: 12 }, B: "3 * p", C: "3 * p * p + m", Dd: "q - p * p * p - m * p" };
  const BKW = ["m != 0", "C > 0", "Dd > 0"];
  const FX = T("f(x) = x³ − {B}x² + {C}x + {Dd}", "f(x) = x³ − {B}x² + {C}x + {Dd}", "f(x) = x³ − {B}x² + {C}x + {Dd}");
  const fx = (t) => T(t.tr.replace("§", FX.tr), t.en.replace("§", FX.en), t.de.replace("§", FX.de));
  add({
    id: "mat-12-bukum-grafik", topic: "mat-analiz", grade: 11, level: 2,
    ...K({ ...BK, x: "p", d1: "3 * p", d2: "2 * p", d3: "p + 1", d4: "p + 2" }, BKW,
      fx(T("Grafiği şekilde verilen § fonksiyonunun büküm noktasının apsisi kaçtır?",
        "What is the x-coordinate of the inflection point of §, whose graph is shown?",
        "Welche x-Koordinate hat der Wendepunkt von §, deren Graph abgebildet ist?")),
      S(["f'(x) = 3x² − {=2*B}x + {C}.", "f''(x) = 6x − {=2*B}; büküm noktasında f''(x) = 0.", "6x = {=2*B} ⇒ x = {x}."],
        ["f'(x) = 3x² − {=2*B}x + {C}.", "f''(x) = 6x − {=2*B}; at the inflection point f''(x) = 0.", "6x = {=2*B} ⇒ x = {x}."],
        ["f'(x) = 3x² − {=2*B}x + {C}.", "f''(x) = 6x − {=2*B}; im Wendepunkt ist f''(x) = 0.", "6x = {=2*B} ⇒ x = {x}."])),
    // Kurgular: büküm apsisi, büküm ordinatı, içbükey yukarı en küçük tam sayı, bükümdeki teğet eğimi, katsayı bulma
    scenarios: [
      {},
      K({ ...BK, x: "q", d1: "Dd", d2: "p", d3: "q + 1", d4: "q + 2 * p" }, BKW,
        fx(T("Şekilde grafiği çizilen § fonksiyonunun büküm noktası ({p}, k) olduğuna göre k kaçtır?",
          "The inflection point of §, whose graph is drawn, is ({p}, k). What is k?",
          "Der Wendepunkt von §, deren Graph gezeichnet ist, ist ({p}, k). Wie groß ist k?")),
        S(["f''(x) = 6x − {=2*B} = 0 ⇒ büküm x = {p} için.", "k = f({p}) = {=p*p*p} − {=B*p*p} + {=C*p} + {Dd}.", "k = {x}."],
          ["f''(x) = 6x − {=2*B} = 0 ⇒ inflection at x = {p}.", "k = f({p}) = {=p*p*p} − {=B*p*p} + {=C*p} + {Dd}.", "k = {x}."],
          ["f''(x) = 6x − {=2*B} = 0 ⇒ Wendepunkt bei x = {p}.", "k = f({p}) = {=p*p*p} − {=B*p*p} + {=C*p} + {Dd}.", "k = {x}."])),
      K({ ...BK, p: { min: 2, max: 5 }, x: "p + 1", d1: "p", d2: "p - 1", d3: "3 * p", d4: "p + 2" }, BKW,
        fx(T("§ fonksiyonunun grafiği şekildedir. Grafiğin yukarı doğru bükük (konveks) olduğu, yani f''(x) > 0 olan en küçük tam sayı x değeri kaçtır?",
          "The graph of § is shown. What is the smallest integer x at which the graph is concave up, that is, f''(x) > 0?",
          "Der Graph von § ist abgebildet. Was ist die kleinste ganze Zahl x, an der der Graph linksgekrümmt ist, also f''(x) > 0 gilt?")),
        S(["f''(x) = 6x − {=2*B}.", "f''(x) > 0 ⇔ x > {p}.", "Bu koşulu sağlayan en küçük tam sayı {x}."],
          ["f''(x) = 6x − {=2*B}.", "f''(x) > 0 ⇔ x > {p}.", "The smallest integer that satisfies this is {x}."],
          ["f''(x) = 6x − {=2*B}.", "f''(x) > 0 ⇔ x > {p}.", "Die kleinste ganze Zahl dazu ist {x}."])),
      K({ ...BK, m: { min: 1, max: 12 }, x: "m", d1: "C", d2: "3 * p * p", d3: "q", d4: "m + 1" }, BKW,
        fx(T("Şekilde grafiği verilen § fonksiyonunun büküm noktasındaki teğetinin eğimi kaçtır?",
          "What is the slope of the tangent at the inflection point of §, whose graph is shown?",
          "Welche Steigung hat die Tangente im Wendepunkt von §, deren Graph abgebildet ist?")),
        S(["f''(x) = 6x − {=2*B} = 0 ⇒ büküm x = {p} için.", "f'(x) = 3x² − {=2*B}x + {C}.", "Eğim = f'({p}) = {=3*p*p} − {=2*B*p} + {C} = {x}."],
          ["f''(x) = 6x − {=2*B} = 0 ⇒ inflection at x = {p}.", "f'(x) = 3x² − {=2*B}x + {C}.", "Slope = f'({p}) = {=3*p*p} − {=2*B*p} + {C} = {x}."],
          ["f''(x) = 6x − {=2*B} = 0 ⇒ Wendepunkt bei x = {p}.", "f'(x) = 3x² − {=2*B}x + {C}.", "Steigung = f'({p}) = {=3*p*p} − {=2*B*p} + {C} = {x}."])),
      K({ p: { min: 1, max: 5 }, C5: { min: 1, max: 9 }, D5: { min: 1, max: 9 }, x: "3 * p", d1: "p", d2: "6 * p", d3: "2 * p", d4: "p + 3" }, [],
        T("f(x) = −x³ + ax² + {C5}x + {D5} fonksiyonunun grafiği şekilde verilmiştir. Büküm noktasının apsisi {p} olduğuna göre a kaçtır?",
          "The graph of f(x) = −x³ + ax² + {C5}x + {D5} is shown. Its inflection point has x-coordinate {p}. What is a?",
          "Der Graph von f(x) = −x³ + ax² + {C5}x + {D5} ist abgebildet. Der Wendepunkt hat die x-Koordinate {p}. Wie groß ist a?"),
        S(["f'(x) = −3x² + 2ax + {C5}; f''(x) = −6x + 2a.", "Bükümde f''({p}) = 0: −{=6*p} + 2a = 0.", "a = {x}."],
          ["f'(x) = −3x² + 2ax + {C5}; f''(x) = −6x + 2a.", "At the inflection point f''({p}) = 0: −{=6*p} + 2a = 0.", "a = {x}."],
          ["f'(x) = −3x² + 2ax + {C5}; f''(x) = −6x + 2a.", "Im Wendepunkt f''({p}) = 0: −{=6*p} + 2a = 0.", "a = {x}."])),
    ],
  });

  // ---------- 3) Kâr parabolü ----------
  const KR = { a: { min: 2, max: 5 }, t: { min: 3, max: 12 }, b: "2 * a * t", c: { min: 5, max: 60 } };
  const BTL = { tr: "bin TL", en: "thousand TL", de: "Tausend TL" };
  add({
    id: "mat-12-kar-maks", topic: "mat-analiz", level: 2,
    ...K({ ...KR, x: "t", d1: "b", d2: "2 * t", d3: "t + 1", d4: "t + 2" }, ["a * t * t > c"],
      T("Bir atölyenin günde x adet ürün satmasından elde ettiği kâr (bin TL) K(x) = −{a}x² + {b}x − {c} fonksiyonuyla veriliyor (şekil). Kârın en büyük olması için günde kaç adet ürün satılmalıdır?",
        "A workshop's profit (thousand TL) from selling x items a day is P(x) = −{a}x² + {b}x − {c} (figure). How many items a day give the greatest profit?",
        "Der Gewinn (Tausend TL) einer Werkstatt beim Verkauf von x Stück am Tag ist G(x) = −{a}x² + {b}x − {c} (Abbildung). Bei wie vielen Stück am Tag ist der Gewinn am größten?"),
      S(["En büyük değerde türev sıfırdır: K'(x) = −{=2*a}x + {b}.", "−{=2*a}x + {b} = 0.", "x = {b} / {=2*a} = {x} adet."],
        ["At the maximum the derivative is zero: P'(x) = −{=2*a}x + {b}.", "−{=2*a}x + {b} = 0.", "x = {b} / {=2*a} = {x} items."],
        ["Im Maximum ist die Ableitung null: G'(x) = −{=2*a}x + {b}.", "−{=2*a}x + {b} = 0.", "x = {b} / {=2*a} = {x} Stück."])),
    // Kurgular: en iyi adet, en büyük kâr, fiyat–maliyet modelinden en büyük kâr, zarar etmeme sınırı, marjinal kâr
    scenarios: [
      {},
      K({ ...KR, x: "a * t * t - c", d1: "a * t * t", d2: "b * t - c", d3: "a * t * t + c", d4: "a * t * t - c + t" }, ["a * t * t > c"],
        T("Şekilde grafiği verilen kâr fonksiyonu K(x) = −{a}x² + {b}x − {c} (bin TL) olup x günlük satış adedidir. Atölyenin elde edebileceği en büyük günlük kâr kaç bin TL'dir?",
          "The profit function shown is P(x) = −{a}x² + {b}x − {c} (thousand TL), where x is the number sold per day. What is the greatest daily profit the workshop can make, in thousand TL?",
          "Die abgebildete Gewinnfunktion ist G(x) = −{a}x² + {b}x − {c} (Tausend TL), x ist die Tagesverkaufszahl. Wie groß ist der größte Tagesgewinn, in Tausend TL?"),
        S(["K'(x) = −{=2*a}x + {b} = 0 ⇒ x = {t}.", "K({t}) = −{a} · {=t*t} + {b} · {t} − {c}.", "En büyük kâr = {x} bin TL."],
          ["P'(x) = −{=2*a}x + {b} = 0 ⇒ x = {t}.", "P({t}) = −{a} · {=t*t} + {b} · {t} − {c}.", "Greatest profit = {x} thousand TL."],
          ["G'(x) = −{=2*a}x + {b} = 0 ⇒ x = {t}.", "G({t}) = −{a} · {=t*t} + {b} · {t} − {c}.", "Größter Gewinn = {x} Tausend TL."]), { unit: BTL }),
      K({ kk: { min: 2, max: 4 }, t: { min: 3, max: 12 }, cc: { min: 5, max: 20 }, P: "cc + 2 * kk * t", x: "kk * t * t", d1: "P * t", d2: "2 * kk * t * t", d3: "cc * t", d4: "kk * t" }, [],
        T("Bir ürünün tanesi {cc} TL'ye üretiliyor. Ürün x tane satıldığında satış fiyatı tane başına ({P} − {kk}x) TL oluyor. Kâr fonksiyonunun grafiği şekildedir. Elde edilebilecek en büyük kâr kaç TL'dir?",
          "An item costs {cc} TL to make. When x items are sold, the selling price is ({P} − {kk}x) TL each. The profit graph is shown. What is the greatest possible profit, in TL?",
          "Ein Stück kostet in der Herstellung {cc} TL. Bei x verkauften Stück beträgt der Preis ({P} − {kk}x) TL pro Stück. Der Gewinngraph ist abgebildet. Wie groß ist der größtmögliche Gewinn, in TL?"),
        S(["Kâr = gelir − maliyet = x({P} − {kk}x) − {cc}x = {=P-cc}x − {kk}x².", "Türev: {=P-cc} − {=2*kk}x = 0 ⇒ x = {t}.", "En büyük kâr = {=P-cc} · {t} − {kk} · {=t*t} = {x} TL."],
          ["Profit = revenue − cost = x({P} − {kk}x) − {cc}x = {=P-cc}x − {kk}x².", "Derivative: {=P-cc} − {=2*kk}x = 0 ⇒ x = {t}.", "Greatest profit = {=P-cc} · {t} − {kk} · {=t*t} = {x} TL."],
          ["Gewinn = Erlös − Kosten = x({P} − {kk}x) − {cc}x = {=P-cc}x − {kk}x².", "Ableitung: {=P-cc} − {=2*kk}x = 0 ⇒ x = {t}.", "Größter Gewinn = {=P-cc} · {t} − {kk} · {=t*t} = {x} TL."]), { unit: "TL", level: 3 }),
      K({ a: { min: 2, max: 3 }, r1: { min: 1, max: 6 }, gap: { min: 2, max: 10 }, r2: "r1 + gap", Bk: "a * (r1 + r2)", Ck: "a * r1 * r2", x: "r1", d1: "r2", d2: "r1 + r2", d3: "r1 + 1", d4: "gap" }, [],
        T("Bir dükkânın x adet satıştan elde ettiği kâr K(x) = −{a}x² + {Bk}x − {Ck} (bin TL) ile veriliyor (şekil). Dükkânın zarar etmemesi için en az kaç adet satış yapması gerekir?",
          "A shop's profit from x sales is P(x) = −{a}x² + {Bk}x − {Ck} (thousand TL) (figure). What is the least number of sales for the shop not to make a loss?",
          "Der Gewinn eines Ladens bei x Verkäufen ist G(x) = −{a}x² + {Bk}x − {Ck} (Tausend TL) (Abbildung). Wie viele Verkäufe braucht der Laden mindestens, um keinen Verlust zu machen?"),
        S(["Zarar etmemek: K(x) ≥ 0.", "−{a}(x² − {=r1+r2}x + {=r1*r2}) = −{a}(x − {r1})(x − {r2}) ≥ 0 ⇒ {r1} ≤ x ≤ {r2}.", "En az {x} adet."],
          ["No loss means P(x) ≥ 0.", "−{a}(x² − {=r1+r2}x + {=r1*r2}) = −{a}(x − {r1})(x − {r2}) ≥ 0 ⇒ {r1} ≤ x ≤ {r2}.", "At least {x} sales."],
          ["Kein Verlust: G(x) ≥ 0.", "−{a}(x² − {=r1+r2}x + {=r1*r2}) = −{a}(x − {r1})(x − {r2}) ≥ 0 ⇒ {r1} ≤ x ≤ {r2}.", "Mindestens {x} Verkäufe."]), { level: 2 }),
      K({ ...KR, x0: { min: 1, max: 11 }, x: "b - 2 * a * x0", d1: "b", d2: "2 * a * x0", d3: "b - a * x0", d4: "b - 2 * a * x0 + 2 * a" }, ["x0 < t", "a * t * t > c"],
        T("Kâr fonksiyonu K(x) = −{a}x² + {b}x − {c} (bin TL) olan atölye şu anda günde {x0} adet satıyor. Şekildeki teğetin eğimi olan K'({x0}) değeri, yani marjinal kâr kaçtır?",
          "A workshop with profit function P(x) = −{a}x² + {b}x − {c} (thousand TL) now sells {x0} items a day. What is P'({x0}), the slope of the tangent shown, that is, the marginal profit?",
          "Eine Werkstatt mit der Gewinnfunktion G(x) = −{a}x² + {b}x − {c} (Tausend TL) verkauft zurzeit {x0} Stück am Tag. Wie groß ist G'({x0}), die Steigung der abgebildeten Tangente, also der Grenzgewinn?"),
        S(["K'(x) = −{=2*a}x + {b}.", "K'({x0}) = −{=2*a} · {x0} + {b}.", "K'({x0}) = {x}."],
          ["P'(x) = −{=2*a}x + {b}.", "P'({x0}) = −{=2*a} · {x0} + {b}.", "P'({x0}) = {x}."],
          ["G'(x) = −{=2*a}x + {b}.", "G'({x0}) = −{=2*a} · {x0} + {b}.", "G'({x0}) = {x}."])),
    ],
  });
})();
