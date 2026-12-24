// MATEMATİK · 12. sınıf (Maarif MAT.12 Çember ve Daire, MAT.12 İntegral): çemberde kesişen kirişler, kesenler ve teğet
// (noktanın kuvveti); çember yayı biçimindeki kemerde yarıçap, yükseklik ve genişlik; iki eğri arasında kalan alan
// (şekilli) (#273). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-kiris-kemer-alan.js noktaları koordinatlara yerleştirip çemberi üç noktadan kurarak ve
// kesişimleri ölçerek, kemeri koordinatla, alanları ince şeritlere bölüp toplayarak bağımsız olarak hesaplar.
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
  const yon = (a) => [Math.cos(a * rad), Math.sin(a * rad)];
  const kat = (u, k) => [u[0] * k, u[1] * k];
  // üç noktadan geçen çember: [merkez, yarıçap]
  const cevrel = (A, B, C) => {
    const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    const s = (P) => P[0] * P[0] + P[1] * P[1];
    const M = [(s(A) * (B[1] - C[1]) + s(B) * (C[1] - A[1]) + s(C) * (A[1] - B[1])) / d, (s(A) * (C[0] - B[0]) + s(B) * (A[0] - C[0]) + s(C) * (B[0] - A[0])) / d];
    return [M, Math.hypot(A[0] - M[0], A[1] - M[1])];
  };
  // noktalar ve kirişler; çember A, B, C'den geçer
  const kiris = (f, N, kenar, etiket, o = {}) => {
    const [M, r] = cevrel(N.A, N.B, N.C);
    return f.geoSahne({ noktalar: { ...N, _M: M }, cemberler: [{ m: "_M", r }], kenarlar: kenar, etiket, isaret: o.isaret || [], yazi: o.yazi || [], konum: o.konum || {}, w: 300, h: 230 });
  };
  // kemer: genişlik 2a, yükseklik h, yarıçap R; o.arac: [genişlik/2, yükseklik]
  const kemer = (f, a, h, o = {}) => {
    const R = (a * a + h * h) / (2 * h), d = R - h, t = Math.atan2(R - d - h + d, a) / rad;
    const aci = Math.atan2(d, a) / rad;
    const N = { A: [-a, 0], B: [a, 0], _T: [0, h], _H: [0, 0], _M: [0, -d], _Z1: [-a - 1, 0], _Z2: [a + 1, 0] };
    const s = {
      noktalar: N, yaylar: [{ m: "_M", r: R, a1: aci, a2: 180 - aci, cls: "ln thick" }],
      kenarlar: [["_Z1", "_Z2"], ...(o.yuks !== false ? [{ s: ["_H", "_T"], kesik: true }] : []), ...(o.merkez ? [{ s: ["_M", "B"], kesik: true }, { s: ["_M", "_H"], kesik: true }] : [])],
      etiket: [...(o.etH ? [{ s: ["_H", "_T"], et: o.etH }] : []), ...(o.etR ? [{ s: ["_M", "B"], et: o.etR, taraf: -1 }] : []), ...(o.etD ? [{ s: ["_M", "_H"], et: o.etD, taraf: -1 }] : [])],
      isaret: o.merkez ? ["_M"] : [], konum: { A: [-6, 14], B: [6, 14] }, w: 300, h: o.merkez ? 230 : 190, yazi: [...(o.etAB ? [{ p: [-a * 0.5, -Math.max(0.8, R * 0.09)], et: "AB = " + o.etAB }] : []), ...(o.yazi || [])],
    };
    if (o.arac) { const [w, y] = o.arac; Object.assign(N, { _K1: [-w, 0], _K2: [w, 0], _K3: [w, y], _K4: [-w, y] }); s.dolgu = [{ p: ["_K1", "_K2", "_K3", "_K4"], cls: "liq" }]; s.kenarlar.push(["_K1", "_K2"], ["_K2", "_K3"], ["_K3", "_K4"], ["_K4", "_K1"]); }
    void t;
    return f.geoSahne(s);
  };
  // iki eğri: f üstte, g altta, [x0, x1] arası taralı; pencere [xa, xb] × [ya, yb]
  const egri = (f, F, G, x0, x1, pen, o = {}) => {
    const W = 300, H = 230, pad = 30, [xa, xb, ya, yb] = pen, sx = (W - 2 * pad) / (xb - xa), sy = (H - 2 * pad) / (yb - ya);
    const X = (x) => pad + (x - xa) * sx, Y = (y) => H - pad - (y - ya) * sy, s = f.svg(W, H);
    const yol = (h, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [X(x), Y(Math.max(ya, Math.min(yb, h(x))))]; });
    s.add(f.poly([...yol(F, x0, x1), ...yol(G, x0, x1).reverse()], "liq"));
    s.add(f.arrow(X(xa), Y(0), X(xb) + 8, Y(0), "thin", 7), f.arrow(X(0), Y(ya), X(0), Y(yb) - 8, "thin", 7));
    s.add(f.text(X(xb) + 4, Y(0) + 12, "x", { cls: "mut" }), f.text(X(0) - 10, Y(yb) - 4, "y", { cls: "mut" }), f.text(X(0) - 8, Y(0) + 12, "0", { size: 10, cls: "mut" }));
    const parca = (h) => { const out = []; let cur = []; for (let i = 0; i <= 160; i++) { const x = xa + ((xb - xa) * i) / 160, y = h(x); if (y >= ya && y <= yb) cur.push([X(x), Y(y)]); else if (cur.length) { out.push(cur); cur = []; } } if (cur.length) out.push(cur); return out; };
    [F, G].forEach((h) => parca(h).forEach((c) => c.length > 1 && s.add(f.polyline(c, "plot"))));
    (o.yazi || []).forEach(([x, y, et]) => s.add(f.text(X(x), Y(y), et, { size: 12, halo: true })));
    (o.cizgi || []).forEach((x) => s.add(f.line(X(x), Y(0), X(x), Y(F(x)), "dash"), f.text(X(x), Y(0) + 12, String(x), { size: 10 })));
    return s;
  };
  // eğri çizimi parabolün dışına taşmasın diye pencereyi değerlerden kur
  const pen = (x0, x1, ymax) => [Math.min(-0.15 * x1, x0), x1 * 1.25, -0.12 * ymax, ymax * 1.15];

  const SEKIL = {
    "mat-12-kesisen-kiris": [
      (v, f) => { const u = yon(15), w = yon(110); return kiris(f, { E: [0, 0], A: kat(u, -v.a), B: kat(u, v.b), C: kat(w, -v.c), D: kat(w, v.e) }, [["A", "B"], ["C", "D"]], [{ s: ["A", "E"], et: String(v.a) }, { s: ["E", "B"], et: String(v.b), taraf: -1 }, { s: ["C", "E"], et: String(v.c) }, { s: ["E", "D"], et: "?", taraf: -1 }], { konum: { E: [-12, -8] } }); },
      (v, f) => { const u = yon(24), w = yon(-22); const pd = (v.a * (v.a + v.b)) / v.c; return kiris(f, { P: [0, 0], A: kat(u, v.a), B: kat(u, v.a + v.b), C: kat(w, v.c), D: kat(w, pd) }, [["P", "B"], ["P", "D"]], [{ s: ["P", "A"], et: String(v.a) }, { s: ["A", "B"], et: String(v.b) }, { s: ["P", "C"], et: String(v.c), taraf: -1 }, { s: ["C", "D"], et: "?", taraf: -1 }], { konum: { C: [-12, 10] } }); },
      (v, f) => { const u = yon(-10), w = yon(28); return kiris(f, { P: [0, 0], A: kat(u, v.a), B: kat(u, v.a + v.b), C: kat(w, v.x) }, [["P", "B"], ["P", "C"]], [{ s: ["P", "A"], et: String(v.a), taraf: -1 }, { s: ["A", "B"], et: String(v.b), taraf: -1 }, { s: ["P", "C"], et: "?" }], { konum: { A: [-12, 10] } }); },
      (v, f) => { const s = Math.sqrt(v.p * v.q); return kiris(f, { A: [-v.p, 0], B: [v.q, 0], C: [0, s], D: [0, -s], E: [0, 0] }, [["A", "B"], ["C", "D"]], [{ s: ["A", "E"], et: String(v.p) }, { s: ["E", "B"], et: String(v.q) }, { s: ["C", "D"], et: "?" }], { isaret: ["E"], konum: { E: [10, 12] } }); },
      (v, f) => { const u = yon(20), w = yon(105); return kiris(f, { E: [0, 0], A: kat(u, -v.a), B: kat(u, v.b), C: kat(w, -v.c), D: kat(w, v.e) }, [["A", "B"], ["C", "D"]], [{ s: ["A", "E"], et: String(v.a) }, { s: ["E", "B"], et: String(v.b) }, { s: ["C", "E"], et: "?" }], { konum: { E: [-12, -8] } }); },
    ],
    "mat-12-kemer": [
      (v, f) => kemer(f, v.a, v.h, { etAB: 2 * v.a + " m", etH: v.h + " m", merkez: true, etR: "R = ?" }),
      (v, f) => kemer(f, v.a, v.h, { etAB: 2 * v.a + " m", etH: "?", merkez: true, etR: v.R + " m" }),
      (v, f) => kemer(f, v.a, v.h, { etAB: "?", etH: v.h + " m", merkez: true, etR: v.R + " m" }),
      (v, f) => kemer(f, v.a, v.h, { etAB: 2 * v.a + " m", merkez: true, etR: v.R + " m", etD: "?", yuks: false }),
      (v, f) => kemer(f, v.a, v.h, { etAB: 2 * v.a + " m", etH: v.h + " m", arac: [v.w, v.x * 0.98] }),
    ],
    "mat-12-iki-egri-alan": [
      (v, f) => egri(f, (t) => v.a * v.k * t, (t) => v.a * t * t, 0, v.k, pen(0, v.k, v.a * v.k * v.k), { yazi: [[v.k * 0.25, v.a * v.k * v.k * 0.95, "y = " + v.a * v.k + "x"], [v.k * 1.12, v.a * v.k * v.k * 0.75, "y = " + (v.a > 1 ? v.a : "") + "x²"]] }),
      (v, f) => egri(f, () => v.a * v.m * v.m, (t) => v.a * t * t, -v.m, v.m, [-v.m * 1.4, v.m * 1.4, -0.12 * v.a * v.m * v.m, v.a * v.m * v.m * 1.3], { yazi: [[v.m * 0.95, v.a * v.m * v.m * 1.15, "y = " + v.a * v.m * v.m], [-v.m * 0.95, v.a * v.m * v.m * 1.15, "y = " + (v.a > 1 ? v.a : "") + "x²"]] }),
      (v, f) => egri(f, (t) => v.k * t, (t) => t * t * t, 0, Math.sqrt(v.k), pen(0, Math.sqrt(v.k), v.k * Math.sqrt(v.k)), { yazi: [[Math.sqrt(v.k) * 0.3, v.k * Math.sqrt(v.k) * 0.8, "y = " + v.k + "x"], [Math.sqrt(v.k) * 1.15, v.k * Math.sqrt(v.k) * 0.45, "y = x³"]] }),
      (v, f) => egri(f, (t) => 2 * v.a * v.k * t - v.a * t * t, (t) => v.a * t * t, 0, v.k, [-0.03 * v.k, v.k * 1.25, -0.12 * v.a * v.k * v.k, v.a * v.k * v.k * 1.2], { yazi: [[v.k * 1.12, v.a * v.k * v.k * 0.98, "y = " + (v.a > 1 ? v.a : "") + "x²"], [v.k * 0.15, v.a * v.k * v.k * 0.7, "y = " + 2 * v.a * v.k + "x − " + (v.a > 1 ? v.a : "") + "x²"]] }),
      (v, f) => egri(f, (t) => t, (t) => (t * t) / v.k, 0, v.k, pen(0, v.k, v.k), { yazi: [[v.k * 0.3, v.k * 0.85, "y = x"], [v.k * 1.12, v.k * 0.75, "y = x²/" + v.k]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Kesişen kirişler ----------
  add({
    id: "mat-12-kesisen-kiris", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 2, max: 9 }, b: { min: 2, max: 12 }, c: { min: 2, max: 9 }, e: "a * b / c", x: "e", d1: "a + b - c", d2: "a * c / b", d3: "b * c / a", d4: "e + 2" }, ["(a * b) % c == 0", "c != a", "c != b", "e <= 16"],
      T("Şekildeki çemberde AB ve CD kirişleri E noktasında kesişiyor. |AE| = {a} cm, |EB| = {b} cm ve |CE| = {c} cm olduğuna göre |ED| kaç cm'dir?",
        "In the circle the chords AB and CD meet at E. |AE| = {a} cm, |EB| = {b} cm and |CE| = {c} cm. How long is ED in cm?",
        "Im Kreis schneiden sich die Sehnen AB und CD in E. |AE| = {a} cm, |EB| = {b} cm und |CE| = {c} cm. Wie lang ist ED in cm?"),
      S(["Kesişen kirişlerde parçaların çarpımları eşittir: |AE| · |EB| = |CE| · |ED|.", "{a} · {b} = {c} · |ED| ⇒ {=a*b} = {c} · |ED|.", "|ED| = {=a*b} ÷ {c} = {x} cm."],
        ["For intersecting chords the products of the pieces are equal: |AE| · |EB| = |CE| · |ED|.", "{a} · {b} = {c} · |ED| ⇒ {=a*b} = {c} · |ED|.", "|ED| = {=a*b} ÷ {c} = {x} cm."],
        ["Bei sich schneidenden Sehnen sind die Produkte der Abschnitte gleich: |AE| · |EB| = |CE| · |ED|.", "{a} · {b} = {c} · |ED| ⇒ {=a*b} = {c} · |ED|.", "|ED| = {=a*b} ÷ {c} = {x} cm."]), { unit: "cm" }),
    // Kurgular: kesişen kirişler, dıştan iki kesen, kesen ve teğet, çapa dik kiriş, kiriş boyundan parça
    scenarios: [
      {},
      K({ i: { min: 1, max: 7 }, a: "pick(i, 4, 3, 6, 4, 5, 6, 2)", b: "pick(i, 5, 5, 4, 8, 7, 6, 7)", c: "pick(i, 3, 4, 5, 6, 6, 8, 3)", D: "a * (a + b) / c", x: "D - c", d1: "D", d2: "b", d3: "a + b - c", d4: "x + a" }, [],
        T("Şekilde P noktasından çizilen iki kesen çemberi A, B ve C, D noktalarında kesiyor. |PA| = {a} cm, |AB| = {b} cm, |PC| = {c} cm olduğuna göre |CD| kaç cm'dir?",
          "From point P two secants cut the circle at A, B and at C, D. |PA| = {a} cm, |AB| = {b} cm and |PC| = {c} cm. How long is CD in cm?",
          "Vom Punkt P aus schneiden zwei Sekanten den Kreis in A, B und C, D. |PA| = {a} cm, |AB| = {b} cm und |PC| = {c} cm. Wie lang ist CD in cm?"),
        S(["Dıştaki noktadan çizilen kesenlerde: |PA| · |PB| = |PC| · |PD|.", "{a} · {=a+b} = {c} · |PD| ⇒ |PD| = {=a*(a+b)} ÷ {c} = {D}.", "|CD| = {D} − {c} = {x} cm."],
          ["For secants from an outside point: |PA| · |PB| = |PC| · |PD|.", "{a} · {=a+b} = {c} · |PD| ⇒ |PD| = {=a*(a+b)} ÷ {c} = {D}.", "|CD| = {D} − {c} = {x} cm."],
          ["Für Sekanten von einem äußeren Punkt: |PA| · |PB| = |PC| · |PD|.", "{a} · {=a+b} = {c} · |PD| ⇒ |PD| = {=a*(a+b)} ÷ {c} = {D}.", "|CD| = {D} − {c} = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 8 }, a: "pick(i, 4, 2, 3, 1, 4, 5, 9, 8)", b: "pick(i, 5, 6, 9, 8, 12, 15, 16, 10)", x: "pick(i, 6, 4, 6, 3, 8, 10, 15, 12)", d1: "a + b", d2: "(a + b) / 2", d3: "x + 1", d4: "b - a" }, ["d4 != x", "d2 != x"],
        T("Şekilde P noktasından çizilen PC doğru parçası çembere C noktasında teğettir; aynı noktadan çizilen kesen çemberi A ve B noktalarında kesiyor. |PA| = {a} cm, |AB| = {b} cm olduğuna göre |PC| kaç cm'dir?",
          "From P the segment PC touches the circle at C, and a secant from P cuts the circle at A and B. |PA| = {a} cm and |AB| = {b} cm. How long is PC in cm?",
          "Von P aus berührt die Strecke PC den Kreis in C, eine Sekante durch P schneidet ihn in A und B. |PA| = {a} cm und |AB| = {b} cm. Wie lang ist PC in cm?"),
        S(["Teğet ve kesen için: |PC|² = |PA| · |PB|.", "|PC|² = {a} · {=a+b} = {=a*(a+b)}.", "|PC| = {x} cm."],
          ["For a tangent and a secant: |PC|² = |PA| · |PB|.", "|PC|² = {a} · {=a+b} = {=a*(a+b)}.", "|PC| = {x} cm."],
          ["Für Tangente und Sekante gilt: |PC|² = |PA| · |PB|.", "|PC|² = {a} · {=a+b} = {=a*(a+b)}.", "|PC| = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 7 }, p: "pick(i, 1, 2, 4, 1, 3, 2, 4)", q: "pick(i, 4, 8, 9, 9, 12, 18, 16)", x: "pick(i, 4, 8, 12, 6, 12, 12, 16)", d1: "x / 2", d2: "p + q", d3: "x + 2", d4: "q - p" }, ["d2 != x", "d4 != x", "d4 != d1"],
        T("Şekildeki çemberde AB bir çaptır. CD kirişi AB çapını E noktasında dik kesiyor. |AE| = {p} cm ve |EB| = {q} cm olduğuna göre |CD| kaç cm'dir?",
          "In the circle AB is a diameter. Chord CD crosses AB at right angles at E. |AE| = {p} cm and |EB| = {q} cm. How long is CD in cm?",
          "Im Kreis ist AB ein Durchmesser. Die Sehne CD schneidet AB in E senkrecht. |AE| = {p} cm und |EB| = {q} cm. Wie lang ist CD in cm?"),
        S(["Çapa dik kiriş, çap tarafından iki eşit parçaya bölünür: |CE| = |ED|.", "Kesişen kirişler: |CE| · |ED| = |AE| · |EB| ⇒ |CE|² = {p} · {q} = {=p*q}, |CE| = {=x/2}.", "|CD| = 2 · {=x/2} = {x} cm."],
          ["A chord perpendicular to a diameter is cut into two equal pieces: |CE| = |ED|.", "Intersecting chords: |CE| · |ED| = |AE| · |EB| ⇒ |CE|² = {p} · {q} = {=p*q}, |CE| = {=x/2}.", "|CD| = 2 · {=x/2} = {x} cm."],
          ["Eine Sehne senkrecht zum Durchmesser wird halbiert: |CE| = |ED|.", "Sehnensatz: |CE| · |ED| = |AE| · |EB| ⇒ |CE|² = {p} · {q} = {=p*q}, |CE| = {=x/2}.", "|CD| = 2 · {=x/2} = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 6 }, a: "pick(i, 9, 10, 12, 8, 10, 6)", b: "pick(i, 4, 6, 2, 6, 3, 8)", c: "pick(i, 3, 5, 4, 4, 5, 4)", e: "a * b / c", L: "c + e", x: "c", d1: "e", d2: "L / 2", d3: "c + 1", d4: "a - c" }, ["d4 != x", "d4 != d3", "d4 != d2"],
        T("Şekildeki çemberde AB ve CD kirişleri E noktasında kesişiyor. |AE| = {a} cm, |EB| = {b} cm ve CD kirişinin uzunluğu {L} cm'dir. |CE| &lt; |ED| olduğuna göre |CE| kaç cm'dir?",
          "In the circle the chords AB and CD meet at E. |AE| = {a} cm, |EB| = {b} cm and chord CD is {L} cm long. Given |CE| &lt; |ED|, how long is CE in cm?",
          "Im Kreis schneiden sich die Sehnen AB und CD in E. |AE| = {a} cm, |EB| = {b} cm, die Sehne CD ist {L} cm lang. Wie lang ist CE in cm, wenn |CE| &lt; |ED|?"),
        S(["|CE| = t dersek |ED| = {L} − t.", "t · ({L} − t) = {a} · {b} = {=a*b}.", "Çarpımı {=a*b}, toplamı {L} olan sayılar {c} ve {e}; küçük olan |CE| = {x} cm."],
          ["Let |CE| = t, so |ED| = {L} − t.", "t · ({L} − t) = {a} · {b} = {=a*b}.", "The numbers with product {=a*b} and sum {L} are {c} and {e}; the smaller is |CE| = {x} cm."],
          ["Sei |CE| = t, also |ED| = {L} − t.", "t · ({L} − t) = {a} · {b} = {=a*b}.", "Die Zahlen mit Produkt {=a*b} und Summe {L} sind {c} und {e}; die kleinere ist |CE| = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Kemer ----------
  add({
    id: "mat-12-kemer", topic: "mat-geometri", level: 3,
    ...K({ i: { min: 1, max: 10 }, a: "pick(i, 4, 6, 8, 12, 12, 5, 9, 8, 15, 12)", h: "pick(i, 2, 2, 4, 6, 4, 1, 3, 2, 5, 8)", R: "(a * a + h * h) / (2 * h)", x: "R", d1: "a", d2: "a + h", d3: "R + h", d4: "2 * a" }, ["d2 != x", "d1 != x"],
      T("Şekildeki taş köprünün kemeri bir çember yayıdır. Kemerin açıklığı (AB) {=2*a} m, en yüksek noktasının AB'ye uzaklığı {h} m'dir. Kemerin ait olduğu çemberin yarıçapı kaç metredir?",
        "The arch of the stone bridge is an arc of a circle. The arch spans AB = {=2*a} m and its highest point is {h} m above AB. What is the radius of the circle in metres?",
        "Der Bogen der Steinbrücke ist ein Kreisbogen. Er überspannt AB = {=2*a} m, sein höchster Punkt liegt {h} m über AB. Wie groß ist der Radius des Kreises in Metern?"),
      S(["Merkezden AB'ye inen dikme AB'yi ortalar: yarı açıklık {a} m; merkezin AB'ye uzaklığı R − {h}.", "Pisagor: R² = {a}² + (R − {h})² ⇒ 2 · {h} · R = {a}² + {h}² = {=a*a+h*h}.", "R = {=a*a+h*h} ÷ {=2*h} = {x} m."],
        ["The perpendicular from the centre bisects AB: half span {a} m; the centre is R − {h} below AB.", "Pythagoras: R² = {a}² + (R − {h})² ⇒ 2 · {h} · R = {a}² + {h}² = {=a*a+h*h}.", "R = {=a*a+h*h} ÷ {=2*h} = {x} m."],
        ["Das Lot vom Mittelpunkt halbiert AB: halbe Spannweite {a} m; der Mittelpunkt liegt R − {h} unter AB.", "Pythagoras: R² = {a}² + (R − {h})² ⇒ 2 · {h} · R = {a}² + {h}² = {=a*a+h*h}.", "R = {=a*a+h*h} ÷ {=2*h} = {x} m."]), { unit: "m" }),
    // Kurgular: açıklık ve yükseklikten yarıçap, yarıçap ve açıklıktan yükseklik, yarıçap ve yükseklikten açıklık, merkezin kirişe uzaklığı, kemerin altından geçen araç
    scenarios: [
      {},
      K({ i: { min: 1, max: 8 }, a: "pick(i, 4, 6, 8, 12, 12, 5, 9, 8)", R: "pick(i, 5, 10, 10, 15, 20, 13, 15, 17)", h: "pick(i, 2, 2, 4, 6, 4, 1, 3, 2)", x: "h", d1: "R - a", d2: "R - h", d3: "h + 1", d4: "a - h" }, ["d1 != x", "d4 != x", "d4 != d3"],
        T("Şekildeki kemer, yarıçapı {R} m olan bir çemberin yayıdır ve açıklığı {=2*a} m'dir. Kemerin en yüksek noktası açıklığın kaç metre üstündedir?",
          "The arch is an arc of a circle of radius {R} m and spans {=2*a} m. How many metres above the span is its highest point?",
          "Der Bogen ist ein Kreisbogen mit Radius {R} m und überspannt {=2*a} m. Wie viele Meter über der Spannweite liegt sein höchster Punkt?"),
        S(["Merkezin açıklığa uzaklığı: √({R}² − {a}²) = √{=R*R-a*a} = {=R-h} m.", "En yüksek nokta merkezden {R} m uzaktadır.", "Yükseklik = {R} − {=R-h} = {x} m."],
          ["Distance from the centre to the span: √({R}² − {a}²) = √{=R*R-a*a} = {=R-h} m.", "The highest point is {R} m from the centre.", "Height = {R} − {=R-h} = {x} m."],
          ["Abstand des Mittelpunkts von der Spannweite: √({R}² − {a}²) = √{=R*R-a*a} = {=R-h} m.", "Der höchste Punkt ist {R} m vom Mittelpunkt entfernt.", "Höhe = {R} − {=R-h} = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 8 }, a: "pick(i, 4, 6, 8, 12, 12, 5, 9, 8)", R: "pick(i, 5, 10, 10, 15, 20, 13, 15, 17)", h: "pick(i, 2, 2, 4, 6, 4, 1, 3, 2)", x: "2 * a", d1: "a", d2: "2 * R", d3: "R + h", d4: "2 * a + 2" }, ["d3 != x"],
        T("Şekildeki kemer, yarıçapı {R} m olan bir çember yayıdır; en yüksek noktası açıklığın {h} m üstündedir. Kemerin açıklığı (AB) kaç metredir?",
          "The arch is an arc of a circle of radius {R} m, and its highest point is {h} m above the span. How wide is the span AB in metres?",
          "Der Bogen ist ein Kreisbogen mit Radius {R} m; sein höchster Punkt liegt {h} m über der Spannweite. Wie breit ist die Spannweite AB in Metern?"),
        S(["Merkezin AB'ye uzaklığı {R} − {h} = {=R-h} m.", "Yarı açıklık: √({R}² − {=R-h}²) = √{=a*a} = {a} m.", "AB = 2 · {a} = {x} m."],
          ["The centre is {R} − {h} = {=R-h} m from AB.", "Half span: √({R}² − {=R-h}²) = √{=a*a} = {a} m.", "AB = 2 · {a} = {x} m."],
          ["Der Mittelpunkt ist {R} − {h} = {=R-h} m von AB entfernt.", "Halbe Spannweite: √({R}² − {=R-h}²) = √{=a*a} = {a} m.", "AB = 2 · {a} = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 8 }, a: "pick(i, 4, 6, 8, 12, 12, 5, 9, 8)", R: "pick(i, 5, 10, 10, 15, 20, 13, 15, 17)", x: "pick(i, 3, 8, 6, 9, 16, 12, 12, 15)", h: "R - x", d1: "R - a", d2: "R - x", d3: "x + 1", d4: "a + 1" }, ["d1 != x", "d2 != x", "d4 != x", "d2 != d1"],
        T("Şekildeki kemer, yarıçapı {R} m olan bir çemberin yayıdır ve açıklığı (AB) {=2*a} m'dir. Çemberin merkezi AB'nin kaç metre altındadır?",
          "The arch is an arc of a circle of radius {R} m and spans AB = {=2*a} m. How many metres below AB is the centre of the circle?",
          "Der Bogen ist ein Kreisbogen mit Radius {R} m und überspannt AB = {=2*a} m. Wie viele Meter unter AB liegt der Mittelpunkt?"),
        S(["Merkezden AB'ye dikme, AB'yi ortalar: yarı açıklık {a} m.", "Merkez, B ve AB'nin orta noktası bir dik üçgendir; hipotenüs {R}.", "Uzaklık = √({R}² − {a}²) = √{=x*x} = {x} m."],
          ["The perpendicular from the centre bisects AB: half span {a} m.", "The centre, B and the midpoint of AB form a right triangle with hypotenuse {R}.", "Distance = √({R}² − {a}²) = √{=x*x} = {x} m."],
          ["Das Lot vom Mittelpunkt halbiert AB: halbe Spannweite {a} m.", "Mittelpunkt, B und Mitte von AB bilden ein rechtwinkliges Dreieck mit Hypotenuse {R}.", "Abstand = √({R}² − {a}²) = √{=x*x} = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 5 }, R: "pick(i, 13, 25, 25, 17, 15)", h: "pick(i, 8, 10, 18, 9, 6)", w: "pick(i, 5, 7, 7, 8, 9)", a: "pick(i, 12, 20, 24, 15, 12)", x: "pick(i, 7, 9, 17, 7, 3)", d1: "h", d2: "h - w / 2", d3: "x + 3", d4: "sqrt(R * R - w * w)" }, [],
        T("Şekildeki tünelin girişi, yarıçapı {R} m olan bir çember yayıdır; açıklığı {=2*a} m, en yüksek noktası yoldan {h} m yüksektedir. Genişliği {=2*w} m olan bir araç tünelin tam ortasından geçecektir. Aracın yüksekliği en çok kaç metre olabilir?",
          "The tunnel entrance is an arc of a circle of radius {R} m; it is {=2*a} m wide and its top is {h} m above the road. A vehicle {=2*w} m wide drives exactly along the middle. At most how tall can the vehicle be, in metres?",
          "Die Tunneleinfahrt ist ein Kreisbogen mit Radius {R} m; sie ist {=2*a} m breit, der höchste Punkt liegt {h} m über der Straße. Ein {=2*w} m breites Fahrzeug fährt genau in der Mitte. Wie hoch darf es höchstens sein (in m)?"),
        S(["Merkez yolun {R} − {h} = {=R-h} m altındadır.", "Aracın kenarı ortadan {w} m uzakta; orada yayın merkezden yüksekliği √({R}² − {w}²) = {=x+R-h} m.", "Yoldan yükseklik = {=x+R-h} − {=R-h} = {x} m."],
          ["The centre is {R} − {h} = {=R-h} m below the road.", "The vehicle's side is {w} m from the middle; there the arc is √({R}² − {w}²) = {=x+R-h} m above the centre.", "Height above the road = {=x+R-h} − {=R-h} = {x} m."],
          ["Der Mittelpunkt liegt {R} − {h} = {=R-h} m unter der Straße.", "Die Fahrzeugseite ist {w} m von der Mitte entfernt; dort liegt der Bogen √({R}² − {w}²) = {=x+R-h} m über dem Mittelpunkt.", "Höhe über der Straße = {=x+R-h} − {=R-h} = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 3) İki eğri arasındaki alan ----------
  add({
    id: "mat-12-iki-egri-alan", topic: "mat-analiz", grade: 11, level: 3,
    ...K({ i: { min: 1, max: 6 }, a: "pick(i, 3, 2, 3, 3, 2, 3)", k: "pick(i, 2, 3, 4, 6, 6, 1)", x: "a * k * k * k / 6", d1: "a * k * k * k / 2", d2: "a * k * k * k / 3", d3: "a * k * k / 2", d4: "a * k * k * k / 6 + a" }, ["i != 6"],
      T("Şekilde y = {=a*k}x doğrusu ile y = {a}x² parabolü arasında kalan taralı bölgenin alanı kaç birimkaredir?",
        "What is the area of the shaded region between the line y = {=a*k}x and the parabola y = {a}x², in square units?",
        "Wie groß ist die schraffierte Fläche zwischen der Geraden y = {=a*k}x und der Parabel y = {a}x² (in Flächeneinheiten)?"),
      S(["Kesişme: {a}x² = {=a*k}x ⇒ x = 0 ve x = {k}.", "Alan = ∫₀^{k} ({=a*k}x − {a}x²) dx = [{=a*k/2}x² − {=a/3:k}x³]₀^{k}.", "= {=a*k*k*k/2} − {=a*k*k*k/3} = {x}."],
        ["Intersection: {a}x² = {=a*k}x ⇒ x = 0 and x = {k}.", "Area = ∫₀^{k} ({=a*k}x − {a}x²) dx = [{=a*k/2}x² − {=a/3:k}x³]₀^{k}.", "= {=a*k*k*k/2} − {=a*k*k*k/3} = {x}."],
        ["Schnittpunkte: {a}x² = {=a*k}x ⇒ x = 0 und x = {k}.", "Fläche = ∫₀^{k} ({=a*k}x − {a}x²) dx = [{=a*k/2}x² − {=a/3:k}x³]₀^{k}.", "= {=a*k*k*k/2} − {=a*k*k*k/3} = {x}."])),
    // Kurgular: doğru ile parabol, parabol ile yatay doğru, doğru ile kübik, iki parabol, doğru ile parabol (x²/k)
    scenarios: [
      {},
      K({ i: { min: 1, max: 6 }, a: "pick(i, 3, 3, 3, 3, 6, 6)", m: "pick(i, 1, 2, 3, 4, 1, 2)", x: "4 * a * m * m * m / 3", d1: "2 * a * m * m * m / 3", d2: "2 * a * m * m * m", d3: "a * m * m * m", d4: "4 * a * m * m * m / 3 + 4" }, [],
        T("Şekilde y = {a}x² parabolü ile y = {=a*m*m} doğrusu arasında kalan taralı bölgenin alanı kaç birimkaredir?",
          "What is the area of the shaded region between the parabola y = {a}x² and the line y = {=a*m*m}, in square units?",
          "Wie groß ist die schraffierte Fläche zwischen der Parabel y = {a}x² und der Geraden y = {=a*m*m}?"),
        S(["Kesişme: {a}x² = {=a*m*m} ⇒ x = −{m} ve x = {m}.", "Alan = ∫ ({=a*m*m} − {a}x²) dx, sınırlar x = −{m} ve x = {m}; simetriden 2 · ∫₀^{m}.", "= 2 · ({=a*m*m*m} − {=a*m*m*m/3}) = {x}."],
          ["Intersection: {a}x² = {=a*m*m} ⇒ x = −{m} and x = {m}.", "Area = ∫ ({=a*m*m} − {a}x²) dx from −{m} to {m}; by symmetry 2 · ∫₀^{m}.", "= 2 · ({=a*m*m*m} − {=a*m*m*m/3}) = {x}."],
          ["Schnittpunkte: {a}x² = {=a*m*m} ⇒ x = −{m} und x = {m}.", "Fläche = ∫ ({=a*m*m} − {a}x²) dx von −{m} bis {m}; wegen der Symmetrie 2 · ∫₀^{m}.", "= 2 · ({=a*m*m*m} − {=a*m*m*m/3}) = {x}."])),
      K({ k: { values: [2, 4, 6, 8] }, x: "k * k / 4", d1: "k * k / 2", d2: "k / 4", d3: "k * k", d4: "k * k / 4 + 1" }, ["d2 != x"],
        T("Şekilde birinci bölgede y = {k}x doğrusu ile y = x³ eğrisi arasında kalan taralı bölgenin alanı kaç birimkaredir?",
          "What is the area of the shaded region in the first quadrant between the line y = {k}x and the curve y = x³, in square units?",
          "Wie groß ist die schraffierte Fläche im ersten Quadranten zwischen der Geraden y = {k}x und der Kurve y = x³?"),
        S(["Kesişme: x³ = {k}x ⇒ x = 0 ve x² = {k}.", "Alan = ∫ ({k}x − x³) dx = [{=k/2}x² − x⁴/4], 0'dan x² = {k} olan noktaya kadar.", "= {=k/2} · {k} − {=k*k}/4 = {x}."],
          ["Intersection: x³ = {k}x ⇒ x = 0 and x² = {k}.", "Area = ∫ ({k}x − x³) dx = [{=k/2}x² − x⁴/4] from 0 up to where x² = {k}.", "= {=k/2} · {k} − {=k*k}/4 = {x}."],
          ["Schnittpunkte: x³ = {k}x ⇒ x = 0 und x² = {k}.", "Fläche = ∫ ({k}x − x³) dx = [{=k/2}x² − x⁴/4] von 0 bis x² = {k}.", "= {=k/2} · {k} − {=k*k}/4 = {x}."])),
      K({ i: { min: 1, max: 6 }, a: "pick(i, 3, 3, 3, 3, 6, 6)", k: "pick(i, 1, 2, 3, 4, 1, 2)", x: "a * k * k * k / 3", d1: "2 * a * k * k * k / 3", d2: "a * k * k * k", d3: "a * k * k", d4: "a * k * k * k / 3 + 2" }, ["d3 != x"],
        T("Şekilde y = {a}x² ve y = {=2*a*k}x − {a}x² parabolleri arasında kalan taralı bölgenin alanı kaç birimkaredir?",
          "What is the area of the shaded region between the parabolas y = {a}x² and y = {=2*a*k}x − {a}x², in square units?",
          "Wie groß ist die schraffierte Fläche zwischen den Parabeln y = {a}x² und y = {=2*a*k}x − {a}x²?"),
        S(["Kesişme: {a}x² = {=2*a*k}x − {a}x² ⇒ {=2*a}x² = {=2*a*k}x ⇒ x = 0 ve x = {k}.", "Alan = ∫₀^{k} ({=2*a*k}x − {=2*a}x²) dx = [{=a*k}x² − {=2*a/3:k}x³]₀^{k}.", "= {=a*k*k*k} − {=2*a*k*k*k/3} = {x}."],
          ["Intersection: {a}x² = {=2*a*k}x − {a}x² ⇒ {=2*a}x² = {=2*a*k}x ⇒ x = 0 and x = {k}.", "Area = ∫₀^{k} ({=2*a*k}x − {=2*a}x²) dx = [{=a*k}x² − {=2*a/3:k}x³]₀^{k}.", "= {=a*k*k*k} − {=2*a*k*k*k/3} = {x}."],
          ["Schnittpunkte: {a}x² = {=2*a*k}x − {a}x² ⇒ {=2*a}x² = {=2*a*k}x ⇒ x = 0 und x = {k}.", "Fläche = ∫₀^{k} ({=2*a*k}x − {=2*a}x²) dx = [{=a*k}x² − {=2*a/3:k}x³]₀^{k}.", "= {=a*k*k*k} − {=2*a*k*k*k/3} = {x}."])),
      K({ k: { values: [6, 12, 18] }, x: "k * k / 6", d1: "k * k / 2", d2: "k * k / 3", d3: "k / 6", d4: "k * k / 6 + k" }, [],
        T("Şekilde y = x doğrusu ile y = x²/{k} parabolü arasında kalan taralı bölgenin alanı kaç birimkaredir?",
          "What is the area of the shaded region between the line y = x and the parabola y = x²/{k}, in square units?",
          "Wie groß ist die schraffierte Fläche zwischen der Geraden y = x und der Parabel y = x²/{k}?"),
        S(["Kesişme: x²/{k} = x ⇒ x = 0 ve x = {k}.", "Alan = ∫₀^{k} (x − x²/{k}) dx = [x²/2 − x³/{=3*k}]₀^{k}.", "= {=k*k/2} − {=k*k/3} = {x}."],
          ["Intersection: x²/{k} = x ⇒ x = 0 and x = {k}.", "Area = ∫₀^{k} (x − x²/{k}) dx = [x²/2 − x³/{=3*k}]₀^{k}.", "= {=k*k/2} − {=k*k/3} = {x}."],
          ["Schnittpunkte: x²/{k} = x ⇒ x = 0 und x = {k}.", "Fläche = ∫₀^{k} (x − x²/{k}) dx = [x²/2 − x³/{=3*k}]₀^{k}.", "= {=k*k/2} − {=k*k/3} = {x}."])),
    ],
  });
})();
