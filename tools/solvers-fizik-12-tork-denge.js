// Bağımsız çözümler: questions/fizik-12-tork-denge.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;
// Bir noktaya göre toplam tork; kuvvetler [x, y, Fx, Fy] (SI), saat yönünün tersi artı
const tork = (P, ks) => ks.reduce((t, [x, y, Fx, Fy]) => t + (x - P[0]) * Fy - (y - P[1]) * Fx, 0);
// Duvara asılı cisim: üst bağlantı (0, h), alt dayanak (0, 0). Alt dayanağın itme kuvveti üst noktaya göre tork dengesinden bulunur;
// yatay denge gereği üst bağlantının çekme kuvveti ona eşittir. yuk: [[m, a], …]
const cift = (h, yuk) => kok((N) => tork([0, h], [[0, 0, N, 0], ...yuk.map(([m, a]) => [a, 0, 0, -m * g])]), 0, 1e7);
const CM = (x) => x / 100;
S["fiz12-tork-duvar-cifti-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: case 3: return cift(CM(s.h), [[s.m, CM(s.a)]]);
    case 2: return cift(s.h, [[s.m, s.a]]);
    case 4: return cift(CM(s.h), [[s.m, CM(s.a)]]) / 2;
    default: return cift(CM(s.h), [[s.m / 2, CM(s.D) / 4], [s.m / 2, 3 * CM(s.D) / 4]]); // iki eşit yarım dolap
  }
};
S["fiz12-tork-duvar-cifti-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((a) => cift(CM(s.h), [[s.m, CM(a)]]) - s.F, 0, 1000);
    case 2: return kok((m) => cift(s.h, [[m, s.a]]) - s.F, 0, 1e5);
    case 3: return kok((h) => cift(CM(h), [[s.m, CM(s.a)]]) - s.F, 1, 1e4);
    case 4: return kok((m) => cift(CM(s.h), [[m, CM(s.a)]]) / 2 - s.F, 0, 1e4);
    default: return kok((D) => cift(CM(s.h), [[s.m, CM(D) / 2]]) - s.F, 0, 1000);
  }
};
const kolYuk = (M, L, n = 20) => Array.from({ length: n }, (_, i) => [M / n, L * (i + 0.5) / n]); // türdeş kol: n eşit parça
S["fiz12-tork-duvar-cifti-bileske-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return Math.hypot(cift(CM(s.h), [[s.m, CM(s.a)]]), s.m * g / 2);
    case 2: return cift(s.h, [...kolYuk(s.M, s.L), [s.m, s.a]]);
    case 3: { const N = cift(CM(s.h), [[s.m, CM(s.a)]]); return Math.hypot(N, s.m * g - s.mu * N); }
    case 4: return kok((V) => cift(CM(s.h), [[s.m + V, CM(s.a)]]) / 2 - s.F, 0, 1000);
    default: return cift(CM(s.h), [...kolYuk(s.M, CM(s.D)), [s.m, CM(s.x)]]);
  }
};
S["fiz12-tork-duvar-cifti-acik"] = { parts: {
  0: (s) => [0, () => -tork([0, 0], [[CM(s.a), 0.3, 0, -s.m * g]]), () => cift(s.h, [[s.m, s.a]]), () => cift(CM(s.h), [[s.m, CM(s.a)]]), () => -tork([0, 0], [[CM(s.a), 0.1, 0, -s.m * g]]), () => cift(CM(s.h), kolYuk(s.M, CM(s.D)))][s.kurgu](),
  1: (s) => [0, () => cift(CM(s.h), [[s.m, CM(s.a)]]), () => cift(s.h, [[s.m, s.a - s.d]]), () => s.mu * cift(CM(s.h), [[s.m, CM(s.a)]]), () => cift(CM(s.h), [[s.m, CM(s.a)]]) / 2, () => cift(CM(s.h), [...kolYuk(s.M, CM(s.D)), [s.m, CM(s.x)]])][s.kurgu](),
  2: (s) => [0, () => 100 * (1 - cift(CM(s.h), [[s.m, CM(s.a2)]]) / cift(CM(s.h), [[s.m, CM(s.a)]])), () => kok((m) => cift(s.h, [[m, s.a]]) - s.Fm, 0, 1e5), () => cift(CM(s.h), [[s.m, CM(s.a2)]]) - cift(CM(s.h), [[s.m, CM(s.a)]]), () => (cift(CM(s.h), [[s.m, CM(s.a)]]) - cift(CM(s.h), [[s.m - s.u, CM(s.a)]])) / 2, () => kok((m) => cift(CM(s.h), [...kolYuk(s.M, CM(s.D)), [m, CM(s.x)]]) - s.Fm, 0, 1000)][s.kurgu](),
} };

module.exports = S;
