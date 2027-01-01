// Matematik · questions/matematik-11-fonksiyon-simetri.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal kök bulma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// koşulu sağlayan ilk tam sayı
const ilk = (kosul, bas = 0, son = 100000) => { for (let n = bas; n <= son; n++) if (kosul(n)) return n; return NaN; };
// g'nin x = e doğrusuna göre simetrik olup olmadığı (örnek noktalarda)
const simetrik = (g, e) => [0.3, 1.7, 2.9, 4.4, 7.1, 11.8, 23.5].every((t) => Math.abs(g(e + t) - g(e - t)) < 1e-7);
S["mat-11-fonksiyon-simetri-kolay"] = (s) => {
  if (s.kurgu === 1) return ilk((v) => (s.a - s.d + (s.a + s.d)) / 2 === s.a && (v + s.q) / 2 === s.b, -50);
  if (s.kurgu === 2) { const kokler = [s.c]; for (let i = 1; i <= (s.n - 1) / 2; i++) { const t = i * 1.37; kokler.push(s.c + t, s.c - t); } return yuv(kokler.reduce((a, b) => a + b, 0)); }
  if (s.kurgu === 3) { const m = ilk((m) => m - (3 * s.m + s.d) === -(2 * m + s.d), -100); return 2 * m + s.d; }
  if (s.kurgu === 4) { const tek = (t) => (x) => (x < 0 ? -t[-x - 1] : t[x - 1]), cift = (t) => (x) => t[Math.abs(x) - 1]; const f = tek([s.f1, s.f2, s.f3, s.f4]), g = cift([s.g1, s.g2, s.g3, s.g4]); return f(g(-s.a)) * g(f(-s.b)); }
  { const ga = s.q, fa = ilk((v) => v * ga === -s.q * s.r, -500); return -fa; }
};
S["mat-11-fonksiyon-simetri-orta"] = (s) => {
  if (s.kurgu === 1) { for (let f = -50; f <= 50; f++) for (let g = -50; g <= 50; g++) if (f + g === s.m + s.n && f - g === s.m - s.n) return f * g; }
  if (s.kurgu === 2) { // çizilen parça ve onun y = x'e göre yansıması
    const b = s.L - s.a * s.k, P = [[0, s.L], [s.a, b], [s.p, s.p]], hepsi = P.concat(P.slice(0, 2).map(([x, y]) => [y, x]).reverse());
    const f = (t) => { for (let i = 1; i < hepsi.length; i++) { const [x0, y0] = hepsi[i - 1], [x1, y1] = hepsi[i]; if (t >= x0 - 1e-9 && t <= x1 + 1e-9) return y0 + ((y1 - y0) * (t - x0)) / (x1 - x0); } return NaN; };
    return yuv(f(s.L - s.j * s.k) + f(b) + f(0));
  }
  if (s.kurgu === 3) { let x = s.a, i = 0; const hedef = s.a + 2 * s.w * s.n; while (x !== hedef && i < 1000) { x = (i % 2 === 0 ? 2 * s.p : 2 * (s.p + s.w)) - x; i++; } return i; }
  if (s.kurgu === 4) { let x = 1 / s.r, n = 0; const hedef = 1 / (s.r + s.n * s.k); while (x > hedef * (1 + 1e-9)) { x = x / (1 + s.k * x); n++; } return n; }
  { const S0 = (2 * s.n + 2) * s.c + s.v; const f = (x) => (Math.abs(x) === s.n + 1 ? Math.sign(x) * s.v : x * x * x); const top = (c) => { let t = 0; for (let x = -s.n; x <= s.n + 1; x++) t += f(x) + c; return t; }; return ilk((c) => top(c) === S0, -100); }
};
S["mat-11-fonksiyon-simetri-zor"] = (s) => {
  if (s.kurgu === 1) { let top = 0; for (let m = -100; m <= 100; m++) { const g = (x) => Math.abs(x - s.a) + Math.abs(x - s.a - 2 * s.g) + Math.abs(x - m); const e = (s.a + s.a + 2 * s.g + m) / 3; if (simetrik(g, e)) top += m; } return top; }
  if (s.kurgu === 2) { // kırılma noktasını, f(f(x)) = x olacak biçimde tara
    const b = (s.k + 1) * s.s; const uyar = (e) => { const fe = b - s.k * e; const m = -1 / s.k, n = fe - m * e; const f = (x) => (x <= e ? b - s.k * x : m * x + n); return [-7.3, -1.2, 0.4, 2.6, 5.5, 9.1, 13.7, 29.2, 61.4].every((x) => Math.abs(f(f(x)) - x) < 1e-7); };
    const e = ilk(uyar, -200, 200), f = (x) => (x <= e ? b - s.k * x : (b - x) / s.k); return yuv(e + f(e + s.k * s.u)); }
  if (s.kurgu === 3) { for (let k2 = 0; k2 <= 40; k2++) for (let e = -10; e <= 10; e++) { const k = k2 / 2, g = (x) => Math.log(Math.pow(s.b, s.c * x) + Math.pow(s.b, s.c * s.j)) / Math.log(s.b) - k * x; if ([0.4, 2.3, 9, 25].every((t) => Math.abs(g(e + t) - g(e - t)) < 1e-7)) return yuv(k + e); } return NaN; }
  if (s.kurgu === 4) { const c = kok((c) => (Math.pow(c, s.a) + Math.pow(c, -s.a)) / 2 - s.p, 1, 100); return yuv((Math.pow(c, 2 * s.a) + Math.pow(c, -2 * s.a)) / 2, 3); }
  { // f(1), ..., f(n) seçimleri tek tek sayılır
    let say = 0; const sec = (i) => { if (i > s.n) { say++; return; } for (let v = -s.k; v <= s.k; v++) { if (i === 1 && !(v > s.m)) continue; sec(i + 1); } }; sec(1); return say; }
};
S["yazili-mat-11-fonksiyon-simetri"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const g = (x) => x * (s.L - x); return yuv(kok((x) => g(x) - g(s.a), s.L / 2, s.L), 4); }
    if (s.kurgu === 2) { const f = (x) => x * x + s.b * s.t * s.t, g = (x) => s.b * x; return f(g(-s.c)); }
    if (s.kurgu === 3) { const f = (x) => s.q + (s.d * s.w) / (x - s.p); return yuv(f(s.p + s.d) + f(s.p - s.d), 4); }
    if (s.kurgu === 4) { const g = (x) => Math.abs(x - s.a) + Math.abs(x - s.a - 2 * s.g); return ilk((e) => simetrik(g, e), -50); }
    const serit = []; for (let i = 1; i <= s.W; i++) serit.push(i); serit.reverse(); return serit.indexOf(s.a) + 1;
  },
  1: (s) => {
    if (s.kurgu === 1) { const g = (x) => -((x - s.L / 2) ** 2); return ilk((e) => [1, 2, 3].every((t) => Math.abs(g(e + t) - g(e - t)) < 1e-9), 0); }
    if (s.kurgu === 2) { const h = (x) => (x * x + s.b * s.t * s.t) * s.b * x; return h(s.c) - h(-s.c); }
    if (s.kurgu === 3) return yuv(kok((t) => s.q + (s.d * s.w) / (t - s.p) - (s.q - 1), s.p - 500, s.p - 1e-6), 4);
    if (s.kurgu === 4) { const g = (x) => Math.abs(x - s.a) + Math.abs(x - s.a - 2 * s.g); let m = Infinity; for (let x = -20; x <= 40; x += 0.5) m = Math.min(m, g(x)); return m; }
    const serit = []; for (let i = 1; i <= s.W; i++) serit.push(i); serit.reverse(); return serit.indexOf(s.a) + 1 + s.k;
  },
  2: (s) => {
    if (s.kurgu === 1) { const g = (x) => x * (s.L - x), x1 = 2 * s.a, x2 = kok((x) => g(x) - g(x1), s.L / 2, s.L); return yuv(x2 - x1, 4); }
    if (s.kurgu === 2) { const f = (x) => x * x + s.b * s.t * s.t, g = (x) => s.b * x; return yuv(kok((x) => f(g(x)) - g(f(x)), 0.01, 1000), 4); }
    if (s.kurgu === 3) { const f = (x) => s.q + (s.d * s.w) / (x - s.p); return ilk((u) => [s.p + 1, s.p + 2.5, s.p - 3.5].every((x) => Math.abs(f(f(x) + u) + u - x) < 1e-7), -40); }
    if (s.kurgu === 4) { const g = (x) => Math.abs(x - s.a) + Math.abs(x - s.a - 2 * s.g); return yuv(kok((x) => g(x) - (2 * s.g + 2 * s.e), s.a + 2 * s.g, s.a + 500), 4); }
    return ilk((x) => s.W + 1 - x + s.k === x, 1, s.W);
  },
} };
module.exports = S;
