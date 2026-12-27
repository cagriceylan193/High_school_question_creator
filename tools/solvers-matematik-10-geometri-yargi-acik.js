// Matematik 10 · yardımcı eleman yargıları, geometri tasarım ve alan parçalama (questions/matematik-10-geometri-yargi-acik.js)
// için bağımsız çözümler: noktalar koordinata yerleştirilir, uzaklıklar ve alanlar ölçülür, bilinmeyenler taranır.
"use strict";
const S = {};
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const esit = (a, b) => Math.abs(a - b) < 1e-6;
const ara = (A, B, t) => [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
const orta = (A, B) => ara(A, B, 0.5);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const enaz = (g, lo, hi) => { for (let i = 0; i < 300; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (g(a) < g(b)) hi = b; else lo = a; } return (lo + hi) / 2; };
const dogruUz = (P, A, B) => uz(P, ara(A, B, enaz((t) => uz(P, ara(A, B, t)), -20, 20)));
// kenarları verilen üçgenin köşeleri (B başlangıçta, C yatayda)
const ucgen = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return [[x, Math.sqrt(c * c - x * x)], [0, 0], [a, 0]]; };
const aciA = (A, B, C) => Math.acos(((B[0] - A[0]) * (C[0] - A[0]) + (B[1] - A[1]) * (C[1] - A[1])) / (uz(A, B) * uz(A, C)));

S["mat-10-yardimci-eleman-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [0, 4 * s.p], B = [0, 0], C = [3 * s.p, 0], M = orta(A, C), G = [(A[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    return [esit(uz(B, M), ((7 - 2 * s.s1) * s.p) / 2), esit(uz(B, G), (5 * s.p * (1 + s.s2)) / 6), esit(alan([A, B, M]), (2 + s.s3) * s.p * s.p)];
  }
  if (k === 2) {
    const [A, B, C] = ucgen(s.a, s.b, s.c);
    // D: açıortay üzerinde olan (AB ve AC'ye eşit uzak) taban noktası
    const t = enaz((t) => Math.abs(dogruUz(ara(B, C, t), A, B) - dogruUz(ara(B, C, t), A, C)), 0, 1), D = ara(B, C, t);
    const esitUz = Math.abs(dogruUz(D, A, B) - dogruUz(D, A, C)) < 1e-4;
    return [Math.abs(uz(B, D) - (s.a * (s.s1 * s.c + (1 - s.s1) * s.b)) / (s.b + s.c)) < 1e-4,
      Math.abs(alan([A, B, D]) / alan([A, D, C]) - (s.s2 * s.c + (1 - s.s2) * s.b) / (s.s2 * s.b + (1 - s.s2) * s.c)) < 1e-4, s.s3 ? esitUz : !esitUz];
  }
  if (k === 3) {
    const A = [s.p, s.h], B = [0, 0], C = [s.p + s.q, 0], H = [s.p, 0], dar = aciA(A, B, C) < Math.PI / 2;
    return [esit(uz(A, B), s.s1 * s.c + (1 - s.s1) * (s.h + s.p)), s.s2 ? dar : !dar, esit(alan([A, B, H]) / alan([A, H, C]), (s.s3 * s.p * s.q + (1 - s.s3) * s.p * s.p) / (s.q * s.q))];
  }
  if (k === 4) {
    const u = s.u * s.k, h = s.h * s.k, A = [u, h], B = [0, 0], C = [2 * u, 0];
    const y = enaz((y) => Math.abs(uz([u, y], A) - uz([u, y], B)), -h, h), O = [u, y], dBC = dogruUz(O, B, C);
    const yakin = (a, b) => Math.abs(a - b) < 1e-4;
    return [yakin(uz(O, B), (s.s1 * s.R + ((1 - s.s1) * 2 * s.h) / 3) * s.k), yakin(dBC, (s.s2 * (s.h - s.R) + ((1 - s.s2) * s.h) / 3) * s.k), s.s3 ? uz(O, A) > dBC : uz(O, A) < dBC];
  }
  const [A, B, C] = ucgen(s.a * s.k, s.b * s.k, s.c * s.k), D = orta(A, B), E = orta(A, C), F = orta(B, C);
  return [esit(uz(D, E), (s.a * s.k * (s.s1 * 3 + (1 - s.s1) * 4)) / 6), esit(uz(D, E) + uz(E, F) + uz(F, D), ((s.a + s.b + s.c) * s.k) / (4 - 2 * s.s2)), esit(alan([A, D, E]), alan([A, B, C]) / (2 + 2 * s.s3))];
} };

