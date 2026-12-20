// Matematik · Maarif 11 dörtgenler ve çokgenler (questions/matematik-11-dortgen.js) için bağımsız çözümler:
// dörtgeni koordinatla kurup açıları ölçer, uzunlukları noktalar arası uzaklıktan, alanı köşe koordinatlarından (ayakkabı bağı
// formülü) hesaplar; çokgen sorularında kenar sayısını 3'ten başlayarak dener.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180;
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const aci = (P, V, Q) => { const a = [P[0] - V[0], P[1] - V[1]], b = [Q[0] - V[0], Q[1] - V[1]]; return (Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180) / Math.PI; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (ps) => { let s = 0; for (let i = 0; i < ps.length; i++) { const [x1, y1] = ps[i], [x2, y2] = ps[(i + 1) % ps.length]; s += x1 * y2 - x2 * y1; } return Math.abs(s) / 2; };
const kes = (P, u, Q, w) => { const det = u[0] * -w[1] - u[1] * -w[0], rx = Q[0] - P[0], ry = Q[1] - P[1], s = (rx * -w[1] - ry * -w[0]) / det; return [P[0] + s * u[0], P[1] + s * u[1]]; };
const dir = (d) => [Math.cos(rad(d)), Math.sin(rad(d))];
S["mat-11-dortgen-aci"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = [0, 0], B = [3, 0], D = dir(s.A), C = [B[0] + D[0], B[1] + D[1]]; return yuv(aci(A, B, C)); }
  if (k === 2) { const A = [0, 0], B = [4, 0], D = dir(s.A), C = [B[0] - D[0], D[1]]; return yuv(aci(B, C, D)); }
  if (k === 3) { const A = [0, 0], h = Math.tan(rad(s.a / 2)), B = [1, -h], C = [1 + h / Math.tan(rad(s.c / 2)), 0]; return yuv(aci(A, B, C)); }
  if (k === 4) { // eşkenar dörtgen: A'daki açıyı 1° adımla dene, ABD açısı b olsun
    for (let al = 1; al < 180; al++) { const A = [0, 0], B = [1, 0], D = dir(al); if (Math.abs(aci(A, B, D) - s.b) < 1e-6) return al; }
    return NaN;
  }
  const A = [0, 0], B = [2, 0], D = dir(s.P), C = kes(B, dir(180 - s.Q), D, dir(s.P + 180 + s.R)); return yuv(aci(B, C, D));
};
S["mat-11-dortgen-uzunluk-alan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const d = (s.a - s.c) / 2, A = [0, 0], B = [s.a, 0], C = [s.a - d, 3], D = [d, 3]; const E = [(A[0] + D[0]) / 2, 1.5], F = [(B[0] + C[0]) / 2, 1.5]; return yuv(uz(E, F)); }
  if (k === 2) { const a = Math.sqrt(s.S), A = [0, 0], B = [a, 0], D = [0.3 * a, s.S / a], C = [B[0] + D[0], D[1]], O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; return yuv(alan([A, B, O])); }
  if (k === 3) { const p = (6 * s.k) / 2, q = (8 * s.k) / 2, A = [-q, 0], B = [0, -p], C = [q, 0], D = [0, p]; return yuv(uz(A, B) + uz(B, C) + uz(C, D) + uz(D, A)); }
  if (k === 4) { const A = [0, 0], B = [0.3 * s.e, -s.f / 2], C = [s.e, 0], D = [0.3 * s.e, s.f / 2]; return yuv(alan([A, B, C, D])); }
  const A = [0, 0], B = [s.a, 0], D = [s.b * Math.cos(rad(30)), s.b * Math.sin(rad(30))], C = [B[0] + D[0], D[1]]; return yuv(alan([A, B, C, D]));
};
S["mat-11-cokgen-ozellik"] = (s) => {
  const k = s.kurgu || 1;
  const ic = (n) => ((n - 2) * 180) / n;
  if (k === 1) { for (let n = 3; n <= 100; n++) if (Math.abs(ic(n) - s.A) < 1e-9) { let d = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) d++; return d; } return NaN; }
  if (k === 2) { for (let n = 4; n <= 100; n++) if (n - 3 === s.m) return (n - 2) * 180; return NaN; }
  if (k === 3) { for (let n = 3; n <= 100; n++) if (Math.abs(ic(s.m) + 2 * ic(n) - 360) < 1e-9) return n; return NaN; }
  if (k === 4) { for (let n = 3; n <= 100; n++) if (Math.abs(ic(n) - s.k * (180 - ic(n))) < 1e-9) return n; return NaN; }
  return (360 - s.p * s.E) / s.q;
};
S["mat-11-ozel-dortgen-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const d = (s.a - s.c) / 2, h = Math.sqrt(s.l * s.l - d * d); return yuv(alan([[0, 0], [s.a, 0], [s.a - d, h], [d, h]])); }
  if (k === 2) { const kenar = (4 * s.s) / 4, p = s.p, q = Math.sqrt(kenar * kenar - p * p); return yuv(alan([[-q, 0], [0, -p], [q, 0], [0, p]])); }
  if (k === 3) { for (let t = 0.01; t <= 100; t += 0.01) { if (Math.abs(Math.hypot(4 * t, 3 * t) - 5 * s.k) < 1e-6) return yuv(alan([[0, 0], [4 * t, 0], [4 * t, 3 * t], [0, 3 * t]])); } return NaN; }
  if (k === 4) { // paralelkenar kur: AB = a, D yüksekliği h, |AD| = b; A'dan BC'ye uzaklık
    const dx = Math.sqrt(s.b * s.b - s.h * s.h), A = [0, 0], B = [s.a, 0], D = [dx, s.h], C = [s.a + dx, s.h];
    const ux = C[0] - B[0], uy = C[1] - B[1]; return yuv(Math.abs(ux * (A[1] - B[1]) - uy * (A[0] - B[0])) / Math.hypot(ux, uy));
  }
  const e1 = Math.sqrt(s.s1 * s.s1 - s.m * s.m), e2 = Math.sqrt(s.s2 * s.s2 - s.m * s.m); return yuv(alan([[0, 0], [e1, -s.m], [e1 + e2, 0], [e1, s.m]]));
};
module.exports = S;
