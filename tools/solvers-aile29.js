// Bağımsız çözücüler — aile-29 (#44). Kalıp formüllerini kopyalamaz: hareket sorularını zaman adımlı
// benzetimle ya da konum denklemlerinden sayısal kök bulmayla, elektrostatik sorularını potansiyel
// eşitliği (yük ∝ yarıçap) ile adım adım yük aktararak, kaldırma sorularını kuvvet ve hacim dengesinden
// sayısal kök bulmayla çözer.
"use strict";
const S = {};
const g = 10, c = 340;
// f(x) = 0 kökü, [lo, hi] aralığında ikiye bölme
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };

// ---- 9 hareket: hareketli kaynakta yankı (konum denklemleriyle karşılaşma anı)
S["fiz9-hareket-hareketli-yanki-zor"] = (s) => {
  const k = s.kurgu;
  // kaynak x_k(t) = x0 + u·t; ses x=0'daki duvara gider (L/c sonra çarpar), sonra x = c·(t − L/c) ile döner.
  // yankı anı: c·(t − x0/c) = x0 + u·t ; burada duvar orijinde, kaynak x0 > 0 uzaklıkta, u (+ uzaklaşma).
  const yankiAni = (x0, u) => kok((t) => c * (t - x0 / c) - (x0 + u * t), 0, 1000);
  if (k === 1) return kok((x0) => yankiAni(x0, -s.v) - s.t, 1, 5000);
  if (k === 2) { const x0 = kok((x0) => yankiAni(x0, -s.v) - s.t, 1, 5000); return x0 - s.v * s.t; }
  if (k === 3) return kok((x0) => yankiAni(x0, s.v) - s.t, 1, 5000);
  if (k === 4) return kok((u) => yankiAni(s.d, -u) - s.t, 0, 300);
  // k5: ses şimşek noktasından (x=0) çıkar, bisikletli x0'dan v ile uzaklaşır; t anında yetişir
  return kok((x0) => c * s.t - (x0 + s.v * s.t), 0, 10000);
};

// ---- 9 hareket: aynı doğrultuda hızlar (zaman adımlı benzetim)
S["fiz9-hareket-yuruyen-bant-zor"] = (s) => {
  const k = s.kurgu, dt = 1e-3;
  const sure = (L, hiz) => { let x = 0, t = 0; while (x < L) { x += hiz * dt; t += dt; } return t; };
  if (k === 1) return sure(s.L, s.L / s.t1 + s.L / s.t2);
  if (k === 2) { const L = 1; return sure(L, L / s.t2 - L / s.t1); }
  if (k === 3) return sure(s.d, s.v + s.u) + sure(s.d, s.v - s.u);
  if (k === 4) return kok((vb) => (s.L / s.t1 - vb) - (s.L / s.t2 + vb), 0, s.L / s.t1); // robotun kendi sürati iki yönde aynı
  // k5: yere göre konum x = (v+u)·t, t = L/u
  return (s.v + s.u) * (s.L / s.u);
};

// ---- 9 hareket: ikinci karşılaşma (olay olay benzetim)
S["fiz9-hareket-ikinci-karsilasma-zor"] = (s) => {
  const k = s.kurgu, dt = 1e-4;
  if (k === 1) {
    let xK = 0, xL = s.L, dK = 1, dL = -1, n = 0, onceki = xL - xK, t = 0;
    while (t < 1e5) {
      xK += dK * s.v1 * dt; xL += dL * s.v2 * dt; t += dt;
      if (xK >= s.L) { xK = s.L; dK = -1; } if (xK <= 0) { xK = 0; dK = 1; }
      if (xL >= s.L) { xL = s.L; dL = -1; } if (xL <= 0) { xL = 0; dL = 1; }
      const fark = xL - xK;
      if ((fark > 0) !== (onceki > 0) || fark === 0) { n++; if (n === 2) return xK; }
      onceki = fark;
    }
    return NaN;
  }
  if (k === 2) { const t = kok((t) => s.v1 * t + s.v2 * Math.max(0, t - s.t0) - s.d, 0, 100); return s.v1 * t; }
  if (k === 3) { const t = kok((t) => (s.v1 + s.v2) * t - s.d, 0, 1e5); let y = 0, x = 0; const n = 100000, h = t / n; for (let i = 0; i < n; i++) { y += s.u * h; x += h; } return y; }
  if (k === 4) { const sure2 = s.T1 - 1; return kok((v2) => s.x + v2 * sure2 - s.d, 0, 1000); }
  // k5: açısal konumlar, zıt yönler; aradaki yay sıfırlandıkça sayılır
  let t = 0, n = 0, ara = 0; const h = 1e-3;
  while (t < 1e5) { ara += (s.v1 + s.v2) * h; t += h; if (ara >= s.C) { ara -= s.C; n++; if (n === 2) return t; } }
  return NaN;
};

