// questions/fizik-basinc-aile41.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR A ===== (momentum ve optik kalıpları; B'nin bölümüne dokunulmaz)
// Bağımsız çözüm: çarpışma kısa süreli yapışkan (sönümlü) temas kuvvetiyle, yükselme/düşme küçük zaman adımlarıyla benzetilir;
// ters sorular ikiye bölmeyle çözülür. Şablon formülleri kullanılmaz.
const A_DT = 1e-4;
function A_kok(fn, lo, hi) { let flo = fn(lo); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; }
// yapışkan çarpışma: göreli hızı sönümleyen iç kuvvet (eşit-zıt); göreli hız sıfırlanınca ortak hız
function A_yapis(m1, v1, m2, v2) { const c = 50 * Math.min(m1, m2), dt = 1e-3; for (let i = 0; i < 200000 && Math.abs(v1 - v2) > 1e-12; i++) { const F = c * (v1 - v2); v1 -= F / m1 * dt; v2 += F / m2 * dt; } return (v1 + v2) / 2; }
// düşey yükselme: v hızıyla yukarı, g ile yavaşlayarak durana kadar
function A_yuksel(v, g = 10) { let y = 0; while (v > 0) { y += v * A_DT - 0.5 * g * A_DT * A_DT; v -= g * A_DT; } return y; }
const A_hizDen = (h) => A_kok((v) => A_yuksel(v) - h, 0, 40);
S["fiz11-momentum-carpisma-rampa-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 100 * A_yuksel(A_yapis(s.m, s.u, s.M, 0));
  if (k === 2) return 100 * A_yuksel(A_yapis(s.m1, s.v1, s.m2, -s.v2));
  if (k === 3) { const V = A_hizDen(s.hc / 100); return A_kok((u) => A_yapis(s.m, u, s.M, 0) - V, 0, 1000); }
  if (k === 4) return A_yapis(s.m1, A_hizDen(s.h), s.M, 0);
  return 100 * A_yuksel(A_yapis(s.mA, A_hizDen(s.hc / 100), s.mB, 0));
};
// itme: ortalama kuvvet = (son momentum − ilk momentum) / Δt; çarpışma A_yapis ile
S["fiz11-momentum-etkilesim-kuvveti-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.mB * (A_yapis(s.mA, s.vA, s.mB, 0) - 0) / s.dt;
  if (k === 2) return s.m2 * (A_yapis(s.m1, s.v1, s.m2, s.v2) - s.v2) / s.dt / 1000;
  if (k === 3) { const p0 = s.m1 * s.u, p2 = s.F * s.dt; return (p0 - p2) / s.m1; } // 2. topun kazandığı momentum 1.'nin kaybettiği
  if (k === 4) return s.m * (s.u - A_yapis(s.m, s.u, s.M, 0)) / s.dt;
  const V = s.F * s.dt / s.m2; return A_kok((u) => A_yapis(s.m1, u, s.m2, 0) - V, 0, 50);
};
// yaylı çarpışma: iki cisim arasındaki yayın kuvveti (F = k·sıkışma) küçük adımlarla benzetilir; en büyük sıkışma ve ayrılma hızları ölçülür
function A_yayCarp(m1, v1, m2, v2, k) { // v1 > v2 (1 arkadan/soldan yaklaşır)
  const dt = Math.min(1e-4, 0.002 * Math.sqrt(Math.min(m1, m2) / k)); let x = 0, xmax = 0, t = 0;
  do { const F = k * x; v1 -= F / m1 * dt; v2 += F / m2 * dt; x += (v1 - v2) * dt; if (x > xmax) xmax = x; t += dt; } while (x > 0 && t < 100);
  return { xmax, v1, v2 };
}
S["fiz11-momentum-yay-sikisma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 100 * A_yayCarp(s.m1, s.u, s.m2, 0, s.k).xmax;
  if (k === 2) { const x = A_yayCarp(s.m1, s.v1, s.m2, s.v2, 1e4).xmax; return 0.5 * 1e4 * x * x; } // yay sabiti seçimi sonucu değiştirmez
  if (k === 3) return A_kok((u) => 100 * A_yayCarp(1000 * s.m1, u, 1000 * s.m2, 0, 1e6 * s.k / 1000).xmax - s.x, 0, 20);
  if (k === 4) return A_yayCarp(s.m1, s.u, s.m2, 0, 500).v2;
  return 100 * A_yayCarp(s.m1, s.v1, s.m2, -s.v2, 1000 * s.kk).xmax;
};
// --- optik (YAZAR A): Snell yasası ile gerçek açılar (sin/tan tablosu kullanılmaz), dike yakın ışın izleme, paraksiyel ışın aktarımı ---
const A_NS = 4 / 3, A_I53 = Math.asin(0.8);
const A_snell = (n1, th, n2) => Math.asin(n1 * Math.sin(th) / n2);
// görünür uzaklık: gözlemci ortamında küçük açılı ışın; katmanlar [{t, n}] (gerçek kalınlık, indis)
function A_gorunur(kat, nG) { const th = 1e-6; let x = 0; for (const c of kat) x += c.t * Math.tan(A_snell(nG, th, c.n)); return x / Math.tan(th); }
// ince mercek dizisi: cisim eksende, ilk elemana u uzaklıkta; el = [{f, d}] (d: önceki elemandan uzaklık); son elemandan görüntü uzaklığı
function A_mercek(u, el) { let y = 0, th = 1e-3; y += th * u; el.forEach((e, i) => { if (i > 0) y += th * e.d; th -= y / e.f; }); return -y / th; }
S["fiz10-optik-kirilma-yatay-kayma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const r = A_snell(1, A_I53, A_NS); return s.a * Math.tan(A_I53) + s.h * Math.tan(r); }
  if (k === 2) { const x = s.x, h = s.h; return A_kok((n) => Math.tan(A_snell(1, A_I53, n)) * h - x, 1.0001, 3); }
  if (k === 3) { const ia = Math.asin(0.6), th = A_snell(A_NS, ia, 1); return A_kok((d) => d * Math.tan(ia) + s.H * Math.tan(th) - s.L, 0, 50); }
  if (k === 4) { const i = Math.atan(s.L0 / s.D), r = A_snell(1, i, A_NS); return (s.D - s.h) * Math.tan(i) + s.h * Math.tan(r); }
  const r = A_snell(1, A_I53, A_NS); return 2 * s.h * Math.tan(r);
};
S["fiz10-optik-gorunur-derinlik-iki-adim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.h + A_gorunur([{ t: s.H, n: 1 }], A_NS);
  if (k === 2) return A_gorunur([{ t: s.hy, n: 1.5 }, { t: s.hs, n: A_NS }], 1);
  if (k === 3) return A_gorunur([{ t: s.H, n: 1 }, { t: 2 * s.h, n: A_NS }, { t: s.H, n: 1 }], 1);
  if (k === 4) { const n = A_kok((m) => A_gorunur([{ t: s.h1, n: m }], 1) - s.g1, 1.0001, 3); return A_gorunur([{ t: s.h2, n }], 1); }
  const L = s.L, n = A_kok((m) => A_gorunur([{ t: L, n: m }], 1) - (s.ap + s.bp), 1.0001, 3);
  return A_kok((t) => A_gorunur([{ t, n }], 1) - s.ap, 0, L);
};
S["fiz10-optik-iki-mercek-sistemi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return A_mercek(s.u1, [{ f: s.f1 }, { f: s.f2, d: s.d }]);
  if (k === 2) return A_mercek(s.u1, [{ f: -s.fa }, { f: s.f2, d: s.d }]);
  if (k === 3) return A_mercek(s.u, [{ f: s.f }, { f: s.f, d: 2 * s.d }]); // ayna açılınca: mercek – 2d – mercek
  if (k === 4) { // ışını L2'ye kadar izle; perdeye inmesi için gereken eğim değişimi L2'nin gücünü verir
    let y = 1e-3 * s.u1, th = 1e-3; th -= y / s.f1; y += th * s.d; const P = (th + y / s.sc) / y; return 1 / P;
  }
  return A_mercek(s.u, [{ f: 100 / s.D1 }, { f: -100 / s.p, d: 0 }]);
};
// ===== YAZAR A SON =====

