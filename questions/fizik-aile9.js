// FİZİK · aile-9 (K14 parti 6): 11. sınıf elektrostatik (alan, denge, ivme) + 10. sınıf hareket (Galilei, x-t parabol, uzun cisim)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile9.js) yeniden hesaplar.
(function () {
  "use strict";

  // ===== Aile: elektrostatik-alan-iki-yuk (iki noktasal yükün P'deki net alanı) — kolay + orta =====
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
      id: "fiz11-elektrostatik-alan-iki-yuk-net", subject: "fizik", topic: "elektrostatik", grade: 11, level: 1,
      aile: "elektrostatik-alan-iki-yuk",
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
            w(`E_K = 9·10⁹·{qa}·10⁻⁹/({ra}·10⁻²)² = ${T(E("qa", "ra"))} kN/C, E_L = ${T(E("qb", "rb"))} kN/C.`, `E_K = 9·10⁹·{qa}·10⁻⁹/({ra}·10⁻²)² = ${T(E("qa", "ra"))} kN/C, E_L = ${T(E("qb", "rb"))} kN/C.`, `E_K = 9·10⁹·{qa}·10⁻⁹/({ra}·10⁻²)² = ${T(E("qa", "ra"))} kN/C, E_L = ${T(E("qb", "rb"))} kN/C.`),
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
            w(`E_K = ${T(E("qa", "ra"))} kN/C, E_L = ${T(E("qb", "rb"))} kN/C.`, `E_K = ${T(E("qa", "ra"))} kN/C, E_L = ${T(E("qb", "rb"))} kN/C.`, `E_K = ${T(E("qa", "ra"))} kN/C, E_L = ${T(E("qb", "rb"))} kN/C.`),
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
            w(`E_K = 9·10⁹·{qa}·10⁻⁹/({=d+r:0}·10⁻²)² = ${T(E("qa", "(d + r)"))} kN/C, E_L = ${T(E("qb", "r"))} kN/C.`, `E_K = 9·10⁹·{qa}·10⁻⁹/({=d+r:0}·10⁻²)² = ${T(E("qa", "(d + r)"))} kN/C, E_L = ${T(E("qb", "r"))} kN/C.`, `E_K = 9·10⁹·{qa}·10⁻⁹/({=d+r:0}·10⁻²)² = ${T(E("qa", "(d + r)"))} kN/C, E_L = ${T(E("qb", "r"))} kN/C.`),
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
            w(`E_K = ${T(E("qa", "(d + r)"))} kN/C, E_L = ${T(E("qb", "r"))} kN/C.`, `E_K = ${T(E("qa", "(d + r)"))} kN/C, E_L = ${T(E("qb", "r"))} kN/C.`, `E_K = ${T(E("qa", "(d + r)"))} kN/C, E_L = ${T(E("qb", "r"))} kN/C.`),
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
            w("Alanlar P'de birbirine diktir; net alan büyüklükleri Pisagor ile birleşir. E_K = 90·{=3*m:0}/{r}² = {=270*m/(r*r):1} kN/C, E_L = 90·{=4*m:0}/{r}² = {=360*m/(r*r):1} kN/C.", "The two fields at P are perpendicular, so the magnitudes combine by Pythagoras. E_K = 90·{=3*m:0}/{r}² = {=270*m/(r*r):1} kN/C, E_L = 90·{=4*m:0}/{r}² = {=360*m/(r*r):1} kN/C.", "Die beiden Felder stehen in P senkrecht aufeinander; die Beträge werden nach Pythagoras zusammengesetzt. E_K = 90·{=3*m:0}/{r}² = {=270*m/(r*r):1} kN/C, E_L = 90·{=4*m:0}/{r}² = {=360*m/(r*r):1} kN/C."),
            w("E = √({=270*m/(r*r):1}² + {=360*m/(r*r):1}²) = {=450*m/(r*r):1} kN/C.", "E = √({=270*m/(r*r):1}² + {=360*m/(r*r):1}²) = {=450*m/(r*r):1} kN/C.", "E = √({=270*m/(r*r):1}² + {=360*m/(r*r):1}²) = {=450*m/(r*r):1} kN/C.")]),
        },
      ],
    });

    // ---------- ORTA: ters soru, bilinmeyen yükün büyüklüğü ----------
    QB.add({
      id: "fiz11-elektrostatik-alan-iki-yuk-ters", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
      aile: "elektrostatik-alan-iki-yuk",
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
            w("Arada, zıt yüklerin alanları aynı yöndedir: E = E_K + E_L. E_K = 90·{qa}/{ra}² = {=" + E("qa", "ra") + ":1} kN/C.", "Between opposite charges the fields point the same way: E = E_K + E_L. E_K = 90·{qa}/{ra}² = {=" + E("qa", "ra") + ":1} kN/C.", "Zwischen ungleichnamigen Ladungen zeigen die Felder gleich: E = E_K + E_L. E_K = 90·{qa}/{ra}² = {=" + E("qa", "ra") + ":1} kN/C."),
            w("E_L = {=E:1} − {=" + E("qa", "ra") + ":1} = {=" + E("qb", "rb") + ":1} kN/C.", "E_L = {=E:1} − {=" + E("qa", "ra") + ":1} = {=" + E("qb", "rb") + ":1} kN/C.", "E_L = {=E:1} − {=" + E("qa", "ra") + ":1} = {=" + E("qb", "rb") + ":1} kN/C."),
            w("Q = E_L·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.")]),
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
            w("İki yük de pozitif, alanlar zıt yönlü. Net alan L'ye doğru olduğundan E = E_K − E_L. E_K = {=" + E("qa", "ra") + ":1} kN/C.", "Both charges are positive, so the fields oppose. The net field points toward L, so E = E_K − E_L. E_K = {=" + E("qa", "ra") + ":1} kN/C.", "Beide Ladungen sind positiv, die Felder sind entgegengesetzt. Das Gesamtfeld zeigt zu L, also E = E_K − E_L. E_K = {=" + E("qa", "ra") + ":1} kN/C."),
            w("E_L = {=" + E("qa", "ra") + ":1} − {=E:1} = {=" + E("qb", "rb") + ":1} kN/C.", "E_L = {=" + E("qa", "ra") + ":1} − {=E:1} = {=" + E("qb", "rb") + ":1} kN/C.", "E_L = {=" + E("qa", "ra") + ":1} − {=E:1} = {=" + E("qb", "rb") + ":1} kN/C."),
            w("Q = E_L·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "rb") + ":1}·{rb}²/90 = {qb} nC.")]),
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
            w("K'nin alanı P'de K'den uzağa, L'nin alanı L'ye doğru (zıt yönde). Net alan K'den uzağa: E = E_K − E_L. E_K = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "At P the field of K points away from K, that of L toward L (opposite). The net field points away from K: E = E_K − E_L. E_K = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "In P zeigt das Feld von K von K weg, das von L zu L hin (entgegengesetzt). Das Gesamtfeld zeigt von K weg: E = E_K − E_L. E_K = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C."),
            w("E_L = {=" + E("qa", "(d + r)") + ":1} − {=E:1} = {=" + E("qb", "r") + ":1} kN/C.", "E_L = {=" + E("qa", "(d + r)") + ":1} − {=E:1} = {=" + E("qb", "r") + ":1} kN/C.", "E_L = {=" + E("qa", "(d + r)") + ":1} − {=E:1} = {=" + E("qb", "r") + ":1} kN/C."),
            w("Q = E_L·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.")]),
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
            w("İki yük de negatif; P'de iki alan da aynı yönde olduğundan E = E_K + E_L. E_K = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "Both charges are negative; at P the two fields point the same way, so E = E_K + E_L. E_K = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C.", "Beide Ladungen sind negativ; in P zeigen die Felder gleich, also E = E_K + E_L. E_K = 90·{qa}/{=d+r:0}² = {=" + E("qa", "(d + r)") + ":1} kN/C."),
            w("E_L = {=E:1} − {=" + E("qa", "(d + r)") + ":1} = {=" + E("qb", "r") + ":1} kN/C.", "E_L = {=E:1} − {=" + E("qa", "(d + r)") + ":1} = {=" + E("qb", "r") + ":1} kN/C.", "E_L = {=E:1} − {=" + E("qa", "(d + r)") + ":1} = {=" + E("qb", "r") + ":1} kN/C."),
            w("Q = E_L·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.", "Q = E_L·r²/90 = {=" + E("qb", "r") + ":1}·{r}²/90 = {qb} nC.")]),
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
            w("Alanlar P'de dik: E² = E_K² + E_L². E_K = 90·{=qa:0}/{r}² = {=30*s:0} kN/C.", "The fields at P are perpendicular: E² = E_K² + E_L². E_K = 90·{=qa:0}/{r}² = {=30*s:0} kN/C.", "Die Felder in P stehen senkrecht: E² = E_K² + E_L². E_K = 90·{=qa:0}/{r}² = {=30*s:0} kN/C."),
            w("E_L = √({E}² − {=30*s:0}²) = {=40*s:0} kN/C.", "E_L = √({E}² − {=30*s:0}²) = {=40*s:0} kN/C.", "E_L = √({E}² − {=30*s:0}²) = {=40*s:0} kN/C."),
            w("Q = E_L·r²/90 = {=40*s:0}·{r}²/90 = {=qb:0} nC.", "Q = E_L·r²/90 = {=40*s:0}·{r}²/90 = {=qb:0} nC.", "Q = E_L·r²/90 = {=40*s:0}·{r}²/90 = {=qb:0} nC.")]),
        },
      ],
    });
  }
})();
