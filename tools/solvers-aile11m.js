// questions/fizik-momentum-aile11.js için bağımsız çözümler (tools/iskelet.js, 2026-12-07): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// bağımsız çözüm: akış tek tek parçacık (mermi / su kütle paketi) toplamı olarak benzetilir: 1 s penceresinde toplam momentum değişimi
S["fiz11-momentum-akis-kolay"] = (s) => {
  const k = s.kurgu, N = 100000;                                  // 1 s içindeki kütle paketi sayısı
  const toplam = (kutleToplam, dv) => { let dp = 0; for (let i = 0; i < N; i++) dp += (kutleToplam / N) * dv; return dp / 1; };   // Σ Δm_i·Δv / (1 s)
  if (k === 1) return toplam(s.md, s.v);
  if (k === 2) { const mermi = s.rate / 60; let dp = 0; for (let i = 0; i < Math.round(mermi * 100); i++) dp += (s.m / 1000) * s.v / 100; return dp; }   // 0,01 s'lik dilimlerle
  if (k === 3) return toplam(s.md, s.v);
  if (k === 4) return toplam(s.md, s.v - -s.v);                  // +v → −v
  return toplam(s.md / 1000, s.ve);
};

// bağımsız çözüm: akış benzetimi 0,01 s'lik dilimlerle; bilinmeyen için ikiye bölme / deneme
S["fiz11-momentum-akis-orta"] = (s) => {
  const k = s.kurgu;
  const kuvvet = (md, dv) => { let dp = 0; for (let i = 0; i < 100; i++) dp += (md / 100) * dv; return dp; };   // 1 s = 100 dilim
  const bul = (F, f, lo, hi) => { for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (f(m) < F) lo = m; else hi = m; } return (lo + hi) / 2; };
  if (k === 1) { const F = s.md * s.v; return bul(F, (md) => kuvvet(md, s.v), 0, 1e3); }
  if (k === 2) { const F = s.rate * s.m * s.v / 60000; return bul(F, (r) => kuvvet((r / 60) * (s.m / 1000), s.v), 0, 1e5); }
  if (k === 3) { const F = s.md * s.v; return bul(F, (v) => kuvvet(s.md, v), 0, 1e3); }
  if (k === 4) { const F = 2 * s.md * s.v; return bul(F, (v) => kuvvet(s.md, 2 * v), 0, 1e3); }
  const F = s.md * s.ve / 1000, md = bul(F, (m) => kuvvet(m, s.ve), 0, 1e3);   // kg/s
  let t = 0, kalan = s.M / 1000; while (kalan > 1e-9) { kalan -= md * 0.001; t += 0.001; } return Math.round(t * 1000) / 1000;
};

// bağımsız çözüm: momentum bileşenleri vektör olarak toplanır (x: sağ/doğu, y: yukarı/kuzey); kütle merkezi konumunun zaman türevi
S["fiz11-momentum-sistem-kolay"] = (s) => {
  const k = s.kurgu, topla = (list) => list.reduce((a, c) => [a[0] + c.m * c.vx, a[1] + c.m * c.vy], [0, 0]);
  if (k === 1) return Math.hypot(...topla([{ m: s.m1, vx: s.v1, vy: 0 }, { m: s.m2, vx: -s.v2, vy: 0 }]));
  if (k === 2) {   // kütle merkezi konumunu iki anda hesaplayıp türev al
    const xcm = (t) => (s.m1 * (s.v1 * t) + s.m2 * (50 + s.v2 * t)) / (s.m1 + s.m2); return (xcm(2) - xcm(1)) / 1;
  }
  if (k === 3) return Math.hypot(...topla([{ m: s.m1, vx: s.v1, vy: 0 }, { m: s.m2, vx: 0, vy: s.v2 }]));
  if (k === 4) return Math.hypot(...topla([{ m: s.m1, vx: s.v1, vy: 0 }, { m: s.m2, vx: -s.v2, vy: 0 }, { m: s.m3, vx: -s.v3, vy: 0 }]));
  return Math.hypot(...topla([{ m: s.M, vx: s.v, vy: 0 }, { m: s.m, vx: s.v + s.u, vy: 0 }]));
};

// bağımsız çözüm: bilinmeyeni deneme/ikiye bölmeyle bul (verilen toplam momentum ya da kütle merkezi hızı korunur)
S["fiz11-momentum-sistem-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const P = s.m1 * s.v1 - s.m2 * s.v2; let lo = 0, hi = 100; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (s.m1 * s.v1 - m * s.v2 > P) lo = m; else hi = m; } return lo; }
  if (k === 2) { const vcm = (s.m1 * s.v1 + s.m2 * s.v2) / (s.m1 + s.m2); let lo = 0, hi = 100; for (let i = 0; i < 300; i++) { const v = (lo + hi) / 2; if ((s.m1 * s.v1 + s.m2 * v) / (s.m1 + s.m2) < vcm) lo = v; else hi = v; } return lo; }
  if (k === 3) { const P = Math.hypot(s.m1 * s.v1, s.m2 * s.v2); let lo = 0, hi = 100; for (let i = 0; i < 300; i++) { const v = (lo + hi) / 2; if (Math.hypot(s.m1 * s.v1, s.m2 * v) < P) lo = v; else hi = v; } return lo; }
  if (k === 4) { let lo = 0, hi = 100; for (let i = 0; i < 300; i++) { const v = (lo + hi) / 2; if (s.m1 * s.v1 - s.m2 * s.v2 - s.m3 * v > 0) lo = v; else hi = v; } return lo; }
  const P = (s.M + s.m) * s.v + s.m * s.u; let lo = 0, hi = 100; for (let i = 0; i < 300; i++) { const u = (lo + hi) / 2; if (s.M * s.v + s.m * (s.v + u) < P) lo = u; else hi = u; } return lo;
};

// bağımsız çözüm: kütle ve hız üzerinden (K = ½mv², p = mv) hızlar sayısal bulunarak; ikiye bölme ile hız çözülür
S["fiz11-momentum-kinetik-kolay"] = (s) => {
  const k = s.kurgu, KE = (m, v) => 0.5 * m * v * v, P = (m, v) => m * v;
  const hizdanK = (m, K) => { let lo = 0, hi = 1e6; for (let i = 0; i < 300; i++) { const v = (lo + hi) / 2; if (KE(m, v) < K) lo = v; else hi = v; } return lo; };
  const hizdanP = (m, p) => p / m;
  if (k === 1) { const K = s.p * s.p / (2 * s.m); return P(s.m, hizdanK(s.m, K)); }
  if (k === 2) { const m2 = s.f * s.f * s.m1, v1 = hizdanP(s.m1, s.p1), K = KE(s.m1, v1); return P(m2, hizdanK(m2, K)); }
  if (k === 3) { const m2 = s.f * s.m1, v1 = Math.sqrt(2 * s.K1 / s.m1), p = P(s.m1, v1); return KE(m2, p / m2); }
  if (k === 4) { const v = s.p / s.m; return KE(s.m, v) / 1000; }
  const v1 = Math.sqrt(2 * s.K1 / s.m); return KE(s.m, s.f * v1);
};

module.exports = S;
