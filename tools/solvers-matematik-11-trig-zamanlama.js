// Matematik · questions/matematik-11-trig-zamanlama.js için bağımsız çözümler: fonksiyonlar zaman üzerinde taranır, olaylar sayılır.
"use strict";
const S = {};
const R = Math.PI / 180, sn = (x) => Math.sin(x * R), cs = (x) => Math.cos(x * R);
const E = 1e-9;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// dt adımlarıyla t > bas taranır; koşulu sağlayan n. an
const nci = (kos, n = 1, dt = 0.25, son = 6000, bas = 0) => { for (let i = 1; bas + i * dt <= son; i++) { const t = bas + i * dt; if (kos(t) && --n === 0) return t; } return NaN; };
// g'nin işaret değiştirdiği n. an (ikiye bölme ile)
const gecis = (g, n = 1, dt = 0.01, son = 2000) => { let a = dt / 2, ga = g(a); while (a < son) { const b = a + dt, gb = g(b); if ((ga < 0) !== (gb < 0)) { let p = a, q = b; for (let i = 0; i < 60; i++) { const m = (p + q) / 2; if ((g(m) < 0) === (ga < 0)) p = m; else q = m; } if (--n === 0) return yuv((p + q) / 2, 5); } a = b; ga = gb; } return NaN; };

