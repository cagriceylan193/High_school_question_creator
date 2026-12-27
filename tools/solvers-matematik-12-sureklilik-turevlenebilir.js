// Matematik · 12. sınıf süreklilik, türevlenebilirlik, ortalama ve anlık değişim oranı
// (questions/matematik-12-sureklilik-turevlenebilir.js) için bağımsız çözümler: parçaları sayısal fonksiyon olarak kurup
// sağdan ve soldan limitleri çok küçük adımla, sağdan ve soldan türevleri fark oranlarıyla hesaplayarak; köşe ve sıçrama
// noktalarını ince bir ızgarada tarayarak; kesen eğimini uç değerlerden bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const E = 1e-7;
const lim = (g, x, yon) => g(x + yon * E);
const turevSol = (g, x) => (g(x) - g(x - 1e-6)) / 1e-6;
const turevSag = (g, x) => (g(x + 1e-6) - g(x)) / 1e-6;
const kose = (g, a, b) => { const k = []; for (let x = a; x <= b + 1e-9; x += 0.5) if (Math.abs(turevSol(g, x) - turevSag(g, x)) > 1e-2) k.push(Math.round(x * 2) / 2); return k; };
S["mat-12-sureklilik-param"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const sag = lim((x) => x * x + s.c, s.p, 1); return Math.round(sag - s.a * s.p); }
  if (kk === 2) { const n = s.F - s.m * s.d0; const f = (x) => (x <= s.d0 ? s.F : s.m * x + n); if (Math.abs(lim(f, s.d0, 1) - f(s.d0)) > 1e-4) return NaN; return f(s.d); }
  if (kk === 3) { const f = (x) => (x * x + s.b * x - s.c) / (x - s.r); return Math.round((f(s.r + 1e-6) + f(s.r - 1e-6)) / 2 * 1e4) / 1e4; }
  if (kk === 4) { const n = Math.round(s.p * s.p - lim((x) => x, s.p, -1)), k = Math.round(s.q * s.q - s.m * lim((x) => x, s.q, 1)); return n + k; }
  const f = (t) => s.a + s.b * Math.max(0, Math.ceil(t - 1e-12) - 1);
  let say = 0, onceki = f(0.005);
  for (let i = 1; i < s.T * 200; i++) { const v = f(0.005 + i / 200); if (v !== onceki) say++; onceki = v; }
  return say;
};
S["mat-12-turevlenebilirlik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const sol = (x) => x * x + s.c, a = Math.round(turevSol(sol, s.p)), b = Math.round(sol(s.p) - a * s.p); return a + b; }
  if (kk === 2) { const f = (x) => Math.abs((x - s.a) * (x - s.b)) + Math.abs(x - s.c); return kose(f, -5, 40).length; }
  if (kk === 3) {
    // üç noktadan iki doğruyu kur
    const A = [s.p - 2, s.y0 - 2 * s.m1], B = [s.p, s.y0], C = [s.p + 2, s.y0 + 2 * s.m2];
    const f = (x) => (x <= s.p ? A[1] + ((B[1] - A[1]) / (B[0] - A[0])) * (x - A[0]) : B[1] + ((C[1] - B[1]) / (C[0] - B[0])) * (x - B[0]));
    return Math.round(turevSol(f, s.p) - turevSag(f, s.p));
  }
  if (kk === 4) { const f = (x) => Math.abs(x * x - (s.r1 + s.r2) * x + s.r1 * s.r2); return kose(f, -5, 30).reduce((t, x) => t + x, 0); }
  const f = (x) => x * Math.abs(x - s.a);
  return Math.round(turevSag(f, s.a) - turevSol(f, s.a));
};
S["mat-12-ortalama-anlik"] = (s) => {
  const kk = s.kurgu || 1;
  const kesen = (f, a, b) => (f(b) - f(a)) / (b - a);
  if (kk === 1) return yuv(kesen((x) => x * x + s.b * x, s.a, s.a + s.h));
  if (kk === 2) {
    const f = (x) => x * x, m = kesen(f, s.a, s.a + 2 * s.e); let en = NaN, fark = Infinity;
    for (let i = 0; i <= 2 * s.e * 100; i++) { const c = s.a + i / 100, d = Math.abs((f(c + 1e-6) - f(c - 1e-6)) / 2e-6 - m); if (d < fark) { fark = d; en = c; } }
    return yuv(en);
  }
  if (kk === 3) { const st = (t) => t * t + s.v0 * t, t2 = s.t1 + s.dt; return Math.round((st(t2 + 1e-6) - st(t2 - 1e-6)) / 2e-6 - kesen(st, s.t1, t2)); }
  if (kk === 4) return yuv(kesen((x) => x * x * x, s.a, s.b));
  const tab = { 1: s.f1, 4: s.f4 };
  return yuv((tab[4] - tab[1]) / 3);
};
module.exports = S;
