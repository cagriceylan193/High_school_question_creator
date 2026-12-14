// FİZİK · Kuvvet (9. sınıf bankası, kolay) — aile-99 (#109): yayın uzaması (seri yaylar, doğal boy, kesilen yay) ve özdeş
// dinamometrelerin seri/paralel bağlanınca okudukları değerler.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile99.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Düşey zikzak yay: (x, y1) → (x, y2)
  const yay = (f, x, y1, y2, n = 8, w = 9) => {
    const pts = [[x, y1], [x, y1 + 6]], L = y2 - y1 - 12;
    for (let i = 0; i < n; i++) pts.push([x + (i % 2 ? -w : w), y1 + 6 + (L * (i + 0.5)) / n]);
    pts.push([x, y2 - 6], [x, y2]);
    return pts.slice(1).map((q, i) => f.line(pts[i][0], pts[i][1], q[0], q[1], "ln thick")).join("");
  };
  // Tavana asılı yay + yük; o.yaylar: [{x, L (piksel), et, yuk}]
  const yayFig = (f, o) => {
    const s = f.svg(340, 220), yt = 24;
    s.add(f.rect(20, yt - 10, 220, 10, "ghost"), f.line(20, yt, 240, yt, "ln thick"));
    o.yaylar.forEach((c) => {
      const yb = yt + c.L, yb2 = c.alt ? yb + c.alt.L : yb;
      s.add(yay(f, c.x, yt, yb));
      if (c.alt) s.add(f.dot(c.x, yb, 3), yay(f, c.x, yb, yb2), f.text(c.x + 18, yb + 16, c.alt.ad, { a: "start" }));
      if (c.yuk) s.add(f.rect(c.x - 20, yb2, 40, 28, "obj"), f.text(c.x, yb2 + 14, c.yuk, { size: 12 }));
      if (c.et && c.tam) s.add(f.dimV(c.x - 30, yt, yb, c.et, true));
      else if (c.et) { const yn = yt + (c.L0 || 60); s.add(f.dashed(c.x - 36, yn, c.x + 14, yn), f.dashed(c.x - 36, yb, c.x - 18, yb), f.dimV(c.x - 30, yn, yb, c.et, true)); }
      if (c.ad) s.add(f.text(c.x + 18, yt + 16, c.ad, { a: "start" }));
    });
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 26 + 20 * i, t, { a: "end" })));
    return s;
  };
  // Dinamometre gövdesi (dikdörtgen kutu, içinde okuma) — kutu merkezi (x, y)
  const dinamo = (f, x, y, et) => [f.rect(x - 16, y - 24, 32, 48, "obj"), f.line(x, y - 34, x, y - 24, "ln thick"), f.line(x, y + 24, x, y + 34, "ln thick"), f.text(x, y, et, { size: 12 })];
  const dinFig = (f, o) => {
    const s = f.svg(340, 230), yt = 20;
    s.add(f.rect(20, yt - 10, 180, 10, "ghost"), f.line(20, yt, 200, yt, "ln thick"));
    if (o.tip === "seri") {
      const x = 120;
      s.add(f.line(x, yt, x, yt + 20, "ln thick"), ...dinamo(f, x, yt + 54, o.et[0]), ...dinamo(f, x, yt + 122, o.et[1]), f.line(x, yt + 156, x, yt + 166, "ln thick"), f.rect(x - 24, yt + 166, 48, 30, "obj"), f.text(x, yt + 181, o.yuk, { size: 12 }));
    } else {
      const xa = 90, xb = 170, xm = 130;
      s.add(f.line(xa, yt, xa, yt + 20, "ln thick"), f.line(xb, yt, xb, yt + 20, "ln thick"), ...dinamo(f, xa, yt + 54, o.et[0]), ...dinamo(f, xb, yt + 54, o.et[1]),
        f.line(xa, yt + 88, xa, yt + 100, "ln thick"), f.line(xb, yt + 88, xb, yt + 100, "ln thick"), f.line(xa - 10, yt + 100, xb + 10, yt + 100, "ln thick"),
        f.line(xm, yt + 100, xm, yt + 130, "ln thick"), f.rect(xm - 24, yt + 130, 48, 30, "obj"), f.text(xm, yt + 145, o.yuk, { size: 12 }));
    }
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 70 + 20 * i, t, { a: "end" })));
    return s;
  };

  // ---------- Aile "kuvvet-yay-uzama" (9 | kuvvet | kolay) ----------
  QB.add({
    id: "fiz9-kuvvet-yay-uzama-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "kuvvet-yay-uzama",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 farklı iki yay uç uca (seri): toplam uzama
        vars: { kK: { values: [20, 25, 40, 50] }, kL: { values: [50, 80, 100, 200] }, G: { values: [2, 4, 5] } },
        where: ["kK != kL", tieYok("(G / kK + G / kL) * 100", 10)],
        answer: "(G / kK + G / kL) * 100",
        distractors: ["G / (kK + kL) * 100", "G / kK * 100", "(G / kK + G / kL) * 100 / 2", "G * (kK + kL) / 100"],
        figure: (v, f) => yayFig(f, { yaylar: [{ x: 120, L: 44 + 1.4 * (v.G / v.kK) * 100, ad: "K", alt: { L: 44 + 1.4 * (v.G / v.kL) * 100, ad: "L" }, yuk: v.G + " N" }], sag: ["k_K = " + v.kK + " N/m", "k_L = " + v.kL + " N/m", FC(f, "toplam uzama = ?", "total extension = ?", "Gesamtdehnung = ?")] }),
        text: X((w) => w("Esneklik sabitleri {kK} N/m ve {kL} N/m olan K ve L yayları uç uca eklenerek tavana asılıyor; alttaki L yayının ucuna ağırlığı {G} N olan bir cisim bağlanıyor. Yayların ağırlıkları önemsiz olduğuna göre iki yayın uzamalarının toplamı kaç cm olur?",
          "Springs K and L, with spring constants {kK} N/m and {kL} N/m, are joined end to end and hung from the ceiling; a body weighing {G} N is attached to the end of the lower spring L. If the springs' weights are negligible, what is the total extension of the two springs, in cm?",
          "Die Federn K und L mit den Federkonstanten {kK} N/m und {kL} N/m werden hintereinander an die Decke gehängt; an das Ende der unteren Feder L kommt ein Körper mit dem Gewicht {G} N. Wie groß ist die Summe der Dehnungen beider Federn in cm, wenn die Federn gewichtslos sind?")),
        steps: X((w) => [
          w("İki yay da aynı {G} N'luk kuvvetle gerilir: x<sub>K</sub> = {G}/{kK} = {=G/kK*100:1} cm, x<sub>L</sub> = {G}/{kL} = {=G/kL*100:1} cm.", "Both springs are pulled by the same {G} N force: x<sub>K</sub> = {G}/{kK} = {=G/kK*100:1} cm, x<sub>L</sub> = {G}/{kL} = {=G/kL*100:1} cm.", "Beide Federn werden mit derselben Kraft von {G} N gedehnt: x<sub>K</sub> = {G}/{kK} = {=G/kK*100:1} cm, x<sub>L</sub> = {G}/{kL} = {=G/kL*100:1} cm."),
          w("Toplam = {=(G/kK+G/kL)*100:1} cm.", "Total = {=(G/kK+G/kL)*100:1} cm.", "Summe = {=(G/kK+G/kL)*100:1} cm.")]),
      },
      { // k2 iki ölçümden yayın doğal boyu
        vars: { L0: { values: [10, 12, 15, 20] }, d: { values: [1, 2, 3, 4] }, m1: { values: [100, 200] }, m2: { values: [300, 400, 500] }, L1: "L0 + d * m1 / 100", L2: "L0 + d * m2 / 100" },
        answer: "L1 - (L2 - L1) * m1 / (m2 - m1)",
        distractors: ["L1 - (L2 - L1) * m2 / (m2 - m1)", "L2 - (L2 - L1) * m1 / (m2 - m1)", "(L1 + L2) / 2", "L1 - (L2 - L1) * m1 / m2"],
        figure: (v, f) => yayFig(f, { yaylar: [{ x: 80, tam: true, L: 3.2 * v.L1, et: "L₁ = " + v.L1 + " cm", yuk: v.m1 + " g" }, { x: 200, tam: true, L: 3.2 * v.L2, et: "L₂ = " + v.L2 + " cm", yuk: v.m2 + " g" }], sag: ["L₀ = ?"] }),
        text: X((w) => w("Bir yaya {m1} g kütleli cisim asıldığında yayın boyu {L1} cm, aynı yaya {m2} g kütleli cisim asıldığında boyu {L2} cm oluyor. Yay esneklik sınırı içinde kaldığına göre yayın doğal (yüksüz) boyu kaç cm'dir?",
          "When a body of mass {m1} g hangs from a spring the spring is {L1} cm long, and when a body of mass {m2} g hangs from the same spring it is {L2} cm long. If the spring stays within its elastic limit, what is its natural (unloaded) length, in cm?",
          "Mit einem Körper der Masse {m1} g ist eine Feder {L1} cm lang, mit einem Körper der Masse {m2} g ist dieselbe Feder {L2} cm lang. Wie groß ist ihre natürliche (unbelastete) Länge in cm, wenn sie im elastischen Bereich bleibt?")),
        steps: X((w) => [
          w("Kütle {=m2-m1} g artınca boy {=L2-L1} cm artıyor; her 1 g için {=(L2-L1)/(m2-m1)} cm.", "When the mass increases by {=m2-m1} g the length increases by {=L2-L1} cm; that is {=(L2-L1)/(m2-m1)} cm per gram.", "Steigt die Masse um {=m2-m1} g, nimmt die Länge um {=L2-L1} cm zu, also {=(L2-L1)/(m2-m1)} cm pro Gramm."),
          w("{m1} g'lık yükün uzattığı: {=(L2-L1)*m1/(m2-m1)} cm → L₀ = {L1} − {=(L2-L1)*m1/(m2-m1)} = {=L1-(L2-L1)*m1/(m2-m1):1} cm.", "Extension caused by {m1} g: {=(L2-L1)*m1/(m2-m1)} cm → L₀ = {L1} − {=(L2-L1)*m1/(m2-m1)} = {=L1-(L2-L1)*m1/(m2-m1):1} cm.", "Dehnung durch {m1} g: {=(L2-L1)*m1/(m2-m1)} cm → L₀ = {L1} − {=(L2-L1)*m1/(m2-m1)} = {=L1-(L2-L1)*m1/(m2-m1):1} cm.")]),
      },
      { // k3 toplam boy
        vars: { L0: { values: [12, 15, 18, 20] }, k: { values: [20, 25, 40, 50] }, F: { values: [2, 4, 5, 6] } },
        where: [tieYok("L0 + F / k * 100", 10)],
        answer: "L0 + F / k * 100",
        distractors: ["F / k * 100", "L0 - F / k * 100", "L0 + F * k / 100", "L0 + F / k"],
        figure: (v, f) => yayFig(f, { yaylar: [{ x: 120, tam: true, L: 70 + 3 * (v.L0 + (v.F / v.k) * 100), et: "L = ?", yuk: v.F + " N" }], sag: ["k = " + v.k + " N/m", "L₀ = " + v.L0 + " cm"] }),
        text: X((w) => w("Doğal boyu {L0} cm ve esneklik sabiti {k} N/m olan bir yayın ucuna {F} N ağırlığında bir cisim asılıyor. Cisim dengedeyken yayın toplam boyu kaç cm olur?",
          "A body weighing {F} N hangs from a spring of natural length {L0} cm and spring constant {k} N/m. What is the total length of the spring, in cm, when the body is in equilibrium?",
          "An eine Feder mit der natürlichen Länge {L0} cm und der Federkonstante {k} N/m wird ein Körper mit dem Gewicht {F} N gehängt. Wie lang ist die Feder im Gleichgewicht insgesamt in cm?")),
        steps: X((w) => [
          w("Uzama x = F/k = {F}/{k} = {=F/k} m = {=F/k*100} cm.", "Extension x = F/k = {F}/{k} = {=F/k} m = {=F/k*100} cm.", "Dehnung x = F/k = {F}/{k} = {=F/k} m = {=F/k*100} cm."),
          w("L = {L0} + {=F/k*100} = {=L0+F/k*100:1} cm.", "L = {L0} + {=F/k*100} = {=L0+F/k*100:1} cm.", "L = {L0} + {=F/k*100} = {=L0+F/k*100:1} cm.")]),
      },
      { // k4 iki yay: aynı yükte uzama oranından yay sabiti oranı
        vars: { xa: { values: [3, 4, 6, 8] }, xb: { values: [5, 9, 10, 12] } },
        where: ["xa != xb", tieYok("xb / xa", 100)],
        answer: "xb / xa", unit: "", decimals: 2,
        distractors: ["xa / xb", "xb - xa", "xb / xa / 2", "(xa + xb) / xa"],
        figure: (v, f) => yayFig(f, { yaylar: [{ x: 80, L: 60 + 6 * v.xa, et: v.xa + " cm", yuk: "G", ad: "K" }, { x: 190, L: 60 + 6 * v.xb, et: v.xb + " cm", yuk: "G", ad: "L" }], sag: ["k_K / k_L = ?"] }),
        text: X((w) => w("K ve L yaylarının her birine aynı G ağırlıklı cisim asıldığında K yayı {xa} cm, L yayı {xb} cm uzuyor. K yayının esneklik sabitinin L yayınınkine oranı kaçtır?",
          "When the same body of weight G hangs from each of the springs K and L, spring K extends {xa} cm and spring L extends {xb} cm. What is the ratio of the spring constant of K to that of L?",
          "Hängt man denselben Körper mit dem Gewicht G jeweils an die Federn K und L, dehnt sich K um {xa} cm und L um {xb} cm. Wie groß ist das Verhältnis der Federkonstante von K zu der von L?")),
        steps: X((w) => [
          w("Aynı kuvvette k·x sabittir: k<sub>K</sub>·{xa} = k<sub>L</sub>·{xb}.", "With the same force k·x is constant: k<sub>K</sub>·{xa} = k<sub>L</sub>·{xb}.", "Bei gleicher Kraft ist k·x konstant: k<sub>K</sub>·{xa} = k<sub>L</sub>·{xb}."),
          w("k<sub>K</sub>/k<sub>L</sub> = {xb}/{xa} = {=xb/xa:2}.", "k<sub>K</sub>/k<sub>L</sub> = {xb}/{xa} = {=xb/xa:2}.", "k<sub>K</sub>/k<sub>L</sub> = {xb}/{xa} = {=xb/xa:2}.")]),
      },
      { // k5 yay eşit parçalara kesiliyor: bir parçanın uzaması
        vars: { x: { values: [6, 8, 9, 12] }, m: { values: [200, 300, 400] }, n: { values: [2, 3] }, m2: { values: [200, 300, 500, 600] } },
        where: [tieYok("x * m2 / (m * n)", 10)],
        answer: "x * m2 / (m * n)",
        distractors: ["x * m2 / m", "x * m2 * n / m", "x / n", "x * m / (m2 * n)"],
        figure: (v, f) => yayFig(f, { yaylar: [{ x: 80, L: 60 + 4 * v.x, et: v.x + " cm", yuk: v.m + " g" }, { x: 200, L0: 60 / v.n, L: 60 / v.n + (4 * v.x * v.m2) / (v.m * v.n), et: "?", yuk: v.m2 + " g" }], sag: [FC(f, "1/" + v.n + " parça", "1/" + v.n + " piece", "1/" + v.n + "-Stück")] }),
        text: X((w) => w("Bir yaya {m} g kütleli cisim asıldığında yay {x} cm uzuyor. Yay {n} eşit parçaya kesiliyor ve parçalardan birine {m2} g kütleli bir cisim asılıyor. Bu parça kaç cm uzar? (Yaylar esneklik sınırı içinde kalıyor.)",
          "A spring extends {x} cm when a body of mass {m} g hangs from it. The spring is cut into {n} equal pieces, and a body of mass {m2} g is hung from one of the pieces. How many cm does this piece extend? (The springs stay within their elastic limit.)",
          "Eine Feder dehnt sich um {x} cm, wenn ein Körper der Masse {m} g an ihr hängt. Die Feder wird in {n} gleiche Stücke geschnitten, und an eines davon wird ein Körper der Masse {m2} g gehängt. Um wie viele cm dehnt sich dieses Stück? (Alle bleiben im elastischen Bereich.)")),
        steps: X((w) => [
          w("Yayın her bölümü aynı kuvvetle eşit uzar; {m} g ile 1/{n} boyundaki parça {=x/n:2} cm uzardı (parçanın esneklik sabiti {n} katıdır).", "Each part of the spring stretches equally under the same force; with {m} g a piece 1/{n} as long would extend {=x/n:2} cm (its spring constant is {n} times as large).", "Jeder Teil der Feder dehnt sich bei gleicher Kraft gleich; ein Stück von 1/{n} der Länge würde sich mit {m} g um {=x/n:2} cm dehnen (seine Federkonstante ist {n}-mal so groß)."),
          w("{m2} g ile: {=x/n:2}·{m2}/{m} = {=x*m2/(m*n):1} cm.", "With {m2} g: {=x/n:2}·{m2}/{m} = {=x*m2/(m*n):1} cm.", "Mit {m2} g: {=x/n:2}·{m2}/{m} = {=x*m2/(m*n):1} cm.")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-dinamometre-seri-paralel" (9 | kuvvet | kolay) ----------
  QB.add({
    id: "fiz9-kuvvet-dinamometre-seri-paralel-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "kuvvet-dinamometre-seri-paralel",
    unit: "N", decimals: 1,
    scenarios: [
      { // k1 seri: her biri G okur
        vars: { m: { values: [0.5, 0.8, 1.2, 1.5, 2] } },
        answer: "m * 10",
        distractors: ["m * 10 / 2", "m * 10 * 2", "m", "m * 10 / 4"],
        figure: (v, f) => dinFig(f, { tip: "seri", et: ["?", ""], yuk: f.n(v.m) + " kg" }),
        text: X((w) => w("Ağırlıkları önemsiz, özdeş iki dinamometre şekildeki gibi uç uca eklenip tavana asılıyor ve alttakine {m} kg kütleli bir cisim bağlanıyor. Üstteki dinamometre kaç N gösterir? (g = 10 m/s²)",
          "Two identical spring balances of negligible weight are hooked end to end and hung from the ceiling, as shown, and a body of mass {m} kg hangs from the lower one. What does the upper spring balance read, in N? (g = 10 m/s²)",
          "Zwei gleiche Federwaagen mit vernachlässigbarem Gewicht werden wie abgebildet hintereinander an die Decke gehängt, und an die untere wird ein Körper der Masse {m} kg gehängt. Was zeigt die obere Federwaage in N an? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Uç uca bağlı dinamometrelerin her birinden aynı kuvvet geçer: cismin ağırlığı.", "The same force passes through each balance hooked end to end: the body's weight.", "Durch jede der hintereinander gehängten Federwaagen geht dieselbe Kraft: das Gewicht des Körpers."),
          w("G = {m}·10 = {=m*10:1} N; üstteki de {=m*10:1} N gösterir.", "G = {m}·10 = {=m*10:1} N; the upper one also reads {=m*10:1} N.", "G = {m}·10 = {=m*10:1} N; auch die obere zeigt {=m*10:1} N.")]),
      },
      { // k2 paralel simetrik: G/2
        vars: { G: { values: [6, 9, 12, 15, 20] } },
        answer: "G / 2",
        distractors: ["G", "G * 2", "G / 4", "G / 3"],
        figure: (v, f) => dinFig(f, { tip: "paralel", et: ["?", "?"], yuk: v.G + " N" }),
        text: X((w) => w("Ağırlığı {G} N olan bir cisim, ağırlığı önemsiz yatay bir çubuğun ortasına asılıyor. Çubuk iki ucundan özdeş iki dinamometreyle tavana asılmıştır ve dinamometreler düşeydir. Dinamometrelerden biri kaç N gösterir?",
          "A body weighing {G} N hangs from the middle of a light horizontal bar. The bar is hung from the ceiling at both ends by two identical vertical spring balances. What does one of the spring balances read, in N?",
          "Ein Körper mit dem Gewicht {G} N hängt in der Mitte eines leichten waagerechten Stabes. Der Stab hängt an beiden Enden an zwei gleichen, senkrechten Federwaagen an der Decke. Was zeigt eine der Federwaagen in N an?")),
        steps: X((w) => [
          w("Dengede iki dinamometrenin kuvvetlerinin toplamı ağırlığa eşittir; cisim ortada olduğundan kuvvetler eşittir.", "At equilibrium the two balance forces add up to the weight; the body is in the middle, so the forces are equal.", "Im Gleichgewicht ergeben die beiden Kräfte zusammen das Gewicht; der Körper hängt in der Mitte, also sind sie gleich."),
          w("F = {G}/2 = {=G/2:1} N.", "F = {G}/2 = {=G/2:1} N.", "F = {G}/2 = {=G/2:1} N.")]),
      },
      { // k3 paralel: biri okunuyor, ağırlık isteniyor
        vars: { F1: { values: [3.5, 4, 6, 7.5, 9] } },
        answer: "2 * F1",
        distractors: ["F1", "F1 / 2", "4 * F1", "F1 + 2"],
        figure: (v, f) => dinFig(f, { tip: "paralel", et: [f.n(v.F1) + " N", ""], yuk: "G = ?" }),
        text: X((w) => w("Ağırlığı önemsiz yatay bir çubuk iki ucundan özdeş, düşey iki dinamometreyle tavana asılıyor ve çubuğun tam ortasına bir cisim bağlanıyor. Dinamometrelerden biri {F1} N gösterdiğine göre cismin ağırlığı kaç N'dur?",
          "A light horizontal bar is hung from the ceiling at both ends by two identical vertical spring balances, and a body is attached exactly at its middle. If one spring balance reads {F1} N, what is the weight of the body, in N?",
          "Ein leichter waagerechter Stab hängt an beiden Enden an zwei gleichen, senkrechten Federwaagen an der Decke, und genau in seiner Mitte wird ein Körper befestigt. Eine Federwaage zeigt {F1} N. Wie groß ist das Gewicht des Körpers in N?")),
        steps: X((w) => [
          w("Simetri nedeniyle iki dinamometre aynı değeri gösterir: ikisi de {F1} N.", "By symmetry both balances read the same: {F1} N each.", "Wegen der Symmetrie zeigen beide dasselbe: je {F1} N."),
          w("G = {F1} + {F1} = {=2*F1:1} N.", "G = {F1} + {F1} = {=2*F1:1} N.", "G = {F1} + {F1} = {=2*F1:1} N.")]),
      },
      { // k4 seri: alttaki dinamometrenin ağırlığı önemli
        vars: { m: { values: [1, 1.5, 2, 2.5] }, gd: { values: [0.5, 1, 1.5] } },
        answer: "m * 10 + gd",
        distractors: ["m * 10", "m * 10 - gd", "m * 10 + 2 * gd", "(m * 10 + gd) / 2"],
        figure: (v, f) => dinFig(f, { tip: "seri", et: ["?", ""], yuk: f.n(v.m) + " kg", sag: [FC(f, "her dinamometre: ", "each balance: ", "jede Federwaage: ") + f.n(v.gd) + " N"] }),
        text: X((w) => w("Her birinin ağırlığı {gd} N olan özdeş iki dinamometre uç uca eklenip tavana asılıyor; alttaki dinamometreye {m} kg kütleli bir cisim bağlanıyor. Üstteki dinamometre kaç N gösterir? (g = 10 m/s²; dinamometrelerin ölçeği kendi ağırlıkları gösterilmeyecek şekilde sıfırlanmıştır.)",
          "Two identical spring balances, each weighing {gd} N, are hooked end to end and hung from the ceiling; a body of mass {m} kg hangs from the lower one. What does the upper spring balance read, in N? (g = 10 m/s²; each balance is zeroed so that it does not show its own weight.)",
          "Zwei gleiche Federwaagen mit je {gd} N Gewicht werden hintereinander an die Decke gehängt; an die untere wird ein Körper der Masse {m} kg gehängt. Was zeigt die obere Federwaage in N an? (g = 10 m/s²; jede Waage ist so genullt, dass sie ihr eigenes Gewicht nicht anzeigt.)")),
        steps: X((w) => [
          w("Üstteki dinamometrenin yayını, altındaki her şeyin ağırlığı çeker: cisim + alttaki dinamometre.", "The spring of the upper balance is pulled by the weight of everything below it: the body plus the lower balance.", "Die Feder der oberen Waage trägt das Gewicht von allem darunter: Körper plus untere Waage."),
          w("F = {m}·10 + {gd} = {=m*10+gd:1} N.", "F = {m}·10 + {gd} = {=m*10+gd:1} N.", "F = {m}·10 + {gd} = {=m*10+gd:1} N.")]),
      },
      { // k5 seri ve tek yay uzaması: seri bağlı iki özdeş yayın toplam uzaması
        vars: { x1: { values: [2, 2.5, 3, 4] } },
        answer: "2 * x1", unit: "cm",
        distractors: ["x1", "x1 / 2", "4 * x1", "x1 + 1"],
        figure: (v, f) => dinFig(f, { tip: "seri", et: ["", ""], yuk: "G", sag: [FC(f, "tek başına uzama: ", "alone: ", "allein: ") + f.n(v.x1) + " cm", FC(f, "toplam uzama = ?", "total extension = ?", "Gesamtdehnung = ?")] }),
        text: X((w) => w("Bir dinamometrenin yayı G ağırlıklı cisim asıldığında {x1} cm uzuyor. Özdeş iki dinamometre uç uca eklenip aynı cisim alttakine asılırsa iki yayın uzamalarının toplamı kaç cm olur? (Dinamometrelerin ağırlıkları önemsizdir.)",
          "The spring of a spring balance extends {x1} cm when a body of weight G hangs from it. If two identical balances are hooked end to end and the same body hangs from the lower one, what is the sum of the extensions of the two springs, in cm? (The balances' weights are negligible.)",
          "Die Feder einer Federwaage dehnt sich um {x1} cm, wenn ein Körper mit dem Gewicht G daran hängt. Hängt man zwei gleiche Federwaagen hintereinander und denselben Körper an die untere, wie groß ist die Summe der Dehnungen beider Federn in cm? (Das Gewicht der Federwaagen ist vernachlässigbar.)")),
        steps: X((w) => [
          w("Uç uca bağlı yayların her birinden G kuvveti geçer; her yay {x1} cm uzar.", "Each spring in the chain carries the force G; each extends {x1} cm.", "Jede Feder der Kette trägt die Kraft G; jede dehnt sich um {x1} cm."),
          w("Toplam uzama = 2·{x1} = {=2*x1:1} cm.", "Total extension = 2·{x1} = {=2*x1:1} cm.", "Gesamtdehnung = 2·{x1} = {=2*x1:1} cm.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
