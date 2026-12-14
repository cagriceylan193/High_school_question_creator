// questions/fizik-vektor-k11p3.js ve fizik-manyetizma-k11p3.js için bağımsız çözümler (#174).
// Şablon formüllerini kullanmaz: hareketler küçük zaman adımlarıyla benzetilir, en yakın uzaklık taramayla,
// sıfır alan noktası ikiye bölmeyle, etkin değer bir periyot boyunca örneklemeyle bulunur.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---------- akıntılı suda karşıya geçiş ----------
// Kayık adım adım ilerletilir; y karşı kıyıya doğru, x akıntı yönü.
const gecis = (vx, vy, W) => {
  const dt = W / vy / 200000; let x = 0, y = 0, t = 0;
  while (y < W) { x += vx * dt; y += vy * dt; t += dt; }
  return { x, t: t - (y - W) / vy, xs: x - (vx * (y - W)) / vy };
};
S["fiz11-vektor-nehir-gecis-acik"] = { parts: {
  0: (s) => { const g = gecis(s.vr, s.vs, s.W); return Math.hypot(g.xs, s.W) / g.t; },
  1: (s) => gecis(s.vr, s.vs, s.W).t,
  2: (s) => gecis(s.vr, s.vs, s.W).xs,
  3: (s) => {                                   // burnun açısı ikiye bölmeyle: sürüklenme sıfır olsun
    let lo = 0, hi = Math.PI / 2;
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (s.vr - s.vs * Math.sin(m) > 0) lo = m; else hi = m; }
    return gecis(s.vr - s.vs * Math.sin(lo), s.vs * Math.cos(lo), s.W).t;
  },
} };

// ---------- eğik düzlemde açılı iple çekilen cisim ----------
// Eksenler yatay/düşey alınır; kuvvetler bu eksenlerde toplanıp eğik yüzeye paralel/dik doğrultulara izdüşürülür.
const rampa = (s) => {
  const th = Math.asin(0.6), al = s.al == 37 ? Math.asin(0.6) : Math.asin(0.8);
  const t = [Math.cos(th), Math.sin(th)], n = [-Math.sin(th), Math.cos(th)];     // yüzey boyunca yukarı ve yüzeye dik birim vektörler
  const Fv = [s.F * Math.cos(th + al), s.F * Math.sin(th + al)], G = [0, -s.m * 10];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const N = -(dot(Fv, n) + dot(G, n));                                          // dik doğrultuda bileşke sıfır
  const f = s.mu * N, a = (dot(Fv, t) + dot(G, t) - f) / s.m;
  return { Fp: dot(Fv, t), N, f, a };
};
S["fiz11-vektor-rampa-ip-bilesen-acik"] = { parts: {
  0: (s) => rampa(s).Fp, 1: (s) => rampa(s).N, 2: (s) => rampa(s).f, 3: (s) => rampa(s).a,
} };

// ---------- dik yollarda iki araç ----------
// Konumlar zamanla taranır (kavşak başlangıç noktası; A güneyden kuzeye, B doğuya).
const uzak = (s, tSaat) => Math.hypot(s.vB * tSaat, -s.D + s.vA * tSaat);
const enYakin = (s) => {
  let tb = 0, db = Infinity; const T = (3 * s.D) / s.vA, n = 200000;
  for (let i = 0; i <= n; i++) { const t = (T * i) / n, d = uzak(s, t); if (d < db) { db = d; tb = t; } }
  return { t: tb, d: db };
};
S["fiz11-vektor-kavsak-en-yakin-uzaklik-acik"] = { parts: {
  0: (s) => { const dt = 1e-6; return Math.hypot(s.vB * dt, -s.vA * dt) / dt; },   // B'nin A'ya göre yer değiştirmesi / süre
  1: (s) => uzak(s, s.t1 / 60),
  2: (s) => enYakin(s).t * 60,
  3: (s) => enYakin(s).d,
} };

// ---------- üç boyutta adım adım yer değiştirme ----------
const adimlar = (s) => [[s.a, 0, 0], [0, s.b, 0], [0, 0, s.c], [-s.e, 0, 0]];
S["fiz11-vektor-uc-boyut-yer-degistirme-acik"] = { parts: {
  0: (s) => { const r = adimlar(s).reduce((p, q) => p.map((x, i) => x + q[i]), [0, 0, 0]); return Math.hypot(r[0], r[1]); },
  1: (s) => { const r = adimlar(s).reduce((p, q) => p.map((x, i) => x + q[i]), [0, 0, 0]); return Math.hypot(...r); },
  2: (s) => { const r = adimlar(s).reduce((p, q) => p.map((x, i) => x + q[i]), [0, 0, 0]); return Math.hypot(...r) / s.T; },
  3: (s) => adimlar(s).reduce((t, q) => t + Math.hypot(...q), 0) / s.T,
} };

// ---------- paralel iki tel ----------
// Alanlar işaretli olarak toplanır (tel 1 x = 0'da, tel 2 x = d'de; çizgi üstünde alan ±z).
const MU = 4 * Math.PI * 1e-7;
const telAlan = (s, xcm) => {                      // T, işaretli; I2 aynı yönde ise +, zıt ise −
  const x = xcm / 100, d = s.d / 100, I2 = s.ayni == 1 ? s.I2 : -s.I2;
  const b1 = (MU * s.I1) / (2 * Math.PI * x), b2 = (MU * I2) / (2 * Math.PI * (x - d));
  return b1 + b2;
};
S["fiz11-manyetizma-iki-paralel-tel-acik"] = { parts: {
  0: (s) => Math.abs(telAlan(s, s.d / 2)) * 1e6,
  1: (s) => ((MU / (2 * Math.PI)) * s.I1 * s.I2) / (s.d / 100) * 1e6,
  3: (s) => {
    // Aynı yön: 0 < x < d arasında; zıt yön: tel 1'in dış yanında (x < 0). İkiye bölme.
    let lo, hi;
    if (s.ayni == 1) { lo = 1e-6; hi = s.d - 1e-6; } else { lo = -1000 * s.d; hi = -1e-6; }
    const g = (x) => telAlan(s, x);
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === Math.sign(g(lo))) lo = m; else hi = m; }
    return Math.abs((lo + hi) / 2);
  },
} };

// ---------- jeneratör ----------
// ε(t) bir periyot boyunca örneklenir (π = 3 ile ω = 6f alınır), etkin değer kare ortalamanın kökü,
// sonra soru √2 = 1,4 aldığı için √2/1,4 ile ölçeklenir.
const jen = (s) => {
  const w = 6 * s.fr, T = (2 * Math.PI) / w, n = 20000; let mx = 0, kare = 0;
  for (let i = 0; i < n; i++) { const e = s.N * s.B * s.A * 1e-4 * w * Math.sin((w * T * i) / n); mx = Math.max(mx, e); kare += e * e; }
  const etk = Math.sqrt(kare / n) * (Math.SQRT2 / 1.4);
  return { mx, etk };
};
S["fiz11-manyetizma-jenerator-etkin-guc-acik"] = { parts: {
  0: (s) => jen(s).mx, 1: (s) => jen(s).etk, 2: (s) => jen(s).etk / s.R, 3: (s) => jen(s).etk ** 2 / s.R,
} };

module.exports = S;
