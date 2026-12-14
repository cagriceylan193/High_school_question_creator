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

S["fiz9-kaldirma-askida-kosul-kolay"] = (s) => {
  // askıda: yerinden edilen sıvının kütlesi = cismin kütlesi
  const k = s.kurgu;
  if (k === 1) return (s.d * s.V) / s.V;                     // ρ_sıvı = m/V (g/cm³)
  if (k === 2) { const rho = 1030; return rho * s.V * L; }   // kg
  if (k === 3) return (s.m / 1000) * g;                      // F_k = G
  if (k === 4) { const rho = 1030; return (s.M * 1000) / rho; } // m³
  return 1000 * s.V * cm3 * g;                               // G = ρ V g
};

S["fiz9-kaldirma-hava-hacim-ters-orta"] = (s) => {
  const k = s.kurgu, rhoH = 1.2;
  if (k === 1) return (s.dm / 1000) / rhoH / L;             // yer değiştiren hava kütlesi → L
  if (k === 2) return (s.F * 1000) / (rhoH * g);             // m³
  if (k === 3) return s.F / ((s.V * L) * g);                 // kg/m³
  if (k === 4) return s.F / (rhoH * g) / L;                  // L
  return s.F / (0.75 * g);                                   // m³
};

module.exports = S;
