// MATEMATİK · Maarif 11. sınıf — İstatistiksel araştırma süreci: iki nicel değişken arasındaki ilişki, serpme diyagramı,
// eğilim doğrusu ile tahmin ve korelasyon katsayısı (MAT.11.1.1, MAT.11.1.2) (#224).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (11).
// Veriler şablon değişkenleriyle üretilir: noktalar bir doğru çevresine küçük, toplamı sıfır olan sapmalarla dağılır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-istatistik.js bağımsız olarak (noktaları tek tek tarayarak, çizilen doğrunun iki ucundan
// doğrusal tahmin yaparak, Pearson katsayısını tanımından hesaplayarak) yeniden bulur.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const sekilli = (fg) => (t) => { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); return t; };
  const add = (grade, fg) => (t) => QB.add(sekilli(fg)({ subject: "matematik", topic: "mat-veri", grade, celdiriciIsaret: true, ...t }));
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, unit) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: unit || "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const S = (tr, en, de) => ({ tr, en, de });

  // ---------- veri yardımcıları ----------
  // Toplamı sıfır olan üç sapma deseni (1–3. ve 4–6. noktaların sapma toplamları da sıfır)
  const NZ = [[0, 1, -1, 0, 1, -1], [1, -1, 0, 1, 0, -1], [-1, 0, 1, -1, 1, 0]];
  const sap = (i) => `pick(sh, ${NZ[0][i - 1]}, ${NZ[1][i - 1]}, ${NZ[2][i - 1]})`;
  const I6 = [1, 2, 3, 4, 5, 6];
  // 6 noktalık veri: xf(i), yf(i, sapma) ifade üretir
  const veri6 = (xf, yf) => { const o = {}; for (const i of I6) { o["x" + i] = xf(i); o["y" + i] = yf(i, sap(i)); } return o; };
  const top = (f) => I6.map(f).join(" + ");
  const NOK = I6.map((i) => `({x${i}}, {y${i}})`).join(", ");

  // ---------- şekil: serpme diyagramı ----------
  // o: { n, x0, x1, xa, y0, y1, ya, ye (kaç ızgarada bir y yazısı), xEt, yEt, cizgi: [xa, ya, xb, yb] }
  const serpme = (f, v, o) => {
    const s = f.svg(360, 252, o.ad || "serpme diyagramı");
    const L = 60, Tp = 28, w = 248, h = 176;
    const X = (x) => L + ((x - o.x0) / (o.x1 - o.x0)) * w, Y = (y) => Tp + h - ((y - o.y0) / (o.y1 - o.y0)) * h;
    let g = "";
    for (let x = o.x0 + o.xa; x <= o.x1 + 1e-9; x += o.xa) g += f.line(X(x), Y(o.y0), X(x), Y(o.y1), "grid") + f.text(X(x), Y(o.y0) + 13, f.n(x), { cls: "mut", size: 11 });
    let k = 0;
    for (let y = o.y0 + o.ya; y <= o.y1 + 1e-9; y += o.ya) { k++; g += f.line(X(o.x0), Y(y), X(o.x1), Y(y), "grid"); if (k % (o.ye || 1) === 0) g += f.text(X(o.x0) - 6, Y(y), f.n(y), { cls: "mut", a: "end", size: 11 }); }
    if (o.x0 === 0 && o.y0 === 0) g += f.text(X(0) - 6, Y(0) + 11, "0", { cls: "mut", a: "end", size: 11 });
    else g += f.text(X(o.x0), Y(o.y0) + 13, f.n(o.x0), { cls: "mut", size: 11 }) + f.text(X(o.x0) - 6, Y(o.y0), f.n(o.y0), { cls: "mut", a: "end", size: 11 });
    g += f.arrow(X(o.x0), Y(o.y0), X(o.x0), Tp - 14) + f.arrow(X(o.x0), Y(o.y0), X(o.x1) + 18, Y(o.y0));
    g += f.text(X(o.x0) + 6, Tp - 18, o.yEt, { a: "start", size: 12 }) + f.text(X(o.x1) + 18, Y(o.y0) + 30, o.xEt, { a: "end", size: 12 });
    if (o.cizgi) { const c = o.cizgi; g += f.line(X(c[0]), Y(c[1]), X(c[2]), Y(c[3]), "plot"); }
    for (let i = 1; i <= (o.n || 6); i++) g += f.dot(X(v["x" + i]), Y(v["y" + i]), 4);
    s.add(g);
    return s;
  };
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  // ======================= 1) Kolay: serpme diyagramını okuma =======================
  {
    const SU = top((i) => `if(${i} > t, y${i}, 0)`), SA = top((i) => `if(${i} <= t, y${i}, 0)`);
    add(10, [
      (v, f) => serpme(f, v, { x0: 0, x1: 7, xa: 1, y0: 0, y1: 100, ya: 10, xEt: t3(f, "Süre (saat)", "Time (h)", "Zeit (h)"), yEt: t3(f, "Puan", "Score", "Punkte") }),
      (v, f) => serpme(f, v, { x0: 18, x1: 32, xa: 2, y0: 0, y1: 130, ya: 10, ye: 2, xEt: t3(f, "Sıcaklık (°C)", "Temperature (°C)", "Temperatur (°C)"), yEt: t3(f, "Satış (paket)", "Sales (packs)", "Verkauf (Packungen)") }),
      (v, f) => serpme(f, v, { x0: 0, x1: 7, xa: 1, y0: 100, y1: 650, ya: 50, xEt: t3(f, "Yaş (yıl)", "Age (years)", "Alter (Jahre)"), yEt: t3(f, "Fiyat (bin TL)", "Price (thousand TL)", "Preis (Tausend TL)") }),
      (v, f) => serpme(f, v, { x0: 0, x1: 7, xa: 1, y0: 4, y1: 12, ya: 1, xEt: t3(f, "Ekran (saat)", "Screen (h)", "Bildschirm (h)"), yEt: t3(f, "Uyku (saat)", "Sleep (h)", "Schlaf (h)") }),
      (v, f) => serpme(f, v, { x0: 0, x1: 14, xa: 2, y0: 0, y1: 170, ya: 10, ye: 2, xEt: t3(f, "Reklam (bin TL)", "Ads (thousand TL)", "Werbung (Tsd. TL)"), yEt: t3(f, "Satış (adet)", "Sales (units)", "Verkauf (Stück)") }),
    ])({
      id: "mat-11-serpme-okuma", level: 1,
      ...K({ b: { values: [2, 3] }, sh: { min: 1, max: 3 }, t: { values: [2, 3, 4] },
        ...veri6((i) => `${i}`, (i, n) => `10 * (b + ${i} + ${n})`),
        SU, SA, x: "SU / (6 - t)", d1: "SA / t", d2: "(SA + SU) / 6", d3: "(SU + pick(t, y1, y2, y3, y4, y5, y6)) / (7 - t)", d4: "SU" },
        ["round(x) == x"],
        T("Şekildeki serpme diyagramında bir sınıftaki 6 öğrencinin haftalık çalışma süresi (saat) ile deneme puanı gösterilmiştir. Haftada {t} saatten fazla çalışan öğrencilerin puan ortalaması kaçtır?",
          "The scatter plot shows the weekly study time (hours) and the practice-test score of 6 students in a class. What is the mean score of the students who studied more than {t} hours a week?",
          "Das Streudiagramm zeigt die wöchentliche Lernzeit (Stunden) und die Punktzahl im Probetest von 6 Schülern einer Klasse. Wie groß ist der Mittelwert der Punktzahlen der Schüler, die mehr als {t} Stunden pro Woche gelernt haben?"),
        S(["Her nokta bir öğrencidir: (süre, puan). Diyagramdan okunan noktalar: " + NOK + ".", "{t} saatten fazla çalışanlar yatay eksende {t} değerinin sağında kalan {=6-t} noktadır; puanlarının toplamı {SU}.", "Ortalama = {SU} / {=6-t} = {x} puan. (Sık hata: {t} saat çalışanı da saymak.)"],
          ["Each point is one student: (time, score). The points read from the plot: " + NOK + ".", "Those who studied more than {t} hours are the {=6-t} points to the right of {t} on the horizontal axis; their scores add up to {SU}.", "Mean = {SU} / {=6-t} = {x} points. (Common mistake: also counting the student who studied exactly {t} hours.)"],
          ["Jeder Punkt ist ein Schüler: (Zeit, Punkte). Aus dem Diagramm abgelesen: " + NOK + ".", "Mehr als {t} Stunden gelernt haben die {=6-t} Punkte rechts von {t} auf der waagerechten Achse; ihre Punktzahlen ergeben zusammen {SU}.", "Mittelwert = {SU} / {=6-t} = {x} Punkte. (Häufiger Fehler: den Schüler mit genau {t} Stunden mitzählen.)"]),
        T("puan", "points", "Punkte")),
      // Kurgular: çalışma–puan (ortalama), sıcaklık–dondurma (toplam), araç yaşı–fiyat (fark, negatif ilişki),
      // ekran–uyku (sayma, negatif ilişki), reklam–satış (koşula göre x değerlerinin toplamı)
      scenarios: [
        {},
        K({ b: { values: [3, 4, 5] }, sh: { min: 1, max: 3 }, t: { values: [2, 3, 4] },
          ...veri6((i) => `18 + 2 * ${i}`, (i, n) => `10 * (b + ${i} + ${n})`),
          SA, SU, x: "SA", d1: "SU", d2: "SA + pick(t + 1, y1, y2, y3, y4, y5, y6)", d3: "SA / t", d4: "SA - pick(t, y1, y2, y3, y4, y5, y6)" },
          [],
          T("Bir büfede 6 gün boyunca günlük en yüksek sıcaklık (°C) ile satılan dondurma paketi sayısı kaydedilip şekildeki serpme diyagramı çizilmiştir. Sıcaklığın {=19+2*t} °C'nin altında kaldığı günlerde toplam kaç paket dondurma satılmıştır?",
            "A kiosk recorded the daily maximum temperature (°C) and the number of ice-cream packs sold on 6 days and drew the scatter plot in the figure. How many packs of ice cream were sold in total on the days when the temperature stayed below {=19+2*t} °C?",
            "Ein Kiosk notierte an 6 Tagen die Tageshöchsttemperatur (°C) und die Anzahl verkaufter Eispackungen und zeichnete das abgebildete Streudiagramm. Wie viele Packungen Eis wurden insgesamt an den Tagen verkauft, an denen die Temperatur unter {=19+2*t} °C blieb?"),
          S(["Noktalar (sıcaklık, satış): " + NOK + ".", "{=19+2*t} °C'nin altındaki günler yatay eksende {=19+2*t} °C değerinin solunda kalan {t} noktadır.", "Bu günlerin satışları toplamı {x} pakettir. (Sık hata: sağdaki günleri toplamak: {SU}.)"],
            ["Points (temperature, sales): " + NOK + ".", "The days below {=19+2*t} °C are the {t} points to the left of {=19+2*t} on the horizontal axis.", "Their sales add up to {x} packs. (Common mistake: adding the days on the right: {SU}.)"],
            ["Punkte (Temperatur, Verkauf): " + NOK + ".", "Die Tage unter {=19+2*t} °C sind die {t} Punkte links von {=19+2*t} auf der waagerechten Achse.", "Ihre Verkäufe ergeben zusammen {x} Packungen. (Häufiger Fehler: die Tage rechts addieren: {SU}.)"]),
          T("paket", "packs", "Packungen")),
        K({ b: { values: [10, 11, 12] }, sh: { min: 1, max: 3 },
          ...veri6((i) => `${i}`, (i, n) => `50 * (b - ${i} + ${n})`),
          x: "y1 - y6", d1: "y1 - y5", d2: "y2 - y6", d3: "(y1 - y6) / 5", d4: "y1" },
          ["d3 > 0", "d1 > 0", "d2 > 0"],
          T("Şekildeki serpme diyagramında aynı model 6 ikinci el aracın yaşı (yıl) ile satış fiyatı (bin TL) gösterilmiştir. En yeni araç ile en eski araç arasındaki fiyat farkı kaç bin TL'dir?",
            "The scatter plot shows the age (years) and the selling price (thousand TL) of 6 used cars of the same model. What is the price difference, in thousand TL, between the newest and the oldest car?",
            "Das Streudiagramm zeigt das Alter (Jahre) und den Verkaufspreis (Tausend TL) von 6 Gebrauchtwagen desselben Modells. Wie groß ist der Preisunterschied in Tausend TL zwischen dem neuesten und dem ältesten Auto?"),
          S(["Noktalar (yaş, fiyat): " + NOK + ". Yaş arttıkça fiyat azalıyor: negatif yönlü ilişki.", "En yeni araç 1 yaşında ({y1} bin TL), en eski araç 6 yaşında ({y6} bin TL).", "Fark = {y1} − {y6} = {x} bin TL. (Sık hata: en düşük ve en yüksek fiyatı değil, komşu iki aracı karşılaştırmak.)"],
            ["Points (age, price): " + NOK + ". As age increases the price decreases: a negative relationship.", "The newest car is 1 year old ({y1} thousand TL), the oldest is 6 years old ({y6} thousand TL).", "Difference = {y1} − {y6} = {x} thousand TL. (Common mistake: comparing two neighbouring cars instead of the newest and the oldest.)"],
            ["Punkte (Alter, Preis): " + NOK + ". Mit dem Alter sinkt der Preis: ein negativer Zusammenhang.", "Das neueste Auto ist 1 Jahr alt ({y1} Tausend TL), das älteste 6 Jahre ({y6} Tausend TL).", "Unterschied = {y1} − {y6} = {x} Tausend TL. (Häufiger Fehler: zwei benachbarte Autos statt des neuesten und des ältesten vergleichen.)"]),
          T("bin TL", "thousand TL", "Tausend TL")),
        K({ b: { values: [9, 10] }, sh: { min: 1, max: 3 }, u: { values: [7, 8] },
          ...veri6((i) => `${i}`, (i, n) => `b - floor(${i} / 2) + ${n}`),
          C1: top((i) => `if(y${i} < u, 1, 0)`), C2: top((i) => `if(y${i} <= u, 1, 0)`),
          x: "C1", d1: "C2", d2: "6 - C1", d3: "6 - C2", d4: "C1 + 1" },
          ["x >= 1", "x <= 4", "d3 >= 1"],
          T("Şekildeki serpme diyagramında 6 öğrencinin günlük ekran süresi (saat) ile uyku süresi (saat) gösterilmiştir. Uyku süresi {u} saatten az olan kaç öğrenci vardır?",
            "The scatter plot shows the daily screen time (hours) and sleep time (hours) of 6 students. How many students sleep less than {u} hours?",
            "Das Streudiagramm zeigt die tägliche Bildschirmzeit (Stunden) und die Schlafdauer (Stunden) von 6 Schülern. Wie viele Schüler schlafen weniger als {u} Stunden?"),
          S(["Noktalar (ekran, uyku): " + NOK + ". Ekran süresi arttıkça uyku azalma eğiliminde: negatif ilişki.", "Uyku süresi dikey eksende {u} saat çizgisinin altında kalan noktalar sayılır; tam {u} saat olanlar sayılmaz.", "{x} öğrenci. (Sık hata: {u} saat uyuyanları da saymak: {C2}.)"],
            ["Points (screen, sleep): " + NOK + ". Sleep tends to fall as screen time rises: a negative relationship.", "Count the points below {u} on the vertical axis; those with exactly {u} hours are not counted.", "{x} students. (Common mistake: also counting those who sleep exactly {u} hours: {C2}.)"],
            ["Punkte (Bildschirm, Schlaf): " + NOK + ". Mit mehr Bildschirmzeit sinkt der Schlaf tendenziell: negativer Zusammenhang.", "Gezählt werden die Punkte unter {u} auf der senkrechten Achse; genau {u} Stunden zählen nicht.", "{x} Schüler. (Häufiger Fehler: auch die mit genau {u} Stunden zählen: {C2}.)"]),
          T("öğrenci", "students", "Schüler")),
        K({ b: { values: [2, 3] }, sh: { min: 1, max: 3 }, t: { values: [2, 3, 4] },
          ...veri6((i) => `2 * ${i}`, (i, n) => `10 * (b + 2 * ${i} + ${n})`),
          s: "10 * (b + 2 * t)", SX: top((i) => `if(y${i} > s, x${i}, 0)`), SE: top((i) => `if(y${i} >= s, x${i}, 0)`), CN: top((i) => `if(y${i} > s, 1, 0)`),
          x: "SX", d1: "SE", d2: "42 - SX", d3: "SX / CN", d4: "CN" },
          ["d2 > 0"],
          T("Bir dükkân 6 hafta boyunca haftalık reklam harcaması (bin TL) ile satış adedini şekildeki serpme diyagramında göstermiştir. Satışın {s} adetten fazla olduğu haftalarda yapılan reklam harcamalarının toplamı kaç bin TL'dir?",
            "A shop shows its weekly advertising spending (thousand TL) and the number of items sold over 6 weeks in the scatter plot. What is the total advertising spending, in thousand TL, in the weeks when more than {s} items were sold?",
            "Ein Laden zeigt im Streudiagramm 6 Wochen lang die wöchentlichen Werbeausgaben (Tausend TL) und die verkaufte Stückzahl. Wie viele Tausend TL betragen die Werbeausgaben insgesamt in den Wochen, in denen mehr als {s} Stück verkauft wurden?"),
          S(["Noktalar (reklam, satış): " + NOK + ".", "Satışı {s} adetten fazla olan noktalar dikey eksende {s} adet çizgisinin üstündekilerdir ({CN} hafta); bu noktaların yatay eksendeki değerleri toplanır.", "Toplam reklam harcaması {x} bin TL. (Sık hata: tam {s} adet satılan haftayı da eklemek.)"],
            ["Points (advertising, sales): " + NOK + ".", "The points with more than {s} sales lie above {s} on the vertical axis ({CN} weeks); add their values on the horizontal axis.", "Total advertising spending: {x} thousand TL. (Common mistake: also adding a week with exactly {s} sales.)"],
            ["Punkte (Werbung, Verkauf): " + NOK + ".", "Die Punkte mit mehr als {s} Verkäufen liegen über {s} auf der senkrechten Achse ({CN} Wochen); ihre Werte auf der waagerechten Achse werden addiert.", "Werbeausgaben insgesamt: {x} Tausend TL. (Häufiger Fehler: auch eine Woche mit genau {s} Stück mitzählen.)"]),
          T("bin TL", "thousand TL", "Tausend TL")),
      ],
    });
  }

  // ======================= 2) Orta: eğilim doğrusu ile tahmin =======================
  add(10, [
    (v, f) => serpme(f, v, { x0: 0, x1: 9, xa: 1, y0: 0, y1: 110, ya: 10, cizgi: [0, v.c, 6.5, v.c + 65], xEt: t3(f, "Süre (saat)", "Time (h)", "Zeit (h)"), yEt: t3(f, "Puan", "Score", "Punkte") }),
    (v, f) => serpme(f, v, { x0: 18, x1: 40, xa: 2, y0: 0, y1: 130, ya: 10, ye: 2, cizgi: [18, v.c - 10, 31, v.c + 55], xEt: t3(f, "Sıcaklık (°C)", "Temperature (°C)", "Temperatur (°C)"), yEt: t3(f, "Satış (paket)", "Sales (packs)", "Verkauf (Packungen)") }),
    (v, f) => serpme(f, v, { x0: 0, x1: 11, xa: 1, y0: 0, y1: 750, ya: 50, ye: 2, cizgi: [0, v.c, 6.5, v.c - 325], xEt: t3(f, "Yaş (yıl)", "Age (years)", "Alter (Jahre)"), yEt: t3(f, "Fiyat (bin TL)", "Price (thousand TL)", "Preis (Tausend TL)") }),
    (v, f) => serpme(f, v, { x0: 0, x1: 10, xa: 1, y0: 0, y1: 110, ya: 10, cizgi: [0, v.c, 6.5, v.c + 65], xEt: t3(f, "Okuma (saat)", "Reading (h)", "Lesen (h)"), yEt: t3(f, "Puan", "Score", "Punkte") }),
    (v, f) => serpme(f, v, { x0: 0, x1: 14, xa: 2, y0: 0, y1: 170, ya: 10, ye: 2, cizgi: [0, v.c, 13, v.c + 13 * v.m], xEt: t3(f, "Reklam (bin TL)", "Ads (thousand TL)", "Werbung (Tsd. TL)"), yEt: t3(f, "Satış (adet)", "Sales (units)", "Verkauf (Stück)") }),
  ])({
    id: "mat-11-egilim-dogrusu", level: 2,
    ...K({ c: { values: [10, 20, 30] }, a: { values: [7, 8] }, sh: { min: 1, max: 3 },
      ...veri6((i) => `${i}`, (i, n) => `c + 10 * ${i} + 10 * ${n}`),
      Lx0: "0", Ly0: "c", Lx1: "6.5", Ly1: "c + 65",
      x: "c + 10 * a", d1: "c + 10 * (a - 1)", d2: "c + 10 * (a + 1)", d3: "10 * a", d4: "c" },
      ["x <= 100", "d2 <= 110"],
      T("Şekilde 6 öğrencinin haftalık çalışma süresi (saat) ile deneme puanının serpme diyagramı ve verilere uygun çizilen eğilim doğrusu gösterilmiştir. Eğilim doğrusuna göre haftada {a} saat çalışan bir öğrencinin puanı tahminen kaçtır?",
        "The figure shows the scatter plot of the weekly study time (hours) and the practice-test score of 6 students, together with a trend line fitted to the data. According to the trend line, what is the estimated score of a student who studies {a} hours a week?",
        "Die Abbildung zeigt das Streudiagramm der wöchentlichen Lernzeit (Stunden) und der Punktzahl im Probetest von 6 Schülern sowie eine passende Trendgerade. Welche Punktzahl ist laut Trendgerade für einen Schüler zu erwarten, der {a} Stunden pro Woche lernt?"),
      S(["Doğru, düşey ekseni (0, {c}) noktasında kesiyor ve yatay eksende her 1 saatte 10 puan yükseliyor (ör. (1, {=c+10}), (2, {=c+20})).", "Doğrunun denklemi: puan = {c} + 10 · süre.", "Süre = {a} ⇒ puan = {c} + 10 · {a} = {x}. (Sık hata: başlangıç değerini ({c} puan) eklememek.)"],
        ["The line meets the vertical axis at (0, {c}) and rises 10 points for every hour (e.g. (1, {=c+10}), (2, {=c+20})).", "Equation of the line: score = {c} + 10 · time.", "Time = {a} ⇒ score = {c} + 10 · {a} = {x}. (Common mistake: leaving out the starting value {c}.)"],
        ["Die Gerade schneidet die senkrechte Achse bei (0, {c}) und steigt pro Stunde um 10 Punkte (z. B. (1, {=c+10}), (2, {=c+20})).", "Geradengleichung: Punkte = {c} + 10 · Zeit.", "Zeit = {a} ⇒ Punkte = {c} + 10 · {a} = {x}. (Häufiger Fehler: den Startwert {c} weglassen.)"]),
      T("puan", "points", "Punkte")),
    // Kurgular: dışarıya tahmin (çalışma–puan), yatay ölçeği 2 olan tahmin (sıcaklık–satış), negatif eğimli tahmin
    // (araç yaşı–fiyat), ters soru (puandan süreye), eğimin anlamı (reklamdaki 1 bin TL'lik artışın etkisi)
    scenarios: [
      {},
      K({ c: { values: [40, 50, 60] }, q: { values: [34, 36, 38] }, sh: { min: 1, max: 3 },
        ...veri6((i) => `18 + 2 * ${i}`, (i, n) => `c + 5 * (2 * ${i} - 2) + 10 * ${n}`),
        Lx0: "18", Ly0: "c - 10", Lx1: "31", Ly1: "c + 55",
        x: "c + 5 * (q - 20)", d1: "c + 10 * (q - 20)", d2: "c + 5 * (q - 20) - 10", d3: "c + 5 * (q - 20) + 10", d4: "5 * q" },
        [],
        T("Bir büfenin 6 günlük sıcaklık (°C) – dondurma satışı (paket) serpme diyagramı ve eğilim doğrusu şekilde verilmiştir. Eğilim doğrusuna göre sıcaklığın {q} °C olduğu bir günde kaç paket dondurma satılması beklenir?",
          "The figure shows a kiosk's 6-day scatter plot of temperature (°C) against ice-cream sales (packs) with its trend line. According to the trend line, how many packs are expected to be sold on a day with a temperature of {q} °C?",
          "Die Abbildung zeigt das 6-Tage-Streudiagramm eines Kiosks (Temperatur in °C gegen Eisverkauf in Packungen) mit Trendgerade. Wie viele Packungen werden laut Trendgerade an einem Tag mit {q} °C erwartet?"),
        S(["Doğru 20 °C'de {c} paketten geçiyor; yatay eksende her 2 °C'de 10 paket, yani her 1 °C'de 5 paket artıyor.", "Satış = {c} + 5 · (sıcaklık − 20).", "Sıcaklık = {q} ⇒ satış = {c} + 5 · {=q-20} = {x} paket. (Sık hata: her ızgara aralığını 1 °C sanmak.)"],
          ["The line passes through {c} packs at 20 °C; it rises 10 packs per 2 °C on the horizontal axis, i.e. 5 packs per 1 °C.", "Sales = {c} + 5 · (temperature − 20).", "Temperature = {q} ⇒ sales = {c} + 5 · {=q-20} = {x} packs. (Common mistake: taking each grid step as 1 °C.)"],
          ["Die Gerade geht bei 20 °C durch {c} Packungen; sie steigt um 10 Packungen pro 2 °C, also um 5 Packungen pro 1 °C.", "Verkauf = {c} + 5 · (Temperatur − 20).", "Temperatur = {q} ⇒ Verkauf = {c} + 5 · {=q-20} = {x} Packungen. (Häufiger Fehler: jeden Gitterschritt als 1 °C nehmen.)"]),
        T("paket", "packs", "Packungen")),
      K({ c: { values: [600, 650, 700] }, a: { values: [8, 9, 10] }, sh: { min: 1, max: 3 },
        ...veri6((i) => `${i}`, (i, n) => `c - 50 * ${i} + 50 * ${n}`),
        Lx0: "0", Ly0: "c", Lx1: "6.5", Ly1: "c - 325",
        x: "c - 50 * a", d1: "c - 50 * (a - 1)", d2: "c - 50 * (a + 1)", d3: "c - 25 * a", d4: "50 * a" },
        ["d2 > 0"],
        T("Şekilde aynı model 6 ikinci el aracın yaşı (yıl) ile fiyatının (bin TL) serpme diyagramı ve eğilim doğrusu verilmiştir. Eğilim doğrusuna göre {a} yaşındaki bir aracın fiyatı tahminen kaç bin TL'dir?",
          "The figure shows the scatter plot of the age (years) and price (thousand TL) of 6 used cars of the same model with a trend line. According to the trend line, what is the estimated price, in thousand TL, of a car that is {a} years old?",
          "Die Abbildung zeigt das Streudiagramm von Alter (Jahre) und Preis (Tausend TL) von 6 Gebrauchtwagen desselben Modells mit Trendgerade. Welcher Preis in Tausend TL ist laut Trendgerade für ein {a} Jahre altes Auto zu erwarten?"),
        S(["Doğru düşey ekseni {c} bin TL değerinde kesiyor ve her yılda 50 bin TL azalıyor (negatif eğim).", "Fiyat = {c} − 50 · yaş.", "Yaş = {a} ⇒ fiyat = {c} − 50 · {a} = {x} bin TL. (Sık hata: azalmayı yarım ızgara (25) okumak.)"],
          ["The line meets the vertical axis at {c} and falls by 50 thousand TL each year (negative slope).", "Price = {c} − 50 · age.", "Age = {a} ⇒ price = {c} − 50 · {a} = {x} thousand TL. (Common mistake: reading the drop as half a grid step (25).)"],
          ["Die Gerade schneidet die senkrechte Achse bei {c} und fällt jedes Jahr um 50 Tausend TL (negative Steigung).", "Preis = {c} − 50 · Alter.", "Alter = {a} ⇒ Preis = {c} − 50 · {a} = {x} Tausend TL. (Häufiger Fehler: den Rückgang als halben Gitterschritt (25) lesen.)"]),
        T("bin TL", "thousand TL", "Tausend TL")),
      K({ c: { values: [10, 20] }, a: { values: [7, 8, 9] }, sh: { min: 1, max: 3 },
        ...veri6((i) => `${i}`, (i, n) => `c + 10 * ${i} + 10 * ${n}`),
        Lx0: "0", Ly0: "c", Lx1: "6.5", Ly1: "c + 65",
        P: "c + 10 * a", x: "a", d1: "P / 10", d2: "a - 1", d3: "a + 1", d4: "a + c / 10 + 1" },
        ["P <= 100"],
        T("Şekilde 6 öğrencinin haftalık kitap okuma süresi (saat) ile kelime testi puanının serpme diyagramı ve eğilim doğrusu gösterilmiştir. Eğilim doğrusuna göre kelime testinden {P} puan alması beklenen bir öğrenci haftada kaç saat kitap okumaktadır?",
          "The figure shows the scatter plot of the weekly reading time (hours) and the vocabulary-test score of 6 students with a trend line. According to the trend line, how many hours a week does a student read who is expected to score {P} points?",
          "Die Abbildung zeigt das Streudiagramm der wöchentlichen Lesezeit (Stunden) und der Punktzahl im Wortschatztest von 6 Schülern mit Trendgerade. Wie viele Stunden pro Woche liest laut Trendgerade ein Schüler, für den {P} Punkte erwartet werden?"),
        S(["Doğru (0, {c}) noktasından başlıyor ve her saatte 10 puan artıyor: puan = {c} + 10 · süre.", "{c} + 10 · süre = {P} ⇒ 10 · süre = {=P-c}.", "Süre = {x} saat. (Sık hata: başlangıç değerini çıkarmadan {P} / 10 almak.)"],
          ["The line starts at (0, {c}) and rises 10 points per hour: score = {c} + 10 · time.", "{c} + 10 · time = {P} ⇒ 10 · time = {=P-c}.", "Time = {x} hours. (Common mistake: taking {P} / 10 without subtracting the starting value.)"],
          ["Die Gerade beginnt bei (0, {c}) und steigt um 10 Punkte pro Stunde: Punkte = {c} + 10 · Zeit.", "{c} + 10 · Zeit = {P} ⇒ 10 · Zeit = {=P-c}.", "Zeit = {x} Stunden. (Häufiger Fehler: {P} / 10 ohne Abzug des Startwerts nehmen.)"]),
        T("saat", "hours", "Stunden")),
      K({ c: { values: [20, 30, 40] }, m: { values: [5, 10] }, sh: { min: 1, max: 3 },
        ...veri6((i) => `2 * ${i}`, (i, n) => `c + m * 2 * ${i} + 10 * ${n}`),
        Lx0: "0", Ly0: "c", Lx1: "13", Ly1: "c + 13 * m",
        x: "m", d1: "2 * m", d2: "c", d3: "m / 2", d4: "m + 5" },
        [],
        T("Bir dükkânın 6 haftalık reklam harcaması (bin TL) – satış adedi serpme diyagramı ve eğilim doğrusu şekilde verilmiştir. Eğilim doğrusuna göre reklam harcamasındaki 1 bin TL'lik artış satışları tahminen kaç adet artırır?",
          "The figure shows a shop's 6-week scatter plot of advertising spending (thousand TL) against items sold, with a trend line. According to the trend line, by how many items do sales rise for each extra thousand TL spent on advertising?",
          "Die Abbildung zeigt das 6-Wochen-Streudiagramm eines Ladens (Werbeausgaben in Tausend TL gegen verkaufte Stück) mit Trendgerade. Um wie viele Stück steigen die Verkäufe laut Trendgerade je zusätzlichem Tausend TL Werbung?"),
        S(["Eğim, doğru üzerindeki iki noktadan bulunur: (0, {c}) ve (2, {=c+2*m}).", "Eğim = ({=c+2*m} − {c}) / (2 − 0) = {=2*m} / 2.", "Her 1 bin TL için {x} adet artış. (Sık hata: bir ızgara aralığını (2 bin TL) 1 bin TL sanmak: {=2*m}.)"],
          ["Find the slope from two points on the line: (0, {c}) and (2, {=c+2*m}).", "Slope = ({=c+2*m} − {c}) / (2 − 0) = {=2*m} / 2.", "An increase of {x} items per thousand TL. (Common mistake: taking one grid step (2 thousand TL) as 1 thousand TL: {=2*m}.)"],
          ["Die Steigung ergibt sich aus zwei Punkten der Geraden: (0, {c}) und (2, {=c+2*m}).", "Steigung = ({=c+2*m} − {c}) / (2 − 0) = {=2*m} / 2.", "Zunahme um {x} Stück pro Tausend TL. (Häufiger Fehler: einen Gitterschritt (2 Tausend TL) als 1 Tausend TL nehmen: {=2*m}.)"]),
        T("adet", "items", "Stück")),
    ],
  });

  // ======================= 3) Zor: Pearson korelasyon katsayısı =======================
  {
    // Sapma vektörü (−2, −1, 0, 1, 2)'nin karışık sıraları; S = Σ(dx · v) ∈ {9, 8, 7, 6, 5}
    const PER = [[-2, -1, 0, 2, 1], [-1, -2, 1, 0, 2], [-2, 0, -1, 2, 1], [-2, 1, -1, 0, 2], [-2, -1, 2, 0, 1], [-1, -2, 1, 2, 0], [-2, 1, 0, -1, 2], [-2, 0, 2, -1, 1]];
    const vv = {}; for (let j = 1; j <= 5; j++) vv["v" + j] = `pick(p, ${PER.map((q) => q[j - 1]).join(", ")})`;
    const kor = (X0, h, Y0, k, sg) => ({ p: { min: 1, max: 8 }, ...X0, ...h, ...Y0, ...k, sg: { values: [sg] }, ...vv,
      x1: "X0 - 2 * h", x2: "X0 - h", x3: "X0", x4: "X0 + h", x5: "X0 + 2 * h",
      y1: "Y0 + sg * k * v1", y2: "Y0 + sg * k * v2", y3: "Y0 + sg * k * v3", y4: "Y0 + sg * k * v4", y5: "Y0 + sg * k * v5",
      S: "-2 * v1 - v2 + v4 + 2 * v5", x: "sg * S / 10", d1: "-x", d2: "sg * (S - 1) / 10", d3: "sg * (S + 1) / 10", d4: "sg * S * S / 100" });
    const tablo = (xa, ya) => (v, f) => {
      const s = f.svg(380, 76, "tablo");
      s.add(f.table(10, 8, [140, 44, 44, 44, 44, 44], 30, [[f.t(xa), ...[1, 2, 3, 4, 5].map((i) => f.n(v["x" + i]))], [f.t(ya), ...[1, 2, 3, 4, 5].map((i) => f.n(v["y" + i]))]]));
      return s;
    };
    const DX = "{=-2*h}, {=-h}, 0, {h}, {=2*h}", DY = "{=sg*k*v1}, {=sg*k*v2}, {=sg*k*v3}, {=sg*k*v4}, {=sg*k*v5}";
    const adim = (xEt, yEt) => S(
      [`Ortalamalar: x̄ = {X0}, ȳ = {Y0} (${xEt.tr} ve ${yEt.tr} değerlerinin toplamı 5'e bölünür).`, `Sapmalar: x − x̄ = ${DX}; y − ȳ = ${DY}.`, "Σ(x − x̄)(y − ȳ) = {=sg*h*k*S}; Σ(x − x̄)² = {=10*h*h}; Σ(y − ȳ)² = {=10*k*k}.", "r = {=sg*h*k*S} / √({=10*h*h} · {=10*k*k}) = {=sg*h*k*S} / {=10*h*k} = {x}. (Sık hata: işareti ya da r yerine r²'yi yazmak.)"],
      [`Means: x̄ = {X0}, ȳ = {Y0} (the sums of the ${xEt.en} and ${yEt.en} values divided by 5).`, `Deviations: x − x̄ = ${DX}; y − ȳ = ${DY}.`, "Σ(x − x̄)(y − ȳ) = {=sg*h*k*S}; Σ(x − x̄)² = {=10*h*h}; Σ(y − ȳ)² = {=10*k*k}.", "r = {=sg*h*k*S} / √({=10*h*h} · {=10*k*k}) = {=sg*h*k*S} / {=10*h*k} = {x}. (Common mistake: the wrong sign, or writing r² instead of r.)"],
      [`Mittelwerte: x̄ = {X0}, ȳ = {Y0} (Summe der Werte für ${xEt.de} bzw. ${yEt.de} durch 5).`, `Abweichungen: x − x̄ = ${DX}; y − ȳ = ${DY}.`, "Σ(x − x̄)(y − ȳ) = {=sg*h*k*S}; Σ(x − x̄)² = {=10*h*h}; Σ(y − ȳ)² = {=10*k*k}.", "r = {=sg*h*k*S} / √({=10*h*h} · {=10*k*k}) = {=sg*h*k*S} / {=10*h*k} = {x}. (Häufiger Fehler: falsches Vorzeichen oder r² statt r.)"]);
    const E = {
      sure: T("çalışma süresi (x)", "study time (x)", "Lernzeit (x)"), puan: T("puan (y)", "score (y)", "Punkte (y)"),
      ekran: T("ekran süresi (x)", "screen time (x)", "Bildschirmzeit (x)"), uyku: T("uyku süresi (y)", "sleep time (y)", "Schlafdauer (y)"),
      sic: T("sıcaklık (x)", "temperature (x)", "Temperatur (x)"), sat: T("satış (y)", "sales (y)", "Verkauf (y)"),
      rak: T("rakım (x)", "altitude (x)", "Höhe (x)"), sic2: T("sıcaklık (y)", "temperature (y)", "Temperatur (y)"),
      yas: T("yaş (x)", "age (x)", "Alter (x)"), fiy: T("fiyat (y)", "price (y)", "Preis (y)"),
    };
    const TB = {
      sure: T("Süre x (saat)", "Time x (h)", "Zeit x (h)"), puan: T("Puan y", "Score y", "Punkte y"),
      ekran: T("Ekran x (saat)", "Screen x (h)", "Bildschirm x (h)"), uyku: T("Uyku y (saat)", "Sleep y (h)", "Schlaf y (h)"),
      sic: T("Sıcaklık x (°C)", "Temp. x (°C)", "Temp. x (°C)"), sat: T("Satış y (adet)", "Sales y (units)", "Verkauf y (Stück)"),
      rak: T("Rakım x (m)", "Altitude x (m)", "Höhe x (m)"), sic2: T("Sıcaklık y (°C)", "Temp. y (°C)", "Temp. y (°C)"),
      yas: T("Yaş x (yıl)", "Age x (years)", "Alter x (Jahre)"), fiy: T("Fiyat y (bin TL)", "Price y (k TL)", "Preis y (Tsd. TL)"),
    };
    add(11, [tablo(TB.sure, TB.puan), tablo(TB.ekran, TB.uyku), tablo(TB.sic, TB.sat), tablo(TB.rak, TB.sic2), tablo(TB.yas, TB.fiy)])({
      id: "mat-11-korelasyon-katsayisi", level: 3,
      ...K(kor({ X0: { values: [5, 6] } }, { h: { values: [1, 2] } }, { Y0: { values: [60, 70] } }, { k: { values: [5, 10] } }, 1),
        [],
        T("Tabloda 5 öğrencinin haftalık çalışma süresi (x, saat) ile sınav puanı (y) verilmiştir. x ile y arasındaki Pearson korelasyon katsayısı r kaçtır?",
          "The table gives the weekly study time (x, hours) and the exam score (y) of 5 students. What is the Pearson correlation coefficient r between x and y?",
          "Die Tabelle zeigt die wöchentliche Lernzeit (x, Stunden) und die Prüfungspunkte (y) von 5 Schülern. Wie groß ist der Pearson-Korrelationskoeffizient r zwischen x und y?"),
        adim(E.sure, E.puan)),
      // Kurgular: aynı tanım farklı bağlamlarda; ikisi pozitif (çalışma–puan, sıcaklık–satış),
      // üçü negatif yönlü (ekran–uyku, rakım–sıcaklık, araç yaşı–fiyat) ilişki
      scenarios: [
        {},
        K(kor({ X0: { values: [3] } }, { h: { values: [1] } }, { Y0: { values: [7, 8] } }, { k: { values: [1] } }, -1),
          [],
          T("Bir araştırmada 5 gencin günlük ekran süresi (x, saat) ile gece uyku süresi (y, saat) tablodaki gibi ölçülmüştür. Bu iki değişken arasındaki ilişkinin yönünü de gösteren Pearson korelasyon katsayısı kaçtır?",
            "In a study, the daily screen time (x, hours) and night-time sleep (y, hours) of 5 teenagers were measured as in the table. What is the Pearson correlation coefficient, which also shows the direction of the relationship?",
            "In einer Studie wurden die tägliche Bildschirmzeit (x, Stunden) und der Nachtschlaf (y, Stunden) von 5 Jugendlichen wie in der Tabelle gemessen. Wie groß ist der Pearson-Korrelationskoeffizient, der auch die Richtung des Zusammenhangs zeigt?"),
          adim(E.ekran, E.uyku)),
        K(kor({ X0: { values: [24, 26] } }, { h: { values: [2] } }, { Y0: { values: [100, 120] } }, { k: { values: [10, 20] } }, 1),
          [],
          T("Bir limonata standının 5 günlük verisinde hava sıcaklığı (x, °C) ve satılan bardak sayısı (y) tabloda verilmiştir. Sıcaklık ile satış arasındaki doğrusal ilişkinin gücünü ölçen r katsayısı kaçtır?",
            "The table shows 5 days of data from a lemonade stand: air temperature (x, °C) and the number of cups sold (y). What is the coefficient r measuring the strength of the linear relationship between temperature and sales?",
            "Die Tabelle zeigt 5 Tage Daten eines Limonadenstands: Lufttemperatur (x, °C) und verkaufte Becher (y). Wie groß ist der Koeffizient r, der die Stärke des linearen Zusammenhangs zwischen Temperatur und Verkauf misst?"),
          adim(E.sic, E.sat)),
        K(kor({ X0: { values: [1000] } }, { h: { values: [500] } }, { Y0: { values: [12, 15] } }, { k: { values: [2, 3] } }, -1),
          [],
          T("Bir dağın yamacındaki 5 istasyonda aynı saatte ölçülen rakım (x, m) ve hava sıcaklığı (y, °C) tablodadır. Rakım ile sıcaklık arasındaki Pearson korelasyon katsayısı kaçtır?",
            "The table lists the altitude (x, m) and the air temperature (y, °C) measured at the same time at 5 stations on a mountain slope. What is the Pearson correlation coefficient between altitude and temperature?",
            "Die Tabelle enthält Höhe (x, m) und Lufttemperatur (y, °C), gleichzeitig an 5 Stationen eines Berghangs gemessen. Wie groß ist der Pearson-Korrelationskoeffizient zwischen Höhe und Temperatur?"),
          adim(E.rak, E.sic2)),
        K(kor({ X0: { values: [4, 5] } }, { h: { values: [1] } }, { Y0: { values: [400, 500] } }, { k: { values: [50] } }, -1),
          [],
          T("Bir ilan sitesinden seçilen aynı model 5 aracın yaşı (x, yıl) ve ilan fiyatı (y, bin TL) tabloda yer alıyor. Yaş ile fiyat arasındaki korelasyon katsayısı r kaçtır?",
            "The table contains the age (x, years) and the listed price (y, thousand TL) of 5 cars of the same model chosen from a listings site. What is the correlation coefficient r between age and price?",
            "Die Tabelle enthält Alter (x, Jahre) und Angebotspreis (y, Tausend TL) von 5 Autos desselben Modells aus einem Anzeigenportal. Wie groß ist der Korrelationskoeffizient r zwischen Alter und Preis?"),
          adim(E.yas, E.fiy)),
      ],
    });
  }
})();
