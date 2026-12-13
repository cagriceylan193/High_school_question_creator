// questions/fizik-tork-aile32.js, fizik-enerji-aile32.js için bağımsız çözümler (#49, aile-32): şablonların kapalı formüllerini kullanmaz;
// torkları konumlardan toplar, enerjiyi adım adım izler. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;
// f(x) artarken işaret değiştiren kökü ikiye bölmeyle bulur
const kok = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

// kenara göre net tork (sağ/aşağı +): tahta ağırlığı L/2'de, kenar L − s'de, yük ucunda
S["fiz11-tork-tasma-tahta-orta"] = (s) => {
  if (s.kurgu >= 4) return kok((M) => M * g * (s.L / 2 - (s.L - s.s)) + s.m * g * (s.L - (s.L - s.s)), 0, 1e5); // kurgu 4-5: tahta kütlesi bilinmiyor
  const kenar = s.L - s.s;
  return kok((m) => s.M * g * (s.L / 2 - kenar) + m * g * (s.L - kenar), 0, 1e5);
};
// sol uçtaki cisim x = 0, tahta merkezi L/2, kenar a'da; kişi kenardan y ötede (x = a + y)
S["fiz11-tork-tasma-tahta-zor"] = (s) => {
  if (s.kurgu >= 4) return kok((m1) => m1 * g * (0 - s.a) + s.M * g * (s.L / 2 - s.a) + s.m2 * g * (s.L - s.a), 0, 1e5); // kişi uçta, m1 aranır
  return kok((y) => s.m1 * g * (0 - s.a) + s.M * g * (s.L / 2 - s.a) + s.m2 * g * y, 0, s.L) ;
};

// Kaldıraç: dayanak x = 0; her kurguda kuvvetlerin konumu dayanaktan işaretli verilir (+ saat yönü etkisi), net tork = 0 kökü R'dir.
const KTIP = [1, 2, 3, 1, 3];
S["fiz11-tork-kaldirac-turu-orta"] = (s) => {
  const tip = KTIP[s.kurgu - 1];
  // [F'nin dayanaktan uzaklığı, R'nin dayanaktan uzaklığı]; F bir yanı döndürür, R ters yanı (ceviz/boncuk/balık direnci)
  const xF = tip === 1 ? s.l - s.a : tip === 2 ? s.l : s.a;
  const xR = tip === 1 ? s.a : tip === 2 ? s.a : s.l;
  return kok((R) => s.F * xF - R * xR, 0, 1e6);
};
// iki kaldıraç: önce P, sonra R aranır
S["fiz11-tork-kaldirac-zinciri-zor"] = (s) => {
  if (s.kurgu >= 4) { const P = kok((p) => p * s.d2 - s.R * s.e2, 0, 1e8); return kok((F) => F * s.d1 - P * s.e1, 0, 1e8); } // R verilmiş, F aranır
  const P = kok((p) => s.F * s.d1 - p * s.e1, 0, 1e7);
  return kok((R) => P * s.d2 - R * s.e2, 0, 1e8);
};
// çıkrık: tambur yarıçapı r, kol R; F·R = W·r
S["fiz11-tork-cikrik-orta"] = (s) => s.kurgu >= 4 ? kok((F) => F * s.R - s.m * g * s.r, 0, 1e7) : kok((m) => s.F * s.R - m * g * s.r, 0, 1e6);
S["fiz11-tork-cikrik-zor"] = (s) => {
  if (s.kurgu >= 4) return kok((m) => s.F * s.R - (m + s.lam * s.ell) * g * s.r, 0, 1e6); // F verilmiş, yük kütlesi aranır
  const W = (s.m + s.lam * s.ell) * g; // kova + sarkan ip
  return kok((F) => F * s.R - W * s.r, 0, 1e7);
};

