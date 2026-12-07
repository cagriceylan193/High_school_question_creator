// questions/fizik-aile15-tork.js için bağımsız çözümler (K14 parti 12, aile-15): şablonun formüllerini kullanmaz.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// kütle merkezi: m₁ konumu 0, m₂ konumu d; kütle merkezi etrafında kütle-konum momentlerinin toplamı sıfır olan nokta ikiye bölmeyle bulunur
S["fiz12-tork-kutle-merkezi-kolay"] = (s) => {
  const net = (x) => s.m1 * (0 - x) + s.m2 * (s.d - x);   // Σ m_i (x_i − x)
  let lo = 0, hi = s.d;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (net(mid) > 0) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
};

// açısal ivme: sabit net tork altında ω'nın zamanla değişimi 1 s boyunca adım adım toplanır (dω = (τ/I)·dt); α = ω(1 s) / 1 s
S["fiz12-tork-donme-dinamigi-kolay"] = (s) => {
  const N = 100000, dt = 1 / N; let om = 0;
  for (let i = 0; i < N; i++) om += (s.tau / s.I) * dt;
  return om / 1;
};

// açısal momentum: dönme kinetik enerjisi E = ½·I·ω² hesaplanır, L = 2E/ω olarak geri bulunur
S["fiz12-tork-acisal-momentum-kolay"] = (s) => {
  const E = 0.5 * s.I * s.w * s.w;
  return 2 * E / s.w;
};

module.exports = S;
