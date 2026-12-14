// FİZİK · fizik bilimi ve ölçme (9) — aile44 açık uçlu kalıpları (K14 parti 41, issue #87, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile44.js) yeniden hesaplar.
//   olcum-hata : tekrarlı ölçümde ortalama, mutlak ve bağıl hata (5 farklı ölçü aleti)
//   grafik-egim: orantılı iki nicelik, doğrusal grafik; eğim, okuma, ters okuma (5 farklı fiziksel ilişki)
// Birim her kurguda farklı olduğundan sayısal bölümlerde birim metinde söylenir (unit boş).
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const r2 = (x) => Math.round(x * 100) / 100;

  // ---- şekil: ölçü aleti (sol) + 4 okumalık tablo (sağ) ----
  // o: {alet: (s) => void (soldaki çizimi ekler), baslik (tablo sütun başlığı)}
  function olcumFig(f, v, o) {
    const s = f.svg(340, 170);
    o.alet(s);
    const oku = [v.x0 + v.d2, v.x0 - v.d1, v.x0 + v.d1, v.x0 - v.d2].map(r2);
    s.add(f.table(170, 20, [34, 110], 24, [["#", o.baslik], ...oku.map((x, i) => [String(i + 1), f.n(x)])]));
    return s;
  }

  // ======================= olcum-hata =======================
  {
    QB.add({
      id: "yazili-bilim-tekrarli-olcum-hata", subject: "fizik", topic: "bilim", grade: 9, level: 2,
      aile: "bilim-olcum-hata", type: "yazili", outcome: "FİZ.9.1.4",
      parts: [
        { kind: "number", points: 1, unit: "", answer: "x0", decimals: 2,
          text: K5(["Dört ölçümün ortalaması kaç s'dir?", "Dört ölçümün ortalaması kaç cm'dir?", "Dört ölçümün ortalaması kaç g'dır?", "Dört ölçümün ortalaması kaç N'dur?", "Dört ölçümün ortalaması kaç cm³'tür?"],
            ["What is the mean of the four measurements, in s?", "What is the mean of the four measurements, in cm?", "What is the mean of the four measurements, in g?", "What is the mean of the four measurements, in N?", "What is the mean of the four measurements, in cm³?"],
            ["Wie groß ist der Mittelwert der vier Messungen, in s?", "Wie groß ist der Mittelwert der vier Messungen, in cm?", "Wie groß ist der Mittelwert der vier Messungen, in g?", "Wie groß ist der Mittelwert der vier Messungen, in N?", "Wie groß ist der Mittelwert der vier Messungen, in cm³?"]),
          solution: L3("Ortalama = (toplam) / 4 = {=x0+d2:2} + {=x0-d1:2} + {=x0+d1:2} + {=x0-d2:2} toplamının dörtte biri = {x0}.", "Mean = sum / 4 = one quarter of ({=x0+d2:2} + {=x0-d1:2} + {=x0+d1:2} + {=x0-d2:2}) = {x0}.", "Mittelwert = Summe / 4 = ein Viertel von ({=x0+d2:2} + {=x0-d1:2} + {=x0+d1:2} + {=x0-d2:2}) = {x0}.") },
        { kind: "number", points: 2, unit: "", answer: "d1", decimals: 2,
          partial: [{ points: 1, text: L3("Her ölçümün ortalamadan sapmasını hesaplar.", "Calculates the deviation of each measurement from the mean.", "Berechnet die Abweichung jeder Messung vom Mittelwert.") }],
          text: L3("Ölçümlerin ortalamadan en büyük mutlak sapması (mutlak hata) kaçtır? (Ölçümle aynı birimde yazınız.)", "What is the largest absolute deviation of the measurements from the mean (absolute error)? (Write it in the unit of the measurement.)", "Wie groß ist die größte absolute Abweichung der Messungen vom Mittelwert (absoluter Fehler)? (In der Einheit der Messung angeben.)"),
          solution: L3("Sapmalar: |{=x0+d2:2} − {x0}| = {d2}, |{=x0-d1:2} − {x0}| = {d1}, |{=x0+d1:2} − {x0}| = {d1}, |{=x0-d2:2} − {x0}| = {d2}. En büyüğü {d1}.", "Deviations: |{=x0+d2:2} − {x0}| = {d2}, |{=x0-d1:2} − {x0}| = {d1}, |{=x0+d1:2} − {x0}| = {d1}, |{=x0-d2:2} − {x0}| = {d2}. The largest is {d1}.", "Abweichungen: |{=x0+d2:2} − {x0}| = {d2}, |{=x0-d1:2} − {x0}| = {d1}, |{=x0+d1:2} − {x0}| = {d1}, |{=x0-d2:2} − {x0}| = {d2}. Die größte ist {d1}.") },
        { kind: "number", points: 3, unit: "%", answer: "bag", decimals: 2,
          partial: [{ points: 1, text: L3("Bağıl hatanın mutlak hata / ortalama olduğunu yazar.", "Writes that relative error = absolute error / mean.", "Schreibt, dass der relative Fehler = absoluter Fehler / Mittelwert ist.") }, { points: 1, text: L3("Oranı yüzdeye çevirir (·100).", "Converts the ratio to percent (· 100).", "Rechnet das Verhältnis in Prozent um (· 100).") }],
          text: L3("Ölçümün bağıl hatası yüzde kaçtır?", "What is the relative error of the measurement, in percent?", "Wie groß ist der relative Fehler der Messung in Prozent?"),
          solution: L3("Bağıl hata = mutlak hata / ortalama · 100 = {d1} / {x0} · 100 = %{bag}.", "Relative error = absolute error / mean · 100 = {d1} / {x0} · 100 = {bag} %.", "Relativer Fehler = absoluter Fehler / Mittelwert · 100 = {d1} / {x0} · 100 = {bag} %.") },
        { kind: "text", points: 2,
          text: L3("Ölçümlerin birbirinden farklı çıkmasının iki olası nedenini ve sonucu daha güvenilir yapmak için yapılabilecek bir işlemi yazınız.", "Write two possible reasons why the measurements differ from each other, and one thing that can be done to make the result more reliable.", "Nennen Sie zwei mögliche Gründe, warum die Messungen voneinander abweichen, und eine Maßnahme, die das Ergebnis zuverlässiger macht."),
          model: L3("Nedenler: okuma ve tepki süresi gibi kişisel hatalar, aletin duyarlılığının sınırlı olması, ortam koşullarındaki küçük değişimler. Daha güvenilir sonuç için ölçümü daha çok tekrarlayıp ortalama almak ya da daha duyarlı bir alet kullanmak gerekir.", "Reasons: personal errors such as reading or reaction time, the limited precision of the instrument, small changes in the environment. For a more reliable result, repeat the measurement more often and take the mean, or use a more precise instrument.", "Gründe: persönliche Fehler wie Ablese- oder Reaktionszeit, begrenzte Genauigkeit des Geräts, kleine Änderungen der Umgebung. Für ein zuverlässigeres Ergebnis die Messung öfter wiederholen und mitteln oder ein genaueres Gerät verwenden."),
          rubric: [
            { points: 1, text: L3("Ölçüm farkları için en az iki makul neden yazar.", "Gives at least two reasonable reasons for the differences.", "Nennt mindestens zwei sinnvolle Gründe für die Abweichungen.") },
            { points: 1, text: L3("Ölçümü tekrarlayıp ortalama almak ya da daha duyarlı alet kullanmak gibi uygun bir önlem yazar.", "Gives a suitable measure such as repeating and averaging or using a more precise instrument.", "Nennt eine passende Maßnahme wie Wiederholen und Mitteln oder ein genaueres Gerät.") },
          ] },
      ],
      scenarios: [
        { // k1 sarkaç, 10 salınım süresi, kronometre
          vars: { x0: { values: [14.2, 15.0, 16.4, 17.2] }, d1: { values: [0.4, 0.6] }, d2: { values: [0.1, 0.2] }, bag: "100 * d1 / x0" }, where: ["d2 < d1"],
          figure: (v, f) => olcumFig(f, v, { baslik: FC(f, "10 salınım (s)", "10 swings (s)", "10 Schw. (s)"), alet: (s) => s.add(f.askiIpi(80, 10, 100, 40), f.circle(80, 118, 18, "obj"), f.text(80, 150, FC(f, "sarkaç", "pendulum", "Pendel"), { cls: "mut" })) }),
          text: X((w) => w("Bir öğrenci, bir sarkacın 10 tam salınım süresini kronometreyle dört kez ölçüyor; sonuçlar tabloda (s cinsinden) verilmiştir.", "A student measures the time for 10 complete swings of a pendulum four times with a stopwatch; the results (in s) are in the table.", "Ein Schüler misst viermal mit der Stoppuhr die Zeit für 10 volle Schwingungen eines Pendels; die Ergebnisse (in s) stehen in der Tabelle.")),
        },
        { // k2 kalem boyu, cetvel
          vars: { x0: { values: [14.8, 15.6, 16.2, 17.4] }, d1: { values: [0.3, 0.4] }, d2: { values: [0.1, 0.2] }, bag: "100 * d1 / x0" }, where: ["d2 < d1"],
          figure: (v, f) => olcumFig(f, v, { baslik: FC(f, "uzunluk (cm)", "length (cm)", "Länge (cm)"), alet: (s) => s.add(f.cisimSekli(80, 70, 120, 18, "kutuk"), f.dimH(20, 140, 100, "L = ?"), f.text(80, 125, FC(f, "kalem", "pencil", "Bleistift"), { cls: "mut" })) }),
          text: X((w) => w("Bir öğrenci, bir kalemin boyunu milimetre bölmeli cetvelle dört kez ölçüyor; sonuçlar tabloda (cm cinsinden) verilmiştir.", "A student measures the length of a pencil four times with a ruler graduated in millimetres; the results (in cm) are in the table.", "Ein Schüler misst die Länge eines Bleistifts viermal mit einem Lineal mit Millimeterteilung; die Ergebnisse (in cm) stehen in der Tabelle.")),
        },
        { // k3 taş kütlesi, terazi
          vars: { x0: { values: [120.4, 125.2, 130.6, 136.0] }, d1: { values: [0.6, 0.8] }, d2: { values: [0.2, 0.4] }, bag: "100 * d1 / x0" }, where: ["d2 < d1"],
          figure: (v, f) => olcumFig(f, v, { baslik: FC(f, "kütle (g)", "mass (g)", "Masse (g)"), alet: (s) => s.add(f.cisimSekli(70, 78, 40, 32, "tas"), f.terazi(32, 94, 76, "? g")) }),
          text: X((w) => w("Bir öğrenci, bir taşın kütlesini dijital terazide dört kez tartıyor; sonuçlar tabloda (g cinsinden) verilmiştir.", "A student weighs a stone four times on a digital balance; the results (in g) are in the table.", "Ein Schüler wiegt einen Stein viermal auf einer digitalen Waage; die Ergebnisse (in g) stehen in der Tabelle.")),
        },
        { // k4 ağırlık, dinamometre
          vars: { x0: { values: [4.8, 5.2, 5.6, 6.0] }, d1: { values: [0.2, 0.3] }, d2: { values: [0.1] }, bag: "100 * d1 / x0" }, where: ["d2 < d1"],
          figure: (v, f) => olcumFig(f, v, { baslik: FC(f, "kuvvet (N)", "force (N)", "Kraft (N)"), alet: (s) => s.add(f.dinamometre(80, 8, "? N", { uz: 40 }), f.cisimSekli(80, 124, 34, 30, "blok")) }),
          text: X((w) => w("Bir öğrenci, bir bloğun ağırlığını dinamometreyle dört kez ölçüyor; sonuçlar tabloda (N cinsinden) verilmiştir.", "A student measures the weight of a block four times with a spring scale; the results (in N) are in the table.", "Ein Schüler misst das Gewicht eines Klotzes viermal mit einem Kraftmesser; die Ergebnisse (in N) stehen in der Tabelle.")),
        },
        { // k5 sıvı hacmi, dereceli silindir
          vars: { x0: { values: [42, 46, 50, 54] }, d1: { values: [2, 3] }, d2: { values: [1] }, bag: "100 * d1 / x0" }, where: ["d2 < d1"],
          figure: (v, f) => olcumFig(f, v, { baslik: FC(f, "hacim (cm³)", "volume (cm³)", "Volumen (cm³)"), alet: (s) => s.add(f.olcuSilindiri(50, 150, 46, 120, { max: 100, adim: 50, ince: 10, kat: [{ v: v.x0, cls: "liq" }] })) }),
          text: X((w) => w("Bir öğrenci, dereceli silindire koyduğu sıvının hacmini dört farklı okumayla belirliyor; sonuçlar tabloda (cm³ cinsinden) verilmiştir.", "A student determines the volume of a liquid in a graduated cylinder from four different readings; the results (in cm³) are in the table.", "Ein Schüler bestimmt das Volumen einer Flüssigkeit im Messzylinder aus vier verschiedenen Ablesungen; die Ergebnisse (in cm³) stehen in der Tabelle.")),
        },
      ],
    });
  }

  // ---- şekil: orijinden geçen doğrusal grafik + işaretli A noktası ----
  function grafFig(f, v, o) {
    const s = f.svg(340, 190), G = { x: 52, y: 22, w: 200, h: 130, xmax: 10 }, ymax = 10 * v.s * (o.ym || 1), ya = v.s * v.xa;
    s.add(f.graph({ ...G, ymax, xticks: [v.xa], yticks: [ya], xLabelDx: 30, xLabel: o.xe, yLabel: o.ye, pts: [[0, 0], [10, 10 * v.s]], fx: f.n, fy: f.n }));
    s.add(f.dot(G.x + v.xa / 10 * G.w, G.y + G.h - ya / ymax * G.h, 4), f.text(G.x + v.xa / 10 * G.w + 8, G.y + G.h - ya / ymax * G.h - 10, "A", { halo: true, a: "start" }));
    if (o.icon) o.icon(s);
    return s;
  }

  // ======================= grafik-egim =======================
  {
    const UB = (a) => K5(a[0], a[1], a[2]);
    QB.add({
      id: "yazili-bilim-dogrusal-grafik-egim-okuma", subject: "fizik", topic: "bilim", grade: 9, level: 2,
      aile: "bilim-grafik-egim", type: "yazili", outcome: "FİZ.9.1.4",
      parts: [
        { kind: "number", points: 2, unit: "", answer: "s", decimals: 2,
          partial: [{ points: 1, text: L3("Eğimi Δy / Δx olarak yazar.", "Writes the slope as Δy / Δx.", "Schreibt die Steigung als Δy / Δx.") }],
          text: UB([["Doğrunun eğimini N/cm cinsinden bulunuz.", "Doğrunun eğimini m/s cinsinden bulunuz.", "Doğrunun eğimini g/cm³ cinsinden bulunuz.", "Doğrunun eğimini kPa/m cinsinden bulunuz.", "Doğrunun eğimini °C/dk cinsinden bulunuz."],
            ["Find the slope of the line in N/cm.", "Find the slope of the line in m/s.", "Find the slope of the line in g/cm³.", "Find the slope of the line in kPa/m.", "Find the slope of the line in °C/min."],
            ["Bestimmen Sie die Steigung der Geraden in N/cm.", "Bestimmen Sie die Steigung der Geraden in m/s.", "Bestimmen Sie die Steigung der Geraden in g/cm³.", "Bestimmen Sie die Steigung der Geraden in kPa/m.", "Bestimmen Sie die Steigung der Geraden in °C/min."]]),
          solution: L3("A noktası ({xa}; {=s*xa:2}) ve orijin kullanılır: eğim = Δy / Δx = {=s*xa:2} / {xa} = {s}.", "Use point A ({xa}; {=s*xa:2}) and the origin: slope = Δy / Δx = {=s*xa:2} / {xa} = {s}.", "Mit Punkt A ({xa}; {=s*xa:2}) und dem Ursprung: Steigung = Δy / Δx = {=s*xa:2} / {xa} = {s}.") },
        { kind: "number", points: 2, unit: "", answer: "yq", decimals: 2,
          text: UB([["Yatay eksende {xq} cm değerine karşılık gelen kuvvet kaç N'dur?", "Yatay eksende {xq} s değerine karşılık gelen konum kaç m'dir?", "Yatay eksende {xq} cm³ değerine karşılık gelen kütle kaç g'dır?", "Yatay eksende {xq} m değerine karşılık gelen basınç kaç kPa'dır?", "Yatay eksende {xq} dk değerine karşılık gelen sıcaklık artışı kaç °C'dir?"],
            ["What force corresponds to {xq} cm on the horizontal axis, in N?", "What position corresponds to {xq} s on the horizontal axis, in m?", "What mass corresponds to {xq} cm³ on the horizontal axis, in g?", "What pressure corresponds to {xq} m on the horizontal axis, in kPa?", "What temperature rise corresponds to {xq} min on the horizontal axis, in °C?"],
            ["Welche Kraft gehört zu {xq} cm auf der waagerechten Achse, in N?", "Welcher Ort gehört zu {xq} s auf der waagerechten Achse, in m?", "Welche Masse gehört zu {xq} cm³ auf der waagerechten Achse, in g?", "Welcher Druck gehört zu {xq} m auf der waagerechten Achse, in kPa?", "Welcher Temperaturanstieg gehört zu {xq} min auf der waagerechten Achse, in °C?"]]),
          solution: L3("Doğru orijinden geçtiği için y = eğim · x = {s} · {xq} = {yq}.", "The line passes through the origin, so y = slope · x = {s} · {xq} = {yq}.", "Die Gerade geht durch den Ursprung, also y = Steigung · x = {s} · {xq} = {yq}.") },
        { kind: "number", points: 3, unit: "", answer: "xi", decimals: 2,
          partial: [{ points: 1, text: L3("Önce eğimi (y = eğim · x bağıntısını) bulur.", "First finds the slope (the relation y = slope · x).", "Bestimmt zuerst die Steigung (die Beziehung y = Steigung · x).") }, { points: 1, text: L3("Verilen y değerini bağıntıda yerine koyar.", "Substitutes the given y value into the relation.", "Setzt den gegebenen y-Wert in die Beziehung ein.") }],
          text: UB([["Yayı {yt} N'luk kuvvetle çekersek yay kaç cm uzar?", "Cisim {yt} m konumuna kaç s sonra ulaşır?", "Kütlesi {yt} g olan bu maddeden yapılmış parçanın hacmi kaç cm³'tür?", "Basıncın {yt} kPa olduğu yer yüzeyin kaç m altındadır?", "Sıcaklık artışının {yt} °C olması için kaç dk ısıtılmalıdır?"],
            ["How far does the spring stretch under a force of {yt} N, in cm?", "After how many seconds does the object reach the position {yt} m?", "What is the volume, in cm³, of a piece of this material with a mass of {yt} g?", "At what depth, in m, is the pressure {yt} kPa?", "For how many minutes must it be heated for a temperature rise of {yt} °C?"],
            ["Wie weit dehnt sich die Feder bei einer Kraft von {yt} N, in cm?", "Nach wie vielen Sekunden erreicht der Körper den Ort {yt} m?", "Welches Volumen in cm³ hat ein Stück dieses Stoffes mit {yt} g Masse?", "In welcher Tiefe (in m) beträgt der Druck {yt} kPa?", "Wie viele Minuten muss erhitzt werden, damit die Temperatur um {yt} °C steigt?"]]),
          solution: L3("Eğim {s}; y = eğim · x olduğundan x = y / eğim = {yt} / {s} = {xi}.", "Slope {s}; since y = slope · x, x = y / slope = {yt} / {s} = {xi}.", "Steigung {s}; aus y = Steigung · x folgt x = y / Steigung = {yt} / {s} = {xi}.") },
        { kind: "text", points: 2,
          text: L3("Grafikteki doğrunun orijinden geçmesi ve bir doğru olması iki nicelik arasındaki ilişki hakkında ne söyler? Eğimin fiziksel anlamını da yazınız.", "What do the line passing through the origin and being straight tell you about the relation between the two quantities? Also state the physical meaning of the slope.", "Was sagt es über den Zusammenhang der beiden Größen aus, dass die Gerade durch den Ursprung geht und gerade ist? Geben Sie auch die physikalische Bedeutung der Steigung an."),
          model: L3("Doğru orijinden geçtiği için iki nicelik doğru orantılıdır (biri iki katına çıkınca diğeri de iki katına çıkar). Eğim, y niceliğinin x niceliğine oranıdır; x'in bir birim artışına karşılık y'deki değişimi, yani ilişkiyi belirleyen sabiti verir.", "Because the line passes through the origin, the two quantities are directly proportional (when one doubles, the other doubles). The slope is the ratio of y to x; it gives the change in y per unit change in x, i.e. the constant of the relation.", "Weil die Gerade durch den Ursprung geht, sind die Größen direkt proportional (verdoppelt sich die eine, verdoppelt sich die andere). Die Steigung ist das Verhältnis von y zu x; sie gibt die Änderung von y je Einheit von x an, also die Konstante des Zusammenhangs."),
          rubric: [
            { points: 1, text: L3("Doğru orantılı olduklarını belirtir.", "States that they are directly proportional.", "Gibt an, dass sie direkt proportional sind.") },
            { points: 1, text: L3("Eğimin y / x oranı (birim x başına değişim) olduğunu yazar.", "Writes that the slope is the ratio y / x (change per unit x).", "Schreibt, dass die Steigung das Verhältnis y / x (Änderung je Einheit x) ist.") },
          ] },
      ],
      scenarios: [
        { // k1 yay: kuvvet - uzama
          vars: { s: { values: [0.4, 0.5, 0.8, 1.2] }, xa: { values: [3, 4, 5] }, xq: { values: [7, 8] }, xi: { values: [6, 9] }, yq: "s * xq", yt: "s * xi" },
          figure: (v, f) => grafFig(f, v, { xe: "x (cm)", ye: "F (N)", ym: 1, icon: (s) => s.add(f.tavan(284, 324, 14), f.yayCiz(304, 14, 304, 62), f.cisimSekli(304, 76, 26, 22, "blok")) }),
          text: X((w) => w("Bir yaya asılan kuvvet ile yayın uzaması arasındaki ilişki grafikte verilmiştir. Yay, sınırı aşılmadan Hooke yasasına uymaktadır.", "The graph shows the relation between the force hung on a spring and its extension. The spring obeys Hooke's law within its limit.", "Der Graph zeigt den Zusammenhang zwischen der am Federende angehängten Kraft und der Dehnung. Die Feder folgt innerhalb ihrer Grenze dem Hookeschen Gesetz.")),
        },
        { // k2 konum-zaman
          vars: { s: { values: [1.5, 2, 2.5, 3] }, xa: { values: [3, 4, 5] }, xq: { values: [7, 8] }, xi: { values: [6, 9] }, yq: "s * xq", yt: "s * xi" },
          figure: (v, f) => grafFig(f, v, { xe: "t (s)", ye: "x (m)", ym: 1.3, icon: (s) => s.add(f.kosucu(304, 86, ""), f.ground(278, 332, 86)) }),
          text: X((w) => w("Düz bir pistte sabit hızla koşan bir sporcunun konum–zaman grafiği verilmiştir.", "The position–time graph of a runner moving at constant speed along a straight track is given.", "Gegeben ist das Ort-Zeit-Diagramm einer Läuferin, die mit konstanter Geschwindigkeit auf einer geraden Bahn läuft.")),
        },
        { // k3 kütle-hacim
          vars: { s: { values: [0.9, 2.7, 7.8, 8.9] }, xa: { values: [3, 4, 5] }, xq: { values: [7, 8] }, xi: { values: [6, 9] }, yq: "s * xq", yt: "s * xi" },
          figure: (v, f) => grafFig(f, v, { xe: "V (cm³)", ye: "m (g)", ym: 1, icon: (s) => s.add(f.cisimSekli(285, 52, 30, 26, "tas"), f.terazi(272, 66, 26, "? g")) }),
          text: X((w) => w("Aynı maddeden yapılmış değişik boyutlu parçaların kütlesinin hacme göre değişimi grafikte verilmiştir.", "The graph shows how the mass of pieces of different size made of the same material depends on volume.", "Der Graph zeigt, wie die Masse verschieden großer Stücke aus demselben Stoff vom Volumen abhängt.")),
        },
        { // k4 basınç-derinlik
          vars: { s: { values: [8, 10, 12] }, xa: { values: [3, 4, 5] }, xq: { values: [7, 8] }, xi: { values: [6, 9] }, yq: "s * xq", yt: "s * xi" },
          figure: (v, f) => grafFig(f, v, { xe: "h (m)", ye: "P (kPa)", ym: 1.5, icon: (s) => s.add(f.kapSivi(284, 24, 44, 72, 52, { kind: "akvaryum" }), f.dimV(278, 48, 96, "h", true)) }),
          text: X((w) => w("Bir sıvının içinde derinlikle artan sıvı basıncı (açık hava basıncı hariç) grafikte verilmiştir.", "The graph shows the liquid pressure (excluding atmospheric pressure) increasing with depth in a liquid.", "Der Graph zeigt den mit der Tiefe zunehmenden Flüssigkeitsdruck (ohne Luftdruck) in einer Flüssigkeit.")),
        },
        { // k5 sıcaklık artışı - zaman
          vars: { s: { values: [2, 3, 4, 5] }, xa: { values: [3, 4, 5] }, xq: { values: [7, 8] }, xi: { values: [6, 9] }, yq: "s * xq", yt: "s * xi" },
          figure: (v, f) => grafFig(f, v, { xe: "t (dk)", ye: "ΔT (°C)", ym: 1.15, icon: (s) => s.add(f.kapSivi(284, 30, 44, 66, 44, { kind: "beher" }), f.rect(302, 44, 8, 44, "obj", 2), f.text(306, 108, FC(f, "ısıtıcı", "heater", "Heizer"), { cls: "mut" })) }),
          text: X((w) => w("Sabit güçlü bir ısıtıcıyla ısıtılan suyun sıcaklık artışının zamanla değişimi grafikte verilmiştir (kaynama sıcaklığına ulaşılmamıştır).", "The graph shows the rise in temperature of water heated by a constant-power heater over time (the boiling point is not reached).", "Der Graph zeigt den Temperaturanstieg von Wasser, das mit einem Heizer konstanter Leistung erhitzt wird (der Siedepunkt wird nicht erreicht).")),
        },
      ],
    });
  }
})();
