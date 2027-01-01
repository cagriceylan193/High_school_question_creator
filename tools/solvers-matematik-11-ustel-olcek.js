// Matematik · questions/matematik-11-ustel-olcek.js için bağımsız çözümler: parametreler ikiye bölmeyle ya da
// adım adım yürütülerek bulunur; kapalı formül kullanılmaz.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// artan d fonksiyonunun sıfır yeri
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return (a + b) / 2; };
// x'i birer birer artırarak koşulu ilk sağlayanı bulur
const ilk = (a, kosul) => { for (let x = a; x < 1e6; x++) if (kosul(x)) return x; return NaN; };
// n kez çarpma
const kat = (x, c, n) => { for (let i = 0; i < n; i++) x *= c; return x; };

S["mat-11-ustel-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (t) => 100 * s.N * s.a ** (t / s.D); return yuv(f(60) / f(0), 3); }
  if (s.kurgu === 2) { const q = s.b ** s.p, x = kok((t) => (s.b ** s.k) ** t - q, 0, 50); return yuv(s.p - x, 5); }
  if (s.kurgu === 3) return kat(s.A, s.b, s.h);
  if (s.kurgu === 4) { const mg = (t) => 1000 * s.A * s.b ** t; return yuv(mg(0) + mg(1) / mg(0)); }
  let kenar = s.L; for (let i = 0; i < s.n; i++) kenar /= s.r; return yuv((s.L * s.L) / (kenar * kenar), 3);
};
S["mat-11-ustel-olcek-orta"] = (s) => {
  if (s.kurgu === 1) { const a = ilk(2, (a) => s.N * a ** s.p === s.N * s.a ** s.p), f = (x) => s.N * a ** x; return yuv(f(7 + s.q) / f(7), 3); }
  if (s.kurgu === 2) { const g = (t) => s.M * (2 ** s.k) ** (-t / s.T); return yuv(60 * kok((t) => s.M / 2 - g(t), 0, 100), 4); }
  if (s.kurgu === 3) { const hedef = s.N * 2 ** (s.t / s.q); return yuv(kok((x) => s.N * 2 ** (x / s.p) - hedef, 0, 1000), 4); }
  if (s.kurgu === 4) { let v = s.V, n = 1; const son = s.V * s.r ** (3 * s.k); while (v < son) { v *= s.r ** 3; n++; } return n; }
  const f = (x) => s.b ** (s.m * x + s.h); return yuv(f(0) + f(1) / f(0), 3);
};
S["mat-11-ustel-olcek-zor"] = (s) => {
  if (s.kurgu === 1) { const f = (t) => s.A * s.q ** t, B = f(s.h), D = kok((d) => f(s.h + 1) - B * s.a ** (60 / d), 1, 120); return yuv(B + D, 3); }
  if (s.kurgu === 2) { const v2 = s.A * s.a ** 2, v5 = s.A * s.a ** 5, a = kok((z) => z ** 3 - v5 / v2, 1, 50), A = v2 / (a * a); return yuv(A + A * a, 3); }
  if (s.kurgu === 3) { const y = s.H * s.k, x = kok((t) => s.b ** t - y, -5, 40); return yuv(x * s.u, 4); }
  if (s.kurgu === 4) { const Q = s.q * s.a ** s.k, R = s.q * s.a ** (s.k + s.j), p = kok((d) => R - Q * s.a ** (s.g / d), 1, 1000); return yuv(-kok((t) => Q * s.a ** (t / p) - s.q, -1000, 0), 3); }
  const c = s.c, k = kok((k) => s.Q - c * s.b ** (s.p / k), 0.05, 100); return yuv(k + c, 4);
};
S["yazili-mat-11-ustel-olcek"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const f = (t) => s.A * s.a ** (t / s.p); return yuv(f(s.m * s.p) / f(0), 4); }
    if (s.kurgu === 2) return yuv(kok((k) => s.b ** (k * 1) - (s.b ** s.n) ** 1, 0, 20), 5);
    if (s.kurgu === 3) { let v = s.M; for (let i = 0; i < s.j; i++) v /= 2; return v; }
    if (s.kurgu === 4) { let h = s.H; for (let i = 0; i < s.n; i++) h /= s.r; return yuv(h, 3); }
    return ilk(2, (a) => s.N * a ** 2 === s.N * s.a ** 2);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(s.A * s.a ** ((s.j * s.p) / s.p), 4);
    if (s.kurgu === 2) return yuv(kok((d) => s.b ** d - s.b ** s.h * s.b ** 0, 0, 40), 5);
    if (s.kurgu === 3) { const m = (dk) => s.M * 0.5 ** (dk / 60 / s.T), B = m(s.j * s.T * 60); return yuv(kok((D) => B * 0.5 ** (100 / D) - m(s.j * s.T * 60 + 100), 1, 5000), 3); }
    if (s.kurgu === 4) { const kutle = (i) => s.W / (s.r ** i) ** 3; return yuv(kutle(1) / kutle(2), 4); }
    const f = (x) => s.N * s.a ** x; return yuv(f(s.c * 1) / f(0), 4);
  },
  2: (s) => {
    if (s.kurgu === 1) { const B = s.A * s.a ** s.j, hedef = s.A * s.a ** (s.j + s.e); return ilk(0, (x) => B * s.a ** (x / s.p) >= hedef - 1e-9); }
    if (s.kurgu === 2) return yuv(kok((x) => (s.b ** s.n) ** x - s.b ** s.h * s.b ** x, 0.01, 10), 5);
    if (s.kurgu === 3) { const m = (t) => s.M * 0.5 ** (t / s.T); return yuv(m(1.7) / m(25.7), 4); }
    if (s.kurgu === 4) { let w = s.W; for (let i = 0; i < 3 * s.n; i++) w /= s.r; return yuv(w, 4); }
    const f = (x) => s.N * s.a ** x; return yuv(f(s.h + 1) / s.a, 4);
  },
} };
module.exports = S;
