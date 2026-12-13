// questions/fizik-kuvvet-aile42.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR A ===== (11 kuvvet zor, 11 atış orta; B'nin bölümüne dokunulmaz)
// Bağımsız çözüm: iş–enerji teoremi, itme–momentum ve ikiye bölme ile (şablonun ivme/kinematik formüllerini kullanmaz). g = 10 m/s².
const A_g = 10;
function A_kok(fn, lo, hi) { let flo = fn(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; }
S["fiz11-kuvvet-ayrilma-sonrasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const KE = (s.m2 - s.mu * s.m1) * A_g * s.h, v2 = 2 * KE / (s.m1 + s.m2); return 0.5 * s.m1 * v2 / (s.mu * s.m1 * A_g); } // sistemin işi → kinetik enerji; sürtünmenin işi
  if (k === 2) { const v2 = 2 * (s.m1 - s.m2) * A_g * s.h / (s.m1 + s.m2); return s.h + 0.5 * s.m2 * v2 / (s.m2 * A_g); } // ½m₂v² = m₂g·Δh
  if (k === 3) { const sn = s.s === 1 ? Math.sin(Math.PI / 6) : 0.6, v2 = 2 * (s.m2 - s.m1 * sn) * A_g * s.h / (s.m1 + s.m2); return v2 / (2 * A_g * sn); }
  if (k === 4) { const m = s.m, T = s.T, v = (T - m * A_g) * s.t1 / m, h = v * s.t1 / 2; return A_kok((t) => h + v * t - 0.5 * A_g * t * t, 1e-9, 100); } // itme; ortalama hız; düşüş kökü
  const sn = s.s === 1 ? 0.5 : 0.6, v = (s.F - s.m * A_g * sn) * s.t1 / s.m; return 2 * s.m * v / (s.m * A_g * sn); // itme: m·Δv = (m g sinα)·t
};
// ivmeli araç: cismin denge/sınır koşulu ikiye bölmeyle aranır (a bilinmeyen), sonra araç için iş/itme
S["fiz11-kuvvet-ivmeli-arac-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const th = Math.atan(s.tq), T = A_g / Math.cos(th), a = T * Math.sin(th); return s.M * a + s.f; } // birim kütleli sarkaç: T cosθ = g
  if (k === 2) { const a = A_kok((a) => s.mu * s.m * a - s.m * A_g, 0, 1000); return (s.M + s.m) * a; }       // μ·N = m·g sınırı
  if (k === 3) { const a = A_kok((a) => s.mu * A_g * 0.8 - (A_g * 0.6 + a), 0, 100); return s.v / a; }         // gereken sürtünme = en büyük statik
  if (k === 4) return 0.5 * s.m * s.v0 * s.v0 / s.d;                                                            // kemerin işi = yolcunun kinetik enerjisi
  const al = Math.atan(s.tq), N = A_g / Math.cos(al); return N * Math.sin(al) * s.t;                               // itme: m·v = N sinα·t (m = 1)
};
// itişme: iki cisim ayrı ayrı adım adım (yarı-kapalı Euler, küçük adım) benzetilir; uzaklık/süre benzetimden okunur
const A_sim = (a, x0, v0, tSon, dur) => { let x = x0, v = v0, t = 0; const h = 1e-5; while (t < tSon) { const ac = a(v, t); const vy = v + ac * h; if (dur && v > 0 && vy <= 0) { x += v * v / (2 * -ac); return { x, v: 0, t }; } x += (v + vy) / 2 * h; v = vy; t += h; } return { x, v, t }; };
S["fiz11-kuvvet-itisme-ayrilma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // her kızak: itme evresi (F − μmg), sonra yalnız sürtünme; artış = ayrılmadan sonraki kayma yolları toplamı
    const kay = (m) => { const p = A_sim(() => s.F / m - s.mu * A_g, 0, 0, s.dt); return A_sim(() => -s.mu * A_g, 0, p.v, 1e4, true).x; };
    return kay(s.m1) + kay(s.m2);
  }
  if (k === 2) { const p = A_sim(() => s.F / s.m1, 0, 0, s.dt); return s.L / p.v; } // itme sonrası sabit hız
  if (k === 3) return A_kok((t) => 0.5 * (s.T / s.m1) * t * t + 0.5 * (s.T / s.m2) * t * t - s.L, 0, 100);
  if (k === 4) { const p = A_sim(() => (s.F - s.f) / s.m, 0, 0, s.dt); return p.x + A_sim(() => -s.f / s.m, 0, p.v, 1e4, true).x; }
  const t = A_kok((t) => 0.5 * ((s.T - s.f1) / s.m1 + (s.T - s.f2) / s.m2) * t * t - s.L, 0, 100);
  return 0.5 * ((s.T - s.f1) / s.m1) * t * t;
};
// atış: sabit g altında adım adım (her adım kesin kinematik) uçuş benzetimi; y0'dan başlayıp y ≤ ySon olunca durur
const A_ucus = (vx, vy, y0 = 0, ySon = 0) => { let x = 0, y = y0, w = vy, t = 0, ym = y0, ttepe = 0; const h = 1e-3;
  for (let i = 0; i < 2e6; i++) { const yy = y + w * h - 0.5 * A_g * h * h, ww = w - A_g * h;
    if (w > 0 && ww <= 0) { ttepe = t + w / A_g; ym = y + w * w / (2 * A_g); }
    if (t > 0 && yy <= ySon && ww < 0) { const a = -0.5 * A_g, b = w, c = y - ySon, d = (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a); return { x: x + vx * d, t: t + d, ym, ttepe, vy: w - A_g * d }; }
    x += vx * h; y = yy; w = ww; t += h; }
  return { x, t, ym, ttepe, vy: w }; };
