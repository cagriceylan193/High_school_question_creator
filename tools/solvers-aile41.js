// questions/fizik-basinc-aile41.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz11-momentum-etkilesim-kuvveti-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-momentum-yay-sikisma-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

// ===== YAZAR A ===== (momentum ve optik kalıpları; B'nin bölümüne dokunulmaz)
// Bağımsız çözüm: çarpışma kısa süreli yapışkan (sönümlü) temas kuvvetiyle, yükselme/düşme küçük zaman adımlarıyla benzetilir;
// ters sorular ikiye bölmeyle çözülür. Şablon formülleri kullanılmaz.
const A_DT = 1e-4;
function A_kok(fn, lo, hi) { let flo = fn(lo); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; }
// yapışkan çarpışma: göreli hızı sönümleyen iç kuvvet (eşit-zıt); göreli hız sıfırlanınca ortak hız
function A_yapis(m1, v1, m2, v2) { const c = 50 * Math.min(m1, m2), dt = 1e-3; for (let i = 0; i < 200000 && Math.abs(v1 - v2) > 1e-12; i++) { const F = c * (v1 - v2); v1 -= F / m1 * dt; v2 += F / m2 * dt; } return (v1 + v2) / 2; }
// düşey yükselme: v hızıyla yukarı, g ile yavaşlayarak durana kadar
function A_yuksel(v, g = 10) { let y = 0; while (v > 0) { y += v * A_DT - 0.5 * g * A_DT * A_DT; v -= g * A_DT; } return y; }
const A_hizDen = (h) => A_kok((v) => A_yuksel(v) - h, 0, 40);
S["fiz11-momentum-carpisma-rampa-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 100 * A_yuksel(A_yapis(s.m, s.u, s.M, 0));
  if (k === 2) return 100 * A_yuksel(A_yapis(s.m1, s.v1, s.m2, -s.v2));
  if (k === 3) { const V = A_hizDen(s.hc / 100); return A_kok((u) => A_yapis(s.m, u, s.M, 0) - V, 0, 1000); }
  if (k === 4) return A_yapis(s.m1, A_hizDen(s.h), s.M, 0);
  return 100 * A_yuksel(A_yapis(s.mA, A_hizDen(s.hc / 100), s.mB, 0));
};
// ===== YAZAR A SON =====

// ===== YAZAR B ===== (madde ve basınç kalıpları; A'nın bölümüne dokunulmaz)
const B_g = 10;
// hidrolik: bağlantı borusunun tabanındaki (referans) basıncı iki koldan ayrı ayrı yazıp eşitler; ters soruda ikiye bölme.
function B_kok(fn, lo, hi) { let flo = fn(lo); for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; }
S["fiz10-basinc-hidrolik-seviye-farki-zor"] = (s) => {
  const k = s.kurgu, cm2 = 1e-4, zB = 3; // zB: büyük pistonun tabandan yüksekliği (m), keyfî referans
  const tabanBasinci = (F, A, rho, z) => F / A + rho * B_g * z;          // piston üstü kuvvet + sıvı sütunu
  if (k === 1) { const PB = tabanBasinci(s.M * B_g, s.A2 * cm2, 800, zB); return (PB - 800 * B_g * (zB + s.h)) * s.A1 * cm2; }
  if (k === 2) { const PB = tabanBasinci(s.M * B_g, s.A2 * cm2, 900, zB); return (PB - 900 * B_g * zB) * s.A1 * cm2 - s.m1 * B_g; }
  if (k === 3) { const fark = (h) => tabanBasinci(s.m1 * B_g, 20 * cm2, 1000, zB - h) - tabanBasinci(s.m2 * B_g, 100 * cm2, 1000, zB); return 100 * B_kok(fark, 0, zB); }
  if (k === 4) { const PB = tabanBasinci(s.F1, s.A1 * cm2, 900, zB); return (PB - 900 * B_g * (zB + s.h)) * s.A2 / B_g; }
  const PB = tabanBasinci(s.M * B_g / 2, s.A2 * cm2, 900, zB); return (PB - 900 * B_g * zB) * s.A1 * cm2;
};
// ===== YAZAR B SON =====

module.exports = S;
