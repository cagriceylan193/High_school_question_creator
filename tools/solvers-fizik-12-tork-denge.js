// Bağımsız çözümler: questions/fizik-12-tork-denge.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;
// Bir noktaya göre toplam tork; kuvvetler [x, y, Fx, Fy] (SI), saat yönünün tersi artı
const tork = (P, ks) => ks.reduce((t, [x, y, Fx, Fy]) => t + (x - P[0]) * Fy - (y - P[1]) * Fx, 0);
// Duvara asılı cisim: üst bağlantı (0, h), alt dayanak (0, 0). Alt dayanağın itme kuvveti üst noktaya göre tork dengesinden bulunur;
// yatay denge gereği üst bağlantının çekme kuvveti ona eşittir. yuk: [[m, a], …]
const cift = (h, yuk) => kok((N) => tork([0, h], [[0, 0, N, 0], ...yuk.map(([m, a]) => [a, 0, 0, -m * g])]), 0, 1e7);
const CM = (x) => x / 100;
S["fiz12-tork-duvar-cifti-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: case 3: return cift(CM(s.h), [[s.m, CM(s.a)]]);
    case 2: return cift(s.h, [[s.m, s.a]]);
    case 4: return cift(CM(s.h), [[s.m, CM(s.a)]]) / 2;
    default: return cift(CM(s.h), [[s.m / 2, CM(s.D) / 4], [s.m / 2, 3 * CM(s.D) / 4]]); // iki eşit yarım dolap
  }
};
S["fiz12-tork-duvar-cifti-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((a) => cift(CM(s.h), [[s.m, CM(a)]]) - s.F, 0, 1000);
    case 2: return kok((m) => cift(s.h, [[m, s.a]]) - s.F, 0, 1e5);
    case 3: return kok((h) => cift(CM(h), [[s.m, CM(s.a)]]) - s.F, 1, 1e4);
    case 4: return kok((m) => cift(CM(s.h), [[m, CM(s.a)]]) / 2 - s.F, 0, 1e4);
    default: return kok((D) => cift(CM(s.h), [[s.m, CM(D) / 2]]) - s.F, 0, 1000);
  }
};
const kolYuk = (M, L, n = 20) => Array.from({ length: n }, (_, i) => [M / n, L * (i + 0.5) / n]); // türdeş kol: n eşit parça
S["fiz12-tork-duvar-cifti-bileske-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return Math.hypot(cift(CM(s.h), [[s.m, CM(s.a)]]), s.m * g / 2);
    case 2: return cift(s.h, [...kolYuk(s.M, s.L), [s.m, s.a]]);
    case 3: { const N = cift(CM(s.h), [[s.m, CM(s.a)]]); return Math.hypot(N, s.m * g - s.mu * N); }
    case 4: return kok((V) => cift(CM(s.h), [[s.m + V, CM(s.a)]]) / 2 - s.F, 0, 1000);
    default: return cift(CM(s.h), [...kolYuk(s.M, CM(s.D)), [s.m, CM(s.x)]]);
  }
};
S["fiz12-tork-duvar-cifti-acik"] = { parts: {
  0: (s) => [0, () => -tork([0, 0], [[CM(s.a), 0.3, 0, -s.m * g]]), () => cift(s.h, [[s.m, s.a]]), () => cift(CM(s.h), [[s.m, CM(s.a)]]), () => -tork([0, 0], [[CM(s.a), 0.1, 0, -s.m * g]]), () => cift(CM(s.h), kolYuk(s.M, CM(s.D)))][s.kurgu](),
  1: (s) => [0, () => cift(CM(s.h), [[s.m, CM(s.a)]]), () => cift(s.h, [[s.m, s.a - s.d]]), () => s.mu * cift(CM(s.h), [[s.m, CM(s.a)]]), () => cift(CM(s.h), [[s.m, CM(s.a)]]) / 2, () => cift(CM(s.h), [...kolYuk(s.M, CM(s.D)), [s.m, CM(s.x)]])][s.kurgu](),
  2: (s) => [0, () => 100 * (1 - cift(CM(s.h), [[s.m, CM(s.a2)]]) / cift(CM(s.h), [[s.m, CM(s.a)]])), () => kok((m) => cift(s.h, [[m, s.a]]) - s.Fm, 0, 1e5), () => cift(CM(s.h), [[s.m, CM(s.a2)]]) - cift(CM(s.h), [[s.m, CM(s.a)]]), () => (cift(CM(s.h), [[s.m, CM(s.a)]]) - cift(CM(s.h), [[s.m - s.u, CM(s.a)]])) / 2, () => kok((m) => cift(CM(s.h), [...kolYuk(s.M, CM(s.D)), [m, CM(s.x)]]) - s.Fm, 0, 1000)][s.kurgu](),
} };
const RAD = Math.PI / 180;
// Eğik platformda alttaki kenara göre ağırlığın torku (artı: geri getiren); kenar eğik tabanın alt ucunda, kütle merkezi tabandan yari uzakta ve H yüksekte
const geriTork = (yari, H, tanA) => { const A = Math.atan(tanA), x = yari * Math.cos(A) - H * Math.sin(A); return x; };
const blokKM = (n, s) => { let t = 0; for (let i = 0; i < n; i++) t += i * s; return t / n; }; // en alttaki bloğun merkezine göre
S["fiz12-tork-devrilme-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((H) => geriTork(s.b / 2, H, s.t), 0.1, 20);
    case 2: return 100 * kok((t) => geriTork(s.w / 2, s.h / 2, t), 0, 50);
    case 3: return blokKM(s.n, s.s);
    case 4: return s.D / 2 - kolYuk(1, s.x, 400).reduce((t, [m, a]) => t + m * a, 0); // dilim dilim ortalama kayma
    default: return kok((F) => tork([s.b / 200, 0], [[0, s.c / 100, F, 0], [0, 0.4, 0, -s.m * g]]), 0, 1e5);
  }
};
S["fiz12-tork-devrilme-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((b) => geriTork(b / 2, s.H, s.t), 0, 100);
    case 2: return kok((h) => geriTork(s.w / 2, h / 2, s.mu), 1, 1e4); // kayma başlarken (tan θ = μ) devrilme sınırında
    case 3: return kok((k) => { let t = 0; for (let i = 1; i < s.n; i++) t += i * k; return t / (s.n - 1) - s.L / 2; }, 0, 100);
    case 4: return kok((T) => (s.x + T * s.r / 1000) / 2 - s.D / 2, 0, 1e6);
    default: return kok((M) => tork([s.b / 200, 0], [[0, s.c / 100, s.F, 0], [0, 0.4, 0, -(s.m + M) * g]]), 0, 1e5);
  }
};
const kmY = (ps) => ps.reduce((t, [m, y]) => t + m * y, 0) / ps.reduce((t, [m]) => t + m, 0); // parçaların ortak kütle merkezi
const enCok = (ok, bas = 1) => { let n = bas; while (ok(n + 1)) n++; return n; }; // koşulu sağlayan en büyük tam sayı
const dik = (L, s, n) => { for (let j = 0; j < n - 1; j++) { const c = blokKM(n - 1 - j, s) + s; if (c > L / 2 + 1e-12) return false; } return true; }; // her ara yüzeyin üstündeki grup dengede mi
S["fiz12-tork-devrilme-bilesik-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return enCok((n) => geriTork(s.b / 2, kmY([[s.M, s.H1], [70 * n, s.H2]]), s.t) >= 0, 0);
    case 2: { const H = kmY([...kolYuk(s.M, s.h, 50), ...kolYuk(s.m, s.c, 50)]); return 100 * kok((t) => geriTork(s.w / 2, H, t), 0, 50); }
    case 3: return enCok((n) => dik(s.L, s.s, n));
    case 4: return s.D / 2 - kmY([...kolYuk(s.M, s.x, 200), [s.m, s.x]]);
    default: { const n = 400, dF = s.p * s.W * s.hp / 100 / n, ks = Array.from({ length: n }, (_, i) => [0, (s.e + s.hp * (i + 0.5) / n) / 100, dF, 0]); return kok((M) => tork([s.b / 200, 0], [...ks, [0, 0.4, 0, -(s.m + M) * g]]), 0, 1e5); }
  }
};
S["fiz12-tork-devrilme-acik"] = { parts: {
  0: (s) => [0, () => kok((t) => geriTork(s.b / 2, s.H1, t), 0, 50), () => 100 * kok((t) => geriTork(s.w / 2, s.h / 2, t), 0, 50), () => blokKM(s.n - 1, s.s) + s.s, () => kmY(kolYuk(1, s.x, 400)), () => tork([s.b / 200, 0], [[0, 0.4, 0, -s.m * g]])][s.kurgu](),
  1: (s) => [0, () => kmY([[s.M, s.H1], [70 * s.n, s.H2]]), () => kok((t) => geriTork(s.w / 2, s.h / 2, t), 0, 50), () => s.L / 2 - (blokKM(s.n - 1, s.s) + s.s), () => tork([s.D / 2, 0], kolYuk(s.M * 1000, s.x, 100).map(([m, a]) => [a, 1, 0, -m * g])) / 1e6, () => kok((F) => tork([s.b / 200, 0], [[0, s.c / 100, F, 0], [0, 0.4, 0, -s.m * g]]), 0, 1e5)][s.kurgu](),
  2: (s) => [0, () => { const H = kmY([[s.M, s.H1], [70 * s.n, s.H2]]); return kok((b) => geriTork(b / 2, H, s.b / 2 / s.H1), 0, 50); }, () => 100 * kok((t) => geriTork(s.w / 2, s.h, t), 0, 50), () => enCok((n) => dik(s.L, s.s, n), s.n) - s.n, () => kok((T) => (s.x + T * s.r / 1000) / 2 - s.D / 2, 0, 1e6), () => { let n = 0; while (tork([s.b / 200, 0], [[0, s.c / 100, s.F, 0], [0, 0.4, 0, -(s.m + 10 * n) * g]]) < 0) n++; return n; }][s.kurgu](),
} };
// Türdeş parçaları küçük dilimlere bölerek kütle merkezi: çubuk(m, a, b) → [kütle, konum] listesi
const cubuk = (m, a, b, n = 60) => Array.from({ length: n }, (_, i) => [m / n, a + (b - a) * (i + 0.5) / n]);
S["fiz12-tork-birlesik-km-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((x) => -tork([x, 0], [...cubuk(s.m1, 0, s.L), [s.m2, s.L]].map(([m, a]) => [a, 0, 0, -m])), 0, s.L); // K'ye göre tork sıfır
    case 2: return kmY([...cubuk(s.b * s.t, 0, s.b), ...cubuk(s.a * s.t, s.b, s.b + s.t)]);
    case 3: return kmY([...cubuk(s.a, 0, s.a), [s.b, 0]]);
    case 4: return kmY([...cubuk(s.M, 0, s.H), ...cubuk(s.m, 0, s.h)]);
    default: return kmY([[s.m1, 0], ...cubuk(s.m2, 0, s.L), [s.m3, s.L]]);
  }
};
const Tlev = (a, t, b, ra = 1, rb = 1) => [...cubuk(rb * b * t, 0, b), ...cubuk(ra * a * t, b, b + t)]; // T levha dilimleri, alt uçtan
const asili = (ps) => kok((T) => { const A = Math.atan(T); return tork([0, 0], ps.map(([m, x, d]) => [x * Math.cos(A) - d * Math.sin(A), 0, 0, -m])); }, 0, 60); // asılma noktasına göre (yan, derinlik) parçaları: denge açısının tanjantı
S["fiz12-tork-birlesik-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((m) => tork([s.xk, 0], [...cubuk(s.m1, 0, s.L), [m, s.L]].map(([q, a]) => [a, 0, 0, -q])), 0, 1e5);
    case 2: return kok((b) => kmY(Tlev(s.a, s.t, b)) - b, 1e-3, 1e3);
    case 3: return kok((b) => kmY([...cubuk(s.a, 0, s.a), [b, 0]]) - s.xm, 0, 1e4);
    case 4: return kok((m) => kmY([...cubuk(s.M, 0, s.H), ...cubuk(m, 0, s.h)]) - s.h, 0, 1e5);
    default: return kok((m) => kmY([[s.m1 + m, 0], ...cubuk(s.m2, 0, s.L), [s.m3, s.L]]) - s.yh, 0, 1e3);
  }
};
S["fiz12-tork-birlesik-denge-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const M = kok((q) => tork([s.x2, 0], [[s.xk, 0, 0, -q], [s.L, 0, 0, -s.m]]), 1e-3, 1e5); return kok((b) => kmY([...cubuk(M - b, 0, s.L), [b, s.L]]) - s.xk, 0, M); }
    case 2: return kok((x) => tork([x, 0], Tlev(s.a, s.t, s.b, 7.8, 2.7).map(([m, a]) => [a, 0, 0, -m])), 0, s.b + s.t); // masa kenarına göre tork sıfır
    case 3: return asili([...cubuk(s.b, 0, s.b).map(([m, d]) => [m, 0, d]), ...cubuk(s.a, 0, s.a).map(([m, x]) => [m, x, s.b])]);
    case 4: { const q = s.m / s.h, y = (h) => kmY([...cubuk(s.M, 0, s.H), ...cubuk(q * h, 0, h)]); return y(s.h) - y(s.h2); }
    default: { const H = kmY([[s.m1, 0], ...cubuk(s.m2, 0, s.L), [s.m3, s.L]]); return 100 * kok((t) => geriTork(s.r, H, t), 0, 50); }
  }
};
S["fiz12-tork-birlesik-acik"] = { parts: {
  0: (s) => [0, () => kok((x) => tork([x, 0], [...cubuk(s.m1, 0, s.L), [s.m2, s.L]].map(([m, a]) => [a, 0, 0, -m])), 0, s.L), () => Tlev(s.a, s.t, s.b).reduce((t, [m]) => t + m, 0) * s.q, () => kmY([...cubuk(s.a, 0, s.a), [s.b, 0]]), () => s.S * s.h, () => kmY([[s.m1, 0], ...cubuk(s.m2, 0, s.L), [s.m3, s.L]])][s.kurgu](),
  1: (s) => [0, () => (s.m1 + s.m2) / 1000 * g, () => kmY(Tlev(s.a, s.t, s.b)), () => kmY([...cubuk(s.b, 0, s.b), [s.a, 0]]), () => kmY([...cubuk(s.M, 0, s.H), ...cubuk(s.S * s.h, 0, s.h)]), () => 100 * kok((t) => geriTork(s.r, kmY([[s.m1, 0], ...cubuk(s.m2, 0, s.L), [s.m3, s.L]]), t), 0, 50)][s.kurgu](),
  2: (s) => [0, () => -tork([0, 0], [...cubuk(s.m1, 0, s.L), [s.m2, s.L]].map(([m, a]) => [a / 100, 0, 0, -m / 1000 * g])), () => { const p = Tlev(s.a, s.t, s.b); return kmY(p) - kmY(p.map(([m, y]) => [m, s.b + s.t - y])); }, () => asili([...cubuk(s.b, 0, s.b).map(([m, d]) => [m, 0, d]), ...cubuk(s.a, 0, s.a).map(([m, x]) => [m, x, 0])]), () => kmY([...cubuk(s.M, 0, s.H), ...cubuk(s.S * s.h2, 0, s.h2)]), () => kok((m) => geriTork(s.r, kmY([[s.m1 + m, 0], ...cubuk(s.m2, 0, s.L), [s.m3, s.L]]), s.e / 100), 0, 1e3)][s.kurgu](),
} };

module.exports = S;
