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

// merkezcil = manyetik kuvvet dengesi ikiye bölmeyle çözülür (r, v ya da B aranır); periyot = çevre / hız
const Q_E = 1.6e-19, M_E = 9.1e-31, M_P = 1.67e-27;
const bisek = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const yaricap = (m, q, v, B) => bisek((r) => m * v * v / r - q * v * B, 1e-9, 1e3);
S["fiz11-manyetizma-parcacik-yaricap-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return 1000 * yaricap(M_E, Q_E, s.v * 1e6, s.B * 1e-3);
  if (k === 2) return bisek((v) => yaricap(M_P, Q_E, v, s.B) - s.r / 100, 1, 1e9) / 1e6;
  if (k === 3) { const v = s.vv * 1e5; return bisek((E) => Q_E * E - Q_E * v * s.B, 0, 1e9) / 1000; }
  if (k === 4) return 100 * yaricap(M_P, Q_E, 1e6 * s.kv, 1 * s.kB) / yaricap(M_P, Q_E, 1e6, 1) * (s.r / 100) / 1; // oran: r'/r = kv/kB (aynı parçacık)
  const v = 1e6, r = yaricap(M_P, Q_E, v, s.B); return (2 * 3.14 * r / v) * 1e9;
};

// iki dik tel (x = 0: K, x = d: L); doğru üzerinde B_y(x) = Σ σ·I / (x − x_i) (σ = +1 dışarı); sıfır ikiye bölmeyle aranır
const Bnet = (x, w) => w.reduce((q, t) => q + t.sg * t.I / (x - t.x), 0);
const sifir = (w, lo, hi) => { let a = lo, b = hi; for (let i = 0; i < 300; i++) { const m = (a + b) / 2; if (Bnet(a, w) * Bnet(m, w) <= 0) b = m; else a = m; } return (a + b) / 2; };
S["fiz11-manyetizma-sifir-alan-noktasi-orta"] = (s) => {
  const k = s.kurgu, e = 1e-9;
  if (k === 1) return sifir([{ x: 0, I: s.IK, sg: 1 }, { x: s.d, I: s.IL, sg: 1 }], e, s.d - e);
  if (k === 2) { const x = sifir([{ x: 0, I: s.Ib, sg: 1 }, { x: s.d, I: s.Is, sg: -1 }], s.d + e, s.d * 100); return x - s.d; }
  if (k === 3) { let lo = 0.001, hi = 1000; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2, B = Bnet(s.x, [{ x: 0, I: s.IK, sg: 1 }, { x: s.d, I: m, sg: 1 }]); if (B > 0) lo = m; else hi = m; } return (lo + hi) / 2; }
  if (k === 4) return sifir([{ x: 0, I: s.I, sg: 1 }, { x: s.d, I: s.n * s.I, sg: 1 }], e, s.d - e);
  // pusula: 45° → B_tel = B_yer; B_tel = 2e-7·I/d (SI) → I
  return (s.Be * 1e-6) * (s.dd / 100) / 2e-7;
};

// Ampère: B·L = μ₀·N·I (μ₀ = 12·10⁻⁷, π = 3); B mT, uzunluk cm
const MU0 = 4 * 3 * 1e-7;
S["fiz11-manyetizma-makara-alan-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (MU0 * s.N * s.I) / (s.L / 100) * 1000;
  if (k === 2) return (s.Bm / 1000) * (s.L / 100) / (MU0 * s.N);
  if (k === 3) { const C = (s.B1 / 1000) * (s.L1 / 100); return (C / (s.L2 / 100)) * 1000; } // B·L sabit (μ₀·N·I)
  if (k === 4) { const B1 = MU0 * s.N1 * s.I1; return B1 / (MU0 * s.N2); }
  return (s.Bm / 1000) * (s.L / 100) / (MU0 * s.I);
};

const ort = (a) => a.reduce((q, x) => q + x, 0) / a.length;
S["fiz9-bilim-ortalama-mutlak-hata-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ort([s.t1, s.t2, s.t3, s.t4, s.t5]);
  if (k === 2) return 5 * s.Mn - ort([s.g1, s.g2, s.g3, s.g4]) * 4; // tablodaki dört ölçüm bilinir
  if (k === 3) return (Math.abs(ort([s.g1, s.g2, s.g3, s.g4]) - 9.8) / 9.8) * 100;
  if (k === 4) { // altı ölçüm; ortancaya en uzak olan atılır
    const a = [s.m1, s.m2, s.m3, s.ou, s.m5, s.m6], srt = [...a].sort((x, y) => x - y), med = (srt[2] + srt[3]) / 2;
    let j = 0; a.forEach((x, i) => { if (Math.abs(x - med) > Math.abs(a[j] - med)) j = i; });
    return ort(a.filter((_, i) => i !== j));
  }
  const x = [s.x1, s.x2, s.x3, s.x4, s.x5], m = ort(x); return Math.max(...x.map((q) => Math.abs(q - m)));
};

