// Matematik · questions/matematik-11-trig-tasarim.js için bağımsız çözümler: model soruda verilen koşullara göre tarama,
// sayma ve ikiye bölme ile kurulur; kapalı formül yerine eğri ya da mekanizma adım adım hesaplanır.
"use strict";
const S = {};
const D = Math.PI / 180;
const es = (a, b, e = 1e-7) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
const tam = (kos, a = 0, b = 100000) => { for (let n = a; n <= b; n++) if (kos(n)) return n; return NaN; };
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const UC = [12, 16, 24, 24, 40, 48, 30], DC = [16, 12, 10, 18, 30, 14, 16];
const ang = (s) => tam((t) => { const a = 5 * s.g * D, b = t * D; const x = Math.cos(a) * (s.s === 3 ? 1 : -1), y = Math.sin(a) * (s.s === 1 ? 1 : -1); return es(Math.cos(b), x) && es(Math.sin(b), y); }, 0, 359);

S["mat-11-trig-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const U = (360 * s.n) / s.k; return tam((k) => { let c = 0; for (let x = 1; x <= U; x++) if (Math.sin(k * (x - 1) * D) < -1e-9 && Math.sin(k * x * D) >= -1e-9) c++; return c === s.n && es(Math.sin(k * U * D), 0) && es(Math.cos(k * U * D), 1); }, 1, 60); }
  if (s.kurgu === 2) { let tel = s.n * s.r * s.t + s.e, c = 0; const parca = s.r * ((s.t * 3) / 3); while (tel >= parca) { tel -= parca; c++; } return c; }
  if (s.kurgu === 3) return tam((t) => es(Math.sin(t * D), Math.cos(s.a * D)), 91, 179);
  if (s.kurgu === 4) { const ust = s.c + 5 * s.p, alt = s.c - 5 * s.q; let iyi = NaN; for (let a = 1; a <= 400; a++) { let ok = true; for (let t = 0; t <= 12; t += 0.5) { const h = s.c + a * Math.sin(30 * t * D); if (h > ust + 1e-9 || h < alt - 1e-9) ok = false; } if (ok) iyi = a; } return iyi; }
  let k = 0; for (let x = 1; x < 2000; x++) { const h = (u) => Math.sin(((360 * u) / (4 * s.j)) * D); if (h(x) > h(x - 1) && h(x) > h(x + 1) && ++k === s.n) return x; } return NaN;
};
S["mat-11-trig-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) { const a = tam((a) => es(s.M - a + a * Math.sin(((360 * s.q) / (12 * s.q)) * D), s.M - s.j), 1, 1000); let mn = Infinity; for (let x = 0; x <= 12 * s.q; x++) mn = Math.min(mn, s.M - a + a * Math.sin(((360 * x) / (12 * s.q)) * D)); return yuv(mn); }
  if (s.kurgu === 2) { const a = 2 * s.i, L = s.c + (s.w === 1 ? s.i : -s.i); return tam((T) => { for (let t = 1; t <= s.t1; t++) { const v = s.c + a * Math.cos(((360 * t) / T) * D); if (v <= L + 1e-9) return t === s.t1 && es(v, L); } return false; }, 2 * s.t1 + 1, 400); }
  if (s.kurgu === 3) { const tel = (s.t * (2 * s.r + s.d)) / 2 + 2 * s.d; return yuv(kok((th) => th * s.r + th * (s.r + s.d) + 2 * s.d - tel, 0, 10)); }
  if (s.kurgu === 4) { let c = 0; for (let k = 1; k <= 1000; k++) if (360 / k >= s.p - 1e-9 && 360 / k <= s.p + s.w + 1e-9) c++; return c; }
  const T = 180 / s.k; const k = tam((k) => { for (let t = 1; t <= 200; t++) if (es(Math.cos(k * t * D) ** 2, 1)) return t === T; return false; }, 1, 179);
  return s.m + s.a - s.m + k;
};
S["mat-11-trig-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { const U = 12 * s.q * s.n, alt = s.m, ust = s.m + 4 * s.j, c = (alt + ust) / 2, a = (ust - alt) / 2, b = (360 * s.n) / U; return yuv(c + a * Math.sin(b * (12 * s.q * s.s + 7 * s.q) * D)); }
  if (s.kurgu === 2) { const N = s.p * s.i + s.q * (2 * s.k - s.i); for (let u = 1; u < N; u++) if (es(u / s.p + (N - u) / s.q, 2 * s.k)) return u; return NaN; }
  if (s.kurgu === 3) { const d = 4 * s.h, c = s.a + s.e, a = (2 * s.a + s.e - c) / Math.tan(((180 * s.h) / d) * D); return yuv(c + a * Math.tan(((180 * (d * s.n + 3 * s.h)) / d) * D)); }
  if (s.kurgu === 4) { const yarim = UC[s.i - 1], a = DC[s.i - 1] / 2, P = 2 * yarim, c = s.m + a, h = (x) => c + a * Math.sin(((360 * x) / P) * D), pts = []; for (let x = 1; x < s.n * P; x++) if (es(Math.abs(h(x) - c), a)) pts.push([x, h(x)]); let t = 0; for (let k = 1; k < pts.length; k++) t += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); return yuv(t); }
  const yol = 10 * s.w * (5 * (s.b1 + s.db) * D - 5 * s.b1 * D); return yol / (2 * Math.PI * s.r);
};
S["yazili-mat-11-trig-tasarim"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return (s.m + 4 * s.h - s.m) / 2;
    if (s.kurgu === 2) { let mx = 0; for (let x = 0; x <= 6 * s.q; x++) mx = Math.max(mx, Math.sin(((180 * x) / (6 * s.q)) * D)); return yuv((2 * s.g) / mx); }
    if (s.kurgu === 3) return ang(s);
    if (s.kurgu === 4) { let y = 0, c = 0; while (y < (s.t * s.n + s.i) * s.h) { y += s.h; c++; } return c; }
    const P = 12 * s.q; let c = 0; for (let x = 1; x < P * s.n; x++) if (es(Math.sin(((360 * x) / P) * D), 1)) c++; return c;
  },
  1: (s) => {
    if (s.kurgu === 1) { const a = 2 * s.h; return s.m + a; }
    if (s.kurgu === 2) return yuv(2 * s.g * Math.sin(((180 * s.q) / (6 * s.q)) * D));
    if (s.kurgu === 3) return yuv(ang(s) * D / Math.PI);
    if (s.kurgu === 4) { let th = 0; for (let k = 0; k < s.t * s.n + s.i; k++) th += Math.PI / s.n; return yuv(th / Math.PI); }
    const P = 12 * s.q; let c = 0; for (let x = 0; x <= P * s.n; x++) if (es(Math.sin(((360 * x) / P) * D) + 1, 1)) c++; return c;
  },
  2: (s) => {
    if (s.kurgu === 1) { const P = 12 * s.j, c = s.m + 2 * s.h; return tam((t) => es(c + 2 * s.h * Math.sin((2 * Math.PI * t) / P), s.m + 3 * s.h), 1, P); }
    if (s.kurgu === 2) { let c = 0; for (let x = 0; x < 6 * s.q; x++) if (2 * s.g * Math.sin(((180 * (x + 0.5)) / (6 * s.q)) * D) >= s.g) c++; return c; }
    if (s.kurgu === 3) { const fark = Math.abs(ang(s) - 5 * s.g), kisa = Math.min(fark, 360 - fark); return yuv(6 * s.j * 3 * (kisa / 180)); }
    if (s.kurgu === 4) return yuv(s.r * 3 * (s.t * s.n + s.i) / s.n);
    const P = 12 * s.q; let c = 0; for (let x = 0; x <= P * s.n; x++) if (es(4 * s.h + 2 * s.h * Math.sin(((360 * x) / P) * D), 5 * s.h)) c++; return c;
  },
} };
module.exports = S;
