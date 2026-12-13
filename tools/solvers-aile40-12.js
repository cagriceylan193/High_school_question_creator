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

// ---- fiz12-cembersel-konik-sarkac-acik ----
// İp kuvveti vektörü (yatay, düşey bileşen) ile Newton: düşey bileşen = m·g, yatay bileşen = m·v²/r = m·ω²·r.
// Açı değerleri metindeki tablo (sin 37° = 0,6 …); k5'te açı ikiye bölmeyle (tanθ = ω²·L·sinθ/g) aranır.
const C40_G = 10, C40_PI = 3;
const C40_TRIG = { 37: [0.6, 0.8], 53: [0.8, 0.6] };
const C40_bol = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
function c40Konik(s) {
  const k = s.kurgu;
  if (k === 1) {
    const [sn, cs] = C40_TRIG[s.s === 1 ? 37 : 53], Ty = s.m * C40_G, T = Ty / cs, Tx = T * sn;
    const yaricap = s.d + s.L * sn;                                   // askı noktası eksenden d uzakta
    return [T, Math.sqrt((Tx * yaricap) / s.m)];
  }
  if (k === 2) {
    const yuk = Math.sqrt(s.L * s.L - s.r * s.r), T = (s.m * C40_G * s.L) / yuk;
    const v = Math.sqrt(s.r * C40_G * (s.r / yuk));                   // tanθ = r/h
    return [T, (2 * C40_PI * s.r) / v];
  }
  if (k === 3) { const Fx = (s.m * s.v * s.v) / s.r, Fy = s.m * C40_G; return [Math.hypot(Fx, Fy), Fy / Fx]; }
  if (k === 4) {
    const hiz = (aci) => { const [sn, cs] = C40_TRIG[aci], r = s.L * sn; return Math.sqrt(r * C40_G * (sn / cs)); };
    return s.s === 1 ? [hiz(53), hiz(37)] : [hiz(37), hiz(53)];
  }
  const w = (2 * C40_PI * s.n) / (s.n * s.Tp);                      // n tur / (n·P) s
  const th = C40_bol((t) => Math.tan(t) - (w * w * s.L * Math.sin(t)) / C40_G, 1e-6, Math.PI / 2 - 1e-6);
  return [s.L * Math.cos(th), (s.m * C40_G) / Math.cos(th)];
}
S["fiz12-cembersel-konik-sarkac-acik"] = { parts: { 0: (s) => c40Konik(s)[0], 1: (s) => c40Konik(s)[1] } };

// ---- fiz12-cembersel-viraj-egim-acik ----
// Eğimli yüzeyde N ve (varsa) yüzey boyunca f bilinmeyenli 2×2 denklem (Cramer): yatay m·v²/r, düşey 0 net kuvvet.
// Demiryolunda metnin küçük açı yaklaşımı (h = s·tanθ) kullanılır; en küçük yarıçap ikiye bölmeyle aranır.
function c40Viraj(s) {
  const k = s.kurgu, g = C40_G;
  const kuvvetler = (m, v, r, sn, cs) => { // N·sn + f·cs = m v²/r ; N·cs − f·sn = m g  →  [N, f]
    const a1 = sn, b1 = cs, c1 = (m * v * v) / r, a2 = cs, b2 = -sn, c2 = m * g, D = a1 * b2 - a2 * b1;
    return [(c1 * b2 - c2 * b1) / D, (a1 * c2 - a2 * c1) / D];
  };
  if (k === 1) { const v = s.vk / 3.6, tn = (v * v) / (s.r * g); return [tn, Math.sqrt(s.r2 * g * tn) * 3.6]; }
  if (k === 2) { const v = Math.sqrt(s.r * g * (0.6 / 0.8)); return [v, kuvvetler(s.m, s.v2, s.r, 0.6, 0.8)[1]]; }
  if (k === 3) {
    const dever = (v, r) => 1435 * ((v * v) / r) / g;                  // merkezcil ivme / g = tanθ ≈ sinθ = h/s
    const v2 = s.v2k / 3.6, rMin = C40_bol((r) => dever(v2, r) - 150, 100, 1e5);
    return [dever(s.vk / 3.6, s.r), rMin];
  }
  if (k === 4) { const tn = s.s === 1 ? 4 / 3 : 1, r = (s.v * s.v) / (g * tn); return [r, (s.v2 * s.v2) / (r * g)]; }
  const cs = 1 / Math.sqrt(1 + s.tn * s.tn), sn = s.tn * cs, v = Math.sqrt(s.r * g * s.tn);
  return [v, kuvvetler(s.m, v, s.r, sn, cs)[0] / 1000];
}
S["fiz12-cembersel-viraj-egim-acik"] = { parts: { 0: (s) => c40Viraj(s)[0], 1: (s) => c40Viraj(s)[1] } };

