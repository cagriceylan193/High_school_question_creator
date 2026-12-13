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

module.exports = S;
