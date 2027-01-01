// Matematik · questions/matematik-11-cokgen-surec.js için bağımsız çözümler: köşegenler tek tek sayılır, süreç adım adım yürütülür.
"use strict";
const S = {};
const ara = (a, b, kos) => { for (let x = a; x <= b; x++) if (kos(x)) return x; return NaN; };
// n köşeli çokgenin köşegenleri [i, j] çiftleri olarak
const kosegenler = (n) => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (j - i !== 1 && !(i === 0 && j === n - 1)) L.push([i, j]); return L; };
const say = (n) => kosegenler(n).length;
// iç açılar toplamı: bir köşeden üçgenlere ayırıp say
const aciTop = (n) => { let t = 0; for (let i = 1; i + 1 < n; i++) t += 180; return t; };
// düzgün çokgende koordinatla açı
const P = (n, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)];
const aci = (a, o, b) => { const u = [a[0] - o[0], a[1] - o[1]], w = [b[0] - o[0], b[1] - o[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };
const yuv = (x) => Math.round(x * 1e6) / 1e6;
// merdiven sınırını birim kenarlarla çıkarıp köşeleri say
const sinirKose = (kareler) => {
  const E = new Map(), ekle = (a, b) => { const ters = b + ">" + a; if (E.has(ters)) E.delete(ters); else E.set(a + ">" + b, [a, b]); };
  for (const [x, y] of kareler) { const p = [`${x},${y}`, `${x + 1},${y}`, `${x + 1},${y + 1}`, `${x},${y + 1}`]; for (let i = 0; i < 4; i++) ekle(p[i], p[(i + 1) % 4]); }
  const sonraki = new Map([...E.values()].map(([a, b]) => [a, b])), yon = (a, b) => { const p = a.split(",").map(Number), q = b.split(",").map(Number); return `${q[0] - p[0]},${q[1] - p[1]}`; };
  let kose = 0; for (const [a, b] of sonraki) if (yon(a, b) !== yon(b, sonraki.get(b))) kose++;
  return { kose, cevre: E.size };
};
// altıgen petek sınırı: komşusu olmayan karo kenarları
const petek = (k) => {
  const yon = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], var_ = (q, r) => Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= k;
  let karo = 0, sinir = 0; for (let q = -k; q <= k; q++) for (let r = -k; r <= k; r++) if (var_(q, r)) { karo++; for (const [a, b] of yon) if (!var_(q + a, r + b)) sinir++; }
  return { karo, sinir };
};
// halka: parçaları kenarlarda yansıtarak başlangıca dönene dek say
const halkaSay = (n, z) => {
  const yans = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return [2 * (a[0] + u * dx) - p[0], 2 * (a[1] + u * dy) - p[1]]; };
  let Q = [...Array(n).keys()].map((i) => P(n, i)); const orta = (R) => R.reduce((m, p) => [m[0] + p[0] / n, m[1] + p[1] / n], [0, 0]), c0 = orta(Q);
  for (let k = 1; k <= 60; k++) { const e = k % 2 ? z + 1 : 0, a = Q[e], b = Q[(e + 1) % n]; Q = Q.map((p) => yans(p, a, b)); const c = orta(Q); if (Math.hypot(c[0] - c0[0], c[1] - c0[1]) < 1e-6) return k; }
  return NaN;
};