S["mat-11-trig-zamanlama-kolay"] = (s) => {
  if (s.kurgu === 1) { const g = (t) => cs((360 * t) / (6 * s.k)) - 0.5; return gecis(g, 2, 0.07); }
  if (s.kurgu === 2) { const L = cs((180 * s.D) / s.P), g = (t) => cs((360 * (t - s.a - s.D / 2)) / s.P) - L; let t = 0, n = 0, once = g(1e-7); while (t < 500) { const yeni = g(t + 0.01 + 1e-7); if (once >= 0 && yeni < 0) { const an = t + 0.01; if (an > s.a && ++n === 2) return Math.round(an); } once = yeni; t += 0.01; } return NaN; }
  if (s.kurgu === 3) { const x = (t) => 2 * s.r * cs((360 * t) / (12 * s.k)); let yol = 0, t = 0; const h = 1 / 1000; while (yol < 3 * s.r - 1e-9) { yol += Math.abs(x(t + h) - x(t)); t += h; } return yuv(t, 1); }
  if (s.kurgu === 4) { const L = (t) => s.c - s.a * cs(15 * (t - s.s)), esik = s.c - (s.a * (3 - 2 * s.j)) / 2, yanik = (t) => L(t) < esik - E; for (let t = 12; t <= 24; t++) if (yanik(t + 0.001) && !yanik(t - 0.001)) return t; return NaN; }
  const th = (t) => s.A - s.A * cs((360 * t) / (1.5 * s.m)), d = (s.A * (5 - 2 * s.j)) / 2, g = (t) => th(t) - d, an = [1, 2, 3, 4, 5].map((n) => gecis(g, n, 0.003, 100));
  return yuv(Math.max(...an.slice(1).map((t, i) => t - an[i])), 3);
};
S["mat-11-trig-zamanlama-orta"] = (s) => {
  if (s.kurgu === 1) { const h = s.j === 1 ? 0.5 : -0.5, toplam = (s.y / (s.j === 1 ? 6 : 2)) * 3; for (let P = 1; P <= 400; P++) { const g = (t) => sn((360 * t) / P) - h; if (Math.abs(gecis(g, 1, P / 997, 2 * P) + gecis(g, 2, P / 997, 2 * P) - toplam) < 1e-3) return P; } return NaN; }
  if (s.kurgu === 2) { for (let a = 1; a < 90; a++) if (Math.abs(gecis((t) => cs((360 * t) / s.P + a), 1, 0.013, s.P) - s.u) < 1e-4) return a; return NaN; }
  if (s.kurgu === 3) { const A = (t) => t % s.P === 0, B = (t) => t >= s.d && (t - s.d) % s.Q === 0; return nci((t) => A(t) && B(t), 1, 1); }
  if (s.kurgu === 4) { const T = 3 * s.q, hb = s.j === 1 ? -0.5 : -1, ha = s.i === 1 ? 0.5 : 1; const tb = nci((t) => Math.abs(cs((360 * t) / T) - hb) < E, 1, 0.5); for (let k = 1; k <= 4000; k++) { const P = k / 2; if (Math.abs(sn((360 * tb) / P) - ha) < E && tb <= P / 4 + E) return P; } return NaN; }
  let best = NaN; for (let P = 1; P <= 4 * s.W; P++) { let n = 0; for (let t = P / 4; t <= s.W + E; t += P) n++; if (n === s.N) best = P; } return best;
};
S["mat-11-trig-zamanlama-zor"] = (s) => {
  if (s.kurgu === 1) { const h = 1 / 8; let su = 0, t = 0; while (su < s.V - 1e-7) { if (sn((360 * (t + h / 2)) / (12 * s.k)) >= 0.5) su += s.q * h; t += h; } return yuv(t, 3); }
  if (s.kurgu === 2) { const al = (t) => (s.j === 1 ? 60 : 90) * sn((180 * (t - s.d)) / s.G), golge = (t) => s.h / Math.tan(al(t) * R), hedef = s.j === 1 ? s.h * Math.sqrt(3) : s.h; const g = (t) => golge(s.d + t) - hedef; return yuv(s.d + gecis(g, 2, 0.01, s.G - 0.005), 3); }
  if (s.kurgu === 3) { const okunur = (t) => cs((360 * t) / s.T) > 0.5 + E; for (let n = 1; n < 1000; n++) { const t = n * s.F; if (t > s.T / 6 && okunur(t)) return t; } return NaN; }
  if (s.kurgu === 4) { const P = 2 * (s.v - s.u), f = (t) => s.c + s.a * cs((360 * (t - s.u)) / P), L = s.c + (s.j === 1 ? s.a : -s.a) / 2; return nci((t) => Math.abs(f(t) - L) < 1e-7, 3, 1); }
  const yesil = (t) => sn((360 * t) / (12 * s.k)) < -0.5 - 1e-12;
  for (let b = s.u; b < 2000; b++) { let tamam = true; for (let i = 0; i < 200; i++) if (!yesil(b + ((i + 0.5) * s.s) / 200)) { tamam = false; break; } if (tamam) return b + s.s; } return NaN;
};
const y = [
  (s) => { const N = (t) => s.c - s.a * sn((360 * t) / (12 * s.k)), L = s.c - s.a / 2; let ilk = NaN, n = 0, dip = NaN; for (let t = 1; t <= 24 * s.D; t++) { if (Math.abs(N(t) - L) < 1e-7 && N(t + 0.1) < L) { n++; if (Number.isNaN(ilk)) ilk = t; } } for (let t = 1; t < 100; t++) if (Math.abs(N(t) - (s.c - s.a)) < 1e-7) { dip = t; break; } return [ilk, dip, n]; },
  (s) => { const P = 12 * s.k, x = (t) => { const m = Math.floor(t / P); return (s.A / 2 ** m) * sn((360 * t) / P); }; const ilk = nci((t) => Math.abs(x(t) - s.A / 2) < 1e-7, 1, 1); let sayi = 0; for (let m = 0; m < 30; m++) { let en = -1e9; for (let t = m * P; t < (m + 1) * P; t++) en = Math.max(en, x(t)); if (en > s.b + 1e-7) sayi++; } let son = NaN; for (let t = 1; t <= 20 * P; t++) if (Math.abs(x(t) - s.b) < 1e-7) son = t; return [ilk, sayi, son]; },
  (s) => { const h0 = s.c + (s.i === 3 ? -s.a : s.a) / 2, art = s.i === 2 ? -1 : 1; let al = NaN; for (let a = 0; a < 360; a++) if (Math.abs(s.c + s.a * sn(a) - h0) < 1e-7 && Math.sign(cs(a)) === art) al = a; const h = (t) => s.c + s.a * sn((360 * t) / (12 * s.k) + al); return [al, nci((t) => Math.abs(h(t) - s.c - s.a) < 1e-7, 1, 1), nci((t) => Math.abs(h(t) - h0) < 1e-7, 1, 1)]; },
  (s) => { const P = 4 * s.e * s.n, I = (k, t) => 5 + 4 * sn((360 * (t - (k - 1) * 4 * s.e)) / P); const ilk = nci((t) => Math.abs(I(s.i, t) - 9) < 1e-7, 1, 1); const tW = s.e * s.n + (s.j - 1) * 4 * s.e + s.m * P; let en = 1; for (let k = 2; k <= s.n; k++) if (I(k, tW) > I(en, tW)) en = k; return [ilk, en, nci((t) => Math.abs(I(1, t) - I(s.i, t)) < 1e-7, 1, 1)]; },
  (s) => { const A = (t) => Math.abs(sn((360 * t) / (4 * s.p)) - 1) < 1e-9, B = (t) => Math.abs(sn((360 * t) / (4 * s.q)) - 1) < 1e-9; return [nci(A, 1, 1), nci(B, 3, 1), nci((t) => A(t) && B(t), 1, 1, 100000)]; },
];
S["yazili-mat-11-trig-zamanlama"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
