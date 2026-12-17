// FİZİK · hareket (10. sınıf, zor) — #164 (ht1): rampadan inip yatay yolda duran cisim (iki evreli sabit ivmeli hareket)
// ve a-t grafiğinden konum.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-ht1.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;

  // ---------- fiz10-hareket-ht1-rampa-duz-yol-zor: durgun başlayıp a₁ ile iner, yatayda a₂ ile yavaşlayıp durur ----------
  // Rampa (tepe solda) + yatay yol; o: {aci, ikon, ad (nesne adı), Lm (rampa boyu etiketi), dim (true: x = ? ölçüsü), a1, a2}
  const rampaFig = (o) => (v, f) => {
    const a = (o.aci * Math.PI) / 180, Lb = 100, H = Lb * Math.tan(a), yb = Math.round(Math.max(H + 72, 112)), x0 = 24, s = f.svg(340, yb + 34);
    const geo = { x: x0, yb, L: Lb, aci: o.aci, yon: -1, aciEt: "" };
    const nokta = (t, d) => { const [px, py] = f.egikNokta(geo, t); return [px + d * Math.sin(a), py - d * Math.cos(a)]; };
    const [ox, oy] = nokta(0.8, 13), [lx, ly] = nokta(0.2, 24);
    s.add(f.ground(x0 - 14, 330, yb), f.egikDuzlem(geo), f.simgeBuyuk(o.ikon, ox, oy, 0.85, o.aci),
      f.text(lx, ly, "L = " + f.n(v.L) + " m", { halo: true }),
      f.text(x0 + Lb + 28, yb - 18, "a₂ = " + f.n(v.a2) + " m/s²", { a: "start", halo: true }),
      f.text(x0, yb - H - 36, "a₁ = " + f.n(v.a1) + " m/s²", { a: "start", halo: true }),
      f.line(298, yb, 298, yb - 22), f.poly([[298, yb - 22], [312, yb - 17], [298, yb - 12]], "obj"));
    if (o.dim) s.add(f.dimH(x0 + Lb, 298, yb + 18, "x = ?", true, true));
    else s.add(f.text(x0 + Lb + 12, yb + 18, o.sor(f), { a: "start", cls: "mut" }));
    return s;
  };
  const ikiAsama = (a1) => `sqrt(2 * ${a1} * L)`;

  QB.add({
    id: "fiz10-hareket-ht1-rampa-duz-yol-zor", subject: "fizik", topic: "hareket", grade: 10, level: 3,
    aile: "ht1-rampa", celdiriciIsaret: true,
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 kızak: karlı yamaç + düz kar, yatay yol uzunluğu
        vars: { v: { values: [6, 8, 10] }, a1: { values: [1, 2] }, a2: { values: [0.5, 1, 2] }, L: "v * v / (2 * a1)" },
        where: ["a1 != a2"],
        answer: "a1 * L / a2",
        distractors: ["2 * a1 * L / a2", "a1 * L / (2 * a2)", "sqrt(2 * a1 * L) / a2", "L * a2 / a1"],
        figure: rampaFig({ aci: 28, ikon: "sled", dim: true }),
        text: X((w) => w("Durgun hâlden bırakılan bir kızak, karlı bir yamaçta L = {L} m boyunca sabit {a1} m/s² ivmeyle kayıyor; sonra yatay kar yüzeyine geçip sabit {a2} m/s² büyüklüğünde ivmeyle yavaşlayarak duruyor. Kızak yamacın dibinden itibaren yatay yolda kaç m ilerler? (Yamaç dibindeki geçişte sürat değişmez.)",
          "Released from rest, a sled slides down a snowy slope for L = {L} m with a constant acceleration of {a1} m/s², then moves onto level snow and slows down with a constant deceleration of {a2} m/s² until it stops. How far does the sled travel on the level ground, measured from the foot of the slope, in m? (The speed does not change at the foot of the slope.)",
          "Aus der Ruhe losgelassen rutscht ein Schlitten auf einem verschneiten Hang über L = {L} m mit der konstanten Beschleunigung {a1} m/s², gelangt dann auf ebenen Schnee und wird mit der konstanten Verzögerung {a2} m/s² bis zum Stillstand abgebremst. Wie weit fährt der Schlitten auf der ebenen Strecke, vom Hangfuß aus gemessen, in m? (Am Hangfuß ändert sich der Betrag der Geschwindigkeit nicht.)")),
        steps: X((w) => [
          w("Yamacın dibinde v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "At the foot v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "Am Hangfuß gilt v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s."),
          w("Yatay yolda 0 = v² − 2·a₂·x: x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:1} m.", "On the level 0 = v² − 2·a₂·x: x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:1} m.", "Auf der Ebene gilt 0 = v² − 2·a₂·x: x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:1} m.")]),
      },
      { // k2 bisiklet: yokuş aşağı + düz yolda frenle, toplam süre
        vars: { v: { values: [6, 8, 10] }, a1: { values: [0.5, 1] }, a2: { values: [2, 2.5, 4] }, L: "v * v / (2 * a1)" },
        answer: "sqrt(2 * a1 * L) / a1 + sqrt(2 * a1 * L) / a2",
        distractors: ["sqrt(2 * L / a1)", "sqrt(2 * a1 * L) / a2", "sqrt(2 * a1 * L) / (a1 + a2)", "(sqrt(2 * a1 * L) / a1 + sqrt(2 * a1 * L) / a2) / 2"],
        unit: "s",
        figure: rampaFig({ aci: 18, ikon: "bike", dim: false, sor: (f) => FC(f, "T = ? (başlangıçtan duruşa)", "T = ? (start to stop)", "T = ? (Start bis Stillstand)") }),
        text: X((w) => w("Durgun hâlden hareketlenen bir bisikletli, uzun bir yokuşta L = {L} m boyunca sabit {a1} m/s² ivmeyle iniyor; yokuşun dibinde yatay yola geçip pedalı bırakıp frene basarak sabit {a2} m/s² büyüklüğünde ivmeyle yavaşlayarak duruyor. Bisikletlinin hareketlendiği andan durduğu ana kadar geçen toplam süre kaç s'dir?",
          "A cyclist starting from rest rolls down a long hill for L = {L} m with a constant acceleration of {a1} m/s²; at the bottom the cyclist reaches level road, stops pedalling and brakes, slowing down with a constant deceleration of {a2} m/s² until stopping. What is the total time from the start until the cyclist stops, in s?",
          "Eine Radfahrerin startet aus der Ruhe und rollt einen langen Hang über L = {L} m mit der konstanten Beschleunigung {a1} m/s² hinab; unten erreicht sie die ebene Straße, hört auf zu treten und bremst mit der konstanten Verzögerung {a2} m/s² bis zum Stillstand. Wie groß ist die gesamte Zeit vom Start bis zum Stillstand in s?")),
        steps: X((w) => [
          w("Yokuşta v² = 2·a₁·L = {=2*a1*L}, v = {=sqrt(2*a1*L)} m/s; t₁ = v/a₁ = {=sqrt(2*a1*L)/a1:1} s.", "On the hill v² = 2·a₁·L = {=2*a1*L}, v = {=sqrt(2*a1*L)} m/s; t₁ = v/a₁ = {=sqrt(2*a1*L)/a1:1} s.", "Am Hang gilt v² = 2·a₁·L = {=2*a1*L}, v = {=sqrt(2*a1*L)} m/s; t₁ = v/a₁ = {=sqrt(2*a1*L)/a1:1} s."),
          w("Frenlemede t₂ = v/a₂ = {=sqrt(2*a1*L)/a2:1} s; toplam T = t₁ + t₂ = {=sqrt(2*a1*L)/a1+sqrt(2*a1*L)/a2:1} s.", "While braking t₂ = v/a₂ = {=sqrt(2*a1*L)/a2:1} s; total T = t₁ + t₂ = {=sqrt(2*a1*L)/a1+sqrt(2*a1*L)/a2:1} s.", "Beim Bremsen gilt t₂ = v/a₂ = {=sqrt(2*a1*L)/a2:1} s; gesamt T = t₁ + t₂ = {=sqrt(2*a1*L)/a1+sqrt(2*a1*L)/a2:1} s.")]),
      },
      { // k3 laboratuvar arabası: rampa + halı
        vars: { v: { values: [1, 2, 3] }, a1: { values: [0.5, 1, 2] }, a2: { values: [0.25, 0.5] }, L: "v * v / (2 * a1)" },
        where: ["L * 4 == round(L * 4)"],
        decimals: 2,
        answer: "a1 * L / a2",
        distractors: ["2 * a1 * L / a2", "a1 * L / (2 * a2)", "sqrt(2 * a1 * L) / a2", "L * a2 / a1"],
        figure: rampaFig({ aci: 14, ikon: "cart", dim: true }),
        text: X((w) => w("Laboratuvarda durgun hâlden bırakılan bir araba, bir rampada L = {L} m boyunca sabit {a1} m/s² ivmeyle iniyor; ardından yatay bir halıya geçip sabit {a2} m/s² büyüklüğünde ivmeyle yavaşlayarak duruyor. Araba rampanın dibinden itibaren halıda kaç m yol alır? (Rampa dibindeki geçişte sürat değişmez.)",
          "In a laboratory a trolley released from rest runs down a ramp for L = {L} m with a constant acceleration of {a1} m/s², then onto a level carpet where it slows down with a constant deceleration of {a2} m/s² until it stops. How far does the trolley travel on the carpet, measured from the foot of the ramp, in m? (The speed does not change at the foot of the ramp.)",
          "Im Labor rollt ein aus der Ruhe losgelassener Wagen eine Rampe über L = {L} m mit der konstanten Beschleunigung {a1} m/s² hinab und dann auf einen ebenen Teppich, wo er mit der konstanten Verzögerung {a2} m/s² bis zum Stillstand abgebremst wird. Wie weit fährt der Wagen auf dem Teppich, vom Rampenfuß aus gemessen, in m? (Am Rampenfuß ändert sich der Betrag der Geschwindigkeit nicht.)")),
        steps: X((w) => [
          w("Rampa dibinde v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "At the foot v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "Am Rampenfuß gilt v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s."),
          w("Halıda x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:2} m.", "On the carpet x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:2} m.", "Auf dem Teppich gilt x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:2} m.")]),
      },
      { // k4 kayakçı: yatay kısımda durma süresi
        vars: { v: { values: [12, 16, 20] }, a1: { values: [2, 4] }, a2: { values: [2, 4, 5] }, L: "v * v / (2 * a1)" },
        where: ["L == round(L)"],
        answer: "sqrt(2 * a1 * L) / a2",
        distractors: ["sqrt(2 * L / a1)", "sqrt(2 * a1 * L)", "sqrt(2 * L / a2)", "2 * sqrt(2 * a1 * L) / a2"],
        unit: "s",
        figure: rampaFig({ aci: 33, ikon: "skate", dim: false, sor: (f) => FC(f, "t = ? (yatayda durana dek)", "t = ? (on the level until stop)", "t = ? (auf der Ebene bis Stillstand)") }),
        text: X((w) => w("Durgun hâlden hareket eden bir kayakçı, eğimli pistte L = {L} m boyunca sabit {a1} m/s² ivmeyle iniyor; pistin dibindeki yatay düzlükte sabit {a2} m/s² büyüklüğünde ivmeyle yavaşlayarak duruyor. Kayakçı yatay düzlükte kaç s'de durur? (Pist dibindeki geçişte sürat değişmez.)",
          "A skier starting from rest goes down a sloping run for L = {L} m with a constant acceleration of {a1} m/s², then slows down on the level area at the bottom with a constant deceleration of {a2} m/s² until stopping. How long does the skier take to stop on the level area, in s? (The speed does not change at the foot of the run.)",
          "Ein Skifahrer startet aus der Ruhe und fährt eine geneigte Piste über L = {L} m mit der konstanten Beschleunigung {a1} m/s² hinab; auf der ebenen Fläche am Pistenende wird er mit der konstanten Verzögerung {a2} m/s² bis zum Stillstand abgebremst. Wie lange braucht er auf der ebenen Fläche bis zum Stillstand in s? (Am Pistenende ändert sich der Betrag der Geschwindigkeit nicht.)")),
        steps: X((w) => [
          w("Pist dibinde v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "At the foot v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "Am Pistenfuß gilt v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s."),
          w("Yatayda v = a₂·t: t = {=sqrt(2*a1*L)}/{a2} = {=sqrt(2*a1*L)/a2:1} s.", "On the level v = a₂·t: t = {=sqrt(2*a1*L)}/{a2} = {=sqrt(2*a1*L)/a2:1} s.", "Auf der Ebene gilt v = a₂·t: t = {=sqrt(2*a1*L)}/{a2} = {=sqrt(2*a1*L)/a2:1} s.")]),
      },
      { // k5 yük vagonu: aktarma yamacı + düz hat
        vars: { v: { values: [2, 3, 4] }, a1: { values: [0.1, 0.2] }, a2: { values: [0.05, 0.1, 0.2] }, L: "v * v / (2 * a1)" },
        where: ["a1 != a2", "L * 100 == round(L * 100)"],
        answer: "a1 * L / a2",
        distractors: ["2 * a1 * L / a2", "a1 * L / (2 * a2)", "sqrt(2 * a1 * L) / a2", "L * a2 / a1"],
        figure: rampaFig({ aci: 8, ikon: "wagon", dim: true }),
        text: X((w) => w("Bir aktarma istasyonunda durgun hâlden bırakılan boş bir yük vagonu, eğimli raylarda L = {L} m boyunca sabit {a1} m/s² ivmeyle iniyor; sonra yatay raylarda frenlenerek sabit {a2} m/s² büyüklüğünde ivmeyle yavaşlayıp duruyor. Vagon eğimli rayın dibinden itibaren yatay rayda kaç m ilerler? (Eğimli rayın dibindeki geçişte sürat değişmez.)",
          "At a shunting yard an empty freight wagon released from rest rolls down inclined rails for L = {L} m with a constant acceleration of {a1} m/s², then slows down on level rails under braking with a constant deceleration of {a2} m/s² until it stops. How far does the wagon travel on the level rails, measured from the foot of the incline, in m? (The speed does not change at the foot of the incline.)",
          "In einem Rangierbahnhof rollt ein aus der Ruhe losgelassener leerer Güterwagen auf geneigten Schienen über L = {L} m mit der konstanten Beschleunigung {a1} m/s² hinab und wird dann auf ebenen Schienen mit der konstanten Verzögerung {a2} m/s² bis zum Stillstand abgebremst. Wie weit fährt der Wagen auf den ebenen Schienen, vom Fuß der Neigung aus gemessen, in m? (Am Fuß der Neigung ändert sich der Betrag der Geschwindigkeit nicht.)")),
        steps: X((w) => [
          w("Eğimin dibinde v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "At the foot v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s.", "Am Fuß gilt v² = 2·a₁·L = 2·{a1}·{L} = {=2*a1*L}; v = {=sqrt(2*a1*L)} m/s."),
          w("Yatayda x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:1} m.", "On the level x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:1} m.", "Auf der Ebene gilt x = v²/(2·a₂) = {=2*a1*L}/(2·{a2}) = {=a1*L/a2:1} m.")]),
      },
    ],
  });
  // ---------- fiz10-hareket-ht1-at-grafik-konum-zor: a–t grafiğinden hız ve konum (grafik alanı = Δv, sonra konum) ----------
  // o: {pts: [[t, a], …], xt: [t…], yt: [a…], ikon, ikonY}; grafik değerleri v'den okunur
  const atFig = (o) => (v, f) => {
    const s = f.svg(340, 178), pts = o.pts(v), amax = Math.max(...pts.map((p) => p[1])), amin = Math.min(0, ...pts.map((p) => p[1])), T = pts[pts.length - 1][0];
    s.add(f.graph({ x: 52, y: 24, w: 210, h: 118, xmax: T, ymin: amin < 0 ? amin * 1.3 : 0, ymax: amax * 1.3, xticks: o.xt(v), yticks: o.yt(v), fx: f.n, fy: f.n, xLabel: "t (s)", yLabel: "a (m/s²)", pts }),
      f.simgeBuyuk(o.ikon, 308, o.ikonY, 0.8));
    return s;
  };
  // durgun hâlden: a₁ (t₁), sabit hız (t₂), frenleme −a₃ (t₃) ile durma
  const durgunVars = (a1, t1, t2, a3) => ({ a1, t1, t2, a3, t3: "a1 * t1 / a3" });
  const durgunWhere = ["t3 == round(t3)", "x * 10 == round(x * 10)", "x < 100000"];
  const durgunAns = (k) => `a1 * t1 * (t1 / 2 + t2 + t3 / 2)${k}`;
  const durgunDist = (k) => ["a1 * t1 * (t1 + t2 + t3)", "a1 * t1 * t2", "a1 * t1 * (t1 + t2 + t3) / 2", "a1 * t1 * t1 + a1 * t1 * t2 + a3 * t3 * t3"].map((e) => `(${e})${k}`);
  const durgunPts = (v) => [[0, v.a1], [v.t1, v.a1], [v.t1, 0], [v.t1 + v.t2, 0], [v.t1 + v.t2, -v.a3], [v.t1 + v.t2 + v.t3, -v.a3]];
  const durgunXt = (v) => [v.t1, v.t1 + v.t2, v.t1 + v.t2 + v.t3];
  const durgunYt = (v) => [v.a1, -v.a3];
  const durgunSteps = (X) => X((w) => [
    w("a–t grafiğinin altındaki alan hız değişimidir: v = a₁·t₁ = {a1}·{t1} = {=a1*t1} m/s (t₁ sonunda). Sabit hız bölümünde a = 0 olduğundan v değişmez.", "The area under the a–t graph is the change in velocity: v = a₁·t₁ = {a1}·{t1} = {=a1*t1} m/s (at the end of t₁). In the constant-velocity part a = 0, so v does not change.", "Die Fläche unter dem a–t-Diagramm ist die Geschwindigkeitsänderung: v = a₁·t₁ = {a1}·{t1} = {=a1*t1} m/s (am Ende von t₁). Im Teil mit a = 0 bleibt v konstant."),
    w("Konum = v–t grafiğinin alanı: ½·{=a1*t1}·{t1} + {=a1*t1}·{t2} + ½·{=a1*t1}·{=a1*t1/a3} = {=a1*t1*(t1/2+t2+a1*t1/a3/2):2}.", "Displacement = area of the v–t graph: ½·{=a1*t1}·{t1} + {=a1*t1}·{t2} + ½·{=a1*t1}·{=a1*t1/a3} = {=a1*t1*(t1/2+t2+a1*t1/a3/2):2}.", "Verschiebung = Fläche im v–t-Diagramm: ½·{=a1*t1}·{t1} + {=a1*t1}·{t2} + ½·{=a1*t1}·{=a1*t1/a3} = {=a1*t1*(t1/2+t2+a1*t1/a3/2):2}."),
    w("Frenlemede −a₃ ivmesi hızı {=a1*t1} m/s'den 0'a indirir; süresi t₃ = v/a₃ = {=a1*t1/a3} s (grafikteki son tik).", "The deceleration −a₃ brings the speed from {=a1*t1} m/s to 0; its duration is t₃ = v/a₃ = {=a1*t1/a3} s (the last tick on the graph).", "Die Verzögerung −a₃ bringt die Geschwindigkeit von {=a1*t1} m/s auf 0; Dauer t₃ = v/a₃ = {=a1*t1/a3} s (letzte Markierung im Diagramm).")]);

  QB.add({
    id: "fiz10-hareket-ht1-at-grafik-konum-zor", subject: "fizik", topic: "hareket", grade: 10, level: 3,
    aile: "ht1-at-konum", celdiriciIsaret: true,
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 otomobil: hızlan, sabit hız, fren, durma
        vars: { ...durgunVars({ values: [2, 3] }, { values: [4, 5, 6] }, { values: [8, 10, 12] }, { values: [2, 3, 4, 6] }), x: "a1 * t1 * (t1 / 2 + t2 + t3 / 2)" },
        where: durgunWhere, answer: durgunAns(""), distractors: durgunDist(""),
        figure: atFig({ pts: durgunPts, xt: durgunXt, yt: durgunYt, ikon: "car", ikonY: 40 }),
        text: X((w) => w("Düz bir yolda durgun hâlden harekete geçen bir otomobilin ivme–zaman grafiği şekilde verilmiştir. Grafikten yararlanarak otomobilin hareketi boyunca (harekete başladığı andan durduğu ana kadar) toplam kaç m yol aldığını bulunuz. (Hareket tek yönlüdür.)",
          "The acceleration–time graph of a car starting from rest on a straight road is shown. Using the graph, find the total distance the car covers from the moment it starts until it stops, in m. (The motion is in one direction.)",
          "Das Beschleunigung-Zeit-Diagramm eines aus der Ruhe auf gerader Straße anfahrenden Autos ist dargestellt. Bestimme mit dem Diagramm den gesamten Weg des Autos vom Start bis zum Stillstand in m. (Die Bewegung erfolgt in einer Richtung.)")),
        steps: durgunSteps(X),
      },
      { // k2 metro treni: iki istasyon arası
        vars: { ...durgunVars({ values: [1, 1.5] }, { values: [10, 16, 20] }, { values: [40, 60, 80] }, { values: [1, 1.5, 2] }), x: "a1 * t1 * (t1 / 2 + t2 + t3 / 2)" },
        where: [...durgunWhere, "a1 * t1 <= 24"], answer: durgunAns(""), distractors: durgunDist(""), decimals: 0,
        figure: atFig({ pts: durgunPts, xt: durgunXt, yt: durgunYt, ikon: "train", ikonY: 40 }),
        text: X((w) => w("Bir metro treni, bir istasyondan durgun hâlden kalkıp bir sonraki istasyonda duruyor. Trenin bu yolculuktaki ivme–zaman grafiği şekilde verilmiştir. İki istasyon arasındaki (düz) mesafe kaç m'dir?",
          "A metro train leaves one station from rest and stops at the next station. The acceleration–time graph of this trip is shown. What is the (straight) distance between the two stations, in m?",
          "Eine U-Bahn fährt an einer Haltestelle aus der Ruhe ab und hält an der nächsten. Das Beschleunigung-Zeit-Diagramm dieser Fahrt ist dargestellt. Wie groß ist der (geradlinige) Abstand der beiden Haltestellen in m?")),
        steps: durgunSteps(X),
      },
      { // k3 asansör
        vars: { ...durgunVars({ values: [0.5, 1] }, { values: [2, 3, 4] }, { values: [4, 6, 8] }, { values: [0.5, 1] }), x: "a1 * t1 * (t1 / 2 + t2 + t3 / 2)" },
        where: durgunWhere, answer: durgunAns(""), distractors: durgunDist(""), decimals: 2,
        figure: atFig({ pts: durgunPts, xt: durgunXt, yt: durgunYt, ikon: "lift", ikonY: 40 }),
        text: X((w) => w("Zemin kattan durgun hâlden yukarı çıkan bir asansörün ivme–zaman grafiği (yukarı yön +) şekilde verilmiştir. Asansör üst katta duruyor. Zemin kat ile üst kat arasındaki yükseklik kaç m'dir?",
          "The acceleration–time graph (upward positive) of a lift rising from rest at the ground floor is shown. The lift stops at the upper floor. What is the height between the ground floor and the upper floor, in m?",
          "Das Beschleunigung-Zeit-Diagramm (aufwärts positiv) eines aus der Ruhe im Erdgeschoss aufwärts fahrenden Aufzugs ist dargestellt. Der Aufzug hält im oberen Stockwerk. Wie groß ist der Höhenunterschied zwischen Erdgeschoss und oberem Stockwerk in m?")),
        steps: durgunSteps(X),
      },
      { // k4 bisikletçi: ilk hızı var, iki ivmelenme evresi
        vars: { v0: { values: [3, 4, 5] }, a1: { values: [1, 1.5, 2] }, t1: { values: [4, 6] }, a2: { values: [0.5, 1] }, t2: { values: [4, 6, 8] }, x: "v0 * (t1 + t2) + a1 * t1 * t1 / 2 + (v0 + a1 * t1) * t2 + a2 * t2 * t2 / 2 - v0 * t2" },
        where: ["a2 < a1", "x * 10 == round(x * 10)", "v0 + a1 * t1 + a2 * t2 <= 14"],
        answer: "v0 * (t1 + t2) + a1 * t1 * t1 / 2 + a1 * t1 * t2 + a2 * t2 * t2 / 2",
        distractors: ["a1 * t1 * t1 / 2 + a1 * t1 * t2 + a2 * t2 * t2 / 2", "(v0 + a1 * t1 + a2 * t2) * (t1 + t2)", "v0 * (t1 + t2) + a1 * t1 * t1 / 2 + a2 * t2 * t2 / 2", "v0 * (t1 + t2) + (a1 + a2) * (t1 + t2) * (t1 + t2) / 4"],
        figure: atFig({ pts: (v) => [[0, v.a1], [v.t1, v.a1], [v.t1, v.a2], [v.t1 + v.t2, v.a2]], xt: (v) => [v.t1, v.t1 + v.t2], yt: (v) => [v.a1, v.a2], ikon: "bike", ikonY: 40 }),
        text: X((w) => w("Düz bir yolda {v0} m/s hızla giden bir bisikletli, t = 0 anında hızlanmaya başlıyor. Hareketinin ivme–zaman grafiği şekilde verilmiştir. Bisikletlinin grafikteki sürede aldığı toplam yol kaç m'dir?",
          "A cyclist riding at {v0} m/s on a straight road starts to speed up at t = 0. The acceleration–time graph of the motion is shown. What is the total distance the cyclist covers during the time shown, in m?",
          "Eine Radfahrerin fährt auf gerader Straße mit {v0} m/s und beginnt bei t = 0 zu beschleunigen. Das Beschleunigung-Zeit-Diagramm der Bewegung ist dargestellt. Wie groß ist der in der gezeigten Zeit zurückgelegte Weg in m?")),
        steps: X((w) => [
          w("İlk {t1} s'de v₁ = v₀ + a₁·t₁ = {v0} + {a1}·{t1} = {=v0+a1*t1} m/s; yol x₁ = v₀t₁ + ½a₁t₁² = {=v0*t1+a1*t1*t1/2:2} m.", "In the first {t1} s: v₁ = v₀ + a₁·t₁ = {v0} + {a1}·{t1} = {=v0+a1*t1} m/s; distance x₁ = v₀t₁ + ½a₁t₁² = {=v0*t1+a1*t1*t1/2:2} m.", "In den ersten {t1} s: v₁ = v₀ + a₁·t₁ = {v0} + {a1}·{t1} = {=v0+a1*t1} m/s; Weg x₁ = v₀t₁ + ½a₁t₁² = {=v0*t1+a1*t1*t1/2:2} m."),
          w("Sonraki {t2} s'de x₂ = v₁t₂ + ½a₂t₂² = {=(v0+a1*t1)*t2:1} + {=a2*t2*t2/2:2} = {=(v0+a1*t1)*t2+a2*t2*t2/2:2} m; toplam x = {=v0*t1+a1*t1*t1/2+(v0+a1*t1)*t2+a2*t2*t2/2:2} m.", "In the next {t2} s: x₂ = v₁t₂ + ½a₂t₂² = {=(v0+a1*t1)*t2:1} + {=a2*t2*t2/2:2} = {=(v0+a1*t1)*t2+a2*t2*t2/2:2} m; total x = {=v0*t1+a1*t1*t1/2+(v0+a1*t1)*t2+a2*t2*t2/2:2} m.", "In den nächsten {t2} s: x₂ = v₁t₂ + ½a₂t₂² = {=(v0+a1*t1)*t2:1} + {=a2*t2*t2/2:2} = {=(v0+a1*t1)*t2+a2*t2*t2/2:2} m; gesamt x = {=v0*t1+a1*t1*t1/2+(v0+a1*t1)*t2+a2*t2*t2/2:2} m.")]),
      },
      { // k5 uzaktan kumandalı araba: hızlan, sonra yavaşla (durmaz)
        vars: { a1: { values: [2, 3] }, t1: { values: [3, 4, 5] }, a2: { values: [1, 2] }, t2: { values: [2, 3, 4] }, x: "a1 * t1 * t1 / 2 + a1 * t1 * t2 - a2 * t2 * t2 / 2" },
        where: ["a2 * t2 < a1 * t1", "x * 10 == round(x * 10)", "a1 * t1 <= 12"],
        answer: "a1 * t1 * t1 / 2 + a1 * t1 * t2 - a2 * t2 * t2 / 2",
        distractors: ["a1 * t1 * t1 / 2 + a1 * t1 * t2 + a2 * t2 * t2 / 2", "a1 * t1 * t1 / 2 + a1 * t1 * t2", "a1 * t1 * (t1 + t2) / 2", "a1 * t1 * t1 / 2 + (a1 * t1 - a2 * t2) * t2"],
        figure: atFig({ pts: (v) => [[0, v.a1], [v.t1, v.a1], [v.t1, -v.a2], [v.t1 + v.t2, -v.a2]], xt: (v) => [v.t1, v.t1 + v.t2], yt: (v) => [v.a1, -v.a2], ikon: "cart", ikonY: 40 }),
        text: X((w) => w("Düz bir zeminde durgun hâlden harekete başlayan uzaktan kumandalı bir arabanın ivme–zaman grafiği şekilde verilmiştir (ileri yön +). Araba grafikteki sürenin sonunda hâlâ ileri yönde hareket etmektedir. Araba bu sürede toplam kaç m yer değiştirir?",
          "The acceleration–time graph (forward positive) of a remote-controlled car starting from rest on level ground is shown. At the end of the time shown the car is still moving forward. What is the car's total displacement in this time, in m?",
          "Das Beschleunigung-Zeit-Diagramm (vorwärts positiv) eines ferngesteuerten Autos, das auf ebenem Boden aus der Ruhe startet, ist dargestellt. Am Ende der gezeigten Zeit fährt das Auto noch vorwärts. Wie groß ist die gesamte Verschiebung des Autos in dieser Zeit in m?")),
        steps: X((w) => [
          w("İlk {t1} s: v₁ = a₁t₁ = {=a1*t1} m/s, x₁ = ½a₁t₁² = {=a1*t1*t1/2:2} m.", "First {t1} s: v₁ = a₁t₁ = {=a1*t1} m/s, x₁ = ½a₁t₁² = {=a1*t1*t1/2:2} m.", "Erste {t1} s: v₁ = a₁t₁ = {=a1*t1} m/s, x₁ = ½a₁t₁² = {=a1*t1*t1/2:2} m."),
          w("Sonraki {t2} s (ivme −{a2} m/s²): x₂ = v₁t₂ − ½a₂t₂² = {=a1*t1*t2:1} − {=a2*t2*t2/2:2} = {=a1*t1*t2-a2*t2*t2/2:2} m; toplam {=a1*t1*t1/2+a1*t1*t2-a2*t2*t2/2:2} m.", "Next {t2} s (acceleration −{a2} m/s²): x₂ = v₁t₂ − ½a₂t₂² = {=a1*t1*t2:1} − {=a2*t2*t2/2:2} = {=a1*t1*t2-a2*t2*t2/2:2} m; total {=a1*t1*t1/2+a1*t1*t2-a2*t2*t2/2:2} m.", "Nächste {t2} s (Beschleunigung −{a2} m/s²): x₂ = v₁t₂ − ½a₂t₂² = {=a1*t1*t2:1} − {=a2*t2*t2/2:2} = {=a1*t1*t2-a2*t2*t2/2:2} m; gesamt {=a1*t1*t1/2+a1*t1*t2-a2*t2*t2/2:2} m.")]),
      },
    ],
  });
})();
