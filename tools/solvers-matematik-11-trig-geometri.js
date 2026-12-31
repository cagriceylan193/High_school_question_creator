// Matematik · questions/matematik-11-trig-geometri.js için bağımsız çözümler: noktalar koordinatla kurulur,
// alanlar ayakkabı bağı formülüyle, tepe/kesişim noktaları tarama ve ikiye bölmeyle, eğri arası alanlar sayısal integralle bulunur.
"use strict";
const S = {};
const PI = Math.PI;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const uzak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const kok = (g, a, b) => { const is = Math.sign(g(a)); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === is) a = m; else b = m; } return (a + b) / 2; };
const kokler = (g, a, b, n = 20000) => { const l = []; const h = (b - a) / n; for (let i = 0; i < n; i++) { const x = a + i * h, y = x + h; if (g(x) === 0) l.push(x); else if (g(x) * g(y) < 0) l.push(kok(g, x, y)); } return l; };
const eniyi = (g, a, b) => { let bx = a; for (let i = 0; i <= 4000; i++) { const x = a + ((b - a) * i) / 4000; if (g(x) > g(bx)) bx = x; } let lo = Math.max(a, bx - (b - a) / 4000), hi = Math.min(b, bx + (b - a) / 4000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const UC = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [11, 60, 61], [60, 11, 61], [33, 56, 65], [56, 33, 65], [16, 63, 65], [63, 16, 65], [48, 55, 73], [55, 48, 73], [36, 77, 85], [77, 36, 85], [13, 84, 85], [84, 13, 85], [39, 80, 89], [80, 39, 89], [65, 72, 97], [72, 65, 97], [20, 99, 101], [99, 20, 101], [60, 91, 109], [91, 60, 109], [15, 112, 113], [112, 15, 113], [44, 117, 125], [117, 44, 125]];
const TN = [[36, 77, 85], [39, 80, 89], [8, 15, 17], [33, 56, 65], [28, 45, 53], [3, 4, 5], [48, 55, 73], [65, 72, 97], [20, 21, 29], [21, 20, 29], [55, 48, 73], [4, 3, 5], [45, 28, 53], [56, 33, 65], [15, 8, 17], [12, 5, 13], [35, 12, 37], [24, 7, 25]];
const CIFT = []; TN.forEach((a) => TN.forEach((b) => { const d = b[0] / b[1] - a[0] / a[1]; if (d >= 0.25 && b[0] / b[1] <= 2.2 && a[1] * b[1] <= 1000) CIFT.push([...a, ...b]); }));
const TC = [[8, 3], [6, 4], [5, 6], [16, 6], [15, 4], [24, 5], [9, 6], [12, 8], [10, 12], [24, 9], [21, 10], [7, 12]];
const DK = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [20, 21, 29], [21, 20, 29], [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65], [48, 55, 73], [55, 48, 73], [65, 72, 97], [72, 65, 97]];
const MD = [[3, 3, 1], [4, 3, 1], [5, 3, 1], [6, 5, -1], [7.5, 5, -1], [9, 5, -1], [10, 7, 1], [11, 7, 1], [11.5, 7, 1]];
// birim çemberde açı: verilen sinüsün birinci bölgedeki açısı
const aci = (i) => Math.asin(UC[i - 1][0] / UC[i - 1][2]);
const nk = (t) => [Math.cos(t), Math.sin(t)];
S["mat-11-trig-geometri-kolay"] = (s) => {
  if (s.kurgu === 1) { const F = (x) => s.a * Math.cos((PI * x) / s.k), M = eniyi(F, -s.k / 2, s.k / 2), N = eniyi(F, 1.5 * s.k, 2.5 * s.k), C = eniyi((x) => -F(x), M, N); return yuv(alan([[M, F(M)], [N, F(N)], [C, F(C)]]), 3); }
  if (s.kurgu === 2) { const c = CIFT[s.i - 1]; const y = (p, q) => Math.tan(Math.atan2(p, q)); return yuv(Math.abs(y(c[3], c[4]) - y(c[0], c[1])), 9); }
  if (s.kurgu === 3) { const [h, a] = TC[s.i - 1], L = h * s.m, A = a * s.m, F = (x) => A * Math.sin((PI * x) / L), T = eniyi(F, 0, L), C = eniyi((x) => -F(x), T, T + 2 * L); return yuv(uzak([T, F(T)], [C, F(C)]), 3); }
  if (s.kurgu === 4) { const [p, , h] = UC[s.i - 1], t = Math.asin(p / h); return yuv(alan([[0, 0], [1, 0], nk(t), [0, 1]]), 9); }
  { const [, q, h] = UC[s.i - 1], R = s.k * h, x = s.z * s.k * q, y = Math.sqrt(R * R - x * x); return yuv(alan([[-R, 0], [x, y], [x, -y]]), 9); }
};
S["mat-11-trig-geometri-orta"] = (s) => {
  if (s.kurgu === 1) { const hedef = (s.a * s.L) / 3; return yuv(kok((L) => { const F = (x) => s.a * Math.sin((PI * x) / L), r = kokler((x) => F(x) - s.a / 2, 0, L, 2000); return (r[1] - r[0]) * (s.a / 2) - hedef; }, 1, 200), 3); }
  if (s.kurgu === 2) { const A = s.m * Math.SQRT2, F = (x) => A * Math.sin((PI * x) / s.L), G = (x) => A * Math.cos((PI * x) / s.L), r = kokler((x) => F(x) - G(x), 0.0137, 3 * s.L, 6000).slice(0, 3); return yuv(alan(r.map((x) => [x, F(x)])), 3); }
  if (s.kurgu === 3) { const [, q, h] = UC[s.i - 1], t = Math.acos(q / h), R = s.k * h; return yuv(alan([[R, 0], [R * Math.cos(t), R * Math.sin(t)], [R, R * Math.tan(t)]]), 9); }
  if (s.kurgu === 4) { const [p, q, h] = UC[s.i - 1], K = 1 + q / h; const t = kok((u) => alan([nk(u), [0, 1], [-1, 0], [0, -1]]) - K, 0.001, PI / 2 - 0.001); return yuv(Math.tan(t), 9); }
  { const F = (x) => s.a * Math.tan((PI * x) / (4 * s.k)), P = [s.k, F(s.k)], asim = kok((x) => Math.cos((PI * x) / (4 * s.k)), s.k, 3 * s.k), R = [asim, (P[1] / P[0]) * asim]; return yuv(alan([[0, 0], [asim, 0], R]), 3); }
};
S["mat-11-trig-geometri-zor"] = (s) => {
  if (s.kurgu === 1) { const L = s.L, a = kok((h) => { const T = [L / 2, h]; return -T[0] * (L - T[0]) + T[1] * T[1]; }, 0.001, 10 * L), F = (x) => a * Math.sin((PI * x) / L), T = eniyi(F, 0, L), C = eniyi((x) => -F(x), L, 2 * L), E = kokler(F, 1.5 * L, 2.4 * L, 1000)[0]; return yuv(alan([[0, 0], [T, F(T)], [E, 0], [C, F(C)]]), 3); }
  if (s.kurgu === 2) { const F = (x) => s.a * Math.sin((PI * x) / s.L), G = (x) => F(x) + s.h, x2 = eniyi(G, 1.5 * s.L, 3 * s.L); return yuv(integral((x) => G(x) - F(x), 0, x2), 2); }
  if (s.kurgu === 3) { const [p, , h] = DK[s.i - 1], t = Math.asin(p / h), T = [s.r, s.r * Math.tan(t)], U = [s.r, s.r * Math.tan(t - PI / 2)]; return yuv(alan([[0, 0], T, U]), 9); }
  if (s.kurgu === 4) { const [m, , e] = MD[s.i - 1], c = s.k * s.L, F = (x) => Math.sin((PI * x) / s.L), egim = e * (s.k % 2 === 0 ? 1 : -1), d = (x) => (egim * PI * (x - c)) / (s.L * m), r = kokler((x) => F(x) - d(x), c - (m / PI) * s.L - 2 * s.L + 0.0137, c + (m / PI) * s.L + 2 * s.L, 40000); return yuv(r.reduce((t, x) => t + x, 0), 3); }
  { const A = [[[[7, 24], [24, 7], [15, 20], [20, 15]], 25], [[[16, 63], [63, 16], [33, 56], [56, 33], [25, 60], [60, 25], [39, 52], [52, 39]], 65]], L = []; A.forEach(([l, r]) => l.forEach((a) => l.forEach((b) => { if (a !== b) L.push([a[0], b[0], r]); }))); const [y1, y2, r] = L[s.i - 1], a = Math.asin(y1 / r), b = Math.asin(y2 / r), P = (u) => [r * Math.cos(u), r * Math.sin(u)]; return yuv(alan([P(a), P(PI - a), P(PI + b), P(2 * PI - b)]), 4); }
};
S["yazili-mat-11-trig-geometri"] = { parts: (() => {
  const R = (s) => s.k * UC[s.i - 1][2];
  const P = (s) => nk(aci(s.i)).map((c) => c * R(s));
  const dn = (p) => [-p[1], p[0]];
  const F = (s) => (x) => s.a * Math.sin((PI * x) / s.L);
  const C = (s) => (x) => s.a * Math.cos((PI * x) / s.k);
  const tepe = (s) => eniyi(F(s), 0, s.L);
  const oT = (s) => eniyi((x) => F(s)(x - s.d), s.d, s.L + s.d);
  return {
    0: (s) => yuv([() => dn(P(s))[0], () => tepe(s), () => { const r = kokler(C(s), 0, 4 * s.k, 4000); return 2 * (r[1] - r[0]); }, () => -P(s)[0], () => oT(s) - tepe(s)][s.kurgu - 1](), 3),
    1: (s) => yuv([() => dn(P(s))[1], () => 2 * F(s)(tepe(s)), () => s.a - Math.min(...Array.from({ length: 4001 }, (_, i) => C(s)((i * 2 * s.k) / 4000))), () => uzak(P(s), [P(s)[0], -P(s)[1]]), () => eniyi((x) => -F(s)(x - s.d), s.L + s.d, 2 * s.L + s.d)][s.kurgu - 1](), 3),
    2: (s) => yuv([() => alan([[R(s), 0], P(s), dn(P(s)), [-R(s), 0]]), () => alan([[0, 0], [tepe(s), s.a], [s.L, 0], [tepe(s), -s.a]]), () => integral((x) => s.a - C(s)(x), 0, 2 * s.k), () => alan([P(s), [-P(s)[0], -P(s)[1]], [P(s)[0], -P(s)[1]]]), () => { const t = tepe(s), t2 = oT(s), c = eniyi((x) => -F(s)(x), s.L, 2 * s.L), c2 = eniyi((x) => -F(s)(x - s.d), s.L + s.d, 2 * s.L + s.d); return alan([[t, F(s)(t)], [t2, F(s)(t2 - s.d)], [c2, F(s)(c2 - s.d)], [c, F(s)(c)]]); }][s.kurgu - 1](), 3),
  };
})() };
module.exports = S;
