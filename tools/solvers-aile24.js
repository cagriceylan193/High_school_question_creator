// Bağımsız çözücüler — aile-24 (#33). Kalıp formüllerini kopyalamaz; fiziği SI birimleriyle yeniden kurar.
"use strict";
const S = {};
const g = 10, dHg = 13600, dSu = 1000;
// sıvı sütununun basıncı (Pa): yüksekliği küçük dilimlere bölüp toplar
const sutun = (d, h) => { let p = 0; const n = 1000; for (let i = 0; i < n; i++) p += d * g * (h / n); return p; };

S["fiz10-basinc-manometre-zor"] = (s) => {
  const k = s.kurgu, P0 = 100000;
  if (k === 1) return (P0 + sutun(dHg, s.h / 100)) / 1000;
  if (k === 2) { const Pic = P0 - sutun(dSu, s.h / 100); return (P0 - Pic) * (s.A * 1e-4); }
  if (k === 3) { const Pgaz = s.h; return Pgaz - 76; }
  if (k === 4) { const fark0 = 0.1, fark1 = fark0 + s.x / 100 + s.x / 100; return (sutun(dHg, fark1) - sutun(dHg, fark0)) / 1000; }
  const P = sutun(dHg, s.S / 1000); return P / (dSu * g);
};
S["fiz10-basinc-akis-debi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Q = s.Q * 1e-3 / 60; return Q / (s.A * 1e-4); }
  if (k === 2) { const A1 = Math.PI * (s.r1 / 100) ** 2, A2 = Math.PI * (s.r2 / 100) ** 2; return A1 * s.v1 / A2; }
  if (k === 3) { const Q = s.A * 1e-4 * s.v; return s.V / Q / 60; }
  if (k === 4) return (s.A * 1e-4 * s.v) / (s.n * s.a * 1e-4);
  return (s.b * s.d * s.v) / (s.b2 * s.d2);
};
S["fiz10-basinc-sutun-barometre-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sutun(dHg, s.h / 100) / (dSu * g);
  if (k === 2) { const sn = s.th === 37 ? 0.6 : 0.8; let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (m * sn < s.h) lo = m; else hi = m; } return lo; }
  if (k === 3) return sutun(dHg, s.dx / 100) / (1.25 * g);
  if (k === 4) return sutun(dHg, (76 - s.h) / 100) / 1000;
  return ((100 - s.P) * 1000) / (s.d * g) * 100;
};
module.exports = S;
