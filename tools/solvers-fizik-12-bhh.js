// Bağımsız çözümler: questions/fizik-12-bhh.js (#222).
// BHH: hareket küçük zaman adımlarıyla benzetilir (x'' = −ω²x, yarı örtük Euler); istenen konuma ilk varış anı adımlar arasında
// doğrusal ara değerle bulunur. Kapalı T/12, T/6 … kesirleri kullanılmaz.
"use strict";
const S = {};
const r2 = (x) => Math.round(x * 100) / 100;
// x0, v0 (A = 1 birim), hedef x, ilk varış zamanı; yön: v işareti hedefe doğru
const varis = (T, x0, v0, hedef) => {
  const w = 2 * Math.PI / T, dt = T / 200000; let x = x0, v = v0, t = 0;
  for (let i = 0; i < 400000; i++) {
    const vn = v - w * w * x * dt, xn = x + vn * dt;
    if ((x - hedef) * (xn - hedef) <= 0 && xn !== x) return t + dt * (hedef - x) / (xn - x);
    x = xn; v = vn; t += dt;
  }
  return NaN;
};
const w0 = (T) => 2 * Math.PI / T;
S["fiz12-bhh-faz-zaman-kolay"] = (s) => {
  const k = s.kurgu, T = s.T;
  if (k === 1) return r2(varis(T, 0, w0(T), 0.5));
  if (k === 2) return r2(varis(T, 0, w0(T), Math.SQRT1_2));
  if (k === 3) return r2(varis(T, 0, w0(T), Math.sqrt(3) / 2));
  if (k === 4) return r2(varis(T, 1, 0, 0.5));
  // −A/2'den +A/2'ye: −A/2'de hız pozitif (|v| = ω√(1 − 1/4))
  return r2(varis(T, -0.5, w0(T) * Math.sqrt(0.75), 0.5));
};

// ters: periyot, benzetilen varış süresi ölçülen süreye eşitlenerek (ikiye bölme)
const tersT = (olc, f) => { let lo = 1e-4, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) < olc) lo = m; else hi = m; } return (lo + hi) / 2; };
const r1 = (x) => Math.round(x * 10) / 10;
S["fiz12-bhh-faz-periyot-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return r1(tersT(s.t, (T) => varis(T, 0, w0(T), 0.5)));
  if (k === 2) return r1(tersT(s.t, (T) => varis(T, 0, w0(T), Math.SQRT1_2)));
  if (k === 3) return r1(tersT(s.t, (T) => varis(T, 1, 0, 0.5)));
  return r1(tersT(s.t, (T) => varis(T, -0.5, w0(T) * Math.sqrt(0.75), 0.5)));
};
// periyot düzenekten (π² = 10 verisi: g = 10 = π² olduğu için 2π√(L/g) = 2√L) ; zaman benzetimle
const PI2 = 10;
S["fiz12-bhh-faz-duzenek-zor"] = (s) => {
  const k = s.kurgu; let T;
  if (k === 1) T = 2 * Math.sqrt(PI2 * s.L / 10);
  else if (k === 2) T = 2 * Math.sqrt(PI2 * s.m / s.k);
  else if (k === 3) T = 2 * Math.sqrt(PI2 * s.d / 10);
  else if (k === 4) T = s.tau / s.N;
  else T = 2 * Math.sqrt(PI2 * s.L / 1.6);
  T = r1(T);
  if (k === 3) return r2(varis(T, 0, w0(T), Math.sqrt(3) / 2));
  if (k === 5) return r2(varis(T, 1, 0, 0.5));
  return r2(varis(T, 0, w0(T), 0.5));
};
S["fiz12-bhh-faz-zaman-acik"] = { parts: { 0: (s) => r1(2 * Math.sqrt(PI2 * s.m / s.k)), 1: (s) => { const T = r1(2 * Math.sqrt(PI2 * s.m / s.k)); return r2(varis(T, 0, w0(T), 0.5)); } } };

