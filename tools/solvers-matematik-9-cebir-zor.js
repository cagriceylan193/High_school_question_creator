// Matematik · 9. sınıf zor cebir (questions/matematik-9-cebir-zor.js) için bağımsız çözümler: a ve b'yi verilen
// toplam/fark ve çarpımdan ikinci derece denklemin kökleri olarak bulup ifadeyi doğrudan hesaplar; oran
// bağıntılarında bilinmeyeni tam sayıları tarayarak bulur; eşitsizliklerde tam sayıları tek tek dener.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const say = (kos, a = -2000, b = 2000) => { let c = 0; for (let x = a; x <= b; x++) if (kos(x)) c++; return c; };
S["mat-9-ozdeslik-sayisal"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const D = Math.sqrt(s.s * s.s - 4 * s.p), a = (s.s + D) / 2, b = (s.s - D) / 2; return r(a * a + b * b); }
  if (k === 2) { const b = (-s.d + Math.sqrt(s.d * s.d + 4 * s.p)) / 2, a = b + s.d; return r(a * a + b * b); }
  if (k === 3) { const x = (s.k + Math.sqrt(s.k * s.k - 4)) / 2; return r(x * x + 1 / (x * x)); }
  if (k === 4) return (s.M + s.e) ** 2 - (s.M - s.e) ** 2;
  for (let a = 1; a <= 200; a++) { const b = s.s - a; if (b > 0 && a * a - b * b === s.D) return a; } return NaN;
};
S["mat-9-oran-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let a = 1; a <= 1000; a++) { const b = a + s.d; if (s.p * a === s.q * b) return a + b; } return NaN; }
  if (k === 2) { for (let b = 1; b <= 1000; b++) { const a = (s.T - b) / 2; if (Number.isInteger(a) && a * s.n === b * s.m) return b; } return NaN; }
  if (k === 3) { const birim = s.T / (s.p + s.q + s.r); return r((s.r - s.p) * birim); }
  if (k === 4) { for (let a = 1; a <= 2000; a++) { const b = (a * s.q) / s.p; if (Number.isInteger(b) && s.sd * a === b + s.e) return a; } return NaN; }
  for (let a = 1; a < s.T; a++) { const b = s.T - a; if (Math.abs((10 * s.jp * a) / 100 - (10 * s.jq * b) / 100) < 1e-9) return a; } return NaN;
};
S["mat-9-esitsizlik-tam-sayi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say((x) => s.a < s.m * x - s.c && s.m * x - s.c <= s.b);
  if (k === 2) return say((x) => 3 * x - 1 > s.a && 2 * x + 5 <= s.b);
  if (k === 3) return say((n) => s.a < 3 * n + 3 && 3 * n + 3 < s.b);
  if (k === 4) return say((y) => { const x = (s.k - y) / s.m; return s.p < x && x < s.q; });
  return say((n) => n >= 0 && s.A <= s.F + s.c * n && s.F + s.c * n <= s.B, 0, 5000);
};
module.exports = S;
