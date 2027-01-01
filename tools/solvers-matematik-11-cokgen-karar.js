// Matematik · questions/matematik-11-cokgen-karar.js için bağımsız çözümler: çokgenler koordinatla kurulup çevre ve alan ölçülür,
// kenarlar ve yerleşimler tek tek sayılır, sınırlar taranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const rad = (a) => (a * Math.PI) / 180;
const alan = (P) => Math.abs(P.reduce((t, p, i) => t + p[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * p[1], 0)) / 2;
const cevre = (P) => P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
// kenarı a olan düzgün n-gen: adım adım yürüyerek kurulur
const duzgun = (n, a) => { const P = [[0, 0]]; for (let i = 0; i < n - 1; i++) P.push([P[i][0] + a * Math.cos(rad((360 * i) / n)), P[i][1] + a * Math.sin(rad((360 * i) / n))]); return P; };
const icAci = (n) => { const P = duzgun(n, 1), u = [P[n - 1][0], P[n - 1][1]], v = [P[1][0], P[1][1]]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI; };
const kosegen = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) c++; return c; };
const doser = (n) => { const k = 360 / icAci(n); return Math.abs(k - Math.round(k)) < 1e-6; };
// bir ucu diğerine bağlı parçaların toplam uzunluğu
const boy = (P, baglar) => baglar.reduce((t, [i, j]) => t + Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), 0);
// √3 yaklaşık değeriyle hesap: uzunluk ya da alan önce gerçek bulunur, sonra verilen yaklaşık köke çevrilir
const yak = (x, katsayi) => yuv((x / Math.sqrt(3)) * katsayi, 6);

