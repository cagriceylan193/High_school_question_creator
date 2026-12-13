// K14 parti 19 (aile-22) için bağımsız çözümler: şablonların kapalı formüllerini kullanmaz;
// hareketi küçük zaman adımlarıyla benzetir (atış), momentum/vektör için ayrı yoldan hesaplar.
"use strict";
const S = {};
const DT = 1e-4;
// düşey hareket: ilk düşey hız vy0, ivme g; yere (y = 0) dönüş süresi ve en büyük yükseklik
function dikey(vy0, g) { let y = 0, v = vy0, t = 0, ymax = 0; while (t < 500) { const yn = y + v * DT - 0.5 * g * DT * DT; if (yn > ymax) ymax = yn; if (yn <= 0 && t > 0) { const f = y / (y - yn); return { T: t + DT * f, ymax }; } v -= g * DT; y = yn; t += DT; } return { T: NaN, ymax }; }
// en yüksek nokta H verildiğinde ilk düşey hızı ikili aramayla bul
function vyDenH(H, g) { let lo = 0, hi = 1000; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dikey(m, g).ymax < H) lo = m; else hi = m; } return (lo + hi) / 2; }
const SN = { 37: 0.6, 53: 0.8 };
S["fiz11-atis-egik-ucus-suresi"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dikey(s.v0 * SN[s.ang], 10).T;
  if (k === 2) return dikey(s.vy, 10).T;
  if (k === 3) return dikey(vyDenH(s.H, 10), 10).T;
  if (k === 4) return dikey(s.v0 * 0.5, 1.6).T;
  // k5: grafik: vy(t) = vy0 − g·t doğrusu t = tt'de sıfır → vy0 = 10·tt; sonra benzetim
  return dikey(10 * s.tt, 10).T;
};
// stroboskop: serbest düşmeyi küçük adımlarla ilerlet; her flaş aralığı için düşey alçalma
function strobo(g, Tf, nAralik) { const out = [], dt = Tf / 1000; let y = 0, v = 0, onc = 0; for (let i = 1; i <= nAralik * 1000; i++) { y += v * dt + 0.5 * g * dt * dt; v += g * dt; if (i % 1000 === 0) { out.push(y - onc); onc = y; } } return out; }
S["fiz11-atis-strobo-aralik"] = (s) => {
  const k = s.kurgu, Tf = 0.1;
  const g1 = (s.d1 / 100) * 2 / (Tf * Tf); // d1 cm → bu kareler için g (benzetimde oranlar önemli)
  if (k === 1 || k === 3) { const a = strobo(g1 || 10, Tf, s.n); return (k === 1) ? a[s.n - 1] / a[0] * s.d1 : s.dn / (a[s.n - 1] / a[0]); }
  if (k === 2) { const a = strobo(g1, Tf, s.n); return a.reduce((x, y) => x + y, 0) / a[0] * s.d1; }
  if (k === 4) { const gg = (s.k / 100) * 2 / (Tf * Tf), a = strobo(gg, Tf, s.n), dy = a[s.n - 1] / a[0] * s.k; return Math.hypot(s.dx, dy); }
  // k5: g, ölçülen d1'den; benzetimde g bulunur (ikili arama: ilk aralık = d1)
  let lo = 0.01, hi = 100; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (strobo(m, s.T, 1)[0] * 100 < s.d1) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
// iki cisim: konumları zaman adımlarıyla ilerlet, uzaklığı t anında ölç
function ikiCisim(c1, c2, t) { const n = Math.round(t / 1e-3); const p = (c) => { let x = c.x, y = c.y, z = c.z, vz = 0; for (let i = 0; i < n; i++) { x += c.vx * 1e-3; y += c.vy * 1e-3; z += vz * 1e-3 - 0.5 * 10 * 1e-6; vz -= 10 * 1e-3; } return [x, y, z]; }; const a = p(c1), b = p(c2); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
S["fiz11-atis-es-zamanli-uzaklik"] = (s) => {
  const k = s.kurgu, O = { x: 0, y: 0, z: 0, vx: 0, vy: 0 };
  if (k === 1) return ikiCisim({ ...O, z: s.h, vx: s.v1 }, { ...O, z: s.h, vx: s.v2 }, s.t);
  if (k === 2) return ikiCisim({ ...O, z: s.h, vx: s.v1 }, { ...O, z: s.h, vx: -s.v2 }, s.t);
  if (k === 3) return ikiCisim({ ...O, z: s.h }, { ...O, z: s.h, vx: s.v }, s.t);
  if (k === 4) return ikiCisim({ ...O, z: s.h1, vx: s.v }, { ...O, z: s.h2, vx: s.v }, s.t);
  return ikiCisim({ ...O, z: s.h, vy: s.v1 }, { ...O, z: s.h, vx: s.v2 }, s.t);
};
// ---------- momentum (aile-22, #28): itme adımlarıyla, sırayla ve sürtünmeli kaymayı benzeterek ----------
// iki cisim arasında sabit iç kuvvet: 1. cisim v1'e ulaşana dek küçük itmeler; 2. cisim eşit ve zıt itme alır
function ayril(m1, v1, m2) { const F = 1, dt = v1 * m1 / 20000; let a = 0, b = 0; for (let i = 0; i < 20000; i++) { a += F * dt / m1; b += F * dt / m2; } return b * (v1 / a); }
// sürtünmeli yüzeyde v hızla başlayan cismin durana kadar aldığı yol (g = 10)
function kay(v, mu) { const a = 10 * mu, dt = v / a / 200000; let x = 0, u = v; while (u > 0) { const un = Math.max(0, u - a * dt); x += (u + un) / 2 * dt; u = un; } return x; }
// kayma yolu d olan ilk hız (ikili arama)
function kayHiz(d, mu) { let lo = 0, hi = 100; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (kay(m, mu) < d) lo = m; else hi = m; } return (lo + hi) / 2; }
// grafiğin t anındaki eğimi (doğrusal parçalar; sayısal türev)
function egim(pts, t) { const h = 1e-4, P = (x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, pa] = pts[i - 1], [b, pb] = pts[i]; return pa + (pb - pa) * (x - a) / (b - a); } return pts[pts.length - 1][1]; }; return (P(t + h) - P(t - h)) / (2 * h); }
S["fiz11-momentum-geri-tepme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ayril(s.m / 1000, s.v, s.M);
  if (k === 2) return ayril(s.mA, s.vA, s.mB);
  if (k === 3) return ayril(s.m, s.u, s.M);
  return ayril(s.m, s.v, s.M);
};
S["fiz11-momentum-pt-egim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(egim([[0, 0], [s.t, s.p1]], s.t / 2));
  if (k === 2) return Math.abs(egim([[0, s.p0], [s.t, 0]], s.t / 2));
  if (k === 3) return Math.abs(egim([[0, s.p0], [s.t, s.p1]], s.t / 2));
  if (k === 4) return Math.abs(egim([[0, 0], [s.t1, s.p1], [s.t1 + s.t2, s.p1]], s.t1 / 2));
  return Math.abs(egim([[0, 0], [s.t, s.p1]], s.t / 2)) / 10;
};
S["fiz11-momentum-oran-kolay"] = (s) => {
  const pK = (s.kurgu === 4 ? s.mK / 1000 : s.mK) * s.vK, pL = s.mL * s.vL;
  return pK / pL;
};
S["fiz11-momentum-uc-parca-zor"] = (s) => {
  if (s.kurgu === 4) { const once = [s.M * s.V, 0], p1 = [0, s.m1 * s.v1]; return Math.hypot(once[0] - p1[0], once[1] - p1[1]) / s.m2; }
  const a = [s.m1 * s.v1, 0], b = [0, s.m2 * s.v2];
  return Math.hypot(-(a[0] + b[0]), -(a[1] + b[1])) / s.m3;
};
S["fiz11-momentum-carpisma-kayma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kay((s.m / 1000) * s.u / s.mt, s.mu);
  if (k === 2) return kay((s.m / 1000) * (s.u - s.u2) / s.M, s.mu);
  if (k === 3 || k === 4) { const V = kayHiz(s.d, s.mu); return (s.m1 + s.m2) * V / s.m1; }
  return s.w2 + kayHiz(s.d, s.mu);
};
S["fiz11-momentum-ardisik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v1 = s.mA * s.vA / (s.mA + s.mB); return ((s.mA + s.mB) * v1 - s.mC * s.vC) / (s.mA + s.mB + s.mC); }
  if (k === 2) { const v1 = s.M * s.v / (s.M + s.m1); return ((s.M + s.m1) * v1 + s.m2 * s.v2) / (s.M + s.m1 + s.m2); }
  if (k === 3) { const vb1 = -s.m1 * s.u1 / (s.M + s.m2); return Math.abs(((s.M + s.m2) * vb1 - s.m2 * s.u2) / s.M); }
  if (k === 4) { const m = s.m / 1000, ucik = s.V2 * s.M2t / m; return m * (s.u - ucik) / s.M1; }
  const vy = s.m * s.u / (s.M + s.m); return Math.abs(((s.M + s.m) * vy - s.m * (-s.w2)) / s.M);
};
// ---------- vektör (aile-22, #28): bileşenlerle toplama (açı → cos/sin), kosinüs teoremi kullanılmaz ----------
const vek = (r, aci) => [r * Math.cos(aci * Math.PI / 180), r * Math.sin(aci * Math.PI / 180)];
const topla = (...vs) => vs.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
S["fiz11-vektor-kosinus-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return Math.hypot(...topla(vek(s.F, 0), vek(s.F, 120)));
  const th = (k === 1 || k === 4) ? 60 : 120;
  return Math.hypot(...topla(vek(s.a * s.s, 0), vek(s.b * s.s, th)));
};
S["fiz11-vektor-izgara-bileske-orta"] = (s) => {
  const A = [s.ax, s.ay], B = [s.bx, s.by], C = [s.cx, s.cy];
  const R = s.kurgu === 5 ? topla(A, B, [-C[0], -C[1]]) : topla(A, B, C);
  return s.s * Math.hypot(...R);
};
S["fiz11-vektor-hiz-degisim-orta"] = (s) => {
  const k = s.kurgu; let v1, v2;
  if (k === 1) { v1 = vek(s.v1, 0); v2 = vek(s.v2, 90); }
  else if (k === 2) { v1 = vek(s.v1, 0); v2 = vek(s.v2, 180); }
  else if (k === 3) { v1 = vek(s.v, 0); v2 = vek(s.v, 90); }
  else if (k === 4) { v1 = vek(s.v, 0); v2 = vek(s.v, 60); }
  else { const sn = SN[s.al], cs = SN[90 - s.al]; v1 = [s.v * cs, -s.v * sn]; v2 = [s.v * cs, s.v * sn]; } // ders kitabı değerleri: sin37 = 0,6, sin53 = 0,8
  return Math.hypot(v2[0] - v1[0], v2[1] - v1[1]);
};
module.exports = S;
