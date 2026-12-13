// questions/fizik-atom-aile37-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-atom-bozunma-zinciri-acik ----
// Çekirdek {A, Z} adım adım bozundurulur (α: A−4, Z−2; β⁻: Z+1; β⁺: Z−1; γ: değişmez; n yakalama: A+1).
// Bilinmeyen sayılar (α, β) tam sayı aramasıyla bulunur; ters soru (ana çekirdek) aday çekirdekleri ileri bozundurarak aranır.
const BOZ = { "α": (c) => ({ A: c.A - 4, Z: c.Z - 2 }), "β-": (c) => ({ A: c.A, Z: c.Z + 1 }), "β+": (c) => ({ A: c.A, Z: c.Z - 1 }), "γ": (c) => c, "n": (c) => ({ A: c.A + 1, Z: c.Z }) };
const zincir = (c, adimlar) => adimlar.reduce((x, k) => BOZ[k](x), c);
const tekrar = (k, n) => Array(n).fill(k);
function sayilariBul(c0, c1, beta) { // c0'dan c1'e götüren (nα, nβ) çiftini ara
  for (let na = 0; na <= 20; na++) for (let nb = 0; nb <= 20; nb++) {
    const c = zincir(c0, [...tekrar("α", na), ...tekrar(beta, nb)]);
    if (c.A === c1.A && c.Z === c1.Z) return { na, nb };
  }
  return { na: NaN, nb: NaN };
}
const BZ_K1 = [[238, 92, 206, 82], [232, 90, 208, 82], [235, 92, 207, 82], [238, 92, 226, 88], [226, 88, 206, 82], [232, 90, 220, 86], [237, 93, 209, 83]];
const BZ_K2 = [[234, 90], [228, 88], [214, 82], [230, 90], [222, 86]];
const BZ_SIRA = [["α", "β-", "β-", "α"], ["β-", "α", "γ", "α"], ["α", "γ", "α", "α", "β-"], ["β-", "β-", "α", "γ"]];
const BZ_K4 = [[206, 82, 8, 6], [206, 82, 5, 4], [206, 82, 4, 4], [208, 82, 6, 4], [208, 82, 4, 2], [207, 82, 7, 4], [207, 82, 5, 3]];
const BZ_K5 = [[238, 92, 2], [232, 90, 2], [59, 27, 1], [98, 42, 1], [197, 79, 1], [23, 11, 1]];
function bozunma(s) {
  const k = s.kurgu;
  if (k === 1) {
    const [A0, Z0, A1, Z1] = BZ_K1[s.i - 1], r = sayilariBul({ A: A0, Z: Z0 }, { A: A1, Z: Z1 }, "β-");
    return [r.na, r.nb, (A0 - Z0) - (A1 - Z1)];
  }
  if (k === 2) {
    const [A0, Z0] = BZ_K2[s.s - 1], c = zincir({ A: A0, Z: Z0 }, BZ_SIRA[s.q - 1]);
    return [c.A, c.Z, c.A - c.Z];
  }
  if (k === 3) {
    const r = sayilariBul({ A: s.A0, Z: s.Z0 }, { A: s.A1, Z: s.Z1 }, "β+");
    return [r.na, r.nb, s.A1 - s.Z1];
  }
  if (k === 4) {
    const [A1, Z1, na, nb] = BZ_K4[s.j - 1], adim = [...tekrar("α", na), ...tekrar("β-", nb)];
    for (let A = A1; A <= A1 + 80; A++) for (let Z = Z1 - 10; Z <= Z1 + 30; Z++) {
      const c = zincir({ A, Z }, adim);
      if (c.A === A1 && c.Z === Z1) return [A, Z, A - Z];
    }
    return [NaN, NaN, NaN];
  }
  const [A0, Z0, nb] = BZ_K5[s.r - 1], c1 = zincir({ A: A0, Z: Z0 }, ["n"]), c2 = zincir(c1, tekrar("β-", nb));
  return [c1.A - c1.Z, c2.Z, c2.A - c2.Z];
}
S["fiz12-atom-bozunma-zinciri-acik"] = {
  parts: { 0: (s) => bozunma(s)[0], 1: (s) => bozunma(s)[1], 2: (s) => bozunma(s)[2] },
};

