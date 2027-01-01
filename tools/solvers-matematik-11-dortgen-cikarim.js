// Matematik · questions/matematik-11-dortgen-cikarim.js için bağımsız çözümler: dörtgeni koordinatla kurar, uzunlukları tarar ve sayar.
"use strict";
const S = {};
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (ps) => { let t = 0; for (let i = 0; i < ps.length; i++) { const [x1, y1] = ps[i], [x2, y2] = ps[(i + 1) % ps.length]; t += x1 * y2 - x2 * y1; } return Math.abs(t) / 2; };
const cevre = (ps) => ps.reduce((t, p, i) => t + uz(p, ps[(i + 1) % ps.length]), 0);
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const say = (a, b, kos) => { let c = 0; for (let i = a; i <= b; i++) if (kos(i)) c++; return c; };
// kenarları p, q, t olan üçgen çizilebilir mi: üçüncü köşe gerçekten doğrunun dışında kalıyor mu
const ucgen = (p, q, t) => { const x = (p * p - q * q + t * t) / (2 * t); return p * p - x * x > 1e-7; };
// AC köşegeni taranarak |AB|, |BC|, |CD|, |DA| kenarlı dörtgen var mı
const dortgenVar = (a, b, c, d) => { for (let i = 1; i < 20000; i++) { const t = (i * (a + b)) / 20000; if (ucgen(a, b, t) && ucgen(d, c, t)) return true; } return false; };
const ucAlan = (p, q, t) => { const x = (p * p - q * q + t * t) / (2 * t), h2 = p * p - x * x; return h2 > 0 ? (t * Math.sqrt(h2)) / 2 : -Infinity; };

