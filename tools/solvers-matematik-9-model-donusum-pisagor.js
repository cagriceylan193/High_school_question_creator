// Matematik · 9. sınıf tablodan doğrusal model, koordinat dönüşümleri ve Pisagor problemleri
// (questions/matematik-9-model-donusum-pisagor.js) için bağımsız çözümler: doğruyu tablodaki iki satırdan kurup ilgili
// değeri adım adım arayarak; noktayı dönüşüm adımlarını sırayla uygulayarak taşıyıp; uzunlukları koordinatlarla
// hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const dogru = (x1, y1, x2, y2) => { const m = (y2 - y1) / (x2 - x1); return (x) => y1 + m * (x - x1); };
S["mat-9-dogrusal-tablo"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const h = dogru(0, s.h0, s.t1, s.h0 - s.r * s.t1); for (let i = 0; i <= 100000; i++) if (h(i / 100) <= 1e-9) return yuv(i / 100); return NaN; }
  if (kk === 2) { const b = dogru(s.t1, s.b0 + s.r * s.t1, s.t2, s.b0 + s.r * s.t2); for (let i = 0; i <= 100000; i++) if (b(i / 100) >= 100 - 1e-9) return yuv(i / 100); return NaN; }
  if (kk === 3) { const f = dogru(s.x1, s.m * s.x1 + s.n, s.x2, s.m * s.x2 + s.n); for (let i = -10000; i <= 10000; i++) if (Math.abs(f(i / 100)) < 1e-9) return yuv(i / 100); return NaN; }
  if (kk === 4) { const y = dogru(0, s.F, s.k1, s.F - s.k1 / s.e); for (let km = 0; km <= 5000; km++) if (y(km) <= 1e-9) return km; return NaN; }
  for (let w = 1; w <= 200; w++) if (s.a + s.d * w >= s.S) return w;
  return NaN;
};
const yansY = ([x, y]) => [-x, y], yansX = ([x, y]) => [x, -y], don90 = ([x, y]) => [-y, x], yansYX = ([x, y]) => [y, x];
S["mat-9-donusum-koordinat"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const [a, b] = yansY([s.px, s.py]); return a + s.u + b + s.w; }
  if (kk === 2) { const [a, b] = yansX(don90([s.px, s.py])); return a + b; }
  if (kk === 3) { const d = s.a - s.px; return s.a + d; }
  if (kk === 4) { const v = [s.qx - s.px, s.qy - s.py]; return s.c1 + v[0] + s.c2 + v[1]; }
  return yansX(yansYX([s.px, s.py]))[0];
};
S["mat-9-pisagor-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const a = 4 * s.k, b = 3 * s.k; return yuv(a + b - Math.hypot(a, b)); }
  if (kk === 2) { const T = s.i === 1 ? [6, 8, 10] : [5, 12, 13], L = T[2] * s.k, h1 = Math.sqrt(L * L - (T[0] * s.k) ** 2), h2 = Math.sqrt(L * L - (T[1] * s.k) ** 2); return yuv(h1 - h2); }
  if (kk === 3 || kk === 4) return yuv(Math.hypot(s.a, s.b));
  return yuv(Math.sqrt(s.c * s.c - s.p * s.p));
};
module.exports = S;
