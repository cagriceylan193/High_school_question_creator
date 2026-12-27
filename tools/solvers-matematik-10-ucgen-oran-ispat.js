// Matematik · yardımcı elemanlar, alan oranı, arazi ölçümü ve trigonometri yargıları
// (questions/matematik-10-ucgen-oran-ispat.js) için bağımsız çözümler: şekiller koordinatla kurulur, açıortaylar birim
// vektörlerle çizilir, doğrular kesiştirilir, alanlar köşe çarpımıyla, açılar ters trigonometriyle ölçülür.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180, der = (r) => (r * 180) / Math.PI;
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const ara = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
const bol = (P, Q, m, n) => ara(P, Q, m / (m + n));
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const birim = (v) => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l]; };
// P'den u yönündeki doğru ile RS doğrusunun kesişimi
const kes = (P, u, R, Q) => { const w = [Q[0] - R[0], Q[1] - R[1]], t = ((R[0] - P[0]) * w[1] - (R[1] - P[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]); return [P[0] + t * u[0], P[1] + t * u[1]]; };
const bul = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
// kenarlardan üçgen: B orijinde, C x ekseninde
const tepe = (a, c, b) => { const x = (c * c + a * a - b * b) / (2 * a); return [x, Math.sqrt(c * c - x * x)]; };

S["mat-10-yardimci-eleman"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [0, s.c], B = [0, 0], C = [s.a, 0], u = birim([B[0] - A[0], B[1] - A[1]]), v = birim([C[0] - A[0], C[1] - A[1]]);
    return alan([A, kes(A, [u[0] + v[0], u[1] + v[1]], B, C), C]);
  }
  if (k === 2) {
    const C = [0, 0], A = [s.b, 0], B = [0, s.a], D = ara(B, C, 0.5), E = ara(A, C, 0.5), G = kes(A, [D[0] - A[0], D[1] - A[1]], B, E);
    return alan([C, D, G, E]);
  }
  if (k === 3) {
    const B = [0, 0], C = [s.a, 0], A = tepe(s.a, s.c, s.b), u = birim([B[0] - A[0], B[1] - A[1]]), v = birim([C[0] - A[0], C[1] - A[1]]);
    return uz(kes(A, [u[0] + v[0], u[1] + v[1]], B, C), kes(A, [u[0] - v[0], u[1] - v[1]], B, C));
  }
  if (k === 4) {
    // B açısı taranır: diklik merkezi kurulup m(HBC) ölçülür
    const olc = (Bd) => {
      const Cd = 180 - s.A - Bd, B = [0, 0], C = [1, 0], A = kes(B, [Math.cos(rad(Bd)), Math.sin(rad(Bd))], C, [C[0] - Math.cos(rad(Cd)), Math.sin(rad(Cd))]);
      const n = [-(C[1] - A[1]), C[0] - A[0]], H = kes(B, n, A, [A[0], A[1] - 1]);
      return der(Math.atan2(H[1], H[0]));
    };
    return yuv(bul((Bd) => Math.abs(olc(Bd)) - s.u, Math.max(1, 90 - s.A + 0.01), 89.99));
  }
  const B = [0, 0], H = [s.p, 0], A = [s.p, s.h];
  // AB'ye dik doğrunun hipotenüsü kestiği nokta C
  const C = kes(A, [-(B[1] - A[1]), B[0] - A[0]], B, H);
  return alan([A, H, ara(B, C, 0.5)]);
};
S["mat-10-alan-oran-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  const A = [4, 8], B = [0, 0], C = [10, 0];
  if (k === 1) { const D = bol(B, C, s.m, s.n), E = bol(A, D, s.p, s.q); return yuv((alan([A, B, C]) / alan([A, B, E])) * s.S0); }
  if (k === 2) {
    const t = s.a + s.b + s.c, P = (u, V) => ara(A, V, u / t), D = P(s.a, B), E = P(s.a, C), F = P(s.a + s.b, B), G = P(s.a + s.b, C);
    return yuv((alan([F, B, C, G]) / alan([D, F, G, E])) * s.Tm);
  }
  if (k === 3) {
    const w = 3, h = s.S / 3, R = [[0, 0], [w, 0], [w, h], [0, h]], E = bol(R[1], R[2], s.m, s.n), F = kes(R[0], E, R[1], R[3]);
    return yuv(alan([R[2], R[3], F, E]));
  }
  if (k === 4) {
    // Pick teoremi: iç ve sınır ızgara noktaları sayılır
    const P = [[s.x1, 0], [s.W, s.y2], [s.x2, s.H], [0, s.y1]];
    let ic = 0, sinir = 0;
    for (let x = 0; x <= s.W; x++) for (let y = 0; y <= s.H; y++) {
      const c = P.map((p, i) => { const q = P[(i + 1) % 4]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]); });
      if (c.every((v) => v > 0)) ic++; else if (c.every((v) => v >= 0)) sinir++;
    }
    return ic + sinir / 2 - 1;
  }
  const D = bol(A, B, 1, s.p), E = bol(B, C, 1, s.q), F = bol(C, A, 1, s.r);
  return yuv((alan([D, E, F]) / alan([A, B, C])) * s.S);
};
// arazi: A orijinde, AB x ekseninde, AC yönü cos α'dan
const arazi = (s) => {
  const al = Math.acos(s.cn / s.hip), A = [0, 0], B = [s.c, 0], C = [s.b * Math.cos(al), s.b * Math.sin(al)];
  const aciB = Math.abs(Math.atan2(C[1] - B[1], C[0] - B[0]) - Math.PI);
  const u = birim([C[0] - B[0], C[1] - B[1]]), ayak = kes(A, [-u[1], u[0]], B, C);
  return { a: uz(B, C), S: alan([A, B, C]), sinB: Math.sin(aciB), h: uz(A, ayak) };
};
// kurguya göre: göl (iki kenar + açı), tarla (üç kenar), tepe (taban + iki açı), vinç, teleferik (kabin taranır)
const tarlaOlc = (s) => {
  const B = [0, 0], C = [s.a, 0], A = tepe(s.a, s.c, s.b), u = birim([B[0] - A[0], B[1] - A[1]]), v = birim([C[0] - A[0], C[1] - A[1]]);
  return { A, B, C, cosA: u[0] * v[0] + u[1] * v[1], S: alan([A, B, C]) };
};
const tepeOlc = (s) => {
  const AB = (s.p + s.q) * s.k, al = Math.asin(s.h / s.b), be = Math.asin(s.h / s.a);
  // gözlem açılarından biri geniş değildir: taban parçaları pozitif
  const T0 = kes([0, 0], [Math.cos(al), Math.sin(al)], [AB, 0], [AB - Math.cos(be), Math.sin(be)]);
  return { at: uz([0, 0], T0), bt: uz([AB, 0], T0), dik: T0[1], yuk: uz([0, 0], T0) * Math.tan(Math.atan(s.tn / s.td)) };
};
const vincOlc = (s) => {
  const uc = (c) => { const t = Math.acos(c); return [s.kol * Math.sin(t), s.h0 + s.kol * Math.cos(t)]; };
  const C = [0, s.h0 + s.mast], B = uc(s.c1 / s.d1), D = uc(s.c2 / s.d2);
  return { r1: uz(B, C), r2: uz(D, C), yB: B[1], dus: B[1] - D[1] };
};
const telOlc = (s) => {
  const g = arazi(s), al = Math.acos(s.cn / s.hip), B = [s.c, 0], C = [s.b * Math.cos(al), s.b * Math.sin(al)];
  // kabinin A'ya uzaklığı en küçük olduğu an üçlü aramayla bulunur
  let lo = 0, hi = g.a / s.v;
  const d = (t) => uz([0, 0], ara(B, C, (s.v * t) / g.a));
  for (let i = 0; i < 300; i++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (d(m1) < d(m2)) hi = m2; else lo = m1; }
  return { a: g.a, sure: g.a / s.v, yakin: d(lo), an: lo };
};
const coz = (s, i) => {
  const k = s.kurgu || 1;
  if (k === 1) { const g = arazi(s); return [g.a, g.S, g.sinB, g.h][i]; }
  if (k === 2) { const g = tarlaOlc(s); return [g.cosA, g.S, (g.S / 1000) * s.f, (2 * g.S) / Math.max(uz(g.B, g.C), uz(g.A, g.C), uz(g.A, g.B))][i]; }
  if (k === 3) { const g = tepeOlc(s); return [g.at, g.bt, g.dik, g.yuk][i]; }
  if (k === 4) { const g = vincOlc(s); return [g.r1, g.r2, g.yB, g.dus][i]; }
  const g = telOlc(s);
  // en küçük noktada eğri düz olduğundan an yuvarlanır
  return [g.a, g.sure, g.yakin, Math.round(g.an * 1e5) / 1e5][i];
};
S["yazili-mat-10-arazi-olcum"] = { parts: {
  0: (s) => coz(s, 0), 1: (s) => coz(s, 1), 2: (s) => coz(s, 2), 3: (s) => coz(s, 3),
} };
S["mat-10-trig-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1, sec = (c, p, q) => (c === 1 ? p : q), esit = (x, y) => Math.abs(x - y) < 1e-9;
  if (k === 1) {
    const al = Math.atan(s.a / s.b), be = Math.PI / 2 - al;
    return [sec(s.c1, Math.sin(al) > Math.sin(be), Math.sin(al) < Math.sin(be)), sec(s.c2, Math.cos(al) > 0.5, Math.cos(al) < 0.5), sec(s.c3, esit(Math.tan(al) * Math.tan(be), 1), esit(Math.sin(al) + Math.sin(be), 1))];
  }
  if (k === 2) {
    const al = Math.atan(s.p / s.q), be = Math.atan(s.r / s.s);
    return [sec(s.c1, al < be, al > be), sec(s.c2, Math.sin(al) > Math.sin(be), Math.sin(al) < Math.sin(be)), sec(s.c3, Math.cos(al) > Math.cos(be), Math.cos(al) < Math.cos(be))];
  }
  if (k === 3) {
    const al = Math.asin(s.p / s.h), be = Math.PI / 2 - al;
    return [esit(Math.cos(be), sec(s.c1, s.p, s.q) / s.h), sec(s.c2, esit(Math.tan(al) * Math.tan(be), 1), esit(Math.tan(al), Math.tan(be))), sec(s.c3, esit(Math.sin(al) ** 2 + Math.sin(be) ** 2, 1), esit(Math.sin(al) + Math.sin(be), 1))];
  }
  if (k === 4) {
    const m = rad(s.m), n = rad(s.n);
    return [sec(s.c1, Math.sin(m) < Math.sin(n), Math.sin(m) > Math.sin(n)), sec(s.c2, Math.cos(m) < Math.cos(n), Math.cos(m) > Math.cos(n)), esit(Math.sin(n), Math.cos(sec(s.c3, Math.PI / 2 - n, n)))];
  }
  const al = Math.atan2(s.p, s.q), be = Math.atan2(s.r, s.s);
  return [sec(s.c1, Math.tan(al) > Math.tan(be), Math.tan(al) < Math.tan(be)), sec(s.c2, Math.sin(al) > 0.5, Math.sin(al) < 0.5), sec(s.c3, be > Math.PI / 4, be < Math.PI / 4)];
} };
module.exports = S;
