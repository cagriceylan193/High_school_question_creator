// FİZİK · elektrostatik (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile11.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;

  // ---------- ortak yardımcılar (Coulomb ailesi: atomik ölçek, yay, ivme, kare) ----------
  const W = (w, s) => w(s, s, s);                          // dilden bağımsız (formül) adım
  // iki noktasal yük + aralarındaki uzaklık; o: {x1, x2, r1, r2, s1, s2, e1, e2, d (uzaklık etiketi), F (soru etiketi), cek (çekim: oklar içe), ok}
  const cift = (f, o) => {
    const s = f.svg(340, 124), y = 62, g = 22;
    s.add(f.yuk(o.x1, y, o.s1, { r: o.r1, et: o.e1, etDy: o.r1 + 14 }), f.yuk(o.x2, y, o.s2, { r: o.r2, et: o.e2, etDy: o.r2 + 14 }), f.dimH(o.x1, o.x2, 26, o.d, false, true));
    if (o.cek) s.add(f.arrow(o.x1 + o.r1 + 3, y, o.x1 + o.r1 + 3 + g, y, "acc", 7), f.arrow(o.x2 - o.r2 - 3, y, o.x2 - o.r2 - 3 - g, y, "acc", 7));
    else s.add(f.arrow(o.x1 - o.r1 - 3, y, o.x1 - o.r1 - 3 - g, y, "acc", 7), f.arrow(o.x2 + o.r2 + 3, y, o.x2 + o.r2 + 3 + g, y, "acc", 7));
    if (o.F) s.add(f.text((o.x1 + o.x2) / 2, y + 40, o.F, { halo: true }));
    return s;
  };
  // gerçek orantıya yakın yerleşim: uzaklık değeri → piksel aralığı
  const aralik = (r, rmin, rmax) => 100 + (180 * (r - rmin)) / (rmax - rmin);

  // ---------- ISKELET fiz11-coulomb-atomik-kolay (tools/iskelet.js, 2026-12-07): atomik ölçekte Coulomb kuvveti ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz11-coulomb-atomik-kolay", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
      aile: "coulomb-atomik",
      unit: "nN",
      scenarios: [
        { // k1 tek elektronlu iyon: çekirdek (+Ze) ve elektron
          vars: { Z: { values: [1, 2, 3] }, r: { values: [48, 60, 80, 96, 120, 160] } },
          answer: "230400 * Z / (r * r)", decimals: 0, unit: "nN",
          distractors: ["230400 * Z / r", "2304 * Z / (r * r)", "230400 * (Z + 1) / (r * r)", "230400000 * Z / (r * r)"],
          figure: (v, f) => {
            const s = f.svg(340, 200), cx = 110, cy = 106, R = 46 + (30 * (v.r - 48)) / 112, rz = 9 + 2 * v.Z;
            s.add(f.path(`M ${cx + R * Math.cos(0.4)} ${cy - R * Math.sin(0.4)} A ${R} ${R} 0 1 0 ${cx + R * Math.cos(0.4)} ${cy + R * Math.sin(0.4)}`, "thin"), f.yuk(cx, cy, "+", { r: rz, et: "+" + f.n(v.Z) + "e", etDy: rz + 12 }), f.yuk(cx + R, cy, "−", { r: 9, size: 12 }), f.text(cx + R + 26, cy, "−e", { halo: true }),
              f.dimH(cx, cx + R, 24, "r = " + f.n(v.r) + " pm", false, true), f.arrow(cx + R - 6, cy + 22, cx + R - 30, cy + 22, "acc", 7), f.text(cx + R + 34, cy + 24, "F = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Tek elektronlu bir iyonda çekirdeğin yükü +{Z}e, elektronun yükü −e'dir (e = 1,6·10⁻¹⁹ C). Elektron çekirdekten r = {r} pm uzaklıktaki bir noktada bulunduğuna göre çekirdek ile elektron arasındaki elektriksel çekim kuvvetinin büyüklüğü kaç nN'dur? (k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)",
            "In a one-electron ion the charge of the nucleus is +{Z}e and the charge of the electron is −e (e = 1.6·10⁻¹⁹ C). The electron is at a distance r = {r} pm from the nucleus. What is the magnitude of the electric attraction between the nucleus and the electron, in nN? (k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)",
            "In einem Ion mit nur einem Elektron hat der Kern die Ladung +{Z}e und das Elektron die Ladung −e (e = 1,6·10⁻¹⁹ C). Das Elektron ist r = {r} pm vom Kern entfernt. Wie groß ist der Betrag der elektrischen Anziehungskraft zwischen Kern und Elektron in nN? (k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)")),
          steps: X((w) => [
            w("Coulomb yasası: F = k·(Z·e)·e / r²; Z·e = {Z}·1,6·10⁻¹⁹ C ve r = {r}·10⁻¹² m.", "Coulomb's law: F = k·(Z·e)·e / r²; Z·e = {Z}·1.6·10⁻¹⁹ C and r = {r}·10⁻¹² m.", "Coulombsches Gesetz: F = k·(Z·e)·e / r²; Z·e = {Z}·1,6·10⁻¹⁹ C und r = {r}·10⁻¹² m."),
            w("F = 9·10⁹ · {Z}·(1,6·10⁻¹⁹)² / ({r}·10⁻¹²)² = {=230400*Z/(r*r):0}·10⁻⁹ N = {=230400*Z/(r*r):0} nN.", "F = 9·10⁹ · {Z}·(1.6·10⁻¹⁹)² / ({r}·10⁻¹²)² = {=230400*Z/(r*r):0}·10⁻⁹ N = {=230400*Z/(r*r):0} nN.", "F = 9·10⁹ · {Z}·(1,6·10⁻¹⁹)² / ({r}·10⁻¹²)² = {=230400*Z/(r*r):0}·10⁻⁹ N = {=230400*Z/(r*r):0} nN.")]),
        },
        { // k2 iyonik kristal: komşu katyon–anyon
          vars: { z1: { values: [1, 2, 3] }, z2: { values: [1, 2] }, r: { values: [80, 96, 120, 160, 240] } },
          where: "z1 + z2 != z1 * z2",
          answer: "230400 * z1 * z2 / (r * r)", decimals: 0, unit: "nN",
          distractors: ["230400 * (z1 + z2) / (r * r)", "230400 * z1 * z2 / r", "2304 * z1 * z2 / (r * r)", "230400 * z1 * z2 / (r * r) * 2"],
          figure: (v, f) => {
            const s = f.svg(340, 130), y = 72, d = 70 + (30 * (v.r - 80)) / 160, x0 = 170 - d / 2, ra = 14 + 3 * v.z2, rk = 9 + 2 * v.z1;
            s.add(f.yuk(x0 - d, y, "−", { r: ra - 2, cls: "thin" }), f.yuk(x0, y, "+", { r: rk, et: "+" + f.n(v.z1) + "e", etDy: rk + 14 }), f.yuk(x0 + d, y, "−", { r: ra, et: "−" + f.n(v.z2) + "e", etDy: ra + 14 }), f.yuk(x0 + 2 * d, y, "+", { r: rk - 1, cls: "thin" }),
              f.dimH(x0, x0 + d, 22, "r = " + f.n(v.r) + " pm", false, true), f.arrow(x0 + rk + 3, y, x0 + rk + 18, y, "acc", 6), f.arrow(x0 + d - ra - 3, y, x0 + d - ra - 18, y, "acc", 6), f.text(x0 + d / 2, y + 48, "F = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir iyonik kristalde birbirine komşu bir katyonun yükü +{z1}e, bir anyonun yükü −{z2}e'dir (e = 1,6·10⁻¹⁹ C). İyonların merkezleri arasındaki uzaklık {r} pm olduğuna göre iyonların birbirine uyguladığı elektriksel kuvvetin büyüklüğü kaç nN'dur? (k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)",
            "In an ionic crystal, a cation of charge +{z1}e has an anion of charge −{z2}e as a neighbour (e = 1.6·10⁻¹⁹ C). The distance between the centres of the ions is {r} pm. What is the magnitude of the electric force the ions exert on each other, in nN? (k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)",
            "In einem Ionenkristall liegt ein Kation der Ladung +{z1}e neben einem Anion der Ladung −{z2}e (e = 1,6·10⁻¹⁹ C). Der Abstand der Ionenmittelpunkte beträgt {r} pm. Wie groß ist der Betrag der elektrischen Kraft, die die Ionen aufeinander ausüben, in nN? (k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)")),
          steps: X((w) => [
            w("F = k·(z₁e)(z₂e) / r²; z₁e = {z1}·1,6·10⁻¹⁹ C, z₂e = {z2}·1,6·10⁻¹⁹ C, r = {r}·10⁻¹² m.", "F = k·(z₁e)(z₂e) / r²; z₁e = {z1}·1.6·10⁻¹⁹ C, z₂e = {z2}·1.6·10⁻¹⁹ C, r = {r}·10⁻¹² m.", "F = k·(z₁e)(z₂e) / r²; z₁e = {z1}·1,6·10⁻¹⁹ C, z₂e = {z2}·1,6·10⁻¹⁹ C, r = {r}·10⁻¹² m."),
            w("F = 9·10⁹ · {=z1*z2:0}·(1,6·10⁻¹⁹)² / ({r}·10⁻¹²)² = {=230400*z1*z2/(r*r):0} nN.", "F = 9·10⁹ · {=z1*z2:0}·(1.6·10⁻¹⁹)² / ({r}·10⁻¹²)² = {=230400*z1*z2/(r*r):0} nN.", "F = 9·10⁹ · {=z1*z2:0}·(1,6·10⁻¹⁹)² / ({r}·10⁻¹²)² = {=230400*z1*z2/(r*r):0} nN.")]),
        },
        { // k3 çekirdekte iki proton
          vars: { r: { values: [1, 1.2, 1.6, 2, 2.4, 3, 3.2, 4, 4.8, 6] } },
          answer: "230.4 / (r * r)", decimals: 1, unit: "N",
          distractors: ["230.4 / r", "23.04 / (r * r)", "230.4 / (r * r * r)", "460.8 / (r * r)"],
          figure: (v, f) => cift(f, { x1: 70, x2: 70 + 100 + (120 * (v.r - 1)) / 5, r1: 12, r2: 12, s1: "+", s2: "+", e1: "p", e2: "p", d: "r = " + f.n(v.r) + " fm", F: "F = ?", cek: false }),
          text: X((w) => w("Bir atom çekirdeğinde birbirinden r = {r} fm uzaklıkta bulunan iki protonun yükü +e'dir (e = 1,6·10⁻¹⁹ C). Protonların birbirini itme kuvvetinin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C², 1 fm = 10⁻¹⁵ m)",
            "Two protons in an atomic nucleus are r = {r} fm apart; each has charge +e (e = 1.6·10⁻¹⁹ C). What is the magnitude of the repulsive force between the protons, in N? (k = 9·10⁹ N·m²/C², 1 fm = 10⁻¹⁵ m)",
            "In einem Atomkern sind zwei Protonen r = {r} fm voneinander entfernt; jedes trägt die Ladung +e (e = 1,6·10⁻¹⁹ C). Wie groß ist der Betrag der abstoßenden Kraft zwischen den Protonen in N? (k = 9·10⁹ N·m²/C², 1 fm = 10⁻¹⁵ m)")),
          steps: X((w) => [
            w("F = k·e·e / r² ile r = {r}·10⁻¹⁵ m.", "F = k·e·e / r² with r = {r}·10⁻¹⁵ m.", "F = k·e·e / r² mit r = {r}·10⁻¹⁵ m."),
            w("F = 9·10⁹ · (1,6·10⁻¹⁹)² / ({r}·10⁻¹⁵)² = {=230.4/(r*r):1} N.", "F = 9·10⁹ · (1.6·10⁻¹⁹)² / ({r}·10⁻¹⁵)² = {=230.4/(r*r):1} N.", "F = 9·10⁹ · (1,6·10⁻¹⁹)² / ({r}·10⁻¹⁵)² = {=230.4/(r*r):1} N.")]),
        },
        { // k4 α parçacığı ile hedef çekirdek
          vars: { Zt: { values: [10, 20] }, r: { values: [24, 32, 48, 96] } },
          answer: "460.8 * Zt / (r * r)", decimals: 1, unit: "N",
          distractors: ["230.4 * Zt / (r * r)", "460.8 * Zt / r", "460.8 * (Zt + 2) / (r * r)", "460.8 * Zt * Zt / (r * r)"],
          figure: (v, f) => {
            const s = f.svg(340, 124), y = 66, rt = 11 + v.Zt * 0.7, xa = 70, xt = 70 + 100 + (110 * (v.r - 24)) / 72;
            s.add(f.yuk(xa, y, "+", { r: 12, et: "α", etDy: 24 }), f.yuk(xt, y, "+", { r: rt, et: FC(f, "hedef çekirdek", "target nucleus", "Zielkern"), etDy: rt + 14 }), f.dimH(xa, xt, 24, "r = " + f.n(v.r) + " fm", false, true),
              f.arrow(xa - 12, y, xa - 44, y, "acc", 7), f.arrow(xt + rt + 3, y, xt + rt + 25, y, "acc", 7), f.text((xa + xt) / 2, y - 22, "F = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir α parçacığı (yükü +2e), atom numarası {Zt} olan bir hedef atomun çekirdeğine merkezleri arasındaki uzaklık r = {r} fm olacak kadar yaklaşıyor (e = 1,6·10⁻¹⁹ C). İkisi arasındaki itme kuvvetinin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C², 1 fm = 10⁻¹⁵ m)",
            "An α particle (charge +2e) approaches the nucleus of a target atom of atomic number {Zt} until their centres are r = {r} fm apart (e = 1.6·10⁻¹⁹ C). What is the magnitude of the repulsive force between them, in N? (k = 9·10⁹ N·m²/C², 1 fm = 10⁻¹⁵ m)",
            "Ein α-Teilchen (Ladung +2e) nähert sich dem Kern eines Zielatoms mit der Ordnungszahl {Zt}, bis ihre Mittelpunkte r = {r} fm voneinander entfernt sind (e = 1,6·10⁻¹⁹ C). Wie groß ist der Betrag der abstoßenden Kraft zwischen ihnen in N? (k = 9·10⁹ N·m²/C², 1 fm = 10⁻¹⁵ m)")),
          steps: X((w) => [
            w("α parçacığının yükü 2e, hedef çekirdeğin yükü {Zt}e: F = k·(2e)·({Zt}e) / r².", "The α particle has charge 2e and the target nucleus {Zt}e: F = k·(2e)·({Zt}e) / r².", "Das α-Teilchen hat die Ladung 2e, der Zielkern {Zt}e: F = k·(2e)·({Zt}e) / r²."),
            w("F = 9·10⁹ · 2·{Zt}·(1,6·10⁻¹⁹)² / ({r}·10⁻¹⁵)² = {=460.8*Zt/(r*r):1} N.", "F = 9·10⁹ · 2·{Zt}·(1.6·10⁻¹⁹)² / ({r}·10⁻¹⁵)² = {=460.8*Zt/(r*r):1} N.", "F = 9·10⁹ · 2·{Zt}·(1,6·10⁻¹⁹)² / ({r}·10⁻¹⁵)² = {=460.8*Zt/(r*r):1} N.")]),
        },
        { // k5 Bohr yörüngeleri: r_n = n²·r₁
          vars: { n: { values: [2, 3] }, F1: { values: [80, 160, 240, 81, 162, 243] } },
          where: "abs(F1 / n^4 - round(F1 / n^4)) < 0.000001",
          answer: "F1 / n^4", decimals: 0, unit: "nN",
          distractors: ["F1 / n^2", "F1 / n", "F1 * n^2", "F1 / n^3"],
          figure: (v, f) => {
            const s = f.svg(340, 200), cx = 105, cy = 100, r1 = 10, rn = r1 * v.n * v.n;
            s.add(f.yuk(cx, cy, "+", { r: 7, size: 9 }), f.circle(cx, cy, r1, "thin"), f.circle(cx, cy, rn, "thin"), f.circle(cx + r1, cy, 3, "dot"), f.circle(cx, cy - rn, 3.5, "dot"),
              f.text(cx, cy + r1 + 11, "n = 1", { size: 11, halo: true }), f.text(cx + rn + 8, cy + 4, "n = " + f.n(v.n), { a: "start", size: 11, halo: true }),
              f.text(290, 36, "F₁ = " + f.n(v.F1) + " nN", { halo: true }), f.text(290, 66, "Fₙ = ?", { halo: true }));
            return s;
          },
          text: X((w) => w("Hidrojen atomunda elektron, n. yörüngede çekirdekten rₙ = n²·r₁ uzaklıkta dolanır. Elektron n = 1 yörüngesindeyken çekirdek ile elektron arasındaki elektriksel çekim kuvveti {F1} nN olduğuna göre elektron n = {n} yörüngesindeyken bu kuvvet kaç nN olur?",
            "In a hydrogen atom the electron orbits at a distance rₙ = n²·r₁ from the nucleus in the nth orbit. When the electron is in the n = 1 orbit, the electric attraction between nucleus and electron is {F1} nN. What is this force, in nN, when the electron is in the n = {n} orbit?",
            "Im Wasserstoffatom umläuft das Elektron in der n-ten Bahn den Kern im Abstand rₙ = n²·r₁. Befindet sich das Elektron in der Bahn n = 1, beträgt die elektrische Anziehungskraft zwischen Kern und Elektron {F1} nN. Wie groß ist diese Kraft in nN, wenn sich das Elektron in der Bahn n = {n} befindet?")),
          steps: X((w) => [
            w("Yörünge yarıçapı n² katına çıkar: rₙ = {=n*n:0}·r₁. Coulomb kuvveti F ∝ 1/r² olduğundan kuvvet ({=n*n:0})² = {=n^4:0} kat azalır.", "The orbit radius becomes n² times larger: rₙ = {=n*n:0}·r₁. Since F ∝ 1/r², the force decreases by a factor of ({=n*n:0})² = {=n^4:0}.", "Der Bahnradius wird n²-mal so groß: rₙ = {=n*n:0}·r₁. Wegen F ∝ 1/r² sinkt die Kraft auf das ({=n*n:0})² = {=n^4:0}-Fache."),
            w("Fₙ = {F1} / {=n^4:0} = {=F1/n^4:0} nN.", "Fₙ = {F1} / {=n^4:0} = {=F1/n^4:0} nN.", "Fₙ = {F1} / {=n^4:0} = {=F1/n^4:0} nN.")]),
        },
      ],
    });
  }


  // ---------- ISKELET fiz11-coulomb-atomik-orta (tools/iskelet.js, 2026-12-07): atomik ölçekte ters sorular ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz11-coulomb-atomik-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
      aile: "coulomb-atomik",
      unit: "",
      scenarios: [
        { // k1 kuvvetten çekirdek yükü (tek elektronlu iyon)
          vars: { Z: { values: [2, 3, 4, 5] }, r: { values: [48, 60, 80, 96, 120, 160] } },
          answer: "Z", decimals: 0, unit: "",
          distractors: ["Z + 1", "Z - 1", "2 * Z", "2 * Z + 1"],
          figure: (v, f) => {
            const s = f.svg(340, 200), cx = 110, cy = 106, R = 46 + (30 * (v.r - 48)) / 112;
            s.add(f.path(`M ${cx + R * Math.cos(0.4)} ${cy - R * Math.sin(0.4)} A ${R} ${R} 0 1 0 ${cx + R * Math.cos(0.4)} ${cy + R * Math.sin(0.4)}`, "thin"), f.yuk(cx, cy, "+", { r: 16, et: "+Ze", etDy: 28 }), f.yuk(cx + R, cy, "−", { r: 9, size: 12 }), f.text(cx + R + 26, cy, "−e", { halo: true }),
              f.dimH(cx, cx + R, 24, "r = " + f.n(v.r) + " pm", false, true), f.arrow(cx + R - 6, cy + 22, cx + R - 30, cy + 22, "acc", 7), f.text(cx + R + 40, cy + 24, "F = " + f.n(230400 * v.Z / (v.r * v.r)) + " nN", { halo: true }));
            return s;
          },
          text: X((w) => w("Tek elektronlu bir iyonda elektron, çekirdekten r = {r} pm uzaklıktadır ve çekirdek ile elektron arasındaki elektriksel çekim kuvvetinin büyüklüğü {=230400*Z/(r*r):0} nN'dur. Elektronun yükü −e olduğuna göre çekirdeğin yükü +Ze'dir; Z kaçtır? (e = 1,6·10⁻¹⁹ C, k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)",
            "In a one-electron ion the electron is r = {r} pm from the nucleus, and the magnitude of the electric attraction between nucleus and electron is {=230400*Z/(r*r):0} nN. The electron has charge −e, so the nucleus has charge +Ze. What is Z? (e = 1.6·10⁻¹⁹ C, k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)",
            "In einem Ion mit nur einem Elektron ist das Elektron r = {r} pm vom Kern entfernt, und der Betrag der elektrischen Anziehungskraft zwischen Kern und Elektron beträgt {=230400*Z/(r*r):0} nN. Das Elektron hat die Ladung −e, der Kern also +Ze. Wie groß ist Z? (e = 1,6·10⁻¹⁹ C, k = 9·10⁹ N·m²/C², 1 pm = 10⁻¹² m, 1 nN = 10⁻⁹ N)")),
          steps: X((w) => [
            w("F = k·(Z·e)·e / r² ⇒ Z = F·r² / (k·e²).", "F = k·(Z·e)·e / r² ⇒ Z = F·r² / (k·e²).", "F = k·(Z·e)·e / r² ⇒ Z = F·r² / (k·e²)."),
            w("Z = {=230400*Z/(r*r):0}·10⁻⁹ · ({r}·10⁻¹²)² / (9·10⁹ · (1,6·10⁻¹⁹)²) = {Z}.", "Z = {=230400*Z/(r*r):0}·10⁻⁹ · ({r}·10⁻¹²)² / (9·10⁹ · (1.6·10⁻¹⁹)²) = {Z}.", "Z = {=230400*Z/(r*r):0}·10⁻⁹ · ({r}·10⁻¹²)² / (9·10⁹ · (1,6·10⁻¹⁹)²) = {Z}.")]),
        },
        { // k2 iyonik kristal: kuvvetten uzaklık
          vars: { z1: { values: [1, 2, 3] }, z2: { values: [1, 2] }, r: { values: [80, 96, 120, 160, 240] }, F: "230400 * z1 * z2 / (r * r)" },
          where: "z1 + z2 != z1 * z2 and z1 * z2 > 1",
          answer: "r", decimals: 0, unit: "pm",
          distractors: ["230400 * z1 * z2 / F", "sqrt(230400 / F)", "2 * r", "r / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 130), y = 72, d = 100, x0 = 120, ra = 14 + 3 * v.z2, rk = 9 + 2 * v.z1;
            s.add(f.yuk(x0 - d, y, "−", { r: ra - 2, cls: "thin" }), f.yuk(x0, y, "+", { r: rk, et: "+" + f.n(v.z1) + "e", etDy: rk + 14 }), f.yuk(x0 + d, y, "−", { r: ra, et: "−" + f.n(v.z2) + "e", etDy: ra + 14 }), f.yuk(x0 + 2 * d, y, "+", { r: rk - 1, cls: "thin" }),
              f.dimH(x0, x0 + d, 22, "r = ?", false, true), f.arrow(x0 + rk + 3, y, x0 + rk + 18, y, "acc", 6), f.arrow(x0 + d - ra - 3, y, x0 + d - ra - 18, y, "acc", 6), f.text(x0 + d / 2, y + 48, "F = " + f.n(230400 * v.z1 * v.z2 / (v.r * v.r)) + " nN", { halo: true }));
            return s;
          },
          text: X((w) => w("Sofra tuzuna benzer bir kristalde +{z1}e yüklü bir katyon ile hemen yanındaki −{z2}e yüklü anyon, birbirini {=230400*z1*z2/(r*r):0} nN'luk elektriksel kuvvetle çekiyor. Bu iki iyonun merkezleri birbirinden kaç pm uzaktadır? (e = 1,6·10⁻¹⁹ C; Coulomb sabiti 9·10⁹ N·m²/C²; 1 pm = 10⁻¹² m; 1 nN = 10⁻⁹ N)",
            "In a crystal similar to table salt, a cation of charge +{z1}e and the neighbouring anion of charge −{z2}e pull on each other with an electric force of {=230400*z1*z2/(r*r):0} nN. How far apart, in pm, are the centres of these two ions? (e = 1.6·10⁻¹⁹ C; Coulomb constant 9·10⁹ N·m²/C²; 1 pm = 10⁻¹² m; 1 nN = 10⁻⁹ N)",
            "In einem Kristall ähnlich wie Kochsalz ziehen sich ein Kation der Ladung +{z1}e und das benachbarte Anion der Ladung −{z2}e mit einer elektrischen Kraft von {=230400*z1*z2/(r*r):0} nN an. Wie weit sind die Mittelpunkte dieser beiden Ionen in pm voneinander entfernt? (e = 1,6·10⁻¹⁹ C; Coulomb-Konstante 9·10⁹ N·m²/C²; 1 pm = 10⁻¹² m; 1 nN = 10⁻⁹ N)")),
          steps: X((w) => [
            w("F = k·(z₁e)(z₂e) / r² ⇒ r = √( k·z₁z₂·e² / F ).", "F = k·(z₁e)(z₂e) / r² ⇒ r = √( k·z₁z₂·e² / F ).", "F = k·(z₁e)(z₂e) / r² ⇒ r = √( k·z₁z₂·e² / F )."),
            w("r = √( 9·10⁹ · {=z1*z2:0}·(1,6·10⁻¹⁹)² / ({=230400*z1*z2/(r*r):0}·10⁻⁹) ) = {r}·10⁻¹² m = {r} pm.", "r = √( 9·10⁹ · {=z1*z2:0}·(1.6·10⁻¹⁹)² / ({=230400*z1*z2/(r*r):0}·10⁻⁹) ) = {r}·10⁻¹² m = {r} pm.", "r = √( 9·10⁹ · {=z1*z2:0}·(1,6·10⁻¹⁹)² / ({=230400*z1*z2/(r*r):0}·10⁻⁹) ) = {r}·10⁻¹² m = {r} pm.")]),
        },
        { // k3 çekirdekte iki proton: kuvvetten uzaklık
          vars: { r: { values: [1, 1.2, 1.6, 2, 2.4, 3, 3.2, 4, 4.8, 6] }, F: "230.4 / (r * r)" },
          answer: "r", decimals: 1, unit: "fm",
          distractors: ["230.4 / F", "2 * r", "r / 2", "sqrt(460.8 / F)"],
          figure: (v, f) => cift(f, { x1: 70, x2: 230, r1: 12, r2: 12, s1: "+", s2: "+", e1: "p", e2: "p", d: "r = ?", F: "F = " + f.n(230.4 / (v.r * v.r)) + " N", cek: false }),
          text: X((w) => w("Bir helyum çekirdeğinde bulunan iki protonun her biri +e yüklüdür. Bu protonlar arasındaki Coulomb itmesi {=230.4/(r*r):1} N ise merkezleri arasındaki uzaklık kaç fm'dir? (e = 1,6·10⁻¹⁹ C; Coulomb sabiti 9·10⁹ N·m²/C²; 1 fm = 10⁻¹⁵ m)",
            "A helium nucleus contains two protons, each of charge +e. If the Coulomb repulsion between these protons is {=230.4/(r*r):1} N, how far apart, in fm, are their centres? (e = 1.6·10⁻¹⁹ C; Coulomb constant 9·10⁹ N·m²/C²; 1 fm = 10⁻¹⁵ m)",
            "Ein Heliumkern enthält zwei Protonen, jedes mit der Ladung +e. Wie weit sind ihre Mittelpunkte in fm voneinander entfernt, wenn die Coulomb-Abstoßung zwischen ihnen {=230.4/(r*r):1} N beträgt? (e = 1,6·10⁻¹⁹ C; Coulomb-Konstante 9·10⁹ N·m²/C²; 1 fm = 10⁻¹⁵ m)")),
          steps: X((w) => [
            w("F = k·e·e / r² ⇒ r = e·√(k / F).", "F = k·e·e / r² ⇒ r = e·√(k / F).", "F = k·e·e / r² ⇒ r = e·√(k / F)."),
            w("r = 1,6·10⁻¹⁹ · √(9·10⁹ / {=230.4/(r*r):1}) = {r}·10⁻¹⁵ m = {r} fm.", "r = 1.6·10⁻¹⁹ · √(9·10⁹ / {=230.4/(r*r):1}) = {r}·10⁻¹⁵ m = {r} fm.", "r = 1,6·10⁻¹⁹ · √(9·10⁹ / {=230.4/(r*r):1}) = {r}·10⁻¹⁵ m = {r} fm.")]),
        },
        { // k4 α + hedef: kuvvetten atom numarası
          vars: { Zt: { values: [8, 10, 16, 20] }, r: { values: [24, 32, 48, 96] } },
          answer: "Zt", decimals: 0, unit: "",
          distractors: ["2 * Zt", "Zt / 2", "Zt + 2", "Zt - 2"],
          figure: (v, f) => {
            const s = f.svg(340, 124), y = 66, rt = 11 + v.Zt * 0.7, xa = 70, xt = 70 + 100 + (110 * (v.r - 24)) / 72;
            s.add(f.yuk(xa, y, "+", { r: 12, et: "α", etDy: 24 }), f.yuk(xt, y, "+", { r: rt, et: FC(f, "hedef çekirdek", "target nucleus", "Zielkern"), etDy: rt + 14 }), f.dimH(xa, xt, 24, "r = " + f.n(v.r) + " fm", false, true),
              f.arrow(xa - 12, y, xa - 44, y, "acc", 7), f.arrow(xt + rt + 3, y, xt + rt + 25, y, "acc", 7), f.text((xa + xt) / 2, y - 22, "F = " + f.n(460.8 * v.Zt / (v.r * v.r)) + " N", { halo: true }));
            return s;
          },
          text: X((w) => w("Rutherford tipi bir saçılma deneyinde +2e yüklü bir α parçacığı, hedef çekirdeğe en çok r = {r} fm'ye kadar sokuluyor. Bu anda α parçacığına etkiyen elektriksel itmenin {=460.8*Zt/(r*r):1} N olduğu hesaplanıyor. Hedef elementin atom numarası (Z) kaçtır? (e = 1,6·10⁻¹⁹ C; Coulomb sabiti 9·10⁹ N·m²/C²; 1 fm = 10⁻¹⁵ m)",
            "In a Rutherford-type scattering experiment, an α particle of charge +2e gets as close as r = {r} fm to the target nucleus. At that moment the electric repulsion on the α particle is calculated to be {=460.8*Zt/(r*r):1} N. What is the atomic number Z of the target element? (e = 1.6·10⁻¹⁹ C; Coulomb constant 9·10⁹ N·m²/C²; 1 fm = 10⁻¹⁵ m)",
            "In einem Streuversuch nach Rutherford kommt ein α-Teilchen der Ladung +2e dem Zielkern bis auf r = {r} fm nahe. In diesem Augenblick beträgt die berechnete elektrische Abstoßung auf das α-Teilchen {=460.8*Zt/(r*r):1} N. Welche Ordnungszahl Z hat das Zielelement? (e = 1,6·10⁻¹⁹ C; Coulomb-Konstante 9·10⁹ N·m²/C²; 1 fm = 10⁻¹⁵ m)")),
          steps: X((w) => [
            w("F = k·(2e)·(Z·e) / r² ⇒ Z = F·r² / (2·k·e²).", "F = k·(2e)·(Z·e) / r² ⇒ Z = F·r² / (2·k·e²).", "F = k·(2e)·(Z·e) / r² ⇒ Z = F·r² / (2·k·e²)."),
            w("Z = {=460.8*Zt/(r*r):1} · ({r}·10⁻¹⁵)² / (2 · 9·10⁹ · (1,6·10⁻¹⁹)²) = {Zt}.", "Z = {=460.8*Zt/(r*r):1} · ({r}·10⁻¹⁵)² / (2 · 9·10⁹ · (1.6·10⁻¹⁹)²) = {Zt}.", "Z = {=460.8*Zt/(r*r):1} · ({r}·10⁻¹⁵)² / (2 · 9·10⁹ · (1,6·10⁻¹⁹)²) = {Zt}.")]),
        },
        { // k5 Bohr yörüngesi: kuvvet oranından n
          vars: { n: { values: [2, 3] }, F1: { values: [80, 160, 240, 81, 162, 243] } },
          where: "abs(F1 / n^4 - round(F1 / n^4)) < 0.000001",
          answer: "n", decimals: 0, unit: "",
          distractors: ["n * n", "n^4", "n + 1", "n - 1"],
          figure: (v, f) => {
            const s = f.svg(340, 200), cx = 105, cy = 100, r1 = 10, rn = r1 * v.n * v.n;
            s.add(f.yuk(cx, cy, "+", { r: 7, size: 9 }), f.circle(cx, cy, r1, "thin"), f.circle(cx, cy, rn, "thin"), f.circle(cx + r1, cy, 3, "dot"), f.circle(cx, cy - rn, 3.5, "dot"),
              f.text(cx, cy + r1 + 11, "n = 1", { size: 11, halo: true }), f.text(cx + rn + 8, cy + 4, "n = ?", { a: "start", size: 11, halo: true }),
              f.text(290, 36, "F₁ = " + f.n(v.F1) + " nN", { halo: true }), f.text(290, 66, "Fₙ = " + f.n(v.F1 / Math.pow(v.n, 4)) + " nN", { halo: true }));
            return s;
          },
          text: X((w) => w("Hidrojen atomunda elektron, n. yörüngede çekirdekten rₙ = n²·r₁ uzaklıkta dolanır. Elektron n = 1 yörüngesindeyken çekirdek ile elektron arasındaki elektriksel çekim kuvveti {F1} nN'dur. Elektron daha üst bir yörüngeye geçtiğinde bu kuvvet {=F1/n^4:0} nN'a düştüğüne göre elektron kaçıncı yörüngededir?",
            "In a hydrogen atom the electron orbits at a distance rₙ = n²·r₁ from the nucleus in the nth orbit. In the n = 1 orbit the electric attraction between nucleus and electron is {F1} nN. After the electron moves to a higher orbit, this force has dropped to {=F1/n^4:0} nN. Which orbit is the electron in?",
            "Im Wasserstoffatom umläuft das Elektron in der n-ten Bahn den Kern im Abstand rₙ = n²·r₁. In der Bahn n = 1 beträgt die elektrische Anziehungskraft zwischen Kern und Elektron {F1} nN. Nachdem das Elektron in eine höhere Bahn gewechselt ist, ist diese Kraft auf {=F1/n^4:0} nN gesunken. In welcher Bahn befindet sich das Elektron?")),
          steps: X((w) => [
            w("F ∝ 1/r² ve r ∝ n² olduğundan F ∝ 1/n⁴: F₁ / Fₙ = n⁴.", "F ∝ 1/r² and r ∝ n², so F ∝ 1/n⁴: F₁ / Fₙ = n⁴.", "F ∝ 1/r² und r ∝ n², also F ∝ 1/n⁴: F₁ / Fₙ = n⁴."),
            w("n⁴ = {F1} / {=F1/n^4:0} = {=n^4:0} ⇒ n = {n}.", "n⁴ = {F1} / {=F1/n^4:0} = {=n^4:0} ⇒ n = {n}.", "n⁴ = {F1} / {=F1/n^4:0} = {=n^4:0} ⇒ n = {n}.")]),
        },
      ],
    });
  }


  // ---------- yay + Coulomb yardımcı şekilleri ----------
  // yatay zemin: duvar — yay — yüklü cisim (xc) ... sabit yük(ler); o: {xc, ad (cisim yazısı), sg (cisim işareti), yuklar: [{x, sg, et}], dims: [[x1, x2, y, s]], k (yay etiketi)}
  const yayYatay = (f, o) => {
    const s = f.svg(340, 128), yZ = 100, rb = 12;
    s.add(f.zemin("plain", 20, 332, yZ), f.duvar(20, yZ - 56, yZ, -1), f.yayCiz(20, yZ - rb, o.xc - rb, yZ - rb, 9, 7), f.yuk(o.xc, yZ - rb, o.sg, { r: rb }), f.text(o.xc, yZ - 2 * rb - 10, o.ad, { halo: true, size: 12 }));
    for (const q of o.yuklar) s.add(f.yuk(q.x, yZ - rb, q.sg, { r: rb }), f.text(q.x, yZ - 2 * rb - 10, q.et, { halo: true, size: 12 }));
    for (const d of o.dims) s.add(f.dimH(d[0], d[1], d[2], d[3], false, true));
    s.add(f.text((20 + o.xc - rb) / 2, yZ - 2 * rb - 32, o.k, { halo: true, size: 12 }));
    return s;
  };

  // düşey: tavan — yay — (−) cisim, altta yere sabit (+) yük; o: {q1, q2 (etiketler), r (cm: 20–60), rEt, k}
  const yayDusey = (f, o) => {
    const s = f.svg(340, 236), cx = 100, yc = 74, yg = yc + 62 + (66 * (o.r - 20)) / 40;
    s.add(f.tavan(cx - 36, cx + 36, 14), f.yayCiz(cx, 14, cx, yc - 12, 10, 7), f.yuk(cx, yc, "−", { r: 12 }), f.text(cx + 22, yc - 14, o.q1, { a: "start", halo: true, size: 12 }),
      f.text(cx - 14, 44, o.k, { a: "end", halo: true, size: 12 }), f.ground(cx - 70, cx + 70, yg + 12), f.yuk(cx, yg, "+", { r: 12 }), f.text(cx + 22, yg, o.q2, { a: "start", halo: true, size: 12 }),
      f.dimV(cx + 130, yc, yg, o.rEt, false, true));
    return s;
  };
  // yatay: duvara iki paralel yay — cisim ... sabit yük; o: {q1, q2, r, rEt, k}
  const yayParalel = (f, o) => {
    const s = f.svg(340, 134), yZ = 108, xq = 318, px = 70 + (120 * (o.r - 20)) / 40, xc = xq - px, rb = 12;
    s.add(f.zemin("plain", 20, 332, yZ), f.duvar(20, yZ - 70, yZ, -1), f.yayCiz(20, yZ - 38, xc - rb, yZ - 38, 9, 6), f.yayCiz(20, yZ - 14, xc - rb, yZ - 14, 9, 6), f.line(xc - rb, yZ - 38, xc - rb, yZ - 14),
      f.yuk(xc, yZ - 26, "+", { r: rb }), f.text(xc, yZ - 50, o.q1, { halo: true, size: 12 }), f.yuk(xq, yZ - rb, "+", { r: rb }), f.text(xq, yZ - 36, o.q2, { halo: true, size: 12 }),
      f.dimH(xc, xq, 22, o.rEt, false, true), f.text(70, yZ - 56, o.k, { halo: true, size: 12 }));
    return s;
  };
  // yatay: iki yüklü cisim arasında yay (ölçek 4,2 px/cm); o: {q1, q2, r, rEt, L0Et (isteğe bağlı doğal boy etiketi)}
  const yayArasi = (f, o) => {
    const s = f.svg(340, 128), yZ = 100, rb = 12, sc = 4.2, x1 = 40, x2 = 40 + sc * o.r;
    s.add(f.zemin("plain", 20, 332, yZ), f.yuk(x1, yZ - rb, "+", { r: rb }), f.yuk(x2, yZ - rb, "+", { r: rb }), f.yayCiz(x1 + rb, yZ - rb, x2 - rb, yZ - rb, 11, 7),
      f.text(x1, yZ - 2 * rb - 10, o.q1, { halo: true, size: 12 }), f.text(x2, yZ - 2 * rb - 10, o.q2, { halo: true, size: 12 }), f.dimH(x1, x2, 28, o.rEt, false, true));
    return s;
  };

  // ---------- ISKELET fiz11-coulomb-yay-kolay (tools/iskelet.js, 2026-12-07): Coulomb kuvveti ile yay ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const xCm = "9000 * q1 * q2 / (r * r * ky)";            // sıkışma/uzama (cm)
    const tamOn = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    const ST = "{=90*q1*q2/(r*r):2} N";                      // Coulomb kuvveti (çözüm metni)
    QB.add({
      id: "fiz11-coulomb-yay-kolay", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
      aile: "coulomb-yay",
      unit: "cm",
      scenarios: [
        { // k1 yatay masada yaya bağlı cisim, sabit yük iter: sıkışma
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [2, 3, 4, 6] }, r: { values: [20, 30, 40, 60] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: "q1 + q2 != q1 * q2 and " + xCm + " >= 0.5 and " + xCm + " <= 10 and " + tamOn(xCm),
          answer: xCm, decimals: 1, unit: "cm",
          distractors: ["9000 * q1 * q2 / (r * ky)", "90 * q1 * q2 / (r * r * ky)", "9000 * (q1 + q2) / (r * r * ky)", "18000 * q1 * q2 / (r * r * ky)"],
          figure: (v, f) => { const px = 70 + (120 * (v.r - 20)) / 40, xq = 318, xc = xq - px;
            return yayYatay(f, { xc, sg: "+", ad: "+" + f.n(v.q1) + " μC", yuklar: [{ x: xq, sg: "+", et: "+" + f.n(v.q2) + " μC" }], dims: [[xc, xq, 24, "r = " + f.n(v.r) + " cm"]], k: "k = " + f.n(v.ky) + " N/m" }); },
          text: X((w) => w("Sürtünmesiz yatay bir masada, yay sabiti k = {ky} N/m olan bir yayın bir ucu duvara, diğer ucu +{q1} μC yüklü küçük bir cisme bağlıdır. Masaya sabitlenmiş +{q2} μC'luk noktasal bir yük, cisme r = {r} cm uzaklığa getirildiğinde sistem dengede kalıyor. Bu durumda yay kaç cm sıkışmıştır? (k = 9·10⁹ N·m²/C²; cisim noktasal kabul edilecek)",
            "On a frictionless horizontal table, a spring of spring constant k = {ky} N/m has one end attached to a wall and the other end to a small object carrying +{q1} μC. A point charge of +{q2} μC fixed to the table is brought to a distance r = {r} cm from the object, and the system rests in equilibrium. By how many cm is the spring compressed? (k = 9·10⁹ N·m²/C²; treat the object as a point)",
            "Auf einem reibungsfreien waagerechten Tisch ist eine Feder mit der Federkonstante k = {ky} N/m mit einem Ende an einer Wand und mit dem anderen an einem kleinen Körper mit +{q1} μC befestigt. Eine auf dem Tisch festgehaltene Punktladung von +{q2} μC wird bis auf den Abstand r = {r} cm an den Körper herangebracht, und das System bleibt in Ruhe. Um wie viele cm ist die Feder gestaucht? (k = 9·10⁹ N·m²/C²; Körper als Punkt behandeln)")),
          steps: X((w) => [
            w("Denge: yayın kuvveti Coulomb itme kuvvetine eşittir: k·x = F.", "Equilibrium: the spring force equals the Coulomb repulsion: k·x = F.", "Gleichgewicht: Federkraft = Coulomb-Abstoßung: k·x = F."),
            w("F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / k = {=90*q1*q2/(r*r*ky):3} m = {=9000*q1*q2/(r*r*ky):1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / k = {=90*q1*q2/(r*r*ky):3} m = {=9000*q1*q2/(r*r*ky):1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / k = {=90*q1*q2/(r*r*ky):3} m = {=9000*q1*q2/(r*r*ky):1} cm.")]),
        },
        { // k2 düşey: tavandan yay, hafif yüklü cisim, altta zıt yük çeker: uzama
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6, 8] }, r: { values: [20, 30, 40, 60] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: "q1 + q2 != q1 * q2 and " + xCm + " >= 0.5 and " + xCm + " <= 10 and " + tamOn(xCm),
          answer: xCm, decimals: 1, unit: "cm",
          distractors: ["9000 * q1 * q2 / (r * ky)", "90 * q1 * q2 / (r * r * ky)", "9000 * (q1 + q2) / (r * r * ky)", "4500 * q1 * q2 / (r * r * ky)"],
          figure: (v, f) => yayDusey(f, { q1: "−" + f.n(v.q1) + " μC", q2: "+" + f.n(v.q2) + " μC", r: v.r, rEt: "r = " + f.n(v.r) + " cm", k: "k = " + f.n(v.ky) + " N/m" }),
          text: X((w) => w("Bir yalıtkan yay tavana asılmıştır (k = {ky} N/m). Yayın alt ucuna kütlesi ihmal edilebilecek kadar küçük, −{q1} μC yüklü bir cisim bağlanmıştır. Cismin tam altında, r = {r} cm uzaklıkta yere sabitlenmiş +{q2} μC'luk noktasal bir yük bulunuyor ve sistem dengede duruyor. Yay doğal boyuna göre kaç cm uzamıştır? (k = 9·10⁹ N·m²/C²; yay ve ip yalıtkandır)",
            "An insulating spring (k = {ky} N/m) hangs from the ceiling. A −{q1} μC object of negligible mass is attached to its lower end. Directly below it, a point charge of +{q2} μC is fixed to the ground at a distance r = {r} cm, and the system is at rest. By how many cm is the spring stretched beyond its natural length? (k = 9·10⁹ N·m²/C²; the spring is an insulator)",
            "Eine isolierende Feder (k = {ky} N/m) hängt an der Decke. An ihrem unteren Ende ist ein Körper mit −{q1} μC und vernachlässigbarer Masse befestigt. Genau darunter ist im Abstand r = {r} cm eine Punktladung von +{q2} μC am Boden befestigt, und das System ruht. Um wie viele cm ist die Feder gegenüber ihrer Ruhelänge gedehnt? (k = 9·10⁹ N·m²/C²; die Feder ist isolierend)")),
          steps: X((w) => [
            w("Zıt yükler birbirini çeker; cismin kütlesi önemsiz olduğundan yayın kuvveti yalnız Coulomb çekimini dengeler: k·x = F.", "Opposite charges attract; as the mass is negligible, the spring force balances only the Coulomb attraction: k·x = F.", "Ungleichnamige Ladungen ziehen sich an; da die Masse vernachlässigbar ist, hält die Federkraft nur der Coulomb-Anziehung das Gleichgewicht: k·x = F."),
            w("F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / k = {=90*q1*q2/(r*r*ky):3} m = {=9000*q1*q2/(r*r*ky):1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / k = {=90*q1*q2/(r*r*ky):3} m = {=9000*q1*q2/(r*r*ky):1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / k = {=90*q1*q2/(r*r*ky):3} m = {=9000*q1*q2/(r*r*ky):1} cm.")]),
        },
        { // k3 iki özdeş paralel yay
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [2, 3, 4, 6] }, r: { values: [20, 30, 40, 60] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: "q1 + q2 != q1 * q2 and " + tamOn("9000 * q1 * q2 / (r * r * 2 * ky)") + " and 9000 * q1 * q2 / (r * r * 2 * ky) >= 0.5 and 9000 * q1 * q2 / (r * r * 2 * ky) <= 10",
          answer: "9000 * q1 * q2 / (r * r * 2 * ky)", decimals: 1, unit: "cm",
          distractors: [xCm, "2 * " + xCm, "9000 * q1 * q2 / (r * 2 * ky)", "9000 * q1 * q2 / (r * r * 4 * ky)"],
          figure: (v, f) => yayParalel(f, { q1: "+" + f.n(v.q1) + " μC", q2: "+" + f.n(v.q2) + " μC", r: v.r, rEt: "r = " + f.n(v.r) + " cm", k: "k = " + f.n(v.ky) + " N/m" }),
          text: X((w) => w("Sürtünmesiz yatay bir masada, yay sabitleri k = {ky} N/m olan iki özdeş yay, bir uçları duvara, diğer uçları +{q1} μC yüklü küçük bir cisme birbirine paralel olarak bağlanmıştır. Masaya sabitlenmiş +{q2} μC'luk noktasal bir yük, cisme r = {r} cm uzaklığa getirildiğinde sistem dengede kalıyor. Yaylar kaç cm sıkışmıştır? (k = 9·10⁹ N·m²/C²; cisim noktasal kabul edilecek)",
            "On a frictionless horizontal table, two identical springs of spring constant k = {ky} N/m each are attached side by side, with one end on a wall and the other on a small object carrying +{q1} μC. A point charge of +{q2} μC fixed to the table is brought to a distance r = {r} cm from the object, and the system rests in equilibrium. By how many cm are the springs compressed? (k = 9·10⁹ N·m²/C²; treat the object as a point)",
            "Auf einem reibungsfreien waagerechten Tisch sind zwei gleiche Federn mit je der Federkonstante k = {ky} N/m nebeneinander mit einem Ende an einer Wand und mit dem anderen an einem kleinen Körper mit +{q1} μC befestigt. Eine auf dem Tisch festgehaltene Punktladung von +{q2} μC wird bis auf den Abstand r = {r} cm an den Körper herangebracht, und das System ruht. Um wie viele cm sind die Federn gestaucht? (k = 9·10⁹ N·m²/C²; Körper als Punkt behandeln)")),
          steps: X((w) => [
            w("Paralel iki yayın toplam yay sabiti 2k = {=2*ky:0} N/m olur. Denge: 2k·x = F.", "Two parallel springs have a total spring constant 2k = {=2*ky:0} N/m. Equilibrium: 2k·x = F.", "Zwei parallele Federn haben die Gesamtfederkonstante 2k = {=2*ky:0} N/m. Gleichgewicht: 2k·x = F."),
            w("F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / 2k = {=90*q1*q2/(r*r*2*ky):3} m = {=9000*q1*q2/(r*r*2*ky):1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / 2k = {=90*q1*q2/(r*r*2*ky):3} m = {=9000*q1*q2/(r*r*2*ky):1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + ST + "; x = F / 2k = {=90*q1*q2/(r*r*2*ky):3} m = {=9000*q1*q2/(r*r*2*ky):1} cm.")]),
        },
        { // k4 yay iki yüklü cismin arasında: yay sabiti
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6] }, L0: { values: [10, 15, 20, 30] }, r: { values: [20, 30, 40, 60] } },
          where: "r > L0 and r != 2 * L0 and abs(9000 * q1 * q2 / (r * r * (r - L0)) - round(9000 * q1 * q2 / (r * r * (r - L0)))) < 0.000001 and 9000 * q1 * q2 / (r * r * (r - L0)) >= 10 and 9000 * q1 * q2 / (r * r * (r - L0)) <= 600",
          answer: "9000 * q1 * q2 / (r * r * (r - L0))", decimals: 0, unit: "N/m",
          distractors: ["9000 * q1 * q2 / (r * r * L0)", "9000 * q1 * q2 / (r * r * r)", "90 * q1 * q2 / (r * r * (r - L0))", "9000 * q1 * q2 / (r * r * (r + L0))"],
          figure: (v, f) => yayArasi(f, { q1: "+" + f.n(v.q1) + " μC", q2: "+" + f.n(v.q2) + " μC", r: v.r, rEt: "r = " + f.n(v.r) + " cm" }),
          text: X((w) => w("Sürtünmesiz yatay bir masada, yalıtkan bir yayın iki ucuna +{q1} μC ve +{q2} μC yüklü, noktasal kabul edilen iki küçük cisim bağlanmıştır. Yayın doğal boyu {L0} cm'dir. Cisimler serbest bırakıldığında yay uzar ve cisimler, aralarındaki uzaklık r = {r} cm iken durgun kalır. Yayın yay sabiti kaç N/m'dir? (k = 9·10⁹ N·m²/C²)",
            "On a frictionless horizontal table, two small objects treated as points, charged +{q1} μC and +{q2} μC, are attached to the two ends of an insulating spring whose natural length is {L0} cm. When the objects are released, the spring stretches and the objects come to rest with a separation r = {r} cm. What is the spring constant of the spring, in N/m? (k = 9·10⁹ N·m²/C²)",
            "Auf einem reibungsfreien waagerechten Tisch sind zwei kleine, als Punkte behandelte Körper mit +{q1} μC und +{q2} μC an den beiden Enden einer isolierenden Feder mit der Ruhelänge {L0} cm befestigt. Werden die Körper losgelassen, dehnt sich die Feder, und die Körper kommen im Abstand r = {r} cm zur Ruhe. Wie groß ist die Federkonstante in N/m? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Yay, doğal boyundan x = r − L₀ = {=r-L0:0} cm uzamıştır ve bu uzama Coulomb itmesini dengeler: k<sub>yay</sub>·x = F.", "The spring is stretched by x = r − L₀ = {=r-L0:0} cm beyond its natural length, and this balances the Coulomb repulsion: k<sub>spring</sub>·x = F.", "Die Feder ist um x = r − L₀ = {=r-L0:0} cm gedehnt, und das hält der Coulomb-Abstoßung das Gleichgewicht: k<sub>Feder</sub>·x = F."),
            w("F = " + ST + "; k<sub>yay</sub> = F / x = {=90*q1*q2/(r*r):2} / {=(r-L0)/100:2} = {=9000*q1*q2/(r*r*(r-L0)):0} N/m.", "F = " + ST + "; k<sub>spring</sub> = F / x = {=90*q1*q2/(r*r):2} / {=(r-L0)/100:2} = {=9000*q1*q2/(r*r*(r-L0)):0} N/m.", "F = " + ST + "; k<sub>Feder</sub> = F / x = {=90*q1*q2/(r*r):2} / {=(r-L0)/100:2} = {=9000*q1*q2/(r*r*(r-L0)):0} N/m.")]),
        },
        { // k5 yaya bağlı cisim, iki sabit yük aynı tarafta (r ve 2r)
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [4, 6, 8] }, q3: { values: [4, 8, 12] }, r: { values: [20, 30, 40] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: tamOn("9000 * q1 * (q2 + q3 / 4) / (r * r * ky)") + " and 9000 * q1 * (q2 + q3 / 4) / (r * r * ky) >= 0.5 and 9000 * q1 * (q2 + q3 / 4) / (r * r * ky) <= 12",
          answer: "9000 * q1 * (q2 + q3 / 4) / (r * r * ky)", decimals: 1, unit: "cm",
          distractors: ["9000 * q1 * q2 / (r * r * ky)", "9000 * q1 * (q2 + q3) / (r * r * ky)", "9000 * q1 * (q2 + q3 / 2) / (r * r * ky)", "9000 * q1 * (q2 - q3 / 4) / (r * r * ky)"],
          figure: (v, f) => {
            const px = 40 + (30 * (v.r - 20)) / 20, xc = 130;
            return yayYatay(f, { xc, sg: "+", ad: "+" + f.n(v.q1) + " μC", yuklar: [{ x: xc + px, sg: "+", et: "+" + f.n(v.q2) + " μC" }, { x: xc + 2 * px, sg: "+", et: "+" + f.n(v.q3) + " μC" }], dims: [[xc, xc + px, 24, "r"], [xc, xc + 2 * px, 50, "2r = " + f.n(2 * v.r) + " cm"]], k: "k = " + f.n(v.ky) + " N/m" });
          },
          text: X((w) => w("Bir laboratuvar düzeneğinde, sürtünmesiz ve yalıtkan yatay bir rayın üzerinde +{q1} μC yüklü küçük bir boncuk bulunuyor; boncuk, sabiti {ky} N/m olan bir yayla rayın sol ucundaki duvara tutturulmuştur. Boncuğun sağında, rayın üstüne r = {r} cm uzaklıkta +{q2} μC'luk, 2r uzaklıkta +{q3} μC'luk iki küçük küre sabitlenmiştir. Boncuk dengedeyken yayın sıkışma miktarı kaç cm'dir? (Coulomb sabiti 9·10⁹ N·m²/C²; boncuk ve küreler noktasal yük sayılacak)",
            "In a laboratory set-up, a small bead carrying +{q1} μC sits on a frictionless insulating horizontal rail; the bead is tied by a spring of constant {ky} N/m to the wall at the left end of the rail. To the right of the bead, two small spheres are fixed on the rail: +{q2} μC at a distance r = {r} cm and +{q3} μC at 2r. With the bead in equilibrium, how many cm is the spring compressed? (Coulomb constant 9·10⁹ N·m²/C²; treat the bead and spheres as point charges)",
            "In einem Laboraufbau sitzt eine kleine Perle mit +{q1} μC auf einer reibungsfreien, isolierenden waagerechten Schiene; sie ist mit einer Feder der Federkonstante {ky} N/m an der Wand am linken Schienenende befestigt. Rechts von der Perle sind zwei kleine Kugeln auf der Schiene festgehalten: +{q2} μC im Abstand r = {r} cm und +{q3} μC im Abstand 2r. Um wie viele cm ist die Feder gestaucht, wenn die Perle im Gleichgewicht ist? (Coulomb-Konstante 9·10⁹ N·m²/C²; Perle und Kugeln als Punktladungen behandeln)")),
          steps: X((w) => [
            w("Her iki sabit yük cismi sola (yaya doğru) iter; kuvvetler aynı yönde toplanır: F = k<sub>c</sub>·q₁·(q₂ / r² + q₃ / (2r)²).", "Both fixed charges push the object to the left (towards the spring), so the forces add: F = k<sub>c</sub>·q₁·(q₂ / r² + q₃ / (2r)²).", "Beide festen Ladungen drücken den Körper nach links (zur Feder), die Kräfte addieren sich: F = k<sub>c</sub>·q₁·(q₂ / r² + q₃ / (2r)²)."),
            w("F = 90·{q1}·({q2} + {q3}/4) / {r}² = {=90*q1*(q2+q3/4)/(r*r):2} N; x = F / k = {=90*q1*(q2+q3/4)/(r*r*ky):3} m = {=9000*q1*(q2+q3/4)/(r*r*ky):1} cm.", "F = 90·{q1}·({q2} + {q3}/4) / {r}² = {=90*q1*(q2+q3/4)/(r*r):2} N; x = F / k = {=90*q1*(q2+q3/4)/(r*r*ky):3} m = {=9000*q1*(q2+q3/4)/(r*r*ky):1} cm.", "F = 90·{q1}·({q2} + {q3}/4) / {r}² = {=90*q1*(q2+q3/4)/(r*r):2} N; x = F / k = {=90*q1*(q2+q3/4)/(r*r*ky):3} m = {=9000*q1*(q2+q3/4)/(r*r*ky):1} cm.")]),
        },
      ],
    });
  }


  // ---------- ISKELET fiz11-coulomb-yay-orta (tools/iskelet.js, 2026-12-07): Coulomb + yay, ters sorular ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const tamOn = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    const XE = "9000 * q1 * q2 / (r * r * ky)";
    const XM = "{=9000*q1*q2/(r*r*ky):1}";                   // metinde verilen sıkışma/uzama (cm)
    QB.add({
      id: "fiz11-coulomb-yay-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
      aile: "coulomb-yay",
      unit: "",
      scenarios: [
        { // k1 yatay sıkışma: sabit yükün büyüklüğü
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [2, 3, 4, 6] }, r: { values: [20, 30, 40, 60] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: "q1 != q2 and " + XE + " >= 0.5 and " + XE + " <= 10 and " + tamOn(XE),
          answer: "q2", decimals: 0, unit: "μC",
          distractors: ["2 * q2", "q2 / 2", "q2 + q1", "q2 + 1"],
          figure: (v, f) => { const px = 70 + (120 * (v.r - 20)) / 40, xq = 318, xc = xq - px;
            return yayYatay(f, { xc, sg: "+", ad: "+" + f.n(v.q1) + " μC", yuklar: [{ x: xq, sg: "+", et: "q₂ = ?" }], dims: [[xc, xq, 24, "r = " + f.n(v.r) + " cm"]], k: "k = " + f.n(v.ky) + " N/m" }); },
          text: X((w) => w("Yalıtkan ve sürtünmesiz bir hava rayının üstündeki küçük bir kızak +{q1} μC yüklüdür; kızağı rayın sol ucundaki duvara, sabiti {ky} N/m olan bir yay bağlar. Raya sabitlenen, değeri bilinmeyen pozitif bir yük kızağa r = {r} cm uzaklığa konunca kızak yayı " + XM + " cm sıkıştırıp duruyor. Raya sabitlenen yükün değeri kaç μC'dur? (Coulomb sabiti 9·10⁹ N·m²/C²; kızak noktasal yük sayılacak)",
            "A small glider on an insulating, frictionless air track carries +{q1} μC; a spring of constant {ky} N/m joins the glider to the wall at the left end of the track. When a positive charge of unknown value, fixed to the track, is placed r = {r} cm from the glider, the glider compresses the spring by " + XM + " cm and comes to rest. What is the value of the fixed charge, in μC? (Coulomb constant 9·10⁹ N·m²/C²; treat the glider as a point charge)",
            "Ein kleiner Gleiter auf einer isolierenden, reibungsfreien Luftkissenbahn trägt +{q1} μC; eine Feder der Federkonstante {ky} N/m verbindet ihn mit der Wand am linken Bahnende. Wird eine auf der Bahn festgehaltene positive Ladung unbekannten Werts im Abstand r = {r} cm vom Gleiter aufgestellt, staucht der Gleiter die Feder um " + XM + " cm und kommt zur Ruhe. Welchen Wert hat die feste Ladung in μC? (Coulomb-Konstante 9·10⁹ N·m²/C²; Gleiter als Punktladung behandeln)")),
          steps: X((w) => [
            w("Yayın kuvveti: F = k·x = {ky} · " + XM + " cm → F = {=ky*9000*q1*q2/(r*r*ky)/100:2} N. Bu kuvvet Coulomb itmesine eşittir: F = k<sub>c</sub>·q₁q₂ / r².", "Spring force: F = k·x = {ky} · " + XM + " cm → F = {=ky*9000*q1*q2/(r*r*ky)/100:2} N. This equals the Coulomb repulsion: F = k<sub>c</sub>·q₁q₂ / r².", "Federkraft: F = k·x = {ky} · " + XM + " cm → F = {=ky*9000*q1*q2/(r*r*ky)/100:2} N. Sie ist gleich der Coulomb-Abstoßung: F = k<sub>c</sub>·q₁q₂ / r²."),
            w("q₂ = F·r² / (k<sub>c</sub>·q₁) = {=ky*9000*q1*q2/(r*r*ky)/100:2} · ({r}·10⁻²)² / (9·10⁹ · {q1}·10⁻⁶) = {q2}·10⁻⁶ C = {q2} μC.", "q₂ = F·r² / (k<sub>c</sub>·q₁) = {=ky*9000*q1*q2/(r*r*ky)/100:2} · ({r}·10⁻²)² / (9·10⁹ · {q1}·10⁻⁶) = {q2}·10⁻⁶ C = {q2} μC.", "q₂ = F·r² / (k<sub>c</sub>·q₁) = {=ky*9000*q1*q2/(r*r*ky)/100:2} · ({r}·10⁻²)² / (9·10⁹ · {q1}·10⁻⁶) = {q2}·10⁻⁶ C = {q2} μC.")]),
        },
        { // k2 düşey, çekim: uzama verilir, uzaklık sorulur
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6, 8] }, r: { values: [20, 30, 40, 60] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: "q1 + q2 != q1 * q2 and " + XE + " >= 0.5 and " + XE + " <= 10 and " + tamOn(XE),
          answer: "r", decimals: 0, unit: "cm",
          distractors: ["2 * r", "r / 2", "9000 * q1 * q2 / (ky * " + XE + ")", "r / 10"],
          figure: (v, f) => yayDusey(f, { q1: "−" + f.n(v.q1) + " μC", q2: "+" + f.n(v.q2) + " μC", r: v.r, rEt: "r = ?", k: "k = " + f.n(v.ky) + " N/m" }),
          text: X((w) => w("Bir yalıtkan yay tavana asılmıştır (k = {ky} N/m). Yayın alt ucuna kütlesi ihmal edilebilecek kadar küçük, −{q1} μC yüklü bir cisim bağlanmıştır. Cismin tam altında yere sabitlenmiş +{q2} μC'luk noktasal bir yük bulunuyor; sistem dengede iken yay doğal boyuna göre " + XM + " cm uzamıştır. İki yük arasındaki uzaklık kaç cm'dir? (k = 9·10⁹ N·m²/C²; yay yalıtkandır)",
            "An insulating spring (k = {ky} N/m) hangs from the ceiling. A −{q1} μC object of negligible mass is attached to its lower end. Directly below it, a point charge of +{q2} μC is fixed to the ground; at equilibrium the spring is stretched by " + XM + " cm beyond its natural length. What is the distance between the two charges, in cm? (k = 9·10⁹ N·m²/C²; the spring is an insulator)",
            "Eine isolierende Feder (k = {ky} N/m) hängt an der Decke. An ihrem unteren Ende ist ein Körper mit −{q1} μC und vernachlässigbarer Masse befestigt. Genau darunter ist eine Punktladung von +{q2} μC am Boden befestigt; im Gleichgewicht ist die Feder um " + XM + " cm gegenüber ihrer Ruhelänge gedehnt. Wie groß ist der Abstand der beiden Ladungen in cm? (k = 9·10⁹ N·m²/C²; die Feder ist isolierend)")),
          steps: X((w) => [
            w("Yayın kuvveti F = k·x = {ky} · " + XM + " cm = {=ky*9000*q1*q2/(r*r*ky)/100:2} N, Coulomb çekimine eşittir: F = k<sub>c</sub>·q₁q₂ / r².", "Spring force F = k·x = {ky} · " + XM + " cm = {=ky*9000*q1*q2/(r*r*ky)/100:2} N equals the Coulomb attraction: F = k<sub>c</sub>·q₁q₂ / r².", "Federkraft F = k·x = {ky} · " + XM + " cm = {=ky*9000*q1*q2/(r*r*ky)/100:2} N ist gleich der Coulomb-Anziehung: F = k<sub>c</sub>·q₁q₂ / r²."),
            w("r = √(k<sub>c</sub>·q₁q₂ / F) = √(9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / {=ky*9000*q1*q2/(r*r*ky)/100:2}) = {=r/100:2} m = {r} cm.", "r = √(k<sub>c</sub>·q₁q₂ / F) = √(9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / {=ky*9000*q1*q2/(r*r*ky)/100:2}) = {=r/100:2} m = {r} cm.", "r = √(k<sub>c</sub>·q₁q₂ / F) = √(9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / {=ky*9000*q1*q2/(r*r*ky)/100:2}) = {=r/100:2} m = {r} cm.")]),
        },
        { // k3 iki paralel yay: yay sabiti
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [2, 3, 4, 6] }, r: { values: [20, 30, 40, 60] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: "q1 + q2 != q1 * q2 and " + tamOn("9000 * q1 * q2 / (r * r * 2 * ky)") + " and 9000 * q1 * q2 / (r * r * 2 * ky) >= 0.5 and 9000 * q1 * q2 / (r * r * 2 * ky) <= 10",
          answer: "ky", decimals: 0, unit: "N/m",
          distractors: ["2 * ky", "ky / 2", "4 * ky", "ky / 4"],
          figure: (v, f) => yayParalel(f, { q1: "+" + f.n(v.q1) + " μC", q2: "+" + f.n(v.q2) + " μC", r: v.r, rEt: "r = " + f.n(v.r) + " cm", k: "k = ?" }),
          text: X((w) => w("Bir hava rayında +{q1} μC yüklü küçük bir kızak, rayın sol ucundaki duvara yan yana takılmış ve sabitleri eşit olan iki yayla tutturulmuştur. Raya sabitlenmiş +{q2} μC'luk bir yük kızaktan r = {r} cm uzağa konunca iki yay birlikte {=9000*q1*q2/(r*r*2*ky):1} cm kısalıyor ve kızak duruyor. Yayların her birinin sabiti kaç N/m'dir? (Ray sürtünmesiz ve yalıtkandır; Coulomb sabiti 9·10⁹ N·m²/C²; kızak noktasal yük sayılacak)",
            "On an air track, a small glider carrying +{q1} μC is held to the wall at the left end of the track by two springs fitted side by side, with equal constants. When a +{q2} μC charge fixed to the track is placed r = {r} cm from the glider, the two springs shorten together by {=9000*q1*q2/(r*r*2*ky):1} cm and the glider comes to rest. What is the constant of each spring, in N/m? (The track is frictionless and insulating; Coulomb constant 9·10⁹ N·m²/C²; treat the glider as a point charge)",
            "Auf einer Luftkissenbahn ist ein kleiner Gleiter mit +{q1} μC durch zwei nebeneinander angebrachte Federn gleicher Federkonstante mit der Wand am linken Bahnende verbunden. Wird eine auf der Bahn festgehaltene Ladung von +{q2} μC im Abstand r = {r} cm vom Gleiter aufgestellt, verkürzen sich beide Federn gemeinsam um {=9000*q1*q2/(r*r*2*ky):1} cm, und der Gleiter kommt zur Ruhe. Wie groß ist die Federkonstante jeder Feder in N/m? (Die Bahn ist reibungsfrei und isolierend; Coulomb-Konstante 9·10⁹ N·m²/C²; Gleiter als Punktladung behandeln)")),
          steps: X((w) => [
            w("Coulomb kuvveti: F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):2} N. Paralel yayların toplam yay sabiti 2k_y olur: 2k_y·x = F.", "Coulomb force: F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):2} N. The two parallel springs have a total constant 2k_s: 2k_s·x = F.", "Coulomb-Kraft: F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):2} N. Die beiden parallelen Federn haben die Gesamtkonstante 2k_F: 2k_F·x = F."),
            w("k<sub>y</sub> = F / (2x) = {=90*q1*q2/(r*r):2} / (2 · {=9000*q1*q2/(r*r*2*ky)/100:3}) = {ky} N/m.", "k<sub>s</sub> = F / (2x) = {=90*q1*q2/(r*r):2} / (2 · {=9000*q1*q2/(r*r*2*ky)/100:3}) = {ky} N/m.", "k<sub>F</sub> = F / (2x) = {=90*q1*q2/(r*r):2} / (2 · {=9000*q1*q2/(r*r*2*ky)/100:3}) = {ky} N/m.")]),
        },
        { // k4 yay iki yük arasında: doğal boy
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6] }, r: { values: [20, 30, 40, 60] }, ky: { values: [100, 150, 200, 300, 400] }, X: "9000 * q1 * q2 / (r * r * ky)" },
          where: tamOn("X") + " and X >= 0.5 and X < r / 3",
          answer: "r - X", decimals: 1, unit: "cm",
          distractors: ["r + X", "r - 2 * X", "X", "2 * r - X"],
          figure: (v, f) => yayArasi(f, { q1: "+" + f.n(v.q1) + " μC", q2: "+" + f.n(v.q2) + " μC", r: v.r, rEt: "r = " + f.n(v.r) + " cm" }),
          text: X((w) => w("İki küçük metal bilye +{q1} μC ve +{q2} μC yüklüdür ve sabiti {ky} N/m olan yalıtkan bir yayın iki ucuna takılmıştır. Düzenek sürtünmesiz yatay bir zemine konup bilyeler bırakılınca birbirini iten bilyeler yayı gerer; denge kurulduğunda bilyelerin arası r = {r} cm olur. Yay gerilmemişken boyu kaç cm'dir? (Coulomb sabiti 9·10⁹ N·m²/C²; bilyeler noktasal yük sayılacak)",
            "Two small metal balls carrying +{q1} μC and +{q2} μC are fixed to the two ends of an insulating spring of constant {ky} N/m. The set-up is laid on a frictionless horizontal floor and the balls are let go; repelling each other, they stretch the spring, and at equilibrium they are r = {r} cm apart. How long, in cm, is the spring when it is not stretched? (Coulomb constant 9·10⁹ N·m²/C²; treat the balls as point charges)",
            "Zwei kleine Metallkugeln mit +{q1} μC und +{q2} μC sind an den beiden Enden einer isolierenden Feder der Federkonstante {ky} N/m befestigt. Die Anordnung wird auf einen reibungsfreien waagerechten Boden gelegt und die Kugeln werden losgelassen; sie stoßen sich ab und dehnen die Feder, und im Gleichgewicht sind sie r = {r} cm voneinander entfernt. Wie lang ist die ungedehnte Feder in cm? (Coulomb-Konstante 9·10⁹ N·m²/C²; Kugeln als Punktladungen behandeln)")),
          steps: X((w) => [
            w("F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):2} N; yayın uzaması x = F / k = {=90*q1*q2/(r*r*ky)*100:1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):2} N; extension x = F / k = {=90*q1*q2/(r*r*ky)*100:1} cm.", "F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = {=90*q1*q2/(r*r):2} N; Dehnung x = F / k = {=90*q1*q2/(r*r*ky)*100:1} cm."),
            w("Yay uzamış olduğundan L₀ = r − x = {r} − {=90*q1*q2/(r*r*ky)*100:1} = {=r-90*q1*q2/(r*r*ky)*100:1} cm.", "Since the spring is stretched, L₀ = r − x = {r} − {=90*q1*q2/(r*r*ky)*100:1} = {=r-90*q1*q2/(r*r*ky)*100:1} cm.", "Da die Feder gedehnt ist, gilt L₀ = r − x = {r} − {=90*q1*q2/(r*r*ky)*100:1} = {=r-90*q1*q2/(r*r*ky)*100:1} cm.")]),
        },
        { // k5 iki sabit yük aynı tarafta: uzaktaki yük
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [4, 6, 8] }, q3: { values: [4, 8, 12] }, r: { values: [20, 30, 40] }, ky: { values: [100, 150, 200, 300, 400] } },
          where: tamOn("9000 * q1 * (q2 + q3 / 4) / (r * r * ky)") + " and 9000 * q1 * (q2 + q3 / 4) / (r * r * ky) >= 0.5 and 9000 * q1 * (q2 + q3 / 4) / (r * r * ky) <= 12",
          answer: "q3", decimals: 0, unit: "μC",
          distractors: ["2 * q3", "q3 / 2", "q3 + 2", "4 * q3"],
          figure: (v, f) => {
            const px = 40 + (30 * (v.r - 20)) / 20, xc = 130;
            return yayYatay(f, { xc, sg: "+", ad: "+" + f.n(v.q1) + " μC", yuklar: [{ x: xc + px, sg: "+", et: "+" + f.n(v.q2) + " μC" }, { x: xc + 2 * px, sg: "+", et: "q₃ = ?" }], dims: [[xc, xc + px, 24, "r"], [xc, xc + 2 * px, 50, "2r = " + f.n(2 * v.r) + " cm"]], k: "k = " + f.n(v.ky) + " N/m" });
          },
          text: X((w) => w("Sürtünmesiz yatay bir masada, yay sabiti k = {ky} N/m olan bir yayın bir ucu duvara, diğer ucu +{q1} μC yüklü küçük bir cisme bağlıdır. Cismin sağında, aynı doğru üzerinde, masaya sabitlenmiş +{q2} μC'luk ve büyüklüğü bilinmeyen pozitif q₃ yüklü iki noktasal yük vardır; bunlar cisme sırasıyla r = {r} cm ve 2r uzaklıktadır. Sistem dengede iken yay {=9000*q1*(q2+q3/4)/(r*r*ky):1} cm sıkışmıştır. q₃ kaç μC'dur? (k = 9·10⁹ N·m²/C²; cisim noktasal kabul edilecek)",
            "On a frictionless horizontal table, a spring of spring constant k = {ky} N/m has one end attached to a wall and the other end to a small object carrying +{q1} μC. To the right of the object, on the same line, two point charges are fixed to the table: +{q2} μC and a positive charge q₃ of unknown size, at distances r = {r} cm and 2r from the object, respectively. At equilibrium the spring is compressed by {=9000*q1*(q2+q3/4)/(r*r*ky):1} cm. What is q₃, in μC? (k = 9·10⁹ N·m²/C²; treat the object as a point)",
            "Auf einem reibungsfreien waagerechten Tisch ist eine Feder mit der Federkonstante k = {ky} N/m mit einem Ende an einer Wand und mit dem anderen an einem kleinen Körper mit +{q1} μC befestigt. Rechts vom Körper sind auf derselben Geraden zwei Punktladungen auf dem Tisch festgehalten: +{q2} μC und eine positive Ladung q₃ unbekannter Größe, und zwar in den Abständen r = {r} cm bzw. 2r vom Körper. Im Gleichgewicht ist die Feder um {=9000*q1*(q2+q3/4)/(r*r*ky):1} cm gestaucht. Wie groß ist q₃ in μC? (k = 9·10⁹ N·m²/C²; Körper als Punkt behandeln)")),
          steps: X((w) => [
            w("Yayın kuvveti F = k·x = {ky} · {=9000*q1*(q2+q3/4)/(r*r*ky)/100:3} = {=90*q1*(q2+q3/4)/(r*r):2} N; bu, iki yükün itmelerinin toplamına eşittir: F = k<sub>c</sub>·q₁·(q₂ / r² + q₃ / (2r)²).", "Spring force F = k·x = {ky} · {=9000*q1*(q2+q3/4)/(r*r*ky)/100:3} = {=90*q1*(q2+q3/4)/(r*r):2} N; it equals the sum of the two repulsions: F = k<sub>c</sub>·q₁·(q₂ / r² + q₃ / (2r)²).", "Federkraft F = k·x = {ky} · {=9000*q1*(q2+q3/4)/(r*r*ky)/100:3} = {=90*q1*(q2+q3/4)/(r*r):2} N; sie ist gleich der Summe beider Abstoßungen: F = k<sub>c</sub>·q₁·(q₂ / r² + q₃ / (2r)²)."),
            w("{=90*q1*(q2+q3/4)/(r*r):2} = 90·{q1}·({q2} + q₃/4) / {r}² ⇒ q₃/4 = {=q3/4:2} ⇒ q₃ = {q3} μC.", "{=90*q1*(q2+q3/4)/(r*r):2} = 90·{q1}·({q2} + q₃/4) / {r}² ⇒ q₃/4 = {=q3/4:2} ⇒ q₃ = {q3} μC.", "{=90*q1*(q2+q3/4)/(r*r):2} = 90·{q1}·({q2} + q₃/4) / {r}² ⇒ q₃/4 = {=q3/4:2} ⇒ q₃ = {q3} μC.")]),
        },
      ],
    });
  }


  // ---------- ISKELET fiz11-coulomb-ivme-kolay (tools/iskelet.js, 2026-12-07): serbest kalan yüklü cismin ilk ivmesi ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const tam1 = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    const FN = "{=90*q1*q2/(r*r):2} N";
    QB.add({
      id: "fiz11-coulomb-ivme-kolay", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
      aile: "coulomb-ivme",
      unit: "m/s²",
      scenarios: [
        { // k1 hava rayında iki araba, ikisi de serbest: hafif arabanın ivmesi
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [2, 3, 4, 6] }, r: { values: [20, 30, 40, 60] }, m1: { values: [100, 150, 200, 300, 400] }, m2: { values: [250, 500, 600, 800] } },
          where: "q1 != q2 and m1 < m2 and 90000 * q1 * q2 / (r * r * m1) <= 40 and " + tam1("90000 * q1 * q2 / (r * r * m1)"),
          answer: "90000 * q1 * q2 / (r * r * m1)", decimals: 1, unit: "m/s²",
          distractors: ["90000 * q1 * q2 / (r * r * m2)", "90000 * q1 * q2 / (r * r * (m1 + m2))", "90 * q1 * q2 / (r * r * m1)", "90000 * q1 * q2 / (r * m1)"],
          figure: (v, f) => {
            const s = f.svg(340, 130), yz = 100, d = 80 + (48 * (v.r - 20)) / 40, x1 = 170 - d / 2, x2 = 170 + d / 2;
            s.add(f.zemin("plain", 14, 326, yz), f.nesne("cart", x1 - 25, yz - 28, 50, 28, f.n(v.m1) + " g"), f.nesne("cart", x2 - 25, yz - 28, 50, 28, f.n(v.m2) + " g"), f.text(x1, yz - 44, "+" + f.n(v.q1) + " μC", { halo: true, size: 12 }), f.text(x2, yz - 44, "+" + f.n(v.q2) + " μC", { halo: true, size: 12 }),
              f.dimH(x1, x2, 22, "r = " + f.n(v.r) + " cm", false, true), f.arrow(x1 - 28, yz - 14, x1 - 50, yz - 14, "acc", 7), f.text(x1 - 54, yz - 14, "a₁ = ?", { a: "end", halo: true, size: 12 }), f.arrow(x2 + 28, yz - 14, x2 + 50, yz - 14, "acc", 7));
            return s;
          },
          text: X((w) => w("Sürtünmesi önemsiz bir hava rayında, kütleleri {m1} g ve {m2} g olan iki küçük araba, sırasıyla +{q1} μC ve +{q2} μC yüklüdür. Arabalar merkezleri arası r = {r} cm olacak biçimde tutulup aynı anda serbest bırakılıyor. Hafif arabanın serbest bırakıldığı andaki ivmesinin büyüklüğü kaç m/s²'dir? (k = 9·10⁹ N·m²/C²; arabalar noktasal yük gibi davranır)",
            "On a nearly frictionless air track, two small carts of masses {m1} g and {m2} g carry +{q1} μC and +{q2} μC respectively. The carts are held with their centres r = {r} cm apart and released at the same time. What is the magnitude of the acceleration of the lighter cart at the moment of release, in m/s²? (k = 9·10⁹ N·m²/C²; the carts behave like point charges)",
            "Auf einer nahezu reibungsfreien Luftkissenbahn tragen zwei kleine Wagen der Massen {m1} g und {m2} g die Ladungen +{q1} μC bzw. +{q2} μC. Die Wagen werden mit r = {r} cm Abstand der Mittelpunkte festgehalten und gleichzeitig losgelassen. Wie groß ist der Betrag der Beschleunigung des leichteren Wagens im Moment des Loslassens in m/s²? (k = 9·10⁹ N·m²/C²; die Wagen verhalten sich wie Punktladungen)")),
          steps: X((w) => [
            w("İki araba birbirine eşit büyüklükte (etki–tepki) kuvvet uygular: F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + FN + ".", "The carts exert forces of equal magnitude on each other (action–reaction): F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + FN + ".", "Die Wagen üben betragsgleiche Kräfte aufeinander aus (actio = reactio): F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + FN + "."),
            w("Hafif arabanın ivmesi a = F / m = " + FN.replace(" N", "") + " / {=m1/1000:3} = {=90000*q1*q2/(r*r*m1):1} m/s².", "Acceleration of the lighter cart: a = F / m = " + FN.replace(" N", "") + " / {=m1/1000:3} = {=90000*q1*q2/(r*r*m1):1} m/s².", "Beschleunigung des leichteren Wagens: a = F / m = " + FN.replace(" N", "") + " / {=m1/1000:3} = {=90000*q1*q2/(r*r*m1):1} m/s².")]),
        },
        { // k2 düşey sürtünmesiz cam tüp: alttaki sabit yük, üstteki serbest cisim — ağırlık da var
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6, 8] }, r: { values: [10, 20, 30] }, m: { values: [20, 40, 60, 80, 100] } },
          where: "90000 * q1 * q2 / (r * r * m) > 10 and 90000 * q1 * q2 / (r * r * m) - 10 <= 40 and " + tam1("90000 * q1 * q2 / (r * r * m) - 10") + " and q1 != q2",
          answer: "90000 * q1 * q2 / (r * r * m) - 10", decimals: 1, unit: "m/s²",
          distractors: ["90000 * q1 * q2 / (r * r * m)", "90000 * q1 * q2 / (r * r * m) + 10", "(90000 * q1 * q2 / (r * r * m) - 10) / 2", "(90000 * q1 * q2 / (r * r * m) - 10) * 2"],
          figure: (v, f) => {
            const s = f.svg(340, 232), cx = 110, yb = 206, ym = yb - 14 - 36 - (110 * (v.r - 10)) / 20;
            s.add(f.line(cx - 22, 10, cx - 22, yb + 8), f.line(cx + 22, 10, cx + 22, yb + 8), f.ground(cx - 40, cx + 40, yb + 8), f.yuk(cx, yb - 12, "+", { r: 12 }), f.text(cx + 34, yb - 12, "+" + f.n(v.q2) + " μC", { a: "start", halo: true, size: 12 }),
              f.yuk(cx, ym, "+", { r: 9, size: 12 }), f.text(cx + 34, ym - 14, "+" + f.n(v.q1) + " μC", { a: "start", halo: true, size: 12 }), f.text(cx + 34, ym + 2, f.n(v.m) + " g", { a: "start", halo: true, size: 12 }),
              f.dimV(cx + 100, ym, yb - 12, "r = " + f.n(v.r) + " cm", false, true), f.arrow(cx - 56, ym + 14, cx - 56, ym - 22, "acc", 7), f.text(cx - 62, ym - 4, "a = ?", { a: "end", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Düşey duran, yalıtkan ve sürtünmesiz bir cam borunun tabanına +{q2} μC yüklü bir küre sabitlenmiştir. Kütlesi {m} g ve yükü +{q1} μC olan küçük bir cisim, tabandaki yükün merkezinden r = {r} cm yukarıda tutulup serbest bırakılıyor. Cismin serbest bırakıldığı andaki ivmesinin büyüklüğü kaç m/s²'dir? (k = 9·10⁹ N·m²/C²; g = 10 m/s²; yükler noktasal kabul edilecek)",
            "A charged sphere of +{q2} μC is fixed at the bottom of a vertical, insulating, frictionless glass tube. A small object of mass {m} g and charge +{q1} μC is held r = {r} cm above the centre of the bottom charge and released. What is the magnitude of its acceleration at the moment of release, in m/s²? (k = 9·10⁹ N·m²/C²; g = 10 m/s²; treat the charges as points)",
            "Am Boden eines senkrecht stehenden, isolierenden, reibungsfreien Glasrohrs ist eine Kugel mit +{q2} μC befestigt. Ein kleiner Körper der Masse {m} g und der Ladung +{q1} μC wird r = {r} cm über dem Mittelpunkt der unteren Ladung festgehalten und losgelassen. Wie groß ist der Betrag seiner Beschleunigung im Moment des Loslassens in m/s²? (k = 9·10⁹ N·m²/C²; g = 10 m/s²; Ladungen als Punkte behandeln)")),
          steps: X((w) => [
            w("Cisme yukarı Coulomb itmesi, aşağı ağırlığı etki eder: F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + FN + "; mg = {=m/1000*10:3} N.", "The Coulomb repulsion acts upwards and the weight downwards: F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + FN + "; mg = {=m/1000*10:3} N.", "Die Coulomb-Abstoßung wirkt nach oben, die Gewichtskraft nach unten: F = 9·10⁹ · {q1}·10⁻⁶ · {q2}·10⁻⁶ / ({r}·10⁻²)² = " + FN + "; mg = {=m/1000*10:3} N."),
            w("a = (F − mg) / m = ({=90*q1*q2/(r*r):2} − {=m/1000*10:3}) / {=m/1000:3} = {=90000*q1*q2/(r*r*m)-10:1} m/s² (yukarı).", "a = (F − mg) / m = ({=90*q1*q2/(r*r):2} − {=m/1000*10:3}) / {=m/1000:3} = {=90000*q1*q2/(r*r*m)-10:1} m/s² (upwards).", "a = (F − mg) / m = ({=90*q1*q2/(r*r):2} − {=m/1000*10:3}) / {=m/1000:3} = {=90000*q1*q2/(r*r*m)-10:1} m/s² (nach oben).")]),
        },
        { // k3 yağ damlası: büyük yalıtkan ayaklı küre sabit, minik damla serbest (nC, mg)
          vars: { Q: { values: [20, 40, 60, 80] }, q: { values: [10, 20, 30] }, r: { values: [10, 20, 30] }, m: { values: [2, 3, 5, 6] } },
          where: "90 * Q * q / (r * r * m) <= 200 and 90 * Q * q / (r * r * m) >= 5 and " + tam1("90 * Q * q / (r * r * m)"),
          answer: "90 * Q * q / (r * r * m)", decimals: 1, unit: "m/s²",
          distractors: ["90 * Q * q / (r * m)", "9 * Q * q / (r * r * m)", "90 * (Q + q) / (r * r * m)", "900 * Q * q / (r * r * m)"],
          figure: (v, f) => {
            const s = f.svg(340, 132), cy = 54, d = 90 + (130 * (v.r - 10)) / 20, x1 = 56, x2 = x1 + d;
            s.add(f.yukluKure(x1, cy, 30, "+", { ayak: 26, et: f.n(v.Q) + " nC" }), f.yuk(x2, cy, "+", { r: 7, size: 10 }), f.text(x2, cy - 18, f.n(v.q) + " nC", { halo: true, size: 12 }), f.text(x2, cy + 22, f.n(v.m) + " mg", { halo: true, size: 12 }),
              f.dimH(x1, x2, 120, "r = " + f.n(v.r) + " cm", false, true), f.arrow(x2 + 12, cy, x2 + 44, cy, "acc", 7), f.text(x2 + 52, cy, "a = ?", { a: "start", halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Yalıtkan ayağı üzerinde duran büyük bir iletken kürenin yükü +{Q} nC'dur ve küre sabittir. Kütlesi {m} mg, yükü +{q} nC olan minik bir boya damlası, kürenin merkezinden r = {r} cm uzakta tutulup serbest bırakılıyor. Yerçekimi ve hava direnci ihmal edildiğine göre damlanın serbest bırakıldığı andaki ivmesinin büyüklüğü kaç m/s²'dir? (k = 9·10⁹ N·m²/C²; yükler noktasal kabul edilecek)",
            "A large conducting sphere of charge +{Q} nC stands on an insulating stand and is fixed. A tiny paint droplet of mass {m} mg and charge +{q} nC is held r = {r} cm from the centre of the sphere and released. Neglecting gravity and air resistance, what is the magnitude of the droplet's acceleration at the moment of release, in m/s²? (k = 9·10⁹ N·m²/C²; treat the charges as points)",
            "Eine große leitende Kugel der Ladung +{Q} nC steht auf einem isolierenden Ständer und ist fest. Ein winziger Farbtropfen der Masse {m} mg und der Ladung +{q} nC wird r = {r} cm vom Mittelpunkt der Kugel entfernt festgehalten und losgelassen. Wie groß ist der Betrag der Beschleunigung des Tropfens im Moment des Loslassens in m/s², wenn Schwerkraft und Luftwiderstand vernachlässigt werden? (k = 9·10⁹ N·m²/C²; Ladungen als Punkte behandeln)")),
          steps: X((w) => [
            w("Damlaya yalnız Coulomb itmesi etki eder: F = 9·10⁹ · {Q}·10⁻⁹ · {q}·10⁻⁹ / ({r}·10⁻²)² = {=90*Q*q/(r*r)*1e-6:6} N.", "Only the Coulomb repulsion acts on the droplet: F = 9·10⁹ · {Q}·10⁻⁹ · {q}·10⁻⁹ / ({r}·10⁻²)² = {=90*Q*q/(r*r)*1e-6:6} N.", "Auf den Tropfen wirkt nur die Coulomb-Abstoßung: F = 9·10⁹ · {Q}·10⁻⁹ · {q}·10⁻⁹ / ({r}·10⁻²)² = {=90*Q*q/(r*r)*1e-6:6} N."),
            w("a = F / m = {=90*Q*q/(r*r)*1e-6:6} / ({m}·10⁻⁶) = {=90*Q*q/(r*r*m):1} m/s².", "a = F / m = {=90*Q*q/(r*r)*1e-6:6} / ({m}·10⁻⁶) = {=90*Q*q/(r*r*m):1} m/s².", "a = F / m = {=90*Q*q/(r*r)*1e-6:6} / ({m}·10⁻⁶) = {=90*Q*q/(r*r*m):1} m/s².")]),
        },
        { // k4 kaba yatay zemin: kinetik sürtünmeyle
          vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6, 8] }, r: { values: [20, 30, 40] }, m: { values: [100, 200, 300, 400] }, mu: { values: [0.1, 0.2, 0.3, 0.4] } },
          where: "90000 * q1 * q2 / (r * r * m) > 10 * mu and q1 != q2 and " + tam1("90000 * q1 * q2 / (r * r * m) - 10 * mu") + " and 90000 * q1 * q2 / (r * r * m) - 10 * mu <= 40",
          answer: "90000 * q1 * q2 / (r * r * m) - 10 * mu", decimals: 1, unit: "m/s²",
          distractors: ["90000 * q1 * q2 / (r * r * m)", "90000 * q1 * q2 / (r * r * m) + 10 * mu", "90000 * q1 * q2 / (r * r * m) * (1 - mu)", "90000 * q1 * q2 / (r * r * m) - mu"],
          figure: (v, f) => {
            const s = f.svg(340, 130), yz = 98, d = 90 + (90 * (v.r - 20)) / 20, x1 = 54, x2 = x1 + d;
            s.add(f.zemin("beton", 14, 326, yz), f.yuk(x1, yz - 12, "+", { r: 12 }), f.line(x1, yz - 24 + 24, x1, yz), f.text(x1, yz - 36, "+" + f.n(v.q2) + " μC", { halo: true, size: 12 }), f.nesne("block", x2 - 22, yz - 26, 44, 26, f.n(v.m) + " g"), f.text(x2, yz - 42, "+" + f.n(v.q1) + " μC", { halo: true, size: 12 }),
              f.dimH(x1, x2, 20, "r = " + f.n(v.r) + " cm", false, true), f.arrow(x2 + 26, yz - 13, x2 + 62, yz - 13, "acc", 7), f.text(x2 + 36, yz - 34, "a = ?", { a: "start", halo: true, size: 12 }), f.text(250, yz + 22, "μ = " + f.n(v.mu), { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Yatay bir zeminde, kinetik sürtünme katsayısı μ = {mu} olan kütlesi {m} g ve yükü +{q1} μC olan bir blok duruyor. Zemine sabitlenmiş +{q2} μC'luk noktasal bir yük, blokun merkezinden r = {r} cm uzakta bulunuyor. Blok serbest bırakıldığı anda kaymaya başlıyor. Bu andaki ivmesinin büyüklüğü kaç m/s²'dir? (k = 9·10⁹ N·m²/C²; g = 10 m/s²; blok noktasal yük gibi davranır)",
            "A block of mass {m} g and charge +{q1} μC rests on a horizontal floor whose coefficient of kinetic friction is μ = {mu}. A point charge of +{q2} μC fixed to the floor is r = {r} cm from the centre of the block. When released, the block starts to slide. What is the magnitude of its acceleration at that moment, in m/s²? (k = 9·10⁹ N·m²/C²; g = 10 m/s²; the block behaves like a point charge)",
            "Auf einem waagerechten Boden mit der Gleitreibungszahl μ = {mu} liegt ein Klotz der Masse {m} g und der Ladung +{q1} μC. Eine am Boden befestigte Punktladung von +{q2} μC ist r = {r} cm vom Mittelpunkt des Klotzes entfernt. Beim Loslassen beginnt der Klotz zu gleiten. Wie groß ist der Betrag seiner Beschleunigung in diesem Moment in m/s²? (k = 9·10⁹ N·m²/C²; g = 10 m/s²; der Klotz verhält sich wie eine Punktladung)")),
          steps: X((w) => [
            w("Blok kayarken yatayda Coulomb itmesi F ve ters yönde kinetik sürtünme f = μ·m·g etki eder: F = " + FN + ", f = {mu}·{=m/1000:3}·10 = {=mu*m/1000*10:3} N.", "While the block slides, the Coulomb repulsion F acts horizontally and kinetic friction f = μ·m·g acts against it: F = " + FN + ", f = {mu}·{=m/1000:3}·10 = {=mu*m/1000*10:3} N.", "Gleitet der Klotz, wirkt waagerecht die Coulomb-Abstoßung F und entgegengesetzt die Gleitreibung f = μ·m·g: F = " + FN + ", f = {mu}·{=m/1000:3}·10 = {=mu*m/1000*10:3} N."),
            w("a = (F − f) / m = ({=90*q1*q2/(r*r):2} − {=mu*m/1000*10:3}) / {=m/1000:3} = {=90000*q1*q2/(r*r*m)-10*mu:1} m/s².", "a = (F − f) / m = ({=90*q1*q2/(r*r):2} − {=mu*m/1000*10:3}) / {=m/1000:3} = {=90000*q1*q2/(r*r*m)-10*mu:1} m/s².", "a = (F − f) / m = ({=90*q1*q2/(r*r):2} − {=mu*m/1000*10:3}) / {=m/1000:3} = {=90000*q1*q2/(r*r*m)-10*mu:1} m/s².")]),
        },
        { // k5 iki sabit yük arasında serbest cisim (r ve 2r)
          vars: { q: { values: [2, 3, 4, 5] }, Q1: { values: [4, 6, 8, 12] }, Q2: { values: [4, 8, 12, 16] }, r: { values: [10, 20, 30] }, m: { values: [50, 100, 200, 400] } },
          where: "Q1 > Q2 / 4 and 90000 * q * (Q1 - Q2 / 4) / (r * r * m) <= 60 and " + tam1("90000 * q * (Q1 - Q2 / 4) / (r * r * m)"),
          answer: "90000 * q * (Q1 - Q2 / 4) / (r * r * m)", decimals: 1, unit: "m/s²",
          distractors: ["90000 * q * Q1 / (r * r * m)", "90000 * q * (Q1 + Q2 / 4) / (r * r * m)", "90000 * q * (Q1 + Q2) / (r * r * m)", "9000 * q * (Q1 - Q2 / 4) / (r * r * m)"],
          figure: (v, f) => {
            const s = f.svg(340, 134), yz = 100, px = 40 + (30 * (v.r - 10)) / 20, xa = 28, xb = xa + px, xc = xb + 2 * px;
            s.add(f.zemin("plain", 10, 332, yz), f.yuk(xa, yz - 12, "+", { r: 12 }), f.text(xa, yz - 36, "+" + f.n(v.Q1) + " μC", { halo: true, size: 12 }), f.yuk(xc, yz - 12, "+", { r: 12 }), f.text(xc, yz - 36, "+" + f.n(v.Q2) + " μC", { halo: true, size: 12 }),
              f.nesne("block", xb - 20, yz - 24, 40, 24, f.n(v.m) + " g"), f.text(xb, yz - 40, "+" + f.n(v.q) + " μC", { halo: true, size: 12 }), f.dimH(xa, xb, 20, "r", false, true), f.dimH(xb, xc, 44, "2r = " + f.n(2 * v.r) + " cm", false, true), f.text(xb, yz + 20, "a = ?", { halo: true, size: 12 }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz yatay bir zeminde aynı doğru üzerinde, +{Q1} μC ve +{Q2} μC'luk iki noktasal yük sabitlenmiştir. Kütlesi {m} g ve yükü +{q} μC olan küçük bir cisim, bu yükler arasında, +{Q1} μC'luk yükten r = {r} cm, +{Q2} μC'luk yükten 2r uzaklıkta tutulup serbest bırakılıyor. Cismin serbest bırakıldığı andaki ivmesinin büyüklüğü kaç m/s²'dir? (k = 9·10⁹ N·m²/C²; cisim noktasal yük gibi davranır)",
            "Two point charges of +{Q1} μC and +{Q2} μC are fixed on the same line on a frictionless horizontal floor. A small object of mass {m} g and charge +{q} μC is held between them, at a distance r = {r} cm from the +{Q1} μC charge and 2r from the +{Q2} μC charge, and released. What is the magnitude of its acceleration at the moment of release, in m/s²? (k = 9·10⁹ N·m²/C²; the object behaves like a point charge)",
            "Auf einem reibungsfreien waagerechten Boden sind auf einer Geraden zwei Punktladungen von +{Q1} μC und +{Q2} μC befestigt. Ein kleiner Körper der Masse {m} g und der Ladung +{q} μC wird zwischen ihnen im Abstand r = {r} cm von der Ladung +{Q1} μC und 2r von der Ladung +{Q2} μC festgehalten und losgelassen. Wie groß ist der Betrag seiner Beschleunigung im Moment des Loslassens in m/s²? (k = 9·10⁹ N·m²/C²; der Körper verhält sich wie eine Punktladung)")),
          steps: X((w) => [
            w("Cismi iki yük zıt yönlerde iter: F₁ = 90·{q}·{Q1} / {r}² = {=90*q*Q1/(r*r):2} N (+{Q2} μC'a doğru), F₂ = 90·{q}·{Q2} / (2·{r})² = {=90*q*Q2/(4*r*r):2} N (+{Q1} μC'a doğru).", "The two charges push the object in opposite directions: F₁ = 90·{q}·{Q1} / {r}² = {=90*q*Q1/(r*r):2} N (towards the +{Q2} μC charge), F₂ = 90·{q}·{Q2} / (2·{r})² = {=90*q*Q2/(4*r*r):2} N (towards the +{Q1} μC charge).", "Die beiden Ladungen drücken den Körper in entgegengesetzte Richtungen: F₁ = 90·{q}·{Q1} / {r}² = {=90*q*Q1/(r*r):2} N (zur Ladung +{Q2} μC hin), F₂ = 90·{q}·{Q2} / (2·{r})² = {=90*q*Q2/(4*r*r):2} N (zur Ladung +{Q1} μC hin)."),
            w("a = (F₁ − F₂) / m = ({=90*q*Q1/(r*r):2} − {=90*q*Q2/(4*r*r):2}) / {=m/1000:3} = {=90000*q*(Q1-Q2/4)/(r*r*m):1} m/s².", "a = (F₁ − F₂) / m = ({=90*q*Q1/(r*r):2} − {=90*q*Q2/(4*r*r):2}) / {=m/1000:3} = {=90000*q*(Q1-Q2/4)/(r*r*m):1} m/s².", "a = (F₁ − F₂) / m = ({=90*q*Q1/(r*r):2} − {=90*q*Q2/(4*r*r):2}) / {=m/1000:3} = {=90000*q*(Q1-Q2/4)/(r*r*m):1} m/s².")]),
        },
      ],
    });
  }


  // köşe düzeni şekli: o.pts [{x, y, q (işaret), et, test}], o.kenar [[i, j]], o.mid (merkez yazıları), o.dim [i, j, metin] (altta ölçü), o.ok (test yükünün dizini): net kuvvetin yönü oku (F = ?)
  const koseFig = (f, o) => {
    const s = f.svg(340, o.h || 200), t = o.pts[o.ok], n = o.pts.length, cx = o.pts.reduce((a, p) => a + p.x, 0) / n, cy = o.pts.reduce((a, p) => a + p.y, 0) / n;
    for (const [i, j] of o.kenar) { const a = o.pts[i], b = o.pts[j], d = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / d, uy = (b.y - a.y) / d; s.add(f.line(a.x + ux * 13, a.y + uy * 13, b.x - ux * 13, b.y - uy * 13, "thin")); }
    o.pts.forEach((p, i) => {
      const r = p.test ? 13 : 11, orta = Math.abs(p.x - cx) < 1;
      s.add(f.yuk(p.x, p.y, p.q > 0 ? "+" : "−", { r }));
      if (!p.et) return;
      if (orta && i !== o.ok) s.add(f.text(p.x, p.y + (p.y < cy ? -(r + 12) : r + 12), p.et, { halo: true, size: 12 }));
      else if (orta) s.add(f.text(p.x + r + 5, p.y - 4, p.et, { a: "start", halo: true, size: 12 }));
      else s.add(f.text(p.x + (p.x < cx ? -(r + 5) : r + 5), p.y + (p.y > cy ? -14 : 0), p.et, { a: p.x < cx ? "end" : "start", halo: true, size: 12 }));
    });
    (o.mid || []).forEach((m, i, arr) => s.add(f.text(cx, cy + (i - (arr.length - 1) / 2) * 16 + (o.midDy || 0), m, { halo: true, size: 12, cls: "mut" })));
    if (o.dim) { const a = o.pts[o.dim[0]], b = o.pts[o.dim[1]]; s.add(f.dimH(a.x, b.x, Math.max(...o.pts.map((p) => p.y)) + 40, o.dim[2], true, true)); }
    // net kuvvet yönü (yalnız yön; büyüklük yazılmaz)
    let fx = 0, fy = 0;
    o.pts.forEach((p, i) => { if (i === o.ok) return; const dx = t.x - p.x, dy = t.y - p.y, d = Math.hypot(dx, dy), k = (t.q * p.q) / (d * d * d); fx += dx * k; fy += dy * k; });
    const m = Math.hypot(fx, fy) || 1, ux = fx / m, uy = fy / m, x0 = t.x + ux * 16, y0 = t.y + uy * 16, L = o.ykOk || 34;
    s.add(f.arrow(x0, y0, x0 + ux * L, y0 + uy * L, "acc", 8));
    if (o.yanEt) s.add(f.text(x0 + ux * L / 2 + 8, y0 + uy * L / 2, "F = ?", { a: "start", halo: true, size: 12 }));
    else s.add(f.text(x0 + ux * L + (ux >= 0 ? 6 : -6), y0 + uy * L + (uy >= 0 ? 10 : -10), "F = ?", { a: ux >= 0 ? "start" : "end", halo: true, size: 12 }));
    return s;
  };

  // ---------- ISKELET fiz11-coulomb-kose-orta (tools/iskelet.js, 2026-12-07): köşelerdeki yüklerin test yüküne net kuvveti ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const f0 = "90 * Q * q / (a * a)";
    QB.add({
      id: "fiz11-coulomb-kose-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
      aile: "coulomb-kose",
      unit: "N",
      scenarios: [
        { // k1 kare, üç köşede aynı işaretli yük: köşegen dahil
          vars: { Q: { values: [2, 3, 4, 5] }, q: { values: [2, 3, 4, 6] }, a: { values: [10, 20, 30, 40] } },
          where: "Q != q",
          answer: f0 + " * (sqrt(2) + 0.5)", decimals: 2, unit: "N",
          distractors: [f0 + " * sqrt(2)", f0 + " * 2.5", f0 + " * (sqrt(2) + 1)", f0 + " * (sqrt(2) + 0.25)"],
          figure: (v, f) => { const e = 44 + (50 * (v.a - 10)) / 30, x0 = 120, y0 = 30;
            return koseFig(f, { pts: [{ x: x0, y: y0 + e, q: 1, test: true, et: "+" + f.n(v.Q) + " μC (A)" }, { x: x0 + e, y: y0 + e, q: 1, et: "+" + f.n(v.q) + " μC (B)" }, { x: x0 + e, y: y0, q: 1, et: "+" + f.n(v.q) + " μC (C)" }, { x: x0, y: y0, q: 1, et: "+" + f.n(v.q) + " μC (D)" }], kenar: [[0, 1], [1, 2], [2, 3], [3, 0]], mid: ["a = " + f.n(v.a) + " cm"], ok: 0, h: 190 }); },
          text: X((w) => w("Kenar uzunluğu a = {a} cm olan ABCD karesinin B, C ve D köşelerine +{q} μC'luk üç noktasal yük, A köşesine ise +{Q} μC'luk bir noktasal yük sabitlenmiştir. A köşesindeki yüke etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²; √2 ≈ 1,41)",
            "Three point charges of +{q} μC are fixed at corners B, C and D of a square ABCD of side a = {a} cm, and a point charge of +{Q} μC is fixed at corner A. What is the magnitude of the net electric force on the charge at A, in N? (k = 9·10⁹ N·m²/C²; √2 ≈ 1.41)",
            "Auf den Ecken B, C und D eines Quadrats ABCD der Seitenlänge a = {a} cm sind drei Punktladungen von je +{q} μC befestigt, auf der Ecke A eine Punktladung von +{Q} μC. Wie groß ist der Betrag der elektrischen Gesamtkraft auf die Ladung in A in N? (k = 9·10⁹ N·m²/C²; √2 ≈ 1,41)")),
          steps: X((w) => [
            w("B ve D'deki yükler a uzaklıkta, birbirine dik: F₁ = 90·{Q}·{q} / {a}² = {=90*Q*q/(a*a):2} N (her biri). Bileşkeleri √2·F₁ = {=sqrt(2)*90*Q*q/(a*a):2} N, köşegen doğrultusunda.", "The charges at B and D are a distance a away, at right angles: F₁ = 90·{Q}·{q} / {a}² = {=90*Q*q/(a*a):2} N each. Their resultant is √2·F₁ = {=sqrt(2)*90*Q*q/(a*a):2} N along the diagonal.", "Die Ladungen in B und D sind a entfernt und stehen senkrecht zueinander: F₁ = 90·{Q}·{q} / {a}² = {=90*Q*q/(a*a):2} N je Ladung. Ihre Resultierende ist √2·F₁ = {=sqrt(2)*90*Q*q/(a*a):2} N längs der Diagonale."),
            w("C köşesi √2·a uzaklıktadır: F₂ = F₁ / 2 = {=45*Q*q/(a*a):2} N ve aynı köşegen doğrultusunda, aynı yöndedir. F = √2·F₁ + F₂ = {=90*Q*q/(a*a)*(sqrt(2)+0.5):2} N.", "Corner C is √2·a away: F₂ = F₁ / 2 = {=45*Q*q/(a*a):2} N, along the same diagonal and in the same direction. F = √2·F₁ + F₂ = {=90*Q*q/(a*a)*(sqrt(2)+0.5):2} N.", "Die Ecke C ist √2·a entfernt: F₂ = F₁ / 2 = {=45*Q*q/(a*a):2} N, längs derselben Diagonale und in gleicher Richtung. F = √2·F₁ + F₂ = {=90*Q*q/(a*a)*(sqrt(2)+0.5):2} N.")]),
        },
        { // k2 eşkenar üçgen, iki farklı yük (60°)
          vars: { Q: { values: [2, 3, 4, 5] }, pr: { values: [0, 1, 2, 3] }, u: { values: [1, 2] }, a: { values: [10, 20, 30] }, qB: "if(pr == 0, 3, if(pr == 1, 5, if(pr == 2, 7, 8))) * u", qC: "if(pr == 0, 5, if(pr == 1, 3, if(pr == 2, 8, 7))) * u", wm: "if(pr < 2, 7, 13) * u" },
          where: "abs(100 * 90 * Q * wm / (a * a) - round(100 * 90 * Q * wm / (a * a))) < 0.000001",
          answer: "90 * Q * wm / (a * a)", decimals: 2, unit: "N",
          distractors: ["90 * Q * (qB + qC) / (a * a)", "90 * Q * sqrt(qB * qB + qC * qC) / (a * a)", "90 * Q * abs(qB - qC) / (a * a)", "90 * Q * sqrt(qB * qB + qC * qC - qB * qC) / (a * a)"],
          figure: (v, f) => { const e = 70 + (40 * (v.a - 10)) / 20, xa = 110, ya = 140, xb = xa + e, xc = xa + e / 2, yc = ya - (e * Math.sqrt(3)) / 2;
            return koseFig(f, { pts: [{ x: xa, y: ya, q: 1, test: true, et: "+" + f.n(v.Q) + " μC (A)" }, { x: xb, y: ya, q: 1, et: "+" + f.n(v.qB) + " μC (B)" }, { x: xc, y: yc, q: 1, et: "+" + f.n(v.qC) + " μC (C)" }], kenar: [[0, 1], [1, 2], [2, 0]], dim: [0, 1, "a = " + f.n(v.a) + " cm"], ok: 0, h: 230 }); },
          text: X((w) => w("Kenar uzunluğu a = {a} cm olan ABC eşkenar üçgeninin köşelerine A'ya +{Q} μC, B'ye +{qB} μC, C'ye +{qC} μC'luk noktasal yükler sabitlenmiştir. A köşesindeki yüke etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²)",
            "Point charges of +{Q} μC at A, +{qB} μC at B and +{qC} μC at C are fixed at the corners of an equilateral triangle ABC of side a = {a} cm. What is the magnitude of the net electric force on the charge at A, in N? (k = 9·10⁹ N·m²/C²)",
            "Auf den Ecken eines gleichseitigen Dreiecks ABC der Seitenlänge a = {a} cm sind Punktladungen befestigt: +{Q} μC in A, +{qB} μC in B und +{qC} μC in C. Wie groß ist der Betrag der elektrischen Gesamtkraft auf die Ladung in A in N? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Kuvvetler A'dan itme yönünde ve aralarındaki açı 60°: F<sub>B</sub> = 90·{Q}·{qB} / {a}² = {=90*Q*qB/(a*a):2} N, F<sub>C</sub> = 90·{Q}·{qC} / {a}² = {=90*Q*qC/(a*a):2} N.", "Both forces are repulsions and the angle between them is 60°: F<sub>B</sub> = 90·{Q}·{qB} / {a}² = {=90*Q*qB/(a*a):2} N, F<sub>C</sub> = 90·{Q}·{qC} / {a}² = {=90*Q*qC/(a*a):2} N.", "Beide Kräfte sind abstoßend, der Winkel zwischen ihnen beträgt 60°: F<sub>B</sub> = 90·{Q}·{qB} / {a}² = {=90*Q*qB/(a*a):2} N, F<sub>C</sub> = 90·{Q}·{qC} / {a}² = {=90*Q*qC/(a*a):2} N."),
            w("F = √(F<sub>B</sub>² + F<sub>C</sub>² + 2·F<sub>B</sub>·F<sub>C</sub>·cos 60°) = √({=90*Q*qB/(a*a):2}² + {=90*Q*qC/(a*a):2}² + {=90*Q*qB/(a*a):2}·{=90*Q*qC/(a*a):2}) = {=90*Q*wm/(a*a):2} N.", "F = √(F<sub>B</sub>² + F<sub>C</sub>² + 2·F<sub>B</sub>·F<sub>C</sub>·cos 60°) = √({=90*Q*qB/(a*a):2}² + {=90*Q*qC/(a*a):2}² + {=90*Q*qB/(a*a):2}·{=90*Q*qC/(a*a):2}) = {=90*Q*wm/(a*a):2} N.", "F = √(F<sub>B</sub>² + F<sub>C</sub>² + 2·F<sub>B</sub>·F<sub>C</sub>·cos 60°) = √({=90*Q*qB/(a*a):2}² + {=90*Q*qC/(a*a):2}² + {=90*Q*qB/(a*a):2}·{=90*Q*qC/(a*a):2}) = {=90*Q*wm/(a*a):2} N.")]),
        },
        { // k3 karenin merkezindeki yük, ardışık köşelerde +,+,−,−
          vars: { Q: { values: [1, 2, 3, 4] }, q: { values: [2, 3, 4, 5] }, a: { values: [10, 20, 30, 40] } },
          answer: "90 * Q * q / (a * a) * 4 * sqrt(2)", decimals: 2, unit: "N",
          distractors: ["90 * Q * q / (a * a) * 8", "90 * Q * q / (a * a) * 2 * sqrt(2)", "90 * Q * q / (a * a) * 4", "90 * Q * q / (a * a) * 2"],
          figure: (v, f) => { const e = 110 + (20 * (v.a - 10)) / 30, x0 = 106, y0 = 50;
            return koseFig(f, { pts: [{ x: x0, y: y0 + e, q: 1, et: "+" + f.n(v.q) + " μC (A)" }, { x: x0 + e, y: y0 + e, q: 1, et: "+" + f.n(v.q) + " μC (B)" }, { x: x0 + e, y: y0, q: -1, et: "−" + f.n(v.q) + " μC (C)" }, { x: x0, y: y0, q: -1, et: "−" + f.n(v.q) + " μC (D)" }, { x: x0 + e / 2, y: y0 + e / 2, q: 1, test: true, et: "+" + f.n(v.Q) + " μC" }], kenar: [[0, 1], [1, 2], [2, 3], [3, 0]], dim: [0, 1, "a = " + f.n(v.a) + " cm"], ok: 4, ykOk: 28, yanEt: true, h: 250 }); },
          text: X((w) => w("Kenar uzunluğu a = {a} cm olan ABCD karesinin köşelerine A ve B'ye +{q} μC, C ve D'ye −{q} μC'luk noktasal yükler sabitlenmiştir. Karenin merkezine +{Q} μC'luk bir noktasal yük konuluyor. Merkezdeki yüke etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²; √2 ≈ 1,41)",
            "Point charges of +{q} μC at A and B and −{q} μC at C and D are fixed at the corners of a square ABCD of side a = {a} cm. A point charge of +{Q} μC is placed at the centre of the square. What is the magnitude of the net electric force on the central charge, in N? (k = 9·10⁹ N·m²/C²; √2 ≈ 1.41)",
            "Auf den Ecken eines Quadrats ABCD der Seitenlänge a = {a} cm sind Punktladungen befestigt: +{q} μC in A und B, −{q} μC in C und D. In den Mittelpunkt des Quadrats wird eine Punktladung von +{Q} μC gesetzt. Wie groß ist der Betrag der elektrischen Gesamtkraft auf die mittlere Ladung in N? (k = 9·10⁹ N·m²/C²; √2 ≈ 1,41)")),
          steps: X((w) => [
            w("Merkez her köşeye a/√2 uzaklıktadır: F = k·Q·q / (a²/2) = 2·90·{Q}·{q} / {a}² = {=180*Q*q/(a*a):2} N (her köşe için aynı büyüklük).", "The centre is a/√2 from every corner: F = k·Q·q / (a²/2) = 2·90·{Q}·{q} / {a}² = {=180*Q*q/(a*a):2} N (same magnitude for each corner).", "Der Mittelpunkt ist von jeder Ecke a/√2 entfernt: F = k·Q·q / (a²/2) = 2·90·{Q}·{q} / {a}² = {=180*Q*q/(a*a):2} N (für jede Ecke gleich groß)."),
            w("A, B'deki (+) yükler iter; C, D'deki (−) yükler çeker. Dört kuvvetin C–D tarafına bakan bileşenleri toplanır (yatay bileşenler birbirini götürür): her biri F/√2, toplam 4·F/√2 = 2√2·F = {=90*Q*q/(a*a)*4*sqrt(2):2} N.", "The (+) charges at A and B repel and the (−) charges at C and D attract. The components of the four forces towards the C–D side add (the horizontal components cancel): each is F/√2, in total 4·F/√2 = 2√2·F = {=90*Q*q/(a*a)*4*sqrt(2):2} N.", "Die (+)-Ladungen in A und B stoßen ab, die (−)-Ladungen in C und D ziehen an. Die zur Seite C–D zeigenden Komponenten der vier Kräfte addieren sich (die waagerechten heben sich auf): jede ist F/√2, insgesamt 4·F/√2 = 2√2·F = {=90*Q*q/(a*a)*4*sqrt(2):2} N.")]),
        },
        { // k4 dikdörtgen 3a × 4a, üç köşe
          vars: { Q: { values: [2, 3, 4, 5] }, q: { values: [2, 3, 4, 6] }, s: { values: [5, 10] } },
          answer: "90 * Q * q / (s * s) * sqrt((1 / 9 + 0.6 / 25) ^ 2 + (1 / 16 + 0.8 / 25) ^ 2)", decimals: 2, unit: "N",
          distractors: ["90 * Q * q / (s * s) * (1 / 9 + 1 / 16 + 1 / 25)", "90 * Q * q / (s * s) * sqrt((1 / 9) ^ 2 + (1 / 16) ^ 2)", "90 * Q * q / (s * s) * sqrt((1 / 9 + 1 / 25) ^ 2 + (1 / 16 + 1 / 25) ^ 2)", "90 * Q * q / (s * s) * sqrt((1 / 9 + 0.8 / 25) ^ 2 + (1 / 16 + 0.6 / 25) ^ 2)"],
          figure: (v, f) => { const e = 18 + 8 * (v.s / 5), x0 = 120, y0 = 24;
            return koseFig(f, { pts: [{ x: x0, y: y0 + 4 * e, q: 1, test: true, et: "+" + f.n(v.Q) + " μC (A)" }, { x: x0 + 3 * e, y: y0 + 4 * e, q: 1, et: "+" + f.n(v.q) + " μC (B)" }, { x: x0 + 3 * e, y: y0, q: 1, et: "+" + f.n(v.q) + " μC (C)" }, { x: x0, y: y0, q: 1, et: "+" + f.n(v.q) + " μC (D)" }], kenar: [[0, 1], [1, 2], [2, 3], [3, 0]], mid: ["AB = " + f.n(3 * v.s) + " cm", "AD = " + f.n(4 * v.s) + " cm"], ok: 0, h: 210 }); },
          text: X((w) => w("ABCD dikdörtgeninin kenarları AB = {=3*s:0} cm ve AD = {=4*s:0} cm'dir. B, C ve D köşelerine +{q} μC'luk üç noktasal yük, A köşesine +{Q} μC'luk bir noktasal yük sabitlenmiştir. A köşesindeki yüke etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²)",
            "The sides of a rectangle ABCD are AB = {=3*s:0} cm and AD = {=4*s:0} cm. Three point charges of +{q} μC are fixed at corners B, C and D, and a point charge of +{Q} μC at corner A. What is the magnitude of the net electric force on the charge at A, in N? (k = 9·10⁹ N·m²/C²)",
            "Die Seiten eines Rechtecks ABCD sind AB = {=3*s:0} cm und AD = {=4*s:0} cm. Auf den Ecken B, C und D sind drei Punktladungen von je +{q} μC befestigt, auf der Ecke A eine Punktladung von +{Q} μC. Wie groß ist der Betrag der elektrischen Gesamtkraft auf die Ladung in A in N? (k = 9·10⁹ N·m²/C²)")),
          steps: X((w) => [
            w("Köşegen AC = 5s uzunluğundadır (3-4-5). Kuvvetler: F<sub>B</sub> = 90·{Q}·{q} / ({=3*s:0})² = {=90*Q*q/(9*s*s):2} N (AB boyunca), F<sub>D</sub> = 90·{Q}·{q} / ({=4*s:0})² = {=90*Q*q/(16*s*s):2} N (AD boyunca), F<sub>C</sub> = 90·{Q}·{q} / ({=5*s:0})² = {=90*Q*q/(25*s*s):2} N (AC boyunca).", "The diagonal AC has length 5s (3-4-5). Forces: F<sub>B</sub> = 90·{Q}·{q} / ({=3*s:0})² = {=90*Q*q/(9*s*s):2} N (along AB), F<sub>D</sub> = 90·{Q}·{q} / ({=4*s:0})² = {=90*Q*q/(16*s*s):2} N (along AD), F<sub>C</sub> = 90·{Q}·{q} / ({=5*s:0})² = {=90*Q*q/(25*s*s):2} N (along AC).", "Die Diagonale AC ist 5s lang (3-4-5). Kräfte: F<sub>B</sub> = 90·{Q}·{q} / ({=3*s:0})² = {=90*Q*q/(9*s*s):2} N (längs AB), F<sub>D</sub> = 90·{Q}·{q} / ({=4*s:0})² = {=90*Q*q/(16*s*s):2} N (längs AD), F<sub>C</sub> = 90·{Q}·{q} / ({=5*s:0})² = {=90*Q*q/(25*s*s):2} N (längs AC)."),
            w("Bileşenler: F<sub>x</sub> = F<sub>B</sub> + 0,6·F<sub>C</sub> = {=90*Q*q/(s*s)*(1/9+0.6/25):2} N, F<sub>y</sub> = F<sub>D</sub> + 0,8·F<sub>C</sub> = {=90*Q*q/(s*s)*(1/16+0.8/25):2} N; F = √(F<sub>x</sub>² + F<sub>y</sub>²) = {=90*Q*q/(s*s)*sqrt((1/9+0.6/25)^2+(1/16+0.8/25)^2):2} N.", "Components: F<sub>x</sub> = F<sub>B</sub> + 0.6·F<sub>C</sub> = {=90*Q*q/(s*s)*(1/9+0.6/25):2} N, F<sub>y</sub> = F<sub>D</sub> + 0.8·F<sub>C</sub> = {=90*Q*q/(s*s)*(1/16+0.8/25):2} N; F = √(F<sub>x</sub>² + F<sub>y</sub>²) = {=90*Q*q/(s*s)*sqrt((1/9+0.6/25)^2+(1/16+0.8/25)^2):2} N.", "Komponenten: F<sub>x</sub> = F<sub>B</sub> + 0,6·F<sub>C</sub> = {=90*Q*q/(s*s)*(1/9+0.6/25):2} N, F<sub>y</sub> = F<sub>D</sub> + 0,8·F<sub>C</sub> = {=90*Q*q/(s*s)*(1/16+0.8/25):2} N; F = √(F<sub>x</sub>² + F<sub>y</sub>²) = {=90*Q*q/(s*s)*sqrt((1/9+0.6/25)^2+(1/16+0.8/25)^2):2} N.")]),
        },
        { // k5 kare, B ve D (+), C (−): çekim ile itme yarışır
          vars: { Q: { values: [2, 3, 4, 5] }, q: { values: [2, 3, 4, 6] }, a: { values: [10, 20, 30, 40] } },
          where: "Q != q",
          answer: f0 + " * (sqrt(2) - 0.5)", decimals: 2, unit: "N",
          distractors: [f0 + " * (sqrt(2) + 0.5)", f0 + " * sqrt(2)", f0 + " * (sqrt(2) - 1)", f0 + " * (sqrt(2) - 0.25)"],
          figure: (v, f) => { const e = 44 + (50 * (v.a - 10)) / 30, x0 = 120, y0 = 30;
            return koseFig(f, { pts: [{ x: x0, y: y0 + e, q: 1, test: true, et: "+" + f.n(v.Q) + " μC (A)" }, { x: x0 + e, y: y0 + e, q: 1, et: "+" + f.n(v.q) + " μC (B)" }, { x: x0 + e, y: y0, q: -1, et: "−" + f.n(v.q) + " μC (C)" }, { x: x0, y: y0, q: 1, et: "+" + f.n(v.q) + " μC (D)" }], kenar: [[0, 1], [1, 2], [2, 3], [3, 0]], mid: ["a = " + f.n(v.a) + " cm"], ok: 0, h: 190 }); },
          text: X((w) => w("Kenar uzunluğu a = {a} cm olan ABCD karesinin köşelerine B ve D'ye +{q} μC, C'ye −{q} μC'luk noktasal yükler, A'ya ise +{Q} μC'luk bir noktasal yük sabitlenmiştir. A köşesindeki yüke etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10⁹ N·m²/C²; √2 ≈ 1,41)",
            "Point charges of +{q} μC at B and D and −{q} μC at C are fixed at the corners of a square ABCD of side a = {a} cm, and a point charge of +{Q} μC is fixed at A. What is the magnitude of the net electric force on the charge at A, in N? (k = 9·10⁹ N·m²/C²; √2 ≈ 1.41)",
            "Auf den Ecken eines Quadrats ABCD der Seitenlänge a = {a} cm sind Punktladungen befestigt: +{q} μC in B und D, −{q} μC in C; auf der Ecke A sitzt eine Punktladung von +{Q} μC. Wie groß ist der Betrag der elektrischen Gesamtkraft auf die Ladung in A in N? (k = 9·10⁹ N·m²/C²; √2 ≈ 1,41)")),
          steps: X((w) => [
            w("B ve D'nin itmeleri birbirine dik: F₁ = 90·{Q}·{q} / {a}² = {=90*Q*q/(a*a):2} N (her biri); bileşkeleri √2·F₁ = {=sqrt(2)*90*Q*q/(a*a):2} N, köşegen boyunca C'den uzağa doğrudur.", "The repulsions from B and D are at right angles: F₁ = 90·{Q}·{q} / {a}² = {=90*Q*q/(a*a):2} N each; their resultant √2·F₁ = {=sqrt(2)*90*Q*q/(a*a):2} N points along the diagonal, away from C.", "Die Abstoßungen von B und D stehen senkrecht zueinander: F₁ = 90·{Q}·{q} / {a}² = {=90*Q*q/(a*a):2} N je Ladung; ihre Resultierende √2·F₁ = {=sqrt(2)*90*Q*q/(a*a):2} N zeigt längs der Diagonale von C weg."),
            w("C'deki (−) yük A'yı çeker (√2·a uzaklıkta): F₂ = F₁ / 2 = {=45*Q*q/(a*a):2} N ve C'ye doğrudur, yani bileşkeye zıttır. F = √2·F₁ − F₂ = {=90*Q*q/(a*a)*(sqrt(2)-0.5):2} N.", "The (−) charge at C attracts A (at distance √2·a): F₂ = F₁ / 2 = {=45*Q*q/(a*a):2} N towards C, i.e. opposite to the resultant. F = √2·F₁ − F₂ = {=90*Q*q/(a*a)*(sqrt(2)-0.5):2} N.", "Die (−)-Ladung in C zieht A an (Abstand √2·a): F₂ = F₁ / 2 = {=45*Q*q/(a*a):2} N zu C hin, also der Resultierenden entgegengesetzt. F = √2·F₁ − F₂ = {=90*Q*q/(a*a)*(sqrt(2)-0.5):2} N.")]),
        },
      ],
    });
  }

  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
