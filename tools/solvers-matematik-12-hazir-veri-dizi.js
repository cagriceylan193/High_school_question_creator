// Matematik · 12. sınıf hazır veriler ve dizilerde eşik (questions/matematik-12-hazir-veri-dizi.js) için bağımsız
// çözümler: veriyi diziye koyup sıralayarak, toplayıp bölerek, oranları ayrı ayrı hesaplayarak; dizi terimlerini
// tek tek üreterek eşiği ve en küçük terimi arayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-12-hazir-veri"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(((s.z4 - s.z1) / s.z1) * 100);
  if (kk === 2) { const d = [s.a1, s.a2, s.a3, s.a4, s.a5, s.a6, s.a7].sort((a, b) => a - b); return d[3]; }
  if (kk === 3) { const d = [s.s1, s.s2, s.s3, s.s4, s.s5]; let art = 0; for (let i = 1; i < 5; i++) art += d[i] - d[i - 1]; return yuv(art / 4); }
  if (kk === 4) { const d = [s.u1, s.u2, s.u3, s.u4, s.u5]; return yuv(d.reduce((a, b) => a + b, 0) / d.length); }
  return yuv(s.M1 - s.m1 - (s.M2 - s.m2));
};
const yuzde = (pay, top) => (pay / top) * 100;
S["mat-12-hazir-veri-iki"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(yuzde(s.a, s.a + s.b) - yuzde(s.c, s.c + s.d));
  if (kk === 2) return yuv(yuzde(s.a, s.na) - yuzde(s.c, s.nb));
  if (kk === 3) return yuv(yuzde(s.k2 - s.k1, s.k1) - yuzde(s.e2 - s.e1, s.e1));
  if (kk === 4) return yuv((s.p1 * 10000) / (s.n1 * 1000) - (s.p2 * 10000) / (s.n2 * 1000));
  return yuv(yuzde(s.a, s.a + s.b) - yuzde(s.c, s.c + s.d));
};
S["mat-12-dizi-esik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let t = s.a; for (let n = 1; n <= 100; n++) { if (t > s.T) return n; t *= s.r; } return NaN; }
  if (kk === 2) { let c = 0; for (let n = 1; n <= 1000; n++) if (s.a + (n - 1) * s.d <= s.T) c++; return c; }
  if (kk === 3) { let t = s.b; for (let n = 1; n <= 100; n++) { if (t > s.p) return n; t *= 2; } return NaN; }
  if (kk === 4) { let m = Infinity; for (let n = 1; n <= 100; n++) m = Math.min(m, n * n - s.k * n + s.c); return m; }
  let t = s.A; for (let n = 1; n <= 100; n++) { if (t < s.T) return n; t /= 2; } return NaN;
};
module.exports = S;
