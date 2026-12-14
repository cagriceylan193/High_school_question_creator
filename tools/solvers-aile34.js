// questions/fizik-momentum-aile34.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz12-momentum-itme-kolay"] = (s) => {
  // SI birimlerinde momentum vektörü (+x: son hareket yönü); ortalama kuvvet = |p_son − p_ilk| / Δt
  const dp = (m, vi, vs) => Math.abs(m * vs - m * vi);
  switch (s.kurgu) {
    case 1: return dp(0.06, -s.v1, s.v2) / (s.dt * 1e-3);   // duvar: geri sekme
    case 2: return dp(0.45, s.v, 0) / s.dt;                  // kaleci: top durur
    case 3: return dp(s.M, s.v, 0) / s.dt;                   // sürücü durur
    case 4: return dp(0.15, -s.v1, s.v2);                    // itme (N·s)
    case 5: { // sabit kuvvet altında küçük adımlarla hız biriktir
      let v = 0; const n = 1000, h = s.dt / n; for (let i = 0; i < n; i++) v += (s.F / s.M) * h; return v;
    }
    default: return NaN;
  }
};

S["fiz12-momentum-eylemsizlik-momenti-kolay"] = (s) => {
  // noktasal kütleler: koordinatlardan eksene uzaklığın karesi toplanır (eksen z doğrultusunda, (0,0)'dan geçer)
  const I = (P) => P.reduce((t, [m, x, y]) => t + m * (x * x + y * y), 0);
  switch (s.kurgu) {
    case 1: return I([[s.m1, -s.L / 2, 0], [s.m2, s.L / 2, 0]]);
    case 2: return I([[s.m2, s.L / 2, 0], [s.m1, s.L, 0]]);
    case 3: return s.Ip + I([[s.m1, s.r1, 0], [s.m2, 0, s.r2]]);
    case 4: { const h = s.a / 2; return I([[s.m, h, h], [s.m, -h, h], [s.m, -h, -h], [s.m, h, -h]]); }
    case 5: return I([[s.m, 0, 0], [s.m, 0, 0], [s.m, s.b, 0], [s.m, s.b, 0]]); // eksen sol kenar; yükseklik a eksene paralel
    default: return NaN;
  }
};

S["fiz12-momentum-acisal-korunum-kolay"] = (s) => {
  // L = I·ω korunur; ω'dan istenen niceliğe geçilir
  const w2 = (I1, w1, I2) => (I1 * w1) / I2;
  switch (s.kurgu) {
    case 1: return w2(s.I1, 2 * Math.PI * s.f1, s.I2) / (2 * Math.PI);
    case 2: return w2(s.Is + s.m * s.r1 ** 2 * 2, s.w1, s.Is + s.m * s.r2 ** 2 * 2);
    case 3: return w2(s.Ip + s.m * s.R ** 2, s.w1, s.Ip);
    case 4: return (2 * Math.PI) / w2(s.I1, (2 * Math.PI) / s.T1, s.I2);
    case 5: { const R1 = 7e8, R2 = s.R2 * 1e3, M = 2e30, k = 0.1; return (2 * Math.PI) / w2(k * M * R1 * R1, (2 * Math.PI) / (s.T1 * 86400), k * M * R2 * R2); }
    default: return NaN;
  }
};

// ---- çembersel (π = 3, g = 10; soru metinleriyle aynı yaklaşık değerler) ----
const PI = 3, G = 10;
// kayış/zincir/değme: değme noktasında çizgisel sürat aynı → önce çevre sürati v = 2π·r·f bulunur, sonra öteki kasnakta f = v / (2π·r)
const aktar = (r1, f1, r2) => (2 * PI * r1 * f1) / (2 * PI * r2);
// küçük zaman adımlarıyla açısal hızlanma: ω ≥ ωs olana kadar geçen süre ve dönülen açı
const hizlan = (alpha, ws) => {
  // tam zamanı kapalı biçimde değil, ikiye bölmeyle (bisection) bul: ω(t) = α·t
  let a = 0, b = 1; while (alpha * b < ws) b *= 2;
  for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (alpha * m < ws) a = m; else b = m; }
  return { t: b, aci: 0.5 * alpha * b * b };
};
// dönen yüzeyde cisim kayar mı? gereken merkezcil kuvvet ile en büyük statik sürtünmeyi karşılaştır
const kayar = (w, r, mu) => w * w * r > mu * G + 1e-12;
// en büyük kaymama açısal hızı: ω'yu ikiye bölme ile ara
const wSinir = (r, mu) => { let a = 0, b = 1000; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (kayar(m, r, mu)) b = m; else a = m; } return a; };
// düşey çember tepesinde tepki kuvveti sıfır olacak en küçük sürat: N(v) = m v²/r − m g = 0 → ikiye bölme
const vTepe = (r) => { let a = 0, b = 1000; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (m * m / r - G < 0) a = m; else b = m; } return b; };

