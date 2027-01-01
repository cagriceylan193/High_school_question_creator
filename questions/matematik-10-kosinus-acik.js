// MATEMATİK · 10. sınıf, kosinüs teoremi (açık uçlu, #306): ayrılan iki yürüyüşçü, üç kenarı bilinen çit, paralelkenar
// bahçenin köşegenleri, robot kolu ve saatin akrep-yelkovan uçları. Açılar 60° ve 120° olduğundan sonuçlar tam sayıdır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-kosinus-acik.js noktaları koordinatla kurup uzaklıkları ölçerek bağımsız çözer.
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
  const { L3 } = QB.ORTAK;
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // sayı doğrusu: noktalar = [[değer, üst yazı, cls]]; değerin kendisi alta yazılır
  const dogru = (f, lo, hi, noktalar, birim) => {
    const s = f.svg(320, 100), X = (v) => 24 + (264 * (v - lo)) / (hi - lo), y = 62;
    s.add(f.arrow(10, y, 310, y, "thin", 7));
    if (birim) s.add(f.text(308, y + 30, birim, { size: 11, cls: "mut", a: "end" }));
    noktalar.forEach(([v, ust, cls, alt]) => {
      s.add(f.line(X(v), y - 6, X(v), y + 6, "ln"), f.circle(X(v), y, 4.5, cls || "dot"));
      if (ust) s.add(f.text(X(v), y - 14, ust, { size: 12, cls: "b", halo: true }));
      s.add(f.text(X(v), y + 20, alt == null ? f.n(v) : alt, { size: 11, halo: true }));
    });
    return s;
  };
  // kırık çizgi grafiği: sol altta başlangıç, eksen adları, noktalar [[x, y]]
  const kirik = (f, pts, xr, yr, o) => {
    const s = f.svg(320, 196), x0 = 44, y0 = 160, W = 250, H = 132, X = (x) => x0 + (W * (x - xr[0])) / (xr[1] - xr[0]), Y = (y) => y0 - (H * (y - yr[0])) / (yr[1] - yr[0]);
    s.add(f.arrow(x0 - 6, y0, x0 + W + 14, y0, "thin", 7), f.arrow(x0, y0 + 6, x0, y0 - H - 16, "thin", 7));
    s.add(f.text(x0 + W + 12, y0 + 24, o.xad, { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, y0 - H - 14, o.yad, { size: 11, a: "start", cls: "mut" }));
    s.add(f.polyline(pts.map(([x, y]) => [X(x), Y(y)]), "plot"));
    (o.xt || []).forEach(([x, t]) => s.add(f.line(X(x), y0 - 4, X(x), y0 + 4, "ln"), f.text(X(x), y0 + 16, t, { size: 11, halo: true })));
    (o.yt || []).forEach(([y, t]) => s.add(f.line(x0 - 4, Y(y), x0 + 4, Y(y), "ln"), f.text(x0 - 8, Y(y) + 4, t, { size: 11, a: "end", halo: true })));
    (o.kesik || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash")));
    (o.et || []).forEach(([x, y, t]) => s.add(f.text(X(x), Y(y), t, { size: 12, cls: "b", halo: true })));
    return s;
  };
  // iki sütunlu bilgi kutusu (tablo)
  const bilgi = (f, satir, gen) => { const s = f.svg(320, 18 + 28 * satir.length); s.add(f.table(10, 8, gen || [170, 130], 28, satir)); return s; };
  const cizim = (f, P, dolgu, kenar, ad, et, not) => {
    const s = f.svg(310, not ? 222 : 206);
    if (dolgu) s.add(f.poly(dolgu.map((n) => P[n]), "liq"));
    kenar.forEach(([u, w, c]) => s.add(f.line(P[u][0], P[u][1], P[w][0], P[w][1], c || "ln")));
    Object.keys(ad).forEach((n) => s.add(f.text(P[n][0] + ad[n][0], P[n][1] + ad[n][1], n, { size: 12, cls: "b" })));
    et.forEach(([x, y, m, a]) => s.add(f.text(x, y, m, { size: 12, a: a || "middle", halo: true })));
    if (not) s.add(f.text(155, 216, not, { size: 11, cls: "mut" }));
    return s;
  };
  const SIN = { 30: 0.5, 37: 0.6, 53: 0.8, 90: 1, 127: 0.8, 143: 0.6, 150: 0.5 };
  const AC_ = [30, 37, 53], BC_ = [30, 37, 53, 90, 127, 143, 150];
  // üçgen: P köşesinde açı aP, Q köşesinde açı aQ; adlar [P, Q, R]; et: [[kenar, yazı]] kenar "PQ" | "QR" | "RP"
  const ucgen = (f, aP, aQ, ad, et, not, acet) => {
    const r = (d) => (d * Math.PI) / 180, aR = 180 - aP - aQ, c = Math.sin(r(aR)), b = Math.sin(r(aQ));
    const P0 = [0, 0], Q0 = [c, 0], R0 = [b * Math.cos(r(aP)), b * Math.sin(r(aP))];
    const xs = [P0[0], Q0[0], R0[0]], ys = [P0[1], Q0[1], R0[1]], w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    const k = Math.min(230 / w, 130 / h), ox = 160 - ((Math.max(...xs) + Math.min(...xs)) / 2) * k, oy = 170;
    const M = (p) => [ox + p[0] * k, oy - p[1] * k], P = M(P0), Q = M(Q0), R = M(R0);
    const s = f.svg(320, not ? 222 : 206);
    s.add(f.poly([P, Q, R], "liq"), f.poly([P, Q, R], "ln"));
    const V = { P, Q, R }, G = [(P[0] + Q[0] + R[0]) / 3, (P[1] + Q[1] + R[1]) / 3];
    [[P, ad[0]], [Q, ad[1]], [R, ad[2]]].forEach(([X, n]) => { const dx = X[0] - G[0], dy = X[1] - G[1], L0 = Math.hypot(dx, dy); s.add(f.text(X[0] + (dx / L0) * 14, X[1] + (dy / L0) * 14 + 4, n, { size: 12, cls: "b" })); });
    [[P, aP, acet ? acet[0] : f.n(aP) + "°"], [Q, aQ, acet ? acet[1] : f.n(aQ) + "°"]].forEach(([X, a, lab]) => { if (!lab) return; const dx = G[0] - X[0], dy = G[1] - X[1], L0 = Math.hypot(dx, dy); s.add(f.text(X[0] + (dx / L0) * 30, X[1] + (dy / L0) * 30 + 4, lab, { size: 11, halo: true })); });
    (et || []).forEach(([kn, m]) => { const A = V[kn[0]], B = V[kn[1]], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = mx - G[0], dy = my - G[1], L0 = Math.hypot(dx, dy) || 1; const ux = dx / L0, uy = dy / L0; s.add(f.text(mx + ux * 8, my + uy * 12 + 4, m, { size: 12, halo: true, a: ux > 0.5 ? "start" : ux < -0.5 ? "end" : "middle" })); });
    if (not) s.add(f.text(160, 216, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const AC = [
    // --- 1) ayrılan iki yürüyüşçü ---
    {
      vars: { it: { min: 1, max: 6 }, m: { min: 1, max: 3 }, b: "m * pick(it, 3, 5, 7, 8, 5, 16)", c: "m * pick(it, 8, 8, 15, 15, 21, 21)", a: "m * pick(it, 7, 7, 13, 13, 19, 19)" },
      where: [],
      text: gir("İki yürüyüşçü aynı K noktasından, aralarında 60° açı bulunan iki düz patikada yürümeye başlıyor. Bir süre sonra birinci yürüyüşçü K'dan {b} km, ikinci yürüyüşçü {c} km uzaktadır (cos 60° = 1/2, cos 120° = −1/2).",
        "Two hikers start from the same point K along two straight trails with a 60° angle between them. After a while the first is {b} km and the second {c} km from K (cos 60° = 1/2, cos 120° = −1/2).",
        "Zwei Wandernde starten im Punkt K auf zwei geraden Pfaden mit 60° Zwischenwinkel. Nach einiger Zeit ist die erste Person {b} km, die zweite {c} km von K entfernt (cos 60° = 1/2, cos 120° = −1/2)."),
      figure: (v, f) => ucgen(f, 60, (Math.asin((v.b * Math.sin(Math.PI / 3)) / v.a) * 180) / Math.PI, ["K", "Y₂", "Y₁"], [["PQ", f.n(v.c) + " km"], ["RP", f.n(v.b) + " km"], ["QR", "?"]], null, ["60°", null]),
      parts: [
        say(2, "a", ["İki yürüyüşçü arasındaki düz uzaklık kaç km'dir?", "What is the straight-line distance between the hikers in km?", "Wie weit (km) sind die beiden in Luftlinie voneinander entfernt?"],
          ["d² = {b}² + {c}² − 2 · {b} · {c} · cos 60° = {=b*b} + {=c*c} − {=b*c} = {=a*a}; d = {a}.", "d² = {b}² + {c}² − 2 · {b} · {c} · cos 60° = {=b*b} + {=c*c} − {=b*c} = {=a*a}; d = {a}.", "d² = {b}² + {c}² − 2 · {b} · {c} · cos 60° = {=b*b} + {=c*c} − {=b*c} = {=a*a}; d = {a}."],
          { partial: [{ points: 1, text: L3("Teoremi kurar ama cos 60° değerini yanlış kullanır.", "Sets up the law but uses a wrong cos 60°.", "Nutzt cos 60° falsch.") }] }),
        say(2, "a + b + c", ["Yürüyüşçüler ve K noktası arasındaki üçgenin çevresi kaç km'dir?", "What is the perimeter of the triangle formed by the hikers and K, in km?", "Wie groß ist der Umfang des Dreiecks aus beiden und K (km)?"],
          ["{a} + {b} + {c} = {=a+b+c}.", "{a} + {b} + {c} = {=a+b+c}.", "{a} + {b} + {c} = {=a+b+c}."]),
        say(2, "b * b + c * c + b * c", ["Patikalar arasındaki açı 120° olsaydı aradaki uzaklığın karesi kaç km² olurdu?", "If the trails made 120°, what would the square of the distance be, in km²?", "Bei 120°: wie groß wäre das Quadrat des Abstands (km²)?"],
          ["{=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}.", "{=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}.", "{=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}."]),
        say(2, "2 * a", ["İki yürüyüşçü aynı yönde yürüyüp K'ya uzaklıklarını iki katına çıkarırsa aralarındaki uzaklık kaç km olur?", "If both keep walking and double their distances from K, how far apart are they, in km?", "Verdoppeln beide ihre Entfernung von K, wie weit sind sie dann voneinander entfernt (km)?"],
          ["Açı aynı, kenarlar iki kat; üçgenler benzerdir: 2 · {a} = {=2*a}.", "Same angle, sides doubled; the triangles are similar: 2 · {a} = {=2*a}.", "Gleicher Winkel, doppelte Seiten, ähnliche Dreiecke: 2 · {a} = {=2*a}."]),
        yazi(["Kosinüs teoremi ile Pisagor teoremi arasındaki ilişkiyi açıklayınız. Açı 90° olsaydı formül neye dönüşürdü?", "Explain how the law of cosines relates to Pythagoras' theorem. What would the formula become for a 90° angle?", "Erkläre den Zusammenhang von Kosinussatz und Pythagoras. Was wird aus der Formel bei 90°?"],
          ["Kosinüs teoremi d² = b² + c² − 2bc · cos K biçimindedir. K = 90° iken cos 90° = 0 olduğundan son terim kaybolur ve d² = b² + c², yani Pisagor teoremi elde edilir. Bu yüzden kosinüs teoremi Pisagor teoreminin her açı için genelleştirilmiş hâlidir; −2bc · cos K terimi açının 90°'den farkını hesaba katar.", "The law of cosines is d² = b² + c² − 2bc · cos K. For K = 90°, cos 90° = 0, the last term vanishes and d² = b² + c², Pythagoras' theorem. So the law of cosines generalises Pythagoras to any angle; the term −2bc · cos K accounts for how far the angle is from 90°.", "Der Kosinussatz lautet d² = b² + c² − 2bc · cos K. Bei K = 90° ist cos 90° = 0, der letzte Term fällt weg: d² = b² + c², der Satz des Pythagoras. Der Kosinussatz verallgemeinert ihn also; −2bc · cos K berücksichtigt die Abweichung von 90°."],
          [["cos 90° = 0 ile Pisagor'u elde eder.", "Obtains Pythagoras via cos 90° = 0.", "Erhält Pythagoras mit cos 90° = 0."], ["Genelleme ilişkisini açıklar.", "Explains the generalisation.", "Erklärt die Verallgemeinerung."]]),
      ],
    },
    // --- 2) üç kenarı bilinen çit ---
    {
      vars: { it: { min: 1, max: 6 }, m: { min: 1, max: 3 }, b: "m * pick(it, 3, 5, 7, 8, 5, 16)", c: "m * pick(it, 8, 8, 15, 15, 21, 21)", a: "m * pick(it, 7, 7, 13, 13, 19, 19)" },
      where: [],
      text: gir("Üçgen biçimli bir bahçenin çit uzunlukları |AB| = {c} m, |AC| = {b} m ve |BC| = {a} m'dir. Bahçıvan A köşesindeki açıyı, açıölçer kullanmadan bulmak istiyor.",
        "A triangular garden has fence lengths |AB| = {c} m, |AC| = {b} m and |BC| = {a} m. The gardener wants the angle at corner A without a protractor.",
        "Ein dreieckiger Garten hat Zäune |AB| = {c} m, |AC| = {b} m und |BC| = {a} m. Der Winkel bei A soll ohne Winkelmesser bestimmt werden."),
      figure: (v, f) => ucgen(f, 60, (Math.asin((v.b * Math.sin(Math.PI / 3)) / v.a) * 180) / Math.PI, ["A", "B", "C"], [["PQ", f.n(v.c) + " m"], ["RP", f.n(v.b) + " m"], ["QR", f.n(v.a) + " m"]], null, ["?", null]),
      parts: [
        say(2, "1 / 2", ["cos A kaçtır? Kesir olarak yazınız.", "What is cos A? Give a fraction.", "Wie groß ist cos A? Als Bruch."],
          ["cos A = ({b}² + {c}² − {a}²) / (2 · {b} · {c}) = {=b*c} / {=2*b*c} = 1/2.", "cos A = ({b}² + {c}² − {a}²) / (2 · {b} · {c}) = {=b*c} / {=2*b*c} = 1/2.", "cos A = ({b}² + {c}² − {a}²) / (2 · {b} · {c}) = {=b*c} / {=2*b*c} = 1/2."],
          { kesir: true, partial: [{ points: 1, text: L3("Teoremi cos A için doğru düzenler.", "Rearranges the law for cos A correctly.", "Stellt nach cos A um.") }] }),
        say(2, "60", ["A açısı kaç derecedir?", "What is angle A in degrees?", "Wie groß ist der Winkel A?"],
          ["cos A = 1/2 olan dar açı 60°'dir.", "The acute angle with cosine 1/2 is 60°.", "Der spitze Winkel mit Kosinus 1/2 ist 60°."]),
        say(2, "a + b + c", ["Bahçenin çevresi kaç m'dir?", "What is the garden's perimeter in m?", "Wie groß ist der Umfang (m)?"],
          ["{a} + {b} + {c} = {=a+b+c}.", "{a} + {b} + {c} = {=a+b+c}.", "{a} + {b} + {c} = {=a+b+c}."]),
        say(2, "b * b + c * c + b * c", ["A'daki açı aynı kenarlarla 120° olsaydı |BC|² kaç m² olurdu?", "If the angle at A were 120° with the same two sides, what would |BC|² be, in m²?", "Wäre der Winkel bei A 120° bei gleichen Seiten, wie groß wäre |BC|² (m²)?"],
          ["{=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}.", "{=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}.", "{=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}."]),
        yazi(["cos A'nın işaretine bakarak bir üçgenin A köşesindeki açının dar, dik ya da geniş olduğuna nasıl karar verilir? Bu bahçe için sonucu yazınız.", "How can the sign of cos A tell whether the angle at A is acute, right or obtuse? State the result for this garden.", "Wie entscheidet das Vorzeichen von cos A, ob der Winkel bei A spitz, recht oder stumpf ist? Nenne das Ergebnis für diesen Garten."],
          ["cos A = (b² + c² − a²) / (2bc) ifadesinde payda her zaman pozitiftir; işaret payın işaretidir. b² + c² &gt; a² ise cos A pozitif, açı dar; eşitse cos A = 0, açı dik; küçükse cos A negatif, açı geniştir. Bu bahçede {=b*b} + {=c*c} = {=b*b+c*c} &gt; {=a*a} olduğundan A açısı dardır (60°).", "In cos A = (b² + c² − a²) / (2bc) the denominator is always positive, so the sign is that of the numerator. If b² + c² &gt; a², cos A is positive and the angle acute; if equal, cos A = 0 and the angle right; if smaller, cos A is negative and the angle obtuse. Here {=b*b} + {=c*c} = {=b*b+c*c} &gt; {=a*a}, so A is acute (60°).", "In cos A = (b² + c² − a²) / (2bc) ist der Nenner positiv; das Vorzeichen kommt vom Zähler. Ist b² + c² &gt; a², ist der Winkel spitz; bei Gleichheit recht; sonst stumpf. Hier {=b*b} + {=c*c} = {=b*b+c*c} &gt; {=a*a}: A ist spitz (60°)."],
          [["Paydanın pozitif olduğunu ve payın işaretine bakıldığını belirtir.", "Notes the denominator is positive and the numerator decides.", "Nennt den positiven Nenner."], ["Üç durumu ve bu bahçenin sonucunu doğru yazar.", "States the three cases and this garden's result.", "Nennt die Fälle und das Ergebnis."]]),
      ],
    },
    // --- 3) paralelkenar bahçenin köşegenleri ---
    {
      vars: { it: { min: 1, max: 6 }, m: { min: 1, max: 3 }, b: "m * pick(it, 3, 5, 7, 8, 5, 16)", c: "m * pick(it, 8, 8, 15, 15, 21, 21)", a: "m * pick(it, 7, 7, 13, 13, 19, 19)" },
      where: [],
      text: gir("Paralelkenar biçimli bir bahçenin kenarları {b} m ve {c} m'dir. Bu kenarlar arasındaki dar açı 60°'dir. Bahçeye iki köşegen boyunca yürüyüş yolu yapılacaktır.",
        "A garden shaped like a parallelogram has sides {b} m and {c} m with an acute angle of 60° between them. Footpaths will run along both diagonals.",
        "Ein Garten in Form eines Parallelogramms hat die Seiten {b} m und {c} m mit 60° spitzem Winkel. Entlang beider Diagonalen entstehen Wege."),
      figure: (v, f) => { const k = 200 / (v.c + v.b * 0.5), A = [40, 160], B = [40 + v.c * k, 160], D = [40 + v.b * k * 0.5, 160 - v.b * k * 0.866], C = [B[0] + D[0] - A[0], D[1]], s = f.svg(320, 190); s.add(f.poly([A, B, C, D], "liq"), f.poly([A, B, C, D], "ln"), f.line(B[0], B[1], D[0], D[1], "dash"), f.line(A[0], A[1], C[0], C[1], "dash"), f.text(A[0] + 26, A[1] - 6, "60°", { size: 11, a: "start", halo: true }), f.text((A[0] + B[0]) / 2, 178, f.n(v.c) + " m", { size: 12 }), f.text((A[0] + D[0]) / 2 - 8, (A[1] + D[1]) / 2, f.n(v.b) + " m", { size: 12, a: "end", halo: true })); return s; },
      parts: [
        say(2, "a", ["Kısa köşegenin uzunluğu kaç m'dir?", "How long is the short diagonal in m?", "Wie lang ist die kurze Diagonale (m)?"],
          ["Kısa köşegen 60°'lik açının karşısındadır: {=b*b} + {=c*c} − {=b*c} = {=a*a}; uzunluk {a}.", "The short diagonal is opposite the 60° angle: {=b*b} + {=c*c} − {=b*c} = {=a*a}; length {a}.", "Die kurze Diagonale liegt dem 60°-Winkel gegenüber: {=b*b} + {=c*c} − {=b*c} = {=a*a}; Länge {a}."]),
        say(2, "b * b + c * c + b * c", ["Uzun köşegenin karesi kaç m²'dir?", "What is the square of the long diagonal, in m²?", "Wie groß ist das Quadrat der langen Diagonale (m²)?"],
          ["Uzun köşegen 120°'lik açının karşısındadır: {=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}.", "The long diagonal is opposite the 120° angle: {=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}.", "Die lange Diagonale liegt dem 120°-Winkel gegenüber: {=b*b} + {=c*c} + {=b*c} = {=b*b+c*c+b*c}."],
          { partial: [{ points: 1, text: L3("Komşu açının 120° olduğunu bulur.", "Finds the adjacent angle is 120°.", "Findet den Nachbarwinkel 120°.") }] }),
        say(2, "2 * (b * b + c * c)", ["İki köşegenin karelerinin toplamı kaç m²'dir?", "What is the sum of the squares of the two diagonals, in m²?", "Wie groß ist die Summe der Diagonalenquadrate (m²)?"],
          ["{=a*a} + {=b*b+c*c+b*c} = {=2*(b*b+c*c)}.", "{=a*a} + {=b*b+c*c+b*c} = {=2*(b*b+c*c)}.", "{=a*a} + {=b*b+c*c+b*c} = {=2*(b*b+c*c)}."]),
        say(2, "2 * (b + c)", ["Bahçenin çevresi kaç m'dir?", "What is the garden's perimeter in m?", "Wie groß ist der Umfang (m)?"],
          ["2 · ({b} + {c}) = {=2*(b+c)}.", "2 · ({b} + {c}) = {=2*(b+c)}.", "2 · ({b} + {c}) = {=2*(b+c)}."]),
        yazi(["Üçüncü maddede köşegen karelerinin toplamı neden 2 · ({b}² + {c}²) çıktı? Kosinüs teoremindeki ±{=b*c} terimlerini kullanarak açıklayınız.", "Why did the sum of the squared diagonals come out as 2 · ({b}² + {c}²)? Explain with the ±{=b*c} terms of the law of cosines.", "Warum ergibt die Summe der Diagonalenquadrate 2 · ({b}² + {c}²)? Erkläre mit den Termen ±{=b*c}."],
          ["Paralelkenarda komşu açılar 60° ve 120°'dir ve cos 120° = −cos 60° olur. Kısa köşegen için −2 · {b} · {c} · cos 60° = −{=b*c}, uzun köşegen için −2 · {b} · {c} · cos 120° = +{=b*c} gelir. Toplamda bu iki terim birbirini götürür ve geriye 2 · ({b}² + {c}²) kalır. Bu sonuç her paralelkenar için geçerlidir.", "Adjacent angles of a parallelogram are 60° and 120°, and cos 120° = −cos 60°. The short diagonal has −2 · {b} · {c} · cos 60° = −{=b*c}, the long one −2 · {b} · {c} · cos 120° = +{=b*c}. Adding, these cancel and 2 · ({b}² + {c}²) remains. This holds for every parallelogram.", "Nachbarwinkel im Parallelogramm sind 60° und 120° mit cos 120° = −cos 60°. Kurze Diagonale: −{=b*c}, lange: +{=b*c}. Beim Addieren heben sie sich auf; es bleibt 2 · ({b}² + {c}²). Das gilt für jedes Parallelogramm."],
          [["Komşu açıların kosinüslerinin ters işaretli olduğunu belirtir.", "Notes the cosines of adjacent angles are opposite.", "Nennt die Gegenzeichen."], ["Terimlerin birbirini götürdüğünü gösterir.", "Shows the terms cancel.", "Zeigt das Wegfallen."]]),
      ],
    },
    // --- 4) robot kolu ---
    {
      vars: { it: { min: 1, max: 3 }, m: { min: 1, max: 4 }, b: "m * pick(it, 3, 7, 5)", c: "m * pick(it, 5, 8, 16)", a: "m * pick(it, 7, 13, 19)" },
      where: [],
      text: gir("Bir robot kolunun omuz parçası {c} cm, ön kol parçası {b} cm'dir. Dirsek eklemindeki açı 120° olacak biçimde kilitlenmiştir.",
        "A robot arm has an upper part of {c} cm and a forearm of {b} cm. The elbow joint is locked at 120°.",
        "Ein Roboterarm hat ein Oberteil von {c} cm und einen Unterarm von {b} cm. Das Ellbogengelenk ist auf 120° festgestellt."),
      figure: (v, f) => ucgen(f, 120, (Math.asin((v.b * Math.sin(Math.PI / 3)) / v.a) * 180) / Math.PI, ["D", "O", "U"], [["PQ", f.n(v.c) + " cm"], ["RP", f.n(v.b) + " cm"], ["QR", "?"]], null, ["120°", null]),
      parts: [
        say(2, "a", ["Omuz noktası O ile kolun ucu U arasındaki uzaklık kaç cm'dir?", "How far, in cm, is the shoulder point O from the tip U?", "Wie weit (cm) ist der Schulterpunkt O von der Spitze U entfernt?"],
          ["|OU|² = {c}² + {b}² − 2 · {c} · {b} · cos 120° = {=c*c} + {=b*b} + {=b*c} = {=a*a}; |OU| = {a}.", "|OU|² = {c}² + {b}² − 2 · {c} · {b} · cos 120° = {=c*c} + {=b*b} + {=b*c} = {=a*a}; |OU| = {a}.", "|OU|² = {c}² + {b}² − 2 · {c} · {b} · cos 120° = {=c*c} + {=b*b} + {=b*c} = {=a*a}; |OU| = {a}."],
          { partial: [{ points: 1, text: L3("cos 120° yerine cos 60° kullanır.", "Uses cos 60° instead of cos 120°.", "Nimmt cos 60° statt cos 120°.") }] }),
        say(2, "b + c", ["Kol tamamen açıldığında (açı 180°) uç omuzdan kaç cm uzakta olur?", "With the arm fully straight (180°), how far is the tip from the shoulder, in cm?", "Wie weit ist die Spitze bei ganz gestrecktem Arm (180°) entfernt (cm)?"],
          ["{c} + {b} = {=b+c}.", "{c} + {b} = {=b+c}.", "{c} + {b} = {=b+c}."]),
        say(2, "b * b + c * c - b * c", ["Dirsek 60°'ye kilitlenirse |OU|² kaç cm² olur?", "If the elbow is locked at 60°, what is |OU|² in cm²?", "Bei 60° am Ellbogen: wie groß ist |OU|² (cm²)?"],
          ["{=c*c} + {=b*b} − {=b*c} = {=b*b+c*c-b*c}.", "{=c*c} + {=b*b} − {=b*c} = {=b*b+c*c-b*c}.", "{=c*c} + {=b*b} − {=b*c} = {=b*b+c*c-b*c}."]),
        say(2, "c - b", ["Kol tamamen katlandığında (açı 0°) uç omuzdan kaç cm uzakta olur?", "With the arm fully folded (0°), how far is the tip from the shoulder, in cm?", "Wie weit ist die Spitze bei ganz eingeklapptem Arm (0°) (cm)?"],
          ["{c} − {b} = {=c-b}.", "{c} − {b} = {=c-b}.", "{c} − {b} = {=c-b}."]),
        yazi(["Dirsek açısı 0°'den 180°'ye doğru büyüdükçe |OU| uzaklığı nasıl değişir? Kosinüs teoremiyle açıklayınız ve uzaklığın hangi aralıkta kaldığını yazınız.", "How does |OU| change as the elbow angle grows from 0° to 180°? Explain with the law of cosines and give the interval for the distance.", "Wie ändert sich |OU|, wenn der Winkel von 0° bis 180° wächst? Erkläre mit dem Kosinussatz und nenne das Intervall."],
          ["|OU|² = {c}² + {b}² − 2 · {c} · {b} · cos D. Açı 0°'den 180°'ye büyürken cos D, 1'den −1'e azalır; çıkarılan terim küçülür ve |OU| sürekli artar. En küçük değer açı 0° iken {c} − {b} = {=c-b} cm, en büyük değer açı 180° iken {c} + {b} = {=b+c} cm olur; uzaklık {=c-b} ile {=b+c} cm arasında kalır.", "|OU|² = {c}² + {b}² − 2 · {c} · {b} · cos D. As D grows from 0° to 180°, cos D falls from 1 to −1, the subtracted term shrinks and |OU| keeps growing. The minimum at 0° is {c} − {b} = {=c-b} cm and the maximum at 180° is {c} + {b} = {=b+c} cm; the distance stays between {=c-b} and {=b+c} cm.", "|OU|² = {c}² + {b}² − 2 · {c} · {b} · cos D. Wächst D von 0° auf 180°, fällt cos D von 1 auf −1; |OU| wächst stetig. Minimum bei 0°: {=c-b} cm, Maximum bei 180°: {=b+c} cm; der Abstand liegt dazwischen."],
          [["cos D'nin azaldığını ve uzaklığın arttığını açıklar.", "Explains cos D decreases and the distance grows.", "Erklärt fallendes cos D."], ["En küçük ve en büyük değerleri doğru verir.", "Gives the minimum and maximum correctly.", "Nennt Minimum und Maximum."]]),
      ],
    },
    // --- 5) saatin akrep ve yelkovanı ---
    {
      vars: { it: { min: 1, max: 3 }, m: { min: 1, max: 4 }, b: "m * pick(it, 3, 7, 5)", c: "m * pick(it, 5, 8, 16)", a: "m * pick(it, 7, 13, 19)" },
      where: [],
      text: gir("Bir kule saatinin yelkovanı {c} dm, akrebi {b} dm uzunluğundadır. İki kol saatin merkezine bağlıdır ve kolların uçları arasındaki uzaklık ölçülüyor.",
        "A tower clock has a minute hand {c} dm and an hour hand {b} dm long. Both are fixed at the centre, and the distance between their tips is measured.",
        "Eine Turmuhr hat einen Minutenzeiger von {c} dm und einen Stundenzeiger von {b} dm. Gemessen wird der Abstand der Zeigerspitzen."),
      figure: (v, f) => { const s = f.svg(320, 212), O = [160, 100], R = 80, kM = R / v.c, M = [O[0], O[1] - v.c * kM], H = [O[0] + v.b * kM * Math.sin((4 * Math.PI) / 6), O[1] - v.b * kM * Math.cos((4 * Math.PI) / 6)]; s.add(f.circle(O[0], O[1], R + 10, "ln"), f.line(O[0], O[1], M[0], M[1], "ln"), f.line(O[0], O[1], H[0], H[1], "ln"), f.line(M[0], M[1], H[0], H[1], "dash"), f.circle(O[0], O[1], 3, "dot"), f.text(O[0] + 42, O[1] - 18, "?", { size: 12, cls: "b", halo: true }), f.text(O[0] - 6, O[1] - 40, f.n(v.c) + " dm", { size: 11, a: "end", halo: true }), f.text(O[0] - 4, O[1] + 26, f.n(v.b) + " dm", { size: 11, a: "end", halo: true }), f.text(O[0], O[1] + R + 26, "04.00", { size: 11, cls: "mut" })); return s; },
      parts: [
        say(2, "a", ["Saat tam 04.00 iken kolların uçları arasındaki uzaklık kaç dm'dir?", "At exactly 4:00, how far apart are the tips in dm?", "Um genau 4:00 Uhr: wie weit (dm) sind die Spitzen voneinander entfernt?"],
          ["04.00'te kollar arasındaki açı 4 · 30° = 120°: {=c*c} + {=b*b} + {=b*c} = {=a*a}; uzaklık {a}.", "At 4:00 the angle is 4 · 30° = 120°: {=c*c} + {=b*b} + {=b*c} = {=a*a}; distance {a}.", "Um 4:00 beträgt der Winkel 4 · 30° = 120°: {=c*c} + {=b*b} + {=b*c} = {=a*a}; Abstand {a}."],
          { partial: [{ points: 1, text: L3("Açının 120° olduğunu bulur.", "Finds the angle is 120°.", "Findet 120°.") }] }),
        say(2, "b * b + c * c - b * c", ["Saat tam 02.00 iken uçlar arasındaki uzaklığın karesi kaç dm²'dir?", "At exactly 2:00, what is the square of the distance between the tips, in dm²?", "Um 2:00 Uhr: wie groß ist das Abstandsquadrat (dm²)?"],
          ["02.00'de açı 60°: {=c*c} + {=b*b} − {=b*c} = {=b*b+c*c-b*c}.", "At 2:00 the angle is 60°: {=c*c} + {=b*b} − {=b*c} = {=b*b+c*c-b*c}.", "Um 2:00 sind es 60°: {=c*c} + {=b*b} − {=b*c} = {=b*b+c*c-b*c}."]),
        say(2, "b + c", ["Saat tam 06.00 iken uçlar arasındaki uzaklık kaç dm'dir?", "At exactly 6:00, how far apart are the tips in dm?", "Um 6:00 Uhr: wie weit (dm) sind die Spitzen entfernt?"],
          ["Kollar zıt yönde, açı 180°: {c} + {b} = {=b+c}.", "The hands point opposite ways, 180°: {c} + {b} = {=b+c}.", "Die Zeiger zeigen entgegengesetzt, 180°: {c} + {b} = {=b+c}."]),
        say(2, "b * b + c * c", ["Saat tam 03.00 iken uçlar arasındaki uzaklığın karesi kaç dm²'dir?", "At exactly 3:00, what is the square of the distance, in dm²?", "Um 3:00 Uhr: wie groß ist das Abstandsquadrat (dm²)?"],
          ["Açı 90°, Pisagor: {=c*c} + {=b*b} = {=b*b+c*c}.", "The angle is 90°, Pythagoras: {=c*c} + {=b*b} = {=b*b+c*c}.", "90°, Pythagoras: {=c*c} + {=b*b} = {=b*b+c*c}."]),
        yazi(["Saat 08.00 ile 04.00'te uçlar arasındaki uzaklıklar eşit midir? Açıları ve kosinüs teoremini kullanarak açıklayınız.", "Are the distances between the tips equal at 8:00 and at 4:00? Explain with the angles and the law of cosines.", "Ist der Abstand der Spitzen um 8:00 und um 4:00 gleich? Erkläre mit den Winkeln und dem Kosinussatz."],
          ["Evet. 04.00'te kollar arasındaki açı 120°'dir. 08.00'te bir yönden ölçülen açı 240°, diğer yönden 360° − 240° = 120°'dir; üçgende kullanılan açı 180°'den küçük olan 120°'dir. Kenarlar ({c} dm ve {b} dm) ve aradaki açı aynı olduğundan kosinüs teoremi aynı sonucu verir: uzaklık {a} dm.", "Yes. At 4:00 the angle between the hands is 120°. At 8:00 it is 240° one way and 360° − 240° = 120° the other; the triangle uses the angle under 180°, which is 120°. With the same sides ({c} dm and {b} dm) and the same included angle, the law of cosines gives the same result: {a} dm.", "Ja. Um 4:00 sind es 120°. Um 8:00 sind es in einer Richtung 240°, in der anderen 360° − 240° = 120°; im Dreieck zählt der Winkel unter 180°, also 120°. Gleiche Seiten und gleicher Winkel ergeben mit dem Kosinussatz denselben Abstand: {a} dm."],
          [["08.00'teki açının da 120° olduğunu gösterir.", "Shows the angle at 8:00 is also 120°.", "Zeigt 120° auch um 8:00."], ["Aynı kenar ve açıyla aynı uzaklık çıktığını açıklar.", "Explains same sides and angle give the same distance.", "Erklärt den gleichen Abstand."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-kosinus-teoremi", topic: "mat-trigonometri", level: 3, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
