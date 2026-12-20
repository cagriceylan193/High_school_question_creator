// Bağımsız çözümler: questions/fizik-12-bhh.js (#222).
// BHH: hareket küçük zaman adımlarıyla benzetilir (x'' = −ω²x, yarı örtük Euler); istenen konuma ilk varış anı adımlar arasında
// doğrusal ara değerle bulunur. Kapalı T/12, T/6 … kesirleri kullanılmaz.
"use strict";
const S = {};
const r2 = (x) => Math.round(x * 100) / 100;
// x0, v0 (A = 1 birim), hedef x, ilk varış zamanı; yön: v işareti hedefe doğru
const varis = (T, x0, v0, hedef) => {
  const w = 2 * Math.PI / T, dt = T / 200000; let x = x0, v = v0, t = 0;
  for (let i = 0; i < 400000; i++) {
    const vn = v - w * w * x * dt, xn = x + vn * dt;
    if ((x - hedef) * (xn - hedef) <= 0 && xn !== x) return t + dt * (hedef - x) / (xn - x);
    x = xn; v = vn; t += dt;
  }
  return NaN;
};
const w0 = (T) => 2 * Math.PI / T;
S["fiz12-bhh-faz-zaman-kolay"] = (s) => {
  const k = s.kurgu, T = s.T;
  if (k === 1) return r2(varis(T, 0, w0(T), 0.5));
  if (k === 2) return r2(varis(T, 0, w0(T), Math.SQRT1_2));
  if (k === 3) return r2(varis(T, 0, w0(T), Math.sqrt(3) / 2));
  if (k === 4) return r2(varis(T, 1, 0, 0.5));
  // −A/2'den +A/2'ye: −A/2'de hız pozitif (|v| = ω√(1 − 1/4))
  return r2(varis(T, -0.5, w0(T) * Math.sqrt(0.75), 0.5));
};

// ters: periyot, benzetilen varış süresi ölçülen süreye eşitlenerek (ikiye bölme)
const tersT = (olc, f) => { let lo = 1e-4, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) < olc) lo = m; else hi = m; } return (lo + hi) / 2; };
const r1 = (x) => Math.round(x * 10) / 10;
S["fiz12-bhh-faz-periyot-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return r1(tersT(s.t, (T) => varis(T, 0, w0(T), 0.5)));
  if (k === 2) return r1(tersT(s.t, (T) => varis(T, 0, w0(T), Math.SQRT1_2)));
  if (k === 3) return r1(tersT(s.t, (T) => varis(T, 1, 0, 0.5)));
  return r1(tersT(s.t, (T) => varis(T, -0.5, w0(T) * Math.sqrt(0.75), 0.5)));
};
// periyot düzenekten (π² = 10 verisi: g = 10 = π² olduğu için 2π√(L/g) = 2√L) ; zaman benzetimle
const PI2 = 10;
S["fiz12-bhh-faz-duzenek-zor"] = (s) => {
  const k = s.kurgu; let T;
  if (k === 1) T = 2 * Math.sqrt(PI2 * s.L / 10);
  else if (k === 2) T = 2 * Math.sqrt(PI2 * s.m / s.k);
  else if (k === 3) T = 2 * Math.sqrt(PI2 * s.d / 10);
  else if (k === 4) T = s.tau / s.N;
  else T = 2 * Math.sqrt(PI2 * s.L / 1.6);
  T = r1(T);
  if (k === 3) return r2(varis(T, 0, w0(T), Math.sqrt(3) / 2));
  if (k === 5) return r2(varis(T, 1, 0, 0.5));
  return r2(varis(T, 0, w0(T), 0.5));
};
S["fiz12-bhh-faz-zaman-acik"] = { parts: { 0: (s) => r1(2 * Math.sqrt(PI2 * s.m / s.k)), 1: (s) => { const T = r1(2 * Math.sqrt(PI2 * s.m / s.k)); return r2(varis(T, 0, w0(T), 0.5)); } } };

module.exports = S;
