// questions/fizik-bhh-aile42-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz12-bhh-salinim-sayma-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-bhh-genlik-yol-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-modern-esik-dalgaboyu-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-modern-foton-enerji-renk-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-toplam-vektor-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-yuk-dusme-vagon-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

// ---- D42_ ortak (yalnız fiz12-dalga aile42-12 kalıpları) ----
// ikiye bölme ile kök: g, [a, b] aralığında işaret değiştirir
const D42_KOK = (g, a, b) => { let ga = g(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, gm = g(m); if ((gm > 0) === (ga > 0)) { a = m; ga = gm; } else b = m; } return (a + b) / 2; };
const D42_C = 3e8, D42_SES = 340;

// ---- fiz12-dalga-renk-filtre-kolay ----
// Renkler ad → ana renk kümesi tablosuyla; filtre/cisim kümelerin kesişimi, iki ışığın üst üste gelmesi birleşim.
// Göze ulaşan tek ana rengin dalga boyu kurgunun verdiği tablodan okunur.
const D42_RENK = { 1: ["K"], 2: ["Y"], 3: ["K", "Y"], 4: ["M"], 5: ["K", "M"], 6: ["Y", "M"], 7: ["K", "Y", "M"] };
const D42_kes = (...cs) => cs.map((c) => D42_RENK[c]).reduce((a, b) => a.filter((x) => b.includes(x)));
const D42_bir = (...cs) => [...new Set(cs.flatMap((c) => D42_RENK[c]))];
S["fiz12-dalga-renk-filtre-kolay"] = (s) => {
  const k = s.kurgu, tab = { K: s.lR, Y: s.lG, M: s.lB };
  let son;
  if (k === 1) { const gelen = D42_bir(s.F1, s.F2); son = gelen.filter((x) => D42_RENK[s.O].includes(x)); }
  else if (k === 2) son = D42_kes(s.F1, s.F2);
  else if (k === 3) son = D42_kes(s.L, s.O1);
  else if (k === 4) son = D42_kes(s.L, s.O, s.G);
  else son = D42_kes(s.G, s.O, s.G); // camdan iki kez geçer
  return son.length === 1 ? tab[son[0]] : NaN;
};

// ---- fiz12-dalga-kirinim-belirginlik-kolay ----
// Dalga boyu, ardışık iki tepenin aynı anda bulunduğu konumların farkıyla (tepe 1/f aralıklarla salınır) benzetilir;
// kırınımın en belirgin olduğu durum aday (λ, a) çiftleri arasından λ/a en büyük olandır.
const D42_tepeAraligi = (hiz, periyot) => { const t = 10 * periyot, x1 = hiz * (t - 0), x2 = hiz * (t - periyot); return x1 - x2; };
S["fiz12-dalga-kirinim-belirginlik-kolay"] = (s) => {
  const k = s.kurgu, en = (ad) => Math.max(...ad.map(([l, a]) => l / a));
  if (k === 1) { const l = D42_tepeAraligi(s.v, 1 / s.f); return en([[l, s.a1], [l, s.a2], [l, s.a3]]); }
  if (k === 2) return en([[D42_tepeAraligi(s.v, s.T), s.a]]);
  if (k === 3) return en([[D42_tepeAraligi(D42_SES, 1 / s.f1), s.a], [D42_tepeAraligi(D42_SES, 1 / s.f2), s.a]]);
  if (k === 4) return en([[D42_tepeAraligi(D42_C, 1 / (s.f * 1e3)), s.a]]);
  return en([[D42_tepeAraligi(D42_C, 1 / (s.f * 1e14)), s.a * 1e-6]]);
};

