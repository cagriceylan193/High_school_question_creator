// Matematik · questions/matematik-11-denklem-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// kökler ikiye bölme ve tarama ile, tam sayılar tek tek denenerek bulunur
const say = (g, a, b) => { let n = 0; for (let x = a; x <= b; x++) if (g(x)) n++; return n; };
const tum = (g, a, b, n = 6007) => { const l = []; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; if (g(p) * g(q) < 0) l.push(kok(g, p, q)); } return l; };
const son = (l) => l[l.length - 1];
S["mat-11-denklem-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(son(tum((x) => (x - s.a) ** 2 - s.b * s.b, -60.0131, 60.0177)), 3);
  if (s.kurgu === 2) return yuv(enBuyuk((x) => -(x + s.p) * (x - s.q), -s.p, s.q), 2);
  if (s.kurgu === 3) { for (let c = 1; ; c++) if ((2 * s.k) ** 2 - 4 * (s.m + c) === 0) return c; }
  if (s.kurgu === 4) return yuv(kok((x) => x * x + s.b * x - s.n * (s.n + s.b), 0, 100), 3);
  return yuv(kok((t) => 5 * s.v0 * t + 5 * t * t - 5 * s.v0 * s.t - 5 * s.t * s.t, 0, 60), 3);
};
S["mat-11-denklem-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const l = []; for (let x = -100; x <= 100; x++) if (x * x - (s.a + s.b) * x + s.a * s.b === 0 && x * x - (s.a + s.c) * x + s.a * s.c === 0) l.push(x); return l.length === 1 ? l[0] : NaN; }
  if (s.kurgu === 2) return yuv(kok((w) => (s.p + s.x) * (s.q + s.x) - w * (s.p + s.x) - w * (s.q + s.x) + w * w - s.p * s.q, 0, s.q + s.x), 3);
  if (s.kurgu === 3) { const D = Math.sqrt(s.S * s.S - 4 * s.P), a = (s.S + D) / 2, b = (s.S - D) / 2; return yuv(a / b + b / a, 8); }
  if (s.kurgu === 4) return yuv(kok((x) => x + s.k * Math.sqrt(x) - s.n * s.n - s.k * s.n, 0, 2000), 3);
  for (let x = 1; ; x++) { const a = s.g * x, b = a * x; if (s.g + a + b === s.g * (1 + s.x + s.x * s.x)) return x; }
};
S["mat-11-denklem-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const T = s.r + s.r * s.r + s.d; for (let a = 1; a < T; a++) if (T - a === a * a + s.d) return a * (T - a); }
  if (s.kurgu === 2) { const L = s.p + s.q; return yuv(son(tum((x) => (x * s.k * L * (L - x)) / L - s.k * s.p * s.q, 0.0031, L - 0.0017)), 3); }
  if (s.kurgu === 3) return say((x) => (x - s.a) * (x - s.a - s.w) <= 0 && (x - s.a - s.c) * (x - s.a - s.c - s.e) > 0, -60, 60);
  if (s.kurgu === 4) { const N = s.n * (s.n + 1) * (s.n + 2) * (s.n + 3); for (let x = 1; ; x++) if (x * (x + 1) * (x + 2) * (x + 3) === N) return x; }
  const g = (x) => s.k * x * x + s.c - 2 * s.k * s.p * x, x = enBuyuk((t) => -g(t), -10, 10); return yuv(g(x), 3);
};
const H = (n) => { let t = 1; for (let i = 2; i <= n; i++) t += 6 * (i - 1); return t; }, kab = (s) => (x) => (x * x) / s.k + s.c, su = (s) => (x) => s.k * s.z * s.z - (x - s.k * s.j) ** 2 / s.k;
const ind = (s) => kok((x) => s.P * (1 - x / 100) ** 2 - (s.P * (100 - s.x) ** 2) / 1e4, 0, 100);
S["yazili-mat-11-denklem-atolye"] = { parts: {
  0: (s) => yuv([() => H(s.n), () => kab(s)(s.a), () => ind(s), () => { const l = [s.m - s.k, s.m + s.k]; return (l[1] - l[0]) ** 2; }, () => su(s)(0)][s.kurgu - 1](), 3),
  1: (s) => yuv([() => { for (let n = 1; ; n++) if (H(n) === 3 * s.m * s.m - 3 * s.m + 1) return n; }, () => { const l = tum((x) => kab(s)(x) - kab(s)(s.a), -200.013, 200.017); return l[1] - l[0]; }, () => s.P - (s.P * ind(s)) / 100, () => son(tum((x) => x * x - 2 * s.m * x + s.m * s.m - s.k * s.k, -60.0131, 60.0177)), () => su(s)(enBuyuk(su(s), 0, 60))][s.kurgu - 1](), 3),
  2: (s) => yuv([() => H(s.k) - H(s.k - 1), () => kab(s)(s.L) - kab(s)(0), () => 100 * (1 - (1 - ind(s) / 100) ** 2), () => kok((m) => m - Math.sqrt(s.k * s.k) - s.t, 0, 100), () => son(tum(su(s), 0.0013, 90.0017))][s.kurgu - 1](), 3),
} };
module.exports = S;
