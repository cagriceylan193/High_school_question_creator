// Matematik · questions/matematik-11-cokgen-aci.js için bağımsız çözümler: çokgenleri koordinatlarla kurup açıları
// vektörlerden ölçerek, köşeleri sayarak ve hareketi adım adım benzeterek bulur.
"use strict";
const S = {};
const yuv = (v, k = 4) => Math.round(v * 10 ** k) / 10 ** k;
const RAD = Math.PI / 180;
const fark = (a, b) => [a[0] - b[0], a[1] - b[1]];
const aci = (p, q, r) => { const u = fark(p, q), w = fark(r, q); return Math.abs(Math.atan2(u[0] * w[1] - u[1] * w[0], u[0] * w[0] + u[1] * w[1])) / RAD; };
const duzgun = (n) => Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]);
const kesisim = (p1, p2, p3, p4) => { const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]), a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]; return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]; };
// çember üzerindeki (saat yönünün tersine sıralı) köşelerin iç açıları toplamı: köşe köşe ölçülür
const acilar = (P) => P.map((p, i) => aci(P[(i + P.length - 1) % P.length], p, P[(i + 1) % P.length]));
const toplam = (l) => l.reduce((a, b) => a + b, 0);
const icToplam = (k) => toplam(acilar(duzgun(k)));
const icAci = (n) => acilar(duzgun(n))[0];

S["mat-11-cokgen-aci-kolay"] = (s) => {
  if (s.kurgu === 1) { const P = duzgun(s.n); return yuv(aci(P[s.i], P[0], P[s.i + s.g])); }
  if (s.kurgu === 2) {
    // A açısı a olan, köşeleri çember üzerinde bir n-gen
    const yay = [180 - s.a, ...Array(s.n - 2).fill((2 * s.a) / (s.n - 2)), 180 - s.a]; let t = 0;
    const P = yay.map((w) => { const p = [Math.cos(t * RAD), Math.sin(t * RAD)]; t += w; return p; });
    const ic = acilar(P); if (Math.abs(ic[0] - s.a) > 1e-6) return NaN;
    return yuv(toplam(ic.slice(1).map((x) => 360 - x)));
  }
  if (s.kurgu === 3) {
    const P = duzgun(s.n), orta = (i) => [(P[i][0] + P[(i + 1) % s.n][0]) / 2, (P[i][1] + P[(i + 1) % s.n][1]) / 2];
    // kesim 0. kenarın ve k. kenarın ortasından geçer; p köşeli parçayı veren k aranır
    for (let k = 1; k < s.n; k++) {
      const bir = [orta(0), ...P.slice(1, k + 1), orta(k)], iki = [orta(k), ...P.slice(k + 1), P[0], orta(0)];
      if (bir.length === s.p) return yuv(toplam(acilar(iki)));
    }
    return NaN;
  }
  if (s.kurgu === 4) { const P = duzgun(s.n), T = [P[0], P[s.p], P[s.p + s.q]]; return yuv(Math.max(...acilar(T))); }
  const P = duzgun(s.n), taban = fark(P[1], P[0]), kenar = fark(P[(s.k + 1) % s.n], P[s.k]), x = aci(taban, [0, 0], kenar);
  return yuv(Math.min(x, 180 - x));
};

S["mat-11-cokgen-aci-orta"] = (s) => {
  if (s.kurgu === 1) {
    const dis = (n) => { const P = duzgun(n); return 180 - aci(P[0], P[1], P[2]); };
    const P_ = 180 - 360 / s.n - 360 / s.m;
    for (let m = 3; m <= 400; m++) if (Math.abs(180 - dis(s.n) - dis(m) - P_) < 1e-6) return m;
    return NaN;
  }
  if (s.kurgu === 2) { for (let n = s.k + 3; n <= 100; n++) if (Math.abs(icToplam(n - s.k + 1) - icToplam(s.k + 1) - 180 * s.t) < 1e-6) return n; return NaN; }
  if (s.kurgu === 3) {
    const P = duzgun(s.n), A = P[0], d = fark(P[s.k], A), l = Math.hypot(...d), u = [d[0] / l, d[1] / l], w = fark(P[1], A), t = w[0] * u[0] + w[1] * u[1];
    const B2 = [A[0] + 2 * t * u[0] - w[0], A[1] + 2 * t * u[1] - w[1]];
    return yuv(aci(B2, A, P[s.n - 1]));
  }
  if (s.kurgu === 4) {
    const hedef = (180 * s.k) / s.n;
    for (let n = 3; n <= 400; n++) { if (2 * s.k >= n) continue; const P = duzgun(n), o = (i) => [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; if (Math.abs(aci(P[1], o(0), o(s.k)) - hedef) < 1e-7) return n; }
    return NaN;
  }
  const girinti = 360 - s.t - 360 / s.n;
  // uç açısı t olan üçgenler eklenmiş düzgün N-geni kurup girinti açısını ölçer
  for (let N = 3; N <= 100; N++) {
    const P = duzgun(N), h = (Math.hypot(...fark(P[1], P[0])) / 2) / Math.tan((s.t / 2) * RAD);
    const uc = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = Math.hypot(...m); return [m[0] * (1 + h / l), m[1] * (1 + h / l)]; };
    const ic = 360 - aci(uc(P[0], P[1]), P[1], uc(P[1], P[2]));
    if (Math.abs(ic - girinti) < 1e-6) return N;
  }
  return NaN;
};

