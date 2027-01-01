// MATEMATİK · 10. sınıf, sinüs teoremi (açık uçlu, #306): fenerlerden tekne konumu, fıskiyeli çiçek tarhı, kamp ile göl
// arası yol, vinç kolu ve halat köprüsü. sin 30° = 0,5, sin 37° = 0,6, sin 53° = 0,8 alınır; her kurgunun kendi bağlamı vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-sinus-acik.js üçgeni koordinatlarla kurup bağımsız çözer.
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
  const ucgen = (f, aP, aQ, ad, et, not) => {
    const r = (d) => (d * Math.PI) / 180, aR = 180 - aP - aQ, c = Math.sin(r(aR)), b = Math.sin(r(aQ));
    const P0 = [0, 0], Q0 = [c, 0], R0 = [b * Math.cos(r(aP)), b * Math.sin(r(aP))];
    const xs = [P0[0], Q0[0], R0[0]], ys = [P0[1], Q0[1], R0[1]], w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    const k = Math.min(230 / w, 130 / h), ox = 160 - ((Math.max(...xs) + Math.min(...xs)) / 2) * k, oy = 170;
    const M = (p) => [ox + p[0] * k, oy - p[1] * k], P = M(P0), Q = M(Q0), R = M(R0);
    const s = f.svg(320, not ? 222 : 206);
    s.add(f.poly([P, Q, R], "liq"), f.poly([P, Q, R], "ln"));
    const V = { P, Q, R }, G = [(P[0] + Q[0] + R[0]) / 3, (P[1] + Q[1] + R[1]) / 3];
    [[P, ad[0]], [Q, ad[1]], [R, ad[2]]].forEach(([X, n]) => { const dx = X[0] - G[0], dy = X[1] - G[1], L0 = Math.hypot(dx, dy); s.add(f.text(X[0] + (dx / L0) * 14, X[1] + (dy / L0) * 14 + 4, n, { size: 12, cls: "b" })); });
    [[P, aP], [Q, aQ]].forEach(([X, a]) => { const dx = G[0] - X[0], dy = G[1] - X[1], L0 = Math.hypot(dx, dy); s.add(f.text(X[0] + (dx / L0) * 30, X[1] + (dy / L0) * 30 + 4, f.n(a) + "°", { size: 11, halo: true })); });
    (et || []).forEach(([kn, m]) => { const A = V[kn[0]], B = V[kn[1]], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = mx - G[0], dy = my - G[1], L0 = Math.hypot(dx, dy) || 1; const ux = dx / L0, uy = dy / L0; s.add(f.text(mx + ux * 8, my + uy * 12 + 4, m, { size: 12, halo: true, a: ux > 0.5 ? "start" : ux < -0.5 ? "end" : "middle" })); });
    if (not) s.add(f.text(160, 216, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const AC = [
    // --- 1) iki fener ve tekne ---
    {
      vars: { iA: { min: 1, max: 3 }, iB: { min: 1, max: 7 }, m: { min: 1, max: 12 }, A: "pick(iA, 30, 37, 53)", B: "pick(iB, 30, 37, 53, 90, 127, 143, 150)", sA: "pick(iA, 5, 6, 8)", sB: "pick(iB, 5, 6, 8, 10, 8, 6, 5)", a: "sA * m", b: "sB * m" },
      where: ["A + B < 180", "sA != sB"],
      text: gir("Kıyıdaki F₁ ve F₂ fenerleri arasındaki uzaklık {a} km'dir. Denizdeki T teknesinden iki fener arasındaki açı {A}°, F₁ fenerinden tekne ile F₂ arasındaki açı {B}° olarak ölçülüyor. Alınız: sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x.",
        "The lighthouses F₁ and F₂ on the shore are {a} km apart. From boat T the angle between the two lighthouses is {A}°, and from F₁ the angle between the boat and F₂ is {B}°. Use sin 30° = 0.5, sin 37° = 0.6, sin 53° = 0.8, sin 90° = 1 and sin(180° − x) = sin x.",
        "Die Leuchttürme F₁ und F₂ an der Küste sind {a} km voneinander entfernt. Vom Boot T aus beträgt der Winkel zwischen beiden Türmen {A}°, von F₁ aus der Winkel zwischen Boot und F₂ {B}°. Nimm sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x."),
      figure: (v, f) => ucgen(f, v.A, v.B, ["T", "F₁", "F₂"], [["QR", f.n(v.a) + " km"], ["RP", "?"]]),
      parts: [
        say(2, "b", ["Teknenin F₂ fenerine uzaklığı kaç km'dir?", "How far, in km, is the boat from lighthouse F₂?", "Wie weit (km) ist das Boot von F₂ entfernt?"],
          ["Sinüs teoremi: |TF₂| / sin {B}° = |F₁F₂| / sin {A}°. |TF₂| = {a} · {=sB/10} / {=sA/10} = {b}.", "Law of sines: |TF₂| / sin {B}° = |F₁F₂| / sin {A}°. |TF₂| = {a} · {=sB/10} / {=sA/10} = {b}.", "Sinussatz: |TF₂| / sin {B}° = |F₁F₂| / sin {A}°. |TF₂| = {a} · {=sB/10} / {=sA/10} = {b}."],
          { partial: [{ points: 1, text: L3("Teoremi kurar ama karşı açıları karıştırır.", "Sets up the law but mixes up the opposite angles.", "Stellt den Satz auf, verwechselt aber die Gegenwinkel.") }] }),
        say(2, "sA / sB", ["|F₁F₂| / |TF₂| oranı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "What is the ratio |F₁F₂| / |TF₂|? Give it in lowest terms.", "Wie groß ist |F₁F₂| / |TF₂|? Als gekürzter Bruch."],
          ["Oran sinüslerin oranıdır: {=sA/10} / {=sB/10} = {=sA/sB:k}.", "The ratio equals the ratio of the sines: {=sA/10} / {=sB/10} = {=sA/sB:k}.", "Das Verhältnis ist das der Sinuswerte: {=sA/10} / {=sB/10} = {=sA/sB:k}."], { kesir: true }),
        say(2, "5 * m", ["T, F₁ ve F₂ noktalarından geçen çemberin yarıçapı kaç km'dir?", "What is the radius, in km, of the circle through T, F₁ and F₂?", "Wie groß ist der Radius (km) des Kreises durch T, F₁ und F₂?"],
          ["|F₁F₂| / sin {A}° = 2R: {a} / {=sA/10} = {=10*m}, R = {=5*m}.", "|F₁F₂| / sin {A}° = 2R: {a} / {=sA/10} = {=10*m}, R = {=5*m}.", "|F₁F₂| / sin {A}° = 2R: {a} / {=sA/10} = {=10*m}, R = {=5*m}."]),
        say(2, "2 * b", ["Açılar aynı kalıp fenerler arası uzaklık {=2*a} km olsaydı |TF₂| kaç km olurdu?", "With the same angles but the lighthouses {=2*a} km apart, how long would |TF₂| be in km?", "Bei gleichen Winkeln und {=2*a} km Abstand der Türme: wie lang wäre |TF₂| (km)?"],
          ["Açılar aynı, üçgenler benzer; kenarlar da iki katına çıkar: 2 · {b} = {=2*b}.", "Same angles mean similar triangles; the sides double as well: 2 · {b} = {=2*b}.", "Gleiche Winkel, ähnliche Dreiecke; die Seiten verdoppeln sich: 2 · {b} = {=2*b}."]),
        yazi(["|TF₂| ile |F₁F₂| uzaklıklarından hangisi daha büyüktür? Bunu hesap yapmadan açılara bakarak nasıl söyleyebileceğinizi sinüs teoremiyle açıklayınız.", "Which is longer, |TF₂| or |F₁F₂|? Explain with the law of sines how you can tell from the angles without calculating.", "Was ist länger, |TF₂| oder |F₁F₂|? Erkläre mit dem Sinussatz, wie man das ohne Rechnung an den Winkeln sieht."],
          ["Sinüs teoremine göre kenarlar karşılarındaki açının sinüsüyle orantılıdır. |F₁F₂|'nin karşısında {A}° (sinüsü {=sA/10}), |TF₂|'nin karşısında {B}° (sinüsü {=sB/10}) vardır. Sinüsü büyük olan açının karşısındaki kenar daha uzundur: {if:sB > sA|bu yüzden teknenin F₂ fenerine uzaklığı daha büyüktür.|bu yüzden iki fener arasındaki uzaklık daha büyüktür.}", "By the law of sines the sides are proportional to the sines of the opposite angles. Opposite |F₁F₂| is {A}° (sine {=sA/10}), opposite |TF₂| is {B}° (sine {=sB/10}). The side opposite the angle with the larger sine is longer: {if:sB > sA|so the distance from the boat to F₂ is longer.|so the distance between the lighthouses is longer.}", "Nach dem Sinussatz sind die Seiten proportional zum Sinus des Gegenwinkels. Gegenüber |F₁F₂| liegt {A}° (Sinus {=sA/10}), gegenüber |TF₂| liegt {B}° (Sinus {=sB/10}). Die Seite gegenüber dem größeren Sinus ist länger: {if:sB > sA|also ist der Abstand vom Boot zu F₂ größer.|also ist der Abstand zwischen den Türmen größer.}"],
          [["Kenarların karşı açıların sinüsüyle orantılı olduğunu belirtir.", "States sides are proportional to the sines of opposite angles.", "Nennt die Proportionalität zum Sinus."], ["Doğru kenarı seçip sinüs değerleriyle gerekçelendirir.", "Picks the right side and justifies with the sines.", "Wählt die richtige Seite mit Begründung."]]),
      ],
    },
    // --- 2) fıskiyeli çiçek tarhı ---
    {
      vars: { iA: { min: 1, max: 3 }, iB: { min: 1, max: 7 }, m: { min: 1, max: 12 }, A: "pick(iA, 30, 37, 53)", B: "pick(iB, 30, 37, 53, 90, 127, 143, 150)", sA: "pick(iA, 5, 6, 8)", sB: "pick(iB, 5, 6, 8, 10, 8, 6, 5)", a: "sA * m", b: "sB * m" },
      where: ["A + B < 180", "sA != sB"],
      text: gir("Bir parkta ABC üçgeni biçiminde bir çiçek tarhı var. |BC| = {a} m, A açısı {A}°, B açısı {B}°'dir. Tarhın üç köşesini de tam ıslatacak bir fıskiye, üçgenin çevrel çemberinin merkezine konacaktır. Alınız: sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x.",
        "A park has a flower bed shaped like triangle ABC: |BC| = {a} m, angle A is {A}° and angle B is {B}°. A sprinkler that just reaches all three corners will be placed at the centre of the circumscribed circle. Use sin 30° = 0.5, sin 37° = 0.6, sin 53° = 0.8, sin 90° = 1 and sin(180° − x) = sin x.",
        "In einem Park liegt ein dreieckiges Beet ABC: |BC| = {a} m, Winkel A = {A}°, Winkel B = {B}°. Ein Sprenger, der alle drei Ecken genau erreicht, steht im Mittelpunkt des Umkreises. Nimm sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x."),
      figure: (v, f) => { const s = ucgen(f, v.A, v.B, ["A", "B", "C"], [["QR", f.n(v.a) + " m"]], L(f, "fıskiye çevrel çemberin merkezinde", "sprinkler at the circumcentre", "Sprenger im Umkreismittelpunkt")); return s; },
      parts: [
        say(2, "5 * m", ["Fıskiyenin suyu kaç m uzağa ulaşmalıdır (çevrel çemberin yarıçapı)?", "How far, in m, must the water reach (the circumradius)?", "Wie weit (m) muss das Wasser reichen (Umkreisradius)?"],
          ["2R = |BC| / sin {A}° = {a} / {=sA/10} = {=10*m}; R = {=5*m}.", "2R = |BC| / sin {A}° = {a} / {=sA/10} = {=10*m}; R = {=5*m}.", "2R = |BC| / sin {A}° = {a} / {=sA/10} = {=10*m}; R = {=5*m}."],
          { partial: [{ points: 1, text: L3("2R'yi bulur ama yarıya bölmez.", "Finds 2R but does not halve it.", "Findet 2R, halbiert aber nicht.") }] }),
        say(2, "b", ["|AC| kenarı kaç m'dir?", "How long is side |AC| in m?", "Wie lang ist |AC| in m?"],
          ["|AC| = 2R · sin {B}° = {=10*m} · {=sB/10} = {b}.", "|AC| = 2R · sin {B}° = {=10*m} · {=sB/10} = {b}.", "|AC| = 2R · sin {B}° = {=10*m} · {=sB/10} = {b}."]),
        say(2, "a + b", ["Tarhın BC ve AC kenarlarına çit çekilecektir. Kaç m çit gerekir?", "Fences go along sides BC and AC. How many m of fence are needed?", "An BC und AC kommt ein Zaun. Wie viele m Zaun braucht man?"],
          ["{a} + {b} = {=a+b}.", "{a} + {b} = {=a+b}.", "{a} + {b} = {=a+b}."]),
        say(2, "10 * m", ["Tarhın bir kenarı çevrel çemberin çapı olsaydı o kenar kaç m olurdu?", "If one side of the bed were a diameter of the circle, how long would that side be, in m?", "Wäre eine Seite ein Durchmesser des Umkreises, wie lang wäre sie (m)?"],
          ["Çap 2R = {=10*m}.", "The diameter is 2R = {=10*m}.", "Der Durchmesser ist 2R = {=10*m}."]),
        yazi(["Çevrel çemberin çapını gören açı 90° olur. Buna göre bir kenarın karşısındaki açı 90° ise o kenar ile 2R arasında nasıl bir ilişki vardır? Bunun sinüs teoremiyle uyumlu olduğunu gösteriniz.", "An angle subtending a diameter is 90°. If the angle opposite a side is 90°, how does that side relate to 2R? Show this agrees with the law of sines.", "Ein Winkel über einem Durchmesser ist 90°. Wie hängt eine Seite gegenüber 90° mit 2R zusammen? Zeige, dass das zum Sinussatz passt."],
          ["Karşısındaki açı 90° olan kenar, çapı gören kenardır; yani çapın kendisidir ve uzunluğu 2R'dir. Sinüs teoremi kenar / sin(karşı açı) = 2R der. Açı 90° iken sin 90° = 1 olduğundan kenar = 2R · 1 = 2R bulunur; iki sonuç aynıdır. Bu tarhta 2R = {=10*m} m'dir.", "The side opposite a 90° angle subtends the diameter, so it is the diameter, of length 2R. The law of sines says side / sin(opposite angle) = 2R; with sin 90° = 1 the side equals 2R · 1 = 2R, the same result. Here 2R = {=10*m} m.", "Die Seite gegenüber 90° ist der Durchmesser, also 2R lang. Der Sinussatz sagt Seite / sin(Gegenwinkel) = 2R; mit sin 90° = 1 ist die Seite 2R. Beide Ergebnisse stimmen überein. Hier ist 2R = {=10*m} m."],
          [["Kenarın çap olduğunu belirtir.", "States that the side is the diameter.", "Nennt den Durchmesser."], ["sin 90° = 1 ile sinüs teoremine bağlar.", "Links it to the law of sines via sin 90° = 1.", "Verbindet mit sin 90° = 1."]]),
      ],
    },
    // --- 3) kamp, göl ve zirve ---
    {
      vars: { iA: { min: 1, max: 3 }, iB: { min: 1, max: 7 }, m: { min: 1, max: 12 }, A: "pick(iA, 30, 37, 53)", B: "pick(iB, 30, 37, 53, 90, 127, 143, 150)", sA: "pick(iA, 5, 6, 8)", sB: "pick(iB, 5, 6, 8, 10, 8, 6, 5)", a: "sA * m", b: "sB * m" },
      where: ["A + B < 180", "sA != sB"],
      text: gir("Bir yürüyüş haritasında K kampı, G gölü ve Z zirvesi bir üçgen oluşturuyor. Göl ile zirve arasındaki yol {a} km'dir. Kamptan bakınca göl ile zirve arasındaki açı {A}°, gölden bakınca kamp ile zirve arasındaki açı {B}°'dir. Alınız: sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x.",
        "On a hiking map camp K, lake G and summit Z form a triangle. The path between lake and summit is {a} km. From the camp the angle between lake and summit is {A}°, from the lake the angle between camp and summit is {B}°. Use sin 30° = 0.5, sin 37° = 0.6, sin 53° = 0.8, sin 90° = 1 and sin(180° − x) = sin x.",
        "Auf einer Wanderkarte bilden Lager K, See G und Gipfel Z ein Dreieck. Der Weg zwischen See und Gipfel ist {a} km lang. Vom Lager aus ist der Winkel zwischen See und Gipfel {A}°, vom See aus der Winkel zwischen Lager und Gipfel {B}°. Nimm sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x."),
      figure: (v, f) => ucgen(f, v.A, v.B, ["K", "G", "Z"], [["QR", f.n(v.a) + " km"], ["RP", "?"]]),
      parts: [
        say(2, "b", ["Kamp ile zirve arasındaki uzaklık kaç km'dir?", "How far, in km, is the camp from the summit?", "Wie weit (km) ist das Lager vom Gipfel entfernt?"],
          ["|KZ| / sin {B}° = |GZ| / sin {A}°; |KZ| = {a} · {=sB/10} / {=sA/10} = {b}.", "|KZ| / sin {B}° = |GZ| / sin {A}°; |KZ| = {a} · {=sB/10} / {=sA/10} = {b}.", "|KZ| / sin {B}° = |GZ| / sin {A}°; |KZ| = {a} · {=sB/10} / {=sA/10} = {b}."],
          { partial: [{ points: 1, text: L3("Oranı ters kurar.", "Sets up the ratio upside down.", "Stellt das Verhältnis umgekehrt auf.") }] }),
        say(2, "abs(b - a)", ["Zirveye kamptan gitmek ile gölden gitmek arasındaki yol farkı kaç km'dir?", "What is the difference, in km, between going to the summit from the camp and from the lake?", "Wie groß ist der Unterschied (km) zwischen dem Weg vom Lager und vom See zum Gipfel?"],
          ["|{b} − {a}| = {=abs(b-a)}.", "|{b} − {a}| = {=abs(b-a)}.", "|{b} − {a}| = {=abs(b-a)}."]),
        say(2, "10 * m", ["Sinüs teoremindeki ortak oran |GZ| / sin {A}° kaçtır?", "What is the common ratio |GZ| / sin {A}° in the law of sines?", "Wie groß ist das gemeinsame Verhältnis |GZ| / sin {A}°?"],
          ["{a} / {=sA/10} = {=10*m}.", "{a} / {=sA/10} = {=10*m}.", "{a} / {=sA/10} = {=10*m}."]),
        say(2, "sB * 100 / sA", ["Kamp-zirve yolu, göl-zirve yolunun yüzde kaçıdır?", "The camp–summit distance is what percent of the lake–summit distance?", "Wie viel Prozent des Weges See–Gipfel ist der Weg Lager–Gipfel?"],
          ["{b} / {a} · 100 = {=sB*100/sA}.", "{b} / {a} · 100 = {=sB*100/sA}.", "{b} / {a} · 100 = {=sB*100/sA}."]),
        yazi(["Bir öğrenci kamp-zirve uzaklığını |KZ| = {a} · sin {A}° / sin {B}° diye hesaplıyor. Öğrencinin hatasını bulunuz ve doğru eşitliği açıklayınız.", "A student computes |KZ| = {a} · sin {A}° / sin {B}°. Find the mistake and explain the correct equation.", "Jemand rechnet |KZ| = {a} · sin {A}° / sin {B}°. Finde den Fehler und erkläre die richtige Gleichung."],
          ["Öğrenci sinüsleri ters yazmıştır. Sinüs teoreminde her kenar kendi karşısındaki açının sinüsüyle eşleşir: |KZ|'nin karşısında G açısı ({B}°), |GZ|'nin karşısında K açısı ({A}°) vardır. Doğrusu |KZ| / sin {B}° = |GZ| / sin {A}°, yani |KZ| = {a} · sin {B}° / sin {A}° = {b} km'dir.", "The student swapped the sines. Each side pairs with the sine of its opposite angle: opposite |KZ| is angle G ({B}°), opposite |GZ| is angle K ({A}°). So |KZ| / sin {B}° = |GZ| / sin {A}°, giving |KZ| = {a} · sin {B}° / sin {A}° = {b} km.", "Die Sinuswerte sind vertauscht. Jede Seite gehört zum Sinus ihres Gegenwinkels: gegenüber |KZ| liegt G ({B}°), gegenüber |GZ| liegt K ({A}°). Also |KZ| / sin {B}° = |GZ| / sin {A}°, |KZ| = {a} · sin {B}° / sin {A}° = {b} km."],
          [["Sinüslerin ters yazıldığını belirtir.", "States that the sines are swapped.", "Nennt die Vertauschung."], ["Kenar ile karşı açıyı doğru eşleştirip doğru sonucu verir.", "Matches sides to opposite angles and gives the right result.", "Ordnet richtig zu und nennt das Ergebnis."]]),
      ],
    },
    // --- 4) vinç kolu ---
    {
      vars: { iA: { min: 1, max: 3 }, iB: { min: 1, max: 7 }, m: { min: 1, max: 12 }, A: "pick(iA, 30, 37, 53)", B: "pick(iB, 30, 37, 53, 90, 127, 143, 150)", sA: "pick(iA, 5, 6, 8)", sB: "pick(iB, 5, 6, 8, 10, 8, 6, 5)", a: "sA * m", b: "sB * m" },
      where: ["A + B < 180", "sA != sB"],
      text: gir("Bir vinçte O eklem noktası, U kol ucu ve Y yük bağlantı noktası bir üçgen oluşturuyor. |UY| çelik halatı {a} m'dir. O noktasındaki açı {A}°, U noktasındaki açı {B}°'dir. Alınız: sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x.",
        "On a crane, joint O, arm tip U and load point Y form a triangle. The steel cable |UY| is {a} m. The angle at O is {A}° and the angle at U is {B}°. Use sin 30° = 0.5, sin 37° = 0.6, sin 53° = 0.8, sin 90° = 1 and sin(180° − x) = sin x.",
        "An einem Kran bilden Gelenk O, Armspitze U und Lastpunkt Y ein Dreieck. Das Stahlseil |UY| ist {a} m lang. Der Winkel bei O ist {A}°, der bei U {B}°. Nimm sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x."),
      figure: (v, f) => ucgen(f, v.A, v.B, ["O", "U", "Y"], [["QR", f.n(v.a) + " m"], ["RP", "?"]]),
      parts: [
        say(2, "b", ["|OY| uzunluğu kaç m'dir?", "How long is |OY| in m?", "Wie lang ist |OY| in m?"],
          ["|OY| = {a} · sin {B}° / sin {A}° = {a} · {=sB/10} / {=sA/10} = {b}.", "|OY| = {a} · sin {B}° / sin {A}° = {a} · {=sB/10} / {=sA/10} = {b}.", "|OY| = {a} · sin {B}° / sin {A}° = {a} · {=sB/10} / {=sA/10} = {b}."]),
        say(2, "5 * m", ["O, U ve Y noktalarından geçen çemberin yarıçapı kaç m'dir?", "What is the radius, in m, of the circle through O, U and Y?", "Radius (m) des Kreises durch O, U und Y?"],
          ["2R = {a} / {=sA/10} = {=10*m}; R = {=5*m}.", "2R = {a} / {=sA/10} = {=10*m}; R = {=5*m}.", "2R = {a} / {=sA/10} = {=10*m}; R = {=5*m}."]),
        say(2, "3 * a / 2", ["O'daki açı aynı kalıp halat 1,5 katına uzatılırsa çevrel çemberin çapı ile halatın oranı değişmez. Yeni halat kaç m olur?", "With the angle at O unchanged, the cable is made 1.5 times as long; the ratio of diameter to cable stays the same. How long is the new cable, in m?", "Bei gleichem Winkel bei O wird das Seil 1,5-mal so lang; das Verhältnis Durchmesser zu Seil bleibt. Wie lang ist das neue Seil (m)?"],
          ["1,5 · {a} = {=3*a/2}.", "1.5 · {a} = {=3*a/2}.", "1,5 · {a} = {=3*a/2}."]),
        say(2, "15 * m", ["Bu durumda yeni çevrel çemberin çapı kaç m olur?", "What is the new circumscribed diameter then, in m?", "Wie groß ist dann der neue Umkreisdurchmesser (m)?"],
          ["{=3*a/2} / {=sA/10} = {=15*m}.", "{=3*a/2} / {=sA/10} = {=15*m}.", "{=3*a/2} / {=sA/10} = {=15*m}."]),
        yazi(["O'daki açı sabitken halat uzadıkça çevrel çemberin neden aynı oranda büyüdüğünü sinüs teoremiyle açıklayınız.", "Explain with the law of sines why, with the angle at O fixed, the circumscribed circle grows in the same ratio as the cable.", "Erkläre mit dem Sinussatz, warum der Umkreis bei festem Winkel bei O im selben Verhältnis wie das Seil wächst."],
          ["Sinüs teoremine göre 2R = |UY| / sin {A}°. O'daki açı değişmediği için sin {A}° = {=sA/10} sabittir; 2R, halat uzunluğunun sabit bir sayıyla bölümüdür. Halat 1,5 katına çıkınca 2R de 1,5 katına çıkar: {=10*m} m'den {=15*m} m'ye.", "By the law of sines 2R = |UY| / sin {A}°. The angle at O is fixed, so sin {A}° = {=sA/10} is constant and 2R is the cable length divided by a constant. When the cable grows 1.5 times, so does 2R: from {=10*m} m to {=15*m} m.", "Nach dem Sinussatz ist 2R = |UY| / sin {A}°. Da der Winkel fest ist, ist sin {A}° = {=sA/10} konstant und 2R die Seillänge geteilt durch eine Konstante. Wächst das Seil auf das 1,5-Fache, dann auch 2R: von {=10*m} m auf {=15*m} m."],
          [["2R = kenar / sin(karşı açı) eşitliğini kullanır.", "Uses 2R = side / sin(opposite angle).", "Nutzt 2R = Seite / sin(Gegenwinkel)."], ["Sinüsün sabit kaldığını ve orantıyı açıklar.", "Explains the constant sine and the proportion.", "Erklärt den konstanten Sinus und die Proportion."]]),
      ],
    },
    // --- 5) halat köprüsü ---
    {
      vars: { iA: { min: 1, max: 3 }, iB: { min: 1, max: 7 }, m: { min: 1, max: 12 }, A: "pick(iA, 30, 37, 53)", B: "pick(iB, 30, 37, 53, 90, 127, 143, 150)", sA: "pick(iA, 5, 6, 8)", sB: "pick(iB, 5, 6, 8, 10, 8, 6, 5)", a: "sA * m", b: "sB * m" },
      where: ["A + B < 180", "sA != sB"],
      text: gir("Bir vadinin iki yakasındaki P ve Q direkleri arasına halat köprü kurulacaktır. Ölçüm için aynı yakada R noktası seçiliyor: |QR| = {a} m, P'deki açı (Q ile R arasında) {A}°, Q'daki açı (P ile R arasında) {B}°'dir. Alınız: sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x.",
        "A rope bridge will join posts P and Q on two sides of a valley. A point R is chosen for measuring: |QR| = {a} m, the angle at P (between Q and R) is {A}° and the angle at Q (between P and R) is {B}°. Use sin 30° = 0.5, sin 37° = 0.6, sin 53° = 0.8, sin 90° = 1 and sin(180° − x) = sin x.",
        "Zwischen den Pfosten P und Q auf zwei Talseiten wird eine Seilbrücke gebaut. Zum Messen wählt man R: |QR| = {a} m, der Winkel bei P (zwischen Q und R) ist {A}°, bei Q (zwischen P und R) {B}°. Nimm sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; sin 90° = 1; sin(180° − x) = sin x."),
      figure: (v, f) => ucgen(f, v.A, v.B, ["P", "Q", "R"], [["QR", f.n(v.a) + " m"], ["RP", "?"]]),
      parts: [
        say(2, "b", ["|PR| uzunluğu kaç m'dir?", "How long is |PR| in m?", "Wie lang ist |PR| in m?"],
          ["|PR| / sin {B}° = |QR| / sin {A}° ⇒ |PR| = {a} · {=sB/10} / {=sA/10} = {b}.", "|PR| / sin {B}° = |QR| / sin {A}° ⇒ |PR| = {a} · {=sB/10} / {=sA/10} = {b}.", "|PR| / sin {B}° = |QR| / sin {A}° ⇒ |PR| = {a} · {=sB/10} / {=sA/10} = {b}."]),
        say(2, "sB / sA", ["|PR| / |QR| oranı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "What is the ratio |PR| / |QR|? Give it in lowest terms.", "Wie groß ist |PR| / |QR|? Als gekürzter Bruch."],
          ["{b} / {a} = {=sB/sA:k}.", "{b} / {a} = {=sB/sA:k}.", "{b} / {a} = {=sB/sA:k}."], { kesir: true }),
        say(2, "10 * m", ["P, Q ve R noktalarından geçen çemberin çapı kaç m'dir?", "What is the diameter, in m, of the circle through P, Q and R?", "Durchmesser (m) des Kreises durch P, Q und R?"],
          ["2R = {a} / {=sA/10} = {=10*m}.", "2R = {a} / {=sA/10} = {=10*m}.", "2R = {a} / {=sA/10} = {=10*m}."]),
        say(2, "a + b", ["Ölçüm ekibi Q'dan R'ye, oradan P'ye yürüyor. Kaç m yürür?", "The team walks from Q to R and then to P. How many m do they walk?", "Das Team geht von Q nach R und dann nach P. Wie viele m?"],
          ["{a} + {b} = {=a+b}.", "{a} + {b} = {=a+b}.", "{a} + {b} = {=a+b}."]),
        yazi(["Vadiyi geçmeden |PQ| uzunluğunu da bulmak için hangi ek bilgiye ihtiyaç vardır? R'deki açıyı kullanarak nasıl bir yol izlenebileceğini açıklayınız.", "What extra information is needed to find |PQ| without crossing the valley? Explain how the angle at R could be used.", "Welche zusätzliche Angabe braucht man, um |PQ| ohne Überqueren zu bestimmen? Erkläre, wie der Winkel bei R hilft."],
          ["R'deki açı 180° − {A}° − {B}° = {=180-A-B}° olarak bilinir. |PQ| bu açının karşısındadır; sinüs teoremiyle |PQ| = 2R · sin {=180-A-B}° = {=10*m} · sin {=180-A-B}° bulunur. Bunun için sin {=180-A-B}° değerine (bir tablo ya da hesap makinesiyle) ihtiyaç vardır; ya da kosinüs teoremiyle |PQ|² = |PR|² + |QR|² − 2 · |PR| · |QR| · cos R kullanılabilir.", "The angle at R is 180° − {A}° − {B}° = {=180-A-B}°. |PQ| is opposite it, so by the law of sines |PQ| = 2R · sin {=180-A-B}° = {=10*m} · sin {=180-A-B}°. This needs the value of sin {=180-A-B}° (from a table or calculator); alternatively the law of cosines |PQ|² = |PR|² + |QR|² − 2 · |PR| · |QR| · cos R can be used.", "Der Winkel bei R ist 180° − {A}° − {B}° = {=180-A-B}°. |PQ| liegt ihm gegenüber, also |PQ| = 2R · sin {=180-A-B}° = {=10*m} · sin {=180-A-B}°. Dazu braucht man sin {=180-A-B}° (Tabelle oder Taschenrechner); alternativ den Kosinussatz |PQ|² = |PR|² + |QR|² − 2 · |PR| · |QR| · cos R."],
          [["R'deki açıyı 180° − A − B olarak bulur.", "Finds the angle at R as 180° − A − B.", "Bestimmt den Winkel bei R."], ["Gereken ek değeri (sin R veya cos R) ve yöntemi açıklar.", "Names the needed value (sin R or cos R) and the method.", "Nennt den nötigen Wert und das Verfahren."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-sinus-teoremi", topic: "mat-trigonometri", level: 3, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
