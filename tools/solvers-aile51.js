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

module.exports = S;
