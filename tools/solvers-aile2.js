// Soru aileleri 2 (questions/fizik-aile2.js) için bağımsız çözümler: şablonun kapalı formüllerini kullanmaz;
// durumu sayısal olarak benzetir (hareket denklemi integrali, vektör toplamı, kuvvet dengesi, kinematik adım adım).
"use strict";
const PI3 = 3; // sınıf kuralı: BHH sorularında π = 3

// x'' = -w2·x denklemini (yarım adım Verlet) integre eder; x(0)=A, v(0)=0. Dönüş: {T (π=3 ölçeğinde), vmax, amax}
function shm(A, w2) {
  const dt = 2e-5; let x = A, v = 0, t = 0, vmax = 0, amax = 0, ilk = null;
  let a = -w2 * x;
  for (let i = 0; i < 3e6; i++) {
    v += 0.5 * a * dt; x += v * dt; a = -w2 * x; v += 0.5 * a * dt; t += dt;
    vmax = Math.max(vmax, Math.abs(v)); amax = Math.max(amax, Math.abs(a));
    if (ilk === null && x <= 0) ilk = t;               // ilk sıfır geçişi = T/4
    if (ilk !== null && t > ilk * 1.2) break;
  }
  const T = 4 * ilk;
  return { T: T * PI3 / Math.PI, vmax, amax };           // gerçek π ile bulunan periyot π = 3 kuralına ölçeklenir
}
const S = {};
S["fiz12-bhh-periyot-yay-sarkac-temel"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return shm(1, s.k / s.m).T;
  if (k === 2) { const kk = 10 / (s.xcm / 100); return shm(1, kk).T; }            // m·g = k·x → k/m = g/x
  if (k === 3) return shm(1, 10 / s.L).T;
  if (k === 4) return shm(1, 1.6 / s.L).T;
  return s.t / s.n;
};
S["fiz12-bhh-maks-hiz-ivme-temel"] = (s) => {
  const k = s.kurgu;
  const wOfT = (T) => 2 * PI3 / T;
  if (k === 1) return shm(s.A, wOfT(s.T) ** 2).vmax;
  if (k === 2) return shm(s.A, s.k / s.m).vmax;
  if (k === 3) return shm(s.A / 100, wOfT(s.T) ** 2).amax;
  if (k === 4) return shm(s.A, wOfT(s.T) ** 2).vmax;
  return shm(s.A / 100, s.wv ** 2).amax;
};

// ---- Dalga: SI birimlere çevirip λ·f = c; yol farkı = |d2 − d1| (SI) / λ ----
const C = 3e8;
S["fiz12-dalga-em-dalga-boyu-frekans"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return C / (s.fr * 1e6);                       // m
  if (k === 2) return (C / (s.fg * 1e9)) * 100;               // cm
  if (k === 3) return C / (s.ln * 1e-9) / 1e14;               // 10¹⁴ Hz
  if (k === 4) return C * s.t / 1e3 / 1e3;                    // bin km (m → km → bin km)
  return (s.l / C) / 1e-8;                                    // 10⁻⁸ s
};
S["fiz12-dalga-girisim-yol-farki-lambda"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return s.d1 + s.N * s.l;                       // ters: d2 = d1 + N·λ
  if (k === 3) return ((s.N * s.l / 1000) * 1e-6) / (s.l * 1e-9);      // yol farkı µm → m, λ nm → m
  const lamb = k === 4 ? C / (s.fr * 1e6) : s.l;
  // iki dalganın P'deki faz farkı (2π birimi): dalga sayısı ile yol farkından
  const faz = (2 * Math.PI * (s.d2 - s.d1)) / lamb;
  return Math.round((faz / (2 * Math.PI)) * 1e9) / 1e9;
};

