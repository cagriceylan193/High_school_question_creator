// Matematik · questions/matematik-11-fonksiyon-hareket.js için bağımsız çözümler: grafik düğümlerden yeniden kurulur, dönüştürülmüş
// fonksiyon sık bir x taramasıyla değerlendirilir; alanlar küçük dilimlerle toplanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// düğümlerden kırık çizgili fonksiyon; tanım dışında NaN
const kur = (xs, ys) => (x) => { for (let i = 0; i + 1 < xs.length; i++) if (x >= xs[i] - 1e-9 && x <= xs[i + 1] + 1e-9) return ys[i] + ((ys[i + 1] - ys[i]) * (x - xs[i])) / (xs[i + 1] - xs[i]); return NaN; };
const ADIM = 0.005;
const noktalar = (a = -20, b = 30) => Array.from({ length: Math.round((b - a) / ADIM) + 1 }, (_, i) => yuv(a + i * ADIM, 4));
const tanim = (g) => noktalar().filter((x) => !Number.isNaN(g(x)));
const deger = (g) => tanim(g).map(g);
const enb = (g) => yuv(Math.max(...deger(g)), 4), enk = (g) => yuv(Math.min(...deger(g)), 4);
const yerEnb = (g) => { const M = Math.max(...deger(g)); return tanim(g).find((x) => g(x) > M - 1e-9); };
// yamuk kuralıyla alan (düğümler adıma oturur)
const alan = (g, a, b) => { const n = Math.round((b - a) / ADIM); let t = 0; for (let i = 0; i < n; i++) t += ((g(a + i * ADIM) + g(Math.min(b, a + (i + 1) * ADIM))) / 2) * ADIM; return yuv(t, 3); };
const tamlar = (g) => tanim(g).filter((x) => Math.abs(x - Math.round(x)) < 1e-9).map(Math.round);

