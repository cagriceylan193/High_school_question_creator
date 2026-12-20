// Bağımsız çözümler: questions/fizik-12-cembersel.js (#222).
// Karşılaşma: iki cismin açıları küçük zaman adımlarıyla ilerletilir; göreli açının hedefe (2π ya da verilen ara) ilk ulaştığı an
// adımlar arasında doğrusal ara değerle bulunur. Ters sorularda bilinmeyen, benzetilen süre ölçülene eşitlenerek ikiye bölmeyle aranır.
"use strict";
const S = {};
const r = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const TAM = 2 * Math.PI;
// w1, w2: açısal hızlar (zıt yönde dolanan için w2 negatif). 1, 2'ye göre "hedef" kadar açı kazandığında buluşma.
const bulus = (w1, w2, hedef = TAM) => {
  const n = 4000, dt = hedef / Math.abs(w1 - w2) * 1.5 / n; let a1 = 0, a2 = 0, t = 0;
  for (let i = 0; i < n; i++) {
    const n1 = a1 + w1 * dt, n2 = a2 + w2 * dt, g = a1 - a2 - hedef, gn = n1 - n2 - hedef;
    if (g <= 0 && gn >= 0) return t + dt * (-g) / (gn - g);
    a1 = n1; a2 = n2; t += dt;
  }
  return NaN;
};
const W = (T) => TAM / T;
S["fiz12-cembersel-karsilasma-ayni-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return r(bulus(s.v1 / s.L * TAM, s.v2 / s.L * TAM), 1);
  return r(bulus(W(s.T1), W(s.T2)), k === 2 || k === 4 ? 2 : 1);
};
// ters sorular: bilinmeyen x için benzetilen buluşma süresi = ölçülen (ikiye bölme; f(x) − olc işaret değiştirir)
const kok = (olc, f, lo, hi) => { const g = (x) => f(x) - olc, glo = g(lo); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === (glo > 0)) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-cembersel-karsilasma-periyot-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(kok(s.t, (T1) => bulus(W(T1), W(s.T2)), s.T2 * 0.05, s.T2 * 0.999), 1);
  if (k === 2) return r(kok(s.t, (T2) => bulus(W(s.T1), -W(T2)), s.t * 1.001, 1e4), 1);
  if (k === 3) return r(kok(s.t, (T2) => bulus(W(s.T1), W(T2)), s.T1 * 1.0001, 1e3), 1);
  if (k === 4) return r(kok(s.S, (T) => bulus(W(1), W(T)), 1.0001, 1e3), 1);
  return r(kok(s.t, (v2) => bulus(s.v1 / s.L * TAM, v2 / s.L * TAM), 0, s.v1 * 0.9999), 1);
};
S["fiz12-cembersel-karsilasma-cozumle-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) {
    // iki bilinmeyen: T1'i tara, her T1 için T2'yi zıt yön ölçümünden bul, aynı yön ölçümü tutana kadar ikiye böl
    const T2den = (T1) => kok(s.to, (T2) => bulus(W(T1), -W(T2)), s.to * 1.0001, 1e5);
    const T1 = kok(s.ts, (T1) => bulus(W(T1), W(T2den(T1))), s.to * 1.01, 2 * s.to * 0.9999);
    return r(k === 1 ? T1 : T2den(T1), 1);
  }
  if (k === 3) {
    // benzetim: başlangıçtan sonraki tur bindirmeleri say
    const n = 200000, dt = s.tau / n, w1 = W(s.T1), w2 = W(s.T2); let a = 0, say = 0;
    for (let i = 0; i < n; i++) { const yeni = a + (w1 - w2) * dt; if (Math.floor(yeni / TAM) > Math.floor(a / TAM)) say++; a = yeni; }
    return say;
  }
  if (k === 4) return r(bulus(W(s.T1), W(s.T2), TAM / s.q), 1);
  // saat: yelkovan ve akrebin açıları (derece/dk); akrep başlangıçta 30·h derece önde
  return r(bulus(360 / 60, 360 / 720, 30 * s.h), 1);
};
S["fiz12-cembersel-karsilasma-acik"] = { parts: { 0: (s) => r(bulus(W(s.T1), W(s.T2)), 1), 1: (s) => r(bulus(W(s.T1), -W(s.T2)), 1) } };
module.exports = S;
