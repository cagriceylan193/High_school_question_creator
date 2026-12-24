// FİZİK · Açık uçlu, bağlamlı sorular (Türkiye Yüzyılı Maarif Modeli yaklaşımıyla)
// Her soru gerçek yaşamdan bir bağlam ve a), b), c) bölümlerinden oluşur:
//   number → sayısal cevap, otomatik puanlanır
//   select → seçmeli kısa cevap (ör. Artar / Azalır / Değişmez), otomatik puanlanır
//   text   → açıklama; örnek cevap + dereceli puanlama anahtarı (rubrik) ile puanlanır
// Tüm sorular bu proje için özgün olarak yazılmıştır. g = 10 m/s².
(function () {
  "use strict";

  // --- Hareket: bisikletle okula -------------------------------------------------------
  QB.add({
    id: "maarif-hareket-bisiklet",
    subject: "fizik",
    topic: "hareket",
    grade: 10,
    outcome: "FİZ.10.1.1",
    level: 2,
    skills: ["veri", "hesap", "gerekce"],
    vars: {
      ad: { type: "name" },
      v1: { values: [3, 4, 5, 6] },
      v2: { values: [3, 4, 5, 6, 7] },
      v3: { values: [2, 3, 4, 5] },
      x1: "60 * v1",
      x2: "x1 + 60 * v2",
      x3: "x2 + 60 * v3",
      vmax: "max(v1, v2, v3)",
    },
    where: ["v1 != v2", "v2 != v3", "v1 != v3"],
    text: {
      tr: "{ad}, bisikletiyle düz bir yolda okula gidiyor. Bir arkadaşı, bisikletlinin evden uzaklığını her dakika ölçüp tabloya yazıyor.",
      en: "{ad} cycles to school along a straight road. A friend measures {ad}'s distance from home every minute and records it in the table.",
      de: "{ad} fährt mit dem Fahrrad auf einer geraden Straße zur Schule. Eine Freundin misst jede Minute den Abstand von zu Hause und trägt ihn in die Tabelle ein.",
    },
    figure: (v, f) => {
      const s = f.svg(360, 82);
      s.add(f.table(10, 8, [110, 60, 60, 60, 60], 32, [
        [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", "60", "120", "180"],
        [f.t({ tr: "Konum (m)", en: "Position (m)", de: "Ort (m)" }), "0", f.n(v.x1), f.n(v.x2), f.n(v.x3)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number",
        points: 2,
        text: {
          tr: "Bisikletlinin 0–180 s aralığındaki ortalama hızı kaç m/s'dir?",
          en: "What is {ad}'s average speed between 0 and 180 s in m/s?",
          de: "Wie groß ist die Durchschnittsgeschwindigkeit zwischen 0 und 180 s in m/s?",
        },
        answer: "x3 / 180",
        decimals: 2,
        unit: "m/s",
      },
      {
        kind: "select",
        text: {
          tr: "Bisikletli hangi zaman aralığında en hızlı gitmiştir?",
          en: "In which time interval did {ad} ride fastest?",
          de: "In welchem Zeitabschnitt fuhr {ad} am schnellsten?",
        },
        options: ["0–60 s", "60–120 s", "120–180 s"],
        answer: "if(v1 == vmax, 1, if(v2 == vmax, 2, 3))",
      },
      {
        kind: "text",
        text: {
          tr: "Bisikletlinin hareketi düzgün doğrusal hareket midir? Tablodaki verileri kullanarak gerekçelendir.",
          en: "Is {ad}'s motion uniform (constant velocity)? Justify your answer using the data in the table.",
          de: "Ist die Bewegung gleichförmig (konstante Geschwindigkeit)? Begründe mit den Daten aus der Tabelle.",
        },
        model: {
          tr: "Hayır. Eşit zaman aralıklarında (her 60 s'de) aldığı yollar farklıdır: {=60*v1} m, {=60*v2} m ve {=60*v3} m. Düzgün doğrusal harekette eşit zaman aralıklarında eşit yollar alınır (hız sabittir).",
          en: "No. In equal time intervals (every 60 s) the distances covered are different: {=60*v1} m, {=60*v2} m and {=60*v3} m. In uniform motion equal distances are covered in equal time intervals (the velocity is constant).",
          de: "Nein. In gleichen Zeitabschnitten (je 60 s) werden unterschiedliche Strecken zurückgelegt: {=60*v1} m, {=60*v2} m und {=60*v3} m. Bei gleichförmiger Bewegung werden in gleichen Zeiten gleiche Strecken zurückgelegt (die Geschwindigkeit ist konstant).",
        },
        rubric: [
          { points: 1, text: { tr: "Hareketin düzgün doğrusal olmadığını belirtir.", en: "States that the motion is not uniform.", de: "Gibt an, dass die Bewegung nicht gleichförmig ist." } },
          { points: 2, text: { tr: "Her 60 s'de alınan yolları tablodan hesaplayıp karşılaştırır.", en: "Calculates and compares the distances covered in each 60 s from the table.", de: "Berechnet die Strecken je 60 s aus der Tabelle und vergleicht sie." } },
          { points: 1, text: { tr: "Düzgün doğrusal hareketin tanımını (eşit zamanda eşit yol, sabit hız) kullanır.", en: "Uses the definition of uniform motion (equal distances in equal times, constant velocity).", de: "Verwendet die Definition der gleichförmigen Bewegung (gleiche Strecken in gleichen Zeiten, konstante Geschwindigkeit)." } },
        ],
      },
    ],
    // Kurgular: ortalama sürat ve bölüm bölüm hız karşılaştırması; bağlam, veri gösterimi ve açıklama maddesi değişir.
    scenarios: [
      {}, // 1: bisikletle okula, konum tablosu (ana şablon)
      { // 2: koşucu, saat uygulamasının konum–zaman grafiği
        vars: {
          ad: { type: "name" },
          v1: { values: [2, 3, 4, 5] },
          v2: { values: [2, 3, 4, 5, 6] },
          v3: { values: [1, 2, 3, 4] },
          x1: "100 * v1",
          x2: "x1 + 100 * v2",
          x3: "x2 + 100 * v3",
          vmin: "min(v1, v2, v3)",
        },
        where: ["v1 != v2", "v2 != v3", "v1 != v3"],
        text: {
          tr: "{ad}, parkta düz bir yolda koşuyor. Akıllı saatinin kaydettiği konum–zaman grafiği şekildeki gibidir; grafik her 100 s'lik bölümde doğrusaldır. Buna göre aşağıdaki soruları cevaplayınız.",
          en: "{ad} runs along a straight path in a park. The position–time graph recorded by the smartwatch is shown; the graph is a straight line in each 100 s section. Answer the following questions.",
          de: "{ad} läuft im Park auf einem geraden Weg. Das von der Smartwatch aufgezeichnete Ort-Zeit-Diagramm ist abgebildet; in jedem 100-s-Abschnitt ist der Graph eine Gerade. Beantworte die folgenden Fragen.",
        },
        figure: (v, f) => {
          const s = f.svg(360, 210);
          s.add(f.graph({
          x: 60, y: 30, w: 220, h: 140, xmax: 330, ymax: v.x3 * 1.15,
            xticks: [100, 200, 300], yticks: [v.x1, v.x2, v.x3], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: f.t({ tr: "Konum (m)", en: "Position (m)", de: "Ort (m)" }),
            pts: [[0, 0], [100, v.x1], [200, v.x2], [300, v.x3]],
          }));
          return s;
        },
        parts: [
          {
            text: { tr: "{ad} adlı koşucunun 0–300 s aralığındaki ortalama sürati kaç m/s'dir?", en: "What is {ad}'s average speed between 0 and 300 s in m/s?", de: "Wie groß ist die Durchschnittsgeschwindigkeit zwischen 0 und 300 s in m/s?" },
            answer: "x3 / 300",
            solution: { tr: "Ortalama sürat = toplam yol / toplam süre = {x3} / 300 = {=x3/300:2} m/s.", en: "Average speed = total distance / total time = {x3} / 300 = {=x3/300:2} m/s.", de: "Durchschnittsgeschwindigkeit = Gesamtweg / Gesamtzeit = {x3} / 300 = {=x3/300:2} m/s." },
          },
          {
            text: { tr: "Koşucu hangi zaman aralığında en yavaş koşmuştur?", en: "In which time interval did {ad} run slowest?", de: "In welchem Zeitabschnitt lief {ad} am langsamsten?" },
            options: ["0–100 s", "100–200 s", "200–300 s"],
            answer: "if(v1 == vmin, 1, if(v2 == vmin, 2, 3))",
            solution: { tr: "Her bölümde hız = eğim = Δx / 100: {v1}, {v2} ve {v3} m/s. En küçük eğim {vmin} m/s olan bölümdedir.", en: "In each section velocity = slope = Δx / 100: {v1}, {v2} and {v3} m/s. The smallest slope is {vmin} m/s.", de: "In jedem Abschnitt ist die Geschwindigkeit = Steigung = Δx / 100: {v1}, {v2} und {v3} m/s. Die kleinste Steigung ist {vmin} m/s." },
          },
          {
            text: { tr: "Grafiğin her bölümünün doğrusal olması, koşucunun o bölümdeki hareketi hakkında ne söyler? Eğimlerin farklı olmasıyla birlikte açıkla.", en: "What does the fact that each section of the graph is a straight line tell you about the motion in that section? Explain together with the different slopes.", de: "Was sagt es über die Bewegung aus, dass jeder Abschnitt des Graphen eine Gerade ist? Erkläre zusammen mit den unterschiedlichen Steigungen." },
            model: {
              tr: "Konum–zaman grafiğinde doğrusal bir parça sabit eğim, yani o bölümde sabit hız demektir; koşucu her bölümde düzgün doğrusal hareket yapar ({v1}, {v2} ve {v3} m/s). Eğimler farklı olduğu için hız bölümden bölüme değişir; 0–300 s boyunca hareket bir bütün olarak düzgün değildir.",
              en: "A straight section of a position–time graph has a constant slope, i.e. constant velocity in that section; in each section the runner moves uniformly ({v1}, {v2} and {v3} m/s). Because the slopes differ, the velocity changes from section to section, so the whole 0–300 s motion is not uniform.",
              de: "Ein gerader Abschnitt im Ort-Zeit-Diagramm hat eine konstante Steigung, also konstante Geschwindigkeit in diesem Abschnitt ({v1}, {v2} und {v3} m/s). Da die Steigungen verschieden sind, ändert sich die Geschwindigkeit von Abschnitt zu Abschnitt; über 0–300 s ist die Bewegung insgesamt nicht gleichförmig.",
            },
            rubric: [
              { points: 1, text: { tr: "Doğrusal parçanın sabit hız (sabit eğim) anlamına geldiğini belirtir.", en: "States that a straight section means constant velocity (constant slope).", de: "Gibt an, dass ein gerader Abschnitt konstante Geschwindigkeit (konstante Steigung) bedeutet." } },
              { points: 2, text: { tr: "Eğimlerden bölüm hızlarını hesaplayıp karşılaştırır.", en: "Calculates and compares the section velocities from the slopes.", de: "Berechnet die Abschnitts­geschwindigkeiten aus den Steigungen und vergleicht sie." } },
              { points: 1, text: { tr: "Hareketin bütün olarak düzgün olmadığı sonucuna varır.", en: "Concludes that the motion as a whole is not uniform.", de: "Folgert, dass die Bewegung insgesamt nicht gleichförmig ist." } },
            ],
          },
        ],
      },
      { // 3: bölgesel tren, istasyonlar arası tarife tablosu (eşit olmayan süreler)
        vars: {
          vA: { values: [60, 80, 90, 120] },
          vB: { values: [60, 80, 90, 120] },
          vC: { values: [60, 80, 90, 120] },
          tA: { values: [10, 15, 20, 30] },
          tB: { values: [10, 20, 30, 40] },
          tC: { values: [15, 20, 30] },
          dA: "vA * tA / 60",
          dB: "vB * tB / 60",
          dC: "vC * tC / 60",
          vmax: "max(vA, vB, vC)",
          vort: "60 * (dA + dB + dC) / (tA + tB + tC)",
        },
        where: ["dA == round(dA)", "dB == round(dB)", "dC == round(dC)", "vA != vB", "vB != vC", "vA != vC", "tA != tB", "round(vort, 1) != round((vA + vB + vC) / 3, 1)"],
        text: {
          tr: "Bir bölgesel tren K, L, M ve N istasyonlarından geçerek düz bir hatta ilerliyor. Her bölümün uzunluğu ve trenin o bölümü geçme süresi tabloda verilmiştir; tren her bölümde sabit süratle gidiyor. Buna göre aşağıdaki soruları cevaplayınız.",
          en: "A regional train runs along a straight line through stations K, L, M and N. The table gives the length of each section and the time the train needs for it; in each section the train moves at constant speed. Answer the following questions.",
          de: "Ein Regionalzug fährt auf gerader Strecke über die Bahnhöfe K, L, M und N. Die Tabelle gibt die Länge jedes Abschnitts und die Fahrzeit an; in jedem Abschnitt fährt der Zug mit konstanter Geschwindigkeit. Beantworte die folgenden Fragen.",
        },
        figure: (v, f) => {
          const s = f.svg(360, 114);
          s.add(f.table(10, 8, [120, 70, 70, 70], 32, [
            [f.t({ tr: "Bölüm", en: "Section", de: "Abschnitt" }), "K–L", "L–M", "M–N"],
            [f.t({ tr: "Uzunluk (km)", en: "Length (km)", de: "Länge (km)" }), f.n(v.dA), f.n(v.dB), f.n(v.dC)],
            [f.t({ tr: "Süre (dk)", en: "Time (min)", de: "Zeit (min)" }), f.n(v.tA), f.n(v.tB), f.n(v.tC)],
          ]));
          return s;
        },
        parts: [
          {
            text: { tr: "K'den N'ye bütün yolculuktaki ortalama sürat kaç km/h'dir?", en: "What is the average speed for the whole journey from K to N in km/h?", de: "Wie groß ist die Durchschnittsgeschwindigkeit auf der ganzen Fahrt von K nach N in km/h?" },
            answer: "vort",
            decimals: 1,
            unit: "km/h",
            solution: { tr: "Toplam yol: {dA} + {dB} + {dC} = {=dA+dB+dC} km. Toplam süre: {tA} + {tB} + {tC} = {=tA+tB+tC} dk = {=(tA+tB+tC)/60:3} h. Ortalama sürat = {=dA+dB+dC} / {=(tA+tB+tC)/60:3} = {=vort:1} km/h.", en: "Total distance: {dA} + {dB} + {dC} = {=dA+dB+dC} km. Total time: {tA} + {tB} + {tC} = {=tA+tB+tC} min = {=(tA+tB+tC)/60:3} h. Average speed = {=dA+dB+dC} / {=(tA+tB+tC)/60:3} = {=vort:1} km/h.", de: "Gesamtweg: {dA} + {dB} + {dC} = {=dA+dB+dC} km. Gesamtzeit: {tA} + {tB} + {tC} = {=tA+tB+tC} min = {=(tA+tB+tC)/60:3} h. Durchschnittsgeschwindigkeit = {=dA+dB+dC} / {=(tA+tB+tC)/60:3} = {=vort:1} km/h." },
          },
          {
            text: { tr: "Tren hangi bölümde en hızlı gitmiştir?", en: "In which section was the train fastest?", de: "In welchem Abschnitt fuhr der Zug am schnellsten?" },
            options: ["K–L", "L–M", "M–N"],
            answer: "if(vA == vmax, 1, if(vB == vmax, 2, 3))",
            solution: { tr: "Bölüm süratleri (km / h): K–L {dA} / {=tA/60:3} = {vA}, L–M {dB} / {=tB/60:3} = {vB}, M–N {dC} / {=tC/60:3} = {vC} km/h. En büyüğü {vmax} km/h.", en: "Section speeds (km / h): K–L {dA} / {=tA/60:3} = {vA}, L–M {dB} / {=tB/60:3} = {vB}, M–N {dC} / {=tC/60:3} = {vC} km/h. The largest is {vmax} km/h.", de: "Abschnittsgeschwindigkeiten (km / h): K–L {dA} / {=tA/60:3} = {vA}, L–M {dB} / {=tB/60:3} = {vB}, M–N {dC} / {=tC/60:3} = {vC} km/h. Die größte ist {vmax} km/h." },
          },
          {
            text: { tr: "Bir öğrenci ortalama sürati, üç bölümün süratlerinin aritmetik ortalamasını alarak buluyor. Bu yöntemin neden yanlış olduğunu açıkla.", en: "A student finds the average speed by taking the arithmetic mean of the three section speeds. Explain why this method is wrong.", de: "Ein Schüler bestimmt die Durchschnittsgeschwindigkeit als arithmetisches Mittel der drei Abschnittsgeschwindigkeiten. Erkläre, warum das falsch ist." },
            model: {
              tr: "Ortalama sürat toplam yolun toplam süreye bölümüdür. Bölümlerin süreleri farklı olduğu için tren her süratle farklı süre gitmiştir; uzun süren bölümün sürati ortalamaya daha çok katkı yapar. Aritmetik ortalama ({=(vA+vB+vC)/3:1} km/h) bu süre farkını hesaba katmaz; doğru değer {=vort:1} km/h'dir. Yalnız bölüm süreleri eşit olsaydı iki yöntem aynı sonucu verirdi.",
              en: "Average speed is total distance divided by total time. The sections take different times, so the train spends different times at each speed; a longer section weighs more. The arithmetic mean ({=(vA+vB+vC)/3:1} km/h) ignores this; the correct value is {=vort:1} km/h. Only with equal section times would both methods agree.",
              de: "Die Durchschnittsgeschwindigkeit ist Gesamtweg durch Gesamtzeit. Die Abschnitte dauern unterschiedlich lange, ein länger dauernder Abschnitt zählt stärker. Das arithmetische Mittel ({=(vA+vB+vC)/3:1} km/h) berücksichtigt das nicht; richtig ist {=vort:1} km/h. Nur bei gleichen Abschnittszeiten stimmen beide Verfahren überein.",
            },
            rubric: [
              { points: 1, text: { tr: "Ortalama süratin toplam yol / toplam süre olduğunu belirtir.", en: "States that average speed is total distance / total time.", de: "Gibt an, dass die Durchschnittsgeschwindigkeit Gesamtweg / Gesamtzeit ist." } },
              { points: 2, text: { tr: "Bölüm sürelerinin farklı olmasının etkisini açıklar.", en: "Explains the effect of the different section times.", de: "Erklärt den Einfluss der unterschiedlichen Abschnittszeiten." } },
              { points: 1, text: { tr: "İki değeri karşılaştırır ya da eşit süre özel durumunu belirtir.", en: "Compares the two values or mentions the equal-time special case.", de: "Vergleicht beide Werte oder nennt den Sonderfall gleicher Zeiten." } },
            ],
          },
        ],
      },
      { // 4: kargo dronu, gidiş–bekleme–dönüş
        vars: {
          d: { values: [600, 800, 1200] },
          v1: { values: [10, 12, 15, 20] },
          v2: { values: [8, 10, 20] },
          tw: { values: [30, 40, 60] },
          T: "d / v1 + tw + d / v2",
        },
        where: ["d % v1 == 0", "d % v2 == 0", "v1 != v2"],
        text: {
          tr: "Bir kargo dronu, depodan {d} m uzaklıktaki teslim noktasına düz bir hat boyunca {v1} m/s sabit süratle gidiyor, paketi bırakmak için orada {tw} s havada bekliyor ve aynı hat boyunca {v2} m/s sabit süratle depoya dönüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          en: "A delivery drone flies along a straight line at a constant {v1} m/s to a drop point {d} m from the depot, hovers there for {tw} s to release the parcel and returns along the same line at a constant {v2} m/s. Answer the following questions.",
          de: "Eine Lieferdrohne fliegt geradlinig mit konstant {v1} m/s zu einem {d} m vom Lager entfernten Abgabepunkt, schwebt dort {tw} s zum Absetzen des Pakets und fliegt auf derselben Linie mit konstant {v2} m/s zurück. Beantworte die folgenden Fragen.",
        },
        figure: (v, f) => {
          const s = f.svg(340, 130);
          s.add(f.line(10, 100, 330, 100), f.rect(16, 70, 48, 30, "obj", 2), f.text(40, 86, f.t({ tr: "depo", en: "depot", de: "Lager" }), { size: 10 }));
          s.add(f.bayrak(300, 100), f.dron(170, 18, ""), f.arrow(130, 52, 210, 52, "acc"), f.arrow(210, 76, 130, 76, "acc"));
          s.add(f.text(170, 40, f.$("v1") + " m/s", { cls: "mut", size: 11 }), f.text(170, 90, f.$("v2") + " m/s", { cls: "mut", size: 11 }), f.dimH(40, 300, 118, f.$("d") + " m", false));
          return s;
        },
        parts: [
          {
            text: { tr: "Dronun gidiş, bekleme ve dönüşü kapsayan bütün süre içindeki ortalama sürati kaç m/s'dir?", en: "What is the drone's average speed over the whole trip (out, hover and back) in m/s?", de: "Wie groß ist die Durchschnittsgeschwindigkeit der Drohne über den ganzen Flug (hin, schweben, zurück) in m/s?" },
            answer: "2 * d / T",
            decimals: 2,
            solution: { tr: "Gidiş {=d/v1} s, bekleme {tw} s, dönüş {=d/v2} s; toplam {T} s. Toplam yol 2 · {d} = {=2*d} m. Ortalama sürat = {=2*d} / {T} = {=2*d/T:2} m/s.", en: "Out {=d/v1} s, hover {tw} s, back {=d/v2} s; total {T} s. Total distance 2 · {d} = {=2*d} m. Average speed = {=2*d} / {T} = {=2*d/T:2} m/s.", de: "Hin {=d/v1} s, Schweben {tw} s, zurück {=d/v2} s; zusammen {T} s. Gesamtweg 2 · {d} = {=2*d} m. Durchschnittsgeschwindigkeit = {=2*d} / {T} = {=2*d/T:2} m/s." },
          },
          {
            text: { tr: "Dronun bütün hareket boyunca ortalama hızının (vektörel) büyüklüğü için ne söylenebilir?", en: "What can be said about the magnitude of the drone's average velocity (vector) over the whole trip?", de: "Was lässt sich über den Betrag der mittleren Geschwindigkeit (Vektor) der Drohne über den ganzen Flug sagen?" },
            options: [{ tr: "Ortalama süratine eşittir", en: "It equals the average speed", de: "Er ist gleich der mittleren Bahngeschwindigkeit" }, { tr: "Sıfırdır", en: "It is zero", de: "Er ist null" }, { tr: "Gidiş süratine eşittir", en: "It equals the outbound speed", de: "Er ist gleich der Hinfluggeschwindigkeit" }],
            answer: "2",
            solution: { tr: "Dron başladığı noktaya döndüğü için yer değiştirme sıfırdır; ortalama hız = yer değiştirme / süre = 0.", en: "The drone returns to its starting point, so the displacement is zero; average velocity = displacement / time = 0.", de: "Die Drohne kehrt zum Startpunkt zurück, die Verschiebung ist null; mittlere Geschwindigkeit = Verschiebung / Zeit = 0." },
          },
          {
            text: { tr: "Bekleme süresi artırılırsa ortalama sürat nasıl değişir? Nedenini açıkla.", en: "How does the average speed change if the hover time is increased? Explain why.", de: "Wie ändert sich die Durchschnittsgeschwindigkeit, wenn die Schwebezeit verlängert wird? Begründe." },
            model: {
              tr: "Azalır. Bekleme sırasında dron yol almaz ama bu süre toplam süreye eklenir. Ortalama sürat = toplam yol / toplam süre olduğundan pay ({=2*d} m) aynı kalırken payda büyür ve oran küçülür.",
              en: "It decreases. While hovering the drone covers no distance, but the time is added to the total. Since average speed = total distance / total time, the numerator ({=2*d} m) stays the same while the denominator grows, so the ratio gets smaller.",
              de: "Sie nimmt ab. Beim Schweben legt die Drohne keinen Weg zurück, die Zeit zählt aber zur Gesamtzeit. Da Durchschnittsgeschwindigkeit = Gesamtweg / Gesamtzeit, bleibt der Zähler ({=2*d} m) gleich, der Nenner wächst, der Quotient wird kleiner.",
            },
            rubric: [
              { points: 1, text: { tr: "Ortalama süratin azalacağını belirtir.", en: "States that the average speed decreases.", de: "Gibt an, dass die Durchschnittsgeschwindigkeit abnimmt." } },
              { points: 2, text: { tr: "Beklemenin yolu değiştirmeyip toplam süreyi artırdığını açıklar.", en: "Explains that hovering adds time but no distance.", de: "Erklärt, dass Schweben Zeit, aber keinen Weg hinzufügt." } },
              { points: 1, text: { tr: "Toplam yol / toplam süre tanımını kullanır.", en: "Uses the definition total distance / total time.", de: "Verwendet die Definition Gesamtweg / Gesamtzeit." } },
            ],
          },
        ],
      },
      { // 5: yüzücü, 50 m havuzda üç boy (ara süreler)
        vars: {
          ad: { type: "name" },
          t1: { values: [30, 32, 35, 40] },
          t2: { values: [34, 36, 40, 45] },
          t3: { values: [38, 40, 45, 50] },
          tmax: "max(t1, t2, t3)",
        },
        where: ["t1 != t2", "t2 != t3", "t1 != t3"],
        text: {
          tr: "{ad}, 50 m uzunluğundaki bir havuzda üç boy (150 m) yüzüyor. Antrenörün kronometreyle ölçtüğü boy süreleri tabloda verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          en: "{ad} swims three lengths (150 m) of a 50 m pool. The length times measured by the coach with a stopwatch are given in the table. Answer the following questions.",
          de: "{ad} schwimmt in einem 50-m-Becken drei Bahnen (150 m). Die von der Trainerin gestoppten Bahnzeiten stehen in der Tabelle. Beantworte die folgenden Fragen.",
        },
        figure: (v, f) => {
          const s = f.svg(360, 82);
          s.add(f.table(10, 8, [110, 70, 70, 70], 32, [
            [f.t({ tr: "Boy", en: "Length", de: "Bahn" }), "1", "2", "3"],
            [f.t({ tr: "Süre (s)", en: "Time (s)", de: "Zeit (s)" }), f.n(v.t1), f.n(v.t2), f.n(v.t3)],
          ]));
          return s;
        },
        parts: [
          {
            text: { tr: "{ad} adlı yüzücünün 150 m boyunca ortalama sürati kaç m/s'dir?", en: "What is {ad}'s average speed over the 150 m in m/s?", de: "Wie groß ist die Durchschnittsgeschwindigkeit über die 150 m in m/s?" },
            answer: "150 / (t1 + t2 + t3)",
            solution: { tr: "Toplam süre: {t1} + {t2} + {t3} = {=t1+t2+t3} s. Ortalama sürat = 150 / {=t1+t2+t3} = {=150/(t1+t2+t3):2} m/s.", en: "Total time: {t1} + {t2} + {t3} = {=t1+t2+t3} s. Average speed = 150 / {=t1+t2+t3} = {=150/(t1+t2+t3):2} m/s.", de: "Gesamtzeit: {t1} + {t2} + {t3} = {=t1+t2+t3} s. Durchschnittsgeschwindigkeit = 150 / {=t1+t2+t3} = {=150/(t1+t2+t3):2} m/s." },
          },
          {
            text: { tr: "Yüzücü hangi boyda en yavaş yüzmüştür?", en: "In which length was {ad} slowest?", de: "Auf welcher Bahn war {ad} am langsamsten?" },
            options: [{ tr: "1. boy", en: "Length 1", de: "Bahn 1" }, { tr: "2. boy", en: "Length 2", de: "Bahn 2" }, { tr: "3. boy", en: "Length 3", de: "Bahn 3" }],
            answer: "if(t1 == tmax, 1, if(t2 == tmax, 2, 3))",
            solution: { tr: "Boyların uzunluğu eşit (50 m); en uzun süren boy en yavaş olandır: {tmax} s → 50 / {tmax} = {=50/tmax:2} m/s.", en: "All lengths are 50 m; the length that took longest was slowest: {tmax} s → 50 / {tmax} = {=50/tmax:2} m/s.", de: "Alle Bahnen sind 50 m lang; die am längsten dauernde ist die langsamste: {tmax} s → 50 / {tmax} = {=50/tmax:2} m/s." },
          },
          {
            text: { tr: "Yüzücünün 150 m sonunda başladığı duvarın tam karşısındaki duvarda olması, yer değiştirmesi ile aldığı yol arasında nasıl bir fark oluşturur? Açıkla.", en: "After 150 m the swimmer is at the wall opposite the start. How does this make the displacement differ from the distance covered? Explain.", de: "Nach 150 m ist der Schwimmer an der Wand gegenüber dem Start. Wie unterscheiden sich dadurch Verschiebung und zurückgelegter Weg? Erkläre." },
            model: {
              tr: "Alınan yol, yüzülen bütün uzunlukların toplamıdır: 150 m. Yer değiştirme ise başlangıç ile bitiş noktası arasındaki yönlü uzaklıktır: yüzücü karşı duvarda bittiği için 50 m'dir. Gidip dönülen boylar birbirini götürdüğü için yer değiştirme yoldan küçüktür; bu yüzden ortalama hızın büyüklüğü (50 / {=t1+t2+t3}) ortalama sürattan (150 / {=t1+t2+t3}) küçüktür.",
              en: "The distance is the sum of all lengths: 150 m. The displacement is the directed distance from start to finish: the swimmer ends at the opposite wall, so it is 50 m. Lengths swum back and forth cancel, so the displacement is smaller than the distance, and the magnitude of the average velocity (50 / {=t1+t2+t3}) is smaller than the average speed (150 / {=t1+t2+t3}).",
              de: "Der Weg ist die Summe aller Bahnen: 150 m. Die Verschiebung ist der gerichtete Abstand von Start zu Ziel: Der Schwimmer endet an der gegenüberliegenden Wand, also 50 m. Hin- und Rückbahnen heben sich auf, daher ist die Verschiebung kleiner als der Weg und der Betrag der mittleren Geschwindigkeit (50 / {=t1+t2+t3}) kleiner als die Durchschnittsgeschwindigkeit (150 / {=t1+t2+t3}).",
            },
            rubric: [
              { points: 1, text: { tr: "Alınan yolun 150 m olduğunu belirtir.", en: "States that the distance is 150 m.", de: "Gibt an, dass der Weg 150 m beträgt." } },
              { points: 2, text: { tr: "Yer değiştirmenin 50 m olduğunu başlangıç–bitiş noktasıyla gerekçelendirir.", en: "Justifies that the displacement is 50 m using start and end points.", de: "Begründet mit Start- und Endpunkt, dass die Verschiebung 50 m beträgt." } },
              { points: 1, text: { tr: "Ortalama hız ile ortalama sürat farkına değinir.", en: "Mentions the difference between average velocity and average speed.", de: "Geht auf den Unterschied zwischen mittlerer Geschwindigkeit und Durchschnittsgeschwindigkeit ein." } },
            ],
          },
        ],
      },
    ],

  });

  // --- Kuvvet: asansörde tartı ----------------------------------------------------------
  QB.add({
    id: "maarif-kuvvet-asansor",
    subject: "fizik",
    topic: "kuvvet",
    grade: 11,
    outcome: "FİZ.11.1.4",
    level: 3,
    skills: ["hesap", "model", "gerekce"],
    vars: {
      ad: { type: "name" },
      m: { values: [40, 50, 60, 70] },
      a: { values: [1, 2, 2.5] },
      d: { values: [1, -1] },
      N: "m * (10 + d * a)",
    },
    text: {
      tr: "{ad}, kütlesi {m} kg olan bir öğrencidir ve asansörün içinde bir baskül (tartı) üzerinde duruyor. Asansör {a} m/s² büyüklüğündeki ivmeyle {if:d > 0|yukarı doğru hızlanarak çıkıyor|aşağı doğru hızlanarak iniyor}. (g = 10 m/s²)",
      en: "{ad}, a student with a mass of {m} kg, is standing on a bathroom scale inside a lift. The lift is {if:d > 0|moving upwards and speeding up|moving downwards and speeding up} with an acceleration of {a} m/s². (g = 10 m/s²)",
      de: "{ad}, eine Person mit der Masse {m} kg, steht in einem Aufzug auf einer Personenwaage. Der Aufzug {if:d > 0|fährt nach oben und wird schneller|fährt nach unten und wird schneller}, die Beschleunigung beträgt {a} m/s². (g = 10 m/s²)",
    },
    parts: [
      {
        kind: "number",
        points: 2,
        text: {
          tr: "Baskülün gösterdiği değer kaç N'dir?",
          en: "What does the scale read in newtons?",
          de: "Welchen Wert in Newton zeigt die Waage an?",
        },
        answer: "N",
        unit: "N",
      },
      {
        kind: "select",
        text: {
          tr: "Asansör daha sonra sabit hızla hareket etmeye başlarsa baskülün gösterdiği değer nasıl değişir?",
          en: "If the lift then moves at constant velocity, how does the scale reading change?",
          de: "Wie ändert sich die Anzeige der Waage, wenn der Aufzug danach mit konstanter Geschwindigkeit fährt?",
        },
        change: { before: "N", after: "m * 10" },
      },
      {
        kind: "text",
        text: {
          tr: "Hızlanma sırasında baskülün öğrencinin ağırlığından farklı bir değer göstermesinin nedenini Newton'un hareket yasalarıyla açıkla.",
          en: "Use Newton's laws of motion to explain why the scale shows a value different from {ad}'s weight while the lift is speeding up.",
          de: "Erkläre mit den newtonschen Gesetzen, warum die Waage während der Beschleunigung einen anderen Wert als die Gewichtskraft anzeigt.",
        },
        model: {
          tr: "Baskül, öğrenciye uyguladığı tepki (normal) kuvvetini gösterir. Asansör ivmeli hareket ettiği için öğrenciye etki eden net kuvvet sıfır değildir: F<sub>net</sub> = m·a. İvme {if:d > 0|yukarı|aşağı} yönde olduğundan tepki kuvveti ağırlıktan {if:d > 0|büyüktür|küçüktür}: N = m(g {if:d > 0|+|−} a) = {N} N. Ağırlık ise {=m*10} N'dir.",
          en: "The scale shows the normal (support) force it exerts on {ad}. Because the lift is accelerating, the net force on {ad} is not zero: F<sub>net</sub> = m·a. The acceleration points {if:d > 0|upwards|downwards}, so the normal force is {if:d > 0|greater|smaller} than the weight: N = m(g {if:d > 0|+|−} a) = {N} N, while the weight is {=m*10} N.",
          de: "Die Waage zeigt die Normalkraft (Stützkraft) an, die sie auf {ad} ausübt. Da der Aufzug beschleunigt, ist die resultierende Kraft auf {ad} nicht null: F<sub>res</sub> = m·a. Die Beschleunigung zeigt nach {if:d > 0|oben|unten}, daher ist die Normalkraft {if:d > 0|größer|kleiner} als die Gewichtskraft: N = m(g {if:d > 0|+|−} a) = {N} N; die Gewichtskraft beträgt {=m*10} N.",
        },
        rubric: [
          { points: 1, text: { tr: "Baskülün tepki (normal) kuvvetini ölçtüğünü belirtir.", en: "States that the scale measures the normal (support) force.", de: "Gibt an, dass die Waage die Normalkraft misst." } },
          { points: 1, text: { tr: "İvmeli harekette net kuvvetin sıfır olmadığını Newton'un 2. yasasıyla ilişkilendirir.", en: "Links the non-zero net force during acceleration to Newton's second law.", de: "Verknüpft die von null verschiedene resultierende Kraft mit dem zweiten newtonschen Gesetz." } },
          { points: 1, text: { tr: "Tepki kuvvetinin ağırlıktan neden büyük/küçük olduğunu ivmenin yönüyle açıklar.", en: "Explains why the normal force is greater/smaller than the weight using the direction of the acceleration.", de: "Erklärt mit der Richtung der Beschleunigung, warum die Normalkraft größer/kleiner als die Gewichtskraft ist." } },
        ],
      },
    ],
    // Kurgular: aynı model (baskül tepkisi N = m(g ± a)); farklı öğrenci, bina ve ivme yönü anlatımı.
    scenarios: [
      {}, // 1: asansörde baskül (ana şablon)
      { // 2: yurt asansörü
        text: {
          tr:  "{ad}, yurdun asansörüne biniyor; kütlesi {m} kg. Kabin zeminindeki tartıya çıkıp ibreyi izliyor. Asansör {a} m/s²'lik ivmeyle {if:d > 0|yukarı doğru hızlanarak çıkmaktadır|aşağı doğru hızlanarak inmektedir}. (g = 10 m/s²)",
          en:  "{ad} gets into the dormitory lift; the mass is {m} kg. Standing on the scale on the cabin floor, the pointer is watched. The lift is {if:d > 0|speeding up while going up|speeding up while going down} at {a} m/s². (g = 10 m/s²)",
          de:  "{ad} steigt in den Aufzug des Wohnheims, Masse {m} kg. Auf der Waage am Kabinenboden wird die Anzeige beobachtet. Der Aufzug {if:d > 0|fährt nach oben und wird schneller|fährt nach unten und wird schneller}, mit {a} m/s². (g = 10 m/s²)",
        },
      },
      { // 3: AVM panoramik asansör
        text: {
          tr: "Bir alışveriş merkezini gezen {ad}, kütlesi {m} kg olan bir öğrencidir ve panoramik asansörde kendini tartmak için yanındaki taşınabilir baskülün üzerine çıkıyor. Asansör {a} m/s² büyüklüğündeki ivmeyle {if:d > 0|yukarı doğru hızlanarak çıkıyor|aşağı doğru hızlanarak iniyor}. (g = 10 m/s²)",
          en: "While visiting a shopping centre, {ad}, a student with a mass of {m} kg, steps onto a portable scale in the panoramic lift. The lift is {if:d > 0|moving upwards and speeding up|moving downwards and speeding up} with an acceleration of {a} m/s². (g = 10 m/s²)",
          de: "Beim Besuch eines Einkaufszentrums stellt sich {ad}, eine Person mit der Masse {m} kg, im Panoramaaufzug auf eine tragbare Waage. Der Aufzug {if:d > 0|fährt nach oben und wird schneller|fährt nach unten und wird schneller}, die Beschleunigung beträgt {a} m/s². (g = 10 m/s²)",
        },
      },
      { // 4: fizik laboratuvarı deneyi, gökdelen
        text: {
          tr: "Fizik dersi gezisinde bir gökdelenin gözlem asansörüne binen {ad}, kütlesi {m} kg olan bir öğrencidir ve elindeki dijital baskülün üzerinde duruyor. Asansör {a} m/s² büyüklüğündeki ivmeyle {if:d > 0|yukarı doğru hızlanarak çıkıyor|aşağı doğru hızlanarak iniyor}. (g = 10 m/s²)",
          en: "On a physics field trip, {ad}, a student with a mass of {m} kg, rides the observation lift of a skyscraper and stands on a digital scale. The lift is {if:d > 0|moving upwards and speeding up|moving downwards and speeding up} with an acceleration of {a} m/s². (g = 10 m/s²)",
          de: "Bei einem Physikausflug fährt {ad}, eine Person mit der Masse {m} kg, im Aussichtsaufzug eines Hochhauses und steht auf einer digitalen Waage. Der Aufzug {if:d > 0|fährt nach oben und wird schneller|fährt nach unten und wird schneller}, die Beschleunigung beträgt {a} m/s². (g = 10 m/s²)",
        },
      },
      { // 5: okul binası
        text: {
          tr: "Okulun yeni asansöründe bir ölçüm yapan {ad}, kütlesi {m} kg olan bir öğrencidir ve kabin içindeki bir baskülün üzerinde duruyor. Asansör {a} m/s² büyüklüğündeki ivmeyle {if:d > 0|yukarı doğru hızlanarak çıkıyor|aşağı doğru hızlanarak iniyor}. (g = 10 m/s²)",
          en: "{ad}, a student with a mass of {m} kg, makes a measurement in the school's new lift, standing on a scale inside the cabin. The lift is {if:d > 0|moving upwards and speeding up|moving downwards and speeding up} with an acceleration of {a} m/s². (g = 10 m/s²)",
          de: "{ad}, eine Person mit der Masse {m} kg, macht im neuen Schulaufzug eine Messung und steht in der Kabine auf einer Waage. Der Aufzug {if:d > 0|fährt nach oben und wird schneller|fährt nach unten und wird schneller}, die Beschleunigung beträgt {a} m/s². (g = 10 m/s²)",
        },
      },
    ],
  });

  // --- Kuvvet: sürtünme deneyi (deney tasarlama) -----------------------------------------
  // maarif-kuvvet-surtunme-deneyi: kurguya özel düzenek çizimi (tablonun üstünde; k2–k5)
  function surtunmeDuzenek(f, tur) {
    // Takoz sağda; ip, dinamometre ve takoz aynı yatay doğru üzerinde: dinamometre çekilen yanda, iple takoz arasında
    const yb = 84, yi = yb - 15, a = [f.zemin("plain", 10, 350, yb), f.box(290, yb - 30, 50, 30, "m"), f.line(264, yi, 290, yi), f.box(172, yi - 12, 92, 24, f.t({ tr: "dinamometre", en: "force meter", de: "Kraftmesser" }))];
    const cap = (tr, en, de) => f.text(10, 10, f.t({ tr, en, de }), { cls: "mut", size: 11, a: "start" });
    if (tur === 2) a.push(f.kisi(70, yb, 50, 1), f.polyline([[98, yb - 36], [112, yi], [172, yi]]), cap("Fizik kulübü deneyi", "Physics club experiment", "Experiment der Physik-AG"));
    if (tur === 3) a.push(f.kisi(50, yb, 48, 1), f.kisi(110, yb, 48, 1), f.polyline([[130, yb - 34], [142, yi], [172, yi]]), cap("Yaz okulu: iki arkadaş", "Summer school: two friends", "Sommerschule: zwei Freunde"));
    if (tur === 4) a.push(f.line(90, yi, 172, yi), f.circle(80, yi, 8, "obj"), f.text(90, yb - 36, f.t({ tr: "makara", en: "pulley", de: "Rolle" }), { cls: "mut", size: 10 }), cap("Proje ödevi düzeneği", "Project set-up", "Projektaufbau"));
    if (tur === 5) a.push(f.kisi(70, yb, 56, 1), f.polyline([[101, yb - 40], [116, yi], [172, yi]]), f.rect(10, 18, 40, 28, "thin"), f.text(30, 32, f.t({ tr: "tahta", en: "board", de: "Tafel" }), { cls: "mut", size: 10 }), cap("Sınıfta öğretmen gösterisi", "Teacher demonstration in class", "Lehrerdemonstration im Unterricht"));
    return a.join("");
  }

  QB.add({
    id: "maarif-kuvvet-surtunme-deneyi",
    subject: "fizik",
    topic: "kuvvet",
    grade: 11,
    outcome: "FİZ.11.1.4",
    level: 3,
    skills: ["deney", "veri", "hesap"],
    vars: {
      m: { values: [0.5, 1, 2] },
      k1: { values: [0.1, 0.15, 0.2] },
      k2: { values: [0.3, 0.35, 0.4] },
      k3: { values: [0.5, 0.6, 0.7] },
      F1: "k1 * m * 10",
      F2: "k2 * m * 10",
      F3: "k3 * m * 10",
    },
    text: {
      tr: "Bir öğrenci grubu, {m} kg kütleli tahta bir bloğu dinamometreyle yatay olarak <b>sabit hızla</b> çekiyor ve üç farklı yüzeyde dinamometrede okunan değerleri tabloya yazıyor.",
      en: "A group of students pulls a {m} kg wooden block horizontally <b>at constant velocity</b> with a spring scale and records the readings on three different surfaces in the table.",
      de: "Eine Schülergruppe zieht einen Holzklotz der Masse {m} kg mit einem Kraftmesser waagerecht <b>mit konstanter Geschwindigkeit</b> und trägt die Messwerte für drei Oberflächen in die Tabelle ein.",
    },
    figure: (v, f) => {
      const s = f.svg(360, 82);
      s.add(f.table(10, 8, [140, 70, 70, 70], 32, [
        [f.t({ tr: "Yüzey", en: "Surface", de: "Oberfläche" }), f.t({ tr: "cam", en: "glass", de: "Glas" }), f.t({ tr: "tahta", en: "wood", de: "Holz" }), f.t({ tr: "halı", en: "carpet", de: "Teppich" })],
        [f.t({ tr: "Okunan değer (N)", en: "Reading (N)", de: "Anzeige (N)" }), f.n(v.F1, 2), f.n(v.F2, 2), f.n(v.F3, 2)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number",
        points: 2,
        text: {
          tr: "Blok ile tahta yüzey arasındaki kinetik sürtünme katsayısını hesapla.",
          en: "Calculate the coefficient of kinetic friction between the block and the wooden surface.",
          de: "Berechne die Gleitreibungszahl zwischen dem Klotz und der Holzoberfläche.",
        },
        answer: "k2",
        decimals: 2,
      },
      {
        kind: "select",
        text: {
          tr: "Bloğun üzerine özdeş ikinci bir blok konulup tahta yüzeyde aynı ölçüm yapılırsa okunan değer nasıl değişir?",
          en: "If an identical second block is placed on top and the measurement is repeated on wood, how does the reading change?",
          de: "Wie ändert sich die Anzeige auf Holz, wenn ein gleicher zweiter Klotz daraufgelegt und erneut gemessen wird?",
        },
        change: { before: "F2", after: "2 * F2" },
      },
      {
        kind: "text",
        text: {
          tr: "Bu deneyde bağımsız ve bağımlı değişken nedir? Sürtünme kuvvetinin yalnızca yüzeyin cinsine bağlı olarak değiştiğini gösterebilmek için hangi değişkenler sabit tutulmalıdır?",
          en: "What are the independent and dependent variables in this experiment? Which variables must be kept constant to show that the friction force changes only because of the type of surface?",
          de: "Was sind in diesem Versuch die unabhängige und die abhängige Variable? Welche Größen müssen konstant gehalten werden, um zu zeigen, dass sich die Reibungskraft nur wegen der Oberflächenart ändert?",
        },
        model: {
          tr: "Bağımsız değişken yüzeyin cinsidir (cam, tahta, halı). Bağımlı değişken dinamometrede okunan değerdir, yani sürtünme kuvvetidir (blok sabit hızla çekildiği için çekme kuvveti sürtünme kuvvetine eşittir). Sabit tutulması gerekenler: bloğun kütlesi ve yüzeye değen yüzü, çekme kuvvetinin yatay olması ve bloğun sabit hızla çekilmesi, aynı dinamometrenin kullanılması.",
          en: "The independent variable is the type of surface (glass, wood, carpet). The dependent variable is the scale reading, i.e. the friction force (since the block moves at constant velocity, the pulling force equals the friction force). Controlled variables: the block's mass and the face in contact with the surface, pulling horizontally at constant velocity, and using the same spring scale.",
          de: "Die unabhängige Variable ist die Oberflächenart (Glas, Holz, Teppich). Die abhängige Variable ist die Anzeige des Kraftmessers, also die Reibungskraft (bei konstanter Geschwindigkeit ist die Zugkraft gleich der Reibungskraft). Konstant zu halten sind: die Masse des Klotzes und die aufliegende Fläche, waagerechtes Ziehen mit konstanter Geschwindigkeit und derselbe Kraftmesser.",
        },
        rubric: [
          { points: 1, text: { tr: "Bağımsız değişkeni (yüzeyin cinsi) doğru belirtir.", en: "Correctly names the independent variable (type of surface).", de: "Nennt die unabhängige Variable (Oberflächenart) richtig." } },
          { points: 1, text: { tr: "Bağımlı değişkeni (okunan değer / sürtünme kuvveti) doğru belirtir.", en: "Correctly names the dependent variable (reading / friction force).", de: "Nennt die abhängige Variable (Anzeige / Reibungskraft) richtig." } },
          { points: 1, text: { tr: "En az bir uygun kontrol değişkeni belirtir (ör. bloğun kütlesi).", en: "Names at least one suitable controlled variable (e.g. the block's mass).", de: "Nennt mindestens eine geeignete Kontrollvariable (z. B. die Masse des Klotzes)." } },
          { points: 1, text: { tr: "İkinci bir uygun kontrol değişkeni belirtir (ör. sabit hız, yatay çekme, değen yüzey).", en: "Names a second suitable controlled variable (e.g. constant velocity, horizontal pull, contact face).", de: "Nennt eine zweite geeignete Kontrollvariable (z. B. konstante Geschwindigkeit, waagerechtes Ziehen, Auflagefläche)." } },
        ],
      },
    ],
    // Kurgular: aynı deney modeli (sabit hızda F = f = k·m·g); her kurguda farklı soru (cam katsayısı, katsayı farkı, ek yükle okuma, normal kuvvet) ve farklı gerekçe sorusu.
    scenarios: [
      {}, // 1: öğrenci grubu, tahta blok (ana şablon)
      { // 2: fizik kulübü — cam yüzey ve ivmelenen blok
        figure: (v, f) => {
          const s = f.svg(360, 182);
          s.add(surtunmeDuzenek(f, 2), f.table(10, 100, [140, 70, 70, 70], 32, [
            [f.t({ tr: "Yüzey", en: "Surface", de: "Oberfläche" }), f.t({ tr: "cam", en: "glass", de: "Glas" }), f.t({ tr: "tahta", en: "wood", de: "Holz" }), f.t({ tr: "halı", en: "carpet", de: "Teppich" })],
            [f.t({ tr: "Okunan değer (N)", en: "Reading (N)", de: "Anzeige (N)" }), f.n(v.F1, 2), f.n(v.F2, 2), f.n(v.F3, 2)],
          ]));
          return s;
        },
        text: { tr: "Fizik kulübündeki öğrenciler, {m} kg kütleli tahta bloğu bir dinamometreye bağlayıp cam, tahta ve halı yüzeyler üzerinde yatay olarak <b>sabit hızla</b> sürüklüyor; okunan kuvvetler tabloda görülüyor.", en: "Students in the physics club attach a {m} kg wooden block to a spring scale and drag it horizontally <b>at constant velocity</b> over glass, wood and carpet; the measured forces are in the table.", de: "Schüler im Physikclub binden einen Holzklotz von {m} kg an einen Kraftmesser und ziehen ihn <b>mit konstanter Geschwindigkeit</b> waagerecht über Glas, Holz und Teppich; die gemessenen Kräfte stehen in der Tabelle." },
        parts: [
          { kind: "number", points: 2, answer: "k1", decimals: 2,
            text: { tr: "Blok ile cam yüzey arasındaki kinetik sürtünme katsayısını hesapla. (g = 10 m/s²)", en: "Calculate the coefficient of kinetic friction between the block and the glass surface. (g = 10 m/s²)", de: "Berechne die Gleitreibungszahl zwischen dem Klotz und der Glasoberfläche. (g = 10 m/s²)" },
            solution: { tr: "Sabit hızda çekme kuvveti sürtünme kuvvetine eşittir: k = F / (m·g) = {F1:2} / ({m} · 10) = {k1:2}.", en: "At constant velocity the pull equals the friction force: k = F / (m·g) = {F1:2} / ({m} · 10) = {k1:2}.", de: "Bei konstanter Geschwindigkeit ist die Zugkraft gleich der Reibungskraft: k = F / (m·g) = {F1:2} / ({m} · 10) = {k1:2}." },
          },
          { kind: "select", change: { before: "F1", after: "F1 / 2" },
            text: { tr: "Cam yüzeydeki ölçüm, kütlesi yarı kadar olan bir blokla tekrarlanırsa okunan değer nasıl değişir?", en: "If the measurement on glass is repeated with a block of half the mass, how does the reading change?", de: "Wie ändert sich die Anzeige auf Glas, wenn die Messung mit einem Klotz halber Masse wiederholt wird?" },
            solution: { tr: "F = k·m·g; kütle yarıya inerse F de yarıya iner.", en: "F = k·m·g; if the mass halves, F halves.", de: "F = k·m·g; halbiert sich die Masse, halbiert sich F." },
          },
          { kind: "text",
            text: { tr: "Öğrenciler bloğu çekerken hızı sabit tutamayıp bloğu hızlandırsaydı dinamometre sürtünme kuvvetinden daha büyük mü, daha küçük mü okurdu? Nedenini açıklayınız.", en: "If the students could not keep the speed constant and accelerated the block, would the spring scale read more or less than the friction force? Explain why.", de: "Wenn die Schüler die Geschwindigkeit nicht konstant halten könnten und den Klotz beschleunigten, würde der Kraftmesser mehr oder weniger als die Reibungskraft anzeigen? Begründe." },
            model: { tr: "Daha büyük okurdu. Blok hızlanırken net kuvvet sıfır değildir: F − f = m·a olduğundan F = f + m·a > f. Dinamometre değeri ancak sabit hızda (a = 0) sürtünme kuvvetine eşittir; bu yüzden deneyde sabit hız şartı aranır.", en: "It would read more. While the block accelerates the net force is not zero: F − f = m·a, so F = f + m·a > f. The reading equals the friction force only at constant velocity (a = 0), which is why the experiment requires constant velocity.", de: "Er würde mehr anzeigen. Beim Beschleunigen ist die Nettokraft nicht null: F − f = m·a, also F = f + m·a > f. Die Anzeige entspricht der Reibungskraft nur bei konstanter Geschwindigkeit (a = 0); deshalb verlangt der Versuch konstante Geschwindigkeit." },
            rubric: [
              { points: 1, text: { tr: "Hızlanırken dinamometrenin daha büyük okuyacağını belirtir.", en: "States that the scale would read more when accelerating.", de: "Gibt an, dass der Kraftmesser beim Beschleunigen mehr anzeigt." } },
              { points: 2, text: { tr: "F − f = m·a bağıntısıyla gerekçelendirir.", en: "Justifies it with F − f = m·a.", de: "Begründet es mit F − f = m·a." } },
              { points: 1, text: { tr: "Okunan değerin yalnız sabit hızda sürtünmeye eşit olduğunu belirtir.", en: "States that the reading equals friction only at constant velocity.", de: "Gibt an, dass die Anzeige nur bei konstanter Geschwindigkeit der Reibung entspricht." } },
            ],
          },
        ],
      },
      { // 3: yaz okulu — katsayı farkı ve temas alanı
        figure: (v, f) => {
          const s = f.svg(360, 182);
          s.add(surtunmeDuzenek(f, 3), f.table(10, 100, [140, 70, 70, 70], 32, [
            [f.t({ tr: "Yüzey", en: "Surface", de: "Oberfläche" }), f.t({ tr: "cam", en: "glass", de: "Glas" }), f.t({ tr: "tahta", en: "wood", de: "Holz" }), f.t({ tr: "halı", en: "carpet", de: "Teppich" })],
            [f.t({ tr: "Okunan değer (N)", en: "Reading (N)", de: "Anzeige (N)" }), f.n(v.F1, 2), f.n(v.F2, 2), f.n(v.F3, 2)],
          ]));
          return s;
        },
        text: { tr: "Yaz okulunda iki arkadaş, kütlesi {m} kg olan tahta bloğu yatay doğrultuda sabit hızla üç farklı yüzeyde sürüklüyor ve dinamometre değerlerini tabloya geçiriyor.", en: "At a summer school two friends drag a wooden block of mass {m} kg across three surfaces at constant velocity and enter the spring-scale readings in the table.", de: "In der Sommerschule ziehen zwei Freunde einen Holzklotz der Masse {m} kg mit konstanter Geschwindigkeit über drei Oberflächen und tragen die Kraftmesser-Werte in die Tabelle ein." },
        parts: [
          { kind: "number", points: 2, answer: "k3 - k2", decimals: 2,
            text: { tr: "Halı ile tahta yüzey arasındaki sürtünme katsayıları farkını (halı − tahta) hesapla. (g = 10 m/s²)", en: "Calculate the difference between the coefficients of friction of carpet and wood (carpet − wood). (g = 10 m/s²)", de: "Berechne den Unterschied der Gleitreibungszahlen von Teppich und Holz (Teppich − Holz). (g = 10 m/s²)" },
            solution: { tr: "k = F / (m·g): halı {k3:2}, tahta {k2:2}; fark = {k3:2} − {k2:2} = {=k3-k2:2}.", en: "k = F / (m·g): carpet {k3:2}, wood {k2:2}; difference = {k3:2} − {k2:2} = {=k3-k2:2}.", de: "k = F / (m·g): Teppich {k3:2}, Holz {k2:2}; Unterschied = {k3:2} − {k2:2} = {=k3-k2:2}." },
          },
          { kind: "select", change: { before: "F2", after: "F2" },
            text: { tr: "Tahta blok, daha küçük yüzü yüzeye gelecek biçimde çevrilip ölçüm tekrarlanırsa okunan değer nasıl değişir?", en: "If the wooden block is turned so that its smaller face touches the surface and the measurement is repeated, how does the reading change?", de: "Wie ändert sich die Anzeige, wenn der Holzklotz auf seine kleinere Fläche gedreht und die Messung wiederholt wird?" },
            solution: { tr: "Sürtünme kuvveti temas alanına bağlı değildir; F = k·m·g değişmez.", en: "Friction does not depend on the contact area; F = k·m·g stays the same.", de: "Reibung hängt nicht von der Auflagefläche ab; F = k·m·g bleibt gleich." },
          },
          { kind: "text",
            text: { tr: "Dinamometre yatay tutulmayıp bloğu yukarı doğru eğik çekecek biçimde tutulsaydı sürtünme kuvveti nasıl etkilenirdi? Kısaca açıklayınız.", en: "If the spring scale were not held horizontally but pulled the block obliquely upwards, how would the friction force be affected? Explain briefly.", de: "Wie würde die Reibungskraft beeinflusst, wenn der Kraftmesser nicht waagerecht, sondern schräg nach oben ziehen würde? Erkläre kurz." },
            model: { tr: "Sürtünme kuvveti azalırdı. Eğik çekme kuvvetinin düşey bileşeni bloğu yüzeyden hafifçe kaldırır, normal kuvvet N = m·g − F·sin θ küçülür ve f = k·N de küçülür. Bu yüzden dinamometre yatay tutulur ve okunan değer doğrudan sürtünme kuvveti olur.", en: "It would decrease. The vertical component of the oblique pull partly lifts the block, so the normal force N = m·g − F·sin θ gets smaller and so does f = k·N. That is why the scale is held horizontally, so that the reading is directly the friction force.", de: "Sie würde abnehmen. Die senkrechte Komponente der schrägen Zugkraft hebt den Klotz teilweise an, die Normalkraft N = m·g − F·sin θ wird kleiner und damit auch f = k·N. Deshalb hält man den Kraftmesser waagerecht, damit die Anzeige direkt die Reibungskraft ist." },
            rubric: [
              { points: 1, text: { tr: "Sürtünme kuvvetinin azalacağını belirtir.", en: "States that the friction force would decrease.", de: "Gibt an, dass die Reibungskraft abnimmt." } },
              { points: 2, text: { tr: "Normal kuvvetin eğik çekmeyle küçüldüğünü ve f = k·N bağıntısını kullanır.", en: "Uses that the normal force decreases with oblique pulling and f = k·N.", de: "Nutzt, dass die Normalkraft bei schrägem Ziehen abnimmt, und f = k·N." } },
              { points: 1, text: { tr: "Yatay tutmanın nedenini belirtir.", en: "States the reason for holding it horizontally.", de: "Nennt den Grund für das waagerechte Halten." } },
            ],
          },
        ],
      },
      { // 4: proje ödevi — halıda ağır blok
        figure: (v, f) => {
          const s = f.svg(360, 182);
          s.add(surtunmeDuzenek(f, 4), f.table(10, 100, [140, 70, 70, 70], 32, [
            [f.t({ tr: "Yüzey", en: "Surface", de: "Oberfläche" }), f.t({ tr: "cam", en: "glass", de: "Glas" }), f.t({ tr: "tahta", en: "wood", de: "Holz" }), f.t({ tr: "halı", en: "carpet", de: "Teppich" })],
            [f.t({ tr: "Okunan değer (N)", en: "Reading (N)", de: "Anzeige (N)" }), f.n(v.F1, 2), f.n(v.F2, 2), f.n(v.F3, 2)],
          ]));
          return s;
        },
        text: { tr: "Bir proje ödevinde bir öğrenci, {m} kg kütleli tahta bloğa dinamometreyi bağlayıp yatay tutarak bloğu cam, tahta ve halı üzerinde sabit hızla çekiyor; okumalar tabloda verilmiştir.", en: "For a project a student attaches a spring scale to a {m} kg wooden block, holds it horizontally and pulls the block at constant velocity over glass, wood and carpet; the readings are in the table.", de: "Für ein Projekt befestigt ein Schüler einen Kraftmesser an einem Holzklotz von {m} kg, hält ihn waagerecht und zieht den Klotz mit konstanter Geschwindigkeit über Glas, Holz und Teppich; die Messwerte stehen in der Tabelle." },
        parts: [
          { kind: "number", points: 2, answer: "k3 * (m + 1) * 10", decimals: 2,
            text: { tr: "Halı yüzeyde, aynı bloğun üzerine kütlesi 1 kg olan bir ağırlık konulursa dinamometre kaç N okur? (g = 10 m/s²)", en: "On the carpet, what would the spring scale read if a 1 kg weight were placed on the same block? (g = 10 m/s²)", de: "Was zeigt der Kraftmesser auf dem Teppich, wenn auf denselben Klotz ein Gewicht von 1 kg gelegt wird? (g = 10 m/s²)" },
            solution: { tr: "F = k·(m + 1)·g = {k3:2} · ({m} + 1) · 10 = {=k3*(m+1)*10:2} N.", en: "F = k·(m + 1)·g = {k3:2} · ({m} + 1) · 10 = {=k3*(m+1)*10:2} N.", de: "F = k·(m + 1)·g = {k3:2} · ({m} + 1) · 10 = {=k3*(m+1)*10:2} N." },
          },
          { kind: "select", change: { before: "F3", after: "F1" },
            text: { tr: "Halı yerine cam yüzeyde aynı blokla ölçüm yapılırsa okunan değer, halıdakine göre nasıl olur?", en: "If the measurement is made on glass instead of carpet with the same block, how is the reading compared with that on carpet?", de: "Wie ist die Anzeige auf Glas statt Teppich mit demselben Klotz im Vergleich zum Teppich?" },
            solution: { tr: "k<sub>cam</sub> < k<sub>halı</sub> olduğundan F azalır.", en: "Since k<sub>glass</sub> < k<sub>carpet</sub>, F decreases.", de: "Da k<sub>Glas</sub> < k<sub>Teppich</sub> ist, nimmt F ab." },
          },
          { kind: "text",
            text: { tr: "Ölçümlerin güvenilir olması için her yüzeyde ölçümün birden çok kez tekrarlanıp ortalamasının alınması neden önerilir?", en: "Why is it recommended to repeat the measurement several times on each surface and take the mean, to make the results reliable?", de: "Warum empfiehlt es sich, die Messung auf jeder Oberfläche mehrfach zu wiederholen und den Mittelwert zu bilden, damit die Ergebnisse zuverlässig sind?" },
            model: { tr: "Tek ölçümde elin hızı tam sabit tutulamaz, dinamometre değeri dalgalanır ve okuma hatası olabilir. Birden çok ölçümün ortalaması rastgele hataları azaltır, aykırı bir değeri ortaya çıkarır ve sonucu güvenilir kılar.", en: "In a single measurement the speed of the hand cannot be held perfectly constant, the scale reading fluctuates and reading errors occur. The mean of several measurements reduces random errors, exposes an outlier and makes the result reliable.", de: "Bei einer einzelnen Messung lässt sich die Geschwindigkeit der Hand nicht ganz konstant halten, die Anzeige schwankt und es treten Ablesefehler auf. Der Mittelwert mehrerer Messungen verringert zufällige Fehler, deckt Ausreißer auf und macht das Ergebnis zuverlässig." },
            rubric: [
              { points: 1, text: { tr: "Tek ölçümde hız ve okuma hatalarının olabileceğini belirtir.", en: "States that speed and reading errors can occur in a single measurement.", de: "Gibt an, dass bei einer Einzelmessung Geschwindigkeits- und Ablesefehler auftreten können." } },
              { points: 2, text: { tr: "Ortalamanın rastgele hataları azalttığını ve güvenilirliği artırdığını açıklar.", en: "Explains that the mean reduces random errors and increases reliability.", de: "Erklärt, dass der Mittelwert zufällige Fehler verringert und die Zuverlässigkeit erhöht." } },
            ],
          },
        ],
      },
      { // 5: öğretmen gösterisi — normal kuvvet
        figure: (v, f) => {
          const s = f.svg(360, 182);
          s.add(surtunmeDuzenek(f, 5), f.table(10, 100, [140, 70, 70, 70], 32, [
            [f.t({ tr: "Yüzey", en: "Surface", de: "Oberfläche" }), f.t({ tr: "cam", en: "glass", de: "Glas" }), f.t({ tr: "tahta", en: "wood", de: "Holz" }), f.t({ tr: "halı", en: "carpet", de: "Teppich" })],
            [f.t({ tr: "Okunan değer (N)", en: "Reading (N)", de: "Anzeige (N)" }), f.n(v.F1, 2), f.n(v.F2, 2), f.n(v.F3, 2)],
          ]));
          return s;
        },
        text: { tr: "Fizik öğretmeni sınıfta, {m} kg kütleli tahta bloğu dinamometreyle yatay olarak sabit hızla çekerek gösteri yapıyor; cam, tahta ve halı yüzeylerdeki okumalar tahtaya yazılıyor.", en: "In class the physics teacher demonstrates by pulling a {m} kg wooden block horizontally at constant velocity with a spring scale; the readings on glass, wood and carpet are written on the board.", de: "Im Unterricht zieht die Physiklehrerin zur Demonstration einen Holzklotz von {m} kg mit einem Kraftmesser waagerecht mit konstanter Geschwindigkeit; die Messwerte auf Glas, Holz und Teppich werden an die Tafel geschrieben." },
        parts: [
          { kind: "number", points: 2, answer: "m * 10", decimals: 1,
            text: { tr: "Blok tahta yüzeyde sabit hızla giderken yüzeyin bloğa uyguladığı tepki (normal) kuvveti kaç N'dur? (g = 10 m/s²)", en: "While the block moves at constant velocity on the wooden surface, how large is the normal force of the surface on the block, in N? (g = 10 m/s²)", de: "Wie groß ist die Normalkraft der Oberfläche auf den Klotz in N, während er mit konstanter Geschwindigkeit auf dem Holz gleitet? (g = 10 m/s²)" },
            solution: { tr: "Düşey doğrultuda hareket yok: N = m·g = {m} · 10 = {=m*10:1} N.", en: "There is no motion vertically: N = m·g = {m} · 10 = {=m*10:1} N.", de: "Senkrecht gibt es keine Bewegung: N = m·g = {m} · 10 = {=m*10:1} N." },
          },
          { kind: "select", change: { before: "F2", after: "F2" },
            text: { tr: "Tahta yüzeyde blok iki kat hızla (yine sabit hızla) çekilirse dinamometrede okunan değer nasıl değişir?", en: "If the block is pulled on the wooden surface at twice the speed (still constant), how does the scale reading change?", de: "Wie ändert sich die Anzeige, wenn der Klotz auf Holz mit doppelter (weiterhin konstanter) Geschwindigkeit gezogen wird?" },
            solution: { tr: "Kinetik sürtünme kuvveti sürate bağlı değildir; okunan değer değişmez.", en: "The kinetic friction force does not depend on speed; the reading stays the same.", de: "Die Gleitreibungskraft hängt nicht von der Geschwindigkeit ab; die Anzeige bleibt gleich." },
          },
          { kind: "text",
            text: { tr: "Tabloya göre hangi yüzey en pürüzlüdür? Cevabınızı sürtünme katsayısı ile ilişkilendirerek açıklayınız.", en: "According to the table, which surface is the roughest? Explain your answer in terms of the coefficient of friction.", de: "Welche Oberfläche ist laut Tabelle am rauesten? Erkläre deine Antwort mit der Gleitreibungszahl." },
            model: { tr: "Halı en pürüzlüdür. Aynı blokta normal kuvvet aynı olduğundan f = k·N ve kuvvet katsayıyla orantılıdır; en büyük değer halıda ({F3:2} N) okunduğu için k en büyük olan yüzey halıdır.", en: "The carpet is the roughest. With the same block the normal force is the same, so f = k·N is proportional to the coefficient; the largest reading is on carpet ({F3:2} N), so carpet has the largest k.", de: "Der Teppich ist am rauesten. Beim selben Klotz ist die Normalkraft gleich, daher ist f = k·N proportional zur Zahl; der größte Wert wird auf Teppich angezeigt ({F3:2} N), also hat der Teppich das größte k." },
            rubric: [
              { points: 1, text: { tr: "Halıyı en pürüzlü yüzey olarak belirtir.", en: "Names carpet as the roughest surface.", de: "Nennt den Teppich als raueste Oberfläche." } },
              { points: 2, text: { tr: "Normal kuvvet eşitken f ∝ k ilişkisiyle gerekçelendirir.", en: "Justifies it with f ∝ k for equal normal force.", de: "Begründet es mit f ∝ k bei gleicher Normalkraft." } },
            ],
          },
        ],
      },
    ],
  });

  // --- Basınç: hidrolik kriko -------------------------------------------------------------
  QB.add({
    id: "maarif-basinc-kriko",
    subject: "fizik",
    topic: "basinc",
    grade: 10,
    level: 2,
    skills: ["hesap", "model", "gerekce"],
    vars: {
      A1: { values: [2, 4, 5] },
      k: { values: [20, 25, 40, 50] },
      A2: "A1 * k",
      G: { values: [8000, 10000, 12000, 15000] },
      F1: "G * A1 / A2",
    },
    text: {
      tr: "Bir oto tamircisi, ağırlığı {G} N olan bir otomobili hidrolik krikoyla kaldırıyor. Krikonun küçük pistonunun kesit alanı {A1} cm², büyük pistonununki {A2} cm²'dir. (Pistonların ağırlığı ve sürtünmeler önemsizdir.)",
      en: "A mechanic lifts a car weighing {G} N with a hydraulic jack. The small piston has a cross-sectional area of {A1} cm² and the large piston {A2} cm². (Piston weights and friction are negligible.)",
      de: "Ein Mechaniker hebt ein Auto mit der Gewichtskraft {G} N mit einem hydraulischen Wagenheber an. Der kleine Kolben hat eine Querschnittsfläche von {A1} cm², der große von {A2} cm². (Kolbengewichte und Reibung sind vernachlässigbar.)",
    },
    figure: (v, f) => {
      const s = f.svg(320, 190);
      const base = 165;
      // sıvı: dar sol silindir + geniş sağ silindir + alt bağlantı
      s.add(f.rect(40, 70, 30, base - 70, "liq"), f.rect(150, 80, 120, base - 80, "liq"), f.rect(40, base - 25, 230, 25, "liq"));
      s.add(f.polyline([[40, 40], [40, base], [270, base], [270, 50]]), f.polyline([[70, 40], [70, base - 25], [150, base - 25], [150, 50]]));
      s.add(f.rect(38, 62, 34, 8, "obj"), f.rect(148, 72, 124, 8, "obj"), f.rect(170, 36, 80, 36, "obj", 4), f.text(210, 54, "G"));
      s.add(f.arrow(55, 20, 55, 58, "acc"), f.text(70, 22, "F_1", { a: "start" }));
      s.add(f.text(55, base + 14, f.$("A1") + " cm²", { cls: "mut" }), f.text(210, base + 14, f.$("A2") + " cm²", { cls: "mut" }));
      return s;
    },
    parts: [
      {
        kind: "number",
        points: 2,
        text: {
          tr: "Otomobili dengede tutmak için küçük pistona uygulanması gereken F<sub>1</sub> kuvveti kaç N'dir?",
          en: "What force F<sub>1</sub> in newtons must be applied to the small piston to hold the car in balance?",
          de: "Welche Kraft F<sub>1</sub> in Newton muss auf den kleinen Kolben wirken, um das Auto im Gleichgewicht zu halten?",
        },
        answer: "F1",
        unit: "N",
      },
      {
        kind: "select",
        text: {
          tr: "Küçük pistonun kesit alanı iki katına çıkarılırsa gereken F<sub>1</sub> kuvveti nasıl değişir?",
          en: "If the small piston's area is doubled, how does the required force F<sub>1</sub> change?",
          de: "Wie ändert sich die nötige Kraft F<sub>1</sub>, wenn die Fläche des kleinen Kolbens verdoppelt wird?",
        },
        change: { before: "F1", after: "2 * F1" },
      },
      {
        kind: "text",
        text: {
          tr: "Krikonun küçük bir kuvvetle büyük bir yükü nasıl kaldırabildiğini basıncın sıvılarda iletilmesiyle açıkla. Bu durumda neden enerjiden “kazanç” sağlanmadığını da belirt.",
          en: "Explain, using how pressure is transmitted in liquids, how the jack can lift a large load with a small force. Also state why no energy is “gained”.",
          de: "Erkläre mithilfe der Druckübertragung in Flüssigkeiten, wie der Wagenheber mit kleiner Kraft eine große Last heben kann. Gib auch an, warum dabei keine Energie „gewonnen“ wird.",
        },
        model: {
          tr: "Küçük pistona uygulanan kuvvet sıvıda P = F<sub>1</sub>/A<sub>1</sub> basıncını oluşturur ve bu basınç sıvı tarafından her yöne aynen iletilir (Pascal ilkesi). Aynı basınç büyük pistonun daha büyük alanına etki ettiğinden oluşan kuvvet alanlar oranında büyüktür: F<sub>2</sub> = P·A<sub>2</sub>. Enerji kazancı yoktur: küçük piston, büyük pistonun yükseldiği mesafenin {k} katı kadar yol almalıdır; yapılan iş (kuvvet × yol) iki tarafta eşittir.",
          en: "The force on the small piston creates a pressure P = F<sub>1</sub>/A<sub>1</sub> in the liquid, and the liquid transmits this pressure equally in all directions (Pascal's principle). The same pressure acts on the larger area of the big piston, so the force there is larger by the ratio of the areas: F<sub>2</sub> = P·A<sub>2</sub>. No energy is gained: the small piston must move {k} times as far as the large piston rises, so the work (force × distance) is the same on both sides.",
          de: "Die Kraft auf den kleinen Kolben erzeugt in der Flüssigkeit den Druck p = F<sub>1</sub>/A<sub>1</sub>, der sich in der Flüssigkeit nach allen Seiten gleichmäßig ausbreitet (Pascal-Prinzip). Derselbe Druck wirkt auf die größere Fläche des großen Kolbens, daher ist die Kraft dort im Verhältnis der Flächen größer: F<sub>2</sub> = p·A<sub>2</sub>. Es wird keine Energie gewonnen: Der kleine Kolben muss den {k}-fachen Weg zurücklegen, um den der große Kolben steigt; die Arbeit (Kraft × Weg) ist auf beiden Seiten gleich.",
        },
        rubric: [
          { points: 1, text: { tr: "Basıncın sıvılarda her yöne aynen iletildiğini (Pascal ilkesi) belirtir.", en: "States that pressure is transmitted equally in all directions in liquids (Pascal's principle).", de: "Gibt an, dass sich der Druck in Flüssigkeiten gleichmäßig ausbreitet (Pascal-Prinzip)." } },
          { points: 1, text: { tr: "P = F/A ilişkisiyle büyük pistondaki kuvvetin alanla orantılı olarak büyüdüğünü açıklar.", en: "Uses P = F/A to explain that the force on the large piston grows in proportion to its area.", de: "Erklärt mit p = F/A, dass die Kraft am großen Kolben proportional zur Fläche größer ist." } },
          { points: 1, text: { tr: "Kuvvet kazancının yoldan kayıpla dengelendiğini, yapılan işin eşit olduğunu belirtir.", en: "States that the gain in force is balanced by a longer distance, so the work is equal.", de: "Gibt an, dass der Kraftgewinn durch einen längeren Weg ausgeglichen wird und die Arbeit gleich ist." } },
        ],
      },
    ],
    scenarios: [
      {}, // 1: oto tamircisi
      { // 2: hidrolik pres; küçük kuvvetle büyük kuvvet
        vars: { A1: { values: [2, 4, 5] }, k: { values: [20, 25, 40, 50] }, A2: "A1 * k", F1: { values: [50, 80, 100, 200] }, F2: "F1 * A2 / A1", G: "F2" },
        text: { tr: "Bir ambalaj atölyesinde hidrolik pres, küçük pistonuna uygulanan {F1} N'luk kuvvetle kâğıt balyasını sıkıştırıyor. Küçük pistonun kesit alanı {A1} cm², büyük pistonunki {A2} cm²'dir. (Pistonların ağırlığı ve sürtünmeler önemsizdir.)", en: "In a packaging workshop a hydraulic press compresses a bale of paper with a force of {F1} N applied to its small piston. The small piston has a cross-sectional area of {A1} cm² and the large piston {A2} cm². (Piston weights and friction are negligible.)", de: "In einer Verpackungswerkstatt presst eine hydraulische Presse einen Papierballen mit einer Kraft von {F1} N auf den kleinen Kolben zusammen. Der kleine Kolben hat eine Querschnittsfläche von {A1} cm², der große {A2} cm². (Kolbengewichte und Reibung sind vernachlässigbar.)" },
        figure: (v, f) => f.hidrolikSekli({ mod: "pres", a1: f.n(v.A1) + " cm²", a2: f.n(v.A2) + " cm²", f1: "F₁ = " + f.n(v.F1) + " N" }),
        parts: [
          { text: { tr: "Büyük pistonun balyaya uyguladığı F<sub>2</sub> kuvveti kaç N'dir?", en: "What force F<sub>2</sub> in newtons does the large piston exert on the bale?", de: "Welche Kraft F<sub>2</sub> in Newton übt der große Kolben auf den Ballen aus?" }, answer: "F2", unit: "N",
            solution: { tr: "Pascal ilkesi: F<sub>1</sub> / A<sub>1</sub> = F<sub>2</sub> / A<sub>2</sub>. F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> = {F1} · {A2} / {A1} = {F2} N.", en: "Pascal's principle: F<sub>1</sub> / A<sub>1</sub> = F<sub>2</sub> / A<sub>2</sub>. F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> = {F1} · {A2} / {A1} = {F2} N.", de: "Pascal-Prinzip: F<sub>1</sub> / A<sub>1</sub> = F<sub>2</sub> / A<sub>2</sub>. F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> = {F1} · {A2} / {A1} = {F2} N." } },
          { text: { tr: "Büyük pistonun kesit alanı iki katına çıkarılırsa balyaya uygulanan kuvvet nasıl değişir?", en: "If the area of the large piston is doubled, how does the force on the bale change?", de: "Wie ändert sich die Kraft auf den Ballen, wenn die Fläche des großen Kolbens verdoppelt wird?" }, change: { before: "F2", after: "2 * F2" },
            solution: { tr: "F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> olduğundan F<sub>2</sub>, A<sub>2</sub> ile doğru orantılıdır: {F2} N'dan {=2*F2} N'a çıkar, yani artar.", en: "Since F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub>, F<sub>2</sub> is proportional to A<sub>2</sub>: it rises from {F2} N to {=2*F2} N, so it increases.", de: "Wegen F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> ist F<sub>2</sub> proportional zu A<sub>2</sub>: Sie steigt von {F2} N auf {=2*F2} N, nimmt also zu." } },
          {},
        ],
      },
      { // 3: yük kaldırma mesafesi; sıvı sıkışmaz, hacim korunur
        vars: { A1: { values: [2, 4, 5] }, k: { values: [20, 25, 40, 50] }, A2: "A1 * k", d1: { values: [40, 50, 80, 100] }, x: "d1 / k", G: { values: [8000, 10000, 12000, 15000] } },
        where: ["abs(x * 100 - round(x * 100)) < 0.000001"],
        text: { tr: "Bir berber koltuğunun hidrolik düzeneğinde ayak pedalına bağlı küçük pistonun kesit alanı {A1} cm², koltuğu taşıyan büyük pistonunki {A2} cm²'dir. Pedal pompalanırken küçük piston toplam {d1} cm aşağı itiliyor. (Sıvı sıkışmaz; pistonların ağırlığı ve sürtünmeler önemsizdir.)", en: "In the hydraulic mechanism of a barber's chair the small piston connected to the foot pedal has a cross-sectional area of {A1} cm² and the large piston carrying the chair {A2} cm². While the pedal is pumped, the small piston is pushed down a total of {d1} cm. (The liquid is incompressible; piston weights and friction are negligible.)", de: "Beim hydraulischen Antrieb eines Frisörstuhls hat der am Fußpedal angeschlossene kleine Kolben eine Querschnittsfläche von {A1} cm², der den Stuhl tragende große Kolben {A2} cm². Beim Pumpen wird der kleine Kolben insgesamt {d1} cm nach unten gedrückt. (Die Flüssigkeit ist inkompressibel; Kolbengewichte und Reibung sind vernachlässigbar.)" },
        figure: (v, f) => f.hidrolikSekli({ mod: "yuk", a1: f.n(v.A1) + " cm²", a2: f.n(v.A2) + " cm²", f1: "F₁", d1: f.n(v.d1) + " cm" }),
        parts: [
          { text: { tr: "Büyük piston (koltuk) kaç cm yükselir?", en: "How many cm does the large piston (the chair) rise?", de: "Um wie viele cm steigt der große Kolben (der Stuhl)?" }, answer: "x", unit: "cm", decimals: 2,
            solution: { tr: "Sıvı sıkışmadığından küçük pistonun yer değiştirdiği hacim, büyük pistonun yer değiştirdiği hacme eşittir: A<sub>1</sub> d<sub>1</sub> = A<sub>2</sub> x. x = d<sub>1</sub> A<sub>1</sub> / A<sub>2</sub> = {d1} · {A1} / {A2} = {x:2} cm.", en: "The liquid is incompressible, so the volume displaced by the small piston equals that displaced by the large one: A<sub>1</sub> d<sub>1</sub> = A<sub>2</sub> x. x = d<sub>1</sub> A<sub>1</sub> / A<sub>2</sub> = {d1} · {A1} / {A2} = {x:2} cm.", de: "Die Flüssigkeit ist inkompressibel, also ist das vom kleinen Kolben verdrängte Volumen gleich dem des großen: A<sub>1</sub> d<sub>1</sub> = A<sub>2</sub> x. x = d<sub>1</sub> A<sub>1</sub> / A<sub>2</sub> = {d1} · {A1} / {A2} = {x:2} cm." } },
          { text: { tr: "Küçük pistonun kesit alanı iki katına çıkarılır ve aynı {d1} cm itilirse koltuğun yükselmesi nasıl değişir?", en: "If the small piston's area is doubled and it is again pushed {d1} cm, how does the rise of the chair change?", de: "Wie ändert sich der Hub des Stuhls, wenn die Fläche des kleinen Kolbens verdoppelt und er wieder {d1} cm gedrückt wird?" }, change: { before: "x", after: "2 * x" },
            solution: { tr: "x = d<sub>1</sub> A<sub>1</sub> / A<sub>2</sub> olduğundan x, A<sub>1</sub> ile doğru orantılıdır: {x:2} cm'den {=2*x:2} cm'e çıkar, yani artar.", en: "Since x = d<sub>1</sub> A<sub>1</sub> / A<sub>2</sub>, x is proportional to A<sub>1</sub>: it rises from {x:2} cm to {=2*x:2} cm, so it increases.", de: "Wegen x = d<sub>1</sub> A<sub>1</sub> / A<sub>2</sub> ist x proportional zu A<sub>1</sub>: Er steigt von {x:2} cm auf {=2*x:2} cm, nimmt also zu." } },
          {},
        ],
      },
      { // 4: hidrolik fren; pedal kaldıracı + piston alanları
        vars: { A1: { values: [2, 4, 5] }, k: { values: [2, 3, 4, 5] }, A2: "A1 * k", Fp: { values: [50, 100, 150, 200] }, F1: "4 * Fp", F2: "4 * Fp * k", G: "F2" },
        text: { tr: "Bir otomobilin hidrolik frenlerinde sürücü pedala {Fp} N'luk kuvvet uyguluyor; pedal kolu kuvveti 4 katına çıkararak ana silindirin küçük pistonuna iletiyor. Ana silindirin pistonunun kesit alanı {A1} cm², tekerlek silindirinin pistonunun kesit alanı {A2} cm²'dir. (Pistonların ağırlığı ve sürtünmeler önemsizdir.)", en: "In a car's hydraulic brakes the driver presses the pedal with {Fp} N; the pedal lever multiplies the force by 4 and passes it to the small piston of the master cylinder. The master-cylinder piston has a cross-sectional area of {A1} cm² and the wheel-cylinder piston {A2} cm². (Piston weights and friction are negligible.)", de: "Bei der hydraulischen Bremse eines Autos tritt der Fahrer mit {Fp} N aufs Pedal; der Pedalhebel vervierfacht die Kraft und gibt sie an den kleinen Kolben des Hauptzylinders weiter. Der Kolben des Hauptzylinders hat eine Querschnittsfläche von {A1} cm², der Kolben des Radzylinders {A2} cm². (Kolbengewichte und Reibung sind vernachlässigbar.)" },
        figure: (v, f) => f.hidrolikSekli({ mod: "fren", a1: f.n(v.A1) + " cm²", a2: f.n(v.A2) + " cm²", f1: f.n(v.Fp) + " N (×4)" }),
        parts: [
          { text: { tr: "Tekerlek silindirinin pistonunun balataya uyguladığı kuvvet kaç N'dir?", en: "What force in newtons does the wheel-cylinder piston exert on the brake pad?", de: "Welche Kraft in Newton übt der Kolben des Radzylinders auf den Bremsbelag aus?" }, answer: "F2", unit: "N",
            solution: { tr: "Pedal kolu kuvveti 4 katına çıkarır: F<sub>1</sub> = 4 · {Fp} = {F1} N. Pascal ilkesi: F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> = {F1} · {A2} / {A1} = {F2} N.", en: "The pedal lever multiplies the force by 4: F<sub>1</sub> = 4 · {Fp} = {F1} N. Pascal's principle: F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> = {F1} · {A2} / {A1} = {F2} N.", de: "Der Pedalhebel vervierfacht die Kraft: F<sub>1</sub> = 4 · {Fp} = {F1} N. Pascal-Prinzip: F<sub>2</sub> = F<sub>1</sub> · A<sub>2</sub> / A<sub>1</sub> = {F1} · {A2} / {A1} = {F2} N." } },
          { text: { tr: "Pedal kolunun kuvvet katlama oranı 4'ten 5'e çıkarılırsa balataya uygulanan kuvvet nasıl değişir?", en: "If the pedal lever's force multiplication is raised from 4 to 5, how does the force on the pad change?", de: "Wie ändert sich die Kraft auf den Belag, wenn die Hebelübersetzung des Pedals von 4 auf 5 erhöht wird?" }, change: { before: "F2", after: "F2 * 5 / 4" },
            solution: { tr: "F<sub>2</sub> = (oran) · F<sub>p</sub> · A<sub>2</sub> / A<sub>1</sub>: oran ile doğru orantılıdır. {F2} N'dan {=F2*5/4} N'a çıkar, yani artar.", en: "F<sub>2</sub> = (ratio) · F<sub>p</sub> · A<sub>2</sub> / A<sub>1</sub> is proportional to the ratio: it rises from {F2} N to {=F2*5/4} N, so it increases.", de: "F<sub>2</sub> = (Übersetzung) · F<sub>p</sub> · A<sub>2</sub> / A<sub>1</sub> ist proportional zur Übersetzung: Sie steigt von {F2} N auf {=F2*5/4} N, nimmt also zu." } },
          {},
        ],
      },
      { // 5: berber koltuğu; sıvıda oluşan basınç
        vars: { A1: { values: [2, 4, 5] }, k: { values: [40, 50, 80, 100] }, A2: "A1 * k", G: { values: [800, 1000, 1200, 1500, 2000] }, P: "G / (A2 / 10000) / 1000" },
        where: ["abs(P * 10 - round(P * 10)) < 0.000001"],
        text: { tr: "Bir kuaförde hidrolik koltuk, koltuk ve oturan müşteri toplam {G} N ağırlığındayken dengededir. Koltuğu taşıyan büyük pistonun kesit alanı {A2} cm²'dir; pedala bağlı küçük pistonun alanı {A1} cm²'dir. (Pistonların ağırlığı önemsizdir.)", en: "In a hair salon a hydraulic chair is in balance when the chair and the seated customer weigh {G} N together. The large piston carrying the chair has a cross-sectional area of {A2} cm²; the small piston connected to the pedal has {A1} cm². (Piston weights are negligible.)", de: "In einem Frisörsalon ist ein hydraulischer Stuhl im Gleichgewicht, wenn Stuhl und sitzende Kundin zusammen {G} N wiegen. Der den Stuhl tragende große Kolben hat eine Querschnittsfläche von {A2} cm², der am Pedal angeschlossene kleine Kolben {A1} cm². (Kolbengewichte sind vernachlässigbar.)" },
        figure: (v, f) => f.hidrolikSekli({ mod: "koltuk", a1: f.n(v.A1) + " cm²", a2: f.n(v.A2) + " cm²" }),
        parts: [
          { text: { tr: "Sıvıda oluşan basınç kaç kPa'dır?", en: "What is the pressure in the liquid in kPa?", de: "Wie groß ist der Druck in der Flüssigkeit in kPa?" }, answer: "P", unit: "kPa", decimals: 1,
            solution: { tr: "Büyük piston yükü taşıdığından P = G / A<sub>2</sub> = {G} / {=A2/10000} = {=P*1000:0} Pa = {P:1} kPa. (Alan m²'ye çevrilmeli: {A2} cm² = {=A2/10000} m².)", en: "The large piston carries the load, so p = W / A<sub>2</sub> = {G} / {=A2/10000} = {=P*1000:0} Pa = {P:1} kPa. (The area must be converted: {A2} cm² = {=A2/10000} m².)", de: "Der große Kolben trägt die Last, also p = F<sub>G</sub> / A<sub>2</sub> = {G} / {=A2/10000} = {=P*1000:0} Pa = {P:1} kPa. (Die Fläche muss umgerechnet werden: {A2} cm² = {=A2/10000} m².)" } },
          { text: { tr: "Büyük pistonun kesit alanı iki katına çıkarılırsa aynı yükü taşırken sıvıdaki basınç nasıl değişir?", en: "If the large piston's area is doubled, how does the pressure in the liquid change while carrying the same load?", de: "Wie ändert sich der Druck in der Flüssigkeit bei gleicher Last, wenn die Fläche des großen Kolbens verdoppelt wird?" }, change: { before: "P", after: "P / 2" },
            solution: { tr: "P = G / A<sub>2</sub>; A<sub>2</sub> iki katına çıkınca P yarıya iner: {P:1} kPa'dan {=P/2:2} kPa'a düşer, yani azalır.", en: "p = W / A<sub>2</sub>; doubling A<sub>2</sub> halves p: it falls from {P:1} kPa to {=P/2:2} kPa, so it decreases.", de: "p = F<sub>G</sub> / A<sub>2</sub>; verdoppelt man A<sub>2</sub>, halbiert sich p: Er sinkt von {P:1} kPa auf {=P/2:2} kPa, nimmt also ab." } },
          {},
        ],
      },
    ],
  });

  // --- Enerji: kaykay rampası ---------------------------------------------------------------
  // Kaykay/U rampa şekli: o = {zem: zemin türü, wood: ahşap rampa, ad: ortam adı}
  const kaykaySekil = (o) => (v, f) => {
    const s = f.svg(370, 165), base = 125, top = 25;
    const pts = [[30, top], [80, base - 15], [160, base], [240, base - 15], [290, top]];
    s.add(f.zemin(o.zem || "plain", 20, 300, base));
    s.add(f.curve(pts, "track"), o.wood ? f.curve(pts.map(([a, b]) => [a, b + 5]), "track") + [60, 100, 140, 180, 220, 260].map((x) => f.line(x, base - 4, x, base + 1, "thin")).join("") : "");
    s.add(f.dashed(20, top, 300, top), f.dimV(310, top, base, f.$("h") + " m", false));
    s.add(f.nesne("skate", 24, top - 25, 26, 24, ""), f.text(58, top - 16, f.$("ad"), { a: "start", halo: true }),
      o.ad ? f.text(20, base + 32, f.t(o.ad), { cls: "mut", a: "start" }) : "");
    return s;
  };
  QB.add({
    id: "maarif-enerji-kaykay",
    subject: "fizik",
    topic: "enerji",
    grade: 9,
    level: 2,
    skills: ["hesap", "model", "aciklama"],
    vars: {
      ad: { type: "name" },
      v: { values: [4, 6, 8, 10] },
      h: "v * v / 20",
      m: { values: [40, 50, 60] },
    },
    text: {
      tr: "Kütlesi {m} kg olan {ad}, kaykayıyla U biçimli bir rampanın {h} m yüksekliğindeki ucundan ilk hızsız harekete başlıyor. (Önce sürtünmeyi ve hava direncini önemsemeyin; g = 10 m/s².)",
      en: "{ad}, who has a mass of {m} kg, starts from rest on a skateboard at the top of a U-shaped ramp, {h} m above the bottom. (At first, ignore friction and air resistance; g = 10 m/s².)",
      de: "{ad} (Masse {m} kg) startet auf einem Skateboard aus der Ruhe am {h} m hohen Rand einer U-förmigen Rampe. (Reibung und Luftwiderstand zunächst vernachlässigen; g = 10 m/s².)",
    },
    figure: kaykaySekil({}),
    parts: [
      {
        kind: "number",
        points: 2,
        text: {
          tr: "Kaykaycının rampanın en alt noktasındaki hızı kaç m/s'dir?",
          en: "What is {ad}'s speed at the lowest point of the ramp in m/s?",
          de: "Wie groß ist die Geschwindigkeit am tiefsten Punkt der Rampe in m/s?",
        },
        answer: "v",
        unit: "m/s",
      },
      {
        kind: "select",
        text: {
          tr: "Kaykaycı aynı noktadan sırt çantasıyla (toplam kütlesi daha büyük olarak) başlasaydı en alt noktadaki hızı nasıl değişirdi? (Sürtünme yok.)",
          en: "If {ad} started from the same point carrying a backpack (greater total mass), how would the speed at the lowest point change? (No friction.)",
          de: "Wie würde sich die Geschwindigkeit am tiefsten Punkt ändern, wenn {ad} mit Rucksack (größere Gesamtmasse) am selben Punkt startete? (Keine Reibung.)",
        },
        change: { before: "v", after: "v" },
      },
      {
        kind: "text",
        text: {
          tr: "Gerçek bir rampada kaykaycı, karşı tarafta başladığı yüksekliğe çıkamaz. Bunun nedenini enerji dönüşümleri ve enerjinin korunumuyla açıkla.",
          en: "On a real ramp {ad} cannot reach the starting height on the other side. Explain why, using energy transformations and conservation of energy.",
          de: "Auf einer echten Rampe erreicht {ad} auf der anderen Seite nicht die Starthöhe. Erkläre den Grund mit Energieumwandlungen und der Energieerhaltung.",
        },
        model: {
          tr: "Başlangıçta kaykaycı yalnızca çekim potansiyel enerjisine sahiptir; inerken bu enerji kinetik enerjiye, çıkarken yeniden potansiyel enerjiye dönüşür. Gerçek rampada sürtünme ve hava direnci nedeniyle mekanik enerjinin bir kısmı ısıya (iç enerjiye) ve sese dönüşür. Mekanik enerji azaldığı için karşı tarafta daha düşük bir yüksekliğe çıkar; toplam enerji ise korunur, yalnızca başka biçimlere dönüşmüştür.",
          en: "At the start {ad} has only gravitational potential energy; going down it turns into kinetic energy and going up back into potential energy. On a real ramp friction and air resistance turn part of the mechanical energy into heat (internal energy) and sound. Because the mechanical energy decreases, {ad} reaches a lower height on the other side; the total energy is still conserved, it has only changed form.",
          de: "Am Anfang hat {ad} nur Lageenergie; beim Herunterfahren wird sie in Bewegungsenergie umgewandelt und beim Hochfahren wieder in Lageenergie. Auf einer echten Rampe wandeln Reibung und Luftwiderstand einen Teil der mechanischen Energie in Wärme (innere Energie) und Schall um. Da die mechanische Energie abnimmt, wird auf der anderen Seite eine geringere Höhe erreicht; die Gesamtenergie bleibt erhalten, sie hat nur ihre Form geändert.",
        },
        rubric: [
          { points: 1, text: { tr: "Potansiyel enerjinin kinetik enerjiye (ve tersine) dönüştüğünü belirtir.", en: "States that potential energy turns into kinetic energy (and back).", de: "Gibt an, dass Lageenergie in Bewegungsenergie umgewandelt wird (und umgekehrt)." } },
          { points: 1, text: { tr: "Sürtünme/hava direnciyle mekanik enerjinin bir kısmının ısıya veya sese dönüştüğünü belirtir.", en: "States that friction/air resistance turn part of the mechanical energy into heat or sound.", de: "Gibt an, dass Reibung/Luftwiderstand einen Teil der mechanischen Energie in Wärme oder Schall umwandeln." } },
          { points: 1, text: { tr: "Toplam enerjinin korunduğunu, azalanın mekanik enerji olduğunu ayırt eder.", en: "Distinguishes that total energy is conserved while mechanical energy decreases.", de: "Unterscheidet, dass die Gesamtenergie erhalten bleibt, die mechanische Energie aber abnimmt." } },
        ],
      },
    ],
    // Kurgular: aynı model (U rampada enerji korunumu, v = √(2gh)); farklı ortam ve kişi. Sorular ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(370, 150);
        const base = 125, top = 25;
        s.add(f.curve([[30, top], [80, base - 15], [160, base], [240, base - 15], [290, top]], "track"));
        s.add(f.line(20, base, 300, base, "thin"), f.dashed(20, top, 300, top), f.dimV(310, top, base, f.$("h") + " m", false));
        s.add(f.circle(36, top - 6, 7, "obj"), f.text(52, top - 14, f.$("ad"), { a: "start" }));
        return s;
      },
    },
    scenarios: [
      {}, // 1: kaykaycı, alt nokta sürati (ana şablon)
      { // 2: kaykay parkı — ters soru, rampa yüksekliği
        figure: kaykaySekil({ zem: "beton", ad: { tr: "kaykay parkı", en: "skate park", de: "Skatepark" } }),
        vars: { ad: { type: "name" }, v: { values: [4, 6, 8, 10] }, h: "v * v / 20", m: { values: [40, 50, 60] } },
        text: { tr: "Kütlesi {m} kg olan {ad}, kaykay parkında kaykayıyla U biçimli bir rampanın bir ucundan ilk hızsız harekete başlıyor ve rampanın en alt noktasından {v} m/s süratle geçiyor. (Sürtünme ve hava direnci önemsenmiyor; g = 10 m/s².)", en: "{ad}, with a mass of {m} kg, starts from rest on a skateboard at one edge of a U-shaped ramp in a skate park and passes the lowest point at {v} m/s. (Ignore friction and air resistance; g = 10 m/s².)", de: "{ad} (Masse {m} kg) startet im Skatepark auf einem Skateboard aus der Ruhe am Rand einer U-förmigen Rampe und fährt mit {v} m/s durch den tiefsten Punkt. (Reibung und Luftwiderstand vernachlässigen; g = 10 m/s².)" },
        parts: [
          { kind: "number", points: 2, answer: "h", decimals: 1, unit: "m",
            text: { tr: "Kaykaycı hangi yükseklikten (rampanın en alt noktasına göre) harekete başlamıştır? (m)", en: "From what height above the lowest point of the ramp did the skater start, in m?", de: "Aus welcher Höhe über dem tiefsten Punkt der Rampe ist gestartet worden, in m?" },
            solution: { tr: "m·g·h = ½·m·v² → h = v² / (2·g) = {=v*v} / 20 = {h:1} m.", en: "m·g·h = ½·m·v² → h = v² / (2·g) = {=v*v} / 20 = {h:1} m.", de: "m·g·h = ½·m·v² → h = v² / (2·g) = {=v*v} / 20 = {h:1} m." },
          },
          { kind: "select", change: { before: "v", after: "v * sqrt(2)" },
            text: { tr: "Kaykaycı iki kat daha yüksekten başlasaydı alt noktadaki sürati nasıl değişirdi? (Sürtünme yok.)", en: "If the skater started from twice the height, how would the speed at the lowest point change? (No friction.)", de: "Wie würde sich die Geschwindigkeit am tiefsten Punkt ändern, wenn aus doppelter Höhe gestartet würde? (Keine Reibung.)" },
            solution: { tr: "v = √(2·g·h): yükseklik iki katına çıkınca sürat √2 katına çıkar, artar.", en: "v = √(2·g·h): doubling the height multiplies the speed by √2, so it increases.", de: "v = √(2·g·h): Verdoppelt man die Höhe, wächst die Geschwindigkeit um den Faktor √2, sie nimmt also zu." },
          },
          { kind: "text",
            text: { tr: "Gerçek rampada ölçülen alt nokta sürati, sürtünmesiz hesaptan neden daha küçük çıkar? Enerji dönüşümleriyle açıkla.", en: "Why is the speed measured at the bottom of a real ramp smaller than the frictionless calculation? Explain with energy transformations.", de: "Warum ist die an einer echten Rampe gemessene Geschwindigkeit am tiefsten Punkt kleiner als die reibungsfreie Rechnung? Erkläre mit Energieumwandlungen." },
            model: { tr: "Başlangıçtaki potansiyel enerjinin bir kısmı sürtünme ve hava direnciyle ısıya ve sese dönüşür. Alt noktada kinetik enerjiye dönüşen kısım azalacağından sürat sürtünmesiz değerden küçük olur; toplam enerji yine korunur.", en: "Part of the initial potential energy is turned into heat and sound by friction and air resistance. Less energy reaches the bottom as kinetic energy, so the speed is smaller than the frictionless value; total energy is still conserved.", de: "Ein Teil der anfänglichen Lageenergie wird durch Reibung und Luftwiderstand in Wärme und Schall umgewandelt. Unten bleibt weniger Bewegungsenergie übrig, die Geschwindigkeit ist also kleiner als der reibungsfreie Wert; die Gesamtenergie bleibt erhalten." },
            rubric: [
              { points: 1, text: { tr: "Mekanik enerjinin bir kısmının ısıya/sese dönüştüğünü belirtir.", en: "States that part of the mechanical energy becomes heat/sound.", de: "Gibt an, dass ein Teil der mechanischen Energie zu Wärme/Schall wird." } },
              { points: 2, text: { tr: "Kinetik enerjinin azalması nedeniyle sürat azalır sonucuna varır ve toplam enerjinin korunduğunu belirtir.", en: "Concludes that less kinetic energy means a smaller speed and notes that total energy is conserved.", de: "Folgert, dass weniger Bewegungsenergie eine kleinere Geschwindigkeit bedeutet, und nennt die Erhaltung der Gesamtenergie." } },
            ],
          },
        ],
      },
      { // 3: okul bahçesi — alt noktadaki kinetik enerji
        figure: kaykaySekil({ zem: "cimen", ad: { tr: "okul bahçesi", en: "school yard", de: "Schulhof" } }),
        text: { tr: "Okul bahçesindeki U biçimli rampada kütlesi {m} kg olan {ad}, kaykayıyla rampanın {h} m yüksekliğindeki ucundan ilk hızsız bırakılıyor. (Sürtünme ve hava direnci önemsenmiyor; g = 10 m/s².)", en: "In a schoolyard U-shaped ramp {ad}, mass {m} kg, is released from rest on a skateboard at the edge, {h} m high. (Ignore friction and air resistance; g = 10 m/s².)", de: "An einer U-förmigen Rampe auf dem Schulhof wird {ad} (Masse {m} kg) auf dem Skateboard am {h} m hohen Rand aus der Ruhe losgelassen. (Reibung und Luftwiderstand vernachlässigen; g = 10 m/s².)" },
        parts: [
          { kind: "number", points: 2, answer: "m * h * 10", decimals: 0, unit: "J",
            text: { tr: "Rampanın en alt noktasında kaykaycının kinetik enerjisi kaç J'dür?", en: "What is the skater's kinetic energy at the lowest point of the ramp, in J?", de: "Wie groß ist die kinetische Energie am tiefsten Punkt der Rampe in J?" },
            solution: { tr: "Potansiyel enerji tamamen kinetik enerjiye dönüşür: E = m·g·h = {m} · 10 · {h} = {=m*10*h} J.", en: "The potential energy is fully converted into kinetic energy: E = m·g·h = {m} · 10 · {h} = {=m*10*h} J.", de: "Die Lageenergie wird vollständig in Bewegungsenergie umgewandelt: E = m·g·h = {m} · 10 · {h} = {=m*10*h} J." },
          },
          { kind: "select", change: { before: "m * h * 10", after: "m * h * 5" },
            text: { tr: "Kaykaycı rampanın tam yarı yüksekliğinden geçerken kinetik enerjisi, alt noktadaki kinetik enerjisine göre nasıl olur?", en: "How is the skater's kinetic energy when passing the half-height point of the ramp compared with that at the lowest point?", de: "Wie ist die kinetische Energie beim Durchfahren der halben Rampenhöhe im Vergleich zum tiefsten Punkt?" },
            solution: { tr: "Yarı yükseklikte yalnız h/2 kadar alçalınmıştır: E = m·g·h/2, alt noktadakinin yarısıdır; azalır.", en: "At half height only h/2 has been descended: E = m·g·h/2, half that at the bottom; it decreases.", de: "Auf halber Höhe ist erst h/2 abgesunken: E = m·g·h/2, die Hälfte des Werts unten; sie nimmt ab." },
          },
          { kind: "text",
            text: { tr: "Bu rampada kaykaycının mekanik enerjisi nerede en büyüktür? Potansiyel ve kinetik enerjiyi rampanın üç noktası (üst uç, orta, en alt) için karşılaştırarak yanıtla.", en: "Where is the skater's mechanical energy greatest on this ramp? Answer by comparing potential and kinetic energy at three points (top edge, middle, bottom).", de: "Wo ist die mechanische Energie der Skaterin an dieser Rampe am größten? Antworte, indem du potenzielle und kinetische Energie an drei Punkten (oberer Rand, Mitte, unten) vergleichst." },
            model: { tr: "Sürtünme olmadığından mekanik enerji her noktada aynıdır. Üst uçta tümü potansiyel, en altta tümü kinetik, ortada yarı yarıya potansiyel ve kinetiktir; toplam değişmez ve bütün noktalarda eşit büyüklüktedir.", en: "With no friction the mechanical energy is the same everywhere. At the top edge it is all potential, at the bottom all kinetic, in the middle half potential and half kinetic; the total does not change and is equal at all points.", de: "Ohne Reibung ist die mechanische Energie überall gleich. Am oberen Rand ist sie ganz potenziell, unten ganz kinetisch, in der Mitte je zur Hälfte; die Summe ändert sich nicht und ist an allen Punkten gleich groß." },
            rubric: [
              { points: 1, text: { tr: "Mekanik enerjinin her noktada eşit olduğunu belirtir.", en: "States that the mechanical energy is equal everywhere.", de: "Gibt an, dass die mechanische Energie überall gleich ist." } },
              { points: 2, text: { tr: "Üç noktada potansiyel–kinetik dağılımını doğru verir.", en: "Gives the potential–kinetic split at the three points correctly.", de: "Gibt die Aufteilung potenzielle–kinetische Energie an den drei Punkten richtig an." } },
            ],
          },
        ],
      },
      { // 4: yaz kampı — sürtünmeli ahşap rampa (enerji kaybı)
        figure: kaykaySekil({ wood: true, ad: { tr: "ahşap rampa", en: "wooden ramp", de: "Holzrampe" } }),
        vars: { ad: { type: "name" }, v: { values: [4, 6, 8, 10] }, q: { values: [19, 36, 64, 75] }, h: "v * v / 20", m: { values: [40, 50, 60] }, vr: "v * sqrt(1 - q / 100)" },
        where: ["abs(10 * vr - round(10 * vr)) < 0.000001"],
        text: { tr: "Yaz kampındaki ahşap U rampada kütlesi {m} kg olan {ad}, kaykayıyla rampanın {h} m yüksekliğindeki ucundan ilk hızsız harekete başlıyor. Ahşap yüzeydeki sürtünme ve hava direnci yüzünden başlangıç enerjisinin yüzde {q} kadarı alt noktaya inerken ısıya dönüşüyor. (g = 10 m/s².)", en: "On the wooden U ramp at a summer camp {ad}, mass {m} kg, starts from rest on a skateboard at the edge, {h} m high. Because of friction on the wood and air resistance, {q} percent of the initial energy is turned into heat on the way down. (g = 10 m/s².)", de: "Auf der hölzernen U-Rampe im Sommerlager startet {ad} (Masse {m} kg) auf dem Skateboard am {h} m hohen Rand aus der Ruhe. Durch Reibung auf dem Holz und Luftwiderstand werden auf dem Weg nach unten {q} Prozent der Anfangsenergie in Wärme umgewandelt. (g = 10 m/s².)" },
        parts: [
          { kind: "number", points: 2, answer: "vr", decimals: 1, unit: "m/s",
            text: { tr: "Kaykaycının en alt noktadaki sürati kaç m/s'dir?", en: "What is the skater's speed at the lowest point, in m/s?", de: "Wie groß ist die Geschwindigkeit am tiefsten Punkt in m/s?" },
            solution: { tr: "Kinetik enerji = başlangıç enerjisinin (100 − {q})/100 katı: ½·m·v² = {=(100-q)/100:2} · m·g·h → v = √({=(100-q)/100:2} · 2·g·h) = {vr:1} m/s.", en: "Kinetic energy = (100 − {q})/100 of the initial energy: ½·m·v² = {=(100-q)/100:2} · m·g·h → v = √({=(100-q)/100:2} · 2·g·h) = {vr:1} m/s.", de: "Kinetische Energie = (100 − {q})/100 der Anfangsenergie: ½·m·v² = {=(100-q)/100:2} · m·g·h → v = √({=(100-q)/100:2} · 2·g·h) = {vr:1} m/s." },
          },
          { kind: "select", change: { before: "vr", after: "vr * 0.5" },
            text: { tr: "Aynı rampada sürtünme kaybı daha büyük olsaydı alt noktadaki sürat nasıl değişirdi?", en: "If the friction loss on the same ramp were larger, how would the speed at the lowest point change?", de: "Wie würde sich die Geschwindigkeit am tiefsten Punkt ändern, wenn der Reibungsverlust an derselben Rampe größer wäre?" },
            solution: { tr: "Daha çok enerji ısıya gittiğinden kinetik enerji ve sürat azalır.", en: "More energy goes into heat, so the kinetic energy and speed decrease.", de: "Mehr Energie geht in Wärme über, daher nehmen kinetische Energie und Geschwindigkeit ab." },
          },
          { kind: "text",
            text: { tr: "Isıya dönüşen enerji kaybolmuş mudur? Enerjinin korunumu ilkesine göre yanıtla ve bu enerjinin kaykaycının başlangıç enerjisine oranını belirt.", en: "Has the energy turned into heat been lost? Answer using the principle of conservation of energy and state the ratio of this energy to the skater's initial energy.", de: "Ist die in Wärme umgewandelte Energie verloren gegangen? Antworte nach dem Prinzip der Energieerhaltung und gib das Verhältnis dieser Energie zur Anfangsenergie an." },
            model: { tr: "Kaybolmamıştır; enerji yok olmaz, yalnız biçim değiştirir. Mekanik enerjinin yüzde {q} kadarı ısıya (ve sese) dönüşmüştür, toplam enerji korunur; ısıya dönüşen enerjinin başlangıç enerjisine oranı {q}/100'dür.", en: "No, it is not lost; energy cannot vanish, it only changes form. {q} percent of the mechanical energy became heat (and sound); total energy is conserved, and the ratio of this energy to the initial energy is {q}/100.", de: "Nein, sie ist nicht verloren; Energie verschwindet nicht, sie ändert nur ihre Form. {q} Prozent der mechanischen Energie sind zu Wärme (und Schall) geworden, die Gesamtenergie bleibt erhalten; das Verhältnis zur Anfangsenergie beträgt {q}/100." },
            rubric: [
              { points: 1, text: { tr: "Enerjinin yok olmadığını, biçim değiştirdiğini belirtir.", en: "States that energy is not destroyed but changes form.", de: "Gibt an, dass Energie nicht vernichtet wird, sondern ihre Form ändert." } },
              { points: 2, text: { tr: "Isıya dönüşen kısmın oranını doğru verir.", en: "Gives the ratio of the part turned into heat correctly.", de: "Gibt das Verhältnis des in Wärme umgewandelten Anteils richtig an." } },
            ],
          },
        ],
      },
      { // 5: gençlik merkezi — alt noktada rampanın kaykaycıya kuvveti
        figure: kaykaySekil({ zem: "parke", ad: { tr: "spor alanı", en: "sports hall", de: "Sporthalle" } }),
        vars: { ad: { type: "name" }, v: { values: [4, 6, 8, 10] }, R: { values: [2, 2.5, 4, 5] }, h: "v * v / 20", m: { values: [40, 50, 60] } },
        where: ["abs(m * (10 + v * v / R) - round(m * (10 + v * v / R))) < 0.000001"],
        text: { tr: "Gençlik merkezinin spor alanındaki U rampanın alt kısmı R = {R} m yarıçaplı bir çember yayı biçimindedir. Kütlesi {m} kg olan {ad}, kaykayıyla rampanın {h} m yüksekliğindeki ucundan ilk hızsız harekete başlıyor. (Sürtünme ve hava direnci önemsenmiyor; g = 10 m/s².)", en: "The lower part of the U ramp in a youth-centre sports area is an arc of a circle of radius R = {R} m. {ad}, mass {m} kg, starts from rest on a skateboard at the edge, {h} m high. (Ignore friction and air resistance; g = 10 m/s².)", de: "Der untere Teil der U-Rampe im Sportbereich eines Jugendzentrums ist ein Kreisbogen mit dem Radius R = {R} m. {ad} (Masse {m} kg) startet auf dem Skateboard am {h} m hohen Rand aus der Ruhe. (Reibung und Luftwiderstand vernachlässigen; g = 10 m/s².)" },
        parts: [
          { kind: "number", points: 2, answer: "m * (10 + v * v / R)", decimals: 0, unit: "N",
            text: { tr: "Kaykaycı en alt noktadan geçerken rampanın ona uyguladığı tepki kuvveti kaç N'dur?", en: "What force does the ramp exert on the skater as the skater passes the lowest point, in N?", de: "Welche Kraft übt die Rampe auf die Skaterin beim Durchfahren des tiefsten Punkts aus, in N?" },
            solution: { tr: "En alt noktada merkezcil kuvvet: N − m·g = m·v²/R, v² = {=v*v} → N = {m} · (10 + {=v*v} / {R}) = {=m*(10+v*v/R)} N.", en: "At the lowest point the centripetal force gives N − m·g = m·v²/R, v² = {=v*v} → N = {m} · (10 + {=v*v} / {R}) = {=m*(10+v*v/R)} N.", de: "Am tiefsten Punkt gilt N − m·g = m·v²/R, v² = {=v*v} → N = {m} · (10 + {=v*v} / {R}) = {=m*(10+v*v/R)} N." },
          },
          { kind: "select", change: { before: "m * (10 + v * v / R)", after: "m * (10 + v * v / (R / 2))" },
            text: { tr: "Rampanın alt kısmının yarıçapı daha küçük olsaydı (aynı yükseklikten başlansa) tepki kuvveti nasıl değişirdi?", en: "If the radius of the lower part were smaller (starting from the same height), how would the force from the ramp change?", de: "Wie würde sich die Kraft der Rampe ändern, wenn der Radius des unteren Teils kleiner wäre (gleiche Starthöhe)?" },
            solution: { tr: "N = m·(g + v²/R): R küçülünce v²/R büyür, tepki kuvveti artar.", en: "N = m·(g + v²/R): a smaller R makes v²/R larger, so the force increases.", de: "N = m·(g + v²/R): ein kleineres R vergrößert v²/R, die Kraft nimmt zu." },
          },
          { kind: "text",
            text: { tr: "Kaykaycı alt noktadan geçerken ağırlığından daha büyük bir kuvvet hissediyor. Bunun nedenini kısaca açıkla.", en: "The skater feels a force greater than the weight while passing the lowest point. Explain briefly why.", de: "Die Skaterin spürt beim Durchfahren des tiefsten Punkts eine Kraft, die größer als ihr Gewicht ist. Erkläre kurz den Grund." },
            model: { tr: "Alt noktada kaykaycı çembersel yolda hareket eder ve merkeze (yukarı) doğru bir net kuvvet gerekir. Tepki kuvveti ağırlığı yenip ona ek olarak m·v²/R kadar merkezcil kuvvet sağlar; bu yüzden N = m·g + m·v²/R, ağırlıktan büyüktür.", en: "At the bottom the skater moves on a circular path, which requires a net force towards the centre (upwards). The normal force must exceed the weight by the centripetal force m·v²/R, so N = m·g + m·v²/R, which is greater than the weight.", de: "Unten bewegt sich die Skaterin auf einer Kreisbahn, wofür eine Nettokraft zum Mittelpunkt (nach oben) nötig ist. Die Normalkraft muss das Gewicht um die Zentripetalkraft m·v²/R übertreffen, also N = m·g + m·v²/R, größer als das Gewicht." },
            rubric: [
              { points: 1, text: { tr: "Çembersel harekette merkeze doğru net kuvvet gerektiğini belirtir.", en: "States that circular motion requires a net force towards the centre.", de: "Gibt an, dass eine Kreisbewegung eine Nettokraft zum Mittelpunkt erfordert." } },
              { points: 2, text: { tr: "N = m·g + m·v²/R bağıntısını kurar.", en: "Sets up N = m·g + m·v²/R.", de: "Stellt N = m·g + m·v²/R auf." } },
            ],
          },
        ],
      },
    ],
  });

  // --- Elektrik: evde enerji tasarrufu -------------------------------------------------------
  QB.add({
    id: "maarif-elektrik-tasarruf",
    subject: "fizik",
    topic: "elektrik",
    grade: 10,
    level: 2,
    skills: ["veri", "hesap", "gerekce"],
    vars: {
      P1: { values: [1500, 2000] },
      t1: { values: [2, 3, 4] },
      P2: { values: [100, 150] },
      t2: { values: [4, 5, 6] },
      P3: { values: [2000, 2200] },
      t3: { values: [0.5, 1] },
      P4: { values: [10, 15] },
      t4: { values: [5, 6, 8] },
      e1: "P1 * t1",
      e2: "P2 * t2",
      e3: "P3 * t3",
      e4: "P4 * t4",
      emax: "max(e1, e2, e3, e4)",
      kwh: "P1 * t1 * 30 / 1000",
    },
    where: ["(e1 == emax) + (e2 == emax) + (e3 == emax) + (e4 == emax) == 1"],
    text: {
      tr: "Bir ailenin evindeki bazı elektrikli cihazların güçleri ve günlük ortalama kullanım süreleri tablodaki gibidir.",
      en: "The table shows the power of some appliances in a family's home and their average daily use.",
      de: "Die Tabelle zeigt die Leistung einiger Elektrogeräte im Haushalt einer Familie und ihre durchschnittliche tägliche Nutzungsdauer.",
    },
    figure: (v, f) => {
      const s = f.svg(370, 180);
      const T = (o) => f.t(o);
      s.add(f.table(10, 8, [150, 90, 110], 32, [
        [T({ tr: "Cihaz", en: "Appliance", de: "Gerät" }), T({ tr: "Güç (W)", en: "Power (W)", de: "Leistung (W)" }), T({ tr: "Süre (sa/gün)", en: "Use (h/day)", de: "Dauer (h/Tag)" })],
        [T({ tr: "Elektrikli ısıtıcı", en: "Electric heater", de: "Heizlüfter" }), f.n(v.P1), f.n(v.t1)],
        [T({ tr: "Televizyon", en: "Television", de: "Fernseher" }), f.n(v.P2), f.n(v.t2)],
        [T({ tr: "Çamaşır makinesi", en: "Washing machine", de: "Waschmaschine" }), f.n(v.P3), f.n(v.t3)],
        [T({ tr: "LED lamba", en: "LED lamp", de: "LED-Lampe" }), f.n(v.P4), f.n(v.t4)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number",
        points: 2,
        text: {
          tr: "Elektrikli ısıtıcı 30 günde kaç kWh enerji harcar?",
          en: "How many kWh does the electric heater use in 30 days?",
          de: "Wie viele kWh verbraucht der Heizlüfter in 30 Tagen?",
        },
        answer: "kwh",
        unit: "kWh",
      },
      {
        kind: "select",
        text: {
          tr: "Tabloya göre günde en çok elektrik enerjisi harcayan cihaz hangisidir?",
          en: "According to the table, which appliance uses the most electrical energy per day?",
          de: "Welches Gerät verbraucht laut Tabelle pro Tag die meiste elektrische Energie?",
        },
        options: [
          { tr: "Elektrikli ısıtıcı", en: "Electric heater", de: "Heizlüfter" },
          { tr: "Televizyon", en: "Television", de: "Fernseher" },
          { tr: "Çamaşır makinesi", en: "Washing machine", de: "Waschmaschine" },
          { tr: "LED lamba", en: "LED lamp", de: "LED-Lampe" },
        ],
        answer: "if(e1 == emax, 1, if(e2 == emax, 2, if(e3 == emax, 3, 4)))",
      },
      {
        kind: "text",
        text: {
          tr: "Aileye elektrik tasarrufu için iki öneride bulun. Her önerinin tüketimi neden azalttığını enerji, güç ve süre arasındaki ilişkiyle ve tablodaki verilerle açıkla.",
          en: "Give the family two suggestions for saving electricity. Explain why each suggestion reduces consumption, using the relationship between energy, power and time and the data in the table.",
          de: "Mache der Familie zwei Vorschläge zum Stromsparen. Erkläre mit dem Zusammenhang zwischen Energie, Leistung und Zeit sowie mit den Daten der Tabelle, warum jeder Vorschlag den Verbrauch senkt.",
        },
        model: {
          tr: "Harcanan enerji E = P·t'dir. Örnek öneriler (ikisi yeterli): 1) En çok enerjiyi gücü büyük olan ısıtıcı harcıyor ({=e1/1000} kWh/gün); günlük kullanımını 1 saat azaltmak günde {=P1/1000} kWh tasarruf sağlar. 2) Çamaşır makinesini tam dolu çalıştırıp kullanım sayısını azaltmak süreyi kısaltır. 3) Gücü küçük LED lambalar kullanmak aynı sürede daha az enerji harcar. Gücü veya süreyi azaltan her önlem tüketimi azaltır.",
          en: "Energy used is E = P·t. Sample suggestions (two are enough): 1) The heater, with the highest power, uses the most energy ({=e1/1000} kWh/day); using it 1 hour less per day saves {=P1/1000} kWh daily. 2) Running the washing machine only when full reduces the time it runs. 3) Low-power LED lamps use less energy for the same time. Any measure that lowers the power or the time lowers consumption.",
          de: "Die verbrauchte Energie ist E = P·t. Beispielvorschläge (zwei genügen): 1) Der Heizlüfter mit der größten Leistung verbraucht am meisten ({=e1/1000} kWh/Tag); eine Stunde weniger pro Tag spart täglich {=P1/1000} kWh. 2) Die Waschmaschine nur voll beladen laufen lassen verkürzt die Laufzeit. 3) LED-Lampen mit kleiner Leistung verbrauchen in derselben Zeit weniger Energie. Jede Maßnahme, die Leistung oder Zeit verringert, senkt den Verbrauch.",
        },
        rubric: [
          { points: 1, text: { tr: "Uygulanabilir birinci öneriyi yazar.", en: "Gives a first practical suggestion.", de: "Nennt einen ersten umsetzbaren Vorschlag." } },
          { points: 1, text: { tr: "Uygulanabilir ikinci öneriyi yazar.", en: "Gives a second practical suggestion.", de: "Nennt einen zweiten umsetzbaren Vorschlag." } },
          { points: 1, text: { tr: "Önerileri E = P·t ilişkisiyle (gücü veya süreyi azaltma) gerekçelendirir.", en: "Justifies the suggestions with E = P·t (reducing power or time).", de: "Begründet die Vorschläge mit E = P·t (Leistung oder Zeit verringern)." } },
          { points: 1, text: { tr: "Gerekçesinde tablodaki verileri kullanır.", en: "Uses data from the table in the justification.", de: "Verwendet in der Begründung Daten aus der Tabelle." } },
        ],
      },
    ],
    // Kurgular: farklı mekânda cihaz tablosu; enerji (kWh), en çok tüketen cihaz, tasarruf önerisi.
    scenarios: (() => {
      const N = (tr, en, de) => ({ tr, en, de });
      const mk = (o) => ({
        vars: {
          P1: { values: o.P[0] }, t1: { values: o.t[0] }, P2: { values: o.P[1] }, t2: { values: o.t[1] },
          P3: { values: o.P[2] }, t3: { values: o.t[2] }, P4: { values: o.P[3] }, t4: { values: o.t[3] }, D: o.D,
          e1: "P1 * t1", e2: "P2 * t2", e3: "P3 * t3", e4: "P4 * t4", emax: "max(e1, e2, e3, e4)", kwh: "P1 * t1 * D / 1000",
        },
        where: ["(e1 == emax) + (e2 == emax) + (e3 == emax) + (e4 == emax) == 1"],
        text: o.text,
        figure: (v, f) => {
          const s = f.svg(370, 180);
          s.add(f.table(10, 8, [150, 90, 110], 32, [
            [f.t(N("Cihaz", "Appliance", "Gerät")), f.t(N("Güç (W)", "Power (W)", "Leistung (W)")), f.t(N("Süre (sa/gün)", "Use (h/day)", "Dauer (h/Tag)"))],
            ...o.dev.map((d, i) => [f.t(d), f.n(v["P" + (i + 1)]), f.n(v["t" + (i + 1)])]),
          ]));
          return s;
        },
        parts: [
          {
            text: N(o.dev[0].tr + " " + o.D + " günde kaç kWh enerji harcar?", "How many kWh does the " + o.dev[0].en.toLowerCase() + " use in " + o.D + " days?", "Wie viele kWh verbraucht das Gerät „" + o.dev[0].de + "“ in " + o.D + " Tagen?"),
            solution: N("E = P · t. Günlük: {=P1/1000} kW · {t1} sa = {=e1/1000} kWh. {D} günde: {=e1/1000} · {D} = {kwh} kWh.", "E = P · t. Per day: {=P1/1000} kW · {t1} h = {=e1/1000} kWh. In {D} days: {=e1/1000} · {D} = {kwh} kWh.", "E = P · t. Pro Tag: {=P1/1000} kW · {t1} h = {=e1/1000} kWh. In {D} Tagen: {=e1/1000} · {D} = {kwh} kWh."),
          },
          {
            options: o.dev,
            solution: N("Günlük enerji E = P · t: " + o.dev.map((d, i) => d.tr + " {=e" + (i + 1) + "/1000} kWh").join(", ") + ". En büyüğü {=emax/1000} kWh'tir; belirleyici olan güç × süredir.", "Daily energy E = P · t: " + o.dev.map((d, i) => d.en + " {=e" + (i + 1) + "/1000} kWh").join(", ") + ". The largest is {=emax/1000} kWh; power × time decides.", "Tägliche Energie E = P · t: " + o.dev.map((d, i) => d.de + " {=e" + (i + 1) + "/1000} kWh").join(", ") + ". Am größten: {=emax/1000} kWh; entscheidend ist Leistung × Zeit."),
          },
          { text: o.q, model: o.model },
        ],
      });
      return [
        {}, // 1: aile evi (ana şablon)
        mk({ // 2: okul sınıfı, 22 iş günü
          D: 22, P: [[300, 400], [150, 200], [800, 1000], [20, 40]], t: [[5, 6, 7], [3, 4, 5], [0.5, 1], [6, 8]],
          dev: [N("Akıllı tahta", "Smart board", "Smartboard"), N("Projeksiyon", "Projector", "Projektor"), N("Su sebili", "Water dispenser", "Wasserspender"), N("Aydınlatma (LED)", "Lighting (LED)", "Beleuchtung (LED)")],
          text: N("Bir okulun bir sınıfındaki elektrikli cihazların güçleri ve okul günlerindeki ortalama kullanım süreleri tablodaki gibidir. Ay boyunca 22 gün ders yapılmaktadır.", "The table shows the power of the electrical devices in a school classroom and their average use on school days. There are 22 school days in the month.", "Die Tabelle zeigt die Leistung der Elektrogeräte in einem Klassenzimmer und ihre durchschnittliche Nutzung an Schultagen. Im Monat gibt es 22 Schultage."),
          q: N("Sınıf başkanı olarak okul yönetimine elektrik tasarrufu için iki öneri yaz. Her önerinin tüketimi neden azalttığını E = P · t ilişkisiyle ve tablodaki verilerle açıkla.", "As class representative, write two suggestions for saving electricity to the school management. Explain why each reduces consumption using E = P · t and the data in the table.", "Schreibe als Klassensprecher der Schulleitung zwei Vorschläge zum Stromsparen. Erkläre mit E = P · t und den Daten der Tabelle, warum jeder den Verbrauch senkt."),
          model: N("E = P · t. Örnek öneriler: 1) Akıllı tahta günde {=e1/1000} kWh harcıyor; teneffüslerde ve boş derslerde kapatılırsa süresi kısalır, enerji azalır. 2) Projeksiyon kullanılmadığında bekleme modunda bırakılmamalı; çalışma süresi azalınca enerji azalır. 3) Gün ışığı yeterliyken lambalar kapatılabilir. Gücü ya da süreyi azaltan her önlem tüketimi azaltır.", "E = P · t. Sample suggestions: 1) The smart board uses {=e1/1000} kWh a day; switching it off during breaks and free lessons shortens its running time and reduces energy. 2) Do not leave the projector on standby when not in use; less running time means less energy. 3) Switch the lights off when daylight is enough. Any measure that lowers power or time lowers consumption.", "E = P · t. Beispielvorschläge: 1) Das Smartboard verbraucht {=e1/1000} kWh pro Tag; in Pausen und Freistunden ausschalten verkürzt die Laufzeit und spart Energie. 2) Den Projektor nicht im Standby lassen; weniger Laufzeit heißt weniger Energie. 3) Bei genug Tageslicht das Licht ausschalten. Jede Maßnahme, die Leistung oder Zeit verringert, senkt den Verbrauch."),
        }),
        mk({ // 3: kafe, 30 gün
          D: 30, P: [[1200, 1500], [300, 400], [80, 100], [500, 600]], t: [[4, 5, 6], [24], [10, 12], [2, 3]],
          dev: [N("Espresso makinesi", "Espresso machine", "Espressomaschine"), N("Vitrin buzdolabı", "Display fridge", "Vitrinenkühlschrank"), N("Müzik sistemi", "Music system", "Musikanlage"), N("Tost makinesi", "Toaster", "Sandwichtoaster")],
          text: N("Bir kafede kullanılan bazı elektrikli cihazların güçleri ve günlük ortalama çalışma süreleri tablodaki gibidir. Kafe ayda 30 gün açıktır.", "The table shows the power of some electrical devices used in a café and their average daily running time. The café is open 30 days a month.", "Die Tabelle zeigt die Leistung einiger Elektrogeräte in einem Café und ihre durchschnittliche tägliche Laufzeit. Das Café ist 30 Tage im Monat geöffnet."),
          q: N("Kafe sahibine elektrik faturasını düşürmek için iki öneri yaz. Önerilerinin tüketimi neden azalttığını enerji, güç ve süre ilişkisiyle ve tablodaki verilerle açıkla.", "Write two suggestions to the café owner for lowering the electricity bill. Explain why they reduce consumption using the relationship between energy, power and time and the data in the table.", "Schreibe dem Cafébesitzer zwei Vorschläge, um die Stromrechnung zu senken. Erkläre mit dem Zusammenhang zwischen Energie, Leistung und Zeit und den Tabellendaten, warum sie den Verbrauch senken."),
          model: N("E = P · t. Örnek öneriler: 1) Vitrin buzdolabı günde 24 saat çalıştığı için gücü küçük olsa da günde {=e2/1000} kWh harcıyor; kapağının açık kalmaması ve enerji verimli model seçmek gücü/süreyi azaltır. 2) Espresso makinesi müşteri olmayan saatlerde kapatılırsa süresi kısalır. 3) Müzik sistemi kapanış öncesi kapatılabilir. Gücü ya da süreyi azaltan her önlem tüketimi azaltır.", "E = P · t. Sample suggestions: 1) The display fridge runs 24 hours a day, so although its power is small it uses {=e2/1000} kWh a day; keeping the door shut and choosing an efficient model lowers power/time. 2) Switching the espresso machine off in quiet hours shortens its running time. 3) Turn the music system off before closing. Any measure that lowers power or time lowers consumption.", "E = P · t. Beispielvorschläge: 1) Der Vitrinenkühlschrank läuft 24 Stunden; trotz kleiner Leistung verbraucht er {=e2/1000} kWh pro Tag; geschlossene Tür und ein sparsames Modell senken Leistung/Zeit. 2) Die Espressomaschine in ruhigen Stunden ausschalten verkürzt die Laufzeit. 3) Die Musikanlage vor Ladenschluss ausschalten. Jede Maßnahme, die Leistung oder Zeit verringert, senkt den Verbrauch."),
        }),
        mk({ // 4: öğrenci yurdu odası, 30 gün
          D: 30, P: [[1800, 2000], [60, 90], [1000, 1200], [5, 10]], t: [[0.25, 0.5], [6, 8, 10], [1, 2], [3, 4]],
          dev: [N("Saç kurutma makinesi", "Hair dryer", "Haartrockner"), N("Dizüstü bilgisayar", "Laptop", "Laptop"), N("Elektrikli soba", "Electric heater", "Heizlüfter"), N("Telefon şarjı", "Phone charger", "Handyladegerät")],
          text: N("Bir öğrenci yurdu odasında kullanılan cihazların güçleri ve günlük ortalama kullanım süreleri tablodaki gibidir.", "The table shows the power of the devices used in a student dormitory room and their average daily use.", "Die Tabelle zeigt die Leistung der Geräte in einem Wohnheimzimmer und ihre durchschnittliche tägliche Nutzung."),
          q: N("Oda arkadaşına elektrik tasarrufu için iki öneri yaz. Önerilerinin neden etkili olduğunu E = P · t ilişkisiyle ve tablodaki verilerle açıkla.", "Write two electricity-saving suggestions for your roommate. Explain why they work using E = P · t and the data in the table.", "Schreibe deinem Mitbewohner zwei Vorschläge zum Stromsparen. Erkläre mit E = P · t und den Tabellendaten, warum sie wirken."),
          model: N("E = P · t. Örnek öneriler: 1) Elektrikli sobanın gücü büyük olduğundan günde {=e3/1000} kWh harcıyor; pencere yalıtımı ve kalın giysiyle kullanım süresi azaltılabilir. 2) Saç kurutma makinesinin gücü büyük olsa da süresi kısa; düşük kademede ya da havlu ile ön kurutma yaparak süre kısaltılabilir. 3) Bilgisayarın ekran parlaklığını azaltmak gücü düşürür. Gücü ya da süreyi azaltan her önlem tüketimi azaltır.", "E = P · t. Sample suggestions: 1) The electric heater has a large power and uses {=e3/1000} kWh a day; better window insulation and warmer clothes reduce its running time. 2) The hair dryer is powerful but used briefly; towel-drying first or a lower setting shortens the time. 3) Lowering the laptop's screen brightness reduces its power. Any measure that lowers power or time lowers consumption.", "E = P · t. Beispielvorschläge: 1) Der Heizlüfter hat eine große Leistung und verbraucht {=e3/1000} kWh pro Tag; bessere Fensterdichtung und wärmere Kleidung verkürzen die Laufzeit. 2) Der Haartrockner ist stark, läuft aber kurz; Vortrocknen mit dem Handtuch oder eine niedrige Stufe verkürzen die Zeit. 3) Geringere Bildschirmhelligkeit senkt die Leistung des Laptops. Jede Maßnahme, die Leistung oder Zeit verringert, senkt den Verbrauch."),
        }),
        mk({ // 5: berber dükkânı, 26 gün
          D: 26, P: [[2000, 2400], [1500, 1800], [100, 150], [40, 60]], t: [[2, 3], [1, 2], [6, 8], [8, 10]],
          dev: [N("Elektrikli şofben", "Electric water heater", "Durchlauferhitzer"), N("Fön makinesi", "Blow dryer", "Föhn"), N("Klimanın fanı", "Air-con fan", "Klimagebläse"), N("Tabela ışığı", "Shop sign light", "Ladenschild-Licht")],
          text: N("Bir berber dükkânındaki bazı elektrikli cihazların güçleri ve günlük ortalama kullanım süreleri tablodaki gibidir. Dükkân ayda 26 gün açıktır.", "The table shows the power of some electrical devices in a barber's shop and their average daily use. The shop is open 26 days a month.", "Die Tabelle zeigt die Leistung einiger Elektrogeräte in einem Friseurladen und ihre durchschnittliche tägliche Nutzung. Der Laden ist 26 Tage im Monat geöffnet."),
          q: N("Dükkân sahibine elektrik tasarrufu için iki öneri yaz. Her önerinin tüketimi neden azalttığını enerji, güç ve süre ilişkisiyle ve tablodaki verilerle açıkla.", "Write two electricity-saving suggestions for the shop owner. Explain why each reduces consumption using the relationship between energy, power and time and the data in the table.", "Schreibe dem Ladenbesitzer zwei Vorschläge zum Stromsparen. Erkläre mit dem Zusammenhang zwischen Energie, Leistung und Zeit und den Tabellendaten, warum jeder den Verbrauch senkt."),
          model: N("E = P · t. Örnek öneriler: 1) Şofben günde {=e1/1000} kWh ile en çok harcayan cihazlardan; termostatı düşürmek ve yalnız gerektiğinde açmak süreyi kısaltır. 2) Tabela ışığı kapanıştan sonra zaman ayarlı prizle kapatılırsa süre azalır. 3) Fön makinesinde düşük ısı kademesi gücü azaltır. Gücü ya da süreyi azaltan her önlem tüketimi azaltır.", "E = P · t. Sample suggestions: 1) The water heater is among the largest users at {=e1/1000} kWh a day; a lower thermostat setting and switching on only when needed shorten its running time. 2) A timer switching the sign light off after closing reduces its time. 3) A lower heat setting on the blow dryer lowers its power. Any measure that lowers power or time lowers consumption.", "E = P · t. Beispielvorschläge: 1) Der Durchlauferhitzer gehört mit {=e1/1000} kWh pro Tag zu den größten Verbrauchern; niedrigere Temperatur und nur bei Bedarf einschalten verkürzen die Laufzeit. 2) Eine Zeitschaltuhr für das Ladenschild nach Ladenschluss verkürzt die Zeit. 3) Eine niedrigere Heizstufe am Föhn senkt die Leistung. Jede Maßnahme, die Leistung oder Zeit verringert, senkt den Verbrauch."),
        }),
      ];
    })(),
  });

  // --- Fizik bilimi ve ölçme: sarkaç periyodu --------------------------------------------------
  QB.add({
    id: "maarif-bilim-sarkac",
    subject: "fizik",
    topic: "bilim",
    grade: 9,
    level: 2,
    skills: ["deney", "veri", "hesap"],
    vars: {
      T: { values: [1.2, 1.4, 1.6, 1.8, 2] },
      e1: { values: [-0.3, -0.2, -0.1] },
      e2: { values: [0.1, 0.2, 0.3] },
      e3: "-(e1 + e2)",
      s1: "10 * T + e1",
      s2: "10 * T + e2",
      s3: "10 * T + e3",
    },
    where: "e3 != 0",
    text: {
      tr: "Bir öğrenci, basit bir sarkacın periyodunu bulmak için sarkacın <b>10 tam salınımının</b> süresini kronometreyle üç kez ölçüyor. Ölçümler tablodaki gibidir.",
      en: "To find the period of a simple pendulum, a student uses a stopwatch to time <b>10 complete swings</b> three times. The measurements are shown in the table.",
      de: "Um die Periodendauer eines Fadenpendels zu bestimmen, misst eine Schülerin dreimal mit der Stoppuhr die Zeit für <b>10 vollständige Schwingungen</b>. Die Messwerte stehen in der Tabelle.",
    },
    figure: (v, f) => {
      const s = f.svg(360, 82);
      s.add(f.table(10, 8, [140, 70, 70, 70], 32, [
        [f.t({ tr: "Ölçüm", en: "Trial", de: "Messung" }), "1", "2", "3"],
        [f.t({ tr: "10 salınım (s)", en: "10 swings (s)", de: "10 Schwingungen (s)" }), f.n(v.s1, 1), f.n(v.s2, 1), f.n(v.s3, 1)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number",
        points: 2,
        text: {
          tr: "Ölçümlere göre sarkacın periyodu kaç saniyedir?",
          en: "Based on the measurements, what is the period of the pendulum in seconds?",
          de: "Wie groß ist nach den Messungen die Periodendauer des Pendels in Sekunden?",
        },
        answer: "T",
        decimals: 2,
        unit: "s",
      },
      {
        kind: "text",
        text: {
          tr: "Öğrenci neden tek bir salınım yerine 10 salınımın süresini ölçmüştür?",
          en: "Why did the student time 10 swings instead of a single swing?",
          de: "Warum hat die Schülerin die Zeit für 10 Schwingungen statt für eine einzige gemessen?",
        },
        model: {
          tr: "Kronometreyi başlatıp durdururken tepki süresinden kaynaklanan bir hata oluşur ve bu hata her ölçümde yaklaşık aynı büyüklüktedir. 10 salınımın süresi ölçülüp 10'a bölündüğünde bu hata periyoda yalnızca onda biri kadar yansır; böylece bağıl hata küçülür ve sonuç daha güvenilir olur.",
          en: "Starting and stopping the stopwatch introduces a reaction-time error of roughly the same size in every measurement. When the time for 10 swings is divided by 10, this error affects the period only one tenth as much, so the relative error is smaller and the result more reliable.",
          de: "Beim Starten und Stoppen der Stoppuhr entsteht durch die Reaktionszeit ein Fehler, der bei jeder Messung etwa gleich groß ist. Wird die Zeit für 10 Schwingungen durch 10 geteilt, wirkt sich dieser Fehler nur zu einem Zehntel auf die Periodendauer aus; der relative Fehler wird kleiner und das Ergebnis zuverlässiger.",
        },
        rubric: [
          { points: 1, text: { tr: "Kronometreyle ölçümde tepki süresinden kaynaklanan bir hata olduğunu belirtir.", en: "States that timing with a stopwatch has a reaction-time error.", de: "Gibt an, dass beim Messen mit der Stoppuhr ein Reaktionszeitfehler entsteht." } },
          { points: 1, text: { tr: "Toplam süre 10'a bölününce bu hatanın periyot üzerindeki etkisinin küçüldüğünü açıklar.", en: "Explains that dividing the total time by 10 makes this error's effect on the period smaller.", de: "Erklärt, dass sich der Fehler durch Teilen der Gesamtzeit durch 10 weniger auf die Periodendauer auswirkt." } },
        ],
      },
      {
        kind: "text",
        text: {
          tr: "Ölçümün üç kez tekrarlanmasının amacı nedir?",
          en: "What is the purpose of repeating the measurement three times?",
          de: "Welchen Zweck hat es, die Messung dreimal zu wiederholen?",
        },
        model: {
          tr: "Her ölçümde rastgele hatalar oluşur. Ölçümü tekrarlayıp ortalamasını almak bu rastgele hataların etkisini azaltır. Ölçümler arasındaki fark ({=max(s1,s2,s3)-min(s1,s2,s3):1} s) da ölçümün belirsizliği hakkında bilgi verir.",
          en: "Every measurement contains random errors. Repeating the measurement and taking the mean reduces the effect of these random errors. The spread between the measurements ({=max(s1,s2,s3)-min(s1,s2,s3):1} s) also tells us about the uncertainty.",
          de: "Jede Messung enthält zufällige Fehler. Durch Wiederholen und Mittelwertbildung wird ihr Einfluss verringert. Die Streuung der Messwerte ({=max(s1,s2,s3)-min(s1,s2,s3):1} s) gibt außerdem Auskunft über die Messunsicherheit.",
        },
        rubric: [
          { points: 1, text: { tr: "Tekrarlanan ölçümlerin ortalamasının rastgele hataların etkisini azalttığını belirtir.", en: "States that averaging repeated measurements reduces the effect of random errors.", de: "Gibt an, dass der Mittelwert wiederholter Messungen zufällige Fehler verringert." } },
          { points: 1, text: { tr: "Ölçümler arasındaki farkın belirsizliği (güvenilirliği) gösterdiğini belirtir.", en: "States that the spread between measurements indicates the uncertainty (reliability).", de: "Gibt an, dass die Streuung der Messwerte die Unsicherheit (Zuverlässigkeit) zeigt." } },
        ],
      },
    ],
    // Kurgular: 1 basit sarkaç (10 salınım), 2 düşey yaylı kütle (20 titreşim), 3 park salıncağı (5 gidiş-geliş), 4 sarkaçta frekans (ters soru), 5 hava rayında yaylı araba (15 gidiş-geliş)
    scenarios: (() => {
      const T3 = (tr, en, de) => ({ tr, en, de });
      const mk = (N, Tv, sahne, hdr, ctx, q0, why, extra) => {
        const part0 = Object.assign({ text: q0 }, extra || {});
        return {
          vars: {
            N: { values: [N] }, T: { values: Tv }, e1: { values: [-0.3, -0.2, -0.1] }, e2: { values: [0.1, 0.2, 0.3] }, e3: "-(e1 + e2)",
            f: "1 / T", s1: "N * T + e1", s2: "N * T + e2", s3: "N * T + e3",
          },
          text: ctx,
          figure: (v, f) => {
            const s = f.svg(360, 186);
            s.add(sahne(v, f));
            s.add(f.table(10, 108, [140, 70, 70, 70], 32, [
              [f.t({ tr: "Ölçüm", en: "Trial", de: "Messung" }), "1", "2", "3"],
              [f.t(hdr(v)), f.n(v.s1, 1), f.n(v.s2, 1), f.n(v.s3, 1)],
            ]));
            return s;
          },
          parts: [part0, {
            text: why,
            model: T3("Kronometreyi başlatıp durdururken tepki süresinden kaynaklanan bir hata oluşur ve bu hata her ölçümde yaklaşık aynı büyüklüktedir. Toplam süre salınım sayısına ({N}) bölününce bu hata periyoda yalnızca {N} kat küçülerek yansır; böylece bağıl hata küçülür ve sonuç daha güvenilir olur.",
              "Starting and stopping the stopwatch introduces a reaction-time error of roughly the same size in every measurement. When the total time is divided by the number of oscillations ({N}), this error affects the period only {N} times less, so the relative error is smaller and the result more reliable.",
              "Beim Starten und Stoppen der Stoppuhr entsteht durch die Reaktionszeit ein Fehler, der bei jeder Messung etwa gleich groß ist. Wird die Gesamtzeit durch die Schwingungszahl ({N}) geteilt, wirkt sich dieser Fehler nur {N}-mal schwächer auf die Periodendauer aus; der relative Fehler wird kleiner und das Ergebnis zuverlässiger."),
            rubric: [
              { points: 1, text: T3("Kronometreyle ölçümde tepki süresinden kaynaklanan bir hata olduğunu belirtir.", "States that timing with a stopwatch has a reaction-time error.", "Gibt an, dass beim Messen mit der Stoppuhr ein Reaktionszeitfehler entsteht.") },
              { points: 1, text: T3("Toplam süre salınım sayısına bölününce bu hatanın periyot üzerindeki etkisinin küçüldüğünü açıklar.", "Explains that dividing the total time by the number of oscillations makes this error's effect on the period smaller.", "Erklärt, dass sich der Fehler durch Teilen der Gesamtzeit durch die Schwingungszahl weniger auf die Periodendauer auswirkt.") },
            ],
          }, {}],
        };
      };
      const sol0 = (T) => T3("Üç ölçümün ortalaması: ({s1:1} + {s2:1} + {s3:1}) / 3 = {=(s1+s2+s3)/3:2} s. Bu süre {N} salınıma aittir; periyot T = {=(s1+s2+s3)/3:2} / {N} = {T:2} s." + T.tr,
        "Mean of the three trials: ({s1:1} + {s2:1} + {s3:1}) / 3 = {=(s1+s2+s3)/3:2} s. This is for {N} oscillations, so the period is T = {=(s1+s2+s3)/3:2} / {N} = {T:2} s." + T.en,
        "Mittelwert der drei Messungen: ({s1:1} + {s2:1} + {s3:1}) / 3 = {=(s1+s2+s3)/3:2} s. Das gilt für {N} Schwingungen, also T = {=(s1+s2+s3)/3:2} / {N} = {T:2} s." + T.de);
      const none = { tr: "", en: "", de: "" };
      return [
        {},
        mk(20, [0.4, 0.5, 0.6, 0.8, 1], (v, f) => f.duseyYay({ cx: 180, yT: 6, yc: 66, bw: 34, bh: 30, tur: "weight", ad: "m", yO: 66 }),
          () => ({ tr: "20 titreşim (s)", en: "20 oscillations (s)", de: "20 Schwingungen (s)" }),
          T3("Bir öğrenci, düşey bir yaya asılı kütlenin periyodunu bulmak için kütlenin <b>{N} tam titreşiminin</b> süresini kronometreyle üç kez ölçüyor. Ölçümler tablodaki gibidir.",
            "To find the period of a mass hanging on a vertical spring, a student uses a stopwatch to time <b>{N} complete oscillations</b> of the mass three times. The measurements are shown in the table.",
            "Um die Periodendauer einer an einer senkrechten Feder hängenden Masse zu bestimmen, misst eine Schülerin dreimal mit der Stoppuhr die Zeit für <b>{N} vollständige Schwingungen</b> der Masse. Die Messwerte stehen in der Tabelle."),
          T3("Ölçümlere göre kütlenin titreşim periyodu kaç saniyedir?", "Based on the measurements, what is the oscillation period of the mass in seconds?", "Wie groß ist nach den Messungen die Schwingungsdauer der Masse in Sekunden?"),
          T3("Öğrenci neden tek bir titreşim yerine {N} titreşimin süresini ölçmüştür?", "Why did the student time {N} oscillations instead of a single oscillation?", "Warum hat die Schülerin die Zeit für {N} Schwingungen statt für eine einzige gemessen?"),
          { solution: sol0(none) }),
        mk(5, [2.4, 2.8, 3.2, 3.6, 4], (v, f) => f.salincak({ cx: 180, yT: 8, L: 62, w: 40, aci: 14, ad: "" }),
          () => ({ tr: "5 gidiş-geliş (s)", en: "5 round trips (s)", de: "5 Schwingungen (s)" }),
          T3("Bir öğrenci, parktaki bir salıncağın periyodunu bulmak için salıncağın <b>{N} tam gidiş-gelişinin</b> süresini kronometreyle üç kez ölçüyor. Ölçümler tablodaki gibidir.",
            "To find the period of a playground swing, a student uses a stopwatch to time <b>{N} complete back-and-forth swings</b> three times. The measurements are shown in the table.",
            "Um die Periodendauer einer Spielplatzschaukel zu bestimmen, misst eine Schülerin dreimal mit der Stoppuhr die Zeit für <b>{N} vollständige Hin- und Herschwingungen</b>. Die Messwerte stehen in der Tabelle."),
          T3("Ölçümlere göre salıncağın periyodu kaç saniyedir?", "Based on the measurements, what is the period of the swing in seconds?", "Wie groß ist nach den Messungen die Periodendauer der Schaukel in Sekunden?"),
          T3("Öğrenci neden tek bir gidiş-geliş yerine {N} gidiş-gelişin süresini ölçmüştür?", "Why did the student time {N} back-and-forth swings instead of a single one?", "Warum hat die Schülerin die Zeit für {N} Hin- und Herschwingungen statt für eine einzige gemessen?"),
          { solution: sol0(none) }),
        mk(10, [1.25, 1.6, 2, 2.5, 4], (v, f) => f.sarkac({ px: 180, py: 6, L: 78, aci: 14, r: 8, ad: "m", iki: true }),
          () => ({ tr: "10 salınım (s)", en: "10 swings (s)", de: "10 Schwingungen (s)" }),
          T3("Fizik laboratuvarında ince bir ipe bağlı çelik bir bilye tavandan sallanıyor. Öğrenci bilyenin frekansını hesaplamak için <b>{N} tam gidiş-gelişin</b> süresini üç ayrı denemede kronometreyle kaydediyor. Kayıtlar tablodaki gibidir.",
            "In a physics lab a steel ball on a thin string swings from the ceiling. To work out the frequency of the ball, a student records the time for <b>{N} complete swings</b> in three separate trials with a stopwatch. The records are shown in the table.",
            "Im Physiklabor schwingt eine Stahlkugel an einem dünnen Faden von der Decke. Um die Frequenz der Kugel zu bestimmen, stoppt ein Schüler in drei getrennten Versuchen die Zeit für <b>{N} vollständige Schwingungen</b>. Die Aufzeichnungen stehen in der Tabelle."),
          T3("Ölçümlere göre sarkacın frekansı kaç hertzdir?", "Based on the measurements, what is the frequency of the pendulum in hertz?", "Wie groß ist nach den Messungen die Frequenz des Pendels in Hertz?"),
          T3("Öğrenci, süreyi tek bir gidiş-gelişte değil de {N} gidiş-gelişte ölçmeyi neden seçmiştir?", "Why did the student choose to time {N} swings rather than just one?", "Warum hat der Schüler die Zeit für {N} Schwingungen statt für nur eine gemessen?"),
          { answer: "f", decimals: 3, unit: "Hz",
            solution: T3("Üç ölçümün ortalaması: ({s1:1} + {s2:1} + {s3:1}) / 3 = {=(s1+s2+s3)/3:2} s. Bu süre {N} salınıma aittir; periyot T = {=(s1+s2+s3)/3:2} / {N} = {T:2} s. Frekans f = 1 / T = 1 / {T:2} = {f:3} Hz.",
              "Mean of the three trials: ({s1:1} + {s2:1} + {s3:1}) / 3 = {=(s1+s2+s3)/3:2} s. This is for {N} swings, so the period is T = {=(s1+s2+s3)/3:2} / {N} = {T:2} s. Frequency f = 1 / T = 1 / {T:2} = {f:3} Hz.",
              "Mittelwert der drei Messungen: ({s1:1} + {s2:1} + {s3:1}) / 3 = {=(s1+s2+s3)/3:2} s. Das gilt für {N} Schwingungen, also T = {=(s1+s2+s3)/3:2} / {N} = {T:2} s. Frequenz f = 1 / T = 1 / {T:2} = {f:3} Hz.") }),
        mk(15, [0.6, 0.8, 1, 1.2, 1.5], (v, f) => f.yatayYay({ xW: 24, yZ: 90, xc: 200, bw: 46, bh: 28, tur: "cart", ad: "m", zemin: "plain", xEnd: 340, xO: 200, adO: "" }),
          () => ({ tr: "15 gidiş-geliş (s)", en: "15 round trips (s)", de: "15 Schwingungen (s)" }),
          T3("Bir öğrenci, hava rayı üzerinde yaya bağlı bir arabanın periyodunu bulmak için arabanın <b>{N} tam gidiş-gelişinin</b> süresini kronometreyle üç kez ölçüyor. Ölçümler tablodaki gibidir.",
            "To find the period of a cart attached to a spring on an air track, a student uses a stopwatch to time <b>{N} complete back-and-forth motions</b> of the cart three times. The measurements are shown in the table.",
            "Um die Periodendauer eines an einer Feder befestigten Wagens auf einer Luftkissenbahn zu bestimmen, misst eine Schülerin dreimal mit der Stoppuhr die Zeit für <b>{N} vollständige Hin- und Herbewegungen</b> des Wagens. Die Messwerte stehen in der Tabelle."),
          T3("Ölçümlere göre arabanın periyodu kaç saniyedir?", "Based on the measurements, what is the period of the cart in seconds?", "Wie groß ist nach den Messungen die Periodendauer des Wagens in Sekunden?"),
          T3("Öğrenci neden tek bir gidiş-geliş yerine {N} gidiş-gelişin süresini ölçmüştür?", "Why did the student time {N} back-and-forth motions instead of a single one?", "Warum hat die Schülerin die Zeit für {N} Hin- und Herbewegungen statt für eine einzige gemessen?"),
          { solution: sol0(none) }),
      ];
    })(),
  });
})();
