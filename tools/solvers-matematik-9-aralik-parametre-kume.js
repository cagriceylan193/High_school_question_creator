// Matematik · 9. sınıf aralıklar, parametre ve eşitsizlikle tanımlı kümeler
// (questions/matematik-9-aralik-parametre-kume.js) için bağımsız çözümler: aralıkları üyelik fonksiyonu olarak kurar,
// tam sayıları tek tek dener, uzunluğu 0,001'lik adımlarla tarar, parametreyi tam sayı değerleri deneyerek bulur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ara = (a, b, ka, kb) => (x) => (ka ? x >= a : x > a) && (kb ? x <= b : x < b);
const say = (uye, lo, hi) => { let c = 0; for (let n = Math.floor(lo) - 1; n <= Math.ceil(hi) + 1; n++) if (uye(n)) c++; return c; };
const tara = (uye, lo, hi) => { let c = 0; const h = 0.001; for (let x = lo; x <= hi; x += h) if (uye(x + h / 2)) c++; return Math.round(c * h * 1000) / 1000; };
S["mat-9-aralik-tamsayi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 4) { const m = s.m, p = s.p, q = s.p + s.g; const E = ara(-m, m, true, true), A = ara(p, q, false, false); return say((x) => E(x) && !A(x), -m, m); }
  const a = s.a, c = a + s.u, b = c + s.w, d = b + s.z;
  if (kk === 1) { const A = ara(a, b, true, false), B = ara(c, d, false, true); return say((x) => A(x) && B(x), a, d); }
  if (kk === 2) { const A = ara(a, b, true, true), B = ara(c, d, false, true); return say((x) => A(x) || B(x), a, d); }
  if (kk === 3) { const A = ara(a, b, true, true), B = ara(c, d, true, false); return say((x) => A(x) && !B(x), a, d); }
  const A = ara(a, b, true, false), B = ara(c, d, false, false); return tara((x) => A(x) && B(x), a, d);
};
S["mat-9-aralik-parametre"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const m = [2, 3][s.j - 1], P = m * s.k - s.r, Lw = P - s.uu, U = P + s.ww, sv = U - s.k + s.t; for (let k = -20; k <= 30; k++) { const A = ara(m * k - s.r, U, true, false), B = ara(Lw, k + sv, false, true); let ok = true; for (let x = Lw - 5; x <= U + 5; x += 0.25) if ((A(x) && B(x)) !== (x >= P && x < U)) { ok = false; break; } if (ok) return k; } return NaN; }
  if (kk === 2) { const m = [2, 3][s.j - 1], D = m * s.k + s.r - s.Lw; for (let k = -20; k <= 30; k++) { const L = m * k + s.r - s.Lw; if (Math.abs(L - D) < 1e-9 && L > 0) return k; } return NaN; }
  if (kk === 3) { const U = s.Lw + s.w + s.t; let c = 0; for (let k = -50; k <= 50; k++) if (k >= s.Lw && k + s.w <= U) c++; return c; }
  if (kk === 4) { const b = s.a + s.w + s.t; let c = 0; for (let k = -50; k <= 50; k++) { if (k <= s.a) continue; const A = ara(s.a, k, true, false), B = ara(k - s.w, b, true, true); let ok = true; for (let x = s.a - 10; x <= b + 10; x += 0.25) if ((A(x) || B(x)) !== (x >= s.a && x <= b)) { ok = false; break; } if (ok) c++; } return c; }
  const b = s.a + s.g; for (let k = s.a - 1; k > -100; k--) { const A = ara(s.a, b, true, true), B = ara(k, k + s.w, false, false); let bos = true; for (let x = k; x <= k + s.w; x += 0.01) if (A(x) && B(x)) { bos = false; break; } if (bos) return k; } return NaN;
};
S["mat-9-kume-esitsizlik"] = (s) => {
  const kk = s.kurgu || 1; let c = 0, t = 0;
  if (kk === 1) { for (let x = -200; x <= 200; x++) { const v = s.m * x + s.c; if (s.lo <= v && v < s.hi) c++; } return c; }
  if (kk === 2) { for (let x = 0; x <= 400; x++) if (s.m * x - s.c <= s.hi) c++; return c; }
  if (kk === 3) { for (let x = s.lo + 1; x <= s.hi; x++) t += x; return t; }
  if (kk === 4) { const D = []; for (let n = s.lo; n <= s.hi; n++) D.push(s.m * n + s.c); return Math.max(...D) + Math.min(...D); }
  const hi = s.lo + s.g; for (let x = s.lo; x < hi; x++) if (Math.abs(x % 2) === 1) c++; return c;
};
module.exports = S;
