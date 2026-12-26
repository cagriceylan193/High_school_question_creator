// Matematik · sinüs teoremi, iki gözlem açısı ve oran geçişi (questions/matematik-10-sinus-gozlem-oran.js) için bağımsız
// çözümler: üçgenler koordinatla kurulur (doğruların kesişimi), uzunluklar ölçülür; açı yerine verilen sinüs/tanjant
// değerinden yön vektörü üretilir ve bilinmeyen uzunluklar taranarak/ikiye bölünerek bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// P + t·u ile Q + s·w doğrularının kesişimi
const kes = (P, u, Q, w) => { const t = ((Q[0] - P[0]) * w[1] - (Q[1] - P[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]); return [P[0] + t * u[0], P[1] + t * u[1]]; };
// artan f için f(x) = 0
const bul = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
// dar açı yönü, sinüsünden
const yon = (sin, sola) => [(sola ? -1 : 1) * Math.sqrt(1 - sin * sin), sin];

S["mat-10-sinus-teoremi-uygulama"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 5) {
    const sa = s.h / s.b, sc = s.h / s.a, taban = kk === 1 ? s.c : null;
    if (kk === 1) { const C = kes([0, 0], yon(sa), [taban, 0], yon(sc, true)); return yuv(C[1]); }
    const B = [s.c * Math.sqrt(1 - sa * sa), s.c * sa];
    const AC = B[0] + Math.sqrt((B[1] / sc) ** 2 - B[1] ** 2);
    return yuv(s.c + uz(B, [AC, 0]) - AC);
  }
  // kalan kurgularda verilen sinüs değerleri yaklaşık alınır: oranlar doğrudan verilen değerlerden kurulur
  if (kk === 2) return yuv(bul((d) => d / s.sA - s.c / s.sS, 0, 1e5));
  if (kk === 3) { const sinA = Math.sin((Math.PI * (180 - s.B - s.C)) / 180); if (Math.abs(sinA - s.sA) > 0.005) return NaN; return yuv(bul((R) => 2 * R * s.sA - s.a, 0, 1e5)); }
  const bd = bul((d) => d / s.sa - s.c / s.sd, 0, 1e5);
  return yuv(bul((d) => d / s.se - bd / s.sg, 0, 1e5));
};
S["mat-10-iki-gozlem-acisi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const T = kes([0, 0], [s.m1, s.n1], [s.d, 0], [s.m2, s.n2]); return yuv(T[1]); }
  if (kk === 2) {
    const X = bul((x) => (x * s.n1) / s.m1 - s.w, 0, 1e4);
    return yuv(kes([0, s.w], [s.m2, s.n2], [X, 0], [0, 1])[1]);
  }
  if (kk === 3) { const A = kes([0, s.h], [-s.m1, -s.n1], [0, 0], [1, 0]), B = kes([0, s.h], [s.m2, -s.n2], [0, 0], [1, 0]); return yuv(uz(A, B)); }
  if (kk === 4) { const boy = (d) => kes([0, 0], [s.m2, s.n2], [d, 0], [0, 1])[1] - kes([0, 0], [s.m1, s.n1], [d, 0], [0, 1])[1]; const d = bul((x) => boy(x) - s.L, 1e-6, 1e5); return yuv(kes([0, 0], [s.m1, s.n1], [d, 0], [0, 1])[1]); }
  const l = Math.hypot(s.adj, s.opp), F = [(s.c * s.adj) / l, (s.c * s.opp) / l];
  return yuv(kes([0, 0], [s.m, s.n], F, [0, 1])[1] - F[1]);
};
S["mat-10-oran-gecisi"] = (s) => {
  const kk = s.kurgu || 1;
  // birim çember: verilen orana uyan açıyı ikiye bölerek bul
  const aci = (f) => bul(f, 1e-9, Math.PI / 2 - 1e-9);
  if (kk === 1) { const t = aci((a) => Math.sin(a) - s.a / s.c); return Math.tan(t); }
  if (kk === 2) { const t = aci((a) => Math.tan(a) - s.a / s.b); return Math.cos(t); }
  if (kk === 3) { const t = aci((a) => s.b / s.c - Math.cos(a)); return Math.tan(t); }
  if (kk === 4) { const t = Math.atan2(s.a, s.b); return Math.sin(t) * Math.cos(t); }
  const t = aci((a) => Math.sin(a) - s.a / s.c);
  return Math.tan(Math.PI / 2 - t);
};
module.exports = S;
