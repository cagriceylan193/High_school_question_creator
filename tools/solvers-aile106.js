// questions/fizik-manyetizma-aile106.js için bağımsız çözümler (#182): şablonun formüllerini kullanmaz.
// Alan μ0·I / (2π·r) ile SI birimlerinde, kuvvet sonlu telin küçük parçalarına etki eden I·dl·B toplamıyla bulunur.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const MU0 = 4 * Math.PI * 1e-7;
const alan = (I, r) => (MU0 * I) / (2 * Math.PI * r);                    // T
const kuvvet = (I1, I2, r, L) => { let F = 0; const n = 1000; for (let i = 0; i < n; i++) F += I2 * (L / n) * alan(I1, r); return F; }; // N
const akimlar = (s) => (s.kurgu === 1 || s.kurgu === 4 ? [s.I1, s.I2] : [s.I, s.I]);
const F0 = (s) => { const [a, b] = akimlar(s); return kuvvet(a, b, s.d / 100, s.L); };

S["yazili-manyetizma-paralel-tel-kuvvet"] = {
  parts: {
    0: (s) => alan(akimlar(s)[0], s.d / 100) * 1e6,                     // μT
    1: (s) => (s.kurgu === 5 ? F0(s) : F0(s) * 1000),                   // k5 N, öbürleri mN
    2: (s) => {
      const [a, b] = akimlar(s);
      if (s.kurgu === 1) return kuvvet(3 * a, b, 2 * s.d / 100, s.L) * 1000;     // mN
      if (s.kurgu === 2) return kuvvet(a, b, s.dp / 100, s.L) * 1000;            // mN
      if (s.kurgu === 3) { let d = s.d; while (kuvvet(a, b, d / 100, s.L) > F0(s) / 4 + 1e-12) d += 0.01; return d; } // cm
      if (s.kurgu === 4) return (s.m / 1000) * 10 / (alan(a, s.d / 100) * s.L);  // A
      return kuvvet(10 * a, 10 * b, s.d / 100, s.L);                             // N
    },
  },
};
module.exports = S;
