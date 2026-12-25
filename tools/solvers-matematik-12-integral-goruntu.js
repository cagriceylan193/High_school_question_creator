// Matematik · 10/12. sınıf grafikten integral ve görüntü (questions/matematik-12-integral-goruntu.js) için bağımsız
// çözümler: fonksiyonu köşe noktalarından parçalı doğrusal olarak kurup integrali orta nokta kuralıyla toplayarak,
// görüntüyü ve f(x) = k çözümlerini x'i ince adımlarla tarayarak, tam sayı noktalarında değeri doğrudan hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const fonk = (xs, ys) => (t) => { for (let i = 1; i < xs.length; i++) if (t <= xs[i] + 1e-12) return ys[i - 1] + ((ys[i] - ys[i - 1]) * (t - xs[i - 1])) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };
const integral = (g, a, b, n = 60000) => { let t = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) t += g(a + (i + 0.5) * h) * h; return t; };
const X4 = [0, 2, 4, 6], X5 = [0, 2, 4, 6, 8];
S["mat-12-integral-grafik"] = (s) => {
  const kk = s.kurgu || 1, Y = [s.y0, s.y1, s.y2, s.y3];
  if (kk === 1) return yuv(integral(fonk(X4, Y), 0, 6));
  if (kk === 2) return yuv(integral(fonk(X4, [s.a, 0, -s.b, 0]), 0, 6));
  if (kk === 3) { const g = fonk(X4, [0, s.a, 0, -s.b]); return yuv(integral((t) => Math.abs(g(t)), 0, 6)); }
  if (kk === 4) { const g = fonk(X4, Y); return yuv(integral((t) => g(t) + s.c, 0, 6)); }
  const g = fonk(X4, Y), h = 1e-6; return yuv(integral((t) => (g(Math.min(6, t + h)) - g(Math.max(0, t - h))) / (2 * h), 0, 6, 6000));
};
S["mat-10-grafik-goruntu"] = (s) => {
  const kk = s.kurgu || 1, Y = [s.y0, s.y1, s.y2, s.y3, s.y4], g = fonk(X5, Y);
  if (kk === 1) { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 8000; i++) { const v = g(i / 1000); lo = Math.min(lo, v); hi = Math.max(hi, v); } let n = 0; for (let k = Math.ceil(lo - 1e-9); k <= hi + 1e-9; k++) n++; return n; }
  if (kk === 2) return yuv(g(g(2)));
  if (kk === 3) { // işaret değişimlerini say (tam sıfıra düşen örnekleri atlayarak)
    let n = 0, isaret = Math.sign(g(0) - s.kv); for (let i = 1; i <= 80000; i++) { const v = Math.sign(g(i / 10000) - s.kv); if (v !== 0) { if (isaret !== 0 && v !== isaret) n++; isaret = v; } } return n;
  }
  if (kk === 4) { let n = 0; for (let x = 0; x <= 8; x++) if (g(x) > 1e-9) n++; return n; }
  return yuv(g(3) + g(5));
};
module.exports = S;
