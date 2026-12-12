// questions/fizik-hareket-ivme10.js, fizik-aile16-kaldirma.js ve fizik-aile4.js içindeki aile-21 kalıpları için bağımsız çözümler:
// yol/zaman toplamı, benzetim (küçük adımlı) ve ters problemlerde ikiye bölme ile hesaplanır; şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};
const g = 10;
// ikiye bölme: f artan fonksiyon, f(x) = hedef
const bisect = (f, hedef, lo, hi, n = 100) => { for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
// parçalı hareketten ortalama sürat: parçalar [hız, süre]
const ortSurat = (p) => p.reduce((a, [v, t]) => a + v * t, 0) / p.reduce((a, [, t]) => a + t, 0);
// sabit ivmeli hareketin küçük adımlı benzetimi: [{x, v}] t anında
const sim = (x0, v0, a, T, dt = 1e-3) => { let x = x0, v = v0, yol = 0, xmax = x0; const n = Math.round(T / dt); for (let i = 0; i < n; i++) { const vs = v + a * dt; x += (v + vs) / 2 * dt; yol += Math.abs((v + vs) / 2 * dt); v = vs; xmax = Math.max(xmax, x); } return { x, v, yol, xmax }; };

// ---------- hareket-ortalama ----------
S["fiz10-hareket-ortalama-surat-kolay"] = (s) => {
  const k = s.kurgu, L = 720;
  if (k === 1) return ortSurat([[s.v1, (L / 2) / s.v1], [s.v2, (L / 2) / s.v2]]);          // yarı yarıya yol
  if (k === 2) return ortSurat([[s.v1, s.t], [s.v2, s.t]]);
  if (k === 3) return ortSurat([[s.v1, s.t1], [s.v2, s.t2], [s.v3, s.t3]]);
  if (k === 4) return ortSurat([[s.v1, s.t1], [0, s.tb], [s.v2, s.t3]]);
  return ortSurat([[s.v1, (L / 3) / s.v1], [s.v2, (2 * L / 3) / s.v2]]);                    // 1/3 + 2/3
};
S["fiz10-hareket-ortalama-ters-orta"] = (s) => {
  const k = s.kurgu, L = 720;
  if (k === 1) return bisect((v2) => ortSurat([[s.v1, (L / 2) / s.v1], [v2, (L / 2) / v2]]), s.vo, 0.001, 1e5);
  if (k === 2) return bisect((v2) => ortSurat([[s.v1, s.t], [v2, s.t]]), s.vo, 0, 1e5);
  if (k === 3) return bisect((v3) => ortSurat([[s.v1, s.t1], [s.v2, s.t2], [v3, s.t3]]), s.vo, 0, 1e5);
  if (k === 4) return bisect((tb) => -ortSurat([[s.v1, s.t1], [0, tb], [s.v2, s.t3]]), -s.vo, 0, 1e5);   // bekleme arttıkça ortalama azalır
  return bisect((v2) => ortSurat([[s.v1, (L / 3) / s.v1], [v2, (2 * L / 3) / v2]]), s.vo, 0.001, 1e5);
};

// ---------- hareket-vt-egim: grafik noktalarından doğrusal ilişki ----------
const dogru = (p, q) => (t) => p[1] + (q[1] - p[1]) * (t - p[0]) / (q[0] - p[0]);   // iki noktadan geçen doğru v(t)
S["fiz10-hareket-vt-egim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = dogru([0, s.v0], [s.t, s.v1]); return v(1) - v(0); }
  if (k === 2) { const v = dogru([0, s.v0], [s.t, s.v1]); return Math.abs(v(1) - v(0)); }
  if (k === 3) { const v = dogru([s.T1, s.vA], [s.T2, s.vB]); return v(1) - v(0); }
  if (k === 4) { const v = dogru([0, s.v0], [s.t, s.v1]); return v(s.T); }
  const v = dogru([0, s.v0], [s.t, -s.w1]); return Math.abs(v(1) - v(0));
};
S["fiz10-hareket-vt-egim-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const K = dogru([0, s.v0K], [s.tend, s.vK]), L = dogru([0, s.v0L], [s.tend, s.vL]); return bisect((t) => K(t) - L(t), 0, 0, s.tend * 10); }  // K - L = 0 anı (K'nın eğimi büyük, fark artar)
  if (k === 2) { const v = dogru([0, s.v0], [s.t, s.v1]); return bisect((t) => -v(t), 0, 0, 1e4); }                // v = 0
  if (k === 3) { const v0 = s.vT - s.a * s.T; return v0; }
  if (k === 4) { const v = dogru([0, s.v0], [s.t, s.v1]); return bisect(v, s.X, 0, 1e4); }
  const v = dogru([0, s.v0], [s.T, -s.w1]); return bisect((t) => -v(t), 0, 0, 1e4);
};

// ---------- hareket-isaretli: küçük adımlı benzetim ----------
S["fiz10-hareket-isaretli-hiz-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sim(0, s.v0, -s.c, s.t).v;
  if (k === 2) return sim(0, -s.u, -s.c, s.t).v;
  if (k === 3) return sim(0, -s.u, s.c, s.t).v;
  if (k === 4) return sim(0, s.sv * s.u, s.sa * s.c, s.t).x;
  return sim(s.x0, s.sv * s.u, s.sa * s.c, s.t).x;
};
S["fiz10-hareket-donus-ani-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bisect((t) => -sim(0, s.u, -s.c, t).v, 0, 0, 10 * s.u / s.c, 40);                   // v = 0
  if (k === 2) return bisect((t) => -sim(0, s.u, -s.c, t).x, 0, s.u / s.c * 1.0001, 6 * s.u / s.c, 40);   // x = 0 (başlangıç dışı kök, durma anından sonra)
  if (k === 3) return sim(0, s.u, -s.c, 4 * s.u / s.c).xmax;
  if (k === 4) return sim(0, s.u, -s.c, s.T).yol;
  // k5: durma anında hız 0 ve yol d: u bulunur (v0 aranır)
  return bisect((u) => sim(0, u, -u / s.t0, s.t0).x, s.d, 0, 1e3, 40);
};

module.exports = S;
