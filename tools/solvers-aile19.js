// Aile-19 (Muzaffer-A19, Aralık 2026) kalıpları için bağımsız çözümler: şablonun formüllerini kullanmaz;
// süreleri/kuvvetleri ayrı ayrı toplayarak ya da ters yönden (ikili arama, sayısal benzetim) hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;
const MU0 = 4 * Math.PI * 1e-7;
const bisect = (f, lo, hi, hedef, artan = true) => { for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if ((f(mid) < hedef) === artan) lo = mid; else hi = mid; } return (lo + hi) / 2; };

// ---- 9 | hareket zor: eşit yol parçalarında ortalama sürat ----
S["fiz9-hareket-esit-yol-ortalama-surat-zor"] = (s) => {
  const k = s.kurgu;
  const ort = (vs) => { const x = 1; let t = 0; for (const v of vs) t += x / v; return (vs.length * x) / t; }; // yol/süre, parça başına 1 birim yol
  if (k === 1) return ort([s.v1, s.v2]);
  if (k === 2) return ((s.L / 2) / s.v1 + (s.L / 2) / s.v2) * 60; // dk
  if (k === 3) { const d = s.d; return (2 * d) / (d / s.v1 + d / s.v2); }
  if (k === 4) return bisect((v2) => 2 / (1 / s.v1 + 1 / v2), 0.01, 1e4, s.Vo, true); // dönüş sürati arttıkça ortalama artar
  return ort([s.v1, s.v2, s.v3]);
};

// ---- 9 | hareket zor: dik rotalar, yer değiştirme (Pisagor) ----
S["fiz9-hareket-dik-rota-ortalama-hiz-zor"] = (s) => {
  const k = s.kurgu;
  const yd = (dx, dy) => Math.hypot(dx, dy); // yer değiştirme büyüklüğü (x, y bileşenleri)
  if (k === 1) return yd(s.a, s.b) / (s.t / 60); // km/sa
  if (k === 2) return yd(s.a, s.b) / s.t;
  if (k === 3) { const D = s.V * (s.t / 60); return bisect((b) => yd(s.a, b), 0, 1e4, D, true); } // b arttıkça yer değiştirme artar
  if (k === 4) { const t = yd(-s.a, -s.b) / s.Vh; return (s.a + s.b) / t; } // yol / süre
  return yd(s.a - s.c, s.b) / s.t; // doğu − batı bileşeni
};

// ---- 9 | hareket zor: etaplı yolculuk, ortalama sürat (dilim dilim toplama) ----
S["fiz9-hareket-etap-ortalama-surat-zor"] = (s) => {
  const k = s.kurgu;
  const ort = (parcalar) => { let yol = 0, sure = 0; for (const [v, t] of parcalar) { yol += v * t; sure += t; } return yol / sure; }; // [sürat, süre] dilimleri
  if (k === 1) return ort([[s.v1, s.t1], [s.v2, s.t2], [0, s.m / 60]]); // mola: sürat 0, süre m/60 sa
  if (k === 2) return ort([[s.v1, s.T / 2], [s.v2, s.T / 2]]) * s.T; // ortalama sürat × süre = yol
  if (k === 3) return bisect((v) => ort([[s.v1, s.t1], [v, s.T - s.t1]]) * s.T, 0, 1e4, s.L, true); // yol = L olacak v
  if (k === 4) { const tHareket = s.L / s.v, tToplam = s.L / s.V; return (tToplam - tHareket) * 60; }
  return ort([[s.v1, s.t1], [s.v2, s.t2], [s.v3, s.t3]]);
};

// ---- 9 | basınç kolay: durgun sıvı basıncı (kolon ağırlığı / taban alanı ile bağımsız hesap) ----
S["fiz9-basinc-sivi-dogrudan-kolay"] = (s) => {
  const k = s.kurgu;
  // 1 m² tabanlı sıvı sütununun ağırlığı / 1 m² → Pa; kPa'ya çevir
  const kolon = (rho, hM) => { const m = rho * 1 * hM; return (m * g) / 1 / 1000; };
  if (k === 1) return kolon(1000, s.h);
  if (k === 2) return kolon(800, s.h);
  if (k === 3) return kolon(13600, s.h / 100);
  if (k === 4) return kolon(s.rho * 1000, s.h);
  return kolon(800, s.H - s.y);
};

