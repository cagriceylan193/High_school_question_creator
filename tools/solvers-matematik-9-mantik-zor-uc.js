// Matematik · 9. sınıf zor mantık (questions/matematik-9-mantik-zor-uc.js) için bağımsız çözümler: açık önermeleri
// her x için ayrı ayrı doğru/yanlış diye değerlendirir, algoritmaları adım adım çalıştırıp sayaçları okur.
"use strict";
const S = {};
const ara = (N, f) => { let c = 0; for (let x = 1; x <= N; x++) if (f(x)) c++; return c; };
const ise = (p, q) => !p || q;
S["mat-9-baglac-sayma-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara(s.N, (x) => !ise(x > s.a, x < s.b));
  if (k === 2) return ara(s.N, (x) => (x % 2 === 0) !== (x > s.a));
  if (k === 3) { for (let K = -100; K < 1000; K++) { let ok = true; for (let x = 1; x <= s.n; x++) if (!(s.m * x - s.c < K)) ok = false; if (ok) return K; } return NaN; }
  if (k === 4) return ara(s.N, (x) => !(x % 2 === 0 && x > s.a));
  const b = s.a + s.g; return ara(s.N, (x) => x < s.a || (x % 2 === 0 && x > b));
};
S["mat-9-algoritma-izleme-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let x = [5, 6, 10, 12, 13, 20, 21, 24, 40][s.ii - 1], c = 0; while (x !== 1) { x = x % 2 === 0 ? x / 2 : 3 * x + 1; c++; } return c; }
  if (k === 2) { let a = [12, 20, 21, 35, 27, 30, 40, 28, 45, 33, 26, 50][s.ij - 1], b = [18, 8, 15, 14, 12, 18, 16, 21, 20, 9, 10, 15][s.ij - 1], c = 0; while (a !== b) { if (a > b) a -= b; else b -= a; c++; } return c; }
  if (k === 3) return s.n.toString(2).split("").filter((d) => d === "1").length;
  if (k === 4) { let sm = 0, i = 1, t = 0; while (sm < s.T) { sm += i; i += 2; t++; } return t; }
  let x = s.n, c = 0; while (x > 0) { x = Math.floor(x / 2); c++; } return c;
};
module.exports = S;