// Üst blok: birlikte salınım benzetilir (x'' = −k/(M+m)·x); her adımda üst bloğun gereksinim duyduğu kuvvet m·|a| ile
// μ·m·g karşılaştırılır. Sınır genliği ikiye bölmeyle (kayma başlamayan en büyük A) bulunur.
const enBuyukIvme = (w2, A) => { const T = 2 * Math.PI / Math.sqrt(w2), dt = T / 4000; let x = A, v = 0, amax = 0; for (let i = 0; i < 4000; i++) { const a = -w2 * x; amax = Math.max(amax, Math.abs(a)); v += a * dt; x += v * dt; } return amax; };
const sinirA = (w2, mu) => { let lo = 0, hi = 10; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (enBuyukIvme(w2, m) <= mu * 10) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-bhh-ust-blok-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(100 * sinirA(s.k / (s.M + s.m), s.mu));
  if (k === 2) return r2(s.m * enBuyukIvme(s.k / (s.M + s.m), s.A / 100));
  if (k === 3) return r2(enBuyukIvme(s.k / (s.M + s.m), s.A / 100));
  if (k === 4) return r2(100 * sinirA(40 * s.fr * s.fr, s.mu));
  return r2(2 * Math.sqrt(PI2 * (s.M + s.m) / s.k));
};
S["fiz12-bhh-ust-blok-orta"] = (s) => {
  const k = s.kurgu, bol = (g, lo, hi) => { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(m)) lo = m; else hi = m; } return (lo + hi) / 2; };
  if (k === 1) return r2(enBuyukIvme(s.k / (s.M + s.m), s.A / 100) / 10);
  if (k === 2) return r1(bol((Mt) => 100 * sinirA(s.k / Mt, s.mu) < s.A, 0.01, 100) - s.m);
  if (k === 3) return r2(enBuyukIvme(40 * s.fr * s.fr, s.A / 100) / 10);
  if (k === 4) return r2(bol((Mt) => 100 * sinirA(s.k / Mt, s.mu) < s.A, 0.01, 100));
  return r2(bol((fr) => enBuyukIvme(40 * fr * fr, s.A / 100) <= s.mu * 10, 0, 100));
};
S["fiz12-bhh-ust-blok-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w2 = s.k / (s.M + s.m), A = sinirA(w2, s.mu); return r2(Math.sqrt(w2) * A); }
  if (k === 2) { const A = sinirA(s.k / (s.M + s.m), s.mu); return Math.round(1000 * 0.5 * s.k * A * A) / 1000; }
  if (k === 3) { const mu = 1, k0 = 100, A1 = sinirA(k0 / (s.M + s.m1), mu), A2 = sinirA(k0 / (s.M + s.m2), mu); return r1(s.A1 * A2 / A1); }
  if (k === 4) return r2(100 * sinirA(40 * Math.pow(s.N / 60, 2), s.mu));
  return r2(s.m * enBuyukIvme(40 / (s.T * s.T), s.A / 100));
};
S["fiz12-bhh-ust-blok-acik"] = { parts: { 0: (s) => r1(100 * sinirA(s.k / (s.M + s.m), s.mu)), 1: (s) => r2(2 * Math.sqrt(PI2 * (s.M + s.m) / s.k)) } };
// eşleşme: her salınıcının başa dönüş anları T'nin katlarıdır; ilk ortak an tarama ile (T'ler sarkaçta 2π√(L/g), g = π²)
const Tsar = (L) => 2 * Math.PI * Math.sqrt(L / (Math.PI * Math.PI));
const Tyay = (m, k, pi) => 2 * pi * Math.sqrt(m / k);
const ortak = (...Ts) => { for (let i = 1; i < 100000; i++) { const t = i * Ts[0]; if (Ts.every((T) => Math.abs(t / T - Math.round(t / T)) < 1e-6)) return t; } return NaN; };
S["fiz12-bhh-eslesme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(ortak(Tsar(s.L1), Tsar(s.L2)));
  if (k === 2) return r1(ortak(Tyay(s.m1, 100, 3), Tyay(s.m2, 100, 3)));
  if (k === 3) return r1(ortak(s.a / 10, s.b / 10));
  if (k === 4) return Math.round(ortak(Tsar(s.L1), Tsar(s.L2)) / Tsar(s.L1));
  return r1(ortak(Tsar(s.L1), Tsar(s.L2)));
};
// ters: "aynı sürede biri n, öteki n + 1 salınım" koşulundan ikiye bölme
const bol2 = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-bhh-eslesme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r2(bol2((L) => s.n * Tsar(s.L1) - (s.n + 1) * Tsar(L), 0.001, s.L1));
  if (k === 2) return r1(bol2((m) => s.n * Tyay(s.m1, s.k, Math.PI) - (s.n + 1) * Tyay(m, s.k, Math.PI), 0.001, s.m1));
  if (k === 3) return r2(s.n * s.T1 / (s.n + 1));
  if (k === 4) return r2(bol2((L) => s.n * Tsar(L) - (s.n + 1) * Tsar(s.L2), s.L2, 100));
  return r1(bol2((kk) => s.n * Tyay(s.m, s.k1, Math.PI) - (s.n + 1) * Tyay(s.m, kk, Math.PI), s.k1, 1e5));
};
S["fiz12-bhh-eslesme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const T1 = Tsar(s.L1), T2 = Tsar(s.L2); return r2(bol2((t) => (2 * Math.PI * t / T2 - 2 * Math.PI * t / T1) - Math.PI, 0, 1000)); }
  if (k === 2) { const T1 = Tsar(s.L1); return Math.round(2 * ortak(T1, Tsar(s.L2)) / T1); }
  if (k === 3) return r1(ortak(Tsar(s.L), 2 * Math.sqrt(10 * s.mk / s.kk)));
  if (k === 4) { const T1 = s.t / s.q; return r2(Math.pow(T1 / (2 * Math.PI), 2) * Math.PI * Math.PI); }
  return r1(ortak(Tsar((s.a / 20) ** 2), Tsar((s.b / 20) ** 2), Tsar((s.c / 20) ** 2)));
};
S["fiz12-bhh-eslesme-acik"] = { parts: { 0: (s) => r1(ortak(Tsar(s.L1), Tsar(s.L2))), 1: (s) => Math.round(ortak(Tsar(s.L1), Tsar(s.L2)) / Tsar(s.L1)) } };
// enerji paylaşımı: x(t) = A·sin(ωt) benzetimi; E_k, E_p doğrudan hesaplanır, koşullar zaman taramasıyla
const Ek = (k, A, x) => 0.5 * k * (A * A - x * x), Ep = (k, x) => 0.5 * k * x * x;
const tara = (T, kosul, n = 200000) => { let say = 0; for (let i = 0; i < n; i++) { const t = (i + 0.5) * T / n; if (kosul(t)) say++; } return say / n; };
S["fiz12-bhh-enerji-paylasimi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(100 * Ek(1, s.A, s.x) / Ep(1, s.A));
  if (k === 2) return r1(bol2((x) => Ek(1, s.A, x) - Ep(1, x), 0, s.A));
  if (k === 3) { const w = 1, A = s.vm / w; const x = s.q * A; return r2(w * Math.sqrt(2 * Ek(1, A, x))); }
  if (k === 4) return r2(Ek(1, s.A, s.x) / Ep(1, s.x));
  return r2(Ek(s.k, s.A, s.q * s.A));
};
S["fiz12-bhh-enerji-paylasimi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(bol2((x) => Ek(1, s.A, x) - s.n * Ep(1, x), 0, s.A));
  if (k === 2) return r1(bol2((x) => Math.sqrt(2 * Ek(1, s.A, x)) / s.A - s.q, 0, s.A));
  if (k === 3) return r1(100 * Math.sqrt(2 * (s.Ek + Ep(s.k, s.x / 100)) / s.k));
  if (k === 4) return r1(bol2((A) => s.w * Math.sqrt(Math.max(0, A * A - s.x * s.x)) - s.v, s.x, 1000));
  return r1(bol2((x) => Ep(1, x) / Ep(1, s.A) - s.p / 100, 0, s.A));
};
S["fiz12-bhh-enerji-paylasimi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w = 2 * Math.PI / s.T; return r2(bol2((t) => Ek(1, 1, Math.sin(w * t)) - Ep(1, Math.sin(w * t)), 0, s.T / 4)); }
  if (k === 2) return r1(100 * tara(1, (t) => { const x = Math.sin(2 * Math.PI * t); return Ek(1, 1, x) > s.n * Ep(1, x); }));
  if (k === 3) { const v1 = Math.sqrt(2 * Ek(1, 1, 0.5)), v2 = Math.sqrt(2 * Ek(1, s.k, 0.5)); return r2(v2 / v1); }
  if (k === 4) return r1(bol2((th) => Ek(1, s.t0, th) - Ep(1, th), 0, s.t0));
  { const w2 = (s.v1 * s.v1 - s.v2 * s.v2) / (s.x2 * s.x2 - s.x1 * s.x1); return Math.round(Math.sqrt(s.x1 * s.x1 + s.v1 * s.v1 / w2)); }
};
S["fiz12-bhh-enerji-paylasimi-acik"] = { parts: { 0: (s) => r2(0.5 * s.k * s.A * s.A), 1: (s) => r2(Math.sqrt(2 * Ek(s.k, s.A, s.A / 2) / s.m)) } };
// b12-sarkac-gerilme: sarkaç denklemi θ'' = −(g/L)·sin θ sayısal çözülür (küçük açılı sorularda sin θ ≈ θ ile), hız ve gerilme
// benzetimden okunur; büyük açılı sorular enerji ve Newton yasasıyla ayrıca hesaplanır.
const gS = 10;
const sarkacBenzet = (L, th0, dogrusal) => { // en alttaki açısal hız (rad/s): θ = 0'a varana kadar adım adım
  let th = th0, w = 0; const dt = 1e-5;
  while (th > 0) { const a = -(gS / L) * (dogrusal ? th : Math.sin(th)); w += a * dt; th += w * dt; }
  return Math.abs(w);
};
const COS0 = { 30: 0.866, 37: 0.8, 45: Math.SQRT1_2, 53: 0.6, 60: 0.5 };
S["fiz12-bhh-sarkac-gerilme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const L = gS * Math.pow(s.T / (2 * 3.14), 2); return r1(100 * sarkacBenzet(L, s.A / 100 / L, true) * L); }
  if (k === 2) return r2(sarkacBenzet(s.L, s.A / s.L, true) * s.L);
  if (k === 3) { const v = sarkacBenzet(s.L, s.A / s.L, true) * s.L; return r2(s.m * gS + s.m * v * v / s.L); }
  if (k === 4) return r2(gS / s.L * s.A);
  { const v = sarkacBenzet(s.L, s.A / s.L, true) * s.L; return r1(0.5 * s.m * v * v * 1000); }
};
S["fiz12-bhh-sarkac-gerilme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(100 * bol2((A) => sarkacBenzet(s.L, A / s.L, true) * s.L - s.v, 1e-6, 1));
  if (k === 2) return r1(100 * bol2((A) => { const v = sarkacBenzet(s.L, A / s.L, true) * s.L; return s.m * gS + s.m * v * v / s.L - s.T; }, 1e-6, s.L));
  if (k === 3) { const w = Math.sqrt(gS / s.L), x = s.A / s.k; return r2(w * Math.sqrt(s.A * s.A - x * x)); }
  if (k === 4) return r1(100 * s.v * s.T / (2 * 3.14));
  { const t0 = s.A / s.L, v = sarkacBenzet(s.L, t0, true) * s.L, Tmax = gS + v * v / s.L, Tmin = gS * (1 - t0 * t0 / 2); return Math.round(1000 * Tmax / Tmin) / 1000; }
};
S["fiz12-bhh-sarkac-gerilme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const th = s.t0 * 3.14 / 180, gercek = Math.sqrt(2 * gS * (1 - COS0[s.t0])), bhh = th * Math.sqrt(gS); return r1(100 * (bhh / gercek - 1)); }
  if (k === 2) { const v2 = 2 * gS * (1 - COS0[s.t0]); return r1(s.m * gS + s.m * v2); }
  if (k === 3) return [30, 37, 53, 60].find((a) => Math.abs(3 - 2 * COS0[a] - s.k) < 1e-9);
  if (k === 4) return r2(Math.sqrt(2 * gS * s.L * (COS0[s.t1] - COS0[s.t0])));
  return r2(s.m * gS * s.L * (1 - COS0[s.t0]));
};
S["fiz12-bhh-sarkac-gerilme-acik"] = { parts: { 0: (s) => r2(sarkacBenzet(s.L, s.A / s.L, true) * s.L), 1: (s) => { const v = sarkacBenzet(s.L, s.A / s.L, true) * s.L; return r2(s.m * gS + s.m * v * v / s.L); } } };

// b12-yay-kesme: yay, eşit küçük halkalardan oluşan bir zincir gibi modellenir: L boyunda N_h halka seri (her halka k₀·N_h);
// parça kaç halka içeriyorsa seri formülle toplanır. Periyot, kütle-yay denkleminin sayısal tümleviyle (yarı periyot) bulunur.
const halkaSabiti = (k0) => k0 * 360; // 360 halka
const parcaK = (k0, oran) => { const nh = Math.round(360 * oran); let ters = 0; for (let i = 0; i < nh; i++) ters += 1 / halkaSabiti(k0); return 1 / ters; };
const seri = (a, b) => 1 / (1 / a + 1 / b);
const perNum = (m, k) => { // x'' = -(k/m)x; x(0)=1, v=0; ilk dönüşe (x en küçük) kadar süre × 2
  const w2 = k / m, dt = 1e-4 * Math.sqrt(m / k); let x = 1, v = 0, t = 0, vEski = 0;
  for (let i = 0; i < 1e7; i++) { const a1 = -w2 * x; v += a1 * dt / 2; x += v * dt; v += -w2 * x * dt / 2; t += dt; if (vEski < 0 && v >= 0) return 2 * (t - dt / 2) * 10 / (Math.PI * Math.PI) * (Math.PI * Math.PI / 10); vEski = v; } return NaN; };
