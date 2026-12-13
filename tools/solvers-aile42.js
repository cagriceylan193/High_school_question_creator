// questions/fizik-kuvvet-aile42.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR A ===== (11 kuvvet zor, 11 atış orta; B'nin bölümüne dokunulmaz)
// Bağımsız çözüm: iş–enerji teoremi, itme–momentum ve ikiye bölme ile (şablonun ivme/kinematik formüllerini kullanmaz). g = 10 m/s².
const A_g = 10;
function A_kok(fn, lo, hi) { let flo = fn(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; }
S["fiz11-kuvvet-ayrilma-sonrasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const KE = (s.m2 - s.mu * s.m1) * A_g * s.h, v2 = 2 * KE / (s.m1 + s.m2); return 0.5 * s.m1 * v2 / (s.mu * s.m1 * A_g); } // sistemin işi → kinetik enerji; sürtünmenin işi
  if (k === 2) { const v2 = 2 * (s.m1 - s.m2) * A_g * s.h / (s.m1 + s.m2); return s.h + 0.5 * s.m2 * v2 / (s.m2 * A_g); } // ½m₂v² = m₂g·Δh
  if (k === 3) { const sn = s.s === 1 ? Math.sin(Math.PI / 6) : 0.6, v2 = 2 * (s.m2 - s.m1 * sn) * A_g * s.h / (s.m1 + s.m2); return v2 / (2 * A_g * sn); }
  if (k === 4) { const m = s.m, T = s.T, v = (T - m * A_g) * s.t1 / m, h = v * s.t1 / 2; return A_kok((t) => h + v * t - 0.5 * A_g * t * t, 1e-9, 100); } // itme; ortalama hız; düşüş kökü
  const sn = s.s === 1 ? 0.5 : 0.6, v = (s.F - s.m * A_g * sn) * s.t1 / s.m; return 2 * s.m * v / (s.m * A_g * sn); // itme: m·Δv = (m g sinα)·t
};
// ivmeli araç: cismin denge/sınır koşulu ikiye bölmeyle aranır (a bilinmeyen), sonra araç için iş/itme
S["fiz11-kuvvet-ivmeli-arac-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const th = Math.atan(s.tq), T = A_g / Math.cos(th), a = T * Math.sin(th); return s.M * a + s.f; } // birim kütleli sarkaç: T cosθ = g
  if (k === 2) { const a = A_kok((a) => s.mu * s.m * a - s.m * A_g, 0, 1000); return (s.M + s.m) * a; }       // μ·N = m·g sınırı
  if (k === 3) { const a = A_kok((a) => s.mu * A_g * 0.8 - (A_g * 0.6 + a), 0, 100); return s.v / a; }         // gereken sürtünme = en büyük statik
  if (k === 4) return 0.5 * s.m * s.v0 * s.v0 / s.d;                                                            // kemerin işi = yolcunun kinetik enerjisi
  const al = Math.atan(s.tq), N = A_g / Math.cos(al); return N * Math.sin(al) * s.t;                               // itme: m·v = N sinα·t (m = 1)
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

S["fiz10-enerji-guc-sure-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz10-enerji-kinetik-oran-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz10-enerji-mekanik-toplam-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
