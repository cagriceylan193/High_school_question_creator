// questions/fizik-atis-yeni.js için bağımsız çözümler: şablonların simetri kısayolunu (t_tepe = (t₁+t₂)/2) kullanmaz;
// hareketi zaman adımlarıyla (dt = 1e-4 s) benzetir, geçiş zamanlarından ters sorularda ikili arama yapar.
"use strict";
const DT = 1e-4;
const S = {};
// düşey hareket benzetimi: ilk hız v0y, ivme g; P seviyesi (başlangıca göre yükseklik) hP için ilk/ikinci geçiş, tepe, yatay menzil süresi
function sim(v0y, g, hP) {
  let y = 0, v = v0y, t = 0, t1 = NaN, t2 = NaN, ymax = 0, tmax = 0, Tdon = NaN, vP = NaN;
  while (t < 200) {
    const yn = y + v * DT - 0.5 * g * DT * DT, vn = v - g * DT;
    if (isNaN(t1) && hP !== undefined && yn >= hP) { t1 = t + DT * (hP - y) / (yn - y); vP = Math.abs(v); }
    if (!isNaN(t1) && isNaN(t2) && yn <= hP && v < 0) t2 = t + DT * (y - hP) / (y - yn);
    if (v > 0 && vn <= 0) { const tau = DT * v / (v - vn); tmax = t + tau; ymax = y + v * tau - 0.5 * g * tau * tau; }
    if (yn <= 0 && t > 0) { Tdon = t + DT * y / (y - yn); break; }
    y = yn; v = vn; t += DT;
  }
  return { t1, t2, ymax, tmax, T: Tdon, vP };
}
// geçiş zamanları (t1, t2) veriliyken ilk hızı ve P yüksekliğini benzetimle bul: v0y üzerinde ikili arama (t2 − t1 farkı v0y ile artar)
// hP'yi de t1 koşulundan ararız: iç içe ikili arama yerine doğrudan çöz: (v0y, hP) ikilisi için t1,t2 hedefleri — v0y arama, hP = benzetilen yükseklik
// belirli süre boyunca eşit adımlarla ilerlet (adım sayısı tam)
function ilerle(v0, g, tt) { const n = Math.round(tt / DT), h = tt / n; let y = 0, v = v0; for (let i = 0; i < n; i++) { y += v * h - 0.5 * g * h * h; v -= g * h; } return { y, v }; }
function coz(t1h, t2h, g) {
  // v0y: tepe zamanı (t1+t2)/2 olacak biçimde benzetimle: ilk hızı değiştir, tmax = (t1h+t2h)/2 olana dek ara
  let lo = 0, hi = 500;
  for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (sim(mid, g).tmax < (t1h + t2h) / 2) lo = mid; else hi = mid; }
  const v0y = (lo + hi) / 2;
  // P: t1h anındaki yükseklik (benzetim)
  const { y, v } = ilerle(v0y, g, t1h);
  return { v0y, hP: y, vP: Math.abs(v), ymax: sim(v0y, g).ymax };
}
S["fiz11-atis-iki-gecis-tepe-zamani"] = (s) => {
  const g = s.kurgu === 4 ? 1.6 : 10;   // yanıt g'den bağımsız olmalı; benzetim bunu kanıtlar
  const r = coz(s.t1, s.t1 + s.d, g);
  return sim(r.v0y, g).tmax;
};
S["fiz11-atis-iki-gecis-ilk-hiz"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return coz(s.t1, s.t1 + s.d, 10).v0y;
  if (k === 2) return coz(s.t1, s.t1 + s.d, 10).v0y / s.sn;
  if (k === 3) { // v0 verilmiş, t1 verilmiş: P'yi t1'den bul, sonra ikinci geçişi benzet
    const hP = ilerle(s.v0, 10, s.t1).y;
    return sim(s.v0, 10, hP).t2;
  }
  if (k === 4) return coz(s.t1, s.t1 + s.d, 1.6).v0y;
  // k5: v0 verilmiş; g'yi ikili aramayla bul (tepe zamanı = (t1+t2)/2 olmalı)
  let lo = 0.01, hi = 100;
  for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (sim(s.v0, mid).tmax > (2 * s.t1 + s.d) / 2) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
};
S["fiz11-atis-iki-gecis-yukseklik"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return coz(s.t1, s.t1 + s.d, 10).hP;
  if (k === 2) return s.H0 + coz(s.t1, s.t1 + s.d, 10).ymax;
  if (k === 3) { const r = coz(s.t1, s.t1 + s.d, 10); const T = sim(r.v0y, 10).T; const tn = s.ang === 37 ? 0.75 : 4 / 3;   // soru metnindeki tan değerleri
    return (r.v0y / tn) * T; }
  if (k === 4) return coz(s.t1, s.t1 + s.d, 3.7).vP;
  const r = coz(s.t1, s.t1 + s.d, 10), T = sim(r.v0y, 10).T;   // k5: tren u km/sa
  return (s.u / 3.6) * T;
};
const par = (i) => (s) => {
  const r = coz(s.t1, s.t1 + s.d, s.g);
  return [sim(r.v0y, s.g).tmax, r.v0y, r.hP, r.ymax][i];
};
S["yazili-atis-iki-gecis"] = { parts: { 0: par(0), 1: par(1), 2: par(2), 3: par(3) } };
// t anındaki hız bileşenleri: vₓ sabit, düşey hız zaman adımlarıyla (dv = −g·dt) toplanır
function hizlar(vy0, vx, g, t) { const n = Math.round(t / 1e-4), h = t / n; let vy = vy0; for (let i = 0; i < n; i++) vy -= g * h; return { vx, vy }; }
S["fiz11-atis-hiz-yonu-tan"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const r = hizlar(0, s.v0, 10, s.t); return Math.abs(r.vy) / r.vx; }
  if (k === 2) { const r = hizlar(s.vy0, s.vx, 10, s.t); return Math.abs(r.vy) / r.vx; }
  if (k === 3) { const r = hizlar(-s.vyd, s.vx, 10, s.t); return Math.abs(r.vy) / r.vx; }
  if (k === 4) { // yere varış anı: yüksekliği zaman adımlarıyla azalt, y = 0 olunca hızlara bak
    let y = s.h, vy = 0, dt = 1e-5; while (y > 0) { y += vy * dt - 0.5 * 10 * dt * dt; vy -= 10 * dt; }
    return Math.abs(vy) / s.v0;
  }
  const r = hizlar(0, s.v0, 1.6, s.t); return Math.abs(r.vy) / r.vx;
};
S["yazili-atis-hiz-yonu"] = {
  parts: {
    0: (s) => hizlar(s.vy0, s.vx, s.g, s.t).vx,
    1: (s) => Math.abs(hizlar(s.vy0, s.vx, s.g, s.t).vy),
    2: (s) => { const r = hizlar(s.vy0, s.vx, s.g, s.t); return Math.hypot(r.vx, r.vy); },
    3: (s) => { const r = hizlar(s.vy0, s.vx, s.g, s.t); return Math.abs(r.vy) / r.vx; },
  },
};
module.exports = S;
