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
module.exports = S;