// ===== YAZAR B ===== (madde ve basınç kalıpları; A'nın bölümüne dokunulmaz)
const B_g = 10;
// hidrolik: bağlantı borusunun tabanındaki (referans) basıncı iki koldan ayrı ayrı yazıp eşitler; ters soruda ikiye bölme.
function B_kok(fn, lo, hi) { let flo = fn(lo); for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; }
S["fiz10-basinc-hidrolik-seviye-farki-zor"] = (s) => {
  const k = s.kurgu, cm2 = 1e-4, zB = 3; // zB: büyük pistonun tabandan yüksekliği (m), keyfî referans
  const tabanBasinci = (F, A, rho, z) => F / A + rho * B_g * z;          // piston üstü kuvvet + sıvı sütunu
  if (k === 1) { const PB = tabanBasinci(s.M * B_g, s.A2 * cm2, 800, zB); return (PB - 800 * B_g * (zB + s.h)) * s.A1 * cm2; }
  if (k === 2) { const PB = tabanBasinci(s.M * B_g, s.A2 * cm2, 900, zB); return (PB - 900 * B_g * zB) * s.A1 * cm2 - s.m1 * B_g; }
  if (k === 3) { const fark = (h) => tabanBasinci(s.m1 * B_g, 20 * cm2, 1000, zB - h) - tabanBasinci(s.m2 * B_g, 100 * cm2, 1000, zB); return 100 * B_kok(fark, 0, zB); }
  if (k === 4) { const PB = tabanBasinci(s.F1, s.A1 * cm2, 900, zB); return (PB - 900 * B_g * (zB + s.h)) * s.A2 / B_g; }
  const PB = tabanBasinci(s.M * B_g / 2, s.A2 * cm2, 900, zB); return (PB - 900 * B_g * zB) * s.A1 * cm2;
};
// ince sütun / yüzeye kuvvet: basıncı ince dilimlerin ağırlığını toplayarak (∑ρ·g·Δz) bulur; ters soruda ikiye bölme.
const B_sutun = (katmanlar) => { let P = 0; for (const [rho, h] of katmanlar) { const n = 1000, dz = h / n; for (let i = 0; i < n; i++) P += rho * B_g * dz; } return P; };
S["fiz10-basinc-ince-sutun-kuvvet-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const hm = (s.V * 1e-6) / (s.a * 1e-4); return B_sutun([[1000, hm]]) * s.A; }
  if (k === 2) return B_kok((M) => M * B_g / s.A - B_sutun([[1000, s.h / 100]]), 0, 500);
  if (k === 3) return (s.F / (s.a * 1e-4)) * (s.A * 1e-4);
  if (k === 4) return B_sutun([[800, s.h1], [1000, s.h2]]) * s.a * 1e-4;
  const yuzey = s.H + s.d; return B_sutun([[1000, yuzey - s.y]]) * s.a * 1e-4;
};
// gazda basınç iletimi: her yüzey için kuvvet dengesi SI biriminde yazılır, bilinmeyen ikiye bölmeyle bulunur.
S["fiz10-basinc-gaz-basinc-iletimi-zor"] = (s) => {
  const k = s.kurgu, P0 = 1e5;
  if (k === 1) { const Pic = B_kok((P) => (P - P0) * s.a * 1e-6 - (s.m / 1000) * B_g, P0, 10 * P0); return (Pic - P0) * s.A * 1e-4; }
  if (k === 2) return B_kok((P) => P * s.a * 1e-4 - P0 * s.a * 1e-4 - s.Fy, P0, 100 * P0) / 1000;
  if (k === 3) { const P = P0 + s.Pb * 1e5; return ((P - P0) * s.A) / B_g / 1000; }
  if (k === 4) { const Pgaz = P0 - B_sutun([[13600, s.h / 100]]); return B_kok((M) => P0 * s.A * 1e-4 - Pgaz * s.A * 1e-4 - M * B_g, 0, 1000); }
  return (s.P * 1000) * s.a * 1e-4 - P0 * s.a * 1e-4;
};
// oyuk cisim: boşluk hacmi hacim bilançosuyla (dış hacmi dolduran madde + boşluk) ikiye bölmeyle bulunur, sonra doldurma hesaplanır.
const B_bosluk = (Vdis, kutle, ro) => B_kok((Vb) => ro * (Vdis - Vb) - kutle, 0, Vdis);
S["fiz9-madde-oyuk-cisim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Vb = B_bosluk(s.V, s.m, 8); return s.m + 1 * Vb; }
  if (k === 2) { const Vb = B_bosluk(s.V, s.m, 8.8); return (s.m + 0.9 * Vb) / s.V; }
  if (k === 3) return B_bosluk(3 * s.r * s.r * s.h, s.m, 8);
  if (k === 4) { const Vb = (s.m2 - s.m1) / 1; return s.m1 / (Math.pow(s.a, 3) - Vb); }
  const Vb = B_bosluk(s.a * s.b * s.c, s.m * 1000, 2.5); return 2.5 * Vb / 1000;
};
// kaplama: katman hacmi doğrudan geometriden (dış hacim − iç hacim ya da alan × kalınlık), kütle oranından ayrı yoldan.
S["fiz9-madde-kaplama-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const tcm = s.tu * 1e-4, alan = 6 * s.a ** 2; return 2.7 * s.a ** 3 + 19.3 * alan * tcm; }
  if (k === 2) { const A = (D) => Math.PI * (D / 20) ** 2; const L = 100; // 1 m kablo, cm
    const mC = 8.9 * A(s.D1) * L, mP = 1.4 * (A(s.D1 + s.e) - A(s.D1)) * L; return (mC + mP) / (A(s.D1 + s.e) * L); }
  if (k === 3) { const A = 1; const mCelik = 7.8 * A * s.T / 10, mZn = 7.1 * A * 2 * (s.tu / 1e4); return 100 * mZn / mCelik; }
  if (k === 4) { const a = [10, 8, 12][s.i - 1], b = 5; const dm = s.m2 - s.m1; return dm / 8.9 / (2 * a * b) * 1e4; }
  const kure = (cap) => 4 / 3 * 3 * (cap / 2) ** 3; return (kure(s.D) - kure(s.d)) * 1.3 * s.N;
};
// biçim değişimi: kütle korunur; yeni biçimin bilinmeyen boyutu ikiye bölmeyle (hacim eşitliği) bulunur.
S["fiz9-madde-bicim-degisimi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const V = s.M * 1000 / 8.9, r = s.D / 20; return B_kok((Lm) => 3 * r * r * Lm * 100 - V, 0, 1e5); }
  if (k === 2) { const V = s.M * 1000 / 11.3, kure = 4 / 3 * 3 * (s.d / 2) ** 3; return Math.round(V / kure); }
  if (k === 3) { const V = s.m / 2.7; return B_kok((Lm) => Lm * 100 * s.w * s.tu * 1e-4 - V, 0, 1e4); }
  if (k === 4) { const V = s.M / 0.9; return B_kok((h) => 3 * s.r * s.r * h - V, 0, 1e3); }
  const mSu = s.Vs * 1000 * 1, Vbuz = mSu / 0.9, ab = [200, 150, 300][s.i - 1]; return B_kok((h) => ab * h - Vbuz, 0, 1e3);
};
// ===== YAZAR B SON =====

module.exports = S;
