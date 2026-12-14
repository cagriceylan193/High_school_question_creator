// questions/fizik-kaldirma-aile102.js için bağımsız çözümler (tools/iskelet.js, 2026-12-14): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// f(x) = 0 kökü, [lo, hi] aralığında ikiye bölme
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };

// ---- 10 kaldırma orta: yüzen blok kesilir. Denge: ağırlık = kaldırma kuvveti (L·d_c = h_batan·d_s), batan boy kökle bulunur.
const batan = (L, dc, ds) => kok((h) => h * ds - L * dc, 0, L); // birim kesit, g ihmal (oran)
S["fiz10-kaldirma-kesilen-blok-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 5) {
    const dc = (s.H - s.a) / s.H; // ilk yüzmeden
    let L = s.H;
    for (let i = 0; i < (k === 5 ? 2 : 1); i++) L = batan(L, dc, 1); // kesimden sonra kalan = önceki batan kısım
    return L - batan(L, dc, 1);
  }
  if (k === 2) return kok((H) => { const dc = (H - s.a) / H, L = H - s.a; return (L - batan(L, dc, 1)) - s.b; }, s.a + 1e-6, 1000);
  if (k === 3) { const dc = (s.H - s.a) / s.H, L = s.H - s.c; return L - batan(L, dc, 1); }
  // k4: gazyağı (0,8) → su
  const dc = 0.8 * (s.H - s.a) / s.H, L = batan(s.H, dc, 0.8); return L - batan(L, dc, 1);
};

// ---- 10 kaldırma zor: havada tartım. Kuvvet dengesi (g = 1 birimi; kütleler g, hacimler cm³), bilinmeyen kökle.
const HAVA = 0.0012, CO2 = 0.002, HE = 0.00018;
S["fiz10-kaldirma-havada-tartim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // sol kefe net kuvveti = sağ kefe net kuvveti; sağdaki gerçek kütle 1000 g kabul edilip fark ölçülür
    const ma = 1000, mp = kok((m) => (m - HAVA * s.Vp) - (ma - HAVA * s.Vd), 0, 5000); return mp - ma;
  }
  if (k === 2) { // bilinmeyen d: havadaki okuma d·V − HAVA·V; V vakum okumasından d'ye bağlı
    return kok((d) => { const V = s.Mv / d; return (s.Mv - HAVA * V) - s.Ma; }, 0.01, 10);
  }
  if (k === 3) { // iki bilinmeyen (m, V): V'yi kökle, m'yi havadaki okumadan
    const V = kok((V) => (s.m1 + HAVA * V - CO2 * V) - s.m2, 0, 1e5); return s.m1 + HAVA * V;
  }
  if (k === 4) return kok((ma) => (s.m1 + ma - HAVA * s.V) - s.m2, 0, 1000);
  // k5: hacim L → cm³; okuma = M + mz + HE·V − HAVA·V
  return kok((VL) => { const V = VL * 1000; return s.M + s.mz + HE * V - HAVA * V - s.R; }, 0, 100);
};

// ---- 10 kaldırma zor: sıvı içinde taşıma işi. Yolu küçük adımlara bölüp her adımda halat kuvveti × adım toplanır (sayısal integral).
S["fiz10-kaldirma-sivi-is-zor"] = (s) => {
  const k = s.kurgu, g = 10, rs = 1000, N = 20000;
  const isTopla = (L, Tfn) => { let W = 0; const dy = L / N; for (let i = 0; i < N; i++) W += Tfn((i + 0.5) * dy) * dy; return W; };
  if (k === 1) { const V = s.m / (s.d * 1000); return isTopla(s.h, () => s.m * g - rs * V * g); }
  if (k === 2) { const M = 2400 * s.V; return (isTopla(s.h1, () => M * g - rs * s.V * g) + isTopla(s.h2, () => M * g)) / 1000; }
  if (k === 3) { // y: ek batma (m); F(y) = ρ·A·y·g, dengede
    const A = (s.a / 100) ** 2, x = (s.H / 100) * (1 - s.d); return isTopla(x, (y) => rs * A * y * g);
  }
  if (k === 4) { // suyun içinde kovadaki su ağırlıksız (kendi kaldırma kuvveti), dışarıda tam ağırlık
    const Vsu = s.ms / rs; return isTopla(s.h1, () => (s.mk + s.ms) * g - rs * Vsu * g) + isTopla(s.h2, () => (s.mk + s.ms) * g);
  }
  // k5: kütleyi kökle bul
  return kok((m) => isTopla(s.h, () => m * g - rs * (s.V / 1000) * g) - s.W, 0, 2000);
};

// ---- 10 basınç orta: taban sensörü. Sıvı yüksekliği basınçtan bulunur (P = ρ·g·h), kütle = ρ·A·h.
S["fiz10-basinc-sensor-kutle-orta"] = (s) => {
  const k = s.kurgu, g = 10;
  if (k === 1) { const rho = 1030, h = s.P / (rho * g); return rho * s.a * s.b * h / 1000; }
  if (k === 2) { const hs = s.ms / (1000 * s.A), Psu = 1000 * g * hs, hy = (s.P - Psu) / (800 * g); return 800 * s.A * hy; }
  if (k === 3) { // yüzen tekne m kg suyun m/1000 m³'ünü yerinden eder; seviye artışı → basınç artışı
    return kok((m) => 1000 * g * ((m / 1000) / s.A) - (s.P2 - s.P1), 0, 100);
  }
  if (k === 4) { const h = (s.m * 1000) / (1000 * s.A); return 1000 * g * h / 1000; }
  const h = s.P / (750 * g); return s.A * h * 1000; // k5 litre
};

