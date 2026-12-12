// questions/fizik-aile16-basinc.js için bağımsız çözümler: Pa ve N birimlerinde (SI) kuvvet dengesiyle hesaplanır.
"use strict";
const S = {};
const g = 10, P0 = 1e5;

S["fiz10-basinc-atmosfer-kuvvet"] = (s) => {
  const k = s.kurgu, cm2 = 1e-4;
  if (k === 1) return P0 * s.A * cm2;
  if (k === 2) return (P0 - s.Pi * 1e3) * s.A * cm2;
  if (k === 3) return s.F / P0 / cm2;
  if (k === 4) return (P0 - s.Pd * 1e3) * s.A;
  const alan = 3 * s.r * s.r * cm2; // π = 3
  return (P0 - s.Pi * 1e3) * alan;
};

S["yazili-basinc-atmosfer-net-kuvvet"] = (() => {
  const alan = (s) => s.kurgu === 3 ? s.Am : s.A * 1e-4;
  const Fd = (s) => s.Pd * 1e3 * alan(s), Fi = (s) => s.Pi * 1e3 * alan(s);
  return { parts: { 0: Fd, 1: Fi, 2: (s) => Math.abs(Fi(s) - Fd(s)) } };
})();

S["fiz10-basinc-piston-gaz"] = (s) => {
  const k = s.kurgu, A = (s.A || 1) * 1e-4;
  // pistonun dengesi: gazın itmesi = dış hava + (ağırlık ya da yay) ± ...; sonuç kPa
  if (k === 1) return (P0 * A + s.m * g) / A / 1e3;
  if (k === 2) return (P0 * A + 1000 * g * s.h * A) / A / 1e3;      // su sütunu: ρ g h (alan sadeleşir)
  if (k === 3) return (s.P * 1e3 - P0) * A;                           // el kuvveti = Δp · A (N)
  if (k === 4) return (P0 * A - s.m * g) / A / 1e3;
  return (P0 * A + s.F) / A / 1e3;
};

S["yazili-basinc-piston-gaz-denge"] = (() => {
  const A = (s) => s.A * 1e-4;
  const P = (s) => {
    const k = s.kurgu, p0 = s.P0 * 1e3;
    if (k === 2) return (p0 * A(s) - s.m * g) / A(s);
    if (k === 3) return (p0 * A(s) + s.F) / A(s);
    if (k === 4) return (p0 * A(s) + s.m * g + 1000 * g * (s.h / 100) * A(s)) / A(s);
    return (p0 * A(s) + s.m * g) / A(s);
  };
  return { parts: { 0: (s) => Math.abs(P(s) - s.P0 * 1e3) / 1e3, 1: (s) => P(s) / 1e3, 2: (s) => P(s) * A(s) } };
})();

S["fiz10-basinc-derinlik-grafik"] = (s) => {
  const k = s.kurgu;
  // grafik doğrusu iki noktadan eğimle çözülür (eğim = d g)
  if (k === 1) return (s.P1 * 1e3 - 0) / (s.h1 * g);
  if (k === 2) return s.rho * g * s.h / 1e3;                       // P = d g h, kPa
  if (k === 3) { const egimK = s.PK / s.h, egimL = s.PL / s.h; return s.rhoK * egimL / egimK; }
  if (k === 4) return (s.P1 - 100) * 1e3 / (s.h1 * g);
  return s.Px * 1e3 / (s.rho * g);
};

S["yazili-basinc-derinlik-grafik-sivilar"] = { parts: {
  0: (s) => (s.PK - s.PbK) * 1e3 / (s.h * g),
  1: (s) => (s.PL - s.PbL) * 1e3 / (s.h * g),
  2: (s) => s.PbK + (s.PK - s.PbK) / s.h * s.h2,
} };

module.exports = S;
