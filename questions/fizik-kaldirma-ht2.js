// FİZİK · kaldırma kuvveti (9) — ht2 açık uçlu kalıpları (#165). Soru, metin ve şekiller bu proje için özgündür.
// g = 10 m/s²; cevaplar kodla hesaplanır, tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht2.js) yeniden hesaplar.
//   ht2-dinamometre-ozkutle: dinamometreyle havada ve suda tartıp özkütle bulma; başka sıvıdaki okumayı tahmin etme (5 farklı cisim)
//   ht2-areometre          : areometrenin (hidrometrenin) batma derinliğinden sıvı özkütlesi
//   ht2-sal-yuk            : sal/duba üzerine taşma sınırına kadar konabilecek en fazla yük ve kişi sayısı
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const P5 = { values: [1, 2, 3, 4, 5] };
  const pk = (...a) => "pick(p, " + a.join(", ") + ")";
  const OLC = (V, max, a, b) => a + (b - a) * Math.min(1, V / max);

  // ======================= dinamometre-ozkutle =======================
  // cisim (özkütle rho g/cm³, hacim V cm³): havada G = rho·V/100 N, suda Gw = G − V/100 N; ikinci sıvı özkütlesi rx. g = 10.
  function dinFig(f, v, o) {
    const s = f.svg(340, 196), cw = OLC(v.V, o.max, 18, 30), ch = OLC(v.V, o.max, 18, 30);
    const panel = (cx, oku, sivi) => {
      s.add(f.dinamometre(cx, 12, oku, { uz: 24 }));
      if (sivi) s.add(f.kapSivi(cx - 38, 84, 76, 80, 70, { kind: "beher", cls: sivi.cls }));
      s.add(f.line(cx, 94, cx, 108, "ln"), f.cisimSekli(cx, 108 + ch / 2, cw, ch, o.kind));
    };
    panel(62, f.n(v.G, 2) + " N", null);
    panel(170, f.n(v.Gw, 2) + " N", { cls: "liq" });
    panel(278, "? N", { cls: o.cls });
    s.add(f.text(62, 184, FC(f, "havada", "in air", "in Luft"), { cls: "mut", size: 11 }));
    s.add(f.text(170, 184, FC(f, "suda", "in water", "in Wasser"), { cls: "mut", size: 11 }));
    s.add(f.text(278, 184, FC(f, o.ad[0], o.ad[1], o.ad[2]) + ", " + f.n(v.rx, 2) + " g/cm³", { cls: "mut", size: 11 }));
    return s;
  }
  const dv = (rho, rx, V) => ({ p: P5, rho, rx, V: pk(...V), G: "rho * V / 100", Gw: "G - V / 100", Fk: "G - Gw", Vh: "Fk * 100", dc: "G * 100 / Vh", Fx: "G - rx * Vh / 100" });
  QB.add({
    id: "yazili-kaldirma-dinamometre-ozkutle-baska-sivi", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "ht2-dinamometre-ozkutle", type: "yazili", outcome: "FİZ.9.3.5",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "Fk", decimals: 2,
        text: L3("Cisme suda etki eden kaldırma kuvveti kaç N'dur?", "What is the buoyant force on the object in water, in N?", "Wie groß ist die Auftriebskraft auf den Körper im Wasser, in N?"),
        solution: L3("Kaldırma kuvveti = havadaki ağırlık − sudaki görünür ağırlık = {G} − {Gw} = {Fk} N.", "Buoyant force = weight in air − apparent weight in water = {G} − {Gw} = {Fk} N.", "Auftriebskraft = Gewicht in Luft − scheinbares Gewicht in Wasser = {G} − {Gw} = {Fk} N.") },
      { kind: "number", points: 2, unit: "cm³", answer: "Vh", decimals: 0,
        partial: [{ points: 1, text: L3("Kaldırma kuvvetini F = d<sub>su</sub> · V · g olarak yazar.", "Writes the buoyant force as F = d<sub>water</sub> · V · g.", "Schreibt die Auftriebskraft als F = d<sub>Wasser</sub> · V · g.") }],
        text: L3("Cismin hacmi kaç cm³'tür? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)", "What is the volume of the object, in cm³? (d<sub>water</sub> = 1 g/cm³, g = 10 m/s²)", "Wie groß ist das Volumen des Körpers, in cm³? (d<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
        solution: L3("Cisim tamamen batık: F = d · V · g → V = {Fk} / (1000 · 10) = {=Fk/10000:6} m³ = {Vh} cm³.", "The object is fully submerged: F = d · V · g → V = {Fk} / (1000 · 10) = {=Fk/10000:6} m³ = {Vh} cm³.", "Der Körper ist vollständig eingetaucht: F = d · V · g → V = {Fk} / (1000 · 10) = {=Fk/10000:6} m³ = {Vh} cm³.") },
      { kind: "number", points: 2, unit: "g/cm³", answer: "dc", decimals: 1,
        partial: [{ points: 1, text: L3("Cismin kütlesini havadaki ağırlıktan (m = G / g) bulur.", "Finds the mass from the weight in air (m = G / g).", "Bestimmt die Masse aus dem Gewicht in Luft (m = G / g).") }],
        text: L3("Cismin özkütlesi kaç g/cm³'tür?", "What is the density of the object, in g/cm³?", "Wie groß ist die Dichte des Körpers, in g/cm³?"),
        solution: L3("m = G / g = {G} / 10 = {=G*100:0} g. d = m / V = {=G*100:0} / {Vh} = {dc} g/cm³.", "m = G / g = {G} / 10 = {=G*100:0} g. d = m / V = {=G*100:0} / {Vh} = {dc} g/cm³.", "m = G / g = {G} / 10 = {=G*100:0} g. d = m / V = {=G*100:0} / {Vh} = {dc} g/cm³.") },
      { kind: "number", points: 2, unit: "N", answer: "Fx", decimals: 2,
        partial: [{ points: 1, text: L3("Aynı cisim için yeni sıvıdaki kaldırma kuvvetini d · V · g ile bulur.", "Finds the buoyant force in the new liquid with d · V · g for the same object.", "Bestimmt die Auftriebskraft in der neuen Flüssigkeit mit d · V · g für denselben Körper.") }],
        text: L3("Cisim şekildeki üçüncü sıvıya tamamen batırılırsa dinamometre kaç N gösterir?", "If the object is completely immersed in the third liquid shown, what does the dynamometer read, in N?", "Welchen Wert in N zeigt der Kraftmesser, wenn der Körper vollständig in die dritte abgebildete Flüssigkeit getaucht wird?"),
        solution: L3("Yeni sıvıdaki kaldırma kuvveti = {rx} · {Vh} · 10 / 1000 = {=rx*Vh/100:2} N. Okuma = {G} − {=rx*Vh/100:2} = {Fx} N.", "Buoyant force in the new liquid = {rx} · {Vh} · 10 / 1000 = {=rx*Vh/100:2} N. Reading = {G} − {=rx*Vh/100:2} = {Fx} N.", "Auftriebskraft in der neuen Flüssigkeit = {rx} · {Vh} · 10 / 1000 = {=rx*Vh/100:2} N. Anzeige = {G} − {=rx*Vh/100:2} = {Fx} N.") },
    ],
    scenarios: [
      { // k1 alüminyum silindir, zeytinyağı
        vars: dv(2.7, 0.9, [50, 60, 80, 100, 120]),
        figure: (v, f) => dinFig(f, v, { kind: "silindir", max: 120, cls: "liq2", ad: ["zeytinyağı", "olive oil", "Olivenöl"] }),
        text: X((w) => w("Bir öğrenci, alüminyum bir silindiri dinamometreye asıyor: dinamometre havada {G} N, tamamen su içindeyken {Gw} N gösteriyor. Öğrenci silindiri daha sonra özkütlesi {rx} g/cm³ olan zeytinyağına batıracaktır. Aşağıdaki soruları cevaplayınız.",
          "A student hangs an aluminium cylinder on a dynamometer: it reads {G} N in air and {Gw} N when completely in water. The student will next immerse the cylinder in olive oil of density {rx} g/cm³. Answer the questions.",
          "Ein Schüler hängt einen Aluminiumzylinder an einen Kraftmesser: Er zeigt {G} N in Luft und {Gw} N, wenn er vollständig im Wasser ist. Danach taucht der Schüler den Zylinder in Olivenöl der Dichte {rx} g/cm³. Beantworte die Fragen.")),
      },
      { // k2 çelik blok, tuzlu su
        vars: dv(7.8, 1.2, [30, 40, 50, 60, 80]),
        figure: (v, f) => dinFig(f, v, { kind: "blok", max: 80, cls: "liq3", ad: ["tuzlu su", "salt water", "Salzwasser"] }),
        text: X((w) => w("Bir atölyede çelik bir blok dinamometreyle tartılıyor: havada {G} N, suya tamamen batırıldığında {Gw} N okunuyor. Blok sonra özkütlesi {rx} g/cm³ olan doygun tuzlu suya batırılacaktır. Aşağıdaki soruları cevaplayınız.",
          "In a workshop a steel block is weighed with a dynamometer: {G} N in air and {Gw} N when completely immersed in water. The block will next be immersed in saturated salt water of density {rx} g/cm³. Answer the questions.",
          "In einer Werkstatt wird ein Stahlblock mit einem Kraftmesser gewogen: {G} N in Luft und {Gw} N, wenn er vollständig in Wasser getaucht ist. Danach wird der Block in gesättigtes Salzwasser der Dichte {rx} g/cm³ getaucht. Beantworte die Fragen.")),
      },
      { // k3 altın külçe, gliserin
        vars: dv(19.3, 1.25, [20, 40, 60, 80, 100]),
        figure: (v, f) => dinFig(f, v, { kind: "blok", max: 100, cls: "liq3", ad: ["gliserin", "glycerol", "Glycerin"] }),
        text: X((w) => w("Bir kuyumcu, altın olduğu söylenen bir külçeyi dinamometreyle tartıyor: havada {G} N, suda {Gw} N okunuyor. Külçe sonra özkütlesi {rx} g/cm³ olan gliserine batırılacaktır. Aşağıdaki soruları cevaplayınız.",
          "A jeweller weighs an ingot said to be gold with a dynamometer: it reads {G} N in air and {Gw} N in water. The ingot will next be immersed in glycerol of density {rx} g/cm³. Answer the questions.",
          "Ein Juwelier wiegt einen angeblich goldenen Barren mit einem Kraftmesser: {G} N in Luft und {Gw} N in Wasser. Danach wird der Barren in Glycerin der Dichte {rx} g/cm³ getaucht. Beantworte die Fragen.")),
      },
      { // k4 cam küre, alkol
        vars: dv(2.5, 0.8, [40, 50, 60, 80, 100]),
        figure: (v, f) => dinFig(f, v, { kind: "kure", max: 100, cls: "liq2", ad: ["alkol", "alcohol", "Alkohol"] }),
        text: X((w) => w("Laboratuvarda bir cam küre dinamometreye asılıyor: havada {G} N, tamamen su içinde {Gw} N gösteriyor. Küre sonra özkütlesi {rx} g/cm³ olan etil alkole batırılacaktır. Aşağıdaki soruları cevaplayınız.",
          "In the laboratory a glass sphere is hung on a dynamometer: it reads {G} N in air and {Gw} N completely in water. The sphere will next be immersed in ethyl alcohol of density {rx} g/cm³. Answer the questions.",
          "Im Labor wird eine Glaskugel an einen Kraftmesser gehängt: Er zeigt {G} N in Luft und {Gw} N vollständig im Wasser. Danach wird die Kugel in Ethylalkohol der Dichte {rx} g/cm³ getaucht. Beantworte die Fragen.")),
      },
      { // k5 bakır parça, benzin
        vars: dv(8.9, 0.75, [20, 40, 60, 80, 100]),
        figure: (v, f) => dinFig(f, v, { kind: "tas", max: 100, cls: "liq2", ad: ["benzin", "petrol", "Benzin"] }),
        text: X((w) => w("Bir tamirci bakır bir parçayı dinamometreyle tartıyor: havada {G} N, suya batırılınca {Gw} N okunuyor. Parça sonra özkütlesi {rx} g/cm³ olan benzine batırılacaktır. Aşağıdaki soruları cevaplayınız.",
          "A mechanic weighs a copper part with a dynamometer: it reads {G} N in air and {Gw} N when immersed in water. The part will next be immersed in petrol of density {rx} g/cm³. Answer the questions.",
          "Ein Mechaniker wiegt ein Kupferteil mit einem Kraftmesser: {G} N in Luft und {Gw} N, wenn es in Wasser getaucht ist. Danach wird das Teil in Benzin der Dichte {rx} g/cm³ getaucht. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= areometre =======================
  // Areometre: kütle m (g), gövde kesiti A (cm²); suda batma derinliği h<sub>su</sub> = m / A, sıvıda h<sub>x</sub> (cm). Yüzer: m = d · A · h. Ölçek 4,5 px/cm, boy 20 cm.
  function areoFig(f, v, o) {
    const s = f.svg(340, 196), K = 4.5, surf = 74, L = 20, sw = 6 + 3 * Math.sqrt(v.A);
    const panel = (cx, h, hEt, sivi) => {
      s.add(f.kapSivi(cx - 70, 46, 140, 124, 96, { kind: o.kap, cls: sivi }));
      const yb = surf + h * K, yt = yb - L * K;
      s.add(f.cisimSekli(cx, (yt + yb - 24) / 2, sw, yb - 24 - yt, "silindir"), f.cisimSekli(cx, yb - 12, sw + 10, 24, "silindir", { cls: "obj" }));
      s.add(f.dimV(cx + sw / 2 + 12, surf, yb, "h", false, true), f.text(cx, 186, hEt, { cls: "mut", size: 11 }));
    };
    panel(80, v.hw, FC(f, "su, h = ?", "water, h = ?", "Wasser, h = ?"), "liq");
    panel(260, v.hx, FC(f, o.ad[0], o.ad[1], o.ad[2]) + ", h = " + f.n(v.hx, 1) + " cm", o.cls);
    s.add(f.text(170, 14, "m = " + f.n(v.m, 0) + " g, A = " + f.n(v.A, 1) + " cm²", { cls: "mut", size: 11 }));
    return s;
  }
  const av = (m, A, hx) => ({ p: P5, m: pk(...m), A: pk(...A), hx: pk(...hx), hw: "m / A", Vx: "A * hx", rx: "m / Vx" });
  QB.add({
    id: "yazili-kaldirma-areometre-batma-derinligi-ozkutle", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "ht2-areometre", type: "yazili", outcome: "FİZ.9.3.5",
    parts: [
      { kind: "number", points: 2, unit: "cm", answer: "hw", decimals: 1,
        partial: [{ points: 1, text: L3("Yüzen cismin batan hacmini, ağırlığına eşit kaldırma kuvvetinden (V = m / d<sub>su</sub>) bulur.", "Finds the submerged volume of the floating body from the buoyant force equal to its weight (V = m / d<sub>water</sub>).", "Bestimmt das eingetauchte Volumen des schwimmenden Körpers aus der Auftriebskraft, die seinem Gewicht entspricht (V = m / d<sub>Wasser</sub>).") }],
        text: L3("Areometre suda yüzerken gövdesinin kaç cm'si suyun içinde kalır? (d<sub>su</sub> = 1 g/cm³)", "When the hydrometer floats in water, how many cm of its stem are under water? (d<sub>water</sub> = 1 g/cm³)", "Wie viele cm seines Schafts sind unter Wasser, wenn das Aräometer im Wasser schwimmt? (d<sub>Wasser</sub> = 1 g/cm³)"),
        solution: L3("Yüzme: kaldırma kuvveti = ağırlık → d<sub>su</sub> · V · g = m · g → V = m / d<sub>su</sub> = {m} / 1 = {m} cm³. Derinlik h = V / A = {m} / {A} = {hw} cm.", "Floating: buoyant force = weight → d<sub>water</sub> · V · g = m · g → V = m / d<sub>water</sub> = {m} / 1 = {m} cm³. Depth h = V / A = {m} / {A} = {hw} cm.", "Schwimmen: Auftriebskraft = Gewicht → d<sub>Wasser</sub> · V · g = m · g → V = m / d<sub>Wasser</sub> = {m} / 1 = {m} cm³. Tiefe h = V / A = {m} / {A} = {hw} cm.") },
      { kind: "number", points: 1, unit: "cm³", answer: "Vx", decimals: 1,
        text: L3("Areometre şekildeki sıvıda yüzerken sıvıya batan hacmi kaç cm³'tür?", "When the hydrometer floats in the liquid shown, what is its submerged volume, in cm³?", "Wie groß ist das eingetauchte Volumen des Aräometers, wenn es in der abgebildeten Flüssigkeit schwimmt, in cm³?"),
        solution: L3("V = A · h = {A} · {hx} = {Vx} cm³.", "V = A · h = {A} · {hx} = {Vx} cm³.", "V = A · h = {A} · {hx} = {Vx} cm³.") },
      { kind: "number", points: 2, unit: "g/cm³", answer: "rx", decimals: 2,
        partial: [{ points: 1, text: L3("Yüzme koşulunu d · V · g = m · g olarak yazar.", "Writes the floating condition as d · V · g = m · g.", "Schreibt die Schwimmbedingung als d · V · g = m · g.") }],
        text: L3("Sıvının özkütlesi kaç g/cm³'tür?", "What is the density of the liquid, in g/cm³?", "Wie groß ist die Dichte der Flüssigkeit, in g/cm³?"),
        solution: L3("d · V · g = m · g → d = m / V = {m} / {Vx} = {rx} g/cm³.", "d · V · g = m · g → d = m / V = {m} / {Vx} = {rx} g/cm³.", "d · V · g = m · g → d = m / V = {m} / {Vx} = {rx} g/cm³.") },
      { kind: "text", points: 2,
        text: L3("Areometre bu sıvıda sudakinden daha az mı, daha çok mu batmıştır? Neden? Özkütlesi daha büyük bir sıvıda batma derinliği nasıl değişirdi?", "Does the hydrometer sink less or more in this liquid than in water? Why? How would the depth change in a liquid of even greater density?", "Taucht das Aräometer in dieser Flüssigkeit weniger oder mehr ein als in Wasser? Warum? Wie änderte sich die Tiefe in einer Flüssigkeit noch größerer Dichte?"),
        model: L3("Areometre her sıvıda kendi ağırlığına eşit kaldırma kuvvetiyle yüzer (F = d · V · g = m · g). Ağırlık sabit olduğundan sıvının özkütlesi büyüdükçe aynı kaldırma kuvveti için daha az hacmin batması yeter. Bu sıvının özkütlesi sudan farklı olduğu için batma derinliği değişmiştir; daha yoğun bir sıvıda areometre daha az, daha az yoğun sıvıda daha çok batar.", "The hydrometer floats in every liquid with a buoyant force equal to its own weight (F = d · V · g = m · g). As the weight is constant, a larger liquid density needs a smaller submerged volume for the same buoyant force. So the depth differs from that in water; in a denser liquid the hydrometer sinks less, in a less dense one it sinks more.", "Das Aräometer schwimmt in jeder Flüssigkeit mit einer Auftriebskraft gleich seinem Gewicht (F = d · V · g = m · g). Da das Gewicht konstant ist, genügt bei größerer Dichte ein kleineres eingetauchtes Volumen. Daher unterscheidet sich die Tiefe von der im Wasser; in einer dichteren Flüssigkeit taucht es weniger ein, in einer weniger dichten mehr."),
        rubric: [
          { points: 1, text: L3("Yüzen areometrede kaldırma kuvvetinin ağırlığa eşit (sabit) olduğunu belirtir.", "States that for the floating hydrometer the buoyant force equals its (constant) weight.", "Nennt, dass beim schwimmenden Aräometer die Auftriebskraft seinem (konstanten) Gewicht entspricht.") },
          { points: 1, text: L3("Özkütle büyüdükçe batan hacmin (batma derinliğinin) azaldığını doğru yorumlar.", "Correctly concludes that a greater density means a smaller submerged volume (depth).", "Folgert richtig, dass größere Dichte ein kleineres eingetauchtes Volumen (kleinere Tiefe) bedeutet.") },
        ] },
    ],
    scenarios: [
      { // k1 süt
        vars: av([20, 24, 25, 30, 18], [2, 2, 2.5, 3, 1.5], [9.7, 11.7, 9.7, 9.7, 11.7]),
        figure: (v, f) => areoFig(f, v, { kap: "kova", cls: "liq", ad: ["süt", "milk", "Milch"] }),
        text: X((w) => w("Bir süt işletmesinde kütlesi {m} g, gövde kesiti {A} cm² olan bir areometre (süt ölçer) önce suda, sonra bir süt numunesinde yüzdürülüyor. Sütte gövdesinin {hx} cm'si sıvı içinde kalıyor. Aşağıdaki soruları cevaplayınız.",
          "In a dairy a hydrometer (lactometer) of mass {m} g and stem cross-section {A} cm² is floated first in water and then in a milk sample. In the milk {hx} cm of its stem is under the liquid. Answer the questions.",
          "In einer Molkerei schwimmt ein Aräometer (Laktometer) der Masse {m} g und Schaftquerschnitt {A} cm² zuerst in Wasser, dann in einer Milchprobe. In der Milch sind {hx} cm seines Schafts unter der Flüssigkeit. Beantworte die Fragen.")),
      },
      { // k2 tuzlu su akvaryum
        vars: av([24, 30, 36, 20, 27], [2, 2.5, 3, 2, 2.5], [10, 10, 10, 8.3, 9]),
        figure: (v, f) => areoFig(f, v, { kap: "akvaryum", cls: "liq3", ad: ["tuzlu su", "salt water", "Salzwasser"] }),
        text: X((w) => w("Bir deniz akvaryumunda suyun tuzluluğunu denetlemek için kütlesi {m} g, gövde kesiti {A} cm² olan bir areometre kullanılıyor. Areometre tatlı suda yüzdürüldükten sonra akvaryum suyunda yüzdürülüyor ve gövdesinin {hx} cm'si suyun içinde kalıyor. Aşağıdaki soruları cevaplayınız.",
          "To check the salinity in a marine aquarium a hydrometer of mass {m} g and stem cross-section {A} cm² is used. After floating in fresh water it is floated in the aquarium water, where {hx} cm of its stem is submerged. Answer the questions.",
          "Um den Salzgehalt in einem Meerwasseraquarium zu prüfen, wird ein Aräometer der Masse {m} g und Schaftquerschnitt {A} cm² benutzt. Nach dem Schwimmen in Süßwasser schwimmt es im Aquariumwasser, wo {hx} cm seines Schafts eingetaucht sind. Beantworte die Fragen.")),
      },
      { // k3 zeytinyağı
        vars: av([20, 25, 30, 22, 24], [2, 2.5, 3, 2, 2], [10.9, 10.9, 10.9, 12, 13]),
        figure: (v, f) => areoFig(f, v, { kap: "beher", cls: "liq2", ad: ["zeytinyağı", "olive oil", "Olivenöl"] }),
        text: X((w) => w("Bir yağ fabrikasında kütlesi {m} g, gövde kesiti {A} cm² olan bir areometre, saflığı kontrol edilecek zeytinyağına batırılıyor. Areometre önce suda ölçülmüş; yağda gövdesinin {hx} cm'si yağın içinde kalıyor. Aşağıdaki soruları cevaplayınız.",
          "In an oil mill a hydrometer of mass {m} g and stem cross-section {A} cm² is placed in olive oil whose purity is to be checked. It was first measured in water; in the oil {hx} cm of its stem is under the oil. Answer the questions.",
          "In einer Ölmühle wird ein Aräometer der Masse {m} g und Schaftquerschnitt {A} cm² in Olivenöl getaucht, dessen Reinheit geprüft werden soll. Es wurde zuerst in Wasser gemessen; im Öl sind {hx} cm seines Schafts unter dem Öl. Beantworte die Fragen.")),
      },
      { // k4 akü sıvısı
        vars: av([24, 30, 36, 32, 26], [2, 2.5, 3, 2.5, 2], [9.4, 9.4, 9.4, 10, 10.2]),
        figure: (v, f) => areoFig(f, v, { kap: "beher", cls: "liq3", ad: ["akü sıvısı", "battery acid", "Batteriesäure"] }),
        text: X((w) => w("Bir oto servisinde akü sıvısının yoğunluğu, kütlesi {m} g ve gövde kesiti {A} cm² olan bir areometreyle ölçülüyor. Areometre suda yüzdürüldükten sonra akü sıvısında yüzdürülüyor; gövdesinin {hx} cm'si sıvının içinde kalıyor. Aşağıdaki soruları cevaplayınız.",
          "At a car workshop the density of battery acid is measured with a hydrometer of mass {m} g and stem cross-section {A} cm². After floating in water it is floated in the battery acid, where {hx} cm of its stem is under the liquid. Answer the questions.",
          "In einer Autowerkstatt wird die Dichte von Batteriesäure mit einem Aräometer der Masse {m} g und Schaftquerschnitt {A} cm² gemessen. Nach dem Schwimmen in Wasser schwimmt es in der Batteriesäure, wo {hx} cm seines Schafts unter der Flüssigkeit sind. Beantworte die Fragen.")),
      },
      { // k5 şeker şurubu
        vars: av([27, 30, 36, 28, 35], [2, 2.5, 3, 2, 2.5], [10, 8.9, 8.9, 10.4, 10.4]),
        figure: (v, f) => areoFig(f, v, { kap: "kova", cls: "liq2", ad: ["şurup", "syrup", "Sirup"] }),
        text: X((w) => w("Bir şekerleme atölyesinde kütlesi {m} g, gövde kesiti {A} cm² olan bir areometre, şeker şurubunun koyuluğunu denetlemek için kullanılıyor. Areometre suda ve sonra şurupta yüzdürülüyor; şurupta gövdesinin {hx} cm'si sıvının içinde kalıyor. Aşağıdaki soruları cevaplayınız.",
          "In a confectionery a hydrometer of mass {m} g and stem cross-section {A} cm² is used to check the thickness of sugar syrup. It is floated in water and then in the syrup; in the syrup {hx} cm of its stem is under the liquid. Answer the questions.",
          "In einer Konditorei wird ein Aräometer der Masse {m} g und Schaftquerschnitt {A} cm² benutzt, um die Dichte von Zuckersirup zu prüfen. Es schwimmt in Wasser und dann im Sirup; im Sirup sind {hx} cm seines Schafts unter der Flüssigkeit. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= sal-yuk =======================
  // Sal/duba tamamen batana kadar (üst yüzü su seviyesinde) yüklenir. F<sub>maks</sub> = d · V · g; yük = d · V − m<sub>sal</sub>; kişi sayısı = ⌊yük / m<sub>kişi</sub>⌋.
  // Ölçek: 40 px/m (yatay ve düşey aynı). o.tip: "sal" | "varil" | "duba" | "sisme" | "mavna"
  function salFig(f, v, o) {
    const s = f.svg(340, 196), K = 40, wl = 120, cx = 170;
    s.add(f.rect(0, wl, 340, 50, "liq"), f.line(0, wl, 340, wl, "liq-edge"));
    let top = wl;
    if (o.tip === "varil") {
      const n = v.n, bw = 0.6 * K, x0 = cx - (n * bw) / 2;
      for (let i = 0; i < n; i++) s.add(f.rect(x0 + i * bw + 1, wl, bw - 2, 0.7 * K, "obj", 3));
      s.add(f.rect(x0 - 4, wl - 4, n * bw + 8, 4, "ghost"));
      top = wl - 4;
    } else if (o.tip === "duba") {
      const wd = v.W * K, hd = v.H * K, gap = 1.6 * K, x0 = cx - (2 * wd + gap) / 2;
      s.add(f.rect(x0, wl, wd, hd, "obj", 3), f.rect(x0 + wd + gap, wl, wd, hd, "obj", 3), f.rect(x0 - 6, wl - 4, 2 * wd + gap + 12, 4, "ghost"));
      top = wl - 4;
    } else {
      const wb = v.L * K, hb = v.H * K, x0 = cx - wb / 2;
      s.add(f.rect(x0, wl, wb, hb, "obj", o.tip === "sisme" ? Math.min(8, hb / 2) : 2));
      if (o.tip === "sal") for (let i = 1; i < 4; i++) s.add(f.line(x0 + (i * wb) / 4, wl, x0 + (i * wb) / 4, wl + hb, "thin"));
      if (o.tip === "mavna") for (const px of [x0 + 6, x0 + wb - 6]) s.add(f.line(px, wl, px, wl - 18, "ln"));
    }
    s.add(f.kisi(cx, top, 68));
    s.add(f.text(cx - 26, top - 34, FC(f, "kişi: ", "person: ", "Person: ") + f.n(v.mk, 0) + " kg", { a: "end", cls: "mut", size: 11 }));
    s.add(f.text(cx, 14, o.dim(v, f), { cls: "mut", size: 11 }));
    s.add(f.text(cx, 28, FC(f, o.ad[0], o.ad[1], o.ad[2]) + ": " + f.n(v.ms, 0) + " kg", { cls: "mut", size: 11 }));
    s.add(f.text(cx, 186, FC(f, o.sv[0], o.sv[1], o.sv[2]) + ", d = " + f.n(v.d, 0) + " kg/m³", { cls: "mut", size: 11 }));
    return s;
  }
  const LWH = (L, W, H, ms, mk, d) => ({ p: P5, L: pk(...L), W: pk(...W), H: pk(...H), ms: pk(...ms), mk: pk(...mk), d, n: 1, V: "L * W * H" });
  const sv = (extra) => ({ ...extra, Fm: "d * V * 10", Y: "d * V - ms", N: "floor(Y / mk)" });
  QB.add({
    id: "yazili-kaldirma-sal-en-fazla-yuk-kisi", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "ht2-sal-yuk", type: "yazili", outcome: "FİZ.9.3.6",
    parts: [
      { kind: "number", points: 1, unit: "m³", answer: "V", decimals: 2,
        text: L3("Salın (yüzen düzeneğin) toplam hacmi kaç m³'tür?", "What is the total volume of the raft (floating assembly), in m³?", "Wie groß ist das Gesamtvolumen des Floßes (schwimmenden Aufbaus), in m³?"),
        solution: L3("{if:kurgu == 2|Varil sayısı · varil hacmi = {n} · 0,2 = {V} m³.|{if:kurgu == 3|İki duba: V = 2 · L · W · H = 2 · {L} · {W} · {H} = {V} m³.|V = L · W · H = {L} · {W} · {H} = {V} m³.}}",
          "{if:kurgu == 2|Number of barrels · volume of a barrel = {n} · 0.2 = {V} m³.|{if:kurgu == 3|Two floats: V = 2 · L · W · H = 2 · {L} · {W} · {H} = {V} m³.|V = L · W · H = {L} · {W} · {H} = {V} m³.}}",
          "{if:kurgu == 2|Anzahl der Fässer · Volumen eines Fasses = {n} · 0,2 = {V} m³.|{if:kurgu == 3|Zwei Schwimmkörper: V = 2 · L · W · H = 2 · {L} · {W} · {H} = {V} m³.|V = L · W · H = {L} · {W} · {H} = {V} m³.}}") },
      { kind: "number", points: 1, unit: "N", answer: "Fm", decimals: 0,
        text: L3("Sal tamamen suya battığında (üst yüzü su seviyesinde iken) ona etki eden kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force on the raft when it is completely submerged (top at water level), in N? (g = 10 m/s²)", "Wie groß ist die Auftriebskraft auf das Floß, wenn es vollständig eingetaucht ist (Oberseite auf Wasserhöhe), in N? (g = 10 m/s²)"),
        solution: L3("F = d · V · g = {d} · {V} · 10 = {Fm} N.", "F = d · V · g = {d} · {V} · 10 = {Fm} N.", "F = d · V · g = {d} · {V} · 10 = {Fm} N.") },
      { kind: "number", points: 2, unit: "kg", answer: "Y", decimals: 1,
        partial: [{ points: 1, text: L3("Sınırda kaldırma kuvvetinin sal ile yükün toplam ağırlığına eşit olduğunu yazar.", "Writes that at the limit the buoyant force equals the total weight of raft and load.", "Schreibt, dass an der Grenze die Auftriebskraft dem Gesamtgewicht von Floß und Last entspricht.") }],
        text: L3("Sal batmadan en fazla kaç kg yük taşıyabilir?", "What is the greatest load, in kg, the raft can carry without sinking?", "Welche Last in kg kann das Floß höchstens tragen, ohne zu sinken?"),
        solution: L3("Sınırda F = (m<sub>sal</sub> + m<sub>yük</sub>) · g → m<sub>yük</sub> = d · V − m<sub>sal</sub> = {d} · {V} − {ms} = {Y} kg.", "At the limit F = (m<sub>raft</sub> + m<sub>load</sub>) · g → m<sub>load</sub> = d · V − m<sub>raft</sub> = {d} · {V} − {ms} = {Y} kg.", "An der Grenze F = (m<sub>Floß</sub> + m<sub>Last</sub>) · g → m<sub>Last</sub> = d · V − m<sub>Floß</sub> = {d} · {V} − {ms} = {Y} kg.") },
      { kind: "number", points: 2, unit: "kişi", answer: "N", decimals: 0,
        partial: [{ points: 1, text: L3("Yük kütlesini bir kişinin kütlesine böler.", "Divides the load mass by the mass of one person.", "Teilt die Lastmasse durch die Masse einer Person.") }],
        text: L3("Sala en fazla kaç kişi binebilir? (Kişi sayısı tam sayı olmalıdır.)", "At most how many people can board the raft? (The number of people must be a whole number.)", "Wie viele Personen können höchstens auf das Floß? (Die Personenzahl muss ganzzahlig sein.)"),
        solution: L3("{Y} / {mk} = {=Y/mk:2} → en fazla {N} kişi (kesirli kişi olmaz, aşağı yuvarlanır).", "{Y} / {mk} = {=Y/mk:2} → at most {N} people (there are no fractions of a person, so round down).", "{Y} / {mk} = {=Y/mk:2} → höchstens {N} Personen (keine Bruchteile, es wird abgerundet).") },
    ],
    scenarios: [
      { // k1 tahta sal
        vars: sv(LWH([3, 3, 4, 4, 5], [2, 2.5, 2, 2.5, 2], [0.2, 0.2, 0.2, 0.25, 0.25], [720, 900, 960, 1500, 1500], [70, 72, 75, 70, 65], 1000)),
        figure: (v, f) => salFig(f, v, { tip: "sal", ad: ["sal", "raft", "Floß"], sv: ["tatlı su", "fresh water", "Süßwasser"], dim: (v, f) => "L = " + f.n(v.L, 0) + " m, W = " + f.n(v.W, 1) + " m, H = " + f.n(v.H, 2) + " m" }),
        text: X((w) => w("Bir gölde kullanılacak tahta sal, boyu {L} m, eni {W} m, kalınlığı {H} m olan dikdörtgen prizma biçimindedir ve kütlesi {ms} kg'dır. Sal, üst yüzü su seviyesine gelene kadar yüklenebilir (taşma sınırı). Bir kişinin kütlesi {mk} kg'dır; göl suyunun özkütlesi {d} kg/m³'tür. Aşağıdaki soruları cevaplayınız.",
          "A wooden raft for use on a lake is a rectangular block {L} m long, {W} m wide and {H} m thick, with a mass of {ms} kg. The raft may be loaded until its top surface reaches the water level (limit of swamping). One person has a mass of {mk} kg; the density of the lake water is {d} kg/m³. Answer the questions.",
          "Ein Holzfloß für einen See ist ein quaderförmiger Block, {L} m lang, {W} m breit und {H} m dick, mit einer Masse von {ms} kg. Das Floß darf beladen werden, bis seine Oberseite die Wasserhöhe erreicht (Überflutungsgrenze). Eine Person hat eine Masse von {mk} kg; die Dichte des Seewassers beträgt {d} kg/m³. Beantworte die Fragen.")),
      },
      { // k2 plastik varillerden sal
        vars: { p: P5, n: pk(6, 7, 8, 9, 10), V: "n * 0.2", ms: pk(164, 178, 192, 206, 220), mk: pk(70, 75, 80, 70, 75), d: 1000, L: 1, W: 1, H: 1, Fm: "d * V * 10", Y: "d * V - ms", N: "floor(Y / mk)" },
        figure: (v, f) => salFig(f, v, { tip: "varil", ad: ["varil sal", "barrel raft", "Fassfloß"], sv: ["tatlı su", "fresh water", "Süßwasser"], dim: (v, f) => FC(f, "varil sayısı: ", "barrels: ", "Fässer: ") + f.n(v.n, 0) + FC(f, ", her biri 0,2 m³", ", 0.2 m³ each", ", je 0,2 m³") }),
        text: X((w) => w("Bir kamp alanında {n} boş plastik varil yan yana bağlanıp üzerine bir tahta platform konularak sal yapılıyor. Her varil 0,2 m³ hacmindedir ve tamamen suya batabilir; platform su seviyesindedir. Sal (varillerle birlikte) {ms} kg'dır. Bir kişinin kütlesi {mk} kg'dır; suyun özkütlesi {d} kg/m³'tür. Aşağıdaki soruları cevaplayınız.",
          "At a camp site {n} empty plastic barrels are tied side by side and a wooden platform is placed on them to make a raft. Each barrel has a volume of 0.2 m³ and can sink completely; the platform is at water level. The raft (with the barrels) has a mass of {ms} kg. One person has a mass of {mk} kg; the density of the water is {d} kg/m³. Answer the questions.",
          "Auf einem Campingplatz werden {n} leere Plastikfässer nebeneinander verbunden und mit einer Holzplattform zu einem Floß gemacht. Jedes Fass hat ein Volumen von 0,2 m³ und kann vollständig eintauchen; die Plattform liegt auf Wasserhöhe. Das Floß (mit den Fässern) hat eine Masse von {ms} kg. Eine Person hat eine Masse von {mk} kg; die Dichte des Wassers beträgt {d} kg/m³. Beantworte die Fragen.")),
      },
      { // k3 strafor dubalı iskele
        vars: { p: P5, L: pk(2.5, 3, 2.5, 3, 3.5), W: pk(0.8, 0.8, 1, 1, 0.8), H: pk(0.4, 0.4, 0.4, 0.5, 0.4), n: 2, V: "2 * L * W * H", ms: pk(90, 110, 120, 160, 130), mk: pk(75, 80, 70, 80, 75), d: 1000, Fm: "d * V * 10", Y: "d * V - ms", N: "floor(Y / mk)" },
        figure: (v, f) => salFig(f, v, { tip: "duba", ad: ["iskele", "landing stage", "Steg"], sv: ["tatlı su", "fresh water", "Süßwasser"], dim: (v, f) => FC(f, "duba: ", "float: ", "Schwimmer: ") + "L = " + f.n(v.L, 1) + " m, W = " + f.n(v.W, 1) + " m, H = " + f.n(v.H, 1) + " m" }),
        text: X((w) => w("Bir göl kıyısındaki yüzen iskele, her biri boyu {L} m, eni {W} m, yüksekliği {H} m olan iki strafor dubanın üzerine oturtulmuş bir platformdan oluşur. İskelenin (dubalarla birlikte) kütlesi {ms} kg'dır; duba tamamen suya batana kadar yüklenebilir. Bir kişinin kütlesi {mk} kg'dır; suyun özkütlesi {d} kg/m³'tür. Aşağıdaki soruları cevaplayınız.",
          "A floating landing stage on a lake shore consists of a platform resting on two polystyrene floats, each {L} m long, {W} m wide and {H} m high. The stage (with the floats) has a mass of {ms} kg; it can be loaded until the floats are completely submerged. One person has a mass of {mk} kg; the density of the water is {d} kg/m³. Answer the questions.",
          "Ein schwimmender Steg am Seeufer besteht aus einer Plattform auf zwei Styroporschwimmern, die je {L} m lang, {W} m breit und {H} m hoch sind. Der Steg (mit den Schwimmern) hat eine Masse von {ms} kg; er darf beladen werden, bis die Schwimmer vollständig eingetaucht sind. Eine Person hat eine Masse von {mk} kg; die Dichte des Wassers beträgt {d} kg/m³. Beantworte die Fragen.")),
      },
      { // k4 şişme platform, deniz suyu
        vars: sv(LWH([3, 3, 4, 4, 5], [2, 2.5, 2, 2.5, 2], [0.3, 0.3, 0.3, 0.3, 0.3], [60, 75, 80, 100, 100], [70, 65, 80, 75, 70], 1025)),
        figure: (v, f) => salFig(f, v, { tip: "sisme", ad: ["şişme platform", "inflatable platform", "Schlauchplattform"], sv: ["deniz suyu", "sea water", "Meerwasser"], dim: (v, f) => "L = " + f.n(v.L, 0) + " m, W = " + f.n(v.W, 1) + " m, H = " + f.n(v.H, 1) + " m" }),
        text: X((w) => w("Bir plajda deniz üzerinde kullanılan şişme platform, boyu {L} m, eni {W} m, kalınlığı {H} m olan dikdörtgen prizma gibi kabul edilsin ve kütlesi {ms} kg olsun. Platform, üst yüzü su seviyesine gelene kadar yüklenebilir. Bir kişinin kütlesi {mk} kg'dır; deniz suyunun özkütlesi {d} kg/m³'tür. Aşağıdaki soruları cevaplayınız.",
          "An inflatable platform used on the sea at a beach is treated as a rectangular block {L} m long, {W} m wide and {H} m thick, with a mass of {ms} kg. It can be loaded until its top surface reaches the water level. One person has a mass of {mk} kg; the density of sea water is {d} kg/m³. Answer the questions.",
          "Eine am Strand auf dem Meer benutzte Schlauchplattform gilt als Quader, {L} m lang, {W} m breit und {H} m dick, mit einer Masse von {ms} kg. Sie darf beladen werden, bis ihre Oberseite die Wasserhöhe erreicht. Eine Person hat eine Masse von {mk} kg; die Dichte des Meerwassers beträgt {d} kg/m³. Beantworte die Fragen.")),
      },
      { // k5 çelik mavna
        vars: sv(LWH([4, 4, 5, 5, 6], [2, 2.5, 2, 2.5, 2.5], [0.25, 0.25, 0.3, 0.3, 0.3], [500, 600, 750, 900, 1100], [80, 85, 80, 70, 80], 1000)),
        figure: (v, f) => salFig(f, v, { tip: "mavna", ad: ["mavna", "barge", "Schute"], sv: ["nehir suyu", "river water", "Flusswasser"], dim: (v, f) => "L = " + f.n(v.L, 0) + " m, W = " + f.n(v.W, 1) + " m, H = " + f.n(v.H, 2) + " m" }),
        text: X((w) => w("Bir nehirde yolcu taşıyan dikdörtgen prizma biçimli çelik bir mavnanın boyu {L} m, eni {W} m, yüksekliği {H} m ve kütlesi {ms} kg'dır. Mavna, güverte seviyesi su seviyesine gelene kadar yüklenebilir. Bir yolcunun kütlesi {mk} kg'dır; nehir suyunun özkütlesi {d} kg/m³'tür. Aşağıdaki soruları cevaplayınız.",
          "A rectangular steel barge carrying passengers on a river is {L} m long, {W} m wide, {H} m high and has a mass of {ms} kg. It can be loaded until its deck reaches the water level. One passenger has a mass of {mk} kg; the density of the river water is {d} kg/m³. Answer the questions.",
          "Eine quaderförmige Stahlschute, die auf einem Fluss Passagiere befördert, ist {L} m lang, {W} m breit, {H} m hoch und hat eine Masse von {ms} kg. Sie darf beladen werden, bis ihr Deck die Wasserhöhe erreicht. Ein Passagier hat eine Masse von {mk} kg; die Dichte des Flusswassers beträgt {d} kg/m³. Beantworte die Fragen.")),
      },
    ],
  });
})();