// ---- fiz12-atom-uyarilma-carpisma-acik ----
// Düzey tablosu (eV) üzerinde arama: ulaşılabilen en yüksek düzey, enerjisi tam eşleşen düzey, geçiş çiftlerinin sayımı,
// en küçük enerji aralığı; k5'te elektron, enerjisi yettikçe çarpışma döngüsüyle atom uyarır.
const UY = { hg: [-10.4, -5.5, -3.7, -1.6], a: [-10, -6, -5, -3.8], b: [-12.4, -9.3, -7.44, -6.2], na: [-5.14, -3.03, -1.95, -1.38], li: [-5.4, -3.5, -2, -1.5], k: [-4.3, -2.7, -1.7, -1.1], y: [-10, -8.4, -6.5, -4], z: [-9, -6.9, -5.2, -3.3] };
const HCe = 1240, ME = 9.1e-31, QE = 1.6e-19;
function uyarilma(s) {
  const k = s.kurgu;
  if (k === 1) {
    const E = UY.hg, K = s.V; // e·V
    let n = 1; E.forEach((e, i) => { if (e - E[0] <= K + 1e-9) n = i + 1; });
    const dE = E[n - 1] - E[0];
    return [n, K - dE, HCe / dE];
  }
  if (k === 2) {
    const E = s.at === 1 ? UY.a : UY.b, Ef = HCe / s.lam;
    const n = E.findIndex((e) => Math.abs(e - E[0] - Ef) < 1e-6) + 1;
    let sayi = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) sayi++;
    return [Ef, n || NaN, sayi];
  }
  if (k === 3) {
    const E = UY.na, dE = s.K - s.Kp, n = E.findIndex((e) => Math.abs(e - E[0] - dE) < 1e-6) + 1;
    let gmin = Infinity; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) gmin = Math.min(gmin, E[j] - E[i]);
    return [dE, n || NaN, HCe / gmin];
  }
  if (k === 4) {
    const E = s.at === 1 ? UY.li : UY.k, Ef = HCe / s.lam, Ke = Ef - (0 - E[0]);
    return [Ef, Ke, Math.sqrt((2 * Ke * QE) / ME) / 1e6];
  }
  const E = s.at === 1 ? UY.y : UY.z, d1 = E[1] - E[0];
  let K = s.K, n = 0;
  while (K >= d1 - 1e-9) { K -= d1; n++; }
  return [d1, n, K];
}
S["fiz12-atom-uyarilma-carpisma-acik"] = {
  parts: { 0: (s) => uyarilma(s)[0], 1: (s) => uyarilma(s)[1], 2: (s) => uyarilma(s)[2] },
};

// ---- fiz12-modern-x-isini-tupu-acik ----
// SI birimlerinde: elektron enerjisi joule cinsinden (q·V), foton enerjisi E = (h·c)·(1/λ) ile; h·c, 1240 eV·nm'nin joule·metre karşılığı.
const QX = 1.6e-19, HC_JM = 1240 * QX * 1e-9, CX = 3e8;
function xisini(s) {
  const k = s.kurgu, lamMin = (Vvolt) => HC_JM / (QX * Vvolt); // m
  if (k === 1) { const EJ = QX * s.V * 1e3, L = lamMin(s.V * 1e3); return [EJ / 1e-15, L / 1e-12, CX / L / 1e18]; }
  if (k === 2) { const a = lamMin(s.V1 * 1e3), b = lamMin(s.V2 * 1e3); return [a / 1e-12, b / 1e-12, a / b]; }
  if (k === 3) {
    const Ephot = HC_JM / (s.lm * 1e-12), V = Ephot / QX; // volt
    return [V / 1e3, Math.sqrt((2 * Ephot) / 9.1e-31) / 1e7, (s.I * 1e-3) / QX / 1e15];
  }
  if (k === 4) { const P = s.V * 1e3 * s.I * 1e-3; return [lamMin(s.V * 1e3) / 1e-12, P, P - P * s.eta / 100]; }
  const E0 = QX * s.V * 1e3, Ef = HC_JM / (s.lam * 1e-12), keV = QX * 1e3;
  return [lamMin(s.V * 1e3) / 1e-12, Ef / keV, (E0 - Ef) / keV];
}
S["fiz12-modern-x-isini-tupu-acik"] = {
  parts: { 0: (s) => xisini(s)[0], 1: (s) => xisini(s)[1], 2: (s) => xisini(s)[2] },
};

