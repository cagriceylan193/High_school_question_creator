// Bağımsız çözümler: questions/fizik-12-modern.js (#222).
// Görelilik: γ, verilen hız oranından (v/c) 1/√(1 − β²) ile hesaplanır (soruda verilen 1,25 ve 5/3 kopyalanmaz);
// enerjiler MeV'de; ters sorularda β ikiye bölmeyle aranır.
"use strict";
const S = {};
const gam = (beta) => 1 / Math.sqrt(1 - beta * beta);
const r1 = (x) => Math.round(x * 10) / 10;
S["fiz12-modern-goreli-enerji-kolay"] = (s) => {
  const g = gam(s.b / 10);
  if (s.kurgu === 3) return r1(g * s.mc2 * 1000);
  if (s.kurgu === 5) return r1((g - 1) * s.mc2);
  return r1(g * s.mc2);
};

const betaOf = (g) => { let lo = 0, hi = 0.999999; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (gam(m) < g) lo = m; else hi = m; } return (lo + hi) / 2; };
const r2 = (x) => Math.round(x * 100) / 100;
S["fiz12-modern-goreli-hiz-orta"] = (s) => {
  const k = s.kurgu, be = s.b > 10 ? s.b / 100 : s.b / 10;
  const g = k === 2 ? s.Ek / 511 : k === 4 ? 1 + s.K / s.mc2 : k === 5 ? gam(be) : s.E / s.mc2;
  return r2(betaOf(g));
};
const c0 = 3e8;
S["fiz12-modern-goreli-omur-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { const bg = s.D / (c0 * 2.2e-6); let lo = 0, hi = 0.9999; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (m * gam(m) < bg) lo = m; else hi = m; } const be = (lo + hi) / 2; return r1((gam(be) - 1) * s.mc2); }
  const g = 1 + s.K / s.mc2, be = betaOf(g);
  if (k === 3) return r2(g * 2.2);
  const d = be * c0 * g * s.t0;
  return k === 1 ? Math.round(d) : r2(d);
};
S["fiz12-modern-goreli-enerji-acik"] = { parts: { 0: (s) => r1(gam(s.b / 10) * s.mc2), 1: (s) => r1((gam(s.b / 10) - 1) * s.mc2) } };

// Çift oluşumu / yok olma: enerji ve momentum korunumu keV'de; foton enerjisi E = hc/λ (hc = 1240 keV·pm verisi);
// PET: iki fotonun yolları zaman adımlarıyla izlenir (c = 3·10⁸ m/s).
const me = 511, HC = 1240;
S["fiz12-modern-cift-olusum-kinetik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return (2 * (me + s.K)) / 2;           // toplam enerji iki fotona eşit bölünür
  if (k === 5) return r1(2 * s.mm);
  const Kt = s.E - 2 * me;
  return k === 3 ? Kt / 2 : Kt;
};
S["fiz12-modern-cift-olusum-dalgaboyu-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return r2(HC / (2 * me));
  if (k === 5) return r2(HC / (me + s.K));
  return Math.round(HC / s.lam - 2 * me);
};
const cc = 3e8;
S["fiz12-modern-cift-olusum-pet-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let lo = 0, hi = 1; for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if ((2 * x) / cc < s.dt * 1e-9) lo = x; else hi = x; } return r1(((lo + hi) / 2) * 100); }
  if (k === 2) return r2(HC / me);
  if (k === 3) return r2(((s.D / 2 - s.x) / 100) / cc * 1e9);
  if (k === 4) { const R = 0.4, x = s.x / 100; return r2(((R + x) / cc - (R - x) / cc) * 1e9); }
  return Math.round((HC / s.lam - 2 * me) / 2);
};
S["fiz12-modern-cift-olusum-acik"] = { parts: { 0: () => 2 * me, 1: (s) => s.E - 2 * me } };

