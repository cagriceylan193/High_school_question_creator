// Bağımsız çözümler: questions/fizik-12-tork.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};

// ---- t12b-disli: çark yarıçapı = diş sayısı × modül; diş kuvveti ortak, tork = kuvvet × yarıçap ----
const MOD = 0.0015; // modül (m/diş), yalnız yarıçap için; sonuçta sadeleşir
const giris = (s) => (s.kurgu === 4 ? s.T : s.F * s.lc / 100);
const cikis = (s, n2 = s.N2) => giris(s) / (s.N1 * MOD) * (n2 * MOD); // diş kuvveti × sürülen çarkın yarıçapı
S["fiz12-tork-disli-cikis-kolay"] = (s) => cikis(s);
S["fiz12-tork-disli-ters-orta"] = (s) => { // hedef torku veren tam sayı diş taranır
  let en = 0, ef = 1e9;
  for (let n = 1; n <= 400; n++) { const r = Math.abs(cikis(s, n) - s.t2); if (r < ef) { ef = r; en = n; } }
  return en;
};
const cevre = (s) => { const ulasan = cikis(s) * (1 - (100 - s.eta) / 100); return ulasan / (s.Rcm / 100); };
S["fiz12-tork-disli-kuvvet-zor"] = cevre;
S["fiz12-tork-disli-acik"] = { parts: { 0: (s) => cikis(s), 1: (s) => s.rpm * 2 * Math.PI * s.N1 * MOD / (2 * Math.PI * s.N2 * MOD), 2: cevre } };

// ---- t12b-eylemsizlik: kütleler koordinatlarıyla yerleştirilir; I, eksen doğrusuna uzaklık karelerinden toplanır ----
// p: [m, x, y, z], eksen: {n: nokta, u: birim yön}
const Itop = (pts, e) => pts.reduce((t, [m, ...q]) => { const d = q.map((c, i) => c - e.n[i]), k = d.reduce((a, c, i) => a + c * e.u[i], 0); return t + m * (d.reduce((a, c) => a + c * c, 0) - k * k); }, 0);
const Z = [0, 0, 1], Y = [0, 1, 0];
function duzen(s, mu) { // mu: bilinmeyen kütle (ters soruda aranır)
  const m2 = mu !== undefined && (s.kurgu === 1 || s.kurgu === 3) ? mu : s.m2, m3 = mu !== undefined && ![1, 3].includes(s.kurgu) ? mu : s.m3;
  if (s.kurgu === 1) { const L = s.L / 100; return { p: [[s.m1, 0, 0, 0], [m2, L, 0, 0]], a: { n: [L / 2, 0, 0], u: Z }, b: { n: [0, 0, 0], u: Z } }; }
  if (s.kurgu === 2) { const L = s.L / 100; return { p: [[s.m1, 0, 0, 0], [s.m2, s.d / 100, 0, 0], [m3, L, 0, 0]], a: { n: [0, 0, 0], u: Z }, b: { n: [L, 0, 0], u: Z } }; }
  if (s.kurgu === 3) { const w = s.b / 100, h = s.a / 100; return { p: [[s.m1, 0, 0, 0], [s.m1, 0, h, 0], [m2, w, 0, 0], [m2, w, h, 0]], a: { n: [w / 2, 0, 0], u: Y }, b: { n: [0, 0, 0], u: Y } }; }
  if (s.kurgu === 4) { const a = s.a / 100, b = s.b / 100; return { p: [[s.m1, a, 0, 0], [s.m2, 0, 0, 0], [m3, 0, b, 0]], a: { n: [0, 0, 0], u: Z }, b: { n: [a, 0, 0], u: Z } }; }
  const r = s.r / 100, q = [90, -30, 210].map((d) => [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180), 0]);
  return { p: [[s.m1, ...q[0]], [s.m2, ...q[1]], [m3, ...q[2]]], a: { n: [0, 0, 0], u: Z }, b: { n: q[0], u: Z } };
}
const Ia = (s, mu) => { const d = duzen(s, mu); return Itop(d.p, d.a); }, Ib = (s) => { const d = duzen(s); return Itop(d.p, d.b); };
S["fiz12-tork-eylemsizlik-eksen-kolay"] = (s) => Ia(s);
S["fiz12-tork-eylemsizlik-ters-orta"] = (s) => kok((m) => Ia(s, m) - s.I0, 0, 100);
S["fiz12-tork-eylemsizlik-eksen-kayma-zor"] = (s) => kok((t) => t / Ib(s) - s.tq1 / Ia(s), 0, 1e4); // iki eksende açısal ivmeler eşit
S["fiz12-tork-eylemsizlik-acik"] = { parts: { 0: (s) => Ia(s), 1: Ib, 2: (s) => s.tq / Ib(s) } };

// ---- t12b-iki-mesnet: kuvvet dengesi ile sol uca göre tork dengesi 2×2 sistem olarak çözülür (Cramer) ----
const yer = (s) => { // desteklerin ve cismin kendi kütle merkezinin yeri
  if (s.kurgu === 1) return [0, s.L, s.c];
  if (s.kurgu === 2) return [s.p1, s.L - s.p1, s.L / 2];
  return [0, s.L, s.L / 2];
};
const destek = (s, x) => { const [a, b, c] = yer(s), W = (s.M + s.m) * g, T = s.M * g * c + s.m * g * x, det = b - a; return [(W * b - T) / det, (T - a * W) / det]; };
S["fiz12-tork-iki-mesnet-kuvvet-kolay"] = (s) => destek(s, s.x)[0];
S["fiz12-tork-iki-mesnet-ters-orta"] = (s) => kok((x) => destek(s, x)[0] - s.F1, -5, 2 * s.L);
S["fiz12-tork-iki-mesnet-oran-zor"] = (s) => kok((x) => { const [p, q] = destek(s, x); return s.kurgu === 1 || s.kurgu >= 4 ? q - s.n * p : p - s.n * q; }, -5, 2 * s.L);
S["fiz12-tork-iki-mesnet-acik"] = { parts: {
  0: (s) => destek(s, s.x)[0], 1: (s) => destek(s, s.x)[1],
  2: (s) => (s.kurgu === 5 ? 100 * (kok((x) => destek(s, x)[1] - destek(s, s.x)[1] - s.dN, -5, 2 * s.L) - s.x) : kok((x) => destek(s, x)[1] - s.Tm, -5, 2 * s.L)),
} };

module.exports = S;
