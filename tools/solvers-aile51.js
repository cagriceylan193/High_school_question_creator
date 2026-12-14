// questions/fizik-*-aile51.js için bağımsız çözümler (K14, #116): şablon formüllerini kullanmaz; hareketi zaman adımlarıyla
// benzetir, bilinmeyeni ikiye bölmeyle (bisection) arar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const DT = 1e-5;

// ---- atış: yatay atış, düşüş h olana dek adım adım; {t, x, v} ----
function yatayUc(v0, h, g) {
  let y = 0, vy = 0, x = 0, t = 0;
  while (true) {
    const yn = y + vy * DT + 0.5 * g * DT * DT;
    if (yn >= h) { const k = (h - y) / (yn - y); t += DT * k; x += v0 * DT * k; vy += g * DT * k; return { t, x, v: Math.hypot(v0, vy) }; }
    y = yn; vy += g * DT; x += v0 * DT; t += DT;
  }
}
// verilen düşüşte x'e ulaştıran v0'ı ikiye bölmeyle bul
function hedefV0(h, x, g) { let a = 0, b = 500; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (yatayUc(m, h, g).x < x) a = m; else b = m; } return (a + b) / 2; }
S["yazili-atis-yatay-hedef-hizi"] = { parts: {
  0: (s) => yatayUc(1, s.h, s.g).t,
  1: (s) => hedefV0(s.h, s.x, s.g),
  2: (s) => yatayUc(hedefV0(s.h, s.x, s.g), s.h, s.g).v,
} };

// eğik atış: v0 ve metindeki sin/cos ile adım adım; aynı düzleme dönüş {T, R, H, vTepe (en küçük hız)}
function egikUc(v0, sn, c, g) {   // sn, c: metinde verilen sin θ, cos θ
  const vx = v0 * c; let vy = v0 * sn, y = 0, t = 0, H = 0, vmin = Math.hypot(vx, vy); const dt = 1e-4;
  while (true) {
    const yn = y + vy * dt - 0.5 * g * dt * dt, vyn = vy - g * dt;
    if (vy > 0 && vyn <= 0) { H = y + vy * vy / (2 * g); vmin = vx; }   // adım içinde tepe: düşey hız sıfırdan geçer
    if (yn < 0 && t > 0) { const k = y / (y - yn); t += dt * k; return { T: t, R: vx * t, H, vmin }; }
    y = yn; vy = vyn; t += dt;
  }
}
// moda göre ölçülen niceliği (R, T ya da H) veren v0'ı ikiye bölmeyle bul
function olcumV0(s) {
  const hedef = [s.R, s.T, s.H][s.mode], k = ["R", "T", "H"][s.mode]; let a = 0, b = 200;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (egikUc(m, s.sn, s.c, s.g)[k] < hedef) a = m; else b = m; }
  return (a + b) / 2;
}
S["yazili-atis-egik-olcumden-hiz"] = { parts: {
  0: (s) => olcumV0(s) * s.sn,
  1: (s) => olcumV0(s),
  2: (s) => egikUc(olcumV0(s), s.sn, s.c, s.g).vmin,
} };

// engel: genel atış adım adım (vx, vy, y0); d hizasındaki yükseklik ve yere iniş x'i
function genelUc(s) {
  let x = 0, y = s.y0, vy = s.vy, t = 0, yd = NaN; const dt = 1e-5;
  while (true) {
    const xn = x + s.vx * dt, yn = y + vy * dt - 0.5 * s.g * dt * dt;
    if (isNaN(yd) && xn >= s.d) { const k = (s.d - x) / (xn - x); yd = y + (yn - y) * k; var td = t + dt * k; }
    if (yn < 0 && t > 0) { const k = y / (y - yn); return { td, yd, xL: x + (xn - x) * k }; }
    x = xn; y = yn; vy -= s.g * dt; t += dt;
  }
}
S["yazili-atis-engel-ustunden"] = { parts: {
  0: (s) => genelUc(s).td,
  1: (s) => genelUc(s).yd - s.H,
  2: (s) => genelUc(s).xL - s.d,
} };

