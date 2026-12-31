// Matematik · 9. sınıf örnek uzay, üç aşamalı ağaç ve deneysel/teorik olasılık (questions/matematik-9-ornekuzay-agac-deney.js)
// için bağımsız çözümler: örnek uzayı ya da ağacın bütün dallarını gerçekten listeleyip istenen sonuçları sayar;
// beklenen sayıyı ve deneysel olasılığı tablodaki sayılardan, eksik atış sayısını tek tek deneyerek bulur.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const ikililer = (n, sirali) => { const o = []; for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) if (i !== j && (sirali || i < j)) o.push([i, j]); return o; };
const carpim = (...kumeler) => kumeler.reduce((acc, k) => acc.flatMap((a) => k.map((b) => [...a, b])), [[]]);
const aralik = (n) => Array.from({ length: n }, (_, i) => i + 1);
S["mat-9-liste-ornek-uzay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const u = ikililer(s.n, false); return r(u.filter((p) => p.includes(1)).length / u.length); }
  if (k === 2) { const u = ikililer(s.n, true); return r(u.filter(([a, b]) => a === 1 && b === 2).length / u.length); }
  if (k === 3) { const u = ikililer(2 * s.i + 1, true); return r(u.filter(([a, b]) => (10 * a + b) % 2 === 0).length / u.length); }
  if (k === 4) { const u = carpim(["K", "M"], ["K", "M"], ["K", "M"]), say = (d) => d.filter((c) => c === "K").length; const uy = s.j === 5 ? u.filter((d) => say(d) >= 1) : u.filter((d) => say(d) === s.j - 1); return r(uy.length / u.length); }
  const u = ikililer(s.n, false); return r(u.filter(([a, b]) => a % 2 === 1 && b % 2 === 1).length / u.length);
};
S["mat-9-uc-asamali-agac"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const u = carpim(["Y", "T"], aralik(s.n), ["Y", "T"]); return r(u.filter(([a, c, b]) => a === b && c % 2 === 0).length / u.length); }
  if (k === 2) { const u = carpim(aralik(s.a), aralik(s.b), aralik(s.c)); return r(u.filter(([x, y, z]) => x === 1 && y === 1 && z === 1).length / u.length); }
  if (k === 3) { const u = carpim(aralik(s.k), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], aralik(s.sm)); return r(u.filter(([h, d]) => h === 1 && d % 2 === 0).length / u.length); }
  if (k === 4) { const u = carpim(aralik(s.n), aralik(s.n), aralik(s.n)); return r(u.filter(([a, b, c]) => a === b && b === c).length / u.length); }
  const bilye = aralik(s.r + s.b), u = carpim(bilye, bilye, bilye); return r(u.filter((d) => d.every((x) => x <= s.r)).length / u.length);
};
S["mat-9-deney-teori"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const N = [30, 60, 120][s.j - 1], alti = N / 6 + s.e; return r(Math.abs(alti / N - aralik(6).filter((y) => y === 6).length / 6)); }
  if (k === 2) { const th = [45, 60, 90, 120, 150][s.j - 1], N = 24 * s.i; return r((N * th) / 360); }
  if (k === 3) { const N = [40, 50, 80, 100][s.j - 1], T0 = 5 * s.i; return r((s.ro / N) * T0); }
  if (k === 4) { for (let y = 0; y <= 1000; y++) if (2 * (s.h + y) === s.N + y) return y; return NaN; }
  const N = s.n * s.i * 2, uc = aralik(s.n).filter((x) => x % 3 === 0).length; return r((N * uc) / s.n);
};
module.exports = S;
