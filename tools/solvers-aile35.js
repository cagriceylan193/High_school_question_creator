// questions/fizik-*-aile35.js için bağımsız çözümler: şablonun kısa formüllerini kullanmaz; durumu sayısal olarak benzetir
// ya da başka bir yoldan (denklem kökleri, enerji, bağıl hareket) hesaplar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const g = 10;

// ---- hareket ----
// düşey atış: y(t) = v t − 5 t²; h seviyesindeki iki kök
const kokler = (v, h) => { const D = v * v - 4 * 5 * h; const r = Math.sqrt(D); return [(v - r) / 10, (v + r) / 10]; };
S["fiz11-hareket-dusey-gecis-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const S2 = Math.sqrt(s.dt * s.dt + 0.8 * s.h); return 5 * S2; }          // kökler toplamı = v/5, çarpımı = h/5
  if (k === 2) { let hm = 0; const v = 5 * Math.sqrt(s.dt * s.dt + 0.8 * s.h); for (let t = 0; t <= 2 * v / g; t += 1e-4) hm = Math.max(hm, v * t - 0.5 * g * t * t); return hm; }
  if (k === 3) { const [a, b] = kokler(s.v0, s.h); return b - a; }
  if (k === 4) { let lo = 0, hi = s.v0 * s.v0 / 20; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; const [a, b] = kokler(s.v0, m); (b - a > s.dt ? lo = m : hi = m); } return (lo + hi) / 2; }
  const [a] = kokler(s.v0, s.h); return Math.abs(s.v0 - g * a);                              // yükselirken t1 anında hız
};

S["fiz11-hareket-ardisik-aralik-orta"] = (s) => {
  const k = s.kurgu, T = s.t;
  const pos = (v0, a, t) => v0 * t + 0.5 * a * t * t;
  // x1, x2 verilerinden iki bilinmeyenli (v0, a) çözüm: x1 = v0 T + a T²/2 ; x1 + x2 = 2 v0 T + 2 a T²
  const bil = () => { const A = s.x1, B = s.x1 + s.x2; const a = (B - 2 * A) / (T * T); const v0 = (A - 0.5 * a * T * T) / T; return { a, v0 }; };
  const { a, v0 } = bil();
  if (k === 1) return a;
  if (k === 2) return v0 + a * T;
  if (k === 3) return -a;
  if (k === 4) return v0;
  return pos(v0, a, 3 * T) - pos(v0, a, 2 * T);
};

S["fiz11-hareket-dusey-karsilasma-orta"] = (s) => {
  const k = s.kurgu, dt = 1e-4;
  // sayısal benzetim: A yukarıdan (başlangıç hızı uA yukarı, gecikme yok), B yerden (T0 gecikmeli)
  const sim = (yA0, uA, vB, T0 = 0) => { let t = 0, yA = yA0, yB = 0, va = uA, vb = vB; while (t < 100) { yA += va * dt; va -= g * dt; if (t >= T0) { yB += vb * dt; vb -= g * dt; } t += dt; if (t >= T0 && yA <= yB) return { t, y: yB, tau: t - T0, va }; } return { t: NaN, y: NaN, tau: NaN, va: NaN }; };
  if (k === 1) return sim(s.d, 0, s.v0).t;
  if (k === 2) return sim(s.d, 0, s.v0, s.T0).tau;
  if (k === 3) return sim(s.d, -s.vA, s.vB).t;
  if (k === 4) { let lo = 1, hi = 100; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; (sim(s.d, s.vA, m).t > s.t ? lo = m : hi = m); } return (lo + hi) / 2; }
  return sim(s.d, s.u, s.v0).y;
};

