// Matematik · 9. sınıf orta kümeler (questions/matematik-9-kume-orta-uc.js) için bağımsız çözümler:
// Venn bölgelerini tek tek toplar, sıralı ikilileri ve sayıları baştan sona dolaşıp sayar.
"use strict";
const S = {};
S["mat-9-uc-kume-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let t = 0; t <= 200; t++) if (s.a + s.ab + t + s.abc === s.SA) return t; return NaN; }
  if (k === 2) { for (let t = 0; t <= 300; t++) if (s.a + s.b + t + s.ab + s.ac + s.bc + s.abc === s.U) return t; return NaN; }
  if (k === 3) return [s.ab, s.ac, s.bc, s.abc].reduce((t, v) => t + v, 0);
  if (k === 4) { const ust = s.SA + s.SB + s.SC - s.SAB - s.SAC - s.SBC + s.abc; return ust; }
  return s.ab + s.abc - s.abc;
};
S["mat-9-kapalilik-orta"] = (s) => {
  const k = s.kurgu || 1, say = (L, ok) => { let c = 0; for (const a of L) for (const b of L) if (ok(a, b)) c++; return c; };
  if (k === 1) { const A = Array.from({ length: s.n }, (_, i) => i + 1); return say(A, (a, b) => A.includes(a + b)); }
  if (k === 2) { const op = (a, b) => (a + b) % s.m; return op(op(s.p, s.q), s.r); }
  if (k === 3) { const A = Array.from({ length: s.n + 1 }, (_, i) => 2 ** i); return say(A, (a, b) => A.includes(a * b)); }
  if (k === 4) { const A = Array.from({ length: s.n + 1 }, (_, i) => i); return say(A, (a, b) => A.includes(a - b)); }
  const A = Array.from({ length: s.n }, (_, i) => i + 1); return say(A, (a, b) => A.includes(a * b));
};
S["mat-9-uc-bolunme-orta"] = (s) => {
  const k = s.kurgu || 1, E = Array.from({ length: s.N }, (_, i) => i + 1), b = (x, d) => x % d === 0;
  if (k === 1) return E.filter((x) => b(x, 2) || b(x, 3) || b(x, 5)).length;
  if (k === 2) return E.filter((x) => !(b(x, 2) || b(x, 3) || b(x, 5))).length;
  if (k === 3) return E.filter((x) => b(x, 2) && b(x, 3) && !b(x, 5)).length;
  if (k === 4) return E.filter((x) => [2, 3, 5].filter((d) => b(x, d)).length === 1).length;
  return E.filter((x) => b(x, 2) && b(x, 3) && b(x, 5)).length;
};
module.exports = S;
