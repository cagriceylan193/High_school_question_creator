// Bağımsız çözümler: questions/fizik-12-dalga.js (#222).
// Doppler: dalga tepeleri zaman adımlarıyla izlenir. Kaynak T = 1/f aralıklarla tepe yayar; ardışık iki tepenin gözlemciye
// varış zamanları arasındaki fark ölçülen periyottur (gözlemci ve kaynak sabit hızla hareket eder, ses hızı 340 m/s).
"use strict";
const S = {};
const vs = 340;
// kaynak x_k(t) = xk0 + uk·t, gözlemci x_g(t) = xg0 + ug·t; tepe t0 anında x_k(t0)'dan iki yöne yayılır.
// Gözlemciye varış: |x_g(t) − x_k(t0)| = v·(t − t0) denkleminin çözümü (ikiye bölme).
const varis = (t0, xk0, uk, xg0, ug) => {
  const xe = xk0 + uk * t0; let lo = t0, hi = t0 + 1e4;
  const g = (t) => Math.abs(xg0 + ug * t - xe) - vs * (t - t0);
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
// duyulan frekans: kaynak 0'da, gözlemci +1000 m'de (yaklaşma yönü +x)
const duyulan = (f, uk, ug) => { const T = 1 / f, a = varis(0, 0, uk, 1000, ug), b = varis(T, 0, uk, 1000, ug); return 1 / (b - a); };
const R = (x) => Math.round(x);
S["fiz12-dalga-doppler-frekans-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return R(duyulan(s.f, s.vk, 0));
  if (k === 2) return R(duyulan(s.f, -s.vk, 0));
  if (k === 3) return R(duyulan(s.f, 0, -s.vg));
  return R(duyulan(s.f, s.u, -s.u));
};

// ters sorular: hız/frekans, duyulan frekans fonksiyonu tersine ikiye bölmeyle çevrilir
const kok = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-dalga-doppler-hiz-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return R(kok((u) => duyulan(s.f, u, 0) - s.fp, 0, 300));
  if (k === 2) return R(kok((u) => duyulan(s.f, -u, 0) - s.fp, 0, 300));
  if (k === 3) return R(kok((u) => duyulan(s.f, 0, -u) - s.fp, 0, 300));
  return R(kok((f0) => duyulan(f0, s.vk, 0) - s.fp, 1, 1e5));
};
S["fiz12-dalga-doppler-gecis-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { // yarasa → duvar (duran gözlemci) → yarasa (yaklaşan gözlemci); kHz
    const fd = duyulan(s.f * 1000, s.vb, 0);
    return R(duyulan(fd, 0, -s.vb) / 1000);
  }
  const u = kok((x) => duyulan(1000, x, 0) / duyulan(1000, -x, 0) - s.f1 / s.f2, 0, 300);
  if (k === 4) return R(kok((f0) => duyulan(f0, u, 0) - s.f1, 1, 1e5));
  return R(u);
};
S["fiz12-dalga-doppler-siren-acik"] = { parts: { 0: (s) => R(duyulan(s.f, s.vk, 0)), 1: (s) => R(duyulan(s.f, -s.vk, 0)) } };

// İnce zar: iki yansıyan ışının faz farkı açıkça hesaplanır. φ = 2π·(2·n·d)/λ + (yansımalardaki faz değişimlerinin farkı π ya da 0).
// Kuvvetli yansıma (ya da sönüm) φ'nin 2π'nin tam katı (ya da tek katı π) olmasıdır; en küçük kalınlık / dalga boyu tarama + ikiye bölmeyle.
const fazFarki = (n, d, lam, tekFaz) => 2 * Math.PI * (2 * n * d) / lam + (tekFaz ? Math.PI : 0);
// tek faz değişiminde yapıcı: φ = 2πk; iki faz değişiminde söndürme: φ = (2k+1)π → her iki durumda 2·n·d = (k + ½)·λ olur
const kalinliklar = (n, lam) => { const out = []; for (let k = 0; k < 6; k++) { const lo = 0, hi = 5000; const hedef = 2 * Math.PI * (k + 1); let a = lo, b = hi; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (fazFarki(n, m, lam, true) < hedef) a = m; else b = m; } out.push((a + b) / 2); } return out; };
S["fiz12-dalga-ince-zar-kalinlik-kolay"] = (s) => R(kalinliklar(s.n, s.lam)[s.kurgu === 5 ? 1 : 0]);
const lamBul = (n, d) => { let a = 50, b = 5000; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (fazFarki(n, d, m, true) > 4 * Math.PI) a = m; else b = m; } return (a + b) / 2; }; // m = 0: φ = 2π → yalnız tek faz değişimi: 2nd = λ/2 ⇒ φ = π + π
S["fiz12-dalga-ince-zar-dalgaboyu-orta"] = (s) => {
  if (s.kurgu === 5) { let a = 1, b = 4; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (fazFarki(m, s.d, s.lam, true) < 2 * Math.PI) a = m; else b = m; } return Math.round(100 * (a + b) / 2) / 100; }
  let a = 50, b = 5000; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (fazFarki(s.n, s.d, m, true) > 2 * Math.PI) a = m; else b = m; }
  return R((a + b) / 2);
};
// görünür bölge: 400–700 nm taranır, φ = 2πk koşulunu (tek faz) sağlayan dalga boyu
S["fiz12-dalga-ince-zar-gorunur-zor"] = (s) => {
  const bul = []; for (let k = 1; k < 20; k++) { let a = 100, b = 5000; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (fazFarki(s.n, s.d, m, true) > 2 * Math.PI * k) a = m; else b = m; } const L = (a + b) / 2; if (L >= 400 && L <= 700) bul.push(L); }
  return bul.length === 1 ? R(bul[0]) : NaN;
};
S["fiz12-dalga-ince-zar-acik"] = { parts: { 0: (s) => R(kalinliklar(s.n, s.lam)[0]), 1: (s) => R(s.lam / s.n) } };

// İki renk: aydınlık saçakların konumları y = m·λ·L/d tek tek üretilir, iki listede ortak olan ilk pozitif konum aranır.
const ciftlerSI = (l1, l2) => { for (let m1 = 1; m1 < 100; m1++) for (let m2 = 1; m2 < 100; m2++) if (Math.abs(m1 * l1 - m2 * l2) < 1e-9) return [m1, m2]; return [NaN, NaN]; };
const r1 = (x) => Math.round(x * 10) / 10;
const ymm = (m, lnm, L, dmm) => (m * lnm * 1e-9 * L) / (dmm * 1e-3) * 1e3;
S["fiz12-dalga-iki-renk-sacak-no-kolay"] = (s) => { const [a, b] = ciftlerSI(s.l1, s.l2); const k = s.kurgu; return k === 2 ? b : k === 4 ? a + b : k === 5 ? 2 * a : a; };
S["fiz12-dalga-iki-renk-konum-orta"] = (s) => { if (s.kurgu === 5) return r1(ymm(1, s.l2, s.L, s.dd)); const [a] = ciftlerSI(s.l1, s.l2); return r1(ymm(a, s.l1, s.L, s.dd)); };
S["fiz12-dalga-iki-renk-bilinmeyen-zor"] = (s) => {
  const l2 = s.m1 * s.l1 / s.m2; // ölçülen çakışmadan
  if (s.kurgu === 4) { let lo = 0.01, hi = 10; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (ymm(s.m1, s.l1, s.L, m) > s.y) lo = m; else hi = m; } return Math.round(100 * (lo + hi) / 2) / 100; }
  if (s.kurgu === 5) return r1(ymm(1, l2 / 1.25, s.L, s.dd));
  return r1(ymm(1, l2, s.L, s.dd));
};
S["fiz12-dalga-iki-renk-acik"] = { parts: { 0: (s) => ciftlerSI(s.l1, s.l2)[0], 1: (s) => r1(ymm(ciftlerSI(s.l1, s.l2)[0], s.l1, s.L, s.dd)) } };

