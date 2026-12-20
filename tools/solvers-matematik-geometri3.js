// Matematik · Geometri 3 (questions/matematik-geometri3.js) için bağımsız çözümler:
// noktaları koordinatla kurar, açıları vektörlerle ölçer; bilinmeyen tam sayıları deneyerek bulur;
// alanları köşe koordinatlarından ve π = 3 ile daire parçalarından toplar.
"use strict";
const S = {};
const PI3 = 3;
const R = (d) => (d * Math.PI) / 180;
const aci = (P, V, Q) => { const u = [P[0] - V[0], P[1] - V[1]], w = [Q[0] - V[0], Q[1] - V[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI; };
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (pts) => { let t = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
// B = (0,0), C = (1,0); B ve C'deki iç açılarla A
const ucgen = (b, c) => { const tb = Math.tan(R(b)), tc = Math.tan(R(c)); const x = tc / (tb + tc); return { A: [x, x * tb], B: [0, 0], C: [1, 0] }; };

S["mat-tyt-paralel-aci"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { for (let x = 1; x < 180; x++) if (s.c * x - s.e === x + s.g) return x; return NaN; }
  if (k === 5) { // A = (0,1), B = (0,0); A'dan sağa-aşağı a, B'den sağa-yukarı b derecelik ışınların kesişimi K
    const a = 5 * s.a, b = 5 * s.b; let lo = 0, hi = 50; const da = [Math.cos(R(a)), -Math.sin(R(a))], db = [Math.cos(R(b)), Math.sin(R(b))];
    // A + t·da ile B + u·db: t·da = B − A + u·db → iki bilinmeyen; Cramer
    const det = da[0] * -db[1] - -db[0] * da[1], rx = 0, ry = -1; const t = (rx * -db[1] - -db[0] * ry) / det; void lo; void hi;
    const K = [t * da[0], 1 + t * da[1]]; return yuv(aci([0, 1], K, [0, 0])); }
  // d1: y = 1, d2: y = 0; kesen P2 = (0,0)'dan θ açısıyla
  const th = k === 3 ? 180 - 5 * s.b : 5 * s.a; const u = [Math.cos(R(th)), Math.sin(R(th))];
  const P2 = [0, 0], P1 = [u[0] / u[1], 1];
  const ustSag = aci([P1[0] + 1, 1], P1, [P1[0] + u[0], 1 + u[1]]), altSol = aci([P1[0] - 1, 1], P1, P2), altSag = aci([P1[0] + 1, 1], P1, P2);
  const x = aci([1, 0], P2, P1);
  if (k === 1 && yuv(ustSag) !== 5 * s.a) return NaN;
  if (k === 2 && yuv(altSol) !== 5 * s.a) return NaN;
  if (k === 3 && yuv(altSag) !== 5 * s.b) return NaN;
  return yuv(x);
};
S["mat-tyt-aci-sekil"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const t = ucgen(180 - s.E2, 180 - s.E3); const Rr = [t.A[0] + (t.A[0] - t.C[0]), t.A[1] + (t.A[1] - t.C[1])]; return yuv(aci(t.B, t.A, Rr)); }
  if (k === 2) { const t = ucgen(s.e / 2, s.e / 2); // tepe A, |AB| = |AC|; dış açı tepede ölçülür, soru taban açısı
    const D = [t.A[0] + (t.A[0] - t.C[0]), t.A[1] + (t.A[1] - t.C[1])]; if (yuv(aci(t.B, t.A, D)) !== s.e) return NaN; return yuv(aci(t.A, t.B, t.C)); }
  if (k === 3) { for (let x = 1; x < 180; x++) if (3 * x - s.r === x + s.p + x + s.q) return x; return NaN; }
  if (k === 4) { // E'de ters açılar: ABE üçgenini kurup E açısını ölç, CDE üçgenini o açıyla kur, D'yi ölç
    const t1 = ucgen(s.A, s.B), tepe = aci(t1.B, t1.A, t1.C); const t2 = ucgen(s.C, tepe); return yuv(aci(t2.B, t2.A, t2.C)); }
  // ok kuralı: B = (0,0), C = (1,0); B ve C'den BC'ye eşit açılı ışınlarla D; A'yı kenarlarla kur ve verilenleri ölçerek denetle
  const dd = (180 - s.A - s.B - s.C) / 2, t = ucgen(s.B + dd, s.C + dd), D = [0.5, 0.5 * Math.tan(R(dd))];
  if (yuv(aci(t.B, t.A, t.C)) !== s.A || yuv(aci(t.A, t.B, D)) !== s.B || yuv(aci(t.A, t.C, D)) !== s.C) return NaN;
  return yuv(aci(t.B, D, t.C));
};
S["mat-tyt-ikizkenar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let b = 1; b < 90; b += 0.5) { const t = ucgen(b, b); if (yuv(aci(t.B, t.A, t.C)) === s.a) return b; } return NaN; }
  if (k === 2) { const t = ucgen(s.b, s.b); return yuv(aci(t.B, t.A, t.C)); }
  if (k === 3) { for (let h = 1; h <= 400; h++) if (h * h + s.m * s.m === s.s * s.s) return h; return NaN; }
  if (k === 4) { const t = ucgen(s.b, s.b); let lo = 0, hi = 1; for (let i = 0; i < 80; i++) { const d = (lo + hi) / 2; if (dist([d, 0], t.A) > d) lo = d; else hi = d; } return yuv(aci([lo, 0], t.A, t.C)); }
  const ic = 180 - s.e; const t = ucgen(ic, ic); return yuv(aci(t.B, t.A, t.C));
};
// açıortay ayağını koordinatla bulur: A'dan iki kenara birim vektörlerin toplamı yönünde ışın, BC ile kesişim
const ayak = (AB, AC, BC) => {
  const x = (BC * BC + AB * AB - AC * AC) / (2 * BC), A = [x, Math.sqrt(Math.max(AB * AB - x * x, 0))], B = [0, 0], C = [BC, 0];
  const u = [(B[0] - A[0]) / AB + (C[0] - A[0]) / AC, (B[1] - A[1]) / AB + (C[1] - A[1]) / AC]; const t = -A[1] / u[1]; return A[0] + t * u[0];
};
S["mat-tyt-aciortay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let dc = 1; dc <= 200; dc++) if (Math.abs(ayak(s.AB, s.AC, s.BD + dc) - s.BD) < 1e-6) return dc; return NaN; }
  if (k === 2) { for (let ac = 1; ac <= 200; ac++) { const bc = s.BD + s.DC; if (ac + s.AB <= bc || Math.abs(ac - s.AB) >= bc) continue; if (Math.abs(ayak(s.AB, ac, bc) - s.BD) < 1e-6) return ac; } return NaN; }
  if (k === 3) return yuv(ayak(s.AB, s.AC, s.BC));
  if (k === 4) { // AB = p, AC = q ölçekli üçgende iki alanı koordinatla hesapla
    const AB = s.p * 3, AC = s.q * 3, BC = (s.p + s.q) * 2.4, xd = ayak(AB, AC, BC), x = (BC * BC + AB * AB - AC * AC) / (2 * BC), A = [x, Math.sqrt(AB * AB - x * x)];
    const a1 = alan([A, [0, 0], [xd, 0]]), a2 = alan([A, [xd, 0], [BC, 0]]); return yuv((s.S1 * a2) / a1); }
  for (let ab = 1; ab < s.s; ab++) { const ac = s.s - ab, bc = s.BD + s.DC; if (ab + ac <= bc || Math.abs(ab - ac) >= bc) continue; if (Math.abs(ayak(ab, ac, bc) - s.BD) < 1e-6) return ab; } return NaN;
};
S["mat-tyt-ozel-ucgen"] = (s) => {
  const k = s.kurgu || 1;
  // B = (0,0) dik açı, C = (L, 0), A = (0, L·tan c)
  const kur = (c, hip) => { const L = hip * Math.cos(R(c)); return { A: [0, L * Math.tan(R(c))], B: [0, 0], C: [L, 0] }; };
  if (k === 1) { const t = kur(30, 2 * s.a); return yuv(dist(t.A, t.B)); }
  if (k === 2) { for (let h = 1; h <= 200; h++) { const t = kur(30, h); if (yuv(dist(t.A, t.B)) === s.a) return h; } return NaN; }
  if (k === 3) { const L = s.a, t = { A: [0, L * Math.tan(R(45))], B: [0, 0], C: [L, 0] }; return yuv(alan([t.A, t.B, t.C])); }
  if (k === 4) { const t = kur(30, 2 * s.a); return yuv(dist(t.B, t.C) ** 2); }
  const kenar = 2 * s.a, A = [kenar / 2, kenar * Math.sin(R(60))]; return yuv(A[1] * A[1]);
};
S["mat-tyt-teget"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let x = 1; x < 200; x++) if (s.c * x - s.p === x + s.q) return x; return NaN; }
  // O = (0,0), P = (d,0); teğet noktası A = (r²/d, r√(d² − r²)/d)
  if (k === 2) { for (let d = s.r + 1; d <= 400; d++) { const A = [(s.r * s.r) / d, (s.r * Math.sqrt(d * d - s.r * s.r)) / d]; if (yuv(dist(A, [d, 0])) === s.tg) return d; } return NaN; }
  if (k === 3) { const d = s.d, A = [(s.r * s.r) / d, (s.r * Math.sqrt(d * d - s.r * s.r)) / d]; return yuv(dist(A, [d, 0])); }
  if (k === 4) { // köşelerden teğet parçaları: a + b = AB, b + c = BC, c + d = CD → DA = d + a; a'yı dene
    for (let a = 0.5; a < s.AB; a += 0.5) { const b = s.AB - a, c = s.BC - b, d = s.CD - c; if (b > 0 && c > 0 && d > 0) return d + a; } return NaN; }
  const AB = s.x + s.y, AC = s.x + s.z, BC = s.y + s.z;
  for (let u = 0.5; u < AB; u += 0.5) { const v = AB - u, w = AC - u; if (v > 0 && w > 0 && v + w === BC) return u; } return NaN;
};
S["mat-tyt-boyali-alan"] = (s) => {
  const k = s.kurgu || 1;
  const daire = (r, oran = 1) => PI3 * r * r * oran;
  if (k === 1) return s.a * s.a - daire(s.a, 1 / 4);
  if (k === 2) { const e = s.a / 3; return alan([[0, 0], [0, s.b], [e, s.b]]) + alan([[s.a, 0], [s.a, s.b], [e, s.b]]); }
  if (k === 3) return daire(s.r) - alan([[s.r, 0], [0, s.r], [-s.r, 0], [0, -s.r]]);
  if (k === 4) return 2 * s.a * s.a - 2 * daire(s.a / 2);
  return s.a * s.a - 4 * daire(s.r, 1 / 4);
};
module.exports = S;
