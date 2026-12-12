// questions/fizik-p31.js için bağımsız çözümler (K14 parti 21, issue #31): şablon formüllerini kullanmaz;
// alanı Biot–Savart sayısal integraliyle, ısıyı/yükü adım adım benzetimle hesaplar, bilinmeyeni bisection ile bulur.
"use strict";
const S = {};
const MU0 = 4e-7 * Math.PI;
const bis = (f, hedef, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
// Biot–Savart: sonsuz uzun düz tel; z = r·sinh(t) değişimiyle Simpson integrali (T = ±18); sonuç Tesla
function telB(I, r) {
  const n = 4000, T = 18, h = (2 * T) / n; let sum = 0;
  for (let i = 0; i <= n; i++) { const t = -T + i * h, w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; sum += w / (r * Math.cosh(t) ** 2); }
  return (MU0 * I / (4 * Math.PI)) * sum * h / 3;
}

// ---- 10 manyetizma: düz tel ters ----
S["fiz10-manyetizma-duz-tel-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bis((I) => telB(I, s.r / 100), s.B * 1e-6, 0, 1e4);        // A
  if (k === 2) return bis((r) => -telB(s.I, r), -s.B * 1e-6, 1e-4, 1e3);        // m (alan r ile azalır)
  if (k === 3) return bis((r) => -telB(s.I, r / 100), -s.B * 1e-6, 1e-6, 1e6);  // cm
  if (k === 4) return bis((I) => telB(I, s.r / 1000), s.B * 1e-6, 0, 1e4);       // A
  const I = s.q / s.t; return telB(I, s.r / 100) * 1e6;                          // μT
};

module.exports = S;
