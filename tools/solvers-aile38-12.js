// questions/fizik-dalga-aile38-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- ortak: ikiye bölme ile kök (g artan ya da azalan, [a, b] aralığında işaret değiştirir) ----
const KOK = (g, a, b) => { let ga = g(a); for (let i = 0; i < 100; i++) { const m = (a + b) / 2, gm = g(m); if ((gm > 0) === (ga > 0)) { a = m; ga = gm; } else b = m; } return (a + b) / 2; };
const CIS = 3e8;

// ---- fiz12-dalga-young-sacak-acik ----
// Perdede y noktası için yarıklardan yol farkı (küçük açı: Δ = d·y / L); aydınlık Δ = mλ, karanlık Δ = (m − ½)λ noktaları
// ikiye bölmeyle aranır (SI). Ortam değişince frekans sabit, sürat c/n → yeni dalga boyu v / f.
const yolFarki = (d, L) => (y) => (d * y) / L;
const saçakY = (lam, d, L, kat) => KOK((y) => yolFarki(d, L)(y) - kat * lam, 0, 10);
function young(s) {
  const k = s.kurgu, nm = 1e-9, mm = 1e-3;
  if (k === 1) { const lam = s.lam * nm, d = s.d * mm, aral = saçakY(lam, d, s.L, 1) - saçakY(lam, d, s.L, 0); return [aral / mm, saçakY(lam, d, s.L, s.n - 0.5) / mm]; }
  if (k === 2) { const d = s.d * mm; return [saçakY(s.l1 * nm, d, s.L, 1) / mm, saçakY(s.l2 * nm, d, s.L, 1) / mm]; }
  if (k === 3) { const d = s.d * mm, lam = s.lam * nm, fr = CIS / lam, lamYag = (CIS / 1.5) / fr; return [saçakY(lam, d, s.L, 1) / mm, saçakY(lamYag, d, s.L, 1) / mm]; }
  if (k === 4) { // ölçülen y'de n. aydınlık olacak dalga boyu aranır
    const d = s.d * mm, y = s.y * mm, lam = KOK((l) => yolFarki(d, s.L)(y) - s.n * l, 1e-7, 2e-6);
    return [y / s.n / mm, lam / nm];
  }
  const d = s.d * mm, L = s.L / 100, lam = s.lam * nm, aral = saçakY(lam, d, L, 1);
  const hedef = s.Dt * 1e-6, L2 = KOK((LL) => saçakY(lam, d, LL, 1) - hedef, 1e-3, 10);
  return [aral / 1e-6, L2 * 100];
}
S["fiz12-dalga-young-sacak-acik"] = { parts: { 0: (s) => young(s)[0], 1: (s) => young(s)[1] } };

// ---- fiz12-dalga-su-girisim-acik ----
// Kaynaklar (±d/2, 0); P'nin konumu |PS₁|, |PS₂|'den (ya da doğru üzerinde x'ten) kurulur, uzaklıklar koordinattan yeniden ölçülür.
// Yol farkı / λ tam sayı → dalgalı çizgi (sıra = o sayı); buçuklu → düğüm çizgisi (sıra = tabanı + 1).
function konumP(d, r1, r2) { const a = d / 2, x = (r1 * r1 - r2 * r2) / (4 * a), y = Math.sqrt(Math.max(0, r1 * r1 - (x + a) * (x + a))); return [x, y]; }
function farkP(s) {
  const a = s.d / 2, [x, y] = s.kurgu === 5 ? [s.x - a, 0] : konumP(s.d, s.r1, s.r2);
  return Math.abs(Math.hypot(x - a, y) - Math.hypot(x + a, y));
}
const cizgi = (fark, lam) => { const r = fark / lam; return Math.abs(r - Math.round(r)) < 1e-6 ? { tur: "dalgali", n: Math.round(r) } : { tur: "dugum", n: Math.floor(r) + 1 }; };
function suGirisim(s) {
  const k = s.kurgu, D = farkP(s);
  if (k === 1) { const lam = s.v / s.f, lam2 = s.v / (2 * s.f); return [cizgi(D, lam).n, cizgi(D, lam2).n]; }
  if (k === 2) { const v = s.lam * s.f; return [cizgi(D, s.lam).n, v / s.f2]; }
  if (k === 3) { // mantar n. düğüm çizgisinde: dalga boyu aranır; frekans 3 katı → λ / 3
    const lam = KOK((l) => D / l - (s.n - 0.5), 0.05, 50);
    return [lam, cizgi(D, lam / 3).n];
  }
  if (k === 4) return [cizgi(D, s.v1 / s.f).n, s.v2 / s.f];
  return [cizgi(D, s.v / s.f).n, s.v / s.f2];
}
S["fiz12-dalga-su-girisim-acik"] = { parts: { 0: (s) => suGirisim(s)[0], 1: (s) => suGirisim(s)[1] } };

