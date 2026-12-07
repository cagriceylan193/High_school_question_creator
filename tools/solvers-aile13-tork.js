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

module.exports = S;