// ---- kaldırma ----
S["fiz10-kaldirma-iki-sivi-arayuz-orta"] = (s) => {
  const k = s.kurgu;
  // kuvvet dengesi: V = 1 birim hacim, ağırlık = toplam kaldırma
  if (k === 1) { const alt = s.q / 4; return (1 - alt) * 0.8 + alt * 1.0; }
  if (k === 2) { let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; ((1 - m) * 0.9 + m * 1.0 < s.dc ? lo = m : hi = m); } return 100 * (lo + hi) / 2; }
  if (k === 3) { const alt = s.q / 4; return (1 - alt) * 1.0 + alt * 13.6; }
  if (k === 4) { const Vo = s.V * (1 - s.q / 4), Vw = s.V * s.q / 4; return s.dc * s.V * 10 / 1000 - (800 * Vo + 1000 * Vw) * 1e-6 * 10; }
  { const alt = s.q / 4; const dc = s.dc; let lo = 0.8, hi = 3; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; ((1 - alt) * 0.8 + alt * m < dc ? lo = m : hi = m); } return (lo + hi) / 2; }
};

S["fiz10-kaldirma-iki-sivida-dinamometre-orta"] = (s) => {
  const k = s.kurgu, g = 10;
  const SI = (d_gcm3) => d_gcm3 * 1000;
  if (k === 1) { const Vm = (s.G - s.Fw) / (SI(1) * g); return (s.G - s.Fx) / (Vm * g) / 1000; }
  if (k === 2) { const Vm = (s.GA - s.FA) / (SI(1) * g); return s.GB - SI(1) * Vm * g; }
  if (k === 3) { const V = (s.Fw - s.Fx) / ((SI(s.dx) - SI(1)) * g); return V * 1e6; }
  if (k === 4) { const B = (s.M1 - s.M0) / 1000 * g; return s.F + B; }
  const B = 2 * (s.G - s.Fh); return s.G - B;                                              // yarı batık: B/2 ölçüldü
};

S["fiz10-kaldirma-balon-yuk-orta"] = (s) => {
  const k = s.kurgu, g = 10, rhoA = 1.2;
  if (k === 1) { const F = rhoA * s.V * g; return (F - (0.2 * s.V + s.mb) * g) / g; }
  if (k === 2) { const F = rhoA * s.V * g; return (F - (0.9 * s.V + s.mb) * g) / g; }
  if (k === 3) { let lo = 1, hi = 2000; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; (rhoA * m * g >= (0.1 * m + s.mb + s.my) * g ? hi = m : lo = m); } return (lo + hi) / 2; }
  if (k === 4) return rhoA * s.V * g - 0.2 * s.V * g - s.mb * g;
  const net = rhoA * s.V * g - (0.2 * s.V + s.mb) * g; return net / (0.2 * s.V + s.mb);
};

// ---- vektör ----
S["fiz9-vektor-nehir-bilesik-hiz-orta"] = (s) => {
  const k = s.kurgu, hyp = (x, y) => Math.hypot(x, y);
  if (k === 1) return Math.abs(s.vb) + Math.abs(s.vc);                                    // aynı yönde
  if (k === 2) return Math.abs(Math.abs(s.vb) - Math.abs(s.vc));
  if (k === 3) return hyp(s.vb, s.vc);
  if (k === 4) { for (let v = 0.5; v < 100; v += 0.5) if (Math.abs(hyp(v, s.vc) - s.R) < 1e-9) return v; return NaN; }
  return s.vd - (s.vd - s.vw);                                                           // rüzgâr = dron hızı − yere göre hız
};

S["fiz9-vektor-ortalama-surat-hiz-rota-orta"] = (s) => {
  const k = s.kurgu;
  const rota = (legs) => { let x = 0, y = 0, L = 0; for (const [dx, dy] of legs) { x += dx; y += dy; L += Math.abs(dx) + Math.abs(dy); } return { r: Math.hypot(x, y), L }; };
  if (k === 1) return rota([[s.a, 0], [0, s.b]]).r / s.t;
  if (k === 2) return rota([[s.a, 0], [0, s.b], [s.c, 0]]).L / s.t;
  if (k === 3) { for (let b = 1; b < 60; b++) if (Math.abs(rota([[-s.a, 0], [0, -b]]).r - s.v * s.t) < 1e-9) return b; return NaN; }
  if (k === 4) return rota([[s.a, 0], [0, s.b], [-s.c, 0]]).r / s.t;
  const q = rota([[0, s.b], [s.a, 0]]); return (q.L - q.r) / s.t;
};

