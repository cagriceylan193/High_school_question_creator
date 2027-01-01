// Matematik · questions/matematik-11-ustel-cikarim.js için bağımsız çözümler: taban sayısal olarak bulunur, değerler tarama ve sayma ile denetlenir.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// artan g için g(x) = h köküne ikiye bölme
const kok = (g, h, lo, hi) => { let a = lo, b = hi; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(m) < h) a = m; else b = m; } return (a + b) / 2; };
const say = (lo, hi, kosul) => { let n = 0; for (let i = lo; i <= hi; i++) if (kosul(i)) n++; return n; };
const ilk = (lo, kosul) => { let i = lo; while (!kosul(i)) i++; return i; };
const E = 1e-9;
S["mat-11-ustel-cikarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const a = kok((t) => Math.pow(t, s.p), s.n, 0, 100), f = (x) => a ** x; return yuv(f(0.7 + 2 * s.p) / f(0.7 - s.p), 5); }
  if (s.kurgu === 2) return say(-s.m + 1, 100, (k) => s.c - k > 0);
  if (s.kurgu === 3) return say(-100, 200, (m) => { const a = (2 * m - s.s) / s.q; return a > 0 && a !== 1 && a ** 5 < a ** 2; });
  if (s.kurgu === 4) { const g = (x) => Math.log(x) / Math.log(s.b); return yuv(g((s.b ** s.u) ** 2 * s.b ** s.v), 5); }
  { const a = kok((t) => t ** s.p, s.m, 1, 50); return yuv(kok((d) => a ** d, s.m ** s.k, 0, 200), 5); }
};
S["mat-11-ustel-cikarim-orta"] = (s) => {
  if (s.kurgu === 1) { const a = kok((t) => t * t, s.b * s.b, 0, 100); return yuv(kok((t) => a ** t * a ** (2 * t), s.b ** (3 * s.n), 0, 40), 5); }
  if (s.kurgu === 2) return yuv(kok((a) => a ** s.p + s.c, s.a ** s.p + s.c, 1, 100), 5);
  if (s.kurgu === 3) return ilk(-100, (x) => 0.5 ** (2 * x - s.p) < 0.5 ** (x + s.q));
  if (s.kurgu === 4) { const alan = (a) => (s.k + s.k * a ** s.p) * s.p / 2; return yuv(kok(alan, (s.p * s.k * (1 + s.a ** s.p)) / 2, 1, 50), 5); }
  { const f = (x) => 1.01 ** x; let c = 1; for (let i = 1; i <= s.n; i++) c *= f(i * s.d); return yuv(Math.log(c) / Math.log(1.01), 4); }
};
S["mat-11-ustel-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) { const K = s.b ** s.p, a = kok((a) => (a ** (s.p + s.d) - a ** s.p) / (a ** s.d - 1), K, 1.0001, 50); return yuv(a ** s.t, 4); }
  if (s.kurgu === 2) { const c = -(s.a ** s.p), a = kok((a) => a ** s.p + c, 0, 1, 50); return yuv(a ** (s.p + s.q) + c, 4); }
  if (s.kurgu === 3) return say(1, 500, (a) => a * a > s.L * s.L + s.u - 1 && a ** 3 <= (s.L + s.n) ** 3 + s.w - 1);
  if (s.kurgu === 4) { const a = kok((a) => Math.log(s.k * s.a ** s.n) / Math.log(a) * -1 + Math.log(s.k) / Math.log(a), -s.n, 1.0001, 60), g = (x) => Math.log(x) / Math.log(a); return yuv(a ** (g(s.m) + s.r), 4); }
  return say(1, 60, (n) => !(s.a ** n > s.c * n + s.d));
};
S["yazili-mat-11-ustel-cikarim"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(kok((a) => s.k * a * a, s.k * s.a * s.a, 0, 100), 5);
    if (s.kurgu === 2) return yuv((s.m * s.b ** 3) / (s.c + s.m * s.b * s.b - s.c), 5);
    if (s.kurgu === 3) return yuv(kok((a) => a ** s.p, s.a ** s.p, 1, 100), 5);
    if (s.kurgu === 4) return yuv(kok((t) => t ** s.p, s.n ** s.p, 0, 100), 5);
    return say(1, 60, (a) => a ** (s.p + 1) - a ** s.p <= s.a ** s.p * (s.a - 1));
  },
  1: (s) => {
    if (s.kurgu === 1) { const f = (x) => s.k * s.a ** x; return f(1) * f(1) - f(2); }
    if (s.kurgu === 2) { let u = s.m * s.b ** 3; for (let i = 0; i < 3; i++) u /= s.b; return yuv(u + s.c, 5); }
    if (s.kurgu === 3) return say(1, 2000, (x) => { const g = Math.log(x) / Math.log(s.a); return g >= 1 - E && g <= s.q + E; });
    if (s.kurgu === 4) return yuv((1 / s.n) ** -s.r, 5);
    return s.a ** (s.p + 2) - s.a ** (s.p + 1);
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk(1, (m) => { const g = (x) => (s.k * s.a ** x) / m; return Math.abs(g(3) - g(1) * g(2)) < E; });
    if (s.kurgu === 2) return ilk(0, (x) => s.m * s.b ** 3 / s.b ** x < 1 - E);
    if (s.kurgu === 3) return ilk(1, (t) => Math.abs(Math.log(t * s.a ** s.p) / Math.log(s.a) - s.p - s.q) < E);
    if (s.kurgu === 4) { const f = (x) => (1 / s.n) ** x; return say(-60, 60, (x) => f(x) >= f(s.q) * (1 - E) && f(x) <= f(-s.r) * (1 + E)); }
    return ilk(0, (n) => s.a ** (n + 1) - s.a ** n > (s.a ** s.k + s.e) * s.a ** s.p * (s.a - 1));
  },
} };
module.exports = S;
