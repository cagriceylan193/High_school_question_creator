// questions/fizik-elektrikalan-k11p2.js ve fizik-manyetizma-k11p2.js için bağımsız çözümler (#174).
// Şablon formüllerini kullanmaz: alan halka halka toplanır, hareketler küçük zaman adımlarıyla benzetilir,
// enerji Q²/2C yolundan, akı Ampère yasasıyla bulunur. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const K = 9e9, EPS0 = 1 / (4 * Math.PI * K), E_DEL = 3e6;

// ---------- iletken küre ----------
// Yüzeydeki yük halkalara bölünür; her halkanın eksendeki alanı toplanır (P küre dışında, eksen üstünde).
const kureAlan = (Q, R, r) => {
  const n = 4000; let E = 0;
  for (let i = 0; i < n; i++) {
    const t0 = (Math.PI * i) / n, t1 = (Math.PI * (i + 1)) / n, t = (t0 + t1) / 2;
    const dq = (Q * (Math.cos(t0) - Math.cos(t1))) / 2;           // halkadaki yük (düzgün yüzey yükü)
    const z = r - R * Math.cos(t), rho = R * Math.sin(t), d = Math.hypot(z, rho);
    E += (K * dq * z) / (d * d * d);
  }
  return E;
};
S["fiz11-elektrikalan-iletken-kure-acik"] = { parts: {
  0: (s) => (Math.abs(s.Q) * 1e-6) / (4 * Math.PI * (s.R / 100) ** 2) / EPS0 / 1000,      // Gauss: E = σ/ε₀
  1: (s) => kureAlan(Math.abs(s.Q) * 1e-6, s.R / 100, s.r / 100) / 1000,
  3: (s) => {                                                                          // ikiye bölmeyle Q_en büyük
    let lo = 0, hi = 1;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (m / (4 * Math.PI * (s.R / 100) ** 2) / EPS0 < E_DEL) lo = m; else hi = m; }
    return (s.kurgu === 3 || s.kurgu === 5) ? lo * 1e9 : lo * 1e6;
  },
} };

// ---------- yüklü top düşey atış ----------
// Elektriksel kuvvetin yönü yük işareti (qs) ve alan yönü (Ey: +1 aşağı) ile bulunur; hareket adım adım benzetilir.
const topIvme = (s) => { const m = s.m / 1000, Fe = s.q * 1e-6 * s.E * 1000; return (m * s.g + s.qs * s.Ey * Fe) / m; };
const topUcus = (s) => {
  const a = topIvme(s), dt = 1e-6; let y = 0, v = s.v0, t = 0, h = 0;
  do { v -= a * dt; y += v * dt + 0.5 * a * dt * dt; t += dt; if (y > h) h = y; } while (y > 0 || v > 0);
  const tt = t - y / v; return { h, t: tt };
};
S["fiz11-elektrikalan-yuklu-top-atis-acik"] = { parts: {
  0: (s) => s.q * 1e-6 * s.E * 1000 * 1000,
  1: (s) => topIvme(s),
  2: (s) => topUcus(s).h * 100,
  3: (s) => topUcus(s).t,
} };

// ---------- sığaç ----------
const sigacBirimQ = { 3: 1e-3 }, sigacBirimU = { 1: 1e-6, 2: 1e-9, 3: 1e-3, 4: 1e-9, 5: 1e-6 };
const sigacU = (Q, C) => (Q * Q) / (2 * C);                                           // J (Q C, C F)
S["fiz11-elektrikalan-sigac-durum-acik"] = { parts: {
  0: (s) => s.C * 1e-9 * s.V * 1e9 * (sigacBirimQ[s.kurgu] || 1),
  1: (s) => s.V / (s.d / 1000) / 1000,
  2: (s) => sigacU(s.C * 1e-9 * s.V, s.C * 1e-9) / sigacBirimU[s.kurgu],
  3: (s) => {
    const C = s.C * 1e-9, C2 = C / s.kk, Q = C * s.V;
    const U2 = s.bagli === 1 ? sigacU(C2 * s.V, C2) : sigacU(Q, C2);
    return U2 / sigacBirimU[s.kurgu];
  },
} };

