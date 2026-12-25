// Matematik · dış açı, kurul seçimi, alan denklemleri (questions/matematik-9-dis-aci-komite-alan.js) için bağımsız çözümler:
// üçgeni koordinat düzlemine kurup açıları vektörlerle ölçerek; kurulları kişi kişi listeleyip sayarak; uzunlukları
// küçük adımlarla deneyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
const R = Math.PI / 180;
const aci = (P, Q, Rr) => { const u = [P[0] - Q[0], P[1] - Q[1]], v = [Rr[0] - Q[0], Rr[1] - Q[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / R; };
// B(0,0), C(1,0); A, B'deki b ve C'deki c açılarıyla
const ucgenKur = (b, c) => { const tb = Math.tan(b * R), tc = Math.tan(c * R), x = tc / (tb + tc); return { A: [x, x * tb], B: [0, 0], C: [1, 0] }; };
S["mat-9-ucgen-dis-aci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const t = ucgenKur(s.B, 180 - s.A - s.B); return yuv(aci(t.A, t.C, [2, 0])); }
  if (kk === 2) { for (let b = 1; b < 180; b++) { const c = 180 - s.A - b; if (c <= 0) break; const t = ucgenKur(b, c); if (Math.abs(aci(t.A, t.C, [2, 0]) - s.E) < 1e-6) return b; } return NaN; }
  if (kk === 3) { for (let n = 3; n <= 100; n++) { const P = []; for (let i = 0; i < n; i++) P.push([Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]); const uz = [2 * P[1][0] - P[0][0], 2 * P[1][1] - P[0][1]]; if (Math.abs(aci(uz, P[1], P[2]) - s.e) < 1e-6) return n; } return NaN; }
  if (kk === 4) { const t = ucgenKur(180 - s.EB, 180 - (180 - s.EA) - (180 - s.EB)); return yuv(aci(t.A, t.C, t.B)); }
  const c = 180 - s.e, t = ucgenKur(c, c); return yuv(aci(t.B, t.A, t.C));
};
const altKume = (n, k, fn) => { let c = 0; const rec = (bas, sec) => { if (sec.length === k) { if (fn(sec)) c++; return; } for (let i = bas; i < n; i++) rec(i + 1, [...sec, i]); }; rec(0, []); return c; };
S["mat-10-komite-secim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return altKume(s.n, s.k, () => true);
  if (kk === 2) return altKume(s.m + s.b, 4, (sec) => sec.filter((i) => i < s.m).length === 2);
  if (kk === 3) return altKume(s.m + s.b, 3, (sec) => sec.some((i) => i < s.m));
  if (kk === 4) { let c = 0; for (let b = 0; b < s.n; b++) for (let k = 0; k < s.n; k++) if (k !== b) c += altKume(s.n, 2, (sec) => !sec.includes(b) && !sec.includes(k)); return c; }
  return altKume(s.n, s.k, (sec) => !(sec.includes(0) && sec.includes(1)));
};
const kok = (fn) => { for (let x = 0.5; x <= 200; x += 0.5) if (Math.abs(fn(x)) < 1e-9) return x; return NaN; };
S["mat-10-alan-denklem"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return kok((x) => x * (x + s.r) - s.A);
  if (kk === 2) return kok((x) => (x + 2) * (x + 2) - s.T);
  if (kk === 3) { let en = 0; for (let a = 0.5; a < s.P / 2; a += 0.5) { const b = s.P / 2 - a; if (Math.abs(a * b - s.A) < 1e-9) en = Math.max(en, a, b); } return en; }
  if (kk === 4) return kok((x) => (s.a + 2 * x) * (s.b + 2 * x) - s.T);
  return kok((x) => (x * (x + s.d)) / 2 - s.A);
};
module.exports = S;