// Compton: enerji ve momentum korunumundan (göreli elektron) saçılan foton enerjisi ikiye bölmeyle bulunur.
// Verilen λ_C = 2,4 pm ile tutarlı olarak m_e·c² = hc/λ_C = 1240/2,4 keV alınır. Enerjiler keV, momentum keV/c.
const MC2 = 1240 / 2.4, COSD = { 60: 0.5, 90: 0, 120: -0.5, 180: -1 };
const sacilan = (E, th) => {
  const c = COSD[th];
  const fark = (E2) => { const px = E - E2 * c, py = -E2 * Math.sqrt(1 - c * c), Ee = Math.sqrt(px * px + py * py + MC2 * MC2); return E + MC2 - E2 - Ee; };
  let lo = 1e-9, hi = E; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fark(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2;
};
const lamDan = (E) => 1240 / E;
S["fiz12-modern-compton-kayma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const E = 100, E2 = sacilan(E, s.th); return r1(lamDan(E2) - lamDan(E)); }
  if (k === 2) return r1(lamDan(sacilan(1240 / s.lam, s.th)));
  if (k === 3) { const E = 1240 / s.lam; return r2(E - sacilan(E, s.th)); }
  if (k === 4) return r2(sacilan(s.E, s.th));
  const E = 1240 / s.lam; return r1(100 * (lamDan(sacilan(E, s.th)) - s.lam) / s.lam);
};
const aciBul = (E, E2) => [60, 90, 120, 180].find((a) => Math.abs(sacilan(E, a) - E2) < 1e-6 * E);
S["fiz12-modern-compton-aci-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const E = 100, l2 = lamDan(E) + s.d; return aciBul(E, 1240 / l2); }
  if (k === 2 || k === 5) { const l2 = k === 2 ? s.l2 : 1240 / s.E2; let lo = 1e-3, hi = l2; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (lamDan(sacilan(1240 / m, s.th)) < l2) lo = m; else hi = m; } return r1((lo + hi) / 2); }
  if (k === 3) { const E = 100, d1 = lamDan(sacilan(E, s.t1)) - lamDan(E), d2 = lamDan(sacilan(E, s.t2)) - lamDan(E); return r1(s.d1 * d2 / d1); }
  return aciBul(1240 / s.lam, 1240 / s.l2);
};
S["fiz12-modern-compton-enerji-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r2(s.E - sacilan(s.E, s.th));
  if (k === 2) { let lo = s.E2, hi = 1e5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (sacilan(m, 90) < s.E2) lo = m; else hi = m; } return r2((lo + hi) / 2); }
  if (k === 3) return r1(100 * (1 - sacilan(s.E, s.th) / s.E));
  if (k === 4) return r1(lamDan(sacilan(sacilan(1240 / s.lam, s.th), s.th)));
  return aciBul(1240 / 4.8, (1240 / 4.8) * s.q);
};
S["fiz12-modern-compton-acik"] = { parts: { 0: (s) => r1(lamDan(sacilan(100, s.th)) - lamDan(100)), 1: (s) => { const E = 1240 / s.lam; return r2(E - sacilan(E, s.th)); } } };
// uzunluk kısalması: Lorentz dönüşümüyle; çubuk uçları çubuk çerçevesinde (x', y'), laboratuvarda aynı t = 0 anında ölçülür:
// t = γ(t' + βx'/c) = 0 ⇒ t' = −βx'/c, x = γ(x' + βc·t')
const lab = (xp, beta) => { const g = gam(beta), tp = -beta * xp; return g * (xp + beta * tp); }; // c = 1 birimleri
const BETA = { 6: 0.6, 8: 0.8 };
const kucuk = (b, L0) => lab(L0, BETA[b] || b);
const betaBul = (oran) => { let lo = 0, hi = 0.999999; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (lab(1, m) > oran) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-modern-uzunluk-kisalmasi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(kucuk(s.b, s.L0));
  if (k === 2) return r1(kucuk(s.b, s.H0));
  if (k === 3) return r2(kucuk(s.b, s.a) * s.a);
  if (k === 4) return Math.round(kucuk(s.b, s.L0));
  return r2(kucuk(s.b, s.L0) / (BETA[s.b] * 3e8) * 1e6);
};
S["fiz12-modern-uzunluk-kisalmasi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r2(betaBul(s.L / s.L0));
  if (k === 2) { let lo = 0, hi = 1e4; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (kucuk(s.b, m) < s.L) lo = m; else hi = m; } return r1((lo + hi) / 2); }
  if (k === 3) return r2(betaBul(s.A / s.A0));
  if (k === 4) return r2(betaBul(s.H / s.H0));
  const b1 = s.i === 1 ? 0.6 : 0.8, b2 = s.i === 1 ? 0.8 : 0.6; return r2(lab(s.L0, b1) / lab(s.L0, b2));
};
S["fiz12-modern-uzunluk-kisalmasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r2(betaBul(s.G / s.L0));
  if (k === 2 || k === 3) { const CS = { 37: [0.8, 0.6], 53: [0.6, 0.8] }[s.th], x = lab((s.L0 || 1) * CS[0], BETA[s.b]), y = (s.L0 || 1) * CS[1]; return k === 2 ? r1(Math.hypot(x, y)) : Math.round(Math.atan2(y, x) * 180 / Math.PI); }
  if (k === 4) { let lo = 0.01, hi = 0.999; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (lab(s.L0, m) / (m * 3e8) * 1e6 > s.t) lo = m; else hi = m; } return r1((lo + hi) / 2); }
  const b1 = s.i === 1 ? 0.6 : 0.8, b2 = s.i === 1 ? 0.8 : 0.6, L1lab = lab(s.L1, b1); let lo = 0, hi = 1e4; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (lab(m, b2) < L1lab) lo = m; else hi = m; } return r1((lo + hi) / 2);
};
S["fiz12-modern-uzunluk-kisalmasi-acik"] = { parts: { 0: (s) => r1(kucuk(s.b, s.L0)), 1: (s) => r1(s.L0 - kucuk(s.b, s.L0)) } };
// göreli momentum: p = γ·m·v (c = 1); iki cisimli bozunma enerji korunumu ikiye bölmeyle çözülür
const pOf = (mc2, beta) => gam(beta) * mc2 * beta, EOf = (mc2, p) => Math.sqrt(p * p + mc2 * mc2);
const BJ = { 1: 0.6, 2: 0.8, 3: 12 / 13 };
const bolP = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-modern-goreli-momentum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(pOf(s.mc2, BJ[s.j]));
  if (k === 2) return Math.round(pOf(511, BJ[s.j]));
  if (k === 3) return Math.round(EOf(938, s.p));
  if (k === 4) return r2(bolP((b) => pOf(938, b) - s.p, 0, 0.999999));
  return Math.round(EOf(3727, s.p) - 3727);
};
S["fiz12-modern-goreli-momentum-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r2(bolP((b) => pOf(938, b) - s.p, 0, 0.999999));
  if (k === 2) return Math.round(bolP((p) => EOf(938, p) - 938 - s.K, 0, 1e5));
  if (k === 3) return Math.round(bolP((p) => EOf(511, p) - 511 - s.K, 0, 1e5));
  if (k === 4) return Math.round(bolP((m) => EOf(m, s.p) - s.E, 0, s.E));
  return Math.round(s.B * s.r * 1.602e-19 * 3e8 / 1.602e-13);
};
S["fiz12-modern-goreli-momentum-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r1(bolP((p) => EOf(s.m, p) + p - s.M, 0, s.M));
  if (k === 2) { const p = bolP((q) => EOf(s.m, q) + q - s.M, 0, s.M); return r1(EOf(s.m, p) - s.m); }
  if (k === 3) return r1(bolP((p) => 2 * EOf(s.m, p) - s.M, 0, s.M));
  if (k === 4) { const p = bolP((q) => 2 * q - s.M, 0, s.M); return r1(1240 / p); }
  return r2(bolP((p) => EOf(938, p) - 938 - s.K, 0, 1e5) / (s.B * 3e8 * 1e-6));
};
S["fiz12-modern-goreli-momentum-acik"] = { parts: { 0: (s) => Math.round(pOf(938, BJ[s.j])), 1: (s) => Math.round(938 * gam(BJ[s.j])) } };
// m12-hiz-toplama: hızlar Lorentz dönüşümüyle (c = 1) bulunur: roket çerçevesinde x' = u't' dünya çizgisi Dünya çerçevesine dönüştürülür.
const dunyaya = (up, v) => { const g = gam(v), tp = 1, xp = up * tp, x = g * (xp + v * tp), t = g * (tp + v * xp); return x / t; };
const htKok = (h, lo, hi) => bolP(h, lo, hi);
const r3 = (x) => Math.round(x * 1000) / 1000;
S["fiz12-modern-hiz-toplama-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r3(dunyaya(s.w, s.v));
  if (k === 2) return r3(Math.abs(dunyaya(-s.w, s.v)));
  if (k === 3 || k === 5) return r3(Math.abs(dunyaya(-s.b, -s.b)));
  return r2(3 * dunyaya(s.w, s.v));
};
S["fiz12-modern-hiz-toplama-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r3(htKok((w) => dunyaya(w, s.v) - s.u, 0, 0.999999));
  if (k === 2) return r3(htKok((v) => dunyaya(s.w, v) - s.u, 0, 0.999999));
  if (k === 3) return r3(htKok((b) => Math.abs(dunyaya(-b, -b)) - s.u, 0, 0.999999));
  if (k === 4) return r3(s.w + s.v - dunyaya(s.w, s.v));
  return r3(dunyaya(s.b, dunyaya(s.b, s.b)));
};
S["fiz12-modern-hiz-toplama-zor"] = (s) => {
  const k = s.kurgu, u = (k === 5) ? 0 : dunyaya(s.w, s.v);
  if (k === 1) return r2(gam(u));
  if (k === 2) return Math.round(938 * (gam(u) - 1));
  if (k === 3) return r2(s.L / u);
  if (k === 4) return r2(s.L / u / gam(u));
  let x = 0; for (let i = 0; i < s.n; i++) x = dunyaya(s.b, x); return r3(x);
};
S["fiz12-modern-hiz-toplama-acik"] = { parts: { 0: (s) => r3(dunyaya(s.w, s.v)), 1: (s) => r2(gam(dunyaya(s.w, s.v))) } };

