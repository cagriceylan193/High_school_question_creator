// Bağımsız çözümler: questions/fizik-12-kutlecekim.js (#222).
// Gezegen kütlesi g₀ ve R'den bulunur (GM = g₀·R², SI birimleri); kuvvet Newton'un kütle çekim yasasıyla F = G·M·m/r² hesaplanır.
// İçerideki nokta için düzgün yoğunlukta yalnız r'nin içindeki kütle (M·r³/R³) çeker. Ters sorular ikiye bölmeyle çözülür.
"use strict";
const S = {};
const r = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const RE = 6.4e6, g0 = 10;
const ivme = (GM, rr) => GM / (rr * rr);
const icIvme = (GM, R, rr) => GM * Math.pow(rr / R, 3) / (rr * rr);
S["fiz12-kutlecekim-yukseklik-g-kolay"] = (s) => {
  const k = s.kurgu, GM = g0 * RE * RE;
  if (k === 1) return r(s.m * ivme(GM, RE + s.h * 1e3), 1);
  if (k === 2) return r(ivme(GM, RE + s.h * 1e3), 2);
  if (k === 3) { const R = s.Rp * 1e3, gm = s.gp * R * R; return r(ivme(gm, R + s.h * 1e3), 2); }
  if (k === 4) { const m = s.W0 / g0; return r(m * ivme(GM, RE + s.h * 1e3), 1); }
  return Math.round(s.m * ivme(GM, s.n * RE));
};
// ters: bilinmeyen yükseklik/yarıçap, benzetilen ivme ölçülen orana eşitlenerek ikiye bölmeyle (azalan fonksiyon)
const kok = (hedef, f, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) > hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-kutlecekim-yukseklik-g-ters-orta"] = (s) => {
  const k = s.kurgu, GM = g0 * RE * RE, gh = (hkm) => ivme(GM, RE + hkm * 1e3);
  if (k === 1) return Math.round(kok(g0 * s.a / s.b, gh, 0, 1e6));
  if (k === 2) return Math.round(kok(s.g, gh, 0, 1e6));
  if (k === 3) return Math.round(kok(g0 * s.W / s.W0, gh, 0, 1e6));
  if (k === 4) { // R bilinmiyor: R arttıkça oran g_h/g_0 = R²/(R+h)² artar
    let lo = 1, hi = 1e7; for (let i = 0; i < 100; i++) { const R = (lo + hi) / 2, o = ivme(1, R + s.h) / ivme(1, R); if (o < s.a / s.b) lo = R; else hi = R; }
    return Math.round((lo + hi) / 2);
  }
  return Math.round(kok(s.F / s.m, gh, 0, 1e6));
};
S["fiz12-kutlecekim-yukseklik-g-zor"] = (s) => {
  const k = s.kurgu, GM = g0 * RE * RE;
  if (k === 1) { const hedef = ivme(GM, RE + s.h * 1e3); // içeride ivme derinlikle azalır: rr (merkeze uzaklık) ara
    let lo = 0, hi = RE; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (icIvme(GM, RE, m) < hedef) lo = m; else hi = m; } return Math.round((RE - (lo + hi) / 2) / 1e3); }
  if (k === 2) { const M = s.a, R = s.b * RE, gm = GM * M; return r(ivme(gm, 2 * R), 2); }
  if (k === 3) return r(s.m * (g0 - ivme(GM, RE + s.h * 1e3)), 1);
  if (k === 4) return r(ivme(GM, RE + s.h1 * 1e3) / ivme(GM, RE + s.h2 * 1e3), 2);
  return r(ivme(GM, RE + s.h * 1e3) / icIvme(GM, RE, RE - s.h * 1e3), 2);
};
S["fiz12-kutlecekim-yukseklik-g-acik"] = { parts: { 0: (s) => r(ivme(g0 * RE * RE, RE + s.h * 1e3), 2), 1: (s) => r(s.m * r(ivme(g0 * RE * RE, RE + s.h * 1e3), 2), 1) } };
// Dönen gezegen: ekvatordaki cisme etki eden net kuvvet merkezcil kuvvete eşit (m·g₀ − N = m·v²/R, v = 2πR/T, π = 3).
const pi3 = 3, merkezcil = (Rkm, Th) => { const R = Rkm * 1000, v = 2 * pi3 * R / (Th * 3600); return v * v / R; };
S["fiz12-kutlecekim-donen-gezegen-kolay"] = (s) => {
  const k = s.kurgu, ac = merkezcil(s.R, s.T);
  if (k === 1) return r(s.g0 - ac, 2);
  if (k === 2) return r(s.m * (s.g0 - ac), 1);
  if (k === 3) return r(s.m * s.g0 - s.m * (s.g0 - ac), 1);
  if (k === 4) return r(100 * ac / 10, 2);
  const COSF = { 60: 0.5, 37: 0.8, 53: 0.6 }, rr = s.R * 1000 * COSF[s.fi], v = 2 * pi3 * rr / (s.T * 3600); return r(v * v / rr, 2);
};
const Tbul = (hedefAc, Rkm) => { let lo = 1e-4, hi = 1e4; for (let i = 0; i < 200; i++) { const m = Math.sqrt(lo * hi); if (merkezcil(Rkm, m) > hedefAc) lo = m; else hi = m; } return Math.sqrt(lo * hi); };
S["fiz12-kutlecekim-donen-gezegen-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(Tbul(s.g0 - s.ge, s.R), 1);
  if (k === 2) return r(Tbul((s.Wp - s.We) / s.m, s.R), 1);
  if (k === 3) return r(s.ge + merkezcil(s.R, s.T), 2);
  if (k === 4) { const COSF = { 60: 0.5, 37: 0.8, 53: 0.6 }; return [60, 37, 53].find((fi) => Math.abs(merkezcil(s.R * COSF[fi], s.T) - s.a) < 6e-4); }
  return r(Tbul(s.p / 100 * 10, 6400), 2);
};
S["fiz12-kutlecekim-donen-gezegen-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(Tbul(s.g0, s.R) * 60, 1);
  if (k === 2) { let lo = 1, hi = 1e6; for (let i = 0; i < 200; i++) { const m = Math.sqrt(lo * hi); if (merkezcil(m, s.T) < s.g0 / 2) lo = m; else hi = m; } return Math.round(Math.sqrt(lo * hi)); }
  if (k === 3) { const v = s.v * 1000, R = s.R * 1000; return r(s.g0 - v * v / R, 2); }
  if (k === 4) return r(s.g0 / (s.g0 - merkezcil(s.R, s.T)), 2);
  const R0 = 1000, T1 = Tbul(s.g0 - s.ge1, R0); return r(s.g0 - merkezcil(R0, 2 * T1), 2);
};
S["fiz12-kutlecekim-donen-gezegen-acik"] = { parts: { 0: (s) => r(s.g0 - merkezcil(s.R, s.T), 2), 1: (s) => r(60 * merkezcil(s.R, s.T), 1) } };
// net çekim: her kaynak için G·M·m/r² kuvveti kaynağa doğru birim vektörle; F = G·m²/d² birimi (G = m = d = 1)
const kuv = (kaynak) => kaynak.reduce((t, [M, x, y]) => { const r = Math.hypot(x, y); return [t[0] + M * x / (r * r * r), t[1] + M * y / (r * r * r)]; }, [0, 0]);
const buyuk = (v) => Math.hypot(v[0], v[1]), yon = (v) => Math.atan2(v[1], v[0]) * 180 / Math.PI;
const t2 = (x) => Math.round(x * 100) / 100, t1 = (x) => Math.round(x * 10) / 10;
const sifirX = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
const KAR = (a) => [[a, 1, 0], [a, 0, 1], [a, 1, 1]];
S["fiz12-kutlecekim-net-cekim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return t2(buyuk(kuv([[s.a, -1, 0], [s.b, 2, 0]])));
  if (k === 2) return t2(buyuk(kuv([[s.a, 1, 0], [s.b, 0, 1]])));
  if (k === 3) return t2(buyuk(kuv([[s.a, 1, 0], [s.b, 2, 0]])));
  if (k === 4) { const h = s.th * Math.PI / 360; return t1(buyuk(kuv([[s.a, Math.cos(h), Math.sin(h)], [s.a, Math.cos(h), -Math.sin(h)]]))); }
  return t1(buyuk(kuv(KAR(s.a))));
};
S["fiz12-kutlecekim-net-cekim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(sifirX((b) => buyuk(kuv([[s.a, 1, 0], [b, 0, 1]])) - s.N, 0, 100));
  if (k === 2) return Math.round(sifirX((x) => kuv([[s.a, -1, 0], [s.b, x, 0]])[0], 0.5, 50));
  if (k === 3) return Math.round(yon(kuv([[s.a, 1, 0], [s.b, 0, 1]])));
  if (k === 4) return Math.round(sifirX((b) => buyuk(kuv([[s.a, 1, 0], [b, 2, 0]])) - s.N, 0, 200));
  return Math.round(sifirX((a) => buyuk(kuv(KAR(a))) - s.N, 0, 100));
};
S["fiz12-kutlecekim-net-cekim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return t2(buyuk(kuv([[s.a, 0, 3], [s.b, 4, 0]])));
  if (k === 2) return t2(buyuk(kuv([[s.b, 4, 0], [s.a, 4, 3]])));
  if (k === 3) { const v = kuv([[s.a, 1, 0], [s.b, 0, 1]]), u = [-v[0] / buyuk(v), -v[1] / buyuk(v)]; return t2(sifirX((r) => buyuk(kuv([[s.a, 1, 0], [s.b, 0, 1], [s.c, r * u[0], r * u[1]]])) * (r > Math.sqrt(s.c / buyuk(v)) ? 1 : -1), 0.01, 100)); }
  if (k === 4) return Math.round(yon(kuv([[s.b, 4, 0], [s.a, 4, 3]])));
  return t1(buyuk(kuv([[s.a, 4, 0], [s.a, 0, 3], [s.a, 4, 3]])));
};
S["fiz12-kutlecekim-net-cekim-acik"] = { parts: { 0: (s) => Math.round(buyuk(kuv([[s.a, 1, 0], [s.b, 0, 1]]))), 1: (s) => Math.round(yon(kuv([[s.a, 1, 0], [s.b, 0, 1]]))) } };
// k12-gelgit: gelgit ivmesi, çekim ivmesinin uzaklıkla değişiminden sayısal türev (merkezî fark) ile: Δa = −(dg/dr)·L.
const GG = 6.67e-11;
const gelgitT = (GM, d, L) => { const g = (r) => GM / (r * r), h = d * 1e-5; return (g(d - h) - g(d + h)) / (2 * h) * L; };
S["fiz12-kutlecekim-gelgit-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return t2(gelgitT(GG * s.M * 1e22, s.d * 1e8, 1.28e7) * 1e6);
  if (k === 2) return t2(gelgitT(s.mo, s.dm, 1) / gelgitT(2e30, 1.5e11, 1));
  if (k === 3) return t2(gelgitT(1, s.k, 1) / gelgitT(1, 1, 1));
  if (k === 4) return t2(gelgitT(s.a, s.b, 1) / gelgitT(1, 1, 1));
  return t1(gelgitT(GG * s.Ms * 2e30, s.dk * 1000, 2));
};
S["fiz12-kutlecekim-gelgit-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(sifirX((d) => gelgitT(GG * s.Ms * 2e30, d, 2) - 10, 1e5, 1e8) / 1000);
  if (k === 2) return t2(s.a * 1e-6 / gelgitT(GG, s.d * 1e8, 1.28e7) / 1e22);
  if (k === 3) return t2(sifirX((x) => gelgitT(s.r, x, 1) - gelgitT(1, 1, 1), 0.1, 100));
  if (k === 4) return t2(gelgitT(s.F * s.b * s.b, s.b, 1) / gelgitT(1, 1, 1));
  return t1(gelgitT(s.ME, 1, 2 * s.RM) / gelgitT(1, 1, 2 * 6.37));
};
S["fiz12-kutlecekim-gelgit-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const M = s.rp * 4 / 3 * Math.PI * Math.pow(s.R, 3), r = 1, m = s.rm * 4 / 3 * Math.PI; return Math.round(sifirX((d) => gelgitT(M, d, r) - m / (r * r), s.R * 0.1, s.R * 100)); }
  if (k === 2) { const M = s.n * 2e36, Rs = 2 * GG * M / 9e16; return t2(gelgitT(GG * M, Rs, 2) * 1000); }
  if (k === 3) return t2(gelgitT(10 * 6.4e6 * 6.4e6, 6.4e6 + s.h * 1000, s.L) * 1e4);
  if (k === 4) { const ay = s.q, gu = 1; return t2((ay + gu) / Math.abs(ay - gu)); }
  return Math.round(sifirX((rm) => Math.cbrt(2 * 1330 / rm) - s.k, 1, 1e5));
};
S["fiz12-kutlecekim-gelgit-acik"] = { parts: { 0: (s) => t2(gelgitT(GG * s.M * 1e22, s.d * 1e8, 1.28e7) * 1e6), 1: (s) => t2(gelgitT(s.M * 1e22, s.d * 1e8, 1) / gelgitT(2e30, 1.5e11, 1)) } };

