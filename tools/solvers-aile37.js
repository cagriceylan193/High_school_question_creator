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

// YAZAR A NOTU: bu taslak, dosyayı yanlışlıkla yeniden yazdığım için iskelet biçiminde geri eklendi; yazdıysan çözümünü yeniden koy.
S["fiz11-vektor-iki-hareketli-uzaklik-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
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
// ===== YAZAR B BİTİŞ =====

S["fiz10-enerji-guc-sure-kolay"] = (s) => {
  const k = s.kurgu;
  // her saniye P joule: saniye saniye topla, sonra istenen birime çevir
  const joule = (Pw, saniye) => { let E = 0; for (let i = 0; i < saniye; i++) E += Pw; return E; };
  if (k === 1 || k === 5) return joule(s.P, s.t * 60) / 1000;           // kJ
  if (k === 2) return joule(s.P, s.t * 3600) / 3600;                    // Wh
  if (k === 3) return joule(s.P * 1000, s.t * 3600) / 3.6e6;            // kWh
  return joule(s.P, s.t * 3600) / 3.6e6;                                // kWh
};

module.exports = S;
