// questions/fizik-*-aile46.js için bağımsız çözümler (K14 parti 43, #92): şablon formüllerini kullanmaz; hareketi/durumu
// zaman adımlarıyla benzetir ve bilinmeyenleri tarar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- atış: yere çarpana dek zaman adımlarıyla (dt = 1e-5 s); sonuç {T, x, v} ----
function uc(h, vx, vy, g) {
  const dt = 1e-5; let y = h, vyy = vy, x = 0, t = 0;
  while (true) {
    const yn = y + vyy * dt - 0.5 * g * dt * dt;
    if (yn <= 0 && t > 0) { const k = y / (y - yn); t += dt * k; x += vx * dt * k; vyy -= g * dt * k; break; }
    y = yn; vyy -= g * dt; x += vx * dt; t += dt;
    if (t > 1e3) break;
  }
  return { T: t, x, v: Math.hypot(vx, vyy) };
}
const atis = (i) => (s) => { const r = uc(s.h, s.vx, s.vy, s.g); return [r.T, r.x, r.v][i]; };
S["yazili-atis-baslangic-durumu"] = { parts: { 0: atis(0), 1: atis(1), 2: atis(2) } };
S["yazili-atis-hareketli-platform"] = { parts: { 0: atis(0), 1: atis(1), 2: atis(2) } };

module.exports = S;
