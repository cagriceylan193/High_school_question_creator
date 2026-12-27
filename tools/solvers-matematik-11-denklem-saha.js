// Matematik · questions/matematik-11-denklem-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// kökler ikiye bölmeyle, tam sayı koşulları tek tek denemeyle bulunur
const DK = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [20, 21, 29], [10, 24, 26], [15, 20, 25], [16, 30, 34]];
const say = (a, b, g) => { let n = 0; for (let x = a; x <= b; x++) if (g(x)) n++; return n; };
const kokler = (b, c) => { const g = (x) => x * x + b * x + c, t = -b / 2; return [kok(g, t - 3000, t), kok(g, t, t + 3000)]; };
S["mat-11-denklem-saha-kolay"] = (s) => {
  if (s.kurgu === 1) { for (let m = 0; m < 999; m++) if (4 * s.p * s.p === 4 * m) return m; }
  if (s.kurgu === 2) { const g = (x) => s.k * x * x - s.k * s.a * s.a; return yuv(kok(g, 0, 500) - kok(g, -500, 0), 4); }
  if (s.kurgu === 3) { for (let b = 0; b < 200; b++) { const c = s.p * s.p * -1 + b * s.p; if (s.q * s.q - b * s.q + c === 0) return b; } }
  if (s.kurgu === 4) { for (let x = 1; x < 200; x++) if (x * x === x + s.n * (s.n - 1)) return x; }
  return say(-50, 100, (x) => (x - s.a) * (x - s.a - s.d) < 0);
};
S["mat-11-denklem-saha-orta"] = (s) => {
  if (s.kurgu === 1) { let e = 0; for (let m = 0; m < 9999; m++) if ((2 * s.a * s.p) ** 2 - 4 * s.a * m > 0) e = m; return e; }
  if (s.kurgu === 2) return say(-50, 100, (x) => x !== s.a + s.d && (x - s.a) / (x - s.a - s.d) <= 0);
  if (s.kurgu === 3) { const l = []; for (let x = -50; x <= 50; x++) if (x ** 4 - (s.p ** 2 + s.q ** 2) * x * x + s.p ** 2 * s.q ** 2 === 0) l.push(x); return Math.max(...l) - Math.min(...l); }
  if (s.kurgu === 4) { const D = s.w * s.w + s.h * s.h, A = s.w * s.h; for (let a = 1; a < 99; a++) for (let b = 1; b <= a; b++) if (a * b === A && a * a + b * b === D) return 2 * (a + b); }
  return yuv(kok((r) => r * (r + s.t) - s.u * (s.u + s.t), 0, 500), 4);
};
S["mat-11-denklem-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, b] = kokler(-(s.p ** 2 + s.q ** 2), (s.p * s.q) ** 2); return yuv(Math.sqrt(a) + Math.sqrt(b), 4); }
  if (s.kurgu === 2) { const [, x] = kokler(-s.m, s.n); return yuv(x ** 2 + s.n ** 2 / x ** 2, 3); }
  if (s.kurgu === 3) return say(-300, 300, (m) => { const t = -m / 2; return t * t + m * t + s.c > 0; });
  if (s.kurgu === 4) { const D = (s.n * s.n - s.c * s.c) / s.m, T = (2 * s.n) / s.m; return yuv(kok((v) => D / (v - s.c) + D / (v + s.c) - T, s.c + 1e-6, 999), 4); }
  const S2 = -(2 * s.a + s.d), P = s.a * (s.a + s.d), [a, b] = kokler(S2, P), g = (x) => x * x + S2 * x + P, t = enBuyuk((x) => -g(x), a, b); return yuv(((b - a) * -g(t)) / 2, 3);
};
S["yazili-mat-11-denklem-saha"] = { parts: {
  0: (s) => yuv([() => s.t * (4 * s.k - s.t - s.t), () => 5 * s.T * s.t - 5 * s.t ** 2, () => { const C = (s.n * (s.n - s.k) * s.e) / s.k; for (let n = s.k + 1; n < 999; n++) if (Math.abs(C / (n - s.k) - C / n - s.e) < 1e-9) return n; }, () => { let t = 0; for (let i = 1; i <= s.a; i++) t += i; return t; }, () => { const [a, b, c] = DK[s.i - 1]; return kok((v) => Math.hypot(v, v + b - a) - c, 0, 200); }][s.kurgu - 1](), 4),
  1: (s) => yuv([() => kok((x) => x * (4 * s.k - 2 * x) - (s.k - s.e) * (2 * s.k + 2 * s.e), s.k, 2 * s.k), () => { const g = (t) => 5 * s.T * t - 5 * t * t - 5 * s.p * (s.T - s.p); return kok(g, s.T / 2, s.T) - kok(g, 0, s.T / 2); }, () => (s.n * (s.n - s.k) * s.e) / s.k / s.n, () => { let n = 0, t = 0; while (t < (s.n * (s.n + 1)) / 2) t += ++n; return n; }, () => { const [a, b] = DK[s.i - 1]; return a * s.t + b * s.t; }][s.kurgu - 1](), 4),
  2: (s) => yuv([() => { const g = (x) => x * (4 * s.k - 2 * x); return g(enBuyuk(g, 0, 2 * s.k)); }, () => { const g = (t) => 5 * s.T * t - 5 * t * t; return g(enBuyuk(g, 0, s.T)); }, () => (s.n * (s.n - s.k) * s.e) / s.k / (s.n - s.k), () => { let k = (s.n * (s.n + 1)) / 2 + s.c, i = 1; while (k >= i) k -= i++; return k; }, () => { const [a, b] = DK[s.i - 1], T = s.t + s.g; return Math.hypot(a * T, b * T); }][s.kurgu - 1](), 3),
} };
module.exports = S;
