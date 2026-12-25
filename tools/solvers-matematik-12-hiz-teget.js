// Matematik · 12. sınıf hız grafiğinde alan ve teğetten türev (questions/matematik-12-hiz-teget.js) için bağımsız çözümler:
// hız grafiğini parçalı doğrusal fonksiyon olarak kurup küçük adımlarla (orta nokta kuralı) toplayarak, teğeti iki
// noktadan kurup türevleri fonksiyonu yeniden yazıp simetrik fark bölümüyle sayısal olarak alarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const parcali = (pts) => (t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [t0, v0] = pts[i - 1], [t1, v1] = pts[i]; return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0); } return 0; };
const integral = (g, a, b, n = 20000) => { let top = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) top += g(a + (i + 0.5) * h) * h; return top; };
S["mat-12-hiz-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const t3 = s.t1 + s.dt + s.t4, g = parcali([[0, 0], [s.t1, s.V], [s.t1 + s.dt, s.V], [t3, 0]]); return yuv(integral(g, 0, t3)); }
  if (kk === 2) return yuv(integral(parcali([[0, s.v0], [s.T, s.v1]]), 0, s.T));
  if (kk === 3) { const V = s.c * (2 * s.h + s.dt), t3 = 2 * s.h + s.dt; return yuv(integral(parcali([[0, 0], [s.h, V], [s.h + s.dt, V], [t3, 0]]), 0, t3) / t3); }
  if (kk === 4) return yuv(integral(parcali([[0, s.a], [s.T, -s.b]]), 0, s.T));
  // V'yi deneyerek bul: alınan yol D olmalı
  const t3 = s.t1 + s.dt + s.t4;
  for (let V = 1; V <= 200; V++) if (Math.abs(integral(parcali([[0, 0], [s.t1, V], [s.t1 + s.dt, V], [t3, 0]]), 0, t3, 4000) - s.D) < 1e-3) return V;
  return NaN;
};
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
S["mat-12-teget-egim"] = (s) => {
  const kk = s.kurgu || 1, y0 = s.m * s.a + s.b;
  // teğet iki noktadan: A(a, y0) ve B(0, b)
  const egim = (y0 - s.b) / s.a;
  const f = (x) => y0 + egim * (x - s.a) + 0.45 * (x - s.a) * (x - s.a);
  if (kk === 1) return yuv(turev(f, s.a));
  if (kk === 2) return yuv(turev((x) => x * f(x), s.a));
  if (kk === 3) return yuv(turev((x) => f(x) * f(x), s.a));
  if (kk === 4) { const e2 = (y0 + 2 * s.m - y0) / 2; return yuv(y0 - e2 * s.a); }
  return yuv(turev((x) => f(2 * x), s.a / 2));
};
module.exports = S;