// kazık: cisim v = √(2·g·h) hızıyla çarpar; d yolunda durması için gereken sabit F (yavaşlama a = (F − m·g)/m) ikiye bölmeyle aranır.
S["fiz10-enerji-kazik-cakma-zor"] = (s) => {
  if (s.kurgu === 4) return kok((h) => s.m * g * (h + s.d) - s.F * s.d, 0, 1e4); // F ve d verilmiş: yükseklik aranır
  if (s.kurgu === 5) return kok((d) => s.m * g * (s.h + d) - s.F * d, 1e-9, 100); // F ve h verilmiş: batma aranır
  const v2 = 2 * g * s.h;
  return kok((F) => v2 - 2 * ((F - s.m * g) / s.m) * s.d, s.m * g, 1e9);
};
// pompa: zaman adım adım ilerletilir; yararlı enerji η·P·t, m·g·h değerine ulaşana dek.
S["fiz10-enerji-su-pompasi-zor"] = (s) => s.kurgu === 4 ? kok((P) => s.eta * P * s.t - s.V * g * s.h, 0, 1e9) : s.kurgu === 5 ? kok((e) => e * s.P * s.t - s.V * g * s.h, 0, 1e6) * 100 : kok((t) => s.eta * s.P * t - s.V * g * s.h, 0, 1e7);
// zıplayan top: her çarpışma sonrası enerji oranı sabit; E₀ = m·g·h₀, E₁ = m·g·h₁, E₂ = E₁·(E₁/E₀); ΔE₂ = E₁ − E₂
S["fiz10-enerji-ziplayan-top-zor"] = (s) => {
  if (s.kurgu === 4) { const E0 = g * s.h0, E1 = g * s.h1; return E1 * (E1 / E0) / g; } // m = 1: 2. sıçrama yüksekliği
  if (s.kurgu === 5) return kok((h1) => { const E0 = g * s.h0, E1 = g * h1; return E1 * (E1 / E0) - g * s.h2; }, 0, s.h0); // E2 = E1²/E0 verilmiş
  const E0 = s.m * g * s.h0, E1 = s.m * g * s.h1, E2 = E1 * (E1 / E0);
  return E1 - E2;
};

// looping: k1,k2 tepe hızı → h; k3 h → tepe hızı; k4 tepede yol kuvveti; k5 kopmama sınırı. Hepsi enerji dengesi + merkezcil kuvvet ile ayrı ayrı kurulur.
S["fiz11-enerji-looping-orta"] = (s) => {
  const k = s.kurgu;
  if (k <= 2) return kok((h) => g * h - (0.5 * s.v * s.v + g * 2 * s.R), 0, 1e4);
  if (k === 3) return Math.sqrt(kok((v2) => g * s.h - (0.5 * v2 + g * 2 * s.R), 0, 1e6));
  if (k === 4) { const v2 = kok((x) => g * s.h - (0.5 * x + g * 2 * s.R), 0, 1e6); return s.m * v2 / s.R - s.m * g; }
  // k5: tepede N = 0 → v² = gR; yükseklik enerji dengesinden
  return kok((h) => g * h - (0.5 * g * s.R + g * 2 * s.R), 0, 1e4);
};
// yokuş: sabit hızda net kuvvet 0. k1,k2 hız; k3 güç; k4 sinα; k5 iniş gücü.
S["fiz11-enerji-yokus-guc-orta"] = (s) => {
  const k = s.kurgu;
  if (k <= 2) { const F = s.m * g * s.sn + s.f; return kok((v) => F * v - s.P, 0, 1e6); }
  if (k === 3) { const F = s.m * g * s.sn + s.f; return F * s.v; }
  if (k === 4) return kok((sn) => s.m * g * sn + s.f - s.P / s.v, 0, 1);
  return (s.f - s.m * g * s.sn) * s.v;
};
// türbin: 0,5·ρ·A·v³·η = P; v ikiye bölmeyle aranır (v³ monoton).
S["fiz11-enerji-akiskan-turbin-orta"] = (s) => s.kurgu === 4 ? kok((A) => 0.5 * s.rho * A * s.v * s.v * s.v * s.eta - s.P, 0, 1e6) : s.kurgu === 5 ? 100 * kok((e) => 0.5 * s.rho * s.A * s.v * s.v * s.v * e - s.P, 0, 10) : kok((v) => 0.5 * s.rho * s.A * v * v * v * s.eta - s.P, 0, 1e4);

module.exports = S;
