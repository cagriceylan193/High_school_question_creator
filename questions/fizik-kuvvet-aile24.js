// FİZİK · kuvvet ve hareket (11. sınıf, kolay) — aile-24 (#33): bileşke kuvvet, grafikten Newton'un ikinci yasası, masa ve makara.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile24.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // yanKuvvet: zeminde bir cisim, sağa ve sola kuvvet okları. o: {kind, zem, sag: [[yazı, uzunluk]], sol: [[yazı, uzunluk]], ust (kütle yazısı), alt, ust2}
  function yanKuvvet(f, o) {
    const s = f.svg(360, 170), yz = 130, x0 = 170, w = 60, h = 44;
    s.add(f.zemin(o.zem || "plain", 10, 350, yz), f.nesne(o.kind || "crate", x0, yz - h, w, h, ""));
    if (o.ust) s.add(f.text(x0 + w / 2, yz - h - 12, o.ust, { halo: true }));
    (o.sag || []).forEach(([et, L], i) => {
      const y = yz - h / 2 - 10 + i * 20;
      s.add(f.arrow(x0 + w, y, x0 + w + L, y, "acc", 8), f.text(x0 + w + L + 6, y, et, { a: "start", halo: true }));
    });
    (o.sol || []).forEach(([et, L], i) => {
      const y = yz - h / 2 - 10 + i * 20;
      s.add(f.arrow(x0, y, x0 - L, y, "acc", 8), f.text(x0 - L - 6, y, et, { a: "end", halo: true }));
    });
    if (o.ust2) s.add(f.text(20, 18, o.ust2, { a: "start", cls: "mut", halo: true }));
    if (o.alt) s.add(f.text(x0 + w / 2, 160, o.alt, { cls: "b", halo: true }));
    return s;
  }

  // masaMakara: sürtünmesiz/sürtünmeli masa, üstünde blok; ip masanın kenarındaki makaradan geçip asılı cisme gider.
  function masaMakara(f, o) {
    const s = f.svg(340, 200), ym = 80, xk = 250, r = 10, bw = 64, bh = 34, x0 = 80, yi = ym - 2 * r;
    s.add(f.rect(20, ym, xk - 20, 14, "obj"), f.line(40, ym + 14, 40, 194, "ln thick"), f.line(xk - 20, ym + 14, xk - 20, 194, "ln thick"), f.ground(10, 330, 194));
    s.add(f.line(xk - 8, ym, xk, ym - r), f.makara(xk, ym - r, r));
    s.add(f.nesne("crate", x0, ym - bh, bw, bh, ""), f.text(x0 + bw / 2, ym - bh - 12, o.m1, { halo: true }));
    s.add(f.line(x0 + bw, yi, xk, yi), f.line(xk + r, ym - r, xk + r, 128));
    s.add(f.rect(xk + r - 25, 128, 50, 34, "obj", 3), f.text(xk + r, 145, o.m2, { halo: true }));
    if (o.ust) s.add(f.text(20, 18, o.ust, { a: "start", cls: "mut", halo: true }));
    if (o.alt) s.add(f.text(140, 140, o.alt, { cls: "b", halo: true }));
    if (o.ek) s.add(o.ek);
    return s;
  }

  // ---------- Aile "kuvvet-bileske-ivme" (11 | kuvvet | kolay): birden çok kuvvetin bileşkesi ve ivme ----------
  QB.add({
    id: "fiz11-kuvvet-bileske-ivme-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
    aile: "kuvvet-bileske-ivme",
    unit: "m/s²",
    scenarios: [
      { // k1 buz üstünde sandık, iki kişi zıt yönde çekiyor
        vars: { F1: { values: [300, 400, 500] }, F2: { values: [150, 200, 250] }, m: { values: [50, 75, 100] } },
        where: [E2("(F1 - F2) / m")],
        answer: "(F1 - F2) / m", decimals: 2,
        distractors: ["(F1 + F2) / m", "F1 / m", "(F1 - F2) * m / 1000", "F2 / m"],
        figure: (v, f) => yanKuvvet(f, { zem: "buz", sag: [[f.n(v.F1) + " N", 60]], sol: [[f.n(v.F2) + " N", 40]], ust: f.n(v.m) + " kg", ust2: FC(f, "sürtünmesiz buz", "frictionless ice", "reibungsfreies Eis"), alt: "a = ?" }),
        text: X((w) => w("Sürtünmesiz bir buz pistinde duran {m} kg kütleli bir sandığa bağlı iki ipten biri sağa doğru {F1} N, diğeri sola doğru {F2} N'luk yatay kuvvetle çekiliyor. Sandığın ivmesinin büyüklüğü kaç m/s²'dir?",
          "A {m} kg crate stands on a frictionless ice rink. One of two ropes tied to it is pulled to the right with a horizontal force of {F1} N, the other to the left with {F2} N. What is the magnitude of the crate's acceleration, in m/s²?",
          "Eine Kiste von {m} kg steht auf reibungsfreiem Eis. An ihr wird mit einem Seil horizontal mit {F1} N nach rechts, mit einem anderen mit {F2} N nach links gezogen. Wie groß ist die Beschleunigung, in m/s²?")),
        steps: X((w) => [
          w("Zıt yönlü kuvvetlerin bileşkesi: F (net) = {F1} − {F2} = {=F1-F2} N (sağa).", "The opposite forces give F (net) = {F1} − {F2} = {=F1-F2} N (to the right).", "Gegengerichtete Kräfte: F (netto) = {F1} − {F2} = {=F1-F2} N (nach rechts)."),
          w("a = F (net) / m = {=F1-F2} / {m} = {=(F1-F2)/m:2} m/s².", "a = F (net) / m = {=F1-F2} / {m} = {=(F1-F2)/m:2} m/s².", "a = F (netto) / m = {=F1-F2} / {m} = {=(F1-F2)/m:2} m/s².")]),
      },
      { // k2 iki römorkör birbirine dik çekiyor (3-4-5)
        vars: { i: { values: [1, 2, 3, 4] }, F1: "pick(i, 6, 9, 12, 15)", F2: "pick(i, 8, 12, 16, 20)", M: { values: [10, 20, 25, 50] } },
        where: [E2("5 * F1 / 3 / M")],
        answer: "sqrt(F1 * F1 + F2 * F2) / M", decimals: 2,
        distractors: ["(F1 + F2) / M", "(F2 - F1) / M", "F2 / M", "sqrt(F1 * F1 + F2 * F2) / (2 * M)"],
        figure: (v, f) => {
          const s = f.svg(340, 190), cx = 120, cy = 120;
          s.add(f.poly([[cx - 60, cy - 14], [cx + 30, cy - 14], [cx + 52, cy], [cx + 30, cy + 14], [cx - 60, cy + 14]], "obj"),
            f.arrow(cx + 52, cy, cx + 52 + 7 * v.F2 / v.F1 * 12, cy, "acc", 8), f.text(cx + 58 + 7 * v.F2 / v.F1 * 12, cy + 14, f.n(v.F2) + " kN", { a: "start", halo: true }),
            f.arrow(cx, cy - 14, cx, cy - 14 - 7 * 12, "acc", 8), f.text(cx + 8, cy - 14 - 7 * 12, f.n(v.F1) + " kN", { a: "start", halo: true }),
            f.text(cx - 15, cy + 32, f.n(v.M) + " t", { halo: true }), f.text(20, 178, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut", halo: true }),
            f.text(260, 176, "a = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Limanda durgun hâldeki {M} tonluk bir gemiyi iki römorkör yatay doğrultuda, birbirine dik iplerle çekiyor: biri {F1} kN, diğeri {F2} kN kuvvet uyguluyor. Suyun direnci önemsiz olduğuna göre gemi harekete başlarken ivmesinin büyüklüğü kaç m/s²'dir? (1 t = 1000 kg)",
          "Two tugboats pull a {M}-tonne ship that is at rest in the harbour, using horizontal ropes at right angles to each other: one exerts {F1} kN, the other {F2} kN. Ignoring water resistance, what is the magnitude of the ship's acceleration as it starts to move, in m/s²? (1 t = 1000 kg)",
          "Zwei Schlepper ziehen ein ruhendes Schiff von {M} t mit horizontalen, zueinander senkrechten Seilen: einer mit {F1} kN, der andere mit {F2} kN. Ohne Wasserwiderstand: Wie groß ist die Beschleunigung beim Anfahren, in m/s²? (1 t = 1000 kg)")),
        steps: X((w) => [
          w("Dik kuvvetlerin bileşkesi: F = √({F1}² + {F2}²) = {=sqrt(F1*F1+F2*F2)} kN.", "Resultant of perpendicular forces: F = √({F1}² + {F2}²) = {=sqrt(F1*F1+F2*F2)} kN.", "Resultierende senkrechter Kräfte: F = √({F1}² + {F2}²) = {=sqrt(F1*F1+F2*F2)} kN."),
          w("a = F / m = {=1000*sqrt(F1*F1+F2*F2)} N / {=1000*M} kg = {=sqrt(F1*F1+F2*F2)/M:2} m/s².", "a = F / m = {=1000*sqrt(F1*F1+F2*F2)} N / {=1000*M} kg = {=sqrt(F1*F1+F2*F2)/M:2} m/s².", "a = F / m = {=1000*sqrt(F1*F1+F2*F2)} N / {=1000*M} kg = {=sqrt(F1*F1+F2*F2)/M:2} m/s².")]),
      },
      { // k3 iki çocuk aynı yönde itiyor, zemin sürtünmesi geriye
        vars: { F1: { values: [60, 80, 100] }, F2: { values: [40, 50, 70] }, fr: { values: [50, 60, 90] }, m: { values: [20, 25, 40] } },
        where: ["F1 + F2 > fr", E2("(F1 + F2 - fr) / m")],
        answer: "(F1 + F2 - fr) / m", decimals: 2,
        distractors: ["(F1 + F2) / m", "(F1 + F2 + fr) / m", "(F1 - F2 - fr) / m", "(F1 + F2 - fr) / (2 * m)"],
        figure: (v, f) => yanKuvvet(f, { kind: "wardrobe", sag: [[f.n(v.F1) + " N", 54], [f.n(v.F2) + " N", 40]], sol: [[FC(f, "sürtünme ", "friction ", "Reibung ") + f.n(v.fr) + " N", 46]], ust: f.n(v.m) + " kg", alt: "a = ?" }),
        text: X((w) => w("Kütlesi {m} kg olan bir dolabı iki çocuk aynı yönde itiyor: biri {F1} N, diğeri {F2} N'luk yatay kuvvet uyguluyor. Zeminin dolaba uyguladığı sürtünme kuvveti {fr} N'dur. Dolabın ivmesi kaç m/s²'dir?",
          "Two children push a {m} kg cupboard in the same direction: one exerts a horizontal force of {F1} N, the other {F2} N. The friction force of the floor on the cupboard is {fr} N. What is the cupboard's acceleration, in m/s²?",
          "Zwei Kinder schieben einen Schrank von {m} kg in dieselbe Richtung: eines mit {F1} N, das andere mit {F2} N horizontal. Die Reibungskraft des Bodens beträgt {fr} N. Wie groß ist die Beschleunigung des Schranks, in m/s²?")),
        steps: X((w) => [
          w("F (net) = {F1} + {F2} − {fr} = {=F1+F2-fr} N.", "F (net) = {F1} + {F2} − {fr} = {=F1+F2-fr} N.", "F (netto) = {F1} + {F2} − {fr} = {=F1+F2-fr} N."),
          w("a = {=F1+F2-fr} / {m} = {=(F1+F2-fr)/m:2} m/s².", "a = {=F1+F2-fr} / {m} = {=(F1+F2-fr)/m:2} m/s².", "a = {=F1+F2-fr} / {m} = {=(F1+F2-fr)/m:2} m/s².")]),
      },
      { // k4 iki köpek, ipler arası 120°: bileşke F
        vars: { F: { values: [120, 150, 180, 200, 240] }, m: { values: [40, 50, 60, 80] } },
        where: [E2("F / m")],
        answer: "F / m", decimals: 2,
        distractors: ["2 * F / m", "1.7 * F / m", "F / (2 * m)", "0.5 * F / m"],
        figure: (v, f) => {
          const s = f.svg(340, 190), cx = 110, cy = 100, L = 80;
          s.add(f.nesne("sled", cx - 50, cy - 16, 50, 32, ""), f.text(cx - 25, cy + 32, f.n(v.m) + " kg", { halo: true }),
            f.arrow(cx, cy, cx + L * Math.cos(Math.PI / 3), cy - L * Math.sin(Math.PI / 3), "acc", 8), f.arrow(cx, cy, cx + L * Math.cos(Math.PI / 3), cy + L * Math.sin(Math.PI / 3), "acc", 8),
            f.text(cx + L * 0.5 + 8, cy - L * 0.87 + 4, f.n(v.F) + " N", { a: "start", halo: true }), f.text(cx + L * 0.5 + 8, cy + L * 0.87 - 4, f.n(v.F) + " N", { a: "start", halo: true }),
            f.text(cx + 34, cy, "120°", { a: "start", cls: "mut", halo: true }), f.text(20, 18, FC(f, "üstten görünüş, sürtünmesiz", "top view, frictionless", "Draufsicht, reibungsfrei"), { a: "start", cls: "mut", halo: true }),
            f.text(270, 100, "a = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Sürtünmesi önemsiz, buzla kaplı yatay bir yolda duran {m} kg kütleli bir kızağı iki köpek, aralarında 120° açı bulunan yatay iplerle çekiyor; her köpek {F} N'luk kuvvet uyguluyor. Kızağın ivmesinin büyüklüğü kaç m/s²'dir?",
          "On a horizontal, ice-covered road with negligible friction, two dogs pull a {m} kg sled with horizontal ropes that make 120° with each other; each dog exerts {F} N. What is the magnitude of the sled's acceleration, in m/s²?",
          "Auf einem waagerechten, vereisten Weg ohne nennenswerte Reibung ziehen zwei Hunde einen Schlitten von {m} kg mit horizontalen Seilen, die 120° einschließen; jeder Hund zieht mit {F} N. Wie groß ist die Beschleunigung, in m/s²?")),
        steps: X((w) => [
          w("Eşit büyüklükte ve aralarında 120° olan iki kuvvetin bileşkesi, her birine eşittir: F (net) = {F} N.", "Two equal forces 120° apart have a resultant equal to each: F (net) = {F} N.", "Zwei gleich große Kräfte im Winkel 120° ergeben eine Resultierende gleich jeder: F (netto) = {F} N."),
          w("a = {F} / {m} = {=F/m:2} m/s².", "a = {F} / {m} = {=F/m:2} m/s².", "a = {F} / {m} = {=F/m:2} m/s².")]),
      },
      { // k5 roket arabası: itme, sürtünme ve ölçülen ivmeden kütle
        vars: { Fi: { values: [12, 15, 18, 24] }, fr: { values: [2, 3, 4, 6] }, a: { values: [2, 2.5, 4, 5] } },
        where: ["Fi > fr", E2("(Fi - fr) / a")],
        answer: "(Fi - fr) / a", decimals: 2, unit: "kg",
        distractors: ["Fi / a", "(Fi + fr) / a", "(Fi - fr) * a", "a / (Fi - fr)"],
        figure: (v, f) => yanKuvvet(f, { kind: "cart", zem: "ray", sag: [[FC(f, "itme ", "thrust ", "Schub ") + f.n(v.Fi) + " N", 54]], sol: [[FC(f, "sürtünme ", "friction ", "Reibung ") + f.n(v.fr) + " N", 34]], ust: "a = " + f.n(v.a) + " m/s²", alt: "m = ?" }),
        text: X((w) => w("Bir okul yarışmasındaki roket motorlu araba, rayda {Fi} N'luk itme kuvvetiyle ilerliyor; ray ve hava arabaya toplam {fr} N'luk geri yönde kuvvet uyguluyor. Arabanın ivmesi {a} m/s² ölçüldüğüne göre arabanın kütlesi kaç kg'dır?",
          "A rocket-powered car in a school contest moves along a track with a thrust of {Fi} N; the track and the air exert a total backward force of {fr} N on it. Its acceleration is measured as {a} m/s². What is the car's mass, in kg?",
          "Ein raketengetriebener Wagen bei einem Schulwettbewerb fährt mit {Fi} N Schub auf einer Schiene; Schiene und Luft bremsen insgesamt mit {fr} N. Gemessen wird eine Beschleunigung von {a} m/s². Wie groß ist die Masse des Wagens, in kg?")),
        steps: X((w) => [
          w("F (net) = {Fi} − {fr} = {=Fi-fr} N.", "F (net) = {Fi} − {fr} = {=Fi-fr} N.", "F (netto) = {Fi} − {fr} = {=Fi-fr} N."),
          w("m = F (net) / a = {=Fi-fr} / {a} = {=(Fi-fr)/a:2} kg.", "m = F (net) / a = {=Fi-fr} / {a} = {=(Fi-fr)/a:2} kg.", "m = F (netto) / a = {=Fi-fr} / {a} = {=(Fi-fr)/a:2} kg.")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-grafik-newton" (11 | kuvvet | kolay): F–a, v–t grafikleri ve ölçüm tablosundan F = m·a ----------
  QB.add({
    id: "fiz11-kuvvet-grafik-newton-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
    aile: "kuvvet-grafik-newton",
    unit: "kg",
    scenarios: [
      { // k1 F–a doğrusu: eğim = kütle
        vars: { a0: { values: [2, 4, 5, 8] }, F0: { values: [4, 6, 10, 12, 20] } },
        where: [E2("F0 / a0")],
        answer: "F0 / a0", decimals: 2,
        distractors: ["a0 / F0", "F0 * a0", "F0 / (2 * a0)", "F0 - a0"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.graph({ x: 70, y: 40, w: 180, h: 120, xmax: v.a0 * 1.25, ymax: v.F0 * 1.25, xticks: [v.a0], yticks: [v.F0], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "a (m/s²)", yLabel: "F (N)", pts: [[0, 0], [v.a0 * 1.2, v.F0 * 1.2]] }));
          return s;
        },
        text: X((w) => w("Sürtünmesiz bir rayda bir deney arabasına farklı büyüklükte yatay net kuvvetler uygulanıp her seferinde arabanın ivmesi ölçülüyor. Net kuvvetin ivmeye bağlı grafiği şekildeki gibi orijinden geçen bir doğrudur. Arabanın kütlesi kaç kg'dır?",
          "Horizontal net forces of different sizes are applied to a lab cart on a frictionless track, and each time its acceleration is measured. The graph of net force against acceleration is a straight line through the origin, as shown. What is the mass of the cart, in kg?",
          "Auf einen Versuchswagen auf reibungsfreier Schiene wirken nacheinander verschiedene horizontale Nettokräfte; jedes Mal wird die Beschleunigung gemessen. Das Diagramm Kraft über Beschleunigung ist eine Ursprungsgerade. Wie groß ist die Masse des Wagens, in kg?")),
        steps: X((w) => [
          w("F = m·a olduğundan doğrunun eğimi kütleyi verir.", "Since F = m·a, the slope of the line is the mass.", "Wegen F = m·a ist die Steigung die Masse."),
          w("m = {F0} / {a0} = {=F0/a0:2} kg.", "m = {F0} / {a0} = {=F0/a0:2} kg.", "m = {F0} / {a0} = {=F0/a0:2} kg.")]),
      },
      { // k2 K ve L doğruları: aynı kuvvette ivmeler → kütle oranı
        vars: { aK: { values: [1, 2, 3] }, aL: { values: [2, 4, 6] }, F0: { values: [6, 8, 12] } },
        where: ["aK != aL", E2("aL / aK")],
        answer: "aL / aK", decimals: 2, unit: "",
        distractors: ["aK / aL", "aL * aK", "(aL - aK) / aK", "aL / aK + 1"],
        figure: (v, f) => {
          const s = f.svg(340, 200), xm = Math.max(v.aK, v.aL) * 1.25;
          s.add(f.graph({ x: 70, y: 40, w: 180, h: 120, xmax: xm, ymax: v.F0 * 1.25, xticks: [v.aK, v.aL], yticks: [v.F0], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "a (m/s²)", yLabel: "F (N)", pts: [[0, 0], [v.aK * 1.15, v.F0 * 1.15]] }));
          const X0 = 70, Y = (F) => 160 - (F / (v.F0 * 1.25)) * 120, Xa = (a) => X0 + (a / xm) * 180;
          s.add(f.polyline([[X0, 160], [Xa(v.aL * 1.15), Y(v.F0 * 1.15)]], "plot"), f.text(Xa(v.aK * 1.15) - 8, Y(v.F0 * 1.15) - 6, "K", { a: "end", cls: "b", halo: true }), f.text(Xa(v.aL * 1.15) + 8, Y(v.F0 * 1.15) + 4, "L", { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("K ve L cisimlerine uygulanan net kuvvetin, cisimlerin ivmesine bağlı grafikleri şekildeki gibidir. K'nin kütlesi L'nin kütlesinin kaç katıdır? (m(K) / m(L) oranı sorulmaktadır.)",
          "The graphs show the net force on objects K and L against their acceleration. How many times L's mass is K's mass? (The ratio m(K) / m(L) is asked.)",
          "Das Diagramm zeigt die Nettokraft auf die Körper K und L über ihrer Beschleunigung. Das Wievielfache der Masse von L ist die Masse von K? (Gefragt ist m(K) / m(L).)")),
        steps: X((w) => [
          w("Aynı kuvvet {F0} N için K'nin ivmesi {aK}, L'nin ivmesi {aL} m/s²'dir.", "For the same force {F0} N, K's acceleration is {aK} and L's is {aL} m/s².", "Bei derselben Kraft {F0} N hat K {aK} und L {aL} m/s²."),
          w("m = F / a ⇒ m(K) / m(L) = {aL} / {aK} = {=aL/aK:2}.", "m = F / a ⇒ m(K) / m(L) = {aL} / {aK} = {=aL/aK:2}.", "m = F / a ⇒ m(K) / m(L) = {aL} / {aK} = {=aL/aK:2}.")]),
      },
      { // k3 v–t grafiği: hızlanan elektrikli bisiklet → net kuvvet
        vars: { m: { values: [60, 75, 80, 90, 100] }, v1: { values: [4, 6, 8, 10] }, t1: { values: [4, 5, 8, 10] } },
        where: [E1("m * v1 / t1")],
        answer: "m * v1 / t1", decimals: 1, unit: "N",
        distractors: ["m * v1 * t1", "m * t1 / v1", "v1 / t1", "m * v1 / (2 * t1)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.graph({ x: 70, y: 40, w: 200, h: 120, xmax: v.t1 * 1.4, ymax: v.v1 * 1.25, xticks: [v.t1], yticks: [v.v1], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "t (s)", yLabel: "v (m/s)", pts: [[0, 0], [v.t1, v.v1], [v.t1 * 1.4, v.v1]] }),
            f.text(320, 24, "m = " + f.n(v.m) + " kg", { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Sürücüsüyle birlikte kütlesi {m} kg olan bir elektrikli bisikletin hızının zamana bağlı grafiği şekildeki gibidir. Bisiklete ilk {t1} s boyunca etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "The graph shows the velocity against time of an electric bicycle whose mass together with its rider is {m} kg. What is the magnitude of the net force on the bicycle during the first {t1} s, in N?",
          "Das Diagramm zeigt die Geschwindigkeit eines E-Bikes über der Zeit; mit Fahrerin ist seine Masse {m} kg. Wie groß ist die Nettokraft in den ersten {t1} s, in N?")),
        steps: X((w) => [
          w("Grafiğin eğimi ivmedir: a = {v1} / {t1} = {=v1/t1:2} m/s².", "The slope is the acceleration: a = {v1} / {t1} = {=v1/t1:2} m/s².", "Die Steigung ist die Beschleunigung: a = {v1} / {t1} = {=v1/t1:2} m/s²."),
          w("F (net) = m·a = {m}·{=v1/t1:2} = {=m*v1/t1:1} N.", "F (net) = m·a = {m}·{=v1/t1:2} = {=m*v1/t1:1} N.", "F (netto) = m·a = {m}·{=v1/t1:2} = {=m*v1/t1:1} N.")]),
      },
      { // k4 ölçüm tablosu: yeni kuvvette ivme
        vars: { m: { values: [2, 4, 5] }, Fx: { values: [7, 9, 11, 13] } },
        where: [E2("Fx / m")],
        answer: "Fx / m", decimals: 2, unit: "m/s²",
        distractors: ["Fx * m", "m / Fx", "(Fx - m) / m", "Fx / (2 * m)"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.table(40, 30, [90, 60, 60, 60], 30, [["F (N)", f.n(v.m), f.n(2 * v.m), f.n(v.Fx)], ["a (m/s²)", "1", "2", "?"]]),
            f.text(170, 120, FC(f, "sürtünmesiz yatay masa", "frictionless horizontal table", "reibungsfreier waagerechter Tisch"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir öğrenci, sürtünmesiz yatay bir masadaki bir bloğa farklı yatay kuvvetler uygulayıp ivmeleri ölçüyor ve sonuçları tabloya yazıyor. Tablodaki boş kutuya yazılması gereken ivme kaç m/s²'dir?",
          "A student applies different horizontal forces to a block on a frictionless horizontal table, measures the accelerations and writes the results in a table. What acceleration belongs in the empty cell, in m/s²?",
          "Eine Schülerin übt auf einen Block auf einem reibungsfreien waagerechten Tisch verschiedene horizontale Kräfte aus, misst die Beschleunigungen und trägt sie in eine Tabelle ein. Welche Beschleunigung gehört in das leere Feld, in m/s²?")),
        steps: X((w) => [
          w("Tablodan m = F / a = {m} / 1 = {m} kg.", "From the table, m = F / a = {m} / 1 = {m} kg.", "Aus der Tabelle: m = F / a = {m} / 1 = {m} kg."),
          w("a = {Fx} / {m} = {=Fx/m:2} m/s².", "a = {Fx} / {m} = {=Fx/m:2} m/s².", "a = {Fx} / {m} = {=Fx/m:2} m/s².")]),
      },
      { // k5 v–t grafiği: kendiliğinden yavaşlayan hokey diski → sürtünme katsayısı
        vars: { v0: { values: [2, 3, 4, 6] }, t: { values: [5, 8, 10, 15, 20] } },
        where: [E2("v0 / (10 * t)")],
        answer: "v0 / (10 * t)", decimals: 2, unit: "",
        distractors: ["v0 / t", "10 * t / v0", "v0 / (5 * t)", "t / (10 * v0)"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.graph({ x: 70, y: 40, w: 200, h: 120, xmax: v.t * 1.2, ymax: v.v0 * 1.25, xticks: [v.t], yticks: [v.v0], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: "t (s)", yLabel: "v (m/s)", pts: [[0, v.v0], [v.t, 0]] }),
            f.text(320, 24, "μ = ?", { a: "end", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Buz üzerinde vurulan bir hokey diskinin hızının zamana bağlı grafiği şekildeki gibidir; disk yalnız buzun sürtünmesiyle yavaşlayıp duruyor. Disk ile buz arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²)",
          "The graph shows the velocity against time of a hockey puck after it is struck on ice; the puck slows down and stops because of the ice's friction alone. What is the coefficient of kinetic friction between puck and ice? (g = 10 m/s²)",
          "Das Diagramm zeigt die Geschwindigkeit eines geschlagenen Eishockeypucks über der Zeit; er wird nur durch die Reibung des Eises abgebremst. Wie groß ist die Gleitreibungszahl zwischen Puck und Eis? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Yavaşlama: a = {v0} / {t} = {=v0/t:3} m/s².", "Deceleration: a = {v0} / {t} = {=v0/t:3} m/s².", "Verzögerung: a = {v0} / {t} = {=v0/t:3} m/s²."),
          w("Tek kuvvet sürtünme: μ·m·g = m·a ⇒ μ = a / g = {=v0/t:3} / 10 = {=v0/(10*t):2}.", "Friction is the only force: μ·m·g = m·a ⇒ μ = a / g = {=v0/t:3} / 10 = {=v0/(10*t):2}.", "Nur Reibung: μ·m·g = m·a ⇒ μ = a / g = {=v0/t:3} / 10 = {=v0/(10*t):2}.")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-masa-makara" (11 | kuvvet | kolay): masadaki blok ve makaradan sarkan cisim ----------
  const M1 = { values: [1, 2, 3, 4, 6, 8] }, M2 = { values: [1, 2, 3, 4] };
  QB.add({
    id: "fiz11-kuvvet-masa-makara-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
    aile: "kuvvet-masa-makara",
    unit: "m/s²",
    scenarios: [
      { // k1 sürtünmesiz masa: sistemin ivmesi
        vars: { m1: M1, m2: M2 },
        where: [E2("10 * m2 / (m1 + m2)")],
        answer: "m2 * 10 / (m1 + m2)", decimals: 2,
        distractors: ["m2 * 10 / m1", "m1 * 10 / (m1 + m2)", "10", "m2 * 10 / (m1 + m2) / 2"],
        figure: (v, f) => masaMakara(f, { m1: f.n(v.m1) + " kg", m2: f.n(v.m2) + " kg", ust: FC(f, "sürtünmesiz masa", "frictionless table", "reibungsfreier Tisch"), alt: "a = ?" }),
        text: X((w) => w("Sürtünmesiz yatay bir masadaki {m1} kg kütleli blok, masanın kenarındaki hafif ve sürtünmesiz bir makaradan geçen iple {m2} kg kütleli asılı bir cisme bağlıdır. Sistem serbest bırakılınca ivmesinin büyüklüğü kaç m/s² olur? (g = 10 m/s², ip hafiftir.)",
          "A {m1} kg block on a frictionless horizontal table is tied by a string over a light, frictionless pulley at the table's edge to a hanging {m2} kg mass. When the system is released, what is the magnitude of its acceleration, in m/s²? (g = 10 m/s²; the string is light.)",
          "Ein Block von {m1} kg auf einem reibungsfreien waagerechten Tisch ist über eine leichte, reibungsfreie Rolle an der Tischkante mit einem hängenden Körper von {m2} kg verbunden. Wie groß ist die Beschleunigung nach dem Loslassen, in m/s²? (g = 10 m/s²; leichter Faden.)")),
        steps: X((w) => [
          w("Sistemi hareket ettiren kuvvet asılı cismin ağırlığıdır: {m2}·10 = {=10*m2} N.", "The force driving the system is the hanging weight: {m2}·10 = {=10*m2} N.", "Antreibende Kraft ist das Gewicht des hängenden Körpers: {m2}·10 = {=10*m2} N."),
          w("a = {=10*m2} / ({m1} + {m2}) = {=10*m2/(m1+m2):2} m/s².", "a = {=10*m2} / ({m1} + {m2}) = {=10*m2/(m1+m2):2} m/s².", "a = {=10*m2} / ({m1} + {m2}) = {=10*m2/(m1+m2):2} m/s².")]),
      },
      { // k2 ipteki gerilme
        vars: { m1: M1, m2: M2 },
        where: [E2("10 * m1 * m2 / (m1 + m2)")],
        answer: "m1 * m2 * 10 / (m1 + m2)", decimals: 2, unit: "N",
        distractors: ["m2 * 10", "m1 * 10", "m2 * 10 / (m1 + m2)", "(m1 + m2) * 10 / 2"],
        figure: (v, f) => masaMakara(f, { m1: f.n(v.m1) + " kg", m2: f.n(v.m2) + " kg", ust: FC(f, "sürtünmesiz masa", "frictionless table", "reibungsfreier Tisch"), alt: "T = ?" }),
        text: X((w) => w("Bir oyuncak tasarımında, sürtünmesiz yatay bir raftaki {m1} kg kütleli araba, rafın kenarındaki hafif ve sürtünmesiz bir makaradan geçen iple {m2} kg kütleli asılı bir ağırlığa bağlanmıştır. Sistem hareket ederken ipteki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
          "In a toy design, a {m1} kg cart on a frictionless horizontal shelf is tied by a string over a light, frictionless pulley at the shelf's edge to a hanging {m2} kg weight. While the system moves, what is the tension in the string, in N? (g = 10 m/s²)",
          "Bei einem Spielzeugentwurf ist ein Wagen von {m1} kg auf einem reibungsfreien waagerechten Regal über eine leichte, reibungsfreie Rolle an der Kante mit einem hängenden Gewicht von {m2} kg verbunden. Wie groß ist die Fadenkraft während der Bewegung, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("a = {m2}·10 / ({m1} + {m2}) = {=10*m2/(m1+m2):3} m/s².", "a = {m2}·10 / ({m1} + {m2}) = {=10*m2/(m1+m2):3} m/s².", "a = {m2}·10 / ({m1} + {m2}) = {=10*m2/(m1+m2):3} m/s²."),
          w("Masadaki arabayı yalnız ip çeker: T = {m1}·a = {=10*m1*m2/(m1+m2):2} N.", "Only the string pulls the cart: T = {m1}·a = {=10*m1*m2/(m1+m2):2} N.", "Nur der Faden zieht den Wagen: T = {m1}·a = {=10*m1*m2/(m1+m2):2} N.")]),
      },
      { // k3 istenen ivme için asılı kütle
        vars: { m1: { values: [2, 3, 4, 6, 8] }, a: { values: [2, 2.5, 4, 5] } },
        where: [E2("a * m1 / (10 - a)")],
        answer: "a * m1 / (10 - a)", decimals: 2, unit: "kg",
        distractors: ["a * m1 / 10", "a * m1 / (10 + a)", "(10 - a) * m1 / a", "a * m1"],
        figure: (v, f) => masaMakara(f, { m1: f.n(v.m1) + " kg", m2: "m = ?", ust: FC(f, "sürtünmesiz masa", "frictionless table", "reibungsfreier Tisch"), alt: "a = " + f.n(v.a) + " m/s²" }),
        text: X((w) => w("Sürtünmesiz yatay bir masadaki {m1} kg kütleli blok, masanın kenarındaki hafif ve sürtünmesiz bir makaradan geçen iple asılı bir cisme bağlanacaktır. Sistemin {a} m/s² ivmeyle hareket etmesi için asılı cismin kütlesi kaç kg olmalıdır? (g = 10 m/s²)",
          "A {m1} kg block on a frictionless horizontal table is to be tied by a string over a light, frictionless pulley at the edge to a hanging object. What must the mass of the hanging object be for the system to accelerate at {a} m/s², in kg? (g = 10 m/s²)",
          "Ein Block von {m1} kg auf einem reibungsfreien waagerechten Tisch soll über eine leichte, reibungsfreie Rolle an der Kante mit einem hängenden Körper verbunden werden. Welche Masse muss dieser haben, damit das System mit {a} m/s² beschleunigt, in kg? (g = 10 m/s²)")),
        steps: X((w) => [
          w("a = m·g / ({m1} + m) ⇒ {a}·({m1} + m) = 10·m.", "a = m·g / ({m1} + m) ⇒ {a}·({m1} + m) = 10·m.", "a = m·g / ({m1} + m) ⇒ {a}·({m1} + m) = 10·m."),
          w("m = {a}·{m1} / (10 − {a}) = {=a*m1:2} / {=10-a:2} = {=a*m1/(10-a):2} kg.", "m = {a}·{m1} / (10 − {a}) = {=a*m1:2} / {=10-a:2} = {=a*m1/(10-a):2} kg.", "m = {a}·{m1} / (10 − {a}) = {=a*m1:2} / {=10-a:2} = {=a*m1/(10-a):2} kg.")]),
      },
      { // k4 sürtünmeli masa
        vars: { m1: { values: [2, 4, 5, 8] }, m2: { values: [2, 3, 4, 5] }, mu: { values: [0.1, 0.2, 0.25, 0.5] } },
        where: ["m2 > mu * m1", E2("10 * (m2 - mu * m1) / (m1 + m2)")],
        answer: "10 * (m2 - mu * m1) / (m1 + m2)", decimals: 2,
        distractors: ["10 * m2 / (m1 + m2)", "10 * (m2 + mu * m1) / (m1 + m2)", "10 * (m2 - mu * m1) / m1", "10 * (m2 - mu * m2) / (m1 + m2)"],
        figure: (v, f) => masaMakara(f, { m1: f.n(v.m1) + " kg", m2: f.n(v.m2) + " kg", ust: "μ = " + f.n(v.mu), alt: "a = ?" }),
        text: X((w) => w("Yatay bir masadaki {m1} kg kütleli blok, masanın kenarındaki hafif ve sürtünmesiz bir makaradan geçen iple {m2} kg kütleli asılı bir cisme bağlıdır. Blok ile masa arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre sistem hareket ederken ivmesi kaç m/s²'dir? (g = 10 m/s²)",
          "A {m1} kg block on a horizontal table is tied by a string over a light, frictionless pulley at the edge to a hanging {m2} kg mass. The coefficient of kinetic friction between block and table is {mu}. While the system moves, what is its acceleration, in m/s²? (g = 10 m/s²)",
          "Ein Block von {m1} kg auf einem waagerechten Tisch hängt über eine leichte, reibungsfreie Rolle an der Kante an einem Körper von {m2} kg. Die Gleitreibungszahl zwischen Block und Tisch ist {mu}. Wie groß ist die Beschleunigung während der Bewegung, in m/s²? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sürtünme: f = {mu}·{m1}·10 = {=10*mu*m1:2} N; net kuvvet {=10*m2} − {=10*mu*m1:2} = {=10*(m2-mu*m1):2} N.", "Friction: f = {mu}·{m1}·10 = {=10*mu*m1:2} N; net force {=10*m2} − {=10*mu*m1:2} = {=10*(m2-mu*m1):2} N.", "Reibung: f = {mu}·{m1}·10 = {=10*mu*m1:2} N; Nettokraft {=10*m2} − {=10*mu*m1:2} = {=10*(m2-mu*m1):2} N."),
          w("a = {=10*(m2-mu*m1):2} / {=m1+m2} = {=10*(m2-mu*m1)/(m1+m2):2} m/s².", "a = {=10*(m2-mu*m1):2} / {=m1+m2} = {=10*(m2-mu*m1)/(m1+m2):2} m/s².", "a = {=10*(m2-mu*m1):2} / {=m1+m2} = {=10*(m2-mu*m1)/(m1+m2):2} m/s².")]),
      },
      { // k5 asılı cismin t sürede inen yolu
        vars: { m1: M1, m2: M2, t: { values: [1, 2] } },
        where: [E2("5 * m2 / (m1 + m2) * t * t")],
        answer: "0.5 * (10 * m2 / (m1 + m2)) * t * t", decimals: 2, unit: "m",
        distractors: ["(10 * m2 / (m1 + m2)) * t * t", "0.5 * 10 * t * t", "(10 * m2 / (m1 + m2)) * t", "0.5 * (10 * m2 / m1) * t * t"],
        figure: (v, f) => masaMakara(f, { m1: f.n(v.m1) + " kg", m2: f.n(v.m2) + " kg", ust: FC(f, "sürtünmesiz masa; durgun bırakılıyor", "frictionless table; released from rest", "reibungsfreier Tisch; aus der Ruhe"), alt: "t = " + f.n(v.t) + " s",
          ek: f.arrow(290, 132, 290, 172, "acc", 7) + f.text(296, 152, "h = ?", { a: "start", cls: "b", halo: true }) }),
        text: X((w) => w("Sürtünmesiz yatay bir masadaki {m1} kg kütleli blok, masanın kenarındaki hafif ve sürtünmesiz bir makaradan geçen iple {m2} kg kütleli asılı bir cisme bağlıdır. Sistem durgun hâlden serbest bırakılıyor. Asılı cisim ilk {t} s içinde kaç m aşağı iner? (g = 10 m/s²; cisim bu sürede yere çarpmıyor.)",
          "A {m1} kg block on a frictionless horizontal table is tied by a string over a light, frictionless pulley at the edge to a hanging {m2} kg mass. The system is released from rest. How far does the hanging mass descend in the first {t} s, in m? (g = 10 m/s²; it does not reach the floor in this time.)",
          "Ein Block von {m1} kg auf einem reibungsfreien waagerechten Tisch hängt über eine leichte, reibungsfreie Rolle an einem Körper von {m2} kg. Das System wird aus der Ruhe losgelassen. Wie weit sinkt der hängende Körper in den ersten {t} s, in m? (g = 10 m/s²; er erreicht den Boden in dieser Zeit nicht.)")),
        steps: X((w) => [
          w("a = {m2}·10 / ({m1} + {m2}) = {=10*m2/(m1+m2):3} m/s².", "a = {m2}·10 / ({m1} + {m2}) = {=10*m2/(m1+m2):3} m/s².", "a = {m2}·10 / ({m1} + {m2}) = {=10*m2/(m1+m2):3} m/s²."),
          w("Durgun başlayan cisim: h = ½·a·t² = ½·{=10*m2/(m1+m2):3}·{=t*t} = {=5*m2/(m1+m2)*t*t:2} m.", "Starting from rest: h = ½·a·t² = ½·{=10*m2/(m1+m2):3}·{=t*t} = {=5*m2/(m1+m2)*t*t:2} m.", "Aus der Ruhe: h = ½·a·t² = ½·{=10*m2/(m1+m2):3}·{=t*t} = {=5*m2/(m1+m2)*t*t:2} m.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
