// Matematik · questions/matematik-11-ustel-yorum.js için bağımsız çözümler: model zaman zaman uygulanır, parametreler taranarak ya da ikiye bölmeyle bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// artan ya da azalan g için g(x) = y kökü (ikiye bölme)
const kok = (g, y, a, b) => { let lo = a, hi = b; const art = g(b) > g(a); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) < y) === art) lo = m; else hi = m; } return (lo + hi) / 2; };
// n kez art arda çarpma
const carp = (x, r, n) => { for (let i = 0; i < n; i++) x *= r; return x; };
const ilk = (kosul, ust = 10000) => { for (let t = 0; t <= ust; t++) if (kosul(t)) return t; return NaN; };
S["mat-11-ustel-yorum-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(100 - s.D * Math.pow(2, -0 / s.h));
  if (s.kurgu === 2) { const V = [s.A]; for (let t = 1; t <= 2; t++) V.push((V[t - 1] / s.q) * s.p); return yuv(V[1] - V[2]); }
  if (s.kurgu === 3) { const a = 0.45, f0 = s.c + s.k; return yuv(ilk((k) => s.c + k * Math.pow(a, 0) === f0)); }
  if (s.kurgu === 4) { const A = [s.a, s.a * s.m], B = [s.b, s.b * s.n]; return (B[1] / B[0]) / (A[1] / A[0]); }
  { const N1 = (t) => s.A * Math.pow(2, t / s.d), N2 = (t) => s.A * Math.pow(2, s.j) * Math.pow(2, t / s.d), hedef = s.A * 1000; return yuv(kok(N1, hedef, 0, 500) - kok(N2, hedef, -100, 500)); }
};
S["mat-11-ustel-yorum-orta"] = (s) => {
  if (s.kurgu === 1) { const M = Math.pow(s.p / s.q, s.m), gun = kok((r) => carp(1, r, s.m), M, 0.5, 5); return carp(1, gun, s.n); }
  if (s.kurgu === 2) { let a = s.a, b = s.b; for (let t = 0; t < s.n; t++) { a *= s.r; b *= s.s; } return a / b; }
  if (s.kurgu === 3) { const T = (S0) => S0 - (S0 - s.B) * Math.pow(0.5, (s.n * s.h) / s.h); return yuv(T(s.S + s.d) - T(s.S)); }
  if (s.kurgu === 4) { let fark = s.D, t = 0; while (!(s.L - fark > s.L - s.e)) { fark = (fark * s.p) / s.q; t++; } return t; }
  { const oran = (t) => (500 * Math.pow(s.b, t / s.k)) / (800 * Math.pow(s.c, t / s.m)); return oran(2 * s.T) / oran(s.T); }
};
S["mat-11-ustel-yorum-zor"] = (s) => {
  if (s.kurgu === 1) { const k0 = s.m * s.q * s.q, P = [1, 2].map((t) => s.c + k0 * Math.pow(s.p / s.q, t)); const a = (P[1] - s.c) / (P[0] - s.c); const k = kok((x) => x * a, P[0] - s.c, 0, 100000); return yuv(s.c + k, 4); }
  if (s.kurgu === 2) { const olcum = s.L - s.D / Math.pow(2, s.j), tm = s.j * s.h, h = kok((x) => s.L - s.D * Math.pow(2, -tm / x), olcum, 0.1, 100); return yuv(kok((t) => s.D * Math.pow(2, -t / h), s.D / Math.pow(2, s.m), 0, 1000), 4); }
  if (s.kurgu === 3) { const sure = (R) => kok((t) => R + (s.T0 - R) * Math.pow(2, -t / s.h), s.X, 0, 2000); return yuv(sure(s.S) - sure(s.R), 4); }
  if (s.kurgu === 4) { let Y = s.B; for (let ay = s.k; ay <= 12 * s.n; ay += s.k) Y *= 2; return Y / carp(s.a, s.b, s.n); }
  { const A = (t) => s.A * Math.pow(s.b, t), B = (t) => (s.A / Math.pow(s.b, s.j)) * Math.pow(s.b * s.b, t); return yuv(kok(A, B(s.n), 0, 100), 4); }
};
S["yazili-mat-11-ustel-yorum"] = { parts: (() => {
  const V = (s) => (t) => s.c + 16 * s.m * Math.pow(0.5, t / s.h);
  const A = (s) => { const v0 = s.a * s.q ** 4, v2 = s.a * s.q ** 2 * s.p ** 2, r = Math.sqrt(v2 / v0); return { v0, r }; };
  const Br = (s) => Math.sqrt((s.b * s.w ** 2 * s.z ** 2) / (s.b * s.w ** 4));
  const N = (s) => (dk) => 100 * s.N * Math.pow(s.b, dk / s.d);
  const f = (s) => (x) => s.a * Math.pow(2, x) - s.d;
  return {
    0: (s) => [() => yuv(V(s)(100000), 4), () => A(s).r, () => N(s)(60) / N(s)(0), () => yuv(f(s)(0) + s.d), () => (s.A * s.p) / s.q / s.A][s.kurgu - 1](),
    1: (s) => [() => yuv(V(s)(2 * s.h)), () => Br(s), () => yuv(N(s)(120)), () => yuv(kok(f(s), 0, -2, 20), 4), () => (s.B * s.z) / s.w / s.B][s.kurgu - 1](),
    2: (s) => [() => yuv(kok(V(s), s.c + 2 * s.m, 0, 200), 4), () => yuv(carp(A(s).v0, A(s).r, 3)), () => ilk((t) => Math.round(N(s)(t)) >= 100 * s.N * s.b ** s.k), () => ilk((u) => { for (let x = -60; x <= 30; x += 0.5) if (f(s)(x) + u < 0) return false; return true; }), () => yuv(carp(s.A, s.p / s.q, 2) - carp(s.B, s.z / s.w, 2), 4)][s.kurgu - 1](),
  };
})() };
module.exports = S;
