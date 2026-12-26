// Matematik · questions/matematik-11-veri-analiz.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// ölçümler tek tek kurulur; doğru, artıklar ve katsayılar veriden sayısal hesaplanır
const ort = (l) => l.reduce((a, b) => a + b, 0) / l.length;
const egim = (P) => { const X = ort(P.map((p) => p[0])), Y = ort(P.map((p) => p[1])); let a = 0, b = 0; for (const [x, y] of P) { a += (x - X) * (y - Y); b += (x - X) ** 2; } return [a / b, X, Y]; };
const tah = (P, x) => { const [m, X, Y] = egim(P); return Y + m * (x - X); };
const L = (m, n) => (x) => m * x + n;
S["mat-11-veri-okuma-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => L(s.m, s.n)(x) - s.Y, 0, 500), 4);
  if (s.kurgu === 2) { for (let z = 0; z < 200; z++) if (ort([s.a, s.b, z, s.c, s.e]) === s.M) return z; return NaN; }
  if (s.kurgu === 3) { const l = [0.2, 0, 0.45, 0.3, 0.7, 0.55, 1, 0.8].map((t) => s.k * (s.a + t * s.g)); return yuv(Math.max(...l) - Math.min(...l), 6); }
  if (s.kurgu === 4) { let y = 0; for (let i = 0; i < 12 * s.k; i++) y += s.m; return y; }
  return Math.abs(0 - [s.r1, -s.r2, s.r3, s.r4].reduce((a, b) => a + b, 0));
};
S["mat-11-veri-analiz-orta"] = (s) => {
  if (s.kurgu === 1) { const l = [...Array(s.a).fill(1), ...Array(s.b).fill(-1), ...Array(s.c).fill(1), ...Array(s.d).fill(-1)]; return ort(l); }
  if (s.kurgu === 2) return yuv(kok((x) => s.n - s.m * (s.t + x), 0, 300), 4);
  if (s.kurgu === 3) return L(s.b, s.a + s.h)(s.x) - L(s.p, s.a)(s.x);
  if (s.kurgu === 4) return yuv(ort([...Array(s.n).fill(s.M), s.Z]), 6);
  return yuv(tah([[s.x1, s.y1], [s.x2, s.y2]], 0), 6);
};
S["mat-11-veri-analiz-zor"] = (s) => {
  if (s.kurgu === 1) { const X = s.A / s.n, Y = s.B / s.n; return yuv((s.D / s.n - X * Y) / (s.C / s.n - X * X), 6); }
  if (s.kurgu === 2) { const x = [-s.d, 0, s.d], y = [-s.p, -s.q, s.p + s.q].map((t) => t * s.k); let a = 0, b = 0, c = 0; for (let i = 0; i < 3; i++) { a += x[i] * y[i]; b += x[i] ** 2; c += y[i] ** 2; } return a / Math.sqrt(b * c); }
  if (s.kurgu === 3) { const P = [3, 1, 4, 1, 5].map((y, i) => [(i + 1) * s.d, y]), Q = P.map((p) => [...p]); Q[4][1] += s.k; return yuv(egim(Q)[0] - egim(P)[0], 6); }
  if (s.kurgu === 4) { const g = L(s.m, s.n), y = [g(1) + s.a, g(2) - s.b, g(3) + s.c], kt = (h) => y.reduce((t, w, i) => t + (w - h(i + 1)) ** 2, 0); return Math.min(kt(g), kt(L(s.m, s.n + s.h))); }
  return yuv(tah([[s.X, s.Y], [s.x0, s.m * s.x0 + s.c]], s.P), 5);
};
const V5 = (s) => [0, 1, 2, 3, 4].map((i) => [s.x0 + i, s.y0 + s.b * (i - 2) + s.e * [1, -2, 2, -2, 1][i]]);
S["yazili-mat-11-veri-analiz"] = { parts: {
  0: (s) => (s.kurgu === 1 ? L(-s.m, s.n)(s.a) : s.kurgu === 2 ? L(s.m, s.n)(s.x) : s.kurgu === 3 ? L(-s.m, s.p)(s.t) : s.kurgu === 4 ? L(-s.m, s.T)(s.h) : ort(V5(s).map((p) => p[1]))),
  1: (s) => (s.kurgu === 1 ? L(-s.m, s.n)(30) - L(-s.m, s.n)(30 + s.k) : s.kurgu === 2 ? s.m * s.x + s.n + s.r - L(s.m, s.n)(s.x) : s.kurgu === 3 ? yuv(kok((x) => L(-s.m, s.p)(x) - (s.p - s.m * s.z), 0, 50), 4) : s.kurgu === 4 ? L(-s.m, s.T)(0) - L(-s.m, s.T)(s.k) : yuv(egim(V5(s))[0], 6)),
  2: (s) => (s.kurgu === 1 ? yuv(kok((x) => L(-s.m, s.n)(x) - (s.n - s.m * s.z), 0, 150), 4) : s.kurgu === 2 ? yuv(kok((x) => L(s.m, s.n)(x) - (s.m * s.t + s.n), 0, 90), 4) : s.kurgu === 3 ? yuv(60 * kok((x) => L(-s.m, s.p)(x) - s.p + 1, 0, 5), 4) : s.kurgu === 4 ? yuv(kok(L(-s.m, s.T), 0, 20), 4) : yuv(tah(V5(s), s.x0 + 2 + s.P), 5)),
} };
module.exports = S;
