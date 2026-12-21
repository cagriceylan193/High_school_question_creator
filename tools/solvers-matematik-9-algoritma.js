// Matematik · 9. sınıf algoritma ve mantık (questions/matematik-9-algoritma.js) için bağımsız çözümler:
// akış şemasındaki algoritmayı adım adım çalıştırarak, doğruluk tablosunun bütün satırlarını üretip sayarak.
"use strict";
const S = {};
S["mat-9-akis-semasi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let S1 = 0, i = 1; do { S1 += i; i++; } while (!(i > s.n)); return S1; }
  if (k === 2) { let P = 1, i = 1; do { P *= s.b; i++; } while (!(i > s.n)); return P; }
  if (k === 3) { let x = s.a, c = 0; do { x *= 2; c++; } while (!(x >= s.N)); return c; }
  if (k === 4) { let a = s.a, b = s.b, i = 1; do { const t = a + b; a = b; b = t; i++; } while (!(i > s.n)); return b; }
  let n = s.N, T = 0; do { T += n % 10; n = Math.floor(n / 10); } while (n !== 0); return T;
};
const imp = (a, b) => !a || b;
S["mat-9-dogruluk-tablosu"] = (s) => {
  const k = s.kurgu || 1; let n = 0;
  const uc = k === 3 || k === 4;
  for (let m = 0; m < (uc ? 8 : 4); m++) {
    const p = !!(m & 1), q = !!(m & 2), r = !!(m & 4);
    const d = k === 1 ? imp(p, q) : k === 2 ? p && !q : k === 3 ? (p || q) && r : k === 4 ? imp(p, q && r) : p === q;
    if (d) n++;
  }
  return n * s.s;
};
module.exports = S;
