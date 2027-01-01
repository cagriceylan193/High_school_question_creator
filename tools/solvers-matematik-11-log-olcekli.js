// Matematik · questions/matematik-11-log-olcekli.js için bağımsız çözümler: sayma, tarama ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || -1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const lg = (b, x) => Math.log(x) / Math.log(b);
const say = (lo, hi, k) => { let c = 0; for (let x = lo; x <= hi; x++) if (k(x)) c++; return c; };
const E = 1e-9;
S["mat-11-log-olcekli-kolay"] = (s) => {
  if (s.kurgu === 1) return say(-5, 3000, (x) => x - s.a > 0 && s.k - lg(s.b, x - s.a) >= -E);
  if (s.kurgu === 2) return say(-50, 100, (k) => { const t = (k - s.a) / s.d; return t > 0 && t < 1; });
  if (s.kurgu === 3) { const f = (x) => s.c * s.b ** x; return yuv(f(0.7) / f(0.7 - s.h), 5); }
  if (s.kurgu === 4) return say(1, 200, (n) => { const L = String(BigInt(s.b) ** BigInt(n)).length; return L >= s.d && L <= s.d + s.s; });
  const T = [[[2, 5], [3, 3], [5, 2]], [[2, 6], [3, 4], [5, 3]], [[2, 7], [3, 4], [11, 2]], [[2, 8], [3, 5], [7, 3]], [[2, 9], [3, 6], [5, 4]], [[2, 4], [3, 3], [5, 2]]][s.i - 1];
  const b = T.map(([a, e]) => BigInt(a) ** BigInt(e * s.n)).reduce((m, x) => (x > m ? x : m));
  for (let r = 1; r < 2000; r++) if (BigInt(r) ** BigInt(s.n) === b) return r; return NaN;
};
S["mat-11-log-olcekli-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.b ** x + x; return say(1, 100, (a) => f(s.p * a - s.q) < f(a + s.r)); }
  if (s.kurgu === 2) { const p = s.b ** s.m, q = s.b ** s.n; for (let c = -40; c <= 40; c++) { if (s.m + s.c - c <= 0) continue; const a = p ** (1 / (s.m + s.c - c)); if (Math.abs(lg(a, q) + c - (s.n + s.c)) < 1e-6 && Math.abs(lg(a, p * q) + c - (s.m + s.n + s.c)) < 1e-6) return c; } return NaN; }
  if (s.kurgu === 3) return say(-20, 400, (x) => x > 0 && s.n - x > 0 && Math.abs(lg(s.b, x) - s.k) > E);
  if (s.kurgu === 4) { let N = s.c; const T = s.h * s.i, G = s.g * s.j; for (let t = 1; t <= T; t++) if (t % s.h === 0) N *= 2; for (let t = 1; t <= G; t++) if (t % s.g === 0) N /= 2; return N; }
  const P = (t) => s.a + s.b * lg(2, t + 1); let t1 = 0; while (P(t1) - P(0) < s.b * s.k - E) t1++; let t2 = t1; while (P(t2) - P(0) < 2 * s.b * s.k - E) t2++; return t2 - t1;
};
S["mat-11-log-olcekli-zor"] = (s) => {
  if (s.kurgu === 1) return say(1, 5000, (x) => x > s.a && lg(s.b, x - s.a) - s.p > E && s.p + s.d - lg(s.b, x - s.a) >= -E);
  if (s.kurgu === 2) { let en = 0; for (let i = -6000; i <= 6000; i++) { const x = s.p + i / 1000; en = Math.max(en, (1 / s.b) ** (x * x - 2 * s.p * x + s.p * s.p - s.m) + s.c); } return yuv(en, 4); }
  if (s.kurgu === 3) { const Y = s.b ** s.p + s.c, A = [s.p, Y], B = [Y, s.p]; const d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]), a = d(A, B), b = d([0, 0], A), c = d([0, 0], B), u = (a + b + c) / 2; return yuv(Math.sqrt(u * (u - a) * (u - b) * (u - c)), 3); }
  if (s.kurgu === 4) { const P = s.u + s.w / 2, Q = s.u / 2 + s.w; for (let i = 0; i <= 9; i++) for (let j = 0; j <= 9; j++) { const x = 2 ** i, y = 2 ** j; if (Math.abs(lg(2, x) + lg(4, y) - P) < E && Math.abs(lg(4, x) + lg(2, y) - Q) < E) return x + y; } return NaN; }
  let t = 0; for (let k = 1; k < s.n; k++) { const v = s.a ** (k / s.n); t += v / (v + Math.sqrt(s.a)); } return yuv(t, 6);
};
S["yazili-mat-11-log-olcekli"] = { parts: (() => {
  const g = (s, x) => s.k - lg(s.b, x - s.a);
  const su = (s) => { let w = s.c * s.b ** s.n; const L = [w]; for (let i = 0; i < s.n; i++) { w -= w / s.b; L.push(w); } return L; };
  return {
    0: (s) => yuv([() => { let x = -5; while (!(x - s.a > 0)) x++; return x; }, () => { let m = s.c * 2 ** (2 * s.i); for (let t = 1; t <= 2 * s.h * s.i; t++) if (t % s.h === 0) m /= 2; return m; }, () => kok((m) => { let v = Infinity; for (let x = -30; x < 30; x++) v = Math.min(v, s.b ** (x - s.p) + s.q); return m - v; }, 0, 99), () => su(s)[s.n], () => kok((x) => s.b ** x - s.b ** (2 * x - s.p), 0.001, 20)][s.kurgu - 1](), 3),
    1: (s) => yuv([() => kok((x) => g(s, x), s.a + 1e-9, 5000), () => { let m = s.c * 2 ** (2 * s.i); for (let t = 1; t <= 2 * s.h * s.i; t++) if (t % (2 * s.h) === 0) m /= 2; return m; }, () => kok((x) => s.b ** (x - s.p) + s.q - (s.q + 1), -20, 40), () => { const L = su(s); return s.h * L.findIndex((w) => Math.abs(w - s.c * (s.b - 1) ** (s.n - 1) * s.b) < 1e-6); }, () => s.b ** kok((x) => x - (2 * x - s.p), -20, 40)][s.kurgu - 1](), 3),
    2: (s) => yuv([() => say(-5, 6000, (x) => x > s.a && g(s, x) >= -E), () => { const mB = (t) => s.c * 2 ** (2 * s.i) * 0.5 ** (t / (2 * s.h)); let t = 0; while (mB(t) - s.c > 1e-6 && t < 1000) t++; return t; }, () => kok((x) => s.b ** (x - s.p) - s.b ** s.k, -20, 40), () => su(s)[0] - su(s)[s.n], () => kok((x) => s.b ** (2 * x - s.p) - s.b ** s.k * s.b ** x, -5, 30)][s.kurgu - 1](), 3),
  };
})() };
module.exports = S;
