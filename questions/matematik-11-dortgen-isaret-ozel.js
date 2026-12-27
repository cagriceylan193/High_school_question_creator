// MATEMATİK · 11. sınıf (Maarif MAT.11.2 özel dörtgenler arasındaki ilişkiler; MAT.11.3.1 trigonometrik fonksiyonlar ve
// birim çember): özel dörtgenlerin köşegen, simetri ve açı özellikleri, trigonometrik fonksiyonların bölgelere göre
// işaretleri, özel açılarda trigonometrik değerlerle hesap (şekilli). Kalıplar 11. sınıfta çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-dortgen-isaret-ozel.js dörtgenleri koordinatlarla kurup
// özellikleri ölçerek, trigonometrik değerleri sayısal olarak hesaplayarak çözer.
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

  const DORT = [["paralelkenar", "parallelogram", "Parallelogramm"], ["dikdörtgen", "rectangle", "Rechteck"], ["eşkenar dörtgen", "rhombus", "Raute"], ["kare", "square", "Quadrat"], ["ikizkenar yamuk", "isosceles trapezium", "gleichschenkliges Trapez"], ["deltoid", "kite", "Drachenviereck"]];
  const SEKL = [[[40, 150], [210, 150], [260, 60], [90, 60]], [[50, 150], [250, 150], [250, 60], [50, 60]], [[150, 160], [240, 105], [150, 50], [60, 105]], [[100, 155], [210, 155], [210, 45], [100, 45]], [[40, 150], [270, 150], [210, 60], [100, 60]], [[150, 165], [215, 85], [150, 40], [85, 85]]];
  const dortCiz = (f, t, o) => { const s = f.svg(310, 200), P = SEKL[t - 1]; s.add(f.poly(P, "liq"), f.line(P[0][0], P[0][1], P[2][0], P[2][1], "dash"), f.line(P[1][0], P[1][1], P[3][0], P[3][1], "dash")); ["A", "B", "C", "D"].forEach((ad, i) => { const cx = P.reduce((a, p) => a + p[0], 0) / 4, cy = P.reduce((a, p) => a + p[1], 0) / 4, dx = P[i][0] - cx, dy = P[i][1] - cy, d = Math.hypot(dx, dy); s.add(f.text(P[i][0] + (dx / d) * 14, P[i][1] + (dy / d) * 14 + 4, ad, { size: 13, cls: "b" })); }); s.add(f.text(155, 192, L(f, DORT[t - 1][0], DORT[t - 1][1], DORT[t - 1][2]), { size: 12, cls: "mut" })); return s; };
  const ozTablo = (f) => tablo(f, [["", "I", "II", "III", "IV", "V"], [L(f, "Özellik", "Property", "Eigenschaft"), "⟷", "=", "⊥", "↔", "∠"]]);
  const cember = (f, acilar) => {
    const s = f.svg(310, 230), cx = 155, cy = 115, r = 85;
    s.add(f.circle(cx, cy, r, "thin"), f.arrow(cx - r - 18, cy, cx + r + 22, cy), f.arrow(cx, cy + r + 14, cx, cy - r - 18));
    [["I", 1, -1], ["II", -1, -1], ["III", -1, 1], ["IV", 1, 1]].forEach(([t, sx, sy]) => s.add(f.text(cx + sx * 122, cy + sy * 98 + 4, t, { size: 12, cls: "mut" })));
    acilar.forEach(([a, ad]) => { const x = cx + r * Math.cos((a * Math.PI) / 180), y = cy - r * Math.sin((a * Math.PI) / 180); s.add(f.line(cx, cy, x, y, "plot"), f.dot(x, y, 3.2), f.text(x + (x > cx ? 8 : -8), y + (y > cy ? 14 : -6), ad, { size: 11, a: x > cx ? "start" : "end", halo: true })); });
    return s;
  };
  const SEKIL = {
    "mat-11-ozel-dortgen-iliski": [
      (v, f) => dortCiz(f, v.t, {}),
      (v, f) => kutu(f, [L(f, "paralelkenar, dikdörtgen, eşkenar dörtgen,", "parallelogram, rectangle, rhombus,", "Parallelogramm, Rechteck, Raute,"), L(f, "kare, ikizkenar yamuk, deltoid", "square, isosceles trapezium, kite", "Quadrat, gleichschenkliges Trapez, Drachen")], {}),
      (v, f) => { const s = f.svg(310, 200); [v.t1, v.t2].forEach((t, k) => { const P = SEKL[t - 1].map(([x, y]) => [x * 0.48 + k * 152 + 6, y * 0.8 + 10]); s.add(f.poly(P, "liq"), f.text(P.reduce((a, p) => a + p[0], 0) / 4, 182, L(f, DORT[t - 1][0], DORT[t - 1][1], DORT[t - 1][2]), { size: 11, cls: "mut" })); }); return s; },
      (v, f) => dortCiz(f, 3, {}),
      (v, f) => { const O = [["köşegenler birbirini ortalar", "diagonals bisect each other", "Diagonalen halbieren sich"], ["köşegenler eşit", "diagonals equal", "Diagonalen gleich lang"], ["köşegenler dik", "diagonals perpendicular", "Diagonalen senkrecht"], ["simetri ekseni var", "has a line of symmetry", "hat Symmetrieachse"], ["iç açılar eşit", "equal interior angles", "gleiche Innenwinkel"]]; return kutu(f, [L(f, O[v.p - 1][0], O[v.p - 1][1], O[v.p - 1][2]) + L(f, " ve", " and", " und"), L(f, O[v.q - 1][0], O[v.q - 1][1], O[v.q - 1][2])], {}); },
    ],
    "mat-11-trig-isaret": [
      (v, f) => cember(f, [[v.a1, "α"], [v.a2, "β"], [v.a3, "θ"]]),
      (v, f) => cember(f, [[v.a, "α"]]),
      (v, f) => cember(f, [[v.a1, "A"], [v.a2, "B"], [v.a3, "C"], [v.a4, "D"]]),
      (v, f) => cember(f, [[v.a, v.a + "°"]]),
      (v, f) => cember(f, [[v.a, "?"]]),
    ],
    "mat-11-trig-ozel-deger": [
      (v, f) => cember(f, [[v.A, v.A + "°"], [v.B, v.B + "°"]]),
      (v, f) => cember(f, [[v.A, v.A + "°"]]),
      (v, f) => cember(f, [[v.A, v.A + "°"], [v.B, v.B + "°"]]),
      (v, f) => { const s = f.svg(310, 190); s.add(f.poly([[40, 160], [260, 160], [260, 160 - 220 * Math.tan((v.A * Math.PI) / 180) * 0.45]], "liq"), f.text(80, 150, v.A + "°", { size: 12 }), f.text(150, 160 - 220 * Math.tan((v.A * Math.PI) / 180) * 0.45 / 2 - 10, v.d + " m", { size: 12, halo: true })); return s; },
      (v, f) => cember(f, [[v.A, v.A + "°"]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));
  const D5 = { d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" };
  // özellik tablosu: PO köşegenler birbirini ortalar, KE köşegenler eşit, KD köşegenler dik, SE en az bir simetri ekseni, AE tüm açılar eşit
  const TAD = ["paralelkenar", "dikdörtgen", "eşkenar dörtgen", "kare", "ikizkenar yamuk", "deltoid"];
  const SAY = "pick(t, 1, 4, 3, 5, 2, 2)";

  const ifZinciri = (v, L6) => L6.map((s, i) => "{if:" + v + " == " + (i + 1) + "|" + s + "|}").join("");
  const TIPTR = ifZinciri("t", TAD), TIPEN = ifZinciri("t", DORT.map((d) => d[1])), TIPDE = ifZinciri("t", DORT.map((d) => d[2]));
  const OZ = [[1, 1, 1, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1], [0, 1, 0, 1, 0, 0]];
  const OZP = (p, t) => "pick(" + p + ", " + OZ.map((r) => "pick(" + t + ", " + r.join(", ") + ")").join(", ") + ")";
  const CIFT = [1, 2, 3, 4, 5, 6].map((t) => OZP("p", t) + " * " + OZP("q", t)).join(" + ");
  const OZTR = "I. Köşegenler birbirini ortalar. II. Köşegenler eşit uzunluktadır. III. Köşegenler birbirine diktir. IV. En az bir simetri ekseni vardır. V. Bütün iç açıları eşittir.";
  const OZEN = "I. The diagonals bisect each other. II. The diagonals are equal. III. The diagonals are perpendicular. IV. There is at least one line of symmetry. V. All interior angles are equal.";
  const OZDE = "I. Die Diagonalen halbieren sich. II. Die Diagonalen sind gleich lang. III. Die Diagonalen stehen senkrecht. IV. Es gibt mindestens eine Symmetrieachse. V. Alle Innenwinkel sind gleich.";

  // ---------- 1) Özel dörtgenler arasındaki ilişkiler ----------
  add({
    id: "mat-11-ozel-dortgen-iliski", topic: "mat-geometri", level: 2,
    ...K(Object.assign({ t: { min: 1, max: 6 }, x: SAY }, D5), [],
      T("Şekildeki dörtgenin türü: " + TIPTR + ". Aşağıdaki özelliklerden kaç tanesi her " + TIPTR + " için doğrudur? " + OZTR,
        "The quadrilateral shown is a " + TIPEN + ". How many of the following hold for every " + TIPEN + "? " + OZEN,
        "Das abgebildete Viereck ist ein " + TIPDE + ". Wie viele der folgenden Eigenschaften gelten für jedes " + TIPDE + "? " + OZDE),
      S(["Her özellik bu dörtgen türünün tanımına ve bilinen özelliklerine göre denetlenir.", "Paralelkenarın bütün özellikleri dikdörtgen ve eşkenar dörtgende de vardır; kare ikisinin de özelliklerini taşır.", "Doğru olan özellik sayısı {x}."],
        ["Check each property against the definition and known facts of this type.", "Every property of a parallelogram also holds in rectangles and rhombuses; a square has the properties of both.", "Properties that hold: {x}."],
        ["Jede Eigenschaft anhand der Definition und bekannter Sätze prüfen.", "Jede Eigenschaft des Parallelogramms gilt auch für Rechteck und Raute; das Quadrat hat die Eigenschaften beider.", "Gültige Eigenschaften: {x}."])),
    // Kurgular: bir türün özellik sayısı, bir özelliği taşıyan türler, iki türün simetri eksenleri, eşkenar dörtgende açı, iki özelliği birlikte taşıyanlar
    scenarios: [
      {},
      K(Object.assign({ p: { min: 1, max: 5 }, x: "pick(p, 4, 3, 3, 5, 2)" }, D5), [],
        T("Şekilde altı dörtgen türü sıralanmıştır. Bu türlerden kaç tanesinde her zaman şu özellik vardır: {if:p == 1|köşegenler birbirini ortalar|{if:p == 2|köşegenler eşit uzunluktadır|{if:p == 3|köşegenler birbirine diktir|{if:p == 4|en az bir simetri ekseni vardır|bütün iç açılar eşittir}}}}?",
          "The figure lists six types of quadrilateral. In how many of these types does the following always hold: {if:p == 1|the diagonals bisect each other|{if:p == 2|the diagonals are equal|{if:p == 3|the diagonals are perpendicular|{if:p == 4|there is at least one line of symmetry|all interior angles are equal}}}}?",
          "Die Abbildung nennt sechs Arten von Vierecken. Bei wie vielen gilt immer: {if:p == 1|die Diagonalen halbieren sich|{if:p == 2|die Diagonalen sind gleich lang|{if:p == 3|die Diagonalen stehen senkrecht|{if:p == 4|es gibt mindestens eine Symmetrieachse|alle Innenwinkel sind gleich}}}}?"),
        S(["Her tür için özellik ayrı ayrı denetlenir.", "Kare, bütün özellikleri taşır; paralelkenar yalnız köşegenlerin birbirini ortalaması özelliğini taşır.", "Özelliği taşıyan tür sayısı {x}."],
          ["Check the property for each type.", "The square has every property; the parallelogram only has bisecting diagonals.", "Types with the property: {x}."],
          ["Die Eigenschaft für jede Art prüfen.", "Das Quadrat hat alle Eigenschaften; das Parallelogramm nur sich halbierende Diagonalen.", "Arten mit der Eigenschaft: {x}."])),
      K(Object.assign({ t1: { min: 1, max: 6 }, t2: { min: 1, max: 6 }, x: "pick(t1, 0, 2, 2, 4, 1, 1) + pick(t2, 0, 2, 2, 4, 1, 1)" }, { d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" }), ["t1 < t2", "x >= 1"],
        T("Şekilde bir " + ifZinciri("t1", TAD) + " ile bir " + ifZinciri("t2", TAD) + " verilmiştir (ikisi de bu türün en genel örneğidir). İki şeklin simetri eksenlerinin sayıları toplamı kaçtır?",
          "The figure shows a " + ifZinciri("t1", DORT.map((d) => d[1])) + " and a " + ifZinciri("t2", DORT.map((d) => d[1])) + " (each the most general of its type). What is the total number of lines of symmetry of the two shapes?",
          "Die Abbildung zeigt ein " + ifZinciri("t1", DORT.map((d) => d[2])) + " und ein " + ifZinciri("t2", DORT.map((d) => d[2])) + " (jeweils die allgemeinste Form). Wie viele Symmetrieachsen haben beide zusammen?"),
        S(["Simetri eksenleri: kare 4; dikdörtgen ve eşkenar dörtgen 2; ikizkenar yamuk ve deltoid 1; paralelkenar 0.", "Her şeklin eksen sayısı bu listeden alınır.", "Toplam {x}."],
          ["Lines of symmetry: square 4; rectangle and rhombus 2; isosceles trapezium and kite 1; parallelogram 0.", "Take each shape's number from the list.", "Total {x}."],
          ["Symmetrieachsen: Quadrat 4; Rechteck und Raute 2; gleichschenkliges Trapez und Drachen 1; Parallelogramm 0.", "Für jede Figur die Zahl aus der Liste nehmen.", "Zusammen {x}."])),
      K({ h: { min: 20, max: 70 }, a: "2 * h", x: "90 - h", d1: "h", d2: "180 - a", d3: "a", d4: "x + 10" }, ["h != 45", "h != 30", "h != 60"],
        T("Şekildeki ABCD eşkenar dörtgeninde m(DAB) = {a}°'dir. Köşegenler O noktasında kesişiyor. m(ABD) kaç derecedir?",
          "In rhombus ABCD in the figure, angle DAB = {a}°. The diagonals meet at O. How many degrees is angle ABD?",
          "In der Raute ABCD der Abbildung ist der Winkel DAB = {a}°. Die Diagonalen schneiden sich in O. Wie groß ist der Winkel ABD?"),
        S(["Eşkenar dörtgende köşegenler dik kesişir ve köşe açılarını ortalar: m(OAB) = {h}°.", "AOB dik üçgeninde m(ABO) = 90° − {h}°.", "m(ABD) = {x}°."],
          ["In a rhombus the diagonals meet at right angles and bisect the corner angles: angle OAB = {h}°.", "In right triangle AOB, angle ABO = 90° − {h}°.", "Angle ABD = {x}°."],
          ["In der Raute schneiden sich die Diagonalen senkrecht und halbieren die Eckwinkel: OAB = {h}°.", "Im rechtwinkligen Dreieck AOB ist ABO = 90° − {h}°.", "ABD = {x}°."]), { unit: "°" }),
      K(Object.assign({ p: { min: 1, max: 4 }, q: { min: 2, max: 5 }, x: CIFT }, D5), ["p < q"],
        T("Paralelkenar, dikdörtgen, eşkenar dörtgen, kare, ikizkenar yamuk ve deltoid türlerinden kaç tanesi şu iki özelliği birlikte her zaman taşır: {if:p == 1|köşegenler birbirini ortalar|{if:p == 2|köşegenler eşit uzunluktadır|{if:p == 3|köşegenler birbirine diktir|en az bir simetri ekseni vardır}}} ve {if:q == 2|köşegenler eşit uzunluktadır|{if:q == 3|köşegenler birbirine diktir|{if:q == 4|en az bir simetri ekseni vardır|bütün iç açılar eşittir}}}?",
          "Of parallelogram, rectangle, rhombus, square, isosceles trapezium and kite, how many types always have both properties: {if:p == 1|the diagonals bisect each other|{if:p == 2|the diagonals are equal|{if:p == 3|the diagonals are perpendicular|there is a line of symmetry}}} and {if:q == 2|the diagonals are equal|{if:q == 3|the diagonals are perpendicular|{if:q == 4|there is a line of symmetry|all interior angles are equal}}}?",
          "Wie viele der Arten Parallelogramm, Rechteck, Raute, Quadrat, gleichschenkliges Trapez und Drachen haben immer beide Eigenschaften: {if:p == 1|die Diagonalen halbieren sich|{if:p == 2|die Diagonalen sind gleich lang|{if:p == 3|die Diagonalen stehen senkrecht|es gibt eine Symmetrieachse}}} und {if:q == 2|die Diagonalen sind gleich lang|{if:q == 3|die Diagonalen stehen senkrecht|{if:q == 4|es gibt eine Symmetrieachse|alle Innenwinkel sind gleich}}}?"),
        S(["Her tür için iki özellik ayrı ayrı denetlenir; ikisi de sağlanmalıdır.", "Kare her zaman listededir; diğerleri tek tek incelenir.", "Her iki özelliği taşıyan tür sayısı {x}."],
          ["Check both properties for each type; both must hold.", "The square always counts; examine the others one by one.", "Types with both: {x}."],
          ["Für jede Art beide Eigenschaften prüfen; beide müssen gelten.", "Das Quadrat zählt immer; die übrigen einzeln prüfen.", "Arten mit beiden: {x}."])),
    ],
  });

  // ---------- 2) Trigonometrik fonksiyonların işaretleri ----------
  const ACI = (n) => { const o = {}; for (let i = 1; i <= n; i++) o["j" + i] = { min: 1, max: 35 }; return o; };
  add({
    id: "mat-11-trig-isaret", topic: "mat-trigonometri", level: 2,
    ...K(Object.assign(ACI(3), { a1: "10 * j1", a2: "10 * j2", a3: "10 * j3", x: "if(sin(a1) > 0, 1, 0) + if(cos(a2) > 0, 1, 0) + if(tan(a3) > 0, 1, 0)" }, D5), ["j1 % 9 != 0", "j2 % 9 != 0", "j3 % 9 != 0", "x >= 1"],
      T("Şekildeki birim çemberde α = {a1}°, β = {a2}° ve θ = {a3}° açıları gösterilmiştir. sin α, cos β ve tan θ değerlerinden kaç tanesi pozitiftir?",
        "The unit circle shows α = {a1}°, β = {a2}° and θ = {a3}°. How many of sin α, cos β and tan θ are positive?",
        "Der Einheitskreis zeigt α = {a1}°, β = {a2}° und θ = {a3}°. Wie viele der Werte sin α, cos β und tan θ sind positiv?"),
      S(["Birim çemberde sinüs ordinata, kosinüs apsise karşılık gelir; tanjant ikisinin bölümüdür.", "Sinüs I ve II. bölgede, kosinüs I ve IV. bölgede, tanjant I ve III. bölgede pozitiftir.", "Açıların bölgelerine bakılarak pozitif olanlar sayılır: {x}."],
        ["On the unit circle sine is the y-coordinate and cosine the x-coordinate; tangent is their quotient.", "Sine is positive in quadrants I and II, cosine in I and IV, tangent in I and III.", "Count the positive ones from the quadrants: {x}."],
        ["Am Einheitskreis ist der Sinus die y-, der Kosinus die x-Koordinate; der Tangens ist ihr Quotient.", "Sinus ist positiv in den Quadranten I und II, Kosinus in I und IV, Tangens in I und III.", "Die positiven nach Quadranten zählen: {x}."])),
    // Kurgular: üç değerin işareti, açının bölgesi, sinüs ve kosinüsü aynı işaretli açılar, dört fonksiyondan pozitif olanlar, büyük dönme açısının esas ölçüsü
    scenarios: [
      {},
      K(Object.assign({ j: { min: 1, max: 35 }, a: "10 * j", x: "1 + if(a > 90, 1, 0) + if(a > 180, 1, 0) + if(a > 270, 1, 0)" }, D5), ["j % 9 != 0"],
        T("Şekildeki birim çemberde α = {a}° açısının bitim kenarı gösterilmiştir. Bitim kenarı kaçıncı bölgededir?",
          "The unit circle shows the terminal side of α = {a}°. In which quadrant does it lie (number)?",
          "Der Einheitskreis zeigt den Endschenkel von α = {a}°. In welchem Quadranten (Nummer) liegt er?"),
        S(["Bölgeler 0°'den başlayarak saat yönünün tersine 90°'lik dilimlerdir.", "0°–90° I, 90°–180° II, 180°–270° III, 270°–360° IV.", "{a}° açısı {x}. bölgededir."],
          ["Quadrants are 90° slices counted anticlockwise from 0°.", "0°–90° I, 90°–180° II, 180°–270° III, 270°–360° IV.", "{a}° lies in quadrant {x}."],
          ["Quadranten sind 90°-Abschnitte gegen den Uhrzeigersinn ab 0°.", "0°–90° I, 90°–180° II, 180°–270° III, 270°–360° IV.", "{a}° liegt im Quadranten {x}."])),
      K(Object.assign(ACI(4), { a1: "10 * j1", a2: "10 * j2", a3: "10 * j3", a4: "10 * j4", x: "if(sin(a1) * cos(a1) > 0, 1, 0) + if(sin(a2) * cos(a2) > 0, 1, 0) + if(sin(a3) * cos(a3) > 0, 1, 0) + if(sin(a4) * cos(a4) > 0, 1, 0)" }, D5), ["j1 % 9 != 0", "j2 % 9 != 0", "j3 % 9 != 0", "j4 % 9 != 0", "x >= 1", "x <= 3"],
        T("Şekildeki birim çemberde A = {a1}°, B = {a2}°, C = {a3}° ve D = {a4}° açıları gösterilmiştir. Bu açılardan kaç tanesinde sinüs ve kosinüs aynı işaretlidir?",
          "The unit circle shows the angles A = {a1}°, B = {a2}°, C = {a3}° and D = {a4}°. For how many of them do sine and cosine have the same sign?",
          "Der Einheitskreis zeigt die Winkel A = {a1}°, B = {a2}°, C = {a3}° und D = {a4}°. Bei wie vielen haben Sinus und Kosinus dasselbe Vorzeichen?"),
        S(["Sinüs ve kosinüs I. bölgede ikisi de pozitif, III. bölgede ikisi de negatiftir.", "II ve IV. bölgelerde işaretleri farklıdır.", "I veya III. bölgedeki açı sayısı {x}."],
          ["Sine and cosine are both positive in quadrant I and both negative in III.", "In II and IV their signs differ.", "Angles in quadrant I or III: {x}."],
          ["Sinus und Kosinus sind in I beide positiv, in III beide negativ.", "In II und IV unterscheiden sich die Vorzeichen.", "Winkel in I oder III: {x}."])),
      K(Object.assign({ j: { min: 1, max: 35 }, a: "10 * j", x: "if(sin(a) > 0, 1, 0) + if(cos(a) > 0, 1, 0) + if(tan(a) > 0, 2, 0)" }, D5), ["j % 9 != 0"],
        T("Şekildeki birim çemberde α = {a}° açısı gösterilmiştir. sin α, cos α, tan α ve cot α değerlerinden kaç tanesi pozitiftir?",
          "The unit circle shows α = {a}°. How many of sin α, cos α, tan α and cot α are positive?",
          "Der Einheitskreis zeigt α = {a}°. Wie viele der Werte sin α, cos α, tan α und cot α sind positiv?"),
        S(["tan α ile cot α aynı işaretlidir; ikisi birlikte sayılır.", "{a}° açısının bölgesine göre sinüs ve kosinüsün işaretleri bulunur; tanjant bu ikisinin bölümüdür.", "Pozitif olanların sayısı {x}."],
          ["tan α and cot α have the same sign, so they count together.", "From the quadrant of {a}° find the signs of sine and cosine; tangent is their quotient.", "Number of positive values: {x}."],
          ["tan α und cot α haben dasselbe Vorzeichen und zählen zusammen.", "Aus dem Quadranten von {a}° die Vorzeichen von Sinus und Kosinus bestimmen; der Tangens ist ihr Quotient.", "Anzahl positiver Werte: {x}."])),
      K({ j: { min: 1, max: 35 }, k: { min: 1, max: 4 }, a: "10 * j", b: "a + 360 * k", x: "a", d1: "360 - a", d2: "if(a > 180, a - 180, a + 180)", d3: "b - 360 * (k - 1)", d4: "a + 10" }, ["j % 9 != 0", "d1 != d4"],
        T("Bir rüzgâr gülünün kanadı başlangıç konumundan {b}° dönmüştür. Kanadın son konumunu birim çemberde gösteren açının esas ölçüsü (0° ile 360° arasındaki karşılığı) kaç derecedir?",
          "A wind vane's arm has turned {b}° from its start. What is the principal measure (the equivalent between 0° and 360°) of the angle showing its final position on the unit circle?",
          "Der Arm einer Windfahne hat sich um {b}° gedreht. Wie groß ist das Hauptmaß (der Wert zwischen 0° und 360°) des Winkels, der seine Endlage am Einheitskreis zeigt?"),
        S(["Her 360°'lik dönüş kanadı aynı konuma getirir.", "{b} = 360 · {k} + {a}.", "Esas ölçü {x}°; sinüs ve kosinüsün işaretleri bu açıya göre belirlenir."],
          ["Each turn of 360° brings the arm back to the same position.", "{b} = 360 · {k} + {a}.", "Principal measure {x}°; the signs of sine and cosine are read from this angle."],
          ["Jede Drehung um 360° bringt den Arm in dieselbe Lage.", "{b} = 360 · {k} + {a}.", "Hauptmaß {x}°; die Vorzeichen von Sinus und Kosinus liest man an diesem Winkel ab."]), { unit: "°" }),
    ],
  });

  // ---------- 3) Özel açılarda trigonometrik değerler ----------
  add({
    id: "mat-11-trig-ozel-deger", topic: "mat-trigonometri", level: 2,
    ...K({ i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, A: "pick(i, 30, 150, 210, 330)", B: "pick(j, 60, 120, 240, 300)", s: "pick(i, 1, 1, -1, -1)", c: "pick(j, 1, -1, -1, 1)", x: "6 + 2 * s + c", d1: "6 + 2 * s - c", d2: "6 - 2 * s + c", d3: "x + 3", d4: "6" }, ["x != 6"],
      T("Şekildeki birim çemberde {A}° ve {B}° açıları gösterilmiştir. 6 + 4 · sin {A}° + 2 · cos {B}° ifadesinin değeri kaçtır?",
        "The unit circle shows the angles {A}° and {B}°. What is the value of 6 + 4 · sin {A}° + 2 · cos {B}°?",
        "Der Einheitskreis zeigt die Winkel {A}° und {B}°. Welchen Wert hat 6 + 4 · sin {A}° + 2 · cos {B}°?"),
      S(["Referans açılar: {A}° için 30°, {B}° için 60°; sin 30° = cos 60° = 1/2.", "İşaretler bölgeye göre: sin {A}° = {if:s > 0|1/2|−1/2}, cos {B}° = {if:c > 0|1/2|−1/2}.", "6 + 4 · ({if:s > 0|1/2|−1/2}) + 2 · ({if:c > 0|1/2|−1/2}) = {x}."],
        ["Reference angles: 30° for {A}°, 60° for {B}°; sin 30° = cos 60° = 1/2.", "Signs by quadrant: sin {A}° = {if:s > 0|1/2|−1/2}, cos {B}° = {if:c > 0|1/2|−1/2}.", "6 + 4 · ({if:s > 0|1/2|−1/2}) + 2 · ({if:c > 0|1/2|−1/2}) = {x}."],
        ["Bezugswinkel: 30° für {A}°, 60° für {B}°; sin 30° = cos 60° = 1/2.", "Vorzeichen nach Quadrant: sin {A}° = {if:s > 0|1/2|−1/2}, cos {B}° = {if:c > 0|1/2|−1/2}.", "6 + 4 · ({if:s > 0|1/2|−1/2}) + 2 · ({if:c > 0|1/2|−1/2}) = {x}."])),
    // Kurgular: sinüs ve kosinüs toplamı, tanjantlı ifade, çarpım, rampa yüksekliği, fonksiyon değeri
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, k: { min: 3, max: 9 }, m: { min: 1, max: 3 }, A: "pick(i, 45, 135, 225, 315)", t: "pick(i, 1, -1, 1, -1)", x: "k + m * t", d1: "k - m * t", d2: "k", d3: "x + m + 1", d4: "m + 1" }, ["d4 != x"],
        T("Şekildeki birim çemberde {A}° açısı gösterilmiştir. {k} + {m} · tan {A}° ifadesinin değeri kaçtır?",
          "The unit circle shows the angle {A}°. What is the value of {k} + {m} · tan {A}°?",
          "Der Einheitskreis zeigt den Winkel {A}°. Welchen Wert hat {k} + {m} · tan {A}°?"),
        S(["Referans açı 45°, tan 45° = 1.", "{A}° açısı {if:t > 0|I veya III. bölgede; tanjant pozitif|II veya IV. bölgede; tanjant negatif}: tan {A}° = {t}.", "{k} + {m} · ({t}) = {x}."],
          ["Reference angle 45°, tan 45° = 1.", "{A}° lies in a quadrant where tangent is {if:t > 0|positive|negative}: tan {A}° = {t}.", "{k} + {m} · ({t}) = {x}."],
          ["Bezugswinkel 45°, tan 45° = 1.", "{A}° liegt in einem Quadranten mit {if:t > 0|positivem|negativem} Tangens: tan {A}° = {t}.", "{k} + {m} · ({t}) = {x}."])),
      K({ i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, A: "pick(i, 30, 150, 210, 330)", B: "pick(j, 60, 120, 240, 300)", s: "pick(i, 1, 1, -1, -1)", c: "pick(j, 1, -1, -1, 1)", x: "5 + 2 * s * c", d1: "5 - 2 * s * c", d2: "5", d3: "x + 2", d4: "2" }, [],
        T("sin {A}° ile cos {B}° değerlerinin çarpımı 8 ile çarpılıp sonuca 5 ekleniyor. Açılar şekildeki birim çemberde gösterildiğine göre hangi sayı elde edilir?",
          "The product of sin {A}° and cos {B}° is multiplied by 8 and 5 is added. With the angles shown on the unit circle, what number results?",
          "Das Produkt von sin {A}° und cos {B}° wird mit 8 multipliziert und 5 addiert. Welche Zahl ergibt sich mit den am Einheitskreis gezeigten Winkeln?"),
        S(["sin {A}° = {if:s > 0|1/2|−1/2}, cos {B}° = {if:c > 0|1/2|−1/2}.", "Çarpım {if:s * c > 0|1/4|−1/4}; 8 ile çarpılınca {=2*s*c}.", "5 + ({=2*s*c}) = {x}."],
          ["sin {A}° = {if:s > 0|1/2|−1/2}, cos {B}° = {if:c > 0|1/2|−1/2}.", "Product {if:s * c > 0|1/4|−1/4}; times 8 gives {=2*s*c}.", "5 + ({=2*s*c}) = {x}."],
          ["sin {A}° = {if:s > 0|1/2|−1/2}, cos {B}° = {if:c > 0|1/2|−1/2}.", "Produkt {if:s * c > 0|1/4|−1/4}; mal 8 ergibt {=2*s*c}.", "5 + ({=2*s*c}) = {x}."])),
      K({ A: "30", e: { min: 2, max: 30 }, d: "2 * e", x: "e", d1: "d", d2: "e + 2", d3: "3 * e", d4: "e - 1" }, ["e >= 3"],
        T("Bir yükleme rampası yatayla {A}°'lik açı yapıyor ve rampanın eğik yüzeyinin uzunluğu {d} m'dir (şekil). Rampanın üst ucu yerden kaç metre yüksektedir?",
          "A loading ramp makes a {A}° angle with the horizontal and its sloping surface is {d} m long (figure). How high above the ground is its top end, in metres?",
          "Eine Laderampe bildet mit der Waagerechten einen Winkel von {A}°, ihre schräge Fläche ist {d} m lang (Abbildung). Wie hoch über dem Boden liegt ihr oberes Ende in Metern?"),
        S(["Yükseklik, eğik yüzeyin karşısındaki dik kenardır: h = {d} · sin {A}°.", "sin 30° = 1/2.", "h = {d} / 2 = {x} m."],
          ["The height is the leg opposite the angle: h = {d} · sin {A}°.", "sin 30° = 1/2.", "h = {d} / 2 = {x} m."],
          ["Die Höhe ist die Gegenkathete: h = {d} · sin {A}°.", "sin 30° = 1/2.", "h = {d} / 2 = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 6 }, A: "pick(i, 30, 90, 150, 210, 270, 330)", x: "pick(i, 4, 5, 4, 2, 1, 2)", d1: "pick(i, 5, 4, 5, 1, 2, 1)", d2: "3", d3: "x + 5", d4: "pick(i, 2, 1, 2, 4, 5, 4)" }, [],
        T("f(x) = 2 · sin x + 3 fonksiyonu veriliyor. Şekildeki birim çemberde gösterilen {A}° açısı için f({A}°) kaçtır?",
          "Let f(x) = 2 · sin x + 3. For the angle {A}° shown on the unit circle, what is f({A}°)?",
          "Sei f(x) = 2 · sin x + 3. Wie groß ist f({A}°) für den am Einheitskreis gezeigten Winkel {A}°?"),
        S(["sin {A}° değeri birim çemberde noktanın ordinatıdır.", "sin {A}° = {=(x-3)/2}.", "f({A}°) = 2 · ({=(x-3)/2}) + 3 = {x}."],
          ["sin {A}° is the y-coordinate of the point on the unit circle.", "sin {A}° = {=(x-3)/2}.", "f({A}°) = 2 · ({=(x-3)/2}) + 3 = {x}."],
          ["sin {A}° ist die y-Koordinate des Punktes am Einheitskreis.", "sin {A}° = {=(x-3)/2}.", "f({A}°) = 2 · ({=(x-3)/2}) + 3 = {x}."])),
    ],
  });
})();
