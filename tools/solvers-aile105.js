// Bağımsız çözücüler — aile-105 (#175), açık uçlu 10. sınıf optik. Kalıp formüllerini kopyalamaz:
// açılı aynalarda görüntüleri yansıtma dönüşümleriyle tek tek üretip sayar ve ışını iki aynadan
// vektörle yansıtıp sapmayı ölçer; gölgede kenar ışınlarını doğru denklemiyle perdeye uzatır;
// tümsek aynada ışını küresel yüzeye benzer üçgenle değil 1/v kökünü sayısal bularak çözer;
// kırılma indisinde ışığı küçük adımlarla ilerletip süreyi toplar.
"use strict";
const S = {};
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };

// ---- açılı aynalar: cismi iki aynaya göre yansıtmalarla üret (dihedral yörünge), farklı noktaları say ----
function goruntuSay(aDeg) {
  const a = (aDeg * Math.PI) / 180, P0 = a / 2;
  const norm = (t) => { let x = t % (2 * Math.PI); if (x < 0) x += 2 * Math.PI; return x.toFixed(6); };
  const gor = new Set([norm(P0)]), kuyruk = [P0];
  while (kuyruk.length && gor.size < 1000) {
    const th = kuyruk.shift();
    for (const m of [0, a]) { const y = 2 * m - th, k = norm(y); if (!gor.has(k)) { gor.add(k); kuyruk.push(y); } }
  }
  return gor.size - 1;
}
// ışını iki aynadan vektörle yansıt, ilk ve son doğrultu arasındaki dönüş açısını ölç (büyük olanı: sapma)
function sapma(aDeg) {
  const a = (aDeg * Math.PI) / 180, g = a / 3, d0 = [-Math.cos(g), -Math.sin(g)];
  const yansit = (v, n) => { const k = 2 * (v[0] * n[0] + v[1] * n[1]); return [v[0] - k * n[0], v[1] - k * n[1]]; };
  const d = yansit(yansit(d0, [0, 1]), [-Math.sin(a), Math.cos(a)]);
  let phi = Math.atan2(d0[0] * d[1] - d0[1] * d[0], d0[0] * d[0] + d0[1] * d[1]) * 180 / Math.PI;
  if (phi < 0) phi += 360;
  return Math.max(phi, 360 - phi);
}
const aciBul = (n) => { for (let a = 1; a <= 180; a++) if (360 % a === 0 && goruntuSay(a) === n) return a; return NaN; };
S["yazili-optik-acili-aynalar-goruntu-sayisi"] = { parts: {
  0: (s) => (s.kurgu === 4 ? aciBul(s.n) : goruntuSay(s.a)),
  1: (s) => sapma(s.kurgu === 4 ? aciBul(s.n) : s.a),
  2: (s) => {
    if (s.kurgu === 4) { const a = aciBul(s.n); return goruntuSay(a / 2) - goruntuSay(a); }
    if (s.kurgu === 5) return goruntuSay(s.a) - goruntuSay(s.a2);
    return goruntuSay(s.a2) - goruntuSay(s.a);
  },
} };

// ---- gölge: kaynak kenarı (0, ±S/2), cisim kenarı (x, ±d/2); doğruyu perdeye (x + y) uzat ----
const uzat = (p, q, X) => p[1] + (q[1] - p[1]) * (X - p[0]) / (q[0] - p[0]);
function golge(S0, d, x, y) {
  const X = x + y, ust = uzat([0, S0 / 2], [x, d / 2], X), alt = uzat([0, -S0 / 2], [x, -d / 2], X);
  const capraz = uzat([0, -S0 / 2], [x, d / 2], X);
  return { tam: ust - alt, dis: 2 * capraz };
}
S["yazili-optik-tam-golge-yari-golge"] = { parts: {
  0: (s) => {
    if (s.kurgu === 3) return golge(0, s.d, s.x, s.y).tam;
    if (s.kurgu === 4) return kok((d) => golge(s.S, d, s.x, s.y).tam - s.U, 0.01, 200);
    if (s.kurgu === 5) return kok((S0) => (golge(S0, s.d, s.x, s.y).dis - golge(S0, s.d, s.x, s.y).tam) / 2 - s.w, 0, 200);
    return golge(s.S, s.d, s.x, s.y).tam;
  },
  1: (s) => {
    if (s.kurgu === 3) { const r = golge(0, s.d, s.x, s.y).tam / s.d; return r * r; }
    if (s.kurgu === 5) { const S0 = s.w * s.x / s.y; return golge(S0, s.d, s.x, s.y).tam; }
    return golge(s.S, s.d, s.x, s.y).dis;
  },
  2: (s) => {
    if (s.kurgu === 2) return kok((yy) => golge(s.S, s.d, s.x, yy).tam, 0, 1e4);
    if (s.kurgu === 3) return golge(0, s.d, s.x + s.z, s.y - s.z).tam;
    if (s.kurgu === 5) { const S0 = s.w * s.x / s.y; return golge(S0, s.d, s.x, s.y).dis; }
    const g = golge(s.S, s.d, s.x, s.y); return (g.dis - g.tam) / 2;
  },
} };

// ---- tümsek ayna: 1/u + 1/v = −1/F denklemini v için sayısal kökle çöz (v < 0) ----
const goruntu = (u, F) => kok((v) => 1 / u + 1 / v + 1 / F, -F + 1e-9, -1e-9);
S["yazili-optik-tumsek-ayna-genis-gorus"] = { parts: {
  0: (s) => (s.kurgu === 4 ? kok((u) => -goruntu(u, s.F) / u - 1 / s.k, 1e-6, 1e4) : -goruntu(s.u, s.F)),
  1: (s) => {
    if (s.kurgu === 4) { const u = s.F * (s.k - 1); return -goruntu(u, s.F); }
    return s.h * (-goruntu(s.u, s.F)) / s.u;
  },
  2: (s) => {
    if (s.kurgu === 4) { const u1 = s.F * (s.k - 1), u2 = kok((u) => -goruntu(u, s.F) / u - 1 / (s.k + 1), 1e-6, 1e4); return -goruntu(u2, s.F) + goruntu(u1, s.F); }
    return -goruntu(s.u, s.F) + goruntu(s.u / 2, s.F);
  },
} };

// ---- kırılma indisi: ışığı küçük adımlarla ilerlet, süreyi topla ----
const C = 3e8;
const gecis = (katmanlar) => { let t = 0; for (const [L, n] of katmanlar) { const N = 1000, dx = L / N; for (let i = 0; i < N; i++) t += dx / (C / n); } return t; };
S["yazili-optik-kirilma-indisi-isik-hizi"] = { parts: {
  0: (s) => (s.kurgu === 4 ? C / (s.v * 1e8) : C / s.n / 1e8),
  1: (s) => {
    if (s.kurgu === 2) return gecis([[s.L * 1000, s.n]]) * 1e6;
    if (s.kurgu === 3) return gecis([[s.L, s.n]]) * 1e9;
    if (s.kurgu === 4) return gecis([[s.L / 100, C / (s.v * 1e8)]]) * 1e9;
    if (s.kurgu === 5) return gecis([[s.L / 100, s.n], [s.L2 / 100, 4 / 3]]) * 1e9;
    return gecis([[s.L / 100, s.n]]) * 1e9;
  },
  2: (s) => { const f = C / (s.lam * 1e-9); const n = s.kurgu === 4 ? C / (s.v * 1e8) : s.kurgu === 5 ? 4 / 3 : s.n; return (C / n) / f * 1e9; },
} };

module.exports = S;
