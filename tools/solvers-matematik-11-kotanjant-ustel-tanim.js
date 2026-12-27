// Matematik · 11. sınıf kotanjant fonksiyonu, tablodan üstel model ve en geniş tanım kümesi
// (questions/matematik-11-kotanjant-ustel-tanim.js) için bağımsız çözümler: kotanjantı Math.tan ile sayısal hesaplayıp
// periyodu tarayarak, üstel modeli oranı adım adım uygulayarak, tanım kümesini tam sayıları tek tek deneyerek bulur.
"use strict";
const S = {};
const RD = Math.PI / 180, cot = (x) => Math.cos(x * RD) / Math.sin(x * RD);
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-11-kotanjant"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv([45, 90, 135].reduce((t, x) => t + s.a * cot(x) + s.b, 0));
  if (kk === 2) return yuv(s.h * cot(Math.atan(1 / s.c) / RD));
  if (kk === 3) { const g = (x) => cot(s.k * x); for (let P = 1; P <= 360; P++) if ([7, 13, 29.5].every((x) => Math.abs(g(x + P) - g(x)) < 1e-6)) return P; return NaN; }
  if (kk === 4) { for (let b = 1; b < 90; b++) if (Math.abs(Math.tan(b * RD) - cot(s.a)) < 1e-9) return b; return NaN; }
  const x = Math.atan(s.p / s.q) / RD; return yuv(s.p * cot(x) + s.q * Math.tan(x * RD));
};
S["mat-11-ustel-tablo"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const b = (s.a * s.b) / s.a; let v = s.a; for (let i = 0; i < 5; i++) v *= b; return v; }
  if (kk === 2) { let v = s.a * 2 ** s.m, t = 0; while (v > s.a) { v /= 2; t++; } return t; }
  if (kk === 3) { let f = s.c, g = s.a; for (let i = 0; i < 4; i++) { f += s.d; g *= s.b; } return g - f; }
  if (kk === 4) { for (let b = 1; b <= 50; b++) if (s.a * b * b === s.a * s.b * s.b) return s.a * b; return NaN; }
  let v = s.a, n = 0; while (v <= s.T0) { v *= 2; n++; } return n;
};
S["mat-11-en-genis-tanim"] = (s) => {
  const kk = s.kurgu || 1;
  const say = (a, b, ok) => { let c = 0; for (let x = a; x <= b; x++) if (ok(x)) c++; return c; };
  if (kk === 1) return say(-100, 100, (x) => x - s.b >= 0 && s.a - x > 0);
  if (kk === 2) return say(-s.n, s.n, (x) => x * x - s.k * s.k !== 0);
  if (kk === 3) return say(-100, 100, (x) => (x - s.a) * (s.b - x) >= 0);
  if (kk === 4) return say(-s.n, s.n, (x) => x * x - s.k * s.k > 0);
  return say(-100, 100, (x) => x - s.a > 0 && x - s.a !== 1 && s.b - x > 0);
};
module.exports = S;
