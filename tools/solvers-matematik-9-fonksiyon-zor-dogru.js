// Matematik · 9. sınıf zor fonksiyon (questions/matematik-9-fonksiyon-zor-dogru.js) için bağımsız çözümler:
// doğruların kesişimlerini 2×2 denklem sistemiyle bulur, alanı köşelerden shoelace formülüyle hesaplar;
// koşullardan fonksiyonu iki noktayla yeniden kurar; modellerde eşitliği ve en ucuzu tarayarak bulur.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const kes = (m1, n1, m2, n2) => { const x = (n2 - n1) / (m1 - m2); return [x, m1 * x + n1]; };
const alan = (P) => { let t = 0; for (let i = 0; i < P.length; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
S["mat-9-iki-dogru-alan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const m1 = s.k1, n1 = -s.k1 * s.a, m2 = -s.k2, n2 = s.k2 * s.b; return r(alan([[-n1 / m1, 0], [-n2 / m2, 0], kes(m1, n1, m2, n2)])); }
  if (k === 2) return r(alan([[0, s.n1], [0, s.n2], kes(s.m1, s.n1, s.m2, s.n2)]));
  if (k === 3) return r(alan([[s.c, s.m1 * s.c + s.n1], [s.c, s.m2 * s.c + s.n2], kes(s.m1, s.n1, s.m2, s.n2)]));
  if (k === 4) { const P = kes(s.m, s.A0, -s.k, s.kb); return r(alan([[0, 0], [s.kb / s.k, 0], P, [0, s.A0]])); }
  const a0 = s.a;
  for (let b = a0 + 1; b <= 60; b++) { const n2 = s.k2 * b, P = kes(s.k1, -s.k1 * a0, -s.k2, n2); if (Math.abs(alan([[a0, 0], [b, 0], P]) - s.Ar) < 1e-9) return b; }
  return NaN;
};
S["mat-9-iki-kosul-dogrusal"] = (s) => {
  const k = s.kurgu || 1, dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
  if (k === 1) { const fb = (s.S + s.D) / 2, fa = (s.S - s.D) / 2; return r(dogru(s.a, fa, s.b, fb)(s.c)); }
  if (k === 2) return r(dogru(s.a, s.P, s.a + s.h, s.P + s.H)(s.c));
  if (k === 3) return r(dogru(0, s.n, s.n, s.Z)(s.c));
  if (k === 4) { const t1 = s.u * 0 + s.vv, t2 = s.u * 1 + s.vv; return r(dogru(t1, s.B, t2, s.A + s.B)(s.c)); }
  const top = (x) => (s.m1 + s.m2) * x + s.n1 + s.n2, fark = (x) => (s.m1 - s.m2) * x + s.n1 - s.n2;
  return r((top(s.c) + fark(s.c)) / 2);
};
S["mat-9-model-karsilastirma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let x = 0; x < 1000; x++) if (s.a0 + s.a1 * x < s.b0 + s.b1 * x) return x; return NaN; }
  if (k === 2) { for (let t = 0; t <= 100; t += 0.5) if (Math.abs(s.h1 + s.r1 * t - (s.h2 - s.r2 * t)) < 1e-9) return r(s.h1 + s.r1 * t); return NaN; }
  if (k === 3) { for (let t = 0; t <= 200; t++) if (s.va * t >= s.e + s.vb * t) return s.va * t; return NaN; }
  if (k === 4) { const g1 = (x) => s.p0 + (((s.p0 + 5 * s.p1) - s.p0) / 5) * x, g2 = (x) => s.q0 + (((s.q0 + 5 * s.q1) - s.q0) / 5) * x; return r(Math.abs(g1(s.c) - g2(s.c))); }
  return Math.min(s.A0 + s.A1 * s.c, s.B0 + s.B1 * s.c, s.C0 + s.C1 * s.c);
};
module.exports = S;
