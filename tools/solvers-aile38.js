// questions/fizik-momentum-aile38.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR A ===== (momentum + elektrostatik, aile38)
// -- momentum (questions/fizik-momentum-aile38.js): SI'ye çevirip sayısal alan / genel korunum denklemiyle çözer --
const A38 = {
  // F–t çokgeninin altındaki işaretli alan (yamuk kuralı); t'ler s cinsinden
  alan: (p) => { let a = 0; for (let i = 1; i < p.length; i++) a += (p[i][0] - p[i - 1][0]) * (p[i][1] + p[i - 1][1]) / 2; return a; },
  // tek boyutlu iki cisim: bilinmeyen tek hız (null) momentum korunumundan çözülür
  korunum: (m1, v1, m2, v2, w1, w2) => {
    const P = m1 * v1 + m2 * v2;
    if (w2 === null) return (P - m1 * w1) / m2;
    if (v1 === null) return (m1 * w1 + m2 * w2 - m2 * v2) / m1;
    return NaN;
  },
};
S["fiz11-momentum-ft-alan-itme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const T = s.t * 1e-3; return A38.alan([[0, 0], [T / 2, s.Fm], [T, 0]]); }
  if (k === 2) return A38.alan([[0, 0], [s.a, s.F], [s.a + s.b, s.F], [s.a + s.b + s.c, 0]]);
  if (k === 3) return Math.abs(A38.alan([[0, s.F1], [s.t1, s.F1]]) + A38.alan([[s.t1, -s.F2], [s.t1 + s.t2, -s.F2]]));
  if (k === 4) return s.p0 + A38.alan([[0, s.F0], [s.t, 0]]);
  // k5: Δp = m v; üçgen alanı Fmax·T/2 → Fmax (tepe zamanı alanı değiştirmez)
  const dp = 0.45 * s.v, birim = A38.alan([[0, 0], [s.tp * 1e-3, 1], [s.t * 1e-3, 0]]);
  return dp / birim;
};
S["fiz11-momentum-ortalama-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  const F = (m, vi, vs, dt) => Math.abs(m * vs - m * vi) / dt;   // vektör (işaretli) hızlarla Δp/Δt
  if (k === 1) return F(s.m, s.v, 0, s.dt);
  if (k === 2) return F(46e-3, 0, s.v, s.dt * 1e-3);
  if (k === 3) return F(s.m, -s.v1, s.v2, s.dt);                // aşağı (−) → yukarı (+)
  if (k === 4) return F(s.m, s.v1, s.v2, s.t) / 1e3;            // N → kN
  return F(0.17, s.v1, s.v2, s.dt * 1e-3);
};
S["fiz11-momentum-carpisma-son-hiz-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return A38.korunum(s.m1, s.v1, s.m2, 0, s.u1, null);
  if (k === 2) return A38.korunum(s.m1, s.v1, s.m2, 0, -s.u1, null);
  if (k === 3) return A38.korunum(s.m1, s.v1, s.m2, -s.v2, 0, null);
  if (k === 4) return A38.korunum(s.m1 / 1000, s.v1, s.m2 / 1000, s.v2, s.u1, null);
  return A38.korunum(s.m1 * 1000, null, s.m2 * 1000, 0, s.u1, s.u2);
};
// ===== YAZAR A SONU =====

// ===== YAZAR B ===== (fiz10-hareket-* kolay, fiz9-basinc-* zor; aile38) — kalıp formüllerini kopyalamaz:
// hareket: konum denklemini sayısal (ikiye bölme) çözüp hızı v = v₀ + a·t'den bulur; birimleri SI'ye çevirir.
const kokBul = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const kmh = (q) => (q * 1000) / 3600;
S["fiz10-hareket-zamansiz-son-hiz-kolay"] = (s) => {
  const k = s.kurgu;
  const sonHiz = (v0, a, x) => { // a işaretli; t: x(t) = v0·t + a·t²/2 = x denkleminin ilk kökü
    const tMax = a < 0 ? -v0 / a : 1e4;
    const t = kokBul((t) => v0 * t + (a * t * t) / 2 - x, 0, tMax);
    return v0 + a * t;
  };
  if (k === 1) return sonHiz(0, s.a, s.x);
  if (k === 2) return sonHiz(s.v0, s.a, s.x);
  if (k === 3) return sonHiz(s.v0, -s.a, s.x);
  if (k === 4) return sonHiz(0, s.a, s.Lc * 0.01);
  return (sonHiz(kmh(s.v0), s.a, s.x) * 3600) / 1000;
};
S["fiz10-hareket-ivme-hiz-degisimi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (kmh(s.v2) - kmh(s.v1)) / s.t;
  if (k === 2) return Math.abs(kmh(s.v2) - kmh(s.v1)) / s.t;
  if (k === 3) return Math.abs((-s.v2) - (+s.v1)) / (s.dt * 1e-3);
  if (k === 4) { // üç ölçümden en küçük kareler eğimi
    const P = [[0, s.v0], [s.T, s.va], [2 * s.T, s.vb]];
    const mt = P.reduce((q, p) => q + p[0], 0) / 3, mv = P.reduce((q, p) => q + p[1], 0) / 3;
    return P.reduce((q, p) => q + (p[0] - mt) * (p[1] - mv), 0) / P.reduce((q, p) => q + (p[0] - mt) ** 2, 0);
  }
  return Math.abs(0 - kmh(s.v)) / s.dt;
};
S["fiz10-hareket-varis-farki-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.d / s.v1 - s.d / s.v2;
  if (k === 2) return (s.d * 1000 / kmh(s.v1) - s.d * 1000 / kmh(s.v2)) / 60;
  if (k === 3) { const tL = s.d / s.v2; return s.d - s.v1 * tL; }
  if (k === 4) return (s.d2 * 1000 / kmh(s.v2) - s.d1 * 1000 / kmh(s.v1)) / 60;
  const tB = (s.d * 1000) / kmh(s.v1), tM = s.t0 * 60 + (s.d * 1000) / kmh(s.v2);
  return (tB - tM) / 60;
};
// ===== YAZAR B sonu =====

module.exports = S;
