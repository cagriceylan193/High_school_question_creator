// Matematik · questions/matematik-11-fonksiyon-yineleme.js için bağımsız çözümler: kapalı formül yerine adım adım benzetme ve deneme.
"use strict";
const S = {};
const tekrar = (f, x, n) => { for (let i = 0; i < n; i++) x = f(x); return x; };
const aralik = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const top = (l) => l.reduce((a, x) => a + x, 0);
const oku = (s, on, n) => aralik(1, n).map((i) => s[on + i]);
const tablo = (s, n) => (x) => s["f" + x];
const yuv = (t, k = 9) => Math.round(t * 10 ** k) / 10 ** k;
// sayıları tek tek arar
const bul = (kosul, a = 0, b = 100000) => { for (let x = a; x <= b; x++) if (kosul(x)) return x; return NaN; };
const kok = (g, a, b) => { let p = a, q = b; const i = Math.sign(g(a)); for (let k = 0; k < 100; k++) { const m = (p + q) / 2; if (Math.sign(g(m)) === i) p = m; else q = m; } return (p + q) / 2; };

S["mat-11-fonksiyon-yineleme-kolay"] = (s) => {
  if (s.kurgu === 1) return tekrar((x) => x / 2 + s.b, 8 * s.m, 3);
  if (s.kurgu === 2) { const f = tablo(s); return top(aralik(1, 6).filter((x) => f(f(x)) === s.t)); }
  if (s.kurgu === 3) { const g = aralik(0, 6).map((i) => s["g" + i]); let t = 0; for (let k = 0; k <= 600; k++) { const x = k / 100, i = Math.min(5, Math.floor(x)), y = g[i] + (g[i + 1] - g[i]) * (x - i); if (Math.abs(y - x) < 1e-9) t += x; } return t; }
  if (s.kurgu === 4) return tekrar((x) => s.m + 1 - x, s.x, s.N);
  const f = (x) => s.a * x + s.b; return f(f(f(0)));
};
S["mat-11-fonksiyon-yineleme-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.a * x - s.b, N = s.a ** 3 * s.c - s.b * (s.a * s.a + s.a + 1); return bul((x) => tekrar(f, x, 3) === N); }
  if (s.kurgu === 2) { const C = -s.p * (s.a * s.a - 1), m = kok((t) => { const n = s.p * (1 - t); return t * n + n - C; }, 0, 100); return yuv(m * s.q + s.p * (1 - m), 6); }
  if (s.kurgu === 3) { const f = tablo(s), x = aralik(1, s.m); return bul((n) => x.every((i) => tekrar(f, i, n) === i), 1); }
  if (s.kurgu === 4) { const f = (x) => (x % 2 ? x + s.k : x / 2); return top(aralik(1, 500).filter((x) => f(f(x)) === s.N)); }
  const perm = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => perm([...l.slice(0, i), ...l.slice(i + 1)]).map((p) => [x, ...p])));
  const uyan = perm([1, 2, 3, 4, 5]).filter((p) => p[s.a - 1] === s.b && aralik(1, 5).every((x) => p[p[x - 1] - 1] === s["g" + x]));
  return uyan.length === 1 ? uyan[0][s.z - 1] : NaN;
};
S["mat-11-fonksiyon-yineleme-zor"] = (s) => {
  if (s.kurgu === 1) return tekrar((n) => { let t = 0; while (n) { t += (n % 10) ** 2; n = Math.floor(n / 10); } return t; }, s.s, s.N);
  if (s.kurgu === 2) { let x = 2 * s.b + s.D, n = 0; while (x >= 2 * s.b + s.e) { x = x / 2 + s.b; n++; } return n; }
  if (s.kurgu === 3) {
    const f = (x) => (x <= s.p ? (s.L * x) / s.p : (s.L * (s.L - x)) / (s.L - s.p)), g = (x) => f(f(x)) - x, n = 4000; let t = 0;
    for (let i = 0; i < n; i++) { const a = (s.L * i) / n + 1e-7, b = (s.L * (i + 1)) / n + 1e-7; if (g(a) * g(b) < 0) { const x = kok(g, a, b); if (Math.abs(f(x) - x) > 1e-6) t += x; } }
    return yuv(t, 6);
  }
  if (s.kurgu === 4) { let x = s.s, yol = 0; do { x += s.a; if (x > s.m) x -= s.m; yol += s.a; } while (x !== s.t); return yol; }
  return tekrar((x) => Math.abs(x - s.d), s.s, s.N);
};
S["yazili-mat-11-fonksiyon-yineleme"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return s["f" + s["f" + s.a]];
    if (s.kurgu === 2) { const x = s.m + 1 - s.p; let y = x; for (let i = 0; i < s.k; i++) y = y === s.m ? 1 : y + 1; return y; }
    if (s.kurgu === 3) return tekrar((x) => x / 2 + s.b, 4 * s.m, 2);
    if (s.kurgu === 4) return tekrar((x) => x * x - s.c, s.j, 2);
    return 2 * (s.a + s.d) - (2 * s.a - s.s);
  },
  1: (s) => {
    const h = (x) => { let y = s.m + 1 - x; for (let i = 0; i < s.k; i++) y = y === s.m ? 1 : y + 1; return y; };
    if (s.kurgu === 1) { const f = tablo(s); return aralik(1, s.n).filter((x) => { let y = x; for (let i = 0; i < s.n; i++) { y = f(y); if (y === x) return true; } return false; }).length; }
    if (s.kurgu === 2) return bul((x) => h(x) === s.c, 1, s.m);
    if (s.kurgu === 3) return yuv(kok((x) => x / 2 + s.b - x, 0, 1000), 6);
    if (s.kurgu === 4) return yuv(kok((x) => x * x - s.c - x, 0.5, 100), 6);
    return tekrar((x) => 2 * (s.a + s.d) - (2 * s.a - x), s.s, s.n);
  },
  2: (s) => {
    if (s.kurgu === 1) return tekrar(tablo(s), s.a, s.N);
    if (s.kurgu === 2) { const h = (x) => { let y = s.m + 1 - x; for (let i = 0; i < s.k; i++) y = y === s.m ? 1 : y + 1; return y; }; return aralik(1, s.m).filter((x) => h(x) === x).length; }
    if (s.kurgu === 3) return bul((x) => tekrar((y) => y / 2 + s.b, x, 3) === s.t, -2000, 6000);
    if (s.kurgu === 4) { const f = (x) => x * x - s.c, g = (x) => f(f(x)) - s.k; let t = 0; const B = s.k + 1; for (let i = 0; i < 20000; i++) { const a = -B + (2 * B * i) / 20000 + 1e-7, b = a + (2 * B) / 20000; if (g(a) * g(b) < 0) t += kok(g, a, b) ** 2; } return yuv(t, 5); }
    let x = s.s, n = 0; while (x <= s.M) { x = 2 * (s.a + s.d) - (2 * s.a - x); n++; } return n;
  },
} };
module.exports = S;
