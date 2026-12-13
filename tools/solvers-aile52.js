// questions/fizik-*-aile52.js için bağımsız çözümler (K14 parti 52, #117): şablon formüllerini kullanmaz; hareketi/durumu
// zaman adımlarıyla benzetir, bilinmeyenleri ikiye bölmeyle tarar ya da kuvvet/tork dengesini ayrı yoldan kurar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- ortak: ikiye bölme (f artan ya da azalan, işaret değişimi [lo, hi] içinde) ----
function kok(fn, lo, hi) {
  let flo = fn(lo);
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; }
  return (lo + hi) / 2;
}

// ---- hareket: iki işaret arası. ivme adayı a için A'dan başlayıp d yolunu adım adım koş; {v (B'deki hız), t, vm (d/2'deki hız)} ----
function kos(vA, a, d) {
  const N = 4000, dt0 = 4 * d / Math.max(vA, 1e-9) / N;
  let x = 0, v = vA, t = 0, vm = null;
  for (let i = 0; i < 50 * N && x < d; i++) {
    const dt = dt0, xn = x + v * dt + 0.5 * a * dt * dt;
    if (vm === null && xn >= d / 2) { const k = (d / 2 - x) / (xn - x); vm = v + a * dt * k; }
    if (xn >= d) { const k = (d - x) / (xn - x); t += dt * k; v += a * dt * k; x = d; break; }
    x = xn; v += a * dt; t += dt;
    if (v <= 0) return { v: 0, t: Infinity, vm: vm || 0 };
  }
  return { v, t, vm };
}
function isaret(s) {
  const a = kok((a) => kos(s.vA, a, s.d).v - s.vB, -s.vA * s.vA / (2 * s.d) + 1e-9, 4 * (s.vB * s.vB) / s.d + 1);
  return { a: Math.abs(a), ...kos(s.vA, a, s.d) };
}
S["yazili-hareket-iki-isaret-arasi"] = { parts: {
  0: (s) => isaret(s).a,
  1: (s) => isaret(s).t,
  2: (s) => isaret(s).vm,
} };

module.exports = S;
