// Matematik · 9. sınıf katı cisimler (açık uçlu) için bağımsız çözücüler: yüzleri tek tek sayar, suyu litre litre
// biriktirir, merdiveni birim küplerle kurup açıkta kalan yüzleri sayar.
const S = {};
  const yuzey = (x, y, z) => { let t = 0; for (const [p, q] of [[x, y], [x, z], [y, z]]) t += 2 * p * q; return t; };
  const merdiven = (n, w) => {
    const dolu = new Set(); const k = (a, b, c) => a + "," + b + "," + c;
    for (let i = 0; i < n; i++) for (let h = 0; h <= i; h++) for (let z = 0; z < w; z++) dolu.add(k(i, h, z));
    let ac = 0, ust = 0, on = 0;
    for (const key of dolu) { const [a, b, c] = key.split(",").map(Number);
      for (const [da, db, dc] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]) if (!dolu.has(k(a+da, b+db, c+dc))) { ac++; if (db === 1) ust++; if (da === -1) on++; } }
    return { V: dolu.size, A: ac, ust, on };
  };
  const coz = (s) => {
    switch (s.kurgu || 1) {
      case 1: { const A = yuzey(s.a, s.b, s.h), V = s.a * s.b * s.h, K = (2 * s.a + 2 * s.b) * (s.h + 2 * s.b); return [() => A, () => V, () => K, () => K - A]; }
      case 2: { const V = s.a * s.b * s.d, L = Math.round(V * 1000); let su = 0, dk = 0; while (su < L) { su += s.q; dk++; }
        const hs = Math.round((s.q * s.t) / 1000 / (s.a * s.b) * 100 * 1000) / 1000; const duvar = 2 * s.a * s.d + 2 * s.b * s.d;
        return [() => V, () => dk, () => hs, () => Math.round((duvar + s.a * s.b) * 1000) / 1000]; }
      case 3: { const C = 2 * 3 * s.r, tur1 = C * s.L, duvar = s.W * 100 * s.H * 100; let tur = 0, boyali = 0; while (boyali < duvar - 1e-9) { boyali += tur1; tur++; }
        return [() => tur1, () => C, () => tur, () => C * 2 * s.L]; }
      case 4: { const m = merdiven(s.n, s.w); return [() => m.V, () => m.A, () => s.n * s.n * s.w - m.V, () => m.ust + m.on]; }
      case 5: { const a = s.a, b = s.b, c = Math.sqrt(a * a + b * b), wd = s.w * 10; return [() => c, () => (a * b / 2) * wd, () => c * wd, () => a * b]; }
    }
  };
  S["yazili-mat-9-kati-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
