// Matematik · 9. sınıf hareket/oran/plan kalıpları (questions/matematik-9-problem-zor2.js) için bağımsız çözümler:
// hareketler zaman adımlarıyla, denklemler değer tarayarak, eşikler tek tek sayılarak bulunur.
"use strict";
const S = {};
const ara = (f, lo = 0, hi = 5000, adim = 1) => { for (let i = 0; lo + i * adim <= hi; i++) { const v = lo + i * adim; if (f(v)) return v; } return NaN; };
const yakin = (a, b) => Math.abs(a - b) < 1e-7;
// f işaret değiştirene dek ikiye bölme (f artan)
const kok = (f, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) < 0) lo = m; else hi = m; } return lo; };

S["mat-9-hareket-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 2) { const d = kok((d) => d / s.v1 + d / s.v2 - s.tt, 0, 5000); return Math.round(2 * d); }
  if (k === 3) { const c = kok((c) => (s.D / s.t2 + 2 * c) - s.D / s.t1, 0, 200); return Math.round((s.D / c) * 1000) / 1000; }
  if (k === 4) {
    // B, A'yı yakalar; sonra ikisi de kente varıncaya dek sürüş
    const tA = s.R / s.v1, tB = s.t0 + s.R / s.v2;
    return Math.round((tA - tB) * 60);
  }
  if (k === 5) { const v = s.P / (s.t2 - s.t1); return Math.round(v * s.t1); }
  const v1 = s.u1 / 3.6, v2 = s.u2 / 3.6, boy = (v1 + v2) * s.t1;
  return Math.round(kok((t) => (v1 - v2) * t - boy, 0, 100000));
};

S["mat-9-oran-karisim-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 2) {
    const pay = (a) => { const T = a + s.b + s.c; return (s.K / T) * s.b; };
    return Math.round(pay(s.a) - pay(s.a + s.e));
  }
  if (k === 3) { const C = kok((C) => C * (1 + s.a / 100) * (1 - s.b / 100) - C - s.g, 0, 100000); return Math.round(C + s.g); }
  if (k === 4) { const y = ara((y) => yakin((y * (100 - s.w)) / 100, (s.N * (100 - s.dd)) / 100), 0, 1000); return y - s.N; }
  if (k === 5) { const boya = s.g * s.k * s.k; return ara((n) => n * s.c * 1000 >= boya, 0, 1000); }
  const a = ara((a) => yakin(s.p * a + s.q * (s.M - a), s.r * s.M), 0, s.M);
  return Math.abs(a - (s.M - a));
};

// --- açık uçlu ---
const araba = (s) => [() => s.F + s.el * 100000, () => { let t = -s.F; for (let y = 0; y < 5; y++) t += (s.b - s.el) * s.Y * 1000; return Math.round(t); }, () => ara((x) => s.F + s.el * x <= s.b * x + 1e-6, 0, 400000)];
const ab = (s) => [() => { let t = s.S; for (let i = 0; i < s.k; i++) t += s.a; return t; }, () => { let t = 0; for (let i = 0; i < s.k; i++) t += s.b; return t; }, () => ara((x) => s.S + s.a * x < s.b * x, 0, 1000)];
const depo = (s) => [() => { let a = s.A0; for (let i = 0; i < s.tt; i++) a -= s.r; return a; }, () => { let b = s.B0; for (let i = 0; i < s.tt; i++) b += s.s; return b; }, () => ara((t) => s.A0 - s.r * t === s.B0 + s.s * t, 0, 1000)];
const kargo = (s) => [() => s.F1 + s.p1 * s.m, () => s.F2 + s.p2 * s.m, () => { let en = 0; for (let x = 1; x <= 1000; x++) if (s.F2 + s.p2 * x < s.F1 + s.p1 * x) en = x; return en; }];
const mak = (s) => [() => s.p * s.t, () => s.q * (s.t - s.h), () => ara((x) => s.q * Math.max(0, x - s.h) > s.p * x, 1, 1000)];
S["yazili-mat-9-plan-karsilastirma"] = { parts: Object.fromEntries([0, 1, 2].map((k) => [k, (s) => [araba, ab, depo, kargo, mak][(s.kurgu || 1) - 1](s)[k]()])) };
module.exports = S;
