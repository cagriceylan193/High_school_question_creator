// Matematik · questions/matematik-11-ustel-log-grafik.js için bağımsız çözümler: kurallar verilen noktalardan
// sayısal kök bulmayla kurulur; uzaklık, sayım ve alanlar deneme ve ölçmeyle bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const lg = (b, x) => Math.log(x) / Math.log(b);
// g'nin [lo, hi] aralığında işaret değiştiren kökü
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 300; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

S["mat-11-ustel-log-grafik-kolay"] = (s) => {
  if (s.kurgu === 1) { const a = kok((t) => s.c * Math.pow(t, s.p) - s.Q, 1, 100), k = s.c; return yuv(k * Math.pow(a, s.n), 4); }
  if (s.kurgu === 2) { const F = [(x) => Math.pow(0.5, x), (x) => Math.pow(s.lo, x), (x) => Math.pow(s.hi, x)]; const P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][s.z - 1]; return yuv(F[P[0]](s.n) + F[P[1]](s.n)); }
  if (s.kurgu === 3) { const xa = kok((x) => x + s.m - s.k, -100, 100), xb = kok((x) => lg(s.b, x) - s.k, 1e-6, 1e6); return yuv(Math.abs(xb - xa), 5); }
  if (s.kurgu === 4) { const g = (x) => Math.pow(s.b, Math.abs(x - s.h)) + s.c - s.U; return yuv(kok(g, s.h, s.h + 30) - kok(g, s.h - 30, s.h), 5); }
  return yuv(kok((m) => lg(s.b, m * s.X) - (s.p + s.k), 1e-3, 1e6), 4);
};
S["mat-11-ustel-log-grafik-orta"] = (s) => {
  if (s.kurgu === 1) { let t = s.N, art = 0; for (let g = 1; g <= s.T; g++) { art = t; t *= 2; } for (let g = 0; g < s.m; g++) t += art; return t; }
  if (s.kurgu === 2) return yuv(kok((t) => lg(2, s.A) + t / s.a - (lg(2, s.A * Math.pow(2, s.k)) + t / s.b), 0, 1000), 5);
  if (s.kurgu === 3) { const f = (x) => Math.pow(s.B, x), g = (x) => kok((y) => Math.pow(s.c, y) - x, -20, 40); return yuv(f(g(s.U)) + g(f(s.w)), 5); }
  if (s.kurgu === 4) { const a = kok((t) => Math.pow(t, s.p) + s.c - s.X, 1, 100); return yuv(Math.pow(a, s.n) + s.c, 4); }
  return yuv(Math.pow(s.b, kok((h) => lg(s.b, s.M) + h - s.r * h, 1e-9, 50)), 4);
};
S["mat-11-ustel-log-grafik-zor"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let x = 1; x <= s.N; x++) for (let y = 0; y <= 20; y++) if (Math.pow(s.b, y) <= x) n++; return n; }
  if (s.kurgu === 2) { const B = (h) => s.c * Math.pow(s.b * s.b, h), h = kok((t) => B(t) - Math.pow(s.b, t) - s.N, 0, 20); return yuv(alan([[Math.pow(s.b, h), 0], [B(h), 0], [B(h), h], [Math.pow(s.b, h), h]]), 4); }
  if (s.kurgu === 3) { const f = (x) => Math.pow(s.b * s.b, x), g = (x) => s.m * Math.pow(s.b, x) + s.n, x = kok((t) => f(t) - g(t), 0, 10); return yuv(alan([[0, f(0)], [0, g(0)], [x, f(x)]]), 4); }
  if (s.kurgu === 4) { // h: iki noktada k değerleri eşit olmalı
    const h = kok((t) => (s.y1 - lg(s.b, s.x1 - t)) - (s.y1 + 1 - lg(s.b, s.x2 - t)), -100, s.x1 - 1e-9), k = s.y1 - lg(s.b, s.x1 - h);
    return yuv(kok((x) => lg(s.b, x - h) + k, h + 1e-9, h + 1e6), 4); }
  const T = [s.V0, s.V1, s.V2], r = (T[1] - T[2]) / (T[0] - T[1]); return yuv(kok((C) => (T[1] - C) - r * (T[0] - C), -1000, 1000), 5);
};
S["yazili-mat-11-ustel-log-grafik"] = { parts: {
  0: (s) => [
    () => yuv(kok((x) => s.s * (x - s.r), -100, 100), 5),
    () => yuv((Math.pow(s.b, s.p) + Math.pow(s.b, s.p + 2 * s.d)) / 2 + s.c, 5),
    () => yuv(s.a * Math.pow(2, -1) + s.c * Math.pow(4, -1), 5),
    () => yuv(kok((q) => s.c * Math.pow(s.b, -20) + q - s.q, 0, 1000), 3),
    () => { const F = (x) => Math.log((x - s.h) ** 2) / Math.log(s.b) - 2 * s.m; return yuv(kok(F, s.h + 1e-6, s.h + 1000) - kok(F, s.h - 1000, s.h - 1e-6), 5); },
  ][s.kurgu - 1](),
  1: (s) => [
    () => yuv(kok((x) => lg(s.b, s.s * (x - s.r)) - s.p, s.r + 1e-9, s.r + 1e6), 5),
    () => yuv(Math.pow(s.b, (s.p + s.q) / 2) + s.c, 5),
    () => yuv(kok((t) => s.a * Math.pow(2, -t / s.h) - s.c * Math.pow(4, -t / s.h), 0, 200), 5),
    () => yuv(kok((p) => s.c * Math.pow(s.b, p - p) + s.q - s.R + (p - s.p), -50, 50), 5),
    () => yuv(kok((x) => lg(s.b, (x - s.h) ** 2) - (lg(s.b, x - s.h) + s.t), s.h + 1e-6, s.h + 1e6), 5),
  ][s.kurgu - 1](),
  2: (s) => [
    () => { let n = 0; for (let x = s.r - 5; x <= s.r + 1000; x++) if (s.s * (x - s.r) > 0 && lg(s.b, s.s * (x - s.r)) <= s.j + 1e-9) n++; return n; },
    () => yuv((Math.pow(s.b, s.p) + Math.pow(s.b, s.q)) / 2 - Math.pow(s.b, (s.p + s.q) / 2), 5),
    () => yuv(kok((t) => s.a * Math.pow(2, -t / s.h) + s.c * Math.pow(4, -t / s.h) - s.T, 0, 500), 5),
    () => yuv(kok((x) => s.c * Math.pow(s.b, x - s.p) + s.q - s.c * Math.pow(s.b, x), -10, 20), 5),
    () => { const F = (x) => lg(s.b, (x - s.h) ** 2), x = kok((u) => F(u) - (lg(s.b, u - s.h) + s.t), s.h + 1e-6, s.h + 1e6); const B = Math.pow(s.b, s.m); return yuv(alan([[s.h - B, 2 * s.m], [s.h + B, 2 * s.m], [x, F(x)]]), 4); },
  ][s.kurgu - 1](),
} };
module.exports = S;