// --- kütle çekim: kaçış (çekim işi sayısal integralle) ve Schwarzschild yarıçapı (log-ikiye bölme) ---
const K40_GN = 6.67e-11, K40_C = 3e8;
const K40_CISIM = { 1: [7.35e22, 1.737e6], 2: [6.42e23, 3.39e6], 3: [9.39e20, 4.7e5], 4: [1.07e16, 1.13e4], 5: [4.8e22, 1.561e6] };
// r1'den r2'ye (r2 = Infinity olabilir) birim kütleyi götürmek için çekime karşı yapılan iş: u = 1/r ile Simpson
const K40_is = (M, r1, r2) => { const a = 1 / r2, b = 1 / r1, n = 400, h = (b - a) / n; let t = 0; for (let i = 0; i <= n; i++) { const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; t += w * K40_GN * M; } return (t * h) / 3; };
const K40_kok = (f, lo, hi) => { for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
function k40Kacis(s, madde) {
  const [M, R] = K40_CISIM[s.kurgu], wInf = K40_is(M, R, Infinity), ve = Math.sqrt(2 * wInf);
  if (madde === 0) return s.kurgu <= 2 ? ve / 1000 : ve;
  if (s.kurgu === 1) return (s.m * wInf) / 1e9; // GJ
  if (s.kurgu === 2 || s.kurgu === 4) { // ½v0² = iş(R → R+h)
    const v0 = s.kurgu === 2 ? s.v0 * 1000 : s.v0;
    const h = K40_kok((x) => K40_is(M, R, R + x) - 0.5 * v0 * v0, 0, 50 * R);
    return s.kurgu === 2 ? h / 1000 : h;
  }
  if (s.kurgu === 3) return Math.sqrt(s.v0 * s.v0 - 2 * wInf); // sonsuzda kalan kinetik enerji
  return Math.sqrt(2 * K40_is(M, R, R + s.H * 1000)); // k5
}
S["fiz12-kutlecekim-kacis-enerji-acik"] = { parts: { 0: (s) => k40Kacis(s, 0), 1: (s) => k40Kacis(s, 1) } };

const K40_MG = 1.99e30;
// kaçış hızı c olan yarıçap: log uzayında ikiye bölme
const K40_rs = (M) => Math.exp(K40_kok((L) => Math.sqrt((2 * K40_GN * M) / Math.exp(L)) - K40_C, Math.log(1e-40), Math.log(1e20)));
const K40_hacim = (r) => (4 / 3) * 3.14 * r * r * r;
function k40Kara(s, madde) {
  const k = s.kurgu;
  if (k === 1) { const r = K40_rs(K40_MG); return madde === 0 ? r / 1000 : K40_rs(s.n * K40_MG) / 1000; }
  if (k === 2) { const M = 5.97e24, r = K40_rs(M); if (madde === 0) return r * 1000; const M2 = s.n * M; return M2 / K40_hacim(K40_rs(M2)) / 1e27; }
  if (k === 3) { // yüzeyde kaçış: ½v² = GM/R; kara delik yarıçapı: kaçış hızı c olan yarıçap
    const M = s.n * K40_MG; return madde === 0 ? Math.sqrt((2 * K40_GN * M) / (s.R * 1000)) / 1e8 : K40_rs(M) / 1000; }
  if (k === 4) { // R_s verili: kaçış hızı c olan yarıçabı R_s yapan kütle (log uzayında ikiye bölme)
    const Rs = s.Rs10 * 1e10, M = Math.exp(K40_kok((L) => K40_rs(Math.exp(L)) - Rs, Math.log(1e30), Math.log(1e40)));
    return madde === 0 ? M / 1e36 : M / K40_MG / 1e6; }
  // k5: birleşme; R_s oranı iki yarıçapın sayısal oranı, enerji Δm·c²
  const Mf = (s.m1 + s.m2 - s.dm) * K40_MG; return madde === 0 ? K40_rs(Mf) / K40_rs(s.m1 * K40_MG) : (s.dm * K40_MG * K40_C * K40_C) / 1e47;
}
S["fiz12-kutlecekim-kara-delik-acik"] = { parts: { 0: (s) => k40Kara(s, 0), 1: (s) => k40Kara(s, 1) } };

// --- momentum: roket itkisi (küçük Δt adımlarında atılan gazın momentumu) ve tepede ayrılan cisim (vektörel momentum + sayısal atış) ---
const M40_G = 10;
// dt sürede atılan gazın momentum değişiminden ortalama kuvvet: Σ(dm·u)/T
const M40_itki = (u, q) => { const dt = 1e-3, n = 1000; let p = 0; for (let i = 0; i < n; i++) p += q * dt * u; return p / (n * dt); };
const M40_kok = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
function m40Roket(s, madde) {
  const k = s.kurgu;
  if (k === 1) { const F = M40_itki(s.u, s.q / 1000); return madde === 0 ? F : (F - s.m * M40_G) / s.m; }
  if (k === 2) { const F = M40_itki(s.u, s.q); if (madde === 0) return F / 1e6; const m = (s.M - s.mp) * 1000; return (F - m * M40_G) / m; }
  if (k === 3) { const q = M40_kok((x) => M40_itki(s.u, x) - s.F, 0, 100); if (madde === 0) return q; let kalan = s.mw, t = 0; const dt = 1e-5; while (kalan > 0) { kalan -= q * dt; t += dt; } return t * 1000; }
  if (k === 4) { const F = M40_itki(s.u, s.q / 1000); if (madde === 0) return F; let v = 0; const dt = 0.01; for (let t = 0; t < s.tb - 1e-9; t += dt) v += (F / s.M) * dt; return v; }
  const F = M40_itki(s.u, s.q); return madde === 0 ? F : M40_kok((x) => M40_itki(s.u, x) - s.m * M40_G, 0, 10);
}
S["fiz12-momentum-roket-itki-acik"] = { parts: { 0: (s) => m40Roket(s, 0), 1: (s) => m40Roket(s, 1) } };

// yerden y0 yükseklikte (vx, vy) hızlı cismin yere inene kadarki süresi ve inişteki hız bileşenleri (küçük adımlı sayısal atış)
const M40_atis = (y0, vx, vy) => { let x = 0, y = y0, wy = vy, t = 0; const dt = 1e-4; while (true) { const ny = y + wy * dt - 0.5 * M40_G * dt * dt; if (ny <= 0) { const fr = y / (y - ny); t += fr * dt; x += vx * fr * dt; wy -= M40_G * fr * dt; return { t, x, vx, vy: wy }; } y = ny; wy -= M40_G * dt; x += vx * dt; t += dt; } };
function m40Patlama(s, madde) {
  const k = s.kurgu;
  if (k === 1) { // önce p = 0; m1 batıya (−), m2 doğuya
    const v2 = -(s.m1 * -s.v1) / s.m2; if (madde === 0) return v2;
    const a = M40_atis(s.H, -s.v1, 0), b = M40_atis(s.H, v2, 0); return b.x - a.x;
  }
  if (k === 2) { const M = s.m1 + s.m2, v2 = (M * s.vx - s.m1 * 0) / s.m2; if (madde === 0) return v2; const b = M40_atis(s.H, v2, 0); return Math.hypot(b.vx, b.vy); }
  if (k === 3) { // tepe yüksekliği sayısal: hız sıfır olana kadar yükselme
    let y = 0, w = s.v0; const dt = 1e-5; while (w > 0) { y += w * dt - 0.5 * M40_G * dt * dt; w -= M40_G * dt; }
    const v2 = (s.m1 * s.v1) / s.m2; if (madde === 0) return v2; return M40_atis(y, 0, -v2).t;
  }
  if (k === 4) { const m1 = s.m1 / 1000, m2 = s.m2 / 1000, v2 = ((m1 + m2) * s.vx - m1 * s.v1) / m2; if (madde === 0) return v2; return 0.5 * m1 * s.v1 ** 2 + 0.5 * m2 * v2 ** 2 - 0.5 * (m1 + m2) * s.vx ** 2; }
  // k5: θ açısıyla atış; tepeye kadar sayısal; m1 fırlatıcıya dönecek hızı ikiye bölmeyle bul, sonra momentumdan v2
  const th = (s.s === 1 ? 37 : 53) * Math.PI / 180, sn = s.s === 1 ? 0.6 : 0.8, cs = s.s === 1 ? 0.8 : 0.6; void th;
  const vx = s.v0 * cs; let y = 0, w = s.v0 * sn, x = 0; const dt = 1e-5; while (w > 0) { y += w * dt - 0.5 * M40_G * dt * dt; w -= M40_G * dt; x += vx * dt; }
  const u1 = M40_kok((u) => x + M40_atis(y, u, 0).x, -100, 0); // m1'in iniş noktası fırlatıcı (x = 0)
  const v2 = ((s.m1 + s.m2) * vx - s.m1 * u1) / s.m2; if (madde === 0) return v2;
  return x + M40_atis(y, v2, 0).x;
}
S["fiz12-momentum-patlama-atis-acik"] = { parts: { 0: (s) => m40Patlama(s, 0), 1: (s) => m40Patlama(s, 1) } };

module.exports = S;
