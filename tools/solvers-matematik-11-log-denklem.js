// Matematik · questions/matematik-11-log-denklem.js için bağımsız çözümler: sayısal kök bulma, tarama ve sayma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// [lo, hi] aralığındaki bütün işaret değişimlerinin kökleri
const kokler = (g, lo, hi, n = 6000) => { const l = []; let x0 = lo, y0 = g(lo); for (let i = 1; i <= n; i++) { const x = lo + ((hi - lo) * i) / n, y = g(x); if (Number.isFinite(y0) && Number.isFinite(y) && Math.sign(y) !== Math.sign(y0)) l.push(kok(g, x0, x)); x0 = x; y0 = y; } return l; };
const say = (lo, hi, kosul) => { let n = 0; for (let x = lo; x <= hi; x++) if (kosul(x)) n++; return n; };
const lg = (b, x) => Math.log(x) / Math.log(b);
S["mat-11-log-denklem-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => lg(x, (s.r - s.s) * x + s.r * s.s) - 2, 1.0001, 1000), 5);
  if (s.kurgu === 2) { const g = (x) => Math.abs(lg(s.b, x - s.h)) - s.k; const sol = kok(g, s.h + 1e-9, s.h + 1), sag = kok(g, s.h + 1, s.h + 1000); return yuv(sol + sag, 5); }
  if (s.kurgu === 3) return yuv(kok((x) => 1 / lg(s.a, x) + 1 / lg(s.c, x) - 1 / s.k, 1.01, 1e6), 3);
  if (s.kurgu === 4) { const c = s.a + s.w; return say(-100, 200, (x) => x - s.a > 0 && c - x > 0 && lg(1 / s.b, x - s.a) > lg(1 / s.b, c - x) + 1e-9); }
  for (let x = 0; x <= 40; x++) { const alt = [s.b ** x, s.b ** s.c, s.b ** (2 * x)], orta = [alt[0] * alt[1], alt[1] * alt[2]]; if (Math.abs(lg(s.b, orta[0] * orta[1]) - (3 * s.x + 2 * s.c)) < 1e-6) return x; }
};
S["mat-11-log-denklem-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((A) => s.b ** (lg(s.b, A) + s.k) - A - s.d, 1e-6, 1e6), 5);
  if (s.kurgu === 2) { const r = s.b ** s.k; return yuv(kok((x) => s.b ** x - s.q * r * s.b ** -x - (r - s.q), -30, 30), 5); }
  if (s.kurgu === 3) return yuv(kok((x) => lg(s.c, x) - lg(s.c * s.c, x + s.r * (s.r - 1)), 1e-6, 1000), 5);
  if (s.kurgu === 4) return yuv(kok((D) => s.a + 100 * lg(2, (2 * D) / s.W) - (s.a + 100 * s.n), 1e-3, 1e6), 4);
  return say(2, 5000, (x) => lg(x, s.N) > s.k + 1e-12);
};
S["mat-11-log-denklem-zor"] = (s) => {
  if (s.kurgu === 1) { const a = s.a, c = s.a + s.w, F = (x) => lg(s.b, x - a) + lg(s.b, c - x); let n = 0; for (let m = 1; m <= 500; m++) if (kokler((x) => F(x) - lg(s.b, m), a + 1e-7, c - 1e-7, 4001).length === 2) n++; return n; }
  if (s.kurgu === 2) return say(1, 500, (x) => yuv(lg(s.b, x) - s.k, 9) * Math.sign(s.c ** Math.min(x, 300) - s.c ** s.m) <= 0);
  if (s.kurgu === 3) { const p = s.p, q = s.q; const g = (x) => { const t = (p / q) ** x; return q ** (s.i + s.j) * t * t - (p ** s.i * q ** s.j + p ** s.j * q ** s.i) * t + p ** (s.i + s.j); }; const l = kokler(g, -10.0123, 20.0371, 30000); return l.length === 2 ? yuv(l[0] * l[0] + l[1] * l[1], 4) : -1; }
  if (s.kurgu === 4) { const al = kok((x) => s.b ** x + x - s.s, -5, s.s), be = kok((x) => lg(s.b, x) + x - s.s, 1e-9, s.s + 5); return yuv(al + be + s.b ** al + lg(s.b, be), 5); }
  return say(-300, 300, (x) => { const g = x * x - (2 * s.c + s.d) * x + s.c * (s.c + s.d); return g > 0 && lg(1 / s.b, g) >= -s.k - 1e-9; });
};
S["yazili-mat-11-log-denklem"] = { parts: (() => {
  const sinif = (n) => Math.ceil(1 + Math.log2(n) - 1e-9);
  // dikdörtgen: üsler denenerek bulunur
  const dik = (s) => { const A = s.b ** (s.x + s.y), T = s.b ** s.x + s.b ** s.y; for (let x = 1; x <= 20; x++) for (let y = 1; y < x; y++) if (s.b ** x * s.b ** y === A && s.b ** x + s.b ** y === T) return [x, y]; };
  const ev = (N, t) => Math.log2((N * N) / t);
  const T = (s, n) => s.c * n * Math.log2(n);
  return {
    0: (s) => yuv([() => sinif(2 ** s.m), () => { const [x, y] = dik(s); return x + y; }, () => ev(2 ** s.i, 2 ** -s.j), () => { let x = -200; while (!(x + s.a > 0 && x - s.c > 0)) x++; return x; }, () => T(s, 2 ** s.i)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { for (let n = 1; n < 1e5; n++) if (Math.abs(1 + Math.log2(n) - s.p) < 1e-9) return n; }, () => { const [x, y] = dik(s); return s.b ** x - s.b ** y; }, () => kok((m) => ev(2 ** (s.i + s.d), 1 / m) - ev(2 ** s.i, 2 ** -s.j), 1e-3, 1e6), () => kok((x) => Math.sqrt(x + s.a) - (x - s.c), s.c + 1e-9, 1000), () => T(s, 2 ** (s.i * s.j)) / T(s, 2 ** s.i)][s.kurgu - 1](), 3),
    2: (s) => yuv([() => { let n = 0; for (let v = 2; v <= 2 ** s.q; v++) if (sinif(v) === s.q) n++; return n; }, () => dik(s)[0], () => { const t = 2 ** -s.j; return t / kok((u) => ev(2 ** s.i, u) - ev(2 ** s.i, t) - s.e, 1e-9, t); }, () => say(s.c + 1, 2000, (x) => lg(s.b, Math.sqrt(x + s.a)) > lg(s.b, x - s.c) + 1e-12), () => kok((n) => T(s, n) - s.c * s.m * 2 ** s.m, 1.5, 1e7)][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
