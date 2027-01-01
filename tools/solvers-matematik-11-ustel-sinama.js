// Matematik · questions/matematik-11-ustel-sinama.js için bağımsız çözümler: iddialar sayı sayı denenir,
// süreçler adım adım benzetilir, bilinmeyenler tarama ya da ikiye bölme ile bulunur.
"use strict";
const S = {};
const E = 1e-9;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const say = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
const ilk = (a, kosul) => { for (let x = a; x < 1000000; x++) if (kosul(x)) return x; return NaN; };
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(a) * d(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
const us = (b, n) => { let s = 1; for (let i = 0; i < n; i++) s *= b; return s; };
// a^n - 1 sayısının d ile bölümünden kalan (büyük sayı aritmetiği)
const bol = (a, n, d) => (BigInt(a) ** BigInt(n) - 1n) % BigInt(d) === 0n;

S["mat-11-ustel-sinama-kolay"] = (s) => {
  if (s.kurgu === 1) return say(-s.m, s.n, (x) => !(s.b ** x > s.a ** x));
  if (s.kurgu === 2) return say(0, 60, (x) => us(s.b, x) - s.c < 0);
  if (s.kurgu === 3) { const f = (x) => s.m * us(s.b, x); return f(2 * s.n) - 2 * f(s.n); }
  if (s.kurgu === 4) { let k = s.M0, t = 0, ilkT; while (t < 2 * s.T) { k /= 2; t += s.h; if (t === s.T) ilkT = k; } return ilkT / 2 - k; }
  return say(1, s.N, (n) => !bol(s.a, n, s.d));
};
S["mat-11-ustel-sinama-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((C) => C * us(s.b, s.k) - us(s.a, s.k), 0, 1e7), 5);
  if (s.kurgu === 2) return yuv(kok((b) => s.m * b * b - (s.m + 2 * (s.m * b - s.m)) - s.D, 1 + E, 100), 6);
  if (s.kurgu === 3) return ilk(1, (x) => x * x === x + s.c);
  if (s.kurgu === 4) return ilk(1, (p) => { let q = p; for (let t = 1; t <= 4; t++) q *= (t % 2 ? s.k + 1 : s.k - 1) / s.k; return Math.abs(q - s.P) < 1e-6; });
  return ilk(1, (A) => { let q = A; for (let t = 0; t < s.n; t++) q += q / s.n; return Math.abs(q - 2 * A - s.E) < 1e-6; });
};
S["mat-11-ustel-sinama-zor"] = (s) => {
  if (s.kurgu === 1) return say(-s.p, s.q, (x) => !(2 ** x > x * x));
  if (s.kurgu === 2) return say(-100, 100, (x) => { const u = x * x - (s.r + s.s) * x + s.r * s.s; return !(u * Math.log(s.a) < u * Math.log(s.b)); });
  if (s.kurgu === 3) return say(1, s.N, (n) => bol(s.a, n, s.d1) && !bol(s.a, n, s.d2));
  if (s.kurgu === 4) return yuv(kok((t) => s.M * 2 ** (-t / (2 * s.h)) - 2 ** s.j * s.A0 * 2 ** (-t / s.h), 0, 1000), 6);
  return say(1, s.N, (x) => s.d / us(2, x) < 1);
};
S["yazili-mat-11-ustel-sinama"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const az = s.A - s.B; let k = s.A, t = 0; while (k > 0) { k -= az; t++; } return t; }
    if (s.kurgu === 2) return yuv((1 / s.b) ** -s.n + s.c);
    if (s.kurgu === 3) return yuv(kok((x) => s.b ** x + s.c - s.Y, -20, 20), 5);
    if (s.kurgu === 4) return s.b ** (0 + s.n) - s.b ** 0;
    return (s.m * us(s.b, s.u) + s.m * us(s.b, s.w)) / 2;
  },
  1: (s) => {
    if (s.kurgu === 1) { let k = s.A; for (let t = 0; t < 3; t++) k = (k * (s.k - 1)) / s.k; return yuv(k); }
    if (s.kurgu === 2) return yuv((1 / s.b) ** 60 + s.c, 6);
    if (s.kurgu === 3) return ilk(-1000, (m) => { let var_ = false; for (let x = -20; x <= 20; x += 1) if (s.b ** x + s.c <= m + 1) var_ = true; return var_; });
    if (s.kurgu === 4) return us(s.b, s.j + s.n) - us(s.b, s.j);
    return s.m * us(s.b, (s.u + s.w) / 2);
  },
  2: (s) => {
    if (s.kurgu === 1) { const az = s.A - s.B; let k = s.A; for (let t = 0; t < 2; t++) k = (k * (s.k - 1)) / s.k; return yuv(k - (s.A - 2 * az)); }
    if (s.kurgu === 2) return ilk(-20, (x) => (1 / s.b) ** x + s.c < s.c + 1 / s.N);
    if (s.kurgu === 3) return say(-2000, 2000, (x) => x > s.c && Math.log(x - s.c) / Math.log(s.b) < s.p - E);
    if (s.kurgu === 4) return ilk(-20, (x) => Math.abs(s.b ** (x + s.n) - s.b ** x - s.D) < 1e-6);
    const f = (t) => s.m * us(s.b, t); return (f(s.u) + f(s.w)) / 2 - f((s.u + s.w) / 2);
  },
} };
module.exports = S;
