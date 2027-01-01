// Matematik · questions/matematik-11-trig-karar.js için bağımsız çözümler: model zaman ya da açı boyunca taranır,
// adaylar tek tek denenir; kapalı formül kullanılmaz.
"use strict";
const S = {};
const R = Math.PI / 180;
const sn = (a) => Math.sin(a * R), cs = (a) => Math.cos(a * R);
const E = 1e-9;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [a, b] aralığında kosulun sağlandığı toplam süre (orta nokta sayımı, adim = 1/240)
const sure = (kosul, a, b) => { let n = 0; for (let i = 0; i < (b - a) * 240; i++) if (kosul(a + (i + 0.5) / 240)) n++; return n / 240; };

S["mat-11-trig-karar-kolay"] = (s) => {
  if (s.kurgu === 1) { const derin = (t) => s.c + 2 * s.h * sn(30 * (t - s.s)); let en = null; for (let g = s.s; g <= s.s + 12; g++) { let ok = true; for (let t = g; t <= g + s.L + E; t += 1 / 60) if (derin(t) < s.c + s.h - E) { ok = false; break; } if (ok) en = g; } return en; }
  if (s.kurgu === 2) { let en = Infinity, yer = 0; for (let t = 0; t < 24; t++) { const u = s.c + s.a * sn(15 * (t - s.s)); if (u < en - E) { en = u; yer = t; } } return yer; }
  if (s.kurgu === 3) { let en = 0; for (let a = 1; a <= 400; a++) { let ok = true; for (let t = 0; t <= 1 + E; t += 0.01) if (s.c + a * sn(30 * t) > s.c + s.d + E) { ok = false; break; } if (ok) en = a; } return en; }
  if (s.kurgu === 4) { for (let d = 0; d < s.P; d++) { let ok = true; for (let t = 0; t <= s.P; t += 0.7) if (Math.abs(sn((360 * (t - s.s)) / s.P) - cs((360 * (t - d)) / s.P)) > 1e-7) { ok = false; break; } if (ok) return d; } return NaN; }
  { const P = (th) => s.B + s.G * cs(th - s.al); let en = 0; for (let th = 0; th <= 90; th++) en = Math.max(en, P(th)); return yuv(en - P(0)); }
};
S["mat-11-trig-karar-orta"] = (s) => {
  if (s.kurgu === 1) { const K = sure((t) => s.c1 - s.r * cs((360 * t) / s.p) >= s.H - E, 0, s.p), L = sure((t) => s.c2 - s.R2 * cs((360 * t) / s.q) >= s.H - E, 0, s.q); return yuv(Math.max(K, L), 3); }
  if (s.kurgu === 2) return yuv(sure((t) => Math.abs(Math.asin(Math.max(-1, Math.min(1, (s.m + 2 * s.k - (s.m + 2 * s.k * sn(30 * t))) / s.L)))) / R <= 30 + 1e-7 && (2 * s.k - 2 * s.k * sn(30 * t)) <= s.L, 0, 24 * s.D), 3);
  if (s.kurgu === 3) { const say = (d) => { let n = 0; for (let t = 1; t < 24 * s.N; t += d) if (s.c + 2 * s.h * sn(30 * t) >= s.c + s.h - E) n++; return n; }; return say(s.d1) - say(s.d2); }
  if (s.kurgu === 4) { let n = 0; for (let g = 0; g < s.Y; g++) { const G = 12 + s.a * sn((360 * g) / s.Y), sinir = 12 - s.a / 2; if (s.s === 1 ? G <= sinir + E : G < sinir - E) n++; } return n; }
  { const M = [(t) => s.c + 2 * s.h * sn(30 * t), (t) => s.c + 2 * s.h * cs(30 * t), (t) => s.c - 2 * s.h * cs(30 * t), (t) => s.c - 2 * s.h * sn(30 * t)]; const u = M.filter((f) => Math.abs(f(0) - s.y0) < E && Math.abs(f(3) - s.y3) < E); return u.length === 1 ? yuv(u[0](s.T)) : NaN; }
};
S["mat-11-trig-karar-zor"] = (s) => {
  if (s.kurgu === 1) { const d = (t) => s.c + 2 * s.h * sn(30 * t); let g = s.A; while (d(g) < s.c - s.h - E) g++; let t = g + s.L; while (d(t) < s.c + s.h - E) t++; return t - g; }
  if (s.kurgu === 2) { let en = 0; for (let a = 1; a <= 200; a++) { let ok = true; for (let t = 0; t <= 7 + E; t += 0.05) { const h = s.c + a * sn(30 * t); if (h > s.U + 1e-7 || h < s.F - 1e-7) { ok = false; break; } } if (ok) en = a; } return en; }
  if (s.kurgu === 3) { for (let t = 1; t <= 5000; t++) if (sn((360 * t) / s.p) > 1 - E && cs((360 * (t - s.s)) / s.q) > 1 - E) return t; return NaN; }
  if (s.kurgu === 4) { const v = (t) => s.c + 2 * s.k * sn(15 * (t - s.s)); let en = null; for (let g = 6; g + s.L <= s.b; g++) { let ok = true; for (let t = g; t <= g + s.L + E; t += 1 / 60) if (v(t) > s.c - s.k + 1e-7) { ok = false; break; } if (ok) en = g; } return en; }
  { let en = 0; for (const f of [30, 90, 150]) { let W = 0; [[30, s.n1], [90, s.n2], [150, s.n3]].forEach(([al, n]) => { W += n * Math.max(0, s.G * cs(al - f)); }); en = Math.max(en, W); } return yuv(en); }
};
S["yazili-mat-11-trig-karar"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(sure((t) => s.c + s.a * sn(30 * t) >= s.H - E, 0, 24), 3);
    if (s.kurgu === 2) { let en = -1e9, yer = 0; for (let t = 0; t < 24; t++) { const u = sn(15 * (t - s.s)); if (u > en + E) { en = u; yer = t; } } return yer; }
    if (s.kurgu === 3) { let en = 0; for (let t = 0; t <= s.P; t += s.P / 360) en = Math.max(en, 30 + 30 * sn((360 * t) / s.P)); return yuv(en, 4); }
    if (s.kurgu === 4) { let en = 1e9, ay = 0; for (let t = 1; t <= 12; t++) { const u = 12 + s.a * sn(30 * t); if (u < en - E) { en = u; ay = t; } } return ay; }
    { let az = 1e9; for (let t = 0; t <= 12; t += 0.25) az = Math.min(az, s.K - (s.c + 2 * s.h * sn(30 * t))); return yuv(az); }
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(sure((t) => s.e + s.b * cs(30 * t) >= s.H - E, 0, 24), 3);
    if (s.kurgu === 2) return yuv(sure((t) => s.c + 2 * s.h * sn(15 * (t - s.s)) >= s.c + s.h - E, 0, 24), 3);
    if (s.kurgu === 3) return yuv(sure((t) => 30 + 30 * sn((360 * t) / s.P) >= 45 - E, 0, s.P), 3);
    if (s.kurgu === 4) return yuv((12 + s.a * sn(30 * 9)) * s.e);
    return yuv(sure((t) => s.c + 2 * s.h * sn(30 * t) + s.D <= s.K + E, 0, 12), 3);
  },
  2: (s) => {
    if (s.kurgu === 1) { const a = sure((t) => s.c + s.a * sn(30 * t) >= s.H - E, 0, 24), b = sure((t) => s.e + s.b * cs(30 * t) >= s.H - E, 0, 24); return yuv(s.N * Math.abs(a - b), 2); }
    if (s.kurgu === 2) { let tl = 0; for (let i = 0; i < 24 * 60; i++) { const t = (i + 0.5) / 60; if (s.c + 2 * s.h * sn(15 * (t - s.s)) >= s.c + s.h) tl += (s.P / 60) * (t < 17 ? s.p1 : s.p1 + s.d); } return yuv(tl, 4); }
    if (s.kurgu === 3) { const T = sure((t) => 30 + 30 * sn((360 * t) / s.P) >= 45 - E, 0, s.P); let n = 0; while ((n + 1) * s.b <= T + E) n++; return n; }
    if (s.kurgu === 4) { let n = 0; const ihtiyac = (n) => [...Array(12)].every((_, i) => n * s.e * (12 + s.a * sn(30 * (i + 1))) >= s.N - 1e-6); while (!ihtiyac(n)) n++; return n; }
    { let x = 0; const gecer = (x) => { for (let t = 0; t <= 24; t += 0.25) if (s.c + 2 * s.h * sn(30 * t) + s.D - x > s.K + E) return false; return true; }; while (!gecer(x)) x++; return x; }
  },
} };
module.exports = S;
