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

// manyetizma: Biot–Savart yasasının sayısal integrali (μ₀ = 4π·10⁻⁷); tel θ ∈ (−90°, 90°) üzerinden toplanır.
const MU0 = 4 * Math.PI * 1e-7;
const telB = (I, d) => { const n = 4000, h = Math.PI / n; let t = 0; for (let i = 0; i < n; i++) { const th = -Math.PI / 2 + (i + 0.5) * h; t += Math.cos(th) * h; } return MU0 * I / (4 * Math.PI * d) * t; };
const kok = (fn, lo, hi) => { let flo = fn(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; };
S["fiz11-manyetizma-duz-tel-alan-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (telB(s.I2, s.d / 100) - telB(s.I1, s.d / 100)) * 1e6; // iki durumun farkı
  if (k === 2) return kok((I) => telB(I, s.d / 100) * 1e6 - s.B, 0, 1e4);
  if (k === 3) return kok((d) => telB(s.I, d / 100) * 1e6 - s.Bm, 1e-3, 1e3);
  if (k === 4) { const I = kok((I) => telB(I, s.d1 / 100) * 1e6 - s.B1, 0, 1e4); return telB(I, s.d2 / 100) * 1e6; }
  return telB(s.P / s.U, s.d / 100) * 1e6;
};

// vektör: kutupsal biçimde verilen vektörler bileşenlerle toplanır (açı derece, 0 = doğu, 90 = kuzey)
const vtop = (vs) => { let x = 0, y = 0; for (const [m, a] of vs) { x += m * Math.cos(a * Math.PI / 180); y += m * Math.sin(a * Math.PI / 180); } return Math.hypot(x, y); };
S["fiz11-vektor-olcekli-cizim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return vtop([[s.F1, 0], [s.F2, 90]]) / s.s;
  if (k === 2) return vtop([[s.a, 0], [s.b, -90]]) / s.s;
  if (k === 3) return vtop([[s.F1, 180], [s.F2, 0]]) / s.s;
  if (k === 4) return vtop([[s.F, 30], [s.F, 150]]) / s.s;
  return kok((w) => vtop([[s.v1, 90], [w, 0]]) / s.s - s.L, 0, 1e4);
};

module.exports = S;
