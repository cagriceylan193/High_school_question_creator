// questions/fizik-aile7.js için bağımsız çözümler: şablonun formüllerini kullanmaz; durumu benzetir / başka yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// yardımcı: sabit ivmeli düşmeyi (g = 10) zaman üzerinden ikili aramayla çöz; d metre alçalınca hız
const dusHiz = (d, v0) => { let lo = 0, hi = 100; for (let i = 0; i < 200; i++) { const t = (lo + hi) / 2; if (v0 * t + 5 * t * t < d) lo = t; else hi = t; } return v0 + 10 * ((lo + hi) / 2); };

S["fiz11-enerji-kaykay-hiz"] = (s) => {
  // bağımsız: enerji formülü yerine kinematik — d kadar alçalma süresini bul, v = v0 + g·t
  const k = s.kurgu;
  if (k === 1) return dusHiz(s.h, 0);
  if (k === 4) return dusHiz(s.L - s.L * Math.cos(Math.PI / 3), 0); // salıncak: bırakma ile en alt nokta arasındaki düşey alçalma
  if (k === 2) return dusHiz(s.R, 0);
  if (k === 3) return dusHiz(s.hA - s.hB, 0);
  return dusHiz(s.h, s.v0);
};

// pürüzlü yatay bölge (ivme −μg): d yol sonunda kalan hız (kinematikle; durursa 0)
const purusSon = (v, mu, d) => { const a = mu * 10, ts = v / a; if (v * ts - 0.5 * a * ts * ts <= d) return 0; let lo = 0, hi = ts; for (let i = 0; i < 200; i++) { const t = (lo + hi) / 2; if (v * t - 0.5 * a * t * t < d) lo = t; else hi = t; } return v - a * ((lo + hi) / 2); };
const purusDur = (v, mu) => { const a = mu * 10, t = v / a; return v * t - 0.5 * a * t * t; };
const yukselme = (v) => { const t = v / 10; return v * t - 5 * t * t; };

