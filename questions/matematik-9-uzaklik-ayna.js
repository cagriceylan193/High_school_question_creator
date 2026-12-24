// MATEMATİK · 9. sınıf (Maarif MAT.9 Üçgenler, MAT.9 Açılar): kareli zeminde iki nokta arası uzaklık ve çevre; aynada
// yansıyan ışın ve bilardo topunun yolu (şekilli) (#271). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak
// yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-uzaklik-ayna.js uzaklıkları Math.hypot ile, yansımaları
// ışının doğrultusunu ayna normaline göre çevirip açıları Math.atan2 ile ölçerek hesaplar.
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
  // kareli zemin üzerinde noktalar ve kenarlar
  const izgara = (f, W, H, noktalar, kenarlar, o = {}) => {
    const c = Math.min(250 / W, 170 / H), x0 = (300 - c * W) / 2, y0 = 16, s = f.svg(300, y0 + c * H + (o.alt ? 40 : 22));
    const X = (x) => x0 + x * c, Y = (y) => y0 + (H - y) * c;
    for (let i = 0; i <= W; i++) s.add(f.line(X(i), Y(0), X(i), Y(H), "grid"));
    for (let j = 0; j <= H; j++) s.add(f.line(X(0), Y(j), X(W), Y(j), "grid"));
    if (o.dolgu) s.add(f.poly(o.dolgu.map(([x, y]) => [X(x), Y(y)]), "liq"));
    kenarlar.forEach(([p, q, cls]) => s.add(f.line(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), cls || "ln thick")));
    noktalar.forEach(([x, y, ad, dx, dy]) => s.add(f.dot(X(x), Y(y), 4), ad ? f.text(X(x) + (dx || 0), Y(y) + (dy || -10), ad, { size: 13, cls: "b", halo: true }) : ""));
    if (o.alt) s.add(f.text(150, y0 + c * H + 28, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // ayna: yatay ayna, P'ye gelen ve yansıyan ışın; a: ışının aynayla açısı
  const ayna = (f, a, o = {}) => {
    const P = [0, 0], A = [-3 * Math.cos(a * rad), 3 * Math.sin(a * rad)], B = [3 * Math.cos(a * rad), 3 * Math.sin(a * rad)];
    return f.geoSahne({
      noktalar: { _M1: [-3.6, 0], _M2: [3.6, 0], A, B, P, _N: [0, 2.6] },
      kenarlar: [["_M1", "_M2"], ["A", "P"], ["P", "B"], ...(o.normal ? [{ s: ["P", "_N"], kesik: true }] : [])],
      acilar: o.acilar, yazi: [{ p: [-2.9, -0.45], et: f.et("ayna", "mirror", "Spiegel") }, ...(o.yazi || [])], w: 300, h: 180,
    });
  };
  // iki ayna θ açısıyla; ışın 1. aynaya paralel gelir
  const ikiAyna = (f, th) => {
    const O = [0, 0], M1 = [5, 0], M2 = [5 * Math.cos(th * rad), 5 * Math.sin(th * rad)], P = [3 * Math.cos(th * rad), 3 * Math.sin(th * rad)];
    const d = [Math.cos((180 + 2 * th) * rad), Math.sin((180 + 2 * th) * rad)], t = -P[1] / d[1], Q = [P[0] + t * d[0], 0];
    return f.geoSahne({ noktalar: { O, _M1: M1, _M2: M2, P, Q, _G: [P[0] + 2.5, P[1]] }, kenarlar: [["O", "_M1"], ["O", "_M2"], ["_G", "P"], ["P", "Q"]], acilar: [{ k: ["_M1", "O", "P"], et: th + "°" }, { k: ["O", "Q", "P"], et: "?" }], w: 300, h: 200 });
  };
  // bilardo: alt kenar y = 0'dan yansıma
  const bilardo = (f, a, c, b) => {
    const xh = (a * b) / (a + c);
    return izgara(f, b + 1, Math.max(a, c) + 1, [[0, a, "A", -12, -8], [b, c, "B", 12, -8], [xh, 0, "?", 0, 16]], [[[0, a], [xh, 0], "acc"], [[xh, 0], [b, c], "acc"], [[0, 0], [b + 1, 0], "ln thick"]]);
  };

  const UZ = { i: { min: 1, max: 6 }, dx: "pick(i, 3, 4, 6, 8, 5, 12)", dy: "pick(i, 4, 3, 8, 6, 12, 5)", d: "pick(i, 5, 5, 10, 10, 13, 13)" };

  const SEKIL = {
    "mat-9-izgara-uzaklik": [
      (v, f) => izgara(f, v.dx + 1, v.dy + 1, [[0, 0, "A", -10, 14], [v.dx, v.dy, "B", 10, -8]], [[[0, 0], [v.dx, v.dy]]]),
      (v, f) => izgara(f, v.dx + 1, v.dy + 1, [[0, 0, "A", -10, 14], [v.dx, 0, "B", 10, 14], [v.dx, v.dy, "C", 10, -8]], [[[0, 0], [v.dx, 0]], [[v.dx, 0], [v.dx, v.dy]], [[0, 0], [v.dx, v.dy]]], { dolgu: [[0, 0], [v.dx, 0], [v.dx, v.dy]], alt: f.et("Çevre = ?", "perimeter = ?", "Umfang = ?") }),
      (v, f) => { const a = v.dx / 2, b = v.dy / 2, W = v.dx + 1, H = v.dy + 1, cx = W / 2, cy = H / 2, R = [[cx, cy + b], [cx + a, cy], [cx, cy - b], [cx - a, cy]]; return izgara(f, W, H, R.map(([x, y]) => [x, y]), R.map((p, k) => [p, R[(k + 1) % 4]]), { dolgu: R, alt: f.et("eşkenar dörtgen", "rhombus", "Raute") }); },
      (v, f) => izgara(f, v.dx + 1, v.dy + 1, [[0, 0, "A", -10, 14], [v.dx, v.dy, "B", 10, -8]], [[[0, 0], [v.dx, v.dy], "acc"], [[0, 0], [v.dx, 0], "dash"], [[v.dx, 0], [v.dx, v.dy], "dash"]], { alt: f.et("çizgiler üzerinden yol − kuş uçuşu = ?", "path on the lines − straight path = ?", "Weg auf Linien − Luftlinie = ?") }),
      (v, f) => izgara(f, v.b + 1, v.a + 1, [[0, v.a, "A", 12, -6], [v.b, 0, "B", 0, 16], [v.x, 0, "P", 0, 16]], [[[0, v.a], [v.x, 0], "dash"], [[v.x, 0], [v.b, 0], "dash"], [[0, 0], [v.b + 1, 0], "ln"]], { alt: "|PA| = |PB|" }),
    ],
    "mat-9-ayna-aci": [
      (v, f) => ayna(f, v.a, { acilar: [{ k: ["_M1", "P", "A"], et: v.a + "°" }, { k: ["A", "P", "B"], et: "?" }] }),
      (v, f) => { const a = v.a, t = Math.tan(a * rad), p = Math.min(3, 3.4 / t), P = [p, 0], Q = [0, p * t], A = [p + 2.2 * Math.cos(a * rad), 2.2 * Math.sin(a * rad)]; return f.geoSahne({ noktalar: { _O: [0, 0], _X: [p + 2.6, 0], _Y: [0, Math.max(4, p * t + 0.8)], _A: A, P, Q }, kenarlar: [["_O", "_X"], ["_O", "_Y"], ["_A", "P"], ["P", "Q"]], acilar: [{ k: ["_X", "P", "_A"], et: a + "°" }, { k: ["_O", "Q", "P"], et: "?" }], w: 260, h: 220 }); },
      (v, f) => ikiAyna(f, v.th),
      (v, f) => ayna(f, (180 - v.g) / 2, { normal: true, acilar: [{ k: ["A", "P", "B"], et: v.g + "°" }, { k: ["_M1", "P", "A"], et: "?" }] }),
      (v, f) => bilardo(f, v.a, v.c, v.b),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Kareli zeminde uzaklık ----------
  add({
    id: "mat-9-izgara-uzaklik", topic: "mat-geometri", level: 2,
    ...K({ ...UZ, x: "d", d1: "dx + dy", d2: "d + 1", d3: "dx * dy", d4: "max(dx, dy) + 1" }, ["d4 != x"],
      T("Şekildeki kareli zeminde her karenin kenarı 1 birimdir. A ve B noktaları arasındaki uzaklık kaç birimdir?",
        "On the squared grid each square has side 1 unit. How far apart are A and B?",
        "Auf dem Karogitter hat jedes Kästchen die Seitenlänge 1. Wie weit sind A und B voneinander entfernt?"),
      S(["A'dan B'ye yatayda {dx}, dikeyde {dy} birim gidilir.", "Pisagor: |AB|² = {dx}² + {dy}² = {=d*d}.", "|AB| = {x}."],
        ["From A to B: {dx} across and {dy} up.", "Pythagoras: |AB|² = {dx}² + {dy}² = {=d*d}.", "|AB| = {x}."],
        ["Von A nach B: {dx} waagerecht und {dy} senkrecht.", "Pythagoras: |AB|² = {dx}² + {dy}² = {=d*d}.", "|AB| = {x}."])),
    // Kurgular: iki nokta arası uzaklık, dik üçgenin çevresi, eşkenar dörtgenin çevresi, çizgiler üzerinden fazladan yol, eşit uzaklıktaki nokta
    scenarios: [
      {},
      K({ ...UZ, x: "dx + dy + d", d1: "dx + dy", d2: "2 * (dx + dy)", d3: "dx * dy / 2", d4: "dx + dy + d + 1" }, [],
        T("Şekildeki kareli zeminde (karelerin kenarı 1 birim) köşeleri ızgara noktalarında olan ABC dik üçgeni çizilmiştir. Üçgenin çevresi kaç birimdir?",
          "On the squared grid (side 1 unit) the right triangle ABC has its corners on grid points. What is its perimeter?",
          "Auf dem Karogitter (Seitenlänge 1) liegen die Ecken des rechtwinkligen Dreiecks ABC auf Gitterpunkten. Wie groß ist sein Umfang?"),
        S(["Dik kenarlar kareler sayılarak {dx} ve {dy}.", "Hipotenüs √({dx}² + {dy}²) = {d}.", "Çevre = {dx} + {dy} + {d} = {x}."],
          ["Counting squares, the legs are {dx} and {dy}.", "Hypotenuse √({dx}² + {dy}²) = {d}.", "Perimeter = {dx} + {dy} + {d} = {x}."],
          ["Durch Abzählen sind die Katheten {dx} und {dy}.", "Hypotenuse √({dx}² + {dy}²) = {d}.", "Umfang = {dx} + {dy} + {d} = {x}."])),
      K({ j: { min: 1, max: 4 }, dx: "pick(j, 6, 8, 12, 16)", dy: "pick(j, 8, 6, 16, 12)", d: "pick(j, 10, 10, 20, 20)", x: "2 * d", d1: "2 * (dx + dy)", d2: "dx * dy / 2", d3: "4 * d", d4: "d" }, [],
        T("Şekildeki kareli zeminde köşegenleri {dx} ve {dy} birim olan bir eşkenar dörtgen çizilmiştir. Eşkenar dörtgenin çevresi kaç birimdir?",
          "On the squared grid a rhombus with diagonals {dx} and {dy} units is drawn. What is its perimeter?",
          "Auf dem Karogitter ist eine Raute mit den Diagonalen {dx} und {dy} gezeichnet. Wie groß ist ihr Umfang?"),
        S(["Köşegenler birbirini dik ortalar: yarılar {=dx/2} ve {=dy/2}.", "Bir kenar = √({=dx/2}² + {=dy/2}²) = {=d/2}.", "Çevre = 4 · {=d/2} = {x}."],
          ["The diagonals bisect each other at right angles: halves {=dx/2} and {=dy/2}.", "One side = √({=dx/2}² + {=dy/2}²) = {=d/2}.", "Perimeter = 4 · {=d/2} = {x}."],
          ["Die Diagonalen halbieren sich rechtwinklig: Hälften {=dx/2} und {=dy/2}.", "Eine Seite = √({=dx/2}² + {=dy/2}²) = {=d/2}.", "Umfang = 4 · {=d/2} = {x}."])),
      K({ ...UZ, x: "dx + dy - d", d1: "dx + dy", d2: "d", d3: "dx + dy - d + 1", d4: "abs(dx - dy) + 1" }, ["d4 != x", "d3 != d4"],
        T("Şekildeki kareli zeminde bir karınca A'dan B'ye yalnız ızgara çizgileri üzerinden en kısa yoldan, bir kuş ise doğrudan uçarak gidiyor. Karıncanın yolu kuşunkinden kaç birim uzundur?",
          "On the grid an ant walks from A to B along grid lines by a shortest route, while a bird flies straight. How many units longer is the ant's path?",
          "Auf dem Gitter läuft eine Ameise auf Gitterlinien auf kürzestem Weg von A nach B, ein Vogel fliegt geradeaus. Um wie viele Einheiten ist der Weg der Ameise länger?"),
        S(["Karınca: yatay {dx} + dikey {dy} = {=dx+dy}.", "Kuş: √({dx}² + {dy}²) = {d}.", "Fark = {=dx+dy} − {d} = {x}."],
          ["Ant: {dx} across + {dy} up = {=dx+dy}.", "Bird: √({dx}² + {dy}²) = {d}.", "Difference = {=dx+dy} − {d} = {x}."],
          ["Ameise: {dx} waagerecht + {dy} senkrecht = {=dx+dy}.", "Vogel: √({dx}² + {dy}²) = {d}.", "Unterschied = {=dx+dy} − {d} = {x}."])),
      K({ k: { min: 1, max: 4 }, a: "pick(k, 3, 4, 8, 6)", b: "pick(k, 9, 8, 16, 18)", x: "pick(k, 4, 3, 6, 8)", d1: "b - x", d2: "2 * x", d3: "a + b", d4: "x + a" }, [],
        T("Şekildeki kareli zeminde A(0, {a}) ve B({b}, 0) noktaları veriliyor. x ekseni üzerindeki P noktası A ve B'ye eşit uzaklıkta olduğuna göre P'nin apsisi kaçtır?",
          "On the grid, A(0, {a}) and B({b}, 0) are given. Point P on the x axis is equally far from A and B. What is the x coordinate of P?",
          "Auf dem Gitter sind A(0, {a}) und B({b}, 0) gegeben. Der Punkt P auf der x-Achse ist von A und B gleich weit entfernt. Welche x-Koordinate hat P?"),
        S(["P(t, 0) olsun: |PA|² = t² + {a}², |PB|² = ({b} − t)².", "t² + {=a*a} = {=b*b} − {=2*b}t + t² ⇒ {=2*b}t = {=b*b-a*a}.", "t = {x}."],
          ["Let P = (t, 0): |PA|² = t² + {a}², |PB|² = ({b} − t)².", "t² + {=a*a} = {=b*b} − {=2*b}t + t² ⇒ {=2*b}t = {=b*b-a*a}.", "t = {x}."],
          ["Sei P = (t, 0): |PA|² = t² + {a}², |PB|² = ({b} − t)².", "t² + {=a*a} = {=b*b} − {=2*b}t + t² ⇒ {=2*b}t = {=b*b-a*a}.", "t = {x}."])),
    ],
  });

  // ---------- 2) Aynada açı ----------
  add({
    id: "mat-9-ayna-aci", topic: "mat-geometri", level: 2,
    ...K({ a: { values: [20, 25, 30, 35, 40, 50, 55, 60, 65, 70] }, x: "180 - 2 * a", d1: "2 * a", d2: "90 - a", d3: "180 - a", d4: "90 + a" }, ["d2 != x"],
      T("Şekilde düz bir aynaya gelen ışın aynayla {a}° açı yapmaktadır. Gelen ışın ile yansıyan ışın arasındaki açı kaç derecedir?",
        "A ray hits a flat mirror making {a}° with the mirror. What is the angle between the incoming and the reflected ray?",
        "Ein Strahl trifft einen ebenen Spiegel unter {a}° zum Spiegel. Wie groß ist der Winkel zwischen einfallendem und reflektiertem Strahl?"),
      S(["Yansımada ışının aynayla yaptığı açı korunur: yansıyan ışın da aynayla {a}° yapar.", "Aynanın üstünde üç açı yan yana: {a}° + θ + {a}° = 180° (θ aranan açı).", "θ = 180° − {=2*a}° = {x}°."],
        ["Reflection keeps the angle with the mirror: the reflected ray also makes {a}° with it.", "Above the mirror three angles add to 180°: {a}° + θ + {a}° = 180° (θ is the angle asked for).", "θ = 180° − {=2*a}° = {x}°."],
        ["Bei der Reflexion bleibt der Winkel zum Spiegel gleich: auch der reflektierte Strahl bildet {a}°.", "Über dem Spiegel ergeben drei Winkel 180°: {a}° + θ + {a}° = 180° (θ ist der gesuchte Winkel).", "θ = 180° − {=2*a}° = {x}°."]), { unit: "°" }),
    // Kurgular: gelen ile yansıyan arası, dik iki aynada ikinci açı, açılı iki aynada ikinci yansıma, aradaki açıdan ayna açısı, bilardoda çarpma noktası
    scenarios: [
      {},
      K({ a: { values: [20, 25, 30, 35, 40, 50, 55, 60, 65, 70] }, x: "90 - a", d1: "a", d2: "180 - 2 * a", d3: "90 + a", d4: "2 * a" }, ["d2 != x"],
        T("Şekilde birbirine dik iki ayna vardır. Yatay aynaya gelen ışın bu aynayla {a}° açı yapıp yansıyor ve dikey aynaya çarpıyor. Işının dikey aynayla yaptığı açı kaç derecedir?",
          "Two mirrors are perpendicular. A ray makes {a}° with the horizontal mirror, reflects, and hits the vertical mirror. What angle does it make with the vertical mirror?",
          "Zwei Spiegel stehen senkrecht. Ein Strahl bildet {a}° mit dem waagerechten Spiegel, wird reflektiert und trifft den senkrechten Spiegel. Welchen Winkel bildet er mit dem senkrechten Spiegel?"),
        S(["Yansıyan ışın yatay aynayla {a}° yapar.", "Işın ve iki ayna bir dik üçgen oluşturur: açılar {a}°, 90° ve aranan açı.", "Aranan açı = 180° − 90° − {a}° = {x}°."],
          ["The reflected ray makes {a}° with the horizontal mirror.", "The ray and both mirrors form a right triangle with angles {a}°, 90° and the one asked for.", "Angle = 180° − 90° − {a}° = {x}°."],
          ["Der reflektierte Strahl bildet {a}° mit dem waagerechten Spiegel.", "Strahl und beide Spiegel bilden ein rechtwinkliges Dreieck mit den Winkeln {a}°, 90° und dem gesuchten.", "Winkel = 180° − 90° − {a}° = {x}°."]), { unit: "°" }),
      K({ th: { values: [25, 30, 35, 40, 50, 55, 60, 65, 70, 75] }, x: "180 - 2 * th", d1: "2 * th", d2: "90 - th", d3: "180 - th", d4: "th" }, ["d2 != x", "x != th"],
        T("Şekildeki iki ayna O noktasında {th}° açı yapıyor. Alttaki aynaya paralel gelen ışın üstteki aynada P noktasında yansıyıp alttaki aynaya Q noktasında çarpıyor. Işının alttaki aynayla Q'da yaptığı OQP açısı kaç derecedir?",
          "Two mirrors meet at O at {th}°. A ray parallel to the lower mirror reflects at P on the upper mirror and hits the lower mirror at Q. What is angle OQP?",
          "Zwei Spiegel treffen sich in O unter {th}°. Ein Strahl parallel zum unteren Spiegel wird in P am oberen Spiegel reflektiert und trifft den unteren in Q. Wie groß ist der Winkel OQP?"),
        S(["Işın alttaki aynaya paralel olduğundan üstteki aynayla {th}° yapar; yansıyan ışın da {th}° yapar: m(OPQ) = {th}°.", "OPQ üçgeninde iç açılar: {th}° + {th}° + m(OQP) = 180°.", "m(OQP) = {x}°."],
          ["The ray is parallel to the lower mirror, so it meets the upper mirror at {th}°; the reflected ray also makes {th}°: angle OPQ = {th}°.", "In triangle OPQ: {th}° + {th}° + OQP = 180°.", "OQP = {x}°."],
          ["Der Strahl ist parallel zum unteren Spiegel, also trifft er den oberen unter {th}°; der reflektierte Strahl ebenfalls: OPQ = {th}°.", "Im Dreieck OPQ: {th}° + {th}° + OQP = 180°.", "OQP = {x}°."]), { unit: "°" }),
      K({ g: { values: [40, 60, 70, 80, 100, 110, 120, 140] }, x: "(180 - g) / 2", d1: "g / 2", d2: "180 - g", d3: "90 - g / 2 + 10", d4: "g" }, [],
        T("Şekilde aynaya gelen ışın ile yansıyan ışın arasındaki açı {g}°'dir. Gelen ışının aynayla yaptığı açı kaç derecedir?",
          "The angle between the incoming and the reflected ray is {g}°. What angle does the incoming ray make with the mirror?",
          "Der Winkel zwischen einfallendem und reflektiertem Strahl beträgt {g}°. Welchen Winkel bildet der einfallende Strahl mit dem Spiegel?"),
        S(["İki ışının aynayla yaptığı açılar eşittir; bunlara α diyelim.", "α + {g}° + α = 180°.", "α = ({=180-g})° / 2 = {x}°."],
          ["Both rays make the same angle α with the mirror.", "α + {g}° + α = 180°.", "α = ({=180-g})° / 2 = {x}°."],
          ["Beide Strahlen bilden denselben Winkel α mit dem Spiegel.", "α + {g}° + α = 180°.", "α = ({=180-g})° / 2 = {x}°."]), { unit: "°" }),
      K({ k: { min: 1, max: 8 }, a: "pick(k, 2, 3, 2, 4, 3, 1, 3, 4)", c: "pick(k, 1, 1, 2, 2, 6, 2, 2, 1)", b: "pick(k, 3, 8, 6, 6, 9, 6, 10, 5)", x: "a * b / (a + c)", d1: "b / 2", d2: "b - a * b / (a + c)", d3: "a * b / (a + c) + 1", d4: "a + c" }, ["d1 != x", "d2 != x"],
        T("Kareli zemindeki bilardo masasında top A(0, {a}) noktasından vurulup alt kenara (x eksenine) çarpıyor ve yansıyarak B({b}, {c}) noktasına gidiyor. Top x eksenine hangi apsiste çarpmıştır?",
          "On a gridded pool table a ball is hit from A(0, {a}), bounces off the bottom cushion (the x axis) and rolls to B({b}, {c}). At which x value does it hit the x axis?",
          "Auf einem karierten Billardtisch wird eine Kugel von A(0, {a}) gestoßen, prallt an der unteren Bande (x-Achse) ab und rollt nach B({b}, {c}). Bei welchem x-Wert trifft sie die x-Achse?"),
        S(["Gelme ve yansıma açıları eşit olduğundan iki dik üçgen benzerdir: dik kenar oranları {a} : {c}.", "Çarpma noktası x ise x / {a} = ({b} − x) / {c}.", "{=c}x = {=a*b} − {a}x ⇒ x = {=a*b} / {=a+c} = {x}."],
          ["Equal angles of incidence and reflection make the two right triangles similar, with legs in ratio {a} : {c}.", "If it hits at x, then x / {a} = ({b} − x) / {c}.", "{=c}x = {=a*b} − {a}x ⇒ x = {=a*b} / {=a+c} = {x}."],
          ["Gleicher Einfalls- und Ausfallswinkel machen die zwei rechtwinkligen Dreiecke ähnlich, Katheten im Verhältnis {a} : {c}.", "Trifft sie bei x, gilt x / {a} = ({b} − x) / {c}.", "{=c}x = {=a*b} − {a}x ⇒ x = {=a*b} / {=a+c} = {x}."])),
    ],
  });
})();
