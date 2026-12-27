// MATEMATİK · 9. sınıf, geometri (#306): açı kovalama, eşlik-benzerlik yargıları ve açık uçlu benzerlikle ölçme.
// Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-aci-eslik-zor.js şekilleri koordinatlarla yeniden kurup ölçerek bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const num = (points, unit, answer, text, solution, extra) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // ---------- ölçekli geometri çizimi: P = { ad: [x, y] } (y yukarı) ----------
  // o: { P, poly: [[adlar, cls]], seg: [[a, b, cls]], ad: { A: [dx, dy] | 0 (yazma) }, aci: [[V, U, W, yazi, r]], tik: [[a, b, n]], dik: [[V, U, W]], boy: [[a, b, yazi, yön]], yazi: [[x, y, s]], h }
  const geo = (f, o) => {
    const P = o.P, ns = Object.keys(P), xs = ns.map((n) => P[n][0]), ys = ns.map((n) => P[n][1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(256 / (x1 - x0 || 1), (o.h || 160) / (y1 - y0 || 1)), H = Math.round(k * (y1 - y0)) + 52;
    const S = (p) => [160 + k * (p[0] - (x0 + x1) / 2), 26 + k * (y1 - p[1])];
    const s = f.svg(320, H), g = S([xs.reduce((a, b) => a + b) / ns.length, ys.reduce((a, b) => a + b) / ns.length]);
    const bir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    for (const [adlar, cls] of o.poly || []) s.add(f.poly(adlar.map((n) => S(P[n])), cls || "obj"));
    for (const [a, b, cls] of o.seg || []) s.add(f.line(...S(P[a]), ...S(P[b]), cls || "ln"));
    for (const [a, b, n] of o.tik || []) {
      const A = S(P[a]), B = S(P[b]), u = bir(A, B), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      for (let i = 0; i < (n || 1); i++) { const c = [m[0] + u[0] * 4 * (i - ((n || 1) - 1) / 2), m[1] + u[1] * 4 * (i - ((n || 1) - 1) / 2)]; s.add(f.line(c[0] + u[1] * 5, c[1] - u[0] * 5, c[0] - u[1] * 5, c[1] + u[0] * 5, "ln")); }
    }
    for (const [V, U, W] of o.dik || []) {
      const v = S(P[V]), a = bir(v, S(P[U])), b = bir(v, S(P[W]));
      s.add(f.polyline([[v[0] + 8 * a[0], v[1] + 8 * a[1]], [v[0] + 8 * (a[0] + b[0]), v[1] + 8 * (a[1] + b[1])], [v[0] + 8 * b[0], v[1] + 8 * b[1]]], "thin"));
    }
    for (const [V, U, W, t, r0] of o.aci || []) {
      const v = S(P[V]), a = bir(v, S(P[U])), b = bir(v, S(P[W])), r = r0 || 18, sw = a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0;
      s.add(f.path(`M${(v[0] + r * a[0]).toFixed(1)},${(v[1] + r * a[1]).toFixed(1)} A${r},${r} 0 0 ${sw} ${(v[0] + r * b[0]).toFixed(1)},${(v[1] + r * b[1]).toFixed(1)}`, "thin"));
      const m = bir([0, 0], [a[0] + b[0], a[1] + b[1]]), ac = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))), d = Math.max(r + 13, 11 / Math.tan(ac / 2) + 4);
      if (t !== "") s.add(yaz(f, v[0] + d * m[0], v[1] + d * m[1], t, { size: 11 }));
    }
    for (const [a, b, t, yon] of o.boy || []) {
      const A = S(P[a]), B = S(P[b]), u = bir(A, B), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      let n = [-u[1], u[0]];
      if (n[0] * (m[0] - g[0]) + n[1] * (m[1] - g[1]) < 0) n = [-n[0], -n[1]];
      if (yon === -1) n = [-n[0], -n[1]];
      const d = 9 + 8 * Math.abs(n[0]);
      s.add(yaz(f, m[0] + d * n[0], m[1] + d * n[1], t, { size: 11 }));
    }
    for (const n of ns) {
      if (o.ad && o.ad[n] === 0) continue;
      const p = S(P[n]), d = o.ad && o.ad[n] ? bir([0, 0], o.ad[n]) : bir(g, p);
      s.add(yaz(f, p[0] + 11 * d[0], p[1] + 11 * d[1], n));
    }
    for (const [x, y, t] of o.yazi || []) s.add(yaz(f, ...S([x, y]), t, { size: 11 }));
    return s;
  };
  const rad = (d) => (d * Math.PI) / 180;
  // üçgen: B(0,0), C(w,0), B ve C açıları (derece)
  const ucgen = (b, c, w) => { const t = Math.tan(rad(b)), u = Math.tan(rad(c)), x = (w * u) / (t + u); return { A: [x, x * t], B: [0, 0], C: [w, 0] }; };
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };

  // ---------- 1) Açı kovalama ----------
  add({
    id: "mat-9-aci-iki-adim", topic: "mat-geometri", level: 3,
    ...K({ b: { min: 30, max: 70 }, t: { min: 20, max: 70 }, x: "(180 - b - t) / 2", d1: "180 - b - t", d2: "(180 - t) / 2", d3: "b + t", d4: "x + t" }, ["x % 1 == 0", "x >= 25", "x <= 60", "t + x <= 115"],
      T("Şekildeki ABC üçgeninde D noktası [BC] üzerindedir ve |AD| = |DC| olarak veriliyor. m(ABC) = {b}° ve m(BAD) = {t}° olduğuna göre m(ACB) kaç derecedir?",
        "In triangle ABC, D lies on [BC] and |AD| = |DC|. Given m(ABC) = {b}° and m(BAD) = {t}°, what is m(ACB) in degrees?",
        "Im Dreieck ABC liegt D auf [BC], und es gilt |AD| = |DC|. Wie groß ist m(ACB) in Grad, wenn m(ABC) = {b}° und m(BAD) = {t}° ist?"),
      T(["ABD üçgeninde dış açı: m(ADC) = {b}° + {t}° = {=b+t}°.", "|AD| = |DC| olduğundan m(DAC) = m(ACD) = (180° − {=b+t}°) ÷ 2 = {x}°."],
        ["Exterior angle of triangle ABD: m(ADC) = {b}° + {t}° = {=b+t}°.", "Since |AD| = |DC|, m(DAC) = m(ACD) = (180° − {=b+t}°) ÷ 2 = {x}°."],
        ["Außenwinkel im Dreieck ABD: m(ADC) = {b}° + {t}° = {=b+t}°.", "Wegen |AD| = |DC| ist m(DAC) = m(ACD) = (180° − {=b+t}°) ÷ 2 = {x}°."])),
    scenarios: [
      {},
      K({ p: { min: 100, max: 135 }, bb: { min: 30, max: 76 }, x: "2 * (180 - p) - bb", d1: "x / 2", d2: "2 * p - 180", d3: "180 - p", d4: "360 - 2 * p" }, ["bb % 2 == 0", "x >= 28", "x <= 90"],
        T("Şekildeki ABC üçgeninde B ve C açılarının açıortayları I noktasında kesişiyor. m(BIC) = {p}° ve m(ABC) = {bb}° olduğuna göre m(ACB) kaç derecedir?",
          "In triangle ABC the bisectors of the angles at B and C meet at I. Given m(BIC) = {p}° and m(ABC) = {bb}°, what is m(ACB) in degrees?",
          "Im Dreieck ABC schneiden sich die Winkelhalbierenden bei B und C in I. Wie groß ist m(ACB) in Grad, wenn m(BIC) = {p}° und m(ABC) = {bb}° ist?"),
        T(["BIC üçgeninden yarım açıların toplamı 180° − {p}° = {=180-p}°; öyleyse m(B) + m(C) = {=360-2*p}°.", "m(ACB) = {=360-2*p}° − {bb}° = {x}°."],
          ["In triangle BIC the two half angles add to 180° − {p}° = {=180-p}°, so m(B) + m(C) = {=360-2*p}°.", "m(ACB) = {=360-2*p}° − {bb}° = {x}°."],
          ["Im Dreieck BIC ergeben die halben Winkel 180° − {p}° = {=180-p}°, also m(B) + m(C) = {=360-2*p}°.", "m(ACB) = {=360-2*p}° − {bb}° = {x}°."])),
      K({ a: { min: 25, max: 50 }, p: { min: 65, max: 110 }, b: { min: 25, max: 50 }, x: "p - a + b", d1: "p + a - b", d2: "180 - x", d3: "p + b", d4: "180 - p + a" }, ["p - a >= 30", "p - a <= 75", "a != b", "x <= 130"],
        T("Şekilde d₁ ∥ d₂ olup A noktası d₁, B noktası d₂ üzerindedir. d₁ ile [AP] arasındaki açı {a}°, m(APQ) = {p}° ve d₂ ile [BQ] arasındaki açı {b}°'dir. m(PQB) = x kaç derecedir?",
          "In the figure d₁ ∥ d₂, with A on d₁ and B on d₂. The angle between d₁ and [AP] is {a}°, m(APQ) = {p}° and the angle between d₂ and [BQ] is {b}°. What is m(PQB) = x in degrees?",
          "In der Abbildung ist d₁ ∥ d₂, A liegt auf d₁ und B auf d₂. Der Winkel zwischen d₁ und [AP] ist {a}°, m(APQ) = {p}° und der Winkel zwischen d₂ und [BQ] ist {b}°. Wie groß ist m(PQB) = x in Grad?"),
        T(["P'den d₁'e paralel çizilirse m(APQ) açısı {a}° ve {=p-a}° olarak ikiye ayrılır.", "Q'dan paralel çizilince x = {=p-a}° + {b}° = {x}° (iç ters açılar)."],
          ["A parallel to d₁ through P splits angle APQ into {a}° and {=p-a}°.", "A parallel through Q gives x = {=p-a}° + {b}° = {x}° (alternate angles)."],
          ["Die Parallele zu d₁ durch P teilt den Winkel APQ in {a}° und {=p-a}°.", "Mit der Parallelen durch Q folgt x = {=p-a}° + {b}° = {x}° (Wechselwinkel)."])),
      K({ a: { min: 30, max: 75 }, b: { min: 30, max: 70 }, c: "(180 - a - b) / 2", x: "a + c", d1: "c", d2: "a + b", d3: "180 - a - b", d4: "a + (a + b) / 2" }, ["c % 1 == 0", "c >= 20", "a + b <= 135"],
        T("Şekildeki ABC üçgeninde [BC] kenarı C yönünde D noktasına kadar uzatılmış ve |CD| = |CA| alınmıştır. m(BAC) = {a}° ve m(ABC) = {b}° olduğuna göre m(BAD) kaç derecedir?",
          "In triangle ABC, side [BC] is extended beyond C to D so that |CD| = |CA|. Given m(BAC) = {a}° and m(ABC) = {b}°, what is m(BAD) in degrees?",
          "Im Dreieck ABC wird die Seite [BC] über C hinaus bis D verlängert, sodass |CD| = |CA| ist. Wie groß ist m(BAD) in Grad, wenn m(BAC) = {a}° und m(ABC) = {b}° ist?"),
        T(["Dış açı: m(ACD) = {a}° + {b}° = {=a+b}°.", "ACD ikizkenar: m(CAD) = (180° − {=a+b}°) ÷ 2 = {c}°.", "m(BAD) = {a}° + {c}° = {x}°."],
          ["Exterior angle: m(ACD) = {a}° + {b}° = {=a+b}°.", "ACD is isosceles: m(CAD) = (180° − {=a+b}°) ÷ 2 = {c}°.", "m(BAD) = {a}° + {c}° = {x}°."],
          ["Außenwinkel: m(ACD) = {a}° + {b}° = {=a+b}°.", "ACD ist gleichschenklig: m(CAD) = (180° − {=a+b}°) ÷ 2 = {c}°.", "m(BAD) = {a}° + {c}° = {x}°."])),
      K({ t: { min: 50, max: 130 }, x: "180 - t", d1: "t", d2: "(180 - t) / 2", d3: "t / 2", d4: "180 - t / 2" }, ["t % 2 == 0", "abs(t - 90) >= 4"],
        T("Dikdörtgen biçimindeki ABCD kâğıdının B köşesi, E noktası [BC] ve F noktası [AB] üzerinde olmak üzere [EF] boyunca katlanıyor; B köşesi B′ noktasına geliyor. m(B′EC) = {t}° olduğuna göre m(AFB′) kaç derecedir?",
          "Corner B of a rectangular sheet ABCD is folded along [EF], with E on [BC] and F on [AB]; B lands on B′. Given m(B′EC) = {t}°, what is m(AFB′) in degrees?",
          "Die Ecke B eines rechteckigen Blatts ABCD wird längs [EF] gefaltet (E auf [BC], F auf [AB]); B landet auf B′. Wie groß ist m(AFB′) in Grad, wenn m(B′EC) = {t}° ist?"),
        T(["Katlamada m(BEF) = m(FEB′) = (180° − {t}°) ÷ 2 = {=(180-t)/2}°.", "BEF dik üçgeninde m(BFE) = {=t/2}° olur; m(B′FE) de {=t/2}°'dir.", "m(AFB′) = 180° − 2 · {=t/2}° = {x}°."],
          ["The fold gives m(BEF) = m(FEB′) = (180° − {t}°) ÷ 2 = {=(180-t)/2}°.", "In right triangle BEF, m(BFE) = {=t/2}°, and m(B′FE) is also {=t/2}°.", "m(AFB′) = 180° − 2 · {=t/2}° = {x}°."],
          ["Beim Falten ist m(BEF) = m(FEB′) = (180° − {t}°) ÷ 2 = {=(180-t)/2}°.", "Im rechtwinkligen Dreieck BEF ist m(BFE) = {=t/2}°, ebenso m(B′FE).", "m(AFB′) = 180° − 2 · {=t/2}° = {x}°."])),
    ],
  }, [
    (v, f) => { const c = (180 - v.b - v.t) / 2, U = ucgen(v.b, c, 10), dc = Math.hypot(U.A[0] - 10, U.A[1]) / (2 * Math.cos(rad(c))); const P = { ...U, D: [10 - dc, 0] };
      return geo(f, { P, poly: [[["A", "B", "C"]]], seg: [["A", "D"]], tik: [["A", "D"], ["D", "C"]], aci: [["B", "C", "A", f.n(v.b) + "°"], ["A", "B", "D", f.n(v.t) + "°", 24], ["C", "A", "B", "?"]], ad: { D: [0, 1] } }); },
    (v, f) => { const c = 2 * (180 - v.p) - v.bb, U = ucgen(v.bb, c, 10), y = 10 / (1 / Math.tan(rad(v.bb / 2)) + 1 / Math.tan(rad(c / 2))); const P = { ...U, I: [y / Math.tan(rad(v.bb / 2)), y] };
      return geo(f, { P, poly: [[["A", "B", "C"]]], seg: [["B", "I"], ["C", "I"]], aci: [["B", "C", "A", f.n(v.bb) + "°", 22], ["I", "B", "C", f.n(v.p) + "°", 13], ["C", "A", "B", "?", 20]], ad: { I: [0, -1] } }); },
    (v, f) => { const m = v.p - v.a, l = 5, A = [0, 0], Pp = [l * Math.cos(rad(v.a)), -l * Math.sin(rad(v.a))], Q = [Pp[0] - l * Math.cos(rad(m)), Pp[1] - l * Math.sin(rad(m))], B = [Q[0] + l * Math.cos(rad(v.b)), Q[1] - l * Math.sin(rad(v.b))];
      const lo = Math.min(A[0], Q[0]) - 2, hi = Math.max(Pp[0], B[0]) + 2;
      return geo(f, { h: 200, P: { A, P: Pp, Q, B, K: [lo, 0], M: [hi, 0], N: [lo, B[1]], R: [hi, B[1]] }, seg: [["K", "M"], ["N", "R"], ["A", "P"], ["P", "Q"], ["Q", "B"]], ad: { K: 0, M: 0, N: 0, R: 0, A: [0, -1], B: [0, 1], P: [1, 0], Q: [-1, 0] },
        aci: [["A", "M", "P", f.n(v.a) + "°"], ["P", "A", "Q", f.n(v.p) + "°", 15], ["Q", "P", "B", "x", 15], ["B", "N", "Q", f.n(v.b) + "°"]], yazi: [[hi, 0.7, "d₁"], [hi, B[1] - 0.7, "d₂"]] }); },
    (v, f) => { const c = 180 - v.a - v.b, U = ucgen(v.b, c, 8), ac = Math.hypot(U.A[0] - 8, U.A[1]); const P = { ...U, D: [8 + ac, 0] };
      return geo(f, { P, poly: [[["A", "B", "C"]]], seg: [["C", "D"], ["A", "D"]], tik: [["A", "C"], ["C", "D"]], aci: [["B", "C", "A", f.n(v.b) + "°"], ["A", "B", "C", f.n(v.a) + "°", 15]], ad: { C: [0, 1] }, yazi: [] }); },
    (v, f) => { const fi = (180 - v.t) / 2, e = 4, F = [0, e * Math.tan(rad(fi))], B1 = [e + e * Math.cos(rad(v.t)), e * Math.sin(rad(v.t))], h = Math.max(F[1], B1[1]) + 1.6, w = Math.max(2.3 * e, B1[0] + 2);
      return geo(f, { h: 190, P: { A: [0, h], B: [0, 0], C: [w, 0], D: [w, h], E: [e, 0], F, "B′": B1 }, seg: [["A", "D"], ["D", "C"], ["C", "E"], ["F", "A"], ["E", "B", "dash"], ["B", "F", "dash"]], poly: [[["E", "F", "B′"], "liq2"]],
        aci: [["E", "C", "B′", f.n(v.t) + "°", 16], ["F", "A", "B′", "?", 15]], ad: { E: [0, 1], F: [-1, 0], "B′": [1, -1] } }); },
  ]);

  // ---------- 2) Eşlik ve benzerlik yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const Y = [
    {
      vars: { ...FL, ka: { min: 20, max: 44 }, c: { min: 25, max: 60 }, a: "if(s3 == 1, 30, ka)", Q: "if(s1 == 1, 180 - a - c, 180 - 2 * a - c)", R: "if(s2 == 1, 2 * a, a)" },
      where: ["s3 == 1 || ka != 30", "180 - 2 * a - c > 0"],
      text: yg("Şekildeki ABCD dörtgeninde |AB| = |AD|, |CB| = |CD|, m(BAC) = {a}° ve m(ACB) = {c}° olarak veriliyor.", "In quadrilateral ABCD, |AB| = |AD|, |CB| = |CD|, m(BAC) = {a}° and m(ACB) = {c}°.", "Im Viereck ABCD gilt |AB| = |AD|, |CB| = |CD|, m(BAC) = {a}° und m(ACB) = {c}°."),
      statements: Y3(T("m(ADC) = {Q}° olur.", "m(ADC) = {Q}°.", "Es gilt m(ADC) = {Q}°."), "s1 == 1",
        T("m(BAD) = {R}° olur.", "m(BAD) = {R}°.", "Es gilt m(BAD) = {R}°."), "s2 == 1",
        T("ABD üçgeni eşkenardır.", "Triangle ABD is equilateral.", "Das Dreieck ABD ist gleichseitig."), "a == 30"),
      steps: T(["[AC] ortak kenardır: ABC ≅ ADC (KKK).", "m(ADC) = m(ABC) = 180° − {a}° − {c}° = {=180-a-c}° ve m(BAD) = 2 · {a}° = {=2*a}°.", "|AB| = |AD| olduğundan ABD, ancak m(BAD) = 60° ise eşkenardır."],
        ["[AC] is a common side: ABC ≅ ADC (SSS).", "m(ADC) = m(ABC) = 180° − {a}° − {c}° = {=180-a-c}° and m(BAD) = 2 · {a}° = {=2*a}°.", "Since |AB| = |AD|, ABD is equilateral only if m(BAD) = 60°."],
        ["[AC] ist gemeinsam: ABC ≅ ADC (SSS).", "m(ADC) = m(ABC) = 180° − {a}° − {c}° = {=180-a-c}° und m(BAD) = 2 · {a}° = {=2*a}°.", "Wegen |AB| = |AD| ist ABD nur bei m(BAD) = 60° gleichseitig."]),
    },
    {
      vars: { ...FL, p: { min: 6, max: 12 }, q: { min: 5, max: 10 }, a: { min: 35, max: 75 }, Q: "if(s1 == 1, p, q)", R: "if(s2 == 1, a, 90 - a)" }, where: ["p != q", "a != 45"],
      text: yg("Şekilde [AD] ve [BC] doğru parçaları O noktasında kesişiyor; |AO| = |OD|, |BO| = |OC|'dir. |AB| = {p} cm, |AO| = {q} cm ve m(OAB) = {a}° olarak veriliyor.", "Segments [AD] and [BC] meet at O with |AO| = |OD| and |BO| = |OC|. Also |AB| = {p} cm, |AO| = {q} cm and m(OAB) = {a}°.", "Die Strecken [AD] und [BC] schneiden sich in O mit |AO| = |OD| und |BO| = |OC|. Außerdem ist |AB| = {p} cm, |AO| = {q} cm und m(OAB) = {a}°."),
      statements: Y3(T("|CD| = {Q} cm'dir.", "|CD| = {Q} cm.", "Es gilt |CD| = {Q} cm."), "s1 == 1",
        T("m(ODC) = {R}° olur.", "m(ODC) = {R}°.", "Es gilt m(ODC) = {R}°."), "s2 == 1",
        T("Verilenlerden AOB ≅ DOC eşliği doğrudan {if:s3 == 1|KAK|AKA} koşuluyla elde edilir.", "From the given data, AOB ≅ DOC follows directly by {if:s3 == 1|SAS|ASA}.", "Aus den Angaben folgt AOB ≅ DOC direkt nach {if:s3 == 1|SWS|WSW}."), "s3 == 1"),
      steps: T(["İki kenar ve aralarındaki ters açılar eşit: AOB ≅ DOC (KAK).", "Karşılıklı elemanlar: |CD| = |AB| = {p} cm ve m(ODC) = m(OAB) = {a}°."],
        ["Two sides and the vertically opposite angles between them are equal: AOB ≅ DOC (SAS).", "Corresponding parts: |CD| = |AB| = {p} cm and m(ODC) = m(OAB) = {a}°."],
        ["Zwei Seiten und die Scheitelwinkel dazwischen sind gleich: AOB ≅ DOC (SWS).", "Entsprechende Stücke: |CD| = |AB| = {p} cm und m(ODC) = m(OAB) = {a}°."]),
    },
    {
      vars: { ...FL, i: { min: 1, max: 7 }, m: "pick(i, 1, 2, 1, 3, 2, 3, 3)", n: "pick(i, 2, 1, 3, 1, 3, 2, 4)", u: { min: 2, max: 4 }, k: { min: 2, max: 5 }, Q: "if(s1 == 1, m * k, n * k)" }, where: [],
      text: yg("Şekildeki ABC üçgeninde D, [AB] üzerinde; E, [AC] üzerinde ve [DE] ∥ [BC] olarak veriliyor. |AD| = {=m*u} cm, |DB| = {=n*u} cm ve |BC| = {=(m+n)*k} cm'dir.", "In triangle ABC, D is on [AB], E is on [AC] and [DE] ∥ [BC]. |AD| = {=m*u} cm, |DB| = {=n*u} cm and |BC| = {=(m+n)*k} cm.", "Im Dreieck ABC liegt D auf [AB], E auf [AC] und [DE] ∥ [BC]. |AD| = {=m*u} cm, |DB| = {=n*u} cm, |BC| = {=(m+n)*k} cm."),
      statements: Y3(T("|DE| = {Q} cm'dir.", "|DE| = {Q} cm.", "Es gilt |DE| = {Q} cm."), "s1 == 1",
        T("ADE üçgeninin çevresinin ABC üçgeninin çevresine oranı {if:s2 == 1|{m}|{n}}/{=m+n} olur.", "The ratio of the perimeter of ADE to that of ABC is {if:s2 == 1|{m}|{n}}/{=m+n}.", "Das Verhältnis der Umfänge von ADE und ABC ist {if:s2 == 1|{m}|{n}}/{=m+n}."), "s2 == 1",
        T("ADE üçgeninin alanının ABC üçgeninin alanına oranı {if:s3 == 1|{=m*m}/{=(m+n)*(m+n)}|{m}/{=m+n}} olur.", "The ratio of the area of ADE to that of ABC is {if:s3 == 1|{=m*m}/{=(m+n)*(m+n)}|{m}/{=m+n}}.", "Das Verhältnis der Flächen von ADE und ABC ist {if:s3 == 1|{=m*m}/{=(m+n)*(m+n)}|{m}/{=m+n}}."), "s3 == 1"),
      steps: T(["ADE ~ ABC (AA); benzerlik oranı |AD| / |AB| = {=m*u} / {=(m+n)*u} = {m}/{=m+n}.", "|DE| = {=(m+n)*k} · {m}/{=m+n} = {=m*k} cm; çevre oranı {m}/{=m+n}, alan oranı {=m*m}/{=(m+n)*(m+n)}."],
        ["ADE ~ ABC (AA); scale factor |AD| / |AB| = {=m*u} / {=(m+n)*u} = {m}/{=m+n}.", "|DE| = {=(m+n)*k} · {m}/{=m+n} = {=m*k} cm; perimeter ratio {m}/{=m+n}, area ratio {=m*m}/{=(m+n)*(m+n)}."],
        ["ADE ~ ABC (WW); Ähnlichkeitsfaktor |AD| / |AB| = {=m*u} / {=(m+n)*u} = {m}/{=m+n}.", "|DE| = {=(m+n)*k} · {m}/{=m+n} = {=m*k} cm; Umfangsverhältnis {m}/{=m+n}, Flächenverhältnis {=m*m}/{=(m+n)*(m+n)}."]),
    },
    {
      vars: { ...FL, j: { min: 1, max: 3 }, h: "j + 3 * (1 - s3)", a: "pick(h, 3, 6, 9, 4, 5, 4)", b: "pick(h, 4, 8, 12, 5, 6, 6)", c: "pick(h, 5, 10, 15, 6, 7, 7)", k: { min: 2, max: 3 }, e: "k * c + 1 - s1", Q: "if(s2 == 1, (k - 1) * (a + b + c) + 1 - s1, k * (a + b + c) + 1 - s1)" }, where: [],
      text: yg("Şekilde kenar uzunlukları cm cinsinden verilen ABC ve DEF üçgenleri çizilmiştir.", "The figure shows triangles ABC and DEF with their side lengths in cm.", "Die Abbildung zeigt die Dreiecke ABC und DEF mit ihren Seitenlängen in cm."),
      statements: Y3(T("ABC ve DEF üçgenleri benzerdir.", "Triangles ABC and DEF are similar.", "Die Dreiecke ABC und DEF sind ähnlich."), "s1 == 1",
        T("DEF üçgeninin çevresi, ABC üçgeninin çevresinden {Q} cm fazladır.", "The perimeter of DEF exceeds that of ABC by {Q} cm.", "Der Umfang von DEF ist um {Q} cm größer als der von ABC."), "s2 == 1",
        T("ABC dik üçgendir.", "ABC is a right triangle.", "ABC ist ein rechtwinkliges Dreieck."), "a * a + b * b == c * c"),
      steps: T(["Oranlar: {=k*a}/{a} = {k}, {=k*b}/{b} = {k}, {e}/{c}{if:s1 == 1| = {k} olduğundan üçgenler benzerdir (KKK).| ≠ {k} olduğundan üçgenler benzer değildir.}", "Çevreler {=a+b+c} cm ve {=k*a+k*b+e} cm; fark {=k*a+k*b+e-a-b-c} cm.", "{a}² + {b}² = {=a*a+b*b}, {c}² = {=c*c}."],
        ["Ratios: {=k*a}/{a} = {k}, {=k*b}/{b} = {k}, {e}/{c}{if:s1 == 1| = {k}, so the triangles are similar (SSS).| ≠ {k}, so they are not similar.}", "Perimeters {=a+b+c} cm and {=k*a+k*b+e} cm; difference {=k*a+k*b+e-a-b-c} cm.", "{a}² + {b}² = {=a*a+b*b}, {c}² = {=c*c}."],
        ["Verhältnisse: {=k*a}/{a} = {k}, {=k*b}/{b} = {k}, {e}/{c}{if:s1 == 1| = {k}, also sind die Dreiecke ähnlich (SSS).| ≠ {k}, also sind sie nicht ähnlich.}", "Umfänge {=a+b+c} cm und {=k*a+k*b+e} cm; Unterschied {=k*a+k*b+e-a-b-c} cm.", "{a}² + {b}² = {=a*a+b*b}, {c}² = {=c*c}."]),
    },
    {
      vars: { ...FL, p: { min: 6, max: 11 }, m: { min: 3, max: 6 }, r: { min: 5, max: 12 }, Q: "if(s1 == 1, p, m)", R: "if(s2 == 1, 2 * r, r + m)" }, where: ["p != m", "r != m", "r > abs(p - m) + 1", "r < p + m - 1"],
      text: yg("ABCD paralelkenarında E, [BC] kenarının orta noktasıdır. AE doğrusu ile DC doğrusu F noktasında kesişiyor (şekil). |AB| = {p} cm, |BC| = {=2*m} cm ve |AE| = {r} cm'dir.", "In parallelogram ABCD, E is the midpoint of [BC]. Line AE meets line DC at F. |AB| = {p} cm, |BC| = {=2*m} cm and |AE| = {r} cm.", "Im Parallelogramm ABCD ist E der Mittelpunkt von [BC]. Die Gerade AE schneidet die Gerade DC in F. |AB| = {p} cm, |BC| = {=2*m} cm, |AE| = {r} cm."),
      statements: Y3(T("|CF| = {Q} cm'dir.", "|CF| = {Q} cm.", "Es gilt |CF| = {Q} cm."), "s1 == 1",
        T("|AF| = {R} cm'dir.", "|AF| = {R} cm.", "Es gilt |AF| = {R} cm."), "s2 == 1",
        T("ADF üçgeninin alanı, ABCD paralelkenarının {if:s3 == 1|alanına eşittir|alanının 2 katıdır}.", "The area of triangle ADF {if:s3 == 1|equals|is twice} the area of parallelogram ABCD.", "Die Fläche des Dreiecks ADF ist {if:s3 == 1|gleich der|doppelt so groß wie die} Fläche des Parallelogramms ABCD."), "s3 == 1"),
      steps: T(["|BE| = |EC|, ters açılar ve iç ters açılar eşit: ABE ≅ FCE (AKA).", "|CF| = |AB| = {p} cm ve |AF| = 2 · |AE| = {=2*r} cm.", "ABE parçası yerine eş olan FCE konursa ADF elde edilir; alanlar eşittir."],
        ["|BE| = |EC| with vertically opposite and alternate angles: ABE ≅ FCE (ASA).", "|CF| = |AB| = {p} cm and |AF| = 2 · |AE| = {=2*r} cm.", "Replacing piece ABE by the congruent FCE turns ABCD into ADF, so the areas are equal."],
        ["|BE| = |EC| mit Scheitel- und Wechselwinkeln: ABE ≅ FCE (WSW).", "|CF| = |AB| = {p} cm und |AF| = 2 · |AE| = {=2*r} cm.", "Ersetzt man ABE durch das kongruente FCE, entsteht ADF; die Flächen sind gleich."]),
    },
  ];
  add({ id: "mat-9-eslik-yargi", topic: "mat-geometri", level: 2, type: "statements", ...Y[0], scenarios: [{}, ...Y.slice(1)] }, [
    (v, f) => { const c = v.c, a = v.a, d = 10, ab = (d * Math.sin(rad(c))) / Math.sin(rad(a + c)); const B = [ab * Math.sin(rad(a)), -ab * Math.cos(rad(a))];
      return geo(f, { h: 210, P: { A: [0, 0], B: [-B[0], B[1]], C: [0, -d], D: [B[0], B[1]] }, poly: [[["A", "B", "C", "D"]]], seg: [["A", "C"]], tik: [["A", "B"], ["A", "D"], ["C", "B", 2], ["C", "D", 2]], aci: [["A", "B", "C", f.n(a) + "°", 20], ["C", "A", "B", f.n(c) + "°", 22]] }); },
    (v, f) => { const A = [-v.q * 1, 0], O = [0, 0], t = rad(v.a), ab = v.p; const B = [A[0] + ab * Math.cos(t), ab * Math.sin(t)];
      return geo(f, { P: { A, B, O, C: [-B[0], -B[1]], D: [v.q, 0] }, poly: [[["A", "B", "O"]], [["D", "C", "O"]]], tik: [["A", "O"], ["O", "D"], ["B", "O", 2], ["O", "C", 2]], aci: [["A", "O", "B", f.n(v.a) + "°", 17]], boy: [["A", "B", f.n(v.p) + " cm"]], ad: { O: [0, 1], A: [-1, 0], D: [1, 0] }, yazi: [] }); },
    (v, f) => { const r = v.m / (v.m + v.n), ab = (v.m + v.n) * v.u, A = [ab * Math.cos(rad(62)), ab * Math.sin(rad(62))], B = [0, 0], C = [(v.m + v.n) * v.k, 0], on = (p) => [A[0] + r * (p[0] - A[0]), A[1] + r * (p[1] - A[1])];
      return geo(f, { P: { A, B, C, D: on(B), E: on(C) }, poly: [[["A", "B", "C"]]], seg: [["D", "E"]], boy: [["A", "D", f.n(v.m * v.u) + " cm"], ["D", "B", f.n(v.n * v.u) + " cm"], ["B", "C", f.n((v.m + v.n) * v.k) + " cm"]], ad: { D: [1, 1], E: [1, -0.3] } }); },
    (v, f) => { const uc = (x, y, c, a, b, s) => { const px = (c * c + b * b - a * a) / (2 * c); return [[x, y], [x + c * s, y], [x + px * s, y + Math.sqrt(b * b - px * px) * s]]; };
      const sc = 10 / v.e, hd = uc(0, 0, v.e, v.k * v.a, v.k * v.b, sc)[2][1], U = uc(0, hd + 1.6, v.c, v.a, v.b, sc), V = uc(0, 0, v.e, v.k * v.a, v.k * v.b, sc);
      return geo(f, { h: 190, P: { A: U[2], B: U[0], C: U[1], D: V[2], E: V[0], F: V[1] }, poly: [[["A", "B", "C"]], [["D", "E", "F"]]], boy: [["A", "B", f.n(v.b)], ["B", "C", f.n(v.c)], ["A", "C", f.n(v.a)], ["D", "E", f.n(v.k * v.b)], ["E", "F", f.n(v.e)], ["D", "F", f.n(v.k * v.a)]] }); },
    (v, f) => { const h = 2 * v.m, p = v.p, x = (v.r * v.r - p * p - v.m * v.m) / (2 * p * v.m), t = Math.acos(Math.max(-0.95, Math.min(0.95, x))), D = [h * Math.cos(t), h * Math.sin(t)];
      const A = [0, 0], B = [p, 0], C = [p + D[0], D[1]], E = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], F = [2 * E[0], 2 * E[1]];
      return geo(f, { h: 180, P: { A, B, C, D, E, F }, poly: [[["A", "B", "C", "D"]]], seg: [["A", "F"], ["C", "F"]], tik: [["B", "E"], ["E", "C"]], boy: [["A", "B", f.n(p) + " cm"]], ad: { E: [1, 0.4] } }); },
  ]);

  // ---------- 3) Açık uçlu: benzerlikle ölçme ----------
  const golgeV = { h: { values: [1, 2] }, g: { values: [1.2, 1.5, 1.6, 2.4, 2.5] }, k: { min: 3, max: 8 }, u: { values: [0.4, 0.5, 0.8, 1] }, j: { min: 2, max: 5 }, w: { values: [1.2, 1.5, 1.8, 2] } };
  const golgeP = [
    num(1, "", "k", ["Ağacın gölgesi çubuğun gölgesinin kaç katıdır?", "How many times as long as the stick's shadow is the tree's shadow?", "Wie viele Male so lang wie der Schatten des Stabs ist der Baumschatten?"], ["{=g*k} / {g} = {k}.", "{=g*k} / {g} = {k}.", "{=g*k} / {g} = {k}."]),
    num(2, "m", "h * k", ["Ağacın boyu kaç metredir?", "How tall is the tree, in metres?", "Wie hoch ist der Baum in Metern?"], ["Üçgenler benzerdir: boy = {h} · {k} = {=h*k} m.", "The triangles are similar: height = {h} · {k} = {=h*k} m.", "Die Dreiecke sind ähnlich: Höhe = {h} · {k} = {=h*k} m."]),
    num(2, "m", "(g + u) * k", ["Daha sonra çubuğun gölgesi {=g+u} m oluyor. O anda ağacın gölgesi kaç metredir?", "Later the stick's shadow is {=g+u} m long. How long is the tree's shadow then?", "Später ist der Schatten des Stabs {=g+u} m lang. Wie lang ist dann der Baumschatten?"], ["{=h*k} · {=g+u} / {h} = {=(g+u)*k} m.", "{=h*k} · {=g+u} / {h} = {=(g+u)*k} m.", "{=h*k} · {=g+u} / {h} = {=(g+u)*k} m."], { partial: [{ points: 1, text: T("Aynı anda oranın eşit olduğunu yazar.", "Writes that the ratio is the same at one moment.", "Schreibt, dass das Verhältnis im selben Moment gleich ist.") }] }),
    num(2, "m", "w + h * j", ["İlk ölçüm anında başka bir ağacın gölgesinin {=g*j} metresi yere, kalanı bir duvara düşüyor; duvardaki gölgenin yüksekliği {w} m'dir. Bu ağacın boyu kaç metredir?", "At the first moment, another tree casts {=g*j} m of shadow on the ground and the rest on a wall, reaching {w} m up the wall. How tall is this tree?", "Im ersten Moment fallen von einem anderen Baumschatten {=g*j} m auf den Boden, der Rest reicht {w} m hoch an eine Wand. Wie hoch ist dieser Baum?"], ["Yerdeki parça {h} · {=g*j} / {g} = {=h*j} m yüksekliğe karşılık gelir; boy = {=h*j} + {w} = {=w+h*j} m.", "The ground part corresponds to {h} · {=g*j} / {g} = {=h*j} m of height; total {=h*j} + {w} = {=w+h*j} m.", "Der Bodenteil entspricht {h} · {=g*j} / {g} = {=h*j} m Höhe; Summe {=h*j} + {w} = {=w+h*j} m."]),
    metin(["Ölçümlerin neden aynı anda yapılması gerektiğini benzerlik koşulunu kullanarak açıklayınız.", "Using a similarity condition, explain why the measurements must be taken at the same time.", "Erkläre mit einer Ähnlichkeitsbedingung, warum gleichzeitig gemessen werden muss."],
      ["Aynı anda güneş ışınları paraleldir ve yerle aynı açıyı yapar; her iki üçgende bir dik açı da vardır. İki açı eşit olduğundan üçgenler benzerdir (AA). Zaman değişirse ışınların açısı değişir ve oran korunmaz.", "At the same moment the sun's rays are parallel and make the same angle with the ground; both triangles also have a right angle. Two equal angles give similar triangles (AA). At another time the angle changes and the ratio is lost.", "Im selben Moment sind die Sonnenstrahlen parallel und bilden mit dem Boden denselben Winkel; beide Dreiecke haben auch einen rechten Winkel. Zwei gleiche Winkel ergeben Ähnlichkeit (WW). Zu anderer Zeit ändert sich der Winkel und das Verhältnis gilt nicht."],
      [["Işınların yerle aynı açıyı yaptığını belirtir.", "States the rays make the same angle with the ground.", "Nennt denselben Einfallswinkel."], ["AA benzerliğine ya da oranın korunmasına bağlar.", "Links this to AA similarity and equal ratios.", "Verbindet dies mit WW-Ähnlichkeit und gleichen Verhältnissen."]]),
  ];
  const golgeF = (v, f) => { const H = v.h * v.k, G = v.g * v.k, o = G * 1.15;
    return geo(f, { h: 150, P: { A: [0, 0], B: [0, H], C: [G, 0], D: [o, 0], E: [o, v.h], F: [o + v.g, 0] }, ad: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 },
      seg: [["A", "B", "ln thick"], ["A", "C", "ln"], ["B", "C", "dash"], ["D", "E", "ln thick"], ["D", "F", "ln"], ["E", "F", "dash"]], dik: [["A", "B", "C"]],
      boy: [["A", "B", "?"], ["A", "C", f.n(G) + " m"]], yazi: [[o - G * 0.02, v.h + H * 0.1, f.n(v.h) + " m"], [o + v.g / 2, -H * 0.11, f.n(v.g) + " m"]] }); };

  const aynaV = { k: { min: 4, max: 12 }, m: { min: 3, max: 9 }, dd: { values: [1.5, 2.5, 3] } };
  const aynaP = [
    num(1, "", "k", ["Aynanın binaya uzaklığı, öğrenciye uzaklığının kaç katıdır?", "How many times as far from the mirror is the building as the student?", "Wie viele Male so weit wie der Schüler ist das Gebäude vom Spiegel entfernt?"], ["{=2*k} / 2 = {k}.", "{=2*k} / 2 = {k}.", "{=2*k} / 2 = {k}."]),
    num(2, "m", "1.5 * k", ["Binanın yüksekliği kaç metredir?", "How high is the building, in metres?", "Wie hoch ist das Gebäude in Metern?"], ["Üçgenler benzerdir: {=1.5*k} m = 1,5 · {k}.", "The triangles are similar: 1.5 · {k} = {=1.5*k} m.", "Die Dreiecke sind ähnlich: 1,5 · {k} = {=1.5*k} m."]),
    num(2, "m", "2.5 * (k + 1)", ["Işığın binanın tepesinden aynaya, aynadan öğrencinin gözüne aldığı toplam yol kaç metredir?", "What is the total length of the light path from the top of the building to the mirror and on to the student's eye?", "Wie lang ist der gesamte Lichtweg von der Gebäudespitze zum Spiegel und weiter zum Auge?"], ["Gözden aynaya √(1,5² + 2²) = 2,5 m; benzer üçgende {=2.5*k} m. Toplam {=2.5*(k+1)} m.", "Eye to mirror √(1.5² + 2²) = 2.5 m; in the similar triangle {=2.5*k} m. Total {=2.5*(k+1)} m.", "Auge–Spiegel √(1,5² + 2²) = 2,5 m; im ähnlichen Dreieck {=2.5*k} m. Summe {=2.5*(k+1)} m."], { partial: [{ points: 1, text: T("Bir parçayı Pisagor ile bulur.", "Finds one segment with Pythagoras.", "Bestimmt eine Strecke mit Pythagoras.") }] }),
    num(2, "m", "m * dd", ["Aynı öğrenci yüksekliği {=1.5*m} m olan başka bir binanın tepesini aynadan {dd} m uzaktayken görüyor. Bu durumda aynanın binaya uzaklığı kaç metredir?", "The same student sees the top of another building, {=1.5*m} m high, while standing {dd} m from the mirror. How far is the mirror from that building?", "Derselbe Schüler sieht die Spitze eines anderen, {=1.5*m} m hohen Gebäudes, wenn er {dd} m vom Spiegel entfernt steht. Wie weit ist der Spiegel von diesem Gebäude?"], ["{=1.5*m} / 1,5 = {m} kat; uzaklık = {m} · {dd} = {=m*dd} m.", "{=1.5*m} / 1.5 = {m} times; distance = {m} · {dd} = {=m*dd} m.", "{=1.5*m} / 1,5 = {m}-mal; Abstand = {m} · {dd} = {=m*dd} m."]),
    metin(["Öğrencinin ve binanın oluşturduğu iki üçgenin neden benzer olduğunu açıklayınız.", "Explain why the two triangles formed by the student and the building are similar.", "Erkläre, warum die beiden Dreiecke von Schüler und Gebäude ähnlich sind."],
      ["Ayna yansımasında gelen ve yansıyan ışın aynayla eşit açı yapar. Öğrenci ve bina yere diktir; dolayısıyla iki üçgende birer dik açı ve eşit birer dar açı vardır (AA).", "On reflection the incoming and outgoing rays make equal angles with the mirror. Student and building stand upright, so each triangle has a right angle and an equal acute angle (AA).", "Bei der Spiegelung bilden einfallender und reflektierter Strahl gleiche Winkel mit dem Spiegel. Schüler und Gebäude stehen senkrecht, also haben beide Dreiecke einen rechten und einen gleichen spitzen Winkel (WW)."],
      [["Yansımada açıların eşit olduğunu belirtir.", "States equal reflection angles.", "Nennt gleiche Reflexionswinkel."], ["Dik açılarla birlikte AA benzerliği sonucuna varır.", "Concludes AA similarity with the right angles.", "Folgert WW-Ähnlichkeit mit den rechten Winkeln."]]),
  ];
  const aynaF = (v, f) => { const d = 2, D = 2 * v.k, e = 1.5, H = 1.5 * v.k;
    return geo(f, { h: 160, P: { U: [-d - D * 0.19, 0], W: [0, -H * 0.2], G: [-d, e], Z: [-d, 0], M: [0, 0], B: [D, 0], Tp: [D, H] }, ad: { U: 0, W: 0, G: 0, Z: 0, M: 0, B: 0, Tp: 0 },
      seg: [["Z", "B", "ln"], ["Z", "G", "ln thick"], ["B", "Tp", "ln thick"], ["G", "M", "dash"], ["M", "Tp", "dash"]], dik: [["Z", "G", "M"], ["B", "Tp", "M"]],
      boy: [["M", "B", f.n(D) + " m"], ["B", "Tp", "?"]], yazi: [[-d - D * 0.13, e * 0.5, f.n(1.5) + " m"], [-d / 2, -H * 0.08, "2 m"], [D * 0.08, -H * 0.17, L(f, "ayna", "mirror", "Spiegel")]] }); };

  const nehirV = { i: { min: 0, max: 1 }, t: { min: 4, max: 12 }, q: { values: [2, 3] }, a: "(3 + i) * t", m: "(4 - i) * t" };
  const nehirP = [
    num(2, "m", "a", ["Irmağın genişliği |AB| kaç metredir?", "What is the width |AB| of the river, in metres?", "Wie breit ist der Fluss |AB| in Metern?"], ["ABC ~ EDC: |AB| = {=a/q} · {m} / {=m/q} = {a} m.", "ABC ~ EDC: |AB| = {=a/q} · {m} / {=m/q} = {a} m.", "ABC ~ EDC: |AB| = {=a/q} · {m} / {=m/q} = {a} m."]),
    num(2, "m", "5 * t", ["|AC| kaç metredir?", "How long is |AC|, in metres?", "Wie lang ist |AC| in Metern?"], ["√({a}² + {m}²) = {=5*t} m.", "√({a}² + {m}²) = {=5*t} m.", "√({a}² + {m}²) = {=5*t} m."]),
    num(2, "m", "5 * t + 5 * t / q", ["A noktasından E noktasına uzaklık |AE| kaç metredir?", "What is the distance |AE| in metres?", "Wie groß ist |AE| in Metern?"], ["|CE| = {=5*t} / {q} = {=5*t/q} m; |AE| = {=5*t+5*t/q} m.", "|CE| = {=5*t} / {q} = {=5*t/q} m; |AE| = {=5*t+5*t/q} m.", "|CE| = {=5*t} / {q} = {=5*t/q} m; |AE| = {=5*t+5*t/q} m."]),
    num(2, "m", "a", ["D noktası, |CD| = |BC| = {m} m olacak biçimde seçilseydi |DE| kaç metre olurdu?", "If D had been chosen so that |CD| = |BC| = {m} m, how long would |DE| be?", "Wäre D so gewählt worden, dass |CD| = |BC| = {m} m ist: Wie lang wäre |DE|?"], ["Üçgenler eş olur (AKA): |DE| = |AB| = {a} m.", "The triangles are congruent (ASA): |DE| = |AB| = {a} m.", "Die Dreiecke sind kongruent (WSW): |DE| = |AB| = {a} m."]),
    metin(["ABC ve EDC üçgenlerinin benzerlik koşulunu yazıp her eşit açıyı gerekçelendiriniz.", "Name the similarity condition for triangles ABC and EDC and justify each equal angle.", "Nenne die Ähnlichkeitsbedingung für die Dreiecke ABC und EDC und begründe jeden gleichen Winkel."],
      ["B ve D açıları diktir; C noktasındaki açılar ters açılar olduğundan eşittir. İki açı eşit olduğundan ABC ~ EDC (AA).", "The angles at B and D are right angles; the angles at C are vertically opposite, hence equal. Two equal angles give ABC ~ EDC (AA).", "Die Winkel bei B und D sind rechte Winkel; die Winkel bei C sind Scheitelwinkel und daher gleich. Daraus folgt ABC ~ EDC (WW)."],
      [["Dik açıları ve ters açıları gösterir.", "Points out the right angles and vertical angles.", "Zeigt die rechten Winkel und Scheitelwinkel."], ["AA benzerliği olduğunu yazar.", "Writes AA similarity.", "Schreibt WW-Ähnlichkeit."]]),
  ];
  const nehirF = (v, f) => { const n = v.m / v.q, p = v.a / v.q;
    return geo(f, { h: 185, P: { A: [0, v.a], B: [0, 0], C: [v.m, 0], D: [v.m + n, 0], E: [v.m + n, -p] }, seg: [["A", "B", "ln thick"], ["B", "D", "ln"], ["D", "E", "ln thick"], ["A", "E", "dash"]], dik: [["B", "A", "C"], ["D", "E", "C"]],
      boy: [["B", "C", f.n(v.m) + " m"], ["C", "D", f.n(n) + " m", -1], ["D", "E", f.n(p) + " m"]], ad: { B: [-1, 1], C: [-0.3, 1], D: [1, -0.6] }, yazi: [[v.m * 0.75, v.a * 0.6, L(f, "ırmak", "river", "Fluss")]] }); };

  const kamV = { n: { min: 4, max: 7 }, im: { values: [6, 12] }, dp: { values: [20, 30, 40] }, z: { values: [2, 3] } };
  const kamP = [
    num(2, "cm", "im", ["Perdedeki görüntünün boyu kaç cm'dir?", "How tall is the image on the screen, in cm?", "Wie hoch ist das Bild auf dem Schirm in cm?"], ["Benzer üçgenler: {=im*n} · {dp} / {=dp*n} = {im} cm.", "Similar triangles: {=im*n} · {dp} / {=dp*n} = {im} cm.", "Ähnliche Dreiecke: {=im*n} · {dp} / {=dp*n} = {im} cm."]),
    num(2, "cm", "dp * n * z", ["Görüntü boyunun {=im/z} cm olması için mum delikten kaç cm uzağa konmalıdır?", "How far from the hole must the candle stand for the image to be {=im/z} cm tall?", "Wie weit vom Loch muss die Kerze stehen, damit das Bild {=im/z} cm hoch ist?"], ["Görüntü {z} kat küçülürse uzaklık {z} kat artar: {=dp*n*z} cm.", "An image {z} times smaller needs {z} times the distance: {=dp*n*z} cm.", "Ein {z}-mal kleineres Bild braucht den {z}-fachen Abstand: {=dp*n*z} cm."], { kesir: true }),
    num(2, "cm", "dp * 1.5", ["Mum ilk yerindeyken görüntü {=im*1.5} cm olsun isteniyor. Kutunun derinliği kaç cm yapılmalıdır?", "With the candle in its first position the image should be {=im*1.5} cm tall. How deep must the box be?", "Bei der ursprünglichen Kerzenposition soll das Bild {=im*1.5} cm hoch sein. Wie tief muss die Kiste sein?"], ["{=im*1.5} · {=dp*n} / {=im*n} = {=dp*1.5} cm.", "{=im*1.5} · {=dp*n} / {=im*n} = {=dp*1.5} cm.", "{=im*1.5} · {=dp*n} / {=im*n} = {=dp*1.5} cm."]),
    num(2, "", "n * n", ["İlk kutuda, mumun yerine konan kare bir levhanın alanı görüntüsünün alanının kaç katıdır?", "In the first box, a square board stands where the candle was. Its area is how many times the area of its image?", "Beim ersten Kasten steht an der Stelle der Kerze eine quadratische Platte. Wie viele Male so groß wie ihr Bild ist ihre Fläche?"], ["Uzunluk oranı {n}, alan oranı {n}² = {=n*n}.", "Length ratio {n}, area ratio {n}² = {=n*n}.", "Längenverhältnis {n}, Flächenverhältnis {n}² = {=n*n}."]),
    metin(["Görüntünün neden baş aşağı olduğunu açıklayınız.", "Explain why the image is upside down.", "Erkläre, warum das Bild auf dem Kopf steht."],
      ["Işık doğrusal yayılır ve bütün ışınlar delikten geçer. Mumun tepesinden gelen ışın delikten geçtikten sonra aşağıya, dibinden gelen ışın yukarıya gider; bu nedenle görüntü ters olur.", "Light travels in straight lines and every ray passes through the hole. The ray from the top of the candle continues downwards and the ray from the bottom upwards, so the image is inverted.", "Licht breitet sich geradlinig aus und alle Strahlen gehen durch das Loch. Der Strahl von der Kerzenspitze läuft danach nach unten, der vom Fuß nach oben; daher ist das Bild umgekehrt."],
      [["Işığın doğrusal yayıldığını belirtir.", "States that light travels in straight lines.", "Nennt die geradlinige Ausbreitung."], ["Işınların delikte kesişip yer değiştirdiğini açıklar.", "Explains that the rays cross at the hole.", "Erklärt, dass sich die Strahlen im Loch kreuzen."]]),
  ];
  const kamF = (v, f) => { const D = v.dp * v.n, h = v.im * v.n, hs = h, dp = v.dp;
    return geo(f, { h: 150, P: { M: [0, 0], N: [0, hs], O: [D, hs / 2], P: [D + dp, hs / 2 - (hs / 2) * (dp / D)], Q: [D + dp, hs / 2 + (hs / 2) * (dp / D)], R: [D, hs], S: [D, 0] }, ad: { M: 0, N: 0, O: 0, P: 0, Q: 0, R: 0, S: 0 },
      seg: [["M", "N", "ln thick"], ["N", "P", "dash"], ["M", "Q", "dash"], ["Q", "P", "ln thick"], ["R", "O", "ln"], ["O", "S", "ln"]],
      boy: [["M", "N", f.n(h) + " cm"]], yazi: [[D / 2, -hs * 0.14, f.n(D) + " cm"], [D + dp / 2, -hs * 0.14, f.n(v.dp) + " cm"], [D, hs * 1.12, L(f, "delik", "hole", "Loch")]] }); };

  const parkV = { j: { min: 1, max: 4 }, a: "pick(j, 3, 6, 9, 5)", b: "pick(j, 4, 8, 12, 12)", c: "pick(j, 5, 10, 15, 13)", n: { values: [1000, 2000, 2500, 5000] }, t: { min: 2, max: 9 } };
  const parkP = [
    num(1, "m", "c * n / 100", ["Parkın en uzun kenarı gerçekte kaç metredir?", "How long is the longest side of the park in reality, in metres?", "Wie lang ist die längste Seite des Parks in Wirklichkeit, in Metern?"], ["{c} cm · {n} = {=c*n} cm = {=c*n/100} m.", "{c} cm · {n} = {=c*n} cm = {=c*n/100} m.", "{c} cm · {n} = {=c*n} cm = {=c*n/100} m."]),
    num(2, "m", "(a + b + c) * n / 100", ["Parkın çevresine çit çekilirse kaç metre çit gerekir?", "How many metres of fence are needed to enclose the park?", "Wie viele Meter Zaun braucht man um den Park?"], ["({a} + {b} + {c}) · {n} / 100 = {=(a+b+c)*n/100} m.", "({a} + {b} + {c}) · {n} / 100 = {=(a+b+c)*n/100} m.", "({a} + {b} + {c}) · {n} / 100 = {=(a+b+c)*n/100} m."]),
    num(2, "m²", "a * n / 100 * (b * n / 100) / 2", ["Parkın gerçek alanı kaç metrekaredir?", "What is the real area of the park in square metres?", "Wie groß ist die wirkliche Fläche des Parks in Quadratmetern?"], ["{=a*n/100} · {=b*n/100} / 2 = {=a*n/100*b*n/100/2} m².", "{=a*n/100} · {=b*n/100} / 2 = {=a*n/100*b*n/100/2} m².", "{=a*n/100} · {=b*n/100} / 2 = {=a*n/100*b*n/100/2} m²."], { partial: [{ points: 1, text: T("Kenarları önce gerçek uzunluğa çevirir.", "Converts the sides to real lengths first.", "Rechnet die Seiten zuerst um.") }] }),
    num(2, "cm²", "t", ["Parkta gerçek alanı {=t*n*n/10000} m² olan bir havuz haritada kaç cm² yer kaplar?", "A pond in the park has a real area of {=t*n*n/10000} m². How many cm² does it cover on the map?", "Ein Teich im Park ist in Wirklichkeit {=t*n*n/10000} m² groß. Wie viele cm² bedeckt er auf dem Plan?"], ["Haritada 1 cm², {=n/100} m × {=n/100} m demektir: {=t*n*n/10000} / {=n*n/10000} = {t} cm².", "1 cm² on the map means {=n/100} m × {=n/100} m: {=t*n*n/10000} / {=n*n/10000} = {t} cm².", "1 cm² entspricht {=n/100} m × {=n/100} m: {=t*n*n/10000} / {=n*n/10000} = {t} cm²."]),
    metin(["Bir öğrenci \"Ölçek 1 : {n} olduğuna göre gerçek alan harita alanının {n} katıdır.\" diyor. Bu ifadeyi değerlendiriniz.", "A student says: \"At a scale of 1 : {n} the real area is {n} times the map area.\" Evaluate this.", "Ein Schüler sagt: \"Beim Maßstab 1 : {n} ist die wirkliche Fläche {n}-mal so groß wie die auf dem Plan.\" Bewerte das."],
      ["İfade yanlıştır. Ölçek uzunluk oranıdır; benzer şekillerde alan oranı uzunluk oranının karesidir. Her iki boyut da {n} kat büyüdüğünden alan {n}² kat büyür.", "It is wrong. The scale is a ratio of lengths; for similar figures the area ratio is its square. Both dimensions grow {n} times, so the area grows {n}² times.", "Das ist falsch. Der Maßstab ist ein Längenverhältnis; bei ähnlichen Figuren ist das Flächenverhältnis sein Quadrat. Beide Maße wachsen {n}-fach, die Fläche also {n}²-fach."],
      [["İfadenin yanlış olduğunu söyler.", "Says the statement is wrong.", "Nennt die Aussage falsch."], ["Alan oranının ölçeğin karesi olduğunu gerekçelendirir.", "Justifies that area scales with the square.", "Begründet das Quadrat für Flächen."]]),
  ];
  const parkF = (v, f) => geo(f, { h: 150, P: { A: [0, 0], B: [v.b, 0], C: [0, v.a] }, poly: [[["A", "B", "C"], "liq"]], dik: [["A", "B", "C"]], boy: [["A", "B", f.n(v.b) + " cm"], ["A", "C", f.n(v.a) + " cm"]], yazi: [[v.b * 0.3, v.a * 0.3, L(f, "park planı", "park map", "Parkplan")]] });

  const SAHNE = [
    [golgeV, golgeP, golgeF, gir("Güneşli bir günde bir öğrenci, {h} m boyundaki dik bir çubuğun gölgesini {g} m, aynı anda bir ağacın gölgesini {=g*k} m ölçüyor.", "On a sunny day a student measures the shadow of a {h} m upright stick as {g} m and, at the same moment, the shadow of a tree as {=g*k} m.", "An einem sonnigen Tag misst ein Schüler den Schatten eines {h} m langen senkrechten Stabs mit {g} m und gleichzeitig den eines Baums mit {=g*k} m.")],
    [aynaV, aynaP, aynaF, gir("Göz yüksekliği 1,5 m olan bir öğrenci, yerdeki küçük bir aynadan 2 m uzakta durunca aynada bir binanın tepesini görüyor. Aynanın binaya uzaklığı {=2*k} m'dir.", "A student whose eyes are 1.5 m above the ground stands 2 m from a small mirror on the ground and sees the top of a building in it. The mirror is {=2*k} m from the building.", "Ein Schüler mit 1,5 m Augenhöhe steht 2 m von einem kleinen Spiegel am Boden entfernt und sieht darin die Spitze eines Gebäudes. Der Spiegel ist {=2*k} m vom Gebäude entfernt.")],
    [nehirV, nehirP, nehirF, gir("Bir ekip, karşı kıyıdaki A ağacını kullanarak ırmağın genişliğini ölçüyor. AB kıyıya diktir; kıyı boyunca |BC| = {m} m ve |CD| = {=m/q} m yürünüyor. D'den kıyıya dik olarak uzaklaşıp A, C, E aynı doğruda olunca duruluyor: |DE| = {=a/q} m.", "A team measures a river's width using a tree A on the far bank. AB is perpendicular to the bank; along the bank they walk |BC| = {m} m and |CD| = {=m/q} m. From D they walk away at a right angle until A, C, E are collinear: |DE| = {=a/q} m.", "Ein Team misst die Flussbreite mit einem Baum A am anderen Ufer. AB steht senkrecht zum Ufer; am Ufer gehen sie |BC| = {m} m und |CD| = {=m/q} m. Von D gehen sie senkrecht weg, bis A, C, E auf einer Geraden liegen: |DE| = {=a/q} m.")],
    [kamV, kamP, kamF, gir("İğne deliği kamerasında {=im*n} cm boyundaki bir mum delikten {=dp*n} cm uzaktadır. Görüntü, delikten {dp} cm geride duran perdede oluşuyor.", "In a pinhole camera a candle {=im*n} cm tall stands {=dp*n} cm from the hole. The image forms on a screen {dp} cm behind the hole.", "Bei einer Lochkamera steht eine {=im*n} cm hohe Kerze {=dp*n} cm vom Loch entfernt. Das Bild entsteht auf einem Schirm {dp} cm hinter dem Loch.")],
    [parkV, parkP, parkF, gir("1 : {n} ölçekli bir planda dik üçgen biçimindeki bir parkın dik kenarları {a} cm ve {b} cm, üçüncü kenarı {c} cm çizilmiştir.", "On a plan at scale 1 : {n}, a park shaped like a right triangle has legs {a} cm and {b} cm and third side {c} cm.", "Auf einem Plan im Maßstab 1 : {n} ist ein rechtwinklig dreieckiger Park mit den Katheten {a} cm und {b} cm und der dritten Seite {c} cm gezeichnet.")],
  ].map(([vars, parts, figure, text], i) => ({ vars, parts, figure, text, ...(i === 2 ? { where: ["a % q == 0", "m % q == 0"] } : {}) }));
  QB.add({ id: "yazili-mat-9-benzerlik-olcum", subject: "matematik", type: "yazili", grade: 9, level: 3, topic: "mat-geometri", skills: ["model", "hesap", "gerekce"], parts: golgeP, scenarios: SAHNE });
})();
