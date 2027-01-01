// Matematik · questions/matematik-11-ustel-durum.js için bağımsız çözümler: kapalı formül yerine adım adım benzetme, deneme ve sayısal kök bulma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const carp = (x0, r, n) => { let x = x0; for (let i = 0; i < n; i++) x *= r; return x; };
// koşulu sağlayan ilk tam sayı
const ilk = (kosul, bas = 0) => { for (let n = bas; n < 100000; n++) if (kosul(n)) return n; return NaN; };
S["mat-11-ustel-durum-kolay"] = (s) => {
  if (s.kurgu === 1) return carp(s.c, s.r, s.n);
  if (s.kurgu === 2) { const h = (t) => s.a + s.b * Math.log10(t); return yuv(h(s.t * 10 ** s.k) - h(s.t)); }
  if (s.kurgu === 3) { const hedef = s.a * carp(1, s.b, s.n) - s.a; let p = 0, ek = s.a * (s.b - 1), n = 0; while (p < hedef) { p += ek; ek *= s.b; n++; } return p === hedef ? n : NaN; }
  if (s.kurgu === 4) { let c = 10 ** -s.p, tup = 1; while (c > 10 ** -(s.p + s.d) * 1.5) { c = (c * 1) / 10; tup++; } return tup; }
  { let h = s.m; for (let T = s.T; T < s.T + 10 * s.n; T += 10) h *= s.k; return h; }
};
S["mat-11-ustel-durum-orta"] = (s) => {
  if (s.kurgu === 1) { const T2 = s.a + s.b, T8 = s.a + 3 * s.b, q = (T8 - T2) / (Math.log2(8) - Math.log2(2)), p = T2 - q; return ilk((n) => Math.abs(p + q * Math.log2(n) - (s.a + s.m * s.b)) < 1e-6, 1); }
  if (s.kurgu === 2) { const P = [1, 2, 3, 3][s.i - 1], Q = [2, 3, 4, 5][s.i - 1], x = s.R + s.c * Q * Q, y = s.R + s.c * P * Q, z = s.R + s.c * P * P; return yuv(kok((R) => (y - R) * (y - R) - (x - R) * (z - R), -500, z - 0.001), 4); }
  if (s.kurgu === 3) { const L = (s.n * s.m + s.j) * s.d, son = 2 ** -s.j; return ilk((k) => Math.abs(carp(1, 2 ** s.m, k) * carp(1, 0.5, L / s.d) - son) < 1e-12); }
  if (s.kurgu === 4) { const B = 1, A = B * 2 ** s.j, esik = carp(A, 2, s.a); return ilk((n) => carp(B, 2, n) >= esik); }
  { const t = s.n * s.h, mB = carp(1, 0.5, s.n) * 2 ** s.j; return yuv(kok((hB) => Math.pow(0.5, t / hB) - mB, 0.01, 100000), 4); }
};
S["mat-11-ustel-durum-zor"] = (s) => {
  if (s.kurgu === 1) { const T = s.a * 2 ** s.t + s.b * 4 ** s.t; return yuv(kok((t) => s.a * Math.pow(2, t) + s.b * Math.pow(4, t) - T, 0, 40), 5); }
  if (s.kurgu === 2) { // gün gün benzetme: yüzey payı 2^(-us); her d günde us bir azalır
    let us = s.p, say = 0; for (let g = 1; g <= s.N; g++) if (g % s.d === 0) { us--; if (us === 1) { say++; us = s.q; } } return say; }
  if (s.kurgu === 3) { const d = (s.r * s.r) / 2 ** s.m - s.r, A = (t) => s.a + 2 * s.k * Math.log2(t), B = (t) => s.a + s.k * s.m + s.k * Math.log2(t + d); return yuv(kok((t) => A(t) - B(t), 1, 100000), 5); }
  if (s.kurgu === 4) { const w = [6, 12, 20][s.j - 1], lg = { 6: Math.log10(2), 12: 2 * Math.log10(2), 20: 1 }[w], L = (d) => s.L - 20 * Math.log10(d / s.r), hedef = s.L - 20 * s.n; const d1 = kok((d) => L(d) - hedef, s.r, 1e6), d2 = kok((d) => L(d) - 20 * lg - hedef, 0.01, 1e6); return yuv(d1 - d2, 4); }
  { const T = s.x * 4 ** s.m + s.z * 2 ** s.m, son = s.x + s.z, gun = 2 * s.m * s.h; return yuv(kok((a) => a * Math.pow(0.5, gun / s.h) + (T - a) * Math.pow(0.5, gun / (2 * s.h)) - son, 0, T), 4); }
};
S["yazili-mat-11-ustel-durum"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { let v = s.a; for (let i = 0; i < s.n; i++) v += s.d; return v; }
    if (s.kurgu === 2) { let c = 1; for (let i = 0; i < 2; i++) c = (c * s.r) / (s.r + s.r * (s.k - 1)); return Math.round(1 / c); }
    if (s.kurgu === 3) return yuv(2 * s.L * Math.pow(Math.pow(2, -1 / 12), 12), 4);
    if (s.kurgu === 4) { const K = (2 ** s.m + 1) * (2 ** s.j + 1) * s.u * 10; return yuv(K / (1 + 2 ** s.m), 4); }
    return yuv(s.R + s.A * Math.pow(2, -s.h / s.h), 4);
  },
  1: (s) => {
    if (s.kurgu === 1) return carp(s.c, 2, s.n);
    if (s.kurgu === 2) { const N = s.k ** (s.m - 1) * s.s; let c = 1, n = 0; while (!(c < 1 / N - 1e-15)) { c /= s.k; n++; } return n; }
    if (s.kurgu === 3) { const B = (n) => 2 * s.L * Math.pow(2, -n / 12); return yuv(B(12) - B(24), 4); }
    if (s.kurgu === 4) { const K = (2 ** s.m + 1) * (2 ** s.j + 1) * s.u * 10, N = (t) => K / (1 + 2 ** s.m * Math.pow(2, -t / s.h)); return yuv(kok((t) => N(t) - K / 2, 0, 1000), 4); }
    return yuv(kok((t) => (s.A + s.B) * Math.pow(2, -t / s.h) - (s.A + s.B) / 2 ** s.n, 0, 1000), 4);
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk((w) => carp(s.c, 2, w) > s.a + s.d * w);
    if (s.kurgu === 2) return yuv(kok((V) => s.r / (s.r + V) - 1 / s.k ** 2, 0, 1e7), 3);
    if (s.kurgu === 3) { const B = (n) => 2 * s.L * Math.pow(2, -n / 12); return yuv(kok((n) => B(n) - B(s.p) / Math.pow(2, 1 / s.j), 0, 100), 4); }
    if (s.kurgu === 4) { const K = (2 ** s.m + 1) * (2 ** s.j + 1) * s.u * 10, N = (t) => K / (1 + 2 ** s.m * Math.pow(2, -t / s.h)); return yuv(kok((t) => N(t) - (2 ** s.m + 1) * 2 ** s.j * s.u * 10, 0, 1000), 4); }
    const t = s.m * s.h; return yuv(s.R + s.A * Math.pow(2, -t / s.h) + s.R - s.B * Math.pow(2, -t / s.h), 4);
  },
} };
module.exports = S;