// m12-zaman-genislemesi: hareketli saatin bir "tık"ı (x' = 0, t' = τ₀) Lorentz dönüşümüyle yer çerçevesine taşınır: t = γ(t' + v·x').
const KB = { 1: 0.6, 2: 0.8, 3: 0.96, 4: 12 / 13 };
const yerSure = (t0, b) => { const g = gam(b), xp = 0; return g * (t0 + b * xp); };
const ozSure = (t, b) => bolP((t0) => yerSure(t0, b) - t, 0, t * 2);
S["fiz12-modern-zaman-genislemesi-kolay"] = (s) => {
  const k = s.kurgu, b = s.k ? KB[s.k] : s.b;
  if (k === 1) return r2(yerSure(2.2, b));
  if (k === 2) return r2(ozSure(s.T, b));
  if (k === 3) return Math.round(b * 3e8 * yerSure(2.2e-6, b));
  if (k === 4) return r1(yerSure(26, b));
  return Math.round(1000 * yerSure(1, s.b)) / 1000;
};
S["fiz12-modern-zaman-genislemesi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r2(bolP((b) => yerSure(2.2, b) - s.t, 0, 0.999999));
  if (k === 2) return r2(bolP((b) => yerSure(s.t0, b) - s.T, 0, 0.999999));
  if (k === 3) { const b = KB[s.k], T = 2 * s.D / b; return r2(T - ozSure(T, b)); }
  if (k === 4) { const b = KB[s.k]; return r1(ozSure(s.L / (b * 3e8), b) * 1e9); }
  return r2(yerSure(s.t0, KB[s.k]));
};
S["fiz12-modern-zaman-genislemesi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const tau = 2.2e-6 * s.g, t = s.h * 1000 / (s.b * 3e8); return Math.round(1000 * Math.exp(-t / tau)) / 10; }
  if (k === 2) { const b = KB[s.k], T = yerSure(18e-9, b), t = s.L / (b * 3e8); return Math.round(1000 * Math.pow(0.5, t / T)); }
  if (k === 3) return Math.round(1000 * bolP((b) => ozSure(s.D / b, b) - s.t0, 1e-6, 0.999999)) / 1000;
  if (k === 4) { const u = (s.b + s.b) / (1 + s.b * s.b); return r2(yerSure(2.2, u)); }
  { const b = KB[s.k]; return r2(ozSure(s.D / b, b)); }
};
S["fiz12-modern-zaman-genislemesi-acik"] = { parts: { 0: (s) => r2(yerSure(2.2, s.b)), 1: (s) => Math.round(s.b * 3e8 * yerSure(2.2e-6, s.b)) } };

