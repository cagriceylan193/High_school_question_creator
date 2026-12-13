// Bağımsız çözümler — aile-37 (#63). Kalıp formüllerini kopyalamaz: SI birimlerinde net kuvveti yazar,
// bilinmeyeni ikiye bölme (bisection) ile net kuvvet = 0 yapan değer olarak bulur.
"use strict";
const S = {};
const g = 10;
// f(x) artan/azalan olabilir; [a, b] aralığında kök
const kok = (fn, a, b) => { let fa = fn(a); for (let i = 0; i < 200; i++) { const c = (a + b) / 2, fc = fn(c); if ((fc > 0) === (fa > 0)) { a = c; fa = fc; } else b = c; } return (a + b) / 2; };

// ---- kaldırma ----
S["fiz9-kaldirma-tasiyici-hacim-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // net yukarı kuvvet (N) balon hacmi V (m³) için; hava 1,2 kg/m³
    const net = (V) => 1.2 * V * g - (s.m0 + s.m) / 1000 * g;
    return kok(net, 0, 1) * 1000;                                     // L
  }
  if (k === 2) { const net = (V) => 1.2 * V * g - 0.9 * V * g - s.M * g; return kok(net, 0, 1e5); } // m³
  if (k === 3) { const Va = s.m / 7800; const net = (Vb) => 1000 * (Vb + Va) * g - s.m * g; return kok(net, 0, 10) * 1000; }
  if (k === 4) { const net = (Vs) => 1000 * (s.V / 1000) * g - (s.m + 1000 * Vs) * g; return kok(net, 0, 1) * 1000; }
  const Vk = s.Vk * 1e-6, mk = s.mk / 1000;                           // kurşun
  const net = (Vf) => 1000 * (Vf + Vk) * g - (200 * Vf + mk) * g;      // köpük 200 kg/m³
  return kok(net, 0, 1) * 1e6;                                        // cm³
};

S["fiz9-kaldirma-batik-derinlik-ters-orta"] = (s) => {
  const k = s.kurgu, cm = 0.01;
  // batma derinliği h (m) için yukarı net kuvvet; kök = denge
  if (k === 1) { const A = s.A * 1e-4; return kok((h) => 1000 * g * A * h + s.G2 - s.G, 0, 1) / cm; }
  if (k === 2) { const A = s.A * 1e-4; return kok((h) => 1000 * g * A * h - s.m / 1000 * g, 0, 1) / cm; }
  if (k === 3) { const A = s.A * 1e-4; return kok((h) => 800 * g * A * h - s.m / 1000 * g, 0, 1) / cm; }
  if (k === 4) return kok((h) => 1000 * g * s.A * h - (s.M + s.mb) * g, 0, 1) / cm;
  const A = s.A * 1e-4, artis = (s.M1 - s.M0) / 1000 * g;              // terazideki artış = suya uygulanan tepki
  return kok((h) => 1000 * g * A * h - artis, 0, 1) / cm;
};

S["fiz9-kaldirma-ek-yuk-ters-orta"] = (s) => {
  const k = s.kurgu;
  // üst yüzü sıvı hizasında (tam batık) cisim: bilinmeyeni net kuvvet = 0'dan bul
  if (k === 1) { const V = s.V * 1e-6; const rho = kok((r) => 1000 * V * g - (r * V + s.mek / 1000) * g, 0, 5000); return rho / 1000; } // g/cm³
  if (k === 2) return kok((V) => 1030 * V * g - (900 * V + s.M) * g, 0, 1e3);                                      // m³
  if (k === 3) return kok((A) => 1000 * A * s.H * g - (s.m + s.M) * g, 0, 1e3);                                    // m²
  if (k === 4) return kok((V) => 1030 * V * g - (s.m + s.mek) * g, 0, 10) * 1000;                                  // L
  const Vj = s.V * 1e-6, mb = s.n * s.mb / 1000;
  return kok((mj) => 900 * Vj * g - (mj + mb) * g, 0, 10) * 1000;                                                  // g
};


// ---- enerji ----
S["fiz10-enerji-mekanik-toplam-kolay"] = (s) => {
  const k = s.kurgu;
  // enerji = yerden o yüksekliğe çıkarmak için gereken iş (F·yol) + durgundan o hıza çıkarmak için gereken iş (F·d, F = m·a, d = v²/2a)
  const toplam = (m, h, v) => { const a = 2, d = v * v / (2 * a); return m * g * h + m * a * d; };
  if (k === 1) return toplam(s.m, s.h, s.v);
  if (k === 3) return toplam(s.m, s.h0 + s.dh, s.v);
  return toplam(s.m, s.h, s.v) / 1000;                                 // kJ
};