S["mat-11-dortgen-cikarim-kolay"] = (s) => {
  if (s.kurgu === 1) { let en = 0; for (let x = 1; x <= 60; x++) if (dortgenVar(s.a, s.b, s.c, x)) en = x; return en; }
  if (s.kurgu === 2) { const E = [s.c, 0], B = [s.a, 0]; // C: B'ye q, E'ye p uzaklıkta
    const g = s.a - s.c, x = (s.p * s.p - s.q * s.q + g * g) / (2 * g), C = [s.c + x, Math.sqrt(s.p * s.p - x * x)]; return yuv(uz(E, B) + uz(B, C) + uz(C, E)); }
  if (s.kurgu === 3) { // x'i, AC'nin A açısını iki eş parçaya ayırdığı değer olarak ikiye bölmeyle bul
    const fark = (x) => { const a = s.m * x + s.c, b = s.n * x + s.d, D = [b * Math.cos(1), b * Math.sin(1)], C = [a + D[0], D[1]]; const acAB = Math.atan2(C[1], C[0]); return acAB - (1 - acAB); };
    let lo = 0.001, hi = 200; for (let i = 0; i < 80; i++) { const o = (lo + hi) / 2; if (fark(lo) * fark(o) <= 0) hi = o; else lo = o; } return yuv(4 * (s.m * lo + s.c)); }
  if (s.kurgu === 4) { const h = s.e / 2, A = [-h, 0], B = [0, -h], C = [h, 0], D = [0, h], T = [h + s.d, 0]; return yuv(alan([A, B, T, D]) - alan([A, B, C, D])); }
  // en küçük toplam uzaklık: ağırlıklı ortanca yinelemesi
  const e = s.e, g = s.g, K = [[0, 0], [e * 0.55, -g * 0.6], [e, 0], [e * 0.55, g * 0.4]]; let P = [e * 0.3, g * 0.1];
  for (let i = 0; i < 20000; i++) { let x = 0, y = 0, w = 0; for (const k of K) { const r = 1 / Math.max(uz(P, k), 1e-12); x += k[0] * r; y += k[1] * r; w += r; } P = [x / w, y / w]; }
  return Math.round(K.reduce((t, k) => t + uz(P, k), 0) * 1000) / 1000;
};
S["mat-11-dortgen-cikarim-orta"] = (s) => {
  if (s.kurgu === 1) return say(1, 100, (t) => ucgen(s.a, s.b, t) && ucgen(s.d, s.c, t));
  if (s.kurgu === 2) return say(1, s.a - 1, (c) => ucgen(s.p, s.q, s.a - c));
  if (s.kurgu === 3) { const L = []; for (let a = 1; a <= 60; a++) for (let b = a + 1; b <= 60; b++) for (let c = b + 1; c < a + b; c++) if (2 * (a + b) === s.P1 && 2 * (a + c) === s.P2 && 2 * (b + c) === s.P3) L.push(c); return L.length === 1 ? L[0] : NaN; }
  if (s.kurgu === 4) { // ince deltoitten ince dikdörtgene giden aile: köşegen toplamı / çevre oranının uç değerleri
    const oran = (K) => (uz(K[0], K[2]) + uz(K[1], K[3])) / cevre(K), t = 1e-9;
    const alt = oran([[0, 0], [0.5, -t], [1, 0], [0.5, t]]), ust = oran([[0, 0], [1, 0], [1, t], [0, t]]);
    return say(1, 2 * s.P, (n) => n > alt * s.P + 1e-6 && n < ust * s.P - 1e-6); }
  let c = 0; for (let bd = 1; bd <= 100; bd++) { const h = bd / 2; if (!(s.a > h && s.b > h)) continue; const x = Math.sqrt(s.a * s.a - h * h), y = Math.sqrt(s.b * s.b - h * h); c += new Set([x + y, Math.abs(y - x)].filter((ac) => ac > 1e-9).map(yuv)).size; }
  return c;
};
S["mat-11-dortgen-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) { let lo = Math.max(Math.abs(s.a - s.b), Math.abs(s.c - s.d)), hi = Math.min(s.a + s.b, s.c + s.d); const f = (t) => ucAlan(s.a, s.b, t) + ucAlan(s.d, s.c, t);
    for (let i = 0; i < 200; i++) { const m = lo + (hi - lo) / 3, n = hi - (hi - lo) / 3; if (f(m) < f(n)) lo = m; else hi = n; } return Math.round(f(lo) * 1000) / 1000; }
  if (s.kurgu === 2) return say(1, s.a - 1, (c) => { const x = (s.e * s.e - s.g * s.g + s.a * s.a - c * c) / (2 * (s.a + c)); return s.e * s.e - (x + c) ** 2 > 1e-7; });
  if (s.kurgu === 3) { let en = 0; const o = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; for (let d = 1; d < 180; d++) { const t = (d * Math.PI) / 180, A = [-s.e / 2, 0], C = [s.e / 2, 0], B = [(-s.g / 2) * Math.cos(t), (-s.g / 2) * Math.sin(t)], D = [-B[0], -B[1]]; en = Math.max(en, alan([o(A, B), o(B, C), o(C, D), o(D, A)])); } return yuv(en); }
  if (s.kurgu === 4) { let n = 0; for (let b = s.k; b < s.q; b++) for (let c = 1; c < 2 * s.q; c++) { const a = 2 * s.q - 2 * b - c; if (a > c && b * b - ((a - c) / 2) ** 2 > 1e-9) n++; } return n; }
  return say(1, s.h - 1, (a) => a <= s.h - a && s.S / (a * (s.h - a)) <= 1);
};
// eş iki dik üçgeni her kenar boyunca iki biçimde birleştirip oluşan dörtgenleri listeler
const birlesim = (p, q) => {
  const T = [[0, 0], [q, 0], [0, p]], L = [];
  for (let i = 0; i < 3; i++) {
    const U = T[i], V = T[(i + 1) % 3], W = T[(i + 2) % 3], ux = V[0] - U[0], uy = V[1] - U[1], n2 = ux * ux + uy * uy;
    const merkez = [U[0] + V[0] - W[0], U[1] + V[1] - W[1]]; const t = ((W[0] - U[0]) * ux + (W[1] - U[1]) * uy) / n2, ayak = [U[0] + t * ux, U[1] + t * uy], ayna = [2 * ayak[0] - W[0], 2 * ayak[1] - W[1]];
    for (const X of [merkez, ayna]) {
      let P = [W, U, X, V]; P = P.filter((b, j) => { const a = P[(j + 3) % 4], c = P[(j + 1) % 4]; return Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) > 1e-7; });
      if (P.length === 4) L.push({ P, dik: Math.abs(uz(P[0], P[2]) - uz(P[1], P[3])) < 1e-7, para: uz(P[0], [P[1][0] + P[3][0] - P[2][0], P[1][1] + P[3][1] - P[2][1]]) < 1e-7, iz: [...[0, 1, 2, 3].map((j) => uz(P[j], P[(j + 1) % 4])), uz(P[0], P[2]), uz(P[1], P[3])].map(yuv).sort((a, b) => a - b).join() });
    }
  }
  return L;
};
const yamuk = (s) => { // D = (x, h): |AD| = p, |CB| = q, DC = c
  const g = s.a - s.c, x = (s.p * s.p - s.q * s.q + g * g) / (2 * g), h = Math.sqrt(s.p * s.p - x * x); return { x, h, K: [[0, 0], [s.a, 0], [x + s.c, h], [x, h]] }; };
