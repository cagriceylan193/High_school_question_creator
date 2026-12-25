// Bağımsız çözümler: questions/fizik-12-enerji.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
void g;
// Çukur (e12b-cukur): cismin enerjisi terim terim izlenir; her pürüzlü geçişte sürtünmenin işi düşülür, yükseklik
// "kalan enerji = m·g·y" denkleminin ikiye bölmeyle bulunan köküdür.
const kok = (fn, a, b) => { const f0 = fn(a); if (f0 === 0) return a; const fa = f0 < 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
const yukseklik = (m, E) => kok((y) => m * g * y - E, 0, 1e5);
S["fiz12-enerji-cukur-yukselme-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: { const m = 1, E = m * g * s.h - s.mu * m * g * s.d; return yukseklik(m, E); }
    case 2: return yukseklik(s.m, s.m * g * s.h - s.fs * s.d);
    case 3: return s.m * g * s.h - s.m * g * s.h1;
    case 4: { const m = 1, E = m * g * s.h + 0.5 * m * s.v0 * s.v0 - s.mu * m * g * s.d; return yukseklik(m, E); }
    default: return yukseklik(s.M, s.M * g * s.h - s.F * s.d);
  }
};
// Pürüzlü tabanda gidip gelme benzetimi: enerji (birim kütle başına, J/kg) her adımda μ·g·dx azalır; cisim yamaçta
// dönünce yön değişir. Dönen değer: {x: sol uçtan durma konumu, tam: tam geçiş sayısı}.
const gidipGel = (E0, mu, d) => {
  let E = E0, x = 0, yon = 1, tam = 0;
  const dx = 1e-5;
  for (;;) {
    const kalanYol = yon > 0 ? d - x : x, gerek = mu * g * kalanYol;
    if (E <= gerek) { const yol = E / (mu * g); x += yon * yol; return { x, tam }; }
    E -= gerek; x = yon > 0 ? d : 0; yon = -yon; tam++;
    if (tam > 1e4 || dx < 0) return { x: NaN, tam };
  }
};
S["fiz12-enerji-cukur-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((mu) => g * s.h - mu * g * s.d - g * s.h1, 0, 5);
    case 2: return kok((F) => s.m * g * s.h - F * s.d, 0, 1e7);
    case 3: return kok((d) => g * s.h - s.mu * g * d - g * s.h1, 0, 100);
    case 4: return kok((v) => 0.5 * v * v + g * s.h - s.mu * g * s.d - g * s.Hk, 0, 100);
    default: return kok((F) => s.M * g * s.h - F * s.d - s.M * g * s.h1, 0, 1e7);
  }
};
S["fiz12-enerji-cukur-durma-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return gidipGel(g * s.h, s.mu, s.d).x;
    case 2: return kok((F) => s.m * g * s.h + 0.5 * s.m * s.v0 * s.v0 - F * s.d, 0, 1e7);
    case 3: return gidipGel(g * s.h, s.mu, s.d).tam;
    case 4: return gidipGel(g * s.h + 0.5 * s.v0 * s.v0, s.mu, s.d).x;
    default: { const E1 = s.M * g * s.h, E2 = E1 - s.F * s.d; return kok((v) => 0.5 * s.M * v * v - E2, 0, 1e3); }
  }
};
S["fiz12-enerji-cukur-acik"] = {
  parts: {
    0: (s) => kok((v) => 0.5 * v * v - (g * s.h + 0.5 * s.v0 * s.v0), 0, 1e3),
    1: (s) => { const mu = s.kurgu === 5 ? s.fs / (s.m * g) : s.mu; return yukseklik(1, g * s.h + 0.5 * s.v0 * s.v0 - mu * g * s.d); },
    2: (s) => { const mu = s.kurgu === 5 ? s.fs / (s.m * g) : s.mu; return gidipGel(g * s.h + 0.5 * s.v0 * s.v0, mu, s.d).x; },
  },
};
// Yay bağlama (e12b-yay-baglama): yaylar tek tek ele alınır; seri yaylarda her yay aynı kuvveti taşır ve uzamalar
// toplanır, paralel yaylarda uzama ortaktır ve kuvvetler toplanır; kesilen yay, n parçanın seri bağlanmış hâlidir.
const seriUzama = (F, ks) => ks.reduce((t, k) => t + F / k, 0);
const paralelKuvvet = (x, ks) => ks.reduce((t, k) => t + k * x, 0);
const paralelUzama = (F, ks) => kok((x) => paralelKuvvet(x, ks) - F, 0, 1e3);
// n parçalı kesimde bir parçanın sabiti: n özdeş parça seri ⇒ bütün yayın uzaması n kat
const parcaSabiti = (k, n) => kok((kp) => seriUzama(1, Array(n).fill(kp)) - 1 / k, 1e-6, 1e8);
S["fiz12-enerji-yay-baglama-uzama-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return paralelUzama(s.M * g, [s.k, s.k, s.k, s.k]) * 100;
    case 2: return seriUzama(s.m * g, [s.k1, s.k2]) * 100;
    case 3: return paralelUzama(s.m * g, Array(s.n).fill(s.k)) * 100;
    case 4: return (s.m * g) / parcaSabiti(s.k, 2) * 100;
    default: { const x = s.xc / 100; return s.k1 * x + s.k2 * x; }
  }
};
S["fiz12-enerji-yay-baglama-sabit-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((k) => paralelUzama(s.M * g, [k, k, k, k]) - s.xc / 100, 1, 1e8);
    case 2: return kok((k2) => s.xc / 100 - seriUzama(s.m * g, [s.k1, k2]), 1, 1e7);
    case 3: { let n = 1; while (paralelUzama(s.m * g, Array(n).fill(s.k)) > s.xc / 100 + 1e-9) n++; return n; }
    case 4: { const k = (s.m * g) / (s.xc / 100); return parcaSabiti(k, s.n); }
    default: return kok((k2) => s.k1 * (s.xc / 100) + k2 * (s.xc / 100) - s.F, 0, 1e6);
  }
};
S["fiz12-enerji-yay-baglama-enerji-zor"] = (s) => {
  const Ey = (k, x) => 0.5 * k * x * x;
  switch (s.kurgu) {
    case 1: { const x = paralelUzama(s.M * g, [s.k, s.k, s.k, s.k]); return 4 * Ey(s.k, x); }
    case 2: { const F = s.m * g; return Ey(s.k1, F / s.k1); }
    case 3: { const K = s.n * s.k, x = kok((x) => Ey(K, x) - s.m * g * (s.h + x), 0, 10); return Ey(K, x); }
    case 4: return Ey(parcaSabiti(s.k, 2), s.xc / 100);
    default: { const A = kok((A) => Ey(s.k1, A) + Ey(s.k2, A) - 0.5 * s.m * s.v * s.v, 0, 10); return Ey(s.k1, A); }
  }
};
S["fiz12-enerji-yay-baglama-acik"] = {
  parts: {
    0: (s) => [0, 4 * s.k, 1 / (1 / s.k1 + 1 / s.k2), 2 * parcaSabiti(s.k, 2), 2 * s.k, s.n * s.k][s.kurgu],
    1: (s) => {
      switch (s.kurgu) {
        case 1: return paralelUzama(s.M * g, [s.k, s.k, s.k, s.k]) * 100;
        case 2: return seriUzama(s.m * g, [s.k1, s.k2]) * 100;
        case 3: { const h = parcaSabiti(s.k, 2); return paralelUzama(s.m * g, [h, h]) * 100; }
        case 4: return kok((x) => 0.5 * s.k * x * x * 2 - 0.5 * s.m * s.v * s.v, 0, 10) * 100;
        default: return paralelUzama(s.m * g, Array(s.n).fill(s.k)) * 100;
      }
    },
    2: (s) => {
      switch (s.kurgu) {
        case 1: { const x = paralelUzama(s.M * g, [s.k, s.k, s.k, s.k]); return 4 * 0.5 * s.k * x * x; }
        case 2: { const F = s.m * g; return F * F / (2 * s.k1) + F * F / (2 * s.k2); }
        case 3: { const h = parcaSabiti(s.k, 2), x = paralelUzama(s.m * g, [h, h]); return 2 * 0.5 * h * x * x; }
        case 4: return 0.5 * s.m * s.v * s.v;
        default: { const x = paralelUzama(s.m * g, Array(s.n).fill(s.k)); return s.n * 0.5 * s.k * x * x; }
      }
    },
  },
};
// Isıya dönüşüm (e12b-isi-donusum): kaybolan mekanik enerji ayrı ayrı toplanır (kinetik, potansiyel, sürtünme işi);
// cismin aldığı pay Q olur ve ΔT, "m·c·ΔT − Q = 0" denkleminin kökü olarak bulunur. Öz ısılar: su 4200, demir 450, kurşun 130, bakır 390.
const dT = (Q, m, c) => kok((t) => m * c * t - Q, 0, 1e6);
S["fiz12-enerji-isi-donusum-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return dT((s.eta / 100) * 0.5 * s.m * s.v * s.v, s.md, 450);
    case 2: { const m = 1; return dT(m * g * s.h, m, 4200); }
    case 3: { const m = 1; let Q = 0; for (let i = 0; i < s.N; i++) Q += m * g * s.L; return dT(Q, m, 130); }
    case 4: { let Q = 0; for (let i = 0; i < s.N; i++) Q += 0.5 * (0.5 * s.mc * s.v * s.v); return dT(Q, s.mb, 450); }
    default: { const m = 0.01; return dT(0.5 * (0.5 * m * s.v * s.v), m, 130); }
  }
};
// Ters soru: ileri yön (başlangıç büyüklüğü → ısınma) hesaplanır, ölçülen ΔT'yi veren değer aranır.
S["fiz12-enerji-isi-donusum-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((v) => dT((s.eta / 100) * 0.5 * s.m * v * v, s.md, 450) - s.dt, 0, 200);
    case 2: return kok((h) => dT((s.eta / 100) * g * h, 1, 4200) - s.dt, 0, 1e4);
    case 3: { let n = 0, Q = 0; const m = 0.3; while (dT(Q, m, 130) < s.dt - 1e-7) { Q += (s.eta / 100) * m * g * s.L; n++; } return n; }
    case 4: { let E = 0; for (let i = 0; i < s.N; i++) E += 0.5 * s.mc * s.v * s.v; return kok((p) => (p / 100) * E - s.mb * 450 * s.dt, 0, 100); }
    default: { const m = 0.01; return kok((v) => dT((s.eta / 100) * 0.5 * m * v * v, m, 130) - (327 - s.T0), 0, 1e4); }
  }
};
// İki adım: enerji kayıpları adım adım toplanır; birden çok cisim ısınıyorsa her birinin payı ayrı yazılıp ΔT kökü aranır.
const ortakDT = (Q, cisimler) => kok((t) => cisimler.reduce((a, [m, c]) => a + m * c * t, 0) - Q, 0, 1e6);
S["fiz12-enerji-isi-donusum-iki-adim-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { let Q = 0; const n = 1000; for (let i = 0; i < n; i++) Q += s.m * g * (s.h / n); Q += 0.5 * s.m * s.v * s.v; return dT((s.eta / 100) * Q, s.md, 450); }
    case 2: { const saniyede = s.q * g * s.h, elektrik = s.P * 1000; return dT(saniyede - elektrik, s.q, 4200); }
    case 3: { let Q = 0; for (let i = 0; i < s.N; i++) Q += s.ms * g * s.L; return ortakDT(Q, [[s.ms, 130], [s.mt, 900]]); }
    case 4: { let Q = 0; for (let i = 0; i < s.N; i++) Q += 0.5 * (0.5 * s.mc * s.v * s.v); return ortakDT(Q, [[s.mb, 450], [s.mw, 4200]]); }
    default: {
      const m = s.mg / 1000, M = s.Mg / 1000, V = kok((u) => (m + M) * u - m * s.v, 0, 1e4);
      return dT((s.eta / 100) * (0.5 * m * s.v * s.v - 0.5 * (m + M) * V * V), m, 130);
    }
  }
};
const kayipE = (s) => {
  switch (s.kurgu) {
    case 1: { let E = 0; for (let i = 0; i < s.N; i++) E += s.M * g * s.h + s.M * g * s.h; return E; }
    case 2: return s.m * g * s.h;
    case 3: { let E = 0; for (let i = 0; i < s.t; i++) E += s.P; return E; }
    case 4: return s.m * g * s.h - 0.5 * s.m * s.v * s.v;
    default: return 0.5 * s.m * s.v1 * s.v1 - 0.5 * s.m * s.v2 * s.v2;
  }
};
S["fiz12-enerji-isi-donusum-acik"] = {
  parts: {
    0: kayipE,
    1: (s) => (s.eta / 100) * kayipE(s),
    2: (s) => { const [m, c] = [0, [s.mw, 4200], [s.me, 1500], [s.mp, 900], [s.mj, 900], [s.md, 450]][s.kurgu]; return dT((s.eta / 100) * kayipE(s), m, c); },
  },
};

module.exports = S;
