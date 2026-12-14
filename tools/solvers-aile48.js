// questions/fizik-*-aile48.js için bağımsız çözümler (aile48): şablon formüllerini kullanmaz; durumu adım adım benzetir ya da başka yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- yazili-hareket-hedef-ortalama-surat-bilinmeyen-bolum: bölümler zaman adımlarıyla yürütülür (dt = 0,001 s), bilinmeyen sürat ikiye bölmeyle bulunur ----
S["yazili-hareket-hedef-ortalama-surat-bilinmeyen-bolum"] = { parts: (() => {
  const plan = (s) => {
    const k = s.kurgu;
    // [uzunluk, sürat] ya da [0, 0, bekleme]; bilinmeyen bölüm en sonda: [uzunluk, null]
    if (k === 1) return [[s.L1, s.v1], [s.L1, null]];
    if (k === 2) return [[s.L1, s.v1], [0, 0, s.tbek], [s.L2, null]];
    if (k === 3) return [[s.L1, s.v1], [s.L1, null]];
    if (k === 4) return [[s.L1, s.v1], [s.L2, s.v2], [s.L2, null]];
    return [[s.v1 * s.tb, s.v1], [s.S - s.v1 * s.tb, null]]; // k5: ilk bölüm süreyle verilmiş
  };
  const yurut = (L, v) => L / v; // sabit süratle süre (analitik; ikiye bölmenin içinde)
  const coz = (s) => {
    const p = plan(s);
    let yol = 0, bilinen = 0;
    for (const [L, v, bek] of p) { yol += L; if (bek) bilinen += bek; else if (v) bilinen += yurut(L, v); }
    const hedefT = yol / s.vo;
    const Lx = p[p.length - 1][0];
    // ikiye bölme: toplam süre hedefe eşit olacak sürati ara
    let lo = 0.01, hi = 200;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (bilinen + Lx / m > hedefT) lo = m; else hi = m; }
    return { T: hedefT, tx: hedefT - bilinen, vx: (lo + hi) / 2 };
  };
  return { 0: (s) => coz(s).T, 1: (s) => coz(s).tx, 2: (s) => coz(s).vx };
})() };

// ---- yazili-hareket-yol-yer-degistirme-cok-yonlu: yol bölüm bölüm noktalarla yürütülür; yol = adım uzunlukları toplamı, yer değiştirme = ilk–son nokta uzaklığı ----
S["yazili-hareket-yol-yer-degistirme-cok-yonlu"] = { parts: (() => {
  const yuru = (s) => {
    const k = s.kurgu;
    // bölümler: [dx, dy, sürat] (doğu +x, kuzey/yukarı +y); k4 yarım çember ince parçalarla
    let parc;
    if (k === 1) parc = [[s.a, 0, s.v1], [0, s.b, s.v2]];
    else if (k === 2) parc = [[s.L, 0, s.v1], [-s.d, 0, s.v2]];
    else if (k === 3) parc = [[s.a1, 0, s.v], [0, s.b, s.v], [s.a2, 0, s.v]];
    else if (k === 5) parc = [[0, s.h, s.v1], [s.d, 0, s.v2], [0, -s.h, s.v3]];
    else { // yarım tur: π = 3 kabulüyle yay uzunluğu 3r; konum çember üzerinde
      const n = 3000; parc = [];
      let px = -s.r, py = 0;
      for (let i = 1; i <= n; i++) { const th = Math.PI - (Math.PI * i) / n, x = s.r * Math.cos(th), y = s.r * Math.sin(th); parc.push([x - px, y - py, s.v, (3 * s.r) / n]); px = x; py = y; }
    }
    let x = 0, y = 0, yol = 0, t = 0;
    for (const [dx, dy, v, uz] of parc) { const l = uz ?? Math.hypot(dx, dy); x += dx; y += dy; yol += l; t += l / v; }
    return { t, yol, yer: Math.hypot(x, y) };
  };
  return { 0: (s) => yuru(s).t, 1: (s) => yuru(s).yol / yuru(s).t, 2: (s) => yuru(s).yer, 3: (s) => yuru(s).yer / yuru(s).t };
})() };

