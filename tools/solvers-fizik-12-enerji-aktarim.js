// Bağımsız çözümler: questions/fizik-12-enerji-aktarim.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;

// ---- e12d-sutun: sütunların kare sayılarından enerji bilançosu yeniden kurulur; bilinmeyen, bilançoyu kapatan kök olarak aranır ----
const HE = 1e9;
const kapa = (toplam, parcalar) => kok((x) => toplam - parcalar.reduce((t, p) => t + p, 0) - x, -HE, HE); // eksik sütun
S["fiz12-enerji-sutun-kolay"] = (s) => {
  const e = (n) => n * s.s;
  switch (s.kurgu) {
    case 1: return kapa(e(s.a) + e(s.b), [e(s.c), e(s.d)]);
    case 2: return kapa(e(s.a), [e(s.b)]);
    case 3: return kapa(e(s.e) + e(s.a), [e(s.b)]);
    case 4: return kapa(e(s.a), [e(s.b), e(s.c)]);
    default: return kapa(e(s.a), [e(s.q), e(s.r)]);
  }
};
S["fiz12-enerji-sutun-ters-orta"] = (s) => {
  const e = (n) => n * s.s;
  switch (s.kurgu) {
    case 1: return kok((h) => s.m * g * h - 1000 * (e(s.b) - e(s.c)), 0, 1e4);
    case 2: return 100 * kok((x) => { let W = 0; const n = 400; for (let i = 0; i < n; i++) W += s.K * (i + 0.5) / n * x * x / n; return W - e(s.a); }, 0, 10); // kuvvet–yol toplamı
    case 3: return kok((m) => 0.5 * m * s.v ** 2 - 1000 * e(s.b), 0, 1e6);
    case 4: return kok((k) => 0.5 * k * s.x ** 2 - 1000 * kapa(e(s.a), [e(s.b), e(s.c)]), 0, 1e9);
    default: return kok((F) => F * s.l - (e(s.p) + e(s.q) + e(s.r)), 0, 1e7);
  }
};
const hizE = (E, m) => kok((v) => 0.5 * m * v * v - E, 0, 1e6); // kinetik enerjiden sürat
S["fiz12-enerji-sutun-olcek-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const e = 0.5 * 1 * s.u ** 2 / s.a; return hizE(kapa((s.a + s.b) * e, [s.c * e, s.d * e]), 1); } // kütle 1 alınır, sonuç kütleden bağımsız
    case 2: { const e = g * s.h / 100 / s.b; return 100 * kok((H) => g * H - kapa(s.a * e, [s.b * e]), 0, 1e4); }
    case 3: { const e = s.m * g * s.h / s.a; return kok((f) => (s.a + s.e) * e - f * s.l - s.b * e, 0, 1e6); }
    case 4: { const e = kok((q) => (s.a - s.c) * q - s.m * g * s.H, 0, 1e7); return kok((k) => s.a * e - s.b * e - s.c * e - 0.5 * k * s.x ** 2, 0, 1e7); }
    default: { const e = s.F * s.l / s.a; return hizE(kapa(s.F * s.l, [s.p * e, s.r * e]), s.m); }
  }
};
S["fiz12-enerji-sutun-acik"] = { parts: {
  0: (s) => S["fiz12-enerji-sutun-kolay"](s.kurgu === 5 ? { kurgu: 5, s: s.s, a: s.a, q: s.q, r: s.p } : s),
  1: (s) => [0, () => hizE(1000 * kapa((s.a + s.b) * s.s, [s.c * s.s, s.d * s.s]), s.m), () => hizE(kapa(s.a * s.s, [s.b * s.s]), s.m / 1000), () => kok((f) => (s.e + s.a - s.b) * s.s * 1000 - f * s.l, 0, 1e6), () => kok((m) => m * g * s.H - 1000 * (s.a - s.c) * s.s, 0, 1e5), () => kok((F) => F * s.l - s.a * s.s, 0, 1e6)][s.kurgu](),
  2: (s) => [0, () => kok((f) => f * s.l - 1000 * s.d * s.s, 0, 1e7), () => { const v = hizE(kapa(s.a * s.s, [s.b * s.s]), s.m / 1000), n = 20000, h = v / g / n; let y = 0, u = v; for (let i = 0; i < n; i++) { y += (u - g * h / 2) * h; u -= g * h; } return 100 * y; }, () => { const f = (s.e + s.a - s.b) * s.s * 1000 / s.l; return kok((x) => 1000 * s.b * s.s - f * x, 0, 1e6); }, () => kok((k) => 0.5 * k * s.x ** 2 - 1000 * kapa(s.a * s.s, [s.b * s.s, s.c * s.s]), 0, 1e8), () => hizE(kapa(s.a * s.s, [s.p * s.s, s.r * s.s]), s.m)][s.kurgu](),
} };

