// questions/fizik-aile7.js için bağımsız çözümler: şablonun formüllerini kullanmaz; durumu benzetir / başka yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// yardımcı: sabit ivmeli düşmeyi (g = 10) zaman üzerinden ikili aramayla çöz; d metre alçalınca hız
const dusHiz = (d, v0) => { let lo = 0, hi = 100; for (let i = 0; i < 200; i++) { const t = (lo + hi) / 2; if (v0 * t + 5 * t * t < d) lo = t; else hi = t; } return v0 + 10 * ((lo + hi) / 2); };

S["fiz11-enerji-kaykay-hiz"] = (s) => {
  // bağımsız: enerji formülü yerine kinematik — d kadar alçalma süresini bul, v = v0 + g·t
  const k = s.kurgu;
  if (k === 1 || k === 4) return dusHiz(s.h, 0);
  if (k === 2) return dusHiz(s.R, 0);
  if (k === 3) return dusHiz(s.hA - s.hB, 0);
  return dusHiz(s.h, s.v0);
};


module.exports = S;
