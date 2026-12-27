// MATEMATİK · 10. sınıf: veri araştırması, ikinci derece ve rasyonel problem modelleri, sayı yargıları (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-veri-problem-sayi-uc.js sayma, deneme ve benzetimle bulur.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "plot");
    const iz = (x, y) => s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.line(X(0), Y(y), X(x), Y(y), "dash"));
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri, iz };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const gir = (tr, en, de) => T(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen.");
  // ölçekli serpme grafiği: eksen değerleri yazılır, kırık eksen kullanılmaz (x0'dan başlayan aralık)
  const serpme = (f, o) => {
    const s = f.svg(320, 214), x0 = 46, y0 = 172, w = 238, h = 140;
    const X = (x) => x0 + ((x - o.xmin) / (o.xmax - o.xmin)) * w, Y = (y) => y0 - (y / o.ymax) * h;
    s.add(f.arrow(x0, y0, x0 + w + 18, y0, "thin", 7), f.arrow(x0, y0, x0, y0 - h - 16, "thin", 7));
    for (const x of o.xt) s.add(f.line(X(x), y0, X(x), y0 + 4, "thin"), f.text(X(x), y0 + 15, String(x), { size: 10 }));
    for (const y of o.yt) s.add(f.line(x0 - 4, Y(y), x0, Y(y), "thin"), f.line(x0, Y(y), x0 + w, Y(y), "dash"), f.text(x0 - 7, Y(y) + 3, String(y), { size: 10, a: "end" }));
    s.add(f.text(x0 + w + 14, y0 + 32, o.xad, { size: 11, a: "end" }), f.text(x0 + 8, 14, o.yad, { size: 11, a: "start" }));
    return { s, X, Y };
  };
  const adim = (top) => { for (const a of [5, 10, 20, 50, 100, 200, 250, 500]) if (top / a <= 5) return a; return 1000; };
  const liste = (top) => Array.from({ length: Math.floor(top / adim(top)) }, (_, i) => (i + 1) * adim(top));

  // ---------- 1) Açık uçlu: veri araştırması ----------
  const OFF = [[1, 1, -1, 1, -1, 1, -1, -1], [1, -1, -1, -1, 1, -1, -1, 1], [1, 1, 1, -1, 1, 1, -1, 1], [-1, 1, -1, 1, -1, -1, 1, -1], [1, 1, -1, 1, 1, -1, 1, 1]];
  const USTTE = OFF.map((o) => o.filter((x) => x > 0).length);
  const DX = [16, 19, 21, 24, 27, 29, 32, 34];
  const AR = [
    // --- sıcaklık ve satış ---
    {
      vars: { m: { values: [3, 4, 5, 6] }, n: { values: [10, 20, 30] }, w: { min: 1, max: 5 }, X: { values: [18, 22, 25, 30] }, t: { values: [23, 26, 28, 33] }, ust: "pick(w, " + USTTE.join(", ") + ")" },
      where: ["X != t"],
      text: gir("Bir büfede sekiz günde öğle sıcaklığı ve satılan dondurma sayısı kaydedilmiş, veriler serpme grafiğinde gösterilmiştir. Eğilim doğrusu A(15, {=15*m+n}) ve B(35, {=35*m+n}) noktalarından geçmektedir.",
        "On eight days a kiosk recorded the noon temperature and the number of ice creams sold; the data are shown in the scatter plot. The trend line passes through A(15, {=15*m+n}) and B(35, {=35*m+n}).",
        "An acht Tagen hat ein Kiosk die Mittagstemperatur und die Zahl verkaufter Eis notiert (Streudiagramm). Die Trendgerade verläuft durch A(15, {=15*m+n}) und B(35, {=35*m+n})."),
      figure: (v, f) => {
        const top = (v.m * 37 + v.n) * 1.18, p = serpme(f, { xmin: 12, xmax: 37, ymax: top, xt: [15, 20, 25, 30, 35], yt: liste(top), xad: L(f, "sıcaklık (°C)", "temperature (°C)", "Temperatur (°C)"), yad: L(f, "satış (adet)", "sales (cones)", "Verkauf (Stück)") });
        const fn = (x) => v.m * x + v.n;
        p.s.add(f.line(p.X(13), p.Y(fn(13)), p.X(36), p.Y(fn(36)), "plot"));
        DX.forEach((x, i) => p.s.add(f.circle(p.X(x), p.Y(fn(x) + OFF[v.w - 1][i] * top * 0.075), 3.2, "dot")));
        [[15, "A"], [35, "B"]].forEach(([x, ad]) => p.s.add(f.circle(p.X(x), p.Y(fn(x)), 3.5, "obj"), et(f, p.X(x) + (ad === "A" ? -8 : 11), p.Y(fn(x)) + (ad === "A" ? -11 : 13), ad)));
        return p.s;
      },
      parts: [
        say(2, "m", ["Eğilim doğrusuna göre sıcaklık 1 °C arttığında satış kaç adet artar?", "According to the trend line, by how many cones do sales rise when the temperature rises by 1 °C?", "Um wie viele Eis steigt der Verkauf laut Trendgerade je 1 °C?"], ["({=35*m+n} − {=15*m+n}) / 20 = {m}.", "({=35*m+n} − {=15*m+n}) / 20 = {m}.", "({=35*m+n} − {=15*m+n}) / 20 = {m}."]),
        say(2, "m * X + n", ["{X} °C sıcaklıkta doğrunun tahmin ettiği satış kaç adettir?", "How many cones does the line predict at {X} °C?", "Wie viele Eis sagt die Gerade bei {X} °C voraus?"], ["y = {m}x + {n}, x = {X} için {=m*X+n}.", "y = {m}x + {n}; for x = {X}: {=m*X+n}.", "y = {m}x + {n}; für x = {X}: {=m*X+n}."]),
        say(2, "ust", ["Sekiz günün kaçında satış, doğrunun tahmininden fazla olmuştur? (A ve B doğru üzerindeki yardımcı noktalardır.)", "On how many of the eight days were sales above the line's prediction? (A and B are helper points on the line.)", "An wie vielen der acht Tage lag der Verkauf über der Vorhersage? (A und B sind Hilfspunkte auf der Geraden.)"], ["Doğrunun üstündeki noktalar sayılır: {ust}.", "Count the points above the line: {ust}.", "Punkte oberhalb der Geraden zählen: {ust}."]),
        say(2, "t", ["Doğruya göre {=m*t+n} dondurma satılması beklenen günün sıcaklığı kaç °C'dir?", "At what temperature (°C) does the line predict sales of {=m*t+n}?", "Bei welcher Temperatur (°C) sagt die Gerade {=m*t+n} Eis voraus?"], ["{m}x + {n} = {=m*t+n}, x = {t}.", "{m}x + {n} = {=m*t+n}, x = {t}.", "{m}x + {n} = {=m*t+n}, x = {t}."]),
        yazi(["Büfeci aynı doğruyla hava −5 °C iken kaç dondurma satacağını tahmin etmek istiyor. Bu tahmin güvenilir mi? Gerekçesiyle açıklayınız.", "The owner wants to use the same line to predict sales at −5 °C. Is this reliable? Explain.", "Die Besitzerin will mit derselben Geraden den Verkauf bei −5 °C vorhersagen. Ist das verlässlich? Begründe."],
          ["Güvenilir değildir. Veriler yalnız yaklaşık 15 °C ile 35 °C arasındadır; bu aralığın dışında ilişki aynı kalmayabilir. Ayrıca −5 °C için doğru {=0-5*m+n} gibi bir sayı verir ve bu {if:n < 5 * m|negatif olduğundan satış sayısı olamaz|gözlenmiş bir duruma dayanmaz}.", "Not reliable. The data lie only between about 15 °C and 35 °C; outside this range the relationship may change. For −5 °C the line gives {=0-5*m+n}, which {if:n < 5 * m|is negative and cannot be a number of sales|rests on no observation}.", "Nicht verlässlich. Die Daten liegen nur zwischen etwa 15 °C und 35 °C; außerhalb kann der Zusammenhang anders sein. Für −5 °C liefert die Gerade {=0-5*m+n}, was {if:n < 5 * m|negativ ist und keine Verkaufszahl sein kann|auf keiner Beobachtung beruht}."],
          [["Güvenilir olmadığını söyler.", "Says it is not reliable.", "Sagt, dass es nicht verlässlich ist."], ["Veri aralığının dışında kalındığını belirtir.", "Notes that it lies outside the data range.", "Nennt, dass es außerhalb des Datenbereichs liegt."], ["Doğrunun verdiği değeri ya da sonucunu yorumlar.", "Interprets the value given by the line.", "Deutet den Wert der Geraden."]]),
      ],
    },
    // --- kütüphane anketi ---
    {
      vars: { c: { min: 16, max: 64, step: 4 }, U: { values: [80, 100] }, k: { values: [3, 4, 5] }, a: "U - c", b: "120 - a", d: "80 - c" },
      where: ["a >= 12", "b >= 12", "d >= 12", "(100 * c) % U == 0"],
      text: gir("Bir okulda 9 ve 10. sınıflardan seçilen 200 öğrenciye, okul kütüphanesinin girişinde \"Kütüphaneyi haftada en az bir kez kullanır mısınız?\" diye sorulmuştur. Sonuçlar tablodadır.",
        "200 students from grades 9 and 10 were asked at the school library entrance whether they use the library at least once a week. The results are in the table.",
        "200 Lernende der 9. und 10. Klasse wurden am Eingang der Schulbibliothek gefragt, ob sie die Bibliothek mindestens einmal pro Woche nutzen. Die Ergebnisse stehen in der Tabelle."),
      figure: (v, f) => {
        const s = f.svg(320, 92);
        tablo(f, s, 10, 8, [80, 110, 110], [["", L(f, "kullanır", "uses", "nutzt"), L(f, "kullanmaz", "does not", "nutzt nicht")], [L(f, "9. sınıf", "grade 9", "Klasse 9"), v.a, v.b], [L(f, "10. sınıf", "grade 10", "Klasse 10"), v.c, v.d]], 25);
        return s;
      },
      parts: [
        say(2, "100 * c / 80", ["10. sınıflardan ankete katılanların yüzde kaçı kütüphaneyi kullanmaktadır?", "What percentage of the grade 10 students asked use the library?", "Wie viel Prozent der befragten Zehntklässler nutzen die Bibliothek?"], ["10. sınıf: {c} + {d} = 80; {c} / 80 = %{=100*c/80}.", "Grade 10: {c} + {d} = 80; {c} / 80 = {=100*c/80}%.", "Klasse 10: {c} + {d} = 80; {c} / 80 = {=100*c/80} %."]),
        say(2, "100 * c / U", ["Kütüphaneyi kullananların yüzde kaçı 10. sınıftadır?", "What percentage of the users are in grade 10?", "Wie viel Prozent der Nutzer sind in Klasse 10?"], ["Kullanan {a} + {c} = {U}; {c} / {U} = %{=100*c/U}.", "Users {a} + {c} = {U}; {c} / {U} = {=100*c/U}%.", "Nutzer {a} + {c} = {U}; {c} / {U} = {=100*c/U} %."]),
        say(2, "b / 2", ["Ankete katılan tüm öğrencilerin yüzde kaçı 9. sınıfta olup kütüphaneyi kullanmamaktadır?", "What percentage of all students asked are in grade 9 and do not use the library?", "Wie viel Prozent aller Befragten sind in Klasse 9 und nutzen die Bibliothek nicht?"], ["{b} / 200 = %{=b/2}.", "{b} / 200 = {=b/2}%.", "{b} / 200 = {=b/2} %."]),
        say(2, "U * k", ["Kullanma oranı okul genelinde de aynı olsaydı, {=200*k} öğrencilik okulda kaç öğrenci kütüphaneyi kullanırdı?", "If the usage rate were the same in the whole school of {=200*k} students, how many would use the library?", "Wie viele würden die Bibliothek nutzen, wenn die Quote an der ganzen Schule mit {=200*k} Lernenden gleich wäre?"], ["{U} / 200 · {=200*k} = {=U*k}.", "{U} / 200 · {=200*k} = {=U*k}.", "{U} / 200 · {=200*k} = {=U*k}."]),
        yazi(["Anketin kütüphane girişinde yapılması sonuçları nasıl etkiler? Daha güvenilir bir örneklem nasıl seçilirdi?", "How does asking at the library entrance affect the results? How could a more reliable sample be chosen?", "Wie beeinflusst die Befragung am Bibliothekseingang das Ergebnis? Wie wählt man eine verlässlichere Stichprobe?"],
          ["Örneklem yanlıdır: kütüphane girişinden geçenler büyük olasılıkla kütüphaneyi kullananlardır, bu yüzden kullanma oranı olduğundan yüksek çıkar. Öğrenciler okulun tüm listesinden rastgele (her sınıftan sayısıyla orantılı) seçilmelidir.", "The sample is biased: people at the library entrance are likely to be users, so the usage rate comes out too high. Students should be chosen at random from the whole school list, in proportion to class sizes.", "Die Stichprobe ist verzerrt: Am Bibliothekseingang trifft man eher Nutzer, die Quote wird zu hoch. Man sollte zufällig aus der ganzen Schülerliste wählen, anteilig je Klasse."],
          [["Yanlılık olduğunu söyler.", "Says the sample is biased.", "Nennt die Verzerrung."], ["Oranın yüksek çıkacağını açıklar.", "Explains that the rate is too high.", "Erklärt, dass die Quote zu hoch wird."], ["Rastgele ya da orantılı seçim önerir.", "Suggests random or proportional sampling.", "Schlägt Zufalls- oder Quotenauswahl vor."]]),
      ],
    },
    // --- ikinci el araba ---
    {
      vars: { e: { values: [40, 50, 60] }, z: { values: [15, 16, 18, 20] }, q: { values: [4, 6, 7, 9] }, yas: { values: [3, 5, 10, 11] } },
      where: ["q != yas"],
      text: gir("Aynı model ikinci el otomobillerin yaşı ile satış fiyatı serpme grafiğinde gösterilmiştir. Eğilim doğrusu A(2, {=e*(z-2)}) ve B(8, {=e*(z-8)}) noktalarından geçiyor (fiyat bin TL).",
        "The scatter plot shows age and price of used cars of the same model. The trend line passes through A(2, {=e*(z-2)}) and B(8, {=e*(z-8)}) (price in thousand TL).",
        "Das Streudiagramm zeigt Alter und Preis gebrauchter Autos eines Modells. Die Trendgerade verläuft durch A(2, {=e*(z-2)}) und B(8, {=e*(z-8)}) (Preis in Tausend TL)."),
      figure: (v, f) => {
        const top = v.e * v.z * 1.05, p = serpme(f, { xmin: 0, xmax: 10, ymax: top, xt: [2, 4, 6, 8, 10], yt: liste(top), xad: L(f, "yaş (yıl)", "age (years)", "Alter (Jahre)"), yad: L(f, "fiyat (bin TL)", "price (thousand TL)", "Preis (Tsd. TL)") });
        const fn = (x) => v.e * (v.z - x);
        p.s.add(f.line(p.X(0.5), p.Y(fn(0.5)), p.X(9.5), p.Y(fn(9.5)), "plot"));
        [[1, 1], [3, -1], [4, 1], [5, -1], [7, 1], [9, -1]].forEach(([x, i]) => p.s.add(f.circle(p.X(x), p.Y(fn(x) + i * top * 0.05), 3.2, "dot")));
        [[2, "A"], [8, "B"]].forEach(([x, ad]) => p.s.add(f.circle(p.X(x), p.Y(fn(x)), 3.5, "obj"), et(f, p.X(x), p.Y(fn(x)) - 14, ad)));
        return p.s;
      },
      parts: [
        say(2, "e", ["Doğruya göre otomobilin fiyatı her yıl kaç bin TL azalır?", "According to the line, how much does the price fall each year (thousand TL)?", "Um wie viel Tausend TL sinkt der Preis laut Gerade pro Jahr?"], ["({=e*(z-2)} − {=e*(z-8)}) / 6 = {e} bin TL.", "({=e*(z-2)} − {=e*(z-8)}) / 6 = {e} thousand TL.", "({=e*(z-2)} − {=e*(z-8)}) / 6 = {e} Tsd. TL."]),
        say(2, "e * (z - yas)", ["{yas} yaşındaki bir otomobilin tahmini fiyatı kaç bin TL'dir?", "What is the predicted price (thousand TL) of a car aged {yas} years?", "Wie hoch ist der vorhergesagte Preis (Tsd. TL) bei {yas} Jahren?"], ["y = {=e*z} − {e}x; x = {yas} için {=e*(z-yas)}.", "y = {=e*z} − {e}x; for x = {yas}: {=e*(z-yas)}.", "y = {=e*z} − {e}x; für x = {yas}: {=e*(z-yas)}."]),
        say(2, "q", ["Doğruya göre fiyatı {=e*(z-q)} bin TL olan otomobil kaç yaşındadır?", "According to the line, how old is a car priced at {=e*(z-q)} thousand TL?", "Wie alt ist laut Gerade ein Auto mit dem Preis {=e*(z-q)} Tsd. TL?"], ["{=e*z} − {e}x = {=e*(z-q)}, x = {q}.", "{=e*z} − {e}x = {=e*(z-q)}, x = {q}.", "{=e*z} − {e}x = {=e*(z-q)}, x = {q}."]),
        say(2, "z", ["Doğru uzatılırsa tahmini fiyat kaçıncı yaşta sıfır olur?", "If the line is extended, at what age does the predicted price become zero?", "Bei welchem Alter wird der vorhergesagte Preis null, wenn man die Gerade verlängert?"], ["{=e*z} − {e}x = 0, x = {z}.", "{=e*z} − {e}x = 0, x = {z}.", "{=e*z} − {e}x = 0, x = {z}."]),
        yazi(["{=z+3} yaşındaki bir otomobil için doğru {=0-3*e} bin TL değerini veriyor. Bu sonuç modelin hangi sınırını gösterir? Açıklayınız.", "For a car aged {=z+3} years the line gives {=0-3*e} thousand TL. Which limitation of the model does this show? Explain.", "Für {=z+3} Jahre liefert die Gerade {=0-3*e} Tsd. TL. Welche Grenze des Modells zeigt das? Erkläre."],
          ["Fiyat negatif olamaz. Doğrusal eğilim yalnız verilerin bulunduğu yaş aralığında (yaklaşık 1–9 yıl) kullanılabilir; yaşlı otomobillerde değer kaybı yavaşlar, fiyat sıfırın altına inmez.", "A price cannot be negative. The linear trend applies only within the observed ages (about 1–9 years); older cars lose value more slowly and never fall below zero.", "Ein Preis kann nicht negativ sein. Der lineare Trend gilt nur im beobachteten Altersbereich (etwa 1–9 Jahre); ältere Autos verlieren langsamer an Wert."],
          [["Negatif fiyatın anlamsız olduğunu söyler.", "Says a negative price is meaningless.", "Sagt, dass ein negativer Preis sinnlos ist."], ["Veri aralığını belirtir.", "Names the data range.", "Nennt den Datenbereich."], ["Aralık dışına genellemenin yapılamayacağını açıklar.", "Explains that one cannot extrapolate.", "Erklärt, dass man nicht extrapolieren darf."]]),
      ],
    },
    // --- tabakalı örneklem ---
    {
      vars: { s9: { values: [15, 20, 25, 30, 35] }, s10: "50 - s9", y9: { min: 4, max: 30 }, y10: { min: 4, max: 30 } },
      where: ["y9 < s9 - 2", "y10 < s10 - 2", "(500 * y10) % s10 == 0", "abs(500 * y10 / s10 - 10 * (y9 + y10)) >= 20"],
      text: gir("Bir lisede 9. sınıfta {=10*s9}, 10. sınıfta {=10*s10} öğrenci vardır. Okula servisle gelme durumu, her sınıftan öğrenci sayısıyla orantılı seçilen toplam 50 öğrenciye sorulmuştur. Tabloda \"evet\" sayıları verilmiştir.",
        "A high school has {=10*s9} students in grade 9 and {=10*s10} in grade 10. A total of 50 students, chosen in proportion to the grade sizes, were asked whether they come by school bus. The table gives the number of yes answers.",
        "Ein Gymnasium hat {=10*s9} Lernende in Klasse 9 und {=10*s10} in Klasse 10. Insgesamt 50 Lernende, anteilig je Klasse gewählt, wurden gefragt, ob sie mit dem Schulbus kommen. Die Tabelle zeigt die Ja-Antworten."),
      figure: (v, f) => {
        const s = f.svg(320, 92);
        tablo(f, s, 20, 8, [90, 100, 90], [[L(f, "sınıf", "grade", "Klasse"), L(f, "öğrenci sayısı", "students", "Lernende"), L(f, "evet", "yes", "ja")], ["9", 10 * v.s9, v.y9], ["10", 10 * v.s10, v.y10]], 25);
        return s;
      },
      parts: [
        say(2, "s9", ["50 kişilik örnekleme 9. sınıftan kaç öğrenci seçilmiştir?", "How many of the 50 sampled students are from grade 9?", "Wie viele der 50 Befragten sind aus Klasse 9?"], ["50 · {=10*s9} / 500 = {s9}.", "50 · {=10*s9} / 500 = {s9}.", "50 · {=10*s9} / 500 = {s9}."]),
        say(2, "2 * (y9 + y10)", ["Örneklemdeki öğrencilerin yüzde kaçı \"evet\" demiştir?", "What percentage of the sample answered yes?", "Wie viel Prozent der Stichprobe antworteten mit Ja?"], ["({y9} + {y10}) / 50 = %{=2*(y9+y10)}.", "({y9} + {y10}) / 50 = {=2*(y9+y10)}%.", "({y9} + {y10}) / 50 = {=2*(y9+y10)} %."]),
        say(2, "10 * (y9 + y10)", ["Bu örnekleme göre okulda servisle gelen öğrenci sayısı kaç olarak tahmin edilir?", "Using this sample, how many students in the school come by bus?", "Wie viele Lernende kommen demnach insgesamt mit dem Bus?"], ["500 · {=2*(y9+y10)} / 100 = {=10*(y9+y10)}.", "500 · {=2*(y9+y10)} / 100 = {=10*(y9+y10)}.", "500 · {=2*(y9+y10)} / 100 = {=10*(y9+y10)}."]),
        say(2, "500 * y10 / s10", ["Yalnız 10. sınıftan sorulanların oranı tüm okula uygulansaydı kaç öğrenci tahmin edilirdi?", "If only the grade 10 rate were applied to the whole school, what would the estimate be?", "Welche Schätzung ergäbe sich, wenn man nur die Quote der Klasse 10 auf die Schule übertrüge?"], ["500 · {y10} / {s10} = {=500*y10/s10}.", "500 · {y10} / {s10} = {=500*y10/s10}.", "500 · {y10} / {s10} = {=500*y10/s10}."]),
        yazi(["İki tahmin farklı çıkmıştır. Yalnız bir sınıftan örnek almak neden yanıltıcı olabilir? Orantılı seçimin yararını açıklayınız.", "The two estimates differ. Why can sampling only one grade mislead? Explain the benefit of proportional sampling.", "Die beiden Schätzungen unterscheiden sich. Warum kann eine Stichprobe aus nur einer Klassenstufe täuschen? Erkläre den Nutzen anteiliger Auswahl."],
          ["İki sınıfta servisle gelme oranı farklıdır (9. sınıf {y9}/{s9}, 10. sınıf {y10}/{s10}). Yalnız bir sınıf tüm okulu temsil etmez. Her sınıftan öğrenci sayısıyla orantılı seçim, grupların okuldaki ağırlığını koruyarak daha güvenilir tahmin verir.", "The two grades have different bus rates (grade 9 {y9}/{s9}, grade 10 {y10}/{s10}), so one grade does not represent the school. Proportional selection keeps each group's weight and gives a more reliable estimate.", "Die Quoten beider Stufen unterscheiden sich (Klasse 9 {y9}/{s9}, Klasse 10 {y10}/{s10}); eine Stufe steht nicht für die Schule. Anteilige Auswahl wahrt die Gewichte und liefert eine verlässlichere Schätzung."],
          [["Sınıflar arasındaki oran farkını gösterir.", "Shows the difference between grades.", "Zeigt den Unterschied der Stufen."], ["Tek sınıfın okulu temsil etmediğini söyler.", "Says one grade does not represent the school.", "Sagt, dass eine Stufe nicht repräsentativ ist."], ["Orantılı seçimin ağırlıkları koruduğunu açıklar.", "Explains that proportional sampling keeps the weights.", "Erklärt, dass anteilige Auswahl die Gewichte wahrt."]]),
      ],
    },
    // --- ortalama noktası ---
    {
      vars: { m: { values: [3, 4, 5, 6] }, h: { min: 0, max: 3 }, o: { values: [56, 58, 60, 62, 64, 66] }, w: { min: 1, max: 3 }, X: { min: 6, max: 9 }, ikisi: "pick(w, 3, 2, 1)" },
      where: ["X != 4 + h"],
      text: gir("Altı öğrencinin haftalık ders çalışma süreleri ve deneme sınavı puanları tabloda verilmiştir. Eğilim doğrusu, ortalama süre ile ortalama puanın oluşturduğu noktadan geçmekte ve eğimi {m} olmaktadır.",
        "The table gives the weekly study hours and practice-test scores of six students. The trend line passes through the point (mean hours, mean score) and has slope {m}.",
        "Die Tabelle zeigt wöchentliche Lernstunden und Testpunkte von sechs Lernenden. Die Trendgerade geht durch den Punkt (mittlere Stunden, mittlere Punktzahl) und hat die Steigung {m}."),
      figure: (v, f) => {
        const s = f.svg(320, 76), xs = [1, 2, 4, 5, 6, 6].map((t) => t + v.h), ys = [[-14, -10, -2, 4, 10, 12], [-12, -8, 4, -4, 8, 12], [-6, -10, 14, -2, -1, 5]][v.w - 1].map((t) => t + v.o);
        tablo(f, s, 10, 8, [72, 38, 38, 38, 38, 38, 38], [[L(f, "saat", "hours", "Stunden"), ...xs], [L(f, "puan", "score", "Punkte"), ...ys]], 28);
        return s;
      },
      parts: [
        say(2, "4 + h", ["Ortalama çalışma süresi kaç saattir?", "What is the mean study time in hours?", "Wie groß ist die mittlere Lernzeit in Stunden?"], ["({=1+h} + {=2+h} + {=4+h} + {=5+h} + {=6+h} + {=6+h}) / 6 = {=4+h}.", "({=1+h} + {=2+h} + {=4+h} + {=5+h} + {=6+h} + {=6+h}) / 6 = {=4+h}.", "({=1+h} + {=2+h} + {=4+h} + {=5+h} + {=6+h} + {=6+h}) / 6 = {=4+h}."]),
        say(2, "o", ["Ortalama puan kaçtır?", "What is the mean score?", "Wie groß ist die mittlere Punktzahl?"], ["Puanların toplamı {=6*o}; ortalama {o}.", "The scores add up to {=6*o}; mean {o}.", "Summe der Punkte {=6*o}; Mittel {o}."]),
        say(2, "o + m * (X - 4 - h)", ["Doğruya göre haftada {X} saat çalışan bir öğrencinin tahmini puanı kaçtır?", "What score does the line predict for {X} study hours a week?", "Welche Punktzahl sagt die Gerade für {X} Stunden voraus?"], ["{o} + {m} · ({X} − {=4+h}) = {=o+m*(X-4-h)}.", "{o} + {m} · ({X} − {=4+h}) = {=o+m*(X-4-h)}.", "{o} + {m} · ({X} − {=4+h}) = {=o+m*(X-4-h)}."]),
        say(2, "ikisi", ["Hem süresi hem puanı ortalamanın üstünde olan kaç öğrenci vardır?", "How many students are above the mean in both time and score?", "Wie viele Lernende liegen bei Zeit und Punkten über dem Mittel?"], ["Süresi {=4+h} saatten fazla olup puanı {o} değerinden büyük olanlar: {ikisi}.", "More than {=4+h} hours and a score above {o}: {ikisi}.", "Mehr als {=4+h} Stunden und mehr als {o} Punkte: {ikisi}."]),
        yazi(["Elif \"Grafik artan olduğuna göre daha uzun çalışmak her öğrencinin puanını kesinlikle artırır\" diyor. Bu görüşü değerlendiriniz.", "Elif says: since the trend rises, studying longer surely raises every student's score. Judge this claim.", "Elif sagt: Weil der Trend steigt, erhöht längeres Lernen bei jedem sicher die Punkte. Beurteile die Aussage."],
          ["Kesin değildir. Doğru yalnız genel eğilimi gösterir; tek tek öğrenciler doğrunun altında ya da üstünde olabilir. Ayrıca ilişki görülmesi neden–sonuç kanıtlamaz (uyku, ön bilgi gibi başka etkenler vardır) ve altı kişilik veri küçüktür.", "Not certain. The line shows only the overall trend; individual students can lie below or above it. A relationship does not prove cause (sleep or prior knowledge also matter), and six students are a small sample.", "Nicht sicher. Die Gerade zeigt nur den Gesamttrend; Einzelne können darunter oder darüber liegen. Ein Zusammenhang beweist keine Ursache (Schlaf, Vorwissen), und sechs Personen sind wenig."],
          [["Eğilimin bireyler için kesinlik vermediğini söyler.", "Says the trend gives no certainty for individuals.", "Sagt, dass der Trend für Einzelne nichts sichert."], ["İlişki ile neden–sonucu ayırır.", "Distinguishes association from cause.", "Trennt Zusammenhang und Ursache."], ["Verinin küçüklüğünü ya da başka etkenleri belirtir.", "Mentions the small sample or other factors.", "Nennt kleine Stichprobe oder andere Faktoren."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-veri-arastirma", topic: "mat-veri", level: 2, type: "yazili", ...AR[0], scenarios: [{}, ...AR.slice(1)] });

  // ---------- 2) Problem: ikinci derece ve rasyonel model ----------
  const PZ = [
    // --- akıntı ---
    K({ q: { min: 5, max: 12 }, x: { min: 1, max: 4 }, t1: { min: 2, max: 8 }, v: "q + x", p: "q + 2 * x", d: "p * t1", Tt: "t1 + d / q", d1: "v - 2 * d / Tt", d2: "v - x", d3: "v + x", d4: "2 * x" }, ["(p * t1) % q == 0", "d <= 150", "Tt <= 20"],
      T("Durgun sudaki hızı {v} km/sa olan bir tekne, akıntılı bir nehirde {d} km aşağı gidip aynı yoldan geri dönüyor. Yolculuk toplam {Tt} saat sürdüğüne göre akıntının hızı kaç km/sa'tir?",
        "A boat with speed {v} km/h in still water goes {d} km downstream in a river and returns the same way. The whole trip takes {Tt} hours. What is the speed of the current in km/h?",
        "Ein Boot fährt in stehendem Wasser {v} km/h. Es fährt {d} km flussabwärts und denselben Weg zurück. Die Fahrt dauert {Tt} Stunden. Wie schnell fließt der Fluss in km/h?"),
      L3(["{d} / ({v} + a) + {d} / ({v} − a) = {Tt}.", "{=2*d} · {v} = {Tt} · ({=v*v} − a²).", "a² = {=x*x}, a = {x} km/sa."],
        ["{d} / ({v} + a) + {d} / ({v} − a) = {Tt}.", "{=2*d} · {v} = {Tt} · ({=v*v} − a²).", "a² = {=x*x}, a = {x} km/h."],
        ["{d} / ({v} + a) + {d} / ({v} − a) = {Tt}.", "{=2*d} · {v} = {Tt} · ({=v*v} − a²).", "a² = {=x*x}, a = {x} km/h."]),
      { unit: T("km/sa", "km/h", "km/h"), kesir: true, figure: (v, f) => {
        const s = f.svg(320, 130);
        s.add(f.rect(10, 34, 300, 60, "liq"), f.line(10, 34, 310, 34, "ln"), f.line(10, 94, 310, 94, "ln"));
        [44, 130, 216].forEach((x) => s.add(f.arrow(x, 80, x + 50, 80, "thin", 6)));
        s.add(f.circle(34, 58, 6, "obj"), f.circle(286, 58, 6, "obj"), f.arrow(46, 52, 274, 52, "plot", 8), f.arrow(274, 66, 46, 66, "dash", 8));
        s.add(f.dimH(34, 286, 22, v.d + " km"), f.text(160, 112, L(f, "küçük oklar: akıntı yönü", "small arrows: current", "kleine Pfeile: Strömung"), { size: 11 }));
        return s;
      } }),
    // --- otel fiyatı ---
    K({ n: { values: [40, 48, 60, 80] }, p: { values: [600, 700, 800, 900, 1000, 1100] }, g: { values: [100, 200, 300] }, k: "n / 4 - (p - g) / 100", x: "p + 50 * k", d1: "x - g / 2", d2: "50 * k", d3: "p + 100 * k", d4: "p + 25 * n / 2" }, ["k >= 2", "k < n / 2"],
      T("Bir otelin {n} odası, gecelik {p} TL'den tamamen dolmaktadır. Fiyat her 50 TL artırıldığında 2 oda boş kalmaktadır. Dolu her odanın otele gecelik {g} TL gideri vardır, boş odanın gideri yoktur. Gecelik kârın en büyük olması için oda fiyatı kaç TL olmalıdır?",
        "A hotel has {n} rooms, all booked at {p} TL per night. Each 50 TL price increase leaves 2 rooms empty. Every occupied room costs the hotel {g} TL per night, empty rooms cost nothing. Which room price in TL maximises the nightly profit?",
        "Ein Hotel hat {n} Zimmer, bei {p} TL pro Nacht alle belegt. Je 50 TL Preiserhöhung bleiben 2 Zimmer leer. Jedes belegte Zimmer kostet das Hotel {g} TL pro Nacht. Bei welchem Zimmerpreis (TL) ist der Gewinn pro Nacht am größten?"),
      L3(["x kez artışta kâr: ({=p-g} + 50x)({n} − 2x).", "Kökler x = −{=(p-g)/50} ve x = {=n/2}; en büyük değer ortada: x = {k}.", "Fiyat {p} + 50 · {k} = {x} TL."],
        ["After x increases the profit is ({=p-g} + 50x)({n} − 2x).", "Roots x = −{=(p-g)/50} and x = {=n/2}; the maximum lies midway: x = {k}.", "Price {p} + 50 · {k} = {x} TL."],
        ["Nach x Erhöhungen ist der Gewinn ({=p-g} + 50x)({n} − 2x).", "Nullstellen x = −{=(p-g)/50} und x = {=n/2}; das Maximum liegt in der Mitte: x = {k}.", "Preis {p} + 50 · {k} = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 128);
        tablo(f, s, 30, 8, [140, 120], [[L(f, "oda fiyatı (TL)", "room price (TL)", "Zimmerpreis (TL)"), L(f, "dolu oda", "rooms booked", "belegte Zimmer")], [v.p, v.n], [v.p + 50, v.n - 2], [v.p + 100, v.n - 4]], 24);
        s.add(f.text(160, 122, L(f, "gider: dolu oda başına", "cost per occupied room:", "Kosten je belegtem Zimmer:") + " " + v.g + " TL", { size: 11 }));
        return s;
      } }),
    // --- durma mesafesi ---
    K({ a: { values: [4, 5] }, b: { values: [150, 160, 200, 250] }, x: { min: 40, max: 120, step: 10 }, D: "x / a + x * x / b", d1: "a * D", d2: "round(sqrt(b * D))", d3: "x + b / a", d4: "b / a" }, ["b % a == 0", "(x * b + x * x * a) % (a * b) == 0"],
      T("Bir otomobilin hızı v km/sa iken durma mesafesi d = v/{a} + v²/{b} metredir. Durma mesafesinin {D} metreyi geçmemesi için hız en çok kaç km/sa olabilir?",
        "At speed v km/h a car's stopping distance is d = v/{a} + v²/{b} metres. What is the greatest speed in km/h for which the stopping distance does not exceed {D} metres?",
        "Bei v km/h beträgt der Anhalteweg d = v/{a} + v²/{b} Meter. Wie groß darf die Geschwindigkeit in km/h höchstens sein, damit der Weg {D} Meter nicht übersteigt?"),
      L3(["v/{a} + v²/{b} ≤ {D} eşitsizliği {=b} ile çarpılır: v² + {=b/a}v − {=b*D} ≤ 0.", "(v − {x})(v + {=x+b/a}) ≤ 0 ve v > 0: en çok {x} km/sa."],
        ["Multiply v/{a} + v²/{b} ≤ {D} by {b}: v² + {=b/a}v − {=b*D} ≤ 0.", "(v − {x})(v + {=x+b/a}) ≤ 0 with v > 0: at most {x} km/h."],
        ["v/{a} + v²/{b} ≤ {D} mit {b} multiplizieren: v² + {=b/a}v − {=b*D} ≤ 0.", "(v − {x})(v + {=x+b/a}) ≤ 0 und v > 0: höchstens {x} km/h."]),
      { unit: T("km/sa", "km/h", "km/h"), figure: (v, f) => {
        const s = f.svg(320, 108);
        s.add(f.line(10, 72, 310, 72, "ln thick"), f.rect(16, 46, 52, 18, "liq2"), f.rect(28, 34, 28, 12, "liq2"), f.circle(28, 67, 5, "dot"), f.circle(56, 67, 5, "dot"), f.arrow(74, 52, 108, 52, "plot", 7), et(f, 92, 40, "v"));
        s.add(f.line(280, 30, 280, 72, "ln thick"), f.rect(262, 30, 36, 16, "liq3"), f.dimH(68, 280, 90, "d ≤ " + v.D + " m", true));
        return s;
      } }),
    // --- dolduran ve boşaltan boru ---
    K({ x: { min: 3, max: 24 }, g: { min: 1, max: 12 }, Tt: "x * (x + g) / g", d1: "x + g", d2: "Tt - g", d3: "Tt / g", d4: "2 * x" }, ["(x * (x + g)) % g == 0", "Tt <= 80"],
      T("Bir musluk boş havuzu x saatte dolduruyor. Dipteki boşaltma borusu dolu havuzu, musluğun doldurma süresinden {g} saat daha uzun sürede boşaltıyor. Musluk ile boru birlikte açıkken boş havuz {Tt} saatte doluyor. x kaçtır?",
        "A tap fills an empty pool in x hours. The drain takes {g} hours longer than that to empty the full pool. With tap and drain both open, the empty pool fills in {Tt} hours. What is x?",
        "Ein Hahn füllt ein leeres Becken in x Stunden. Der Abfluss braucht {g} Stunden länger, um das volle Becken zu leeren. Sind Hahn und Abfluss offen, füllt sich das leere Becken in {Tt} Stunden. Wie groß ist x?"),
      L3(["Saatte 1/x dolar, 1/(x + {g}) boşalır: 1/x − 1/(x + {g}) = 1/{Tt}.", "x(x + {g}) = {=g*Tt}; (x − {x})(x + {=x+g}) = 0.", "x = {x}."],
        ["Per hour 1/x fills and 1/(x + {g}) drains: 1/x − 1/(x + {g}) = 1/{Tt}.", "x(x + {g}) = {=g*Tt}; (x − {x})(x + {=x+g}) = 0.", "x = {x}."],
        ["Je Stunde fließt 1/x zu und 1/(x + {g}) ab: 1/x − 1/(x + {g}) = 1/{Tt}.", "x(x + {g}) = {=g*Tt}; (x − {x})(x + {=x+g}) = 0.", "x = {x}."]),
      { kesir: true, figure: (v, f) => {
        const s = f.svg(320, 150);
        s.add(f.rect(90, 62, 150, 52, "liq"), f.polyline([[90, 40], [90, 114], [240, 114], [240, 40]], "ln thick"), f.polyline([[40, 24], [118, 24], [118, 36]], "ln thick"), f.arrow(118, 38, 118, 58, "plot", 7), f.polyline([[240, 108], [268, 108]], "ln thick"), f.arrow(268, 108, 268, 134, "plot", 7));
        s.add(f.text(40, 16, L(f, "musluk: x saat", "tap: x hours", "Hahn: x Std."), { size: 11, a: "start" }), f.text(258, 134, L(f, "boru: x + ", "drain: x + ", "Abfluss: x + ") + v.g + L(f, " saat", " hours", " Std."), { size: 11, a: "end" }));
        return s;
      } }),
    // --- yağmur oluğu ---
    K({ W: { values: [20, 40, 60, 80, 100] }, U: { min: 2, max: 9 }, x: "W * W * U / 80", d1: "2 * x", d2: "x / 2", d3: "10 * x", d4: "4 * x" }, [],
      T("{W} cm genişliğinde dikdörtgen bir sac şeridin iki uzun kenarı eşit genişlikte dik olarak yukarı kıvrılarak üstü açık bir oluk yapılıyor. Oluğun uzunluğu {U} m'dir. Oluğun alabileceği en çok su kaç litredir?",
        "The two long edges of a sheet metal strip {W} cm wide are bent up at right angles by the same width to form an open gutter {U} m long. What is the greatest volume of water in litres it can hold?",
        "Die beiden langen Ränder eines {W} cm breiten Blechstreifens werden um dieselbe Breite senkrecht hochgebogen; es entsteht eine offene Rinne von {U} m Länge. Wie viel Liter Wasser fasst sie höchstens?"),
      L3(["Kıvrılan genişlik a ise kesit alanı a({W} − 2a).", "Alan a = {=W/4} cm için en büyüktür: {=W/4} · {=W/2} = {=W*W/8} cm².", "Hacim {=W*W/8} · {=100*U} = {=W*W*U*25/2} cm³ = {x} L."],
        ["With bent width a the cross-section is a({W} − 2a).", "It is largest at a = {=W/4} cm: {=W/4} · {=W/2} = {=W*W/8} cm².", "Volume {=W*W/8} · {=100*U} = {=W*W*U*25/2} cm³ = {x} L."],
        ["Bei hochgebogener Breite a ist der Querschnitt a({W} − 2a).", "Am größten bei a = {=W/4} cm: {=W/4} · {=W/2} = {=W*W/8} cm².", "Volumen {=W*W/8} · {=100*U} = {=W*W*U*25/2} cm³ = {x} L."]),
      { unit: "L", figure: (v, f) => {
        const s = f.svg(320, 130);
        s.add(f.line(24, 30, 144, 30, "ln thick"), f.dimH(24, 144, 52, v.W + " cm", true), f.arrow(158, 40, 186, 40, "ln", 7));
        s.add(f.polyline([[210, 24], [210, 68], [284, 68], [284, 24]], "ln thick"), et(f, 202, 50, "a", { a: "end" }), et(f, 292, 50, "a", { a: "start" }), et(f, 247, 84, "?"));
        s.add(f.text(160, 118, L(f, "oluk boyu", "gutter length", "Rinnenlänge") + " " + v.U + " m", { size: 11 }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-zor-uc", topic: "mat-problemler", level: 3, ...PZ[0], scenarios: [{}, ...PZ.slice(1)] });

  // ---------- 3) Sayı yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps, figure) => ({ vars: { ...vars, ...FL }, where, text, statements, steps, figure });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const incele = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");
  const SY = [
    // --- dört basamaklı kart ---
    yargi({ N: { min: 1000, max: 9999 } }, ["N % 2 == 0 || N % 3 == 0 || N % 11 == 0"],
      incele("Bir kartın üzerinde {N} sayısı yazılıdır (şekil).", "A card shows the number {N} (figure).", "Auf einer Karte steht die Zahl {N} (Abbildung)."),
      [B(`Karttaki sayı 6 ile ${sb("s1", "tam bölünür", "tam bölünmez")}.`, `The number on the card is ${sb("s1", "divisible", "not divisible")} by 6.`, `Die Zahl auf der Karte ist ${sb("s1", "durch 6 teilbar", "nicht durch 6 teilbar")}.`, "(s1 == 1 && N % 6 == 0) || (s1 == 0 && N % 6 != 0)"),
        B("Karttaki sayının 9 ile bölümünden kalan {=(N % 9 + 1 - s2) % 9} olur.", "The remainder of the number on division by 9 is {=(N % 9 + 1 - s2) % 9}.", "Der Rest der Zahl bei Division durch 9 ist {=(N % 9 + 1 - s2) % 9}.", "s2 == 1"),
        B(`Karttaki sayı 11 ile ${sb("s3", "tam bölünür", "tam bölünmez")}.`, `The number on the card is ${sb("s3", "divisible", "not divisible")} by 11.`, `Die Zahl auf der Karte ist ${sb("s3", "durch 11 teilbar", "nicht durch 11 teilbar")}.`, "(s3 == 1 && N % 11 == 0) || (s3 == 0 && N % 11 != 0)")],
      L3(["6 ile bölünme için sayı hem 2 hem 3 ile bölünmelidir; sayı 6 ile {if:N % 6 == 0|bölünür|bölünmez}.", "9 ile kalan rakamlar toplamından bulunur: {=N % 9}.", "11 ile bölümden kalan {=N % 11}; sayı 11 ile {if:N % 11 == 0|bölünür|bölünmez}."],
        ["Divisibility by 6 needs divisibility by 2 and 3; the number is {if:N % 6 == 0|divisible|not divisible} by 6.", "The remainder by 9 comes from the digit sum: {=N % 9}.", "The remainder by 11 is {=N % 11}; the number is {if:N % 11 == 0|divisible|not divisible} by 11."],
        ["Teilbarkeit durch 6 verlangt Teilbarkeit durch 2 und 3; die Zahl ist {if:N % 6 == 0|teilbar|nicht teilbar}.", "Der Rest bei 9 folgt aus der Quersumme: {=N % 9}.", "Der Rest bei 11 ist {=N % 11}; die Zahl ist {if:N % 11 == 0|teilbar|nicht teilbar}."]),
      (v, f) => {
        const s = f.svg(320, 84);
        String(v.N).split("").forEach((r, i) => { kutu(f, s, 88 + i * 38, 14, 34, 48, "liq"); s.add(f.text(105 + i * 38, 47, r, { size: 22, cls: "b" })); });
        return s;
      }),
    // --- iki feribot ---
    yargi({ g: { values: [2, 3, 4, 5, 6] }, i: { min: 1, max: 8 }, m: "pick(i, 2, 2, 3, 3, 4, 5, 5, 3)", n: "pick(i, 3, 5, 4, 5, 5, 6, 7, 7)", a: "g * m", b: "g * n", E: "g * m * n" }, ["a >= 6", "E <= 240"],
      incele("Bir limandan A feribotu {a} dakikada bir, B feribotu {b} dakikada bir kalkmaktadır. İki feribot saat 07.00'de birlikte kalkmıştır (şekil).", "Ferry A leaves a port every {a} minutes and ferry B every {b} minutes. Both left together at 07:00 (figure).", "Fähre A legt alle {a} Minuten ab, Fähre B alle {b} Minuten. Um 07.00 Uhr sind beide gemeinsam abgefahren (Abbildung)."),
      [B("İki feribot bundan sonra ilk kez {if:s1 == 1|{E}|{=a*b}} dakika sonra yine birlikte kalkar.", "The next time both leave together is after {if:s1 == 1|{E}|{=a*b}} minutes.", "Das nächste gemeinsame Ablegen ist nach {if:s1 == 1|{E}|{=a*b}} Minuten.", "s1 == 1"),
        B("07.00 ile 19.00 arasında (iki saat de dahil) feribotlar {=floor(720 / E) + s2} kez birlikte kalkar.", "Between 07:00 and 19:00 (both included) they leave together {=floor(720 / E) + s2} times.", "Zwischen 07.00 und 19.00 Uhr (beide eingeschlossen) legen sie {=floor(720 / E) + s2}-mal gemeinsam ab.", "s2 == 1"),
        B("Kalkış aralıklarının en büyük ortak böleni {=g + 1 - s3} olur.", "The greatest common divisor of the two intervals is {=g + 1 - s3}.", "Der größte gemeinsame Teiler der beiden Takte ist {=g + 1 - s3}.", "s3 == 1")],
      L3(["EBOB({a}, {b}) = {g}, EKOK({a}, {b}) = {E}.", "720 dakikada EKOK katları: {=floor(720 / E)}; 07.00 da sayılınca {=floor(720 / E) + 1} kez.", "İlk ortak kalkış {E} dakika sonradır."],
        ["gcd({a}, {b}) = {g}, lcm({a}, {b}) = {E}.", "In 720 minutes there are {=floor(720 / E)} multiples of the lcm; with 07:00 that makes {=floor(720 / E) + 1}.", "The next joint departure is after {E} minutes."],
        ["ggT({a}, {b}) = {g}, kgV({a}, {b}) = {E}.", "In 720 Minuten liegen {=floor(720 / E)} Vielfache des kgV; mit 07.00 Uhr sind es {=floor(720 / E) + 1}.", "Das nächste gemeinsame Ablegen ist nach {E} Minuten."]),
      (v, f) => {
        // yalnız ilk sefer aralığı çizilir: ortak kalkış anı şekilden okunmaz
        const s = f.svg(320, 112), tm = Math.max(v.a, v.b) * 1.15, X = (t) => 46 + (t / tm) * 236;
        [[34, v.a, "A"], [78, v.b, "B"]].forEach(([y, d, ad]) => {
          s.add(f.line(46, y, 286, y, "ln"), f.line(286, y, 306, y, "dash"), et(f, 24, y + 4, ad), f.circle(X(0), y, 3.5, "dot"), f.circle(X(d), y, 3.5, "dot"), f.dimH(X(0), X(d), y - 16, d + L(f, " dk", " min", " min")));
        });
        s.add(f.text(46, 102, "07.00", { size: 11 }));
        return s;
      }),
    // --- zemin döşeme ---
    yargi({ g: { values: [4, 6, 8, 10, 12] }, i: { min: 1, max: 8 }, m: "pick(i, 3, 4, 5, 5, 6, 7, 7, 8)", n: "pick(i, 2, 3, 3, 4, 5, 4, 5, 5)", a: "g * m", b: "g * n" }, [],
      incele("Kenarları {a} dm ve {b} dm olan dikdörtgen biçimli bir zemin, hiç kesme yapılmadan, mümkün olan en büyük eş kare karolarla döşenecektir (şekil).", "A rectangular floor of {a} dm by {b} dm is to be covered, without cutting, with the largest possible identical square tiles (figure).", "Ein rechteckiger Boden von {a} dm × {b} dm wird ohne Schneiden mit möglichst großen gleichen quadratischen Fliesen belegt (Abbildung)."),
      [B("Bir karonun kenarı {if:s1 == 1|{g}|{=2*g}} dm olur.", "One tile has side length {if:s1 == 1|{g}|{=2*g}} dm.", "Eine Fliese hat die Seitenlänge {if:s1 == 1|{g}|{=2*g}} dm.", "s1 == 1"),
        B("Zemine toplam {=m*n + (1 - s2) * m} karo gerekir.", "{=m*n + (1 - s2) * m} tiles are needed in total.", "Insgesamt braucht man {=m*n + (1 - s2) * m} Fliesen.", "s2 == 1"),
        B(`Kenarı bu karonun yarısı olan karolar kullanılsaydı karo sayısı ${sb("s3", "4", "2")} katına çıkardı.`, `With tiles of half that side length the number of tiles would become ${sb("s3", "4", "2")} times as large.`, `Mit Fliesen halber Seitenlänge wäre die Fliesenzahl ${sb("s3", "4", "2")}-mal so groß.`, "s3 == 1")],
      L3(["Karo kenarı EBOB({a}, {b}) = {g} dm.", "Karo sayısı ({a} / {g}) · ({b} / {g}) = {m} · {n} = {=m*n}.", "Kenar yarıya inince bir karonun yerine 2 · 2 = 4 karo gelir."],
        ["Tile side gcd({a}, {b}) = {g} dm.", "Number of tiles ({a} / {g}) · ({b} / {g}) = {m} · {n} = {=m*n}.", "Halving the side replaces each tile by 2 · 2 = 4 tiles."],
        ["Fliesenseite ggT({a}, {b}) = {g} dm.", "Fliesenzahl ({a} / {g}) · ({b} / {g}) = {m} · {n} = {=m*n}.", "Halbiert man die Seite, werden aus jeder Fliese 2 · 2 = 4."]),
      (v, f) => {
        const s = f.svg(320, 176), k = Math.min(220 / v.a, 130 / v.b), w = v.a * k, h = v.b * k, x = 160 - w / 2;
        kutu(f, s, x, 8, w, h, "liq");
        s.add(f.dimH(x, x + w, h + 24, v.a + " dm", true), f.dimV(x + w + 14, 8, 8 + h, v.b + " dm"));
        return s;
      }),
    // --- kalanlı bölme ---
    yargi({ d: { min: 5, max: 12 }, r: { min: 2, max: 10 }, q: { min: 3, max: 6 } }, ["r <= d - 2"],
      incele("Bir miktar boncuk, her birinde {d} boncuk olan sıralara dizilince {r} boncuk artıyor (şekil). Toplam boncuk sayısı n olsun.", "When some beads are arranged in rows of {d}, {r} beads are left over (figure: each full row has {d} beads). Let n be the total number of beads.", "Ordnet man Perlen in Reihen zu je {d}, bleiben {r} übrig (Abbildung: jede volle Reihe hat {d} Perlen). n sei die Gesamtzahl."),
      [B("2n sayısının {d} ile bölümünden kalan {=(2 * r + 1 - s1) % d} olur.", "The remainder of 2n on division by {d} is {=(2 * r + 1 - s1) % d}.", "Der Rest von 2n bei Division durch {d} ist {=(2 * r + 1 - s1) % d}.", "s1 == 1"),
        B("n + {=d - r + 1 - s2} sayısı {d} ile tam bölünür.", "n + {=d - r + 1 - s2} is divisible by {d}.", "n + {=d - r + 1 - s2} ist durch {d} teilbar.", "s2 == 1"),
        B("n² sayısının {d} ile bölümünden kalan {=(r * r + 1 - s3) % d} olur.", "The remainder of n² on division by {d} is {=(r * r + 1 - s3) % d}.", "Der Rest von n² bei Division durch {d} ist {=(r * r + 1 - s3) % d}.", "s3 == 1")],
      L3(["n = {d}k + {r} biçimindedir.", "2n için 2 · {r} = {=2*r}, kalan {=(2*r) % d}; n + {=d-r} sayısı {d} ile bölünür.", "n² için {r}² = {=r*r}, kalan {=(r*r) % d}."],
        ["n has the form {d}k + {r}.", "For 2n: 2 · {r} = {=2*r}, remainder {=(2*r) % d}; n + {=d-r} is divisible by {d}.", "For n²: {r}² = {=r*r}, remainder {=(r*r) % d}."],
        ["n hat die Form {d}k + {r}.", "Für 2n: 2 · {r} = {=2*r}, Rest {=(2*r) % d}; n + {=d-r} ist durch {d} teilbar.", "Für n²: {r}² = {=r*r}, Rest {=(r*r) % d}."]),
      (v, f) => {
        const s = f.svg(320, 24 * (v.q + 1) + 14), x0 = 160 - (v.d - 1) * 9;
        for (let y = 0; y <= v.q; y++) for (let x = 0; x < (y < v.q ? v.d : v.r); x++) s.add(f.circle(x0 + x * 18, 16 + y * 24, 7, y < v.q ? "liq" : "liq2"), f.circle(x0 + x * 18, 16 + y * 24, 7, "ln"));
        return s;
      }),
    // --- bölen çiftleri ---
    yargi({ a: { min: 2, max: 4 }, b: { min: 1, max: 2 }, c: { min: 0, max: 1 }, N: "pow(2, a) * pow(3, b) * pow(5, c)", tau: "(a + 1) * (b + 1) * (c + 1)" }, ["N <= 400"],
      incele("Bir marangoz {N} tane özdeş kare fayansın tamamını kullanarak dolu bir dikdörtgen yapacaktır (şekilde fayanslardan bir örnek vardır). Döndürülerek elde edilen dikdörtgenler aynı sayılacaktır.", "A carpenter uses all of {N} identical square tiles to build a filled rectangle (the figure shows one tile). Rectangles that differ only by rotation count as the same.", "Ein Schreiner legt aus allen {N} gleichen quadratischen Fliesen ein volles Rechteck (die Abbildung zeigt eine Fliese). Gedrehte Rechtecke zählen als gleich."),
      [B("Yapılabilecek farklı dikdörtgen sayısı {=floor((tau + 1) / 2) + 1 - s1} olur.", "The number of different rectangles is {=floor((tau + 1) / 2) + 1 - s1}.", "Die Anzahl verschiedener Rechtecke ist {=floor((tau + 1) / 2) + 1 - s1}.", "s1 == 1"),
        B("Fayans sayısının asal bölenlerinin toplamı {if:s2 == 1|{=5 + 5 * c}|{=5 + 5 * c + 2}} olur.", "The sum of the prime divisors of the number of tiles is {if:s2 == 1|{=5 + 5 * c}|{=5 + 5 * c + 2}}.", "Die Summe der Primteiler der Fliesenzahl ist {if:s2 == 1|{=5 + 5 * c}|{=5 + 5 * c + 2}}.", "s2 == 1"),
        B(`Bu fayanslarla bir kare ${sb("s3", "yapılabilir", "yapılamaz")}.`, `A square ${sb("s3", "can", "cannot")} be built with these tiles.`, `Mit diesen Fliesen kann man ${sb("s3", "ein", "kein")} Quadrat legen.`, "(s3 == 1 && a % 2 == 0 && b % 2 == 0 && c == 0) || (s3 == 0 && (a % 2 == 1 || b % 2 == 1 || c == 1))")],
      L3(["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup>{if:c == 1| · 5|}; pozitif bölen sayısı {tau}.", "Dikdörtgenler bölen çiftleridir: {=floor((tau + 1) / 2)} tane. Asal bölenler toplamı {=5 + 5 * c}.", "Kare için sayı tam kare olmalıdır: {if:a % 2 == 0 && b % 2 == 0 && c == 0|tam karedir|tam kare değildir}."],
        ["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup>{if:c == 1| · 5|}; it has {tau} positive divisors.", "Rectangles are divisor pairs: {=floor((tau + 1) / 2)}. Sum of prime divisors {=5 + 5 * c}.", "A square needs a perfect square: it {if:a % 2 == 0 && b % 2 == 0 && c == 0|is|is not} one."],
        ["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup>{if:c == 1| · 5|}; es gibt {tau} positive Teiler.", "Rechtecke sind Teilerpaare: {=floor((tau + 1) / 2)}. Summe der Primteiler {=5 + 5 * c}.", "Ein Quadrat braucht eine Quadratzahl: {if:a % 2 == 0 && b % 2 == 0 && c == 0|sie ist eine|sie ist keine}."]),
      (v, f) => {
        const s = f.svg(320, 96);
        kutu(f, s, 60, 22, 40, 40, "liq");
        s.add(f.text(130, 46, "× " + v.N, { size: 18, cls: "b", a: "start" }), f.text(80, 82, L(f, "fayans", "tile", "Fliese"), { size: 11 }));
        return s;
      }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-sayi-yargi", topic: "mat-sayilar", level: 2, type: "statements", ...SY[0], scenarios: [{}, ...SY.slice(1)] });
})();
