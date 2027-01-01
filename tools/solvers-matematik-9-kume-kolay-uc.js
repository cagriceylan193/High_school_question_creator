// Matematik · 9. sınıf kolay kümeler (questions/matematik-9-kume-kolay-uc.js) için bağımsız çözümler:
// Venn problemlerinde bilinmeyen bölgeyi 0'dan başlayıp deneyerek bulur, aralıkları 0,01 adımlarla tarayıp uzunluk ölçer,
// sayı kümelerini 1'den n'ye kadar tek tek listeleyip sayar.
"use strict";
const S = {};
const ara = (lo, hi, f) => { for (let x = lo; x <= hi; x++) if (f(x)) return x; return NaN; };
const olc = (lo, hi, icinde) => { let t = 0; const h = 0.01; for (let x = lo; x < hi; x += h) if (icinde(x + h / 2)) t += h; return Math.round(t); };
S["mat-9-kume-problem-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara(0, 500, (ab) => s.a + s.b - ab + s.n0 === s.N);
  if (k === 2) return ara(0, 500, (oa) => oa + s.b + s.n0 === s.N);
  if (k === 3) return ara(0, 500, (n0) => s.a + s.b - s.ab + n0 === s.N);
  if (k === 4) { let t = 0; for (let i = 0; i < s.a; i++) t++; for (let i = 0; i < s.b - s.ab; i++) t++; return t; }
  return ara(0, 500, (t) => 2 * t + t - s.ab === s.U);
};
S["mat-9-aralik-uzunluk-kolay"] = (s) => {
  const k = s.kurgu || 1, inA = (x) => x >= s.a && x <= s.b, inB = (x) => x >= s.c && x <= s.d;
  if (k === 1) return olc(-100, 100, (x) => inA(x) || inB(x));
  if (k === 2) return olc(-100, 100, (x) => x >= s.a && x < s.b && !inB(x));
  if (k === 3) return olc(-100, 100, (x) => s.p <= 2 * x + s.k && 2 * x + s.k <= s.q);
  if (k === 4) return olc(-100, 100, (x) => x >= -s.m && x <= s.m && !(x > s.p && x < s.q));
  let lo = Infinity, hi = -Infinity; for (let x = -100; x <= 100; x += 0.5) if (x > s.a && x <= s.b && x >= s.c && x < s.d) { lo = Math.min(lo, x); hi = Math.max(hi, x); } return lo + hi;
};
S["mat-9-kume-islem-kolay"] = (s) => {
  const k = s.kurgu || 1, E = Array.from({ length: s.n }, (_, i) => i + 1), p = k === 2 ? 2 : s.p, A = (x) => x % p === 0, B = (x) => x % s.q === 0;
  if (k === 1) return E.filter((x) => A(x) && B(x)).length;
  if (k === 2) return E.filter((x) => A(x) || B(x)).length;
  if (k === 3) return E.filter((x) => A(x) && !B(x)).length;
  if (k === 4) return E.filter((x) => !(A(x) || B(x))).length;
  return E.filter((x) => A(x) && B(x)).reduce((t, x) => t + x, 0);
};
module.exports = S;