// m12-goreli-doppler: kaynağın ardışık iki tepe yayımı (öz zamanda T0 arayla) Lorentz dönüşümüyle gözlemci çerçevesine
// taşınır; tepelerin gözlemciye (x = 0) varış zamanları farkı gözlenen periyottur. Yansıma: tepe tepe ayna buluşması.
const DK = { 1: 5 / 13, 2: 0.6, 3: 0.8, 4: 12 / 13 };
const alPer = (T0, b, uzak) => {
  const g = gam(b), u = uzak ? b : -b, X0 = 1e3; // c = 1; kaynak x = X0 + u·t
  const varis = (tau) => { const t = g * tau, x = X0 + u * t; return t + x; };
  return varis(T0) - varis(0);
};
const oran = (b, uzak) => alPer(1, b, uzak); // T/T0
const yankiPer = (T0, b) => { const X0 = 1e3; const don = (n) => { const tb = (X0 + n * T0) / (1 + b); return 2 * tb - n * T0; }; return don(1) - don(0); };
const bBul = (r, uzak) => bolP((b) => oran(b, uzak) - r, 1e-9, 0.999999);
S["fiz12-modern-goreli-doppler-kolay"] = (s) => {
  const k = s.kurgu, b = DK[s.k];
  if (k === 1) return r1(s.f0 / oran(b, false));
  if (k === 2) return Math.round(s.l0 * oran(b, true));
  if (k === 3) return r1(s.l0 * oran(b, false));
  if (k === 4) return r1(s.f0 / oran(b, true));
  return r1(s.T0 * oran(b, true));
};
S["fiz12-modern-goreli-doppler-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r2(bBul(s.f0 / s.fo, false));
  if (k === 2) return r2(bBul(s.l / s.l0, true));
  if (k === 3) return Math.round(s.l / oran(DK[s.k], false));
  if (k === 4) return r2(bBul(s.l / 656, true));
  return r2(bBul(s.T / s.T0, true));
};
S["fiz12-modern-goreli-doppler-zor"] = (s) => {
  const k = s.kurgu, b = DK[s.k];
  if (k === 1) return r2(oran(b, true) / oran(b, false));
  if (k === 2) return r2(s.f0 / yankiPer(1, b));
  if (k === 3) return r2((1 / (1 - b)) * oran(b, false));
  if (k === 4) return r2(bBul(s.l / s.l0, false));
  return r2(bolP((f0) => f0 / oran(b, false) - f0 - s.df, 1e-6, 1e4));
};
S["fiz12-modern-goreli-doppler-acik"] = { parts: { 0: (s) => r1(s.l0 * oran(DK[s.k], false)), 1: (s) => Math.round(s.l0 * oran(DK[s.k], true)) } };

// m12-belirsizlik: ħ = h/(2π) ile, h = 6,6·10⁻³⁴ alınarak ħ/2 = h/(4π) ≈ 5,25·10⁻³⁵ hesaplanır (kalıp 5,3·10⁻³⁵ yuvarlağını
// kullanır; sonuç hassasiyeti içinde kalıp kalmadığını ayrıca karşılaştırır). Enerji: göreli ifade √((pc)² + (mc²)²) − mc².
const hb2 = 5.3e-35, mE = 9.1e-31, mP = 1.67e-27, eV = 1.6e-19, cIs = 3e8;
const dpMin = (dx) => hb2 / dx;
const kinE = (p, m) => Math.sqrt(Math.pow(p * cIs, 2) + Math.pow(m * cIs * cIs, 2)) - m * cIs * cIs; // tam göreli
const rq = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-modern-belirsizlik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rq(dpMin(s.dx * 1e-9) / 1e-25, 2);
  if (k === 2) return rq(dpMin(s.dx * 1e-9) / mE / 1e5, 2);
  if (k === 3) return rq(hb2 / (s.dp * 1e-24) * 1e9, 3);
  if (k === 4) return rq(dpMin(s.dx * 1e-6) / s.m / 1e-28, 2);
  return rq(hb2 / (s.dt * 1e-9) / eV / 1e-8, 1);
};
S["fiz12-modern-belirsizlik-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rq(hb2 / (mE * s.dv * 1e6) * 1e9, 3);
  if (k === 2) return rq(dpMin(s.dx * 1e-15) / mP / 1e6, 2);
  if (k === 3) return rq(hb2 / (s.dE * 1e-7 * eV) * 1e9, 2);
  if (k === 4) return rq(hb2 / (mE * s.v * 1e6 * s.pc / 100) * 1e9, 2);
  return rq((hb2 / (s.dt * 1e-15)) / (hb2 * 4 * Math.PI) / 1e12, 2); // ΔE/h = Δf; ħ/2 sadeleşir: 1/(4πΔt)
};
S["fiz12-modern-belirsizlik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rq(Math.pow(dpMin(s.dx * 1e-9), 2) / (2 * mE) / eV, 2);
  if (k === 2) return rq(Math.pow(dpMin(s.dx * 1e-15), 2) / (2 * mP) / 1.6e-13, 2);
  if (k === 3) return rq(dpMin(s.dx * 1e-15) * cIs / 1.6e-13, 1);
  if (k === 4) return rq(dpMin(s.dx * 1e-9) / mE * s.t * 1e-9 * 1000, 3);
  { const f0 = cIs / (s.lam * 1e-9), df = 1 / (4 * Math.PI * s.dt * 1e-9); return rq((cIs / (f0 - df / 2) - cIs / (f0 + df / 2)) * 1e9 / 1e-6, 2); }
};
S["fiz12-modern-belirsizlik-acik"] = { parts: { 0: (s) => rq(dpMin(s.dx * 1e-9) / 1e-25, 2), 1: (s) => rq(dpMin(s.dx * 1e-9) / mE / 1e5, 2) } };

// m12-stefan: güç, yüzey üzerinden toplanarak (birim alan çıkışı × alan) ve ters sorular ikiye bölmeyle bulunur;
// gezegen dengesi: soğurulan (Güneş akısı × kesit) = yayılan (σT⁴ × 4πr²) denklemi T için çözülür.
const sgm = 5.67e-8, cikis = (T) => sgm * Math.pow(T, 4), sbol = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-modern-stefan-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rq(cikis(s.T) * s.A / 1000, 2);
  if (k === 2) return rq(cikis(s.T2) / cikis(s.T1), 1);
  if (k === 3) return Math.round(cikis(s.T));
  if (k === 4) return Math.round(cikis(s.T) * 4 * Math.PI * s.r * s.r);
  return Math.round(s.A * (cikis(306) - cikis(s.T0)));
};
S["fiz12-modern-stefan-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(sbol((T) => cikis(T) * s.A - s.P, 1, 1e5));
  if (k === 2) return rq(s.P / cikis(s.T) * 1e4, 1);
  if (k === 3) return rq(sbol((x) => cikis(300 * x) / cikis(300) - s.o, 1, 100), 2);
  if (k === 4) return rq(s.P / (cikis(s.T) * s.A), 2);
  return rq(cikis(2.9e-3 / (s.l * 1e-9)) / 1e6, 2);
};
S["fiz12-modern-stefan-zor"] = (s) => {
  const k = s.kurgu, Rs = 7e8, AU = 1.5e11;
  if (k === 1) return rq(4 * Math.PI * Math.pow(s.R * Rs, 2) * cikis(s.T) / (4 * Math.PI * Rs * Rs * cikis(5800)), 2);
  if (k === 2) { const aki = 4 * Math.PI * Rs * Rs * cikis(5800) / (4 * Math.PI * Math.pow(s.d * AU, 2)); return Math.round(sbol((T) => cikis(T) * 4 - aki, 1, 1e4)); }
  if (k === 3) return rq(sbol((R) => R * R * cikis(s.T) / cikis(5800) - s.L, 1e-4, 1e5), 2);
  if (k === 4) return rq(cikis(s.T) * s.A / (s.m * s.c), 3);
  return rq(cikis(2.9e-3 / (s.l2 * 1e-9)) / cikis(2.9e-3 / (s.l1 * 1e-9)), 1);
};
S["fiz12-modern-stefan-acik"] = { parts: { 0: (s) => Math.round(cikis(s.T) * s.A), 1: (s) => rq(2.9e-3 / s.T * 1e6, 3) } };

