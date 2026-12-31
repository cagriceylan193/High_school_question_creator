// Matematik · 9. sınıf kolay olasılık (questions/matematik-9-olasilik-kolay-uc.js) için bağımsız çözümler:
// bilyeleri, harf kartlarını, çark dilimlerini, zar yüzlerini ve para sonuçlarını tek tek listeleyip sayar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e12) / 1e12;
const KEL = ["MATEMATİK", "OLASILIK", "GEOMETRİ", "İSTATİSTİK", "ALGORİTMA", "KÜMELER", "ARALIK", "FONKSİYON", "ÇEMBER", "KAREKÖK"], SESLI = "AEIİOÖUÜ";
S["mat-9-torba-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { for (let mavi = 0; mavi < 200; mavi++) if (Math.abs(s.r / (s.r + mavi) - s.r / s.t) < 1e-12) return mavi; return NaN; }
  const T = [].concat(Array(s.r + (k === 5 ? s.k : 0)).fill("K"), Array(s.b).fill("M"), Array(k === 5 ? 0 : s.g).fill("B"));
  const p = (f) => r(T.filter(f).length / T.length);
  if (k === 1 || k === 5) return p((c) => c === "K");
  if (k === 2) return p((c) => c !== "K");
  return p((c) => c === "K" || c === "M");
};
S["mat-9-harf-kart-kolay"] = (s) => {
  const k = s.kurgu || 1, H = [...KEL[s.jw - 1]], p = (f) => r(H.filter(f).length / H.length);
  if (k === 1) return p((h) => SESLI.includes(h));
  if (k === 2) return p((h) => h === ["T", "L", "E", "T", "A", "E", "A", "O", "E", "K"][s.jw - 1]);
  if (k === 3) return p((h) => !SESLI.includes(h));
  if (k === 4) return p((h) => H.filter((g) => g === h).length > 1);
  return p((h) => h === H[0]);
};
S["mat-9-cark-zar-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const D = Array.from({ length: s.n }, (_, i) => i + 1); return r(D.filter((d) => d % 2 === 0).length / s.n); }
  if (k === 2) { const D = Array.from({ length: s.n }, (_, i) => i + 1); return r(D.filter((d) => d > s.k).length / s.n); }
  if (k === 3) return r([1, 2, 3, 4, 5, 6].filter((d) => d < s.k).length / 6);
  if (k === 4) return r((s.n - s.k) / s.n);
  let top = 0, tura = 0; for (let m = 0; m < 2 ** s.n; m++) { top++; if (m === 2 ** s.n - 1) tura++; } return r(tura / top);
};
module.exports = S;
