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
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [11, 60, 61], [60, 11, 61]];
const ebob = (a, b) => (b ? ebob(b, a % b) : a);
S["mat-11-trig-oran-orta"] = (s) => {
  if (s.kurgu === 1) {
    const [p, q] = U[s.i - 1], t = (s.j === 2 ? 1 : -1) * p / q, [lo, hi] = [[90, 180], [180, 270], [270, 360]][s.j - 1];
    const th = kok((a) => sn(a) - t * cs(a), lo + 1e-9, hi - 1e-9);
    return yuv(cs(th) + sn(th), 9);
  }
  if (s.kurgu === 2) { let x = 0; while (s.q * sn((90 / s.p) * x) < s.q - 1e-9) x += 0.5; const a = s.q, b = 90 / x; return yuv(a * sn(b * (s.m * s.p) / 3), 6); }
  if (s.kurgu === 3) { const N1 = s.g * s.a, N2 = s.g * s.b; let d = 0; do d++; while (d % N1 || d % N2); return yuv((d / N1) * 2); }
  if (s.kurgu === 4) { const m = (6 * s.r * s.n * s.N1) / s.N2; let yol = 0, tur = 0; while (yol < m - 1e-6) { yol += (s.N1 / s.N2) * 2 * 3 * s.r; tur++; } return tur; }
  { const T = s.p + s.q + s.s, acilar = [s.p, s.q, s.s].map((k) => { let a = 0; while (Math.abs(a / 360 - k / T) > 1e-9) a++; return a; }); return Math.max(...acilar) - Math.min(...acilar); }
};
S["mat-11-trig-oran-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, q, c] = U[s.i - 1]; const x = kok((t) => q * c * s.k * sn(t) - p * c * s.k * cs(t), 180, 270); return yuv(q * c * s.k * sn(x), 6); }
  if (s.kurgu === 2) { const N = s.a * s.b * (s.b % 4) + 4 * s.a * s.b * (s.n - 1) + s.e; let say = 0; for (let t = 0; t <= N; t++) if (t % (4 * s.a) === s.a && t % (4 * s.b) === s.b) say++; return say; }
  if (s.kurgu === 3) {
    const th = (2 * (360 * s.t + [30, 150, 210, 330][s.i - 1])) / s.m, N1 = (s.N * s.m) / 2;
    let phi = 0; const adim = 1000; for (let i = 0; i < adim; i++) phi -= ((th / adim) * N1) / s.N; // dişler eşit sayıda ilerler
    return yuv(s.H + s.r * sn(phi), 6);
  }
  if (s.kurgu === 4) { const v = 1, n = kok((t) => (v * t) / s.r - (v * t) / (s.r + s.d) - 2 * Math.PI, 1e-6, 1e7); return yuv((v * n) / (2 * Math.PI * (s.r + s.d)), 2); }
  {
    const d = s.w === 1 ? s.c + s.j : s.c - s.j, M = s.c + 2 * s.j;
    // orta çizgi m ve genlik a taranır: en büyük değer M, doğru y = d'nin kesim aralıklarının oranı istenen
    for (let a = 1; a <= 100; a++) { const m = M - a, h = (d - m) / a; if (Math.abs(h) >= 1) continue; const X = []; let once = Math.sin(0.5 * R) - h; for (let x = 1; X.length < 3 && x < 1500; x++) { const simdi = sn(x + 0.5) - h; if (once < 0 && simdi >= 0 && !X.length) X.push(kok((t) => sn(t) - h, x - 0.5, x + 0.5)); else if (X.length && once * simdi < 0) X.push(kok((t) => sn(t) - h, x - 0.5, x + 0.5)); once = simdi; }
      const oran = (X[1] - X[0]) / (X[2] - X[1]); if (Math.abs(oran - (s.w === 1 ? 0.5 : 2)) < 1e-6) return m - a; }
  }
};
module.exports = S;
