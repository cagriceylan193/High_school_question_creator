// MATEMATİK · 9. sınıf, cebirsel modelleme ve özdeşlikler (şekilli): iki adımlı denklem-eşitsizlik, özdeşliklerle
// ters problemler ve açık uçlu alan modelleri (#306). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-cebir-model-zor.js bilinmeyeni deneyerek
// ve alanları birim parçalar/koordinatlarla ölçerek bağımsız hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, answer, text, solution, ...(extra || {}) });
  const kismi = (...t) => [{ points: 1, text: L3(...t) }];
  const metin = (text, model, rubrik) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubrik.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const giris = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, topic: "mat-cebir", ...t }));
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });

  // ---------- 4) Denklem / eşitsizlik, iki adım ----------
  SEKIL["mat-9-denklem-model-zor"] = [
    (v, f) => {
      const s = f.svg(320, 208), k = 150 / (v.x0 + 2 * v.w), O = (320 - 150) / 2, out = 150, in_ = k * v.x0;
      s.add(f.rect(O, 14, out, out, "obj"), f.rect(O + k * v.w, 14 + k * v.w, in_, in_, "liq"));
      s.add(f.dimH(O + k * v.w, O + k * v.w + in_, 14 + out / 2, "x", true));
      s.add(f.dimH(O, O + k * v.w, 180, f.n(v.w) + " cm", true));
      return s;
    },
    (v, f) => {
      // ölçekli üçgen: tabandaki açılar A ve B
      const A = v.A, B = v.B, C = 180 - A - B, s = f.svg(320, 222), rad = Math.PI / 180;
      const c = 1, b = Math.sin(B * rad) / Math.sin(C * rad);
      const P = [[0, 0], [c, 0], [b * Math.cos(A * rad), b * Math.sin(A * rad)]];
      const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), k = Math.min(250 / (Math.max(...xs) - Math.min(...xs)), 150 / Math.max(...ys));
      const ox = 160 - (k * (Math.max(...xs) + Math.min(...xs))) / 2;
      const Q = P.map((p) => [ox + k * p[0], 180 - k * p[1]]), G = [(Q[0][0] + Q[1][0] + Q[2][0]) / 3, (Q[0][1] + Q[1][1] + Q[2][1]) / 3];
      s.add(f.poly(Q, "obj"));
      const ad = ["A", "B", "C"];
      Q.forEach((q, i) => { const d = Math.hypot(q[0] - G[0], q[1] - G[1]); s.add(et(f, q[0] + (14 * (q[0] - G[0])) / d, q[1] + (14 * (q[1] - G[1])) / d, ad[i], { cls: "b" })); });
      s.add(f.text(160, 212, "A: (2x + " + f.n(v.a) + ")°, B: (x + " + f.n(v.b) + ")°, C: (3x − " + f.n(v.c) + ")°", { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 180), W = v.x0 + v.b, H = v.x0 + v.e, k = Math.min(180 / W, 110 / H), x0 = 160 - (k * W) / 2, y0 = 30;
      s.add(f.rect(x0, y0, k * W, k * H, "obj"));
      s.add(f.text(x0 + (k * W) / 2, y0 - 12, "3x − " + f.n(v.a), { size: 12 }), f.text(x0 + (k * W) / 2, y0 + k * H + 14, "x + " + f.n(v.b), { size: 12 }));
      s.add(f.text(x0 + k * W + 8, y0 + (k * H) / 2, "x + " + f.n(v.e), { size: 12, a: "start" }));
      [["A", x0 - 9, y0 + k * H + 6], ["B", x0 + k * W + 9, y0 + k * H + 6], ["C", x0 + k * W + 9, y0 - 6], ["D", x0 - 9, y0 - 6]].forEach((p) => s.add(f.text(p[1], p[2], p[0], { size: 12, cls: "b" })));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 170), W = v.xm + v.a, H = v.xm, k = Math.min(230 / W, 100 / H), x0 = 160 - (k * W) / 2, y0 = 20;
      s.add(f.rect(x0, y0, k * W, k * H, "liq"), f.rect(x0, y0, k * W, k * H, "ln"));
      for (let i = 0; i <= 10; i++) s.add(f.circle(x0 + (k * W * i) / 10, y0, 2.5, "dot"), f.circle(x0 + (k * W * i) / 10, y0 + k * H, 2.5, "dot"));
      s.add(f.text(x0 + (k * W) / 2, y0 + k * H + 16, "(x + " + f.n(v.a) + ") m", { size: 12 }), f.text(x0 + k * W + 8, y0 + (k * H) / 2, "x m", { size: 12, a: "start" }));
      s.add(f.text(160, 154, L(f, "Tel: ", "Wire: ", "Draht: ") + f.n(v.Lm) + " m", { size: 12, cls: "b" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 130), p = [v.x0, 2 * v.x0 - v.a, v.x0 + v.b], T0 = v.Lc, k = 290 / T0;
      let x = 15;
      const ad = ["x", "2x − " + f.n(v.a), "x + " + f.n(v.b)];
      p.forEach((len, i) => {
        s.add(f.rect(x, 40, k * len, 18, i % 2 ? "liq" : "obj"));
        s.add(f.text(x + (k * len) / 2, i % 2 ? 76 : 24, ad[i], { size: 12, cls: "b" }));
        x += k * len;
      });
      s.add(f.dimH(15, 305, 96, f.n(T0) + " cm", true));
      return s;
    },
  ];
  add({
    id: "mat-9-denklem-model-zor", level: 3,
    ...K({ x0: { min: 4, max: 12 }, w: { min: 1, max: 5 }, P: "8 * (x0 + w)", x: "(x0 + 2 * w) * (x0 + 2 * w)", d1: "(x0 + w) * (x0 + w)", d2: "x0 * x0", d3: "(x0 + 3 * w) * (x0 + 3 * w)", d4: "4 * (x0 + 2 * w)" }, [],
      T("Kenar uzunluğu x cm olan karenin çevresine her yanda {w} cm genişliğinde bir çerçeve eklenerek daha büyük bir kare elde ediliyor (şekil). İki karenin çevreleri toplamı {P} cm olduğuna göre büyük karenin alanı kaç cm²'dir?",
        "A frame {w} cm wide is added on every side of a square with side x cm, giving a larger square (figure). The perimeters of the two squares total {P} cm. What is the area of the larger square in cm²?",
        "Um ein Quadrat mit der Seitenlänge x cm wird an jeder Seite ein {w} cm breiter Rahmen angebracht; so entsteht ein größeres Quadrat (Abbildung). Die Umfänge beider Quadrate ergeben zusammen {P} cm. Wie groß ist die Fläche des großen Quadrats in cm²?"),
      T(["Büyük karenin kenarı x + {=2*w}; 4x + 4(x + {=2*w}) = {P}.", "8x + {=8*w} = {P} ⇒ x = {x0}.", "Alan: ({x0} + {=2*w})² = {x} cm²."],
        ["The larger side is x + {=2*w}; 4x + 4(x + {=2*w}) = {P}.", "8x + {=8*w} = {P} ⇒ x = {x0}.", "Area: ({x0} + {=2*w})² = {x} cm²."],
        ["Die große Seite ist x + {=2*w}; 4x + 4(x + {=2*w}) = {P}.", "8x + {=8*w} = {P} ⇒ x = {x0}.", "Fläche: ({x0} + {=2*w})² = {x} cm²."])),
    // Kurgular: iç içe kareler, üçgen açıları, dikdörtgende karşılıklı kenar, tel eşitsizliği, üç parçalı çubuk
    scenarios: [
      {},
      K({ x0: { min: 20, max: 35 }, a: { min: 5, max: 25 }, c: { min: 5, max: 20 }, b: "180 - 6 * x0 - a + c", A: "2 * x0 + a", B: "x0 + b", C: "3 * x0 - c", x: "max(A, B, C)", d1: "x0", d2: "min(A, B, C)", d3: "A + B + C - max(A, B, C) - min(A, B, C)", d4: "180 - max(A, B, C)" }, ["b >= 2", "b <= 40", "A != B", "B != C", "A != C", "A < 130", "C > 25", "B > 25"],
        T("Bir ABC üçgeninde A, B ve C açılarının ölçüleri sırasıyla (2x + {a})°, (x + {b})° ve (3x − {c})° olarak veriliyor (şekil). Üçgenin en büyük açısı kaç derecedir?",
          "In triangle ABC the angles A, B and C measure (2x + {a})°, (x + {b})° and (3x − {c})° (figure). What is the size of the largest angle, in degrees?",
          "Im Dreieck ABC messen die Winkel A, B und C (2x + {a})°, (x + {b})° und (3x − {c})° (Abbildung). Wie groß ist der größte Winkel in Grad?"),
        T(["İç açılar toplamı 180°: 6x{if:a+b-c == 0||{if:a+b-c > 0| + {=a+b-c}| − {=c-a-b}}} = 180.", "x = {x0}.", "Açılar {A}°, {B}°, {C}°; en büyüğü {x}°."],
          ["Angle sum 180°: 6x{if:a+b-c == 0||{if:a+b-c > 0| + {=a+b-c}| − {=c-a-b}}} = 180.", "x = {x0}.", "The angles are {A}°, {B}°, {C}°; the largest is {x}°."],
          ["Winkelsumme 180°: 6x{if:a+b-c == 0||{if:a+b-c > 0| + {=a+b-c}| − {=c-a-b}}} = 180.", "x = {x0}.", "Die Winkel sind {A}°, {B}°, {C}°; der größte ist {x}°."])),
      K({ x0: { min: 4, max: 12 }, b: { min: 1, max: 9 }, a: "2 * x0 - b", e: { min: 1, max: 7 }, x: "(x0 + b) * (x0 + e)", d1: "2 * (x0 + b + x0 + e)", d2: "(x0 + b) * x0", d3: "x0 * (x0 + e)", d4: "(x0 + b) + (x0 + e)" }, ["a >= 1", "a != b"],
        T("ABCD dikdörtgeninde |AB| = x + {b}, |CD| = 3x − {a} ve |BC| = x + {e} cm'dir (şekil). Dikdörtgenin alanı kaç cm²'dir?",
          "In rectangle ABCD, |AB| = x + {b}, |CD| = 3x − {a} and |BC| = x + {e} (in cm, figure). What is the area of the rectangle in cm²?",
          "Im Rechteck ABCD gilt |AB| = x + {b}, |CD| = 3x − {a} und |BC| = x + {e} (in cm, Abbildung). Wie groß ist die Fläche in cm²?"),
        T(["Karşılıklı kenarlar eşit: 3x − {a} = x + {b} ⇒ x = {x0}.", "|AB| = {=x0+b}, |BC| = {=x0+e}.", "Alan = {=x0+b} · {=x0+e} = {x} cm²."],
          ["Opposite sides are equal: 3x − {a} = x + {b} ⇒ x = {x0}.", "|AB| = {=x0+b}, |BC| = {=x0+e}.", "Area = {=x0+b} · {=x0+e} = {x} cm²."],
          ["Gegenseiten sind gleich lang: 3x − {a} = x + {b} ⇒ x = {x0}.", "|AB| = {=x0+b}, |BC| = {=x0+e}.", "Fläche = {=x0+b} · {=x0+e} = {x} cm²."])),
      K({ xm: { min: 5, max: 14 }, a: { min: 2, max: 9 }, r: { min: 0, max: 3 }, Lm: "4 * xm + 2 * a + r", x: "xm * (xm + a)", d1: "(xm + 1) * (xm + 1 + a)", d2: "floor(Lm / 4) * (floor(Lm / 4) + a)", d3: "floor(Lm / 2 - a) * (floor(Lm / 2 - a) + a)", d4: "2 * (2 * xm + a)" }, [],
        T("Kenarları x m ve (x + {a}) m olan dikdörtgen bir bahçenin çevresine bir sıra tel çekilecektir. Elde {Lm} m tel vardır ve x bir tam sayıdır (şekil). Bahçenin alanı en çok kaç m² olabilir?",
          "A rectangular garden with sides x m and (x + {a}) m is to be fenced with one row of wire. {Lm} m of wire is available and x is an integer (figure). What is the largest possible area of the garden in m²?",
          "Ein rechteckiger Garten mit den Seiten x m und (x + {a}) m soll mit einer Reihe Draht eingezäunt werden. Es stehen {Lm} m Draht zur Verfügung, x ist ganzzahlig (Abbildung). Wie groß kann die Gartenfläche höchstens sein (in m²)?"),
        T(["Çevre telden uzun olamaz: 2(2x + {a}) ≤ {Lm}.", "4x ≤ {=Lm-2*a} ⇒ en büyük tam sayı x = {xm}.", "Alan: {xm} · {=xm+a} = {x} m²."],
          ["The perimeter cannot exceed the wire: 2(2x + {a}) ≤ {Lm}.", "4x ≤ {=Lm-2*a} ⇒ the largest integer is x = {xm}.", "Area: {xm} · {=xm+a} = {x} m²."],
          ["Der Umfang darf den Draht nicht übersteigen: 2(2x + {a}) ≤ {Lm}.", "4x ≤ {=Lm-2*a} ⇒ größtes ganzzahliges x = {xm}.", "Fläche: {xm} · {=xm+a} = {x} m²."])),
      K({ x0: { min: 8, max: 20 }, a: { min: 2, max: 14 }, b: { min: 3, max: 15 }, Lc: "4 * x0 + b - a", p2: "2 * x0 - a", p3: "x0 + b", x: "max(x0, p2, p3) - min(x0, p2, p3)", d1: "x0", d2: "max(x0, p2, p3)", d3: "x0 + p2 + p3 - max(x0, p2, p3) - min(x0, p2, p3) - min(x0, p2, p3)", d4: "max(x0, p2, p3) + min(x0, p2, p3)" }, ["p2 >= 6", "p2 != x0", "p3 != p2"],
        T("{Lc} cm uzunluğundaki bir çubuk art arda üç parçaya kesiliyor: ilk parça x cm, ikinci parça (2x − {a}) cm, kalan parça (x + {b}) cm'dir (şekil). En uzun parça ile en kısa parçanın uzunlukları farkı kaç cm'dir?",
          "A rod {Lc} cm long is cut into three pieces in turn: the first is x cm, the second (2x − {a}) cm and the last (x + {b}) cm (figure). What is the difference in length, in cm, between the longest and the shortest piece?",
          "Ein {Lc} cm langer Stab wird nacheinander in drei Stücke geschnitten: das erste ist x cm, das zweite (2x − {a}) cm, das letzte (x + {b}) cm lang (Abbildung). Wie groß ist der Längenunterschied zwischen dem längsten und dem kürzesten Stück in cm?"),
        T(["x + (2x − {a}) + (x + {b}) = {Lc} ⇒ 4x = {=Lc+a-b} ⇒ x = {x0}.", "Parçalar: {x0}, {p2} ve {p3} cm.", "Fark: {=max(x0,p2,p3)} − {=min(x0,p2,p3)} = {x} cm."],
          ["x + (2x − {a}) + (x + {b}) = {Lc} ⇒ 4x = {=Lc+a-b} ⇒ x = {x0}.", "Pieces: {x0}, {p2} and {p3} cm.", "Difference: {=max(x0,p2,p3)} − {=min(x0,p2,p3)} = {x} cm."],
          ["x + (2x − {a}) + (x + {b}) = {Lc} ⇒ 4x = {=Lc+a-b} ⇒ x = {x0}.", "Stücke: {x0}, {p2} und {p3} cm.", "Unterschied: {=max(x0,p2,p3)} − {=min(x0,p2,p3)} = {x} cm."])),
    ],
  });

  // ---------- 5) Özdeşliklerle ters problemler ----------
  SEKIL["mat-9-ozdeslik-hesap"] = [
    (v, f) => {
      const s = f.svg(320, 216), out = 140, k = out / (v.b + 2 * v.w), O = 90;
      s.add(f.rect(O, 30, out, out, "liq"), f.rect(O + k * v.w, 30 + k * v.w, k * v.b, k * v.b, "obj"));
      s.add(f.dimH(O, O + out, 180, "?", true));
      s.add(f.dimH(O, O + k * v.w, 22, f.n(v.w) + " cm", false));
      s.add(f.text(160, 205, L(f, "Çerçeve alanı: ", "Frame area: ", "Rahmenfläche: ") + f.n(v.Ar) + " cm²", { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 196), k = 120 / (v.n + v.dd), x0 = 80, y0 = 24, n = k * v.n, d = k * v.dd;
      s.add(f.rect(x0, y0 + d, n, n, "ln"));
      s.add(f.rect(x0, y0 + 2 * d, n + d, n - d, "liq"), f.rect(x0, y0 + 2 * d, n + d, n - d, "ln"));
      s.add(f.text(x0 + n / 2, y0 + d - 10, "?", { size: 12, cls: "b" }), f.text(x0 + n + d / 2, y0 + d + n + 14, "+" + f.n(v.dd), { size: 12 }));
      s.add(f.text(x0 - 8, y0 + d + d / 2, "−" + f.n(v.dd), { size: 12, a: "end" }));
      s.add(f.text(x0 + n / 2, y0 + d + (n + d) / 2, f.n(v.N) + " m²", { size: 12, cls: "b", halo: true }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 190), side = 110, q = 26, x0 = 90, y0 = 20 + q;
      s.add(f.rect(x0, y0, side, side, "obj"), f.rect(x0, y0 - q, side, q, "liq"), f.rect(x0 + side, y0, q, side, "liq"), f.rect(x0 + side, y0 - q, q, q, "liq"));
      s.add(f.text(x0 + side / 2, y0 + side / 2, "?", { size: 16, cls: "b" }));
      s.add(f.text(x0 + side / 2, y0 - q / 2, f.n(v.kk) + L(f, " sıra", " rows", " Reihen"), { size: 11 }));
      s.add(f.text(x0 + side + q + 8, y0 + side / 2, f.n(v.kk) + L(f, " sıra", " rows", " Reihen"), { size: 11, a: "start" }));
      s.add(f.text(160, 180, L(f, "Eklenen karo: ", "Added tiles: ", "Neue Fliesen: ") + f.n(v.D), { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 190), k = Math.min(210 / v.q, 130 / v.p), w = k * v.q, h = k * v.p, x0 = 160 - w / 2, y0 = 14;
      s.add(f.rect(x0, y0, w, h, "obj"), f.line(x0, y0 + h, x0 + w, y0, "ln thick"));
      s.add(f.text(x0 + w / 2 - 12, y0 + h / 2 - 8, "?", { size: 15, cls: "b", halo: true }));
      s.add(f.text(x0 + w / 2, y0 + h + 14, "x + " + f.n(v.d), { size: 12 }), f.text(x0 - 8, y0 + h / 2, "x", { size: 12, a: "end" }));
      s.add(f.text(160, 184, L(f, "Alan: ", "Area: ", "Fläche: ") + f.n(v.Ar) + " cm²", { size: 12 }));
      return s;
    },
    (v, f) => {
      const k = 120 / (v.n + v.d), s = f.svg(320, 176), a = k * (v.n - v.d), b = k * (v.n + v.d), y = 140;
      s.add(f.rect(50, y - a, a, a, "liq"), f.rect(150, y - b, b, b, "obj"));
      s.add(f.text(50 + a / 2, y + 12, "x", { size: 12 }), f.text(150 + b / 2, y + 12, "x + " + f.n(2 * v.d), { size: 12 }));
      s.add(f.text(160, 166, L(f, "Alanlar toplamı: ", "Total area: ", "Gesamtfläche: ") + f.n(v.S) + " m²", { size: 12 }));
      return s;
    },
  ];
  add({
    id: "mat-9-ozdeslik-hesap", level: 2,
    ...K({ w: { min: 2, max: 6 }, b: { min: 10, max: 40 }, x: "b + 2 * w", Ar: "(b + 2 * w) * (b + 2 * w) - b * b", d1: "b", d2: "Ar / (2 * w)", d3: "b + w", d4: "Ar / w" }, [],
      T("Genişliği {w} cm olan kare biçimli bir çerçevenin alanı {Ar} cm²'dir (şekil). Çerçevenin dış kenarı kaç cm'dir?",
        "A square frame has width {w} cm and area {Ar} cm² (figure). How long is its outer side, in cm?",
        "Ein quadratischer Rahmen ist {w} cm breit und hat die Fläche {Ar} cm² (Abbildung). Wie lang ist seine Außenseite in cm?"),
      T(["Dış kenar a, iç kenar b olsun: a − b = {=2*w}.", "a² − b² = (a − b)(a + b) = {Ar} ⇒ a + b = {=Ar/(2*w)}.", "a = ({=Ar/(2*w)} + {=2*w}) / 2 = {x} cm."],
        ["Let the outer side be a and the inner side b: a − b = {=2*w}.", "a² − b² = (a − b)(a + b) = {Ar} ⇒ a + b = {=Ar/(2*w)}.", "a = ({=Ar/(2*w)} + {=2*w}) / 2 = {x} cm."],
        ["Außenseite a, Innenseite b: a − b = {=2*w}.", "a² − b² = (a − b)(a + b) = {Ar} ⇒ a + b = {=Ar/(2*w)}.", "a = ({=Ar/(2*w)} + {=2*w}) / 2 = {x} cm."])),
    // Kurgular: çerçeveden dış kenar, uzatılıp kısaltılan bahçe, eklenen karo sıraları, dikdörtgenin köşegeni, iki arsanın alanından çevre
    scenarios: [
      {},
      K({ n: { min: 12, max: 40 }, dd: { min: 2, max: 6 }, N: "n * n - dd * dd", x: "n", d1: "n - dd", d2: "n + dd", d3: "n * n", d4: "4 * n" }, [],
        T("Kare biçimli bir bahçenin bir kenarı {dd} m uzatılıp komşu kenarı {dd} m kısaltılınca alanı {N} m² olan dikdörtgen elde ediliyor (şekil). Başlangıçtaki karenin kenarı kaç m'dir?",
          "One side of a square garden is lengthened by {dd} m and the adjacent side shortened by {dd} m, giving a rectangle of area {N} m² (figure). How long was the side of the square, in m?",
          "Bei einem quadratischen Garten wird eine Seite um {dd} m verlängert und die benachbarte um {dd} m verkürzt; es entsteht ein Rechteck mit {N} m² Fläche (Abbildung). Wie lang war die Seite des Quadrats in m?"),
        T(["Kenar n olsun: (n + {dd})(n − {dd}) = n² − {=dd*dd}.", "n² = {N} + {=dd*dd} = {=n*n} ⇒ n = {x} m."],
          ["Let the side be n: (n + {dd})(n − {dd}) = n² − {=dd*dd}.", "n² = {N} + {=dd*dd} = {=n*n} ⇒ n = {x} m."],
          ["Seite n: (n + {dd})(n − {dd}) = n² − {=dd*dd}.", "n² = {N} + {=dd*dd} = {=n*n} ⇒ n = {x} m."])),
      K({ n: { min: 8, max: 30 }, kk: { values: [2, 4] }, D: "2 * kk * n + kk * kk", x: "(n + kk) * (n + kk)", d1: "n * n", d2: "n + kk", d3: "(n + 1.5 * kk) * (n + 1.5 * kk)", d4: "D + kk * kk" }, [],
        T("Eş kare karolarla döşenmiş kare biçimli bir zemin, üst ve sağ kenarı boyunca {kk} sıra karo eklenerek daha büyük bir kare yapılıyor. Bunun için {D} yeni karo gerekmiştir (şekil). Büyük karede kaç karo vardır?",
          "A square floor of equal square tiles is enlarged to a bigger square by adding {kk} rows of tiles along its top and right sides. This needs {D} new tiles (figure). How many tiles are in the larger square?",
          "Ein quadratischer Boden aus gleichen Fliesen wird vergrößert, indem oben und rechts {kk} Reihen Fliesen angelegt werden; so entsteht wieder ein Quadrat. Dafür braucht man {D} neue Fliesen (Abbildung). Wie viele Fliesen hat das große Quadrat?"),
        T(["İlk karenin bir kenarında n karo olsun: (n + {kk})² − n² = {=2*kk}n + {=kk*kk} = {D}.", "n = ({D} − {=kk*kk}) / {=2*kk} = {n}.", "Büyük karede ({n} + {kk})² = {x} karo."],
          ["With n tiles per side: (n + {kk})² − n² = {=2*kk}n + {=kk*kk} = {D}.", "n = ({D} − {=kk*kk}) / {=2*kk} = {n}.", "The large square has ({n} + {kk})² = {x} tiles."],
          ["Mit n Fliesen je Seite: (n + {kk})² − n² = {=2*kk}n + {=kk*kk} = {D}.", "n = ({D} − {=kk*kk}) / {=2*kk} = {n}.", "Das große Quadrat hat ({n} + {kk})² = {x} Fliesen."])),
      K({ i: { min: 1, max: 5 }, m: { min: 1, max: 6 }, p: "m * pick(i, 3, 5, 8, 7, 20)", q: "m * pick(i, 4, 12, 15, 24, 21)", d: "q - p", Ar: "p * q", x: "m * pick(i, 5, 13, 17, 25, 29)", d1: "p + q", d2: "q", d3: "x * x", d4: "p" }, [],
        T("Uzun kenarı kısa kenarından {d} cm fazla olan bir dikdörtgenin alanı {Ar} cm²'dir (şekil). Dikdörtgenin köşegeni kaç cm'dir?",
          "A rectangle whose longer side exceeds the shorter side by {d} cm has area {Ar} cm² (figure). How long is its diagonal, in cm?",
          "Ein Rechteck, dessen längere Seite {d} cm länger ist als die kürzere, hat die Fläche {Ar} cm² (Abbildung). Wie lang ist seine Diagonale in cm?"),
        T(["Kenarlar a ve b, a − b = {d}, ab = {Ar} olsun; köşegen² = a² + b².", "a² + b² = (a − b)² + 2ab = {=d*d} + {=2*Ar} = {=x*x}.", "Köşegen = {x} cm."],
          ["With sides a, b: a − b = {d}, ab = {Ar}; diagonal² = a² + b².", "a² + b² = (a − b)² + 2ab = {=d*d} + {=2*Ar} = {=x*x}.", "Diagonal = {x} cm."],
          ["Seiten a, b: a − b = {d}, ab = {Ar}; Diagonale² = a² + b².", "a² + b² = (a − b)² + 2ab = {=d*d} + {=2*Ar} = {=x*x}.", "Diagonale = {x} cm."])),
      K({ n: { min: 12, max: 40 }, d: { min: 1, max: 8 }, S: "2 * n * n + 2 * d * d", x: "4 * (n + d)", d1: "4 * n", d2: "4 * (n - d)", d3: "n + d", d4: "(n + d) * (n + d)" }, [],
        T("Kenarlarından biri diğerinden {=2*d} m uzun olan iki kare arsanın alanları toplamı {S} m²'dir (şekil). Büyük arsanın çevresi kaç m'dir?",
          "Two square plots, one with sides {=2*d} m longer than the other, have total area {S} m² (figure). What is the perimeter of the larger plot, in m?",
          "Zwei quadratische Grundstücke, deren Seiten sich um {=2*d} m unterscheiden, haben zusammen die Fläche {S} m² (Abbildung). Wie groß ist der Umfang des größeren in m?"),
        T(["Kenarlar n − {d} ve n + {d} olsun: (n − {d})² + (n + {d})² = 2n² + {=2*d*d}.", "2n² = {S} − {=2*d*d} ⇒ n² = {=n*n} ⇒ n = {n}.", "Büyük kenar {=n+d}, çevresi 4 · {=n+d} = {x} m."],
          ["Sides n − {d} and n + {d}: (n − {d})² + (n + {d})² = 2n² + {=2*d*d}.", "2n² = {S} − {=2*d*d} ⇒ n² = {=n*n} ⇒ n = {n}.", "The larger side is {=n+d}, perimeter 4 · {=n+d} = {x} m."],
          ["Seiten n − {d} und n + {d}: (n − {d})² + (n + {d})² = 2n² + {=2*d*d}.", "2n² = {S} − {=2*d*d} ⇒ n² = {=n*n} ⇒ n = {n}.", "Größere Seite {=n+d}, Umfang 4 · {=n+d} = {x} m."])),
    ],
  });

  // ---------- 6) Açık uçlu: alan modelleriyle özdeşlikler ----------
  // k1: (x + a)² alan modeli
  const amVars = { a: { min: 2, max: 9 }, m: { min: 5, max: 15 }, n: { min: 4, max: 20 }, S: "2 * a * n + a * a" };
  const amParts = [
    num(2, "a * m", L3("x = {m} olduğunda dikdörtgen parçalardan birinin alanı kaç cm²'dir?", "For x = {m}, what is the area of one rectangular piece, in cm²?", "Wie groß ist für x = {m} eines der rechteckigen Stücke in cm²?"),
      L3("Alan = x · {a} = {m} · {a} = {=a*m} cm².", "Area = x · {a} = {m} · {a} = {=a*m} cm².", "Fläche = x · {a} = {m} · {a} = {=a*m} cm².")),
    num(2, "m * m + a * a", L3("x = {m} olduğunda iki küçük karenin (x² ve {a}²) alanları toplamı kaç cm²'dir?", "For x = {m}, what is the total area of the two squares (x² and {a}²), in cm²?", "Wie groß sind für x = {m} die beiden Quadrate (x² und {a}²) zusammen, in cm²?"),
      L3("{=m*m} + {=a*a} = {=m*m+a*a} cm².", "{=m*m} + {=a*a} = {=m*m+a*a} cm².", "{=m*m} + {=a*a} = {=m*m+a*a} cm².")),
    num(2, "(m + a) * (m + a)", L3("x = {m} olduğunda büyük karenin alanı kaç cm²'dir?", "For x = {m}, what is the area of the large square, in cm²?", "Wie groß ist für x = {m} das große Quadrat in cm²?"),
      L3("({m} + {a})² = {=(m+a)*(m+a)} cm².", "({m} + {a})² = {=(m+a)*(m+a)} cm².", "({m} + {a})² = {=(m+a)*(m+a)} cm².")),
    num(2, "n", L3("Büyük karenin alanı, x² bölgesinin alanından {S} cm² fazla ise x kaç cm'dir?", "If the large square is {S} cm² bigger than the x² region, what is x in cm?", "Das große Quadrat ist um {S} cm² größer als das x²-Gebiet. Wie groß ist x in cm?"),
      L3("(x + {a})² − x² = {=2*a}x + {=a*a} = {S} ⇒ x = {n}.", "(x + {a})² − x² = {=2*a}x + {=a*a} = {S} ⇒ x = {n}.", "(x + {a})² − x² = {=2*a}x + {=a*a} = {S} ⇒ x = {n}."), { partial: kismi("Farkı 2ax + a² biçiminde yazar.", "Writes the difference as 2ax + a².", "Schreibt die Differenz als 2ax + a².") }),
    metin(["(x + {a})² = x² + {=2*a}x + {=a*a} özdeşliğini şekildeki alan modeliyle açıklayınız.", "Using the area model in the figure, explain the identity (x + {a})² = x² + {=2*a}x + {=a*a}.", "Erkläre die Identität (x + {a})² = x² + {=2*a}x + {=a*a} mit dem Flächenmodell der Abbildung."],
      ["Büyük karenin kenarı x + {a} olduğundan alanı (x + {a})²'dir. Kare; alanı x² olan bir kare, alanları {a}x olan iki dikdörtgen ve alanı {=a*a} olan bir kareye ayrılır. Parçaların toplamı x² + {=2*a}x + {=a*a} eder; iki ifade aynı alanı gösterdiği için eşittir.", "The side of the large square is x + {a}, so its area is (x + {a})². It splits into a square of area x², two rectangles of area {a}x each and a square of area {=a*a}. The pieces add to x² + {=2*a}x + {=a*a}; both expressions describe the same area.", "Die Seite des großen Quadrats ist x + {a}, seine Fläche also (x + {a})². Es zerfällt in ein Quadrat x², zwei Rechtecke {a}x und ein Quadrat {=a*a}. Die Teile ergeben x² + {=2*a}x + {=a*a}; beide Terme beschreiben dieselbe Fläche."],
      [["Büyük alanı (x + a)² olarak yazar.", "Writes the whole area as (x + a)².", "Schreibt die Gesamtfläche als (x + a)²."], ["Dört parçanın alanlarını toplayıp eşitliğe ulaşır.", "Adds the four pieces and reaches the identity.", "Addiert die vier Teile und erhält die Gleichheit."]]),
  ];
  const amFig = (v, f) => {
    const s = f.svg(320, 196), side = 150, q = (side * v.a) / (v.m + v.a), p = side - q, x0 = 85, y0 = 24;
    s.add(f.rect(x0, y0, p, p, "liq"), f.rect(x0 + p, y0, q, p, "obj"), f.rect(x0, y0 + p, p, q, "obj"), f.rect(x0 + p, y0 + p, q, q, "liq"));
    s.add(f.text(x0 + p / 2, y0 - 10, "x", { size: 12, cls: "b" }), f.text(x0 + p + q / 2, y0 - 10, f.n(v.a), { size: 12, cls: "b" }));
    s.add(f.text(x0 - 9, y0 + p / 2, "x", { size: 12, a: "end", cls: "b" }), f.text(x0 - 9, y0 + p + q / 2, f.n(v.a), { size: 12, a: "end", cls: "b" }));
    return s;
  };

  // k2: iki kenardan katlanan kare kâğıt
  const kgVars = { a: { min: 20, max: 40 }, b: { min: 3, max: 8 }, n: { min: 12, max: 30 } };
  const kgParts = [
    num(2, "(a - b) * (a - b)", L3("Katlama sonunda görünen kare bölgenin alanı kaç cm²'dir?", "What is the area of the square that remains visible after folding, in cm²?", "Wie groß ist das nach dem Falten sichtbare Quadrat in cm²?"),
      L3("({a} − {b})² = {=(a-b)*(a-b)} cm².", "({a} − {b})² = {=(a-b)*(a-b)} cm².", "({a} − {b})² = {=(a-b)*(a-b)} cm².")),
    num(2, "a * a - (a - b) * (a - b)", L3("Katlamayla görünen alan kaç cm² azalmıştır?", "By how many cm² has the visible area decreased?", "Um wie viele cm² ist die sichtbare Fläche kleiner geworden?"),
      L3("{=a*a} − {=(a-b)*(a-b)} = {=a*a-(a-b)*(a-b)} cm².", "{=a*a} − {=(a-b)*(a-b)} = {=a*a-(a-b)*(a-b)} cm².", "{=a*a} − {=(a-b)*(a-b)} = {=a*a-(a-b)*(a-b)} cm²."), { partial: kismi("İlk alan ile görünen alanı doğru yazar.", "Writes the original and the visible area correctly.", "Gibt die ursprüngliche und die sichtbare Fläche richtig an.") }),
    num(2, "b * b", L3("İki katlanan şeridin üst üste geldiği köşe bölgesi kaç cm²'dir?", "What is the area of the corner where the two folded strips overlap, in cm²?", "Wie groß ist die Ecke, in der sich die beiden umgeklappten Streifen überlappen, in cm²?"),
      L3("Kenarı {b} cm olan kare: {=b*b} cm².", "A square of side {b} cm: {=b*b} cm².", "Ein Quadrat mit Seite {b} cm: {=b*b} cm².")),
    num(2, "n + b", L3("Aynı genişlikte şeritler başka bir kare kâğıtta katlanınca görünen alan {=n*n} cm² kalıyor. Bu kâğıdın kenarı kaç cm'dir?", "Another square sheet folded with strips of the same width has {=n*n} cm² visible. How long is its side, in cm?", "Bei einem anderen Quadratblatt mit gleich breiten Streifen bleiben {=n*n} cm² sichtbar. Wie lang ist seine Seite in cm?"),
      L3("(y − {b})² = {=n*n} ⇒ y − {b} = {n} ⇒ y = {=n+b}.", "(y − {b})² = {=n*n} ⇒ y − {b} = {n} ⇒ y = {=n+b}.", "(y − {b})² = {=n*n} ⇒ y − {b} = {n} ⇒ y = {=n+b}.")),
    metin(["(a − b)² = a² − 2ab + b² özdeşliğinde b² teriminin neden eklendiğini bu katlama üzerinden açıklayınız.", "Using this folding, explain why the term b² is added in the identity (a − b)² = a² − 2ab + b².", "Erkläre an diesem Falten, warum in (a − b)² = a² − 2ab + b² der Term b² addiert wird."],
      ["a² alanından üstteki a · b şeridi ve sağdaki a · b şeridi çıkarılırsa köşedeki b × b kare iki kez çıkarılmış olur. Bunu düzeltmek için b² bir kez geri eklenir; sonuç görünen (a − b)² alanıdır.", "Removing the top strip a · b and the right strip a · b from a² removes the b × b corner twice. Adding b² back once corrects this and gives the visible area (a − b)².", "Zieht man von a² den oberen Streifen a · b und den rechten Streifen a · b ab, wird die Ecke b × b doppelt abgezogen. Man addiert b² einmal zurück und erhält die sichtbare Fläche (a − b)²."],
      [["İki şeridin alanlarının çıkarıldığını belirtir.", "States that both strips are subtracted.", "Nennt den Abzug beider Streifen."], ["Köşenin iki kez çıkarıldığını açıklayıp b² ekler.", "Explains that the corner is subtracted twice and adds b².", "Erklärt den doppelten Abzug der Ecke und addiert b²."]]),
  ];
  const kgFig = (v, f) => {
    const s = f.svg(320, 196), side = 150, k = side / v.a, x0 = 85, y0 = 24, t = k * v.b;
    s.add(f.rect(x0, y0 + t, side - t, side - t, "liq"), f.rect(x0, y0, side, side, "ln"));
    s.add(f.line(x0, y0 + t, x0 + side, y0 + t, "dash"), f.line(x0 + side - t, y0, x0 + side - t, y0 + side, "dash"));
    s.add(f.text(x0 + side / 2, y0 - 10, f.n(v.a) + " cm", { size: 12 }), f.text(x0 + side + 8, y0 + t / 2, f.n(v.b) + " cm", { size: 12, a: "start" }));
    s.add(f.text(x0 + side - t / 2, y0 + side + 14, f.n(v.b) + " cm", { size: 12 }));
    return s;
  };

  // k3: kare bahçe çevresinde yol
  const yolVars = { g: { min: 8, max: 25 }, w: { min: 1, max: 3 }, c: { values: [150, 200, 250, 300] }, h: { min: 6, max: 30 }, S2: "4 * w * h + 4 * w * w" };
  const yolParts = [
    num(2, "g + 2 * w", L3("Yol ile birlikte dıştaki karenin bir kenarı kaç m'dir?", "What is the side of the outer square including the path, in m?", "Wie lang ist die Seite des äußeren Quadrats mit Weg in m?"),
      L3("{g} + 2 · {w} = {=g+2*w} m.", "{g} + 2 · {w} = {=g+2*w} m.", "{g} + 2 · {w} = {=g+2*w} m.")),
    num(2, "(g + 2 * w) * (g + 2 * w) - g * g", L3("Yolun alanı kaç m²'dir?", "What is the area of the path, in m²?", "Wie groß ist die Wegfläche in m²?"),
      L3("{=g+2*w}² − {g}² = {=(g+2*w)*(g+2*w)-g*g} m².", "{=g+2*w}² − {g}² = {=(g+2*w)*(g+2*w)-g*g} m².", "{=g+2*w}² − {g}² = {=(g+2*w)*(g+2*w)-g*g} m²."), { partial: kismi("Dış ve iç karenin alanlarını yazar.", "Writes the areas of the outer and inner squares.", "Gibt die Flächen der beiden Quadrate an.") }),
    num(2, "c * ((g + 2 * w) * (g + 2 * w) - g * g)", L3("Yolun her m²'si {c} TL'ye döşeniyor. Toplam maliyet kaç TL'dir?", "Paving the path costs {c} TL per m². What is the total cost in TL?", "Das Pflastern kostet {c} TL pro m². Wie hoch sind die Gesamtkosten in TL?"),
      L3("{=(g+2*w)*(g+2*w)-g*g} · {c} = {=c*((g+2*w)*(g+2*w)-g*g)} TL.", "{=(g+2*w)*(g+2*w)-g*g} · {c} = {=c*((g+2*w)*(g+2*w)-g*g)} TL.", "{=(g+2*w)*(g+2*w)-g*g} · {c} = {=c*((g+2*w)*(g+2*w)-g*g)} TL.")),
    num(2, "h", L3("Aynı genişlikte yolu olan başka bir kare bahçede yolun alanı {S2} m²'dir. Bu bahçenin bir kenarı kaç m'dir?", "Another square garden with a path of the same width has path area {S2} m². What is the side of that garden, in m?", "Ein anderer quadratischer Garten mit gleich breitem Weg hat eine Wegfläche von {S2} m². Wie lang ist seine Seite in m?"),
      L3("4 · {w} · y + 4 · {=w*w} = {S2} ⇒ y = {h} m.", "4 · {w} · y + 4 · {=w*w} = {S2} ⇒ y = {h} m.", "4 · {w} · y + 4 · {=w*w} = {S2} ⇒ y = {h} m.")),
    metin(["Kenarı y olan kare bahçe çevresindeki w genişliğindeki yolun alanının 4yw + 4w² olduğunu açıklayınız.", "Explain why a path of width w around a square garden of side y has area 4yw + 4w².", "Erkläre, warum ein w breiter Weg um ein Quadrat der Seite y die Fläche 4yw + 4w² hat."],
      ["Dış karenin kenarı y + 2w olduğundan yol alanı (y + 2w)² − y² = 4yw + 4w² olur. Geometrik olarak: kenarlara bitişik dört y × w dikdörtgen ve köşelerde dört w × w kare vardır.", "The outer side is y + 2w, so the path area is (y + 2w)² − y² = 4yw + 4w². Geometrically: four y × w rectangles along the sides and four w × w squares in the corners.", "Die Außenseite ist y + 2w, die Wegfläche also (y + 2w)² − y² = 4yw + 4w². Geometrisch: vier Rechtecke y × w an den Seiten und vier Quadrate w × w in den Ecken."],
      [["(y + 2w)² − y² ifadesini açar.", "Expands (y + 2w)² − y².", "Multipliziert (y + 2w)² − y² aus."], ["Dört dikdörtgen ve dört köşe karesiyle yorumlar.", "Interprets it with four rectangles and four corner squares.", "Deutet es mit vier Rechtecken und vier Eckquadraten."]]),
  ];
  const yolFig = (v, f) => {
    const s = f.svg(320, 196), side = 140, k = side / (v.g + 2 * v.w), t = k * v.w, x0 = 90, y0 = 14;
    s.add(f.rect(x0, y0, side, side, "liq"), f.rect(x0 + t, y0 + t, k * v.g, k * v.g, "obj"));
    s.add(f.text(x0 + side / 2, y0 + side / 2, f.n(v.g) + " m", { size: 12 }), f.dimH(x0, x0 + t, y0 + side + 12, f.n(v.w) + " m", true));
    return s;
  };

  // k4: dört dikdörtgen karo, ortada kare boşluk
  const krVars = { a: { min: 8, max: 20 }, b: { min: 3, max: 7 }, p: { min: 9, max: 25 }, q: { min: 2, max: 7 }, s: "p + q", t: "p - q" };
  const krParts = [
    num(2, "(a + b) * (a + b)", L3("Büyük karenin alanı kaç cm²'dir?", "What is the area of the large square, in cm²?", "Wie groß ist das große Quadrat in cm²?"),
      L3("({a} + {b})² = {=(a+b)*(a+b)} cm².", "({a} + {b})² = {=(a+b)*(a+b)} cm².", "({a} + {b})² = {=(a+b)*(a+b)} cm².")),
    num(2, "(a - b) * (a - b)", L3("Ortada kalan kare boşluğun alanı kaç cm²'dir?", "What is the area of the square hole in the middle, in cm²?", "Wie groß ist das quadratische Loch in der Mitte in cm²?"),
      L3("Boşluğun kenarı {a} − {b} = {=a-b}; alanı {=(a-b)*(a-b)} cm².", "The hole has side {a} − {b} = {=a-b}; area {=(a-b)*(a-b)} cm².", "Die Lochseite ist {a} − {b} = {=a-b}; Fläche {=(a-b)*(a-b)} cm².")),
    num(2, "4 * a * b", L3("Dört karonun toplam alanı kaç cm²'dir?", "What is the total area of the four tiles, in cm²?", "Wie groß sind die vier Fliesen zusammen in cm²?"),
      L3("4 · {a} · {b} = {=4*a*b} cm².", "4 · {a} · {b} = {=4*a*b} cm².", "4 · {a} · {b} = {=4*a*b} cm².")),
    num(2, "(s * s - t * t) / 4", L3("Başka bir süslemede büyük karenin kenarı {s} cm, ortadaki boşluğun kenarı {t} cm'dir. Bir karonun alanı kaç cm²'dir?", "In another pattern the large square has side {s} cm and the hole side {t} cm. What is the area of one tile, in cm²?", "In einem anderen Muster hat das große Quadrat die Seite {s} cm, das Loch die Seite {t} cm. Wie groß ist eine Fliese in cm²?"),
      L3("({s}² − {t}²) / 4 = ({s} − {t})({s} + {t}) / 4 = {=(s*s-t*t)/4} cm².", "({s}² − {t}²) / 4 = ({s} − {t})({s} + {t}) / 4 = {=(s*s-t*t)/4} cm².", "({s}² − {t}²) / 4 = ({s} − {t})({s} + {t}) / 4 = {=(s*s-t*t)/4} cm²."), { partial: kismi("Karoların alanının iki karenin farkı olduğunu yazar.", "Writes the tiles as the difference of the squares.", "Schreibt die Fliesen als Differenz der Quadrate.") }),
    metin(["(a + b)² − (a − b)² = 4ab eşitliğini bu süslemeyi kullanarak gösteriniz.", "Show (a + b)² − (a − b)² = 4ab using this tiling.", "Zeige (a + b)² − (a − b)² = 4ab mithilfe dieses Musters."],
      ["Kenarı a + b olan büyük kare, a × b boyutlu dört karo ve kenarı a − b olan ortadaki kareden oluşur. Bu yüzden (a + b)² = 4ab + (a − b)² olur; iki yandan (a − b)² çıkarılınca eşitlik elde edilir.", "The large square of side a + b consists of four a × b tiles and the middle square of side a − b. So (a + b)² = 4ab + (a − b)²; subtracting (a − b)² gives the identity.", "Das große Quadrat der Seite a + b besteht aus vier Fliesen a × b und dem mittleren Quadrat der Seite a − b. Also (a + b)² = 4ab + (a − b)²; Subtraktion von (a − b)² ergibt die Gleichheit."],
      [["Büyük kareyi dört karo ve orta kareye ayırır.", "Splits the large square into four tiles and the middle square.", "Zerlegt das große Quadrat in vier Fliesen und das Mittelquadrat."], ["Eşitliği düzenleyip sonucu yazar.", "Rearranges to the identity.", "Formt zur Gleichheit um."]]),
  ];
  const krFig = (v, f) => {
    const s = f.svg(320, 200), side = 150, k = side / (v.a + v.b), A = k * v.a, B = k * v.b, x0 = 85, y0 = 24;
    s.add(f.rect(x0, y0, A, B, "obj"), f.rect(x0 + A, y0, B, A, "liq"), f.rect(x0 + B, y0 + A, A, B, "obj"), f.rect(x0, y0 + B, B, A, "liq"));
    s.add(f.text(x0 + A / 2, y0 - 10, f.n(v.a) + " cm", { size: 12 }), f.text(x0 + A + B / 2, y0 - 10, f.n(v.b) + " cm", { size: 12 }));
    return s;
  };

  // k5: köşesinden kare kesilen levha
  const lvVars = { a: { min: 12, max: 30 }, b: { min: 3, max: 9 }, p: { min: 14, max: 30 }, q: { min: 4, max: 10 }, S: "p * p - q * q", d: "p - q" };
  const lvParts = [
    num(2, "a * a - b * b", L3("Kalan L biçimli parçanın alanı kaç cm²'dir?", "What is the area of the remaining L-shaped piece, in cm²?", "Wie groß ist das übrige L-förmige Stück in cm²?"),
      L3("{a}² − {b}² = {=a*a-b*b} cm².", "{a}² − {b}² = {=a*a-b*b} cm².", "{a}² − {b}² = {=a*a-b*b} cm².")),
    num(2, "a + b", L3("Parça kesilip yeniden dizilerek bir kenarı {=a-b} cm olan bir dikdörtgen yapılıyor. Diğer kenar kaç cm'dir?", "The piece is cut and rearranged into a rectangle with one side {=a-b} cm. How long is the other side, in cm?", "Das Stück wird zerschnitten und zu einem Rechteck mit einer Seite {=a-b} cm gelegt. Wie lang ist die andere Seite in cm?"),
      L3("{=a*a-b*b} / {=a-b} = {=a+b} cm.", "{=a*a-b*b} / {=a-b} = {=a+b} cm.", "{=a*a-b*b} / {=a-b} = {=a+b} cm."), { partial: kismi("Alanın değişmediğini kullanır.", "Uses that the area is unchanged.", "Nutzt, dass die Fläche gleich bleibt.") }),
    num(2, "4 * a", L3("Bu dikdörtgenin çevresi kaç cm'dir?", "What is the perimeter of this rectangle, in cm?", "Wie groß ist der Umfang dieses Rechtecks in cm?"),
      L3("2 · ({=a-b} + {=a+b}) = {=4*a} cm.", "2 · ({=a-b} + {=a+b}) = {=4*a} cm.", "2 · ({=a-b} + {=a+b}) = {=4*a} cm.")),
    num(2, "p", L3("Başka bir levhada kalan parçanın alanı {S} cm², levhanın kenarı ile kesilen karenin kenarı arasındaki fark {d} cm'dir. Levhanın kenarı kaç cm'dir?", "On another plate the remaining area is {S} cm² and the plate side exceeds the cut square side by {d} cm. How long is the plate side, in cm?", "Bei einer anderen Platte beträgt die Restfläche {S} cm², die Plattenseite ist {d} cm länger als die Seite des ausgeschnittenen Quadrats. Wie lang ist die Plattenseite in cm?"),
      L3("Kenarlar toplamı {S} / {d} = {=S/d}; levha kenarı ({=S/d} + {d}) / 2 = {p} cm.", "Sum of the sides {S} / {d} = {=S/d}; plate side ({=S/d} + {d}) / 2 = {p} cm.", "Summe der Seiten {S} / {d} = {=S/d}; Plattenseite ({=S/d} + {d}) / 2 = {p} cm.")),
    metin(["a² − b² = (a − b)(a + b) özdeşliğini L biçimli parçayı keserek yapılan dönüşümle açıklayınız.", "Explain a² − b² = (a − b)(a + b) through the cutting and rearranging of the L-shaped piece.", "Erkläre a² − b² = (a − b)(a + b) durch das Zerschneiden und Umlegen des L-Stücks."],
      ["L biçimli parça, kesikli çizgi boyunca a × (a − b) ve b × (a − b) boyutlu iki dikdörtgene ayrılır. İkinci parça döndürülüp birincinin yanına konursa kenarları a − b ve a + b olan bir dikdörtgen olur. Alan değişmediği için a² − b² = (a − b)(a + b) olur.", "The L-shape splits along the dashed line into rectangles a × (a − b) and b × (a − b). Turning the second one and placing it next to the first gives a rectangle with sides a − b and a + b. The area is unchanged, so a² − b² = (a − b)(a + b).", "Das L-Stück zerfällt längs der gestrichelten Linie in die Rechtecke a × (a − b) und b × (a − b). Dreht man das zweite und legt es an das erste, entsteht ein Rechteck mit den Seiten a − b und a + b. Die Fläche bleibt gleich, also a² − b² = (a − b)(a + b)."],
      [["L parçayı iki dikdörtgene ayırır.", "Splits the L-shape into two rectangles.", "Zerlegt das L-Stück in zwei Rechtecke."], ["Yeniden dizilimde kenarları a − b ve a + b olarak gösterir.", "Shows the sides a − b and a + b after rearranging.", "Zeigt nach dem Umlegen die Seiten a − b und a + b."]]),
  ];
  const lvFig = (v, f) => {
    const s = f.svg(320, 200), side = 150, k = side / v.a, t = k * v.b, x0 = 85, y0 = 24;
    s.add(f.poly([[x0, y0], [x0 + side - t, y0], [x0 + side - t, y0 + t], [x0 + side, y0 + t], [x0 + side, y0 + side], [x0, y0 + side]], "liq"));
    s.add(f.poly([[x0, y0], [x0 + side - t, y0], [x0 + side - t, y0 + t], [x0 + side, y0 + t], [x0 + side, y0 + side], [x0, y0 + side]], "ln"));
    s.add(f.line(x0, y0 + t, x0 + side - t, y0 + t, "dash"), f.rect(x0 + side - t, y0, t, t, "dash"));
    s.add(f.text(x0 + side / 2, y0 + side + 14, f.n(v.a) + " cm", { size: 12 }), f.text(x0 + side + 8, y0 + t / 2, f.n(v.b) + " cm", { size: 12, a: "start" }));
    return s;
  };

  QB.add({
    id: "yazili-mat-9-ozdeslik-alan", subject: "matematik", type: "yazili", grade: 9, level: 3, topic: "mat-cebir",
    skills: ["model", "hesap", "gerekce"],
    parts: amParts,
    scenarios: [
      { vars: amVars, parts: amParts, figure: amFig,
        text: giris("Kenar uzunluğu (x + {a}) cm olan kare, şekildeki gibi iki kare ve iki dikdörtgen parçaya ayrılmıştır.",
          "A square with side (x + {a}) cm is split into two squares and two rectangles as shown.",
          "Ein Quadrat mit der Seite (x + {a}) cm ist wie abgebildet in zwei Quadrate und zwei Rechtecke zerlegt.") },
      { vars: kgVars, parts: kgParts, figure: kgFig,
        text: giris("Bir kenarı {a} cm olan kare biçimli bir kâğıdın üst ve sağ kenarları boyunca {b} cm genişliğindeki iki şerit, kesikli çizgilerden içeri katlanıyor.",
          "A square sheet of side {a} cm has two strips of width {b} cm along its top and right edges folded inwards along the dashed lines.",
          "Bei einem quadratischen Blatt mit der Seite {a} cm werden oben und rechts zwei {b} cm breite Streifen längs der gestrichelten Linien nach innen gefaltet.") },
      { vars: yolVars, parts: yolParts, figure: yolFig,
        text: giris("Bir kenarı {g} m olan kare biçimli bir bahçenin dışına, her kenarı boyunca {w} m genişliğinde bir yürüyüş yolu yapılıyor.",
          "A walkway {w} m wide is built all around the outside of a square garden of side {g} m.",
          "Rund um einen quadratischen Garten mit {g} m Seitenlänge wird außen ein {w} m breiter Weg angelegt.") },
      { vars: krVars, where: ["a > b + 1", "p > q + 2"], parts: krParts, figure: krFig,
        text: giris("Kenarları {a} cm ve {b} cm olan dört eş dikdörtgen karo, ortada kare bir boşluk kalacak biçimde dizilerek büyük bir kare süsleme yapılıyor.",
          "Four equal rectangular tiles with sides {a} cm and {b} cm are arranged into a large square, leaving a square hole in the middle.",
          "Vier gleiche rechteckige Fliesen mit den Seiten {a} cm und {b} cm werden zu einem großen Quadrat gelegt, in dessen Mitte ein quadratisches Loch bleibt.") },
      { vars: lvVars, where: ["a > b + 3", "p > q + 3", "d > 0"], parts: lvParts, figure: lvFig,
        text: giris("Bir kenarı {a} cm olan kare metal levhanın bir köşesinden kenarı {b} cm olan kare parça kesilip çıkarılıyor.",
          "A square piece of side {b} cm is cut out of one corner of a square metal plate of side {a} cm.",
          "Aus einer Ecke einer quadratischen Metallplatte mit der Seite {a} cm wird ein Quadrat mit der Seite {b} cm ausgeschnitten.") },
    ],
  });
})();
