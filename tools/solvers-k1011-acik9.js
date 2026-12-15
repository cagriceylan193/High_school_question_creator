// Bağımsız çözücüler — k1011 açık uçlu, 9. sınıf (hareket türleri, ileri-geri hareket, referans ve konum;
// ısıtma tablosu, çubukla ısı iletimi). Kalıp formüllerini kopyalamaz: kayıt şeritleri ve konum listeleri
// yeniden kurulup adım adım toplanır, ısıtma tablosu yeniden üretilip eğimle öz ısı bulunur, iletimde
// tablodaki ölçümlerden orantı katsayıları ayrı ayrı çıkarılır.
"use strict";
const S = {};
const egim = (pts) => { const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n; let sxy = 0, sxx = 0; for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; } return sxy / sxx; };

// --- eşit aralıklı kayıt: şeritteki noktalar arası uzaklıkları topla, geçen süreye böl ---
const serit = (s, aral) => { let x = 0; const p = [0]; for (const k of aral) { x += k * s.a; p.push(x); } return p; };
S["yazili-hareket-k1011-esit-aralikli-kayit"] = { parts: {
  0: (s) => { const p = serit(s, [3, 3, 3, 3]); return (p[1] - p[0]) / s.dt; },
  1: (s) => { const p = serit(s, [1, 2, 3, 4]); return (p[p.length - 1] - p[0]) / ((p.length - 1) * s.dt); },
} };

// --- ileri-geri: konum listesi üzerinden yol (|Δx| toplamı) ve yer değiştirme ---
const konumlar = (s) => [0, s.p, s.p - s.q, s.p - s.q + s.r];
const yol = (x) => x.slice(1).reduce((t, v, i) => t + Math.abs(v - x[i]), 0);
S["yazili-hareket-k1011-ileri-geri-tablo"] = { parts: {
  0: (s) => yol(konumlar(s)),
  1: (s) => { const x = konumlar(s); return x[3] - x[0]; },
  2: (s) => yol(konumlar(s)) / (s.t1 + s.t2 + s.t3),
  3: (s) => { const x = konumlar(s); return (x[3] - x[0]) / (s.t1 + s.t2 + s.t3); },
} };

// --- referans konum: E sıfırken konumlar; başka referansa geçince hepsinden referansın konumu çıkar ---
const E0 = (s) => ({ P: -s.c, E: 0, O: s.a, K: s.b });
const gore = (s, ref) => { const k = E0(s), o = {}; for (const n in k) o[n] = k[n] - k[ref]; return o; };
S["yazili-hareket-k1011-referans-konum"] = { parts: {
  0: (s) => gore(s, "O").K,
  1: (s) => gore(s, "O").P,
  2: (s) => { const k = gore(s, "E"); return k.P - k.K; },
  3: (s) => { const k = gore(s, "O"); return k.P - k.K; },
} };

// --- ısıtma tablosu: tabloyu yeniden kur, ΔT/Δt eğiminden c = P / (m · eğim) ---
const tablo = (s) => { const r = (60 * s.P) / (s.m * s.c); return [0, 1, 2, 3, 4].map((i) => [i * 60, Math.round(10 * (s.T0 + r * i)) / 10]); };
S["yazili-isi-k1011-isitma-tablosu"] = { parts: {
  0: (s) => s.P * 4 * 60,
  1: (s) => s.P / (s.m * egim(tablo(s))),
  2: (s) => s.P / egim(tablo(s)),
} };

// --- çubukla iletim: tablodaki satırlardan kesit ve boy katsayılarını ayrı ayrı çıkar ---
S["yazili-isi-k1011-cubuk-iletim"] = { parts: {
  0: (s) => {
    const r1 = s.m1, r2 = 2 * s.m1, r3 = s.m1 / 2;                // tablo: (A, L), (2A, L), (A, 2L)
    const nA = Math.log(r2 / r1) / Math.log(2), nL = Math.log(r3 / r1) / Math.log(2); // m ∝ A^nA · L^nL
    return r1 * Math.pow(s.a5, nA) * Math.pow(s.l5, nL);
  },
  1: (s) => (s.m1 * 330) / (10 * 60),
  2: (s) => Math.round(10 * s.k * s.m1) / 10 / s.m1,
} };

module.exports = S;
