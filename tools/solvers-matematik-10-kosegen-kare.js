// Matematik · 10. sınıf köşegenlerle alan, köşegen sayma ve kare sayma (questions/matematik-10-kosegen-kare.js) için
// bağımsız çözümler: dörtgeni köşe koordinatlarıyla kurup alanı ayakkabı bağı formülüyle; köşegenleri ve iç kesişimleri
// köşe çiftlerini ve doğru parçası kesişimlerini tek tek sayarak; kare ve dikdörtgenleri ızgara çizgilerini tarayarak bulur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const alan = (P) => { let t = 0; for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length]; t += a * d - c * b; } return Math.abs(t) / 2; };
const dortgen = (v1, v2, u1, u2, aci) => { const a = (aci * Math.PI) / 180; return [[-v1, 0], [u1 * Math.cos(a), u1 * Math.sin(a)], [v2, 0], [-u2 * Math.cos(a), -u2 * Math.sin(a)]]; };
S["mat-10-kosegen-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(alan(dortgen(s.p, s.p, s.q, s.e - s.q, 90)));
  if (kk === 2) { const q = Math.sqrt(s.s * s.s - s.p * s.p); return yuv(alan(dortgen(s.p, s.p, q, q, 90))); }
  if (kk === 3) return yuv(alan(dortgen(s.a1, s.e - s.a1, s.b1, s.f - s.b1, 30)));
  if (kk === 4) return yuv(alan(dortgen(s.d / 2, s.d / 2, s.d / 2, s.d / 2, 90)));
  for (let f = 0.5; f <= 100; f += 0.5) if (Math.abs(alan(dortgen(s.e / 2, s.e / 2, f / 2, f / 2, 90)) - s.A) < 1e-9) return f;
  return NaN;
};
const kesisir = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
S["mat-10-kosegen-sayma"] = (s) => {
  const kk = s.kurgu || 1, n = s.n, kom = (i, j) => (j - i + n) % n === 1 || (i - j + n) % n === 1;
  const kos = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!kom(i, j)) kos.push([i, j]);
  if (kk === 1) return kos.length;
  if (kk === 2) return kos.filter(([i]) => i === 0).length;
  if (kk === 3) { for (let m = 4; m <= 40; m++) if ((m * (m - 3)) / 2 === s.D) return m; return NaN; }
  if (kk === 4) return kos.filter(([i]) => i === 0).length + 1;
  const P = Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n + 0.1), Math.sin((2 * Math.PI * i) / n + 0.1)]);
  let c = 0; for (let a = 0; a < kos.length; a++) for (let b = a + 1; b < kos.length; b++) { const [i, j] = kos[a], [k, l] = kos[b]; if (new Set([i, j, k, l]).size === 4 && kesisir(P[i], P[j], P[k], P[l])) c++; }
  return c;
};
const say = (m, n, kosul) => { let c = 0; for (let x1 = 0; x1 <= n; x1++) for (let x2 = x1 + 1; x2 <= n; x2++) for (let y1 = 0; y1 <= m; y1++) for (let y2 = y1 + 1; y2 <= m; y2++) if (kosul(x2 - x1, y2 - y1)) c++; return c; };
S["mat-10-kare-sayma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return say(s.n, s.n, (w, h) => w === h);
  if (kk === 2) return say(s.m, s.n, () => true);
  if (kk === 3) return say(s.n, s.n, (w, h) => w === 2 && h === 2);
  if (kk === 4) return say(s.m, s.n, (w, h) => w === h);
  return say(s.n, s.n, (w, h) => w !== h);
};
module.exports = S;
