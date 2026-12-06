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
      {},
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
  });

  // ---------- 4) Farklı yarıçaplı kürelerin ardışık dokundurulması (sıralama) ----------
  const rk = ["rK", "rL", "rM"], fk = ["fK", "fL", "fM"], hk = ["hK", "hL", "hM"];
  const pairs = [[0, 1], [0, 2], [1, 2]];
  // Sonuç sıralaması; "büyük küre daha çok yük alır", "özdeş küre gibi yarı yarıya paylaşma" ve
  // "yalnız ilk dokunmayı hesaba katmak" yanılgılarının sıralamalarıyla aynı olmasın.
  const differs = (ref) => "(" + pairs.map(([i, j]) => `${cmp(fk[i], fk[j])} != ${cmp(ref[i], ref[j])}`).join(" or ") + ")";
  const gap = pairs.map(([i, j]) => `abs(${fk[i]} - ${fk[j]}) < 0.000001 or abs(${fk[i]} - ${fk[j]}) >= 1`);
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
