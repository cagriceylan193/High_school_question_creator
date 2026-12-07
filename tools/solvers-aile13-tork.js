// questions/fizik-aile13-tork.js için bağımsız çözümler (K14 parti 10, aile-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-tork-kutle-merkezi-acik ----
// A (x = 0, kütle m1) ve B (x = D, kütle m2): kütle merkezi, tork dengesi m1·x = m2·(D − x) denkleminin ikili aramayla çözümü.
function kmIkili(m1, m2, D) {
  let lo = 0, hi = D;
  for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (m1 * mid > m2 * (D - mid)) hi = mid; else lo = mid; }
  return (lo + hi) / 2;
}
// Dış kuvvet yok: momentum sıfır → vA·m1 = −vB·m2; göreli uzaklaşma hızı u ile adım adım ilerlet.
function yerDegis(m1, m2, delta) {
  const T = 1, u = delta / T; // A'ya göre B'nin göreli hızı
  const vA = -m2 * u / (m1 + m2), vB = vA + u; // momentum: m1·vA + m2·vB = 0
  let xa = 0, xb = 0; const n = 1000;
  for (let i = 0; i < n; i++) { xa += vA * T / n; xb += vB * T / n; }
  return { A: Math.abs(xa), B: Math.abs(xb) };
}
const delta = (s) => (s.kurgu === 1 ? s.D : s.kurgu === 2 ? s.L : s.vr * s.t);
S["fiz12-tork-kutle-merkezi-acik"] = {
  parts: {
    0: (s) => (s.kurgu >= 4 ? kmIkili(s.mA, s.mB, s.d) : kmIkili(s.m1, s.m2, s.kurgu === 2 ? s.L / 2 : s.D)),
    1: (s) => (s.kurgu >= 4 ? undefined : yerDegis(s.m1, s.m2, delta(s)).A), // k4–5: seçmeli madde
    2: (s) => (s.kurgu >= 4 ? s.d - kmIkili(s.mA, s.mB, s.d) : yerDegis(s.m1, s.m2, delta(s)).B),
  },
};

// ---- fiz12-tork-makara-ip-acik ----
// Newton + tork denklemleri 3×3 doğrusal sistem olarak (bilinmeyenler a, T1, T2) Gauss ile; hız/ω zaman adımlı kinematikle.
function makaraSistemi(s) {
  const g = 10, m1 = s.m1, m2 = s.m2, sn = s.sn, I = s.c * s.M * s.R * s.R, R = s.R;
  // m1: T1 − m1·g·sn = m1·a ; m2: m2·g − T2 = m2·a ; makara: (T2 − T1)·R = I·a / R
  const M = [[m1, -1, 0, -m1 * g * sn], [m2, 0, 1, m2 * g], [I / (R * R), 1, -1, 0]];
  if (m1 === 0) { M[0] = [0, 1, 0, 0]; } // tek taraflı: T1 = 0
  for (let c = 0; c < 3; c++) { // Gauss
    let p = c; for (let r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < 3; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k < 4; k++) M[r][k] -= f * M[c][k]; }
  }
  return { a: M[0][3] / M[0][0], T1: M[1][3] / M[1][1], T2: M[2][3] / M[2][2] };
}
function omegaSonu(s, a) { // zaman adımı: h kadar inene dek
  const dt = 1e-5; let y = 0, v = 0, t = 0;
  while (y < s.h) { v += a * dt; y += v * dt; t += dt; }
  return v / s.R;
}
S["fiz12-tork-makara-ip-acik"] = {
  parts: {
    0: (s) => makaraSistemi(s).a,
    1: (s) => makaraSistemi(s).T2,
    2: (s) => omegaSonu(s, makaraSistemi(s).a),
  },
};

