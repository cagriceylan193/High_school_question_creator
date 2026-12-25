// Matematik · 9. sınıf sayılar (questions/matematik-9-sayilar.js) için bağımsız çözümler:
// sayıları basamak dizisi olarak kurup sayarak (BigInt), aralıklardaki tam sayıları tek tek deneyerek,
// tablodaki ardışık farklardan doğrusal modeli kurarak.
"use strict";
const S = {};
const us = (c) => { let k = 0; while (c >= 10) { c /= 10; k++; } while (c < 1) { c *= 10; k--; } return k; }; // c sayısının bilimsel gösterimdeki üssü
S["mat-9-bilimsel-gosterim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return (BigInt(s.a * 10 + s.b) * 10n ** BigInt(s.n - 1)).toString().length;
  if (k === 2) return us(s.a * s.b) + s.p + s.q;
  if (k === 3) return us(s.a / s.b) + s.p - s.q;
  if (k === 4) { const yazi = "0," + "0".repeat(s.z) + s.a + s.b; const ilk = yazi.slice(2).search(/[1-9]/); return ilk + 1; }
  return us(3 * s.a) + 5 + s.p;
};
const icinde = (x, s) => ({ A: x >= s.a1 && x < s.b1, B: x > s.a2 && x <= s.b2 });
S["mat-9-aralik"] = (s) => {
  const k = s.kurgu || 1, a2 = s.a1 + s.g1, b1 = a2 + s.g2, b2 = b1 + s.g3, v = { a1: s.a1, a2, b1, b2 };
  if (k === 3) { let n = 0; const d = 0.001; for (let x = -100; x < 100; x += d) { const t = icinde(x + d / 2, v); if (t.A || t.B) n += d; } return Math.round(n * 1000) / 1000; }
  let n = 0, top = 0;
  for (let x = -100; x <= 100; x++) {
    const t = icinde(x, v);
    if ((k === 1 && t.A && t.B) || (k === 2 && (t.A || t.B)) || (k === 4 && t.A && !t.B)) n++;
    if (k === 5 && t.A && t.B) top += x;
  }
  return k === 5 ? top : n;
};
const model = (xs, ys) => { const m = (ys[1] - ys[0]) / (xs[1] - xs[0]); for (let i = 2; i < xs.length; i++) if (Math.abs((ys[i] - ys[i - 1]) / (xs[i] - xs[i - 1]) - m) > 1e-9) return null; return (x) => ys[0] + m * (x - xs[0]); };
S["mat-9-dogrusal-model"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return model([0, 1, 2, 3], [s.s0, s.s0 + s.m, s.s0 + 2 * s.m, s.s0 + 3 * s.m])(s.M);
  if (k === 2) { const f = model([0, 1, 2, 3], [s.L, s.L - s.r, s.L - 2 * s.r, s.L - 3 * s.r]); for (let t = 0; t <= 200; t += 0.5) if (Math.abs(f(t)) < 1e-9) return t; return NaN; }
  if (k === 3) return model([0, 5, 10, 15], [s.v0, s.v0 + 5 * s.k, s.v0 + 10 * s.k, s.v0 + 15 * s.k])(s.Tm);
  if (k === 4) return model([0, 500, 1000, 1500], [s.T0, s.T0 - 3, s.T0 - 6, s.T0 - 9])(1000 * s.h);
  return model([50, 100, 150, 200], [s.F + 50 * s.c, s.F + 100 * s.c, s.F + 150 * s.c, s.F + 200 * s.c])(0);
};
module.exports = S;
