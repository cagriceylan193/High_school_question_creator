// Bağımsız çözümler: questions/fizik-12-dalga.js (#222).
// Doppler: dalga tepeleri zaman adımlarıyla izlenir. Kaynak T = 1/f aralıklarla tepe yayar; ardışık iki tepenin gözlemciye
// varış zamanları arasındaki fark ölçülen periyottur (gözlemci ve kaynak sabit hızla hareket eder, ses hızı 340 m/s).
"use strict";
const S = {};
const vs = 340;
// kaynak x_k(t) = xk0 + uk·t, gözlemci x_g(t) = xg0 + ug·t; tepe t0 anında x_k(t0)'dan iki yöne yayılır.
// Gözlemciye varış: |x_g(t) − x_k(t0)| = v·(t − t0) denkleminin çözümü (ikiye bölme).
const varis = (t0, xk0, uk, xg0, ug) => {
  const xe = xk0 + uk * t0; let lo = t0, hi = t0 + 1e4;
  const g = (t) => Math.abs(xg0 + ug * t - xe) - vs * (t - t0);
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
// duyulan frekans: kaynak 0'da, gözlemci +1000 m'de (yaklaşma yönü +x)
const duyulan = (f, uk, ug) => { const T = 1 / f, a = varis(0, 0, uk, 1000, ug), b = varis(T, 0, uk, 1000, ug); return 1 / (b - a); };
const R = (x) => Math.round(x);
S["fiz12-dalga-doppler-frekans-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return R(duyulan(s.f, s.vk, 0));
  if (k === 2) return R(duyulan(s.f, -s.vk, 0));
  if (k === 3) return R(duyulan(s.f, 0, -s.vg));
  return R(duyulan(s.f, s.u, -s.u));
};

// ters sorular: hız/frekans, duyulan frekans fonksiyonu tersine ikiye bölmeyle çevrilir
const kok = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-dalga-doppler-hiz-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return R(kok((u) => duyulan(s.f, u, 0) - s.fp, 0, 300));
  if (k === 2) return R(kok((u) => duyulan(s.f, -u, 0) - s.fp, 0, 300));
  if (k === 3) return R(kok((u) => duyulan(s.f, 0, -u) - s.fp, 0, 300));
  return R(kok((f0) => duyulan(f0, s.vk, 0) - s.fp, 1, 1e5));
};
S["fiz12-dalga-doppler-gecis-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { // yarasa → duvar (duran gözlemci) → yarasa (yaklaşan gözlemci); kHz
    const fd = duyulan(s.f * 1000, s.vb, 0);
    return R(duyulan(fd, 0, -s.vb) / 1000);
  }
  const u = kok((x) => duyulan(1000, x, 0) / duyulan(1000, -x, 0) - s.f1 / s.f2, 0, 300);
  if (k === 4) return R(kok((f0) => duyulan(f0, u, 0) - s.f1, 1, 1e5));
  return R(u);
};
S["fiz12-dalga-doppler-siren-acik"] = { parts: { 0: (s) => R(duyulan(s.f, s.vk, 0)), 1: (s) => R(duyulan(s.f, -s.vk, 0)) } };

module.exports = S;