// ---- fiz12-modern-de-broglie-acik ----
// Sürat önce enerjiden bulunur (v = √(2K/m)), momentum p = m·v, λ = h / p; ters soruda K = p²/2m'den gerilim.
const HP = 6.63e-34, MEL = 9.1e-31, MPR = 1.67e-27, QQ = 1.6e-19;
function debroglie(s) {
  const k = s.kurgu;
  if (k === 1) { const K = QQ * s.V, v = Math.sqrt((2 * K) / MEL), p = MEL * v; return [K / 1e-18, p / 1e-24, HP / p / 1e-12]; }
  if (k === 2) { const p = MPR * s.v, K = (p * p) / (2 * MPR); return [p / 1e-24, HP / p / 1e-12, (K / QQ) * 1e3]; }
  if (k === 3) { const K = QQ * s.V * 1e3, v = Math.sqrt((2 * K) / MPR); return [K / 1e-16, v / 1e5, HP / (MPR * v) / 1e-15]; }
  if (k === 4) {
    const m = [0.057, 0.145, 0.16, 0.27, 0.43][s.b - 1], p = m * s.v, lb = HP / p, le = HP / (MEL * s.v);
    return [p, lb / 1e-34, le / lb / 1e29];
  }
  const p = HP / (s.lam * 1e-12), v = p / MEL, K = 0.5 * MEL * v * v;
  return [p / 1e-24, v / 1e6, K / QQ];
}
S["fiz12-modern-de-broglie-acik"] = {
  parts: { 0: (s) => debroglie(s)[0], 1: (s) => debroglie(s)[1], 2: (s) => debroglie(s)[2] },
};

// Yay sistemleri: eşdeğer k'yı düzenekten kur, sonra ω = √(k/m) ile T, f, v_maks, a_maks, sıkışma (π = 3, g = 10).
const YAY = (s) => {
  const PI = 3, g = 10, kur = s.kurgu;
  let k, m, A = null; // SI
  if (kur === 1) { k = 1 / (1 / s.k1 + 1 / s.k2); m = s.m; }
  else if (kur === 2) { k = s.k * 1000 * 4; m = s.M; A = s.A / 100; }
  else if (kur === 3) { k = s.k1 + s.k2; m = s.m; A = s.A / 100; } // biri uzar, öteki sıkışır: kuvvetler aynı yönde
  else if (kur === 4) { const yarim = s.k0 * 2; k = yarim + yarim; m = s.m; }
  else { k = 2 * s.k * 1000; m = s.mt * 1000; }
  const w = Math.sqrt(k / m), T = 2 * PI / w;
  return { kur, k, m, A, w, T, g, yarim: s.k0 * 2 };
};
S["fiz12-bhh-yay-sistemi-acik"] = {
  parts: {
    0: (s) => { const y = YAY(s); if (y.kur === 4) return y.yarim; return (y.kur === 2 || y.kur === 5) ? y.k / 1000 : y.k; },
    1: (s) => { const y = YAY(s); if (y.kur === 2) return 1 / y.T; if (y.kur === 5) return y.T / 2; return y.T; },
    2: (s) => {
      const y = YAY(s);
      if (y.kur === 1 || y.kur === 4) return y.m * y.g / y.k * 100; // statik uzama, cm
      if (y.kur === 2) return y.w * y.A * 100; // cm/s
      if (y.kur === 3) return y.w * y.w * y.A; // m/s²
      return s.v / y.w * 100; // ½mv² = ½kA² → A = v/ω, cm
    },
  },
};

