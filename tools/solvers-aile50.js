// questions/fizik-*-aile50.js için bağımsız çözümler (#108): şablonun formüllerini kullanmaz; durumu benzetir ya da başka yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler. g = 10 m/s².
"use strict";
const S = {};
const G = 10;
// sabit g altında adım adım düşey hareket: başlangıç y0, düşey hız w (yukarı +), süre t → konum
const dusey = (y0, w, t) => { const n = 20000, h = t / n; let y = y0, u = w; for (let i = 0; i < n; i++) { const un = u - G * h; y += (u + un) / 2 * h; u = un; } return y; };

// atış: t anındaki yükseklik (benzetim)
S["fiz11-atis-anlik-yukseklik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dusey(0, s.v0 * s.sn, s.t); // metinde verilen sin değeri
  if (k === 2) return dusey(s.h, 0, s.t);
  if (k === 3) return dusey(0, s.v0, s.t);
  if (k === 4) return dusey(s.h, -s.v0 * 0.6, s.t); // aşağı yönlü düşey ilk hız
  return dusey(s.h0, s.v0 * 0.6, s.t);
};

module.exports = S;
