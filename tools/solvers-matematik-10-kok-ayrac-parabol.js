// Matematik · kök-katsayı, diskriminant ve parabol modelleri (questions/matematik-10-kok-ayrac-parabol.js) için
// bağımsız çözümler: kökler ikiye bölerek aranır, en büyük/küçük değerler üçe bölerek, sayımlar tek tek denenerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// ikiye bölme: f(lo) ile f(hi) ters işaretli
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
// içbükey fonksiyonun en büyük değerinin yeri
const tepe = (f, lo, hi) => { for (let i = 0; i < 300; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (f(a) > f(b)) hi = b; else lo = a; } return (lo + hi) / 2; };
// x² − Sx + P = 0 kökleri
const ikiKok = (S0, P) => { const f = (x) => x * x - S0 * x + P, m = S0 / 2; return [kok(f, -1000, m), kok(f, m, 1000)]; };

S["mat-10-kok-katsayi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // b ve c'yi iki kök koşulundan (doğrusal sistem) çöz
    const b = (s.a * (s.r2 * s.r2 - s.r1 * s.r1)) / (s.r1 - s.r2), c = -s.a * s.r1 * s.r1 - b * s.r1;
    return yuv(c - b);
  }
  if (k === 2) { const [u, w] = ikiKok(s.S, s.P); return yuv(Math.hypot(u, w)); }
  if (k === 3) return yuv(-(s.a * s.r * s.r - s.B * s.r));
  if (k === 4) { for (let m = 1; m <= 200; m++) { if (m * m < 4 * s.P) continue; const [u, w] = ikiKok(m, s.P); if (Math.abs(u * u + w * w - s.T) < 1e-6) return m; } return NaN; }
  for (let c = -200; c <= 200; c += 0.25) {
    const f = (x) => x * x + s.b * x + c, t = -s.b / 2;
    if (f(t) < 0 && Math.abs(kok(f, t, 1000) - kok(f, -1000, t) - s.dd) < 1e-6) return c;
  }
  return NaN;
};
S["mat-10-ayrac-parametre"] = (s) => {
  const k = s.kurgu || 1;
  const min = (f) => f(tepe((x) => -f(x), -1000, 1000));
  if (k === 1) { for (let K = 1; K <= 200; K++) if (Math.abs(min((x) => x * x - 2 * K * x + s.p * K + s.c)) < 1e-6) return K; return NaN; }
  if (k === 2) { for (let m = 500; m >= -500; m--) if (min((x) => x * x - s.b * x + m + s.d) <= 1e-9) return m; return NaN; }
  if (k === 3) {
    // parabol − doğru farkının en küçük yeri teğet noktasıdır
    const fark = (x) => x * x + s.p * x + s.q - s.t * x, x0 = Math.round(tepe((x) => -fark(x), -100, 100) * 1e5) / 1e5;
    return yuv(x0 * x0 + s.p * x0 + s.q);
  }
  if (k === 4) { const A = (x) => x * (s.Lr - 2 * x); return Math.floor(A(tepe(A, 0, s.Lr / 2)) + 1e-9); }
  let n = 0;
  for (let m = -100; m <= 100; m++) if (min((x) => x * x + m * x + s.c) > 1e-9) n++;
  return n;
};
S["mat-10-parabol-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // y = a·x² + c: (0, H) ve (w, 0) noktalarından
    const c = s.H, a = -c / (s.w * s.w);
    let en = 1e9;
    for (let x = -s.t; x <= s.t + 1e-9; x += s.t / 200) en = Math.min(en, a * x * x + c);
    return yuv(en);
  }
  if (k === 2) {
    // koordinat: sol kule x = 0
    const a = (s.H - s.h0) / (s.d * s.d), y = (x) => a * (x - s.d) * (x - s.d) + s.h0;
    return Math.abs(y(2 * s.d) - s.H) < 1e-9 ? yuv(y(s.u)) : NaN;
  }
  if (k === 3) {
    const f = (x) => -x * x + s.B * x + s.C, t = tepe(f, -100, 100), a = kok(f, -1000, t), b = kok(f, t, 1000);
    return yuv(Math.round(Math.abs((b - a) * f(t)) / 2 * 1e4) / 1e4);
  }
  if (k === 4) { let y = 0, x = 0; const adim = 1e-3; for (; x < s.s - 1e-9; x += adim) y += (s.q - (2 * (x + adim / 2)) / s.p) * adim; return Math.round((y - s.wall) * 100) / 100; }
  const d = (x) => -x * x + s.b * x - (s.m * x + s.n);
  return yuv(Math.round(d(tepe(d, -100, 100)) * 1e4) / 1e4);
};
module.exports = S;
