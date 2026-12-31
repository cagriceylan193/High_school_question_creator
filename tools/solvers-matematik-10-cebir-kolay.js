// Matematik · 10. sınıf kolay cebir (questions/matematik-10-cebir-kolay.js) için bağımsız çözümler: denklemi
// geniş bir aralıkta tam ya da yarım adımlarla tarayıp sağlayan değerleri bulur ve istenen kökü seçer.
"use strict";
const S = {};
const kokler = (g, a = -200, b = 400, h = 0.5) => { const o = []; for (let x = a; x <= b; x += h) if (Math.abs(g(x)) < 1e-9) o.push(x); return o; };
S["mat-10-karesel-denklem-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Math.max(...kokler((x) => (x - s.h) ** 2 - s.s * s.s));
  if (k === 2) { const d = s.s * s.s - s.c; return kokler((x) => x * x - s.c - d).filter((x) => x > 0)[0]; }
  if (k === 3) return kokler((x) => (x + s.a) ** 2 - s.t * s.t).filter((x) => x + s.a > 0)[0];
  if (k === 4) return kokler((x) => x * x - s.k * x).filter((x) => x !== 0)[0];
  return kokler((x) => x * x - s.s * s.s).filter((x) => x > 0)[0];
};
S["mat-10-karekok-denklem-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kokler((x) => (x + s.a >= 0 ? Math.sqrt(x + s.a) - s.b : 1))[0];
  if (k === 2) { const b = 2 * s.i; return kokler((x) => (x >= 0 ? Math.sqrt(2 * x) - b : 1))[0]; }
  if (k === 3) { const d = s.c + s.e; return kokler((x) => (x >= 0 ? Math.sqrt(x) + s.c - d : 1))[0]; }
  if (k === 4) return kokler((x) => (x - s.a >= 0 ? Math.sqrt(x - s.a) - Math.sqrt(s.b) : 1))[0];
  const p = s.a + s.q * s.q; return kokler((a) => (p - a >= 0 ? Math.sqrt(p - a) - s.q : 1), -50, 50, 1)[0];
};
S["mat-10-rasyonel-denklem-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const a = s.b * s.m; return kokler((x) => (x !== s.h ? a / (x - s.h) - s.b : 1))[0]; }
  if (k === 2) { const a = s.q * s.e, d = s.c + s.e; return kokler((x) => (x !== 0 ? a / x + s.c - d : 1))[0]; }
  if (k === 3) return kokler((x) => (x !== s.b ? (x + s.a) / (x - s.b) - 2 : 1))[0];
  if (k === 4) return kokler((kk) => kk / s.p - s.q, -100, 400, 1)[0];
  const kk = s.c * s.t; return kokler((t) => (t !== 0 ? kk / t - s.c : 1))[0];
};
module.exports = S;