S["fiz12-cembersel-kasnak-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return aktar(s.r1, s.n1, s.r2);
    case 2: { // çevre süratinden pompa kasnağının yarıçapı: v = π·d·n
      const v = PI * s.d1 * s.n1; return v / (PI * s.n2);
    }
    case 3: { // dişliler: birim zamanda geçen diş sayısı eşit
      const dis = s.z1 * (1 / s.T1); return dis / s.z2;
    }
    case 4: { const nL = aktar(s.rK, s.nK, s.rL); return aktar(s.rL, nL, s.rM); }
    case 5: { const n2 = aktar(s.r1, s.n1, s.r2); return n2; /* el çarkı aynı milde: aynı frekans */ }
    default: return NaN;
  }
};

S["fiz12-cembersel-dusey-tepe-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return vTepe(s.r);
    case 2: { // en büyük R: v²/R ≥ g koşulunu sağlayan R'yi ara
      let a = 0, b = 1e4; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (s.v * s.v / m >= G) a = m; else b = m; } return a;
    }
    case 3: return vTepe(s.R) * 3600 / 1000;
    case 4: { const v = vTepe(s.r), T = (2 * PI * s.r) / v; return 60 / T; }
    case 5: return vTepe(s.r);
    default: return NaN;
  }
};

S["fiz12-cembersel-platform-kayma-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: { const w = wSinir(s.r / 100, s.mu); return (w / (2 * PI)) * 60; }
    case 2: { // en küçük μ: kayar(ω, r, μ) yanlış olan en küçük μ
      let a = 0, b = 10; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (kayar(s.omega, s.r, m)) a = m; else b = m; } return b;
    }
    case 3: { const w = wSinir(s.r, s.mu); return (2 * PI) / w; }
    case 4: { // en uzak r
      let a = 0, b = 100; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (kayar(s.omega, m, s.mu)) b = m; else a = m; } return a;
    }
    case 5: return wSinir(s.r, s.mu);
    default: return NaN;
  }
};

S["fiz12-cembersel-kasnak-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { // pedal → arka dişli (tur/s) → teker çevresi kadar yol her turda
      const f2 = aktar(s.r1, s.n / 60, s.r2); return f2 * (2 * PI * s.R);
    }
    case 2: { const f2 = aktar(s.rm / 100, s.nm / 60, s.rv / 100); return 2 * PI * (s.rd / 100) * f2; }
    case 3: { const f2 = (s.z1 * s.n1 / 60) / s.z2; return 2 * PI * (s.r / 100) * f2; }
    case 4: { // kâğıt silindirin çevre süratiyle ilerler; 30 cm yolu alma süresi
      const f2 = (s.z1 * s.n1 / 60) / s.z2, v = 2 * PI * (s.R / 100) * f2;
      return 0.3 / v;
    }
    case 5: { const fA = aktar(s.rm, s.nm / 60, s.rA), w = 2 * PI * fA, r = s.rB / 100; const v = w * r; return v * v / r; }
    default: return NaN;
  }
};

