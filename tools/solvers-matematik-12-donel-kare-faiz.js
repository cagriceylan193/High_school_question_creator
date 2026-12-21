// Matematik · dönel cisim, iç içe kareler, bileşik faiz (questions/matematik-12-donel-kare-faiz.js) için bağımsız
// çözümler: döndürülen bölgeyi eksene dik ince dilimlere bölüp her dilimin oluşturduğu diski (ya da halkayı) toplayarak
// (π = 3); kareleri/üçgenleri köşe koordinatlarından tek tek çizip alanlarını ayakkabı bağı formülüyle hesaplayarak
// (sonsuz toplamda terimler yeterince küçülene kadar toplayarak); parayı yıl yıl büyüterek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const PI = 3, N = 200000;
// yarıçap fonksiyonu R(y) ve iç yarıçap r(y) ile 0..H arasında hacim
const hacim = (H, R, r = () => 0) => { let v = 0; const dy = H / N; for (let i = 0; i < N; i++) { const y = (i + 0.5) * dy; v += PI * (R(y) ** 2 - r(y) ** 2) * dy; } return v; };
S["mat-12-donel-cisim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(Math.round(hacim(s.b, () => s.a) * 1000) / 1000);
  if (kk === 2) return yuv(Math.round(hacim(s.h, (y) => s.a * (1 - y / s.h)) * 1000) / 1000);
  if (kk === 3) return yuv(Math.round(hacim(2 * s.r, (y) => Math.sqrt(Math.max(0, s.r * s.r - (y - s.r) ** 2))) * 1000) / 1000);
  if (kk === 4) return yuv(Math.round(hacim(s.h, () => s.d + s.a, () => s.d) * 1000) / 1000);
  return yuv(Math.round(hacim(s.h1 + s.h2, (y) => (y <= s.h1 ? s.r : s.r * (1 - (y - s.h1) / s.h2))) * 1000) / 1000);
};
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const orta = (P) => P.map((p, i) => { const q = P[(i + 1) % P.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; });
const kare = (A) => { const a = Math.sqrt(A); return [[0, 0], [a, 0], [a, a], [0, a]]; };
S["mat-12-ic-ice-kareler"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let P = kare(s.A); for (let i = 1; i < 4; i++) P = orta(P); return yuv(alan(P)); }
  if (kk === 2) { let P = kare(s.A), t = 0; for (let i = 0; i < s.n; i++) { t += alan(P); P = orta(P); } return yuv(t); }
  if (kk === 3) { let P = kare(s.A), t = 0; for (let i = 0; i < 80; i++) { t += alan(P); P = orta(P); } return yuv(t); }
  if (kk === 4) { const a = Math.sqrt((4 * s.A) / Math.sqrt(3)); let P = [[0, 0], [a, 0], [a / 2, (a * Math.sqrt(3)) / 2]], t = 0; for (let i = 0; i < 80; i++) { t += alan(P); P = orta(P); } return yuv(t); }
  let P = kare(s.A); for (let n = 1; n < 100; n++) { if (alan(P) < 1 - 1e-12) return n; P = orta(P); } return NaN;
};
S["mat-12-bilesik-faiz"] = (s) => {
  const kk = s.kurgu || 1;
  const buyut = (P, r, n) => { let b = P; for (let i = 0; i < n; i++) b += (b * r) / 100; return b; };
  if (kk === 1) return yuv(buyut(s.P, s.r, s.n));
  if (kk === 2) return yuv(buyut(s.P, s.r, s.n) - s.P);
  if (kk === 3) { const basit = s.P + 2 * ((s.P * s.r) / 100); return yuv(buyut(s.P, s.r, 2) - basit); }
  if (kk === 4) { for (let r = 1; r <= 100; r++) if (Math.abs(buyut(s.P, r, 1) - s.P1) < 1e-6 && Math.abs(buyut(s.P, r, 2) - s.P2) < 1e-6) return r; return NaN; }
  let b = 1000, n = 0; while (b <= 2000) { b = buyut(b, s.r, 1); n++; } return n;
};
module.exports = S;
