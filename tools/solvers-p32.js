// questions/fizik-p32.js için bağımsız çözümler: şablonun formüllerini kullanmaz; durumu gerçek yük/uzaklık değerleriyle benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const KC = 9e9;

// Coulomb oranı: kuvveti önce gerçek yüklerle (q = r·√(F/k)) kurar, sonra durumu değiştirip yeniden hesaplar (mN)
const kurCoulomb = (F0mN, r0cm) => { const r0 = r0cm / 100, q = r0 * Math.sqrt((F0mN * 1e-3) / KC); return { q1: q, q2: q, r: r0 }; };
const coul = (q1, q2, r) => (KC * q1 * q2) / (r * r);
S["fiz11-coulomb-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1, c.q2, c.r * s.n) * 1e3; }
  if (k === 2) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1 * s.a, c.q2, c.r * s.b) * 1e3; }
  if (k === 3) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1 * s.n, c.q2 * s.n, c.r) * 1e3; }
  if (k === 4) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1 / s.a, c.q2, c.r / s.b) * 1e3; }
  const c = kurCoulomb(s.F0, s.r1); return coul(c.q1, c.q2, s.r2 / 100) * 1e3;
};

// Temas: yükler eşitlenir (ortalama), sonra kuvvet C ve m cinsinden hesaplanır (N)
const temas = (qa, qb) => { const top = qa + qb; return [top / 2, top / 2]; };
S["fiz11-coulomb-temas-kolay"] = (s) => {
  const k = s.kurgu, uc = 1e-6;
  if (k === 1) { const [a, b] = temas(s.q1 * uc, s.q2 * uc); return coul(a, b, s.r / 100); }
  if (k === 2) { const [a, b] = temas(s.q1 * uc, -s.q2 * uc); return coul(a, b, s.r / 100); }
  if (k === 3) { const [a, b] = temas(s.Q * uc, 0); return coul(a, b, s.r / 100); }
  if (k === 4) { // F1'den q² k'yı bul: önce k·q² / r² = F1 / (a b) → temas sonrası
    const kq2r2 = s.F1 / (s.a * s.b); const [a, b] = temas(s.a, s.b); return kq2r2 * a * b;
  }
  const [a, b] = temas(s.q1 * uc, s.q2 * uc); return coul(a, b, (s.n * s.r) / 100);
};

// Üç yük: kuvvet vektörleri işaretli (x ekseni) toplanır; yükler nC/μC ve uzunluklar metre cinsinden SI'ye çevrilir
// konum x [m], yük q [C]: hedef yüke diğerlerinin etkisi (işaretli, + = sağa)
const xKuv = (xs, qs, hedef) => { let t = 0; for (let j = 0; j < xs.length; j++) { if (j === hedef) continue; const dx = xs[hedef] - xs[j]; t += (KC * qs[hedef] * qs[j] * Math.sign(dx)) / (dx * dx); } return t; };
S["fiz11-coulomb-uc-yuk-kolay"] = (s) => {
  const k = s.kurgu, uc = 1e-6;
  if (k === 1) return Math.abs(xKuv([0, s.d1 / 100, (s.d1 + s.d2) / 100], [s.qa * uc, s.qb * uc, s.qc * uc], 1));
  if (k === 2) return Math.abs(xKuv([0, s.d1 / 100, (s.d1 + s.d2) / 100], [s.qa * uc, s.qb * uc, -s.qc * uc], 1));
  if (k === 3) return Math.abs(xKuv([0, s.d / 100, (2 * s.d) / 100], [s.q1 * uc, s.qb * uc, s.q2 * uc], 1));
  if (k === 4) return Math.abs(xKuv([0, s.d1 / 100, (s.d1 + s.d2) / 100], [s.qa * uc, -s.qb * uc, s.qc * uc], 0));
  return Math.abs(xKuv([0, s.d1 / 1000, (s.d1 + s.d2) / 1000], [s.qa * 1e-9, -s.qb * 1e-9, s.qc * 1e-9], 1)) * 1e3;
};

// Güç: potansiyel enerji kazancı adım adım toplanır (g = 10); sabit hızlı çekmede sürtünme dengesinden F bulunur
const G = 10;
S["fiz11-enerji-guc-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let E = 0; const N = 2000, dh = s.h / N; for (let i = 0; i < N; i++) E += s.m * G * dh; return E / s.t / 1000; } // kW
  if (k === 2) { const dh = s.v * 1; return (s.m * G * dh) / 1 / 1000; }                                                            // 1 s'de yükselme → kW
  if (k === 3) { let E = 0; for (let i = 0; i < s.n; i++) E += s.m * G * (s.hb / 100); return E / s.t; }                         // basamak basamak
  if (k === 4) { const V = s.V / 1000, rho = 1000; return (rho * V * G * s.h) / s.t; }                                            // m³ ve yoğunluk
  const N = s.m * G, fs = s.mu * N; return (fs * s.x) / s.t;
};

