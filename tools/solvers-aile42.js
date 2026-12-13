// questions/fizik-kuvvet-aile42.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR A ===== (11 kuvvet zor, 11 atış orta; B'nin bölümüne dokunulmaz)
// Bağımsız çözüm: iş–enerji teoremi ve itme–momentum ile (şablon kinematik/ivme formüllerini kullanmaz). g = 10 m/s².
const A_g = 10;
S["fiz11-kuvvet-iki-evre-durma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = (s.F - s.mu * s.m * A_g) * s.t1 / s.m; return 0.5 * s.m * v * v / (s.mu * s.m * A_g); } // itme: Δp = F_net·t; iş: f·d = ΔKE
  if (k === 2) return s.F * s.d1 / (s.mu * s.m * A_g);                       // F·d₁ = ½mv² = μmg·d
  if (k === 3) return s.mu * s.m * A_g * (s.d1 + s.d2) / s.d1;                // toplam iş = 0: F·d₁ − μmg(d₁ + d₂) = 0
  if (k === 4) { const v = (s.F - s.m * A_g) * s.t1 / s.m, h1 = v / 2 * s.t1; return s.F * h1 / (s.m * A_g); } // W_F = m·g·H
  return s.t1 + s.F1 * s.t1 / s.F2;                                           // F₁t₁ − F₂t₂ = 0 (toplam itme sıfır)
};
// ===== YAZAR A SON =====

// ===== YAZAR B ===== (questions/fizik-kuvvet9-aile42.js, questions/fizik-enerji-aile42.js): şablon formüllerini kullanmaz;
// bilinmeyeni ikiye bölmeyle arar ya da hareketi küçük zaman adımlarıyla benzetir.
const B = (() => {
  const g = 10;
  const kok = (fn, a, b) => { let fa = fn(a); for (let i = 0; i < 70; i++) { const m = (a + b) / 2, fm = fn(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
  // sabit ivmeli hareketi dt adımlarıyla benzet: dur(x, v, t) true olunca {x, v, t}
  const benzet = (a, v0, dur, dt = 1e-3) => { let x = 0, v = v0, t = 0; for (let i = 0; i < 5e6 && !dur(x, v, t); i++) { x += v * dt + a * dt * dt / 2; v += a * dt; t += dt; } return { x, v, t }; };
  return { g, kok, benzet };
})();
S["fiz9-kuvvet-dusey-net-kuvvet-zor"] = (s) => {
  const { g, kok, benzet } = B, k = s.kurgu;
  if (k === 1) return kok((T) => ((T - s.m * g) / s.m) * s.t - s.v, s.m * g, s.m * g * 10);
  if (k === 2) return kok((T) => benzet((T - s.m * g) / s.m, 0, (x) => x >= s.h).v - s.v, s.m * g + 1e-6, s.m * g * 3);
  if (k === 3) return kok((T) => { const a = (T - s.m * g) / s.m; return s.v / a - s.t; }, s.m * g * 1.0001, s.m * g * 5); // aşağı v, yukarı a: durma süresi
  if (k === 4) return benzet(s.F / s.m - g, 0, (x, v, t) => t >= s.t - 1e-9).x;
  return benzet(g - s.T / s.m, 0, (x) => x >= s.h).v;
};
S["fiz9-kuvvet-kutle-agirlik-zor"] = (s) => {
  const { g, kok, benzet } = B, k = s.kurgu;
  if (k === 1) { const m = kok((mm) => mm * 1.6 - s.GA, 0, 1e4); return (s.F - s.mu * m * g) / m; }
  if (k === 2) { const m = kok((mm) => mm * g - s.G, 0, 1e4); return kok((F) => F - s.mu * m * 1.6, 0, 1e5); }
  if (k === 3) { const m = kok((mm) => benzet(s.F / mm, 0, (x, v, t) => t >= s.t - 1e-9).v - s.v, 0.5, 500); return m * g; }
  if (k === 4) { const G = kok((GG) => s.mu * GG - s.F0, 0, 1e5), m = G / g; return benzet((s.F1 - s.mu * m * g) / m, 0, (x, v, t) => t >= s.t - 1e-9).v; }
  const m = kok((mm) => mm * 1.6 - s.GA, 0, 1e4); return kok((T) => (T - m * g) / m - s.a, 0, 1e5);
};
S["fiz9-kuvvet-kayarak-durma-zor"] = (s) => {
  const { g, kok, benzet } = B, k = s.kurgu, dur = (x, v) => v <= 0;
  if (k === 1) { const r = benzet(-s.mu1 * g, s.v0, (x) => x >= s.d1); return benzet(-s.mu2 * g, r.v, dur).x; }
  if (k === 2) return s.v * s.tr + benzet(-s.mu * g, s.v, dur).x;
  if (k === 3) { const f = s.F0; return benzet(-f / s.m, s.v, dur).x; }
  if (k === 4) return kok((mu) => benzet(-mu * g, 2 * s.d / s.t, dur).t - s.t, 0.001, 2); // v0 ortalama sürat tanımından, μ süre koşulundan
  const mu = kok((m) => benzet(-m * g, s.v1, dur).x - s.d1, 0.01, 5);
  return benzet(-mu * g, s.v2, dur).x;
};

module.exports = S;
