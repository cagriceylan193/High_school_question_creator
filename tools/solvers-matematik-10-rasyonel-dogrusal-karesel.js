// Matematik · 10. sınıf rasyonel, doğrusal ve karesel modeller (questions/matematik-10-rasyonel-dogrusal-karesel.js)
// için bağımsız çözümler: bilinmeyeni küçük adımlarla ya da tam sayı tam sayı tarayıp denklemi sağlayan değeri bulur;
// doğrusal modelleri adım adım ilerleterek eşitlendikleri anı, eşitsizliği sağlayan tam sayıları tek tek sayar.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kok = (g, a, b, h) => { for (let x = a; x <= b; x += h) if (Math.abs(g(x)) < 1e-9) return yuv(x); return NaN; };
S["mat-10-hiz-rasyonel"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const k = [10, 20, 30, 10, 20, 10, 20, 20, 30, 30, 30, 10][s.j - 1], d = [60, 80, 100, 120, 150, 200, 120, 240, 180, 360, 100, 300][s.j - 1], T = [5, 6, 7, 7, 8, 9, 5, 7, 5, 7, 5, 11][s.j - 1]; return kok((v) => d / v + d / (v + k) - T, 1, 300, 1); }
  if (kk === 2) return kok((b) => 1 / s.a + 1 / b - 1 / s.c, 1, 200, 1);
  if (kk === 3) { const p0 = 5 * s.i, k = [1, 5][s.j - 1], P = (s.n * p0 * (p0 - k)) / k; return kok((p) => P / (p - k) - P / p - s.n, k + 1, 500, 1); }
  if (kk === 4) { const A = [40, 60, 80, 100][s.j - 1], V = (A * s.i) / 10; return kok((t) => (A * t) / (t + s.B) - V, 1, 200, 1); }
  const v0 = [12, 10, 15, 9, 14, 20][s.j - 1], w = [4, 2, 5, 3, 6, 5][s.j - 1], d = [32, 24, 40, 24, 40, 75][s.j - 1], T = [6, 5, 6, 6, 7, 8][s.j - 1];
  return kok((v) => d / (v + w) + d / (v - w) - T, w + 1, 200, 1) || v0 * NaN;
};
S["mat-10-dogrusal-kesisim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const q = s.p + s.g, a = s.b + s.n * s.g; let A = a, B = s.b; for (let t = 0; t <= 1000; t++) { if (A === B) return t; A += s.p; B += q; } return NaN; }
  if (kk === 2) { const G = s.F + s.e, r = s.s + s.u; for (let t = 0; t <= 100000; t++) if (G + s.s * t < s.F + r * t) return t; return NaN; }
  if (kk === 3) { const r1 = s.r2 + s.u, h1 = s.h2 + s.u * s.t; for (let t = 0; t <= 100; t += 0.5) if (Math.abs(h1 - r1 * t - (s.h2 - s.r2 * t)) < 1e-9) return t; return NaN; }
  if (kk === 4) { const V1 = s.V2 + (s.a + s.b) * s.t; let A = V1, B = s.V2; for (let t = 0; t <= 1000; t++) { if (A === B) return t; A -= s.a; B += s.b; } return NaN; }
  const k1 = s.k2 + s.u, F2 = s.F1 + s.u * 10 * s.t; for (let km = 0; km <= 100000; km++) if (s.F1 + k1 * km === F2 + s.k2 * km) return km; return NaN;
};
S["mat-10-karesel-esitsizlik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const t2 = s.t1 + s.g, vv = 5 * (s.t1 + t2), H = 5 * s.t1 * t2; let c = 0; const h = 0.001; for (let t = 0; t <= 20; t += h) if (-5 * t * t + vv * t > H) c++; return Math.round(c * h * 100) / 100; }
  if (kk === 2) { const b = s.a + s.w; let c = 0; for (let p = 0; p <= 200; p++) if (-(p - s.a) * (p - b) > 0) c++; return c; }
  if (kk === 3) { const r2 = s.r1 + s.g, L = s.r1 + r2, A = s.r1 * r2; let c = 0; for (let x = 1; x < L; x++) if (x * (L - x) >= A) c++; return c; }
  if (kk === 4) { const p = s.c + s.u; for (let n = 0; n <= 100000; n++) if (p * n - s.c * n - s.F >= 0) return n; return NaN; }
  let en = 0; for (let w = 1; w <= 200; w++) if ((s.a + 2 * w) ** 2 - s.a ** 2 <= s.M) en = w; return en;
};
module.exports = S;