// Verim: yararlı enerji / verilen enerji (g = 10); k4'te kayıp ayrıca hesaplanıp çıkarılır
S["fiz11-enerji-verim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const yarar = s.m * G * s.h, verilen = s.E * 1000; return (yarar / verilen) * 100; }
  if (k === 2) return ((s.P - s.Q) / s.P) * 100;
  if (k === 3) { const girdi = (s.m * G * s.h) / 1000; return (s.Pe / girdi) * 100; }                       // kW
  if (k === 4) { const kayip = s.E * (1 - s.eta / 100); return s.E - kayip; }
  const yar = s.m * G * s.h, ver = s.F * s.L; return (yar / ver) * 100;
};

// Grafik altındaki alan: parçalı doğrusal F(x) küçük adımlarla sayısal integrallenir (orta nokta kuralı)
const alanF = (pts) => { let W = 0; const N = 4000, X1 = pts[pts.length - 1][0]; const F = (x) => { for (let i = 1; i < pts.length; i++) { const [xa, fa] = pts[i - 1], [xb, fb] = pts[i]; if (x >= xa && x <= xb && xb > xa) return fa + ((fb - fa) * (x - xa)) / (xb - xa); } return 0; }; for (let i = 0; i < N; i++) W += F(((i + 0.5) * X1) / N) * (X1 / N); return W; };
S["fiz11-enerji-yay-grafik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return alanF([[0, 0], [s.x0 / 100, s.F0]]);
  if (k === 2) return alanF([[0, s.F], [s.d, s.F]]);
  if (k === 3) return alanF([[0, 0], [s.x1, s.F1], [s.x2, s.F1]]);
  if (k === 4) return alanF([[0, 0], [s.x2 / 100, s.k * (s.x2 / 100)]]) - alanF([[0, 0], [s.x1 / 100, s.k * (s.x1 / 100)]]);
  return alanF([[0, s.F1], [s.x1, s.F1]]) + alanF([[0, -s.F2], [s.x2 - s.x1, -s.F2]]);
};

// Tork: r × F vektör çarpımının z bileşeni (yönler 3-4-5 üçgeninden; metindeki sin/cos değerleriyle tutarlı)
const cross = (rx, ry, Fx, Fy) => rx * Fy - ry * Fx;
const yonv = (th) => ({ 30: [Math.sqrt(3) / 2, 0.5], 37: [0.8, 0.6], 53: [0.6, 0.8], 60: [0.5, Math.sqrt(3) / 2] }[th]);
S["fiz11-tork-acili-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // kapı yüzeyi x ekseni; kuvvet yüzeyle th açısı yapar
    const u = k === 1 && s.th === 30 ? [0.866025, 0.5] : yonv(s.th); return Math.abs(cross(s.d, 0, -s.F * u[0], -s.F * u[1]));
  }
  if (k === 2) { // kol x ekseninde; kuvvet düşeyden th açısı sapmış
    const u = yonv(s.th); const Fx = s.F * u[1], Fy = s.F * u[0]; return Math.abs(cross(s.L / 100, 0, Fx, Fy)); // sin(th)=u[1] hariç: cos = u[0] düşey bileşen
  }
  if (k === 3) { // kol yatayın th altında; kuvvet aşağı düşey
    const u = yonv(s.th), Lm = s.L / 100; return Math.abs(cross(Lm * u[0], -Lm * u[1], 0, -s.F));
  }
  if (k === 4) return Math.abs(cross(s.x, s.y, s.Fx, s.Fy));
  return s.F * (s.D / 2 / 100); // çıkrık: teğet → r × F, r ⟂ F
};

// Net tork: her kuvvet için z-bileşeni r×F işaretli (saat yönünün tersi +) toplanır; konum x [m] eksen O'da
const zt = (x, Fy) => x * Fy;                 // yatay çubukta düşey kuvvet: τ = x · Fy
S["fiz11-tork-net-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(zt(-s.d1, -s.F1) + zt(s.d2, -s.F2));                      // sol: x<0, aşağı
  if (k === 2) return Math.abs(cross(s.R1 / 100, 0, 0, -s.F1) + cross(-s.R2 / 100, 0, 0, -s.F2));
  if (k === 3) return Math.abs(zt(-s.d1, -s.m1 * G) + zt(s.d2, -s.m2 * G));
  if (k === 4) return Math.abs(zt(s.d1, -s.F1) + zt(s.d2, s.F2) + zt(s.d3, -s.F3));
  return Math.abs(zt(s.d1, -s.F1) + zt(s.d2, -s.F2));                                    // aynı yön
};

// Kuvvet çifti: iki kuvvetin torku ayrı ayrı ve farklı bir eksene göre toplanır (çiftin torku eksenden bağımsızdır)
S["fiz11-tork-kuvvet-cifti-kolay"] = (s) => {
  const k = s.kurgu, ax = 0.37;                    // keyfi eksen konumu: sonuç eksene bağlı olmamalı
  if (k === 1) { const r = s.D / 200; return Math.abs(cross(-r, 0, 0, s.F) + cross(r, 0, 0, -s.F)); }          // çap uçlarında teğet, zıt
  if (k === 2) { const h = s.L / 200; return Math.abs(cross(-h - ax, 0, 0, s.F) + cross(h - ax, 0, 0, -s.F)); }
  if (k === 3) return Math.abs(cross(0 - s.L / 4, 0, 0, s.F) + cross(s.L - s.L / 4, 0, 0, -s.F));
  if (k === 4) { const u = yonv(s.th); return Math.abs(cross(-ax, 0, s.F * u[0], s.F * u[1]) + cross(s.L - ax, 0, -s.F * u[0], -s.F * u[1])); }
  return Math.abs(cross(ax, s.h / 100, s.F, 0) + cross(ax, 0, -s.F, 0));      // üst kenar y = h, alt kenar y = 0
};

