// MATEMATİK · 9. sınıf, üçgende açılar ve açı-kenar ilişkileri (açık uçlu, #306): çubuklarla üçgen eşitsizliği,
// kamp iplerinde açı-kenar sıralaması, kavşakta dış açı, ikizkenar köprü kirişi ve açıları oranlı flama.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-ucgen-acik.js tarayarak ve koordinatlarla bağımsız çözer.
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

  const SEKIL = {
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const PA = [150, 30], PB = [34, 182], PC = [286, 182];
  const AC = [
    // --- 1) çubuklarla üçgen eşitsizliği ---
    {
      vars: { a: { min: 4, max: 12 }, d: { min: 2, max: 9 }, b: "a + d", ck: "floor((a + b - 1) / 2) - floor(d / 2)" },
      where: ["2 * a > b"],
      text: gir("Bir öğrenci maket için uzunlukları {a} cm ve {b} cm olan iki çubuk kullanıyor. Üçüncü çubuğun uzunluğu c, tam sayı santimetre olacak ve üç çubuk uç uca eklenerek bir üçgen oluşturulacaktır.",
        "For a model a student uses two rods {a} cm and {b} cm long. The third rod has a whole-number length c in cm, and the three rods are joined end to end to form a triangle.",
        "Für ein Modell nutzt jemand zwei Stäbe mit {a} cm und {b} cm Länge. Der dritte Stab hat eine ganzzahlige Länge c in cm; die drei Stäbe sollen ein Dreieck bilden."),
      figure: (v, f) => { const s = f.svg(320, 140), u = 260 / (2 * v.b); [[v.a, f.n(v.a) + " cm"], [v.b, f.n(v.b) + " cm"], [0, "c = ?"]].forEach(([l, t], i) => { const w = l ? l * u * 1.6 : 120; s.add(f.rect(30, 20 + 38 * i, w, 14, i === 2 ? "obj" : "liq"), f.rect(30, 20 + 38 * i, w, 14, "ln"), f.text(40 + w, 32 + 38 * i, t, { size: 12, a: "start", cls: "b" })); }); return s; },
      parts: [
        say(2, "2 * a - 1", ["c kaç farklı değer alabilir?", "How many values can c take?", "Wie viele Werte kann c annehmen?"],
          ["Üçgen eşitsizliği: {b} − {a} &lt; c &lt; {b} + {a}, yani {=d+1} ≤ c ≤ {=a+b-1}: {=2*a-1} değer.", "Triangle inequality: {b} − {a} &lt; c &lt; {b} + {a}, so {=d+1} ≤ c ≤ {=a+b-1}: {=2*a-1} values.", "Dreiecksungleichung: {b} − {a} &lt; c &lt; {b} + {a}, also {=d+1} ≤ c ≤ {=a+b-1}: {=2*a-1} Werte."],
          { partial: [{ points: 1, text: L3("Eşitsizliğin bir yanını doğru kurar.", "Sets up one side of the inequality.", "Stellt eine Seite der Ungleichung auf.") }] }),
        say(2, "2 * b + 1", ["Oluşan üçgenin çevresi en az kaç cm olabilir?", "What is the smallest possible perimeter of the triangle in cm?", "Wie klein kann der Umfang des Dreiecks höchstens sein (cm)?"],
          ["c en az {=d+1}: {a} + {b} + {=d+1} = {=2*b+1}.", "c is at least {=d+1}: {a} + {b} + {=d+1} = {=2*b+1}.", "c ist mindestens {=d+1}: {a} + {b} + {=d+1} = {=2*b+1}."]),
        say(2, "a + b - 1", ["c en çok kaç cm olabilir?", "What is the largest possible c in cm?", "Wie groß kann c höchstens sein (cm)?"],
          ["c &lt; {=a+b} ve c tam sayı: en çok {=a+b-1}.", "c &lt; {=a+b} and c is an integer: at most {=a+b-1}.", "c &lt; {=a+b}, c ganzzahlig: höchstens {=a+b-1}."]),
        say(2, "ck", ["c'nin çift sayı olduğu kaç farklı üçgen kurulabilir?", "For how many triangles is c an even number?", "Bei wie vielen Dreiecken ist c gerade?"],
          ["{=d+1} ile {=a+b-1} arasındaki çift sayılar sayılınca {ck} bulunur.", "Counting the even numbers from {=d+1} to {=a+b-1} gives {ck}.", "Gerade Zahlen von {=d+1} bis {=a+b-1}: {ck}."]),
        yazi(["c = {=a+b} cm seçilirse üç çubukla neden üçgen kurulamaz? Çubukların durumunu anlatarak açıklayınız.", "Why can no triangle be made if c = {=a+b} cm? Explain by describing how the rods lie.", "Warum entsteht mit c = {=a+b} cm kein Dreieck? Beschreibe die Lage der Stäbe."],
          ["c = {a} + {b} olursa {a} cm ve {b} cm'lik çubuklar uç uca eklenince tam c uzunluğunu kaplar; üç çubuk aynı doğru üzerinde yatar ve üçüncü köşe oluşmaz. Üçgen için iki kenarın toplamı üçüncü kenardan kesin olarak büyük olmalıdır; bu yüzden c &lt; {=a+b} gerekir.", "If c = {a} + {b}, the {a} cm and {b} cm rods laid end to end cover exactly c; all three lie on one line and no third corner appears. For a triangle the sum of any two sides must be strictly greater than the third, so c &lt; {=a+b} is needed.", "Ist c = {a} + {b}, decken die Stäbe {a} cm und {b} cm aneinandergelegt genau c ab; alle drei liegen auf einer Geraden, es entsteht keine dritte Ecke. Im Dreieck muss die Summe zweier Seiten echt größer als die dritte sein, also c &lt; {=a+b}."],
          [["Çubukların doğrusal olduğunu belirtir.", "States that the rods lie on a line.", "Nennt die Lage auf einer Geraden."], ["Kesin eşitsizlik gerektiğini açıklar.", "Explains that a strict inequality is needed.", "Erklärt die echte Ungleichung."]]),
      ],
    },
    // --- 2) açılarla kenar sıralaması ---
    {
      vars: { al: { values: [40, 44, 50, 56, 60, 64, 70, 76, 80] }, be: { values: [30, 36, 40, 46, 50, 54, 64, 70] }, ga: "180 - al - be" },
      where: ["ga > 20", "ga != al", "ga != be", "al != be"],
      text: gir("Bir kamp alanında üç kazık üçgen biçiminde çakılıp iplerle birleştiriliyor. Kazıklar A, B ve C noktalarıdır. Ölçümlere göre A köşesindeki açı {al}°, B köşesindeki açı {be}°'dir.",
        "On a campsite three pegs are driven in as a triangle and joined with ropes. The pegs are A, B and C. The angle at A measures {al}° and the angle at B {be}°.",
        "Auf einem Zeltplatz werden drei Heringe als Dreieck eingeschlagen und mit Seilen verbunden. Die Heringe sind A, B und C. Der Winkel bei A misst {al}°, der bei B {be}°."),
      figure: (v, f) => cizim(f, { A: PA, B: PB, C: PC }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"]], { A: [0, -8], B: [-10, 8], C: [10, 8] }, [[150, 60, f.n(v.al) + "°"], [70, 172, f.n(v.be) + "°"], [248, 172, "?"]]),
      parts: [
        say(2, "ga", ["C köşesindeki açı kaç derecedir?", "What is the angle at C in degrees?", "Wie groß ist der Winkel bei C?"],
          ["180° − {al}° − {be}° = {ga}°.", "180° − {al}° − {be}° = {ga}°.", "180° − {al}° − {be}° = {ga}°."]),
        say(2, "max(al, max(be, ga))", ["En uzun ipin karşısındaki açı kaç derecedir?", "What is the angle opposite the longest rope, in degrees?", "Wie groß ist der Winkel gegenüber dem längsten Seil?"],
          ["Üçgende en uzun kenar en büyük açının karşısındadır: açılar {al}°, {be}°, {ga}°; en büyüğü {=max(al,max(be,ga))}°.", "The longest side lies opposite the largest angle: the angles are {al}°, {be}°, {ga}°; the largest is {=max(al,max(be,ga))}°.", "Die längste Seite liegt dem größten Winkel gegenüber: {al}°, {be}°, {ga}°; der größte ist {=max(al,max(be,ga))}°."],
          { partial: [{ points: 1, text: L3("C açısını doğru bulur ama karşılaştırmayı yanlış yapar.", "Finds angle C but compares wrongly.", "Findet C, vergleicht aber falsch.") }] }),
        say(2, "180 - al", ["A köşesindeki dış açı kaç derecedir?", "What is the exterior angle at A, in degrees?", "Wie groß ist der Außenwinkel bei A?"],
          ["180° − {al}° = {=180-al}° (bu değer {be}° + {ga}° toplamına eşittir).", "180° − {al}° = {=180-al}° (equal to {be}° + {ga}°).", "180° − {al}° = {=180-al}° (gleich {be}° + {ga}°)."]),
        say(2, "min(al, min(be, ga))", ["En kısa ipin karşısındaki açı kaç derecedir?", "What is the angle opposite the shortest rope, in degrees?", "Wie groß ist der Winkel gegenüber dem kürzesten Seil?"],
          ["En kısa kenar en küçük açının karşısındadır: {=min(al,min(be,ga))}°.", "The shortest side is opposite the smallest angle: {=min(al,min(be,ga))}°.", "Die kürzeste Seite liegt dem kleinsten Winkel gegenüber: {=min(al,min(be,ga))}°."]),
        yazi(["İplerin uzunluklarını en kısadan en uzuna sıralayınız ve sıralamayı açı-kenar bağıntısıyla gerekçelendiriniz.", "Order the ropes from shortest to longest and justify the order with the angle–side relation.", "Ordne die Seile von kurz nach lang und begründe mit der Winkel-Seiten-Beziehung."],
          ["Bir üçgende büyük açının karşısında büyük kenar bulunur. Açılar A: {al}°, B: {be}°, C: {ga}° olduğundan kenarlar karşı açıların sırasıyla aynı sırada dizilir: |BC| A'nın, |AC| B'nin, |AB| C'nin karşısındadır. En küçük açının karşısındaki ip en kısa, en büyük açının karşısındaki ip en uzundur.", "In a triangle the larger angle is opposite the longer side. With A: {al}°, B: {be}°, C: {ga}°, the sides are ordered like their opposite angles: |BC| is opposite A, |AC| opposite B, |AB| opposite C. The rope opposite the smallest angle is shortest, the one opposite the largest angle longest.", "Im Dreieck liegt dem größeren Winkel die längere Seite gegenüber. Mit A: {al}°, B: {be}°, C: {ga}° sind die Seiten wie ihre Gegenwinkel geordnet: |BC| gegenüber A, |AC| gegenüber B, |AB| gegenüber C. Das Seil gegenüber dem kleinsten Winkel ist am kürzesten, gegenüber dem größten am längsten."],
          [["Her kenarın karşısındaki açıyı doğru eşler.", "Matches each side with its opposite angle.", "Ordnet jeder Seite den Gegenwinkel zu."], ["Sıralamayı doğru yazar ve bağıntıyla gerekçelendirir.", "Writes the correct order with the relation as reason.", "Schreibt die Reihenfolge mit Begründung."]]),
      ],
    },
    // --- 3) kavşakta dış açı ---
    {
      vars: { x: { min: 35, max: 75 }, y: { min: 30, max: 70 } },
      where: ["x + y < 150", "x != y"],
      text: gir("Üçgen biçimli bir kavşakta A, B ve C köşeleri yolların kesiştiği noktalardır. A'daki iç açı {x}°, B'deki iç açı {y}°'dir. Bir sürücü B'den C'ye gelip BC yolunun uzantısından dönerek C'den A'ya doğru ilerliyor.",
        "A triangular junction has corners A, B and C where roads meet. The interior angle at A is {x}° and at B is {y}°. A driver comes from B to C and turns at C, off the extension of road BC, towards A.",
        "Eine dreieckige Kreuzung hat die Ecken A, B und C. Der Innenwinkel bei A ist {x}°, bei B {y}°. Jemand fährt von B nach C und biegt in C von der Verlängerung von BC nach A ab."),
      figure: (v, f) => { const D = [306, 182]; return cizim(f, { A: PA, B: PB, C: [246, 182], D }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"], ["C", "D", "dash"]], { A: [0, -8], B: [-10, 8], C: [0, 18] }, [[150, 62, f.n(v.x) + "°"], [70, 172, f.n(v.y) + "°"], [272, 172, "?"]]); },
      parts: [
        say(2, "180 - x - y", ["C köşesindeki iç açı kaç derecedir?", "What is the interior angle at C in degrees?", "Wie groß ist der Innenwinkel bei C?"],
          ["180° − {x}° − {y}° = {=180-x-y}°.", "180° − {x}° − {y}° = {=180-x-y}°.", "180° − {x}° − {y}° = {=180-x-y}°."]),
        say(2, "x + y", ["Sürücünün C'de döndüğü açı (C'deki dış açı) kaç derecedir?", "What is the angle the driver turns at C (the exterior angle at C), in degrees?", "Um welchen Winkel biegt man in C ab (Außenwinkel bei C)?"],
          ["Dış açı, komşu olmayan iki iç açının toplamıdır: {x}° + {y}° = {=x+y}°.", "The exterior angle is the sum of the two non-adjacent interior angles: {x}° + {y}° = {=x+y}°.", "Der Außenwinkel ist die Summe der beiden nicht anliegenden Innenwinkel: {x}° + {y}° = {=x+y}°."],
          { partial: [{ points: 1, text: L3("Önce C'deki iç açıyı bulur ama 180°'den çıkarmaz.", "Finds the interior angle at C but does not subtract from 180°.", "Findet den Innenwinkel, zieht aber nicht von 180° ab.") }] }),
        say(2, "180 - x", ["A'daki dış açı kaç derecedir?", "What is the exterior angle at A in degrees?", "Wie groß ist der Außenwinkel bei A?"],
          ["180° − {x}° = {=180-x}°.", "180° − {x}° = {=180-x}°.", "180° − {x}° = {=180-x}°."]),
        say(2, "360", ["Üç köşedeki dış açıların toplamı kaç derecedir?", "What is the sum of the three exterior angles in degrees?", "Wie groß ist die Summe der drei Außenwinkel?"],
          ["({=180-x} + {=180-y} + {=x+y})° = 360°.", "({=180-x} + {=180-y} + {=x+y})° = 360°.", "({=180-x} + {=180-y} + {=x+y})° = 360°."]),
        yazi(["Bir üçgende bir köşedeki dış açının neden o köşeye komşu olmayan iki iç açının toplamına eşit olduğunu açıklayınız.", "Explain why the exterior angle at a vertex equals the sum of the two interior angles not next to it.", "Erkläre, warum ein Außenwinkel gleich der Summe der beiden nicht anliegenden Innenwinkel ist."],
          ["C'deki iç açı ile dış açı bir doğru üzerinde yan yana olduğundan toplamları 180°'dir. Üçgenin iç açılarının toplamı da 180°'dir: {x}° + {y}° + C = 180°. İki eşitlikte de C'ye eklenen şey 180°'yi tamamladığı için dış açı = {x}° + {y}° = {=x+y}° olur.", "The interior and exterior angles at C lie side by side on a line, so they add to 180°. The interior angles also add to 180°: {x}° + {y}° + C = 180°. In both equations what is added to C completes 180°, so the exterior angle = {x}° + {y}° = {=x+y}°.", "Innen- und Außenwinkel bei C liegen an einer Geraden, zusammen 180°. Auch die Innenwinkel ergeben 180°: {x}° + {y}° + C = 180°. In beiden Gleichungen ergänzt dasselbe C zu 180°, also Außenwinkel = {x}° + {y}° = {=x+y}°."],
          [["Komşu açıların toplamının 180° olduğunu kullanır.", "Uses that adjacent angles on a line add to 180°.", "Nutzt den gestreckten Winkel."], ["İç açılar toplamıyla karşılaştırarak sonucu çıkarır.", "Compares with the interior angle sum to conclude.", "Folgert über die Innenwinkelsumme."]]),
      ],
    },
    // --- 4) ikizkenar köprü kirişi ---
    {
      vars: { t: { values: [30, 36, 40, 44, 50, 56, 64, 70] }, L: { min: 6, max: 20 } },
      where: [],
      text: gir("Bir yaya köprüsünün yan kirişleri ikizkenar üçgenlerden oluşuyor. Bir üçgende eşit kenarlar |AB| = |AC| = {L} m'dir ve tepe açısı A, {t}°'dir.",
        "The side trusses of a footbridge are made of isosceles triangles. In one of them the equal sides are |AB| = |AC| = {L} m and the apex angle A is {t}°.",
        "Die Seitenträger einer Fußgängerbrücke bestehen aus gleichschenkligen Dreiecken. In einem ist |AB| = |AC| = {L} m und der Spitzenwinkel A = {t}°."),
      figure: (v, f) => cizim(f, { A: PA, B: PB, C: PC }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"]], { A: [0, -8], B: [-10, 8], C: [10, 8] }, [[150, 62, f.n(v.t) + "°"], [80, 100, f.n(v.L) + " m", "end"], [222, 100, f.n(v.L) + " m", "start"]]),
      parts: [
        say(2, "(180 - t) / 2", ["B köşesindeki açı kaç derecedir?", "What is the angle at B in degrees?", "Wie groß ist der Winkel bei B?"],
          ["Taban açıları eşittir: (180° − {t}°) / 2 = {=(180-t)/2}°.", "The base angles are equal: (180° − {t}°) / 2 = {=(180-t)/2}°.", "Die Basiswinkel sind gleich: (180° − {t}°) / 2 = {=(180-t)/2}°."]),
        say(2, "180 - (180 - t) / 2", ["C köşesindeki dış açı kaç derecedir?", "What is the exterior angle at C in degrees?", "Wie groß ist der Außenwinkel bei C?"],
          ["180° − {=(180-t)/2}° = {=180-(180-t)/2}°.", "180° − {=(180-t)/2}° = {=180-(180-t)/2}°.", "180° − {=(180-t)/2}° = {=180-(180-t)/2}°."]),
        say(2, "2 * L - 1", ["|BC| kirişi tam sayı metre ise en çok kaç m olabilir?", "If the beam |BC| is a whole number of metres, at most how long can it be?", "Wenn |BC| ganzzahlig in m ist, wie lang höchstens?"],
          ["Üçgen eşitsizliği: |BC| &lt; {L} + {L} = {=2*L}; en çok {=2*L-1}.", "Triangle inequality: |BC| &lt; {L} + {L} = {=2*L}; at most {=2*L-1}.", "Dreiecksungleichung: |BC| &lt; {L} + {L} = {=2*L}; höchstens {=2*L-1}."]),
        say(2, "if(t < 60, 1, 0) + if(t > 60, 2, 0)", ["|BC| ile |AB| karşılaştırılıyor. |BC| daha kısaysa 1, daha uzunsa 2 yazınız.", "Compare |BC| with |AB|. Write 1 if |BC| is shorter, 2 if it is longer.", "Vergleiche |BC| mit |AB|. Schreibe 1, wenn |BC| kürzer ist, 2, wenn länger."],
          ["|BC|'nin karşısında {t}°, |AB|'nin karşısında {=(180-t)/2}° vardır. {if:t < 60|Tepe açısı daha küçük olduğundan BC kirişi daha kısadır: 1.|Tepe açısı daha büyük olduğundan BC kirişi daha uzundur: 2.}", "Opposite |BC| is {t}°, opposite |AB| is {=(180-t)/2}°. {if:t < 60|The apex angle is smaller, so beam BC is shorter: 1.|The apex angle is larger, so beam BC is longer: 2.}", "Gegenüber |BC| liegt {t}°, gegenüber |AB| {=(180-t)/2}°. {if:t < 60|Der Spitzenwinkel ist kleiner, also ist BC kürzer: 1.|Der Spitzenwinkel ist größer, also ist BC länger: 2.}"]),
        yazi(["Tepe açısı 60° olsaydı üçgen nasıl bir üçgen olurdu ve |BC| kaç m olurdu? Açıklayınız.", "If the apex angle were 60°, what kind of triangle would it be and how long would |BC| be? Explain.", "Wäre der Spitzenwinkel 60°, was für ein Dreieck wäre es und wie lang wäre |BC|? Erkläre."],
          ["Taban açıları (180° − 60°) / 2 = 60° olurdu; üç açı da 60° olduğundan üçgen eşkenar olur. Eşit açıların karşısındaki kenarlar eşit olduğu için |BC| = |AB| = {L} m olurdu.", "The base angles would be (180° − 60°) / 2 = 60°; all three angles are 60°, so the triangle is equilateral. Sides opposite equal angles are equal, so |BC| = |AB| = {L} m.", "Die Basiswinkel wären (180° − 60°) / 2 = 60°; alle Winkel 60°, also gleichseitig. Gleichen Winkeln liegen gleiche Seiten gegenüber: |BC| = |AB| = {L} m."],
          [["Üç açının 60° olduğunu ve eşkenarlığı belirtir.", "States that all angles are 60° and the triangle is equilateral.", "Nennt 60° und gleichseitig."], ["|BC| = {L} m sonucunu açı-kenar ilişkisiyle gerekçelendirir.", "Justifies |BC| = {L} m with the angle–side relation.", "Begründet |BC| = {L} m."]]),
      ],
    },
    // --- 5) açıları oranlı flama ---
    {
      vars: { it: { min: 1, max: 5 }, p: "pick(it, 1, 2, 2, 1, 3)", q: "pick(it, 2, 3, 3, 3, 4)", r: "pick(it, 3, 4, 5, 5, 5)", k: "180 / (p + q + r)" },
      where: ["k == round(k)"],
      text: gir("Üçgen biçimli bir flamanın A, B ve C köşelerindeki açılar {p} : {q} : {r} oranındadır.",
        "The angles at corners A, B and C of a triangular pennant are in the ratio {p} : {q} : {r}.",
        "Die Winkel an den Ecken A, B und C eines dreieckigen Wimpels stehen im Verhältnis {p} : {q} : {r}."),
      figure: (v, f) => cizim(f, { A: [40, 100], B: [286, 60], C: [286, 150] }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"]], { A: [-12, 4], B: [10, -4], C: [10, 12] }, [[112, 105, f.n(v.p) + "k", "start"], [278, 84, f.n(v.q) + "k", "end"], [278, 136, f.n(v.r) + "k", "end"]]),
      parts: [
        say(2, "p * k", ["A köşesindeki açı kaç derecedir?", "What is the angle at A in degrees?", "Wie groß ist der Winkel bei A?"],
          ["{p}k + {q}k + {r}k = 180° ⇒ k = {k}°; A = {p} · {k} = {=p*k}°.", "{p}k + {q}k + {r}k = 180° ⇒ k = {k}°; A = {p} · {k} = {=p*k}°.", "{p}k + {q}k + {r}k = 180° ⇒ k = {k}°; A = {p} · {k} = {=p*k}°."],
          { partial: [{ points: 1, text: L3("k değerini doğru bulur.", "Finds k correctly.", "Findet k richtig.") }] }),
        say(2, "r * k", ["En büyük açı kaç derecedir?", "What is the largest angle in degrees?", "Wie groß ist der größte Winkel?"],
          ["{r} · {k} = {=r*k}°.", "{r} · {k} = {=r*k}°.", "{r} · {k} = {=r*k}°."]),
        say(2, "180 - r * k", ["C köşesindeki dış açı kaç derecedir?", "What is the exterior angle at C in degrees?", "Wie groß ist der Außenwinkel bei C?"],
          ["180° − {=r*k}° = {=180-r*k}° (= {=p*k}° + {=q*k}°).", "180° − {=r*k}° = {=180-r*k}° (= {=p*k}° + {=q*k}°).", "180° − {=r*k}° = {=180-r*k}° (= {=p*k}° + {=q*k}°)."]),
        say(2, "if(r * k > 90, 3, if(r * k == 90, 2, 1))", ["Flama dar açılı ise 1, dik açılı ise 2, geniş açılı ise 3 yazınız.", "Write 1 if the pennant is acute, 2 if right-angled, 3 if obtuse.", "Schreibe 1 für spitzwinklig, 2 für rechtwinklig, 3 für stumpfwinklig."],
          ["En büyük açı {=r*k}° ve 90° ile karşılaştırılır; 90°'den küçükse dar, 90° ise dik, büyükse geniş açılıdır. Cevap: {=if(r*k>90,3,if(r*k==90,2,1))}.", "The largest angle is {=r*k}°; compare with 90°: below is acute, equal is right, above is obtuse. Answer: {=if(r*k>90,3,if(r*k==90,2,1))}.", "Der größte Winkel ist {=r*k}°; Vergleich mit 90°: darunter spitz, gleich recht, darüber stumpf. Antwort: {=if(r*k>90,3,if(r*k==90,2,1))}."]),
        yazi(["Flamanın kenarlarını en kısadan en uzuna sıralayınız. Sıralamayı açılarla gerekçelendiriniz.", "Order the pennant's sides from shortest to longest. Justify with the angles.", "Ordne die Seiten des Wimpels von kurz nach lang und begründe mit den Winkeln."],
          ["Açılar A = {=p*k}°, B = {=q*k}°, C = {=r*k}°. Büyük açının karşısında büyük kenar olduğundan sıralama |BC| &lt; |AC| &lt; |AB| olur: |BC| A'nın, |AC| B'nin, |AB| C'nin karşısındadır.", "The angles are A = {=p*k}°, B = {=q*k}°, C = {=r*k}°. The larger angle faces the longer side, so |BC| &lt; |AC| &lt; |AB|: |BC| is opposite A, |AC| opposite B and |AB| opposite C.", "Winkel A = {=p*k}°, B = {=q*k}°, C = {=r*k}°. Dem größeren Winkel liegt die längere Seite gegenüber: |BC| &lt; |AC| &lt; |AB|."],
          [["Kenarları karşı açılarla eşler.", "Matches the sides with opposite angles.", "Ordnet Gegenwinkel zu."], ["Doğru sıralamayı gerekçesiyle yazar.", "Writes the correct order with a reason.", "Schreibt die richtige Reihenfolge mit Grund."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-ucgen-aci-kenar", topic: "mat-geometri", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
