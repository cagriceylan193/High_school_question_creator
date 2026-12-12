// K14 parti 20 (aile-23) için bağımsız çözümler: şablon formüllerini kopyalamaz; Newton'un 2. yasasını
// küçük zaman adımlarıyla benzetir ya da denge koşullarını ikili aramayla çözer.
"use strict";
const S = {};
const G = 10;
// tek cisim, sabit kuvvet F ve kinetik sürtünme f: t süre benzet, son hızı döndür
function benzet(m, F, f, v0, t) { const n = 20000, dt = t / n; let v = v0; for (let i = 0; i < n; i++) { const net = F - (v > 0 || F > f ? f : 0); v += (net / m) * dt; } return v; }
// hedef fonksiyon artan iken ikili arama
function ara(fn, hedef, lo, hi) { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (fn(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; }

S["fiz9-kuvvet-hiz-degisim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return benzet(s.m, s.F, s.mu * s.m * G, 0, s.t);
  const f = k === 4 ? s.fr : s.mu * s.m * G;
  return ara((F) => benzet(s.m, F, f, s.v0, s.t), s.v1, 0, 1e5);
};
S["fiz9-kuvvet-birlesik-kutle-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { const F = 1, m = F / s.a0; return (s.k * F) / (s.n * m); }
  // F = 12 N kabul et; kütleleri ivmelerden bul, sonra istenen nicelik
  const F = k === 4 ? s.F : 12, mK = F / s.a1, mL = F / s.a2;
  if (k === 3) { const mTop = F / s.a; return F / (mTop - mK); }
  if (k === 4) { const mTop = F / s.a; return mTop - mK; }
  return F / (mK + mL);
};
S["fiz9-kuvvet-sabit-hiz-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 3) { const f = s.F0; return benzet(s.m, s.F0 + s.dF, f, 1, 1) - 1; }
  if (k === 2) return ara((mu) => mu * s.m * G, s.F0, 0, 5);
  if (k === 4) return ara((F) => benzet(s.m, F, s.F0, 1, 1) - 1, s.a, 0, 1e5);
  // k5: sürtünme = FA + FB; K bırakınca yalnız FB kalır; 1 s içindeki hız kaybı
  const f = s.FA + s.FB; return 1e3 - benzet(s.m, s.FB - f + f, f, 1e3, 1) ;
};
// üst üste bloklar: F verildiğinde üstteki bloğun alttakine göre kayıp kaymadığını denetle (ortak ivme ile gereken sürtünme)
function kayarMi(m1, m2, mu, F, ust) { const a = F / (m1 + m2), gerek = ust ? Math.abs(F - m1 * a) : m1 * a; return gerek > mu * m1 * G + 1e-9; }
S["fiz9-kuvvet-ust-uste-blok-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ara((F) => (kayarMi(s.m1, s.m2, s.mu, F, false) ? 1 : 0), 0.5, 0, 1e4);
  if (k === 2) { const amax = ara((a) => (s.m * a > s.mu * s.m * G ? 1 : 0), 0.5, 0, 100); return s.v / amax; }
  if (k === 3) return ara((F) => (kayarMi(s.m1, s.m2, s.mu, F, false) ? 1 : 0), 0.5, 0, 1e4);
  if (k === 4) return ara((F) => (kayarMi(s.m1, s.m2, s.mu, F, true) ? 1 : 0), 0.5, 0, 1e4);
  // k5: kayma var; alt bloğa F ileri, sürtünme geri. 1 s benzet
  return benzet(s.m2, s.F, s.mu * s.m1 * G, 0, 1);
};
S["fiz9-kuvvet-iki-deney-zor"] = (s) => {
  const k = s.kurgu;
  // grafikteki iki nokta (F1,a1), (F2,a2) → doğru a = (F − f)/m; m ve f'yi doğrunun eğimi ve kesişiminden bul
  const egim = (s.a2 - s.a1) / (s.F2 - s.F1), m = 1 / egim, kes = s.F1 - s.a1 / egim;
  if (k === 1) return kes / (m * G);
  if (k === 2) return m;
  if (k === 3) return kes;
  if (k === 4) return benzet(m, s.F3, kes, 1, 1) - 1;
  const mu = kes / (m * G), mm = m + s.dm; return benzet(mm, s.F3, mu * mm * G, 1, 1) - 1;
};
// iple bağlı dizi: kütleler (öndeki ilk), F; sürtünme katsayısı mu; i. ipteki gerilme (i. ve i+1. cisim arası)
function gerilme(ms, F, mu, i) { const M = ms.reduce((a, b) => a + b, 0), a = (F - mu * M * G) / M; let arka = 0; for (let j = i + 1; j < ms.length; j++) arka += ms[j]; return arka * a + mu * arka * G; }
S["fiz9-kuvvet-ip-kopma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ara((F) => gerilme([s.m1, s.m2], F, 0, 0), s.T, 0, 1e5);
  if (k === 2) return ara((F) => gerilme([s.m1, s.m2], F, s.mu, 0), s.T, 0, 1e6);
  if (k === 3) return ara((F) => gerilme([s.m1, s.m2, s.m3], F, 0, 0), s.T, 0, 1e5);
  if (k === 4) return gerilme([s.m1, s.m2], s.F, 0, 0);
  const T = s.F * s.m2 / (s.m1 + s.m2); return ara((mL) => gerilme([s.m1, mL], s.F, 0, 0), T, 0, 1e4);
};
// Sıvı basıncı: sıvı sütununu ince dilimlere bölüp her dilimin ağırlığını alana bölerek basıncı toplar.
function sutun(rho, h, n = 1000) { let P = 0; const dh = h / n; for (let i = 0; i < n; i++) P += (rho * dh * 1) * G / 1; return P; } // 1 m² kesitli sütun: ağırlık / alan
S["fiz9-basinc-sivi-fark-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.P1 - sutun(1000, 3 * s.n) / 1000;
  if (k === 2) return (sutun(1030, s.h2) - sutun(1030, s.h1)) / 1000;
  if (k === 3) return sutun(1050, s.h) / 1000;
  if (k === 4) return ara((h) => sutun(1000, h, 200), s.P, 0, 10) * 100;
  return ara((r) => sutun(r, s.dh, 200), s.rho * 10 * s.dh, 0, 5000);
};
S["fiz9-basinc-seviye-artis-orta"] = (s) => {
  const k = s.kurgu;
  // taban basıncı = eklenen sıvının ağırlığı / taban alanı (dik duvarlı kap)
  if (k === 1) return (1000 * s.V / 1000) * G / s.A;
  if (k === 2) return (1000 * s.Q * s.t / 1000) * G / s.A;
  if (k === 3) return (1000 * s.V * 1e-6) * G / (s.A * 1e-4);
  if (k === 4) return ara((L) => (1000 * L / 1000) * G / s.A, 10000 * s.dh, 0, 1e5);
  return (800 * s.V / 1000) * G / s.A;
};
S["fiz9-basinc-mutlak-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 100 + sutun(1000, s.h) / 1000;
  if (k === 2) return ara((h) => 100 + sutun(1000, h, 200) / 1000, 100 * s.n, 0, 1000);
  if (k === 3) return (80 + sutun(1000, s.h) / 1000) / 80;
  if (k === 4) return ara((h) => 100 + sutun(800, h, 200) / 1000, 100 + 8 * s.h, 0, 100);
  return ((100000 + sutun(1030, s.h)) - 100000) * s.A / 1000;
};
// ---------- elektrik (10, kolay) ----------
S["fiz10-elektrik-yuk-akim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.I * (s.t * 60);
  if (k === 2) return (s.q / (s.t * 1e-3)) / 1000;
  if (k === 3) return (s.q * 1000 / s.I) / 60;
  if (k === 4) { let q = 0; const dt = 0.01, T = s.t1 + s.t2; for (let t = dt / 2; t < T; t += dt) q += (t < s.t1 ? s.I1 : s.I2) * dt; return q; }
  return (s.I1 * s.t1 * 60) / s.I2 / 60;
};
S["fiz10-elektrik-tel-direnc-kolay"] = (s) => {
  const k = s.kurgu, rho = 1, L = 1, A = 1, R0 = (r, l, a) => r * l / a;
  if (k === 1) { const r = s.R * A / L; return R0(r, L / s.n, A); }
  if (k === 2) { const r = s.R * A / L; return R0(r, s.a * L, s.b * A); }
  if (k === 3) { const r = s.R * A / L; const tek = R0(r, L / s.n, A); return 1 / (s.n / tek); }
  if (k === 4) { const V = L * A, L2 = s.n * L, A2 = V / L2; return R0(s.R * A / L, L2, A2); }
  return R0(1.7e-8, s.L, s.A * 1e-6) * rho;
};
S["fiz10-elektrik-esdeger-kolay"] = (s) => {
  const k = s.kurgu, par = (...r) => 1 / r.reduce((a, x) => a + 1 / x, 0);
  if (k === 1) return s.R1 + s.R2 + s.R3;
  if (k === 2) return par(...Array(s.n).fill(s.R));
  if (k === 3) return par(s.R1, s.R2);
  if (k === 4) return s.R1 + par(s.R2, s.R3);
  return par(...Array(s.m).fill(s.k * s.R));
};
module.exports = S;
