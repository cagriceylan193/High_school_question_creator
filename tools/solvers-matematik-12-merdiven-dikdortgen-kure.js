// Matematik · blok merdiven, parabol altında dikdörtgen, küre ve silindir (questions/matematik-12-merdiven-dikdortgen-kure.js)
// için bağımsız çözümler: merdivende blokları basamak basamak sayarak (blok sayısından basamak bulmak için basamak ekleyerek);
// dikdörtgende genişliği ince adımlarla tarayıp en büyük alanı/çevreyi seçerek; hacimlerde kürenin ve silindirin kesitlerini
// ince dilimlere bölüp toplayarak (π = 3).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-12-blok-merdiven"] = (s) => {
  const kk = s.kurgu || 1;
  let top = 0;
  if (kk === 1) { for (let i = 1; i <= s.n; i++) top += i; return top; }
  if (kk === 2) { for (let i = 1; i <= s.n; i++) top += 2 * i - 1; return top; }
  if (kk === 3) { let n = 0; while (top < s.B) { n++; top += n; } return top === s.B ? n : NaN; }
  if (kk === 4) { for (let i = 1; i <= s.n; i++) for (let a = 0; a < i; a++) for (let b = 0; b < i; b++) top++; return top; }
  for (let i = 0; i < s.n; i++) top += s.a + i * s.d; return top;
};
// en büyüğü tara: önce kaba, sonra ince
const enBuyuk = (F, lo, hi) => {
  let bt = lo, bv = -Infinity;
  for (let i = 0; i <= 20000; i++) { const t = lo + ((hi - lo) * i) / 20000, v = F(t); if (v > bv) { bv = v; bt = t; } }
  const adim = (hi - lo) / 20000;
  for (let i = 0; i <= 20000; i++) { const t = bt - adim + (2 * adim * i) / 20000, v = F(t); if (v > bv) { bv = v; bt = t; } }
  return [bt, bv];
};
S["mat-12-parabol-dikdortgen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(enBuyuk((t) => 2 * t * (s.k - t * t), 0, Math.sqrt(s.k))[1]);
  if (kk === 2) return yuv(enBuyuk((t) => 2 * t * (s.k - t * t), 0, Math.sqrt(s.k))[0]);
  if (kk === 3) return yuv(enBuyuk((t) => 4 * t + 2 * (s.k - t * t), 0, Math.sqrt(s.k))[1]);
  if (kk === 4) return yuv(enBuyuk((t) => t * (s.a - t), 0, s.a)[1]);
  return yuv(2 * s.t * (s.k - s.t * s.t));
};
// dilimleme: kürenin hacmi = Σ π(r² − z²) dz ; silindir = Σ π r² dz
const PI = 3, N = 200000;
const kureH = (r) => { let v = 0; const dz = (2 * r) / N; for (let i = 0; i < N; i++) { const z = -r + (i + 0.5) * dz; v += PI * (r * r - z * z) * dz; } return v; };
const silH = (r, h) => { let v = 0; const dz = h / N; for (let i = 0; i < N; i++) v += PI * r * r * dz; return v; };
S["mat-12-kure-silindir"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(Math.round(kureH(s.r) * 1000) / 1000);
  if (kk === 2) return yuv(Math.round((silH(s.r, 2 * s.r) - kureH(s.r)) * 1000) / 1000);
  if (kk === 3) { // kürenin hacminden yarıçapı ara, sonra silindir
    let r = 0; for (let i = 1; i <= 20000; i++) { const rr = i / 1000; if (Math.abs(4 * rr * rr * rr - s.V) < Math.abs(4 * r * r * r - s.V)) r = rr; }
    return yuv(Math.round(silH(r, 2 * r) * 100) / 100);
  }
  if (kk === 4) { // yüzey: kuşakları topla (her kuşağın alanı 2πr·dz, Arşimet) yerine enlem halkaları
    let a = 0; const M = 200000, dt = Math.PI / M;
    for (let i = 0; i < M; i++) { const t = (i + 0.5) * dt; a += 2 * PI * s.r * Math.sin(t) * s.r * dt; }
    return yuv(Math.round(a * 1000) / 1000);
  }
  return yuv(Math.round((silH(s.r, 6 * s.r) - 3 * kureH(s.r)) * 1000) / 1000);
};
module.exports = S;
