// Matematik · 10. sınıf kosinüs teoremi ve sinüslü alan (questions/matematik-10-kosinus-sekil.js) için bağımsız çözümler:
// üçgeni koordinatla kurup (A orijinde, AB x ekseninde, AC açıyla) uzunlukları, köşegeni, açının kosinüsünü ve alanı ölçerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const kur = (a, b, aci) => { const r = (aci * Math.PI) / 180; return { A: [0, 0], B: [a, 0], C: [b * Math.cos(r), b * Math.sin(r)] }; };
const T60 = [[3, 8], [8, 3], [5, 8], [8, 5], [8, 15], [15, 8]], T120 = [[3, 5], [5, 3], [7, 8], [8, 7], [5, 16], [16, 5]];
S["mat-10-kosinus-sekil"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const [a, b] = T60[s.i - 1], P = kur(a, b, 60); return yuv(uz(P.B, P.C)); }
  if (kk === 2) { const [a, b] = T120[s.i - 1], P = kur(a, b, 120); return yuv(uz(P.B, P.C)); }
  if (kk === 3) { // B = (a,0); C'yi |AC| = b, |BC| = c olacak biçimde açı tarayarak bul
    let lo = 0, hi = Math.PI; for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; if (uz([s.a, 0], [s.b * Math.cos(m), s.b * Math.sin(m)]) < s.c) lo = m; else hi = m; } return Math.cos(lo); }
  if (kk === 4) { const [a, b] = T120[s.i - 1], P = kur(a, b, 60), D = [P.B[0] + P.C[0], P.C[1]]; return yuv(uz(P.A, D)); }
  const P = kur(s.a, s.b, 150); return yuv(Math.abs(P.B[0] * P.C[1] - P.B[1] * P.C[0]) / 2);
};
module.exports = S;
