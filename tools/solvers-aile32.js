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

module.exports = S;
