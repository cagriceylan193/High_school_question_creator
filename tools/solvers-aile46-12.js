// questions/fizik-atom-aile46-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-14): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-atom-rutherford-yaklasma-acik ----
// Dönüş noktası, U(r) = K denklemi ikiye bölmeyle çözülerek bulunur (U(r) = z₁·z₂·1,44 / r, MeV·fm). P noktasındaki potansiyel enerji,
// Coulomb kuvvetinin D'den sonsuza yaptığı işin sayısal tümlenmesiyle (u = 1/r değişkeni, Simpson) hesaplanır. Hedefin Z'si, ölçülen
// r_min'i veren tam sayı aranarak; k5'te K önce joule olarak, sonra MeV'a çevrilerek (metindeki gibi 2 ondalık) bulunur.
const A46_U = (z1, z2, r) => z1 * z2 * 1.44 / r;
const A46_rmin = (z1, z2, K) => { let lo = 1e-3, hi = 1e5; for (let i = 0; i < 200; i++) { const m = Math.sqrt(lo * hi); if (A46_U(z1, z2, m) > K) lo = m; else hi = m; } return Math.sqrt(lo * hi); };
const A46_is = (z1, z2, D) => { // ∫_D^∞ k·q1·q2/r² dr = ∫_0^{1/D} k·q1·q2 du (Simpson)
  const n = 200, b = 1 / D, h = b / n; let t = 0;
  for (let i = 0; i <= n; i++) t += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * z1 * z2 * 1.44;
  return t * h / 3;
};
const A46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) return [A46_rmin(2, 79, s.K), s.K - A46_is(2, 79, s.D)];
  if (k === 2) { const R = 1.2 * Math.cbrt(s.A); let lo = 0, hi = 200; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (A46_rmin(2, s.Z, m) > R) lo = m; else hi = m; } return [A46_rmin(2, s.Z, s.K), R, (lo + hi) / 2]; }
  if (k === 3) { let Z = 1; for (let z = 1; z <= 100; z++) if (Math.abs(Math.round(A46_rmin(2, z, s.K) * 10) / 10 - s.r) < 1e-9) { Z = z; break; } return [Z, A46_rmin(1, Z, s.K)]; }
  if (k === 4) { const z = [1, 2, 6][s.q - 1], K = z * s.V; return [K, A46_rmin(z, 79, K)]; }
  const J = 0.5 * 6.64e-27 * Math.pow(s.v * 1e7, 2), K = Math.round(J / 1.6e-13 * 100) / 100;
  return [K, A46_rmin(2, 47, K)];
};
S["fiz12-atom-rutherford-yaklasma-acik"] = {
  parts: {
    0: (s) => A46_coz(s)[0],
    1: (s) => A46_coz(s)[1],
    2: (s) => A46_coz(s)[2],
  },
};

// ---- fiz12-bhh-u-tup-sivi-acik ----
// Sıvı sütunu, Newton yasasıyla (kuvvet = iki yüzey arasındaki seviye farkının ağırlığı, kütle = tüm sütun) adım adım
// hareket ettirilir (hız Verlet, birim kesit ve özkütle): periyot iki ardışık aynı yönlü sıfır geçişinden ölçülüp metnin
// π² = 10 kabulüne çevrilir; en büyük sürat benzetimdeki hızın en büyük değeridir. Ters soruda L ikiye bölmeyle aranır.
const B46_benzet = (L, egim, A) => { // egim: kolun yatayla açısının sinüsü; A: başlangıç yer değiştirmesi (boru boyunca)
  const g = 10, ivme = (x) => -(2 * x * egim * g) / L, w = Math.sqrt(2 * g * egim / L), dt = (2 * Math.PI / w) / 4000;
  let x = A, v = 0, t = 0, a = ivme(x), once = x, gec = [], vmax = 0;
  while (gec.length < 3 && t < 1e4) {
    x += v * dt + 0.5 * a * dt * dt; const a2 = ivme(x); v += 0.5 * (a + a2) * dt; a = a2; t += dt; vmax = Math.max(vmax, Math.abs(v));
    if (once > 0 && x <= 0) gec.push(t - dt * x / (x - once)); once = x;
  }
  return { T: (gec[2] - gec[1]) * Math.sqrt(10) / Math.PI, vmax };
};
const B46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) { const r = B46_benzet(s.L, 1, s.A); return [r.T, r.vmax]; }
  if (k === 2) {
    const T = s.t / s.N; let lo = 0.01, hi = 10; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (B46_benzet(m, 1, 0.01).T < T) lo = m; else hi = m; }
    const Lcm = Math.round((lo + hi) / 2 * 100); return [Lcm, s.S * Lcm * 13.6];
  }
  if (k === 3) { const r = B46_benzet(s.L, 0.5, s.A); return [r.T, r.vmax]; }
  if (k === 4) { let lo = 0.01, hi = 10; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (B46_benzet(m, 1, 0.01).T < s.T1) lo = m; else hi = m; } const L1 = (lo + hi) / 2; return [L1, B46_benzet(L1 + s.dL, 1, 0.01).T]; }
  const r = B46_benzet(s.L, 1, s.A); return [r.T, r.vmax];
};
S["fiz12-bhh-u-tup-sivi-acik"] = {
  parts: {
    0: (s) => B46_coz(s)[0],
    1: (s) => B46_coz(s)[1],
  },
};

