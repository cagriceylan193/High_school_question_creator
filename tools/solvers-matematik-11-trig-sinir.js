// Matematik · questions/matematik-11-trig-sinir.js için bağımsız çözümler: kapalı formül yerine ince taramayla değer, süre ve yay ölçümü.
"use strict";
const S = {};
const RD = Math.PI / 180;
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const say = (a, b, kos) => { let c = 0; for (let i = a; i <= b; i++) if (kos(i)) c++; return c; };
// [a, b] aralığında g'nin en küçük ve en büyük değeri (dereceyle ince ızgara; 0,01° adım özel açıları içerir)
const uclar = (g, a = 0, b = 360) => { let lo = Infinity, hi = -Infinity; const n = Math.round((b - a) * 100); for (let i = 0; i <= n; i++) { const y = g(a + i / 100); lo = Math.min(lo, y); hi = Math.max(hi, y); } return [lo, hi]; };
// [0, L] aralığında koşulu sağlayan toplam uzunluk: adımların orta noktaları sayılır
const olc = (L, kos, n = 360000) => { let c = 0; for (let i = 0; i < n; i++) if (kos(((i + 0.5) * L) / n)) c++; return (c * L) / n; };
const tamlar = (lo, hi) => Math.floor(hi + 1e-7) - Math.ceil(lo - 1e-7) + 1;

