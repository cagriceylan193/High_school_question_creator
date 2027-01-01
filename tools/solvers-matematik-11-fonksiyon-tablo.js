// Matematik · questions/matematik-11-fonksiyon-tablo.js için bağımsız çözümler: fonksiyonlar dizi olarak kurulur, değerler deneme ve sayma ile bulunur.
"use strict";
const S = {};
const kod = (P) => String(P).split("").map(Number); // kod[x − 1] = f(x)
const top = (l) => l.reduce((a, b) => a + b, 0);
const ara = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const tek = (l) => (l.length === 1 ? l[0] : NaN);

S["mat-11-fonksiyon-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = kod(s.F), sifre = [s.x1, s.x2, s.x3].map((x) => f[x - 1]).join(""); return tek(ara(111, 666).filter((n) => [...String(n)].map((c) => f[c - 1]).join("") === sifre)); }
  if (s.kurgu === 2) { const poz = [s.a, s.b, s.c, s.d]; return top(ara(-3, 3).map((x) => poz[Math.abs(x)])); }
  if (s.kurgu === 3) { const f = [s.f1, s.f2, s.f3, s.f4], g = [s.g1, s.g2, s.g3, s.g4], c = f.map((t, i) => t * g[i]); const bul = (x) => tek(ara(1, 20).filter((t) => f[x - 1] * t === c[x - 1])); return bul(s.p) + bul(s.q); }
  if (s.kurgu === 4) { const f = kod(s.F), g = kod(s.G); const goruntu = new Set(f.map((b) => s.o + s.d * (g[b - 1] - 1))); return top([...goruntu]); }
  { const f = kod(s.F), g = kod(s.G); return top(ara(1, 6).filter((x) => g[f[x - 1] - 1] === s.k)); }
};
S["mat-11-fonksiyon-tablo-orta"] = (s) => {
  if (s.kurgu === 1) { const k = tek(ara(-100, 100).filter((k) => k + s.a === -(2 * k - (3 * s.k + s.a)))); const f5 = 3 * k + s.c; return f5 - -f5; }
  if (s.kurgu === 2) return ara(-100, 100).filter((m) => { const l = [s.p, m + s.a, s.q, 2 * m - s.b, s.r]; return l.every((t, i) => !i || l[i - 1] < t); }).length;
  if (s.kurgu === 3) { const f = [s.f1, s.f2, s.f3, s.f4][s.j - 1], g = [s.g1, s.g2, s.g3, s.g4][s.j - 1], top_ = f + g, fark = f - g; const cift = []; ara(-30, 30).forEach((x) => ara(-30, 30).forEach((y) => { if (x + y === top_ && x - y === fark) cift.push(x * y); })); return tek(cift); }
  if (s.kurgu === 4) { const f = [s.f1, s.f2, s.f3, s.f4], g = f.map((t) => s.m * (t + s.j)), bil = [0, 1, 2, 3].filter((i) => i !== s.e - 1); const a = (g[bil[1]] - g[bil[0]]) / (f[bil[1]] - f[bil[0]]), b = g[bil[0]] - a * f[bil[0]]; return tek(ara(-50, 200).filter((t) => Math.abs(a * t + b - g[s.e - 1]) < 1e-9)); }
  { const g = kod([12312, 41241, 34143, 23423, 13413, 24214][s.i - 1]), z = [2, 4, 1, 3, 3, 1][s.i - 1], f = kod(s.F).map((t) => s.r + s.s * t); const goruntu = (h) => top([...new Set(g.map((x) => h[x - 1]))]); const S0 = goruntu(f); return tek(ara(1, 200).filter((m) => { const h = f.slice(); h[z - 1] = m; return new Set(h).size === 4 && goruntu(h) === S0; })); }
};
S["mat-11-fonksiyon-tablo-zor"] = (s) => {
  if (s.kurgu === 1) { const fp0 = s.u + s.s1 * (s.p - 1), t = { 1: s.u, 2: s.u + s.s1, 8: fp0 + s.s2 * (8 - s.p), 9: fp0 + s.s2 * (9 - s.p) }; const sol = (x) => t[1] + (t[2] - t[1]) * (x - 1), sag = (x) => t[9] + (t[9] - t[8]) * (x - 9); return sol(tek(ara(3, 7).filter((p) => sol(p) === sag(p)))); }
  if (s.kurgu === 2) { let n = 0; for (let x = 1; x <= s.n; x++) for (let y = 1; y <= s.n; y++) for (let z = 1; z <= s.n; z++) { const l = [x, s.a, y, s.b, z]; if (l.every((t, i) => !i || l[i - 1] < t)) n++; } return n; }
  if (s.kurgu === 3) { const h = { "-3": s.f3 - s.g3, "-2": s.f2 - s.g2, 2: s.f2 + s.g2, 3: s.f3 + s.g3 }; const bul = (x) => { const c = []; ara(-40, 40).forEach((a) => ara(-40, 40).forEach((b) => { if (a + b === h[x] && a - b === h[-x]) c.push([a, b]); })); return tek(c); }; return bul(2)[0] * bul(3)[1]; }
  if (s.kurgu === 4) { const f = [s.f1, s.f2, s.f3, s.f4, s.f5], g = kod(s.G), c = f.map((t, i) => (i + 1 === s.k ? null : t * g[i])); const uyan = []; const perm = (l, kalan) => { if (!kalan.length) { if (l.every((t, i) => c[i] === null || f[i] * t === c[i])) uyan.push(l); return; } kalan.forEach((x) => perm([...l, x], kalan.filter((y) => y !== x))); }; perm([], [1, 2, 3, 4, 5]); return tek(uyan.map((h) => f[h[s.k - 1] - 1])); }
  { let d = s.d1, en = -Infinity; [0, s.q1, s.q2, s.q3, s.q4].forEach((q, i) => { d -= q; const p = s.p0 + i * s.st; let kar = -s.b; for (let n = 0; n < d; n++) kar += p - s.a; en = Math.max(en, kar); }); return en; }
};
const otobus = (s) => { const T = [s.t1]; [s.d1, s.d2, s.d3, 4 * s.w - s.d1 - s.d2 - s.d3].forEach((d) => T.push(T[T.length - 1] + d)); const g = new Map(T.map((t, i) => [t, s.c + s.z * i])); return { T, g }; };
const pari = (s) => { const f = (x) => [s.f0, s.f1, s.f2][Math.abs(x)], g = (x) => Math.sign(x) * [0, s.g1, s.g2][Math.abs(x)]; return { f, g }; };
const gof = (s) => { const f = kod(s.F), g = kod(s.G); return f.map((b) => s.o + s.h * (g[b - 1] - 1)); };
const art = (s) => ara(-100, 100).filter((m) => { const l = [s.a, m, s.b, m + s.d, s.e]; return l.every((t, i) => !i || l[i - 1] < t); });
const firma = (s) => { const b = s.de + s.r * s.X, t = (F) => [F(5), F(10), F(15)]; const dogru = (y) => (x) => y[0] + ((y[1] - y[0]) / 5) * (x - 5); return { f: dogru(t((x) => s.al * x + b)), g: dogru(t((x) => (s.al + s.r) * x + s.de)) }; };
S["yazili-mat-11-fonksiyon-tablo"] = { parts: {
  0: (s) => [() => { const o = otobus(s); return o.g.get(o.T[3]); }, () => { const { f, g } = pari(s); return f(-2) + g(-2); }, () => gof(s)[0], () => art(s).length, () => { const h = firma(s); return h.f(10) - h.g(10); }][s.kurgu - 1](),
  1: (s) => [() => { const o = otobus(s); return tek(ara(1, 5).filter((x) => o.g.get(o.T[x - 1]) === s.c + (s.q - 1) * s.z)); }, () => { const { f, g } = pari(s); return f(-1) * g(-1); }, () => { const l = gof(s); return top(ara(1, 5).filter((x) => l[x - 1] === l[0])); }, () => { const m = Math.max(...art(s)); return top([s.a, m, s.b, m + s.d, s.e]); }, () => firma(s).f(s.t)][s.kurgu - 1](),
  2: (s) => [() => { const o = otobus(s); return top(ara(1, 4).map((i) => o.T[i] - o.T[i - 1])) / 4; }, () => { const { f, g } = pari(s); return top(ara(-2, 2).map((x) => f(x) + g(x))); }, () => { const l = gof(s); let en = 0; for (let m = 1; m < 32; m++) { const kal = l.filter((_, i) => m & (1 << i)); if (new Set(kal).size === kal.length) en = Math.max(en, kal.length); } return 5 - en; }, () => { const m = Math.min(...art(s)); return m - 2 * s.k + (m + s.d - 4 * s.k); }, () => { const h = firma(s); return tek(ara(1, 200).filter((x) => Math.abs(h.f(x) - h.g(x)) < 1e-9)); }][s.kurgu - 1](),
} };
module.exports = S;
