// FİZİK · Elektrostatik, elektrik akımı, optik, dalgalar
// Tüm sorular ve şekiller bu proje için özgün olarak yazılmıştır.
// level: 1 = kolay, 2 = orta, 3 = zor.
(function () {
  "use strict";

  const T = (tr, en, de) => ({ tr, en, de });

  const ohm = (f, name, key) => `${name} = ${f.$(key)} Ω`;

  // Seri devre: R1 ve R2 üstte, üreteç altta
  function seriesCircuit(v, f) {
    const s = f.svg(320, 175);
    s.add(
      f.resistor(40, 40, 160, 40, ohm(f, "R_1", "R1")),
      f.resistor(160, 40, 280, 40, ohm(f, "R_2", "R2")),
      f.line(40, 40, 40, 140), f.line(280, 40, 280, 140),
      f.battery(40, 140, 280, 140, f.$("V") + " V"),
    );
    return s;
  }

  // R1 seri, (R2 ∥ R3); withSwitch → R3 kolunda açık S anahtarı
  function mixedCircuit(v, f, withSwitch) {
    const s = f.svg(340, 210);
    s.add(
      f.resistor(30, 40, 170, 40, ohm(f, "R_1", "R1")),
      f.resistor(170, 40, 290, 40, ohm(f, "R_2", "R2")),
      f.line(170, 40, 170, 110), f.line(290, 40, 290, 170), f.line(30, 40, 30, 170),
      f.dot(170, 40), f.dot(290, 110),
      f.battery(30, 170, 290, 170, f.$("V") + " V"),
    );
    if (withSwitch) {
      const state = withSwitch === "closed"
        ? f.t({ tr: "S (kapalı)", en: "S (closed)", de: "S (geschlossen)" })
        : f.t({ tr: "S (açık)", en: "S (open)", de: "S (offen)" });
      s.add(withSwitch === "closed" ? f.switchClosed(170, 110, 215, state) : f.switchOpen(170, 110, 215, state));
      s.add(f.resistor(215, 110, 290, 110, ohm(f, "R_3", "R3")));
    } else s.add(f.resistor(170, 110, 290, 110, ohm(f, "R_3", "R3")));
    return s;
  }

  // --- Elektrostatik ---------------------------------------------------------------

  QB.add({
    id: "fiz-elektrostatik-dokunma",
    subject: "fizik",
    topic: "elektrostatik",
    grade: 10,
    level: 2,
    vars: {
      qK: { min: -12, max: 20, step: 4 },
      qL: { min: -12, max: 20, step: 4 },
      qM: { min: -12, max: 20, step: 4 },
      q: "((qK + qL) / 2 + qM) / 2",
    },
    where: ["q == round(q)", "qK != qL"],
    answer: "q",
    unit: "μC",
    distractors: ["(qK + qL + qM) / 3", "(qK + qL) / 2", "qM", "(qL + qM) / 2"],
    text: {
      tr: "Özdeş K, L, M iletken kürelerinin yükleri sırasıyla {qK} μC, {qL} μC ve {qM} μC'dir. Önce K ile L birbirine dokundurulup ayrılıyor, ardından L ile M dokundurulup ayrılıyor. Son durumda M küresinin yükü kaç μC olur?",
      en: "Identical conducting spheres K, L and M carry charges of {qK} μC, {qL} μC and {qM} μC. First K and L are touched together and separated, then L and M are touched together and separated. What is the final charge on sphere M in μC?",
      de: "Die gleichen leitenden Kugeln K, L und M tragen die Ladungen {qK} μC, {qL} μC und {qM} μC. Zuerst werden K und L in Kontakt gebracht und getrennt, danach L und M. Welche Ladung in μC trägt die Kugel M am Ende?",
    },
    figure: (v, f) => {
      const s = f.svg(340, 150);
      const sign = (x) => (x > 0 ? "+" : "") + f.n(x);
      [["K", v.qK, 70], ["L", v.qL, 170], ["M", v.qM, 270]].forEach(([n, q, x]) => {
        s.add(f.line(x, 98, x, 132, "thin"), f.line(x - 18, 132, x + 18, 132),
          f.circle(x, 66, 30), f.text(x, 66, sign(q) + " μC", { size: 12 }), f.text(x, 22, n));
      });
      return s;
    },
    // Kurgular: üç küre ardışık (özgün), iki küre tel ile (ters soru), dört küre zincir, nötr kürelerle bölüşme (nC), üç küre aynı anda
    scenarios: [
      {},
      { vars: { qK: { min: -8, max: 16, step: 4 }, q: { values: [-4, -2, 2, 4, 6, 8] }, qL: "2 * q - qK", d1: "q - qK", d2: "q + qK", d3: "2 * q + qK", d4: "(q + qK) / 2" },
        where: ["qL != qK", "qL >= -16", "qL <= 24", "qL != d1", "qL != d2", "qL != d3", "qL != d4", "d1 != d2", "d1 != d3", "d1 != d4", "d2 != d3", "d2 != d4", "d3 != d4", "d4 == round(d4)"],
        answer: "qL", unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan ayaklar üzerindeki özdeş K ve L iletken küreleri bir iletken telle birleştirilip bir süre sonra tel çıkarılıyor. K'nin ilk yükü {qK} μC, tel çıkarıldıktan sonra iki kürenin her birinin yükü {q} μC olduğuna göre L'nin ilk yükü kaç μC'dir?",
          "Identical conducting spheres K and L on insulating stands are joined by a conducting wire, and after a while the wire is removed. K initially carried {qK} μC, and after the wire is removed each sphere carries {q} μC. What was the initial charge of L in μC?",
          "Die gleichen leitenden Kugeln K und L auf isolierenden Ständern werden mit einem leitenden Draht verbunden; nach einer Weile wird der Draht entfernt. K trug anfangs {qK} μC, nach dem Entfernen des Drahtes trägt jede Kugel {q} μC. Welche Anfangsladung in μC hatte L?"),
        figure: (v, f) => {
          const s = f.svg(340, 178), sg = (x) => (x > 0 ? "+" : x < 0 ? "−" : ""), sign = (x) => (x > 0 ? "+" : "") + f.n(x);
          s.add(f.yukluKure(80, 60, 34, sg(v.qK), { et: "K", ayak: 28 }), f.yukluKure(260, 60, 34, "", { et: "L", ayak: 28 }),
            f.line(114, 60, 226, 60, "ln thick"), f.text(170, 44, f.t({ tr: "iletken tel", en: "conducting wire", de: "Leitungsdraht" }), { size: 11, cls: "mut" }),
            f.text(80, 138, sign(v.qK) + " μC"), f.text(260, 138, "?"),
            f.text(170, 164, f.t({ tr: "tel çıkarılınca her biri: ", en: "afterwards each: ", de: "danach je: " }) + sign(v.q) + " μC", { size: 12 }));
          return s;
        },
        steps: { tr: ["Özdeş iletken küreler tel ile birleşince toplam yük eşit paylaşılır; yük korunur: qK + qL = 2q.", "{qK} + qL = 2 · {q} = {=2*q} → qL = {=2*q} − ({qK}) = {qL} μC.", "Kontrol: ({qK} + {qL}) / 2 = {=(qK+qL)/2} = {q} μC ✓."],
          en: ["When identical conducting spheres are joined by a wire the total charge is shared equally; charge is conserved: qK + qL = 2q.", "{qK} + qL = 2 · {q} = {=2*q} → qL = {=2*q} − ({qK}) = {qL} μC.", "Check: ({qK} + {qL}) / 2 = {=(qK+qL)/2} = {q} μC ✓."],
          de: ["Werden gleiche leitende Kugeln mit einem Draht verbunden, teilt sich die Gesamtladung gleichmäßig auf; die Ladung bleibt erhalten: qK + qL = 2q.", "{qK} + qL = 2 · {q} = {=2*q} → qL = {=2*q} − ({qK}) = {qL} μC.", "Kontrolle: ({qK} + {qL}) / 2 = {=(qK+qL)/2} = {q} μC ✓."] } },
      { vars: { qA: { min: -16, max: 32, step: 8 }, qB: { min: -16, max: 32, step: 8 }, qC: { min: -16, max: 32, step: 8 }, qD: { min: -16, max: 32, step: 8 },
          ab: "(qA + qB) / 2", bc: "(ab + qC) / 2", q: "(bc + qD) / 2", d1: "(qA + qB + qC + qD) / 4", d2: "bc", d3: "(qC + qD) / 2", d4: "qD" },
        where: ["qA != qB", "bc == round(bc)", "q == round(q)", "q != d1", "q != d2", "q != d3", "q != d4", "d1 != d2", "d1 != d3", "d1 != d4", "d2 != d3", "d2 != d4", "d3 != d4", "d1 == round(d1)"],
        answer: "q", unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan ayaklar üzerindeki özdeş A, B, C, D iletken kürelerinin yükleri sırasıyla {qA} μC, {qB} μC, {qC} μC ve {qD} μC'dir. Önce A ile B, sonra B ile C, en son C ile D birbirine dokundurulup ayrılıyor. Son durumda D küresinin yükü kaç μC olur?",
          "The identical conducting spheres A, B, C and D on insulating stands carry charges of {qA} μC, {qB} μC, {qC} μC and {qD} μC respectively. First A and B are touched together and separated, then B and C, and finally C and D. What is the final charge on sphere D in μC?",
          "Die gleichen leitenden Kugeln A, B, C und D auf isolierenden Ständern tragen die Ladungen {qA} μC, {qB} μC, {qC} μC und {qD} μC. Zuerst werden A und B in Kontakt gebracht und getrennt, dann B und C, zuletzt C und D. Welche Ladung in μC trägt die Kugel D am Ende?"),
        figure: (v, f) => {
          const s = f.svg(340, 150), sg = (x) => (x > 0 ? "+" : x < 0 ? "−" : ""), sign = (x) => (x > 0 ? "+" : "") + f.n(x);
          [["A", v.qA, 45], ["B", v.qB, 135], ["C", v.qC, 225], ["D", v.qD, 315]].forEach(([n, q, x]) => s.add(f.yukluKure(x, 50, 22, sg(q), { et: n, ayak: 24, n: 6 }), f.text(x, 124, sign(q) + " μC", { size: 12 })));
          [["1", 90], ["2", 180], ["3", 270]].forEach(([k, x]) => s.add(f.text(x, 50, k, { cls: "acc", size: 13 })));
          s.add(f.text(170, 142, f.t({ tr: "temas sırası: 1 → 2 → 3", en: "order of contact: 1 → 2 → 3", de: "Reihenfolge der Berührung: 1 → 2 → 3" }), { size: 11, cls: "mut" }));
          return s;
        },
        steps: { tr: ["Özdeş iletken küreler dokununca toplam yük eşit paylaşılır. A–B: ({qA} + {qB}) / 2 = {ab} μC (B'nin yükü {ab} μC olur).", "B–C: ({ab} + {qC}) / 2 = {bc} μC (C'nin yükü {bc} μC olur).", "C–D: ({bc} + {qD}) / 2 = {q} μC.", "Son durumda D'nin yükü {q} μC'dir. (Dört yükün ortalaması olan {=(qA+qB+qC+qD)/4} μC, zincir sırası önemli olduğu için doğru değildir.)"],
          en: ["When identical conducting spheres touch, the total charge is shared equally. A–B: ({qA} + {qB}) / 2 = {ab} μC (B now has {ab} μC).", "B–C: ({ab} + {qC}) / 2 = {bc} μC (C now has {bc} μC).", "C–D: ({bc} + {qD}) / 2 = {q} μC.", "D finally carries {q} μC. (The mean of all four charges, {=(qA+qB+qC+qD)/4} μC, is wrong because the order of the chain matters.)"],
          de: ["Berühren sich gleiche leitende Kugeln, teilt sich die Gesamtladung gleichmäßig auf. A–B: ({qA} + {qB}) / 2 = {ab} μC (B hat nun {ab} μC).", "B–C: ({ab} + {qC}) / 2 = {bc} μC (C hat nun {bc} μC).", "C–D: ({bc} + {qD}) / 2 = {q} μC.", "D trägt am Ende {q} μC. (Der Mittelwert aller vier Ladungen, {=(qA+qB+qC+qD)/4} μC, ist falsch, weil die Reihenfolge der Kette zählt.)"] } },
      { vars: { qK: { values: [-192, -144, -96, -48, 48, 96, 144, 192] }, q: "qK / 4", d1: "qK / 8", d2: "qK / 2", d3: "qK / 3", d4: "qK / 6" },
        where: [],
        answer: "q", unit: "nC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan sapı olan, {qK} nC yüklü K iletken küresi, nötr ve özdeş L, M, N kürelerine sırasıyla dokundurulup her seferinde ayrılıyor. Buna göre M küresinin son yükü kaç nC'dir?",
          "A conducting sphere K with an insulating handle carries {qK} nC. It is touched in turn to the neutral, identical spheres L, M and N, and separated each time. What is the final charge on sphere M in nC?",
          "Eine leitende Kugel K mit isolierendem Griff trägt {qK} nC. Sie wird nacheinander an die ungeladenen, gleichen Kugeln L, M und N gehalten und jedes Mal getrennt. Welche Ladung in nC trägt die Kugel M am Ende?"),
        figure: (v, f) => {
          const s = f.svg(340, 190), sg = (x) => (x > 0 ? "+" : "−");
          s.add(f.arrow(150, 66, 96, 108, "thin"), f.arrow(170, 70, 170, 104, "thin"), f.arrow(190, 66, 244, 108, "thin"),
            f.yukluKure(170, 40, 28, sg(v.qK), { n: 8 }), f.text(224, 28, "K: " + (v.qK > 0 ? "+" : "") + f.n(v.qK) + " nC", { a: "start", size: 12 }),
            f.yukluKure(70, 130, 20, "", { ayak: 12 }), f.yukluKure(170, 130, 20, "", { ayak: 12 }), f.yukluKure(270, 130, 20, "", { ayak: 12 }),
            f.text(70, 130, "L"), f.text(170, 130, "M"), f.text(270, 130, "N"),
            f.text(118, 76, "1", { cls: "acc", size: 13 }), f.text(182, 88, "2", { cls: "acc", size: 13 }), f.text(222, 76, "3", { cls: "acc", size: 13 }),
            f.text(170, 180, f.t({ tr: "L, M, N nötr; temas sırası 1 → 2 → 3", en: "L, M, N neutral; order of contact 1 → 2 → 3", de: "L, M, N ungeladen; Reihenfolge 1 → 2 → 3" }), { size: 11, cls: "mut" }));
          return s;
        },
        steps: { tr: ["K ile L dokununca özdeş küreler yükü eşit paylaşır: her biri {qK} / 2 = {=qK/2} nC. (K'de {=qK/2} nC kalır.)", "K ile M dokununca: {=qK/2} / 2 = {q} nC. M'nin yükü {q} nC olur; K'de de {q} nC kalır.", "Son olarak K ile N dokunur; M'ye dokunulmadığı için M'nin yükü değişmez.", "M'nin son yükü {q} nC'dir. (N'nin yükü {=qK/8} nC olur.)"],
          en: ["When K touches L, identical spheres share the charge equally: each gets {qK} / 2 = {=qK/2} nC. (K keeps {=qK/2} nC.)", "When K touches M: {=qK/2} / 2 = {q} nC. M gets {q} nC and K keeps {q} nC.", "Finally K touches N; M is not touched again, so its charge does not change.", "The final charge of M is {q} nC. (N gets {=qK/8} nC.)"],
          de: ["Berührt K die Kugel L, teilen gleiche Kugeln die Ladung gleichmäßig: jede hat {qK} / 2 = {=qK/2} nC. (K behält {=qK/2} nC.)", "Berührt K die Kugel M: {=qK/2} / 2 = {q} nC. M erhält {q} nC, K behält {q} nC.", "Zuletzt berührt K die Kugel N; M wird nicht mehr berührt, ihre Ladung ändert sich nicht.", "M trägt am Ende {q} nC. (N erhält {=qK/8} nC.)"] } },
      { vars: { qK: { min: -12, max: 20, step: 4 }, qL: { min: -12, max: 20, step: 4 }, qM: { min: -12, max: 20, step: 4 }, q: "(qK + qL + qM) / 3", d1: "((qK + qL) / 2 + qM) / 2", d2: "qK + qL + qM", d3: "(qK + qL + qM) / 2", d4: "(qK + qL) / 2" },
        where: ["q == round(q)", "qK != qL", "qK != qM", "qL != qM", "q != d1", "q != d2", "q != d3", "q != d4", "d1 != d2", "d1 != d3", "d1 != d4", "d2 != d3", "d2 != d4", "d3 != d4", "d1 == round(d1)", "d3 == round(d3)", "d4 == round(d4)"],
        answer: "q", unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan ayaklar üzerindeki özdeş K, L, M iletken kürelerinin yükleri sırasıyla {qK} μC, {qL} μC ve {qM} μC'dir. Küreler üçü aynı anda birbirine değecek biçimde bir araya getirilip sonra ayrılıyor. Ayrıldıktan sonra her bir kürenin yükü kaç μC olur?",
          "The identical conducting spheres K, L and M on insulating stands carry charges of {qK} μC, {qL} μC and {qM} μC. The three spheres are brought together so that all touch each other at once, and are then separated. What is the charge on each sphere afterwards, in μC?",
          "Die gleichen leitenden Kugeln K, L und M auf isolierenden Ständern tragen die Ladungen {qK} μC, {qL} μC und {qM} μC. Die drei Kugeln werden so zusammengebracht, dass sich alle gleichzeitig berühren, und danach getrennt. Welche Ladung in μC trägt jede Kugel danach?"),
        figure: (v, f) => {
          const s = f.svg(340, 160), sg = (x) => (x > 0 ? "+" : x < 0 ? "−" : ""), sign = (x) => (x > 0 ? "+" : "") + f.n(x);
          s.add(f.yukluKure(129, 46, 24, sg(v.qK), { n: 6 }), f.yukluKure(177, 46, 24, sg(v.qL), { n: 6 }), f.yukluKure(153, 88, 24, sg(v.qM), { n: 6 }),
            f.text(97, 46, "K: " + sign(v.qK) + " μC", { a: "end", size: 12 }), f.text(209, 46, "L: " + sign(v.qL) + " μC", { a: "start", size: 12 }), f.text(153, 128, "M: " + sign(v.qM) + " μC", { size: 12 }),
            f.text(153, 148, f.t({ tr: "üçü aynı anda temas", en: "all three touch at once", de: "alle drei berühren sich gleichzeitig" }), { size: 11, cls: "mut" }));
          return s;
        },
        steps: { tr: ["Üç özdeş iletken küre aynı anda temas edince toplam yük üçe eşit bölüşülür; yük korunur.", "Toplam yük: {qK} + {qL} + {qM} = {=qK+qL+qM} μC.", "Her bir kürenin yükü: {=qK+qL+qM} / 3 = {q} μC.", "(İkişer ikişer ardışık dokunma bu sonucu vermezdi: ardışık ortalama {d1} μC bulunurdu.)"],
          en: ["When three identical conducting spheres touch at once, the total charge is divided equally among them; charge is conserved.", "Total charge: {qK} + {qL} + {qM} = {=qK+qL+qM} μC.", "Charge on each sphere: {=qK+qL+qM} / 3 = {q} μC.", "(Touching them pair by pair in sequence would not give this: the sequential average would be {d1} μC.)"],
          de: ["Berühren sich drei gleiche leitende Kugeln gleichzeitig, teilt sich die Gesamtladung gleichmäßig auf drei auf; die Ladung bleibt erhalten.", "Gesamtladung: {qK} + {qL} + {qM} = {=qK+qL+qM} μC.", "Ladung jeder Kugel: {=qK+qL+qM} / 3 = {q} μC.", "(Paarweise nacheinander ergäbe sich ein anderer Wert: der sequentielle Mittelwert wäre {d1} μC.)"] } },
    ],
  });

  // --- Elektrik akımı ----------------------------------------------------------------

  QB.add({
    id: "fiz-elektrik-paralel",
    subject: "fizik",
    topic: "elektrik",
    grade: 10,
    level: 2,
    vars: {
      V: { values: [12, 24, 36, 60] },
      R1: { values: [2, 3, 4, 6, 12] },
      R2: { values: [3, 4, 6, 12] },
    },
    where: ["V % R1 == 0", "V % R2 == 0", "R1 != R2"],
    answer: "V / R1 + V / R2",
    decimals: 2,
    unit: "A",
    distractors: ["V / (R1 + R2)", "V / R1", "V / R2", "2 * V / (R1 + R2)", "(V / R1 + V / R2) / 2"],
    text: {
      tr: "Şekildeki devrede R<sub>1</sub> = {R1} Ω ve R<sub>2</sub> = {R2} Ω'luk dirençler, gerilimi {V} V olan üretece paralel bağlanmıştır. Üreteçten çekilen akım kaç A'dir? (Üretecin iç direnci önemsizdir.)",
      en: "In the circuit shown, resistors R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω are connected in parallel to a {V} V source. What current in amperes is drawn from the source? (The internal resistance is negligible.)",
      de: "In der abgebildeten Schaltung sind die Widerstände R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω parallel an eine Spannungsquelle mit {V} V angeschlossen. Welcher Strom in Ampere wird der Quelle entnommen? (Der Innenwiderstand ist vernachlässigbar.)",
    },
    figure: (v, f) => {
      const s = f.svg(320, 200);
      s.add(
        f.resistor(40, 40, 280, 40, ohm(f, "R_1", "R1")),
        f.resistor(40, 100, 280, 100, ohm(f, "R_2", "R2")),
        f.line(40, 40, 40, 160), f.line(280, 40, 280, 160), f.dot(40, 100), f.dot(280, 100),
        f.battery(40, 160, 280, 160, f.$("V") + " V"),
      );
      return s;
    },
    // Kurgular: paralel bağlama (ortak gerilim, akımlar toplanır), farklı bağlam ve bilinmeyen.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["V / (R1 + R2)", "V / R1", "V / R2", "2 * V / (R1 + R2)"],
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: iki direnç, ana kol akımı (ana şablon)
      { // 2: ev tesisatı, üç cihaz paralel
        vars: { V: 220, R1: { values: [22, 44, 55] }, R2: { values: [110, 220] }, R3: { values: [440, 880] } },
        where: [],
        answer: "V / R1 + V / R2 + V / R3",
        decimals: 2,
        unit: "A",
        distractors: ["V / (R1 + R2 + R3)", "V / R1", "V / R1 + V / R2", "3 * V / (R1 + R2 + R3)", "V / R2 + V / R3"],
        text: {
          tr: "Bir evin {V} V'luk tesisatına dirençleri {R1} Ω olan bir tost makinesi, {R2} Ω olan bir masa lambası ve {R3} Ω olan bir şarj aleti aynı anda (paralel) bağlıdır. Bu cihazlar çalışırken ana hattan çekilen toplam akım kaç A'dir?",
          en: "A toaster ({R1} Ω), a desk lamp ({R2} Ω) and a charger ({R3} Ω) are connected at the same time (in parallel) to a {V} V household supply. What total current in amperes is drawn from the main line while they run?",
          de: "Ein Toaster ({R1} Ω), eine Schreibtischlampe ({R2} Ω) und ein Ladegerät ({R3} Ω) sind gleichzeitig (parallel) an das {V}-V-Hausnetz angeschlossen. Welcher Gesamtstrom in Ampere wird dabei der Hauptleitung entnommen?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 200);
          const nm = [[{ tr: "tost m.", en: "toaster", de: "Toaster" }, "R1"], [{ tr: "lamba", en: "lamp", de: "Lampe" }, "R2"], [{ tr: "şarj aleti", en: "charger", de: "Ladegerät" }, "R3"]];
          s.add(f.line(60, 30, 60, 170), f.line(300, 30, 300, 170));
          nm.forEach(([t, k], i) => { const y = 40 + i * 55; s.add(f.resistor(60, y, 300, y, f.t(t) + " · " + f.$(k) + " Ω"), f.dot(60, y), f.dot(300, y)); });
          s.add(f.line(20, 170, 60, 170), f.line(300, 170, 320, 170), f.rect(4, 160, 18, 20, "obj", 3), f.text(13, 192, f.$("V") + " V", { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Paralel bağlı her cihazın uçları arasındaki gerilim hattın gerilimidir: {V} V.", "I₁ = {V} / {R1} = {=V/R1:2} A, I₂ = {V} / {R2} = {=V/R2:2} A, I₃ = {V} / {R3} = {=V/R3:2} A.", "Ana hattaki akım kol akımlarının toplamıdır: I = {=V/R1:2} + {=V/R2:2} + {=V/R3:2} = {=V/R1+V/R2+V/R3:2} A."],
          en: ["Each device in parallel has the line voltage across it: {V} V.", "I₁ = {V} / {R1} = {=V/R1:2} A, I₂ = {V} / {R2} = {=V/R2:2} A, I₃ = {V} / {R3} = {=V/R3:2} A.", "The main-line current is the sum of the branch currents: I = {=V/R1:2} + {=V/R2:2} + {=V/R3:2} = {=V/R1+V/R2+V/R3:2} A."],
          de: ["An jedem parallel geschalteten Gerät liegt die Netzspannung: {V} V.", "I₁ = {V} / {R1} = {=V/R1:2} A, I₂ = {V} / {R2} = {=V/R2:2} A, I₃ = {V} / {R3} = {=V/R3:2} A.", "Der Strom in der Hauptleitung ist die Summe der Zweigströme: I = {=V/R1:2} + {=V/R2:2} + {=V/R3:2} = {=V/R1+V/R2+V/R3:2} A."],
        },
      },
      { // 3: kollardan birindeki ampermetre okuması
        vars: { R1: { values: [2, 3, 4, 6] }, R2: { values: [3, 4, 6, 8, 12] }, I1: { values: [1, 2, 3] }, V: "I1 * R1" },
        where: ["R1 != R2", "(V * 10) % R2 == 0"],
        answer: "I1 + V / R2",
        decimals: 1,
        unit: "A",
        distractors: ["V / R2", "2 * I1", "V / (R1 + R2)", "I1 * R2 / R1 + I1", "I1 + V / (R1 + R2)"],
        text: {
          tr: "Şekildeki devrede R<sub>1</sub> = {R1} Ω ve R<sub>2</sub> = {R2} Ω'luk dirençler paralel bağlıdır. R<sub>1</sub>'in koluna bağlı ideal ampermetre {I1} A gösterdiğine göre üreteçten çekilen toplam akım kaç A'dir?",
          en: "In the circuit shown, resistors R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω are in parallel. An ideal ammeter in the branch of R<sub>1</sub> reads {I1} A. What total current in amperes is drawn from the source?",
          de: "In der abgebildeten Schaltung sind R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω parallel geschaltet. Ein ideales Amperemeter im Zweig von R<sub>1</sub> zeigt {I1} A. Welcher Gesamtstrom in Ampere wird der Quelle entnommen?",
        },
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.line(40, 40, 70, 40), f.ampermetre(82, 40), f.text(82, 16, f.$("I1") + " A", { cls: "mut" }), f.line(94, 40, 130, 40));
          s.add(f.resistor(130, 40, 280, 40, "R_1 = " + f.$("R1") + " Ω"), f.resistor(40, 100, 280, 100, "R_2 = " + f.$("R2") + " Ω"));
          s.add(f.line(40, 40, 40, 160), f.line(280, 40, 280, 160), f.dot(40, 100), f.dot(280, 100), f.battery(40, 160, 280, 160, ""));
          return s;
        },
        steps: {
          tr: ["R<sub>1</sub>'in gerilimi: V = I₁ · R₁ = {I1} · {R1} = {V} V.", "Paralel kollarda gerilim aynıdır; R<sub>2</sub>'nin uçlarında da {V} V vardır: I₂ = {V} / {R2} = {=V/R2:2} A.", "Toplam akım: I = I₁ + I₂ = {I1} + {=V/R2:2} = {=I1+V/R2:2} A."],
          en: ["Voltage across R<sub>1</sub>: V = I₁ · R₁ = {I1} · {R1} = {V} V.", "Parallel branches have the same voltage, so R<sub>2</sub> also has {V} V: I₂ = {V} / {R2} = {=V/R2:2} A.", "Total current: I = I₁ + I₂ = {I1} + {=V/R2:2} = {=I1+V/R2:2} A."],
          de: ["Spannung an R<sub>1</sub>: U = I₁ · R₁ = {I1} · {R1} = {V} V.", "Parallele Zweige haben dieselbe Spannung, an R<sub>2</sub> liegen also auch {V} V: I₂ = {V} / {R2} = {=V/R2:2} A.", "Gesamtstrom: I = I₁ + I₂ = {I1} + {=V/R2:2} = {=I1+V/R2:2} A."],
        },
      },
      { // 4: ana akımdan bilinmeyen direnç
        vars: { V: { values: [12, 24, 36] }, R1: { values: [3, 4, 6, 12] }, R2: { values: [2, 3, 4, 6, 8, 12] }, I: "V / R1 + V / R2" },
        where: ["R1 != R2", "V % R1 == 0", "V % R2 == 0", "R2 != V / I * 2", "R2 * 2 != R1"],
        answer: "R2",
        decimals: 1,
        unit: "Ω",
        distractors: ["V / I", "R1", "2 * R2", "R1 + R2", "V / (I + V / R1)"],
        text: {
          tr: "{V} V'luk bir üretece R<sub>1</sub> = {R1} Ω'luk direnç ile direnci bilinmeyen R<sub>2</sub> direnci paralel bağlanıyor. Üreteçten {I} A akım çekildiğine göre R<sub>2</sub> kaç Ω'dur? (Üretecin iç direnci önemsizdir.)",
          en: "A resistor R<sub>1</sub> = {R1} Ω and an unknown resistor R<sub>2</sub> are connected in parallel to a {V} V source. The source supplies {I} A. What is R<sub>2</sub> in ohms? (The internal resistance is negligible.)",
          de: "Ein Widerstand R<sub>1</sub> = {R1} Ω und ein unbekannter Widerstand R<sub>2</sub> sind parallel an eine Spannungsquelle mit {V} V angeschlossen. Die Quelle liefert {I} A. Wie groß ist R<sub>2</sub> in Ohm? (Der Innenwiderstand ist vernachlässigbar.)",
        },
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.resistor(80, 40, 280, 40, "R_1 = " + f.$("R1") + " Ω"), f.resistor(80, 100, 280, 100, "R_2 = ?"));
          s.add(f.line(80, 40, 80, 160), f.line(280, 40, 280, 160), f.dot(80, 100), f.dot(280, 100), f.battery(80, 160, 280, 160, f.$("V") + " V"));
          s.add(f.arrow(46, 140, 46, 80, "acc"), f.line(46, 160, 80, 160), f.line(46, 140, 46, 160), f.text(40, 70, f.$("I") + " A", { a: "start", cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Paralel kollarda gerilim aynıdır: her iki direncin uçlarında {V} V vardır.", "R<sub>1</sub>'den geçen akım: I₁ = {V} / {R1} = {=V/R1} A.", "Ana akım kol akımlarının toplamıdır: I₂ = I − I₁ = {I} − {=V/R1} = {=V/R2} A.", "R₂ = V / I₂ = {V} / {=V/R2} = {R2} Ω."],
          en: ["Parallel branches share the same voltage: {V} V across both resistors.", "Current through R<sub>1</sub>: I₁ = {V} / {R1} = {=V/R1} A.", "The main current is the sum of the branch currents: I₂ = I − I₁ = {I} − {=V/R1} = {=V/R2} A.", "R₂ = V / I₂ = {V} / {=V/R2} = {R2} Ω."],
          de: ["Parallele Zweige haben dieselbe Spannung: an beiden Widerständen liegen {V} V.", "Strom durch R<sub>1</sub>: I₁ = {V} / {R1} = {=V/R1} A.", "Der Gesamtstrom ist die Summe der Zweigströme: I₂ = I − I₁ = {I} − {=V/R1} = {=V/R2} A.", "R₂ = U / I₂ = {V} / {=V/R2} = {R2} Ω."],
        },
      },
      { // 5: otomobil aküsüne paralel özdeş lambalar, lamba direnci
        vars: { V: 12, n: { values: [2, 3, 4, 6] }, R: { values: [2, 3, 4, 6, 8, 12, 24] }, I: "n * V / R" },
        where: ["(I * 10) == round(I * 10)"],
        answer: "R",
        decimals: 1,
        unit: "Ω",
        distractors: ["V / I", "V * I / n", "V / (n * I)", "2 * R", "R / 2", "R + V / I", "3 * R"],
        text: {
          tr: "Bir otomobilin {V} V'luk aküsüne {n} özdeş lamba paralel bağlanmıştır. Lambaların hepsi yanarken aküden {I} A akım çekildiğine göre bir lambanın direnci kaç Ω'dur? (Akünün iç direnci önemsizdir.)",
          en: "{n} identical lamps are connected in parallel to a car's {V} V battery. With all lamps on, the battery supplies {I} A. What is the resistance of one lamp in ohms? (The battery's internal resistance is negligible.)",
          de: "An die {V}-V-Batterie eines Autos sind {n} gleiche Lampen parallel angeschlossen. Wenn alle leuchten, liefert die Batterie {I} A. Wie groß ist der Widerstand einer Lampe in Ohm? (Der Innenwiderstand der Batterie ist vernachlässigbar.)",
        },
        figure: (v, f) => {
          const s = f.svg(320, 170);
          const xs = [...Array(v.n)].map((_, i) => 100 + (i * 180) / Math.max(1, v.n - 1));
          s.add(f.line(60, 30, 280, 30), f.line(60, 130, 280, 130), f.line(60, 30, 60, 60), f.line(60, 100, 60, 130), f.box(40, 60, 40, 40, f.$("V") + " V"));
          xs.forEach((x) => s.add(f.line(x, 30, x, 66), f.ampul(x, 80, 13), f.line(x, 94, x, 130), f.dot(x, 30), f.dot(x, 130)));
          s.add(f.text(190, 152, f.$("n") + " × ?", { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Paralel bağlı her lambanın uçlarında akünün gerilimi vardır: {V} V.", "Lambalar özdeş olduğundan ana akım eşit paylaşılır: bir lambanın akımı {I} / {n} = {=I/n:2} A.", "R = V / I<sub>lamba</sub> = {V} / {=I/n:2} = {R} Ω."],
          en: ["Each lamp in parallel has the battery voltage across it: {V} V.", "The lamps are identical, so the current is shared equally: one lamp carries {I} / {n} = {=I/n:2} A.", "R = V / I<sub>lamp</sub> = {V} / {=I/n:2} = {R} Ω."],
          de: ["An jeder parallel geschalteten Lampe liegt die Batteriespannung: {V} V.", "Die Lampen sind gleich, der Strom teilt sich gleichmäßig: eine Lampe führt {I} / {n} = {=I/n:2} A.", "R = U / I<sub>Lampe</sub> = {V} / {=I/n:2} = {R} Ω."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-elektrik-karisik",
    subject: "fizik",
    topic: "elektrik",
    grade: 10,
    level: 3,
    vars: {
      s: { values: [1, 2, 3, 4, 5, 6, 7, 8] },
      R2: "pick(s, 3, 4, 6, 10, 12, 6, 20, 4)",
      R3: "pick(s, 6, 12, 12, 15, 12, 6, 30, 4)",
      Rp: "R2 * R3 / (R2 + R3)",
      R1: { min: 1, max: 10 },
      I: { values: [1, 2, 3] },
      V: "I * (R1 + Rp)",
    },
    where: "R1 != Rp",
    answer: "I * Rp",
    decimals: 1,
    unit: "V",
    distractors: ["V", "I * R1", "V / 2", "I * R3", "I * R2", "I * Rp / 2", "2 * I * Rp", "V - I * Rp / 2", "I * (Rp + 1)"],
    text: {
      tr: "Şekildeki devrede üretecin gerilimi {V} V; R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω ve R<sub>3</sub> = {R3} Ω'dur. R<sub>3</sub> direncinin uçları arasındaki potansiyel farkı kaç V'tur? (Üretecin iç direnci önemsizdir.)",
      en: "In the circuit shown, the source voltage is {V} V, R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω and R<sub>3</sub> = {R3} Ω. What is the potential difference across R<sub>3</sub> in volts? (The internal resistance is negligible.)",
      de: "In der abgebildeten Schaltung beträgt die Quellenspannung {V} V, R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω und R<sub>3</sub> = {R3} Ω. Wie groß ist die Spannung an R<sub>3</sub> in Volt? (Der Innenwiderstand ist vernachlässigbar.)",
    },
    figure: (v, f) => mixedCircuit(v, f, false),
    // Kurgular: karışık (seri + paralel) devre; farklı bağlantı, ölçü aleti ve bilinmeyen.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["V", "I * R1", "V / 2", "I * R3"],
      where: undefined,
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: R1 seri (R2 ∥ R3), R3'ün gerilimi (ana şablon)
      { // 2: iki seri çift paralel; orta noktalar arasındaki voltmetre
        vars: { R1: { values: [2, 3, 4, 6] }, R2: { values: [2, 3, 4, 6] }, R3: { values: [2, 3, 4, 6] }, R4: { values: [2, 3, 4, 6] }, V: { values: [12, 24] },
          Va: "V * R2 / (R1 + R2)", Vb: "V * R4 / (R3 + R4)", U: "abs(Va - Vb)" },
        where: ["U > 0", "U * 10 == round(U * 10)", "R1 != R2 or R3 != R4", "U != V / 2", "U != Va", "U != Vb", "U != V / 4"],
        answer: "U",
        decimals: 1,
        unit: "V",
        distractors: ["Va", "Vb", "V / 2", "V - U", "Va + Vb", "2 * U", "U / 2", "V * R1 / (R1 + R2)", "V * R3 / (R3 + R4)", "3 * U"],
        text: {
          tr: "Şekildeki devrede R<sub>1</sub> = {R1} Ω ile R<sub>2</sub> = {R2} Ω seri, R<sub>3</sub> = {R3} Ω ile R<sub>4</sub> = {R4} Ω seri bağlanmış; bu iki kol {V} V'luk üretece paralel bağlanmıştır. K ve L noktaları arasına bağlanan ideal voltmetre kaç V gösterir? (Üretecin iç direnci önemsizdir.)",
          en: "In the circuit shown, R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω are in series, R<sub>3</sub> = {R3} Ω and R<sub>4</sub> = {R4} Ω are in series, and the two branches are connected in parallel to a {V} V source. What does an ideal voltmeter connected between points K and L read in volts? (The internal resistance is negligible.)",
          de: "In der abgebildeten Schaltung liegen R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω in Reihe sowie R<sub>3</sub> = {R3} Ω und R<sub>4</sub> = {R4} Ω in Reihe; beide Zweige sind parallel an eine Spannungsquelle mit {V} V angeschlossen. Was zeigt ein ideales Voltmeter zwischen den Punkten K und L in Volt an? (Der Innenwiderstand ist vernachlässigbar.)",
        },
        figure: (v, f) => {
          const s = f.svg(320, 238);
          s.add(f.resistor(40, 50, 160, 50, "R_1 = " + f.$("R1") + " Ω"), f.resistor(160, 50, 280, 50, "R_2 = " + f.$("R2") + " Ω"));
          s.add(f.resistor(40, 150, 160, 150, "R_3 = " + f.$("R3") + " Ω"), f.resistor(160, 150, 280, 150, "R_4 = " + f.$("R4") + " Ω"));
          s.add(f.line(40, 50, 40, 200), f.line(280, 50, 280, 200), f.dot(40, 150), f.dot(280, 150), f.battery(40, 200, 280, 200, f.$("V") + " V"));
          s.add(f.dot(160, 50), f.dot(160, 150), f.line(160, 50, 160, 88), f.voltmetre(160, 100), f.line(160, 112, 160, 150));
          s.add(f.text(172, 62, "K", { a: "start" }), f.text(172, 138, "L", { a: "start" }));
          return s;
        },
        steps: {
          tr: ["Her kolun uçlarında üretecin gerilimi ({V} V) vardır. Üretecin − ucunu (sağ) 0 V kabul edelim.", "Üst kol: I = {V} / ({R1} + {R2}) A; K'nin potansiyeli R<sub>2</sub>'nin gerilimidir: V<sub>K</sub> = {V} · {R2} / {=R1+R2} = {Va:2} V.", "Alt kol: V<sub>L</sub> = {V} · {R4} / {=R3+R4} = {Vb:2} V.", "Voltmetre potansiyel farkını ölçer: |V<sub>K</sub> − V<sub>L</sub>| = |{Va:2} − {Vb:2}| = {U:1} V."],
          en: ["Each branch has the source voltage ({V} V) across it. Take the − terminal (right) as 0 V.", "Upper branch: I = {V} / ({R1} + {R2}) A; the potential of K is the voltage across R<sub>2</sub>: V<sub>K</sub> = {V} · {R2} / {=R1+R2} = {Va:2} V.", "Lower branch: V<sub>L</sub> = {V} · {R4} / {=R3+R4} = {Vb:2} V.", "The voltmeter reads the potential difference: |V<sub>K</sub> − V<sub>L</sub>| = |{Va:2} − {Vb:2}| = {U:1} V."],
          de: ["An jedem Zweig liegt die Quellenspannung ({V} V). Der Minuspol (rechts) sei 0 V.", "Oberer Zweig: I = {V} / ({R1} + {R2}) A; das Potential von K ist die Spannung an R<sub>2</sub>: φ<sub>K</sub> = {V} · {R2} / {=R1+R2} = {Va:2} V.", "Unterer Zweig: φ<sub>L</sub> = {V} · {R4} / {=R3+R4} = {Vb:2} V.", "Das Voltmeter misst die Potentialdifferenz: |φ<sub>K</sub> − φ<sub>L</sub>| = |{Va:2} − {Vb:2}| = {U:1} V."],
        },
      },
      { // 3: iç dirençli üreteç, paralel iki lamba; uç gerilimi
        vars: { E: { values: [6, 9, 12] }, r: { values: [0.5, 1, 2] }, R1: { values: [3, 6, 12] }, R2: { values: [6, 12] }, Rp: "R1 * R2 / (R1 + R2)", U: "E * Rp / (Rp + r)" },
        where: ["R1 != R2", "U * 100 == round(U * 100)"],
        answer: "U",
        decimals: 2,
        unit: "V",
        distractors: ["E", "E * r / (Rp + r)", "E * R1 / (R1 + r)", "E * (R1 + R2) / (R1 + R2 + r)", "E * Rp / (Rp + 2 * r)"],
        text: {
          tr: "Emk'sı {E} V, iç direnci {r} Ω olan bir üretece dirençleri {R1} Ω ve {R2} Ω olan iki lamba paralel bağlanmıştır. Üretecin uçlarına bağlı ideal voltmetre kaç V gösterir?",
          en: "Two lamps with resistances {R1} Ω and {R2} Ω are connected in parallel to a source of emf {E} V and internal resistance {r} Ω. What does an ideal voltmeter across the source terminals read in volts?",
          de: "Zwei Lampen mit {R1} Ω und {R2} Ω sind parallel an eine Spannungsquelle mit der Quellenspannung {E} V und dem Innenwiderstand {r} Ω angeschlossen. Was zeigt ein ideales Voltmeter an den Klemmen der Quelle in Volt an?",
        },
        figure: (v, f) => {
          const s = f.svg(320, 240);
          s.add(f.resistor(40, 40, 280, 40, f.$("R1") + " Ω"), f.resistor(40, 100, 280, 100, f.$("R2") + " Ω"), f.dot(40, 100), f.dot(280, 100));
          s.add(f.line(40, 40, 40, 160), f.line(280, 40, 280, 160), f.battery(40, 160, 280, 160, "E = " + f.$("E") + " V, r = " + f.$("r") + " Ω"));
          s.add(f.dot(60, 160), f.dot(260, 160), f.line(60, 160, 60, 220), f.line(260, 160, 260, 220), f.line(60, 220, 148, 220), f.line(172, 220, 260, 220), f.voltmetre(160, 220));
          return s;
        },
        steps: {
          tr: ["Paralel lambaların eşdeğer direnci: R<sub>p</sub> = {R1} · {R2} / ({R1} + {R2}) = {Rp:2} Ω.", "İç direnç dış devreye seri gibidir: I = E / (R<sub>p</sub> + r) = {E} / ({Rp:2} + {r}) = {=E/(Rp+r):3} A.", "Voltmetre uç gerilimini gösterir: V = E − I · r = {E} − {=E/(Rp+r):3} · {r} = {U:2} V.", "Kontrol: V = I · R<sub>p</sub> = {=E/(Rp+r):3} · {Rp:2} = {U:2} V ✓."],
          en: ["Equivalent resistance of the parallel lamps: R<sub>p</sub> = {R1} · {R2} / ({R1} + {R2}) = {Rp:2} Ω.", "The internal resistance acts in series with the external circuit: I = E / (R<sub>p</sub> + r) = {E} / ({Rp:2} + {r}) = {=E/(Rp+r):3} A.", "The voltmeter shows the terminal voltage: V = E − I · r = {E} − {=E/(Rp+r):3} · {r} = {U:2} V.", "Check: V = I · R<sub>p</sub> = {=E/(Rp+r):3} · {Rp:2} = {U:2} V ✓."],
          de: ["Ersatzwiderstand der parallelen Lampen: R<sub>p</sub> = {R1} · {R2} / ({R1} + {R2}) = {Rp:2} Ω.", "Der Innenwiderstand liegt wie in Reihe zum äußeren Kreis: I = E / (R<sub>p</sub> + r) = {E} / ({Rp:2} + {r}) = {=E/(Rp+r):3} A.", "Das Voltmeter zeigt die Klemmenspannung: U = E − I · r = {E} − {=E/(Rp+r):3} · {r} = {U:2} V.", "Probe: U = I · R<sub>p</sub> = {=E/(Rp+r):3} · {Rp:2} = {U:2} V ✓."],
        },
      },
      { // 4: (R1 ∥ R2) seri R3; R1'in akımı
        vars: { R1: { values: [3, 6, 12] }, R2: { values: [6, 12] }, R3: { values: [2, 4, 6, 8] }, V: { values: [12, 18, 24, 36] },
          Rp: "R1 * R2 / (R1 + R2)", I: "V / (Rp + R3)", I1: "I * R2 / (R1 + R2)" },
        where: ["R1 != R2", "I1 * 100 == round(I1 * 100)"],
        answer: "I1",
        decimals: 2,
        unit: "A",
        distractors: ["I", "V / R1", "I * R1 / (R1 + R2)", "V / (R1 + R3)", "I / 2", "V / (R1 + R2 + R3)", "2 * I1"],
        text: {
          tr: "Şekildeki devrede R<sub>1</sub> = {R1} Ω ile R<sub>2</sub> = {R2} Ω paralel bağlı; bu grup R<sub>3</sub> = {R3} Ω ile seri olarak {V} V'luk üretece bağlanmıştır. R<sub>1</sub> direncinden geçen akım kaç A'dir? (Üretecin iç direnci önemsizdir.)",
          en: "In the circuit shown, R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω are in parallel, and this group is in series with R<sub>3</sub> = {R3} Ω across a {V} V source. What current in amperes flows through R<sub>1</sub>? (The internal resistance is negligible.)",
          de: "In der abgebildeten Schaltung sind R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω parallel geschaltet; diese Gruppe liegt mit R<sub>3</sub> = {R3} Ω in Reihe an {V} V. Welcher Strom in Ampere fließt durch R<sub>1</sub>? (Der Innenwiderstand ist vernachlässigbar.)",
        },
        figure: (v, f) => {
          const s = f.svg(330, 210);
          s.add(f.resistor(40, 40, 160, 40, "R_1 = " + f.$("R1") + " Ω"), f.resistor(40, 110, 160, 110, "R_2 = " + f.$("R2") + " Ω"));
          s.add(f.line(40, 40, 40, 170), f.line(160, 40, 160, 110), f.dot(40, 110), f.dot(160, 75), f.resistor(160, 75, 290, 75, "R_3 = " + f.$("R3") + " Ω"));
          s.add(f.line(290, 75, 290, 170), f.battery(40, 170, 290, 170, f.$("V") + " V"));
          return s;
        },
        steps: {
          tr: ["R<sub>1</sub> ∥ R<sub>2</sub>: R<sub>p</sub> = {R1} · {R2} / {=R1+R2} = {Rp:2} Ω.", "R<sub>eş</sub> = {Rp:2} + {R3} = {=Rp+R3:2} Ω; ana akım I = {V} / {=Rp+R3:2} = {I:3} A.", "Paralel grubun gerilimi: V<sub>p</sub> = I · R<sub>p</sub> = {=I*Rp:2} V.", "I₁ = V<sub>p</sub> / R₁ = {=I*Rp:2} / {R1} = {I1:2} A. (Akım, dirençle ters orantılı paylaşılır.)"],
          en: ["R<sub>1</sub> ∥ R<sub>2</sub>: R<sub>p</sub> = {R1} · {R2} / {=R1+R2} = {Rp:2} Ω.", "R<sub>eq</sub> = {Rp:2} + {R3} = {=Rp+R3:2} Ω; main current I = {V} / {=Rp+R3:2} = {I:3} A.", "Voltage across the parallel group: V<sub>p</sub> = I · R<sub>p</sub> = {=I*Rp:2} V.", "I₁ = V<sub>p</sub> / R₁ = {=I*Rp:2} / {R1} = {I1:2} A. (The current splits in inverse proportion to resistance.)"],
          de: ["R<sub>1</sub> ∥ R<sub>2</sub>: R<sub>p</sub> = {R1} · {R2} / {=R1+R2} = {Rp:2} Ω.", "R<sub>ges</sub> = {Rp:2} + {R3} = {=Rp+R3:2} Ω; Gesamtstrom I = {V} / {=Rp+R3:2} = {I:3} A.", "Spannung an der Parallelgruppe: U<sub>p</sub> = I · R<sub>p</sub> = {=I*Rp:2} V.", "I₁ = U<sub>p</sub> / R₁ = {=I*Rp:2} / {R1} = {I1:2} A. (Der Strom teilt sich umgekehrt proportional zu den Widerständen auf.)"],
        },
      },
      { // 5: voltmetre R1 üzerinde; paraleldeki bilinmeyen R3
        vars: { R1: { values: [2, 3, 4, 6] }, R2: { values: [4, 6, 12] }, R3: { values: [3, 4, 6, 12] }, V: { values: [12, 18, 24] },
          Rp: "R2 * R3 / (R2 + R3)", V1: "V * R1 / (R1 + Rp)" },
        where: ["R2 != R3", "V1 * 10 == round(V1 * 10)"],
        answer: "R3",
        decimals: 1,
        unit: "Ω",
        distractors: ["Rp", "R2", "R1", "V1 * R2 / (V - V1)", "R2 + R3", "2 * R3", "R3 / 2"],
        text: {
          tr: "Şekildeki devrede R<sub>1</sub> = {R1} Ω'luk direnç, R<sub>2</sub> = {R2} Ω ile direnci bilinmeyen R<sub>3</sub>'ün oluşturduğu paralel gruba seri bağlıdır. Üretecin gerilimi {V} V, R<sub>1</sub>'in uçlarına bağlı ideal voltmetre {V1} V gösterdiğine göre R<sub>3</sub> kaç Ω'dur? (Üretecin iç direnci önemsizdir.)",
          en: "In the circuit shown, a resistor R<sub>1</sub> = {R1} Ω is in series with a parallel group formed by R<sub>2</sub> = {R2} Ω and an unknown R<sub>3</sub>. The source voltage is {V} V and an ideal voltmeter across R<sub>1</sub> reads {V1} V. What is R<sub>3</sub> in ohms? (The internal resistance is negligible.)",
          de: "In der abgebildeten Schaltung liegt R<sub>1</sub> = {R1} Ω in Reihe mit einer Parallelgruppe aus R<sub>2</sub> = {R2} Ω und einem unbekannten R<sub>3</sub>. Die Quellenspannung beträgt {V} V, ein ideales Voltmeter an R<sub>1</sub> zeigt {V1} V. Wie groß ist R<sub>3</sub> in Ohm? (Der Innenwiderstand ist vernachlässigbar.)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 240);
          s.add(f.resistor(30, 70, 170, 70, "R_1 = " + f.$("R1") + " Ω"), f.resistor(170, 70, 290, 70, "R_2 = " + f.$("R2") + " Ω"), f.resistor(170, 140, 290, 140, "R_3 = ?"));
          s.add(f.line(170, 70, 170, 140), f.line(290, 70, 290, 200), f.line(30, 70, 30, 200), f.dot(170, 70), f.dot(290, 140), f.battery(30, 200, 290, 200, f.$("V") + " V"));
          s.add(f.dot(45, 70), f.dot(155, 70), f.line(45, 70, 45, 22), f.line(155, 70, 155, 22), f.line(45, 22, 88, 22), f.line(112, 22, 155, 22), f.voltmetre(100, 22), f.text(130, 6, f.$("V1") + " V", { cls: "mut", a: "start" }));
          return s;
        },
        steps: {
          tr: ["R<sub>1</sub>'den geçen (ana kol) akım: I = {V1} / {R1} = {=V1/R1:3} A.", "Paralel grubun gerilimi: V<sub>p</sub> = {V} − {V1} = {=V-V1:1} V.", "R<sub>2</sub>'nin akımı: I₂ = {=V-V1:1} / {R2} = {=(V-V1)/R2:3} A; kalan akım R<sub>3</sub>'ten geçer: I₃ = {=V1/R1:3} − {=(V-V1)/R2:3} = {=V1/R1-(V-V1)/R2:3} A.", "R₃ = V<sub>p</sub> / I₃ = {=V-V1:1} / {=V1/R1-(V-V1)/R2:3} = {R3} Ω."],
          en: ["Current through R<sub>1</sub> (main current): I = {V1} / {R1} = {=V1/R1:3} A.", "Voltage across the parallel group: V<sub>p</sub> = {V} − {V1} = {=V-V1:1} V.", "Current in R<sub>2</sub>: I₂ = {=V-V1:1} / {R2} = {=(V-V1)/R2:3} A; the rest flows through R<sub>3</sub>: I₃ = {=V1/R1:3} − {=(V-V1)/R2:3} = {=V1/R1-(V-V1)/R2:3} A.", "R₃ = V<sub>p</sub> / I₃ = {=V-V1:1} / {=V1/R1-(V-V1)/R2:3} = {R3} Ω."],
          de: ["Strom durch R<sub>1</sub> (Gesamtstrom): I = {V1} / {R1} = {=V1/R1:3} A.", "Spannung an der Parallelgruppe: U<sub>p</sub> = {V} − {V1} = {=V-V1:1} V.", "Strom in R<sub>2</sub>: I₂ = {=V-V1:1} / {R2} = {=(V-V1)/R2:3} A; der Rest fließt durch R<sub>3</sub>: I₃ = {=V1/R1:3} − {=(V-V1)/R2:3} = {=V1/R1-(V-V1)/R2:3} A.", "R₃ = U<sub>p</sub> / I₃ = {=V-V1:1} / {=V1/R1-(V-V1)/R2:3} = {R3} Ω."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-elektrik-anahtar",
    subject: "fizik",
    topic: "elektrik",
    grade: 10,
    level: 3,
    vars: {
      R1: { min: 2, max: 10 },
      R2: { values: [4, 6, 8, 12] },
      R3: { values: [4, 6, 8, 12] },
      V: { values: [12, 24, 36] },
      closed: { values: [0, 1] },
      Iopen: "V / (R1 + R2)",
      Iclosed: "V / (R1 + R2 * R3 / (R2 + R3))",
      I2closed: "Iclosed * R3 / (R2 + R3)",
    },
    changes: [
      {
        label: { tr: "R<sub>1</sub>'in akımı", en: "Current in R<sub>1</sub>", de: "Strom in R<sub>1</sub>" },
        before: "if(closed, Iclosed, Iopen)",
        after: "if(closed, Iopen, Iclosed)",
      },
      {
        label: { tr: "R<sub>2</sub>'nin akımı", en: "Current in R<sub>2</sub>", de: "Strom in R<sub>2</sub>" },
        before: "if(closed, I2closed, Iopen)",
        after: "if(closed, Iopen, I2closed)",
      },
    ],
    text: {
      tr: "Şekildeki devrede S anahtarı diğer konumuna getirilirse (açıksa kapatılır, kapalıysa açılırsa) R<sub>1</sub> ve R<sub>2</sub> dirençlerinden geçen akımlar nasıl değişir? (Üretecin iç direnci önemsizdir.)",
      en: "In the circuit shown, switch S is moved to its other position (closed if it is open, opened if it is closed). How do the currents through R<sub>1</sub> and R<sub>2</sub> change? (The internal resistance is negligible.)",
      de: "In der abgebildeten Schaltung wird der Schalter S umgelegt (geschlossen, wenn er offen ist, und geöffnet, wenn er geschlossen ist). Wie ändern sich die Ströme durch R<sub>1</sub> und R<sub>2</sub>? (Der Innenwiderstand ist vernachlässigbar.)",
    },
    figure: (v, f) => mixedCircuit(v, f, v.closed ? "closed" : "open"),
    // Kurgular: devrede bir değişiklik (anahtar, ek lamba, sürgü) sonrası akım/gerilim/güç değişimi.
    scenarios: [
      {}, // 1: R3 kolundaki anahtar (ana şablon)
      { // 2: iç dirençli üretece paralel lamba eklenir / çıkarılır
        vars: { E: { values: [6, 9, 12] }, r: { values: [1, 2] }, R: { values: [4, 6, 8, 12] }, R2: { values: [4, 6, 12] }, add: { values: [0, 1] },
          Rp: "R * R2 / (R + R2)", Ia: "E / (R + r)", Ib: "E / (Rp + r)", Ua: "E * R / (R + r)", Ub: "E * Rp / (Rp + r)" },
        where: [],
        changes: [
          { label: { tr: "Üreteçten çekilen akım", en: "Current drawn from the source", de: "Der Quelle entnommener Strom" }, before: "if(add, Ia, Ib)", after: "if(add, Ib, Ia)" },
          { label: { tr: "K lambasının parlaklığı", en: "Brightness of lamp K", de: "Helligkeit der Lampe K" }, before: "if(add, Ua * Ua / R, Ub * Ub / R)", after: "if(add, Ub * Ub / R, Ua * Ua / R)" },
          { label: { tr: "Üretecin uçları arasındaki gerilim", en: "Voltage across the source terminals", de: "Klemmenspannung der Quelle" }, before: "if(add, Ua, Ub)", after: "if(add, Ub, Ua)" },
        ],
        text: {
          tr: "İç direnci önemsiz olmayan bir üretece K lambası bağlıdır{if:add|. K'ye paralel olarak ikinci bir L lambası bağlanırsa| ve K'ye paralel bir L lambası daha bağlıdır. L lambası devreden sökülürse} aşağıdaki niceliklerin her biri nasıl değişir? (Lamba dirençleri sabittir.)",
          en: "Lamp K is connected to a source whose internal resistance is not negligible{if:add|. If a second lamp L is connected in parallel with K,|, and a lamp L is connected in parallel with K. If lamp L is removed,} how does each of the following quantities change? (Lamp resistances are constant.)",
          de: "Eine Lampe K ist an eine Quelle mit nicht vernachlässigbarem Innenwiderstand angeschlossen{if:add|. Wird eine zweite Lampe L parallel zu K geschaltet,|, parallel zu K liegt eine Lampe L. Wird die Lampe L entfernt,} wie ändert sich jede der folgenden Größen? (Die Lampenwiderstände sind konstant.)",
        },
        figure: (v, f) => {
          const s = f.svg(320, 205);
          const lamp = (x, y, n) => f.ampul(x, y, 13) + f.text(x + 20, y, n, { a: "start" });
          s.add(f.line(60, 40, 260, 40), f.line(60, 40, 60, 150), f.line(260, 40, 260, 150), f.battery(60, 150, 260, 150, "E, r"));
          s.add(f.line(120, 40, 120, 77), lamp(120, 90, "K"), f.line(120, 103, 120, 120), f.line(120, 120, 60, 120), f.dot(60, 120), f.dot(120, 40));
          s.add(f.line(200, 40, 200, 77), lamp(200, 90, "L"), f.line(200, 103, 200, 120), f.line(200, 120, 260, 120), f.dot(200, 40), f.dot(260, 120));
          s.add(f.text(160, 196, v.add ? f.t({ tr: "(L sonradan eklenir)", en: "(L is added)", de: "(L wird ergänzt)" }) : f.t({ tr: "(L sökülür)", en: "(L is removed)", de: "(L wird entfernt)" }), { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["L eklenince dış direnç azalır: R<sub>dış</sub> = {R} Ω → {Rp:2} Ω (paralel bağlama eşdeğer direnci küçültür).", "Akım I = E / (R<sub>dış</sub> + r): yalnız K varken {Ia:2} A, K ve L birlikteyken {Ib:2} A.", "Uç gerilimi V = E − I · r: {Ua:2} V → {Ub:2} V. İç dirençte kaybolan gerilim artınca lambalara kalan gerilim azalır.", "K'nin gücü P = V² / R olduğundan, gerilimi azalınca K sönükleşir.", "{if:add|L eklendiği için: akım artar, K'nin parlaklığı azalır, uç gerilimi azalır.|L söküldüğü için tersi olur: akım azalır, K'nin parlaklığı artar, uç gerilimi artar.}"],
          en: ["Adding L lowers the external resistance: R<sub>ext</sub> = {R} Ω → {Rp:2} Ω (a parallel connection reduces the equivalent resistance).", "Current I = E / (R<sub>ext</sub> + r): with K alone {Ia:2} A, with K and L {Ib:2} A.", "Terminal voltage V = E − I · r: {Ua:2} V → {Ub:2} V. More voltage is lost in the internal resistance, so less is left for the lamps.", "K's power is P = V² / R, so K becomes dimmer when its voltage falls.", "{if:add|Since L is added: the current increases, K gets dimmer, the terminal voltage decreases.|Since L is removed, the opposite happens: the current decreases, K gets brighter, the terminal voltage increases.}"],
          de: ["Mit L sinkt der äußere Widerstand: R<sub>außen</sub> = {R} Ω → {Rp:2} Ω (Parallelschaltung verkleinert den Ersatzwiderstand).", "Strom I = E / (R<sub>außen</sub> + r): nur K {Ia:2} A, K und L {Ib:2} A.", "Klemmenspannung U = E − I · r: {Ua:2} V → {Ub:2} V. Am Innenwiderstand fällt mehr ab, für die Lampen bleibt weniger.", "Die Leistung von K ist P = U² / R; sinkt die Spannung, leuchtet K schwächer.", "{if:add|Da L ergänzt wird: Strom steigt, K wird dunkler, Klemmenspannung sinkt.|Da L entfernt wird, gilt das Gegenteil: Strom sinkt, K wird heller, Klemmenspannung steigt.}"],
        },
      },
      { // 3: seri iki lambadan birinin uçlarına bağlı anahtar (kısa devre)
        vars: { V: { values: [6, 9, 12, 24] }, R1: { values: [2, 4, 6, 8] }, R2: { values: [2, 4, 6, 8] }, closed: { values: [0, 1] },
          Io: "V / (R1 + R2)", Ic: "V / R1" },
        where: [],
        changes: [
          { label: { tr: "Devreden geçen akım", en: "Current in the circuit", de: "Strom im Stromkreis" }, before: "if(closed, Ic, Io)", after: "if(closed, Io, Ic)" },
          { label: { tr: "L<sub>1</sub>'in parlaklığı", en: "Brightness of L<sub>1</sub>", de: "Helligkeit von L<sub>1</sub>" }, before: "if(closed, Ic * Ic * R1, Io * Io * R1)", after: "if(closed, Io * Io * R1, Ic * Ic * R1)" },
          { label: { tr: "L<sub>2</sub>'nin parlaklığı", en: "Brightness of L<sub>2</sub>", de: "Helligkeit von L<sub>2</sub>" }, before: "if(closed, 0, Io * Io * R2)", after: "if(closed, Io * Io * R2, 0)" },
        ],
        text: {
          tr: "L<sub>1</sub> ve L<sub>2</sub> lambaları {V} V'luk üretece seri bağlıdır; S anahtarı L<sub>2</sub>'nin uçlarına bağlıdır ve şekilde {if:closed|kapalıdır|açıktır}. S {if:closed|açılırsa|kapatılırsa} aşağıdaki niceliklerin her biri nasıl değişir? (Lamba dirençleri sabit, üretecin iç direnci önemsiz.)",
          en: "Lamps L<sub>1</sub> and L<sub>2</sub> are in series with a {V} V source; switch S is connected across L<sub>2</sub> and is {if:closed|closed|open} in the figure. If S is {if:closed|opened|closed}, how does each of the following quantities change? (Constant lamp resistances, ideal source.)",
          de: "Die Lampen L<sub>1</sub> und L<sub>2</sub> liegen in Reihe an {V} V; der Schalter S ist parallel zu L<sub>2</sub> geschaltet und in der Abbildung {if:closed|geschlossen|offen}. Wie ändert sich jede der folgenden Größen, wenn S {if:closed|geöffnet|geschlossen} wird? (Konstante Lampenwiderstände, ideale Quelle.)",
        },
        figure: (v, f) => {
          const s = f.svg(320, 208);
          const lamp = (x, y, n) => f.ampul(x, y, 13) + f.text(x, y + 26, n);
          s.add(f.line(40, 90, 87, 90), lamp(100, 90, "L_1"), f.line(113, 90, 187, 90), lamp(200, 90, "L_2"), f.line(213, 90, 280, 90));
          s.add(f.dot(160, 90), f.dot(240, 90), f.line(160, 90, 160, 40), f.line(240, 90, 240, 40));
          s.add(v.closed ? f.switchClosed(160, 40, 240, "") : f.switchOpen(160, 40, 240, ""), f.text(200, 22, "S"));
          s.add(f.line(40, 90, 40, 170), f.line(280, 90, 280, 170), f.battery(40, 170, 280, 170, f.$("V") + " V"));
          return s;
        },
        steps: {
          tr: ["S açıkken lambalar seridir: I = {V} / ({R1} + {R2}) = {Io:2} A; her iki lamba da yanar.", "S kapalıyken L<sub>2</sub> kısa devre olur; akım dirençsiz anahtar yolunu seçer, L<sub>2</sub>'den akım geçmez ve söner. Devrede yalnız L<sub>1</sub> kalır: I = {V} / {R1} = {Ic:2} A.", "L<sub>1</sub>'in gücü P = I² · R₁: S açıkken {=Io*Io*R1:2} W, kapalıyken {=Ic*Ic*R1:2} W.", "{if:closed|S açılınca: akım azalır, L₁ sönükleşir (parlaklığı azalır), L₂ yanmaya başlar (parlaklığı artar).|S kapanınca: akım artar, L₁ parlaklaşır, L₂ söner (parlaklığı azalır).}"],
          en: ["With S open the lamps are in series: I = {V} / ({R1} + {R2}) = {Io:2} A; both lamps light.", "With S closed L<sub>2</sub> is short-circuited; the current takes the resistance-free switch path, no current flows in L<sub>2</sub> and it goes out. Only L<sub>1</sub> remains: I = {V} / {R1} = {Ic:2} A.", "Power of L<sub>1</sub>, P = I² · R₁: {=Io*Io*R1:2} W with S open, {=Ic*Ic*R1:2} W with S closed.", "{if:closed|Opening S: the current decreases, L₁ gets dimmer, L₂ lights up (brightness increases).|Closing S: the current increases, L₁ gets brighter, L₂ goes out (brightness decreases).}"],
          de: ["Bei offenem S liegen die Lampen in Reihe: I = {V} / ({R1} + {R2}) = {Io:2} A; beide leuchten.", "Bei geschlossenem S ist L<sub>2</sub> kurzgeschlossen; der Strom nimmt den widerstandslosen Weg über den Schalter, durch L<sub>2</sub> fließt nichts, sie erlischt. Es bleibt nur L<sub>1</sub>: I = {V} / {R1} = {Ic:2} A.", "Leistung von L<sub>1</sub>, P = I² · R₁: {=Io*Io*R1:2} W bei offenem, {=Ic*Ic*R1:2} W bei geschlossenem S.", "{if:closed|S öffnen: Strom sinkt, L₁ wird dunkler, L₂ leuchtet auf (Helligkeit steigt).|S schließen: Strom steigt, L₁ wird heller, L₂ erlischt (Helligkeit sinkt).}"],
        },
      },
      { // 4: lamba + reosta; sürgü kaydırılır
        vars: { V: { values: [6, 12, 24] }, RL: { values: [4, 6, 8] }, Ra: { values: [2, 4, 6, 8] }, dR: { values: [2, 4, 6] }, up: { values: [0, 1] },
          Rb: "if(up, Ra + dR, Ra - dR)", Ia: "V / (RL + Ra)", Ib: "V / (RL + Rb)" },
        where: ["Rb > 0"],
        changes: [
          { label: { tr: "Lambadan geçen akım", en: "Current through the lamp", de: "Strom durch die Lampe" }, before: "Ia", after: "Ib" },
          { label: { tr: "Lambanın uçları arasındaki gerilim", en: "Voltage across the lamp", de: "Spannung an der Lampe" }, before: "Ia * RL", after: "Ib * RL" },
          { label: { tr: "Reostanın uçları arasındaki gerilim", en: "Voltage across the rheostat", de: "Spannung am Schiebewiderstand" }, before: "Ia * Ra", after: "Ib * Rb" },
        ],
        text: {
          tr: "Bir lamba, sürgülü bir reosta ile seri olarak {V} V'luk üretece bağlıdır. Sürgü, reostanın devredeki direnci {Ra} Ω'dan {Rb} Ω'a {if:up|çıkacak|inecek} şekilde kaydırılırsa aşağıdaki niceliklerin her biri nasıl değişir? (Lamba direnci sabit, üretecin iç direnci önemsiz.)",
          en: "A lamp is connected in series with a sliding rheostat to a {V} V source. The slider is moved so that the rheostat's resistance in the circuit {if:up|rises|falls} from {Ra} Ω to {Rb} Ω. How does each of the following quantities change? (Constant lamp resistance, ideal source.)",
          de: "Eine Lampe ist mit einem Schiebewiderstand in Reihe an {V} V angeschlossen. Der Schieber wird so verschoben, dass der wirksame Widerstand von {Ra} Ω auf {Rb} Ω {if:up|steigt|sinkt}. Wie ändert sich jede der folgenden Größen? (Konstanter Lampenwiderstand, ideale Quelle.)",
        },
        figure: (v, f) => {
          const s = f.svg(320, 188);
          s.add(f.line(40, 60, 95, 60), f.ampul(110, 60, 15), f.line(125, 60, 170, 60));
          s.add(f.resistor(170, 60, 280, 60, ""), f.arrow(195, 90, 255, 32), f.arrow(v.up ? 200 : 250, 104, v.up ? 250 : 200, 104, "acc"), f.text(225, 122, f.t({ tr: "sürgü", en: "slider", de: "Schieber" }), { cls: "mut" }));
          s.add(f.line(40, 60, 40, 150), f.line(280, 60, 280, 150), f.battery(40, 150, 280, 150, f.$("V") + " V"));
          return s;
        },
        steps: {
          tr: ["Seri devrede akım: I = V / (R<sub>lamba</sub> + R<sub>reosta</sub>).", "Önce: I = {V} / ({RL} + {Ra}) = {Ia:2} A; sonra: I = {V} / ({RL} + {Rb}) = {Ib:2} A.", "Lambanın gerilimi I · R<sub>lamba</sub>: {=Ia*RL:2} V → {=Ib*RL:2} V.", "Reostanın gerilimi V − V<sub>lamba</sub>: {=V-Ia*RL:2} V → {=V-Ib*RL:2} V. Toplam {V} V sabit olduğundan biri artarken diğeri azalır.", "{if:up|Reosta direnci arttı: akım ve lamba gerilimi azalır, reosta gerilimi artar.|Reosta direnci azaldı: akım ve lamba gerilimi artar, reosta gerilimi azalır.}"],
          en: ["Series circuit current: I = V / (R<sub>lamp</sub> + R<sub>rheostat</sub>).", "Before: I = {V} / ({RL} + {Ra}) = {Ia:2} A; after: I = {V} / ({RL} + {Rb}) = {Ib:2} A.", "Lamp voltage I · R<sub>lamp</sub>: {=Ia*RL:2} V → {=Ib*RL:2} V.", "Rheostat voltage V − V<sub>lamp</sub>: {=V-Ia*RL:2} V → {=V-Ib*RL:2} V. The total {V} V is fixed, so when one rises the other falls.", "{if:up|The rheostat resistance rose: the current and the lamp voltage decrease, the rheostat voltage increases.|The rheostat resistance fell: the current and the lamp voltage increase, the rheostat voltage decreases.}"],
          de: ["Strom in der Reihenschaltung: I = U / (R<sub>Lampe</sub> + R<sub>Schieber</sub>).", "Vorher: I = {V} / ({RL} + {Ra}) = {Ia:2} A; nachher: I = {V} / ({RL} + {Rb}) = {Ib:2} A.", "Lampenspannung I · R<sub>Lampe</sub>: {=Ia*RL:2} V → {=Ib*RL:2} V.", "Spannung am Schieber U − U<sub>Lampe</sub>: {=V-Ia*RL:2} V → {=V-Ib*RL:2} V. Die Summe {V} V ist fest; steigt die eine, sinkt die andere.", "{if:up|Der Widerstand stieg: Strom und Lampenspannung sinken, die Spannung am Schieber steigt.|Der Widerstand sank: Strom und Lampenspannung steigen, die Spannung am Schieber sinkt.}"],
        },
      },
      { // 5: seri özdeş lamba dizisine lamba eklenir / çıkarılır
        vars: { V: { values: [12, 24, 36] }, R: { values: [2, 3, 4, 6] }, n: { values: [2, 3, 4] }, add: { values: [0, 1] },
          na: "if(add, n, n + 1)", nb: "if(add, n + 1, n)" },
        where: [],
        changes: [
          { label: { tr: "Bir lambanın parlaklığı", en: "Brightness of one lamp", de: "Helligkeit einer Lampe" }, before: "V * V / (na * na * R)", after: "V * V / (nb * nb * R)" },
          { label: { tr: "Devreden geçen akım", en: "Current in the circuit", de: "Strom im Stromkreis" }, before: "V / (na * R)", after: "V / (nb * R)" },
          { label: { tr: "Üretecin verdiği toplam güç", en: "Total power supplied by the source", de: "Von der Quelle abgegebene Gesamtleistung" }, before: "V * V / (na * R)", after: "V * V / (nb * R)" },
        ],
        text: {
          tr: "{V} V'luk bir üretece {na} özdeş lamba seri bağlıdır. Diziye {if:add|bir lamba daha seri eklenirse|bağlı lambalardan biri çıkarılıp uçları birleştirilirse} aşağıdaki niceliklerin her biri nasıl değişir? (Lamba dirençleri sabit, üretecin iç direnci önemsiz.)",
          en: "{na} identical lamps are connected in series to a {V} V source. If {if:add|one more lamp is added in series|one of the lamps is taken out and the gap is joined}, how does each of the following quantities change? (Constant lamp resistances, ideal source.)",
          de: "An eine Quelle mit {V} V sind {na} gleiche Lampen in Reihe angeschlossen. Wie ändert sich jede der folgenden Größen, wenn {if:add|eine weitere Lampe in Reihe ergänzt wird|eine Lampe herausgenommen und die Lücke überbrückt wird}? (Konstante Lampenwiderstände, ideale Quelle.)",
        },
        figure: (v, f) => {
          const s = f.svg(340, 178);
          const N = v.na, w = 240 / N;
          s.add(f.line(40, 60, 40, 140), f.line(300, 60, 300, 140), f.battery(40, 140, 300, 140, f.$("V") + " V"));
          for (let i = 0; i < N; i++) { const x = 50 + w * (i + 0.5); s.add(f.line(i ? 50 + w * i : 40, 60, x - 12, 60), f.ampul(x, 60, 12), f.line(x + 12, 60, i === N - 1 ? 300 : 50 + w * (i + 1), 60)); }
          return s;
        },
        steps: {
          tr: ["Seri dizide eşdeğer direnç n · R, akım I = V / (n · R) olur.", "Lamba sayısı {na} → {nb}: akım {=V/(na*R):2} A → {=V/(nb*R):2} A.", "Bir lambanın gücü P = I² · R = V² / (n² · R): {=V*V/(na*na*R):2} W → {=V*V/(nb*nb*R):2} W.", "Toplam güç P = V² / (n · R): {=V*V/(na*R):2} W → {=V*V/(nb*R):2} W.", "{if:add|Lamba eklenince direnç artar: üç nicelik de azalır.|Lamba çıkarılınca direnç azalır: üç nicelik de artar.}"],
          en: ["In a series string the equivalent resistance is n · R and the current is I = V / (n · R).", "Number of lamps {na} → {nb}: current {=V/(na*R):2} A → {=V/(nb*R):2} A.", "Power of one lamp P = I² · R = V² / (n² · R): {=V*V/(na*na*R):2} W → {=V*V/(nb*nb*R):2} W.", "Total power P = V² / (n · R): {=V*V/(na*R):2} W → {=V*V/(nb*R):2} W.", "{if:add|Adding a lamp increases the resistance: all three quantities decrease.|Removing a lamp decreases the resistance: all three quantities increase.}"],
          de: ["In einer Reihe ist der Ersatzwiderstand n · R und der Strom I = U / (n · R).", "Lampenzahl {na} → {nb}: Strom {=V/(na*R):2} A → {=V/(nb*R):2} A.", "Leistung einer Lampe P = I² · R = U² / (n² · R): {=V*V/(na*na*R):2} W → {=V*V/(nb*nb*R):2} W.", "Gesamtleistung P = U² / (n · R): {=V*V/(na*R):2} W → {=V*V/(nb*R):2} W.", "{if:add|Eine Lampe mehr erhöht den Widerstand: alle drei Größen sinken.|Eine Lampe weniger senkt den Widerstand: alle drei Größen steigen.}"],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-elektrik-seri-yargi",
    subject: "fizik",
    topic: "elektrik",
    grade: 10,
    level: 3,
    vars: {
      I: { values: [1, 2, 3] },
      R1: { min: 2, max: 10 },
      R2: { min: 2, max: 10 },
      V: "I * (R1 + R2)",
      s2: { values: [0, 1] },
      s3: { values: [0, 1] },
    },
    where: "R1 != R2",
    statements: [
      {
        text: {
          tr: "R<sub>1</sub>'in uçları arasındaki potansiyel farkı, R<sub>2</sub>'ninkinden büyüktür.",
          en: "The potential difference across R<sub>1</sub> is greater than that across R<sub>2</sub>.",
          de: "Die Spannung an R<sub>1</sub> ist größer als die an R<sub>2</sub>.",
        },
        truth: "R1 > R2",
      },
      {
        text: {
          tr: "Devreden geçen akım {=if(s2, I, V / R1):2} A'dir.",
          en: "The current in the circuit is {=if(s2, I, V / R1):2} A.",
          de: "Die Stromstärke im Stromkreis beträgt {=if(s2, I, V / R1):2} A.",
        },
        truth: "s2",
      },
      {
        text: {
          tr: "R<sub>2</sub>'de harcanan elektriksel güç {=if(s3, I * I * R2, I * I * R1)} W'tır.",
          en: "The electrical power dissipated in R<sub>2</sub> is {=if(s3, I * I * R2, I * I * R1)} W.",
          de: "Die in R<sub>2</sub> umgesetzte elektrische Leistung beträgt {=if(s3, I * I * R2, I * I * R1)} W.",
        },
        truth: "s3",
      },
    ],
    text: {
      tr: "R<sub>1</sub> = {R1} Ω ve R<sub>2</sub> = {R2} Ω'luk dirençler, gerilimi {V} V olan üretece şekildeki gibi seri bağlanmıştır. Buna göre,",
      en: "Resistors R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω are connected in series to a {V} V source, as shown.",
      de: "Die Widerstände R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω sind wie abgebildet in Reihe an eine Spannungsquelle mit {V} V angeschlossen.",
    },
    figure: seriesCircuit,
    // Kurgular: seri bağlamaya ilişkin yargılar; farklı devre ve ölçüm durumu.
    scenarios: [
      {}, // 1: iki direnç (ana şablon)
      { // 2: özdeş lambalardan oluşan seri dizi
        vars: { V: { values: [12, 24, 36] }, n: { values: [3, 4, 6] }, R: { values: [2, 3, 4] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: [],
        statements: [
          { text: { tr: "Her lambanın uçları arasındaki gerilim {=if(s1, V / n, V):2} V'tur.", en: "The voltage across each lamp is {=if(s1, V / n, V):2} V.", de: "An jeder Lampe liegt eine Spannung von {=if(s1, V / n, V):2} V." }, truth: "s1" },
          { text: { tr: "Lambalardan birinin teli koparsa diğer lambalar {if:s2|da söner|yanmaya devam eder}.", en: "If the filament of one lamp breaks, the other lamps {if:s2|go out too|stay lit}.", de: "Reißt der Glühdraht einer Lampe, {if:s2|erlöschen auch die anderen|leuchten die anderen weiter}." }, truth: "s2" },
          { text: { tr: "Dizinin harcadığı toplam güç {=if(s3, V * V / (n * R), V * V / R):2} W'tır.", en: "The total power used by the string is {=if(s3, V * V / (n * R), V * V / R):2} W.", de: "Die Gesamtleistung der Kette beträgt {=if(s3, V * V / (n * R), V * V / R):2} W." }, truth: "s3" },
        ],
        text: {
          tr: "Dirençleri {R} Ω olan {n} özdeş lamba seri bağlanarak {V} V'luk üretece bağlanmıştır (iç direnç önemsiz). Buna göre,",
          en: "{n} identical lamps, each of resistance {R} Ω, are connected in series to a {V} V source (negligible internal resistance).",
          de: "{n} gleiche Lampen mit je {R} Ω sind in Reihe an eine Quelle mit {V} V angeschlossen (Innenwiderstand vernachlässigbar).",
        },
        figure: (v, f) => {
          const s = f.svg(340, 175);
          const w = 240 / v.n;
          s.add(f.line(40, 50, 40, 130), f.line(300, 50, 300, 130), f.battery(40, 130, 300, 130, f.$("V") + " V"));
          for (let i = 0; i < v.n; i++) { const x = 50 + w * (i + 0.5); s.add(f.line(i ? 50 + w * i : 40, 50, x - 11, 50), f.ampul(x, 50, 11, 7), f.line(x + 11, 50, i === v.n - 1 ? 300 : 50 + w * (i + 1), 50)); }
          s.add(f.text(170, 82, f.$("n") + " × " + f.$("R") + " Ω", { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Seri dizide R<sub>eş</sub> = {n} · {R} = {=n*R} Ω, akım I = {V} / {=n*R} = {=V/(n*R):2} A.", "I. Lambalar özdeş ve akım ortak olduğundan gerilim eşit paylaşılır: {V} / {n} = {=V/n:2} V. Yargı {if:s1|doğrudur|yanlıştır}.", "II. Seri devrede akımın tek yolu vardır; bir lamba koparsa devre açılır ve hepsi söner. Yargı {if:s2|doğrudur|yanlıştır}.", "III. P = V² / R<sub>eş</sub> = {V}² / {=n*R} = {=V*V/(n*R):2} W. Yargı {if:s3|doğrudur|yanlıştır}."],
          en: ["In the series string R<sub>eq</sub> = {n} · {R} = {=n*R} Ω and I = {V} / {=n*R} = {=V/(n*R):2} A.", "I. The lamps are identical and share the current, so the voltage is shared equally: {V} / {n} = {=V/n:2} V. The statement is {if:s1|true|false}.", "II. A series circuit has a single path; if one lamp breaks, the circuit opens and all go out. The statement is {if:s2|true|false}.", "III. P = V² / R<sub>eq</sub> = {V}² / {=n*R} = {=V*V/(n*R):2} W. The statement is {if:s3|true|false}."],
          de: ["In der Reihe gilt R<sub>ges</sub> = {n} · {R} = {=n*R} Ω und I = {V} / {=n*R} = {=V/(n*R):2} A.", "I. Die Lampen sind gleich und führen denselben Strom; die Spannung teilt sich gleich auf: {V} / {n} = {=V/n:2} V. Die Aussage ist {if:s1|richtig|falsch}.", "II. Eine Reihenschaltung hat nur einen Stromweg; reißt eine Lampe, ist der Kreis offen und alle erlöschen. Die Aussage ist {if:s2|richtig|falsch}.", "III. P = U² / R<sub>ges</sub> = {V}² / {=n*R} = {=V*V/(n*R):2} W. Die Aussage ist {if:s3|richtig|falsch}."],
        },
      },
      { // 3: voltmetre ölçümünden bilinmeyen direnç
        vars: { R1: { values: [2, 3, 4, 6] }, V1: { values: [2, 3, 4, 6] }, V: { values: [12, 18] }, R2: "R1 * (V - V1) / V1", s1: { values: [0, 1] }, s2: { values: [0, 1] } },
        where: ["V1 < V", "R2 == round(R2)", "R2 != R1", "R2 <= 40"],
        statements: [
          { text: { tr: "R<sub>2</sub>'nin direnci {=if(s1, R2, R1 * V1 / (V - V1)):2} Ω'dur.", en: "The resistance of R<sub>2</sub> is {=if(s1, R2, R1 * V1 / (V - V1)):2} Ω.", de: "Der Widerstand R<sub>2</sub> beträgt {=if(s1, R2, R1 * V1 / (V - V1)):2} Ω." }, truth: "s1" },
          { text: { tr: "R<sub>1</sub>'den geçen akım, R<sub>2</sub>'den geçen akıma {if:s2|eşittir|göre daha büyüktür}.", en: "The current through R<sub>1</sub> is {if:s2|equal to|greater than} the current through R<sub>2</sub>.", de: "Der Strom durch R<sub>1</sub> ist {if:s2|gleich dem|größer als der} Strom durch R<sub>2</sub>." }, truth: "s2" },
          { text: { tr: "R<sub>2</sub>'de harcanan güç, R<sub>1</sub>'de harcanan güçten büyüktür.", en: "The power dissipated in R<sub>2</sub> is greater than that in R<sub>1</sub>.", de: "Die in R<sub>2</sub> umgesetzte Leistung ist größer als die in R<sub>1</sub>." }, truth: "R2 > R1" },
        ],
        text: {
          tr: "R<sub>1</sub> = {R1} Ω'luk direnç ile direnci bilinmeyen R<sub>2</sub>, {V} V'luk üretece seri bağlanmıştır. R<sub>1</sub>'in uçlarına bağlı ideal voltmetre {V1} V göstermektedir (iç direnç önemsiz). Buna göre,",
          en: "A resistor R<sub>1</sub> = {R1} Ω and an unknown resistor R<sub>2</sub> are in series with a {V} V source. An ideal voltmeter across R<sub>1</sub> reads {V1} V (negligible internal resistance).",
          de: "Ein Widerstand R<sub>1</sub> = {R1} Ω und ein unbekannter Widerstand R<sub>2</sub> liegen in Reihe an {V} V. Ein ideales Voltmeter an R<sub>1</sub> zeigt {V1} V (Innenwiderstand vernachlässigbar).",
        },
        figure: (v, f) => {
          const s = f.svg(320, 215);
          s.add(f.resistor(40, 80, 160, 80, "R_1 = " + f.$("R1") + " Ω"), f.resistor(160, 80, 280, 80, "R_2"));
          s.add(f.line(40, 80, 40, 170), f.line(280, 80, 280, 170), f.battery(40, 170, 280, 170, f.$("V") + " V"));
          s.add(f.line(60, 80, 60, 30), f.line(140, 80, 140, 30), f.line(60, 30, 88, 30), f.line(112, 30, 140, 30), f.voltmetre(100, 30), f.dot(60, 80), f.dot(140, 80), f.text(100, 8, f.$("V1") + " V", { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Akım: I = {V1} / {R1} = {=V1/R1:2} A. Seri devrede bu akım R<sub>2</sub>'den de geçer.", "I. V₂ = {V} − {V1} = {=V-V1} V; R₂ = {=V-V1} / {=V1/R1:2} = {R2} Ω. Yargı {if:s1|doğrudur|yanlıştır}.", "II. Seri bağlı dirençlerden aynı akım geçer. Yargı {if:s2|doğrudur|yanlıştır}.", "III. Akımlar eşit olduğundan P = I² · R; büyük dirençte güç büyüktür. R₂ = {R2} Ω, R₁ = {R1} Ω olduğundan yargı {if:R2 > R1|doğrudur|yanlıştır}."],
          en: ["Current: I = {V1} / {R1} = {=V1/R1:2} A. In series the same current flows through R<sub>2</sub>.", "I. V₂ = {V} − {V1} = {=V-V1} V; R₂ = {=V-V1} / {=V1/R1:2} = {R2} Ω. The statement is {if:s1|true|false}.", "II. Resistors in series carry the same current. The statement is {if:s2|true|false}.", "III. With equal currents P = I² · R, so the larger resistor dissipates more. R₂ = {R2} Ω, R₁ = {R1} Ω, so the statement is {if:R2 > R1|true|false}."],
          de: ["Strom: I = {V1} / {R1} = {=V1/R1:2} A. In Reihe fließt derselbe Strom durch R<sub>2</sub>.", "I. U₂ = {V} − {V1} = {=V-V1} V; R₂ = {=V-V1} / {=V1/R1:2} = {R2} Ω. Die Aussage ist {if:s1|richtig|falsch}.", "II. In Reihe geschaltete Widerstände führen denselben Strom. Die Aussage ist {if:s2|richtig|falsch}.", "III. Bei gleichem Strom ist P = I² · R; der größere Widerstand setzt mehr um. R₂ = {R2} Ω, R₁ = {R1} Ω, die Aussage ist also {if:R2 > R1|richtig|falsch}."],
        },
      },
      { // 4: LED + koruma direnci
        vars: { V: { values: [5, 6, 9, 12] }, VL: { values: [2, 3] }, R: { values: [100, 150, 200, 300] }, I: "1000 * (V - VL) / R", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["I * 10 == round(I * 10)"],
        statements: [
          { text: { tr: "Devreden geçen akım {=if(s1, I, 1000 * V / R):1} mA'dir.", en: "The current in the circuit is {=if(s1, I, 1000 * V / R):1} mA.", de: "Der Strom im Stromkreis beträgt {=if(s1, I, 1000 * V / R):1} mA." }, truth: "s1" },
          { text: { tr: "Direncin uçları arasındaki gerilim {=if(s2, V - VL, V):1} V'tur.", en: "The voltage across the resistor is {=if(s2, V - VL, V):1} V.", de: "Die Spannung am Widerstand beträgt {=if(s2, V - VL, V):1} V." }, truth: "s2" },
          { text: { tr: "Direnç devreden çıkarılıp yerine aynı değerde iki direnç seri bağlanırsa akım {if:s3|azalır|artar}.", en: "If the resistor is replaced by two resistors of the same value in series, the current {if:s3|decreases|increases}.", de: "Ersetzt man den Widerstand durch zwei gleich große Widerstände in Reihe, {if:s3|sinkt|steigt} der Strom." }, truth: "s3" },
        ],
        text: {
          tr: "Bir LED, {R} Ω'luk koruma direnciyle seri olarak {V} V'luk üretece bağlanmıştır. LED ışık verirken uçları arasındaki gerilim {VL} V'ta sabit kalmaktadır (üretecin iç direnci önemsiz). Buna göre,",
          en: "An LED is connected in series with a {R} Ω protective resistor to a {V} V source. While lit, the voltage across the LED stays constant at {VL} V (ideal source).",
          de: "Eine LED ist mit einem Schutzwiderstand von {R} Ω in Reihe an {V} V angeschlossen. Solange sie leuchtet, bleibt die Spannung an der LED konstant bei {VL} V (ideale Quelle).",
        },
        figure: (v, f) => {
          const s = f.svg(320, 195);
          s.add(f.resistor(40, 50, 160, 50, f.$("R") + " Ω"), f.line(160, 50, 200, 50), f.diyot(200, 50), f.line(224, 50, 280, 50));
          s.add(f.arrow(214, 30, 228, 16, "thin", 6), f.arrow(222, 34, 236, 20, "thin", 6), f.text(212, 80, "LED · " + f.$("VL") + " V", { cls: "mut" }));
          s.add(f.line(40, 50, 40, 150), f.line(280, 50, 280, 150), f.battery(40, 150, 280, 150, f.$("V") + " V"));
          return s;
        },
        steps: {
          tr: ["Seri devrede gerilimler toplanır: V<sub>R</sub> = {V} − {VL} = {=V-VL} V.", "I. I = V<sub>R</sub> / R = {=V-VL} / {R} A = {I} mA. Yargı {if:s1|doğrudur|yanlıştır}.", "II. Direncin gerilimi {=V-VL} V'tur. Yargı {if:s2|doğrudur|yanlıştır}.", "III. İki direnç seri bağlanınca direnç {=2*R} Ω olur; LED gerilimi sabit kaldığından I = {=V-VL} / {=2*R} A, yani akım azalır. Yargı {if:s3|doğrudur|yanlıştır}."],
          en: ["In series the voltages add: V<sub>R</sub> = {V} − {VL} = {=V-VL} V.", "I. I = V<sub>R</sub> / R = {=V-VL} / {R} A = {I} mA. The statement is {if:s1|true|false}.", "II. The resistor's voltage is {=V-VL} V. The statement is {if:s2|true|false}.", "III. Two resistors in series give {=2*R} Ω; the LED voltage stays the same, so I = {=V-VL} / {=2*R} A: the current decreases. The statement is {if:s3|true|false}."],
          de: ["In Reihe addieren sich die Spannungen: U<sub>R</sub> = {V} − {VL} = {=V-VL} V.", "I. I = U<sub>R</sub> / R = {=V-VL} / {R} A = {I} mA. Die Aussage ist {if:s1|richtig|falsch}.", "II. Am Widerstand liegen {=V-VL} V. Die Aussage ist {if:s2|richtig|falsch}.", "III. Zwei Widerstände in Reihe ergeben {=2*R} Ω; die LED-Spannung bleibt gleich, also I = {=V-VL} / {=2*R} A: der Strom sinkt. Die Aussage ist {if:s3|richtig|falsch}."],
        },
      },
      { // 5: üç direnç ve ampermetre
        vars: { R1: { values: [2, 3, 4, 5] }, R2: { values: [2, 3, 4, 6] }, R3: { values: [1, 2, 3, 6] }, I: { values: [0.5, 1, 2] }, s1: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["R1 != R3"],
        statements: [
          { text: { tr: "Üretecin gerilimi {=if(s1, I * (R1 + R2 + R3), I * R2):1} V'tur.", en: "The source voltage is {=if(s1, I * (R1 + R2 + R3), I * R2):1} V.", de: "Die Quellenspannung beträgt {=if(s1, I * (R1 + R2 + R3), I * R2):1} V." }, truth: "s1" },
          { text: { tr: "R<sub>1</sub>'in uçları arasındaki gerilim, R<sub>3</sub>'ünkinden büyüktür.", en: "The voltage across R<sub>1</sub> is greater than that across R<sub>3</sub>.", de: "Die Spannung an R<sub>1</sub> ist größer als die an R<sub>3</sub>." }, truth: "R1 > R3" },
          { text: { tr: "R<sub>2</sub>'nin uçları bir iletken telle birleştirilirse ampermetre {if:s3|daha büyük|daha küçük} bir değer gösterir.", en: "If the ends of R<sub>2</sub> are joined with a wire, the ammeter shows a {if:s3|larger|smaller} value.", de: "Werden die Enden von R<sub>2</sub> mit einem Draht verbunden, zeigt das Amperemeter einen {if:s3|größeren|kleineren} Wert." }, truth: "s3" },
        ],
        text: {
          tr: "R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω ve R<sub>3</sub> = {R3} Ω'luk dirençler bir üretece seri bağlanmıştır; devredeki ideal ampermetre {I} A göstermektedir (iç direnç önemsiz). Buna göre,",
          en: "Resistors R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω and R<sub>3</sub> = {R3} Ω are in series with a source; an ideal ammeter in the circuit reads {I} A (negligible internal resistance).",
          de: "Die Widerstände R<sub>1</sub> = {R1} Ω, R<sub>2</sub> = {R2} Ω und R<sub>3</sub> = {R3} Ω liegen in Reihe an einer Quelle; ein ideales Amperemeter im Kreis zeigt {I} A (Innenwiderstand vernachlässigbar).",
        },
        figure: (v, f) => {
          const s = f.svg(340, 180);
          s.add(f.resistor(30, 50, 130, 50, "R_1"), f.resistor(130, 50, 230, 50, "R_2"), f.resistor(230, 50, 310, 50, "R_3"));
          s.add(f.line(30, 50, 30, 150), f.line(310, 50, 310, 150), f.line(30, 150, 120, 150), f.ampermetre(132, 150), f.text(132, 172, f.$("I") + " A", { cls: "mut" }), f.battery(144, 150, 310, 150, ""));
          return s;
        },
        steps: {
          tr: ["Seri devrede her dirençten {I} A geçer.", "I. V = I · (R₁ + R₂ + R₃) = {I} · {=R1+R2+R3} = {=I*(R1+R2+R3):1} V. Yargı {if:s1|doğrudur|yanlıştır}.", "II. Aynı akımda gerilim dirençle orantılıdır: V₁ = {=I*R1:1} V, V₃ = {=I*R3:1} V. Yargı {if:R1 > R3|doğrudur|yanlıştır}.", "III. R₂ kısa devre edilince eşdeğer direnç {=R1+R2+R3} Ω'dan {=R1+R3} Ω'a düşer; akım artar. Yargı {if:s3|doğrudur|yanlıştır}."],
          en: ["In series {I} A flows through every resistor.", "I. V = I · (R₁ + R₂ + R₃) = {I} · {=R1+R2+R3} = {=I*(R1+R2+R3):1} V. The statement is {if:s1|true|false}.", "II. With equal current, voltage is proportional to resistance: V₁ = {=I*R1:1} V, V₃ = {=I*R3:1} V. The statement is {if:R1 > R3|true|false}.", "III. Short-circuiting R₂ lowers the equivalent resistance from {=R1+R2+R3} Ω to {=R1+R3} Ω; the current increases. The statement is {if:s3|true|false}."],
          de: ["In Reihe fließen durch jeden Widerstand {I} A.", "I. U = I · (R₁ + R₂ + R₃) = {I} · {=R1+R2+R3} = {=I*(R1+R2+R3):1} V. Die Aussage ist {if:s1|richtig|falsch}.", "II. Bei gleichem Strom ist die Spannung proportional zum Widerstand: U₁ = {=I*R1:1} V, U₃ = {=I*R3:1} V. Die Aussage ist {if:R1 > R3|richtig|falsch}.", "III. Wird R₂ überbrückt, sinkt der Ersatzwiderstand von {=R1+R2+R3} Ω auf {=R1+R3} Ω; der Strom steigt. Die Aussage ist {if:s3|richtig|falsch}."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-elektrik-tel-siralama",
    subject: "fizik",
    topic: "elektrik",
    grade: 10,
    level: 2,
    vars: {
      lK: { values: [1, 2, 3, 4] },
      lL: { values: [1, 2, 3, 4] },
      lM: { values: [1, 2, 3, 4] },
      sK: { values: [1, 2, 4] },
      sL: { values: [1, 2, 4] },
      sM: { values: [1, 2, 4] },
    },
    where: ["!(lK/sK == lL/sL and lL/sL == lM/sM)", "!(sK == sL and sL == sM)"],
    items: { K: "lK / sK", L: "lL / sL", M: "lM / sM" },
    symbol: "R",
    text: {
      tr: "Aynı maddeden yapılmış K, L, M tellerinin boyları sırasıyla {lK} m, {lL} m ve {lM} m; kesit alanları ise {sK} mm², {sL} mm² ve {sM} mm²'dir. Tellerin dirençleri R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> arasındaki ilişki nedir?",
      en: "Wires K, L and M are made of the same material. Their lengths are {lK} m, {lL} m and {lM} m, and their cross-sectional areas are {sK} mm², {sL} mm² and {sM} mm². How do their resistances R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> compare?",
      de: "Die Drähte K, L und M bestehen aus demselben Material. Ihre Längen betragen {lK} m, {lL} m und {lM} m, ihre Querschnittsflächen {sK} mm², {sL} mm² und {sM} mm². Wie verhalten sich ihre Widerstände R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> zueinander?",
    },
    figure: (v, f) => {
      const s = f.svg(340, 150);
      [["K", v.lK, v.sK, 35], ["L", v.lL, v.sL, 80], ["M", v.lM, v.sM, 125]].forEach(([n, l, a, y]) => {
        const h = a * 4;
        s.add(f.text(20, y, n), f.rect(40, y - h / 2, l * 55, h, "wire", h / 2),
          f.text(50 + l * 55, y, `${f.n(l)} m · ${f.n(a)} mm²`, { cls: "mut", a: "start" }));
      });
      return s;
    },
    // Kurgular: R = ρ · L / A; madde, şekil değiştirme, kütle ve ölçümle karşılaştırma.
    scenarios: [
      {}, // 1: boy ve kesit alanı verilen teller (ana şablon)
      { // 2: farklı maddeler, eşit kesit
        vars: { mK: { values: [1, 2, 3] }, mL: { values: [1, 2, 3] }, mM: { values: [1, 2, 3] }, lK: { values: [1, 2, 4, 6, 10] }, lL: { values: [1, 2, 4, 6, 10] }, lM: { values: [1, 2, 4, 6, 10] },
          rK: "pick(mK, 1.7, 2.8, 10)", rL: "pick(mL, 1.7, 2.8, 10)", rM: "pick(mM, 1.7, 2.8, 10)" },
        where: ["!(mK == mL and mL == mM)", "!(rK * lK == rL * lL and rL * lL == rM * lM)"],
        items: { K: "rK * lK", L: "rL * lL", M: "rM * lM" },
        text: {
          tr: "Kesit alanları eşit K, L, M tellerinin yapıldığı maddeler, bu maddelerin özdirençleri ve tellerin boyları tabloda verilmiştir. Tellerin dirençleri R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> arasındaki ilişki nedir?",
          en: "Wires K, L and M have equal cross-sectional areas. The table gives the material of each wire, its resistivity and the wire length. How do the resistances R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> compare?",
          de: "Die Drähte K, L und M haben gleiche Querschnittsflächen. Die Tabelle nennt das Material, seinen spezifischen Widerstand und die Drahtlänge. Wie verhalten sich die Widerstände R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(380, 150);
          const nm = [{ tr: "bakır", en: "copper", de: "Kupfer" }, { tr: "alüminyum", en: "aluminium", de: "Aluminium" }, { tr: "demir", en: "iron", de: "Eisen" }];
          s.add(f.table(8, 8, [50, 110, 110, 100], 32, [
            [f.t({ tr: "Tel", en: "Wire", de: "Draht" }), f.t({ tr: "Madde", en: "Material", de: "Material" }), "ρ (10⁻⁸ Ω·m)", f.t({ tr: "Boy (m)", en: "Length (m)", de: "Länge (m)" })],
            ["K", f.t(nm[v.mK - 1]), f.n(v.rK), f.n(v.lK)], ["L", f.t(nm[v.mL - 1]), f.n(v.rL), f.n(v.lL)], ["M", f.t(nm[v.mM - 1]), f.n(v.rM), f.n(v.lM)],
          ]));
          return s;
        },
        steps: {
          tr: ["R = ρ · L / A; kesit alanları eşit olduğundan R, ρ · L çarpımıyla orantılıdır.", "K: {rK} · {lK} = {=rK*lK:1}; L: {rL} · {lL} = {=rL*lL:1}; M: {rM} · {lM} = {=rM*lM:1}.", "Çarpımı büyük olan telin direnci büyüktür. Yalnız boya ya da yalnız maddeye bakmak yetmez."],
          en: ["R = ρ · L / A; the areas are equal, so R is proportional to the product ρ · L.", "K: {rK} · {lK} = {=rK*lK:1}; L: {rL} · {lL} = {=rL*lL:1}; M: {rM} · {lM} = {=rM*lM:1}.", "The larger product means the larger resistance. Looking only at length or only at material is not enough."],
          de: ["R = ρ · l / A; die Flächen sind gleich, also ist R proportional zum Produkt ρ · l.", "K: {rK} · {lK} = {=rK*lK:1}; L: {rL} · {lL} = {=rL*lL:1}; M: {rM} · {lM} = {=rM*lM:1}.", "Größeres Produkt bedeutet größeren Widerstand. Nur auf Länge oder nur auf Material zu achten genügt nicht."],
        },
      },
      { // 3: aynı telden çekme, katlama, kesme
        vars: { p: { values: [1, 2, 3, 4, 5, 6] }, a: { values: [2, 3] }, n: { values: [2, 3] }, c: { values: [2, 4] },
          A: "a * a", B: "1 / (n * n)", C: "1 / c",
          oK: "pick(p, 1, 1, 2, 2, 3, 3)", oL: "pick(p, 2, 3, 1, 3, 1, 2)", oM: "pick(p, 3, 2, 3, 1, 2, 1)" },
        where: [],
        items: { K: "pick(oK, A, B, C)", L: "pick(oL, A, B, C)", M: "pick(oM, A, B, C)" },
        text: {
          tr: "Direnci R olan özdeş üç tel parçasına tablodaki işlemler uygulanarak K, L, M telleri elde ediliyor. Çekme işleminde telin hacmi değişmiyor. Tellerin dirençleri R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> arasındaki ilişki nedir?",
          en: "Three identical pieces of wire, each of resistance R, are turned into wires K, L and M by the operations in the table. Stretching does not change the volume of the wire. How do the resistances R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> compare?",
          de: "Drei gleiche Drahtstücke mit dem Widerstand R werden durch die Vorgänge in der Tabelle zu den Drähten K, L und M. Beim Ziehen bleibt das Volumen des Drahtes gleich. Wie verhalten sich die Widerstände R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(460, 118);
          const op = (o) => o === 1 ? f.t({ tr: "boyu " + v.a + " katına çıkacak şekilde çekiliyor", en: "stretched to " + v.a + " times its length", de: "auf die " + v.a + "-fache Länge gezogen" })
            : o === 2 ? f.t({ tr: v.n + " eşit parçaya katlanıp yan yana birleştiriliyor", en: "folded into " + v.n + " equal strands joined side by side", de: "in " + v.n + " gleiche Stränge gefaltet und nebeneinander verbunden" })
            : f.t({ tr: "boyunun " + (v.c === 2 ? "yarısı" : "dörtte biri") + " kesilip alınıyor", en: "a piece 1/" + v.c + " of its length is cut off and used", de: "ein Stück von 1/" + v.c + " der Länge wird abgeschnitten" });
          s.add(f.table(6, 6, [44, 400], 34, [["K", op(v.oK)], ["L", op(v.oL)], ["M", op(v.oM)]]));
          return s;
        },
        steps: {
          tr: ["R = ρ · L / A. Çekmede hacim sabit: boy {a} katına çıkarken kesit 1/{a} katına iner; direnç {a} · {a} = {A} katına çıkar.", "{n} kata katlamada boy 1/{n} katına iner, kesit {n} katına çıkar; direnç 1/{=n*n} katına iner.", "Kesmede kesit aynı, boy 1/{c} katına iner; direnç 1/{c} katına iner.", "Dirençler (R cinsinden): R<sub>K</sub> = {=pick(oK, A, B, C):3} R, R<sub>L</sub> = {=pick(oL, A, B, C):3} R, R<sub>M</sub> = {=pick(oM, A, B, C):3} R."],
          en: ["R = ρ · L / A. Stretching keeps the volume: the length becomes {a} times and the area 1/{a}; the resistance becomes {a} · {a} = {A} times.", "Folding into {n} strands makes the length 1/{n} and the area {n} times; the resistance becomes 1/{=n*n} of R.", "Cutting keeps the area and makes the length 1/{c}; the resistance becomes 1/{c} of R.", "Resistances (in units of R): R<sub>K</sub> = {=pick(oK, A, B, C):3} R, R<sub>L</sub> = {=pick(oL, A, B, C):3} R, R<sub>M</sub> = {=pick(oM, A, B, C):3} R."],
          de: ["R = ρ · l / A. Beim Ziehen bleibt das Volumen: Länge {a}-fach, Fläche 1/{a}; der Widerstand wird {a} · {a} = {A}-fach.", "Falten in {n} Stränge: Länge 1/{n}, Fläche {n}-fach; der Widerstand wird 1/{=n*n} von R.", "Abschneiden: Fläche gleich, Länge 1/{c}; der Widerstand wird 1/{c} von R.", "Widerstände (in Einheiten von R): R<sub>K</sub> = {=pick(oK, A, B, C):3} R, R<sub>L</sub> = {=pick(oL, A, B, C):3} R, R<sub>M</sub> = {=pick(oM, A, B, C):3} R."],
        },
      },
      { // 4: aynı maddeden, kütleleri ve boyları verilen teller (R ∝ L² / m)
        vars: { lK: { values: [1, 2, 3, 4] }, lL: { values: [1, 2, 3, 4] }, lM: { values: [1, 2, 3, 4] }, mK: { values: [1, 2, 4] }, mL: { values: [1, 2, 4] }, mM: { values: [1, 2, 4] } },
        where: ["!(mK == mL and mL == mM)", "!(lK * lK / mK == lL * lL / mL and lL * lL / mL == lM * lM / mM)"],
        items: { K: "lK * lK / mK", L: "lL * lL / mL", M: "lM * lM / mM" },
        text: {
          tr: "Aynı metalden yapılmış K, L, M tellerinin boyları sırasıyla {lK} m, {lL} m ve {lM} m; kütleleri ise {mK} g, {mL} g ve {mM} g'dir. Tellerin dirençleri R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> arasındaki ilişki nedir? (Teller düzgün kesitlidir.)",
          en: "Wires K, L and M are made of the same metal. Their lengths are {lK} m, {lL} m and {lM} m and their masses are {mK} g, {mL} g and {mM} g. How do their resistances R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> compare? (Each wire has a uniform cross-section.)",
          de: "Die Drähte K, L und M bestehen aus demselben Metall. Ihre Längen betragen {lK} m, {lL} m und {lM} m, ihre Massen {mK} g, {mL} g und {mM} g. Wie verhalten sich ihre Widerstände R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> zueinander? (Gleichmäßiger Querschnitt.)",
        },
        figure: (v, f) => {
          const s = f.svg(360, 150);
          [["K", v.lK, v.mK, 35], ["L", v.lL, v.mL, 80], ["M", v.lM, v.mM, 125]].forEach(([n, l, m, y]) => {
            const h = Math.max(2, (4 * m) / l * 2);
            s.add(f.text(18, y, n), f.rect(34, y - h / 2, l * 52, h, "wire", h / 2), f.text(44 + l * 52, y, f.n(l) + " m · " + f.n(m) + " g", { cls: "mut", a: "start" }));
          });
          return s;
        },
        steps: {
          tr: ["Kütle m = d · V = d · L · A olduğundan kesit alanı A = m / (d · L) olur.", "R = ρ · L / A = ρ · d · L² / m; aynı metal için R, L² / m ile orantılıdır.", "K: {lK}² / {mK} = {=lK*lK/mK:2}; L: {lL}² / {mL} = {=lL*lL/mL:2}; M: {lM}² / {mM} = {=lM*lM/mM:2}."],
          en: ["Mass m = density · L · A, so the cross-section is A = m / (density · L).", "R = ρ · L / A = ρ · density · L² / m; for the same metal R is proportional to L² / m.", "K: {lK}² / {mK} = {=lK*lK/mK:2}; L: {lL}² / {mL} = {=lL*lL/mL:2}; M: {lM}² / {mM} = {=lM*lM/mM:2}."],
          de: ["Masse m = Dichte · l · A, also ist der Querschnitt A = m / (Dichte · l).", "R = ρ · l / A = ρ · Dichte · l² / m; bei gleichem Metall ist R proportional zu l² / m.", "K: {lK}² / {mK} = {=lK*lK/mK:2}; L: {lL}² / {mL} = {=lL*lL/mL:2}; M: {lM}² / {mM} = {=lM*lM/mM:2}."],
        },
      },
      { // 5: ölçüm tablosu (her tele uygulanan gerilim ve akım)
        vars: { VK: { values: [3, 6, 9, 12] }, VL: { values: [3, 6, 9, 12] }, VM: { values: [3, 6, 9, 12] }, IK: { values: [0.5, 1, 1.5, 2, 3] }, IL: { values: [0.5, 1, 1.5, 2, 3] }, IM: { values: [0.5, 1, 1.5, 2, 3] } },
        where: ["!(VK / IK == VL / IL and VL / IL == VM / IM)", "!(VK == VL and VL == VM)", "!(IK == IL and IL == IM)"],
        items: { K: "VK / IK", L: "VL / IL", M: "VM / IM" },
        text: {
          tr: "Bir öğrenci K, L, M tellerinin her birini ayrı bir üretece bağlayıp telin uçları arasındaki gerilimi ve telden geçen akımı ölçüyor; sonuçlar tabloda verilmiştir. Tellerin dirençleri R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> arasındaki ilişki nedir?",
          en: "A student connects each of the wires K, L and M to a separate source and measures the voltage across the wire and the current through it; the results are in the table. How do the resistances R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> compare?",
          de: "Ein Schüler schließt die Drähte K, L und M jeweils an eine eigene Quelle an und misst Spannung und Stromstärke; die Ergebnisse stehen in der Tabelle. Wie verhalten sich die Widerstände R<sub>K</sub>, R<sub>L</sub>, R<sub>M</sub> zueinander?",
        },
        figure: (v, f) => {
          const s = f.svg(330, 150);
          s.add(f.table(10, 8, [70, 120, 110], 32, [
            [f.t({ tr: "Tel", en: "Wire", de: "Draht" }), f.t({ tr: "Gerilim (V)", en: "Voltage (V)", de: "Spannung (V)" }), f.t({ tr: "Akım (A)", en: "Current (A)", de: "Strom (A)" })],
            ["K", f.n(v.VK), f.n(v.IK)], ["L", f.n(v.VL), f.n(v.IL)], ["M", f.n(v.VM), f.n(v.IM)],
          ]));
          return s;
        },
        steps: {
          tr: ["Her telin direnci R = V / I ile bulunur; büyük akım tek başına küçük direnç demek değildir, gerilim de farklıdır.", "R<sub>K</sub> = {VK} / {IK} = {=VK/IK:2} Ω, R<sub>L</sub> = {VL} / {IL} = {=VL/IL:2} Ω, R<sub>M</sub> = {VM} / {IM} = {=VM/IM:2} Ω."],
          en: ["Each resistance is R = V / I; a large current alone does not mean a small resistance, since the voltages differ.", "R<sub>K</sub> = {VK} / {IK} = {=VK/IK:2} Ω, R<sub>L</sub> = {VL} / {IL} = {=VL/IL:2} Ω, R<sub>M</sub> = {VM} / {IM} = {=VM/IM:2} Ω."],
          de: ["Jeder Widerstand ist R = U / I; ein großer Strom allein bedeutet keinen kleinen Widerstand, denn die Spannungen sind verschieden.", "R<sub>K</sub> = {VK} / {IK} = {=VK/IK:2} Ω, R<sub>L</sub> = {VL} / {IL} = {=VL/IL:2} Ω, R<sub>M</sub> = {VM} / {IM} = {=VM/IM:2} Ω."],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-elektrik-kwh",
    subject: "fizik",
    topic: "elektrik",
    grade: 10,
    level: 1,
    vars: {
      P: { values: [500, 1000, 1500, 2000, 2500] },
      t: { values: [1, 2, 3, 4] },
      n: { values: [10, 20, 30] },
    },
    answer: "P * t * n / 1000",
    unit: "kWh",
    distractors: ["P * t / 1000", "P * n / 1000", "P * t * n / 100", "P * t * n / 1000 * 2", "P * t * n / 2000", "P * (t + n) / 1000"],
    text: {
      tr: "Gücü {P} W olan bir elektrikli cihaz her gün {t} saat çalıştırılıyor. Cihaz {n} günde kaç kWh elektrik enerjisi harcar?",
      en: "An electrical appliance rated at {P} W runs for {t} hours every day. How many kWh of electrical energy does it use in {n} days?",
      de: "Ein Elektrogerät mit einer Leistung von {P} W läuft jeden Tag {t} Stunden. Wie viele kWh elektrische Energie verbraucht es in {n} Tagen?",
    },
    // Kurgular: elektrik enerjisi E = P · t (kWh); maliyet, sayaç, çok cihaz, süre.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["P * t / 1000", "P * n / 1000", "P * t * n / 100", "P * t * n / 1000 * 2"],
    },
    scenarios: [
      {}, // 1: tek cihaz, n günlük tüketim (ana şablon)
      { // 2: çamaşır makinesi, aylık maliyet
        vars: { E1: { values: [0.8, 1, 1.2, 1.5, 2] }, w: { values: [2, 3, 5] }, c: { values: [2.5, 3, 3.5] } },
        where: [],
        answer: "E1 * w * 4 * c",
        decimals: 1,
        unit: "TL",
        distractors: ["E1 * w * c", "E1 * w * 4", "E1 * 4 * c", "E1 * w * 30 * c", "E1 * w * 4 / c", "E1 * w * 4 * c / 2"],
        text: {
          tr: "Bir çamaşır makinesi her yıkamada {E1} kWh elektrik enerjisi harcıyor ve haftada {w} kez çalıştırılıyor. Elektriğin birim fiyatı {c} TL/kWh olduğuna göre makinenin 4 haftalık elektrik maliyeti kaç TL'dir?",
          en: "A washing machine uses {E1} kWh of electrical energy per wash and runs {w} times a week. Electricity costs {c} TL per kWh. What is the machine's electricity cost for 4 weeks in TL?",
          de: "Eine Waschmaschine verbraucht pro Waschgang {E1} kWh und läuft {w}-mal pro Woche. Strom kostet {c} TL pro kWh. Wie hoch sind die Stromkosten der Maschine für 4 Wochen in TL?",
        },
        steps: {
          tr: ["4 haftada yıkama sayısı: {w} · 4 = {=w*4}.", "Harcanan enerji: E = {E1} kWh · {=w*4} = {=E1*w*4:1} kWh.", "Maliyet = enerji · birim fiyat = {=E1*w*4:1} · {c} = {=E1*w*4*c:1} TL."],
          en: ["Number of washes in 4 weeks: {w} · 4 = {=w*4}.", "Energy used: E = {E1} kWh · {=w*4} = {=E1*w*4:1} kWh.", "Cost = energy · unit price = {=E1*w*4:1} · {c} = {=E1*w*4*c:1} TL."],
          de: ["Waschgänge in 4 Wochen: {w} · 4 = {=w*4}.", "Verbrauchte Energie: E = {E1} kWh · {=w*4} = {=E1*w*4:1} kWh.", "Kosten = Energie · Preis = {=E1*w*4:1} · {c} = {=E1*w*4*c:1} TL."],
        },
      },
      { // 3: sayaç okumalarından cihazın gücü
        vars: { r1: { values: [1234.5, 2051.2, 3870.4, 4512.8] }, P: { values: [400, 500, 800, 1000, 1200, 1500, 2000] }, t: { values: [2, 3, 4, 5] }, r2: "r1 + P * t / 1000" },
        where: [],
        answer: "P",
        decimals: 0,
        unit: "W",
        distractors: ["(r2 - r1) / t", "(r2 - r1) * t * 1000", "1000 * (r2 - r1)", "P / 2", "2 * P"],
        text: {
          tr: "Bir evde yalnızca bir elektrikli fırın çalıştırılıyor. Fırın çalışmaya başladığında elektrik sayacı {r1} kWh, {t} saat sonra {r2} kWh gösteriyor. Fırının gücü kaç W'tır?",
          en: "Only an electric oven is running in a house. When the oven is switched on, the electricity meter reads {r1} kWh, and {t} hours later it reads {r2} kWh. What is the power of the oven in watts?",
          de: "In einem Haus läuft nur ein Elektrobackofen. Beim Einschalten zeigt der Stromzähler {r1} kWh, {t} Stunden später {r2} kWh. Welche Leistung in Watt hat der Backofen?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 110);
          [[20, v.r1, { tr: "başlangıç", en: "start", de: "Beginn" }], [190, v.r2, { tr: v.t + " saat sonra", en: "after " + v.t + " h", de: "nach " + v.t + " h" }]].forEach(([x, r, lb]) => {
            s.add(f.rect(x, 20, 130, 56, "obj", 6), f.rect(x + 12, 34, 106, 26, "thin", 3), f.text(x + 65, 47, f.n(r, 1) + " kWh", { size: 13 }), f.text(x + 65, 92, f.t(lb), { cls: "mut" }));
          });
          return s;
        },
        steps: {
          tr: ["Harcanan enerji sayaç farkıdır: E = {r2} − {r1} = {=r2-r1:1} kWh.", "P = E / t = {=r2-r1:1} kWh / {t} sa = {=P/1000:2} kW.", "1 kW = 1000 W olduğundan P = {P} W."],
          en: ["The energy used is the difference of the readings: E = {r2} − {r1} = {=r2-r1:1} kWh.", "P = E / t = {=r2-r1:1} kWh / {t} h = {=P/1000:2} kW.", "Since 1 kW = 1000 W, P = {P} W."],
          de: ["Die verbrauchte Energie ist die Differenz der Zählerstände: E = {r2} − {r1} = {=r2-r1:1} kWh.", "P = E / t = {=r2-r1:1} kWh / {t} h = {=P/1000:2} kW.", "Wegen 1 kW = 1000 W ist P = {P} W."],
        },
      },
      { // 4: birkaç cihazın günlük toplam tüketimi (tablo)
        vars: { P1: { values: [80, 100, 120, 150] }, t1: { values: [3, 4, 5, 6] }, P2: { values: [40, 50, 60] }, t2: { values: [5, 8, 10] }, P3: { values: [1500, 2000, 2400] }, t3: { values: [0.25, 0.5] } },
        where: ["(P1 * t1 + P2 * t2 + P3 * t3) % 10 == 0"],
        answer: "(P1 * t1 + P2 * t2 + P3 * t3) / 1000",
        decimals: 2,
        unit: "kWh",
        distractors: ["(P1 + P2 + P3) / 1000", "(P1 + P2 + P3) * (t1 + t2 + t3) / 1000", "(P1 * t1 + P2 * t2) / 1000", "P1 * t1 + P2 * t2 + P3 * t3", "(P1 * t1 + P2 * t2 + P3 * t3) / 100"],
        text: {
          tr: "Bir öğrencinin odasında kullandığı cihazların güçleri ve günlük çalışma süreleri tabloda verilmiştir. Bu cihazların bir günde harcadığı toplam elektrik enerjisi kaç kWh'tir?",
          en: "The table gives the power and daily running time of the devices a student uses in their room. How many kWh of electrical energy do these devices use in one day in total?",
          de: "Die Tabelle nennt Leistung und tägliche Betriebszeit der Geräte im Zimmer eines Schülers. Wie viele kWh elektrische Energie verbrauchen sie zusammen an einem Tag?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.table(10, 8, [130, 90, 100], 32, [
            [f.t({ tr: "Cihaz", en: "Device", de: "Gerät" }), f.t({ tr: "Güç (W)", en: "Power (W)", de: "Leistung (W)" }), f.t({ tr: "Süre (sa)", en: "Time (h)", de: "Zeit (h)" })],
            [f.t({ tr: "Masaüstü bilgisayar", en: "Desktop PC", de: "Desktop-PC" }), f.n(v.P1), f.n(v.t1)],
            [f.t({ tr: "Masa lambası", en: "Desk lamp", de: "Schreibtischlampe" }), f.n(v.P2), f.n(v.t2)],
            [f.t({ tr: "Saç kurutma m.", en: "Hair dryer", de: "Föhn" }), f.n(v.P3), f.n(v.t3)],
          ]));
          return s;
        },
        steps: {
          tr: ["Her cihaz için E = P · t (W · sa = Wh).", "Bilgisayar: {P1} · {t1} = {=P1*t1} Wh; lamba: {P2} · {t2} = {=P2*t2} Wh; saç kurutma makinesi: {P3} · {t3} = {=P3*t3} Wh.", "Toplam: {=P1*t1+P2*t2+P3*t3} Wh = {=(P1*t1+P2*t2+P3*t3)/1000:2} kWh. Güçlü ama kısa çalışan cihazın payı, zayıf ama uzun çalışanınkiyle karşılaştırılabilir."],
          en: ["For each device E = P · t (W · h = Wh).", "Computer: {P1} · {t1} = {=P1*t1} Wh; lamp: {P2} · {t2} = {=P2*t2} Wh; hair dryer: {P3} · {t3} = {=P3*t3} Wh.", "Total: {=P1*t1+P2*t2+P3*t3} Wh = {=(P1*t1+P2*t2+P3*t3)/1000:2} kWh. A powerful device used briefly can use about as much as a weak one used for long."],
          de: ["Für jedes Gerät E = P · t (W · h = Wh).", "Computer: {P1} · {t1} = {=P1*t1} Wh; Lampe: {P2} · {t2} = {=P2*t2} Wh; Föhn: {P3} · {t3} = {=P3*t3} Wh.", "Summe: {=P1*t1+P2*t2+P3*t3} Wh = {=(P1*t1+P2*t2+P3*t3)/1000:2} kWh. Ein starkes, kurz genutztes Gerät kann ähnlich viel verbrauchen wie ein schwaches, lange genutztes."],
        },
      },
      { // 5: güneş panelinin ürettiği enerjiyle çalışma süresi
        vars: { E: { values: [3, 4.5, 6, 7.5, 9] }, P: { values: [150, 250, 300, 500, 750] } },
        where: ["(E * 1000 / P) * 10 == round(E * 1000 / P * 10)"],
        answer: "E * 1000 / P",
        decimals: 1,
        unit: { tr: "saat", en: "h", de: "h" },
        distractors: ["E / P", "P / E", "E * P / 1000", "E * 100 / P", "E * 1000 / P / 24", "2 * E * 1000 / P"],
        text: {
          tr: "Bir bağ evinin çatısındaki güneş paneli bir günde {E} kWh elektrik enerjisi depolayabiliyor. Bu enerjiyle gücü {P} W olan bir su pompası kaç saat çalışabilir? (Kayıplar önemsizdir.)",
          en: "The solar panel on the roof of a country cottage can store {E} kWh of electrical energy in a day. For how many hours can a {P} W water pump run on this energy? (Losses are negligible.)",
          de: "Die Solaranlage auf dem Dach eines Gartenhauses speichert an einem Tag {E} kWh elektrische Energie. Wie viele Stunden kann eine Wasserpumpe mit {P} W damit laufen? (Verluste vernachlässigbar.)",
        },
        steps: {
          tr: ["E = P · t ⇒ t = E / P.", "Birimleri uyumlu yapalım: E = {E} kWh = {=E*1000} Wh.", "t = {=E*1000} Wh / {P} W = {=E*1000/P:1} saat."],
          en: ["E = P · t ⇒ t = E / P.", "Use matching units: E = {E} kWh = {=E*1000} Wh.", "t = {=E*1000} Wh / {P} W = {=E*1000/P:1} hours."],
          de: ["E = P · t ⇒ t = E / P.", "Einheiten angleichen: E = {E} kWh = {=E*1000} Wh.", "t = {=E*1000} Wh / {P} W = {=E*1000/P:1} Stunden."],
        },
      },
    ],
  });

  // --- Optik -------------------------------------------------------------------------

  QB.add({
    id: "fiz-optik-golge",
    subject: "fizik",
    topic: "optik",
    grade: 10,
    level: 3,
    vars: {
      x: { values: [20, 30, 40, 50] },
      k: { values: [2, 3, 4] },
      y: "k * x",
      D: { values: [4, 6, 8, 10] },
    },
    answer: "D * k",
    unit: "cm",
    distractors: ["D * (k - 1)", "D * k * k", "D / k", "D * (k + 1)"],
    text: {
      tr: "Noktasal bir ışık kaynağından {x} cm uzakta, {D} cm çaplı opak bir disk bulunuyor. Disk, kaynaktan {y} cm uzaktaki perdeye paralel tutulmaktadır. Perdede oluşan tam gölgenin çapı kaç cm'dir?",
      en: "An opaque disc {D} cm in diameter is {x} cm from a point light source and is held parallel to a screen {y} cm from the source. What is the diameter of the shadow on the screen in cm?",
      de: "Eine undurchsichtige Scheibe mit {D} cm Durchmesser befindet sich {x} cm von einer punktförmigen Lichtquelle entfernt und wird parallel zu einem Schirm gehalten, der {y} cm von der Quelle entfernt ist. Welchen Durchmesser in cm hat der Schatten auf dem Schirm?",
    },
    figure: (v, f) => {
      const s = f.svg(370, 250);
      const x0 = 24, ym = 110, px = 316 / v.y, py = 2;
      const xd = x0 + v.x * px, xs = x0 + v.y * px;
      const hd = v.D * py, hs = v.D * v.k * py;
      s.add(
        f.dashed(x0, ym, xs, ym - hs), f.dashed(x0, ym, xs, ym + hs),
        f.line(xs, 20, xs, 200, "screen"), f.line(xs, ym - hs, xs, ym + hs, "shadow"),
        f.line(xd, ym - hd, xd, ym + hd, "opaque"),
        f.circle(x0, ym, 6, "lamp"),
        f.text(x0, ym - 18, f.t({ tr: "kaynak", en: "source", de: "Quelle" }), { cls: "mut" }),
        f.text(xs - 6, 14, f.t({ tr: "perde", en: "screen", de: "Schirm" }), { cls: "mut", a: "end" }),
        f.dimH(x0, xd, 206, f.$("x") + " cm", true),
        f.dimH(x0, xs, 230, f.$("y") + " cm", true),
      );
      return s;
    },
    // Kurgular: ışığın doğrusal yayılması ve benzer üçgenler; sokak lambası, el feneri, iğne deliği, kare levha.
    scenarios: [
      {}, // 1: disk ve perde (ana şablon)
      { // 2: sokak lambası ve insanın gölgesi
        vars: { H: { values: [4, 4.5, 5, 6] }, h: { values: [1.5, 1.6, 1.8, 2] }, d: { values: [2, 3, 4, 5, 6] }, S: "h * d / (H - h)" },
        where: ["S * 10 == round(S * 10)", "H != 2 * h", "H != 3 * h"],
        answer: "S", decimals: 1, unit: "m",
        distractors: ["h * d / H", "H * d / h", "h * d / (H + h)", "(H - h) * d / h", "d * h / (H - h) + d", "h * d / (H - h) / 2"],
        text: { tr: "Yerden yüksekliği {H} m olan bir sokak lambasının direğinden {d} m uzakta, boyu {h} m olan bir çocuk dimdik duruyor. Lamba noktasal kaynak sayıldığına göre çocuğun yerdeki gölgesinin boyu kaç m'dir?", en: "A child {h} m tall stands upright {d} m from the pole of a street lamp that is {H} m above the ground. Treating the lamp as a point source, how long is the child's shadow on the ground, in m?", de: "Ein {h} m großes Kind steht aufrecht {d} m vom Mast einer Straßenlaterne entfernt, die {H} m über dem Boden hängt. Wie lang ist der Schatten des Kindes am Boden in m, wenn die Lampe als punktförmig gilt?" },
        figure: (v, f) => {
          const s = f.svg(360, 210);
          const k = 160 / v.H, x0 = 56, yg = 180, xc = x0 + v.d * k * 0.9, xs = xc + v.S * k * 0.9;
          s.add(f.ground(20, 340, yg), f.line(x0, yg, x0, yg - v.H * k, "thick"), f.circle(x0 + 6, yg - v.H * k, 6, "lamp"));
          s.add(f.line(xc, yg, xc, yg - v.h * k, "thick"), f.circle(xc, yg - v.h * k - 5, 5), f.dashed(x0 + 6, yg - v.H * k, xs, yg), f.line(xc, yg - 2, xs, yg - 2, "shadow"));
          s.add(f.dimV(x0 - 10, yg - v.H * k, yg, f.$("H") + " m", true), f.dimV(xc + 10, yg - v.h * k, yg, f.$("h") + " m"), f.dimH(x0, xc, yg + 14, f.$("d") + " m", true));
          return s;
        },
        steps: {
          tr: ["Lambadan çocuğun başının üstünden geçen ışın gölgenin ucunu belirler; lamba–direk dibi ve çocuk–gölge ucu iki benzer üçgen oluşturur.", "Büyük üçgen: yükseklik {H} m, taban d + S. Küçük üçgen: yükseklik {h} m, taban S.", "{H} / {h} = ({d} + S) / S ⇒ S · ({H} − {h}) = {h} · {d}.", "S = {h} · {d} / {=H-h} = {S:1} m."],
          en: ["The ray from the lamp over the child's head marks the end of the shadow; lamp–pole base and child–shadow end form similar triangles.", "Large triangle: height {H} m, base d + S. Small triangle: height {h} m, base S.", "{H} / {h} = ({d} + S) / S ⇒ S · ({H} − {h}) = {h} · {d}.", "S = {h} · {d} / {=H-h} = {S:1} m."],
          de: ["Der Strahl von der Lampe über den Kopf des Kindes bestimmt das Schattenende; Lampe–Mastfuß und Kind–Schattenende bilden ähnliche Dreiecke.", "Großes Dreieck: Höhe {H} m, Grundseite d + S. Kleines Dreieck: Höhe {h} m, Grundseite S.", "{H} / {h} = ({d} + S) / S ⇒ S · ({H} − {h}) = {h} · {d}.", "S = {h} · {d} / {=H-h} = {S:1} m."],
        },
      },
      { // 3: el feneri, top ve duvar; topun fenere uzaklığı
        vars: { D: { values: [6, 8, 10, 12, 20] }, L: { values: [120, 150, 180, 200, 240] }, k: { values: [2, 3, 4, 5] }, G: "D * k", x: "L / k" },
        where: ["x == round(x)"],
        answer: "x", decimals: 0, unit: "cm",
        distractors: ["L / (k + 1)", "L / (k * k)", "L * k / (k + 1)", "x + D", "x - D", "L - D"],
        text: { tr: "Karanlık bir odada noktasal kabul edilen bir el feneri, kendisinden {L} cm uzaktaki duvara tutuluyor. Fenerle duvar arasına konan {D} cm çaplı bir topun duvardaki tam gölgesinin çapı {G} cm ölçülüyor. Top fenerden kaç cm uzaktadır?", en: "In a dark room a torch, treated as a point source, shines on a wall {L} cm away. A ball of diameter {D} cm is placed between them, and its full shadow on the wall measures {G} cm across. How far from the torch is the ball, in cm?", de: "In einem dunklen Raum leuchtet eine als punktförmig angenommene Taschenlampe auf eine {L} cm entfernte Wand. Ein Ball mit {D} cm Durchmesser liegt dazwischen; sein Kernschatten an der Wand ist {G} cm breit. Wie weit ist der Ball von der Lampe entfernt, in cm?" },
        figure: (v, f) => {
          const s = f.svg(360, 220);
          const x0 = 30, xw = 320, ym = 105, xb = x0 + (xw - x0) / v.k, hs = Math.min(90, v.G * 2), hb = hs / v.k;
          s.add(f.rect(x0 - 22, ym - 8, 22, 16, "obj", 3), f.dashed(x0, ym, xw, ym - hs), f.dashed(x0, ym, xw, ym + hs), f.line(xw, 10, xw, 200, "screen"), f.line(xw, ym - hs, xw, ym + hs, "shadow"));
          s.add(f.circle(xb, ym, hb, "opaque"), f.text(xb, ym - hb - 12, f.$("D") + " cm", { cls: "mut" }), f.text(xw - 6, ym, f.$("G") + " cm", { a: "end", cls: "mut" }), f.dimH(x0, xw, 210, f.$("L") + " cm"));
          return s;
        },
        steps: {
          tr: ["Fener, topun kenarları ve gölgenin kenarları aynı doğrular üzerindedir (benzer üçgenler).", "Gölge çapı / top çapı = fenerin duvara uzaklığı / fenerin topa uzaklığı: {G} / {D} = {L} / x.", "x = {L} · {D} / {G} = {x} cm."],
          en: ["The torch, the edges of the ball and the edges of the shadow lie on the same lines (similar triangles).", "Shadow diameter / ball diameter = torch-to-wall / torch-to-ball: {G} / {D} = {L} / x.", "x = {L} · {D} / {G} = {x} cm."],
          de: ["Lampe, Ballränder und Schattenränder liegen auf denselben Geraden (ähnliche Dreiecke).", "Schattendurchmesser / Balldurchmesser = Abstand Lampe–Wand / Abstand Lampe–Ball: {G} / {D} = {L} / x.", "x = {L} · {D} / {G} = {x} cm."],
        },
      },
      { // 4: iğne deliği kamerası
        vars: { H: { values: [3, 4, 5, 6, 8, 12] }, u: { values: [10, 15, 20, 24, 30] }, b: { values: [10, 15, 20, 25, 30] }, h: "H * b / u" },
        where: ["h * 10 == round(h * 10)", "b != u"],
        answer: "h", decimals: 1, unit: "cm",
        distractors: ["H * u / b", "H * b / (u + b)", "H / u", "H * b / u / 2", "H * (u - b) / u"],
        text: { tr: "Ön yüzünde küçük bir delik bulunan, derinliği {b} cm olan karanlık bir kutunun arka yüzü yarı saydam kâğıttır. Kutudan {u} m uzaktaki {H} m yüksekliğindeki bir ağacın kâğıtta oluşan ters görüntüsünün boyu kaç cm'dir?", en: "A dark box {b} cm deep has a small hole in its front and translucent paper at the back. A tree {H} m tall stands {u} m from the box. How tall is the inverted image of the tree on the paper, in cm?", de: "Ein dunkler Kasten mit {b} cm Tiefe hat vorne ein kleines Loch und hinten durchscheinendes Papier. Ein {H} m hoher Baum steht {u} m vor dem Kasten. Wie groß ist das umgekehrte Bild des Baumes auf dem Papier, in cm?" },
        figure: (v, f) => {
          const s = f.svg(380, 215), X = 66;
          s.add(f.ground(10, 230, 170), f.rect(X - 4, 90, 8, 80, "obj"), f.circle(X, 62, 24, "obj"), f.rect(270, 70, 80, 80, "obj"), f.line(350, 70, 350, 150, "screen"));
          s.add(f.dot(270, 110, 2), f.dashed(X, 38, 270, 110), f.dashed(270, 110, 350, 135), f.dashed(X, 170, 270, 110), f.dashed(270, 110, 350, 89), f.line(345, 89, 345, 135, "acc"));
          s.add(f.dimH(X, 270, 186, f.$("u") + " m", true), f.dimH(270, 350, 166, f.$("b") + " cm", true), f.dimV(42, 38, 170, f.$("H") + " m", true));
          return s;
        },
        steps: {
          tr: ["Işık doğrusal yayıldığı için ağacın tepesinden ve dibinden gelen ışınlar delikte kesişir; görüntü ters olur ve iki benzer üçgen oluşur.", "Görüntü boyu / ağaç boyu = kutu derinliği / ağacın deliğe uzaklığı: h / H = b / u.", "Birimleri eşitleyelim: H = {H} m = {=H*100} cm, u = {u} m = {=u*100} cm.", "h = {=H*100} · {b} / {=u*100} = {h:1} cm."],
          en: ["Light travels in straight lines, so the rays from the top and bottom of the tree cross at the hole; the image is inverted and two similar triangles form.", "Image height / tree height = box depth / tree-to-hole distance: h / H = b / u.", "Use the same units: H = {H} m = {=H*100} cm, u = {u} m = {=u*100} cm.", "h = {=H*100} · {b} / {=u*100} = {h:1} cm."],
          de: ["Licht breitet sich geradlinig aus; Strahlen von Spitze und Fuß des Baumes kreuzen sich im Loch, das Bild steht kopf und es entstehen ähnliche Dreiecke.", "Bildgröße / Baumhöhe = Kastentiefe / Abstand Baum–Loch: h / H = b / u.", "Gleiche Einheiten: H = {H} m = {=H*100} cm, u = {u} m = {=u*100} cm.", "h = {=H*100} · {b} / {=u*100} = {h:1} cm."],
        },
      },
      { // 5: kare levhanın gölgesinin alanı
        vars: { a: { values: [4, 5, 6, 8, 10] }, x: { values: [20, 25, 30, 40] }, k: { values: [2, 3] }, y: "k * x", A: "a * a * k * k" },
        where: [],
        answer: "A", decimals: 0, unit: "cm²",
        distractors: ["a * a * k", "a * a", "a * a * k * k * k", "a * a * (k + 1) * (k + 1)", "a * a * (k - 1) * (k - 1)", "4 * a * k"],
        text: { tr: "Kenarı {a} cm olan kare biçimli opak bir levha, noktasal bir ışık kaynağından {x} cm uzakta, kaynaktan {y} cm uzaktaki perdeye paralel tutuluyor. Perdedeki tam gölgenin alanı kaç cm²'dir?", en: "A square opaque plate with {a} cm sides is held {x} cm from a point light source, parallel to a screen {y} cm from the source. What is the area of the full shadow on the screen, in cm²?", de: "Eine quadratische undurchsichtige Platte mit {a} cm Seitenlänge wird {x} cm vor einer punktförmigen Lichtquelle parallel zu einem Schirm gehalten, der {y} cm von der Quelle entfernt ist. Wie groß ist die Fläche des Kernschattens in cm²?" },
        figure: (v, f) => {
          const s = f.svg(360, 220);
          const x0 = 30, xs = 320, xp = x0 + (xs - x0) / v.k, hs = 80, hp = hs / v.k, ym = 105;
          s.add(f.circle(x0, ym, 6, "lamp"), f.dashed(x0, ym, xs, ym - hs), f.dashed(x0, ym, xs, ym + hs), f.poly([[xs - 20, ym - hs + 10], [xs + 20, ym - hs - 10], [xs + 20, ym + hs - 10], [xs - 20, ym + hs + 10]], "shadow"));
          s.add(f.poly([[xp - 8, ym - hp + 4], [xp + 8, ym - hp - 4], [xp + 8, ym + hp - 4], [xp - 8, ym + hp + 4]], "opaque"), f.dimH(x0, xp, 200, f.$("x") + " cm"), f.text(xp, ym - hp - 16, f.$("a") + " cm", { cls: "mut" }));
          s.add(f.text(xs - 30, 10, f.$("y") + " cm", { cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Gölgenin kenarı / levhanın kenarı = {y} / {x} = {k} (benzer üçgenler).", "Gölgenin kenarı: {a} · {k} = {=a*k} cm.", "Alan kenarın karesidir: A = {=a*k}² = {A} cm². (Kenar {k} katına çıkınca alan {=k*k} katına çıkar.)"],
          en: ["Shadow side / plate side = {y} / {x} = {k} (similar triangles).", "Shadow side: {a} · {k} = {=a*k} cm.", "The area is the side squared: A = {=a*k}² = {A} cm². (Side × {k} means area × {=k*k}.)"],
          de: ["Schattenseite / Plattenseite = {y} / {x} = {k} (ähnliche Dreiecke).", "Schattenseite: {a} · {k} = {=a*k} cm.", "Die Fläche ist das Quadrat der Seite: A = {=a*k}² = {A} cm². (Seite × {k} heißt Fläche × {=k*k}.)"],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-optik-ayna",
    subject: "fizik",
    topic: "optik",
    grade: 10,
    level: 2,
    vars: {
      x: { values: [6, 8, 10, 12] },
      v: { values: [0.5, 1, 1.5, 2] },
      t: { values: [2, 3, 4] },
      d: "2 * (x - v * t)",
    },
    where: "x - v * t >= 1",
    answer: "d",
    unit: "m",
    distractors: ["x - v * t", "2 * x", "2 * x - v * t", "2 * (x + v * t)"],
    text: {
      tr: "Düz bir aynadan {x} m uzakta duran bir öğrenci, aynaya doğru {v} m/s sabit hızla yürümeye başlıyor. {t} saniye sonra öğrenci ile aynadaki görüntüsü arasındaki uzaklık kaç m olur?",
      en: "A student standing {x} m from a plane mirror starts walking towards it at a constant {v} m/s. After {t} seconds, how far apart in metres are the student and their image?",
      de: "Eine Schülerin steht {x} m vor einem ebenen Spiegel und geht mit konstant {v} m/s auf ihn zu. Wie weit in Metern sind sie und ihr Spiegelbild nach {t} Sekunden voneinander entfernt?",
    },
    figure: (v, f) => {
      const s = f.svg(340, 150);
      const xm = 170, k = 12, px = xm - v.x * k, ix = xm + v.x * k;
      const person = (x, cls) => f.circle(x, 44, 7, cls === "dash" ? "ghost" : "obj") + f.line(x, 51, x, 82, cls) +
        f.line(x - 12, 62, x + 12, 62, cls) + f.line(x, 82, x - 9, 108, cls) + f.line(x, 82, x + 9, 108, cls);
      s.add(f.line(xm, 20, xm, 118, "mirror"));
      for (let y = 24; y <= 116; y += 10) s.add(f.line(xm + 1, y, xm + 8, y - 6, "thin"));
      s.add(person(px, "ln"), person(ix, "dash"), f.arrow(px + 10, 30, px + 46, 30, "acc"), f.text(px + 28, 18, f.$("v") + " m/s", { cls: "mut" }));
      s.add(f.dimH(px, xm, 130, f.$("x") + " m", true));
      return s;
    },
    // Kurgular: düz aynada görüntü; hareketli ayna, boy aynası, paralel aynalar, döndürülen ayna.
    scenarios: [
      {}, // 1: öğrenci aynaya yürüyor (ana şablon)
      { // 2: kişi duruyor, tekerlekli aynalı dolap uzaklaştırılıyor
        vars: { x: { values: [1, 1.5, 2, 2.5, 3] }, v: { values: [0.2, 0.25, 0.4, 0.5] }, t: { values: [2, 3, 4, 5, 6] }, D: "2 * v * t" },
        where: ["D * 10 == round(D * 10)", "x != v * t", "x != 2 * v * t", "x != 3 * v * t"],
        answer: "D", decimals: 1, unit: "m",
        distractors: ["v * t", "2 * (x + v * t)", "4 * v * t", "x + v * t", "3 * v * t", "2 * v * t + x"],
        text: { tr: "Yerinde duran Selin'in {x} m önünde, aynası Selin'e dönük tekerlekli bir dolap var. Dolap, aynası Selin'e paralel kalacak şekilde Selin'den {v} m/s sabit hızla uzaklaştırılıyor. {t} s içinde Selin'in aynadaki görüntüsü kaç m yer değiştirir?", en: "Selin stands still {x} m in front of a wardrobe on wheels whose mirror faces her. The wardrobe is pushed away from her at a constant {v} m/s, the mirror staying parallel to itself. By how many metres does Selin's image move in {t} s?", de: "Selin steht still, {x} m vor einem Rollschrank, dessen Spiegel ihr zugewandt ist. Der Schrank wird mit konstant {v} m/s von ihr weggeschoben, der Spiegel bleibt parallel. Um wie viele Meter verschiebt sich Selins Spiegelbild in {t} s?" },
        figure: (v, f) => {
          const s = f.svg(340, 175);
          const person = (x) => f.circle(x, 44, 7, "obj") + f.line(x, 51, x, 82) + f.line(x - 12, 62, x + 12, 62) + f.line(x, 82, x - 9, 108) + f.line(x, 82, x + 9, 108);
          s.add(f.ground(20, 320, 118), person(50), f.rect(150, 26, 40, 88, "obj", 3), f.line(150, 30, 150, 110, "mirror"), f.circle(158, 120, 4), f.circle(182, 120, 4));
          s.add(f.arrow(196, 70, 246, 70, "acc"), f.text(221, 58, f.$("v") + " m/s", { cls: "mut" }), f.dimH(50, 150, 144, f.$("x") + " m", true));
          return s;
        },
        steps: {
          tr: ["Düz aynada görüntü, aynanın arkasında cisimle aynı uzaklıktadır: Selin'in görüntüye uzaklığı, aynaya uzaklığının 2 katıdır.", "Başta ayna {x} m uzakta, görüntü 2 · {x} = {=2*x} m uzakta.", "{t} s sonra ayna {x} + {v} · {t} = {=x+v*t} m uzakta; görüntü 2 · {=x+v*t} = {=2*(x+v*t)} m uzakta.", "Görüntünün yer değiştirmesi: {=2*(x+v*t)} − {=2*x} = {D:1} m. (Ayna v hızıyla kayınca görüntü 2v hızıyla kayar.)"],
          en: ["In a plane mirror the image is as far behind the mirror as the object is in front: Selin–image distance is twice Selin–mirror distance.", "At first the mirror is {x} m away, the image 2 · {x} = {=2*x} m away.", "After {t} s the mirror is {x} + {v} · {t} = {=x+v*t} m away; the image 2 · {=x+v*t} = {=2*(x+v*t)} m away.", "Displacement of the image: {=2*(x+v*t)} − {=2*x} = {D:1} m. (If the mirror moves at v, the image moves at 2v.)"],
          de: ["Beim ebenen Spiegel liegt das Bild so weit hinter dem Spiegel wie der Gegenstand davor: Abstand Selin–Bild ist doppelt so groß wie Selin–Spiegel.", "Anfangs ist der Spiegel {x} m entfernt, das Bild 2 · {x} = {=2*x} m.", "Nach {t} s ist der Spiegel {x} + {v} · {t} = {=x+v*t} m entfernt, das Bild 2 · {=x+v*t} = {=2*(x+v*t)} m.", "Verschiebung des Bildes: {=2*(x+v*t)} − {=2*x} = {D:1} m. (Bewegt sich der Spiegel mit v, bewegt sich das Bild mit 2v.)"],
        },
      },
      { // 3: boy aynası; alt kenarın en büyük yüksekliği
        vars: { H: { values: [160, 165, 170, 175, 180, 185] }, c: { values: [8, 10, 12, 14] }, y: "(H - c) / 2" },
        where: [],
        answer: "y", decimals: 1, unit: "cm",
        distractors: ["H / 2", "H - c", "c / 2", "(H + c) / 2", "H / 2 - c", "H / 4"],
        text: { tr: "Boyu {H} cm olan Emre'nin gözleri, başının tepesinden {c} cm aşağıdadır. Emre, düşey duvara asılı düz bir aynanın karşısında dik duruyor. Ayağının ucunu aynada görebilmesi için aynanın alt kenarı yerden en fazla kaç cm yükseklikte olmalıdır?", en: "Emre is {H} cm tall and his eyes are {c} cm below the top of his head. He stands upright facing a plane mirror on a vertical wall. At most how high above the floor, in cm, may the lower edge of the mirror be so that he can still see his feet?", de: "Emre ist {H} cm groß; seine Augen liegen {c} cm unter dem Scheitel. Er steht aufrecht vor einem ebenen Spiegel an einer senkrechten Wand. Wie hoch in cm darf die Unterkante des Spiegels höchstens über dem Boden sein, damit er seine Füße noch sieht?" },
        figure: (v, f) => {
          const s = f.svg(300, 220);
          const yg = 200, k = 170 / v.H, top = yg - v.H * k, eye = yg - (v.H - v.c) * k, xp = 100, xm = 240;
          s.add(f.ground(20, 280, yg), f.line(xm, 20, xm, yg - 30, "mirror"), f.circle(xp, top + 10, 10, "obj"), f.line(xp, top + 20, xp, yg - 60), f.line(xp, yg - 60, xp - 10, yg), f.line(xp, yg - 60, xp + 10, yg));
          s.add(f.dot(xp + 4, eye, 2), f.dashed(xp + 10, yg - 2, xm, (yg + eye) / 2), f.dashed(xm, (yg + eye) / 2, xp + 4, eye), f.text(xm + 10, yg - 20, "?", { a: "start", cls: "b" }));
          s.add(f.dimV(60, top, yg, f.$("H") + " cm", true), f.text(xp + 16, top + 6, f.$("c") + " cm", { a: "start", cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Ayaktan çıkan ışın aynadan yansıyıp göze gelir; yansıma noktası, yansıma yasası gereği ayak ile gözün tam ortasındaki yükseklikte olur.", "Gözün yerden yüksekliği: {H} − {c} = {=H-c} cm.", "Yansıma noktasının yüksekliği: {=H-c} / 2 = {y:1} cm. Aynanın alt kenarı en fazla bu yükseklikte olmalıdır."],
          en: ["A ray from the feet reflects off the mirror into the eye; by the law of reflection the reflection point is halfway between the heights of feet and eye.", "Eye height: {H} − {c} = {=H-c} cm.", "Height of the reflection point: {=H-c} / 2 = {y:1} cm. The lower edge of the mirror may be at most this high."],
          de: ["Ein Strahl von den Füßen wird am Spiegel ins Auge reflektiert; nach dem Reflexionsgesetz liegt der Reflexionspunkt auf halber Augenhöhe.", "Augenhöhe: {H} − {c} = {=H-c} cm.", "Höhe des Reflexionspunktes: {=H-c} / 2 = {y:1} cm. Höher darf die Unterkante nicht sein."],
        },
      },
      { // 4: iki paralel ayna arasında mum; görüntünün görüntüsü
        vars: { d: { values: [30, 40, 50, 60, 80] }, a: { values: [10, 15, 20, 25] }, y: "2 * d - a" },
        where: ["a < d / 2 + 1"],
        answer: "y", decimals: 0, unit: "cm",
        distractors: ["2 * d", "2 * a", "2 * d + a", "d - a", "2 * (d - a)", "d + a"],
        text: { tr: "Aralarında {d} cm bulunan, yüzleri birbirine dönük iki paralel düz ayna M₁ ve M₂'nin arasına, M₁'den {a} cm uzağa bir mum konuyor. Mumun M₂'deki ilk görüntüsünün M₁'de oluşturduğu görüntü, M₁'den kaç cm uzaktadır?", en: "Two parallel plane mirrors M₁ and M₂ face each other {d} cm apart. A candle is placed between them, {a} cm from M₁. The first image of the candle in M₂ is itself imaged in M₁. How far from M₁ is this image, in cm?", de: "Zwei parallele ebene Spiegel M₁ und M₂ stehen sich im Abstand {d} cm gegenüber. Eine Kerze steht {a} cm vor M₁. Das erste Bild der Kerze in M₂ wird in M₁ erneut abgebildet. Wie weit ist dieses Bild von M₁ entfernt, in cm?" },
        figure: (v, f) => {
          const s = f.svg(340, 175);
          const x1 = 110, x2 = 230, xc = x1 + (x2 - x1) * v.a / v.d;
          s.add(f.line(x1, 20, x1, 110, "mirror"), f.line(x2, 20, x2, 110, "mirror"), f.text(x1, 12, "M₁"), f.text(x2, 12, "M₂"));
          for (let y = 24; y <= 104; y += 10) s.add(f.line(x1 - 1, y, x1 - 8, y + 6, "thin"), f.line(x2 + 1, y, x2 + 8, y + 6, "thin"));
          s.add(f.rect(xc - 4, 70, 8, 30, "obj"), f.circle(xc, 64, 4, "lamp"), f.dimH(x1, xc, 118, f.$("a") + " cm", true), f.dimH(x1, x2, 150, f.$("d") + " cm", true));
          return s;
        },
        steps: {
          tr: ["Mum M₂'den {d} − {a} = {=d-a} cm uzaktadır; M₂'deki ilk görüntü M₂'nin {=d-a} cm arkasında oluşur.", "Bu görüntünün M₁'e uzaklığı: {d} + {=d-a} = {=2*d-a} cm.", "M₁ bu görüntüyü cisim gibi kullanır; görüntüsü M₁'in {=2*d-a} cm arkasında oluşur. Cevap: {y} cm."],
          en: ["The candle is {d} − {a} = {=d-a} cm from M₂; its first image in M₂ lies {=d-a} cm behind M₂.", "Distance of this image from M₁: {d} + {=d-a} = {=2*d-a} cm.", "M₁ treats this image as an object; its image lies {=2*d-a} cm behind M₁. Answer: {y} cm."],
          de: ["Die Kerze ist {d} − {a} = {=d-a} cm von M₂ entfernt; ihr erstes Bild in M₂ liegt {=d-a} cm hinter M₂.", "Abstand dieses Bildes von M₁: {d} + {=d-a} = {=2*d-a} cm.", "M₁ bildet dieses Bild als Gegenstand ab; das neue Bild liegt {=2*d-a} cm hinter M₁. Antwort: {y} cm."],
        },
      },
      { // 5: lazer ışını ve döndürülen ayna
        vars: { i: { values: [20, 25, 30, 35, 40] }, th: { values: [5, 10, 15, 20] }, A: "2 * (i + th)" },
        where: [],
        answer: "A", decimals: 0, unit: "°",
        distractors: ["2 * i", "2 * i + th", "i + th", "180 - 2 * (i + th)", "2 * th", "2 * (i - th)", "i + 2 * th", "90 - i - th"],
        text: { tr: "Bir lazer ışını düz bir aynaya {i}° gelme açısıyla düşüyor. Işın sabit tutulup ayna, gelme açısı büyüyecek yönde {th}° döndürülüyor. Bu durumda gelen ışınla yansıyan ışın arasındaki açı kaç derece olur?", en: "A laser beam strikes a plane mirror at an angle of incidence of {i}°. The beam is kept fixed and the mirror is turned by {th}° so that the angle of incidence increases. What is now the angle between the incident and the reflected ray, in degrees?", de: "Ein Laserstrahl trifft unter einem Einfallswinkel von {i}° auf einen ebenen Spiegel. Der Strahl bleibt fest, der Spiegel wird um {th}° so gedreht, dass der Einfallswinkel größer wird. Wie groß ist nun der Winkel zwischen einfallendem und reflektiertem Strahl, in Grad?" },
        figure: (v, f) => {
          const s = f.svg(320, 170);
          const cx = 160, cy = 140, r = 110, ri = (v.i * Math.PI) / 180;
          s.add(f.line(cx - 120, cy, cx + 120, cy, "mirror"), f.dashed(cx, cy, cx, cy - 120));
          const rt = (v.th * Math.PI) / 180;
          s.add(f.line(cx - 110 * Math.cos(rt), cy + 110 * Math.sin(rt), cx + 110 * Math.cos(rt), cy - 110 * Math.sin(rt), "ghost"));
          s.add(f.arrow(cx - r * Math.sin(ri), cy - r * Math.cos(ri), cx, cy, "acc"), f.arrow(cx, cy, cx + r * Math.sin(ri), cy - r * Math.cos(ri), "ln"));
          s.add(f.dimHalo ? f.text(cx - 62 * Math.sin(ri) - 14 * Math.cos(ri) + 4, cy - 62 * Math.cos(ri) + 14 * Math.sin(ri) + 4, f.$("i") + "°", { cls: "mut", a: "end" }) : f.text(cx - 18, cy - 60, f.$("i") + "°", { cls: "mut" }), f.text(cx + 112, cy - 16, f.$("th") + "°", { a: "start", cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Ayna {th}° dönünce normali de {th}° döner; gelen ışın sabit olduğundan yeni gelme açısı {i} + {th} = {=i+th}° olur.", "Yansıma açısı gelme açısına eşittir: {=i+th}°.", "Gelen ve yansıyan ışın arasındaki açı: 2 · {=i+th} = {A}°. (Ayna {th}° dönünce yansıyan ışın 2 · {th} = {=2*th}° döner.)"],
          en: ["When the mirror turns by {th}°, its normal turns by {th}° too; the beam is fixed, so the new angle of incidence is {i} + {th} = {=i+th}°.", "The angle of reflection equals the angle of incidence: {=i+th}°.", "Angle between incident and reflected ray: 2 · {=i+th} = {A}°. (Turning the mirror by {th}° turns the reflected ray by {=2*th}°.)"],
          de: ["Dreht sich der Spiegel um {th}°, dreht sich auch das Lot um {th}°; der Strahl ist fest, also ist der neue Einfallswinkel {i} + {th} = {=i+th}°.", "Reflexionswinkel = Einfallswinkel = {=i+th}°.", "Winkel zwischen einfallendem und reflektiertem Strahl: 2 · {=i+th} = {A}°. (Spiegel um {th}° gedreht ⇒ reflektierter Strahl um {=2*th}° gedreht.)"],
        },
      },
    ],
  });

  // --- Dalgalar ------------------------------------------------------------------------

  QB.add({
    id: "fiz-dalga-yay",
    subject: "fizik",
    topic: "dalga",
    grade: 10,
    level: 2,
    vars: {
      n: { values: [2, 4, 6] },
      c: { values: [2, 5, 10] },
      fr: { values: [2, 4, 5, 10] },
    },
    answer: "n * c * fr",
    unit: "cm/s",
    distractors: ["n * c / fr", "2 * n * c * fr", "n * c * fr / 2", "c * fr"],
    text: {
      tr: "Bir yayda oluşturulan periyodik dalganın belirli bir andaki görünümü şekildeki gibidir. Kare kenarı {c} cm ve dalga kaynağının frekansı {fr} Hz olduğuna göre dalganın yayılma hızı kaç cm/s'dir?",
      en: "The shape of a periodic wave on a spring at one instant is shown. Each grid square is {c} cm wide and the source frequency is {fr} Hz. What is the wave speed in cm/s?",
      de: "Die Form einer periodischen Welle auf einer Feder zu einem Zeitpunkt ist abgebildet. Eine Kästchenseite ist {c} cm lang und die Frequenz der Quelle beträgt {fr} Hz. Wie groß ist die Ausbreitungsgeschwindigkeit in cm/s?",
    },
    figure: (v, f) => {
      const s = f.svg(320, 170);
      const cell = 20, x = 20, y = 20, ymid = y + 3 * cell;
      s.add(f.grid(x, y, 14, 6, cell), f.line(x, ymid, x + 14 * cell, ymid, "thin"));
      s.add(f.wave(x, ymid, v.n * cell, 2 * cell, 2 * v.n * cell));
      s.add(f.text(x, y + 6 * cell + 18, f.t({ tr: "1 kare = ", en: "1 square = ", de: "1 Kästchen = " }) + f.$("c") + " cm", { cls: "mut", a: "start" }));
      return s;
    },
    scenarios: [
      {}, // 1: yay (şekilde enine dalga, kare ızgara)
      { // 2: dalga tankı, yandan kesit: su dolu cam kap
        text: {
          tr: "Bir dalga tankında su yüzeyinde ilerleyen periyodik bir dalganın yandan kesit görüntüsü, bir anda şekildeki gibi fotoğraflanıyor. Kare kenarı {c} cm ve dalgayı üreten çubuğun frekansı {fr} Hz olduğuna göre dalganın hızı kaç cm/s'dir?",
          en: "A side view of a periodic wave travelling across the water in a ripple tank is photographed at one instant as shown. Each grid square is {c} cm wide and the frequency of the vibrating bar that makes the wave is {fr} Hz. What is the wave speed in cm/s?",
          de: "Die Seitenansicht einer periodischen Welle auf dem Wasser einer Wellenwanne wird zu einem Zeitpunkt fotografiert (Abbildung). Eine Kästchenseite ist {c} cm lang, die Frequenz des Erregerstabs beträgt {fr} Hz. Wie groß ist die Wellengeschwindigkeit in cm/s?",
        },
        figure: (v, f) => {
          const s = f.svg(320, 170), cell = 20, x = 20, y = 20, ymid = y + 2.5 * cell;
          s.add(f.grid(x, y, 14, 5, cell));
          const pts = [[x, y + 5 * cell]];
          for (let i = 0; i <= 14 * cell; i += 2) pts.push([x + i, ymid - 0.5 * cell * Math.sin((2 * Math.PI * i) / (v.n * cell))]);
          pts.push([x + 14 * cell, y + 5 * cell]);
          s.add(f.poly(pts, "liq"), f.wave(x, ymid, v.n * cell, 0.5 * cell, 14 * cell), f.rect(x, y, 14 * cell, 5 * cell, "ln"),
            f.rect(x - 8, ymid - 12, 8, 24, "obj"), f.text(x - 4, y + 5 * cell + 18, f.t({ tr: "çubuk", en: "bar", de: "Stab" }), { cls: "mut" }),
            f.text(x + 14 * cell, y + 5 * cell + 18, f.t({ tr: "1 kare = ", en: "1 square = ", de: "1 Kästchen = " }) + f.$("c") + " cm", { cls: "mut", a: "end" }));
          return s;
        },
      },
      { // 3: gitar teli, iki ucu sabit duran dalga: λ = 2L / m
        vars: { m: { values: [2, 3, 4] }, L: { values: [60, 64, 66, 90, 96, 120] }, fr: { values: [100, 150, 200, 250, 300, 440] } },
        where: ["round(2 * L / m * 10) == 2 * L / m * 10", "2 * L * fr / m / 100 == round(2 * L * fr / m / 100)", "2 * L * fr / m / 100 >= 50", "2 * L * fr / m / 100 <= 500"],
        answer: "2 * L * fr / m / 100", unit: "m/s",
        distractors: ["L * fr / m / 100", "L * fr / 100", "2 * L * fr / 100", "2 * L * fr / m"],
        text: {
          tr: "Boyu {L} cm olan bir gitar teli iki ucundan sabittir ve şekildeki gibi {m} yay (karın) oluşturacak biçimde titreşmektedir; titreşim frekansı {fr} Hz'dir. Tel üzerindeki dalganın yayılma hızı kaç m/s'dir?",
          en: "A guitar string of length {L} cm is fixed at both ends and vibrates with {m} loops (antinodes) as shown; the vibration frequency is {fr} Hz. What is the speed of the wave on the string, in m/s?",
          de: "Eine Gitarrensaite der Länge {L} cm ist an beiden Enden fest und schwingt wie abgebildet mit {m} Schwingungsbäuchen; die Schwingungsfrequenz beträgt {fr} Hz. Wie groß ist die Wellengeschwindigkeit auf der Saite in m/s?",
        },
        figure: (v, f) => {
          const s = f.svg(320, 150), x0 = 40, x1 = 280, y = 62, A = 26;
          const up = [], dn = [];
          for (let i = 0; i <= x1 - x0; i += 2) { const sn = A * Math.sin((v.m * Math.PI * i) / (x1 - x0)); up.push([x0 + i, y - sn]); dn.push([x0 + i, y + sn]); }
          s.add(f.rect(x0 - 18, y - 36, 18, 72, "obj"), f.rect(x1, y - 36, 18, 72, "obj"), f.polyline(up, "plot"), f.polyline(dn, "plot"), f.line(x0, y, x1, y, "thin"),
            f.dashed(x0, y + 40, x0, y + 56), f.dashed(x1, y + 40, x1, y + 56), f.dimH(x0, x1, y + 52, "L = " + f.$("L") + " cm", true));
          return s;
        },
        steps: {
          tr: ["{m} karın, {m} yarım dalga boyu demektir: L = {m} · λ / 2 → λ = 2L / {m} = 2 · {L} / {m} = {=2*L/m:1} cm = {=2*L/m/100:3} m.", "Dalganın hızı: υ = λ · f = {=2*L/m/100:3} · {fr} = {=2*L*fr/m/100:1} m/s. (Sık hatalar: L'yi λ almak; cm'yi m'ye çevirmemek; yarım dalga boyunu tam sayıp 2 ile çarpmamak.)"],
          en: ["{m} loops mean {m} half wavelengths: L = {m} · λ / 2 → λ = 2L / {m} = 2 · {L} / {m} = {=2*L/m:1} cm = {=2*L/m/100:3} m.", "Wave speed: υ = λ · f = {=2*L/m/100:3} · {fr} = {=2*L*fr/m/100:1} m/s. (Common mistakes: taking L as λ; not converting cm to m; forgetting that a loop is half a wavelength.)"],
          de: ["{m} Schwingungsbäuche sind {m} halbe Wellenlängen: L = {m} · λ / 2 → λ = 2L / {m} = 2 · {L} / {m} = {=2*L/m:1} cm = {=2*L/m/100:3} m.", "Wellengeschwindigkeit: υ = λ · f = {=2*L/m/100:3} · {fr} = {=2*L*fr/m/100:1} m/s. (Häufige Fehler: L als λ nehmen; cm nicht in m umrechnen; vergessen, dass ein Bauch eine halbe Wellenlänge ist.)"],
        },
      },
      { // 4: ses dalgası, basınç–konum grafiği
        vars: { lam: { values: [20, 25, 34, 40, 50, 68] }, fr: { values: [500, 1000, 1700, 2000, 2500] }, pa: { values: [2, 3, 4] } },
        where: ["lam * fr / 100 == round(lam * fr / 100)", "lam * fr / 100 >= 100", "lam * fr / 100 <= 1500"],
        answer: "lam * fr / 100", unit: "m/s",
        distractors: ["lam * fr", "lam * fr / 1000", "lam * fr / 200", "2 * lam * fr / 100"],
        text: {
          tr: "Frekansı {fr} Hz olan bir diyapazonun havada oluşturduğu ses dalgasında, basınç değişiminin konuma bağlı grafiği bir anda şekildeki gibidir. Buna göre sesin havadaki sürati kaç m/s'dir?",
          en: "For the sound wave that a tuning fork of frequency {fr} Hz makes in air, the graph of the pressure change against position at one instant is shown. What is the speed of sound in air, in m/s?",
          de: "Für die Schallwelle, die eine Stimmgabel der Frequenz {fr} Hz in Luft erzeugt, zeigt das Diagramm die Druckänderung in Abhängigkeit vom Ort zu einem Zeitpunkt. Wie groß ist die Schallgeschwindigkeit in Luft in m/s?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 200), pts = [];
          for (let i = 0; i <= 90; i++) { const x = (1.5 * v.lam * i) / 90; pts.push([x, v.pa * Math.sin((2 * Math.PI * x) / v.lam)]); }
          s.add(f.graph({ x: 60, y: 26, w: 220, h: 140, xmax: 1.5 * v.lam, ymin: -v.pa - 1, ymax: v.pa + 1, xticks: [v.lam / 2, v.lam, 1.5 * v.lam], yticks: [v.pa, -v.pa], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "x (cm)", yLabel: "Δp (Pa)", pts }));
          return s;
        },
        steps: {
          tr: ["Grafik konuma bağlıdır: art arda iki tepe (ya da bir tam salınım) arası dalga boyudur → λ = {lam} cm = {=lam/100} m.", "υ = λ · f = {=lam/100} · {fr} = {=lam*fr/100} m/s. (Sık hatalar: cm'yi m'ye çevirmemek; yarım dalga boyunu λ almak.)"],
          en: ["The graph is against position: the distance between two successive crests (one full oscillation) is the wavelength → λ = {lam} cm = {=lam/100} m.", "υ = λ · f = {=lam/100} · {fr} = {=lam*fr/100} m/s. (Common mistakes: not converting cm to m; taking half a wavelength as λ.)"],
          de: ["Das Diagramm ist ortsabhängig: Der Abstand zweier aufeinanderfolgender Berge (eine volle Schwingung) ist die Wellenlänge → λ = {lam} cm = {=lam/100} m.", "υ = λ · f = {=lam/100} · {fr} = {=lam*fr/100} m/s. (Häufige Fehler: cm nicht in m umrechnen; die halbe Wellenlänge als λ nehmen.)"],
        },
      },
      { // 5: deprem yüzey dalgası, yer değiştirme–konum grafiği (km)
        vars: { lam: { values: [20, 30, 40, 50, 60] }, fr: { values: [0.05, 0.1, 0.15, 0.2] }, pa: { values: [2, 3, 5] } },
        where: ["lam * fr * 10 == round(lam * fr * 10)", "lam * fr >= 1", "lam * fr <= 12"],
        answer: "lam * fr", unit: "km/s",
        distractors: ["lam / fr", "lam * fr * 1000", "lam * fr / 2", "2 * lam * fr"],
        text: {
          tr: "Bir depremin yüzey dalgasının frekansı {fr} Hz'dir. Yer kabuğunda ilerleyen bu dalganın yer değiştirme–konum grafiği bir anda şekildeki gibidir (konum km cinsindendir). Dalganın yer kabuğundaki yayılma sürati kaç km/s'dir?",
          en: "The surface wave of an earthquake has a frequency of {fr} Hz. The displacement–position graph of this wave travelling in the crust at one instant is shown (position in km). What is the speed of the wave in the crust, in km/s?",
          de: "Die Oberflächenwelle eines Erdbebens hat die Frequenz {fr} Hz. Das Auslenkungs-Orts-Diagramm dieser in der Kruste laufenden Welle zu einem Zeitpunkt ist abgebildet (Ort in km). Wie groß ist die Geschwindigkeit der Welle in der Kruste in km/s?",
        },
        figure: (v, f) => {
          const s = f.svg(340, 200), pts = [];
          for (let i = 0; i <= 90; i++) { const x = (1.5 * v.lam * i) / 90; pts.push([x, v.pa * Math.sin((2 * Math.PI * x) / v.lam)]); }
          s.add(f.graph({ x: 60, y: 26, w: 220, h: 140, xmax: 1.5 * v.lam, ymin: -v.pa - 1, ymax: v.pa + 1, xticks: [v.lam / 2, v.lam, 1.5 * v.lam], yticks: [v.pa, -v.pa], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "x (km)", yLabel: "y (cm)", pts }));
          return s;
        },
        steps: {
          tr: ["Grafikte art arda iki tepe arası dalga boyudur → λ = {lam} km.", "υ = λ · f = {lam} · {fr} = {=lam*fr:2} km/s. (Sık hatalar: λ'yı f'ye bölmek; yarım dalga boyunu almak.)"],
          en: ["On the graph the distance between two successive crests is the wavelength → λ = {lam} km.", "υ = λ · f = {lam} · {fr} = {=lam*fr:2} km/s. (Common mistakes: dividing λ by f; using half a wavelength.)"],
          de: ["Im Diagramm ist der Abstand zweier aufeinanderfolgender Berge die Wellenlänge → λ = {lam} km.", "υ = λ · f = {lam} · {fr} = {=lam*fr:2} km/s. (Häufige Fehler: λ durch f teilen; die halbe Wellenlänge nehmen.)"],
        },
      },
    ],
  });

  QB.add({
    id: "fiz-dalga-yanki",
    subject: "fizik",
    topic: "dalga",
    grade: 10,
    level: 1,
    vars: {
      t: { min: 0.5, max: 4, step: 0.5 },
    },
    answer: "340 * t / 2",
    unit: "m",
    distractors: ["340 * t", "340 / t", "85 * t", "340 * t / 4"],
    text: {
      tr: "Bir öğrenci bir kayalığa doğru bağırdıktan {t} saniye sonra sesinin yankısını duyuyor. Öğrenci ile kayalık arasındaki uzaklık kaç m'dir? (Sesin havadaki hızı 340 m/s'dir.)",
      en: "A student shouts towards a cliff and hears the echo {t} seconds later. How far is the student from the cliff in metres? (Speed of sound in air: 340 m/s)",
      de: "Eine Schülerin ruft gegen eine Felswand und hört das Echo nach {t} Sekunden. Wie weit in Metern ist sie von der Felswand entfernt? (Schallgeschwindigkeit in Luft: 340 m/s)",
    },
    scenarios: [
      {}, // 1: kayalığa bağırma, yankı süresi → uzaklık
      { // 2: ses hızını ölçme (uzaklık ve süre verilir, hız sorulur)
        vars: { d: { values: [85, 102, 119, 136, 170, 204] }, t: { values: [0.5, 0.6, 0.7, 0.8, 1, 1.2] } },
        where: ["2 * d / t == round(2 * d / t)", "2 * d / t >= 320", "2 * d / t <= 360"],
        answer: "2 * d / t", unit: "m/s",
        distractors: ["d / t", "4 * d / t", "d * t", "2 * d * t"],
        text: {
          tr: "Bir fizik öğretmeni, öğrencilerinden bir okul duvarından {d} m uzakta durup el çırpmalarını ve yankıyı kronometreyle ölçmelerini istiyor. El çırpma ile yankının duyulması arasında {t} saniye geçtiğine göre ölçülen ses sürati kaç m/s'dir?",
          en: "A physics teacher asks students to stand {d} m from a school wall, clap, and time the echo with a stopwatch. If {t} seconds pass between the clap and hearing the echo, what speed of sound do they measure, in m/s?",
          de: "Eine Physiklehrerin lässt Schüler {d} m von einer Schulwand entfernt klatschen und das Echo mit der Stoppuhr messen. Zwischen Klatschen und Echo vergehen {t} Sekunden. Welche Schallgeschwindigkeit messen sie in m/s?",
        },
        steps: {
          tr: ["Ses duvara gidip geri döner: toplam yol 2d = 2 · {d} = {=2*d} m.", "υ = yol / süre = {=2*d} / {t} = {=2*d/t} m/s. (Sık hata: yolu ikiye katlamayı unutup {=d/t:1} m/s bulmak.)"],
          en: ["The sound goes to the wall and back: total path 2d = 2 · {d} = {=2*d} m.", "υ = path / time = {=2*d} / {t} = {=2*d/t} m/s. (Common mistake: forgetting to double the path and getting {=d/t:1} m/s.)"],
          de: ["Der Schall läuft zur Wand und zurück: Gesamtweg 2d = 2 · {d} = {=2*d} m.", "υ = Weg / Zeit = {=2*d} / {t} = {=2*d/t} m/s. (Häufiger Fehler: den Weg nicht verdoppeln und {=d/t:1} m/s erhalten.)"],
        },
      },
      { // 3: yaklaşan araç, duvar
        vars: { u: { values: [10, 15, 20, 25] }, t: { values: [1, 2, 3, 4, 5, 6] } },
        where: ["(340 + u) * t / 2 == round((340 + u) * t / 2)", "340 * t / 2 != (340 + u) * t / 2 - 0", "(340 + u) * t / 2 >= 150"],
        answer: "(340 + u) * t / 2", unit: "m",
        distractors: ["340 * t / 2", "(340 - u) * t / 2", "(340 + u) * t", "340 * t / 2 + u * t"],
        text: {
          tr: "Dik bir kaya duvara doğru {u} m/s sabit süratle ilerleyen bir otomobil, korna çalıyor ve yankıyı kornaya bastıktan {t} saniye sonra duyuyor. Ses havada 340 m/s süratle yayıldığına göre otomobil korna çaldığı anda duvardan kaç m uzaktaydı?",
          en: "A car moving towards a steep rock wall at a constant {u} m/s sounds its horn and hears the echo {t} seconds after pressing it. If sound travels at 340 m/s in air, how far from the wall was the car at the moment it sounded the horn?",
          de: "Ein Auto fährt mit konstant {u} m/s auf eine steile Felswand zu, hupt und hört das Echo {t} Sekunden nach dem Hupen. Der Schall breitet sich in Luft mit 340 m/s aus. Wie weit war das Auto im Moment des Hupens von der Wand entfernt?",
        },
        steps: {
          tr: ["Ses duvara gidip arabaya geri dönerken araba da duvara yaklaşır. Hem sesin hem arabanın aldığı yolların toplamı, korna anındaki uzaklığın iki katıdır: 340 · t + u · t = 2d.", "2d = ({=340+u}) · {t} = {=(340+u)*t} m → d = {=(340+u)*t/2} m. (Sık hatalar: arabanın hareketini yok saymak ({=170*t} m); sürati 340 − u almak.)"],
          en: ["While the sound travels to the wall and back, the car also moves towards the wall. The distances covered by the sound and the car add up to twice the distance at the moment of the honk: 340 · t + u · t = 2d.", "2d = ({=340+u}) · {t} = {=(340+u)*t} m → d = {=(340+u)*t/2} m. (Common mistakes: ignoring the car's motion ({=170*t} m); using 340 − u.)"],
          de: ["Während der Schall zur Wand und zurück läuft, bewegt sich auch das Auto zur Wand. Die Strecken von Schall und Auto ergeben zusammen den doppelten Abstand im Moment des Hupens: 340 · t + u · t = 2d.", "2d = ({=340+u}) · {t} = {=(340+u)*t} m → d = {=(340+u)*t/2} m. (Häufige Fehler: die Bewegung des Autos ignorieren ({=170*t} m); 340 − u verwenden.)"],
        },
      },
      { // 4: yankıyla uyumlu el çırpma (tempo)
        vars: { n: { values: [20, 30, 40, 50, 60, 100, 120, 150, 200] } },
        where: ["10200 / n == round(10200 / n)", "10200 / n >= 50", "10200 / n <= 600"],
        answer: "10200 / n", unit: "m",
        distractors: ["5100 / n", "20400 / n", "340 / n", "10200 * n / 3600"],
        text: {
          tr: "Bir müzik öğrencisi, dik bir duvarın karşısında dakikada {n} kez el çırparak tempo tutuyor ve her el çırpışının yankısını, bir sonraki el çırpışıyla tam aynı anda duyuyor. Sesin havadaki sürati 340 m/s olduğuna göre öğrenci duvardan kaç m uzaktadır?",
          en: "A music student keeps a beat by clapping {n} times per minute facing a steep wall, and hears the echo of each clap exactly at the moment of the next clap. If the speed of sound in air is 340 m/s, how far from the wall is the student, in m?",
          de: "Eine Musikschülerin hält den Takt, indem sie {n}-mal pro Minute vor einer steilen Wand klatscht, und hört das Echo jedes Klatschens genau im Moment des nächsten Klatschens. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Wie weit ist sie von der Wand entfernt (in m)?",
        },
        steps: {
          tr: ["Ardışık el çırpmalar arası süre: t = 60 / {n} = {=60/n:3} s; yankı tam bu sürede geri dönüyor.", "Ses duvara gidip geri döner: 2d = υ · t → d = 340 · {=60/n:3} / 2 = {=10200/n:1} m. (Sık hatalar: ikiye bölmeyi unutmak; periyot yerine dakikadaki sayıyı kullanmak.)"],
          en: ["Time between successive claps: t = 60 / {n} = {=60/n:3} s; the echo returns in exactly this time.", "The sound goes to the wall and back: 2d = υ · t → d = 340 · {=60/n:3} / 2 = {=10200/n:1} m. (Common mistakes: forgetting to halve; using the number per minute instead of the period.)"],
          de: ["Zeit zwischen aufeinanderfolgenden Klatschern: t = 60 / {n} = {=60/n:3} s; das Echo kommt genau in dieser Zeit zurück.", "Der Schall läuft zur Wand und zurück: 2d = υ · t → d = 340 · {=60/n:3} / 2 = {=10200/n:1} m. (Häufige Fehler: das Halbieren vergessen; die Zahl pro Minute statt der Periode verwenden.)"],
        },
      },
      { // 5: yankının ayrı duyulması için en küçük uzaklık
        vars: { v: { values: [330, 340, 343] }, tau: { values: [0.1, 0.12, 0.15, 0.2] } },
        where: ["v * tau / 2 == round(v * tau / 2 * 10) / 10", "v * tau / 2 >= 15"],
        answer: "v * tau / 2", unit: "m",
        distractors: ["v * tau", "v / tau / 2", "v * tau / 4", "v * tau * 2"],
        text: {
          tr: "İnsan kulağı, ardışık iki sesi ancak aralarında en az {tau} saniye varsa ayrı ayrı algılayabilir. Bir tiyatro sahnesinde konuşan bir oyuncu, sesinin sahne arkasındaki sert duvardan yansımasını doğrudan sesten ayrı bir yankı olarak duyabilmek için duvardan en az kaç m uzakta olmalıdır? (Sesin havadaki sürati {v} m/s; oyuncunun kulağı ağzının hemen yanındadır.)",
          en: "The human ear can perceive two successive sounds as separate only if they are at least {tau} seconds apart. How far from a hard wall must an actor speaking on stage be at the minimum to hear the reflection of the voice as a separate echo from the direct sound? (Speed of sound in air {v} m/s; the actor's ear is right next to the mouth.)",
          de: "Das menschliche Ohr kann zwei aufeinanderfolgende Geräusche nur dann getrennt wahrnehmen, wenn mindestens {tau} Sekunden zwischen ihnen liegen. Wie weit muss ein auf der Bühne sprechender Schauspieler mindestens von einer harten Wand entfernt sein, um die Reflexion seiner Stimme als vom direkten Schall getrenntes Echo zu hören? (Schallgeschwindigkeit in Luft {v} m/s; das Ohr des Schauspielers ist direkt neben dem Mund.)",
        },
        steps: {
          tr: ["Yankının doğrudan sesten ayrılabilmesi için ses gidiş–dönüşte en az t = {tau} s harcamalıdır.", "2d = υ · t → d = {v} · {tau} / 2 = {=v*tau/2:2} m. (Sık hatalar: ikiye bölmeyi unutmak; gidiş yolunu iki katına çıkarmak.)"],
          en: ["For the echo to be separate from the direct sound, the round trip must take at least t = {tau} s.", "2d = υ · t → d = {v} · {tau} / 2 = {=v*tau/2:2} m. (Common mistakes: forgetting to halve; doubling the one-way path.)"],
          de: ["Damit das Echo vom direkten Schall getrennt ist, muss der Hin- und Rückweg mindestens t = {tau} s dauern.", "2d = υ · t → d = {v} · {tau} / 2 = {=v*tau/2:2} m. (Häufige Fehler: das Halbieren vergessen; den einfachen Weg verdoppeln.)"],
        },
      },
    ],
  });
})();
