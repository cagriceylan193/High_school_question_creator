// questions/fizik-aile15-modern.js için bağımsız çözümler (K14 parti 12, aile-15): şablonun formüllerini kullanmaz.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const E_C = 1.6e-19;   // C (metindeki değer)

// iki metal: foton enerjisi joule ve frekansa çevrilir (E = h·f); B metalinde Einstein denklemi joule cinsinden yazılıp eV'a dönülür
S["fiz12-modern-iki-metal-kolay"] = (s) => {
  const h = 6.626e-34, EJ = (s.KA + s.WA) * E_C;
  const f = EJ / h;                              // ışığın frekansı
  const KBj = h * f - s.WB * E_C;                // J
  return KBj / E_C;
};

// foton–akım: 1 s boyunca 1 ms'lik dilimlerde gelen elektronların yükü toplanır, toplam yük (C) süreye bölünür → µA
S["fiz12-modern-foton-akim-kolay"] = (s) => {
  const N = s.n * 1e14, dilim = 1000; let Q = 0;
  for (let i = 0; i < dilim; i++) Q += (N / dilim) * E_C;
  return (Q / 1) * 1e6;
};

// Wien: λ·T = b (b = 2,9·10⁻³ m·K, metindeki değer); metre cinsinden hesap, nm'ye çevrilir
S["fiz12-modern-wien-kolay"] = (s) => {
  const b = 2.9e-3, lamM = b / s.T;
  return lamM * 1e9;
};

module.exports = S;
