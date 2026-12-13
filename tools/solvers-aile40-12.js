// questions/fizik-atom-aile40-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-atom-spektrum-absorpsiyon-orta ----
// Soğurma: foton enerjisi = üst düzey − alt düzey; λ = hc / E (hc = 1240 eV·nm). Düzeyler tablo/Bohr bağıntısından ayrı kurulur.
const A40_HC = 1240;
const A40_bohr = (n) => -13.6 / (n * n);
S["fiz12-atom-spektrum-absorpsiyon-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return A40_HC / (A40_bohr(s.n) - A40_bohr(1));
  if (k === 2) { const temel = -5.14, foton = A40_HC / s.L; return temel + foton; }      // atom fotonun enerjisini alır
  if (k === 3) {                                                                        // 300 nm'den aşağı tarama: soğurulabilen λ'lar büyükten küçüğe
    const duzey = [-10.4, -5.5, -3.7, -2.7, -1.6];
    const lam = duzey.slice(1).map((e) => A40_HC / (e - duzey[0])).filter((l) => l < 300).sort((a, b) => b - a);
    return lam[s.k - 1];
  }
  if (k === 4) return A40_HC / (A40_bohr(s.m) - A40_bohr(2));
  const D = { 1: [-9, -5.4, -3, -1.8], 2: [-8, -5, -2.6, -1.4], 3: [-11, -6.2, -3.8, -2.2] }[s.s];
  const lamK = A40_HC / (D[1] - D[0]), lamL = A40_HC / (D[s.b - 1] - D[0]);
  return lamK / lamL;
};

