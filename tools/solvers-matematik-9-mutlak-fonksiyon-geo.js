// Bağımsız çözücüler: questions/matematik-9-mutlak-fonksiyon-geo.js. Tam sayılar tek tek taranır,
// denklemler ince ızgarada aranır, üçgenler koordinatla kurulur; kalıptaki formüller kullanılmaz.
const S = {};
const say = (a, b, p) => { let c = 0; for (let x = a; x <= b; x++) if (p(x)) c++; return c; };
const kok = (g, a, b) => { const l = []; for (let i = 0; i <= 200000; i++) { const x = a + ((b - a) * i) / 200000; if (Math.abs(g(x)) < 1e-9) l.push(x); } return l.filter((x, i) => i === 0 || x - l[i - 1] > 1e-3); };
const yak = (x) => Math.round(x * 1e6) / 1e6;
S["mat-9-mutlak-model-zor"] = (s) => {
  if (s.kurgu === 1) return say(-100, 100, (x) => Math.abs(2 * x - s.a) <= s.b);
  if (s.kurgu === 2) { const g = (x) => Math.abs(x - s.a) + Math.abs(x - s.a - s.d); let m = Infinity; for (let x = -100; x <= 100; x++) m = Math.min(m, g(x)); return say(-100, 100, (x) => g(x) === m); }
  if (s.kurgu === 3) { const b = s.a + 2 * s.d; for (let i = -4000; i <= 4000; i++) { const x = i / 20; if (Math.abs(Math.abs(x - s.a) - Math.abs(x - b)) < 1e-9) return x; } return NaN; }
  if (s.kurgu === 4) { let t = 0; for (let i = -8000; i <= 8000; i++) { const x = i / 20; if (Math.abs(Math.abs(x + s.p) + Math.abs(x - s.q) - s.S) < 1e-9) t += x; } return yak(t); }
  return say(-100, 100, (x) => Math.abs(x - s.a) < s.b && Math.abs(x - s.a - s.d) < s.b);
};
S["mat-9-mutlak-grafik-alan-zor"] = (s) => {
  if (s.kurgu === 1) { const l = []; for (let i = -4000; i <= 4000; i++) { const x = i / 20; if (Math.abs(Math.abs(x - s.a) + s.c - s.k) < 1e-9) l.push(x); } return yak(l[l.length - 1] - l[0]); }
  // alan: ızgara üzerinde sayısal integral (yamuk kuralı)
  const alan = (g, a, b) => { let t = 0; const n = 100000, h = (b - a) / n; for (let i = 0; i < n; i++) t += (Math.max(0, g(a + i * h)) + Math.max(0, g(a + (i + 1) * h))) * h / 2; return Math.round(t * 1000) / 1000; };
  if (s.kurgu === 2) return alan((x) => s.b - Math.abs(x - s.a), s.a - 50, s.a + 50);
  if (s.kurgu === 3) return alan((x) => -Math.abs(x - s.a) + s.h, s.a - 50, s.a + 50);
  if (s.kurgu === 4) { const f = (x) => Math.abs(x - s.a); return f(f(s.b)); }
  const b = s.a + 2 * s.d; for (let i = -4000; i <= 4000; i++) { const x = i / 20; if (Math.abs(Math.abs(x - s.a) - Math.abs(x - b)) < 1e-9) return Math.abs(x - s.a); } return NaN;
};
S["mat-9-dogrusal-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const t = [s.b, s.a + s.b, 2 * s.a + s.b, 3 * s.a + s.b]; return t[3] + (t[3] - t[2]); }
  if (s.kurgu === 2) { const g = (x) => s.a * x + s.b; return g(1) - g(0); }
  if (s.kurgu === 3) { let u = s.c; for (let km = 1; km <= s.k; km++) u += s.p; return u; }
  if (s.kurgu === 4) { const x1 = s.x1, x2 = s.x1 + s.d, y1 = s.a * x1 + s.b, y2 = s.a * x2 + s.b, m = (y2 - y1) / (x2 - x1); return y1 - m * x1; }
  const k = kok((x) => s.a * x - s.a * s.r, -50, 50); return yak(k[0]);
};
S["mat-9-dogrusal-karar-zor"] = (s) => {
  if (s.kurgu === 1) { for (let x = 0; x <= 1000; x++) if (s.c1 + s.p1 * x === s.c1 + s.d * s.m + (s.p1 - s.d) * x) return x; return NaN; }
  if (s.kurgu === 2) { const f = (x) => s.a * x + s.b; return f(f(1)); }
  if (s.kurgu === 3) { let u = 0; for (let kg = 1; kg <= s.w; kg++) u += kg <= s.n ? s.p : s.q; return u; }
  if (s.kurgu === 4) { const r = (s.T0 + s.r * s.t - s.T0) / s.t; let T = s.T0, dk = 0; while (T < 100) { T += r; dk++; } return dk; }
  const y = s.a * s.k + s.b; for (let m = -100; m <= 100; m++) if (s.a * m + s.b === y) return m; return NaN;
};
// açılar: koordinatla kurulan üçgenden ölçülür
const aci = (P, Q, R) => { const u = [P[0] - Q[0], P[1] - Q[1]], v = [R[0] - Q[0], R[1] - Q[1]]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI; };
const kur = (a, b) => { const A = [0, 0], B = [1, 0], ta = Math.tan((a * Math.PI) / 180), tb = Math.tan((b * Math.PI) / 180); const x = tb / (ta + tb); return [A, B, [x, x * ta]]; };
S["mat-9-ucgen-aci-kolay"] = (s) => {
  if (s.kurgu === 1) { const [A, B, C] = kur(s.a, s.b); return Math.round(aci(A, C, B)); }
  if (s.kurgu === 2) { const C = [0, 0], B = [Math.cos(((90 - s.t / 2) * Math.PI) / 180), 0], A = [0, Math.sin(((90 - s.t / 2) * Math.PI) / 180)]; const B2 = [-B[0], 0]; return Math.round(aci(A, B, B2)); }
  if (s.kurgu === 3) { const yon = [Math.cos((s.a * Math.PI) / 180), Math.sin((s.a * Math.PI) / 180)]; return Math.round(aci([1, 0].map((v, i) => v + 0 * i), [0, 0], [-yon[0], -yon[1]])); }
  if (s.kurgu === 4) { const [A, B, C] = [[0, 0], [1, 0], [1, Math.tan((s.a * Math.PI) / 180)]]; return Math.round(aci(A, C, B)); }
  for (let k = 1; k <= 180; k++) if ((s.p + s.q + s.r) * k === 180) return s.r * k; return NaN;
};
S["mat-9-ucgen-kenar-karar-zor"] = (s) => {
  const ucgenMi = (x, y, z) => x + y > z && x + z > y && y + z > x;
  if (s.kurgu === 1) return say(1, 100, (c) => ucgenMi(s.a, s.b, c) && c > s.a && c > s.b);
  if (s.kurgu === 2) return say(1, 100, (d) => ucgenMi(s.a, s.b, d) && ucgenMi(s.c, s.e, d));
  if (s.kurgu === 3) { const AB = s.p + s.q, DE = s.k * s.p; return (DE * AB) / s.p; }
  if (s.kurgu === 4) { const l = [[s.a, s.a, s.b], [s.b, s.b, s.a]].filter(([x, y, z]) => ucgenMi(x, y, z)); return l.length === 1 ? l[0][0] + l[0][1] + l[0][2] : NaN; }
  for (let x = 0; x <= 180; x++) if (x + s.a + 2 * x + s.b + 3 * x - s.c === 180) return 2 * x + s.b; return NaN;
};
module.exports = S;