// Elektrik alan oranı: önce kaynak yükü (q) alan bilgisinden bulunur (E = kq/r²), sonra yeni durumun alanı doğrudan hesaplanır (kN/C)
const Ealan = (q, r) => (KC * q) / (r * r);
const yukBul = (EkN, rcm) => (EkN * 1e3 * Math.pow(rcm / 100, 2)) / KC;
S["fiz11-elektrikalan-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const q = yukBul(s.E0, s.r); return Ealan(q, (s.n * s.r) / 100) / 1e3; }
  if (k === 2) { const q = yukBul(s.E0, s.rA); return Ealan(q, s.rB / 100) / 1e3; }
  if (k === 3) { const q = yukBul(s.E0, s.r); return Ealan(s.a * q, (s.b * s.r) / 100) / 1e3; }
  if (k === 4) { const q = yukBul(s.E0, s.R + s.d1); return Ealan(q, (s.R + s.d2) / 100) / 1e3; }
  const q = yukBul(s.E1, s.r1); return Ealan(s.n * q, s.r2 / 100) / 1e3;
};

// Dik alanlar: her yükün alanı vektör olarak kurulup bileşenleri toplanır (kN/C); yönler koordinatlarla verilir
const alanVek = (q, kx, ky, px, py) => { const dx = px - kx, dy = py - ky, r2 = dx * dx + dy * dy, r = Math.sqrt(r2); return [(KC * q * dx) / (r2 * r), (KC * q * dy) / (r2 * r)]; };
S["fiz11-elektrikalan-dik-bilesen-kolay"] = (s) => {
  const k = s.kurgu, nC = 1e-9, cm = 0.01;
  let Ex = 0, Ey = 0, v;
  if (k === 1) { v = alanVek(s.q1 * nC, s.d1 * cm, 0, 0, 0); Ex += v[0]; Ey += v[1]; v = alanVek(s.q2 * nC, 0, s.d2 * cm, 0, 0); Ex += v[0]; Ey += v[1]; }
  else if (k === 2) { v = alanVek(s.q * nC, s.a * cm, 0, 0, 0); Ex += v[0]; Ey += v[1]; v = alanVek(s.q * nC, 0, s.b * cm, 0, 0); Ex += v[0]; Ey += v[1]; }
  else if (k === 3) return Math.hypot(s.Fx, s.Fy) / s.q0;                                // μN / nC = kN/C
  else if (k === 4) { v = alanVek(s.q1 * nC, -s.d * cm, 0, 0, 0); Ex += v[0]; Ey += v[1]; v = alanVek(s.q2 * nC, s.d * cm, 0, 0, 0); Ex += v[0]; Ey += v[1]; v = alanVek(s.q3 * nC, 0, s.e * cm, 0, 0); Ex += v[0]; Ey += v[1]; }
  else { v = alanVek(s.q * nC, s.a * cm, 0, 0, 0); Ex += v[0]; Ey += v[1]; v = alanVek(-s.q * nC, 0, s.a * cm, 0, 0); Ex += v[0]; Ey += v[1]; return Math.hypot(Ex, Ey) / 1e3 * (1.41 / Math.SQRT2); }
  return Math.hypot(Ex, Ey) / 1e3;
};

// Deneme yükü: kaynak yük (Q) ve mesafe (r = 10 cm) kurulup alan/kuvvet Coulomb ile hesaplanır
S["fiz11-elektrikalan-test-yuku-kolay"] = (s) => {
  const k = s.kurgu, r = 0.1, nC = 1e-9, uN = 1e-6, kQ = (EkN) => (EkN * 1e3 * r * r);           // kQ = E r²
  if (k === 1) { const Q = (s.F * uN * r * r) / (KC * s.q0 * nC); return (KC * Q) / (r * r) / 1e3; }  // kuvvetten kaynak yükü, sonra alan
  if (k === 2) { const Q = kQ(s.E) / KC; return ((KC * Q * (s.q * nC)) / (r * r)) / uN; }
  if (k === 3) { const Q = kQ(s.E) / KC; return ((KC * Q * 1.6e-19) / (r * r)) / 1e-16; }
  if (k === 4) { const Q = (s.E0 * 1e3 * r * r) / KC; const q = s.n * nC; const F = (KC * Q * q) / (r * r); return F / q / 1e3; }
  const E = (s.F1 * uN) / (s.q1 * nC); return (E * (s.q2 * nC)) / uN;                              // grafikten eğim
};

module.exports = S;
