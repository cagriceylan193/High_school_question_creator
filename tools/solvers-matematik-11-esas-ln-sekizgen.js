// Matematik · 11. sınıf esas ölçü, e tabanlı büyüme ve düzgün çokgenler (questions/matematik-11-esas-ln-sekizgen.js)
// için bağımsız çözümler: açıyı birim çember üzerinde döndürüp vardığı noktanın açısını atan2 ile okur, üstel
// denklemleri Math.exp ile ince adımlarla tarayarak çözer, çokgenleri koordinatla kurup alan, açı ve köşegen sayar.
"use strict";
const S = {};
const RD = Math.PI / 180, yuv = (v) => Math.round(v * 1e6) / 1e6, yuv3 = (v) => Math.round(v * 1e3) / 1e3;
const esas = (der) => { const t = der * RD, d = Math.atan2(Math.sin(t), Math.cos(t)) / RD; return yuv3(d < 0 ? d + 360 : d); };
S["mat-11-esas-olcu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return esas(s.a);
  if (kk === 2) { const b = 10 * s.i, L = 360 * s.k + 10 * s.ic; for (let t = L + 1; ; t++) if (esas(t) === esas(b)) return t; }
  if (kk === 4) return esas(-s.a);
  if (kk === 3) return esas(((12 * s.k + s.r) * 180) / 6);
  return yuv3(4 * Math.sin(s.a * RD) ** 2);
};
const tara = (g, a, b, adim) => { for (let t = a; t <= b; t += adim) if (g(t) >= 0) return t; return NaN; };
S["mat-11-ln-buyume"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return Math.round(tara((t) => Math.exp(t / s.m) - Math.exp(s.n), 0, 1000, 0.01));
  if (kk === 2) { const t = tara((u) => Math.exp(u / (10 * s.q)) - 2, 0, 1000, 0.001); return Math.round(t * 1e3 / (Math.log(2) / 0.7)) / 1e3; }
  if (kk === 3) return yuv(Math.exp(Math.log(s.a) + Math.log(s.b)));
  if (kk === 4) return yuv(tara((x) => Math.log(x - s.a), s.a + 1e-6, s.a + 50, 1e-4));
  return yuv(tara((x) => (3 * x - s.a) - (x + s.b), -100, 100, 0.5));
};
const duzgun = (n) => Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]);
const alan = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [x2, y2] = P[(i + 1) % P.length]; return t + x * y2 - x2 * y; }, 0)) / 2;
S["mat-11-duzgun-sekizgen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const a = s.a, t = s.t; return yuv(alan([[t, 0], [a - t, 0], [a, t], [a, a - t], [a - t, a], [t, a], [0, a - t], [0, t]])); }
  if (kk === 2) { for (let n = 3; n < 200; n++) { const P = duzgun(n), u = [P[1][0] - P[0][0], P[1][1] - P[0][1]], w = [P[2][0] - P[1][0], P[2][1] - P[1][1]], dis = Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) / RD; if (Math.abs(180 - dis - s.k * dis) < 1e-6) return n; } return NaN; }
  if (kk === 3) { const n = [5, 6, 9, 10, 12, 15, 18, 20][s.j - 1], P = duzgun(n), A = P[n - 1], B = P[0], C = P[1]; const u = [B[0] - A[0], B[1] - A[1]], w = [C[0] - A[0], C[1] - A[1]]; return yuv3(Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) / RD); }
  if (kk === 4) { for (let n = 3; n < 100; n++) if (180 * (n - 2) === s.S) { const P = duzgun(n), u = [P[1][0] - P[0][0], P[1][1] - P[0][1]], w = [P[2][0] - P[1][0], P[2][1] - P[1][1]]; return yuv3(Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) / RD); } return NaN; }
  const P = duzgun(s.n); let c = 0; for (let i = 1; i + 1 < s.n; i++) if (alan([P[0], P[i], P[i + 1]]) > 1e-9) c++; return c;
};
module.exports = S;
