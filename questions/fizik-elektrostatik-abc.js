// FİZİK · Elektrostatik — Coulomb kuvveti ve elektriklenme (ABC ek şablonları):
//   doğru üzerindeki üç yükte bileşke kuvvet, ipe asılı yüklü kürenin dengesi (şekilli),
//   elektroskobun etkiyle yüklenip topraklanması (yargı), farklı yarıçaplı kürelerin ardışık
//   dokundurulması (sıralama), iki özdeş kürede dokunmadan önce/sonra Coulomb kuvveti (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Birim kısaltması: q μC, r cm alınınca F = k·q₁·q₂ / r² = 90 · q₁ · q₂ / r² N
//   (9·10⁹ · 10⁻⁶ · 10⁻⁶ / 10⁻⁴ = 90).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde)
// hepsinin birbirinden ve doğru cevaptan farklı olmasını sağlar.

(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "elektrostatik", ...t });
  // a, b, c… ifadeleri k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  // x ile y'nin karşılaştırması: −1, 0, 1 (eşitlik 10⁻⁶ duyarlıkla)
  const cmp = (x, y) => `if(abs((${x}) - (${y})) < 0.000001, 0, if((${x}) > (${y}), 1, -1))`;
  const K_DATA = T(
    "(k = 9·10<sup>9</sup> N·m²/C²)",
    "(k = 9·10<sup>9</sup> N·m²/C²)",
    "(k = 9·10<sup>9</sup> N·m²/C²)",
  );
  const sgn = (x) => `{if:${x} > 0|+|}{${x}}`; // pozitif yüke + işareti

  // Doğru üzerindeki yükler için şekil (kurgular): konumlar cm cinsinden ölçekli; o = {x: [cm], ad, q (sayı ya da "?"), hedef (vurgulu yük), dim ([i, j, etiket] listesi), eski (kaydırmadan önceki L konumu, kesikli), not (altta not)}
  const satirFig = (v, f, o) => {
    const s = f.svg(360, 150), x0 = 40, sc = 280 / (o.x[o.x.length - 1] - o.x[0]), X = o.x.map((c) => x0 + (c - o.x[0]) * sc);
    const lab = (q) => (q === "?" ? "?" : (q > 0 ? "+" : "") + f.n(q) + " μC");
    const R = 13, Xs = [14, ...X.flatMap((x) => [x - R, x + R]), 346];
    for (let i = 0; i < Xs.length; i += 2) s.add(f.line(Xs[i], 52, Xs[i + 1], 52, "thin"));
    if (o.eski !== undefined) s.add(f.dashed(x0 + o.eski * sc, 40, x0 + o.eski * sc, 64));
    o.x.forEach((c, i) => s.add(f.yuk(X[i], 52, o.q[i] === "?" ? "?" : o.q[i], { r: 13, size: 14 }), f.text(X[i], 22, o.ad[i], { cls: i === o.hedef ? "acc b" : "b" }), f.text(X[i], 80, lab(o.q[i]), { size: 12 })));
    const seg = o.dim || X.slice(1).map((_, i) => [i, i + 1, o.x[i + 1] - o.x[i]]);
    seg.forEach(([i, j, d]) => s.add(f.dimH(X[i], X[j], 110, f.n(d) + " cm", true)));
    if (o.not) s.add(f.text(180, 138, o.not, { size: 12, cls: "acc" }));
    return s;
  };

  // ---------- 1) Doğru üzerindeki üç yük: ortadaki ya da uçtaki yüke bileşke kuvvet ----------
  add({
    id: "fiz11-coulomb-dogrusal-bileske", grade: 11, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      qK: { values: [-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8] },
      qL: { values: [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] },
      qM: { values: [-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8] },
      a: { values: [10, 15, 20, 30] },
      b: { values: [10, 15, 20, 30] },
      pos: { values: [0, 1] },                     // 0: L'ye (ortadaki), 1: M'ye (uçtaki) etki eden kuvvet
      rK: "if(pos == 0, a, a + b)",                // K ile hedef yük arası
      qT: "if(pos == 0, qL, qM)",                  // hedef yük
      qO: "if(pos == 0, qM, qL)",                  // hedefin {b} cm ötesindeki komşusu
      F1: "90 * abs(qK * qT) / rK^2",              // K'nin uyguladığı kuvvet
      F2: "90 * abs(qO * qT) / b^2",               // komşunun uyguladığı kuvvet
      sK: "if(qK * qT > 0, 1, -1)",                // +1 → sağa (K solda: itme sağa)
      sO: "if(pos == 0, -1, 1) * if(qO * qT > 0, 1, -1)",
      Fx: "if(pos == 0, 90 * qL * (qK / a^2 - qM / b^2), 90 * qM * (qK / (a + b)^2 + qL / b^2))",
      F: "abs(Fx)",
      d1: "F1 + F2 + abs(F1 - F2) - F",            // yönler ters yorumlandı (toplamak/çıkarmak karıştı)
      d2: "if(pos == 0, abs(90 * qL * (qK / a^2 - qM / (a + b)^2)), abs(90 * qM * (qK / a^2 + qL / b^2)))", // uzaklık yanlış alındı
      d3: "F1",                                    // yalnız K'nin kuvveti
      d4: "F2",                                    // yalnız komşu yükün kuvveti
    },
    where: ["abs(100 * F - round(100 * F)) < 0.000001", "F >= 0.5", "F <= 40", "F1 <= 60", "F2 <= 60", "d1 >= 0.1", "d2 >= 0.1", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
    answer: "F", decimals: 2, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: {
      tr: `Yalıtkan yatay bir zeminde aynı doğru üzerinde bulunan K, L ve M noktasal yükleri şekildeki gibi sabitlenmiştir. K ile L arasındaki uzaklık {a} cm, L ile M arasındaki uzaklık {b} cm; yükler q<sub>K</sub> = ${sgn("qK")} μC, q<sub>L</sub> = ${sgn("qL")} μC ve q<sub>M</sub> = ${sgn("qM")} μC olarak verilmiştir. Buna göre {if:pos == 0|L|M} yüküne etki eden net elektriksel kuvvetin büyüklüğü kaç N olur? ` + K_DATA.tr,
      en: `Point charges K, L and M lying on one straight line are fixed on an insulating horizontal surface as shown. The distance between K and L is {a} cm and between L and M is {b} cm; the charges are q<sub>K</sub> = ${sgn("qK")} μC, q<sub>L</sub> = ${sgn("qL")} μC and q<sub>M</sub> = ${sgn("qM")} μC. What is the magnitude of the net electric force on charge {if:pos == 0|L|M}, in N? ` + K_DATA.en,
      de: `Die Punktladungen K, L und M liegen auf einer Geraden und sind wie abgebildet auf einer isolierenden waagerechten Unterlage befestigt. Der Abstand zwischen K und L beträgt {a} cm, zwischen L und M {b} cm; die Ladungen sind q<sub>K</sub> = ${sgn("qK")} μC, q<sub>L</sub> = ${sgn("qL")} μC und q<sub>M</sub> = ${sgn("qM")} μC. Wie groß ist die resultierende elektrische Kraft auf die Ladung {if:pos == 0|L|M} in N? ` + K_DATA.de,
    },
    figure: (v, f) => {
      const s = f.svg(360, 130);
      const x0 = 40, sc = 280 / (v.a + v.b);
      const xs = [x0, x0 + v.a * sc, x0 + (v.a + v.b) * sc];
      const sign = (q) => (q > 0 ? "+" : "") + f.n(q) + " μC";
      s.add(f.dimHalo ? [14, ...xs.flatMap((x) => [x - 14, x + 14]), 346].reduce((a, x, i, arr) => (i % 2 ? a : a + f.line(x, 52, arr[i + 1], 52, "thin")), "") : f.line(14, 52, 346, 52, "thin"));
      [["K", v.qK], ["L", v.qL], ["M", v.qM]].forEach(([n, q], i) => {
        const target = (v.pos === 0 && i === 1) || (v.pos === 1 && i === 2);
        s.add(f.yuk(xs[i], 52, q, { r: 13, size: 14 }),
          f.text(xs[i], 22, n, { cls: target ? "acc b" : "b" }), f.text(xs[i], 80, sign(q), { size: 12 }));
      });
      s.add(f.dimH(xs[0], xs[1], 110, f.$("a") + " cm", true), f.dimH(xs[1], xs[2], 110, f.$("b") + " cm", true));
      return s;
    },
    // Kurgular: iki yük (özgün), L'de net kuvvet sıfır (ters soru), dört yük, L kaydırılınca, M'deki kuvvetten K'nin yükü
    scenarios: [
      {
        // yük simgelerinin içindeki işaret doğru çizgisine binmesin: doğru yalnız simgeler arasında çizilir
        figure: (v, f) => {
          const s = f.svg(360, 130);
          const x0 = 40, sc = 280 / (v.a + v.b);
          const xs = [x0, x0 + v.a * sc, x0 + (v.a + v.b) * sc];
          const sign = (q) => (q > 0 ? "+" : "") + f.n(q) + " μC";
          s.add(f.line(14, 52, xs[0] - 13, 52, "thin"), f.line(xs[0] + 13, 52, xs[1] - 13, 52, "thin"), f.line(xs[1] + 13, 52, xs[2] - 13, 52, "thin"), f.line(xs[2] + 13, 52, 346, 52, "thin"));
          [["K", v.qK], ["L", v.qL], ["M", v.qM]].forEach(([n, q], i) => {
            const target = (v.pos === 0 && i === 1) || (v.pos === 1 && i === 2);
            s.add(f.yuk(xs[i], 52, q, { r: 13, size: 14 }),
              f.text(xs[i], 22, n, { cls: target ? "acc b" : "b" }), f.text(xs[i], 80, sign(q), { size: 12 }));
          });
          s.add(f.dimH(xs[0], xs[1], 110, f.$("a") + " cm", true), f.dimH(xs[1], xs[2], 110, f.$("b") + " cm", true));
          return s;
        },
      },
      { vars: { qK: { values: [-6, -4, -3, -2, 2, 3, 4, 6] }, qL: { values: [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] }, a: { values: [10, 20, 30] }, b: { values: [10, 20, 30] },
          qM: "qK * b ^ 2 / a ^ 2", d1: "qK * b / a", d2: "qK * a / b", d3: "qK * a ^ 2 / b ^ 2", d4: "-qK * b ^ 2 / a ^ 2" },
        where: ["qM == round(qM)", "abs(qM) <= 40", "a != b", ...distinct(["qM", "d1", "d2", "d3", "d4"], 1), "d1 == round(d1)", "d2 == round(d2)", "d3 == round(d3)"],
        answer: "qM", decimals: 0, unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan yatay bir zeminde aynı doğru üzerinde bulunan K, L ve M noktasal yükleri şekildeki gibi sabitlenmiştir. K ile L arasındaki uzaklık {a} cm, L ile M arasındaki uzaklık {b} cm; q<sub>K</sub> = " + sgn("qK") + " μC ve q<sub>L</sub> = " + sgn("qL") + " μC'dir. L yüküne etki eden net elektriksel kuvvet sıfır olduğuna göre M yükü (işaretiyle) kaç μC'dir?",
          "Point charges K, L and M lie on one straight line and are fixed on an insulating horizontal surface as shown. K and L are {a} cm apart, L and M are {b} cm apart; q<sub>K</sub> = " + sgn("qK") + " μC and q<sub>L</sub> = " + sgn("qL") + " μC. The net electric force on charge L is zero. What is charge M, with its sign, in μC?",
          "Die Punktladungen K, L und M liegen auf einer Geraden und sind wie abgebildet auf einer isolierenden waagerechten Unterlage befestigt. K und L sind {a} cm, L und M {b} cm voneinander entfernt; q<sub>K</sub> = " + sgn("qK") + " μC und q<sub>L</sub> = " + sgn("qL") + " μC. Die resultierende elektrische Kraft auf die Ladung L ist null. Wie groß ist die Ladung M mit Vorzeichen in μC?"),
        figure: (v, f) => satirFig(v, f, { x: [0, v.a, v.a + v.b], ad: ["K", "L", "M"], q: [v.qK, v.qL, "?"], hedef: 1, not: f.t({ tr: "L'de net kuvvet = 0", en: "net force on L = 0", de: "Gesamtkraft auf L = 0" }) }),
        steps: { tr: ["L'de net kuvvet sıfırsa K ve M'nin L'ye uyguladığı kuvvetler zıt yönlü ve eşit büyüklüktedir: k·|q<sub>K</sub>·q<sub>L</sub>| / {a}² = k·|q<sub>M</sub>·q<sub>L</sub>| / {b}². q<sub>L</sub> sadeleşir.", "|q<sub>M</sub>| = |q<sub>K</sub>| · ({b} / {a})² = {=abs(qK)} · {=(b/a)^2:2} = {=abs(qM)} μC.", "K ve M'nin L'ye kuvvetleri zıt yönlü olabilmesi için (L aralarında) q<sub>M</sub> ile q<sub>K</sub> aynı işaretli olmalıdır: q<sub>M</sub> = {qM} μC. (Sık hata: uzaklık oranının karesini almamak; işareti ters almak.)"],
          en: ["If the net force on L is zero, the forces of K and M on L are opposite and equal in magnitude: k·|q<sub>K</sub>·q<sub>L</sub>| / {a}² = k·|q<sub>M</sub>·q<sub>L</sub>| / {b}². q<sub>L</sub> cancels.", "|q<sub>M</sub>| = |q<sub>K</sub>| · ({b} / {a})² = {=abs(qK)} · {=(b/a)^2:2} = {=abs(qM)} μC.", "For the forces of K and M on L (L in between) to point opposite ways, q<sub>M</sub> must have the same sign as q<sub>K</sub>: q<sub>M</sub> = {qM} μC. (Common mistakes: not squaring the distance ratio; taking the opposite sign.)"],
          de: ["Ist die Gesamtkraft auf L null, sind die Kräfte von K und M auf L entgegengesetzt und gleich groß: k·|q<sub>K</sub>·q<sub>L</sub>| / {a}² = k·|q<sub>M</sub>·q<sub>L</sub>| / {b}². q<sub>L</sub> kürzt sich.", "|q<sub>M</sub>| = |q<sub>K</sub>| · ({b} / {a})² = {=abs(qK)} · {=(b/a)^2:2} = {=abs(qM)} μC.", "Damit die Kräfte von K und M auf L (L liegt dazwischen) entgegengesetzt zeigen, muss q<sub>M</sub> dasselbe Vorzeichen wie q<sub>K</sub> haben: q<sub>M</sub> = {qM} μC. (Häufige Fehler: das Abstandsverhältnis nicht quadrieren; das Vorzeichen umkehren.)"] } },
      { vars: { qK: { values: [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6] }, qL: { values: [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] }, qM: { values: [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6] }, qN: { values: [-6, -4, -3, -2, 2, 3, 4, 6] },
          a: { values: [10, 15, 20] }, b: { values: [10, 15, 20] }, c: { values: [10, 15, 20] },
          Fx: "90 * qL * (qK / a ^ 2 - qM / b ^ 2 - qN / (b + c) ^ 2)", F: "abs(Fx)",
          d1: "abs(90 * qL * (qK / a ^ 2 - qM / b ^ 2))", d2: "90 * abs(qL) * (abs(qK) / a ^ 2 + abs(qM) / b ^ 2 + abs(qN) / (b + c) ^ 2)", d3: "abs(90 * qL * (qK / a ^ 2 - qM / b ^ 2 - qN / c ^ 2))", d4: "abs(90 * qL * (qK / a ^ 2 - qM / b ^ 2 + qN / (b + c) ^ 2))" },
        where: ["F >= 0.5", "F <= 40", "abs(round(100 * F) - 100 * F) < 0.45", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        answer: "F", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan yatay bir zeminde aynı doğru üzerinde K, L, M ve N noktasal yükleri bu sırayla sabitlenmiştir. K–L arası {a} cm, L–M arası {b} cm, M–N arası {c} cm'dir; q<sub>K</sub> = " + sgn("qK") + " μC, q<sub>L</sub> = " + sgn("qL") + " μC, q<sub>M</sub> = " + sgn("qM") + " μC ve q<sub>N</sub> = " + sgn("qN") + " μC'dir. L yüküne etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Point charges K, L, M and N are fixed in this order on one straight line on an insulating horizontal surface. K–L is {a} cm, L–M is {b} cm, M–N is {c} cm; q<sub>K</sub> = " + sgn("qK") + " μC, q<sub>L</sub> = " + sgn("qL") + " μC, q<sub>M</sub> = " + sgn("qM") + " μC and q<sub>N</sub> = " + sgn("qN") + " μC. What is the magnitude of the net electric force on charge L, in N? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Die Punktladungen K, L, M und N sind in dieser Reihenfolge auf einer Geraden auf einer isolierenden waagerechten Unterlage befestigt. K–L beträgt {a} cm, L–M {b} cm, M–N {c} cm; q<sub>K</sub> = " + sgn("qK") + " μC, q<sub>L</sub> = " + sgn("qL") + " μC, q<sub>M</sub> = " + sgn("qM") + " μC und q<sub>N</sub> = " + sgn("qN") + " μC. Wie groß ist die resultierende elektrische Kraft auf die Ladung L in N? (k = 9·10<sup>9</sup> N·m²/C²)"),
        figure: (v, f) => satirFig(v, f, { x: [0, v.a, v.a + v.b, v.a + v.b + v.c], ad: ["K", "L", "M", "N"], q: [v.qK, v.qL, v.qM, v.qN], hedef: 1 }),
        steps: { tr: ["Kuvvet pozitif yön sağa olmak üzere L'ye etkiyen kuvvetler (k = 90, μC ve cm ile N): K'dan 90 · {qL} · {qK} / {a}² (K solda: aynı işaretliyse sağa iter), M'den ve N'den ters yönde. Her kuvvet işaretiyle toplanır.", "F<sub>x</sub> = 90 · {qL} · ({qK} / {a}² − {qM} / {b}² − {qN} / {=b+c}²) = {=Fx:3} N. (N'nin uzaklığı L'ye {b} + {c} = {=b+c} cm.)", "Büyüklük: F = |{=Fx:3}| = {F:2} N. (Sık hata: N'nin uzaklığını {c} cm almak; kuvvetlerin büyüklüğünü işaretsiz toplamak: {d2:2} N.)"],
          en: ["Taking right as positive, the forces on L (k = 90 with μC, cm and N): from K 90 · {qL} · {qK} / {a}² (K is on the left: like charges push L right), from M and N the opposite way. Each force is added with its sign.", "F<sub>x</sub> = 90 · {qL} · ({qK} / {a}² − {qM} / {b}² − {qN} / {=b+c}²) = {=Fx:3} N. (N is {b} + {c} = {=b+c} cm from L.)", "Magnitude: F = |{=Fx:3}| = {F:2} N. (Common mistakes: taking {c} cm as the distance of N; adding the magnitudes without signs: {d2:2} N.)"],
          de: ["Mit rechts als positiv wirken auf L (k = 90 mit μC, cm und N): von K 90 · {qL} · {qK} / {a}² (K links: gleichnamige Ladungen drücken L nach rechts), von M und N entgegengesetzt. Jede Kraft wird mit Vorzeichen addiert.", "F<sub>x</sub> = 90 · {qL} · ({qK} / {a}² − {qM} / {b}² − {qN} / {=b+c}²) = {=Fx:3} N. (N ist {b} + {c} = {=b+c} cm von L entfernt.)", "Betrag: F = |{=Fx:3}| = {F:2} N. (Häufige Fehler: {c} cm als Abstand von N nehmen; Beträge ohne Vorzeichen addieren: {d2:2} N.)"] } },
      { vars: { qK: { values: [-6, -4, -3, -2, 2, 3, 4, 6] }, qL: { values: [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] }, qM: { values: [-6, -4, -3, -2, 2, 3, 4, 6] }, a: { values: [10, 15, 20] }, b: { values: [15, 20, 30] },
          Fx: "90 * qL * (qK / (a + 5) ^ 2 - qM / (b - 5) ^ 2)", F: "abs(Fx)",
          d1: "abs(90 * qL * (qK / a ^ 2 - qM / b ^ 2))", d2: "abs(90 * qL * (qK / (a - 5) ^ 2 - qM / (b + 5) ^ 2))", d3: "abs(90 * qL * (qK / (a + 5) ^ 2 - qM / b ^ 2))", d4: "90 * abs(qL) * (abs(qK) / (a + 5) ^ 2 + abs(qM) / (b - 5) ^ 2)" },
        where: ["F >= 0.5", "F <= 60", "abs(round(100 * F) - 100 * F) < 0.45", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        answer: "F", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan yatay bir zeminde aynı doğru üzerinde K, L ve M noktasal yükleri şekildeki gibidir: K ile L arası {a} cm, L ile M arası {b} cm; q<sub>K</sub> = " + sgn("qK") + " μC, q<sub>L</sub> = " + sgn("qL") + " μC, q<sub>M</sub> = " + sgn("qM") + " μC. K ve M sabittir; L yükü doğru üzerinde M'ye doğru 5 cm kaydırılıp tutuluyor. Bu yeni konumda L yüküne etki eden net elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Point charges K, L and M lie on one straight line on an insulating horizontal surface as shown: K–L is {a} cm, L–M is {b} cm; q<sub>K</sub> = " + sgn("qK") + " μC, q<sub>L</sub> = " + sgn("qL") + " μC, q<sub>M</sub> = " + sgn("qM") + " μC. K and M are fixed; charge L is moved 5 cm along the line toward M and held there. What is the magnitude of the net electric force on L in its new position, in N? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Die Punktladungen K, L und M liegen wie abgebildet auf einer Geraden auf einer isolierenden waagerechten Unterlage: K–L beträgt {a} cm, L–M {b} cm; q<sub>K</sub> = " + sgn("qK") + " μC, q<sub>L</sub> = " + sgn("qL") + " μC, q<sub>M</sub> = " + sgn("qM") + " μC. K und M sind fest; die Ladung L wird 5 cm auf der Geraden zu M hin verschoben und dort gehalten. Wie groß ist die resultierende elektrische Kraft auf L an der neuen Stelle in N? (k = 9·10<sup>9</sup> N·m²/C²)"),
        figure: (v, f) => satirFig(v, f, { x: [0, v.a + 5, v.a + v.b], ad: ["K", "L", "M"], q: [v.qK, v.qL, v.qM], hedef: 1, eski: v.a, dim: [[0, 1, v.a + 5], [1, 2, v.b - 5]] }),
        steps: { tr: ["Kaydırma sonrası uzaklıklar: K–L = {a} + 5 = {=a+5} cm, L–M = {b} − 5 = {=b-5} cm. K ve M sabit kaldığı için yalnız uzaklıklar değişir.", "Sağ yönü pozitif alırsak: F<sub>x</sub> = 90 · {qL} · ({qK} / {=a+5}² − {qM} / {=b-5}²) = {=Fx:3} N.", "Büyüklük: F = {F:2} N. (İlk konumdaki kuvvet {d1:2} N idi; uzaklıklar değişince kuvvet de değişir.)"],
          en: ["After the move the distances are K–L = {a} + 5 = {=a+5} cm and L–M = {b} − 5 = {=b-5} cm. K and M stay fixed, so only the distances change.", "Taking right as positive: F<sub>x</sub> = 90 · {qL} · ({qK} / {=a+5}² − {qM} / {=b-5}²) = {=Fx:3} N.", "Magnitude: F = {F:2} N. (In the original position the force was {d1:2} N; it changes with the distances.)"],
          de: ["Nach dem Verschieben betragen die Abstände K–L = {a} + 5 = {=a+5} cm und L–M = {b} − 5 = {=b-5} cm. K und M bleiben fest, nur die Abstände ändern sich.", "Mit rechts als positiv: F<sub>x</sub> = 90 · {qL} · ({qK} / {=a+5}² − {qM} / {=b-5}²) = {=Fx:3} N.", "Betrag: F = {F:2} N. (An der ursprünglichen Stelle betrug die Kraft {d1:2} N; sie ändert sich mit den Abständen.)"] } },
      { vars: { qL: { values: [1, 2, 3, 4, 5] }, qM: { values: [1, 2, 3, 4, 5, 6] }, qK: { values: [1, 2, 3, 4, 5, 6, 8] }, a: { values: [10, 15, 20, 30] }, b: { values: [10, 15, 20, 30] },
          F: "90 * qM * (qK / (a + b) ^ 2 + qL / b ^ 2)", u: "F / (90 * qM)",
          d1: "u * (a + b) ^ 2", d2: "(u - qL / b ^ 2) * a ^ 2", d3: "(u + qL / b ^ 2) * (a + b) ^ 2", d4: "(u - qL / b ^ 2) * (a + b)" },
        where: ["abs(round(100 * F) - 100 * F) < 0.000001", "F >= 0.3", "F <= 60", ...distinct(["qK", "d1", "d2", "d3", "d4"], 1)],
        answer: "qK", decimals: 1, unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan yatay bir zeminde aynı doğru üzerinde K, L ve M noktasal yükleri şekildeki gibi sabitlenmiştir; üçü de pozitiftir. K ile L arası {a} cm, L ile M arası {b} cm; q<sub>L</sub> = +{qL} μC ve q<sub>M</sub> = +{qM} μC'dir. M yüküne etki eden net elektriksel kuvvetin büyüklüğü {F:2} N olduğuna göre q<sub>K</sub> kaç μC'dir? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Point charges K, L and M lie on one straight line and are fixed on an insulating horizontal surface as shown; all three are positive. K–L is {a} cm and L–M is {b} cm; q<sub>L</sub> = +{qL} μC and q<sub>M</sub> = +{qM} μC. The net electric force on M has magnitude {F:2} N. What is q<sub>K</sub> in μC? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Die Punktladungen K, L und M liegen auf einer Geraden und sind wie abgebildet auf einer isolierenden waagerechten Unterlage befestigt; alle drei sind positiv. K–L beträgt {a} cm, L–M {b} cm; q<sub>L</sub> = +{qL} μC und q<sub>M</sub> = +{qM} μC. Die resultierende elektrische Kraft auf M beträgt {F:2} N. Wie groß ist q<sub>K</sub> in μC? (k = 9·10<sup>9</sup> N·m²/C²)"),
        figure: (v, f) => satirFig(v, f, { x: [0, v.a, v.a + v.b], ad: ["K", "L", "M"], q: ["?", v.qL, v.qM], hedef: 2, not: "F = " + f.n(v.F) + " N" }),
        steps: { tr: ["Üç yük de pozitif olduğundan K ve L, M'yi aynı yönde (sağa) iter; kuvvetler toplanır: F = 90 · q<sub>M</sub> · (q<sub>K</sub> / ({a} + {b})² + q<sub>L</sub> / {b}²).", "{F:2} = 90 · {qM} · (q<sub>K</sub> / {=a+b}² + {qL} / {b}²) → q<sub>K</sub> / {=a+b}² = {F:2} / {=90*qM} − {qL} / {b}² = {=F/(90*qM)-qL/b^2:6}.", "q<sub>K</sub> = {=F/(90*qM)-qL/b^2:6} · {=a+b}² = {qK:1} μC. (K'nin M'ye uzaklığı {a} + {b} = {=a+b} cm'dir; sık hata: {a} cm almak.)"],
          en: ["All three charges are positive, so K and L push M the same way (right) and the forces add: F = 90 · q<sub>M</sub> · (q<sub>K</sub> / ({a} + {b})² + q<sub>L</sub> / {b}²).", "{F:2} = 90 · {qM} · (q<sub>K</sub> / {=a+b}² + {qL} / {b}²) → q<sub>K</sub> / {=a+b}² = {F:2} / {=90*qM} − {qL} / {b}² = {=F/(90*qM)-qL/b^2:6}.", "q<sub>K</sub> = {=F/(90*qM)-qL/b^2:6} · {=a+b}² = {qK:1} μC. (K is {a} + {b} = {=a+b} cm from M; common mistake: taking {a} cm.)"],
          de: ["Alle drei Ladungen sind positiv, K und L drücken M also in dieselbe Richtung (nach rechts) und die Kräfte addieren sich: F = 90 · q<sub>M</sub> · (q<sub>K</sub> / ({a} + {b})² + q<sub>L</sub> / {b}²).", "{F:2} = 90 · {qM} · (q<sub>K</sub> / {=a+b}² + {qL} / {b}²) → q<sub>K</sub> / {=a+b}² = {F:2} / {=90*qM} − {qL} / {b}² = {=F/(90*qM)-qL/b^2:6}.", "q<sub>K</sub> = {=F/(90*qM)-qL/b^2:6} · {=a+b}² = {qK:1} μC. (K ist {a} + {b} = {=a+b} cm von M entfernt; häufiger Fehler: {a} cm nehmen.)"] } },
    ],
  });

  // ---------- 2) İpe asılı yüklü kürenin dengesi: kütle (şekilli) ----------
  add({
    id: "fiz11-coulomb-ip-denge", grade: 11, level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      qK: { min: 1, max: 9 },                      // büyüklükler (μC)
      qL: { min: 1, max: 9 },
      sg: { values: [0, 1] },                      // K'nin işareti: 0 → +, 1 → −
      att: { values: [0, 1] },                     // 0: aynı işaret (itme), 1: zıt işaret (çekme)
      lsg: "if(att == 0, sg, 1 - sg)",
      d: { values: [10, 12, 15, 18, 20, 24, 25, 30, 36, 40, 45, 50, 60] },
      ang: { values: [37, 53] },
      tn: "if(ang == 37, 0.75, 4 / 3)",
      sn: "if(ang == 37, 0.6, 0.8)",
      cs: "if(ang == 37, 0.8, 0.6)",
      F: "90 * qK * qL / d^2",                     // N
      T: "F / sn",                                 // ip gerilmesi (çözümde)
      m: "100 * F / tn",                           // g  (m·g = F / tanθ, g = 10 m/s²)
      d1: "100 * F * tn",                          // tan ters kullanıldı (F = m·g / tanθ)
      d2: "100 * F / sn",                          // m·g = T sanıldı (F = m·g·sinθ)
      d3: "100 * F / cs",                          // sin ile cos karıştı
      d4: "100 * F",                               // açı hesaba katılmadı (F = m·g)
    },
    where: ["abs(m - round(m)) < 0.000001", "m >= 5", "m <= 250", ...distinct(["m", "d1", "d2", "d3", "d4"], 0)],
    answer: "m", decimals: 0, unit: "g",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Yüklü küçük L küresi yalıtkan bir ipe asılmıştır. Yalıtkan bir ayak üzerine sabitlenmiş yüklü K küresi yaklaştırıldığında L küresi şekildeki gibi K ile aynı yatay düzlemde dengede kalıyor; ip düşeyle {ang}° açı yapıyor. Kürelerin merkezleri arasındaki uzaklık {d} cm, yükleri q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC ve q<sub>L</sub> = {if:lsg == 0|+|−}{qL} μC olduğuna göre L küresinin kütlesi kaç gramdır? (Küreler noktasal yük gibi düşünülecektir; g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8, k = 9·10<sup>9</sup> N·m²/C²)",
      "A small charged sphere L hangs from an insulating thread. When a charged sphere K, fixed on an insulating stand, is brought close, L comes to rest at the same height as K as shown; the thread makes an angle of {ang}° with the vertical. The distance between the centres of the spheres is {d} cm and their charges are q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC and q<sub>L</sub> = {if:lsg == 0|+|−}{qL} μC. What is the mass of sphere L in grams? (Treat the spheres as point charges; g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8, k = 9·10<sup>9</sup> N·m²/C²)",
      "Eine kleine geladene Kugel L hängt an einem isolierenden Faden. Nähert man eine geladene Kugel K, die auf einem isolierenden Ständer befestigt ist, so bleibt L wie abgebildet in gleicher Höhe wie K in Ruhe; der Faden bildet mit der Senkrechten den Winkel {ang}°. Der Abstand der Kugelmittelpunkte beträgt {d} cm, die Ladungen sind q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC und q<sub>L</sub> = {if:lsg == 0|+|−}{qL} μC. Welche Masse in Gramm hat die Kugel L? (Die Kugeln werden als Punktladungen betrachtet; g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8, k = 9·10<sup>9</sup> N·m²/C²)",
    ),
    figure: (v, f) => {
      const s = f.svg(380, 200);
      const rep = v.att === 0;
      const px = rep ? 220 : 110, py = 22, len = 120, D = 120, rad = 12;
      const th = (v.ang * Math.PI) / 180;
      const lx = px + len * Math.sin(th), ly = py + len * Math.cos(th);
      const kx = rep ? lx - D : lx + D;
      const sign = (neg, q) => (neg ? "−" : "+") + f.n(q) + " μC";
      // tavan
      s.add(f.line(px - 55, py, px + 55, py, "ln thick"));
      for (let x = px - 50; x <= px + 55; x += 12) s.add(f.line(x, py, x - 7, py - 8, "thin"));
      // düşey kesikli çizgi, ip ve açı yayı
      const ra = 34;
      s.add(f.dashed(px, py, px, py + len + 8), f.dimHalo ? f.line(px, py, lx - rad * Math.sin(th), ly - rad * Math.cos(th)) : f.line(px, py, lx, ly),
        f.path(`M ${px} ${py + ra} A ${ra} ${ra} 0 0 0 ${(px + ra * Math.sin(th)).toFixed(1)} ${(py + ra * Math.cos(th)).toFixed(1)}`, "thin"),
        f.text(px + 48 * Math.sin(th / 2), py + 48 * Math.cos(th / 2), f.$("ang") + "°", { size: 12 }));
      // K ayağı
      s.add(f.line(kx, ly + rad, kx, 172), f.rect(kx - 22, 172, 44, 8, "obj"));
      // küreler
      s.add(f.yuk(lx, ly, v.lsg ? "−" : "+", { r: rad, size: 13 }), f.yuk(kx, ly, v.sg ? "−" : "+", { r: rad, size: 13 }));
      s.add(f.text(lx + 22, ly - 14, "L", { cls: "b" }), f.text(lx + (rep ? 20 : -20), ly + 26, sign(v.lsg, v.qL), { size: 12, a: rep ? "start" : "end" }),
        f.text(kx, ly - 40, "K", { cls: "b" }), f.text(kx, ly - 23, sign(v.sg, v.qK), { size: 12 }));
      s.add(f.dimH(Math.min(kx, lx), Math.max(kx, lx), 160, f.$("d") + " cm", false));
      return s;
    },
    // Kurgular: yatay hizada sabit küre (özgün), aynı noktadan asılı iki küre (V), düşey doğrultuda sabit küre (ip gerilmesi), farklı kütleli iki küre, ters soru (L'nin yükü, kuvvet okları)
    scenarios: [
      {
        figure: (v, f) => {
          const s = f.svg(380, 215), rep = v.att === 0, px = rep ? 230 : 120, py = 22, Lp = 118, rad = 12, a = (v.ang * Math.PI) / 180;
          const lx = px + Lp * Math.sin(a), ly = py + Lp * Math.cos(a), kx = rep ? lx - 120 : lx + 120;
          s.add(f.sarkac({ px, py, L: Lp, aci: v.ang, r: rad, ad: v.lsg ? "−" : "+", adAci: f.$("ang") + "°", tavanW: 50 }),
            f.line(kx, ly + rad, kx, 176), f.rect(kx - 22, 176, 44, 8, "obj"), f.yuk(kx, ly, v.sg ? "−" : "+", { r: rad, size: 13 }),
            f.text(kx, ly - 26, "K", { cls: "b" }), f.text(lx + 22, ly - 22, "L", { cls: "b" }),
            f.text(kx + (rep ? -14 : 14), ly + 28, (v.sg ? "−" : "+") + f.n(v.qK) + " μC", { size: 12, a: rep ? "end" : "start" }), f.text(lx, ly + 28, (v.lsg ? "−" : "+") + f.n(v.qL) + " μC", { size: 12 }),
            f.dimH(Math.min(kx, lx), Math.max(kx, lx), 200, f.$("d") + " cm", false));
          return s;
        },
      },
      {
        vars: {
          th: { values: [37, 45] },
          q1: { values: [1, 2, 3, 4, 5, 6, 8, 10] }, q2: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
          Lc: { values: [10, 12, 15, 20, 25, 30, 40, 50] },
          tn: "if(th == 37, 0.75, 1)", sn: "if(th == 37, 0.6, sqrt(2) / 2)", cs: "if(th == 37, 0.8, sqrt(2) / 2)",
          dd: "2 * Lc * sn",                               // iki küre arası uzaklık (cm)
          F: "90 * q1 * q2 / (dd * dd)",                   // N
          m: "100 * F / tn",                               // g
          d1: "100 * F * tn",                              // tan ters kullanıldı
          d2: "100 * 90 * q1 * q2 / (Lc * Lc) / tn",       // uzaklık olarak ip boyu alındı
          d3: "100 * 90 * q1 * q2 / (Lc * sn * Lc * sn) / tn", // uzaklık olarak ip boyunun yatay izdüşümü (yarısı) alındı
          d4: "100 * F",                                   // açı hesaba katılmadı
        },
        where: ["q1 != q2", "abs(m - round(m)) < 0.000001", "m >= 3", "m <= 120", ...distinct(["m", "d1", "d2", "d3", "d4"], 0)],
        answer: "m", decimals: 0, unit: "g", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aynı O noktasından, boyları {Lc} cm olan iki yalıtkan iple, özdeş kütleli K ve L küçük küreleri asılmıştır. Küreler +{q1} μC ve +{q2} μC yüklenince birbirini itip şekildeki gibi dengeye geliyor; iplerin her biri düşeyle {th}° açı yapıyor. Her bir kürenin kütlesi kaç gramdır? (Küreler noktasal yük gibi düşünülecektir; g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8, sin 45° = cos 45° ≈ 0,71, k = 9·10<sup>9</sup> N·m²/C²)",
          "Two small spheres K and L of equal mass hang from the same point O on two insulating threads, each {Lc} cm long. When they are charged with +{q1} μC and +{q2} μC they repel each other and come to rest as shown; each thread makes an angle of {th}° with the vertical. What is the mass of each sphere in grams? (Treat the spheres as point charges; g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8, sin 45° = cos 45° ≈ 0.71, k = 9·10<sup>9</sup> N·m²/C²)",
          "Zwei kleine Kugeln K und L gleicher Masse hängen an zwei isolierenden, je {Lc} cm langen Fäden am selben Punkt O. Werden sie mit +{q1} μC und +{q2} μC geladen, stoßen sie sich ab und stellen sich wie abgebildet ein; jeder Faden bildet mit der Senkrechten den Winkel {th}°. Welche Masse in Gramm hat jede Kugel? (Die Kugeln werden als Punktladungen betrachtet; g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8, sin 45° = cos 45° ≈ 0,71, k = 9·10<sup>9</sup> N·m²/C²)",
        ),
        figure: (v, f) => {
          const s = f.svg(380, 215), a = (v.th * Math.PI) / 180, Lp = 118, px = 190, py = 24, r = 11, lx = px - Lp * Math.sin(a), rx = px + Lp * Math.sin(a), yb = py + Lp * Math.cos(a);
          s.add(f.sarkac({ px, py, L: Lp, aci: -v.th, r, ad: "+", adL: f.$("Lc") + " cm" }), f.sarkac({ px, py, L: Lp, aci: v.th, r, ad: "+", adAci: f.$("th") + "°" }),
            f.text(lx - 20, yb, "K", { cls: "b" }), f.text(rx + 20, yb, "L", { cls: "b" }),
            f.text(lx, yb + 26, "+" + f.$("q1") + " μC", { size: 12 }), f.text(rx, yb + 26, "+" + f.$("q2") + " μC", { size: 12 }), f.text(px, py - 12, "O", { cls: "b" }));
          return s;
        },
        steps: {
          tr: ["İplerin düşeyle açısı {th}° ve boyları {Lc} cm olduğundan küreler arasındaki uzaklık d = 2·{Lc}·sin {th}° = {dd:2} cm = {=dd/100:3} m'dir.", "Coulomb kuvveti (her iki küre için aynı büyüklükte): F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=dd/100:3}² = {F:4} N.", "Bir küre için denge: T·sin {th}° = F, T·cos {th}° = m·g → m·g = F / tan {th}° = {F:4} / {tn:2} → m = {m} g. (Sık hata: uzaklık olarak ip boyunu almak, tan'ı ters kullanmak.)"],
          en: ["The threads are {Lc} cm long and make {th}° with the vertical, so the distance between the spheres is d = 2·{Lc}·sin {th}° = {dd:2} cm = {=dd/100:3} m.", "Coulomb force (same magnitude on both spheres): F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=dd/100:3}² = {F:4} N.", "Equilibrium of one sphere: T·sin {th}° = F, T·cos {th}° = m·g → m·g = F / tan {th}° = {F:4} / {tn:2} → m = {m} g. (Common mistakes: using the thread length as the distance, inverting tan.)"],
          de: ["Die Fäden sind {Lc} cm lang und bilden {th}° mit der Senkrechten; der Abstand der Kugeln ist d = 2·{Lc}·sin {th}° = {dd:2} cm = {=dd/100:3} m.", "Coulomb-Kraft (auf beide Kugeln gleich groß): F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=dd/100:3}² = {F:4} N.", "Gleichgewicht einer Kugel: T·sin {th}° = F, T·cos {th}° = m·g → m·g = F / tan {th}° = {F:4} / {tn:2} → m = {m} g. (Häufige Fehler: die Fadenlänge als Abstand nehmen, tan verkehrt herum verwenden.)"],
        },
      },
      {
        vars: {
          m: { values: [20, 25, 30, 40, 50, 60, 80, 100] },
          d: { values: [10, 12, 15, 20, 24, 25, 30, 40] },
          qK: { values: [1, 2, 3, 4, 5, 6] }, qL: { values: [1, 2, 3, 4, 5, 6] },
          sg: { values: [0, 1] }, p: { values: [0, 1] },    // p: 0 → aynı işaret (itme), 1 → zıt işaret (çekme)
          lsg: "if(p == 0, sg, 1 - sg)",
          W: "m / 100",                                      // N
          F: "90 * qK * qL / (d * d)",
          T: "if(p == 0, W - F, W + F)",
          d1: "if(p == 0, W + F, W - F)",                    // kuvvetin yönünü ters almak
          d2: "W",                                           // elektriksel kuvveti yok saymak
          d3: "F",                                           // yalnız elektriksel kuvvet
          d4: "if(p == 0, W - 2 * F, W + 2 * F)",
        },
        where: [exact("T", 3), "F >= 0.02", "F <= 0.45 * W", ...distinct(["T", "d1", "d2", "d3", "d4"], 3)],
        answer: "T", decimals: 3, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan bir ipin ucuna asılmış, kütlesi {m} g olan L küresi, tam altında yalıtkan bir ayak üzerine sabitlenmiş K küresinin merkezinden {d} cm yukarıdadır. Kürelerin yükleri q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC ve q<sub>L</sub> = {if:lsg == 0|+|−}{qL} μC'dir ve L küresi durmaktadır. İpteki gerilme kuvveti kaç N'dur? (Küreler noktasal yük gibi düşünülecektir; g = 10 m/s², k = 9·10<sup>9</sup> N·m²/C²)",
          "A sphere L of mass {m} g hangs from an insulating thread. Directly below it, a sphere K fixed on an insulating stand has its centre {d} cm below L's centre. The charges are q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC and q<sub>L</sub> = {if:lsg == 0|+|−}{qL} μC, and L is at rest. What is the tension in the thread, in N? (Treat the spheres as point charges; g = 10 m/s², k = 9·10<sup>9</sup> N·m²/C²)",
          "Eine Kugel L der Masse {m} g hängt an einem isolierenden Faden. Genau darunter befindet sich, auf einem isolierenden Ständer befestigt, die Kugel K, deren Mittelpunkt {d} cm unter dem Mittelpunkt von L liegt. Die Ladungen sind q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC und q<sub>L</sub> = {if:lsg == 0|+|−}{qL} μC; L ruht. Wie groß ist die Fadenkraft in N? (Die Kugeln werden als Punktladungen betrachtet; g = 10 m/s², k = 9·10<sup>9</sup> N·m²/C²)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 230), sc = 3.2, cx = 120, yL = 62, yK = yL + v.d * sc, rr = 12, base = 214;
          s.add(f.tavan(cx - 45, cx + 45, 18), f.line(cx, 18, cx, yL - rr), f.yuk(cx, yL, v.lsg ? "−" : "+", { r: rr, size: 13 }), f.yuk(cx, yK, v.sg ? "−" : "+", { r: rr, size: 13 }),
            f.line(cx, yK + rr, cx, base), f.rect(cx - 22, base, 44, 8, "obj"), f.dimV(cx + 62, yL, yK, f.$("d") + " cm", false),
            f.text(cx - 22, yL, "L", { cls: "b", a: "end" }), f.text(cx - 22, yL + 18, (v.lsg ? "−" : "+") + f.n(v.qL) + " μC", { a: "end", size: 12 }),
            f.text(cx - 22, yK, "K", { cls: "b", a: "end" }), f.text(cx - 22, yK + 18, (v.sg ? "−" : "+") + f.n(v.qK) + " μC", { a: "end", size: 12 }),
            f.text(cx - 22, yL - 20, "m = " + f.$("m") + " g", { a: "end", size: 12 }));
          return s;
        },
        steps: {
          tr: ["L küresine etki eden kuvvetler: ağırlık m·g = {W:3} N (aşağı), ip gerilmesi T (yukarı) ve K'nin Coulomb kuvveti F. Coulomb: F = 9·10<sup>9</sup> · {qK}·10<sup>−6</sup> · {qL}·10<sup>−6</sup> / {=d/100:2}² = {F:3} N.", "{if:p == 0|Yükler aynı işaretli: K, L'yi yukarı iter. Denge: T + F = m·g → T = m·g − F.|Yükler zıt işaretli: K, L'yi aşağı çeker. Denge: T = m·g + F.}", "T = {W:3} {if:p == 0|−|+} {F:3} = {T:3} N. (Sık hata: kuvvetin yönünü ters almak, elektriksel kuvveti hesaba katmamak.)"],
          en: ["Forces on L: weight m·g = {W:3} N (down), thread tension T (up) and the Coulomb force F from K. Coulomb: F = 9·10<sup>9</sup> · {qK}·10<sup>−6</sup> · {qL}·10<sup>−6</sup> / {=d/100:2}² = {F:3} N.", "{if:p == 0|Charges of the same sign: K pushes L up. Equilibrium: T + F = m·g → T = m·g − F.|Charges of opposite sign: K pulls L down. Equilibrium: T = m·g + F.}", "T = {W:3} {if:p == 0|−|+} {F:3} = {T:3} N. (Common mistakes: taking the force the wrong way round, leaving out the electric force.)"],
          de: ["Kräfte auf L: Gewichtskraft m·g = {W:3} N (nach unten), Fadenkraft T (nach oben) und die Coulomb-Kraft F von K. Coulomb: F = 9·10<sup>9</sup> · {qK}·10<sup>−6</sup> · {qL}·10<sup>−6</sup> / {=d/100:2}² = {F:3} N.", "{if:p == 0|Gleichnamige Ladungen: K drückt L nach oben. Gleichgewicht: T + F = m·g → T = m·g − F.|Ungleichnamige Ladungen: K zieht L nach unten. Gleichgewicht: T = m·g + F.}", "T = {W:3} {if:p == 0|−|+} {F:3} = {T:3} N. (Häufige Fehler: die Kraftrichtung vertauschen, die elektrische Kraft weglassen.)"],
        },
      },
      {
        vars: {
          s: { min: 1, max: 6 },
          tK: "pick(s, 37, 53, 45, 37, 45, 53)", tL: "pick(s, 53, 37, 37, 45, 53, 45)",
          nK: "pick(s, 0.75, 4 / 3, 1, 0.75, 1, 4 / 3)", nL: "pick(s, 4 / 3, 0.75, 0.75, 1, 4 / 3, 1)",
          mK: { values: [8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 27, 30, 32, 36, 40, 45, 48, 50] },
          qK: { values: [2, 4, 6, 8] }, qL: { values: [2, 4, 6, 8] },
          mL: "mK * nK / nL",
          d1: "mK * nL / nK",                 // tan oranını ters almak
          d2: "mK * tK / tL",                 // açı oranını doğrudan almak
          d3: "mK * qK / qL",                 // yük oranını kullanmak
          d4: "mK",                           // kütleleri eşit sanmak
        },
        where: ["abs(mL - round(mL)) < 0.000001", "mL >= 5", "mL <= 120", "mL != mK", ...distinct(["mL", "d1", "d2", "d3", "d4"], 0)],
        answer: "mL", decimals: 0, unit: "g", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aynı O noktasından farklı boydaki yalıtkan iplerle asılan K ve L küreleri, yükleri q<sub>K</sub> = +{qK} μC ve q<sub>L</sub> = +{qL} μC iken aynı yatay düzlemde dengede kalmaktadır. İplerin düşeyle yaptığı açılar K için {tK}°, L için {tL}°'dir. K küresinin kütlesi {mK} g olduğuna göre L küresinin kütlesi kaç gramdır? (g = 10 m/s², sin 37° = cos 53° = 0,6, sin 53° = cos 37° = 0,8)",
          "Spheres K and L hang from the same point O on insulating threads of different lengths and rest in the same horizontal plane while carrying q<sub>K</sub> = +{qK} μC and q<sub>L</sub> = +{qL} μC. The threads make angles of {tK}° (K) and {tL}° (L) with the vertical. If the mass of K is {mK} g, what is the mass of L in grams? (g = 10 m/s², sin 37° = cos 53° = 0.6, sin 53° = cos 37° = 0.8)",
          "Die Kugeln K und L hängen an isolierenden Fäden unterschiedlicher Länge am selben Punkt O und ruhen in derselben waagerechten Ebene, während sie die Ladungen q<sub>K</sub> = +{qK} μC und q<sub>L</sub> = +{qL} μC tragen. Die Fäden bilden mit der Senkrechten die Winkel {tK}° (K) und {tL}° (L). Die Masse von K beträgt {mK} g. Welche Masse in Gramm hat L? (g = 10 m/s², sin 37° = cos 53° = 0,6, sin 53° = cos 37° = 0,8)",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 230), px = 200, py = 24, H = 110, r = 11, aK = (v.tK * Math.PI) / 180, aL = (v.tL * Math.PI) / 180, LK = H / Math.cos(aK), LL = H / Math.cos(aL), yb = py + H;
          const xK = px - LK * Math.sin(aK), xL = px + LL * Math.sin(aL);
          s.add(f.sarkac({ px, py, L: LK, aci: -v.tK, r, ad: "K", adAci: f.$("tK") + "°", tavanW: 60 }), f.sarkac({ px, py, L: LL, aci: v.tL, r, ad: "L", adAci: f.$("tL") + "°", tavanW: 60 }),
            f.dashed(xK + r, yb, xL - r, yb), f.text(xK, yb + 28, "+" + f.$("qK") + " μC", { size: 12 }), f.text(xL, yb + 28, "+" + f.$("qL") + " μC", { size: 12 }),
            f.text(xK, yb + 46, "m = " + f.$("mK") + " g", { size: 12 }), f.text(xL, yb + 46, "m = ?", { size: 12 }), f.text(px, py - 12, "O", { cls: "b" }));
          return s;
        },
        steps: {
          tr: ["Küreler aynı yatay düzlemde olduğundan aralarındaki kuvvet yataydır. Etki–tepki yasası: K'nin L'ye ve L'nin K'ye uyguladığı kuvvetler eşit büyüklüktedir (yükler farklı olsa da). Bu kuvvete F diyelim.", "Her küre için: T·sin θ = F ve T·cos θ = m·g → F = m·g·tan θ. İki küre için F aynı: m<sub>K</sub>·tan {tK}° = m<sub>L</sub>·tan {tL}°.", "m<sub>L</sub> = {mK} · {nK:3} / {nL:3} = {mL} g. (Sık hata: yükü fazla olan küre ağırdır sanmak; tan oranını ters almak; açıların doğrudan oranını almak.)"],
          en: ["Since the spheres are in the same horizontal plane, the force between them is horizontal. By Newton's third law the forces K and L exert on each other have equal magnitude (even though the charges differ). Call it F.", "For each sphere: T·sin θ = F and T·cos θ = m·g → F = m·g·tan θ. F is the same for both: m<sub>K</sub>·tan {tK}° = m<sub>L</sub>·tan {tL}°.", "m<sub>L</sub> = {mK} · {nK:3} / {nL:3} = {mL} g. (Common mistakes: thinking the more strongly charged sphere is heavier; inverting the tan ratio; using the ratio of the angles directly.)"],
          de: ["Da die Kugeln in derselben waagerechten Ebene liegen, ist die Kraft zwischen ihnen waagerecht. Nach dem dritten Newtonschen Gesetz sind die Kräfte von K auf L und von L auf K betragsgleich (auch bei verschiedenen Ladungen). Sie heiße F.", "Für jede Kugel: T·sin θ = F und T·cos θ = m·g → F = m·g·tan θ. F ist für beide gleich: m<sub>K</sub>·tan {tK}° = m<sub>L</sub>·tan {tL}°.", "m<sub>L</sub> = {mK} · {nK:3} / {nL:3} = {mL} g. (Häufige Fehler: die stärker geladene Kugel für schwerer halten; das tan-Verhältnis umkehren; das Winkelverhältnis direkt nehmen.)"],
        },
      },
      {
        vars: {
          qK: { min: 1, max: 9 }, qL: { min: 1, max: 9 },
          sg: { values: [0, 1] }, att: { values: [0, 1] }, lsg: "if(att == 0, sg, 1 - sg)",
          d: { values: [10, 12, 15, 18, 20, 24, 25, 30, 36, 40, 45, 50, 60] },
          ang: { values: [37, 53] },
          tn: "if(ang == 37, 0.75, 4 / 3)", sn: "if(ang == 37, 0.6, 0.8)", cs: "if(ang == 37, 0.8, 0.6)",
          F: "90 * qK * qL / d^2",
          m: "100 * F / tn",
          d1: "m * d * d / (9000 * qK * tn)",       // tan ters kullanıldı
          d2: "m * sn * d * d / (9000 * qK)",       // tan yerine sin
          d3: "qL / 10",                            // g unutuldu
          d4: "qK * qL",                            // q<sub>K</sub>'ye bölmek yerine çarpmak
        },
        where: ["abs(m - round(m)) < 0.000001", "m >= 5", "m <= 60", ...distinct(["qL", "d1", "d2", "d3", "d4"], 1)],
        answer: "qL", decimals: 0, unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kütlesi {m} g olan, iletken boyayla kaplanmış pinpon topu (L) yalıtkan bir ipe asılmıştır. Yalıtkan bir ayak üzerine sabitlenmiş, q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC yüklü K küresi yaklaştırıldığında top, K ile aynı yatay düzlemde dengeye geliyor; ip düşeyle {ang}° açı yapıyor. Kürelerin merkezleri arasındaki uzaklık {d} cm ve kürelerin yükleri {if:att == 0|aynı|zıt} işaretli olduğuna göre L topunun yükünün büyüklüğü kaç μC'dir? (Küreler noktasal yük gibi düşünülecektir; g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8, k = 9·10<sup>9</sup> N·m²/C²)",
          "A table-tennis ball L of mass {m} g, coated with conducting paint, hangs from an insulating thread. When a sphere K of charge q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC, fixed on an insulating stand, is brought near, the ball comes to rest at the same height as K; the thread makes an angle of {ang}° with the vertical. The distance between the centres is {d} cm and the charges have {if:att == 0|the same|opposite} signs. What is the magnitude of the charge on L in μC? (Treat the spheres as point charges; g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8, k = 9·10<sup>9</sup> N·m²/C²)",
          "Ein mit Leitlack überzogener Tischtennisball L der Masse {m} g hängt an einem isolierenden Faden. Nähert man ihm eine auf einem isolierenden Ständer befestigte Kugel K mit der Ladung q<sub>K</sub> = {if:sg == 0|+|−}{qK} μC, stellt sich der Ball in gleicher Höhe wie K ein; der Faden bildet mit der Senkrechten den Winkel {ang}°. Der Abstand der Mittelpunkte beträgt {d} cm, die Ladungen haben {if:att == 0|gleiche|entgegengesetzte} Vorzeichen. Wie groß ist der Betrag der Ladung von L in μC? (Die Kugeln werden als Punktladungen betrachtet; g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8, k = 9·10<sup>9</sup> N·m²/C²)",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 240), rep = v.att === 0, px = rep ? 190 : 110, py = 22, Lp = 118, rad = 12, a = (v.ang * Math.PI) / 180, sa = Math.sin(a), ca = Math.cos(a);
          const lx = px + Lp * sa, ly = py + Lp * ca, kx = rep ? lx - 130 : lx + 130, u = 44, Fo = u * v.tn, To = u / v.cs;
          s.add(f.sarkac({ px, py, L: Lp, aci: v.ang, r: rad, ad: v.lsg ? "−" : "+", adAci: f.$("ang") + "°", tavanW: 50 }),
            f.line(kx, ly + rad, kx, 200), f.rect(kx - 22, 200, 44, 8, "obj"), f.yuk(kx, ly, v.sg ? "−" : "+", { r: rad, size: 13 }), f.text(kx, ly - 26, "K", { cls: "b" }),
            f.text(lx - 20, ly + 18, "L", { cls: "b" }),
            f.arrow(lx + rad, ly, lx + rad + Fo, ly, "acc"), f.arrow(lx, ly + rad, lx, ly + rad + u, "acc"), f.arrow(lx - rad * sa, ly - rad * ca, lx - rad * sa - To * sa, ly - rad * ca - To * ca, "acc"),
            f.text(lx + rad + Fo / 2, ly - 12, "F", { cls: "b", halo: true }), f.text(lx + 14, ly + rad + u / 2, "mg", { cls: "b", halo: true, a: "start" }),
            f.text(lx - rad * sa - (To / 2) * sa + 14, ly - rad * ca - (To / 2) * ca - 8, "T", { cls: "b", halo: true }),
            f.dimH(Math.min(kx, lx), Math.max(kx, lx), 186, f.$("d") + " cm", false));
          return s;
        },
        steps: {
          tr: ["L topuna etki eden kuvvetler: ağırlık m·g, ip gerilmesi T ve yatay Coulomb kuvveti F. Denge: T·sin {ang}° = F, T·cos {ang}° = m·g → F = m·g·tan {ang}°.", "F = {=m/1000*10:3} · {tn:3} = {=m/1000*10*tn:4} N. Coulomb: F = k·q<sub>K</sub>·q<sub>L</sub> / d² → q<sub>L</sub> = F·d² / (k·q<sub>K</sub>) (d = {=d/100:2} m).", "q<sub>L</sub> = {=m/1000*10*tn:4} · {=d/100:2}² / (9·10<sup>9</sup> · {qK}·10<sup>−6</sup>) = {qL} μC. (Sık hata: tan yerine sin, tan'ı ters kullanmak, q<sub>K</sub> ile bölmek yerine çarpmak.)"],
          en: ["Forces on ball L: weight m·g, thread tension T and the horizontal Coulomb force F. Equilibrium: T·sin {ang}° = F, T·cos {ang}° = m·g → F = m·g·tan {ang}°.", "F = {=m/1000*10:3} · {tn:3} = {=m/1000*10*tn:4} N. Coulomb: F = k·q<sub>K</sub>·q<sub>L</sub> / d² → q<sub>L</sub> = F·d² / (k·q<sub>K</sub>) (d = {=d/100:2} m).", "q<sub>L</sub> = {=m/1000*10*tn:4} · {=d/100:2}² / (9·10<sup>9</sup> · {qK}·10<sup>−6</sup>) = {qL} μC. (Common mistakes: sin instead of tan, inverting tan, multiplying by q<sub>K</sub> instead of dividing.)"],
          de: ["Kräfte auf den Ball L: Gewichtskraft m·g, Fadenkraft T und die waagerechte Coulomb-Kraft F. Gleichgewicht: T·sin {ang}° = F, T·cos {ang}° = m·g → F = m·g·tan {ang}°.", "F = {=m/1000*10:3} · {tn:3} = {=m/1000*10*tn:4} N. Coulomb: F = k·q<sub>K</sub>·q<sub>L</sub> / d² → q<sub>L</sub> = F·d² / (k·q<sub>K</sub>) (d = {=d/100:2} m).", "q<sub>L</sub> = {=m/1000*10*tn:4} · {=d/100:2}² / (9·10<sup>9</sup> · {qK}·10<sup>−6</sup>) = {qL} μC. (Häufige Fehler: sin statt tan, tan verkehrt herum, mit q<sub>K</sub> multiplizieren statt dividieren.)"],
        },
      },
    ],
  });

  // ---------- 3) Elektroskop: etkiyle yükleme ve topraklama (yargı) ----------
  add({
    id: "fiz10-elektroskop-topraklama-yargi", grade: 10, level: 2,
    vars: {
      r: { values: [0, 1] },        // 0: (+) cam çubuk, 1: (−) ebonit çubuk
      o: { values: [0, 1] },        // 0: önce parmak çekilir sonra çubuk; 1: önce çubuk uzaklaşır sonra parmak
      g: { values: [0, 1] },        // topraklama: 0 → parmakla, 1 → topuz iletken telle toprağa bağlanır
      // Her yargı yaklaşık yarı olasılıkla doğru: c → doğru biçim mi, w → hangi yanlış biçim
      c1: { values: [0, 1] }, w1: { values: [0, 1] },
      c2: { values: [0, 1] }, w2: { values: [0, 1] },
      // I: 0 → topraktan elektroskoba elektron, 1 → elektroskoptan toprağa elektron, 2 → proton geçer
      a1: "if(c1 == 1, r, if(w1 == 0, 1 - r, 2))",
      // II: 0 → (+), 1 → (−), 2 → yüksüz. Doğrusu: önce bağlantı kesilirse çubuğa zıt yük, yoksa yüksüz
      fin: "if(o == 1, 2, if(r == 0, 1, 0))",
      a2: "if(c2 == 1, fin, if(fin == 0, 1 + w2, if(fin == 1, 2 * w2, w2)))",
      v3: { values: [0, 1] },       // III: son durumdaki yapraklar / parmak dokunurkenki yapraklar
      a3: { values: [0, 1] },
    },
    statements: [
      {
        text: T(
          "{if:g == 0|Parmak topuza dokunduğu|Topuz toprağa bağlandığı} anda {if:a1 == 0|topraktan elektroskoba elektron geçer|{if:a1 == 1|elektroskoptan toprağa elektron geçer|topraktan elektroskoba proton geçer}}.",
          "At the moment {if:g == 0|the finger touches the knob|the knob is connected to the earth}, {if:a1 == 0|electrons flow from the earth to the electroscope|{if:a1 == 1|electrons flow from the electroscope to the earth|protons flow from the earth to the electroscope}}.",
          "In dem Moment, in dem {if:g == 0|der Finger den Knopf berührt|der Knopf mit der Erde verbunden wird}, {if:a1 == 0|fließen Elektronen von der Erde zum Elektroskop|{if:a1 == 1|fließen Elektronen vom Elektroskop zur Erde|fließen Protonen von der Erde zum Elektroskop}}.",
        ),
        truth: "(a1 == 0 and r == 0) or (a1 == 1 and r == 1)",
      },
      {
        text: T(
          "Son durumda elektroskop {if:a2 == 0|pozitif (+) yüklüdür|{if:a2 == 1|negatif (−) yüklüdür|yüksüzdür}}.",
          "Finally the electroscope is {if:a2 == 0|positively (+) charged|{if:a2 == 1|negatively (−) charged|uncharged}}.",
          "Am Ende ist das Elektroskop {if:a2 == 0|positiv (+) geladen|{if:a2 == 1|negativ (−) geladen|ungeladen}}.",
        ),
        truth: "(o == 1 and a2 == 2) or (o == 0 and r == 0 and a2 == 1) or (o == 0 and r == 1 and a2 == 0)",
      },
      {
        text: T(
          "{if:v3 == 0|Son durumda elektroskobun yaprakları {if:a3 == 1|açıktır|kapalıdır}.|{if:g == 0|Parmak topuza dokunurken|Topuz toprağa bağlıyken} (çubuk yakındayken) yapraklar {if:a3 == 1|kapalıdır|açıktır}.}",
          "{if:v3 == 0|Finally the leaves of the electroscope are {if:a3 == 1|apart|closed}.|While {if:g == 0|the finger touches the knob|the knob is connected to the earth} (with the rod nearby), the leaves are {if:a3 == 1|closed|apart}.}",
          "{if:v3 == 0|Am Ende sind die Blättchen des Elektroskops {if:a3 == 1|gespreizt|geschlossen}.|Solange {if:g == 0|der Finger den Knopf berührt|der Knopf geerdet ist} (der Stab ist in der Nähe), sind die Blättchen {if:a3 == 1|geschlossen|gespreizt}.}",
        ),
        truth: "(v3 == 0 and ((a3 == 1 and o == 0) or (a3 == 0 and o == 1))) or (v3 == 1 and a3 == 1)",
      },
    ],
    text: T(
      "Yüksüz bir elektroskobun topuzuna, {if:r == 0|ipek kumaşa sürtülerek pozitif (+) yüklenmiş bir cam çubuk|yünlü kumaşa sürtülerek negatif (−) yüklenmiş bir ebonit çubuk} dokundurulmadan yaklaştırılıyor. Çubuk yerinden oynatılmadan {if:g == 0|topuza parmakla dokunuluyor (elektroskop insan vücudu üzerinden topraklanıyor)|topuz iletken bir telle toprağa bağlanıyor}. Ardından {if:o == 0|önce {if:g == 0|parmak topuzdan çekiliyor|tel topuzdan ayrılıyor}, sonra çubuk uzaklaştırılıyor|önce çubuk uzaklaştırılıyor, sonra {if:g == 0|parmak topuzdan çekiliyor|tel topuzdan ayrılıyor}}. Buna göre,",
      "A {if:r == 0|glass rod charged positively (+) by rubbing with silk|ebonite rod charged negatively (−) by rubbing with wool} is brought near the knob of an uncharged electroscope without touching it. Without moving the rod, {if:g == 0|the knob is touched with a finger (the electroscope is earthed through the human body)|the knob is connected to the earth with a conducting wire}. Then {if:o == 0|first {if:g == 0|the finger is taken away|the wire is disconnected from the knob} and after that the rod is removed|first the rod is removed and after that {if:g == 0|the finger is taken away|the wire is disconnected from the knob}}.",
      "Einem ungeladenen Elektroskop wird {if:r == 0|ein durch Reiben mit Seide positiv (+) geladener Glasstab|ein durch Reiben mit Wolle negativ (−) geladener Hartgummistab} genähert, ohne den Knopf zu berühren. Ohne den Stab zu bewegen, {if:g == 0|berührt man den Knopf mit dem Finger (das Elektroskop wird über den Körper geerdet)|verbindet man den Knopf über einen leitenden Draht mit der Erde}. Danach {if:o == 0|wird zuerst {if:g == 0|der Finger weggenommen|der Draht vom Knopf gelöst} und anschließend der Stab entfernt|wird zuerst der Stab entfernt und anschließend {if:g == 0|der Finger weggenommen|der Draht vom Knopf gelöst}}.",
    ),
    // Kurgular: etkiyle yükleme (özgün), yüklü elektroskobun topraklanması, yalıtkan ayaklı iletken küre, paratoner (topraklı/yalıtılmış), akaryakıt tankeri (metal zincir/plastik kemer)
    scenarios: [
      {},
      {
        vars: {
          r: { values: [0, 1] },        // elektroskobun yükü: 0 → (+), 1 → (−)
          g: { values: [0, 1] },        // 0 → parmakla, 1 → iletken telle topraklama
          o: { values: [0, 1] },        // III: 0 → bağlantı sürerken, 1 → bağlantı kesildikten sonra çubuk yaklaştırılır
          z: { values: [0, 1] },        // çubuk: 0 → (+) cam, 1 → (−) ebonit
          c1: { values: [0, 1] }, w1: { values: [0, 1] }, c2: { values: [0, 1] }, w2: { values: [0, 1] }, a3: { values: [0, 1] },
          a1: "if(c1 == 1, r, if(w1 == 0, 1 - r, 2))",   // 0 → topraktan elektroskoba elektron, 1 → tersi, 2 → proton
          a2: "if(c2 == 1, 2, w2)",                      // bağlantı kesilince: 2 → yüksüz, 0/1 → (+)/(−)
        },
        statements: [
          {
            text: T(
              "{if:g == 0|Parmak topuza dokunduğu|Topuz toprağa bağlandığı} anda {if:a1 == 0|topraktan elektroskoba elektron geçer|{if:a1 == 1|elektroskoptan toprağa elektron geçer|elektroskoptan toprağa proton geçer}}.",
              "At the moment {if:g == 0|the finger touches the knob|the knob is connected to the earth}, {if:a1 == 0|electrons flow from the earth to the electroscope|{if:a1 == 1|electrons flow from the electroscope to the earth|protons flow from the electroscope to the earth}}.",
              "In dem Moment, in dem {if:g == 0|der Finger den Knopf berührt|der Knopf mit der Erde verbunden wird}, {if:a1 == 0|fließen Elektronen von der Erde zum Elektroskop|{if:a1 == 1|fließen Elektronen vom Elektroskop zur Erde|fließen Protonen vom Elektroskop zur Erde}}.",
            ),
            truth: "(a1 == 0 and r == 0) or (a1 == 1 and r == 1)",
          },
          {
            text: T(
              "Bağlantı kesildiğinde elektroskop {if:a2 == 0|pozitif (+) yüklü kalır|{if:a2 == 1|negatif (−) yüklü kalır|yüksüzdür}}.",
              "When the connection is broken, the electroscope {if:a2 == 0|stays positively (+) charged|{if:a2 == 1|stays negatively (−) charged|is uncharged}}.",
              "Wird die Verbindung getrennt, {if:a2 == 0|bleibt das Elektroskop positiv (+) geladen|{if:a2 == 1|bleibt das Elektroskop negativ (−) geladen|ist das Elektroskop ungeladen}}.",
            ),
            truth: "a2 == 2",
          },
          {
            text: T(
              "Bağlantı {if:o == 0|sürerken|kesildikten sonra} topuza dokundurulmadan {if:z == 0|(+) yüklü bir cam çubuk|(−) yüklü bir ebonit çubuk} yaklaştırılırsa yapraklar {if:a3 == 1|açılır|kapalı kalır}.",
              "If {if:z == 0|a (+) glass rod|a (−) ebonite rod} is brought near the knob without touching it {if:o == 0|while the connection is still there|after the connection has been broken}, the leaves {if:a3 == 1|spread apart|stay closed}.",
              "Wird {if:z == 0|ein (+) geladener Glasstab|ein (−) geladener Hartgummistab} dem Knopf {if:o == 0|bei bestehender Verbindung|nach dem Trennen der Verbindung} genähert, ohne ihn zu berühren, {if:a3 == 1|spreizen sich die Blättchen|bleiben die Blättchen geschlossen}.",
            ),
            truth: "(o == 0 and a3 == 0) or (o == 1 and a3 == 1)",
          },
        ],
        text: T(
          "Yaprakları açık olan ve {if:r == 0|pozitif (+)|negatif (−)} yüklü bir elektroskobun topuzuna {if:g == 0|parmakla dokunuluyor (elektroskop insan vücudu üzerinden topraklanıyor)|iletken bir telin ucu bağlanıyor, telin öbür ucu toprağa gömülü metal bir levhaya bağlıdır}. Yapraklar kapandıktan sonra parmak (tel) topuzdan ayrılıyor. Buna göre,",
          "The leaves of an electroscope that is {if:r == 0|positively (+)|negatively (−)} charged are spread apart. {if:g == 0|The knob is touched with a finger (the electroscope is earthed through the human body)|A conducting wire is connected to the knob; its other end is connected to a metal plate buried in the ground}. After the leaves have closed, the finger (wire) is taken away from the knob. Accordingly,",
          "Die Blättchen eines {if:r == 0|positiv (+)|negativ (−)} geladenen Elektroskops sind gespreizt. {if:g == 0|Der Knopf wird mit dem Finger berührt (das Elektroskop wird über den Körper geerdet)|An den Knopf wird ein leitender Draht angeschlossen, dessen anderes Ende mit einer in der Erde vergrabenen Metallplatte verbunden ist}. Nachdem sich die Blättchen geschlossen haben, wird der Finger (der Draht) vom Knopf entfernt. Demnach gilt:",
        ),
        steps: {
          tr: [
            "Yüklü elektroskop topraklanınca fazla yük toprağa akar. {if:r == 0|(+) yüklü elektroskopta elektron eksiği vardır: elektronlar topraktan elektroskoba geçer|(−) yüklü elektroskopta elektron fazlası vardır: elektronlar elektroskoptan toprağa geçer}. Katılarda yer değiştiren elektrondur, proton değil. → I yargısının doğru biçimi: elektron {if:r == 0|topraktan elektroskoba|elektroskoptan toprağa} geçer.",
            "Yük nötrlenince yapraklar kapanır. Bağlantı bundan sonra kesildiğinde elektroskopta artık fazla ya da eksik yük kalmadığından elektroskop yüksüzdür (II yargısının doğrusu: yüksüzdür).",
            "{if:o == 0|Bağlantı sürerken yüklü çubuk yaklaşırsa elektroskop topraklı olduğundan etkiyle ayrışan yük toprağa gider/topraktan gelir; elektroskop yüksüz kalır ve yapraklar kapalıdır.|Bağlantı kesilmiş, yüksüz ve yalıtılmış elektroskopa yüklü çubuk yaklaşınca etki ile elektriklenme olur: topuz ve yapraklar zıt işaret kazanır, aynı işaretli yapraklar birbirini iter ve açılır (çubuğun işareti önemsizdir).}",
          ],
          en: [
            "When a charged electroscope is earthed, the excess charge flows to the earth. {if:r == 0|The (+) electroscope lacks electrons: electrons flow from the earth to the electroscope|The (−) electroscope has excess electrons: electrons flow from the electroscope to the earth}. In solids the moving charges are electrons, not protons. → Correct form of statement I: electrons flow {if:r == 0|from the earth to the electroscope|from the electroscope to the earth}.",
            "When the charge is neutralised, the leaves close. When the connection is then broken, there is no excess or shortage of charge left, so the electroscope is uncharged (correct form of statement II: it is uncharged).",
            "{if:o == 0|If a charged rod is brought near while the connection is there, the electroscope is earthed, so the charge separated by induction flows to or from the earth; the electroscope stays uncharged and the leaves stay closed.|If a charged rod is brought near the uncharged, insulated electroscope (connection broken), induction occurs: knob and leaves get opposite signs, the like-charged leaves repel and spread apart (the sign of the rod does not matter).}",
          ],
          de: [
            "Wird ein geladenes Elektroskop geerdet, fließt die überschüssige Ladung zur Erde. {if:r == 0|Das (+) Elektroskop hat Elektronenmangel: Elektronen fließen von der Erde zum Elektroskop|Das (−) Elektroskop hat Elektronenüberschuss: Elektronen fließen vom Elektroskop zur Erde}. In Festkörpern bewegen sich Elektronen, keine Protonen. → Richtige Form von Aussage I: Elektronen fließen {if:r == 0|von der Erde zum Elektroskop|vom Elektroskop zur Erde}.",
            "Ist die Ladung ausgeglichen, schließen sich die Blättchen. Trennt man danach die Verbindung, bleibt weder Überschuss noch Mangel; das Elektroskop ist ungeladen (richtige Form von Aussage II: ungeladen).",
            "{if:o == 0|Nähert man bei bestehender Verbindung einen geladenen Stab, ist das Elektroskop geerdet: Die durch Influenz getrennte Ladung fließt zur oder von der Erde; das Elektroskop bleibt ungeladen, die Blättchen bleiben geschlossen.|Nähert man einen geladenen Stab dem ungeladenen, isolierten Elektroskop (Verbindung getrennt), tritt Influenz auf: Knopf und Blättchen erhalten entgegengesetzte Vorzeichen, die gleichnamig geladenen Blättchen stoßen sich ab und spreizen sich (das Vorzeichen des Stabes ist unwichtig).}",
          ],
        },
      },
      {
        vars: {
          r: { values: [0, 1] },        // çubuk: 0 → (+), 1 → (−)
          o: { values: [0, 1] },        // 0 → önce tel ayrılır sonra çubuk uzaklaşır, 1 → önce çubuk uzaklaşır
          g: { values: [0, 1] },        // 0 → su borusuna bağlı tel, 1 → ucu toprağa gömülü metal çubuk
          z: { values: [0, 1] },        // sonradan yaklaştırılan çubuk: 0 → (+), 1 → (−)
          c1: { values: [0, 1] }, w1: { values: [0, 1] }, c2: { values: [0, 1] }, w2: { values: [0, 1] }, a3: { values: [0, 1] },
          a1: "if(c1 == 1, r, if(w1 == 0, 1 - r, 2))",
          fin: "if(o == 1, 2, if(r == 0, 1, 0))",
          a2: "if(c2 == 1, fin, if(fin == 0, 1 + w2, if(fin == 1, 2 * w2, w2)))",
        },
        statements: [
          {
            text: T(
              "Küre toprağa bağlandığı anda {if:a1 == 0|topraktan küreye elektron geçer|{if:a1 == 1|küreden toprağa elektron geçer|topraktan küreye proton geçer}}.",
              "At the moment the sphere is connected to the earth, {if:a1 == 0|electrons flow from the earth to the sphere|{if:a1 == 1|electrons flow from the sphere to the earth|protons flow from the earth to the sphere}}.",
              "In dem Moment, in dem die Kugel mit der Erde verbunden wird, {if:a1 == 0|fließen Elektronen von der Erde zur Kugel|{if:a1 == 1|fließen Elektronen von der Kugel zur Erde|fließen Protonen von der Erde zur Kugel}}.",
            ),
            truth: "(a1 == 0 and r == 0) or (a1 == 1 and r == 1)",
          },
          {
            text: T(
              "Son durumda küre {if:a2 == 0|pozitif (+) yüklüdür|{if:a2 == 1|negatif (−) yüklüdür|yüksüzdür}}.",
              "Finally the sphere is {if:a2 == 0|positively (+) charged|{if:a2 == 1|negatively (−) charged|uncharged}}.",
              "Am Ende ist die Kugel {if:a2 == 0|positiv (+) geladen|{if:a2 == 1|negativ (−) geladen|ungeladen}}.",
            ),
            truth: "a2 == fin",
          },
          {
            text: T(
              "Son durumda küreye {if:z == 0|(+) yüklü bir cam çubuk|(−) yüklü bir ebonit çubuk} yaklaştırılırsa küre çubuğu {if:a3 == 1|çeker|iter}.",
              "In the final state, if {if:z == 0|a (+) glass rod|a (−) ebonite rod} is brought near the sphere, the sphere {if:a3 == 1|attracts|repels} the rod.",
              "Nähert man der Kugel im Endzustand {if:z == 0|einen (+) geladenen Glasstab|einen (−) geladenen Hartgummistab}, {if:a3 == 1|zieht die Kugel den Stab an|stößt die Kugel den Stab ab}.",
            ),
            truth: "(a3 == 1) == (fin == 2 or fin != z)",
          },
        ],
        text: T(
          "Yalıtkan ayaklı, yüksüz bir iletken kürenin yanına, küreye dokundurulmadan {if:r == 0|ipek kumaşa sürtülmüş (+) yüklü bir cam çubuk|yünlü kumaşa sürtülmüş (−) yüklü bir ebonit çubuk} getiriliyor. Çubuk yerinden oynatılmadan küre, {if:g == 0|bir su borusuna bağlı iletken telle|ucu toprağa gömülü bir metal çubuğa bağlı telle} toprağa bağlanıyor. Ardından {if:o == 0|önce tel küreden ayrılıyor, sonra çubuk uzaklaştırılıyor|önce çubuk uzaklaştırılıyor, sonra tel küreden ayrılıyor}. Buna göre,",
          "Next to an uncharged conducting sphere on an insulating stand, {if:r == 0|a (+) glass rod charged by rubbing with silk|a (−) ebonite rod charged by rubbing with wool} is brought without touching the sphere. Without moving the rod, the sphere is connected to the earth {if:g == 0|with a conducting wire attached to a water pipe|with a wire attached to a metal rod buried in the ground}. Then {if:o == 0|first the wire is disconnected from the sphere and after that the rod is removed|first the rod is removed and after that the wire is disconnected from the sphere}. Accordingly,",
          "Neben eine ungeladene leitende Kugel auf einem Isolierfuß wird, ohne die Kugel zu berühren, {if:r == 0|ein mit Seide geriebener, (+) geladener Glasstab|ein mit Wolle geriebener, (−) geladener Hartgummistab} gebracht. Ohne den Stab zu bewegen, wird die Kugel {if:g == 0|mit einem leitenden Draht an einem Wasserrohr|mit einem Draht an einem in der Erde steckenden Metallstab} geerdet. Danach {if:o == 0|wird zuerst der Draht von der Kugel gelöst und anschließend der Stab entfernt|wird zuerst der Stab entfernt und anschließend der Draht von der Kugel gelöst}. Demnach gilt:",
        ),
        steps: {
          tr: [
            "Çubuk yaklaşınca küre etki ile kutuplanır: {if:r == 0|(+) çubuğa bakan yüzde elektron birikir, uzak yüz (+) olur|(−) çubuğa bakan yüzde elektron azalır (+), uzak yüz (−) olur}. Toprak bağlantısıyla uzak yüzdeki yük toprağa gider: elektron {if:r == 0|topraktan küreye|küreden toprağa} geçer (proton geçmez).",
            "{if:o == 0|Tel çubuk yakındayken ayrılırsa küre çubuğa zıt, {if:r == 0|(−)|(+)} yüklü kalır; çubuk uzaklaşınca bu yük kürenin her yerine dağılır.|Çubuk önce uzaklaşırsa elektronlar tel üzerinden geri döner; tel ayrıldığında küre yüksüzdür.}",
            "Son durumda küre {if:o == 0|{if:r == 0|(−)|(+)} yüklüdür: aynı işaretli çubuğu iter, zıt işaretli çubuğu çeker|yüksüzdür: yüksüz iletken, yüklü çubuğu işareti ne olursa olsun etki ile elektriklenerek çeker}.",
          ],
          en: [
            "When the rod comes near, the sphere is polarised by induction: {if:r == 0|electrons gather on the face towards the (+) rod, the far face becomes (+)|the face towards the (−) rod loses electrons (+), the far face becomes (−)}. Through the earth connection the charge on the far face leaves: electrons flow {if:r == 0|from the earth to the sphere|from the sphere to the earth} (protons do not move).",
            "{if:o == 0|If the wire is disconnected while the rod is near, the sphere stays charged opposite to the rod, {if:r == 0|(−)|(+)}; when the rod is removed this charge spreads over the whole sphere.|If the rod is removed first, the electrons flow back through the wire; when the wire is disconnected the sphere is uncharged.}",
            "In the final state the sphere is {if:o == 0|{if:r == 0|(−)|(+)} charged: it repels a rod of the same sign and attracts a rod of the opposite sign|uncharged: an uncharged conductor attracts a charged rod of either sign by induction}.",
          ],
          de: [
            "Beim Nähern des Stabes wird die Kugel durch Influenz polarisiert: {if:r == 0|Elektronen sammeln sich auf der dem (+) Stab zugewandten Seite, die abgewandte Seite wird (+)|die dem (−) Stab zugewandte Seite verliert Elektronen (+), die abgewandte Seite wird (−)}. Über die Erdverbindung verlässt die Ladung der abgewandten Seite die Kugel: Elektronen fließen {if:r == 0|von der Erde zur Kugel|von der Kugel zur Erde} (Protonen bewegen sich nicht).",
            "{if:o == 0|Wird der Draht gelöst, solange der Stab nah ist, bleibt die Kugel entgegengesetzt zum Stab, {if:r == 0|(−)|(+)}, geladen; nach dem Entfernen des Stabes verteilt sich diese Ladung über die ganze Kugel.|Wird zuerst der Stab entfernt, fließen die Elektronen über den Draht zurück; nach dem Lösen des Drahtes ist die Kugel ungeladen.}",
            "Im Endzustand ist die Kugel {if:o == 0|{if:r == 0|(−)|(+)} geladen: Sie stößt einen gleichnamig geladenen Stab ab und zieht einen ungleichnamig geladenen an|ungeladen: Ein ungeladener Leiter zieht einen geladenen Stab durch Influenz an, gleich welchen Vorzeichens}.",
          ],
        },
      },
      {
        vars: {
          b: { values: [0, 1] },        // bulut: 0 → (+), 1 → (−)
          h: { values: [0, 1] },        // 0 → topraklama teli bağlı, 1 → tel kopuk (paratoner yalıtılmış)
          t3: { values: [0, 1] },       // III: 0 → sivri uç, 1 → alt uç
          i3: { values: [0, 1] },       // 0 → bulutla zıt işaretli, 1 → bulutla aynı işaretli
          c1: { values: [0, 1] }, w1: { values: [0, 1] }, c2: { values: [0, 1] }, w2: { values: [0, 1] },
          a1: "if(c1 == 1, if(h == 1, 2, b), if(h == 1, w1, if(w1 == 0, 1 - b, 2)))",      // 0 → topraktan paratonere, 1 → paratonerden toprağa, 2 → geçiş yok
          fin: "if(h == 1, 2, 1 - b)",                                                       // paratonerin toplam yükü: 0 → (+), 1 → (−), 2 → sıfır
          a2: "if(c2 == 1, fin, if(fin == 0, 1 + w2, if(fin == 1, 2 * w2, w2)))",
        },
        statements: [
          {
            text: T(
              "Bulut yaklaşırken paratoner ile toprak arasında {if:a1 == 0|topraktan paratonere elektron geçer|{if:a1 == 1|paratonerden toprağa elektron geçer|elektron geçişi olmaz}}.",
              "While the cloud approaches, {if:a1 == 0|electrons flow from the earth to the lightning rod|{if:a1 == 1|electrons flow from the lightning rod to the earth|no electrons flow between the lightning rod and the earth}}.",
              "Während sich die Wolke nähert, {if:a1 == 0|fließen Elektronen von der Erde zum Blitzableiter|{if:a1 == 1|fließen Elektronen vom Blitzableiter zur Erde|fließen zwischen Blitzableiter und Erde keine Elektronen}}.",
            ),
            truth: "(h == 0 and a1 == 0 and b == 0) or (h == 0 and a1 == 1 and b == 1) or (h == 1 and a1 == 2)",
          },
          {
            text: T(
              "Bulut yakınken paratonerin toplam yükü {if:a2 == 0|pozitiftir (+)|{if:a2 == 1|negatiftir (−)|sıfırdır}}.",
              "While the cloud is near, the total charge of the lightning rod is {if:a2 == 0|positive (+)|{if:a2 == 1|negative (−)|zero}}.",
              "Solange die Wolke nah ist, ist die Gesamtladung des Blitzableiters {if:a2 == 0|positiv (+)|{if:a2 == 1|negativ (−)|null}}.",
            ),
            truth: "a2 == fin",
          },
          {
            text: T(
              "Bulut yakınken paratonerin {if:t3 == 0|sivri ucu|toprağa bakan alt ucu} bulutla {if:i3 == 0|zıt|aynı} işaretlidir.",
              "While the cloud is near, the {if:t3 == 0|pointed tip|lower end facing the ground} of the lightning rod has a sign {if:i3 == 0|opposite to|the same as} that of the cloud.",
              "Solange die Wolke nah ist, hat {if:t3 == 0|die Spitze|das zum Boden zeigende untere Ende} des Blitzableiters {if:i3 == 0|das entgegengesetzte|dasselbe} Vorzeichen wie die Wolke.",
            ),
            truth: "(t3 == 0 and i3 == 0) or (t3 == 1 and ((h == 0 and i3 == 0) or (h == 1 and i3 == 1)))",
          },
        ],
        text: T(
          "Bir binanın çatısındaki metal paratoner, {if:h == 0|iletken bir telle toprağa bağlıdır|topraklama teli kopmuş olduğundan yer ile iletken bağlantısı yoktur}. Paratonerin üzerine {if:b == 0|pozitif (+)|negatif (−)} yüklü bir fırtına bulutu yaklaşıyor. Buna göre,",
          "The metal lightning rod on the roof of a building {if:h == 0|is connected to the ground by a conducting wire|has no conducting connection to the ground because its earthing wire is broken}. A {if:b == 0|positively (+)|negatively (−)} charged storm cloud approaches the rod. Accordingly,",
          "Der Blitzableiter aus Metall auf dem Dach eines Gebäudes {if:h == 0|ist über einen leitenden Draht mit der Erde verbunden|hat keine leitende Verbindung zur Erde, weil sein Erdungsdraht gerissen ist}. Eine {if:b == 0|positiv (+)|negativ (−)} geladene Gewitterwolke nähert sich dem Blitzableiter. Demnach gilt:",
        ),
        steps: {
          tr: [
            "Bulut yaklaşınca paratonerde etki ile elektriklenme olur: {if:b == 0|(+) bulut elektronları çeker; sivri uç (−) olur|(−) bulut elektronları iter; sivri uç (+) olur}. Sivri uç her durumda bulutla zıt işaretlidir.",
            "{if:h == 0|Paratoner topraklı olduğundan {if:b == 0|topraktan paratonere elektron geçer|paratonerden toprağa elektron geçer}; paratonerin tamamı {if:b == 0|(−)|(+)} yüklenir, toplam yükü sıfırdan farklıdır. Alt uç da bulutla zıt işaretlidir.|Paratoner yalıtılmış olduğundan toprakla elektron alışverişi olmaz; yük yalnız paratonerin içinde ayrışır: toplam yük sıfırdır, sivri uç bulutla zıt, alt uç bulutla aynı işaretlidir.}",
            "Yargılar bu sonuçlarla karşılaştırılır: I (elektron geçişi {if:h == 0|var, yönü {if:b == 0|topraktan paratonere|paratonerden toprağa}|yok}), II (toplam yük {if:h == 0|{if:b == 0|(−)|(+)}|sıfır}), III (uç: zıt; alt uç: {if:h == 0|zıt|aynı}).",
          ],
          en: [
            "When the cloud approaches, the lightning rod is charged by induction: {if:b == 0|the (+) cloud attracts electrons; the tip becomes (−)|the (−) cloud repels electrons; the tip becomes (+)}. The tip always has a sign opposite to the cloud.",
            "{if:h == 0|Since the rod is earthed, {if:b == 0|electrons flow from the earth to the rod|electrons flow from the rod to the earth}; the whole rod becomes {if:b == 0|(−)|(+)}, so its total charge is not zero. The lower end is also opposite to the cloud.|Since the rod is insulated, no electrons are exchanged with the earth; the charge only separates inside the rod: the total charge is zero, the tip is opposite to the cloud and the lower end has the same sign as the cloud.}",
            "Compare the statements: I (electron flow {if:h == 0|exists, direction {if:b == 0|earth → rod|rod → earth}|does not exist}), II (total charge {if:h == 0|{if:b == 0|(−)|(+)}|zero}), III (tip: opposite; lower end: {if:h == 0|opposite|same}).",
          ],
          de: [
            "Nähert sich die Wolke, wird der Blitzableiter durch Influenz geladen: {if:b == 0|Die (+) Wolke zieht Elektronen an; die Spitze wird (−)|Die (−) Wolke stößt Elektronen ab; die Spitze wird (+)}. Die Spitze hat stets das der Wolke entgegengesetzte Vorzeichen.",
            "{if:h == 0|Da der Blitzableiter geerdet ist, {if:b == 0|fließen Elektronen von der Erde zum Blitzableiter|fließen Elektronen vom Blitzableiter zur Erde}; der ganze Blitzableiter wird {if:b == 0|(−)|(+)}, seine Gesamtladung ist nicht null. Auch das untere Ende ist der Wolke entgegengesetzt.|Da der Blitzableiter isoliert ist, werden keine Elektronen mit der Erde ausgetauscht; die Ladung trennt sich nur im Inneren: Die Gesamtladung ist null, die Spitze ist der Wolke entgegengesetzt, das untere Ende hat dasselbe Vorzeichen wie die Wolke.}",
            "Vergleich der Aussagen: I (Elektronenfluss {if:h == 0|vorhanden, Richtung {if:b == 0|Erde → Blitzableiter|Blitzableiter → Erde}|nicht vorhanden}), II (Gesamtladung {if:h == 0|{if:b == 0|(−)|(+)}|null}), III (Spitze: entgegengesetzt; unteres Ende: {if:h == 0|entgegengesetzt|gleich}).",
          ],
        },
      },
      {
        vars: {
          q: { values: [0, 1] },        // tanker: 0 → (+), 1 → (−)
          z: { values: [0, 1] },        // 0 → metal zincir, 1 → plastik kemer
          c1: { values: [0, 1] }, w1: { values: [0, 1] }, c2: { values: [0, 1] }, w2: { values: [0, 1] }, c3: { values: [0, 1] }, w3: { values: [0, 1] },
          a1: "if(c1 == 1, if(z == 1, 2, q), if(z == 1, w1, if(w1 == 0, 1 - q, 2)))",   // 0 → topraktan tankere, 1 → tankerden toprağa, 2 → geçiş yok
          fin: "if(z == 0, 2, q)",                                                         // bir süre sonra tankerin yükü: 0 → (+), 1 → (−), 2 → sıfır
          a2: "if(c2 == 1, fin, if(fin == 0, 1 + w2, if(fin == 1, 2 * w2, w2)))",
          f3: "if(z == 0, 0, 2)",                                                          // yükün büyüklüğü: 0 → azalır, 2 → değişmez
          a3: "if(c3 == 1, f3, if(f3 == 0, 1 + w3, w3))",                                  // 1 → artar
        },
        statements: [
          {
            text: T(
              "Tanker ile toprak arasında {if:a1 == 0|topraktan tankere elektron geçer|{if:a1 == 1|tankerden toprağa elektron geçer|elektron geçişi olmaz}}.",
              "Between the tanker and the ground, {if:a1 == 0|electrons flow from the ground to the tanker|{if:a1 == 1|electrons flow from the tanker to the ground|no electrons flow}}.",
              "Zwischen Tankwagen und Boden {if:a1 == 0|fließen Elektronen vom Boden zum Tankwagen|{if:a1 == 1|fließen Elektronen vom Tankwagen zum Boden|fließen keine Elektronen}}.",
            ),
            truth: "(z == 0 and a1 == 0 and q == 0) or (z == 0 and a1 == 1 and q == 1) or (z == 1 and a1 == 2)",
          },
          {
            text: T(
              "Yeterince beklenirse tankerin yükü {if:a2 == 0|pozitif (+) kalır|{if:a2 == 1|negatif (−) kalır|sıfır olur}}.",
              "After waiting long enough, the charge of the tanker {if:a2 == 0|stays positive (+)|{if:a2 == 1|stays negative (−)|becomes zero}}.",
              "Wartet man lange genug, {if:a2 == 0|bleibt die Ladung des Tankwagens positiv (+)|{if:a2 == 1|bleibt die Ladung des Tankwagens negativ (−)|wird die Ladung des Tankwagens null}}.",
            ),
            truth: "a2 == fin",
          },
          {
            text: T(
              "Tankerin yükünün büyüklüğü zamanla {if:a3 == 0|azalır|{if:a3 == 1|artar|değişmez}}.",
              "The magnitude of the charge of the tanker {if:a3 == 0|decreases|{if:a3 == 1|increases|does not change}} with time.",
              "Der Betrag der Ladung des Tankwagens {if:a3 == 0|nimmt mit der Zeit ab|{if:a3 == 1|nimmt mit der Zeit zu|ändert sich mit der Zeit nicht}}.",
            ),
            truth: "a3 == f3",
          },
        ],
        text: T(
          "Yakıt dolumu sırasında sürtünmeyle {if:q == 0|pozitif (+)|negatif (−)} yüklenen, lastikleri yalıtkan bir akaryakıt tankeri, {if:z == 0|metal bir zincirle|plastik bir kemerle} yere bağlanıyor. Zincir (kemer) tankerin gövdesine ve yerdeki topraklama çubuğuna değiyor. Buna göre,",
          "A fuel tanker whose tyres are insulating has become {if:q == 0|positively (+)|negatively (−)} charged by friction while being filled. It is connected to the ground {if:z == 0|by a metal chain|by a plastic strap}. The chain (strap) touches the body of the tanker and an earthing rod in the ground. Accordingly,",
          "Ein Tankwagen mit isolierenden Reifen hat sich beim Befüllen durch Reibung {if:q == 0|positiv (+)|negativ (−)} aufgeladen. Er wird {if:z == 0|mit einer Metallkette|mit einem Kunststoffband} mit dem Boden verbunden. Die Kette (das Band) berührt die Karosserie des Tankwagens und einen Erdungsstab im Boden. Demnach gilt:",
        ),
        steps: {
          tr: [
            "Metal zincir iletkendir, plastik kemer yalıtkandır. {if:z == 0|Zincir tankeri toprağa bağlar: yükler toprağa akar. {if:q == 0|(+) yüklü tankerde elektron eksiği vardır: topraktan tankere elektron geçer|(−) yüklü tankerde elektron fazlası vardır: tankerden toprağa elektron geçer}.|Plastik kemer yalıtkandır: tanker ile toprak arasında elektron geçişi olmaz.}",
            "{if:z == 0|Elektron geçişi tanker nötrlenene kadar sürer: tankerin yükü sıfır olur ve yükün büyüklüğü zamanla azalır.|Yük gidemediğinden tankerin yükü ({if:q == 0|+|−}) aynen kalır, büyüklüğü değişmez.}",
            "Yargılar bu sonuçlarla karşılaştırılır. (Tüm katılarda yer değiştiren yük elektrondur; proton geçmez.)",
          ],
          en: [
            "A metal chain is a conductor, a plastic strap is an insulator. {if:z == 0|The chain connects the tanker to the ground: charge flows to the ground. {if:q == 0|The (+) tanker lacks electrons: electrons flow from the ground to the tanker|The (−) tanker has excess electrons: electrons flow from the tanker to the ground}.|The plastic strap insulates: no electrons flow between the tanker and the ground.}",
            "{if:z == 0|The flow continues until the tanker is neutral: its charge becomes zero and the magnitude of the charge decreases with time.|Since the charge cannot leave, the tanker keeps its ({if:q == 0|+|−}) charge and its magnitude does not change.}",
            "Compare the statements with these results. (In solids the moving charges are electrons; protons do not move.)",
          ],
          de: [
            "Eine Metallkette leitet, ein Kunststoffband isoliert. {if:z == 0|Die Kette verbindet den Tankwagen mit dem Boden: Ladung fließt zum Boden. {if:q == 0|Der (+) Tankwagen hat Elektronenmangel: Elektronen fließen vom Boden zum Tankwagen|Der (−) Tankwagen hat Elektronenüberschuss: Elektronen fließen vom Tankwagen zum Boden}.|Das Kunststoffband isoliert: Zwischen Tankwagen und Boden fließen keine Elektronen.}",
            "{if:z == 0|Der Fluss dauert an, bis der Tankwagen neutral ist: Seine Ladung wird null, der Betrag der Ladung nimmt mit der Zeit ab.|Da die Ladung nicht abfließen kann, behält der Tankwagen seine ({if:q == 0|+|−}) Ladung; ihr Betrag ändert sich nicht.}",
            "Die Aussagen werden mit diesen Ergebnissen verglichen. (In Festkörpern bewegen sich Elektronen, keine Protonen.)",
          ],
        },
      },
    ],
  });

  // ---------- 4) Farklı yarıçaplı kürelerin ardışık dokundurulması (sıralama) ----------
  const rk = ["rK", "rL", "rM"], fk = ["fK", "fL", "fM"], hk = ["hK", "hL", "hM"];
  const pairs = [[0, 1], [0, 2], [1, 2]];
  // Sonuç sıralaması; "büyük küre daha çok yük alır", "özdeş küre gibi yarı yarıya paylaşma" ve
  // "yalnız ilk dokunmayı hesaba katmak" yanılgılarının sıralamalarıyla aynı olmasın.
  const differs = (ref) => "(" + pairs.map(([i, j]) => `${cmp(fk[i], fk[j])} != ${cmp(ref[i], ref[j])}`).join(" or ") + ")";
  const gap = pairs.map(([i, j]) => `abs(${fk[i]} - ${fk[j]}) < 0.000001 or abs(${fk[i]} - ${fk[j]}) >= 1`);
  // n öğeli (3–4) sıralamalar için: ikili karşılaştırma koşulları
  const prs = (n) => { const o = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) o.push([i, j]); return o; };
  const gapN = (f) => prs(f.length).map(([i, j]) => `abs(${f[i]} - ${f[j]}) < 0.000001 or abs(${f[i]} - ${f[j]}) >= 1`);
  const differsN = (f, ref) => "(" + prs(f.length).map(([i, j]) => `${cmp(f[i], f[j])} != ${cmp(ref[i], ref[j])}`).join(" or ") + ")";
  // Yalıtkan ayaklı kürelerin yan yana şekli: ad üstte, r ve q altta; tel (kürelerin üstünden), topraklı küre (sol yandan zemine)
  const kureSira = (v, f, o) => {
    const n = o.ad.length, W = n === 4 ? 440 : 360, H = o.sira ? 244 : 226, cy = 92, base = 168, s = f.svg(W, H);
    const Rs = o.ad.map((a) => 8 + 7 * v["r" + a]), Rm = Math.max(...Rs), ytel = cy - Rm - 8;
    const xs = o.ad.map((a, i) => (W / (n + 1)) * (i + 1) + (n === 3 ? 0 : 0));
    o.ad.forEach((a, i) => {
      const x = xs[i], R = Rs[i], q = v["q" + a], tel = o.tel;
      s.add(f.yukluKure(x, cy, R, "", { ayak: base - cy - R }),
        f.text(x, (tel ? ytel : cy - R) - 12, a, { cls: "b" }),
        f.text(x, base + 26, "r = " + f.n(v["r" + a]) + " cm", { size: 11 }),
        f.text(x, base + 41, "q = " + f.n(q) + " μC", { size: 11 }));
      if (tel) s.add(f.line(x, cy - R, x, ytel, "thin"));
      if (o.isaret) s.add(f.text(x, cy, q > 0 ? "+" : q < 0 ? "−" : "", { size: 18, cls: "b" }));
      if (o.sira) { // hangi dokunmalarda yer aldığı (1., 2., …)
        const no = o.sira.map((pr, j) => (pr.includes(i) ? j + 1 : 0)).filter(Boolean).join(", ");
        s.add(f.text(x, base + 56, f.t({ tr: "dokunma: ", en: "contact: ", de: "Kontakt: " }) + (no || "–"), { size: 11, cls: "mut" }));
      }
      if (o.top === i) s.add(f.polyline([[x - R, cy], [x - R - 16, cy], [x - R - 16, base]], "thin"), f.ground(x - R - 26, x - R - 6, base));
    });
    if (o.tel) s.add(f.line(xs[0], ytel, xs[n - 1], ytel, "thin"));
    return s;
  };
  add({
    id: "fiz10-kure-ardisik-yaricap-siralama", grade: 11, level: 3,
    vars: {
      rK: { values: [1, 2, 3, 4] }, rL: { values: [1, 2, 3, 4] }, rM: { values: [1, 2, 3, 4] },
      qK: { values: [0, 12, 24, 36, 48, 60] }, qL: { values: [0, 12, 24, 36, 48, 60] }, qM: { values: [0, 12, 24, 36, 48, 60] },
      seq: { values: [0, 1] },                     // ikinci dokunma: 0 → L ile M, 1 → K ile M
      S1: "qK + qL",
      k1: "S1 * rK / (rK + rL)", l1: "S1 * rL / (rK + rL)",
      S2: "if(seq == 0, l1, k1) + qM",
      fK: "if(seq == 0, k1, S2 * rK / (rK + rM))",
      fL: "if(seq == 0, S2 * rL / (rL + rM), l1)",
      fM: "if(seq == 0, S2 * rM / (rL + rM), S2 * rM / (rK + rM))",
      // yanılgı: özdeş küre gibi yarı yarıya paylaşma
      hK: "if(seq == 0, S1 / 2, (S1 / 2 + qM) / 2)",
      hL: "if(seq == 0, (S1 / 2 + qM) / 2, S1 / 2)",
      hM: "if(seq == 0, (S1 / 2 + qM) / 2, (S1 / 2 + qM) / 2)",
    },
    where: ["S1 > 0", "not (rK == rL and rL == rM)", ...gap, differs(rk), differs(hk), differs(["k1", "l1", "qM"])],
    items: { K: "fK", L: "fL", M: "fM" },
    // yanılgılar: büyük küre çok yük alır · yarı yarıya paylaşma · yalnız ilk dokunmayı hesaba katmak
    lures: [{ K: "rK", L: "rL", M: "rM" }, { K: "hK", L: "hL", M: "hM" }, { K: "k1", L: "l1", M: "qM" }],
    symbol: "q",
    text: T(
      "Yalıtkan ayaklar üzerindeki iletken K, L ve M kürelerinin yarıçapları ve yükleri şekilde verilmiştir (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). Önce K ile L birbirine dokundurulup ayrılıyor; ardından {if:seq == 0|L ile M|K ile M} dokundurulup ayrılıyor. Son durumda kürelerin yükleri q<sub>K</sub>, q<sub>L</sub> ve q<sub>M</sub> arasındaki ilişki nedir? (Dokunma dışında küreler birbirinden ve çevredeki cisimlerden uzaktadır.)",
      "The radii and charges of the conducting spheres K, L and M on insulating stands are given in the figure (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). First K and L are touched together and separated; then {if:seq == 0|L and M|K and M} are touched together and separated. What is the relation between the final charges q<sub>K</sub>, q<sub>L</sub> and q<sub>M</sub>? (Apart from the contacts, the spheres are far from each other and from other objects.)",
      "Die Radien und Ladungen der leitenden Kugeln K, L und M auf isolierenden Ständern sind in der Abbildung angegeben (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). Zuerst werden K und L in Kontakt gebracht und getrennt, danach {if:seq == 0|L und M|K und M}. Welche Beziehung gilt zwischen den Endladungen q<sub>K</sub>, q<sub>L</sub> und q<sub>M</sub>? (Außer bei den Berührungen sind die Kugeln weit voneinander und von anderen Körpern entfernt.)",
    ),
    figure: (v, f) => {
      const s = f.svg(f.dimHalo ? 385 : 360, 175);
      const base = 150;
      [["K", v.rK, v.qK, 65], ["L", v.rL, v.qL, 180], ["M", v.rM, v.qM, 295]].forEach(([n, r, q, x]) => {
        const R = 8 + 7 * r, cy = 70;
        s.add(f.line(x, cy + R, x, base), f.rect(x - 20, base, 40, 7, "obj"),
          f.circle(x, cy, R), f.text(x, cy - R - 12, n, { cls: "b" }),
          f.text(x + (f.dimHalo ? 9 : 4), cy + R + 14, "r = " + f.n(r) + " cm", { size: 11, a: "start" }),
          f.text(x + (f.dimHalo ? 9 : 4), cy + R + 28, "q = " + f.n(q) + " μC", { size: 11, a: "start" }));
      });
      return s;
    },
    // Kurgular: iki dokunma (özgün), araya topraklama, zıt işaretli yükler, üç dokunma, dört küre zinciri
    scenarios: [
      { figure: (v, f) => kureSira(v, f, { ad: ["K", "L", "M"], sira: [[0, 1], v.seq === 0 ? [1, 2] : [0, 2]] }) },
      {
        vars: {
          rK: { values: [1, 2, 3, 4] }, rL: { values: [1, 2, 3, 4] }, rM: { values: [1, 2, 3, 4] },
          qK: { values: [0, 12, 24, 36, 48, 60] }, qL: { values: [0, 12, 24, 36, 48, 60] }, qM: { values: [12, 24, 36, 48, 60] },
          seq: { values: [0, 1] },                     // 0 → L topraklanıp M ile dokunur, 1 → K topraklanıp M ile dokunur
          S1: "qK + qL",
          k1: "S1 * rK / (rK + rL)", l1: "S1 * rL / (rK + rL)",
          fK: "if(seq == 0, k1, qM * rK / (rK + rM))",
          fL: "if(seq == 0, qM * rL / (rL + rM), l1)",
          fM: "if(seq == 0, qM * rM / (rL + rM), qM * rM / (rK + rM))",
          // yanılgı 2: topraklamayı yok saymak (yükler topraklanan küreden M'ye de geçer)
          uK: "if(seq == 0, k1, (k1 + qM) * rK / (rK + rM))",
          uL: "if(seq == 0, (l1 + qM) * rL / (rL + rM), l1)",
          uM: "if(seq == 0, (l1 + qM) * rM / (rL + rM), (k1 + qM) * rM / (rK + rM))",
          // yanılgı 3: özdeş küre gibi yarı yarıya paylaşma
          hK: "if(seq == 0, S1 / 2, qM / 2)", hL: "if(seq == 0, qM / 2, S1 / 2)", hM: "qM / 2",
        },
        where: ["S1 > 0", "not (rK == rL and rL == rM)", ...gap, differs(rk), differs(hk), differs(["uK", "uL", "uM"])],
        lures: [{ K: "rK", L: "rL", M: "rM" }, { K: "uK", L: "uL", M: "uM" }, { K: "hK", L: "hL", M: "hM" }],
        text: T(
          "Yalıtkan ayaklı K, L ve M iletken kürelerinin yarıçapları ve yükleri şekilde gösterilmiştir (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). K ile L dokundurulup ayrılıyor. Ardından {if:seq == 0|L|K} küresi parmakla topraklanıp bağlantı kesiliyor; sonra {if:seq == 0|L|K} ile M dokundurulup ayrılıyor. Son durumda q<sub>K</sub>, q<sub>L</sub> ve q<sub>M</sub> arasındaki ilişki nedir?",
          "The radii and charges of the conducting spheres K, L and M on insulating stands are given in the figure (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). First K and L are touched together and separated. Then sphere {if:seq == 0|L|K} is touched with a finger, which is taken away, and right after that {if:seq == 0|L|K} and M are touched together and separated. What is the relation between the final charges q<sub>K</sub>, q<sub>L</sub> and q<sub>M</sub>? (Apart from the contacts, the spheres are far from each other and from other objects.)",
          "Die Radien und Ladungen der leitenden Kugeln K, L und M auf isolierenden Ständern sind in der Abbildung angegeben (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). Zuerst werden K und L in Kontakt gebracht und getrennt. Dann wird die Kugel {if:seq == 0|L|K} mit dem Finger berührt, der Finger weggenommen, und gleich danach werden {if:seq == 0|L|K} und M in Kontakt gebracht und getrennt. Welche Beziehung gilt zwischen den Endladungen q<sub>K</sub>, q<sub>L</sub> und q<sub>M</sub>? (Außer bei den Berührungen sind die Kugeln weit voneinander und von anderen Körpern entfernt.)",
        ),
        figure: (v, f) => kureSira(v, f, { ad: ["K", "L", "M"], top: v.seq === 0 ? 1 : 0 }),
        steps: {
          tr: [
            "Dokunan iletken küreler toplam yükü yarıçaplarıyla orantılı paylaşır. Parmakla topraklanan küre yükünü toprağa verir (yükü sıfırlanır).",
            "1. dokunma (K–L): toplam {S1} μC → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
            "{if:seq == 0|L topraklanınca q<sub>L</sub> = 0 olur; L–M dokunmasında toplam yalnız q<sub>M</sub> = {qM} μC'dir: q<sub>L</sub> = {qM} · {rL} / {=rL+rM} = {fL:2} μC, q<sub>M</sub> = {qM} · {rM} / {=rL+rM} = {fM:2} μC. K'nin yükü {fK:2} μC kalır.|K topraklanınca q<sub>K</sub> = 0 olur; K–M dokunmasında toplam yalnız q<sub>M</sub> = {qM} μC'dir: q<sub>K</sub> = {qM} · {rK} / {=rK+rM} = {fK:2} μC, q<sub>M</sub> = {qM} · {rM} / {=rK+rM} = {fM:2} μC. L'nin yükü {fL:2} μC kalır.}",
            "Son yükler: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. (Sık hata: topraklamayı yok saymak ya da yükü yarı yarıya paylaştırmak.)",
          ],
          en: [
            "Conducting spheres in contact share the total charge in proportion to their radii. A sphere touched with a finger gives its charge to the earth (its charge becomes zero).",
            "1st contact (K–L): total {S1} μC → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
            "{if:seq == 0|When L is earthed, q<sub>L</sub> = 0; in the L–M contact the total is only q<sub>M</sub> = {qM} μC: q<sub>L</sub> = {qM} · {rL} / {=rL+rM} = {fL:2} μC, q<sub>M</sub> = {qM} · {rM} / {=rL+rM} = {fM:2} μC. K keeps {fK:2} μC.|When K is earthed, q<sub>K</sub> = 0; in the K–M contact the total is only q<sub>M</sub> = {qM} μC: q<sub>K</sub> = {qM} · {rK} / {=rK+rM} = {fK:2} μC, q<sub>M</sub> = {qM} · {rM} / {=rK+rM} = {fM:2} μC. L keeps {fL:2} μC.}",
            "Final charges: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. (Common mistakes: ignoring the earthing; sharing the charge equally.)",
          ],
          de: [
            "Sich berührende leitende Kugeln teilen die Gesamtladung im Verhältnis ihrer Radien. Eine mit dem Finger berührte Kugel gibt ihre Ladung an die Erde ab (ihre Ladung wird null).",
            "1. Berührung (K–L): gesamt {S1} μC → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
            "{if:seq == 0|Wird L geerdet, ist q<sub>L</sub> = 0; bei der Berührung L–M ist die Gesamtladung nur q<sub>M</sub> = {qM} μC: q<sub>L</sub> = {qM} · {rL} / {=rL+rM} = {fL:2} μC, q<sub>M</sub> = {qM} · {rM} / {=rL+rM} = {fM:2} μC. K behält {fK:2} μC.|Wird K geerdet, ist q<sub>K</sub> = 0; bei der Berührung K–M ist die Gesamtladung nur q<sub>M</sub> = {qM} μC: q<sub>K</sub> = {qM} · {rK} / {=rK+rM} = {fK:2} μC, q<sub>M</sub> = {qM} · {rM} / {=rK+rM} = {fM:2} μC. L behält {fL:2} μC.}",
            "Endladungen: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. (Häufige Fehler: die Erdung ignorieren; die Ladung gleichmäßig teilen.)",
          ],
        },
      },
      {
        vars: {
          rK: { values: [1, 2, 3, 4] }, rL: { values: [1, 2, 3, 4] }, rM: { values: [1, 2, 3, 4] },
          qK: { values: [-60, -48, -36, -24, -12, 12, 24, 36, 48, 60] }, qL: { values: [-60, -48, -36, -24, -12, 12, 24, 36, 48, 60] }, qM: { values: [-60, -48, -36, -24, -12, 0, 12, 24, 36, 48, 60] },
          seq: { values: [0, 1] },                     // ikinci dokunma: 0 → L ile M, 1 → K ile M
          S1: "qK + qL",
          k1: "S1 * rK / (rK + rL)", l1: "S1 * rL / (rK + rL)",
          S2: "if(seq == 0, l1, k1) + qM",
          fK: "if(seq == 0, k1, S2 * rK / (rK + rM))",
          fL: "if(seq == 0, S2 * rL / (rL + rM), l1)",
          fM: "if(seq == 0, S2 * rM / (rL + rM), S2 * rM / (rK + rM))",
          // yanılgı 2: işaretleri yok saymak (yalnız büyüklükler toplanır)
          A1: "abs(qK) + abs(qL)", ak: "A1 * rK / (rK + rL)", al: "A1 * rL / (rK + rL)", A2: "if(seq == 0, al, ak) + abs(qM)",
          uK: "if(seq == 0, ak, A2 * rK / (rK + rM))", uL: "if(seq == 0, A2 * rL / (rL + rM), al)", uM: "if(seq == 0, A2 * rM / (rL + rM), A2 * rM / (rK + rM))",
          // yanılgı 3: özdeş küre gibi yarı yarıya paylaşma
          hK: "if(seq == 0, S1 / 2, (S1 / 2 + qM) / 2)", hL: "if(seq == 0, (S1 / 2 + qM) / 2, S1 / 2)", hM: "(S1 / 2 + qM) / 2",
        },
        where: ["qK * qL < 0", "S1 != 0", "not (rK == rL and rL == rM)", ...gap, differs(rk), differs(hk), differs(["uK", "uL", "uM"])],
        lures: [{ K: "rK", L: "rL", M: "rM" }, { K: "uK", L: "uL", M: "uM" }, { K: "hK", L: "hL", M: "hM" }],
        text: T(
          "Şekilde yarıçapları ve işaretli yükleri verilen K, L ve M iletken küreleri yalıtkan ayaklar üzerinde durmaktadır (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). Önce K ile L birbirine dokundurulup ayrılıyor; ardından {if:seq == 0|L ile M|K ile M} dokundurulup ayrılıyor. Yükler işaretleriyle karşılaştırılırsa (negatif yük, pozitif yükten küçük sayılır) son durumda q<sub>K</sub>, q<sub>L</sub> ve q<sub>M</sub> arasındaki ilişki nedir?",
          "The radii and charges of the conducting spheres K, L and M on insulating stands are given in the figure (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). First K and L are touched together and separated; then {if:seq == 0|L and M|K and M} are touched together and separated. If the final charges are compared with their signs (a negative charge counts as smaller than a positive one), what is the relation between q<sub>K</sub>, q<sub>L</sub> and q<sub>M</sub>? (Apart from the contacts, the spheres are far from each other and from other objects.)",
          "Die Radien und Ladungen der leitenden Kugeln K, L und M auf isolierenden Ständern sind in der Abbildung angegeben (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). Zuerst werden K und L in Kontakt gebracht und getrennt, danach {if:seq == 0|L und M|K und M}. Vergleicht man die Endladungen mit Vorzeichen (eine negative Ladung gilt als kleiner als eine positive), welche Beziehung gilt dann zwischen q<sub>K</sub>, q<sub>L</sub> und q<sub>M</sub>? (Außer bei den Berührungen sind die Kugeln weit voneinander und von anderen Körpern entfernt.)",
        ),
        figure: (v, f) => kureSira(v, f, { ad: ["K", "L", "M"], isaret: true, sira: [[0, 1], v.seq === 0 ? [1, 2] : [0, 2]] }),
        steps: {
          tr: [
            "Dokunan iletken küreler toplam yükü (işaretiyle) yarıçaplarıyla orantılı paylaşır; zıt işaretli yükler önce birbirini götürür. Toplam yük her dokunmada korunur.",
            "1. dokunma (K–L): toplam {qK} + ({qL}) = {S1} μC → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
            "{if:seq == 0|2. dokunma (L–M): toplam {l1:2} + ({qM}) = {S2:2} μC → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K'nin yükü {fK:2} μC kalır.|2. dokunma (K–M): toplam {k1:2} + ({qM}) = {S2:2} μC → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L'nin yükü {fL:2} μC kalır.}",
            "Son yükler (işaretli): q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. Sıralama bu cebirsel değerlere göredir. (Sık hata: işaretleri yok saymak; yarı yarıya paylaşmak.)",
          ],
          en: [
            "Conducting spheres in contact share the total charge (with sign) in proportion to their radii; opposite charges first cancel. The total charge is conserved at every contact.",
            "1st contact (K–L): total {qK} + ({qL}) = {S1} μC → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
            "{if:seq == 0|2nd contact (L–M): total {l1:2} + ({qM}) = {S2:2} μC → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K keeps {fK:2} μC.|2nd contact (K–M): total {k1:2} + ({qM}) = {S2:2} μC → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L keeps {fL:2} μC.}",
            "Final charges (signed): q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. The order refers to these algebraic values. (Common mistakes: ignoring the signs; sharing equally.)",
          ],
          de: [
            "Sich berührende leitende Kugeln teilen die Gesamtladung (mit Vorzeichen) im Verhältnis ihrer Radien; entgegengesetzte Ladungen heben sich zuerst auf. Die Gesamtladung bleibt bei jeder Berührung erhalten.",
            "1. Berührung (K–L): gesamt {qK} + ({qL}) = {S1} μC → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
            "{if:seq == 0|2. Berührung (L–M): gesamt {l1:2} + ({qM}) = {S2:2} μC → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K behält {fK:2} μC.|2. Berührung (K–M): gesamt {k1:2} + ({qM}) = {S2:2} μC → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L behält {fL:2} μC.}",
            "Endladungen (mit Vorzeichen): q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. Die Reihenfolge bezieht sich auf diese algebraischen Werte. (Häufige Fehler: Vorzeichen ignorieren; gleichmäßig teilen.)",
          ],
        },
      },
      {
        vars: {
          rK: { values: [1, 2, 3, 4] }, rL: { values: [1, 2, 3, 4] }, rM: { values: [1, 2, 3, 4] },
          qK: { values: [0, 12, 24, 36, 48, 60] }, qL: { values: [0, 12, 24, 36, 48, 60] }, qM: { values: [0, 12, 24, 36, 48, 60] },
          seq: { values: [0, 1] },                     // 0 → K–L, L–M, K–M ; 1 → K–L, K–M, L–M
          S1: "qK + qL", k1: "S1 * rK / (rK + rL)", l1: "S1 * rL / (rK + rL)",
          l2: "(l1 + qM) * rL / (rL + rM)", k2: "(k1 + qM) * rK / (rK + rM)",
          m2: "if(seq == 0, l1 + qM - l2, k1 + qM - k2)",
          S3: "if(seq == 0, k1 + m2, l1 + m2)",
          fK: "if(seq == 0, S3 * rK / (rK + rM), k2)",
          fL: "if(seq == 0, l2, S3 * rL / (rL + rM))",
          fM: "if(seq == 0, S3 - fK, S3 - fL)",
          // yanılgı 2: son dokunmayı hesaba katmamak
          uK: "if(seq == 0, k1, k2)", uL: "if(seq == 0, l2, l1)", uM: "m2",
          // yanılgı 3: özdeş küre gibi yarı yarıya paylaşma
          h1: "S1 / 2", h2: "(h1 + qM) / 2", h3: "(h1 + h2) / 2",
          hK: "if(seq == 0, h3, h2)", hL: "if(seq == 0, h2, h3)", hM: "if(seq == 0, h3, h3)",
        },
        where: ["S1 > 0", "not (rK == rL and rL == rM)", ...gap, differs(rk), differs(hk), differs(["uK", "uL", "uM"])],
        lures: [{ K: "rK", L: "rL", M: "rM" }, { K: "uK", L: "uL", M: "uM" }, { K: "hK", L: "hL", M: "hM" }],
        text: T(
          "Bir deneyde yalıtkan ayaklar üzerine yerleştirilen K, L ve M iletken kürelerinin yarıçapları ve yükleri şekilde verilmiştir (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). Küreler üç kez ikişerli dokundurulup her seferinde ayrılıyor: K–L, ardından {if:seq == 0|L–M, en son K–M|K–M, en son L–M}. Üç dokunmanın sonunda q<sub>K</sub>, q<sub>L</sub> ve q<sub>M</sub> arasındaki ilişki nedir?",
          "The radii and charges of the conducting spheres K, L and M on insulating stands are given in the figure (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). The spheres are touched together in pairs three times in a row and separated each time: first K and L, then {if:seq == 0|L and M, finally K and M|K and M, finally L and M}. What is the relation between the final charges q<sub>K</sub>, q<sub>L</sub> and q<sub>M</sub>? (Apart from the contacts, the spheres are far from each other and from other objects.)",
          "Die Radien und Ladungen der leitenden Kugeln K, L und M auf isolierenden Ständern sind in der Abbildung angegeben (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC). Die Kugeln werden dreimal nacheinander paarweise in Kontakt gebracht und jeweils getrennt: zuerst K und L, dann {if:seq == 0|L und M, zuletzt K und M|K und M, zuletzt L und M}. Welche Beziehung gilt zwischen den Endladungen q<sub>K</sub>, q<sub>L</sub> und q<sub>M</sub>? (Außer bei den Berührungen sind die Kugeln weit voneinander und von anderen Körpern entfernt.)",
        ),
        figure: (v, f) => kureSira(v, f, { ad: ["K", "L", "M"], sira: v.seq === 0 ? [[0, 1], [1, 2], [0, 2]] : [[0, 1], [0, 2], [1, 2]] }),
        steps: {
          tr: [
            "Dokunan iletken küreler toplam yükü yarıçaplarıyla orantılı paylaşır; son dokunduğu küreyle paylaştığı yükü korur.",
            "1. dokunma (K–L): toplam {S1} μC → q<sub>K</sub> = {k1:2} μC, q<sub>L</sub> = {l1:2} μC.",
            "{if:seq == 0|2. dokunma (L–M): toplam {l1:2} + {qM} = {=l1+qM:2} μC → q<sub>L</sub> = {l2:2} μC, q<sub>M</sub> = {m2:2} μC. 3. dokunma (K–M): toplam {k1:2} + {m2:2} = {S3:2} μC → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L'nin yükü {fL:2} μC kalır.|2. dokunma (K–M): toplam {k1:2} + {qM} = {=k1+qM:2} μC → q<sub>K</sub> = {k2:2} μC, q<sub>M</sub> = {m2:2} μC. 3. dokunma (L–M): toplam {l1:2} + {m2:2} = {S3:2} μC → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K'nin yükü {fK:2} μC kalır.}",
            "Son yükler: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. (Sık hata: son dokunmayı hesaba katmamak; yarı yarıya paylaşmak.)",
          ],
          en: [
            "Conducting spheres in contact share the total charge in proportion to their radii; each keeps what it got in its last contact.",
            "1st contact (K–L): total {S1} μC → q<sub>K</sub> = {k1:2} μC, q<sub>L</sub> = {l1:2} μC.",
            "{if:seq == 0|2nd contact (L–M): total {l1:2} + {qM} = {=l1+qM:2} μC → q<sub>L</sub> = {l2:2} μC, q<sub>M</sub> = {m2:2} μC. 3rd contact (K–M): total {k1:2} + {m2:2} = {S3:2} μC → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L keeps {fL:2} μC.|2nd contact (K–M): total {k1:2} + {qM} = {=k1+qM:2} μC → q<sub>K</sub> = {k2:2} μC, q<sub>M</sub> = {m2:2} μC. 3rd contact (L–M): total {l1:2} + {m2:2} = {S3:2} μC → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K keeps {fK:2} μC.}",
            "Final charges: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. (Common mistakes: leaving out the last contact; sharing equally.)",
          ],
          de: [
            "Sich berührende leitende Kugeln teilen die Gesamtladung im Verhältnis ihrer Radien; jede behält, was sie bei ihrer letzten Berührung erhalten hat.",
            "1. Berührung (K–L): gesamt {S1} μC → q<sub>K</sub> = {k1:2} μC, q<sub>L</sub> = {l1:2} μC.",
            "{if:seq == 0|2. Berührung (L–M): gesamt {l1:2} + {qM} = {=l1+qM:2} μC → q<sub>L</sub> = {l2:2} μC, q<sub>M</sub> = {m2:2} μC. 3. Berührung (K–M): gesamt {k1:2} + {m2:2} = {S3:2} μC → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L behält {fL:2} μC.|2. Berührung (K–M): gesamt {k1:2} + {qM} = {=k1+qM:2} μC → q<sub>K</sub> = {k2:2} μC, q<sub>M</sub> = {m2:2} μC. 3. Berührung (L–M): gesamt {l1:2} + {m2:2} = {S3:2} μC → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K behält {fK:2} μC.}",
            "Endladungen: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. (Häufige Fehler: die letzte Berührung weglassen; gleichmäßig teilen.)",
          ],
        },
      },
      {
        vars: {
          rK: { values: [1, 2, 3, 4] }, rL: { values: [1, 2, 3, 4] }, rM: { values: [1, 2, 3, 4] }, rN: { values: [1, 2, 3, 4] },
          qK: { values: [0, 12, 24, 36, 48, 60] }, qL: { values: [0, 12, 24, 36, 48, 60] }, qM: { values: [0, 12, 24, 36, 48, 60] }, qN: { values: [0, 12, 24, 36, 48, 60] },
          S1: "qK + qL", k1: "S1 * rK / (rK + rL)", l1: "S1 * rL / (rK + rL)",
          S2: "l1 + qM", l2: "S2 * rL / (rL + rM)", m2: "S2 - l2",
          S3: "m2 + qN", m3: "S3 * rM / (rM + rN)", n3: "S3 - m3",
          fK: "k1", fL: "l2", fM: "m3", fN: "n3",
          // yanılgı 2: son dokunmayı hesaba katmamak (N yükünü korur)
          uK: "k1", uL: "l2", uM: "m2", uN: "qN",
          // yanılgı 3: özdeş küre gibi yarı yarıya paylaşma
          h1: "S1 / 2", h2: "(h1 + qM) / 2", h3: "(h2 + qN) / 2",
          hK: "h1", hL: "h2", hM: "h3", hN: "h3",
        },
        where: ["S1 > 0", "not (rK == rL and rL == rM and rM == rN)", ...gapN(["fK", "fL", "fM", "fN"]), differsN(["fK", "fL", "fM", "fN"], ["rK", "rL", "rM", "rN"]), differsN(["fK", "fL", "fM", "fN"], ["hK", "hL", "hM", "hN"]), differsN(["fK", "fL", "fM", "fN"], ["uK", "uL", "uM", "uN"])],
        items: { K: "fK", L: "fL", M: "fM", N: "fN" },
        lures: [{ K: "rK", L: "rL", M: "rM", N: "rN" }, { K: "uK", L: "uL", M: "uM", N: "uN" }, { K: "hK", L: "hL", M: "hM", N: "hN" }],
        text: T(
          "Yalıtkan ayaklar üzerinde sıralanmış dört iletken küre (K, L, M ve N) şekilde gösterilmiştir (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC; r<sub>N</sub> = {rN} cm, q<sub>N</sub> = {qN} μC). Komşu küreler zincirleme dokundurulup her seferinde ayrılıyor: önce K–L, sonra L–M, en son M–N. Sonunda q<sub>K</sub>, q<sub>L</sub>, q<sub>M</sub> ve q<sub>N</sub> arasındaki ilişki nedir?",
          "The radii and charges of the conducting spheres K, L, M and N on insulating stands are given in the figure (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC; r<sub>N</sub> = {rN} cm, q<sub>N</sub> = {qN} μC). In turn K and L, then L and M, finally M and N are touched together and separated each time. What is the relation between the final charges q<sub>K</sub>, q<sub>L</sub>, q<sub>M</sub> and q<sub>N</sub>? (Apart from the contacts, the spheres are far from each other and from other objects.)",
          "Die Radien und Ladungen der leitenden Kugeln K, L, M und N auf isolierenden Ständern sind in der Abbildung angegeben (r<sub>K</sub> = {rK} cm, q<sub>K</sub> = {qK} μC; r<sub>L</sub> = {rL} cm, q<sub>L</sub> = {qL} μC; r<sub>M</sub> = {rM} cm, q<sub>M</sub> = {qM} μC; r<sub>N</sub> = {rN} cm, q<sub>N</sub> = {qN} μC). Nacheinander werden zuerst K und L, dann L und M, zuletzt M und N in Kontakt gebracht und jeweils getrennt. Welche Beziehung gilt zwischen den Endladungen q<sub>K</sub>, q<sub>L</sub>, q<sub>M</sub> und q<sub>N</sub>? (Außer bei den Berührungen sind die Kugeln weit voneinander und von anderen Körpern entfernt.)",
        ),
        figure: (v, f) => kureSira(v, f, { ad: ["K", "L", "M", "N"], sira: [[0, 1], [1, 2], [2, 3]] }),
        steps: {
          tr: [
            "Dokunan iletken küreler toplam yükü yarıçaplarıyla orantılı paylaşır; her küre en son dokunduğu andaki payı taşır.",
            "1. dokunma (K–L): toplam {S1} μC → q<sub>K</sub> = {k1:2} μC (K'nin son yükü), q<sub>L</sub> = {l1:2} μC.",
            "2. dokunma (L–M): toplam {l1:2} + {qM} = {S2:2} μC → q<sub>L</sub> = {l2:2} μC (L'nin son yükü), q<sub>M</sub> = {m2:2} μC.",
            "3. dokunma (M–N): toplam {m2:2} + {qN} = {S3:2} μC → q<sub>M</sub> = {m3:2} μC, q<sub>N</sub> = {n3:2} μC. Son yükler: q<sub>K</sub> = {fK:2}, q<sub>L</sub> = {fL:2}, q<sub>M</sub> = {fM:2}, q<sub>N</sub> = {fN:2} μC. (Sık hata: son dokunmayı hesaba katmamak; yarı yarıya paylaşmak.)",
          ],
          en: [
            "Conducting spheres in contact share the total charge in proportion to their radii; each sphere carries the share from its last contact.",
            "1st contact (K–L): total {S1} μC → q<sub>K</sub> = {k1:2} μC (final for K), q<sub>L</sub> = {l1:2} μC.",
            "2nd contact (L–M): total {l1:2} + {qM} = {S2:2} μC → q<sub>L</sub> = {l2:2} μC (final for L), q<sub>M</sub> = {m2:2} μC.",
            "3rd contact (M–N): total {m2:2} + {qN} = {S3:2} μC → q<sub>M</sub> = {m3:2} μC, q<sub>N</sub> = {n3:2} μC. Final charges: q<sub>K</sub> = {fK:2}, q<sub>L</sub> = {fL:2}, q<sub>M</sub> = {fM:2}, q<sub>N</sub> = {fN:2} μC. (Common mistakes: leaving out the last contact; sharing equally.)",
          ],
          de: [
            "Sich berührende leitende Kugeln teilen die Gesamtladung im Verhältnis ihrer Radien; jede Kugel trägt den Anteil aus ihrer letzten Berührung.",
            "1. Berührung (K–L): gesamt {S1} μC → q<sub>K</sub> = {k1:2} μC (Endwert von K), q<sub>L</sub> = {l1:2} μC.",
            "2. Berührung (L–M): gesamt {l1:2} + {qM} = {S2:2} μC → q<sub>L</sub> = {l2:2} μC (Endwert von L), q<sub>M</sub> = {m2:2} μC.",
            "3. Berührung (M–N): gesamt {m2:2} + {qN} = {S3:2} μC → q<sub>M</sub> = {m3:2} μC, q<sub>N</sub> = {n3:2} μC. Endladungen: q<sub>K</sub> = {fK:2}, q<sub>L</sub> = {fL:2}, q<sub>M</sub> = {fM:2}, q<sub>N</sub> = {fN:2} μC. (Häufige Fehler: die letzte Berührung weglassen; gleichmäßig teilen.)",
          ],
        },
      },
    ],
  });

  // ---------- 5) Yazılı: iki özdeş kürede dokunmadan önce ve sonra Coulomb kuvveti ----------
  add({
    id: "yazili-coulomb-dokunma", grade: 11, level: 2,
    outcome: "FİZ.11.2.1",
    vars: {
      q1: { values: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
      q2: { values: [-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
      d: { values: [10, 15, 20, 30, 60] },
      qs: "(q1 + q2) / 2",
      F1: "90 * abs(q1 * q2) / d^2",
      F2: "90 * qs^2 / d^2",
    },
    where: [
      "q1 != q2", "q1 + q2 > 0", "qs == round(qs)",
      "abs(100 * F1 - round(100 * F1)) < 0.000001", "abs(100 * F2 - round(100 * F2)) < 0.000001",
      "F1 >= 0.1", "F2 >= 0.1", "F1 <= 40", "F2 <= 40",
    ],
    text: T(
      "Bir öğrenci, yalıtkan saplı iki özdeş küçük metal küreyle deney yapıyor. K küresinin yükü q<sub>K</sub> = +{q1} μC, L küresinin yükü q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC olarak ölçülüyor. Küreler, merkezleri arasındaki uzaklık {d} cm olacak biçimde yerleştiriliyor. Daha sonra küreler birbirine dokundurulup ayrılıyor ve yeniden aynı uzaklığa ({d} cm) konuluyor. (Küreler noktasal yük gibi düşünülecektir; k = 9·10<sup>9</sup> N·m²/C².) Buna göre aşağıdaki soruları cevaplayınız.",
      "A student experiments with two identical small metal spheres on insulating handles. Sphere K has charge q<sub>K</sub> = +{q1} μC and sphere L has charge q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC. The spheres are placed so that their centres are {d} cm apart. Then the spheres are touched together, separated and put back at the same distance ({d} cm). (Treat the spheres as point charges; k = 9·10<sup>9</sup> N·m²/C².) Answer the following questions.",
      "Ein Schüler experimentiert mit zwei gleichen kleinen Metallkugeln an isolierenden Griffen. Die Kugel K trägt die Ladung q<sub>K</sub> = +{q1} μC, die Kugel L die Ladung q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC. Die Kugeln werden so aufgestellt, dass ihre Mittelpunkte {d} cm voneinander entfernt sind. Danach werden die Kugeln berührt, getrennt und wieder im gleichen Abstand ({d} cm) aufgestellt. (Die Kugeln werden als Punktladungen betrachtet; k = 9·10<sup>9</sup> N·m²/C².) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "N", answer: "F1", decimals: 2,
        text: T("Dokundurmadan önce küreler arasındaki elektriksel kuvvetin büyüklüğü kaç N'dur?", "Before the contact, what is the magnitude of the electric force between the spheres in N?", "Wie groß ist die elektrische Kraft zwischen den Kugeln vor der Berührung in N?"),
        partial: [{ points: 1, text: T("F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² bağıntısını yazar ve μC'yi C'ye, cm'yi m'ye çevirir.", "Writes F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² and converts μC to C and cm to m.", "Schreibt F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² auf und rechnet μC in C und cm in m um.") }],
        solution: T(
          "F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N",
          "F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N",
          "F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("Dokundurmadan önce küreler birbirini iter mi, çeker mi?", "Before the contact, do the spheres repel or attract each other?", "Stoßen sich die Kugeln vor der Berührung ab oder ziehen sie sich an?"),
        options: [T("İter", "They repel", "Sie stoßen sich ab"), T("Çeker", "They attract", "Sie ziehen sich an")],
        answer: "if(q2 > 0, 1, 2)",
        solution: T(
          "Yükler {if:q2 > 0|aynı işaretlidir (ikisi de +); aynı işaretli yükler birbirini iter|zıt işaretlidir (+ ve −); zıt işaretli yükler birbirini çeker}.",
          "The charges have {if:q2 > 0|the same sign (both +); like charges repel|opposite signs (+ and −); unlike charges attract}.",
          "Die Ladungen sind {if:q2 > 0|gleichnamig (beide +); gleichnamige Ladungen stoßen sich ab|ungleichnamig (+ und −); ungleichnamige Ladungen ziehen sich an}.",
        ),
      },
      {
        kind: "number", points: 2, unit: "μC", answer: "qs", decimals: 0,
        text: T("Dokunup ayrıldıktan sonra her bir kürenin yükü kaç μC olur?", "After touching and separating, what is the charge on each sphere in μC?", "Welche Ladung in μC trägt jede Kugel nach dem Berühren und Trennen?"),
        solution: T(
          "Toplam yük korunur: q<sub>K</sub> + q<sub>L</sub> = {q1} + ({q2}) = {=q1+q2} μC. Küreler özdeş olduğundan toplam yükü eşit paylaşır: {=q1+q2} / 2 = {qs} μC.",
          "Total charge is conserved: q<sub>K</sub> + q<sub>L</sub> = {q1} + ({q2}) = {=q1+q2} μC. The spheres are identical, so they share it equally: {=q1+q2} / 2 = {qs} μC.",
          "Die Gesamtladung bleibt erhalten: q<sub>K</sub> + q<sub>L</sub> = {q1} + ({q2}) = {=q1+q2} μC. Gleiche Kugeln teilen sie gleichmäßig: {=q1+q2} / 2 = {qs} μC.",
        ),
      },
      {
        kind: "number", points: 3, unit: "N", answer: "F2", decimals: 2,
        text: T("Dokunmadan sonra, aynı uzaklıkta küreler arasındaki elektriksel kuvvetin büyüklüğü kaç N olur?", "After the contact, at the same distance, what is the magnitude of the electric force between the spheres in N?", "Wie groß ist die elektrische Kraft zwischen den Kugeln nach der Berührung im gleichen Abstand in N?"),
        partial: [{ points: 1, text: T("Kuvvet bağıntısında iki kürenin de yükünü {qs} μC olarak kullanır.", "Uses {qs} μC for the charge of both spheres in the force formula.", "Setzt in die Kraftformel für beide Kugeln die Ladung {qs} μC ein.") }],
        solution: T(
          "F' = k·q'·q' / d² = 9·10<sup>9</sup> · ({qs}·10<sup>−6</sup>)² / ({=d/100})² = {F2:2} N",
          "F' = k·q'·q' / d² = 9·10<sup>9</sup> · ({qs}·10<sup>−6</sup>)² / ({=d/100})² = {F2:2} N",
          "F' = k·q'·q' / d² = 9·10<sup>9</sup> · ({qs}·10<sup>−6</sup>)² / ({=d/100})² = {F2:2} N",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("Dokunmadan sonraki kuvvetin büyüklüğü, dokunmadan önceki kuvvete göre nasıl değişmiştir?", "Compared with the force before the contact, how has the magnitude of the force changed?", "Wie hat sich der Betrag der Kraft gegenüber der Kraft vor der Berührung verändert?"),
        change: { before: "F1", after: "F2" },
        solution: T(
          "Önce {F1:2} N, sonra {F2:2} N: kuvvet {if:F2 > F1|artmıştır|azalmıştır}.",
          "Before {F1:2} N, after {F2:2} N: the force has {if:F2 > F1|increased|decreased}.",
          "Vorher {F1:2} N, nachher {F2:2} N: Die Kraft hat {if:F2 > F1|zugenommen|abgenommen}.",
        ),
      },
      {
        kind: "text",
        text: T("Dokunmadan sonra kürelerin birbirini ittiğini; yükün korunumu ve kürelerin özdeş olması ile açıklayınız.", "Explain, using conservation of charge and the fact that the spheres are identical, why the spheres repel each other after the contact.", "Erkläre mit der Ladungserhaltung und der Gleichheit der Kugeln, warum sich die Kugeln nach der Berührung abstoßen."),
        model: T(
          "Dokunma sırasında yük yoktan var olmaz ve yok olmaz; yalnız elektronlar bir küreden ötekine geçer, toplam yük {=q1+q2} μC olarak korunur. Küreler özdeş (aynı boyutta iletken) olduğundan bu yükü eşit paylaşır ve her biri {qs} μC olur. İki kürenin yükü de aynı işaretli olduğundan küreler birbirini iter.",
          "During the contact no charge is created or destroyed; only electrons move from one sphere to the other, so the total charge of {=q1+q2} μC is conserved. Because the spheres are identical conductors, they share it equally and each gets {qs} μC. Both charges now have the same sign, so the spheres repel.",
          "Bei der Berührung entsteht und verschwindet keine Ladung; nur Elektronen wandern von einer Kugel zur anderen, die Gesamtladung von {=q1+q2} μC bleibt erhalten. Da die Kugeln gleiche Leiter sind, teilen sie diese gleichmäßig, jede trägt {qs} μC. Beide Ladungen sind nun gleichnamig, also stoßen sich die Kugeln ab.",
        ),
        rubric: [
          { points: 1, text: T("Toplam yükün korunduğunu ve yalnız elektron geçtiğini belirtir.", "States that the total charge is conserved and only electrons move.", "Gibt an, dass die Gesamtladung erhalten bleibt und nur Elektronen wandern.") },
          { points: 1, text: T("Özdeş kürelerin yükü eşit paylaştığını belirtir.", "States that identical spheres share the charge equally.", "Gibt an, dass gleiche Kugeln die Ladung gleichmäßig teilen.") },
          { points: 1, text: T("Aynı işaretli yüklerin birbirini ittiğini belirtir.", "States that like charges repel each other.", "Gibt an, dass sich gleichnamige Ladungen abstoßen.") },
        ],
      },
    ],
    // Kurgular: özdeş iki küre (özgün), yüksüz üçüncü küre, ardışık dokunma + sabit yük, özdeş olmayan küreler (yarıçapla paylaşım), bilinmeyen yükü dokunma sonucundan bulma
    scenarios: [
      {},
      {
        vars: {
          q1: { values: [4, 6, 8, 10, 12] },
          q2: { values: [-8, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8] },
          d: { values: [10, 15, 20, 30, 60] },
          h: "q1 / 2", qf: "(h + q2) / 2",
          F1: "90 * abs(q1 * q2) / d^2", F2: "90 * h * abs(qf) / d^2",
        },
        where: [exact("qf", 2), "qf != 0", "qf != h", exact("F1", 2), exact("F2", 2), "F1 >= 0.1", "F2 >= 0.1", "F1 <= 40", "F2 <= 40"],
        text: T(
          "Bir öğrenci, yalıtkan saplı üç özdeş küçük metal küre (K, L, M) ile deney yapıyor. K küresinin yükü q<sub>K</sub> = +{q1} μC, L küresinin yükü q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC, M küresi yüksüzdür. K ve L küreleri merkezleri arasındaki uzaklık {d} cm olacak biçimde yerleştiriliyor. Daha sonra M küresi önce K ile, ardından L ile birer kez dokundurulup ayrılıyor ve uzaklaştırılıyor; K ve L yeniden {d} cm uzaklığa konuyor. (Küreler noktasal yük gibi düşünülecektir; k = 9·10<sup>9</sup> N·m²/C².) Buna göre aşağıdaki soruları cevaplayınız.",
          "A student experiments with three identical small metal spheres (K, L, M) on insulating handles. Sphere K has charge q<sub>K</sub> = +{q1} μC, sphere L has charge q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC and sphere M is uncharged. K and L are placed with their centres {d} cm apart. Then sphere M is touched once to K and then once to L, each time separated, and then removed; K and L are put back {d} cm apart. (Treat the spheres as point charges; k = 9·10<sup>9</sup> N·m²/C².) Answer the following questions.",
          "Ein Schüler experimentiert mit drei gleichen kleinen Metallkugeln (K, L, M) an isolierenden Griffen. Die Kugel K trägt q<sub>K</sub> = +{q1} μC, die Kugel L trägt q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC, die Kugel M ist ungeladen. K und L werden mit {d} cm Mittelpunktsabstand aufgestellt. Dann wird M zuerst mit K und danach mit L je einmal berührt, jeweils getrennt und entfernt; K und L stehen wieder {d} cm auseinander. (Die Kugeln werden als Punktladungen betrachtet; k = 9·10<sup>9</sup> N·m²/C².) Beantworte die folgenden Fragen.",
        ),
        parts: [
          {
            kind: "number", points: 3, unit: "N", answer: "F1", decimals: 2,
            text: T("M küresi dokundurulmadan önce K ile L arasındaki elektriksel kuvvetin büyüklüğü kaç N'dur?", "Before M is touched to anything, what is the magnitude of the electric force between K and L in N?", "Wie groß ist die elektrische Kraft zwischen K und L in N, bevor M berührt wird?"),
            partial: [{ points: 1, text: T("F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² bağıntısını yazar ve μC'yi C'ye, cm'yi m'ye çevirir.", "Writes F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² and converts μC to C and cm to m.", "Schreibt F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² auf und rechnet μC in C und cm in m um.") }],
            solution: T("F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N"),
          },
          {
            kind: "select", points: 1,
            text: T("M küresi dokundurulmadan önce K ile L birbirini iter mi, çeker mi?", "Before M is touched to anything, do K and L repel or attract each other?", "Stoßen sich K und L ab oder ziehen sie sich an, bevor M berührt wird?"),
            options: [T("İter", "They repel", "Sie stoßen sich ab"), T("Çeker", "They attract", "Sie ziehen sich an")],
            answer: "if(q2 > 0, 1, 2)",
            solution: T("Yükler {if:q2 > 0|aynı işaretlidir (ikisi de +); aynı işaretli yükler birbirini iter|zıt işaretlidir (+ ve −); zıt işaretli yükler birbirini çeker}.", "The charges have {if:q2 > 0|the same sign (both +); like charges repel|opposite signs (+ and −); unlike charges attract}.", "Die Ladungen sind {if:q2 > 0|gleichnamig (beide +); gleichnamige Ladungen stoßen sich ab|ungleichnamig (+ und −); ungleichnamige Ladungen ziehen sich an}."),
          },
          {
            kind: "number", points: 2, unit: "μC", answer: "qf", decimals: 2,
            text: T("M küresi K ile, sonra L ile dokundurulup ayrıldıktan sonra L küresinin yükü kaç μC olur?", "After M has been touched to K and then to L, what is the charge on sphere L in μC?", "Welche Ladung in μC trägt die Kugel L, nachdem M erst K und dann L berührt hat?"),
            solution: T("M, K ile dokununca yük eşit paylaşılır: q<sub>K</sub>' = q<sub>M</sub> = {q1} / 2 = {h} μC. M ({h} μC) sonra L ({q2} μC) ile dokununca: q<sub>L</sub>' = ({h} + ({q2})) / 2 = {qf} μC.", "When M touches K the charge is shared equally: q<sub>K</sub>' = q<sub>M</sub> = {q1} / 2 = {h} μC. Then M ({h} μC) touches L ({q2} μC): q<sub>L</sub>' = ({h} + ({q2})) / 2 = {qf} μC.", "Berührt M die Kugel K, wird die Ladung gleichmäßig geteilt: q<sub>K</sub>' = q<sub>M</sub> = {q1} / 2 = {h} μC. Danach berührt M ({h} μC) die Kugel L ({q2} μC): q<sub>L</sub>' = ({h} + ({q2})) / 2 = {qf} μC."),
          },
          {
            kind: "number", points: 3, unit: "N", answer: "F2", decimals: 2,
            text: T("K ve L yeniden {d} cm uzağa konunca aralarındaki elektriksel kuvvetin büyüklüğü kaç N olur?", "When K and L are put {d} cm apart again, what is the magnitude of the electric force between them in N?", "Wie groß ist die elektrische Kraft zwischen K und L in N, wenn sie wieder {d} cm voneinander entfernt stehen?"),
            partial: [{ points: 1, text: T("K'nın yükünün {h} μC kaldığını belirler.", "Finds that K keeps {h} μC.", "Stellt fest, dass K die Ladung {h} μC behält.") }],
            solution: T("F' = k·|q<sub>K</sub>'·q<sub>L</sub>'| / d² = 9·10<sup>9</sup> · {h}·10<sup>−6</sup> · {=abs(qf)}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N", "F' = k·|q<sub>K</sub>'·q<sub>L</sub>'| / d² = 9·10<sup>9</sup> · {h}·10<sup>−6</sup> · {=abs(qf)}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N", "F' = k·|q<sub>K</sub>'·q<sub>L</sub>'| / d² = 9·10<sup>9</sup> · {h}·10<sup>−6</sup> · {=abs(qf)}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N"),
          },
          {
            kind: "select", points: 1,
            text: T("Kuvvetin büyüklüğü, M küresi kullanılmadan önceki kuvvete göre nasıl değişmiştir?", "Compared with the force before M was used, how has the magnitude of the force changed?", "Wie hat sich der Betrag der Kraft gegenüber der Kraft vor dem Einsatz von M verändert?"),
            change: { before: "F1", after: "F2" },
            solution: T("Önce {F1:2} N, sonra {F2:2} N: kuvvet {if:F2 > F1|artmıştır|azalmıştır}.", "Before {F1:2} N, after {F2:2} N: the force has {if:F2 > F1|increased|decreased}.", "Vorher {F1:2} N, nachher {F2:2} N: Die Kraft hat {if:F2 > F1|zugenommen|abgenommen}."),
          },
          {
            kind: "text",
            text: T("Yüksüz M küresi K'ye dokundurulduğunda K'nın yükünün neden yarıya indiğini yük korunumu ve kürelerin özdeşliği ile açıklayınız.", "Using conservation of charge and the fact that the spheres are identical, explain why the charge of K is halved when the uncharged sphere M touches it.", "Erkläre mit der Ladungserhaltung und der Gleichheit der Kugeln, warum sich die Ladung von K halbiert, wenn die ungeladene Kugel M sie berührt."),
            model: T(
              "Dokunma sırasında yük yok olmaz ve yoktan var olmaz; yalnız elektronlar geçer, toplam yük ({q1} + 0 = {q1} μC) korunur. K ile M özdeş iletken olduğundan bu yükü eşit paylaşır ve her biri {h} μC olur. Böylece K'nın yükü yarıya iner, M'ye geçen yük kadar azalır.",
              "No charge is created or destroyed during the contact; only electrons move, so the total charge ({q1} + 0 = {q1} μC) is conserved. K and M are identical conductors, so they share it equally and each gets {h} μC. K's charge therefore drops to half, by the amount that moved onto M.",
              "Bei der Berührung entsteht und verschwindet keine Ladung; nur Elektronen wandern, die Gesamtladung ({q1} + 0 = {q1} μC) bleibt erhalten. K und M sind gleiche Leiter, sie teilen die Ladung gleichmäßig, jede trägt {h} μC. Die Ladung von K sinkt also auf die Hälfte, um den Betrag, der auf M übergegangen ist.",
            ),
            rubric: [
              { points: 1, text: T("Toplam yükün korunduğunu belirtir.", "States that the total charge is conserved.", "Gibt an, dass die Gesamtladung erhalten bleibt.") },
              { points: 1, text: T("Özdeş kürelerin yükü eşit paylaştığını belirtir.", "States that identical spheres share the charge equally.", "Gibt an, dass gleiche Kugeln die Ladung gleichmäßig teilen.") },
              { points: 1, text: T("K'nın yükünün yarıya indiğini ({h} μC) sonuçlandırır.", "Concludes that K's charge is halved ({h} μC).", "Folgert, dass die Ladung von K auf die Hälfte sinkt ({h} μC).") },
            ],
          },
        ],
      },
      {
        vars: {
          q0: { values: [8, 16, 24, 32, 40] },
          Qs: { values: [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6] },
          d: { values: [10, 15, 20, 30, 60] },
          qa: "q0 / 8",
          F1: "90 * q0 * abs(Qs) / d^2", F2: "F1 / 8",
        },
        where: [exact("F1", 2), exact("F2", 2), "F2 >= 0.1", "F1 <= 60"],
        text: T(
          "Bir öğrenci, yalıtkan saplı özdeş A, B, C ve D metal küreleriyle deney yapıyor. A küresinin yükü q<sub>A</sub> = +{q0} μC'dir; B, C ve D küreleri yüksüzdür. Bir yalıtkan düzleme sabitlenmiş E küresinin yükü q<sub>E</sub> = {if:Qs > 0|+|}{Qs} μC'dir ve A küresi E'den {d} cm uzağa konuyor. Daha sonra A küresi sırasıyla B, C ve D ile birer kez dokundurulup her seferinde ayrılıyor; B, C ve D uzaklaştırılıyor ve A yeniden E'den {d} cm uzağa konuyor. (Küreler noktasal yük gibi düşünülecektir; k = 9·10<sup>9</sup> N·m²/C².) Buna göre aşağıdaki soruları cevaplayınız.",
          "A student experiments with identical metal spheres A, B, C and D on insulating handles. Sphere A has charge q<sub>A</sub> = +{q0} μC; B, C and D are uncharged. Sphere E is fixed in place with charge q<sub>E</sub> = {if:Qs > 0|+|}{Qs} μC, and A is placed {d} cm from E. Then A is touched once to B, then to C and then to D, separated each time; B, C and D are removed and A is put back {d} cm from E. (Treat the spheres as point charges; k = 9·10<sup>9</sup> N·m²/C².) Answer the following questions.",
          "Ein Schüler experimentiert mit gleichen Metallkugeln A, B, C und D an isolierenden Griffen. Die Kugel A trägt q<sub>A</sub> = +{q0} μC; B, C und D sind ungeladen. Die fest montierte Kugel E trägt q<sub>E</sub> = {if:Qs > 0|+|}{Qs} μC, und A steht {d} cm von E entfernt. Dann wird A nacheinander je einmal mit B, C und D berührt und jedes Mal getrennt; B, C und D werden entfernt, A steht wieder {d} cm von E entfernt. (Die Kugeln werden als Punktladungen betrachtet; k = 9·10<sup>9</sup> N·m²/C².) Beantworte die folgenden Fragen.",
        ),
        parts: [
          {
            kind: "number", points: 3, unit: "N", answer: "F1", decimals: 2,
            text: T("A küresi B ile dokundurulmadan önce A ile E arasındaki elektriksel kuvvetin büyüklüğü kaç N'dur?", "Before A is touched to B, what is the magnitude of the electric force between A and E in N?", "Wie groß ist die elektrische Kraft zwischen A und E in N, bevor A die Kugel B berührt?"),
            partial: [{ points: 1, text: T("F = k·|q<sub>A</sub>·q<sub>E</sub>| / d² bağıntısını yazar ve μC'yi C'ye, cm'yi m'ye çevirir.", "Writes F = k·|q<sub>A</sub>·q<sub>E</sub>| / d² and converts μC to C and cm to m.", "Schreibt F = k·|q<sub>A</sub>·q<sub>E</sub>| / d² auf und rechnet μC in C und cm in m um.") }],
            solution: T("F = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(Qs)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(Qs)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(Qs)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N"),
          },
          {
            kind: "select", points: 1,
            text: T("A küresi ile E küresi birbirini iter mi, çeker mi?", "Do spheres A and E repel or attract each other?", "Stoßen sich die Kugeln A und E ab oder ziehen sie sich an?"),
            options: [T("İter", "They repel", "Sie stoßen sich ab"), T("Çeker", "They attract", "Sie ziehen sich an")],
            answer: "if(Qs > 0, 1, 2)",
            solution: T("Yükler {if:Qs > 0|aynı işaretlidir (ikisi de +); aynı işaretli yükler birbirini iter|zıt işaretlidir (+ ve −); zıt işaretli yükler birbirini çeker}.", "The charges have {if:Qs > 0|the same sign (both +); like charges repel|opposite signs (+ and −); unlike charges attract}.", "Die Ladungen sind {if:Qs > 0|gleichnamig (beide +); gleichnamige Ladungen stoßen sich ab|ungleichnamig (+ und −); ungleichnamige Ladungen ziehen sich an}."),
          },
          {
            kind: "number", points: 2, unit: "μC", answer: "qa", decimals: 0,
            text: T("A küresi B, C ve D ile sırasıyla dokundurulup ayrıldıktan sonra yükü kaç μC olur?", "After A has been touched to B, C and D in turn, what is the charge of A in μC?", "Welche Ladung in μC trägt A, nachdem A nacheinander B, C und D berührt hat?"),
            solution: T("Her dokunmada A'nın yükü yarıya iner: {q0} → {=q0/2} → {=q0/4} → {qa} μC.", "At each contact the charge of A is halved: {q0} → {=q0/2} → {=q0/4} → {qa} μC.", "Bei jeder Berührung halbiert sich die Ladung von A: {q0} → {=q0/2} → {=q0/4} → {qa} μC."),
          },
          {
            kind: "number", points: 3, unit: "N", answer: "F2", decimals: 2,
            text: T("A küresi yeniden E'den {d} cm uzağa konunca aralarındaki elektriksel kuvvetin büyüklüğü kaç N olur?", "When A is put back {d} cm from E, what is the magnitude of the electric force between them in N?", "Wie groß ist die elektrische Kraft zwischen A und E in N, wenn A wieder {d} cm von E entfernt steht?"),
            partial: [{ points: 1, text: T("A'nın yükünü {qa} μC olarak kullanır.", "Uses {qa} μC as the charge of A.", "Setzt für A die Ladung {qa} μC ein.") }],
            solution: T("F' = 9·10<sup>9</sup> · {qa}·10<sup>−6</sup> · {=abs(Qs)}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N (başlangıç kuvvetinin 1/8'i)", "F' = 9·10<sup>9</sup> · {qa}·10<sup>−6</sup> · {=abs(Qs)}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N (1/8 of the initial force)", "F' = 9·10<sup>9</sup> · {qa}·10<sup>−6</sup> · {=abs(Qs)}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N (1/8 der anfänglichen Kraft)"),
          },
          {
            kind: "select", points: 1,
            text: T("Kuvvetin büyüklüğü, dokundurmalardan önceki kuvvete göre nasıl değişmiştir?", "Compared with the force before the contacts, how has the magnitude of the force changed?", "Wie hat sich der Betrag der Kraft gegenüber der Kraft vor den Berührungen verändert?"),
            change: { before: "F1", after: "F2" },
            solution: T("Önce {F1:2} N, sonra {F2:2} N: kuvvet {if:F2 > F1|artmıştır|azalmıştır}.", "Before {F1:2} N, after {F2:2} N: the force has {if:F2 > F1|increased|decreased}.", "Vorher {F1:2} N, nachher {F2:2} N: Die Kraft hat {if:F2 > F1|zugenommen|abgenommen}."),
          },
          {
            kind: "text",
            text: T("A küresinin yükünün her dokundurmada neden yarıya indiğini ve üç dokundurmadan sonra kuvvetin neden 1/8'ine düştüğünü açıklayınız.", "Explain why the charge of A is halved at each contact and why the force drops to 1/8 after three contacts.", "Erkläre, warum sich die Ladung von A bei jeder Berührung halbiert und warum die Kraft nach drei Berührungen auf 1/8 sinkt."),
            model: T(
              "Her dokunmada A, yüksüz özdeş küreyle yükünü eşit paylaşır (yük korunur); bu yüzden A'nın yükü her seferinde yarıya iner: {q0} → {=q0/2} → {=q0/4} → {qa} μC. E'nin yükü ve uzaklık değişmediğinden F = k·q<sub>A</sub>·q<sub>E</sub> / d² yalnız q<sub>A</sub> ile orantılıdır; q<sub>A</sub> 1/2·1/2·1/2 = 1/8 katına indiği için kuvvet de 1/8'ine düşer ({F1:2} → {F2:2} N).",
              "At each contact A shares its charge equally with an uncharged identical sphere (charge is conserved), so the charge of A is halved every time: {q0} → {=q0/2} → {=q0/4} → {qa} μC. Since the charge of E and the distance are unchanged, F = k·q<sub>A</sub>·q<sub>E</sub> / d² is proportional to q<sub>A</sub> alone; q<sub>A</sub> falls to 1/2·1/2·1/2 = 1/8, so the force drops to 1/8 ({F1:2} → {F2:2} N).",
              "Bei jeder Berührung teilt A seine Ladung gleichmäßig mit einer ungeladenen gleichen Kugel (die Ladung bleibt erhalten); die Ladung von A halbiert sich jedes Mal: {q0} → {=q0/2} → {=q0/4} → {qa} μC. Da die Ladung von E und der Abstand gleich bleiben, ist F = k·q<sub>A</sub>·q<sub>E</sub> / d² nur zu q<sub>A</sub> proportional; q<sub>A</sub> sinkt auf 1/2·1/2·1/2 = 1/8, also sinkt auch die Kraft auf 1/8 ({F1:2} → {F2:2} N).",
            ),
            rubric: [
              { points: 1, text: T("Her dokunmada yükün eşit paylaşıldığını ve yarıya indiğini belirtir.", "States that the charge is shared equally and halved at each contact.", "Gibt an, dass die Ladung bei jeder Berührung gleichmäßig geteilt und halbiert wird.") },
              { points: 1, text: T("Yükün 1/8'e indiğini hesaplar.", "Calculates that the charge falls to 1/8.", "Berechnet, dass die Ladung auf 1/8 sinkt.") },
              { points: 1, text: T("Kuvvetin yükle doğru orantılı olduğunu belirterek kuvvetin 1/8'e düştüğünü sonuçlandırır.", "Concludes that the force drops to 1/8 because it is proportional to the charge.", "Folgert, dass die Kraft auf 1/8 sinkt, weil sie der Ladung proportional ist.") },
            ],
          },
        ],
      },
      {
        vars: {
          q1: { values: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
          q2: { values: [-8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8, 9, 10, 12] },
          n: { values: [2, 3] },
          d: { values: [10, 15, 20, 30, 60] },
          Q: "q1 + q2", qk: "Q / (n + 1)", ql: "n * qk",
          F1: "90 * abs(q1 * q2) / d^2", F2: "90 * qk * ql / d^2",
        },
        where: ["q1 != q2", "Q > 0", "qk == round(qk)", exact("F1", 2), exact("F2", 2), "F1 >= 0.1", "F2 >= 0.1", "F1 <= 40", "F2 <= 40"],
        text: T(
          "Bir öğrenci, yalıtkan saplı iki iletken küreyle deney yapıyor. L küresinin yarıçapı K küresinin yarıçapının {n} katıdır. K küresinin yükü q<sub>K</sub> = +{q1} μC, L küresinin yükü q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC'dir ve merkezleri arasındaki uzaklık {d} cm'dir. Küreler birbirine dokundurulup ayrılıyor ve aynı uzaklığa ({d} cm) konuyor. Özdeş olmayan iletken kürelerde toplam yük, kürelerin yarıçaplarıyla orantılı paylaşılır. (Küreler noktasal yük gibi düşünülecektir; k = 9·10<sup>9</sup> N·m²/C².) Buna göre aşağıdaki soruları cevaplayınız.",
          "A student experiments with two conducting spheres on insulating handles. The radius of sphere L is {n} times that of sphere K. Sphere K has charge q<sub>K</sub> = +{q1} μC, sphere L has charge q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC, and their centres are {d} cm apart. The spheres are touched together, separated and put back at the same distance ({d} cm). For conducting spheres of different size the total charge is shared in proportion to their radii. (Treat the spheres as point charges; k = 9·10<sup>9</sup> N·m²/C².) Answer the following questions.",
          "Ein Schüler experimentiert mit zwei leitenden Kugeln an isolierenden Griffen. Der Radius der Kugel L ist {n}-mal so groß wie der der Kugel K. Die Kugel K trägt q<sub>K</sub> = +{q1} μC, die Kugel L trägt q<sub>L</sub> = {if:q2 > 0|+|}{q2} μC; ihre Mittelpunkte sind {d} cm voneinander entfernt. Die Kugeln werden berührt, getrennt und wieder im gleichen Abstand ({d} cm) aufgestellt. Bei leitenden Kugeln unterschiedlicher Größe wird die Gesamtladung im Verhältnis der Radien geteilt. (Die Kugeln werden als Punktladungen betrachtet; k = 9·10<sup>9</sup> N·m²/C².) Beantworte die folgenden Fragen.",
        ),
        parts: [
          {
            kind: "number", points: 3, unit: "N", answer: "F1", decimals: 2,
            text: T("Dokundurmadan önce küreler arasındaki elektriksel kuvvetin büyüklüğü kaç N'dur?", "Before the contact, what is the magnitude of the electric force between the spheres in N?", "Wie groß ist die elektrische Kraft zwischen den Kugeln vor der Berührung in N?"),
            partial: [{ points: 1, text: T("F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² bağıntısını yazar ve μC'yi C'ye, cm'yi m'ye çevirir.", "Writes F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² and converts μC to C and cm to m.", "Schreibt F = k·|q<sub>K</sub>·q<sub>L</sub>| / d² auf und rechnet μC in C und cm in m um.") }],
            solution: T("F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N"),
          },
          {
            kind: "select", points: 1,
            text: T("Dokundurmadan önce küreler birbirini iter mi, çeker mi?", "Before the contact, do the spheres repel or attract each other?", "Stoßen sich die Kugeln vor der Berührung ab oder ziehen sie sich an?"),
            options: [T("İter", "They repel", "Sie stoßen sich ab"), T("Çeker", "They attract", "Sie ziehen sich an")],
            answer: "if(q2 > 0, 1, 2)",
            solution: T("Yükler {if:q2 > 0|aynı işaretlidir (ikisi de +); aynı işaretli yükler birbirini iter|zıt işaretlidir (+ ve −); zıt işaretli yükler birbirini çeker}.", "The charges have {if:q2 > 0|the same sign (both +); like charges repel|opposite signs (+ and −); unlike charges attract}.", "Die Ladungen sind {if:q2 > 0|gleichnamig (beide +); gleichnamige Ladungen stoßen sich ab|ungleichnamig (+ und −); ungleichnamige Ladungen ziehen sich an}."),
          },
          {
            kind: "number", points: 2, unit: "μC", answer: "qk", decimals: 0,
            text: T("Dokunup ayrıldıktan sonra K küresinin yükü kaç μC olur?", "After touching and separating, what is the charge on sphere K in μC?", "Welche Ladung in μC trägt die Kugel K nach dem Berühren und Trennen?"),
            solution: T("Toplam yük korunur: {q1} + ({q2}) = {Q} μC. Yük yarıçapla orantılı paylaşılır (K : L = 1 : {n}): q<sub>K</sub>' = {Q} · 1 / {=n+1} = {qk} μC (q<sub>L</sub>' = {ql} μC).", "Total charge is conserved: {q1} + ({q2}) = {Q} μC. It is shared in proportion to the radii (K : L = 1 : {n}): q<sub>K</sub>' = {Q} · 1 / {=n+1} = {qk} μC (q<sub>L</sub>' = {ql} μC).", "Die Gesamtladung bleibt erhalten: {q1} + ({q2}) = {Q} μC. Sie wird im Verhältnis der Radien geteilt (K : L = 1 : {n}): q<sub>K</sub>' = {Q} · 1 / {=n+1} = {qk} μC (q<sub>L</sub>' = {ql} μC)."),
          },
          {
            kind: "number", points: 3, unit: "N", answer: "F2", decimals: 2,
            text: T("Dokunmadan sonra, aynı uzaklıkta küreler arasındaki elektriksel kuvvetin büyüklüğü kaç N olur?", "After the contact, at the same distance, what is the magnitude of the electric force between the spheres in N?", "Wie groß ist die elektrische Kraft zwischen den Kugeln nach der Berührung im gleichen Abstand in N?"),
            partial: [{ points: 1, text: T("L küresinin yükünü {ql} μC olarak bulur.", "Finds the charge of L as {ql} μC.", "Bestimmt die Ladung von L zu {ql} μC.") }],
            solution: T("F' = 9·10<sup>9</sup> · {qk}·10<sup>−6</sup> · {ql}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N", "F' = 9·10<sup>9</sup> · {qk}·10<sup>−6</sup> · {ql}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N", "F' = 9·10<sup>9</sup> · {qk}·10<sup>−6</sup> · {ql}·10<sup>−6</sup> / ({=d/100})² = {F2:2} N"),
          },
          {
            kind: "select", points: 1,
            text: T("Dokunmadan sonraki kuvvetin büyüklüğü, dokunmadan önceki kuvvete göre nasıl değişmiştir?", "Compared with the force before the contact, how has the magnitude of the force changed?", "Wie hat sich der Betrag der Kraft gegenüber der Kraft vor der Berührung verändert?"),
            change: { before: "F1", after: "F2" },
            solution: T("Önce {F1:2} N, sonra {F2:2} N: kuvvet {if:F2 > F1|artmıştır|azalmıştır}.", "Before {F1:2} N, after {F2:2} N: the force has {if:F2 > F1|increased|decreased}.", "Vorher {F1:2} N, nachher {F2:2} N: Die Kraft hat {if:F2 > F1|zugenommen|abgenommen}."),
          },
          {
            kind: "text",
            text: T("Küreler özdeş olsaydı dokunmadan sonra her birinin yükü ne olurdu? Özdeş olmayan kürelerde yükün neden eşit değil, yarıçapla orantılı paylaşıldığını açıklayınız.", "What would the charge of each sphere have been after the contact if the spheres were identical? Explain why for spheres that are not identical the charge is shared in proportion to the radii and not equally.", "Welche Ladung hätte jede Kugel nach der Berührung, wenn die Kugeln gleich wären? Erkläre, warum bei ungleichen Kugeln die Ladung im Verhältnis der Radien und nicht gleichmäßig geteilt wird."),
            model: T(
              "Özdeş kürelerde toplam yük {Q} μC eşit paylaşılır ve her biri {=Q/2} μC olurdu. Burada L'nin yarıçapı K'nın {n} katıdır; büyük iletken küre daha geniş yüzeyde aynı elektriksel durumda (potansiyelde) daha fazla yük taşır. Dokunan küreler tek iletken gibi davranıp aynı potansiyele geldiğinden yük yarıçapla orantılı bölünür: K {qk} μC, L {ql} μC alır; toplam yine {Q} μC'dir (yük korunur).",
              "For identical spheres the total charge of {Q} μC would be shared equally, {=Q/2} μC each. Here L has {n} times the radius of K; a larger conducting sphere has a bigger surface and carries more charge at the same electric state (potential). Touching spheres act as one conductor and reach the same potential, so the charge divides in proportion to the radii: K gets {qk} μC and L gets {ql} μC; the total is still {Q} μC (charge is conserved).",
              "Bei gleichen Kugeln würde die Gesamtladung von {Q} μC gleichmäßig geteilt, je {=Q/2} μC. Hier hat L den {n}-fachen Radius von K; eine größere leitende Kugel hat mehr Oberfläche und trägt im gleichen elektrischen Zustand (Potential) mehr Ladung. Sich berührende Kugeln verhalten sich wie ein Leiter und erreichen dasselbe Potential, deshalb teilt sich die Ladung im Verhältnis der Radien: K erhält {qk} μC, L erhält {ql} μC; die Summe bleibt {Q} μC (Ladungserhaltung).",
            ),
            rubric: [
              { points: 1, text: T("Özdeş kürelerde yükün eşit paylaşıldığını ({=Q/2} μC) belirtir.", "States that identical spheres share the charge equally ({=Q/2} μC).", "Gibt an, dass gleiche Kugeln die Ladung gleichmäßig teilen ({=Q/2} μC).") },
              { points: 1, text: T("Büyük kürenin daha çok yük aldığını, paylaşımın yarıçapla orantılı olduğunu belirtir.", "States that the larger sphere takes more charge and that the sharing is proportional to the radius.", "Gibt an, dass die größere Kugel mehr Ladung aufnimmt und die Teilung dem Radius proportional ist.") },
              { points: 1, text: T("Toplam yükün korunduğunu belirtir.", "States that the total charge is conserved.", "Gibt an, dass die Gesamtladung erhalten bleibt.") },
            ],
          },
        ],
      },
      {
        vars: {
          q1: { values: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
          qs: { values: [1, 2, 3, 4, 5, 6, 7, 8] },
          d: { values: [10, 15, 20, 30, 60] },
          ql: "2 * qs - q1",
          F1: "90 * q1 * abs(ql) / d^2", F2: "90 * qs^2 / d^2",
        },
        where: ["ql != 0", "ql != q1", exact("F1", 2), exact("F2", 2), "F1 >= 0.1", "F2 >= 0.1", "F1 <= 40", "F2 <= 40"],
        text: T(
          "Bir öğrenci, yalıtkan saplı iki özdeş küçük metal küreyle deney yapıyor. K küresinin yükü q<sub>K</sub> = +{q1} μC'dir; L küresinin yükü bilinmiyor. Küreler birbirine dokundurulup ayrıldığında her birinin yükünün +{qs} μC olduğu ölçülüyor. Küreler, dokunmadan önce de dokunmadan sonra da merkezleri arasındaki uzaklık {d} cm olacak biçimde yerleştiriliyor. (Küreler noktasal yük gibi düşünülecektir; k = 9·10<sup>9</sup> N·m²/C².) Buna göre aşağıdaki soruları cevaplayınız.",
          "A student experiments with two identical small metal spheres on insulating handles. Sphere K has charge q<sub>K</sub> = +{q1} μC; the charge of sphere L is unknown. After the spheres are touched together and separated, each is measured to have a charge of +{qs} μC. Both before and after the contact the spheres are placed with their centres {d} cm apart. (Treat the spheres as point charges; k = 9·10<sup>9</sup> N·m²/C².) Answer the following questions.",
          "Ein Schüler experimentiert mit zwei gleichen kleinen Metallkugeln an isolierenden Griffen. Die Kugel K trägt q<sub>K</sub> = +{q1} μC; die Ladung der Kugel L ist unbekannt. Nachdem die Kugeln berührt und getrennt wurden, misst man bei jeder die Ladung +{qs} μC. Vor und nach der Berührung stehen die Kugeln mit {d} cm Mittelpunktsabstand. (Die Kugeln werden als Punktladungen betrachtet; k = 9·10<sup>9</sup> N·m²/C².) Beantworte die folgenden Fragen.",
        ),
        parts: [
          {
            kind: "number", points: 3, unit: "μC", answer: "ql", decimals: 0,
            text: T("Dokundurmadan önce L küresinin yükü kaç μC'dir? (İşaretiyle yazınız.)", "What was the charge of sphere L before the contact, in μC? (Give the sign.)", "Welche Ladung in μC trug die Kugel L vor der Berührung? (Mit Vorzeichen angeben.)"),
            partial: [{ points: 1, text: T("Toplam yükün korunduğunu yazar: q<sub>K</sub> + q<sub>L</sub> = 2·q'.", "Writes that the total charge is conserved: q<sub>K</sub> + q<sub>L</sub> = 2·q'.", "Schreibt die Ladungserhaltung: q<sub>K</sub> + q<sub>L</sub> = 2·q'.") }],
            solution: T("Toplam yük korunur: q<sub>K</sub> + q<sub>L</sub> = 2·q' → {q1} + q<sub>L</sub> = 2·{qs} → q<sub>L</sub> = {ql} μC.", "Total charge is conserved: q<sub>K</sub> + q<sub>L</sub> = 2·q' → {q1} + q<sub>L</sub> = 2·{qs} → q<sub>L</sub> = {ql} μC.", "Die Gesamtladung bleibt erhalten: q<sub>K</sub> + q<sub>L</sub> = 2·q' → {q1} + q<sub>L</sub> = 2·{qs} → q<sub>L</sub> = {ql} μC."),
          },
          {
            kind: "select", points: 1,
            text: T("Dokundurmadan önce küreler birbirini iter mi, çeker mi?", "Before the contact, do the spheres repel or attract each other?", "Stoßen sich die Kugeln vor der Berührung ab oder ziehen sie sich an?"),
            options: [T("İter", "They repel", "Sie stoßen sich ab"), T("Çeker", "They attract", "Sie ziehen sich an")],
            answer: "if(ql > 0, 1, 2)",
            solution: T("L'nin yükü {ql} μC, K'nin yükü +{q1} μC: yükler {if:ql > 0|aynı işaretlidir; küreler birbirini iter|zıt işaretlidir; küreler birbirini çeker}.", "L has {ql} μC and K has +{q1} μC: the charges have {if:ql > 0|the same sign; the spheres repel|opposite signs; the spheres attract}.", "L trägt {ql} μC, K trägt +{q1} μC: Die Ladungen sind {if:ql > 0|gleichnamig; die Kugeln stoßen sich ab|ungleichnamig; die Kugeln ziehen sich an}."),
          },
          {
            kind: "number", points: 3, unit: "N", answer: "F1", decimals: 2,
            text: T("Dokundurmadan önce küreler arasındaki elektriksel kuvvetin büyüklüğü kaç N'dur?", "Before the contact, what is the magnitude of the electric force between the spheres in N?", "Wie groß ist die elektrische Kraft zwischen den Kugeln vor der Berührung in N?"),
            partial: [{ points: 1, text: T("L'nin yükünün büyüklüğünü ({=abs(ql)} μC) kuvvet bağıntısında kullanır.", "Uses the magnitude of L's charge ({=abs(ql)} μC) in the force formula.", "Verwendet den Betrag der Ladung von L ({=abs(ql)} μC) in der Kraftformel.") }],
            solution: T("F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(ql)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(ql)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N", "F = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {=abs(ql)}·10<sup>−6</sup> / ({=d/100})² = {F1:2} N"),
          },
          {
            kind: "number", points: 3, unit: "N", answer: "F2", decimals: 2,
            text: T("Dokunmadan sonra, aynı uzaklıkta küreler arasındaki elektriksel kuvvetin büyüklüğü kaç N'dur?", "After the contact, at the same distance, what is the magnitude of the electric force between the spheres in N?", "Wie groß ist die elektrische Kraft zwischen den Kugeln nach der Berührung im gleichen Abstand in N?"),
            solution: T("F' = 9·10<sup>9</sup> · ({qs}·10<sup>−6</sup>)² / ({=d/100})² = {F2:2} N", "F' = 9·10<sup>9</sup> · ({qs}·10<sup>−6</sup>)² / ({=d/100})² = {F2:2} N", "F' = 9·10<sup>9</sup> · ({qs}·10<sup>−6</sup>)² / ({=d/100})² = {F2:2} N"),
          },
          {
            kind: "select", points: 1,
            text: T("Dokunmadan sonraki kuvvetin büyüklüğü, dokunmadan önceki kuvvete göre nasıl değişmiştir?", "Compared with the force before the contact, how has the magnitude of the force changed?", "Wie hat sich der Betrag der Kraft gegenüber der Kraft vor der Berührung verändert?"),
            change: { before: "F1", after: "F2" },
            solution: T("Önce {F1:2} N, sonra {F2:2} N: kuvvet {if:F2 > F1|artmıştır|azalmıştır}.", "Before {F1:2} N, after {F2:2} N: the force has {if:F2 > F1|increased|decreased}.", "Vorher {F1:2} N, nachher {F2:2} N: Die Kraft hat {if:F2 > F1|zugenommen|abgenommen}."),
          },
          {
            kind: "text",
            text: T("L küresinin yükünü yalnızca dokunmadan sonraki ölçümden nasıl bulabildiğinizi, hangi ilkelere dayandığınızı belirterek açıklayınız.", "Explain how you could find the charge of sphere L from the post-contact measurement alone, stating the principles you rely on.", "Erkläre, wie du die Ladung der Kugel L allein aus der Messung nach der Berührung bestimmen konntest, und nenne die Prinzipien, auf die du dich stützt."),
            model: T(
              "Özdeş iletken küreler dokunduğunda toplam yükü eşit paylaşır, bu yüzden dokunma sonrası yük her kürede q' = {qs} μC'dir. Yük korunduğundan dokunmadan önceki toplam yük de sonraki toplama eşittir: q<sub>K</sub> + q<sub>L</sub> = 2q' = {=2*qs} μC. q<sub>K</sub> = {q1} μC bilindiğine göre q<sub>L</sub> = {=2*qs} − {q1} = {ql} μC bulunur; işaret sonuçtan gelir.",
              "When identical conducting spheres touch they share the total charge equally, so after the contact each carries q' = {qs} μC. Because charge is conserved, the total charge before the contact equals the total after: q<sub>K</sub> + q<sub>L</sub> = 2q' = {=2*qs} μC. With q<sub>K</sub> = {q1} μC known, q<sub>L</sub> = {=2*qs} − {q1} = {ql} μC; the sign follows from the result.",
              "Berühren sich gleiche leitende Kugeln, teilen sie die Gesamtladung gleichmäßig, daher trägt nach der Berührung jede q' = {qs} μC. Da die Ladung erhalten bleibt, ist die Gesamtladung vorher gleich der nachher: q<sub>K</sub> + q<sub>L</sub> = 2q' = {=2*qs} μC. Mit bekanntem q<sub>K</sub> = {q1} μC ergibt sich q<sub>L</sub> = {=2*qs} − {q1} = {ql} μC; das Vorzeichen folgt aus dem Ergebnis.",
            ),
            rubric: [
              { points: 1, text: T("Özdeş kürelerin yükü eşit paylaştığını belirtir.", "States that identical spheres share the charge equally.", "Gibt an, dass gleiche Kugeln die Ladung gleichmäßig teilen.") },
              { points: 1, text: T("Yük korunumunu kullanarak q<sub>K</sub> + q<sub>L</sub> = 2q' yazar.", "Uses conservation of charge to write q<sub>K</sub> + q<sub>L</sub> = 2q'.", "Schreibt mit der Ladungserhaltung q<sub>K</sub> + q<sub>L</sub> = 2q'.") },
              { points: 1, text: T("q<sub>L</sub>'yi işaretiyle ({ql} μC) bulur.", "Finds q<sub>L</sub> with its sign ({ql} μC).", "Bestimmt q<sub>L</sub> mit Vorzeichen ({ql} μC).") },
            ],
          },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  const tgt = "{if:pos == 0|L|M}", oth = "{if:pos == 0|M|L}";
  QB.solve({
    "fiz11-coulomb-dogrusal-bileske": {
      tr: [
        "Birimler: 1 μC = 10<sup>−6</sup> C, 1 cm = 10<sup>−2</sup> m. F = k·|q<sub>1</sub>·q<sub>2</sub>| / r² ifadesinde q μC, r cm alınırsa F = 90 · |q<sub>1</sub>·q<sub>2</sub>| / r² N olur (9·10<sup>9</sup> · 10<sup>−12</sup> / 10<sup>−4</sup> = 90).",
        `K'nin ${tgt} yüküne uyguladığı kuvvet (uzaklık {rK} cm): F<sub>1</sub> = 90 · {=abs(qK)} · {=abs(qT)} / {rK}² = {F1:2} N. Yükler {if:qK * qT > 0|aynı işaretli: itme|zıt işaretli: çekme}; kuvvet {if:sK > 0|sağa|sola} doğrudur.`,
        `${oth} yükünün ${tgt} yüküne uyguladığı kuvvet (uzaklık {b} cm): F<sub>2</sub> = 90 · {=abs(qO)} · {=abs(qT)} / {b}² = {F2:2} N. Yükler {if:qO * qT > 0|aynı işaretli: itme|zıt işaretli: çekme}; kuvvet {if:sO > 0|sağa|sola} doğrudur.`,
        "Kuvvetler {if:sK == sO|aynı yönde olduğundan toplanır: F<sub>net</sub> = {F1:2} + {F2:2}|zıt yönde olduğundan çıkarılır: F<sub>net</sub> = {=max(F1, F2):2} − {=min(F1, F2):2}} = {F:2} N ({if:Fx > 0|sağa|sola} doğru).",
        `Sağlama: Bir yük hesaba katılmasa sonuç {F1:2} N ya da {F2:2} N çıkardı; yönleri karıştırmak {d1:2} N verir. (Uzaklıkları ölçerken ${tgt} yükünü başlangıç al.)`,
      ],
      en: [
        "Units: 1 μC = 10<sup>−6</sup> C, 1 cm = 10<sup>−2</sup> m. With q in μC and r in cm, F = k·|q<sub>1</sub>·q<sub>2</sub>| / r² becomes F = 90 · |q<sub>1</sub>·q<sub>2</sub>| / r² N (9·10<sup>9</sup> · 10<sup>−12</sup> / 10<sup>−4</sup> = 90).",
        `Force of K on ${tgt} (distance {rK} cm): F<sub>1</sub> = 90 · {=abs(qK)} · {=abs(qT)} / {rK}² = {F1:2} N. The charges have {if:qK * qT > 0|the same sign: repulsion|opposite signs: attraction}; the force points to the {if:sK > 0|right|left}.`,
        `Force of ${oth} on ${tgt} (distance {b} cm): F<sub>2</sub> = 90 · {=abs(qO)} · {=abs(qT)} / {b}² = {F2:2} N. The charges have {if:qO * qT > 0|the same sign: repulsion|opposite signs: attraction}; the force points to the {if:sO > 0|right|left}.`,
        "The forces {if:sK == sO|point the same way, so they add: F<sub>net</sub> = {F1:2} + {F2:2}|point opposite ways, so they subtract: F<sub>net</sub> = {=max(F1, F2):2} − {=min(F1, F2):2}} = {F:2} N (to the {if:Fx > 0|right|left}).",
        `Check: ignoring one charge would give {F1:2} N or {F2:2} N; mixing up the directions gives {d1:2} N. (Measure the distances from ${tgt}.)`,
      ],
      de: [
        "Einheiten: 1 μC = 10<sup>−6</sup> C, 1 cm = 10<sup>−2</sup> m. Mit q in μC und r in cm wird F = k·|q<sub>1</sub>·q<sub>2</sub>| / r² zu F = 90 · |q<sub>1</sub>·q<sub>2</sub>| / r² N (9·10<sup>9</sup> · 10<sup>−12</sup> / 10<sup>−4</sup> = 90).",
        `Kraft von K auf ${tgt} (Abstand {rK} cm): F<sub>1</sub> = 90 · {=abs(qK)} · {=abs(qT)} / {rK}² = {F1:2} N. Die Ladungen sind {if:qK * qT > 0|gleichnamig: Abstoßung|ungleichnamig: Anziehung}; die Kraft zeigt nach {if:sK > 0|rechts|links}.`,
        `Kraft von ${oth} auf ${tgt} (Abstand {b} cm): F<sub>2</sub> = 90 · {=abs(qO)} · {=abs(qT)} / {b}² = {F2:2} N. Die Ladungen sind {if:qO * qT > 0|gleichnamig: Abstoßung|ungleichnamig: Anziehung}; die Kraft zeigt nach {if:sO > 0|rechts|links}.`,
        "Die Kräfte {if:sK == sO|zeigen in dieselbe Richtung und werden addiert: F<sub>res</sub> = {F1:2} + {F2:2}|zeigen entgegengesetzt und werden subtrahiert: F<sub>res</sub> = {=max(F1, F2):2} − {=min(F1, F2):2}} = {F:2} N (nach {if:Fx > 0|rechts|links}).",
        `Probe: Ohne eine der Ladungen ergäbe sich {F1:2} N oder {F2:2} N; vertauschte Richtungen ergeben {d1:2} N. (Abstände von ${tgt} aus messen.)`,
      ],
    },
    "fiz11-coulomb-ip-denge": {
      tr: [
        "Elektriksel kuvvet (yatay): F = k·q<sub>K</sub>·q<sub>L</sub> / d² = 9·10<sup>9</sup> · {qK}·10<sup>−6</sup> · {qL}·10<sup>−6</sup> / ({=d/100})² = {F:4} N. Yükler {if:att == 0|aynı işaretli olduğundan L, K'den itilir|zıt işaretli olduğundan L, K'ye doğru çekilir}.",
        "L'ye üç kuvvet etki eder: ağırlık m·g (düşey aşağı), elektriksel kuvvet F (yatay) ve ip gerilmesi T (ip doğrultusunda). Denge: yatayda T·sin {ang}° = F, düşeyde T·cos {ang}° = m·g.",
        "İki denklemi oranla: tan {ang}° = F / (m·g) → m·g = F / tan {ang}° = {F:4} / {tn:4} = {=F/tn:4} N. (tan {ang}° = sin / cos = {sn} / {cs})",
        "m = {=F/tn:4} / 10 = {=F/tn/10:4} kg = {m} g. (İp gerilmesi T = F / sin {ang}° = {T:4} N.)",
        "Sık hatalar: tan'ı ters kullanmak ({d1:0} g), m·g'yi ip gerilmesine eşit sanmak ({d2:0} g), açıyı hiç hesaba katmamak ({d4:0} g).",
      ],
      en: [
        "Electric force (horizontal): F = k·q<sub>K</sub>·q<sub>L</sub> / d² = 9·10<sup>9</sup> · {qK}·10<sup>−6</sup> · {qL}·10<sup>−6</sup> / ({=d/100})² = {F:4} N. The charges {if:att == 0|have the same sign, so L is pushed away from K|have opposite signs, so L is pulled towards K}.",
        "Three forces act on L: its weight m·g (vertically down), the electric force F (horizontal) and the tension T (along the thread). Equilibrium: horizontally T·sin {ang}° = F, vertically T·cos {ang}° = m·g.",
        "Divide the equations: tan {ang}° = F / (m·g) → m·g = F / tan {ang}° = {F:4} / {tn:4} = {=F/tn:4} N. (tan {ang}° = sin / cos = {sn} / {cs})",
        "m = {=F/tn:4} / 10 = {=F/tn/10:4} kg = {m} g. (Tension T = F / sin {ang}° = {T:4} N.)",
        "Common mistakes: using tan the wrong way round ({d1:0} g), setting m·g equal to the tension ({d2:0} g), ignoring the angle ({d4:0} g).",
      ],
      de: [
        "Elektrische Kraft (waagerecht): F = k·q<sub>K</sub>·q<sub>L</sub> / d² = 9·10<sup>9</sup> · {qK}·10<sup>−6</sup> · {qL}·10<sup>−6</sup> / ({=d/100})² = {F:4} N. Die Ladungen sind {if:att == 0|gleichnamig, L wird von K abgestoßen|ungleichnamig, L wird zu K hingezogen}.",
        "Auf L wirken drei Kräfte: die Gewichtskraft m·g (senkrecht nach unten), die elektrische Kraft F (waagerecht) und die Fadenkraft T (längs des Fadens). Gleichgewicht: waagerecht T·sin {ang}° = F, senkrecht T·cos {ang}° = m·g.",
        "Gleichungen dividieren: tan {ang}° = F / (m·g) → m·g = F / tan {ang}° = {F:4} / {tn:4} = {=F/tn:4} N. (tan {ang}° = sin / cos = {sn} / {cs})",
        "m = {=F/tn:4} / 10 = {=F/tn/10:4} kg = {m} g. (Fadenkraft T = F / sin {ang}° = {T:4} N.)",
        "Häufige Fehler: tan verkehrt herum verwenden ({d1:0} g), m·g gleich der Fadenkraft setzen ({d2:0} g), den Winkel nicht beachten ({d4:0} g).",
      ],
    },
    "fiz10-elektroskop-topraklama-yargi": {
      tr: [
        "Çubuk yaklaşınca (etki ile elektriklenme) {if:r == 0|(+) çubuk elektronları topuza çeker: topuz (−), yapraklar (+) olur|(−) çubuk elektronları iter: topuz (+), yapraklar (−) olur}; yapraklar açılır.",
        "Toprak bağlantısı kurulunca (parmak ya da tel) elektroskop topraklanır. {if:r == 0|(+) çubuğun çektiği elektronlar topraktan elektroskoba geçer|(−) çubuğun ittiği elektronlar elektroskoptan toprağa geçer}; yaprakların yükü nötrlenir ve yapraklar kapanır. Katılarda yer değiştiren yük elektrondur, proton geçmez. → I. yargının doğru biçimi: elektron {if:r == 0|topraktan elektroskoba|elektroskoptan toprağa} geçer.",
        "{if:o == 0|Toprak bağlantısı çubuk henüz yakındayken kesilir; elektroskopta {if:r == 0|fazla elektron kalır|elektron eksiği kalır}. Çubuk sonra uzaklaştırılınca bu yük her yere dağılır: elektroskop çubuğa zıt, {if:r == 0|(−)|(+)} yüklenir ve yapraklar açılır.|Çubuk, toprak bağlantısı sürerken uzaklaştırılır; etki ortadan kalkınca geçen elektronlar toprak bağlantısı üzerinden geri döner. Bağlantı kesildiğinde elektroskop yüksüzdür ve yapraklar kapalıdır.}",
        "Yapraklar: Toprak bağlantısı sürerken (çubuk yakındayken) yapraklar kapalıdır; bu, sıranın ne olduğuna bağlı değildir. Son durumda ise yapraklar {if:o == 0|açıktır: elektroskop yüklüdür ve aynı işaretli yüklenen yapraklar birbirini iter|kapalıdır: elektroskop yüksüzdür, yapraklarda yük yoktur}.",
      ],
      en: [
        "When the rod comes near (induction), {if:r == 0|the (+) rod attracts electrons to the knob: the knob becomes (−), the leaves (+)|the (−) rod repels electrons: the knob becomes (+), the leaves (−)}; the leaves spread apart.",
        "When the earth connection is made (finger or wire), the electroscope is earthed. {if:r == 0|Electrons attracted by the (+) rod flow from the earth to the electroscope|Electrons repelled by the (−) rod flow from the electroscope to the earth}; the leaves are neutralised and close. In solids the moving charges are electrons; protons do not move. → Correct form of statement I: electrons flow {if:r == 0|from the earth to the electroscope|from the electroscope to the earth}.",
        "{if:o == 0|The earth connection is broken while the rod is still near, so the electroscope keeps {if:r == 0|an excess of electrons|a shortage of electrons}. When the rod is then removed, this charge spreads out: the electroscope is charged opposite to the rod, {if:r == 0|(−)|(+)}, and the leaves spread apart.|The rod is removed while the earth connection is still there; without the induction the electrons flow back through the earth connection. When the connection is broken, the electroscope is uncharged and the leaves are closed.}",
        "Leaves: while the earth connection is there (with the rod nearby) the leaves are closed; this does not depend on the order. At the end the leaves are {if:o == 0|apart: the electroscope is charged and the like-charged leaves repel each other|closed: the electroscope is uncharged, so the leaves carry no charge}.",
      ],
      de: [
        "Beim Nähern des Stabes (Influenz) {if:r == 0|zieht der (+) Stab Elektronen zum Knopf: Der Knopf wird (−), die Blättchen (+)|stößt der (−) Stab Elektronen ab: Der Knopf wird (+), die Blättchen (−)}; die Blättchen spreizen sich.",
        "Mit der Erdverbindung (Finger oder Draht) ist das Elektroskop geerdet. {if:r == 0|Vom (+) Stab angezogene Elektronen fließen von der Erde zum Elektroskop|Vom (−) Stab abgestoßene Elektronen fließen vom Elektroskop zur Erde}; die Blättchen werden neutral und fallen zusammen. In Festkörpern bewegen sich Elektronen, keine Protonen. → Richtige Form von Aussage I: Elektronen fließen {if:r == 0|von der Erde zum Elektroskop|vom Elektroskop zur Erde}.",
        "{if:o == 0|Die Erdverbindung wird getrennt, solange der Stab noch in der Nähe ist, daher behält das Elektroskop {if:r == 0|einen Elektronenüberschuss|einen Elektronenmangel}. Wird danach der Stab entfernt, verteilt sich diese Ladung: Das Elektroskop ist entgegengesetzt zum Stab geladen, {if:r == 0|(−)|(+)}, und die Blättchen spreizen sich.|Der Stab wird entfernt, solange die Erdverbindung noch besteht; ohne Influenz fließen die Elektronen über die Erdverbindung zurück. Trennt man die Verbindung, ist das Elektroskop ungeladen und die Blättchen sind geschlossen.}",
        "Blättchen: Solange die Erdverbindung besteht (der Stab ist in der Nähe), sind die Blättchen geschlossen; das hängt nicht von der Reihenfolge ab. Am Ende sind die Blättchen {if:o == 0|gespreizt: Das Elektroskop ist geladen, die gleichnamig geladenen Blättchen stoßen sich ab|geschlossen: Das Elektroskop ist ungeladen, die Blättchen tragen keine Ladung}.",
      ],
    },
    "fiz10-kure-ardisik-yaricap-siralama": {
      tr: [
        "Dokunan iletken küreler, toplam yükü yarıçaplarıyla orantılı paylaşır (son durumda potansiyelleri eşittir: q / r aynı). Toplam yük her dokunmada korunur.",
        "1. dokunma (K–L): toplam {qK} + {qL} = {S1} μC; r<sub>K</sub> : r<sub>L</sub> = {rK} : {rL} → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
        "{if:seq == 0|2. dokunma (L–M): toplam {l1:2} + {qM} = {S2:2} μC; r<sub>L</sub> : r<sub>M</sub> = {rL} : {rM} → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K'nin yükü {fK:2} μC olarak kalır.|2. dokunma (K–M): toplam {k1:2} + {qM} = {S2:2} μC; r<sub>K</sub> : r<sub>M</sub> = {rK} : {rM} → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L'nin yükü {fL:2} μC olarak kalır.}",
        "Son yükler: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. Dikkat: sıralama yarıçap sıralamasıyla aynı değildir; her küre en son dokunduğu andaki paylaşıma göre yük taşır.",
      ],
      en: [
        "Conducting spheres in contact share the total charge in proportion to their radii (afterwards their potentials are equal: q / r is the same). The total charge is conserved at every contact.",
        "1st contact (K–L): total {qK} + {qL} = {S1} μC; r<sub>K</sub> : r<sub>L</sub> = {rK} : {rL} → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
        "{if:seq == 0|2nd contact (L–M): total {l1:2} + {qM} = {S2:2} μC; r<sub>L</sub> : r<sub>M</sub> = {rL} : {rM} → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K keeps {fK:2} μC.|2nd contact (K–M): total {k1:2} + {qM} = {S2:2} μC; r<sub>K</sub> : r<sub>M</sub> = {rK} : {rM} → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L keeps {fL:2} μC.}",
        "Final charges: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. Note: the order is not the order of the radii; each sphere carries the share from its last contact.",
      ],
      de: [
        "Leitende Kugeln, die sich berühren, teilen die Gesamtladung im Verhältnis ihrer Radien (danach sind ihre Potentiale gleich: q / r ist gleich). Bei jeder Berührung bleibt die Gesamtladung erhalten.",
        "1. Berührung (K–L): gesamt {qK} + {qL} = {S1} μC; r<sub>K</sub> : r<sub>L</sub> = {rK} : {rL} → q<sub>K</sub> = {S1} · {rK} / {=rK+rL} = {k1:2} μC, q<sub>L</sub> = {S1} · {rL} / {=rK+rL} = {l1:2} μC.",
        "{if:seq == 0|2. Berührung (L–M): gesamt {l1:2} + {qM} = {S2:2} μC; r<sub>L</sub> : r<sub>M</sub> = {rL} : {rM} → q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. K behält {fK:2} μC.|2. Berührung (K–M): gesamt {k1:2} + {qM} = {S2:2} μC; r<sub>K</sub> : r<sub>M</sub> = {rK} : {rM} → q<sub>K</sub> = {fK:2} μC, q<sub>M</sub> = {fM:2} μC. L behält {fL:2} μC.}",
        "Endladungen: q<sub>K</sub> = {fK:2} μC, q<sub>L</sub> = {fL:2} μC, q<sub>M</sub> = {fM:2} μC. Achtung: Die Reihenfolge ist nicht die der Radien; jede Kugel trägt den Anteil aus ihrer letzten Berührung.",
      ],
    },
  });
})();
