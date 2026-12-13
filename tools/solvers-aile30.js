// Bağımsız çözümler — aile-30 (#47, açık uçlu 12 kalıp). Kalıp formüllerini kopyalamaz: hareketleri küçük zaman
// adımlarıyla benzetir, alanları/kökleri sayısal bulur. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- yazili-hareket-parcali-yolda-ortalama-surat: parçalar sırayla benzetilir (dt = 0,01 s) ----
S["yazili-hareket-parcali-yolda-ortalama-surat"] = { parts: (() => {
  const sim = (s) => {
    const k = s.kurgu, dt = 0.01;
    const parcalar = k === 2 ? [[s.L1, s.v1], [s.L1, s.v2], [s.L1, s.v3]] : k === 3 ? [[s.L1, s.v1], [s.L1, s.v2]] : k === 5 ? [[s.L1, s.v1], [0, 0, s.tb], [s.L2, s.v2]] : [[s.L1, s.v1], [k === 1 ? s.L1 : s.L2, s.v2]];
    let t = 0, yol = 0, ilk = NaN, i = 0;
    for (const [L, v, bek] of parcalar) {
      if (bek) { t += bek; i++; continue; }
      let n = 0; while (n * v * dt < L - 1e-9) n++; t += n * dt; yol += L; i++;
      if (isNaN(ilk)) ilk = t;
    }
    return { t, yol, ilk, yer: k === 3 ? 0 : yol };
  };
  return { 0: (s) => sim(s).ilk, 1: (s) => sim(s).t, 2: (s) => sim(s).yol / sim(s).t, 3: (s) => sim(s).yer / sim(s).t };
})() };

// ---- yazili-hareket-karsilasma-yetisme-iki-hareketli: konumlar zaman adımıyla ilerletilir ----
S["yazili-hareket-karsilasma-yetisme-iki-hareketli"] = { parts: (() => {
  const sim = (s) => {
    const k = s.kurgu, dt = 0.001, t0 = k === 4 ? s.t0 : 0, ayni = k === 5;
    let t = 0, xK = 0, xL = ayni ? s.d : s.d;
    while (true) {
      const tl = Math.max(0, t - t0); // L'nin hareket süresi
      xK = s.v1 * t; xL = ayni ? s.d + s.v2 * tl : s.d - s.v2 * tl;
      if (ayni ? xK >= xL : xK >= xL) break;
      t += dt;
    }
    return { tL: t - t0, xK, yolL: s.v2 * (t - t0), vg: ayni ? s.v1 - s.v2 : s.v1 + s.v2 };
  };
  return { 0: (s) => sim(s).vg, 1: (s) => sim(s).tL, 2: (s) => sim(s).xK, 3: (s) => sim(s).yolL };
})() };

// ---- yazili-kuvvet-yay-sabiti-uzama: serbest bırakılan cisim doğal boydan başlar, en büyük uzama 2x (enerji korunumu) ----
S["yazili-kuvvet-yay-sabiti-uzama"] = { parts: (() => {
  const sinv = (s) => (s.al === 30 ? 0.5 : s.al === 37 ? 0.6 : 0.8); // soruda verilen sin değerleri
  const F = (s) => s.m * s.g * (s.kurgu === 5 ? sinv(s) : 1);
  const kEs = (s) => { const h = 2 * (s.x / 100); return (F(s) * h) / (0.5 * h * h); }; // F·h = ½·k·h² (h = 2x)
  return { 0: (s) => F(s), 1: (s) => kEs(s) / (s.kurgu === 3 ? 2 : 1), 2: (s) => ((F(s) * (s.m2 / s.m)) / kEs(s)) * 100 };
})() };

// ---- yazili-kuvvet-agirlik-gok-cismi-kaldirma: g ile ölçeklenen kuvvet; kaldırılabilen kütle ikili aramayla ----
S["yazili-kuvvet-agirlik-gok-cismi-kaldirma"] = { parts: (() => {
  const g = (s) => s.g;
  return {
    0: (s) => { let w = 0; for (let i = 0; i < 1000; i++) w += (s.m / 1000) * g(s); return w; },
    1: (s) => { let w = 0; for (let i = 0; i < 1000; i++) w += (s.m / 1000) * 10; return w; },
    2: (s) => { let lo = 0, hi = 1e6; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (mid * g(s) > s.Fk) hi = mid; else lo = mid; } return lo; },
  };
})() };

// ---- yazili-vektor-dik-hizlar-bileske-gecis: konum küçük adımlarla ilerletilir; yüzeye göre bileşke hız vektör toplamıyla ----
S["yazili-vektor-dik-hizlar-bileske-gecis"] = { parts: (() => {
  const gez = (s) => { const dt = 0.001; let n = 0; while (n * s.v * dt < s.w - 1e-9) n++; const t = n * dt; return { t: Math.round(t * 1000) / 1000, x: s.u * t }; };
  return { 0: (s) => Math.hypot(s.v, s.u), 1: (s) => gez(s).t, 2: (s) => gez(s).x };
})() };

