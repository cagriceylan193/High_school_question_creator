// Matematik · Fonksiyonlar ve mutlak değer (questions/matematik-fonksiyon.js) için bağımsız çözümler:
// fonksiyonları JavaScript işlevi olarak kurup uygulayarak, bilinmeyeni tam sayıları tek tek deneyerek bularak.
"use strict";
const S = {};
const dene = (f, alt = -1000, ust = 1000) => { for (let i = alt; i <= ust; i++) if (f(i)) return i; return NaN; };
// Artan bir fonksiyonun tersini ikiye bölme ile bulur
const ters = (f, y) => { let lo = -1e6, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < y) lo = m; else hi = m; } return (lo + hi) / 2; };
S["mat-tyt-fonksiyon-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => s.a * x + s.b; return f(s.k); }
  if (k === 2) return dene((a) => a * s.m + s.b === s.n, 1, 100);
  if (k === 3) { const f = (x) => s.a * x + s.b, g = (x) => s.c * x + s.d; return f(g(s.k)); }
  if (k === 4) { const ic = dene((x) => 2 * x - 1 === s.m); return s.a * ic + s.b; }
  return dene((km) => s.a * km + s.b === s.T, 0, 1000);
};
S["mat-tyt-fonksiyon-kurali"] = {
  ifade: (s) => (x) => {
    const k = s.kurgu || 1;
    if (k === 1) return ters((t) => s.a * t + s.b, x);
    if (k === 2) { const f = (t) => s.a * t + s.b, g = (t) => t + s.c; return f(g(x)); }
    if (k === 3) { const verilen = (u) => s.a * u + s.b; return verilen(dene((u) => u + s.c === x, -50, 50)); } // f(x) = verilen(u), u + c = x
    if (k === 4) { const sabit = s.b, gbBasi = s.a; return sabit + gbBasi * x; }
    let boy = s.h; boy -= s.a * x; return boy;
  },
};
S["mat-tyt-mutlak-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = 0; for (let x = -200; x <= 200; x++) if (Math.abs(x - s.a) === s.b) t += x; return t; }
  if (k === 2) { let c = 0; for (let x = -200; x <= 200; x++) if (Math.abs(x + s.p) <= s.b) c++; return c; }
  if (k === 3) { let m = -Infinity; for (let L = 0; L <= 1000; L++) if (Math.abs(L - s.a) <= s.b) m = L; return m; }
  if (k === 4) { let m = NaN; for (let x = -200; x <= 200; x++) if (s.a * x - s.b <= s.c * x + s.d) m = x; return m; }
  let kat = -s.p, yol = 0; while (kat < s.q) { kat++; yol++; } while (kat > s.r) { kat--; yol++; } return yol;
};
module.exports = S;