S["fiz9-bilim-olcu-aleti-okuma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(s.b * 10) - Math.round(s.a * 10); // mm çizgi sayısı farkı
  if (k === 2) return (s.t2 / 2 - s.t1 / 2) * 2; // 2 °C'lik bölme sayısı farkı
  if (k === 3) return (s.F / 10) * 1000; // N → kg → g
  if (k === 4) return (s.V * 1000) / 3600;
  let ticks = 0; for (let y = s.lo; y <= s.hi + 1e-9; y += s.span / s.n) ticks++; return s.span / (ticks - 1); // aralık sayısı = çizgi sayısı − 1
};

S["fiz9-bilim-dolayli-olcum-yigin-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (s.T / s.n) * 1000;
  if (k === 2) { let c = 0; while (c * s.d < s.H * 10 - 1e-9) c++; return c; }
  if (k === 3) return s.L / s.N;
  if (k === 4) return ((s.Mt - s.Kc) / s.n) * 1000;
  let c = 0; while ((c + 1) * s.dc <= s.L * 1000 + 1e-9) c++; return c;
};

// basınç ek kuvvet: tabandaki toplam kuvvet = P·A (SI'ye çevirip); denge ile ek kuvvet/yük (artımlı arama, şablon formülü kullanılmaz)
S["fiz9-basinc-ek-kuvvet-taban-orta"] = (s) => {
  const k = s.kurgu, g = 10, ara = (f, hedef, adim, ust) => { for (let x = adim; x <= ust; x += adim) if (Math.abs(f(x) - hedef) < 1e-6) return Math.round(x / adim) * adim; return NaN; };
  if (k === 1) { const Am = s.A * 1e-4, G = s.P1 * Am; return ara((F) => (G + F) / Am, s.P2, 1, 2000); }
  if (k === 2) { const G = s.m * 1000 * g, N = s.P * 1000 * s.A; return (G - N) / 1000; } // T + N = G
  if (k === 3) { const Am = s.A * 1e-4, M1 = (s.P1 * Am) / g; return ara((dm) => ((M1 + dm) * g) / Am, s.P2, 1, 200); }
  if (k === 4) { const a = s.a * 1e-4, ayak1 = s.P1 * 1000 * a, ayak2 = s.P2 * 1000 * a; return [ayak1, ayak1, ayak1].reduce((t, x, i) => t + (ayak2 - x), 0); }
  const G = s.P0 * s.A * 1e-4; return ara((F) => (G + F) / G, s.n, 1, 500);
};

// tıpa kuvveti: sıvı sütununun tıpa üzerindeki ağırlığı (ρ·V·g, V = A·h) ile kuvvet; aranan nicelik ileri hesabın taranmasıyla bulunur
S["fiz9-basinc-tipa-kuvvet-orta"] = (s) => {
  const k = s.kurgu, g = 10, kuvvet = (rho, h_m, A_cm2) => rho * (A_cm2 * 1e-4 * h_m) * g; // tıpanın üstündeki sıvı sütununun ağırlığı
  const ara = (f, hedef, adim, ust) => { for (let x = adim; x <= ust + 1e-9; x += adim) if (Math.abs(f(x) - hedef) < 1e-6) return Math.round(x / adim) * adim; return NaN; };
  if (k === 1) return ara((hcm) => kuvvet(1000, hcm / 100, s.A), s.F, 1, 200);
  if (k === 2) return ara((d) => kuvvet(d * 1000, s.h / 100, s.A), s.F, 0.01, 20);
  if (k === 3) return ara((A) => kuvvet(1000, s.h / 100, A), s.F, 1, 500);
  if (k === 4) { const h1 = s.F1 / (1000 * g * s.A * 1e-4), h2 = s.F2 / (1000 * g * s.A * 1e-4); return h1 - h2; }
  const rho = s.F1 / ((s.A1 * 1e-4) * (s.h1 / 100) * g); return kuvvet(rho, (s.h1 - s.u) / 100, s.A2);
};

// basınç grafikleri: grafikteki noktalardan SI'de kuvvet/alan/özkütle; ileri modelin taranmasıyla aranan nicelik
S["fiz9-basinc-alan-grafik-orta"] = (s) => {
  const k = s.kurgu, g = 10;
  if (k === 1) { const G = s.P0 * 1000 * (s.L * s.W * 1e-4); return G / (s.W * s.H * 1e-4) / 1000; } // aynı ağırlık, en küçük yüzey
  if (k === 2) { for (let a = 1; a <= 5000; a++) if (Math.abs(s.G0 / (2 * a * 1e-4) / 1000 - s.P0) < 1e-6) return a; return NaN; } // bir ayakkabı a cm²
  if (k === 3) { for (let r = 100; r <= 20000; r += 100) if (Math.abs((r * g * s.h0 / 100) / 1000 - s.P0) < 1e-6) return r / 1000; return NaN; }
  if (k === 4) { const Am = s.A * 1e-4, kum = ((s.P1 - s.P0) * Am) / g; return (kum * 1000) / s.t1; }
  const aK = s.FK / (s.PK * 1000), aL = s.FL / (s.PL * 1000); return aL / aK;
};

module.exports = S;
