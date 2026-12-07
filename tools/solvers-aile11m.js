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

module.exports = S;