// ---- fiz12-atom-kaskad-foton-orta ----
// Enerji korunumu dalga sayısıyla: 1/λ_toplam = 1/λ1 + 1/λ2 (λ_toplam = hc / E_uyarılma); k5 sayısal (ikiye bölme) çözülür.
S["fiz12-atom-kaskad-foton-orta"] = (s) => {
  const k = s.kurgu;
  const kalan = (Et, lamBilinen) => 1 / (Et / A40_HC - 1 / lamBilinen);
  if (k === 1) return kalan(s.Et, s.L1);
  if (k === 2) return kalan(s.K1 - s.K2, s.L1);                                          // elektronun kaybettiği enerji
  if (k === 3) return 1 / (1 / s.Lu - 1 / s.L1);
  if (k === 4) return kalan(s.Et, 589);
  let lo = 1, hi = 1e4;                                                                  // E(λ2) + E(r·λ2) = Et
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, E = A40_HC / m + A40_HC / (s.r * m); if (E > s.Et) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

// ---- fiz12-atom-baglanma-enerjisi-orta ----
// Çekirdek tablosu (proton, nötron, çekirdek kütlesi u) kalıptan ayrı yazılır; E_b = Δm·931,5 MeV ya da Δm·c² (J → MeV).
const A40_MP = 1.00728, A40_MN = 1.00866, A40_U = 931.5;
const A40_EB = ([Z, N, M]) => (Z * A40_MP + N * A40_MN - M) * A40_U;
S["fiz12-atom-baglanma-enerjisi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return A40_EB({ 1: [1, 1, 2.01355], 2: [1, 2, 3.0155], 3: [2, 1, 3.01493], 4: [2, 2, 4.00151] }[s.sw]);
  if (k === 2) { const c = { 1: [6, 6, 11.99671], 2: [7, 7, 13.99923], 3: [8, 8, 15.99052] }[s.sw]; return A40_EB(c) / (c[0] + c[1]); }
  if (k === 3) { const [A, b] = { 1: [56, 8.79], 2: [62, 8.795], 3: [58, 8.732], 4: [52, 8.776] }[s.sw]; return (b * A) / A40_U; }
  if (k === 4) return s.Eg - A40_EB([1, 1, 2.01355]);                                    // fotonun artan enerjisi parçacıklara
  const [A, dmKg] = { 1: [235, 3.18e-27], 2: [238, 3.21e-27], 3: [239, 3.22e-27] }[s.sw];
  const c = 3e8, EJ = dmKg * c * c;
  return EJ / 1.6e-13 / A;
};

// ---- fiz12-bhh-yay-enerji-hiz-zor ----
// k1 sayısal benzetim (RK4, dengeye ilk varış anı); k2 v²(x) = 2gx − (k/m)x² en büyüğü (üçe bölme arama);
// k3–k4 enerji (½kA² = ½mv²); k5 yerçekimli gerçek konumda enerji korunumu (en alt → ipin doğal boyu).
const A40_G = 10;
const A40_ilkSifir = (w2, x0) => { // x'' = −w2·x, x(0) = x0, v(0) = 0: x'in ilk 0 olduğu an (RK4 + doğrusal ara değer)
  const dt = 2e-5; let t = 0, x = x0, v = 0;
  const f = (x) => -w2 * x;
  while (t < 100) {
    const k1x = v, k1v = f(x), k2x = v + 0.5 * dt * k1v, k2v = f(x + 0.5 * dt * k1x), k3x = v + 0.5 * dt * k2v, k3v = f(x + 0.5 * dt * k2x), k4x = v + dt * k3v, k4v = f(x + dt * k3x);
    const xn = x + (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x), vn = v + (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    if (xn <= 0) return t + dt * (x / (x - xn));
    x = xn; v = vn; t += dt;
  }
  return NaN;
};
S["fiz12-bhh-yay-enerji-hiz-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const A = s.A / 100, kyay = (2 * s.E) / (A * A); return A40_ilkSifir(kyay / s.m, A); }
  if (k === 2) {
    const v2 = (x) => 2 * A40_G * x - (s.k / s.m) * x * x; let lo = 0, hi = (2 * A40_G * s.m) / s.k;
    for (let i = 0; i < 200; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (v2(a) < v2(b)) lo = a; else hi = b; }
    return Math.sqrt(v2((lo + hi) / 2));
  }
  if (k === 3) { const kyay = (s.mp * A40_G) / (s.d / 100), E = 0.5 * kyay * (s.A / 100) ** 2; return Math.sqrt((2 * E) / (s.M + s.mp)); }
  if (k === 4) { const kyay = s.m * (2 * Math.PI * s.f) ** 2, A = s.A / 1000; return 0.5 * kyay * A * A * 1e6; }
  const e = s.m * A40_G / s.k + s.A;                       // en alt noktada ipin uzaması (ω² = k/m verilmiş k'den)
  const E = 0.5 * s.k * e * e - s.m * A40_G * e;           // yay enerjisi − yükselme (e kadar) için gereken potansiyel enerji
  return Math.sqrt((2 * E) / s.m);
};

// ---- fiz12-bhh-yuzen-blok-zor ----
// Yüzen cisim: ω² = ρ_sıvı·g·S / m; kütle özkütleden ya da batma derinliğinden; k4'te ω = 2π/T'den ρ_sıvı; k5 enerji (½kA² = ½Mv²).
S["fiz12-bhh-yuzen-blok-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = s.a / 100, w2 = (1000 * A40_G) / (s.rw * a); return (2 * Math.PI) / Math.sqrt(w2); }
  if (k === 2) { const kk = 1025 * A40_G * s.S, A = s.A / 100; return Math.sqrt((kk * A * A) / s.M); }
  if (k === 3) { const h = (900 / 1000) * (s.a / 100); return (2 * Math.PI) / Math.sqrt(A40_G / h); }
  if (k === 4) {
    const M = { 1: [16, 2, 0.2], 2: [20, 2, 0.2], 3: [30, 2.5, 0.2], 4: [22, 2.5, 0.2], 5: [25, 2, 0.25] }[s.p];
    const w = 2 / M[2];                                   // T = cπ → ω = 2π/T = 2/c
    return ((M[0] / 1000) * w * w) / (A40_G * M[1] * 1e-4);
  }
  const kk = 1000 * A40_G * s.S, A = (s.mp * A40_G) / kk; // kişinin ağırlığı kadar ek kaldırma → ek batma = genlik
  return Math.sqrt((kk * A * A) / s.M) * 100;
};

// ---- fiz12-bhh-temas-kaybi-zor ----
// Temas: bir periyot boyunca N(t) = m·(g + a(t)) ≥ 0, a(t) = −ω²A·cos ωt. k1–k3 sınır ikiye bölmeyle bulunur; k4 N'nin periyottaki en küçüğü; k5 sınırdan g.
const A40_minN = (w, A) => { let mn = Infinity; for (let i = 0; i <= 720; i++) { const t = (i / 720) * (2 * Math.PI / w); mn = Math.min(mn, A40_G - w * w * A * Math.cos(w * t)); } return mn; };
const A40_sinir = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) >= 0) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-bhh-temas-kaybi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w = 2 * Math.PI * s.f; return A40_sinir((A) => A40_minN(w, A), 0, 1) * 1000; }
  if (k === 2) { const A = s.A / 1000; return A40_sinir((f) => A40_minN(2 * Math.PI * f, A), 0, 1000); }
  if (k === 3) { const w = Math.sqrt(s.k / (s.M + s.m)); return A40_sinir((A) => A40_minN(w, A), 0, 10) * 100; }
  if (k === 4) {
    const P = { 1: [300, 4], 2: [400, 2], 3: [600, 1.5], 4: [480, 3] }[s.p], w = (P[0] / 60) * 2 * Math.PI;
    return s.m * A40_minN(w, P[1] / 1000);
  }
  const P = { 1: [3, 4.5], 2: [5, 3.75], 3: [4, 2.2], 4: [6, 6.2], 5: [2, 10] }[s.p], w = 2 * Math.PI * P[0];
  return w * w * (P[1] / 1000);                            // sıçrama eşiğinde en üstteki ivme = g
};

S["fiz12-cembersel-konik-sarkac-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-cembersel-viraj-egim-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-kutlecekim-kacis-enerji-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-kutlecekim-kara-delik-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-momentum-roket-itki-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-momentum-patlama-atis-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

module.exports = S;