S["fiz11-enerji-kaykay-purus-iki-evre"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return purusSon(dusHiz(s.h, 0), s.mu, s.d);
  if (k === 2) return purusDur(dusHiz(s.R, 0), s.mu);
  if (k === 3) return yukselme(purusSon(dusHiz(s.hA, 0), s.mu, s.d));
  if (k === 4) { // μ'yü ikili aramayla bul: dipten hız v, μ ile x kadar yolda durma
    const v = dusHiz(s.h, 0); let lo = 1e-4, hi = 5;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (purusDur(v, m) > s.x) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  return purusSon(dusHiz(s.h, s.v0), s.mu, s.d);
};

S["fiz11-enerji-kaykay-yazili"] = (() => {
  // k3'te yükseklik verilmez: yamaç boyu L ve 30° → h = L·sin 30° (üçgen geometrisi; formül dışı hesap)
  const H = (s) => (s.kurgu === 3 ? s.L * Math.sin(Math.PI / 6) : s.h);
  return {
    parts: {
      0: (s) => dusHiz(H(s), 0),                                   // kinematikle iniş sürati
      1: (s) => 0.5 * s.m * dusHiz(H(s), 0) ** 2,                  // ½mv²
      2: (s) => { const N = s.m * 10; return (s.mu * N) * s.d; },  // μN·d
      3: (s) => purusSon(dusHiz(H(s), 0), s.mu, s.d),              // zaman adımsız kinematik
    },
  };
})();

// yay-kütle sistemi: serbest bırakılana dek hız Verlet ile (yay sabiti k, ilk sıkışma x0, kütle m)
const yayHiz = (k, x0, m) => { const dt = 1e-6; let x = x0, v = 0, a = -k * x / m; while (x > 0) { x += v * dt + 0.5 * a * dt * dt; const an = -k * x / m; v += 0.5 * (a + an) * dt; a = an; } return Math.abs(v); };

S["fiz11-enerji-yay-hiz"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yayHiz(s.k, s.x / 100, s.m);
  if (k === 2) return yayHiz(s.k, s.x / 100, s.mg / 1000);
  if (k === 3) return yayHiz(s.kc * 100, s.x / 100, s.m);
  if (k === 4) { const k0 = 1000, x0 = Math.sqrt(2 * s.E / k0); return yayHiz(k0, x0, s.m); } // yay sabiti seçimi sonucu değiştirmez
  return yayHiz(s.F / (s.x / 100), s.x / 100, s.m);
};

// pürüzlü yol + yay modelleri; hepsi zaman adımlı benzetim (enerji formülü yok)
const kaymaYol = (v0, mu, d) => purusSon(v0, mu, d);             // purusSon: kinematik (S2)
S["fiz11-enerji-yay-purus-rampa"] = (s) => {
  const k = s.kurgu;
  const yayCikis = (kk, x0, m) => yayHiz(kk, x0, m);
  if (k === 3) { const v = yayCikis(s.k, s.x / 100, s.m); return purusDur(v, s.mu); }
  if (k === 4) { // x'i ikili aramayla bul: yay hızı → pürüzlü yol → serbest yükselme = h
    let lo = 0.01, hi = 1;
    for (let i = 0; i < 60; i++) { const x = (lo + hi) / 2; const v = kaymaYol(yayCikis(s.k, x, s.m), s.mu, s.d); if (yukselme(v) < s.h) lo = x; else hi = x; }
    return 100 * (lo + hi) / 2;
  }
  const v = kaymaYol(yayCikis(s.k, s.x / 100, s.m), s.mu, s.d);
  if (k === 2) return v;
  if (k === 5) return purusDur(v, s.mu);   // sürtünmesiz rampa hızı korur: geri dönüşte pürüzlü yolda v²/(2μg)
  return yukselme(v);
};

S["fiz11-enerji-egik-yukselme-is"] = (s) => {
  // bağımsız: eğik düzlem üçgeninin kenar oranlarından (30-60-90: 1/√3/2, 37-53-90: 3/4/5) yükseklik; sonra m·g·h
  const k = s.kurgu;
  if (k === 3) return s.m * 10 * s.L * Math.sin(Math.atan2(3, 4));          // yalnız rampa yolu yükselir; 37° = 3-4-5 üçgeni
  if (k === 2) { const m = s.F / (10 * 3 / 5); return m * 10 * (s.L * 3 / 5); } // sabit hız: F = m·g·(3/5) ile kütle bulunur; yükselme 3L/5
  if (k === 5) return s.m * 10 * (s.L1 * Math.sin(Math.PI / 6) + s.L2 * Math.sin(Math.atan2(3, 4))) / 1000; // iki rampanın yükselmeleri toplanır
  const h = s.L / 2;                                                         // 30°: hipotenüs 2, karşı 1
  return s.m * 10 * h;
};

// ipte atma: zaman adımlı konum benzetimi; uçta yansıma (ip uzunluğu L, ucun konumu L)
const atmaSim = (x0, v, L, durma) => { // durma(x, t) true olunca zamanı döndürür
  const dt = 1e-4; let x = x0, dir = 1, t = 0;
  for (let i = 0; i < 4e6; i++) { x += dir * v * dt; t += dt; if (x >= L) { x = 2 * L - x; dir = -1; } if (durma(x, t, dir)) return { x, t }; if (x < 0) { x = -x; dir = 1; } }
  return { x, t };
};
S["fiz12-dalga-atma-gidis-donus"] = (s) => {
  const k = s.kurgu;
  if (k === 3) { // t anında atmanın uca uzaklığı (ucu x = L alıp x0 = L − d; t'ye kadar yürüt)
    const L = s.L; const r = atmaSim(L - s.d, s.v, L, (x, t) => t >= s.t - 1e-9); return L - r.x;
  }
  if (k === 4) { const r = atmaSim(0, s.v, s.L, (x, t, dir) => dir === -1 && x <= 0); return r.t; }
  if (k === 5) { const v = s.vc / 100; const r = atmaSim(0, v, s.L, (x, t, dir) => dir === -1 && x <= 0); return r.t; }
  const L = k === 2 ? 20 : s.L; // k1, k2: yansıyıp başlangıç konumuna dönüş
  const x0 = L - s.d; const r = atmaSim(x0, s.v, L, (x, t, dir) => dir === -1 && x <= x0 + 1e-9);
  return r.t;
};

// ip dalgası: v, momentum akısı argümanından (T = μ·v²) ikili aramayla bulunur; sonra yol/zaman
const ipHiz = (T, mu) => { let lo = 0, hi = 1e5; for (let i = 0; i < 200; i++) { const v = (lo + hi) / 2; if (mu * v * v < T) lo = v; else hi = v; } return (lo + hi) / 2; };
S["fiz12-dalga-atma-gerilme-hiz-sure"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.L / ipHiz(s.M * 10, s.mu);
  if (k === 2) return 1000 * (s.L + s.L) / ipHiz(s.T, s.mug / 1000);
  const bis = (g, lo, hi) => { const sl = Math.sign(g(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === sl) lo = m; else hi = m; } return (lo + hi) / 2; };
  if (k === 3) return bis((mu) => s.t * ipHiz(s.T, mu) - s.L, 1e-4, 10);   // sürat t·v(μ) = L olacak μ'yü ara (v μ arttıkça azalır → işaret)
  if (k === 4) { // bileşik ip: atma konum adımlarıyla ilerler, bulunduğu parçanın yerel yoğunluğuna göre hız (aynı T)
    const dt = 1e-5, Lt = s.L1 + s.L2; let x = 0, tt = 0;
    while (x < Lt) { x += ipHiz(s.T, x < s.L1 ? s.mu1 : s.mu2) * dt; tt += dt; }
    return tt;
  }
  // k5: eğik düzlemde 37° (3-4-5 üçgeni) blok dengede → T = M·g·(3/5); t = L/v
  return s.L / ipHiz(s.M * 10 * 3 / 5, s.mu);
};

S["fiz12-dalga-atma-yazili"] = {
  parts: {
    0: (s) => ipHiz(s.T, s.mu),
    1: (s) => atmaSim(0, ipHiz(s.T, s.mu), s.L, (x, t, dir) => dir === -1 && x <= 0).t,
    2: (s) => atmaSim(0, ipHiz(s.T, s.mu), s.L, (x, t, dir) => dir === -1 && x <= s.L / 2).t,
  },
};

S["fiz12-dalga-legen-hiz-dalgaboyu"] = (s) => {
  // bağımsız: dalga cepheleri aynı sıklıkla sınırdan geçer; periyot ilk bölgede cephelerin gelişinden bulunur
  const k = s.kurgu;
  const periyot = (l, v) => l / v;          // bir cephenin bir dalga boyu yol alma süresi
  if (k === 1) return s.l2 / periyot(s.l1, s.v1);
  if (k === 2) return s.l2 / (1 / s.f);
  if (k === 3) return s.v2 * periyot(s.l1, s.v1);
  if (k === 4) return 1 / periyot(s.l2, s.v2);
  return periyot(s.l1, s.v1);
};

S["fiz12-dalga-legen-kirilma-hiz"] = (s) => {
  // bağımsız: Huygens — sınır boyunca cephe izi hızı u = v₁/sin θ₁ = v₂/sin θ₂ (sinüsler dik üçgen kenar oranlarından: 30° 1/2, 37° 3/5, 53° 4/5)
  const sn = (th) => (th === 30 ? 1 / 2 : th === 37 ? 3 / 5 : 4 / 5);
  const k = s.kurgu;
  if (k === 1) { const u = (s.f * s.l1) / sn(s.th1); return u * sn(s.th2); }
  if (k === 2) { const u = s.v1 / sn(s.th1); return (u * sn(s.th2)) / s.f; }
  if (k === 3) { const u = (s.f * s.l1) / sn(s.th1); return (s.f * s.l2) / u; }   // sin θ₂ = v₂ / u
  if (k === 4) { const u = s.v2 / sn(s.th2); return (u * sn(s.th1)) / s.l1; }     // v₁ = u sin θ₁, f = v₁/λ₁
  const r = sn(s.th2) / sn(s.th1);                                                 // v₂/v₁; v = √(g h) → h ∝ v²
  const g = 9810; const v1 = Math.sqrt(g * s.h1), v2 = v1 * r; return (v2 * v2) / g; // h mm, g mm/s²
};

S["fiz12-dalga-legen-yazili"] = {
  parts: (() => {
    const sn = (th) => (th === 30 ? 1 / 2 : th === 37 ? 3 / 5 : 4 / 5);   // dik üçgen kenar oranları
    const u = (s) => (s.f * s.l1) / sn(s.th1);                             // sınır boyunca cephe izi hızı (Huygens)
    return {
      0: (s) => s.l1 / (1 / s.f),
      1: (s) => u(s) * sn(s.th2),
      2: (s) => (u(s) * sn(s.th2)) / s.f,
    };
  })(),
};


module.exports = S;
