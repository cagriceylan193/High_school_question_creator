// Matematik · 11. sınıf ters fonksiyon, iç kare ve trigonometrik çözüm sayısı
// (questions/matematik-11-tersustel-ickare-trigsayi.js) için bağımsız çözümler: ters değeri f'yi ince adımlarla
// tarayıp hedef değeri bularak, alanları köşe koordinatlarından ayakkabı bağı formülüyle, çözüm sayısını aralığı
// 0,01 derecelik adımlarla tarayıp eşitliğe değen noktaları sayarak bulur.
"use strict";
const S = {};
const RD = Math.PI / 180, yuv = (v) => Math.round(v * 1e6) / 1e6, yuv3 = (v) => Math.round(v * 1e3) / 1e3;
const tersi = (f, hedef, a, b) => { let lo = a, hi = b; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return yuv3((lo + hi) / 2); };
S["mat-11-ters-ustel"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return tersi((x) => 2 ** (x - s.a) + s.b, s.b + 2 ** s.k, -50, 50);
  if (kk === 2) return tersi((x) => Math.log(x + s.a) / Math.log(3) - s.b, s.k, -s.a + 1e-9, 1000);
  if (kk === 3) { const t = [2, 3][s.j - 1]; return tersi((x) => s.c * t ** x, s.c * t ** s.n, -20, 20); }
  if (kk === 4) { const f = (x) => 2 ** x + s.c; return yuv(f(s.p)); }
  return tersi((t) => 1000 * 2 ** (t / s.m), 1000 * 2 ** s.k, 0, 500);
};
const alan = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [x2, y2] = P[(i + 1) % P.length]; return t + x * y2 - x2 * y; }, 0)) / 2;
S["mat-11-ic-kare"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 2) { const a = s.a, b = s.b, n = a + b, Q = [[a, 0], [n, a], [n - a, n], [0, n - a]]; return kk === 1 ? yuv(alan(Q)) : yuv(n * n - alan(Q)); }
  const orta = (D) => D.map((p, i) => [(p[0] + D[(i + 1) % 4][0]) / 2, (p[1] + D[(i + 1) % 4][1]) / 2]);
  if (kk === 3) return yuv(alan(orta([[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]])));
  if (kk === 4) { const D = [[-0.3 * s.p, 0], [0, -0.45 * s.q], [0.7 * s.p, 0], [0, 0.55 * s.q]]; return yuv(alan(orta(D))); }
  const n = 2 * s.a; return yuv(alan(orta([[0, 0], [n, 0], [n, n], [0, n]])));
};
const say = (g, a, b, c, uc) => { let n = 0; const h = 0.01; for (let x = a; x <= b + 1e-9; x += h) { const x2 = Math.round(x / h) * h; if (Math.abs(g(x2) - c) < 1e-9) n++; else if (x2 + h <= b + 1e-9 && (g(x2) - c) * (g(x2 + h) - c) < 0) n++; } return uc ? n : n; };
S["mat-11-trig-cozum-sayisi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return say((x) => Math.round(Math.sin(x * RD) * 1e9) / 1e9, 0, 360 * s.k, 0.5);
  if (kk === 2) return say((x) => Math.round(Math.cos(x * RD) * 1e9) / 1e9, 0, 90 + 180 * s.m, 0);
  if (kk === 3) { const b = 5 * s.i, c = Math.sin(b * RD); let en = -1; for (let x = 0; x < 360; x += 0.01) { const xr = Math.round(x * 100) / 100; if (Math.abs(Math.sin(xr * RD) - c) < 1e-9) en = Math.max(en, xr); } return yuv3(en); }
  if (kk === 4) return say((t) => Math.round((s.c + s.r * Math.sin(30 * t * RD)) * 1e9) / 1e9, 0.01, 12 * s.m, s.c + s.r / 2);
  return say((x) => Math.round(Math.sin(s.k * x * RD) * 1e9) / 1e9, 0, 359.99, 0.5);
};
module.exports = S;