// --- m12-isinim-basinci: foton sayımıyla (N = P/(hc/λ), her foton h/λ momentum taşır), eğik aynada vektörle ---
const IB_H = 6.6e-34, IB_C = 3e8, IB_L = 500e-9;
const ibN = (P, lam = IB_L) => P / (IB_H * IB_C / lam);
// R: yansıtma oranı; dik gelişte birim zamanda momentum değişimi
const ibKuv = (P, R) => { const N = ibN(P), p = IB_H / IB_L; return N * R * 2 * p + N * (1 - R) * p; };
const ibEgik = (P, cs) => { const sn = Math.sqrt(1 - cs * cs), N = ibN(P * cs), p = IB_H / IB_L; const n = [cs, sn], gel = [p, 0], d = gel[0] * n[0] + gel[1] * n[1], yan = [gel[0] - 2 * d * n[0], gel[1] - 2 * d * n[1]]; const dp = [gel[0] - yan[0], gel[1] - yan[1]]; return N * (dp[0] * n[0] + dp[1] * n[1]); };
const ibr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-modern-isinim-basinci-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ibr(ibKuv(s.P, 0) * 1e9, 2);
  if (k === 2) return ibr(ibKuv(s.P, 1) * 1e9, 2);
  if (k === 3) return ibr(ibKuv(s.I, 0) * 1e6, 2);
  if (k === 4) return ibr(ibN(1, s.l * 1e-9) > 0 ? IB_H / (s.l * 1e-9) / 1e-27 : 0, 2);
  return ibr(ibKuv(1360 * s.A, 1) * 1e3, 2);
};
S["fiz12-modern-isinim-basinci-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ibr(ibKuv(s.P, s.R) * 1e9, 2);
  if (k === 2) { let lo = 0, hi = 1e4; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (ibKuv(m, 1) < s.F * 1e-9) lo = m; else hi = m; } return ibr((lo + hi) / 2, 1); }
  if (k === 3) return ibr(ibN(s.P, s.l * 1e-9) / 1e18, 2);
  if (k === 4) return ibr(ibKuv(1360 / (s.r * s.r) * s.A, 1) * 1e3, 2);
  return ibr(ibKuv(1360 * s.A, 1) / s.m * 1e3, 2);
};
S["fiz12-modern-isinim-basinci-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ibr(ibEgik(s.P, s.cs) * 1e9, 2);
  if (k === 2) { const a = ibKuv(1360 * s.A, 1) / s.m; let v = 0; const T = s.g * 86400, n = 1000; for (let i = 0; i < n; i++) v += a * T / n; return ibr(v, 0); }
  if (k === 3) { const fark = (r) => ibKuv(1360 * Math.PI * r * r, 0) - s.rho * 4 / 3 * Math.PI * r * r * r * 0.00593; let lo = 1e-9, hi = 1e-3; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fark(m) > 0) lo = m; else hi = m; } return ibr((lo + hi) / 2 * 1e6, 3); }
  if (k === 4) return ibr(ibKuv(1360 / (s.r * s.r) * Math.PI * Math.pow(s.R * 1e6, 2), 0) / 1e8, 2);
  return ibr(s.F * 1e-9 / (2 * IB_H / (s.l * 1e-9)) / 1e18, 2);
};
S["fiz12-modern-isinim-basinci-acik"] = { parts: {
  0: (s) => ibr(ibKuv(s.P, 1) * 1e9, 2),
  1: (s) => ibr(ibN(s.P, s.l * 1e-9) / 1e18, 2),
  2: (s) => ibr(ibKuv(s.P, 1) / (s.Ar * 1e-6) * 1e3, 2),
} };

