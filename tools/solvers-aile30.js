// Bağımsız çözümler — aile-30 (#47, açık uçlu 12 kalıp). Kalıp formüllerini kopyalamaz: hareketleri küçük zaman
// adımlarıyla benzetir, alanları/kökleri sayısal bulur. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- yazili-hareket-parcali-yolda-ortalama-surat: parçalar sırayla benzetilir (dt = 0,01 s) ----
S["yazili-hareket-parcali-yolda-ortalama-surat"] = { parts: (() => {
  const sim = (s) => {
    const k = s.kurgu, dt = 0.01;
    const parcalar = k === 2 ? [[s.L1, s.v1], [s.L1, s.v2], [s.L1, s.v3]] : k === 3 ? [[s.L1, s.v1], [s.L1, s.v2]] : k === 5 ? [[s.L1, s.v1], [0, 0, s.tb], [s.L2, s.v2]] : [[s.L1, s.v1], [k === 1 ? s.L1 : s.L2, s.v2]];
    let t = 0, yol = 0, ilk = NaN, i = 0;
    for (const [L, v, bek] of parcalar) {
      if (bek) { t += bek; i++; continue; }
      let n = 0; while (n * v * dt < L - 1e-9) n++; t += n * dt; yol += L; i++;
      if (isNaN(ilk)) ilk = t;
    }
    return { t, yol, ilk, yer: k === 3 ? 0 : yol };
  };
  return { 0: (s) => sim(s).ilk, 1: (s) => sim(s).t, 2: (s) => sim(s).yol / sim(s).t, 3: (s) => sim(s).yer / sim(s).t };
})() };

// ---- yazili-hareket-karsilasma-yetisme-iki-hareketli: konumlar zaman adımıyla ilerletilir ----
S["yazili-hareket-karsilasma-yetisme-iki-hareketli"] = { parts: (() => {
  const sim = (s) => {
    const k = s.kurgu, dt = 0.001, t0 = k === 4 ? s.t0 : 0, ayni = k === 5;
    let t = 0, xK = 0, xL = ayni ? s.d : s.d;
    while (true) {
      const tl = Math.max(0, t - t0); // L'nin hareket süresi
      xK = s.v1 * t; xL = ayni ? s.d + s.v2 * tl : s.d - s.v2 * tl;
      if (ayni ? xK >= xL : xK >= xL) break;
      t += dt;
    }
    return { tL: t - t0, xK, yolL: s.v2 * (t - t0), vg: ayni ? s.v1 - s.v2 : s.v1 + s.v2 };
  };
  return { 0: (s) => sim(s).vg, 1: (s) => sim(s).tL, 2: (s) => sim(s).xK, 3: (s) => sim(s).yolL };
})() };

module.exports = S;
