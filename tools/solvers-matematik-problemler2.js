// Matematik · Problemler 2 (questions/matematik-problemler2.js) için bağımsız çözümler: deneyerek ve adım adım.
"use strict";
const eq = (x, y) => Math.abs(x - y) < 1e-9;
function kesirDene(f, hedef, ust = 400) {
  for (let q = 1; q <= 60; q++) for (let p = 1; p <= ust * q; p++) if (eq(f(p / q), hedef)) return p / q;
  return NaN;
}
const S = {};
S["mat-tyt-kar-zarar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.C + (s.C / 100) * s.p;
  if (k === 2) { for (let c = 1; c < 1e5; c++) if (eq(c - (c / 100) * s.p, s.S)) return c; return NaN; }
  if (k === 3) { for (let y = 1; y <= 500; y++) if (eq(s.C + (s.C / 100) * y, s.S)) return y; return NaN; }
  if (k === 4) return (s.A / 100) * s.p - (s.B / 100) * s.q;
  return s.s - s.P / s.n;
};
S["mat-tyt-isci-havuz"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesirDene((g) => s.t / s.a + g / s.b, 1);
  if (k === 2) return kesirDene((g) => s.n * s.d + (s.n + s.m) * g, s.n * s.g);
  if (k === 3) return kesirDene((h) => h / s.a + h / s.b + h / s.c, 1);
  if (k === 4) return kesirDene((c) => s.T0 / s.a + s.T0 / c, 1);
  return kesirDene((g1) => g1 / s.g, 0.5) + kesirDene((g2) => (g2 * s.f) / s.g, 0.5);
};
// Saat ve takvim: dakika dakika, gün gün ilerletir; değer gün içindeki dakika ya da 1–7 gün numarası
S["mat-tyt-saat-takvim"] = {
  ifade: (s) => () => {
    const k = s.kurgu || 1;
    const ilerle = (h, m, dk) => { for (let i = 0; i < dk; i++) { m++; if (m === 60) { m = 0; h = (h + 1) % 24; } } return h * 60 + m; };
    if (k === 1 || k === 2) return ilerle(s.h, s.m, s.dh * 60 + s.dm);
    if (k === 3) { let g = s.g; for (let d = 1; d < s.d; d++) g = g === 7 ? 1 : g + 1; return g; }
    if (k === 4) { let t = 0; for (let i = 0; i < s.n; i++) t += s.k; return t; }
    return ilerle(s.h, s.m, 1440 - (s.dh * 60 + s.dm));
  },
};
module.exports = S;
