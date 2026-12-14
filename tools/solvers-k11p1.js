// Bağımsız çözücüler — k11p1 (#106). Kalıp formüllerini kopyalamaz:
// kinematik sorularında yalnız x(t) = x₀ + v₀t + ½at² ve v(t) = v₀ + at kullanılır, bilinmeyen kök bularak
// ya da iki denklemli doğrusal sistemle çözülür (v² = v₀² + 2ax ve "orta an" kısayolu kullanılmaz);
// atış sorularında yörünge bileşenlerle kurulup yere varış anı kök bulmayla hesaplanır (enerji korunumu
// kullanılmaz); kubbe sorularında cismin küre üzerindeki açısal hareketi RK4 ile adım adım benzetilir ve
// tepki kuvvetinin sıfırlandığı an aranır.
"use strict";
const S = {};
const g = 10;
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 80; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const X = (v0, a, t) => v0 * t + (a * t * t) / 2;
const V = (v0, a, t) => v0 + a * t;
// x = D konumuna ilk varış anı (ileri hareket, D > 0)
const varis = (v0, a, D) => {
  const T = a < 0 ? -v0 / a : 1e4;
  return kok((t) => X(v0, a, t) - D, 0, T);
};
// v0 ile başlayıp D yolunda V hızına ulaşan hareketin ivmesi (zaman denklemleriyle)
const ivmeBul = (v0, Vs, D) => kok((a) => { const t = varis(v0, a, D); return V(v0, a, t) - Vs; }, -(v0 * v0) / (2 * D) + 1e-9, 1e3);

S["fiz11-hareket-v2-konum-grafigi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ivmeBul(s.v0, s.V, s.D);
  if (k === 2) { const a = -kok((b) => X(s.v0, -b, s.v0 / b) - s.D, 1e-6, 1e3); const t = varis(s.v0, a, s.p * s.D); return V(s.v0, a, t); }
  if (k === 3) { const a = kok((b) => V(0, b, varis(0, b, s.D)) - s.V1, 1e-6, 1e3); return varis(0, a, s.X2); }
  if (k === 4) { const a = -kok((b) => X(s.v0, -b, s.v0 / b) - s.D, 1e-6, 1e3); return kok((t) => V(s.v0, a, t), 0, 1e3); }
  if (k === 5) { const a = ivmeBul(s.v0, s.V, s.D); const ts = -s.v0 / a; return X(s.v0, a, ts); }
};

// Yön değiştiren hareket: dönüş anını kökle bul, yolu iki parçada topla
const yolHesap = (v0, a, t) => {
  const tt = kok((u) => V(v0, a, u), 0, 1e4);
  if (t <= tt) return Math.abs(X(v0, a, t));
  return Math.abs(X(v0, a, tt)) + Math.abs(X(v0, a, t) - X(v0, a, tt));
};
S["fiz11-hareket-yon-degistirme-yol-orta"] = (s) => {
  const k = s.kurgu, a = -s.a;
  if (k === 1) return yolHesap(s.v0, a, s.t);
  if (k === 2) return -X(s.v0, a, s.t);
  if (k === 3) return yolHesap(s.v0, a, s.t) / s.t;
  if (k === 4) return Math.abs(X(s.v0, a, s.t)) / s.t;
  if (k === 5) { const td = kok((u) => X(s.v0, a, u), -s.v0 / a, 1e4); return yolHesap(s.v0, a, td); }
};

// Eşit bölümler: A'daki hız u ve ivme b için X(t1) = d, X(t1 + t2) = 2d doğrusal sistemi (Cramer)
const sistem = (d, t1, t2) => {
  const T = t1 + t2, a11 = t1, a12 = (t1 * t1) / 2, a21 = T, a22 = (T * T) / 2, det = a11 * a22 - a12 * a21;
  return { u: (d * a22 - a12 * 2 * d) / det, b: (a11 * 2 * d - d * a21) / det };
};
S["fiz11-hareket-esit-bolum-sureleri-zor"] = (s) => {
  const k = s.kurgu, { u, b } = sistem(s.d, s.t1, s.t2);
  if (k === 1) return b;
  if (k === 2) return u;
  if (k === 3) return V(u, b, s.t1 + s.t2);
  if (k === 4) { const vC = V(u, b, s.t1 + s.t2), ts = -vC / b; return X(vC, b, ts); }
  if (k === 5) return V(u, b, s.t1);
};

