// MATEMATİK · 10. sınıf (şekilli): üçgenin yardımcı elemanları, alan–taban oranı, arazi ölçümü (açık uçlu) ve
// trigonometrik oran yargıları (#306). Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-ucgen-oran-ispat.js şekilleri koordinatla kurup ölçerek bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100000 * (${exprs[i]})) != round(100000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const U = (u, e) => ({ unit: u, ...(e || {}) });

  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const rad = (d) => (d * Math.PI) / 180;
  const ara = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  // PQ ile RS doğrularının kesişimi
  const kes = (P, Q, R, S) => {
    const u = [Q[0] - P[0], Q[1] - P[1]], w = [S[0] - R[0], S[1] - R[1]];
    const t = ((R[0] - P[0]) * w[1] - (R[1] - P[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]);
    return ara(P, Q, t);
  };
  const et = (f, p, s, o) => f.text(p[0], p[1], s, { size: 11, cls: "b", halo: true, ...(o || {}) });

  // ---------- 1) yardımcı elemanlar ----------
  const dikAciortayFig = (v, f) => {
    const b = Math.hypot(v.c, v.a), bd = (v.a * v.c) / (v.c + b);
    return f.geoSahne({
      noktalar: { A: [0, v.c], B: [0, 0], C: [v.a, 0], D: [bd, 0] }, w: 320, h: 206, pad: 32,
      dolgu: [{ p: ["A", "D", "C"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "D"]],
      etiket: [{ s: ["A", "B"], et: v.c + " cm" }], yazi: [{ p: [0.5 * v.a, -0.2 * Math.max(v.a, v.c)], et: "|BC| = " + v.a + " cm" }],
      acilar: [{ k: ["A", "B", "C"], dik: true }, { k: ["B", "A", "D"], r: 26 }, { k: ["D", "A", "C"], r: 32 }],
    });
  };
  const kenarortayFig = (v, f) => {
    const A = [v.b, 0], B = [0, v.a], D = [0, v.a / 2], E = [v.b / 2, 0], G = [v.b / 3, v.a / 3];
    return f.geoSahne({
      noktalar: { C: [0, 0], A, B, D, E, G }, w: 320, h: 214, pad: 30,
      dolgu: [{ p: ["C", "D", "G", "E"], cls: "liq" }], kenarlar: [["C", "A"], ["A", "B"], ["B", "C"], ["A", "D"], ["B", "E"]],
      yazi: [{ p: [0.82 * v.b, -0.22 * Math.max(v.a, v.b)], et: "|AC| = " + v.b + " cm" }, { p: [-0.32 * Math.max(v.a, v.b), 0.72 * v.a], et: "|BC| = " + v.a + " cm" }],
      acilar: [{ k: ["A", "C", "B"], dik: true }], konum: { G: [6, -10], E: [2, 13] },
    });
  };
  const disFig = (v, f) => {
    const cs = (v.c * v.c + v.a * v.a - v.b * v.b) / (2 * v.a * v.c), A = [v.c * cs, v.c * Math.sqrt(1 - cs * cs)];
    const Dx = (v.a * v.c) / (v.b + v.c), Ex = (v.a * v.c) / (v.c - v.b);
    return f.geoSahne({
      noktalar: { A, B: [0, 0], C: [v.a, 0], D: [Dx, 0], E: [Ex, 0], _K: ara([0, 0], A, 1.25) }, w: 320, h: 200, pad: 24,
      dolgu: [{ p: ["A", "B", "C"], cls: "liq3" }], kenarlar: [["B", "E"], ["A", "B"], ["A", "C"], ["A", "D"], ["A", "E"], { s: ["A", "_K"], kesik: true }],
      yazi: [{ p: [0.5 * v.a, -0.25 * Math.max(v.c, v.a)], et: "|BC| = " + v.a + " cm" }],
      etiket: [{ s: ["B", "A"], et: v.c + " cm" }],
      konum: { A: [2, -13], B: [-6, 12], C: [0, 13], D: [0, 13], E: [7, 12] },
    });
  };
  const yukseklikFig = (v, f) => {
    const Bd = v.A + v.u > 0 ? 90 + v.u - v.A : 0, Cd = 90 - v.u, c = Math.sin(rad(Cd)) / Math.sin(rad(v.A));
    const B = [0, 0], C = [1, 0], A = [c * Math.cos(rad(Bd)), c * Math.sin(rad(Bd))];
    const Hx = A[0], H = [Hx, (Hx * (1 - Hx)) / A[1] < 0 ? 0 : (Hx * (1 - Hx)) / A[1]];
    const E = kes(B, H, A, C), F = kes(C, H, A, B);
    return f.geoSahne({
      noktalar: { A, B, C, H, E, F }, w: 320, h: 222, pad: 30,
      dolgu: [{ p: ["A", "B", "C"], cls: "liq2" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["B", "E"], ["C", "F"], ["A", "H"]],
      acilar: [{ k: ["H", "B", "C"], et: v.u + "°", r: 30 }, { k: ["B", "A", "C"], et: v.A + "°", r: 15 }],
      konum: { H: [10, -14] },
    });
  };
  const oklidFig = (v, f) => {
    const p = v.p, k = (v.h * v.h) / v.p, a = p + k;
    return f.geoSahne({
      noktalar: { B: [0, 0], C: [a, 0], A: [p, v.h], H: [p, 0], M: [a / 2, 0] }, w: 320, h: 200, pad: 30,
      dolgu: [{ p: ["A", "H", "M"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "H"], ["A", "M"]],
      etiket: [{ s: ["B", "H"], et: v.p + " cm", uzak: 26 }], yazi: [{ p: [p, 0.45 * v.h], et: v.h + " cm" }],
      acilar: [{ k: ["B", "A", "C"], dik: true }, { k: ["A", "H", "C"], dik: true }], konum: { M: [0, 14] },
    });
  };

  // ---------- 2) alan oranı ----------
  const abc = (w, h, tepe) => ({ B: [0, 0], C: [w, 0], A: [tepe, h] });
  const oran1Fig = (v, f) => {
    const n = abc(10, 7.5, 3.6), D = ara(n.B, n.C, v.m / (v.m + v.n)), E = ara(n.A, D, v.p / (v.p + v.q));
    // E adı BED açısının içine yazılır
    const br = (P) => { const l = Math.hypot(P[0] - E[0], P[1] - E[1]); return [(P[0] - E[0]) / l, (P[1] - E[1]) / l]; };
    const ub = br(n.B), ud = br(D), lb = Math.hypot(ub[0] + ud[0], ub[1] + ud[1]), dik = [(ub[0] + ud[0]) / lb, (ub[1] + ud[1]) / lb];
    return f.geoSahne({
      noktalar: { ...n, D, E }, w: 320, h: 206, pad: 28,
      dolgu: [{ p: ["A", "B", "E"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["A", "D"], ["B", "E"]],
      konum: { E: [16 * dik[0], -16 * dik[1]] }, yazi: [{ p: [(n.A[0] + E[0]) / 3.4, (n.A[1] + E[1]) / 3.2], et: v.S0 + " cm²" }],
    });
  };
  const seritFig = (v, f) => {
    const n = abc(10, 8, 4), t = v.a + v.b + v.c, D = ara(n.A, n.B, v.a / t), E = ara(n.A, n.C, v.a / t), F = ara(n.A, n.B, (v.a + v.b) / t), G = ara(n.A, n.C, (v.a + v.b) / t);
    return f.geoSahne({
      noktalar: { ...n, D, E, F, G }, w: 320, h: 216, pad: 28,
      dolgu: [{ p: ["D", "E", "G", "F"], cls: "liq" }, { p: ["F", "G", "C", "B"], cls: "liq3" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["D", "E"], ["F", "G"]],
      yazi: [{ p: [(D[0] + E[0] + F[0] + G[0]) / 4, (D[1] + F[1]) / 2], et: v.Tm + " m²" }, { p: [(F[0] + G[0] + 10) / 4, F[1] / 2], et: "?" }],
      konum: { D: [-10, 0], E: [10, 0], F: [-10, 0], G: [10, 0] },
    });
  };
  const dikdortgenFig = (v, f) => {
    const A = [0, 0], B = [12, 0], C = [12, 8], D = [0, 8], E = ara(B, C, v.m / (v.m + v.n)), F = kes(A, E, B, D);
    return f.geoSahne({
      noktalar: { A, B, C, D, E, F }, w: 320, h: 210, pad: 28,
      dolgu: [{ p: ["C", "D", "F", "E"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "E"], ["B", "D"]],
      konum: { F: [-2, -13], E: [13, 0] },
    });
  };
  const izgaraFig = (v, f) => {
    const s = f.svg(320, 232), k = Math.min(236 / v.W, 180 / v.H), x0 = 160 - (k * v.W) / 2, y0 = 26 + (180 - k * v.H) / 2;
    const P = (x, y) => [x0 + k * x, y0 + k * (v.H - y)];
    const pts = [P(v.x1, 0), P(v.W, v.y2), P(v.x2, v.H), P(0, v.y1)];
    s.add(f.poly(pts, "liq"));
    for (let i = 0; i <= v.W; i++) s.add(f.line(P(i, 0)[0], P(i, 0)[1], P(i, v.H)[0], P(i, v.H)[1], "thin"));
    for (let j = 0; j <= v.H; j++) s.add(f.line(P(0, j)[0], P(0, j)[1], P(v.W, j)[0], P(v.W, j)[1], "thin"));
    pts.forEach((p, i) => { const q = pts[(i + 1) % 4]; s.add(f.line(p[0], p[1], q[0], q[1], "ln thick"), f.circle(p[0], p[1], 3, "dot")); });
    s.add(et(f, [pts[0][0], pts[0][1] + 14], "K"), et(f, [pts[1][0] + 11, pts[1][1]], "L"), et(f, [pts[2][0], pts[2][1] - 13], "M"), et(f, [pts[3][0] - 11, pts[3][1]], "N"));
    return s;
  };
  const icUcgenFig = (v, f) => {
    const n = abc(10, 8, 4), D = ara(n.A, n.B, 1 / (v.p + 1)), E = ara(n.B, n.C, 1 / (v.q + 1)), F = ara(n.C, n.A, 1 / (v.r + 1));
    return f.geoSahne({
      noktalar: { ...n, D, E, F }, w: 320, h: 222, pad: 30,
      dolgu: [{ p: ["D", "E", "F"], cls: "liq" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["D", "E"], ["E", "F"], ["F", "D"]],
      konum: { D: [-11, -2], E: [0, 13], F: [11, -3] },
    });
  };

  // ---------- 3) arazi ölçümü (açık uçlu) ----------
  const olcumPts = (v) => { const cs = v.cn / v.hip; return [[0, 0], [v.c, 0], [v.b * cs, v.b * Math.sqrt(1 - cs * cs)]]; };
  const olcumFig = (tur) => (v, f) => {
    const s = f.svg(320, 236), [a0, b0, c0] = tur === "vinc"
      ? (() => { const cs = v.cn / v.hip, sn = Math.sqrt(1 - cs * cs); return [[0, 0], [v.c * sn, v.c * cs], [0, v.b]]; })()
      : olcumPts(v);
    const pts = [a0, b0, c0], xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = Math.min(...xs), my = Math.min(...ys);
    const k = Math.min(210 / (Math.max(...xs) - mx), 148 / (Math.max(...ys) - my)), ox = 160 - (k * (Math.max(...xs) - mx)) / 2, oy = 44 + (148 - k * (Math.max(...ys) - my)) / 2;
    const P = (p) => [ox + k * (p[0] - mx), oy + k * (Math.max(...ys) - p[1])];
    const A = P(a0), B = P(b0), C = P(c0), g = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const m = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], aci = (Math.atan2(C[1] - B[1], C[0] - B[0]) * 180) / Math.PI;
    if (tur === "gol") {
      const boy = Math.hypot(C[0] - B[0], C[1] - B[1]) / 2 - 7, r = (aci * Math.PI) / 180, ux = [Math.cos(r), Math.sin(r)], n = [-ux[1], ux[0]], w = 17;
      const sg = n[0] * (A[0] - m[0]) + n[1] * (A[1] - m[1]) > 0 ? -1 : 1;
      s.add(f.path("M" + Array.from({ length: 25 }, (_, i) => { const t = (2 * Math.PI * i) / 24, u = boy * Math.cos(t), y = sg * w * (0.35 + Math.sin(t)); return [(m[0] + ux[0] * u + n[0] * y).toFixed(1), (m[1] + ux[1] * u + n[1] * y).toFixed(1)].join(","); }).join(" L") + " Z", "liq"));
    }
    if (tur === "tarla") s.add(f.poly([A, B, C], "liq2"));
    if (tur === "tepe") [B, C].forEach((p) => s.add(f.path(`M${p[0] - 22},${p[1] + 15} L${p[0]},${p[1]} L${p[0] + 22},${p[1] + 15} Z`, "obj")));
    if (tur === "vinc") { const yer = Math.max(A[1], B[1]) + 26; s.add(f.line(16, yer, 304, yer, "ln thick"), f.line(A[0], yer, C[0], C[1], "ln thick"), f.rect(A[0] - 14, yer - 10, 28, 10, "obj"), f.line(B[0], B[1], B[0], B[1] + 14, "ln"), f.rect(B[0] - 6, B[1] + 14, 12, 8, "liq3")); }
    s.add(f.line(A[0], A[1], B[0], B[1], "ln thick"), f.line(A[0], A[1], C[0], C[1], "ln thick"), f.line(B[0], B[1], C[0], C[1], tur === "teleferik" || tur === "tarla" || tur === "vinc" ? "ln" : "dash"));
    if (tur === "teleferik") { const q = ara(B, C, 0.62); s.add(f.line(q[0], q[1], q[0], q[1] + 9, "ln"), f.rect(q[0] - 8, q[1] + 9, 16, 11, "liq3"), ...[B, C].map((p) => f.rect(p[0] - 6, p[1] - 6, 12, 12, "obj"))); }
    if (tur === "tarla") [[A, B], [B, C], [C, A]].forEach(([p, q]) => [0.25, 0.75].forEach((t) => { const z = ara(p, q, t); s.add(f.circle(z[0], z[1], 2.5, "dot")); }));
    const a1 = Math.atan2(B[1] - A[1], B[0] - A[0]); let d = Math.atan2(C[1] - A[1], C[0] - A[0]) - a1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    s.add(f.polyline(Array.from({ length: 13 }, (_, i) => [A[0] + 17 * Math.cos(a1 + (d * i) / 12), A[1] + 17 * Math.sin(a1 + (d * i) / 12)]), "thin"), et(f, [A[0] + 29 * Math.cos(a1 + d / 2), A[1] + 29 * Math.sin(a1 + d / 2)], "α"));
    const kenar = (p, q, t) => {
      const mm = ara(p, q, 0.5), l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      let nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l;
      if (nx * (mm[0] - g[0]) + ny * (mm[1] - g[1]) < 0) { nx = -nx; ny = -ny; }
      return et(f, [mm[0] + 10 * nx, mm[1] + 14 * ny], t, { a: nx > 0.4 ? "start" : nx < -0.4 ? "end" : "middle" });
    };
    s.add(kenar(A, B, v.c + " m"), kenar(A, C, v.b + " m"));
    [["A", A], ["B", B], ["C", C]].forEach(([n, p]) => {
      const l = Math.hypot(p[0] - g[0], p[1] - g[1]), u = [(p[0] - g[0]) / l, (p[1] - g[1]) / l];
      const yer = tur === "vinc" && n === "A" ? [p[0] - 13, p[1] - 2] : [p[0] + 14 * u[0], p[1] + 14 * u[1]];
      s.add(f.circle(p[0], p[1], 3, "dot"), et(f, yer, n));
    });
    return s;
  };

  // ---------- 4) trigonometrik oran yargıları ----------
  const rampa = (s, f, x0, taban, w, h, ad, adX, adY) => {
    s.add(f.poly([[x0, taban], [x0 + w, taban], [x0 + w, taban - h]], "liq3"), f.line(x0, taban, x0 + w, taban, "ln"), f.line(x0 + w, taban, x0 + w, taban - h, "ln"), f.line(x0, taban, x0 + w, taban - h, "ln thick"));
    s.add(f.polyline([[x0 + w - 8, taban], [x0 + w - 8, taban - 8], [x0 + w, taban - 8]], "thin"));
    const t = Math.atan2(h, w);
    s.add(f.polyline(Array.from({ length: 9 }, (_, i) => [x0 + 20 * Math.cos((t * i) / 8), taban - 20 * Math.sin((t * i) / 8)]), "thin"), et(f, [x0 + 30 * Math.cos(t / 2), taban - 30 * Math.sin(t / 2) + 1], ad));
    s.add(et(f, [x0 + w / 2, taban + 14], String(adX)), et(f, [x0 + w + 6, taban - h / 2], String(adY), { a: "start" }));
  };
  const dikFig = (v, f) => f.geoSahne({
    noktalar: { C: [0, 0], A: [v.b, 0], B: [0, v.a] }, w: 320, h: 206, pad: 34, dolgu: [{ p: ["A", "B", "C"], cls: "liq" }], kenarlar: [["C", "A"], ["A", "B"], ["B", "C"]],
    etiket: [{ s: ["C", "A"], et: v.b + " cm" }, { s: ["B", "C"], et: v.a + " cm" }],
    acilar: [{ k: ["A", "C", "B"], dik: true }, { k: ["C", "A", "B"], et: "α", r: 22 }, { k: ["C", "B", "A"], et: "β", r: 22 }],
  });
  const ikiRampaFig = (v, f) => {
    const s = f.svg(320, 190), k = Math.min(108 / Math.max(v.q, v.s), 120 / Math.max(v.p, v.r));
    rampa(s, f, 14, 150, k * v.q, k * v.p, "α", v.q + " m", v.p + " m");
    rampa(s, f, 168, 150, k * v.s, k * v.r, "β", v.s + " m", v.r + " m");
    return s;
  };
  const tumlerFig = (v, f) => f.geoSahne({
    noktalar: { C: [0, 0], A: [v.q, 0], B: [0, v.p] }, w: 320, h: 206, pad: 34, dolgu: [{ p: ["A", "B", "C"], cls: "liq2" }], kenarlar: [["C", "A"], ["A", "B"], ["B", "C"]],
    etiket: [{ s: ["B", "C"], et: v.p * v.g + " cm" }, { s: ["A", "B"], et: v.h * v.g + " cm" }],
    acilar: [{ k: ["A", "C", "B"], dik: true }, { k: ["C", "A", "B"], et: "α", r: 22 }, { k: ["C", "B", "A"], et: "β", r: 22 }],
  });
  const cemberFig = (v, f) => {
    const s = f.svg(320, 232), O = [72, 194], R = 164, P = (d, r) => [O[0] + (r || R) * Math.cos(rad(d)), O[1] - (r || R) * Math.sin(rad(d))];
    s.add(f.arrow(O[0], O[1], O[0] + R + 24, O[1], "thin"), f.arrow(O[0], O[1], O[0], O[1] - R - 20, "thin"));
    s.add(f.polyline(Array.from({ length: 31 }, (_, i) => P(3 * i)), "ln"));
    [[v.m, "K"], [v.n, "L"]].forEach(([d, ad], i) => {
      const q = P(d), r = i ? 44 : 30;
      s.add(f.line(O[0], O[1], q[0], q[1], "ln thick"), f.line(q[0], q[1], q[0], O[1], "dash"), f.circle(q[0], q[1], 3.5, "dot"), et(f, P(d, R + 13), ad));
      s.add(f.polyline(Array.from({ length: 13 }, (_, j) => P((d * j) / 12, r)), "thin"), et(f, P(d / 2 + (i ? d / 6 : -2), r + 20), d + "°"));
    });
    s.add(et(f, [O[0] - 9, O[1] + 10], "O"), et(f, [O[0] + R, O[1] + 14], "1"), et(f, [O[0] - 10, O[1] - R], "1"));
    return s;
  };
  const izgaraUcgenFig = (v, f) => {
    const s = f.svg(320, 196), G = v.q + v.s + 3, H = Math.max(v.p, v.r) + 1, k = Math.min(296 / G, 150 / H), x0 = 160 - (k * G) / 2, taban = 168;
    const P = (x, y) => [x0 + k * x, taban - k * y];
    for (let i = 0; i <= G; i++) s.add(f.line(P(i, 0)[0], P(i, 0)[1], P(i, H)[0], P(i, H)[1], "thin"));
    for (let j = 0; j <= H; j++) s.add(f.line(P(0, j)[0], P(0, j)[1], P(G, j)[0], P(G, j)[1], "thin"));
    const uc = (x, w, h, ad) => {
      const A = P(x, 0), B = P(x + w, 0), C = P(x + w, h), t = Math.atan2(h, w);
      s.add(f.poly([A, B, C], "liq"), f.line(A[0], A[1], B[0], B[1], "ln thick"), f.line(B[0], B[1], C[0], C[1], "ln thick"), f.line(A[0], A[1], C[0], C[1], "ln thick"));
      s.add(f.polyline(Array.from({ length: 9 }, (_, i) => [A[0] + 17 * Math.cos((t * i) / 8), A[1] - 17 * Math.sin((t * i) / 8)]), "thin"), et(f, [A[0] - 7, A[1] - 7], ad, { a: "end" }));
    };
    uc(1, v.q, v.p, "α");
    uc(v.q + 2, v.s, v.r, "β");
    s.add(et(f, [160, 186], L(f, "kare kenarı: 1 birim", "square side: 1 unit", "Kästchenseite: 1 Einheit"), { cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-yardimci-eleman": [dikAciortayFig, kenarortayFig, disFig, yukseklikFig, oklidFig],
    "mat-10-alan-oran-iki-adim": [oran1Fig, seritFig, dikdortgenFig, izgaraFig, icUcgenFig],
    "yazili-mat-10-arazi-olcum": [olcumFig("gol"), olcumFig("tarla"), olcumFig("tepe"), olcumFig("vinc"), olcumFig("teleferik")],
    "mat-10-trig-yargi": [dikFig, ikiRampaFig, tumlerFig, cemberFig, izgaraUcgenFig],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  add({
    id: "mat-10-yardimci-eleman", topic: "mat-geometri", level: 3,
    ...K({ j: { min: 1, max: 8 }, g: { min: 1, max: 6 }, c: "g * pick(j, 3, 4, 5, 12, 8, 15, 7, 24)", a: "g * pick(j, 4, 3, 12, 5, 15, 8, 24, 7)", b: "g * pick(j, 5, 5, 13, 13, 17, 17, 25, 25)",
        x: "c * a * b / (b + c) / 2", d1: "c * a / 4", d2: "c * a * c / (b + c) / 2", d3: "c * a / 2", d4: "c * a * a / (a + c) / 2" }, ["c <= 48", "a <= 48"],
      T("B açısı dik olan ABC üçgeninde |AB| = {c} cm, |BC| = {a} cm'dir. A açısının açıortayı [BC] kenarını D noktasında kesiyor (şekil). ADC üçgeninin alanı kaç cm²'dir?",
        "Triangle ABC has a right angle at B, |AB| = {c} cm and |BC| = {a} cm. The bisector of angle A meets side [BC] at D (figure). What is the area of triangle ADC, in cm²?",
        "Im Dreieck ABC mit rechtem Winkel bei B gilt |AB| = {c} cm und |BC| = {a} cm. Die Winkelhalbierende von A schneidet die Seite [BC] in D (Abbildung). Wie groß ist die Fläche des Dreiecks ADC in cm²?"),
      T(["Pisagor: |AC| = √({c}² + {a}²) = {b} cm.", "Açıortay: |BD| : |DC| = |AB| : |AC| = {c} : {b}, |DC| = {a} · {b} ÷ {=b+c} = {=a*b/(b+c):k} cm.", "Alan = ½ · |DC| · |AB| = ½ · {=a*b/(b+c):k} · {c} = {=x:k} cm²."],
        ["Pythagoras: |AC| = √({c}² + {a}²) = {b} cm.", "Bisector: |BD| : |DC| = |AB| : |AC| = {c} : {b}, |DC| = {a} · {b} ÷ {=b+c} = {=a*b/(b+c):k} cm.", "Area = ½ · |DC| · |AB| = ½ · {=a*b/(b+c):k} · {c} = {=x:k} cm²."],
        ["Pythagoras: |AC| = √({c}² + {a}²) = {b} cm.", "Winkelhalbierende: |BD| : |DC| = |AB| : |AC| = {c} : {b}, |DC| = {a} · {b} ÷ {=b+c} = {=a*b/(b+c):k} cm.", "Fläche = ½ · |DC| · |AB| = ½ · {=a*b/(b+c):k} · {c} = {=x:k} cm²."]), U("cm²", { kesir: true })),
    // Kurgular: dik üçgende açıortay ve alan, iki kenarortayın ayırdığı dörtgen, iç ve dış açıortay ayakları, diklik merkezi, yükseklik ve kenarortay
    scenarios: [
      {},
      K({ a: { values: [6, 9, 12, 15, 18, 21, 24] }, b: { values: [8, 10, 12, 14, 16, 18, 20, 22, 24] }, x: "a * b / 6", d1: "a * b / 2", d2: "a * b / 4", d3: "a * b / 8", d4: "a * b / 12" }, ["a != b", "a <= 1.8 * b", "b <= 1.8 * a"],
        T("C açısı dik olan ABC üçgeninde |BC| = {a} cm ve |AC| = {b} cm'dir. [AD] ve [BE] kenarortayları G noktasında kesişiyor (şekil). CDGE dörtgeninin alanı kaç cm²'dir?",
          "Triangle ABC has a right angle at C, |BC| = {a} cm and |AC| = {b} cm. The medians [AD] and [BE] meet at G (figure). What is the area of quadrilateral CDGE, in cm²?",
          "Im Dreieck ABC mit rechtem Winkel bei C gilt |BC| = {a} cm und |AC| = {b} cm. Die Seitenhalbierenden [AD] und [BE] schneiden sich in G (Abbildung). Wie groß ist die Fläche des Vierecks CDGE in cm²?"),
        T(["A(ABC) = {a} · {b} ÷ 2 = {=a*b/2} cm².", "Üç kenarortay üçgeni alanları eşit altı parçaya ayırır; CDGE bunların ikisidir.", "A(CDGE) = {=a*b/2} ÷ 3 = {=x:k} cm²."],
          ["A(ABC) = {a} · {b} ÷ 2 = {=a*b/2} cm².", "The three medians cut the triangle into six equal areas; CDGE consists of two of them.", "A(CDGE) = {=a*b/2} ÷ 3 = {=x:k} cm²."],
          ["A(ABC) = {a} · {b} ÷ 2 = {=a*b/2} cm².", "Die drei Seitenhalbierenden teilen das Dreieck in sechs flächengleiche Teile; CDGE besteht aus zwei davon.", "A(CDGE) = {=a*b/2} ÷ 3 = {=x:k} cm²."]), U("cm²", { kesir: true })),
      K({ j: { min: 1, max: 3 }, g: { min: 1, max: 8 }, h: { min: 2, max: 9 }, pp: "pick(j, 2, 3, 3)", qq: "pick(j, 1, 2, 1)", a: "g * pick(j, 3, 5, 8)", c: "pp * h", b: "qq * h",
          x: "2 * a * pp * qq / (pp * pp - qq * qq)", d1: "a * qq / (pp - qq)", d2: "a * qq / (pp - qq) - a * qq / (pp + qq)", d3: "a * qq / (pp + qq)", d4: "a * pp / (pp - qq)" },
        ["a < 0.92 * (b + c)", "a > 1.2 * (c - b)"],
        T("ABC üçgeninde |AB| = {c} cm, |AC| = {b} cm ve |BC| = {a} cm'dir. A açısının iç açıortayı BC doğrusunu D noktasında, dış açıortayı E noktasında kesiyor (şekil). |DE| kaç cm'dir?",
          "In triangle ABC, |AB| = {c} cm, |AC| = {b} cm and |BC| = {a} cm. The interior bisector of angle A meets line BC at D and the exterior bisector meets it at E (figure). What is |DE|, in cm?",
          "Im Dreieck ABC gilt |AB| = {c} cm, |AC| = {b} cm und |BC| = {a} cm. Die innere Winkelhalbierende von A schneidet die Gerade BC in D, die äußere in E (Abbildung). Wie lang ist |DE| in cm?"),
        T(["İç açıortay: |DC| = {a} · {b} ÷ ({c} + {b}) = {=a*b/(b+c):k} cm.", "Dış açıortay: |EC| ÷ |EB| = {b} ÷ {c}, |EC| = {a} · {b} ÷ ({c} − {b}) = {=a*b/(c-b):k} cm.", "|DE| = |DC| + |CE| = {=x:k} cm."],
          ["Interior bisector: |DC| = {a} · {b} ÷ ({c} + {b}) = {=a*b/(b+c):k} cm.", "Exterior bisector: |EC| ÷ |EB| = {b} ÷ {c}, |EC| = {a} · {b} ÷ ({c} − {b}) = {=a*b/(c-b):k} cm.", "|DE| = |DC| + |CE| = {=x:k} cm."],
          ["Innere Winkelhalbierende: |DC| = {a} · {b} ÷ ({c} + {b}) = {=a*b/(b+c):k} cm.", "Äußere Winkelhalbierende: |EC| ÷ |EB| = {b} ÷ {c}, |EC| = {a} · {b} ÷ ({c} − {b}) = {=a*b/(c-b):k} cm.", "|DE| = |DC| + |CE| = {=x:k} cm."]), U("cm", { kesir: true })),
      K({ A: { min: 45, max: 70 }, u: { min: 16, max: 34 }, x: "90 + u - A", d1: "180 - A - u", d2: "90 - u", d3: "90 - A", d4: "180 - A" }, ["x >= 48", "x <= 80"],
        T("Dar açılı ABC üçgeninde yükseklikler H noktasında kesişiyor. m(BAC) = {A}° ve m(HBC) = {u}°'dir (şekil). ABC açısı kaç derecedir?",
          "The altitudes of the acute triangle ABC meet at H. Angle BAC = {A}° and angle HBC = {u}° (figure). What is angle ABC, in degrees?",
          "Im spitzwinkligen Dreieck ABC schneiden sich die Höhen in H. Winkel BAC = {A}° und Winkel HBC = {u}° (Abbildung). Wie groß ist der Winkel ABC in Grad?"),
        T(["BH doğrusu AC kenarına diktir: BEC dik üçgeninde m(ACB) = 90° − {u}° = {=90-u}°.", "m(ABC) = 180° − {A}° − {=90-u}° = {x}°."],
          ["Line BH is perpendicular to AC: in right triangle BEC angle ACB = 90° − {u}° = {=90-u}°.", "Angle ABC = 180° − {A}° − {=90-u}° = {x}°."],
          ["Die Gerade BH steht senkrecht auf AC: im rechtwinkligen Dreieck BEC ist ACB = 90° − {u}° = {=90-u}°.", "Winkel ABC = 180° − {A}° − {=90-u}° = {x}°."]), U("°")),
      K({ n: { min: 1, max: 8 }, t: { values: [1.5, 2, 2.5, 3] }, m: "2 * n", p: "m", h: "m * t", x: "h * (h * h / p - p) / 4", d1: "h * p / 2", d2: "h * h * h / p / 2", d3: "h * (p + h * h / p) / 4", d4: "h * (p + h * h / p) / 2" }, [],
        T("A açısı dik olan ABC üçgeninde [AH] hipotenüse ait yükseklik, [AM] hipotenüse ait kenarortaydır. |AH| = {h} cm ve |BH| = {p} cm'dir (şekil). AHM üçgeninin alanı kaç cm²'dir?",
          "Triangle ABC has a right angle at A; [AH] is the altitude and [AM] the median to the hypotenuse. |AH| = {h} cm and |BH| = {p} cm (figure). What is the area of triangle AHM, in cm²?",
          "Im Dreieck ABC mit rechtem Winkel bei A ist [AH] die Höhe und [AM] die Seitenhalbierende zur Hypotenuse. |AH| = {h} cm und |BH| = {p} cm (Abbildung). Wie groß ist die Fläche des Dreiecks AHM in cm²?"),
        T(["Öklid: |AH|² = |BH| · |HC|, |HC| = {h}² ÷ {p} = {=h*h/p} cm.", "|BM| = |BC| ÷ 2 = {=(p+h*h/p)/2:k} cm, |HM| = |BM| − |BH| = {=(h*h/p-p)/2:k} cm.", "Alan = ½ · |HM| · |AH| = {=x:k} cm²."],
          ["Euclid: |AH|² = |BH| · |HC|, |HC| = {h}² ÷ {p} = {=h*h/p} cm.", "|BM| = |BC| ÷ 2 = {=(p+h*h/p)/2:k} cm, |HM| = |BM| − |BH| = {=(h*h/p-p)/2:k} cm.", "Area = ½ · |HM| · |AH| = {=x:k} cm²."],
          ["Höhensatz: |AH|² = |BH| · |HC|, |HC| = {h}² ÷ {p} = {=h*h/p} cm.", "|BM| = |BC| ÷ 2 = {=(p+h*h/p)/2:k} cm, |HM| = |BM| − |BH| = {=(h*h/p-p)/2:k} cm.", "Fläche = ½ · |HM| · |AH| = {=x:k} cm²."]), U("cm²", { kesir: true })),
    ],
  });

  add({
    id: "mat-10-alan-oran-iki-adim", topic: "mat-geometri", level: 3,
    ...K({ m: { min: 1, max: 3 }, n: { min: 1, max: 3 }, p: { min: 1, max: 3 }, q: { min: 1, max: 3 }, t: { min: 2, max: 6 }, S0: "m * p * t",
        x: "(m + n) * (p + q) * t", d1: "S0 * (m + n) / m", d2: "S0 * (p + q) / p", d3: "S0 * (m + n) * (p + q) / (n * p)", d4: "S0 * (m + n) * (p + q) / (m * q)" }, ["m != n || p != q", "S0 >= 4", "p <= 2 * q", "q <= 2 * p", "n <= 2 * m"],
      T("Şekildeki ABC üçgeninde D, [BC] üzerinde; E, [AD] üzerindedir ve |BD| : |DC| = {m} : {n}, |AE| : |ED| = {p} : {q} olarak veriliyor. ABE üçgeninin alanı {S0} cm² olduğuna göre ABC üçgeninin alanı kaç cm²'dir?",
        "In triangle ABC (figure), D is on [BC] with |BD| : |DC| = {m} : {n}, and E is on [AD] with |AE| : |ED| = {p} : {q}. The area of triangle ABE is {S0} cm². What is the area of triangle ABC, in cm²?",
        "Im Dreieck ABC (Abbildung) liegt D auf [BC] mit |BD| : |DC| = {m} : {n} und E auf [AD] mit |AE| : |ED| = {p} : {q}. Die Fläche des Dreiecks ABE beträgt {S0} cm². Wie groß ist die Fläche des Dreiecks ABC in cm²?"),
      T(["ABE ile ABD üçgenlerinin yüksekliği aynıdır: A(ABD) = {S0} · {=p+q} ÷ {p} = {=S0*(p+q)/p:k} cm².", "ABD ile ABC üçgenlerinin yüksekliği aynıdır: A(ABC) = A(ABD) · {=m+n} ÷ {m}.", "A(ABC) = {x} cm²."],
        ["Triangles ABE and ABD share a height: A(ABD) = {S0} · {=p+q} ÷ {p} = {=S0*(p+q)/p:k} cm².", "Triangles ABD and ABC share a height: A(ABC) = A(ABD) · {=m+n} ÷ {m}.", "A(ABC) = {x} cm²."],
        ["Die Dreiecke ABE und ABD haben dieselbe Höhe: A(ABD) = {S0} · {=p+q} ÷ {p} = {=S0*(p+q)/p:k} cm².", "Die Dreiecke ABD und ABC haben dieselbe Höhe: A(ABC) = A(ABD) · {=m+n} ÷ {m}.", "A(ABC) = {x} cm²."]), U("cm²", { kesir: true })),
    // Kurgular: kenarortay olmayan bölmeden geriye, paralellerle şeritler, dikdörtgende köşegen kesişimi, ızgarada dörtgen, üç kenardan bölünmüş iç üçgen
    scenarios: [
      {},
      K({ a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, c: { min: 1, max: 4 }, t: { min: 1, max: 5 }, Tm: "b * (2 * a + b) * t",
          x: "c * (2 * a + 2 * b + c) * t", d1: "Tm * c / b", d2: "Tm * c * c / (b * b)", d3: "(a + b + c) * (a + b + c) * t", d4: "(a + b) * (a + b) * t" }, ["Tm >= 8"],
        T("ABC üçgeni biçimindeki bir bahçe, [BC] kenarına paralel DE ve FG yollarıyla üçe ayrılmıştır. [AB] üzerinde |AD| : |DF| : |FB| = {a} : {b} : {c} olup ortadaki DFGE bölgesinin alanı {Tm} m²'dir (şekil). Alttaki FBCG bölgesinin alanı kaç m²'dir?",
          "A garden shaped like triangle ABC is split into three parts by paths DE and FG parallel to [BC]. On [AB], |AD| : |DF| : |FB| = {a} : {b} : {c}, and the middle region DFGE has area {Tm} m² (figure). What is the area of the bottom region FBCG, in m²?",
          "Ein Garten in Form des Dreiecks ABC wird durch die zu [BC] parallelen Wege DE und FG in drei Teile geteilt. Auf [AB] gilt |AD| : |DF| : |FB| = {a} : {b} : {c}; der mittlere Bereich DFGE hat {Tm} m² (Abbildung). Wie groß ist der untere Bereich FBCG in m²?"),
        T(["ADE, AFG ve ABC benzerdir; alanları kenarların karesiyle orantılıdır: {=a*a}k, {=(a+b)*(a+b)}k, {=(a+b+c)*(a+b+c)}k.", "DFGE = {=(a+b)*(a+b)-a*a}k = {Tm}, k = {t}.", "FBCG = {=(a+b+c)*(a+b+c)-(a+b)*(a+b)} · {t} = {x} m²."],
          ["ADE, AFG and ABC are similar; their areas are proportional to the squares: {=a*a}k, {=(a+b)*(a+b)}k, {=(a+b+c)*(a+b+c)}k.", "DFGE = {=(a+b)*(a+b)-a*a}k = {Tm}, k = {t}.", "FBCG = {=(a+b+c)*(a+b+c)-(a+b)*(a+b)} · {t} = {x} m²."],
          ["ADE, AFG und ABC sind ähnlich; die Flächen verhalten sich wie die Quadrate: {=a*a}k, {=(a+b)*(a+b)}k, {=(a+b+c)*(a+b+c)}k.", "DFGE = {=(a+b)*(a+b)-a*a}k = {Tm}, k = {t}.", "FBCG = {=(a+b+c)*(a+b+c)-(a+b)*(a+b)} · {t} = {x} m²."]), U("m²", { kesir: true })),
      K({ j: { min: 1, max: 6 }, t: { min: 1, max: 6 }, m: "pick(j, 1, 1, 2, 1, 3, 2)", n: "pick(j, 1, 2, 1, 3, 1, 3)", S: "2 * (m + n) * (2 * m + n) * t",
          x: "((m + n) * (2 * m + n) - m * m) * t", d1: "m * m * t", d2: "S / 2 - S * m * m / (2 * (m + n) * (m + n))", d3: "S / 2", d4: "S - x" }, [],
        T("Alanı {S} cm² olan ABCD dikdörtgeninde E noktası [BC] üzerindedir ve |BE| : |EC| = {m} : {n} olarak veriliyor. [AE] ile [BD] köşegeni F noktasında kesişiyor (şekil). CDFE dörtgeninin alanı kaç cm²'dir?",
          "In rectangle ABCD with area {S} cm², point E is on [BC] with |BE| : |EC| = {m} : {n}. [AE] meets the diagonal [BD] at F (figure). What is the area of quadrilateral CDFE, in cm²?",
          "Im Rechteck ABCD mit {S} cm² Fläche liegt E auf [BC] mit |BE| : |EC| = {m} : {n}. [AE] schneidet die Diagonale [BD] in F (Abbildung). Wie groß ist die Fläche des Vierecks CDFE in cm²?"),
        T(["BEF ~ DAF: |BF| : |FD| = |BE| : |AD| = {m} : {=m+n}, yani |BF| : |BD| = {m} : {=2*m+n}.", "A(BEF) = A(BCD) · ({m} ÷ {=2*m+n}) · ({m} ÷ {=m+n}) = {=m*m*t} cm².", "A(CDFE) = {=S/2} − {=m*m*t} = {x} cm²."],
          ["BEF ~ DAF: |BF| : |FD| = |BE| : |AD| = {m} : {=m+n}, so |BF| : |BD| = {m} : {=2*m+n}.", "A(BEF) = A(BCD) · ({m} ÷ {=2*m+n}) · ({m} ÷ {=m+n}) = {=m*m*t} cm².", "A(CDFE) = {=S/2} − {=m*m*t} = {x} cm²."],
          ["BEF ~ DAF: |BF| : |FD| = |BE| : |AD| = {m} : {=m+n}, also |BF| : |BD| = {m} : {=2*m+n}.", "A(BEF) = A(BCD) · ({m} ÷ {=2*m+n}) · ({m} ÷ {=m+n}) = {=m*m*t} cm².", "A(CDFE) = {=S/2} − {=m*m*t} = {x} cm²."]), U("cm²", { kesir: true })),
      K({ W: { min: 6, max: 8 }, H: { min: 5, max: 6 }, x1: { min: 2, max: 6 }, x2: { min: 2, max: 6 }, y1: { min: 2, max: 4 }, y2: { min: 2, max: 4 },
          u: "(x1 * y1 + (W - x1) * y2 + (W - x2) * (H - y2) + x2 * (H - y1)) / 2", x: "W * H - u", d1: "W * H - 2 * u", d2: "u", d3: "W * H / 2", d4: "x + x1 * y1 / 2" },
        ["x1 <= W - 2", "x2 <= W - 2", "y1 <= H - 2", "y2 <= H - 2", "x1 != x2", "W * H - 2 * u > 0"],
        T("Kenarı 1 birim olan karelerden oluşan şekildeki ızgarada, köşeleri ızgara noktalarında olan KLMN dörtgeni taranmıştır. Taralı bölgenin alanı kaç birimkaredir?",
          "On the grid of unit squares shown, the quadrilateral KLMN with vertices on grid points is shaded. What is the shaded area, in square units?",
          "Im abgebildeten Gitter aus Einheitsquadraten ist das Viereck KLMN mit Ecken auf Gitterpunkten gefärbt. Wie groß ist die gefärbte Fläche in Quadrateinheiten?"),
        T(["Izgaranın alanı {W} · {H} = {=W*H} birimkaredir.", "Köşelerde kalan dört dik üçgenin alanları toplamı {=u:k} birimkaredir.", "Taralı alan = {=W*H} − {=u:k} = {=x:k}."],
          ["The grid has area {W} · {H} = {=W*H} square units.", "The four right triangles at the corners have a total area of {=u:k}.", "Shaded area = {=W*H} − {=u:k} = {=x:k}."],
          ["Das Gitter hat {W} · {H} = {=W*H} Quadrateinheiten.", "Die vier rechtwinkligen Dreiecke in den Ecken haben zusammen {=u:k}.", "Gefärbte Fläche = {=W*H} − {=u:k} = {=x:k}."]), U("", { kesir: true })),
      K({ p: { min: 1, max: 3 }, q: { min: 1, max: 3 }, r: { min: 1, max: 3 }, t: { min: 1, max: 4 }, S: "(p + 1) * (q + 1) * (r + 1) * t",
          kA: "r * (q + 1) * t", kB: "p * (r + 1) * t", kC: "q * (p + 1) * t", x: "S - kA - kB - kC", d1: "kA + kB + kC", d2: "S - kA - kB", d3: "S / 4", d4: "t" },
        ["p != q || q != r", "S >= 24", "S <= 144"],
        T("Alanı {S} cm² olan ABC üçgeninde D, E, F noktaları sırasıyla [AB], [BC], [CA] üzerindedir. |AD| : |DB| = 1 : {p}, |BE| : |EC| = 1 : {q} ve |CF| : |FA| = 1 : {r} olarak veriliyor (şekil). DEF üçgeninin alanı kaç cm²'dir?",
          "In triangle ABC with area {S} cm², points D, E, F are on [AB], [BC], [CA]. |AD| : |DB| = 1 : {p}, |BE| : |EC| = 1 : {q} and |CF| : |FA| = 1 : {r} (figure). What is the area of triangle DEF, in cm²?",
          "Im Dreieck ABC mit {S} cm² Fläche liegen D, E, F auf [AB], [BC], [CA]. |AD| : |DB| = 1 : {p}, |BE| : |EC| = 1 : {q} und |CF| : |FA| = 1 : {r} (Abbildung). Wie groß ist die Fläche des Dreiecks DEF in cm²?"),
        T(["A(ADF) = {S} · (1 ÷ {=p+1}) · ({r} ÷ {=r+1}) = {kA}.", "A(BED) = {S} · (1 ÷ {=q+1}) · ({p} ÷ {=p+1}) = {kB}; A(CFE) = {S} · (1 ÷ {=r+1}) · ({q} ÷ {=q+1}) = {kC}.", "A(DEF) = {S} − {kA} − {kB} − {kC} = {x} cm²."],
          ["A(ADF) = {S} · (1 ÷ {=p+1}) · ({r} ÷ {=r+1}) = {kA}.", "A(BED) = {S} · (1 ÷ {=q+1}) · ({p} ÷ {=p+1}) = {kB}; A(CFE) = {S} · (1 ÷ {=r+1}) · ({q} ÷ {=q+1}) = {kC}.", "A(DEF) = {S} − {kA} − {kB} − {kC} = {x} cm²."],
          ["A(ADF) = {S} · (1 ÷ {=p+1}) · ({r} ÷ {=r+1}) = {kA}.", "A(BED) = {S} · (1 ÷ {=q+1}) · ({p} ÷ {=p+1}) = {kB}; A(CFE) = {S} · (1 ÷ {=r+1}) · ({q} ÷ {=q+1}) = {kC}.", "A(DEF) = {S} − {kA} − {kB} − {kC} = {x} cm²."]), U("cm²", { kesir: true })),
    ],
  });

  // ---------- arazi ölçümü (açık uçlu) ----------
  // tamsayı kenarlı, cos α'sı kesirli üçgenler: |AC| = b, |AB| = c, |BC| = a
  const olcum = (js, g) => ({ j: { values: js }, g, b: "g * pick(j, 5, 11, 12, 6, 7, 9, 10, 14, 15, 12, 13, 10, 11, 17, 13)", c: "g * pick(j, 8, 20, 25, 5, 15, 10, 21, 15, 26, 13, 24, 13, 13, 26, 14)",
    a: "g * pick(j, 5, 13, 17, 5, 20, 17, 17, 13, 37, 5, 13, 13, 20, 25, 15)", pay: "pick(j, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 12, 12, 12, 12)", hip: "pick(j, 5, 5, 5, 5, 5, 5, 5, 5, 5, 13, 13, 13, 13, 13, 13)",
    cn: "pick(j, 4, 4, 4, 3, -3, -3, 3, 3, -3, 12, 12, 5, -5, 5, 5)", S: "b * c * pay / hip / 2" });
  const PARTS = [
    { kind: "number", points: 3, unit: "m", answer: "a",
      text: T("|BC| uzunluğu kaç metredir?", "What is |BC|, in metres?", "Wie lang ist |BC| in Metern?"),
      partial: [{ points: 1, text: T("|BC|² = {b}² + {c}² − 2 · {b} · {c} · cos α bağıntısını doğru yazar.", "Writes |BC|² = {b}² + {c}² − 2 · {b} · {c} · cos α correctly.", "Schreibt |BC|² = {b}² + {c}² − 2 · {b} · {c} · cos α richtig auf.") }],
      solution: T("|BC|² = {b}² + {c}² − 2 · {b} · {c} · ({=cn/hip:k}) = {=a*a}, |BC| = {a} m.", "|BC|² = {b}² + {c}² − 2 · {b} · {c} · ({=cn/hip:k}) = {=a*a}, |BC| = {a} m.", "|BC|² = {b}² + {c}² − 2 · {b} · {c} · ({=cn/hip:k}) = {=a*a}, |BC| = {a} m.") },
    { kind: "number", points: 2, unit: "m²", answer: "S",
      text: T("ABC üçgeninin alanı kaç m²'dir?", "What is the area of triangle ABC, in m²?", "Wie groß ist die Fläche des Dreiecks ABC in m²?"),
      solution: T("sin α = √(1 − cos² α) = {=pay/hip:k}; alan = ½ · {b} · {c} · {=pay/hip:k} = {S} m².", "sin α = √(1 − cos² α) = {=pay/hip:k}; area = ½ · {b} · {c} · {=pay/hip:k} = {S} m².", "sin α = √(1 − cos² α) = {=pay/hip:k}; Fläche = ½ · {b} · {c} · {=pay/hip:k} = {S} m².") },
    { kind: "number", points: 2, kesir: true, answer: "b * pay / hip / a",
      text: T("B köşesindeki açı için sin B kaçtır? (Kesir olarak yazabilirsiniz.)", "What is sin B for the angle at B? (You may give a fraction.)", "Wie groß ist sin B für den Winkel bei B? (Ein Bruch ist erlaubt.)"),
      solution: T("Sinüs teoremi: sin B = {b} · sin α ÷ {a} = {=b*pay/hip/a:k}.", "Sine rule: sin B = {b} · sin α ÷ {a} = {=b*pay/hip/a:k}.", "Sinussatz: sin B = {b} · sin α ÷ {a} = {=b*pay/hip/a:k}.") },
    { kind: "number", points: 2, unit: "m", kesir: true, answer: "2 * S / a",
      text: T("A noktasının BC doğrusuna uzaklığı kaç metredir? (Kesir olarak yazabilirsiniz.)", "How far is point A from line BC, in metres? (You may give a fraction.)", "Wie weit ist der Punkt A von der Geraden BC entfernt, in Metern? (Ein Bruch ist erlaubt.)"),
      solution: T("Alan = ½ · |BC| · h: h = 2 · {S} ÷ {a} = {=2*S/a:k} m.", "Area = ½ · |BC| · h: h = 2 · {S} ÷ {a} = {=2*S/a:k} m.", "Fläche = ½ · |BC| · h: h = 2 · {S} ÷ {a} = {=2*S/a:k} m.") },
    { kind: "text", points: 3,
      text: T("Ölçümü yapan kişi α açısının yalnız sinüsünü not etseydi |BC| ve alan tek bir değer olarak bulunabilir miydi? Açıklayınız.", "If the surveyor had noted only the sine of α, could |BC| and the area each be found as a single value? Explain.", "Hätte man nur den Sinus von α notiert, ließen sich |BC| und die Fläche dann eindeutig bestimmen? Erkläre."),
      model: T("sin α = sin(180° − α) olduğundan açı α da 180° − α da olabilir. Alan ½ · |AB| · |AC| · sin α olduğu için iki durumda da aynıdır, yani alan tek değerlidir. |BC| ise kosinüs teoremiyle bulunur ve cos(180° − α) = −cos α olduğundan iki durumda farklı iki uzunluk çıkar. Bu yüzden |BC| için açının dar mı geniş mi olduğu (ya da kosinüsü) bilinmelidir.", "Since sin α = sin(180° − α), the angle may be α or 180° − α. The area ½ · |AB| · |AC| · sin α is the same in both cases, so it is unique. |BC| comes from the cosine rule, and because cos(180° − α) = −cos α the two cases give two different lengths. So for |BC| we must know whether the angle is acute or obtuse (or its cosine).", "Wegen sin α = sin(180° − α) kann der Winkel α oder 180° − α sein. Die Fläche ½ · |AB| · |AC| · sin α ist in beiden Fällen gleich, also eindeutig. |BC| folgt aus dem Kosinussatz, und wegen cos(180° − α) = −cos α ergeben sich zwei verschiedene Längen. Für |BC| muss man also wissen, ob der Winkel spitz oder stumpf ist (oder seinen Kosinus kennen)."),
      rubric: [
        { points: 1, text: T("sin α = sin(180° − α) olduğunu, açının tek belirlenmediğini belirtir.", "States that sin α = sin(180° − α), so the angle is not determined.", "Gibt an, dass sin α = sin(180° − α) gilt, der Winkel also nicht eindeutig ist.") },
        { points: 1, text: T("Alanın iki durumda da aynı olduğunu gerekçesiyle söyler.", "States with a reason that the area is the same in both cases.", "Begründet, dass die Fläche in beiden Fällen gleich ist.") },
        { points: 1, text: T("cos α işaret değiştirdiği için |BC| uzunluğunun iki farklı değer alacağını açıklar.", "Explains that |BC| takes two different values because cos α changes sign.", "Erklärt, dass |BC| zwei Werte annimmt, weil cos α das Vorzeichen wechselt.") },
      ] },
  ];
  const SOR = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const metin = (tr, en, de) => T(tr + " |AC| = {b} m, |AB| = {c} m ve m(BAC) = α olup cos α = {=cn/hip:k} olarak ölçülmüştür (şekil). " + SOR[0],
    en + " |AC| = {b} m, |AB| = {c} m and angle BAC = α with cos α = {=cn/hip:k} (figure). " + SOR[1],
    de + " |AC| = {b} m, |AB| = {c} m und Winkel BAC = α mit cos α = {=cn/hip:k} (Abbildung). " + SOR[2]);
  const hepsi = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  add({
    id: "yazili-mat-10-arazi-olcum", type: "yazili", topic: "mat-trigonometri", level: 3,
    skills: ["model", "hesap", "gerekce"],
    vars: olcum(hepsi, { min: 8, max: 15 }),
    where: ["a >= 100", "a <= 500", "b <= 400", "c <= 400"],
    text: metin("Bir gölün iki ucundaki B ve C iskeleleri arasındaki uzaklık doğrudan ölçülemiyor. Harita mühendisi kıyıdaki A noktasından iskelelere olan uzaklıkları ve aradaki açıyı ölçüyor.",
      "The distance between the piers B and C at the two ends of a lake cannot be measured directly. From a point A on the shore a surveyor measures the distances to the piers and the angle between them.",
      "Der Abstand der Stege B und C an den beiden Enden eines Sees lässt sich nicht direkt messen. Von einem Uferpunkt A aus misst eine Vermesserin die Abstände zu den Stegen und den Winkel dazwischen."),
    parts: PARTS,
    // Kurgular: göl genişliği, üçgen tarla, iki tepe arası, vinç kolu ve halat, teleferik hattı
    scenarios: [
      {},
      { vars: olcum(hepsi, { min: 3, max: 8 }), where: ["a >= 40", "c <= 200", "b <= 200"],
        text: metin("Köşeleri A, B ve C olan üçgen biçimli bir tarlanın çevresine kazık çakılmıştır. Çiftçi A köşesindeki iki kenarı ve aradaki açıyı ölçüyor.",
          "Posts are set around a triangular field with corners A, B and C. The farmer measures the two sides at corner A and the angle between them.",
          "Um ein dreieckiges Feld mit den Ecken A, B und C sind Pfähle gesetzt. Der Landwirt misst die beiden Seiten an der Ecke A und den Winkel dazwischen.") },
      { vars: olcum(hepsi, { min: 20, max: 40 }), where: ["a >= 200", "c <= 1200", "b <= 1000"],
        text: metin("B ve C iki komşu tepenin zirveleri, A ise ovadaki bir gözlem noktasıdır; üç nokta yaklaşık olarak aynı yatay düzlemde kabul edilecektir. Ölçüm ekibi A noktasından zirvelere olan uzaklıkları ve aradaki açıyı belirliyor.",
          "B and C are the tops of two neighbouring hills and A is an observation point; treat the three points as lying in one horizontal plane. From A a team determines the distances to the tops and the angle between them.",
          "B und C sind die Gipfel zweier benachbarter Hügel, A ist ein Beobachtungspunkt; die drei Punkte sollen in einer waagerechten Ebene liegen. Von A aus bestimmt ein Messtrupp die Abstände zu den Gipfeln und den Winkel dazwischen.") },
      { vars: olcum(hepsi, { min: 1, max: 3 }), where: ["a >= 10", "c <= 45", "b <= 40", "c >= 10", "b >= 8"],
        text: metin("Bir vinçte A, kolun dikey direğe bağlandığı nokta; C direğin tepesi, B ise kolun ucudur. Kolun ucu direğin tepesine düz bir halatla bağlıdır.",
          "On a crane, A is where the jib joins the vertical mast, C is the top of the mast and B is the tip of the jib. A straight cable joins the tip of the jib to the top of the mast.",
          "Bei einem Kran ist A die Stelle, an der der Ausleger am senkrechten Mast ansetzt, C die Mastspitze und B das Ende des Auslegers. Ein gerades Seil verbindet das Auslegerende mit der Mastspitze.") },
      { vars: olcum(hepsi, { min: 12, max: 24 }), where: ["a >= 150", "a <= 700", "c <= 700", "b <= 600"],
        text: metin("B ve C bir teleferiğin iki istasyonu, A ise istasyonları gören bir seyir terasıdır; üç nokta yaklaşık olarak aynı yatay düzlemde kabul edilecektir. Halatın düz olduğu varsayılıyor.",
          "B and C are the two stations of a cable car and A is a viewing deck; treat the three points as lying in one horizontal plane. The cable is assumed to be straight.",
          "B und C sind die beiden Stationen einer Seilbahn, A ist eine Aussichtsterrasse; die drei Punkte sollen in einer waagerechten Ebene liegen. Das Seil wird als gerade angenommen.") },
    ],
  });

  // ---------- trigonometrik oran yargıları ----------
  const C = { c1: { values: [1, 2] }, c2: { values: [1, 2] }, c3: { values: [1, 2] } };
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (c, p, q) => `{if:${c} == 1|${p}|${q}}`;
  const yargi = (vars, where, text, statements, steps) => ({ vars: { ...vars, ...C }, where, text, statements, steps });
  const AD = (tr, en, de) => ({ tr, en, de });
  add({
    id: "mat-10-trig-yargi", type: "statements", topic: "mat-trigonometri", level: 2,
    ...yargi({ a: { min: 3, max: 15 }, b: { min: 3, max: 15 } }, ["a != b", "a <= 2.5 * b", "b <= 2.5 * a", "3 * b * b != a * a"],
      T("Şekildeki C açısı dik olan ABC üçgeninde |BC| = {a} cm, |AC| = {b} cm; A açısı α, B açısı β'dır.",
        "In triangle ABC with a right angle at C (figure), |BC| = {a} cm, |AC| = {b} cm; angle A is α and angle B is β.",
        "Im Dreieck ABC mit rechtem Winkel bei C (Abbildung) gilt |BC| = {a} cm, |AC| = {b} cm; der Winkel bei A ist α, bei B β."),
      [B(`sin α değeri sin β değerinden ${sb("c1", "büyüktür", "küçüktür")}.`, `sin α is ${sb("c1", "greater", "smaller")} than sin β.`, `sin α ist ${sb("c1", "größer", "kleiner")} als sin β.`, "(c1 == 1 && a > b) || (c1 == 2 && a < b)"),
        B(`cos α değeri 1/2 sayısından ${sb("c2", "büyüktür", "küçüktür")}.`, `cos α is ${sb("c2", "greater", "smaller")} than 1/2.`, `cos α ist ${sb("c2", "größer", "kleiner")} als 1/2.`, "(c2 == 1 && 3 * b * b > a * a) || (c2 == 2 && 3 * b * b < a * a)"),
        B(sb("c3", "tan α · tan β = 1", "sin α + sin β = 1") + " eşitliği sağlanır.", "The equation " + sb("c3", "tan α · tan β = 1", "sin α + sin β = 1") + " holds.", "Es gilt die Gleichung " + sb("c3", "tan α · tan β = 1", "sin α + sin β = 1") + ".", "c3 == 1")],
        AD(["Hipotenüs h = √({a}² + {b}²) olur; sin α = {a} ÷ h, sin β = {b} ÷ h, yani büyük kenarın karşısındaki açının sinüsü büyüktür.", "cos α = {b} ÷ h > 1/2 olması için 3 · {b}² > {a}² olmalıdır: {=3*b*b} ile {=a*a} karşılaştırılır.", "α + β = 90° olduğundan tan α · tan β = 1; sin α + sin β ise ({a} + {b}) ÷ h > 1 olur."],
        ["The hypotenuse is h = √({a}² + {b}²); sin α = {a} ÷ h and sin β = {b} ÷ h, so the angle facing the longer side has the greater sine.", "cos α = {b} ÷ h > 1/2 needs 3 · {b}² > {a}²: compare {=3*b*b} with {=a*a}.", "Since α + β = 90°, tan α · tan β = 1; sin α + sin β = ({a} + {b}) ÷ h > 1."],
        ["Die Hypotenuse ist h = √({a}² + {b}²); sin α = {a} ÷ h und sin β = {b} ÷ h, also hat der Winkel gegenüber der längeren Seite den größeren Sinus.", "cos α = {b} ÷ h > 1/2 verlangt 3 · {b}² > {a}²: vergleiche {=3*b*b} mit {=a*a}.", "Wegen α + β = 90° ist tan α · tan β = 1; sin α + sin β = ({a} + {b}) ÷ h > 1."])),
    // Kurgular: dik üçgende iki açı, iki rampa, tümler açılar, birim çemberde artma-azalma, ızgarada iki üçgen
    scenarios: [
      {},
      yargi({ p: { min: 2, max: 8 }, q: { min: 3, max: 9 }, r: { min: 2, max: 8 }, s: { min: 3, max: 9 } }, ["p * s != q * r", "p <= 1.8 * q", "q <= 3 * p", "r <= 1.8 * s", "s <= 3 * r"],
        T("Şekildeki iki rampanın yatayla yaptığı açılar α ve β'dır; ölçüler şekil üzerinde verilmiştir.",
          "The two ramps in the figure make angles α and β with the horizontal; their dimensions are marked in the figure.",
          "Die beiden Rampen in der Abbildung bilden mit der Waagerechten die Winkel α und β; die Maße stehen in der Abbildung."),
        [B(`α açısı β açısından ${sb("c1", "küçüktür", "büyüktür")}.`, `Angle α is ${sb("c1", "smaller", "greater")} than angle β.`, `Der Winkel α ist ${sb("c1", "kleiner", "größer")} als β.`, "(c1 == 1 && p * s < q * r) || (c1 == 2 && p * s > q * r)"),
          B(`sin α değeri sin β değerinden ${sb("c2", "büyüktür", "küçüktür")}.`, `sin α is ${sb("c2", "greater", "smaller")} than sin β.`, `sin α ist ${sb("c2", "größer", "kleiner")} als sin β.`, "(c2 == 1 && p * s > q * r) || (c2 == 2 && p * s < q * r)"),
          B(`cos α değeri cos β değerinden ${sb("c3", "büyüktür", "küçüktür")}.`, `cos α is ${sb("c3", "greater", "smaller")} than cos β.`, `cos α ist ${sb("c3", "größer", "kleiner")} als cos β.`, "(c3 == 1 && p * s < q * r) || (c3 == 2 && p * s > q * r)")],
        AD(["tan α = {p} ÷ {q} = {=p/q:k} ve tan β = {r} ÷ {s} = {=r/s:k}; dar açılarda tanjantı büyük olan açı büyüktür.", "Dar açı büyüdükçe sinüs artar.", "Dar açı büyüdükçe kosinüs azalır."],
        ["tan α = {p} ÷ {q} = {=p/q:k} and tan β = {r} ÷ {s} = {=r/s:k}; among acute angles the larger tangent belongs to the larger angle.", "The sine increases as an acute angle grows.", "The cosine decreases as an acute angle grows."],
        ["tan α = {p} ÷ {q} = {=p/q:k} und tan β = {r} ÷ {s} = {=r/s:k}; bei spitzen Winkeln gehört der größere Tangens zum größeren Winkel.", "Der Sinus wächst mit dem spitzen Winkel.", "Der Kosinus fällt mit dem spitzen Winkel."])),
      yargi({ j: { min: 1, max: 6 }, g: { min: 1, max: 6 }, p: "pick(j, 3, 4, 5, 12, 8, 15)", q: "pick(j, 4, 3, 12, 5, 15, 8)", h: "pick(j, 5, 5, 13, 13, 17, 17)" }, [],
        T("Şekildeki dik üçgende α ve β dar açılardır; α açısının karşısındaki kenar {=p*g} cm, hipotenüs {=h*g} cm'dir.",
          "In the right triangle shown, α and β are the acute angles; the side opposite α is {=p*g} cm and the hypotenuse {=h*g} cm.",
          "Im abgebildeten rechtwinkligen Dreieck sind α und β die spitzen Winkel; die Gegenkathete von α ist {=p*g} cm, die Hypotenuse {=h*g} cm lang."),
        [B(`cos β = ${sb("c1", "{=p/h:k}", "{=q/h:k}")} eşitliği doğrudur.`, `cos β = ${sb("c1", "{=p/h:k}", "{=q/h:k}")} is correct.`, `Es gilt cos β = ${sb("c1", "{=p/h:k}", "{=q/h:k}")}.`, "c1 == 1"),
          B(sb("c2", "tan α · tan β = 1", "tan α = tan β") + " eşitliği sağlanır.", "The equation " + sb("c2", "tan α · tan β = 1", "tan α = tan β") + " holds.", "Es gilt die Gleichung " + sb("c2", "tan α · tan β = 1", "tan α = tan β") + ".", "c2 == 1"),
          B(sb("c3", "sin² α + sin² β = 1", "sin α + sin β = 1") + " eşitliği sağlanır.", "The equation " + sb("c3", "sin² α + sin² β = 1", "sin α + sin β = 1") + " holds.", "Es gilt die Gleichung " + sb("c3", "sin² α + sin² β = 1", "sin α + sin β = 1") + ".", "c3 == 1")],
        AD(["α + β = 90° olduğundan cos β = sin α = {=p/h:k}.", "tan β = 1 ÷ tan α olduğundan tan α · tan β = 1; tan α = {=p/q:k} 1 olmadığından iki tanjant eşit değildir.", "sin β = cos α olduğundan sin² α + sin² β = 1; sin α + sin β = {=(p+q)/h:k} 1 sayısından büyüktür."],
        ["Since α + β = 90°, cos β = sin α = {=p/h:k}.", "tan β = 1 ÷ tan α, so tan α · tan β = 1; tan α = {=p/q:k} is not 1, so the tangents differ.", "sin β = cos α, so sin² α + sin² β = 1; sin α + sin β = {=(p+q)/h:k} is greater than 1."],
        ["Wegen α + β = 90° ist cos β = sin α = {=p/h:k}.", "tan β = 1 ÷ tan α, also tan α · tan β = 1; tan α = {=p/q:k} ist nicht 1, also sind die Tangenswerte verschieden.", "sin β = cos α, also sin² α + sin² β = 1; sin α + sin β = {=(p+q)/h:k} ist größer als 1."])),
      yargi({ m: { values: [15, 20, 25, 30, 35, 40] }, n: { values: [50, 55, 60, 65, 70, 75] } }, [],
        T("Şekildeki birim çemberin birinci bölgesinde OK ve OL yarıçaplarının x ekseniyle yaptığı açılar {m}° ve {n}°'dir.",
          "In the first quadrant of the unit circle shown, the radii OK and OL make angles of {m}° and {n}° with the x-axis.",
          "Im ersten Quadranten des abgebildeten Einheitskreises bilden die Radien OK und OL mit der x-Achse die Winkel {m}° und {n}°."),
        [B(`sin {m}° değeri sin {n}° değerinden ${sb("c1", "küçüktür", "büyüktür")}.`, `sin {m}° is ${sb("c1", "smaller", "greater")} than sin {n}°.`, `sin {m}° ist ${sb("c1", "kleiner", "größer")} als sin {n}°.`, "c1 == 1"),
          B(`cos {m}° değeri cos {n}° değerinden ${sb("c2", "küçüktür", "büyüktür")}.`, `cos {m}° is ${sb("c2", "smaller", "greater")} than cos {n}°.`, `cos {m}° ist ${sb("c2", "kleiner", "größer")} als cos {n}°.`, "c2 == 2"),
          B(`sin {n}° = ${sb("c3", "cos {=90-n}°", "cos {n}°")} eşitliği doğrudur.`, `sin {n}° = ${sb("c3", "cos {=90-n}°", "cos {n}°")} is correct.`, `Es gilt sin {n}° = ${sb("c3", "cos {=90-n}°", "cos {n}°")}.`, "c3 == 1")],
        AD(["Birinci bölgede açı büyüdükçe sinüs (noktanın yüksekliği) artar.", "Açı büyüdükçe kosinüs (noktanın x değeri) azalır.", "Tümler açılarda birinin sinüsü ötekinin kosinüsüne eşittir: sin {n}° = cos {=90-n}°."],
        ["In the first quadrant the sine (the height of the point) increases with the angle.", "The cosine (the x-value of the point) decreases as the angle grows.", "For complementary angles the sine of one equals the cosine of the other: sin {n}° = cos {=90-n}°."],
        ["Im ersten Quadranten wächst der Sinus (die Höhe des Punktes) mit dem Winkel.", "Der Kosinus (der x-Wert des Punktes) fällt mit wachsendem Winkel.", "Bei Komplementwinkeln ist der Sinus des einen gleich dem Kosinus des anderen: sin {n}° = cos {=90-n}°."])),
      yargi({ p: { min: 2, max: 6 }, q: { min: 3, max: 7 }, r: { min: 2, max: 6 }, s: { min: 2, max: 5 } }, ["p * s != q * r", "r != s", "3 * p * p != q * q", "p <= 1.7 * q", "r <= 2.5 * s"],
        T("Birim karelerden oluşan şekildeki ızgarada iki dik üçgen çizilmiştir; α ve β bu üçgenlerin sol alt köşelerindeki açılardır.",
          "Two right triangles are drawn on the grid of unit squares shown; α and β are the angles at their lower left corners.",
          "Im abgebildeten Gitter aus Einheitsquadraten sind zwei rechtwinklige Dreiecke gezeichnet; α und β sind die Winkel in ihren linken unteren Ecken."),
        [B(`tan α değeri tan β değerinden ${sb("c1", "büyüktür", "küçüktür")}.`, `tan α is ${sb("c1", "greater", "smaller")} than tan β.`, `tan α ist ${sb("c1", "größer", "kleiner")} als tan β.`, "(c1 == 1 && p * s > q * r) || (c1 == 2 && p * s < q * r)"),
          B(`sin α değeri 1/2 sayısından ${sb("c2", "büyüktür", "küçüktür")}.`, `sin α is ${sb("c2", "greater", "smaller")} than 1/2.`, `sin α ist ${sb("c2", "größer", "kleiner")} als 1/2.`, "(c2 == 1 && 3 * p * p > q * q) || (c2 == 2 && 3 * p * p < q * q)"),
          B(`β açısı 45° değerinden ${sb("c3", "büyüktür", "küçüktür")}.`, `Angle β is ${sb("c3", "greater", "smaller")} than 45°.`, `Der Winkel β ist ${sb("c3", "größer", "kleiner")} als 45°.`, "(c3 == 1 && r > s) || (c3 == 2 && r < s)")],
        AD(["Izgaradan: tan α = {p} ÷ {q} = {=p/q:k}, tan β = {r} ÷ {s} = {=r/s:k}.", "sin α = {p} ÷ √({p}² + {q}²) > 1/2 olması için 3 · {p}² > {q}² olmalıdır.", "β açısı, karşı kenar komşu kenardan uzunsa 45° değerinden büyük, kısaysa küçüktür: {r} ve {s} karşılaştırılır."],
        ["From the grid: tan α = {p} ÷ {q} = {=p/q:k}, tan β = {r} ÷ {s} = {=r/s:k}.", "sin α = {p} ÷ √({p}² + {q}²) > 1/2 needs 3 · {p}² > {q}².", "Angle β exceeds 45° if the opposite side is longer than the adjacent side and is smaller otherwise: compare {r} and {s}."],
        ["Aus dem Gitter: tan α = {p} ÷ {q} = {=p/q:k}, tan β = {r} ÷ {s} = {=r/s:k}.", "sin α = {p} ÷ √({p}² + {q}²) > 1/2 verlangt 3 · {p}² > {q}².", "β ist größer als 45°, wenn die Gegenkathete länger als die Ankathete ist, sonst kleiner: vergleiche {r} und {s}."])),
    ],
  });
})();
