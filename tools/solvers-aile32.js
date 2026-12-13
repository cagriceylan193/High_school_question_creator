// questions/fizik-tork-aile32.js, fizik-enerji-aile32.js için bağımsız çözümler (#49, aile-32): şablonların kapalı formüllerini kullanmaz;
// torkları konumlardan toplar, enerjiyi adım adım izler. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;
// f(x) artarken işaret değiştiren kökü ikiye bölmeyle bulur
const kok = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

// kenara göre net tork (sağ/aşağı +): tahta ağırlığı L/2'de, kenar L − s'de, yük ucunda
S["fiz11-tork-tasma-tahta-orta"] = (s) => {
  const kenar = s.L - s.s;
  return kok((m) => s.M * g * (s.L / 2 - kenar) + m * g * (s.L - kenar), 0, 1e5);
};
// sol uçtaki cisim x = 0, tahta merkezi L/2, kenar a'da; kişi kenardan y ötede (x = a + y)
S["fiz11-tork-tasma-tahta-zor"] = (s) => {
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
  const P = kok((p) => s.F * s.d1 - p * s.e1, 0, 1e7);
  return kok((R) => P * s.d2 - R * s.e2, 0, 1e8);
};
// çıkrık: tambur yarıçapı r, kol R; F·R = W·r
S["fiz11-tork-cikrik-orta"] = (s) => kok((m) => s.F * s.R - m * g * s.r, 0, 1e6);
S["fiz11-tork-cikrik-zor"] = (s) => {
  const W = (s.m + s.lam * s.ell) * g; // kova + sarkan ip
  return kok((F) => F * s.R - W * s.r, 0, 1e7);
};

// kazık: cisim v = √(2·g·h) hızıyla çarpar; d yolunda durması için gereken sabit F (yavaşlama a = (F − m·g)/m) ikiye bölmeyle aranır.
S["fiz10-enerji-kazik-cakma-zor"] = (s) => {
  const v2 = 2 * g * s.h;
  return kok((F) => v2 - 2 * ((F - s.m * g) / s.m) * s.d, s.m * g, 1e9);
};
// pompa: zaman adım adım ilerletilir; yararlı enerji η·P·t, m·g·h değerine ulaşana dek.
S["fiz10-enerji-su-pompasi-zor"] = (s) => kok((t) => s.eta * s.P * t - s.V * g * s.h, 0, 1e7);
// zıplayan top: her çarpışma sonrası enerji oranı sabit; E₀ = m·g·h₀, E₁ = m·g·h₁, E₂ = E₁·(E₁/E₀); ΔE₂ = E₁ − E₂
S["fiz10-enerji-ziplayan-top-zor"] = (s) => {
  const E0 = s.m * g * s.h0, E1 = s.m * g * s.h1, E2 = E1 * (E1 / E0);
  return E1 - E2;
};

// looping: tepe noktasında enerji (kinetik + 2R yükseklik) başlangıç yüksekliğine eşit; h ikiye bölmeyle (enerji dengesi) aranır.
S["fiz11-enerji-looping-orta"] = (s) => kok((h) => g * h - (0.5 * s.v * s.v + g * 2 * s.R), 0, 1e4);
// yokuş: sabit hızda net kuvvet 0 → çekme kuvveti = bileşen + sürtünme; P(v) = F·v, hedef P'ye eşitlenene dek v aranır.
S["fiz11-enerji-yokus-guc-orta"] = (s) => {
  const F = s.m * g * s.sn + s.f; // sinα dik üçgenle: karşı/hipotenüs → bileşen m·g·sinα
  return kok((v) => F * v - s.P, 0, 1e6);
};
// türbin: 0,5·ρ·A·v³·η = P; v ikiye bölmeyle aranır (v³ monoton).
S["fiz11-enerji-akiskan-turbin-orta"] = (s) => kok((v) => 0.5 * s.rho * s.A * v * v * v * s.eta - s.P, 0, 1e4);

module.exports = S;
