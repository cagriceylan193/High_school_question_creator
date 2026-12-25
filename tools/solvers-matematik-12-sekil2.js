// Matematik · 12. sınıf grafikten dizi, küre kesiti ve döndürme cisimleri (questions/matematik-12-sekil2.js) için bağımsız
// çözümler: diziyi terim terim üreterek, küre kesitini çemberle yatay doğrunun kesişiminden koordinatla bularak ve
// döndürme cisimlerinin hacmini ince dilimlerle (disk/halka toplamı) hesaplayıp yuvarlayarak (π = 3).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const terimler = (a, adim, n, carp) => { const t = [a]; for (let i = 1; i < n; i++) t.push(carp ? t[i - 1] * adim : t[i - 1] + adim); return t; };
S["mat-12-dizi-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return terimler(s.a, s.d, s.k)[s.k - 1];
  if (kk === 2) return terimler(s.a, s.d, 3)[2];
  if (kk === 3) return terimler(s.a, s.r, 6, true)[5];
  if (kk === 4) return terimler(s.a, s.d, s.n).reduce((t, v) => t + v, 0);
  const t = terimler(s.A, -s.e, 200); return t.findIndex((v) => v < 0) + 1;
};
// çember x² + y² = R² ile y = d doğrusunun kesişim yarı genişliği
const kesit = (R, d) => { let lo = 0, hi = R; for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; if (m * m + d * d < R * R) lo = m; else hi = m; } return lo; };
const KK = [[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [8, 6, 10], [24, 7, 25]];
S["mat-12-kure-kesit"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 4) { const T = [[25, 24, 20], [25, 24, 15], [25, 20, 7], [13, 12, 5], [10, 8, 6]][s.i - 1]; const d = (r) => { let lo = 0, hi = T[0]; for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; if (kesit(T[0], m) > r) lo = m; else hi = m; } return lo; }; return yuv(d(T[2]) - d(T[1])); }
  if (kk === 5) { const T = [[5, 2], [13, 1], [13, 8], [10, 4], [25, 18], [25, 5]][s.i - 1]; return yuv(kesit(T[0], T[0] - T[1])); }
  const [r, d, R] = KK[s.i - 1].map((v) => v * s.k);
  if (kk === 1) return yuv(kesit(R, d));
  if (kk === 2) { let lo = d, hi = 1000; for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; if (kesit(m, d) < r) lo = m; else hi = m; } return yuv(lo); }
  return yuv(3 * kesit(R, d) ** 2);
};
// eksen etrafında döndürme: yarıçap fonksiyonu (dış, iç) ile disk/halka toplamı
const hacim = (h, dis, ic) => { const N = 20000; let V = 0; for (let i = 0; i < N; i++) { const y = ((i + 0.5) * h) / N; V += 3 * (dis(y) ** 2 - ic(y) ** 2) * (h / N); } return Math.round(V * 1000) / 1000; };
S["mat-12-dondurme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return Math.round(hacim(s.b, () => s.a, () => 0));
  if (kk === 2) return Math.round(hacim(s.b, (y) => s.a * (1 - y / s.b), () => 0));
  if (kk === 3) return hacim(s.b, () => s.a, () => 0) / hacim(s.a, () => s.b, () => 0);
  if (kk === 4) return Math.round(hacim(s.b, () => s.dd + s.a, () => s.dd));
  return Math.round(hacim(2 * s.r, (y) => Math.sqrt(Math.max(0, s.r * s.r - (y - s.r) ** 2)), () => 0));
};
module.exports = S;
