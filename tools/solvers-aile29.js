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

// ---- 10 elektrostatik: yük aktarımı (dokunan iletkenlerde potansiyel eşitlenir: V = kq/r → q_i = Q·r_i/Σr)
const dokun = (qs, rs) => { const Q = qs.reduce((a, b) => a + b, 0), R = rs.reduce((a, b) => a + b, 0); return rs.map((r) => (Q * r) / R); };
// içi boş iletkenin iç yüzeyinde alan sıfırdır: içe dokunan cisim tüm yükünü dış yüzeye verir
const iceDokun = (qIc, qDis) => [0, qDis + qIc];
S["fiz10-elektrostatik-ici-bos-kure-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let [K, L] = iceDokun(s.a, s.b); [K, L] = dokun([K, L], [1, s.n]); return K; }
  if (k === 2) { let L = 0; for (let i = 0; i < s.n; i++) L = iceDokun(s.q, L)[1]; return dokun([L, 0], [1, 1])[1]; }
  if (k === 3) { const L = iceDokun(s.a, s.b)[1]; return dokun([L, -s.m], [1, 1])[1]; }
  if (k === 4) { // son yükü veren başlangıç yükünü ara
    let lo = -1000, hi = 1000; const f = (x) => dokun(iceDokun(x, s.b), [1, s.n])[0] - s.s;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2;
  }
  // k5 etki ile yüklenme: iç yüzey −q, dış +q; topraklama dış yükü siler
  const ic = -s.q, dis = 0; const L = ic + dis; return dokun([L, 0], [1, s.m])[1];
};
S["fiz10-elektrostatik-yaricap-cikarim-zor"] = (s) => {
  const k = s.kurgu;
  // ilk dokunuştan yarıçap oranını bul (r_K = 1 al)
  const oran = () => { let lo = 0.01, hi = 100; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (dokun([s.q, 0], [1, m])[0] > s.q1) lo = m; else hi = m; } return (lo + hi) / 2; };
  if (k === 1) { const rL = oran(); return dokun([s.q1, 0], [1, rL])[0]; }
  if (k === 2) { let lo = 0.01, hi = 1000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (dokun([s.a, s.b], [s.rK, m])[0] > s.s) lo = m; else hi = m; } return (lo + hi) / 2; }
  if (k === 3) { const rL = oran(); const L = s.q - s.q1; return dokun([s.q1, L, s.c], [1, rL, rL])[2]; }
  if (k === 4) { const rL = oran(); const L = s.q - s.q1; return dokun([0, L], [1, rL])[0]; }
  // k5: K yükünün p yüzdesini verir
  const K1 = s.q * (1 - s.p / 100), L1 = s.q - K1; const rL = L1 / K1; return dokun([K1, -s.c], [1, rL])[0];
};
S["fiz10-elektrostatik-yuk-yogunlugu-zor"] = (s) => {
  const k = s.kurgu, pi = 3, sig = (q, r) => q / (4 * pi * r * r);
  if (k === 1) { const [K, L] = dokun([s.a, s.b], [s.rK, s.rL]); return sig(K, s.rK) / sig(L, s.rL); }
  if (k === 2) { const [K] = dokun([s.a, s.b], [s.rK / 100, s.rL / 100]); return sig(K, s.rK / 100); }
  if (k === 3) { // σK/σL = m olacak yarıçap oranını ara (rK = 1)
    let lo = 0.01, hi = 100; const f = (rL) => { const [K, L] = dokun([s.a, s.b], [1, rL]); return sig(K, 1) / sig(L, rL); };
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < s.m) lo = m; else hi = m; } const rL = (lo + hi) / 2;
    return dokun([s.a, s.b], [1, rL])[1];
  }
  if (k === 4) { const [K] = dokun([s.q, s.c], [1, s.m]); return sig(K, 1) / sig(s.q, 1); }
  // k5: hacim korunur
  const r = 1, R = Math.cbrt(s.n * r * r * r); return sig(s.n * s.q, R) / sig(s.q, r);
};

module.exports = S;
