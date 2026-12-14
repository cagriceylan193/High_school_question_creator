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

// ---- fiz12-momentum-top-yer-sekme-acik ----
// Sürat enerjiden değil kinematikten: düşüş süresi t = √(2h/g), v = g·t; sekme yüksekliği yukarı atışın tepe noktasından (t = v/g, y = v·t − ½·g·t²).
// Momentum değişimi işaretli hızlarla (yukarı +) p_son − p_ilk olarak alınır; kuvvetler itme = F·Δt'den. Ters soruda (k4) sekme sürati
// itme denklemi kurulmadan ikiye bölmeyle aranır; k5'te korunan kesir ilk çarpmadan ölçülüp ikinci çarpmaya uygulanır.
const Mo46_g = 10;
const Mo46_v = (h) => Mo46_g * Math.sqrt(2 * h / Mo46_g);                 // h yüksekliğinden düşen cismin çarpma sürati
const Mo46_h = (v) => { const t = v / Mo46_g; return v * t - 0.5 * Mo46_g * t * t; }; // v süratiyle yukarı çıkan cismin tepe yüksekliği
const Mo46_dp = (m, vIlk, vSon) => m * vSon - m * vIlk;                     // işaretli hızlar (yukarı +)
const Mo46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) { const dp = Mo46_dp(s.m, -Mo46_v(s.h1), Mo46_v(s.h2)); return [dp, dp / s.dt]; }
  if (k === 2) { const dp = Mo46_dp(s.m, -Mo46_v(s.h1), 0); return [dp, dp / s.dt + s.m * Mo46_g]; }
  if (k === 3) { const m = s.mg / 1000, dp = Mo46_dp(m, -Mo46_v(s.h1), Mo46_v(s.h2)); return [dp, dp / s.F * 1000]; }
  if (k === 4) {
    const v1 = Mo46_v(s.h1); let lo = 0, hi = 100;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Mo46_dp(s.m, -v1, m) / s.dt < s.F) lo = m; else hi = m; }
    const v2 = (lo + hi) / 2; return [v2, Mo46_h(v2)];
  }
  const h1 = [5, 3.2, 1.8][s.q - 1], h2 = [3.2, 1.8, 1.25][s.q - 1], a = Mo46_v(h1), b = Mo46_v(h2), oran = b / a;
  return [Mo46_dp(s.m, -a, b), Mo46_dp(s.m, -b, b * oran)];
};
S["fiz12-momentum-top-yer-sekme-acik"] = {
  parts: {
    0: (s) => Mo46_coz(s)[0],
    1: (s) => Mo46_coz(s)[1],
  },
};

// ---- fiz12-modern-fotoelektron-hiz-acik ----
// Her şey SI birimlerinde (joule) yürütülür: foton enerjisi E = (hc)·(1,6·10⁻¹⁹ J/eV) / λ, bağlanma enerjisi J'e çevrilir, artan enerji
// elektronun kinetik enerjisidir. Sürat formülden değil, ½·m·v² = K denkleminin ikiye bölmeyle çözümünden (km/s). Ters sorularda (k2)
// λ, foton enerjisini W + K yapan değer ikiye bölmeyle aranır; K metindeki gibi iki ondalığa yuvarlanır. k4'te levha potansiyeli e·V'yi alır.
const M46_eV = 1.6e-19, M46_me = 9.1e-31, M46_hc = 1240;
const M46_fotonJ = (lam) => M46_hc * M46_eV / lam;
const M46_surat = (KJ) => { let lo = 0, hi = 3e8; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (0.5 * M46_me * m * m < KJ) lo = m; else hi = m; } return (lo + hi) / 2 / 1000; };
const M46_Kev2 = (vkm) => Math.round(0.5 * M46_me * Math.pow(vkm * 1000, 2) / M46_eV * 100) / 100;
const M46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) { const KJ = M46_fotonJ(s.lam) - 2.3 * M46_eV; return [KJ / M46_eV, M46_surat(KJ)]; }
  if (k === 2) {
    const K = M46_Kev2(s.v); let lo = 50, hi = 2000;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (M46_fotonJ(m) / M46_eV - 2.9 > K) lo = m; else hi = m; }
    return [K, (lo + hi) / 2];
  }
  if (k === 3) { const K = M46_Kev2(s.v); return [K, M46_fotonJ(s.lam) / M46_eV - K]; }
  if (k === 4) { const KJ = M46_fotonJ(s.lam) - 4.3 * M46_eV; return [KJ / M46_eV, M46_surat(KJ - s.V1 * M46_eV)]; }
  return [M46_surat(M46_fotonJ(s.lam) - 2.1 * M46_eV), M46_surat(M46_fotonJ(s.lam / 2) - 2.1 * M46_eV)];
};
S["fiz12-modern-fotoelektron-hiz-acik"] = {
  parts: {
    0: (s) => M46_coz(s)[0],
    1: (s) => M46_coz(s)[1],
  },
};

