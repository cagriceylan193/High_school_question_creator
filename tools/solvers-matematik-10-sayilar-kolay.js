// Bağımsız çözücüler: questions/matematik-10-sayilar-kolay.js. Bölenler, katlar ve durumlar tek tek taranır;
// kalıptaki formüller kullanılmaz.
const S = {};
const P = (i, ...l) => l[i - 1];
const bolenler = (n) => { const l = []; for (let d = 1; d <= n; d++) if (n % d === 0) l.push(d); return l; };
const asal = (n) => n > 1 && bolenler(n).length === 2;
const asallar = (n) => bolenler(n).filter(asal);
const ebob = (a, b) => { let g = 1; for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) g = d; return g; };
const ekok = (...l) => { for (let m = 1; ; m++) if (l.every((x) => m % x === 0)) return m; };
const kare = (n) => Number.isInteger(Math.sqrt(n));
const C = (n, k) => { let s = 0; const r = (i, c) => { if (c === k) { s++; return; } for (let j = i; j < n; j++) r(j + 1, c + 1); }; r(0, 0); return s; };
const ikili = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7]];
S["mat-10-asal-carpan-kolay"] = (s) => {
  if (s.kurgu === 1) return Math.max(...asallar(2 ** s.a * 3 ** s.b * P(s.i, 5, 7, 11, 13)));
  if (s.kurgu === 2) return asallar(P(s.i, 2, 2, 3, 2, 3, 5) ** s.a * P(s.i, 3, 5, 5, 7, 7, 7) ** s.b).reduce((t, x) => t + x, 0);
  if (s.kurgu === 3) { let n = 2 ** s.a * 3 ** s.b * 5 ** s.c, t = 0; for (const p of [2, 3, 5]) while (n % p === 0) { n /= p; t++; } return t; }
  if (s.kurgu === 4) return asallar(P(s.i, 60, 84, 90, 210, 330, 126, 150, 462)).length;
  const n = 2 ** s.a * 3 ** s.b * 5 ** s.c; for (let k = 1; ; k++) if (kare(n * k)) return k;
};
S["mat-10-bolen-kolay"] = (s) => {
  const n = 2 ** s.a * 3 ** s.b, D = bolenler(n);
  if (s.kurgu === 1) return D.length;
  if (s.kurgu === 2) return D.reduce((t, x) => t + x, 0);
  if (s.kurgu === 3) return D.filter((d) => d * d <= n).length;
  if (s.kurgu === 4) return D.filter((d) => d % 2 === 0).length;
  return D.filter((d) => !asal(d)).length;
};
S["mat-10-bolunebilme-kolay"] = (s) => {
  const say = (dz) => Number(dz.join(""));
  if (s.kurgu === 1) { let c = 0; for (let a = 0; a <= 9; a++) if (say([s.x, a, s.w]) % 3 === 0) c++; return c; }
  if (s.kurgu === 2) { for (let a = 0; a <= 9; a++) if (say([s.x, s.w, a, s.z]) % 9 === 0) return a; return NaN; }
  if (s.kurgu === 3) { let t = 0; for (let a = 0; a <= 9; a++) if (say([s.x, a, s.w]) % 6 === 0) t += a; return t; }
  if (s.kurgu === 4) { let en = -1; for (let a = 0; a <= 9; a++) if (say([s.x, a, s.w]) % 4 === 0) en = a; return en; }
  let c = 0; for (let k = 1; k <= s.n; k++) if (k % 4 === 0 || k % 6 === 0) c++; return c;
};
S["mat-10-ebob-ekok-kolay"] = (s) => {
  const [p, q] = ikili[s.i - 1], a = s.g * p, b = s.g * q, g = ebob(a, b);
  if (s.kurgu === 1) return g;
  if (s.kurgu === 2 || s.kurgu === 3) return ekok(a, b);
  if (s.kurgu === 4) return (a / g) * (b / g);
  return (2 * (a + b)) / g;
};
S["mat-10-sayilar-karma-zor"] = (s) => {
  if (s.kurgu === 1) { const d = [[4, 6, 9], [6, 8, 12], [4, 5, 6], [6, 10, 15], [8, 12, 18]][s.i - 1]; for (let n = s.r + 1; ; n++) if (d.every((x) => n % x === s.r)) return n; }
  if (s.kurgu === 2) { const T = (s.a + 1) * (s.b + 1); for (let n = 0; n <= 20; n++) if (bolenler(2 ** n * 3 ** s.b).length === T) return n; return NaN; }
  if (s.kurgu === 3) { const [p, q] = ikili[s.i - 1], g = s.g, L = g * p * q, a = g * p; for (let b = 1; b <= L; b++) if (ebob(a, b) === g && ekok(a, b) === L) return b; return NaN; }
  if (s.kurgu === 4) return bolenler(2 ** s.a * 3 ** s.b * 5 ** s.c).filter(kare).length;
  let en = -1; for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) if ((100 * s.x + 10 * a + b) % 36 === 0) en = Math.max(en, a + b); return en;
};
S["mat-10-sayilar-model-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, q] = ikili[s.i - 1], B = s.g * q, k = s.g * p; for (let t = 1; ; t++) if (t % B === 0 && t % k === 0) return t / k; }
  if (s.kurgu === 2) { const [a, b, c] = [[2, 3, 4], [2, 3, 5], [3, 4, 5], [1, 2, 3], [2, 5, 6]][s.j - 1].map((x) => x * s.g); let en = 1; for (let d = 1; d <= a; d++) if (a % d === 0 && b % d === 0 && c % d === 0) en = d; return (a * b * c) / en ** 3; }
  if (s.kurgu === 3) { const d = [[4, 6, 9], [6, 8, 12], [6, 4, 5], [10, 6, 15], [8, 12, 18]][s.i - 1], T = P(s.i, 36, 24, 60, 30, 72) * s.m + s.e; let c = 0; for (let t = 1; t <= T; t++) if (d.every((x) => t % x === 0)) c++; return c; }
  if (s.kurgu === 4) { const [p, q] = ikili[s.i - 1], a = s.g * p, b = s.g * q, g = ebob(a, b); return a / g + b / g; }
  for (let r = 0; r < 12; r++) if (r % 6 === s.n0 % 6 && r % 4 === s.n0 % 4) return r; return NaN;
};
S["mat-10-olasilik-karma-zor"] = (s) => {
  if (s.kurgu === 1) { let c = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (i < s.p || j < s.q) c++; return c; }
  if (s.kurgu === 2) { let c = 0; const n = s.n, a = Array.from({ length: n }, (_, i) => i); const per = (l, k) => { if (k === n) { const i = l.indexOf(0), j = l.indexOf(1); if (Math.abs(i - j) === 1) c++; return; } for (const x of a) if (!l.includes(x)) per([...l, x], k + 1); }; per([], 0); return c; }
  if (s.kurgu === 3) return C(s.n + s.m, 3) - C(s.n, 3);
  if (s.kurgu === 4) { const x = P(s.i, 20, 30, 40, 40, 20, 10), a = P(s.i, 8, 7, 6, 2, 9, 6), b = P(s.i, 3, 1, 4, 7, 4, 1), HA = x * a, HB = (100 - x) * b; return Math.round((100 * HA) / (HA + HB) * 1e9) / 1e9; }
  const r = P(s.i, 1, 2, 3, 4, 1, 2), b = P(s.i, 9, 8, 7, 6, 4, 3), n = r + b; let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i < r) === (j < r)) c++; return Math.round((100 * c) / (n * n) * 1e9) / 1e9;
};
const uclu3 = [[2, 3, 4], [2, 3, 5], [3, 4, 5], [1, 2, 3], [2, 5, 6]];
S["mat-10-ekok-model-kolay"] = (s) => {
  if (s.kurgu === 1) { const [p, q] = ikili[s.i - 1]; let c = 0; for (let n = 1; n < s.N; n++) if (n % p === 0 && n % q === 0) c++; return c; }
  if (s.kurgu === 2 || s.kurgu === 4) { const l = uclu3[s.j - 1].map((x) => x * s.g); let g = 1; for (let d = 1; d <= Math.min(...l); d++) if (l.every((x) => x % d === 0)) g = d; return s.kurgu === 4 ? g : l.reduce((t, x) => t + x / g, 0); }
  const [p, q] = ikili[s.i - 1], a = s.g * p, b = s.g * q;
  if (s.kurgu === 3) return ekok(a, b);
  return ebob(a, b) + ekok(a, b);
};
S["mat-10-asal-bolen-model-kolay"] = (s) => {
  if (s.kurgu === 1) return 2 ** s.a * 3 ** s.b * 5 ** s.c;
  if (s.kurgu === 2) { const a = P(s.i, 10, 20, 30, 40, 50, 60); let c = 0; for (let n = a; n <= a + 20; n++) if (asal(n)) c++; return c; }
  const n = P(s.i, 120, 144, 180, 196, 200, 240, 252, 300);
  if (s.kurgu === 3) return bolenler(n).filter((d) => d >= 10 && d <= 99).length;
  if (s.kurgu === 4) { const m = P(s.i, 77, 91, 143, 187, 221, 35, 65, 85); for (let p = 2; p < m; p++) if (asal(p) && m % p === 0 && asal(m / p)) return p + m / p; return NaN; }
  return asallar(n).reduce((t, x) => t * x, 1);
};
module.exports = S;
