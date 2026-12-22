// Matematik · 9-10. sınıf fonksiyon okuma ve zar tablosu (questions/matematik-10-tablo-grafik.js) için bağımsız çözümler:
// grafiği parça parça doğrusal fonksiyon olarak kurup değerleri, sıfırları (ince tarama) ve uç değerleri bularak; iki zarın
// 36 sonucunu tek tek sayarak.
"use strict";
const S = {};
const XS = [-3, -1, 1, 2, 4];
const f = (s) => { const ys = [s.p1, s.p2, s.p3, s.p4, s.p5]; return (x) => { for (let i = 1; i < XS.length; i++) if (x <= XS[i] + 1e-12) return ys[i - 1] + ((ys[i] - ys[i - 1]) * (x - XS[i - 1])) / (XS[i] - XS[i - 1]); return ys[4]; }; };
S["mat-9-fonksiyon-okuma"] = (s) => {
  const kk = s.kurgu || 1, F = f(s);
  if (kk === 1) return F(-1) + F(2);
  if (kk === 2) { let n = 0, onceki = F(-3); for (let x = -3 + 1e-3; x <= 4 + 1e-9; x += 1e-3) { const y = F(x); if (Math.sign(y) !== Math.sign(onceki) && Math.sign(y) !== 0) n++; onceki = y; } return n; }
  let mx = -Infinity, mn = Infinity; for (let x = -3; x <= 4 + 1e-9; x += 1e-3) { mx = Math.max(mx, F(x)); mn = Math.min(mn, F(x)); }
  if (kk === 3) return Math.round(mx * 1e6) / 1e6;
  if (kk === 4) return Math.round((mx - mn) * 1e6) / 1e6;
  return F(0);
};
const zarlar = () => { const z = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) z.push([i, j]); return z; };
S["mat-10-zar-tablosu"] = (s) => {
  const kk = s.kurgu || 1, Z = zarlar();
  if (kk === 1) return Z.filter(([i, j]) => i + j === s.s).length / 36;
  if (kk === 2) return Z.filter(([i, j]) => i + j >= s.s).length / 36;
  if (kk === 3) return Z.filter(([i, j]) => Math.abs(i - j) === s.d).length / 36;
  if (kk === 4) return Z.filter(([i, j]) => (i + j) % s.m === 0).length / 36;
  const satir = Z.filter(([i]) => i === s.k); return satir.filter(([i, j]) => i + j >= s.s).length / satir.length;
};
module.exports = S;
