// Matematik · 12. sınıf çember (questions/matematik-12-cember.js) için bağımsız çözümler:
// noktalar birim çember üzerinde yaylarına göre yerleştirilir, kesişimler doğru denklemleriyle bulunur,
// açılar vektörlerle (arccos) ölçülür; dik üçgende uzunluklar koordinatlardan hesaplanır.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const P = (t) => [Math.cos(rad(t)), Math.sin(rad(t))];
const aci = (A, V, B) => { const u = [A[0] - V[0], A[1] - V[1]], w = [B[0] - V[0], B[1] - V[1]]; return Math.round(deg(Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w))) * 1e6) / 1e6; };
const kes = (A, B, C, D) => { const d1 = [B[0] - A[0], B[1] - A[1]], d2 = [D[0] - C[0], D[1] - C[1]], den = d1[0] * d2[1] - d1[1] * d2[0], t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / den; return [A[0] + t * d1[0], A[1] + t * d1[1]]; };
// iç: A, C, B, D sırası; AC = y1, BD = y2
const ic = (y1, y2) => { const u = (360 - y1 - y2) / 2, A = P(0), C = P(y1), B = P(y1 + u), D = P(y1 + u + y2); return { A, B, C, D, P: kes(A, B, C, D) }; };
const icAci = (y1, y2) => { const N = ic(y1, y2); return aci(N.A, N.P, N.C); };
// dış: uzak yay AC = y1, yakın yay BD = y2
const dis = (y1, y2) => { const A = P(180 + y1 / 2), C = P(180 - y1 / 2), B = P(-y2 / 2), D = P(y2 / 2); return aci(A, kes(A, B, C, D), C); };
const tara = (f, hedef, a = 1, b = 359) => { for (let y = a; y <= b; y++) if (Math.abs(f(y) - hedef) < 1e-6) return y; return NaN; };

S["mat-12-cember-ic-aci"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 5) return icAci(s.y1, s.y2);
  if (k === 2) return tara((y) => icAci(s.y1, y), s.x0);
  if (k === 3) { const N = ic(s.y1, s.y2); return aci(N.C, N.P, N.B); }
  return tara((y) => icAci(y, (y / s.p) * s.q), s.x0);
};
S["mat-12-cember-dis-aci"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dis(s.y1, s.y2);
  if (k === 2) return tara((y) => dis(s.y1, y), s.x0, 1, s.y1 - 1);
  if (k === 3) { // teğet: T noktası, kesen A (uzak) B (yakın); TA yayı y1, TB yayı y2 (B ile T arası yakın)
    const T = P(0), B = P(s.y2), A = P(-s.y1), tg = [T[0], T[1] + 1]; // T'deki teğet x = 1 doğrusu
    const Q = kes(A, B, T, tg); return aci(A, Q, T);
  }
  if (k === 4) { const h = (180 - s.y2) / 2; return 180 - 2 * h === s.y2 ? aci(P(s.y2 / 2), [1 / Math.cos(rad(s.y2 / 2)), 0], P(-s.y2 / 2)) : NaN; }
  return tara((y) => dis(y, s.y2), s.x0, s.y2 + 1, 359 - s.y2);
};
// kirişler dörtgeni: köşeleri yaylarla kur, açıyı ölç
const dortgen = (a) => { // DAB = a ⇒ BCD yayı (A'yı içermeyen) 2a
  const B = P(0), D = P(2 * a), A = P(a + 180), C = P(a); return { A, B, C, D };
};
S["mat-12-kirisler-dortgeni"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 2) { const N = dortgen(s.a); return aci(N.B, N.C, N.D); }
  if (k === 3) { const N = dortgen(s.a), E = [2 * N.C[0] - N.B[0], 2 * N.C[1] - N.B[1]]; return aci(N.D, N.C, E); }
  if (k === 4) { for (let x = 0; x <= 100; x++) { const N = dortgen(3 * x + s.p); if (Math.abs(aci(N.B, N.C, N.D) - (2 * x + s.q)) < 1e-6) return x; } return NaN; }
  const B = P(180), D = P(0), A = P(180 + 2 * (90 - s.a)); // ABD = a
  return aci(A, D, B);
};
S["mat-12-cevrel-cember"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 5) { const A = [-1, 0], B = [1, 0], C = P(2 * s.a); return aci(C, B, A); }
  const Cc = [0, 0], A = [s.a, 0], B = [0, s.b], hip = Math.hypot(A[0] - B[0], A[1] - B[1]);
  if (k === 1 || k === 4) return hip / 2;
  if (k === 2) return Math.sqrt(hip * hip - s.a * s.a);
  return 3 * (hip / 2) ** 2;
};
module.exports = S;
