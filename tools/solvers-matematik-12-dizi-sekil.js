// Matematik · questions/matematik-12-dizi-sekil.js için bağımsız çözümler: terimler formül kullanmadan tek tek üretilir,
// toplamlar döngüyle biriktirilir, "ilk kez" soruları koşul sağlanana kadar ilerleyerek bulunur.
"use strict";
const S = {};
const terimler = (ilk, adim, n) => { const t = [ilk]; while (t.length < n) t.push(adim(t[t.length - 1], t.length + 1)); return t; };
const top = (l) => l.reduce((a, b) => a + b, 0);
const ilkKez = (kosul, sinir = 10000) => { for (let n = 1; n <= sinir; n++) if (kosul(n)) return n; return NaN; };

S["mat-12-dizi-sekil-kolay"] = (s) => {
  if (s.kurgu === 1) return terimler(s.T0, (x) => x - s.k, s.n)[s.n - 1];
  if (s.kurgu === 2) { let uc = 1; for (let i = 0; i < s.n; i++) uc *= s.r; return uc; }
  if (s.kurgu === 3) { let h = s.d * s.t, saat = 0; while (h > 0) { h -= s.d; saat++; } return saat; }
  if (s.kurgu === 4) { const q = s.p + (s.k - 1) * s.s, fark = (q - s.p) / (s.k - 1); return terimler(s.p, (x) => x + fark, s.m)[s.m - 1]; }
  return top(terimler(s.a, (x) => 2 * x, s.n));
};
S["mat-12-dizi-sekil-zor"] = (s) => {
  if (s.kurgu === 1) return ilkKez((n) => s.b * 2 ** (n - 1) > s.A0 + (n - 1) * s.d);
  if (s.kurgu === 2) { const T = 1 + ((s.n - 1) * s.n) / 2 + s.j; let B = 1, n = 0; while (B < T) { n++; B += n; } return n; }
  if (s.kurgu === 3) { let a = 16 * s.k; for (let ay = 1; ay < 4; ay++) a = a + a / 2 - 4 * s.m; return a; }
  if (s.kurgu === 4) { const N = (s.n * (s.n + 1) * (s.n + 2)) / 6 + s.j; let kalan = N, kat = 0; while (kalan >= ((kat + 1) * (kat + 2)) / 2) { kat++; kalan -= (kat * (kat + 1)) / 2; } return kalan; }
  // 5: r'yi ve a₁'i denemeyle bul
  const X = s.a * s.r * (1 + s.r), Y = s.a * s.r ** 3 * (1 + s.r);
  for (let r = 1; r <= 10; r++) for (let a = 1; a <= 100; a++) if (a * r + a * r * r === X && a * r ** 3 + a * r ** 4 === Y) return a * r ** 5;
  return NaN;
};
S["yazili-mat-12-dizi-sekil"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return terimler(s.a, (x) => x + s.d, s.n1)[s.n1 - 1];
    if (s.kurgu === 2) return terimler(s.a, (x) => x * s.r, s.k)[s.k - 1];
    if (s.kurgu === 3) return top(terimler(1, (x) => x + 1, s.k));
    if (s.kurgu === 4) return terimler(16 * s.m, (x) => x / 2, 4)[3];
    return top(terimler(s.d * s.t, (x) => x - s.d, s.k));
  },
  1: (s) => {
    if (s.kurgu === 1) return top(terimler(s.a, (x) => x + s.d, s.n2));
    if (s.kurgu === 2) return top(terimler(s.a, (x) => x * s.r, s.k));
    if (s.kurgu === 3) { const N = (s.g * (s.g + 1)) / 2 + s.j; let sira = 0, kul = 0; while (kul + sira + 1 <= N) { sira++; kul += sira; } return sira; }
    if (s.kurgu === 4) return s.h0 + top(terimler(16 * s.m, (x) => x / 2, 4));
    let a = s.d * s.t, saat = 1; while (a > 0) { a -= s.d; saat++; } return saat;
  },
  2: (s) => {
    if (s.kurgu === 1) { const T = ((s.g - 1) * (2 * s.a + (s.g - 2) * s.d)) / 2 + s.j; let top2 = 0, gun = 0, a = s.a; while (top2 <= T) { gun++; top2 += a; a += s.d; } return gun; }
    if (s.kurgu === 2) { const N = s.a * s.r ** (s.g - 2) + Math.ceil((s.a * s.r ** (s.g - 1) - s.a * s.r ** (s.g - 2)) / 2); return ilkKez((n) => s.a * s.r ** (n - 1) > N); }
    if (s.kurgu === 3) { const N = (s.g * (s.g + 1)) / 2 + s.j; let sira = 0, kul = 0; while (kul + sira + 1 <= N) { sira++; kul += sira; } return kul + sira + 1 - N; }
    if (s.kurgu === 4) return ilkKez((n) => (16 * s.m) / 2 ** (n - 1) < 1);
    return top(terimler(s.d * s.t, (x) => x - s.d, s.t));
  },
} };
module.exports = S;
