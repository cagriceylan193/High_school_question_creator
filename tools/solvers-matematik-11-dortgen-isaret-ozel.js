// Matematik · 11. sınıf özel dörtgen ilişkileri, trigonometrik işaretler ve özel açı değerleri
// (questions/matematik-11-dortgen-isaret-ozel.js) için bağımsız çözümler: her dörtgen türünün en genel örneğini
// koordinatlarla kurup köşegenleri, açıları ve simetri eksenlerini ölçerek; trigonometrik değerleri Math.sin ve Math.cos
// ile sayısal hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// en genel örnekler (A, B, C, D sırasıyla)
const ORNEK = [
  [[0, 0], [5, 0], [7, 3], [2, 3]],          // paralelkenar
  [[0, 0], [6, 0], [6, 3], [0, 3]],          // dikdörtgen
  [[0, 0], [5, 0], [8, 4], [3, 4]],          // eşkenar dörtgen (kenar 5)
  [[0, 0], [4, 0], [4, 4], [0, 4]],          // kare
  [[0, 0], [8, 0], [6, 3], [2, 3]],          // ikizkenar yamuk
  [[0, 0], [3, 2], [0, 7], [-3, 2]],         // deltoid
];
const es = (a, b) => Math.abs(a - b) < 1e-9;
const orta = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const aci = (P, Q, R) => { const u = [P[0] - Q[0], P[1] - Q[1]], v = [R[0] - Q[0], R[1] - Q[1]]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI; };
const yansit = (P, A, B) => { const d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2), H = [A[0] + t * d[0], A[1] + t * d[1]]; return [2 * H[0] - P[0], 2 * H[1] - P[1]]; };
const simetriSay = (K) => {
  // aday eksenler: köşegenler ve karşılıklı kenar orta noktalarını birleştiren doğrular
  const aday = [[K[0], K[2]], [K[1], K[3]], [orta(K[0], K[1]), orta(K[2], K[3])], [orta(K[1], K[2]), orta(K[3], K[0])]];
  return aday.filter(([A, B]) => K.every((P) => { const Y = yansit(P, A, B); return K.some((Q) => uz(Q, Y) < 1e-9); })).length;
};
const ozellik = (K) => {
  const [A, B, C, D] = K, O1 = orta(A, C), O2 = orta(B, D);
  const ac = [C[0] - A[0], C[1] - A[1]], bd = [D[0] - B[0], D[1] - B[1]];
  const acilar = [aci(D, A, B), aci(A, B, C), aci(B, C, D), aci(C, D, A)];
  return [uz(O1, O2) < 1e-9, es(uz(A, C), uz(B, D)), Math.abs(ac[0] * bd[0] + ac[1] * bd[1]) < 1e-9, simetriSay(K) > 0, acilar.every((a) => es(a, acilar[0]))];
};
S["mat-11-ozel-dortgen-iliski"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ozellik(ORNEK[s.t - 1]).filter(Boolean).length;
  if (kk === 2) return ORNEK.filter((K) => ozellik(K)[s.p - 1]).length;
  if (kk === 3) return simetriSay(ORNEK[s.t1 - 1]) + simetriSay(ORNEK[s.t2 - 1]);
  if (kk === 4) { const a = (s.a * Math.PI) / 180, A = [0, 0], B = [10, 0], D = [10 * Math.cos(a), 10 * Math.sin(a)]; return Math.round(aci(A, B, D) * 1e6) / 1e6; }
  return ORNEK.filter((K) => { const o = ozellik(K); return o[s.p - 1] && o[s.q - 1]; }).length;
};
const r = (d) => (d * Math.PI) / 180;
S["mat-11-trig-isaret"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return [Math.sin(r(s.a1)), Math.cos(r(s.a2)), Math.tan(r(s.a3))].filter((v) => v > 1e-12).length;
  if (kk === 2) { const x = Math.cos(r(s.a)), y = Math.sin(r(s.a)); return x > 0 && y > 0 ? 1 : x < 0 && y > 0 ? 2 : x < 0 && y < 0 ? 3 : 4; }
  if (kk === 3) return [s.a1, s.a2, s.a3, s.a4].filter((a) => Math.sin(r(a)) * Math.cos(r(a)) > 1e-12).length;
  if (kk === 4) { const sn = Math.sin(r(s.a)), cs = Math.cos(r(s.a)); return [sn, cs, sn / cs, cs / sn].filter((v) => v > 1e-12).length; }
  let b = s.b; while (b >= 360) b -= 360; return b;
};
S["mat-11-trig-ozel-deger"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(6 + 4 * Math.sin(r(s.A)) + 2 * Math.cos(r(s.B)));
  if (kk === 2) return yuv(s.k + s.m * Math.tan(r(s.A)));
  if (kk === 3) return yuv(5 + 8 * Math.sin(r(s.A)) * Math.cos(r(s.B)));
  if (kk === 4) return yuv(s.d * Math.sin(r(30)));
  return yuv(2 * Math.sin(r(s.A)) + 3);
};
module.exports = S;
