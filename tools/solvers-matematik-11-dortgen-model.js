// Matematik · questions/matematik-11-dortgen-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla kurulur, kesişimler doğrusal denklemle, alanlar köşe koordinatlarıyla hesaplanır
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kes = (a, b, c, d) => { const x = b[0] - a[0], y = b[1] - a[1], z = d[0] - c[0], w = d[1] - c[1], t = ((c[0] - a[0]) * w - (c[1] - a[1]) * z) / (x * w - y * z); return [a[0] + t * x, a[1] + t * y]; };
const uzD = (p, a, b) => (2 * alan(p, a, b)) / uz(a, b);
const ort = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const don = (p, t) => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)];
S["mat-11-dortgen-ilk-adim"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => 2 * (x + x + s.d) - s.P, 0, 500), 4);
  if (s.kurgu === 2) { const r = s.d / 2; return yuv(alan([r, 0], [0, r], [-r, 0], [0, -r]), 6); }
  if (s.kurgu === 3) return yuv(kok((x) => 2 * (s.m * x + s.a) - s.D, 0, 200), 4);
  if (s.kurgu === 4) return yuv(kok((x) => x + s.k * x + s.e - 180, 0, 180), 4);
  let t = 0; for (let i = 0; i < 5 - 2; i++) t += 180; return [s.a, s.b, s.c, s.d].reduce((r, x) => r - x, t);
};
S["mat-11-dortgen-uygulama"] = (s) => {
  if (s.kurgu === 1) { const t = 1.1, A = [0, 0], D = [s.b * Math.cos(t), s.b * Math.sin(t)], u = [-Math.cos(t) + 1, -Math.sin(t)]; const E = kes(D, [D[0] + u[0], D[1] + u[1]], A, [1, 0]); return yuv(s.a - E[0], 6); }
  if (s.kurgu === 2) { const A = [0, 0], B = [s.a, 0], C = [2 + s.c, 7], D = [2, 7], E = ort(A, D), F = ort(B, C); return yuv(uz(kes(E, F, A, C), kes(E, F, B, D)), 6); }
  if (s.kurgu === 3) return yuv(uzD([-s.q, 0], [s.q, 0], [0, s.p]), 6);
  if (s.kurgu === 4) return (s.a + 2 * s.w) * (s.b + 2 * s.w) - s.a * s.b;
  const t = Math.atan2(s.q, s.p), B = [s.p * Math.cos(t), s.p * Math.sin(t)]; return yuv(uz(B, [B[0], -B[1]]), 6);
};
S["mat-11-dortgen-iki-adim-zor"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], C = [s.a, s.b], T = don([s.a, 0], 2 * Math.atan2(s.b, s.a)); return yuv(kes(A, T, [0, s.b], C)[0], 6); }
  if (s.kurgu === 2) { const N = (h) => [[0, 0], [s.a, 0], [(s.a + s.c) / 2, h], [(s.a - s.c) / 2, h]]; const h = kok((h) => { const [A, B, C, D] = N(h); return (C[0] - A[0]) * (D[0] - B[0]) + (C[1] - A[1]) * (D[1] - B[1]); }, 0.01, 500); return yuv(alan(...N(h)), 3); }
  if (s.kurgu === 3) { const A = [0, 0], B = [5, 0], C = [7, 4], D = [2, 4], E = [C[0] - 2 / s.k, C[1] - 4 / s.k], F = kes(D, E, A, C); return yuv((s.S * alan(A, B, C, D)) / alan(C, E, F), 5); }
  if (s.kurgu === 4) return yuv(kok((p) => alan([p, 0], [s.a, p], [s.a - p, s.a], [0, s.a - p]) - s.Q, 0, s.a / 2), 3);
  const A = [0, 0], B = [s.m, 0], C = [1 + s.n, 3], D = [1, 3], O = kes(A, C, B, D); return yuv((s.m * s.m * s.t * alan(A, B, C, D)) / alan(A, B, O), 5);
};
const kanal = (s) => { const h = kok((h) => Math.hypot((s.a - s.c) / 2, h) - s.l, 0, 500); return [[0, 0], [s.a, 0], [(s.a + s.c) / 2, -h], [(s.a - s.c) / 2, -h]]; };
const tarla = (s) => { const D = don([2 * s.b, 0], Math.PI / 6), B = [2 * s.a, 0]; return [[0, 0], B, [B[0] + D[0], D[1]], D]; };
S["yazili-mat-11-dortgen-tasarim"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(-kanal(s)[2][1], 4) : s.kurgu === 2 ? uz([0, 0], [s.a, s.b]) : s.kurgu === 3 ? 360 / s.n : s.kurgu === 4 ? uz([s.q, 0], [0, s.p]) : yuv(tarla(s)[3][1], 6)),
  1: (s) => (s.kurgu === 1 ? yuv(alan(...kanal(s)), 3) : s.kurgu === 2 ? s.a + s.b - uz([0, 0], [s.a, s.b]) : s.kurgu === 3 ? ((s.n - 2) * 180) / s.n : s.kurgu === 4 ? alan([s.q, 0], [0, s.p], [-s.q, 0], [0, -s.p]) : yuv(alan(...tarla(s)), 6)),
  2: (s) => { if (s.kurgu === 1) { const [, B, C, D] = kanal(s); return yuv(uz(C, D) + 2 * uz(B, C), 4); } if (s.kurgu === 2) return yuv(uzD([s.a, 0], [0, 0], [s.a, s.b]), 6); if (s.kurgu === 3) { let t = 0; for (let i = 0; i < s.n; i++) for (let j = i + 2; j < s.n; j++) if (!(i === 0 && j === s.n - 1)) t++; return t; } if (s.kurgu === 4) return (s.N * alan([s.q, 0], [0, s.p], [-s.q, 0], [0, -s.p])) / 100; const [A, B, C] = tarla(s); return yuv(uzD(A, B, C), 6); },
} };
module.exports = S;
