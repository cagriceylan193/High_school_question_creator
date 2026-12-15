// Bağımsız çözücüler — k1011 elektrostatik (11. sınıf). Kalıp formüllerini kopyalamaz: yükler düzlemde
// koordinatlarla yerleştirilir, kuvvet vektörleri Coulomb yasasıyla SI birimlerinde toplanır; denge
// konumları kuvvet dengesinin kökü (ikiye bölme) aranarak bulunur.
"use strict";
const S = {};
const K = 9e9, cm = 1e-2, g = 10;
const rad = (d) => d * Math.PI / 180;
// sınavdaki yuvarlak değerler
const SIN = { 30: 0.5, 37: 0.6, 53: 0.8, 90: 1 }, COS = { 30: Math.sqrt(3) / 2, 37: 0.8, 53: 0.6 }, TAN = (d) => SIN[d] / COS[d];
// q2'ye q1'den gelen kuvvet vektörü (N); konumlar m, yükler C
const kuv = (q1, p1, q2, p2) => { const dx = p2[0] - p1[0], dy = p2[1] - p1[1], r = Math.hypot(dx, dy), F = K * q1 * q2 / (r * r); return [F * dx / r, F * dy / r]; };
const top = (...v) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const nC = 1e-9, uC = 1e-6, gr = 1e-3;
// Eşit kütleli, eşit açılı sarkaçta açıdan yük: q1·q2 çarpımını bulan kök
const carpimBul = (th, m, L) => { const r = 2 * L * SIN[th]; return m * g * TAN(th) * r * r / K; };
S["fiz11-coulomb-cift-sarkac-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.sqrt(carpimBul(s.th, s.m * gr, s.L * cm)) / nC;
  if (k === 2) { const r = 2 * s.L * cm * SIN[s.th], F = K * (s.q * nC) ** 2 / (r * r); return F / (g * TAN(s.th)) / gr; }
  if (k === 3) { const th = Math.asin(s.r / 2 / s.L), r = s.r * cm, F = K * (s.q * nC) ** 2 / (r * r); return F / Math.sin(th) * 1000; }
  if (k === 4) { const th = Math.asin(s.r / 2 / s.L), r = s.r * cm, F = K * s.n * (s.q * nC) ** 2 / (r * r); return F / (g * Math.tan(th)) / gr; }
  if (k === 5) return 2 * Math.sqrt(carpimBul(37, s.m * gr, s.L * cm)) / nC;
};
S["fiz11-coulomb-cift-sarkac-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.atan(s.m1 * TAN(37) / s.m2) * 180 / Math.PI;
  if (k === 2) { // küçük açı: tan ≈ sin → r³ ∝ q²; L ve m'yi keyfi seçip sayısal çöz
    const L = 2, m = 1e-3, q = 1e-8, rIlk = (qq) => kok((r) => K * qq * qq / (r * r) - m * g * (r / 2 / L), 1e-4, 2), r0 = rIlk(q), r1 = rIlk(q * s.f);
    return s.r * r1 / r0;
  }
  if (k === 3) { const L = s.L * cm, m = s.m * gr, q = s.q * nC; return kok((r) => K * q * q / (r * r) - m * g * r / (2 * L), 1e-5, 5) / cm; }
  if (k === 4 || k === 5) { // sabit yük A, O'nun L altında; top ip ucunda: O etrafında tork dengesi
    const L = s.L * cm, m = s.m * gr, A = [0, -L];
    const rYuk = (q1, q2) => { const t = kok((t) => { const p = [L * Math.sin(t), -L * Math.cos(t)], F = kuv(q1, A, q2, p); return p[0] * (F[1] - m * g) - p[1] * F[0]; }, 1e-4, Math.PI - 1e-4); return Math.hypot(L * Math.sin(t), L - L * Math.cos(t)); };
    if (k === 4) return rYuk(s.q1 * nC, s.q2 * nC) / cm;
    return kok((q2) => rYuk(s.q1 * nC, q2 * nC) / cm - s.r, 1e-3, 1e7);
  }
};
// Düşey/eğik boru: bilye doğrultu boyunca; α yatayla açı
const borudaR = (q1, q2, m, al) => kok((r) => K * q1 * q2 / (r * r) - m * g * SIN[al], 1e-5, 100);
S["fiz11-coulomb-dusey-denge-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return borudaR(s.q1 * uC, s.q2 * uC, s.m * gr, 90) / cm;
  if (k === 2) return K * s.q1 * uC * s.q2 * uC / (s.r * cm) ** 2 / g / gr;
  if (k === 3) { const m = 1e-2, Q = 1e-6, q = m * g * (s.r * cm) ** 2 / (K * Q); return borudaR(Q, s.n * q, m, 90) / cm; }
  if (k === 4) { const F = kuv(-s.q2 * uC, [0, 0], s.q1 * uC, [0, s.r * cm]); return -(F[1] - s.m * gr * g); }
  if (k === 5) { const F = kuv(s.q1 * uC, [0, s.r * cm], s.q2 * uC, [0, 0]); return s.m * gr * g - F[1]; }
};
S["fiz11-coulomb-dusey-denge-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const D = s.D * cm, x = s.x * cm, net = (Q2) => top(kuv(s.Q1 * uC, [0, 0], s.q * uC, [0, x]), kuv(Q2 * uC, [0, D], s.q * uC, [0, x]))[1] - s.m * gr * g; return kok(net, 0, 1e4); }
  if (k === 2) return borudaR(s.q1 * uC, s.q2 * uC, s.m * gr, s.al) / cm;
  if (k === 3) { const m = 1e-2, Q = 1e-6, q = m * g * (s.r * cm) ** 2 / (K * Q); return s.r - borudaR(Q, s.f * q, m, 90) / cm; }
  if (k === 4) { const F = kuv(s.q1 * uC, [0, 0], s.q2 * uC, [0, s.d * cm]); return (F[1] - s.m * gr * g) / (s.m * gr); }
  if (k === 5) return kok((q) => borudaR(s.q1 * uC, q * uC, s.m * gr, s.al) / cm - s.r, 1e-4, 1e4);
};
// Eşkenar üçgen: A (0,0), B (a,0), C (a/2, a√3/2), O ağırlık merkezi
const ucg = (a) => ({ A: [0, 0], B: [a, 0], C: [a / 2, a * Math.sqrt(3) / 2], O: [a / 2, a * Math.sqrt(3) / 6] });
const Cnet = (qa, qb, qc, a) => { const p = ucg(a * cm); const F = top(kuv(qa * uC, p.A, qc * uC, p.C), kuv(qb * uC, p.B, qc * uC, p.C)); return Math.hypot(F[0], F[1]); };
S["fiz11-coulomb-eskenar-kuvvet-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Cnet(s.q, s.q, s.q, s.a);
  if (k === 2) return Cnet(s.q, -s.q, s.q, s.a);
  if (k === 3) return Cnet(s.qa, s.qb, s.qc, s.a);
  if (k === 4) { const p = ucg(s.a * cm), q = s.q * uC; return kok((Q) => { const F = top(kuv(q, p.A, q, p.C), kuv(q, p.B, q, p.C), kuv(-Q * uC, p.O, q, p.C)); return F[1]; }, 0, 100); }
  if (k === 5) return kok((q) => Cnet(q, q, q, s.a) - s.Fc, 0, 1e3);
};
S["yazili-elektrostatik-k1011-cift-sarkac"] = { parts: {
  0: (s) => s.m * gr * g * TAN(37) * 1000,
  1: (s) => { const r = 2 * s.L * cm * SIN[37], F = s.m * gr * g * TAN(37); return Math.sqrt(F * r * r / (K * s.n)) / nC; },
} };
module.exports = S;
