// questions/fizik-*-aile49.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// [[fiz11-elektrostatik-dokunma-kuvvet-orta
// -- elektrostatik (questions/fizik-elektrostatik-aile49.js): yükleri adım adım paylaştırıp SI'de Coulomb yasasıyla çözer --
const C49 = { k: 9e9, F: (q1, q2, r) => 9e9 * Math.abs(q1 * q2) / (r * r) };
const paylas = (qs, w) => { const T = qs.reduce((a, b) => a + b, 0), W = w.reduce((a, b) => a + b, 0); return w.map((x) => T * x / W); }; // ağırlıklı paylaşım
S["fiz11-elektrostatik-dokunma-kuvvet-orta"] = (s) => {
  const k = s.kurgu, uC = 1e-6;
  if (k === 1) { const [p, q] = paylas([s.a * uC, -s.b * uC], [1, 1]); return C49.F(p, q, s.r / 100); }
  if (k === 2) { let A = s.Q * uC, B = 0, C = 0; [A, B] = paylas([A, B], [1, 1]); [A, C] = paylas([A, C], [1, 1]); return C49.F(B, C, s.r / 100); }
  if (k === 3) { const [p, q] = paylas([s.a * uC, 0], [s.R, 2 * s.R]); return C49.F(p, q, s.r / 100); }
  if (k === 4) { const kure = s.q * uC; return C49.F(kure, s.Q * uC, s.d / 100); }                // tüm yük kabuğa geçer
  const q = -s.n * 1e10 * 1.6e-19, [p, r] = paylas([q, 0], [1, 1]);
  return C49.F(p, r, s.r / 100) * 1e6;                                                         // N → μN
};
// fiz11-elektrostatik-dokunma-kuvvet-orta]]

module.exports = S;