// --- m12-cerenkov: Huygens kurgusu: t sürede parçacık v·t, ışık (c/n)·t gider; açı cos θ = (c/n)t/(v t);
//     eşikler, β(K) = 1/n eşitliğinin ikiye bölmeyle çözümünden. ---
const ckC = 3e8;
const ckBetaK = (K, mc2) => { const E = K + mc2, p = Math.sqrt(E * E - mc2 * mc2); return p / E; };
const ckHuy = (n, b, t = 1e-9) => { const isik = ckC / n * t, par = b * ckC * t; return Math.acos(isik / par) * 180 / Math.PI; };
const ckBis = (fn, hedef, a, b) => { let fa = fn(a) - hedef; for (let i = 0; i < 300; i++) { const m = (a + b) / 2, fm = fn(m) - hedef; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const ckEsikK = (n, mc2) => ckBis((K) => ckBetaK(K, mc2), 1 / n, 0, 1e7);
const ckr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const ckDeg = Math.PI / 180;
S["fiz12-modern-cerenkov-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ckr(ckC / s.n / 1e8, 2);
  if (k === 2) return ckr(ckHuy(s.n, 1), 1);
  if (k === 3) return ckr(ckHuy(s.n, s.b), 1);
  if (k === 4) return ckr(ckBis((n) => ckHuy(n, 1), s.th, 1.0001, 50), 2);
  { const K = ckEsikK(s.n, 0.511); return ckr(1 + K / 0.511, 3); }
};
S["fiz12-modern-cerenkov-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ckr(ckEsikK(s.n, 0.511), 3);
  if (k === 2) return ckr(ckEsikK(s.n, 938), 0);
  if (k === 3) return ckr(ckHuy(s.n, ckBetaK(s.K, 0.511)), 1);
  if (k === 4) return ckr(ckEsikK(s.n, 105.7), 1);
  return ckr(s.d * Math.tan(ckHuy(s.n, 1) * ckDeg), 2);
};
S["fiz12-modern-cerenkov-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const th = Math.atan(s.r / s.d) / ckDeg; return ckr(ckBis((n) => ckHuy(n, 1), th, 1.0001, 50), 3); }
  if (k === 2) { const b = ckBis((x) => ckHuy(1.33, x), s.th, 1 / 1.33 + 1e-9, 1); return ckr(ckBis((K) => ckBetaK(K, 0.511), b, 0, 1e7), 3); }
  if (k === 3) return ckr(ckHuy(1.5, s.b) - ckHuy(1.33, s.b), 1);
  if (k === 4) return ckr(1 / ckBetaK(s.K, 0.511), 3);
  return ckr((s.L / (ckC / s.n) - s.L / (s.b * ckC)) * 1e9, 2);
};
S["fiz12-modern-cerenkov-acik"] = { parts: {
  0: (s) => ckr(ckBetaK(s.K, 0.511), 3),
  1: (s) => ckr(ckHuy(s.n, ckBetaK(s.K, 0.511)), 1),
  2: (s) => ckr(ckEsikK(s.n, 0.511), 3),
} };

// --- m12-yuklenen-kure: kürenin yükü elektron elektron artırılır gibi ikiye bölmeyle, en hızlı fotoelektronun
//     sonsuza kaçamadığı ilk yük bulunur (E_k,maks − e·kQ/R = 0); diğer büyüklükler bu yükten türetilir. ---
const ykr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const ykK = 9e9, ykE = 1.6e-19;
// R (m), en hızlı elektronun yüzeydeki enerjisi Ek (eV) ⇒ kaçışın durduğu yük (C)
const ykQs = (R, Ek) => { if (Ek <= 0) return 0; let lo = 0, hi = 1e-6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Ek * ykE - ykE * ykK * m / R > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
const ykEk = (l, W) => 1240 / l - W;
S["fiz12-modern-yuklenen-kure-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const R = 0.1, Q = ykQs(R, ykEk(s.l, s.W)); return ykr(ykK * Q / R, 2); }
  if (k === 2) return ykr(ykQs(s.Rc / 100, s.Vs) * 1e12, 1);
  if (k === 3) return ykr(ykQs(s.Rc / 100, s.Vs) / ykE / 1e8, 2);
  if (k === 4) { let lo = 1, hi = 5000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (ykEk(m, s.W) > 0) lo = m; else hi = m; } return ykr(lo, 0); }
  { const R = 0.1, Q = ykQs(R, 4.14 * s.fq - s.W); return ykr(ykK * Q / R, 2); }
};
S["fiz12-modern-yuklenen-kure-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ykr(ykQs(s.Rc / 100, ykEk(s.l, s.W)) * 1e12, 1);
  if (k === 2) return ykr(1240 / s.l - s.Vm, 2);
  if (k === 3) { const V = ykK * s.Q * 1e-12 / (s.Rc / 100); let lo = 50, hi = 2000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (ykEk(m, s.W) > V) lo = m; else hi = m; } return ykr(lo, 0); }
  if (k === 4) return ykr(ykQs(s.Rc / 100, s.Vs) / (s.I * 1e-9) * 1e3, 1);
  return ykr(ykQs(0.1, ykEk(s.l1, s.W)) / ykQs(0.1, ykEk(s.l2, s.W)), 2);
};
S["fiz12-modern-yuklenen-kure-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const R = s.Rc / 100, Qf = ykQs(R, ykEk(s.l, s.W)); return ykr((Qf + s.Q0 * 1e-12) / ykE / 1e8, 2); }
  if (k === 2) { const R = 0.1, Vf = ykK * ykQs(R, ykEk(s.l, s.W)) / R, Ek = ykEk(s.l, s.W) - Vf / 2; return ykr(Math.sqrt(2 * Ek * ykE / 9.11e-31) / 1e5, 2); }
  if (k === 3) { const R = s.Rc / 100, Q = Math.max(ykQs(R, ykEk(s.l1, s.W)), ykQs(R, ykEk(s.l2, s.W))); return ykr(Q * 1e12, 1); }
  if (k === 4) { const R = s.Rc / 100; let U = 0, q = 0; const Qf = ykQs(R, ykEk(s.l, s.W)), n = 20000, dq = Qf / n; for (let i = 0; i < n; i++) { U += ykK * (q + dq / 2) / R * dq; q += dq; } return ykr(U * 1e12, 1); }
  { const R = s.Rc / 100, N = ykQs(R, ykEk(s.l, s.W)) / ykE, Nf = N / (s.et / 100), E = Nf * (1240 / s.l) * ykE; return ykr(E / (s.P * 1e-6) * 1e3, 1); }
};
S["fiz12-modern-yuklenen-kure-acik"] = { parts: {
  0: (s) => { const R = s.Rc / 100; return ykr(ykK * ykQs(R, ykEk(s.l, s.W)) / R, 2); },
  1: (s) => ykr(ykQs(s.Rc / 100, ykEk(s.l, s.W)) * 1e12, 1),
  2: (s) => ykr(ykQs(s.Rc / 100, ykEk(s.l, s.W)) / ykE / 1e8, 2),
} };

// m12-lazer-atim: fotonlar tek tek sayılır gibi enerji bütçesi kurulur (E_foton = h·f, f = c/λ); güç–enerji–zaman ilişkileri
// birimler SI'ya çevrilerek ayrı ayrı uygulanır.
const lzR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const LZh = 6.63e-34, LZc = 3e8, LZe = 1.6e-19;
const lzFoton = (lamNm) => LZh * (LZc / (lamNm * 1e-9)); // J
const lzDaire = (Dmm) => Math.PI * Math.pow((Dmm * 1e-3) / 2, 2);
S["fiz12-modern-lazer-atim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return lzR((s.P * 1e-3) / lzFoton(s.lam) / 1e15, 2);
  if (k === 2) return lzR(((s.P * 1) / (s.fr * 1e3)) * 1e3, 2);
  if (k === 3) return lzR((s.E * 1e-3) / (s.tau * 1e-9) / 1e3, 1);
  if (k === 4) return lzR((s.P * 1e-3) / lzDaire(s.D), 0);
  return lzR((lzFoton(s.lam) / LZe) * (1240 / (LZh * LZc / LZe / 1e-9)), 2); // hc = 1240 eV·nm verildiği için ölçeklenir
};
S["fiz12-modern-lazer-atim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return lzR((s.E * 1e-3) / lzFoton(s.lam) / 1e15, 2);
  if (k === 2) return lzR(s.P / (s.E * 1e-3) / 1e3, 1);
  if (k === 3) { let lo = 100, hi = 3000; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((s.P * 1e-3) / lzFoton(m) < s.N * 1e15) lo = m; else hi = m; } return lzR(lo, 0); }
  if (k === 4) { const Ea = s.Pt * 1e3 * s.tau * 1e-9; return lzR(Ea * s.fr * 1e3, 2); }
  return lzR((s.eta * s.P * s.t) / (s.m * 4.18), 2);
};
S["fiz12-modern-lazer-atim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return lzR((s.Pt * 1e3 * s.tau * 1e-9) / lzFoton(s.lam) / 1e15, 2);
  if (k === 2) return lzR((s.E * 1e-3) / (s.tau * 1e-9) / lzDaire(s.D) / 1e10, 2);
  if (k === 3) { let n = 0, Q = 0; while (Q < s.Q - 1e-12) { n++; Q += s.eta * s.E * 1e-3; } return n; }
  if (k === 4) return lzR((((s.P * 1e-3) / lzFoton(s.lam)) * lzDaire(s.a)) / lzDaire(s.D) / 1e12, 2);
  return lzR(((s.P1 * 1e-3) / lzFoton(s.l1)) / ((s.P2 * 1e-3) / lzFoton(s.l2)), 2);
};
S["fiz12-modern-lazer-atim-acik"] = { parts: {
  0: (s) => lzR((lzFoton(s.lam) / LZe) * (1240 / (LZh * LZc / LZe / 1e-9)), 2),
  1: (s) => lzR((s.P * 1e-3) / lzFoton(s.lam) / 1e15, 2),
  2: (s) => lzR((s.P * 1e-3) / lzDaire(s.D), 0),
} };

