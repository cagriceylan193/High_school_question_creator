// Matematik · 12. sınıf çemberde kiriş (questions/matematik-12-kiris.js) için bağımsız çözümler:
// çemberi x² + y² = r² olarak, kirişi y = −d doğrusu olarak kurup kesişim noktalarını bularak; bilinmeyeni tarayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const UC = [[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [8, 6, 10]];
const kirisUzun = (r, d) => { const x = Math.sqrt(r * r - d * d); return yuv(2 * x); };
S["mat-12-kiris-uzaklik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 4) { const r = 25 * s.k; const e1 = Math.sqrt(r * r - (24 * s.k) ** 2), e2 = Math.sqrt(r * r - (15 * s.k) ** 2); return yuv(e1 + e2); }
  const [h, d, r] = UC[s.i - 1].map((t) => t * s.k);
  if (kk === 1) return kirisUzun(r, d);
  if (kk === 2) { for (let dd = 0.5; dd < r; dd += 0.5) if (Math.abs(kirisUzun(r, dd) - 2 * h) < 1e-6) return dd; return NaN; }
  if (kk === 3) { for (let rr = 0.5; rr <= 200; rr += 0.5) if (rr > d && Math.abs(kirisUzun(rr, d) - 2 * h) < 1e-6) return rr; return NaN; }
  // yay yüksekliği s = r − d bilinirken r'yi tara
  const sag = r - d; for (let rr = 0.5; rr <= 300; rr += 0.5) if (rr > sag && Math.abs(kirisUzun(rr, rr - sag) - 2 * h) < 1e-6) return rr; return NaN;
};
module.exports = S;
