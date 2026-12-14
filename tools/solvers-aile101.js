// Bağımsız çözümler — aile101 (#156). Kalıp formüllerini kopyalamaz: SI birimlerine (kg, m³, N, Pa) çevirip
// durumu baştan hesaplar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;
const L = 1e-3, cm3 = 1e-6;

// ---- kaldırma: hava ----
S["fiz9-kaldirma-hava-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  const yerdegisen = (rho, V) => rho * V;                     // yerinden edilen havanın kütlesi (kg)
  if (k === 1) return yerdegisen(1.2, s.V * L) * g;           // N
  if (k === 2) return (yerdegisen(1.2, s.V) * g) / 1000;      // kN
  if (k === 3) return yerdegisen(1.2, s.a * s.b * s.c * cm3) * g;
  if (k === 4) return yerdegisen(1.2, s.V) * g;
  return yerdegisen(1.0, s.V * L) * g;
};

module.exports = S;
