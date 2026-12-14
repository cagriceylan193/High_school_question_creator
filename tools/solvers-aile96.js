// Bağımsız çözücüler — aile-96 (#96). Kalıp formüllerini kopyalamaz: Coulomb sorularında SI birimleriyle
// tek tek kuvvet vektörlerini toplar; atış sorularında hareketi küçük adımlarla sayısal benzetir
// (eğik yüzeye ya da yere çarpma anı), bilinmeyeni kök bularak çözer; kuvvet sorularında Newton'un
// ikinci yasasını bileşenlerle kurar ve limit hızı sayısal düşüşle bulur.
"use strict";
const S = {};
const g = 10, K = 9e9, uC = 1e-6, cm = 0.01;
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 60; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const rad = (d) => (d * Math.PI) / 180;
// q (μC) yükünün (x, y) (cm) noktasındaki Q (μC) yüküne uyguladığı kuvvet [Fx, Fy] (N), εr ortamında
const coulomb = (q, x, y, Q, X, Y, eps = 1) => { const dx = (X - x) * cm, dy = (Y - y) * cm, r = Math.hypot(dx, dy), F = (K * q * uC * Q * uC) / (eps * r * r); return [(F * dx) / r, (F * dy) / r]; };
const merkezBileske = (yukler, Q, eps = 1) => { let fx = 0, fy = 0; yukler.forEach(([q, x, y]) => { const [a, b] = coulomb(q, x, y, Q, 0, 0, eps); fx += a; fy += b; }); return Math.hypot(fx, fy); };
const cokgen = (n, R, qf) => Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + (2 * Math.PI * i) / n; return [qf(i), R * Math.cos(a), R * Math.sin(a)]; });

S["fiz11-coulomb-dielektrik-ortam-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const qq = (s.F * (s.r1 * cm) ** 2) / K; return (K * qq) / (s.eps * (s.r2 * cm) ** 2); } // q1·q2 havadan
  if (k === 2) { const qq = 1e-12, Fh = (K * qq) / (s.r * cm) ** 2; return kok((r) => (K * qq) / (s.eps * (r * cm) ** 2) - Fh, 1e-3, s.r * 10) * 1; }
  if (k === 3) { const qq = (s.F1 * (s.r1 * cm) ** 2) / K; return (K * qq) / ((s.r2 * cm) ** 2 * s.F2); }
  if (k === 4) { const q = (s.q1 - s.q2) / 2; return Math.hypot(...coulomb(q, 0, 0, q, s.r, 0, s.eps)); }
  if (k === 5) { const [a] = coulomb(s.qA, 0, 0, s.qB, s.d1, 0, s.eps), [c] = coulomb(s.qC, s.d1 + s.d2, 0, s.qB, s.d1, 0, s.eps); return Math.abs(a + c); }
};
S["fiz11-coulomb-simetrik-dizilim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return merkezBileske(cokgen(6, s.R, (i) => (i === 0 ? 0 : s.q)), s.Q);
  if (k === 2) return merkezBileske(cokgen(4, s.a / Math.SQRT2, (i) => (i === 0 ? s.q2 : s.q)), s.Q);
  if (k === 3) return merkezBileske(cokgen(8, s.R, (i) => (i === 0 ? -s.q : s.q)), s.Q);
  if (k === 4) return merkezBileske(cokgen(6, s.R, (i) => (i < 2 ? 0 : s.q)), s.Q);
  if (k === 5) return merkezBileske(cokgen(3, s.a / Math.sqrt(3), (i) => (i === 0 ? 2 * s.q : s.q)), s.Q);
};

