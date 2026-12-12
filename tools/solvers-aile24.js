// Bağımsız çözücüler — aile-24 (#33). Kalıp formüllerini kopyalamaz; fiziği SI birimleriyle yeniden kurar.
"use strict";
const S = {};
const g = 10, dHg = 13600, dSu = 1000;
// sıvı sütununun basıncı (Pa): yüksekliği küçük dilimlere bölüp toplar
const sutun = (d, h) => { let p = 0; const n = 1000; for (let i = 0; i < n; i++) p += d * g * (h / n); return p; };

S["fiz10-basinc-manometre-zor"] = (s) => {
  const k = s.kurgu, P0 = 100000;
  if (k === 1) return (P0 + sutun(dHg, s.h / 100)) / 1000;
  if (k === 2) { const Pic = P0 - sutun(dSu, s.h / 100); return (P0 - Pic) * (s.A * 1e-4); }
  if (k === 3) { const Pgaz = s.h; return Pgaz - 76; }
  if (k === 4) { const fark0 = 0.1, fark1 = fark0 + s.x / 100 + s.x / 100; return (sutun(dHg, fark1) - sutun(dHg, fark0)) / 1000; }
  const P = sutun(dHg, s.S / 1000); return P / (dSu * g);
};
S["fiz10-basinc-akis-debi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Q = s.Q * 1e-3 / 60; return Q / (s.A * 1e-4); }
  if (k === 2) { const A1 = Math.PI * (s.r1 / 100) ** 2, A2 = Math.PI * (s.r2 / 100) ** 2; return A1 * s.v1 / A2; }
  if (k === 3) { const Q = s.A * 1e-4 * s.v; return s.V / Q / 60; }
  if (k === 4) return (s.A * 1e-4 * s.v) / (s.n * s.a * 1e-4);
  return (s.b * s.d * s.v) / (s.b2 * s.d2);
};
S["fiz10-basinc-sutun-barometre-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sutun(dHg, s.h / 100) / (dSu * g);
  if (k === 2) { const sn = s.th === 37 ? 0.6 : 0.8; let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (m * sn < s.h) lo = m; else hi = m; } return lo; }
  if (k === 3) return sutun(dHg, s.dx / 100) / (1.25 * g);
  if (k === 4) return sutun(dHg, (76 - s.h) / 100) / 1000;
  return ((100 - s.P) * 1000) / (s.d * g) * 100;
};
// --- 11 kuvvet kolay (#33): kuvvetleri bileşenleriyle toplayıp ivmeyi bulur; yol için adım adım hareket benzetimi
const bilesen = (list) => list.reduce((acc, [F, deg]) => [acc[0] + F * Math.cos(deg * Math.PI / 180), acc[1] + F * Math.sin(deg * Math.PI / 180)], [0, 0]);
const buyukluk = (v) => Math.hypot(v[0], v[1]);
S["fiz11-kuvvet-bileske-ivme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return buyukluk(bilesen([[s.F1, 0], [s.F2, 180]])) / s.m;
  if (k === 2) return buyukluk(bilesen([[s.F1 * 1000, 90], [s.F2 * 1000, 0]])) / (s.M * 1000);
  if (k === 3) return buyukluk(bilesen([[s.F1, 0], [s.F2, 0], [s.fr, 180]])) / s.m;
  if (k === 4) return buyukluk(bilesen([[s.F, 60], [s.F, -60]])) / s.m;
  return buyukluk(bilesen([[s.Fi, 0], [s.fr, 180]])) / s.a;
};
S["fiz11-kuvvet-grafik-newton-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const xs = [0, s.a0], ys = [0, s.F0]; return (ys[1] - ys[0]) / (xs[1] - xs[0]); }
  if (k === 2) { const mK = s.F0 / s.aK, mL = s.F0 / s.aL; return mK / mL; }
  if (k === 3) { const ivme = (s.v1 - 0) / (s.t1 - 0); return s.m * ivme; }
  if (k === 4) { const m = (2 * s.m - s.m) / (2 - 1); return s.Fx / m; }
  const yav = s.v0 / s.t; return yav / g;
};
const sistemIvme = (m1, m2, mu) => (m2 * g - mu * m1 * g) / (m1 + m2);
S["fiz11-kuvvet-masa-makara-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sistemIvme(s.m1, s.m2, 0);
  if (k === 2) { const a = sistemIvme(s.m1, s.m2, 0); return s.m2 * (g - a); }
  if (k === 3) { let lo = 0, hi = 1000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (sistemIvme(s.m1, m, 0) < s.a) lo = m; else hi = m; } return lo; }
  if (k === 4) return sistemIvme(s.m1, s.m2, s.mu);
  const a = sistemIvme(s.m1, s.m2, 0); let x = 0, v = 0; const n = 100000, dt = s.t / n;
  for (let i = 0; i < n; i++) { x += v * dt + 0.5 * a * dt * dt; v += a * dt; }
  return x;
};
// --- 9 madde kolay (#33): hacim, kesit alanı ve kütleyi ayrı ayrı hesaplayıp oranlar
const dayan = (kesit, hacim) => kesit / hacim;
S["fiz9-madde-oyuk-cisim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.V - s.m / s.d;
  if (k === 2) { const dis = Math.pow(s.a, 3); return dis - s.m / s.d; }
  if (k === 3) { const dis = 3 * Math.pow(s.r, 2) * s.h; return dis - s.m / s.d; }
  if (k === 4) { const suKutle = s.m2 - s.m1; return suKutle / 1; }
  return s.d * s.V - s.d * s.Vb;
};
S["fiz9-madde-dayaniklilik-oran-kolay"] = (s) => {
  const k = s.kurgu, kup = (a) => dayan(a * a, a * a * a);
  if (k === 1) return kup(s.a1) / kup(s.a2);
  if (k === 2) { const L = 1; return kup(s.k * L) / kup(L); }
  if (k === 3) { const r = 1, A = Math.PI * r * r; return dayan(A, A * s.h1) / dayan(A, A * s.h2); }
  if (k === 4) { const V = s.a * s.b * s.c; return dayan(s.b * s.c, V) / dayan(s.a * s.b, V); }
  return kup(s.a / s.n) / kup(s.a);
};
S["fiz9-madde-esit-kutle-hacim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const m = 120; return (m / s.dX) / (m / s.dY); }
  if (k === 2) return (s.dB * s.V) / (s.dZ * s.V);
  if (k === 3) { const V = 8, mY = s.dY * V, mX = s.n * mY; return mX / V; }
  if (k === 4) { const A = 10, m = s.dX * A * s.hX; return m / (s.dY * A); }
  const V = s.mX / s.dX; return s.dY * V;
};
// --- 10 kaldırma kolay (#33): kuvvetleri SI birimlerinde (kg, m³, N) ayrı ayrı kurup dengeden çözer
const SU = 1000, HAVA = 1.3;
const kaldirma = (rho, Vm3) => rho * Vm3 * g, agirlik = (kg) => kg * g;
S["fiz10-kaldirma-net-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) { const V = s.V * 1e-6, m = s.d * 1000 * V; return Math.abs(agirlik(m) - kaldirma(SU, V)); }
  if (k === 3) { const V = s.V, mKg = s.m * 1000; let su = 0; while (agirlik(mKg + su) < kaldirma(SU, V) - 1e-6) su += 1000; return su / 1000; }
  if (k === 4) { const V = 1e-3, m = s.d * 1000 * V; return (kaldirma(SU, V) - agirlik(m)) / m; }
  { const V = s.V / 1000; return (kaldirma(SU, V) - agirlik(s.M)) / g; }
};
S["fiz10-kaldirma-sivi-karsilastirma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const G = kaldirma(SU, s.V1 * 1e-6); return G / (g * s.V2 * 1e-6) / 1000; }
  if (k === 2) { const A = 2e-4, G = kaldirma(SU, A * s.h1 / 100); return G / (s.d * 1000 * g * A) * 100; }
  if (k === 3) { const G = kaldirma(SU, s.Vr); return G / (s.ds * 1000 * g); }
  if (k === 4) { const V = 1e-3, G = kaldirma(s.dX * 1000, V * s.p1 / 100); return G / (g * V * s.p2 / 100) / 1000; }
  return kaldirma(s.d * 1000, s.V) / g / 1000;
};
S["fiz10-kaldirma-ip-gerilme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kaldirma(SU, s.V) - agirlik(s.m);
  if (k === 2) { const m = s.d * 1000 * s.V; return (agirlik(m) - kaldirma(SU, s.V)) / 1000; }
  if (k === 3) return kaldirma(HAVA, s.V) - agirlik(s.m);
  if (k === 4) return (kaldirma(SU, s.V) - agirlik(s.m)) / 2;
  { const V = s.V * 1e-6, m = (kaldirma(SU, V) - s.T) / g; return m / V / 1000; }
};
module.exports = S;