const PI2a = 10; // kalıp π² ≈ 10 kullanır: T = √(4π² m/k) → √(40 m/k); sayısal periyot π² = 10 ölçeğine taşınır
const perKalip = (m, k) => perNum(m, k) * Math.sqrt(PI2a) / Math.PI;
S["fiz12-bhh-yay-kesme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(parcaK(s.k0, 1 / s.n));
  if (k === 2) return Math.round(parcaK(s.k0, s.L1 / s.L));
  if (k === 3) return r2(perNum(1, parcaK(100, 1 / s.n)) / perNum(1, 100));
  if (k === 4) return Math.round(parcaK(s.k0, 0.5) * 2);
  return r2(perKalip(s.m, parcaK(s.k0, 1 / s.n)));
};
S["fiz12-bhh-yay-kesme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { for (let n = 1; n <= 20; n++) if (Math.abs(s.T / Math.sqrt(n) - s.T2) < 0.006) return n; return NaN; }
  if (k === 2) return r1(s.k / (parcaK(1, 1 / s.n)));
  if (k === 3) return r1(seri(s.k1, s.k2));
  if (k === 4) { const L = s.L1 + s.L2; return Math.round(parcaK(s.k0, s.L1 / L) + parcaK(s.k0, s.L2 / L)); }
  return r1(s.fr * Math.sqrt(s.n * parcaK(1, 1 / s.n)));
};
S["fiz12-bhh-yay-kesme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const L = s.L1 + s.L2; return r2(perKalip(s.m, parcaK(s.k0, s.L1 / L) + parcaK(s.k0, s.L2 / L))); }
  if (k === 2) return r2(s.T0 * perNum(s.M, parcaK(1, 1 / s.n)) / perNum(s.m, 1));
  if (k === 3) { const p = parcaK(s.k0, 1 / 3); return r1(seri(p, p) + p); }
  if (k === 4) { const kk = parcaK(s.k0, 1 / s.n); return r2(perKalip(s.m, kk)); }
  return r2(0.5 * parcaK(s.k0, 1 / s.n) * Math.pow(s.A / 100, 2));
};
S["fiz12-bhh-yay-kesme-acik"] = { parts: { 0: (s) => Math.round(parcaK(s.k0, 1 / s.n)), 1: (s) => r2(perNum(1, parcaK(50, 1 / s.n)) / perNum(1, 50)) } };

// --- b12-egik-yay: eğim boyunca hareket denklemi x'' = g·sin θ − (k/m)·x (x: yayın uzaması) RK4 ile çözülür ---
const EG_SIN = { 30: 0.5, 37: 0.6, 53: 0.8 };
// x0: başlangıç uzaması, v0: başlangıç hızı (aşağı +); her adımda gozlem(t, x, v) çağrılır, true dönerse durur
const egSim = (m, k, sn, x0, v0, gozlem, T = 60, n = 200000) => {
  const dt = T / n, a = (x) => 10 * sn - k / m * x; let x = x0, v = v0, t = 0;
  for (let i = 0; i < n; i++) {
    const k1x = v, k1v = a(x), k2x = v + k1v * dt / 2, k2v = a(x + k1x * dt / 2), k3x = v + k2v * dt / 2, k3v = a(x + k2x * dt / 2), k4x = v + k3v * dt, k4v = a(x + k3x * dt);
    const xn = x + (k1x + 2 * k2x + 2 * k3x + k4x) * dt / 6, vn = v + (k1v + 2 * k2v + 2 * k3v + k4v) * dt / 6;
    if (gozlem(t + dt, xn, vn, x, v)) return { t: t + dt, x: xn, v: vn };
    x = xn; v = vn; t += dt;
  }
  return { t, x, v };
};
const egMax = (m, k, sn, x0, v0) => { let mx = -1e9, vm = 0; const ilkT = 2 * Math.PI * Math.sqrt(m / k) * 1.2; egSim(m, k, sn, x0, v0, (t, x, v) => { mx = Math.max(mx, x); vm = Math.max(vm, Math.abs(v)); return false; }, ilkT, 20000); return { mx, vm }; };
const egPer = (m, k, sn) => { let n = 0, son = 0; const r = egSim(m, k, sn, 0, 0, (t, x, v, xo, vo) => { if (vo > 0 && v <= 0) { n++; son = t; } return n === 2; }, 100, 400000); return son - (r ? 0 : 0) - egIlkTepe(m, k, sn); };
const egIlkTepe = (m, k, sn) => egSim(m, k, sn, 0, 0, (t, x, v, xo, vo) => vo > 0 && v <= 0, 100, 400000).t;
const egr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-bhh-egik-yay-kolay"] = (s) => {
  const k = s.kurgu, sn = EG_SIN[s.th];
  if (k === 1) { const r = egMax(s.m, s.k, sn, 0, 0); return egr(r.mx / 2 * 100, 1); }
  if (k === 2) return egr(egPer(s.m, s.k, sn), 2);
  if (k === 3) return egr(egMax(s.m, s.k, sn, 0, 0).mx * 100, 1);
  if (k === 4) return egr(egMax(s.m, s.k, sn, 0, 0).vm, 2);
  let lo = 1, hi = 1e5; for (let i = 0; i < 100; i++) { const kk = (lo + hi) / 2; if (egMax(s.m, kk, sn, 0, 0).mx / 2 > s.x / 100) lo = kk; else hi = kk; } return egr((lo + hi) / 2, 0);
};
S["fiz12-bhh-egik-yay-orta"] = (s) => {
  const k = s.kurgu, sn = EG_SIN[s.th];
  if (k === 1) { const x0 = s.m * 10 * sn / s.k; return egr(egMax(s.m, s.k, sn, x0 + s.d / 100, 0).vm, 2); }
  if (k === 2) return egr((egMax(s.m, s.k, 0.8, 0, 0).mx - egMax(s.m, s.k, EG_SIN[s.t1], 0, 0).mx) / 2 * 100, 1);
  if (k === 3) { const m = 1, kk = m * 10 * sn / (s.x / 100); return egr(egPer(m, kk, sn), 2); }
  if (k === 4) return egr(egMax(s.m, s.k, sn, -s.c / 100, 0).vm, 2);
  const x0 = s.m * 10 * sn / s.k, Tp = 2 * Math.PI * Math.sqrt(s.m / s.k); return egr(egSim(s.m, s.k, sn, x0 + 0.05, 0, (t, x) => x <= x0, Tp, 400000).t, 3);
};
S["fiz12-bhh-egik-yay-zor"] = (s) => {
  const k = s.kurgu, sn = EG_SIN[s.th];
  if (k === 1) { const x0 = s.m * 10 * sn / s.k; return egr(egMax(s.m, s.k, sn, x0, s.v).mx * 100, 1); }
  if (k === 2) { const x0 = s.m * 10 * sn / s.k, hedef = s.q * x0; return egr(Math.abs(egSim(s.m, s.k, sn, 0, 0, (t, x) => x >= hedef).v), 2); }
  if (k === 3) return egr(0.5 * s.k * Math.pow(egMax(s.m, s.k, sn, 0, 0).mx, 2), 2);
  if (k === 4) { const x0 = s.m * 10 * sn / s.k, Tp = 2 * Math.PI * Math.sqrt(s.m / s.k); return egr(egSim(s.m, s.k, sn, 0, 0, (t, x) => x >= s.fr * x0, Tp, 400000).t, 3); }
  const r = egMax(s.m, s.k, sn, 0, 0); return egr(0.5 * s.m * r.vm * r.vm * 1000, 1);
};
S["fiz12-bhh-egik-yay-acik"] = { parts: {
  0: (s) => egr(egMax(s.m, s.k, s.sn, 0, 0).mx / 2 * 100, 1),
  1: (s) => egr(egPer(s.m, s.k, s.sn), 2),
  2: (s) => egr(egMax(s.m, s.k, s.sn, 0, 0).vm, 2),
} };

// --- b12-u-boru: sıvı sütunu için x'' = −(g·(sin θ₁ + sin θ₂)/L)·x (dik kollarda sin = 1) RK4 ile; fark h = 2x ---
const ubSim = (kf, x0, v0, dur, T, n = 200000) => { const dt = T / n, a = (x) => -kf * x; let x = x0, v = v0, t = 0;
  for (let i = 0; i < n; i++) { const k1x = v, k1v = a(x), k2x = v + k1v * dt / 2, k2v = a(x + k1x * dt / 2), k3x = v + k2v * dt / 2, k3v = a(x + k2x * dt / 2), k4x = v + k3v * dt, k4v = a(x + k3x * dt);
    const xn = x + (k1x + 2 * k2x + 2 * k3x + k4x) * dt / 6, vn = v + (k1v + 2 * k2v + 2 * k3v + k4v) * dt / 6; if (dur(t + dt, xn, vn, x, v)) return { t: t + dt, x: xn, v: vn }; x = xn; v = vn; t += dt; }
  return { t, x, v }; };
