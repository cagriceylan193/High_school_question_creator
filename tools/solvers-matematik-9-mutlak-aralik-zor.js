// Matematik · 9. sınıf zor mutlak değerli aralıklar (questions/matematik-9-mutlak-aralik-zor.js) için bağımsız
// çözümler: tam sayıları ve küçük adımlı gerçek sayıları tek tek dener, her biri için mutlak değer koşullarını
// doğrudan sınar.
"use strict";
const S = {};
const say = (f) => { let c = 0; for (let x = -100; x <= 100; x++) if (f(x)) c++; return c; };
S["mat-9-mutlak-aralik-zor"] = (s) => {
  const k = s.kurgu || 1;
  const A = (x) => Math.abs(x - s.a) <= s.r + 1e-12;
  if (k === 1) return say((x) => A(x) && Math.abs(x - s.b) < s.s);
  if (k === 2) return say((x) => A(x) || Math.abs(x - s.b) <= s.s);
  if (k === 3) return say((x) => A(x) && !(Math.abs(x - s.b) <= s.s));
  if (k === 4) { let lo = Infinity, hi = -Infinity; for (let i = -40000; i <= 40000; i++) { const x = i / 1000; if (Math.abs(2 * x - 2 * s.a) <= 2 * s.r + 1e-9 && Math.abs(x - s.b) <= s.s + 1e-9) { lo = Math.min(lo, x); hi = Math.max(hi, x); } } return Math.round((hi - lo) * 1000) / 1000; }
  for (let r = 0; r < 100; r++) { let ok = true; for (let i = 0; i <= 200; i++) { const x = s.b - s.s + (2 * s.s * i) / 200; if (Math.abs(x - s.a) > r + 1e-9) ok = false; } if (ok) return r; } return NaN;
};
module.exports = S;