// ---- 9 | basınç kolay: Torricelli / açık hava basıncı (sütun ağırlığı–basınç eşitliğini sayısal olarak sağlayan h aranır) ----
S["fiz9-basinc-acik-hava-torricelli-kolay"] = (s) => {
  const k = s.kurgu;
  const kolonP = (rho, hM) => rho * g * hM / 1000; // kPa (sütun ağırlığı / alan)
  if (k === 1) return kolonP(13600, s.h / 100);
  if (k === 2) return bisect((h) => kolonP(13600, h / 100), 0, 1e4, s.P, true); // cm
  if (k === 3) return bisect((h) => kolonP(1000, h), 0, 1e4, s.P, true); // m
  if (k === 4) { const alpha = 30 * Math.PI / 180; return bisect((L) => L * Math.sin(alpha), 0, 1e5, s.h, true); } // düşey yükseklik h = L sinα
  return (s.P * 1000) * (s.A * 1e-4); // N
};

// ---- 9 | basınç kolay: Pascal ilkesi, iki pistonlu düzenek (basınç eşitliği ve hacim korunumu; ikili arama) ----
S["fiz9-basinc-pascal-hidrolik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const P = s.F1 / s.A1; return P * s.A2; } // ortak basınç (N/cm²) × büyük alan
  if (k === 2) return bisect((F1) => (F1 / s.A1) * s.A2, 0, 1e9, s.F2, true); // büyük pistondaki kuvvet F2 olacak F1
  if (k === 3) return (s.F1 / (s.A1 * 1e-4)) / 1000; // Pa → kPa
  if (k === 4) return bisect((A2) => (s.F1 / s.A1) * A2, 0, 1e9, s.m * g, true); // A2 büyüdükçe taşınan kuvvet artar
  return bisect((x2) => s.A2 * x2, 0, 1e9, s.A1 * s.x1, true); // hacim eşitliği
};

// ---- 10 | optik kolay: düzlem ayna (yansıma koordinatla hesaplanır: x' = 2·xm − x; hız farkı, kayma, dönme sayısal) ----
S["fiz10-optik-duzlem-ayna-uzaklik-kolay"] = (s) => {
  const k = s.kurgu, yans = (x, xm) => 2 * xm - x;
  if (k === 1) { const xm = 0, xo = -s.d; return Math.abs(yans(xo, xm) - xo); }
  if (k === 2) { const dt = 1e-3, xm = 5, p = (t) => 1 + s.v * t, im = (t) => yans(p(t), xm); return Math.abs(((im(dt) - p(dt)) - (im(0) - p(0))) / dt); }
  if (k === 3) { const xo = 0, xm1 = 50, xm2 = xm1 + s.dl; return Math.abs(yans(xo, xm2) - yans(xo, xm1)); }
  if (k === 4) { const xm = 0, xp = -s.a, xc = -(s.a + s.b); return Math.abs(yans(xc, xm) - xp); }
  // k5: yansıma vektörünün döndürme açısı (gelen ışın sabit)
  const yansit = (th) => { const d = [Math.sin(Math.PI / 6), Math.cos(Math.PI / 6)], n = [-Math.sin(th), -Math.cos(th)], dn = d[0] * n[0] + d[1] * n[1]; return [d[0] - 2 * dn * n[0], d[1] - 2 * dn * n[1]]; };
  const r0 = yansit(0), r1 = yansit(s.th * Math.PI / 180);
  return Math.abs(Math.atan2(r1[1], r1[0]) - Math.atan2(r0[1], r0[0])) * 180 / Math.PI;
};

// ---- 10 | optik kolay: ince mercek (denklem ikili aramayla çözülür; büyütme ve u = v koşulu ayrı yoldan) ----
S["fiz10-optik-mercek-formul-kolay"] = (s) => {
  const k = s.kurgu;
  const gorV = (f, u) => bisect((v) => 1 / u + 1 / v, 1e-9, 1e7, 1 / f, false); // 1/u + 1/v = 1/f (gerçek görüntü, v > 0)
  if (k === 1) return gorV(s.f, s.u);
  if (k === 2) return bisect((F) => 1 / F, 1e-9, 1e7, 1 / s.u + 1 / s.v, false); // 1/f hedefi
  if (k === 3) { const v = gorV(s.f, s.u); return s.ho * (v / s.u); }
  if (k === 4) return Math.abs(bisect((v) => 1 / s.u + 1 / v, -1e7, -1e-9, -1 / s.fa, false)); // f = −fa
  // k5: m = 1 ⇒ (L − u)/u = 1 olan u; sonra f
  const u = bisect((u) => (s.L - u) / u, 1e-9, s.L, 1, false), v = s.L - u;
  return bisect((F) => 1 / F, 1e-9, 1e7, 1 / u + 1 / v, false);
};

