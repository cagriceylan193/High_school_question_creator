// Matematik · kısıtlı sayma, sayma ile olasılık ve ikinci derece eşitsizlik
// (questions/matematik-10-sayma-kisit-aralik.js) için bağımsız çözümler: bütün dizilişler, yollar, seçimler ve
// sayılar tek tek üretilip sayılır; eşitsizlikler tam sayılar / sık zaman adımları taranarak çözülür.
"use strict";
const S = {};
// n öğeli kümeden k'lı seçimleri gez
const secimler = (n, k, f) => { const sec = []; const git = (b) => { if (sec.length === k) return f(sec); for (let i = b; i < n; i++) { sec.push(i); git(i + 1); sec.pop(); } }; git(0); };
const say = (n, k, kosul) => { let t = 0, u = 0; secimler(n, k, (s) => { u++; if (kosul(s)) t++; }); return [t, u]; };

S["mat-10-sayma-kisitli"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let t = 0; for (let a = 0; a < s.n; a++) for (let b = 0; b < s.n; b++) if (a !== b && Math.abs(a - b) - 1 >= s.g) t++; return t; }
  if (kk === 2) {
    let t = 0;
    const yol = (x, y, ugradi) => {
      const u = ugradi || (x === s.cx && y === s.cy) || (x === s.ex && y === s.ey);
      if (x === s.w && y === s.h) { if (u) t++; return; }
      if (x < s.w) yol(x + 1, y, u);
      if (y < s.h) yol(x, y + 1, u);
    };
    yol(0, 0, false);
    return t;
  }
  if (kk === 3) return say(s.m + s.n, 4, (k) => { const d = k.filter((i) => i < s.m).length; return d >= 2 && 4 - d >= 1; })[0];
  if (kk === 4) { let t = 0; for (let x = 100 * s.h + 1; x <= 999; x++) { const r = String(x).split("").map(Number); if (x % 2 === 0 && new Set(r).size === 3 && r.every((d) => d <= s.m)) t++; } return t; }
  let t = 0;
  const boya = (d) => { if (d.length === s.n) { if (d[0] === d[s.n - 1]) t++; return; } for (let c = 0; c < s.k; c++) if (c !== d[d.length - 1]) boya([...d, c]); };
  boya([]);
  return t;
};
S["mat-10-olasilik-secme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    const P = [...Array.from({ length: s.m }, (_, i) => [i, 0]), ...Array.from({ length: s.n }, (_, i) => [i + 0.3, 1])];
    const [t, u] = say(P.length, 3, ([a, b, c]) => Math.abs((P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[c][0] - P[a][0]) * (P[b][1] - P[a][1])) > 1e-9);
    return t / u;
  }
  if (kk === 2) {
    const top = [...Array(s.r).fill(0), ...Array(s.m).fill(1)];
    let t = 0, u = 0;
    top.forEach((a, i) => top.forEach((b, j) => top.forEach((c, k) => { if (i !== j && j !== k && i !== k) { u++; if (a !== b && b !== c) t++; } })));
    return t / u;
  }
  if (kk === 3) { const [t, u] = say(s.n, s.k, (k) => k.includes(0) && !k.includes(1)); return t / u; }
  if (kk === 4) { const [t, u] = say(s.a * s.b, 2, ([i, j]) => Math.abs(Math.floor(i / s.b) - Math.floor(j / s.b)) + Math.abs((i % s.b) - (j % s.b)) === 1); return t / u; }
  // uçlara oturacak iki öğrenci (sıralı)
  const n = s.g + s.b;
  let t = 0, u = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { u++; if (i < s.g || j < s.g) t++; }
  return t / u;
};
S["mat-10-ikinci-derece-esitsizlik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const g = (x) => s.mg * x + s.cg, f = (x) => g(x) + (x - s.p) * (x - s.q); let t = 0; for (let x = -100; x <= 100; x++) if (f(x) <= g(x)) t += x; return t; }
  if (kk === 2) { let n = 0; for (let i = 0; i <= 30000; i++) { const t = i / 1000; if (-5 * t * t + s.v * t >= s.H - 1e-9) n++; } return Math.round((n - 1) / 1000); }
  let t = 0;
  for (let x = -200; x <= 200; x++) {
    if (kk === 3 && (x - s.c) * (s.a - x) >= s.P) t++;
    if (kk === 4 && x > 0 && s.L - 2 * x > 0 && x * (s.L - 2 * x) > s.A) t++;
    if (kk === 5 && (x - s.a) * (x - s.b) <= 0 && (x - s.c) * (x - s.e) > 0) t++;
  }
  return t;
};
module.exports = S;
