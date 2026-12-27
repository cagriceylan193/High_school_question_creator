// Matematik · 10. sınıf içerme-dışarma, faktöriyel ve teğet uzunlukları
// (questions/matematik-10-icerme-faktoriyel-teget.js) için bağımsız çözümler: sayıları tek tek dolaşıp sayar,
// sıralamaları üretip koşula uyanları sayar, üçgeni koordinatla kurup iç teğet çemberin merkezini, değme noktalarını
// ve dış noktadan teğetleri sayısal olarak hesaplar.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const CIFTLER = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6]];
const diziler = (n) => { const out = []; const gez = (a, kalan) => { if (!kalan.length) { out.push(a); return; } kalan.forEach((v, i) => gez([...a, v], kalan.filter((_, j) => j !== i))); }; gez([], Array.from({ length: n }, (_, i) => i)); return out; };
S["mat-10-icerme-disarma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { const T = s.c + s.u + s.c + s.w - s.c + s.z, ogr = []; for (let i = 0; i < T; i++) ogr.push({ f: i < s.c + s.u, v: i < s.c || (i >= s.c + s.u && i < s.c + s.u + s.w) }); return ogr.filter((o) => !o.f && !o.v).length; }
  let c = 0;
  if (kk === 4) { for (let k = 1; k <= s.N; k++) if (k % 2 === 0 || k % 3 === 0 || k % 5 === 0) c++; return c; }
  const [p, q] = CIFTLER[s.j - 1];
  for (let k = 1; k <= s.N; k++) { const A = k % p === 0, B = k % q === 0; if ((kk === 1 && (A || B)) || (kk === 2 && !A && !B) || (kk === 3 && A && !B)) c++; }
  return c;
};
S["mat-10-faktoriyel-sira"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { for (let n = 2; n <= 40; n++) { let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) c++; if (c === s.P) return n; } return NaN; }
  if (kk === 2) return diziler(s.n).filter((d) => Math.abs(d.indexOf(0) - d.indexOf(1)) === 1).length;
  if (kk === 3) { let f = 1; const F = []; for (let i = 0; i <= s.n + 1; i++) { F.push(f); f *= i + 1; } return F[s.n + 1] / F[s.n - 1]; }
  if (kk === 4) return diziler(s.n).filter((d) => d[0] === 0).length;
  const set = new Set(); diziler(s.a + s.b).forEach((d) => set.add(d.map((v) => (v < s.a ? "K" : "M")).join(""))); return set.size;
};
const icTeget = (a, b, c) => {
  const A = [0, 0], B = [c, 0], cx = (b * b + c * c - a * a) / (2 * c), C = [cx, Math.sqrt(b * b - cx * cx)], p = a + b + c;
  const I = [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p];
  return { A, B, C, I, r: I[1] };
};
const ayak = (I, P, Q) => { const d = [Q[0] - P[0], Q[1] - P[1]], t = ((I[0] - P[0]) * d[0] + (I[1] - P[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [P[0] + t * d[0], P[1] + t * d[1]]; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
S["mat-10-teget-uzunluk"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const t = icTeget(s.a, s.b, s.c); return yuv(uz(t.A, ayak(t.I, t.A, t.B))); }
  if (kk === 2) {
    const O = [0, 0], R = 3, P = [-Math.sqrt(9 + s.t * s.t), 0], d = -P[0], al = Math.asin(R / d), L = s.t;
    const A = [P[0] + L * Math.cos(al), L * Math.sin(al)], B = [P[0] + L * Math.cos(al), -L * Math.sin(al)], Tx = -R;
    const kes = (U) => [Tx, P[1] + ((U[1] - P[1]) * (Tx - P[0])) / (U[0] - P[0])], D = kes(A), E = kes(B);
    return yuv(uz(P, D) + uz(D, E) + uz(E, P) + 0 * O[0]);
  }
  if (kk === 3) { const t = icTeget(s.a, s.b, s.c); return yuv(t.r); }
  if (kk === 4) { for (let a = 1; a < 200; a++) { if (!(a < s.b + s.c && s.b < a + s.c && s.c < a + s.b)) continue; const t = icTeget(a, s.b, s.c), F = ayak(t.I, t.C, t.A); if (Math.abs(uz(t.C, F) - s.k) < 1e-6) return a; } return NaN; }
  const t = icTeget(s.a, s.b, s.c); return yuv(t.r);
};
module.exports = S;
