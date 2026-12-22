// Matematik · ortak teğet, radyan ve yay, yüzde şeridi (questions/matematik-11-teget-radyan-serit.js) için bağımsız
// çözümler: teğet noktalarını çember merkezlerinden açıyla tarayıp iki çembere birden teğet olan doğruyu bularak ve
// değme noktaları arasını ölçerek; kayışı düz parçalar ve yay parçalarına bölüp toplayarak (π = 3); yayı ve dilimi küçük
// parçalara bölüp toplayarak; yüzdeleri bütünü 100 eşit paya ayırıp sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// O(0,0) yarıçap R ve P(d,0) yarıçap r için ortak teğet: normal yönü φ olan doğru x·cosφ + y·sinφ = R; P'ye uzaklığı
// dış teğette r (aynı taraf), iç teğette −r olmalı. φ'yi tarayıp kökü ikiye bölmeyle bul, sonra değme noktalarını ölç.
const tegetUzunluk = (R, r, d, ic) => {
  const g = (phi) => d * Math.cos(phi) - R + (ic ? -r : r); // P'nin doğruya işaretli uzaklığı −r (aynı taraf) ya da +r
  let a = 1e-9, b = Math.PI;
  if (g(a) * g(b) > 0) return NaN;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; }
  const phi = (a + b) / 2, n = [Math.cos(phi), Math.sin(phi)];
  const A = [R * n[0], R * n[1]], s = ic ? -r : r, B = [d + s * n[0], s * n[1]];
  return Math.hypot(A[0] - B[0], A[1] - B[1]);
};
S["mat-11-ortak-teget"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(tegetUzunluk(s.R, s.r, s.d, false));
  if (kk === 2) return yuv(tegetUzunluk(s.R, s.r, s.d, true));
  if (kk === 3) { for (let d = 1; d <= 100; d++) if (Math.abs(tegetUzunluk(s.R, s.r, d, false) - s.L) < 1e-6) return d; return NaN; }
  if (kk === 4) return 2 * s.d + (2 * 3 * s.r) / 2 + (2 * 3 * s.r) / 2; // iki düz parça ve iki yarım çember (π = 3)
  return yuv(tegetUzunluk(s.R, s.r, s.R + s.r, false));
};
// yay uzunluğu: açıyı küçük parçalara bölüp kirişleri topla (gerçek radyan ölçüsüyle)
const yay = (r, t, N = 4000) => { let L = 0; for (let i = 0; i < N; i++) { const a = (t * i) / N, b = (t * (i + 1)) / N; L += Math.hypot(r * (Math.cos(b) - Math.cos(a)), r * (Math.sin(b) - Math.sin(a))); } return L; };
const dilimAlan = (r, t, N = 4000) => { let A = 0; for (let i = 0; i < N; i++) { const a = (t * i) / N, b = (t * (i + 1)) / N; A += 0.5 * r * r * Math.sin(b - a); } return A; };
S["mat-11-radyan-yay"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return Math.round(yay(s.r, s.t) * 1000) / 1000;
  if (kk === 2) { for (let t = 0.5; t <= 6; t += 0.5) if (Math.abs(yay(s.r, t, 400) - s.s) < 0.01) return t; return NaN; }
  if (kk === 3) return Math.round((((s.D * Math.PI) / 180) / Math.PI) * 12) / 12; // payda 12'yi aşmaz (açılar 15° katı)
  if (kk === 4) return Math.round(dilimAlan(s.r, s.t) * 1000) / 1000;
  return Math.round((2 * s.r + yay(s.r, s.t)) * 1000) / 1000;
};
const pay = (butun, yuzde) => { const bir = butun / 100; let t = 0; for (let i = 0; i < yuzde; i++) t += bir; return Math.round(t * 1e6) / 1e6; };
S["mat-9-yuzde-seridi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return pay(s.T, 100 - s.p1 - s.p2 - s.p3);
  if (kk === 2) { for (let T = 100; T <= 200000; T += 100) if (pay(T, s.p2) === s.G) return T; return NaN; }
  if (kk === 3) return pay(s.T, s.p1) - pay(s.T, s.p2);
  if (kk === 4) { const kira = pay(s.T, s.p); for (let T = s.T; T <= 10 * s.T; T += 10) if (pay(T, s.q) === kira) return T; return NaN; }
  return pay(360, s.p1);
};
module.exports = S;
