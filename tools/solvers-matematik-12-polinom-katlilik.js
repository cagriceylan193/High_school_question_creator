// Matematik · questions/matematik-12-polinom-katlilik.js için bağımsız çözümler: polinom sayısal olarak taranır; kökler
// işaret değişimi ve değme (yerel uçta sıfır) olarak sayılır, eşitsizlikler tam sayılar tek tek denenerek çözülür,
// katsayılar çarpanlar çarpılarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const carp = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y))); return r; }; // katsayılar küçükten büyüğe
const P3 = (r1, r2, r3) => (x) => (x - r1) * (x - r2) * (x - r3);
const kok = (g, lo, hi) => { let a = lo, b = hi; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Math.sign(g(a)) === Math.sign(g(m))) a = m; else b = m; } return (a + b) / 2; };
// g = 0 denkleminin [lo, hi] aralığındaki farklı kökleri (kesen ve değen)
const kokler = (g, lo = -60, hi = 60, n = 24000) => { const out = []; let xp = lo, yp = g(lo);
  for (let i = 1; i <= n; i++) { const x = lo + ((hi - lo) * i) / n, y = g(x); if (y === 0) out.push(x); else if (yp !== 0 && Math.sign(y) !== Math.sign(yp)) out.push(kok(g, xp, x)); xp = x; yp = y; }
  const h = (hi - lo) / n; for (let i = 1; i < n; i++) { const x = lo + h * i, a = Math.abs(g(x - h)), b = Math.abs(g(x)), c = Math.abs(g(x + h)); if (b <= a && b <= c && b < 1e-6) out.push(x); }
  out.sort((a, b) => a - b); return out.filter((x, i) => i === 0 || x - out[i - 1] > 1e-3); };
const kritik = (fn, lo, hi) => { const d = (x) => (fn(x + 1e-6) - fn(x - 1e-6)) / 2e-6; return kokler(d, lo, hi, 6000); };
const tamSay = (L, R, kosul) => { let n = 0; for (let x = L; x <= R; x++) if (kosul(x)) n++; return n; };

