// FİZİK · fizik bilimi ve ölçme (9) — ht2 açık uçlu kalıbı (#165).
// Tüm soru, metin ve şekiller bu proje için özgün yazılmıştır; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht2.js) yeniden hesaplar.
//   ht2-duyarlik: aynı büyüklüğü iki farklı duyarlıkta aletle ölçme; mutlak hata (en küçük bölmenin yarısı) ve bağıl hata (5 farklı alet çifti)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const BIRIM = chain(["cm", "cm³", "°C", "g", "s"]);

  // ---- şekil: soldaki nesne (o.ikon) + iki ölçek şeridi; her şerit 10 bölmelik pencere (bölme = 22 px), ▽ okuma değerinin gerçek konumunda ----
  // o: {ikon: (s) => void, adA, adB: [tr, en, de], bir: birim yazısı}
  function ikiAletFig(f, v, o) {
    const s = f.svg(340, 190);
    o.ikon(s);
    [[0, "dA", "xA", o.adA, 22], [1, "dB", "xB", o.adB, 112]].forEach(([i, dk, xk, ad, y0]) => {
      const d = v[dk], x = v[xk], pen = 10 * d, bas = Math.floor(x / pen + 1e-9) * pen, dec = d < 1 ? 1 : 0;
      const px = 100 + ((x - bas) / pen) * 220;
      s.add(f.text(100, y0 - 8, FC(f, ad[0], ad[1], ad[2]), { cls: "b", a: "start" }));
      s.add(f.poly([[px - 5, y0 + 2], [px + 5, y0 + 2], [px, y0 + 12]], "obj"));
      s.add(f.rect(100, y0 + 14, 220, 16, "ghost", 2));
      for (let k = 0; k <= 10; k++) s.add(f.line(100 + k * 22, y0 + 30, 100 + k * 22, y0 + 30 - (k % 5 === 0 ? 11 : 6), "thin"));
      s.add(f.text(100, y0 + 41, f.n(bas, dec), { cls: "mut", a: "middle", size: 9 }), f.text(320, y0 + 41, f.n(bas + pen, dec), { cls: "mut", a: "middle", size: 9 }));
      s.add(f.text(100, y0 + 54, FC(f, "en küçük bölme: ", "smallest division: ", "kleinste Teilung: ") + f.$(dk) + " " + o.bir, { cls: "mut", a: "start", size: 11 }));
      s.add(f.text(100, y0 + 67, FC(f, "okuma: ", "reading: ", "Ablesung: ") + f.$(xk) + " " + o.bir, { cls: "mut", a: "start", size: 11 }));
    });
    return s;
  }

  QB.add({
    id: "yazili-bilim-duyarlik-okuma-bagil-hata", subject: "fizik", topic: "bilim", grade: 9, level: 2,
    aile: "ht2-duyarlik", type: "yazili", outcome: "FİZ.9.1.4",
    parts: [
      { kind: "number", points: 1, unit: "", answer: "hB", decimals: 2,
        text: K5(["B aletiyle yapılan ölçümün mutlak hatası kaç cm'dir? (Mutlak hata, aletin en küçük bölmesinin yarısıdır.)", "B aletiyle yapılan ölçümün mutlak hatası kaç cm³'tür? (Mutlak hata, aletin en küçük bölmesinin yarısıdır.)", "B aletiyle yapılan ölçümün mutlak hatası kaç °C'dir? (Mutlak hata, aletin en küçük bölmesinin yarısıdır.)", "B aletiyle yapılan ölçümün mutlak hatası kaç g'dır? (Mutlak hata, aletin en küçük bölmesinin yarısıdır.)", "B aletiyle yapılan ölçümün mutlak hatası kaç s'dir? (Mutlak hata, aletin en küçük bölmesinin yarısıdır.)"],
          ["What is the absolute error of the measurement with instrument B, in cm? (The absolute error is half the smallest division.)", "What is the absolute error of the measurement with instrument B, in cm³? (The absolute error is half the smallest division.)", "What is the absolute error of the measurement with instrument B, in °C? (The absolute error is half the smallest division.)", "What is the absolute error of the measurement with instrument B, in g? (The absolute error is half the smallest division.)", "What is the absolute error of the measurement with instrument B, in s? (The absolute error is half the smallest division.)"],
          ["Wie groß ist der absolute Fehler der Messung mit Gerät B, in cm? (Der absolute Fehler ist die Hälfte der kleinsten Teilung.)", "Wie groß ist der absolute Fehler der Messung mit Gerät B, in cm³? (Der absolute Fehler ist die Hälfte der kleinsten Teilung.)", "Wie groß ist der absolute Fehler der Messung mit Gerät B, in °C? (Der absolute Fehler ist die Hälfte der kleinsten Teilung.)", "Wie groß ist der absolute Fehler der Messung mit Gerät B, in g? (Der absolute Fehler ist die Hälfte der kleinsten Teilung.)", "Wie groß ist der absolute Fehler der Messung mit Gerät B, in s? (Der absolute Fehler ist die Hälfte der kleinsten Teilung.)"]),
        solution: L3("Mutlak hata = en küçük bölme / 2 = {dB} / 2 = {hB} " + BIRIM + ".", "Absolute error = smallest division / 2 = {dB} / 2 = {hB} " + BIRIM + ".", "Absoluter Fehler = kleinste Teilung / 2 = {dB} / 2 = {hB} " + BIRIM + ".") },
      { kind: "number", points: 2, unit: "%", answer: "bA", decimals: 2,
        partial: [{ points: 1, text: L3("A aletinin mutlak hatasını (en küçük bölmenin yarısı) bulur.", "Finds the absolute error of instrument A (half the smallest division).", "Bestimmt den absoluten Fehler von Gerät A (halbe kleinste Teilung).") }],
        text: L3("A aletiyle yapılan ölçümün bağıl hatası yüzde kaçtır?", "What is the relative error of the measurement with instrument A, in percent?", "Wie groß ist der relative Fehler der Messung mit Gerät A in Prozent?"),
        solution: L3("A'nın mutlak hatası = {dA} / 2 = {hA}. Bağıl hata = mutlak hata / okuma · 100 = {hA} / {xA} · 100 = %{bA}.", "Absolute error of A = {dA} / 2 = {hA}. Relative error = absolute error / reading · 100 = {hA} / {xA} · 100 = {bA} %.", "Absoluter Fehler von A = {dA} / 2 = {hA}. Relativer Fehler = absoluter Fehler / Ablesung · 100 = {hA} / {xA} · 100 = {bA} %.") },
      { kind: "number", points: 2, unit: "%", answer: "bB", decimals: 2,
        partial: [{ points: 1, text: L3("Bağıl hatayı mutlak hata / okuma · 100 olarak yazar.", "Writes the relative error as absolute error / reading · 100.", "Schreibt den relativen Fehler als absoluter Fehler / Ablesung · 100.") }],
        text: L3("B aletiyle yapılan ölçümün bağıl hatası yüzde kaçtır?", "What is the relative error of the measurement with instrument B, in percent?", "Wie groß ist der relative Fehler der Messung mit Gerät B in Prozent?"),
        solution: L3("Bağıl hata = {hB} / {xB} · 100 = %{bB}.", "Relative error = {hB} / {xB} · 100 = {bB} %.", "Relativer Fehler = {hB} / {xB} · 100 = {bB} %.") },
      { kind: "text", points: 2,
        text: L3("Hangi aletle yapılan ölçüm daha güvenilirdir? Bağıl hataları karşılaştırarak ve bölme aralığının etkisini belirterek açıklayınız.", "Which instrument gives the more reliable measurement? Explain by comparing the relative errors and stating the effect of the division spacing.", "Welches Gerät liefert die zuverlässigere Messung? Erkläre durch Vergleich der relativen Fehler und nenne den Einfluss der Teilungsabstände."),
        model: L3("B aletiyle yapılan ölçüm daha güvenilirdir. B'nin en küçük bölmesi daha küçük olduğundan mutlak hatası da küçüktür; bu yüzden bağıl hatası A'nınkinden azdır. Bölmeleri daha sık (daha duyarlı) alet, okuma belirsizliğini azaltır.", "The measurement with instrument B is more reliable. Its smallest division is smaller, so its absolute error is smaller; therefore its relative error is lower than A's. An instrument with finer divisions (higher precision) reduces the reading uncertainty.", "Die Messung mit Gerät B ist zuverlässiger. Seine kleinste Teilung ist kleiner, daher ist auch der absolute Fehler kleiner und der relative Fehler geringer als bei A. Ein Gerät mit feinerer Teilung (höhere Genauigkeit) verringert die Ableseunsicherheit."),
        rubric: [
          { points: 1, text: L3("B aletinin ölçümünü daha güvenilir bulur ve bağıl hataların karşılaştırmasına dayandırır.", "Chooses B as more reliable, based on the comparison of relative errors.", "Wählt B als zuverlässiger, begründet mit dem Vergleich der relativen Fehler.") },
          { points: 1, text: L3("Küçük bölmenin (duyarlı aletin) mutlak hatayı ve belirsizliği azalttığını belirtir.", "States that a smaller division (more precise instrument) reduces the absolute error and uncertainty.", "Nennt, dass eine kleinere Teilung (genaueres Gerät) den absoluten Fehler und die Unsicherheit verringert.") },
        ] },
    ],
    scenarios: [
      { // k1 kalem boyu: cm bölmeli ve mm bölmeli cetvel
        vars: { p: { values: [1, 2, 3, 4, 5] }, dA: { values: [1] }, dB: { values: [0.1] },
          xA: "pick(p, 14, 15, 16, 17, 18)", xB: "pick(p, 14.3, 15.2, 16.4, 17.1, 18.3)", hA: "dA / 2", hB: "dB / 2", bA: "100 * hA / xA", bB: "100 * hB / xB" },
        figure: (v, f) => ikiAletFig(f, v, { bir: "cm", adA: ["A: cm bölmeli cetvel", "A: ruler in cm", "A: Lineal in cm"], adB: ["B: mm bölmeli cetvel", "B: ruler in mm", "B: Lineal in mm"],
          ikon: (s) => s.add(f.cisimSekli(46, 62, 70, 14, "kutuk"), f.text(46, 86, FC(f, "kalem", "pencil", "Stift"), { cls: "mut" })) }),
        text: X((w) => w("Bir öğrenci, aynı kalemin boyunu iki ayrı cetvelle ölçüyor. A cetvelinin en küçük bölmesi {dA} cm, B cetvelinin en küçük bölmesi {dB} cm'dir. A ile {xA} cm, B ile {xB} cm okunuyor. Aşağıdaki soruları cevaplayınız.",
          "A student measures the length of the same pencil with two rulers. The smallest division of ruler A is {dA} cm, of ruler B {dB} cm. The reading is {xA} cm with A and {xB} cm with B. Answer the questions.",
          "Ein Schüler misst die Länge desselben Stifts mit zwei Linealen. Die kleinste Teilung von Lineal A beträgt {dA} cm, die von Lineal B {dB} cm. Mit A liest er {xA} cm ab, mit B {xB} cm. Beantworte die Fragen.")),
      },
      { // k2 sıvı hacmi: iki dereceli silindir
        vars: { p: { values: [1, 2, 3, 4, 5] }, dA: { values: [10] }, dB: { values: [2] },
          xA: "pick(p, 40, 50, 60, 70, 80)", xB: "pick(p, 42, 52, 58, 72, 78)", hA: "dA / 2", hB: "dB / 2", bA: "100 * hA / xA", bB: "100 * hB / xB" },
        figure: (v, f) => ikiAletFig(f, v, { bir: "cm³", adA: ["A: büyük dereceli silindir", "A: large measuring cylinder", "A: großer Messzylinder"], adB: ["B: küçük dereceli silindir", "B: small measuring cylinder", "B: kleiner Messzylinder"],
          ikon: (s) => s.add(f.cisimSekli(46, 60, 30, 56, "silindir", { cls: "liq" }), f.text(46, 96, FC(f, "sıvı", "liquid", "Flüssigkeit"), { cls: "mut" })) }),
        text: X((w) => w("Bir öğrenci, aynı sıvının hacmini iki ayrı dereceli silindirle ölçüyor. A silindirinin en küçük bölmesi {dA} cm³, B silindirinin en küçük bölmesi {dB} cm³'tür. A ile {xA} cm³, B ile {xB} cm³ okunuyor. Aşağıdaki soruları cevaplayınız.",
          "A student measures the volume of the same liquid with two measuring cylinders. The smallest division of cylinder A is {dA} cm³, of cylinder B {dB} cm³. The reading is {xA} cm³ with A and {xB} cm³ with B. Answer the questions.",
          "Ein Schüler misst das Volumen derselben Flüssigkeit mit zwei Messzylindern. Die kleinste Teilung von Zylinder A beträgt {dA} cm³, die von Zylinder B {dB} cm³. Mit A liest er {xA} cm³ ab, mit B {xB} cm³. Beantworte die Fragen.")),
      },
      { // k3 su sıcaklığı: iki termometre
        vars: { p: { values: [1, 2, 3, 4, 5] }, dA: { values: [2] }, dB: { values: [0.2] },
          xA: "pick(p, 36, 38, 40, 42, 44)", xB: "pick(p, 36.4, 37.8, 40.6, 41.8, 44.2)", hA: "dA / 2", hB: "dB / 2", bA: "100 * hA / xA", bB: "100 * hB / xB" },
        figure: (v, f) => ikiAletFig(f, v, { bir: "°C", adA: ["A: oda termometresi", "A: room thermometer", "A: Raumthermometer"], adB: ["B: laboratuvar termometresi", "B: laboratory thermometer", "B: Labor-Thermometer"],
          ikon: (s) => s.add(f.termometre(46, 22, 80, 0.55, ""), f.text(46, 150, FC(f, "su", "water", "Wasser"), { cls: "mut" })) }),
        text: X((w) => w("Bir öğrenci, aynı su banyosunun sıcaklığını iki ayrı termometreyle ölçüyor. A termometresinin en küçük bölmesi {dA} °C, B termometresinin en küçük bölmesi {dB} °C'dir. A ile {xA} °C, B ile {xB} °C okunuyor. Aşağıdaki soruları cevaplayınız.",
          "A student measures the temperature of the same water bath with two thermometers. The smallest division of thermometer A is {dA} °C, of thermometer B {dB} °C. The reading is {xA} °C with A and {xB} °C with B. Answer the questions.",
          "Ein Schüler misst die Temperatur desselben Wasserbads mit zwei Thermometern. Die kleinste Teilung von Thermometer A beträgt {dA} °C, die von Thermometer B {dB} °C. Mit A liest er {xA} °C ab, mit B {xB} °C. Beantworte die Fragen.")),
      },
      { // k4 meyve kütlesi: mutfak terazisi ve hassas terazi
        vars: { p: { values: [1, 2, 3, 4, 5] }, dA: { values: [10] }, dB: { values: [1] },
          xA: "pick(p, 150, 170, 190, 210, 230)", xB: "pick(p, 153, 168, 192, 207, 231)", hA: "dA / 2", hB: "dB / 2", bA: "100 * hA / xA", bB: "100 * hB / xB" },
        figure: (v, f) => ikiAletFig(f, v, { bir: "g", adA: ["A: mutfak terazisi", "A: kitchen scale", "A: Küchenwaage"], adB: ["B: hassas terazi", "B: precision balance", "B: Feinwaage"],
          ikon: (s) => s.add(f.cisimSekli(46, 52, 40, 40, "kure"), f.text(46, 86, FC(f, "elma", "apple", "Apfel"), { cls: "mut" })) }),
        text: X((w) => w("Bir öğrenci, aynı elmanın kütlesini iki ayrı terazide ölçüyor. A terazisinin en küçük bölmesi {dA} g, B terazisinin en küçük bölmesi {dB} g'dır. A ile {xA} g, B ile {xB} g okunuyor. Aşağıdaki soruları cevaplayınız.",
          "A student measures the mass of the same apple on two scales. The smallest division of scale A is {dA} g, of scale B {dB} g. The reading is {xA} g with A and {xB} g with B. Answer the questions.",
          "Ein Schüler misst die Masse desselben Apfels mit zwei Waagen. Die kleinste Teilung von Waage A beträgt {dA} g, die von Waage B {dB} g. Mit A liest er {xA} g ab, mit B {xB} g. Beantworte die Fragen.")),
      },
      { // k5 süre: saniye ibreli duvar saati ve kronometre
        vars: { p: { values: [1, 2, 3, 4, 5] }, dA: { values: [1] }, dB: { values: [0.1] },
          xA: "pick(p, 12, 14, 15, 16, 18)", xB: "pick(p, 12.4, 13.7, 15.2, 16.3, 17.8)", hA: "dA / 2", hB: "dB / 2", bA: "100 * hA / xA", bB: "100 * hB / xB" },
        figure: (v, f) => ikiAletFig(f, v, { bir: "s", adA: ["A: saniye ibreli saat", "A: clock with seconds hand", "A: Uhr mit Sekundenzeiger"], adB: ["B: kronometre", "B: stopwatch", "B: Stoppuhr"],
          ikon: (s) => s.add(f.rect(42, 24, 8, 6, "obj", 1), f.circle(46, 62, 22, "obj"), f.line(46, 62, 46, 46, "thin"), f.line(46, 62, 56, 66, "thin"), f.text(46, 96, FC(f, "süre", "time", "Zeit"), { cls: "mut" })) }),
        text: X((w) => w("Bir öğrenci, bir oyuncak arabanın rampayı inme süresini iki ayrı zaman ölçerle ölçüyor. A saatinin en küçük bölmesi {dA} s, B kronometresinin en küçük bölmesi {dB} s'dir. A ile {xA} s, B ile {xB} s okunuyor. Aşağıdaki soruları cevaplayınız.",
          "A student measures the time a toy car takes to go down a ramp with two timers. The smallest division of clock A is {dA} s, of stopwatch B {dB} s. The reading is {xA} s with A and {xB} s with B. Answer the questions.",
          "Ein Schüler misst mit zwei Zeitmessern, wie lange ein Spielzeugauto für eine Rampe braucht. Die kleinste Teilung von Uhr A beträgt {dA} s, die von Stoppuhr B {dB} s. Mit A liest er {xA} s ab, mit B {xB} s. Beantworte die Fragen.")),
      },
    ],
  });
})();
