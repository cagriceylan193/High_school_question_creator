// Matematik · açıortay, Öklid bağıntıları, bahçe denklemi (questions/matematik-10-aciortay-oklid-bahce.js) için bağımsız
// çözümler: üçgeni kenarlardan koordinatla kurup A açısını ikiye bölen ışını BC ile kesiştirerek; dik üçgeni A'daki dik
// açıyla koordinatla kurup yüksekliği ve kenarları ölçerek; bahçe kenarlarını tam sayılarda deneyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kur = (a, b, c) => { const ax = (c * c - b * b + a * a) / (2 * a); return { B: [0, 0], C: [a, 0], A: [ax, Math.sqrt(c * c - ax * ax)] }; };
const ortayD = (a, b, c) => {
  const { A, B, C } = kur(a, b, c), u = [B[0] - A[0], B[1] - A[1]], w = [C[0] - A[0], C[1] - A[1]], lu = Math.hypot(...u), lw = Math.hypot(...w);
  const d = [u[0] / lu + w[0] / lw, u[1] / lu + w[1] / lw], t = -A[1] / d[1]; return A[0] + t * d[0];
};
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
S["mat-10-aci-ortay"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(ortayD(s.a, s.b, s.c));
  if (kk === 2) { for (let dc = 0.5; dc <= 200; dc += 0.5) if (Math.abs(ortayD(s.bd + dc, s.b, s.c) - s.bd) < 1e-6) return dc; return NaN; }
  if (kk === 3) { for (let b = 1; b <= 200; b++) { const a = s.bd + s.dc; if (b < a + s.c && a < b + s.c && Math.abs(ortayD(a, b, s.c) - s.bd) < 1e-6) return b; } return NaN; }
  if (kk === 4) { for (let dc = 0.5; dc <= 200; dc += 0.5) if (Math.abs(ortayD(s.bd + dc, s.b, s.c) - s.bd) < 1e-6) return yuv(s.bd + dc + s.b + s.c); return NaN; }
  const { A, B, C } = kur(s.a, s.b, s.c), D = [ortayD(s.a, s.b, s.c), 0]; return alan(A, B, D) / alan(A, D, C);
};
// A orijinde, AB x ekseninde, AC y ekseninde
const dik = (AB, AC) => { const A = [0, 0], B = [AB, 0], C = [0, AC], d = [C[0] - B[0], C[1] - B[1]], t = -(B[0] * d[0] + B[1] * d[1]) / (d[0] * d[0] + d[1] * d[1]), H = [B[0] + t * d[0], B[1] + t * d[1]]; return { A, B, C, H }; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
// BH ve HC verilince AB ve AC'yi tarayarak bul
const bul = (bh, hc) => { const a = bh + hc; for (let AB = 0.01; AB < a; AB += 0.01) { const AC = Math.sqrt(a * a - AB * AB), g = dik(AB, AC); if (Math.abs(uz(g.B, g.H) - bh) < 0.02) { const AB2 = Math.sqrt(bh * a); return dik(AB2, Math.sqrt(a * a - AB2 * AB2)); } } return null; };
S["mat-10-oklid"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const g = bul(s.p, s.k); return yuv(uz(g.A, g.H)); }
  if (kk === 2) { for (let hc = 1; hc <= 500; hc++) { const g = bul(s.p, hc); if (g && Math.abs(uz(g.A, g.H) - s.h) < 1e-6) return hc; } return NaN; }
  if (kk === 3) { const g = bul(s.p, s.a - s.p); return yuv(uz(g.A, g.B)); }
  if (kk === 4) { const g = bul(s.p, s.k); return yuv(alan(g.A, g.B, g.C)); }
  const g = dik(s.AB, s.AC); return yuv(uz(g.A, g.H));
};
S["mat-10-bahce-denklem"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { for (let x = 1; x < 500; x++) if (x * (x + s.d) === s.A) return x; return NaN; }
  if (kk === 2) { for (let x = 1; x < 100; x++) if ((s.a + 2 * x) * (s.b + 2 * x) === s.TT) return x; return NaN; }
  if (kk === 3) { for (let x = 1; x < 500; x++) if ((x + s.e) ** 2 - x * x === s.D) return x; return NaN; }
  if (kk === 4) { for (let x = 1; x < 500; x++) for (let y = x; y < 500; y++) if (2 * (x + y) === s.P && x * y === s.A) return x; return NaN; }
  for (let x = 1; x < 500; x++) if (x * x + (x + s.dd) ** 2 === s.dg * s.dg) return x; return NaN;
};
module.exports = S;