// k12-yorunge-enerji: enerji, dairesel yörüngede kuvvet dengesinden (v² = GM/r) ve U = −GMm/r'den ayrı ayrı hesaplanır.
const GMd = 10 * 6.4e6 * 6.4e6, Rd = 6.4e6;
const yorE = (GM, m, r) => { const v2 = GM / r; return 0.5 * m * v2 - GM * m / r; }; // toplam mekanik enerji (J)
const yuzE = (GM, m, R) => -GM * m / R;
S["fiz12-kutlecekim-yorunge-enerji-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return t1(-yorE(GMd, s.m, s.n * Rd) / 1e9);
  if (k === 2) return t1(0.5 * s.m * GMd / (Rd + s.h * 1000) / 1e9);
  if (k === 3) return t2(yorE(1, 1, s.k) / yorE(1, 1, 1));
  if (k === 4) return t1((yorE(GMd, s.m, s.n * Rd) - yuzE(GMd, s.m, Rd)) / 1e9);
  return t1(-yorE(GG * s.a * 1e24, 1000, s.b * 1e7) / 1e9);
};
S["fiz12-kutlecekim-yorunge-enerji-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return t1((yorE(GMd, s.m, s.n2 * Rd) - yorE(GMd, s.m, s.n1 * Rd)) / 1e9);
  if (k === 2) return Math.round(sifirX((r) => -yorE(GMd, s.m, r) - s.E * 1e9, Rd * 0.5, Rd * 100) / 1000 - 6400);
  if (k === 3) { const E2 = yorE(GMd, s.m, s.n * Rd) - s.dE * 1e9, r2 = sifirX((r) => yorE(GMd, s.m, r) - E2, Rd * 0.1, Rd * 100); return t1(0.5 * s.m * GMd / r2 / 1e9); }
  if (k === 4) return t2((yorE(1, 1, s.n) - yuzE(1, 1, 1)) / (0 - yuzE(1, 1, 1)));
  return Math.round(sifirX((r) => 0.5 * s.m * GMd / r - s.K * 1e9, Rd * 0.1, Rd * 100) / 1000);
};
S["fiz12-kutlecekim-yorunge-enerji-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return t1((yorE(GMd, s.m, Rd + s.h2 * 1000) - yorE(GMd, s.m, Rd + s.h1 * 1000)) / 1e9);
  if (k === 2) { const r1 = s.n * Rd, E2 = yorE(GMd, 1, r1) * (1 + s.p / 100), r2 = sifirX((r) => yorE(GMd, 1, r) - E2, Rd * 0.1, Rd * 100); return Math.round(Math.sqrt(GMd / r2) - Math.sqrt(GMd / r1)); }
  if (k === 3) return t2(yorE(1, s.a, s.b) / yorE(1, 1, 1));
  if (k === 4) return t2((0 - yorE(1, 1, s.n)) / (yorE(1, 1, s.n) - yuzE(1, 1, 1)));
  { const Ts = s.T * 3600, r = sifirX((r) => Math.sqrt(GMd / r) * Ts - 2 * 3.14 * r, Rd * 0.5, Rd * 100); return t2(-yorE(GMd, s.m, r) / 1e9); }
};
S["fiz12-kutlecekim-yorunge-enerji-acik"] = { parts: { 0: (s) => t1(0.5 * s.m * GMd / (s.n * Rd) / 1e9), 1: (s) => t1((yorE(GMd, s.m, s.n * Rd) - yuzE(GMd, s.m, Rd)) / 1e9) } };

