// Bağımsız çözücüler: questions/matematik-9-kumeler-model.js. Kümeler gerçek elemanlarla kurulur,
// alt kümeler bit maskesiyle tek tek sayılır; kalıptaki formüller kullanılmaz.
const S = {};
const P = (i, ...l) => l[i - 1];
// iki kümeyi bölge sayılarından elemanlarla kur
const kur2 = (a, b, c, d = 0) => { const A = new Set(), B = new Set(), E = new Set(); let k = 0; for (let i = 0; i < a; i++) { A.add(k); E.add(k++); } for (let i = 0; i < b; i++) { A.add(k); B.add(k); E.add(k++); } for (let i = 0; i < c; i++) { B.add(k); E.add(k++); } for (let i = 0; i < d; i++) E.add(k++); return { A, B, E }; };
const bir = (X, Y) => new Set([...X, ...Y]), kes = (X, Y) => [...X].filter((x) => Y.has(x)), fark = (X, Y) => [...X].filter((x) => !Y.has(x));
const altlar = (n, p) => { let c = 0; for (let m = 0; m < 1 << n; m++) if (p((i) => (m >> i) & 1, m)) c++; return c; };
// kesişim bilinmiyorsa: uygun kesişimi arayarak bul
const ara = (kosul) => { for (let r = 0; r <= 200; r++) if (kosul(r)) return r; return NaN; };
S["mat-9-kume-venn-oku-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = new Set([s.a1, s.a2, s.m1, s.m2]), B = new Set([s.m1, s.m2, s.b1, s.b2]); return kes(A, B).reduce((t, x) => t + x, 0); }
  if (s.kurgu === 2) { const { A, B } = kur2(s.p - s.b, s.b, s.c); return fark(A, B).length; }
  if (s.kurgu === 3) { const { A, B, E } = kur2(s.a, s.b, s.c, s.d); const K = new Set(kes(A, B)); return fark(E, K).length; }
  if (s.kurgu === 4) { const U = s.p + s.q - s.r; return ara((r) => { const { A, B } = kur2(s.p - r, r, s.q - r); return A.size === s.p && B.size === s.q && bir(A, B).size === U; }); }
  const N = s.p + s.q - s.r + s.d, { A, B } = kur2(s.p - s.r, s.r, s.q - s.r); return N - bir(A, B).size;
};
S["mat-9-alt-kume-kolay"] = (s) => {
  if (s.kurgu === 1) return altlar(s.n, () => true);
  if (s.kurgu === 2) return altlar(s.n, (h, m) => m !== (1 << s.n) - 1);
  if (s.kurgu === 3) return altlar(s.n, (h) => h(0));
  if (s.kurgu === 4) return altlar(s.n, (h, m) => m.toString(2).split("").filter((x) => x === "1").length === 2);
  return altlar(s.n, (h) => !h(0) && !h(1));
};
S["mat-9-kume-gosterim-kolay"] = (s) => {
  if (s.kurgu === 1) { let c = 0; for (let x = s.a; x <= s.a + 2 * s.k; x++) if (x % 2 === 0) c++; return c; }
  if (s.kurgu === 2) { let m = -Infinity; for (let k = 0; k <= s.n; k++) m = Math.max(m, s.c * k + s.d); return m; }
  if (s.kurgu === 3) { const N = P(s.i, 12, 18, 20, 24, 28, 30, 36); let c = 0; for (let x = 1; x <= N; x++) if (N % x === 0) c++; return c; }
  if (s.kurgu === 4) { let c = 0; for (let x = -100; x <= 100; x++) if (s.a < x && x <= s.a + s.k) c++; return c; }
  let c = 0; for (let x = -100; x <= 100; x++) if (x * x < s.m) c++; return c;
};
const E1 = (N) => Array.from({ length: N }, (_, i) => i + 1);
const asal = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
S["mat-9-kume-tumleme-kolay"] = (s) => {
  if (s.kurgu === 1) { const E = E1(s.N), A = new Set(E.slice(0, s.p)); return E.filter((x) => !A.has(x)).length; }
  if (s.kurgu === 2) { const { A, B } = kur2(s.a, s.b, s.c, s.d); return fark(B, A).length; }
  if (s.kurgu === 3) { const N = s.N, { A, B, E } = kur2(0, s.r, 0, N - s.r); const Ad = new Set(fark(E, A)), Bd = new Set(fark(E, B)); return bir(Ad, Bd).size; }
  if (s.kurgu === 4) { const E = E1(s.N); return E.filter((x) => asal(x) && !(x > s.k)).length; }
  const A = [[1, 1, 0, 1, 0, 0, 0], [1, 0, 1, 1, 1, 0, 0], [0, 1, 1, 0, 1, 0, 0], [1, 0, 0, 1, 0, 0, 0], [1, 1, 1, 0, 1, 0, 0]][s.i - 1], B = [[0, 1, 0, 0, 1, 0, 0], [0, 1, 0, 0, 0, 1, 0], [1, 0, 0, 0, 0, 1, 0], [0, 0, 1, 0, 0, 0, 0], [0, 0, 0, 1, 0, 1, 0]][s.i - 1];
  return A.filter((v, j) => !v && !B[j]).length;
};
S["mat-9-kume-problem-model-zor"] = (s) => {
  if (s.kurgu === 1) { const N = s.F + s.V - s.r + s.h; return ara((r) => { const { A, B, E } = kur2(s.F - r, r, s.V - r, s.h); return E.size === N; }); }
  if (s.kurgu === 2) { let m = Infinity; for (let r = 0; r <= Math.min(s.a, s.b); r++) if (s.a + s.b - r <= s.N) m = Math.min(m, r); return m; }
  if (s.kurgu === 3) { const { A, B } = kur2(s.p - s.r, s.r, s.q - s.r); return fark(A, B).length + fark(B, A).length; }
  if (s.kurgu === 4) { for (let x = 1; x <= 200; x++) { if (x - s.r < 0) continue; const { A, B } = kur2(2 * x - s.r, s.r, x - s.r); if (bir(A, B).size === 3 * s.b - s.r) return A.size; } return NaN; }
  // üç küme: A'nın bölgeleri yalnız-A, AB, AC, ABC
  return s.p - (s.d + s.e + s.t);
};
S["mat-9-alt-kume-kosul-zor"] = (s) => {
  if (s.kurgu === 1) return altlar(s.n, (h) => h(0) && !h(1));
  if (s.kurgu === 2) return altlar(s.n, (h) => h(0) || h(1));
  if (s.kurgu === 3) { let n = 0; while (Math.pow(2, n) - 1 !== Math.pow(2, s.n) - 1) n++; return altlar(n, (h, m) => m.toString(2).split("").filter((x) => x === "1").length === 2); }
  if (s.kurgu === 4) { const n = s.a + s.m; return altlar(n, (h) => { for (let i = 0; i < s.a; i++) if (!h(i)) return false; return true; }); }
  return altlar(s.n, (h) => { for (let i = 0; i < s.n; i++) if (h(i) && (i + 1) % 2 === 0) return true; return false; });
};
S["mat-9-kume-fark-model-zor"] = (s) => {
  if (s.kurgu === 1) return ara((r) => bir(...Object.values(kur2(s.p, r, s.q)).slice(0, 2)).size === s.p + s.q + s.r) + s.p;
  if (s.kurgu === 2) return ara((r) => { const { A, B, E } = kur2(s.a - r, r, s.b - r, s.N - s.a - s.b + r); return E.size === s.N && fark(E, bir(A, B)).length === s.N - s.a - s.b + s.r; });
  if (s.kurgu === 3) { let nb = 0; while (Math.pow(2, s.n) !== Math.pow(2, s.k) * Math.pow(2, nb)) nb++; const { A, B } = kur2(s.n - s.r, s.r, nb - s.r); return bir(A, B).size; }
  if (s.kurgu === 4) { for (let x = 1; x <= 100; x++) { if (x - s.b < 0) continue; const { A, B } = kur2(x + s.a - (x - s.b), x - s.b, 2 * x - (x - s.b)); if (bir(A, B).size === 2 * s.x + s.a + s.b) return kes(A, B).length; } return NaN; }
  const v = new Set(); for (let r = 0; r <= Math.min(s.p, s.q); r++) if (s.p + s.q - r <= s.N) v.add(s.p + s.q - r); return v.size;
};
module.exports = S;
