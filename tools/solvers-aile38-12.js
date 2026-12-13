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

// ---- fiz12-kutlecekim-yorunge-degistirme-zor ----
// Uydu, dairesel yörüngede çekim kuvveti = merkezcil kuvvet: GMm/r² = mv²/r. Toplam enerji = kinetik + potansiyel (−GMm/r), SI'da toplanır.
// Periyot: yörünge çevresi / hız, adım adım sayısal olarak (açı 2π'yi küçük adımlarla tarayarak) hesaplanır (π = 3 metindeki gibi alınır).
const enerjiDaire = (GM, m, r) => { const v2 = KOK((u) => (m * u) / r - (GM * m) / (r * r), 0, 1e9); return 0.5 * m * v2 - (GM * m) / r; };
function yorunge(s) {
  const k = s.kurgu;
  if (k === 1) { const R = 6.4e6, GM = 10 * R * R; return (enerjiDaire(GM, s.m, s.b * R) - enerjiDaire(GM, s.m, s.a * R)) / 1e9; }
  if (k === 2) { // Mars: GM ölçülen v1 ve r1'den
    const GM = (s.v1 * 1e3) ** 2 * s.r1 * 1e3, v2 = Math.sqrt(GM / (s.r2 * 1e3));
    return (0.5 * s.m * v2 * v2 - 0.5 * s.m * (s.v1 * 1e3) ** 2) / 1e9;
  }
  if (k === 3) { // Ay: T = (çevre, π = 3) / v
    const R = 1.7e6, GM = 1.6 * R * R, T = (r) => (2 * 3 * r) / Math.sqrt(GM / r);
    return (T(s.b * R) - T(s.a * R)) / 60;
  }
  if (k === 4) { // ters: kütle, E(m) artan → ikiye bölme
    const GM = 4e14, dE = (m) => enerjiDaire(GM, m, s.r2 * 1e3) - enerjiDaire(GM, m, s.r1 * 1e3);
    return KOK((m) => dE(m) - s.E * 1e9, 1, 1e5);
  }
  const GM = 4e14, R = 6.4e6;
  return (enerjiDaire(GM, s.m, R + s.h1 * 1e3) - enerjiDaire(GM, s.m, R + s.h2 * 1e3)) / 1e6;
}
S["fiz12-kutlecekim-yorunge-degistirme-zor"] = (s) => yorunge(s);

// ---- fiz12-kutlecekim-yukseklik-periyot-zor ----
// G·M = g·R² (yüzeyden); yörüngede GM/r² = v²/r; periyot = 2πr/v (π = 3). Ters sorular ikiye bölmeyle.
function yukseklik(s) {
  const k = s.kurgu, km = 1e3, hizR = (GM, r) => Math.sqrt(GM / r);
  if (k === 1) { const GM = 10 * (6400 * km) ** 2, r = (6400 + s.h) * km; return (6 * r) / hizR(GM, r) / 60; }
  if (k === 2) { const GM = 3.7 * (3400 * km) ** 2; return hizR(GM, (3400 + s.h) * km) / km; }
  if (k === 3) { const GM = 1.6 * (1700 * km) ** 2, r = KOK((rr) => s.v * km - hizR(GM, rr), 1700 * km, 1e9); return r / km - 1700; }
  if (k === 4) { // T verilmiş → GM bul (T(GM) azalan) → g = GM / R²
    const R = s.R * km, r = (s.R + s.h) * km, T = s.T * 60;
    const GM = KOK((gm) => T - (6 * r) / hizR(gm, r), 1e10, 1e18);
    return GM / (R * R);
  }
  // Venüs: GM/r² = q·GM/R² → r ikiye bölmeyle
  const R = 6050 * km, GM = 8.9 * R * R, r = KOK((rr) => s.q * GM / (R * R) - GM / (rr * rr), R, 100 * R);
  return hizR(GM, r) / km;
}
S["fiz12-kutlecekim-yukseklik-periyot-zor"] = (s) => yukseklik(s);

// ---- fiz12-kutlecekim-gezegen-sarkac-zor ----
// Gezegenin g'si, Dünya için G·M_D = g·R_D² alınıp M = a·M_D, R = b·R_D ile kurulur. İkinci düzenek: sarkaç (π = 3),
// dinamometre (ağırlık), serbest düşme ve düşey atış (adım adım sayısal tümleme), sıvı basıncı.
function gezegenG(a, b) { const RD = 6.4e6, GMD = 10 * RD * RD; return (a * GMD) / (b * RD) ** 2; }
function dusme(g, h) { let y = h, v = 0, t = 0; const dt = 1e-5; while (y > 0) { v += g * dt; y -= v * dt; t += dt; } return t; }
function cikis(g, v0) { let y = 0, v = v0; const dt = 1e-5; while (v > 0) { y += v * dt - 0.5 * g * dt * dt; v -= g * dt; } return y; }
function gezegen(s) {
  const k = s.kurgu, g = gezegenG(s.a, s.b);
  if (k === 1) return 2 * 3 * Math.sqrt(s.L / g);
  if (k === 2) return s.m * g;
  if (k === 3) return dusme(g, s.h);
  if (k === 4) return cikis(g, s.v0);
  return (1000 * g * s.hw) / 1000;
}
S["fiz12-kutlecekim-gezegen-sarkac-zor"] = (s) => gezegen(s);

