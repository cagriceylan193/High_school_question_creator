// Matematik · 10. sınıf orta trigonometri (questions/matematik-10-trig-ozdeslik-sinus.js) için bağımsız çözümler:
// açıyı Math.atan2 ya da Math.asin ile gerçekten kurar, ifadeleri kayan noktayla hesaplar; üçgenleri ve dörtgenleri
// koordinatlarla çizip kenar, çevre ve alanları ölçer (sinüs teoremi kullanmadan, üçgeni açılardan inşa ederek).
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const U = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// A açısı ve B açısı verilen, |BC| = a olan üçgeni çizer
const ucgenAB = (A, B, a) => { const C = Math.PI - A - B, Bp = [0, 0], Cp = [a, 0], c = (a * Math.sin(C)) / Math.sin(A), Ap = [c * Math.cos(B), c * Math.sin(B)]; return { A: Ap, B: Bp, C: Cp }; };
S["mat-10-ozdeslik-ifade-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const x = Math.atan2(s.a, s.b); return r((s.m * Math.sin(x) + s.n * Math.cos(x)) / (Math.sin(x) - Math.cos(x))); }
  if (k === 2) { const t = s.p / s.q, x = Math.PI / 4 + Math.asin(t / Math.SQRT2); return r(Math.sin(x) * Math.cos(x)); }
  if (k === 3) { const [pa, pb] = U[s.j - 1], a = s.sw === 1 ? pa : pb, b = s.sw === 1 ? pb : pa, x = Math.atan2(a, b); return r((1 + Math.tan(x) ** 2) * Math.cos(x)); }
  if (k === 4) { const x = Math.asin(s.p / s.q); return r(Math.sin(x) ** 4 - Math.cos(x) ** 4); }
  const x = Math.asin(s.p / s.q); return r(1 + 1 / Math.tan(x) ** 2);
};
S["mat-10-sinus-teoremi-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = Math.asin(s.pA / s.qA), B = Math.asin(s.pB / s.qB), T = ucgenAB(A, B, s.k * s.pA * s.qB); return r(d(T.A, T.C)); }
  if (k === 2) { const A = Math.asin(s.p / s.q), T = ucgenAB(A, (Math.PI - A) / 2, s.a), P = [T.A, T.B, T.C]; const [ax, ay] = P[0], [bx, by] = P[1], [cx, cy] = P[2], D = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)), ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / D, uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / D; return r(Math.hypot(ax - ux, ay - uy)); }
  if (k === 3) { const a = s.u, b = s.vv, c = s.w, A = Math.acos((b * b + c * c - a * a) / (2 * b * c)), B = Math.acos((a * a + c * c - b * b) / (2 * a * c)), T = ucgenAB(A, B, s.u * s.k); return r(d(T.A, T.B) + d(T.B, T.C) + d(T.C, T.A)); }
  if (k === 4) { const A = Math.asin(s.p / s.q), O = [0, 0], th = 2 * A, B = [s.R * Math.cos(-Math.PI / 2 - th / 2), s.R * Math.sin(-Math.PI / 2 - th / 2)], C = [s.R * Math.cos(-Math.PI / 2 + th / 2), s.R * Math.sin(-Math.PI / 2 + th / 2)]; return r(d(B, C) + 0 * d(O, B)); }
  const A = Math.asin(s.p / s.q), B = Math.asin((s.b * Math.sin(A)) / s.a); return r(Math.sin(B));
};
S["mat-10-trig-sekil-orta"] = (s) => {
  const k = s.kurgu || 1, [a, b, c] = U[s.j - 1], t = Math.atan2(a, b);
  if (k === 1) { const AB = b * s.k, BC = AB * Math.tan(t); return r(AB * BC); }
  if (k === 2) { const B = Math.acos(b / c), BC = 2 * b * s.k, H = BC / 2, AB = H / Math.cos(B); return r(2 * AB + BC); }
  if (k === 3) { const n = b * s.k, DE = n * Math.tan(t), P = [[0, 0], [n, 0], [n, n], [DE, n]]; return r(alan(P)); }
  if (k === 4) { const L = 2 * b * s.k + s.t, A = Math.asin(a / c), AD = c * s.k, D = [AD * Math.cos(A), AD * Math.sin(A)], C = [L - D[0], D[1]]; return r(alan([[0, 0], [L, 0], C, D])); }
  const AB = c * s.k, al = Math.acos(b / c), A = [0, 0], B = [AB * Math.cos(al), AB * Math.sin(al)], C = [2 * B[0], 0], D = [B[0], -B[1]]; return r(alan([A, B, C, D]));
};
module.exports = S;