// ---- Basınç: kuvvet dengesi ve alan SI'da adım adım (g = 10) ----
const G = 10, cm2m2 = (a) => a * 1e-4;
S["fiz9-basinc-kati-ust-uste-devirme"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N = (s.m1 + s.m2) * G; return N / cm2m2(s.A); }
  if (k === 2) { const W = s.m * G; return W / (cm2m2(s.b * s.c)) - W / (cm2m2(s.a * s.b)); }
  if (k === 3) { const pL = (s.m2 * G) / cm2m2(s.A2), pT = ((s.m1 + s.m2) * G) / cm2m2(s.A1); return pT / pL; }
  if (k === 4) { const N = s.m * G - s.T; return N / cm2m2(s.A); }
  return ((s.m + s.b) * G) / cm2m2(s.A);
};
S["fiz9-basinc-sivi-katmanli-kap"] = (s) => {
  const k = s.kurgu, rho = (g) => g * 1000, cm = (x) => x / 100;
  if (k === 1) return rho(s.d) * G * cm(s.h1) + rho(1) * G * cm(s.h2);
  if (k === 2) return (1e5 + rho(1) * G * s.h) / 1e3;                      // kPa
  if (k === 3) { // ara yüzeyde basınç eşitliği: ρy·g·hy = ρs·g·hs → ρy
    const Ps = rho(1) * G * cm(s.hw); return Ps / (G * cm(s.ho));
  }
  if (k === 4) { const P = (s.m * G) / cm2m2(s.A2); return P * cm2m2(s.A1); }  // Pascal: küçük pistondaki kuvvet
  const P = rho(1) * G * cm(s.h); return P * cm2m2(s.L * s.W);
};

// ---- Vektör: bileşenleri toplar, hypot ile büyüklük (kare birimi → N, m) ----
const topla = (vs) => vs.reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
const buyukluk = (v) => Math.hypot(v[0], v[1]);
S["fiz9-vektor-uc-kuvvet-bileske"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.q * buyukluk(topla([[s.kx, s.ky], [s.lx, s.ly], [s.rx - s.kx - s.lx, s.ry - s.ky - s.ly]]));
  if (k === 2) return s.q * buyukluk(topla([[s.kx, s.ky], [s.rx - s.kx, s.ry - s.ky]]));       // dengeleyici = -(K+L)
  if (k === 3) return (s.q * buyukluk(topla([[s.kx, s.ky], [s.lx, s.ly], [s.rx - s.kx - s.lx, s.ry - s.ky - s.ly]]))) / s.m;
  if (k === 4) { const R = buyukluk([s.sw * s.u, (7 - s.sw) * s.u]); return R - s.fs; }
  { const R = buyukluk(topla([[s.x * s.u, 0], [0, 3 * s.u], [(4 - s.x) * s.u, 0]])); return R; }
};
S["fiz9-vektor-ardisik-yer-degistirme"] = (s) => {
  const k = s.kurgu;
  const yol = (legs, sc) => legs.reduce((a, l) => a + Math.hypot(l[0], l[1]), 0) * sc;
  const yd = (legs, sc) => buyukluk(topla(legs)) * sc;
  if (k === 1) return yd([[s.n1, 0], [0, s.n2]], s.s);
  if (k === 2) return yol([[0, s.n2], [s.n1, 0]], s.s) - yd([[0, s.n2], [s.n1, 0]], s.s);
  if (k === 3) return yd([[s.n1, 0], [0, s.n2], [-s.n3, 0]], s.s);
  if (k === 4) return yd([[s.n1, 0], [0, s.n2]], s.s) / s.t;
  { const D = 5 * s.u, x = s.sw * s.u; return Math.sqrt(D * D - x * x); }
};