// ---- fiz12-cembersel-santrifuj-acik ----
// Merkezcil ivme, çember üzerindeki konumun ω·Δt aralıklarla sayısal türevinden (iki kez merkezi fark) ölçülür ve metnin π² = 10
// kabulüne çevrilir (a_gerçek · 10/π²). Birimler ayrı çevrilir (devir/dk → devir/s, cm → m, g → kg). Ters sorularda f ya da r
// ikiye bölmeyle aranır.
const C46_ivme = (f, r) => { // f devir/s, r m → |d²x/dt²| (π² = 10 ölçeğinde)
  const w = 2 * Math.PI * f, h = 1e-3 / w, x = (t) => r * Math.cos(w * t);
  return Math.abs((x(h) - 2 * x(0) + x(-h)) / (h * h)) * 10 / (Math.PI * Math.PI);
};
const C46_fAra = (a, r) => { let lo = 0, hi = 1e4; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (C46_ivme(m, r) < a) lo = m; else hi = m; } return (lo + hi) / 2; };
const C46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = C46_ivme(s.rpm / 60, s.r / 100); return [a / 10, (s.m / 1000) * a]; }
  if (k === 2) { const f = Math.round(C46_fAra(s.n * 10, s.D / 200) * 100) / 100; return [f, f * 60]; }
  if (k === 3) return [C46_ivme(1 / s.T, s.r) / 10, C46_ivme(1 / s.T, s.r - s.h) / 10];
  if (k === 4) { let lo = 0, hi = 1; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (C46_ivme(s.rpm / 60, m) < s.n * 10) lo = m; else hi = m; } return [(lo + hi) / 2 * 100, (s.m / 1000) * s.n * 10]; }
  return [C46_ivme(s.k * s.hz, s.r / 100) / 10, C46_fAra(s.n2 * 10, s.r / 100) / s.k];
};
S["fiz12-cembersel-santrifuj-acik"] = {
  parts: {
    0: (s) => C46_coz(s)[0],
    1: (s) => C46_coz(s)[1],
  },
};

