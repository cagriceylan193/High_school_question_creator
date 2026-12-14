// FİZİK · bilim (9. sınıf, Maarif FİZ.9.2.1 ölçme) — aile-45 (#91, K14 parti 42): orta kalıplar.
//   1) ölçüm tablosunda ortalama ve hata, 2) ölçü aletlerinde (cetvel, termometre, dinamometre, gösterge, silindir) okuma ve hassasiyet,
//   3) küçük büyüklüğün çok sayıda parçayı ölçerek (dolaylı) bulunması.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45.js) yeniden hesaplar.
(function () {
  "use strict";
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const FARK = (...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `round(${x}) != round(${y})`));
  const FARKD = (k, ...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `round(${k} * (${x})) != round(${k} * (${y}))`));
  const IKI = (e) => `abs((${e}) * 100 - round((${e}) * 100)) < 0.000001`;
  const RAD = Math.PI / 180;

  // sabit ondalıklı sayı yazısı (5 → "5,0"): ayraç dile göre f.n'den alınır
  const nd = (f, x, d) => { const sy = f.n(x, d); if (/[.,]/.test(sy) || d <= 0) return sy; return sy + f.n(0.5, 1)[1] + "0".repeat(d); };
  // ölçüm tablosu: başlık + satırlar; (x, y) sol üst
  const tablo = (f, s, x, y, baslik, satir, w = [56, 112]) => s.add(f.table(x, y, w, 19, [baslik, ...satir]));

  // küçük alet simgeleri (cx, cy merkez civarı)
  const simge = {
    kronometre: (f, s, cx, cy) => s.add(f.circle(cx, cy, 22, "obj"), f.rect(cx - 4, cy - 31, 8, 8, "obj"), f.line(cx, cy, cx + 11, cy - 13, "acc"), f.dot(cx, cy, 2.5)),
    terazi: (f, s, cx, cy) => s.add(f.rect(cx - 30, cy + 8, 60, 16, "obj", 3), f.rect(cx - 24, cy + 2, 48, 6, "obj"), f.rect(cx - 12, cy - 18, 24, 20, "obj", 3)),
    sarkac: (f, s, cx, cy) => s.add(f.line(cx - 22, cy - 30, cx + 22, cy - 30), f.line(cx, cy - 30, cx + 14, cy + 14), f.circle(cx + 14, cy + 20, 7, "obj")),
    cetvel: (f, s, cx, cy) => { s.add(f.rect(cx - 34, cy - 7, 68, 14, "obj")); for (let i = -30; i <= 30; i += 6) s.add(f.line(cx + i, cy - 7, cx + i, cy - (i % 12 === 0 ? 0 : 3))); return s; },
    dinamometre: (f, s, cx, cy) => s.add(f.rect(cx - 8, cy - 32, 16, 40, "obj", 3), f.line(cx, cy + 8, cx, cy + 18), f.circle(cx, cy + 22, 4, "obj")),
  };

  // ======================================================================================================
  // 1) fiz9-bilim-ortalama-mutlak-hata-orta — tekrarlı ölçümlerde ortalama, sapma, bağıl hata
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const Bs = (f, a, b, c) => FC(f, a, b, c);
    QB.add({
      id: "fiz9-bilim-ortalama-mutlak-hata-orta", subject: "fizik", topic: "bilim", grade: 9, level: 2,
      aile: "aile45-bilim-ortalama",
      celdiriciIsaret: true,
      unit: "",
      scenarios: [
        { // k1 kronometre: beş ölçümün ortalaması
          vars: {
            t1: { values: [12.4, 12.6, 12.8] }, t2: { values: [12.2, 12.5] }, t3: { values: [12.7, 12.3, 12.9] }, t4: { values: [12.5, 12.8] }, t5: { values: [12.1, 12.4, 12.6] },
            R: "(t1 + t2 + t3 + t4 + t5) / 5",
            d1: "max(t1, t2, t3, t4, t5)", d2: "(max(t1, t2, t3, t4, t5) + min(t1, t2, t3, t4, t5)) / 2", d3: "(t1 + t2 + t3 + t4 + t5) / 4", d4: "t3",
          },
          where: [...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 2, unit: "s",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            simge.kronometre(f, s, 52, 70);
            tablo(f, s, 110, 14, [Bs(f, "Ölçüm", "Trial", "Messung"), Bs(f, "Süre (s)", "Time (s)", "Zeit (s)")], [1, 2, 3, 4, 5].map((i) => [String(i), nd(f, v["t" + i], 1)]));
            return s;
          },
          text: X((w) => w("Bir öğrenci, oyuncak bir arabanın aynı yolu alma süresini kronometreyle beş kez ölçüp sonuçları şekildeki tabloya yazıyor. Bu süre için ortalama değer kaç s'dir?",
            "A student measures five times, with a stopwatch, the time a toy car takes to cover the same path and writes the results in the table shown. What is the mean value of this time, in s?",
            "Ein Schüler misst mit einer Stoppuhr fünfmal die Zeit, die ein Spielzeugauto für dieselbe Strecke braucht, und trägt die Ergebnisse in die gezeigte Tabelle ein. Wie groß ist der Mittelwert dieser Zeit in s?")),
          steps: X((w) => [
            w("Ortalama, ölçümlerin toplamının ölçüm sayısına bölünmesiyle bulunur.", "The mean is the sum of the measurements divided by their number.", "Der Mittelwert ist die Summe der Messwerte geteilt durch ihre Anzahl."),
            w("({t1} + {t2} + {t3} + {t4} + {t5}) / 5 = {=t1+t2+t3+t4+t5:2} / 5 = {R} s.", "({t1} + {t2} + {t3} + {t4} + {t5}) / 5 = {=t1+t2+t3+t4+t5:2} / 5 = {R} s.", "({t1} + {t2} + {t3} + {t4} + {t5}) / 5 = {=t1+t2+t3+t4+t5:2} / 5 = {R} s."),
          ]),
        },
        { // k2 terazi (ters): ortalama verilir, 5. ölçüm silinmiş
          vars: {
            g1: { values: [24.1, 24.3] }, g2: { values: [24.4, 24.6] }, g3: { values: [24.2, 24.5] }, g4: { values: [24.5, 24.8] }, x5: { values: [24.0, 24.3, 24.7, 25.0] },
            Mn: "(g1 + g2 + g3 + g4 + x5) / 5", R: "x5",
            d1: "Mn", d2: "5 * Mn", d3: "(g1 + g2 + g3 + g4) / 4", d4: "5 * Mn - (g1 + g2 + g3)",
          },
          where: [IKI("Mn"), ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 1, unit: "g",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 162);
            simge.terazi(f, s, 52, 70);
            tablo(f, s, 110, 14, [Bs(f, "Ölçüm", "Trial", "Messung"), Bs(f, "Kütle (g)", "Mass (g)", "Masse (g)")], [[1, v.g1], [2, v.g2], [3, v.g3], [4, v.g4]].map(([i, g]) => [String(i), nd(f, g, 1)]).concat([["5", "?"]]));
            s.add(f.text(222, 146, Bs(f, "ortalama = ", "mean = ", "Mittelwert = ") + f.n(v.Mn, 2) + " g", { size: 12 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, bir taşın kütlesini dijital terazide beş kez ölçüyor. Beşinci ölçüm tablodan silinmiş; ancak beş ölçümün ortalaması {Mn} g olarak kayıtlıdır. Beşinci ölçüm kaç g'dır?",
            "A student measures the mass of a stone five times on a digital balance. The fifth measurement has been erased from the table, but the mean of the five measurements is recorded as {Mn} g. What was the fifth measurement, in g?",
            "Ein Schüler misst die Masse eines Steins fünfmal auf einer Digitalwaage. Die fünfte Messung ist in der Tabelle gelöscht, der Mittelwert der fünf Messungen ist aber mit {Mn} g notiert. Wie groß war die fünfte Messung in g?")),
          steps: X((w) => [
            w("Beş ölçümün toplamı: 5 · {Mn} = {=5*Mn:2} g. İlk dört ölçümün toplamı: {=g1+g2+g3+g4:2} g.", "Sum of the five measurements: 5 · {Mn} = {=5*Mn:2} g. Sum of the first four: {=g1+g2+g3+g4:2} g.", "Summe der fünf Messungen: 5 · {Mn} = {=5*Mn:2} g. Summe der ersten vier: {=g1+g2+g3+g4:2} g."),
            w("Beşinci ölçüm: {=5*Mn:2} − {=g1+g2+g3+g4:2} = {R} g.", "Fifth measurement: {=5*Mn:2} − {=g1+g2+g3+g4:2} = {R} g.", "Fünfte Messung: {=5*Mn:2} − {=g1+g2+g3+g4:2} = {R} g."),
          ]),
        },
        { // k3 sarkaç: bağıl hata (%)
          vars: {
            g1: { values: [9.4, 9.5] }, g2: { values: [9.6, 9.7] }, g3: { values: [9.5, 9.3] }, g4: { values: [9.3, 9.6] },
            Mn: "(g1 + g2 + g3 + g4) / 4", R: "abs(Mn - 9.8) / 9.8 * 100",
            d1: "abs(Mn - 9.8)", d2: "abs(Mn - 9.8) / Mn * 100", d3: "abs(g1 - 9.8) / 9.8 * 100", d4: "abs(Mn - 9.8) * 100",
          },
          where: ["R >= 1", ...FARKD(10, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 1, unit: "%",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            simge.sarkac(f, s, 52, 66);
            tablo(f, s, 110, 12, [Bs(f, "Ölçüm", "Trial", "Messung"), "g (m/s²)"], [[1, v.g1], [2, v.g2], [3, v.g3], [4, v.g4]].map(([i, g]) => [String(i), nd(f, g, 1)]));
            s.add(f.text(194, 132, Bs(f, "kabul edilen: 9,8 m/s²", "accepted: 9.8 m/s²", "Sollwert: 9,8 m/s²"), { size: 11 }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, basit sarkaçla yer çekimi ivmesini dört kez ölçüyor ve sonuçları şekildeki tabloya yazıyor. Kabul edilen değer 9,8 m/s² olduğuna göre, ölçümlerin ortalamasının bağıl hatası yüzde kaçtır? (Bağıl hata = |ortalama − kabul edilen değer| / kabul edilen değer · 100)",
            "A student measures the acceleration of gravity four times with a simple pendulum and writes the results in the table shown. If the accepted value is 9.8 m/s², what is the percentage relative error of the mean of the measurements? (Relative error = |mean − accepted value| / accepted value · 100)",
            "Ein Schüler misst die Fallbeschleunigung viermal mit einem Fadenpendel und trägt die Ergebnisse in die gezeigte Tabelle ein. Der Sollwert beträgt 9,8 m/s². Wie groß ist der relative Fehler des Mittelwerts in Prozent? (Relativer Fehler = |Mittelwert − Sollwert| / Sollwert · 100)")),
          steps: X((w) => [
            w("Ortalama: ({g1} + {g2} + {g3} + {g4}) / 4 = {Mn} m/s².", "Mean: ({g1} + {g2} + {g3} + {g4}) / 4 = {Mn} m/s².", "Mittelwert: ({g1} + {g2} + {g3} + {g4}) / 4 = {Mn} m/s²."),
            w("Bağıl hata = |{Mn} − 9,8| / 9,8 · 100 = {R} %.", "Relative error = |{Mn} − 9.8| / 9.8 · 100 = {R} %.", "Relativer Fehler = |{Mn} − 9,8| / 9,8 · 100 = {R} %."),
          ]),
        },
        { // k4 durum: aykırı ölçüm atılınca ortalama
          vars: {
            m1: { values: [20.1, 20.3] }, m2: { values: [19.9, 20.0] }, m3: { values: [20.2, 20.4] }, m5: { values: [20.0, 20.2] }, m6: { values: [20.3, 19.8] }, ou: { values: [24.8, 17.2] },
            R: "(m1 + m2 + m3 + m5 + m6) / 5",
            d1: "(m1 + m2 + m3 + m5 + m6 + ou) / 6", d2: "(R + ou) / 2", d3: "(m1 + m2 + m3 + m5) / 4", d4: "(max(m1, m2, m3, m5, m6) + min(m1, m2, m3, m5, m6)) / 2",
          },
          where: [...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 2, unit: "cm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            simge.cetvel(f, s, 52, 80);
            tablo(f, s, 110, 12, [Bs(f, "Ölçüm", "Trial", "Messung"), Bs(f, "Uzunluk (cm)", "Length (cm)", "Länge (cm)")], [[1, v.m1], [2, v.m2], [3, v.m3], [4, v.ou], [5, v.m5], [6, v.m6]].map(([i, g]) => [String(i), nd(f, g, 1)]));
            return s;
          },
          text: X((w) => w("Bir öğrenci, bir çubuğun uzunluğunu cetvelle altı kez ölçüp şekildeki tabloyu oluşturuyor. 4. ölçümün diğerlerinden belirgin biçimde farklı olduğunu görüyor ve bu ölçümü işleme katmıyor. Kalan beş ölçümün ortalaması kaç cm'dir?",
            "A student measures the length of a rod six times with a ruler and makes the table shown. The student notices that the 4th measurement differs markedly from the others and leaves it out. What is the mean of the remaining five measurements, in cm?",
            "Ein Schüler misst die Länge eines Stabs sechsmal mit einem Lineal und erstellt die gezeigte Tabelle. Er bemerkt, dass sich die 4. Messung deutlich von den anderen unterscheidet, und lässt sie weg. Wie groß ist der Mittelwert der übrigen fünf Messungen in cm?")),
          steps: X((w) => [
            w("4. ölçüm ({ou} cm) belirgin biçimde sapıyor; hesaptan çıkarılır.", "The 4th measurement ({ou} cm) clearly deviates; it is left out.", "Die 4. Messung ({ou} cm) weicht deutlich ab; sie wird weggelassen."),
            w("({m1} + {m2} + {m3} + {m5} + {m6}) / 5 = {=m1+m2+m3+m5+m6:1} / 5 = {R} cm.", "({m1} + {m2} + {m3} + {m5} + {m6}) / 5 = {=m1+m2+m3+m5+m6:1} / 5 = {R} cm.", "({m1} + {m2} + {m3} + {m5} + {m6}) / 5 = {=m1+m2+m3+m5+m6:1} / 5 = {R} cm."),
          ]),
        },
        { // k5 dinamometre: ortalamadan en büyük mutlak sapma
          vars: {
            mu: { values: [4, 4.5, 5] }, p: { values: [0, 1, 2, 3, 4] },
            o1: "if(p == 0, -0.2, if(p == 1, -0.4, if(p == 2, -0.1, if(p == 3, 0.5, -0.6))))",
            o2: "if(p == 0, 0.1, if(p == 1, 0.1, if(p == 2, -0.1, if(p == 3, -0.1, 0.2))))",
            o3: "if(p == 0, 0, if(p == 1, 0.2, if(p == 2, 0.2, if(p == 3, -0.2, 0.1))))",
            o4: "if(p == 0, 0.3, if(p == 1, 0.1, if(p == 2, -0.2, if(p == 3, -0.1, 0.1))))",
            o5: "if(p == 0, -0.2, if(p == 1, 0, if(p == 2, 0.2, if(p == 3, -0.1, 0.2))))",
            x1: "mu + o1", x2: "mu + o2", x3: "mu + o3", x4: "mu + o4", x5: "mu + o5",
            R: "max(abs(o1), abs(o2), abs(o3), abs(o4), abs(o5))",
            d1: "max(x1, x2, x3, x4, x5) - min(x1, x2, x3, x4, x5)", d2: "(abs(o1) + abs(o2) + abs(o3) + abs(o4) + abs(o5)) / 5", d3: "2 * R", d4: "max(x1, x2, x3, x4, x5) - mu + 0.1",
          },
          where: ["abs(o1 + o2 + o3 + o4 + o5) < 0.0001", ...FARKD(10, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 1, unit: "N",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            simge.dinamometre(f, s, 52, 70);
            tablo(f, s, 110, 14, [Bs(f, "Ölçüm", "Trial", "Messung"), Bs(f, "Kuvvet (N)", "Force (N)", "Kraft (N)")], [1, 2, 3, 4, 5].map((i) => [String(i), nd(f, v["x" + i], 1)]));
            return s;
          },
          text: X((w) => w("Bir öğrenci, aynı cismin ağırlığını dinamometreyle beş kez ölçüp sonuçları şekildeki tabloya yazıyor. Ölçümlerin ortalamasına göre en büyük mutlak sapma (ölçümlerden birinin ortalamadan en çok farkı) kaç N'dur?",
            "A student measures the weight of the same object five times with a spring balance and writes the results in the table shown. What is the largest absolute deviation from the mean (the greatest difference between one measurement and the mean), in N?",
            "Ein Schüler misst das Gewicht desselben Körpers fünfmal mit einem Federkraftmesser und trägt die Ergebnisse in die gezeigte Tabelle ein. Wie groß ist die größte absolute Abweichung vom Mittelwert (größter Unterschied einer Messung zum Mittelwert) in N?")),
          steps: X((w) => [
            w("Ortalama: ({x1} + {x2} + {x3} + {x4} + {x5}) / 5 = {mu} N.", "Mean: ({x1} + {x2} + {x3} + {x4} + {x5}) / 5 = {mu} N.", "Mittelwert: ({x1} + {x2} + {x3} + {x4} + {x5}) / 5 = {mu} N."),
            w("Her ölçümün ortalamadan farkına bakılır; en büyüğü {R} N'dur.", "Looking at each measurement's difference from the mean, the largest is {R} N.", "Betrachtet man den Unterschied jeder Messung zum Mittelwert, so ist der größte {R} N."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================================
  // 2) fiz9-bilim-olcu-aleti-okuma-orta — ölçü aletlerinde okuma, bölme değeri, birim dönüşümü
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz9-bilim-olcu-aleti-okuma-orta", subject: "fizik", topic: "bilim", grade: 9, level: 2,
      aile: "aile45-bilim-olcu-aleti",
      celdiriciIsaret: true,
      unit: "",
      scenarios: [
        { // k1 cetvel: cisim sıfır çizgisinde değil → uzunluk (mm)
          vars: {
            a: { values: [1.5, 2, 2.5, 3] }, b: { values: [6.4, 7.3, 8.2, 9.1] },
            R: "(b - a) * 10",
            d1: "b * 10", d2: "b - a", d3: "(b + a) * 10", d4: "(b - a) * 100",
          },
          where: [TAM("R"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "mm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 124), x0 = 36, px = 23, xa = x0 + v.a * px, xb = x0 + v.b * px;
            s.add(f.rect(x0 - 14, 68, 12 * px + 28, 30, "obj"));
            for (let i = 0; i <= 120; i++) { const L = i % 10 === 0 ? 12 : i % 5 === 0 ? 9 : 6; s.add(f.line(x0 + i * px / 10, 68, x0 + i * px / 10, 68 + L, "thin")); }
            for (let c = 0; c <= 12; c++) s.add(f.text(x0 + c * px, 88, String(c), { size: 10 }));
            s.add(f.text(x0 + 12 * px, 112, "cm", { cls: "mut", size: 10 }));
            s.add(f.rect(xa, 36, xb - xa, 22, "obj", 3), f.text((xa + xb) / 2, 47, FC(f, "kalem", "pencil", "Stift"), { size: 11 }), f.dashed(xa, 58, xa, 68), f.dashed(xb, 58, xb, 68));
            return s;
          },
          text: X((w) => w("Şekilde bir kalem, milimetre bölmeli cetvelin yanında sıfır çizgisine dayanmadan duruyor. Kalemin uzunluğu kaç mm'dir?",
            "In the figure a pencil lies next to a ruler with millimetre divisions, not starting at the zero mark. What is the length of the pencil, in mm?",
            "In der Abbildung liegt ein Stift an einem Lineal mit Millimeterteilung, nicht am Nullstrich beginnend. Wie lang ist der Stift in mm?")),
          steps: X((w) => [
            w("Kalemin sol ucu {a} cm, sağ ucu {b} cm çizgisindedir.", "The pencil's left end is at {a} cm and its right end at {b} cm.", "Das linke Ende des Stifts liegt bei {a} cm, das rechte bei {b} cm."),
            w("Uzunluk: {b} − {a} = {=b-a:1} cm = {R} mm.", "Length: {b} − {a} = {=b-a:1} cm = {R} mm.", "Länge: {b} − {a} = {=b-a:1} cm = {R} mm."),
          ]),
        },
        { // k2 iki termometre: sıcaklık değişimi
          vars: {
            t1: { values: [6, 8, 10, 12, 14] }, t2: { values: [20, 24, 28, 30, 34] },
            R: "t2 - t1",
            d1: "t2 + t1", d2: "t2", d3: "(t2 - t1) / 2", d4: "t1",
          },
          where: [...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "°C",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 180), yb = 140, k = 2.8;
            const termo = (x, T, ad) => {
              s.add(f.rect(x - 5, yb - 40 * k - 4, 10, 40 * k + 4, "obj", 5), f.circle(x, yb + 9, 9, "obj"));
              s.add(f.rect(x - 2.5, yb - T * k, 5, T * k + 4, "acc"), f.circle(x, yb + 9, 6, "acc-head"));
              for (let i = 0; i <= 40; i += 2) { const L = i % 10 === 0 ? 14 : 7; s.add(f.line(x + 6, yb - i * k, x + 6 + L, yb - i * k, "thin")); if (i % 10 === 0) s.add(f.text(x + 27, yb - i * k, String(i), { size: 10, a: "start", cls: "mut" })); }
              s.add(f.text(x, yb + 32, ad, { size: 12 }));
            };
            termo(90, v.t1, FC(f, "sabah", "morning", "morgens")); termo(230, v.t2, FC(f, "öğle", "noon", "mittags"));
            s.add(f.text(318, 22, "°C", { cls: "mut", a: "end" }));
            return s;
          },
          text: X((w) => w("Bir meteoroloji istasyonunda sabah ve öğle saatlerinde aynı türden iki termometre okunuyor (şekil). Termometrelerin bölmeleri 2 °C aralıklıdır. Sıcaklık sabahtan öğleye kaç °C artmıştır?",
            "At a weather station two thermometers of the same kind are read in the morning and at noon (figure). The divisions of the thermometers are 2 °C apart. By how many °C has the temperature risen from morning to noon?",
            "An einer Wetterstation werden morgens und mittags zwei gleichartige Thermometer abgelesen (Abbildung). Die Teilstriche der Thermometer liegen 2 °C auseinander. Um wie viel °C ist die Temperatur von morgens bis mittags gestiegen?")),
          steps: X((w) => [
            w("Sabah termometresi {t1} °C, öğle termometresi {t2} °C göstermektedir.", "The morning thermometer reads {t1} °C, the noon thermometer {t2} °C.", "Das Thermometer morgens zeigt {t1} °C, das mittags {t2} °C."),
            w("Artış: {t2} − {t1} = {R} °C.", "Rise: {t2} − {t1} = {R} °C.", "Anstieg: {t2} − {t1} = {R} °C."),
          ]),
        },
        { // k3 dinamometre: okunan kuvvetten kütle (g)
          vars: {
            F: { values: [1.5, 2.5, 3.5, 4.5, 5.5, 6.5] },
            R: "100 * F",
            d1: "F", d2: "10 * F", d3: "F / 10", d4: "1000 * F",
          },
          where: [TAM("R"), ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "g",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 240), y0 = 52, k = 12, x = 170;
            s.add(f.rect(x - 22, y0 - 14, 44, 10 * k + 28, "obj", 4), f.line(x, y0 - 24, x, y0 - 14), f.circle(x, y0 - 28, 4, "obj"));
            for (let i = 0; i <= 20; i++) { const L = i % 2 === 0 ? 10 : 6; s.add(f.line(x - 22, y0 + i * k / 2, x - 22 + L, y0 + i * k / 2, "thin")); if (i % 4 === 0) s.add(f.text(x - 30, y0 + i * k / 2, String(i / 2), { size: 10, a: "end" })); }
            s.add(f.text(x - 30, y0 - 20, "N", { size: 10, a: "end", cls: "mut" }), f.line(x - 22, y0 + v.F * k, x + 22, y0 + v.F * k, "acc"), f.arrow(x + 50, y0 + v.F * k, x + 24, y0 + v.F * k, "acc", 7));
            s.add(f.line(x, y0 + 10 * k + 14, x, y0 + 10 * k + 26), f.rect(x - 22, y0 + 10 * k + 26, 44, 30, "obj", 3), f.text(x, y0 + 10 * k + 41, "m = ?"));
            return s;
          },
          text: X((w) => w("Şekildeki dinamometreye asılan bir cismin ağırlığı ölçülüyor (g = 10 m/s²). Dinamometrenin bölmeleri 0,5 N aralıklıdır. Cismin kütlesi kaç gramdır?",
            "The weight of an object hung on the spring balance in the figure is measured (g = 10 m/s²). The divisions of the balance are 0.5 N apart. What is the mass of the object, in grams?",
            "Das Gewicht eines am gezeigten Federkraftmesser hängenden Körpers wird gemessen (g = 10 m/s²). Die Teilstriche des Kraftmessers liegen 0,5 N auseinander. Wie groß ist die Masse des Körpers in Gramm?")),
          steps: X((w) => [
            w("Dinamometre {F} N gösteriyor: G = {F} N.", "The balance reads {F} N: G = {F} N.", "Der Kraftmesser zeigt {F} N: G = {F} N."),
            w("m = G / g = {F} / 10 = {=F/10:2} kg = {R} g.", "m = G / g = {F} / 10 = {=F/10:2} kg = {R} g.", "m = G / g = {F} / 10 = {=F/10:2} kg = {R} g."),
          ]),
        },
        { // k4 hız göstergesi: km/sa → m/s
          vars: {
            V: { values: [36, 72, 108, 144, 180] },
            R: "V / 3.6",
            d1: "V", d2: "V * 3.6", d3: "V / 1.6", d4: "V / 36",
          },
          where: [TAM("R"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "m/s",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 190), cx = 170, cy = 100, r = 60, ang = (val) => (210 - (val / 200) * 240) * RAD;
            s.add(f.circle(cx, cy, r + 26, "obj"));
            for (let val = 0; val <= 200; val += 4) {
              const a = ang(val), maj = val % 20 === 0, r2 = r - (maj ? 11 : 6);
              s.add(f.line(cx + r * Math.cos(a), cy - r * Math.sin(a), cx + r2 * Math.cos(a), cy - r2 * Math.sin(a), maj ? "ln" : "thin"));
              if (val % 40 === 0) s.add(f.text(cx + (r + 14) * Math.cos(a), cy - (r + 14) * Math.sin(a), String(val), { size: 10 }));
            }
            const a = ang(v.V);
            s.add(f.line(cx, cy, cx + (r - 2) * Math.cos(a), cy - (r - 2) * Math.sin(a), "acc"), f.dot(cx, cy, 4), f.text(cx, cy + 30, "km/h", { size: 11, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir otomobilin hız göstergesinde ibre şekildeki konumdadır. Göstergenin büyük bölmeleri 20 km/sa, küçük bölmeleri 4 km/sa aralıklıdır. Otomobilin süratini m/s cinsinden bulunuz.",
            "On a car's speedometer the needle is at the position shown. The large divisions of the dial are 20 km/h apart and the small ones 4 km/h. Find the car's speed in m/s.",
            "Auf dem Tachometer eines Autos steht die Nadel wie gezeigt. Die großen Teilstriche der Skala liegen 20 km/h auseinander, die kleinen 4 km/h. Bestimmen Sie die Geschwindigkeit des Autos in m/s.")),
          steps: X((w) => [
            w("İbre {V} km/sa'i gösteriyor.", "The needle shows {V} km/h.", "Die Nadel zeigt {V} km/h."),
            w("1 m/s = 3,6 km/sa olduğundan v = {V} / 3,6 = {R} m/s.", "Since 1 m/s = 3.6 km/h, v = {V} / 3.6 = {R} m/s.", "Da 1 m/s = 3,6 km/h, gilt v = {V} / 3,6 = {R} m/s.")]),
        },
        { // k5 ters: numaralı iki çizgi arasında n eşit bölme → hassasiyet
          vars: {
            lo: { values: [0, 20, 40, 50] }, span: { values: [10, 20, 50, 100] }, n: { values: [4, 5, 10] },
            hi: "lo + span", R: "span / n",
            d1: "span / (n + 1)", d2: "span / (n - 1)", d3: "span", d4: "n",
          },
          where: [IKI("R"), "R >= 1", "R < span", "n != 5 or span != 20", ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 2, unit: "mL",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 208), yt = 44, yb = 180, xc = 150, h = yb - yt;
            s.add(f.rect(xc - 14, yt - 14, 64, h + 28, "obj", 6), f.text(xc + 18, yt - 22, "mL", { size: 11, cls: "mut" }));
            const yl = yb - (h * Math.ceil(v.n * 0.6)) / v.n, xa = xc - 12.5, xz = xc + 48.5, ym = (xa + xz) / 2;
            s.add(f.path(`M${xa} ${yl - 4} Q${ym} ${yl + 4} ${xz} ${yl - 4} L${xz} ${yb + 9} Q${xz} ${yb + 13} ${xz - 4} ${yb + 13} L${xa + 4} ${yb + 13} Q${xa} ${yb + 13} ${xa} ${yb + 9} Z`, "liq"), f.path(`M${xa} ${yl - 4} Q${ym} ${yl + 4} ${xz} ${yl - 4}`, "liq-edge"));
            for (let i = 0; i <= v.n; i++) {
              const y = yb - (h * i) / v.n, maj = i === 0 || i === v.n;
              s.add(f.line(xc - 14, y, xc - 14 + (maj ? 22 : 11), y, maj ? "ln" : "thin"));
              if (maj) s.add(f.text(xc - 20, y, String(i === 0 ? v.lo : v.hi), { a: "end", size: 12 }));
            }
            return s;
          },
          text: X((w) => w("Şekildeki dereceli silindirin yüzeyinde yalnız iki çizgi numaralandırılmıştır; aralarında eşit aralıklı bölmeler vardır. Bu silindirin en küçük bölme değeri (hassasiyeti) kaç mL'dir?",
            "Only two marks on the graduated cylinder shown are numbered; there are equally spaced divisions between them. What is the smallest division (sensitivity) of this cylinder, in mL?",
            "Auf dem gezeigten Messzylinder sind nur zwei Striche beschriftet; dazwischen liegen gleichmäßige Teilstriche. Wie groß ist der kleinste Skalenteil (die Empfindlichkeit) dieses Messzylinders in mL?")),
          steps: X((w) => [
            w("Numaralı çizgiler arasındaki fark {hi} − {lo} = {span} mL ve bu aralık {n} eşit bölmeye ayrılmıştır (çizgi sayısına değil, aralık sayısına bakılır).", "The difference between the numbered marks is {hi} − {lo} = {span} mL, divided into {n} equal intervals (count intervals, not marks).", "Der Unterschied zwischen den beschrifteten Strichen beträgt {hi} − {lo} = {span} mL, aufgeteilt in {n} gleiche Abschnitte (Abschnitte zählen, nicht Striche)."),
            w("En küçük bölme: {span} / {n} = {R} mL.", "Smallest division: {span} / {n} = {R} mL.", "Kleinster Skalenteil: {span} / {n} = {R} mL."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================================
  // 3) fiz9-bilim-dolayli-olcum-yigin-orta — çok parçayı birlikte ölçerek tek parçanın büyüklüğünü bulma
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz9-bilim-dolayli-olcum-yigin-orta", subject: "fizik", topic: "bilim", grade: 9, level: 2,
      aile: "aile45-bilim-dolayli",
      celdiriciIsaret: true,
      unit: "",
      scenarios: [
        { // k1 kâğıt paketi: tek yaprak kalınlığı (µm)
          vars: {
            n: { values: [200, 250, 400, 500] }, T: { values: [20, 25, 30, 40] },
            R: "T / n * 1000",
            d1: "T / n", d2: "T * n", d3: "T / n * 100", d4: "T / n * 10000",
          },
          where: [TAM("R"), ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "µm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const h = 2.8 * v.T, y0 = 24, s = f.svg(340, h + 76);
            s.add(f.rect(120, y0, 90, h, "obj", 2));
            for (let i = 1; i <= 9; i++) s.add(f.line(120, y0 + (h * i) / 10, 210, y0 + (h * i) / 10, "thin"));
            s.add(f.dimV(236, y0, y0 + h, "T = " + f.n(v.T) + " mm", false), f.text(165, y0 + h + 22, FC(f, "kâğıt paketi: " + v.n + " yaprak", "paper pack: " + v.n + " sheets", "Papierpaket: " + v.n + " Blatt"), { size: 11 }));
            return s;
          },
          text: X((w) => w("Bir kırtasiyede {n} yapraklık A4 kâğıt paketinin kalınlığı cetvelle ölçülüyor ve {T} mm bulunuyor. Bir kâğıt yaprağının kalınlığı kaç µm'dir? (1 mm = 1000 µm)",
            "In a stationery shop the thickness of a pack of {n} sheets of A4 paper is measured with a ruler and found to be {T} mm. What is the thickness of one sheet, in µm? (1 mm = 1000 µm)",
            "In einem Schreibwarenladen wird die Dicke eines Pakets mit {n} Blatt A4-Papier mit dem Lineal gemessen: {T} mm. Wie dick ist ein Blatt in µm? (1 mm = 1000 µm)")),
          steps: X((w) => [
            w("Bir yaprağın kalınlığı = toplam kalınlık / yaprak sayısı = {T} mm / {n} = {=T/n:3} mm.", "Thickness of one sheet = total thickness / number of sheets = {T} mm / {n} = {=T/n:3} mm.", "Dicke eines Blatts = Gesamtdicke / Blattzahl = {T} mm / {n} = {=T/n:3} mm."),
            w("{=T/n:3} mm · 1000 = {R} µm.", "{=T/n:3} mm · 1000 = {R} µm.", "{=T/n:3} mm · 1000 = {R} µm."),
          ]),
        },
        { // k2 madeni para yığını (ters): yığın yüksekliğinden adet
          vars: {
            d: { values: [1.5, 2, 2.5] }, H: { values: [3, 4.5, 6, 7.5, 9] },
            R: "10 * H / d",
            d1: "H / d", d2: "100 * H / d", d3: "10 * H * d", d4: "H / (10 * d)",
          },
          where: [TAM("R"), ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const h = 14 * v.H, y0 = 20, yb = y0 + h, s = f.svg(340, h + 50);
            s.add(f.rect(150, y0, 56, h, "obj", 2));
            for (let i = 1; i <= 7; i++) s.add(f.line(150, yb - 5 * i, 206, yb - 5 * i, "thin"));
            s.add(f.dimV(232, y0, yb, "H = " + f.n(v.H) + " cm", false));
            s.add(f.rect(40, yb - 12, 56, 9, "obj", 2), f.text(68, yb - 26, FC(f, "1 para: ", "1 coin: ", "1 Münze: ") + f.n(v.d) + " mm", { size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir koleksiyoncu, birbirinin tam üzerine dizdiği aynı tür madeni paraların yığın yüksekliğini {H} cm ölçüyor. Tek bir madeni paranın kalınlığı {d} mm olduğuna göre yığında kaç para vardır?",
            "A collector stacks identical coins exactly on top of one another and measures the height of the stack as {H} cm. If a single coin is {d} mm thick, how many coins are in the stack?",
            "Ein Sammler stapelt gleiche Münzen genau übereinander und misst die Höhe des Stapels mit {H} cm. Eine einzelne Münze ist {d} mm dick. Wie viele Münzen enthält der Stapel?")),
          steps: X((w) => [
            w("Yığın yüksekliği {H} cm = {=10*H:1} mm (1 cm = 10 mm).", "Stack height {H} cm = {=10*H:1} mm (1 cm = 10 mm).", "Stapelhöhe {H} cm = {=10*H:1} mm (1 cm = 10 mm)."),
            w("Para sayısı = {=10*H:1} mm / {d} mm = {R}.", "Number of coins = {=10*H:1} mm / {d} mm = {R}.", "Anzahl der Münzen = {=10*H:1} mm / {d} mm = {R}."),
          ]),
        },
        { // k3 tel sarımı: tel çapı (mm)
          vars: {
            N: { values: [20, 25, 40, 50] }, L: { values: [13, 15, 18, 26, 30] },
            R: "L / N",
            d1: "L * N", d2: "N / L", d3: "L / (N + 1)", d4: "L / N * 10",
          },
          where: [IKI("R"), "R >= 0.3", "R <= 1.6", ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 2, unit: "mm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 160), x0 = 90, w = 4.4 * v.L;
            s.add(f.rect(30, 60, 280, 24, "obj", 4));
            for (let i = 0; i < v.N; i++) s.add(f.line(x0 + (w * (i + 0.5)) / v.N, 56, x0 + (w * (i + 0.5)) / v.N, 88, "plot"));
            s.add(f.dimH(x0, x0 + w, 106, "ℓ = " + f.n(v.L) + " mm", true), f.text(x0 + w / 2, 38, f.n(v.N) + FC(f, " tur", " turns", " Windungen"), { size: 12 }), f.text(170, 140, FC(f, "yalıtılmış bakır tel, kalem üzerine yan yana sarılı", "insulated copper wire wound side by side on a pencil", "isolierter Kupferdraht, nebeneinander auf einen Stift gewickelt"), { size: 10, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, çok ince bir bakır telin çapını doğrudan ölçemediği için teli bir kalemin üzerine yan yana, aralarında boşluk kalmayacak biçimde {N} tur sarıyor. Sarılan kısmın uzunluğunu {L} mm ölçüyor. Telin çapı kaç mm'dir?",
            "A student cannot measure the diameter of a very thin copper wire directly, so winds the wire {N} turns side by side on a pencil with no gaps. The length of the wound part is measured as {L} mm. What is the diameter of the wire, in mm?",
            "Ein Schüler kann den Durchmesser eines sehr dünnen Kupferdrahts nicht direkt messen und wickelt ihn {N}-mal lückenlos nebeneinander auf einen Stift. Die Länge des Wickels beträgt {L} mm. Wie groß ist der Drahtdurchmesser in mm?")),
          steps: X((w) => [
            w("{N} tur telin kapladığı uzunluk {L} mm'dir; her tur bir tel çapı kadar yer kaplar.", "{N} turns of wire cover {L} mm; each turn takes up one wire diameter.", "{N} Windungen bedecken {L} mm; jede Windung nimmt einen Drahtdurchmesser ein."),
            w("Çap = {L} / {N} = {R} mm.", "Diameter = {L} / {N} = {R} mm.", "Durchmesser = {L} / {N} = {R} mm."),
          ]),
        },
        { // k4 pirinç taneleri: boş kap çıkarılarak tek tanenin kütlesi (mg)
          vars: {
            n: { values: [50, 100, 200] }, Kc: { values: [12, 15, 20] }, gm: { values: [20, 25, 30, 40] },
            Mt: "Kc + n * gm / 1000", R: "gm",
            d1: "Mt * 1000 / n", d2: "(Mt - Kc) / n", d3: "(Mt - Kc) * 1000 / (n + 1)", d4: "Mt / n",
          },
          where: [IKI("Mt"), ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "mg",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.rect(100, 128, 140, 28, "obj", 4), f.text(170, 142, nd(f, v.Mt, 2) + " g", { size: 12 }));
            s.add(f.rect(128, 112, 84, 6, "obj"), f.rect(145, 74, 50, 38, "obj", 3));
            for (let i = 0; i < 18; i++) s.add(f.circle(153 + (i % 6) * 7.2, 82 + Math.floor(i / 6) * 9.5 + (i % 2), 2.2, "dot"));
            s.add(f.text(170, 58, FC(f, "kap + " + v.n + " tane pirinç", "cup + " + v.n + " rice grains", "Becher + " + v.n + " Reiskörner"), { size: 11 }), f.text(136, 94, FC(f, "boş kap: ", "empty cup: ", "leerer Becher: ") + nd(f, v.Kc, 2) + " g", { size: 11, a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Boş bir kap hassas terazide {Kc} g gelmektedir. Kaba {n} tane pirinç konunca terazi {Mt} g gösteriyor. Pirinç tanelerinin aynı büyüklükte olduğu varsayılırsa, bir pirinç tanesinin kütlesi kaç mg'dır?",
            "An empty cup reads {Kc} g on a precision balance. With {n} grains of rice placed in the cup the balance reads {Mt} g. Assuming the grains are identical, what is the mass of one grain of rice, in mg?",
            "Ein leerer Becher zeigt auf einer Feinwaage {Kc} g. Mit {n} Reiskörnern im Becher zeigt die Waage {Mt} g. Wenn die Körner gleich groß sind, wie groß ist die Masse eines Reiskorns in mg?")),
          steps: X((w) => [
            w("Pirinç kütlesi: {Mt} − {Kc} = {=Mt-Kc:2} g = {=(Mt-Kc)*1000:0} mg.", "Mass of rice: {Mt} − {Kc} = {=Mt-Kc:2} g = {=(Mt-Kc)*1000:0} mg.", "Masse des Reises: {Mt} − {Kc} = {=Mt-Kc:2} g = {=(Mt-Kc)*1000:0} mg."),
            w("Bir tane: {=(Mt-Kc)*1000:0} / {n} = {R} mg.", "One grain: {=(Mt-Kc)*1000:0} / {n} = {R} mg.", "Ein Korn: {=(Mt-Kc)*1000:0} / {n} = {R} mg."),
          ]),
        },
        { // k5 mikroskop (ters): görüntü alanına sığan hücre sayısı
          vars: {
            L: { values: [0.4, 0.6, 0.8, 1.2] }, dc: { values: [20, 30, 40, 50] },
            R: "L * 1000 / dc",
            d1: "L / dc", d2: "L * 100 / dc", d3: "L * 10000 / dc", d4: "L * 1000 / dc + 1",
          },
          where: [TAM("R"), "R >= 8", "R <= 40", ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 140), x1 = 30, x2 = 310;
            s.add(f.dimH(x1, x2, 36, "L = " + f.n(v.L) + " mm"));
            for (let i = 0; i < 3; i++) s.add(f.circle(x1 + 16 + i * 32, 80, 15, "obj"));
            s.add(f.text(x1 + 128, 80, "· · ·", { size: 16 }), f.circle(x2 - 16, 80, 15, "obj"));
            s.add(f.dimH(x1 + 1, x1 + 31, 112, f.n(v.dc) + " µm", true));
            return s;
          },
          text: X((w) => w("Bir mikroskobun görüş alanı boyunca {L} mm uzunluğundaki bir doğru üzerinde, aynı büyüklükte (çapı {dc} µm) hücreler yan yana ve aralarında boşluk kalmadan diziliyor. Bu doğru boyunca kaç hücre yer alır? (1 mm = 1000 µm)",
            "Along a line {L} mm long across a microscope's field of view, identical cells (diameter {dc} µm) are lined up side by side with no gaps. How many cells lie along this line? (1 mm = 1000 µm)",
            "Entlang einer {L} mm langen Linie im Gesichtsfeld eines Mikroskops liegen gleich große Zellen (Durchmesser {dc} µm) lückenlos nebeneinander. Wie viele Zellen liegen auf dieser Linie? (1 mm = 1000 µm)")),
          steps: X((w) => [
            w("Doğrunun uzunluğu {L} mm = {=L*1000:0} µm.", "The line's length is {L} mm = {=L*1000:0} µm.", "Die Länge der Linie beträgt {L} mm = {=L*1000:0} µm."),
            w("Hücre sayısı = {=L*1000:0} / {dc} = {R}.", "Number of cells = {=L*1000:0} / {dc} = {R}.", "Zellenzahl = {=L*1000:0} / {dc} = {R}."),
          ]),
        },
      ],
    });
  }
})();