// ---- Kaldırma: dinamometre okuması dengesi ve yer değiştiren sıvının ağırlığı (SI) ----
S["fiz10-kaldirma-dinamometre-sivida"] = (s) => {
  const k = s.kurgu, lit = (cm3) => cm3 * 1e-6;
  if (k === 1) return s.G - s.F;                                      // F + F_k = G (kuvvet dengesi)
  if (k === 2) return s.G - s.wv;                                     // okuma = G - taşan ağırlık
  if (k === 3) return (s.d * 1000) * lit(s.V) * G;                    // ρ·V·g
  if (k === 4) return (s.Fk / ((s.d * 1000) * G)) / 1e-6;             // V = F/(ρ g), cm³
  const Fk = s.G - s.F;                                               // G - F
  return (Fk / (lit(s.V) * G)) / 1000;                                // g/cm³
};
S["fiz10-kaldirma-yuzen-batan-hacim"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.m * 1e-3) / (s.d * 1000) / 1e-6;                  // m/ρ → cm³
  if (k === 2) return 100 * (s.dc * 1000 * G) / (s.ds * 1000 * G);          // ağırlık = kaldırma (aynı V)
  if (k === 3) { const A = 1, H = s.h / 100; return ((s.dc * 1000 * G * A * H) / (s.ds * 1000 * G * A)) * 100; }
  if (k === 4) { const dF = s.mm * G, A = s.A; return (dF / (1000 * G * A)) * 100; }
  return (s.ds * 1000 * G * s.p) / 100 / (G * 1000);                         // ρc·V·g = ρs·(p/100)·V·g
};

// ---- Hareket: zaman adımlarıyla konum benzetimi (yakalama / karşılaşma anını tarar) ----
function tara(f1, f2, dt, tmax) {          // f1(t) − f2(t) işaret değiştirince t'yi (ara değerle) döndürür
  let prev = f1(dt) - f2(dt);                // t = 0'daki ortak başlangıç noktası atlanır
  for (let t = 2 * dt; t <= tmax; t += dt) {
    const cur = f1(t) - f2(t);
    if (prev === 0) return t - dt;
    if (prev * cur <= 0) return t - dt + (dt * prev) / (prev - cur);
    prev = cur;
  }
  return NaN;
}
S["fiz10-hareket-iki-arac-yakalama"] = (s) => {
  const k = s.kurgu, dt = 1e-3;
  if (k === 1) return tara((t) => s.v2 * t, (t) => s.d + s.v1 * t, dt, 1e4);                     // B'nin konumu = A'nın konumu
  if (k === 2) return tara((t) => s.v2 * t, (t) => s.v1 * (t + s.t0), dt, 1e4);                   // t polis hareketinden itibaren
  if (k === 3) { const t = tara((t) => s.v1 * t, (t) => s.d - s.v2 * t, dt, 1e4); return s.v1 * t; }
  if (k === 4) { // v2'yi bul: t anında konumlar eşit olmalı
    let v2 = 0; while (Math.abs(v2 * s.t - (s.d + s.v1 * s.t)) > 1e-9 && v2 < 1e4) v2 += 0.5; return v2; }
  { const t = tara((t) => 0.5 * s.a * t * t, (t) => s.v * t, dt, 1e4); return s.v * t; }
};
// v–t eğrisini parça parça (yamuk kuralı, ince zaman adımı) integre eder: yer değiştirme ve yol
function vtInt(pts, dt = 1e-3) {
  const vAt = (t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [t0, v0] = pts[i - 1], [t1, v1] = pts[i]; return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0); } return pts[pts.length - 1][1]; };
  const T = pts[pts.length - 1][0]; let x = 0, yol = 0;
  for (let t = 0; t < T - 1e-12; t += dt) { const v = 0.5 * (vAt(t) + vAt(Math.min(t + dt, T))); x += v * dt; yol += Math.abs(v) * dt; }
  return { x, yol, T };
}
S["fiz10-hareket-vt-grafik-iki-evre"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return vtInt([[0, 0], [s.t1, s.v], [s.t1 + s.t2, s.v]]).x;
  if (k === 2) { const r = vtInt([[0, s.v], [s.t1, s.v], [s.t1 + s.t2, 0]]); return r.yol / r.T; }
  if (k === 3) return vtInt([[0, s.v1], [s.t1, s.v1], [s.t1 + s.t2, s.v2]]).yol;
  if (k === 4) { // v'yi tara: yer değiştirme X'e eşit olan
    const X = s.v * (s.t1 / 2 + s.t2); let v = 0; while (Math.abs(vtInt([[0, 0], [s.t1, v], [s.t1 + s.t2, v]], 1e-2).x - X) > 1e-6 && v < 1e3) v += 1; return v; }
  return vtInt([[0, s.v], [s.t1, 0], [s.t1 + s.t2, -s.w2]]).x;
};

module.exports = S;