S["mat-11-trig-sinir-kolay"] = (s) => {
  if (s.kurgu === 1) return say(-200, 200, (m) => { const [lo, hi] = [m - s.a, m + s.a]; return lo >= s.L && hi <= s.R; });
  if (s.kurgu === 2) return yuv(olc(360, (t) => s.r * Math.abs(Math.sin(t * RD)) <= s.r * Math.sin(s.th * RD) + 1e-9) * (2 * 3 * s.r) / 360);
  if (s.kurgu === 3) { let d = (s.s * Math.PI) / s.r / RD; while (d >= 360 - 1e-7) d -= 360; return yuv(d); }
  if (s.kurgu === 4) { let en = 0; for (let a = 1; a < 400; a++) { const [lo, hi] = uclar((x) => s.d + a * Math.sin(x * RD), 80, 280); if (lo > 1e-9 && hi < s.H - 1e-9) en = a; } return en; }
  const [lo, hi] = uclar((x) => Math.sqrt(s.A + s.B * Math.cos(x * RD))); return yuv(hi - lo);
};
S["mat-11-trig-sinir-orta"] = (s) => {
  if (s.kurgu === 1) { for (let a = 1; a <= 200; a++) { const sure = olc(s.T, (t) => s.d + a * Math.sin((360 * t) / s.T * RD) >= s.H - 1e-9, 3600); if (Math.abs(sure - (s.T * s.w) / 3) < s.T / 2000) return a; } return NaN; }
  if (s.kurgu === 2) { const [p, q] = uclar((x) => Math.sin(x * RD), 90, 210); const a = (s.R - s.L) / (q - p); return yuv(s.L - a * p); }
  if (s.kurgu === 3) { const aci = s.n * 360 + (s.k * 180) / s.m; return yuv((s.r * aci * RD) / Math.PI); }
  if (s.kurgu === 4) { let m = s.a + 1e-6, M = 10000; for (let i = 0; i < 100; i++) { const o = (m + M) / 2, [lo, hi] = [o - s.a, o + s.a]; if (hi / lo > s.k) m = o; else M = o; } return yuv(m); }
  // X derece derece büyütülür: iki uç değer de görülünce durulur
  let lo = false, hi = false; for (let i = s.al * 100; i < 400000; i++) { const y = Math.sin((s.b * i) / 100 * RD); if (y > 1 - 1e-12) hi = true; if (y < -1 + 1e-12) lo = true; if (lo && hi) return i / 100; } return NaN;
};
S["mat-11-trig-sinir-zor"] = (s) => {
  if (s.kurgu === 1) { const u = (k) => (k === 0 ? 0 : s.d * Math.tan(k * RD)); const sure = olc(360, (t) => { const c = Math.cos(t * RD); if (c <= 0) return false; const x = Math.abs(s.d * Math.tan(t * RD)); return x >= u(s.lo) && x <= u(s.hi); }); return yuv((sure * s.T) / 360); }
  if (s.kurgu === 2) { const K = { "-2": -Math.sqrt(3) / 2, "-1": -0.5, 0: 0, 1: 0.5, 2: Math.sqrt(3) / 2, 3: 1 }, alt = s.d + s.a * K[s.s1], ust = s.d + s.a * K[s.s2]; return yuv(olc(s.n * s.T, (t) => { const h = s.d + s.a * Math.sin(((360 * t) / s.T) * RD); return h >= alt && h <= ust; }, 720000 )); }
  if (s.kurgu === 3) { const [lo, hi] = uclar((x) => s.c + s.k * Math.cos(s.th * Math.sin(x * RD) * RD)); return tamlar(lo, hi); }
  if (s.kurgu === 4) { const g = (x) => s.p * Math.sin(x * RD) + s.q * Math.abs(Math.sin(x * RD)) + s.r; const [lo, hi] = uclar(g); return tamlar(lo, hi); } // sürekli fonksiyon: ara değerlerin hepsi alınır
  const yay = (t) => { const p = ((t * 180) / s.a) % 360, r = (((-t * 180) / s.b) % 360 + 360) % 360, f = Math.abs(p - r); return Math.min(f, 360 - f); };
  return yuv(olc(s.L, (t) => yay(t) <= s.g, 720000));
};
const Y = [
  (s) => { const th = (t) => 90 + s.A * Math.sin((360 * t) / s.T * RD), [lo, hi] = uclar(th, 0, s.T); return [() => yuv(hi - lo), () => yuv((2 * 3 * s.r * (hi - lo)) / 360), () => yuv(olc(s.T, (t) => Math.abs(th(t) - 90) <= s.A / 2 + 1e-9, 3600 * 10))]; },
  (s) => { const w = (180 * s.k) / s.m; return [() => { let d = w * s.t; while (d >= 360) d -= 360; return yuv(d); }, () => yuv((s.r * w * s.t * RD) / Math.PI), () => yuv(olc(360 / w, (t) => s.r * Math.sin(w * t * RD) >= s.r / 2, 360000))]; },
  (s) => { const g = (x) => s.a * Math.sin(x * RD) + s.b, [, hi] = uclar(g); return [() => yuv(hi), () => say(1, 100, (c) => hi + c <= s.N), () => say(1, 100, (k) => { const [l, h] = uclar((x) => k * s.a * Math.sin(x * RD) + s.b); return l >= -1e-9 && h <= s.N + 1e-9; })]; },
  (s) => { const P = (t) => s.P * Math.sin((180 / s.D) * (t - s.s) * RD), n = s.D * 20000; const saat = (kos) => { let c = 0; for (let i = 0; i < n; i++) if (kos(P(s.s + ((i + 0.5) * s.D) / n))) c++; return Math.round((c * s.D * 1000) / n) / 1000; };
    return [() => { let en = -1, t0 = 0; for (let i = 0; i <= s.D * 100; i++) { const t = s.s + i / 100; if (P(t) > en) { en = P(t); t0 = t; } } return yuv(t0); }, () => saat((p) => p >= s.P / 2), () => saat((p) => p >= s.P / 2 && p <= (s.P * Math.sqrt(3)) / 2)]; },
  (s) => { const yol = 2 * Math.PI * s.r1 * s.N, th = yol / s.r2; return [() => yuv(yol / Math.PI), () => yuv(th / Math.PI), () => { let d = th / RD; while (d >= 360 - 1e-7) d -= 360; return yuv(d); }]; },
];
S["yazili-mat-11-trig-sinir"] = { parts: Object.fromEntries([0, 1, 2].map((m) => [m, (s) => Y[s.kurgu - 1 || 0](s)[m]()])) };
module.exports = S;