S["fiz10-enerji-guc-sure-kolay"] = (s) => {
  const k = s.kurgu;
  // her saniye P joule: saniye saniye topla, sonra istenen birime çevir
  const joule = (Pw, saniye) => { let E = 0; for (let i = 0; i < saniye; i++) E += Pw; return E; };
  if (k === 1 || k === 5) return joule(s.P, s.t * 60) / 1000;           // kJ
  if (k === 2) return joule(s.P, s.t * 3600) / 3600;                    // Wh
  if (k === 3) return joule(s.P * 1000, s.t * 3600) / 3.6e6;            // kWh
  return joule(s.P, s.t * 3600) / 3.6e6;                                // kWh
};


S["fiz10-enerji-kinetik-oran-kolay"] = (s) => {
  const k = s.kurgu;
  // önce verilen enerjiden kütleyi bul (m = 2E/v²), sonra yeni durumun enerjisini mutlak olarak hesapla
  const ek = (m, v) => 0.5 * m * v * v;
  if (k === 1) { const kmh = (x) => x / 3.6, m = 2 * s.E1 * 1000 / kmh(s.v1) ** 2; return ek(m, kmh(s.v2)) / 1000; }
  if (k === 2) { const v = Math.sqrt(2 * s.E1 * 1000 / s.m1); return ek(s.M, v) / 1000; }
  if (k === 3) { const m = 2 * s.E1 / (s.v1 * s.v1); return ek(m, s.v2); }
  if (k === 4) return ek(s.m2, s.v2);
  const m = 70, E = ek(m, s.v1) * s.n; return Math.sqrt(2 * E / m);    // kütle keyfi: sonuç ona bağlı değil
};


S["fiz9-basinc-yaz-taban-kuvvet-masa"] = (() => {
  // SI birimleriyle: her kurgu için [taban basıncı Pa, taban kuvveti N, masaya/yere basınç Pa]
  const hesap = (s) => {
    const k = s.kurgu, cm = 0.01, cm2 = 1e-4;
    if (k === 1) { const p = 1000 * g * s.h * cm, Ab = s.A * cm2, G = (1000 * Ab * s.h * cm + s.mk / 1000) * g; return [p, p * Ab, G / Ab]; }
    if (k === 2) { const p = 900 * g * (s.h1 + s.h2) * cm, Ab = s.A1 * cm2, V = Ab * s.h1 * cm + s.A2 * cm2 * s.h2 * cm, G = (900 * V + s.mk / 1000) * g; return [p, p * Ab, G / Ab]; }
    if (k === 3) { const p = 1000 * g * s.h * cm, Ab = s.A * cm2; return [p, p * Ab, (s.ms + s.mk) * g / Ab]; }
    if (k === 4) { const p = 1000 * g * s.hs * cm + 800 * g * s.hy * cm, Ab = s.A * cm2, G = (1000 * Ab * s.hs * cm + 800 * Ab * s.hy * cm + s.mk / 1000) * g; return [p, p * Ab, G / Ab]; }
    const Ab = s.L * cm * s.W * cm, p = 1000 * g * s.h * cm, G = (1000 * Ab * s.h * cm + s.ma) * g; return [p, p * Ab, G / (4 * s.a * cm2)];
  };
  return { parts: { 0: (s) => hesap(s)[0] / 1000, 1: (s) => hesap(s)[1], 2: (s) => hesap(s)[2] / 1000 } };
})();


