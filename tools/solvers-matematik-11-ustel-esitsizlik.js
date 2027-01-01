// Matematik · questions/matematik-11-ustel-esitsizlik.js için bağımsız çözümler: tam sayılar tek tek taranır, süreçler adım adım benzetilir.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const L = (b, x) => Math.log(x) / Math.log(b);
const tara = (a, b, kosul) => { const l = []; for (let x = a; x <= b; x++) if (kosul(x)) l.push(x); return l; };
const EPS = 1e-9;

S["mat-11-ustel-esitsizlik-kolay"] = (s) => {
  if (s.kurgu === 1) return tara(-100, 100, (x) => s.b ** Math.abs(x - s.a) < s.N - EPS).length;
  if (s.kurgu === 2) { let n = 0, I = s.A; while (I >= s.S - EPS) { I /= s.b; n++; } return n; }
  if (s.kurgu === 3) return tara(-100, 200, (x) => 2 * x - s.p > 0 && x + s.q > 0 && L(s.b, 2 * x - s.p) <= L(s.b, x + s.q) + EPS).length;
  if (s.kurgu === 4) { for (let t = 0; t < 1000; t++) if ((s.B ** t) > 2 ** (t + s.k)) return t; return -1; }
  return tara(1, 20000, (x) => Math.abs(L(s.b, x) - s.m) < s.k - EPS).length;
};
S["mat-11-ustel-esitsizlik-orta"] = (s) => {
  if (s.kurgu === 1) return tara(1, 500, (x) => s.c * x + s.d > 0 && L(s.B, x) < L(s.B * s.B, s.c * x + s.d) - EPS).length;
  if (s.kurgu === 2) return tara(-50, 50, (x) => (s.b * s.b) ** x - s.S * s.b ** x + s.P <= 1e-7).reduce((a, b) => a + b, 0);
  if (s.kurgu === 3) { for (let t = 0; t < 1000; t++) if (100 * s.A * 2 ** (t / s.p) > 100 * s.A * 2 ** s.k * 2 ** (t / s.q) * (1 + 1e-12)) return t; return -1; }
  if (s.kurgu === 4) return tara(-100, 2000, (x) => x > s.p && x > s.q && L(s.b, x - s.p) + L(s.b, x - s.q) <= s.k + EPS).length;
  { const hedef = BigInt(s.c) ** BigInt(s.m); let n = 0, u = 1n; while (u <= hedef) { u *= BigInt(s.a); n++; } return n; }
};
S["mat-11-ustel-esitsizlik-zor"] = (s) => {
  if (s.kurgu === 1) return tara(1, 1100, (x) => L(s.b, x) * L(s.b, x) <= s.S * L(s.b, x) - s.T + 1e-9).length;
  if (s.kurgu === 2) return tara(1, 60, (n) => s.m * n - s.c > 2 ** n).length;
  if (s.kurgu === 3) return tara(-20, 40, (x) => x * x - s.S * x + s.P > 0 && s.c ** s.n - s.c ** x >= -EPS && s.c ** x - s.c ** s.m >= -EPS).length;
  if (s.kurgu === 4) { let m = s.A, t = 0, ikinci = false; const dt = s.h / 1000; let adim = 0; for (;;) { adim++; m = m * Math.pow(0.5, 1 / 1000); if (m <= s.S * (1 + 1e-9)) { if (ikinci) return yuv(adim * dt, 3); ikinci = true; m = s.S + s.D; } if (adim > 1e6) return -1; } }
  { let n = 0; for (let x = 0; s.b ** x <= s.N; x++) for (let y = s.b ** x; y <= s.N; y++) n++; return n; }
};
S["yazili-mat-11-ustel-esitsizlik"] = { parts: (() => {
  const T = (s, t) => s.R + s.D * 2 ** (-t / s.h);
  const dakika = (s, kosul) => tara(0, 500, (t) => kosul(T(s, t)));
  const sure = (s) => dakika(s, (v) => v >= s.R + s.w - EPS && v <= s.R + s.w * 2 ** (s.b - s.a) + EPS);
  const TA = (k) => 4 ** k, TB = (s, k) => s.c * 2 ** k * L(2, 2 ** k);
  const kmin = (s) => { let k = 1; while (!(TA(k) > TB(s, k) + EPS)) k++; return k; };
  const db = (s, r) => s.L - 20 * Math.log10(r);
  const uzak = (s) => tara(1, 2000, (r) => db(s, r) <= s.L - 20 * s.j + EPS)[0];
  const aralik = (s) => { const l = tara(1, 2000, (r) => db(s, r) >= s.L - 20 * s.j - EPS && db(s, r) <= s.L - 20 + EPS); return l[l.length - 1] - l[0]; };
  const kalin = (s, oran) => { let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.pow(10, -m / s.d) <= oran) hi = m; else lo = m; } return hi; };
  // 0,3 yaklaşımıyla: 2 = 10^0,3
  const su = (s) => { const H = s.c * 10 ** -s.a; let D = 1; while (H / D > 10 ** -s.P * (1 + 1e-9)) D++; return D; };
  return {
    0: (s) => yuv([() => T(s, s.h), () => TB(s, s.i), () => db(s, 10), () => s.I * Math.pow(10, -(2 * s.d) / s.d), () => -Math.log10(10 ** (s.lc) * 10 ** -s.a)][s.kurgu - 1](), 1),
    1: (s) => yuv([() => dakika(s, (v) => v <= s.R + s.w * 2 ** (s.b - s.a) + EPS)[0], () => kmin(s), () => uzak(s), () => kalin(s, Math.pow(10, -s.k)), () => su(s)][s.kurgu - 1](), 3),
    2: (s) => yuv([() => { const l = sure(s); return l[l.length - 1] - l[0]; }, () => TA(kmin(s)) - TB(s, kmin(s)), () => aralik(s), () => kalin(s, 1 / (10 ** (s.k + 0.3))), () => (su(s) - 1) * s.Vm][s.kurgu - 1](), 1),
  };
})() };
module.exports = S;
