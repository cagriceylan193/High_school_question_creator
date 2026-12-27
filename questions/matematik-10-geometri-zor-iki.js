// MATEMATİK · 10. sınıf, geometri: açıortay ve kenarortay teoremlerinde iki adımlı sorular, Öklid bağıntıları uygulaması (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-10-geometri-zor-iki.js noktaları koordinata yerleştirip ölçerek hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcısı: matematik koordinatlı noktaları ölçekleyip çizer ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const geo = (f, P, o) => {
    const ps = Object.values(P), xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const k = Math.min(214 / w, (o.boy || 156) / h), H = Math.round(k * h) + 56 + (o.ek || 0), ox = 160 - (k * w) / 2;
    const Q = (p) => { const q = typeof p === "string" ? P[p] : p; return [ox + k * (q[0] - x0), H - 28 - (o.ek || 0) - k * (q[1] - y0)]; };
    const s = f.svg(320, H);
    for (const d of o.dolgu || []) s.add(f.poly(d.map(Q), "liq"));
    for (const [a, b, cls] of o.cizgi || []) { const A = Q(a), B = Q(b); s.add(f.line(A[0], A[1], B[0], B[1], cls || "ln thick")); }
    for (const [v, u, w2] of o.dik || []) {
      const V = Q(v), n = (t) => { const q = Q(t), d = Math.hypot(q[0] - V[0], q[1] - V[1]); return [(9 * (q[0] - V[0])) / d, (9 * (q[1] - V[1])) / d]; }, a = n(u), b = n(w2);
      s.add(f.polyline([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], "thin"));
    }
    const names = o.ad || Object.keys(P);
    const g = [ps.reduce((t, p) => t + Q(p)[0], 0) / ps.length, ps.reduce((t, p) => t + Q(p)[1], 0) / ps.length];
    for (const n of names) {
      const q = Q(n), d = (o.yon && o.yon[n]) || (() => { const vx = q[0] - g[0], vy = q[1] - g[1], l = Math.hypot(vx, vy) || 1; return [vx / l, vy / l]; })();
      s.add(f.circle(q[0], q[1], 3, "dot"), et(f, q[0] + 13 * d[0], q[1] + 13 * d[1] + 4, n));
    }
    // ölçü yazısı: parçanın ortasında, yan = [nx, ny] birim yönünde
    for (const [a, b, yazi, yan, t] of o.olcu || []) {
      const A = Q(a), B = Q(b), m = [A[0] + (B[0] - A[0]) * (t || 0.5), A[1] + (B[1] - A[1]) * (t || 0.5)];
      let n = yan;
      if (!n) { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; n = [-(B[1] - A[1]) / l, (B[0] - A[0]) / l]; if (n[0] * (m[0] - g[0]) + n[1] * (m[1] - g[1]) < 0) n = [-n[0], -n[1]]; }
      s.add(et(f, m[0] + 11 * n[0], m[1] + 11 * n[1] + 4, yazi, { size: 11, a: n[0] > 0.45 ? "start" : n[0] < -0.45 ? "end" : "middle" }));
    }
    s.Q = Q; s.k = k;
    return s;
  };
  const kenar = (...ad) => ad.map((a, i) => [a, ad[(i + 1) % ad.length]]);
  const orta = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const ara = (A, B, t) => [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
  // kenarları a = |BC|, b = |AC|, c = |AB| olan üçgen
  const ucgen = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };

  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, topic: "mat-geometri", ...t }));

  // ---------- 1) Açıortay: iki adım ----------
  SEKIL["mat-10-aciortay-zor"] = [
    (v, f) => {
      const P = ucgen((v.p + v.q) * v.t, v.q * v.s, v.p * v.s), D = ara(P.B, P.C, v.p / (v.p + v.q));
      return geo(f, { ...P, D }, { cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"]], yon: { D: [0, 1] },
        olcu: [["A", "B", v.p * v.s + " cm"], ["B", "D", v.p * v.t + " cm", [0, 1.4]], ["D", "C", v.q * v.t + " cm", [0, 1.4]]] });
    },
    (v, f) => {
      const c = v.p * v.u, b = v.q * v.u, a = 0.8 * (b + c), P = ucgen(a, b, c), D = ara(P.B, P.C, v.p / (v.p + v.q)), M = orta(P.B, P.C);
      return geo(f, { ...P, D, M }, { dolgu: [["A", "D", "M"]], cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"], ["A", "M", "ln"]], yon: { D: [-0.3, 1], M: [0.3, 1] },
        olcu: [["A", "B", c + " m"], ["A", "C", b + " m"]] });
    },
    (v, f) => {
      const AB = v.p * v.s, BC = (v.p + v.q) * v.t, D = [v.p * v.t, 0];
      const P = { A: [0, AB], B: [0, 0], C: [BC, 0], D };
      return geo(f, P, { boy: 160, ek: 18, cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"]], dik: [["B", "A", "C"]], yon: { B: [-1, 0], D: [0.9, -0.6] },
        olcu: [["B", "D", v.p * v.t + " cm", [0, 1.4]], ["D", "C", v.q * v.t + " cm", [0, 3]]] });
    },
    (v, f) => {
      const P = ucgen(v.a * v.k, v.b * v.k, v.c * v.k), D = ara(P.B, P.C, v.c / (v.b + v.c)), I = ara(P.A, D, (v.b + v.c) / (v.a + v.b + v.c));
      return geo(f, { ...P, D, I }, { cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"], ["B", "I", "ln"]], yon: { D: [0, 1], I: [1, -0.4] },
        olcu: [["A", "B", v.c * v.k + " cm"], ["A", "C", v.b * v.k + " cm"], ["B", "C", v.a * v.k + " cm", [0, 1.6], 0.82]] });
    },
    (v, f) => {
      const b = v.b * v.k, c = v.c * v.k, A = [0, 0], B = [-c * Math.sin(Math.PI / 3), -c / 2], C = [b * Math.sin(Math.PI / 3), -b / 2];
      const D = ara(B, C, c / (b + c));
      const s = geo(f, { A, B, C, D }, { boy: 130, cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"]], yon: { D: [0, 1] },
        olcu: [["A", "B", c + " cm"], ["A", "C", b + " cm"]] });
      s.add(et(f, 8, 16, "m(BAC) = 120°", { size: 11, a: "start" }));
      return s;
    },
  ];
  const AO = [
    K({ i: { min: 1, max: 8 }, p: "pick(i, 2, 3, 3, 4, 3, 4, 5, 5)", q: "pick(i, 3, 2, 4, 3, 5, 5, 4, 6)", s: { min: 2, max: 7 }, t: { min: 1, max: 6 },
      x: "(p + q) * (s + t)", d1: "p * s + p * p * s / q + (p + q) * t", d2: "(p + q) * s", d3: "q * s + (p + q) * t", d4: "2 * p * s + (p + q) * t" },
      ["t < s", "(p + q) * t > abs(q - p) * s + s"],
      T("ABC üçgeninde [AD], A açısının açıortayıdır. |AB| = {=p*s} cm, |BD| = {=p*t} cm ve |DC| = {=q*t} cm'dir (şekil). ABC üçgeninin çevresi kaç cm'dir?",
        "In triangle ABC, [AD] bisects angle A. |AB| = {=p*s} cm, |BD| = {=p*t} cm and |DC| = {=q*t} cm (figure). What is the perimeter of triangle ABC in cm?",
        "Im Dreieck ABC halbiert [AD] den Winkel bei A. |AB| = {=p*s} cm, |BD| = {=p*t} cm und |DC| = {=q*t} cm (Abbildung). Wie groß ist der Umfang des Dreiecks ABC in cm?"),
      L3(["Açıortay teoremi: {=p*s} / |AC| = {=p*t} / {=q*t}, |AC| = {=q*s} cm.", "|BC| = {=p*t} + {=q*t} = {=(p+q)*t} cm.", "Çevre = {=p*s} + {=q*s} + {=(p+q)*t} = {x} cm."],
        ["Angle bisector theorem: {=p*s} / |AC| = {=p*t} / {=q*t}, |AC| = {=q*s} cm.", "|BC| = {=p*t} + {=q*t} = {=(p+q)*t} cm.", "Perimeter = {=p*s} + {=q*s} + {=(p+q)*t} = {x} cm."],
        ["Winkelhalbierendensatz: {=p*s} / |AC| = {=p*t} / {=q*t}, |AC| = {=q*s} cm.", "|BC| = {=p*t} + {=q*t} = {=(p+q)*t} cm.", "Umfang = {=p*s} + {=q*s} + {=(p+q)*t} = {x} cm."]), { unit: "cm" }),
    K({ i: { min: 1, max: 6 }, p: "pick(i, 1, 2, 3, 1, 3, 2)", q: "pick(i, 3, 3, 5, 2, 7, 5)", u: { values: [12, 16, 20, 24, 28, 32] }, j: { min: 3, max: 20 },
      S: "2 * (p + q) * j", x: "(q - p) * j", d1: "2 * p * j", d2: "(p + q) * j", d3: "2 * (q - p) * j", d4: "2 * q * j" },
      ["q * u <= 160"],
      T("ABC üçgeni biçimindeki bir tarlada |AB| = {=p*u} m ve |AC| = {=q*u} m'dir. A köşesinden [BC] kenarına A açısının açıortayı [AD] ve kenarortay [AM] boyunca iki çit çekiliyor (şekil). Tarlanın alanı {S} m² olduğuna göre çitlerin arasında kalan ADM parçasının alanı kaç m²'dir?",
        "A triangular field ABC has |AB| = {=p*u} m and |AC| = {=q*u} m. Two fences run from corner A to side [BC]: along the angle bisector [AD] and along the median [AM] (figure). The area of the field is {S} m². What is the area of part ADM between the fences, in m²?",
        "Ein dreieckiges Feld ABC hat |AB| = {=p*u} m und |AC| = {=q*u} m. Von der Ecke A verlaufen zwei Zäune zur Seite [BC]: entlang der Winkelhalbierenden [AD] und der Seitenhalbierenden [AM] (Abbildung). Das Feld ist {S} m² groß. Wie groß ist das Stück ADM zwischen den Zäunen in m²?"),
      L3(["|BD| : |DC| = {=p*u} : {=q*u} = {p} : {q}, A(ABD) = {S} · {p}/{=p+q} = {=2*p*j} m².", "Kenarortay alanı ikiye böler: A(ABM) = {=S/2} m².", "A(ADM) = {=(p+q)*j} − {=2*p*j} = {x} m²."],
        ["|BD| : |DC| = {=p*u} : {=q*u} = {p} : {q}, A(ABD) = {S} · {p}/{=p+q} = {=2*p*j} m².", "The median halves the area: A(ABM) = {=S/2} m².", "A(ADM) = {=(p+q)*j} − {=2*p*j} = {x} m²."],
        ["|BD| : |DC| = {=p*u} : {=q*u} = {p} : {q}, A(ABD) = {S} · {p}/{=p+q} = {=2*p*j} m².", "Die Seitenhalbierende halbiert die Fläche: A(ABM) = {=S/2} m².", "A(ADM) = {=(p+q)*j} − {=2*p*j} = {x} m²."]), { unit: "m²" }),
    K({ i: { min: 1, max: 6 }, p: "pick(i, 3, 4, 12, 7, 15, 5)", q: "pick(i, 5, 5, 13, 25, 17, 13)", s0: "pick(i, 2, 3, 5, 4, 4, 3)", t0: "pick(i, 1, 1, 1, 3, 1, 2)", k: { min: 1, max: 8 }, s: "s0 * k", t: "t0 * k",
      x: "p * s", d1: "q * s", d2: "(p + q) * t", d3: "p * t", d4: "p * (p + q) * t / q" },
      ["q * s <= 300"],
      T("B açısı dik olan ABC üçgeninde [AD], A açısının açıortayıdır. |BD| = {=p*t} cm ve |DC| = {=q*t} cm'dir (şekil). |AB| kaç cm'dir?",
        "In triangle ABC with a right angle at B, [AD] bisects angle A. |BD| = {=p*t} cm and |DC| = {=q*t} cm (figure). What is |AB| in cm?",
        "Im Dreieck ABC mit rechtem Winkel bei B halbiert [AD] den Winkel bei A. |BD| = {=p*t} cm und |DC| = {=q*t} cm (Abbildung). Wie lang ist |AB| in cm?"),
      L3(["|AB| : |AC| = |BD| : |DC| = {p} : {q}; |AB| = {p}n, |AC| = {q}n.", "Pisagor: ({q}n)² − ({p}n)² = {=(p+q)*t}².", "{=q*q-p*p}n² = {=(p+q)*t*(p+q)*t}, n = {s} ve |AB| = {x} cm."],
        ["|AB| : |AC| = |BD| : |DC| = {p} : {q}; |AB| = {p}n, |AC| = {q}n.", "Pythagoras: ({q}n)² − ({p}n)² = {=(p+q)*t}².", "{=q*q-p*p}n² = {=(p+q)*t*(p+q)*t}, n = {s} and |AB| = {x} cm."],
        ["|AB| : |AC| = |BD| : |DC| = {p} : {q}; |AB| = {p}n, |AC| = {q}n.", "Pythagoras: ({q}n)² − ({p}n)² = {=(p+q)*t}².", "{=q*q-p*p}n² = {=(p+q)*t*(p+q)*t}, n = {s} und |AB| = {x} cm."]), { unit: "cm", kesir: true }),
    K({ i: { min: 1, max: 9 }, a: "pick(i, 10, 15, 8, 6, 9, 14, 12, 7, 11)", b: "pick(i, 9, 12, 7, 5, 8, 15, 10, 8, 9)", c: "pick(i, 6, 8, 5, 4, 7, 13, 8, 6, 7)", k: { min: 1, max: 6 },
      x: "(b + c) / a", d1: "c / b", d2: "a / (b + c)", d3: "2", d4: "(b + c) * c / (a * b)" }, [],
      T("ABC üçgeninde |AB| = {=c*k} cm, |AC| = {=b*k} cm ve |BC| = {=a*k} cm'dir. A açısının açıortayı [BC] kenarını D noktasında keser; B açısının açıortayı da [AD] doğru parçasını I noktasında keser (şekil). |AI| / |ID| oranı kaçtır?",
        "In triangle ABC, |AB| = {=c*k} cm, |AC| = {=b*k} cm and |BC| = {=a*k} cm. The bisector of angle A meets [BC] at D, and the bisector of angle B meets segment [AD] at I (figure). What is the ratio |AI| / |ID|?",
        "Im Dreieck ABC ist |AB| = {=c*k} cm, |AC| = {=b*k} cm und |BC| = {=a*k} cm. Die Winkelhalbierende bei A trifft [BC] in D, die bei B trifft [AD] in I (Abbildung). Wie groß ist |AI| / |ID|?"),
      L3(["ABC'de açıortay: |BD| = {=a*k} · {=c}/{=b+c} = {=a*c*k/(b+c):k} cm.", "ABD üçgeninde [BI] açıortaydır: |AI| / |ID| = |AB| / |BD|.", "|AI| / |ID| = {=c*k} ÷ {=a*c*k/(b+c):k} = {=(b+c)/a:k}."],
        ["Bisector in ABC: |BD| = {=a*k} · {=c}/{=b+c} = {=a*c*k/(b+c):k} cm.", "In triangle ABD, [BI] is a bisector: |AI| / |ID| = |AB| / |BD|.", "|AI| / |ID| = {=c*k} ÷ {=a*c*k/(b+c):k} = {=(b+c)/a:k}."],
        ["Winkelhalbierende in ABC: |BD| = {=a*k} · {=c}/{=b+c} = {=a*c*k/(b+c):k} cm.", "Im Dreieck ABD ist [BI] Winkelhalbierende: |AI| / |ID| = |AB| / |BD|.", "|AI| / |ID| = {=c*k} ÷ {=a*c*k/(b+c):k} = {=(b+c)/a:k}."]), { kesir: true }),
    K({ i: { min: 1, max: 6 }, b: "pick(i, 3, 4, 10, 21, 6, 20)", c: "pick(i, 6, 12, 15, 28, 30, 30)", k: { min: 1, max: 6 },
      x: "b * c * k / (b + c)", d1: "min(b, c) * k / 2", d2: "2 * b * c * k / (b + c)", d3: "(b + c) * k", d4: "b * c * k / (2 * (b + c))" },
      ["c * k <= 90"],
      T("ABC üçgeninde m(BAC) = 120°, |AB| = {=c*k} cm ve |AC| = {=b*k} cm'dir. [AD], A açısının açıortayıdır (şekil). |AD| kaç cm'dir?",
        "In triangle ABC, m(BAC) = 120°, |AB| = {=c*k} cm and |AC| = {=b*k} cm. [AD] bisects angle A (figure). What is |AD| in cm?",
        "Im Dreieck ABC ist m(BAC) = 120°, |AB| = {=c*k} cm und |AC| = {=b*k} cm. [AD] halbiert den Winkel bei A (Abbildung). Wie lang ist |AD| in cm?"),
      L3(["Açıortay 120° açıyı 60° + 60° olarak ayırır; A(ABC) = A(ABD) + A(ADC).", "½ · {=c*k} · {=b*k} · sin 120° = ½ · |AD| · ({=c*k} + {=b*k}) · sin 60°.", "sin 120° = sin 60° olduğundan |AD| = {=b*c*k*k} ÷ {=(b+c)*k} = {=x:k} cm."],
        ["The bisector splits 120° into 60° + 60°; A(ABC) = A(ABD) + A(ADC).", "½ · {=c*k} · {=b*k} · sin 120° = ½ · |AD| · ({=c*k} + {=b*k}) · sin 60°.", "Since sin 120° = sin 60°, |AD| = {=b*c*k*k} ÷ {=(b+c)*k} = {=x:k} cm."],
        ["Die Winkelhalbierende teilt 120° in 60° + 60°; A(ABC) = A(ABD) + A(ADC).", "½ · {=c*k} · {=b*k} · sin 120° = ½ · |AD| · ({=c*k} + {=b*k}) · sin 60°.", "Wegen sin 120° = sin 60° ist |AD| = {=b*c*k*k} ÷ {=(b+c)*k} = {=x:k} cm."]), { unit: "cm", kesir: true }),
  ];
  add({ id: "mat-10-aciortay-zor", level: 3, ...AO[0], scenarios: [{}, ...AO.slice(1)] });

  // ---------- 2) Kenarortay: iki adım ----------
  SEKIL["mat-10-kenarortay-zor"] = [
    (v, f) => {
      const u = v.u * v.k, w = v.w * v.k, G = [0, 0], B = [-2 * u, 0], E = [u, 0], C = [0, -2 * w], Fm = [0, w];
      const A = [2 * E[0] - C[0], 2 * E[1] - C[1]];
      return geo(f, { A, B, C, E, F: Fm, G }, { boy: 190, cizgi: [...kenar("A", "B", "C"), ["B", "E", "ln"], ["C", "F", "ln"]], dik: [["G", "B", "C"]], yon: { G: [0.6, 0.8], E: [1, -0.2], F: [-0.6, -0.8] } });
    },
    (v, f) => {
      const A = [7, 9], B = [0, 0], C = [12, 0], D = orta(A, B), E = orta(A, C), G = [(A[0] + C[0]) / 3, A[1] / 3];
      return geo(f, { A, B, C, D, E, G }, { dolgu: [["D", "G", "E"]], cizgi: [...kenar("A", "B", "C"), ["B", "E", "ln"], ["C", "D", "ln"], ["D", "E", "ln"]], yon: { D: [-0.9, -0.4], E: [0.9, -0.4], G: [0, 1] } });
    },
    (v, f) => {
      const a = v.a * v.k, b = v.b * v.k, A = [0, 0], B = [b, 0], C = [0, a], G = [b / 3, a / 3];
      return geo(f, { A, B, C, G }, { cizgi: [...kenar("A", "B", "C"), ["A", "G", "dash"]], dik: [["A", "B", "C"]], yon: { G: [0.8, -0.6] },
        olcu: [["A", "B", b + " cm", [0, 1]], ["A", "C", a + " cm", [-1, 0]]] });
    },
    (v, f) => {
      const u = v.u * v.k, h = v.h * v.k, A = [u, h], B = [0, 0], C = [2 * u, 0], H = [u, 0], G = [u, h / 3];
      const s = geo(f, { A, B, C, G, H }, { ad: ["A", "B", "C", "G"], boy: 170, cizgi: [...kenar("A", "B", "C"), ["A", "H", "dash"], ["B", "G", "ln"]], dik: [["H", "A", "C"]], yon: { G: [1, -0.3] },
        olcu: [["B", "C", 2 * u + " cm", [0, 1]]] });
      const a = s.Q("A"), b = s.Q("B"), x = b[0] - 12;
      s.add(f.line(x, a[1], x, b[1], "thin"), f.line(x - 4, a[1], x + 4, a[1], "thin"), f.line(x - 4, b[1], x + 4, b[1], "thin"), et(f, x - 6, (a[1] + b[1]) / 2, h + " cm", { a: "end", size: 11 }));
      return s;
    },
    (v, f) => {
      const a = v.a * v.k, b = v.b * v.k, c = Math.hypot(a, b), A = [(b * b) / c, (a * b) / c], B = [0, 0], C = [c, 0], G = [(A[0] + c) / 3, A[1] / 3];
      const P = { A: [(a * a) / c, (a * b) / c], B, C }; P.G = [(P.A[0] + c) / 3, P.A[1] / 3]; P.K = [P.G[0], 0];
      return geo(f, P, { ad: ["A", "B", "C", "G"], cizgi: [...kenar("A", "B", "C"), ["G", "K", "dash"]], dik: [["A", "B", "C"], ["K", "G", "C"]], yon: { G: [0, -1] },
        olcu: [["A", "B", a + " cm"], ["A", "C", b + " cm"]] });
    },
  ];
  const KO = [
    K({ u: { min: 2, max: 9 }, w: { min: 2, max: 9 }, k: "1", x: "6 * u * w", d1: "9 * u * w / 2", d2: "2 * u * w", d3: "9 * u * w", d4: "4 * u * w" }, ["u != w", "u <= 2 * w", "w <= 2 * u"],
      T("ABC üçgeninde [BE] ve [CF] kenarortayları G noktasında dik kesişmektedir. |BE| = {=3*u} cm ve |CF| = {=3*w} cm'dir (şekil). ABC üçgeninin alanı kaç cm²'dir?",
        "In triangle ABC, the medians [BE] and [CF] meet at right angles at G. |BE| = {=3*u} cm and |CF| = {=3*w} cm (figure). What is the area of triangle ABC in cm²?",
        "Im Dreieck ABC schneiden sich die Seitenhalbierenden [BE] und [CF] im Punkt G rechtwinklig. |BE| = {=3*u} cm und |CF| = {=3*w} cm (Abbildung). Wie groß ist die Fläche des Dreiecks ABC in cm²?"),
      L3(["Ağırlık merkezi 2 : 1 böler: |BG| = {=2*u} cm, |CG| = {=2*w} cm.", "GBC dik üçgendir: A(GBC) = {=2*u} · {=2*w} ÷ 2 = {=2*u*w} cm².", "A(ABC) = 3 · A(GBC) = {x} cm²."],
        ["The centroid divides 2 : 1: |BG| = {=2*u} cm, |CG| = {=2*w} cm.", "GBC is right-angled: A(GBC) = {=2*u} · {=2*w} ÷ 2 = {=2*u*w} cm².", "A(ABC) = 3 · A(GBC) = {x} cm²."],
        ["Der Schwerpunkt teilt 2 : 1: |BG| = {=2*u} cm, |CG| = {=2*w} cm.", "GBC ist rechtwinklig: A(GBC) = {=2*u} · {=2*w} ÷ 2 = {=2*u*w} cm².", "A(ABC) = 3 · A(GBC) = {x} cm²."]), { unit: "cm²" }),
    K({ n: { min: 3, max: 40 }, x: "12 * n", d1: "4 * n", d2: "6 * n", d3: "8 * n", d4: "3 * n" }, [],
      T("Üçgen biçimli bir vitray camı olan ABC'de D, [AB] kenarının; E ise [AC] kenarının orta noktasıdır. [BE] ve [CD] kurşun çubukları G noktasında kesişiyor (şekil). DGE parçasında {n} cm² renkli cam kullanıldığına göre vitrayın tamamı kaç cm²'dir?",
        "In a triangular stained-glass window ABC, D is the midpoint of [AB] and E the midpoint of [AC]. The lead bars [BE] and [CD] cross at G (figure). Piece DGE uses {n} cm² of coloured glass. What is the area of the whole window in cm²?",
        "Im dreieckigen Bleiglasfenster ABC ist D der Mittelpunkt von [AB], E der von [AC]. Die Bleiruten [BE] und [CD] kreuzen sich in G (Abbildung). Das Stück DGE besteht aus {n} cm² Buntglas. Wie groß ist das ganze Fenster in cm²?"),
      L3(["[DE] orta tabandır: DGE ~ CGB, benzerlik oranı 1 : 2; A(GBC) = {=4*n} cm².", "[BE] ve [CD] kenarortaydır, G ağırlık merkezidir: A(ABC) = 3 · A(GBC).", "A(ABC) = 3 · {=4*n} = {x} cm²."],
        ["[DE] is a midsegment: DGE ~ CGB with ratio 1 : 2; A(GBC) = {=4*n} cm².", "[BE] and [CD] are medians, G is the centroid: A(ABC) = 3 · A(GBC).", "A(ABC) = 3 · {=4*n} = {x} cm²."],
        ["[DE] ist Mittellinie: DGE ~ CGB im Verhältnis 1 : 2; A(GBC) = {=4*n} cm².", "[BE] und [CD] sind Seitenhalbierende, G ist der Schwerpunkt: A(ABC) = 3 · A(GBC).", "A(ABC) = 3 · {=4*n} = {x} cm²."]), { unit: "cm²" }),
    K({ i: { min: 1, max: 6 }, a: "pick(i, 9, 12, 15, 8, 18, 24)", b: "pick(i, 12, 9, 36, 15, 24, 18)", c: "pick(i, 15, 15, 39, 17, 30, 30)", k: { min: 1, max: 5 },
      x: "c * k / 3", d1: "c * k / 2", d2: "2 * c * k / 3", d3: "(a + b) * k / 3", d4: "c * k / 6" }, ["b * k <= 120"],
      T("Dik kenarları |AB| = {=b*k} cm ve |AC| = {=a*k} cm olan ABC dik üçgeni biçimindeki bir levha, ağırlık merkezi G noktasından bir çivinin üzerine konunca dengede kalıyor (şekil). G noktasının A köşesine uzaklığı kaç cm'dir?",
        "A plate shaped as a right triangle ABC with legs |AB| = {=b*k} cm and |AC| = {=a*k} cm balances on a nail at its centroid G (figure). How far is G from vertex A, in cm?",
        "Eine Platte in Form des rechtwinkligen Dreiecks ABC mit den Katheten |AB| = {=b*k} cm und |AC| = {=a*k} cm bleibt auf einem Nagel im Schwerpunkt G im Gleichgewicht (Abbildung). Wie weit ist G von der Ecke A entfernt (in cm)?"),
      L3(["Pisagor: |BC| = {=c*k} cm.", "Hipotenüse ait kenarortay hipotenüsün yarısıdır: |AM| = {=c*k/2:k} cm.", "G, kenarortayı 2 : 1 böler: |AG| = 2/3 · {=c*k/2:k} = {=x:k} cm."],
        ["Pythagoras: |BC| = {=c*k} cm.", "The median to the hypotenuse is half of it: |AM| = {=c*k/2:k} cm.", "G divides the median 2 : 1: |AG| = 2/3 · {=c*k/2:k} = {=x:k} cm."],
        ["Pythagoras: |BC| = {=c*k} cm.", "Die Seitenhalbierende zur Hypotenuse ist halb so lang: |AM| = {=c*k/2:k} cm.", "G teilt sie 2 : 1: |AG| = 2/3 · {=c*k/2:k} = {=x:k} cm."]), { unit: "cm", kesir: true }),
    K({ i: { min: 1, max: 7 }, u: "pick(i, 4, 3, 12, 8, 15, 5, 24)", h: "pick(i, 9, 12, 15, 18, 24, 36, 21)", g: "pick(i, 5, 5, 13, 10, 17, 13, 25)", k: { min: 1, max: 6 },
      x: "g * k", d1: "h * k / 3", d2: "2 * h * k / 3", d3: "(u + h / 3) * k", d4: "u * k" }, ["h * k <= 150"],
      T("|AB| = |AC| olan bir üçgen çatı alınlığında |BC| = {=2*u*k} cm ve tabana ait yükseklik {=h*k} cm'dir. Alınlığın ağırlık merkezi G noktasından B köşesine bir destek çubuğu takılacaktır (şekil). Çubuğun boyu kaç cm olur?",
        "A triangular gable ABC with |AB| = |AC| has |BC| = {=2*u*k} cm and altitude to the base {=h*k} cm. A strut is fitted from the centroid G to vertex B (figure). How long is the strut in cm?",
        "Ein Dreiecksgiebel ABC mit |AB| = |AC| hat |BC| = {=2*u*k} cm und die Höhe zur Basis {=h*k} cm. Eine Strebe wird vom Schwerpunkt G zur Ecke B angebracht (Abbildung). Wie lang ist sie in cm?"),
      L3(["İkizkenar üçgende tabana ait yükseklik aynı zamanda kenarortaydır; G bu doğru parçası üzerindedir.", "G'nin tabana uzaklığı yüksekliğin üçte biridir: {=h*k} ÷ 3 = {=h*k/3} cm.", "|BG|² = {=u*k}² + {=h*k/3}², |BG| = {x} cm."],
        ["In an isosceles triangle the altitude to the base is also a median; G lies on it.", "G is one third of the altitude above the base: {=h*k} ÷ 3 = {=h*k/3} cm.", "|BG|² = {=u*k}² + {=h*k/3}², |BG| = {x} cm."],
        ["Im gleichschenkligen Dreieck ist die Höhe zur Basis auch Seitenhalbierende; G liegt darauf.", "G liegt ein Drittel der Höhe über der Basis: {=h*k} ÷ 3 = {=h*k/3} cm.", "|BG|² = {=u*k}² + {=h*k/3}², |BG| = {x} cm."]), { unit: "cm" }),
    K({ i: { min: 1, max: 6 }, a: "pick(i, 15, 20, 30, 24, 45, 40)", b: "pick(i, 20, 15, 40, 45, 24, 30)", c: "pick(i, 25, 25, 50, 51, 51, 50)", k: { values: [1, 2, 3, 4, 5, 6] },
      x: "a * b * k / (3 * c)", d1: "a * b * k / c", d2: "2 * a * b * k / (3 * c)", d3: "c * k / 6", d4: "a * k / 3" }, ["a * k <= 240", "b * k <= 240"],
      T("A açısı dik olan ABC üçgeninde |AB| = {=a*k} cm ve |AC| = {=b*k} cm'dir. G, üçgenin ağırlık merkezidir (şekil). G noktasının [BC] kenarına uzaklığı kaç cm'dir?",
        "In triangle ABC with a right angle at A, |AB| = {=a*k} cm and |AC| = {=b*k} cm. G is the centroid (figure). How far is G from side [BC], in cm?",
        "Im Dreieck ABC mit rechtem Winkel bei A ist |AB| = {=a*k} cm und |AC| = {=b*k} cm. G ist der Schwerpunkt (Abbildung). Wie weit ist G von der Seite [BC] entfernt (in cm)?"),
      L3(["Pisagor: |BC| = {=c*k} cm.", "Hipotenüse ait yükseklik: h = {=a*k} · {=b*k} ÷ {=c*k} = {=a*b*k/c:k} cm.", "A(GBC) = A(ABC) ÷ 3 olduğundan uzaklık h ÷ 3 = {=x:k} cm."],
        ["Pythagoras: |BC| = {=c*k} cm.", "Altitude to the hypotenuse: h = {=a*k} · {=b*k} ÷ {=c*k} = {=a*b*k/c:k} cm.", "Since A(GBC) = A(ABC) ÷ 3, the distance is h ÷ 3 = {=x:k} cm."],
        ["Pythagoras: |BC| = {=c*k} cm.", "Höhe zur Hypotenuse: h = {=a*k} · {=b*k} ÷ {=c*k} = {=a*b*k/c:k} cm.", "Wegen A(GBC) = A(ABC) ÷ 3 ist der Abstand h ÷ 3 = {=x:k} cm."]), { unit: "cm", kesir: true }),
  ];
  add({ id: "mat-10-kenarortay-zor", level: 3, ...KO[0], scenarios: [{}, ...KO.slice(1)] });

  // ---------- 3) Öklid bağıntıları: uygulama ----------
  // yükseklikli dik üçgen: |BH| = p, |AH| = h, |HC| = q (ters = A tabanın altında)
  const dikh = (f, p, h, q, o, ters) => geo(f, { A: [p, ters ? -h : h], B: [0, 0], C: [p + q, 0], H: [p, 0] },
    { boy: 130, cizgi: [...kenar("A", "B", "C"), ["A", "H", "ln"]], dik: [["H", "A", "C"], ["A", "B", "C"]], yon: { H: [0, ters ? -1 : 1] }, ...o });
  SEKIL["mat-10-oklid-uygulama"] = [
    (v, f) => dikh(f, v.p * v.k, v.h * v.k, (v.h * v.h * v.k) / v.p, { ek: 12, olcu: [["A", "H", v.h * v.k + " dm", [1, 0]], ["B", "H", v.p * v.k + " dm", [0, 2.3]]] }),
    (v, f) => { const p = v.p * v.k, q = (v.c * v.c * v.k) / v.p - p; return dikh(f, p, Math.sqrt(p * q), q, { ek: 8, olcu: [["A", "B", v.c * v.k + " m"], ["B", "H", p + " m", [0, -2.2]]] }, true); },
    (v, f) => { const a = v.a * v.k, q = v.q * v.k, p = a - q; return dikh(f, p, Math.sqrt(p * q), q, { olcu: [["H", "C", q + " m", [0, 1.4]], ["B", "C", a + " m", [0, 3.3]]], ek: 24 }); },
    (v, f) => { const p = (v.c * v.c * v.k) / v.a, q = (v.b * v.b * v.k) / v.a; return dikh(f, p, Math.sqrt(p * q), q, { olcu: [["A", "B", v.c * v.k + " cm"], ["A", "C", v.b * v.k + " cm"]] }); },
    (v, f) => { const p = v.p * v.k, h = v.h * v.k, q = (h * h) / p; return geo(f, { A: [q, h], B: [p + q, 0], C: [0, 0], H: [q, 0] },
      { boy: 130, ek: 12, cizgi: [...kenar("A", "B", "C"), ["A", "H", "ln"]], dik: [["H", "A", "B"], ["A", "B", "C"]], yon: { H: [0, 1] }, olcu: [["A", "H", h + " dm", [-1, 0], 0.55], ["H", "B", p + " dm", [0, 2.3]]] }); },
  ];
  const OK = [
    K({ i: { min: 1, max: 8 }, p: "pick(i, 9, 16, 4, 9, 16, 25, 5, 8)", h: "pick(i, 12, 12, 8, 6, 20, 30, 10, 12)", k: { min: 1, max: 4 },
      x: "(p + h * h / p) * k", d1: "h * h * k / p", d2: "(p + h) * k", d3: "2 * p * k", d4: "(h * h / p + h) * k" }, ["h * k <= 60", "(p + h * h / p) * k <= 160"],
      T("Bir çatının ön yüzü ABC üçgenidir; A tepe noktasındaki açı 90°'dir. Tepeden tabana inen [AH] dikmesi {=h*k} dm, |BH| = {=p*k} dm'dir (şekil). Çatının taban genişliği |BC| kaç dm'dir?",
        "The front of a roof is triangle ABC with a 90° angle at the ridge A. The post [AH] from the ridge to the base is {=h*k} dm and |BH| = {=p*k} dm (figure). What is the width |BC| of the roof in dm?",
        "Die Vorderseite eines Dachs ist das Dreieck ABC mit einem 90°-Winkel am First A. Der Pfosten [AH] vom First zur Basis ist {=h*k} dm lang, |BH| = {=p*k} dm (Abbildung). Wie breit ist das Dach, also |BC|, in dm?"),
      L3(["Öklid: |AH|² = |BH| · |HC|.", "{=h*k}² = {=p*k} · |HC|, |HC| = {=h*h*k/p} dm.", "|BC| = {=p*k} + {=h*h*k/p} = {x} dm."],
        ["Altitude theorem: |AH|² = |BH| · |HC|.", "{=h*k}² = {=p*k} · |HC|, |HC| = {=h*h*k/p} dm.", "|BC| = {=p*k} + {=h*h*k/p} = {x} dm."],
        ["Höhensatz: |AH|² = |BH| · |HC|.", "{=h*k}² = {=p*k} · |HC|, |HC| = {=h*h*k/p} dm.", "|BC| = {=p*k} + {=h*h*k/p} = {x} dm."]), { unit: "dm" }),
    K({ i: { min: 1, max: 8 }, c: "pick(i, 15, 20, 10, 20, 30, 12, 18, 40)", p: "pick(i, 9, 16, 5, 8, 18, 8, 12, 32)", k: { min: 1, max: 4 },
      x: "(c * c / p - p) * k", d1: "c * c * k / p", d2: "(c - p) * k", d3: "p * k", d4: "(c * c / p - c) * k" }, ["c * c * k / p <= 200"],
      T("Bir yaya köprüsünün [BC] tabliyesi, altındaki A noktasında birleşen ve birbirine dik olan AB, AC çelik halatlarıyla askıya alınmıştır; [AH] dikmesi tabliyeye dik bir çubuktur (şekil). |AB| = {=c*k} m ve |BH| = {=p*k} m olduğuna göre |HC| kaç m'dir?",
        "The deck [BC] of a footbridge is supported by steel cables AB and AC that meet at right angles at point A below it; [AH] is a strut perpendicular to the deck (figure). If |AB| = {=c*k} m and |BH| = {=p*k} m, what is |HC| in m?",
        "Die Fahrbahn [BC] einer Fußgängerbrücke wird von den Stahlseilen AB und AC getragen, die sich im Punkt A unter ihr rechtwinklig treffen; [AH] ist eine Strebe senkrecht zur Fahrbahn (Abbildung). Wie lang ist |HC| in m, wenn |AB| = {=c*k} m und |BH| = {=p*k} m ist?"),
      L3(["Öklid: |AB|² = |BH| · |BC|.", "{=c*k}² = {=p*k} · |BC|, |BC| = {=c*c*k/p} m.", "|HC| = {=c*c*k/p} − {=p*k} = {x} m."],
        ["Leg theorem: |AB|² = |BH| · |BC|.", "{=c*k}² = {=p*k} · |BC|, |BC| = {=c*c*k/p} m.", "|HC| = {=c*c*k/p} − {=p*k} = {x} m."],
        ["Kathetensatz: |AB|² = |BH| · |BC|.", "{=c*k}² = {=p*k} · |BC|, |BC| = {=c*c*k/p} m.", "|HC| = {=c*c*k/p} − {=p*k} = {x} m."]), { unit: "m" }),
    K({ i: { min: 1, max: 8 }, a: "pick(i, 25, 25, 50, 20, 45, 27, 32, 48)", q: "pick(i, 16, 9, 32, 5, 20, 12, 18, 27)", b: "pick(i, 20, 15, 40, 10, 30, 18, 24, 36)", k: { min: 1, max: 6 },
      x: "b * k", d1: "(a - q) * k", d2: "(a + q) * k / 2", d3: "sqrt(q * (a - q)) * k", d4: "(b + q) * k / 2" }, ["a * k <= 300"],
      T("Bir baraj gövdesinin kesiti, A açısı dik olan ABC üçgeni biçimindedir; [AH] ⊥ [BC], |BC| = {=a*k} m ve |HC| = {=q*k} m'dir (şekil). Gövdenin AC yüzeyinin uzunluğu kaç m'dir?",
        "The cross-section of a dam is triangle ABC with a right angle at A; [AH] ⊥ [BC], |BC| = {=a*k} m and |HC| = {=q*k} m (figure). How long is the face AC in m?",
        "Der Querschnitt eines Staudamms ist das Dreieck ABC mit rechtem Winkel bei A; [AH] ⊥ [BC], |BC| = {=a*k} m und |HC| = {=q*k} m (Abbildung). Wie lang ist die Seite AC in m?"),
      L3(["Öklid: |AC|² = |HC| · |BC|.", "|AC|² = {=q*k} · {=a*k} = {=q*a*k*k}.", "|AC| = {x} m."],
        ["Leg theorem: |AC|² = |HC| · |BC|.", "|AC|² = {=q*k} · {=a*k} = {=q*a*k*k}.", "|AC| = {x} m."],
        ["Kathetensatz: |AC|² = |HC| · |BC|.", "|AC|² = {=q*k} · {=a*k} = {=q*a*k*k}.", "|AC| = {x} m."]), { unit: "m" }),
    K({ i: { min: 1, max: 8 }, c: "pick(i, 15, 20, 30, 40, 65, 156, 45, 60)", b: "pick(i, 20, 15, 40, 30, 156, 65, 60, 45)", a: "pick(i, 25, 25, 50, 50, 169, 169, 75, 75)", k: { values: [1, 2, 3, 4] },
      x: "c * c * k / a", d1: "b * c * k / a", d2: "b * b * k / a", d3: "a * k / 2", d4: "c * c * k / b" }, ["a * k <= 340"],
      T("Bir marangozun yaptığı tahta pano, A açısı dik olan ABC üçgeni biçimindedir: |AB| = {=c*k} cm, |AC| = {=b*k} cm. A köşesinden [BC] kenarına dik [AH] çıtası çakılacaktır (şekil). |BH| kaç cm olur?",
        "A carpenter makes a wooden panel shaped as triangle ABC with a right angle at A: |AB| = {=c*k} cm, |AC| = {=b*k} cm. A batten [AH] is nailed from A perpendicular to [BC] (figure). What is |BH| in cm?",
        "Eine Holztafel vom Schreiner hat die Form des Dreiecks ABC mit rechtem Winkel bei A: |AB| = {=c*k} cm, |AC| = {=b*k} cm. Von A wird eine Leiste [AH] senkrecht zu [BC] aufgenagelt (Abbildung). Wie lang ist |BH| in cm?"),
      L3(["Pisagor: |BC| = {=a*k} cm.", "Öklid: |AB|² = |BH| · |BC|.", "|BH| = {=c*k}² ÷ {=a*k} = {=x:k} cm."],
        ["Pythagoras: |BC| = {=a*k} cm.", "Leg theorem: |AB|² = |BH| · |BC|.", "|BH| = {=c*k}² ÷ {=a*k} = {=x:k} cm."],
        ["Pythagoras: |BC| = {=a*k} cm.", "Kathetensatz: |AB|² = |BH| · |BC|.", "|BH| = {=c*k}² ÷ {=a*k} = {=x:k} cm."]), { unit: "cm", kesir: true }),
    K({ i: { min: 1, max: 6 }, p: "pick(i, 9, 16, 25, 18, 32, 5)", h: "pick(i, 12, 12, 60, 24, 24, 10)", w: "pick(i, 20, 15, 156, 40, 30, 20)", k: { min: 1, max: 6 },
      q: "h * h / p", x: "w * k", d1: "h * h * k / p", d2: "sqrt(p * p + h * h) * k", d3: "(p + h * h / p) * k", d4: "(h + h * h / p) * k" }, ["h * k <= 150", "w * k <= 800"],
      T("Bir sirk çadırının [AH] orta direği yere diktir. Direğin A tepesinden yerdeki B ve C kazıklarına gerilen AB ve AC ipleri birbirine diktir. |AH| = {=h*k} dm ve |BH| = {=p*k} dm'dir (şekil). C kazığına giden AC ipi kaç dm'dir?",
        "The central pole [AH] of a circus tent stands upright. The ropes AB and AC from the top A to pegs B and C on the ground are perpendicular to each other. |AH| = {=h*k} dm and |BH| = {=p*k} dm (figure). How long is rope AC in dm?",
        "Der Mittelmast [AH] eines Zirkuszelts steht senkrecht. Die Seile AB und AC von der Spitze A zu den Heringen B und C am Boden stehen rechtwinklig zueinander. |AH| = {=h*k} dm und |BH| = {=p*k} dm (Abbildung). Wie lang ist das Seil AC in dm?"),
      L3(["Öklid: |AH|² = |BH| · |HC|, |HC| = {=h*h*k/p} dm.", "|AC|² = |HC| · |BC| = {=h*h*k/p} · {=(p+h*h/p)*k}.", "|AC| = {x} dm."],
        ["Altitude theorem: |AH|² = |BH| · |HC|, |HC| = {=h*h*k/p} dm.", "|AC|² = |HC| · |BC| = {=h*h*k/p} · {=(p+h*h/p)*k}.", "|AC| = {x} dm."],
        ["Höhensatz: |AH|² = |BH| · |HC|, |HC| = {=h*h*k/p} dm.", "|AC|² = |HC| · |BC| = {=h*h*k/p} · {=(p+h*h/p)*k}.", "|AC| = {x} dm."]), { unit: "dm" }),
  ];
  add({ id: "mat-10-oklid-uygulama", level: 2, ...OK[0], scenarios: [{}, ...OK.slice(1)] });
})();
