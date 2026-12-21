// Matematik · yamuk havuz, üçgende alan oranı, menüden seçim (questions/matematik-10-havuz-oran-menu.js) için bağımsız
// çözümler: havuzu uzunluk boyunca ince dilimlere bölüp her dilimin derinliğini toplayarak (bilinmeyen derinlikte değer
// deneyerek); üçgenleri koordinatlara yerleştirip alanları ayakkabı bağı formülüyle hesaplayarak; menüleri tek tek sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const hacimKesit = (h1, h2, L) => { const N = 100000; let a = 0; for (let i = 0; i < N; i++) { const x = ((i + 0.5) * L) / N; a += (h1 + ((h2 - h1) * x) / L) * (L / N); } return a; };
S["mat-10-yamuk-havuz"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(hacimKesit(s.h1, s.h2, s.L) * s.w);
  if (kk === 2) return yuv(hacimKesit(s.h1, s.h2, s.L));
  if (kk === 3) { const V = hacimKesit(s.h1, s.h2, s.L) * s.w; let t = 0, dolu = 0; while (dolu < V - 1e-6) { dolu += s.q; t++; } return t; }
  if (kk === 4) { const V = ((s.h1 + s.h2) * s.L * s.w) / 2; for (let h = s.h1; h <= 50; h += 0.5) if (Math.abs(hacimKesit(s.h1, h, s.L) * s.w - V) < 1e-3) return h; return NaN; }
  return yuv(Math.hypot(s.L, s.h2 - s.h1));
};
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const ara = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
S["mat-10-ucgen-alan-oran"] = (s) => {
  const kk = s.kurgu || 1;
  // ABC'yi istenen toplam alanla kur: B(0,0), C(b,0), A(a, h)
  const kur = (Toplam, b) => { const h = (2 * Toplam) / b; return { A: [b * 0.37, h], B: [0, 0], C: [b, 0] }; };
  if (kk === 1) { const b = s.p + s.q, h = (2 * s.S) / s.p, A = [1.3, h], B = [0, 0], C = [b, 0], D = [s.p, 0]; return yuv(alan(A, D, C)); }
  if (kk === 2) { const { A, B, C } = kur(s.Tp, 7), D = ara(B, C, s.p / (s.p + s.q)); return yuv(alan(A, D, C)); }
  if (kk === 3) { const { A, B, C } = kur(s.Tp, 6), D = ara(B, C, 0.5), E = ara(A, D, 0.5); return yuv(alan(B, D, E)); }
  if (kk === 4) { const { A, B, C } = kur(s.Tp, 5), D = ara(B, C, s.p / (s.p + s.q)), E = ara(A, C, s.r / (s.r + s.s)); return yuv(alan(D, C, E)); }
  const { A, B, C } = kur(s.Tp, 9), E = ara(A, B, s.p / (s.p + s.q)), F = ara(A, C, s.p / (s.p + s.q)); return yuv(alan(A, E, F));
};
S["mat-10-menu-secim"] = (s) => {
  const kk = s.kurgu || 1;
  let say = 0;
  if (kk === 1) { for (let i = 0; i < s.c; i++) for (let j = 0; j < s.a; j++) for (let k = 0; k < s.t; k++) say++; return say; }
  if (kk === 2) { for (let j = 0; j < s.a; j++) for (let y = 0; y < s.c + s.t; y++) say++; return say; }
  if (kk === 3) { for (let i = 0; i < s.a; i++) for (let j = i + 1; j < s.a; j++) for (let k = 0; k < s.t; k++) say++; return say; }
  if (kk === 4) { for (let i = -1; i < s.c; i++) for (let j = 0; j < s.a; j++) for (let k = -1; k < s.t; k++) say++; return say; }
  for (let a = 1; a <= 100; a++) if (s.c * a * s.t === s.M) return a; return NaN;
};
module.exports = S;
