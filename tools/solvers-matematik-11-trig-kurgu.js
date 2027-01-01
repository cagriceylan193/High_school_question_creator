// Matematik · questions/matematik-11-trig-kurgu.js için bağımsız çözümler: koordinat, adım adım benzetme, tarama ve sayısal kök bulma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const RAD = Math.PI / 180;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// işaret değiştiren g'nin [lo, hi] aralığındaki kökü
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// [0, ust] aralığında h(t) = 0 olan ilk pozitif anı adım adım arar
const ilk = (kosul, adim, ust) => { for (let i = 1; i * adim <= ust + 1e-9; i++) if (kosul(i * adim)) return i * adim; return NaN; };
const uclar = (g, a, b, n = 200000) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= n; i++) { const t = g(a + ((b - a) * i) / n); lo = Math.min(lo, t); hi = Math.max(hi, t); } return [lo, hi]; };
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65], [11, 60, 61], [60, 11, 61], [16, 63, 65], [63, 16, 65], [48, 55, 73], [55, 48, 73], [13, 84, 85], [84, 13, 85], [36, 77, 85], [77, 36, 85], [39, 80, 89], [80, 39, 89], [65, 72, 97], [72, 65, 97], [20, 99, 101], [99, 20, 101], [60, 91, 109], [91, 60, 109], [44, 117, 125], [117, 44, 125], [88, 105, 137], [105, 88, 137]];

