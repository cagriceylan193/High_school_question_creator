// Matematik · questions/matematik-11-log-hata.js için bağımsız çözümler: öğrencinin yanlış adımı ve doğru denklem ayrı ayrı kurulur,
// kökler sayısal olarak aranır, tam sayılar tek tek denenip sayılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const E = 1e-9;
const lg = (b, x) => Math.log(x) / Math.log(b);
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const say = (lo, hi, kosul) => { let n = 0; for (let i = lo; i <= hi; i++) if (kosul(i)) n++; return n; };

S["mat-11-log-hata-kolay"] = (s) => {
  if (s.kurgu === 1) { const m = lg(s.b, s.s) + lg(s.b, s.c); return yuv(kok((x) => lg(s.b, x + s.c) - m, -s.c + 1e-9, 1e6), 4); }
  if (s.kurgu === 2) { const M = s.b ** (s.q * lg(s.b, s.b ** s.r)); return yuv(lg(s.b, M / s.b ** s.r), 4); }
  if (s.kurgu === 3) { const x = kok((t) => lg(s.b, t) ** 2 - s.w, 1, 1e18); return yuv(lg(s.b, x * x), 4); }
  if (s.kurgu === 4) { const x = s.b ** (s.W / s.n); return yuv(lg(s.b ** s.n, x), 4); }
  { const Q = kok((q) => lg(s.b, s.P + q) - s.r, 1e-9, 1e6); return yuv(s.b ** (lg(s.b, s.P) + lg(s.b, Q)), 3); }
};
S["mat-11-log-hata-orta"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => lg(s.b, (x - s.h) ** 2) - 2 * s.m; return yuv(kok(g, s.h - 1e4, s.h - 1e-7), 4); }
  if (s.kurgu === 2) { let a = null; for (let t = 1; t <= 500; t++) if (say(1, 1000, (x) => x < t + s.b ** s.k - 1e-6) === s.W) a = t; for (let x = -50; x < 1000; x++) if (x - a > 0 && lg(s.b, x - a) < s.k - E) return x; }
  if (s.kurgu === 3) { let m = null; for (let t = 1; t <= 100; t++) if (say(s.a + 1, s.N, (x) => x - s.a >= t) === s.W) m = t; return say(-20, 500, (x) => x - s.a > 0 && lg(1 / s.b, x - s.a) >= lg(1 / s.b, m) - E); }
  if (s.kurgu === 4) { const x = kok((t) => lg(s.b, s.b ** s.m) * lg(s.b, t) - s.R, 1, 1e12); return yuv(lg(s.b, s.b ** s.m * x), 4); }
  return yuv(kok((x) => lg(s.b, x ** s.k) - lg(s.b, x) ** 2, s.b ** 0.5, s.b ** (s.k + 3)), 3);
};
S["mat-11-log-hata-zor"] = (s) => {
  if (s.kurgu === 1) { const d = (s.n * (s.n - 2)) / (s.n - 1), x = kok((t) => lg(s.b, t + (t - d)) - lg(s.b, t) - lg(s.b, t - d), d + 1e-9, 1e4); return yuv(2 * x - d, 6); }
  if (s.kurgu === 2) { const c = s.b ** s.n; return yuv(kok((t) => lg(s.b, s.b ** t) - lg(s.b, c) - lg(s.b, s.b ** t) / lg(s.b, c) - s.d, 0, 200), 4); }
  if (s.kurgu === 3) { const c = s.a + s.d, B = s.b ** s.k; const ogr = (x) => (x - s.a) * (x - c) <= B + E, dogru = (x) => x - s.a > 0 && x - c > 0 && lg(1 / s.b, x - s.a) + lg(1 / s.b, x - c) >= -s.k - E; return say(-300, 600, (x) => ogr(x) && !dogru(x)); }
  if (s.kurgu === 4) { const q = 2 * s.s - s.p * s.s; const g = (x) => lg(s.b, x) ** 2 - s.p * lg(s.b, x) - q; let en = null; for (let t = -40; t <= 40; t++) if (Math.abs(g(s.b ** t)) < 1e-6) en = s.b ** t; return yuv(en, 4); }
  { for (let m = -20; m <= 30; m++) for (let n = -20; n <= 30; n++) if (s.k * (m + n) === s.W && m + s.k * n === s.C) return s.b ** m; throw new Error("yok"); }
};
S["yazili-mat-11-log-hata"] = { parts: (() => {
  const kokler = (s) => { const g = (x) => x * (x - s.d) - s.b ** s.k; return [kok(g, s.d / 2, 1e7), kok(g, -1e7, s.d / 2)]; };
  const ilk = (s, x) => lg(s.b, x - s.a) - lg(s.b, x - s.c);
  const f1 = (s, x) => lg(1 / s.b, x - s.a) > lg(1 / s.b, s.m * (s.c - x)) + E;
  const tanim = (s, x) => x - s.a > 0 && s.c - x > 0;
  const f = (s, x) => lg(s.b, x) ** 2 - lg(s.b, x ** (2 * s.h)) + s.c;
  const g = (s, x) => lg(s.b, x * x) - lg(s.b, x ** (2 * s.h)) + s.c;
  const enk = (s) => { let lo = -10, hi = 20; const h = (t) => f(s, s.b ** t); for (let i = 0; i < 200; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (h(p) < h(q)) hi = q; else lo = p; } return (lo + hi) / 2; };
  return {
    0: (s) => [() => yuv(kokler(s)[0], 4), () => yuv(kok((t) => t * lg(2, Math.pow(2, s.p) * 2) - s.r, -100, 100), 4), () => say(-100, 200, (x) => tanim(s, x)), () => yuv(f(s, s.b ** s.n) - g(s, s.b ** s.n), 4), () => say(-s.M, s.M, (x) => x !== s.c && (x - s.a) / (x - s.c) > 0)][s.kurgu - 1](),
    1: (s) => [() => yuv(kokler(s)[1], 4), () => yuv(kok((t) => lg(2, Math.pow(2, s.p) * Math.pow(2, t)) - s.r, -10, 100), 4), () => say(-100, 200, (x) => tanim(s, x) && f1(s, x)), () => yuv(f(s, s.b ** enk(s)), 4), () => say(-s.M, s.M, (x) => x - s.a > 0 && x - s.c > 0)][s.kurgu - 1](),
    2: (s) => [() => { const x = kokler(s)[0]; return yuv(lg(s.b, x) - lg(s.b, x - s.d), 4); }, () => { const t = kok((z) => z * lg(2, Math.pow(2, s.p) * 2) - s.r, -100, 100); return yuv(lg(2, Math.pow(2, s.p) * Math.pow(2, t)), 4); }, () => say(-100, 200, (x) => tanim(s, x) && x - s.a > s.m * (s.c - x)), () => yuv(s.b ** enk(s), 4), () => yuv(kok((x) => lg(s.b, (x - s.a) / (x - s.c)) + 1, -1e4, s.a - 1e-9), 4)][s.kurgu - 1](),
  };
})() };
module.exports = S;
