// Matematik · questions/matematik-11-log-duzen.js için bağımsız çözümler: sayma, tarama ve ikiye bölmeyle kök bulma.
"use strict";
const S = {};
const E = 1e-9;
const lg = (b, x) => Math.log(x) / Math.log(b);
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const yuv = (x, n = 6) => Math.round(x * 10 ** n) / 10 ** n;
const ilk = (kos, a = 1, b = 100000) => { for (let n = a; n <= b; n++) if (kos(n)) return n; return NaN; };
const say = (a, b, kos) => { let c = 0; for (let n = a; n <= b; n++) if (kos(n)) c++; return c; };

S["mat-11-log-duzen-kolay"] = (s) => {
  if (s.kurgu === 1) { const a = kok((a) => lg(a, s.a ** s.m) - s.m, 1.01, 50); return yuv(kok((x) => lg(a, x) - (s.m + s.d), 1e-6, 1e7)); }
  if (s.kurgu === 2) { const x = 7.3, hedef = (lg(s.r ** s.k, x) * s.k) / s.m; return yuv(kok((c) => lg(c, x) - hedef, 1.001, 1000)); }
  if (s.kurgu === 3) return ilk((K) => Math.abs(lg(s.b, s.b ** s.p * s.b ** s.q * s.b ** s.t * K) - (s.p + s.q + s.t + s.z)) < 1e-9);
  if (s.kurgu === 4) { const a = (s.d * s.b) / s.d, k = s.c, x = [0, 1, 2, 3].map((i) => kok((x) => lg(a, x / k) - (s.n + i), 1e-6, 1e6)); return yuv(x[3] - x[2], 4); }
  const h = lg(s.b, s.m) + s.k; return yuv(kok((x) => lg(s.b, x) - h, 1e-3, 1e6) - s.m);
};
S["mat-11-log-duzen-orta"] = (s) => {
  if (s.kurgu === 1) { // log P = x, log Q = y iki bilinmeyenli denklem (yok etme)
    const y = (2 * s.w - s.u) / 3, x = s.u - s.w + y; return yuv([x + y, x, y][s.j - 1], 6); }
  if (s.kurgu === 2) { const C = s.b ** s.d; return yuv(kok((a) => lg(a, s.m * C) - lg(a, s.m) - s.d, 1.001, 1000)); }
  if (s.kurgu === 3) { for (let t = 1; t <= 20; t++) { const N = s.b ** (s.k * t); let a = 0; for (let n = N; n > 1; n /= s.b) a++; let c = 0; for (let n = N; n > 1; n /= s.b ** s.k) c++; if (a - c === s.d) return N; } return NaN; }
  if (s.kurgu === 4) return ilk((a) => a > 1 && say(1, Math.min(a ** (s.n + 1) + 1, 200000), (x) => x >= a ** s.n && x < a ** (s.n + 1)) === s.N, 2, 20);
  return yuv(kok((x) => lg(s.b, s.b ** s.c * x ** s.p) - s.t, 1e-6, 1e4));
};
S["mat-11-log-duzen-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, q] = s.s === 1 ? [2, 3] : [3, 5], x = s.s === 1 ? [2, 3, 4, 6, 8, 9] : [3, 5, 9, 15, 25, 27], r = (v) => yuv(Math.log10(v), 3); const n = x[s.w + 1]; let m = n, t = 0; while (m % p === 0) { m /= p; t += r(p); } while (m % q === 0) { m /= q; t += r(q); } return yuv(t, 3); }
  if (s.kurgu === 2) { const ara = (x) => lg(s.b, x) - lg(s.b * s.b, x); const m = kok((x) => ara(x) - s.g, 1.0001, 1e9), n = kok((x) => ara(x) - (s.g + s.d), 1.0001, 1e9); return Math.round(n / m); }
  if (s.kurgu === 3) { const f = (x) => lg(s.b, x / (s.c - x)); return yuv(kok((x) => f(x) - s.k, 1e-9, s.c - 1e-9) - kok((x) => f(x) + s.k, 1e-9, s.c - 1e-9)); }
  if (s.kurgu === 4) { const L = [0.699, 0.523, 0.398, 0.301, 0.222, 0.097][s.i - 1]; let v = 10 ** -(s.n * L), k = 0; while (v < 1) { v *= 10; k++; } return k; }
  return say(1, 3000, (x) => s.m - lg(s.b, x) > E && lg(s.c, x) - s.n > E);
};
S["yazili-mat-11-log-duzen"] = { parts: (() => {
  const f3 = (u) => (x) => lg(u.b, lg(u.c, x) - u.d);
  const taban = (u) => kok((a) => lg(a, u.b ** u.m) - u.m, 1.01, 100);
  const kok_ = (u, k) => kok((x) => f3(u)(x) - k, u.c ** u.d + 1e-7, 1e7);
  const ab = (u) => { const a = 2, b = a ** u.p, c = b ** u.q; return { a, b, c }; };
  return {
    0: (u) => yuv([() => taban(u), () => kok((x) => lg(u.b, x / u.b ** u.k), 1e-3, 1e6), () => ilk((x) => lg(u.c, x) - u.d > E), () => { const { a, c } = ab(u); return lg(a, c); }, () => { let M = -1e9; const l = u.b ** -u.m, r = u.b ** u.n; for (let i = 0; i <= 1000; i++) M = Math.max(M, lg(1 / u.b, l + ((r - l) * i) / 1000)); return M; }][u.kurgu - 1]()),
    1: (u) => (u.kurgu === 4 ? lg(ab(u).c, ab(u).a) : yuv([() => kok((x) => lg(u.b, x) - u.n, 1e-3, 1e6), () => lg(u.b, 37) - lg(u.b, 37 / u.b ** u.k), () => kok_(u, 0), () => { const { a, c } = ab(u); return lg(c, a); }, () => { let m = 1e9; const l = u.b ** -u.m, r = u.b ** u.n; for (let i = 0; i <= 1000; i++) m = Math.min(m, lg(1 / u.b, l + ((r - l) * i) / 1000)); return m; }][u.kurgu - 1]())),
    2: (u) => yuv([() => lg(u.b, u.b ** u.m * u.b ** u.n), () => { const y = u.n + u.d; return kok((x) => lg(u.b, x / u.b ** u.k) - y, 1e-3, 1e7) - kok((x) => lg(u.b, x) - y, 1e-3, 1e7); }, () => kok_(u, u.k), () => { const { a, b, c } = ab(u); return lg(a * b, c); }, () => { let n = 0; for (let t = -20; t <= 20; t++) { const x = (1 / u.b) ** t; if (x >= u.b ** -u.m - E && x <= u.b ** u.n + E) n++; } return n; }][u.kurgu - 1](), 12),
  };
})() };
module.exports = S;