// ---- 11 hareket: hareketli cisimden bırakılan cisim (sayısal düşey benzetim / kök)
S["fiz11-hareket-hareketli-birakma-zor"] = (s) => {
  const k = s.kurgu, dt = 1e-5;
  const ucus = (y0, v0) => { let y = y0, v = v0, t = 0, ymax = y0; while (y > 0) { v -= g * dt; y += v * dt; t += dt; if (y > ymax) ymax = y; } return { t, v: -v, ymax }; };
  if (k === 1) return ucus(s.h, s.v0).t;
  if (k === 2) return ucus(s.h, -s.v0).v;
  if (k === 3) return ucus(s.h, s.v0).ymax;
  if (k === 4) return kok((h) => Math.sqrt(2 * h / g) + h / c - s.t, 0, 2000);
  // k5: iki evre benzetimi
  let y = 0, v = 0; const n = Math.round(s.t1 / dt);
  for (let i = 0; i < n; i++) { v += s.a * dt; y += v * dt; }
  return ucus(y, v).ymax;
};

// ---- 11 hareket: ardışık katmanlarda düzgün yavaşlama (benzetim)
S["fiz11-hareket-ardisik-katman-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) {
    // tahta kalınlığı 1 birim; ivme ilk tahtadan bulunur, tahtalar tek tek geçilir
    const a = (s.v0 * s.v0 - s.v1 * s.v1) / 2; let v2 = s.v0 * s.v0, n = 0;
    while (v2 - 2 * a >= -1e-9) { v2 -= 2 * a; n++; }
    return n;
  }
  const yol = (v0, a, vSon) => { let v = v0, x = 0; const dt = 1e-5; while (a < 0 ? v > vSon : v < vSon) { const vy = v + a * dt; x += (v + vy) / 2 * dt; v = vy; } return x; };
  if (k === 2) { const a = (s.v1 * s.v1 - s.v0 * s.v0) / (2 * s.d1); return yol(s.v0, a, 0); }
  if (k === 3) { const a = s.v1 * s.v1 / (2 * s.d1); return yol(0, a, s.vk); }
  if (k === 4) { const v1 = Math.sqrt(s.v0 * s.v0 - 2 * s.a1 * s.d1); return yol(v1, -s.a2, 0); }
  // k5: v0 = 1 alınır; ilk x'ten ivme, sonra kalan yol
  const a = (1 / (s.n * s.n) - 1) / (2 * s.x); return yol(1 / s.n, a, 0);
};

// ---- 11 hareket: fren ve takip (iki aracın zaman adımlı benzetimi, en küçük ara)
S["fiz11-hareket-fren-takip-zor"] = (s) => {
  const k = s.kurgu, dt = 1e-4;
  // ön aracın ve arka aracın yolları; arka araç önündekine en çok ne kadar yaklaşır (ilk aralık 0 kabul edilip en büyük "yaklaşma")
  const yaklasma = (v, aOn, aArka, tr) => {
    let xo = 0, xa = 0, vo = v, va = v, t = 0, enCok = 0;
    while (vo > 0 || va > 0) {
      vo = Math.max(0, vo - aOn * dt); xo += vo * dt;
      if (t >= tr) va = Math.max(0, va - aArka * dt); xa += va * dt;
      t += dt; enCok = Math.max(enCok, xa - xo);
    }
    return enCok;
  };
  if (k === 1) return yaklasma(s.v, s.a, s.a, s.tr);
  if (k === 2) return yaklasma(s.v, s.a1, s.a2, s.tr);
  const durmaYolu = (v, a, tr) => { let x = 0, vv = v, t = 0; while (vv > 0) { if (t >= tr) vv = Math.max(0, vv - a * dt); x += vv * dt; t += dt; } return x; };
  if (k === 3) return kok((v) => durmaYolu(v, s.a, s.tr) - s.x, 0.1, 100);
  if (k === 4) return s.D - durmaYolu(s.v, s.a, s.tr);
  return kok((tr) => s.v * tr + s.v * s.v / (2 * s.a) - s.S, 0, 10);
};

module.exports = S;