// Sarkaçlı saat: saat her salınımı T0 kabul eder; gösterilen süre = gerçek süre · T0/T′ (π = 3,14).
const SAAT = { gun: 86400, pi: 3.14 };
const geriKalma = (T0, T1) => SAAT.gun * (1 - T0 / T1);
S["fiz12-bhh-sarkac-saat-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu;
      if (k === 1) { const r = 6400, gh = 9.8 * r * r / ((r + s.h) * (r + s.h)); return gh; }
      if (k === 2) { const a = s.mt === 1 ? 12e-6 : 19e-6; return s.L0 * a * s.dT * 1000; }
      if (k === 3) { const say = (SAAT.gun - s.d) / 2; return SAAT.gun / say; }
      if (k === 4) { const gA = [9.832, 9.806, 9.832][s.p - 1], gB = [9.780, 9.780, 9.806][s.p - 1]; return 2 * Math.sqrt(gA / gB); }
      const L1 = s.L0 + s.dL / 1000; return 2 * SAAT.pi * Math.sqrt(L1 / 9.8);
    },
    1: (s) => {
      const k = s.kurgu, pi = SAAT.pi;
      if (k === 1) { const r = 6400, gh = 9.8 * (r / (r + s.h)) ** 2, Lsarkac = 9.8 * 4 / (4 * pi * pi); return 2 * pi * Math.sqrt(Lsarkac / gh); }
      if (k === 2) { const a = s.mt === 1 ? 12e-6 : 19e-6, L1 = s.L0 * (1 + a * s.dT); return (2 * pi * Math.sqrt(L1 / 9.8) - 2 * pi * Math.sqrt(s.L0 / 9.8)) * 1000; }
      if (k === 3) { const T1 = SAAT.gun / ((SAAT.gun - s.d) / 2); return 4 * pi * pi * s.L / (T1 * T1); }
      if (k === 4) { const gA = [9.832, 9.806, 9.832][s.p - 1], gB = [9.780, 9.780, 9.806][s.p - 1]; return geriKalma(2, 2 * Math.sqrt(gA / gB)); }
      const T0 = 2 * pi * Math.sqrt(s.L0 / 9.8), T1 = 2 * pi * Math.sqrt((s.L0 + s.dL / 1000) / 9.8); return geriKalma(T0, T1);
    },
    2: (s) => {
      const k = s.kurgu, pi = SAAT.pi;
      if (k === 1) { const r = 6400; return geriKalma(2, 2 * (r + s.h) / r); }
      if (k === 2) { const a = s.mt === 1 ? 12e-6 : 19e-6; return geriKalma(1, Math.sqrt(1 + a * s.dT)); }
      if (k === 3) { const T1 = SAAT.gun / ((SAAT.gun - s.d) / 2), g = 4 * pi * pi * s.L / (T1 * T1), Ldogru = g * 4 / (4 * pi * pi); return (s.L - Ldogru) * 1000; }
      if (k === 4) { const gA = [9.832, 9.806, 9.832][s.p - 1], gB = [9.780, 9.780, 9.806][s.p - 1]; return (gA - gB) * 4 / (4 * pi * pi) * 1000; }
      const T0 = 2 * pi * Math.sqrt(s.L0 / 9.8), T1 = 2 * pi * Math.sqrt((s.L0 + s.dL / 1000) / 9.8); return 3600 / geriKalma(T0, T1);
    },
  },
};

// Devrilme sınırı: devrilme kenarına (aks, alt kenar, iz) göre tork dengesi; g = 10.
const G10 = 10, DERECE = 180 / Math.PI;
S["fiz12-tork-devrilme-siniri-acik"] = {
  parts: {
    0: (s) => {
      switch (s.kurgu) {
        case 1: return s.M * G10 * s.d1;
        case 2: { const W = s.m * G10, kol = s.w / 2; return W * kol / s.h; }
        case 3: return Math.atan2(s.b / 2, s.H) * DERECE;
        case 4: { const kmKenar = s.L / 2 - s.o; return s.mp * G10 * kmKenar; }
        default: return G10 * (s.w / 2) / (s.H / 2); // a·H/2 = g·w/2
      }
    },
    1: (s) => {
      switch (s.kurgu) {
        case 1: return (s.M * G10 * s.d1) / (G10 * s.d2);
        case 2: { const F = s.m * G10 * (s.w / 2) / s.h; return F / (s.m * G10); }
        case 3: return Math.atan2(s.b / 2, s.H + s.dH) * DERECE;
        case 4: { const tk = s.mp * G10 * (s.L / 2 - s.o); return tk / (s.M * G10); }
        default: { const a = G10 * s.w / s.H, v = s.vk * 1000 / 3600; return v * v / (2 * a); }
      }
    },
    2: (s) => {
      switch (s.kurgu) {
        case 1: { const tork = s.M * G10 * s.d1 - s.mL * G10 * s.d2; return tork / s.b / 1000; }
        case 2: return (s.w / 2) / s.mu; // μmg·h = mg·w/2
        case 3: return (s.b / 2) / Math.tan(s.ts / DERECE);
        case 4: { const sag = s.M * G10 * s.o, sol = s.mp * G10 * (s.L / 2 - s.o); return (sag - sol) / (G10 * (s.L - s.o)); }
        default: { const a = G10 * s.w / s.H, v = s.vk * 1000 / 3600; return v / a; }
      }
    },
  },
};

