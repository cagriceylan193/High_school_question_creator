// Matematik · 10. sınıf kolay model problemleri (questions/matematik-10-model-kolay.js) için bağımsız çözümler:
// doğrusal modeli adım adım ilerletip istenen ana kadar sayar, karesel modelde yüksekliği ince adımlarla tarayıp
// en büyüğünü bulur, rasyonel modelde eşitliği sağlayan değeri tek tek dener ya da değeri doğrudan hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
S["mat-10-dogrusal-model-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const V0 = 50 * s.i, C = V0 + s.r * s.t; let V = V0; for (let t = 0; t <= 1000; t++) { if (V >= C) return t; V += s.r; } return NaN; }
  if (k === 2) { let h = s.h0; for (let w = 0; w < s.n; w++) h += s.g; return h; }
  if (k === 3) { const F = 10 * s.i, B = F + s.p * s.gb; for (let g = 0; g <= 1000; g++) if (F + s.p * g === B) return g; return NaN; }
  if (k === 4) { let L = s.L0; for (let km = 0; km < 100 * s.j; km += 100) L -= s.c; return r(L); }
  const tab = [0, 1, 2, 3].map((t) => s.a + s.g * t), fark = tab[1] - tab[0]; let u = tab[3]; for (let t = 3; t < s.m; t++) u += fark; return u;
};
S["mat-10-karesel-model-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const vv = 10 * s.j; let en = -Infinity; for (let t = 0; t <= 20; t += 0.001) en = Math.max(en, -5 * t * t + vv * t); return Math.round(en * 100) / 100; }
  if (k === 2) { const vv = 10 * s.j; return r(-5 * s.t * s.t + vv * s.t); }
  if (k === 3) { const kenar = s.x0 + s.a; return kenar * kenar; }
  if (k === 4) { const satis = s.N - s.k * s.p; return s.p * satis; }
  const dd = s.a * s.e; return r(s.H - (dd * dd) / s.a);
};
S["mat-10-rasyonel-model-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const c = 10 * s.jc, T = s.n0 * c; for (let n = 1; n <= 10000; n++) if (Math.abs(T / n - c) < 1e-9) return n; return NaN; }
  if (k === 2) return r((s.n * s.q) / s.n);
  if (k === 3) return r((s.v * s.t) / s.v);
  if (k === 4) { const S0 = s.c * (s.V + s.xx); return r(S0 / (s.V + s.xx)); }
  const kk = [2400, 3600, 4800, 6000, 7200, 9000][s.j - 1], V = [12, 15, 20, 24, 30, 40][s.jv - 1]; return r(kk / V);
};
module.exports = S;