// ---- fiz12-modern-fotoelektrik-sensor-acik ----
// Sayma yoluyla: 1 s'de gelen enerji (J) tek bir fotonun enerjisine bölünerek foton sayısı, η ile çarpılarak sökülen elektron sayısı,
// e ile çarpılarak akım bulunur. Eşik dalga boyu, foton enerjisini W'ye eşitleyen λ'nın ikiye bölmeyle aranmasıyla; ters sorularda
// (k2, k4) gereken güç/oran ikiye bölmeyle (akım fonksiyonu tersine çevrilerek) bulunur.
const S46_e = 1.6e-19;
const S46_foton = (lam) => 1240 * S46_e / lam;                                       // J
const S46_akim = (PW, lam, eta) => (PW / S46_foton(lam)) * (eta / 100) * S46_e; // A
const S46_esik = (W) => { let lo = 10, hi = 5000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (S46_foton(m) > W * S46_e) lo = m; else hi = m; } return (lo + hi) / 2; };
const S46_tersGuc = (IA, lam, eta) => { let lo = 0, hi = 1; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (S46_akim(m, lam, eta) < IA) lo = m; else hi = m; } return (lo + hi) / 2; };
const S46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) return [S46_esik(s.W), S46_akim(s.P * 1e-3, 620, s.eta) * 1e6];
  if (k === 2) return [S46_akim(s.Pd * 1e-6, 496, s.eta) * 1e6, S46_tersGuc(s.Is * 1e-6, 496, s.eta) * 1e6];
  if (k === 3) { const elektron = s.Ia * 1e-9 / S46_e; return [S46_esik(s.W), elektron / (s.eta / 100) / 1e10]; }
  if (k === 4) return [S46_akim(s.PL * 1e-3 * s.x / 100, 775, s.eta) * 1e6, S46_tersGuc(s.Ia * 1e-6, 775, s.eta) / (s.PL * 1e-3) * 100];
  const foton = s.Pn * 1e-9 / S46_foton(400), fe = foton * s.eta / 100; let anot = fe; for (let i = 0; i < s.gE; i++) anot *= 10;
  return [fe / 1e8, anot * S46_e * 1e6];
};
S["fiz12-modern-fotoelektrik-sensor-acik"] = {
  parts: {
    0: (s) => S46_coz(s)[0],
    1: (s) => S46_coz(s)[1],
  },
};