// ---- fiz12-dalga-young-sivi-icinde-acik ----
// Saçak aralığı formülle değil yol farkından bulunur: perde üzerinde y taranır, iki yarıktan gelen ışınların optik yol farkı
// n·(r₂ − r₁) tam dalga boyu (havadaki λ) olan ardışık iki y arasındaki uzaklık ölçülür (SI birimleri, sonra mm). Ters sorularda
// bilinmeyen (n ya da d) ikiye bölmeyle aranır; k3'te sıvıda w içine giren aydınlık saçaklar tek tek sayılır.
const D46_sacak = (lam, L, d, n) => { // lam nm, L m, d mm, n → Δx (mm): m = 1. aydınlık saçağın konumu (ikiye bölme)
  const l = lam * 1e-9, dd = d * 1e-3, fark = (y) => n * (Math.hypot(L, y + dd / 2) - Math.hypot(L, y - dd / 2)) / l;
  let lo = 0, hi = 0.5; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (fark(m) < 1) lo = m; else hi = m; }
  return (lo + hi) / 2 * 1000;
};
const D46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) return [D46_sacak(s.lam, s.L, s.d, 1), D46_sacak(s.lam, s.L, s.d, 4 / 3)];
  if (k === 2) { // aynı düzenekte Δx'i dxl yapan n
    let lo = 1, hi = 3; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (s.dxa / m > s.dxl) lo = m; else hi = m; }
    const n = (lo + hi) / 2; return [n, s.lam / n];
  }
  if (k === 3) { const n = s.q === 1 ? 4 / 3 : 1.5, dx = s.w / s.N, dxs = dx / n; let say = 0; for (let y = dxs; y <= s.w + 1e-9; y += dxs) say++; return [dx, say]; }
  const n = s.q === 1 ? 4 / 3 : 1.5;
  if (k === 4) {
    const hava = D46_sacak(s.lam, s.L, s.d, 1);
    let lo = 1e-3, hi = 10; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (D46_sacak(s.lam, s.L, m, n) > hava) lo = m; else hi = m; }
    return [D46_sacak(s.lam, s.L, s.d, n), (lo + hi) / 2];
  }
  let lo = 1e-3, hi = 10; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (D46_sacak(s.lam, s.L, m, n) > s.dxl) lo = m; else hi = m; }
  return [s.lam / n, (lo + hi) / 2];
};
S["fiz12-dalga-young-sivi-icinde-acik"] = {
  parts: {
    0: (s) => D46_coz(s)[0],
    1: (s) => D46_coz(s)[1],
  },
};

// ---- fiz12-kutlecekim-gun-uzunlugu-acik ----
// Ekvatordaki cisme etkiyen yerin tepki kuvveti N(T) = m·g − m·(2π/T)²·R (π = 3, metindeki gibi) olarak kurulur; ağırlıksızlık
// ve sınır periyotları N(T) = 0 denkleminin ikiye bölmeyle çözümüdür. Asteroit/nötron yıldızında g, kütle (M = ρ·(4/3)·π·R³ ya da
// verilen M) ve Newton yasasından hesaplanır (R = 1 km'lik örnek asteroit; sonuç R'den bağımsızdır). Ekvator sürati v = ω·R'den.
const K46_G = 6.67e-11, K46_pi = 3;
const K46_sinirT = (g, R) => { let lo = 1e-6, hi = 1e7; for (let i = 0; i < 300; i++) { const m = Math.sqrt(lo * hi); if (g - Math.pow(2 * K46_pi / m, 2) * R > 0) hi = m; else lo = m; } return Math.sqrt(lo * hi); };
const K46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) { const R = s.Rm * 1e6, T = K46_sinirT(s.g, R); return [T / 60, (2 * K46_pi / T) * R / 1000]; }
  if (k === 2) { const T = s.T * 3600, a = Math.round(Math.pow(2 * K46_pi / T, 2) * s.Rm * 1e6 * 1000) / 1000; return [a, s.m * 10 - (s.m * 10 - s.m * a)]; }
  if (k === 3) {
    const R = 1000, M = s.rho * (4 / 3) * K46_pi * R * R * R, g = K46_G * M / (R * R), T = K46_sinirT(g, R) / 3600;
    const Tb = s.P * 3600; let lo = 1, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; const gg = K46_G * m * (4 / 3) * K46_pi * R; if (K46_sinirT(gg, R) > Tb) lo = m; else hi = m; }
    return [T, (lo + hi) / 2];
  }
  if (k === 4) { const R = s.R * 1e3, g = Math.round(K46_G * s.M * 1e30 / (R * R) / 1e10) / 100; return [g, K46_sinirT(g * 1e12, R) * 1000]; }
  const a = (s.Wp - s.We) / s.m; return [a, K46_sinirT(a, 6.4e6) / 60];
};
S["fiz12-kutlecekim-gun-uzunlugu-acik"] = {
  parts: {
    0: (s) => K46_coz(s)[0],
    1: (s) => K46_coz(s)[1],
  },
};

S["fiz12-momentum-top-yer-sekme-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-modern-fotoelektron-hiz-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-modern-fotoelektrik-sensor-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-tork-el-arabasi-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-tork-donme-kinetik-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

module.exports = S;
