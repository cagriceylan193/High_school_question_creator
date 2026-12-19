// Matematik · Mutlak değer temel, fonksiyonlar 2, denklem sistemleri (questions/matematik-fonksiyon2.js) için bağımsız çözümler:
// sayı doğrusunda birim birim yürüyerek, fonksiyonları JavaScript işlevi olarak uygulayarak, bilinmeyenleri tek tek deneyerek.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const yuru = (a, b) => { let n = 0, p = a; while (p !== b) { p += p < b ? 1 : -1; n++; } return n; }; // iki tam sayı arası adım sayısı
S["mat-tyt-mutlak-temel"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuru(0, -s.a) + yuru(0, s.b - s.c);
  if (k === 2) return yuru(-s.a, s.b);
  if (k === 3) { const kok = []; for (let x = -100; x <= 100; x++) if (Math.abs(x) === s.a) kok.push(x); return kok.reduce((p, q) => p * q, 1); }
  if (k === 4) return yuru(0, s.a - s.b) + yuru(0, s.b - s.a);
  return yuru(-s.a, s.b);
};
S["mat-tyt-fonksiyon-ileri"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => s.a * x + s.b; return f(f(s.k)); }
  if (k === 2) { const f = (x) => (x >= s.c ? x * x : 2 * x + 1); return f(s.p) + f(s.q); }
  if (k === 3) { const egim = s.n - s.m, f = (x) => s.m + egim * (x - 1); return f(s.k); }
  if (k === 4) { const f = (x) => (s.a * x + s.b) / (x - s.c); for (let t = -200; t <= 200; t++) if (t !== s.c && eq(f(t), s.d)) return t; return NaN; }
  let v = s.b; for (let i = 0; i < s.k; i++) v += s.a; return v;
};
S["mat-tyt-denklem-sistemi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let t = 0; t <= s.H; t++) if (4 * t + 2 * (s.H - t) === s.B) return t; return NaN; }
  if (k === 2) { for (let x = 0; x <= s.N; x++) if (s.p * x + s.q * (s.N - x) === s.Tt) return x; return NaN; }
  if (k === 3) { for (let x = 0; x <= s.n; x++) if (10 * x + 5 * (s.n - x) === s.S) return x; return NaN; }
  if (k === 4) { for (let x = -100; x <= 100; x++) for (let y = -100; y <= 100; y++) if (3 * x + 2 * y === s.A && x + 2 * y === s.Bb) return x; return NaN; }
  for (let d = 0; d <= s.n; d++) if (4 * d - (s.n - d) === s.P) return d; return NaN;
};
module.exports = S;