// k12-kacis-hizi: cisim sayısal olarak (adım adım) yukarı fırlatılır; kaçış hızı, tepe noktası ve hızlar enerji yerine
// hareket denklemiyle bulunur (uzun yolu kapsayan değişken adımlı benzetim). Kara delik yarıçapı tanımdan.
const ucus = (GM, r0, v0, rHedef) => { // r0'dan v0 ile radyal yukarı; rHedef'e varınca hız ya da tepe yarıçapı
  let r = r0, v = v0, a = -GM / (r * r);
  while (true) { const dt = Math.min(1, 2e-6 * r / Math.max(Math.abs(v), 1)); const vy = v + 0.5 * a * dt; const r1 = r + vy * dt; const a1 = -GM / (r1 * r1); const v1 = vy + 0.5 * a1 * dt;
    if (v1 <= 0) { const tepe = r - v * v / (2 * a); return { tepe, v: 0 }; } if (rHedef && r1 >= rHedef) { const f = (rHedef - r) / (r1 - r); return { tepe: null, v: v + f * (v1 - v) }; } r = r1; v = v1; a = a1; if (r > 1e4 * r0) return { tepe: null, v }; }
};
const kacisV = (GM, r0) => Math.sqrt(2 * GM / r0); // tanım; benzetimle sınanır aşağıda
const bolKc = (g, lo, hi) => { for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
S["fiz12-kutlecekim-kacis-hizi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return t2(kacisV(s.g0 * Math.pow(s.R * 1000, 2), s.R * 1000) / 1000);
  if (k === 2) return t2(kacisV(GG * s.M * 1e24, s.R * 1e6) / 1000);
  if (k === 3) return t2(kacisV(10 * 6.4e6 * 6.4e6, s.n * 6.4e6) / 1000);
  if (k === 4) return t2(kacisV(s.k, s.m) / kacisV(1, 1));
  return t2(bolKc((R) => (kacisV(GG * s.n * 2e30, R) < 3e8 ? 1 : -1), 1, 1e8) / 1000);
};
S["fiz12-kutlecekim-kacis-hizi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const R = s.R * 1000; return t2(bolKc((g) => (kacisV(g * R * R, R) > s.v * 1000 ? 1 : -1), 0, 1000)); }
  if (k === 2) { const R = s.R * 1e6; return t2(bolKc((M) => (kacisV(GG * M * 1e24, R) > s.v * 1000 ? 1 : -1), 0, 1e6)); }
  if (k === 3) { const R = s.R * 1000, GM = 10 * R * R, v0 = s.q * kacisV(GM, R); return Math.round((ucus(GM, R, v0, null).tepe - R) / 1000); }
  if (k === 4) return t2(Math.sqrt(s.v0 * s.v0 - s.ve * s.ve));
  { const R = s.R * 1000, M = s.rho * 4 / 3 * 3.14 * R * R * R; return t2(kacisV(GG * M, R) / 1000); }
};
S["fiz12-kutlecekim-kacis-hizi-zor"] = (s) => {
  const k = s.kurgu, GMe = 10 * 6.4e6 * 6.4e6;
  if (k === 1) { const r = s.n * 6.4e6; return t2((kacisV(GMe, r) - Math.sqrt(GMe / r)) / 1000); }
  if (k === 2) { const R = s.R * 1000, M = s.rho * 4 / 3 * 3.14 * R * R * R; return t1(kacisV(GG * M, R)); }
  if (k === 3) { const R = 6.4e6, r0 = (1 + s.k) * R; return t2(Math.sqrt(2 * GMe * (1 / R - 1 / r0)) / 1000); }
  if (k === 4) { const R = 6.4e6; return t2(ucus(GMe, R, kacisV(GMe, R), R + s.h * 1000).v / 1000); }
  return t1(2 * GG * s.M / 9e16 * 1000);
};
S["fiz12-kutlecekim-kacis-hizi-acik"] = { parts: { 0: (s) => t2(kacisV(s.g0 * Math.pow(s.R * 1000, 2), s.R * 1000) / 1000), 1: (s) => t2(Math.sqrt(s.g0 * s.R * 1000) / 1000) } };

// k12-yorunge-hizalanma: iki cismin açıları zamanla θᵢ(t) = ±2π·t/Tᵢ; aradaki açının hedef değere (2π ya da verilen açı)
// ulaştığı ilk an ikiye bölmeyle bulunur. Kepler bağıntısı yerine periyot, dairesel hız v = √(GM/r) ve T = 2πr/v'den.
const ilkAn = (T1, T2, hedef, ters) => { const g = (t) => 2 * Math.PI * t / T1 + (ters ? 1 : -1) * 2 * Math.PI * t / T2 - hedef; let lo = 0, hi = 1e7; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const tur = (T1, T2) => ilkAn(T1, T2, 2 * Math.PI, false);
const perR = (GM, r) => 2 * Math.PI * r / Math.sqrt(GM / r);
const T2k = (T1, k) => T1 * perR(1, k) / perR(1, 1);
const yr2 = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const T2bul = (T1, Sv) => { let lo = T1 * 1.0001, hi = 1e6; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (tur(T1, m) > Sv) lo = m; else hi = m; } return (lo + hi) / 2; };
const kBul = (T1, T2) => { let lo = 1, hi = 1e4; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (T2k(T1, m) < T2) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-kutlecekim-yorunge-hizalanma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yr2(tur(s.T1, s.T2), 1);
  if (k === 2) return yr2(T2k(s.T1, s.k), 1);
  if (k === 3) return yr2(Math.PI * 2 / tur(s.T1, s.T2) * 180 / Math.PI, 1);
  if (k === 4) return yr2(tur(1, s.T), 2);
  return yr2(tur(s.T, 24), 1);
};
S["fiz12-kutlecekim-yorunge-hizalanma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yr2(T2bul(s.T1, s.Sv), 2);
  if (k === 2) return yr2(kBul(s.T1, s.T2), 2);
  if (k === 3) return yr2(ilkAn(s.T1, s.T2, 2 * Math.PI, true), 2);
  if (k === 4) { let lo = 0.01, hi = 23.99; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (tur(m, 24) > s.Sv) hi = m; else lo = m; } return yr2((lo + hi) / 2, 2); }
  return yr2(tur(s.T, 1), 2);
};
S["fiz12-kutlecekim-yorunge-hizalanma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yr2(tur(s.T1, T2k(s.T1, s.k)), 2);
  if (k === 2) return yr2(ilkAn(s.T1, s.T2, s.th * Math.PI / 180, false), 2);
  if (k === 3) return yr2(kBul(s.T1, T2bul(s.T1, s.Sv)), 2);
  if (k === 4) { const GM = 10 * 6.4e6 * 6.4e6, a = perR(GM, 6.4e6 + s.h1 * 1e3) / 3600, b = perR(GM, 6.4e6 + s.h2 * 1e3) / 3600; return yr2(tur(a, b), 2); }
  return yr2(tur(24, s.T) / 24, 1);
};
S["fiz12-kutlecekim-yorunge-hizalanma-acik"] = { parts: { 0: (s) => yr2(tur(s.T1, s.T2), 2), 1: (s) => yr2(360 / tur(s.T1, s.T2), 1) } };

// --- k12-kabuk: katmanlar tek tek tartılır (Simpson, katman sınırlarında bölerek), g = G·M(r)/r² ---
const GKB = 6.67e-11;
const kbKatman = (r0, r1, rho, N = 200) => { if (r1 <= r0) return 0; const h = (r1 - r0) / N; let s = 0; for (let i = 0; i <= N; i++) { const r = r0 + i * h, wgt = i === 0 || i === N ? 1 : i % 2 ? 4 : 2; s += wgt * 4 * Math.PI * r * r * rho; } return s * h / 3; };
// katlar: [[iç, dış, ρ], ...] ; r'nin içindeki kütle
const kbM = (katlar, r) => katlar.reduce((m, [a, b, rho]) => m + kbKatman(a, Math.min(b, r), rho), 0);
const kbG = (katlar, r) => GKB * kbM(katlar, r) / (r * r);
const kbGez = (q, rc, rm, R) => [[0, q * R, rc], [q * R, R, rm]];
const kb = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-kutlecekim-kabuk-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Ms = s.g0 * 1 / GKB; return kb(GKB * Ms / Math.pow(s.n, 2), 2); } // R = 1 birim
  if (k === 2) { const L = kbGez(s.q, s.rc, s.rm, 1); return kb(kbM(L, s.q) / kbM(L, 1), 2); }
  if (k === 3) { const L = kbGez(s.q, s.rc, s.rm, 1e6); return kb(kbG(L, s.q * 1e6) / kbG(L, 1e6), 2); }
  if (k === 4) { const rho = 1000; return kb(kbG([[s.a, 1, rho]], 1) / kbG([[0, 1, rho]], 1), 3); }
  return kb(GKB * s.M1 * 1e22 / Math.pow(s.r * 1e6, 2), 2);
};
S["fiz12-kutlecekim-kabuk-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let lo = 1, hi = 100; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (s.g0 / (m * m) > s.gP) lo = m; else hi = m; } return kb((lo + hi) / 2, 2); }
  if (k === 2) { const R = s.R * 1e6; let lo = 1, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (kbG([[0, R, m]], R) < s.g) lo = m; else hi = m; } return kb((lo + hi) / 2, 0); }
  if (k === 3) { const L = kbGez(s.q, s.rc, s.rm, 1); return kb(kbM(L, 1) / (4 / 3 * Math.PI), 0); }
  if (k === 4) { const L = [[s.a, 1, 2000]]; return kb(kbG(L, s.b) / kbG(L, 1), 3); }
  return kb(GKB * (s.M1 + s.M2) * 1e24 / Math.pow(s.r * 1e7, 2), 3);
};
S["fiz12-kutlecekim-kabuk-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const R = s.R * 1e6; return kb(kbG(kbGez(s.q, s.rc, s.rm, R), R), 2); }
  if (k === 2) { const R = s.R * 1e6; return kb(kbG(kbGez(s.q, s.rc, s.rm, R), s.s * R), 2); }
  if (k === 3) { const r1 = s.r1 * 1e6, r2 = s.k * r1, Mi = Math.pow(s.v1 * 1e3, 2) * r1 / GKB, Mt = Math.pow(s.v2 * 1e3, 2) * r2 / GKB; return kb((Mt - Mi) / 1e23, 2); }
  if (k === 4) { const R = 1e6, M = kbM(kbGez(s.q, s.rc, s.rm, R), R), r = s.n * R; return kb(2 * Math.PI * r / Math.sqrt(GKB * M / r) / 3600, 2); }
  const R = s.R * 1e6; return kb(kbG([[s.a * R, R, s.rho]], R), 2);
};
S["fiz12-kutlecekim-kabuk-acik"] = { parts: {
  0: (s) => kb(kbM(kbGez(s.q, s.rc, s.rm, 1), 1) / (4 / 3 * Math.PI), 0),
  1: (s) => { const R = s.R * 1e6; return kb(kbG(kbGez(s.q, s.rc, s.rm, R), R), 2); },
  2: (s) => { const R = s.R * 1e6; return kb(kbG(kbGez(s.q, s.rc, s.rm, R), s.q * R), 2); },
} };

