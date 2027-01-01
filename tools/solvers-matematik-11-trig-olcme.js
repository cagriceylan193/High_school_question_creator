// Matematik · questions/matematik-11-trig-olcme.js için bağımsız çözümler: koordinatla kurma, zamanda tarama ve adım adım benzetme.
"use strict";
const S = {};
const RD = Math.PI / 180;
const sn = (a) => Math.sin(a * RD), cs = (a) => Math.cos(a * RD);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// g'nin t > 0 için ilk kökü: ince adımla işaret değişimi arayıp ikiye bölme
const ilk = (g, son, adim = 0.001, bas = 0.0005) => { let a = bas, ga = g(a); for (let b = bas + adim; b <= son; b += adim) { const gb = g(b); if (ga === 0) return a; if (ga * gb <= 0) { let p = a, q = b; for (let i = 0; i < 80; i++) { const m = (p + q) / 2; if (g(p) * g(m) <= 0) q = m; else p = m; } return (p + q) / 2; } a = b; ga = gb; } return NaN; };
// [0, son] aralığında koşulun sağlandığı toplam süre (orta nokta sayımı)
const sure = (kosul, son, N = 144000) => { let n = 0; for (let i = 0; i < N; i++) if (kosul(((i + 0.5) * son) / N)) n++; return (n * son) / N; };
const aci = (s) => Math.asin(s) / RD;
// tam değerli dik üçgen açıları: 37° ve 53° soruda cos/sin değerleriyle tanımlı
const C = { 37: [0.8, 0.6], 53: [0.6, 0.8], 60: [0.5, Math.sqrt(3) / 2], 120: [-0.5, Math.sqrt(3) / 2], 127: [-0.6, 0.8], 143: [-0.8, 0.6] };

S["mat-11-trig-olcme-kolay"] = (s) => {
  if (s.kurgu === 1) { const a = (s.u === 1 ? 30 : -30) + (s.j === 2 ? (s.u === 1 ? 120 : -120) : 0); return yuv(s.R + s.g + s.R * sn(a + 180), 5); }
  if (s.kurgu === 2) return yuv(s.c + s.a * sn(30 * (s.u + s.d - s.d)), 5);
  if (s.kurgu === 3) { const teta = s.k === 1 ? 37 : 53, beta = 90 - teta - s.a, dik = 90 - beta; return yuv(s.P * C[dik - s.a][0], 5); }
  if (s.kurgu === 4) return yuv(s.L * sn(90) - s.M * sn(90 - 30 * s.h), 5);
  { const [b1, b2] = [[60, 120], [300, 240], [60, 240], [300, 120]][s.k - 1]; return yuv(s.p * cs(b1) + s.q * cs(b2), 5); }
};

S["mat-11-trig-olcme-orta"] = (s) => {
  if (s.kurgu === 1) { const th = aci(s.j === 1 ? 0.6 : 0.8), x = 5 * s.p, y = 5 * s.q; return yuv(x * sn(th) + y * cs(th), 4); }
  if (s.kurgu === 2) { const oran = [0.5, 0.6, 0.8][s.k - 1], d = s.w * oran, uz = (t) => s.w * (t === 150 ? sn(150) : t === 127 ? 0.8 : 0.6); for (const t of [150, 127, 143]) if (Math.abs(uz(t) - d) < 1e-9) return t; return NaN; }
  if (s.kurgu === 3) { const c1 = C[[37, 53, 60][s.i - 1]][0], c2 = C[[120, 127, 143][s.j - 1]][0]; let y = 24 * s.n * c1, d = 0; while (y > 0.0000001) { y += c2 * 0.1; d += 0.1; } return yuv(d, 1); }
  if (s.kurgu === 4) { const P = s.j === 1 ? 12 : 24, h = (t) => s.c + s.a * sn((360 / P) * t); return yuv(ilk((t) => h(t) - h(t - s.d), 2 * P), 4); }
  { const r = [0.75, 0.5, 0.25][s.e - 1], T = 12 * s.m; return yuv(sure((t) => cs((360 * t) / T) ** 2 >= r, T), 1); }
};

S["mat-11-trig-olcme-zor"] = (s) => {
  if (s.kurgu === 1) { const h = [s.R - s.a / 2, s.R, s.R + s.a / 2][s.k - 1], teta = ilk((t) => s.R - s.a * cs(t) - h, 360, 0.5); return yuv((2 * 3 * s.R * teta) / 360, 3); }
  if (s.kurgu === 2) { const top = [240, 300, 420, 480][s.j - 1], sure_ = top / s.w, N = 200000; let yol = 0, once = s.r; for (let i = 1; i <= N; i++) { const x = s.r * cs((s.w * sure_ * i) / N); yol += Math.abs(x - once); once = x; } return yuv(yol, 3); }
  if (s.kurgu === 3) { const guc = (beta, el) => cs(90 - beta - el); return yuv(ilk((b) => guc(b, s.a) - guc(b, s.b), 89, 0.01, 0.01), 4); }
  if (s.kurgu === 4) return yuv(ilk((t) => sn(s.a * t) - sn(s.b * t), 360, 0.01, 0.005), 4);
  { const D = s.n * s.T + (s.T * [2, 3, 6][s.j - 1]) / 12, h = (t) => s.c + s.e * sn((360 / s.T) * t); return yuv(sure((t) => h(t) >= s.c + s.e / 2 && h(t + 1e-6) > h(t), D, 400000), 1); }
};

S["yazili-mat-11-trig-olcme"] = { parts: (() => {
  const oran = (s) => (s.k === 1 ? 0.5 : 0.6);
  const lamba = (s, t) => (s.B / 2) * (1 - cs((30 / s.m) * t));
  const hedef = (s) => s.B * [0.75, 0.5, 0.25][s.w - 1];
  const bar = (s) => (t) => 60 * sn(s.k * t);
  const tente = (s) => { const uzun = 5 * s.k, H = 7 * s.k + s.g, x = uzun * Math.sqrt(1 - 0.36), y = H - uzun * 0.6, egim = s.j === 1 ? 0.75 : 1; return { x, y, g: y - x * egim }; };
  return {
    0: (s) => [() => (s.k === 1 ? Math.round(aci((s.L * 0.5) / s.L)) : Math.round(aci(0.6))), () => tente(s).x, () => lamba(s, s.m * s.q), () => s.n * s.L * sn(30), () => yuv(ilk((t) => bar(s)(t) - 30, 2, 0.001), 6)][s.kurgu - 1](),
    1: (s) => [() => { const ayak = s.L * oran(s); return ayak + s.L * oran(s); }, () => tente(s).y, () => yuv(ilk((t) => lamba(s, t) - hedef(s), 12 * s.m, 0.01), 4), () => s.L * Math.sqrt(1 - 0.64), () => s.L * sn(bar(s)(30 / s.k))][s.kurgu - 1](),
    2: (s) => [() => (1.5 * s.L * oran(s) - s.L * oran(s)) / s.L, () => tente(s).g, () => yuv(sure((t) => lamba(s, t) >= hedef(s) - 1e-9, 12 * s.m), 1), () => s.n * s.L * (0.8 - sn(30)), () => { let n = 0; const son = (s.m * 360) / s.k, N = 100000; let once = Math.abs(bar(s)(0)) - 30; for (let i = 1; i <= N; i++) { const v = Math.abs(bar(s)((son * i) / N)) - 30; if (once * v < 0) n++; once = v; } return n; }][s.kurgu - 1](),
  };
})() };
module.exports = S;
