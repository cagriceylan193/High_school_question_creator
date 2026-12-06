// questions/fizik-aile4.js için bağımsız çözümler: şablonun formüllerini kullanmaz; durumu benzetir (sayısal integral, vektör toplamı, zaman adımlı benzetim).
"use strict";
const S = {};
const MU0 = 4e-7 * Math.PI;
// Biot–Savart: sonsuz uzun düz telin r uzaklıktaki alanı; dz = r·cosh(t)... yerine z = r·sinh(t) değişimiyle Simpson integrali (T = ±18)
function biot(I, r) {
  const n = 4000, T = 18, h = (2 * T) / n; let sum = 0;
  for (let i = 0; i <= n; i++) {
    const t = -T + i * h, w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2;
    sum += w / (r * Math.cosh(t) ** 2);   // dB = μ0·I/(4π) · r·dz / (r²+z²)^{3/2},  z = r sinh t
  }
  return (MU0 * I / (4 * Math.PI)) * sum * h / 3 * 1;  // Tesla
}

S["fiz10-manyetizma-duz-tel-alan-kolay"] = (s) => {
  const k = s.kurgu;
  const IA = k === 5 ? s.I * 1000 : s.I;                       // A
  const rM = k === 2 || k === 3 ? s.r / 100 : k === 4 ? s.r / 1000 : s.r;   // m
  return biot(IA, rM) * 1e6;                                   // μT
};

// düz telin alanı + Dünya alanı: 3B vektörlerle (x doğu, y kuzey, z yukarı); telin alanı Biot–Savart sayısal integrali × (l̂ × r̂)
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => Math.hypot(a[0], a[1], a[2]);
function telVekt(I, rM, l, rhat) { const c = cross(l, rhat), m = biot(I, rM) * 1e6; return c.map((x) => x * m); }   // μT
const DUZEN = { 1: [[0, 1, 0], [0, 0, 1]], 2: [[0, 0, 1], [0, -1, 0]], 3: [[-1, 0, 0], [0, 0, 1]], 4: [[1, 0, 0], [0, 0, 1]], 5: [[0, 0, 1], [0, -1, 0]] };
S["fiz10-manyetizma-duz-tel-dunya-alani-zor"] = (s) => {
  const k = s.kurgu, [l, rh] = DUZEN[k], rM = s.r / 100;
  const toplam = (I) => { const b = telVekt(I, rM, l, rh); return norm([b[0], b[1] + s.BE, b[2]]); };
  if (k !== 5) return toplam(s.I);
  let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (toplam(m) < s.Bn) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

// yazılı: telin alanı (Biot–Savart integrali) ve iki telin ortasındaki bileşke (3B vektör toplamı)
S["fiz10-manyetizma-duz-tel-yazili"] = {
  parts: {
    0: (s) => biot(s.I, s.r1 / 100) * 1e6,
    1: (s) => biot(s.I, (s.kk * s.r1) / 100) * 1e6,
    3: (s) => {
      const z = [0, 0, 1], xA = -s.d / 200, xB = s.d / 200, P = 0;      // m
      const yonA = s.sg === 0 ? 1 : -1, yonB = -yonA;
      const bA = telVekt(s.I, Math.abs(P - xA), z.map((c) => c * yonA), [Math.sign(P - xA), 0, 0]);
      const bB = telVekt(s.I2, Math.abs(P - xB), z.map((c) => c * yonB), [Math.sign(P - xB), 0, 0]);
      return norm([bA[0] + bB[0], bA[1] + bB[1], bA[2] + bB[2]]);
    },
  },
};

module.exports = S;