// --- k12-eliptik: hızlar enerji + açısal momentum korunumundan, periyot alan hızından (T = πab / (L/2)) ---
const EY_AU = 1.496e11, EY_GM = Math.pow(30e3, 2) * EY_AU, EY_YIL = 2 * Math.PI * EY_AU / 30e3;
// iki uç noktadan perihel hızı: (1/2)v_p² − GM/r_p = (1/2)(v_p r_p/r_a)² − GM/r_a
const eyVp = (GM, rp, ra) => Math.sqrt(2 * GM * (1 / rp - 1 / ra) / (1 - (rp / ra) * (rp / ra)));
const eyT = (GM, rp, ra) => { const a = (rp + ra) / 2, b = Math.sqrt(rp * ra), L = eyVp(GM, rp, ra) * rp; return Math.PI * a * b / (L / 2); };
const eyBis = (fn, hedef, lo, hi) => { const art = fn(hi) > fn(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((fn(m) < hedef) === art) lo = m; else hi = m; } return (lo + hi) / 2; };
const ey = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const eyYil = (rp, ra) => eyT(EY_GM, rp * EY_AU, ra * EY_AU) / EY_YIL;
const eyKms = (rp, ra) => eyVp(EY_GM, rp * EY_AU, ra * EY_AU) / 1000;
S["fiz12-kutlecekim-eliptik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ey(s.vp * s.rp / s.ra, 2);
  if (k === 2) return ey(eyYil(s.rp, s.ra), 2);
  if (k === 3) { const a = (s.rp + s.ra) / 2; return ey(1 - s.rp / a, 2); }
  if (k === 4) { const vp = eyKms(s.rp, s.ra), va = vp * s.rp / s.ra; return ey(vp * vp / (va * va), 2); }
  return ey(eyBis((ra) => eyYil(s.rp, ra), s.T, s.rp * 1.0001, 1000), 2);
};
S["fiz12-kutlecekim-eliptik-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ey(eyKms(s.rp, s.ra), 2);
  if (k === 2) { const a = eyBis((x) => eyYil(x * (1 - s.e), x * (1 + s.e)), s.T, 0.01, 100); return ey(a * (1 - s.e), 2); }
  if (k === 3) return ey(eyYil(s.rp, s.k * s.rp), 2);
  if (k === 4) { const vp = eyKms(s.rp, s.ra) * 1000, a = (s.rp + s.ra) / 2 * EY_AU; return ey(Math.sqrt(vp * vp - 2 * EY_GM * (1 / (s.rp * EY_AU) - 1 / a)) / 1000, 2); }
  return ey(eyBis((ra) => eyKms(s.rp, ra), s.vp, s.rp * 1.0001, 1e5), 2);
};
S["fiz12-kutlecekim-eliptik-zor"] = (s) => {
  const k = s.kurgu, GM = 4e14, rp = (6400 + (s.hp || 0)) * 1e3, ra = (6400 + (s.ha || 0)) * 1e3;
  if (k === 1) return ey(Math.sqrt(2 * EY_GM / (s.rp * EY_AU)) / (eyKms(s.rp, s.ra) * 1000), 3);
  if (k === 2) return ey(eyVp(GM, rp, ra) / 1000, 2);
  if (k === 3) return ey(eyT(GM, rp, ra) / 60, 1);
  if (k === 4) return ey(eyYil(s.rp, s.ra) / 2, 2);
  return ey(Math.sqrt(GM / ra) - eyVp(GM, rp, ra) * rp / ra, 0);
};
S["fiz12-kutlecekim-eliptik-acik"] = { parts: {
  0: (s) => ey(eyYil(s.rp, s.ra), 2),
  1: (s) => ey(eyKms(s.rp, s.ra), 2),
  2: (s) => ey(eyKms(s.rp, s.ra) * s.rp / s.ra, 2),
} };

// --- k12-hohmann: geçiş elipsinin uç hızları enerji + açısal momentumdan (eyVp), süre alan hızından (eyT/2) ---
const hmGM = 4e14, hmR = (h) => (6400 + h) * 1e3, hmVc = (GM, r) => Math.sqrt(GM / r);
const hmDv1 = (GM, r1, r2) => eyVp(GM, r1, r2) - hmVc(GM, r1);
const hmDv2 = (GM, r1, r2) => hmVc(GM, r2) - eyVp(GM, r1, r2) * r1 / r2;
const hmSun = (r) => r * EY_AU;
S["fiz12-kutlecekim-hohmann-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ey((hmR(s.h1) + hmR(s.h2)) / 2 / 1000, 0);
  if (k === 2) return ey(eyT(EY_GM, hmSun(1), hmSun(s.r2)) / 2 / EY_YIL, 2);
  if (k === 3) return ey(eyVp(EY_GM, hmSun(1), hmSun(s.r2)) / hmVc(EY_GM, hmSun(1)), 3);
  if (k === 4) return ey(hmVc(EY_GM, hmSun(s.r2)) / 1000, 2);
  const vp = eyVp(EY_GM, hmSun(1), hmSun(s.r2)); return ey(vp * 1 / s.r2 / vp, 3);
};
S["fiz12-kutlecekim-hohmann-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ey(hmDv1(hmGM, hmR(s.h1), hmR(s.h2)), 0);
  if (k === 2) return ey(hmDv2(hmGM, hmR(s.h1), hmR(s.h2)), 0);
  if (k === 3) { const t = eyT(EY_GM, hmSun(1), hmSun(s.r2)) / 2, Tp = 2 * Math.PI * hmSun(s.r2) / hmVc(EY_GM, hmSun(s.r2)); return ey(180 - 360 * t / Tp, 1); }
  if (k === 4) return ey(eyT(hmGM, hmR(s.h1), hmR(s.h2)) / 2 / 3600, 2);
  return ey(hmDv1(EY_GM, hmSun(1), hmSun(s.r2)) / 1000, 2);
};
S["fiz12-kutlecekim-hohmann-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ey(hmDv1(hmGM, hmR(s.h1), hmR(s.h2)) + hmDv2(hmGM, hmR(s.h1), hmR(s.h2)), 0);
  if (k === 2) return ey(hmDv2(EY_GM, hmSun(1), hmSun(s.r2)) / 1000, 2);
  if (k === 3) { const r1 = hmSun(s.r2), r2 = hmSun(1), va = eyVp(EY_GM, r1, r2) * r1 / r2; return ey((hmVc(EY_GM, r2) - va) / 1000, 2); }
  if (k === 4) return ey(eyBis((r2) => eyT(EY_GM, hmSun(1), hmSun(r2)) / 2 / EY_YIL, s.t, 1.0001, 1000), 2);
  const E = (r) => 0.5 * s.m * hmGM / r - hmGM * s.m / r; return ey((E(hmR(s.h2)) - E(hmR(s.h1))) / 1e9, 2);
};
S["fiz12-kutlecekim-hohmann-acik"] = { parts: {
  0: (s) => ey(hmDv1(hmGM, hmR(s.h1), hmR(s.h2)), 0),
  1: (s) => ey(hmDv2(hmGM, hmR(s.h1), hmR(s.h2)), 0),
  2: (s) => ey(eyT(hmGM, hmR(s.h1), hmR(s.h2)) / 2 / 3600, 2),
} };

// --- k12-yogunluk-periyot: yoğunluktan kütle kurulur (M = ρ·4/3·π·R³, R keyfî), periyot Kepler'in 3. yasasından,
//     dağılma sınırı ω²R = GM/R²'den; formüldeki R'nin sadeleştiği bağımsızca sınanır. ---
const ypG = 6.67e-11, ypR0 = 2.5e6;
const ypM = (rho, R) => rho * 4 / 3 * Math.PI * Math.pow(R, 3);
const ypPer = (M, r) => 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / (ypG * M));
const ypTy = (rho, n = 1, R = ypR0) => ypPer(ypM(rho, R), n * R);
const ypRhoT = (T, n = 1, R = ypR0) => (4 * Math.PI * Math.PI * Math.pow(n * R, 3) / (ypG * T * T)) / (4 / 3 * Math.PI * Math.pow(R, 3));
const ypKop = (rho, R = 7e5) => { const g = ypG * ypM(rho, R) / (R * R); return 2 * Math.PI / Math.sqrt(g / R); };
S["fiz12-kutlecekim-yogunluk-periyot-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ey(ypTy(3000 * s.k) / ypTy(3000), 2);
  if (k === 2) return ey(ypTy(2000 * s.k, 1, 3e6 * s.n) / ypTy(2000, 1, 3e6), 2);
  if (k === 3) return ey(ypTy(s.rho) / 60, 1);
  if (k === 4) return ey(ypRhoT(1000 * s.k, 1, 4e6) / ypRhoT(1000, 1, 1e6), 2);
  const rE = ypRhoT(84 * 60); return ey(ypTy(rE * s.k, 1, 1.7e6) / 60, 1);
};
S["fiz12-kutlecekim-yogunluk-periyot-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ey(ypRhoT(s.T * 60), 0);
  if (k === 2) return ey(ypRhoT(s.Th * 3600, s.n), 0);
  if (k === 3) return ey(ypKop(s.rho) / 3600, 2);
  if (k === 4) return ey(ypTy(s.rho, s.n) / 3600, 2);
  return ey(ypKop(s.p * 1e17, 1.1e4) * 1000, 2);
};
S["fiz12-kutlecekim-yogunluk-periyot-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const R = s.R * 1e3, T = s.T * 60, M = ypRhoT(T, 1, R) * 4 / 3 * Math.PI * Math.pow(R, 3); return ey(M / 1e24, 2); }
  if (k === 2) return ey(ypRhoT(s.Th * 3600, (s.R + s.h) / s.R, s.R * 1e3), 0);
  if (k === 3) { const R = 6e7, M = ypM(s.rho, R), g = ypG * M / (R * R), w = 2 * Math.PI / (s.Td * 3600); return ey(100 * w * w * R / g, 2); }
  if (k === 4) return ey(ypPer(s.m, s.n) / ypPer(1, 1), 2);
  { const R = s.R * 1e3, v = 2 * Math.PI * R / (s.T * 60); return ey(v * v / R, 2); }
};
S["fiz12-kutlecekim-yogunluk-periyot-acik"] = { parts: {
  0: (s) => ey(ypRhoT(s.T * 60, 1, s.R * 1e3), 0),
  1: (s) => { const R = s.R * 1e3, M = ypRhoT(s.T * 60, 1, R) * ypM(1, R); return ey(ypG * M / (R * R), 2); },
  2: (s) => ey(ypTy(ypRhoT(s.T * 60), 2) / 60, 0),
} };