// ---- fiz12-tork-acisal-momentum-acik ----
// Disk eylemsizlik momenti halka halka toplanır (şablondaki ½MR² kullanılmaz); K farkı L²/2·(1/I₂ − 1/I₁) ile hesaplanır.
function diskI(M, R) { let I = 0; const n = 4000; for (let i = 0; i < n; i++) { const r = (i + 0.5) * R / n, dm = M * 2 * r * (R / n) / (R * R); I += dm * r * r; } return I; }
function amSistem(s) {
  let I1, I2, L, w2, dK;
  if (s.kurgu === 1) { I1 = s.I1; I2 = s.I2; }
  else if (s.kurgu === 2) { I1 = s.I0 + 2 * s.m * s.r1 ** 2; I2 = s.I0 + 2 * s.m * s.r2 ** 2; }
  else if (s.kurgu === 3) { I1 = diskI(s.M1, s.R1); I2 = I1 + diskI(s.M2, s.R2); }
  else if (s.kurgu === 5) { I1 = diskI(s.M, s.R); I2 = I1 + s.m * s.R * s.R; }
  if (s.kurgu === 4) { // işaretli toplam: wheel +It·wt → −It·wt, kalanı kişi alır
    L = s.It * s.wt; w2 = (L - (-s.It * s.wt)) / s.Ik; dK = 0.5 * s.Ik * w2 * w2; return { L, w2, dK };
  }
  L = I1 * s.w1; w2 = L / I2; dK = (L * L / 2) * (1 / I2 - 1 / I1);
  return { L, w2, dK };
}
S["fiz12-tork-acisal-momentum-acik"] = {
  parts: {
    0: (s) => amSistem(s).L,
    1: (s) => amSistem(s).w2,
    2: (s) => amSistem(s).dK,
  },
};

// ---- fiz12-tork-devrilme-kayma-acik ----
// Her kurguda parametre (ivme, hız, kuvvet, açı, açısal hız) artırılır; "ikili arama" ile kayma ve devrilme koşullarının
// ilk bozulduğu değer bulunur. Kayma: gerekli sürtünme > μ·N. Devrilme: yer tepkisinin etki noktası taban dışına çıkar.
function ikiliAra(bozuldu, hi) {
  let lo = 0;
  for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (bozuldu(mid)) hi = mid; else lo = mid; }
  return (lo + hi) / 2;
}
const G13 = 10;
function esikler(s) {
  const k = s.kurgu;
  if (k === 1) { // a (m/s²): N = m·g, gerekli f = m·a; tepki noktası arka kenardan x = b/2 − a·H/(2g)
    return [ikiliAra((a) => a > s.mu * G13, 100), ikiliAra((a) => s.b / 2 - a * s.H / (2 * G13) < 0, 100)];
  }
  if (k === 2) { // v (m/s) → km/h: gerekli f = v²/r (kütle başına); tepki noktası dış tekerlekten x = t/2 − (v²/r)·hc/g
    const f = (v) => v * v / s.r;
    return [3.6 * ikiliAra((v) => f(v) > s.mu * G13, 200), 3.6 * ikiliAra((v) => s.t / 2 - f(v) * s.hc / G13 < 0, 200)];
  }
  if (k === 3) { // F (N): ön alt kenara göre tork → N'nin kenardan uzaklığı x = (m·g·b/2 − F·y) / (m·g)
    return [ikiliAra((F) => F > s.mu * s.m * G13, 1e5), ikiliAra((F) => (s.m * G13 * s.b / 2 - F * s.y) / (s.m * G13) < 0, 1e5)];
  }
  if (k === 4) { // θ (derece): kayma tanθ > μ; devrilme: ağırlık merkezinin alt kenardan yatay uzaklığı (b/2)cosθ − (h/2)sinθ < 0
    const r = (d) => d * Math.PI / 180;
    return [ikiliAra((d) => Math.sin(r(d)) > s.mu * Math.cos(r(d)), 89.999), ikiliAra((d) => s.b / 2 * Math.cos(r(d)) - s.h / 2 * Math.sin(r(d)) < 0, 89.999)];
  }
  // k5: ω (rad/s): gerekli f = ω²·r; devrilme: x = b/2 − ω²·r·h/(2g)
  return [ikiliAra((w) => w * w * s.r > s.mu * G13, 100), ikiliAra((w) => s.b / 2 - w * w * s.r * s.h / (2 * G13) < 0, 100)];
}
S["fiz12-tork-devrilme-kayma-acik"] = { parts: { 0: (s) => esikler(s)[0], 1: (s) => esikler(s)[1] } };

module.exports = S;
