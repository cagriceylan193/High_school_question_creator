// FİZİK · aile-9 (K14 parti 6): 11. sınıf elektrik alan (alan, denge, ivme) + 10. sınıf hareket (Galilei, x-t parabol, uzun cisim)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile9.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;

  // ===== Aile: elektrikalan-iki-yuk (iki noktasal yükün P'deki net alanı) — kolay + orta =====
  {
    const { X } = QB.ORTAK;
    // E(q nC, r cm) = 90·q/r² kN/C
    const E = (q, r) => "90 * " + q + " / (" + r + " * " + r + ")";
    const T = (e, d) => "{=" + e + ":" + (d === undefined ? 1 : d) + "}";
    const ok = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    const ab = (a) => a.map((e) => "abs(" + e + ")"); // çeldirici büyüklüğü (negatif çıkmasın)
    const K9 = "(k = 9·10⁹ N·m²/C²)";
    // doğru üstü şekil: pts [{x (cm), s, et}], P (cm), segs [[x1, x2, etiket]]
    const dogru = (f, o) => {
      const xs = o.pts.map((p) => p.x).concat([o.P]), mn = Math.min(...xs), mx = Math.max(...xs), W = 270, px = W / (mx - mn), x0 = 25, y = 40;
      const Xp = (c) => x0 + (c - mn) * px, s = f.svg(320, 112);
      const nd = o.pts.map((p) => ({ x: Xp(p.x), r: 12 })).concat([{ x: Xp(o.P), r: 0 }]).sort((a, b) => a.x - b.x);
      nd.slice(1).forEach((b, i) => s.add(f.line(nd[i].x + nd[i].r, y, b.x - b.r, y, "thin")));
      if (nd[0].r) s.add(f.line(nd[0].x - 26, y, nd[0].x - 12, y, "thin"));
      if (nd[nd.length - 1].r) s.add(f.line(nd[nd.length - 1].x + 12, y, nd[nd.length - 1].x + 26, y, "thin"));
      o.pts.forEach((p) => s.add(f.yuk(Xp(p.x), y, p.s, { et: p.et, etDy: 26 })));
      s.add(f.dot(Xp(o.P), y, 4), f.text(Xp(o.P), y - 17, "P", { halo: true }));
      o.segs.forEach(([a, b, l]) => s.add(f.dimH(Xp(a), Xp(b), 98, l, false, true)));
      return s;
    };
    // dik yerleşim: K solda, L yukarıda, P köşede (iki uzaklık eşit)
    const dikFig = (f, o) => {
      const s = f.svg(320, 150), px = 130, py = 112, a = 92;
      s.add(f.line(px - a + 12, py, px + 20, py, "thin"), f.line(px, py - a + 12, px, py + 14, "thin"));
      s.add(f.yuk(px - a, py, o.sk, { et: o.ek, etDy: 26 }), f.yuk(px, py - a, o.sl), f.text(px - 18, py - a, o.el, { a: "end" }));
      s.add(f.dot(px, py, 4), f.text(px + 12, py + 12, "P", { halo: true }));
      s.add(f.dimH(px - a, px, py - 24, o.r, false, true), f.dimV(px + 44, py - a, py, o.r, false, true));
      return s;
    };
    // kurgular: k1 K(+) P L(−) arada · k2 K(+) P L(+) arada · k3 K(+) L(−) P dışta · k4 K(−) L(−) P dışta · k5 dik K(−) L(+)

    // ---------- KOLAY: net alanın büyüklüğü ----------
    QB.add({
      id: "fiz11-elektrikalan-iki-yuk-net", subject: "fizik", topic: "elektrikalan", grade: 11, level: 1,
      aile: "elektrikalan-iki-yuk",
      unit: "kN/C", decimals: 1,
      scenarios: [
        { // k1 zıt işaretli iki yükün arasındaki nokta: alanlar aynı yönde, toplanır
          vars: { qa: { values: [2, 4, 5, 10] }, qb: { values: [2, 4, 5, 8, 10] }, ra: { values: [3, 5, 6, 10] }, rb: { values: [3, 5, 6, 10] } },
          where: ok(E("qa", "ra") + " + " + E("qb", "rb")),
          answer: E("qa", "ra") + " + " + E("qb", "rb"),
          distractors: ["abs(" + E("qa", "ra") + " - " + E("qb", "rb") + ")", "90 * qa / ra + 90 * qb / rb", E("qa", "ra"), "(" + E("qa", "ra") + " + " + E("qb", "rb") + ") / 10"],
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "+", et: "K: +" + f.$("qa") + " nC" }, { x: v.ra + v.rb, s: "−", et: "L: −" + f.$("qb") + " nC" }], P: v.ra, segs: [[0, v.ra, f.$("ra") + " cm"], [v.ra, v.ra + v.rb, f.$("rb") + " cm"]] }),
          text: X((w) => w("Havada bir doğru üzerinde bulunan K ve L noktalarına sırasıyla +{qa} nC ve −{qb} nC'luk noktasal yükler sabitlenmiştir. K'ye {ra} cm, L'ye {rb} cm uzaklıkta, iki yükün arasında kalan P noktasındaki net elektrik alanın büyüklüğü kaç kN/C'dur? " + K9,
            "Point charges of +{qa} nC and −{qb} nC are fixed at points K and L on a line in air. What is the magnitude of the net electric field, in kN/C, at point P between them, {ra} cm from K and {rb} cm from L? " + K9,
            "Auf einer Geraden in Luft sind in den Punkten K und L Punktladungen von +{qa} nC und −{qb} nC befestigt. Wie groß ist der Betrag des elektrischen Gesamtfeldes in kN/C im Punkt P zwischen ihnen, {ra} cm von K und {rb} cm von L entfernt? " + K9)),
          steps: X((w) => [
            w("E = k·q/r². P iki yükün arasında olduğundan +q'dan uzağa, −q'ya doğru gösteren alanlar aynı yöndedir; büyüklükleri toplanır.", "E = k·q/r². Between opposite charges the field of +q (away from it) and of −q (toward it) point the same way, so the magnitudes add.", "E = k·q/r². Zwischen den ungleichnamigen Ladungen zeigen beide Feldanteile in dieselbe Richtung; die Beträge addieren sich."),
            w(`E<sub>K</sub> = 9·10⁹·{qa}·10⁻⁹/({ra}·10⁻²)² = ${T(E("qa", "ra"))} kN/C, E<sub>L</sub> = ${T(E("qb", "rb"))} kN/C.`, `E<sub>K</sub> = 9·10⁹·{qa}·10⁻⁹/({ra}·10⁻²)² = ${T(E("qa", "ra"))} kN/C, E<sub>L</sub> = ${T(E("qb", "rb"))} kN/C.`, `E<sub>K</sub> = 9·10⁹·{qa}·10⁻⁹/({ra}·10⁻²)² = ${T(E("qa", "ra"))} kN/C, E<sub>L</sub> = ${T(E("qb", "rb"))} kN/C.`),
            w(`E = ${T(E("qa", "ra"))} + ${T(E("qb", "rb"))} = ${T(E("qa", "ra") + " + " + E("qb", "rb"))} kN/C.`, `E = ${T(E("qa", "ra"))} + ${T(E("qb", "rb"))} = ${T(E("qa", "ra") + " + " + E("qb", "rb"))} kN/C.`, `E = ${T(E("qa", "ra"))} + ${T(E("qb", "rb"))} = ${T(E("qa", "ra") + " + " + E("qb", "rb"))} kN/C.`)]),
        },
        { // k2 aynı işaretli iki yükün arası: alanlar zıt yönde, fark
          vars: { qa: { values: [4, 5, 8, 10] }, qb: { values: [2, 4, 5] }, ra: { values: [3, 5, 6] }, rb: { values: [3, 5, 6, 10] } },
          where: ok(E("qa", "ra")) + " and " + ok(E("qb", "rb")) + " and " + E("qa", "ra") + " != " + E("qb", "rb"),
          answer: "abs(" + E("qa", "ra") + " - " + E("qb", "rb") + ")",
          distractors: [E("qa", "ra") + " + " + E("qb", "rb"), "abs(90 * qa / ra - 90 * qb / rb)", E("qa", "ra"), "abs(" + E("qa", "ra") + " - " + E("qb", "rb") + ") * 10"],
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "+", et: "K: +" + f.$("qa") + " nC" }, { x: v.ra + v.rb, s: "+", et: "L: +" + f.$("qb") + " nC" }], P: v.ra, segs: [[0, v.ra, f.$("ra") + " cm"], [v.ra, v.ra + v.rb, f.$("rb") + " cm"]] }),
          text: X((w) => w("Bir sıvı damlalarını yüklemek için kullanılan iki küçük iletken küre, havada bir doğru üzerinde K ve L noktalarında bulunuyor ve ikisi de pozitif yüklüdür: K'nin yükü +{qa} nC, L'nin yükü +{qb} nC. Küreler noktasal yük sayılırsa K'ye {ra} cm, L'ye {rb} cm uzaklıkta, ikisinin arasındaki P noktasında net elektrik alan kaç kN/C olur? " + K9,
            "Two small conducting spheres used to charge liquid droplets sit at points K and L on a line in air; both are positive, K carries +{qa} nC and L carries +{qb} nC. Treating the spheres as point charges, what is the net electric field, in kN/C, at point P between them, {ra} cm from K and {rb} cm from L? " + K9,
            "Zwei kleine leitende Kugeln zum Aufladen von Flüssigkeitströpfchen befinden sich in Luft in den Punkten K und L auf einer Geraden; beide sind positiv, K trägt +{qa} nC, L trägt +{qb} nC. Wie groß ist das elektrische Gesamtfeld in kN/C im Punkt P zwischen ihnen, {ra} cm von K und {rb} cm von L entfernt, wenn man sie als Punktladungen auffasst? " + K9)),
          steps: X((w) => [
            w("İki yük de pozitif: K'nin alanı P'de L'ye doğru, L'nin alanı K'ye doğru gösterir. Alanlar zıt yönlüdür, büyüklükler birbirinden çıkarılır.", "Both charges are positive: K's field at P points toward L and L's field points toward K. The fields oppose, so the magnitudes subtract.", "Beide Ladungen sind positiv: Das Feld von K zeigt in P zu L, das von L zu K. Die Felder sind entgegengesetzt, die Beträge werden subtrahiert."),
            w(`E<sub>K</sub> = ${T(E("qa", "ra"))} kN/C, E<sub>L</sub> = ${T(E("qb", "rb"))} kN/C.`, `E<sub>K</sub> = ${T(E("qa", "ra"))} kN/C, E<sub>L</sub> = ${T(E("qb", "rb"))} kN/C.`, `E<sub>K</sub> = ${T(E("qa", "ra"))} kN/C, E<sub>L</sub> = ${T(E("qb", "rb"))} kN/C.`),
            w(`E = |${T(E("qa", "ra"))} − ${T(E("qb", "rb"))}| = ${T("abs(" + E("qa", "ra") + " - " + E("qb", "rb") + ")")} kN/C.`, `E = |${T(E("qa", "ra"))} − ${T(E("qb", "rb"))}| = ${T("abs(" + E("qa", "ra") + " - " + E("qb", "rb") + ")")} kN/C.`, `E = |${T(E("qa", "ra"))} − ${T(E("qb", "rb"))}| = ${T("abs(" + E("qa", "ra") + " - " + E("qb", "rb") + ")")} kN/C.`)]),
        },
        { // k3 zıt işaretli çift, P çiftin dışında: yakın yükün alanı baskın, fark
          vars: { qa: { values: [4, 5, 8, 10] }, qb: { values: [2, 4, 5] }, d: { values: [2, 3, 4, 5] }, r: { values: [2, 3, 4, 5, 6] } },
          where: ok(E("qa", "(d + r)")) + " and " + ok(E("qb", "r")) + " and " + E("qa", "(d + r)") + " != " + E("qb", "r"),
          answer: "abs(" + E("qa", "(d + r)") + " - " + E("qb", "r") + ")",
          distractors: [E("qa", "(d + r)") + " + " + E("qb", "r"), "abs(" + E("qa", "d") + " - " + E("qb", "r") + ")", E("qb", "r"), "abs(90 * qa / (d + r) - 90 * qb / r)"],
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "+", et: "K: +" + f.$("qa") + " nC" }, { x: v.d, s: "−", et: "L: −" + f.$("qb") + " nC" }], P: v.d + v.r, segs: [[0, v.d, f.$("d") + " cm"], [v.d, v.d + v.r, f.$("r") + " cm"]] }),
          text: X((w) => w("Bir elektrostatik deneyde K ve L noktalarındaki iki küçük küre havada bir doğru üzerinde {d} cm arayla yerleştirilmiştir: K'nin yükü +{qa} nC, L'nin yükü −{qb} nC. P noktası bu doğru üzerinde L'nin K'ye zıt tarafında, L'ye {r} cm uzaklıktadır. P'deki net elektrik alanın büyüklüğü kaç kN/C'dur? " + K9,
            "In an electrostatics experiment two small spheres at points K and L are placed {d} cm apart on a line in air: K carries +{qa} nC, L carries −{qb} nC. Point P lies on the same line on the far side of L from K, {r} cm from L. What is the magnitude of the net electric field at P, in kN/C? " + K9,
            "In einem Elektrostatikversuch liegen zwei kleine Kugeln in den Punkten K und L {d} cm voneinander entfernt auf einer Geraden in Luft: K trägt +{qa} nC, L trägt −{qb} nC. Der Punkt P liegt auf derselben Geraden hinter L (von K aus gesehen), {r} cm von L entfernt. Wie groß ist der Betrag des elektrischen Gesamtfeldes in P in kN/C? " + K9)),
          steps: X((w) => [
            w("P, K'ye {=d+r:0} cm, L'ye {r} cm uzaklıktadır. +q'nun alanı P'de sağa (K'den uzağa), −q'nun alanı L'ye doğru, yani sola gösterir: zıt yönlü, çıkarılır.", "P is {=d+r:0} cm from K and {r} cm from L. The field of +q at P points right (away from K), that of −q points toward L, i.e. left: they oppose and subtract.", "P ist {=d+r:0} cm von K und {r} cm von L entfernt. Das Feld von +q zeigt in P nach rechts (von K weg), das von −q zu L, also nach links: Die Felder sind entgegengesetzt, die Beträge werden subtrahiert."),
            w(`E<sub>K</sub> = 9·10⁹·{qa}·10⁻⁹/({=d+r:0}·10⁻²)² = ${T(E("qa", "(d + r)"))} kN/C, E<sub>L</sub> = ${T(E("qb", "r"))} kN/C.`, `E<sub>K</sub> = 9·10⁹·{qa}·10⁻⁹/({=d+r:0}·10⁻²)² = ${T(E("qa", "(d + r)"))} kN/C, E<sub>L</sub> = ${T(E("qb", "r"))} kN/C.`, `E<sub>K</sub> = 9·10⁹·{qa}·10⁻⁹/({=d+r:0}·10⁻²)² = ${T(E("qa", "(d + r)"))} kN/C, E<sub>L</sub> = ${T(E("qb", "r"))} kN/C.`),
            w(`E = |${T(E("qa", "(d + r)"))} − ${T(E("qb", "r"))}| = ${T("abs(" + E("qa", "(d + r)") + " - " + E("qb", "r") + ")")} kN/C.`, `E = |${T(E("qa", "(d + r)"))} − ${T(E("qb", "r"))}| = ${T("abs(" + E("qa", "(d + r)") + " - " + E("qb", "r") + ")")} kN/C.`, `E = |${T(E("qa", "(d + r)"))} − ${T(E("qb", "r"))}| = ${T("abs(" + E("qa", "(d + r)") + " - " + E("qb", "r") + ")")} kN/C.`)]),
        },
        { // k4 aynı işaretli (negatif) çift, P çiftin dışında: iki alan aynı yönde, toplanır
          vars: { qa: { values: [2, 4, 5, 10] }, qb: { values: [4, 5, 8, 10] }, d: { values: [2, 3, 4, 5] }, r: { values: [2, 3, 4, 5, 6] } },
          where: ok(E("qa", "(d + r)") + " + " + E("qb", "r")),
          answer: E("qa", "(d + r)") + " + " + E("qb", "r"),
          distractors: ["abs(" + E("qa", "(d + r)") + " - " + E("qb", "r") + ")", E("qa", "(d + r)") + " + " + E("qb", "d"), E("qb", "r"), "(" + E("qa", "(d + r)") + " + " + E("qb", "r") + ") * 10"],
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "−", et: "K: −" + f.$("qa") + " nC" }, { x: v.d, s: "−", et: "L: −" + f.$("qb") + " nC" }], P: v.d + v.r, segs: [[0, v.d, f.$("d") + " cm"], [v.d, v.d + v.r, f.$("r") + " cm"]] }),
          text: X((w) => w("Havada, bir doğru üzerinde birbirinden {d} cm uzaktaki K ve L noktalarında iki negatif yüklü toz parçacığı (noktasal yük) tutulmaktadır: K'de −{qa} nC, L'de −{qb} nC. Doğru üzerinde L'nin K'ye zıt tarafında, L'ye {r} cm uzaklıktaki P noktasında net elektrik alanın büyüklüğü kaç kN/C'dur? " + K9,
            "Two negatively charged dust particles (point charges) are held at points K and L, {d} cm apart on a line in air: −{qa} nC at K and −{qb} nC at L. What is the magnitude of the net electric field, in kN/C, at point P on the line beyond L (on the side away from K), {r} cm from L? " + K9,
            "In Luft sind zwei negativ geladene Staubteilchen (Punktladungen) in den Punkten K und L, {d} cm voneinander entfernt auf einer Geraden, festgehalten: −{qa} nC in K und −{qb} nC in L. Wie groß ist der Betrag des elektrischen Gesamtfeldes in kN/C im Punkt P auf der Geraden hinter L (von K abgewandt), {r} cm von L entfernt? " + K9)),
          steps: X((w) => [
            w("İki yük de negatif: P'de iki alan da yüklere doğru, yani aynı yönde (sola) gösterir; büyüklükler toplanır. P, K'ye {=d+r:0} cm, L'ye {r} cm uzaklıktadır.", "Both charges are negative: at P both fields point toward the charges, i.e. in the same direction (left), so the magnitudes add. P is {=d+r:0} cm from K and {r} cm from L.", "Beide Ladungen sind negativ: In P zeigen beide Felder zu den Ladungen hin, also in dieselbe Richtung (nach links); die Beträge addieren sich. P ist {=d+r:0} cm von K und {r} cm von L entfernt."),
            w(`E<sub>K</sub> = ${T(E("qa", "(d + r)"))} kN/C, E<sub>L</sub> = ${T(E("qb", "r"))} kN/C.`, `E<sub>K</sub> = ${T(E("qa", "(d + r)"))} kN/C, E<sub>L</sub> = ${T(E("qb", "r"))} kN/C.`, `E<sub>K</sub> = ${T(E("qa", "(d + r)"))} kN/C, E<sub>L</sub> = ${T(E("qb", "r"))} kN/C.`),
            w(`E = ${T(E("qa", "(d + r)") + " + " + E("qb", "r"))} kN/C.`, `E = ${T(E("qa", "(d + r)") + " + " + E("qb", "r"))} kN/C.`, `E = ${T(E("qa", "(d + r)") + " + " + E("qb", "r"))} kN/C.`)]),
        },
        { // k5 dik doğrultularda eşit uzaklık: alanlar birbirine dik, Pisagor (qa:qb = 3:4)
          vars: { m: { values: [1, 2, 3, 4] }, r: { values: [3, 6] } },
          answer: "450 * m / (r * r)",
          distractors: ["630 * m / (r * r)", "90 * m / (r * r)", "360 * m / (r * r)", "270 * m / (r * r)"],
          figure: (v, f) => dikFig(f, { sk: "−", sl: "+", ek: "K: −" + 3 * v.m + " nC", el: "L: +" + 4 * v.m + " nC", r: f.$("r") + " cm" }),
          text: X((w) => w("Havada, birbirine dik iki doğru üzerinde, kesişim noktası P'ye eşit uzaklıkta ({r} cm) K ve L noktalarında iki noktasal yük bulunuyor: K'de −{=3*m:0} nC, L'de +{=4*m:0} nC. P noktasındaki net elektrik alanın büyüklüğü kaç kN/C'dur? " + K9,
            "Two point charges sit at points K and L on two perpendicular lines in air, each {r} cm from their intersection P: −{=3*m:0} nC at K and +{=4*m:0} nC at L. What is the magnitude of the net electric field at P, in kN/C? " + K9,
            "In Luft liegen zwei Punktladungen in den Punkten K und L auf zwei zueinander senkrechten Geraden, jeweils {r} cm vom Schnittpunkt P entfernt: −{=3*m:0} nC in K und +{=4*m:0} nC in L. Wie groß ist der Betrag des elektrischen Gesamtfeldes in P in kN/C? " + K9)),
          steps: X((w) => [
            w("Alanlar P'de birbirine diktir; net alan büyüklükleri Pisagor ile birleşir. E<sub>K</sub> = 90·{=3*m:0}/{r}² = {=270*m/(r*r):1} kN/C, E<sub>L</sub> = 90·{=4*m:0}/{r}² = {=360*m/(r*r):1} kN/C.", "The two fields at P are perpendicular, so the magnitudes combine by Pythagoras. E<sub>K</sub> = 90·{=3*m:0}/{r}² = {=270*m/(r*r):1} kN/C, E<sub>L</sub> = 90·{=4*m:0}/{r}² = {=360*m/(r*r):1} kN/C.", "Die beiden Felder stehen in P senkrecht aufeinander; die Beträge werden nach Pythagoras zusammengesetzt. E<sub>K</sub> = 90·{=3*m:0}/{r}² = {=270*m/(r*r):1} kN/C, E<sub>L</sub> = 90·{=4*m:0}/{r}² = {=360*m/(r*r):1} kN/C."),
            w("E = √({=270*m/(r*r):1}² + {=360*m/(r*r):1}²) = {=450*m/(r*r):1} kN/C.", "E = √({=270*m/(r*r):1}² + {=360*m/(r*r):1}²) = {=450*m/(r*r):1} kN/C.", "E = √({=270*m/(r*r):1}² + {=360*m/(r*r):1}²) = {=450*m/(r*r):1} kN/C.")]),
        },
      ],
    });

    // ---------- ORTA: ters soru, bilinmeyen yükün büyüklüğü ----------
    QB.add({
      id: "fiz11-elektrikalan-iki-yuk-ters", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
      aile: "elektrikalan-iki-yuk",
      unit: "nC", decimals: 0,
      scenarios: [
        { // k1 zıt işaretli çiftin arası: toplam alan verilmiş, L'nin yükü
          vars: { qa: { values: [4, 5, 8, 10] }, qb: { values: [2, 4, 5, 8, 10] }, ra: { values: [3, 5, 6, 10] }, rb: { values: [3, 5, 6, 10] }, E: E("qa", "ra") + " + " + E("qb", "rb") },
          where: "ra != rb",
          answer: "qb",
          distractors: ab(["(E / 90 + qa / (ra * ra)) * rb * rb", "(E / 90 - qa / (ra * ra)) * rb", "E / 90 * rb * rb", "(E / 90 - qa / (ra * ra)) * ra * ra"]),
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "+", et: "K: +" + f.$("qa") + " nC" }, { x: v.ra + v.rb, s: "−", et: "L: −Q" }], P: v.ra, segs: [[0, v.ra, f.$("ra") + " cm"], [v.ra, v.ra + v.rb, f.$("rb") + " cm"]] }),
          text: X((w) => w("Havada bir doğru üzerindeki K noktasında +{qa} nC'luk, L noktasında ise büyüklüğü bilinmeyen negatif bir noktasal yük (−Q) bulunuyor. İki yükün arasındaki ve K'ye {ra} cm, L'ye {rb} cm uzaklıktaki P noktasında net elektrik alan {=E:1} kN/C ölçülüyor. Q kaç nC'dur? " + K9,
            "A +{qa} nC point charge sits at point K and a negative point charge of unknown size (−Q) at point L on a line in air. At point P between them, {ra} cm from K and {rb} cm from L, the net electric field is measured as {=E:1} kN/C. What is Q in nC? " + K9,
            "Im Punkt K einer Geraden in Luft sitzt eine Punktladung von +{qa} nC, im Punkt L eine negative Punktladung unbekannter Größe (−Q). Im Punkt P zwischen beiden, {ra} cm von K und {rb} cm von L entfernt, misst man ein elektrisches Gesamtfeld von {=E:1} kN/C. Wie groß ist Q in nC? " + K9)),
          steps: X((w) => [
            w("Arada, zıt yüklerin alanları aynı yöndedir: E = E<sub>K</sub> + E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{ra}² = {=" + E("qa", "ra") + ":1} kN/C.", "Between opposite charges the fields point the same way: E = E<sub>K</sub> + E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{ra}² = {=" + E("qa", "ra") + ":1} kN/C.", "Zwischen ungleichnamigen Ladungen zeigen die Felder gleich: E = E<sub>K</sub> + E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{ra}² = {=" + E("qa", "ra") + ":1} kN/C."),
            w("E<sub>L</sub> = {=E:1} − {=" + E("qa", "ra") + ":1} = {=" + E("qb", "rb") + ":1} kN/C.", "E<sub>L</sub> = {=E:1} − {=" + E("qa", "ra") + ":1} = {=" + E("qb", "rb") + ":1} kN/C.", "E<sub>L</sub> = {=E:1} − {=" + E("qa", "ra") + ":1} = {=" + E("qb", "rb") + ":1} kN/C."),
            w("Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.")]),
        },
        { // k2 aynı işaretli çiftin arası: net alan L'ye doğru, L'nin yükü
          vars: { qa: { values: [5, 8, 10, 20] }, qb: { values: [2, 4, 5, 8] }, ra: { values: [3, 5, 6] }, rb: { values: [3, 5, 6, 10] }, E: E("qa", "ra") + " - " + E("qb", "rb") },
          where: E("qa", "ra") + " > " + E("qb", "rb") + " and ra != rb",
          answer: "qb",
          distractors: ab(["(90 * qa / (ra * ra) + E) * rb * rb / 90", "(" + E("qa", "ra") + " - E) * rb / 90", "E * rb * rb / 90", "(" + E("qa", "ra") + " - E) * ra * ra / 90"]),
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "+", et: "K: +" + f.$("qa") + " nC" }, { x: v.ra + v.rb, s: "+", et: "L: +Q" }], P: v.ra, segs: [[0, v.ra, f.$("ra") + " cm"], [v.ra, v.ra + v.rb, f.$("rb") + " cm"]] }),
          text: X((w) => w("Bir doğru üzerinde K noktasında +{qa} nC'luk, L noktasında büyüklüğü bilinmeyen pozitif bir yük (+Q) bulunuyor. İkisinin arasındaki ve K'ye {ra} cm, L'ye {rb} cm uzaklıktaki P noktasında net elektrik alanın büyüklüğü {=E:1} kN/C ve yönü L'ye doğrudur. Q kaç nC'dur? " + K9,
            "A +{qa} nC charge is at point K and a positive charge of unknown size (+Q) at point L on a line. At point P between them, {ra} cm from K and {rb} cm from L, the net electric field has magnitude {=E:1} kN/C and points toward L. What is Q in nC? " + K9,
            "Im Punkt K einer Geraden liegt eine Ladung von +{qa} nC, im Punkt L eine positive Ladung unbekannter Größe (+Q). Im Punkt P zwischen beiden, {ra} cm von K und {rb} cm von L entfernt, hat das elektrische Gesamtfeld den Betrag {=E:1} kN/C und zeigt zu L. Wie groß ist Q in nC? " + K9)),
          steps: X((w) => [
            w("İki yük de pozitif, alanlar zıt yönlü. Net alan L'ye doğru olduğundan E = E<sub>K</sub> − E<sub>L</sub>. E<sub>K</sub> = {=" + E("qa", "ra") + ":1} kN/C.", "Both charges are positive, so the fields oppose. The net field points toward L, so E = E<sub>K</sub> − E<sub>L</sub>. E<sub>K</sub> = {=" + E("qa", "ra") + ":1} kN/C.", "Beide Ladungen sind positiv, die Felder sind entgegengesetzt. Das Gesamtfeld zeigt zu L, also E = E<sub>K</sub> − E<sub>L</sub>. E<sub>K</sub> = {=" + E("qa", "ra") + ":1} kN/C."),
            w("E<sub>L</sub> = {=" + E("qa", "ra") + ":1} − {=E:1} = {=" + E("qb", "rb") + ":1} kN/C.", "E<sub>L</sub> = {=" + E("qa", "ra") + ":1} − {=E:1} = {=" + E("qb", "rb") + ":1} kN/C.", "E<sub>L</sub> = {=" + E("qa", "ra") + ":1} − {=E:1} = {=" + E("qb", "rb") + ":1} kN/C."),
            w("Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.")]),
        },
        { // k3 zıt işaretli çift, P dışta, net alan K'den uzağa
          vars: { qa: { values: [10, 20, 25, 40] }, qb: { values: [2, 4, 5, 8] }, d: { values: [2, 3, 4] }, r: { values: [2, 3, 4, 5] }, E: E("qa", "(d + r)") + " - " + E("qb", "r") },
          where: E("qa", "(d + r)") + " > " + E("qb", "r") + " and " + ok(E("qa", "(d + r)")) + " and " + ok(E("qb", "r")),
          answer: "qb",
          distractors: ab(["(90 * qa / ((d + r) * (d + r)) + E) * r * r / 90", "(" + E("qa", "(d + r)") + " - E) * r / 90", "(" + E("qa", "d") + " - E) * r * r / 90", "E * r * r / 90"]),
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "+", et: "K: +" + f.$("qa") + " nC" }, { x: v.d, s: "−", et: "L: −Q" }], P: v.d + v.r, segs: [[0, v.d, f.$("d") + " cm"], [v.d, v.d + v.r, f.$("r") + " cm"]] }),
          text: X((w) => w("Havada bir doğru üzerinde, birbirinden {d} cm uzaktaki K ve L noktalarında sırasıyla +{qa} nC'luk ve büyüklüğü bilinmeyen negatif (−Q) noktasal yükler bulunuyor. Doğru üzerinde L'nin K'ye zıt tarafında, L'ye {r} cm uzaklıktaki P noktasında net elektrik alan K'den uzağa doğrudur ve büyüklüğü {=E:1} kN/C'dur. Q kaç nC'dur? " + K9,
            "A +{qa} nC point charge at K and a negative point charge of unknown size (−Q) at L lie {d} cm apart on a line in air. At point P on the line beyond L (away from K), {r} cm from L, the net electric field points away from K and has magnitude {=E:1} kN/C. What is Q in nC? " + K9,
            "Auf einer Geraden in Luft liegen im Abstand {d} cm eine Punktladung +{qa} nC in K und eine negative Punktladung unbekannter Größe (−Q) in L. Im Punkt P auf der Geraden hinter L (von K abgewandt), {r} cm von L entfernt, zeigt das elektrische Gesamtfeld von K weg und hat den Betrag {=E:1} kN/C. Wie groß ist Q in nC? " + K9)),
          steps: X((w) => [
            w("K'nin alanı P'de K'den uzağa, L'nin alanı L'ye doğru (zıt yönde). Net alan K'den uzağa: E = E<sub>K</sub> − E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "At P the field of K points away from K, that of L toward L (opposite). The net field points away from K: E = E<sub>K</sub> − E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "In P zeigt das Feld von K von K weg, das von L zu L hin (entgegengesetzt). Das Gesamtfeld zeigt von K weg: E = E<sub>K</sub> − E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C."),
            w("E<sub>L</sub> = {=" + E("qa", "(d + r)") + ":1} − {=E:1} = {=" + E("qb", "r") + ":1} kN/C.", "E<sub>L</sub> = {=" + E("qa", "(d + r)") + ":1} − {=E:1} = {=" + E("qb", "r") + ":1} kN/C.", "E<sub>L</sub> = {=" + E("qa", "(d + r)") + ":1} − {=E:1} = {=" + E("qb", "r") + ":1} kN/C."),
            w("Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.")]),
        },
        { // k4 aynı işaretli (negatif) çift, P dışta, toplam alan
          vars: { qa: { values: [2, 4, 5, 10] }, qb: { values: [4, 5, 8, 10] }, d: { values: [2, 3, 4, 5] }, r: { values: [2, 3, 4, 5, 6] }, E: E("qa", "(d + r)") + " + " + E("qb", "r") },
          where: ok(E("qa", "(d + r)")) + " and " + ok(E("qb", "r")),
          answer: "qb",
          distractors: ab(["(E - " + E("qa", "(d + r)") + ") * r / 90", "(E + " + E("qa", "(d + r)") + ") * r * r / 90", "(E - " + E("qa", "d") + ") * r * r / 90", "E * r * r / 90"]),
          figure: (v, f) => dogru(f, { pts: [{ x: 0, s: "−", et: "K: −" + f.$("qa") + " nC" }, { x: v.d, s: "−", et: "L: −Q" }], P: v.d + v.r, segs: [[0, v.d, f.$("d") + " cm"], [v.d, v.d + v.r, f.$("r") + " cm"]] }),
          text: X((w) => w("Bir doğru üzerinde {d} cm arayla duran K ve L noktalarındaki küçük cisimlerin ikisi de negatif yüklüdür: K'nin yükü −{qa} nC, L'nin yükü −Q (bilinmiyor). L'nin K'ye zıt tarafında, L'ye {r} cm uzaklıktaki P noktasında net elektrik alanın büyüklüğü {=E:1} kN/C ölçülüyor. Q kaç nC'dur? " + K9,
            "Two small objects at points K and L, {d} cm apart on a line, are both negatively charged: K carries −{qa} nC, L carries −Q (unknown). At point P on the line beyond L (away from K), {r} cm from L, the net electric field is measured as {=E:1} kN/C. What is Q in nC? " + K9,
            "Zwei kleine Körper in den Punkten K und L, {d} cm voneinander entfernt auf einer Geraden, sind beide negativ geladen: K trägt −{qa} nC, L trägt −Q (unbekannt). Im Punkt P auf der Geraden hinter L (von K abgewandt), {r} cm von L entfernt, misst man ein elektrisches Gesamtfeld von {=E:1} kN/C. Wie groß ist Q in nC? " + K9)),
          steps: X((w) => [
            w("İki yük de negatif; P'de iki alan da aynı yönde olduğundan E = E<sub>K</sub> + E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "Both charges are negative; at P the two fields point the same way, so E = E<sub>K</sub> + E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "Beide Ladungen sind negativ; in P zeigen die Felder gleich, also E = E<sub>K</sub> + E<sub>L</sub>. E<sub>K</sub> = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C."),
            w("E<sub>L</sub> = {=E:1} − {=" + E("qa", "(d + r)") + ":1} = {=" + E("qb", "r") + ":1} kN/C.", "E<sub>L</sub> = {=E:1} − {=" + E("qa", "(d + r)") + ":1} = {=" + E("qb", "r") + ":1} kN/C.", "E<sub>L</sub> = {=E:1} − {=" + E("qa", "(d + r)") + ":1} = {=" + E("qb", "r") + ":1} kN/C."),
            w("Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E<sub>L</sub>·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.")]),
        },
        { // k5 dik doğrultular: toplam alan ve K'nin yükü verilmiş, L'nin yükü
          vars: { s: { values: [1, 2, 3, 4] }, r: { values: [3, 6] }, qa: "s * r * r / 3", qb: "4 * s * r * r / 9", E: "50 * s" },
          answer: "qb",
          distractors: ab(["20 * s * r * r / 90", "50 * s * r * r / 90", "s * r * r / 3", "80 * s * r * r / 90"]),
          figure: (v, f) => dikFig(f, { sk: "−", sl: "+", ek: "K: −" + f.n(v.qa, 0) + " nC", el: "L: +Q", r: f.$("r") + " cm" }),
          text: X((w) => w("Havada, birbirine dik iki doğru üzerinde, kesişim noktası P'ye {r} cm uzaklıktaki K ve L noktalarında iki noktasal yük vardır: K'de −{=qa:0} nC, L'de +Q (bilinmiyor). P noktasında net elektrik alanın büyüklüğü {E} kN/C ise Q kaç nC'dur? " + K9,
            "Two point charges lie on two perpendicular lines in air, each {r} cm from their intersection P: −{=qa:0} nC at K and +Q (unknown) at L. If the magnitude of the net electric field at P is {E} kN/C, what is Q in nC? " + K9,
            "In Luft liegen zwei Punktladungen auf zwei zueinander senkrechten Geraden, jeweils {r} cm vom Schnittpunkt P entfernt: −{=qa:0} nC in K und +Q (unbekannt) in L. Beträgt das elektrische Gesamtfeld in P {E} kN/C, wie groß ist Q in nC? " + K9)),
          steps: X((w) => [
            w("Alanlar P'de dik: E² = E<sub>K</sub>² + E<sub>L</sub>². E<sub>K</sub> = 90·{=qa:0}/{r}² = {=30*s:0} kN/C.", "The fields at P are perpendicular: E² = E<sub>K</sub>² + E<sub>L</sub>². E<sub>K</sub> = 90·{=qa:0}/{r}² = {=30*s:0} kN/C.", "Die Felder in P stehen senkrecht: E² = E<sub>K</sub>² + E<sub>L</sub>². E<sub>K</sub> = 90·{=qa:0}/{r}² = {=30*s:0} kN/C."),
            w("E<sub>L</sub> = √({E}² − {=30*s:0}²) = {=40*s:0} kN/C.", "E<sub>L</sub> = √({E}² − {=30*s:0}²) = {=40*s:0} kN/C.", "E<sub>L</sub> = √({E}² − {=30*s:0}²) = {=40*s:0} kN/C."),
            w("Q = E<sub>L</sub>·r²/90 = {=40*s:0}·{r}²/90 = {=qb:0} nC.", "Q = E<sub>L</sub>·r²/90 = {=40*s:0}·{r}²/90 = {=qb:0} nC.", "Q = E<sub>L</sub>·r²/90 = {=40*s:0}·{r}²/90 = {=qb:0} nC.")]),
        },
      ],
    });
  }
  // ===== Aile: elektrikalan-denge (düzgün elektrik alanda yüklü cisim dengede) — kolay + orta =====
  {
    const { X } = QB.ORTAK;
    const ok = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    const TAN = "if(th == 37, 0.75, 4 / 3)", SIN = "if(th == 37, 0.6, 0.8)", COS = "if(th == 37, 0.8, 0.6)";
    const G10 = "(g = 10 m/s²)";
    // yatay düzgün alan okları (sol → sağ), x1..x2, y listesi
    const yatayE = (f, x1, x2, ys, et) => ys.map((y, i) => f.arrow(x1, y, x2, y, "acc", 7) + (i === 0 && et ? f.text((x1 + x2) / 2, y - 10, et, { halo: true }) : "")).join("");
    // k1: ipte asılı yüklü küre, yatay alan
    const fg1 = (v, f, q) => {
      const s = f.svg(320, 156);
      s.add(yatayE(f, 14, 66, [44, 76, 108], "E"), f.sarkac({ px: 190, py: 12, L: 104, aci: v.th, r: 10, ad: "+", adAci: v.th + "°", tavanW: 40 }));
      const bx = 190 + 104 * Math.sin((v.th * Math.PI) / 180);
      s.add(f.text(310, 132, "m = " + f.$("m") + " g", { a: "end" }));
      if (q) s.add(f.text(310, 148, "q = " + f.$("q") + " μC", { a: "end" }));
      return s;
    };
    // k2: yatay iki levha arasında havada asılı yüklü toz zerresi
    const fg2 = (v, f, q) => {
      const s = f.svg(320, 132);
      s.add(f.line(50, 22, 270, 22, "ln thick"), f.line(50, 108, 270, 108, "ln thick"));
      for (let x = 70; x <= 250; x += 36) s.add(f.text(x, 12, "−", { cls: "mut" }), f.text(x, 120, "+", { cls: "mut" }));
      s.add(f.arrow(96, 98, 96, 34, "acc", 8), f.text(108, 66, "E", { a: "start", halo: true }));
      s.add(f.top(190, 65, 6), f.text(206, q ? 57 : 65, "m = " + f.$("m") + " mg", { a: "start" }));
      if (q) s.add(f.text(206, 75, "q = " + f.$("q") + " nC", { a: "start" }));
      return s;
    };
    // k3: sürtünmesiz eğik düzlemde yüklü blok, yatay alan
    const fg3 = (v, f, q) => {
      const h = 96, L = h / Math.tan((v.th * Math.PI) / 180), s = f.svg(320, 152), x0 = 100;
      s.add(yatayE(f, 14, 66, [34, 62, 90], "E"), f.egikDuzlem({ x: x0, yb: 128, L, aci: v.th, yon: 1, zemin: true, aciEt: v.th + "°", blok: { s: 0.55, w: 36, h: 24, et: "q" } }));
      s.add(f.text(x0 + L / 2, 143, "m = " + f.$("m") + " kg" + (q ? ", q = " + f.$("q") + " mC" : ""), { cls: "mut" }));
      return s;
    };
    // k4: sürtünmeli yatay zeminde yüklü blok
    const fg4 = (v, f, q) => {
      const s = f.svg(320, 130);
      s.add(yatayE(f, 24, 90, [26, 52], "E"), f.zemin("plain", 20, 300, 106), f.nesne("block", 150, 72, 52, 34, "q"));
      s.add(f.text(176, 58, "m = " + f.$("m") + " kg" + (q ? ", q = " + f.$("q") + " mC" : ""), { halo: true }), f.text(160, 122, "μ_s = " + f.$("mu"), { cls: "mut" }));
      return s;
    };
    // k5: dinamometrede asılı yüklü cisim: alan yokken / alan varken
    const fg5 = (v, f, q) => {
      const s = f.svg(320, 150), yk = (x, oku) => s.add(f.tavan(x - 24, x + 24, 8), f.dinamometre(x, 8, oku, { uz: 18 }), f.top(x, 100, 9), f.text(x, 100, "+", { halo: true }));
      yk(80, f.$("G") + " N"); yk(240, f.$("T") + " N");
      s.add(f.text(80, 130, f.t({ tr: "alan yok", en: "no field", de: "kein Feld" }), { cls: "mut" }), f.text(240, 130, f.t({ tr: "alan var", en: "field on", de: "Feld an" }) + (q ? " (q = " + f.$("q") + " mC)" : ""), { cls: "mut" }));
      for (const x of [270, 288]) s.add(f.arrow(x, 112, x, 52, "acc", 7));
      s.add(f.text(303, 82, "E", { halo: true, a: "start" }));
      return s;
    };

    // ---------- KOLAY: elektriksel kuvvetin büyüklüğü ----------
    QB.add({
      id: "fiz11-elektrikalan-denge-kuvvet", subject: "fizik", topic: "elektrikalan", grade: 11, level: 1,
      aile: "elektrikalan-denge", unit: "N",
      scenarios: [
        { // k1 ipte asılı küre, yatay alan: F = m·g·tanθ
          vars: { m: { values: [3, 6, 9, 12] }, th: { values: [37, 53] } },
          answer: "10 * m * (" + TAN + ")", decimals: 1, unit: "mN",
          distractors: ["10 * m * (" + SIN + ")", "10 * m * (" + COS + ")", "10 * m / (" + TAN + ")", "10 * m"],
          figure: (v, f) => fg1(v, f, false),
          text: X((w) => w("Kütlesi {m} g olan yüklü küçük bir küre, yalıtkan bir ipin ucunda asılıdır. Yatay doğrultulu düzgün bir elektrik alanda küre, ip düşeyle {th}° açı yapacak biçimde dengededir. Küreye etki eden elektriksel kuvvetin büyüklüğü kaç mN'dur? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)",
            "A small charged sphere of mass {m} g hangs on an insulating string. In a horizontal uniform electric field it is in equilibrium with the string making {th}° with the vertical. What is the magnitude of the electric force on the sphere, in mN? (g = 10 m/s²; sin37° = 0.6; cos37° = 0.8)",
            "Eine kleine geladene Kugel der Masse {m} g hängt an einem isolierenden Faden. In einem waagerechten homogenen elektrischen Feld ist sie im Gleichgewicht, wobei der Faden {th}° mit der Senkrechten bildet. Wie groß ist der Betrag der elektrischen Kraft auf die Kugel in mN? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)")),
          steps: X((w) => [
            w("Küreye ağırlık (m·g, aşağı), ip gerilmesi (T) ve yatay elektriksel kuvvet (F) etki eder. Dengede T·cosθ = m·g, T·sinθ = F; bölünürse F = m·g·tanθ.", "Three forces act on the sphere: weight (m·g, down), tension T and the horizontal electric force F. In equilibrium T·cosθ = m·g and T·sinθ = F, so F = m·g·tanθ.", "Auf die Kugel wirken Gewichtskraft (m·g, nach unten), Fadenkraft T und die waagerechte elektrische Kraft F. Im Gleichgewicht gilt T·cosθ = m·g und T·sinθ = F, also F = m·g·tanθ."),
            w("m·g = {m}·10⁻³·10 = {=m*10:0}·10⁻³ N = {=10*m:0} mN; tan{th}° = {=if(th==37,0.75,1.3333):2}.", "m·g = {m}·10⁻³·10 = {=m*10:0}·10⁻³ N = {=10*m:0} mN; tan{th}° = {=if(th==37,0.75,1.3333):2}.", "m·g = {m}·10⁻³·10 = {=m*10:0}·10⁻³ N = {=10*m:0} mN; tan{th}° = {=if(th==37,0.75,1.3333):2}."),
            w("F = {=10*m:0}·tan{th}° = {=10*m*(" + TAN + "):1} mN.", "F = {=10*m:0}·tan{th}° = {=10*m*(" + TAN + "):1} mN.", "F = {=10*m:0}·tan{th}° = {=10*m*(" + TAN + "):1} mN.")]),
        },
        { // k2 yatay levhalar arasında asılı toz zerresi: F = m·g
          vars: { m: { values: [2, 3, 4, 5, 8] } },
          answer: "10 * m", decimals: 0, unit: "μN",
          distractors: ["m", "m / 10", "100 * m", "1000 * m"],
          figure: (v, f) => fg2(v, f, false),
          text: X((w) => w("Yatay ve birbirine paralel iki yüklü levha arasındaki düzgün elektrik alanda, kütlesi {m} mg olan yüklü bir toz zerresi havada durgun hâlde asılı kalıyor. Zerreye etki eden elektriksel kuvvetin büyüklüğü kaç μN'dur? (g = 10 m/s²)",
            "A charged dust particle of mass {m} mg hangs motionless in the air in the uniform electric field between two horizontal, parallel charged plates. What is the magnitude of the electric force on the particle, in μN? (g = 10 m/s²)",
            "Ein geladenes Staubteilchen der Masse {m} mg schwebt ruhig im homogenen elektrischen Feld zwischen zwei waagerechten, parallelen geladenen Platten. Wie groß ist der Betrag der elektrischen Kraft auf das Teilchen in μN? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Zerre durgun olduğundan net kuvvet sıfırdır: yukarı yönlü elektriksel kuvvet, aşağı yönlü ağırlığa eşittir.", "The particle is at rest, so the net force is zero: the upward electric force equals the downward weight.", "Das Teilchen ruht, die Gesamtkraft ist null: Die nach oben gerichtete elektrische Kraft ist gleich der Gewichtskraft."),
            w("F = m·g = {m}·10⁻⁶ kg · 10 m/s² = {=10*m:0}·10⁻⁶ N = {=10*m:0} μN.", "F = m·g = {m}·10⁻⁶ kg · 10 m/s² = {=10*m:0}·10⁻⁶ N = {=10*m:0} μN.", "F = m·g = {m}·10⁻⁶ kg · 10 m/s² = {=10*m:0}·10⁻⁶ N = {=10*m:0} μN.")]),
        },
        { // k3 sürtünmesiz eğik düzlem, yatay alan: F·cosθ = m·g·sinθ
          vars: { m: { values: [0.6, 0.8, 1.2, 1.5, 2.4] }, th: { values: [37, 53] } },
          where: ok("10 * m * (" + TAN + ")"),
          answer: "10 * m * (" + TAN + ")", decimals: 1, unit: "N",
          distractors: ["10 * m * (" + SIN + ")", "10 * m * (" + COS + ")", "10 * m / (" + TAN + ")", "10 * m"],
          figure: (v, f) => fg3(v, f, false),
          text: X((w) => w("Sürtünmesiz ve yalıtkan, {th}° eğimli bir eğik düzlemin üzerinde kütlesi {m} kg olan yüklü bir blok, yatay doğrultulu düzgün bir elektrik alan etkisinde durgun kalıyor. Bloğa etki eden elektriksel kuvvetin büyüklüğü kaç N'dur? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)",
            "A charged block of mass {m} kg rests on a frictionless insulating incline of {th}° in a horizontal uniform electric field. What is the magnitude of the electric force on the block, in N? (g = 10 m/s²; sin37° = 0.6; cos37° = 0.8)",
            "Ein geladener Block der Masse {m} kg ruht auf einer reibungsfreien, isolierenden schiefen Ebene mit {th}° Neigung in einem waagerechten homogenen elektrischen Feld. Wie groß ist der Betrag der elektrischen Kraft auf den Block in N? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)")),
          steps: X((w) => [
            w("Eğim boyunca denge: elektriksel kuvvetin (yatay) eğim doğrultusundaki bileşeni F·cosθ, ağırlığın bileşeni m·g·sinθ'ya eşittir.", "Equilibrium along the incline: the component of the horizontal electric force along the slope, F·cosθ, equals the weight component m·g·sinθ.", "Gleichgewicht längs der Ebene: Die Hangkomponente der waagerechten elektrischen Kraft, F·cosθ, ist gleich der Hangabtriebskraft m·g·sinθ."),
            w("F = m·g·tanθ = {=10*m:1} N · tan{th}° = {=10*m*(" + TAN + "):1} N.", "F = m·g·tanθ = {=10*m:1} N · tan{th}° = {=10*m*(" + TAN + "):1} N.", "F = m·g·tanθ = {=10*m:1} N · tan{th}° = {=10*m*(" + TAN + "):1} N.")]),
        },
        { // k4 sürtünmeli zemin: kaymak üzere F = μ_s·m·g
          vars: { m: { values: [1, 2, 4, 5] }, mu: { values: [0.2, 0.25, 0.4, 0.5] } },
          answer: "10 * m * mu", decimals: 1, unit: "N",
          distractors: ["m * mu", "10 * m / mu", "10 * m * (1 - mu)", "10 * m"],
          figure: (v, f) => fg4(v, f, false),
          text: X((w) => w("Yatay bir zeminde durgun duran kütlesi {m} kg olan yüklü bir blok ile zemin arasındaki statik sürtünme katsayısı {mu} olarak verilmiştir. Yatay doğrultulu düzgün elektrik alanın şiddeti yavaş yavaş artırılıyor; blok tam kaymak üzereyken ona etki eden elektriksel kuvvetin büyüklüğü kaç N'dur? (g = 10 m/s²)",
            "A charged block of mass {m} kg rests on a horizontal floor; the coefficient of static friction is {mu}. The strength of a horizontal uniform electric field is slowly increased. What is the electric force on the block, in N, at the moment it is about to slide? (g = 10 m/s²)",
            "Ein geladener Block der Masse {m} kg ruht auf einem waagerechten Boden; die Haftreibungszahl beträgt {mu}. Die Stärke eines waagerechten homogenen elektrischen Feldes wird langsam erhöht. Wie groß ist die elektrische Kraft auf den Block in N, kurz bevor er zu rutschen beginnt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kaymak üzere olduğunda elektriksel kuvvet, en büyük statik sürtünme kuvvetine eşittir: F = μ<sub>s</sub>·N, N = m·g.", "At the point of sliding the electric force equals the maximum static friction: F = μ<sub>s</sub>·N with N = m·g.", "Kurz vor dem Rutschen ist die elektrische Kraft gleich der maximalen Haftreibungskraft: F = μ<sub>s</sub>·N mit N = m·g."),
            w("F = {mu}·{m}·10 = {=10*m*mu:1} N.", "F = {mu}·{m}·10 = {=10*m*mu:1} N.", "F = {mu}·{m}·10 = {=10*m*mu:1} N.")]),
        },
        { // k5 dinamometre: alan açılınca okuma azalır, fark elektriksel kuvvet
          vars: { G: { values: [4, 5, 6, 8] }, T: { values: [1.5, 2, 2.5, 3] } },
          answer: "G - T", decimals: 1, unit: "N",
          distractors: ["G + T", "T", "G", "G * T"],
          figure: (v, f) => fg5(v, f, false),
          text: X((w) => w("Dinamometreye asılı yüklü bir cisim, elektrik alan yokken dinamometreyi {G} N gösteriyor. Düşey doğrultulu, yukarı yönlü düzgün bir elektrik alan oluşturulunca cisim durgun kalıyor ve dinamometre {T} N gösteriyor. Cisme etki eden elektriksel kuvvetin büyüklüğü kaç N'dur?",
            "A charged object hangs from a spring balance, which reads {G} N when there is no electric field. When a vertical, upward uniform field is applied the object stays at rest and the balance reads {T} N. What is the magnitude of the electric force on the object, in N?",
            "Ein geladener Körper hängt an einem Federkraftmesser, der ohne elektrisches Feld {G} N anzeigt. Wird ein senkrechtes, nach oben gerichtetes homogenes Feld eingeschaltet, bleibt der Körper in Ruhe und der Kraftmesser zeigt {T} N. Wie groß ist der Betrag der elektrischen Kraft auf den Körper in N?")),
          steps: X((w) => [
            w("Alan yokken dinamometre ağırlığı gösterir: G = {G} N. Alan varken cisim dengede: T + F = G.", "Without a field the balance shows the weight: G = {G} N. With the field the object is in equilibrium: T + F = G.", "Ohne Feld zeigt der Kraftmesser das Gewicht: G = {G} N. Mit Feld herrscht Gleichgewicht: T + F = G."),
            w("F = G − T = {G} − {T} = {=G-T:1} N.", "F = G − T = {G} − {T} = {=G-T:1} N.", "F = G − T = {G} − {T} = {=G-T:1} N.")]),
        },
      ],
    });

    // ---------- ORTA: ters soru, elektrik alan şiddeti (kN/C) ----------
    const ab = (a) => a.map((e) => "abs(" + e + ")");
    QB.add({
      id: "fiz11-elektrikalan-denge-siddet", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
      aile: "elektrikalan-denge",
      unit: "kN/C", decimals: 1,
      scenarios: [
        { // k1 ipli küre: E = m·g·tanθ / q
          vars: { m: { values: [3, 6, 9, 12] }, th: { values: [37, 53] }, q: { values: [2, 3, 4, 5, 6] } },
          where: ok("10 * m * (" + TAN + ") / q"),
          answer: "10 * m * (" + TAN + ") / q",
          distractors: ab(["10 * m / q", "10 * m * (" + TAN + ")", "10 * m / (q * (" + TAN + "))", "10 * m * (" + SIN + ") / q"]),
          figure: (v, f) => fg1(v, f, true),
          text: X((w) => w("Kütlesi {m} g ve yükü +{q} μC olan küçük bir küre, yalıtkan ipin ucunda asılıdır. Yatay doğrultulu düzgün bir elektrik alanda küre, ip düşeyle {th}° açı yapacak biçimde dengededir. Elektrik alanın şiddeti kaç kN/C'dur? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)",
            "A small sphere of mass {m} g and charge +{q} μC hangs on an insulating string. In a horizontal uniform electric field it is in equilibrium with the string at {th}° to the vertical. What is the strength of the electric field, in kN/C? (g = 10 m/s²; sin37° = 0.6; cos37° = 0.8)",
            "Eine kleine Kugel der Masse {m} g und der Ladung +{q} μC hängt an einem isolierenden Faden. In einem waagerechten homogenen elektrischen Feld ist sie im Gleichgewicht, wobei der Faden {th}° mit der Senkrechten bildet. Wie groß ist die elektrische Feldstärke in kN/C? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)")),
          steps: X((w) => [
            w("Dengede F = m·g·tanθ ve F = q·E olduğundan E = m·g·tanθ / q.", "In equilibrium F = m·g·tanθ and F = q·E, so E = m·g·tanθ / q.", "Im Gleichgewicht gilt F = m·g·tanθ und F = q·E, also E = m·g·tanθ / q."),
            w("F = {=10*m:0} mN · tan{th}° = {=10*m*(" + TAN + "):1} mN; E = {=10*m*(" + TAN + "):1}·10⁻³ / ({q}·10⁻⁶) = {=10*m*(" + TAN + ")/q:1} kN/C.", "F = {=10*m:0} mN · tan{th}° = {=10*m*(" + TAN + "):1} mN; E = {=10*m*(" + TAN + "):1}·10⁻³ / ({q}·10⁻⁶) = {=10*m*(" + TAN + ")/q:1} kN/C.", "F = {=10*m:0} mN · tan{th}° = {=10*m*(" + TAN + "):1} mN; E = {=10*m*(" + TAN + "):1}·10⁻³ / ({q}·10⁻⁶) = {=10*m*(" + TAN + ")/q:1} kN/C.")]),
        },
        { // k2 levhalar arası askıda toz: E = m·g/q
          vars: { m: { values: [2, 3, 4, 5, 8] }, q: { values: [2, 4, 5, 8, 10] } },
          where: ok("10 * m / q"),
          answer: "10 * m / q",
          distractors: ab(["m / q", "10 * m * q", "100 * m / q", "m * q / 10"]),
          figure: (v, f) => fg2(v, f, true),
          text: X((w) => w("Yatay ve paralel iki levha arasındaki düzgün elektrik alanda, kütlesi {m} mg ve yükü +{q} nC olan bir toz zerresi havada durgun hâlde asılı kalıyor. Levhalar arasındaki elektrik alanın şiddeti kaç kN/C'dur? (g = 10 m/s²)",
            "A dust particle of mass {m} mg and charge +{q} nC hangs motionless in the uniform electric field between two horizontal parallel plates. What is the strength of the field, in kN/C? (g = 10 m/s²)",
            "Ein Staubteilchen der Masse {m} mg und der Ladung +{q} nC schwebt ruhig im homogenen elektrischen Feld zwischen zwei waagerechten parallelen Platten. Wie groß ist die Feldstärke in kN/C? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Dengede q·E = m·g ⇒ E = m·g / q.", "In equilibrium q·E = m·g ⇒ E = m·g / q.", "Im Gleichgewicht q·E = m·g ⇒ E = m·g / q."),
            w("E = {m}·10⁻⁶·10 / ({q}·10⁻⁹) = {=10*m/q:1}·10³ N/C = {=10*m/q:1} kN/C.", "E = {m}·10⁻⁶·10 / ({q}·10⁻⁹) = {=10*m/q:1}·10³ N/C = {=10*m/q:1} kN/C.", "E = {m}·10⁻⁶·10 / ({q}·10⁻⁹) = {=10*m/q:1}·10³ N/C = {=10*m/q:1} kN/C.")]),
        },
        { // k3 eğik düzlem: E = m·g·tanθ / q
          vars: { m: { values: [0.6, 0.8, 1.2, 1.5, 2.4] }, th: { values: [37, 53] }, q: { values: [2, 3, 4, 5, 6] } },
          where: ok("10 * m * (" + TAN + ") / q"),
          answer: "10 * m * (" + TAN + ") / q",
          distractors: ab(["10 * m * (" + SIN + ") / q", "10 * m / q", "10 * m * (" + TAN + ")", "10 * m / ((" + TAN + ") * q)"]),
          figure: (v, f) => fg3(v, f, true),
          text: X((w) => w("Sürtünmesiz ve yalıtkan, {th}° eğimli bir eğik düzlemin üzerindeki kütlesi {m} kg ve yükü +{q} mC olan blok, yatay doğrultulu düzgün bir elektrik alanda durgun kalıyor. Elektrik alanın şiddeti kaç kN/C'dur? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)",
            "A block of mass {m} kg and charge +{q} mC rests on a frictionless insulating incline of {th}° in a horizontal uniform electric field. What is the strength of the field, in kN/C? (g = 10 m/s²; sin37° = 0.6; cos37° = 0.8)",
            "Ein Block der Masse {m} kg und der Ladung +{q} mC ruht auf einer reibungsfreien, isolierenden schiefen Ebene mit {th}° Neigung in einem waagerechten homogenen elektrischen Feld. Wie groß ist die Feldstärke in kN/C? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8)")),
          steps: X((w) => [
            w("Eğim boyunca denge: q·E·cosθ = m·g·sinθ ⇒ E = m·g·tanθ / q.", "Equilibrium along the slope: q·E·cosθ = m·g·sinθ ⇒ E = m·g·tanθ / q.", "Gleichgewicht längs der Ebene: q·E·cosθ = m·g·sinθ ⇒ E = m·g·tanθ / q."),
            w("E = {=10*m*(" + TAN + "):1} N / ({q}·10⁻³ C) = {=10*m*(" + TAN + ")/q:1}·10³ N/C = {=10*m*(" + TAN + ")/q:1} kN/C.", "E = {=10*m*(" + TAN + "):1} N / ({q}·10⁻³ C) = {=10*m*(" + TAN + ")/q:1}·10³ N/C = {=10*m*(" + TAN + ")/q:1} kN/C.", "E = {=10*m*(" + TAN + "):1} N / ({q}·10⁻³ C) = {=10*m*(" + TAN + ")/q:1}·10³ N/C = {=10*m*(" + TAN + ")/q:1} kN/C.")]),
        },
        { // k4 sürtünmeli zemin, kaymak üzere: E = μ_s·m·g / q
          vars: { m: { values: [1, 2, 4, 5] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, q: { values: [2, 4, 5, 8] } },
          where: ok("10 * m * mu / q"),
          answer: "10 * m * mu / q",
          distractors: ab(["m * mu / q", "10 * m / (mu * q)", "10 * m * (1 - mu) / q", "10 * m * mu * q"]),
          figure: (v, f) => fg4(v, f, true),
          text: X((w) => w("Yatay bir zeminde duran kütlesi {m} kg ve yükü +{q} mC olan blok ile zemin arasındaki statik sürtünme katsayısı {mu} olarak verilmiştir. Yatay doğrultulu düzgün elektrik alanın şiddeti yavaş yavaş artırılıyor ve blok tam kaymak üzereyken alanın şiddeti kaç kN/C olur? (g = 10 m/s²)",
            "A block of mass {m} kg and charge +{q} mC rests on a horizontal floor; the coefficient of static friction is {mu}. A horizontal uniform field is slowly strengthened. What is the field strength, in kN/C, when the block is about to slide? (g = 10 m/s²)",
            "Ein Block der Masse {m} kg und der Ladung +{q} mC ruht auf einem waagerechten Boden; die Haftreibungszahl beträgt {mu}. Ein waagerechtes homogenes Feld wird langsam verstärkt. Wie groß ist die Feldstärke in kN/C, kurz bevor der Block rutscht? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kaymak üzere: q·E = μ<sub>s</sub>·m·g ⇒ E = μ<sub>s</sub>·m·g / q.", "At the point of sliding: q·E = μ<sub>s</sub>·m·g ⇒ E = μ<sub>s</sub>·m·g / q.", "Kurz vor dem Rutschen: q·E = μ<sub>s</sub>·m·g ⇒ E = μ<sub>s</sub>·m·g / q."),
            w("E = {mu}·{m}·10 / ({q}·10⁻³) = {=10*m*mu/q:1}·10³ N/C = {=10*m*mu/q:1} kN/C.", "E = {mu}·{m}·10 / ({q}·10⁻³) = {=10*m*mu/q:1}·10³ N/C = {=10*m*mu/q:1} kN/C.", "E = {mu}·{m}·10 / ({q}·10⁻³) = {=10*m*mu/q:1}·10³ N/C = {=10*m*mu/q:1} kN/C.")]),
        },
        { // k5 dinamometre: E = (G − T) / q
          vars: { G: { values: [4, 5, 6, 8] }, T: { values: [1.5, 2, 2.5, 3] }, q: { values: [2, 4, 5, 10] } },
          where: ok("(G - T) / q"),
          answer: "(G - T) / q",
          distractors: ab(["(G + T) / q", "G / q", "T / q", "(G - T) * q"]),
          figure: (v, f) => fg5(v, f, true),
          text: X((w) => w("Yükü +{q} mC olan bir cisim dinamometreye asılıdır. Elektrik alan yokken dinamometre {G} N gösterir. Düşey doğrultulu, yukarı yönlü düzgün bir elektrik alan oluşturulunca cisim durgun kalır ve dinamometre {T} N gösterir. Elektrik alanın şiddeti kaç kN/C'dur?",
            "An object of charge +{q} mC hangs from a spring balance, which reads {G} N with no field. When a vertical, upward uniform field is applied the object stays at rest and the balance reads {T} N. What is the strength of the field, in kN/C?",
            "Ein Körper der Ladung +{q} mC hängt an einem Federkraftmesser, der ohne Feld {G} N anzeigt. Wird ein senkrechtes, nach oben gerichtetes homogenes Feld eingeschaltet, bleibt der Körper in Ruhe und der Kraftmesser zeigt {T} N. Wie groß ist die Feldstärke in kN/C?")),
          steps: X((w) => [
            w("Alan varken denge: T + q·E = G ⇒ E = (G − T) / q.", "With the field on: T + q·E = G ⇒ E = (G − T) / q.", "Mit Feld: T + q·E = G ⇒ E = (G − T) / q."),
            w("E = ({G} − {T}) / ({q}·10⁻³) = {=(G-T)/q:1}·10³ N/C = {=(G-T)/q:1} kN/C.", "E = ({G} − {T}) / ({q}·10⁻³) = {=(G-T)/q:1}·10³ N/C = {=(G-T)/q:1} kN/C.", "E = ({G} − {T}) / ({q}·10⁻³) = {=(G-T)/q:1}·10³ N/C = {=(G-T)/q:1} kN/C.")]),
        },
      ],
    });
  }
  // ===== Aile: elektrikalan-ivme (düzgün elektrik alanda yüklü cismin ivmesi) — kolay + orta =====
  {
    const { X } = QB.ORTAK;
    const ok = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    const ab = (a) => a.map((e) => "abs(" + e + ")");
    const SN = "if(th == 30, 0.5, 0.6)";
    const yE = (f, x1, x2, ys) => ys.map((y, i) => f.arrow(x1, y, x2, y, "acc", 7) + (i === 0 ? f.text((x1 + x2) / 2, y - 10, "E", { halo: true }) : "")).join("");
    const lab2 = (f, x, y, a, b, anchor) => f.text(x, y, a, { a: anchor || "start" }) + (b ? f.text(x, y + 18, b, { a: anchor || "start" }) : "");
    // k1: sürtünmesiz yüzeyde yüklü küçük blok
    const fg1 = (v, f) => {
      const s = f.svg(320, 130);
      s.add(yE(f, 24, 100, [26, 52]), f.zemin("plain", 16, 304, 108), f.nesne("block", 150, 72, 50, 36, "+"), f.text(175, 60, "m = " + f.$("m") + " g, q = " + f.$("q") + " μC", { halo: true }), f.text(160, 124, f.t({ tr: "sürtünmesiz", en: "frictionless", de: "reibungsfrei" }), { cls: "mut" }));
      return s;
    };
    // k2: düşey, yukarı yönlü alanda serbest bırakılan yüklü top
    const fg2 = (v, f) => {
      const s = f.svg(320, 150);
      s.add(f.ground(40, 280, 134), f.arrow(70, 126, 70, 24, "acc", 8), f.arrow(96, 126, 96, 24, "acc", 8), f.text(112, 76, "E", { halo: true, a: "start" }));
      s.add(f.top(190, 123, 10), f.text(190, 123, "+", { halo: true }), f.text(206, 100, "m = " + f.$("m") + " g", { a: "start" }), f.text(206, 78, "q = " + f.$("q") + " μC", { a: "start" }));
      return s;
    };
    // k3: yatay iki levha arasına paralel giren yüklü toz parçacığı (yörünge eğrisi)
    const fg3 = (v, f) => {
      const s = f.svg(320, 150), pts = [];
      for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([60 + 190 * t, 78 - 34 * t * t]); }
      s.add(f.line(50, 26, 270, 26, "ln thick"), f.line(50, 112, 270, 112, "ln thick"));
      for (let x = 70; x <= 250; x += 36) s.add(f.text(x, 16, "−", { cls: "mut" }), f.text(x, 124, "+", { cls: "mut" }));
      s.add(f.arrow(14, 78, 56, 78, "ln", 8), f.curve(pts, "plot"), f.dot(60, 78, 4));
      s.add(f.arrow(272, 100, 272, 44, "acc", 7), f.text(284, 72, "E", { halo: true, a: "start" }));
      s.add(f.text(160, 140, "m = " + f.$("m") + " mg, q = " + f.$("q") + " nC", { cls: "mut" }));
      return s;
    };
    // k4: kumlu zeminde (sürtünmeli) yüklü araba
    const fg4 = (v, f) => {
      const s = f.svg(320, 130);
      s.add(yE(f, 24, 100, [26, 52]), f.zemin("hali", 16, 304, 108), f.nesne("sled", 150, 72, 56, 36, "+"), f.text(178, 60, "m = " + f.$("m") + " g, q = " + f.$("q") + " μC", { halo: true }), f.text(232, 92, "μ = " + f.$("mu"), { a: "start", halo: true }));
      return s;
    };
    // k5: sürtünmesiz eğik düzlem, alan eğim boyunca yukarı
    const fg5 = (v, f) => {
      const a = (v.th * Math.PI) / 180, h = 90, L = h / Math.tan(a), x0 = 110, yb = 126, s = f.svg(320, 150);
      const o = { x: x0, yb, L, aci: v.th, yon: 1, zemin: true, aciEt: v.th + "°", blok: { s: 0.5, w: 34, h: 22, et: "+" } };
      s.add(f.egikDuzlem(o));
      const ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);
      [28, 52].forEach((d, i) => { const [px, py] = f.egikNokta(o, 0.16 + 0.0 * i); s.add(f.arrow(px + nx * d, py + ny * d, px + nx * d + ux * 58, py + ny * d + uy * 58, "acc", 7)); });
      const [px, py] = f.egikNokta(o, 0.16);
      s.add(f.text(px + nx * 64 + ux * 14, py + ny * 64 + uy * 14, "E", { halo: true }));
      s.add(f.text(16, 24, "m = " + f.$("m") + " g", { a: "start" }), f.text(16, 44, "q = " + f.$("q") + " μC", { a: "start" }));
      return s;
    };
    const gfu = "(g = 10 m/s²)";

    // ---------- KOLAY: ivmenin büyüklüğü ----------
    QB.add({
      id: "fiz11-elektrikalan-ivme-kuvvet", subject: "fizik", topic: "elektrikalan", grade: 11, level: 1,
      aile: "elektrikalan-ivme", unit: "m/s²", decimals: 1,
      scenarios: [
        { // k1 sürtünmesiz ray: a = qE/m
          vars: { q: { values: [2, 3, 4, 5] }, E: { values: [2, 4, 5, 10] }, m: { values: [5, 10, 20, 25, 40] } },
          where: ok("q * E / m"),
          answer: "q * E / m",
          distractors: ab(["q * E", "q * E * m", "q * E / (10 * m)", "q * E / m * 10"]),
          figure: fg1,
          text: X((w) => w("Sürtünmesiz yatay bir yüzeyde duran, kütlesi {m} g ve yükü +{q} μC olan küçük bir blok, yüzeye paralel ve şiddeti {E} kN/C olan düzgün bir elektrik alanda serbest bırakılıyor. Bloğun ivmesinin büyüklüğü kaç m/s²'dir?",
            "A small block of mass {m} g and charge +{q} μC rests on a frictionless horizontal surface and is released in a uniform electric field of {E} kN/C parallel to the surface. What is the magnitude of the block's acceleration, in m/s²?",
            "Ein kleiner Block der Masse {m} g und der Ladung +{q} μC liegt auf einer reibungsfreien waagerechten Fläche und wird in einem homogenen elektrischen Feld der Stärke {E} kN/C parallel zur Fläche losgelassen. Wie groß ist der Betrag der Beschleunigung des Blocks in m/s²?")),
          steps: X((w) => [
            w("Bloğa yatayda yalnızca elektriksel kuvvet etki eder: F = q·E = {q}·10⁻⁶ · {E}·10³ = {=q*E:0}·10⁻³ N = {=q*E:0} mN.", "Horizontally only the electric force acts on the block: F = q·E = {q}·10⁻⁶ · {E}·10³ = {=q*E:0}·10⁻³ N = {=q*E:0} mN.", "Waagerecht wirkt nur die elektrische Kraft: F = q·E = {q}·10⁻⁶ · {E}·10³ = {=q*E:0}·10⁻³ N = {=q*E:0} mN."),
            w("a = F/m = {=q*E:0}·10⁻³ / ({m}·10⁻³) = {=q*E/m:1} m/s².", "a = F/m = {=q*E:0}·10⁻³ / ({m}·10⁻³) = {=q*E/m:1} m/s².", "a = F/m = {=q*E:0}·10⁻³ / ({m}·10⁻³) = {=q*E/m:1} m/s².")]),
        },
        { // k2 düşey, yukarı alan: a = qE/m − g
          vars: { q: { values: [5, 8, 10, 20] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [2, 4, 5, 10] } },
          where: "q * E > 10 * m and " + ok("(q * E - 10 * m) / m"),
          answer: "(q * E - 10 * m) / m",
          distractors: ab(["q * E / m", "(q * E + 10 * m) / m", "abs(10 - q * E / m)", "q * E - 10 * m"]),
          figure: fg2,
          text: X((w) => w("Kütlesi {m} g ve yükü +{q} μC olan küçük bir top, düşey ve yukarı yönlü, şiddeti {E} kN/C olan düzgün bir elektrik alanda serbest bırakılıyor. Topun ivmesinin büyüklüğü kaç m/s²'dir? " + gfu,
            "A small ball of mass {m} g and charge +{q} μC is released in a vertical, upward uniform electric field of {E} kN/C. What is the magnitude of the ball's acceleration, in m/s²? " + gfu,
            "Eine kleine Kugel der Masse {m} g und der Ladung +{q} μC wird in einem senkrechten, nach oben gerichteten homogenen elektrischen Feld der Stärke {E} kN/C losgelassen. Wie groß ist der Betrag der Beschleunigung der Kugel in m/s²? " + gfu)),
          steps: X((w) => [
            w("Yukarı: F = q·E = {=q*E:0} mN. Aşağı: ağırlık m·g = {=10*m:0} mN. Net kuvvet yukarıdır (F > m·g).", "Up: F = q·E = {=q*E:0} mN. Down: weight m·g = {=10*m:0} mN. The net force is upward (F > m·g).", "Nach oben: F = q·E = {=q*E:0} mN. Nach unten: Gewicht m·g = {=10*m:0} mN. Die Gesamtkraft zeigt nach oben (F > m·g)."),
            w("a = (F − m·g)/m = ({=q*E:0} − {=10*m:0})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*m)/m:1} m/s².", "a = (F − m·g)/m = ({=q*E:0} − {=10*m:0})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*m)/m:1} m/s².", "a = (F − m·g)/m = ({=q*E:0} − {=10*m:0})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*m)/m:1} m/s².")]),
        },
        { // k3 levhalar arası parçacık: ağırlık önemsiz, a = qE/m
          vars: { q: { values: [20, 40, 50, 100] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [1, 2, 4, 5] } },
          where: ok("q * E / m"),
          answer: "q * E / m", decimals: 0,
          distractors: ab(["q * E", "q * E / (1000 * m)", "q * E / m / 10", "q * E / m * 10"]),
          figure: fg3,
          text: X((w) => w("Yatay ve paralel iki levha arasında şiddeti {E} kN/C olan düzgün bir elektrik alan vardır. Kütlesi {m} mg ve yükü +{q} nC olan bir toz parçacığı levhalara paralel doğrultuda bu bölgeye giriyor ve üstteki levhaya doğru sapıyor. Parçacığa etki eden ağırlık ihmal edildiğine göre sapma yönündeki ivmenin büyüklüğü kaç m/s²'dir?",
            "A uniform electric field of {E} kN/C exists between two horizontal parallel plates. A dust particle of mass {m} mg and charge +{q} nC enters the region parallel to the plates and is deflected toward the upper plate. Neglecting its weight, what is the magnitude of the acceleration in the direction of deflection, in m/s²?",
            "Zwischen zwei waagerechten parallelen Platten herrscht ein homogenes elektrisches Feld der Stärke {E} kN/C. Ein Staubteilchen der Masse {m} mg und der Ladung +{q} nC tritt parallel zu den Platten in den Bereich ein und wird zur oberen Platte abgelenkt. Wie groß ist der Betrag der Beschleunigung in Ablenkrichtung in m/s², wenn man das Gewicht vernachlässigt?")),
          steps: X((w) => [
            w("Ağırlık ihmal edildiğinden alan doğrultusunda yalnızca elektriksel kuvvet vardır: F = q·E = {q}·10⁻⁹ · {E}·10³ = {=q*E:0}·10⁻⁶ N.", "With the weight neglected, only the electric force acts along the field: F = q·E = {q}·10⁻⁹ · {E}·10³ = {=q*E:0}·10⁻⁶ N.", "Bei vernachlässigtem Gewicht wirkt in Feldrichtung nur die elektrische Kraft: F = q·E = {q}·10⁻⁹ · {E}·10³ = {=q*E:0}·10⁻⁶ N."),
            w("a = F/m = {=q*E:0}·10⁻⁶ / ({m}·10⁻⁶) = {=q*E/m:0} m/s².", "a = F/m = {=q*E:0}·10⁻⁶ / ({m}·10⁻⁶) = {=q*E/m:0} m/s².", "a = F/m = {=q*E:0}·10⁻⁶ / ({m}·10⁻⁶) = {=q*E/m:0} m/s².")]),
        },
        { // k4 sürtünmeli zemin: a = (qE − μ·m·g)/m
          vars: { q: { values: [10, 20, 25, 40] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [10, 20, 25, 40] }, mu: { values: [0.1, 0.2, 0.25, 0.4] } },
          where: "q * E > 10 * mu * m and " + ok("(q * E - 10 * mu * m) / m"),
          answer: "(q * E - 10 * mu * m) / m",
          distractors: ab(["q * E / m", "(q * E + 10 * mu * m) / m", "q * E - 10 * mu * m", "(q * E - 10 * m) / m"]),
          figure: fg4,
          text: X((w) => w("Yatay bir kum zemin üzerinde duran, kütlesi {m} g ve yükü +{q} μC olan küçük bir kızak, yatay ve şiddeti {E} kN/C olan düzgün bir elektrik alanda hızlanıyor. Kızak ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre kızağın ivmesinin büyüklüğü kaç m/s²'dir? " + gfu,
            "A small sled of mass {m} g and charge +{q} μC on a horizontal sandy floor accelerates in a horizontal uniform electric field of {E} kN/C. The coefficient of kinetic friction between sled and floor is {mu}. What is the magnitude of the sled's acceleration, in m/s²? " + gfu,
            "Ein kleiner Schlitten der Masse {m} g und der Ladung +{q} μC beschleunigt auf einem waagerechten Sandboden in einem waagerechten homogenen elektrischen Feld der Stärke {E} kN/C. Die Gleitreibungszahl zwischen Schlitten und Boden beträgt {mu}. Wie groß ist der Betrag der Beschleunigung in m/s²? " + gfu)),
          steps: X((w) => [
            w("Yatayda elektriksel kuvvet F = q·E = {=q*E:0} mN ileri, kinetik sürtünme f = μ·m·g = {=10*mu*m:1} mN geri yöndedir.", "Horizontally the electric force F = q·E = {=q*E:0} mN acts forward and the kinetic friction f = μ·m·g = {=10*mu*m:1} mN acts backward.", "Waagerecht wirkt die elektrische Kraft F = q·E = {=q*E:0} mN vorwärts und die Gleitreibung f = μ·m·g = {=10*mu*m:1} mN rückwärts."),
            w("a = (F − f)/m = ({=q*E:0} − {=10*mu*m:1})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*mu*m)/m:1} m/s².", "a = (F − f)/m = ({=q*E:0} − {=10*mu*m:1})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*mu*m)/m:1} m/s².", "a = (F − f)/m = ({=q*E:0} − {=10*mu*m:1})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*mu*m)/m:1} m/s².")]),
        },
        { // k5 sürtünmesiz eğik düzlem, alan eğim boyunca yukarı: a = qE/m − g·sinθ
          vars: { q: { values: [10, 20, 25, 40] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [10, 20, 25, 40] }, th: { values: [30, 37] } },
          where: "q * E > 10 * m * (" + SN + ") and " + ok("(q * E - 10 * m * (" + SN + ")) / m"),
          answer: "(q * E - 10 * m * (" + SN + ")) / m",
          distractors: ab(["q * E / m", "(q * E + 10 * m * (" + SN + ")) / m", "q * E / m - 10", "q * E - 10 * m * (" + SN + ")"]),
          figure: fg5,
          text: X((w) => w("Sürtünmesiz, yalıtkan ve {th}° eğimli bir eğik düzlemin üzerinde duran, kütlesi {m} g ve yükü +{q} μC olan blok, eğim doğrultusunda yukarı yönlü ve şiddeti {E} kN/C olan düzgün bir elektrik alanda serbest bırakılıyor. Bloğun ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6)",
            "A block of mass {m} g and charge +{q} μC rests on a frictionless insulating incline of {th}° and is released in a uniform electric field of {E} kN/C directed up along the slope. What is the magnitude of the block's acceleration, in m/s²? (g = 10 m/s²; sin30° = 0.5; sin37° = 0.6)",
            "Ein Block der Masse {m} g und der Ladung +{q} μC liegt auf einer reibungsfreien, isolierenden schiefen Ebene mit {th}° Neigung und wird in einem homogenen elektrischen Feld der Stärke {E} kN/C losgelassen, das den Hang hinaufzeigt. Wie groß ist der Betrag der Beschleunigung des Blocks in m/s²? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6)")),
          steps: X((w) => [
            w("Eğim boyunca yukarı: F = q·E = {=q*E:0} mN. Aşağı: m·g·sinθ = {=10*m*(" + SN + "):1} mN.", "Up the slope: F = q·E = {=q*E:0} mN. Down the slope: m·g·sinθ = {=10*m*(" + SN + "):1} mN.", "Den Hang hinauf: F = q·E = {=q*E:0} mN. Den Hang hinab: m·g·sinθ = {=10*m*(" + SN + "):1} mN."),
            w("a = (F − m·g·sinθ)/m = ({=q*E:0} − {=10*m*(" + SN + "):1})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*m*(" + SN + "))/m:1} m/s².", "a = (F − m·g·sinθ)/m = ({=q*E:0} − {=10*m*(" + SN + "):1})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*m*(" + SN + "))/m:1} m/s².", "a = (F − m·g·sinθ)/m = ({=q*E:0} − {=10*m*(" + SN + "):1})·10⁻³ / ({m}·10⁻³) = {=(q*E-10*m*(" + SN + "))/m:1} m/s².")]),
        },
      ],
    });

    // ---------- ORTA: ters soru, elektrik alan şiddeti (kN/C) ----------
    QB.add({
      id: "fiz11-elektrikalan-ivme-siddet", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
      aile: "elektrikalan-ivme", unit: "kN/C", decimals: 1,
      scenarios: [
        { // k1 sürtünmesiz ray: E = m·a/q
          vars: { q: { values: [2, 3, 4, 5] }, E: { values: [2, 4, 5, 10] }, m: { values: [5, 10, 20, 25, 40] }, A: "q * E / m" },
          where: ok("q * E / m"),
          answer: "E",
          distractors: ab(["m * A * q", "m * A / (1000 * q)", "A * q / m", "m * A / (10 * q)"]),
          figure: (v, f) => fg1(v, f),
          text: X((w) => w("Sürtünmesiz yatay bir yüzeyde duran, kütlesi {m} g ve yükü +{q} μC olan küçük bir blok, yüzeye paralel düzgün bir elektrik alanda serbest bırakılınca {=A:1} m/s² ivmeyle hareket ediyor. Elektrik alanın şiddeti kaç kN/C'dur?",
            "A small block of mass {m} g and charge +{q} μC on a frictionless horizontal surface is released in a uniform electric field parallel to the surface and accelerates at {=A:1} m/s². What is the strength of the field, in kN/C?",
            "Ein kleiner Block der Masse {m} g und der Ladung +{q} μC auf einer reibungsfreien waagerechten Fläche wird in einem homogenen elektrischen Feld parallel zur Fläche losgelassen und beschleunigt mit {=A:1} m/s². Wie groß ist die Feldstärke in kN/C?")),
          steps: X((w) => [
            w("F = m·a = {m}·10⁻³ · {=A:1} = {=m*A:1}·10⁻³ N ve F = q·E.", "F = m·a = {m}·10⁻³ · {=A:1} = {=m*A:1}·10⁻³ N and F = q·E.", "F = m·a = {m}·10⁻³ · {=A:1} = {=m*A:1}·10⁻³ N und F = q·E."),
            w("E = F/q = {=m*A:1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = F/q = {=m*A:1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = F/q = {=m*A:1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.")]),
        },
        { // k2 düşey alan: E = m(a + g)/q
          vars: { q: { values: [5, 8, 10, 20] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [2, 4, 5, 10] }, A: "(q * E - 10 * m) / m" },
          where: "q * E > 10 * m and " + ok("(q * E - 10 * m) / m"),
          answer: "E",
          distractors: ab(["m * A / q", "m * (A - 10) / q", "m * (A + 10) * q", "m * (A + 10) / (10 * q)"]),
          figure: (v, f) => fg2(v, f),
          text: X((w) => w("Kütlesi {m} g ve yükü +{q} μC olan küçük bir top, düşey ve yukarı yönlü düzgün bir elektrik alanda serbest bırakılınca yukarı doğru {=A:1} m/s² ivmeyle hareket ediyor. Elektrik alanın şiddeti kaç kN/C'dur? " + gfu,
            "A small ball of mass {m} g and charge +{q} μC is released in a vertical, upward uniform electric field and accelerates upward at {=A:1} m/s². What is the strength of the field, in kN/C? " + gfu,
            "Eine kleine Kugel der Masse {m} g und der Ladung +{q} μC wird in einem senkrechten, nach oben gerichteten homogenen elektrischen Feld losgelassen und beschleunigt mit {=A:1} m/s² nach oben. Wie groß ist die Feldstärke in kN/C? " + gfu)),
          steps: X((w) => [
            w("Yukarı yönde: q·E − m·g = m·a ⇒ q·E = m·(a + g) = {m}·10⁻³ · ({=A:1} + 10) = {=m*(A+10):1}·10⁻³ N.", "Upward: q·E − m·g = m·a ⇒ q·E = m·(a + g) = {m}·10⁻³ · ({=A:1} + 10) = {=m*(A+10):1}·10⁻³ N.", "Nach oben: q·E − m·g = m·a ⇒ q·E = m·(a + g) = {m}·10⁻³ · ({=A:1} + 10) = {=m*(A+10):1}·10⁻³ N."),
            w("E = {=m*(A+10):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = {=m*(A+10):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = {=m*(A+10):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.")]),
        },
        { // k3 levhalar arası: E = m·a/q
          vars: { q: { values: [20, 40, 50, 100] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [1, 2, 4, 5] }, A: "q * E / m" },
          where: ok("q * E / m"),
          answer: "E",
          distractors: ab(["m * A * q", "m * A / (1000 * q)", "m * A / (10 * q)", "A * q / m"]),
          figure: (v, f) => fg3(v, f),
          text: X((w) => w("Yatay ve paralel iki levha arasındaki düzgün elektrik alana, kütlesi {m} mg ve yükü +{q} nC olan bir toz parçacığı levhalara paralel giriyor ve alan doğrultusunda {=A:0} m/s² ivmeyle sapıyor. Ağırlık ihmal edildiğine göre levhalar arasındaki elektrik alanın şiddeti kaç kN/C'dur?",
            "A dust particle of mass {m} mg and charge +{q} nC enters the uniform field between two horizontal parallel plates parallel to them and is deflected along the field with an acceleration of {=A:0} m/s². Neglecting its weight, what is the strength of the field between the plates, in kN/C?",
            "Ein Staubteilchen der Masse {m} mg und der Ladung +{q} nC tritt parallel in das homogene Feld zwischen zwei waagerechten parallelen Platten ein und wird in Feldrichtung mit {=A:0} m/s² beschleunigt. Wie groß ist die Feldstärke zwischen den Platten in kN/C, wenn man das Gewicht vernachlässigt?")),
          steps: X((w) => [
            w("Ağırlık ihmal: q·E = m·a = {m}·10⁻⁶ · {=A:0} = {=m*A:0}·10⁻⁶ N.", "Weight neglected: q·E = m·a = {m}·10⁻⁶ · {=A:0} = {=m*A:0}·10⁻⁶ N.", "Gewicht vernachlässigt: q·E = m·a = {m}·10⁻⁶ · {=A:0} = {=m*A:0}·10⁻⁶ N."),
            w("E = {=m*A:0}·10⁻⁶ / ({q}·10⁻⁹) = {E}·10³ N/C = {E} kN/C.", "E = {=m*A:0}·10⁻⁶ / ({q}·10⁻⁹) = {E}·10³ N/C = {E} kN/C.", "E = {=m*A:0}·10⁻⁶ / ({q}·10⁻⁹) = {E}·10³ N/C = {E} kN/C.")]),
        },
        { // k4 sürtünmeli zemin: E = m(a + μg)/q
          vars: { q: { values: [10, 20, 25, 40] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [10, 20, 25, 40] }, mu: { values: [0.1, 0.2, 0.25, 0.4] }, A: "(q * E - 10 * mu * m) / m" },
          where: "q * E > 10 * mu * m and " + ok("(q * E - 10 * mu * m) / m"),
          answer: "E",
          distractors: ab(["m * A / q", "m * (A - 10 * mu) / q", "m * (A + 10) / q", "m * (A + mu) / q"]),
          figure: (v, f) => fg4(v, f),
          text: X((w) => w("Yatay bir kum zemin üzerindeki, kütlesi {m} g ve yükü +{q} μC olan küçük bir kızak, yatay bir düzgün elektrik alanda {=A:1} m/s² ivmeyle hızlanıyor. Kızak ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre elektrik alanın şiddeti kaç kN/C'dur? " + gfu,
            "A small sled of mass {m} g and charge +{q} μC on a horizontal sandy floor accelerates at {=A:1} m/s² in a horizontal uniform electric field. The coefficient of kinetic friction is {mu}. What is the strength of the field, in kN/C? " + gfu,
            "Ein kleiner Schlitten der Masse {m} g und der Ladung +{q} μC auf einem waagerechten Sandboden beschleunigt in einem waagerechten homogenen elektrischen Feld mit {=A:1} m/s². Die Gleitreibungszahl beträgt {mu}. Wie groß ist die Feldstärke in kN/C? " + gfu)),
          steps: X((w) => [
            w("q·E − μ·m·g = m·a ⇒ q·E = m·(a + μ·g) = {m}·10⁻³ · ({=A:1} + {=10*mu:1}) = {=m*(A+10*mu):1}·10⁻³ N.", "q·E − μ·m·g = m·a ⇒ q·E = m·(a + μ·g) = {m}·10⁻³ · ({=A:1} + {=10*mu:1}) = {=m*(A+10*mu):1}·10⁻³ N.", "q·E − μ·m·g = m·a ⇒ q·E = m·(a + μ·g) = {m}·10⁻³ · ({=A:1} + {=10*mu:1}) = {=m*(A+10*mu):1}·10⁻³ N."),
            w("E = {=m*(A+10*mu):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = {=m*(A+10*mu):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = {=m*(A+10*mu):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.")]),
        },
        { // k5 eğik düzlem: E = m(a + g·sinθ)/q
          vars: { q: { values: [10, 20, 25, 40] }, E: { values: [2, 4, 5, 8, 10] }, m: { values: [10, 20, 25, 40] }, th: { values: [30, 37] }, A: "(q * E - 10 * m * (" + SN + ")) / m" },
          where: "q * E > 10 * m * (" + SN + ") and " + ok("(q * E - 10 * m * (" + SN + ")) / m"),
          answer: "E",
          distractors: ab(["m * A / q", "m * (A - 10 * (" + SN + ")) / q", "m * (A + 10) / q", "m * (A + 10 * (1 - (" + SN + "))) / q"]),
          figure: (v, f) => fg5(v, f),
          text: X((w) => w("Sürtünmesiz, yalıtkan ve {th}° eğimli bir eğik düzlemin üzerindeki kütlesi {m} g ve yükü +{q} μC olan blok, eğim doğrultusunda yukarı yönlü düzgün bir elektrik alanda serbest bırakılınca eğim boyunca yukarı doğru {=A:1} m/s² ivmeyle hareket ediyor. Elektrik alanın şiddeti kaç kN/C'dur? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6)",
            "A block of mass {m} g and charge +{q} μC on a frictionless insulating incline of {th}° is released in a uniform electric field directed up along the slope and accelerates up the slope at {=A:1} m/s². What is the strength of the field, in kN/C? (g = 10 m/s²; sin30° = 0.5; sin37° = 0.6)",
            "Ein Block der Masse {m} g und der Ladung +{q} μC auf einer reibungsfreien, isolierenden schiefen Ebene mit {th}° Neigung wird in einem homogenen elektrischen Feld losgelassen, das den Hang hinaufzeigt, und beschleunigt mit {=A:1} m/s² den Hang hinauf. Wie groß ist die Feldstärke in kN/C? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6)")),
          steps: X((w) => [
            w("Eğim boyunca: q·E − m·g·sinθ = m·a ⇒ q·E = m·(a + g·sinθ) = {m}·10⁻³ · ({=A:1} + {=10*(" + SN + "):1}) = {=m*(A+10*(" + SN + ")):1}·10⁻³ N.", "Along the slope: q·E − m·g·sinθ = m·a ⇒ q·E = m·(a + g·sinθ) = {m}·10⁻³ · ({=A:1} + {=10*(" + SN + "):1}) = {=m*(A+10*(" + SN + ")):1}·10⁻³ N.", "Längs des Hangs: q·E − m·g·sinθ = m·a ⇒ q·E = m·(a + g·sinθ) = {m}·10⁻³ · ({=A:1} + {=10*(" + SN + "):1}) = {=m*(A+10*(" + SN + ")):1}·10⁻³ N."),
            w("E = {=m*(A+10*(" + SN + ")):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = {=m*(A+10*(" + SN + ")):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.", "E = {=m*(A+10*(" + SN + ")):1}·10⁻³ / ({q}·10⁻⁶) = {E}·10³ N/C = {E} kN/C.")]),
        },
      ],
    });
  }
  // ===== Aile: hareket-galilei (durgun hâlden sabit ivmeli hareket: yol t² ile, ardışık aralıklar 1:3:5) — kolay + zor =====
  {
    const { X } = QB.ORTAK;
    const ab = (a) => a.map((e) => "abs(" + e + ")");
    // Ölçekli şerit çizimleri: pts [{x (m), et}], dims [[xa, xb, etiket]]
    const hatay = (f, o) => {
      const xmax = Math.max(...o.pts.map((p) => p.x)), x0 = 72, W = 232, yg = 74, s = f.svg(320, 138), P = (x) => x0 + (x / xmax) * W;
      s.add(o.duz ? f.line(8, yg, 312, yg) : f.ground(8, 312, yg));
      if (o.nesne === "car") s.add(f.car(16, yg - 4, 42)); else if (o.nesne === "kosucu") s.add(f.kosucu(40, yg));
      let prev = -99, hi = false;
      o.pts.forEach((p) => {
        const px = P(p.x); hi = px - prev < 40 ? !hi : false; prev = px;
        s.add(o.bayrak && p.bay ? f.bayrak(px, yg) : f.dot(px, yg, 3), p.et ? f.text(px, p.bay ? yg - 44 : yg - (hi ? 50 : 34), p.et, { halo: true }) : "");
        if (!hi && p.et && !p.bay) s.add(f.line(px, yg - 28, px, yg - 8, "thin"));
      });
      (o.dims || []).forEach(([a, b, l, lv]) => s.add(f.dimH(P(a), P(b), 104 + (lv || 0) * 22, l, false, true)));
      return s;
    };
    const hegik = (f, o) => {
      const a = (o.aci * Math.PI) / 180, Lp = 200, L = Lp * Math.cos(a), x0 = 50, yb = 112, xmax = Math.max(...o.pts.map((p) => p.x)), s = f.svg(320, 126);
      const g = { x: x0, yb, L, aci: o.aci, yon: -1, aciEt: "" };
      s.add(f.line(x0 - 10, yb, x0 + L + 20, yb, "thin"), f.egikDuzlem(g));
      o.pts.forEach((p) => {
        const [px, py] = f.egikNokta(g, 1 - p.x / xmax);
        s.add(f.dot(px, py, 3.5), p.et ? f.text(px + 10 * Math.sin(a) + 4, py - 12 * Math.cos(a) - 6, p.et, { a: "start", halo: true }) : "");
      });
      (o.dims || []).forEach(([xa, xb, l]) => {
        const [ax, ay] = f.egikNokta(g, 1 - xa / xmax), [bx2, by2] = f.egikNokta(g, 1 - xb / xmax), ox = 16 * Math.sin(a), oy = -16 * Math.cos(a), tk = 4;
        s.add(f.line(ax + ox, ay + oy, bx2 + ox, by2 + oy, "thin"), f.line(ax + ox - tk * Math.sin(a), ay + oy + tk * Math.cos(a), ax + ox + tk * Math.sin(a), ay + oy - tk * Math.cos(a), "thin"), f.line(bx2 + ox - tk * Math.sin(a), by2 + oy + tk * Math.cos(a), bx2 + ox + tk * Math.sin(a), by2 + oy - tk * Math.cos(a), "thin"),
          f.text((ax + bx2) / 2 + ox - 8, (ay + by2) / 2 + oy - 18, l, { a: "start", halo: true }));
      });
      return s;
    };
    const hdusey = (f, o) => {
      const xmax = Math.max(...o.pts.map((p) => p.x)), Hh = 106, yb = 130, Y = (x) => yb - (x / xmax) * Hh, s = f.svg(320, 142);
      s.add(f.line(110, 14, 110, yb), f.line(172, 14, 172, yb), f.line(90, yb, 202, yb, "ln thick"), f.rect(112, yb - 22, 58, 22, "obj"), f.text(141, yb - 11, o.kabin, { size: 11 }));
      o.pts.forEach((p) => s.add(f.line(104, Y(p.x), 110, Y(p.x), "thin"), p.et ? f.text(98, Y(p.x), p.et, { a: "end", halo: true }) : ""));
      (o.dims || []).forEach(([a, b, l, lv]) => s.add(f.dimV(196 + (lv || 0) * 50, Y(a), Y(b), l, false, true)));
      return s;
    };
    const tablo = (f, o) => { const s = f.svg(320, 92); s.add(f.table(10, 8, o.w, 36, o.rows)); return s; };

    // ---------- KOLAY: yol ∝ t² ----------
    QB.add({
      id: "fiz10-hareket-galilei-yol", subject: "fizik", topic: "hareket", grade: 10, level: 1,
      aile: "hareket-galilei", decimals: 1, unit: "m",
      scenarios: [
        { // k1 otomobil: ilk T s'de x1 → ilk nT s'de
          vars: { T: { values: [1, 2] }, x1: { values: [2, 3, 4, 5] }, n: { values: [2, 3] } },
          answer: "n * n * x1", unit: "m",
          distractors: ab(["n * x1", "(2 * n - 1) * x1", "n * n * n * x1", "n * n * x1 + x1"]),
          figure: (v, f) => hatay(f, { nesne: "car", pts: [{ x: 0, et: "0" }, { x: v.x1, et: f.$("T") + " s" }, { x: v.n * v.n * v.x1, et: f.n(v.n * v.T, 0) + " s" }], dims: [[0, v.x1, f.$("x1") + " m"], [0, v.n * v.n * v.x1, "x = ?", 1]] }),
          text: X((w) => w("Durgun hâlden sabit ivmeyle harekete geçen bir otomobil, ilk {T} s içinde {x1} m yol alıyor. Otomobilin harekete başladığı andan itibaren ilk {=n*T:0} s içinde aldığı yol kaç m'dir?",
            "A car starting from rest with constant acceleration covers {x1} m in the first {T} s. How far, in m, does it travel in the first {=n*T:0} s from the start?",
            "Ein aus der Ruhe mit konstanter Beschleunigung anfahrendes Auto legt in den ersten {T} s {x1} m zurück. Welche Strecke legt es in den ersten {=n*T:0} s nach dem Start zurück (in m)?")),
          steps: X((w) => [
            w("Durgun hâlden sabit ivmeyle harekette yol zamanın karesiyle orantılıdır: x = ½·a·t². Süre {n} katına çıkınca yol {=n*n:0} katına çıkar.", "From rest with constant acceleration the distance is proportional to t²: x = ½·a·t². When the time becomes {n} times larger, the distance becomes {=n*n:0} times larger.", "Aus der Ruhe mit konstanter Beschleunigung ist die Strecke proportional zu t²: x = ½·a·t². Wird die Zeit {n}-mal so groß, wird die Strecke {=n*n:0}-mal so groß."),
            w("x = {=n*n:0}·{x1} = {=n*n*x1:1} m.", "x = {=n*n:0}·{x1} = {=n*n*x1:1} m.", "x = {=n*n:0}·{x1} = {=n*n*x1:1} m.")]),
        },
        { // k2 eğimli oluktaki bilye
          vars: { T: { values: [1, 2] }, x1: { values: [0.5, 0.8, 1.2, 2, 2.4] }, n: { values: [2, 3] } },
          answer: "n * n * x1", unit: "m",
          distractors: ab(["n * x1", "(2 * n - 1) * x1", "n * n * n * x1", "n * n * x1 + x1"]),
          figure: (v, f) => hegik(f, { aci: 12, pts: [{ x: 0, et: "0" }, { x: v.x1, et: f.$("T") + " s: " + f.$("x1") + " m" }, { x: v.n * v.n * v.x1, et: f.n(v.n * v.T, 0) + " s: x = ?" }] }),
          text: X((w) => w("Eğimli bir oluğun üst ucundan durgun hâlden bırakılan bir bilye sabit ivmeyle yuvarlanıyor ve ilk {T} s içinde {x1} m yol alıyor. Bilyenin ilk {=n*T:0} s içinde oluk boyunca aldığı yol kaç m'dir?",
            "A marble released from rest at the top of an inclined groove rolls with constant acceleration and covers {x1} m in the first {T} s. How far along the groove, in m, does it travel in the first {=n*T:0} s?",
            "Eine aus der Ruhe am oberen Ende einer geneigten Rinne losgelassene Kugel rollt mit konstanter Beschleunigung und legt in den ersten {T} s {x1} m zurück. Welche Strecke legt sie in den ersten {=n*T:0} s längs der Rinne zurück (in m)?")),
          steps: X((w) => [
            w("Durgun hâlden başlayan sabit ivmeli harekette x ∝ t². Süre {n} katına çıkınca yol {=n*n:0} katına çıkar.", "For constant acceleration from rest x ∝ t². When the time becomes {n} times larger, the distance becomes {=n*n:0} times larger.", "Bei konstanter Beschleunigung aus der Ruhe gilt x ∝ t². Wird die Zeit {n}-mal so groß, wird die Strecke {=n*n:0}-mal so groß."),
            w("x = {=n*n:0}·{x1} = {=n*n*x1:1} m.", "x = {=n*n:0}·{x1} = {=n*n*x1:1} m.", "x = {=n*n:0}·{x1} = {=n*n*x1:1} m.")]),
        },
        { // k3 asansör kabini
          vars: { T: { values: [2] }, x1: { values: [1, 1.5, 2, 3] }, n: { values: [2, 3] } },
          answer: "n * n * x1", unit: "m",
          distractors: ab(["n * x1", "(2 * n - 1) * x1", "n * n * n * x1", "n * n * x1 + x1"]),
          figure: (v, f) => hdusey(f, { kabin: f.t({ tr: "kabin", en: "cabin", de: "Kabine" }), pts: [{ x: 0 }, { x: v.x1, et: f.$("T") + " s" }, { x: v.n * v.n * v.x1, et: f.n(v.n * v.T, 0) + " s" }], dims: [[0, v.x1, f.$("x1") + " m"], [0, v.n * v.n * v.x1, "h = ?", 1]] }),
          text: X((w) => w("Yüksek bir binanın asansör kabini zemin katta durgun hâldeyken yukarı doğru sabit ivmeyle hareket ediyor ve ilk {T} s içinde {x1} m yükseliyor. Kabin, hareketin başlamasından {=n*T:0} s sonra zemin kattan kaç m yüksekte olur?",
            "The cabin of a lift in a tall building starts from rest at the ground floor and moves upward with constant acceleration, rising {x1} m in the first {T} s. How high above the ground floor, in m, is the cabin {=n*T:0} s after it starts?",
            "Die Kabine eines Aufzugs in einem Hochhaus fährt aus der Ruhe im Erdgeschoss mit konstanter Beschleunigung nach oben und steigt in den ersten {T} s um {x1} m. Wie hoch über dem Erdgeschoss (in m) ist die Kabine {=n*T:0} s nach dem Start?")),
          steps: X((w) => [
            w("Durgun hâlden sabit ivmeyle yükselmede h ∝ t². Süre {n} katına çıktığında yükseklik {=n*n:0} katına çıkar.", "For constant acceleration from rest h ∝ t². When the time is {n} times larger, the height is {=n*n:0} times larger.", "Bei konstanter Beschleunigung aus der Ruhe gilt h ∝ t². Bei {n}-facher Zeit ist die Höhe {=n*n:0}-mal so groß."),
            w("h = {=n*n:0}·{x1} = {=n*n*x1:1} m.", "h = {=n*n:0}·{x1} = {=n*n*x1:1} m.", "h = {=n*n:0}·{x1} = {=n*n*x1:1} m.")]),
        },
        { // k4 tablo: ters, zaman sorulur
          vars: { T: { values: [1, 2, 3] }, x1: { values: [2, 3, 4, 6] }, n: { values: [2, 3, 4] } },
          answer: "n * T", unit: "s", decimals: 0,
          distractors: ["n * n * T", "T + n", "n * T + T", "n * T / 2"],
          figure: (v, f) => tablo(f, { w: [110, 60, 60, 60], rows: [["t (s)", "0", f.$("T"), "?"], ["x (m)", "0", f.$("x1"), f.n(v.n * v.n * v.x1, 0)]] }),
          text: X((w) => w("Durgun hâlden sabit ivmeyle harekete başlayan bir deney arabasının konumu, başlangıç noktasından ölçülerek tabloya işleniyor: t = {T} s'de x = {x1} m, bilinmeyen bir t anında ise x = {=n*n*x1:0} m olarak okunuyor. Bu bilinmeyen t anı kaç s'dir?",
            "The position of a lab cart that starts from rest with constant acceleration is measured from its starting point and tabulated: at t = {T} s it is x = {x1} m, and at an unknown time t it reads x = {=n*n*x1:0} m. What is this unknown time, in s?",
            "Die Position eines Laborwagens, der aus der Ruhe mit konstanter Beschleunigung startet, wird vom Startpunkt aus gemessen und tabelliert: bei t = {T} s ist x = {x1} m, zu einem unbekannten Zeitpunkt t wird x = {=n*n*x1:0} m abgelesen. Wie groß ist dieser unbekannte Zeitpunkt in s?")),
          steps: X((w) => [
            w("x ∝ t² olduğundan x/x₁ = (t/t₁)². Yol oranı {=n*n*x1:0}/{x1} = {=n*n:0}.", "Since x ∝ t², x/x₁ = (t/t₁)². The distance ratio is {=n*n*x1:0}/{x1} = {=n*n:0}.", "Wegen x ∝ t² gilt x/x₁ = (t/t₁)². Das Streckenverhältnis ist {=n*n*x1:0}/{x1} = {=n*n:0}."),
            w("t/t₁ = √{=n*n:0} = {n} ⇒ t = {n}·{T} = {=n*T:0} s.", "t/t₁ = √{=n*n:0} = {n} ⇒ t = {n}·{T} = {=n*T:0} s.", "t/t₁ = √{=n*n:0} = {n} ⇒ t = {n}·{T} = {=n*T:0} s.")]),
        },
        { // k5 bayraklar: koşucu, süre sorulur
          vars: { tA: { values: [2, 3, 4] }, xA: { values: [4, 6, 9, 12] }, k: { values: [2, 3] } },
          answer: "k * tA", unit: "s", decimals: 0,
          distractors: ["k * k * tA", "tA + k", "tA * (k - 1)", "k * tA / 2"],
          figure: (v, f) => hatay(f, { nesne: "kosucu", duz: true, bayrak: true, pts: [{ x: 0, et: f.t({ tr: "çizgi", en: "line", de: "Linie" }) }, { x: v.xA, et: "A", bay: true }, { x: v.k * v.k * v.xA, et: "B", bay: true }], dims: [[0, v.xA, f.$("xA") + " m"], [0, v.k * v.k * v.xA, f.n(v.k * v.k * v.xA, 0) + " m", 1]] }),
          text: X((w) => w("Bir koşucu, başlangıç çizgisinden durgun hâlde sabit ivmeyle hızlanarak koşmaya başlıyor. Çizgiden {xA} m uzaktaki A bayrağına {tA} s'de ulaşıyor. Aynı doğrultuda, çizgiden {=k*k*xA:0} m uzaktaki B bayrağına koşucu çizgiden ayrıldığı andan itibaren kaç s'de ulaşır?",
            "A runner starts from rest at the starting line and accelerates uniformly. The runner reaches flag A, {xA} m from the line, after {tA} s. After how many seconds from leaving the line does the runner reach flag B, {=k*k*xA:0} m from the line in the same direction?",
            "Eine Läuferin startet aus der Ruhe an der Startlinie und beschleunigt gleichmäßig. Sie erreicht die Fahne A, {xA} m von der Linie entfernt, nach {tA} s. Nach wie vielen Sekunden ab dem Start erreicht sie die Fahne B, die in gleicher Richtung {=k*k*xA:0} m von der Linie entfernt ist?")),
          steps: X((w) => [
            w("x = ½·a·t² ⇒ t = √(2x/a), yani t ∝ √x. B'nin uzaklığı A'nın {=k*k:0} katıdır.", "x = ½·a·t² ⇒ t = √(2x/a), so t ∝ √x. The distance of B is {=k*k:0} times that of A.", "x = ½·a·t² ⇒ t = √(2x/a), also t ∝ √x. Die Entfernung von B ist das {=k*k:0}-Fache der von A."),
            w("t_B = √{=k*k:0}·t_A = {k}·{tA} = {=k*tA:0} s.", "t_B = √{=k*k:0}·t_A = {k}·{tA} = {=k*tA:0} s.", "t_B = √{=k*k:0}·t_A = {k}·{tA} = {=k*tA:0} s.")]),
        },
      ],
    });

    // ---------- ZOR: n. saniyede alınan yol (iki adım: konumlar, sonra fark / oran) ----------
    QB.add({
      id: "fiz10-hareket-galilei-saniye-yolu", subject: "fizik", topic: "hareket", grade: 10, level: 3,
      aile: "hareket-galilei", decimals: 1, unit: "m",
      scenarios: [
        { // z1 otomobil: a verilmiş, n. saniyedeki yol
          vars: { a: { values: [2, 3, 4, 5] }, n: { values: [3, 4, 5] } },
          answer: "a * (2 * n - 1) / 2", unit: "m",
          distractors: ab(["a * n * n / 2", "a * n", "a * (n - 1) * (n - 1) / 2", "a * (2 * n + 1) / 2"]),
          figure: (v, f) => hatay(f, { nesne: "car", pts: [{ x: 0, et: "0" }, { x: v.a * (v.n - 1) * (v.n - 1) / 2, et: f.n(v.n - 1, 0) + " s" }, { x: v.a * v.n * v.n / 2, et: f.n(v.n, 0) + " s" }], dims: [[v.a * (v.n - 1) * (v.n - 1) / 2, v.a * v.n * v.n / 2, "d = ?"]] }),
          text: X((w) => w("Durgun hâlden {a} m/s² sabit ivmeyle hızlanan bir otomobilin hareketin {n}. saniyesinde, yani t = {=n-1:0} s ile t = {n} s arasında aldığı yol kaç m'dir?",
            "A car accelerates from rest at a constant {a} m/s². How far, in m, does it travel during the {n}th second of motion, i.e. between t = {=n-1:0} s and t = {n} s?",
            "Ein Auto beschleunigt aus der Ruhe mit konstant {a} m/s². Welche Strecke (in m) legt es in der {n}. Sekunde der Bewegung zurück, also zwischen t = {=n-1:0} s und t = {n} s?")),
          steps: X((w) => [
            w("{n} s sonundaki yol x({n}) = ½·{a}·{n}² = {=a*n*n/2:1} m; {=n-1:0} s sonundaki yol x({=n-1:0}) = ½·{a}·{=n-1:0}² = {=a*(n-1)*(n-1)/2:1} m.", "Distance after {n} s: x({n}) = ½·{a}·{n}² = {=a*n*n/2:1} m; after {=n-1:0} s: x({=n-1:0}) = ½·{a}·{=n-1:0}² = {=a*(n-1)*(n-1)/2:1} m.", "Strecke nach {n} s: x({n}) = ½·{a}·{n}² = {=a*n*n/2:1} m; nach {=n-1:0} s: x({=n-1:0}) = ½·{a}·{=n-1:0}² = {=a*(n-1)*(n-1)/2:1} m."),
            w("{n}. saniyedeki yol: {=a*n*n/2:1} − {=a*(n-1)*(n-1)/2:1} = {=a*(2*n-1)/2:1} m.", "Distance in the {n}th second: {=a*n*n/2:1} − {=a*(n-1)*(n-1)/2:1} = {=a*(2*n-1)/2:1} m.", "Strecke in der {n}. Sekunde: {=a*n*n/2:1} − {=a*(n-1)*(n-1)/2:1} = {=a*(2*n-1)/2:1} m.")]),
        },
        { // z2 eğik düzlemde bilye: n. saniye yolu verilmiş, ilk M saniyedeki yol sorulur
          vars: { a: { values: [0.4, 0.8, 1.2, 2] }, n: { values: [3, 4] }, M: { values: [5, 6] }, D: "a * (2 * n - 1) / 2" },
          answer: "a * M * M / 2", unit: "m",
          distractors: ab(["D * M", "D * M * M / n", "D * (2 * M - 1) / (2 * n - 1)", "a * M * M"]),
          figure: (v, f) => hegik(f, { aci: 12, pts: [{ x: 0, et: "0" }, { x: v.a * (v.n - 1) * (v.n - 1) / 2 }, { x: v.a * v.n * v.n / 2 }, { x: v.a * v.M * v.M / 2, et: f.n(v.M, 0) + " s: x = ?" }], dims: [[v.a * (v.n - 1) * (v.n - 1) / 2, v.a * v.n * v.n / 2, f.n(v.D, 1) + " m (t = " + f.n(v.n - 1, 0) + "…" + f.n(v.n, 0) + " s)"]] }),
          text: X((w) => w("Eğimli bir oluğun üst ucundan durgun hâlden bırakılan bir bilye sabit ivmeyle yuvarlanıyor. Bilye hareketin {n}. saniyesinde {=D:1} m yol aldığına göre ilk {M} saniyede oluk boyunca toplam kaç m yol alır?",
            "A marble released from rest at the top of an inclined groove rolls with constant acceleration. If it covers {=D:1} m during the {n}th second of its motion, what total distance, in m, does it cover along the groove in the first {M} seconds?",
            "Eine aus der Ruhe am oberen Ende einer geneigten Rinne losgelassene Kugel rollt mit konstanter Beschleunigung. Legt sie in der {n}. Sekunde ihrer Bewegung {=D:1} m zurück, welche Gesamtstrecke (in m) legt sie in den ersten {M} Sekunden längs der Rinne zurück?")),
          steps: X((w) => [
            w("{n}. saniyedeki yol a·(2n − 1)/2'dir: {=D:1} = a·{=2*n-1:0}/2 ⇒ a = {a} m/s².", "The distance in the {n}th second is a·(2n − 1)/2: {=D:1} = a·{=2*n-1:0}/2 ⇒ a = {a} m/s².", "Die Strecke in der {n}. Sekunde ist a·(2n − 1)/2: {=D:1} = a·{=2*n-1:0}/2 ⇒ a = {a} m/s²."),
            w("İlk {M} saniye: x = ½·a·t² = ½·{a}·{M}² = {=a*M*M/2:1} m.", "First {M} seconds: x = ½·a·t² = ½·{a}·{M}² = {=a*M*M/2:1} m.", "Erste {M} Sekunden: x = ½·a·t² = ½·{a}·{M}² = {=a*M*M/2:1} m.")]),
        },
        { // z3 asansör: 2./3. saniye yolu verilmiş, m. saniyedeki yol
          vars: { a: { values: [0.8, 1, 1.2, 1.6] }, n: { values: [2, 3] }, M: { values: [5, 6] }, D: "a * (2 * n - 1) / 2" },
          answer: "a * (2 * M - 1) / 2", unit: "m",
          distractors: ab(["D * M / n", "a * M * M / 2", "D * M", "D * (M - n) + D"]),
          figure: (v, f) => hdusey(f, { kabin: f.t({ tr: "kabin", en: "cabin", de: "Kabine" }), pts: [{ x: v.a * (v.n - 1) * (v.n - 1) / 2 }, { x: v.a * v.n * v.n / 2 }, { x: v.a * (v.M - 1) * (v.M - 1) / 2, et: f.n(v.M - 1, 0) + " s" }, { x: v.a * v.M * v.M / 2, et: f.n(v.M, 0) + " s" }], dims: [[v.a * (v.n - 1) * (v.n - 1) / 2, v.a * v.n * v.n / 2, f.n(v.D, 1) + " m (t = " + f.n(v.n - 1, 0) + "…" + f.n(v.n, 0) + " s)"], [v.a * (v.M - 1) * (v.M - 1) / 2, v.a * v.M * v.M / 2, "d = ?"]] }),
          text: X((w) => w("Bir asansör kabini durgun hâlden yukarı doğru sabit ivmeyle harekete başlıyor. Kabin hareketin {n}. saniyesinde {=D:1} m yükseldiğine göre {M}. saniyesinde kaç m yükselir?",
            "A lift cabin starts from rest and moves upward with constant acceleration. If it rises {=D:1} m during the {n}th second of its motion, how many metres does it rise during the {M}th second?",
            "Eine Aufzugkabine fährt aus der Ruhe mit konstanter Beschleunigung nach oben. Steigt sie in der {n}. Sekunde der Bewegung um {=D:1} m, um wie viele Meter steigt sie in der {M}. Sekunde?")),
          steps: X((w) => [
            w("{n}. saniyede yol a·{=2*n-1:0}/2 = {=D:1} m ⇒ a = {a} m/s².", "In the {n}th second the rise is a·{=2*n-1:0}/2 = {=D:1} m ⇒ a = {a} m/s².", "In der {n}. Sekunde beträgt der Anstieg a·{=2*n-1:0}/2 = {=D:1} m ⇒ a = {a} m/s²."),
            w("{M}. saniyede yol a·{=2*M-1:0}/2 = {a}·{=2*M-1:0}/2 = {=a*(2*M-1)/2:1} m.", "In the {M}th second the rise is a·{=2*M-1:0}/2 = {a}·{=2*M-1:0}/2 = {=a*(2*M-1)/2:1} m.", "In der {M}. Sekunde beträgt der Anstieg a·{=2*M-1:0}/2 = {a}·{=2*M-1:0}/2 = {=a*(2*M-1)/2:1} m.")]),
        },
        { // z4 hız-zaman tablosu: ivme tablodan, n. saniye yolu sorulur
          vars: { a: { values: [2, 3, 4] }, n: { values: [4, 5, 6] } },
          answer: "a * (2 * n - 1) / 2", unit: "m",
          distractors: ab(["a * n * n / 2", "a * n", "a * (n - 1)", "a * (2 * n + 1) / 2"]),
          figure: (v, f) => tablo(f, { w: [96, 50, 50, 50, 50], rows: [["t (s)", "0", "2", "4", "6"], ["v (m/s)", "0", f.n(2 * v.a, 0), f.n(4 * v.a, 0), f.n(6 * v.a, 0)]] }),
          text: X((w) => w("Durgun hâlden doğrusal bir yolda sabit ivmeyle harekete başlayan bir elektrikli scooter'ın hız göstergesi okumaları tabloda verilmiştir. Scooter'ın hareketin {n}. saniyesinde aldığı yol kaç m'dir?",
            "The speedometer readings of an electric scooter that starts from rest on a straight road with constant acceleration are given in the table. How far, in m, does the scooter travel during the {n}th second of its motion?",
            "Die Tachometerwerte eines E-Scooters, der aus der Ruhe auf gerader Strecke mit konstanter Beschleunigung startet, stehen in der Tabelle. Welche Strecke (in m) legt der Scooter in der {n}. Sekunde der Bewegung zurück?")),
          steps: X((w) => [
            w("Tablodan ivme: a = Δv/Δt = {=2*a:0}/2 = {a} m/s².", "Acceleration from the table: a = Δv/Δt = {=2*a:0}/2 = {a} m/s².", "Beschleunigung aus der Tabelle: a = Δv/Δt = {=2*a:0}/2 = {a} m/s²."),
            w("{n}. saniyedeki yol: ½·{a}·{n}² − ½·{a}·{=n-1:0}² = {=a*(2*n-1)/2:1} m.", "Distance in the {n}th second: ½·{a}·{n}² − ½·{a}·{=n-1:0}² = {=a*(2*n-1)/2:1} m.", "Strecke in der {n}. Sekunde: ½·{a}·{n}² − ½·{a}·{=n-1:0}² = {=a*(2*n-1)/2:1} m.")]),
        },
        { // z5 bayraklar: A ve B arasını geçme süresi
          vars: { tA: { values: [2, 3, 4] }, a: { values: [1, 2, 3] }, k: { values: [2, 3] }, xA: "a * tA * tA / 2", xB: "k * k * a * tA * tA / 2" },
          answer: "(k - 1) * tA", unit: "s", decimals: 0,
          distractors: ["k * tA", "(k * k - 1) * tA", "tA", "(k - 1) * tA * 2"],
          figure: (v, f) => hatay(f, { nesne: "kosucu", duz: true, bayrak: true, pts: [{ x: 0, et: f.t({ tr: "çizgi", en: "line", de: "Linie" }) }, { x: v.xA, et: "A", bay: true }, { x: v.xB, et: "B", bay: true }], dims: [[0, v.xA, f.n(v.xA, 1) + " m"], [0, v.xB, f.n(v.xB, 1) + " m", 1]] }),
          text: X((w) => w("Bir koşucu, başlangıç çizgisinden durgun hâlde sabit ivmeyle koşmaya başlıyor. Çizgiden {=xA:1} m uzaktaki A bayrağına {tA} s'de ulaşıyor. Aynı doğrultuda, çizgiden {=xB:1} m uzaklıkta bir de B bayrağı vardır. Koşucunun A ile B bayrakları arasındaki yolu alması kaç s sürer?",
            "A runner starts from rest at the starting line and accelerates uniformly. The runner reaches flag A, {=xA:1} m from the line, after {tA} s. Flag B is {=xB:1} m from the line in the same direction. How long does the runner take to cover the stretch between flags A and B?",
            "Eine Läuferin startet aus der Ruhe an der Startlinie und beschleunigt gleichmäßig. Sie erreicht die Fahne A, {=xA:1} m von der Linie entfernt, nach {tA} s. Die Fahne B steht in gleicher Richtung {=xB:1} m von der Linie entfernt. Wie lange braucht sie für die Strecke zwischen den Fahnen A und B?")),
          steps: X((w) => [
            w("x ∝ t²: B'nin uzaklığı A'nın {=k*k:0} katı olduğundan t_B = {k}·t_A = {k}·{tA} = {=k*tA:0} s.", "x ∝ t²: B is {=k*k:0} times as far as A, so t_B = {k}·t_A = {k}·{tA} = {=k*tA:0} s.", "x ∝ t²: B ist {=k*k:0}-mal so weit wie A, also t_B = {k}·t_A = {k}·{tA} = {=k*tA:0} s."),
            w("A ile B arası süre: {=k*tA:0} − {tA} = {=(k-1)*tA:0} s.", "Time between A and B: {=k*tA:0} − {tA} = {=(k-1)*tA:0} s.", "Zeit zwischen A und B: {=k*tA:0} − {tA} = {=(k-1)*tA:0} s.")]),
        },
      ],
    });
  }
  // ===== Aile: hareket-xt-parabol (sabit ivmeli hareketin konum–zaman grafiği: parabol) — kolay + zor =====
  {
    const { X } = QB.ORTAK;
    const ab = (a) => a.map((e) => "abs(" + e + ")");
    const ok = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    const fmt = (f) => (t) => f.n(t, Number.isInteger(t) ? 0 : 1);
    // x(t) = x0 + v0·t + ½·a·t² grafiği; o: {x0, v0, a, tmax, tx, ty (eksen işaretleri), nok: [{t, et, dy}] (eğri üstünde işaretli noktalar)}
    const xtGraf = (f, o) => {
      const N = 48, pts = []; let mn = 0, mx = 0;
      for (let i = 0; i <= N; i++) { const t = (o.tmax * i) / N, x = o.x0 + o.v0 * t + 0.5 * o.a * t * t; pts.push([t, x]); mn = Math.min(mn, x); mx = Math.max(mx, x); }
      const pad = (mx - mn) * 0.1, ymin = mn < 0 ? mn - pad : 0, ymax = mx + pad, gx = 58, gy = 30, gw = 200, gh = 96, s = f.svg(320, 150);
      s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.tmax, ymin, ymax, xticks: o.tx || [], yticks: o.ty || [], xLabel: "t (s)", yLabel: "x (m)", pts, fx: fmt(f), fy: fmt(f) }));
      const Xp = (t) => gx + (t / o.tmax) * gw, Yp = (x) => gy + gh - ((x - ymin) / (ymax - ymin)) * gh;
      (o.nok || []).forEach((p) => { const x = o.x0 + o.v0 * p.t + 0.5 * o.a * p.t * p.t; s.add(f.dot(Xp(p.t), Yp(x), 3.5)); if (p.et) s.add(f.text(Xp(p.t) + (p.dx === undefined ? 8 : p.dx), Yp(x) + (p.dy === undefined ? -12 : p.dy), p.et, { a: "start", halo: true })); });
      return s;
    };

    // ---------- KOLAY: grafikten ivmenin büyüklüğü ----------
    QB.add({
      id: "fiz10-hareket-xt-parabol-ivme", subject: "fizik", topic: "hareket", grade: 10, level: 1,
      aile: "hareket-xt-parabol", unit: "m/s²", decimals: 1,
      scenarios: [
        { // k1 durgun başlangıç, x0 = 0
          vars: { t: { values: [3, 4, 5, 6] }, a: { values: [1, 1.5, 2, 2.5, 3, 4] }, Xv: "a * t * t / 2" },
          where: ok("Xv"),
          answer: "a",
          distractors: ab(["Xv / t", "2 * Xv / t", "Xv / (t * t)", "2 * Xv * t"]),
          figure: (v, f) => xtGraf(f, { x0: 0, v0: 0, a: v.a, tmax: 1.4 * v.t, tx: [v.t], ty: [v.Xv], nok: [{ t: v.t }] }),
          text: X((w) => w("Düz bir yolda durgun hâlden harekete geçen bir bisikletlinin sabit ivmeli hareketine ait konum–zaman grafiği şekilde verilmiştir. Grafikteki işaretli nokta t = {t} s ve x = {=Xv:1} m değerlerine karşılık geldiğine göre bisikletlinin ivmesi kaç m/s²'dir?",
            "The position–time graph of a cyclist who starts from rest on a straight road with constant acceleration is shown. The marked point corresponds to t = {t} s and x = {=Xv:1} m. What is the cyclist's acceleration, in m/s²?",
            "Das Orts-Zeit-Diagramm einer Radfahrerin, die auf gerader Straße aus der Ruhe mit konstanter Beschleunigung startet, ist dargestellt. Der markierte Punkt entspricht t = {t} s und x = {=Xv:1} m. Wie groß ist die Beschleunigung der Radfahrerin in m/s²?")),
          steps: X((w) => [
            w("Başlangıçta durgun ve x₀ = 0 olduğundan x = ½·a·t² (grafik, tepesi başlangıçta olan bir paraboldür).", "The cyclist starts at rest with x₀ = 0, so x = ½·a·t² (the graph is a parabola with its vertex at the start).", "Die Radfahrerin startet in Ruhe mit x₀ = 0, also x = ½·a·t² (der Graph ist eine Parabel mit Scheitel am Start)."),
            w("a = 2x/t² = 2·{=Xv:1}/{t}² = {a} m/s².", "a = 2x/t² = 2·{=Xv:1}/{t}² = {a} m/s².", "a = 2x/t² = 2·{=Xv:1}/{t}² = {a} m/s².")]),
        },
        { // k2 başlangıç konumu negatif (referansın gerisinde), durgun
          vars: { x0: { values: [-10, -20, -30] }, t: { values: [4, 5, 6] }, a: { values: [1, 1.5, 2, 2.5, 3, 4] }, Xv: "x0 + a * t * t / 2" },
          where: ok("Xv") + " and Xv > -0.35 * x0",
          answer: "a",
          distractors: ab(["2 * Xv / (t * t)", "2 * (Xv + x0) / (t * t)", "(Xv - x0) / (t * t)", "(Xv - x0) / t"]),
          figure: (v, f) => xtGraf(f, { x0: v.x0, v0: 0, a: v.a, tmax: 1.3 * v.t, tx: [v.t], ty: [v.x0, v.Xv], nok: [{ t: 0 }, { t: v.t }] }),
          text: X((w) => w("Bir deney arabası, yol üzerindeki sıfır noktasının {=-x0:0} m gerisinden durgun hâlde harekete geçiyor ve sabit ivmeyle sıfır noktasına doğru hızlanıyor. Konum–zaman grafiğinde arabanın t = {t} s'deki konumu x = {=Xv:1} m okunuyor. Arabanın ivmesi kaç m/s²'dir?",
            "A lab cart starts from rest {=-x0:0} m behind the zero mark on a track and accelerates uniformly toward it. On the position–time graph the cart's position at t = {t} s reads x = {=Xv:1} m. What is the cart's acceleration, in m/s²?",
            "Ein Laborwagen startet aus der Ruhe {=-x0:0} m hinter der Nullmarke einer Bahn und beschleunigt gleichmäßig auf sie zu. Im Orts-Zeit-Diagramm wird bei t = {t} s die Position x = {=Xv:1} m abgelesen. Wie groß ist die Beschleunigung des Wagens in m/s²?")),
          steps: X((w) => [
            w("Başlangıç konumu x₀ = {x0} m ve v₀ = 0: x = x₀ + ½·a·t².", "Initial position x₀ = {x0} m and v₀ = 0: x = x₀ + ½·a·t².", "Anfangsposition x₀ = {x0} m und v₀ = 0: x = x₀ + ½·a·t²."),
            w("a = 2·(x − x₀)/t² = 2·({=Xv:1} − ({x0}))/{t}² = {a} m/s².", "a = 2·(x − x₀)/t² = 2·({=Xv:1} − ({x0}))/{t}² = {a} m/s².", "a = 2·(x − x₀)/t² = 2·({=Xv:1} − ({x0}))/{t}² = {a} m/s².")]),
        },
        { // k3 ters yönde hızlanma: x azalıyor
          vars: { x0: { values: [40, 60, 80] }, t: { values: [4, 5, 6] }, a: { values: [1, 1.5, 2, 3] }, Xv: "x0 - a * t * t / 2" },
          where: "Xv > 0.25 * x0 and " + ok("Xv"),
          answer: "a",
          distractors: ab(["2 * Xv / (t * t)", "(x0 - Xv) / (t * t)", "2 * (x0 + Xv) / (t * t)", "(x0 - Xv) / t"]),
          figure: (v, f) => xtGraf(f, { x0: v.x0, v0: 0, a: -v.a, tmax: 1.3 * v.t, tx: [v.t], ty: [v.x0, v.Xv], nok: [{ t: 0 }, { t: v.t }] }),
          text: X((w) => w("Düz bir rayda x = {x0} m konumunda durgun olan bir yük vagonu, başlangıç noktasına doğru (x azalacak biçimde) sabit ivmeyle harekete geçiyor. Konum–zaman grafiğinde vagonun t = {t} s'deki konumu x = {=Xv:1} m okunuyor. Vagonun ivmesinin büyüklüğü kaç m/s²'dir?",
            "A freight wagon at rest at x = {x0} m on a straight track starts moving toward the origin (x decreasing) with constant acceleration. On the position–time graph its position at t = {t} s reads x = {=Xv:1} m. What is the magnitude of the wagon's acceleration, in m/s²?",
            "Ein Güterwagen, der auf gerader Schiene bei x = {x0} m ruht, setzt sich mit konstanter Beschleunigung zum Ursprung hin (x nimmt ab) in Bewegung. Im Orts-Zeit-Diagramm wird bei t = {t} s die Position x = {=Xv:1} m abgelesen. Wie groß ist der Betrag der Beschleunigung des Wagens in m/s²?")),
          steps: X((w) => [
            w("Konum azalıyor: x = x₀ − ½·a·t² (v₀ = 0, ivme x'in azalma yönünde).", "The position decreases: x = x₀ − ½·a·t² (v₀ = 0, acceleration in the direction of decreasing x).", "Die Position nimmt ab: x = x₀ − ½·a·t² (v₀ = 0, Beschleunigung in Richtung abnehmendes x)."),
            w("a = 2·(x₀ − x)/t² = 2·({x0} − {=Xv:1})/{t}² = {a} m/s².", "a = 2·(x₀ − x)/t² = 2·({x0} − {=Xv:1})/{t}² = {a} m/s².", "a = 2·(x₀ − x)/t² = 2·({x0} − {=Xv:1})/{t}² = {a} m/s².")]),
        },
        { // k4 yavaşlayan: grafikte tepe noktası (durma), x(0) = 0
          vars: { t0: { values: [4, 5, 6, 8] }, a: { values: [1, 1.5, 2, 2.5, 3, 4] }, Xv: "a * t0 * t0 / 2" },
          where: ok("Xv"),
          answer: "a",
          distractors: ab(["Xv / t0", "Xv / (t0 * t0)", "2 * Xv / t0", "Xv / (2 * t0)"]),
          figure: (v, f) => xtGraf(f, { x0: 0, v0: v.a * v.t0, a: -v.a, tmax: 1.1 * v.t0, tx: [v.t0], ty: [v.Xv], nok: [{ t: v.t0, dx: -8, dy: -14, et: "v = 0" }] }),
          text: X((w) => w("Frene basan bir otomobilin hareketi t = 0 anından itibaren (x = 0) konum–zaman grafiğinde şekildeki gibidir. Otomobil sabit ivmeyle yavaşlayarak t = {t0} s'de duruyor; grafiğin tepe noktasındaki konum x = {=Xv:1} m'dir. Otomobilin ivmesinin büyüklüğü kaç m/s²'dir?",
            "The motion of a braking car from t = 0 (x = 0) is shown on the position–time graph. The car slows with constant deceleration and stops at t = {t0} s; the position at the vertex of the graph is x = {=Xv:1} m. What is the magnitude of the car's acceleration, in m/s²?",
            "Die Bewegung eines bremsenden Autos ab t = 0 (x = 0) ist im Orts-Zeit-Diagramm dargestellt. Das Auto verzögert gleichmäßig und steht bei t = {t0} s; die Position im Scheitel des Graphen ist x = {=Xv:1} m. Wie groß ist der Betrag der Beschleunigung des Autos in m/s²?")),
          steps: X((w) => [
            w("Tepe noktasında hız sıfırdır. Durma anından geriye bakınca hareket, durgun hâlden hızlanma gibidir: x_durma = ½·a·t₀².", "At the vertex the velocity is zero. Looking back from the stopping instant, the motion is like speeding up from rest: x_stop = ½·a·t₀².", "Im Scheitel ist die Geschwindigkeit null. Vom Stillstand rückwärts betrachtet ist die Bewegung wie ein Anfahren aus der Ruhe: x_Stopp = ½·a·t₀²."),
            w("a = 2·x/t₀² = 2·{=Xv:1}/{t0}² = {a} m/s².", "a = 2·x/t₀² = 2·{=Xv:1}/{t0}² = {a} m/s².", "a = 2·x/t₀² = 2·{=Xv:1}/{t0}² = {a} m/s².")]),
        },
        { // k5 tablo: ardışık eşit aralıklarda konum, v₀ bilinmiyor → ikinci fark
          vars: { T: { values: [1, 2, 3] }, a: { values: [1, 1.5, 2, 2.5, 3, 4] }, x0: { values: [0, 5, 10] }, v0: { values: [1, 2, 3] }, X1: "x0 + v0 * T + a * T * T / 2", X2: "x0 + 2 * v0 * T + 2 * a * T * T" },
          where: ok("X1") + " and " + ok("X2") + " and a != T and a != 2 * T and a != x0 and a != X1 and a != X2",
          answer: "a",
          distractors: ab(["(X2 - x0) / (2 * T * T)", "2 * (X1 - x0) / (T * T)", "(X2 - X1) / (T * T)", "(X2 - X1) / T"]),
          figure: (v, f) => { const s = f.svg(320, 92); s.add(f.table(10, 8, [96, 66, 66, 66], 36, [["t (s)", "0", f.n(v.T, 0), f.n(2 * v.T, 0)], ["x (m)", f.n(v.x0, 0), f.n(v.X1, 1), f.n(v.X2, 1)]])); return s; },
          text: X((w) => w("Bir koşu bandı üzerinde sabit ivmeyle hızlanan bir deney robotunun konumu, eşit zaman aralıklarıyla ölçülerek tabloya yazılmıştır. Robotun t = 0 anındaki hızı bilinmemektedir. Robotun ivmesi kaç m/s²'dir?",
            "The position of a test robot accelerating uniformly on a track is measured at equal time intervals and listed in the table. Its velocity at t = 0 is not known. What is the robot's acceleration, in m/s²?",
            "Die Position eines Testroboters, der auf einer Bahn gleichmäßig beschleunigt, wurde in gleichen Zeitabständen gemessen und in die Tabelle eingetragen. Seine Geschwindigkeit bei t = 0 ist nicht bekannt. Wie groß ist die Beschleunigung des Roboters in m/s²?")),
          steps: X((w) => [
            w("Eşit aralıklı üç konum için x₂ − 2·x₁ + x₀ = a·T² (başlangıç hızı yok olur).", "For three equally spaced positions x₂ − 2·x₁ + x₀ = a·T² (the initial velocity cancels).", "Für drei gleich beabstandete Positionen gilt x₂ − 2·x₁ + x₀ = a·T² (die Anfangsgeschwindigkeit fällt heraus)."),
            w("a = ({=X2:1} − 2·{=X1:1} + {x0})/{T}² = {a} m/s².", "a = ({=X2:1} − 2·{=X1:1} + {x0})/{T}² = {a} m/s².", "a = ({=X2:1} − 2·{=X1:1} + {x0})/{T}² = {a} m/s².")]),
        },
      ],
    });

    // ---------- ZOR: grafikten iki adımda hız / konum ----------
    QB.add({
      id: "fiz10-hareket-xt-parabol-durma", subject: "fizik", topic: "hareket", grade: 10, level: 3,
      aile: "hareket-xt-parabol", decimals: 1, unit: "m",
      scenarios: [
        { // z1 fren: tepe verilmiş, t1 anındaki hız
          vars: { t0: { values: [4, 5, 6, 8] }, a: { values: [1, 2, 3, 4, 5] }, t1: { values: [1, 2, 3] }, Xv: "a * t0 * t0 / 2" },
          where: "t0 != 2 * t1",
          answer: "a * (t0 - t1)", unit: "m/s",
          distractors: ab(["a * t0", "Xv / t0", "a * t1", "a * (t0 + t1)"]),
          figure: (v, f) => xtGraf(f, { x0: 0, v0: v.a * v.t0, a: -v.a, tmax: 1.1 * v.t0, tx: [v.t1, v.t0], ty: [v.Xv], nok: [{ t: v.t0, dx: -8, dy: -14, et: "v = 0" }] }),
          text: X((w) => w("Düz bir yolda frene basan bir otomobil sabit ivmeyle yavaşlayarak t = {t0} s'de duruyor. Otomobilin konum–zaman grafiğinin tepe noktasındaki konum x = {=Xv:1} m'dir (t = 0 anında x = 0). Otomobilin t = {t1} s anındaki hızının büyüklüğü kaç m/s'dir?",
            "A car braking on a straight road slows with constant deceleration and stops at t = {t0} s. The position at the vertex of its position–time graph is x = {=Xv:1} m (x = 0 at t = 0). What is the magnitude of the car's velocity at t = {t1} s, in m/s?",
            "Ein auf gerader Straße bremsendes Auto verzögert gleichmäßig und steht bei t = {t0} s. Die Position im Scheitel seines Orts-Zeit-Diagramms ist x = {=Xv:1} m (x = 0 bei t = 0). Wie groß ist der Betrag der Geschwindigkeit des Autos bei t = {t1} s in m/s?")),
          steps: X((w) => [
            w("Durma anından geriye: x = ½·a·t₀² ⇒ a = 2·{=Xv:1}/{t0}² = {a} m/s².", "Back from the stopping instant: x = ½·a·t₀² ⇒ a = 2·{=Xv:1}/{t0}² = {a} m/s².", "Vom Stillstand rückwärts: x = ½·a·t₀² ⇒ a = 2·{=Xv:1}/{t0}² = {a} m/s²."),
            w("t = {t1} s'de durmaya {=t0-t1:0} s vardır: v = a·(t₀ − t) = {a}·{=t0-t1:0} = {=a*(t0-t1):1} m/s.", "At t = {t1} s there are {=t0-t1:0} s left until it stops: v = a·(t₀ − t) = {a}·{=t0-t1:0} = {=a*(t0-t1):1} m/s.", "Bei t = {t1} s fehlen noch {=t0-t1:0} s bis zum Stillstand: v = a·(t₀ − t) = {a}·{=t0-t1:0} = {=a*(t0-t1):1} m/s.")]),
        },
        { // z2 eğik düzlemde yukarı çıkıp geri dönen kızak: t0'da tepe; T anındaki konum
          vars: { t0: { values: [4, 6, 8] }, a: { values: [1, 2, 3] }, tau: { values: [1, 2, 3] }, Xv: "a * t0 * t0 / 2" },
          answer: "a * (t0 * t0 - tau * tau) / 2", unit: "m",
          distractors: ab(["Xv", "Xv + a * tau * tau / 2", "a * (t0 - tau) * (t0 - tau) / 2", "Xv - a * tau"]),
          figure: (v, f) => xtGraf(f, { x0: 0, v0: v.a * v.t0, a: -v.a, tmax: v.t0 + 2 * v.tau + 1, tx: [v.t0, v.t0 + v.tau], ty: [v.Xv], nok: [{ t: v.t0, dx: -8, dy: -14, et: "v = 0" }] }),
          text: X((w) => w("Sürtünmesiz bir eğik düzlemin alt ucundan yukarı doğru fırlatılan bir kızak, düzlem boyunca sabit ivmeyle yavaşlıyor, t = {t0} s'de en üst noktaya (x = {=Xv:1} m) ulaşıyor ve aynı ivmeyle geri kayıyor (t = 0 anında x = 0). Kızağın t = {=t0+tau:0} s anındaki konumu kaç m'dir?",
            "A sled launched up from the bottom of a frictionless incline slows with constant acceleration along the plane, reaches its highest point (x = {=Xv:1} m) at t = {t0} s and then slides back with the same acceleration (x = 0 at t = 0). What is the sled's position at t = {=t0+tau:0} s, in m?",
            "Ein vom unteren Ende einer reibungsfreien schiefen Ebene hinaufgeschossener Schlitten wird längs der Ebene mit konstanter Beschleunigung langsamer, erreicht bei t = {t0} s den höchsten Punkt (x = {=Xv:1} m) und gleitet mit derselben Beschleunigung zurück (x = 0 bei t = 0). Welche Position hat der Schlitten bei t = {=t0+tau:0} s in m?")),
          steps: X((w) => [
            w("Tepe noktası: x_tepe = ½·a·t₀² ⇒ a = 2·{=Xv:1}/{t0}² = {a} m/s² (ivme gidişte ve dönüşte aynıdır).", "At the vertex: x_top = ½·a·t₀² ⇒ a = 2·{=Xv:1}/{t0}² = {a} m/s² (the acceleration is the same going up and coming back).", "Im Scheitel: x_oben = ½·a·t₀² ⇒ a = 2·{=Xv:1}/{t0}² = {a} m/s² (die Beschleunigung ist beim Hinauf- und Hinabgleiten gleich)."),
            w("Tepeden sonra {tau} s geri kayar: x = x_tepe − ½·a·τ² = {=Xv:1} − ½·{a}·{tau}² = {=a*(t0*t0-tau*tau)/2:1} m.", "It slides back for {tau} s after the top: x = x_top − ½·a·τ² = {=Xv:1} − ½·{a}·{tau}² = {=a*(t0*t0-tau*tau)/2:1} m.", "Nach dem höchsten Punkt gleitet er {tau} s zurück: x = x_oben − ½·a·τ² = {=Xv:1} − ½·{a}·{tau}² = {=a*(t0*t0-tau*tau)/2:1} m.")]),
        },
        { // z3 durgun, x0 ≠ 0: t1'deki konumdan t2'deki konum
          vars: { x0: { values: [10, 20, 30] }, a: { values: [1, 2, 3, 4] }, t1: { values: [2, 3, 4] }, t2: { values: [5, 6, 8] }, X1: "x0 + a * t1 * t1 / 2" },
          answer: "x0 + a * t2 * t2 / 2", unit: "m",
          distractors: ab(["x0 + (X1 - x0) * t2 / t1", "X1 * t2 * t2 / (t1 * t1)", "X1 + a * (t2 - t1)", "(X1 - x0) * t2 * t2 / (t1 * t1)"]),
          figure: (v, f) => xtGraf(f, { x0: v.x0, v0: 0, a: v.a, tmax: 1.15 * v.t2, tx: [v.t1, v.t2], ty: [v.x0], nok: [{ t: 0 }, { t: v.t1, et: f.n(v.X1, 1) + " m", dx: 8, dy: 14 }, { t: v.t2, et: "x = ?", dx: -52, dy: -4 }] }),
          text: X((w) => w("Bir metro, istasyon çıkışındaki x = {x0} m işaretinde durgun hâlden harekete geçiyor ve sabit ivmeyle hızlanıyor. Metronun konum–zaman grafiğinde t = {t1} s'deki konum x = {=X1:1} m okunuyor. Metro t = {t2} s anında hangi konumdadır (m)?",
            "A metro train starts from rest at the x = {x0} m mark at the station exit and accelerates uniformly. On its position–time graph the position at t = {t1} s reads x = {=X1:1} m. At what position (in m) is the train at t = {t2} s?",
            "Eine U-Bahn startet aus der Ruhe an der Marke x = {x0} m am Bahnhofsausgang und beschleunigt gleichmäßig. Im Orts-Zeit-Diagramm wird bei t = {t1} s die Position x = {=X1:1} m abgelesen. An welcher Position (in m) befindet sich die Bahn bei t = {t2} s?")),
          steps: X((w) => [
            w("x = x₀ + ½·a·t² ⇒ a = 2·(x − x₀)/t² = 2·({=X1:1} − {x0})/{t1}² = {a} m/s².", "x = x₀ + ½·a·t² ⇒ a = 2·(x − x₀)/t² = 2·({=X1:1} − {x0})/{t1}² = {a} m/s².", "x = x₀ + ½·a·t² ⇒ a = 2·(x − x₀)/t² = 2·({=X1:1} − {x0})/{t1}² = {a} m/s²."),
            w("x({t2}) = {x0} + ½·{a}·{t2}² = {=x0+a*t2*t2/2:1} m.", "x({t2}) = {x0} + ½·{a}·{t2}² = {=x0+a*t2*t2/2:1} m.", "x({t2}) = {x0} + ½·{a}·{t2}² = {=x0+a*t2*t2/2:1} m.")]),
        },
        { // z4 durgun başlayan: t1'deki konumdan t1–t2 arası ortalama hız
          vars: { a: { values: [1, 2, 3, 4] }, t1: { values: [2, 3, 4] }, t2: { values: [5, 6] }, X1: "a * t1 * t1 / 2" },
          answer: "a * (t1 + t2) / 2", unit: "m/s",
          distractors: ab(["a * t2", "a * t2 / 2", "a * t1", "a * t2 * t2 / 2 - X1"]),
          figure: (v, f) => xtGraf(f, { x0: 0, v0: 0, a: v.a, tmax: 1.15 * v.t2, tx: [v.t1, v.t2], ty: [v.X1], nok: [{ t: v.t1 }, { t: v.t2 }] }),
          text: X((w) => w("Durgun hâlden harekete geçen bir motosikletin sabit ivmeli hareketine ait konum–zaman grafiğinde (x = 0 noktasından başlıyor) t = {t1} s'deki konum x = {=X1:1} m okunuyor. Motosikletin t = {t1} s ile t = {t2} s arasındaki ortalama hızı kaç m/s'dir?",
            "On the position–time graph of a motorcycle that starts from rest at x = 0 and accelerates uniformly, the position at t = {t1} s reads x = {=X1:1} m. What is the motorcycle's average velocity between t = {t1} s and t = {t2} s, in m/s?",
            "Im Orts-Zeit-Diagramm eines Motorrads, das bei x = 0 aus der Ruhe gleichmäßig beschleunigt, wird bei t = {t1} s die Position x = {=X1:1} m abgelesen. Wie groß ist die mittlere Geschwindigkeit des Motorrads zwischen t = {t1} s und t = {t2} s in m/s?")),
          steps: X((w) => [
            w("a = 2x/t² = 2·{=X1:1}/{t1}² = {a} m/s²; x({t2}) = ½·{a}·{t2}² = {=a*t2*t2/2:1} m.", "a = 2x/t² = 2·{=X1:1}/{t1}² = {a} m/s²; x({t2}) = ½·{a}·{t2}² = {=a*t2*t2/2:1} m.", "a = 2x/t² = 2·{=X1:1}/{t1}² = {a} m/s²; x({t2}) = ½·{a}·{t2}² = {=a*t2*t2/2:1} m."),
            w("v_ort = Δx/Δt = ({=a*t2*t2/2:1} − {=X1:1})/({t2} − {t1}) = {=a*(t1+t2)/2:1} m/s.", "v_avg = Δx/Δt = ({=a*t2*t2/2:1} − {=X1:1})/({t2} − {t1}) = {=a*(t1+t2)/2:1} m/s.", "v_mittel = Δx/Δt = ({=a*t2*t2/2:1} − {=X1:1})/({t2} − {t1}) = {=a*(t1+t2)/2:1} m/s.")]),
        },
        { // z5 yavaşlayan: t1'deki konum ve durma anı verilmiş, durma konumu sorulur
          vars: { a: { values: [1, 2, 3, 4] }, t0: { values: [4, 5, 6, 8] }, t1: { values: [1, 2, 3] }, X1: "a * t1 * (t0 - t1 / 2)" },
          answer: "a * t0 * t0 / 2", unit: "m",
          distractors: ab(["X1 * t0 / t1", "X1 * t0 * t0 / (t1 * t1)", "2 * X1", "a * t0 * t0"]),
          figure: (v, f) => xtGraf(f, { x0: 0, v0: v.a * v.t0, a: -v.a, tmax: 1.1 * v.t0, tx: [v.t1, v.t0], ty: [v.X1], nok: [{ t: v.t1 }, { t: v.t0, et: "x = ?  (v = 0)", dx: -86, dy: -14 }] }),
          text: X((w) => w("Düz bir yokuşu çıkan bir kamyonet sabit ivmeyle yavaşlayarak t = {t0} s'de duruyor. Konum–zaman grafiğinde (t = 0 anında x = 0) t = {t1} s'de konum x = {=X1:1} m okunuyor. Kamyonetin durduğu andaki konum kaç m'dir?",
            "A pickup climbing a straight hill slows with constant deceleration and stops at t = {t0} s. On the position–time graph (x = 0 at t = 0) the position at t = {t1} s reads x = {=X1:1} m. What is the position at which the pickup stops, in m?",
            "Ein Kleintransporter, der einen geraden Hang hinauffährt, verzögert gleichmäßig und steht bei t = {t0} s. Im Orts-Zeit-Diagramm (x = 0 bei t = 0) wird bei t = {t1} s die Position x = {=X1:1} m abgelesen. In welcher Position (in m) kommt der Transporter zum Stehen?")),
          steps: X((w) => [
            w("Durma anı t₀ = {t0} s olduğundan v₀ = a·t₀ ve x = a·t₀·t − ½·a·t². t = {t1} s için: {=X1:1} = a·({=t0*t1:0} − {=t1*t1/2:1}) ⇒ a = {a} m/s².", "The stopping instant is t₀ = {t0} s, so v₀ = a·t₀ and x = a·t₀·t − ½·a·t². For t = {t1} s: {=X1:1} = a·({=t0*t1:0} − {=t1*t1/2:1}) ⇒ a = {a} m/s².", "Der Stillstand liegt bei t₀ = {t0} s, also v₀ = a·t₀ und x = a·t₀·t − ½·a·t². Für t = {t1} s: {=X1:1} = a·({=t0*t1:0} − {=t1*t1/2:1}) ⇒ a = {a} m/s²."),
            w("Durma konumu: x = ½·a·t₀² = ½·{a}·{t0}² = {=a*t0*t0/2:1} m.", "Stopping position: x = ½·a·t₀² = ½·{a}·{t0}² = {=a*t0*t0/2:1} m.", "Position beim Stillstand: x = ½·a·t₀² = ½·{a}·{t0}² = {=a*t0*t0/2:1} m.")]),
        },
      ],
    });
  }
  // ===== Aile: hareket-uzun-cisim (uzunluğu olan cismin direği / köprüyü / tüneli geçmesi) — kolay + zor =====
  {
    const { X } = QB.ORTAK;
    const ab = (a) => a.map((e) => "abs(" + e + ")");
    const ok = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    // Ölçekli sahne: items [{k, x (m), w (m), et, yon}], dims [[xa, xb, etiket, seviye]], span (m)
    const uzun = (f, o) => {
      const x0 = 22, W = 276, px = W / o.span, yg = o.iki ? 66 : 82, yg2 = 124, Xp = (m) => x0 + m * px, s = f.svg(320, o.iki ? 162 : 138);
      s.add(f.line(8, yg, 312, yg));
      if (o.iki) s.add(f.line(8, yg2, 312, yg2));
      o.items.forEach((it0) => {
        const x = Xp(it0.x), w = it0.w * px, yr = it0.hat ? yg2 : yg, it = it0;
        if (it.k === "tren") s.add(f.nesne("wagon", x, yr - 30, w, 26, ""));
        else if (it.k === "kamyon") s.add(w < 40 ? f.rect(x, yr - 17, w, 12, "obj", 2) + f.rect(x + w * 0.72, yr - 24, w * 0.28, 7, "obj", 1) + f.circle(x + w * 0.2, yr - 2.5, 2.5) + f.circle(x + w * 0.8, yr - 2.5, 2.5) : f.car(x, yr - 4, w));
        else if (it.k === "oto") s.add(f.rect(x, yr - 13, w, 10, "obj", 2), f.circle(x + w * 0.22, yr - 2.5, 2.5), f.circle(x + w * 0.78, yr - 2.5, 2.5));
        else if (it.k === "kopru") s.add(f.line(x, yr - 8, x + w, yr - 8, "ln thick"), f.line(x, yr - 8, x, yr), f.line(x + w, yr - 8, x + w, yr));
        else if (it.k === "tunel") s.add(f.tavan(x, x + w, yr - 40), f.line(x, yr - 40, x, yr), f.line(x + w, yr - 40, x + w, yr));
        else if (it.k === "direk") s.add(f.line(x, yr, x, yr - 46, "ln thick"));
        if (it.et) s.add(f.text(x + w / 2, it.ey === undefined ? yr - 58 : it.ey, it.et, { halo: true }));
        if (it.yon) s.add(f.arrow(it.yon > 0 ? x + w / 2 - 12 : x + w / 2 + 12, it.ay === undefined ? yr - 46 : it.ay, it.yon > 0 ? x + w / 2 + 14 : x + w / 2 - 14, it.ay === undefined ? yr - 46 : it.ay, "acc", 7));
      });
      (o.dims || []).forEach(([a, b, l, lv]) => s.add(f.dimH(Xp(a), Xp(b), (o.iki ? yg2 : yg) + 22 + (lv || 0) * 22, l, false, true)));
      return s;
    };

    // ---------- KOLAY: geçiş süresi ----------
    QB.add({
      id: "fiz10-hareket-uzun-cisim-gecis", subject: "fizik", topic: "hareket", grade: 10, level: 1,
      aile: "hareket-uzun-cisim", unit: "s", decimals: 1,
      scenarios: [
        { // k1 tren köprüyü baştan sona geçer: (L + d)/v
          vars: { L: { values: [100, 150, 200] }, d: { values: [200, 300, 400, 500] }, v: { values: [20, 25, 30] } },
          where: ok("(L + d) / v"),
          answer: "(L + d) / v",
          distractors: ab(["d / v", "L / v", "(d - L) / v", "(L + d) / (2 * v)"]),
          figure: (v, f) => uzun(f, { span: v.L + v.d + 20, items: [{ k: "tren", x: 0, w: v.L, et: f.$("v") + " m/s", yon: 1, ey: 26, ay: 14 }, { k: "kopru", x: v.L + 20, w: v.d }], dims: [[0, v.L, f.$("L") + " m"], [v.L + 20, v.L + 20 + v.d, f.$("d") + " m"]] }),
          text: X((w) => w("Uzunluğu {L} m olan bir tren, {v} m/s sabit hızla giderek uzunluğu {d} m olan bir köprüyü geçiyor. Trenin ön ucu köprüye girdiği andan arka ucu köprüden çıktığı ana kadar geçen süre kaç s'dir?",
            "A {L} m long train travels at a constant {v} m/s across a bridge {d} m long. How long, in s, is it from the moment the front of the train enters the bridge until the rear of the train leaves it?",
            "Ein {L} m langer Zug fährt mit konstant {v} m/s über eine {d} m lange Brücke. Wie viele Sekunden vergehen vom Einfahren der Zugspitze auf die Brücke bis zum Verlassen der Brücke durch das Zugende?")),
          steps: X((w) => [
            w("Ön uç köprüye girdiğinde arka uç köprünün başında kalır. Arka uç köprüden çıkana kadar tren, köprü ile kendi boyunun toplamı kadar yol alır: x = {L} + {d} = {=L+d:0} m.", "When the front enters the bridge the rear is at the start of the bridge. Until the rear leaves, the train covers the bridge length plus its own length: x = {L} + {d} = {=L+d:0} m.", "Wenn die Spitze auf die Brücke fährt, befindet sich das Zugende am Brückenanfang. Bis das Zugende die Brücke verlässt, legt der Zug Brückenlänge plus eigene Länge zurück: x = {L} + {d} = {=L+d:0} m."),
            w("t = x/v = {=L+d:0}/{v} = {=(L+d)/v:1} s.", "t = x/v = {=L+d:0}/{v} = {=(L+d)/v:1} s.", "t = x/v = {=L+d:0}/{v} = {=(L+d)/v:1} s.")]),
        },
        { // k2 tır, sabit radar kapısının önünden geçer: L/v
          vars: { L: { values: [12, 15, 18, 20] }, v: { values: [10, 12, 15, 20, 25] } },
          where: ok("L / v"),
          answer: "L / v",
          distractors: ab(["L * v", "v / L", "2 * L / v", "L / (2 * v)"]),
          figure: (v, f) => uzun(f, { span: 3 * v.L, items: [{ k: "kamyon", x: 0.2 * v.L, w: v.L, et: f.t({ tr: "tır", en: "truck", de: "Lkw" }) + ", " + f.$("v") + " m/s", yon: 1, ey: 24, ay: 12 }, { k: "direk", x: 1.7 * v.L, w: 0, et: f.t({ tr: "radar kapısı", en: "radar gate", de: "Radarschranke" }), ey: 20 }], dims: [[0.2 * v.L, 1.2 * v.L, f.$("L") + " m"]] }),
          text: X((w) => w("Uzunluğu {L} m olan bir tır, {v} m/s sabit hızla giden bir yolda, yol kenarındaki bir ışık bariyerli radar kapısının önünden geçiyor. Kapı, tırın ön ucu önünden geçtiği andan arka ucu geçip bittiği ana kadar kaç s boyunca kesintiye uğrar?",
            "A {L} m long truck drives at a constant {v} m/s past a light-barrier radar gate at the roadside. For how many seconds is the beam interrupted, from the moment the front of the truck passes until the rear has passed?",
            "Ein {L} m langer Lkw fährt mit konstant {v} m/s an einer Lichtschranken-Radarschranke am Straßenrand vorbei. Wie viele Sekunden ist der Strahl unterbrochen, vom Vorbeifahren der Fahrzeugfront bis zum Vorbeifahren des Hecks?")),
          steps: X((w) => [
            w("Bariyer bir noktadır: ön uç geçtiğinde arka uç, tırın kendi boyu kadar geridedir. Kesinti, tırın kendi boyunu almasıyla biter: x = {L} m.", "The beam is a point: when the front passes, the rear is one truck length behind. The interruption ends once the truck has covered its own length: x = {L} m.", "Die Schranke ist ein Punkt: Wenn die Front vorbeifährt, ist das Heck eine Fahrzeuglänge zurück. Die Unterbrechung endet, nachdem der Lkw seine eigene Länge zurückgelegt hat: x = {L} m."),
            w("t = x/v = {L}/{v} = {=L/v:1} s.", "t = x/v = {L}/{v} = {=L/v:1} s.", "t = x/v = {L}/{v} = {=L/v:1} s.")]),
        },
        { // k3 karşılıklı iki tren: (L1 + L2)/(v1 + v2)
          vars: { L1: { values: [100, 150, 200] }, L2: { values: [100, 150, 200, 250] }, v1: { values: [15, 20, 25] }, v2: { values: [15, 20, 25, 30] } },
          where: "v1 != v2 and " + ok("(L1 + L2) / (v1 + v2)"),
          answer: "(L1 + L2) / (v1 + v2)",
          distractors: ab(["(L1 + L2) / abs(v1 - v2)", "(L1 + L2) / v1", "L1 / (v1 + v2)", "(L1 + L2) / (2 * (v1 + v2))"]),
          figure: (v, f) => uzun(f, { span: v.L1 + v.L2, iki: true, items: [{ k: "tren", x: 0, w: v.L1, et: f.$("v1") + " m/s", yon: 1, ey: 14, ay: 28 }, { k: "tren", x: v.L1, w: v.L2, hat: 1, et: f.$("v2") + " m/s", yon: -1, ey: 78, ay: 90 }], dims: [[0, v.L1, f.$("L1") + " m"], [v.L1, v.L1 + v.L2, f.$("L2") + " m"]] }),
          text: X((w) => w("Çift hatlı bir demiryolunda uzunluğu {L1} m olan bir tren {v1} m/s, uzunluğu {L2} m olan başka bir tren ise ters yönde {v2} m/s sabit hızla gidiyor. Trenlerin ön uçları yan yana geldiği andan arka uçları da yan yana geçip ayrıldığı ana kadar kaç s geçer?",
            "On a double-track railway a {L1} m long train moves at {v1} m/s and another {L2} m long train moves in the opposite direction at {v2} m/s, both at constant speed. How many seconds pass from the moment the fronts of the trains are level until their rears have passed each other?",
            "Auf einer zweigleisigen Strecke fährt ein {L1} m langer Zug mit {v1} m/s und ein {L2} m langer Zug in Gegenrichtung mit {v2} m/s, beide mit konstanter Geschwindigkeit. Wie viele Sekunden vergehen von dem Moment, in dem die Zugspitzen nebeneinander sind, bis die Zugenden aneinander vorbei sind?")),
          steps: X((w) => [
            w("Karşılıklı gelen trenlerin birbirine yaklaşma hızı hızların toplamıdır: {v1} + {v2} = {=v1+v2:0} m/s. Birbirini geçmeleri için toplam {L1} + {L2} = {=L1+L2:0} m'lik göreli yol gerekir.", "Trains approaching each other close the gap at the sum of their speeds: {v1} + {v2} = {=v1+v2:0} m/s. To pass each other they need a relative distance of {L1} + {L2} = {=L1+L2:0} m.", "Entgegenkommende Züge nähern sich mit der Summe ihrer Geschwindigkeiten: {v1} + {v2} = {=v1+v2:0} m/s. Zum Aneinandervorbeifahren ist ein Relativweg von {L1} + {L2} = {=L1+L2:0} m nötig."),
            w("t = {=L1+L2:0}/{=v1+v2:0} = {=(L1+L2)/(v1+v2):1} s.", "t = {=L1+L2:0}/{=v1+v2:0} = {=(L1+L2)/(v1+v2):1} s.", "t = {=L1+L2:0}/{=v1+v2:0} = {=(L1+L2)/(v1+v2):1} s.")]),
        },
        { // k4 tünelde tamamen içinde kalma: (d − L)/v
          vars: { L: { values: [100, 150, 200] }, d: { values: [400, 500, 600, 800] }, v: { values: [20, 25, 30] } },
          where: ok("(d - L) / v"),
          answer: "(d - L) / v",
          distractors: ab(["(d + L) / v", "d / v", "L / v", "(d - L) / (2 * v)"]),
          figure: (v, f) => uzun(f, { span: v.d + 40, items: [{ k: "tunel", x: 20, w: v.d, et: "" }, { k: "tren", x: 20, w: v.L, et: f.$("v") + " m/s", yon: 1, ey: 20, ay: 8 }], dims: [[20, 20 + v.L, f.$("L") + " m"], [20, 20 + v.d, f.$("d") + " m", 1]] }),
          text: X((w) => w("Uzunluğu {L} m olan bir tren, {v} m/s sabit hızla uzunluğu {d} m olan bir tünelden geçiyor. Trenin tamamı tünelin içinde kaldığı sürenin başı, arka ucunun tünele girdiği andır, sonu ise ön ucunun tünelden çıktığı andır. Trenin tamamen tünel içinde kaldığı süre kaç s'dir?",
            "A {L} m long train passes through a tunnel {d} m long at a constant {v} m/s. The train is completely inside the tunnel from the moment its rear enters until the moment its front leaves. For how many seconds is the train completely inside the tunnel?",
            "Ein {L} m langer Zug fährt mit konstant {v} m/s durch einen {d} m langen Tunnel. Der Zug ist vollständig im Tunnel vom Moment, in dem sein Ende einfährt, bis zum Moment, in dem seine Spitze ausfährt. Wie viele Sekunden befindet sich der Zug vollständig im Tunnel?")),
          steps: X((w) => [
            w("Arka uç tünele girdiğinde ön uç, tünelin başından {L} m ileridedir. Ön uç tünelden çıkana kadar tren {d} − {L} = {=d-L:0} m yol alır.", "When the rear enters the tunnel the front is {L} m inside. Until the front leaves, the train covers {d} − {L} = {=d-L:0} m.", "Wenn das Ende einfährt, ist die Spitze {L} m im Tunnel. Bis die Spitze ausfährt, legt der Zug {d} − {L} = {=d-L:0} m zurück."),
            w("t = {=d-L:0}/{v} = {=(d-L)/v:1} s.", "t = {=d-L:0}/{v} = {=(d-L)/v:1} s.", "t = {=d-L:0}/{v} = {=(d-L)/v:1} s.")]),
        },
        { // k5 otomobil konvoyu bir gözlemciyi geçer: (n·ℓ + (n − 1)·g)/v
          vars: { n: { values: [3, 4] }, l: { values: [4, 5, 6] }, g: { values: [20, 25, 30] }, v: { values: [10, 15, 20] } },
          where: ok("(n * l + (n - 1) * g) / v"),
          answer: "(n * l + (n - 1) * g) / v",
          distractors: ab(["n * l / v", "(n * l + n * g) / v", "(n - 1) * g / v", "(n * l + (n - 1) * g) / (2 * v)"]),
          figure: (v, f) => { const T = v.n * v.l + (v.n - 1) * v.g, it = []; for (let i = 0; i < v.n; i++) it.push({ k: "oto", x: i * (v.l + v.g), w: v.l, et: i === 0 ? f.$("v") + " m/s" : "", yon: i === 0 ? 1 : 0, ey: 26, ay: 14 }); it.push({ k: "direk", x: T + 12, w: 0, et: f.t({ tr: "gözlemci", en: "observer", de: "Beobachter" }), ey: 22 }); return uzun(f, { span: T + 14, items: it, dims: [[v.l + v.g, 2 * v.l + v.g, f.$("l") + " m"], [v.l, v.l + v.g, f.$("g") + " m", 1]] }); },
          text: X((w) => w("Her biri {l} m uzunluğunda olan {n} otomobil, ardışık araçlar arasında {g} m boşluk bırakarak {v} m/s sabit hızla art arda gidiyor. Yol kenarında duran bir gözlemci, ilk otomobilin ön ucu önünden geçtiği andan son otomobilin arka ucu önünden geçtiği ana kadar kaç s boyunca konvoyun önünden geçtiğini görür?",
            "{n} cars, each {l} m long, drive in a line at a constant {v} m/s with a {g} m gap between successive cars. An observer standing at the roadside sees the convoy pass for how many seconds, from the front of the first car passing until the rear of the last car has passed?",
            "{n} Autos von je {l} m Länge fahren hintereinander mit konstant {v} m/s und {g} m Abstand zwischen aufeinanderfolgenden Wagen. Ein Beobachter am Straßenrand sieht die Kolonne wie viele Sekunden lang vorbeiziehen, vom Vorbeifahren der Front des ersten Autos bis zum Vorbeifahren des Hecks des letzten?")),
          steps: X((w) => [
            w("Konvoyun toplam boyu: {n}·{l} + ({n} − 1)·{g} = {=n*l+(n-1)*g:0} m. Gözlemci bir noktadır; konvoy bu uzunluğu kat edince geçiş biter.", "Total length of the convoy: {n}·{l} + ({n} − 1)·{g} = {=n*l+(n-1)*g:0} m. The observer is a point; the pass ends once the convoy has covered this length.", "Gesamtlänge der Kolonne: {n}·{l} + ({n} − 1)·{g} = {=n*l+(n-1)*g:0} m. Der Beobachter ist ein Punkt; das Vorbeiziehen endet, sobald die Kolonne diese Länge zurückgelegt hat."),
            w("t = {=n*l+(n-1)*g:0}/{v} = {=(n*l+(n-1)*g)/v:1} s.", "t = {=n*l+(n-1)*g:0}/{v} = {=(n*l+(n-1)*g)/v:1} s.", "t = {=n*l+(n-1)*g:0}/{v} = {=(n*l+(n-1)*g)/v:1} s.")]),
        },
      ],
    });

    // ---------- ZOR: iki ayrı geçiş olayından bilinmeyen uzunluk / süre ----------
    QB.add({
      id: "fiz10-hareket-uzun-cisim-tunel", subject: "fizik", topic: "hareket", grade: 10, level: 3,
      aile: "hareket-uzun-cisim", decimals: 1, unit: "m",
      scenarios: [
        { // z1 tren direği t1'de, tüneli t2'de geçer: tünel uzunluğu
          vars: { L: { values: [100, 150, 200] }, v: { values: [20, 25, 30] }, d: { values: [300, 400, 500, 600] }, t1: "L / v", t2: "(L + d) / v" },
          where: ok("L / v") + " and " + ok("(L + d) / v"),
          answer: "d",
          distractors: ab(["v * t2", "v * t2 + L", "v * t1", "d + L"]),
          figure: (v, f) => uzun(f, { span: v.L + v.d + 70, items: [{ k: "tren", x: 0, w: v.L, et: "", yon: 1, ay: 8 }, { k: "direk", x: v.L + 12, w: 0, et: f.t({ tr: "sensör", en: "sensor", de: "Sensor" }), ey: 26 }, { k: "tunel", x: v.L + 50, w: v.d }], dims: [[0, v.L, f.$("L") + " m"], [v.L + 50, v.L + 50 + v.d, "d = ?"]] }),
          text: X((w) => w("Uzunluğu {L} m olan bir tren sabit hızla gidiyor. Yol kenarındaki bir sensör, trenin ön ucunun önünden geçişinden arka ucunun geçişine kadar {=t1:1} s ölçüyor. Aynı hızla giden tren daha sonra bir tünelden geçiyor; ön ucunun tünele girişinden arka ucunun tünelden çıkışına kadar {=t2:1} s geçiyor. Tünelin uzunluğu kaç m'dir?",
            "A {L} m long train runs at constant speed. A roadside sensor measures {=t1:1} s from the front of the train passing it until the rear has passed. Later the train, at the same speed, passes through a tunnel; {=t2:1} s elapse from its front entering to its rear leaving the tunnel. How long is the tunnel, in m?",
            "Ein {L} m langer Zug fährt mit konstanter Geschwindigkeit. Ein Sensor am Gleis misst {=t1:1} s vom Vorbeifahren der Zugspitze bis zum Vorbeifahren des Zugendes. Später fährt der Zug mit gleicher Geschwindigkeit durch einen Tunnel; vom Einfahren der Spitze bis zum Ausfahren des Endes vergehen {=t2:1} s. Wie lang ist der Tunnel in m?")),
          steps: X((w) => [
            w("Sensör bir noktadır: tren kendi boyunu {=t1:1} s'de alır ⇒ v = {L}/{=t1:1} = {v} m/s.", "The sensor is a point: the train covers its own length in {=t1:1} s ⇒ v = {L}/{=t1:1} = {v} m/s.", "Der Sensor ist ein Punkt: Der Zug legt seine Länge in {=t1:1} s zurück ⇒ v = {L}/{=t1:1} = {v} m/s."),
            w("Tünelde yol = v·t₂ = {v}·{=t2:1} = {=v*t2:0} m = tünel + tren boyu ⇒ d = {=v*t2:0} − {L} = {d} m.", "Distance in the tunnel = v·t₂ = {v}·{=t2:1} = {=v*t2:0} m = tunnel + train length ⇒ d = {=v*t2:0} − {L} = {d} m.", "Weg im Tunnel = v·t₂ = {v}·{=t2:1} = {=v*t2:0} m = Tunnel + Zuglänge ⇒ d = {=v*t2:0} − {L} = {d} m.")]),
        },
        { // z2 tır köprüyü t sürede geçer: radar kapısındaki kesinti süresi
          vars: { L: { values: [12, 15, 18, 20] }, v: { values: [10, 12, 15, 20] }, d: { values: [60, 90, 120, 150] }, t: "(L + d) / v", tp: "L / v" },
          where: ok("(L + d) / v") + " and " + ok("L / v"),
          answer: "L / v", unit: "s",
          distractors: ab(["t", "t / 2", "L * t / d", "d / v"]),
          figure: (v, f) => uzun(f, { span: v.L + v.d + 30, items: [{ k: "kamyon", x: 0, w: v.L, et: f.t({ tr: "tır", en: "truck", de: "Lkw" }), yon: 1, ey: 44, ay: 14 }, { k: "kopru", x: v.L + 14, w: v.d }], dims: [[0, v.L, f.$("L") + " m"], [v.L + 14, v.L + 14 + v.d, f.$("d") + " m"]] }),
          text: X((w) => w("Uzunluğu {L} m olan bir tır, sabit hızla giderek uzunluğu {d} m olan bir köprüyü geçiyor; ön ucunun köprüye girişinden arka ucunun köprüden çıkışına kadar {=t:1} s geçiyor. Aynı hızla giden tır, yol kenarındaki bir ışık bariyerinin önünden kaç s'de tamamen geçer?",
            "A {L} m long truck crosses a bridge {d} m long at constant speed; {=t:1} s elapse from its front entering to its rear leaving the bridge. At the same speed, how many seconds does the truck take to pass a roadside light barrier completely?",
            "Ein {L} m langer Lkw überquert mit konstanter Geschwindigkeit eine {d} m lange Brücke; vom Auffahren der Front bis zum Verlassen der Brücke durch das Heck vergehen {=t:1} s. Wie viele Sekunden braucht der Lkw bei gleicher Geschwindigkeit, um eine Lichtschranke am Straßenrand vollständig zu passieren?")),
          steps: X((w) => [
            w("Köprüde alınan yol {L} + {d} = {=L+d:0} m ⇒ v = {=L+d:0}/{=t:1} = {v} m/s.", "Distance on the bridge {L} + {d} = {=L+d:0} m ⇒ v = {=L+d:0}/{=t:1} = {v} m/s.", "Weg auf der Brücke {L} + {d} = {=L+d:0} m ⇒ v = {=L+d:0}/{=t:1} = {v} m/s."),
            w("Bariyer bir noktadır: tır kendi boyunu alır ⇒ t = {L}/{v} = {=L/v:1} s.", "The barrier is a point: the truck covers its own length ⇒ t = {L}/{v} = {=L/v:1} s.", "Die Schranke ist ein Punkt: Der Lkw legt seine eigene Länge zurück ⇒ t = {L}/{v} = {=L/v:1} s.")]),
        },
        { // z3 karşılıklı trenler: bilinmeyen ikinci tren uzunluğu
          vars: { L1: { values: [100, 150, 200] }, L2: { values: [100, 150, 200, 250] }, v1: { values: [15, 20, 25] }, v2: { values: [15, 20, 25, 30] }, t: "(L1 + L2) / (v1 + v2)" },
          where: "v1 != v2 and " + ok("(L1 + L2) / (v1 + v2)"),
          answer: "L2",
          distractors: ab(["(v1 + v2) * t", "(v1 - v2) * t - L1", "v2 * t", "(v1 + v2) * t + L1"]),
          figure: (v, f) => uzun(f, { span: v.L1 + v.L2, iki: true, items: [{ k: "tren", x: 0, w: v.L1, et: f.$("v1") + " m/s", yon: 1, ey: 14, ay: 28 }, { k: "tren", x: v.L1, w: v.L2, hat: 1, et: f.$("v2") + " m/s", yon: -1, ey: 78, ay: 90 }], dims: [[0, v.L1, f.$("L1") + " m"], [v.L1, v.L1 + v.L2, "L₂ = ?"]] }),
          text: X((w) => w("Çift hatlı bir demiryolunda uzunluğu {L1} m olan bir tren {v1} m/s hızla, uzunluğu bilinmeyen başka bir tren ise ters yönde {v2} m/s hızla sabit hızlarla gidiyor. Trenlerin ön uçları yan yana geldiği andan arka uçları da birbirini geçip ayrıldığı ana kadar {=t:1} s geçtiğine göre ikinci trenin uzunluğu kaç m'dir?",
            "On a double-track railway a {L1} m long train moves at {v1} m/s and another train of unknown length moves in the opposite direction at {v2} m/s, both at constant speed. If {=t:1} s pass from the moment their fronts are level until their rears have passed each other, how long is the second train, in m?",
            "Auf einer zweigleisigen Strecke fährt ein {L1} m langer Zug mit {v1} m/s und ein Zug unbekannter Länge in Gegenrichtung mit {v2} m/s, beide mit konstanter Geschwindigkeit. Vergehen von dem Moment, in dem die Spitzen nebeneinander sind, bis die Enden aneinander vorbei sind, {=t:1} s, wie lang ist dann der zweite Zug in m?")),
          steps: X((w) => [
            w("Göreli (yaklaşma) hız: {v1} + {v2} = {=v1+v2:0} m/s. {=t:1} s'de birbirlerine göre alınan yol: {=v1+v2:0}·{=t:1} = {=L1+L2:0} m.", "Relative (closing) speed: {v1} + {v2} = {=v1+v2:0} m/s. Relative distance in {=t:1} s: {=v1+v2:0}·{=t:1} = {=L1+L2:0} m.", "Relative (Annäherungs-)Geschwindigkeit: {v1} + {v2} = {=v1+v2:0} m/s. Relativweg in {=t:1} s: {=v1+v2:0}·{=t:1} = {=L1+L2:0} m."),
            w("Bu yol iki trenin boylarının toplamıdır: L₂ = {=L1+L2:0} − {L1} = {L2} m.", "This distance is the sum of the two lengths: L₂ = {=L1+L2:0} − {L1} = {L2} m.", "Dieser Weg ist die Summe beider Zuglängen: L₂ = {=L1+L2:0} − {L1} = {L2} m.")]),
        },
        { // z4 tünel: tamamen içinde kalma ve toplam geçiş süresinden tren boyu
          vars: { L: { values: [100, 150, 200] }, v: { values: [20, 25, 30] }, d: { values: [400, 500, 600, 800] }, tt: "(d + L) / v", ti: "(d - L) / v" },
          where: ok("(d + L) / v") + " and " + ok("(d - L) / v"),
          answer: "L",
          distractors: ab(["v * ti", "v * tt", "d - v * ti", "v * (tt - ti)"]),
          figure: (v, f) => uzun(f, { span: v.d + 40, items: [{ k: "tunel", x: 20, w: v.d }, { k: "tren", x: 20, w: v.L, yon: 1, ay: 8 }], dims: [[20, 20 + v.L, "L = ?"], [20, 20 + v.d, f.$("d") + " m", 1]] }),
          text: X((w) => w("{d} m uzunluğundaki bir tünelden sabit hızla geçen bir trenin ön ucunun tünele girişinden arka ucunun tünelden çıkışına kadar geçen süre {=tt:1} s, trenin tamamen tünel içinde kaldığı süre ise {=ti:1} s'dir. Trenin uzunluğu kaç m'dir?",
            "A train passes at constant speed through a tunnel {d} m long. {=tt:1} s elapse from its front entering to its rear leaving the tunnel, and the train is completely inside the tunnel for {=ti:1} s. How long is the train, in m?",
            "Ein Zug fährt mit konstanter Geschwindigkeit durch einen {d} m langen Tunnel. Vom Einfahren der Spitze bis zum Ausfahren des Endes vergehen {=tt:1} s, und der Zug ist {=ti:1} s lang vollständig im Tunnel. Wie lang ist der Zug in m?")),
          steps: X((w) => [
            w("Toplam geçişte yol d + L, tamamen içeride kalmada d − L'dir. İkisi toplanırsa 2d = v·(t_toplam + t_iç) ⇒ v = 2·{d}/({=tt:1} + {=ti:1}) = {v} m/s.", "In the full pass the distance is d + L, while fully inside it is d − L. Adding the two gives 2d = v·(t_total + t_in) ⇒ v = 2·{d}/({=tt:1} + {=ti:1}) = {v} m/s.", "Beim gesamten Durchfahren ist der Weg d + L, vollständig im Tunnel d − L. Addiert ergibt 2d = v·(t_gesamt + t_innen) ⇒ v = 2·{d}/({=tt:1} + {=ti:1}) = {v} m/s."),
            w("Çıkarılırsa 2L = v·(t_toplam − t_iç) ⇒ L = {v}·({=tt:1} − {=ti:1})/2 = {L} m.", "Subtracting gives 2L = v·(t_total − t_in) ⇒ L = {v}·({=tt:1} − {=ti:1})/2 = {L} m.", "Subtrahiert ergibt 2L = v·(t_gesamt − t_innen) ⇒ L = {v}·({=tt:1} − {=ti:1})/2 = {L} m.")]),
        },
        { // z5 konvoy gözlemciyi t sürede geçer: köprüyü geçiş süresi
          vars: { n: { values: [3, 4] }, l: { values: [4, 5, 6] }, g: { values: [20, 25, 30] }, v: { values: [10, 15, 20] }, d: { values: [60, 90, 120, 150] }, t: "(n * l + (n - 1) * g) / v", T: "(n * l + (n - 1) * g + d) / v" },
          where: ok("(n * l + (n - 1) * g) / v") + " and " + ok("(n * l + (n - 1) * g + d) / v"),
          answer: "(n * l + (n - 1) * g + d) / v", unit: "s",
          distractors: ab(["(n * l + d) / v", "t + d / v + g / v", "d / v", "t * 2"]),
          figure: (v, f) => { const it = []; for (let i = 0; i < v.n; i++) it.push({ k: "oto", x: i * 54, w: 22, yon: i === 0 ? 1 : 0, ay: 56 }); const e = v.n * 54 - 32 + 20; it.push({ k: "kopru", x: e, w: 120 }); return uzun(f, { span: e + 130, items: it, dims: [[0, 22, f.$("l") + " m"], [22, 54, f.$("g") + " m", 1], [e, e + 120, f.$("d") + " m"]] }).add(f.text(312, 20, f.t({ tr: "ölçekli değil", en: "not to scale", de: "nicht maßstäblich" }), { a: "end", cls: "mut" })); },
          text: X((w) => w("Her biri {l} m uzunluğunda olan {n} otomobil, ardışık araçlar arasında {g} m boşluk bırakarak sabit hızla art arda gidiyor. Konvoy, yol kenarındaki bir gözlemcinin önünden ilk aracın ön ucundan son aracın arka ucuna kadar {=t:1} s'de geçiyor. Aynı hızla giden konvoy uzunluğu {d} m olan bir köprüyü, ilk aracın ön ucunun köprüye girişinden son aracın arka ucunun köprüden çıkışına kadar kaç s'de geçer?",
            "{n} cars, each {l} m long, drive in a line at constant speed with a {g} m gap between successive cars. The convoy passes a roadside observer in {=t:1} s, from the front of the first car to the rear of the last. At the same speed, how many seconds does the convoy need to cross a bridge {d} m long, from the front of the first car entering to the rear of the last car leaving?",
            "{n} Autos von je {l} m Länge fahren mit konstanter Geschwindigkeit und {g} m Abstand hintereinander. Die Kolonne zieht in {=t:1} s an einem Beobachter am Straßenrand vorbei, von der Front des ersten bis zum Heck des letzten Wagens. Wie viele Sekunden braucht die Kolonne bei gleicher Geschwindigkeit für die Überquerung einer {d} m langen Brücke, von der Auffahrt der Front des ersten bis zum Verlassen durch das Heck des letzten Wagens?")),
          steps: X((w) => [
            w("Konvoy boyu: {n}·{l} + ({n} − 1)·{g} = {=n*l+(n-1)*g:0} m; gözlemciyi {=t:1} s'de geçtiğine göre v = {=n*l+(n-1)*g:0}/{=t:1} = {v} m/s.", "Convoy length: {n}·{l} + ({n} − 1)·{g} = {=n*l+(n-1)*g:0} m; it passes the observer in {=t:1} s, so v = {=n*l+(n-1)*g:0}/{=t:1} = {v} m/s.", "Länge der Kolonne: {n}·{l} + ({n} − 1)·{g} = {=n*l+(n-1)*g:0} m; sie braucht {=t:1} s am Beobachter vorbei, also v = {=n*l+(n-1)*g:0}/{=t:1} = {v} m/s."),
            w("Köprüde toplam yol {=n*l+(n-1)*g:0} + {d} = {=n*l+(n-1)*g+d:0} m ⇒ t = {=n*l+(n-1)*g+d:0}/{v} = {=T:1} s.", "Total distance on the bridge {=n*l+(n-1)*g:0} + {d} = {=n*l+(n-1)*g+d:0} m ⇒ t = {=n*l+(n-1)*g+d:0}/{v} = {=T:1} s.", "Gesamtweg auf der Brücke {=n*l+(n-1)*g:0} + {d} = {=n*l+(n-1)*g+d:0} m ⇒ t = {=n*l+(n-1)*g+d:0}/{v} = {=T:1} s.")]),
        },
      ],
    });
  }
  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
