// Matematik · yetişme ve karşılaşma, üslü büyüme, bütçe eşitsizlikleri (questions/matematik-9-yetisme-katlanma-butce.js)
// için bağımsız çözümler: araçları küçük zaman adımlarıyla ilerletip konumlarını karşılaştırarak; büyümeyi adım adım
// çarparak ya da birim küpleri sayarak; eşitsizliklerde tam sayıları tek tek deneyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
S["mat-9-hareket-yetisme"] = (s) => {
  const kk = s.kurgu || 1, dt = 1 / 600;
  if (kk === 1) { for (let t = 0; t < 100; t += dt) { const A = s.v1 * (t + s.t0), B = s.v2 * t; if (B >= A - 1e-9) return yuv(t); } return NaN; }
  if (kk === 2) { for (let t = 0; t < 100; t += dt) if (s.v1 * t + s.v2 * t >= s.D - 1e-9) return yuv(t); return NaN; }
  if (kk === 3) { for (let t = dt; t < 1000; t += dt) if (s.v1 * t - s.v2 * t >= s.C - 1e-9) return yuv(t); return NaN; }
  if (kk === 4) { for (let t = dt; t < 1000; t += dt) if (s.v1 * t + s.v2 * t >= s.C - 1e-9) return yuv(t); return NaN; }
  // tren: önün konumu; arka = ön − boy
  for (let t = 0; t < 10000; t += 0.01) if (s.v * t - s.Ltr >= s.Lt - 1e-9) return yuv(t); return NaN;
};
S["mat-9-us-katlanma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let n = s.N0; for (let t = 0; t < s.T; t += s.d) n *= 2; return n; }
  if (kk === 2) { let kat = 1, n = 0; while (kat <= s.Lk) { kat *= 2; n++; } return n; }
  if (kk === 3) { let yeni = 1; for (let i = 0; i < s.n; i++) yeni *= 3; return yeni; }
  if (kk === 4) { const k = Math.pow(2, s.a); let v = k * k * k, m = 0; while (v > 1) { v /= 2; m++; } return m; }
  const bir = Math.pow(3, s.a) / Math.pow(3, s.b); let c = 0; for (let i = 0; i < bir; i++) for (let j = 0; j < bir; j++) c++; return c;
};
S["mat-9-esitsizlik-butce"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let n = 0; while (s.F + s.p * (n + 1) <= s.B) n++; return n; }
  if (kk === 2) { for (let x = 0; x < 100000; x++) if (s.a + s.m1 * x < s.m2 * x) return x; return NaN; }
  if (kk === 3) { for (let y = 0; y <= 100; y++) if (s.s1 + s.s2 + y >= 3 * s.T) return y; return NaN; }
  if (kk === 4) { let n = 0; while (s.c + s.w * (n + 1) <= s.W) n++; return n; }
  let n = 0; while (s.S0 + s.s * n < s.G) n++; return n;
};
module.exports = S;
