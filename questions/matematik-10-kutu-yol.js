// MATEMATİK · 9-10. sınıf (Maarif MAT.10 Cebirsel İfadeler ve Modelleme, MAT.10 Geometrik Cisimler, MAT.9 Alan):
// köşelerinden kare kesilen kartondan açık kutu; kutu ve silindir yüzeyinde en kısa yol (açınım ve Pisagor); bahçe
// çevresindeki ve içindeki yürüme yolları (şekilli) (#273). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kutu-yol.js kutuyu birim küplerle
// doldurup sayarak, en kısa yolu bütün açınımları deneyip en kısasını seçerek, yolları birim karelere bölüp sayarak hesaplar.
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
  // ölçekli düzlem: dünya (W × H birim) → kutu; parcalar: [{ x, y, w, h, cls }]; yazilar: [{ x, y, et, a }]; cizgiler: [{ p, q, cls }]
  const duzlem = (f, W, H, parcalar, yazilar, cizgiler = [], o = {}) => {
    const PW = 300, PH = 200, pad = 32, k = Math.min((PW - 2 * pad) / W, (PH - 2 * pad) / H);
    // o.enAz: en dar yazılı parça en az bu kadar px (yatay ölçek açılır; düz yol düz kalır)
    const kx = o.enAz ? Math.max(k, Math.min((PW - 2 * pad) / W, 44 / o.enAz)) : k, x0 = (PW - kx * W) / 2, y0 = (PH - k * H) / 2;
    const s = f.svg(PW, PH + (o.alt ? 18 : 0)), X = (x) => x0 + kx * x, Y = (y) => y0 + k * (H - y);
    parcalar.forEach((p) => s.add(f.rect(X(p.x), Y(p.y + p.h), kx * p.w, k * p.h, p.cls || "obj"), f.rect(X(p.x), Y(p.y + p.h), kx * p.w, k * p.h, p.cizgi || "ln")));
    cizgiler.forEach((c) => s.add(f.line(X(c.p[0]), Y(c.p[1]), X(c.q[0]), Y(c.q[1]), c.cls || "dash")));
    yazilar.forEach((y) => s.add(f.text(X(y.x) + (y.dx || 0), Y(y.y) + (y.dy || 0), y.et, { size: y.size || 12, halo: true, a: y.a || "middle", cls: y.cls })));
    if (o.alt) s.add(f.text(PW / 2, PH + 6, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // karton: a × b, köşelerden x × x kesilmiş; katlama çizgileri kesik
  const karton = (f, v, o = {}) => {
    const { a, b, c: x } = v, kes = [[0, 0], [a - x, 0], [0, b - x], [a - x, b - x]].map(([px, py]) => ({ x: px, y: py, w: x, h: x, cls: "liq2" }));
    return duzlem(f, a, b, [{ x: 0, y: 0, w: a, h: b, cls: "liq" }, ...kes],
      [...(o.yaziA === false ? [] : [{ x: a / 2, y: 0, dy: 14, et: o.etA || a + " cm" }]), ...(o.yaziB === false ? [] : [{ x: 0, y: b / 2, dx: -6, a: "end", et: o.etB || b + " cm" }]), { x: x / 2, y: b - x / 2, et: o.etX || String(x), size: 11 }, ...(o.orta ? [{ x: a / 2, y: b / 2, et: o.orta }] : [])],
      [{ p: [x, 0], q: [x, b] }, { p: [a - x, 0], q: [a - x, b] }, { p: [0, x], q: [a, x] }, { p: [0, b - x], q: [a, b - x] }], { alt: o.alt });
  };
  // açınım: yüzler yan yana (genişlikler gs), yükseklik h; A sol alt, B sağ üst, yol köşegen
  const acinim = (f, gs, h, o = {}) => {
    let x = 0; const parca = gs.map((g) => { const p = { x, y: 0, w: g, h, cls: o.cls || "liq" }; x += g; return p; });
    const W = x, yz = [{ x: 0, y: 0, dx: -10, dy: 10, et: "A", cls: "b" }, { x: W, y: h, dx: 10, dy: -10, et: o.son || "B", cls: "b" }];
    if (o.genis) yz.push({ x: W / 2, y: 0, dy: 14, et: o.genis });
    if (o.yuks) yz.push({ x: W, y: h / 2, dx: 14, a: "start", et: o.yuks });
    if (o.yol) yz.push({ x: W / 2, y: h / 2, dx: -8, dy: -12, a: "end", et: o.yol });
    (o.parcaYazi || []).forEach((t, i) => yz.push({ x: parca[i].x + parca[i].w / 2, y: 0, dy: 14, et: t, size: 11 }));
    return duzlem(f, W, h, parca, yz, [{ p: [0, 0], q: [W, h], cls: "acc" }], { alt: o.alt, enAz: o.parcaYazi ? Math.min(...gs) : 0 });
  };
  // bahçe ve yollar
  const bahce = (f, W, H, parcalar, yazilar, o = {}) => duzlem(f, W, H, parcalar, yazilar, [], o);

  const KAR = { a: { min: 10, max: 30 }, b: { min: 8, max: 24 }, c: { min: 1, max: 4 } };

  const SEKIL = {
    "mat-10-acik-kutu": [
      (v, f) => karton(f, v),
      (v, f) => karton(f, v, { orta: f.et("taban", "base", "Boden") }),
      (v, f) => karton(f, v, { orta: f.et("kalan karton", "remaining card", "restlicher Karton") }),
      (v, f) => karton(f, v, { alt: f.et("taban çevresi = ?", "perimeter of the base = ?", "Umfang des Bodens = ?") }),
      (v, f) => karton(f, { a: v.p + 2 * v.c, b: v.q + 2 * v.c, c: v.c }, { etA: "?", etB: "?", orta: v.p + " cm × " + v.q + f.et(" cm taban", " cm base", " cm Boden") }),
    ],
    "mat-10-karinca-kutu": [
      (v, f) => acinim(f, [v.p, v.q], v.L, { parcaYazi: [v.p + " cm", v.q + " cm"], yuks: v.L + " cm", alt: f.et("iki yüzün açınımı", "net of two faces", "Netz zweier Flächen") }),
      (v, f) => acinim(f, [3 * v.r], v.h, { genis: f.et("yarım çevre", "half circumference", "halber Umfang"), yuks: v.h + " cm", alt: f.et("silindirin yarısının açınımı", "half of the curved surface, unrolled", "halbe Mantelfläche, abgewickelt") }),
      (v, f) => acinim(f, [v.a, v.b, v.a, v.b], v.h, { parcaYazi: [v.a + " cm", v.b + " cm", v.a + " cm", v.b + " cm"], yuks: v.h + " cm", son: "A′", alt: f.et("yan yüzlerin açınımı", "net of the side faces", "Netz der Seitenflächen") }),
      (v, f) => acinim(f, [v.p, v.q], v.L, { parcaYazi: [v.p + " cm", v.q + " cm"], yuks: "?", yol: v.d + " cm", alt: f.et("iki yüzün açınımı", "net of two faces", "Netz zweier Flächen") }),
      (v, f) => acinim(f, [6 * v.r], v.h, { cls: "liq3", genis: f.et("tam çevre", "full circumference", "ganzer Umfang"), yuks: v.h + " cm", son: "A′", alt: f.et("silindirin yan yüzünün açınımı", "curved surface, unrolled", "Mantelfläche, abgewickelt") }),
    ],
    "mat-9-yuruyus-yolu": [
      (v, f) => bahce(f, v.a + 2 * v.w, v.b + 2 * v.w, [{ x: 0, y: 0, w: v.a + 2 * v.w, h: v.b + 2 * v.w, cls: "liq2" }, { x: v.w, y: v.w, w: v.a, h: v.b, cls: "liq" }], [{ x: v.w + v.a / 2, y: v.w + v.b / 2, et: v.a + " m × " + v.b + " m" }, { x: v.w + v.a / 2, y: v.w / 2, et: v.w + " m", size: 11 }]),
      (v, f) => bahce(f, v.a, v.b, [{ x: 0, y: 0, w: v.a, h: v.b, cls: "liq" }, { x: (v.a - v.w) / 2, y: 0, w: v.w, h: v.b, cls: "liq2", cizgi: "thin" }, { x: 0, y: (v.b - v.w) / 2, w: v.a, h: v.w, cls: "liq2", cizgi: "thin" }], [{ x: v.a / 2, y: 0, dy: 14, et: v.a + " m" }, { x: 0, y: v.b / 2, dx: -6, a: "end", et: v.b + " m" }, { x: v.a / 2, y: v.b, dy: -10, et: v.w + " m" }]),
      (v, f) => bahce(f, v.a, v.b, [{ x: 0, y: 0, w: v.a, h: v.b, cls: "liq2" }, { x: v.w, y: v.w, w: v.a - 2 * v.w, h: v.b - 2 * v.w, cls: "liq" }], [{ x: v.a / 2, y: 0, dy: 14, et: v.a + " m" }, { x: 0, y: v.b / 2, dx: -6, a: "end", et: v.b + " m" }, { x: v.a / 2, y: v.b - v.w / 2, et: v.w + " m", size: 11 }]),
      (v, f) => bahce(f, v.a + 2 * v.w, v.b + 2 * v.w, [{ x: 0, y: 0, w: v.a + 2 * v.w, h: v.b + 2 * v.w, cls: "liq2", cizgi: "ln thick" }, { x: v.w, y: v.w, w: v.a, h: v.b, cls: "liq" }], [{ x: v.w + v.a / 2, y: v.w + v.b / 2, et: v.a + " m × " + v.b + " m" }, { x: v.w + v.a / 2, y: v.w / 2, et: v.w + " m", size: 11 }], { alt: f.et("dış kenara çit", "fence along the outer edge", "Zaun am äußeren Rand") }),
      (v, f) => bahce(f, v.a + 2 * v.w, v.a + 2 * v.w, [{ x: 0, y: 0, w: v.a + 2 * v.w, h: v.a + 2 * v.w, cls: "liq2" }, { x: v.w, y: v.w, w: v.a, h: v.a, cls: "liq3" }], [{ x: v.w + v.a / 2, y: v.w + v.a / 2, et: f.et("havuz ", "pool ", "Becken ") + v.a + " m" }, { x: v.w + v.a / 2, y: v.w / 2, et: "?", size: 11 }]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Açık kutu ----------
  add({
    id: "mat-10-acik-kutu", topic: "mat-cebir", grade: 10, level: 2,
    ...K({ ...KAR, x: "c * (a - 2 * c) * (b - 2 * c)", d1: "a * b * c", d2: "(a - 2 * c) * (b - 2 * c)", d3: "c * (a - c) * (b - c)", d4: "c * (a - 2 * c) * (b - 2 * c) + 2 * c" }, ["b < a", "b - 2 * c >= 4"],
      T("{a} cm × {b} cm boyutlarındaki dikdörtgen kartonun dört köşesinden kenarı {c} cm olan birer kare kesilip çıkarılıyor; kalan parça kesik çizgilerden katlanarak üstü açık bir kutu yapılıyor. Kutunun hacmi kaç cm³'tür?",
        "Squares of side {c} cm are cut from the four corners of a {a} cm × {b} cm card, and the rest is folded along the dashed lines into an open box. What is the volume of the box in cm³?",
        "Aus den vier Ecken eines {a} cm × {b} cm großen Kartons werden Quadrate mit {c} cm Seitenlänge ausgeschnitten; der Rest wird an den gestrichelten Linien zu einer offenen Schachtel gefaltet. Wie groß ist ihr Volumen in cm³?"),
      S(["Kutunun yüksekliği kesilen karenin kenarıdır: {c} cm.", "Taban: ({a} − 2 · {c}) × ({b} − 2 · {c}) = {=a-2*c} × {=b-2*c}.", "Hacim = {=a-2*c} · {=b-2*c} · {c} = {x} cm³."],
        ["The height of the box is the side of the cut square: {c} cm.", "Base: ({a} − 2 · {c}) × ({b} − 2 · {c}) = {=a-2*c} × {=b-2*c}.", "Volume = {=a-2*c} · {=b-2*c} · {c} = {x} cm³."],
        ["Die Höhe der Schachtel ist die Seite des ausgeschnittenen Quadrats: {c} cm.", "Boden: ({a} − 2 · {c}) × ({b} − 2 · {c}) = {=a-2*c} × {=b-2*c}.", "Volumen = {=a-2*c} · {=b-2*c} · {c} = {x} cm³."]), { unit: "cm³" }),
    // Kurgular: kutunun hacmi, taban alanı, kalan kartonun (kutunun) yüzey alanı, taban çevresi, tabandan karton boyutu
    scenarios: [
      {},
      K({ ...KAR, x: "(a - 2 * c) * (b - 2 * c)", d1: "(a - c) * (b - c)", d2: "a * b", d3: "a * b - 4 * c * c", d4: "(a - 2 * c) * (b - 2 * c) * c" }, ["b < a", "b - 2 * c >= 4", "c > 1"],
        T("{a} cm × {b} cm'lik kartonun köşelerinden kenarı {c} cm olan kareler kesilip üstü açık kutu yapılıyor. Kutunun taban alanı kaç cm²'dir?",
          "Squares of side {c} cm are cut from the corners of a {a} cm × {b} cm card to make an open box. What is the area of the base in cm²?",
          "Aus den Ecken eines {a} cm × {b} cm großen Kartons werden Quadrate mit {c} cm Seitenlänge ausgeschnitten, um eine offene Schachtel zu bauen. Wie groß ist die Bodenfläche in cm²?"),
        S(["Her kenardan iki köşe karesi düşer: taban kenarları {a} − {=2*c} ve {b} − {=2*c}.", "Taban {=a-2*c} cm × {=b-2*c} cm'dir.", "Taban alanı = {x} cm²."],
          ["Each side loses two corner squares: the base sides are {a} − {=2*c} and {b} − {=2*c}.", "The base is {=a-2*c} cm × {=b-2*c} cm.", "Base area = {x} cm²."],
          ["Jede Seite verliert zwei Eckquadrate: die Bodenseiten sind {a} − {=2*c} und {b} − {=2*c}.", "Der Boden ist {=a-2*c} cm × {=b-2*c} cm.", "Bodenfläche = {x} cm²."]), { unit: "cm²" }),
      K({ ...KAR, x: "a * b - 4 * c * c", d1: "a * b", d2: "a * b - 2 * c * c", d3: "(a - 2 * c) * (b - 2 * c)", d4: "a * b - 4 * c" }, ["b < a", "b - 2 * c >= 4", "c > 1"],
        T("{a} cm × {b} cm'lik kartonun köşelerinden kenarı {c} cm olan kareler kesilip kalan karton katlanarak üstü açık kutu yapılıyor. Kutunun (içi ya da dışı) yüzey alanı kaç cm²'dir?",
          "Squares of side {c} cm are cut from the corners of a {a} cm × {b} cm card and the rest is folded into an open box. What is the surface area of the box (one side of the card) in cm²?",
          "Aus den Ecken eines {a} cm × {b} cm großen Kartons werden Quadrate mit {c} cm Seitenlänge ausgeschnitten, der Rest wird zu einer offenen Schachtel gefaltet. Wie groß ist die Oberfläche der Schachtel (eine Kartonseite) in cm²?"),
        S(["Katlamak alanı değiştirmez; kutunun yüzeyi kalan kartondur.", "Kalan = {a} · {b} − 4 · {c}² = {=a*b} − {=4*c*c}.", "Yüzey alanı = {x} cm²."],
          ["Folding does not change area; the box's surface is the card that is left.", "Left = {a} · {b} − 4 · {c}² = {=a*b} − {=4*c*c}.", "Surface area = {x} cm²."],
          ["Falten ändert die Fläche nicht; die Oberfläche ist der übrige Karton.", "Rest = {a} · {b} − 4 · {c}² = {=a*b} − {=4*c*c}.", "Oberfläche = {x} cm²."]), { unit: "cm²" }),
      K({ ...KAR, x: "2 * (a + b) - 8 * c", d1: "2 * (a + b)", d2: "2 * (a + b) - 4 * c", d3: "a + b - 4 * c", d4: "2 * (a + b) - 8 * c + 4" }, ["b < a", "b - 2 * c >= 4"],
        T("{a} cm × {b} cm'lik kartonun köşelerinden kenarı {c} cm olan kareler kesilerek üstü açık kutu yapılıyor. Kutunun tabanının çevresi kaç cm'dir?",
          "Squares of side {c} cm are cut from the corners of a {a} cm × {b} cm card to make an open box. What is the perimeter of the base in cm?",
          "Aus den Ecken eines {a} cm × {b} cm großen Kartons werden Quadrate mit {c} cm Seitenlänge ausgeschnitten, um eine offene Schachtel zu bauen. Wie groß ist der Umfang des Bodens in cm?"),
        S(["Taban kenarları {=a-2*c} cm ve {=b-2*c} cm.", "Çevre = 2 · ({=a-2*c} + {=b-2*c}).", "Çevre = {x} cm."],
          ["The base sides are {=a-2*c} cm and {=b-2*c} cm.", "Perimeter = 2 · ({=a-2*c} + {=b-2*c}).", "Perimeter = {x} cm."],
          ["Die Bodenseiten sind {=a-2*c} cm und {=b-2*c} cm.", "Umfang = 2 · ({=a-2*c} + {=b-2*c}).", "Umfang = {x} cm."]), { unit: "cm" }),
      K({ p: { min: 4, max: 12 }, q: { min: 3, max: 10 }, c: { min: 2, max: 5 }, x: "(p + 2 * c) * (q + 2 * c)", d1: "p * q", d2: "(p + c) * (q + c)", d3: "p * q + 4 * c * c", d4: "(p + 2 * c) * (q + 2 * c) - 4 * c * c" }, ["q < p"],
        T("Köşelerinden kenarı {c} cm olan kareler kesilen dikdörtgen bir kartondan, tabanı {p} cm × {q} cm olan üstü açık bir kutu yapılmıştır. Kesimden önce kartonun alanı kaç cm² idi?",
          "An open box with a {p} cm × {q} cm base was made from a rectangular card by cutting squares of side {c} cm from its corners. What was the area of the card before cutting, in cm²?",
          "Aus einem rechteckigen Karton, aus dessen Ecken Quadrate mit {c} cm Seitenlänge geschnitten wurden, entstand eine offene Schachtel mit {p} cm × {q} cm Boden. Wie groß war der Karton vor dem Schneiden in cm²?"),
        S(["Kartonun her kenarı, taban kenarına iki kat kare kenarı eklenerek bulunur.", "Karton: ({p} + {=2*c}) × ({q} + {=2*c}) = {=p+2*c} × {=q+2*c}.", "Alan = {x} cm²."],
          ["Each side of the card is the base side plus two square sides.", "Card: ({p} + {=2*c}) × ({q} + {=2*c}) = {=p+2*c} × {=q+2*c}.", "Area = {x} cm²."],
          ["Jede Kartonseite ist die Bodenseite plus zwei Quadratseiten.", "Karton: ({p} + {=2*c}) × ({q} + {=2*c}) = {=p+2*c} × {=q+2*c}.", "Fläche = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 2) Karınca ve en kısa yol ----------
  const UC = { i: { min: 1, max: 6 }, L: "pick(i, 8, 12, 12, 15, 16, 24)", p: "pick(i, 2, 4, 3, 3, 5, 3)", q: "pick(i, 4, 5, 6, 5, 7, 7)", d: "pick(i, 10, 15, 15, 17, 20, 26)" };
  add({
    id: "mat-10-karinca-kutu", topic: "mat-kati", grade: 10, level: 3,
    ...K({ ...UC, x: "d", d1: "L + p + q", d2: "d + 1", d3: "L + q", d4: "d - 1" }, [],
      T("Boyutları {p} cm, {q} cm ve {L} cm olan dikdörtgenler prizması biçimindeki kutunun bir köşesindeki A noktasından, cismin en uzak köşesindeki B noktasına bir karınca kutunun yüzeyi üzerinden gidiyor. Karıncanın gidebileceği en kısa yol kaç cm'dir? (Şekilde en kısa yolun geçtiği iki yüzün açınımı verilmiştir.)",
        "An ant walks on the surface of a box measuring {p} cm, {q} cm and {L} cm from corner A to the farthest corner B. What is the length of its shortest path in cm? (The figure shows the net of the two faces the shortest path crosses.)",
        "Eine Ameise läuft auf der Oberfläche eines Quaders mit {p} cm, {q} cm und {L} cm von der Ecke A zur am weitesten entfernten Ecke B. Wie lang ist ihr kürzester Weg in cm? (Das Bild zeigt das Netz der zwei Flächen, über die der kürzeste Weg führt.)"),
      S(["İki yüz açılınca yol, kenarları {=p+q} cm ve {L} cm olan dikdörtgenin köşegeni olur.", "Uzunluk = √({=p+q}² + {L}²) = √({=(p+q)*(p+q)} + {=L*L}) = √{=d*d}.", "En kısa yol = {x} cm."],
        ["Unfolding the two faces makes the path the diagonal of a {=p+q} cm × {L} cm rectangle.", "Length = √({=p+q}² + {L}²) = √({=(p+q)*(p+q)} + {=L*L}) = √{=d*d}.", "Shortest path = {x} cm."],
        ["Klappt man die zwei Flächen auf, ist der Weg die Diagonale eines {=p+q} cm × {L} cm großen Rechtecks.", "Länge = √({=p+q}² + {L}²) = √({=(p+q)*(p+q)} + {=L*L}) = √{=d*d}.", "Kürzester Weg = {x} cm."]), { unit: "cm" }),
    // Kurgular: kutuda en kısa yol, silindirde karşı noktaya, kutunun çevresini bir tur dolanma, yoldan yükseklik, silindiri bir tur dolanma
    scenarios: [
      {},
      K({ i: { min: 1, max: 5 }, r: "pick(i, 4, 2, 5, 3, 8)", h: "pick(i, 5, 8, 8, 12, 7)", x: "pick(i, 13, 10, 17, 15, 25)", d1: "3 * r + h", d2: "6 * r", d3: "2 * r + h", d4: "x + 2" }, ["d4 != d1"],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindirin alt tabanının çevresindeki A noktasındaki bir karınca, silindirin yan yüzeyi üzerinden üst tabanın çevresinde A'nın tam karşısındaki B noktasına gidiyor. En kısa yol kaç cm'dir? (π = 3 alınız.)",
          "An ant at point A on the bottom rim of a cylinder (radius {r} cm, height {h} cm) walks on the curved surface to point B on the top rim, directly opposite A. How long is the shortest path in cm? (π = 3)",
          "Eine Ameise im Punkt A am unteren Rand eines Zylinders (Radius {r} cm, Höhe {h} cm) läuft auf der Mantelfläche zum Punkt B am oberen Rand, genau gegenüber von A. Wie lang ist der kürzeste Weg in cm? (π = 3)"),
        S(["Yan yüzeyin yarısı açılınca genişliği yarım çevre olan bir dikdörtgen olur: π · {r} = {=3*r} cm.", "Yol bu dikdörtgenin köşegenidir: √({=3*r}² + {h}²) = √{=x*x}.", "En kısa yol = {x} cm."],
          ["Half of the curved surface unrolls into a rectangle as wide as half the circumference: π · {r} = {=3*r} cm.", "The path is its diagonal: √({=3*r}² + {h}²) = √{=x*x}.", "Shortest path = {x} cm."],
          ["Die halbe Mantelfläche wird ein Rechteck mit dem halben Umfang als Breite: π · {r} = {=3*r} cm.", "Der Weg ist seine Diagonale: √({=3*r}² + {h}²) = √{=x*x}.", "Kürzester Weg = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 5 }, a: "pick(i, 1, 2, 3, 4, 5)", b: "pick(i, 3, 4, 9, 6, 7)", h: "pick(i, 6, 9, 7, 15, 10)", x: "pick(i, 10, 15, 25, 25, 26)", d1: "2 * (a + b) + h", d2: "x + 2", d3: "a + b + h", d4: "x - 1" }, [],
        T("Taban boyutları {a} cm ve {b} cm, yüksekliği {h} cm olan dikdörtgenler prizması biçimindeki kutunun alt köşesindeki A noktasından çıkan bir karınca, dört yan yüzü birer kez geçerek kutuyu bir tur dolanıyor ve A'nın tam üstündeki üst köşeye (A′) varıyor. Karıncanın en kısa yolu kaç cm'dir?",
          "An ant leaves corner A at the bottom of a box with base {a} cm × {b} cm and height {h} cm, goes once around the box crossing each of the four side faces, and arrives at the top corner A′ right above A. How long is its shortest path in cm?",
          "Eine Ameise startet an der unteren Ecke A eines Quaders mit Grundfläche {a} cm × {b} cm und Höhe {h} cm, läuft einmal um den Quader über alle vier Seitenflächen und kommt an der oberen Ecke A′ direkt über A an. Wie lang ist ihr kürzester Weg in cm?"),
        S(["Dört yan yüz açılınca genişliği taban çevresi olan bir dikdörtgen olur: 2 · ({a} + {b}) = {=2*(a+b)} cm.", "Yol bu dikdörtgenin köşegenidir: √({=2*(a+b)}² + {h}²) = √{=x*x}.", "En kısa yol = {x} cm."],
          ["The four side faces unfold into a rectangle as wide as the base perimeter: 2 · ({a} + {b}) = {=2*(a+b)} cm.", "The path is its diagonal: √({=2*(a+b)}² + {h}²) = √{=x*x}.", "Shortest path = {x} cm."],
          ["Die vier Seitenflächen ergeben ein Rechteck mit dem Grundumfang als Breite: 2 · ({a} + {b}) = {=2*(a+b)} cm.", "Der Weg ist seine Diagonale: √({=2*(a+b)}² + {h}²) = √{=x*x}.", "Kürzester Weg = {x} cm."]), { unit: "cm" }),
      K({ ...UC, x: "L", d1: "d - p - q", d2: "L + p", d3: "d - p", d4: "L - 2" }, ["d1 != x"],
        T("Bir kutunun iki komşu yüzünün açınımı şekilde verilmiştir. Bu yüzlerin alt kenarları {p} cm ve {q} cm'dir. Karıncanın A'dan B'ye açınım üzerinden giden en kısa yolu {d} cm olduğuna göre kutunun yüksekliği kaç cm'dir?",
          "The figure shows the net of two neighbouring faces of a box; their bottom edges are {p} cm and {q} cm. The ant's shortest path from A to B across the net is {d} cm. How tall is the box in cm?",
          "Das Bild zeigt das Netz zweier benachbarter Flächen eines Quaders; ihre unteren Kanten sind {p} cm und {q} cm. Der kürzeste Weg der Ameise von A nach B über das Netz ist {d} cm. Wie hoch ist der Quader in cm?"),
        S(["Açınımda yol, kenarları {=p+q} cm ve yükseklik olan dikdörtgenin köşegenidir.", "Yükseklik² = {d}² − {=p+q}² = {=d*d} − {=(p+q)*(p+q)} = {=L*L}.", "Yükseklik = {x} cm."],
          ["On the net the path is the diagonal of a rectangle with sides {=p+q} cm and the height.", "Height² = {d}² − {=p+q}² = {=d*d} − {=(p+q)*(p+q)} = {=L*L}.", "Height = {x} cm."],
          ["Im Netz ist der Weg die Diagonale eines Rechtecks mit den Seiten {=p+q} cm und der Höhe.", "Höhe² = {d}² − {=p+q}² = {=d*d} − {=(p+q)*(p+q)} = {=L*L}.", "Höhe = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 5 }, r: "pick(i, 1, 2, 2, 4, 4)", h: "pick(i, 8, 5, 9, 7, 10)", x: "pick(i, 10, 13, 15, 25, 26)", d1: "6 * r + h", d2: "3 * r + h", d3: "x + 3", d4: "x - 2" }, [],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindirin alt kenarındaki A noktasından çıkan bir karınca, yan yüzey üzerinde silindiri tam bir tur dolanarak A'nın tam üstündeki A′ noktasına varıyor. En kısa yol kaç cm'dir? (π = 3 alınız.)",
          "An ant starts at A on the bottom rim of a cylinder (radius {r} cm, height {h} cm), goes once all the way around on the curved surface and reaches A′ right above A. How long is the shortest path in cm? (π = 3)",
          "Eine Ameise startet bei A am unteren Rand eines Zylinders (Radius {r} cm, Höhe {h} cm), läuft auf der Mantelfläche genau einmal herum und kommt bei A′ direkt über A an. Wie lang ist der kürzeste Weg in cm? (π = 3)"),
        S(["Yan yüzey açılınca genişliği tam çevre olan bir dikdörtgen olur: 2 · π · {r} = {=6*r} cm.", "Yol köşegendir: √({=6*r}² + {h}²) = √{=x*x}.", "En kısa yol = {x} cm."],
          ["The curved surface unrolls into a rectangle as wide as the circumference: 2 · π · {r} = {=6*r} cm.", "The path is the diagonal: √({=6*r}² + {h}²) = √{=x*x}.", "Shortest path = {x} cm."],
          ["Die Mantelfläche wird ein Rechteck mit dem Umfang als Breite: 2 · π · {r} = {=6*r} cm.", "Der Weg ist die Diagonale: √({=6*r}² + {h}²) = √{=x*x}.", "Kürzester Weg = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 3) Yürüme yolu ----------
  const BH = { a: { min: 6, max: 20 }, b: { min: 4, max: 14 }, w: { min: 1, max: 3 } };
  add({
    id: "mat-9-yuruyus-yolu", topic: "mat-geometri", grade: 9, level: 2,
    ...K({ ...BH, x: "(a + 2 * w) * (b + 2 * w) - a * b", d1: "2 * w * (a + b)", d2: "(a + w) * (b + w) - a * b", d3: "(a + 2 * w) * (b + 2 * w)", d4: "4 * w * w" }, ["b < a"],
      T("{a} m × {b} m'lik dikdörtgen bir çim alanın çevresine, şekildeki gibi her yerde {w} m genişliğinde bir yürüme yolu yapılıyor. Yolun alanı kaç m²'dir?",
        "A walkway {w} m wide everywhere is built around a {a} m × {b} m rectangular lawn, as shown. What is the area of the walkway in m²?",
        "Um eine {a} m × {b} m große rechteckige Rasenfläche wird wie abgebildet ein überall {w} m breiter Weg angelegt. Wie groß ist die Fläche des Weges in m²?"),
      S(["Yolla birlikte dış dikdörtgen: ({a} + {=2*w}) × ({b} + {=2*w}) = {=a+2*w} × {=b+2*w} = {=(a+2*w)*(b+2*w)} m².", "Çim alan: {a} · {b} = {=a*b} m².", "Yol = {=(a+2*w)*(b+2*w)} − {=a*b} = {x} m²."],
        ["Outer rectangle with the path: ({a} + {=2*w}) × ({b} + {=2*w}) = {=a+2*w} × {=b+2*w} = {=(a+2*w)*(b+2*w)} m².", "Lawn: {a} · {b} = {=a*b} m².", "Path = {=(a+2*w)*(b+2*w)} − {=a*b} = {x} m²."],
        ["Äußeres Rechteck mit Weg: ({a} + {=2*w}) × ({b} + {=2*w}) = {=a+2*w} × {=b+2*w} = {=(a+2*w)*(b+2*w)} m².", "Rasen: {a} · {b} = {=a*b} m².", "Weg = {=(a+2*w)*(b+2*w)} − {=a*b} = {x} m²."]), { unit: "m²" }),
    // Kurgular: çevredeki yolun alanı, artı biçimli yollardan kalan çim, içteki kenar yolu, dış çit uzunluğu, alandan yol genişliği
    scenarios: [
      {},
      K({ a: { min: 8, max: 20 }, b: { min: 6, max: 14 }, w: { min: 1, max: 3 }, x: "(a - w) * (b - w)", d1: "a * b - w * (a + b)", d2: "(a - 2 * w) * (b - 2 * w)", d3: "w * (a + b) - w * w", d4: "a * b - w * w" }, ["b < a"],
        T("{a} m × {b} m'lik dikdörtgen bahçenin ortasından, kenarlara paralel iki yol geçiyor; her yol {w} m genişliğindedir ve yollar şekildeki gibi kesişiyor. Yollardan geriye kalan çimli kısmın alanı kaç m²'dir?",
          "Two paths, each {w} m wide and parallel to the sides, cross through the middle of a {a} m × {b} m rectangular garden as shown. What area of lawn is left in m²?",
          "Durch die Mitte eines {a} m × {b} m großen rechteckigen Gartens führen zwei Wege parallel zu den Seiten, je {w} m breit, die sich wie abgebildet kreuzen. Wie viel Rasenfläche bleibt in m²?"),
        S(["Yolları kenarlara kaydırırsak kalan çim yine aynı alanda bir dikdörtgen olur.", "Kalan dikdörtgenin kenarları: {a} − {w} = {=a-w} ve {b} − {w} = {=b-w}.", "Çim = {=a-w} · {=b-w} = {x} m²."],
          ["Sliding the paths to the edges leaves the lawn as one rectangle of the same area.", "Its sides: {a} − {w} = {=a-w} and {b} − {w} = {=b-w}.", "Lawn = {=a-w} · {=b-w} = {x} m²."],
          ["Schiebt man die Wege an den Rand, bleibt der Rasen ein Rechteck gleicher Fläche.", "Seine Seiten: {a} − {w} = {=a-w} und {b} − {w} = {=b-w}.", "Rasen = {=a-w} · {=b-w} = {x} m²."]), { unit: "m²" }),
      K({ a: { min: 10, max: 22 }, b: { min: 8, max: 16 }, w: { min: 1, max: 3 }, x: "a * b - (a - 2 * w) * (b - 2 * w)", d1: "2 * w * (a + b)", d2: "a * b - (a - w) * (b - w)", d3: "(a - 2 * w) * (b - 2 * w)", d4: "4 * w * w" }, ["b < a"],
        T("{a} m × {b} m'lik dikdörtgen bir avlunun içinde, duvarlar boyunca her yerde {w} m genişliğinde taş döşeli bir yol vardır (şekil). Taş yolun alanı kaç m²'dir?",
          "Inside a {a} m × {b} m rectangular courtyard a paved path {w} m wide runs along all the walls (figure). What is the area of the paved path in m²?",
          "In einem {a} m × {b} m großen rechteckigen Hof verläuft entlang aller Mauern ein {w} m breiter gepflasterter Weg (Bild). Wie groß ist die gepflasterte Fläche in m²?"),
        S(["Ortadaki taşsız bölge: ({a} − {=2*w}) × ({b} − {=2*w}) = {=a-2*w} × {=b-2*w} = {=(a-2*w)*(b-2*w)} m².", "Avlunun tamamı: {=a*b} m².", "Taş yol = {=a*b} − {=(a-2*w)*(b-2*w)} = {x} m²."],
          ["Unpaved middle: ({a} − {=2*w}) × ({b} − {=2*w}) = {=a-2*w} × {=b-2*w} = {=(a-2*w)*(b-2*w)} m².", "Whole courtyard: {=a*b} m².", "Paved path = {=a*b} − {=(a-2*w)*(b-2*w)} = {x} m²."],
          ["Ungepflasterte Mitte: ({a} − {=2*w}) × ({b} − {=2*w}) = {=a-2*w} × {=b-2*w} = {=(a-2*w)*(b-2*w)} m².", "Ganzer Hof: {=a*b} m².", "Gepflasterter Weg = {=a*b} − {=(a-2*w)*(b-2*w)} = {x} m²."]), { unit: "m²" }),
      K({ ...BH, x: "2 * (a + b) + 8 * w", d1: "2 * (a + b)", d2: "2 * (a + b) + 4 * w", d3: "(a + 2 * w) * (b + 2 * w)", d4: "a + b + 4 * w" }, ["b < a"],
        T("{a} m × {b} m'lik çim alanın çevresinde {w} m genişliğinde bir yürüme yolu vardır. Yolun dış kenarı boyunca çit çekilecektir. Kaç metre çit gerekir?",
          "Around a {a} m × {b} m lawn runs a walkway {w} m wide. A fence is put along the outer edge of the walkway. How many metres of fence are needed?",
          "Um eine {a} m × {b} m große Rasenfläche führt ein {w} m breiter Weg. Entlang seines äußeren Rands wird ein Zaun gezogen. Wie viele Meter Zaun braucht man?"),
        S(["Dış dikdörtgenin kenarları: {a} + {=2*w} = {=a+2*w} ve {b} + {=2*w} = {=b+2*w}.", "Çevre = 2 · ({=a+2*w} + {=b+2*w}).", "Çit = {x} m."],
          ["Sides of the outer rectangle: {a} + {=2*w} = {=a+2*w} and {b} + {=2*w} = {=b+2*w}.", "Perimeter = 2 · ({=a+2*w} + {=b+2*w}).", "Fence = {x} m."],
          ["Seiten des äußeren Rechtecks: {a} + {=2*w} = {=a+2*w} und {b} + {=2*w} = {=b+2*w}.", "Umfang = 2 · ({=a+2*w} + {=b+2*w}).", "Zaun = {x} m."]), { unit: "m" }),
      K({ a: { min: 4, max: 12 }, w: { min: 1, max: 4 }, A: "4 * w * (a + w)", x: "w", d1: "w + 1", d2: "2 * w", d3: "A / (4 * a)", d4: "w + 2" }, [],
        T("Kenarı {a} m olan kare bir havuzun çevresine, her yerde aynı genişlikte bir yol yapılıyor. Yolun alanı {A} m² olduğuna göre yolun genişliği kaç metredir?",
          "A path of the same width everywhere is built around a square pool of side {a} m. The path's area is {A} m². How wide is the path in metres?",
          "Um ein quadratisches Becken mit {a} m Seitenlänge wird ein überall gleich breiter Weg angelegt. Seine Fläche beträgt {A} m². Wie breit ist der Weg in Metern?"),
        S(["Genişlik w olsun: dış kare ({a} + 2w) kenarlıdır.", "Yol = ({a} + 2w)² − {a}² = 4w({a} + w) = {A}.", "Denenince w = {x} bu eşitliği sağlar: 4 · {x} · {=a+w} = {A}."],
          ["Let the width be w: the outer square has side {a} + 2w.", "Path = ({a} + 2w)² − {a}² = 4w({a} + w) = {A}.", "Trying values, w = {x} works: 4 · {x} · {=a+w} = {A}."],
          ["Sei die Breite w: das äußere Quadrat hat die Seite {a} + 2w.", "Weg = ({a} + 2w)² − {a}² = 4w({a} + w) = {A}.", "Durch Probieren passt w = {x}: 4 · {x} · {=a+w} = {A}."]), { unit: "m" }),
    ],
  });
})();
