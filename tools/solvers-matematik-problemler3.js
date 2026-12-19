// Matematik · Problemler 3 (questions/matematik-problemler3.js) için bağımsız çözümler:
// yaşları yıl yıl, depoyu litre litre, araçları dakika dakika ilerleterek; bilinmeyenleri tek tek deneyerek.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const dene = (f, alt = 0, ust = 5000) => { for (let i = alt; i <= ust; i++) if (f(i)) return i; return NaN; };
// İki noktanın birbirine (ya da birinin öbürüne) yaklaşmasını küçük adımlarla yürütür; geçen süreyi döndürür
const yurut = (aralik, kapanma, adim = 1 / 600) => { let t = 0; while (aralik > 1e-9) { aralik -= kapanma * adim; t += adim; } return Math.round(t * 1000) / 1000; };
S["mat-tyt-yas-problemi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let a = 0, b = s.S; for (let i = 0; i < s.n; i++) { a++; b++; } return a + b; }
  if (k === 2) return dene((o) => s.k * o - o === s.f, 1, 200);
  if (k === 3) { let t = s.T0; for (let i = 0; i < s.k; i++) t -= 3; return t; }
  if (k === 4) return dene((e) => e + (e + s.a) === s.S, 0, 200);
  return dene((t) => s.A + t === 2 * (s.B + t), 0, 200);
};
S["mat-tyt-sayi-kesir-problemi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const n = dene((n) => eq((n * s.p) / s.q, s.A), 1, 100000); return (n * s.r) / s.s; }
  if (k === 2) return dene((p) => { let para = p; para -= para / 3; para -= para / 4; return eq(para, s.K); }, 1, 10000);
  if (k === 3) return dene((v) => eq((2 * v) / 5 + s.L, (3 * v) / 4), 1, 10000);
  if (k === 4) return dene((x) => x + s.k * x === s.S, 1, 1000);
  for (let kiz = 1; kiz < s.M; kiz++) { const erkek = s.M - kiz; if (eq(kiz, (erkek * s.a) / s.b)) return kiz; } return NaN;
};
S["mat-tyt-hareket-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yurut(s.d, s.v1 - s.v2);
  if (k === 2) return yurut(s.L, s.a + s.b);
  if (k === 3) { let on = 0, t = 0; while (on - s.t < s.T0) { on += s.v; t++; } return t; } // saniye saniye: trenin sonu tünel çıkışını geçince
  if (k === 4) return yurut(s.d, s.v + s.c);
  return (s.v1 * s.t1 + s.v2 * s.t2) / (s.t1 + s.t2);
};
module.exports = S;
