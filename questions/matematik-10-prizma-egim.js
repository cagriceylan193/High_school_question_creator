// MATEMATİK · 10. sınıf (Maarif MAT.10 Geometrik cisimler, MAT.10 Analitik geometri): dikdörtgenler prizmasında köşegen,
// yükseklik, hacim ve yüzey alanı; doğrunun eğim açısı (şekilli) (#257). Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-prizma-egim.js prizmayı köşe
// koordinatlarıyla kurup uzaklıkları Math.hypot ile ölçerek ve doğruları açılarından (Math.tan) kurup kesişimleri
// çözerek yeniden hesaplar.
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
  const prizma = (f, a, b, c, o = {}) => f.katiSekli({ tur: o.kup ? "kup" : "prizma", a, b, c, etA: o.etA, etB: o.etB, etC: o.etC, kosegen: o.kosegen, etK: o.etK, alt: o.alt });
  const ok = (p, q, k) => [p[0] + (p[0] - q[0]) * k, p[1] + (p[1] - q[1]) * k];

  // dörtlüler: a² + b² + c² = k²
  const DORT = { i: { min: 1, max: 9 }, a: "pick(i, 1, 2, 1, 4, 2, 6, 3, 2, 8)", b: "pick(i, 2, 3, 4, 4, 6, 6, 4, 10, 9)", c: "pick(i, 2, 6, 8, 7, 9, 7, 12, 11, 12)", k: "pick(i, 3, 7, 9, 9, 11, 11, 13, 15, 17)" };

  const SEKIL = {
    "mat-10-prizma-kosegen": [
      (v, f) => prizma(f, v.a, v.b, v.c, { etA: v.a + " cm", etB: v.b + " cm", etC: v.c + " cm", kosegen: true, etK: "?" }),
      (v, f) => prizma(f, 3 * v.t, 4 * v.t, v.c, { etA: 3 * v.t + " cm", etB: 4 * v.t + " cm", etC: "h", kosegen: true, etK: v.k + " cm" }),
      (v, f) => prizma(f, 1, 1, 1, { kup: true, kosegen: true, etK: v.a + "√3 cm", alt: f.et("Hacim = ?", "volume = ?", "Volumen = ?") }),
      (v, f) => prizma(f, v.a, v.a, v.c, { etA: v.a + " cm", etB: v.a + " cm", kosegen: true, etK: v.k + " cm", alt: f.et("Yüzey alanı = ?", "surface area = ?", "Oberfläche = ?") }),
      (v, f) => prizma(f, v.a, v.b, v.c, { etA: v.a + " cm", etB: v.b + " cm", kosegen: true, etK: v.k + " cm", alt: f.et("Hacim = ?", "volume = ?", "Volumen = ?") }),
    ],
    "mat-10-egim-aci": [
      (v, f) => { const A = [v.x1, v.y1], B = [v.x1 + v.dx, v.y1 + v.dy]; return f.geoSahne({ noktalar: { _A: A, _B: B, _H: [B[0], A[1]], _1: ok(A, B, 0.4), _2: ok(B, A, 0.4) }, kenarlar: [["_1", "_2"], { s: ["_A", "_H"], kesik: true }, { s: ["_H", "_B"], kesik: true }], isaret: ["_A", "_B"], acilar: [{ k: ["_H", "_A", "_B"], et: "α" }], eksen: { xmin: -0.6, xmax: B[0] + 1.2, ymin: -0.6, ymax: B[1] + 1.2 }, yazi: [{ p: [A[0] + 0.9, A[1] - 0.45], et: "(" + v.x1 + ", " + v.y1 + ")" }, { p: [B[0] - 1.1, B[1] + 0.1], et: "(" + B[0] + ", " + B[1] + ")" }], w: 290, h: 240 }); },
      (v, f) => { const s = v.p + v.q; return f.geoSahne({ noktalar: { _A: [v.p, v.q], _X: [s, 0], _R: [s + 1.4, 0], _1: [-0.7, s + 0.7], _2: [s + 0.8, -0.8] }, kenarlar: [["_1", "_2"]], isaret: ["_A"], acilar: [{ k: ["_R", "_X", "_A"], et: "135°" }], eksen: { xmin: -0.8, xmax: s + 1.6, ymin: -0.9, ymax: s + 1 }, yazi: [{ p: [v.p + 0.9, v.q + 0.45], et: "(" + v.p + ", " + v.q + ")" }, { p: [-0.5, s], et: "?" }], w: 290, h: 240 }); },
      (v, f) => { const s = v.p - v.q; return f.geoSahne({ noktalar: { _A: [v.p, v.q], _X: [s, 0], _R: [s + 1.4, 0], _1: [s - 0.8, -0.8], _2: [v.p + 1, v.q + 1], _F: [v.p, 0] }, kenarlar: [["_1", "_2"], { s: ["_A", "_F"], kesik: true }], isaret: ["_A"], acilar: [{ k: ["_R", "_X", "_A"], et: "45°" }], eksen: { xmin: -0.8, xmax: v.p + 1.6, ymin: -1, ymax: v.q + 1.4 }, yazi: [{ p: [v.p - 1.1, v.q + 0.35], et: "(" + v.p + ", " + v.q + ")" }, { p: [s - 0.3, -0.5], et: "?" }], w: 290, h: 220 }); },
      (v, f) => { const b = v.a + v.w, T0 = [v.a + v.w / 2, v.w / 2]; return f.geoSahne({ noktalar: { A: [v.a, 0], B: [b, 0], C: T0, _R: [b + 1.2, 0], _1: ok(T0, [v.a, 0], 0.25), _2: ok(T0, [b, 0], 0.25) }, dolgu: [{ p: ["A", "B", "C"], cls: "liq" }], kenarlar: [["A", "_1"], ["B", "_2"]], acilar: [{ k: ["B", "A", "C"], et: "45°" }, { k: ["_R", "B", "C"], et: "135°" }], konum: { A: [-6, 14], B: [6, 14] }, eksen: { xmin: -0.6, xmax: b + 1.6, ymin: -0.6, ymax: v.w / 2 + 1.2 }, w: 300, h: 210 }); },
      (v, f) => { const P = [v.a, v.a * Math.sqrt(3)]; return f.geoSahne({ noktalar: { O: [0, 0], P, _H: [v.a, 0], _R: [1.5, 0], _2: ok(P, [0, 0], 0.15) }, kenarlar: [["O", "_2"], { s: ["P", "_H"], kesik: true }], acilar: [{ k: ["_R", "O", "P"], et: "60°" }], konum: { P: [16, 6] }, eksen: { xmin: -0.8, xmax: v.a + 1.2, ymin: -0.8, ymax: P[1] + 1.2 }, yazi: [{ p: [v.a, -0.5], et: "x = " + v.a }], w: 260, h: 250 }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Dikdörtgenler prizmasında köşegen ----------
  add({
    id: "mat-10-prizma-kosegen", topic: "mat-kati", level: 2,
    ...K({ ...DORT, x: "k", d1: "a + b + c", d2: "k + 1", d3: "c + 1", d4: "2 * k" }, [],
      T("Şekildeki dikdörtgenler prizmasının ayrıtları {a} cm, {b} cm ve {c} cm'dir. Prizmanın cisim köşegeni kaç cm'dir?",
        "The edges of the rectangular box are {a} cm, {b} cm and {c} cm. How long is its space diagonal in cm?",
        "Die Kanten des Quaders sind {a} cm, {b} cm und {c} cm lang. Wie lang ist seine Raumdiagonale in cm?"),
      S(["Taban köşegeni: √({a}² + {b}²) = √{=a*a+b*b}.", "Cisim köşegeni, taban köşegeni ile yükseklikten Pisagor bağıntısıyla bulunur: √({=a*a+b*b} + {c}²).", "√{=k*k} = {x} cm."],
        ["Base diagonal: √({a}² + {b}²) = √{=a*a+b*b}.", "The space diagonal follows from the base diagonal and the height by Pythagoras: √({=a*a+b*b} + {c}²).", "√{=k*k} = {x} cm."],
        ["Grundflächendiagonale: √({a}² + {b}²) = √{=a*a+b*b}.", "Die Raumdiagonale folgt mit Pythagoras aus Grundflächendiagonale und Höhe: √({=a*a+b*b} + {c}²).", "√{=k*k} = {x} cm."]), { unit: "cm" }),
    // Kurgular: cisim köşegeni, köşegenden yükseklik, küpün hacmi, kare tabanlı prizmanın yüzey alanı, prizmanın hacmi
    scenarios: [
      {},
      K({ j: { min: 1, max: 6 }, t: "pick(j, 1, 2, 3, 3, 4, 4)", c: "pick(j, 12, 24, 8, 20, 15, 21)", k: "pick(j, 13, 26, 17, 25, 25, 29)", x: "c", d1: "k - 5 * t", d2: "c + 1", d3: "k - 3 * t", d4: "c + t" }, [],
        T("Şekildeki dikdörtgenler prizmasının taban ayrıtları {=3*t} cm ve {=4*t} cm, cisim köşegeni {k} cm'dir. Prizmanın yüksekliği h kaç cm'dir?",
          "The base edges of the rectangular box are {=3*t} cm and {=4*t} cm and its space diagonal is {k} cm. What is the height h in cm?",
          "Die Grundkanten des Quaders sind {=3*t} cm und {=4*t} cm, die Raumdiagonale ist {k} cm. Wie groß ist die Höhe h in cm?"),
        S(["Taban köşegeni: √({=3*t}² + {=4*t}²) = {=5*t} cm.", "Cisim köşegeni² = taban köşegeni² + h²: {=k*k} = {=25*t*t} + h².", "h² = {=c*c} ⇒ h = {x} cm."],
          ["Base diagonal: √({=3*t}² + {=4*t}²) = {=5*t} cm.", "Space diagonal² = base diagonal² + h²: {=k*k} = {=25*t*t} + h².", "h² = {=c*c} ⇒ h = {x} cm."],
          ["Grundflächendiagonale: √({=3*t}² + {=4*t}²) = {=5*t} cm.", "Raumdiagonale² = Grundflächendiagonale² + h²: {=k*k} = {=25*t*t} + h².", "h² = {=c*c} ⇒ h = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 2, max: 7 }, x: "a * a * a", d1: "3 * a", d2: "a * a", d3: "6 * a * a", d4: "3 * a * a * a" }, [],
        T("Şekildeki küpün cisim köşegeni {a}√3 cm'dir. Küpün hacmi kaç cm³'tür?",
          "The space diagonal of the cube is {a}√3 cm. What is the volume of the cube in cm³?",
          "Die Raumdiagonale des Würfels ist {a}√3 cm lang. Wie groß ist sein Volumen in cm³?"),
        S(["Ayrıtı a olan küpte cisim köşegeni √(a² + a² + a²) = a√3.", "a√3 = {a}√3 ⇒ a = {a} cm.", "Hacim = {a}³ = {x} cm³."],
          ["A cube with edge a has space diagonal √(a² + a² + a²) = a√3.", "a√3 = {a}√3 ⇒ a = {a} cm.", "Volume = {a}³ = {x} cm³."],
          ["Ein Würfel mit Kante a hat die Raumdiagonale √(a² + a² + a²) = a√3.", "a√3 = {a}√3 ⇒ a = {a} cm.", "Volumen = {a}³ = {x} cm³."]), { unit: "cm³" }),
      K({ j: { min: 1, max: 6 }, a: "pick(j, 2, 4, 4, 6, 6, 8)", c: "pick(j, 1, 2, 7, 3, 7, 14)", k: "pick(j, 3, 6, 9, 9, 11, 18)", x: "2 * a * a + 4 * a * c", d1: "a * a * c", d2: "4 * a * c", d3: "2 * a * a + 2 * a * c", d4: "6 * a * a" }, [],
        T("Şekildeki kare dik prizmanın taban ayrıtı {a} cm, cisim köşegeni {k} cm'dir. Prizmanın bütün yüzey alanı kaç cm²'dir?",
          "The square prism has base edge {a} cm and space diagonal {k} cm. What is its total surface area in cm²?",
          "Das quadratische Prisma hat die Grundkante {a} cm und die Raumdiagonale {k} cm. Wie groß ist seine gesamte Oberfläche in cm²?"),
        S(["{a}² + {a}² + h² = {k}² ⇒ h² = {=k*k-2*a*a} ⇒ h = {c} cm.", "İki taban: 2 · {a}² = {=2*a*a}; dört yan yüz: 4 · {a} · {c} = {=4*a*c}.", "Yüzey alanı = {=2*a*a} + {=4*a*c} = {x} cm²."],
          ["{a}² + {a}² + h² = {k}² ⇒ h² = {=k*k-2*a*a} ⇒ h = {c} cm.", "Two bases: 2 · {a}² = {=2*a*a}; four sides: 4 · {a} · {c} = {=4*a*c}.", "Surface area = {=2*a*a} + {=4*a*c} = {x} cm²."],
          ["{a}² + {a}² + h² = {k}² ⇒ h² = {=k*k-2*a*a} ⇒ h = {c} cm.", "Zwei Grundflächen: 2 · {a}² = {=2*a*a}; vier Seitenflächen: 4 · {a} · {c} = {=4*a*c}.", "Oberfläche = {=2*a*a} + {=4*a*c} = {x} cm²."]), { unit: "cm²" }),
      K({ ...DORT, x: "a * b * c", d1: "a * b * k", d2: "2 * (a * b + b * c + c * a)", d3: "a * b * c + a * b", d4: "a + b + c" }, [],
        T("Şekildeki hediye kutusunun tabanı {a} cm × {b} cm'dir. Kutunun bir alt köşesinden karşı üst köşesine gerilen ipin boyu {k} cm olduğuna göre kutunun hacmi kaç cm³'tür?",
          "The gift box has a base of {a} cm × {b} cm. A string stretched from a bottom corner to the opposite top corner is {k} cm long. What is the volume of the box in cm³?",
          "Die Geschenkschachtel hat eine Grundfläche von {a} cm × {b} cm. Eine Schnur von einer unteren Ecke zur gegenüberliegenden oberen Ecke ist {k} cm lang. Wie groß ist das Volumen der Schachtel in cm³?"),
        S(["{a}² + {b}² + h² = {k}² ⇒ h² = {=k*k-a*a-b*b} ⇒ h = {c} cm.", "Hacim = taban alanı · yükseklik.", "{a} · {b} · {c} = {x} cm³."],
          ["{a}² + {b}² + h² = {k}² ⇒ h² = {=k*k-a*a-b*b} ⇒ h = {c} cm.", "Volume = base area · height.", "{a} · {b} · {c} = {x} cm³."],
          ["{a}² + {b}² + h² = {k}² ⇒ h² = {=k*k-a*a-b*b} ⇒ h = {c} cm.", "Volumen = Grundfläche · Höhe.", "{a} · {b} · {c} = {x} cm³."]), { unit: "cm³" }),
    ],
  });

  // ---------- 2) Doğrunun eğim açısı ----------
  add({
    id: "mat-10-egim-aci", topic: "mat-analitik", level: 2,
    ...K({ x1: { min: 0, max: 3 }, y1: { min: 0, max: 3 }, dx: { min: 1, max: 5 }, dy: { min: 1, max: 5 }, x: "dy / dx", d1: "dx / dy", d2: "(dy + 1) / dx", d3: "dy / (dx + 1)", d4: "(y1 + dy + 1) / (x1 + dx)" }, ["dx != dy"],
      T("Şekildeki doğru ({x1}, {y1}) ve ({=x1+dx}, {=y1+dy}) noktalarından geçiyor. Doğrunun x ekseniyle pozitif yönde yaptığı α açısı için tan α kaçtır?",
        "The line passes through ({x1}, {y1}) and ({=x1+dx}, {=y1+dy}). For the angle α it makes with the positive x direction, what is tan α?",
        "Die Gerade geht durch ({x1}, {y1}) und ({=x1+dx}, {=y1+dy}). Wie groß ist tan α für den Winkel α, den sie mit der positiven x-Richtung bildet?"),
      S(["tan α, doğrunun eğimidir: dikey değişim ÷ yatay değişim.", "Dikey değişim {=y1+dy} − {y1} = {dy}, yatay değişim {=x1+dx} − {x1} = {dx}.", "tan α = {dy} / {dx} = {=x:k}."],
        ["tan α is the slope of the line: rise ÷ run.", "Rise {=y1+dy} − {y1} = {dy}, run {=x1+dx} − {x1} = {dx}.", "tan α = {dy} / {dx} = {=x:k}."],
        ["tan α ist die Steigung: Höhenänderung ÷ waagerechte Änderung.", "Höhenänderung {=y1+dy} − {y1} = {dy}, waagerecht {=x1+dx} − {x1} = {dx}.", "tan α = {dy} / {dx} = {=x:k}."]), { kesir: true }),
    // Kurgular: iki noktadan tan α, 135° doğrunun y kesişimi, 45° doğrunun x kesişimi, iki doğrunun oluşturduğu üçgen, 60° doğruda uzaklık
    scenarios: [
      {},
      K({ p: { min: 1, max: 5 }, q: { min: 1, max: 5 }, x: "p + q", d1: "q - p", d2: "p * q", d3: "q", d4: "p + q + 1" }, [],
        T("Şekildeki doğru x ekseniyle pozitif yönde 135° açı yapıyor ve ({p}, {q}) noktasından geçiyor. Doğru y eksenini hangi ordinatta keser?",
          "The line makes a 135° angle with the positive x direction and passes through ({p}, {q}). At which y value does it cross the y axis?",
          "Die Gerade bildet mit der positiven x-Richtung einen Winkel von 135° und geht durch ({p}, {q}). Bei welchem y-Wert schneidet sie die y-Achse?"),
        S(["Eğim = tan 135° = −1.", "Doğru: y − {q} = −1 · (x − {p}).", "x = 0 için y = {q} + {p} = {x}."],
          ["Slope = tan 135° = −1.", "Line: y − {q} = −1 · (x − {p}).", "For x = 0, y = {q} + {p} = {x}."],
          ["Steigung = tan 135° = −1.", "Gerade: y − {q} = −1 · (x − {p}).", "Für x = 0 ist y = {q} + {p} = {x}."])),
      K({ p: { min: 3, max: 8 }, q: { min: 1, max: 5 }, x: "p - q", d1: "p + q", d2: "p", d3: "q", d4: "p - q + 1" }, ["p > q"],
        T("Şekildeki doğru x ekseniyle pozitif yönde 45° açı yapıyor ve ({p}, {q}) noktasından geçiyor. Doğru x eksenini hangi apsiste keser?",
          "The line makes a 45° angle with the positive x direction and passes through ({p}, {q}). At which x value does it cross the x axis?",
          "Die Gerade bildet mit der positiven x-Richtung einen Winkel von 45° und geht durch ({p}, {q}). Bei welchem x-Wert schneidet sie die x-Achse?"),
        S(["Eğim = tan 45° = 1.", "Doğru: y − {q} = 1 · (x − {p}).", "y = 0 için x = {p} − {q} = {x}."],
          ["Slope = tan 45° = 1.", "Line: y − {q} = 1 · (x − {p}).", "For y = 0, x = {p} − {q} = {x}."],
          ["Steigung = tan 45° = 1.", "Gerade: y − {q} = 1 · (x − {p}).", "Für y = 0 ist x = {p} − {q} = {x}."])),
      K({ a: { min: 0, max: 3 }, w: { values: [2, 4, 6, 8] }, x: "w * w / 4", d1: "w * w / 2", d2: "w / 2", d3: "w * w", d4: "w * w / 4 + w" }, [],
        T("Şekilde A({a}, 0) noktasından geçen doğru x ekseniyle 45°, B({=a+w}, 0) noktasından geçen doğru 135° açı yapıyor; iki doğru C noktasında kesişiyor. ABC üçgeninin alanı kaç birimkaredir?",
          "The line through A({a}, 0) makes a 45° angle with the x axis and the line through B({=a+w}, 0) makes 135°; they meet at C. What is the area of triangle ABC?",
          "Die Gerade durch A({a}, 0) bildet mit der x-Achse 45°, die durch B({=a+w}, 0) 135°; sie schneiden sich in C. Wie groß ist der Flächeninhalt des Dreiecks ABC?"),
        S(["İki doğru eksenle 45° açı yaptığından ABC ikizkenar dik üçgendir ve C, AB'nin orta dikmesi üzerindedir.", "AB = {w}; C'nin yüksekliği AB'nin yarısı: {=w/2}.", "Alan = {w} · {=w/2} / 2 = {x}."],
          ["Both lines meet the axis at 45°, so ABC is an isosceles right triangle with C above the midpoint of AB.", "AB = {w}; the height of C is half of AB: {=w/2}.", "Area = {w} · {=w/2} / 2 = {x}."],
          ["Beide Geraden treffen die Achse unter 45°, also ist ABC gleichschenklig-rechtwinklig, C liegt über der Mitte von AB.", "AB = {w}; die Höhe von C ist die Hälfte von AB: {=w/2}.", "Fläche = {w} · {=w/2} / 2 = {x}."])),
      K({ a: { min: 1, max: 6 }, x: "2 * a", d1: "a", d2: "3 * a", d3: "4 * a", d4: "a + 2" }, [],
        T("Şekilde başlangıç noktasından geçen doğru x ekseniyle pozitif yönde 60° açı yapıyor. Doğru üzerindeki P noktasının apsisi {a} olduğuna göre |OP| kaç birimdir?",
          "The line through the origin makes a 60° angle with the positive x direction. Point P on it has x coordinate {a}. How long is |OP|?",
          "Die Gerade durch den Ursprung bildet mit der positiven x-Richtung 60°. Der Punkt P auf ihr hat die x-Koordinate {a}. Wie lang ist |OP|?"),
        S(["P'den x eksenine dikme in: OHP dik üçgeninde OH = {a}.", "cos 60° = OH / OP = 1/2.", "OP = 2 · {a} = {x}."],
          ["Drop a perpendicular from P to the x axis: in right triangle OHP, OH = {a}.", "cos 60° = OH / OP = 1/2.", "OP = 2 · {a} = {x}."],
          ["Fälle das Lot von P auf die x-Achse: im rechtwinkligen Dreieck OHP ist OH = {a}.", "cos 60° = OH / OP = 1/2.", "OP = 2 · {a} = {x}."])),
    ],
  });
})();