const ubKf = (Lcm, s1 = 1, s2 = 1) => 10 * (s1 + s2) / (Lcm / 100);
const ubPer = (kf) => { let ilk = -1; let r = null; const T = 50 / Math.sqrt(kf) ; ubSim(kf, 0.01, 0, (t, x, v, xo, vo) => { if (vo < 0 && v >= 0) { if (ilk < 0) ilk = t; else { r = t - ilk; return true; } } return false; }, T, 400000); return r; };
const ubVmax = (kf, A) => { let vm = 0; ubSim(kf, A, 0, (t, x, v) => { vm = Math.max(vm, Math.abs(v)); return false; }, 7 / Math.sqrt(kf), 40000); return vm; };
const ubr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-bhh-u-boru-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ubr(ubPer(ubKf(s.L)), 2);
  if (k === 2) { let lo = 1, hi = 1e4; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (ubPer(ubKf(m)) < s.T) lo = m; else hi = m; } return ubr((lo + hi) / 2, 1); }
  if (k === 3) return ubr(ubVmax(ubKf(s.L), s.A / 100), 2);
  if (k === 4) return ubr(1 / ubPer(ubKf(s.L)), 2);
  return ubr(ubPer(ubKf(s.L2)) / ubPer(ubKf(s.L1)), 2);
};
S["fiz12-bhh-u-boru-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ubr(ubPer(ubKf(s.L, EG_SIN[s.th], EG_SIN[s.th])), 2);
  if (k === 2) { const kf = ubKf(s.L); return ubr(ubSim(kf, 0.02, 0, (t, x) => x <= 0, 2 * Math.PI / Math.sqrt(kf), 400000).t, 3); }
  if (k === 3) return ubr(ubVmax(ubKf(s.L), s.h / 200), 2);
  if (k === 4) return ubr(ubKf(s.L) * s.A / 100, 2);
  return ubr(ubPer(ubKf(s.V / s.Ak)), 2);
};
S["fiz12-bhh-u-boru-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const A = s.Ak * 1e-4, x = s.x / 100; let E = 0; const n = 1000; for (let i = 0; i < n; i++) { const xi = (i + 0.5) / n * x; E += s.rho * A * 10 * 2 * xi * x / n; } return ubr(E * 1000, 1); }
  if (k === 2) { const kf = ubKf(s.L); return ubr(Math.abs(ubSim(kf, s.h / 200, 0, (t, x) => x <= s.dd / 200, 2 * Math.PI / Math.sqrt(kf), 400000).v), 3); }
  if (k === 3) return ubr(ubPer(ubKf(s.L, s.s1, s.s2)), 2);
  if (k === 4) return ubr(s.t / ubPer(ubKf(s.L)), 1);
  const kf = ubKf(s.L); return ubr(ubSim(kf, 0.02, 0, (t, x) => x <= s.fr * 0.02, 2 * Math.PI / Math.sqrt(kf), 400000).t, 3);
};
S["fiz12-bhh-u-boru-acik"] = { parts: {
  0: (s) => ubr(ubPer(ubKf(s.L)), 2),
  1: (s) => ubr(ubVmax(ubKf(s.L), s.h / 200), 2),
  2: (s) => ubr(ubKf(s.L) * s.h / 200, 2),
} };

// --- b12-iki-parcali: her parçanın süresi ayrı hesaplanır (yarım periyot = π/ω, π = 3,14 metindeki gibi);
//     ters sorular ikiye bölmeyle; duvar bölümü x = A·sin(ωt) eşitliğinin sayısal çözümüyle. ---
const ipPi = 3.14, ipG = 10;
const ipYarim = (w) => ipPi / w;
const ipBis = (fn, hedef, a, b) => { let fa = fn(a) - hedef; for (let i = 0; i < 300; i++) { const m = (a + b) / 2, fm = fn(m) - hedef; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const ipr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const ipSarkac = (L, Ls) => ipYarim(Math.sqrt(ipG / L)) + ipYarim(Math.sqrt(ipG / Ls));
const ipYay = (m, k1, k2) => ipYarim(Math.sqrt(k1 / m)) + ipYarim(Math.sqrt(k2 / m));
// duvar: x/A = sin(ωt) eşitliğinin ilk kökü (ωt, radyan; metindeki gibi derece→radyan dönüşümünde π = 3,14)
const ipDuvar = (oran, w) => { const fz = ipBis((x) => Math.sin(x), oran, 0, Math.PI / 2); return (ipPi + 2 * fz * 180 / Math.PI * ipPi / 180) / w; };
S["fiz12-bhh-iki-parcali-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ipr(ipSarkac(s.L, s.Ls), 2);
  if (k === 2) return ipr(ipYay(s.m, s.k1, s.k2), 2);
  if (k === 3) return ipr(ipYarim(Math.sqrt(s.k / s.m)), 2);
  if (k === 4) { const h = 1 * (s.t1 * s.t1) / 2; return ipr(Math.sqrt(2 * h / s.q), 1); }
  return ipr(ipSarkac(1, s.q) / (2 * ipYarim(Math.sqrt(ipG))), 3);
};
S["fiz12-bhh-iki-parcali-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Ls = ipBis((x) => ipSarkac(s.L, x), s.T, 1e-6, s.L); return ipr(s.L - Ls, 2); }
  if (k === 2) return ipr(ipBis((k2) => -ipYay(s.m, s.k1, k2), -s.T, 1, 1e5), 0);
  if (k === 3) return ipr(ipYarim(Math.sqrt(s.k / s.m)) + 2 * s.D / s.v, 2);
  if (k === 4) return ipr(Math.sqrt(s.k1 * s.A1 * s.A1 / s.k2), 1);
  { const v2 = 2 * ipG * s.h / 100; return ipr(s.m * ipG + s.m * v2 / s.Ls, 1); }
};
S["fiz12-bhh-iki-parcali-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ipr(ipDuvar(s.al / s.t0, Math.sqrt(ipG / s.L)), 2);
  if (k === 2) { const h = 1 - Math.cos(s.t1 * Math.PI / 180); return ipr(Math.acos(1 - h / s.q) * 180 / Math.PI, 1); }
  if (k === 3) return ipr(ipYay(s.m, s.k1, s.k2) + 2 * s.D / s.v, 2);
  if (k === 4) { let n = 0, t = 0; const T = ipSarkac(s.L, s.Ls); while (t + T <= s.t) { t += T; n++; } return n; }
  return ipr(ipDuvar(s.a / s.A, Math.sqrt(s.k / s.m)), 3);
};
S["fiz12-bhh-iki-parcali-acik"] = { parts: {
  0: (s) => ipr(ipSarkac(s.L, s.Ls), 2),
  1: (s) => ipr(1 / ipSarkac(s.L, s.Ls), 3),
  2: (s) => ipr(s.t1 * Math.sqrt(s.L / s.Ls), 1),
} };

// --- b12-iki-kutle-yay: ω² = k·(1/m₁ + 1/m₂) (iki hareket denkleminin farkından); genlik paylaşımı kütle merkezi
//     koşulundan, hızlar momentum + enerjiden; ters sorular ikiye bölmeyle (π = 3,14 metindeki gibi). ---
const ikPi = 3.14, ikU = 1.66e-27;
const ikW = (m1, m2, k) => Math.sqrt(k * (1 / m1 + 1 / m2));
const ikBis = (fn, hedef, a, b) => { let fa = fn(a) - hedef; for (let i = 0; i < 300; i++) { const m = (a + b) / 2, fm = fn(m) - hedef; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const ikr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-bhh-iki-kutle-yay-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ikr(2 * ikPi / ikW(s.m1, s.m2, s.k), 2);
  if (k === 2) return ikr(1 / (1 / s.m1 + 1 / s.m2), 2);
  if (k === 3) { const A1 = ikBis((a) => s.m1 * a - s.m2 * (s.x0 - a), 0, 0, s.x0); return ikr(A1, 1); }
  if (k === 4) return ikr(2 * ikPi / ikW(s.m, s.m, s.k), 2);
  return ikr(ikW(ikU, s.A2 * ikU, s.k) / (2 * ikPi) / 1e13, 2);
};
S["fiz12-bhh-iki-kutle-yay-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ikr(ikBis((kk) => 2 * ikPi / ikW(s.m1, s.m2, kk), s.T, 1e5, 1e-3), 0);
  if (k === 2) { const E = 0.5 * s.k * Math.pow(s.x0 / 100, 2), v1 = Math.sqrt(2 * E / (s.m1 * (1 + s.m1 / s.m2))); return ikr(v1, 2); }
  if (k === 3) { const v1 = 1, v2 = s.m1 / s.m2, E1 = 0.5 * s.m1 * v1 * v1, E2 = 0.5 * s.m2 * v2 * v2; return ikr(E1 / (E1 + E2), 2); }
  if (k === 4) return ikr(Math.sqrt(s.k0 || 1) * (ikW(s.m1, 1e12, 1) / ikW(s.m1, s.m2, 1)), 3);
  return ikr(ikW(s.c, s.d, 1) / ikW(s.a, s.b, 1), 3);
};
S["fiz12-bhh-iki-kutle-yay-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const vcm = s.m1 * s.v0 / (s.m1 + s.m2), Ek = 0.5 * s.m1 * s.v0 * s.v0 - 0.5 * (s.m1 + s.m2) * vcm * vcm; return ikr(100 * Math.sqrt(2 * Ek / s.k), 1); }
  if (k === 2) { // esnek çarpışma ile aynı son durum: yay doğal boyuna döndüğünde
    const v2 = 2 * s.m1 * s.v0 / (s.m1 + s.m2); return ikr(v2, 2); }
  if (k === 3) return ikr(ikPi / 2 / ikW(s.m1, s.m2, s.k), 3);
  if (k === 4) return ikr(ikBis((m2) => 2 * ikPi / ikW(s.m1, m2, s.k), s.T, 1e-4, 1e4), 2);
  { const w = 2 * ikPi * 3e8 / (s.l * 1e-6); return ikr(ikBis((kk) => ikW(s.a * ikU, s.b * ikU, kk), w, 0, 1e5), 0); }
};
S["fiz12-bhh-iki-kutle-yay-acik"] = { parts: {
  0: (s) => ikr(2 * ikPi / ikW(s.m1, s.m2, s.k), 2),
  1: (s) => ikr(s.x0 / (1 + s.m1 / s.m2), 1),
  2: (s) => { const E = 0.5 * s.k * Math.pow(s.x0 / 100, 2); return ikr(Math.sqrt(2 * E / (s.m1 * (1 + s.m1 / s.m2))), 2); },
} };

// b12-sarkac-hizalanma: iki salınıcının fazları zamanla simüle edilir; t, faz farkının tam bir salınıma (ya da yarıma)
// ulaştığı ilk an olarak küçük adımlarla taranıp ikiye bölme ile bulunur (kapalı formül kullanılmaz).
const hzR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const hzPer = (L, g = Math.PI * Math.PI) => 2 * Math.PI * Math.sqrt(L / g);
const hzIlk = (Ts, hedef = 1) => { // en kısa ve en uzun periyot arasındaki faz farkı ilk kez 'hedef' salınım olduğunda
  const fark = (t) => { const ph = Ts.map((T) => t / T); return Math.max(...ph) - Math.min(...ph); };
  let lo = 0, hi = 1e-3; while (fark(hi) < hedef) { lo = hi; hi *= 1.5; }
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (fark(m) < hedef) lo = m; else hi = m; } return hi;
};
const hzDon = (Ts) => { // hepsinin BIRAKILDIĞI uca birlikte döndüğü ilk an: ilk salınıcının tam periyotları tek tek denenir
  for (let n = 1; n <= 100000; n++) { const t = n * Ts[0]; if (Ts.every((T) => Math.cos((2 * Math.PI * t) / T) > 1 - 1e-9)) return t; } return NaN;
};
S["fiz12-bhh-sarkac-hizalanma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hzR(hzDon([hzPer(s.L1), hzPer(s.L2)]), 1);
  if (k === 2) return hzR(hzDon([s.T1, s.T2]), 1);
  if (k === 3) return hzR(hzDon([hzPer(s.L1), hzPer(s.L2)]) / hzPer(s.L1), 0);
  if (k === 4) { let lo = s.T2 * 1.0001, hi = 100 * s.T2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (hzIlk([m, s.T2]) > s.t) lo = m; else hi = m; } return hzR(lo, 2); }
  return hzR(hzDon([1 / s.f1, 1 / s.f2]), 1);
};
S["fiz12-bhh-sarkac-hizalanma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const T1 = hzPer(s.L1); let lo = 1e-4, hi = s.L1 * 0.9999; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (hzIlk([T1, hzPer(m)]) < s.t) lo = m; else hi = m; } return hzR(lo, 2); }
  if (k === 2) return hzR(hzIlk([hzPer(s.L1), hzPer(s.L2)]) / hzPer(s.L2), 0);
  if (k === 3) return hzR(hzIlk([hzPer(s.L1), hzPer(s.L2)], 0.5), 1);
  if (k === 4) { const g = (Math.PI * Math.PI) / s.kk; return hzR(hzIlk([hzPer(s.L1, g), hzPer(s.L2, g)]), 1); }
  { const Ts = 2 * Math.PI * Math.sqrt(s.m / 10) * Math.sqrt(10) / Math.PI; return hzR(hzIlk([hzPer(s.L), Ts]), 1); }
};
S["fiz12-bhh-sarkac-hizalanma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hzR(hzDon([s.T1, s.T2, s.T3]), 1);
  if (k === 2) return hzR(hzDon([hzPer(s.L1, 9.8), hzPer(s.L2, 9.8)]), 1);
  if (k === 3) { let lo = s.L2 * 1.0001, hi = 100 * s.L2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (hzIlk([hzPer(m), hzPer(s.L2)]) / hzPer(s.L2) > s.n2) lo = m; else hi = m; } return hzR(lo, 2); }
  if (k === 4) { const T = (m) => 2 * Math.PI * Math.sqrt(m / s.k) * Math.sqrt(10) / Math.PI; return hzR(hzIlk([T(s.m1), T(s.m2)]), 1); }
  { const g = (Math.PI * Math.PI) * (1 + (s.jj === 3 ? -s.a : s.a) / 10); return hzR(hzIlk([hzPer(s.L1, g), hzPer(s.L2, g)]), 1); }
};
S["fiz12-bhh-sarkac-hizalanma-acik"] = { parts: {
  0: (s) => hzR(hzPer(s.L1), 1),
  1: (s) => hzR(hzIlk([hzPer(s.L1), hzPer(s.L2)]), 1),
  2: (s) => hzR(hzIlk([hzPer(s.L1), hzPer(s.L2)]) / hzPer(s.L2), 0),
} };