S["mat-12-polinom-katlilik-kolay"] = (s) => {
  if (s.kurgu === 1) return carp(carp([-s.r1, 1], [-s.r1, 1]), [-s.r2, 1])[1];
  if (s.kurgu === 2) return kokler((x) => P3(s.r1, s.r2, s.r3)(x) - s.c).length;
  if (s.kurgu === 3) return tamSay(s.L, s.R, (x) => P3(s.r1, s.r2, s.r3)(x) >= 0);
  if (s.kurgu === 4) return yuv(s.c / ((0 - s.r1) * (0 - 1) * (0 - s.r3) * (0 - s.r4)));
  const deg = [-3, 3].slice(0, s.t), kes = [-1, 1, 4.5].slice(0, s.k), fn = (x) => deg.reduce((p, r) => p * (x - r) * (x - r), 1) * kes.reduce((p, r) => p * (x - r), 1);
  return [...deg, ...kes].reduce((t, r) => t + (Math.sign(fn(r - 0.01)) === Math.sign(fn(r + 0.01)) ? 2 : 1), 0);
};
S["mat-12-polinom-katlilik-orta"] = (s) => {
  if (s.kurgu === 1) return tamSay(s.L, s.R, (x) => (x - s.a1) * (x - s.a1) * (x - s.b1) < 0);
  if (s.kurgu === 2) { const fn = (x) => x * x * x - s.c3 * x + s.d; return yuv(kritik(fn, -10, 10).map(fn).filter((m) => kokler((x) => fn(x) - m).length === 2).reduce((a, b) => a + b, 0)); }
  if (s.kurgu === 3) return tamSay(s.L, s.R, (x) => (x - s.c) * P3(s.r1, s.r2, s.r3)(x) >= 0);
  if (s.kurgu === 4) { for (let t = -50; t <= 50; t++) if (P3(s.r1, s.r2, t)(0) === s.c) return t; return NaN; }
  const h = 2 * s.kp ** 3 + 5; return tamSay(-h, h, (c) => kokler((x) => x * x * x - s.c3 * x + c, -20, 20).length === 3);
};
S["mat-12-polinom-katlilik-zor"] = (s) => {
  if (s.kurgu === 1) { const d = (x) => s.m * x + s.n, P = (x) => P3(s.a1, s.a2, s.a3)(x) + d(x); return yuv(kokler((x) => P(x) - d(x)).reduce((t, x) => t + d(x), 0)); }
  if (s.kurgu === 2) { const a = s.c / (s.p * s.p * s.q * s.q); return yuv(a * (1 - s.p * s.p) * (1 - s.q * s.q)); }
  if (s.kurgu === 3) return tamSay(s.L, s.R, (x) => x !== s.c && ((x - s.a1) * (x - s.b1)) / (x - s.c) >= 0);
  if (s.kurgu === 4) { const P = P3(s.r1, s.r2, s.r3); return kokler((x) => P(x) - s.m).length + kokler((x) => P(x) + s.m).length; }
  const a = s.d / ((1 - s.r) * (1 - s.r)); return yuv(a * (s.r + 2) * 4);
};
S["yazili-mat-12-polinom-katlilik"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(s.c / (s.r1 * s.r1 * (0 - s.r2)));
    if (s.kurgu === 2) { const fn = (x) => x * x * x - s.c3 * x + s.d; return yuv(Math.max(...kritik(fn, -10, 10).map(fn))); }
    if (s.kurgu === 3) return yuv(Math.max(...kokler((x) => P3(s.a1, s.a2, s.a3)(x))));
    if (s.kurgu === 4) { let best = -Infinity; for (let x = -30; x < s.c; x++) if (((x - s.a1) * (x - s.b1)) / (x - s.c) >= 0) best = x; return best; }
    return yuv(s.c / (s.p * s.p * s.q * s.q));
  },
  1: (s) => {
    if (s.kurgu === 1) { const a = s.c / (s.r1 * s.r1 * (0 - s.r2)); return yuv(a * (1 - s.r1) ** 2 * (1 - s.r2)); }
    if (s.kurgu === 2) { const fn = (x) => x * x * x - s.c3 * x + s.d; return yuv(Math.min(...kritik(fn, -10, 10).map(fn))); }
    if (s.kurgu === 3) return yuv(s.m * Math.max(...kokler((x) => P3(s.a1, s.a2, s.a3)(x))) + s.n);
    if (s.kurgu === 4) return tamSay(-30, s.c - 1, (x) => ((x - s.a1) * (x - s.b1)) / (x - s.c) >= 0);
    const a = s.c / (s.p * s.p * s.q * s.q), x = s.p + 1; return yuv(a * (x * x - s.p * s.p) * (x * x - s.q * s.q));
  },
  2: (s) => {
    if (s.kurgu === 1) return tamSay(s.L, s.r2, (x) => (x - s.r1) * (x - s.r1) * (x - s.r2) < 0);
    if (s.kurgu === 2) { const fn = (x) => x * x * x - s.c3 * x + s.d, h = 2 * s.kp ** 3 + Math.abs(s.d) + 5; return tamSay(-h, h, (m) => kokler((x) => fn(x) - m, -20, 20).length === 3); }
    if (s.kurgu === 3) return yuv(kokler((x) => P3(s.a1, s.a2, s.a3)(x)).reduce((t, x) => t + s.m * x + s.n, 0));
    if (s.kurgu === 4) return tamSay(-30, s.R, (x) => x !== s.c && ((x - s.a1) * (x - s.b1)) / (x - s.c) >= 0);
    return tamSay(-20, 20, (x) => (x * x - s.p * s.p) * (x * x - s.q * s.q) < 0);
  },
} };
module.exports = S;