S["mat-11-cokgen-surec-kolay"] = (s) => {
  if (s.kurgu === 1) { const kare = []; for (let i = 0; i < s.a + s.b; i++) for (let j = 0; j <= i; j++) kare.push([i, j]); return aciTop(sinirKose(kare).kose); }
  if (s.kurgu === 2) return say(s.n + s.k) - say(s.n);
  if (s.kurgu === 3) { const L = [...Array(s.n).keys()]; for (let i = 0; i < s.k; i++) L.splice(1, 1); return aciTop(L.length); }
  if (s.kurgu === 4) return yuv(aci(P(s.n, 1), P(s.n, 0), P(s.n, s.k + 1)));
  let T = []; for (let i = 1; i + 1 < s.n; i++) T.push([0, i, i + 1]);
  for (let q = 0; q < s.m; q++) { const [a, b, c] = T.shift(), d = s.n + q; T.push([a, b, d], [b, c, d], [c, a, d]); }
  return T.length;
};
S["mat-11-cokgen-surec-orta"] = (s) => {
  if (s.kurgu === 1) { let kenar = s.p, son = s.p; while (kenar < s.S && son < 60) { son++; kenar += son - 2; } return kenar === s.S ? son : NaN; }
  if (s.kurgu === 2) { const n = ara(6, 100, (n) => kosegenler(n).filter(([i, j]) => [0, 1, 2].includes(i) || [0, 1, 2].includes(j)).length === s.T); return say(n); }
  if (s.kurgu === 3) return ara(8, 80, (n) => kosegenler(n).filter(([i, j]) => Math.min(j - i, n - j + i) > 3).length === s.R);
  if (s.kurgu === 4) return ara(3, 60, (n) => Math.abs(s.k * aci(P(n, 0), P(n, 1), P(n, 2)) - s.R) < 1e-6);
  return ara(1, s.n - 3, (j) => { const bli = [...Array(s.n).keys()].filter((i) => i <= j + 1).length, obur = s.n - bli + 2; return aciTop(obur) - aciTop(bli) === s.X; });
};
S["mat-11-cokgen-surec-zor"] = (s) => {
  if (s.kurgu === 1) { const n = ara(3, 60, (n) => { let k = n; k += k; k += k; k += s.m; return aciTop(k) === s.S; }); return say(n); }
  if (s.kurgu === 2) return ara(3, 60, (n) => { for (let q = 0; q <= 30; q++) { let T = n - 2, E = n - 3; for (let i = 0; i < q; i++) { T += 2; E += 3; } if (T === s.T && E === s.E) return true; } return false; });
  if (s.kurgu === 3) return ara(0, 60, (x) => say(s.n + x) > s.c * say(s.n));
  if (s.kurgu === 4) { for (let n = s.j + 3; n <= 40; n++) { const L = kosegenler(n), cizilen = L.filter(([a, b]) => a < s.j || b < s.j).length; if (L.length - cizilen === s.R) return cizilen; } return NaN; }
  return halkaSay(s.n, s.z) * s.z * s.a;
};
// kar tanesi: kenar listesi (uzunluk) adım adım
const karTane = (n, a) => { let L = Array(n).fill(a); for (let k = 0; k < 2; k++) L = L.flatMap((x) => [x / 3, x / 3, x / 3, x / 3]); return L; };
const y = [
  (s) => { const kare = []; for (let kat = 0; kat < s.k; kat++) for (let x = -kat; x <= kat; x++) kare.push([x, -kat]); const r = sinirKose(kare); return [r.kose, aciTop(r.kose), r.cevre * s.a]; },
  (s) => { const r = petek(s.k); return [r.karo, r.sinir, aciTop(r.sinir)]; },
  (s) => { const L = [...Array(s.n).keys()]; for (let i = 0; i < s.k; i++) L.splice(L.indexOf(2 * i + 1), 1); const ac = (v) => { const i = L.indexOf(v); return aci(P(s.n, L[(i + L.length - 1) % L.length]), P(s.n, v), P(s.n, L[(i + 1) % L.length])); }; return [yuv(aci(P(s.n, 1), P(s.n, 0), P(s.n, 2))), aciTop(L.length), yuv(ac(2))]; },
  (s) => { const L = karTane(s.n, s.a); return [L.length, Math.round(L.reduce((t, x) => t + x, 0) * 1e6) / 1e6, aciTop(L.length)]; },
  (s) => { const a = (j) => aci(P(s.n, 1), P(s.n, 0), P(s.n, j + 1)), k = ara(1, s.n - 3, (j) => a(j) > s.h + 1e-9), obur = [...Array(s.n).keys()].filter((i) => i === 0 || i >= k + 1).length; return [yuv(aci(P(s.n, 2), P(s.n, 0), P(s.n, 3))), k, aciTop(obur)]; },
];
S["yazili-mat-11-cokgen-surec"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