// ---- fiz12-dalga-young-ortam-zor ----
// Tam geometri: perdede y noktasına S₁ (y = +d/2) ve S₂ (y = −d/2) yarıklarından optik yol; ortamda optik yol n·(geometrik yol)
// ve dalga boyu havadaki λ'dır (eşdeğer). m. aydınlık: optik yol farkı = m·λ (ikiye bölmeyle). S₁ önündeki tabaka (n − 1)·t ekler.
// Uzak alan, küçük açı (müfredat varsayımı): yarıklardan P'ye yol farkı ≈ d·tanθ = d·y/L; ortamda optik yol n katı
const D42_yol = (L, d, y, n, ek) => n * d * (y / L) - (ek || 0);
const D42_aydinlik = (L, d, lam, n, m, ek) => D42_KOK((y) => D42_yol(L, d, y, n, ek) - m * lam, -0.5, 0.5);
S["fiz12-dalga-young-ortam-zor"] = (s) => {
  const k = s.kurgu, nm = 1e-9, mm = 1e-3;
  if (k === 1) return D42_aydinlik(s.L, s.d * mm, s.lam * nm, 4 / 3, s.m) / mm;
  if (k === 2) { let say = 0; while (D42_aydinlik(s.L, s.d * mm, s.lam * nm, s.n, say + 1) <= s.h * mm) say++; return say; }
  if (k === 3) { // önce havadaki ölçümden L bulunur, sonra suda yeni aralık
    const L = D42_KOK((LL) => D42_aydinlik(LL, s.d1 * mm, s.l1 * nm, 1, 1) - s.x1 * mm, 0.01, 50);
    return (D42_aydinlik(L, s.d2 * mm, s.l2 * nm, 4 / 3, 1) - D42_aydinlik(L, s.d2 * mm, s.l2 * nm, 4 / 3, 0)) / mm;
  }
  if (k === 4) {
    const hedef = D42_aydinlik(s.L, s.d * mm, s.lam * nm, 1, 1);
    return D42_KOK((LL) => D42_aydinlik(LL, s.d * mm, s.lam * nm, s.n, 1) - hedef, 0.01, 50);
  }
  // k5: merkezî saçağın (optik yol farkı 0) kayması / saçak aralığı; L ve d keyfî (sonuç onlardan bağımsız)
  const L = 1, d = 0.5 * mm, lam = s.lam * nm, ek = (s.n - 1) * s.t * 1e-6;
  const y0 = D42_KOK((y) => D42_yol(L, d, y, 1, 0) + ek, -0.5, 0.5); // S₁ yolu uzadı: merkez S₁ tarafına kayar
  const aral = D42_aydinlik(L, d, lam, 1, 1) - D42_aydinlik(L, d, lam, 1, 0);
  return Math.round(Math.abs(y0) / aral * 1e6) / 1e6;
};

// ---- fiz12-dalga-ses-girisim-hoparlor-zor ----
// İki aynı fazlı kaynağın dalgaları fazör olarak toplanır: genlik A(Δ, λ) = |1 + e^{i·2πΔ/λ}|. Sessizlik A = 0, en şiddetli A = 2.
// Sayımlar: yol farkı 0'dan Δ'ya taranırken genliğin sıfırlarından / tepelerinden geçiş sayısı.
const D42_genlik = (D, lam) => Math.hypot(1 + Math.cos(2 * Math.PI * D / lam), Math.sin(2 * Math.PI * D / lam));
// 0 < x ≤ D taranırken sessizlik (tur 0: genlik sıfırdan geçer) ya da en şiddetli ses (tur 2: genlik 2'ye ulaşır) noktalarının sayısı;
// fazörün yarım açısı πx/λ'nın kosinüsü (sessizlik) ya da sinüsü (en şiddetli) işaret değiştirdikçe sayılır.
const D42_say = (D, lam, tur) => {
  const g = (x) => (tur === 0 ? Math.cos(Math.PI * x / lam) : Math.sin(Math.PI * x / lam));
  let n = 0, onceki = g(lam / 5000);
  for (let x = lam / 2500; x <= D + lam / 1000; x += lam / 5000) { const y = g(x); if ((y > 0) !== (onceki > 0)) n++; onceki = y; }
  return n;
};
S["fiz12-dalga-ses-girisim-hoparlor-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // frekans artarken ilk sessizlik f₁'de → Δ; f₂'de 0..Δ aralığındaki sessizlik sayısı = P'nin düğüm sırası
    const D = D42_KOK((x) => Math.cos(Math.PI * x * s.f1 / D42_SES), 1e-4, D42_SES / s.f1 * 0.99);
    return D42_say(D, D42_SES / s.f2, 0);
  }
  if (k === 2) { // frekans 1 Hz'den taranır; P'de genliğin m. kez sıfırlandığı frekans (ikiye bölmeyle inceltilir)
    const D = s.r2 - s.r1, g = (ff) => Math.cos(Math.PI * D * ff / D42_SES);
    let n = 0, f0 = 1;
    for (let ff = 1.5; ff < 20000; ff += 0.5) { if ((g(ff) > 0) !== (g(f0) > 0)) { n++; if (n === s.m) return D42_KOK(g, f0, ff); } f0 = ff; }
    return NaN;
  }
  if (k === 3) return D42_say(s.r2 - s.r1, D42_SES / s.f, 2);
  if (k === 4) return D42_say(s.r2 - s.r1, D42_SES / s.f, 0);
  // k5: P'de ilk sessizlik → λ (P'deki genliği ilk kez sıfırlayan dalga boyu), sonra Q'ya kadar en şiddetli noktalar
  const DP = s.r2P - s.r1P, lam = D42_KOK((l) => Math.cos(Math.PI * DP / l), DP * 1.01, 4 * DP);
  return D42_say(s.r2Q - s.r1Q, lam, 2);
};