// --- k12-roche: kütleler özkütleden kurulur; uydunun yüzeyindeki gelgit ivmesi ile öz çekimin (ya da iki kürenin
//     birbirini çekmesinin) eşit olduğu uzaklık ikiye bölmeyle bulunur; periyot Kepler'den. ---
const rcG = 6.67e-11, rcV = (rho, r) => rho * 4 / 3 * Math.PI * Math.pow(r, 3);
const rcBis = (fn, a, b) => { let fa = fn(a); for (let i = 0; i < 300; i++) { const m = (a + b) / 2, fm = fn(m); if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const rcr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
// katı uydu: yüzeyde 2GMr/d³ = Gm/r² olduğu d
const rcD = (rg, ru, R) => { const M = rcV(rg, R), r = 1000, m = rcV(ru, r); return rcBis((d) => 2 * rcG * M * r / Math.pow(d, 3) - rcG * m / (r * r), R * 1e-3, R * 1e3); };
// iki küre: k·GMm·(2r)/d³ = Gm²/(2r)² (k = 2 gelgit, k = 3 gelgit + merkezkaç)
const rcIki = (Mm, r, k) => rcBis((d) => k * Mm * 2 * r / Math.pow(d, 3) - 1 / Math.pow(2 * r, 2), r * 1e-2, r * 1e6);
const rcPer = (rg, ru) => { const R = 1e6, d = rcD(rg, ru, R), M = rcV(rg, R); return 2 * Math.PI * Math.sqrt(Math.pow(d, 3) / (rcG * M)); };
S["fiz12-kutlecekim-roche-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rcr(rcD(s.rg, s.ru, s.R), 0);
  if (k === 2) return rcr(rcBis((ru) => rcD(s.rg, ru, 1) - s.n, 1e5, 1), 0);
  if (k === 3) return rcr(rcD(3000, 100, 1) / rcD(3000, 100 * s.k, 1), 2);
  if (k === 4) { const r = 1, m = 1, M = s.Mm, d = s.n; return rcr((2 * rcG * M * r / Math.pow(d, 3)) / (rcG * m / (r * r)), 2); }
  return rcr(2.44 * s.R * Math.cbrt(s.k), 0);
};
S["fiz12-kutlecekim-roche-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rcr(rcBis((ru) => rcD(s.rg, ru, 1) - s.n, 1e5, 1e-3), 0);
  if (k === 2) return rcr(rcIki(s.Mm, s.r, 2), 0);
  if (k === 3) return rcr(s.m / rcD(s.rg, s.ru, 1), 2);
  if (k === 4) return rcr(rcPer(3000, s.ru) / 3600, 2);
  return rcr(rcD(s.rg, s.ru, s.R), 0);
};
S["fiz12-kutlecekim-roche-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rcr(rcBis((rg) => rcD(rg, s.ru, 1) - s.n, 1e-3, 1e7), 0);
  if (k === 2) return rcr(rcIki(s.Mm, s.r, 3), 0);
  if (k === 3) return rcr(rcBis((ru) => rcPer(5000, ru) - s.T * 3600, 1e5, 1), 0);
  if (k === 4) { const GM = s.M * 1.33e20, d = s.d * 1000; return rcr(GM / Math.pow(d - 2, 2) - GM / (d * d), 0); }
  { const r = s.r, m = 1, M = s.Mm; return rcr(rcBis((d) => 2 * M * r / Math.pow(d, 3) - m / (r * r), r * 1e-2, r * 1e6), 0); }
};
S["fiz12-kutlecekim-roche-acik"] = { parts: {
  0: (s) => rcr(rcD(s.rg, s.ru, s.R), 0),
  1: (s) => rcr(rcPer(s.rg, s.ru) / 3600, 2),
  2: (s) => rcr(rcBis((ru) => rcD(s.rg, ru, 1) - 2, 1e5, 1e-3), 0),
} };

// --- k12-uzay-asansoru: dönen çerçevede görünür çekim; yerdurağan yarıçap ikiye bölmeyle; bırakılan cismin yörüngesi
//     açısal momentum + enerji korunumundan (ikinci dereceden denklem), vis-viva kullanılmadan. ---
const uaGM = 4e14, uaW = 7.3e-5, uaPi = 3.14;
const uar = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const uaBis = (fn, a, b) => { let fa = fn(a); for (let i = 0; i < 300; i++) { const m = (a + b) / 2, fm = fn(m); if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const uaGef = (GM, w, r) => GM / (r * r) - w * w * r; // m/s², r metre
const uaRg = (GM, w) => uaBis((r) => uaGef(GM, w, r), 1e5, 1e12);
// teğet hızla r0'dan bırakılan cismin öbür uç noktası: L = r0·v, E = v²/2 − GM/r0; uçta L²/(2r²) − GM/r = E
const uaUc = (GM, r0, v) => { const L = r0 * v, E = v * v / 2 - GM / r0; const A = E, B = GM, C = -L * L / 2; // A r² + B r + C = 0
  const D = Math.sqrt(B * B - 4 * A * C), k1 = (-B + D) / (2 * A), k2 = (-B - D) / (2 * A); const ks = [k1, k2].filter((x) => x > 0); return ks.reduce((p, q) => (Math.abs(q - r0) > Math.abs(p - r0) ? q : p)); };
const uaGez = (j) => [[4e14, 7.3e-5, 6400], [4.3e13, 7.1e-5, 3400], [1.27e17, 1.76e-4, 71500]][j - 1];
S["fiz12-kutlecekim-uzay-asansoru-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return uar(s.m * uaGef(uaGM, uaW, s.r * 1000), 0);
  if (k === 2) { const [GM, w] = uaGez(s.j); return uar(uaRg(GM, w) / 1000, 0); }
  if (k === 3) return uar(uaW * s.r * 1000 / 1000, 2);
  if (k === 4) return uar(-s.M * uaGef(uaGM, uaW, s.r * 1000), 0);
  { const r = s.r * 1000, g = uaGM / (r * r); return uar(100 * (g - uaGef(uaGM, uaW, r)) / g, 1); }
};
S["fiz12-kutlecekim-uzay-asansoru-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const R = s.R * 1000, GM = s.g0 * R * R, w = 2 * uaPi / (s.T * 3600); return uar((uaRg(GM, w) - R) / 1000, 0); }
  if (k === 2) return uar((Math.round(uaRg(uaGM, uaW) / 1000) - 6400) / s.v, 0);
  if (k === 3) { const [GM, w] = uaGez(s.j); return uar(uaBis((r) => 0.5 * w * w * r * r - GM / r, 1e5, 1e12) / 1000, 0); }
  if (k === 4) { const r = s.r * 1000; return uar(uaW * r / Math.sqrt(uaGM / r), 2); }
  { const R = 6.4e6, GM = 10 * R * R, w = 2 * uaPi / (s.T * 3600), r = s.n * R; return uar(uaGef(GM, w, r) / 10, 3); }
};
S["fiz12-kutlecekim-uzay-asansoru-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) { const r = s.r * 1000; return uar(uaUc(uaGM, r, uaW * r) / 1000, 0); }
  if (k === 3) { const r = s.r * 1000, w = Math.sqrt((uaGM / (r * r) - s.N / s.m) / r); return uar(w * 1e5, 2); }
  if (k === 4) { const r1 = s.r1 * 1000, rc = s.rc * 1000; return uar(s.m * uaGef(uaGM, uaW, r1) / -uaGef(uaGM, uaW, rc), 0); }
  { const R = s.R * 1000, GM = s.g0 * R * R, w = uaBis((w) => uaGef(GM, w, R), 1e-6, 1); return uar(2 * uaPi / w / 60, 1); }
};
S["fiz12-kutlecekim-uzay-asansoru-acik"] = { parts: {
  0: (s) => uar(uaRg(uaGM, uaW) / 1000, 0),
  1: (s) => uar(s.m * uaGef(uaGM, uaW, s.r * 1000), 1),
  2: (s) => uar(uaW * s.r, 2),
} };

// --- k12-tutulma: gölgede kalma, yörünge üzerinde açı taranarak (sayısal) bulunur; gölge silindiri ya da tam gölge
//     konisi geometrik olarak (benzer üçgenler yerine teğet doğru kesişimiyle) kurulur. ---
const tuGM = 4e14, tuPi = 3.14, tuR = 6400;
const tuRn = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const tuD = (d) => d * Math.PI / 180;
// gölgedeki pay: yörünge açısı φ taranır; Güneş yönü (−cosβ, 0, sinβ)... ışınlar +x yönünde ilerler, gölge +x tarafında
const tuPay = (r, beta, R = tuR) => { const N = 240000, cb = Math.cos(tuD(beta)), sb = Math.sin(tuD(beta)); let n = 0;
  for (let i = 0; i < N; i++) { const p = 2 * Math.PI * (i + 0.5) / N, x = r * Math.cos(p), y = r * Math.sin(p);
    const s = x * cb, d2 = x * x + y * y - s * s; if (s > 0 && d2 < R * R) n++; }
  return n / N; };
const tuT = (rkm) => 2 * tuPi * Math.sqrt(Math.pow(rkm * 1000, 3) / tuGM) / 60; // dk
const tuTh = (j) => [12800, 9051, 7390][j - 1];
// tam gölge yarıçapı: Güneş (−d, Rs) ile Dünya (0, R) üst kenarlarından geçen doğrunun x = r'deki yüksekliği
const tuUm = (rkm) => { const d = 1.5e8, Rs = 696000, R = tuR, eg = (R - Rs) / d; return R + eg * rkm; };
S["fiz12-kutlecekim-tutulma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return tuRn(s.T * tuPay(tuTh(s.j), 0), 0);
  if (k === 2) return tuRn(100 * tuPay(tuTh(s.j), 0), 1);
  if (k === 3) { const th = tuR / s.r; return tuRn(s.T * 2 * th / (2 * tuPi), 0); } // küçük açı yaklaşımı (sorudaki gibi)
  if (k === 4) { const r = tuR / Math.sin(Math.PI / s.k); return tuRn(r - tuR, 0); }
  return tuRn(1440 / s.T * s.T * tuPay(tuTh(s.j), 0), 0);
};
S["fiz12-kutlecekim-tutulma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const r = tuTh(s.j); return tuRn(tuT(r) * tuPay(r, 0), 1); }
  if (k === 2) return tuRn(s.P * s.T * tuPay(tuTh(s.j), 0) / 60, 0);
  if (k === 3) return tuRn(tuT(s.ra) * tuPay(s.ra, 0) / (tuT(s.rb) * tuPay(s.rb, 0)), 2);
  if (k === 4) { let lo = 0, hi = 90; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (s.r * Math.sin(tuD(m)) < tuR) lo = m; else hi = m; } return tuRn(lo, 1); }
  { const r = tuR / Math.sin(Math.PI / s.k); return tuRn(tuT(r), 1); }
};
S["fiz12-kutlecekim-tutulma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return tuRn(1436 * tuPay(42200, s.b), 0);
  if (k === 2) { const bm = Math.asin(tuR / s.r), e = tuD(23.44); let n = 0; while (Math.abs(Math.asin(Math.sin(e) * Math.sin(2 * Math.PI * (n + 1e-4) / 365))) < bm) n += 1e-4; return tuRn(2 * n, 0); }
  if (k === 3) { const r = tuTh(s.j), E = s.P * tuT(r) * tuPay(r, 0) / 60; return tuRn(E / (s.D / 100), 0); }
  if (k === 4) return tuRn(tuUm(s.r), 0);
  { const Ru = tuUm(s.r), yol = 2 * Ru - 2 * 1737; return tuRn(yol / s.v / 60, 0); }
};
S["fiz12-kutlecekim-tutulma-acik"] = { parts: {
  0: (s) => tuRn(tuT(tuTh(s.j)), 1),
  1: (s) => { const r = tuTh(s.j); return tuRn(tuT(r) * tuPay(r, 0), 1); },
  2: (s) => tuRn(100 * tuPay(tuTh(s.j), 0), 1),
} };

// k12-derinlik-g: gezegen ince kabuklara bölünür; r noktasındaki çekim, yalnız r'nin içindeki kabukların kütlesinden
// (kabuk teoremi) sayısal toplamla bulunur: g(r) = G·ΣΔM/r². İş ve oranlar bu sayısal g(r) ile hesaplanır.
const dgR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const dgIc = (r, R, rho = (rr) => 1, N = 400) => { let M = 0, Mt = 0; const h = R / N; for (let i = 0; i < N; i++) { const a = i * h, b = a + h, p = rho((a + b) / 2), dm = (4 / 3) * Math.PI * (b * b * b - a * a * a) * p; Mt += dm; if (b <= r) M += dm; else if (a < r) M += (4 / 3) * Math.PI * (r * r * r - a * a * a) * p; } return { M, Mt }; };
const dgOran = (r, R, rho) => { const q = dgIc(r, R, rho); return (q.M / (r * r)) / (q.Mt / (R * R)); }; // g(r)/g(R)
const dgCek = (r, R, g0) => g0 * dgOran(r, R); // düzgün
S["fiz12-kutlecekim-derinlik-g-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dgR(dgCek(6400 - s.d, 6400, 10), 2);
  if (k === 2) return dgR(s.m * dgCek(6400 - s.d, 6400, 10), 0);
  if (k === 3) { let lo = 0, hi = 6400; for (let i = 0; i < 60; i++) { const d = (lo + hi) / 2; if (dgOran(6400 - d, 6400) > s.p) lo = d; else hi = d; } return dgR(lo, 0); }
  if (k === 4) { const gd = dgCek(6400 - s.d, 6400, 1), gh = Math.pow(6400 / (6400 + s.d), 2); return dgR(gd / gh, 3); }
  { const g0 = (6.67e-11 * s.M) / Math.pow(s.R * 1000, 2); return dgR(dgCek(s.fr * s.R, s.R, g0), 2); }
};
S["fiz12-kutlecekim-derinlik-g-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dgR(dgCek(1740 - s.d, 1740, 1.62), 2);
  if (k === 2) { let lo = s.d * 1.001, hi = 1e6; for (let i = 0; i < 100; i++) { const R = (lo + hi) / 2; if (dgCek(R - s.d, R, s.g0) < s.g) lo = R; else hi = R; } return dgR(lo, 0); }
  if (k === 3) { const T = 1 / Math.sqrt(dgOran(6400 - s.d, 6400)); return dgR(86400 - 86400 / T, 0); } // gerçek günde saatin saydığı 86400/T saniyedir
  if (k === 4) return dgR(s.m * (10 - dgCek(6400 - s.d, 6400, 10)), 2);
  { const q = dgIc(s.fr, 1); return dgR((100 * q.M) / q.Mt, 1); }
};
S["fiz12-kutlecekim-derinlik-g-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dgR(dgOran(0.5, 1, (rr) => (rr < 0.5 ? s.k : 1)), 2);
  if (k === 2) { let lo = 0, hi = 6400; for (let i = 0; i < 80; i++) { const d = (lo + hi) / 2; const kay = 86400 * (1 - Math.sqrt(dgOran(6400 - d, 6400))); if (kay < s.D) lo = d; else hi = d; } return dgR(lo, 1); }
  if (k === 3) { const N = 4000, R = 6400, a = R - s.d, h = (R - a) / N; let W = 0; for (let i = 0; i < N; i++) { const r = a + (i + 0.5) * h; W += s.m * 10 * (r / R) * h * 1000; } return dgR(W / 1e6, 2); }
  if (k === 4) return dgR((dgOran(s.R1 - s.d, s.R1) * s.R1) / (dgOran(s.R2 - s.d, s.R2) * s.R2), 2); // aynı yoğunlukta g(R) ∝ R
  { let lo = s.d2 * 1.001, hi = 1e6; for (let i = 0; i < 100; i++) { const R = (lo + hi) / 2; if (dgOran(R - s.d1, R) / dgOran(R - s.d2, R) > s.g1 / s.g2) lo = R; else hi = R; } return dgR(lo, 0); }
};
S["fiz12-kutlecekim-derinlik-g-acik"] = { parts: {
  0: (s) => dgR(dgCek(6400 - s.d, 6400, 10), 2),
  1: (s) => dgR(s.m * dgCek(6400 - s.d, 6400, 10), 0),
  2: (s) => { const q = dgIc(6400 - s.d, 6400); return dgR((100 * q.M) / q.Mt, 1); },
} };

// k12-sistem-enerjisi: ayırma işleri, kütleyi sonsuza götüren yol boyunca çekim kuvvetinin sayısal integraliyle (Simpson,
// s = t/(1 − t) dönüşümü) bulunur; serbest bırakılan kütlelerin hızları hareket denklemi adım adım çözülerek bulunur.
const seR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const seGk = 6.67e-11;
const seIs = (p, m, digerler) => { // p: [x, y]; digerler: [[x, y, M], ...] → m'yi sonsuza götürme işi (J)
  let cx = 0, cy = 0; digerler.forEach((q) => { cx += q[0]; cy += q[1]; }); cx /= digerler.length; cy /= digerler.length;
  let ux = p[0] - cx, uy = p[1] - cy, l = Math.hypot(ux, uy); if (l < 1e-12) { ux = 0; uy = -1; l = 1; } ux /= l; uy /= l;
  const g = (t) => { if (t >= 1) return 0; const s = t / (1 - t), x = p[0] + s * ux, y = p[1] + s * uy; let F = 0; digerler.forEach(([qx, qy, M]) => { const dx = qx - x, dy = qy - y, r = Math.hypot(dx, dy); F -= (seGk * M * m * (dx * ux + dy * uy)) / (r * r * r); }); return F / ((1 - t) * (1 - t)); };
  const N = 20000, h = 1 / N; let S2 = g(0) + g(1 - 1e-12); for (let i = 1; i < N; i++) S2 += (i % 2 ? 4 : 2) * g(i * h); return (S2 * h) / 3;
};
const seBag = (K) => { let W = 0; const L = K.slice(); while (L.length > 1) { const [x, y, m] = L.pop(); W += seIs([x, y], m, L); } return W; }; // [[x, y, m]] → |U|
const seIkiCisim = (m1, m2, r1, r2) => { // durgun bırakılır; uzaklık r2 olunca m1'in hızı
  let x1 = 0, x2 = r1, v1 = 0, v2 = 0; const T = Math.sqrt((r1 * r1 * r1) / (seGk * (m1 + m2))), dt = T / 4e5;
  for (let i = 0; i < 4e7; i++) { const d = x2 - x1, F = (seGk * m1 * m2) / (d * d); v1 += (F / m1) * dt; v2 -= (F / m2) * dt; const n1 = x1 + v1 * dt, n2 = x2 + v2 * dt; if (n2 - n1 <= r2) { const fr = (d - r2) / (d - (n2 - n1)); return Math.abs(v1) * 1 + 0 * fr; } x1 = n1; x2 = n2; }
  return NaN;
};
S["fiz12-kutlecekim-sistem-enerjisi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return seR(seBag([[0, 0, s.m1], [s.r, 0, s.m2]]) * 1e9, 1);
  if (k === 2) return seR(((seGk * s.m1 * s.m2) / (s.r * s.r)) * 1e9, 1);
  if (k === 3) return seR((seBag([[0, 0, s.m1], [s.r, 0, s.m2]]) - seBag([[0, 0, s.m1], [s.n * s.r, 0, s.m2]])) * 1e9, 1);
  if (k === 4) return seR(seBag([[0, 0, s.m], [s.a, 0, s.m], [s.a / 2, (s.a * Math.sqrt(3)) / 2, s.m]]) * 1e9, 1);
  return seR(seBag([[0, 0, s.m], [s.r, 0, s.m], [2 * s.r, 0, s.m]]) * 1e9, 1);
};
const seKare = (m, a) => [[0, 0, m], [a, 0, m], [a, a, m], [0, a, m]];
const seUcgen = (m, a) => [[0, 0, m], [a, 0, m], [a / 2, (a * Math.sqrt(3)) / 2, m]];
S["fiz12-kutlecekim-sistem-enerjisi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return seR(seBag(seKare(s.m, s.a)) * 1e9, 1);
  if (k === 2) return seR(seIs([s.a / 2, (s.a * Math.sqrt(3)) / 2], s.m, [[0, 0, s.m], [s.a, 0, s.m]]) * 1e9, 1);
  if (k === 3) return seR(seIs([s.d, 0], s.m, [[0, 0, s.M], [2 * s.d, 0, s.M]]) * 1e9, 1);
  if (k === 4) { let lo = 0.01, hi = 100; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (seBag(seUcgen(s.m, md)) * 1e9 > s.E) lo = md; else hi = md; } return seR((lo + hi) / 2, 2); }
  return seR((seBag(seUcgen(s.m, s.a)) - seBag(seUcgen(s.m, s.n * s.a))) * 1e9, 1);
};
S["fiz12-kutlecekim-sistem-enerjisi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return seR(seIkiCisim(s.m, s.m, s.r1, s.r2) * 1e6, 1);
  if (k === 2) return seR(seIkiCisim(s.m1, s.m2, s.r1, s.r2) * 1e6, 1);
  if (k === 3) { const c = [s.a / 2, s.a / (2 * Math.sqrt(3))]; const W = seIs(c, 1, seUcgen(s.M, s.a)); return seR(Math.sqrt(2 * W) * 1e6, 1); }
  if (k === 4) return seR(seIs([0, s.a], s.m, seKare(s.m, s.a).slice(0, 3)) * 1e9, 1);
  { // orta dikme boyunca hareket denklemi
    let y = s.y, v = 0; const T = Math.sqrt(Math.pow(s.d * s.d + s.y * s.y, 1.5) / (seGk * s.M)), dt = T / 2e5;
    for (let i = 0; i < 4e7; i++) { const a = (-2 * seGk * s.M * y) / Math.pow(s.d * s.d + y * y, 1.5); v += a * dt; const ny = y + v * dt; if (ny <= 0) return seR(Math.abs(v) * 1e6, 1); y = ny; }
    return NaN;
  }
};
S["fiz12-kutlecekim-sistem-enerjisi-acik"] = { parts: {
  0: (s) => { const K = seUcgen(s.m, s.a), [x, y] = K[2]; let Fx = 0, Fy = 0; K.slice(0, 2).forEach(([qx, qy, M]) => { const dx = qx - x, dy = qy - y, r = Math.hypot(dx, dy); Fx += (seGk * M * s.m * dx) / (r * r * r); Fy += (seGk * M * s.m * dy) / (r * r * r); }); return seR(Math.hypot(Fx, Fy) * 1e9, 1); },
  1: (s) => seR(seBag(seUcgen(s.m, s.a)) * 1e9, 1),
  2: (s) => seR((seBag(seUcgen(s.m, s.a)) - seBag(seUcgen(s.m, 2 * s.a))) * 1e9, 1),
} };

// k12-uzaktan-dusme: cisim, ivmesi a(r) = −g₀R²/r² olan alanda küçük adımlarla (RK4, r ve v) düşürülür ya da fırlatılır;
// istenen uzaklığa varıştaki hız okunur. Ters sorular ikiye bölme ile, iş sayısal integrasyonla bulunur.
const dsGeo = (s) => [[1600, 1.6], [3200, 4], [6400, 10], [2400, 2.5]][s.p - 1];
const dsV2 = (g0, R, r0, v0, rH) => { // v0 başlangıç hızı; rH'ye varıştaki v² (ln r üzerinden RK4: d(v²)/d(ln r) = −2GM/r)
  const GM = g0 * R * R, f = (q) => -2 * GM / Math.exp(q), n = 6000, q0 = Math.log(r0), dq = (Math.log(rH) - q0) / n; let v2 = v0 * v0;
  for (let i = 0; i < n; i++) { const q = q0 + i * dq; v2 += dq / 6 * (f(q) + 4 * f(q + dq / 2) + f(q + dq)); }
  return v2;
};
const dsHiz = (g0, R, r0, v0, rH) => Math.sqrt(Math.max(dsV2(g0, R, r0, v0, rH), 0));
const dsIs = (m, g0, R, r1, r2) => { const n = 4000, dr = (r2 - r1) / n; let w = 0; for (let i = 0; i < n; i++) { const a = r1 + i * dr, b = a + dr / 2, c = a + dr; w += dr / 6 * (m * g0 * R * R / (a * a) + 4 * m * g0 * R * R / (b * b) + m * g0 * R * R / (c * c)); } return w; };
const dsBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if (fn(lo) * fn(md) <= 0) hi = md; else lo = md; } return (lo + hi) / 2; };
S["fiz12-kutlecekim-uzaktan-dusme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 3) { const R3 = s.R * 1000, h = s.h * 1000; return r(dsHiz(10, R3, R3 + h, 0, R3) / Math.sqrt(2 * 10 * h), 3); }
  const [Rk, g0] = dsGeo(s), R = Rk * 1000;
  if (k === 1) return r(dsHiz(g0, R, s.n * R, 0, R) / 1000, 2);
  if (k === 2) return r(dsHiz(g0, R, 1e6 * R, 0, R) / 1000, 2);
  if (k === 4) return r(0.5 * s.m * dsHiz(g0, R, s.n * R, 0, R) ** 2 / 1e6, 1);
  return r(dsHiz(g0, R, s.n1 * R, 0, s.n2 * R) / 1000, 2);
};
S["fiz12-kutlecekim-uzaktan-dusme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 2) { const R = s.R * 1000, h = s.h * 1000; return r(100 * (Math.sqrt(2 * 10 * h) / dsHiz(10, R, R + h, 0, R) - 1), 1); }
  if (k === 3) { const a = [[1600, 1.6], [3200, 4], [6400, 10], [2400, 2.5]], [R1, g1] = a[s.p1 - 1], [R2, g2] = a[s.p2 - 1]; return r(dsHiz(g1, R1 * 1000, 2 * R1 * 1000, 0, R1 * 1000) / dsHiz(g2, R2 * 1000, 2 * R2 * 1000, 0, R2 * 1000), 2); }
  if (k === 5) return r(dsHiz(10, 6.4e6, s.n * 6.4e6, 0, 6.4e6) / dsHiz(10, 6.4e6, 1e7 * 6.4e6, 0, 6.4e6), 3);
  const [Rk, g0] = dsGeo(s), R = Rk * 1000;
  if (k === 1) return Math.round(dsBol((h) => dsHiz(g0, R, R + h * 1000, 0, R) / 1000 - s.v, 1e-6, 1e6));
  return r(dsHiz(g0, R, R, s.v0 * 1000, s.n * R) / 1000, 2);
};
S["fiz12-kutlecekim-uzaktan-dusme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { const R = 6.4e6, v1 = dsHiz(10, R, R * (1 + s.a), 0, R), v2 = dsHiz(10, R, R * (1 + s.b), 0, R); return r(v1 / v2, 3); }
  const [Rk, g0] = dsGeo(s), R = Rk * 1000;
  if (k === 1) return r(dsHiz(g0, R, (1 + s.k) * R, 0, (1 + s.k / 2) * R) / 1000, 2);
  if (k === 2) return r((s.m * g0 * s.k * R - dsIs(s.m, g0, R, R, (1 + s.k) * R)) / 1e6, 1);
  if (k === 3) return r(dsBol((v0) => dsV2(g0, R, R, v0, (1 + s.k) * R), 1e-6, 1e6) / 1000, 2);
  return r(dsHiz(g0, R, 1e6 * R, s.u * 1000, R) / 1000, 2);
};
S["fiz12-kutlecekim-uzaktan-dusme-acik"] = { parts: {
  0: (s) => { const [Rk, g0] = dsGeo(s), R = Rk * 1000; return r(dsHiz(g0, R, (1 + s.k) * R, 0, R) / 1000, 2); },
  1: (s) => { const [Rk, g0] = dsGeo(s), R = Rk * 1000; return r(Math.sqrt(2 * g0 * s.k * R) / 1000, 2); },
  2: (s) => { const [Rk, g0] = dsGeo(s), R = Rk * 1000; return r(dsHiz(g0, R, 1e6 * R, 0, R) / 1000, 2); },
} };

