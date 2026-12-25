// Matematik · karışım kapları, dönme dolap, yarı ömür (questions/matematik-11-karisim-dolap-omur.js) için bağımsız
// çözümler: karışımlarda tuz/şeker ve suyu ayrı ayrı izleyerek (eklenecek suyu litre litre deneyerek); dönme dolapta
// kabinin konumunu açıyla koordinat olarak hesaplayıp yüksekliği okuyarak, yüksekte kalma süresini dakikayı küçük adımlara
// bölüp sayarak; yarı ömür ve katlanmayı dönem dönem bölüp çarparak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-10-karisim-kap"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const tuz = (s.A * s.p) / 100 + (s.B * s.q) / 100; return yuv((tuz / (s.A + s.B)) * 100); }
  if (kk === 2) { const seker = (s.A * s.p) / 100; return yuv((seker / (s.A + s.W)) * 100); }
  if (kk === 3) { const tuz = (s.A * s.p) / 100; for (let w = 0; w <= 500; w += 0.5) if (Math.abs((tuz / (s.A + w)) * 100 - s.r) < 1e-9) return w; return NaN; }
  if (kk === 4) return yuv((s.A * s.p) / 100);
  const tuz = (s.A * s.p) / 100; return yuv((tuz / (s.A - s.E)) * 100);
};
// kabin: merkez (0, c); en altta açı 0; θ kadar dönünce konum (r sin θ, c − r cos θ)
const yukseklik = (r, c, derece) => { const t = (derece * Math.PI) / 180; return c - r * Math.cos(t); };
S["mat-11-donme-dolap"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(yukseklik(s.r, s.c, s.a));
  if (kk === 2) return yuv(yukseklik(s.r, s.c, (360 * s.t) / s.T));
  if (kk === 3) { let en = -Infinity, ea = Infinity; for (let d = 0; d < 360; d += 0.5) { const h = yukseklik(s.r, s.c, d); en = Math.max(en, h); ea = Math.min(ea, h); } return yuv((en - ea) / 2); }
  if (kk === 4) { const N = 36000; let say = 0; for (let i = 0; i < N; i++) if (yukseklik(s.r, s.c, (360 * (i + 0.5)) / N) > s.c + s.r / 2) say++; return yuv((say / N) * s.T); }
  return yuv((2 * 3 * s.r) / s.T); // π = 3
};
S["mat-11-yari-omur"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let m = s.m0; for (let t = 0; t < s.n * s.h; t += s.h) m /= 2; return yuv(m); }
  if (kk === 2) { let m = s.m0, t = 0; while (m > s.m + 1e-9) { m /= 2; t += s.h; } return t; }
  if (kk === 3) { for (let h = 1; h <= 100; h++) { let m = s.m0, t = 0; while (t < 2 * s.h) { m /= 2; t += h; } if (t === 2 * s.h && Math.abs(m - s.m0 / 4) < 1e-9) return h; } return NaN; }
  if (kk === 4) { let N = s.N0; for (let t = 0; t < s.n * s.d; t += s.d) N *= 2; return N; }
  let v = 1, t = 0; while (v < s.k) { v *= 2; t += s.d; } return t;
};
module.exports = S;
