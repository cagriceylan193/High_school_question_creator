// Matematik · questions/matematik-12-limit-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// limitler, değişken sınıra çok yaklaştırılarak ya da toplamlar uzun süre toplanarak bulunur; tam sayılar tek tek sayılır
const say = (g, a, b) => { let n = 0; for (let x = a; x <= b; x++) if (g(x)) n++; return n; };
const yak = (g, a, h = 1e-4) => (g(a + h) + g(a - h)) / 2;
const seri = (a, q, n = 400) => { let t = 0; for (let i = 0; i < n; i++) { t += a; a *= q; } return t; };
S["mat-12-limit-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let i = 0; i <= 40000; i++) { const x = i / 1000; if (s.a - s.k * x >= 0 && x - s.b >= 0) n++; } return yuv((n - 1) / 1000, 2); }
  if (s.kurgu === 2) return yuv(seri(s.m / 100, 0.01, 12), 9);
  if (s.kurgu === 3) return yuv(yak((x) => s.k * Math.sqrt(s.a * x + s.c * s.c - s.a * s.p), s.p), 3);
  if (s.kurgu === 4) { const u = (x) => s.p + (x > 1 ? s.d : 0) + (x > 2 ? s.e : 0) + (x > 3 ? s.g : 0); return u(s.k + 1e-6) - u(s.k - 1e-6); }
  return yuv(yak((x) => (s.k * x ** 3 - s.m * x * x + s.n * x) / (s.d * x), 0), 4);
};
S["mat-12-limit-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => x * x + s.c, h = (x) => 2 * s.p * x - s.p * s.p + s.c; const a = yak(g, s.p), b = yak(h, s.p); return Math.abs(a - b) < 1e-6 ? yuv((a + b) / 2, 4) : NaN; }
  if (s.kurgu === 2) return Math.floor(kok((x) => x ** 3 + s.b * x - s.n ** 3 - s.b * s.n - s.t, 0, 50));
  if (s.kurgu === 3) { const h = 1e7, A = (s.a * h) / 2, U = s.a + 2 * Math.hypot(h, s.a / 2); return yuv((2 * A) / U, 3); }
  if (s.kurgu === 4) return yuv(yak((x) => (s.k / s.a - s.k / x) / (x - s.a), s.a), 7);
  return say((b) => b * b - 4 * s.c < 0, -100, 100);
};
S["mat-12-limit-atolye-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(seri(s.a * s.a, -0.5), 4);
  if (s.kurgu === 2) { const f = (x) => s.L * (x - s.a) + 3 * (x - s.a) ** 2; return yuv(yak((x) => ((x + s.c) * f(x)) / (x * x - s.a * s.a), s.a), 4); }
  if (s.kurgu === 3) return yuv(seri(s.d, 1 / s.k), 4);
  if (s.kurgu === 4) { const r = s.a * 1e-3, x = (r * r) / (2 * s.a), y = Math.sqrt(r * r - x * x); return yuv((r * x) / (r - y), 3); }
  for (let x = 1; ; x++) if (s.N * (s.a * x + s.a * s.c + s.d - s.a * (x + s.c)) < x + s.c) return x;
};
// kar tanesi: kenar ve alan adım adım
const kar = (s, n) => { let k = 3, L = 9 * s.k, A = s.A, e = s.A; for (let i = 0; i < n; i++) { e /= 9; A += k * e; k *= 4; L /= 3; } return { k, L, A }; };
const foto = (s) => (h) => (2 * s.a * h + h * h) / h, pil = (s) => (n) => s.a + (s.b * s.k) / (n + s.k), uy = (h) => h / (2 * (1 + h));
S["yazili-mat-12-limit-atolye"] = { parts: {
  0: (s) => yuv([() => kar(s, 2).k * kar(s, 2).L, () => foto(s)(s.k), () => (8 * s.r) / 2 / 2, () => pil(s)(s.t * s.k), () => uy(s.k)][s.kurgu - 1](), 9),
  1: (s) => yuv([() => kar(s, s.n).k, () => foto(s)(1e-6), () => 3 * [0, 1, 2].reduce((t, i) => t + (8 * s.r) / 2 ** i, 0), () => pil(s)(1e10), () => 100 * uy(1e9)][s.kurgu - 1](), 4),
  2: (s) => yuv([() => kar(s, 200).A, () => { const h = kok((x) => foto(s)(x) - 2 * s.a - s.z, 0.01, 50); return (s.a + h) ** 2 - s.a ** 2; }, () => seri(24 * s.r, 0.5), () => kok((n) => pil(s)(n) - s.a - s.b / s.m, 0, 1e5), () => kok((h) => uy(h) - s.z / 100, 0, 1000)][s.kurgu - 1](), s.kurgu === 5 ? 8 : 4),
} };
module.exports = S;