S["fiz12-cembersel-dusey-tepe-zor"] = (s) => {
  // enerjiden tepe sürati (J cinsinden toplam enerji), sonra tepedeki Newton denklemi
  const tepeN = (m, v2, r) => m * v2 / r - m * G;             // tepe: N + mg = m v²/r (iç yüzey)
  switch (s.kurgu) {
    case 1: { const E = s.m * G * s.h, v2 = 2 * (E - s.m * G * 2 * s.R) / s.m; return tepeN(s.m, v2, s.R); }
    case 2: { const E = 0.5 * s.m * s.v0 * s.v0, v2 = 2 * (E - s.m * G * 2 * s.R) / s.m; return tepeN(s.m, v2, s.R); }
    case 3: { const m = 0.02, E = 0.5 * s.k * (s.x / 100) ** 2, v2 = 2 * (E - m * G * 2 * s.R) / m; return tepeN(m, v2, s.R); }
    case 4: { // dışbükey tümsek: mg − N = m v²/R
      const v2 = 2 * G * (s.h1 - s.h2); return s.m * G - s.m * v2 / s.R;
    }
    case 5: { // h'yi ikiye bölmeyle ara: tepede N ≥ 0 olan en küçük h
      const R = s.R / 100; let a = 0, b = 100;
      for (let i = 0; i < 100; i++) { const h = (a + b) / 2, v2 = 2 * G * (h - 2 * R); if (v2 > 0 && v2 / R - G >= 0) b = h; else a = h; }
      return b * 100;
    }
    default: return NaN;
  }
};

S["fiz12-cembersel-platform-kayma-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return hizlan(s.alpha, wSinir(s.r, s.mu)).t;
    case 2: { // tabla yavaşça hızlanır; ilk kayan bloğun sınırında devir/dk
      const w = Math.min(wSinir(s.r1, s.mu1), wSinir(s.r2, s.mu2)); return w * 60 / (2 * PI);
    }
    case 3: { const w1 = 2 * PI * s.n1 / 60, mu = w1 * w1 * (s.r1 / 100) / G, w2 = wSinir(s.r2 / 100, mu); return w2 * 60 / (2 * PI); }
    case 4: { // kaymıyorsa statik sürtünme = gereken merkezcil kuvvet
      const w = 2 * PI * s.n / 60; if (kayar(w, s.r, s.mu)) return NaN; return s.m * w * w * s.r;
    }
    case 5: return hizlan(s.alpha, wSinir(s.r, s.mu)).aci / (2 * PI);
    default: return NaN;
  }
};

S["fiz12-dalga-kirinim-agi-zor"] = (s) => {
  // SI birimlerinde; açılar asin ile bulunur, aydınlık koşulu komşu yarıklardan gelen yol farkı d·sinθ = n·λ
  switch (s.kurgu) {
    case 1: { // ayar: bilinen çizgiden ağ aralığı; sonra aynı ağda bilinmeyen çizgi
      const th0 = Math.asin(s.s0), d = (s.lam0 * 1e-9) / Math.sin(th0);
      const th = Math.asin(s.s1); return ((d * Math.sin(th)) / s.n) * 1e9;
    }
    case 2: { // n₁. mertebede λ₁'in doğrultusu; aynı doğrultuda n₂. mertebeye düşen dalga boyu
      const d = 1e-3 / s.N, th = Math.asin((s.n1 * s.l1 * 1e-9) / d); return ((d * Math.sin(th)) / s.n2) * 1e9;
    }
    case 3: { // su dalgası: hız derinliğe bağlı (sabit); yeni frekansta yeni dalga boyu
      const d = s.d / 100, lam1 = d * s.s1, hiz = lam1 * s.f1, lam2 = hiz / s.f2; return Math.sin(Math.asin(lam2 / d));
    }
    case 4: { // duvarda leke: θ = asin(λ/d), konum L·tanθ (iki yan)
      const d = 1e-3 / s.N, th = Math.asin((s.lam * 1e-9) / d); return 2 * s.L * Math.tan(th) * 100;
    }
    case 5: { // yarım silindir perde: her doğrultu görülür; n·λ < d olan mertebeler sayılır (iki yan + merkez)
      const d = 1e-3 / s.N, say = (lam) => { let n = 0; while ((n + 1) * lam < d) n++; return 2 * n + 1; };
      return say(s.l2 * 1e-9) - say(s.l1 * 1e-9);
    }
    default: return NaN;
  }
};

