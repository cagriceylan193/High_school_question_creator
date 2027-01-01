// Matematik · questions/matematik-11-dortgen-gunluk.js için bağımsız çözümler: şekil koordinatla kurulur, uzunluk ve
// alanlar ayakkabı bağı yöntemiyle, sayımlar tek tek sayarak, bilinmeyenler ikiye bölerek bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return (a + b) / 2; };
const yon = (der, boy) => [boy * Math.cos((der * Math.PI) / 180), boy * Math.sin((der * Math.PI) / 180)];
// kenarı a, üst köşe açısı 60° olan eşkenar dörtgenin yan köşeleri
const yatayKose = (a, der) => uz(yon(270 - der / 2, a), yon(270 + der / 2, a));

S["mat-11-dortgen-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { let x = 0; for (let i = 0; i < s.n; i++) x += yatayKose(s.a, 60); return yuv(x, 4); }
  if (s.kurgu === 2) return yuv(alan([[0, 0], [s.w, s.r], [s.w, s.r + s.h], [0, s.h]]), 4);
  if (s.kurgu === 3) return yuv(uz([0, 0], [s.a, s.b]), 4);
  if (s.kurgu === 4) { const y = s.L / 2; return yuv(uz(yon(240, y), yon(300, y)), 4); }
  let t = 0; for (let i = 0; i < s.n; i++) t += s.a + ((s.c - s.a) * i) / (s.n - 1); return yuv(t, 4);
};
S["mat-11-dortgen-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) { const w = s.g / Math.sin(Math.PI / 6); let n = 0; while (s.s + (n + 1) * w <= s.L + 1e-9) n++; return n; }
  if (s.kurgu === 2) {
    const toplam = (x) => { const k = x - s.d, A = [0, 0], B = yon(-60, x), D = yon(-120, x), C = [0, B[1] - Math.sqrt(k * k - B[0] * B[0])]; return uz(A, B) + uz(B, C) + uz(C, D) + uz(D, A) + uz(B, D); };
    return yuv(kok((x) => toplam(x) - s.T, 2 * s.d, 500), 3);
  }
  if (s.kurgu === 3) return yuv(kok((h) => uz([-s.c / 2, 0], [s.a / 2, h]) - s.L, 0, s.L), 3);
  if (s.kurgu === 4) {
    // parçalar koordinatla dizilir (ardışıkların başlangıcı orta taban kadar kayar); en sağdaki köşe şerit boyudur
    let sag = 0; for (let i = 0; i < s.k; i++) { const e = (s.c - s.a) / 2, x = (i * (s.a + s.c)) / 2, kose = i % 2 ? [x, x + s.c, x + s.c - e, x + e] : [x + e, x + e + s.a, x + s.c, x]; sag = Math.max(sag, ...kose); } return yuv(sag, 4);
  }
  const kaplama = (h) => { const e = h / Math.tan(Math.PI / 6), D = [0, h], A = [e, 0], B = [e + s.b, 0], C = [2 * e + s.b, h]; return (uz(D, A) + uz(A, B) + uz(B, C)) * s.l; };
  return yuv(kok((h) => kaplama(h) - s.A, 0, 100), 3);
};
S["mat-11-dortgen-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) {
    // göz merkezleri yarım köşegen adımlarıyla taranır
    let n = 0; const e = s.e / 2, g = s.g / 2;
    for (let i = 1; i < 2 * s.n; i++) for (let j = 1; j < 2 * s.m; j++) if ((i + j) % 2 === 0 && i * e - e >= 0 && i * e + e <= s.W && j * g - g >= 0 && j * g + g <= s.H) n++;
    return n;
  }
  if (s.kurgu === 2) { const boy = (X) => { const y = X / s.n / 2; return 2 * kok((h) => Math.hypot(y, h) - s.a, 0, s.a); }; return yuv(boy(s.X) - boy(s.Z), 3); }
  if (s.kurgu === 3) { const tavan = (x) => s.H + ((s.r - s.H) * x) / s.W; return yuv(kok((x) => s.k - tavan(x), 0, s.W), 3); }
  if (s.kurgu === 4) { const t = s.a - s.d / 2; return yuv(4 * alan([[0, 0], [t, 0], [0, t]]), 3); }
  const ust = s.B / s.n + 2 * s.s, alt = s.C / s.n + 2 * s.s;
  return yuv(s.n * alan([[-alt / 2, 0], [alt / 2, 0], [ust / 2, s.L], [-ust / 2, s.L]]), 3);
};
const vitray = (s) => [[0, s.p], [s.m, 0], [0, -s.q], [-s.m, 0]];
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
const cerceve = (s, x, y) => [[0, 0], [x, 0], [x, y], [0, y]];
const duvar = (s) => { const e = (s.c - s.a) / 2; return alan([[0, 0], [s.c, 0], [s.c - e, s.h], [e, s.h]]); };
S["yazili-mat-11-dortgen-gunluk"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(alan(vitray(s)), 3);
    if (s.kurgu === 2) return yuv(cevre(cerceve(s, s.w + 2 * s.t, s.h + 2 * s.t)), 3);
    if (s.kurgu === 3) { const B = yon(60, s.L), u = [B[0] / s.L, B[1] / s.L]; return yuv((Math.acos(u[1]) * 180) / Math.PI, 3); }
    if (s.kurgu === 4) return yuv(alan([[0, 0], [s.G, 0], [s.G, -s.d2], [0, -s.d1]]), 2);
    return yuv(duvar(s), 1);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(cevre(vitray(s)), 3);
    if (s.kurgu === 2) return yuv(alan([[0, 0], [s.w + 2 * s.t, 0], [s.w + s.t, s.t], [s.t, s.t]]), 3);
    if (s.kurgu === 3) { const B = yon(60, s.L); return yuv(alan([[0, 0], B, [B[0], B[1] + s.s], [0, s.s]]), 3); }
    if (s.kurgu === 4) return yuv(uz([0, -s.d1], [s.G, -s.d2]), 1);
    return yuv(duvar(s) - s.w * s.g, 1);
  },
  2: (s) => {
    if (s.kurgu === 1) { const P = vitray(s); return yuv(cevre(P) + uz(P[0], P[2]) + uz(P[1], P[3]), 3); }
    if (s.kurgu === 2) return yuv(alan(cerceve(s, s.w + 2 * s.t, s.h + 2 * s.t)) - alan(cerceve(s, s.w, s.h)), 3);
    if (s.kurgu === 3) return yuv(yon(90, s.L)[1] - yon(30, s.L)[1], 3);
    if (s.kurgu === 4) return yuv(s.d1 + (s.d2 - s.d1) * ((s.G / 4) / s.G), 3);
    const gerek = 2 * (duvar(s) - s.w * s.g); let n = 0; while (n * s.K < gerek - 1e-9) n++; return n;
  },
} };
module.exports = S;
