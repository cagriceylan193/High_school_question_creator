// questions/fizik-aile3.js için bağımsız çözümler (tools/iskelet.js, 2026-12-06): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz11-hareket-ivmeli-hiz"] = (s) => {
  // bağımsız: ivmeyi küçük zaman adımlarıyla toplayarak hız (k2: ivme hareketin tersine)
  const dt = 1e-3, n = Math.round(s.t / dt), a = s.kurgu === 2 ? -s.a : s.a;
  let v = s.kurgu === 3 ? 0 : s.v0;
  for (let i = 0; i < n; i++) v += a * dt;
  return v;
};

S["fiz11-hareket-ivmeli-ters"] = (s) => {
  // bağımsız: ters sorular ikili aramayla / adım adım benzetimle çözülür
  const bis = (g, hedef, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
  const k = s.kurgu;
  const yolHiz = (v0, a, v) => { // v'ye ulaşana dek kat edilen yol (ivme işareti a'nın işaretiyle)
    let x = 0, u = v0; const dt = 1e-4; const art = a > 0;
    while (art ? u < v : u > v) { x += (u + a * dt / 2) * dt; u += a * dt; }
    return x;
  };
  if (k === 1) return bis((a) => -yolHiz(s.v0, a, s.v), -s.x, 1e-3, 50);
  if (k === 2) return bis((a) => -yolHiz(s.v0, -a, s.v), -s.x, 1e-3, 50);
  if (k === 3) return bis((a) => -yolHiz(0, a, s.v), -s.x, 1e-3, 50);
  if (k === 4) { // süre: yol x'e (v0'dan v'ye sabit ivmeyle) varınca geçen zaman
    const a = bis((a) => -yolHiz(s.v0, a, s.v), -s.x, 1e-3, 50);
    return (s.v - s.v0) / a;
  }
  // k5: v0'ı bul: v0 ile başlayıp x yol sonra v'ye ulaşıyor mu — v0'a göre ikili arama (yol azalan fonksiyon)
  const son = (v0) => { let u = v0, y = 0; const dt = 1e-3; while (y < s.x) { y += (u + s.a * dt / 2) * dt; u += s.a * dt; } return u; };
  return bis(son, s.v, 0, s.v);
};

S["fiz11-hareket-ivmeli-iki-evre"] = (s) => {
  // bağımsız: evreleri zaman adımlarıyla ilerlet (konum += hız·dt), ivme evreye göre seçilir
  const dt = 1e-3;
  const git = (v0, evreler) => { let x = 0, v = v0; for (const [a, T] of evreler) for (let i = 0, n = Math.round(T / dt); i < n; i++) { x += (v + a * dt / 2) * dt; v += a * dt; } return x; };
  const k = s.kurgu;
  if (k === 1) return git(0, [[s.a, s.t1], [0, s.t2]]);
  if (k === 2) { // frenleme: durana dek adım adım
    let x = 0, v = 0; for (let i = 0, n = Math.round(s.t1 / dt); i < n; i++) { x += (v + s.a1 * dt / 2) * dt; v += s.a1 * dt; }
    while (v > 0) { const dv = Math.min(v, s.a2 * dt); x += (v - dv / 2) * (dv / s.a2); v -= dv; }
    return x;
  }
  if (k === 3) { // v–t eğrisini yamuk kuralıyla integre et
    const T = s.t1 + s.t2 + s.t3, vt = (t) => (t < s.t1 ? s.v * t / s.t1 : t < s.t1 + s.t2 ? s.v : s.v * (T - t) / s.t3);
    let x = 0; for (let t = 0; t < T; t += dt) x += vt(t + dt / 2) * dt; return x;
  }
  if (k === 4) return git(s.v0, [[s.a1, s.t1], [-s.a2, s.t2]]);
  // k5: t2'yi bul: toplam yol x verilmiş, sabit hız evresi süresi ikili aramayla
  const X = git(0, [[s.a, s.t1], [0, s.t2]]);
  let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (git(0, [[s.a, s.t1], [0, m]]) < X) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

S["fiz11-hareket-yukari-atis-yukseklik"] = (s) => {
  // bağımsız: g'yi sabit tutup küçük zaman adımlarıyla yukarı/aşağı hareketi benzet
  const g = s.kurgu === 4 ? 1.6 : 10, dt = 1e-4;
  let v = s.v0, y = 0, t = 0, ymax = 0, tTop = null;
  if (s.kurgu === 3) { for (let i = 0, n = Math.round(s.t / dt); i < n; i++) v -= g * dt; return v; }
  for (;;) {
    y += (v - g * dt / 2) * dt; v -= g * dt; t += dt;
    if (y > ymax) ymax = y;
    if (tTop === null && v <= 0) tTop = t;
    if (y <= 0) break;
  }
  if (s.kurgu === 2) return tTop;
  if (s.kurgu === 5) return t;
  return ymax;
};

S["fiz11-hareket-yukari-atis-ters"] = (s) => {
  // bağımsız: ilk hızı ikili aramayla bul (benzetilen atış verilen koşulu sağlayana dek)
  const dt = 2e-4, k = s.kurgu, g = k === 4 ? 1.6 : 10;
  const atis = (v0) => { // {ymax, tTop, T, uY}: tepe yüksekliği, tepe zamanı, toplam süre
    let v = v0, y = 0, t = 0, ymax = 0, tTop = 0;
    for (;;) { y += (v - g * dt / 2) * dt; v -= g * dt; t += dt; if (y > ymax) { ymax = y; tTop = t; } if (y <= 0) break; }
    return { ymax, tTop, T: t };
  };
  const ara = (f, hedef, hi) => { let lo = 0; for (let i = 0; i < 36; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
  if (k === 1 || k === 4) return ara((v0) => atis(v0).ymax, s.h, 60);
  if (k === 2) return ara((v0) => atis(v0).T, s.T, 60);
  if (k === 3) { // y yüksekliğinde yukarı yönde hız u: tırmanış sırasında v0'dan başlayıp y'ye varınca hız
    const hizY = (v0) => { let v = v0, yy = 0; while (yy < s.y && v > 0) { yy += (v - g * dt / 2) * dt; v -= g * dt; } return yy < s.y ? -1 : v; };
    return ara(hizY, s.u, 200);
  }
  // k5: tepe zamanı t verilmiş → yükseklik: tepe zamanı t olan atışın v0'ı bulunur, ymax okunur
  return atis(ara((v0) => atis(v0).tTop, s.t, 100)).ymax;
};

S["fiz11-hareket-yukari-atis-iki-adim"] = (s) => {
  // bağımsız: kule tepesinden yukarı atış (k1-k3) ve iki cisim (k4-k5) zaman adımlarıyla benzetilir; g = 10
  const g = 10, dt = 2e-4, k = s.kurgu;
  const H = k === 1 || k === 2 ? 5 * s.t * s.t - s.v0 * s.t : 0; // kulenin yüksekliği (k1/k2: gösterilen değer)
  const dus = (h0, v0) => { let y = h0, v = v0, t = 0; while (y > 0) { y += (v - g * dt / 2) * dt; v -= g * dt; t += dt; } return { t, v: -v }; };
  if (k === 1) return dus(H, s.v0).t;
  if (k === 2) return dus(H, s.v0).v;
  if (k === 3) { let lo = 0, hi = 1000; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (dus(m, s.v0).t < s.t) lo = m; else hi = m; } return (lo + hi) / 2; }
  let yA = 0, vA = s.v0, yB = s.H, vB = k === 5 ? -s.u : 0, t = 0;
  while (yA < yB) { yA += (vA - g * dt / 2) * dt; vA -= g * dt; yB += (vB - g * dt / 2) * dt; vB -= g * dt; t += dt; }
  return k === 4 ? t : (yA + yB) / 2;
};

S["fiz11-hareket-serbest-dusme-temel"] = (s) => {
  // bağımsız: serbest düşmeyi zaman adımlarıyla benzet (g = 10; k4'te 1,6)
  const dt = 1e-4, k = s.kurgu, g = k === 4 ? 1.6 : 10;
  if (k === 1 || k === 4) { let v = 0; for (let i = 0, n = Math.round(s.t / dt); i < n; i++) v += g * dt; return v; }
  if (k === 2) { let y = 0, v = 0; for (let i = 0, n = Math.round(s.t / dt); i < n; i++) { y += (v + g * dt / 2) * dt; v += g * dt; } return y; }
  let y = 0, v = 0, t = 0; // yol h'ye ulaşana dek
  while (y < s.h) { y += (v + g * dt / 2) * dt; v += g * dt; t += dt; }
  return k === 3 ? v : t;
};

S["fiz11-elektrostatik-coulomb-temel"] = (s) => {
  // bağımsız: SI birimlerinde, k = 9·10⁹ ile (şablonun 90·q1·q2/r² kısayolunu kullanmaz)
  const k = 9e9, u = 1e-6; // soru metni k = 9·10⁹ N·m²/C² veriyor
  const cl = (a, b, r) => k * a * u * b * u / (r * 0.01) ** 2; // r cm
  const kk = s.kurgu;
  if (kk === 1) return cl(s.q1, s.q2, s.r);
  if (kk === 2) { // F0 verilen çift için q1·q2/r² çarpanı bulunur, uzaklık n katına çıkarılır
    const F0 = s.F0, c = F0 / cl(1, 1, 10); // q1q2 çarpanı, r = 10 cm
    return cl(c, 1, 10 * s.n);
  }
  if (kk === 3) return k * s.q * u / s.r ** 2;
  if (kk === 4) { const F = cl(s.q1, s.q2, s.r); return F * (s.r * 0.01) ** 2 / (k * s.q1 * u) / u; } // F'den q2 (μC)
  return s.q * u * s.E * 1e3 * 1e3; // mN
};

S["fiz11-enerji-is-enerji-temel"] = (s) => {
  // bağımsız: işi küçük yol adımlarıyla toplayarak hesapla (kuvvetin yol integrali), sonra enerjiye çevir
  const k = s.kurgu, n = 20000;
  if (k === 1) { // iş–enerji: W = Σ F dx = ½ m v²  ⇒  v
    let W = 0; for (let i = 0; i < n; i++) W += s.F * (s.x / n);
    return Math.sqrt(2 * W / s.m);
  }
  if (k === 2) { let E = 0; for (let i = 0; i < n; i++) E += s.m * 10 * (s.h / n); return E; } // yüksek h'ye adım adım kaldırma işi
  if (k === 3) { let E = 0; for (let i = 0; i < n; i++) E += s.m * (s.v / n) * ((i + 0.5) * s.v / n) / (s.v / n) * (s.v / n); return E; } // ∫ m·u du
  if (k === 4) { let E = 0; const dx = s.x / 100 / n; for (let i = 0; i < n; i++) E += s.k * ((i + 0.5) * dx) * dx; return E; } // ∫ k·x dx
  let W = 0; for (let i = 0; i < n; i++) W += s.F * Math.cos(Math.PI / 3) * (s.x / n); return W;
};

S["fiz11-kuvvet-newton-temel"] = (s) => {
  // bağımsız: ivmeyi, hız artışı ölçülerek bulunur (F_net kuvveti 1 s uygulanıp Δv ölçülür: a = Δv/Δt)
  const k = s.kurgu, dt = 1e-3, n = 1000;
  const olc = (Fnet, m) => { let v = 0; for (let i = 0; i < n; i++) v += (Fnet / m) * dt; return v / (n * dt); }; // Δv/Δt
  if (k === 1) return olc(s.F, s.m);
  if (k === 2) return olc(s.F - s.f, s.m);
  if (k === 3) { // eğik düzlemde ağırlığın düzleme paralel bileşeni: açı arcsin(h/L) ile
    const m = 3, ang = Math.asin(s.h / s.L); return olc(m * 10 * Math.sin(ang), m);
  }
  if (k === 4) { // baskül tepkisi: asansör çerçevesinde N yaklaşık, ivmeli sistemde kuvvet dengesi N = m·(g + a): ivme a'yı üretmek için net kuvvet m·a
    const net = s.m * s.a; return net + s.m * 10; // taşıma + ağırlık
  }
  return olc(s.F, s.m1 + s.m2);
};

S["fiz11-tork-denge-iki-adim"] = (s) => {
  // bağımsız: iki bilinmeyenli statik sistemi (kuvvet + tork) Cramer ile çözer; çubuk ağırlığı ortada, g = 10
  const g = 10, k = s.kurgu;
  // dikey mesnet kuvvetleri (xa, xb konumlarında, yukarı +): Fa+Fb = ΣW ; Fa·xa + Fb·xb = Σ W·x
  const coz = (xa, xb, yukler) => {
    const W = yukler.reduce((t, y) => t + y[0] * g, 0), T = yukler.reduce((t, y) => t + y[0] * g * y[1], 0);
    const det = xb - xa; // [1 1; xa xb]
    return { Fa: (W * xb - T) / det, Fb: (T - W * xa) / det };
  };
  if (k === 1) return coz(0, s.L, [[s.M, s.L / 2], [s.m, s.d]]).Fa;
  if (k === 2) return coz(0, s.L, [[s.M, s.L / 2], [s.m1, s.d1], [s.m2, s.d2]]).Fa;
  if (k === 3) return coz(0, s.a, [[s.M, s.L / 2], [s.m, s.L]]).Fb; // Fa negatif (aşağı çeker), Fb destek
  if (k === 4) { // çocuğun kütlesini tork sıfırlanana dek bul, sonra destek kuvveti
    let lo = 0, hi = 1e4; const net = (m) => m * g * s.p - s.M * g * (s.L / 2 - s.p);
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (net(mid) < 0) lo = mid; else hi = mid; }
    const m = (lo + hi) / 2; return (s.M + m) * g;
  }
  // k5: eğik ip: O'ya göre tork: T·sin30°·L = Σ W·x
  const T = (s.M * g * s.L / 2 + s.m * g * s.d) / (Math.sin(Math.PI / 6) * s.L);
  return T;
};

S["fiz10-manyetizma-iki-tel-oran"] = (s) => {
  // bağımsız: tel koordinatlarında alan VEKTÖRLERİ toplanır (B = n·B₀·d/r, yön: akım ⊙ için saat yönünün tersi), kapalı form kullanılmaz
  const k = s.kurgu;
  const alan = (tel, px, py, dRef = 1) => { // tel: {x, y, n, isaret (+1 dışarı, −1 içeri)}; d = 1 birim; B₀ = 1
    let bx = 0, by = 0;
    for (const t of tel) { const dx = px - t.x, dy = py - t.y, r2 = dx * dx + dy * dy; const c = t.isaret * t.n * dRef / r2; bx += -dy * c; by += dx * c; }
    return Math.hypot(bx, by);
  };
  if (k === 1) return alan([{ x: -1, y: 0, n: s.n1, isaret: 1 }, { x: 1, y: 0, n: s.n2, isaret: 1 }], 0, 0);
  if (k === 2) return alan([{ x: -1, y: 0, n: s.n1, isaret: 1 }, { x: 1, y: 0, n: s.n2, isaret: -1 }], 0, 0);
  if (k === 3) return alan([{ x: 0, y: 0, n: s.n1, isaret: 1 }, { x: 1, y: 0, n: s.n2, isaret: -1 }], -1, 0);
  if (k === 4) return alan([{ x: -1, y: 0, n: s.n1, isaret: 1 }, { x: 1, y: 0, n: s.n2, isaret: 1 }], 0, 1, Math.SQRT2); // P orta dikmede; problemin d'si = tellerden P'ye uzaklık = √2 birim
  // k5: sıfır noktasını ikili aramayla bul (cm cinsinden tel 1'den x)
  let lo = 0, hi = s.D;
  for (let i = 0; i < 80; i++) {
    const x = (lo + hi) / 2;
    // net alan tel1 yönünde (+) pozitif: tel1 alanı n1/x, tel2 alanı n2/(D−x), zıt yönde
    if (s.n1 / x - s.n2 / (s.D - x) > 0) lo = x; else hi = x;
  }
  return (lo + hi) / 2;
};

module.exports = S;