S["fiz11-atis-tepe-menzil-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const vy = A_kok((q) => A_ucus(0, q).ym - s.H, 0, 200), T = A_ucus(0, vy).t; return Math.hypot(s.R / T, vy); }
  if (k === 2) { const vy = A_kok((q) => { const u = A_ucus(1, q); return u.ym / u.x - s.H / s.R; }, 0.01, 50); return vy; } // vx = 1
  if (k === 3) { const vy = A_kok((q) => A_ucus(0, q).ym - s.dh, 0, 100); return s.d / A_ucus(0, vy).ttepe; }
  if (k === 4) { const tq = s.s === 1 ? 0.75 : 1, u = A_ucus(1, tq); return s.R * u.ym / u.x; }
  const vy = A_kok((q) => A_ucus(0, q).ttepe - s.t, 0, 200); return Math.hypot(s.vt, vy);
};
S["fiz11-atis-yatay-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return A_kok((h) => { const u = A_ucus(s.v0, 0, h, 0); return Math.hypot(s.v0, u.vy) - s.v; }, 0.001, 10);
  if (k === 2) { const t = [0.6, 0.6, 0.8, 0.8, 0.9, 1, 1.2, 1.2, 1.2, 1.5, 2][s.c - 1]; let w = 0; const h = 1e-4; for (let q = 0; q < Math.round(t / h); q++) w -= A_g * h; return A_kok((vx) => Math.hypot(vx, w) - s.v, 0, 100); }
  if (k === 3) return A_kok((v0) => { const u = A_ucus(v0, 0, s.h, 0); return s.tq * v0 + u.vy; }, 0.01, 100); // |vy|/v0 = tan θ
  if (k === 4) return A_kok((g) => s.v0 * Math.sqrt(2 * s.h / g) - s.x, 0.01, 1000) ;
  return A_kok((v0) => A_ucus(v0, 0, s.h, 0).x - s.x, 0.01, 200);
};
S["fiz11-atis-hareketli-hedef-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const p = A_ucus(s.u, 0, s.h, 0); return (p.x - s.d) / p.t; }           // paketin yere göre yolu − baştaki ara = kamyonetin yolu
  if (k === 2) { const p = A_ucus(s.v0, 0, s.h, 0); return p.x + s.vb * p.t; }
  if (k === 3) { const vy = A_kok((q) => A_ucus(0, q).ym - s.H, 0, 100); return s.L / A_ucus(0, vy).t; }
  if (k === 4) return A_kok((h) => A_ucus(s.v, 0, h, 0).x - s.d, 1, 5000);
  const p = A_ucus(1, 0, s.h, 0); return s.vt - s.d / p.t;                                     // yere göre yatay hız = v − u
};
// ===== YAZAR A SON =====

