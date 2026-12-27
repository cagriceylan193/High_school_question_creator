// Matematik 10 · sayma yargıları, iki üçgen ve serpme grafiği (questions/matematik-10-sayma-trig-yargi.js) için bağımsız çözümler:
// sayma soruları tek tek listeleyerek, trigonometri soruları noktaları koordinata yerleştirip ölçerek çözülür.
"use strict";
const S = {};
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const dizi = (n) => [...Array(n).keys()];
const altkume = (n, k) => { let c = 0; for (let m = 0; m < 1 << n; m++) if (dizi(n).filter((i) => (m >> i) & 1).length === k) c++; return c; };
const siralar = (n) => (n === 0 ? [[]] : siralar(n - 1).flatMap((p) => dizi(n).map((i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));

S["mat-10-sayma-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const satir = [[1]];
    for (let r = 1; r <= s.n; r++) satir.push(dizi(r + 1).map((i) => (satir[r - 1][i - 1] || 0) + (satir[r - 1][i] || 0)));
    const sat = satir[s.n], x = sat[s.r], ust = satir[s.n - 1], a = ust[s.r - 1], b = ust[s.r];
    let carp = 1; for (let i = 2; i <= s.r; i++) carp *= i;
    return [sat.reduce((t, y) => t + y, 0) === (s.s1 ? 2 ** s.n : 2 * s.n), x === (s.s2 ? altkume(s.n, s.r) : altkume(s.n, s.r) * carp), x === (s.s3 ? a + b : a * b)];
  }
  if (k === 2) {
    const n = s.k + s.e, uclu = altkume(n, 3);
    let gorev = 0, kizli = 0, ikili = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { gorev++; if (i < j) { ikili++; if (i < s.k || j < s.k) kizli++; } }
    return [uclu === (s.s1 ? (n * (n - 1) * (n - 2)) / 6 : n * (n - 1) * (n - 2)), gorev === (s.s2 ? n * (n - 1) : (n * (n - 1)) / 2), kizli === (s.s3 ? (n * (n - 1) - s.e * (s.e - 1)) / 2 : s.k * (n - 1))];
  }
  if (k === 3) {
    let farkli = 0, cift = 0, tum = 0;
    for (let a = 1; a <= s.m; a++) for (let b = 1; b <= s.m; b++) for (let c = 1; c <= s.m; c++) { tum++; if (a !== b && a !== c && b !== c) { farkli++; if (c % 2 === 0) cift++; } }
    const o = dizi(s.m).filter((i) => (i + 1) % 2 === 0).length;
    return [farkli === (s.s1 ? s.m * (s.m - 1) * (s.m - 2) : s.m ** 3), cift === (s.s2 ? o * (s.m - 1) * (s.m - 2) : (s.m - o) * (s.m - 1) * (s.m - 2) + o), tum === (s.s3 ? s.m ** 3 : 3 * s.m)];
  }
  if (k === 4) {
    const P = siralar(s.n), yan = P.filter((p) => Math.abs(p.indexOf(0) - p.indexOf(1)) === 1).length;
    const bir = siralar(s.n - 1).length;
    return [P.length === (s.s1 ? P.length : s.n * s.n), yan === (s.s2 ? 2 * bir : bir), P.length - yan === (s.s3 ? P.length - 2 * bir : P.length - bir)];
  }
  const pts = [...dizi(s.a).map((i) => [i, 0]), ...dizi(s.b).map((i) => [i * 1.37 + 0.2, 1])], n = pts.length;
  const dogruda = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) < 1e-9;
  let parca = 0, ucgen = 0; const dogrular = new Set();
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    if (pts[i][1] !== pts[j][1]) parca++;
    dogrular.add(dizi(n).filter((m) => dogruda(pts[i], pts[j], pts[m])).join(","));
    for (let m = j + 1; m < n; m++) if (!dogruda(pts[i], pts[j], pts[m])) ucgen++;
  }
  const C2 = altkume(n, 2);
  return [parca === (s.s1 ? s.a * s.b : C2), ucgen === (s.s2 ? s.a * altkume(s.b, 2) + s.b * altkume(s.a, 2) : altkume(n, 3)), dogrular.size === (s.s3 ? s.a * s.b + 2 : C2)];
} };

