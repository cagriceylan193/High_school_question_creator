// Matematik · questions/matematik-12-polinom-uc.js için bağımsız çözümler: eğriler sayısal olarak taranır; dönüm noktaları
// türevin işaret değişiminden, çözüm sayıları kesişimlerden, eşitsizlikler tam sayılar tek tek denenerek bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Math.sign(g(a)) === Math.sign(g(m))) a = m; else b = m; } return (a + b) / 2; };
const kokler = (g, lo = -60, hi = 60, n = 24000) => { const out = []; let xp = lo, yp = g(lo);
  for (let i = 1; i <= n; i++) { const x = lo + ((hi - lo) * i) / n, y = g(x); if (y === 0) out.push(x); else if (yp !== 0 && Math.sign(y) !== Math.sign(yp)) out.push(kok(g, xp, x)); xp = x; yp = y; }
  out.sort((a, b) => a - b); return out.filter((x, i) => i === 0 || x - out[i - 1] > 1e-3); };
const tamSay = (L, R, k) => { let n = 0; for (let x = L; x <= R; x++) if (k(x)) n++; return n; };
const P3 = (a, r1, r2, r3) => (x) => a * (x - r1) * (x - r2) * (x - r3);
const Q4 = (t, c) => (x) => 0.5 * (x * x - 4) * (x * x - 4) + t * x + c;
// dört çözüm için tam sayı k: en küçük iki uçtan büyüğü ile tepe arası (uç değerler verildiği gibi)
const dortluK = (dipler, tepe) => tamSay(Math.ceil(Math.max(...dipler)) - 5, Math.floor(tepe) + 5, (k) => k > Math.max(...dipler) && k < tepe);

S["mat-12-polinom-uc-kolay"] = (s) => {
  if (s.kurgu === 1) { const r = [-3.4, -2, -0.6, 0.8, 2.2, 3.6].slice(0, s.t + 1), fn = (x) => r.reduce((p, q) => p * (x - q), 1), d = (x) => (fn(x + 1e-6) - fn(x - 1e-6)) / 2e-6, don = kokler(d, -4.2, 4.4).length; return don + 1; }
  if (s.kurgu === 2) { let best = -Infinity; for (let x = -50; x <= 50; x++) if (P3(-1, s.r1, s.r2, s.r3)(x) > 0) best = x; return best; }
  if (s.kurgu === 3) return tamSay(-50, 50, (x) => -(x - s.r1) * (x - s.r2) * (x - s.r3) * (x - s.r4) >= 0);
  if (s.kurgu === 4) { const fn = Q4(s.t, s.c), d = (x) => fn(x + 1e-6) - fn(x - 1e-6), kr = kokler(d, -4, 4).map(fn), k = s.b === 4 ? (Math.max(kr[0], kr[2]) + kr[1]) / 2 : kr[1] + s.j; return kokler((x) => fn(x) - k, -6, 6).length; }
  return s.k + (s.c === 1 ? 1 : 2);
};
S["mat-12-polinom-uc-orta"] = (s) => {
  if (s.kurgu === 1) return tamSay(s.L, s.R, (x) => (x - s.p) * (x - s.q1) * (x - s.q2) < 0);
  if (s.kurgu === 2) { for (let x = 1; x < 1000; x++) if (2 * x ** 3 - s.A * x * x > x ** 3 + s.B) return x; return NaN; }
  if (s.kurgu === 3) return dortluK([s.m1, s.m1 + s.d1], s.M);
  if (s.kurgu === 4) return s.c1 + s.c2 + 1;
  const P = (x) => s.a * x ** 3 + s.b * x * x + s.c; return Math.round(P(1000) / 1e9);
};
S["mat-12-polinom-uc-zor"] = (s) => {
  if (s.kurgu === 1) { for (let x = 1; x < 1000; x++) if (x ** 4 - s.A * x ** 3 > s.B * x * x) return x; return NaN; }
  if (s.kurgu === 2) return tamSay(Math.floor(s.m) - 5, s.M1 + 5, (k) => k > s.m && k < Math.min(s.M1, s.M1 - s.d1));
  if (s.kurgu === 3) return tamSay(s.L, s.R, (x) => (x - s.q1) * (x - s.q2) !== 0 && (x - s.p) / ((x - s.q1) * (x - s.q2)) >= 0);
  if (s.kurgu === 4) { const fn = (x) => x ** 3 - 3 * s.p * x, h = fn(-Math.sqrt(s.p)); return tamSay(-Math.ceil(h) - 3, Math.ceil(h) + 3, (k) => kokler((x) => fn(x) - k, -30, 30).length === 3); }
  const P = (x) => s.a * x ** 3 + s.b * x * x + s.c; return Math.round((P(1000) - s.a * 1e9) / 1e6);
};
S["yazili-mat-12-polinom-uc"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return P3(-1, s.r1, s.r2, s.r3)(0);
    if (s.kurgu === 2) return dortluK([s.m1, s.m1 + s.d1], s.M);
    if (s.kurgu === 3) return yuv(s.A ** 3 + s.B - (2 * s.A ** 3 - s.A * s.A * s.A));
    if (s.kurgu === 4) return s.c;
    return tamSay(s.L, s.R, (x) => (x - s.p) * (x - s.q1) * (x - s.q2) < 0);
  },
  1: (s) => {
    if (s.kurgu === 1) { let best = -Infinity; for (let x = -50; x <= 50; x++) if (P3(-1, s.r1, s.r2, s.r3)(x) > 0) best = x; return best; }
    if (s.kurgu === 2) return tamSay(s.m1 - 3, s.m1 + s.d1 + 3, (k) => k > s.m1 && k < s.m1 + s.d1);
    if (s.kurgu === 3) { const x = s.A + 1; return 2 * x ** 3 - s.A * x * x - (x ** 3 + s.B); }
    if (s.kurgu === 4) return Math.round((s.a * 1e9 + s.b * 1e6 + s.c) / 1e9);
    return tamSay(s.L, s.R, (x) => (x - s.q1) * (x - s.q2) !== 0 && (x - s.p) / ((x - s.q1) * (x - s.q2)) >= 0);
  },
  2: (s) => {
    if (s.kurgu === 1) return tamSay(s.r1 + 1, s.r2 - 1, (x) => P3(-1, s.r1, s.r2, s.r3)(x) < 0);
    if (s.kurgu === 2) return s.m1;
    if (s.kurgu === 3) { for (let x = 1; x < 1000; x++) if (2 * x ** 3 - s.A * x * x > x ** 3 + s.B) return x; return NaN; }
    if (s.kurgu === 4) return yuv((s.a * 1e6 + s.b * 1e4 + s.c - s.a * 1e6 - s.c) / 1e4);
    return tamSay(s.L, s.R, (x) => (x - s.q1) * (x - s.q2) === 0);
  },
} };
module.exports = S;
