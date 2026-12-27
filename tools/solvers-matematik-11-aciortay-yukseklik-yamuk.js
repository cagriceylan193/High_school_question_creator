// Matematik · 11. sınıf dörtgende açıortaylar, paralelkenarda yükseklik ve yamuk modelleri
// (questions/matematik-11-aciortay-yukseklik-yamuk.js) için bağımsız çözümler: dörtgenleri koordinatla kurup
// açıortayları birim vektörlerle çizerek kesişimleri, uzaklıkları ve açıları ölçer; alanları ayakkabı bağı formülüyle,
// bilinmeyen uzunlukları tarayarak bulur.
"use strict";
const S = {};
const RD = Math.PI / 180, yuv = (v) => Math.round(v * 1e6) / 1e6;
const birim = (v) => { const n = Math.hypot(...v); return [v[0] / n, v[1] / n]; };
const kes = (P, d, Q, e) => { const det = d[0] * -e[1] - d[1] * -e[0], t = ((Q[0] - P[0]) * -e[1] - (Q[1] - P[1]) * -e[0]) / det; return [P[0] + t * d[0], P[1] + t * d[1]]; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const aciortayYon = (O, P, Q) => { const u = birim([P[0] - O[0], P[1] - O[1]]), w = birim([Q[0] - O[0], Q[1] - O[1]]); return [u[0] + w[0], u[1] + w[1]]; };
const alan = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [x2, y2] = P[(i + 1) % P.length]; return t + x * y2 - x2 * y; }, 0)) / 2;
const paralel = (ab, ad, th) => { const A = [0, 0], B = [ab, 0], D = [ad * Math.cos(th * RD), ad * Math.sin(th * RD)], C = [B[0] + D[0], D[1]]; return { A, B, C, D }; };
S["mat-11-dortgen-aciortay"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const p = paralel(s.c, s.a, 63), E = kes(p.A, aciortayYon(p.A, p.B, p.D), p.D, [1, 0]); return yuv(uz(E, p.C)); }
  if (kk === 2) { const top = 360 - s.c - s.d, a = top / 2 + 7, b = top / 2 - 7, A = [0, 0], B = [10, 0]; const P = kes(A, [Math.cos((a / 2) * RD), Math.sin((a / 2) * RD)], B, [-Math.cos((b / 2) * RD), Math.sin((b / 2) * RD)]); const u = birim([A[0] - P[0], A[1] - P[1]]), w = birim([B[0] - P[0], B[1] - P[1]]); return yuv(Math.acos(u[0] * w[0] + u[1] * w[1]) / RD); }
  if (kk === 3) { const A = [0, 0], B = [2 * s.k, 0], C = [2 * s.k, 50], D = [0, 50]; const P = kes(A, aciortayYon(A, B, D), B, aciortayYon(B, A, C)); return yuv(P[1]); }
  if (kk === 4) { for (let i = 1; i <= 4000; i++) { const L = i / 100, p = paralel(s.a, L, 70); const P = kes(p.A, aciortayYon(p.A, p.B, p.D), p.D, aciortayYon(p.D, p.A, p.C)); const sapma = Math.abs(uz(p.B, P) + uz(P, p.C) - uz(p.B, p.C)); if (sapma < 1e-6) return yuv(2 * (s.a + L)); } return NaN; }
  for (let i = 1; i <= 4000; i++) { const L = i / 100, p = paralel(s.c, L, 58), E = kes(p.A, aciortayYon(p.A, p.B, p.D), p.D, [1, 0]); if (Math.abs(uz(E, p.C) - s.e) < 1e-6) return yuv(2 * (s.c + L)); } return NaN;
};
S["mat-11-paralelkenar-yukseklik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const p = paralel(s.a, s.h / Math.sin(65 * RD), 65); return yuv(alan([p.A, p.B, p.C, p.D])); }
  if (kk === 2) { const th = Math.asin(s.ha / s.b) / RD, p = paralel(s.a, s.b, th); const d = birim([p.C[0] - p.B[0], p.C[1] - p.B[1]]); return yuv(Math.abs(d[0] * (p.A[1] - p.B[1]) - d[1] * (p.A[0] - p.B[0]))); }
  if (kk === 3) { for (let h = 1; h <= 200; h++) { const p = paralel(s.a, h / Math.sin(70 * RD), 70); if (Math.abs(alan([p.A, p.B, p.C, p.D]) - s.A) < 1e-6) return h; } return NaN; }
  if (kk === 4) { const p = paralel(s.a, s.h / Math.sin(60 * RD), 60); return yuv(alan([p.A, p.B, p.C])); }
  const p = paralel(s.a, s.h / Math.sin(60 * RD), 60), P = [0.4 * p.C[0] + 0.3, 0.37 * s.h]; return yuv(alan([P, p.A, p.B]) + alan([P, p.C, p.D]));
};
S["mat-11-yamuk-model"] = (s) => {
  const kk = s.kurgu || 1;
  const yamuk = (a, b, h, kay) => [[0, 0], [a, 0], [kay + b, h], [kay, h]];
  if (kk === 1) return yuv(alan(yamuk(s.a, s.b, s.h, (s.a - s.b) / 2)));
  if (kk === 2) { const Y = yamuk(s.a, s.b, 6, 2), M1 = [(Y[0][0] + Y[3][0]) / 2, 3], M2 = [(Y[1][0] + Y[2][0]) / 2, 3]; return yuv(uz(M1, M2)); }
  if (kk === 3) return yuv(alan(yamuk(s.a, s.b, s.h, s.a - s.b)));
  if (kk === 4) { for (let b = 1; b <= 200; b++) if (Math.abs(alan(yamuk(s.a, b, s.h, 1)) - s.A) < 1e-6) return b; return NaN; }
  return yuv(alan(yamuk(s.a, s.b, s.h, (s.a - s.b) / 2)) * s.L);
};
module.exports = S;