S["mat-11-trig-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { const hx = -Math.cos(s.a * RAD), hy = Math.sin(s.a * RAD); for (let d = 0; d < 360; d++) if (Math.abs(Math.cos(d * RAD) - hx) < 1e-9 && Math.abs(Math.sin(d * RAD) - hy) < 1e-9) return d; return NaN; }
  if (s.kurgu === 2) { const a = (s.j * Math.PI) / s.m, b = (s.k * Math.PI) / s.n, L = Math.sin(b) / Math.sin(a + b), C = [L * Math.cos(a), L * Math.sin(a)], u = [-C[0], -C[1]], v = [1 - C[0], -C[1]]; return yuv(Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / RAD, 5); }
  if (s.kurgu === 3) { const g = (t) => Math.sin((s.p * Math.PI * t) / s.q); let say = 0, once = g(1e-6); for (let i = 1; i <= 600000; i++) { const t = 1e-6 + i / 10000, simdi = g(t); if (once < 0 && simdi >= 0) say++; once = simdi; } return say; }
  if (s.kurgu === 4) { let n = 0, a = 0; do { a = (a + s.a) % 360; n++; } while (a !== 0); return n; }
  { const [a, b, h] = U[s.i - 1], x = -b / h, y = kok((t) => x * x + t * t - 1, 0, 1); return alan([[0, 0], [1, 0], [x, y]]); }
};
S["mat-11-trig-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { const b = kok((w) => Math.sin(w * s.D) , (0.5 * Math.PI) / s.D, (1.5 * Math.PI) / s.D), c = (s.H + s.L) / 2, a = s.H - c; return yuv(c + a * Math.cos(b * (s.t3 - s.t)), 5); }
  if (s.kurgu === 2) { const w1 = Math.PI / s.a, w2 = Math.PI / s.b; return ilk((t) => Math.abs((w1 - w2) * t - 2 * Math.PI) < 1e-6 || Math.abs(Math.cos(w1 * t) - Math.cos(w2 * t)) + Math.abs(Math.sin(w1 * t) - Math.sin(w2 * t)) < 1e-6, 0.5, 300); }
  if (s.kurgu === 3) { const [p, q, h] = U[s.i - 1], g = Math.acos(1 / (h / q)), P = [Math.cos(g), Math.sin(g)], A = [h / q, 0], y = A[1] + ((0 - A[0]) * (P[1] - A[1])) / (P[0] - A[0]); return yuv(y, 6); }
  if (s.kurgu === 4) { for (let x = 0; x <= 360; x += 0.5) if (Math.abs(x + (x - s.d) - (s.k / s.m) * 180) < 1e-9) return x; return NaN; }
  { let say = 0; for (let m = -200; m <= 200; m++) if (Math.abs((s.k * m - s.a) / s.b) <= 1) say++; return say; }
};
S["mat-11-trig-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => s.a * Math.sin((Math.PI * x) / s.k) - s.a / 2, x1 = kok(g, 0, s.k / 2), x2 = kok(g, s.k / 2, s.k); return yuv((x2 - x1) * (s.a / 2), 4); }
  if (s.kurgu === 2) { const [lo, hi] = uclar((x) => Math.abs(s.a * Math.sin(x) - s.b) + s.c, 0, 2 * Math.PI, 2000000); return yuv(lo + hi, 3); }
  if (s.kurgu === 3) return ilk((t) => Math.cos((Math.PI * t) / s.p) > 1 - 1e-9 && Math.cos((Math.PI * t) / s.q) > 1 - 1e-9, 1, 2000);
  if (s.kurgu === 4) { const kucuk = (((s.j * Math.PI) / s.m) * (s.n * s.r)) / s.r, P = [s.r * Math.sin(kucuk), s.H - s.r * Math.cos(kucuk)]; return yuv(P[1], 4); }
  { const g = (x) => Math.sin(s.b * x * RAD), tepe = 90 / s.b, uc = tepe + s.D / 2; return yuv(s.c + s.A * g(uc), 4); }
};
const V = (s) => (t) => s.A * Math.sin(2 * s.f * Math.PI * t);
const kam = (s, t) => { let a = 0, y = 1; for (let i = 0; i < t; i++) { a += y * s.s; if (a >= s.W) y = -1; if (a <= 0) y = 1; } return a; };
const nokta = (s) => Array.from({ length: s.n }, (_, i) => [s.r * Math.cos((2 * Math.PI * i) / s.n), s.r * Math.sin((2 * Math.PI * i) / s.n)]);
S["yazili-mat-11-trig-kurgu"] = { parts: {
  0: (s) => yuv([
    () => 1000 * ilk((t) => Math.abs(V(s)(t)) < 1e-6 && Math.cos(2 * s.f * Math.PI * t) > 0.99, 0.00025, 1),
    () => ilk((t) => t > 0 && kam(s, t) === 0, 1, 500),
    () => { let a = 0; for (let i = 0; i < s.k; i++) a += 360 / s.n; return a; },
    () => kok((x) => Math.atan(x / s.d) - Math.PI / 4, 0, 10 * s.d),
    () => ilk((x) => x > 0 && Math.sin((Math.PI * (s.k / 2 + x)) / s.k) > 1 - 1e-9, 0.5, 100),
  ][s.kurgu - 1](), 3),
  1: (s) => yuv([
    () => V(s)(1 / (12 * s.f)),
    () => kam(s, s.t),
    () => { const P = nokta(s); let t = 0; for (let i = 0; i < s.k; i++) { const a = (2 * Math.asin(uz(P[i], P[i + 1]) / 2 / s.r)) * s.r; t += a * (3 / Math.PI); } return t; },
    () => ilk((t) => Math.abs(Math.tan((Math.PI * t) / s.T) + 1) < 1e-9, 0.25, 4 * s.T),
    () => { const [lo, hi] = uclar((x) => s.a * Math.sin((Math.PI * x) / s.k), 0, 4 * s.k); return hi - lo; },
  ][s.kurgu - 1](), 3),
  2: (s) => yuv([
    () => 1000 * ilk((t) => V(s)(t) < -s.A * (1 - 1e-9), 0.00025, 1),
    () => { let say = 0; for (let t = 1; t <= s.K * s.P; t++) { const a = kam(s, t - 1), b = kam(s, t); if ((a - s.W / 2) * (b - s.W / 2) < 0 || b === s.W / 2) say++; } return say; },
    () => nokta(s).filter((p) => p[0] < -1e-9).length,
    () => { const tur = ilk((t) => Math.abs((Math.PI * t) / s.T - 2 * Math.PI) < 1e-9, 1, 100); return 60 / tur; },
    () => { let say = 0; for (let x = 0; x <= s.D + 1e-9; x += 0.5) if (Math.sin((Math.PI * x) / s.k) > 1 - 1e-9) say++; return say; },
  ][s.kurgu - 1](), 2),
} };
module.exports = S;
