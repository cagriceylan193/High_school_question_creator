// Matematik · questions/matematik-11-trig-duzenek.js için bağımsız çözümler: düzenek noktaların koordinatlarıyla kurulur, açı ve zaman sayısal olarak taranır.
"use strict";
const S = {};
const D = Math.PI / 180;
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const nokta = (r, a, x = 0, y = 0) => [x + r * Math.cos(a), y + r * Math.sin(a)];
// artan f için f(t) = 0 kökü (ikiye bölme)
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
// ilk işaret değişimi: t > t0 için küçük adımlarla tara, sonra ikiye böl
const ilkKok = (f, t0, dt) => { let a = t0; while (Math.sign(f(a + dt)) === Math.sign(f(a))) a += dt; return kok(f, a, a + dt); };
// bir eğrinin uzunluğu: kısa kirişlerin toplamı
const yol = (p, a, b, n = 20000) => { let t = 0, o = p(a); for (let i = 1; i <= n; i++) { const q = p(a + ((b - a) * i) / n); t += Math.hypot(q[0] - o[0], q[1] - o[1]); o = q; } return t; };

S["mat-11-trig-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { const th = [30, 150, 210, 330][s.j - 1] * D, C = nokta(2 * s.q, th); let h = -1e9; for (let i = 0; i <= 3600; i++) h = Math.max(h, nokta(s.R, (i / 3600) * 2 * Math.PI, ...C)[1]); return yuv(h); }
  if (s.kurgu === 2) { const R = s.r * s.m, th = kok((a) => yol((b) => nokta(R, b), 0, a, 400) - 30 * s.n * s.m, 0, 40); return Math.round(yol((b) => nokta(s.r, b), 0, th)); }
  if (s.kurgu === 3) { const t = s.T / 3; return yuv(nokta(6 * s.k, (Math.PI * t) / (2 * s.T), 0, s.h)[1]); }
  if (s.kurgu === 4) { let aci = 0, devir = 0; while (aci < 2 * Math.PI - 1e-9) { aci += (2 * Math.PI) / s.n; devir++; } return yuv(devir * (60 / s.m)); }
  const son = -([1, 5, 7, 11][s.j - 1] * Math.PI) / 6;
  return yuv(nokta(s.L, son, 0, s.H)[1]);
};
S["mat-11-trig-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { // iki demet: bir demetin K'den karşı demete kadar geçen süre k
    const w = kok((w) => { const t = s.k; return w * t - Math.PI; }, 0, 10); return yuv((3 / Math.PI) * w * s.R); }
  if (s.kurgu === 2) { const A = [5 * s.m * 0.8, 5 * s.m * 0.6], Y = 3 * s.m + [3, 4][s.j - 1] * s.n; const th = kok((a) => nokta(5 * s.n, a, ...A)[1] - Y, Math.PI / 2, Math.PI); return yuv(nokta(5 * s.n, th, ...A)[0]); }
  if (s.kurgu === 3) { const hedef = (s.j < 3 ? 1 : -1) * s.r / 2, sira = s.j === 1 || s.j === 3 ? 1 : 2; let t = 0, say = 0; const f = (a) => nokta(s.r, a)[1] - hedef; while (say < sira) { t = ilkKok(f, t + 1e-6, 0.01); say++; } return yuv((t * s.r * 3) / Math.PI); }
  if (s.kurgu === 4) { const m = (s.j === 1 ? 1 : -1) * s.r / 2; const N = 36000; let alt = 0; for (let i = 0; i < N; i++) if (nokta(s.r, ((i + 0.5) / N) * 2 * Math.PI, 0, m)[1] < 0) alt++; const T = (s.t * N) / alt; return Math.round(((2 * 3 * s.r) / T) * 100) / 100; }
  const T = s.S / s.z; return Math.round(((2 * Math.PI) / T / Math.PI) * 100) / 100;
};
S["mat-11-trig-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { // krank r ve biyel l bilinmiyor: iki konum denklemi ikiye bölme ile
    const x1 = s.g * (s.m + s.a), x2 = s.g * (s.m - s.a), sn = s.o / s.r, cs = Math.sqrt(1 - sn * sn);
    const lv = (r) => { const A = nokta(r, Math.asin(sn)); return Math.hypot(x1 - A[0], A[1]); };
    const r = kok((r) => { const B = nokta(r, Math.PI - Math.asin(sn)); return Math.hypot(x2 - B[0], B[1]) - lv(r); }, 1e-3, (x1 - x2) / (2 * cs) * 2);
    return yuv(lv(r)); }
  if (s.kurgu === 2) { // pim döner, kol açısı atan2 ile taranır
    const r = 1, d = s.j === 1 ? 2 : Math.SQRT2, N = 36000; let aci = [];
    for (let i = 0; i < N; i++) { const [x, y] = nokta(r, (i / N) * 2 * Math.PI); aci.push(Math.atan2(x, y + d)); }
    const max = Math.max(...aci), min = Math.min(...aci), iMax = aci.indexOf(max), iMin = aci.indexOf(min); const yay1 = (((iMax - iMin) % N) + N) % N, kisa = Math.min(yay1, N - yay1);
    const uc = yol((a) => nokta(s.L, Math.PI / 2 - a), min, max); return Math.round(((uc * 3) / Math.PI / ((kisa / N) * s.T)) * 10) / 10; }
  if (s.kurgu === 3) { const AB = s.c * (s.m + s.n), OA = s.q * (s.m + s.n), OB = Math.sqrt(AB * AB - OA * OA), w = s.c * s.m / AB; return yuv(w * OB); }
  if (s.kurgu === 4) { const c = s.c, a = Math.acos(c), N = 4000; let alan = 0, o = null; for (let i = 0; i <= N; i++) { const [x, y] = nokta(s.R, a + ((Math.PI - 2 * a) * i) / N); if (o) alan += Math.abs(x - o) * ((y + s.h) - y); o = x; } return Math.round(alan); }
  const k = [1, 2, 4, 5, 2, 4][s.j - 1], th = [90, 90, 90, 90, 30, 30][s.j - 1] * D, R = k * s.r;
  // kaymadan yuvarlanma: yay boyları eşit olacak biçimde gezegenin kendi dönüşü küçük adımlarla biriktirilir
  let don = 0; const n = 2000; for (let i = 0; i < n; i++) { const dth = th / n; don += (R * dth) / s.r + dth; }
  const C = nokta(R + s.r, th); return Math.round(nokta(s.r, Math.PI + don, ...C)[1] * 10) / 10;
};
S["yazili-mat-11-trig-duzenek"] = { parts: (() => {
  const teta = (s, t) => (Math.PI / 6) * Math.sin((Math.PI * t) / s.k), w = (s, t) => (Math.PI / 3) * Math.cos((Math.PI * t) / s.P);
  const kiris = (s) => { let mn = 0, mx = 0; for (let t = 0; t <= 2 * s.k; t += s.k / 1000) { mn = Math.min(mn, teta(s, t)); mx = Math.max(mx, teta(s, t)); } return { mn, mx }; };
  const uzun = (s) => 2 * s.d + 2 * 3 * s.r, v = (s) => (s.n / 60) * 2 * 3 * s.r;
  const pim = (s, t) => { const a = -Math.PI / 2 + (2 * Math.PI * t) / s.S; return nokta(s.r, a)[1] + s.r; };
  return {
    0: (s) => { const q = (s.kurgu); return yuv([() => ilkKok((t) => teta(s, t), 0.01, s.k / 100) * 2, () => uzun(s), () => { const a = (s.m * s.r / 2) / s.r; return (a / 6) * s.S; }, () => nokta(s.a, Math.PI / 6, 0, s.H)[1], () => ilkKok((t) => w(s, t), 0, s.P / 1000)][q - 1]()); },
    1: (s) => { const q = s.kurgu; return Math.round([() => { const { mn, mx } = kiris(s); return ((mx - mn) * s.R * 3) / Math.PI; }, () => uzun(s) / v(s), () => pim(s, s.S / 3), () => nokta(s.b, Math.PI + Math.PI / 6, 0, s.H)[1], () => nokta(s.L, w(s, s.P / 3), 0, s.c)[1]][q - 1]() * 10) / 10; },
    2: (s) => { const q = s.kurgu; return Math.round([() => ilkKok((t) => s.R * teta(s, t) * (3 / Math.PI) - s.R / 4, 0, s.k / 997), () => { const aci = (2 * s.r) / s.r * (Math.PI / 3); return s.r * Math.cos(aci) + s.r; }, () => { let n = 0; const N = 36000; for (let i = 0; i < N; i++) if (pim(s, ((i + 0.5) * s.S) / N) - s.r >= s.r / 2) n++; return (n / N) * s.S; }, () => yol((a) => nokta(s.a, a), -Math.PI / 6, Math.PI / 6) * 3 / Math.PI, () => ilkKok((t) => Math.abs(w(s, t)) - Math.PI / 6, s.P / 3 + 0.01, s.P / 997)][q - 1]() * 10) / 10; },
  };
})() };
module.exports = S;