S["fiz9-vektor-skaler-kat-izgara-orta"] = (s) => {
  const k = s.kurgu, m = (cx, cy) => Math.hypot(cx, cy);
  const K = [s.x0, s.y0], L = [s.x1, s.y1], M = [s.x2, s.y2];
  let R;
  if (k === 1) R = [K[0] + L[0], K[1] + L[1]];
  else if (k === 2) R = [L[0] - K[0], L[1] - K[1]];
  else if (k === 3) R = [2 * K[0] + L[0], 2 * K[1] + L[1]];
  else if (k === 4) R = [K[0] + L[0] + M[0], K[1] + L[1] + M[1]];
  else R = [K[0] - 2 * L[0], K[1] - 2 * L[1]];
  return s.s * m(R[0], R[1]);
};

// ---- dalga ----
S["fiz10-dalga-yanki-iki-yamac-zor"] = (s) => {
  const k = s.kurgu, v = 340;
  if (k === 1) return v * s.t1 / 2 + v * s.t2 / 2;
  if (k === 2) { let lo = 0, hi = 1e5; for (let i = 0; i < 200; i++) { const d = (lo + hi) / 2, t1 = d / v, tt = t1 + (d - s.u * t1) / (v + s.u); (tt < s.t ? lo = d : hi = d); } return (lo + hi) / 2; }
  if (k === 3) { const vs = 1500; return (vs * s.t2 / 2) - (vs * s.t1 / 2); }
  if (k === 4) { let b = s.a; while (2 * (b - s.a) / v < s.dt - 1e-12) b += 0.25; return s.a + b; }
  return 2 * (s.b - s.a) / s.dt;
};

S["fiz10-dalga-ses-iki-ortam-gecikme-zor"] = (s) => {
  const k = s.kurgu, va = 340;
  const fark = (d, v2) => d / va - d / v2;
  const bul = (dt, v2) => { let lo = 0, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; (fark(m, v2) < dt ? lo = m : hi = m); } return (lo + hi) / 2; };
  if (k === 1) return bul(s.dt, 5100);
  if (k === 2) { const ta = 2040 / va; return 2040 / (ta - s.dt); }
  if (k === 3) return fark(s.d, 1500);
  if (k === 4) { let lo = 0, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; (m / 1500 - m / 5100 < s.dt ? lo = m : hi = m); } return (lo + hi) / 2; }
  return bul(s.dt, 1020) / 1020;
};

S["fiz10-dalga-atma-yansima-karsilasma-zor"] = (s) => {
  const k = s.kurgu;
  const karsila = (v) => {                                    // adım adım benzetim: A duvardan yansır, B arkadan gelir
    const dt = 1e-4; let t = 0, xa = s.xa, xb = s.xb, da = 1;
    while (t < 200) { xa += da * v * dt; xb += v * dt; t += dt; if (xa >= s.L) { xa = 2 * s.L - xa; da = -1; } if (da === -1 && xa <= xb) return { t, x: xb }; }
    return { t: NaN, x: NaN };
  };
  if (k === 1) return karsila(s.v).t;
  if (k === 2) { const dt = 1e-4; let xa = s.xa, xb = s.xb, t = 0; while (xa < xb) { xa += s.v * dt; xb -= s.v * dt; t += dt; } return t; }
  if (k === 3) { let lo = 0.1, hi = 50; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; (karsila(m).t > s.t ? lo = m : hi = m); } return (lo + hi) / 2; }
  if (k === 4) return Math.abs(s.b + (-s.a));                                             // sabit uç: A ters döner
  return s.b + s.a;                                                                      // serbest uç: ters dönmez
};

module.exports = S;
