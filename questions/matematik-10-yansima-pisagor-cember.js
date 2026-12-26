// MATEMATİK · 10. sınıf, zor: yansıtmayla en kısa yol, ikinci derece denklem kurdurup Pisagor, üçgende alan ile
// çember ilişkileri (şekilli) (#301). Kalıplar TYT ve AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her
// kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-yansima-pisagor-cember.js yansıma noktasını arayarak,
// denklemin köklerini tarayarak ve şekilleri koordinatla kurup ölçerek bağımsız olarak hesaplar.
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
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  // matematik koordinatlarını ölçeği koruyarak kutuya sığdırır
  const sigdir = (pts, x0, y0, w, h) => {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys);
    const k = Math.min(w / (Mx - mx), h / (My - my)), ox = x0 + (w - k * (Mx - mx)) / 2, oy = y0 + (h - k * (My - my)) / 2;
    return (p) => [ox + (p[0] - mx) * k, oy + (My - p[1]) * k];
  };
  const cizgi = (f, A, B, cls) => f.line(A[0], A[1], B[0], B[1], cls || "ln thick");
  const dikAci = (f, P, U, V) => {
    const n = (Q) => { const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [(8 * (Q[0] - P[0])) / d, (8 * (Q[1] - P[1])) / d]; };
    const a = n(U), b = n(V);
    return f.polyline([[P[0] + a[0], P[1] + a[1]], [P[0] + a[0] + b[0], P[1] + a[1] + b[1]], [P[0] + b[0], P[1] + b[1]]], "thin");
  };
  // kenar etiketi: kenarın ortasında, g noktasından uzak tarafta
  const kenar = (f, p, q, g, t) => {
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    let nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l;
    if (nx * (mx - g[0]) + ny * (my - g[1]) < 0) { nx = -nx; ny = -ny; }
    return et(f, mx + 8 * nx, my + 12 * ny, t, { a: nx > 0.4 ? "start" : nx < -0.4 ? "end" : "middle" });
  };
  // koordinat düzlemi: noktalar, eksenler ve ayna doğrusu
  const duzlem = (f, noktalar, o = {}) => {
    const s = f.svg(320, 232), pts = [[0, 0], ...noktalar.map((n) => n.p)];
    if (o.duvar != null) pts.push([0, o.duvar]);
    const P = sigdir(pts, 56, 46, 208, 146), O = P([0, 0]);
    s.add(f.arrow(16, O[1], 308, O[1], "thin"), f.arrow(O[0], 222, O[0], 14, "thin"), f.text(308, O[1] + 13, "x", { size: 11 }), f.text(O[0] - 9, 18, "y", { size: 11 }), f.text(O[0] - 8, O[1] + 11, "O", { size: 10, cls: "mut" }));
    if (o.ayna === "x") s.add(f.line(16, O[1], 296, O[1], "ln thick"));
    if (o.ayna === "y") { s.add(f.line(O[0], 220, O[0], 30, "ln thick")); for (let y = 40; y < 216; y += 14) if (Math.abs(y + 3 - O[1] - 8) > 15) s.add(f.line(O[0], y, O[0] - 7, y + 7, "thin")); s.add(et(f, O[0] - 12, 34, L(f, "ayna", "mirror", "Spiegel"), { a: "end" })); }
    if (o.ayna === "xy") s.add(f.line(O[0], O[1], 296, O[1], "ln thick"), f.line(O[0], O[1], O[0], 30, "ln thick"));
    if (o.duvar != null) { const y = P([0, o.duvar])[1]; s.add(f.line(16, y, 304, y, "ln thick")); for (let x = 22; x <= 255; x += 14) s.add(f.line(x, y, x + 6, y - 7, "thin")); s.add(et(f, 302, y - 14, "y = " + o.duvar, { a: "end" })); }
    noktalar.forEach((n) => {
      const [x, y] = P(n.p);
      // duvara çok yakın noktanın etiketi duvara binmesin: noktanın yanına yazılır
      const yakin = o.duvar != null && y - P([0, o.duvar])[1] < 26;
      s.add(f.line(x, y, x, O[1], "dash"), f.circle(x, y, 4, "dot"), (yakin ? et(f, x > 230 ? x - 8 : x + 8, y + 3, n.ad + "(" + eksi(n.p[0]) + ", " + eksi(n.p[1]) + ")", { a: x > 230 ? "end" : "start" }) : et(f, Math.abs(x - O[0]) < 34 ? (x < O[0] ? O[0] - 6 : O[0] + 6) : x, y - 14, n.ad + "(" + eksi(n.p[0]) + ", " + eksi(n.p[1]) + ")", Math.abs(x - O[0]) < 34 ? { a: x < O[0] ? "end" : "start" } : {})));
    });
    return s;
  };

  const SEKIL = {
    "mat-10-en-kisa-yol": [
      (v, f) => duzlem(f, [{ ad: "A", p: [v.ax, v.ay] }, { ad: "B", p: [v.bx, v.by] }], { ayna: "x" }),
      (v, f) => duzlem(f, [{ ad: "K", p: [v.ax, v.ay] }, { ad: "L", p: [v.bx, v.by] }], { ayna: "x" }),
      (v, f) => duzlem(f, [{ ad: "A", p: [v.ax, v.ay] }, { ad: "B", p: [v.bx, v.by] }], { ayna: "y" }),
      (v, f) => duzlem(f, [{ ad: "A", p: [v.ax, v.ay] }, { ad: "B", p: [v.bx, v.by] }], { duvar: v.w }),
      (v, f) => duzlem(f, [{ ad: "A", p: [v.ax, v.ay] }, { ad: "B", p: [v.bx, v.by] }], { ayna: "xy" }),
    ],
    "mat-10-pisagor-denklem": [
      (v, f) => {
        const s = f.svg(320, 196), P = sigdir([[0, 0], [4, 0], [0, 3]], 80, 20, 180, 140), A = P([0, 3]), C = P([0, 0]), B = P([4, 0]), g = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
        s.add(f.poly([A, B, C], "liq"), cizgi(f, A, C), cizgi(f, C, B), cizgi(f, A, B), dikAci(f, C, A, B), kenar(f, A, C, g, "x"), kenar(f, C, B, g, "x + " + v.d), kenar(f, A, B, g, "x + " + 2 * v.d));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 200), P = sigdir([[0, 0], [v.u, v.s]], 80, 24, 176, 136), A = P([0, v.s]), B = P([v.u, v.s]), C = P([v.u, 0]), D = P([0, 0]), g = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
        s.add(f.poly([A, B, C, D], "liq3"), cizgi(f, A, B), cizgi(f, B, C), cizgi(f, C, D), cizgi(f, D, A), cizgi(f, D, B, "ln"), dikAci(f, C, B, D));
        s.add(kenar(f, D, A, g, "x"), kenar(f, D, C, g, "x + " + v.q), et(f, g[0] - 10, g[1] - 9, "x + " + v.p, { a: "end" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 216), P = sigdir([[0, 0], [v.b, 0], [0, v.a]], 74, 30, 190, 138), O = P([0, 0]), E = P([v.b, 0]), N = P([0, v.a]), g = [(O[0] + E[0] + N[0]) / 3, (O[1] + E[1] + N[1]) / 3];
        s.add(f.arrow(O[0], O[1], N[0], N[1], "ln thick"), f.arrow(O[0], O[1], E[0], E[1], "ln thick"), f.line(N[0], N[1], E[0], E[1], "dash"), dikAci(f, O, N, E), f.circle(O[0], O[1], 4, "dot"));
        s.add(et(f, O[0] - 6, O[1] + 14, L(f, "liman", "port", "Hafen"), { a: "end" }), et(f, N[0], N[1] - 12, L(f, "A (kuzey)", "A (north)", "A (Norden)")), et(f, E[0] + 4, E[1] + 14, L(f, "B (doğu)", "B (east)", "B (Osten)")));
        s.add(kenar(f, O, N, g, "x km"), kenar(f, O, E, g, "x + " + v.p + " km"), kenar(f, N, E, g, v.c + " km"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), P = sigdir([[0, 0], [v.a, 0], [0, v.h]], 90, 20, 150, 150), O = P([0, 0]), F = P([v.a, 0]), Tp = P([0, v.h]), g = [(O[0] + F[0] + Tp[0]) / 3, (O[1] + F[1] + Tp[1]) / 3];
        s.add(f.line(O[0], O[1], O[0], Tp[1] - 12, "ln"), f.line(O[0] - 24, O[1], F[0] + 30, F[1], "ln"), cizgi(f, Tp, F), dikAci(f, O, Tp, F));
        for (let y = Tp[1]; y < O[1]; y += 14) s.add(f.line(O[0], y, O[0] - 7, y + 7, "thin"));
        s.add(et(f, O[0] - 12, (O[1] + Tp[1]) / 2, "x", { a: "end" }), et(f, (O[0] + F[0]) / 2, O[1] + 14, "x − " + v.p), kenar(f, Tp, F, g, "x + " + v.q));
        return s;
      },
      (v, f) => {
        // karenin alt kenarı hipotenüs; dik açılı köşe karenin içinde
        const c = v.c, u = (v.a * v.a) / c, h = (v.a * v.b) / c, P = sigdir([[0, 0], [c, c]], 80, 26, 160, 150), A = P([0, 0]), B = P([c, 0]), C = P([c, c]), D = P([0, c]), E = P([u, h]), g = [(A[0] + B[0] + E[0]) / 3, (A[1] + B[1] + E[1]) / 3];
        const s = f.svg(320, 210);
        s.add(f.poly([A, B, E], "liq2"), cizgi(f, A, B), cizgi(f, B, C, "ln"), cizgi(f, C, D, "ln"), cizgi(f, D, A, "ln"), cizgi(f, A, E), cizgi(f, E, B), dikAci(f, E, A, B));
        s.add(et(f, (A[0] + B[0]) / 2, A[1] + 15, "x"), et(f, 160, 12, L(f, "dik kenarlar: x − " + v.p + " ve x − " + v.q, "legs: x − " + v.p + " and x − " + v.q, "Katheten: x − " + v.p + " und x − " + v.q)));
        return s;
      },
    ],
    "mat-10-ucgen-alan-cember": [
      (v, f) => {
        // BC = y + z tabanda; A köşesi iki daireyle bulunur
        const a = v.y + v.z, b = v.u + v.z, c = v.u + v.y, ax = (c * c - b * b + a * a) / (2 * a), ay = Math.sqrt(c * c - ax * ax), I = [v.y, v.r];
        const P = sigdir([[0, 0], [a, 0], [ax, ay]], 44, 26, 232, 156), B = P([0, 0]), C = P([a, 0]), A = P([ax, ay]), O = P(I), k = (C[0] - B[0]) / a, g = O;
        const s = f.svg(320, 216), deg = (p, q, t) => [p[0] + ((q[0] - p[0]) * t) / Math.hypot(q[0] - p[0], q[1] - p[1]), p[1] + ((q[1] - p[1]) * t) / Math.hypot(q[0] - p[0], q[1] - p[1])];
        const Td = [O[0], B[1]], Tc = deg(B, A, k * v.y), Tb = deg(C, A, k * v.z);
        s.add(f.poly([A, B, C], "liq"), f.circle(O[0], O[1], k * v.r, "ln"), cizgi(f, A, B), cizgi(f, B, C), cizgi(f, A, C), f.line(O[0], O[1], Td[0], Td[1], "dash"), f.circle(O[0], O[1], 2.5, "dot"));
        [Td, Tc, Tb].forEach((p) => s.add(f.circle(p[0], p[1], 3, "dot")));
        s.add(et(f, Td[0] - 5, B[1] + 15, v.y + " cm", { a: "end" }), et(f, Td[0] + 5, B[1] + 15, v.z + " cm", { a: "start" }), kenar(f, A, Tc, g, v.u + " cm"), et(f, O[0] + 6, (O[1] + Td[1]) / 2, "r", { a: "start" }), et(f, 312, 14, "r = " + v.r + " cm", { a: "end" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 206), P = sigdir([[0, 0], [v.b, 0], [0, v.a]], 60, 20, 210, 146), C = P([0, 0]), B = P([v.b, 0]), A = P([0, v.a]), r = (v.a + v.b - v.c) / 2, O = P([r, r]), k = (B[0] - C[0]) / v.b, g = O;
        s.add(f.poly([A, B, C], "liq"), f.circle(O[0], O[1], k * r, "liq2"), f.circle(O[0], O[1], k * r, "ln"), cizgi(f, A, C), cizgi(f, C, B), cizgi(f, A, B), dikAci(f, C, A, B), f.circle(O[0], O[1], 2.5, "dot"));
        s.add(kenar(f, A, C, g, v.a + " cm"), kenar(f, A, B, g, v.c + " cm"), et(f, 160, 194, L(f, "taralı dairenin alanı = kπ cm²", "shaded disc area = kπ cm²", "Fläche der Kreisscheibe = kπ cm²")));
        return s;
      },
      (v, f) => {
        const a = v.a, b = v.b, c = v.c, A = [0, 0], B = [c, 0], C = [Math.sqrt(b * b - v.h * v.h), v.h];
        // çevrel merkez: AB'nin orta dikmesi üzerinde, C'ye de eşit uzaklıkta
        const oy = (C[0] * C[0] + C[1] * C[1] - c * C[0]) / (2 * C[1]), R = Math.hypot(c / 2, oy), O = [c / 2, oy];
        const P = sigdir([[O[0] - R, O[1] - R], [O[0] + R, O[1] + R]], 60, 18, 200, 196), p = P(A), q = P(B), r = P(C), o = P(O), k = (q[0] - p[0]) / c, H = P([C[0], 0]), g = [(p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3];
        const s = f.svg(320, 232);
        s.add(f.circle(o[0], o[1], k * R, "ln"), f.poly([p, q, r], "liq"), cizgi(f, p, q), cizgi(f, q, r), cizgi(f, p, r), cizgi(f, r, H, "dash"), dikAci(f, H, r, q), f.circle(o[0], o[1], 3, "dot"), et(f, o[0] + 8, o[1], "O", { a: "start" }));
        const t = (u, w, m2) => et(f, (u[0] + w[0]) / 2 + m2[0], (u[1] + w[1]) / 2 + m2[1], m2[2]);
        s.add(t(p, r, [-8, -4, "b"]), t(q, r, [8, -4, "a"]), t(p, q, [-10, 12, "c"]), et(f, H[0] + 6, (r[1] + H[1]) / 2 + 6, "h", { a: "start" }));
        s.add(f.text(8, 12, "a = " + a + " cm", { size: 11, a: "start" }), f.text(8, 28, "b = " + b + " cm", { size: 11, a: "start" }), f.text(312, 12, "c = " + c + " cm", { size: 11, a: "end" }), f.text(312, 28, "h = " + v.h + " cm", { size: 11, a: "end" }));
        return s;
      },
      (v, f) => {
        const top = v.p + v.q + v.w, a = 2 * top, h = top * Math.sqrt(3), P = sigdir([[0, 0], [a, 0], [top, h]], 40, 20, 240, 172), B = P([0, 0]), C = P([a, 0]), A = P([top, h]);
        // kenarlara uzaklıklardan nokta: taban p√3, sol kenar q√3
        const y = v.p * Math.sqrt(3), x = (2 * v.q * Math.sqrt(3) + y) / Math.sqrt(3), M = P([x, y]);
        const ayak = (U, V) => { const dx = V[0] - U[0], dy = V[1] - U[1], t = ((M[0] - U[0]) * dx + (M[1] - U[1]) * dy) / (dx * dx + dy * dy); return [U[0] + t * dx, U[1] + t * dy]; };
        const s = f.svg(320, 232), ay = [ayak(B, C), ayak(B, A), ayak(A, C)];
        s.add(f.poly([A, B, C], "liq"), cizgi(f, A, B), cizgi(f, B, C), cizgi(f, A, C), ...ay.map((q) => cizgi(f, M, q, "dash")), f.circle(M[0], M[1], 3, "dot"));
        const ad = ["1", "2", "3"];
        ay.forEach((q, i) => s.add(et(f, (M[0] + q[0]) / 2, (M[1] + q[1]) / 2, ad[i])));
        s.add(f.text(160, 216, "1: " + v.p + "√3 cm, 2: " + v.q + "√3 cm, 3: " + v.w + "√3 cm", { size: 11, cls: "b" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), P = sigdir([[0, 0], [v.c, 0], [0, v.b]], 62, 20, 204, 150), A = P([0, 0]), B = P([v.c, 0]), C = P([0, v.b]), d = P([(v.b * v.c) / (v.b + v.c), (v.b * v.c) / (v.b + v.c)]), g = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
        s.add(f.poly([A, B, d], "liq2"), cizgi(f, A, B), cizgi(f, B, C), cizgi(f, A, C), cizgi(f, A, d, "ln"), dikAci(f, A, B, C), f.circle(d[0], d[1], 3, "dot"));
        s.add(et(f, A[0] - 8, A[1] + 6, "A", { a: "end" }), et(f, B[0] + 8, B[1] + 6, "B", { a: "start" }), et(f, C[0] - 8, C[1] - 4, "C", { a: "end" }), et(f, d[0] + 9, d[1] - 6, "D", { a: "start" }), kenar(f, A, B, g, v.c + " cm"), kenar(f, A, C, g, v.b + " cm"), et(f, (A[0] + B[0] + d[0]) / 3, (A[1] + B[1] + d[1]) / 3 + 4, "?", { size: 13 }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, level: 3, ...t }));
  const BR = { unit: { tr: "birim", en: "units", de: "Einheiten" } };
  // dik kenar toplamı / farkı için üçlüler: (yatay, dikey, hipotenüs)
  const UC = { u: "pick(i, 3, 4, 6, 8, 5, 12, 8, 15, 9, 12)", s: "pick(i, 4, 3, 8, 6, 12, 5, 15, 8, 12, 9)", c: "pick(i, 5, 5, 10, 10, 13, 13, 17, 17, 15, 15)" };

  // ---------- 7) Yansıtmayla en kısa yol ----------
  add({
    id: "mat-10-en-kisa-yol", topic: "mat-analitik",
    ...K({ i: { min: 1, max: 10 }, ...UC, ay: { min: 1, max: 9 }, ax: { min: -4, max: 2 }, by: "s - ay", bx: "ax + u", x: "c", d1: "u + s", d2: "s", d3: "u", d4: "u + abs(by - ay)" }, ["by >= 1", "abs(by - ay) >= 1", "by <= 10", "u >= 4"],
      T("Analitik düzlemde A({ax}, {ay}) ve B({bx}, {by}) noktaları veriliyor (şekil). x ekseni üzerindeki bir P noktası için |AP| + |PB| toplamının en küçük değeri kaç birimdir?",
        "In the coordinate plane, A({ax}, {ay}) and B({bx}, {by}) are given (figure). What is the smallest possible value of |AP| + |PB| for a point P on the x-axis?",
        "In der Koordinatenebene sind A({ax}, {ay}) und B({bx}, {by}) gegeben (Abbildung). Wie klein kann |AP| + |PB| für einen Punkt P auf der x-Achse höchstens werden?"),
      S(["A noktasını x eksenine göre yansıt: A'({ax}, −{ay}). |AP| = |A'P| olur.", "En kısa yol doğrusaldır: |A'B| = √({u}² + {s}²).", "En küçük toplam {x} birim."],
        ["Reflect A in the x-axis: A'({ax}, −{ay}); then |AP| = |A'P|.", "The shortest path is straight: |A'B| = √({u}² + {s}²).", "The smallest sum is {x} units."],
        ["Spiegle A an der x-Achse: A'({ax}, −{ay}); dann ist |AP| = |A'P|.", "Der kürzeste Weg ist gerade: |A'B| = √({u}² + {s}²).", "Die kleinste Summe ist {x} Einheiten."]), BR),
    // Kurgular: x eksenine yansıtma, değme noktasının apsisi, y eksenine yansıtma, y = k duvarı, iki duvar
    scenarios: [
      {},
      K({ j: { min: 1, max: 4 }, l: { min: 1, max: 4 }, m: { min: 1, max: 2 }, t: { min: 1, max: 3 }, ax: { min: 1, max: 4 }, ay: "m * j", by: "m * l", bx: "ax + t * (j + l)", x: "ax + t * j", d1: "(ax + bx) / 2", d2: "ax + t * l", d3: "t * j", d4: "bx" }, ["j != l"],
        T("K({ax}, {ay}) noktasından çıkıp x eksenine değerek L({bx}, {by}) noktasına giden yollardan en kısa olanı çiziliyor (şekil). Bu yolun x eksenine değdiği noktanın apsisi kaçtır?",
          "Among all paths from K({ax}, {ay}) that touch the x-axis and end at L({bx}, {by}), the shortest one is drawn (figure). What is the x-coordinate of the point where it touches the axis?",
          "Unter allen Wegen von K({ax}, {ay}) über die x-Achse nach L({bx}, {by}) wird der kürzeste gezeichnet (Abbildung). Welche x-Koordinate hat der Punkt, in dem er die Achse berührt?"),
        S(["K'nin yansıması K'({ax}, −{ay}); değme noktası K'L doğrusunun x eksenini kestiği yerdir.", "Yatay uzaklık {=bx-ax}, {ay} : {by} oranında bölünür; K'ye yakın parça {=t*j}.", "Apsis = {ax} + {=t*j} = {x}."],
          ["Reflect K to K'({ax}, −{ay}); the path touches where line K'L meets the x-axis.", "The horizontal distance {=bx-ax} splits in the ratio {ay} : {by}; the part next to K is {=t*j}.", "x-coordinate = {ax} + {=t*j} = {x}."],
          ["Spiegle K zu K'({ax}, −{ay}); der Weg berührt dort, wo K'L die x-Achse schneidet.", "Der waagerechte Abstand {=bx-ax} wird im Verhältnis {ay} : {by} geteilt; der Teil bei K ist {=t*j}.", "x-Koordinate = {ax} + {=t*j} = {x}."])),
      K({ i: { min: 1, max: 10 }, ...UC, ax: { min: 1, max: 8 }, ay: { min: 1, max: 4 }, bx: "u - ax", by: "ay + s", x: "c", d1: "u + s", d2: "s", d3: "u", d4: "abs(bx - ax) + s" }, ["bx >= 1", "abs(bx - ax) >= 1", "by <= 14", "bx <= 10"],
        T("y ekseni bir ayna olsun. A({ax}, {ay}) noktasından çıkan bir ışın aynadan yansıyarak B({bx}, {by}) noktasına ulaşıyor (şekil). Işığın en kısa yolu izlediği bilindiğine göre aldığı toplam yol kaç birimdir?",
          "Let the y-axis be a mirror. A ray from A({ax}, {ay}) reflects off the mirror and reaches B({bx}, {by}) (figure). Light takes the shortest route. How many units does it travel in total?",
          "Die y-Achse sei ein Spiegel. Ein Lichtstrahl aus A({ax}, {ay}) wird am Spiegel reflektiert und erreicht B({bx}, {by}) (Abbildung). Licht nimmt den kürzesten Weg. Wie viele Einheiten legt es insgesamt zurück?"),
        S(["A'nın y eksenine göre yansıması A'(−{ax}, {ay}).", "Yol = |A'B| = √(({bx} + {ax})² + ({by} − {ay})²) = √({u}² + {s}²).", "Toplam yol {x} birim."],
          ["The reflection of A in the y-axis is A'(−{ax}, {ay}).", "Path = |A'B| = √(({bx} + {ax})² + ({by} − {ay})²) = √({u}² + {s}²).", "Total path: {x} units."],
          ["Das Spiegelbild von A an der y-Achse ist A'(−{ax}, {ay}).", "Weg = |A'B| = √(({bx} + {ax})² + ({by} − {ay})²) = √({u}² + {s}²).", "Gesamtweg: {x} Einheiten."]), BR),
      K({ i: { min: 1, max: 10 }, ...UC, ay: { min: 1, max: 6 }, ax: { min: 1, max: 4 }, h1: { min: 2, max: 9 }, w: "ay + h1", by: "w - (s - h1)", bx: "ax + u", x: "c", d1: "u + s", d2: "s", d3: "u", d4: "u + abs(by - ay)" }, ["s - h1 >= 1", "by >= 1", "abs(by - ay) >= 1", "w <= 14"],
        T("Bir bilardo masasının bir kenarı y = {w} doğrusudur. A({ax}, {ay}) noktasındaki top bu kenara çarpıp yansıyarak B({bx}, {by}) noktasına en kısa yoldan ulaşıyor (şekil). Topun aldığı yol kaç birimdir?",
          "One edge of a billiard table lies on the line y = {w}. A ball at A({ax}, {ay}) bounces off this edge and reaches B({bx}, {by}) by the shortest such path (figure). How many units does it travel?",
          "Eine Bande eines Billardtisches liegt auf der Geraden y = {w}. Eine Kugel in A({ax}, {ay}) prallt an dieser Bande ab und erreicht B({bx}, {by}) auf dem kürzesten solchen Weg (Abbildung). Wie viele Einheiten legt sie zurück?"),
        S(["A'nın y = {w} doğrusuna göre yansıması A'({ax}, {=2*w-ay}).", "Yol = |A'B| = √({u}² + ({=2*w-ay} − {by})²) = √({u}² + {s}²).", "Topun yolu {x} birim."],
          ["The reflection of A in y = {w} is A'({ax}, {=2*w-ay}).", "Path = |A'B| = √({u}² + ({=2*w-ay} − {by})²) = √({u}² + {s}²).", "The ball travels {x} units."],
          ["Das Spiegelbild von A an y = {w} ist A'({ax}, {=2*w-ay}).", "Weg = |A'B| = √({u}² + ({=2*w-ay} − {by})²) = √({u}² + {s}²).", "Die Kugel legt {x} Einheiten zurück."]), BR),
      K({ i: { min: 1, max: 8 }, u: "pick(i, 6, 8, 5, 12, 9, 12, 8, 15)", s: "pick(i, 8, 6, 12, 5, 12, 9, 15, 8)", c: "pick(i, 10, 10, 13, 13, 15, 15, 17, 17)", ax: { min: 1, max: 7 }, ay: { min: 2, max: 11 }, bx: "u - ax", by: "s - ay", x: "c", d1: "u + s", d2: "s", d3: "u", d4: "abs(bx - ax) + abs(by - ay)" }, ["bx >= 1", "by >= 1", "ay * bx > ax * by", "bx != ax", "abs(bx - ax) >= 3 || abs(by - ay) >= 3"],
        T("Birinci bölgede A({ax}, {ay}) ve B({bx}, {by}) noktaları veriliyor (şekil). A'dan çıkıp önce y eksenine, sonra x eksenine değerek B'ye giden en kısa yolun uzunluğu kaç birimdir?",
          "A({ax}, {ay}) and B({bx}, {by}) lie in the first quadrant (figure). What is the length of the shortest path from A that first touches the y-axis, then the x-axis, and ends at B?",
          "A({ax}, {ay}) und B({bx}, {by}) liegen im ersten Quadranten (Abbildung). Wie lang ist der kürzeste Weg von A, der zuerst die y-Achse, dann die x-Achse berührt und in B endet?"),
        S(["A'yı y eksenine göre yansıt: (−{ax}, {ay}). B'yi x eksenine göre yansıt: ({bx}, −{by}).", "Yol, bu iki görüntü arasındaki doğru parçasına eşittir: √({u}² + {s}²).", "En kısa yol {x} birim."],
          ["Reflect A in the y-axis: (−{ax}, {ay}). Reflect B in the x-axis: ({bx}, −{by}).", "The path equals the segment between the two images: √({u}² + {s}²).", "Shortest path: {x} units."],
          ["Spiegle A an der y-Achse: (−{ax}, {ay}). Spiegle B an der x-Achse: ({bx}, −{by}).", "Der Weg ist so lang wie die Strecke zwischen den Bildpunkten: √({u}² + {s}²).", "Kürzester Weg: {x} Einheiten."]), BR),
    ],
  });

  // ---------- 8) İkinci derece denklem ve Pisagor ----------
  const UZ = { i: { min: 1, max: 6 }, k: { min: 1, max: 5 }, a: "k * pick(i, 3, 5, 8, 7, 20, 9)", b: "k * pick(i, 4, 12, 15, 24, 21, 40)", c: "k * pick(i, 5, 13, 17, 25, 29, 41)" };
  add({
    id: "mat-10-pisagor-denklem", topic: "mat-cebir",
    ...K({ d: { min: 2, max: 30 }, x: "12 * d", d1: "3 * d", d2: "5 * d", d3: "7 * d", d4: "6 * d * d" }, [],
      T("Bir dik üçgenin kenar uzunlukları küçükten büyüğe x, x + {d} ve x + {=2*d} cm'dir (şekil). Üçgenin çevresi kaç cm'dir?",
        "The side lengths of a right triangle are, from smallest to largest, x, x + {d} and x + {=2*d} cm (figure). What is its perimeter, in cm?",
        "Die Seiten eines rechtwinkligen Dreiecks sind der Größe nach x, x + {d} und x + {=2*d} cm (Abbildung). Wie groß ist sein Umfang in cm?"),
      S(["Pisagor: x² + (x + {d})² = (x + {=2*d})².", "Düzenle: x² − {=2*d}x − {=3*d*d} = 0, yani (x − {=3*d})(x + {d}) = 0, x = {=3*d}.", "Çevre = {=3*d} + {=4*d} + {=5*d} = {x} cm."],
        ["Pythagoras: x² + (x + {d})² = (x + {=2*d})².", "Rearrange: x² − {=2*d}x − {=3*d*d} = 0, so (x − {=3*d})(x + {d}) = 0 and x = {=3*d}.", "Perimeter = {=3*d} + {=4*d} + {=5*d} = {x} cm."],
        ["Pythagoras: x² + (x + {d})² = (x + {=2*d})².", "Umformen: x² − {=2*d}x − {=3*d*d} = 0, also (x − {=3*d})(x + {d}) = 0 und x = {=3*d}.", "Umfang = {=3*d} + {=4*d} + {=5*d} = {x} cm."]), { unit: "cm" }),
    // Kurgular: aritmetik artan kenarlar, köşegenli dikdörtgen, iki tekne, duvara dayalı merdiven, kare levhadan üçgen
    scenarios: [
      {},
      K({ ...UZ, s: "a", u: "b", q: "b - a", p: "c - a", x: "a * b", d1: "2 * (a + b)", d2: "a", d3: "a * c", d4: "a * b / 2" }, ["c <= 130"],
        T("Bir dikdörtgenin uzun kenarı kısa kenarından {q} cm, köşegeni ise kısa kenarından {p} cm uzundur (şekil). Dikdörtgenin alanı kaç cm²'dir?",
          "The longer side of a rectangle is {q} cm longer than the shorter side, and the diagonal is {p} cm longer than the shorter side (figure). What is the area, in cm²?",
          "Die längere Seite eines Rechtecks ist {q} cm länger als die kürzere, die Diagonale ist {p} cm länger als die kürzere Seite (Abbildung). Wie groß ist die Fläche in cm²?"),
        S(["Kısa kenar x: x² + (x + {q})² = (x + {p})².", "Denklemin uygun kökü x = {a} cm; uzun kenar {=a+q} cm.", "Alan = {a} · {b} = {x} cm²."],
          ["With short side x: x² + (x + {q})² = (x + {p})².", "The admissible root is x = {a} cm; the long side is {=a+q} cm.", "Area = {a} · {b} = {x} cm²."],
          ["Mit der kurzen Seite x: x² + (x + {q})² = (x + {p})².", "Die zulässige Lösung ist x = {a} cm; die lange Seite ist {=a+q} cm.", "Fläche = {a} · {b} = {x} cm²."]), { unit: "cm²" }),
      K({ ...UZ, p: "b - a", x: "b", d1: "a", d2: "c - p", d3: "a + b", d4: "a * b" }, ["c <= 130"],
        T("Aynı limandan aynı anda kalkan teknelerden A kuzeye, B doğuya doğru düz gidiyor. Bir süre sonra B, A'dan {p} km daha fazla yol almış ve aralarındaki uzaklık {c} km olmuştur (şekil). B teknesi kaç km yol almıştır?",
          "Two boats leave the same port at the same time, A sailing straight north and B straight east. After a while B has covered {p} km more than A and the boats are {c} km apart (figure). How many km has boat B covered?",
          "Zwei Boote verlassen zugleich denselben Hafen: A fährt geradeaus nach Norden, B nach Osten. Nach einiger Zeit ist B {p} km weiter gefahren als A, und die Boote sind {c} km voneinander entfernt (Abbildung). Wie viele km hat Boot B zurückgelegt?"),
        S(["A'nın yolu x km ise: x² + (x + {p})² = {c}².", "x² + {p}x − {=(c*c-p*p)/2} = 0 denkleminin pozitif kökü x = {a}.", "B'nin yolu x + {p} = {x} km."],
          ["If A has covered x km: x² + (x + {p})² = {c}².", "The positive root of x² + {p}x − {=(c*c-p*p)/2} = 0 is x = {a}.", "B has covered x + {p} = {x} km."],
          ["Hat A x km zurückgelegt: x² + (x + {p})² = {c}².", "Die positive Lösung von x² + {p}x − {=(c*c-p*p)/2} = 0 ist x = {a}.", "B hat x + {p} = {x} km zurückgelegt."]), { unit: "km" }),
      K({ i: { min: 1, max: 6 }, k: { min: 1, max: 6 }, a: "k * pick(i, 3, 5, 8, 7, 20, 9)", h: "k * pick(i, 4, 12, 15, 24, 21, 12)", c: "k * pick(i, 5, 13, 17, 25, 29, 15)", p: "h - a", q: "c - h", x: "c", d1: "h", d2: "a", d3: "c + q", d4: "p + q" }, ["c <= 100", "c >= 20"],
        T("Düşey bir duvara dayalı merdivenin boyu, ulaştığı yükseklikten {q} dm uzundur. Merdivenin alt ucunun duvara uzaklığı ise ulaştığı yükseklikten {p} dm kısadır (şekil). Merdivenin boyu kaç dm'dir?",
          "A ladder leaning against a vertical wall is {q} dm longer than the height it reaches. Its foot is {p} dm closer to the wall than that height (figure). How long is the ladder, in dm?",
          "Eine an eine senkrechte Wand gelehnte Leiter ist {q} dm länger als die erreichte Höhe. Ihr Fuß ist um {p} dm weniger von der Wand entfernt als diese Höhe (Abbildung). Wie lang ist die Leiter in dm?"),
        S(["Yükseklik x: (x − {p})² + x² = (x + {q})².", "Denklemin uygun kökü x = {h} dm.", "Merdiven boyu x + {q} = {x} dm."],
          ["With height x: (x − {p})² + x² = (x + {q})².", "The admissible root is x = {h} dm.", "Ladder length x + {q} = {x} dm."],
          ["Mit der Höhe x: (x − {p})² + x² = (x + {q})².", "Die zulässige Lösung ist x = {h} dm.", "Leiterlänge x + {q} = {x} dm."]), { unit: "dm" }),
      K({ ...UZ, p: "c - a", q: "c - b", x: "a * b / 2", d1: "c * c", d2: "a * b", d3: "a + b + c", d4: "c * a / 2" }, ["c <= 130"],
        T("Kenarı x cm olan kare bir levhadan, hipotenüsü karenin bir kenarı olan bir dik üçgen kesiliyor. Üçgenin dik kenarları x − {p} cm ve x − {q} cm'dir (şekil). Kesilen üçgenin alanı kaç cm²'dir?",
          "A right triangle whose hypotenuse is one side of a square sheet of side x cm is cut out of the sheet. Its legs are x − {p} cm and x − {q} cm (figure). What is the area of the triangle, in cm²?",
          "Aus einem quadratischen Blech mit der Seite x cm wird ein rechtwinkliges Dreieck ausgeschnitten, dessen Hypotenuse eine Quadratseite ist. Seine Katheten sind x − {p} cm und x − {q} cm lang (Abbildung). Wie groß ist die Dreiecksfläche in cm²?"),
        S(["Pisagor: (x − {p})² + (x − {q})² = x².", "x² − {=2*(p+q)}x + {=p*p+q*q} = 0 denkleminin uygun kökü x = {c}; dik kenarlar {a} ve {b} cm.", "Alan = {a} · {b} ÷ 2 = {x} cm²."],
          ["Pythagoras: (x − {p})² + (x − {q})² = x².", "The admissible root of x² − {=2*(p+q)}x + {=p*p+q*q} = 0 is x = {c}; the legs are {a} and {b} cm.", "Area = {a} · {b} ÷ 2 = {x} cm²."],
          ["Pythagoras: (x − {p})² + (x − {q})² = x².", "Die zulässige Lösung von x² − {=2*(p+q)}x + {=p*p+q*q} = 0 ist x = {c}; die Katheten sind {a} und {b} cm.", "Fläche = {a} · {b} ÷ 2 = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 9) Üçgende alan ve çember ----------
  add({
    id: "mat-10-ucgen-alan-cember", topic: "mat-geometri",
    ...K({ i: { min: 1, max: 8 }, k: { min: 1, max: 4 }, u: "k * pick(i, 3, 6, 6, 10, 12, 9, 21, 15)", y: "k * pick(i, 2, 4, 7, 2, 3, 8, 3, 14)", z: "k * pick(i, 1, 2, 8, 3, 5, 1, 4, 6)", r: "k * pick(i, 1, 2, 4, 2, 3, 2, 3, 6)", s: "u + y + z", x: "r * s", d1: "2 * r * s", d2: "s", d3: "2 * s", d4: "r * (y + z) / 2" }, [],
      T("Bir üçgenin iç teğet çemberinin yarıçapı {r} cm'dir. Köşelerden değme noktalarına olan uzaklıklar {u} cm, {y} cm ve {z} cm'dir (şekil). Üçgenin alanı kaç cm²'dir?",
        "The incircle of a triangle has radius {r} cm. The distances from the three vertices to the points of contact are {u} cm, {y} cm and {z} cm (figure). What is the area of the triangle, in cm²?",
        "Der Inkreis eines Dreiecks hat den Radius {r} cm. Die Abstände der drei Ecken zu den Berührpunkten sind {u} cm, {y} cm und {z} cm (Abbildung). Wie groß ist die Dreiecksfläche in cm²?"),
      S(["Bir köşeden çizilen iki teğet parçası eşittir; yarı çevre u = {u} + {y} + {z} = {s} cm.", "Alan = iç yarıçap · yarı çevre.", "Alan = {r} · {s} = {x} cm²."],
        ["The two tangent segments from a vertex are equal, so the semi-perimeter is {u} + {y} + {z} = {s} cm.", "Area = inradius · semi-perimeter.", "Area = {r} · {s} = {x} cm²."],
        ["Die beiden Tangentenabschnitte einer Ecke sind gleich lang; der halbe Umfang ist {u} + {y} + {z} = {s} cm.", "Fläche = Inkreisradius · halber Umfang.", "Fläche = {r} · {s} = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: teğet parçaları ile alan, dik üçgenin iç dairesi, çevrel çember yarıçapı, eşkenar üçgende iç nokta, açıortayın böldüğü alan
    scenarios: [
      {},
      K({ i: { min: 1, max: 12 }, k: { min: 1, max: 3 }, a: "k * pick(i, 3, 4, 5, 12, 8, 15, 7, 24, 20, 21, 9, 40)", b: "k * pick(i, 4, 3, 12, 5, 15, 8, 24, 7, 21, 20, 40, 9)", c: "k * pick(i, 5, 5, 13, 13, 17, 17, 25, 25, 29, 29, 41, 41)", r: "(a + b - c) / 2", x: "r * r", d1: "r", d2: "2 * r", d3: "4 * r * r", d4: "c / 2" }, ["c <= 90"],
        T("Bir dik üçgenin bir dik kenarı {a} cm, hipotenüsü {c} cm'dir (şekil). Üçgenin iç teğet çemberinin sınırladığı dairenin alanı kπ cm² ise k kaçtır?",
          "One leg of a right triangle is {a} cm and its hypotenuse is {c} cm (figure). If the disc bounded by the incircle has area kπ cm², what is k?",
          "Eine Kathete eines rechtwinkligen Dreiecks ist {a} cm, die Hypotenuse {c} cm lang (Abbildung). Die Inkreisscheibe hat die Fläche kπ cm². Wie groß ist k?"),
        S(["Diğer dik kenar √({c}² − {a}²) = {b} cm.", "Dik üçgende iç yarıçap r = ({a} + {b} − {c}) ÷ 2 = {r} cm.", "Daire alanı πr², yani k = {r}² = {x}."],
          ["The other leg is √({c}² − {a}²) = {b} cm.", "In a right triangle r = ({a} + {b} − {c}) ÷ 2 = {r} cm.", "The disc has area πr², so k = {r}² = {x}."],
          ["Die andere Kathete ist √({c}² − {a}²) = {b} cm.", "Im rechtwinkligen Dreieck ist r = ({a} + {b} − {c}) ÷ 2 = {r} cm.", "Die Kreisfläche ist πr², also k = {r}² = {x}."])),
      K({ i: { min: 1, max: 21 },
        a: "pick(i, 15, 20, 13, 30, 40, 52, 26, 78, 60, 45, 60, 39, 75, 80, 104, 51, 40, 120, 90, 100, 65)",
        b: "pick(i, 15, 20, 13, 30, 40, 60, 26, 120, 60, 45, 60, 39, 75, 80, 120, 75, 68, 120, 90, 100, 65)",
        h: "pick(i, 9, 16, 5, 18, 32, 48, 10, 72, 36, 27, 48, 15, 45, 64, 96, 45, 32, 96, 54, 80, 25)",
        c: "pick(i, 24, 24, 24, 48, 48, 56, 48, 126, 96, 72, 72, 72, 120, 96, 112, 84, 84, 144, 144, 120, 120)",
        x: "a * b / (2 * h)", d1: "c / 2", d2: "a * b / h", d3: "c * h / 2", d4: "(a + b + c) / 2" }, [],
        T("Kenarları a = {a} cm, b = {b} cm ve c = {c} cm olan üçgende c kenarına ait yükseklik h = {h} cm'dir (şekil). Üçgenin çevrel çemberinin yarıçapı kaç cm'dir?",
          "A triangle has sides a = {a} cm, b = {b} cm and c = {c} cm, and the height to side c is h = {h} cm (figure). What is the radius of its circumcircle, in cm?",
          "Ein Dreieck hat die Seiten a = {a} cm, b = {b} cm und c = {c} cm; die Höhe zur Seite c ist h = {h} cm (Abbildung). Wie groß ist sein Umkreisradius in cm?"),
        S(["Alan = c · h ÷ 2 = {c} · {h} ÷ 2 = {=c*h/2} cm².", "Alan = abc ÷ 4R olduğundan R = {a} · {b} · {c} ÷ (4 · {=c*h/2}).", "R = {x} cm."],
          ["Area = c · h ÷ 2 = {c} · {h} ÷ 2 = {=c*h/2} cm².", "Since area = abc ÷ 4R, R = {a} · {b} · {c} ÷ (4 · {=c*h/2}).", "R = {x} cm."],
          ["Fläche = c · h ÷ 2 = {c} · {h} ÷ 2 = {=c*h/2} cm².", "Aus Fläche = abc ÷ 4R folgt R = {a} · {b} · {c} ÷ (4 · {=c*h/2}).", "R = {x} cm."]), { unit: "cm" }),
      K({ p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, w: { min: 2, max: 7 }, t: "p + q + w", x: "t * t", d1: "2 * t", d2: "p * p + q * q + w * w", d3: "3 * t * t", d4: "4 * t * t" }, ["2 * p <= t + 3", "2 * q <= t + 3", "2 * w <= t + 3"],
        T("Bir eşkenar üçgenin içindeki bir noktanın üç kenara uzaklıkları {p}√3 cm, {q}√3 cm ve {w}√3 cm'dir (şekil). Üçgenin alanı k√3 cm² ise k kaçtır?",
          "A point inside an equilateral triangle is {p}√3 cm, {q}√3 cm and {w}√3 cm from the three sides (figure). If the area of the triangle is k√3 cm², what is k?",
          "Ein Punkt im Inneren eines gleichseitigen Dreiecks hat von den drei Seiten die Abstände {p}√3 cm, {q}√3 cm und {w}√3 cm (Abbildung). Die Dreiecksfläche ist k√3 cm². Wie groß ist k?"),
        S(["Noktayı köşelere birleştirince alanlar toplamından yükseklik = uzaklıklar toplamı = {t}√3 cm.", "Eşkenar üçgende h = a√3 ÷ 2, yani a = {=2*t} cm.", "Alan = a²√3 ÷ 4 = {x}√3, k = {x}."],
          ["Joining the point to the vertices and adding areas shows that the height equals the sum of the distances: {t}√3 cm.", "For an equilateral triangle h = a√3 ÷ 2, so a = {=2*t} cm.", "Area = a²√3 ÷ 4 = {x}√3, so k = {x}."],
          ["Verbindet man den Punkt mit den Ecken, so ist die Höhe die Summe der Abstände: {t}√3 cm.", "Im gleichseitigen Dreieck gilt h = a√3 ÷ 2, also a = {=2*t} cm.", "Fläche = a²√3 ÷ 4 = {x}√3, also k = {x}."])),
      K({ b: { min: 3, max: 30 }, c: { min: 4, max: 40 }, x: "b * c * c / (2 * (b + c))", d1: "b * b * c / (2 * (b + c))", d2: "b * c / 4", d3: "b * c / 2", d4: "b * c * c / (b + c)" }, ["c > b", "c <= 3 * b", "(5 * b * c * c) % (b + c) == 0", "(b * c) % 2 == 0"],
        T("A açısı dik olan ABC üçgeninde |AB| = {c} cm, |AC| = {b} cm'dir. A açısının açıortayı [BC] kenarını D noktasında kesiyor (şekil). ABD üçgeninin alanı kaç cm²'dir?",
          "Triangle ABC has a right angle at A, |AB| = {c} cm and |AC| = {b} cm. The bisector of angle A meets [BC] at D (figure). What is the area of triangle ABD, in cm²?",
          "Im Dreieck ABC mit rechtem Winkel bei A ist |AB| = {c} cm und |AC| = {b} cm. Die Winkelhalbierende bei A schneidet [BC] in D (Abbildung). Wie groß ist die Fläche des Dreiecks ABD in cm²?"),
        S(["ABC'nin alanı = {c} · {b} ÷ 2 = {=b*c/2} cm².", "Açıortay teoremi: |BD| ÷ |DC| = {c} ÷ {b}; yükseklikleri ortak olduğundan alanlar da bu oranda.", "Alan(ABD) = {=b*c/2} · {c} ÷ {=b+c} = {x} cm²."],
          ["Area of ABC = {c} · {b} ÷ 2 = {=b*c/2} cm².", "Bisector theorem: |BD| ÷ |DC| = {c} ÷ {b}; with a common height, the areas have the same ratio.", "Area(ABD) = {=b*c/2} · {c} ÷ {=b+c} = {x} cm²."],
          ["Fläche von ABC = {c} · {b} ÷ 2 = {=b*c/2} cm².", "Winkelhalbierendensatz: |BD| ÷ |DC| = {c} ÷ {b}; bei gemeinsamer Höhe stehen die Flächen im selben Verhältnis.", "Fläche(ABD) = {=b*c/2} · {c} ÷ {=b+c} = {x} cm²."]), { unit: "cm²" }),
    ],
  });
})();
