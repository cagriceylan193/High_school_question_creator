// Matematik · questions/matematik-11-fonksiyon-karar.js için bağımsız çözümler: sayma, tarama ve adım adım benzetme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ilk = (kosul, bas = 0) => { let x = bas; while (!kosul(x)) x++; return x; };
const kac = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
S["mat-11-fonksiyon-karar-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.a * x + s.b; return yuv(f(s.m) / s.m - f(s.n) / s.n); }
  if (s.kurgu === 2) { const buyut = (x) => s.k * x, kenar = (x) => x + s.c + s.c, alan = (x) => x * x; return alan(buyut(kenar(s.x))) - alan(kenar(buyut(s.x))); }
  if (s.kurgu === 3) { let n = 0, m = s.w + s.q; while (m + s.p <= s.L) { m += s.p; n++; } return n; }
  if (s.kurgu === 4) { const ela = 1 / (s.p / 60); return yuv(Math.max(ela, s.w) - Math.min(ela, s.w)); }
  { const tutar = (hacim, fiyat) => { let dolu = 0, t = 0; while (dolu < s.N) { dolu += hacim; t += fiyat; } return t; }; return Math.abs(tutar(s.s, s.A) - tutar(s.b, s.B)); }
};
const GV = [[72, 6, 6], [90, 2, 12], [100, 1, 15], [60, 5, 5], [120, 10, 10], [48, 4, 4]]; // gösterge, sabit, km adımı
S["mat-11-fonksiyon-karar-orta"] = (s) => {
  if (s.kurgu === 1) return ilk((x) => ((s.c + s.d) * x - (s.c * x + s.F)) / x >= s.T, 1);
  if (s.kurgu === 2) return kac(1, 2000, (A) => ilk((n) => n * s.k >= 3 * A) === s.n);
  if (s.kurgu === 3) { const A = (x) => (s.c + s.e) * x + s.b; let d = 0; const uygun = (dd) => { for (let x = s.N; x <= s.N + 300; x++) if (s.c * x + dd > A(x)) return false; return true; }; while (uygun(d + 1)) d++; return d; }
  if (s.kurgu === 4) { const [G, c, adim] = GV[s.i - 1], D = s.t * adim; let v = 0; while (Math.abs(1.1 * v + c - G) > 1e-6) v += 0.5; return yuv((D / v) * 60 - (D / G) * 60); }
  { const [p, q] = [[2, 3], [3, 4], [3, 5], [4, 5], [5, 8], [7, 10]][s.i - 1]; return ilk((x) => (s.w + x) * q >= p * (s.g + x)); }
};
S["mat-11-fonksiyon-karar-zor"] = (s) => {
  if (s.kurgu === 1) return kac(0, 2000, (n) => { const A = (s.a + s.h + s.d) * n, B = (s.a + s.h) * n + s.b, C = s.a * n + s.b + s.e; return B < A && B < C; });
  if (s.kurgu === 2) { const ode = (x) => (x < s.A ? x + s.k : x >= s.A + s.g ? x - s.d : x); const ust = s.A + s.g + 400; let en = Infinity, n = 0; for (let x = ust; x >= 1; x--) { if (ode(x) > en) n++; en = Math.min(en, ode(x)); } return n; }
  if (s.kurgu === 3) { const H = s.V0 + s.a * s.p, cik = s.a + (s.a * s.q) / s.r, dt = 0.001; let V = s.V0, t = 0, yanik = 0; const T1 = s.p + s.q; while (t < T1 + s.r + 5) { const yeni = V + dt * (t + dt / 2 < T1 ? s.a : s.a - cik); if ((V + yeni) / 2 >= H) yanik += dt; V = yeni; t += dt; } return Math.round(yanik); }
  if (s.kurgu === 4) { const fat = (u) => { let t = s.s; for (let i = 1; i <= u; i++) t += i <= s.K ? s.p : s.p + s.e; return t; }; return fat(s.u + s.w) - fat(s.u) - fat(s.w); }
  { let en = -Infinity; for (let n = 0; n <= 200; n++) if (s.a * n <= s.M && s.s + s.t * n <= s.H) en = Math.max(en, n * (s.c + s.d) - n * s.c - s.F); return en; }
};
const puan = (x, s) => Math.floor(x / s.a);
const cek = (x, s) => s.V * Math.floor(puan(x, s) / s.b);
S["yazili-mat-11-fonksiyon-karar"] = { parts: {
  0: (s) => yuv([() => (s.j * s.c * s.v * s.k) / s.v, () => s.p * s.j * s.h, () => { let t = 0, w = s.h * s.A; while (w > 1e-9) { w -= s.q; t++; } return t; }, () => cek(s.a * (s.b * s.k + s.r), s), () => s.k * (s.T0 - s.t) + s.m * (10 * s.d - s.d0)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => s.c + (s.j * s.c * s.v * s.k) / s.k / s.v, () => ((s.j * s.h) / s.r) * s.r * (s.p + s.g) - s.g * s.h, () => (s.q * s.T) / s.h, () => ilk((x) => cek(x, s) >= s.m * s.V), () => { const puanE = s.k * (s.T0 - s.t) + s.m * (10 * s.d - s.d0); return ilk((x) => s.k * (s.T0 - s.t) + s.m * (x - s.d0) >= puanE + s.m * s.w * s.n); }][s.kurgu - 1](), 2),
  2: (s) => yuv([() => ilk((x) => x / s.v >= s.c + x / (s.k * s.v) - 1e-9), () => ilk((x) => (x / s.r) * s.r * (s.p + s.g) - s.g * s.h >= s.p * x), () => { let A = 0; while (s.h * (A + 1) <= Math.min(s.D, s.q * s.T)) A++; return A; }, () => { let x = s.a * s.b * s.m; while (cek(x + 1, s) === s.m * s.V) x++; return x; }, () => Math.abs(s.k * 1 - s.m * s.u)][s.kurgu - 1](), 4),
} };
module.exports = S;