// m12-fe-manyetik: elektronun manyetik alandaki hareketi, Lorentz kuvvetiyle RK4 adımlarıyla benzetilir; yarıçap, ilk turdaki
// en büyük uzaklığın yarısından, periyot hız yönünün 2π dönmesinden okunur. Ters sorular ikiye bölmeyle çözülür.
const mfR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const mfQ = 1.6e-19 / 9.1e-31;
const mfTur = (v, B) => { // v: m/s, B: T
  const dt = 1e-14 / B; let x = 0, y = 0, vx = 0, vy = v, t = 0, don = 0, dmax = 0;
  const acc = (ux, uy) => [mfQ * uy * B, -mfQ * ux * B];
  for (let i = 0; i < 400000 && don < 2 * Math.PI; i++) {
    const [a1x, a1y] = acc(vx, vy), [a2x, a2y] = acc(vx + a1x * dt / 2, vy + a1y * dt / 2), [a3x, a3y] = acc(vx + a2x * dt / 2, vy + a2y * dt / 2), [a4x, a4y] = acc(vx + a3x * dt, vy + a3y * dt);
    const k1 = [vx, vy], k2 = [vx + a1x * dt / 2, vy + a1y * dt / 2], k3 = [vx + a2x * dt / 2, vy + a2y * dt / 2], k4 = [vx + a3x * dt, vy + a3y * dt];
    const nvx = vx + (dt / 6) * (a1x + 2 * a2x + 2 * a3x + a4x), nvy = vy + (dt / 6) * (a1y + 2 * a2y + 2 * a3y + a4y);
    x += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    const dth = Math.abs(Math.atan2(vx * nvy - vy * nvx, vx * nvx + vy * nvy));
    if (don + dth >= 2 * Math.PI) { t += dt * (2 * Math.PI - don) / dth; don = 2 * Math.PI; break; }
    don += dth; vx = nvx; vy = nvy; t += dt; dmax = Math.max(dmax, Math.hypot(x, y));
  }
  return { r: dmax / 2, T: t };
};
const mfHiz = (K) => Math.sqrt((2 * K * 1.6e-19) / 9.1e-31); // eV → m/s
const mfRmm = (K, Bmt) => mfTur(mfHiz(K), Bmt * 1e-3).r * 1000;
const mfBol = (g, hedef, lo, hi, n = 40) => { const art = g(hi) > g(lo); for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if ((g(m) < hedef) === art) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-modern-fe-manyetik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mfR(mfTur(s.v * 1e6, s.B * 1e-3).r * 1000, 2);
  if (k === 2) return mfR(1240 / s.l - s.W, 2);
  if (k === 3) return mfR(mfHiz(s.K) / 1e6, 2);
  if (k === 4) return mfR(mfTur(1e6, s.B * 1e-3).T * 1e9, 2);
  return mfR(mfBol((B) => mfTur(s.v * 1e6, B * 1e-3).r * 1000, s.r, 0.01, 100), 2);
};
S["fiz12-modern-fe-manyetik-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mfR(mfRmm(1240 / s.l - s.W, s.B), 2);
  if (k === 2) return mfR(mfBol((K) => mfRmm(K, s.B), s.r, 0.001, 50), 2);
  if (k === 3) return mfR(1240 / s.l - mfBol((K) => mfRmm(K, s.B), s.rr, 0.001, 20), 2);
  if (k === 4) return mfR(mfRmm(1240 / s.l1 - s.W, 1) / mfRmm(1240 / s.l2 - s.W, 1), 2);
  return mfR(mfBol((B) => 2 * mfRmm(1240 / s.l - s.W, B), s.d, 0.01, 100), 2);
};
S["fiz12-modern-fe-manyetik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const K = mfBol((K) => 2 * mfRmm(K, s.B), s.d, 0.001, 20); return mfR(1240 / (s.W + K), 0); }
  if (k === 2) { const r1 = mfRmm(1240 / s.l - s.W1, 1), K2 = mfBol((K) => mfRmm(K, 1), r1 / s.q, 0.0001, 20); return mfR(1240 / s.l - K2, 2); }
  if (k === 3) return mfR(mfRmm(2480 / s.l - s.W, 1) / mfRmm(1240 / s.l - s.W, 1), 2);
  if (k === 4) { // W adayı → r₁'den B, o B ile r₂ tahmini; tahmin ölçülen r₂'ye eşitlenir
    const r2t = (W) => { const B = mfBol((B) => mfRmm(1240 / s.l1 - W, B), s.r1, 0.01, 100, 30); return mfRmm(1240 / s.l2 - W, B); };
    return mfR(mfBol(r2t, s.r2, 0.5, 1240 / s.l2 - 0.01, 30), 2);
  }
  return mfR((6.63e-34 / (9.1e-31 * mfHiz(1240 / s.l - s.W))) * 1e9, 2);
};
S["fiz12-modern-fe-manyetik-acik"] = { parts: {
  0: (s) => mfR(1240 / s.l - s.W, 2),
  1: (s) => mfR(mfHiz(1240 / s.l - s.W) / 1e6, 2),
  2: (s) => mfR(mfRmm(1240 / s.l - s.W, s.B), 2),
} };

