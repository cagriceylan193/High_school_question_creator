// Matematik · questions/matematik-11-trig-gunluk.js için bağımsız çözümler: zaman ekseni taranır, anlar ikiye bölmeyle bulunur,
// süre, yol ve tepe sayıları adım adım sayılır.
"use strict";
const S = {};
const sn = (d) => Math.sin((d * Math.PI) / 180), cs = (d) => Math.cos((d * Math.PI) / 180), tn = (d) => sn(d) / cs(d);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// g'nin (a, b] aralığındaki işaret değiştirme anları
const gecis = (g, a, b, n = 20000) => { const l = [], h = (b - a) / n; for (let i = 0; i < n; i++) { let u = a + i * h + h * 1e-3, v = u + h; const s = g(u) > 0; if (g(v) > 0 === s) continue; for (let j = 0; j < 50; j++) { const m = (u + v) / 2; if (g(m) > 0 === s) u = m; else v = m; } l.push((u + v) / 2); } return l; };
// g'nin yerel en büyükleri (ince tarama)
const tepeler = (g, a, b, n = 36000) => { const l = [], h = (b - a) / n; for (let i = 1; i <= n; i++) { const t = a + i * h; if (g(t) > g(t - h) && g(t) >= g(t + h)) l.push(t); } return l; };
const uclar = (g, a, b) => { let M = -1e18, m = 1e18; for (let i = 0; i <= 7200; i++) { const v = g(a + ((b - a) * i) / 7200); M = Math.max(M, v); m = Math.min(m, v); } return [yuv(M), yuv(m)]; };

S["mat-11-trig-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(s.c + s.r * sn(s.z + 180), 5);
  if (s.kurgu === 2) { const B = (t) => s.m - s.g * cs(30 * t); return yuv(B(s.t2) - B(s.t1), 5); }
  // tepeler arası süre ölçülen değere eşit olacak periyot aranır
  if (s.kurgu === 3) { for (let T = 0.5; T <= 40; T += 0.5) { const p = tepeler((t) => sn((360 * t) / T), 0, s.n * T, 7200 * s.n); if (Math.abs(p[s.n - 1] - p[0] - s.D) < 0.05) return yuv(1000 / T, 3); } return NaN; }
  if (s.kurgu === 4) { const x = (t) => s.a * sn(s.w * t); return tepeler((t) => Math.abs(x(t)), 0, 60, 120000).length; }
  return yuv(tepeler((t) => s.c - s.a * cs((360 * t) / s.T), 0, (s.n + 0.2) * s.T, 7200 * (s.n + 1))[s.n - 1], 2);
};
S["mat-11-trig-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(gecis((t) => s.A * cs((360 * t) / s.T) + s.A / 2, 0, 2 * s.T)[1], 3);
  if (s.kurgu === 2) { for (let k = 1; k <= 40; k++) { const g = gecis((q) => sn(k * q) - 0.5, 0, 360 / k); if (Math.abs(g[1] - g[0] - s.D) < 1e-3) return tepeler((q) => sn(k * q), 0, 360).length; } return NaN; }
  if (s.kurgu === 3) { let p, r; for (let i = 0; i <= 2000; i++) for (const j of [i]) { const R = j / 100; const [M, m] = uclar((t) => 12 + R * cs(30 * t), 0, 12); if (Math.abs(M - (12 + s.q)) < 1e-6 && Math.abs(m - (12 - s.q)) < 1e-6) { p = 12; r = R; } } return yuv(p + r * cs(30 * s.t), 4); }
  // kran açısı zaman adımlarıyla biriktirilir
  if (s.kurgu === 4) { let aci = 0; const N = 10000; for (let i = 0; i < N; i++) aci += ((s.n * 360) / 60) * (s.t / N); return yuv(s.c - s.r * cs(aci), 5); }
  { const g = gecis((a) => Math.abs(tn(a)) - 1, -60, 60); return yuv((360 / (g[1] - g[0])) * s.tau, 4); }
};
S["mat-11-trig-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) { for (let i = 1; i <= 100000; i++) { const t = i / 100; if (cs((360 * t) / s.T1) > 1 - 1e-9 && -cs((360 * t) / s.T2) > 1 - 1e-9) return t; } return NaN; }
  if (s.kurgu === 2) { const tur = s.D / s.C / s.k; return yuv(s.c - s.r * cs(360 * tur), 4); }
  if (s.kurgu === 3) { const G = (d) => 12 + s.A * sn(d - s.s); let n = 0; for (let d = 1; d <= 360; d++) if (G(d) > G(s.d1) + 1e-9) n++; return n; }
  // dakikadaki her nefesin en az ve en çok hacmi arasındaki artış toplanır
  if (s.kurgu === 4) { const al = (g) => { let t = 0, o = g(0); for (let i = 1; i <= 240000; i++) { const y = g(i / 4000); if (y > o) t += y - o; o = y; } return t; }; return yuv(al((t) => 3 + s.b * sn(s.q * t)) - al((t) => 2.8 + s.a * sn(s.p * t)), 3); }
  { const h = (t) => 30 + s.a * cs((360 * t) / s.T); let yol = 0, o = h(0); const N = 200000; for (let i = 1; i <= N; i++) { const y = h((s.t * i) / N); yol += Math.abs(y - o); o = y; } return yuv(yol, 3); }
};
const yp = (s) => {
  if (s.kurgu === 1) { const y = (t) => s.c + s.a * sn((360 * s.m * t) / s.P), [M, m] = uclar(y, 0, s.P); const dip = tepeler((t) => -y(t), 0, s.P); return [yuv(M - m, 4), dip.length, yuv(dip[0], 2)]; }
  if (s.kurgu === 2) { const bat = (t) => 1080 + s.g * sn(30 * t), dog = (t) => 360 - s.r * sn(30 * t), [M, m] = uclar(bat, 0, 12); return [yuv(Math.abs(bat(s.n) - 1080), 4), yuv(M - m, 4), yuv(bat(s.n) - dog(s.n), 4)]; }
  if (s.kurgu === 3) { const T = (t) => s.c + s.a * cs((360 * t) / s.P), esik = s.c - s.a / 2; let calis = 0; const N = s.H * 60 * 1000; for (let i = 0; i < N; i++) if (T((i + 0.5) / 1000) < esik) calis++; return [tepeler(T, 0, 1440, 1440 * 20).length, yuv(gecis((t) => esik - T(t), 0, s.P)[0], 3), yuv(calis / 1000, 1)]; }
  if (s.kurgu === 4) { const h = (t) => s.c + s.a * sn((360 * t) / s.P), B = (t) => 2 * s.c - h(t), [M] = uclar(h, 0, s.P); return [yuv(h(s.P / 12), 4), yuv(2 * s.c - M, 4), yuv(gecis((t) => B(t) - h(t) - s.a, 0, s.P)[0], 2)]; }
  const q = (t) => s.A * sn((360 * t) / s.T); const gec = 1 + gecis(q, 0.001, 60 - 0.001, 60000).length, salinim = (sure) => sure / s.T; return [gec, yuv(2 * salinim(3600), 3), yuv((s.H * 3600 - 2 * salinim(s.H * 3600)) / 60, 3)];
};
S["yazili-mat-11-trig-gunluk"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