// ---- e12d-akis: bir zaman dilimindeki kütle paketinin mekanik enerji değişimi hesaplanır, süreye bölünür; tersleri kök bulmayla ----
const mekE = (m, h, v) => { const n = 100; let W = 0; for (let i = 0; i < n; i++) W += m * g * h / n; return W + 0.5 * m * v * v; }; // J
S["fiz12-enerji-akis-kolay"] = (s) => {
  const T = 60;
  switch (s.kurgu) {
    case 1: return mekE(s.q * T, s.h, s.v) / T / 1000;
    case 2: return mekE(s.n * s.m, s.H, 0) / 60 / 1000;
    case 3: return mekE(s.M, 0, s.v) / 60 / 1000;
    case 4: { const kova = s.u * T / (s.d / 100); return mekE(kova * s.m, s.h, 0) / T / 1000; }
    default: { const M = 1000 * s.q * T; return (mekE(M, s.H, 0) - mekE(M, 0, s.v)) / T / 1000; }
  }
};
S["fiz12-enerji-akis-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((v) => mekE(s.q, s.h, v) - 1000 * s.P, 0, 1e4);
    case 2: return kok((n) => mekE(n * s.m, s.H, 0) - 1000 * s.P * 3600, 0, 1e7);
    case 3: return kok((M) => mekE(M, 0, s.v) - 1000 * s.P * 60, 0, 1e8);
    case 4: return 100 * kok((d) => mekE(s.u / d * s.m, s.h, 0) - 1000 * s.P, 1e-4, 1e3);
    default: return kok((H) => mekE(1000 * s.q, H, 0) - mekE(1000 * s.q, 0, s.v) - 1000 * s.P, 0, 1e5);
  }
};
S["fiz12-enerji-akis-verim-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((L) => mekE(L, s.h, s.v) / (s.e / 100) - 1000 * s.Pm * 60, 0, 1e7); // dakikadaki su için çekilen enerji
    case 2: return (mekE(s.n * s.m, s.H, 0) - mekE(s.k * s.m, s.H, 0)) / 60 / 1000 / (s.e / 100);
    case 3: { const T = 10, hacim = s.w * (s.s / 100) * (s.u * T); return mekE(s.r * hacim, 0, s.v) / T / 1000 / (s.e / 100); }
    case 4: return kok((m) => mekE(s.u * 60 / (s.d / 100) * m, s.h, 0) - 1000 * s.Pm * 60 * s.e / 100, 0, 1e5);
    default: return kok((q) => (mekE(1000 * q, s.H, 0) - mekE(1000 * q, 0, s.v)) * s.e / 100 - 1e6 * s.Pe, 0, 1e6);
  }
};
S["fiz12-enerji-akis-acik"] = { parts: {
  0: (s) => [0, () => mekE(1, s.h, s.v), () => mekE(s.n * s.m, s.H, 0) / 1000, () => s.r * s.w * (s.s / 100) * (s.u * 1), () => s.u * 60 / (s.d / 100) * s.m / 60, () => mekE(1, s.H, 0) - mekE(1, 0, s.v)][s.kurgu](),
  1: (s) => [0, () => mekE(s.q * 60, s.h, s.v) / 60 / 1000, () => mekE(s.n * s.m, s.H, 0) / 60 / 1000, () => mekE(s.r * s.w * (s.s / 100) * s.u, 0, s.v) / 1000, () => mekE(s.u / (s.d / 100) * s.m, s.h, 0) / 1000, () => (mekE(1000 * s.q, s.H, 0) - mekE(1000 * s.q, 0, s.v)) / 1e6][s.kurgu](),
  2: (s) => [0, () => kok((Pm) => Pm * 1000 * s.e / 100 - mekE(s.q, s.h, s.v), 0, 1e6), () => mekE(s.n * s.m * 60 * s.t, s.H, 0) / (s.e / 100) / 3.6e6, () => kok((e) => s.Pm * 1000 * e / 100 - mekE(s.r * s.w * (s.s / 100) * s.u, 0, s.v), 0, 1e4), () => kok((t) => s.u * t * 60 / (s.d / 100) * s.m - 1000 * s.T, 0, 1e6), () => { const M = 1000 * s.q * 3600 * s.t; return (mekE(M, s.H, 0) - mekE(M, 0, s.v)) * s.e / 100 / 3.6e9; }][s.kurgu](),
} };

module.exports = S;
