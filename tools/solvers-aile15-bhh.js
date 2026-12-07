// questions/fizik-aile15-bhh.js için bağımsız çözümler (K14 parti 12, aile-15): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler. π = 3 kabulü yalnız xt-denklem kalıbında (metinde belirtilir).
"use strict";
const S = {};

// yay enerjisi: yayı x = 0'dan A'ya yavaşça germek için gereken iş (F = k·x kuvvetinin yol integrali, orta nokta toplamı)
S["fiz12-bhh-yay-enerji-kolay"] = (s) => {
  const A = s.A / 100, N = 20000; let W = 0;
  for (let i = 0; i < N; i++) { const x = (i + 0.5) * A / N; W += s.k * x * (A / N); }
  return W;
};

// sarkaç: küçük açıda θ'' = −(g/L)·θ denklemi hız-Verlet ile ilerletilir; ilk sıfır geçişi çeyrek periyottur → ω = (π/2)/t_çeyrek
S["fiz12-bhh-sarkac-acisal-frekans-kolay"] = (s) => {
  const c = s.g / s.L, dt = 1e-5; let x = 1e-3, v = 0, a = -c * x, t = 0;
  for (let i = 0; i < 4e7; i++) {
    const xn = x + v * dt + 0.5 * a * dt * dt, an = -c * xn, vn = v + 0.5 * (a + an) * dt;
    if (xn <= 0) { const tq = t + dt * x / (x - xn); return (Math.PI / 2) / tq; }
    x = xn; v = vn; a = an; t += dt;
  }
  return NaN;
};

// x(t) denklemi: frekans f = ω/(2·3) (π = 3 kabulü), periyot = 1/f; ayrıca faz 6 (= 2π) ilerleyene dek geçen süre taranır
S["fiz12-bhh-xt-denklem-kolay"] = (s) => {
  const f = s.w / (2 * 3); let t = 0; const dt = 1e-4;
  while (s.w * t < 2 * 3 - 1e-9) t += dt;       // faz ωt = 2π (π = 3) olana dek
  const tara = t, kesin = 1 / f;
  return Math.abs(tara - kesin) < 2e-4 ? kesin : NaN;
};

module.exports = S;
