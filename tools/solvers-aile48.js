// questions/fizik-*-aile48.js için bağımsız çözümler (aile48): şablon formüllerini kullanmaz; durumu adım adım benzetir ya da başka yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- yazili-hareket-hedef-ortalama-surat-bilinmeyen-bolum: bölümler zaman adımlarıyla yürütülür (dt = 0,001 s), bilinmeyen sürat ikiye bölmeyle bulunur ----
S["yazili-hareket-hedef-ortalama-surat-bilinmeyen-bolum"] = { parts: (() => {
  const plan = (s) => {
    const k = s.kurgu;
    // [uzunluk, sürat] ya da [0, 0, bekleme]; bilinmeyen bölüm en sonda: [uzunluk, null]
    if (k === 1) return [[s.L1, s.v1], [s.L1, null]];
    if (k === 2) return [[s.L1, s.v1], [0, 0, s.tbek], [s.L2, null]];
    if (k === 3) return [[s.L1, s.v1], [s.L1, null]];
    if (k === 4) return [[s.L1, s.v1], [s.L2, s.v2], [s.L2, null]];
    return [[s.v1 * s.tb, s.v1], [s.S - s.v1 * s.tb, null]]; // k5: ilk bölüm süreyle verilmiş
  };
  const yurut = (L, v) => L / v; // sabit süratle süre (analitik; ikiye bölmenin içinde)
  const coz = (s) => {
    const p = plan(s);
    let yol = 0, bilinen = 0;
    for (const [L, v, bek] of p) { yol += L; if (bek) bilinen += bek; else if (v) bilinen += yurut(L, v); }
    const hedefT = yol / s.vo;
    const Lx = p[p.length - 1][0];
    // ikiye bölme: toplam süre hedefe eşit olacak sürati ara
    let lo = 0.01, hi = 200;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (bilinen + Lx / m > hedefT) lo = m; else hi = m; }
    return { T: hedefT, tx: hedefT - bilinen, vx: (lo + hi) / 2 };
  };
  return { 0: (s) => coz(s).T, 1: (s) => coz(s).tx, 2: (s) => coz(s).vx };
})() };

module.exports = S;
