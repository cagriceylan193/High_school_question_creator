// Bağımsız çözücüler: questions/matematik-9-mantik-algoritma.js. Robot ızgarada adım adım yürütülür,
// sözde kodlar ve sıralama algoritmaları gerçekten çalıştırılır; kalıptaki formüller kullanılmaz.
const S = {};
const P = (i, ...l) => l[i - 1];
// robot: yön 0 doğu, 1 kuzey, 2 batı, 3 güney
const robot = (prog) => { let x = 0, y = 0, d = 0; const iz = [[0, 0]]; let enerji = 0; for (const [k, n] of prog) { if (k === "L") { d = (d + 1) % 4; enerji += 1; } else if (k === "R") { d = (d + 3) % 4; enerji += 1; } else for (let i = 0; i < n; i++) { x += [1, 0, -1, 0][d]; y += [0, 1, 0, -1][d]; iz.push([x, y]); enerji += 1e6; } } return { x, y, iz, enerji }; };
const tekrar = (n, p) => Array.from({ length: n }, () => p).flat();
S["mat-9-robot-komut-kolay"] = (s) => {
  if (s.kurgu === 1) { const r = robot([["F", s.a], ["L"], ["F", s.b], ["L"], ["F", s.c]]); return Math.abs(r.x) + Math.abs(r.y); }
  if (s.kurgu === 2) { const r = robot([["F", s.a], ["L"], ["F", s.b], ["L"], ["F", s.c]]); return new Set(r.iz.map((p) => p.join(","))).size; }
  if (s.kurgu === 3) { const r = robot(tekrar(4, [["F", s.a], ["R"]])); const xs = r.iz.map((p) => p[0]), ys = r.iz.map((p) => p[1]); return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)); }
  if (s.kurgu === 4) { const r = robot(tekrar(s.n, [["F", s.a], ["L"], ["F", s.a], ["R"]])); return Math.abs(r.x) + Math.abs(r.y); }
  let e = 0; for (let t = 0; t < s.m; t++) { for (let i = 0; i < s.a; i++) e += s.e; e += 1; } return e;
};
S["mat-9-karar-yapisi-kolay"] = (s) => {
  if (s.kurgu === 1) { const yas = [...[7, 10, 4].slice(0, s.n1), ...[38, 45, 17].slice(0, s.n2), ...[67, 72].slice(0, s.n3)]; return yas.reduce((t, y) => t + (y < 12 ? s.a : y >= 65 ? s.c : s.b), 0); }
  if (s.kurgu === 2) return [s.p1, s.p2, s.p3, s.p4, s.p5, s.p6].filter((p) => (p >= 85 ? "A" : p >= 70 ? "B" : "C") === "B").length;
  if (s.kurgu === 3) { let u = s.a; for (let h = 2; h <= s.t; h++) u += s.b; if (u > s.M) u = s.M; return u; }
  if (s.kurgu === 4) return [s.w1, s.w2, s.w3, s.w4].reduce((t, w) => t + (w <= 2 ? s.a : w <= 5 ? s.b : s.c), 0);
  let k = s.X, n = 0; for (const b of [200, 100, 50]) while (k >= b) { k -= b; n++; } return n;
};
S["mat-9-dongu-izleme-kolay"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let i = 1; i <= s.n; i++) t += i; return t; }
  if (s.kurgu === 2) { let i = s.a, c = 0; while (i <= s.a + s.c * s.k + s.c - 1) { c++; i += s.c; } return c; }
  if (s.kurgu === 3) { let x = s.d * s.q + s.r; while (x >= s.d) x -= s.d; return x; }
  if (s.kurgu === 4) { let t = 0; for (let i = 1; i <= 2 * s.m + 1; i++) if (i % 2 === 0) t += i; return t; }
  let n = s.i * Math.pow(10, s.k - 1) + P(s.i, 3, 7, 1, 8, 6), c = 0; while (n > 0) { n = Math.floor(n / 10); c++; } return c;
};
const kabarcik = (l) => { const a = [...l]; let sw = 0, tur = 0, degisti = true; while (degisti) { degisti = false; for (let i = 0; i + 1 < a.length; i++) if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; sw++; degisti = true; } if (degisti) tur++; } return { sw, tur, a }; };
S["mat-9-siralama-model-zor"] = (s) => {
  const l5 = [s.a, s.b, s.c, s.d, s.e], l6 = [s.a, s.b, s.c, s.d, s.e, s.g];
  if (s.kurgu === 1) return kabarcik(l5).sw;
  if (s.kurgu === 2) { // her turdan sonra sıralı mı diye bak
    const a = [...l5]; for (let t = 1; t <= 10; t++) { for (let i = 0; i + 1 < a.length; i++) if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]]; if (a.every((v, i) => i === 0 || a[i - 1] <= v)) return t; } return NaN; }
  if (s.kurgu === 3) { const a = [...l6]; let j = 4, kay = 0; const x = a[5]; while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; kay++; } return kay; }
  if (s.kurgu === 4) { let m = l6[0], c = 0; for (let i = 1; i < 6; i++) if (l6[i] < m) { m = l6[i]; c++; } return c; }
  let bi = 0; for (let i = 1; i < 5; i++) if (l5[i] > l5[bi]) bi = i; return l5[bi] + l5[4];
};
S["mat-9-arama-sayma-kolay"] = (s) => {
  const l7 = [s.a, s.b, s.c, s.d, s.e, s.g, s.h];
  if (s.kurgu === 1) { const X = l7[s.i - 1]; let c = 0; for (const v of l7) { c++; if (v === X) break; } return c; }
  if (s.kurgu === 2) { let c = 0; for (const v of l7) { c++; if (v > s.X) break; } return c; }
  if (s.kurgu === 3) { let n = Math.pow(2, s.k), mac = 0; while (n > 1) { mac += n / 2; n /= 2; } return mac; }
  if (s.kurgu === 4) { let c = 0; for (const v of l7) if (v > s.k) c++; return c; }
  let t = 0; for (const v of [s.a, s.b, s.c, s.d, s.e]) t += v; return t / 5;
};
module.exports = S;
