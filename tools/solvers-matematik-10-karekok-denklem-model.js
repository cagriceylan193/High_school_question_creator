// Matematik · kareköklü denklem, çarpanlara ayırma ve denklem kurma (questions/matematik-10-karekok-denklem-model.js)
// için bağımsız çözümler: denklemler yarıya bölme ile ya da değerler taranarak çözülür.
"use strict";
const S = {};
// artan ya da azalan g(t) = 0 kökü (yarıya bölme)
const kok = (g, lo, hi) => { const s = Math.sign(g(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const yuv = (x) => Math.round(x * 1e6) / 1e6;
S["mat-10-karekok-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const d = 3.6 * Math.sqrt(s.h1) + s.k; return yuv(kok((h) => 3.6 * Math.sqrt(h) - d, 0, 1e4) - s.h1); }
  if (k === 2) return yuv(kok((x) => Math.sqrt(x + s.a) - (x - s.b), Math.max(s.b, -s.a), 1e3));
  if (k === 3) return yuv(kok((L) => Math.sqrt(L + s.d) - s.k * Math.sqrt(L), 1e-9, 1e3));
  if (k === 4) return yuv(kok((x) => Math.sqrt(x + s.a) + Math.sqrt(x) - s.st, 0, 1e3));
  return yuv(kok((y) => Math.hypot(y, s.h) - (s.H - y), 0, s.H));
};
// denklemin köklerini ızgarada tara
const kokler = (f) => { const l = []; for (let i = -6000; i <= 6000; i++) if (Math.abs(f(i / 60)) < 1e-7) l.push(i / 60); return l; };
S["mat-10-ikinci-derece-sayi-model"] = (s) => {
  const k = s.kurgu || 1, top = (l) => l.reduce((a, b) => a + b, 0);
  if (k === 1) return yuv(top(kokler((x) => x * x + (s.a + s.b) * x + s.a * s.b)));
  if (k === 2) return yuv(Math.max(...kokler((x) => x * x - (s.r + s.s) * x + s.r * s.s)));
  if (k === 3) return yuv(top(kokler((x) => (x - s.p) * (s.c * x + s.q))));
  if (k === 4) { for (let b = -60; b <= 60; b++) for (let c = -60; c <= 60; c++) if (s.r * s.r + b * s.r + c === 0 && s.s * s.s - b * s.s + c === 0) return b; return NaN; }
  return yuv(kok((x) => x * x - s.k * s.m * x, 0.5, 1e4));
};
S["mat-10-denklem-kur-zor"] = (s) => {
  const k = s.kurgu || 1;
  const mac = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) c++; return c; };
  if (k === 1) { let n = 2; while (mac(n) < s.T) n++; return mac(n + s.m) - mac(n); }
  if (k === 2) { for (let w = 0; w < s.b; w++) if ((s.a - w) * (s.b - w) === s.R) return w; return NaN; }
  if (k === 3) { let r = 1; while (r * (r + s.d) < s.N) r++; let t = 0; for (let i = 0; i < r; i++) t += r + s.d + s.ek; return t; }
  if (k === 4) { for (let p = s.p; p > s.p / 2; p--) if (p * (s.n + s.m * (s.p - p)) === s.H) return p; return NaN; }
  let a = 1; while (a * (a + s.d) < s.P) a++;
  return (a + s.d) ** 2 - a ** 2;
};
module.exports = S;
