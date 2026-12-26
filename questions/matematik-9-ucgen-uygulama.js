// MATEMATİK · 9. sınıf, üçgen uygulamaları (şekilli): üçgen eşitsizliği ve Tales iki adım, özel üçgen yargıları
// (#306). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-ucgen-uygulama.js tam sayıları tek tek deneyerek ve koordinat kurup ölçerek
// bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, topic: "mat-geometri", celdiriciIsaret: true, ...t }));

  // ---------- 7) Üçgen eşitsizliği (iki adım) ----------
  // beş çubuktan üçlüler (küçükten büyüğe a<b<c<d<e)
  const AD5 = ["a", "b", "c", "d", "e"];
  const uclu = (op) => { const o = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) o.push(`if(${AD5[i]} + ${AD5[j]} ${op} ${AD5[k]}, 1, 0)`); return o.join(" + "); };
  SEKIL["mat-9-ucgen-esitsizlik-zor"] = [
    // ölçekli: [BD] izinli aralığın ortasından alınır, A ve C iki çemberin kesişimidir
    (v, f) => {
      const d = (v.lo + v.hi) / 2, A0 = f.ucgenKenar(d, v.b, v.a).A, C0 = f.ucgenKenar(d, v.d, v.c).A;
      return f.geoSahne({ noktalar: { A: A0, B: [0, 0], C: [C0[0], -C0[1]], D: [d, 0] }, dolgu: [["A", "B", "C", "D"]], kenarlar: [["B", "D"]],
        etiket: [{ s: ["A", "B"], et: f.n(v.a) + " cm" }, { s: ["A", "D"], et: f.n(v.b) + " cm" }, { s: ["B", "C"], et: f.n(v.c) + " cm" }, { s: ["C", "D"], et: f.n(v.d) + " cm" }],
        konum: { B: [-12, 0], D: [12, 0] }, yazi: [{ p: [d * 0.62, d * 0.055], et: "x" }], w: 320, h: 250, pad: 46 });
    },
    (v, f) => {
      const s = f.svg(320, 160);
      s.add(f.line(30, 56, 290, 56, "track"), f.text(160, 36, L(f, "tel: ", "wire: ", "Draht: ") + f.n(v.P) + " cm", { size: 13, cls: "b" }));
      s.add(f.arrow(160, 66, 160, 88, "ln", 8), f.poly([[160, 92], [214, 146], [106, 146]], "ln"));
      [[[160, 92], [214, 146]], [[160, 92], [106, 146]]].forEach(([p, q]) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; s.add(f.line(m[0] - 5, m[1] + (q[0] > p[0] ? 5 : -5), m[0] + 5, m[1] + (q[0] > p[0] ? -5 : 5), "ln")); });
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 170), dizi = [v.c, v.a, v.e, v.b, v.d], k = 220 / v.e;
      dizi.forEach((u, i) => { const y = 20 + i * 32; s.add(f.rect(22, y, k * u, 10, "wire", 4), f.text(30 + k * u, y + 5, f.n(u) + " cm", { size: 12, a: "start" })); });
      return s;
    },
    (v, f) => {
      const k = 280 / (v.a + v.b + v.c), P0 = [0, 0], d = (t) => [Math.cos(t), Math.sin(t)];
      const P = [P0]; [[v.a, -0.75], [v.b, 0.35], [v.c, -0.5]].forEach(([u, t]) => { const q = P[P.length - 1], n = d(t); P.push([q[0] + k * u * n[0], q[1] + k * u * n[1]]); });
      const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), W = 320, H = Math.max(150, Math.max(...ys) - Math.min(...ys) + 70);
      const s = f.svg(W, H), ox = (W - Math.max(...xs) - Math.min(...xs)) / 2, oy = (H - Math.max(...ys) - Math.min(...ys)) / 2;
      const Q = P.map((p) => [p[0] + ox, p[1] + oy]);
      s.add(f.polyline(Q, "ln thick"), f.dashed(Q[0][0], Q[0][1], Q[3][0], Q[3][1]));
      ["A", "B", "C", "D"].forEach((ad, i) => s.add(f.dot(Q[i][0], Q[i][1], 3.5), et(f, Q[i][0] + [-10, -4, 4, 10][i], Q[i][1] + [0, -15, 16, 0][i], ad, { cls: "b" })));
      [v.a, v.b, v.c].forEach((u, i) => { const m = [(Q[i][0] + Q[i + 1][0]) / 2, (Q[i][1] + Q[i + 1][1]) / 2]; s.add(et(f, m[0], m[1] + (i === 1 ? -11 : 11), f.n(u) + " km")); });
      return s;
    },
    (v, f) => {
      const a = v.P - v.b - v.c, T0 = f.ucgenKenar(a, v.b, v.c);
      const P = [(T0.A[0] + 2 * T0.B[0] + 2 * T0.C[0]) / 5, (T0.A[1] + 2 * T0.B[1] + 2 * T0.C[1]) / 5];
      return f.geoSahne({ noktalar: { A: T0.A, B: T0.B, C: T0.C, P }, dolgu: [["A", "B", "C"]], kenarlar: [["P", "B"], ["P", "C"]], isaret: ["P"],
        etiket: [{ s: ["A", "B"], et: f.n(v.c) + " cm" }, { s: ["A", "C"], et: f.n(v.b) + " cm" }], konum: { P: [0, -13] }, w: 320, h: 210, pad: 40 });
    },
  ];
  add({
    id: "mat-9-ucgen-esitsizlik-zor", level: 3,
    ...K({ a: { min: 3, max: 15 }, b: { min: 3, max: 15 }, c: { min: 3, max: 15 }, d: { min: 3, max: 15 }, lo: "max(abs(a - b), abs(c - d))", hi: "min(a + b, c + d)", x: "hi - lo - 1",
      d1: "a + b - abs(a - b) - 1", d2: "c + d - abs(c - d) - 1", d3: "hi - lo + 1", d4: "max(a + b, c + d) - min(abs(a - b), abs(c - d)) - 1" }, ["x >= 2"], "",
      T("Şekildeki ABCD dörtgeninde |AB| = {a}, |AD| = {b}, |BC| = {c} ve |CD| = {d} cm'dir. [BD] köşegeninin uzunluğu cm cinsinden bir tam sayı x'tir. x kaç farklı değer alabilir?",
        "In quadrilateral ABCD (figure) |AB| = {a}, |AD| = {b}, |BC| = {c} and |CD| = {d} cm. The length x of diagonal [BD] in cm is an integer. How many different values can x take?",
        "Im Viereck ABCD (Abbildung) gilt |AB| = {a}, |AD| = {b}, |BC| = {c} und |CD| = {d} cm. Die Länge x der Diagonalen [BD] in cm ist eine ganze Zahl. Wie viele verschiedene Werte kann x annehmen?"),
      T(["ABD üçgeninden {=abs(a-b)} &lt; x &lt; {=a+b}.", "BCD üçgeninden {=abs(c-d)} &lt; x &lt; {=c+d}.", "İkisi birlikte {lo} &lt; x &lt; {hi}; {x} tam sayı vardır."],
        ["From triangle ABD: {=abs(a-b)} &lt; x &lt; {=a+b}.", "From triangle BCD: {=abs(c-d)} &lt; x &lt; {=c+d}.", "Together {lo} &lt; x &lt; {hi}: {x} integers."],
        ["Aus Dreieck ABD: {=abs(a-b)} &lt; x &lt; {=a+b}.", "Aus Dreieck BCD: {=abs(c-d)} &lt; x &lt; {=c+d}.", "Zusammen {lo} &lt; x &lt; {hi}: {x} ganze Zahlen."])),
    // Kurgular: ortak köşegen, telden ikizkenar üçgen, beş çubuktan üçgenler, dört köy, iç noktanın uzaklık toplamı
    scenarios: [
      {},
      K({ P: { min: 14, max: 75 }, x: "ceil(P / 2) - 1 - floor(P / 4)", d1: "ceil(P / 2) - 1", d2: "ceil(P / 2) - ceil(P / 4)  + 1", d3: "floor(P / 3)", d4: "floor(P / 4)" }, [], "",
        T("{P} cm uzunluğundaki bir telin tamamı bükülerek kenar uzunlukları cm cinsinden tam sayı olan bir ikizkenar üçgen yapılacaktır (şekil). Birbirine eş olmayan kaç farklı üçgen yapılabilir? (Eşkenar üçgen de ikizkenar sayılır.)",
          "A wire {P} cm long is bent completely into an isosceles triangle with integer side lengths in cm (figure). How many non-congruent triangles can be made? (An equilateral triangle counts as isosceles.)",
          "Ein {P} cm langer Draht wird vollständig zu einem gleichschenkligen Dreieck mit ganzzahligen Seitenlängen (in cm) gebogen (Abbildung). Wie viele nicht kongruente Dreiecke sind möglich? (Ein gleichseitiges Dreieck zählt als gleichschenklig.)"),
        T(["Eş kenarlar s ise taban {P} − 2s olur; taban pozitif olmalı: s &lt; {=P/2}.", "Üçgen eşitsizliği: {P} − 2s &lt; 2s ⇒ s &gt; {=P/4}.", "s için {=floor(P/4)+1} ile {=ceil(P/2)-1} arası {x} tam sayı vardır."],
          ["With equal sides s the base is {P} − 2s, which must be positive: s &lt; {=P/2}.", "Triangle inequality: {P} − 2s &lt; 2s ⇒ s &gt; {=P/4}.", "s ranges from {=floor(P/4)+1} to {=ceil(P/2)-1}: {x} integers."],
          ["Sind die Schenkel s, ist die Basis {P} − 2s und muss positiv sein: s &lt; {=P/2}.", "Dreiecksungleichung: {P} − 2s &lt; 2s ⇒ s &gt; {=P/4}.", "s liegt zwischen {=floor(P/4)+1} und {=ceil(P/2)-1}: {x} ganze Zahlen."])),
      K({ a: { min: 2, max: 6 }, g1: { min: 1, max: 4 }, g2: { min: 1, max: 4 }, g3: { min: 1, max: 4 }, g4: { min: 1, max: 4 }, b: "a + g1", c: "b + g2", d: "c + g3", e: "d + g4",
        x: uclu(">"), d1: "10", d2: uclu(">="), d3: "10 - x", d4: "x + 2" }, ["x >= 2"], "",
        T("Uzunlukları şekilde verilen beş çubuktan üçü seçilip uç uca getirilerek üçgen yapılacaktır. Kaç farklı seçimle üçgen oluşur?",
          "Three of the five sticks whose lengths are shown are chosen and joined end to end to form a triangle. For how many choices is a triangle formed?",
          "Aus fünf Stäben mit den abgebildeten Längen werden drei gewählt und zu einem Dreieck gelegt. Bei wie vielen Auswahlen entsteht ein Dreieck?"),
        T(["Uzunluklar küçükten büyüğe: {a}, {b}, {c}, {d}, {e} cm.", "Toplam 10 üçlü vardır; her üçlüde yalnız iki kısa çubuğun toplamı en uzundan büyük mü diye bakılır.", "Koşulu sağlayan üçlü sayısı {x}."],
          ["In order: {a}, {b}, {c}, {d}, {e} cm.", "There are 10 triples; for each only check whether the two shorter sticks together exceed the longest.", "{x} triples satisfy this."],
          ["Der Größe nach: {a}, {b}, {c}, {d}, {e} cm.", "Es gibt 10 Tripel; jeweils prüft man nur, ob die beiden kürzeren zusammen länger als der längste sind.", "{x} Tripel erfüllen das."])),
      K({ a: { min: 15, max: 30 }, b: { min: 6, max: 11 }, c: { min: 6, max: 11 }, lo: "a - b - c", hi: "a + b + c", x: "hi - lo - 1", d1: "hi - 1", d2: "hi - lo + 1", d3: "hi - lo", d4: "2 * a - 1" }, ["lo >= 1", "b != c"], "",
        T("Dört köy arasında |AB| = {a} km, |BC| = {b} km ve |CD| = {c} km'lik düz yollar vardır; köylerden hiçbir üçü aynı doğru üzerinde değildir (şekil). A ile D arasındaki kuş uçuşu uzaklık km cinsinden bir tam sayı olduğuna göre bu uzaklık kaç farklı değer alabilir?",
          "Straight roads join four villages with |AB| = {a} km, |BC| = {b} km and |CD| = {c} km; no three villages lie on one line (figure). The straight-line distance from A to D in km is an integer. How many different values can it take?",
          "Vier Dörfer sind durch gerade Straßen mit |AB| = {a} km, |BC| = {b} km und |CD| = {c} km verbunden; keine drei Dörfer liegen auf einer Geraden (Abbildung). Die Luftlinie von A nach D in km ist eine ganze Zahl. Wie viele verschiedene Werte sind möglich?"),
        T(["|AD| yolların toplamından kısadır: |AD| &lt; {a} + {b} + {c} = {hi}.", "En uzun yol diğer ikisinden büyük olduğundan |AD| &gt; {a} − {b} − {c} = {lo}.", "{lo} &lt; |AD| &lt; {hi}; {x} tam sayı vardır."],
          ["|AD| is shorter than the whole route: |AD| &lt; {a} + {b} + {c} = {hi}.", "The longest road exceeds the other two, so |AD| &gt; {a} − {b} − {c} = {lo}.", "{lo} &lt; |AD| &lt; {hi}: {x} integers."],
          ["|AD| ist kürzer als der ganze Weg: |AD| &lt; {a} + {b} + {c} = {hi}.", "Die längste Straße übertrifft die beiden anderen, also |AD| &gt; {a} − {b} − {c} = {lo}.", "{lo} &lt; |AD| &lt; {hi}: {x} ganze Zahlen."])),
      K({ b: { min: 6, max: 16 }, c: { min: 6, max: 16 }, a: { min: 5, max: 18 }, P: "a + b + c", x: "b + c - a - 1", d1: "b + c - a + 1", d2: "b + c - 1", d3: "b + c - a", d4: "a - abs(b - c) - 1" }, ["a < b + c - 2", "a > abs(b - c) + 1", "b != c"], "",
        T("Çevresi {P} cm olan ABC üçgeninde |AB| = {c} cm ve |AC| = {b} cm'dir. P noktası üçgenin içindedir (şekil). |PB| + |PC| toplamı cm cinsinden bir tam sayı olduğuna göre bu toplam kaç farklı değer alabilir?",
          "Triangle ABC has perimeter {P} cm, |AB| = {c} cm and |AC| = {b} cm. Point P lies inside the triangle (figure). |PB| + |PC| in cm is an integer. How many different values can it take?",
          "Das Dreieck ABC hat den Umfang {P} cm, |AB| = {c} cm und |AC| = {b} cm. P liegt im Inneren (Abbildung). |PB| + |PC| ist in cm eine ganze Zahl. Wie viele verschiedene Werte sind möglich?"),
        T(["|BC| = {P} − {b} − {c} = {a} cm.", "P içeride olduğundan |BC| &lt; |PB| + |PC| &lt; |AB| + |AC|, yani {a} &lt; |PB| + |PC| &lt; {=b+c}.", "{x} tam sayı vardır."],
          ["|BC| = {P} − {b} − {c} = {a} cm.", "Since P is inside, |BC| &lt; |PB| + |PC| &lt; |AB| + |AC|, i.e. {a} &lt; |PB| + |PC| &lt; {=b+c}.", "That is {x} integers."],
          ["|BC| = {P} − {b} − {c} = {a} cm.", "Da P innen liegt: |BC| &lt; |PB| + |PC| &lt; |AB| + |AC|, also {a} &lt; |PB| + |PC| &lt; {=b+c}.", "Das sind {x} ganze Zahlen."])),
    ],
  });

  // ---------- 8) Tales / benzerlik (iki adım) ----------
  SEKIL["mat-9-tales-iki-adim"] = [
    (v, f) => {
      const s = f.svg(320, 200), y1 = 34, y3 = 166, y2 = y1 + (132 * v.p) / (v.p + v.q);
      [[y1, "d₁"], [y2, "d₂"], [y3, "d₃"]].forEach(([y, ad]) => s.add(f.line(24, y, 290, y), f.text(304, y, ad, { size: 12 })));
      const l = (y) => [110 - (y - y1) * 0.45, y], r = (y) => [176 + (y - y1) * 0.55, y];
      s.add(f.line(...l(14), ...l(188), "ln"), f.line(...r(14), ...r(188), "ln"));
      [[l(y1), "A", 10], [l(y2), "B", 10], [l(y3), "C", 10], [r(y1), "D", 10], [r(y2), "E", 10], [r(y3), "F", 10]].forEach(([p, ad, dx]) => s.add(f.dot(p[0], p[1], 3), f.text(p[0] + dx, p[1] - 10, ad, { size: 12, cls: "b" })));
      s.add(et(f, l((y1 + y2) / 2)[0] - 10, (y1 + y2) / 2, f.n(v.p) + " cm", { a: "end" }), et(f, l((y2 + y3) / 2)[0] - 10, (y2 + y3) / 2, f.n(v.q) + " cm", { a: "end" }));
      s.add(f.text(160, 194, "|DF| = " + f.n(v.w) + " cm", { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 220), top = 36, bot = 186, W = Math.min(220, 2.2 * v.w), U = (W * v.u) / v.w, n = v.n;
      const xl = (y) => 160 - (U + (W - U) * (y - top) / (bot - top)) / 2;
      s.add(f.line(xl(top), top, xl(bot), bot, "ln thick"), f.line(320 - xl(top), top, 320 - xl(bot), bot, "ln thick"));
      for (let i = 0; i <= n + 1; i++) { const y = top + ((bot - top) * i) / (n + 1); s.add(f.line(xl(y), y, 320 - xl(y), y, i === 0 || i === n + 1 ? "dash" : "ln")); }
      s.add(f.text(160, top - 14, f.n(v.u) + " cm", { size: 12 }), f.text(160, bot + 16, f.n(v.w) + " cm", { size: 12 }));
      return s;
    },
    (v, f) => {
      const T0 = f.ucgenKenar(v.a, v.b, v.c), A = T0.A, B = T0.B, C = T0.C, m = (P, Q, t) => [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])];
      return f.geoSahne({ noktalar: { A, B, C, D: m(A, B, 0.5), E: m(A, C, 0.5), F: m(A, B, 0.25), G: m(A, C, 0.25) }, dolgu: [["A", "B", "C"]], ust: [{ p: ["F", "G", "E", "D"], cls: "liq" }],
        kenarlar: [["D", "E"], ["F", "G"]], etiket: [{ s: ["B", "C"], et: f.n(v.a) + " cm" }], yazi: [], w: 320, h: 220, pad: 36,
        konum: { F: [-12, 0], D: [-12, 0], G: [12, 0], E: [12, 0] } });
    },
    (v, f) => {
      const s = f.svg(320, 230), yb = 196, k = 150 / v.V, W = 200, xl = (h) => 160 - (W / 2) * (1 - h / v.V), h1 = v.s, h2 = v.x0;
      s.add(f.poly([[xl(0), yb], [320 - xl(0), yb], [320 - xl(v.V * 0.85), yb - 150 * 0.85], [xl(v.V * 0.85), yb - 150 * 0.85]], "obj"));
      s.add(f.line(xl(h1), yb - k * h1, 320 - xl(h1), yb - k * h1, "ln"), f.line(xl(h2), yb - k * h2, 320 - xl(h2), yb - k * h2, "acc"));
      s.add(f.text(160, yb + 15, f.n(v.w0) + " cm", { size: 12 }), et(f, 160, yb - k * h1, f.n(v.w1) + " cm"), et(f, 160, yb - k * h2, f.n(v.w2) + " cm"));
      s.add(f.dimV(34, yb - k * h1, yb, f.n(v.s) + " cm", false));
      return s;
    },
    (v, f) => {
      const A = [0, 0], B = [10, 0], D = [3, 6], C = [13, 6], t = v.m / (v.m + v.n);
      const E = [D[0] + 10 * t, 6], F = [B[0] + (D[0] - B[0]) * (v.m + v.n) / (2 * v.m + v.n), (6 * (v.m + v.n)) / (2 * v.m + v.n)];
      return f.geoSahne({ noktalar: { A, B, C, D, E, F }, dolgu: [["A", "B", "C", "D"]], kenarlar: [["A", "E"], ["B", "D"]], isaret: ["F", "E"], konum: { F: [0, -15], E: [0, -13] }, w: 320, h: 200, pad: 34 });
    },
  ];
  add({
    id: "mat-9-tales-iki-adim", level: 3,
    ...K({ p: { min: 2, max: 7 }, q: { min: 3, max: 12 }, t: { min: 2, max: 6 }, w: "(p + q) * t", x: "(q - p) * t", d1: "p * t", d2: "q * t", d3: "q - p", d4: "w" }, ["q > p"], "cm",
      T("d₁ ∥ d₂ ∥ d₃ doğrularını iki kesen şekildeki gibi kesiyor. |AB| = {p} cm, |BC| = {q} cm ve |DF| = {w} cm olduğuna göre |EF| − |DE| kaç cm'dir?",
        "Two transversals cut the parallel lines d₁ ∥ d₂ ∥ d₃ as shown. If |AB| = {p} cm, |BC| = {q} cm and |DF| = {w} cm, what is |EF| − |DE| in cm?",
        "Zwei Geraden schneiden die Parallelen d₁ ∥ d₂ ∥ d₃ wie abgebildet. Mit |AB| = {p} cm, |BC| = {q} cm und |DF| = {w} cm: Wie groß ist |EF| − |DE| in cm?"),
      T(["Tales: |DE| / |EF| = |AB| / |BC| = {p} / {q}.", "|DE| + |EF| = {w} ⇒ |DE| = {=p*t} cm, |EF| = {=q*t} cm.", "|EF| − |DE| = {=q*t} − {=p*t} = {x} cm."],
        ["Intercept theorem: |DE| / |EF| = |AB| / |BC| = {p} / {q}.", "|DE| + |EF| = {w} ⇒ |DE| = {=p*t} cm, |EF| = {=q*t} cm.", "|EF| − |DE| = {=q*t} − {=p*t} = {x} cm."],
        ["Strahlensatz: |DE| / |EF| = |AB| / |BC| = {p} / {q}.", "|DE| + |EF| = {w} ⇒ |DE| = {=p*t} cm, |EF| = {=q*t} cm.", "|EF| − |DE| = {=q*t} − {=p*t} = {x} cm."])),
    // Kurgular: üç paralel ve iki kesen, merdiven basamakları, iç içe orta tabanlar, perspektif yol çizimi, paralelkenarda köşegen parçası
    scenarios: [
      {},
      K({ u: { min: 24, max: 40, step: 2 }, n: { min: 3, max: 7 }, k: { min: 2, max: 6, step: 2 }, w: "u + (n + 1) * k", x: "n * (u + w) / 2", d1: "n * w", d2: "n * u", d3: "(n + 2) * (u + w) / 2", d4: "n * (w - u) / 2" }, ["w <= 80", "x == floor(x)"], "cm",
        T("Yan kolları doğrusal olan bir merdivenin en üstünde genişlik {u} cm, en altında {w} cm'dir. Bu iki kesik çizgi arasına, birbirine ve onlara paralel {n} basamak eşit aralıklarla yerleştirilmiştir (şekil). {n} basamağın uzunlukları toplamı kaç cm'dir?",
          "A ladder with straight side rails is {u} cm wide at the very top and {w} cm at the very bottom. {n} rungs, parallel to each other and to these two lines, are fitted at equal spacing between the two dashed lines (figure). What is the total length of the {n} rungs, in cm?",
          "Eine Leiter mit geraden Holmen ist ganz oben {u} cm und ganz unten {w} cm breit. Zwischen den beiden gestrichelten Linien sind {n} parallele Sprossen in gleichen Abständen angebracht (Abbildung). Wie lang sind die {n} Sprossen zusammen (in cm)?"),
        T(["Tales gereği komşu basamaklar arası uzunluk farkı sabittir: ({w} − {u}) / {=n+1} = {k} cm.", "Basamaklar {=u+k} cm ile {=w-k} cm arasında düzenli artar; ortalaması ({u} + {w}) / 2 = {=(u+w)/2} cm.", "Toplam {n} · {=(u+w)/2} = {x} cm."],
          ["By the intercept theorem the lengths of neighbouring rungs differ by a constant ({w} − {u}) / {=n+1} = {k} cm.", "The rungs grow evenly from {=u+k} to {=w-k} cm; their mean is ({u} + {w}) / 2 = {=(u+w)/2} cm.", "Total {n} · {=(u+w)/2} = {x} cm."],
          ["Nach dem Strahlensatz unterscheiden sich benachbarte Längen konstant um ({w} − {u}) / {=n+1} = {k} cm.", "Die Sprossen wachsen gleichmäßig von {=u+k} bis {=w-k} cm; ihr Mittel ist ({u} + {w}) / 2 = {=(u+w)/2} cm.", "Zusammen {n} · {=(u+w)/2} = {x} cm."])),
      K({ a: { min: 16, max: 40, step: 4 }, b: { min: 16, max: 36, step: 4 }, c: { min: 16, max: 36, step: 4 }, x: "(3 * a + b + c) / 4", d1: "(a + b + c) / 2", d2: "(3 * a) / 4", d3: "(a + b + c) / 4", d4: "(3 * a) / 4 + (b + c) / 2" },
        ["a < b + c - 4", "b < a + c - 4", "c < a + b - 4"], "cm",
        T("ABC üçgeninde |BC| = {a}, |AC| = {b}, |AB| = {c} cm'dir. D ve E sırasıyla [AB] ile [AC]'nin, F ve G ise sırasıyla [AD] ile [AE]'nin orta noktalarıdır (şekil). Taralı FGED dörtgeninin çevresi kaç cm'dir?",
          "In triangle ABC, |BC| = {a}, |AC| = {b}, |AB| = {c} cm. D and E are the midpoints of [AB] and [AC], and F and G those of [AD] and [AE] (figure). What is the perimeter of the shaded quadrilateral FGED in cm?",
          "Im Dreieck ABC gilt |BC| = {a}, |AC| = {b}, |AB| = {c} cm. D und E sind die Mitten von [AB] und [AC], F und G die von [AD] und [AE] (Abbildung). Wie groß ist der Umfang des gefärbten Vierecks FGED in cm?"),
        T(["Orta tabanlar: |DE| = {a}/2 = {=a/2}, |FG| = |DE|/2 = {=a/4} cm.", "|FD| = |AB|/4 = {=c/4}, |GE| = |AC|/4 = {=b/4} cm.", "Çevre = {=a/2} + {=a/4} + {=c/4} + {=b/4} = {x} cm."],
          ["Midsegments: |DE| = {a}/2 = {=a/2}, |FG| = |DE|/2 = {=a/4} cm.", "|FD| = |AB|/4 = {=c/4}, |GE| = |AC|/4 = {=b/4} cm.", "Perimeter = {=a/2} + {=a/4} + {=c/4} + {=b/4} = {x} cm."],
          ["Mittellinien: |DE| = {a}/2 = {=a/2}, |FG| = |DE|/2 = {=a/4} cm.", "|FD| = |AB|/4 = {=c/4}, |GE| = |AC|/4 = {=b/4} cm.", "Umfang = {=a/2} + {=a/4} + {=c/4} + {=b/4} = {x} cm."])),
      K({ e: { min: 2, max: 5 }, s: { values: [4, 6, 8] }, r: { min: 4, max: 9 }, i: { min: 1, max: 3 }, w0: "e * r", w1: "w0 - e", V: "r * s", w2: "w0 - e * (i + 1)", x0: "s * (i + 1)", x: "x0",
        d1: "V", d2: "V - x", d3: "s * w2 / w1", d4: "s * (w0 - w2) / w1" }, ["w2 > 0", "V <= 60", "abs(d3 * 100 - round(d3 * 100)) < 0.000001", "abs(d4 * 100 - round(d4 * 100)) < 0.000001"], "cm",
        T("Bir ressam, kenarları ufukta birleşen düz bir yol çiziyor. Yolun çizimdeki genişliği alt kenarda {w0} cm, bunun {s} cm yukarısında {w1} cm'dir; yol kenarları doğrusaldır ve genişlik çizgileri alt kenara paraleldir (şekil). Genişliği {w2} cm olan çizgi alt kenardan kaç cm yukarıdadır?",
          "A painter draws a straight road whose edges meet on the horizon. In the drawing the road is {w0} cm wide at the bottom and {w1} cm wide {s} cm higher; the edges are straight and the width lines are parallel to the bottom (figure). How many cm above the bottom is the line where the road is {w2} cm wide?",
          "Eine Malerin zeichnet eine gerade Straße, deren Ränder sich am Horizont treffen. In der Zeichnung ist sie unten {w0} cm und {s} cm höher {w1} cm breit; die Ränder sind gerade, die Breitenlinien parallel zum unteren Rand (Abbildung). Wie viele cm über dem unteren Rand ist sie {w2} cm breit?"),
        T(["Genişlik {s} cm'de {w0} − {w1} = {e} cm azalıyor; kenarlar {=w0*s/e} cm yukarıda birleşir.", "Birleşme noktasından uzaklık genişlikle orantılıdır: {w2} cm için {=w2*s/e} cm.", "Alt kenardan yükseklik {V} − {=w2*s/e} = {x} cm."],
          ["The width shrinks by {w0} − {w1} = {e} cm over {s} cm, so the edges meet {=w0*s/e} cm up.", "Distance from the meeting point is proportional to width: {=w2*s/e} cm for {w2} cm.", "Height above the bottom {V} − {=w2*s/e} = {x} cm."],
          ["Die Breite nimmt auf {s} cm um {w0} − {w1} = {e} cm ab; die Ränder treffen sich {=w0*s/e} cm höher.", "Der Abstand vom Treffpunkt ist zur Breite proportional: für {w2} cm sind es {=w2*s/e} cm.", "Höhe über dem unteren Rand {V} − {=w2*s/e} = {x} cm."])),
      K({ m: { min: 1, max: 5 }, n: { min: 1, max: 5 }, k: { min: 1, max: 6 }, dg: "(2 * m + n) * k", x: "(m + n) * k", d1: "m * k", d2: "n * k", d3: "dg - k", d4: "dg / 2" }, ["m != n", "gcd(m, n) == 1", "dg >= 10", "dg <= 60"], "cm",
        T("ABCD paralelkenarında E noktası [DC] üzerindedir ve |DE| : |EC| = {m} : {n} olarak veriliyor. [AE] ile [BD] köşegeni F noktasında kesişiyor (şekil). |BD| = {dg} cm olduğuna göre |BF| kaç cm'dir?",
          "In parallelogram ABCD, point E lies on [DC] with |DE| : |EC| = {m} : {n}. [AE] meets the diagonal [BD] at F (figure). If |BD| = {dg} cm, how long is |BF| in cm?",
          "Im Parallelogramm ABCD liegt E auf [DC] mit |DE| : |EC| = {m} : {n}. [AE] schneidet die Diagonale [BD] in F (Abbildung). Wie lang ist |BF| in cm, wenn |BD| = {dg} cm ist?"),
        T(["|DE| : |DC| = {m} : {=m+n} ve |AB| = |DC|.", "ABF ~ EDF olduğundan |BF| : |FD| = |AB| : |DE| = {=m+n} : {m}.", "|BF| = {dg} · {=m+n} / {=2*m+n} = {x} cm."],
          ["|DE| : |DC| = {m} : {=m+n} and |AB| = |DC|.", "Since ABF ~ EDF, |BF| : |FD| = |AB| : |DE| = {=m+n} : {m}.", "|BF| = {dg} · {=m+n} / {=2*m+n} = {x} cm."],
          ["|DE| : |DC| = {m} : {=m+n} und |AB| = |DC|.", "Da ABF ~ EDF, gilt |BF| : |FD| = |AB| : |DE| = {=m+n} : {m}.", "|BF| = {dg} · {=m+n} / {=2*m+n} = {x} cm."])),
    ],
  });

  // ---------- 9) Özel üçgenler: yargılar ----------
  const ucl = (i, hangi) => `pick(${i}, ${[[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]].map((t) => t[hangi]).join(", ")})`;
  const IZ = [[5, 6, 4], [5, 8, 3], [10, 12, 8], [10, 16, 6], [13, 10, 12], [13, 24, 5], [17, 16, 15], [17, 30, 8], [25, 14, 24], [25, 48, 7], [15, 18, 12], [26, 20, 24]];
  const RT = [[6, 8, 10], [12, 16, 20], [9, 12, 15], [15, 20, 25], [7, 24, 25], [18, 24, 30], [30, 40, 50], [14, 48, 50], [21, 28, 35], [24, 32, 40]];
  const pk = (dizi, h, i = "i") => `pick(${i}, ${dizi.map((t) => t[h]).join(", ")})`;
  const F3 = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y = (...t) => t.map(([tr, en, de], i) => ({ truth: `s${i + 1} == 1`, text: T(tr, en, de) }));
  SEKIL["mat-9-ozel-ucgen-yargi"] = [
    (v, f) => {
      const s = f.svg(320, 180), mx = Math.max(v.cK, v.cL, v.cM), k = 190 / mx;
      [["K", v.aK, v.bK, v.cK], ["L", v.aL, v.bL, v.cL], ["M", v.aM, v.bM, v.cM]].forEach(([ad, a, b, c], i) => {
        const y = 14 + i * 58;
        s.add(f.text(14, y + 18, ad, { cls: "b", size: 13 }));
        [a, b, c].forEach((u, j) => { const yy = y + j * 16; s.add(f.rect(34, yy, k * u, 8, "wire", 3), f.text(42 + k * u, yy + 4, f.n(u) + " cm", { size: 11, a: "start" })); });
      });
      return s;
    },
    (v, f) => f.geoSahne({ noktalar: { A: [v.b / 2, v.h], B: [0, 0], C: [v.b, 0] }, dolgu: [["A", "B", "C"]], esit: [{ s: ["A", "B"] }, { s: ["A", "C"] }],
      etiket: [{ s: ["A", "B"], et: f.n(v.s) + " cm" }, { s: ["B", "C"], et: f.n(v.b) + " cm" }], w: 320, h: 200, pad: 38 }),
    (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [v.a, 0], C: [0, v.b], M: [v.a / 2, v.b / 2] }, dolgu: [["A", "B", "C"]], kenarlar: [["A", "M"]], isaret: ["M"],
      acilar: [{ k: ["B", "A", "C"], dik: true }], esit: [{ s: ["B", "M"] }, { s: ["M", "C"] }], etiket: [{ s: ["A", "B"], et: f.n(v.a) + " cm" }, { s: ["A", "C"], et: f.n(v.b) + " cm" }], konum: { M: [10, -9] }, w: 320, h: 210, pad: 40 }),
    (v, f) => {
      const T0 = f.ucgenKenar(v.a, v.b, v.c), D = [(v.c * v.a) / (v.b + v.c), 0];
      return f.geoSahne({ noktalar: { A: T0.A, B: T0.B, C: T0.C, D }, dolgu: [["A", "B", "C"]], kenarlar: [["A", "D"]], isaret: ["D"],
        acilar: [{ k: ["B", "A", "D"], r: 26 }, { k: ["D", "A", "C"], r: 32 }],
        etiket: [{ s: ["A", "B"], et: f.n(v.c) + " cm" }, { s: ["A", "C"], et: f.n(v.b) + " cm" }, { s: ["B", "C"], et: "|BC| = " + f.n(v.a) + " cm", uzak: 32 }], konum: { D: [0, 13] }, w: 320, h: 250, pad: 52 });
    },
    (v, f) => {
      const yar = v.S / (v.m * 0.94), A = [v.m * 0.342, v.m * 0.94], B = [-yar, 0], C = [yar, 0], m = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
      return f.geoSahne({ noktalar: { A, B, C, D: m(B, C), E: m(A, C), F: m(A, B), G: [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3] }, dolgu: [["A", "B", "C"]],
        kenarlar: [["A", "D"], ["B", "E"], ["C", "F"]], isaret: ["G"], konum: { G: [-6, -20], F: [-14, -4], E: [14, -4], D: [0, 13] },
        yazi: [{ p: [0, -v.m * 0.3], et: "|AD| = " + f.n(v.m) + " cm, A(ABC) = " + f.n(v.S) + " cm²" }], w: 320, h: 240, pad: 32 });
    },
  ];
  const NK = ["Şekle göre aşağıdaki yargılardan hangileri doğrudur?", "According to the figure, which of the statements are true?", "Welche Aussagen sind laut Abbildung wahr?"];
  add({
    id: "mat-9-ozel-ucgen-yargi", level: 2, type: "statements",
    vars: { ...F3, i: { min: 0, max: 6 }, j: { min: 0, max: 6 }, h: { min: 0, max: 6 }, o1: { values: [-1, 1] }, o2: { values: [-1, 0] }, o3: { values: [0, 1] },
      aK: ucl("i + 1", 0), bK: ucl("i + 1", 1), cK: `${ucl("i + 1", 2)} + if(s1 == 1, 0, o1)`,
      aL: ucl("j + 1", 0), bL: ucl("j + 1", 1), cL: `${ucl("j + 1", 2)} + if(s2 == 1, 1, o2)`,
      aM: ucl("h + 1", 0), bM: ucl("h + 1", 1), cM: `${ucl("h + 1", 2)} + if(s3 == 1, -1, o3)` },
    where: ["i != j", "j != h", "i != h"],
    text: T("K, L ve M üçgenlerinin kenarları şekildeki çubuklar gibidir. " + NK[0], "The sides of triangles K, L and M are the sticks shown. " + NK[1], "Die Seiten der Dreiecke K, L und M sind die abgebildeten Stäbe. " + NK[2]),
    statements: Y(
      ["K üçgeni dik üçgendir.", "Triangle K is a right triangle.", "Dreieck K ist rechtwinklig."],
      ["L üçgeni geniş açılıdır.", "Triangle L is obtuse.", "Dreieck L ist stumpfwinklig."],
      ["M üçgeni dar açılıdır.", "Triangle M is acute.", "Dreieck M ist spitzwinklig."]),
    steps: {
      tr: ["En uzun kenarın karesi, diğer iki kenarın kareleri toplamıyla karşılaştırılır: eşitse dik, büyükse geniş, küçükse dar açılıdır.", "K: {=cK*cK} ile {=aK*aK+bK*bK}; L: {=cL*cL} ile {=aL*aL+bL*bL}; M: {=cM*cM} ile {=aM*aM+bM*bM}."],
      en: ["Compare the square of the longest side with the sum of the other squares: equal means right, larger obtuse, smaller acute.", "K: {=cK*cK} vs {=aK*aK+bK*bK}; L: {=cL*cL} vs {=aL*aL+bL*bL}; M: {=cM*cM} vs {=aM*aM+bM*bM}."],
      de: ["Das Quadrat der längsten Seite mit der Summe der anderen vergleichen: gleich heißt rechtwinklig, größer stumpf, kleiner spitz.", "K: {=cK*cK} zu {=aK*aK+bK*bK}; L: {=cL*cL} zu {=aL*aL+bL*bL}; M: {=cM*cM} zu {=aM*aM+bM*bM}."],
    },
    // Kurgular: üç çubuk üçlüsü, ikizkenar üçgende yükseklik, hipotenüs kenarortayı, açıortay, ağırlık merkezi
    scenarios: [
      {},
      { vars: { ...F3, i: { min: 1, max: 12 }, s: pk(IZ, 0), b: pk(IZ, 1), h: pk(IZ, 2), c1: "if(s1 == 1, h, h + 2)", c2: "if(s2 == 1, b * h / 2, b * h)", genis: "if(b * b > 2 * s * s, 1, 0)", g: "if(s3 == 1, genis, 1 - genis)" }, where: [],
        text: T("|AB| = |AC| olan ABC ikizkenar üçgeni şekilde verilmiştir. " + NK[0], "The isosceles triangle ABC with |AB| = |AC| is shown. " + NK[1], "Abgebildet ist das gleichschenklige Dreieck ABC mit |AB| = |AC|. " + NK[2]),
        statements: Y(
          ["[BC] kenarına ait yükseklik {c1} cm'dir.", "The height to [BC] is {c1} cm.", "Die Höhe auf [BC] ist {c1} cm."],
          ["Üçgenin alanı {c2} cm²'dir.", "The area of the triangle is {c2} cm².", "Die Fläche des Dreiecks ist {c2} cm²."],
          ["A açısı {if:g==1|geniş|dar} açıdır.", "Angle A is {if:g==1|obtuse|acute}.", "Der Winkel bei A ist {if:g==1|stumpf|spitz}."]),
        steps: {
          tr: ["İkizkenar üçgende yükseklik tabanı ortalar: h² = {=s*s} − {=(b/2)*(b/2)} ⇒ h = {h} cm.", "Alan = {b} · {h} / 2 = {=b*h/2} cm².", "{=b*b} ile {=2*s*s} karşılaştırılır: A açısı {if:genis==1|geniş|dar} açıdır."],
          en: ["The height of an isosceles triangle halves the base: h² = {=s*s} − {=(b/2)*(b/2)} ⇒ h = {h} cm.", "Area = {b} · {h} / 2 = {=b*h/2} cm².", "Compare {=b*b} with {=2*s*s}: angle A is {if:genis==1|obtuse|acute}."],
          de: ["Die Höhe im gleichschenkligen Dreieck halbiert die Basis: h² = {=s*s} − {=(b/2)*(b/2)} ⇒ h = {h} cm.", "Fläche = {b} · {h} / 2 = {=b*h/2} cm².", "{=b*b} mit {=2*s*s} vergleichen: Der Winkel bei A ist {if:genis==1|stumpf|spitz}."],
        } },
      { vars: { ...F3, i: { min: 1, max: 10 }, a: pk(RT, 0), b: pk(RT, 1), c: pk(RT, 2), c1: "if(s1 == 1, c / 2, (a + b) / 2)", c2: "if(s2 == 1, a * b / c, c / 2)", c3: "if(s3 == 1, a + c, a + b)" }, where: ["abs(c1 - c2) >= 0.01 or s1 == 1 or s2 == 1"],
        text: T("A açısı 90° olan ABC üçgeninde M noktası [BC] kenarının orta noktasıdır (şekil). " + NK[0], "In triangle ABC with a right angle at A, M is the midpoint of [BC] (figure). " + NK[1], "Im Dreieck ABC mit rechtem Winkel bei A ist M die Mitte von [BC] (Abbildung). " + NK[2]),
        statements: Y(
          ["|AM| = {c1} cm'dir.", "|AM| = {c1} cm.", "|AM| = {c1} cm."],
          ["A köşesinden [BC] kenarına inilen dikmenin uzunluğu {c2} cm'dir.", "The perpendicular from A to [BC] is {c2} cm long.", "Das Lot von A auf [BC] ist {c2} cm lang."],
          ["ABM üçgeninin çevresi {c3} cm'dir.", "The perimeter of triangle ABM is {c3} cm.", "Der Umfang des Dreiecks ABM ist {c3} cm."]),
        steps: {
          tr: ["|BC|² = {=a*a} + {=b*b} ⇒ |BC| = {c} cm; hipotenüs kenarortayı |AM| = {=c/2} cm.", "Yükseklik: {a} · {b} / {c} = {=a*b/c} cm.", "ABM çevresi = {a} + {=c/2} + {=c/2} = {=a+c} cm."],
          en: ["|BC|² = {=a*a} + {=b*b} ⇒ |BC| = {c} cm; the median to the hypotenuse is |AM| = {=c/2} cm.", "Height: {a} · {b} / {c} = {=a*b/c} cm.", "Perimeter of ABM = {a} + {=c/2} + {=c/2} = {=a+c} cm."],
          de: ["|BC|² = {=a*a} + {=b*b} ⇒ |BC| = {c} cm; die Seitenhalbierende zur Hypotenuse ist |AM| = {=c/2} cm.", "Höhe: {a} · {b} / {c} = {=a*b/c} cm.", "Umfang ABM = {a} + {=c/2} + {=c/2} = {=a+c} cm."],
        } },
      { vars: { ...F3, m: { min: 2, max: 5 }, n: { min: 2, max: 5 }, u: { min: 2, max: 5 }, w: { min: 1, max: 4 }, c: "m * u", b: "n * u", a: "(m + n) * w", c1: "if(s1 == 1, m * w, n * w)", p: "if(s2 == 1, m, n)", q: "if(s2 == 1, n, m)" },
        where: ["gcd(m, n) == 1", "m != n", "w < u", "a > abs(b - c) + 1"],
        text: T("ABC üçgeninde [AD], A açısının açıortayıdır (şekil). " + NK[0], "In triangle ABC, [AD] bisects angle A (figure). " + NK[1], "Im Dreieck ABC halbiert [AD] den Winkel bei A (Abbildung). " + NK[2]),
        statements: Y(
          ["|BD| = {c1} cm'dir.", "|BD| = {c1} cm.", "|BD| = {c1} cm."],
          ["ABD üçgeninin alanının ACD üçgeninin alanına oranı {p}/{q} olur.", "The ratio of the area of ABD to that of ACD is {p}/{q}.", "Das Verhältnis der Flächen von ABD und ACD ist {p}/{q}."],
          ["{if:s3==1|D noktasının [AB] ve [AC] kenarlarına uzaklıkları eşittir.|D noktası [BC] kenarının orta noktasıdır.}", "{if:s3==1|D is equidistant from the sides [AB] and [AC].|D is the midpoint of [BC].}", "{if:s3==1|D hat von den Seiten [AB] und [AC] denselben Abstand.|D ist die Mitte von [BC].}"]),
        steps: {
          tr: ["Açıortay teoremi: |BD| / |DC| = |AB| / |AC| = {c}/{b} = {m}/{n} ⇒ |BD| = {=m*w} cm.", "Aynı yükseklikli üçgenlerin alan oranı taban oranıdır: {m}/{n}.", "Açıortay üzerindeki nokta iki kenara eşit uzaklıktadır; {c} ≠ {b} olduğundan D orta nokta değildir."],
          en: ["Angle bisector theorem: |BD| / |DC| = |AB| / |AC| = {c}/{b} = {m}/{n} ⇒ |BD| = {=m*w} cm.", "Triangles with the same height have areas in the ratio of their bases: {m}/{n}.", "A point on the bisector is equidistant from both sides; as {c} ≠ {b}, D is not the midpoint."],
          de: ["Winkelhalbierendensatz: |BD| / |DC| = |AB| / |AC| = {c}/{b} = {m}/{n} ⇒ |BD| = {=m*w} cm.", "Bei gleicher Höhe verhalten sich die Flächen wie die Grundseiten: {m}/{n}.", "Ein Punkt der Winkelhalbierenden hat von beiden Seiten denselben Abstand; da {c} ≠ {b}, ist D nicht die Mitte."],
        } },
      { vars: { ...F3, m: { min: 6, max: 24, step: 3 }, S: { min: 24, max: 576, step: 12 }, c1: "if(s1 == 1, 2 * m / 3, m / 2)", c2: "if(s2 == 1, S / 3, S / 2)", c3: "if(s3 == 1, S / 4, S / 2)" }, where: ["S >= 0.6 * m * m", "S <= 0.9 * m * m", "floor(2 * m / 3) == 2 * m / 3"],
        text: T("ABC üçgeninde D, E ve F kenarların orta noktaları, G ağırlık merkezidir (şekil). " + NK[0], "In triangle ABC, D, E and F are the midpoints of the sides and G is the centroid (figure). " + NK[1], "Im Dreieck ABC sind D, E, F die Seitenmitten und G der Schwerpunkt (Abbildung). " + NK[2]),
        statements: Y(
          ["|AG| = {c1} cm'dir.", "|AG| = {c1} cm.", "|AG| = {c1} cm."],
          ["GBC üçgeninin alanı {c2} cm²'dir.", "The area of triangle GBC is {c2} cm².", "Die Fläche des Dreiecks GBC ist {c2} cm²."],
          ["DEF üçgeninin alanı {c3} cm²'dir.", "The area of triangle DEF is {c3} cm².", "Die Fläche des Dreiecks DEF ist {c3} cm²."]),
        steps: {
          tr: ["Ağırlık merkezi kenarortayı 2 : 1 böler: |AG| = 2 · {m} / 3 = {=2*m/3} cm.", "G ile köşeler üçgeni üç eşit alana ayırır: A(GBC) = {S}/3 = {=S/3} cm².", "Orta noktaları birleştiren üçgen dört eş parçadan biridir: A(DEF) = {S}/4 = {=S/4} cm²."],
          en: ["The centroid divides a median 2 : 1: |AG| = 2 · {m} / 3 = {=2*m/3} cm.", "G and the vertices split the triangle into three equal areas: A(GBC) = {S}/3 = {=S/3} cm².", "The midpoint triangle is one of four congruent parts: A(DEF) = {S}/4 = {=S/4} cm²."],
          de: ["Der Schwerpunkt teilt die Seitenhalbierende 2 : 1: |AG| = 2 · {m} / 3 = {=2*m/3} cm.", "G und die Ecken teilen das Dreieck in drei gleich große Flächen: A(GBC) = {S}/3 = {=S/3} cm².", "Das Mittendreieck ist eines von vier kongruenten Teilen: A(DEF) = {S}/4 = {=S/4} cm²."],
        } },
    ],
  });
})();