// m12-kutlecekimsel-kayma: fotonun kütle çekim alanında kazandığı kesirsel enerji, ivme alanının yol boyunca sayısal
// integrali (∫g dr / c², orta nokta kuralı) ile bulunur; ters sorular ikiye bölmeyle çözülür.
const kkR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const kkC = 3e8, kkG0 = 10, kkRE = 6.4e6, kkGM = kkG0 * kkRE * kkRE, kkGn = 6.67e-11, kkMs = 2e30;
const kkInt = (gf, a, b, n = 20000) => { const h = (b - a) / n; let t = 0; for (let i = 0; i < n; i++) t += gf(a + (i + 0.5) * h) * h; return t; };
const kkSabit = (h) => kkInt(() => kkG0, 0, h, 100) / (kkC * kkC); // yere yakın, g sabit
const kkMer = (GM, r1, r2) => { const u1 = Math.log(r1), u2 = Math.log(r2); return kkInt((u) => GM / Math.exp(u), u1, u2) / (kkC * kkC); }; // ∫GM/r² dr, r = eᵘ
const kkBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const kkYildiz = (M, R8) => kkMer(kkGn * M * kkMs, R8 * 1e8, R8 * 1e8 * 1e9);
S["fiz12-modern-kutlecekimsel-kayma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kkR(kkSabit(s.h) / 1e-15, 2);
  if (k === 2) return kkR(kkSabit(s.h * 1000) * 86400 * 1e9, 1);
  if (k === 3) return kkR(s.fg * 1e9 * kkSabit(s.h * 1000) * 1000, 1);
  if (k === 4) return kkR(kkYildiz(s.M, s.R) / 1e-6, 2);
  return Math.round(kkYildiz(s.M, s.R) * kkC);
};
S["fiz12-modern-kutlecekimsel-kayma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kkR(kkBol((h) => kkSabit(h) / 1e-15 - s.z, 0, 1e4), 1);
  if (k === 2) return kkR(kkMer(kkGM, kkRE, s.r * 1e7) * 86400 * 1e6, 1);
  if (k === 3) return kkR(s.fm * 1e6 * kkMer(kkGM, kkRE, s.r * 1e7), 2);
  if (k === 4) return kkR(1e-9 / kkSabit(s.dh) / 86400, 1);
  return kkR(kkBol((M) => kkYildiz(M, s.R) / 1e-6 - s.z, 0.01, 100), 2);
};
S["fiz12-modern-kutlecekimsel-kayma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kkR(kkSabit(s.h) * kkC * 1e6, 2);
  if (k === 2) { const rr = s.r * 1e7, v = Math.sqrt(kkGM / rr); return kkR((kkMer(kkGM, kkRE, rr) - v * v / (2 * kkC * kkC)) * 86400 * 1e6, 1); }
  if (k === 3) { const R = s.R * 1000, GM = 1e14; const rr = kkBol((x) => kkMer(GM, R, x) - GM / (2 * x * kkC * kkC), R * 1.01, R * 10); return Math.round((rr - R) / 1000); }
  if (k === 4) return kkR(kkBol((h) => kkSabit(h) - s.e * 1e-18, 0, 10) * 100, 2);
  return Math.round(kkBol((rr) => kkMer(kkGM, kkRE, rr) * 86400 * 1e6 - s.D, kkRE * 1.0001, kkRE * 100) / 1000 - kkRE / 1000);
};
S["fiz12-modern-kutlecekimsel-kayma-acik"] = { parts: {
  0: (s) => kkR(kkSabit(s.h * 1000) / 1e-13, 2),
  1: (s) => kkR(kkSabit(s.h * 1000) * 3.15e7 * 1e6, 2),
  2: (s) => kkR(1e10 * kkSabit(s.h * 1000) * 1000, 1),
} };

module.exports = S;