// b12-yay-asansor: kabin içindeki hareket sayısal olarak (küçük adımlı Runge–Kutta) benzetilir: ẍ = g + a(t) − (k/m)x,
// x yayın uzaması (aşağı +). Genlik, en büyük uzama, hız ve enerji bu benzetimden okunur; kapalı formül kullanılmaz.
const yaR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const yaSim = (m, k, aF, tSon, g = 10, adim = 4000) => {
  let x = (m * g) / k, v = 0, t = 0; const h = tSon / adim; let xMax = x, xMin = x, vMax = 0;
  const f = (tt, xx) => g + aF(tt) - (k / m) * xx;
  for (let i = 0; i < adim; i++) {
    const k1 = f(t, x), l1 = v, k2 = f(t + h / 2, x + (h / 2) * l1), l2 = v + (h / 2) * k1, k3 = f(t + h / 2, x + (h / 2) * l2), l3 = v + (h / 2) * k2, k4 = f(t + h, x + h * l3), l4 = v + h * k3;
    x += (h / 6) * (l1 + 2 * l2 + 2 * l3 + l4); v += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4); t += h;
    xMax = Math.max(xMax, x); xMin = Math.min(xMin, x); vMax = Math.max(vMax, Math.abs(v));
  }
  return { x, v, xMax, xMin, vMax };
};
const yaT = (m, k) => 2 * Math.PI * Math.sqrt(m / k);
const yaSabit = (m, k, a) => yaSim(m, k, () => a, 3 * yaT(m, k));
S["fiz12-bhh-yay-asansor-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // periyodu benzetimden: iki ardışık en büyük uzama arası
    const m = s.m, kk = s.k, T0 = yaT(m, kk), N = 20000, h = (3 * T0) / N; let x = (m * 10) / kk, v = 0, t = 0, onceV = 0; const tep = [];
    for (let i = 0; i < N; i++) { const acc = 10 + s.a - (kk / m) * x; v += acc * h; x += v * h; t += h; if (onceV > 0 && v <= 0) tep.push(t); onceV = v; }
    return yaR(((tep[1] - tep[0]) * 3) / Math.PI, 1); // π = 3 ile verilen değere çevir
  }
  if (k === 2) { const r = yaSabit(s.m, s.k, s.a); return yaR(((r.xMax + r.xMin) / 2) * 100, 1); }
  if (k === 3) { const r = yaSabit(s.m, s.k, s.a); return yaR(((r.xMax - r.xMin) / 2) * 100, 1); }
  if (k === 4) return yaR(s.k * yaSabit(s.m, s.k, s.a).xMax, 1);
  return yaR(yaSabit(s.m, s.k, -s.a).xMin * 100, 1);
};
const yaBul = (fn, hedef, lo, hi) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (fn(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-bhh-yay-asansor-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yaR(yaBul((a) => { const r = yaSabit(s.m, s.k, a); return ((r.xMax - r.xMin) / 2) * 100; }, s.A, 0, 50), 1);
  if (k === 2) return yaR(yaSabit(s.m, s.k, s.a).vMax, 2);
  if (k === 3) return yaR(yaBul((a) => 1 * yaSabit(s.m, 1, a).xMax, s.F, 0, 50), 1);
  if (k === 4) { const mk = Math.pow(s.T / (2 * 3), 2), r = yaSabit(mk, 1, s.a); return yaR(((r.xMax - r.xMin) / 2) * 100, 1); }
  { const ke = 1 / (1 / s.k1 + 1 / s.k2), r = yaSabit(s.m, ke, s.a); return yaR(((r.xMax - r.xMin) / 2) * 100, 1); }
};
S["fiz12-bhh-yay-asansor-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yaR(yaBul((a) => { const r = yaSabit(1, 1, a); return r.xMax / 10; }, s.xm / s.x0, 0, 50), 1);
  if (k === 2) return yaR(yaBul((a) => yaSabit(s.m, 1, a).xMax, s.Fm, 0, 100), 1);
  if (k === 3 || k === 4) {
    const T = yaT(s.m, s.k), tau = k === 3 ? T / 2 : T / 4, N = 24000, h = (tau + 3 * T) / N;
    let x = (s.m * 10) / s.k, v = 0, mx = -1e9, mn = 1e9;
    for (let i = 0; i < N; i++) { const t = i * h, acc = 10 + (t < tau ? s.a : 0) - (s.k / s.m) * x; v += acc * h; x += v * h; if (t > tau) { mx = Math.max(mx, x); mn = Math.min(mn, x); } }
    return yaR(((mx - mn) / 2) * 100, 1);
  }
  { const r = yaSabit(s.m, s.k, s.a); return yaR(500 * s.m * r.vMax * r.vMax, 2); }
};
S["fiz12-bhh-yay-asansor-acik"] = { parts: {
  0: (s) => yaR((yaT(s.m, s.k) * 3) / Math.PI, 2),
  1: (s) => { const r = yaSabit(s.m, s.k, s.a); return yaR(((r.xMax - r.xMin) / 2) * 100, 1); },
  2: (s) => yaR(s.k * yaSabit(s.m, s.k, s.a).xMax, 1),
} };

// b12-golge: çivinin açısı φ = ωt (ω = 2πf, π = 3) ile zamanda ilerletilir, gölgenin konumu y = r·sin φ'dir; hız ve ivme
// sayısal türevle, istenen konuma varış anı ikiye bölmeyle bulunur. Kapalı v = ω√(r² − x²) formülü kullanılmaz.
const gzR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const gzY = (r, w, t) => r * Math.sin(w * t);
const gzV = (r, w, t, h = 1e-6) => (gzY(r, w, t + h) - gzY(r, w, t - h)) / (2 * h);
const gzA = (r, w, t, h = 1e-4) => Math.abs((gzY(r, w, t + h) - 2 * gzY(r, w, t) + gzY(r, w, t - h)) / (h * h));
const gzVmax = (r, w) => { let m = 0; for (let i = 0; i <= 4000; i++) m = Math.max(m, Math.abs(gzV(r, w, (i / 4000) * (2 * 3) / w))); return m; };
const gzAmax = (r, w) => { let m = 0; for (let i = 0; i <= 4000; i++) m = Math.max(m, gzA(r, w, (i / 4000) * (2 * 3) / w)); return m; };
const gzVar = (r, w, x) => { let lo = 0, hi = (2 * Math.PI) / (4 * w); for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (gzY(r, w, m) < x) lo = m; else hi = m; } return lo; }; // ilk varış
S["fiz12-bhh-golge-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return gzR(gzVmax(s.r / 100, 6 * s.f), 2);
  if (k === 2) { const w = (6 * s.n) / 60; return gzR((2 * 3) / w, 2); }
  if (k === 3) { let yol = 0, w = 1, yp = 0; for (let i = 1; i <= 60000; i++) { const y = gzY(s.r, w, ((i / 60000) * 2 * Math.PI) / w); yol += Math.abs(y - yp); yp = y; } return gzR(yol, 0); } // bir tam tur
  if (k === 4) return gzR(gzAmax(s.r / 100, 6 * s.f), 2);
  { const w = 2 * Math.PI * s.f, t0 = Math.PI / (2 * w); let tm = t0, ym = 1; for (let i = 0; i <= 200000; i++) { const t = t0 + (i / 200000) / s.f, y = gzY(1, w, t); if (y < ym) { ym = y; tm = t; } } return gzR(tm - t0, 2); }
};
S["fiz12-bhh-golge-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w = 6 * s.f, t = gzVar(s.r / 100, w, s.x / 100); return gzR(Math.abs(gzV(s.r / 100, w, t)), 2); }
  if (k === 2) { let lo = 0.001, hi = 10; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, w = s.vm / m; if (gzAmax(m, w) > s.am) lo = m; else hi = m; } return gzR(lo * 100, 1); }
  if (k === 3) { let lo = 1, hi = 1000; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (gzVmax(s.r / 100, (6 * m) / 60) < s.vm) lo = m; else hi = m; } return gzR(lo, 0); }
  if (k === 4) { const w = 6 * s.f, t = gzVar(s.r / 100, w, s.x / 100); return gzR(gzA(s.r / 100, w, t), 2); }
  { // hız yarıçapa dik; yarıçapın birim vektörü soruda verilen tablo değerleriyle (cos, sin), ekrana paralel bileşen alınır
    const birim = { 37: [0.8, 0.6], 53: [0.6, 0.8], 30: [1.73 / 2, 0.5], 60: [0.5, 1.73 / 2] }[s.al], w = 6 * s.f, R = s.r / 100;
    const hiz = [-w * R * birim[1], w * R * birim[0]]; return gzR(Math.abs(hiz[1]), 2); }
};
S["fiz12-bhh-golge-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w = 6 * s.f, R = s.r / 100; let lo = 0, hi = Math.PI / (2 * w); for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.abs(gzV(R, w, m)) > s.v) lo = m; else hi = m; } return gzR(100 * gzY(R, w, lo), 1); }
  if (k === 2) { let lo = 0.01, hi = 100; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, w = (2 * Math.PI) / m, t = gzVar(1, w, 0.5); if (t < s.t) lo = m; else hi = m; } const w = 6 / lo; return gzR(gzVmax(s.r / 100, w), 2); }
  if (k === 3) { const w = 6 * s.f; return gzR(s.m * w * w, 1); }
  if (k === 4) { const w = 6 * s.f, t = gzVar(s.r / 100, w, s.x / 100), v = gzV(s.r / 100, w, t); return gzR(1000 * 0.5 * s.m * v * v, 1); }
  { const w = (6 * s.n) / 60; let lo = 0.0001, hi = 10; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (gzAmax(m, w) < s.am) lo = m; else hi = m; } return gzR(100 * lo, 0); }
};
S["fiz12-bhh-golge-acik"] = { parts: {
  0: (s) => gzR(60 / s.n, 2),
  1: (s) => gzR(gzVmax(s.r / 100, s.n / 10), 2),
  2: (s) => gzR(gzAmax(s.r / 100, s.n / 10), 2),
} };

