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

// ---- elektrostatik: SI birimleriyle vektörel Coulomb toplamı (doğru üzerinde, x ekseni) ----
const K = 9e9;
function kuvvetler(s) {
  const q1 = s.q1 * 1e-6, q2 = s.q2 * 1e-6, q3 = s.q3 * 1e-6, x3 = s.xp / 100, x2 = s.d / 100;
  const f = (qi, xi) => K * qi * q3 * (x3 - xi) / Math.pow(Math.abs(x3 - xi), 3);   // x yönünde işaretli
  return { f1: f(q1, 0), f2: f(q2, x2) };
}
S["yazili-elektrostatik-dogrusal-uc-yuk"] = { parts: {
  0: (s) => Math.abs(kuvvetler(s).f1),
  1: (s) => Math.abs(kuvvetler(s).f2),
  2: (s) => { const k = kuvvetler(s); return Math.abs(k.f1 + k.f2); },
} };
// ipte asılı küre: denge bileşenlerinden (T·cosθ = mg, T·sinθ = F) ve yükün kaynağından
S["yazili-elektrostatik-asili-kure"] = { parts: {
  0: (s) => { const th = Math.atan(s.t); return (s.m * 1e-3 * 10 / Math.cos(th)) * Math.sin(th); },
  1: (s) => { const th = Math.atan(s.t); return s.m * 1e-3 * 10 / Math.cos(th); },
  2: (s) => {
    const th = Math.atan(s.t), F = (s.m * 1e-3 * 10 / Math.cos(th)) * Math.sin(th);
    if (s.mode === 0) return F * Math.pow(s.r / 100, 2) / (K * s.q2 * 1e-6) * 1e6;
    if (s.mode === 1) { const r = 2 * (s.L / 100) * Math.sin(th); return Math.sqrt(F * r * r / K) * 1e6; }
    return F / (s.Ek * 1e3) * 1e6;
  },
} };

module.exports = S;
