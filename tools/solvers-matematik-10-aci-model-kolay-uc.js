// Matematik · 10. sınıf kolay yönlü açı ve modeller (questions/matematik-10-aci-model-kolay-uc.js) için bağımsız çözümler:
// açıları 360°'lik turlar ekleyip çıkararak indirger, pusula yönlerini adım adım döndürür,
// karekök modellerinde tam kareleri tek tek dener.
"use strict";
const S = {};
const esas = (a) => { while (a < 0) a += 360; while (a >= 360) a -= 360; return a; };
const kok = (n) => { for (let k = 0; k <= 1000; k++) if (k * k === n) return k; return NaN; };
S["mat-10-yonlu-aci-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return esas(s.A);
  if (k === 2) return esas(-s.A);
  if (k === 3) { let a = 0; for (let d = 0; d < s.t; d++) a -= 6; return esas(a); }
  if (k === 4) { let a = 0; for (let i = 0; i < s.n; i++) a += 360; return a + s.a; }
  for (let b = 1; b <= 360; b++) if (esas(b) === esas(-s.a)) return b; return NaN;
};
S["mat-10-pusula-aci-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return esas(s.a + 180);
  if (k === 2) { let d = esas(s.b - s.a); return d > 180 ? 360 - d : d; }
  if (k === 3) { let y = 0; for (let i = 0; i < s.t; i++) y = esas(y + s.r); return y; }
  if (k === 4) { const n = [8, 10, 12, 18, 20][s.jo - 1]; let a = 0; for (let i = 0; i < s.k; i++) a += 360 / n; return Math.round(a * 1e9) / 1e9; }
  const dis = (s.a / 360) * s.D; return Math.round((dis / s.d) * 360 * 1e9) / 1e9;
};
S["mat-10-karekok-model-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kok(s.h / 5);
  if (k === 2) return 4 * kok(s.A);
  if (k === 3) return kok(s.xa - s.a) + s.b;
  if (k === 4) return kok(10 * s.d);
  return kok(s.N);
};
module.exports = S;
