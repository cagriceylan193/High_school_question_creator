// questions/fizik-aile14.js için bağımsız çözümler: şablonun formüllerini kullanmaz; küre dokunma/topraklama durum makinesiyle benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// küre durum makinesi: yükler {K, L, ...}; T(a, b) dokunma + ayırma; G(a) topraklama (bağlantı sonra kesilir)
const mak = (yuk) => {
  const y = { ...yuk };
  return {
    y,
    T(a, b) { const t = (y[a] + y[b]) / 2; y[a] = t; y[b] = t; return this; },
    G(a) { y[a] = 0; return this; },
  };
};

S["fiz10-kure-dokunma-sonra-topraklama"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mak({ K: s.a, L: s.b }).T("K", "L").G("K").y.L;
  if (k === 2) return mak({ K: -s.a, L: -s.b }).T("K", "L").G("L").y.K;
  if (k === 3) return mak({ K: s.a, L: -s.b }).T("K", "L").G("K").y.L;
  if (k === 4) return mak({ K: s.a, L: s.b, M: -s.c }).T("K", "L").G("M").y.L;
  return mak({ K: s.a, L: s.b, M: s.c }).G("L").T("K", "L").y.K;
};

// __SOLVERS__
module.exports = S;