// karşılaşma: iki cisim ayrı ayrı adım adım; A t = 0'da (xA, hA, vAy) ile, B t = τ'da (0, 0) noktasından (vbx, vby) ile başlar.
// Karşılaşma: B, A'nın yatay hizasına geldiğinde (xA > 0) ya da düşey konumlar kesiştiğinde (xA = 0). Dönen süre B'nin atılışından ölçülür.
function karsilas(o) {
  const dt = 1e-5; let t = 0, yA = o.hA, vA = o.vAy, xB = 0, yB = 0, vB = o.vby, bas = false, onceki = null;
  while (t < 20) {
    if (!bas && t >= o.tau - 1e-12) bas = true;
    const yAn = yA + vA * dt - 0.5 * o.g * dt * dt, vAn = vA - o.g * dt;
    let yBn = yB, vBn = vB, xBn = xB;
    if (bas) { yBn = yB + vB * dt - 0.5 * o.g * dt * dt; vBn = vB - o.g * dt; xBn = xB + o.vbx * dt; }
    if (bas) {
      let k = null;
      if (o.xA > 0) { if (xBn >= o.xA) k = (o.xA - xB) / (xBn - xB); }
      else { const d0 = yB - yA, d1 = yBn - yAn; if (d0 * d1 <= 0 && d0 !== d1) k = d0 / (d0 - d1); }
      if (k !== null) {
        const tB = t + dt * k - o.tau, vy = vB - o.g * dt * k;
        return { tb: tB, hm: yB + (yBn - yB) * k, vb: Math.hypot(o.vbx, vy) };
      }
    }
    yA = yAn; vA = vAn; yB = yBn; vB = vBn; xB = xBn; t += dt;
  }
  return { tb: NaN, hm: NaN, vb: NaN };
}
const kurKars = (s) => {
  if (s.vbx > 0) return { hA: s.h, vAy: 0, xA: s.L, tau: 0, vbx: s.vbx, vby: s.vby, g: s.g };             // nişan alıp atış
  if (s.vA) return { hA: s.h, vAy: -s.vA, xA: 0, tau: 0, vbx: 0, vby: s.v0, g: s.g };                     // ikisi de ilk hızlı
  if (s.h === undefined) return { hA: 0, vAy: s.v0, xA: 0, tau: s.dt, vbx: 0, vby: s.v0, g: s.g };        // jonglör
  return { hA: s.h, vAy: 0, xA: 0, tau: s.dt || 0, vbx: 0, vby: s.v0, g: s.g };                           // serbest bırakma (+ gecikme)
};
S["yazili-atis-karsilasma-bagil"] = { parts: {
  0: (s) => karsilas(kurKars(s)).tb,
  1: (s) => karsilas(kurKars(s)).hm,
  2: (s) => karsilas(kurKars(s)).vb,
} };

// deneme yükü: Coulomb yasasıyla SI birimlerinde Q'yu bul, sonra E = kQ/r²
const K9 = 9e9;
function denemeAlan(s) {
  const F = s.dm > 0 ? s.dm * 1e-6 * 10 : s.F * 1e-6, q = s.q0 * 1e-9, r = s.r1 / 100;
  const rp = (s.px > 0 ? Math.hypot(s.px, s.py) : s.r2) / 100;
  const Q = F * r * r / (K9 * q);
  return { E: K9 * Q / (r * r) / 1e3, Q: Q * 1e6, EP: K9 * Q / (rp * rp) / 1e3 };
}
S["yazili-elektrostatik-deneme-yuku-alan"] = { parts: {
  0: (s) => denemeAlan(s).E,
  1: (s) => denemeAlan(s).Q,
  2: (s) => denemeAlan(s).EP,
} };

// askıda damla: SI birimlerinde qE = mg; kütle verilmemişse yarıçaptan (π = 3, ρ = 1000 kg/m³)
function damla(s) {
  const E = s.V / (s.d / 100), m = s.r > 0 ? 1000 * (4 / 3) * 3 * Math.pow(s.r * 1e-6, 3) : s.mm * 1e-15, q = m * s.g / E;
  return { E: E / 1e3, q: q / 1e-19, n: q / 1.6e-19 };
}
S["yazili-elektrostatik-damla-denge"] = { parts: {
  0: (s) => damla(s).E,
  1: (s) => damla(s).q,
  2: (s) => damla(s).n,
} };

// levha sapması: zaman adımlarıyla (dik doğrultuda sabit kuvvet) parçacığı levha boyunca ilerlet
function sapma(s) {
  const q = s.q, m = s.m;
  const v0 = s.U0 > 0 ? Math.sqrt(2 * 1.6e-19 * s.U0 / m) : s.v0;
  const E = s.V / (s.d / 100), a = q * E / m, L = s.L / 100, N = 20000, dt = L / v0 / N;
  let x = 0, y = 0, vy = 0, t = 0;
  for (let i = 0; i < N; i++) { y += vy * dt + 0.5 * a * dt * dt; vy += a * dt; x += v0 * dt; t += dt; }
  return { t: t * 1e9, y: y * 1e3, vy: vy / 1e5 };
}
S["yazili-elektrostatik-levha-sapma"] = { parts: {
  0: (s) => sapma(s).t,
  1: (s) => sapma(s).y,
  2: (s) => sapma(s).vy,
} };

