// MATEMATİK · 12. sınıf (Maarif MAT.12 Katı cisimler): cisimlerin açınımları ve bir kaptan diğerine sıvı aktarma (şekilli) (#249).
// Kalıplar TYT'de (grade 9) ve Maarif 12. sınıfta (_mufredat-matematik.js: 12) çıkar. π gereken yerde π = 3 alınır.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-kati.js açınımı birim karelere/şeritlere bölüp sayarak,
// hacimleri ince dilimlerin toplamı olarak alıp aktarılan sıvının yüksekliğini tarayarak yeniden hesaplar.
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
  const cm = (f, x) => f.n(x) + " cm";
  const tt = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları ----------
  // kareler: [[i, j], …] birim kareler (sol alt köşe), dolgu "liq"
  const kareler = (f, liste, o = {}) => {
    const N = {}, dolgu = [], ken = [];
    liste.forEach(([i, j], n) => {
      const ad = (u, v) => { const k = "_" + (i + u) + "_" + (j + v); N[k] = [(i + u) * (o.sx || 1), (j + v) * (o.sy || 1)]; return k; };
      const a = ad(0, 0), b = ad(1, 0), c = ad(1, 1), d = ad(0, 1);
      dolgu.push({ p: [a, b, c, d], cls: n === o.vurgu ? "liq2" : "liq" });
      ken.push([a, b], [b, c], [c, d], [d, a]);
    });
    return f.geoSahne({ noktalar: N, dolgu, kenarlar: ken, yazi: o.yazi || [], w: o.w || 300, h: o.h || 220 });
  };
  const HACI = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
  const prizmaAcilim = (f, v) => {
    // şerit: a, b, a, b genişlikli dört dikdörtgen (yükseklik c); üstte ve altta a × b
    const A = 1.6, B = 1, C = 1.2, N = {}, dolgu = [], ken = [];
    const dik = (ad, x, y, w, h) => { const k = [ad + 1, ad + 2, ad + 3, ad + 4]; N[k[0]] = [x, y]; N[k[1]] = [x + w, y]; N[k[2]] = [x + w, y + h]; N[k[3]] = [x, y + h]; dolgu.push({ p: k, cls: "liq" }); ken.push([k[0], k[1]], [k[1], k[2]], [k[2], k[3]], [k[3], k[0]]); };
    dik("_a", 0, 0, A, C); dik("_b", A, 0, B, C); dik("_c", A + B, 0, A, C); dik("_d", 2 * A + B, 0, B, C); dik("_e", 0, C, A, B); dik("_f", 0, -B, A, B);
    return f.geoSahne({ noktalar: N, dolgu, kenarlar: ken, yazi: [{ p: [A / 2, -0.12 * B - B - 0.25], et: cm(f, v.a) }, { p: [A + B / 2, C + 0.25], et: cm(f, v.b) }, { p: [2 * A + 2 * B + 0.45, C / 2], et: cm(f, v.c) }], w: 320, h: 220 });
  };
  const silindirAcilim = (f, v) => f.geoSahne({ noktalar: { _1: [0, 0], _2: [3.6, 0], _3: [3.6, 1.6], _4: [0, 1.6], _m1: [1.8, 2.2], _m2: [1.8, -0.6] },
    dolgu: [{ p: ["_1", "_2", "_3", "_4"], cls: "liq" }], kenarlar: [["_1", "_2"], ["_2", "_3"], ["_3", "_4"], ["_4", "_1"]], cemberler: [{ m: "_m1", r: 0.6 }, { m: "_m2", r: 0.6 }],
    yazi: [{ p: [1.8, 0.8], et: "?" }, { p: [4.2, 0.8], et: cm(f, v.h) }, { p: [3.3, 2.2], et: "r = " + cm(f, v.r) }], w: 300, h: 230 });
  const koniAcilim = (f, v) => {
    const t = 360 / v.k, N = { O: [0, 0], _A: [1, 0], _B: [Math.cos((t * Math.PI) / 180), Math.sin((t * Math.PI) / 180)], _m: [1 + 0.95 / v.k + 0.1, -0.05] };
    N._m = [Math.cos((t * Math.PI) / 360) * (1 + 1 / v.k + 0.04), Math.sin((t * Math.PI) / 360) * (1 + 1 / v.k + 0.04)];
    return f.geoSahne({ noktalar: N, kenarlar: [["O", "_A"], ["O", "_B"]], yaylar: [{ m: "O", r: 1, a1: 0, a2: t }], cemberler: [{ m: "_m", r: 1 / v.k }], acilar: [{ k: ["_A", "O", "_B"], et: "?" }],
      yazi: [{ p: [0.5, -0.14], et: cm(f, v.l) }], w: 280, h: 230 });
  };
  const piramitAcilim = (f, v) => f.geoSahne({ noktalar: { _1: [0, 0], _2: [1, 0], _3: [1, 1], _4: [0, 1], _t1: [0.5, -0.9], _t2: [1.9, 0.5], _t3: [0.5, 1.9], _t4: [-0.9, 0.5], _h0: [0.5, 0] },
    dolgu: [{ p: ["_1", "_2", "_3", "_4"], cls: "liq2" }, { p: ["_1", "_2", "_t1"], cls: "liq" }, { p: ["_2", "_3", "_t2"], cls: "liq" }, { p: ["_3", "_4", "_t3"], cls: "liq" }, { p: ["_4", "_1", "_t4"], cls: "liq" }],
    kenarlar: [["_1", "_2"], ["_2", "_3"], ["_3", "_4"], ["_4", "_1"], ["_1", "_t1"], ["_t1", "_2"], ["_2", "_t2"], ["_t2", "_3"], ["_3", "_t3"], ["_t3", "_4"], ["_4", "_t4"], ["_t4", "_1"], { s: ["_h0", "_t1"], kesik: true }],
    yazi: [{ p: [0.5, 0.5], et: cm(f, v.a) }, { p: [1.05, -0.55], et: cm(f, v.s) }], w: 260, h: 230 });

  const SEKIL = {
    "mat-12-kati-acilim": [
      (v, f) => kareler(f, HACI, { yazi: [{ p: [2.5, -0.6], et: tt(f, "Toplam alan: ", "Total area: ", "Gesamtfläche: ") + f.n(6 * v.a * v.a) + " cm²" }] }),
      (v, f) => prizmaAcilim(f, v),
      (v, f) => silindirAcilim(f, v),
      (v, f) => koniAcilim(f, v),
      (v, f) => piramitAcilim(f, v),
    ],
    "mat-12-sivi-aktarma": [
      (v, f) => f.katiSekli({ tur: "silindir", r: 1, h: 1.6, etR: "r = " + cm(f, v.r), etH: cm(f, v.h1), alt: tt(f, "→ taban " + v.a + " × " + v.b + " cm prizma", "→ prism with base " + v.a + " × " + v.b + " cm", "→ Prisma mit Grundfläche " + v.a + " × " + v.b + " cm") }),
      (v, f) => f.katiSekli({ tur: "prizma", a: 1, b: 0.9, c: 1.1, etA: cm(f, v.a), etB: cm(f, v.b), etC: cm(f, v.h1), alt: tt(f, "→ r = " + v.r + " cm silindir", "→ cylinder r = " + v.r + " cm", "→ Zylinder r = " + v.r + " cm") }),
      (v, f) => f.katiSekli({ tur: "kup", etA: cm(f, v.a), alt: tt(f, "→ taban " + v.b + " × " + v.c + " cm prizma", "→ prism with base " + v.b + " × " + v.c + " cm", "→ Prisma mit Grundfläche " + v.b + " × " + v.c + " cm") }),
      (v, f) => f.katiSekli({ tur: "silindir", r: 1, h: 1.8, etR: "r = " + cm(f, v.r), alt: tt(f, v.n + " bilye, R = " + v.R + " cm", v.n + " marbles, R = " + v.R + " cm", v.n + " Kugeln, R = " + v.R + " cm") }),
      (v, f) => f.katiSekli({ tur: "silindir", r: 1, h: 1.8, etR: "r = " + cm(f, v.r), icKoni: true, etH: cm(f, v.h) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-kati", grade: 9, ...t }));

  // ---------- 1) Açınımlar ----------
  add({
    id: "mat-12-kati-acilim", level: 1,
    ...K({ a: { min: 2, max: 9 }, x: "a", d1: "a * a", d2: "6 * a", d3: "a + 1", d4: "2 * a" },
      ["a != 2"],
      T("Şekilde bir küpün açınımı verilmiştir. Açınımın toplam alanı {=6*a*a} cm² olduğuna göre küpün bir ayrıtı kaç cm'dir?",
        "The figure shows the net of a cube. The total area of the net is {=6*a*a} cm². How many cm is one edge of the cube?",
        "Die Abbildung zeigt das Netz eines Würfels. Das Netz hat den Flächeninhalt {=6*a*a} cm². Wie viele cm misst eine Kante des Würfels?"),
      S(["Açınım altı eş kareden oluşur: bir karenin alanı {=6*a*a} / 6 = {=a*a} cm².", "Ayrıt = √{=a*a} = {x} cm."],
        ["The net consists of six equal squares: one square has area {=6*a*a} / 6 = {=a*a} cm².", "Edge = √{=a*a} = {x} cm."],
        ["Das Netz besteht aus sechs gleichen Quadraten: ein Quadrat hat {=6*a*a} / 6 = {=a*a} cm².", "Kante = √{=a*a} = {x} cm."])),
    // Kurgular: küp açınımından ayrıt, prizma açınımının alanı, silindir açınımında dikdörtgenin uzun kenarı, koni açınımında merkez açı, piramit açınımının alanı
    scenarios: [
      {},
      K({ a: { min: 3, max: 10 }, b: { min: 2, max: 8 }, c: { min: 2, max: 9 }, x: "2 * (a * b + a * c + b * c)", d1: "a * b * c", d2: "a * b + a * c + b * c", d3: "2 * (a + b) * c", d4: "2 * (a * b + a * c + b * c) + a * b" },
        ["a != b", "b != c", "a != c"],
        T("Şekilde ayrıtları {a} cm, {b} cm ve {c} cm olan dikdörtgenler prizmasının açınımı verilmiştir. Bu açınımı kesmek için kaç cm² karton gerekir?",
          "The figure shows the net of a rectangular box with edges {a} cm, {b} cm and {c} cm. How many cm² of card are needed to cut out this net?",
          "Die Abbildung zeigt das Netz eines Quaders mit den Kanten {a} cm, {b} cm und {c} cm. Wie viele cm² Karton braucht man für dieses Netz?"),
        S(["Açınımda üç farklı dikdörtgenden ikişer tane vardır: {a} × {b}, {a} × {c}, {b} × {c}.", "Alan = 2 · ({=a*b} + {=a*c} + {=b*c}) = {x} cm²."],
          ["The net has two of each of three rectangles: {a} × {b}, {a} × {c}, {b} × {c}.", "Area = 2 · ({=a*b} + {=a*c} + {=b*c}) = {x} cm²."],
          ["Das Netz enthält je zwei von drei Rechtecken: {a} × {b}, {a} × {c}, {b} × {c}.", "Fläche = 2 · ({=a*b} + {=a*c} + {=b*c}) = {x} cm²."])),
      K({ r: { min: 2, max: 9 }, h: { min: 4, max: 20 }, x: "6 * r", d1: "3 * r", d2: "2 * r", d3: "6 * r * h", d4: "3 * r * r" },
        ["h != 6 * r", "d3 != d4"],
        T("Şekilde taban yarıçapı {r} cm, yüksekliği {h} cm olan bir dik silindirin açınımı verilmiştir. Açınımdaki dikdörtgenin soru işaretiyle gösterilen uzun kenarı kaç cm'dir? (π = 3)",
          "The figure shows the net of a right cylinder with base radius {r} cm and height {h} cm. How many cm is the side of the rectangle marked with a question mark? (π = 3)",
          "Die Abbildung zeigt das Netz eines geraden Zylinders mit Radius {r} cm und Höhe {h} cm. Wie viele cm misst die mit Fragezeichen markierte Seite des Rechtecks? (π = 3)"),
        S(["Dikdörtgenin bu kenarı taban çemberinin etrafına sarılır, yani çemberin çevresidir.", "2πr = 2 · 3 · {r} = {x} cm."],
          ["This side of the rectangle wraps around the base circle, so it equals the circumference.", "2πr = 2 · 3 · {r} = {x} cm."],
          ["Diese Rechteckseite wird um den Grundkreis gewickelt, ist also sein Umfang.", "2πr = 2 · 3 · {r} = {x} cm."])),
      K({ r: { min: 2, max: 6 }, k: { values: [2, 3, 4, 5, 6] }, l: "r * k", x: "360 / k", d1: "180 / k", d2: "360 / r", d3: "360 - 360 / k", d4: "90 / k" },
        ["d2 != x", "d3 != 180"],
        T("Şekilde bir dik koninin açınımı verilmiştir. Koninin taban yarıçapı {r} cm, ana doğrusu {l} cm olduğuna göre açınımdaki daire diliminin merkez açısı kaç derecedir?",
          "The figure shows the net of a right cone. Its base radius is {r} cm and its slant height is {l} cm. What is the central angle of the sector in the net, in degrees?",
          "Die Abbildung zeigt das Netz eines geraden Kegels mit Grundkreisradius {r} cm und Mantellinie {l} cm. Wie viel Grad misst der Mittelpunktswinkel des Kreisausschnitts?"),
        S(["Dilimin yay uzunluğu taban çemberinin çevresine eşittir: 2π · {l} · (α / 360) = 2π · {r}.", "α = 360 · {r} / {l} = {x}°."],
          ["The arc of the sector equals the circumference of the base: 2π · {l} · (α / 360) = 2π · {r}.", "α = 360 · {r} / {l} = {x}°."],
          ["Der Bogen des Ausschnitts ist so lang wie der Umfang des Grundkreises: 2π · {l} · (α / 360) = 2π · {r}.", "α = 360 · {r} / {l} = {x}°."]), { unit: "°" }),
      K({ a: { min: 4, max: 12 }, s: { min: 3, max: 12 }, x: "a * a + 2 * a * s", d1: "a * a + 4 * a * s", d2: "2 * a * s", d3: "a * a + a * s", d4: "4 * a * s" },
        ["a != s", "a % 2 == 0"],
        T("Şekilde taban ayrıtı {a} cm olan bir kare dik piramidin açınımı verilmiştir. Yan yüzlerin her birinin yüksekliği {s} cm olduğuna göre açınımın alanı kaç cm²'dir?",
          "The figure shows the net of a square right pyramid with base edge {a} cm. The height of each side face is {s} cm. What is the area of the net in cm²?",
          "Die Abbildung zeigt das Netz einer geraden quadratischen Pyramide mit Grundkante {a} cm. Jede Seitenfläche hat die Höhe {s} cm. Wie groß ist der Flächeninhalt des Netzes in cm²?"),
        S(["Taban kare: {a}² = {=a*a} cm².", "Dört üçgen: 4 · ({a} · {s} / 2) = {=2*a*s} cm².", "Toplam: {=a*a} + {=2*a*s} = {x} cm²."],
          ["Square base: {a}² = {=a*a} cm².", "Four triangles: 4 · ({a} · {s} / 2) = {=2*a*s} cm².", "Total: {=a*a} + {=2*a*s} = {x} cm²."],
          ["Quadratische Grundfläche: {a}² = {=a*a} cm².", "Vier Dreiecke: 4 · ({a} · {s} / 2) = {=2*a*s} cm².", "Summe: {=a*a} + {=2*a*s} = {x} cm²."])),
    ],
  });

  // ---------- 2) Sıvı aktarma ----------
  add({
    id: "mat-12-sivi-aktarma", level: 2,
    ...K({ r: { min: 2, max: 4 }, m: { min: 1, max: 3 }, y: { min: 2, max: 9 }, a: "3 * r", b: "r * m", h1: "m * y", x: "3 * r * r * h1 / (a * b)", d1: "3 * r * h1 / (a + b)", d2: "r * r * h1 / (a * b)", d3: "x + 1", d4: "2 * x" },
      ["a != b"],
      T("Taban yarıçapı {r} cm, yüksekliği {h1} cm olan silindir biçimli bir kap tamamen suyla dolu. Bu su, taban ayrıtları {a} cm ve {b} cm olan boş bir dikdörtgenler prizması biçimli kaba boşaltılıyor. Prizmadaki suyun yüksekliği kaç cm olur? (π = 3)",
        "A cylindrical container with base radius {r} cm and height {h1} cm is full of water. The water is poured into an empty box with base edges {a} cm and {b} cm. How high is the water in the box, in cm? (π = 3)",
        "Ein zylindrischer Behälter mit Radius {r} cm und Höhe {h1} cm ist voll Wasser. Das Wasser wird in einen leeren Quader mit den Grundkanten {a} cm und {b} cm gegossen. Wie hoch steht das Wasser im Quader in cm? (π = 3)"),
      S(["Suyun hacmi: π r² h = 3 · {=r*r} · {h1} = {=3*r*r*h1} cm³.", "Prizmada hacim = taban alanı · yükseklik: {=a*b} · y = {=3*r*r*h1}.", "y = {x} cm."],
        ["Volume of water: π r² h = 3 · {=r*r} · {h1} = {=3*r*r*h1} cm³.", "In the box, volume = base area · height: {=a*b} · y = {=3*r*r*h1}.", "y = {x} cm."],
        ["Wasservolumen: π r² h = 3 · {=r*r} · {h1} = {=3*r*r*h1} cm³.", "Im Quader gilt Volumen = Grundfläche · Höhe: {=a*b} · y = {=3*r*r*h1}.", "y = {x} cm."])),
    // Kurgular: silindirden prizmaya, prizmadan silindire, küpten prizmaya, bilye atınca yükselme, koniden silindire
    scenarios: [
      {},
      K({ r: { min: 2, max: 4 }, m: { min: 1, max: 4 }, h1: { min: 2, max: 9 }, a: "3 * r", b: "r * m", x: "a * b * h1 / (3 * r * r)", d1: "a * b * h1 / (r * r)", d2: "a * b * h1 / (6 * r)", d3: "x + 2", d4: "x + m + 3" },
        ["a != b"],
        T("Taban ayrıtları {a} cm ve {b} cm olan dikdörtgenler prizması biçimli bir kaptaki suyun yüksekliği {h1} cm'dir. Bu su, taban yarıçapı {r} cm olan boş bir silindir biçimli kaba boşaltılırsa silindirdeki suyun yüksekliği kaç cm olur? (π = 3)",
          "A box with base edges {a} cm and {b} cm holds water {h1} cm deep. The water is poured into an empty cylinder with base radius {r} cm. How high is the water in the cylinder, in cm? (π = 3)",
          "In einem Quader mit den Grundkanten {a} cm und {b} cm steht Wasser {h1} cm hoch. Es wird in einen leeren Zylinder mit Radius {r} cm gegossen. Wie hoch steht das Wasser im Zylinder in cm? (π = 3)"),
        S(["Suyun hacmi: {a} · {b} · {h1} = {=a*b*h1} cm³.", "Silindirde 3 · {=r*r} · y = {=a*b*h1}.", "y = {x} cm."],
          ["Volume of water: {a} · {b} · {h1} = {=a*b*h1} cm³.", "In the cylinder, 3 · {=r*r} · y = {=a*b*h1}.", "y = {x} cm."],
          ["Wasservolumen: {a} · {b} · {h1} = {=a*b*h1} cm³.", "Im Zylinder 3 · {=r*r} · y = {=a*b*h1}.", "y = {x} cm."])),
      K({ u: { min: 2, max: 6 }, i: { min: 1, max: 4 }, a: "2 * u", b: "pick(i, a, 2 * a, a / 2, a)", c: "pick(i, 2 * a, a / 2, a / 2, a / 2)", x: "a * a * a / (b * c)", d1: "a * a / b", d2: "a * a * a / (b + c)", d3: "x + a", d4: "x + 1" },
        [],
        T("Bir ayrıtı {a} cm olan küp biçimli kap tamamen zeytinyağıyla dolu. Yağ, taban ayrıtları {b} cm ve {c} cm olan boş bir dikdörtgenler prizması biçimli kaba aktarılıyor. Yağın yüksekliği kaç cm olur?",
          "A cube-shaped container with edge {a} cm is full of olive oil. The oil is poured into an empty box with base edges {b} cm and {c} cm. How deep is the oil, in cm?",
          "Ein würfelförmiger Behälter mit Kante {a} cm ist voll Olivenöl. Das Öl wird in einen leeren Quader mit den Grundkanten {b} cm und {c} cm umgefüllt. Wie hoch steht das Öl in cm?"),
        S(["Yağın hacmi: {a}³ = {=a*a*a} cm³.", "{b} · {c} · y = {=a*a*a} ⇒ y = {x} cm."],
          ["Volume of oil: {a}³ = {=a*a*a} cm³.", "{b} · {c} · y = {=a*a*a} ⇒ y = {x} cm."],
          ["Ölvolumen: {a}³ = {=a*a*a} cm³.", "{b} · {c} · y = {=a*a*a} ⇒ y = {x} cm."])),
      K({ i: { min: 1, max: 5 }, m: { min: 1, max: 3 }, R: "pick(i, 3, 2, 6, 3, 1)", r: "pick(i, 6, 4, 12, 4, 2)", n: "m * pick(i, 1, 3, 1, 4, 3)", x: "4 * n * R * R * R / (3 * r * r)", d1: "4 * n * R * R * R / (r * r)", d2: "4 * R * R * R / (3 * r * r)", d3: "n * R", d4: "2 * x" },
        ["d2 != x"],
        T("Taban yarıçapı {r} cm olan silindir biçimli bir kavanozda bir miktar su var. Yarıçapı {R} cm olan küre biçimli {n} tane cam bilye kavanoza atılıyor ve hepsi tamamen suya batıyor. Su seviyesi kaç cm yükselir? (π = 3)",
          "A cylindrical jar with base radius {r} cm contains some water. {n} glass marbles, each a sphere of radius {R} cm, are dropped in and sink completely. By how many cm does the water level rise? (π = 3)",
          "Ein zylindrisches Glas mit Radius {r} cm enthält etwas Wasser. {n} Glaskugeln mit Radius {R} cm werden hineingeworfen und tauchen ganz ein. Um wie viele cm steigt der Wasserspiegel? (π = 3)"),
        S(["Bir bilyenin hacmi: (4/3)π R³ = 4 · {=R*R*R} = {=4*R*R*R} cm³; {n} bilye: {=4*n*R*R*R} cm³.", "Yükselme y: 3 · {=r*r} · y = {=4*n*R*R*R}.", "y = {x} cm."],
          ["Volume of one marble: (4/3)π R³ = 4 · {=R*R*R} = {=4*R*R*R} cm³; {n} marbles: {=4*n*R*R*R} cm³.", "Rise y: 3 · {=r*r} · y = {=4*n*R*R*R}.", "y = {x} cm."],
          ["Volumen einer Kugel: (4/3)π R³ = 4 · {=R*R*R} = {=4*R*R*R} cm³; {n} Kugeln: {=4*n*R*R*R} cm³.", "Anstieg y: 3 · {=r*r} · y = {=4*n*R*R*R}.", "y = {x} cm."])),
      K({ r: { min: 2, max: 8 }, h: { min: 6, max: 30 }, x: "h / 3", d1: "h", d2: "h / 2", d3: "2 * h / 3", d4: "h / 3 + 1" },
        ["h % 3 == 0"],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan koni biçimli bir kap suyla dolu. Su, aynı taban yarıçapına sahip boş bir silindir biçimli kaba boşaltılıyor. Silindirdeki suyun yüksekliği kaç cm olur?",
          "A cone-shaped container with base radius {r} cm and height {h} cm is full of water. The water is poured into an empty cylinder with the same base radius. How high is the water in the cylinder, in cm?",
          "Ein kegelförmiger Behälter mit Radius {r} cm und Höhe {h} cm ist voll Wasser. Es wird in einen leeren Zylinder mit demselben Radius gegossen. Wie hoch steht das Wasser im Zylinder in cm?"),
        S(["Koninin hacmi, aynı taban ve yükseklikteki silindirin üçte biridir: (1/3) π r² · {h}.", "π r² · y = (1/3) π r² · {h} ⇒ y = {h} / 3 = {x} cm; yarıçap sadeleşir."],
          ["A cone holds one third of a cylinder with the same base and height: (1/3) π r² · {h}.", "π r² · y = (1/3) π r² · {h} ⇒ y = {h} / 3 = {x} cm; the radius cancels."],
          ["Ein Kegel fasst ein Drittel eines Zylinders mit gleicher Grundfläche und Höhe: (1/3) π r² · {h}.", "π r² · y = (1/3) π r² · {h} ⇒ y = {h} / 3 = {x} cm; der Radius kürzt sich."])),
    ],
  });
})();
