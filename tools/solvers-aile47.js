// questions/fizik-*-aile47.js için bağımsız çözümler (#99): şablonun formüllerini kullanmaz; durumu ayrı yoldan benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- dalga: derin ↔ sığ geçiş. Kaynağın frekansı veriden (Hz, periyot, sayım ya da süre ölçümü) bulunur;
// tepe, iki bölgeyi küçük adımlarla (bölgenin süratiyle) yürür.
const DS_veri = (s) => {
  let f, v1;
  if (s.kurgu === 1) { f = s.f; v1 = s.lam1 * f; }
  else if (s.kurgu === 2) { f = 1 / s.T; v1 = s.lam1 * f; }
  else if (s.kurgu === 3) { f = s.N / s.tt; v1 = s.lam1 * f; }
  else if (s.kurgu === 4) { const lam = s.D / (5 - 1); f = s.N / 60; v1 = lam * f; }
  else { v1 = s.L1 / s.t5; f = v1 / s.lam1; }
  return { f, v1 };
};
const DS_yuru = (s) => {
  const { v1 } = DS_veri(s), L = s.L1 + s.L2, dt = 1e-4 * L / Math.min(v1, s.v2);
  let x = 0, t = 0;
  while (x < L) { const v = x < s.L1 ? v1 : s.v2; const kalan = (x < s.L1 ? s.L1 : L) - x; if (v * dt >= kalan) { t += kalan / v; x += kalan; } else { x += v * dt; t += dt; } }
  return t;
};
S["yazili-dalga-derin-sig-gecis"] = {
  parts: {
    0: (s) => (s.kurgu === 5 ? DS_veri(s).f : DS_veri(s).v1),
    1: (s) => s.v2 * (1 / DS_veri(s).f),          // bir periyotta ikinci bölgede alınan yol
    2: (s) => DS_yuru(s),
  },
};

module.exports = S;
