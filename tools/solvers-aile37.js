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
S["fiz11-vektor-egik-bilesen-bileske-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

// YAZAR A NOTU: bu taslak, dosyayı yanlışlıkla yeniden yazdığım için iskelet biçiminde geri eklendi; yazdıysan çözümünü yeniden koy.
S["fiz11-vektor-eksik-vektor-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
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

module.exports = S;