// b12-etkin-g: sarkaç, yerçekimi ve ek sabit ivme vektörüyle (ax, ay) adım adım (RK4) salındırılır; periyot, denge açısından
// aynı yönde iki ardışık geçişin arasındaki süredir. Yay–kütle sıvıda ayrıca benzetilir. g_etkin formülü kullanılmaz.
const etR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const etPer = (L, ax, ay) => { // ay < 0: aşağı
  const te = Math.atan2(ax, -ay), f = (t) => (ax * Math.cos(t) + ay * Math.sin(t)) / L, dt = 2e-4 * Math.sqrt(L);
  let th = te + 0.004, w = 0, t = 0, gecis = [];
  for (let i = 0; i < 4e5 && gecis.length < 2; i++) {
    const k1t = w, k1w = f(th), k2t = w + (dt / 2) * k1w, k2w = f(th + (dt / 2) * k1t), k3t = w + (dt / 2) * k2w, k3w = f(th + (dt / 2) * k2t), k4t = w + dt * k3w, k4w = f(th + dt * k3t);
    const nth = th + (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t), nw = w + (dt / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);
    if (th < te && nth >= te) gecis.push(t + (dt * (te - th)) / (nth - th));
    th = nth; w = nw; t += dt;
  }
  return gecis[1] - gecis[0];
};
const etSivi = (L, rb, rl) => etPer(L, 0, -10 * (1 - rl / rb));
const etYayPer = (m, k, rb) => { // sıvıda düşey yay–kütle: y'' = −(k/m)y − g + g·ρ_su/ρ_c
  const f = (y) => -(k / m) * y - 10 + (10 * 1000) / rb, dt = 2e-5; let y = 0.01, v = 0, t = 0, ye = (-10 + 10000 / rb) / (k / m), g = [];
  for (let i = 0; i < 2e6 && g.length < 2; i++) { const a1 = f(y), a2 = f(y + (dt / 2) * v), a3 = f(y + (dt / 2) * (v + (dt / 2) * a1)), a4 = f(y + dt * (v + (dt / 2) * a2));
    const ny = y + dt * v + ((dt * dt) / 6) * (a1 + a2 + a3), nv = v + (dt / 6) * (a1 + 2 * a2 + 2 * a3 + a4); if (y < ye && ny >= ye) g.push(t + (dt * (ye - y)) / (ny - y)); y = ny; v = nv; t += dt; }
  return g[1] - g[0];
};
S["fiz12-bhh-etkin-g-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return etR(etSivi(s.L, s.rb, 1000), 2);
  if (k === 2) return etR(etSivi(1, s.rb, s.rl) / etPer(1, 0, -10), 2);
  if (k === 3) return etR(etPer(s.L, 0, -10 - (s.q * s.E) / s.m), 2);
  if (k === 4) return etR(etPer(s.L, 0, -10 + (s.q * s.E) / s.m), 2);
  return etR(etYayPer(s.m, s.k, s.rb), 2);
};
S["fiz12-bhh-etkin-g-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let lo = 1, hi = s.rb - 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (etSivi(1, s.rb, m) / etPer(1, 0, -10) < s.Tl / s.Ta) lo = m; else hi = m; } return etR((lo + hi) / 2, 0); }
  if (k === 2) { const T0 = etPer(1, 0, -10); let lo = 0, hi = 1000; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (etPer(1, 0, -10 - (m * s.E) / s.m) > T0 / s.n) lo = m; else hi = m; } return etR((lo + hi) / 2, 1); }
  if (k === 3) { const T0 = etPer(1, 0, -10); let lo = 0, hi = (10 * s.m) / s.q; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (etPer(1, 0, -10 + (s.q * m) / s.m) < s.n * T0) lo = m; else hi = m; } return etR((lo + hi) / 2, 1); }
  if (k === 4) { const T0 = etPer(1, 0, -10); let lo = s.rl * 1.01, hi = 1e6; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (etSivi(1, m, s.rl) / T0 > s.r) lo = m; else hi = m; } return etR((lo + hi) / 2, 0); }
  { let lo = 0.01, hi = 10; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (etSivi(m, s.rb, 1000) < s.T) lo = m; else hi = m; } return etR((lo + hi) / 2, 2); }
};
S["fiz12-bhh-etkin-g-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return etR(etPer(s.L, 0, -10 * (1 - 1000 / s.rb) - s.a), 2);
  if (k === 2) { const Ta = etPer(1, 0, -10), Ts = etSivi(1, s.rb, s.rl); return etR(3600 * (1 - Ta / Ts), 0); }
  if (k === 3) return etR(etPer(s.L, (s.q * s.E) / s.m, -10), 2);
  if (k === 4) return etR(etPer(1, 0, -10 + s.a) / etPer(1, 0, -10 - s.a), 2);
  { let lo = 0, hi = 1000; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (etPer(1, 0, -10 - (m * s.E) / s.m) / etPer(1, 0, -10) > s.T / s.T0) lo = m; else hi = m; } return etR((lo + hi) / 2, 1); }
};
S["fiz12-bhh-etkin-g-acik"] = { parts: {
  0: (s) => etR(etPer(s.L, 0, -10), 2),
  1: (s) => { const T = etSivi(1, s.rb, s.rl); return etR((4 * Math.PI * Math.PI) / (T * T), 2); },
  2: (s) => etR(etSivi(s.L, s.rb, s.rl), 2),
} };