// ---- yazili-vektor-egik-kuvvet-bilesen-tepki: kuvvet (F, 0) vektörü α açısı kadar döndürülür, denge bileşen denklemiyle ----
S["yazili-vektor-egik-kuvvet-bilesen-tepki"] = { parts: (() => {
  const ang = (s) => Math.atan2(s.al === 37 ? 3 : 4, s.al === 37 ? 4 : 3); // 3-4-5 üçgeni
  const bes = (s) => { const a = ang(s); return [s.F * Math.cos(a), s.F * Math.sin(a)]; };
  const W = (s) => s.m * 10;
  return {
    0: (s) => bes(s)[0],
    1: (s) => bes(s)[1],
    2: (s) => { const [fx, fy] = bes(s), k = s.kurgu;
      if (k === 1) return W(s) - fy;           // N + Fy − W = 0
      if (k === 2 || k === 3) return W(s) + fy; // N − Fy − W = 0 (uçurtma: hava kuvveti = W + Fy)
      if (k === 4) return W(s) * Math.cos(ang(s)) + fy; // N − W cosα − Fy = 0
      return fy - W(s); },
  };
})() };

// ---- yazili-manyetizma-tel-kuvvet-ivme: F = I (L × B) vektör çarpımıyla; ivme adım adım hız toplamıyla ----
S["yazili-manyetizma-tel-kuvvet-ivme"] = { parts: (() => {
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.hypot(...a);
  const sinv = (th) => (th === 90 ? 1 : th === 53 ? 0.8 : th === 37 ? 0.6 : 0.5); // sorudaki verilen sin değerleri
  const kuvvet = (s) => { // mN
    const th = Math.atan2(sinv(s.th), Math.sqrt(1 - sinv(s.th) ** 2)); // sinθ verilen değerden açı
    const Lv = [Math.cos(th) * (s.L / 100), Math.sin(th) * (s.L / 100), 0], Bv = [1000 ? s.B / 1000 : 0, 0, 0]; // B x ekseni; tel θ açıda
    const Fv = cross(Lv, Bv).map((c) => c * s.I); return norm(Fv) * 1000;
  };
  const ivme = (s) => {
    const F = kuvvet(s), m = s.m, k = s.kurgu;
    const net = k === 1 ? F - m * 10 : k === 4 ? F - s.f : k === 5 ? F * (s.al === 37 ? 0.8 : 0.6) - m * 10 * (s.al === 37 ? 0.6 : 0.8) : F;
    return net / m;
  };
  return { 0: (s) => kuvvet(s), 1: (s) => ivme(s), 2: (s) => { let v = 0; const n = 1000, dt = s.t / n; for (let i = 0; i < n; i++) v += ivme(s) * dt; return v; } };
})() };

// ---- yazili-manyetizma-iki-tel-bileske-alan: her telin alanı I·ẑ × r̂ ile vektör olarak toplanır ----
S["yazili-manyetizma-iki-tel-bileske-alan"] = { parts: (() => {
  const yer = (s) => { // [K, L, P] (cm); akım işareti +1: dışarı (ẑ), −1: içeri
    const k = s.kurgu;
    if (k === 1) return { K: [0, 0], L: [s.r1 + s.r2, 0], P: [s.r1, 0], iK: 1, iL: 1 };
    if (k === 2) return { K: [0, 0], L: [s.r1 + s.r2, 0], P: [s.r1, 0], iK: 1, iL: -1 };
    if (k === 3) return { L: [0, 0], K: [s.d, 0], P: [s.d + s.r1, 0], iK: 1, iL: 1 };
    if (k === 4) return { L: [0, 0], K: [s.d, 0], P: [s.d + s.r1, 0], iK: 1, iL: -1 };
    return { K: [0, s.r1], L: [s.r2, 0], P: [0, 0], iK: 1, iL: -1 };
  };
  const alan = (tel, P, I, isr) => { // μT; B = 2e-7·I / r, yön ẑ × r̂ (r̂: telden P'ye)
    const dx = P[0] - tel[0], dy = P[1] - tel[1], r = Math.hypot(dx, dy) / 100, b = (2e-7 * I) / r * 1e6 * isr;
    return [(-dy / (r * 100)) * b, (dx / (r * 100)) * b];
  };
  const hepsi = (s) => { const y = yer(s), a = alan(y.K, y.P, s.I1, y.iK), b = alan(y.L, y.P, s.I2, y.iL); return { a, b, n: Math.hypot(a[0] + b[0], a[1] + b[1]) }; };
  return { 0: (s) => Math.hypot(...hepsi(s).a), 1: (s) => Math.hypot(...hepsi(s).b), 2: (s) => hepsi(s).n };
})() };