S["mat-11-fonksiyon-hareket-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = kur([s.l, s.l + 2, s.l + s.w], [s.h0, s.h1, s.h2]); return tamlar((x) => f(x - s.a)).reduce((t, x) => t + x, 0); }
  if (s.kurgu === 2) { const f = kur([0, 2, 5, 8], [s.v0, s.v1, s.v2, s.v3]); return enb((x) => s.c - f(x)); }
  if (s.kurgu === 3) { const f = kur([-8, -s.p, 2], [s.e1, s.h, s.e2]); return yuv(yerEnb((x) => f(-x)), 3); }
  if (s.kurgu === 4) { let y = 0; const iz = [0]; for (let m = 1; m <= 9; m++) { y += m <= 3 ? s.s : m <= 5 ? 0 : s.r; iz.push(y); } return (iz[s.t] - iz[s.t - s.d]) * 100; }
  { const f = kur([0, 2, 4, 6, 8], [s.v0, s.v1, s.v2, s.v3, s.v4]), g = (x) => 2 * f(x) - s.c; return yuv(enb(g) - enk(g), 4); }
};
S["mat-11-fonksiyon-hareket-orta"] = (s) => {
  if (s.kurgu === 1) { const g = kur([s.a, s.a + 2, s.a + 4, s.a + 6], [s.g0, s.g1, s.g2, s.g3]), f = (x) => s.b - g(x + s.a); return yuv(f(2 * s.j), 4); }
  if (s.kurgu === 2) { const f = kur([0, s.p, s.L], [s.e1, s.h, s.e2]); const k = s.p / s.t, g = (x) => f(k * x); if (Math.abs(yerEnb(g) - s.t) > ADIM) return NaN; let a = s.t, b = 500; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Number.isNaN(g(m))) b = m; else a = m; } return yuv(a, 3); }
  if (s.kurgu === 3) { const f = kur([0, 2, 4, 6], [s.h0, s.h1, s.h2, s.h3]); const T = s.h0 + 2 * s.h1 + 2 * s.h2 + s.h3 + 6 * s.b; for (let b = 0.5; b <= 10; b += 0.5) if (Math.abs(alan((x) => f(x) + b, 0, 6) - T) < 1e-6) return b; return NaN; }
  if (s.kurgu === 4) { const f = kur([0, 2, 4, 6], [0, 2 * s.a, 2 * s.a + 2 * s.e, 2 * s.a + 2 * s.e - 2 * s.c]), g = (t) => 2 * f(t - s.d); return tanim(g).find((t) => g(t) * 10 >= 20 * s.val - 1e-9); }
  { const f = kur([0, 2, 4, 6, 8], [s.v0, s.v1, s.v2, s.v3, s.v4]); let c = 0; for (let x = -10; x <= 20; x++) if (f(x - s.a) > f(x) + 1e-9) c++; return c; }
};
S["mat-11-fonksiyon-hareket-zor"] = (s) => {
  if (s.kurgu === 1) { const f = kur([0, s.w, 2 * s.w], [0, s.h, 0]); const v = (x) => { const a = f(x), b = f(x - s.d); return Number.isNaN(a) || Number.isNaN(b) ? 0 : Math.min(a, b); }; return yuv(alan(v, 0, 2 * s.w + s.d), 2); }
  if (s.kurgu === 2) { const g = kur([s.a, s.a + 2, s.a + 4, s.a + 6], [2 * s.f0 - s.b, 2 * s.f1 - s.b, 2 * s.f2 - s.b, 2 * s.f3 - s.b]); return alan((x) => (g(x + s.a) + s.b) / 2, 0, 6); }
  if (s.kurgu === 3) { const f = kur([0, s.p, s.p + s.q, 2 * s.p + s.q], [0, s.h, s.h, 0]); return yuv(alan((x) => Math.max(0, f(x) - (2 * s.m - f(x))), 0, 2 * s.p + s.q), 2); }
  if (s.kurgu === 4) { const f = kur([0, 4, 8], [14, 14 + 4 * s.r, 14 + 4 * s.r - 4 * s.s]); const h = (t) => f(t) - f(t - s.d) - s.c; let a = s.d, b = 8; if (!(h(a) > 0 && h(b) < 0)) return NaN; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (h(m) > 0) a = m; else b = m; } return yuv(a, 2); }
  { const f = kur([0, 2, 4, 6, 8], [s.v0, s.v1, s.v2, s.v3, s.v4]); return enb((x) => 2 * f(x) - f(2 * x)); }
};
const dugum = (s) => [
  () => ({ f: kur([0, 2, 4, 6], [s.v0, s.v1, s.v2, s.v3]) }),
  () => ({ f: kur([0, 2, 5, 8], [2, 2 + 2 * s.a, 2 + 2 * s.a, 4 + 2 * s.a - 2 * s.e]) }),
  () => ({ f: kur([0, 2, s.L], [s.v0, s.v1, s.v2]) }),
  () => ({ f: kur([-s.l, 0, s.l, s.r], [s.v0, s.v1, s.v2, s.v3]) }),
  () => ({ f: kur([0, s.p, 8], [s.u0, s.top, s.w0]) }),
][s.kurgu - 1]().f;
S["yazili-mat-11-fonksiyon-hareket"] = { parts: {
  0: (s) => { const f = dugum(s); return yuv([() => s.b - f(2 * s.j), () => 100 * (f(s.d + 1 - s.d) + s.c), () => Math.max(...tanim((x) => f(x / 2))), () => f(-(-s.r)), () => yerEnb((x) => 2 * f(x + s.a) - s.c)][s.kurgu - 1](), 4); },
  1: (s) => { const f = dugum(s); return yuv([() => enk((x) => s.b - f(x)), () => 100 * enb((t) => f(t - s.d) + s.c), () => f(4 / 2), () => tamlar((x) => f(x) + f(-x)).length, () => enb((x) => 2 * f(x + s.a) - s.c)][s.kurgu - 1](), 4); },
  2: (s) => { const f = dugum(s); return yuv([() => alan((x) => s.b - f(x) - f(x), 0, 6), () => 100 * (f(s.d + 3) + f(s.d + 3 - s.d) + s.c), () => alan((x) => f(x / 2), 0, 2 * s.L), () => f(s.l) + f(-s.l), () => { const g = (x) => 2 * f(x + s.a) - s.c; return enb(g) - enk(g); }][s.kurgu - 1](), 3); },
} };
module.exports = S;