// b12-surtunmeli-salinim: m·x'' = −kx − μmg·işaret(v) hareket denklemi küçük adımlarla çözülür; v'nin işaret değiştirdiği
// anlarda blok bir uçtadır, |kx| ≤ μmg ise durur. Yarım salınım sayısı, yol, süre ve son konum benzetimden okunur.
const ssR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const ssSim = (m, k, mu, A0) => { // A0 (m); dönüş: {uclar: [...], yol, t, son, vmaks, vO}
  const f = mu * m * 10, w = Math.sqrt(k / m), dt = (2 * Math.PI) / w / 40000;
  let x = A0, v = 0, t = 0, yol = 0, uclar = [A0], vmaks = 0, vO = null, yon = -1;
  if (Math.abs(k * x) <= f) return { uclar, yol, t, son: x, vmaks, vO };
  for (let i = 0; i < 4e6; i++) {
    const a = (-k * x - f * yon) / m, nv = v + a * dt, nx = x + nv * dt;
    if (nv * yon <= 0 && Math.abs(v) > 0) { // uç
      const p = Math.abs(v) / Math.abs(v - nv); x = x + p * dt * v; t += p * dt; yol += Math.abs(p * dt * v); uclar.push(x); v = 0;
      if (Math.abs(k * x) <= f) return { uclar, yol, t, son: x, vmaks, vO };
      yon = -yon; continue;
    }
    if (vO === null && x > 0 && nx <= 0) vO = Math.abs(nv);
    yol += Math.abs(nx - x); x = nx; v = nv; t += dt; vmaks = Math.max(vmaks, Math.abs(v));
  }
  return { uclar, yol, t, son: x, vmaks, vO };
};
const ssB = (s) => ssSim(s.m, s.k, s.mu, s.A / 100);
S["fiz12-bhh-surtunmeli-salinim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const r = ssB(s); return ssR(((r.uclar[0] + r.uclar[1]) / 2) * 100, 2); } // ilk yarım salınımın merkezi
  if (k === 2) return ssR(Math.abs(ssB(s).uclar[1]) * 100, 2);
  if (k === 3) { const r = ssSim(s.m, s.k, s.mu, s.A / 100); return ssR(r.vmaks, 2); }
  if (k === 4) { const r = ssSim(s.m, s.k, s.mu, 0.5); return ssR(r.t / (r.uclar.length - 1), 2); }
  { const r = ssB(s), x1 = r.uclar[1]; return ssR(0.5 * s.k * ((s.A / 100) ** 2 - x1 * x1), 2); }
};
S["fiz12-bhh-surtunmeli-salinim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ssR(ssB(s).uclar.length - 1, 0);
  if (k === 2) { let lo = 0.001, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, r = ssSim(s.m, s.k, m, 0.5), dA = (r.uclar[0] - r.uclar[2]) * 100; if (dA < s.dA) lo = m; else hi = m; } return ssR((lo + hi) / 2, 2); }
  if (k === 3) return ssR(ssB(s).yol * 100, 1);
  if (k === 4) return ssR(Math.abs(ssB(s).son) * 100, 2);
  return ssR(ssB(s).vO, 2);
};
S["fiz12-bhh-surtunmeli-salinim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ssR(ssB(s).t, 2);
  if (k === 2) { const r = ssB(s); return ssR(0.5 * s.k * ((s.A / 100) ** 2 - r.son * r.son), 3); }
  if (k === 3) { let lo = 0.0001, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, r = ssSim(s.m, s.k, m, s.A / 100), A4 = r.uclar[4] === undefined ? -1 : r.uclar[4] * 100; if (A4 > s.A4) lo = m; else hi = m; } return ssR((lo + hi) / 2, 2); }
  if (k === 4) { const r = ssB(s); return ssR(0.5 * s.m * r.vmaks * r.vmaks, 3); }
  { const r = ssB(s), w = Math.sqrt(s.k / s.m); return ssR(r.vmaks / (w * s.A / 100), 3); }
};
S["fiz12-bhh-surtunmeli-salinim-acik"] = { parts: {
  0: (s) => { const r = ssB(s); return ssR(((r.uclar[0] + r.uclar[1]) / 2) * 100, 2); },
  1: (s) => ssR(Math.abs(ssB(s).uclar[1]) * 100, 2),
  2: (s) => ssR(ssB(s).uclar.length - 1, 0),
} };

// b12-ivmeli-arac: araç çerçevesinde sarkaca g⃗ ve −a⃗ etki eder; periyot etPer ile (RK4 salındırma) bulunur. Denge açısı
// teğet kuvvetin sıfır olduğu açıdan (ikiye bölme), gerilme salınım benzetiminde radyal denklemden hesaplanır.
const iaR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const iaDenge = (ax, ay) => { const f = (t) => ax * Math.cos(t) + ay * Math.sin(t); let lo = -Math.PI / 2 + 1e-9, hi = Math.PI / 2 - 1e-9; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2 * 180 / Math.PI; };
// t: ipin düşeyle açısı (aşağıdan, +x yönüne pozitif); ek ivme (ax, ay): cisme etkiyen toplam "çekim" = (ax, ay − 10)
const iaSal = (L, ax, ay, t0) => { // ilk anda durgun, en büyük gerilme/m ve en büyük açı
  const gx = ax, gy = ay - 10, f = (t) => (gx * Math.cos(t) + gy * Math.sin(t)) / L, dt = 1e-4; let t = t0, w = 0, Tm = 0, tm = 0;
  for (let i = 0; i < 2e5; i++) { const rad = gx * Math.sin(t) - gy * Math.cos(t), T = w * w * L + rad; Tm = Math.max(Tm, T); tm = Math.max(tm, Math.abs(t));
    const k1t = w, k1w = f(t), k2t = w + dt / 2 * k1w, k2w = f(t + dt / 2 * k1t), k3t = w + dt / 2 * k2w, k3w = f(t + dt / 2 * k2t), k4t = w + dt * k3w, k4w = f(t + dt * k3t);
    t += dt / 6 * (k1t + 2 * k2t + 2 * k3t + k4t); w += dt / 6 * (k1w + 2 * k2w + 2 * k3w + k4w); }
  return { Tm, tm: tm * 180 / Math.PI };
};
const iaS = (a) => (a === 37 ? [0.6, 0.8] : [0.8, 0.6]);
S["fiz12-bhh-ivmeli-arac-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const tt = s.j === 1 ? 0.75 : 4 / 3; let lo = 0, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.tan(Math.abs(iaDenge(-m, -10)) * Math.PI / 180) < tt) lo = m; else hi = m; } return iaR((lo + hi) / 2, 1); }
  if (k === 2) return iaR(etPer(s.L, -s.a, -10), 2);
  if (k === 3) return iaR(s.m * Math.hypot(s.a, 10), 1);
  if (k === 4) { const [sn, c] = iaS(s.j === 1 ? 37 : 53); const g = [0, -10], a = [-10 * sn * c, -10 * sn * sn], ge = [g[0] - a[0], g[1] - a[1]]; return iaR(etPer(s.L, ge[0], ge[1]), 2); }
  return iaR(100 * s.m * s.a / s.k, 1);
};
S["fiz12-bhh-ivmeli-arac-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return iaR(etPer(1, -s.a, -10) / etPer(1, 0, -10), 2);
  if (k === 2) { const r = [0.9, 0.95, 0.8, 0.85][s.q - 1], T0 = etPer(1, 0, -10); let lo = 0, hi = 50; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (etPer(1, -m, -10) > r * T0) lo = m; else hi = m; } return iaR((lo + hi) / 2, 1); }
  if (k === 3) { const t = 2 * s.d / s.v0, a = s.v0 / t; return iaR(Math.tan(Math.abs(iaDenge(a, -10)) * Math.PI / 180), 2); }
  if (k === 4) { const [sn, c] = iaS(s.j === 1 ? 37 : 53); return iaR(s.m * Math.hypot(-10 * sn * c, -10 + 10 * sn * sn), 1); }
  { const yari = iaSal(1, -s.a, 0, 0).tm / 2; return 2 * [11, 17, 22, 27, 31].reduce((x, y) => (Math.abs(y - yari) < Math.abs(x - yari) ? y : x)); } // soruda verilen tablo açısı
};
S["fiz12-bhh-ivmeli-arac-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) { const al = s.j === 1 ? 37 : 53, [sn, c] = iaS(al), a = [s.a * c, s.a * sn], ge = [-a[0], -10 - a[1]];
    if (k === 1) return iaR(etPer(s.L, ge[0], ge[1]), 2); return iaR(Math.tan(Math.abs(iaDenge(ge[0], ge[1])) * Math.PI / 180), 2); }
  if (k === 3) { let lo = 0, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (s.m * Math.hypot(m, 10) < s.Tm) lo = m; else hi = m; } return iaR((lo + hi) / 2, 1); }
  if (k === 4) return iaR(s.m * iaSal(1, -s.a, 0, 0).Tm, 1);
  return iaR(etPer(s.L, 0, -10) - etPer(s.L, -s.a, -10), 2);
};
S["fiz12-bhh-ivmeli-arac-acik"] = { parts: {
  0: (s) => iaR(Math.tan(Math.abs(iaDenge(-s.a, -10)) * Math.PI / 180), 2),
  1: (s) => iaR(Math.hypot(s.a, 10), 2),
  2: (s) => iaR(etPer(s.L, -s.a, -10), 2),
  3: (s) => iaR(s.m * Math.hypot(s.a, 10), 1),
} };

