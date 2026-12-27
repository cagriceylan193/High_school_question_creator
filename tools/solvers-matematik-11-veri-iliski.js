// Matematik · questions/matematik-11-veri-iliski.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// ölçümler tek tek kurulup toplanır; doğru, en küçük kareler hesabı ya da iki noktadan bulunur
const ort = (l) => l.reduce((a, b) => a + b, 0) / l.length;
const ekk = (P) => { const X = ort(P.map((p) => p[0])), Y = ort(P.map((p) => p[1])); let a = 0, b = 0; for (const [x, y] of P) { a += (x - X) * (y - Y); b += (x - X) ** 2; } return (x) => Y + (a / b) * (x - X); };
const L = (m, n) => (x) => m * x + n;
S["mat-11-serpme-okuma-kolay"] = (s) => {
  if (s.kurgu === 1) return L(s.m, s.n)(s.x);
  if (s.kurgu === 2) return ort([s.a, s.b, s.c, s.d, s.e]);
  if (s.kurgu === 3) { const g = ekk([[s.x1, s.y1], [s.x2, s.y2]]); return yuv(g(8) - g(7), 6); }
  if (s.kurgu === 4) return s.n - (s.n - s.k);
  return Math.abs(s.g - L(s.m, s.n)(s.x));
};
S["mat-11-egilim-dogrusu-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(ekk([[s.x1, s.y1], [s.x2, s.y2]])(s.x), 5);
  if (s.kurgu === 2) return ekk([[s.X - 1, s.Y - s.m], [s.X + 1, s.Y + s.m]])(s.X + s.p);
  if (s.kurgu === 3) return ort([s.q + s.e, s.q + s.m * s.d - s.e, s.q + 2 * s.m * s.d - s.e, s.q + 3 * s.m * s.d + s.e]);
  if (s.kurgu === 4) return yuv(kok((x) => L(s.m1, s.n1)(x) - L(s.m2, s.n2)(x), 0, 200), 4);
  const g = (x) => (s.b * x + s.a * s.n) / s.a; return yuv(g(3 + s.k) - g(3), 6);
};
S["mat-11-veri-iki-adim-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((o) => o * (s.n - 1) + s.z - s.n * s.M, -500, 500), 4);
  if (s.kurgu === 2) return yuv(ekk([0, 1, 2].map((i) => [s.x + i * s.d, s.c + s.b * (s.x + i * s.d) + [1, -2, 1][i]]))(s.P), 5);
  if (s.kurgu === 3) return [s.e1, -s.e2, s.e3].map((e, i) => s.m * (s.a + i) + s.n + e - L(s.m, s.n)(s.a + i)).reduce((t, e) => t + e * e, 0);
  if (s.kurgu === 4) return yuv(ort([...Array(s.nA).fill(s.A), ...Array(s.nB).fill(s.B)]), 5);
  const g = L(s.m, s.n); return g(s.p) * s.q + s.r - g(s.Q);
};
S["yazili-mat-11-veri-inceleme"] = { parts: {
  0: (s) => (s.kurgu === 1 ? L(s.m, s.n)(s.p) : s.kurgu === 2 ? (s.n + 10 * s.b - s.n) / 10 : s.kurgu === 3 ? ort([s.c + s.b * s.x0 + 1, s.c + s.b * (s.x0 + 1) - 2, s.c + s.b * (s.x0 + 2) + 1]) : s.kurgu === 4 ? L(-s.m, s.n)(s.x) : Array(s.n).fill(s.Y).reduce((a, b) => a + b, 0)),
  1: (s) => { if (s.kurgu === 1) return L(s.m, s.n)(5) - L(s.m, s.n)(3); if (s.kurgu === 2) return ekk([[20, s.n], [30, s.n + 10 * s.b]])(s.T); if (s.kurgu === 3) { const g = ekk([0, 1, 2].map((i) => [s.x0 + i, s.c + s.b * (s.x0 + i) + [1, -2, 1][i]])); return yuv(g(5) - g(4), 6); } if (s.kurgu === 4) return L(-s.m, s.n)(2) - L(-s.m, s.n)(5); return ekk([[s.X - 1, s.Y - s.m], [s.X + 1, s.Y + s.m]])(0); },
  2: (s) => { if (s.kurgu === 1) return Math.abs(s.m * s.p + s.n + s.g - L(s.m, s.n)(s.p)); if (s.kurgu === 2) return yuv(kok((x) => ekk([[20, s.n], [30, s.n + 10 * s.b]])(x) - (28 * s.b + s.a), 0, 60), 4); if (s.kurgu === 3) return yuv(ekk([0, 1, 2].map((i) => [s.x0 + i, s.c + s.b * (s.x0 + i) + [1, -2, 1][i]]))(s.P), 6); if (s.kurgu === 4) { for (let x = 0; x < 60; x++) if (L(-s.m, s.n)(x) === s.n - s.m * s.k) return x; } return ekk([[s.X - 1, s.Y - s.m], [s.X + 1, s.Y + s.m]])(s.X + s.d); },
} };
module.exports = S;