// ---- fiz12-tork-el-arabasi-acik ----
// Denge iki adımda kurulmaz: dayanak çevresindeki net tork (saat yönü işaretli, kuvvet × yatay kol toplamı) F'ye göre ikiye bölmeyle sıfırlanır;
// dayanağa binen yük düşey kuvvetlerin toplamının sıfırlanmasından. k3'te kaya kendi yerdeki kenarı çevresinde ayrı bir cisim olarak dengelenir
// (uç kuvveti ikiye bölmeyle), k4'te yükün yeni konumu ikiye bölmeyle, k5'te noktalar arka yüz boyunca döndürülerek (cos 37° = 0,8, sin 37° = 0,6) bulunur.
const T46_gg = 10;
const T46_sifir = (tork, lo = 0, hi = 1e5) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (tork(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
const T46_coz = (s) => {
  const k = s.kurgu;
  if (k === 1) { // yükler tekerleğin solunda (−x), kuvvet de solda yukarı: net tork = Σ ağırlık·x − F·x_el
    const F = T46_sifir((F) => s.m * T46_gg * s.d1 + s.M * T46_gg * s.d3 - F * s.d2);
    return [F, (s.m + s.M) * T46_gg - F];
  }
  if (k === 2) { const F1 = T46_sifir((F) => s.m * T46_gg * s.b - F * s.a); return [F1, F1 + s.m * T46_gg]; }
  if (k === 3) {
    const gen = 1, Fu = T46_sifir((F) => s.M * T46_gg * gen / 2 - F * gen); // kaya: yerdeki kenar çevresinde
    return [Fu, T46_sifir((F) => Fu * s.a - F * s.b)];
  }
  if (k === 4) {
    const F = T46_sifir((F) => s.m * T46_gg * s.d1 - F * s.d2);
    let lo = 0, hi = s.d1; for (let i = 0; i < 200; i++) { const d = (lo + hi) / 2; if (s.m * T46_gg * d / s.d2 > s.Fm) hi = d; else lo = d; }
    return [F, (s.d1 - (lo + hi) / 2) * 100];
  }
  const co = 0.8, si = 0.6, xG = s.c * co + s.e * (-si), xH = s.L * co; // arka yüz yönü (co, si), içeri normal (−si, co)
  const F = T46_sifir((F) => s.m * T46_gg * xG - F * xH);
  return [F, s.m * T46_gg - F];
};
S["fiz12-tork-el-arabasi-acik"] = {
  parts: {
    0: (s) => T46_coz(s)[0],
    1: (s) => T46_coz(s)[1],
  },
};

// ---- fiz12-tork-donme-kinetik-acik ----
// Eylemsizlik momenti formülü kullanılmaz: cisim küçük kütle parçalarına bölünüp her parçanın ½·Δm·v² enerjisi (v = ω·r) toplanır
// (disk: halkalar, Δm ∝ r·dr; halka: tüm kütle R'de; kenarından/ucundan dönen levha-çubuk: eşit şeritler). ω = 2π·n/60, π = 3 (metindeki gibi).
// Ters soruda ω, enerji fonksiyonu ikiye bölmeyle çözülerek; k4'teki iş iki durumun enerji farkından bulunur.
const T46_P = 3, T46_N = 4000;
const T46_wn = (n) => 2 * T46_P * n / 60;
const T46_Edisk = (M, R, w) => { let E = 0; const dr = R / T46_N; for (let i = 0; i < T46_N; i++) { const r = (i + 0.5) * dr, dm = M * 2 * r * dr / (R * R); E += 0.5 * dm * Math.pow(w * r, 2); } return E; };
const T46_Ecubuk = (m, L, w) => { let E = 0; const dx = L / T46_N; for (let i = 0; i < T46_N; i++) { const r = (i + 0.5) * dx; E += 0.5 * (m / T46_N) * Math.pow(w * r, 2); } return E; };
const T46_ycoz = (s) => {
  const k = s.kurgu;
  if (k === 1) { const E1 = T46_Edisk(s.M, s.R, T46_wn(s.n1)), E2 = T46_Edisk(s.M, s.R, T46_wn(s.n2)); return [E1 / 1e6, (E1 - E2) / 1e6]; }
  if (k === 2) { const E = 0.5 * s.M * Math.pow(T46_wn(s.n) * s.R, 2); return [E, E / s.t]; }
  if (k === 3) { let lo = 0, hi = 1000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (T46_Edisk(s.M, s.R, m) < s.W) lo = m; else hi = m; } const w = (lo + hi) / 2; return [w, w * 60 / (2 * T46_P)]; }
  if (k === 4) { const w = 2 * T46_P / s.T, E = 4 * T46_Ecubuk(s.m, s.L, w); return [E, 4 * T46_Ecubuk(s.m, s.L, 2 * w) - E]; }
  const E = s.Nb * T46_Ecubuk(s.mb, s.L, T46_wn(s.n)); return [E / 1000, E / (s.Mh * 10)];
};
S["fiz12-tork-donme-kinetik-acik"] = {
  parts: {
    0: (s) => T46_ycoz(s)[0],
    1: (s) => T46_ycoz(s)[1],
  },
};

module.exports = S;
