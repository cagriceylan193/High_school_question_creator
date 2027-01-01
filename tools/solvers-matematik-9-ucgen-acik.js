// Matematik · 9. sınıf üçgende açılar ve açı-kenar ilişkileri (açık uçlu) için bağımsız çözücüler: olası üçüncü
// kenarları tek tek tarar; üçgeni koordinat düzlemine kurup açıları ve kenarları ölçerek karşılaştırır.
const S = {};
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const r = (d) => (d * Math.PI) / 180;
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const aci = (P, O, Q) => (Math.acos(((P[0] - O[0]) * (Q[0] - O[0]) + (P[1] - O[1]) * (Q[1] - O[1])) / (uz(P, O) * uz(Q, O))) * 180) / Math.PI;
// A'da a, B'de b açılı üçgen: A = (0,0), B = (1,0)
const kur = (a, b) => { const c = 180 - a - b, t = Math.sin(r(b)) / Math.sin(r(c)); return { A: [0, 0], B: [1, 0], C: [t * Math.cos(r(a)), t * Math.sin(r(a))] }; };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const a = s.a, b = s.a + s.d, olur = []; for (let c = 1; c < 200; c++) if (a + b > c && a + c > b && b + c > a) olur.push(c);
    return [() => olur.length, () => a + b + Math.min(...olur), () => Math.max(...olur), () => olur.filter((c) => c % 2 === 0).length];
  }
  if (k === 2) {
    const T = kur(s.al, s.be), g = aci(T.A, T.C, T.B), kenar = [[uz(T.B, T.C), s.al], [uz(T.A, T.C), s.be], [uz(T.A, T.B), g]].sort((x, y) => x[0] - y[0]);
    return [() => yuv(g), () => yuv(kenar[2][1]), () => yuv(180 - aci(T.B, T.A, T.C)), () => yuv(kenar[0][1])];
  }
  if (k === 3) {
    const T = kur(s.x, s.y), D = [T.C[0] + (T.C[0] - T.B[0]), T.C[1] + (T.C[1] - T.B[1])];
    const dis = (O, P, Q) => 180 - aci(P, O, Q);
    return [() => yuv(aci(T.A, T.C, T.B)), () => yuv(aci(T.A, T.C, D)), () => yuv(dis(T.A, T.B, T.C)), () => yuv(dis(T.A, T.B, T.C) + dis(T.B, T.A, T.C) + dis(T.C, T.A, T.B))];
  }
  if (k === 4) {
    const A = [0, 0], B = [s.L * Math.cos(r(90 + s.t / 2)), -s.L * Math.sin(r(90 + s.t / 2))], C = [s.L * Math.cos(r(90 - s.t / 2)), -s.L * Math.sin(r(90 - s.t / 2))];
    let enCok = 0; for (let x = 1; x < 100; x++) if (x < 2 * s.L) enCok = x;
    return [() => yuv(aci(A, B, C)), () => yuv(180 - aci(A, C, B)), () => enCok, () => (uz(B, C) < s.L ? 1 : 2)];
  }
  let kk = 0; for (let x = 1; x <= 180; x++) if ((s.p + s.q + s.r) * x === 180) kk = x;
  const A = s.p * kk, C = s.r * kk;
  return [() => A, () => Math.max(A, s.q * kk, C), () => 180 - C, () => (C > 90 ? 3 : C === 90 ? 2 : 1)];
};
S["yazili-mat-9-ucgen-aci-kenar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
