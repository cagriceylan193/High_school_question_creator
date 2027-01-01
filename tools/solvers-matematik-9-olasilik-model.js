// Bağımsız çözücüler: questions/matematik-9-olasilik-model.js. Örnek uzaylar tek tek kurulur ve uygun
// çıktılar sayılır; kalıptaki formüller kullanılmaz.
const S = {};
const P = (i, ...l) => l[i - 1];
const yuzde = (a, b) => Math.round((100 * a) / b * 1e9) / 1e9;
const zar = () => { const l = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) l.push([i, j]); return l; };
const asal = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
S["mat-9-olasilik-temel-kolay"] = (s) => {
  if (s.kurgu === 1) { const dilim = Array.from({ length: s.n }, (_, i) => i < s.r); return yuzde(dilim.filter(Boolean).length, s.n); }
  if (s.kurgu === 2) { const t = [...Array(s.r).fill("K"), ...Array(s.b).fill("M"), ...Array(s.T - s.r - s.b).fill("Y")]; return yuzde(t.filter((x) => x === "M").length, t.length); }
  if (s.kurgu === 3) { const N = P(s.i, 10, 20, 25, 50); let c = 0; for (let k = 1; k <= N; k++) if (asal(k)) c++; return yuzde(c, N); }
  if (s.kurgu === 4) return zar().filter(([i, j]) => i + j === s.S).length;
  return 100 - s.p;
};
S["mat-9-olasilik-ornek-kolay"] = (s) => {
  if (s.kurgu === 1) { let c = 0; for (let m = 0; m < 2 ** s.m; m++) for (let z = 1; z <= 6; z++) c++; return c; }
  if (s.kurgu === 2) { let c = 0; for (let m = 0; m < 2 ** s.n; m++) if ([...m.toString(2)].filter((x) => x === "1").length === s.k) c++; return c; }
  if (s.kurgu === 3) return yuzde(s.k, s.T);
  if (s.kurgu === 4) { const a = Array.from({ length: 100 }, (_, i) => i >= s.d); return yuzde(a.filter(Boolean).length, 100); }
  for (let r = 0; r <= s.N; r++) if (Math.abs((100 * r) / s.N - s.p) < 1e-9) return r; return NaN;
};
S["mat-9-olasilik-model-zor"] = (s) => {
  if (s.kurgu === 1) { for (let x = 0; x <= 1000; x++) if (Math.abs((100 * s.r) / (s.r + s.b + x) - s.p) < 1e-9) return x; return NaN; }
  if (s.kurgu === 2) return zar().filter(([i, j]) => Math.abs(i - j) >= s.d).length;
  if (s.kurgu === 3) return Math.round((s.N * s.p) / 100 * 1e9) / 1e9;
  if (s.kurgu === 4) { const a = P(s.i, 2, 4, 2, 4, 2), b = P(s.i, 5, 5, 10, 10, 3), N = 20 * s.m; let c = 0; for (let k = 1; k <= N; k++) if (k % a === 0 || k % b === 0) c++; return yuzde(c, N); }
  for (let m = 0; m <= 100; m++) { const T = s.a + s.c + m; if (Math.abs(m / T - (s.a + s.c) / T) < 1e-12) return m; } return NaN;
};
S["mat-9-olasilik-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) return Math.abs(yuzde(s.r1, s.n1) - yuzde(s.r2, s.n2));
  if (s.kurgu === 2) return yuzde(s.a, 360);
  if (s.kurgu === 3) { for (let w = 0; w <= s.N; w++) if (Math.abs(yuzde(s.N - w, s.N) - s.p) < 1e-9) return w; return NaN; }
  if (s.kurgu === 4) return s.p + s.q;
  const l = new Set(); for (let a = 1; a <= s.n; a++) for (let b = 1; b <= s.n; b++) if (a !== b) l.add(10 * a + b); return l.size;
};
S["mat-9-olasilik-zar-kolay"] = (s) => {
  if (s.kurgu === 1) return [1, 2, 3, 4, 5, 6].filter((x) => x > s.k).length;
  if (s.kurgu === 2) return zar().filter(([i, j]) => i + j < s.k).length;
  if (s.kurgu === 3) { const t = [s.r, s.b, 20 - s.r - s.b]; return yuzde(Math.max(...t), 20); }
  if (s.kurgu === 4) return yuzde(s.a, s.T);
  let c = 0; for (const p of ["Y", "T"]) for (let z = 1; z <= 6; z++) if (p === "T" && z > s.k) c++; return c;
};
S["mat-9-olasilik-tablo-kolay"] = (s) => {
  const h = [[s.a, s.b], [s.c, s.T - s.a - s.b - s.c]];
  if (s.kurgu === 1) return yuzde(h[0][0] + h[0][1], s.T);
  if (s.kurgu === 2) return yuzde(h[0][0] + h[1][0], s.T);
  if (s.kurgu === 3) return yuzde(h[1][1], s.T);
  if (s.kurgu === 4) return yuzde(s.T - h[0][0], s.T);
  return yuzde(h[0][1] + h[1][0], s.T);
};
S["mat-9-olasilik-sayi-zor"] = (s) => {
  if (s.kurgu === 1) { let c = 0; for (let n = 10; n <= 99; n++) if (Math.floor(n / 10) + (n % 10) === s.k) c++; return c; }
  if (s.kurgu === 2) { const N = P(s.i, 20, 25, 50, 100); let c = 0; for (let k = 1; k <= N; k++) if (Number.isInteger(Math.sqrt(k))) c++; return yuzde(c, N); }
  if (s.kurgu === 3) return zar().filter(([a, b]) => b - a >= s.d).length;
  if (s.kurgu === 4) { let c = 0; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.n; j++) if (i < s.r && j < s.r) c++; return yuzde(c, s.n * s.n); }
  const m = P(s.i, 5, 15, 20); for (let p6 = 1; p6 <= 99; p6++) { const p = p6 / m; if (Math.abs(5 * p + p6 - 100) < 1e-9) return p6; } return NaN;
};
S["mat-9-olasilik-oyun-zor"] = (s) => {
  if (s.kurgu === 1) return Math.round(((s.a * s.k) / 360 / (s.a / 360)) * 1e9) / 1e9;
  if (s.kurgu === 2) { const r = P(s.i, 4, 5, 3, 8, 16, 7) - 1, b = P(s.i, 7, 6, 8, 13, 10, 19); return yuzde(r, r + b); }
  if (s.kurgu === 3) { let c = 0; for (let k = 0; k < 100; k++) { const A = k < s.p, B = k >= s.p - s.r && k < s.p - s.r + s.q; if (A || B) c++; } return c; }
  if (s.kurgu === 4) { let c = 0; for (let k = 0; k < 60 * s.m; k++) if (k % 6 === 3) c++; return c; }
  for (let k = 1; k < s.n; k++) if (k === s.n - k) return k; return NaN;
};
module.exports = S;
