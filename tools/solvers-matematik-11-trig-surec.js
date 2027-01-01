// Matematik · questions/matematik-11-trig-surec.js için bağımsız çözümler: fonksiyonlar zaman üzerinde taranır, olaylar sayılır.
"use strict";
const S = {};
const R = Math.PI / 180, sn = (x) => Math.sin(x * R), cs = (x) => Math.cos(x * R);
const E = 1e-9;
// dt adımlarıyla t > 0 taranır; koşulu sağlayan n. an
const nci = (kos, n = 1, dt = 0.25, son = 5000) => { for (let i = 1; i <= son / dt; i++) { const t = i * dt; if (kos(t) && --n === 0) return t; } return NaN; };
// [a, b] içinde koşulun sağlandığı toplam süre (orta nokta toplamı)
const sure = (kos, a, b, N = 240000) => { let s = 0; const h = (b - a) / N; for (let i = 0; i < N; i++) if (kos(a + (i + 0.5) * h)) s += h; return s; };
const yakin = (t, k = 2) => Math.round(t * 10 ** k) / 10 ** k;
const tepe = (T) => (t) => Math.abs(cs((360 * t) / T) - 1) < E;

S["mat-11-trig-surec-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (t) => sn((360 * t) / (4 * s.q)); return nci((t) => t > s.N && (Math.abs(f(t)) < E || Math.abs(Math.abs(f(t)) - 1) < E), 1, 1) - s.N; }
  if (s.kurgu === 2) { let n = 0; for (let k = 0; k < s.N; k++) if (Math.abs(sn(30 * 3 * k) - 1) < E) n++; return n; }
  if (s.kurgu === 3) { let t = 0; for (const [w, n] of [[s.p, s.n], [s.q, s.m]]) { let x = 0, gec = 0; while (gec < n) { x += 0.5; if (Math.abs(sn(w * x)) < E && cs(w * x) > 0) gec++; } t += x; } return t; }
  if (s.kurgu === 4) { let a = 0, b = 0; for (let i = 1; i < 100000; i++) { const t = i / 4; if (tepe(s.p)(t)) a++; if (tepe(s.q)(t)) b++; if (Math.abs(t / s.p - t / (s.p + s.d) - 1) < E) return t; } return NaN; }
  const T = 4 * s.q, L = sn((360 * s.s) / T);
  return nci((t) => Math.abs(sn((360 * t) / T) + L) < E, 1, 1);
};
S["mat-11-trig-surec-orta"] = (s) => {
  if (s.kurgu === 1) { for (let b = 1; b <= 400; b++) { const P = 360 / b, d = sure((t) => sn(b * t) > (s.j === 1 ? 0.5 : -0.5), 0, P, 3000); if (Math.abs(d - s.D) < P / 1500) return b; } return NaN; }
  if (s.kurgu === 2) {
    // b, denge düzeyinden yukarı ilk geçiş anından bulunur
    for (let T = 1; T <= 200; T++) { const f = (t) => cs((360 * t) / T); const g = nci((t) => Math.abs(f(t)) < E && f(t + 0.01) > 0, 1, 0.5, 400); if (Math.abs(g - 3 * s.k) < E) return nci((t) => Math.abs(f(t) + 1) < E, s.n, 0.5); }
    return NaN;
  }
  if (s.kurgu === 3) { const L = (3 - 2 * s.j) * s.d; for (let a = 1; a <= 200; a++) { const o = sure((t) => a * sn((360 * t) / s.P) > L, 0, s.P, 6000); if (Math.abs(o / s.P - s.j / 3) < 5e-4) return s.c + a; } return NaN; }
  if (s.kurgu === 4) { const T = 4 * s.q; for (let b = 1; b < T; b++) { const ilk = nci((t) => Math.abs(sn((360 * (b + t)) / T) - 1) < E, 1, 1); if (ilk === s.r) return b; } return NaN; }
  const T = 2 * s.q;
  for (let g = 1; g < s.q; g++) if (Math.abs(sure((t) => sn((360 * t) / T) > 0 && sn((360 * (t - g)) / T) > 0, 0, T, 4000 * s.q) - s.D) < 1e-6) return g;
  return NaN;
};
S["mat-11-trig-surec-zor"] = (s) => {
  if (s.kurgu === 1) { let a = 0, t = 0; const h = 1 / 64; while (a < 180 - 1e-7) { a += (360 / (t < s.t1 - E ? s.T1 : s.T2)) * h; t += h; } return yakin(t, 0); }
  if (s.kurgu === 2) { let a = 0, t = 0, n = 0; const h = 0.25, w = 180 / s.p; while (n < s.n) { const calisir = t % (s.u + s.w) < s.u - E; const once = a; if (calisir) a += w * h; t += h; if (Math.floor((a - 180 + E) / 360) > Math.floor((once - 180 + E) / 360)) n++; } return t; }
  if (s.kurgu === 3) { for (let n = 1; n < 10000; n++) { const t = n * (s.T + s.e); if (Math.abs(cs((360 * t) / s.T) + 1) < E) return t; } return NaN; }
  if (s.kurgu === 4) { const A = [], B = []; for (let i = 0; i <= 200000; i++) { const t = i / 2; if (t > 3000) break; if (tepe(s.p)(t)) A.push(t); if (Math.abs(cs((360 * t) / s.q) + 1) < E) B.push(t); } let m = 1e9; for (const a of A) for (const b of B) m = Math.min(m, Math.abs(a - b)); return m; }
  const w1 = 360 / s.T1, w2 = 360 / s.T2, A = w1 * s.t1, son = s.t1 + A / w2;
  return yakin(sure((t) => sn(t <= s.t1 ? w1 * t : A - w2 * (t - s.t1)) > 0, 0, son, 400000), 1);
};
const y = [
  (s) => { const a = tepe(s.p), b = tepe(s.q); let n = 0, k = 0, ortak = 0, ncik = 0; const N = s.m * (s.L / s.p + s.L / s.q - 1) + 1; for (let t = 1; t <= 5000; t++) { const A = a(t), B = b(t); if (A && B && !ortak) ortak = t; if (A || B) { if (t <= s.W) n++; if (++k === N) ncik = t; } } return [ortak, n, ncik]; },
  (s) => { const T = 12 * s.k, f = (t) => s.r * sn((360 * t) / T), boya = (t) => f(t) >= s.r / 2 - E, kuru = (t) => f(t) <= -s.r / 2 + E; const bas = nci(boya, 1, 1), bit = nci((t) => boya(t) && !boya(t + 0.5), 1, 1), kb = nci(kuru, 1, 1); return [bas, kb - bit, nci((t) => kuru(t) && !kuru(t + 0.5), s.n, 1)]; },
  (s) => { const h = (t) => s.h - s.r * cs((360 * t) / s.T), d = s.j * (s.T / 6); const t = nci((x) => x > d && Math.abs(h(x) - h(x - d)) < 1e-7, 1, 1); return [d, t, yakin(h(t))]; },
  (s) => { const P = s.p + s.q, V = (t) => { const u = t % P; return u <= s.p ? s.c - s.a * cs((180 * u) / s.p) : s.c + s.a * cs((180 * (u - s.p)) / s.q); }, L = s.c + s.a / 2; let n = 0; for (let t = P; t <= 60 * s.N; t += P) n++; return [n, nci((t) => Math.abs(V(t) - L) < 1e-7, 1, 1), yakin(sure((t) => V(t) >= L, 0, P, 300000), 2)]; },
  (s) => { const f = (t) => s.A * sn(s.w * t), var1 = (t) => Math.abs(f(t) - s.A / 2) < 1e-7; return [nci((t) => Math.abs(f(t)) < 1e-7 && cs(s.w * t) > 0, 1, 1), nci(var1, 1, 1), nci(var1, s.n, 1)]; },
];
S["yazili-mat-11-trig-surec"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
