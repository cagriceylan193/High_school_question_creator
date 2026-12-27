// Matematik · 11. sınıf yamuk, deltoid ve eşkenar dörtgen (questions/matematik-11-yamuk-deltoid-eskenar.js) için bağımsız
// çözümler: dörtgeni koordinat düzlemine yerleştirip orta noktaları, köşegen kesişimlerini, uzunlukları, açıları ve
// alanı (ayakkabı bağı formülü) köşe koordinatlarından hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const orta = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const alan = (pts) => { let t = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
const kesisim = (p1, p2, p3, p4) => { const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]); const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]; return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]; };
const aci = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], w = [r[0] - q[0], r[1] - q[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI; };
// yamuk: A(0,0), B(a,0), üst taban y = h yüksekliğinde, sola kaydırma k
const yamuk = (a, c, h, k) => [[0, 0], [a, 0], [k + c, h], [k, h]];
S["mat-11-yamuk-ozellik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const h = 8, [A, B, C, D] = yamuk(s.a, s.c, h, (s.a - s.c) / 3), t = 0.25; const P = [A[0] + (D[0] - A[0]) * t, h * t], Q = [B[0] + (C[0] - B[0]) * t, h * t]; return yuv(uz(P, Q)); }
  if (kk === 2) { for (let c = 1; c <= 200; c++) { const [A, B, C, D] = yamuk(s.a, c, 5, 2); if (Math.abs(uz(orta(A, D), orta(B, C)) - s.m) < 1e-9) return c; } return NaN; }
  if (kk === 3) { const a = s.m * 1.5, c = s.m * 0.5; return yuv(alan(yamuk(a, c, s.h, 0.7))); }
  if (kk === 4) { const u = (s.a - s.c) / 2, h = Math.sqrt(s.l * s.l - u * u), [A, , C] = yamuk(s.a, s.c, h, u); return yuv(uz(A, C)); }
  const [A, B, C, D] = yamuk(s.a, s.c, 6, 1.5), E = orta(A, D), F = orta(B, C);
  return yuv(uz(kesisim(E, F, A, C), kesisim(E, F, B, D)));
};
// deltoid: A(0, p1), C(0, -p2), B(-u, 0), D(u, 0)
S["mat-11-deltoid"] = (s) => {
  const kk = s.kurgu || 1;
  // dik açılı deltoid: B(0,0), A(p,0), C(0,q); D, B'nin AC doğrusuna göre yansıması
  const dikDeltoid = (p, q) => { const A = [p, 0], C = [0, q], B = [0, 0], dx = C[0] - A[0], dy = C[1] - A[1], t = ((B[0] - A[0]) * dx + (B[1] - A[1]) * dy) / (dx * dx + dy * dy), H = [A[0] + t * dx, A[1] + t * dy]; return [A, B, C, [2 * H[0] - B[0], 2 * H[1] - B[1]]]; };
  if (kk === 1) return yuv(alan(dikDeltoid(s.p, s.q)));
  if (kk === 2) { const u = s.bd / 2, A = [0, Math.sqrt(s.p * s.p - u * u)], C = [0, -Math.sqrt(s.q * s.q - u * u)]; return yuv(uz(A, C)); }
  if (kk === 3) return yuv(alan([[0, s.m], [s.u, 0], [0, -s.n], [-s.u, 0]]));
  if (kk === 4) { const [A, , C] = dikDeltoid(s.p, s.q); return yuv(uz(A, C)); }
  let e = 0, g = 0; for (let k = 1; k < s.S; k++) if (s.S - k === k + s.dd) { g = k; e = k + s.dd; }
  return yuv(alan([[0, e / 2], [g / 2, 0], [0, -e / 2], [-g / 2, 0]]));
};
S["mat-11-eskenar-dortgen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(uz([s.a, 0], [0, s.b]));
  if (kk === 2) { for (let e = 1; e < 4 * s.s; e++) { const f = Math.sqrt(4 * s.s * s.s - e * e); if (Math.abs((e * f) / 2 - s.A) < 1e-9) return yuv(e + f); } return NaN; }
  if (kk === 3) { const side = (4 * s.s) / 4, half = Math.sqrt(side * side - s.b * s.b); return yuv(2 * half); }
  if (kk === 4) {
    const r = (s.al * Math.PI) / 180, A = [0, 0], B = [1, 0], D = [Math.cos(r), Math.sin(r)], C = [1 + D[0], D[1]];
    return yuv(aci(A, B, C) + aci(B, A, C));
  }
  // köşegenlerden köşeler, D'nin AB doğrusuna uzaklığı
  const A = [-s.e / 2, 0], C = [s.e / 2, 0], B = [0, -s.g / 2], D = [0, s.g / 2];
  const ux = B[0] - A[0], uy = B[1] - A[1];
  return yuv(Math.abs(ux * (D[1] - A[1]) - uy * (D[0] - A[0])) / Math.hypot(ux, uy));
};
module.exports = S;