// ===== YAZAR B BAŞLANGIÇ =====
// Yazar B — vektör (zor), dalga, atış. Bağımsız yol: vektörleri uç uca ekleyen bir "yürüyüş" (çokgen kapanışı) ile bitiş noktasının
// başlangıca uzaklığı; doğrultular 3-4-5 üçgeninden (37°/53°) birim vektör olarak kurulur, şablonun bileşen formülleri kullanılmaz.
const B_yuru = (adimlar) => { let x = 0, y = 0; for (const [m, ux, uy] of adimlar) { const n = Math.hypot(ux, uy); x += m * ux / n; y += m * uy / n; } return { x, y, d: Math.hypot(x, y) }; };
S["fiz11-vektor-egik-bilesen-bileske-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return B_yuru([[s.F1, 4, 3], [s.F2, 4, -3]]).d;
  if (k === 2) return B_yuru([[s.v, 4, 3], [s.u, -1, 0]]).d;
  if (k === 3) return B_yuru([[s.L1, 3, 4], [s.L2, 0, 1]]).d;
  if (k === 4) return B_yuru([[s.F1, 1, 0], [s.F2, -4, 3], [s.F3, 0, -1]]).d;
  return B_yuru([[s.u, 1, 0], [s.v, s.al === 37 ? -4 : -3, s.al === 37 ? 3 : 4]]).d;
};
// eksik vektör: bileşkenin ucu ile bilinen vektörün ucu arasındaki uzaklık (iki nokta arası mesafe)
S["fiz11-vektor-eksik-vektor-zor"] = (s) => {
  const k = s.kurgu, ara = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
  if (k === 1) return ara(B_yuru([[s.R, 4, 3]]), B_yuru([[s.A, 1, 0]]));
  if (k === 2) return ara(B_yuru([[s.R, s.al === 37 ? 4 : 3, s.al === 37 ? 3 : 4]]), B_yuru([[s.A, 1, 0]]));
  if (k === 3) return ara(B_yuru([[s.R, 0, 1]]), B_yuru([[s.A, 3, 4]]));
  if (k === 4) return ara(B_yuru([[s.R, 3, 4]]), B_yuru([[s.A, 1, 0]]));
  return ara(B_yuru([[s.R, 1, 0]]), B_yuru([[s.A, 4, -3]]));
};
// iki hareketli: konumlar küçük zaman adımlarıyla ilerletilir (dt = süre/6000; gecikme adım sınırına düşer), sonra iki konum arası uzaklık; k5 ters: ikiye bölme
const B_iz = (T, hiz, bas, gec) => { const n = 6000, dt = T / n; let x = bas[0], y = bas[1]; for (let i = 0; i < n; i++) { const tt = i * dt; if (tt >= (gec || 0) - 1e-9) { x += hiz[0] * dt; y += hiz[1] * dt; } } return { x, y }; };
S["fiz11-vektor-iki-hareketli-uzaklik-zor"] = (s) => {
  const k = s.kurgu, ara = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
  if (k === 1) return ara(B_iz(s.t, [s.vA, 0], [0, 0]), B_iz(s.t, [0, s.vB], [0, 0]));
  if (k === 2) return ara(B_iz(s.t, [s.vA, 0], [-s.d0, 0]), B_iz(s.t, [0, s.vB], [0, 0]));
  if (k === 3) return ara(B_iz(s.T, [s.vA, 0], [0, 0]), B_iz(s.T, [0, -s.vB], [0, 0], s.dt));
  if (k === 4) { const c = Math.cos((120 * Math.PI) / 180), sn = Math.sin((120 * Math.PI) / 180); return ara(B_iz(s.t, [s.a, 0], [0, 0]), B_iz(s.t, [s.b * c, s.b * sn], [0, 0])); }
  let lo = 0, hi = 100; // dron sürati
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (ara(B_iz(s.t, [s.vR, 0], [0, 0]), B_iz(s.t, [0, m], [0, 0])) > s.D) hi = m; else lo = m; }
  return (lo + hi) / 2;
};

// ---- dalga: iki dalganın varış farkı. Varış anları ayrı ayrı yazılır; uzaklık, fark = Δt olacak şekilde ikiye bölmeyle bulunur.
const B_kok = (fn, a, b) => { let fa = fn(a); for (let i = 0; i < 300; i++) { const c = (a + b) / 2, fc = fn(c); if ((fc > 0) === (fa > 0)) { a = c; fa = fc; } else b = c; } return (a + b) / 2; };
const B_varisD = (s) => B_kok((d) => d / s.v2 - d / s.v1 - s.dt, 0, 1e7);
S["yazili-dalga-iki-dalga-varis-farki"] = {
  parts: {
    0: (s) => B_varisD(s),
    1: (s) => B_varisD(s) / s.v2,
    2: (s) => s.v2 / s.f,
  },
};

// ---- atış: eğik atış, iniş seviyesi farklı. Hareket küçük adımlarla (dt = 1e-5 s, tam düşey hız formülüyle) izlenir.
const B_atis = (s) => {
  const dt = 1e-5; let t = 0, x = 0, y = s.h0, tTepe = NaN, ymax = s.h0;
  for (let i = 0; i < 5e6; i++) {
    const vy0 = s.vy - s.g * t, vy1 = s.vy - s.g * (t + dt);
    const yn = y + (vy0 + vy1) / 2 * dt;               // sabit ivmede adım içi ortalama hız
    if (isNaN(tTepe) && vy0 > 0 && vy1 <= 0) tTepe = t + vy0 / s.g;
    if (yn > ymax) ymax = yn;
    if (vy1 < 0 && yn <= 0) { const u = y / (y - yn); t += u * dt; x += s.vx * u * dt; break; }
    y = yn; x += s.vx * dt; t += dt;
  }
  return { tTepe, H: ymax - s.h0, T: t, x };
};
S["yazili-atis-egik-yukseklik-farki"] = {
  parts: {
    0: (s) => B_atis(s).tTepe,
    1: (s) => B_atis(s).H,
    2: (s) => B_atis(s).T,
    3: (s) => B_atis(s).x,
  },
};
// ===== YAZAR B BİTİŞ =====

module.exports = S;
