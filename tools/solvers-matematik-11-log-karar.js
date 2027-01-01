// Matematik · questions/matematik-11-log-karar.js için bağımsız çözümler: kat, adım, parça ve kullanıcı sayıları tek tek
// denenir; sınır değerler tarama ya da ikiye bölme ile bulunur.
"use strict";
const S = {};
const E = 1e-9;
const lg = (b, x) => Math.log(x) / Math.log(b);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ilk = (a, kosul) => { for (let x = a; x < 5000000; x++) if (kosul(x)) return x; return NaN; };
const say = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
// artan d fonksiyonunda d ≥ 0 olan ilk noktayı ikiye bölerek bulur
const esik = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return b; };
// her adımda aralığı k parçaya bölerek tek kayıt kalana kadar geçen adım
const adim = (N, k) => { let n = 0, r = N; while (r > 1) { r = Math.ceil(r / k); n++; } return n; };

S["mat-11-log-karar-kolay"] = (s) => {
  if (s.kurgu === 1) return ilk(1, (x) => s.q + (s.m + s.k) * lg(s.b, x) > s.p + s.m * lg(s.b, x) + E);
  if (s.kurgu === 2) { let n = 0, kisi = 1; while (kisi < s.N) { kisi *= s.k; n++; } return n; }
  if (s.kurgu === 3) { const n = 2 ** s.e, K = s.p + s.m * Math.log2(n), L = s.q + s.r * Math.log2(n); return yuv(Math.max(K, L) - Math.min(K, L)); }
  if (s.kurgu === 4) return [s.a, s.b, s.c, s.d, s.g].filter((j) => -2.5 * Math.log10(10 ** (-0.4 * j)) <= s.L + E).length;
  return ilk(1, (n) => s.a - s.c * Math.log2(n) <= s.h + E);
};
S["mat-11-log-karar-orta"] = (s) => {
  if (s.kurgu === 1) { const x = 2 ** s.t, K = (z) => s.a + s.m * Math.log2(z); const c = K(x) - s.n * Math.log2(x); return c + s.n * Math.log2(4 * x) < K(4 * x) ? yuv(c) : NaN; }
  if (s.kurgu === 2) return Math.abs(s.p * adim(s.N, 2) - s.q * adim(s.N, 3));
  if (s.kurgu === 3) return say(1, 20 * s.b * s.D, (n) => { const x = n / s.D, g = Math.max(lg(s.a, x), lg(s.b, x)); return g >= -1 - E && g <= 1 + E; });
  if (s.kurgu === 4) { const son = (a0, a1) => { let n = 1; while (a0 + a1 * Math.log2(n + 1) <= s.B + E) n++; return n; }; return Math.abs(son(s.k0, s.k1) - son(s.l0, s.l1)); }
  { const M = (A, D) => Math.log10(A) + 2 * Math.log10(D) - s.c; return ilk(1, (x) => M(x, s.d) > M(s.A, s.r * s.d) + E); }
};
S["mat-11-log-karar-zor"] = (s) => {
  if (s.kurgu === 1) return say(1, 4000, (n) => { const x = Math.log2(n), K = s.c + (s.m + s.u) * x, B = s.c + s.u * s.s + s.m * x, M = s.c + s.u * s.s + s.w * s.t + (s.m - s.w) * x; return B < K - E && B < M - E; });
  if (s.kurgu === 2) { const m = (s.T1 - s.T2) / (Math.log2(2 ** s.b) - Math.log2(2 ** s.a)), c = s.T1 + m * s.a; return ilk(1, (n) => c - m * Math.log2(n) <= s.T + E) - 2 ** s.b; }
  if (s.kurgu === 3) return ilk(1, (x) => { let kalin = s.d, boy = x; while (kalin < s.H) { kalin *= 2; boy /= 2; } return boy >= s.l - E; });
  if (s.kurgu === 4) { const m = (D, t) => s.c + 5 * Math.log10(D) + 1.25 * Math.log10(t); const hedef = m(s.r * s.D, s.t0); return yuv(esik((t) => m(s.D, t) - hedef, 0.001, 100000), 4); }
  return say(2, 100000, (b) => lg(b, s.N) <= s.H + E && lg(b, s.q) - lg(b, 1) >= 1 - E);
};
const puan = (s, V, B) => Math.log2(V) + s.w * Math.log2(B);
S["yazili-mat-11-log-karar"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(puan(s, 2 ** s.a, 2 ** s.c));
    if (s.kurgu === 2) return yuv(s.c * Math.log2(2 ** s.a));
    if (s.kurgu === 3) return yuv(s.a + s.b * Math.log2(s.D / s.W + 1));
    if (s.kurgu === 4) return yuv(s.s + s.z * Math.log10(10 ** s.k));
    return yuv(s.R - s.m * Math.log2(2 ** s.p - 1 + 1));
  },
  1: (s) => {
    if (s.kurgu === 1) { const h = puan(s, 2 ** s.a, 2 ** s.c); return yuv(esik((x) => puan(s, x * 2 ** s.e, 2 ** s.f) - h, 0.001, 1e6), 5); }
    if (s.kurgu === 2) { const n = 2 ** s.a; return yuv(s.c * Math.log2(8 * n) - s.c * Math.log2(n)); }
    if (s.kurgu === 3) return ilk(1, (W) => s.a + s.b * Math.log2(s.D / W + 1) <= s.a + s.b * s.j + E);
    if (s.kurgu === 4) { const T = (A) => s.s + s.z * Math.log10(A), A0 = 10 ** s.k; return yuv(esik((x) => T(x * A0) - T(A0) - s.z * s.j, 0.001, 1e5), 5); }
    return ilk(0, (t) => s.R - s.m * Math.log2(t + 1) <= s.Y + E);
  },
  2: (s) => {
    if (s.kurgu === 1) { const h = puan(s, 2 ** s.a, 2 ** s.c); return yuv(esik((x) => puan(s, 2 ** s.e, x * 2 ** s.f) - h, 0.001, 1e6), 5); }
    if (s.kurgu === 2) return ilk(5, (t) => s.c * t < 2 ** t);
    if (s.kurgu === 3) return ilk(1, (D) => s.a + s.b * Math.log2(D / s.W + 1) >= s.a + s.b * Math.log2(s.D / s.W + 1) + s.b - E);
    if (s.kurgu === 4) return yuv(s.s + s.z * (s.k - 0.3));
    return ilk(0, (t) => s.R - (s.m / 2) * Math.log2(t + 1) <= s.Y + E);
  },
} };
module.exports = S;