// k12-galaksi-donme: SI birimleriyle. İç kütle, dolanma süresinden Kepler'in 3. yasasıyla (M = 4π²r³/(GT²), T = 2πr/v) bulunur;
// yoğunluk M(r)'nin sayısal türevinden, çekirdek periyodu düzgün kürenin içindeki ivmeden (a = GM_R·r/R³), tur bindirme açıların
// zamanla ilerletilmesi ve ikiye bölmeyle bulunur.
const gxG = 6.67e-11, gxMyr = 3.15e13;
const gxMic = (vk, r20) => { const v = vk * 1000, r = r20 * 1e20, T = 2 * Math.PI * r / v; return 4 * Math.PI * Math.PI * r * r * r / (gxG * T * T); }; // kg
const gxHiz = (M, r) => Math.sqrt(gxG * M / r); // m/s
const gxBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
S["fiz12-kutlecekim-galaksi-donme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(gxMic(s.v, s.r) / 1e41, 2);
  if (k === 2) return Math.round(2 * Math.PI * s.r * 1e20 / (s.v * 1000) / gxMyr);
  if (k === 3) { const M = gxMic(s.v, 1); return Math.round(gxHiz(M, s.k * 1e20) / 1000); }
  if (k === 4) return r(gxMic(200, s.r2) / gxMic(200, s.r1), 2);
  return Math.round(gxBol((v) => gxMic(v, s.r) / 1e41 - s.M, 1, 1e5));
};
S["fiz12-kutlecekim-galaksi-donme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(gxBol((rr) => gxMic(s.v, rr) / 1e41 - s.M, 1e-4, 1e4), 2);
  if (k === 2) return Math.round(100 * (gxMic(s.v, s.r) - s.Mv * 1e41) / gxMic(s.v, s.r));
  if (k === 3) { const rr = s.r * 1e20, T = s.T * gxMyr; return r(4 * Math.PI * Math.PI * rr * rr * rr / (gxG * T * T) / 1e41, 2); }
  if (k === 4) return r((gxMic(s.v, s.r2) - gxMic(s.v, s.r1)) / 1e41, 2);
  return r(s.v * 1000 / gxHiz(s.Mv * 1e41, s.r * 1e20), 2);
};
S["fiz12-kutlecekim-galaksi-donme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const h = 1e-4, M = (x) => gxMic(s.v, x), dM = (M(s.r + h) - M(s.r - h)) / (2 * h * 1e20), rr = s.r * 1e20; return r(dM / (4 * Math.PI * rr * rr) / 1e-21, 2); }
  if (k === 2) { const R = s.Rc * 1e20, MR = gxMic(s.vc, s.Rc), rin = s.q * R, a = gxG * MR * rin / (R * R * R), w = Math.sqrt(a / rin); return Math.round(2 * Math.PI / w / gxMyr); }
  if (k === 3) { const w1 = s.v * 1000 / (s.r1 * 1e20), w2 = s.v * 1000 / (s.r2 * 1e20); return Math.round(gxBol((t) => (w1 - w2) * t - 2 * Math.PI, 0, 1e20) / gxMyr); }
  if (k === 4) { const a = s.a * 1.5e11, T = s.T * 3.15e7; return r(4 * Math.PI * Math.PI * a * a * a / (gxG * T * T) / 2e30 / 1e6, 2); }
  return r((gxMic(s.v2, s.r2) - gxMic(s.v1, s.r1)) / 1e41, 2);
};
S["fiz12-kutlecekim-galaksi-donme-acik"] = { parts: {
  0: (s) => r(gxMic(s.v, s.r) / 1e41, 2),
  1: (s) => Math.round(2 * Math.PI * s.r * 1e20 / (s.v * 1000) / gxMyr),
  2: (s) => Math.round(gxHiz(gxMic(s.v, s.r), 2 * s.r * 1e20) / 1000),
} };

