// Matematik · gölge ve açı, Venn şemasıyla olasılık, sinyal kulesi (questions/matematik-11-golge-venn-sinyal.js) için
// bağımsız çözümler: 37°–53° için 3-4-5 dik üçgenini ölçekleyerek; sınıfı öğrenci öğrenci listeleyip sayarak; doğrunun
// eksen kesişimlerini, kuleden dik izdüşümü ve çemberle kesişimi koordinatla hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// 37° karşısında 3, komşusunda 4; 53° tersi
const ucgen = (aci) => (aci === 37 ? { kar: 3, kom: 4, hip: 5 } : { kar: 4, kom: 3, hip: 5 });
S["mat-11-golge-aci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const u = ucgen(s.a); return yuv((s.g / u.kom) * u.kar); }
  if (kk === 2) { const u = ucgen(s.a); return yuv((s.h / u.kar) * u.kom); }
  if (kk === 3) { const g = (aci) => { const u = ucgen(aci); return (s.h / u.kar) * u.kom; }; return yuv(g(37) - g(53)); }
  if (kk === 4) { for (let H = 1; H <= 200; H++) if (H * s.b1 === s.a1 * s.b2) return H; return NaN; }
  const u = ucgen(s.a); return yuv((s.Lp / u.hip) * u.kar);
};
S["mat-11-venn-olasilik"] = (s) => {
  const kk = s.kurgu || 1, sinif = [];
  for (let i = 0; i < s.c; i++) sinif.push({ f: true, b: true });
  for (let i = 0; i < s.a - s.c; i++) sinif.push({ f: true, b: false });
  for (let i = 0; i < s.b - s.c; i++) sinif.push({ f: false, b: true });
  while (sinif.length < s.n) sinif.push({ f: false, b: false });
  const say = (q, L = sinif) => L.filter(q).length;
  if (kk === 1) return say((o) => o.f && o.b) / s.n;
  if (kk === 2) return say((o) => o.f || o.b) / s.n;
  if (kk === 3) return say((o) => o.f && !o.b) / s.n;
  if (kk === 4) { const F = sinif.filter((o) => o.f); return say((o) => o.b, F) / F.length; }
  return say((o) => !o.f && !o.b) / s.n;
};
S["mat-11-sinyal-kulesi"] = (s) => {
  const kk = s.kurgu || 1, A = s.A, B = s.B, P0 = [s.R / A, 0], Q0 = [0, s.R / B], uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  // izdüşüm: doğru üzerindeki en yakın nokta
  const izd = (T, P, Q) => { const d = [Q[0] - P[0], Q[1] - P[1]], t = ((T[0] - P[0]) * d[0] + (T[1] - P[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [P[0] + t * d[0], P[1] + t * d[1]]; };
  if (kk === 1) { const T = [s.u, s.v]; return yuv(uz(T, izd(T, P0, Q0))); }
  if (kk === 2) {
    const T = [s.u, s.v], d = [Q0[0] - P0[0], Q0[1] - P0[1]], L = Math.hypot(d[0], d[1]), e = [d[0] / L, d[1] / L], w = [P0[0] - T[0], P0[1] - T[1]];
    const b = w[0] * e[0] + w[1] * e[1], c = w[0] * w[0] + w[1] * w[1] - s.r * s.r;
    return yuv(2 * Math.sqrt(b * b - c));
  }
  if (kk === 3) { const P2 = [s.R2 / A, 0], Q2 = [0, s.R2 / B]; return yuv(uz(P0, izd(P0, P2, Q2))); }
  if (kk === 4) { const p = [[0, 0], P0, Q0]; return yuv(Math.abs(p[0][0] * (p[1][1] - p[2][1]) + p[1][0] * (p[2][1] - p[0][1]) + p[2][0] * (p[0][1] - p[1][1])) / 2); }
  return yuv(uz(P0, Q0));
};
module.exports = S;