// ---- yazili-isi-hedef-denge-sicakligi-bilinmeyen-kutle: ısı alışverişi küçük adımlarla benzetilir; bilinmeyen kütle, denge hedefe eşit olana dek ikiye bölmeyle aranır ----
S["yazili-isi-hedef-denge-sicakligi-bilinmeyen-kutle"] = { parts: (() => {
  const C = { 1: [4.2, 4.2], 2: [0.45, 4.2], 3: [4.2, 4], 4: [0.8, 4.2], 5: [0.5, 2] }; // [sıcak c, soğuk c]
  // iki cismi küçük ısı paketleriyle dengeye getir (sıcaktan soğuğa dq aktar)
  const dengele = (mh, ch, Th, mc, cc, Tc) => {
    let a = Th, b = Tc;
    for (let i = 0; i < 200 && a - b > 1e-9; i++) { const dq = (a - b) / (1 / (mh * ch) + 1 / (mc * cc)) * 0.5; a -= dq / (mh * ch); b += dq / (mc * cc); }
    return (a + b) / 2;
  };
  const coz = (s) => {
    const k = s.kurgu, [ch, cc] = C[k], sicakBilinmez = k === 4;
    const Th = s.T1, Tc = s.T2, bilinen = sicakBilinmez ? s.m2 : s.m1;
    const Q = sicakBilinmez ? bilinen * cc * (s.Td - Tc) : bilinen * ch * (Th - s.Td);
    let lo = 1e-4, hi = 1000;
    for (let i = 0; i < 100; i++) {
      const m = Math.sqrt(lo * hi), T = sicakBilinmez ? dengele(m, ch, Th, bilinen, cc, Tc) : dengele(bilinen, ch, Th, m, cc, Tc);
      if ((T > s.Td) === sicakBilinmez) hi = m; else lo = m;
    }
    const mx = Math.sqrt(lo * hi);
    const Tp = sicakBilinmez ? dengele(2 * mx, ch, Th, bilinen, cc, Tc) : dengele(bilinen, ch, Th, 2 * mx, cc, Tc);
    return { Q, mx, Tp };
  };
  return { 0: (s) => coz(s).Q, 1: (s) => coz(s).mx, 2: (s) => coz(s).Tp };
})() };

// ---- yazili-isi-hal-degisimi-denge-iki-adim: entalpi (ısı içeriği) eğrisiyle; denge sıcaklığı, toplam entalpi değişimi sıfır olana dek ikiye bölmeyle aranır ----
S["yazili-isi-hal-degisimi-denge-iki-adim"] = { parts: (() => {
  // kurguya göre sabitler: [hâl değişim sıcaklığı, gizli ısı, c (ilk evre), c (son evre), diğer maddenin c'si, hâl değiştiren madde ısı veriyor mu]
  const K = { 1: [0, 336, 2.1, 4.2, 4, false], 2: [0, 336, 2.1, 4.2, 4.2, false], 3: [100, 2260, 2, 4.2, 4, true], 4: [327, 25, 0.14, 0.13, 4.2, true], 5: [0, 336, 2.1, 4.2, 0.9, false] };
  // hâl değiştiren maddenin ısı içeriği (kJ), keyfi sıfırla: ilk evre Te'ye kadar c1, Te'de L sıçraması, sonra c2
  const H = (T, m, Te, L, c1, c2, sicak) => {
    if (sicak) return T >= Te ? m * L + m * c1 * (T - Te) : m * c2 * (T - Te); // sıcak evre (sıvı/buhar) Te üstünde
    return T <= Te ? m * c1 * (T - Te) : m * L + m * c2 * (T - Te);           // soğuk evre (katı) Te altında
  };
  const coz = (s) => {
    const [Te, L, c1, c2, co, sicak] = K[s.kurgu];
    const H0 = H(s.Tp + (sicak ? 1e-9 : -1e-9), s.mp, Te, L, c1, c2, sicak);
    const f = (T) => (H(T, s.mp, Te, L, c1, c2, sicak) - H0) + s.mo * co * (T - s.To); // toplam değişim
    let lo = -50, hi = 500;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    const Td = (lo + hi) / 2;
    return { Qh: s.mp * L, Td, Qa: Math.abs(s.mo * co * (Td - s.To)) };
  };
  return { 0: (s) => coz(s).Qh, 1: (s) => coz(s).Td, 2: (s) => coz(s).Qa };
})() };

// ---- yazili-kuvvet-iki-deneme-kutle-karsi-kuvvet: iki ölçüm (a, F) noktasından geçen doğru Cramer kuralıyla çözülür (F = m·a + R); a₃ küçük zaman adımlarıyla hız artışından ölçülür ----
S["yazili-kuvvet-iki-deneme-kutle-karsi-kuvvet"] = { parts: (() => {
  const coz = (s) => {
    // metindeki değerler: k2'de F₁ = Fk, F₂ = 2Fk; k5'te ilk denemede yavaşlama (ivme ters işaretli)
    const F1 = s.kurgu === 2 ? s.Fk : s.F1, F2 = s.kurgu === 2 ? 2 * s.Fk : s.F2;
    const A1 = s.kurgu === 5 ? -Math.abs(s.a1) : s.a1, A2 = s.a2;
    // [A1 1; A2 1] [m; R] = [F1; F2]
    const det = A1 * 1 - A2 * 1, m = (F1 * 1 - F2 * 1) / det, R = (A1 * F2 - A2 * F1) / det;
    const F3 = s.kurgu === 2 ? 3 * s.Fk : s.F3;
    let v = 0; const dt = 0.001; for (let i = 0; i < 1000; i++) v += ((F3 - R) / m) * dt; // 1 s sonraki hız = ivme
    return { m, R, a3: v };
  };
  return { 0: (s) => coz(s).m, 1: (s) => coz(s).R, 2: (s) => coz(s).a3 };
})() };

