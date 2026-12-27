// MATEMATİK · 10. sınıf (Maarif MAT.10.1 birim çember ve yönlü açı, kosinüs teoremi; MAT.10.7 bağımsız olaylar):
// çember üzerinde yönlü açıyla nokta koordinatları ve kirişler, bağımsız olayların kesişim ve birleşim olasılıkları,
// kenar uzunluklarından üçgenin dar, dik ya da geniş açılı oluşu (şekilli). Kalıplar 10. sınıfta çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-yonlu-bagimsiz-ucgentur.js noktaları Math.cos/sin ile kurarak,
// olasılıkları tüm durumları sayarak, üçgen türünü en büyük açıyı kosinüsle hesaplayıp tam sayıları deneyerek bulur.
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

  const RD = Math.PI / 180;
  const cember = (f, aci, o) => {
    const s = f.svg(310, 220), cx = 155, cy = 110, R = 80;
    s.add(f.arrow(cx - 100, cy, cx + 105, cy), f.arrow(cx, cy + 100, cx, cy - 102), f.circle(cx, cy, R, "ln"), f.text(cx + 100, cy + 16, "x", { cls: "mut" }), f.text(cx + 8, cy - 96, "y", { cls: "mut", a: "start" }));
    aci.forEach(([a, t]) => { const p = [cx + R * Math.cos(a * RD), cy - R * Math.sin(a * RD)]; s.add(f.line(cx, cy, p[0], p[1], "plot"), f.dot(p[0], p[1], 3.5), f.text(p[0] + (Math.cos(a * RD) >= 0 ? 10 : -10), p[1] - 8, t, { size: 12, cls: "b", a: Math.cos(a * RD) >= 0 ? "start" : "end", halo: true })); });
    if (o && o.yay) { const [a1, a2] = o.yay, n = 24, P = []; for (let i = 0; i <= n; i++) { const t = (a1 + ((a2 - a1) * i) / n) * RD; P.push([cx + 26 * Math.cos(t), cy - 26 * Math.sin(t)]); } s.add(f.polyline(P, "thin")); }
    if (o && o.not) s.add(f.text(155, 216, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-10-yonlu-aci": [
      (v, f) => cember(f, [[60, "P"]], { yay: [0, 60], not: "r = " + v.R }),
      (v, f) => cember(f, [[150, "Q"]], { yay: [0, 150], not: "r = " + v.R }),
      (v, f) => cember(f, [[-v.a, "P"]], { yay: [0, -v.a], not: "−" + v.a + "°" }),
      (v, f) => cember(f, [[0, "A"], [60, "B"]], { yay: [0, 60], not: "r = " + v.R }),
      (v, f) => cember(f, [[180 - (Math.atan2(v.b, v.a) / RD), "P"]], { not: L(f, "birim çember, II. bölge", "unit circle, quadrant II", "Einheitskreis, II. Quadrant") }),
    ],
    "mat-10-bagimsiz-yuzde": [
      (v, f) => tablo(f, [[L(f, "olay", "event", "Ereignis"), "A", "B"], ["P", "%" + v.p, "%" + v.q]]),
      (v, f) => kutu(f, ["P(A) = %" + v.p + ",  P(B) = %" + v.q, "P(A ∪ B) = ?"], {}),
      (v, f) => kutu(f, [L(f, "1. lamba bozulma: %" + v.p, "lamp 1 failure: " + v.p + "%", "Lampe 1 Ausfall: " + v.p + " %"), L(f, "2. lamba bozulma: %" + v.q, "lamp 2 failure: " + v.q + "%", "Lampe 2 Ausfall: " + v.q + " %")], {}),
      (v, f) => tablo(f, [["P(A)", "P(A ∩ B)"], ["%" + v.p, "%" + v.r]]),
      (v, f) => kutu(f, [L(f, "3 bağımsız anahtar", "3 independent switches", "3 unabhängige Schalter"), L(f, "her biri %" + v.p + " çalışır", "each works " + v.p + "%", "jeder funktioniert zu " + v.p + " %")], {}),
    ],
    "mat-10-ucgen-tur": [
      (v, f) => kutu(f, ["a = " + v.a + ",  b = " + v.b + ",  c = ?", L(f, "c en uzun kenar, C geniş açı", "c longest, C obtuse", "c längste Seite, C stumpf")], {}),
      (v, f) => kutu(f, ["a = " + v.a + ",  b = " + v.b + ",  c = ?", L(f, "c en uzun kenar, üçgen dar açılı", "c longest, acute triangle", "c längste Seite, spitzwinklig")], {}),
      (v, f) => kutu(f, ["a = " + v.a + ",  b = " + v.b, "a² + b² = c²"], {}),
      (v, f) => kutu(f, ["a = " + v.a + ",  b = " + v.b, L(f, "en küçük c: C geniş", "smallest c: C obtuse", "kleinstes c: C stumpf")], {}),
      (v, f) => kutu(f, ["a = " + v.a + ",  b = " + v.b, L(f, "en büyük c: dar açılı", "largest c: acute", "größtes c: spitzwinklig")], {}),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Yönlü açı ve çember üzerinde nokta ----------
  add({
    id: "mat-10-yonlu-aci", topic: "mat-trigonometri", level: 2,
    ...K({ k: { min: 1, max: 12 }, R: "2 * k", x: "k", d1: "R", d2: "2 * R", d3: "k + 1", d4: "3 * k" }, [],
      T("Merkezi başlangıç noktası olan {R} birim yarıçaplı çember üzerindeki P noktası, x ekseninin pozitif yönüyle pozitif yönde 60°'lik açı yapan ışın üzerindedir (şekil). P noktasının apsisi kaçtır?",
        "Point P on the circle of radius {R} centred at the origin lies on the ray making a positive (counter-clockwise) angle of 60° with the positive x-axis (figure). What is the x-coordinate of P?",
        "Der Punkt P auf dem Kreis mit Radius {R} um den Ursprung liegt auf dem Strahl, der mit der positiven x-Achse einen positiven Winkel von 60° bildet (Abbildung). Wie groß ist die x-Koordinate von P?"),
      S(["Yarıçapı r olan çemberde θ açısındaki nokta (r · cos θ, r · sin θ) olur.", "cos 60° = 1/2.", "Apsis {R} · 1/2 = {x}."],
        ["On a circle of radius r the point at angle θ is (r · cos θ, r · sin θ).", "cos 60° = 1/2.", "x-coordinate {R} · 1/2 = {x}."],
        ["Auf einem Kreis mit Radius r liegt der Punkt zum Winkel θ bei (r · cos θ, r · sin θ).", "cos 60° = 1/2.", "x-Koordinate {R} · 1/2 = {x}."])),
    // Kurgular: 60°'lik noktanın apsisi, 150°'lik noktanın ordinatı, negatif yönlü açının pozitif karşılığı, iki nokta arasındaki kiriş, bölgeden işaretle sinüs ve kosinüs
    scenarios: [
      {},
      K({ k: { min: 1, max: 12 }, R: "2 * k", x: "k", d1: "R", d2: "k + 2", d3: "3 * k", d4: "4 * k" }, [],
        T("Merkezi başlangıç noktası olan {R} birim yarıçaplı çemberde 150°'lik yönlü açının bitim kenarı çemberi Q noktasında kesiyor (şekil). Q noktasının ordinatı kaçtır?",
          "On the circle of radius {R} centred at the origin, the terminal side of the directed angle 150° meets the circle at Q (figure). What is the y-coordinate of Q?",
          "Auf dem Kreis mit Radius {R} um den Ursprung schneidet der Endschenkel des orientierten Winkels 150° den Kreis in Q (Abbildung). Wie groß ist die y-Koordinate von Q?"),
        S(["Q = ({R} · cos 150°, {R} · sin 150°).", "sin 150° = sin 30° = 1/2.", "Ordinat {R} · 1/2 = {x}."],
          ["Q = ({R} · cos 150°, {R} · sin 150°).", "sin 150° = sin 30° = 1/2.", "y-coordinate {R} · 1/2 = {x}."],
          ["Q = ({R} · cos 150°, {R} · sin 150°).", "sin 150° = sin 30° = 1/2.", "y-Koordinate {R} · 1/2 = {x}."])),
      K({ j: { min: 1, max: 34 }, a: "10 * j", x: "360 - a", d1: "a", d2: "180 - a", d3: "a + 180", d4: "x + 10" }, ["a != 180", "d2 > 0", "d3 != x"],
        T("Saat yönünde ölçülen −{a}°'lik yönlü açının bitim kenarı şekilde gösterilmiştir. Aynı bitim kenarına sahip, 0° ile 360° arasındaki pozitif yönlü açı kaç derecedir?",
          "The terminal side of the directed angle −{a}° (measured clockwise) is shown. Which positive directed angle between 0° and 360° has the same terminal side?",
          "Der Endschenkel des im Uhrzeigersinn gemessenen orientierten Winkels −{a}° ist dargestellt. Welcher positive orientierte Winkel zwischen 0° und 360° hat denselben Endschenkel?"),
        S(["Saat yönü negatif, tersi pozitif yöndür.", "Aynı bitim kenarı için 360° eklenir: −{a}° + 360°.", "{x}°."],
          ["Clockwise is the negative direction, counter-clockwise the positive.", "Add 360° for the same terminal side: −{a}° + 360°.", "{x}°."],
          ["Im Uhrzeigersinn ist negativ, gegen ihn positiv.", "Für denselben Endschenkel 360° addieren: −{a}° + 360°.", "{x}°."]), { unit: "°" }),
      K({ R: { min: 2, max: 30 }, x: "R", d1: "2 * R", d2: "R / 2", d3: "R + 1", d4: "3 * R" }, ["R % 2 == 0"],
        T("Merkezi O olan {R} birim yarıçaplı çemberde A noktası 0°'de, B noktası 60°'lik yönlü açının bitim kenarında yer alıyor (şekil). |AB| kiriş uzunluğu kaç birimdir?",
          "On the circle with centre O and radius {R}, point A is at 0° and point B on the terminal side of the directed angle 60° (figure). How long is chord AB?",
          "Auf dem Kreis mit Mittelpunkt O und Radius {R} liegt A bei 0° und B auf dem Endschenkel des orientierten Winkels 60° (Abbildung). Wie lang ist die Sehne AB?"),
        S(["|OA| = |OB| = {R} ve m(AOB) = 60°.", "İkizkenar üçgende tepe açısı 60° ise taban açıları da 60°'dir; OAB eşkenar üçgendir.", "|AB| = {x}."],
          ["|OA| = |OB| = {R} and angle AOB = 60°.", "An isosceles triangle with a 60° apex has 60° base angles; OAB is equilateral.", "|AB| = {x}."],
          ["|OA| = |OB| = {R} und ∠AOB = 60°.", "Ein gleichschenkliges Dreieck mit 60° an der Spitze hat 60° Basiswinkel; OAB ist gleichseitig.", "|AB| = {x}."])),
      K({ j: { min: 1, max: 3 }, a: "pick(j, 3, 5, 8)", b: "pick(j, 4, 12, 15)", c: "pick(j, 5, 13, 17)", x: "a + b", d1: "b - a", d2: "c", d3: "a * b", d4: "x + c" }, [],
        T("Birim çember üzerindeki P(cos θ, sin θ) noktası ikinci bölgededir ve cos θ = −{a}/{c} olarak veriliyor (şekil). {c} · sin θ − {c} · cos θ ifadesinin değeri kaçtır?",
          "The point P(cos θ, sin θ) on the unit circle is in quadrant II and cos θ = −{a}/{c} (figure). What is {c} · sin θ − {c} · cos θ?",
          "Der Punkt P(cos θ, sin θ) auf dem Einheitskreis liegt im II. Quadranten mit cos θ = −{a}/{c} (Abbildung). Wie groß ist {c} · sin θ − {c} · cos θ?"),
        S(["sin² θ + cos² θ = 1 ⇒ sin² θ = 1 − {=a*a}/{=c*c} = {=b*b}/{=c*c}.", "İkinci bölgede sinüs pozitiftir: sin θ = {b}/{c}.", "{c} · {b}/{c} − {c} · (−{a}/{c}) = {b} + {a} = {x}."],
          ["sin² θ + cos² θ = 1 ⇒ sin² θ = 1 − {=a*a}/{=c*c} = {=b*b}/{=c*c}.", "Sine is positive in quadrant II: sin θ = {b}/{c}.", "{c} · {b}/{c} − {c} · (−{a}/{c}) = {b} + {a} = {x}."],
          ["sin² θ + cos² θ = 1 ⇒ sin² θ = 1 − {=a*a}/{=c*c} = {=b*b}/{=c*c}.", "Im II. Quadranten ist der Sinus positiv: sin θ = {b}/{c}.", "{c} · {b}/{c} − {c} · (−{a}/{c}) = {b} + {a} = {x}."])),
    ],
  });

  // ---------- 2) Bağımsız olaylar ----------
  add({
    id: "mat-10-bagimsiz-yuzde", topic: "mat-olasilik", level: 2,
    ...K({ i: { min: 1, max: 9 }, k: { min: 1, max: 9 }, p: "10 * i", q: "10 * k", x: "p * q / 100", d1: "p + q", d2: "(p + q) / 2", d3: "x + 10", d4: "p * q / 50" }, ["d1 < 100", "(p + q) % 20 == 0", "d4 != d3", "d2 != x"],
      T("Bir bölgede bir günün yağmurlu olma olasılığı %{p}, aynı gün bir trenin gecikme olasılığı ise %{q} olarak verilmiştir; bu iki olay birbirinden bağımsızdır (şekil). Aynı gün hem yağmur yağması hem trenin gecikmesi olasılığı yüzde kaçtır?",
        "In a region the chance of a rainy day is {p}% and the chance that a train is late that day is {q}%; the events are independent (figure). What percent is the chance of both on the same day?",
        "In einer Region regnet es an einem Tag mit {p} % Wahrscheinlichkeit, ein Zug verspätet sich am selben Tag mit {q} %; die Ereignisse sind unabhängig (Abbildung). Mit wie viel Prozent tritt beides ein?"),
      S(["Bağımsız olaylarda P(A ∩ B) = P(A) · P(B).", "{p}/100 · {q}/100 = {=p*q}/10000.", "%{x}."],
        ["For independent events P(A ∩ B) = P(A) · P(B).", "{p}/100 · {q}/100 = {=p*q}/10000.", "{x}%."],
        ["Bei unabhängigen Ereignissen gilt P(A ∩ B) = P(A) · P(B).", "{p}/100 · {q}/100 = {=p*q}/10000.", "{x} %."]), { unit: "%" }),
    // Kurgular: iki bağımsız olayın birlikte olması, birleşim, iki bağımsız parçadan en az birinin bozulması, kesişimden koşullu olasılık, üç bağımsız anahtarın çalışması
    scenarios: [
      {},
      K({ i: { min: 1, max: 9 }, k: { min: 1, max: 9 }, p: "10 * i", q: "10 * k", x: "p + q - p * q / 100", d1: "p + q", d2: "p * q / 100", d3: "x - 10", d4: "100 - x" }, ["d1 != x", "d3 > 0", "d4 > 0", "d4 != d2", "d3 != d2"],
        T("Bağımsız A ve B olayları için P(A) = %{p} ve P(B) = %{q} olarak veriliyor (şekil). A ya da B olayından en az birinin gerçekleşme olasılığı yüzde kaçtır?",
          "For independent events A and B, P(A) = {p}% and P(B) = {q}% (figure). What percent is the chance that at least one of A and B happens?",
          "Für unabhängige Ereignisse A und B gilt P(A) = {p} % und P(B) = {q} % (Abbildung). Mit wie viel Prozent tritt mindestens eines ein?"),
        S(["P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", "Bağımsızlıktan P(A ∩ B) = %{=p*q/100}.", "{p} + {q} − {=p*q/100} = %{x}."],
          ["P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", "By independence P(A ∩ B) = {=p*q/100}%.", "{p} + {q} − {=p*q/100} = {x}%."],
          ["P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", "Wegen Unabhängigkeit P(A ∩ B) = {=p*q/100} %.", "{p} + {q} − {=p*q/100} = {x} %."]), { unit: "%" }),
      K({ i: { min: 1, max: 9 }, k: { min: 1, max: 9 }, p: "10 * i", q: "10 * k", x: "100 - (100 - p) * (100 - q) / 100", d1: "p + q", d2: "p * q / 100", d3: "(100 - p) * (100 - q) / 100", d4: "x + 10" }, ["d1 != x", "d4 <= 100", "d2 != d3"],
        T("Bir koridordaki iki lambadan birincisinin bir ay içinde bozulma olasılığı %{p}, ikincisininki ise %{q} olarak ölçülmüştür; lambalar birbirinden bağımsız çalışır (şekil). Bir ay içinde lambalardan en az birinin bozulma olasılığı yüzde kaçtır?",
          "Of two lamps in a corridor, the first fails within a month with chance {p}% and the second with {q}%; they work independently (figure). What percent is the chance that at least one fails within a month?",
          "Von zwei Lampen im Flur fällt die erste innerhalb eines Monats mit {p} % aus, die zweite mit {q} %; sie arbeiten unabhängig (Abbildung). Mit wie viel Prozent fällt mindestens eine aus?"),
        S(["Hiçbirinin bozulmaması: %{=100-p} · %{=100-q} = %{d3}.", "En az biri bozulur = 1 − hiçbiri bozulmaz.", "100 − {d3} = %{x}."],
          ["Neither fails: {=100-p}% · {=100-q}% = {d3}%.", "At least one fails = 1 − neither fails.", "100 − {d3} = {x}%."],
          ["Keine fällt aus: {=100-p} % · {=100-q} % = {d3} %.", "Mindestens eine = 1 − keine.", "100 − {d3} = {x} %."]), { unit: "%" }),
      K({ i: { min: 2, max: 9 }, k: { min: 1, max: 9 }, p: "10 * i", r: "i * k", x: "100 * r / p", d1: "r", d2: "p - r", d3: "x + 10", d4: "p" }, ["r < p", "d2 != x", "d4 != x", "d1 != x", "d4 != d3", "d3 <= 100"],
        T("Bir okulda öğrencilerin %{p} oranındaki kısmı (A olayı) satranç kulübüne üyedir; %{r} oranındaki kısmı ise hem satranç hem de müzik kulübüne üyedir (şekil). Rastgele seçilen bir satranç kulübü üyesinin müzik kulübüne de üye olma olasılığı yüzde kaçtır?",
          "At a school {p}% of students (event A) are in the chess club and {r}% are in both the chess and the music club (figure). What percent is the chance that a randomly chosen chess-club member is also in the music club?",
          "An einer Schule sind {p} % (Ereignis A) im Schachclub und {r} % in Schach- und Musikclub (Abbildung). Mit wie viel Prozent ist ein zufällig gewähltes Schachclubmitglied auch im Musikclub?"),
        S(["Koşullu olasılık P(B | A) = P(A ∩ B) / P(A).", "%{r} / %{p}.", "{r} / {p} = %{x}."],
          ["Conditional probability P(B | A) = P(A ∩ B) / P(A).", "{r}% / {p}%.", "{r} / {p} = {x}%."],
          ["Bedingte Wahrscheinlichkeit P(B | A) = P(A ∩ B) / P(A).", "{r} % / {p} %.", "{r} / {p} = {x} %."]), { unit: "%" }),
      K({ j: { min: 1, max: 5 }, p: "pick(j, 50, 60, 70, 80, 90)", x: "p * p * p / 1000", d1: "3 * p", d2: "p * p / 10", d3: "x + 100", d4: "1000 - x" }, ["d2 != x", "d3 != d4"],
        T("Bir devrede seri bağlı üç anahtarın her biri bağımsız olarak %{p} olasılıkla çalışıyor (şekil). Devre ancak üçü de çalışırsa çalışır. Devre 1000 kez denenirse yaklaşık kaç denemede çalışması beklenir?",
          "A circuit has three switches in series, each working independently with chance {p}% (figure). The circuit works only if all three work. In 1000 trials, in about how many is it expected to work?",
          "Ein Stromkreis hat drei in Reihe geschaltete Schalter, die unabhängig je mit {p} % funktionieren (Abbildung). Er funktioniert nur, wenn alle drei funktionieren. In wie vielen von 1000 Versuchen etwa?"),
        S(["Üçünün de çalışma olasılığı ({p}/100)³.", "({p}/100)³ · 1000 = {p} · {p} · {p} / 1000.", "Yaklaşık {x} deneme."],
          ["All three work with chance ({p}/100)³.", "({p}/100)³ · 1000 = {p} · {p} · {p} / 1000.", "About {x} trials."],
          ["Alle drei funktionieren mit ({p}/100)³.", "({p}/100)³ · 1000 = {p} · {p} · {p} / 1000.", "Etwa {x} Versuche."])),
    ],
  });

  // ---------- 3) Kenarlardan üçgenin türü ----------
  add({
    id: "mat-10-ucgen-tur", topic: "mat-geometri", level: 3,
    ...K({ a: { min: 3, max: 12 }, b: { min: 4, max: 14 }, s: "sqrt(a * a + b * b)", x: "a + b - 1 - floor(s)", d1: "a + b - 1 - b", d2: "x + 1", d3: "2 * a - 1", d4: "floor(s)" }, ["a < b", "x > 0", "d1 != x", "d3 != x", "d2 != d3", "d4 != x", "d4 != d1", "d4 != d2", "d4 != d3"],
      T("Bir üçgenin iki kenarı a = {a} cm ve b = {b} cm'dir; üçüncü kenar c bir tam sayıdır ve en uzun kenardır (şekil). C açısının geniş açı olması için c kaç farklı tam sayı değeri alabilir?",
        "A triangle has sides a = {a} cm and b = {b} cm; the third side c is an integer and the longest side (figure). For how many integer values of c is angle C obtuse?",
        "Ein Dreieck hat die Seiten a = {a} cm und b = {b} cm; die dritte Seite c ist ganzzahlig und am längsten (Abbildung). Für wie viele ganzzahlige c ist der Winkel C stumpf?"),
      S(["Kosinüs teoremi: c² = a² + b² − 2ab · cos C; C geniş ise cos C < 0 ⇒ c² > {a}² + {b}² = {=a*a+b*b}.", "Üçgen eşitsizliği: c < {a} + {b} = {=a+b}.", "√{=a*a+b*b} < c < {=a+b}: c = {=floor(s)+1}, …, {=a+b-1}; {x} değer."],
        ["Law of cosines: c² = a² + b² − 2ab · cos C; if C is obtuse, cos C < 0 ⇒ c² > {a}² + {b}² = {=a*a+b*b}.", "Triangle inequality: c < {a} + {b} = {=a+b}.", "√{=a*a+b*b} < c < {=a+b}: c = {=floor(s)+1}, …, {=a+b-1}; {x} values."],
        ["Kosinussatz: c² = a² + b² − 2ab · cos C; ist C stumpf, gilt cos C < 0 ⇒ c² > {a}² + {b}² = {=a*a+b*b}.", "Dreiecksungleichung: c < {a} + {b} = {=a+b}.", "√{=a*a+b*b} < c < {=a+b}: c = {=floor(s)+1}, …, {=a+b-1}; {x} Werte."])),
    // Kurgular: geniş açılı üçgende tam sayı kenar sayısı, dar açılı üçgende tam sayı kenar sayısı, dik üçgende hipotenüs, geniş açı için en küçük kenar, dar açı için en büyük kenar
    scenarios: [
      {},
      K({ a: { min: 3, max: 12 }, b: { min: 4, max: 14 }, s: "sqrt(a * a + b * b)", x: "floor(s) - b + 1", d1: "floor(s) - b", d2: "x + 1", d3: "a", d4: "x + 2" }, ["a < b", "s % 1 != 0", "x > 1", "d3 != x", "d3 != d2", "d3 != d4"],
        T("Kenarları a = {a}, b = {b} ve c olan bir üçgende c bir tam sayıdır ve c ≥ {b} koşulu sağlanır (c en uzun kenar). Üçgenin dar açılı olması için c kaç farklı değer alabilir (şekil)?",
          "A triangle has sides a = {a}, b = {b} and c, with c an integer and c ≥ {b} (c is the longest side). For how many values of c is the triangle acute (figure)?",
          "Ein Dreieck hat die Seiten a = {a}, b = {b} und c, c ganzzahlig mit c ≥ {b} (c ist die längste Seite). Für wie viele c ist das Dreieck spitzwinklig (Abbildung)?"),
        S(["En büyük açı C dar ise c² < {a}² + {b}² = {=a*a+b*b} ⇒ c < √{=a*a+b*b} ≈ {=round(s*100)/100}.", "Ayrıca c ≥ {b}.", "c = {b}, …, {=floor(s)}: {x} değer."],
          ["If the largest angle C is acute, c² < {a}² + {b}² = {=a*a+b*b} ⇒ c < √{=a*a+b*b} ≈ {=round(s*100)/100}.", "Also c ≥ {b}.", "c = {b}, …, {=floor(s)}: {x} values."],
          ["Ist der größte Winkel C spitz, gilt c² < {a}² + {b}² = {=a*a+b*b} ⇒ c < √{=a*a+b*b} ≈ {=round(s*100)/100}.", "Außerdem c ≥ {b}.", "c = {b}, …, {=floor(s)}: {x} Werte."])),
      K({ j: { min: 1, max: 4 }, m: { min: 1, max: 4 }, a: "m * pick(j, 3, 5, 8, 7)", b: "m * pick(j, 4, 12, 15, 24)", x: "m * pick(j, 5, 13, 17, 25)", d1: "a + b", d2: "b + 1", d3: "x + 1", d4: "b - a" }, ["d4 != x", "d2 != x", "d4 > 0", "d4 != d2"],
        T("Bir üçgenin kenarları a = {a}, b = {b} ve c'dir; c'nin karşısındaki C açısı 90°'dir (şekil). c kaçtır?",
          "A triangle has sides a = {a}, b = {b} and c; the angle C opposite c is 90° (figure). What is c?",
          "Ein Dreieck hat die Seiten a = {a}, b = {b} und c; der Winkel C gegenüber c ist 90° (Abbildung). Wie groß ist c?"),
        S(["cos 90° = 0 olduğundan kosinüs teoremi c² = a² + b² olur.", "c² = {=a*a} + {=b*b} = {=a*a+b*b}.", "c = {x}."],
          ["Since cos 90° = 0, the law of cosines becomes c² = a² + b².", "c² = {=a*a} + {=b*b} = {=a*a+b*b}.", "c = {x}."],
          ["Wegen cos 90° = 0 wird der Kosinussatz zu c² = a² + b².", "c² = {=a*a} + {=b*b} = {=a*a+b*b}.", "c = {x}."])),
      K({ a: { min: 3, max: 15 }, b: { min: 4, max: 18 }, s: "sqrt(a * a + b * b)", x: "floor(s) + 1", d1: "floor(s)", d2: "a + b - 1", d3: "b + 1", d4: "x + 1" }, ["a < b", "x < a + b", "d2 != x", "d3 != x", "d3 != d1", "d2 != d4", "d3 != d4"],
        T("Kenarları {a} cm ve {b} cm olan bir üçgenin üçüncü kenarı c bir tam sayıdır. c'nin karşısındaki açının geniş olması için c en az kaç olmalıdır (şekil)?",
          "A triangle has sides {a} cm and {b} cm; the third side c is an integer. What is the least c for the angle opposite c to be obtuse (figure)?",
          "Ein Dreieck hat die Seiten {a} cm und {b} cm; die dritte Seite c ist ganzzahlig. Wie groß muss c mindestens sein, damit der Winkel gegenüber c stumpf ist (Abbildung)?"),
        S(["Geniş açı için c² > {=a*a} + {=b*b} = {=a*a+b*b}.", "√{=a*a+b*b} ≈ {=round(s*100)/100}.", "En küçük tam sayı c = {x}."],
          ["Obtuse needs c² > {=a*a} + {=b*b} = {=a*a+b*b}.", "√{=a*a+b*b} ≈ {=round(s*100)/100}.", "Least integer c = {x}."],
          ["Stumpf heißt c² > {=a*a} + {=b*b} = {=a*a+b*b}.", "√{=a*a+b*b} ≈ {=round(s*100)/100}.", "Kleinstes ganzes c = {x}."])),
      K({ a: { min: 3, max: 15 }, b: { min: 4, max: 18 }, s: "sqrt(a * a + b * b)", x: "ceil(s) - 1", d1: "ceil(s)", d2: "a + b - 1", d3: "b", d4: "x - 1" }, ["a < b", "s % 1 != 0", "x > b", "d2 != x", "d4 != d3"],
        T("Kenarları {a} cm ve {b} cm olan bir üçgenin en uzun kenarı c bir tam sayıdır. Üçgenin dar açılı olması için c en çok kaç olabilir (şekil)?",
          "A triangle has sides {a} cm and {b} cm; its longest side c is an integer. What is the greatest c for the triangle to be acute (figure)?",
          "Ein Dreieck hat die Seiten {a} cm und {b} cm; seine längste Seite c ist ganzzahlig. Wie groß darf c höchstens sein, damit es spitzwinklig ist (Abbildung)?"),
        S(["Dar açılı olması için c² < {=a*a} + {=b*b} = {=a*a+b*b}.", "√{=a*a+b*b} ≈ {=round(s*100)/100}.", "En büyük tam sayı c = {x}."],
          ["Acute needs c² < {=a*a} + {=b*b} = {=a*a+b*b}.", "√{=a*a+b*b} ≈ {=round(s*100)/100}.", "Greatest integer c = {x}."],
          ["Spitzwinklig heißt c² < {=a*a} + {=b*b} = {=a*a+b*b}.", "√{=a*a+b*b} ≈ {=round(s*100)/100}.", "Größtes ganzes c = {x}."])),
    ],
  });
})();
