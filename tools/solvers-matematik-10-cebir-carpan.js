// Matematik · questions/matematik-10-cebir-carpan.js için bağımsız çözümler: her denklemin polinomu kurulur ve tam sayı
// kökleri −100…100 aralığında yerine koyarak taranır; c katsayısı kökler üzerinden açılımla hesaplanır.
"use strict";
const S = {};
const kokler = (p) => { const l = []; for (let x = -100; x <= 100; x++) if (Math.abs(p(x)) < 1e-9) l.push(x); return l; };
S["mat-10-carpan-denklem-kolay"] = (s) => {
  if (s.kurgu === 1) return kokler((x) => x * x + (s.a + s.b) * x + s.a * s.b).reduce((t, x) => t + Math.abs(x), 0);
  if (s.kurgu === 2) return kokler((x) => x * x - s.a * x).filter((x) => x !== 0)[0];
  if (s.kurgu === 3) return kokler((x) => x * x - 2 * s.a * x + s.a * s.a)[0];
  if (s.kurgu === 4) return kokler((x) => x * x - s.a * s.a).filter((x) => x > 0)[0];
  const p = (x) => (x - s.p) * (x - s.q); return p(0);
};
S["mat-10-denklem-donusum-zor"] = (s) => {
  if (s.kurgu === 1) return kokler((x) => x ** 4 - (s.a * s.a + s.b * s.b) * x * x + s.a * s.a * s.b * s.b).filter((x) => x > 0).reduce((t, x) => t + x, 0);
  if (s.kurgu === 2) return Math.max(...kokler((x) => (x - 1) ** 2 - (s.p + s.q) * (x - 1) + s.p * s.q));
  if (s.kurgu === 3) { let t = 0; for (let x = 0; x <= 200; x++) if (Math.abs(x - (s.a + s.b) * Math.sqrt(x) + s.a * s.b) < 1e-9) t += x; return t; }
  if (s.kurgu === 4) { const c = s.r * s.s; for (let m = -100; m <= 100; m++) if (s.r * s.r + m * s.r - c === 0) { const k = kokler((x) => x * x + m * x - c); if (k.length === 1) return Math.abs(k[0]); return Math.abs(k.find((x) => x !== s.r)); } return NaN; }
  return kokler((x) => (x !== -1 ? x + 1 + (s.a * s.b) / (x + 1) - (s.a + s.b) : 1)).reduce((t, x) => t * x, 1);
};
S["mat-10-esitsizlik-tamsayi-zor"] = (s) => {
  let n = 0;
  if (s.kurgu === 1) { for (let x = -100; x <= 100; x++) if ((x - s.a) * (x - s.a - s.d) < 0) n++; return n; }
  if (s.kurgu === 2) { for (let x = -s.n; x <= s.n; x++) if ((x - s.a) * (x - s.a - s.d) >= 0) n++; return n; }
  if (s.kurgu === 3) { for (let m = -100; m <= 200; m++) { let hep = true; for (let x = -50; x <= 50; x += 0.25) if (x * x - 2 * s.k * x + m <= 0) { hep = false; break; } if (hep) return m; } return NaN; }
  if (s.kurgu === 4) { for (let x = -100; x <= 100; x++) if (x * x < s.k * s.k && x > s.a) n++; return n; }
  for (let x = 1; x < s.L / 2; x++) if (x * (s.L / 2 - x) > s.A) n++; return n;
};
S["mat-10-denklem-problem-orta"] = (s) => {
  if (s.kurgu === 1) { const P = s.n * (s.n + 1); return kokler((n) => n * n + n - P).filter((n) => n > 0)[0]; }
  if (s.kurgu === 2) { const A = s.x * (s.x + s.d); return kokler((x) => x * (x + s.d) - A).filter((x) => x > 0)[0]; }
  if (s.kurgu === 3) { const T = (s.a + 2 * s.x) * (s.b + 2 * s.x); return kokler((x) => (s.a + 2 * x) * (s.b + 2 * x) - T).filter((x) => x > 0)[0]; }
  if (s.kurgu === 4) { const A = (s.s - s.k) ** 2; return kokler((x) => (x - s.k) ** 2 - A).filter((x) => x - s.k > 0)[0]; }
  const H = 5 * s.p * s.q; return Math.min(...kokler((t) => -5 * t * t + 5 * (s.p + s.q) * t - H).filter((t) => t > 0));
};
S["mat-10-kok-bulma-kolay"] = (s) => {
  if (s.kurgu === 1) return Math.max(...kokler((x) => (x - s.a) ** 2 - s.b * s.b));
  if (s.kurgu === 2) { for (let d = -100; d <= 100; d++) { let ok = true; for (const x of [-3, 0, 2, 5]) if ((x + s.a) ** 2 - d !== x * x + 2 * s.a * x + s.c) ok = false; if (ok) return d; } return NaN; }
  if (s.kurgu === 3) { const k = kokler((x) => (x - s.p) * (x - s.q)); return Math.max(...k) - Math.min(...k); }
  if (s.kurgu === 4) { for (let c = -200; c <= 200; c++) if (s.r * s.r - (s.r + s.s) * s.r + c === 0) return c; return NaN; }
  return kokler((x) => x * x - s.c - (s.n * s.n - s.c)).filter((x) => x > 0)[0];
};
S["mat-10-esitsizlik-okuma-kolay"] = (s) => {
  let n = 0;
  if (s.kurgu === 1) { for (let x = -100; x <= 100; x++) if ((x - s.p) * (x - s.q) < 0) n++; return n; }
  if (s.kurgu === 2) { let en = -Infinity; for (let x = -100; x <= 100; x++) if ((x - s.a) * (x - s.b) <= 0) en = x; return en; }
  if (s.kurgu === 3) { for (let x = -100; x <= 100; x++) if (x * x <= s.k * s.k) n++; return n; }
  if (s.kurgu === 4) { for (let x = 1; x <= 100; x++) if (x * x > s.k * s.k) return x; return NaN; }
  for (let x = -100; x <= 100; x++) if (-x * x + (s.a + s.b) * x - s.a * s.b > 0) n++; return n;
};
module.exports = S;