// düşey alan: kuvvetleri SI'da yönleriyle topla (aşağı +), sonra zaman adımlarıyla h yolunu al
function duseyAlan(s) {
  const q = s.q * 1e-9, m = s.m * 1e-6, E = s.V * 1e3 / (s.d / 100);
  const yukIsaret = s.qs, alanAsagi = s.us > 0 ? 1 : -1;            // üst levha + ise alan aşağı
  const Fe = q * E, Fy = yukIsaret * alanAsagi * Fe, a = (m * s.g + Fy) / m;   // aşağı yönlü ivme
  let y = 0, vy = s.md * s.u; const H = s.h / 100, dt = 1e-6;            // aşağı +, hedef: md yönünde H
  for (let i = 0; i < 5e6; i++) { const yn = y + vy * dt + 0.5 * a * dt * dt; const vn = vy + a * dt; if (s.md * yn >= H) { const k = (H - s.md * y) / (s.md * (yn - y)); vy = vy + (vn - vy) * k; break; } y = yn; vy = vn; }
  return { F: Fe * 1e3, a: Math.abs(a), v: Math.abs(vy) };
}
S["yazili-elektrostatik-dusey-alan-ivme"] = { parts: {
  0: (s) => duseyAlan(s).F,
  1: (s) => duseyAlan(s).a,
  2: (s) => duseyAlan(s).v,
} };

// mekanik enerji kaybı: iki konumda Ek ve Ep ayrı ayrı (SI), kayıp oranı
function kayip(s) {
  const Ek = (v) => s.m * v * v / 2, Ep = (h) => s.m * s.g * h;
  const A = Ek(s.v1) + Ep(s.h1), B = Ek(s.v2) + Ep(s.h2);
  return { A, B, p: (A - B) / A * 100 };
}
S["yazili-enerji-mekanik-kayip-yuzde"] = { parts: {
  0: (s) => kayip(s).A,
  1: (s) => kayip(s).B,
  2: (s) => kayip(s).p,
} };

// gereken sıkışma: bırakılan yayın enerjisini x'e göre ikiye bölmeyle ara; hedef enerji ayrı ayrı toplanır (SI)
function gerekliX(s) {
  const hedef = s.m * s.vt * s.vt / 2 + s.m * s.g * s.ht + s.fs * s.Ls;
  let lo = 0, hi = 2;
  for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if (s.k * x * x / 2 < hedef) lo = x; else hi = x; }
  return { E: hedef, x: lo * 100, F: s.k * lo };
}
S["yazili-enerji-yay-gerekli-sikisma"] = { parts: {
  0: (s) => gerekliX(s).E,
  1: (s) => gerekliX(s).x,
  2: (s) => gerekliX(s).F,
} };

// açılı kuvvet: kuvvet bileşenleri, Newton'un 2. yasasıyla ivme, adım adım hız; işler ayrı ayrı
function aciliIs(s) {
  const Fx = s.F * s.c, Fy = s.sg * s.F * s.sn, N = s.m * s.g - Fy, fk = s.mu * N, a = (Fx - fk) / s.m;
  let x = 0, v = s.v0; const dt = 1e-5;
  while (x < s.d) { const xn = x + v * dt + 0.5 * a * dt * dt; if (xn >= s.d) { v = Math.sqrt(v * v + 2 * a * (s.d - x)); break; } x = xn; v += a * dt; }
  return { WF: Fx * s.d, Ws: fk * s.d, v };
}
S["yazili-enerji-acili-kuvvet-is"] = { parts: {
  0: (s) => aciliIs(s).WF,
  1: (s) => aciliIs(s).Ws,
  2: (s) => aciliIs(s).v,
} };

// yaya çarpma: hareket doğrultusunda adım adım (ağırlık bileşeni g·s, yay kuvveti k·x), en büyük şekil değişimi ve kuvvet sayısal bulunur
function yayaCarp(v) {
  const dt = 1e-6, gs = v.g * v.s;
  const hh = v.h != null ? v.h : v.L != null ? v.L : v.d * v.sn;
  let vv = Math.sqrt(v.u * v.u + 2 * v.g * hh), x = 0; const v1 = vv;
  while (vv > 0) { const a = gs - v.k * x / v.m; vv += a * dt; x += vv * dt; }
  return { v1, x, F: v.k * x };
}
S["yazili-enerji-yaya-dusme-sikisma"] = { parts: {
  0: (s) => yayaCarp(s).v1,
  1: (s) => yayaCarp(s).x,
  2: (s) => yayaCarp(s).F,
} };

module.exports = S;
