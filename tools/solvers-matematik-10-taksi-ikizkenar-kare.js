// Matematik · taksi ücreti, ikizkenar üçgende açı, kare içinde üçgen (questions/matematik-10-taksi-ikizkenar-kare.js)
// için bağımsız çözümler: ücreti kilometre kilometre biriktirerek; ikizkenar üçgeni koordinatla kurup açıları vektörlerle
// ölçerek (D noktasını |BD| = |BC| koşuluyla tarayarak); kare içindeki üçgenlerin alanını köşe formülüyle bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ucret = (a, b, km) => { let u = a; for (let i = 0; i < km; i++) u += b; return u; };
S["mat-10-taksi-ucret"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ucret(s.a, s.b, s.d);
  if (kk === 2) { for (let k = 0; k < 1000; k++) if (ucret(s.a, s.b, k) === s.P) return k; return NaN; }
  if (kk === 3) { for (let k = 0; k < 1000; k++) if (ucret(s.a1, s.b1, k) === ucret(s.a2, s.b2, k)) return k; return NaN; }
  if (kk === 4) { const y2 = s.a + 2 * s.b, y5 = s.a + 5 * s.b, m = (y5 - y2) / 3; return yuv(y2 - 2 * m); }
  return ucret(s.a, s.b, s.e) - ucret(s.a, s.b, s.dd);
};
const der = (r) => (r * 180) / Math.PI;
const aci = (V, U, W) => { const a = [U[0] - V[0], U[1] - V[1]], b = [W[0] - V[0], W[1] - V[1]]; return der(Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b)))); };
// tepe açısı al olan ikizkenar üçgen: A tepede, |AB| = |AC| = 1
const ucgen = (al) => { const h = (al * Math.PI) / 360; return { A: [0, 0], B: [-Math.sin(h), -Math.cos(h)], C: [Math.sin(h), -Math.cos(h)] }; };
S["mat-10-ikizkenar-aci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const g = ucgen(s.al); return yuv(aci(g.B, g.A, g.C)); }
  if (kk === 2) { for (let al = 1; al < 180; al++) { const g = ucgen(al); if (Math.abs(aci(g.B, g.A, g.C) - s.be) < 1e-9) return al; } return NaN; }
  if (kk === 3) { for (let al = 1; al < 180; al++) { const g = ucgen(al), uz = [2 * g.C[0] - g.B[0], 2 * g.C[1] - g.B[1]]; if (Math.abs(aci(g.C, g.A, uz) - s.e) < 1e-9) return al; } return NaN; }
  if (kk === 4) {
    const g = ucgen(s.al), BC = Math.hypot(g.C[0] - g.B[0], g.C[1] - g.B[1]), D = (t) => [g.A[0] + (g.C[0] - g.A[0]) * t, g.A[1] + (g.C[1] - g.A[1]) * t];
    let lo = 0, hi = 1 - 1e-9; const f = (t) => Math.hypot(D(t)[0] - g.B[0], D(t)[1] - g.B[1]) - BC; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; }
    return yuv(aci(g.B, g.A, D(lo)));
  }
  return yuv(Math.sqrt(s.c * s.c - s.m * s.m));
};
const shoe = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
S["mat-10-kare-ic-ucgen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { for (let a = 1; a < 1000; a++) if (shoe([[0, 0], [a, 0], [a / 2, a]]) === s.TT) return a; return NaN; }
  const a = s.a, A = [0, 0], B = [a, 0], C = [a, a];
  if (kk === 1) return yuv(shoe([A, B, [a / 2, a]]));
  if (kk === 2) return yuv(shoe([A, [a, a / 2], [a / 2, a]]));
  if (kk === 3) return yuv(shoe([A, [a, s.p], [s.q, a]]));
  return yuv(shoe([A, [a, a / 2], C]));
};
module.exports = S;
