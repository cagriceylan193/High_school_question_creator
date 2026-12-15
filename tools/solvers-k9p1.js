// Bağımsız çözümler: questions/fizik-kuvvet-k9p1.js (#186).
// Kuvvetler işaretli bileşenlerle (+ bir yön, − karşı yön) tek tek toplanır; bilinmeyen kuvvet
// bileşke denkleminden kök bularak (ikiye bölme) bulunur. Kalıptaki formüller kopyalanmaz.
"use strict";
const S = {};
const top = (xs) => xs.reduce((a, b) => a + b, 0);
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
const g = 10;

S["fiz9-kuvvet-net-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(top([-s.A1, -s.A2, s.B1, s.B2]));
  if (k === 2) return top([s.F1, s.F2, -s.R]);
  if (k === 3) return top([s.F1, s.F2, -s.s]);
  if (k === 4) return top([...Array(s.n).fill(s.F), -s.s]);
  return top([s.Tg, -s.W]);
};
S["fiz9-kuvvet-net-kuvvet-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const net = s.A1 + s.A2 - s.B1 - s.B2; return kok((x) => top([s.A1, s.A2, -s.B1, -x]) - net, 0, 5000); }
  if (k === 2) { const net = s.F1 + s.F2 - s.R; return kok((x) => top([s.F1, s.F2, -x]) - net, 0, 5000); }
  if (k === 3) { const sur = s.F1 + s.F2; return kok((x) => top([s.F1, x, -sur]), 0, 5000); }
  if (k === 4) { const net = s.n * s.F - s.s; let c = 0, F = -s.s; while (F < net - 1e-9) { F += s.F; c++; } return c; }
  return kok((x) => top([x, -s.W]) - s.Fn, 0, 1e5);
};
S["fiz9-kuvvet-net-kuvvet-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(top([s.A1, s.A2, -s.B1, -s.B2, -s.A3]));
  if (k === 2) return top([s.Tm, s.Wr, -s.R]);
  if (k === 3) return top([s.F1, -(s.m * g) / 10]);
  if (k === 4) return top([...Array(s.n).fill(s.F), -(s.m * g) / 5]);
  return top([s.Tg, -s.M * g, ...Array(s.k).fill(-s.mp * g)]);
};
module.exports = S;
