// questions/fizik-elektrik-aile104.js için bağımsız çözümler (tools/iskelet.js, 2026-12-14): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- 10 elektrik: ölçer okumalarından bilinmeyen direnç (her kurgu: önce R_x'in gerilimi ve akımı, sonra R_x, R_eş, P) ----
const olcer = (s) => {
  let Vx, Ix, E, I;
  if (s.kurgu === 1) { I = s.I; Vx = s.Vx; Ix = I; E = I * s.R1 + Vx; }
  else if (s.kurgu === 2) { Vx = s.I1 * s.R1; Ix = s.I - s.I1; I = s.I; E = Vx; }
  else if (s.kurgu === 3) { I = s.V1 / s.R1; Vx = s.E - s.V1; Ix = I; E = s.E; }
  else if (s.kurgu === 4) { const Vp = s.I1 * s.R1; I = s.I1 + Vp / s.R2; Vx = s.Vx; Ix = I; E = Vx + Vp; }
  else { I = s.I; const Vp = s.E - I * s.R1; Vx = Vp; Ix = I - Vp / s.R2; E = s.E; }
  return { Rx: Vx / Ix, Re: E / I, Px: Vx * Ix };
};
S["yazili-elektrik-olcer-okumasi-bilinmeyen-direnc"] = { parts: {
  0: (s) => olcer(s).Rx,
  1: (s) => olcer(s).Re,
  2: (s) => olcer(s).Px,
} };

S["yazili-kaldirma-sac-tekne"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

// ---- 10 elektrik: etiketli lambalar normal yansın diye gereken direnç (lamba direnci R = V²/P'den devre çözümü) ----
const lamba = (s) => {
  const Rl = (V, P) => V * V / P, In = (V, P) => Math.sqrt(P / Rl(V, P));
  let I, Rn, PR;
  if (s.kurgu === 1) { I = In(s.V0, s.P0); Rn = s.E / I - Rl(s.V0, s.P0); }
  else if (s.kurgu === 2) { I = In(s.V0, s.P0); Rn = s.E / I - 2 * Rl(s.V0, s.P0); }
  else if (s.kurgu === 3) { const i1 = In(s.V0, s.P0); I = 2 * i1; Rn = s.E / I - Rl(s.V0, s.P0) / 2; }
  else if (s.kurgu === 4) { I = In(s.V0, s.PK); const VL = s.E - I * Rl(s.V0, s.PK), IR = I - VL / Rl(s.V0, s.PL); Rn = VL / IR; PR = VL * IR; }
  else { I = In(s.V0, s.P1); const Rp = Rl(s.V0, s.P2) / 2; Rn = s.E / I - Rl(s.V0, s.P1) - Rp; }
  if (PR === undefined) PR = I * I * Rn;
  return { I, Rn, PR };
};
S["yazili-elektrik-etiketli-lamba-on-direnc"] = { parts: {
  0: (s) => lamba(s).I,
  1: (s) => lamba(s).Rn,
  2: (s) => lamba(s).PR,
} };

module.exports = S;