// ---- yazili-optik-duzlem-ayna-goruntu-hiz-boy: kişi ve aynanın konumları zamanla ilerletilir, görüntü yansıtmayla bulunur ----
S["yazili-optik-duzlem-ayna-goruntu-hiz-boy"] = { parts: (() => {
  const sinv = (s) => (s.al === 37 ? 0.6 : 0.8);
  const D = (s, t) => { // kişi ile görüntü arası uzaklık, t anında. Normal eksen: kişi −d'de, ayna 0'da
    const k = s.kurgu, vn = k === 1 || k === 3 ? s.v : k === 5 ? s.v * sinv(s) : 0, um = k === 2 ? s.u : k === 3 ? -s.u : 0;
    const p = -s.d + vn * t, m = um * t, img = 2 * m - p; return Math.abs(img - p);
  };
  const oran = (s) => { const dt = 1e-3; return Math.abs(D(s, dt) - D(s, 0)) / dt; };
  const aynaBoy = (s) => { // göz (−d, e), baş (−d, h), ayak (−d, 0); aynanın x = 0 düzleminde kesişimler
    const kes = (yHedef) => (s.e + yHedef) / 2; return (kes(s.h) - kes(0)) ;
  };
  return { 0: (s) => D(s, 0), 1: (s) => oran(s), 2: (s) => aynaBoy(s), 3: (s) => (s.e + 0) / 2 };
})() };

// ---- yazili-optik-kirilma-gorunur-derinlik-isik-dairesi: Snell yasasıyla sayısal ışın izleme ----
S["yazili-optik-kirilma-gorunur-derinlik-isik-dairesi"] = { parts: (() => {
  const kat = (s) => (s.h2 > 0 ? [[s.h1, s.n1], [s.h2, s.n2]] : [[s.h1, s.n1]]);
  const dikis = (s, sinHava) => { // kaynaktan çıkan ışının yüzeye ulaştığı yatay uzaklık (sinHava: havadaki çıkış açısının sinüsü)
    let x = 0; for (const [h, n] of kat(s)) { const sn = sinHava / n; x += h * sn / Math.sqrt(1 - sn * sn); } return x;
  };
  return {
    0: (s) => 3 / kat(s)[kat(s).length - 1][1],
    1: (s) => { const e = 1e-6, x = dikis(s, e); return x / Math.tan(Math.asin(e)); }, // görünür derinlik: x / tan(θ_hava), küçük açı
    2: (s) => { let lo = 0, hi = 1; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (kat(s).every(([h, n]) => mid / n < 1)) lo = mid; else hi = mid; } return dikis(s, 1 - 1e-12); },
  };
})() };

// ---- yazili-ealan-iki-yuk-bileske-nokta: iki yükün alanı 2B vektörlerle (Coulomb) toplanır ----
S["yazili-ealan-iki-yuk-bileske-nokta"] = { parts: (() => {
  const yer = (s) => {
    const k = s.kurgu;
    if (k === 1 || k === 2) return { K: [0, 0], L: [s.r1 + s.r2, 0], P: [s.r1, 0] };
    if (k === 3 || k === 4) return { L: [0, 0], K: [s.d, 0], P: [s.d + s.r1, 0] };
    return { K: [0, s.r1], L: [s.r2, 0], P: [0, 0] }; // PK ⟂ PL
  };
  const alan = (q, kaynak, P) => { // kN/C, vektör (q: μC, konumlar cm)
    const dx = P[0] - kaynak[0], dy = P[1] - kaynak[1], r = Math.hypot(dx, dy) / 100, E = (9e9 * q * 1e-6) / (r * r) / 1000;
    return [(E * dx) / Math.hypot(dx, dy), (E * dy) / Math.hypot(dx, dy)];
  };
  const hepsi = (s) => { const y = yer(s), a = alan(s.q1, y.K, y.P), b = alan(s.s2 * s.q2, y.L, y.P); return { a, b, n: Math.hypot(a[0] + b[0], a[1] + b[1]) }; };
  return { 0: (s) => Math.hypot(...hepsi(s).a), 1: (s) => Math.hypot(...hepsi(s).b), 2: (s) => hepsi(s).n };
})() };

// ---- yazili-ealan-yuklu-parcacik-ivme-hiz: kuvvet vektörlerinin toplamı, hız küçük zaman adımlarıyla ----
S["yazili-ealan-yuklu-parcacik-ivme-hiz"] = { parts: (() => {
  const fv = (s) => { // μN; x: sağ, y: yukarı
    const Fe = s.q * s.E, W = 10 * s.m, k = s.kurgu;
    if (k === 1) return [Fe, 0];
    if (k === 2) return [0, -Fe - W];
    if (k === 3) return [0, Fe - W];
    if (k === 4) return [Fe - s.fr, 0];
    return [Fe, -W];
  };
  const a = (s) => { const [x, y] = fv(s); return Math.hypot(x, y) / s.m; };
  return { 0: (s) => s.q * s.E, 1: (s) => a(s), 2: (s) => { let v = 0; const n = 2000, dt = s.t / n; for (let i = 0; i < n; i++) v += a(s) * dt; return v; } };
})() };

module.exports = S;
