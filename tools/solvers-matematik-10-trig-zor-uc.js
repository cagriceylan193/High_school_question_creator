// Matematik · 10. sınıf zor trigonometri (questions/matematik-10-trig-zor-uc.js) için bağımsız çözümler: üçgenleri ve
// dörtgenleri koordinatlarla gerçekten çizip uzunluk, açı ve alanları ölçer; özdeşliklerde açıyı Math.asin/atan2 ile
// kurup ifadeyi kayan noktayla hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const CFp = [1, 1, 2, 1, 3, 3, 4, 2, 5, 5], CFq = [2, 3, 3, 4, 4, 5, 5, 5, 6, 8];
const CS = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]];
// C açısında a ve b kenarlarıyla üçgen
const ucgenC = (a, b, C) => { const Cp = [0, 0], B = [a, 0], A = [b * Math.cos(C), b * Math.sin(C)]; return { A, B, C: Cp }; };
// üç kenardan üçgen
const ucgenK = (a, b, c) => { const B = [0, 0], C = [a, 0], x = (a * a + c * c - b * b) / (2 * a), A = [x, Math.sqrt(c * c - x * x)]; return { A, B, C }; };
S["mat-10-kosinus-teoremi-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const cs = CFp[s.ic - 1] / CFq[s.ic - 1], T = ucgenC(s.a, s.b, Math.acos(cs)); return r(d(T.A, T.B) ** 2); }
  if (k === 2) { const T = ucgenK(s.a, s.b, s.c), u = [T.A[0] - T.C[0], T.A[1] - T.C[1]], w = [T.B[0] - T.C[0], T.B[1] - T.C[1]]; return r((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))); }
  if (k === 3) { const al = Math.acos(CFp[s.ic - 1] / CFq[s.ic - 1]), A = [0, 0], B = [s.a, 0], D = [s.b * Math.cos(al), s.b * Math.sin(al)], C = [B[0] + D[0], B[1] + D[1]]; return r(d(A, C) ** 2); }
  if (k === 4) { const T = ucgenK(2 * s.h, s.a, s.b), D = [s.h, 0]; return r(d(T.A, D) ** 2); }
  const T = ucgenK(s.x3 * s.k, s.x1 * s.k, s.x2 * s.k), u = [T.B[0] - T.A[0], T.B[1] - T.A[1]], w = [T.C[0] - T.A[0], T.C[1] - T.A[1]]; return Math.round((Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI);
};
S["mat-10-ozdeslik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const U = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]][s.j - 1], x = Math.atan2(U[1], U[0]); return r(Math.sin(x) - Math.cos(x)); }
  if (k === 2) { const t = [2, 3, 3, 4, 4, 5, 5, 5, 7, 7][s.ip - 1], u = [1, 1, 2, 1, 3, 2, 3, 4, 3, 5][s.ip - 1], R = (t + u) / (t - u); for (let i = 1; i < 89999; i++) { const x = (i / 1000) * (Math.PI / 180); if (Math.abs((Math.sin(x) + Math.cos(x)) / (Math.sin(x) - Math.cos(x)) - R) < 1e-3) { const tn = Math.tan(x); return r(Math.round(tn * u) / u); } } return NaN; }
  if (k === 3) { const x = Math.acos(s.p / s.q); return r(1 / (1 + Math.sin(x)) + 1 / (1 - Math.sin(x))); }
  if (k === 4) { const p = [1, 1, 1, 2, 1, 3, 1, 3, 2][s.ir - 1], q = [2, 3, 4, 5, 5, 7, 6, 8, 7][s.ir - 1], x = Math.asin((2 * p) / q) / 2; return r(Math.sin(x) ** 6 + Math.cos(x) ** 6); }
  const x = Math.atan(s.t); return r(Math.sin(x) * Math.cos(x));
};
S["mat-10-ucgen-alan-trig-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [cp, , cq] = CS[s.it - 1], T = ucgenC(s.a, s.b, Math.acos(cp / cq)); return r(alan([T.A, T.B, T.C])); }
  if (k === 2) { const al = 1.1, A = [0, 0], B = [s.b, 0], C = [s.c * Math.cos(al), s.c * Math.sin(al)], D = [-s.d, 0], E = [s.e * Math.cos(Math.PI - al + Math.PI), s.e * Math.sin(Math.PI - al + Math.PI)]; return r((s.S * alan([A, B, C])) / alan([A, D, E])); }
  if (k === 3) { const [cp, , cq] = CS[s.it - 1], th = Math.acos(cp / cq), O = [0, 0], A = [-s.e1 / 2, 0], C = [s.e1 / 2, 0], B = [(s.e2 / 2) * Math.cos(th), (s.e2 / 2) * Math.sin(th)], D = [-B[0], -B[1]]; return r(alan([A, D, C, B]) + 0 * d(O, A)); }
  if (k === 4) { const [tp, tr] = CS[s.it - 1], T = ucgenC(s.a, s.b, Math.atan2(tp, tr)); return r(alan([T.A, T.B, T.C])); }
  const [cp, sp, cq] = CS[s.it - 1], A2 = (0.5 * s.a2 * s.c2 * Math.sin(((s.ia === 1 ? 30 : 150) * Math.PI) / 180)); return r((2 * A2) / (s.b * Math.sin(Math.acos(cp / cq))) + 0 * sp);
};
module.exports = S;