// b12-gergin-tel: boncuğa etkiyen dik kuvvet tel geometrisinden (gerilme sabit) F(y) = −T(y/√(a²+y²) + y/√(b²+y²)) yazılır;
// k = −F(y)/y çok küçük y için sayısal alınır. Periyot küçük genlikli RK4 benzetiminden (ardışık geçişler), enerji ∫k·y dy
// (Simpson) ile, ters sorular ikiye bölme ile bulunur.
const gtR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const gtKuv = (T, a, b, y) => -T * (y / Math.hypot(a, y) + y / Math.hypot(b, y));
const gtK = (T, a, b) => -gtKuv(T, a, b, 1e-7) / 1e-7;
const gtPer = (m, k) => { const w2 = k / m, dt = 2 * Math.PI / Math.sqrt(w2) / 4000; let y = 1e-3, v = 0, t = 0, g = []; const f = (q) => -w2 * q;
  for (let i = 0; i < 20000 && g.length < 2; i++) { const k1y = v, k1v = f(y), k2y = v + dt / 2 * k1v, k2v = f(y + dt / 2 * k1y), k3y = v + dt / 2 * k2v, k3v = f(y + dt / 2 * k2y), k4y = v + dt * k3v, k4v = f(y + dt * k3y);
    const ny = y + dt / 6 * (k1y + 2 * k2y + 2 * k3y + k4y), nv = v + dt / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); if (y > 0 && ny <= 0) g.push(t + dt * y / (y - ny)); y = ny; v = nv; t += dt; }
  return g[1] - g[0]; };
const gtSimp = (fn, a, b) => { const n = 400, h = (b - a) / n; let s = fn(a) + fn(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * fn(a + i * h); return s * h / 3; };
const gtBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if (fn(lo) * fn(md) <= 0) hi = md; else lo = md; } return (lo + hi) / 2; };
S["fiz12-bhh-gergin-tel-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 3) { const a = [0.2, 0.3, 0.25, 0.4][s.u - 1], b = [0.6, 0.6, 1, 0.8][s.u - 1]; return Math.round(gtK(s.T, a, b)); }
  const kk = gtK(s.T, s.L / 2, s.L / 2);
  if (k === 1) return Math.round(kk);
  if (k === 2) return gtR(gtPer(s.m / 1000, kk), 3);
  if (k === 4) return gtR(1 / gtPer(s.m / 1000, kk), 1);
  return gtR(s.A / 100 * 2 * Math.PI / gtPer(s.m / 1000, kk), 2);
};
S["fiz12-bhh-gergin-tel-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(gtBol((T) => gtPer(s.m / 1000, gtK(T, s.L / 2, s.L / 2)) - s.Tp, 1e-3, 1e5));
  if (k === 2) { const aL = [0.25, 0.2, 0.1][s.j - 1]; return gtR(gtPer(1, gtK(1, aL, 1 - aL)) / gtPer(1, gtK(1, 0.5, 0.5)), 3); }
  const kk = gtK(s.T, s.L / 2, s.L / 2);
  if (k === 3) return Math.round(kk / (s.m / 1000) * s.A / 100);
  if (k === 4) return gtR(kk * s.A / 100, 2);
  return gtR(1000 * gtBol((m) => 1 / gtPer(m, kk) - s.fr, 1e-6, 10), 1);
};
S["fiz12-bhh-gergin-tel-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 3) { const L = s.L / 100, r0 = [0.75, 0.8, 0.9][s.j - 1], T0 = gtPer(1, gtK(1, L / 2, L / 2)); return gtR(100 * gtBol((a) => gtPer(1, gtK(1, a, L - a)) - r0 * T0, 1e-4, L / 2), 1); }
  const kk = gtK(s.T, s.L / 2, s.L / 2);
  if (k === 1) return gtR(1000 * gtSimp((y) => kk * y, 0, s.A / 100), 1);
  if (k === 2) { const w = 2 * Math.PI / gtPer(s.m / 1000, kk), A = s.A / 100, y = s.q * A, E = gtSimp((q) => kk * q, y, A); return gtR(Math.sqrt(2 * E / (s.m / 1000)), 2); }
  if (k === 4) return Math.floor(s.t / gtPer(s.m / 1000, kk));
  { const P = gtPer(s.m / 1000, kk), w = 2 * Math.PI / P; return gtR(gtBol((t) => Math.cos(w * t) - 0.5, 0, P / 4), 4); }
};
S["fiz12-bhh-gergin-tel-acik"] = { parts: {
  0: (s) => Math.round(gtK(s.T, s.L / 2, s.L / 2)),
  1: (s) => gtR(gtPer(s.m / 1000, gtK(s.T, s.L / 2, s.L / 2)), 3),
  2: (s) => gtR(s.A / 100 * 2 * Math.PI / gtPer(s.m / 1000, gtK(s.T, s.L / 2, s.L / 2)), 2),
} };

// b12-trambolin: kişi yüzeyin h üstünden durgun bırakılır; yüzey (x > 0, aşağı yönlü) F = −kx kuvveti uygular, g = 10.
// Hareket RK4 ile adım adım çözülür: değme anı, en derin nokta (v = 0) ve yeniden ayrılma (x = 0) olay olarak doğrusal
// ara değerle bulunur. Denge, periyot ve ters sorular (k, h) benzetim + ikiye bölme ile hesaplanır.
const tbR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const tbAcc = (m, k, x) => 10 - (x > 0 ? k * x / m : 0);
const tbSim = (m, k, h) => {
  const tf = Math.sqrt(2 * h / 10), dt = 2 * Math.PI * Math.sqrt(m / k) / 60000;
  let x = 0, v = 10 * tf, t = 0, tx = null, xm = 0, tc = null;
  for (let i = 0; i < 400000; i++) {
    const a1 = tbAcc(m, k, x), x2 = x + dt / 2 * v, v2 = v + dt / 2 * a1, a2 = tbAcc(m, k, x2), x3 = x + dt / 2 * v2, v3 = v + dt / 2 * a2, a3 = tbAcc(m, k, x3), x4 = x + dt * v3, v4 = v + dt * a3, a4 = tbAcc(m, k, x4);
    const nx = x + dt / 6 * (v + 2 * v2 + 2 * v3 + v4), nv = v + dt / 6 * (a1 + 2 * a2 + 2 * a3 + a4);
    if (tx === null && v > 0 && nv <= 0) { tx = t + dt * v / (v - nv); xm = x + (nx - x) * v / (v - nv); }
    if (tx !== null && x > 0 && nx <= 0) { tc = t + dt * x / (x - nx); break; }
    x = nx; v = nv; t += dt;
  }
  return { tf, tx, tc, xm };
};
const tbBol = (fn, lo, hi) => { for (let i = 0; i < 100; i++) { const md = (lo + hi) / 2; if (fn(lo) * fn(md) <= 0) hi = md; else lo = md; } return (lo + hi) / 2; };
const tbX0 = (m, k) => tbBol((x) => tbAcc(m, k, x), 0, 10);
const tbXm = (m, k, h) => tbBol((x) => 0.5 * k * x * x - m * 10 * (h + x), tbX0(m, k), 50);
const tbPer = (m, k) => 2 * tbSim(m, k, 0).tx; // h = 0: x = 0'dan durgun başlar, en derine yarım periyotta varır
S["fiz12-bhh-trambolin-kolay"] = (s) => {
  const q = s.kurgu;
  if (q === 1) return tbR(tbPer(s.m, s.k), 2);
  if (q === 2) return tbR(tbX0(s.m, s.k) * 100, 1);
  if (q === 3) return tbR(1 / tbPer(s.m, s.k), 2);
  if (q === 4) { const x0 = tbX0(s.m, s.k); return tbR(Math.abs(tbAcc(s.m, s.k, x0 + s.A / 100)), 1); }
  return Math.round(tbBol((k) => tbX0(s.m, k) - s.x0 / 100, 1, 1e6));
};
S["fiz12-bhh-trambolin-orta"] = (s) => {
  const q = s.kurgu;
  if (q === 1) return tbR((tbSim(s.m, s.k, s.h).xm - tbX0(s.m, s.k)) * 100, 1);
  if (q === 2) return tbR(tbSim(s.m, s.k, s.h).xm * 100, 1);
  if (q === 3) return tbR(tbSim(s.m, s.k, s.h).tc, 2);
  if (q === 4) return tbR(s.k * tbSim(s.m, s.k, s.h).xm / 1000, 2);
  return tbR(tbPer(s.m2, 8000) / tbPer(s.m1, 8000), 2);
};
S["fiz12-bhh-trambolin-zor"] = (s) => {
  const q = s.kurgu;
  if (q === 1) return tbR(-tbAcc(s.m, s.k, tbSim(s.m, s.k, s.h).xm) / 10, 1);
  if (q === 2) return Math.round(tbBol((k) => tbXm(s.m, k, s.h) - s.L / 100, 10, 1e6));
  if (q === 3) { const r = tbSim(s.m, s.k, s.h); return tbR(2 * r.tf + r.tc, 2); }
  if (q === 4) return tbR(tbSim(s.m, s.k, s.h).tx, 3);
  return tbR(tbBol((h) => tbXm(s.m, s.k, h) - s.xm / 100, 0, 20), 2);
};
S["fiz12-bhh-trambolin-acik"] = { parts: {
  0: (s) => tbR(tbX0(s.m, s.k) * 100, 1),
  1: (s) => tbR(tbPer(s.m, s.k), 3),
  2: (s) => tbR(tbSim(s.m, s.k, s.h).xm * 100, 1),
} };

module.exports = S;