// k12-hill-kuresi: Hill yarıçapı, "orada dolanan bir uydunun periyodu gezegenin yılının 1/√3'ü olur" koşulundan
// ikiye bölmeyle bulunur (T_uydu = 2π√(r³/(Gm)), T_gezegen = 2π√(a³/(GM))). SI birimleri; M⊕ = 2·10³⁰/333 000 kg.
const hlG = 6.67e-11, hlMs = 2e30, hlME = 2e30 / 333000, hlAU = 1.5e11;
const hlR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const hlBol = (fn, lo, hi) => { for (let i = 0; i < 300; i++) { const m = Math.sqrt(lo * hi); if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return Math.sqrt(lo * hi); };
const hlPer = (r, M) => 2 * Math.PI * Math.sqrt(r * r * r / (hlG * M));
const hlHill = (a, m, M) => { const T = hlPer(a, M) / Math.sqrt(3); return hlBol((r) => hlPer(r, m) - T, a * 1e-9, a); }; // m
const hlPl = { 1: [0.72, 0.815, 6050], 2: [1, 1, 6370], 3: [1.52, 0.107, 3390], 4: [5.2, 318, 69900] };
S["fiz12-kutlecekim-hill-kuresi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [a, m] = hlPl[s.i]; return hlR(hlHill(a * hlAU, m * hlME, hlMs) / 1e9, 2); }
  if (k === 2) return hlR(hlHill(hlAU, s.k * hlME, hlMs) / hlHill(hlAU, hlME, hlMs), 2);
  if (k === 3) { const d = [3.84, 4.2, 6.7][s.j - 1] * 1e8, q = [0.0123, 0.0004, 0.00004][s.j - 1]; return hlR(hlHill(d, q, 1) / 1e6, 1); }
  if (k === 4) return hlR(s.T / Math.sqrt(3), 1);
  return hlR(100 * s.d * 1e8 / hlHill(hlAU, hlME, hlMs), 1);
};
S["fiz12-kutlecekim-hill-kuresi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = [1, 9.5, 30][s.j - 1] * hlAU, r = [1.5, 65, 116][s.j - 1] * 1e9; return hlR(hlBol((m) => hlHill(a, m * hlME, hlMs) - r, 1e-6, 1e8), 2); }
  if (k === 2) return hlR(hlBol((a) => hlHill(a * hlAU, s.m * hlME, hlMs) - s.r * 1e9, 1e-3, 1e4), 2);
  if (k === 3) { const [a, m] = hlPl[s.i]; return hlR(hlHill(a * hlAU, m * hlME, hlMs) / 2 / 1e9, 2); }
  if (k === 4) { const [a, m, R] = hlPl[s.j]; return Math.round(hlHill(a * hlAU, m * hlME, hlMs) / (R * 1000)); }
  { const a = [1, 1.52, 5.2][s.j - 1], m = [1, 0.107, 318][s.j - 1]; return hlR(s.q * hlHill(a * hlAU, m * hlME, hlMs) / 1e6, 1); }
};
S["fiz12-kutlecekim-hill-kuresi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hlR(hlHill(s.a * hlAU, s.m * hlME, s.Ms * hlMs) / 1e9, 2);
  if (k === 2) { const rH = hlHill(hlAU, hlME, hlMs), Tp = s.T * 86400, Th = Tp / Math.sqrt(3), m = 4 * Math.PI * Math.PI * rH * rH * rH / (hlG * Th * Th); return hlR(hlPer(s.q * rH, m) / 86400, 1); }
  if (k === 3) { const d = s.d * 1e8, t = s.t * 86400, m = 4 * Math.PI * Math.PI * d * d * d / (hlG * t * t); return hlR(hlHill(s.a * hlAU, m, hlMs) / 1e9, 2); }
  if (k === 4) { const a1 = hlBol((a) => hlPer(a, hlMs) - 1e7, 1e3, 1e15), a2 = hlBol((a) => hlPer(a, hlMs) - s.k * 1e7, 1e3, 1e15); return hlR(hlHill(a2, hlME, hlMs) / hlHill(a1, hlME, hlMs), 2); }
  { const m = 4 / 3 * Math.PI * Math.pow(s.R * 1000, 3) * s.rho; return Math.round(hlHill(s.a * hlAU, m, hlMs) / 1000); }
};
S["fiz12-kutlecekim-hill-kuresi-acik"] = { parts: {
  0: (s) => { const [a, m] = hlPl[s.i]; return hlR(hlHill(a * hlAU, m * hlME, hlMs) / 1e9, 2); },
  1: (s) => { const [a, m] = hlPl[s.i]; return hlR(hlHill(a * hlAU, m * hlME, hlMs) / 2e9, 2); },
  2: (s) => { const a = hlPl[s.i][0]; return hlR(365 * Math.pow(a, 1.5) / Math.sqrt(3), 1); },
} };

module.exports = S;
