// Matematik · questions/matematik-11-dortgen-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// şekiller koordinatla kurulur; alanlar ayakkabı bağı yöntemiyle, uzunluklar ve açılar noktalardan ölçülür
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [21, 20, 29]];
const PK = [[7, 9, 8], [7, 11, 12], [9, 13, 10], [9, 17, 16], [11, 13, 16], [11, 17, 12], [11, 23, 20], [13, 19, 22], [13, 21, 14], [15, 23, 22], [17, 19, 20], [17, 21, 26], [19, 23, 22], [19, 25, 26]];
const HY = [[14, 13, 15], [21, 10, 17], [21, 13, 20], [9, 10, 17], [25, 15, 20], [28, 17, 25], [11, 13, 20], [6, 5, 5], [16, 10, 10], [10, 13, 13]];
const D = Math.PI / 180, uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const al = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const ac = (o, a, b) => { const u = [a[0] - o[0], a[1] - o[1]], v = [b[0] - o[0], b[1] - o[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) / D; };
const kes = (a, b, c, d) => { const x = (p, q) => p[0] * q[1] - p[1] * q[0], r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], t = x([c[0] - a[0], c[1] - a[1]], s) / x(r, s); return [a[0] + t * r[0], a[1] + t * r[1]]; };
const ort = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
S["mat-11-dortgen-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) { const x = 1 / Math.tan(s.a * D), c = x + 1 / Math.tan(s.c * D); return yuv(ac([x, 1], [0, 0], [c, 0]), 4); }
  if (s.kurgu === 2) return yuv(uz([s.a, 0], [s.a * Math.cos(60 * D), s.a * Math.sin(60 * D)]), 4);
  if (s.kurgu === 3) return yuv(kok((x) => 2 * (s.n * x + x) - 2 * (s.n + 1) * s.s, 0, 999), 4);
  if (s.kurgu === 4) { const t = 2 * s.x * D, C = [1 + Math.cos(t), Math.sin(t)]; return yuv(ac([0, 0], [1, 0], C), 4); }
  const kenar = (4 * s.a) / 4; return yuv(kok((h) => kenar * h - s.a * s.g, 0, 999), 4);
};
S["mat-11-dortgen-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const [p, , r] = U[s.i - 1], a = s.m * p, d = s.m * r, x = kok((x) => Math.hypot(x, a) - d, 0, d); return yuv(d - x, 4); }
  if (s.kurgu === 2) { const b = [4, 3][s.i - 1], B = [b * b * s.m, 12 * s.m], c = kok((c) => -B[0] * (c - B[0]) + B[1] * B[1], 0, 999); return yuv(c, 4); }
  if (s.kurgu === 3) { const P = [0, 1, 2, 3, 4, 5].map((i) => [Math.cos(60 * i * D), Math.sin(60 * i * D)]); return yuv((al([P[0], P[1], P[3], P[4]]) / al(P)) * 6 * s.s, 4); }
  if (s.kurgu === 4) { const [b, a, e] = PK[s.i - 1].map((t) => t * s.m), t = kok((t) => uz([a, 0], [b * Math.cos(t), b * Math.sin(t)]) - e, 0, Math.PI), DD = [b * Math.cos(t), b * Math.sin(t)]; return yuv(Math.hypot(a + DD[0], DD[1]), 4); }
  const E = kes([0, 0], [1, 1], [0, s.b], [s.a, s.b]); return yuv(al([[0, 0], [s.a, 0], [s.a, s.b], E]), 4);
};
S["mat-11-dortgen-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], B = [1, 0], C = [1, 1], E = [0, 1], K = ort(A, B), L = ort(B, C), M_ = ort(C, E), N = ort(E, A); const l = [[A, M_], [E, L], [C, K], [B, N]], P = l.map((x, i) => kes(...x, ...l[(i + 1) % 4])); return yuv(al(P) * 5 * s.t, 4); }
  if (s.kurgu === 2) { const [d, a, b] = HY[s.i - 1], x = (a * a + d * d - b * b) / (2 * d), y = Math.sqrt(a * a - x * x); return yuv(al([[0, 0], [s.c + d, 0], [x + s.c, y], [x, y]]), 4); }
  if (s.kurgu === 3) { const A = [0, 0], B = [6, 0], C = [8, 4], E0 = [2, 4], E = ort(B, C), F = ort(C, E0), K = kes(A, E, B, E0), L = kes(A, F, B, E0); return yuv((al([K, E, F, L]) / al([A, B, C, E0])) * 24 * s.s, 4); }
  if (s.kurgu === 4) return (s.R * s.a) / 2 + (s.R * s.c) / 2 + (s.R * (s.a + s.c)) / 2; // merkezden dört üçgen
  const E = [s.a, s.b], F = kes(E, [E[0] - s.b, E[1] + s.a], [0, s.a], [1, s.a]); return yuv(uz([s.a, s.a], F), 4);
};
const n1 = (s) => U[s.i - 1].map((t) => t * s.m);
const hv = (s) => { const [p, q] = n1(s); return [[0, 0], [q, 0], [q, -s.s - p], [0, -s.s]]; };
const cr = (s) => { const [p, , r] = n1(s), x = kok((x) => Math.hypot(x, p) - r, 0, r); return { x, P: [[0, 0], [s.a, 0], [s.a + x, p], [x, p]], r }; };
const zr = (s) => { const [p, q] = n1(s), A = [0, 0], B = [2 * q, 0], C = [2 * q, 2 * p], E = [0, 2 * p]; return { A, B, E, O: kes(A, C, B, E) }; };
const kk = (s) => ({ A: [0, 0], B: [s.a, 0], D: [0, s.a], E: [s.a + s.b, 0], F: [s.a + s.b, s.b] });
const vt = (s) => { const [p, q] = n1(s); return [[-p, 0], [0, -q], [p, 0], [0, q]]; };
S["yazili-mat-11-dortgen-atolye"] = { parts: {
  0: (s) => yuv([() => { const h = hv(s); return uz(h[2], h[3]); }, () => al(cr(s).P), () => { const z = zr(s); return uz(z.O, z.A); }, () => { const t = kk(s); return al([t.A, t.D, t.E]); }, () => { const v = vt(s); return uz(v[0], v[1]); }][s.kurgu - 1](), 5),
  1: (s) => yuv([() => al(hv(s)), () => cr(s).x, () => { const z = zr(s); return al([z.A, z.O, z.B]); }, () => { const t = kk(s); return ac(t.B, t.D, t.F); }, () => s.n * al(vt(s))][s.kurgu - 1](), 5),
  2: (s) => yuv([() => s.w * al(hv(s)), () => { const c = cr(s); return s.a * c.r - al(c.P); }, () => { const z = zr(s); return uz(z.A, z.O) + uz(z.O, z.E) + uz(z.E, z.A); }, () => { const t = kk(s); return al([t.B, t.D, t.F]); }, () => { const v = vt(s); return s.n * v.reduce((t, p, i) => t + uz(p, v[(i + 1) % 4]), 0); }][s.kurgu - 1](), 5),
} };
module.exports = S;