// Serbest düşme: y yoluna varış süresi (kökle)
const dusus = (gg, y) => kok((t) => (gg * t * t) / 2 - y, 0, 1e3);
S["fiz11-hareket-aralik-gecis-zor"] = (s) => {
  const k = s.kurgu, gg = s.g;
  if (k === 5) return dusus(gg, s.h + s.L) - dusus(gg, s.h);
  const h = kok((y) => dusus(gg, y + s.L) - dusus(gg, y) - s.dt, 1e-9, 1e4);
  if (k === 1 || k === 4) return h;
  if (k === 2) return gg * dusus(gg, h + s.L);
  if (k === 3) return dusus(gg, h + s.L);
};

// Eğik atış, bileşenlerle: θ açısıyla v₀; y = −h düzeyine (ya da +h'ye çıkışta) varış anındaki sürat
const ACILAR = [15, 37, 53, 70];
const yereVaris = (v0, h, ang) => {
  const th = (ang * Math.PI) / 180, vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
  const tTepe = vy / g, t = kok((u) => vy * u - (g * u * u) / 2 + h, tTepe, 1e3);
  return Math.hypot(vx, vy - g * t);
};
const duvarUstu = (v0, h, ang) => {
  const th = (ang * Math.PI) / 180, vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
  const t = kok((u) => vy * u - (g * u * u) / 2 - h, 0, vy / g);
  return Math.hypot(vx, vy - g * t);
};
S["fiz11-enerji-atis-carpma-surati-orta"] = (s) => {
  const k = s.kurgu;
  // Sonuç açıdan bağımsız olmalı: birkaç açı dene, farklıysa NaN döndür
  const ayni = (fn) => { const r = ACILAR.map(fn); return Math.max(...r) - Math.min(...r) < 1e-6 ? r[0] : NaN; };
  if (k === 1) return ayni((a) => yereVaris(s.v0, s.h, a));
  if (k === 2) return kok((h) => yereVaris(s.v0, h, 37) - s.v, 0, 1e4);
  if (k === 3) { const r = [37, 53, 70, 80].filter((a) => (s.v0 * Math.sin((a * Math.PI) / 180)) ** 2 > 2 * g * s.h + 1e-6).map((a) => duvarUstu(s.v0, s.h, a)); return r.length > 1 && Math.max(...r) - Math.min(...r) < 1e-6 ? r[0] : NaN; }
  if (k === 4) { const v = yereVaris(s.v0, s.h, 53); return (s.m * v * v) / 2; }
  if (k === 5) return kok((v0) => yereVaris(v0, s.h, 37) - s.v, 0, s.v);
};

// Küre üstünde kayma: φ düşeyle açı; φ'' = (g/R) sin φ; N/m = g cos φ − R φ'²; N = 0 anını bul (RK4)
const ayrilma = (R, v0) => {
  let phi = 0, w = v0 / R; const h = 2e-4 * Math.sqrt(R / g), f = (p) => (g / R) * Math.sin(p);
  let N = g * Math.cos(phi) - R * w * w;
  for (let i = 0; i < 5e6; i++) {
    const k1p = w, k1w = f(phi), k2p = w + (h / 2) * k1w, k2w = f(phi + (h / 2) * k1p), k3p = w + (h / 2) * k2w, k3w = f(phi + (h / 2) * k2p),
      k4p = w + h * k3w, k4w = f(phi + h * k3p);
    const np = phi + (h / 6) * (k1p + 2 * k2p + 2 * k3p + k4p), nw = w + (h / 6) * (k1w + 2 * k2w + 2 * k3w + k4w), nN = g * Math.cos(np) - R * nw * nw;
    if (nN <= 0) { const r = N / (N - nN); return { phi: phi + r * (np - phi), v: R * (w + r * (nw - w)) }; }
    phi = np; w = nw; N = nN;
  }
  return { phi: NaN, v: NaN };
};
S["fiz11-enerji-kubbe-ayrilma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.R * Math.cos(ayrilma(s.R, 0.001).phi);
  if (k === 2) return s.R * Math.cos(ayrilma(s.R, s.v0).phi);
  if (k === 3) return ayrilma(s.R, 0.001).v;
  if (k === 4) return kok((R) => R * (1 - Math.cos(ayrilma(R, s.v0).phi)) - s.d, Math.max(s.d * 1.01, (s.v0 * s.v0) / g * 1.01), 100);
  if (k === 5) { const v = ayrilma(s.R, s.v0).v; return (s.m * v * v) / 2; }
};

module.exports = S;
