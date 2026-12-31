// Matematik · questions/matematik-11-dortgen-kurgu.js için bağımsız çözümler: şekil koordinatlarla kurulur, uzunluk ve alan
// koordinattan ölçülür; tam sayı cevaplar taranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
const yon = (a) => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
const kes = (p, u, q, w) => { const t = ((q[0] - p[0]) * w[1] - (q[1] - p[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]); return [p[0] + t * u[0], p[1] + t * u[1]]; };
const aciB = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180) / Math.PI; };
const izdusum = (p, a, c) => { const u = [c[0] - a[0], c[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [a[0] + t * u[0], a[1] + t * u[1]]; };
// azalan g için [lo, hi] aralığında kök (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };

S["mat-11-dortgen-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], C = yon(s.b), D = kes(A, yon(s.a + s.b), C, [1, 0]), B = [C[0] - D[0], C[1] - D[1]]; return yuv(aciB(A, B, C), 6); }
  if (s.kurgu === 2) { const L = kok((l) => uz([l / 2, 0], [(l / 2) * yon(60)[0], (l / 2) * yon(60)[1]]) - s.s, 0, 500); return yuv(L, 6); }
  if (s.kurgu === 3) { const P = [s.t * s.a, s.t * s.a], E = izdusum(P, [0, 0], [s.a, 0]), F = izdusum(P, [s.a, 0], [s.a, s.a]); return yuv(cevre([P, E, [s.a, 0], F])); }
  if (s.kurgu === 4) { const P = [[1, 0]]; for (;;) { const p = P[P.length - 1], c = yon(s.t)[0], sn = yon(s.t)[1], q = [p[0] * c - p[1] * sn, p[0] * sn + p[1] * c]; if (uz(q, P[0]) < 1e-6) break; P.push(q); } return yuv((cevre(P) / uz(P[0], P[1])) * s.a, 5); }
  { const g = (e) => e; for (let e = 0.5; e < 100; e += 0.5) if (s.a + s.b + g(e) === s.Q && 2 * s.a + 2 * s.b === s.P) return e; return NaN; }
};
S["mat-11-dortgen-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { const x = (s.l * s.l + s.g * s.g - s.m * s.m) / (2 * s.g), h = Math.sqrt(s.l * s.l - x * x), A = [0, 0], D = [x, h], C = [x + s.c, h], B = [s.g + s.c, 0]; return yuv(cevre([A, B, C, D]), 5); }
  if (s.kurgu === 2) { const P = (l) => cevre([[0, 0], [s.c + 2 * l * yon(60)[0], 0], [s.c + l * yon(60)[0], l * yon(60)[1]], [l * yon(60)[0], l * yon(60)[1]]]); return yuv(kok((l) => P(l) - s.P, 0.01, 500), 5); }
  if (s.kurgu === 3) { for (let n = 3; n < 40; n++) { const x = (n - 2) * 180 - s.S; if (x > 0 && x < 180) return x; } return NaN; }
  if (s.kurgu === 4) { const Y = (h) => { const m = (s.a + s.c) / 2; return { ust: alan([[0, h / 2], [m, h / 2], [s.c, h], [0, h]]), alt: alan([[0, 0], [s.a, 0], [m, h / 2], [0, h / 2]]) }; }; const h = kok((t) => Y(t).ust - s.S, 0.001, 1000); return yuv(Y(h).alt, 5); }
  { const A = [0, s.h], B = [-0.4 * s.q, 0], C = [0, s.g], D = [0.6 * s.q, 0]; return yuv(alan([A, B, C, D]), 5); }
};
S["mat-11-dortgen-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], C = [s.a, s.b]; return yuv(uz(izdusum([s.a, 0], A, C), izdusum([0, s.b], A, C)), 5); }
  if (s.kurgu === 2) { const A = [0, 0], B = [s.a, 0], D = [s.b * yon(60)[0], s.b * yon(60)[1]], C = [s.a + D[0], D[1]]; const P = kes(A, yon(30), B, yon(120)), Q = kes(B, yon(120), C, yon(210)), R = kes(C, yon(210), D, yon(-60)), T = kes(D, yon(-60), A, yon(30)); return yuv(alan([P, Q, R, T]) / Math.sqrt(3), 5); }
  if (s.kurgu === 3) { const bos = (h) => { const u = [s.c - s.a, h], L = Math.hypot(...u), r = h / 2; return Math.abs(u[0] * (r - 0) - u[1] * (r - s.a)) / L - r; }; const h = kok(bos, 0.001, s.a + s.c); return yuv(alan([[0, 0], [s.a, 0], [s.c, h], [0, h]]), 4); }
  if (s.kurgu === 4) { const kenar = s.s * s.k / s.k, top = s.p + s.q; const x = kok((t) => t * t + (top - t) * (top - t) - kenar * kenar, 0, top / 2); return yuv(alan([[-x, 0], [0, -(top - x)], [x, 0], [0, top - x]]), 4); }
  { const x = Math.sqrt(s.d * s.d - s.h * s.h), e = 0.3 * x; return yuv(alan([[0, 0], [x + e, 0], [x, s.h], [e, s.h]]), 4); }
};
const lattice = (s) => { let say = 0; for (let i = 0; i <= s.m; i++) for (let j = i + 1; j <= s.m; j++) for (let k = 0; k <= s.n; k++) for (let l = k + 1; l <= s.n; l++) say++; return say; };
const bilardo = (s) => [[s.a / s.n, 0], [s.a, s.b - s.b / s.n], [s.a - s.a / s.n, s.b], [0, s.b / s.n]];
const ok = (s) => [[0, 0], [s.w, 0], [s.w + s.e, s.h], [s.w, 2 * s.h], [0, 2 * s.h], [s.e, s.h]];
const arsa = (s) => { const d = Math.hypot(s.p, s.q), B = [(s.p * s.p) / d, -(s.p * s.q) / d], x = (s.r * s.r) / d, D = [x, Math.sqrt(s.r * s.r - x * x)]; return { A: [0, 0], B, C: [d, 0], D }; };
const yol = (s) => [[0, 0], [s.t, 0], [s.a, s.a - s.t], [s.a, s.a], [s.a - s.t, s.a], [0, s.t]];
S["yazili-mat-11-dortgen-kurgu"] = { parts: {
  0: (s) => yuv([() => uz(bilardo(s)[0], bilardo(s)[1]), () => uz(ok(s)[1], ok(s)[2]), () => uz(arsa(s).A, arsa(s).C), () => { let t = 0; for (let j = 0; j <= s.n; j++) t += s.a; for (let i = 0; i <= s.m; i++) t += s.b; return t; }, () => s.a * s.a - alan(yol(s))][s.kurgu - 1](), 4),
  1: (s) => yuv([() => cevre(bilardo(s)), () => alan(ok(s)), () => uz(arsa(s).C, arsa(s).D), () => lattice(s), () => alan(yol(s))][s.kurgu - 1](), 4),
  2: (s) => yuv([() => alan(bilardo(s)), () => cevre(ok(s)), () => { const g = arsa(s); return alan([g.A, g.B, g.C, g.D]); }, () => alan([[0, 0], [s.a, 0], [s.a + s.b * yon(30)[0], s.b * yon(30)[1]], [s.b * yon(30)[0], s.b * yon(30)[1]]]), () => alan(yol(s)) * s.c][s.kurgu - 1](), 3),
} };
module.exports = S;