// ---- yazili-kuvvet-hiz-degisimi-ivme-gereken-kuvvet: yukarı (+) ve hareket yönü işaretli hızlarla ivme bulunur; F, işaretli kuvvet toplamı = m·a eşitliğinden çekilir ----
S["yazili-kuvvet-hiz-degisimi-ivme-gereken-kuvvet"] = { parts: (() => {
  const coz = (s) => {
    const k = s.kurgu;
    // işaretli hızlar: k1, k2 yukarı (+); k4, k5 aşağı (−); k3 yatay, hareket yönü (+)
    const yon = k === 4 || k === 5 ? -1 : 1;
    const u1 = yon * s.v1, u2 = yon * s.v2, ai = (u2 - u1) / s.t; // işaretli ivme
    let F;
    if (k === 3) F = s.m * ai + s.f;           // F − f = m·a (yatay)
    else F = s.m * ai + s.m * 10;              // F (yukarı) − m·g = m·a (düşey, yukarı +)
    return { a: Math.abs(ai), Fn: Math.abs(s.m * ai), F };
  };
  return { 0: (s) => coz(s).a, 1: (s) => coz(s).Fn, 2: (s) => coz(s).F };
})() };

// ---- yazili-madde-sabit-kutle-hacim-degisimi-ozkutle: madde 1 cm³'lük parçalara bölünmüş gibi sayılır; yeni hacim, d₂ özkütleli parçalarla kütle dolana dek ikiye bölmeyle aranır ----
S["yazili-madde-sabit-kutle-hacim-degisimi-ozkutle"] = { parts: (() => {
  const coz = (s) => {
    const d1 = s.m / s.V1;
    let lo = 0, hi = 1e6;
    for (let i = 0; i < 200; i++) { const V = (lo + hi) / 2; if (V * s.d2 < s.m) lo = V; else hi = V; }
    const V2 = (lo + hi) / 2;
    return { d1, V2, dV: V2 > s.V1 ? V2 - s.V1 : s.V1 - V2 };
  };
  return { 0: (s) => coz(s).d1, 1: (s) => coz(s).V2, 2: (s) => coz(s).dV };
})() };

// ---- yazili-madde-karisim-bilesen-kutlesi-iki-adim: hacim, kurgunun ölçümünden; A'nın kütlesi, kütle sabitken A payı artırılarak hacim tutana dek ikiye bölmeyle bulunur ----
S["yazili-madde-karisim-bilesen-kutlesi-iki-adim"] = { parts: (() => {
  const D = { 1: [19.3, 10.5], 2: [8.9, 7.3], 3: [8.9, 2.7], 4: [1, 0.8], 5: [11.3, 7.3] };
  const coz = (s) => {
    const k = s.kurgu, [dA, dB] = D[k];
    const V = k === 1 ? s.msu / 1 : k === 2 ? s.Vs - s.V0 : k === 3 ? s.a * s.b * s.c : k === 4 ? s.M / s.dk : s.S * s.L;
    // A'nın kütlesi arttıkça toplam hacim azalır (dA > dB)
    let lo = 0, hi = s.M;
    for (let i = 0; i < 200; i++) { const mA = (lo + hi) / 2, Vt = mA / dA + (s.M - mA) / dB; if (Vt > V) lo = mA; else hi = mA; }
    const mA = (lo + hi) / 2;
    return { V, mA, VB: (s.M - mA) / dB };
  };
  return { 0: (s) => coz(s).V, 1: (s) => coz(s).mA, 2: (s) => coz(s).VB };
})() };

// ---- yazili-vektor-ayni-dogrultu-gidis-donus-hizlar: ortamın hızı u ikiye bölmeyle aranır; v gidiş süresinden, u dönüş süresini tutturacak biçimde ----
S["yazili-vektor-ayni-dogrultu-gidis-donus-hizlar"] = { parts: (() => {
  const coz = (s) => {
    const { d, t1, t2 } = s;
    // u'yu sabit tutup gidiş süresinden v'yi bul; dönüş süresi tutana dek u'yu ikiye bölmeyle ara
    const vIcin = (u) => d / t1 - u;
    let lo = 0, hi = d / t1;
    for (let i = 0; i < 200; i++) { const u = (lo + hi) / 2, tDon = d / (vIcin(u) - u); if (tDon < t2) lo = u; else hi = u; }
    const u = (lo + hi) / 2;
    return { vg: d / t1, v: vIcin(u), u };
  };
  return { 0: (s) => coz(s).vg, 1: (s) => coz(s).v, 2: (s) => coz(s).u };
})() };

