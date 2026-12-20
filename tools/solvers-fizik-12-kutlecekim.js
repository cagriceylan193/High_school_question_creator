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
module.exports = S;
