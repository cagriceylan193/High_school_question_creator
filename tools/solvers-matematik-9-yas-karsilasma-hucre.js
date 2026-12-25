// Matematik · yaş problemleri, karşılaşma, hücre bölünmesi (questions/matematik-9-yas-karsilasma-hucre.js) için bağımsız
// çözümler: yaşları deneyerek ya da yıl yıl ilerleterek; bisikletlileri küçük zaman adımlarıyla yürütüp konumlarını
// karşılaştırarak; hücreleri saat saat bölerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-yas-cubuk"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { for (let c = 1; c < 200; c++) if (c + s.k * c === s.S) return c; return NaN; }
  if (kk === 2) { let an = s.k * s.c, kz = s.c; for (let n = 0; n < 200; n++) { if (an === 2 * kz) return n; an++; kz++; } return NaN; }
  if (kk === 3) { for (let y = 1; y < 200; y++) if (y + (y + s.dd) === s.S) return y + s.dd; return NaN; }
  if (kk === 4) { for (let o = 1; o < 200; o++) { const b = s.S - o, os = o - s.n, bs = b - s.n; if (os > 0 && bs === s.k * os) return o; } return NaN; }
  for (let a = 0; a < 200; a += 2) if (a + a + 2 + a + 4 === s.S) return a + 4; return NaN;
};
// dakikalık adımlarla
const yuru = (p1, p2, h1, h2, kosul) => { for (let dk = 0; dk <= 60 * 60; dk++) { const t = dk / 60; if (kosul(p1(t), p2(t), t)) return t; } return NaN; };
S["mat-9-karsilasma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 2) { const t = yuru((t) => s.v1 * t, (t) => s.D - s.v2 * t, 0, 0, (a, b) => a >= b - 1e-9); return kk === 1 ? yuv(t) : yuv(s.v1 * t); }
  if (kk === 3) return yuv(yuru((t) => s.v1 * t, (t) => s.D0 + s.v2 * t, 0, 0, (a, b) => a >= b - 1e-9));
  if (kk === 4) return yuv(yuru((t) => s.v1 * t, (t) => s.D - s.v2 * Math.max(0, t - s.h), 0, 0, (a, b) => a >= b - 1e-9));
  return yuv(Math.abs(s.v1 * s.T - (s.D - s.v2 * s.T)));
};
S["mat-9-us-hucre"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let c = s.a; for (let i = 0; i < s.n; i++) c *= 2; return c; }
  if (kk === 2) { let c = s.a; for (let i = 0; i < 100; i++) { if (c === s.N) return i; c *= 2; } return NaN; }
  if (kk === 3) { let c = s.a; for (let i = 0; i < s.n; i++) c *= 3; return c; }
  if (kk === 4) { let top = 0; for (let i = 0; i < 2 ** s.k; i++) top += 2 ** s.n; let e = 0; while (top > 1) { top /= 2; e++; } return e; }
  let c = s.N; for (let i = 0; i < s.h; i++) c /= 2; return c;
};
module.exports = S;
