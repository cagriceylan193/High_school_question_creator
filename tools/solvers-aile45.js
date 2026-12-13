// questions/fizik-vektor-aile45.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz11-vektor-bileske-aralik-orta"] = (s) => {
  const k = s.kurgu, rad = Math.PI / 180;
  const res = (A, B, th) => Math.hypot(A + B * Math.cos(th * rad), B * Math.sin(th * rad)); // A ekseninde, B açı θ
  const ext = (A, B) => { let mx = 0, mn = 1e9; for (let t = 0; t <= 180; t += 0.5) { const r = res(A, B, t); mx = Math.max(mx, r); mn = Math.min(mn, r); } return [mn, mx]; };
  if (k === 1) { for (let F = 1; F < 300; F++) { const [mn, mx] = ext(F, s.F2); if (Math.abs(mx - s.S) < 1e-6 && Math.abs(mn - s.D) < 1e-6) return F; } return NaN; }
  if (k === 2) { let best = 1e9; for (const sb of [1, -1]) for (const sc of [1, -1]) best = Math.min(best, Math.abs(s.c + sb * s.a + sc * s.b)); return best; }
  if (k === 3) return res(s.F1, s.F2, 0) - res(s.F1, s.F2, 180);
  if (k === 4) { for (let vc = 0.5; vc < 50; vc += 0.5) { const vb = s.S - vc, [mn, mx] = ext(vb, vc); if (Math.abs(mx - s.S) < 1e-9 && Math.abs(mn - s.D) < 1e-9) return vc; } return NaN; }
  const A = Math.hypot(s.ax, s.ay), B = Math.hypot(s.bx, s.by); let n = 0;
  for (let q = 0; q <= 200; q++) { const [mn, mx] = ext(A, B); if (q >= mn - 1e-9 && q <= mx + 1e-9) n++; } return n;
};

// eğim: 3-4-5 üçgeni (37°: yükseklik 3, taban 4; 53°: tersi), 30°: yükseklik 1, hipotenüs 2; bileşenler nokta çarpımıyla
const EG = (th) => (th === 37 ? { h: 5, run: 4, rise: 3 } : th === 53 ? { h: 5, run: 3, rise: 4 } : { h: 2, run: Math.sqrt(3), rise: 1 });
S["fiz11-vektor-agirlik-bilesenleri-orta"] = (s) => {
  const k = s.kurgu, par = (m, th) => { const e = EG(th); return (m * 10 * e.rise) / e.h; }, dik = (m, th) => { const e = EG(th); return (m * 10 * e.run) / e.h; };
  if (k === 1) return par(s.m, s.th);
  if (k === 2) { const e = EG(s.th); return (s.Nd * e.h) / (10 * e.run); }
  if (k === 3) { let W = 0; while (W < 1000 && Math.abs(Math.hypot(s.par, s.perp) - W) > 1e-9) W += 0.5; return W; }
  if (k === 4) return par(s.m, s.a2) - par(s.m, s.a1);
  const e1 = EG(s.t1), e2 = EG(s.t2); return (s.m1 * e1.rise / e1.h) / (e2.rise / e2.h);
};

S["fiz11-vektor-ucuca-yol-orta"] = (s) => {
  const k = s.kurgu, sum = (legs) => legs.reduce((q, l) => [q[0] + l[0], q[1] + l[1]], [0, 0]), len = (legs) => legs.reduce((q, l) => q + Math.hypot(l[0], l[1]), 0);
  if (k === 1) { const D = sum([[s.a, 0], [0, s.b], [-s.c, 0]]); return Math.hypot(D[0], D[1]) * s.s; }
  if (k === 2) { const L = [[s.a, 0], [0, s.b], [s.c, 0], [0, -s.d]], D = sum(L); return (len(L) - Math.hypot(D[0], D[1])) * s.s; }
  if (k === 3) { const D2 = sum([[s.a, 0], [0, s.b]]), D3 = sum([[s.a, 0], [0, s.b], [s.c, 0]]); return (Math.hypot(D3[0], D3[1]) - Math.hypot(D2[0], D2[1])) * s.s; }
  if (k === 4) { const D = sum([[0, s.b], [s.a, 0], [0, -s.d]]); return s.Rm / Math.hypot(D[0], D[1]); }
  return (len([[s.a, 0], [0, s.b]]) - Math.hypot(s.a, s.b)) * s.s;
};

S["fiz11-manyetizma-parcacik-yaricap-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-manyetizma-sifir-alan-noktasi-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-manyetizma-makara-alan-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-bilim-ortalama-mutlak-hata-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-bilim-olcu-aleti-okuma-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-bilim-dolayli-olcum-yigin-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-basinc-ek-kuvvet-taban-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-basinc-tipa-kuvvet-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-basinc-alan-grafik-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