// açık uçlu bölümler: her kurgu kendi ölçümünü yapar
const coz = (s, i) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const B = [0, 0], C = [Math.hypot(s.a, s.b), 0], c = C[0], A = [(s.a * s.a) / c, (s.a * s.b) / c];
    const H = ara(B, C, enaz((t) => uz(A, ara(B, C, t)), 0, 1));
    return [uz(B, C), uz(A, H), uz(A, H) * s.f, alan([A, B, H])][i];
  }
  if (k === 2) {
    const u = s.u * s.k, h = s.h * s.k, A = [u, h], B = [0, 0], C = [2 * u, 0], M = [u, 0];
    return [uz(A, B), dogruUz(M, A, B), uz(A, B) + uz(A, C) + uz(B, C) + uz(A, M), alan([A, B, C])][i];
  }
  if (k === 3) {
    const p = s.p * s.k, q = s.q * s.k, w = s.s * s.k, A = [0, p], B = [-w, 0], C = [0, -q], D = [w, 0];
    return [uz(A, B), uz(A, B) + uz(B, C) + uz(C, D) + uz(D, A), alan([A, B, C, D]), alan([A, B, D]) / alan([A, B, C, D])][i];
  }
  if (k === 4) {
    const h = 2 * s.hh * s.k, t = s.t * s.k, w = s.w * s.k, A = [0, h], B = [0, 0], E = [t, h / 2];
    const bayrak = alan([A, B, [w, 0], [w, h]]), u = alan([A, B, E]);
    return [uz(A, E), u, bayrak - u, u / bayrak][i];
  }
  // kirişin çubukları tek tek kurulup sayılır
  const pts = [], h = (s.s * Math.sqrt(3)) / 2;
  for (let j = 0; j <= s.n; j++) pts.push([j * s.s, 0]);
  for (let j = 0; j < s.n; j++) pts.push([(j + 0.5) * s.s, h]);
  const cubuk = [];
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) if (esit(uz(pts[a], pts[b]), s.s)) cubuk.push(uz(pts[a], pts[b]));
  const dis = [[0, 0], [s.n * s.s, 0], [(s.n - 0.5) * s.s, h], [0.5 * s.s, h]];
  return [cubuk.length, cubuk.reduce((t, x) => t + x, 0), h / Math.sqrt(3), alan(dis) / Math.sqrt(3)][i];
};
S["yazili-mat-10-geometri-tasarim"] = { parts: { 0: (s) => coz(s, 0), 1: (s) => coz(s, 1), 2: (s) => coz(s, 2), 3: (s) => coz(s, 3) } };

S["mat-10-alan-parcalama"] = (s) => {
  const k = s.kurgu || 1;
  const tara = (kosul) => { for (let x = 1; x <= 4000; x++) if (kosul(x)) return x; return NaN; };
  if (k === 1) {
    const [A, B, C] = ucgen(15, 13, 14), D = ara(B, C, s.m / (s.m + s.n));
    const o = alan([A, B, C]), f = (alan([A, B, D]) - alan([A, D, C])) / o;
    return tara((x) => esit(x * f, s.F));
  }
  if (k === 2) {
    const A = [3, 9], B = [0, 0], C = [11, 0], E = orta(A, C), F = orta(A, B), G = [14 / 3, 3];
    const oran = alan([A, F, G, E]) / alan([A, B, C]);
    return yuv(s.Q / oran);
  }
  if (k === 3) {
    const A = [5, 9], B = [0, 0], C = [14, 0], t = s.m + s.n + s.k, D = ara(B, C, s.m / t), E = ara(B, C, (s.m + s.n) / t);
    return yuv((s.P * alan([A, D, C])) / alan([A, B, E]));
  }
  if (k === 4) {
    const tri = (q) => alan([[0, 0], [q, 0], [q / 2, (q * Math.sqrt(3)) / 2]]);
    return yuv((s.H * tri(s.q)) / (tri(s.q) - tri(s.p)));
  }
  // şerit: L biçiminin alanı kare hücrelerin dört üçgeniyle sayılır; uzunluk taranır
  const alanL = (L) => {
    const w = s.w, X = Math.floor(L / 2) + w, Y = L - X + w;
    let say = 0;
    for (let i = 0; i < X; i++) for (let j = 0; j < Y; j++)
      for (const [dx, dy] of [[0.5, 0.2], [0.8, 0.5], [0.5, 0.8], [0.2, 0.5]]) {
        const x = i + dx, y = j + dy, kol1 = y < w && x - (X - w) < y, kol2 = x > X - w && x - (X - w) < y;
        if (kol1 || kol2) say++;
      }
    return say / 4;
  };
  return tara((L) => L >= 3 * s.w - 1 && esit(alanL(L), s.V));
};

module.exports = S;