const tara = (e, g) => { // köşegenler e, g: kesim yeri ve açı taranır
  let lo = Infinity, hi = 0; const S1 = [1e-7, 0.25, 0.5, 0.75, 1 - 1e-7];
  for (const th of [1e-6, 0.5, 1, Math.PI / 2, 2, 2.6, Math.PI - 1e-6]) for (const s of S1) for (const t of S1) { const u = [Math.cos(th), Math.sin(th)], c = cevre([[-s * e, 0], [-t * g * u[0], -t * g * u[1]], [(1 - s) * e, 0], [(1 - t) * g * u[0], (1 - t) * g * u[1]]]); lo = Math.min(lo, c); hi = Math.max(hi, c); }
  return { lo, hi }; };
// madde çözümleri kurgu sırasıyla; her biri [1., 2., 3. madde]
const Y = [
  (s) => [() => new Set(birlesim(s.p, s.q).map((d) => d.iz)).size, () => yuv(Math.max(...birlesim(s.p, s.q).filter((d) => d.para && !d.dik).map((d) => cevre(d.P)))), () => yuv(Math.min(...birlesim(s.p, s.q).map((d) => cevre(d.P))))],
  (s) => { const K = (d) => { const t = (d * Math.PI) / 180, a = s.e / 2, b = s.g / 2; return [[-a, 0], [-b * Math.cos(t), -b * Math.sin(t)], [a, 0], [b * Math.cos(t), b * Math.sin(t)]]; };
    let enAB = 0, enAlan = 0, enK = null; for (let i = 1; i < 18000; i++) { const k = K(i / 100); enAB = Math.max(enAB, uz(k[0], k[1])); if (alan(k) > enAlan) { enAlan = alan(k); enK = k; } }
    return [() => Math.ceil(enAB - 1e-9) - 1, () => yuv(enAlan), () => yuv(cevre(enK))]; },
  (s) => { const y = yamuk(s); return [() => yuv(y.h), () => yuv(alan(y.K)), () => yuv(y.x)]; },
  (s) => { const { lo, hi } = tara(s.e, s.g); return [() => Math.ceil(hi - 1e-3) - 1, () => Math.floor(lo + 1e-3) + 1, () => { let n = 0; for (let c = 1; c < 3 * (s.e + s.g); c++) if (c > lo + 1e-3 && c < hi - 1e-3) n++; return n; }]; },
  (s) => { const x = Math.sqrt(s.a * s.a - s.h * s.h), y = Math.sqrt(s.b * s.b - s.h * s.h), B = [x, -s.h], D = [x, s.h], C1 = [x + y, 0], C2 = [x - y, 0]; return [() => yuv(uz([0, 0], C1)), () => yuv(uz([0, 0], C2)), () => yuv(alan([[0, 0], B, C1, D]) - alan([[0, 0], B, C2, D]))]; },
];
S["yazili-mat-11-dortgen-cikarim"] = { parts: Object.fromEntries([0, 1, 2].map((m) => [m, (s) => Y[s.kurgu - 1 || 0](s)[m]()])) };
module.exports = S;
