// questions/fizik-*-aile51.js için bağımsız çözümler (K14, #116): şablon formüllerini kullanmaz; hareketi zaman adımlarıyla
// benzetir, bilinmeyeni ikiye bölmeyle (bisection) arar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const DT = 1e-5;

// ---- atış: yatay atış, düşüş h olana dek adım adım; {t, x, v} ----
function yatayUc(v0, h, g) {
  let y = 0, vy = 0, x = 0, t = 0;
  while (true) {
    const yn = y + vy * DT + 0.5 * g * DT * DT;
    if (yn >= h) { const k = (h - y) / (yn - y); t += DT * k; x += v0 * DT * k; vy += g * DT * k; return { t, x, v: Math.hypot(v0, vy) }; }
    y = yn; vy += g * DT; x += v0 * DT; t += DT;
  }
}
// verilen düşüşte x'e ulaştıran v0'ı ikiye bölmeyle bul
function hedefV0(h, x, g) { let a = 0, b = 500; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (yatayUc(m, h, g).x < x) a = m; else b = m; } return (a + b) / 2; }
S["yazili-atis-yatay-hedef-hizi"] = { parts: {
  0: (s) => yatayUc(1, s.h, s.g).t,
  1: (s) => hedefV0(s.h, s.x, s.g),
  2: (s) => yatayUc(hedefV0(s.h, s.x, s.g), s.h, s.g).v,
} };

// eğik atış: v0 ve metindeki sin/cos ile adım adım; aynı düzleme dönüş {T, R, H, vTepe (en küçük hız)}
function egikUc(v0, sn, c, g) {   // sn, c: metinde verilen sin θ, cos θ
  const vx = v0 * c; let vy = v0 * sn, y = 0, t = 0, H = 0, vmin = Math.hypot(vx, vy); const dt = 1e-4;
  while (true) {
    const yn = y + vy * dt - 0.5 * g * dt * dt, vyn = vy - g * dt;
    if (vy > 0 && vyn <= 0) { H = y + vy * vy / (2 * g); vmin = vx; }   // adım içinde tepe: düşey hız sıfırdan geçer
    if (yn < 0 && t > 0) { const k = y / (y - yn); t += dt * k; return { T: t, R: vx * t, H, vmin }; }
    y = yn; vy = vyn; t += dt;
  }
}
// moda göre ölçülen niceliği (R, T ya da H) veren v0'ı ikiye bölmeyle bul
function olcumV0(s) {
  const hedef = [s.R, s.T, s.H][s.mode], k = ["R", "T", "H"][s.mode]; let a = 0, b = 200;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (egikUc(m, s.sn, s.c, s.g)[k] < hedef) a = m; else b = m; }
  return (a + b) / 2;
}
S["yazili-atis-egik-olcumden-hiz"] = { parts: {
  0: (s) => olcumV0(s) * s.sn,
  1: (s) => olcumV0(s),
  2: (s) => egikUc(olcumV0(s), s.sn, s.c, s.g).vmin,
} };

// engel: genel atış adım adım (vx, vy, y0); d hizasındaki yükseklik ve yere iniş x'i
function genelUc(s) {
  let x = 0, y = s.y0, vy = s.vy, t = 0, yd = NaN; const dt = 1e-5;
  while (true) {
    const xn = x + s.vx * dt, yn = y + vy * dt - 0.5 * s.g * dt * dt;
    if (isNaN(yd) && xn >= s.d) { const k = (s.d - x) / (xn - x); yd = y + (yn - y) * k; var td = t + dt * k; }
    if (yn < 0 && t > 0) { const k = y / (y - yn); return { td, yd, xL: x + (xn - x) * k }; }
    x = xn; y = yn; vy -= s.g * dt; t += dt;
  }
}
S["yazili-atis-engel-ustunden"] = { parts: {
  0: (s) => genelUc(s).td,
  1: (s) => genelUc(s).yd - s.H,
  2: (s) => genelUc(s).xL - s.d,
} };

module.exports = S;