// ---- 10 | optik kolay: kırılma indisi (zaman/optik yol, süreklilik ve küçük açılı Snell benzetimi) ----
S["fiz10-optik-kirilma-indisi-kolay"] = (s) => {
  const k = s.kurgu, c = 3e8;
  if (k === 1) { const L = 1, t = s.n * L / c; return (L / t) / 1e8; } // geçiş süresi n·L/c; sürat = L / t
  if (k === 2) { const L = 1, t = L / (s.v * 1e8); return (c * t / L); }
  if (k === 3) { const f0 = c / (s.l0 * 1e-9), v = c / s.n; return (v / f0) * 1e9; } // λ = v / f
  if (k === 4) { const v = c / s.n, lam = (s.l0 * 1e-9) / s.n; return (v / lam) / 1e14; } // f = v / λ (ortamda)
  // k5: tabandaki noktadan küçük açıyla çıkan ışın, Snell ile havaya geçer; görünür derinlik = h·tanθsu / tanθhava
  const th = 1e-3, n = 4 / 3, thHava = Math.asin(n * Math.sin(th));
  return s.h * Math.tan(th) / Math.tan(thHava);
};

// ---- 10 | manyetizma zor: akımlı çubuğun dengesi (her durumda ikili aramayla denge koşulu çözülür) ----
S["fiz10-manyetizma-tel-denge-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const m = s.m / 1000; return bisect((I) => Math.atan((s.B * I * s.L) / (m * g)) * 180 / Math.PI, 0, 1e4, 45, true); } // sapma açısı 45° olan akım
  if (k === 2) { const m = s.m / 1000; return bisect((I) => s.B * I * s.L - s.mu * m * g, 0, 1e4, 0, true); }
  if (k === 3) { const m = s.m / 1000, a = Math.PI / 6; return bisect((I) => s.B * I * s.L - m * g * Math.sin(a), 0, 1e4, 0, true); }
  if (k === 4) return bisect((mk) => mk * g, 0, 1e4, s.N * s.B * s.I * s.L, true) * 1000; // g cinsinden
  const m = s.m / 1000, F = s.B * s.I * s.L; return bisect((T) => 2 * T - m * g - F, 0, 1e4, 0, true);
};

// ---- 10 | manyetizma zor: halka merkezindeki alan (π = 3; alanlar SI'da toplanır, ters sorular ikili aramayla) ----
S["fiz10-manyetizma-halka-merkez-zor"] = (s) => {
  const k = s.kurgu, MU = 4 * 3e-7; // μ0 = 4π·1e-7, π = 3
  const halkaB = (N, I, Rm) => MU * N * I / (2 * Rm); // T
  if (k === 1) return Math.abs(halkaB(1, s.I1, s.R1 / 100) - halkaB(1, s.I2, s.R2 / 100)) * 1e6;
  if (k === 2) return bisect((I2) => halkaB(1, I2, s.R2 / 100), 0, 1e6, halkaB(s.N, s.I1, s.R1 / 100), true);
  if (k === 3) return Math.abs(halkaB(1, s.I, s.R1 / 100) / 2 - halkaB(1, s.I, s.R2 / 100) / 2) * 1e6;
  if (k === 4) { const ell = 1, I = 1, b1 = halkaB(1, I, ell / (2 * 3)), bN = halkaB(s.N, I, ell / (2 * 3 * s.N)); return s.B0 * (bN / b1); }
  return bisect((I) => halkaB(s.N, I, s.R / 100) / (s.BE * 1e-6), 0, 1e6, Math.tan(Math.PI / 4), true); // tan(sapma) = B_halka / B_Dünya
};

// ---- 10 | manyetizma zor: paralel akımlı teller arasındaki kuvvet (alan B₁ = μ₀I/2πd önce SI'da hesaplanır, sonra F = B·I·ℓ) ----
S["fiz10-manyetizma-iki-tel-kuvvet-zor"] = (s) => {
  const k = s.kurgu, MU = 4 * Math.PI * 1e-7;
  const B = (I, dM) => MU * I / (2 * Math.PI * dM); // tel alanı (T)
  if (k === 1) return B(s.I1, s.d / 100) * s.I2 * s.l * 1e3; // N → mN
  if (k === 2) return bisect((I2) => B(s.I1, s.d / 100) * I2 * 1 * 1e3, 0, 1e6, s.fm, true); // F/ℓ = fm mN/m
  if (k === 3) { const f = (Ia) => B(Ia, s.d / 100) * s.I2 * s.l * 1e3; return Math.abs(f(s.I1) - f(s.I3)); }
  if (k === 4) { const F = (a, b) => B(a, b) * 1; return s.F1 * F(s.a * 1, s.b * 1) / F(1, 1) * 1; } // I ve d göreli: F ∝ I/d
  const fK = (dM) => B(s.I1, dM) * s.I2 * (s.l / 100) * 1e6; // μN
  return Math.abs(fK(s.a / 100) - fK((s.a + s.b) / 100));
};

module.exports = S;
