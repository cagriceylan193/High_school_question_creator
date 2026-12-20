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

module.exports = S;