// Yansıyan dalga: kaynak 0'da sabit, cisim D uzaktan v hızla yaklaşıyor. n. tepe t_n = n·T'de çıkar, cisme çarpar, geri döner;
// alıcıya ardışık iki tepenin varış aralığı ölçülür (tepe benzetimi, formül yok).
const yansiyan = (f0, c, v, D = 1000) => {
  const T = 1 / f0, don = (tn) => { const tc = (D + c * tn) / (c + v), x = D - v * tc; return tc + x / c; };
  const tA = don(0), tB = don(1e6 * T); return 1e6 / (tB - tA);
};
// uzaklaşan kaynak, sabit gözlemci: tepeler kaynağın o anki konumundan çıkar
const uzaklasan = (lam0, c, v) => { const b = v / c, D = 10, var1 = D, var2 = 1 + (D + b * 1); return lam0 * (var2 - var1); }; // birimler: T = 1, c = 1 (λ₀ birim); 2. tepe T sonra, kaynak b·T uzakta
S["fiz12-dalga-yansima-doppler-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return R(yansiyan(24e9, 3e8, s.v) - 24e9);
  if (k === 2) return Math.round(uzaklasan(656e-9, 3e8, s.v * 1000) * 1e9 * 100) / 100;
  if (k === 3) return R(yansiyan(3e9, 3e8, s.v) - 3e9);
  if (k === 4) return R(yansiyan(5e6, 1540, s.v) - 5e6);
  { const f1 = duyulan(40000, s.u, 0); /* duvar: duran gözlemci */ return Math.round(duyulan(f1, 0, -s.u) / 10) / 100; }
};
// ters: hız, benzetilen kayma ölçülene eşitlenerek ikiye bölmeyle
const hizBul = (hedef, g, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
const COSd = { 37: 0.8, 53: 0.6 };
S["fiz12-dalga-yansima-doppler-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return R(hizBul(s.df, (v) => yansiyan(24e9, 3e8, v) - 24e9, 0, 200) * 3.6);
  if (k === 2) return R(hizBul(s.lam, (v) => uzaklasan(656, 3e5, v), 0, 1e5));
  if (k === 3) return Math.round(hizBul(s.df, (v) => yansiyan(3e9, 3e8, v) - 3e9, 0, 200) * 10) / 10;
  if (k === 4) return Math.round(hizBul(s.df, (v) => yansiyan(5e6, 1540, v) - 5e6, 0, 10) * 100) / 100;
  return Math.round(hizBul(s.f2 * 1000, (u) => duyulan(duyulan(40000, u, 0), 0, -u), 0, 100) * 10) / 10;
};
S["fiz12-dalga-yansima-doppler-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return R(hizBul(s.df, (v) => yansiyan(24e9, 3e8, v) - 24e9, 0, 200) * 3.6 - s.L);
  if (k === 2) { const rel = hizBul(s.df, (v) => yansiyan(24e9, 3e8, v) - 24e9, 0, 200); return R((s.vp + rel) * 3.6); }
  if (k === 3) return R(hizBul(s.D, (v) => uzaklasan(500, 3e5, v) - uzaklasan(500, 3e5, -v), 0, 1e5));
  if (k === 4) return Math.round(hizBul(s.df, (v) => yansiyan(5e6, 1540, v * COSd[s.th]) - 5e6, 0, 10) * 100) / 100;
  const f1 = duyulan(40000, s.u, s.w2); return Math.round(duyulan(f1, -s.w2, -s.u) / 10) / 100;
};
S["fiz12-dalga-yansima-doppler-acik"] = { parts: { 0: (s) => R(yansiyan(24e9, 3e8, s.v) - 24e9), 1: (s) => R(hizBul(s.d2, (v) => yansiyan(24e9, 3e8, v) - 24e9, 0, 200) * 3.6) } };
// vuru: iki duyulan frekansın farkı; duyulan(f, uk, ug) dalga cephesi benzetimi (gözlemci +x'te, ug > 0 uzaklaşma)
const ikiHop = (fA, fB, v) => Math.abs(duyulan(fA, 0, -v) - duyulan(fB, 0, v)); // A'ya yaklaşan, B'den uzaklaşan
const duvarYuru = (f0, v) => duyulan(duyulan(f0, v, 0), 0, -v) - f0;            // elinde diyapazon, duvara yürüyen
const ambulans = (f0, v) => duyulan(f0, v, 0) - f0;
const diyDuvar = (f0, v) => duyulan(f0, v, 0) - duyulan(f0, -v, 0);             // duvara giden kaynak, arkada duran gözlemci
const araclar = (f0, vs, vo) => duyulan(f0, vs, -vo) - f0;
const r2 = (x) => Math.round(x * 100) / 100;
S["fiz12-dalga-vuru-kolay"] = (s) => [null, () => r1(ikiHop(s.f0, s.f0, s.v)), () => r1(duvarYuru(s.f0, s.v)), () => r1(ambulans(s.f0, s.v)), () => r1(diyDuvar(s.f0, s.v)), () => r1(araclar(s.f0, s.vs, s.vo))][s.kurgu]();
S["fiz12-dalga-vuru-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(hizBul(s.fb, (v) => ikiHop(s.f0, s.f0, v), 0, 50));
  if (k === 2) return r1(hizBul(s.fb, (v) => duvarYuru(s.f0, v), 0, 50));
  if (k === 3) return r1(hizBul(s.fb, (v) => ambulans(s.f0, v), 0, 200));
  if (k === 4) return R(hizBul(s.fb, (f) => ikiHop(f, f, s.v), 1, 5000));
  return R(hizBul(s.fb, (vo) => araclar(s.f0, s.vs, vo), 0, 200));
};
S["fiz12-dalga-vuru-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(hizBul(0, (v) => duyulan(s.f1, 0, -v) - duyulan(s.f2, 0, v), 0, 50));
  if (k === 2) return R(hizBul(s.N / s.t, (f) => ikiHop(f, f, s.v), 1, 5000));
  if (k === 3) return r2(hizBul(s.fb, (v) => diyDuvar(s.f0, v), 0, 100));
  if (k === 4) return R(hizBul(s.f1 / s.f2, (v) => duyulan(1, v, 0) / duyulan(1, -v, 0), 0, 300));
  return r2(ikiHop(340, 340 + s.Df, s.v));
};
S["fiz12-dalga-vuru-acik"] = { parts: { 0: (s) => r1(ikiHop(s.f0, s.f0, s.v)), 1: (s) => r2(hizBul(10, (v) => ikiHop(s.f0, s.f0, v), 0, 50)) } };
// çözünürlük: dairesel açıklığın kırınım deseninde ilk karanlık halka sin θ = 1,22·λ/D (Airy); ölçüt: θ_min, s = L·tan θ ≈ L·θ
const thMin = (lam, D) => Math.asin(1.22 * lam / D);
const q2 = (x) => Math.round(x * 100) / 100, q1 = (x) => Math.round(x * 10) / 10, q3 = (x) => Math.round(x * 1000) / 1000;
S["fiz12-dalga-cozunurluk-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2(thMin(s.lam * 1e-9, s.D * 1e-3) * 1e4);
  if (k === 2) return q2(thMin(s.lam * 1e-9, s.D) * 1e7);
  if (k === 3) return q3(thMin(s.lc / 100, s.D));
  if (k === 4) return q2(s.L * 1000 * thMin(550e-9, s.D * 1e-3));
  return q2(thMin(s.lam * 1e-9 / s.n, s.D) * 1e7);
};
S["fiz12-dalga-cozunurluk-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q1(s.s / thMin(550e-9, s.D * 1e-3) / 1000);
  if (k === 2) return q2(hizBul(-s.th7 * 1e-7, (D) => -thMin(s.lam * 1e-9, D), 0.01, 100));
  if (k === 3) return q2(hizBul(-s.sg / (s.h * 1000), (D) => -thMin(500e-9, D), 0.01, 100));
  if (k === 4) return Math.round(hizBul(s.th7 * 1e-7, (l) => thMin(l * 1e-9, s.D), 1, 5000));
  return q1(3.8e8 * thMin(s.lam * 1e-9, s.D) / 1000);
};
S["fiz12-dalga-cozunurluk-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2((1 / thMin(s.l1 * 1e-9, 1)) / (1 / thMin(s.l2 * 1e-9, 1)));
  if (k === 2) return q2(s.p * 1e-3 / thMin(550e-9, s.D * 1e-3));
  if (k === 3) return q2(hizBul(-thMin(550e-9, 1), (D) => -thMin(s.lc / 100, D), 1, 1e7));
  if (k === 4) return q1(s.s / thMin(550e-9 / s.n, s.D * 1e-3) / 1000);
  return q2(thMin(550e-9, s.D1 * 1e-3) / thMin(550e-9, s.D2 * 1e-3));
};
S["fiz12-dalga-cozunurluk-acik"] = { parts: { 0: (s) => q2(thMin(s.lam * 1e-9, s.D) * 1e7), 1: (s) => q1(3.8e8 * thMin(s.lam * 1e-9, s.D) / 1000) } };
// d12-polarizasyon: elektrik alan vektörü süzgeç eksenine izdüşürülür (alan bileşenleri), şiddet = |E|²; kutupsuz ışık
// rastgele doğrultulu alanların ortalamasıyla (sayısal ortalama). Brewster: yansıyan ve kırılan ışın dikliği (Snell ile kök bulma).
const C2T = { 30: 0.75, 37: 0.64, 45: 0.5, 53: 0.36, 60: 0.25 };
const cosT = (a) => Math.sqrt(C2T[a] !== undefined ? C2T[a] : Math.cos(a * Math.PI / 180) ** 2);
const sinT = (a) => Math.sqrt(1 - cosT(a) ** 2);
// eksen açıları (düşeyden) dizisi; girişte alan doğrultusu a0 (kutuplu) ya da null (kutupsuz); tablo açılarıyla izdüşüm
const gecir = (I0, a0, eksenler) => {
  const tek = (aci0) => { let E2 = 1, onceki = aci0; for (const a of eksenler) { const d = Math.abs(a - onceki); const c = d === 90 ? 0 : d === 0 ? 1 : (d > 60 ? sinT(90 - d) : cosT(d)); E2 *= c * c; onceki = a; } return E2; };
  if (a0 !== null) return I0 * tek(a0);
  let t = 0; const N = 3600; for (let k = 0; k < N; k++) { const ph = k * 2 * Math.PI / N; t += Math.cos(ph) ** 2; } // ilk süzgeçte ortalama cos²
  const e2 = eksenler.slice(1); let E2 = t / N, onceki = eksenler[0];
  for (const a of e2) { const d = Math.abs(a - onceki); const c = d === 90 ? 0 : d === 0 ? 1 : (d > 60 ? sinT(90 - d) : cosT(d)); E2 *= c * c; onceki = a; }
  return I0 * E2;
};
const brewster = (n1, n2) => bolD((t) => { const r = Math.asin(n1 * Math.sin(t) / n2); return t + r - Math.PI / 2; }, 1e-6, Math.PI / 2 - 1e-6) * 180 / Math.PI;
const bolD = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
const thBul = (oran) => Object.keys(C2T).map(Number).find((a) => Math.abs(C2T[a] - oran) < 1e-9);
S["fiz12-dalga-polarizasyon-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q1(gecir(s.I0, null, [0, s.th]));
  if (k === 2) return q1(gecir(s.I0, 0, [s.th]));
  if (k === 3) return q1(gecir(s.I0, null, [0, s.th, 90]));
  if (k === 4) return Math.round(100 * gecir(1, 0, [s.th]));
  return Math.round(1000 * gecir(1, null, [0, s.th])) / 1000;
};
S["fiz12-dalga-polarizasyon-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return thBul(s.c2);
  if (k === 2) return thBul(s.I / (s.I0 / 2));
  if (k === 3) return q1(gecir(s.I0, 0, [s.th, 2 * s.th]));
  if (k === 4) { const ad = 90 / s.n, eks = []; for (let i = 1; i <= s.n; i++) eks.push(i * ad); return q1(gecir(s.I0, 0, eks)); }
  return q1(brewster(1, s.n));
};
S["fiz12-dalga-polarizasyon-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const tb = brewster(1, s.n) * Math.PI / 180; return q1(Math.asin(Math.sin(tb) / s.n) * 180 / Math.PI); }
  if (k === 2) return q1(brewster(1.33, s.n2));
  if (k === 3) { const hedef = 2 * s.I / s.I0; return [30, 37, 45].find((a) => Math.abs(C2T[a] * (1 - C2T[a]) - hedef) < 1e-9); }
  if (k === 4) return Math.round(s.E0 * s.cs);
  return q1(brewster(1, 1 / s.sc));
};
S["fiz12-dalga-polarizasyon-acik"] = { parts: { 0: (s) => q1(gecir(s.I0, null, [0])), 1: (s) => q1(gecir(s.I0, null, [0, s.th])) } };

// d12-hava-kamasi: kama boyunca x'e göre kalınlık t(x) = D·x/L; karanlık koşul 2·n·t = m·λ'yı sağlayan ardışık x değerleri
// sayısal olarak bulunur (m = 0, 1 noktaları arası).
const karanlikX = (lam, L, D, n, m) => bolD((x) => 2 * n * D * x / L - m * lam, 0, L * 1e6);
const aralik = (lam, L, D, n) => karanlikX(lam, L, D, n, 2) - karanlikX(lam, L, D, n, 1);
S["fiz12-dalga-hava-kamasi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2(aralik(s.lam * 1e-9, s.L * 1e-2, s.D * 1e-6, 1) * 1000);
  if (k === 2) return Math.round(s.D * 1e-6 / (s.lam * 1e-9 / 2));
  if (k === 3) return Math.round(s.m * s.lam / 2);
  if (k === 4) { const L = 0.1, lam = 600e-9, D = lam * L / (2 * s.dx * 1e-3); return q2(aralik(lam, L, D, s.n) * 1000); }
  return q1(s.lam / (2 * s.n));
};
S["fiz12-dalga-hava-kamasi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q1(bolD((D) => aralik(s.lam * 1e-9, s.L * 1e-2, D * 1e-6, 1) * 1000 - s.dx, 0.01, 1e4));
  if (k === 2) return Math.round(2 * s.D * 1000 / s.N);
  if (k === 3) return q2(aralik(s.lam * 1e-9, 1, s.a * 1e-4, 1) * 1000);
  if (k === 4) return q2(s.d1 / s.d2);
  return Math.round(s.de * 1000 / (s.lam / 2));
};
S["fiz12-dalga-hava-kamasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q1(1 / (aralik(s.lam * 1e-9, s.L * 1e-2, s.D * 1e-6, 1) * 100));
  if (k === 2) return Math.round(bolD((lam) => aralik(lam * 1e-9, s.L * 1e-2, s.D * 1e-6, s.n) * 1000 - s.dx, 1, 5000));
  if (k === 3) return q2(s.N * s.lam / 2 / 1000);
  if (k === 4) return q2(bolD((a) => aralik(s.lam * 1e-9, 1, a * 1e-4, 1) * 1000 - s.dx, 0.001, 1e4));
  return Math.round(s.d * 1000 / (s.lam / 2));
};
S["fiz12-dalga-hava-kamasi-acik"] = { parts: { 0: (s) => q2(aralik(s.lam * 1e-9, s.L * 1e-2, s.D * 1e-6, 1) * 1000), 1: (s) => Math.round(s.D * 1000 / (s.lam / 2)) } };

// d12-newton-halkalari: küre yüzeyinin tam geometrisi t(r) = R − √(R² − r²) kullanılır; 2·n·t = m·λ (karanlık) ya da
// (m − ½)·λ (aydınlık) koşulu r için ikiye bölmeyle çözülür (yaklaşık t ≈ r²/2R'ye dayanmaz; fark ihmal edilecek kadar küçük).
const bosluk = (R, r) => R - Math.sqrt(R * R - r * r);
const halkaR = (m, lam, R, n = 1) => bolD((r) => 2 * n * bosluk(R, r) - m * lam, 0, R * 0.01) * 1000; // mm
const sira = (r, lam, R) => 2 * bosluk(R, r) / lam;
S["fiz12-dalga-newton-halkalari-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2(halkaR(s.m, s.lam * 1e-9, s.R));
  if (k === 2) return Math.round(bosluk(s.R, s.r * 1e-3) * 1e9);
  if (k === 3) return q2(halkaR(s.m - 0.5, s.lam * 1e-9, s.R));
  if (k === 4) return Math.floor(sira(s.rr * 1e-3, s.lam * 1e-9, s.R));
  return q2(s.ra * halkaR(1, 1e-6, 1, s.n) / halkaR(1, 1e-6, 1, 1));
};
S["fiz12-dalga-newton-halkalari-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2(bolD((R) => halkaR(s.m, s.lam * 1e-9, R) - s.r, 0.01, 100));
  if (k === 2) return Math.round(bolD((lam) => 2 * bosluk(s.R, s.r2 * 1e-3) - 2 * bosluk(s.R, s.r1 * 1e-3) - s.k * lam * 1e-9, 1, 5000));
  if (k === 3) return Math.round(sira(s.r * 1e-3, s.lam * 1e-9, s.R));
  if (k === 4) return q2(bolD((n) => halkaR(4, 6e-7, 1, n) - halkaR(4, 6e-7, 1, 1) * s.rl / s.ra, 1, 4));
  return q2(bolD((R) => bosluk(R, s.r * 1e-3) - s.t * 1e-9, 0.01, 1000));
};
S["fiz12-dalga-newton-halkalari-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2(halkaR(s.m2, s.lam * 1e-9, s.R) - halkaR(s.m1, s.lam * 1e-9, s.R));
  if (k === 2) return q2(halkaR(s.m, s.l2 * 1e-9, s.R) - halkaR(s.m, s.l1 * 1e-9, s.R));
  if (k === 3) { const a = halkaR(7, s.lam * 1e-9, s.R), b = halkaR(8, s.lam * 1e-9, s.R); return q2(Math.PI * (b * b - a * a)); }
  if (k === 4) return q2(bolD((R) => 2 * bosluk(R, s.r2 * 1e-3) - 2 * bosluk(R, s.r1 * 1e-3) - s.k * s.lam * 1e-9, 0.01, 1000));
  return q2(halkaR(s.m, s.lam * 1e-9, s.R, s.n));
};
S["fiz12-dalga-newton-halkalari-acik"] = { parts: { 0: (s) => q2(halkaR(5, s.lam * 1e-9, s.R)), 1: (s) => Math.round(5 * s.lam / 2) } };

// d12-yarik-levha: yarıklar (0, ±d/2), perde L uzakta; perdedeki y noktasına tam uzaklıklar √(L² + (y ∓ d/2)²).
// Üst yarık levhayla örtülünce optik yol farkı Δ(y) = r_alt − r_üst − ek; aydınlık Δ = m·λ, ikiye bölmeyle y bulunur.
const ylDelta = (y, d, L, ek) => Math.hypot(L, y + d / 2) - Math.hypot(L, y - d / 2) - ek;
const ylY = (m, lam, d, L, ek) => bolD((y) => ylDelta(y, d, L, ek) - m * lam, -L, L);
S["fiz12-dalga-yarik-levha-kolay"] = (s) => {
  const k = s.kurgu, d = 0.5e-3, L = 1;
  if (k === 1) { const lam = s.lam * 1e-9, dx = ylY(1, lam, d, L, 0) - ylY(0, lam, d, L, 0); return q1(ylY(0, lam, d, L, (s.n - 1) * s.t * 1e-6) / dx); }
  if (k === 2) return q1(ylY(0, 5e-7, s.d * 1e-3, s.L, (s.n - 1) * s.t * 1e-6) * 1000);
  if (k === 3) return Math.round((s.n * s.t * 1e-6 - s.t * 1e-6) * 1e9);
  if (k === 4) return q2(bolD((t) => ylY(0, s.lam * 1e-9, d, L, (s.n - 1) * t * 1e-6) - ylY(1, s.lam * 1e-9, d, L, 0), 1e-4, 100));
  return q2(bolD((t) => ylY(0, s.lam * 1e-9, d, L, (s.n - 1) * t * 1e-6) - ylY(s.m, s.lam * 1e-9, d, L, 0), 1e-4, 1000));
};
S["fiz12-dalga-yarik-levha-orta"] = (s) => {
  const k = s.kurgu, d = 0.5e-3, L = 1;
  if (k === 1) return q2(bolD((n) => ylY(0, s.lam * 1e-9, d, L, (n - 1) * s.t * 1e-6) - ylY(s.N, s.lam * 1e-9, d, L, 0), 1, 5));
  if (k === 2) return q2(bolD((t) => ylY(0, 5e-7, s.d * 1e-3, s.L, (s.n - 1) * t * 1e-6) - s.y * 1e-3, 1e-4, 1e4));
  if (k === 3) return Math.round(bolD((lam) => ylY(0, lam * 1e-9, d, L, (s.n - 1) * s.t * 1e-6) - ylY(s.N, lam * 1e-9, d, L, 0), 10, 5000));
  if (k === 4) { const lam = s.lam * 1e-9, dx = ylY(1, lam, d, L, 0) - ylY(0, lam, d, L, 0); return q1(ylY(0, lam, d, L, (s.n1 - s.n2) * s.t * 1e-6) / dx); }
  { const lam = s.lam * 1e-9, Lx = s.dx * 1e-3 * d / lam; const y = ylY(0, lam, d, Lx, (s.n - 1) * s.t * 1e-6); return q2(y * 1000); }
};
S["fiz12-dalga-yarik-levha-zor"] = (s) => {
  const k = s.kurgu, d = 0.5e-3, L = 1;
  if (k === 1) return q2(ylY(1, s.lam * 1e-9, s.d * 1e-3, s.L, (s.n - 1) * s.t * 1e-6) * 1000);
  if (k === 2) { const lw = s.lam * 1e-9 / 1.33, dx = ylY(1, lw, d, L, 0) - ylY(0, lw, d, L, 0); return q2(ylY(0, lw, d, L, (s.n / 1.33 - 1) * s.t * 1e-6) / dx); }
  if (k === 3) { const lam = s.lam * 1e-9, Lx = s.dx * 1e-3 * d / lam; return q2(bolD((t) => ylY(0, lam, d, Lx, (s.n - 1) * t * 1e-6) - s.y * 1e-3, 1e-4, 1e4)); }
  if (k === 4) return Math.round(bolD((t) => ylDelta(0, d, L, (s.n - 1) * t * 1e-9) + s.lam * 1e-9 / 2, 0, 1e5));
  return q2(s.N * s.lam * 1e-9 / (s.l * 1e-2) * 1e4);
};
S["fiz12-dalga-yarik-levha-acik"] = { parts: { 0: (s) => { const lam = s.lam * 1e-9, d = 0.5e-3, dx = ylY(1, lam, d, 1, 0) - ylY(0, lam, d, 1, 0); return q1(ylY(0, lam, d, 1, (s.n - 1) * s.t * 1e-6) / dx); }, 1: (s) => q2(ylY(0, 5e-7, 0.5e-3, s.L, (s.n - 1) * s.t * 1e-6) * 1000) } };

// d12-michelson: iki kolun optik yolları ayrı ayrı yazılır (gidiş-dönüş, levha/hücre içindeki kısım n ile çarpılır);
// optik yol farkının değişimi λ'ya bölünerek geçen saçak sayısı bulunur. Ters sorular ikiye bölmeyle.
const kolYolu = (Lkol, ekler) => 2 * Lkol + ekler.reduce((t, [n, k]) => t + 2 * (n - 1) * k, 0);
const saySac = (yol0, yol1, lam) => Math.abs(yol1 - yol0) / lam;
S["fiz12-dalga-michelson-kolay"] = (s) => {
  const k = s.kurgu, L = 0.1;
  if (k === 1) return Math.round(saySac(kolYolu(L, []), kolYolu(L + s.d * 1e-6, []), s.lam * 1e-9));
  if (k === 2) return q2(bolD((d) => saySac(kolYolu(L, []), kolYolu(L + d * 1e-6, []), s.lam * 1e-9) - s.N, 0, 1e4));
  if (k === 3) return Math.round(bolD((lam) => saySac(kolYolu(L, []), kolYolu(L + s.d * 1e-6, []), lam * 1e-9) - s.N, 1, 1e5));
  if (k === 4) return q1(bolD((d) => saySac(kolYolu(L, []), kolYolu(L + d * 1e-9, []), s.lam * 1e-9) - 1, 0, 1e4));
  return Math.round(saySac(kolYolu(L, []), kolYolu(L, [[s.n, s.t * 1e-6]]), s.lam * 1e-9));
};
S["fiz12-dalga-michelson-orta"] = (s) => {
  const k = s.kurgu, L = 0.2;
  if (k === 1) return q2(bolD((x) => saySac(kolYolu(L, [[1, s.L * 1e-2]]), kolYolu(L, [[1 + x * 1e-4, s.L * 1e-2]]), s.lam * 1e-9) - s.N, 0, 1e3));
  if (k === 2) return q1(bolD((a) => saySac(kolYolu(L, []), kolYolu(L + a * 1e-6 * s.L0 * 1e-2 * s.dT, []), 600e-9) - s.N, 0, 1e4));
  if (k === 3) return q1(saySac(kolYolu(L, []), kolYolu(L + s.v * 1e-6, []), s.lam * 1e-9));
  if (k === 4) return q2(bolD((t) => saySac(kolYolu(L, []), kolYolu(L, [[s.n, t * 1e-6]]), s.lam * 1e-9) - s.N, 0, 1e5));
  return q2(bolD((n) => saySac(kolYolu(L, []), kolYolu(L, [[n, s.t * 1e-6]]), s.lam * 1e-9) - s.N, 1, 5));
};
S["fiz12-dalga-michelson-zor"] = (s) => {
  const k = s.kurgu, L = 0.2;
  if (k === 1) { const d = bolD((d) => saySac(kolYolu(L, []), kolYolu(L + d, []), s.l1 * 1e-9) - s.N1, 0, 1); return Math.round(saySac(kolYolu(L, []), kolYolu(L + d, []), s.l2 * 1e-9)); }
  if (k === 2) { const l1 = s.lam * 1e-9, l2 = (s.lam + s.dl) * 1e-9; return Math.round(1000 * bolD((d) => saySac(0, 2 * d, l1) - saySac(0, 2 * d, l2) - 1, 0, 1) * 1000) / 1000; }
  if (k === 3) return Math.round(saySac(kolYolu(L, [[1, s.L * 1e-2]]), kolYolu(L, [[1 + s.x * 1e-4 * s.P, s.L * 1e-2]]), s.lam * 1e-9));
  if (k === 4) return Math.round(saySac(kolYolu(L, []), kolYolu(L + s.a * 1e-6 * s.L0 * 1e-2 * s.dT, []), 633e-9));
  { const d = bolD((d) => saySac(kolYolu(L, []), kolYolu(L + d, []), 633e-9) - s.N1, 0, 1); return q1(bolD((lam) => saySac(kolYolu(L, []), kolYolu(L + d, []), lam * 1e-9) - s.N2, 1, 1e4)); }
};
S["fiz12-dalga-michelson-acik"] = { parts: { 0: (s) => Math.round(saySac(0, 2 * s.d * 1e-6, s.lam * 1e-9)), 1: (s) => q1(s.lam / 2) } };

// --- d12-lloyd: kaynak S(0, h) ve görüntüsü S'(0, −h); ekrandaki P(L, y) için tam yol farkı r₂ − r₁, saçaklar ikiye bölmeyle ---
const llYol = (h, L, y) => Math.hypot(L, y + h) - Math.hypot(L, y - h);
const llY = (h, L, hedef) => { let lo = 0, hi = L; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (llYol(h, L, m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
const llr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const llBis = (fn, hedef, lo, hi) => { const art = fn(hi) > fn(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((fn(m) < hedef) === art) lo = m; else hi = m; } return (lo + hi) / 2; };
// karanlık: r₂ − r₁ = mλ; aydınlık: (m + ½)λ   (yansımadaki yarım dalga nedeniyle)
const llKar = (lam, h, L, m) => llY(h, L, m * lam), llAyd = (lam, h, L, m) => llY(h, L, (m + 0.5) * lam);
S["fiz12-dalga-lloyd-kolay"] = (s) => {
  const k = s.kurgu, lam = (s.l || 0) * 1e-9, h = (s.h || 0) * 1e-3;
  if (k === 1) return llr(llKar(lam, h, s.L, 1) * 1e3, 2);
  if (k === 2) return llr(llAyd(lam, h, s.L, 0) * 1e3, 2);
  if (k === 3) return llr(llKar(lam, h, s.L, s.m) * 1e3, 2);
  if (k === 4) return llr(llYol(h, s.L, s.y * 1e-3) * 1e9, 0);
  let n = 0; while (llAyd(lam, h, s.L, n) <= s.Y * 1e-3) n++; return n;
};
S["fiz12-dalga-lloyd-orta"] = (s) => {
  const k = s.kurgu, h = (s.h || 0) * 1e-3;
  if (k === 1) return llr(llYol(h, s.L, s.d * 1e-3) * 1e9, 0);
  if (k === 2) return llr(llBis((hh) => llKar(s.l * 1e-9, hh, s.L, 1), s.d * 1e-3, 1e-6, 0.1) * 1e3, 2);
  if (k === 3) return llr(llKar(s.l * 1e-9 / s.n, h, s.L, 1) * 1e3, 2);
  if (k === 4) return llr(llBis((L) => llKar(s.l * 1e-9, h, L, 1), s.d * 1e-3, 0.01, 1000), 2);
  return llr(llKar(s.l * 1e-9, (s.h + s.dh) * 1e-3, s.L, 1) * 1e3, 2);
};
S["fiz12-dalga-lloyd-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const lam = 3e8 / (s.fm * 1e6); return llr(llY(s.h, s.D, lam / 2), 0); }
  if (k === 2) return llr(llBis((hh) => llYol(hh, s.L, s.y * 1e-3), s.l * 1e-9, 1e-7, 0.01) * 1e3, 2);
  if (k === 3) { const ekran = (x) => { const sy = -s.h, eg = (0 - sy) / x; return sy + eg * s.L; }; return llr(ekran(s.a) - ekran(s.b), 2); }
  if (k === 4) { const h = s.h * 1e-3; return llr((llKar(s.l2 * 1e-9, h, s.L, s.m) - llKar(s.l1 * 1e-9, h, s.L, s.m)) * 1e3, 2); }
  const fark = (al) => { const r = al * Math.PI / 180; return 0 * Math.cos(r) + 2 * s.h * Math.sin(r); }; return llr(llBis(fark, s.lm / 2, 0, 90), 2);
};
S["fiz12-dalga-lloyd-acik"] = { parts: {
  0: (s) => llr(llKar(s.l * 1e-9, s.h * 1e-3, s.L, 1) * 1e3, 2),
  1: (s) => llr(llAyd(s.l * 1e-9, s.h * 1e-3, s.L, 0) * 1e3, 2),
  2: (s) => llr(llYol(s.h * 1e-3, s.L, llAyd(s.l * 1e-9, s.h * 1e-3, s.L, 0)) * 1e9, 0),
} };

// --- d12-isik-hizi: çarkın/aynanın açısal konumu zamanla izlenir; dönen ışığın düştüğü bölme kesrinden karanlık/aydınlık,
//     c ise bu koşulu sağlayan değer olarak ikiye bölmeyle bulunur (formül kullanılmadan). ---
const ihC = 3e8;
const ihBis = (fn, hedef, a, b) => { let fa = fn(a) - hedef; for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m) - hedef; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
// ışık aralık ortasından (bölme kesri 0,25) çıkar; dönüşte bölme kesri 0,75'e (diş ortası) ilk kez varınca ilk karanlık.
const ihKaydir = (N, f, yol, c) => N * f * yol / c; // gidiş–dönüşte çarkın döndüğü bölme sayısı
const ihKarF = (N, yol, c, k = 1) => ihBis((f) => ihKaydir(N, f, yol, c), k - 0.5, 0, 1e6);
const ihAydF = (N, yol, c) => ihBis((f) => ihKaydir(N, f, yol, c), 1, 0, 1e6);
const ihr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-dalga-isik-hizi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ihr(ihBis((c) => -ihKarF(s.N, 2 * s.L, c), -s.fr, 1e7, 1e10) / 1e8, 2);
  if (k === 2) return ihr(2 * s.L * 1e3 / ihC * 1e6, 0);
  if (k === 3) return ihr(360 / (2 * s.N), 3);
  if (k === 4) return ihr(ihKarF(s.N, 2 * s.L, ihC), 1);
  { const c = 1, N = 1, yol = 1 / (2 * s.f1); return ihr(ihAydF(N, yol, c), 1); }
};
S["fiz12-dalga-isik-hizi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ihr(ihBis((c) => -ihAydF(s.N, 2 * s.L, c), -s.fr, 1e7, 1e10) / 1e8, 2);
  if (k === 2) return ihr(ihBis((c) => -ihKarF(s.N, 2 * s.L, c, s.k), -s.fr, 1e7, 1e10) / 1e8, 2);
  if (k === 3) return ihr(ihBis((c) => -ihAydF(8, 2 * s.L * 1e3, c), -s.fr, 1e7, 1e10) / 1e8, 2);
  if (k === 4) return ihr(ihBis((L) => ihKarF(s.N, 2 * L, ihC), s.fr, 1e9, 1) / 1000, 2);
  return ihr(ihAydF(s.n, 2 * s.L * 1e3, ihC), 0);
};
S["fiz12-dalga-isik-hizi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ihr(ihBis((c) => -(ihKarF(s.N, 2 * s.L, c, 2) - ihKarF(s.N, 2 * s.L, c, 1)), -s.df, 1e7, 1e10) / 1e8, 2);
  if (k === 2) { const yolEs = 2 * (s.L - s.l) + 2 * s.l * s.n; return ihr(ihKarF(s.N, yolEs, ihC), 1); }
  if (k === 3) return ihr(3e11 / (s.dt * 60) / 1e8, 2);
  if (k === 4) return ihr(ihBis((L) => ihAydF(s.n, 2 * L, ihC), s.fr, 1e9, 1) / 1000, 3);
  { let say = 0; for (let j = 1; j < 1000; j++) if (ihKarF(s.N, 2 * s.L, ihC, j) <= s.fm) say++; return say; }
};
S["fiz12-dalga-isik-hizi-acik"] = { parts: {
  0: (s) => ihr(ihBis((c) => -ihKarF(s.N, 2 * s.L, c), -s.fr, 1e7, 1e10) / 1e8, 2),
  1: (s) => { const c = ihBis((x) => -ihKarF(s.N, 2 * s.L, x), -s.fr, 1e7, 1e10); return ihr(2 * s.L / c * 1e6, 1); },
  2: (s) => { const c = ihBis((x) => -ihKarF(s.N, 2 * s.L, x), -s.fr, 1e7, 1e10); return ihr(ihAydF(s.N, 2 * s.L, c), 0); },
} };

// --- d12-sok-dalgasi: her an yayılan sesin gözlemciye varış süresi τ + √((vτ − X)² + h²)/c'nin en küçüğü ilk duyuşu verir
//     (koni zarfı formülü kullanılmadan, altın oran aramasıyla); açı bu andaki uçak–gözlemci geometrisinden. ---
const sdMin = (fn, a, b) => { const g = (Math.sqrt(5) - 1) / 2; let c = b - g * (b - a), d = a + g * (b - a); for (let i = 0; i < 300; i++) { if (fn(c) < fn(d)) b = d; else a = c; c = b - g * (b - a); d = a + g * (b - a); } return fn((a + b) / 2); };
const sdVar = (v, c, h, X = 0) => sdMin((tau) => tau + Math.sqrt(Math.pow(v * tau - X, 2) + h * h) / c, -100 * h / c - Math.abs(X) / v, 100 * h / c + Math.abs(X) / v);
const sdAci = (v, c) => { const h = 1000, t = sdVar(v, c, h); return Math.atan(h / (v * t)) * 180 / Math.PI; };
const sdBis = (fn, hedef, a, b) => { let fa = fn(a) - hedef; for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m) - hedef; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const sdr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-dalga-sok-dalgasi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sdr(sdAci(340 * s.M, 340), 1);
  if (k === 2) return sdr(sdBis((v) => sdAci(v, 340), s.a, 341, 1e5), 0);
  if (k === 3) return sdr(s.v / 3.6 / 340, 2);
  if (k === 4) return sdr(sdAci(s.vg, s.vd), 1);
  return sdr(sdBis((M) => sdAci(340 * M, 340), s.A / 2, 1.0001, 100), 2);
};
S["fiz12-dalga-sok-dalgasi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sdr(340 * s.M * sdVar(340 * s.M, 340, s.h * 1000) / 1000, 2);
  if (k === 2) return sdr(sdVar(340 * s.M, 340, s.h * 1000), 1);
  if (k === 3) return sdr(sdBis((M) => sdVar(340 * M, 340, s.h * 1000), s.t, 1.0001, 100), 2);
  if (k === 4) { const v = sdBis((x) => sdAci(x, 340), s.a1, 341, 1e5); return sdr(sdAci(2 * v, 340), 1); }
  return sdr(sdBis((v) => sdAci(v, s.vd), s.a, s.vd * 1.0001, 1000), 1);
};
S["fiz12-dalga-sok-dalgasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sdr(sdBis((v) => sdVar(v, 340, s.h * 1000), s.t, 340.01, 1e5) * 3.6, 0);
  if (k === 2) return sdr(sdBis((M) => sdVar(340 * M, 340, 1e4, s.d * 1000) - sdVar(340 * M, 340, 1e4, 0), s.dt, 1.0001, 100), 2);
  if (k === 3) return sdr(sdBis((h) => sdVar(340 * s.M, 340, h), s.t, 1, 1e6) / 1000, 2);
  if (k === 4) return sdr(sdAci(s.v, 331 + 0.6 * s.T), 1);
  return sdr(sdVar(s.vg, s.vd, s.d), 1);
};
S["fiz12-dalga-sok-dalgasi-acik"] = { parts: {
  0: (s) => sdr(sdAci(340 * s.M, 340), 1),
  1: (s) => sdr(340 * s.M * sdVar(340 * s.M, 340, s.h * 1000) / 1000, 2),
  2: (s) => sdr(sdVar(340 * s.M, 340, s.h * 1000), 1),
} };

// --- d12-faz-dizili: ana demet ve sıfırlar dizi çarpanı |Σ e^{i n (k d sin θ − φ)}| taranarak (sayısal) bulunur;
//     yön belirsizliği k tamsayıları tek tek denenerek sayılır. ---
const fdr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const fdRad = (d) => d * Math.PI / 180;
// dizi çarpanı: N anten, d/λ = q, faz adımı φ (derece), açı θ (derece)
const fdAF = (N, q, phi, th) => { let re = 0, im = 0; const a = 2 * Math.PI * q * Math.sin(fdRad(th)) - fdRad(phi); for (let n = 0; n < N; n++) { re += Math.cos(n * a); im += Math.sin(n * a); } return Math.hypot(re, im); };
// [lo, hi] aralığında dizi çarpanının en büyük olduğu açı (ince tarama + altın oran)
const fdMax = (N, q, phi, lo, hi) => { let best = lo, bv = -1; for (let t = lo; t <= hi; t += 0.01) { const v = fdAF(N, q, phi, t); if (v > bv) { bv = v; best = t; } }
  let a = Math.max(lo, best - 0.02), b = Math.min(hi, best + 0.02); for (let i = 0; i < 80; i++) { const m1 = a + (b - a) * 0.382, m2 = a + (b - a) * 0.618; if (fdAF(N, q, phi, m1) < fdAF(N, q, phi, m2)) a = m1; else b = m2; } return (a + b) / 2; };
// normalden başlayıp ilk sıfır (dizi çarpanının ilk yerel minimumu, φ = 0)
const fdSifir = (N, q) => { let prev = fdAF(N, q, 0, 0); for (let t = 0.002; t < 90; t += 0.002) { const v = fdAF(N, q, 0, t); if (v > prev) { let a = t - 0.004, b = t; for (let i = 0; i < 80; i++) { const m1 = a + (b - a) * 0.382, m2 = a + (b - a) * 0.618; if (fdAF(N, q, 0, m1) > fdAF(N, q, 0, m2)) a = m1; else b = m2; } return (a + b) / 2; } prev = v; } return 90; };
const fdLam = (fGHz) => 30 / fGHz; // cm
S["fiz12-dalga-faz-dizili-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return fdr(fdMax(8, 0.5, s.p, 0, 90), 1);
  if (k === 2) { const th = [30, 36.87, 53.13][s.i - 1]; return fdr(360 * s.d * Math.sin(fdRad(th)) / s.l, 0); }
  if (k === 3) { const th = [30, 36.87, 53.13][s.i - 1]; return fdr(s.d / 100 * Math.sin(fdRad(th)) / 3e8 * 1e12, 1); }
  if (k === 4) return fdr(fdLam(s.fr) / 2, 2);
  return fdr(2 * fdSifir(s.N, 0.5), 1);
};
S["fiz12-dalga-faz-dizili-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return fdr(fdMax(8, s.d / fdLam(s.fr), s.p, 0, 90), 1);
  if (k === 2) { const th = [30, 36.87, 53.13][s.i - 1], sn = [0.5, 0.6, 0.8][s.i - 1], l = fdLam(s.fr); // en büyük d: ızgara demeti tam −90°'ye değer
    let lo = 0, hi = 3 * l; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (sn - l / m < -1) lo = m; else hi = m; } return fdr(lo, 2); }
  if (k === 3) { const q1 = 0.5, phi = 360 * q1 * Math.sin(fdRad(s.th1)); const q2 = q1 * s.f2 / 10; return fdr(fdMax(8, q2, phi, 0, 90), 1); }
  if (k === 4) { let N = 2; while (fdSifir(N, 0.5) > s.t0) N++; return N; }
  { const t0 = fdSifir(s.N, 0.5); return fdr(2 * s.L * Math.tan(fdRad(t0)), 2); }
};
S["fiz12-dalga-faz-dizili-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const phi = 360 * s.r * Math.sin(fdRad(s.th)); return fdr(-fdMax(16, s.r, phi, -90, -0.5), 1); }
  if (k === 2) { let n = 0; for (let kk = -20; kk <= 20; kk++) { const sn = (s.p + 360 * kk) / (360 * s.r); if (Math.abs(sn) <= 1) n++; } return n; }
  if (k === 3) return fdr(0.66 * s.d * Math.sin(fdRad(s.th)), 2);
  if (k === 4) { const l = 1540 / (s.fr * 1e6), d = l / 2; return fdr(d * Math.sin(fdRad(s.th)) / 1540 * 1e9, 1); }
  { const th = Math.atan2(s.Hk, s.Xk) * 180 / Math.PI; return fdr(360 * 6 * Math.sin(fdRad(th)) / 10, 1); }
};
S["fiz12-dalga-faz-dizili-acik"] = { parts: {
  0: (s) => fdr(fdLam(s.fr), 1),
  1: (s) => fdr(fdLam(s.fr) / 2, 2),
  2: (s) => fdr(fdMax(8, 0.5, s.p, 0, 90), 1),
} };

// d12-biprizma: sanal kaynaklar ışın izlenerek bulunur (yarı prizmadan sapan ışın geriye uzatılır), saçak aralığı
// ekrandaki yol farkı denklemi √(L² + (y + d/2)²) − √(L² + (y − d/2)²) = λ ikiye bölmeyle çözülerek bulunur.
const bpR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const bpDel = (n, al) => (n - 1) * al * Math.PI / 180; // ince prizma sapması (rad)
// Prizmada δ kadar dönen ışın, S kaynağının prizmadaki kırılma noktası çevresinde δ kadar döndürülmüş görüntüsünden geliyor gibidir:
// sanal kaynağın S'den uzaklığı, a yarıçaplı çemberde δ açısının kirişidir (2a·sin(δ/2)).
const bpSanal = (a, del) => 2 * a * Math.sin(del / 2);
const bpBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
// d ve L (m), λ (m): ilk aydınlık saçağın merkezden uzaklığı (m)
const bpDx = (d, L, lam) => bpBol((y) => Math.hypot(L, y + d / 2) - Math.hypot(L, y - d / 2) - lam, 0, 10 * L * lam / d);
const bpDmm = (a, n, al) => 2 * bpSanal(a / 100, bpDel(n, al)) * 1000; // iki sanal kaynak simetrik: d = 2·(tek kaynağın kayması), mm
const bpDYmm = (a, b, n, al, lam) => bpDx(bpDmm(a, n, al) / 1000, (a + b) / 100, lam * 1e-9) * 1000;
S["fiz12-dalga-biprizma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bpR(bpDx(s.d / 1000, s.L, s.lam * 1e-9) * 1000, 2);
  if (k === 2) return bpR(bpDel(s.n, s.al) * 180 / Math.PI, 2);
  if (k === 3) return bpR(bpDmm(s.a, s.n, s.al), 2);
  if (k === 4) { let say = 0; for (let y = 0; y <= s.w + 1e-9; y += s.dx) say++; return say; }
  return bpR(bpDx(1e-3, 1, s.l2 * 1e-9) / bpDx(1e-3, 1, s.l1 * 1e-9) * s.dx, 3);
};
S["fiz12-dalga-biprizma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(bpBol((l) => bpDx(s.d / 1000, s.L, l * 1e-9) * 1000 - s.dx, 100, 2000));
  if (k === 2) return bpR(bpBol((d) => bpDx(d / 1000, s.L, s.lam * 1e-9) * 1000 - s.dx, 0.01, 100), 2);
  if (k === 3) return bpR(bpBol((n) => bpDmm(s.a, n, s.al) - s.d, 1.0001, 5), 2);
  if (k === 4) return Math.round(bpBol((b) => bpDx(s.d / 1000, (s.a + b) / 100, s.lam * 1e-9) * 1000 - s.dx, 0, 1e5));
  { const f = (l) => bpDx(s.d / 1000, 1 + s.dl / 100, l * 1e-9) * 1000 - bpDx(s.d / 1000, 1, l * 1e-9) * 1000 - s.dd; return Math.round(bpBol(f, 100, 2000)); }
};
S["fiz12-dalga-biprizma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bpR(bpDYmm(s.a, s.b, s.n, s.al, s.lam), 3);
  if (k === 2) return bpR(bpBol((n) => bpDYmm(s.a, s.b, n, s.al, s.lam) - s.dx, 1.0001, 5), 2);
  if (k === 3) { const W = 2 * (s.b / 100) * Math.tan(bpDel(s.n, s.al)) * 1000; return Math.round(W / bpDYmm(s.a, s.b, s.n, s.al, s.lam)); }
  if (k === 4) { const N = (s.ng - 1) * s.t * 1e-6 / (s.lam * 1e-9); return bpR(N * s.dx, 2); }
  { const y = (a) => bpDx(bpDmm(a, 1.5, 1) / 1000, (a + s.b) / 100, 6e-7); return bpR(s.dx * y(s.a2) / y(s.a1), 3); }
};
S["fiz12-dalga-biprizma-acik"] = { parts: {
  0: (s) => bpR(bpDmm(s.a, s.n, s.al), 2),
  1: (s) => bpR(bpDYmm(s.a, s.b, s.n, s.al, s.lam), 3),
  2: (s) => bpR(2 * (s.b / 100) * Math.tan(bpDel(s.n, s.al)) * 1000, 1),
} };

// d12-radyo-interferometre: antenler (0, 0) ve (B, 0) noktalarında; kaynak yönü başucundan θ açısında birim vektör
// u = (sin θ, cos θ). Yol farkı, iki antenin u üzerindeki izdüşümleri farkıdır (iç çarpım). Açılar ikiye bölmeyle,
// saçak hızı θ(t) = θ₀ + ωt için Δ(t)'nin sayısal türeviyle bulunur.
const riR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const riSin = { 1: 0.5, 2: 0.6, 3: 0.8 };
const riD = (B, th) => { const u = [Math.sin(th), Math.cos(th)]; return Math.abs((B * u[0] + 0 * u[1]) - (0 * u[0] + 0 * u[1])); }; // th radyan
const riTh = (sn) => Math.asin(sn);
const riBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const riSn = 206265, riCc = 3e8;
const riRes = (lam, B) => lam / B; // rad
S["fiz12-dalga-radyo-interferometre-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return riR(riRes(s.lam / 100, s.B * 1000) * riSn, 1);
  if (k === 2) return Math.round(riD(s.B, riTh(riSin[s.i])));
  if (k === 3) return riR(riD(s.B, riTh(riSin[s.i])) / riCc * 1e9, 1);
  if (k === 4) return riR(riD(s.B, riTh(riSin[s.i])) / s.lam, 1);
  return riR(riRes(riCc / (s.fg * 1e9), s.B * 1000) * riSn, 1);
};
S["fiz12-dalga-radyo-interferometre-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return riR(riBol((B) => riRes(s.lam / 100, B * 1000) * riSn - s.a, 1e-6, 1e9), 1);
  if (k === 2) return riR(riBol((t) => riD(s.B, t) - s.lam, 0, Math.PI / 2) * 180 / Math.PI, 2);
  if (k === 3) return riR(riBol((t) => riD(s.B, t) / riCc - s.tau * 1e-9, 0, Math.PI / 2) * 180 / Math.PI, 1);
  if (k === 4) return riR(riBol((l) => riRes(l, s.B * 1000) * riSn - s.a, 1e-9, 10) * 100, 2);
  return riR((1.22 * 1 / s.D) / riRes(1, s.B * 1000), 1);
};
S["fiz12-dalga-radyo-interferometre-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const th0 = [0, Math.asin(0.6), Math.asin(0.8)][s.j - 1], w = 7.3e-5, B = s.B * 1000, h = 1e-3; const D = (t) => B * Math.sin(th0 + w * t); return riR((D(h) - D(-h)) / (2 * h) / (s.lam / 100) * 60, 1); }
  if (k === 2) { const lam = riBol((l) => riRes(l, s.B * 1000) * riSn - s.a, 1e-9, 100); return riR(riCc / lam / 1e9, 2); }
  if (k === 3) return riR(riRes(s.lmm / 1000, 2 * 6.4e6) * riSn * 1e6, 1);
  if (k === 4) return Math.round(s.d * 1e23 * riRes(s.lmm / 1000, 2 * 6.4e6) / 1.5e11);
  { const t1 = riTh(s.a1 === 1 ? 0.5 : 0.6), t2 = riTh(0.8); return riR((riD(s.B, t2) - riD(s.B, t1)) / s.lam, 1); }
};
S["fiz12-dalga-radyo-interferometre-acik"] = { parts: {
  0: (s) => riR(riRes(s.lam / 100, s.B * 1000) * riSn, 1),
  1: (s) => Math.round(riD(s.B * 1000, riTh(riSin[s.i]))),
  2: (s) => riR(riD(s.B * 1000, riTh(riSin[s.i])) / riCc * 1e6, 2),
} };

// d12-gurultu-kulaklik: gürültü y₁ = sin(ωt) ile karşı ses y₂ = −k·sin(ω(t − Δt)) (ya da faz hatası φ) zamanda örneklenip
// toplanır; toplamın en büyük değeri kalan genliktir. Ters sorular ikiye bölmeyle çözülür. v = 340 m/s.
const gkR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const gkKalan = (phiDeg, k = 1) => { const ph = phiDeg * Math.PI / 180; let m = 0; for (let i = 0; i < 20000; i++) { const t = 2 * Math.PI * i / 20000, y = Math.sin(t) - k * Math.sin(t - ph); m = Math.max(m, Math.abs(y)); } return m; };
const gkBol = (fn, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const gkFaz = (f, dtUs) => 360 * f * dtUs * 1e-6;
const gkDb = (r) => -20 * Math.log10(r);
S["fiz12-dalga-gurultu-kulaklik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let best = 0, bmin = 9; for (let i = 1; i < 400; i++) { const t = i / 400 / s.f, r = gkKalan(360 * s.f * t, -1); if (r < bmin) { bmin = r; best = t; } } return gkR(Math.round(best * s.f * 2) / (2 * s.f) * 1000, 2); } // en küçük kalanı veren kayma (yarım periyot)
  if (k === 2) return gkR(340 / s.f / 2 * 100, 1);
  if (k === 3) return gkR(gkKalan(s.p), 3);
  if (k === 4) return gkR(gkFaz(s.f, s.dt), 1);
  return gkR(s.d / 100 / 340 * 1e6, 1);
};
S["fiz12-dalga-gurultu-kulaklik-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return gkR(gkBol((dt) => gkKalan(gkFaz(s.f, dt)) - s.r, 0, 1e6 / s.f / 6), 1);
  if (k === 2) return Math.round(gkBol((f) => gkKalan(gkFaz(f, s.dt)) - s.r, 0, 1e6 / s.dt / 6));
  if (k === 3) return gkR(gkDb(gkKalan(s.p)), 1);
  if (k === 4) return gkR(gkDb(gkKalan(0, s.kq)), 1);
  return Math.round(340 / (2 * s.D / 100));
};
S["fiz12-dalga-gurultu-kulaklik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return gkR(gkDb(gkKalan(gkFaz(s.f, s.dt))), 1);
  if (k === 2) return gkR(gkKalan(gkFaz(s.f, s.tau - s.d / 100 / 340 * 1e6)), 3);
  if (k === 3) return gkR(gkKalan(s.p, s.kq), 3);
  if (k === 4) { const r = Math.pow(10, -s.D / 20); return Math.round(gkBol((f) => gkKalan(gkFaz(f, s.dt)) - r, 0, 1e6 / s.dt / 6)); }
  return Math.round(340 / Math.abs(s.r2 - s.r1));
};
S["fiz12-dalga-gurultu-kulaklik-acik"] = { parts: {
  0: (s) => gkR(1000 / s.f / 2, 2),
  1: (s) => gkR(gkFaz(s.f, s.dt), 1),
  2: (s) => gkR(gkKalan(gkFaz(s.f, s.dt)), 3),
} };

module.exports = S;
