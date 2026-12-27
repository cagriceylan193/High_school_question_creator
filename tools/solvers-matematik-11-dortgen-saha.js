// Matematik · questions/matematik-11-dortgen-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla kurulur; alanlar köşe koordinatlarından, bilinmeyenler kök aramayla bulunur
const U3 = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [7, 24, 25], [20, 15, 25], [15, 20, 25], [21, 20, 29]];
const KT = [[4, 3], [8, 6], [12, 9], [12, 5], [24, 10], [15, 8], [24, 7], [16, 12], [20, 15], [24, 18], [28, 21], [32, 24], [30, 16], [36, 15], [36, 27], [40, 9]];
const alan = (...P) => Math.abs(P.reduce((t, a, i) => { const b = P[(i + 1) % P.length]; return t + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const orta = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
// ab ve cd doğrularının kesişimi
const kes = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return [a[0] + t * r[0], a[1] + t * r[1]]; };
S["mat-11-dortgen-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => uz(orta([0, 0], [1, 4]), orta([x, 0], [1 + s.m - s.d, 4])) - s.m, 0, 500), 4);
  if (s.kurgu === 2) { const P = 2 * (s.p + s.q) * s.t, k = kok((k) => 2 * (s.p * k + s.q * k) - P, 0, 500); return yuv(s.p * k * s.q * k, 4); }
  if (s.kurgu === 3) { let n = 3; const kos = (n) => { let k = 0; for (let j = 2; j < n - 1; j++) k++; return k; }; while (kos(n) < s.n - 3) n++; let t = 0; for (let i = 0; i < n; i++) t += 180 - 360 / n; return yuv(t, 4); }
  if (s.kurgu === 4) { let P = [[0, 0], [s.a, 0], [s.a, s.a], [0, s.a]]; for (let i = 0; i < 2; i++) P = P.map((p, j) => orta(p, P[(j + 1) % 4])); return yuv(alan(...P), 4); }
  const x = (s.a ** 2 + s.p ** 2 - s.q ** 2) / (2 * s.a), y = Math.sqrt(s.p ** 2 - x * x), A = [0, 0], B = [s.a, 0], C = [2 * x, 2 * y], D = [2 * x - s.a, 2 * y], O = kes(A, C, B, D); return yuv(uz(A, O) + uz(O, B) + uz(A, B), 4);
};
S["mat-11-dortgen-saha-orta"] = (s) => {
  if (s.kurgu === 1) { const W = 10, H = (2 * (s.a + s.c)) / W, y = (2 * s.a) / W, x = W - (2 * s.b) / H; return yuv(alan([x, y], [0, H], [0, 0]), 4); }
  if (s.kurgu === 2) { const [p, h] = U3[s.i - 1], a = p + s.d, c = p - s.d; return yuv(uz([0, 0], [(a + c) / 2, h]), 4); }
  if (s.kurgu === 3) { const r = Math.PI / 180, T = 360 - s.c - s.d, al = T * 0.45, be = T - al, P = kes([0, 0], [Math.cos((al / 2) * r), Math.sin((al / 2) * r)], [1, 0], [1 - Math.cos((be / 2) * r), Math.sin((be / 2) * r)]), u = [-P[0], -P[1]], v = [1 - P[0], -P[1]]; return yuv(Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) / r, 4); }
  if (s.kurgu === 4) return yuv(alan([0, 0], orta([s.a, 0], [s.c, s.h]), [0, s.h]), 4);
  for (let n = 3; n < 100; n++) if (Math.abs((180 * (2 * n - 2)) / (2 * n) - (180 * (n - 2)) / n - 180 / s.n) < 1e-9) return n;
};
S["mat-11-dortgen-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const sn = s.s / 5, cs = Math.sqrt(1 - sn * sn), g = [cs, sn], n = [sn, -cs]; const K = (y, t) => { const a = [0, y], c = [n[0] * t, n[1] * t]; return kes(a, [1, y], c, [c[0] + g[0], c[1] + g[1]]); }; return yuv(alan(K(0, 0), K(0, s.q), K(s.p, s.q), K(s.p, 0)), 4); }
  if (s.kurgu === 2) return yuv(kes([0, 0], [1.3, s.h], [s.a, 0], [1.3 + s.c, s.h])[1], 4);
  if (s.kurgu === 3) { const A = [0, 0], B = [s.a, 0], D = [2, 7], C = [2 + s.c, 7], O = kes(A, C, B, D), q = [O[0] + 1, O[1]]; return yuv(uz(kes(O, q, A, D), kes(O, q, B, C)), 4); }
  if (s.kurgu === 4) { const [a, b] = KT[s.i - 1], e = kok((x) => uz([x, 0], [0, 0]) - uz([x, 0], [a, b]), 0, a), g = kok((x) => uz([x, b], [0, 0]) - uz([x, b], [a, b]), 0, a); return yuv(uz([e, 0], [g, b]), 4); }
  const O = [0, 0], A = [-s.a, 0], C = [s.b, 0], B = [0, -2], D = [0, (2 * s.c) / s.b]; return yuv(alan(A, B, C, D), 4);
};
S["yazili-mat-11-dortgen-saha"] = { parts: {
  0: (s) => yuv([() => alan([s.g * s.n, 0], [s.g * s.m, 0], [s.g * s.m, s.g * s.n], [s.g * s.n, s.g * s.n]), () => 360 / s.n, () => { const [p, h] = U3[s.i - 1]; return uz([s.c + p, 0], [s.c, h]); }, () => alan([0, 0], [s.p, 0], [5, s.h]), () => { const [p, q] = U3[s.i - 1]; return uz([p * s.n, 0], [0, q * s.n]); }][s.kurgu - 1](), 4),
  1: (s) => yuv([() => { let e = 1; for (let k = 1; k <= s.g * s.n; k++) if ((s.g * s.m) % k === 0 && (s.g * s.n) % k === 0) e = k; return e; }, () => (180 * (s.n - 2)) / s.n, () => { const [p, h] = U3[s.i - 1]; return alan([0, 0], [s.c + p, 0], [s.c, h], [0, h]); }, () => alan([s.p, 0], [s.a, 0], [s.a + 5, s.h], [5, s.h]), () => { const [p, q] = U3[s.i - 1], c2 = (p * p + q * q) * s.n * s.n; return Math.sqrt(c2 - 4 * alan([0, 0], [p * s.n, 0], [0, q * s.n])); }][s.kurgu - 1](), 4),
  2: (s) => yuv([() => { let e = 1; for (let k = 1; k <= s.g * s.n; k++) if ((s.g * s.m) % k === 0 && (s.g * s.n) % k === 0) e = k; return (s.g * s.m * s.g * s.n) / (e * e); }, () => { let t = 0; for (let i = 1; i < s.n; i++) t += (s.s / 2) * s.k; return t; }, () => { const [p, h] = U3[s.i - 1]; return alan([0, 0], [s.c + p, 0], [s.c, h], [0, h]) * s.L; }, () => kok((x) => alan([x, 0], [s.a, 0], [s.a + 5, s.h], [5, s.h]) - s.k * alan([0, 0], [x, 0], [5, s.h]), 0, s.a), () => { const [p, q] = U3[s.i - 1]; return 4 * alan([0, 0], [p * s.n, 0], [0, q * s.n]); }][s.kurgu - 1](), 4),
} };
module.exports = S;
