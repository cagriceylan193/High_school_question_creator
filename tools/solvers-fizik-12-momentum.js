// Bağımsız çözümler: questions/fizik-12-momentum.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
void g;

// ---- Aile m12b-km-hizi: kütle merkezinin konumu t = 0 ve t = 1 s'de ölçülür; hız bu farktır (formül kopyalanmaz) ----
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
const vKM = (cisimler) => { // cisimler: [{m, v}] (işaretli hız); KM konumu t = 0 ve 1 s'de
  const M = cisimler.reduce((a, c) => a + c.m, 0), pos = (t) => cisimler.reduce((a, c) => a + c.m * ((c.x0 || 0) + c.v * t), 0) / M;
  return pos(1) - pos(0);
};
S["fiz12-momentum-km-hizi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return Math.abs(vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: s.v2 }, { m: s.m3, v: -s.v3 }]));
  if (k === 2) return vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: s.u }]);
  return Math.abs(vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: -s.u }]));
};
S["fiz12-momentum-km-hizi-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((u) => vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: -u }]) - s.vk, 0, 100) ;
  if (k === 2) return kok((u) => s.vk - vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: u }]), 0, 100);
  if (k === 3) return kok((m2) => s.vk - vKM([{ m: s.m1, v: s.v1 }, { m: m2, v: -s.u }]), 0.001, 1000);
  if (k === 4) return kok((u) => vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: -u }]), 0, 100);
  return kok((v1) => s.vk - vKM([{ m: s.m1, v: v1 }, { m: s.m2, v: s.v2 }, { m: s.m3, v: -s.v3 }]), 0, 100);
};
S["fiz12-momentum-km-patlama-zor"] = (s) => {
  // ayrılma sonrası ikinci parçanın hızı momentum toplamından; sonra iki parçanın konumu t s boyunca ilerletilir
  const v2 = kok((u) => (s.m1 + s.m2) * s.v0 - (s.m1 * s.v1 + s.m2 * u), -100, 100) * 1;
  const x1 = s.v1 * s.t, x2 = v2 * s.t;
  if (s.kurgu === 4) { const xk = (s.m1 * x1 + s.m2 * x2) / (s.m1 + s.m2); return Math.abs(x2 - xk); }
  return Math.abs(x1 - x2);
};
// Açık uçlu: parça başına bağımsız çözüm (momentum toplamı, kök arama, konum farkı)
const kmV2 = (s) => kok((u) => (s.m1 * s.v1 + s.m2 * u) - (s.m1 + s.m2) * s.v0, -100, 100);
S["fiz12-momentum-km-hizi-acik"] = {
  parts: {
    0: (s) => s.m1 * s.v0 + s.m2 * s.v0,
    1: (s) => kmV2(s),
    2: (s) => Math.abs(s.v1 * s.t - kmV2(s) * s.t),
  },
};

