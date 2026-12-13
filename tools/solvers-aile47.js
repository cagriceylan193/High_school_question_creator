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

// ---- dalga: atma yansıma/iletim. Atmalar küçük zaman adımlarıyla yürütülür; uçta/eklemde yön ve sürat ortama göre değişir.
const AT = (s) => {
  const k = s.kurgu, dt = 1e-5;
  if (k === 1 || k === 2) {           // eklem x = d (el x = 0); t anında yansıyan ve iletilen
    let x = 0, tt = 0; while (x < s.d) { x += s.v1 * dt; tt += dt; }
    const t1 = tt - (x - s.d) / s.v1; let xr = s.d, xg = s.d;
    for (let u = t1; u < s.t - dt / 2; u += dt) { xr -= s.v1 * dt; xg += s.v2 * dt; }
    return { t1, a2: xg - xr };
  }
  if (k === 3) {                       // duvar x = L; ikinci atma Δt sonra; karşılaşma noktası
    let a = 0, b = 0, va = s.v1, u = 0, t1 = NaN;
    while (true) { u += dt; a += va * dt; if (va > 0 && a >= s.L) { t1 = u - (a - s.L) / s.v1; a = 2 * s.L - a; va = -s.v1; } if (u > s.dt) b += s.v1 * dt; if (va < 0 && a <= b) return { t1, a2: (a + b) / 2 }; }
  }
  if (k === 4) {                       // halka x = L; t anında halkaya uzaklık
    const t1 = s.L / s.v1; let x = s.L; for (let u = t1; u < s.t - dt / 2; u += dt) x -= s.v1 * dt; return { t1, a2: s.L - x };
  }
  const v = s.s0 / s.t0; return { t1: v, a2: (v * s.Td) / 2 };   // k5: sürat ve halat boyu (gidiş-dönüş)
};
S["yazili-dalga-atma-yansima-iletim"] = {
  parts: { 0: (s) => AT(s).t1, 1: (s) => AT(s).a2 },   // (seçim maddesi dogruluk.js kapsamında değil)
};

module.exports = S;
