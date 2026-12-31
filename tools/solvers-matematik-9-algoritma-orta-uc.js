// Matematik · 9. sınıf orta algoritma (questions/matematik-9-algoritma-orta-uc.js) için bağımsız çözümler: her sözde
// kodu ve akış şemasını gerçekten adım adım çalıştırır, aralıktaki her sayıyı ya da yılı tek tek dener, çizimleri
// adım adım kurup kare ve dalları sayar.
"use strict";
const S = {};
S["mat-9-dongu-sonuc-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let x = s.s; for (let i = 0; i < s.n; i++) x = 2 * x - s.c; return x; }
  if (k === 2) { let i = 1, c = 0; while (i < s.N) { i *= 3; c++; } return c; }
  if (k === 3) { let p = s.T, n = 0; for (const b of [5, 2, 1]) while (p >= b) { p -= b; n++; } return n; }
  if (k === 4) { let a = s.N, q = 0; while (a >= s.d) { a -= s.d; q++; } return q + a; }
  let n = s.N, t = 0; while (n > 0) { t = 10 * t + (n % 10); n = Math.floor(n / 10); } return t - s.N;
};
S["mat-9-akis-karar-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let top = 0; for (let x = -500; x <= 500; x++) { const y = x > s.a ? 2 * x - s.a : s.a - x; if (y === s.k) top += x; } return top; }
  if (k === 2) { let n = 0; for (let y = s.Y1; y <= s.Y2; y++) if (y % 400 === 0 || (y % 100 !== 0 && y % 4 === 0)) n++; return n; }
  if (k === 3) { for (let m = 0; m <= 500; m++) { const u = m <= 10 ? s.p1 * m : 10 * s.p1 + s.p2 * (m - 10); if (u === s.B) return m; } return NaN; }
  if (k === 4) { let u; if (s.t <= 60) u = s.p; else { let h = 0, kalan = s.t - 60; while (kalan > 0) { h++; kalan -= 60; } u = s.p + s.q * h; } return Math.min(u, s.M); }
  let n = 0; for (let i = 1; i <= s.N; i++) if (i % s.a === 0 || i % s.b === 0) n++; return n;
};
S["mat-9-oruntu-adim-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const K = new Set(["0,0"]); for (let j = 1; j <= s.n; j++) [[j, 0], [-j, 0], [0, j], [0, -j]].forEach((p) => K.add(p.join(","))); return K.size; }
  if (k === 2) { for (let n = 1; n < 200; n++) { const a = n + 2; let say = 0; for (let i = 0; i < a; i++) for (let j = 0; j < a; j++) if (i === 0 || j === 0 || i === a - 1 || j === a - 1) say++; if (say === s.T) return n; } return NaN; }
  if (k === 3) { let uc = 1, top = 0; for (let i = 0; i < s.n; i++) { uc *= 2; top += uc; } return top; }
  if (k === 4) { let top = 0; for (let i = 1; i <= s.n; i++) top += i; return top; }
  let n = 0, top = 0; while (top < s.T) { n++; top += 2 * n - 1; } return n;
};
module.exports = S;
