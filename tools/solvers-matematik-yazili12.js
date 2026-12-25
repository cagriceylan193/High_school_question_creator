// Matematik · 12. sınıf açık uçlu yazılı soruları (questions/matematik-yazili12.js) için bağımsız çözümler:
// kutu hacmi kesilen kare kenarı ince adımla taranarak en büyüklenir (türev kullanılmaz); aritmetik dizi terim terim
// ilerletilerek terim, toplam ve sıra bulunur.
"use strict";
const S = {};
const V = (s, x) => x * (s.L - 2 * x) * (s.L - 2 * x);
const enIyi = (s) => { let bx = 0, bv = -1; for (let x = 0; x <= s.L / 2; x += 0.001) { const v = V(s, x); if (v > bv) { bv = v; bx = x; } } return [Math.round(bx * 100) / 100, bv]; };
S["yazili-mat-kutu-optimizasyon"] = { parts: {
  0: (s) => V(s, s.x0),
  1: (s) => enIyi(s)[0],
  2: (s) => Math.round(V(s, enIyi(s)[0]) * 1e6) / 1e6,
} };
const terimler = (s, n) => { const t = []; let v = s.a; for (let i = 0; i < n; i++) { t.push(v); v += s.d; } return t; };
S["yazili-mat-dizi-model"] = { parts: {
  0: (s) => terimler(s, s.k)[s.k - 1],
  1: (s) => terimler(s, s.m).reduce((x, y) => x + y, 0),
  2: (s) => terimler(s, 1000).indexOf(s.S) + 1,
} };
module.exports = S;
