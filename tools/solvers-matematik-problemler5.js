// Matematik · TYT grafik problemleri ve eşitsizlikler (questions/matematik-problemler5.js) için bağımsız çözümler:
// grafikteki doğrular iki okunur noktadan kurulur, zaman küçük adımlarla ilerletilip eşitlik anı taranır;
// eşitsizlikler tam sayılar tek tek denenerek çözülür.
"use strict";
const S = {};
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) / (x2 - x1)) * (x - x1);
const esitlik = (f, g, a, b, h = 0.001) => { for (let t = a; t <= b; t += h) if (Math.abs(f(t) - g(t)) < h * 50) { let lo = t - h, hi = t + h; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((f(lo) - g(lo)) * (f(m) - g(m)) <= 0) hi = m; else lo = m; } return Math.round(((lo + hi) / 2) * 1e6) / 1e6; } return NaN; };
const say = (k, a = -500, b = 500) => { let n = 0; for (let x = a; x <= b; x++) if (k(x)) n++; return n; };

S["mat-tyt-grafik-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return esitlik(dogru(0, s.V0, s.TA, 0), dogru(0, 0, s.TB, s.VB), 0, s.TA);
  if (k === 2) { const ali = dogru(0, 0, s.t0, s.yA), can = (t) => s.vB * (t - s.t0); return esitlik(ali, can, s.t0 + 0.0005, 50); }
  if (k === 3) { const N = 2 * s.n0, K = dogru(0, s.s1, N, s.s1 + s.b1 * N), M = dogru(0, s.s2, N, s.s2 + s.b2 * N); return esitlik(K, M, 0, 10 * N); }
  if (k === 4) { const y = dogru(0, s.V0, s.d1v, s.V1); for (let d = s.d1v; d <= 100000; d += 1) if (y(d) <= 1e-9) return d - s.d1v; return NaN; }
  const T = dogru(0, s.T0, s.t1, s.T1); return esitlik(T, () => s.T2, 0, 200);
};
S["mat-tyt-esitsizlik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say((x) => s.L < s.a * x + s.b && s.a * x + s.b < s.H);
  if (k === 2) { let en = NaN; for (let x = -500; x <= 500; x++) if (s.b - s.a * x > s.c) en = x; return en; }
  if (k === 3) { let en = -Infinity; for (let x = s.a1 + 1; x < s.a2; x++) for (let y = s.b1 + 1; y < s.b2; y++) en = Math.max(en, x + y); return en; }
  if (k === 4) { let en = Infinity; for (let x = -s.a; x <= s.b; x += 0.5) for (let y = -s.c; y <= s.d; y += 0.5) en = Math.min(en, x * y); return en; }
  let en = 0; for (let n = 0; n <= 1000; n++) if (s.f + s.m * n <= s.p * 10) en = n; return en;
};
module.exports = S;
