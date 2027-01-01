// Matematik · questions/matematik-11-trig-karsilastirma.js için bağımsız çözümler: açı ve zaman tarayarak, sayarak.
"use strict";
const S = {};
const E = 1e-9;
const sn = (d) => Math.sin((d * Math.PI) / 180), cs = (d) => Math.cos((d * Math.PI) / 180), tg = (d) => sn(d) / cs(d);
// [a, b) aralığında en büyük ve en küçük değer
const uclar = (g, a = 0, b = 360, h = 0.5) => { let mx = -Infinity, mn = Infinity; for (let i = 0; a + i * h <= b; i++) { const v = g(a + i * h); mx = Math.max(mx, v); mn = Math.min(mn, v); } return [mx, mn]; };
const yarim = (g) => { const [x, n] = uclar(g); return (x - n) / 2; };
// koşulun sağlandığı toplam uzunluk (orta nokta toplamı)
const uzunluk = (kos, a, b, h = 0.01) => { let n = 0; const M = Math.round((b - a) / h); for (let i = 0; i < M; i++) if (kos(a + (i + 0.5) * h)) n++; return Math.round(n * h * 1000) / 1000; };
// periyot: g(x + T) = g(x) sağlayan en küçük tam derece
const periyot = (g) => { for (let T = 1; T <= 360; T++) if ([7, 31, 83, 149].every((x) => Math.abs(g(x + T) - g(x)) < 1e-7)) return T; return NaN; };
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const ince = (x) => Math.round(x * 1e12) / 1e12;

S["mat-11-trig-karsilastirma-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(yarim((x) => s.c + s.a * sn(x)) - yarim((x) => s.c + s.b * sn(x)));
  if (s.kurgu === 2) return periyot((x) => s.G * sn(s.q * x)) / periyot((x) => s.H * sn(s.p * x));
  if (s.kurgu === 3) { const L = [(s.m * Math.PI) / 9, (5 * s.b * Math.PI) / 180, (s.n * Math.PI) / 5].map((r) => yuv((r * 180) / Math.PI)); L.sort((a, b) => a - b); return yuv(L[2] - L[0]); }
  if (s.kurgu === 4) { const t = [1, 3, 7, 9][s.j - 1]; return yuv(s.c + s.a * sn(30 * t) - (s.d + s.b * cs(60 * t))); }
  const ref = sn(5 * s.a);
  return [sn(180 - 5 * s.b), cs(5 * s.c), sn(180 + 5 * s.g), cs(360 - 5 * s.d), sn(5 * s.e)].filter((v) => v > ref + E).length;
};
S["mat-11-trig-karsilastirma-orta"] = (s) => {
  if (s.kurgu === 1) { const [x, n] = uclar((t) => s.c + s.a * sn(t)); return yuv((x + s.p - (n - s.q)) / 2); }
  if (s.kurgu === 2) { const g = (t) => s.a * sn(t) + s.c; for (let d = s.c - s.a; d <= s.c + s.a; d += 0.5) if (Math.abs(uzunluk((t) => g(t) > d, 0, 360) - 120 * s.j) < 0.05) return d; return NaN; }
  if (s.kurgu === 3) { const D = s.c - s.d + s.a + s.b; for (let b = 1; b <= 20; b++) if (Math.abs(uclar((t) => Math.abs(s.c + s.a * sn(30 * t) - (s.d - b * sn(30 * t))), 0, 12, 0.01)[0] - D) < 1e-6) return b; return NaN; }
  if (s.kurgu === 4) { const p = 5 * s.k; for (let h = 1; h < 180; h++) { let x = 1; while (x < 360 && Math.abs(sn(x) - sn(x + h)) > 1e-9) x++; if (x === p) return h; } return NaN; }
  const N = s.p * (s.p + s.e) * s.t, say = (T) => Math.floor(N / T + E);
  for (let T = s.p + 1; T <= 200; T++) if (say(s.p) - N / T === s.e * s.t) return T;
  return NaN;
};
S["mat-11-trig-karsilastirma-zor"] = (s) => {
  if (s.kurgu === 1) { for (let t = 1; t <= 2000; t++) if (sn((360 * t) / s.p) > 1 - 1e-9 && cs((360 * t) / s.q) > 1 - 1e-9) return t; return NaN; }
  if (s.kurgu === 2) return Math.round(uzunluk((x) => s.a * sn(s.b * x) + s.c > s.c + s.a / 2, 0, s.W));
  if (s.kurgu === 3) { const f = (t) => sn(s.u * t) - sn(s.w * t); let o = f(0.001); for (let i = 2; i < 400000; i++) { const t = i * 0.001, y = f(t); if (Math.abs(y) < 1e-9) return yuv(t); if (y * o < 0) return Math.round(t * 10) / 10; o = y; } return NaN; }
  if (s.kurgu === 4) { let n = 0; for (let x = s.a + 1; x < s.b; x++) if (x % 90 !== 0 && cs(x) < sn(x) - E && sn(x) < tg(x) - E) n++; return n; }
  const x = [210, 270, 330][s.j - 1];
  return yuv(s.a * sn(x) + s.c - (s.b * cs(2 * x) + s.d));
};
S["yazili-mat-11-trig-karsilastirma"] = { parts: (() => {
  const K1 = (s, t) => s.c + s.a * sn((360 * t) / s.P), L1 = (s, t) => s.c + s.a * cs((360 * t) / s.P);
  const A = (s, t) => s.r + 2 - s.r * cs((360 * t) / s.p), B = (s, t) => 2 * s.h + 1 - 2 * s.h * cs((360 * t) / (3 * s.p));
  const g = (s, x) => s.a * sn(s.b * x) + s.c, d = (s) => s.c + s.a / 2;
  const ac = (x, y) => { const t = (Math.atan2(y, x) * 180) / Math.PI; return (t + 360) % 360; };
  const T = (s) => [ac(s.a / s.c, s.b / s.c), ac(-s.d / s.g, s.e / s.g), ac(-s.m / s.r, -s.n / s.r)];
  const al = (s) => yuv((((s.m * Math.PI) / 18) * 180) / Math.PI);
  return {
    0: (s) => ince([() => { let t = 0.5; while (Math.abs(K1(s, t) - L1(s, t)) > 1e-9) t += 0.5; return t; }, () => A(s, s.p / 2), () => { let x = 1; while (Math.abs(g(s, x) - d(s)) > 1e-9) x++; return x; }, () => Math.max(...T(s).map(sn)), () => al(s)][s.kurgu - 1]()),
    1: (s) => ince([() => uzunluk((t) => K1(s, t) > L1(s, t), 0, s.P), () => B(s, s.p / 2), () => uzunluk((x) => g(s, x) > d(s), 0, 360) / s.b, () => Math.min(...T(s).map(cs)), () => { const ust = Math.max(sn(al(s)), sn(5 * s.b)); for (let x = 1; x < 90; x++) if (Math.abs(sn(x) - ust) < 1e-9) return x; return NaN; }][s.kurgu - 1]()),
    2: (s) => ince([() => K1(s, s.P / 4) - L1(s, s.P / 4), () => { let t = 0.5; while (!(A(s, t) > 2 * s.r + 2 - 1e-9 && B(s, t) > 4 * s.h + 1 - 1e-9)) t += 0.5; return t; }, () => { let n = 0; for (let x = 0; x < 360; x++) if (Math.abs(g(s, x) - d(s)) < 1e-9) n++; return n; }, () => Math.max(...T(s).map(tg)), () => Math.abs(al(s) - 5 * s.b) / 180][s.kurgu - 1]()),
  };
})() };
module.exports = S;
