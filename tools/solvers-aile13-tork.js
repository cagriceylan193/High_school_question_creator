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

module.exports = S;