// ---- 10 basınç orta: suya ayarlı gösterge. Gösterge okumasından ölçülen basınç geri bulunur, gerçek durum bu basınçla çözülür.
S["fiz10-basinc-seviye-gostergesi-orta"] = (s) => {
  const k = s.kurgu, g = 10, rsu = 1000;
  if (k === 1) { const P = rsu * g * s.hg; return P / (s.d * 1000 * g); }
  if (k === 2) { const P = rsu * g * s.hg / 100; return P / (g * s.H / 100) / 1000; }
  if (k === 3) { const P = rsu * g * s.hg / 100; return kok((x) => rsu * g * (s.H - x) / 100 + 800 * g * x / 100 - P, 0, s.H); }
  if (k === 4) { const Pmutlak = 100000 + rsu * g * s.hg; return kok((h) => s.P0 * 1000 + rsu * g * h - Pmutlak, 0, 100); }
  const P = rsu * g * s.hg; return P * s.A / g; // k5
};

// ---- 10 elektrostatik zor: dokunmada potansiyeller eşitlenir (q/r eşit); telden geçen yük / süre = ortalama akım.
const paylas = (qa, qb, ra, rb) => { const top = qa + qb; const qbSon = kok((x) => (top - x) / ra - x / rb, -1e6, 1e6); return { a: top - qbSon, b: qbSon }; };
S["fiz10-elektrostatik-akim-dokunma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const p = paylas(s.q1, -s.q2, 1, 1); return Math.abs(p.b - (-s.q2)) / s.t; }
  if (k === 2) { const p = paylas(s.Q, 0, s.r1, s.r2); return Math.abs(p.b) / s.t; }
  if (k === 3) { const p = paylas(-s.q1, s.q2, 1, 1); return Math.abs(p.b - 0) / s.t; } // L topraklanınca yükü sıfırlanır
  if (k === 4) { return kok((Q) => paylas(Q, 0, 1, 1).b - s.I * s.t, 0, 1e4); }
  const p1 = paylas(s.Q, 0, 1, 1), p2 = paylas(p1.a, 0, 1, 1); return Math.abs(p2.b) / s.t2;
};

// ---- 10 elektrostatik zor: yükü küçük zaman adımlarıyla biriktir (dq = I·dt), sonra potansiyel eşitliğiyle paylaştır.
const biriktir = (I, t) => { const N = 1000; let q = 0; for (let i = 0; i < N; i++) q += I * (t / N); return q; };
S["fiz10-elektrostatik-yuk-biriktirme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return paylas(biriktir(s.I, s.t), 0, s.R1, s.R2).b;
  if (k === 2) { const qK = s.q0 - biriktir(s.I, s.t); return Math.abs(paylas(qK, 0, 1, 1).b); }
  if (k === 3) { // L'nin yükü zamanla artar; kökle süreyi bul
    return kok((t) => paylas(s.I * t, 0, s.R1, s.R2).b - s.q2, 0, 1e4);
  }
  if (k === 4) return paylas(biriktir(s.I - s.i, s.t), 0, 1, 1).b;
  const q1 = paylas(biriktir(s.I, s.t1), 0, 1, 1).a; return q1 + biriktir(s.I, s.t2);
};

// ---- 9 hareket zor: gidip gelen hareketliyi tek tek bacaklarla benzet (geometrik seri yerine adım adım).
// pA, pB: konumlar; vA, vB: hızlar (işaretli); vm: mekiğin sürati. Mekik A'dan başlar; A ile B buluşana kadar.
const mekikBenzet = (pA, pB, vA, vB, vm) => {
  let t = 0, x = pA, hedefB = true, yol = 0;
  for (let i = 0; i < 2000 && Math.abs(pB - pA) > 1e-9; i++) {
    const vh = hedefB ? vB : vA, ph = hedefB ? pB : pA, yon = Math.sign(ph - x) || 1;
    const dt = Math.abs(ph - x) / (vm - yon * vh) ; // mekik ile hedef arası kapanma
    const tBulus = (pB - pA) / (vA - vB);
    const adim = Math.min(dt, tBulus);
    x += yon * vm * adim; yol += vm * adim; pA += vA * adim; pB += vB * adim; t += adim;
    if (adim === tBulus) break;
    hedefB = !hedefB;
  }
  return { yol, x, t, pA, pB };
};
S["fiz9-hareket-mekik-yol-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mekikBenzet(0, s.d, s.v1, -s.v2, s.v3).yol;
  if (k === 2) return mekikBenzet(0, s.d, s.v1, s.v2, s.v3).yol;
  if (k === 3) return kok((d) => mekikBenzet(0, d, s.v1, -s.v2, s.v3).yol - s.L, 1, 1e5);
  if (k === 4) return Math.abs(mekikBenzet(0, s.d, s.v1, -s.v2, s.v3).x - 0);
  // k5: tek bacak; dron B'ye varınca gemiler arası uzaklık
  const tv = kok((t) => (s.d - s.v2 * t) - s.v3 * t, 0, 1e4);
  return s.d - (s.v1 + s.v2) * tv;
};

// ---- 9 hareket zor: aralık × sıklık. Sayımı döngüyle yap (çit direği hatasına karşı).
S["fiz9-hareket-aralik-siklik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = (s.a / 100) / (60 / s.n); return s.L / v; }
  if (k === 2) { const aralik = s.v * (s.T / 60); let N = 0; for (let x = 0; x < s.L - 1e-9; x += aralik) N++; return N; }
  if (k === 3) { const T = s.a / s.u; return 60 / T; }
  if (k === 4) { let yol = 0; for (let i = 2; i <= s.n; i++) yol += s.a; return (yol / s.t) * 3.6; }
  return s.L / (s.a * s.fr);
};

module.exports = S;