S["mat-11-cokgen-aci-zor"] = (s) => {
  if (s.kurgu === 1) {
    const d = (360 / s.n) * RAD, B = [0, 0], A = [-1, 0], C = [Math.cos(d), Math.sin(d)];
    // çokgen AB ve BC'nin üstünde (sola dönüş); şekiller sağ tarafa kurulur
    const dis = (p, q) => { const w = fark(q, p); return [w[1], -w[0]]; };
    const kare = (p, q) => ({ p: [p[0] + dis(p, q)[0], p[1] + dis(p, q)[1]], q: [q[0] + dis(p, q)[0], q[1] + dis(p, q)[1]] });
    const ucgen = (p, q) => [(p[0] + q[0]) / 2 + (dis(p, q)[0] * Math.sqrt(3)) / 2, (p[1] + q[1]) / 2 + (dis(p, q)[1] * Math.sqrt(3)) / 2];
    const K = s.t === 1 ? ucgen(A, B) : kare(A, B).q, L = s.t === 3 ? kare(B, C).p : ucgen(B, C);
    return yuv(aci(B, K, L));
  }
  if (s.kurgu === 2) { const P = duzgun(s.n), X = kesisim(P[0], P[s.b + s.i], P[s.b], P[s.b + s.i + s.j]); return yuv(aci(P[0], X, P[s.b])); }
  if (s.kurgu === 3) {
    for (let n = s.p; n <= 200; n++) {
      const r = n - s.p, kalan = 360 - s.p * (180 - s.a);
      // kalan dış açı r köşeye eşit bölünebiliyor ve her biri 180 − B'den küçük mü
      if (r >= 1 && kalan / r < 180 - s.B - 1e-9) return n;
    }
    return NaN;
  }
  if (s.kurgu === 4) {
    // karonun tabanındaki yön her köşede levhanın ve karonun dış açıları kadar döner; n köşe tek tek toplanır
    let t = 0; const dm = 180 - icAci(s.m), dn = 180 - icAci(s.n);
    for (let i = 0; i < s.n; i++) t += dm + dn;
    return yuv(t);
  }
  let x = 0, y = 0, yon = 0;
  for (let k = 1; k <= 5000; k++) { x += s.a * Math.cos(yon * RAD); y += s.a * Math.sin(yon * RAD); yon = (yon + s.al) % 360; if (yon === 0 && Math.hypot(x, y) < 1e-6) return k * s.a; }
  return NaN;
};

const kemer = (k) => Array.from({ length: k + 1 }, (_, i) => [-Math.cos((Math.PI * i) / k), Math.sin((Math.PI * i) / k)]);
const kendine = (n, t) => { const P = duzgun(n), c = Math.cos(t * RAD), d = Math.sin(t * RAD); return P.every((p) => { const q = [p[0] * c - p[1] * d, p[0] * d + p[1] * c]; return P.some((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) < 1e-7); }); };
const enKucuk = (f) => { for (let i = 1; i <= 36000; i++) if (f(i / 100)) return i / 100; return NaN; };
const salon = (s) => { const P = [[0, 0], [s.a, 0]], dx = 1, dy = 1; let x = s.a, y = s.b - s.k * dy; P.push([x, y]); for (let i = 0; i < s.k; i++) { x -= dx; P.push([x, y]); y += dy; P.push([x, y]); } P.push([0, y]); return P; };
const donus = (P) => P.map((p, i) => { const u = fark(p, P[(i + P.length - 1) % P.length]), w = fark(P[(i + 1) % P.length], p); return u[0] * w[1] - u[1] * w[0] > 0 ? 90 : -90; });
S["yazili-mat-11-cokgen-aci"] = { parts: {
  0: (s) => [() => yuv(aci(kemer(s.k)[0], kemer(s.k)[1], kemer(s.k)[2]), 2), () => yuv(enKucuk((t) => kendine(s.n, t)), 2), () => yuv(toplam(acilar(duzgun(s.n))), 2), () => yuv(180 - icAci(s.n), 2), () => donus(salon(s)).filter((t) => t > 0).length][s.kurgu - 1](),
  1: (s) => [() => { const P = kemer(s.k); return yuv(aci([0, 0], P[0], P[1]), 2); }, () => { const P = duzgun(s.n), t = (360 * s.s) / s.n * RAD, A = [Math.cos(t), Math.sin(t)]; return P.findIndex((p) => Math.hypot(p[0] - A[0], p[1] - A[1]) < 1e-7); }, () => { const P = duzgun(s.n); return yuv(toplam(acilar(P).map((x) => (x / 360) * 3 * s.r * s.r)), 2); }, () => { let y = 0; for (let i = 0; i < s.k; i++) y += 180 - icAci(s.n); return yuv(y, 2); }, () => toplam(salon(s).map((p, i, P) => 180 - donus(P)[i]))][s.kurgu - 1](),
  2: (s) => [() => { const P = kemer(s.k), a = fark(P[1], P[0]), b = fark(P[s.j], P[s.j - 1]); return yuv(aci(a, [0, 0], b), 2); }, () => yuv(enKucuk((t) => kendine(s.n, t) && kendine(s.m, t)), 2), () => { const P = duzgun(s.n); return yuv(toplam(acilar(P).map((x) => ((360 - x) / 360) * 3 * s.r * s.r)), 2); }, () => { let k = 0, yon = 0; while (yon <= 90 + 1e-9) { k++; yon += 180 - icAci(s.n); } return k; }, () => { const P = salon(s); return toplam(P.map((p, i) => Math.hypot(...fark(P[(i + 1) % P.length], p)))); }][s.kurgu - 1](),
} };
module.exports = S;
