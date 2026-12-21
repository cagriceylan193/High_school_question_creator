// Matematik · 9. sınıf üçgen (questions/matematik-9-ucgen.js) için bağımsız çözümler:
// üçgenleri koordinatla kurup uzunlukları ve alanları ölçerek, iç teğet çemberi teğet noktalarından, tam sayıları tek tek deneyerek.
"use strict";
const S = {};
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (A, B, C) => Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2;
const kenardan = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };
const yuvarla = (v) => Math.round(v * 1e9) / 1e9;
const icR = (N) => (2 * alan(N.A, N.B, N.C)) / (uz(N.A, N.B) + uz(N.B, N.C) + uz(N.C, N.A));
const UCLU = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
S["mat-9-temel-oranti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 5) { const O = [0, 0], Q = [s.a, s.h], egim = Q[1] / Q[0]; return yuvarla(egim * s.a * s.k); }
  // ABC'yi kurup D'yi AB üzerinde, E'yi DE ∥ BC olacak biçimde AC üzerinde al
  const kur = (AD, DB, BC) => { const B = [0, 0], C = [BC, 0], A = [BC * 0.3, (AD + DB) * 0.8]; const t = AD / (AD + DB); return { A, B, C, D: [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], E: [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t] }; };
  if (k === 1) { const N = kur(s.m, s.n, (s.m + s.n) * s.t); return yuvarla(uz(N.D, N.E)); }
  if (k === 2) { const AB = s.a + s.b, AC = (s.a * s.s * AB) / s.a; return yuvarla(AC - s.a * s.s); }
  if (k === 3) { for (let db = 0.5; db < 200; db += 0.5) { const AB = s.m * s.u + db; if (Math.abs((s.m * s.u) / AB - (s.m * s.t) / ((s.m + s.n) * s.t)) < 1e-12) return db; } return NaN; }
  const N = kur(s.m, s.n, 10), oran = alan(N.A, N.B, N.C) / alan(N.A, N.D, N.E);
  return yuvarla(s.m * s.m * s.s * oran - s.m * s.m * s.s);
};
S["mat-9-ic-teget"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 5) { const [p, q] = UCLU[s.i - 1], N = { A: [0, q * s.k], B: [0, 0], C: [p * s.k, 0] }; const r = icR(N); return yuvarla(k === 1 ? r : 2 * r); }
  if (k === 2) { const N = kenardan(s.a, s.b, s.c); return yuvarla(icR(N)); }
  if (k === 3) return yuvarla((s.r * s.c) / 2);
  // teğet uzunlukları: A'dan teğet t, B'den AB − t, C'den AC − t; BC = (AB − t) + (AC − t)
  const AB = s.p + s.q, BC = s.q + s.s, AC = s.p + s.s;
  for (let t = 0.5; t < AB; t += 0.5) if (Math.abs(AB - t + (AC - t) - BC) < 1e-9) return t;
  return NaN;
};
S["mat-9-kenar-aci"] = (s) => {
  const k = s.kurgu || 1;
  const uygun = []; // x = |BC|; açı sırası kenar sırasıyla aynı
  for (let x = 1; x <= 100; x++) {
    if (!(x < s.b + s.c && s.b < x + s.c && s.c < x + s.b)) continue;
    if (k === 5 ? s.b > x && x > s.c : x > s.b && s.b > s.c) uygun.push(x);
  }
  if (k === 1) return Math.min(...uygun);
  if (k === 2) return Math.max(...uygun);
  if (k === 4) return uygun.reduce((t, v) => t + v, 0);
  return uygun.length;
};
S["mat-9-es-ucgen"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let x = 0.5; x < 100; x += 0.5) if (s.p * x + s.q === s.v) return x; return NaN; }
  if (k === 2 || k === 4) { const t = s.a + s.b; return 180 - t; }
  if (k === 3) return s.a + s.b + s.c;
  const enUzun = Math.max(s.a, s.b, s.c); for (let x = 0.5; x < 100; x += 0.5) if (3 * x - s.q === enUzun) return x; return NaN;
};
module.exports = S;