// ---- Aile m12b-acisal-ip: noktasal cisim; açısal momentum konum ve hız vektörlerinin çapraz çarpımından ----
const L2 = (m, r, v, th) => { const x = r * Math.cos(th), y = r * Math.sin(th), vx = -v * Math.sin(th), vy = v * Math.cos(th); return m * (x * vy - y * vx); };
S["fiz12-momentum-acisal-mvr-kolay"] = (s) => Math.abs(L2(s.m, s.r, s.v, 0.61));
S["fiz12-momentum-acisal-mvr-ters-orta"] = (s) => {
  const f = (m, r, v) => Math.abs(L2(m, r, v, 0.61));
  if (s.kurgu === 3) return kok((r) => f(s.m, r, s.v) - s.L, 0.001, 100);
  if (s.kurgu === 4) return kok((m) => f(m, s.r, s.v) - s.L, 0.001, 1000);
  return kok((v) => f(s.m, s.r, v) - s.L, 0.001, 1000);
};
// Dönme: nokta kütle için L = m·v·r, katı cisim + nokta kütle için L = I·ω; son hal L eşitliğinden kök aramayla bulunur.
const vSon = (s) => kok((v) => Math.abs(L2(s.m, s.r2, v, 0.61)) - Math.abs(L2(s.m, s.r1, s.v1, 0.61)), 0.001, 1000);
const Idis = (M, R) => 0.5 * M * R * R;
const platSon = (s) => { const I1 = Idis(s.M, s.R) + s.m * s.R * s.R, I2 = Idis(s.M, s.R) + s.m * s.r2 * s.r2; return { I1, I2, w2: kok((w) => I2 * w - I1 * s.w1, 0, 100) }; };
const tabSon = (s) => { const I1 = s.I0 + 2 * s.m * s.r1 * s.r1, I2 = s.I0 + 2 * s.m * s.r2 * s.r2; return { I1, I2, w2: kok((w) => I2 * w - I1 * s.w1, 0, 100) }; };
S["fiz12-momentum-acisal-ip-kisalt-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return platSon(s).w2;
  if (k === 5) { const r = tabSon(s); return 0.5 * r.I2 * r.w2 * r.w2 - 0.5 * r.I1 * s.w1 * s.w1; }
  const v2 = vSon(s);
  if (k === 3) return s.m * v2 * v2 / s.r2; // gerilme
  return 0.5 * s.m * v2 * v2 - 0.5 * s.m * s.v1 * s.v1; // k1, k2: iş
};
S["fiz12-momentum-acisal-ip-acik"] = {
  parts: {
    0: (s) => { const k = s.kurgu; if (k === 4) { const r = platSon(s); return r.I1 * s.w1; } if (k === 5) return tabSon(s).I1; return (k === 3 ? 2 : 1) * Math.abs(L2(s.m, s.r1, s.v1, 0.61)); },
    1: (s) => { const k = s.kurgu; if (k === 4) return platSon(s).I2; if (k === 5) { const r = tabSon(s); return r.I1 * s.w1; } return vSon(s); },
    2: (s) => { const k = s.kurgu; if (k === 4) return platSon(s).w2; if (k === 5) return tabSon(s).w2; const v = vSon(s); if (k === 1) return s.m * s.v1 * s.v1 / s.r1; if (k === 2) return 0.5 * s.m * v * v - 0.5 * s.m * s.v1 * s.v1; return s.m * (v * v - s.v1 * s.v1); },
    3: (s) => { const k = s.kurgu; if (k === 4) { const r = platSon(s); return 0.5 * r.I2 * r.w2 * r.w2 - 0.5 * r.I1 * s.w1 * s.w1; } if (k === 5) { const r = tabSon(s); return 0.5 * r.I2 * r.w2 * r.w2 - 0.5 * r.I1 * s.w1 * s.w1; } const v = vSon(s); return s.m * v * v / s.r2; },
  },
};

// ---- Aile m12b-egik-itme: hız vektörü yüzeye paralel / dik bileşenlere ayrılır, sekme benzetilir (e = 1: esnek) ----
const SC = { 30: [0.5, Math.sqrt(3) / 2], 37: [0.6, 0.8], 53: [0.8, 0.6] }; // açı → [sin, cos]
const sekme = (m, v, aci, e) => { // yüzey x ekseni; gelen hız (v cos, −v sin); dönüş (v cos, +e·v sin)
  const [sn, cs] = SC[aci], vi = { x: v * cs, y: -v * sn }, vo = { x: vi.x, y: -e * vi.y };
  return { dp: { x: m * (vo.x - vi.x), y: m * (vo.y - vi.y) }, vo };
};
const egikAci = (s) => [30, 37, 53][s.i - 1];
S["fiz12-momentum-egik-itme-kolay"] = (s) => { const r = sekme(s.m, s.v, egikAci(s), 1); return Math.hypot(r.dp.x, r.dp.y); };
S["fiz12-momentum-egik-itme-ters-orta"] = (s) => {
  const aci = egikAci(s);
  if (s.kurgu === 5) { // temas süresi (ms): F·Δt = |Δp|
    const dp = Math.hypot(...Object.values(sekme(s.m, s.v, aci, 1).dp)); return dp / s.F * 1000;
  }
  const Dt = s.dt / 1000; // hız: kök arama, |Δp(v)| = F·Δt
  return kok((v) => Math.hypot(sekme(s.m, v, aci, 1).dp.x, sekme(s.m, v, aci, 1).dp.y) - s.F * Dt, 0.001, 1000);
};
S["fiz12-momentum-egik-itme-sekme-zor"] = (s) => {
  // vektör benzetimi: paralel bileşen sabit, dik bileşen e katı ve ters; F = |Δp| / Δt
  const r = sekme(s.m, s.v, egikAci(s), s.e);
  return Math.hypot(r.dp.x, r.dp.y) / (s.dt / 1000);
};
const egikAci2 = (s) => [37, 53][s.i - 1];
S["fiz12-momentum-egik-itme-acik"] = {
  parts: {
    0: (s) => Math.abs(sekme(s.m, s.v, egikAci2(s), s.e).vo.y) / s.e,
    1: (s) => { const r = sekme(s.m, s.v, egikAci2(s), s.e); return Math.hypot(r.dp.x, r.dp.y); },
    2: (s) => { const r = sekme(s.m, s.v, egikAci2(s), s.e); return Math.hypot(r.dp.x, r.dp.y) / (s.dt / 1000); },
    3: (s) => { const r = sekme(s.m, s.v, egikAci2(s), s.e); return Math.hypot(r.vo.x, r.vo.y); },
  },
};

module.exports = S;
