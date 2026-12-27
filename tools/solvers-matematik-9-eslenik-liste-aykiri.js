// Matematik · 9. sınıf eşlenik, sıralama algoritması ve kutu grafiği (questions/matematik-9-eslenik-liste-aykiri.js)
// için bağımsız çözümler: köklü ifadeleri Math.sqrt ile sayısal hesaplar, sıralamayı ve ters çevirmeyi adım adım
// çalıştırıp sayar, kutu grafiği sınırlarını beş sayılık özetten doğrudan hesaplar.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const LISTE = [[42, 17, 35, 8, 26], [13, 51, 29, 44, 6], [38, 22, 9, 47, 15], [27, 64, 11, 39, 52], [56, 18, 33, 7, 41], [19, 45, 8, 62, 30]];
S["mat-9-eslenik-payda"] = (s) => {
  const kk = s.kurgu || 1, r = Math.sqrt;
  if (kk === 1) return yuv(s.a / (r(s.m) - r(s.n)) / (r(s.m) + r(s.n)));
  if (kk === 2) return yuv((r(s.m) + r(s.n)) * (r(s.m) - r(s.n)));
  if (kk === 3) { let t = 0; for (let i = 1; i < s.N * s.N; i++) t += 1 / (r(i + 1) + r(i)); return yuv(t); }
  if (kk === 4) return yuv((r(s.m) + r(s.n)) ** 2);
  return yuv((r(s.m) + r(s.n)) ** 2 + (r(s.m) - r(s.n)) ** 2);
};
S["mat-9-liste-siralama"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 4) { let c = 0; const a = Array.from({ length: s.n }, (_, i) => s.n - i); for (let son = s.n - 1; son >= 1; son--) for (let i = 0; i < son; i++) { c++; if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]]; } return c; }
  if (kk === 5) { const a = Array.from({ length: s.n }, (_, i) => i); let c = 0; for (let i = 0, j = s.n - 1; i < j; i++, j--) { [a[i], a[j]] = [a[j], a[i]]; c++; } return c; }
  const a = LISTE[s.j - 1].slice();
  if (kk === 2 || kk === 3) { let c = 0; for (let i = 0; i < 4; i++) if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; c++; } return kk === 2 ? c : a[1]; }
  let c = 0, deg = true; while (deg) { deg = false; for (let i = 0; i < 4; i++) if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; c++; deg = true; } } return c;
};
S["mat-9-kutu-aykiri"] = (s) => {
  const kk = s.kurgu || 1, Q1 = s.q1, Q3 = s.q1 + 2 * s.k, IQR = Q3 - Q1, mn = s.q1 - s.ra, mx = Q3 + s.rb;
  if (kk === 1) return yuv(Q3 + 1.5 * IQR);
  if (kk === 2) return IQR;
  if (kk === 3) return yuv(Q1 - 1.5 * IQR);
  if (kk === 4) return mx - mn;
  for (let v = Q3; ; v++) if (v > Q3 + 1.5 * IQR) return v;
};
module.exports = S;