// ---- fiz12-dalga-cd-kirinim-acik ----
// Komşu iki izden gelen ışınların yol farkı d·sinθ açı taranarak (ikiye bölme) λ'ya eşitlenir; mertebe sayımı n artırılarak
// yol farkı d (θ = 90°) aşılana kadar yapılır. Ortamda dalga boyu, frekans sabit tutulup sürat c/n ile bulunur.
const D42_aci = (d, lam, n) => D42_KOK((th) => d * Math.sin(th) - n * lam, 0, Math.PI / 2);
const D42_mertebe = (d, lam) => { let n = 0; while ((n + 1) * lam < d) n++; return n; };
S["fiz12-dalga-cd-kirinim-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu;
      if (k === 1) return Math.sin(D42_aci(s.d * 1000, s.lam, 1));
      if (k === 2) return D42_KOK((d) => Math.sin(D42_aci(d, 532, 1)) - s.s1, 532 / 0.999, 532 / 0.1) / 1000;
      if (k === 3) { const fr = D42_C / (s.lam * 1e-9); return (D42_C / s.n) / fr * 1e9; }
      if (k === 4) return Math.sin(D42_aci(s.d * 1000, s.lk, 1));
      return Math.sin(D42_aci(1e6 / s.N, 532, 1));
    },
    1: (s) => {
      const k = s.kurgu;
      if (k === 1) return 2 * D42_mertebe(s.d * 1000, 780) + 1;
      if (k === 2) { const d = 532 / s.s1; return Math.sin(D42_aci(d, s.l2, 1)); }
      if (k === 3) { const lp = s.lam / s.n; return Math.sin(D42_aci(s.d * 1000, lp, 1)); }
      if (k === 4) return D42_mertebe(s.d * 1000, s.lk);
      return D42_KOK((l) => Math.sin(D42_aci(1e6 / s.N, l, 1)) - s.s2, 100, 0.999e6 / s.N);
    },
  },
};

// ---- fiz12-dalga-gps-sinyal-acik ----
// Sinyalin yolculuğu adım adım: ışık 1 ms'de 300 km, 1 µs'de 300 m, 1 ns'de 0,3 m, 1 ps'de 0,3 mm yol alır; süreler bu
// "birim yollar" sayılarak, uzaklıklar süre × birim yol ile bulunur. Dalga boyu, bir periyotta alınan yoldur.
const D42_KM_MS = 300, D42_M_US = 300, D42_M_NS = 0.3, D42_MM_PS = 0.3;
S["fiz12-dalga-gps-sinyal-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu;
      if (k === 1) return s.h / D42_KM_MS;
      if (k === 2) return (s.h + s.h) / D42_KM_MS;
      if (k === 3) return (2 * s.D / D42_KM_MS) / 1000;
      if (k === 4) return (s.t1 * D42_M_US / 2) / 1000;
      return (s.D * 1e6 / D42_KM_MS) / 1000 / 60;
    },
    1: (s) => {
      const k = s.kurgu;
      if (k === 1) return s.dt * D42_M_NS;
      if (k === 2) return (D42_C / (s.f * 1e9)) * 100;
      if (k === 3) return s.dt * D42_MM_PS / 2;
      if (k === 4) { const x1 = s.t1 * D42_M_US / 2, x2 = s.t2 * D42_M_US / 2; return (x1 - x2) / s.T; }
      const tek = (s.D * 1e6 / D42_KM_MS) / 1000 / 60; return tek + s.tau + tek;
    },
  },
};

module.exports = S;