// Bir ucundan menteşeli cisimler: τ = Σ m g x, I = Σ (çubuk mL²/3 + nokta mr²), α = τ/I, ω enerjiden.
const cubukI = (m, L) => m * L * L / 3;
S["fiz12-tork-serbest-cubuk-acik"] = {
  parts: {
    0: (s) => {
      switch (s.kurgu) {
        case 1: return s.m * G10 * (s.L / 2);
        case 2: return s.F * s.r;
        case 3: return s.mt * 1000 * G10 * (s.H / 2) / 1e6;
        case 4: return s.m * G10 * s.L / 2 + s.M * G10 * s.L;
        default: { const c = [0.87, 0.8, 0.6][s.k - 1]; return s.mt * 1000 * G10 * (s.L / 2) * c / 1000; }
      }
    },
    1: (s) => {
      switch (s.kurgu) {
        case 1: return s.m * G10 * (s.L / 2) / cubukI(s.m, s.L);
        case 2: return s.F * s.r / cubukI(s.m, s.d);
        case 3: { const ust = s.mt * 1000 * G10 * s.H / 2; return Math.sqrt(2 * ust / cubukI(s.mt * 1000, s.H)); }
        case 4: return cubukI(s.m, s.L) + s.M * s.L * s.L;
        default: { const c = [0.87, 0.8, 0.6][s.k - 1], m = s.mt * 1000; return m * G10 * (s.L / 2) * c / cubukI(m, s.L); }
      }
    },
    2: (s) => {
      switch (s.kurgu) {
        case 1: { const dU = s.m * G10 * s.L / 2; return Math.sqrt(2 * dU / cubukI(s.m, s.L)); }
        case 2: { const alfa = s.F * s.r / cubukI(s.m, s.d); return alfa * s.t * s.d; }
        case 3: { const w = Math.sqrt(2 * (s.mt * 1000 * G10 * s.H / 2) / cubukI(s.mt * 1000, s.H)); return w * s.H; }
        case 4: { const t = s.m * G10 * s.L / 2 + s.M * G10 * s.L; return t / (cubukI(s.m, s.L) + s.M * s.L * s.L); }
        default: { const sn = [0.5, 0.6, 0.8][s.k - 1], m = s.mt * 1000, dU = m * G10 * (s.L / 2) * sn; return Math.sqrt(2 * dU / cubukI(m, s.L)); }
      }
    },
  },
};


// Yay ölçümü: önce ölçümden SI birimlerinde k (Hooke: kuvvet / uzama), sonra ω = √(k/m) ile T = 2π/ω, f = ω/2π (π = 3, g = 10).
S["fiz12-bhh-yay-olcum-kolay"] = (s) => {
  const PI = 3, g = 10, kur = s.kurgu;
  const hooke = (kuvvet, uzamaCm) => kuvvet / (uzamaCm / 100);
  if (kur === 1) { const k = hooke(s.m1 * g, s.x1), w = Math.sqrt(k / s.m2); return 2 * PI / w; }
  if (kur === 2) { const k = hooke(s.k * 0.08, 8), w = Math.sqrt(k / s.m); return w / (2 * PI); } // grafikteki x = 8 cm noktası
  if (kur === 3) { const k = hooke(s.ms * g, s.x), w = Math.sqrt(k / s.M); return 2 * PI / w; }
  if (kur === 4) return Math.sqrt(hooke(s.F, s.x) / s.m);
  const k = hooke((s.m2 - s.m1) * g, s.L2 - s.L1), w = Math.sqrt(k / s.m3);
  return 10 * (2 * PI / w);
};

