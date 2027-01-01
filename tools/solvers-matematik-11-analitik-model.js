// Matematik · questions/matematik-11-analitik-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// koordinatla ölçme, tarama ve sayısal en küçük değer ile
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan_ = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
const enk = (g, a, b) => g(enBuyuk((x) => -g(x), a, b)), enb = (g, a, b) => g(enBuyuk(g, a, b));
// p noktasının ax + by = e doğrusuna uzaklığı: doğru üzerinde tarama
const dogruUzk = (p, a, b, e) => enk((t) => uz(p, [t, (e - a * t) / b]), p[0] - 60, p[0] + 60);
S["mat-11-analitik-ilk-adim"] = (s) => {
  if (s.kurgu === 1) return yuv(uz([s.x1, s.y1], [s.x2, s.y2]), 5);
  if (s.kurgu === 2) { const P = [[s.a, 0], [s.b, 0], [s.c, s.h]], m = [(s.a + s.b) / 2, 0], G = [m[0] + (P[2][0] - m[0]) / 3, P[2][1] / 3]; return yuv(G[0] + G[1], 5); }
  if (s.kurgu === 3) return 3 * s.r * s.r;
  if (s.kurgu === 4) return yuv(uz([s.a, s.b], [s.a + s.p / 2, s.b + s.q / 2]), 5);
  return alan_([[s.a, 0], [s.a + s.t, 0], [s.c, s.h]]);
};
S["mat-11-analitik-uygulama"] = (s) => {
  if (s.kurgu === 1) return yuv(dogruUzk([0, s.e / s.n], s.m, s.n, s.e + s.c * s.g), 3);
  if (s.kurgu === 2) return yuv(kok((x) => (x - s.a) * s.n - (s.b - x) * s.m, s.a, s.b), 4);
  if (s.kurgu === 3) { const P = [s.p, s.q], M = [s.a, s.b], N = (t) => [s.a + s.r * Math.cos(t), s.b + s.r * Math.sin(t)], g = (t) => (N(t)[0] - P[0]) * (N(t)[0] - M[0]) + (N(t)[1] - P[1]) * (N(t)[1] - M[1]), t0 = Math.atan2(P[1] - M[1], P[0] - M[0]); return yuv(uz(P, N(kok(g, t0, t0 + Math.PI))), 4); }
  if (s.kurgu === 4) return yuv(kok((x) => x * s.q - s.c * s.p, 0, 500), 4);
  const g = (x) => x * x + ((s.c * s.h - s.m * x) / s.n) ** 2 - s.r * s.r, m = (s.m / s.c) * s.h, a = kok(g, m - 2 * s.r, m), b = kok(g, m, m + 2 * s.r), Y = (x) => (s.c * s.h - s.m * x) / s.n; return yuv(uz([a, Y(a)], [b, Y(b)]), 4);
};
S["mat-11-analitik-iki-adim-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(enk((x) => uz([s.a, s.p], [x, 0]) + uz([x, 0], [s.a + s.g, s.q]), s.a, s.a + s.g), 4);
  if (s.kurgu === 2) return yuv(enb((t) => Math.abs(s.m * (s.h + s.r * Math.cos(t)) + s.n * (s.k + s.r * Math.sin(t)) - s.e) / Math.hypot(s.m, s.n), 0, 2 * Math.PI), 4);
  if (s.kurgu === 3) return alan_([[s.a, 0], [s.a * s.k, 0], [0, s.b * s.k], [0, s.b]]);
  if (s.kurgu === 4) { const g = (r) => uz([s.p, s.q], [r, r]) - r, t = s.p + s.q; return yuv(kok(g, 0, t) + kok(g, t, 10 * t), 4); }
  const k = kok((y) => uz([s.a, y], [0, 0]) - uz([s.a, y], [s.b, s.c]), -200, 200); return yuv(uz([s.a, k], [2 * s.a, 0]), 4);
};
S["yazili-mat-11-koordinat-plan"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(uz([0, s.h], [s.d, 0]), 4) : s.kurgu === 2 ? alan_([[0, 0], [10 * s.b, 0], [10 * s.c, 10 * s.h]]) : s.kurgu === 3 ? yuv(uz([s.x, s.y], [s.x + s.n * s.p, s.y + s.n * s.q]), 4) : s.kurgu === 4 ? (s.y2 - s.y1) / (s.x2 - s.x1) : yuv(uz([s.x, s.y], [s.x + s.a, s.y + s.b]), 4)),
  1: (s) => { if (s.kurgu === 1) return yuv(kok((y) => (y - s.h) * s.d + s.h * s.t, -1, s.h + 1), 4); if (s.kurgu === 2) return yuv(s.b / 2 + (s.c - s.b / 2) / 3, 5); if (s.kurgu === 3) { const g = (k) => uz([s.x + (s.n * s.p * k) / s.n, s.y + (s.n * s.q * k) / s.n], [s.x + (s.n * s.p * (k + 1)) / s.n, s.y + (s.n * s.q * (k + 1)) / s.n]); return yuv(g(1), 4); } if (s.kurgu === 4) return s.y1 - ((s.y2 - s.y1) / (s.x2 - s.x1)) * s.x1; return (s.x + s.x + s.a + s.y + s.y + s.b) / 2; },
  2: (s) => { if (s.kurgu === 1) return yuv(kok((x) => uz([0, s.h], [s.d, 0]) * s.z - uz([0, s.z], [x, 0]) * s.h, 0, s.d), 4); if (s.kurgu === 2) return yuv((10 * s.h) / 3, 4); if (s.kurgu === 3) { const A = [s.x, s.y], B = [s.x + s.n * s.p, s.y + s.n * s.q], N = (t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], t = kok((w) => uz(A, N(w)) * (s.n - s.j) - uz(N(w), B) * s.j, 0, 1); return yuv(N(t)[0] + N(t)[1], 4); } if (s.kurgu === 4) return (s.y1 + ((s.y2 - s.y1) / (s.x2 - s.x1)) * (s.x3 - s.x1)) * 100; return yuv(enk((t) => uz([s.a, 0], [s.a * t, s.b * t]), 0, 1), 4); },
} };
module.exports = S;
