// Matematik · 9. sınıf kolay fonksiyon (questions/matematik-9-fonksiyon-kolay-uc.js) için bağımsız çözümler: doğrusal
// fonksiyonu iki noktadan kurar, sıfırı ve değerleri tam sayılarda tarayarak bulur; artan ve azalan olmayı f(1) ile
// f(0)'ı ya da grafiği küçük adımlarla karşılaştırarak sınar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const ikiNokta = (x1, y1, x2, y2) => { const a = (y2 - y1) / (x2 - x1); return (x) => y1 + a * (x - x1); };
const sifir = (f) => { for (let x = -200; x <= 200; x++) if (Math.abs(f(x)) < 1e-9) return x; return NaN; };
const SL = [-3, -2, -1, 1, 2, 3];
S["mat-9-dogrusal-sifir-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return sifir(ikiNokta(0, -s.a * s.r, 1, s.a * (1 - s.r)));
  if (k === 2) return sifir((x) => s.a * x - s.a * s.r1) + sifir((x) => s.c * x - s.c * s.r2);
  if (k === 3) { const f = ikiNokta(s.r - 2, -2 * s.m, s.r + 1, s.m); return sifir(f); }
  if (k === 4) { for (let t = 0; t < 1000; t++) if (-s.D + s.v * t === 0) return t; return NaN; }
  const b = -s.a * s.r; return s.a * (s.r + s.t) + b;
};
S["mat-9-dogrusal-kural-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(ikiNokta(1, s.a + s.b, 3, 3 * s.a + s.b)(5));
  if (k === 2) { const g = (x) => s.m * x + s.b, b = g(0), a = g(1) - g(0); return r(a * b); }
  if (k === 3) return r(ikiNokta(s.t1, s.a * s.t1 + s.b, s.t1 + s.g, s.a * (s.t1 + s.g) + s.b)(0));
  if (k === 4) { let v = s.b; for (let i = 0; i < s.n; i++) v += s.a; return v; }
  const T = 2 * s.b + s.a, F = s.a; for (let a = -50; a <= 50; a++) for (let b = -50; b <= 50; b++) if (2 * b + a === T && a === F) return 3 * a + b; return NaN;
};
S["mat-9-artan-azalan-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return [s.j1, s.j2, s.j3, s.j4].map((j) => SL[j - 1]).filter((a) => a * 1 + 2 > a * 0 + 2).length;
  if (k === 2) {
    const q = s.p + s.g, f = (x) => (x <= s.p ? -2 + (6 * x) / s.p : x <= q ? 4 - (6 * (x - s.p)) / (q - s.p) : -2);
    let L = 0; const h = 0.001; for (let x = 0; x < 11; x += h) if (f(x + h) < f(x) - 1e-12) L += h; return Math.round(L);
  }
  if (k === 3) { const b = s.a + s.gap; let n = 0; for (let kk = -100; kk <= 100; kk++) { const f = (x) => (kk - s.a) * x + 1, g = (x) => (b - kk) * x + 2; if (f(1) > f(0) && g(1) > g(0)) n++; } return n; }
  if (k === 4) { for (let m = -50; m <= 50; m++) { const f = (x) => (m - s.c) * x + s.d; if (f(1) === f(0)) return f(s.k) + m; } return NaN; }
  let n = 0; for (let a = -100; a <= 100; a++) { const f = (x) => a * x + s.c; if (f(1) > f(0) && f(s.t) < s.c + s.t * s.u) n++; } return n;
};
module.exports = S;