// ---- yazili-vektor-hiz-degisimi-bilesen-ortalama-ivme: yönler açıyla (derece, +x'ten saat tersine; 37° = atan2(3,4)) tanımlanır, vektörler döndürülerek bileşenlere ayrılır ----
S["yazili-vektor-hiz-degisimi-bilesen-ortalama-ivme"] = { parts: (() => {
  const A37 = Math.atan2(3, 4) * 180 / Math.PI, A53 = 90 - A37;
  // [v₁ yönü, v₂ yönü] derece
  const YON = { 1: [0, A53], 2: [180, A37], 3: [A37, -A37], 4: [180 + A53, 180 - A37], 5: [270, 90 + A37] };
  const coz = (s) => {
    const [t1, t2] = YON[s.kurgu].map((d) => d * Math.PI / 180);
    const dx = s.v2 * Math.cos(t2) - s.v1 * Math.cos(t1), dy = s.v2 * Math.sin(t2) - s.v1 * Math.sin(t1);
    const dv = Math.hypot(dx, dy);
    return { dx: Math.abs(dx), dv, a: dv / s.dt };
  };
  return { 0: (s) => coz(s).dx, 1: (s) => coz(s).dv, 2: (s) => coz(s).a };
})() };

// ---- yazili-basinc-olculen-basinctan-derinlik-kuvvet: derinlik, basınç–derinlik ilişkisi ikiye bölmeyle ters çevrilerek bulunur; K'nin yönü kurgudan ----
S["yazili-basinc-olculen-basinctan-derinlik-kuvvet"] = { parts: (() => {
  const K_DERIN = { 1: false, 2: true, 3: false, 4: false, 5: true }; // K, S'den daha derinde mi?
  const coz = (s) => {
    const p = (z) => s.d * 10 * z; // Pa
    let lo = 0, hi = 1000;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (p(m) < s.P * 1000) lo = m; else hi = m; }
    const h = (lo + hi) / 2, zK = K_DERIN[s.kurgu] ? h + s.Dh : h - s.Dh;
    return { h, F: s.P * 1000 * s.A / 1000, PK: p(zK) / 1000 };
  };
  return { 0: (s) => coz(s).h, 1: (s) => coz(s).F, 2: (s) => coz(s).PK };
})() };

// ---- yazili-basinc-katmanli-iki-nokta-basinc-kuvvet: yüzeydeki basınç + yukarıdan aşağı katman listesi [özkütle, kalınlık (m)]; bir derinlikteki basınç katmanlar tek tek toplanarak bulunur ----
S["yazili-basinc-katmanli-iki-nokta-basinc-kuvvet"] = { parts: (() => {
  const basinc = (p0, katman, z) => { let P = p0, kalan = z; for (const [d, t] of katman) { const dz = Math.min(t, kalan); P += d * 10 * dz; kalan -= dz; if (kalan <= 0) break; } return P; };
  const coz = (s) => {
    let p0 = 0, katman, zK, zL, A;
    switch (s.kurgu) {
      case 1: katman = [[s.d1, s.h1 / 100], [s.d2, s.h2 / 100]]; zK = s.h1 / 100; zL = (s.h1 + s.h2) / 100; A = s.A * 1e-4; break;
      case 2: p0 = s.G / s.Ap; katman = [[1000, s.h]]; zK = 0; zL = s.h; A = s.a * 1e-4; break;
      case 3: p0 = s.P0 * 1000; katman = [[1000, s.H]]; zK = s.h1; zL = s.H; A = s.a * 1e-4; break;
      case 4: katman = [[800, s.h1 / 100], [1000, s.h2 / 100], [13600, s.h3 / 100]]; zK = (s.h1 + s.h2) / 100; zL = (s.h1 + s.h2 + s.h3) / 100; A = s.A * 1e-4; break;
      default: katman = [[1000, s.h1], [1030, 1e6]]; zK = s.D; zL = s.D + s.H; A = s.a;
    }
    const PK = basinc(p0, katman, zK), PL = basinc(p0, katman, zL);
    return { PK: PK / 1000, PL: PL / 1000, F: PL * A };
  };
  return { 0: (s) => coz(s).PK, 1: (s) => coz(s).PL, 2: (s) => coz(s).F };
})() };

module.exports = S;
