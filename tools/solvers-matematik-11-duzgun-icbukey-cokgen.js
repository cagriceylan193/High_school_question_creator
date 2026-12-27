// Matematik · 11. sınıf düzgün altıgen, düzgün çokgen açıları ve içbükey çokgenler
// (questions/matematik-11-duzgun-icbukey-cokgen.js) için bağımsız çözümler: çokgenleri koordinatlarla kurup açıları
// vektörlerden, alanları ayakkabı bağı formülüyle hesaplayarak; kenar sayısını n değerlerini tek tek deneyerek;
// içbükey şekillerde açı toplamını çizilen bir örnek şeklin açılarını ölçerek bulur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const R3 = Math.sqrt(3);
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (pts) => { let t = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
const aci = (p, q, r) => { const u = [p[0] - q[0], p[1] - q[1]], w = [r[0] - q[0], r[1] - q[1]]; return (Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))))) * 180) / Math.PI; };
// kenarı a olan düzgün n-gen (saat yönünün tersine)
const duzgun = (n, a) => { const R = a / (2 * Math.sin(Math.PI / n)), p = []; for (let i = 0; i < n; i++) { const t = (2 * Math.PI * i) / n; p.push([R * Math.cos(t), R * Math.sin(t)]); } return p; };
const kesisim = (p1, p2, p3, p4) => { const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]); const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]; return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]; };
S["mat-11-duzgun-altigen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(alan(duzgun(6, s.s)) / R3);
  if (kk === 2) { const h = s.t * R3; for (let a = 1; a <= 100; a++) { const p = duzgun(6, a), m = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]; if (Math.abs(Math.hypot(...m) - h) < 1e-9) return a; } return NaN; }
  if (kk === 3) { const p = duzgun(6, s.s); return yuv(uz(p[0], p[2]) ** 2); }
  if (kk === 4) { const p = duzgun(6, 1), oran = alan([p[0], p[2], p[4]]) / alan(p); return yuv(s.S * oran); }
  const p = duzgun(6, s.s); return yuv(alan([p[0], p[1], p[2]]) / R3);
};
S["mat-11-duzgun-cokgen-aci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const p = duzgun(s.n, 1); return yuv(aci(p[1], p[0], p[2])); }
  if (kk === 2) { const p = duzgun(s.n, 1), ic = aci(p[0], p[1], p[2]); return yuv(360 - ic - 90); }
  if (kk === 3) { const p = duzgun(s.n, 1), P = kesisim(p[0], p[1], p[3], p[2]); return yuv(aci(p[1], P, p[2])); }
  if (kk === 4) { for (let n = 3; n <= 200; n++) if (n * (n - 3) / 2 === s.k * n) return n; return NaN; }
  for (let n = 3; n <= 400; n++) { const p = duzgun(n, 1), ic = aci(p[0], p[1], p[2]); if (Math.abs(ic - (180 - ic) - s.D) < 1e-6) return n; }
  return NaN;
};
const rad = (d) => (d * Math.PI) / 180;
// ok ucu: B(0,0), C(1,0); ABC üçgeninin B ve C açıları b ve c'den büyük seçilir, A tepe açısı a olur;
// D, B'den (β − b) ve C'den (γ − c) açısıyla çizilen ışınların kesişimidir (ABD = b, ACD = c)
const okUcu = (a, b, c) => {
  const art = (180 - a - b - c) / 2, be = rad(b + art), ga = rad(c + art), B = [0, 0], C = [1, 0];
  const A = kesisim(B, [Math.cos(be), Math.sin(be)], C, [1 - Math.cos(ga), Math.sin(ga)]);
  const D = kesisim(B, [Math.cos(be - rad(b)), Math.sin(be - rad(b))], C, [1 - Math.cos(ga - rad(c)), Math.sin(ga - rad(c))]);
  return { A, B, C, D };
};
S["mat-11-icbukey-cokgen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 2) { const { B, C, D } = okUcu(s.a, s.b, s.c), x = aci(B, D, C); return yuv(kk === 1 ? x : 360 - x); }
  if (kk === 3) {
    // rastgele olmayan bir dışbükey beşgenden yıldız: uç açıları toplamını ölç
    const P = [[0, 0], [5, -1], [7, 3], [3, 6], [-1, 3]];
    let top = 0; for (let i = 0; i < 5; i++) top += aci(P[(i + 2) % 5], P[i], P[(i + 3) % 5]);
    return yuv(top - s.a - s.b - s.c - s.d);
  }
  if (kk === 4) { const g = 3.3, k = 2.1, pts = [[0, 0], [s.W, 0], [s.W, s.H - k], [s.W - g, s.H - k], [s.W - g, s.H], [0, s.H]]; let c = 0; for (let i = 0; i < 6; i++) c += uz(pts[i], pts[(i + 1) % 6]); return yuv(c); }
  // içbükey beşgen örneği: iç açılar toplamını ölç (180'den büyük açı, çapraz çarpım işaretinden)
  const P = [[50, 190], [250, 190], [240, 50], [150, 120], [60, 50]];
  let top = 0; for (let i = 0; i < 5; i++) { const a = P[(i + 4) % 5], b = P[i], c = P[(i + 1) % 5], cr = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), t = aci(a, b, c); top += cr < 0 ? t : 360 - t; }
  return yuv(top - s.a - s.b - s.c - s.e);
};
module.exports = S;
