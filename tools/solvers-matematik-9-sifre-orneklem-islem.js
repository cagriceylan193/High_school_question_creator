// Matematik · 9. sınıf kaydırmalı şifreleme, örneklemden tahmin ve tanımlanmış işlemler
// (questions/matematik-9-sifre-orneklem-islem.js) için bağımsız çözümler: şifrelemeyi numaraları birer birer ilerletip
// sayarak, tahminleri orantıyı kurup çözerek, işlem sorularını tanımı uygulayıp aday değerleri tarayarak bulur.
"use strict";
const S = {};
const ilerle = (p, k, N) => { let v = p; for (let i = 0; i < k; i++) v = v === N ? 1 : v + 1; return v; };
S["mat-9-kaydirma-sifre"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ilerle(s.p, s.k, s.N);
  if (kk === 2) { for (let p = 1; p <= s.N; p++) if (ilerle(p, s.k, s.N) === s.c) return p; return NaN; }
  if (kk === 3) { for (let k = 1; k <= s.N; k++) if (ilerle(s.p, k, s.N) === s.c) return k; return NaN; }
  if (kk === 4) return ilerle(ilerle(s.p, s.k1, s.N), s.k2, s.N);
  let v = 1, n = 0; do { v = ilerle(v, s.k, s.N); n++; } while (v !== 1); return n;
};
S["mat-9-orneklem-tahmin"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return (s.M * s.n) / s.m;
  if (kk === 2) return (s.s / s.n) * s.T;
  if (kk === 3) return Math.round((s.d / s.n) * s.P * 1e6) / 1e6;
  if (kk === 4) return Math.round((s.n / s.N) * 100 * 1e6) / 1e6;
  const veri = [s.a - s.u, s.a + s.u, s.a - s.w, s.a + s.w]; return (veri.reduce((t, v) => t + v, 0) / veri.length) * s.H;
};
S["mat-9-islem-ozellik"] = (s) => {
  const kk = s.kurgu || 1;
  const op = (a, b) => a + b - s.k;
  if (kk === 1) { for (let e = -50; e <= 50; e++) if ([-3, 0, 2, 7].every((a) => op(a, e) === a)) return e; return NaN; }
  if (kk === 2) { const e = s.k; for (let x = -100; x <= 100; x++) if (op(s.a, x) === e) return x; return NaN; }
  if (kk === 3) { const o = (a, b) => s.m * a + s.n * b; return o(o(s.p, s.q), s.r); }
  if (kk === 4) { for (let t = -20; t <= 20; t++) { const o = (a, b) => t * a + s.d * b + s.e; if ([[1, 2], [3, -1], [5, 4]].every(([a, b]) => o(a, b) === o(b, a))) return t; } return NaN; }
  const o = (a, b) => (a * b) % s.n; return o(o(s.p, s.q), s.r);
};
module.exports = S;