// ---- fiz12-dalga-tek-yarik-genislik-acik ----
// İlk karanlık: yarığın iki kenarından gelen ışınların yol farkı λ (a·y / L = λ, küçük açı); y ikiye bölmeyle bulunur, w = 2y.
// Ters sorularda yarık/tel genişliği ikiye bölmeyle aranır. Suda λ' = (c/n) / f.
const genislik = (lam, a, L) => 2 * KOK((y) => (a * y) / L - lam, 0, 100);
function tekYarik(s) {
  const k = s.kurgu, nm = 1e-9, mm = 1e-3, um = 1e-6;
  if (k === 1) return [genislik(s.lam * nm, s.a * mm, s.L) / mm, genislik(s.lam * nm, s.a2 * mm, s.L) / mm];
  if (k === 2) return [genislik(s.lam * nm, s.a * mm, s.L1) / mm, genislik(s.lam * nm, s.a * mm, s.L1 + s.dL) / mm];
  if (k === 3) {
    const a = KOK((aa) => genislik(s.lam * nm, aa, s.L) - s.w * mm, 1e-6, 1e-2);
    return [a / mm, genislik(532 * nm, a, s.L) / mm];
  }
  if (k === 4) { const lam = s.lam * nm, f = CIS / lam, lamSu = (CIS * 3 / 4) / f; return [genislik(lam, s.a * mm, s.L) / mm, genislik(lamSu, s.a * mm, s.L) / mm]; }
  const a2 = KOK((aa) => genislik(s.lam * nm, aa, s.L) - s.w2 * mm, 1e-6, 1e-2);
  return [genislik(s.lam * nm, s.a * um, s.L) / mm, a2 / um];
}
S["fiz12-dalga-tek-yarik-genislik-acik"] = { parts: { 0: (s) => tekYarik(s)[0], 1: (s) => tekYarik(s)[1] } };

// ---- fiz12-dalga-em-anten-orta ----
// Antende boy/dalga boyu oranı (yarım 1/2, çeyrek 1/4) ile rezonans: istenen büyüklük ikiye bölmeyle (ters sorularda) ya da λ = c/f'ten.
function anten(s) {
  const k = s.kurgu, lamF = (f) => CIS / f;
  if (k === 1) return lamF(s.f * 1e6) / 2;                                                   // m
  if (k === 2) return KOK((f) => lamF(f) / 4 - s.Lc / 100, 1e6, 1e10) / 1e6;                 // MHz
  if (k === 3) return lamF(s.f * 1e3) / 4;                                                   // m
  if (k === 4) { const f = KOK((ff) => lamF(ff) / 2 - s.L, 1e6, 1e10); return 1e9 / f; }    // ns
  return (lamF(s.f1 * 1e6) / 2 - lamF(s.f2 * 1e6) / 2) * 100;                                // cm
}
S["fiz12-dalga-em-anten-orta"] = (s) => anten(s);

// ---- fiz12-dalga-radar-yanki-orta ----
// Atım hedefe c ile gidip c ile döner: uzaklık, gidiş + dönüş süresi ölçülen süreye eşit olacak biçimde ikiye bölmeyle aranır.
const gidisDonusSure = (d) => d / CIS + d / CIS;
const uzaklikBul = (t) => KOK((d) => gidisDonusSure(d) - t, 0, 1e13);
function radar(s) {
  const k = s.kurgu;
  if (k === 1) return uzaklikBul(s.t * 1e-6) / 1000;                                         // km
  if (k === 2) return gidisDonusSure(s.D * 1000);                                            // s
  if (k === 3) return (uzaklikBul(s.t1 * 1e-6) - uzaklikBul(s.t2 * 1e-6)) / s.tau;           // m/s
  if (k === 4) return uzaklikBul(s.t1 * 1e-3) - uzaklikBul(s.t2 * 1e-3);                     // m
  return uzaklikBul(s.t) / 1e9;                                                              // milyon km
}
S["fiz12-dalga-radar-yanki-orta"] = (s) => radar(s);

// ---- fiz12-dalga-mikrodalga-dugum-orta ----
// Duran dalga genliği |cos(2πx/λ)|: ardışık iki karın (genlik 1) arası, x ekseni taranarak bulunur; c, f ya da aralık bundan.
function karinAraligi(lam) {
  const tepe = [], dx = lam / 1000, g = (u) => Math.abs(Math.cos((2 * Math.PI * u) / lam));
  for (let i = 1; i < 2000 && tepe.length < 2; i++) { const x = i * dx; if (g(x) >= g(x - dx) && g(x) >= g(x + dx) && g(x) > 0.999) tepe.push(x); }
  return tepe[1] - tepe[0];
}
function mikrodalga(s) {
  const k = s.kurgu;
  if (k === 1) { const lam = KOK((l) => karinAraligi(l) - s.d / 100, 0.01, 1); return (lam * 2.45e9) / 1e8; }
  if (k === 2) { const lam = KOK((l) => karinAraligi(l) - s.d / 100, 0.01, 1); return CIS / lam / 1e9; }
  if (k === 3) { const ara = s.D / (s.n - 1) / 100, lam = KOK((l) => karinAraligi(l) - ara, 0.01, 1); return (lam * 2.45e9) / 1e8; }
  if (k === 4) return karinAraligi(CIS / (s.f * 1e9)) * 100;
  // duvarlar düğüm: L genişliğine sığan yarım dalga (karın) sayısı n olacak frekans
  return KOK((f) => (s.L / 100) / (CIS / f / 2) - s.n, 1e8, 1e11) / 1e9;
}
S["fiz12-dalga-mikrodalga-dugum-orta"] = (s) => mikrodalga(s);

S["fiz12-kutlecekim-yorunge-degistirme-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-yukseklik-periyot-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-kutlecekim-gezegen-sarkac-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-duvar-sekme-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-ft-grafik-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-dik-yapisma-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
