// Matematik · questions/matematik-11-trig-oran.js için bağımsız çözümler: oranlar sayısal olarak ölçülür (grafik taraması,
// yay uzunluğunu küçük parçalarla toplama, dönmeyi adım adım benzetme, köklerin taranması).
"use strict";
const S = {};
const R = Math.PI / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const sn = (a) => Math.sin(a * R), cs = (a) => Math.cos(a * R);
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const i = Math.sign(g(a)); for (let n = 0; n < 200; n++) { const m = (a + b) / 2; if (Math.sign(g(m)) === i) a = m; else b = m; } return (a + b) / 2; };
// yarıçapı r olan, açısı aci (radyan) yayın uzunluğu: kirişlerin toplamı
const yayboyu = (r, aci, n = 20000) => n * 2 * r * Math.sin(aci / (2 * n));
const genlik = (g) => { let en = -1e18, az = 1e18; for (let x = 0; x < 360; x += 0.25) { en = Math.max(en, g(x)); az = Math.min(az, g(x)); } return (en - az) / 2; };
const periyot = (g) => { for (let T = 1; T <= 360; T++) if ([7, 31, 77, 123].every((x) => Math.abs(g(x + T) - g(x)) < 1e-9)) return T; return NaN; };

S["mat-11-trig-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.a * sn(x), g = (x) => s.b * sn(s.m * x); return yuv((genlik(f) / genlik(g)) * (periyot(f) / periyot(g))); }
  if (s.kurgu === 2) { const aci = kok((a) => yayboyu(s.r, a) - s.t * s.r, 0, 2 * Math.PI - 0.001); return yuv(yayboyu(s.R, aci), 4); }
  if (s.kurgu === 3) { const dakika = 360; return yuv((yayboyu(s.a, dakika * 6 * R, 20000) ) / (yayboyu(s.b, dakika * 0.5 * R)), 1); }
  if (s.kurgu === 4) { const A = 2 * s.k, d = (s.i > 2 ? -1 : 1) * s.k, K = []; for (let x = 0; x <= 360; x++) if (Math.abs(A * sn(x) - d) < 1e-9) K.push(x); return K[(s.i - 1) % 2]; }
  { const yol = (s.n / 60) * 2 * Math.PI * s.r; return yuv(yol / s.R / Math.PI, 9); }
};
module.exports = S;
