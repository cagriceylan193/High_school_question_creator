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

module.exports = S;