S["fiz12-dalga-cift-kaynak-cizgi-zor"] = (s) => {
  // İki aynı frekanslı kaynak: P'deki bileşke genlik ∝ |cos(π·Δx/λ + φ/2)| (φ: kaynaklar arası faz farkı).
  const genlik = (dx, lam, zit) => Math.abs(Math.cos((Math.PI * dx) / lam + (zit ? Math.PI / 2 : 0)));
  switch (s.kurgu) {
    case 1: { // uzak cetvel: Δx ≈ d·y/L; birinci düğümde Δx = λ/2 (genlik 0) → λ = 2·d·y₁/L, y₁ = x/2
      const y1 = s.x / 2, lam = (2 * s.d * y1) / s.L; return lam * s.f;
    }
    case 2: { // S₂ kayarken Δx = s; aynı fazlı bileşke cos(π·s/λ) işaret değiştirdikçe genlik sıfırdan geçer (en zayıf)
      const lam = (340 / (s.f * 1000)) * 1000, c = (x) => Math.cos((Math.PI * x) / lam), adim = lam / 200; // mm
      let say = 0;
      for (let x = adim; x < 20 * lam; x += adim) {
        if (Math.sign(c(x)) === Math.sign(c(x - adim))) continue;
        if (++say < s.n) continue;
        let lo = x - adim, hi = x;
        for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.sign(c(m)) === Math.sign(c(lo))) lo = m; else hi = m; }
        return (lo + hi) / 2;
      }
      return NaN;
    }
    case 3: { // zıt faz; frekans f'den yukarı taranır, genliğin ilk tepe yaptığı (=1) frekans
      const dx = s.b - s.a; let k = 1; while (((k - 0.5) * 340) / dx <= s.f + 1e-9) k++;
      const f = ((k - 0.5) * 340) / dx; return genlik(dx, 340 / f, true) > 0.999999 ? f : NaN;
    }
    case 4: { // dik üçgen; zıt faz, P orta dikmeden sonraki n. en güçlü çizgide
      const ps2 = Math.hypot(s.d, s.y), dx = ps2 - s.y, lam = dx / (s.n - 0.5);
      if (genlik(dx, lam, true) < 0.999999) return NaN; return 3e8 / lam / 1e6;
    }
    case 5: { // uzantıda Δx = d; frekans taranır, genliğin k. kez sıfır olduğu frekans
      let say = 0;
      for (let j = 1; j < 20; j++) { const f = ((j - 0.5) * s.v) / s.d; if (genlik(s.d, s.v / f, false) < 1e-9) { say++; if (say === s.k) return f; } }
      return NaN;
    }
    default: return NaN;
  }
};

S["fiz12-dalga-tek-yarik-aci-zor"] = (s) => {
  // Tek yarık: n. karanlık doğrultusu a·sinθ = n·λ (yarığın iki yarısından gelen dalgalar birbirini söndürür)
  switch (s.kurgu) {
    case 1: { // ilk durumdan P'nin doğrultusu; yeni dalga boyunda n₂. karanlık P'ye düşecek genişlik (ikiye bölme)
      const sin = (s.lam1 * 1e-9) / (s.a1 * 1e-6); let lo = 1e-7, hi = 1e-3;
      for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((s.n2 * s.lam2 * 1e-9) / m > sin) lo = m; else hi = m; }
      return ((lo + hi) / 2) * 1e6;
    }
    case 2: { // iki rengin karanlık doğrultularını sırayla üret, ilk ortak sinθ
      const a = s.a * 1000, A = [], B = [];
      for (let n = 1; n * s.l1 < a; n++) A.push((n * s.l1) / a);
      for (let n = 1; n * s.l2 < a; n++) B.push((n * s.l2) / a);
      for (const x of A) if (B.some((y) => Math.abs(x - y) < 1e-12)) return x;
      return NaN;
    }
    case 3: { // hız sabit; karanlık ancak λ < a iken var → sınırda λ = a
      const hiz = s.a * s.s * s.f; return hiz / s.a;
    }
    case 4: { // alıcı geometrisi → θ; birinci karanlık → λ; f = c/λ
      const th = Math.atan2(s.y, s.L), lam = (s.a / 100) * Math.sin(th); return 3e8 / lam / 1e9;
    }
    case 5: { // bir yanda n·λ < a olan karanlık doğrultuları sayılır
      const say = (f) => { const lam = 340 / f; let n = 0; while ((n + 1) * lam < s.a) n++; return n; };
      return say(s.f2) - say(s.f1);
    }
    default: return NaN;
  }
};

module.exports = S;