const nokta = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
S["mat-10-trig-iki-ucgen"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const B = [0, 0], A = [s.a * s.k, 0], C = nokta(s.b * s.k, (2 * Math.PI) / 3);
    const al = Math.asin(s.p1 / s.h1), de = Math.asin(s.p2 / s.h2);
    // A'dan C'ye bakan yöne al açısıyla ışın; D'de AC'yi de açısıyla gören nokta taranır
    const u = Math.atan2(C[1] - A[1], C[0] - A[0]);
    const gor = (r) => { const D = [A[0] + r * Math.cos(u + al), A[1] + r * Math.sin(u + al)]; return Math.acos(((A[0] - D[0]) * (C[0] - D[0]) + (A[1] - D[1]) * (C[1] - D[1])) / (uz(A, D) * uz(C, D))); };
    let lo = 1e-6, hi = 1e5;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (gor(m) > de) lo = m; else hi = m; }
    return yuv(uz(C, [A[0] + lo * Math.cos(u + al), A[1] + lo * Math.sin(u + al)]));
  }
  if (k === 2) {
    const angB = Math.asin(s.pb / s.hb), angC = Math.asin(s.pc / s.hc), angA = Math.PI - angB - angC;
    // AC verilmiş: A ve C konur, B; A'dan angA yönündeki ışın ile C'deki angC açısından bulunur
    const A = [0, 0], C = nokta(s.AC, angA), u = Math.atan2(A[1] - C[1], A[0] - C[0]) + angC, d = nokta(1, u);
    const t = -C[1] / d[1], B = [C[0] + t * d[0], 0];
    return yuv(uz(B, nokta(s.b * s.k, -Math.PI / 3)));
  }
  if (k === 3) {
    const B = [0, 0], A = [s.a * s.k, 0], C = nokta(s.b * s.k, Math.PI / 3), AC = uz(A, C), e = s.e * s.k, g = s.g * s.k;
    const x = (AC * AC + e * e - g * g) / (2 * AC), h = Math.sqrt(e * e - x * x), u = [(C[0] - A[0]) / AC, (C[1] - A[1]) / AC];
    const D = [A[0] + x * u[0] + h * u[1], A[1] + x * u[1] - h * u[0]];
    return ((A[0] - D[0]) * (C[0] - D[0]) + (A[1] - D[1]) * (C[1] - D[1])) / (uz(A, D) * uz(C, D));
  }
  if (k === 4) {
    const al = Math.asin(s.pa / s.ha), be = Math.asin(s.pb / 13), c = s.c * s.k;
    // A'dan al, B'den be açılı ışınların kesişimi
    const t = c / (1 / Math.tan(al) + 1 / Math.tan(be));
    return yuv(t);
  }
  const m = s.m * s.k, A = [0, 0], B = [0, m], uc = (b) => [b * s.k * Math.cos(Math.PI / 6), m + b * s.k * Math.sin(Math.PI / 6)];
  return yuv(uz(A, uc(s.b2)) - uz(A, uc(s.b1)));
};

const korel = (x, y) => { const o = (v) => v.reduce((t, a) => t + a, 0) / v.length, mx = o(x), my = o(y); const top = (f) => x.reduce((t, _, i) => t + f(i), 0); return top((i) => (x[i] - mx) * (y[i] - my)) / Math.sqrt(top((i) => (x[i] - mx) ** 2) * top((i) => (y[i] - my) ** 2)); };
S["mat-10-veri-yargi-iki"] = { statements: (s) => {
  const k = s.kurgu || 1, y = dizi(8).map((i) => s["y" + (i + 1)]), x = dizi(8), r = korel(x, y);
  // yargıdaki oran: ilgili dört noktadan sınırı sağlayanlar
  const oran = (idx, sinir) => { const n = idx.filter((i) => y[i] >= sinir).length; return n === 4 ? [n, n - 1] : [n, n + 1]; };
  const dogru2 = (idx, sinir) => { const [n, yanlis] = oran(idx, sinir); return n === (s.s2 ? n : yanlis); };
  const son = [4, 5, 6, 7], ilk = [0, 1, 2, 3];
  if (k === 1) return [s.s1 ? r > 0.8 : r < -0.8, dogru2(son, 60), !!s.s3];
  if (k === 2) {
    const r7 = korel(x.slice(0, 7), y.slice(0, 7));
    // uç değer: çıkarılınca ilişkiyi en çok güçlendiren nokta
    const etki = x.map((i) => Math.abs(korel(x.filter((j) => j !== i), y.filter((_, j) => j !== i)))), uc = etki.indexOf(Math.max(...etki));
    return [s.s1 ? r7 < -0.8 : r7 > 0.8, dogru2(ilk, 40), uc === (s.s3 ? 7 : 0)];
  }
  if (k === 3) return [s.s1 ? r > 0.8 : r < -0.8, dogru2(son, 15), !!s.s3];
  if (k === 4) {
    const ort = (idx) => idx.reduce((t, i) => t + y[i], 0) / 4, fark = ort(ilk) - ort(son);
    return [s.s1 ? r < -0.8 : r > 0.8, dogru2(ilk, 18), Math.abs(fark - (s.s3 ? fark : fark + 3)) < 1e-9];
  }
  const aci = Math.max(...y) - Math.min(...y);
  return [s.s1 ? Math.abs(r) < 0.4 : Math.abs(r) > 0.8, dogru2(son, 35), aci === (s.s3 ? aci : aci + 4)];
} };
module.exports = S;
