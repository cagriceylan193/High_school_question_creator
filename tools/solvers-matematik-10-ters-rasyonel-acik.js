// Matematik · ters fonksiyon, rasyonel denklem ve parabol modeli (questions/matematik-10-ters-rasyonel-acik.js) için
// bağımsız çözümler: artan fonksiyonların tersi ikiye bölerek, denklemler adım adım tarayarak, en büyük değerler
// üçe bölerek bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// lo ile hi arasında işaret değiştiren f'nin kökü
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const tepe = (f, lo, hi) => { for (let i = 0; i < 300; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (f(a) > f(b)) hi = b; else lo = a; } return (lo + hi) / 2; };

S["mat-10-ters-fonksiyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (C) => s.p + ((s.q - s.p) * C) / 100; return yuv(kok((C) => f(C) - s.r, -1000, 1000)); }
  if (k === 2) {
    const nok = [[0, s.y0], [2, s.y0 + 2 * s.s1], [4, s.y0 + 2 * s.s1 + 2 * s.s2], [6, s.y0 + 2 * s.s1 + 2 * s.s2 + 2 * s.s3]];
    const f = (x) => { let i = 0; while (i < 2 && x > nok[i + 1][0]) i++; const [[a, u], [b, w]] = [nok[i], nok[i + 1]]; return u + ((w - u) * (x - a)) / (b - a); };
    const ters = (y) => (Math.abs(f(0) - y) < 1e-9 ? 0 : kok((x) => f(x) - y - 1e-12, 0, 6));
    return yuv(Math.round((ters(s.a) + ters(s.b)) * 1e4) / 1e4);
  }
  if (k === 3) return yuv(kok((x) => (s.a * x - s.b) ** 2 - s.y, s.b / s.a, 1000));
  if (k === 4) {
    // f⁻¹(y) = (m·y + n)/(y − a): iki noktadan m ve n'yi bul
    const f = (x) => (s.a * x + s.b) / (x - s.c), x1 = s.c + 1, x2 = s.c + 2, y1 = f(x1), y2 = f(x2);
    const m = (x1 * (y1 - s.a) - x2 * (y2 - s.a)) / (y1 - y2), n = x1 * (y1 - s.a) - m * y1;
    return yuv(m + n);
  }
  return yuv(kok((t) => s.H - 5 * t * t - s.h0, 0, 100));
};
S["mat-10-rasyonel-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(kok((x) => 1 / x + 1 / (x + s.k) - 1 / s.T, 1e-6, 10000));
  if (k === 2) return yuv(kok((c) => s.D / (s.v + c) + s.D / (s.v - c) - s.t, 0, s.v - 1e-6));
  if (k === 3) return yuv(kok((x) => (s.m * s.p) / (s.m + x) - s.q, 0, 1e6));
  if (k === 4) return yuv(kok((v) => 2 / (1 / v + 1 / (v + s.k)) - s.V, 1e-6, 10000));
  return yuv(kok((n) => s.C / n - s.C / (n + s.mm) - s.dd, 1e-6, 100000));
};
const Y = [
  (s) => (x) => s.y0 + s.b * x - (x * x) / s.c,
  (s) => (x) => s.s * x - (x * x) / s.p,
];
S["yazili-mat-10-atis-parabol"] = { parts: {
  0: (s) => {
    if (s.kurgu === 2) return yuv(kok(Y[1](s), 1e-3, 1000));
    if (s.kurgu === 3) return yuv(kok((k) => s.H - k * s.w * s.w, 0, 100));
    if (s.kurgu === 4) return yuv(kok((t) => -5 * t * t + s.v * t - s.d, 0, s.v / 10));
    if (s.kurgu === 5) return (s.p0 + s.a) * Array.from({ length: s.a }).reduce((n) => n - s.k, s.n0);
    const f = Y[0](s); return yuv(f(tepe(f, 0, 100)));
  },
  1: (s) => {
    if (s.kurgu === 2) { const f = Y[1](s); return yuv(f(tepe(f, 0, 100))); }
    if (s.kurgu === 3) { const k = s.H / (s.w * s.w); return yuv(s.H - k * s.u * s.u); }
    if (s.kurgu === 4) { const h = (t) => -5 * t * t + s.v * t - s.d, m = tepe(h, 0, 10); return yuv(kok(h, m, 100) - kok(h, 0, m)); }
    if (s.kurgu === 5) { let en = 0, x0 = 0; for (let x = 0; x * s.k <= s.n0; x++) { const r = (s.p0 + x) * (s.n0 - s.k * x); if (r > en) { en = r; x0 = x; } } return x0; }
    return yuv(Y[0](s)(s.L));
  },
  2: (s) => {
    if (s.kurgu === 2) { const f = Y[1](s); return yuv(kok((x) => f(x) - s.Hh, 0, tepe(f, 0, 100))); }
    if (s.kurgu === 3) { const k = s.H / (s.w * s.w); return yuv(2 * kok((x) => s.H - k * x * x - s.bb, 0, s.w)); }
    if (s.kurgu === 4) { const h = (t) => -5 * t * t + s.v * t - s.d; return yuv(h(tepe(h, 0, 10))); }
    if (s.kurgu === 5) { let en = 0; for (let x = 0; x * s.k <= s.n0; x++) en = Math.max(en, (s.p0 + x) * (s.n0 - s.k * x)); return en; }
    const f = Y[0](s); return yuv(kok((x) => f(x) - s.y0, tepe(f, 0, 100), 1000));
  },
} };
module.exports = S;
