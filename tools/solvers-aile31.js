// Bağımsız çözümler — aile-31 (#48). Kalıp formüllerini kopyalamaz: SI birimlerine (Pa, N, kg, m) çevirip hesaplar.
"use strict";
const S = {};
const g = 10;
const cm2 = 1e-4;

// ---- basınç ----
S["fiz9-basinc-birimler-donusum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.b * 1e5) / 1e3;              // bar → Pa → kPa
  if (k === 2) return (s.P * 100) / 1e3;               // hPa → Pa → kPa
  if (k === 3) return (s.A * 1e5) / 1e6; // atm (≈100 kPa) → Pa → MPa
  if (k === 4) return (s.n / cm2) / 1e3;                // N/cm² → N/m² → kPa
  return (s.M * 1e6) / 1e5;                             // MPa → Pa → bar
};

S["fiz9-basinc-katlari-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const F = 100; return (F / s.A2) / (F / s.A1); }                     // aynı ağırlık
  if (k === 2) { const rho = 1000; return (rho * g * s.h2) / (rho * g * s.h1); }
  if (k === 3) return (s.r2 * g * s.h) / (s.r1 * g * s.h);
  if (k === 4) return (s.GK / (s.AK * cm2)) / (s.GL / (s.AL * cm2));
  const h = 3, rho = 900; return (rho * g * h * s.A2) / (rho * g * h * s.A1);         // kuvvet = P·A
};

S["fiz9-basinc-lastik-yuk-kolay"] = (s) => {
  const k = s.kurgu;
  const Pa = (kPa) => kPa * 1e3;
  if (k === 1) return (4 * Pa(s.P) * s.A * cm2) / g;               // kg
  if (k === 2) return 2 * Pa(s.P) * s.A * cm2;                      // N
  if (k === 3) return (s.n * Pa(s.P) * s.A * cm2) / g / 1000;       // ton
  if (k === 4) return Pa(s.P) * s.A * cm2;                           // N
  return (s.M * 1e6 * s.A * cm2) / 1e3;                              // kN
};

module.exports = S;
