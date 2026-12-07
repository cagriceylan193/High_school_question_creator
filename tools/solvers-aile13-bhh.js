// questions/fizik-aile13-bhh.js için bağımsız çözümler (K14 parti 10, aile-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler. Hesaplarda π = 3 (şablonla aynı kabul).
"use strict";
const S = {};

// ---- fiz12-bhh-sarkac-acik ----
// Etkin ivme kuvvetlerden: bobin üzerine ağırlık + (asansörde) eylemsizlik kuvveti; T = 2·3·√(L/g_etkin), v_maks = ω·A (ω = 2·3/T).
function sarkacG(s) {
  if (s.kurgu === 2) return s.sw === 0 ? 1.6 : 3.6;
  if (s.kurgu === 3) { const m = 1; return (m * 10 + s.sg * m * s.a) / m; }
  return 10;
}
S["fiz12-bhh-sarkac-acik"] = {
  parts: {
    0: (s) => 2 * 3 * Math.sqrt(s.L / sarkacG(s)),
    1: (s) => s.t / (2 * 3 * Math.sqrt(s.L / sarkacG(s))),
    2: (s) => (2 * 3 / (2 * 3 * Math.sqrt(s.L / sarkacG(s)))) * s.A,
  },
};

// ---- fiz12-bhh-yatay-yay-enerji-acik ----
// Yay–kütle sistemi hız-Verlet ile adım adım ilerletilir (enerji formülü kullanılmaz): başlangıç (x, v) → genlik, en büyük sürat, x konumundaki sürat.
function yaySim(k, m, x0, v0, xs) {
  const dt = 2e-5; let x = x0, v = v0, a = -k * x / m, vmax = Math.abs(v), amp = Math.abs(x), vAtX = NaN, prev = Math.abs(x);
  const E0 = 0.5 * m * v0 * v0 + 0.5 * k * x0 * x0, Tq = 2 * Math.PI * Math.sqrt(m / k);
  for (let t = 0; t < 1.3 * Tq; t += dt) {
    x += v * dt + 0.5 * a * dt * dt; const an = -k * x / m; v += 0.5 * (a + an) * dt; a = an;
    vmax = Math.max(vmax, Math.abs(v)); amp = Math.max(amp, Math.abs(x));
    const cur = Math.abs(x);
    if (Number.isNaN(vAtX) && xs !== undefined && ((prev > xs && cur <= xs) || (prev < xs && cur >= xs))) vAtX = Math.abs(v);
    prev = cur;
  }
  return { E0, amp, vmax, vAtX };
}
function yayKurgu(s) {
  const xs = s.x / 100, A = s.A / 100;
  if (s.kurgu === 2) return { k: s.k, m: s.m, r: yaySim(s.k, s.m, xs, s.v1, xs) };
  if (s.kurgu === 3) { const k = 2 * s.E / (A * A); return { k, m: s.m, r: yaySim(k, s.m, -A, 0, xs) }; }
  if (s.kurgu === 4) return { k: s.k, m: s.m, r: yaySim(s.k, s.m, 0, s.vm, xs) };
  const k = s.kurgu === 5 ? s.ka + s.kb : s.k;
  return { k, m: s.m, r: yaySim(k, s.m, A, 0, xs) };
}
S["fiz12-bhh-yatay-yay-enerji-acik"] = {
  parts: {
    0: (s) => { const o = yayKurgu(s); return s.kurgu === 3 ? o.k : o.r.E0; },
    1: (s) => { const o = yayKurgu(s); return s.kurgu === 2 || s.kurgu === 4 ? o.r.amp * 100 : o.r.vmax; },
    2: (s) => { const o = yayKurgu(s); return s.kurgu === 2 ? o.r.vmax : o.r.vAtX; },
  },
};

// ---- fiz12-bhh-xt-denklem-acik ----
// x(t) = A·cos/sin(ωt) sonlu farklarla türetilir: en büyük |dx/dt| ve |d²x/dt²| örneklenir; T = 2·3/ω (π = 3).
function xtOrnek(s) {
  const f = s.faz === 1 ? Math.sin : Math.cos, N = 4000, T = 2 * Math.PI / s.w, h = T / N;
  let vmax = 0, amax = 0;
  for (let i = 1; i < N; i++) {
    const t = i * h, x0 = s.A * f(s.w * (t - h)), x1 = s.A * f(s.w * t), x2 = s.A * f(s.w * (t + h));
    vmax = Math.max(vmax, Math.abs((x2 - x0) / (2 * h))); amax = Math.max(amax, Math.abs((x2 - 2 * x1 + x0) / (h * h)));
  }
  return { vmax, amax };
}
S["fiz12-bhh-xt-denklem-acik"] = {
  parts: {
    0: (s) => 2 * 3 / s.w,
    1: (s) => xtOrnek(s).vmax,
    2: (s) => xtOrnek(s).amax,
  },
};

module.exports = S;