// ---- momentum ortak araçları: vektörel itme ve parçalı doğrusal F–t grafiğinin sayısal integrali ----
const vFark = (a, b) => [a[0] - b[0], a[1] - b[1]];
const boy = (a) => Math.hypot(a[0], a[1]);
const itmeVek = (m, vIlk, vSon) => vFark(vSon, vIlk).map((x) => m * x); // J = Δp (vektör)
const tabloSin = { 37: 0.6, 53: 0.8 };                                // metindeki tablo değerleri
const tabloCos = (th) => Math.sqrt(1 - tabloSin[th] ** 2);
const serbestDusmeHizi = (h) => KOK((u) => 0.5 * u * u - 10 * h, 0, 1000); // ½v² = g·h (birim kütle)
// pts: [[t, F], ...] parçalı doğrusal; alan küçük adımlarla (orta nokta) toplanır
const egriF = (pts, t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [t0, f0] = pts[i - 1], [t1, f1] = pts[i]; return t1 === t0 ? f1 : f0 + ((f1 - f0) * (t - t0)) / (t1 - t0); } return 0; };
const alan = (pts, N = 20000) => { const T = pts[pts.length - 1][0], d = T / N; let A = 0; for (let i = 0; i < N; i++) A += egriF(pts, (i + 0.5) * d) * d; return A; };

// ---- fiz12-momentum-duvar-sekme-orta ----
// Hız vektörleri (duvara doğru +x) ile itme vektörü bulunur; ortalama kuvvet = |J| / Δt. Ters sorular ikiye bölmeyle.
S["fiz12-momentum-duvar-sekme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return boy(itmeVek(s.m, [s.v1, 0], [-s.v2, 0])) / (s.Dt / 1000);
  if (k === 2) return KOK((u) => boy(itmeVek(s.m, [s.v1, 0], [-u, 0])) / s.Dt - s.F, 0, 100);
  if (k === 3) return KOK((t) => boy(itmeVek(s.m, [s.v1, 0], [-s.v2, 0])) / t - s.F * 1000, 1e-4, 10);
  if (k === 4) { const sn = tabloSin[s.th], cs = tabloCos(s.th); return boy(itmeVek(s.m, [s.v * sn, s.v * cs], [s.v * sn, -s.v * cs])) / (s.Dt / 1000); }
  // k5: aşağı + ; çarpma hızı aşağı, sekme hızı yukarı
  const v1 = serbestDusmeHizi(s.h1), v2 = serbestDusmeHizi(s.h2);
  return boy(itmeVek(s.m, [0, v1], [0, -v2])) / s.Dt;
};

// ---- fiz12-momentum-ft-grafik-orta ----
// Grafiğin altındaki alan sayısal integralle bulunur; Δv = alan / m. Ters sorular ikiye bölmeyle.
S["fiz12-momentum-ft-grafik-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return alan([[0, 0], [s.tp / 1000, s.Fm], [s.Dt / 1000, 0]]) / s.m;
  if (k === 2) return KOK((F) => alan([[0, 0], [s.Dt / 2000, F], [s.Dt / 1000, 0]], 2000) / s.m - s.v, 1, 1e6);
  if (k === 3) return s.v0 + alan([[0, 0], [s.t1, s.F0], [s.t1 + s.c, s.F0], [2 * s.t1 + s.c, 0]]) / s.m;
  if (k === 4) { const vSon = s.v0 + alan([[0, -s.F0], [s.Dt / 1000, -s.F0]]) / s.m; return -vSon; } // batıya sürat
  return KOK((t2) => alan([[0, 0], [s.t1, s.F0], [t2, s.F0]], 4000) / s.m - s.v, s.t1, 50);
};

// ---- fiz12-momentum-dik-yapisma-orta ----
// Momentum vektörleri toplanır (doğu x, kuzey y); yapışık cismin hızı = toplam / toplam kütle.
const ortakHiz = (m1, u1, m2, u2) => [(m1 * u1[0] + m2 * u2[0]) / (m1 + m2), (m1 * u1[1] + m2 * u2[1]) / (m1 + m2)];
S["fiz12-momentum-dik-yapisma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return boy(ortakHiz(s.m1, [s.v1, 0], s.m2, [0, s.v2]));
  if (k === 2) return KOK((u) => boy(ortakHiz(s.m1, [s.v1, 0], s.m2, [0, u])) - s.V, 0, 100);
  if (k === 3) { const V = ortakHiz(s.m1, [s.v1, 0], s.m2, [0, s.v2]); return (Math.atan2(V[1], V[0]) * 180) / Math.PI; }
  if (k === 4) {
    const KE = (m, u) => 0.5 * m * boy(u) ** 2, V = ortakHiz(s.m1, [s.v1, 0], s.m2, [0, s.v2]);
    return KE(s.m1, [s.v1, 0]) + KE(s.m2, [0, s.v2]) - KE(s.m1 + s.m2, V);
  }
  const tn = tabloSin[s.th] / tabloCos(s.th);
  return KOK((M) => { const V = ortakHiz(s.m1, [s.v1, 0], M, [0, s.v2]); return V[1] / V[0] - tn; }, 1, 1000);
};

module.exports = S;