// ===== YAZAR B ===== (questions/fizik-kuvvet9-aile42.js, questions/fizik-enerji-aile42.js): şablon formüllerini kullanmaz;
// bilinmeyeni ikiye bölmeyle arar ya da hareketi küçük zaman adımlarıyla benzetir.
const B = (() => {
  const g = 10;
  const kok = (fn, a, b) => { let fa = fn(a); for (let i = 0; i < 70; i++) { const m = (a + b) / 2, fm = fn(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
  // sabit ivmeli hareketi dt adımlarıyla benzet: dur(x, v, t) true olunca {x, v, t}
  const benzet = (a, v0, dur, dt = 1e-3) => { let x = 0, v = v0, t = 0; for (let i = 0; i < 5e6 && !dur(x, v, t); i++) { x += v * dt + a * dt * dt / 2; v += a * dt; t += dt; } return { x, v, t }; };
  return { g, kok, benzet };
})();
S["fiz9-kuvvet-dusey-net-kuvvet-zor"] = (s) => {
  const { g, kok, benzet } = B, k = s.kurgu;
  if (k === 1) return kok((T) => ((T - s.m * g) / s.m) * s.t - s.v, s.m * g, s.m * g * 10);
  if (k === 2) return kok((T) => benzet((T - s.m * g) / s.m, 0, (x) => x >= s.h).v - s.v, s.m * g + 1e-6, s.m * g * 3);
  if (k === 3) return kok((T) => { const a = (T - s.m * g) / s.m; return s.v / a - s.t; }, s.m * g * 1.0001, s.m * g * 5); // aşağı v, yukarı a: durma süresi
  if (k === 4) return benzet(s.F / s.m - g, 0, (x, v, t) => t >= s.t - 1e-9).x;
  return benzet(g - s.T / s.m, 0, (x) => x >= s.h).v;
};
S["fiz9-kuvvet-kutle-agirlik-zor"] = (s) => {
  const { g, kok, benzet } = B, k = s.kurgu;
  if (k === 1) { const m = kok((mm) => mm * 1.6 - s.GA, 0, 1e4); return (s.F - s.mu * m * g) / m; }
  if (k === 2) { const m = kok((mm) => mm * g - s.G, 0, 1e4); return kok((F) => F - s.mu * m * 1.6, 0, 1e5); }
  if (k === 3) { const m = kok((mm) => benzet(s.F / mm, 0, (x, v, t) => t >= s.t - 1e-9).v - s.v, 0.5, 500); return m * g; }
  if (k === 4) { const G = kok((GG) => s.mu * GG - s.F0, 0, 1e5), m = G / g; return benzet((s.F1 - s.mu * m * g) / m, 0, (x, v, t) => t >= s.t - 1e-9).v; }
  const m = kok((mm) => mm * 1.6 - s.GA, 0, 1e4); return kok((T) => (T - m * g) / m - s.a, 0, 1e5);
};
S["fiz9-kuvvet-kayarak-durma-zor"] = (s) => {
  const { g, kok, benzet } = B, k = s.kurgu, dur = (x, v) => v <= 0;
  if (k === 1) { const r = benzet(-s.mu1 * g, s.v0, (x) => x >= s.d1); return benzet(-s.mu2 * g, r.v, dur).x; }
  if (k === 2) return s.v * s.tr + benzet(-s.mu * g, s.v, dur).x;
  if (k === 3) { const f = s.F0; return benzet(-f / s.m, s.v, dur).x; }
  if (k === 4) return kok((mu) => benzet(-mu * g, 2 * s.d / s.t, dur).t - s.t, 0.001, 2); // v0 ortalama sürat tanımından, μ süre koşulundan
  const mu = kok((m) => benzet(-m * g, s.v1, dur).x - s.d1, 0.01, 5);
  return benzet(-mu * g, s.v2, dur).x;
};

S["fiz10-enerji-guc-sure-orta"] = (s) => {
  const k = s.kurgu, { kok } = B; // E = P·t bağıntısında bilinmeyeni ikiye bölmeyle arar
  if (k === 1) return kok((t) => s.P * 60 * t - 1000 * s.E, 0, 1000);            // dk
  if (k === 2) return kok((t) => s.P * (t / 60) - s.E, 0, 10000);                 // dk, Wh
  if (k === 3) return kok((P) => (P / 1000) * s.tg - s.E, 0, 1e6);                // W
  if (k === 4) return kok((t) => s.C * s.p1 / 100 + s.P * t - s.C * s.p2 / 100, 0, 1000); // saat
  return kok((hd) => (s.P / 1000) * hd * 30 - s.E, 0, 24);                        // saat/gün
};

S["fiz10-enerji-kinetik-oran-orta"] = (s) => {
  const k = s.kurgu, { kok } = B, ke = (m, v) => m * v * v / 2;
  if (k === 1) { const m = kok((m) => ke(m, s.v1) - s.E1, 0, 1e4); return kok((v) => ke(m, v) - s.E2, 0, 1e4); }
  if (k === 2) { const m = kok((m) => ke(m, s.v1) - s.E1, 0, 1e4); return ke(m, s.v2) - s.E1; }
  if (k === 3) { const E = ke(s.mk + s.mc, s.v1); return kok((v) => ke(s.mk, v) - E, 0, 1000); }
  if (k === 4) { const E = ke(1, s.v) * (1 - s.x / 100); return kok((v) => ke(1, v) - E, 0, 1000); }
  return ke(1000 * s.mT, s.vT) / 1000; // ton → kg, sonuç kJ
};

S["fiz10-enerji-mekanik-toplam-orta"] = (s) => {
  const k = s.kurgu, { g, kok, benzet } = B, ke = (m, v) => m * v * v / 2;
  if (k === 1) return kok((v) => s.m * g * s.h + ke(s.m, v) - s.E, 0, 1000);
  if (k === 2) return kok((h) => s.m * g * h + ke(s.m, s.v) - s.E, 0, 1e5);
  if (k === 3) return kok((m) => m * g * s.h + ke(m, s.v) - s.E, 0, 1e4);
  if (k === 4) { const EA = s.m * g * s.hA + ke(s.m, s.vA); return kok((v) => s.m * g * s.hB + ke(s.m, v) - EA, 0, 1000); }
  return s.h1 + benzet(-g, s.v1, (x, v) => v <= 0).x; // yukarı hareketi durana dek benzet
};

module.exports = S;