S["mat-11-cokgen-karar-kolay"] = (s) => {
  if (s.kurgu === 1) return s.S * Math.min(...[[s.n1, s.pa], [s.n2, s.pb], [s.n3, s.pc], [s.n4, s.pd]].filter(([n]) => doser(n)).map((x) => x[1]));
  if (s.kurgu === 2) { let n = 3; while (icAci(n) < s.A - 1e-9) n++; return n; }
  if (s.kurgu === 3) { let n = 3; while (kosegen(n + 1) <= s.D) n++; return n; }
  if (s.kurgu === 4) { let best = 0; for (let t = 1; t <= 120; t++) { if (360 % t) continue; const n = 360 / t; if (cevre(duzgun(n, s.a)) <= s.L + 1e-6 && (!best || t < best)) best = t; } return best; }
  { const c = [cevre(duzgun(3, s.a)), cevre(duzgun(4, s.b)), cevre(duzgun(6, s.c))]; return yuv(s.p * (Math.max(...c) - Math.min(...c)), 4); }
};
S["mat-11-cokgen-karar-orta"] = (s) => {
  if (s.kurgu === 1) { const o = Math.sqrt(s.l ** 2 - s.e ** 2); const planlar = [[[0, 0], [s.w, 0], [s.w, s.h], [0, s.h]], [[0, 0], [s.b, 0], [s.b + o, s.e], [o, s.e]], [[0, 0], [s.c + s.d, 0], [s.c, s.g], [0, s.g]]]; return yuv(Math.min(...planlar.filter((P) => alan(P) >= s.S - 1e-9).map(cevre)), 4); }
  if (s.kurgu === 2) { let en = 0; for (let m = 0; m <= 4; m++) { const P = []; const kose = [[0, 0], [s.a, 0], [s.a, s.a], [0, s.a]]; kose.forEach((k, i) => { if (i >= m) { P.push(k); return; } const once = kose[(i + 3) % 4], sonra = kose[(i + 1) % 4], git = (h) => [k[0] + ((h[0] - k[0]) * s.t) / s.a, k[1] + ((h[1] - k[1]) * s.t) / s.a]; P.push(git(once), git(sonra)); }); if (P.length >= s.k) en = Math.max(en, alan(P)); } return yuv(en, 5); }
  if (s.kurgu === 3) { const w = 1.7 * s.a, d = 2 * s.a; const say = (x, y) => { let n = 0; for (let i = 0; (i + 1) * x <= s.p + 1e-9; i++) for (let j = 0; (j + 1) * y <= s.q + 1e-9; j++) n++; return n; }; return Math.max(say(w, d), say(d, w)); }
  if (s.kurgu === 4) { const a = [3, 4, 6].map((n) => { const A = alan(duzgun(n, s.L / n)); return n === 4 ? yuv(A, 6) : yak(A, 1.73); }); return yuv(Math.max(...a) - Math.min(...a), 4); }
  { const P = duzgun(6, s.s), M = [P.reduce((t, p) => t + p[0], 0) / 6, P.reduce((t, p) => t + p[1], 0) / 6]; const kisa = yak(boy(P, [[0, 2]]), 1.73), uzun = boy(P, [[0, 3]]), yari = boy([...P, M], [[0, 6]]); const t = [2 * kisa + uzun, 3 * kisa, 6 * yari]; return yuv(Math.max(...t) - Math.min(...t), 4); }
};
// petek ve kare ızgara: her gözün kenarları uç noktalarıyla bir kümeye eklenir
const kenarSay = (gozler) => { const k = new Set(); gozler.forEach((P) => P.forEach((p, i) => { const q = P[(i + 1) % P.length]; k.add([p, q].map((x) => x.map((t) => Math.round(t * 1000)).join(",")).sort().join("|")); })); return k.size; };
S["mat-11-cokgen-karar-zor"] = (s) => {
  if (s.kurgu === 1) { const R = 1, w = Math.sqrt(3), petek = [], izgara = []; for (let i = 0; i < s.m; i++) for (let j = 0; j < s.n; j++) { const cx = j * w + (i % 2) * (w / 2), cy = i * 1.5 * R; petek.push([0, 1, 2, 3, 4, 5].map((k) => [cx + Math.cos(rad(90 + 60 * k)), cy + Math.sin(rad(90 + 60 * k))])); izgara.push([[j, i], [j + 1, i], [j + 1, i + 1], [j, i + 1]]); } return Math.abs(kenarSay(petek) * s.h - kenarSay(izgara) * s.s); }
  if (s.kurgu === 2) { let c = 0; for (let n = 3; n <= 200; n++) { const a = icAci(n); if (Math.abs(a - Math.round(a)) < 1e-6 && a >= s.A - 1e-6 && kosegen(n) <= s.D) c++; } return c; }
  if (s.kurgu === 3) { const tur = (t, a) => { let x = 0, y = 0, yon = 0, n = 0; do { x += a * Math.cos(rad(yon)); y += a * Math.sin(rad(yon)); yon += t; n++; } while (Math.hypot(x, y) > 1e-6); return n * a; }; const A = tur(s.t1, s.a), B = tur(s.t2, s.b); let m = 1; while (!((m * s.w) % A === 0 && (m * s.w) % B === 0)) m++; return m; }
  if (s.kurgu === 4) { const gerek = (kenar) => { let n = 1; while (n * kenar - 2 * (n - 1) < s.P) n++; return n; }; return Math.min(gerek(4) * s.r, gerek(6) * s.t); }
  { let en = Infinity; const A = s.q * s.q; for (let x = 1; x <= A; x++) if (A % x === 0) en = Math.min(en, 2 * x + A / x); return (cevre(duzgun(4, s.q)) - en) * s.p; }
};
S["yazili-mat-11-cokgen-karar"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(icAci(s.n) - icAci(6), 6);
    if (s.kurgu === 2) { let n = 0; while (n * s.ah < s.S - 1e-9) n++; return n; }
    if (s.kurgu === 3) return yuv(boy(duzgun(6, s.s), [[0, 1], [1, 2], [2, 3]]), 4);
    if (s.kurgu === 4) return yuv(s.b * Math.sin(rad(30)), 6);
    return yuv(Math.hypot(s.w, s.h), 6);
  },
  1: (s) => {
    if (s.kurgu === 1) return kosegen(s.n) - kosegen(6);
    if (s.kurgu === 2) { let n = 0; while (n * alan(duzgun(4, s.s)) < s.S - 1e-6) n++; return n; }
    if (s.kurgu === 3) { const P = duzgun(6, s.s); return yuv(yak(boy(P, [[0, 2]]), 1.73) + boy(P, [[2, 3]]), 4); }
    const o = s.b * Math.cos(rad(30));
    if (s.kurgu === 4) return yuv(alan([[0, 0], [s.a, 0], [s.a + o, s.b / 2], [o, s.b / 2]]), 6);
    { const P = [[0, 0], [s.w, 0], [s.w, s.h], [0, s.h], [s.w / 2, 0], [s.w, s.h / 2], [s.w / 2, s.h], [0, s.h / 2]]; return yuv(boy(P, [[0, 2], [4, 6], [5, 7]]), 6); }
  },
  2: (s) => {
    if (s.kurgu === 1) { const tutar = (n, a) => { const P = duzgun(n, a); return P.length * s.q + cevre(P) * s.p; }; return yuv(Math.abs(tutar(s.n, s.b) - tutar(6, s.a)), 4); }
    if (s.kurgu === 2) { let n = 0, k = 0; while (n * s.ah < s.S - 1e-9) n++; while (k * s.s * s.s < s.S - 1e-9) k++; return Math.min(n * s.ph, k * s.pk); }
    if (s.kurgu === 3) { const P = duzgun(6, s.s); return yuv((boy(P, [[0, 1], [1, 2], [2, 3]]) - boy(P, [[0, 3]])) / s.v, 5); }
    if (s.kurgu === 4) { const o = s.b * Math.cos(rad(30)); return yuv((alan([[0, 0], [s.a, 0], [s.a, s.b], [0, s.b]]) - alan([[0, 0], [s.a, 0], [s.a + o, s.b / 2], [o, s.b / 2]])) * s.p, 4); }
    { const P = [[0, 0], [s.w, 0], [s.w, s.h], [0, s.h], [s.w / 2, 0], [s.w, s.h / 2], [s.w / 2, s.h], [0, s.h / 2]]; return yuv(s.p * Math.abs(boy(P, [[0, 2], [4, 6], [5, 7]]) - boy(P, [[0, 2], [1, 3]])), 4); }
  },
} };
module.exports = S;
