// Matematik · 9. sınıf zor sayılar (questions/matematik-9-sayilar-zor-uc.js) için bağımsız çözümler: üslü
// denklemleri tam sayıları deneyerek, üsleri tekrar tekrar bölerek bulur; köklü ifadeleri kayan noktayla hesaplar;
// aralıklardaki ve kümelerdeki tam sayıları tek tek dener.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const us = (v, p) => { let e = 0; while (v % p === 0 && v > 1) { v /= p; e++; } return v === 1 ? e : NaN; };
const KK = [2, 3, 5, 6, 7];
S["mat-9-uslu-ifade-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const a = [2, 3][s.ia - 1], C = a ** s.n - 1; for (let x = 0; x < 30; x++) if (a ** (x + s.n) - a ** x === C * a ** s.k) return x; return NaN; }
  if (k === 2) return us((3 ** s.a * 9 ** s.b) / 27 ** s.c, 3);
  if (k === 3) { const x = Math.log2(s.m); return r(4 ** (x + 1)); }
  if (k === 4) { const c = [2, 4, 8, 16][s.ic - 1]; let t = 0; for (let i = 0; i < c; i++) t += 2 ** s.n; return us(t, 2); }
  const m = s.n * s.t, x = Math.log(m) / Math.log(3), y = Math.log(s.n) / Math.log(3); return r(3 ** (2 * x - y));
};
S["mat-9-koklu-ifade-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const p = KK[s.iq - 1]; return r((Math.sqrt(s.k * s.k * p) + Math.sqrt(s.j * s.j * p) - Math.sqrt(s.i * s.i * p)) / Math.sqrt(p)); }
  if (k === 2) { let c = 0; const b = s.a + s.w; for (let n = -100; n <= 100; n++) if (Math.sqrt(s.a) < n && n < Math.sqrt(b)) c++; return c; }
  if (k === 3) { const L = Math.sqrt(s.p + s.q + 2 * Math.sqrt(s.p * s.q)); for (let a = 0; a <= 40; a++) for (let b = 0; b < a; b++) if (Math.abs(Math.sqrt(a) + Math.sqrt(b) - L) < 1e-9) return a - b; return NaN; }
  if (k === 4) { const x = Math.sqrt(s.m) - Math.sqrt(s.n), y = Math.sqrt(s.m) + Math.sqrt(s.n); return r(x * x + y * y); }
  const a = s.p * Math.sqrt(KK[s.iq - 1]), b = s.r * Math.sqrt([2, 3, 5, 6, 7][s.is - 1]), c = Math.sqrt(s.t), M = Math.max(a, b, c); return r(M * M);
};
S["mat-9-aralik-kume-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const c = s.a + s.u, b = c + s.v, d = b + s.w, A = (x) => s.a <= x && x < b, B = (x) => c < x && x <= d; let n = 0; for (let x = -50; x <= 80; x++) if ((A(x) || B(x)) && !(A(x) && B(x))) n++; return n; }
  if (k === 2) { let n = 0; const b = s.a + s.w; for (let x = -100; x <= 100; x++) if (s.a <= x * x && x * x <= b) n++; return n; }
  if (k === 3) { const b = s.a + s.g; let n = 0; for (let K = -200; K <= 200; K++) { const x = (K - s.n) / s.m; if (s.a < x && x < b) n++; } return n; }
  if (k === 4) { let n = 0; for (let i = 1; i <= s.N; i++) { const q = Math.round(Math.sqrt(i)); if (q * q !== i) n++; } return n; }
  const b = s.a + s.g1, d = s.c + s.g2; let hi = -Infinity, lo = Infinity; for (let x = s.a; x <= b + 1e-9; x += 0.25) for (let y = s.c; y <= d + 1e-9; y += 0.25) { hi = Math.max(hi, x - y); lo = Math.min(lo, x - y); } return r(hi - lo);
};
module.exports = S;
