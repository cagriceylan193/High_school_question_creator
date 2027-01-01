// Matematik · questions/matematik-11-duzgun-cokgen.js için bağımsız çözümler: düzgün çokgenler koordinatla kurulur,
// açılar ve alanlar ölçülür, sayılacak şeyler tek tek sayılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ngon = (n, R = 1) => Array.from({ length: n }, (_, i) => [R * Math.cos((2 * Math.PI * i) / n), R * Math.sin((2 * Math.PI * i) / n)]);
const kenarli = (n, a) => ngon(n, a / (2 * Math.sin(Math.PI / n)));
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const aci = (p, o, q) => { const u = [p[0] - o[0], p[1] - o[1]], v = [q[0] - o[0], q[1] - o[1]]; return (Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), u[0] * v[0] + u[1] * v[1]) * 180) / Math.PI; };
const alan = (l) => Math.abs(l.reduce((a, p, i) => { const q = l[(i + 1) % l.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const orta = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const O = [0, 0];
const kes = (p, q, r, s) => { const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]), t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; };

S["mat-11-duzgun-cokgen-kolay"] = (s) => {
  if (s.kurgu === 1) { // dilim desenlerini tek tek döndürerek
    const d = Array.from({ length: s.n }, (_, i) => i % s.p);
    let say = 0;
    for (let k = 1; k <= 10 * s.n; k++) if (d.every((x, i) => d[(i + k) % s.n] === x) && ++say === s.t) return yuv((k * 360) / s.n);
    return -1;
  }
  if (s.kurgu === 2) { const V = kenarli(6, s.a); return yuv(V.reduce((t, p, i) => t + uz(p, V[(i + 1) % 6]), 0) + [0, 1, 2].reduce((t, i) => t + uz(V[i], V[i + 3]), 0)); }
  if (s.kurgu === 3) return Math.round((6 * alan([O, ...kenarli(6, s.L).slice(0, 2)])) / alan(kenarli(3, s.a)));
  if (s.kurgu === 4) { const V = ngon(s.n); return yuv(aci(O, V[0], V[s.k])); }
  const V = ngon(s.n, 3); return yuv((s.S * alan(V)) / alan([O, ...V.slice(0, s.k + 1)]), 3);
};
S["mat-11-duzgun-cokgen-orta"] = (s) => {
  if (s.kurgu === 1) { const g = new Set([0]); for (let x = s.k % s.n; x !== 0; x = (x + s.k) % s.n) g.add(x); return s.n - g.size; }
  if (s.kurgu === 2) { const V = ngon(6, 5), M = V.map((p, i) => orta(p, V[(i + 1) % 6])); return yuv((s.s * alan(M)) / alan([M[0], V[1], M[1]]), 3); }
  if (s.kurgu === 3) { const V = ngon(8, 5); return yuv((s.R * alan([O, V[0], V[1]])) / alan([V[0], V[1], V[4], V[5]]), 3); }
  if (s.kurgu === 4) { // karo sayısını deneyerek: boşluk = dört karonun buluştuğu her iç nokta
    for (let k = 2; k < 100; k++) { let b = 0; for (let i = 1; i < s.m; i++) for (let j = 1; j < k; j++) b++; if (b * alan(kenarli(4, s.a)) > s.H - 1e-6) return s.m * k; }
    return -1;
  }
  { // B köşesinde iki çokgeni kur
    const a = 1, V = kenarli(s.n, a), A = V[0], B = V[1], C = V[2];
    const t = (180 - 360 / s.m) * (Math.PI / 180), u = [(A[0] - B[0]) / a, (A[1] - B[1]) / a];
    const don = (w) => [B[0] + u[0] * Math.cos(w) - u[1] * Math.sin(w), B[1] + u[0] * Math.sin(w) + u[1] * Math.cos(w)];
    const K = [don(t), don(-t)].sort((p, q) => uz(p, O) - uz(q, O))[0];
    return yuv(aci(B, C, K));
  }
};
S["mat-11-duzgun-cokgen-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(alan(ngon(12, s.d / 2)), 4);
  if (s.kurgu === 2) {
    let n = 4; const say = (m) => { let c = 0; for (let i = 0; i < m; i++) for (let j = i + 2; j < m; j++) if (!(i === 0 && j === m - 1)) c++; return c; };
    while (say(n) < s.D) n++;
    const V = ngon(n), P = kes(V[0], V[2], V[1], V[s.k]); return yuv(aci(V[0], P, V[1]));
  }
  if (s.kurgu === 3) { // P'yi üç alanı sağlayacak biçimde sayısal olarak ara, sonra dördüncüyü ölç
    const toplam = 2 * (s.a + s.b + s.c), V = ngon(6, Math.sqrt((2 * toplam) / (3 * Math.sqrt(3))));
    const S3 = (P, i) => alan([P, V[i], V[(i + 1) % 6]]);
    let P = [0, 0];
    for (let it = 0; it < 60; it++) {
      const f = [S3(P, 0) - s.a, S3(P, 2) - s.b], h = 1e-4;
      const x = [P[0] + h, P[1]], y = [P[0], P[1] + h];
      const a = (S3(x, 0) - S3(P, 0)) / h, b = (S3(y, 0) - S3(P, 0)) / h, c = (S3(x, 2) - S3(P, 2)) / h, d = (S3(y, 2) - S3(P, 2)) / h, D = a * d - b * c;
      P = [P[0] - (f[0] * d - b * f[1]) / D, P[1] - (a * f[1] - c * f[0]) / D];
    }
    if (Math.abs(S3(P, 4) - s.c) > 1e-6) return -1;
    return yuv(S3(P, 3), 4);
  }
  if (s.kurgu === 4) { const V = ngon(6, 7); return yuv((s.S * alan([V[0], orta(V[2], V[3]), orta(V[4], V[5])])) / alan(V), 4); }
  const ic = kenarli(6, s.m * s.g), dis = kenarli(6, s.n * s.g);
  return yuv((s.S * alan([dis[0], dis[1], ic[1], ic[0]])) / alan(ic), 3);
};
const uzun = (s) => kenarli(6, s.a);
const YAZILI = [
    [(s) => yuv(aci(ngon(s.n)[0], O, ngon(s.n)[1])), (s) => yuv(((s.k * s.s) / (s.n * s.s)) * 360), (s) => yuv(aci(O, ngon(s.n)[0], ngon(s.n)[1]))],
    [(s) => { // 7 altıgenin bir kez geçen kenarlarını say
      const C = [O, ...ngon(6, Math.sqrt(3) * s.a).map((p) => [p[0] * Math.cos(Math.PI / 6) - p[1] * Math.sin(Math.PI / 6), p[0] * Math.sin(Math.PI / 6) + p[1] * Math.cos(Math.PI / 6)])];
      const say = new Map();
      C.forEach((c) => { const H = ngon(6, s.a).map((p) => [p[0] + c[0], p[1] + c[1]]); H.forEach((p, i) => { const m = orta(p, H[(i + 1) % 6]), k = m.map((v) => Math.round((v / s.a) * 1000) || 0).join(); say.set(k, (say.get(k) || 0) + 1); }); });
      return yuv([...say.values()].filter((v) => v === 1).length * s.a);
    }, (s) => yuv((7 * alan(uzun(s))) / Math.sqrt(3), 3), (s) => { const d = Math.sqrt(3) * s.a; return yuv((2 * d) ** 2, 3); }],
    [(s) => { const V = ngon(s.n, s.d / 2); let t = 0; for (let i = 0; i < s.n; i++) for (let j = i + 1; j < s.n; j++) if (Math.abs(uz(V[i], V[j]) - s.d) < 1e-9) t += uz(V[i], V[j]); return yuv(t, 3); },
      (s) => { const V = ngon(s.n); for (let t = 1; t < 3600; t++) { const w = ((t / 10) * Math.PI) / 180; if (V.every((p) => V.some((q) => uz([p[0] * Math.cos(w) - p[1] * Math.sin(w), p[0] * Math.sin(w) + p[1] * Math.cos(w)], q) < 1e-6))) return t / 10; } return -1; },
      (s) => { const V = ngon(s.n); let say = 0; for (let e = 0; e < s.n; e++) { const w = (Math.PI * e) / s.n, u = [Math.cos(w), Math.sin(w)]; if (!V.some((p) => Math.abs(p[0] * u[1] - p[1] * u[0]) < 1e-9)) say++; } return say; }],
    [(s) => { const V = kenarli(s.n, s.a); let t = 0; for (let i = 0; i < s.k; i++) t += uz(V[i], V[i + 1]); return yuv(t, 3); }, (s) => yuv(aci(ngon(s.n)[0], O, ngon(s.n)[s.k])), (s) => yuv(aci(ngon(s.n)[1], ngon(s.n)[0], ngon(s.n)[s.k]))],
    [(s) => yuv(uz(uzun(s)[0], uzun(s)[3]), 3), (s) => { const V = uzun(s); return yuv((2 * uz(orta(V[0], V[1]), O)) ** 2, 3); }, (s) => { const V = ngon(6); let t = 1; while (!V.some((q) => uz([Math.cos((t * Math.PI) / 180), Math.sin((t * Math.PI) / 180)], q) < 1e-9)) t++; return t * s.k; }],
];
S["yazili-mat-11-duzgun-cokgen"] = { parts: Object.fromEntries([0, 1, 2].map((j) => [j, (s) => YAZILI[s.kurgu - 1][j](s)])) };
module.exports = S;