// Yamaç: tepe (0,0), yüzey y = −x·tanθ (x > 0). Yatay v0 ile atış; çarpmaya kadar benzet.
const yamacAtis = (v0, th) => {
  const tn = Math.tan(rad(th)), dt = 1e-4; let t = 0, x = 0, y = 0, vy = 0, dmax = 0;
  const c = Math.cos(rad(th));
  while (true) { t += dt; x = v0 * t; vy = -g * t; y = -0.5 * g * t * t; const d = (y + x * tn) * c; if (d > dmax) dmax = d; if (y <= -x * tn && t > 1e-3) break; }
  return { t, x, y, L: Math.hypot(x, y), v: Math.hypot(v0, vy), dmax };
};
const aciTh = (s) => (s.sn < 0.7 ? 37 : 53) + 0 * s.sn;
// sin37 = 0,6 yaklaşımı: açıyı sin değerinden geri bul (tam tutarlılık için)
const thDeg = (s) => (Math.asin(s.sn) * 180) / Math.PI;
S["fiz11-atis-egik-duzleme-yatay-atis-zor"] = (s) => {
  const k = s.kurgu, th = thDeg(s); void aciTh;
  if (k === 1) return yamacAtis(s.v0, th).t;
  if (k === 2) return yamacAtis(s.v0, th).L;
  if (k === 3) return kok((v) => yamacAtis(v, th).L - s.L, 0.5, 100);
  if (k === 4) return yamacAtis(s.v0, th).v;
  if (k === 5) return yamacAtis(s.v0, th).dmax;
};
// Rüzgârlı atış: yatay ivme ax, başlangıç (0, h), ilk hız (vx, vy); yere iniş.
const ruzgar = (h, vx, vy, ax) => {
  const dt = 1e-4; let t = 0, x = 0, y = h, ux = vx, uy = vy;
  while (true) { t += dt; ux += ax * dt; uy -= g * dt; x += ux * dt - 0.5 * ax * dt * dt; y += uy * dt + 0.5 * g * dt * dt; if (y <= 0 && t > 1e-3) break; }
  // analitik düzeltme yok: dt küçük, sapma < 1e-3
  return { t, x, v: Math.hypot(ux, uy) };
};
S["fiz11-atis-ruzgar-ivmeli-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(ruzgar(s.h, 0, 0, s.F / s.m).x);
  if (k === 2) return ruzgar(s.h, s.v0, 0, -s.a).x;
  if (k === 3) return Math.abs(ruzgar(0, 0, s.v0, s.a).x);
  if (k === 4) return kok((v) => ruzgar(s.h, v, 0, -s.a).x, 0.01, 100);
  if (k === 5) return ruzgar(s.h, 0, 0, s.F / s.m).v;
};

S["fiz11-kuvvet-acili-cekme-kolay"] = (s) => {
  const k = s.kurgu, a = Math.asin(s.sn), Fx = (F) => F * Math.cos(a), Fy = (F) => F * Math.sin(a);
  if (k === 1) return Fx(s.F) / s.m;
  if (k === 2) return s.m * g - Fy(s.F);
  if (k === 3) return Fx(s.F) / (s.m * g - Fy(s.F));
  if (k === 4) return kok((F) => s.m * g - Fy(F), 0, 1e4);
  if (k === 5) { const ac = Fx(s.F) / s.m; let x = 0, v = 0; const dt = 1e-4; for (let t = 0; t < s.t - 1e-9; t += dt) { x += v * dt + 0.5 * ac * dt * dt; v += ac * dt; } return x; }
};
// Limit hız: m·dv/dt = m·g − k·v², uzun süre düşüş benzetimi
const limit = (m, k) => { let v = 0; const dt = 2e-3; for (let i = 0; i < 100000; i++) v += (g - (k * v * v) / m) * dt; return v; };
S["fiz11-kuvvet-limit-hiz-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return limit(s.m, s.k);
  if (k === 2) return (s.m * g - s.k * s.v * s.v) / s.m;
  if (k === 3) return kok((kk) => limit(s.m, kk) - s.vt, 1, 1000);
  if (k === 4) { const kk = (s.m1 * g) / (s.vt1 * s.vt1); return limit(s.m2, kk); }
  if (k === 5) { const kk = (s.m * g) / (s.vt * s.vt); return kk * s.v * s.v; }
};

module.exports = S;