// ---------- ışın saptırma ----------
// Levhalar arasında küçük adımlarla ilerlenir, sonra çıkıştaki eğimle ekrana kadar doğru çizilir.
const sapma = (s) => {
  const E = s.V / (s.d / 100), a = (s.qc * E) / s.m, L = s.L / 100, D = s.D / 100, n = 200000, dt = L / s.v0 / n;
  let x = 0, y = 0, vy = 0;
  for (let i = 0; i < n; i++) { y += vy * dt + 0.5 * a * dt * dt; vy += a * dt; x += s.v0 * dt; }
  return { E, a, y1: y, Y: y + (vy / s.v0) * D };
};
S["fiz11-elektrikalan-isin-saptirma-ekran-acik"] = { parts: {
  0: (s) => sapma(s).E / 1000,
  1: (s) => sapma(s).a / s.ca,
  2: (s) => sapma(s).y1 * 1000,
  3: (s) => sapma(s).Y * 1000,
} };

// ---------- kütle spektrometresi ----------
// Hız: hız seçicide elektrik ve manyetik kuvvet dengesi ya da iş–enerji; yörünge: hız vektörü her adımda
// qB/m·dt kadar döndürülür, iyon filme (y = 0) dönene kadar izlenir.
const E_C = 1.6e-19, U_KG = 1.66e-27;
const iyonHiz = (s, A) => (s.hs === 1 ? (s.E * 1000) / s.B1 : Math.sqrt((2 * s.z * E_C * s.U) / (A * U_KG)));
const yorunge = (s, A) => {
  const m = A * U_KG, q = s.z * E_C, v = iyonHiz(s, A), w = (q * s.B) / m, n = 200000, dt = Math.PI / w / n * 1.001;
  let x = 0, y = 0, vx = 0, vy = -v, t = 0;
  for (let i = 0; i < 2 * n; i++) {
    const c = Math.cos(w * dt), sn = Math.sin(w * dt), nx = vx * c - vy * sn, ny = vx * sn + vy * c;
    const yy = y + (vy + ny) / 2 * dt;
    if (i > 10 && yy >= 0) { const f = -y / (yy - y); return { d: x + ((vx + nx) / 2) * dt * f, t: t + dt * f }; }
    x += ((vx + nx) / 2) * dt; y = yy; vx = nx; vy = ny; t += dt;
  }
  return { d: NaN, t: NaN };
};
S["fiz11-manyetizma-kutle-spektrometresi-acik"] = { parts: {
  0: (s) => iyonHiz(s, s.A1) / 1e5,
  1: (s) => (yorunge(s, s.A1).d / 2) * 100,
  2: (s) => (yorunge(s, s.A2).d - yorunge(s, s.A1).d) * 1000,
  3: (s) => yorunge(s, s.A1).t * 1e6 * (3.14 / Math.PI),                              // soruda π = 3,14
} };

// ---------- akım makarası ----------
// Ampère yasası: B·ℓ = μ₀·N·I (π = 3 ile μ₀ = 12·10⁻⁷); akı Φ = B·A.
const MU0 = 4 * 3 * 1e-7;
const makaraB = (N, I, l) => (MU0 * (N / (l / 100))) * I;
S["fiz11-manyetizma-makara-aki-acik"] = { parts: {
  0: (s) => makaraB(s.N, s.I, s.l) * s.cB,
  1: (s) => makaraB(s.N, s.I, s.l) * (s.A / 10000) * s.cF,
  2: (s) => { let lo = 0, hi = 10000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (makaraB(s.N, m, s.l) * s.cB < s.Bh) lo = m; else hi = m; } return lo; },
} };

module.exports = S;