// Grafik okuma: grafiği sayısal örnekleyip genliği (en büyük |değer|) ve periyodu (aynı yönde ardışık sıfır geçişleri) bulur,
// sonra türetilmiş niceliği hesaplar (π = 3).
const grafikOku = (fn, Y, T, n) => {
  const N = 6000, dt = (n * T) / N, val = (t) => Y * fn(t / T);
  let tepe = 0; const yukari = [];
  for (let i = 0; i <= N; i++) {
    const t = i * dt, a = val(t), b = val(t + dt); tepe = Math.max(tepe, Math.abs(a));
    if (a < 0 && b >= 0) { const tc = t - a * dt / (b - a); if (!yukari.length || tc - yukari[yukari.length - 1] > T / 4) yukari.push(tc); }
  }
  return { A: tepe, T: yukari.length >= 2 ? yukari[1] - yukari[0] : NaN };
};
S["fiz12-bhh-grafik-okuma-kolay"] = (s) => {
  const PI = 3, kur = s.kurgu, sn = (u) => Math.sin(2 * Math.PI * u), cs = (u) => Math.cos(2 * Math.PI * u);
  if (kur === 1) { const g = grafikOku(sn, s.A, s.T, 2.5), w = 2 * PI / g.T; return (g.A / 100) * w * w; }
  if (kur === 2) { const g = grafikOku(cs, s.vm, s.T, 2.5), w = 2 * PI / g.T; return g.A / w; }
  if (kur === 3) { const g = grafikOku((u) => -sn(u), s.amx, s.T, 2.5), w = 2 * PI / g.T; return (g.A / w) * 100; }
  if (kur === 4) { const g = grafikOku(sn, s.A, s.T / 1000, 3.5); return 1 / g.T; }
  const g = grafikOku((u) => -cs(u), s.A, s.T, 3);
  return 2 * PI / g.T;
};

// Compton: açıdan cos (derece → radyan, en yakın verilen değere yuvarlanmış metin değerleri yerine gerçek cos'un 0,05 içindeki tablo değeri),
// kayma λ_C(1 − cos θ); enerji ↔ dalga boyu E (keV) = 1240 / λ (pm).
const LC = 2.4, HC_KEVPM = 1240;
const cosTablo = (der) => { const c = Math.cos(der * Math.PI / 180); return [1, 0.8, 0.6, 0.5, 0, -0.5, -0.6, -0.8, -1].reduce((b, x) => (Math.abs(x - c) < Math.abs(b - c) ? x : b)); };
const kayma = (der) => LC * (1 - cosTablo(der));
S["fiz12-modern-compton-kolay"] = (s) => {
  const kur = s.kurgu;
  if (kur === 1) return s.lam + kayma(s.th);
  if (kur === 2) return HC_KEVPM / (s.lam + kayma(180));
  if (kur === 3) return s.L2 - kayma(s.th); // metindeki ölçülen λ'den geriye
  if (kur === 4) { const a1 = [60, 53, 37, 60, 53][s.j - 1], a2 = [120, 127, 143, 143, 120][s.j - 1]; return (s.lam + kayma(a2)) - (s.lam + kayma(a1)); }
  return HC_KEVPM / s.E + kayma(90);
};

// Foton momentumu: SI birimlerinde p = E/c (E = h·f = h·c/λ), ışık basıncı F = (1 + yansıma)·P/c, elektron p = √(2mK) ya da m·v.
const C0 = 3e8, H0 = 6.63e-34, M_EL = 9.1e-31, EV = 1.6e-19;
S["fiz12-modern-foton-momentum-kolay"] = (s) => {
  const kur = s.kurgu;
  if (kur === 1) { const f = C0 / (s.lam * 1e-9), E = H0 * f; return E / C0 / 1e-27; }
  if (kur === 2) return (s.E * 1e3 * EV) / C0 / 1e-24;
  if (kur === 3) { const P = 1360 * s.a * s.a, yansima = 1; return ((1 + yansima) * P / C0) * 1e3; }
  if (kur === 4) { const K = s.V * EV, pe = Math.sqrt(2 * M_EL * K), pg = K / C0; return pe / pg; }
  const p = H0 / (s.lam * 1e-9); return p / M_EL / 1e3;
};

module.exports = S;
