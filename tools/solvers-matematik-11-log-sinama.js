// Matematik · questions/matematik-11-log-sinama.js için bağımsız çözümler: iddialar tek tek sayı denenerek sınanır,
// tanım kümesi ve eşitsizlikler tarama ile sayılır.
"use strict";
const S = {};
const E = 1e-9;
const lg = (b, x) => Math.log(x) / Math.log(b);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const say = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
const ilk = (a, kosul) => { for (let x = a; x < 1000000; x++) if (kosul(x)) return x; return NaN; };
// artan ya da azalan bir farkın kökünü ikiye bölerek bulur
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(a) * d(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

S["mat-11-log-sinama-kolay"] = (s) => {
  if (s.kurgu === 1) return ilk(2, (x) => Math.abs(lg(s.b, s.m * x) - s.n * lg(s.b, x)) < E);
  if (s.kurgu === 2) return say(-s.L, s.L, (x) => (x - s.p) * (x - s.q) > 0 && !(x - s.p > 0 && x - s.q > 0));
  if (s.kurgu === 3) { const xs = [1, s.b, s.b ** 2, s.b ** 3], olcum = xs.map((x, j) => Math.round(s.c + s.m * lg(s.b, x)) + (j === s.w - 1 ? s.e : 0)), kotu = xs.filter((x, j) => Math.abs(olcum[j] - (s.c + s.m * lg(s.b, x))) > E); return kotu.length === 1 ? yuv(s.c + s.m * lg(s.b, kotu[0])) : NaN; }
  if (s.kurgu === 4) return say(-200, 200, (m) => { const a = (m - s.p) / s.q; return a > 0 && Math.abs(a - 1) > E && !(lg(a, 3) > lg(a, 2)); });
  { const kuv = (n) => { const L = []; for (let q = 1; q <= 6; q++) for (let p = 1; p <= 30; p++) if (BigInt(n) ** BigInt(q) === BigInt(s.B) ** BigInt(p)) L.push(p / q); return L[0]; }; return say(2, s.N, (n) => { const t = kuv(n); return t !== undefined && !Number.isInteger(t); }); }
};
S["mat-11-log-sinama-orta"] = (s) => {
  if (s.kurgu === 1) return ilk(1, (x) => lg(s.b, x) > lg(s.b * s.b, x + s.k) + E);
  if (s.kurgu === 2) return yuv(kok((x) => lg(s.b, x - s.c) - lg(s.b, x / s.c), s.c + 1e-9, 10 * s.c), 6);
  if (s.kurgu === 3) return ilk(2, (x) => Math.log(x + s.d) / Math.log(x) < 1.5 - E);
  if (s.kurgu === 4) { const ort = (lg(s.b, s.p) + lg(s.b, s.q)) / 2, x = kok((t) => lg(s.b, t) - ort, s.p, s.q); return yuv((s.p + s.q) / 2 - x, 5); }
  { const N = s.b ** s.k, kuvvet = (m) => { let a = 1; while (a < m) a *= s.b; return a === m; }; return say(1, N, (m) => N % m === 0 && Math.abs(lg(s.b, m) + lg(s.b, N / m) - s.k) < E && !(kuvvet(m) && kuvvet(N / m))); }
};
S["mat-11-log-sinama-zor"] = (s) => {
  if (s.kurgu === 1) return say(1, s.m * s.b * 4, (x) => { if (x === s.m) return false; const u = x / s.m; return !(lg(s.b, u) > Math.log(s.b) / Math.log(u) + E); });
  if (s.kurgu === 2) return say(-3000, 3000, (x) => { const i = x * x - s.s * x; return i > 0 && lg(s.b, i) <= s.k + E; });
  if (s.kurgu === 3) { const P = (t) => s.c + s.m * lg(2, t), artis = P(s.r * s.t0) - P(s.t0), t = kok((t) => P(t) - P(s.r * s.t0) - artis, s.r * s.t0, 10000); return yuv(t - s.r * s.t0 - s.t0 * (s.r - 1), 4); }
  if (s.kurgu === 4) { let n = 0; for (let x = s.k + 1; x <= s.k + s.k * s.k; x++) if ((s.k * x) % (x - s.k) === 0) { const y = (s.k * x) / (x - s.k); if (Math.abs(Math.log10(x + y) - (Math.log10(x) + Math.log10(y) - Math.log10(s.k))) < E) n++; } return n; }
  { const x = s.c ** s.m, sag = lg(s.c, x); return say(1, x - 1, (y) => !(lg(s.b, y) < sag - E)); }
};
S["yazili-mat-11-log-sinama"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(lg(1 / s.b, s.b ** s.m));
    if (s.kurgu === 2) return yuv(lg(s.b, s.t + s.c) - lg(s.b, s.t));
    if (s.kurgu === 3) return yuv(Math.log10(10 ** -s.a / 10 ** (-2 * s.a)));
    if (s.kurgu === 4) return yuv(s.m * lg(2, 2 ** s.e) - s.m * (s.n - 1));
    return ilk(2, (x) => Math.abs(Math.log(s.m * x + s.d) / Math.log(x) - 2) < E);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(lg(1 / s.b, 1 / s.b ** s.n));
    if (s.kurgu === 2) return yuv(kok((x) => lg(s.b, x + s.c) - lg(s.b, x) - 1, 1e-6, 1e6), 5);
    if (s.kurgu === 3) { const H = 10 ** -s.a, mol = H * s.V, hedef = 10 ** -(s.a + s.j); return yuv(mol / hedef, 3); }
    if (s.kurgu === 4) { const g = (x) => s.m * lg(2, x) - s.m * (s.n - 1); return yuv(g(2 ** (s.e + 1)) - g(2 ** s.e)); }
    { for (let x = -1; x > -1000; x--) if (x * x === s.m * x + s.d) return x; return NaN; }
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk(1, (x) => lg(1 / s.b, x) < -s.k - E);
    if (s.kurgu === 2) return ilk(1, (x) => lg(s.b, x + s.c) - lg(s.b, x) < 1 - E);
    if (s.kurgu === 3) return yuv(kok((p) => 10 ** (-2 * p) - 10 ** -p / 2, 0.01, 3), 3);
    if (s.kurgu === 4) { const g = (x) => s.m * lg(2, x) - s.m * (s.n - 1); return yuv(kok((x) => g(2 * x) - 2 * g(x), 0.5, 100000), 5); }
    return say(2, 500, (x) => Math.log(s.m * x + s.d) / Math.log(x) > 2 + E);
  },
} };
module.exports = S;
