// Matematik · questions/matematik-11-cokgen-parca.js için bağımsız çözümler: parçalar koordinatla kurulur, alan ve çevre ölçülür;
// kenarlar, üçgenler ve köşegenler tek tek sayılır.
"use strict";
const S = {};
const dizi = (n, a = 0) => Array.from({ length: n }, (_, i) => a + i);
const R = Math.PI / 180;
const uzun = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const cevre = (V) => V.reduce((t, p, i) => t + uzun(p, V[(i + 1) % V.length]), 0);
const alan = (V) => Math.abs(V.reduce((t, p, i) => { const q = V[(i + 1) % V.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const duz = (n, r = 1, bas = 0) => dizi(n).map((i) => [r * Math.cos((bas + (360 * i) / n) * R), r * Math.sin((bas + (360 * i) / n) * R)]);
const kenarli = (n, a) => duz(n, a / (2 * Math.sin((180 / n) * R)), 180);
const aciTop = (n) => { let t = 0; for (let i = 2; i < n; i++) t += 180; return t; };
const kosegen = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) c++; return c; };
// dik köşeli çokgenin birim karelerle alanı ve kenar uzunlukları için ızgara
const izgara = (dolu, W, H) => { let A = 0, P = 0; for (let x = -1; x <= W; x++) for (let y = -1; y <= H; y++) { if (!dolu(x, y)) continue; A++; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!dolu(x + dx, y + dy)) P++; } return { A, P }; };

S["mat-11-cokgen-parca-kolay"] = (s) => {
  // kenar üstündeki P, komşu olmayan köşelere birleşince çıkan üçgenler (P, Vi, Vi+1) sayılır
  if (s.kurgu === 1) { const say = (m) => { let c = 0; for (let i = 1; i < m; i++) c++; return c; }; const n = dizi(60, 3).find((m) => say(m) === s.T); return aciTop(n); }
  if (s.kurgu === 2) { const ev = (a) => [[0, 0], [a, 0], [a, a], [a / 2, a + (a * Math.sqrt(3)) / 2], [0, a]]; const a = dizi(50, 1).find((x) => Math.abs(cevre(ev(x)) - 5 * s.a) < 1e-6); return alan(ev(a).filter((_, i) => i !== 3)); }
  if (s.kurgu === 3) { const a = dizi(50, 1).find((x) => { const V = kenarli(6, x); return Math.abs(cevre(V.slice(0, 4)) - 5 * s.a) < 1e-6; }); return cevre(kenarli(6, a)); }
  if (s.kurgu === 4) { let n = 4; for (let i = 0; i < s.k; i++) n += 3; for (let i = 0; i < s.t; i++) n += 1; return aciTop(n); }
  const L = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0]].slice(0, s.s + 2), komsu = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]];
  let dis = 0; for (const [q, r] of L) for (const [dq, dr] of komsu) if (!L.some(([x, y]) => x === q + dq && y === r + dr)) dis++;
  return dis * s.a;
};
S["mat-11-cokgen-parca-orta"] = (s) => {
  if (s.kurgu === 1) {
    // n köşeyi iki kirişle kes: parçaların köşe sayıları p, q, r olacak n aranır
    const n = dizi(40, 6).find((m) => m - (s.p - 2) - (s.r - 2) === s.q); return kosegen(n);
  }
  if (s.kurgu === 2) { const V = kenarli(6, 1), U = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]].map((t) => alan(t.map((i) => V[i]))).sort((a, b) => b - a); return Math.round((alan(V) * 4 * s.s) / (U[0] + U[1])); }
  if (s.kurgu === 3) { const t = Math.sqrt(2 * s.U), V = kenarli(8, t * Math.SQRT2); return Math.round((alan(V) / (1 + Math.SQRT2)) * 1e6) / 1e6; }
  if (s.kurgu === 4) {
    const n = dizi(30, 1).find((m) => aciTop(2 * m + 2) === 360 * s.n);
    return izgara((x, y) => x >= 0 && y >= 0 && x < n * s.a && y < s.b * (Math.floor(x / s.a) + 1), n * s.a, n * s.b).A;
  }
  const D = kosegen(s.m + s.k - 2); return dizi(40, 3).find((x) => kosegen(s.m + x - 2) === D);
};
S["mat-11-cokgen-parca-zor"] = (s) => {
  if (s.kurgu === 1) {
    // üçgenleme adım adım kurulur: n-gen yelpazesi, sonra her iç nokta bir üçgeni üçe böler
    let T = s.n - 2, ic = s.n - 3; while (T < s.T) { T += 2; ic += 3; } return ic;
  }
  if (s.kurgu === 2) {
    // yıldız: sınır uçlar ve girintiler koordinatla; alan = p − q√2 biçimine ayrılır
    const dis = (s.a * Math.SQRT2) / 2, ic = s.a / 2 / Math.cos(22.5 * R), V = dizi(16).map((i) => { const r = i % 2 ? ic : dis, a = i * 22.5 * R; return [r * Math.cos(a), r * Math.sin(a)]; });
    const A = alan(V); const n = dizi(20000, 1).find((y) => Math.abs((A + y * Math.SQRT2) - Math.round(A + y * Math.SQRT2)) < 1e-7); return Math.round(A + n * Math.SQRT2) + n;
  }
  if (s.kurgu === 3) { const V = duz(s.n); let c = 0; for (let i = 1; i <= s.n - 2; i++) { const T = [V[0], V[i], V[i + 1]], L = [uzun(T[0], T[1]), uzun(T[1], T[2]), uzun(T[2], T[0])].sort((a, b) => a - b); if (L[2] ** 2 > L[0] ** 2 + L[1] ** 2 + 1e-9) c++; } return c; }
  if (s.kurgu === 4) { for (let p = 3; p <= s.N - 1; p++) { const q = s.N + 2 - p; if (aciTop(p) === s.k * aciTop(q)) return kosegen(p); } return NaN; }
  const x = dizi(20, 1).find((r) => 3 * s.n - s.p - s.q - r === s.P);
  // birim üçgenler ağırlık merkezine göre sayılır (eğik koordinat: u + v ≤ n)
  let c = 0; for (let u = 0; u < s.n; u++) for (let v = 0; v < s.n; v++) for (const d of [1 / 3, 2 / 3]) { const U = u + d, W = v + d; if (U + W >= s.n) continue; if (U + W <= s.p || U >= s.n - s.q || W >= s.n - x) continue; c++; }
  return c;
};
const yp = (s) => {
  if (s.kurgu === 1) { const n = 4 + s.m; return [n * s.a, aciTop(n), Math.round(((s.m * alan([[0, 0], [s.a, 0], [s.a / 2, (s.a * Math.sqrt(3)) / 2]])) / Math.sqrt(3)) * 1e6) / 1e6]; }
  if (s.kurgu === 2) {
    const k = s.t * Math.SQRT2, V = kenarli(8, k), [A, B, C, D] = V; const u = [B[0] - A[0], B[1] - A[1]], w = [D[0] - A[0], D[1] - A[1]];
    const aci = Math.acos((u[0] * w[0] + u[1] * w[1]) / (uzun(A, B) * uzun(A, D))) / R;
    return [Math.round(aci * 1e6) / 1e6, Math.round((uzun(A, D) - k) * 1e6) / 1e6, Math.round((alan([A, B, C, D]) / (1 + Math.SQRT2)) * 1e6) / 1e6];
  }
  if (s.kurgu === 3) {
    const W = (2 * s.T - 1) * s.w, g = izgara((x, y) => x >= 0 && x < W && y >= 0 && (y < s.b || (y < s.b + s.h && Math.floor(x / s.w) % 2 === 0)), W, s.b + s.h);
    return [aciTop(2 + 2 * s.T + 2 * (s.T - 1)), g.P, g.A];
  }
  if (s.kurgu === 4) {
    const A = [0, 0], B = [s.b, 0], C = [0, s.a];
    return [cevre([B, C, [-s.b, 0]]), cevre([C, B, [0, -s.a]]), Math.round(2 * (uzun(A, B) + uzun(A, C)))];
  }
  // bant: köşeler yarım adımlarla; dış sınır yamuk ya da paralelkenar
  const a = s.a, h = (a * Math.sqrt(3)) / 2, alt = Math.ceil(s.n / 2), ust = Math.floor(s.n / 2);
  const V = [[0, 0], [alt * a, 0], [a / 2 + ust * a, h], [a / 2, h]];
  return [Math.round(cevre(V)), Math.round(Math.max(...V.map((p, i) => uzun(p, V[(i + 1) % 4])))), Math.round((alan(V) / Math.sqrt(3)) * 1e6) / 1e6];
};
S["yazili-mat-11-cokgen-parca"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
