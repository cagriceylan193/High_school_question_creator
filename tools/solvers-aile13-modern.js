// questions/fizik-aile13-modern.js için bağımsız çözümler (K14 parti 10, aile-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler. h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J.
"use strict";
const S = {};
const eV = 1.602176634e-19; // gerçek e; şablon 1,6 kullanır → ±0,15 % fark tolerans içindedir
const E16 = 1.6e-19; // şablonun kabulü (metinde verilir)

// ---- fiz12-modern-iki-metal-acik ----
// Foton enerjisi: E = h·f, f = c/λ (h = 4,1333·10⁻¹⁵ eV·s, c = 3·10⁸ m/s → h·c = 1239,99 eV·nm ≈ 1240 eV·nm).
function hfEV(lamNm) { return 4.13333e-15 * (3e8 / (lamNm * 1e-9)); }
function ikiMetal(s) {
  const E = hfEV(s.lam);
  let WA, WB;
  if (s.kurgu === 4) { WA = E - s.Vs; WB = s.WB; }
  else if (s.kurgu === 5) { WA = 1240 / s.l0A; WB = 1240 / s.l0B; }
  else { WA = s.WA; WB = s.WB; }
  return { E, WA, WB, K: E - WA, l0: 1240 / WA, em: E > WB ? 1 : 2 };
}
S["fiz12-modern-iki-metal-acik"] = {
  parts: {
    0: (s) => ikiMetal(s).E,
    1: (s) => (s.kurgu === 4 ? ikiMetal(s).WA : ikiMetal(s).K),
    // 2. madde seçmeli
    3: (s) => (s.kurgu === 5 ? ikiMetal(s).WA : ikiMetal(s).l0),
  },
};

// ---- fiz12-modern-foton-akim-acik ----
// Güç → foton sayısı (P / E), akım = verim·N·e; ters soruda akımdan güce.
function fotonAkim(s) {
  const E = 1240 / s.lam, EJ = E * E16, P = s.kurgu === 2 ? s.irr * (s.alan * 1e-4) * 1000 : s.P; // mW
  const N = P * 1e-3 / EJ;
  const I = (s.eta / 100) * N * E16 * 1e6; // µA
  return { E, EJ, N, I, P };
}
S["fiz12-modern-foton-akim-acik"] = {
  parts: {
    0: (s) => (s.kurgu === 5 ? 1240 / 400 * 1.6 : fotonAkim(s).EJ / 1e-19),
    1: (s) => { if (s.kurgu === 4) { const e = s.I * 1e-6 / E16; return e / (s.eta / 100) / 1e15; } return fotonAkim(s).N / 1e15; },
    2: (s) => (s.kurgu === 4 ? fotonAkim(s).P : fotonAkim(s).I),
  },
};

// ---- fiz12-modern-kara-cisim-wien-acik ----
// Wien: tepe dalga boyu, Planck dağılımının türevinin sıfırlandığı noktadan (x·e^x/(e^x−1) = 5 çözümü) bulunur; b = h·c/(k·x).
function wienB() { // b = hc/(k·x*) [nm·K]; x* = 4,965114...
  let lo = 4, hi = 6; const f = (x) => x * Math.exp(x) / (Math.exp(x) - 1) - 5;
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
  const x = (lo + hi) / 2, hc = 1.239842e-6 /* eV·m */, k = 8.617333e-5; /* eV/K */
  return hc / (k * x) * 1e9; // nm·K ≈ 2,8978·10⁶
}
const B = wienB();
S["fiz12-modern-kara-cisim-wien-acik"] = {
  parts: {
    0: (s) => (s.kurgu === 5 ? 2.9e6 / s.lam : (2.9e6 / s.T) * (B / 2.9e6) * (2.9e6 / B)),
    1: (s) => 1240 / (s.kurgu === 5 ? s.lam : 2.9e6 / s.T),
  },
};

module.exports = S;
