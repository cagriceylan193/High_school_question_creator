// Bağımsız çözücüler: questions/matematik-9-cebir-denklem.js. Denklemler ve eşitsizlikler tam sayılar
// (gerektiğinde ince adımlar) taranarak çözülür; kalıptaki formüller kullanılmaz.
const S = {};
const ara = (p, a = -1000, b = 1000) => { for (let x = a; x <= b; x++) if (p(x)) return x; return NaN; };
const ince = (p, a, b, h = 0.001) => { for (let i = 0; a + i * h <= b; i++) { const x = a + i * h; if (p(x)) return Math.round(x * 1000) / 1000; } return NaN; };
S["mat-9-denge-denklem-kolay"] = (s) => {
  if (s.kurgu === 1) { const sag = s.c + (s.a - s.b) * s.x; return ara((x) => s.a * x + s.c === s.b * x + sag, 0); }
  if (s.kurgu === 2) { const R = s.m * (s.x - s.a); return ara((x) => s.m * (x - s.a) === R); }
  if (s.kurgu === 3) return ince((x) => Math.abs(x / s.d + s.a - (s.q + s.a)) < 1e-9, 0, 200, 0.5);
  if (s.kurgu === 4) { const R = (s.a - s.c) * s.x - s.b; return ara((x) => s.a * x - s.b === s.c * x + R); }
  return ara((x) => s.p * x + s.q === s.p * s.x + s.q, 0);
};
S["mat-9-esitsizlik-model-kolay"] = (s) => {
  if (s.kurgu === 1) { let k = 0; while (s.a + (k + 1) * s.b <= s.W) k++; return k; }
  if (s.kurgu === 2) { let k = 0; while ((k + 1) * s.p <= s.B) k++; return k; }
  if (s.kurgu === 3) return ara((x) => -s.k * x < -s.k * s.m);
  if (s.kurgu === 4) { let c = 0; for (let T = 0; T <= 60; T++) if (s.lo <= T && T <= s.lo + s.d) c++; return c; }
  return ara((g) => s.s0 + s.r * g >= s.H, 0);
};
S["mat-9-denklem-kurma-orta"] = (s) => {
  if (s.kurgu === 1) return ara((x) => (s.k + 1) * x + s.t - (x + s.t) === s.k * s.c, 1);
  if (s.kurgu === 2) { const D = (s.v1 + s.v2) * s.t; let kalan = D, t = 0; while (kalan > 0) { kalan -= s.v1 + s.v2; t++; } return kalan === 0 ? t : NaN; }
  if (s.kurgu === 3) return ara((x) => 5 * x + (s.n - x) === s.n + 4 * s.b, 0, s.n);
  if (s.kurgu === 4) { const T = s.a * s.k + s.c * (s.N - s.k); return ara((x) => s.a * x + s.c * (s.N - x) === T, 0, s.N); }
  { const T = s.n * s.a + s.m * s.b; let para = 0; for (let sayfa = 1; sayfa <= 1000; sayfa++) { para += sayfa <= s.n ? s.a : s.b; if (para === T) return sayfa; } return NaN; }
};
S["mat-9-denklem-parametre-zor"] = (s) => {
  if (s.kurgu === 1) { // çözümsüz: x'in katsayısı sıfırlanıp sabitler farklı kalmalı
    for (let a = -20; a <= 20; a++) { const k = (a - 1) - (s.c - 1), sabit = s.e - s.d; if (k === 0 && sabit !== 0) return a; } return NaN; }
  if (s.kurgu === 2) { for (let a = -50; a <= 50; a++) for (let b = -200; b <= 200; b++) if ([0, 1, 2].every((x) => s.p * (x + s.q) === a * x + b)) return a + b; return NaN; }
  if (s.kurgu === 3) { const r = ara((x) => 2 * x - 2 * s.r === 0); return ara((k) => s.m * r - k === -s.c); }
  if (s.kurgu === 4) { const k = new Set(); for (let x = s.lo; x <= s.lo + s.d; x++) k.add(s.a * x); return k.size; }
  { const yy = s.k * s.x - (s.k * s.x - s.z); return s.x + yy; }
};
S["mat-9-esitsizlik-karar-zor"] = (s) => {
  if (s.kurgu === 1) return ara((x) => s.B + s.q * x < s.A + s.p * x, 0);
  if (s.kurgu === 2) return ara((x) => (s.n * s.m + x) / (s.n + 1) >= s.H, 0, 100);
  if (s.kurgu === 3) { let y = 0; while (s.n * s.a + (y + 1) * s.b <= s.B) y++; return y; }
  if (s.kurgu === 4) { let v = s.V, t = 0; while (v > s.E) { v -= s.r; t++; } return t; }
  { let kalan = s.N, g = 0; while (kalan > 0) { kalan -= s.b; g++; } return g; }
};
module.exports = S;
