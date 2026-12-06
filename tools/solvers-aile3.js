// questions/fizik-aile3.js için bağımsız çözümler (tools/iskelet.js, 2026-12-06): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz11-hareket-ivmeli-hiz"] = (s) => {
  // bağımsız: ivmeyi küçük zaman adımlarıyla toplayarak hız (k2: ivme hareketin tersine)
  const dt = 1e-3, n = Math.round(s.t / dt), a = s.kurgu === 2 ? -s.a : s.a;
  let v = s.kurgu === 3 ? 0 : s.v0;
  for (let i = 0; i < n; i++) v += a * dt;
  return v;
};

module.exports = S;
