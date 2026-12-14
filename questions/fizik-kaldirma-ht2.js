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
      s.add(f.cisimSekli(cx, 98 + ch / 2, cw, ch, o.kind));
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
})();
