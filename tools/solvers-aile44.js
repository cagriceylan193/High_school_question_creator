// questions/fizik-*-aile44.js için bağımsız çözümler (K14 parti 41, issue #87): SI birimlerinde, şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};
const g = 10;

// ---- 9 kaldırma: ipli batık cisim (SI: kg, m³, N) ----
const tamBatik = (s, rho) => { const Fk = rho * 1000 * (s.V * 1e-6) * g, G = s.m * 1e-3 * g; return { Fk, G }; };
const kuvvetler = (s) => { const rho = { 1: 1, 2: 1, 3: 1.2, 4: 0.8, 5: 0.8 }[s.kurgu]; return tamBatik(s, rho); };
S["yazili-kaldirma-ipli-batik-gerilme"] = { parts: {
  0: (s) => kuvvetler(s).Fk,
  1: (s) => { const { Fk, G } = kuvvetler(s); return Math.abs(Fk - G); },
} };

module.exports = S;
