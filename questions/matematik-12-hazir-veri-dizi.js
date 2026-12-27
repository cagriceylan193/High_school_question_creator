// MATEMATİK · 12. sınıf (Maarif MAT.12.5 Hazır Veriler Üzerinde Çalışma; MAT.12.1.1–12.1.2 aritmetik ve geometrik diziler,
// dizilerin fonksiyonlarla karşılaştırılması): hazır veri tablolarında özet ve değişim, iki gruplu hazır verilerde
// oranların karşılaştırılması, dizilerde eşik değeri aşan ilk terim (şekilli). Çıkarımsal istatistik araçları
// (güven aralığı, hipotez testi) kullanılmaz. Kalıplar 12. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Veriler bu proje için uydurulmuştur; gerçek bir
// kurumun verisi değildir. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-hazir-veri-dizi.js veriyi dizilere koyup sıralayarak, toplayarak
// ve terimleri tek tek üreterek hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const tablo = (f, satirlar, o) => {
    const n = satirlar[0].length, w0 = n > 3 ? 112 : 290 / n, cw = (290 - w0) / (n - 1), s = f.svg(320, 34 + 30 * satirlar.length + (o.not ? 24 : 0));
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: n > 5 && j > 0 ? 11 : 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (o.not) s.add(f.text(160, 34 + 30 * satirlar.length + 8, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // sütun grafiği: etiketler ve değerler; o.birim: y ekseni yazısı
  const sutun = (f, etiket, deger, o) => {
    const W = 320, H = 236, s = f.svg(W, H), x0 = 52, y0 = H - (o.not ? 46 : 36), y1 = 30, vmax = Math.max(...deger) * 1.15, bw = (W - x0 - 20) / etiket.length;
    s.add(f.arrow(x0, y0, W - 10, y0), f.arrow(x0, y0, x0, y1 - 12), f.text(x0 + 6, y1 - 14, o.birim, { size: 11, cls: "mut", a: "start" }));
    etiket.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.2; s.add(f.rect(x, y0 - h, bw * 0.6, h, "liq"), f.text(x + bw * 0.3, y0 + 15, e, { size: 11 }), f.text(x + bw * 0.3, y0 - h - 6, String(deger[i]), { size: 11, halo: true })); });
    if (o.not) s.add(f.text(W / 2, H - 4, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  // dizinin ilk terimleri nokta grafiği ve eşik çizgisi
  const diziGrafik = (f, terim, o) => {
    const W = 320, H = 236, s = f.svg(W, H), x0 = 46, y0 = H - (o.not ? 46 : 34), y1 = 28, n = terim.length, vmax = Math.max(...terim, o.esik || 0) * 1.12, X = (i) => x0 + ((i + 0.6) / (n + 0.6)) * (W - x0 - 24), Y = (v) => y0 - (v / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 10, y0), f.arrow(x0, y0, x0, y1 - 12), f.text(W - 12, y0 + 26, "n", { size: 12, cls: "mut", a: "end" }), f.text(x0 + 6, y1 - 14, o.birim || "aₙ", { size: 11, cls: "mut", a: "start" }));
    terim.forEach((v, i) => { s.add(f.line(X(i), y0, X(i), Y(v), "thin"), f.circle(X(i), Y(v), 3.5, "obj"), f.text(X(i), y0 + 15, String(i + 1), { size: 11 })); if (o.deger) s.add(f.text(X(i), Y(v) - 8, String(v), { size: 10, halo: true })); });
    if (o.esik) s.add(f.line(x0, Y(o.esik), W - 14, Y(o.esik), "dash"), f.text(W - 14, Y(o.esik) - 6, o.esikYazi, { size: 11, a: "end", halo: true }));
    if (o.not) s.add(f.text(W / 2, H - 4, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-12-hazir-veri": [
      (v, f) => tablo(f, [[L(f, "yıl", "year", "Jahr"), "2021", "2022", "2023", "2024"], [L(f, "ziyaretçi (bin)", "visitors (thous.)", "Besucher (Tsd.)"), v.z1, v.z2, v.z3, v.z4]], { not: L(f, "uydurma veri", "made-up data", "erfundene Daten") }),
      (v, f) => sutun(f, ["A", "B", "C", "D", "E", "F", "G"], [v.a1, v.a2, v.a3, v.a4, v.a5, v.a6, v.a7], { birim: L(f, "yağış (mm)", "rain (mm)", "Regen (mm)"), not: L(f, "yedi istasyonun yıllık yağışı (uydurma veri)", "yearly rain at seven stations (made-up)", "Jahresregen an sieben Stationen (erfunden)") }),
      (v, f) => tablo(f, [[L(f, "ay", "month", "Monat"), "1", "2", "3", "4", "5"], [L(f, "satış", "sales", "Verkauf"), v.s1, v.s2, v.s3, v.s4, v.s5]], { not: L(f, "ortalama aylık artış = ?", "average monthly rise = ?", "mittlerer Monatsanstieg = ?") }),
      (v, f) => sutun(f, ["2020", "2021", "2022", "2023", "2024"], [v.u1, v.u2, v.u3, v.u4, v.u5], { birim: L(f, "üretim (ton)", "output (t)", "Ertrag (t)") }),
      (v, f) => tablo(f, [["", L(f, "en küçük", "min", "Min"), L(f, "en büyük", "max", "Max")], [L(f, "1. bölge", "region 1", "Region 1"), v.m1, v.M1], [L(f, "2. bölge", "region 2", "Region 2"), v.m2, v.M2]], { not: L(f, "günlük sıcaklık (°C)", "daily temperature (°C)", "Tagestemperatur (°C)") }),
    ],
    "mat-12-hazir-veri-iki": [
      (v, f) => tablo(f, [["", L(f, "evet", "yes", "ja"), L(f, "hayır", "no", "nein")], [L(f, "kent", "city", "Stadt"), v.a, v.b], [L(f, "kır", "rural", "Land"), v.c, v.d]], { not: L(f, "kütüphane üyeliği (uydurma veri)", "library membership (made-up data)", "Bibliotheksmitgliedschaft (erfunden)") }),
      (v, f) => tablo(f, [["", L(f, "geçti", "passed", "bestanden"), L(f, "toplam", "total", "gesamt")], [L(f, "A kursu", "course A", "Kurs A"), v.a, v.na], [L(f, "B kursu", "course B", "Kurs B"), v.c, v.nb]], {}),
      (v, f) => tablo(f, [["", "2023", "2024"], [L(f, "kadın", "women", "Frauen"), v.k1, v.k2], [L(f, "erkek", "men", "Männer"), v.e1, v.e2]], { not: L(f, "bisikletle işe gidenler (yüz kişi)", "cycling to work (hundreds)", "mit dem Rad zur Arbeit (Hundert)") }),
      (v, f) => tablo(f, [["", L(f, "nüfus (bin)", "pop. (thous.)", "Einw. (Tsd.)"), L(f, "park (hektar)", "parks (ha)", "Parks (ha)")], ["P", v.n1, v.p1], ["R", v.n2, v.p2]], {}),
      (v, f) => tablo(f, [["", L(f, "sigara içen", "smokers", "Raucher"), L(f, "içmeyen", "non-smokers", "Nichtraucher")], [L(f, "öksürük var", "cough", "Husten"), v.a, v.c], [L(f, "öksürük yok", "no cough", "kein Husten"), v.b, v.d]], { not: L(f, "uydurma veri", "made-up data", "erfundene Daten") }),
    ],
    "mat-12-dizi-esik": [
      (v, f) => diziGrafik(f, [1, 2, 3, 4, 5].map((n) => v.a * v.r ** (n - 1)), { esik: v.T, esikYazi: String(v.T), birim: L(f, "bakteri", "bacteria", "Bakterien") }),
      (v, f) => diziGrafik(f, [1, 2, 3, 4, 5, 6].map((n) => v.a + (n - 1) * v.d), { esik: v.T, esikYazi: String(v.T), deger: true }),
      (v, f) => diziGrafik(f, [1, 2, 3, 4, 5].map((n) => v.b * 2 ** (n - 1)), { birim: L(f, "B planı (TL)", "plan B (TL)", "Plan B (TL)"), deger: true, not: L(f, "A planı: her gün " + v.p + " TL", "plan A: " + v.p + " TL a day", "Plan A: täglich " + v.p + " TL") }),
      (v, f) => diziGrafik(f, [1, 2, 3, 4, 5, 6, 7].map((n) => n * n - v.k * n + v.c), { deger: true }),
      (v, f) => diziGrafik(f, [1, 2, 3, 4].map((n) => v.A * (v.q ** (n - 1))), { deger: true, birim: L(f, "değer (TL)", "value (TL)", "Wert (TL)"), not: L(f, "her yıl değeri düşüyor", "value falls every year", "Wert sinkt jedes Jahr") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Hazır veride özet ve değişim ----------
  const SIR = { m: { min: 400, max: 700 }, e1: { min: 10, max: 80 }, e2: { min: 10, max: 80 }, e3: { min: 10, max: 80 }, f1: { min: 10, max: 80 }, f2: { min: 10, max: 80 }, f3: { min: 10, max: 80 },
    v1: "m - e1 - e2 - e3", v2: "m - e1 - e2", v3: "m - e1", v5: "m + f1", v6: "m + f1 + f2", v7: "m + f1 + f2 + f3",
    a1: "v3", a2: "v6", a3: "v1", a4: "v7", a5: "m", a6: "v2", a7: "v5" };
  add({
    id: "mat-12-hazir-veri", topic: "mat-veri", level: 1,
    ...K({ u: { min: 2, max: 10 }, pp: { min: 1, max: 12 }, z1: "20 * u", p: "5 * pp", z4: "u * (20 + pp)", z2: "z1 + u * pick(1 + (pp % 3), 1, 2, 3)", z3: "z4 - u", x: "p", d1: "z4 - z1", d2: "p + 5", d3: "100 * pp", d4: "p + 10" }, ["z3 > z2"],
      T("Tabloda bir müzenin 2021–2024 yıllarındaki ziyaretçi sayıları (bin kişi) verilmiştir. Ziyaretçi sayısı 2021'den 2024'e yüzde kaç artmıştır?",
        "The table gives a museum's visitors (thousands) for 2021–2024. By what percent did the number of visitors rise from 2021 to 2024?",
        "Die Tabelle zeigt die Besucher (Tausend) eines Museums von 2021 bis 2024. Um wie viel Prozent ist die Besucherzahl von 2021 bis 2024 gestiegen?"),
      S(["Artış = {z4} − {z1} = {=z4-z1} bin kişi.", "Yüzde artış = artış ÷ başlangıç değeri · 100.", "{=z4-z1} ÷ {z1} · 100 = %{x}."],
        ["Increase = {z4} − {z1} = {=z4-z1} thousand.", "Percent increase = increase ÷ starting value · 100.", "{=z4-z1} ÷ {z1} · 100 = {x}%."],
        ["Zunahme = {z4} − {z1} = {=z4-z1} Tausend.", "Prozentuale Zunahme = Zunahme ÷ Anfangswert · 100.", "{=z4-z1} ÷ {z1} · 100 = {x} %."]), { unit: "%" }),
    // Kurgular: yüzde değişim, ortanca, ortalama aylık artış, yıllık ortalama, açıklıkların farkı
    scenarios: [
      {},
      K({ ...SIR, x: "m", d1: "v3", d2: "v5", d3: "a4", d4: "m + 10" }, [],
        T("Sütun grafiğinde yedi meteoroloji istasyonunun bir yıllık yağış miktarları (mm) verilmiştir. Bu verilerin ortancası kaç mm'dir?",
          "The bar chart gives one year's rainfall (mm) at seven weather stations. What is the median of these data, in mm?",
          "Das Säulendiagramm zeigt den Jahresniederschlag (mm) an sieben Wetterstationen. Wie groß ist der Median dieser Daten in mm?"),
        S(["Veriler küçükten büyüğe sıralanır: {v1}, {v2}, {v3}, {m}, {v5}, {v6}, {v7}.", "7 veride ortanca, sıralı dizideki 4. veridir.", "Ortanca = {x} mm."],
          ["Sort the data: {v1}, {v2}, {v3}, {m}, {v5}, {v6}, {v7}.", "With 7 values the median is the 4th in order.", "Median = {x} mm."],
          ["Daten ordnen: {v1}, {v2}, {v3}, {m}, {v5}, {v6}, {v7}.", "Bei 7 Werten ist der Median der 4. Wert.", "Median = {x} mm."]), { unit: "mm" }),
      K({ s1: { min: 100, max: 300 }, g: { min: 5, max: 30 }, s5: "s1 + 4 * g", s2: "s1 + g + 3", s3: "s1 + 2 * g - 4", s4: "s1 + 3 * g + 2", x: "g", d1: "s5 - s1", d2: "g + 5", d3: "s4 - s3", d4: "2 * g" }, [],
        T("Tabloda bir mağazanın ilk beş aydaki satış adetleri verilmiştir. 1. aydan 5. aya satış adedi ayda ortalama kaç artmıştır?",
          "The table gives a shop's unit sales in the first five months. On average, by how many units per month did sales rise from month 1 to month 5?",
          "Die Tabelle zeigt die Verkaufszahlen eines Ladens in den ersten fünf Monaten. Um wie viele Stück pro Monat stiegen die Verkäufe im Mittel von Monat 1 bis Monat 5?"),
        S(["Toplam artış = {s5} − {s1} = {=s5-s1}.", "1. aydan 5. aya 4 aylık aralık vardır.", "Ortalama aylık artış = {=s5-s1} ÷ 4 = {x}."],
          ["Total rise = {s5} − {s1} = {=s5-s1}.", "From month 1 to month 5 there are 4 monthly steps.", "Average monthly rise = {=s5-s1} ÷ 4 = {x}."],
          ["Gesamtanstieg = {s5} − {s1} = {=s5-s1}.", "Von Monat 1 bis Monat 5 sind es 4 Schritte.", "Mittlerer Monatsanstieg = {=s5-s1} ÷ 4 = {x}."])),
      K({ M: { min: 40, max: 90 }, u1: { min: 30, max: 100 }, u2: { min: 30, max: 100 }, u3: { min: 30, max: 100 }, u4: { min: 30, max: 100 }, u5: "5 * M - u1 - u2 - u3 - u4", x: "M", d1: "M + 5", d2: "u3", d3: "M - 5", d4: "u5 + 5" }, ["u5 >= 20", "u5 <= 120"],
        T("Sütun grafiğinde bir kooperatifin 2020–2024 yıllarındaki ürün miktarları (ton) verilmiştir. Bu beş yılın yıllık ortalama üretimi kaç tondur?",
          "The bar chart shows a cooperative's output (tonnes) for 2020–2024. What was the average yearly output over these five years, in tonnes?",
          "Das Säulendiagramm zeigt den Ertrag (Tonnen) einer Genossenschaft von 2020 bis 2024. Wie groß war der mittlere Jahresertrag dieser fünf Jahre in Tonnen?"),
        S(["Toplam = {u1} + {u2} + {u3} + {u4} + {u5} = {=5*M} ton.", "Aritmetik ortalama = toplam ÷ yıl sayısı.", "{=5*M} ÷ 5 = {x} ton."],
          ["Total = {u1} + {u2} + {u3} + {u4} + {u5} = {=5*M} t.", "Mean = total ÷ number of years.", "{=5*M} ÷ 5 = {x} t."],
          ["Summe = {u1} + {u2} + {u3} + {u4} + {u5} = {=5*M} t.", "Mittelwert = Summe ÷ Anzahl der Jahre.", "{=5*M} ÷ 5 = {x} t."]), { unit: "ton" }),
      K({ m1: { min: 0, max: 8 }, M1: { min: 25, max: 40 }, m2: { min: 8, max: 18 }, M2: { min: 22, max: 34 }, x: "(M1 - m1) - (M2 - m2)", d1: "M1 - m1", d2: "M2 - m2", d3: "M1 - M2", d4: "x + 3" }, ["x > 0"],
        T("Tabloda iki bölgede bir ay boyunca ölçülen günlük sıcaklıkların en küçük ve en büyük değerleri (°C) verilmiştir. 1. bölgedeki sıcaklıkların açıklığı, 2. bölgedekinden kaç °C fazladır?",
          "The table gives the lowest and highest daily temperatures (°C) measured in two regions over a month. By how many °C is the range in region 1 larger than in region 2?",
          "Die Tabelle zeigt die tiefsten und höchsten Tagestemperaturen (°C) zweier Regionen in einem Monat. Um wie viele °C ist die Spannweite in Region 1 größer als in Region 2?"),
        S(["Açıklık = en büyük değer − en küçük değer.", "1. bölge: {M1} − {m1} = {=M1-m1}; 2. bölge: {M2} − {m2} = {=M2-m2}.", "Fark = {=M1-m1} − {=M2-m2} = {x} °C."],
          ["Range = largest value − smallest value.", "Region 1: {M1} − {m1} = {=M1-m1}; region 2: {M2} − {m2} = {=M2-m2}.", "Difference = {=M1-m1} − {=M2-m2} = {x} °C."],
          ["Spannweite = größter − kleinster Wert.", "Region 1: {M1} − {m1} = {=M1-m1}; Region 2: {M2} − {m2} = {=M2-m2}.", "Differenz = {=M1-m1} − {=M2-m2} = {x} °C."]), { unit: "°C" }),
    ],
  });

  // ---------- 2) İki gruplu hazır veride oranlar ----------
  add({
    id: "mat-12-hazir-veri-iki", topic: "mat-veri", level: 2,
    ...K({ p1: { min: 20, max: 80 }, p2: { min: 10, max: 70 }, a: "5 * p1", b: "500 - a", c: "4 * p2", d: "400 - c", x: "p1 - p2", d1: "a - c", d2: "p1", d3: "p2", d4: "p1 + p2" }, ["p1 > p2 + 3"],
      T("Tabloda kent ve kırda yaşayan kişilere kütüphaneye üye olup olmadıkları sorulmuş ve yanıtlar verilmiştir. Kentte üye olanların oranı, kırda üye olanların oranından kaç yüzde puan fazladır?",
        "People living in the city and in rural areas were asked whether they are library members; the table gives the answers. By how many percentage points is the share of members in the city higher than in rural areas?",
        "Menschen in der Stadt und auf dem Land wurden gefragt, ob sie Bibliotheksmitglied sind; die Tabelle zeigt die Antworten. Um wie viele Prozentpunkte ist der Mitgliederanteil in der Stadt höher als auf dem Land?"),
      S(["Kentte {a} + {b} = 500 kişiden {a} tanesi üye: %{p1}.", "Kırda {c} + {d} = 400 kişiden {c} tanesi üye: %{p2}.", "Fark = {p1} − {p2} = {x} yüzde puan. Sayıları değil oranları karşılaştırmak gerekir, çünkü grupların büyüklükleri farklıdır."],
        ["In the city, {a} of {a} + {b} = 500 people are members: {p1}%.", "In rural areas, {c} of {c} + {d} = 400 are members: {p2}%.", "Difference = {p1} − {p2} = {x} percentage points. Compare shares, not counts, because the groups differ in size."],
        ["In der Stadt sind {a} von {a} + {b} = 500 Personen Mitglied: {p1} %.", "Auf dem Land sind {c} von {c} + {d} = 400 Mitglied: {p2} %.", "Differenz = {p1} − {p2} = {x} Prozentpunkte. Man vergleicht Anteile, nicht Anzahlen, weil die Gruppen verschieden groß sind."])),
    // Kurgular: iki grubun oranları, iki kursun başarı oranı, iki grubun yüzde artışları, kişi başına alan, koşullu oranlar
    scenarios: [
      {},
      K({ pa: { min: 30, max: 90 }, pb: { min: 20, max: 80 }, na: "200", nb: "300", a: "2 * pa", c: "3 * pb", x: "pa - pb", d1: "c - a", d2: "pa", d3: "a - c + 100", d4: "pa + pb" }, ["pa > pb + 3", "c > a"],
        T("Tabloda iki sürücü kursunun bir dönemde sınava giren aday sayıları ve sınavı geçenler verilmiştir. B kursunda geçen kişi sayısı daha fazla olduğu hâlde, A kursunun başarı oranı B'ninkinden kaç yüzde puan yüksektir?",
          "The table gives how many candidates from two driving schools took the test in one term and how many passed. Although more people passed at school B, by how many percentage points is school A's pass rate higher than B's?",
          "Die Tabelle zeigt, wie viele Prüflinge zweier Fahrschulen in einem Halbjahr antraten und bestanden. Obwohl bei B mehr bestanden haben, um wie viele Prozentpunkte ist die Quote von A höher als die von B?"),
        S(["A kursu: {a} ÷ {na} = %{pa}.", "B kursu: {c} ÷ {nb} = %{pb}.", "Fark = {pa} − {pb} = {x} yüzde puan."],
          ["School A: {a} ÷ {na} = {pa}%.", "School B: {c} ÷ {nb} = {pb}%.", "Difference = {pa} − {pb} = {x} percentage points."],
          ["Schule A: {a} ÷ {na} = {pa} %.", "Schule B: {c} ÷ {nb} = {pb} %.", "Differenz = {pa} − {pb} = {x} Prozentpunkte."])),
      K({ u: { min: 2, max: 9 }, pp: { min: 4, max: 16 }, w: { min: 2, max: 9 }, qq: { min: 1, max: 10 }, k1: "20 * u", k2: "u * (20 + pp)", e1: "25 * w", e2: "w * (25 + qq)", x: "5 * pp - 4 * qq", d1: "5 * pp", d2: "4 * qq", d3: "(k2 - k1) - (e2 - e1)", d4: "5 * pp + 4 * qq" }, ["x > 0", "x != d3"],
        T("Tabloda bir kentte bisikletle işe giden kadın ve erkeklerin 2023 ve 2024 yıllarındaki sayıları (yüz kişi) verilmiştir. Kadınlardaki yüzde artış, erkeklerdeki yüzde artıştan kaç yüzde puan fazladır?",
          "The table gives the numbers (hundreds) of women and men cycling to work in a city in 2023 and 2024. By how many percentage points is the percent rise for women larger than for men?",
          "Die Tabelle zeigt die Zahl (Hundert) der Frauen und Männer, die 2023 und 2024 in einer Stadt mit dem Rad zur Arbeit fuhren. Um wie viele Prozentpunkte ist der prozentuale Anstieg bei Frauen größer als bei Männern?"),
        S(["Kadınlar: ({k2} − {k1}) ÷ {k1} · 100 = %{=5*pp}.", "Erkekler: ({e2} − {e1}) ÷ {e1} · 100 = %{=4*qq}.", "Fark = {=5*pp} − {=4*qq} = {x} yüzde puan."],
          ["Women: ({k2} − {k1}) ÷ {k1} · 100 = {=5*pp}%.", "Men: ({e2} − {e1}) ÷ {e1} · 100 = {=4*qq}%.", "Difference = {=5*pp} − {=4*qq} = {x} percentage points."],
          ["Frauen: ({k2} − {k1}) ÷ {k1} · 100 = {=5*pp} %.", "Männer: ({e2} − {e1}) ÷ {e1} · 100 = {=4*qq} %.", "Differenz = {=5*pp} − {=4*qq} = {x} Prozentpunkte."])),
      K({ a1: { min: 10, max: 40 }, a2: { min: 10, max: 40 }, r1: { min: 4, max: 15 }, r2: { min: 2, max: 12 }, n1: "10 * a1", n2: "10 * a2", p1: "a1 * r1", p2: "a2 * r2", x: "r1 - r2", d1: "p1 - p2", d2: "r1", d3: "r2", d4: "r1 + r2" }, ["r1 > r2 + 1", "a1 != a2"],
        T("Tabloda P ve R ilçelerinin nüfusları (bin kişi) ve park alanları (hektar) verilmiştir. P ilçesinde kişi başına düşen park alanı, R ilçesindekinden kaç m² fazladır? (1 hektar = 10 000 m²)",
          "The table gives the populations (thousands) and park areas (hectares) of districts P and R. By how many m² is the park area per person in P larger than in R? (1 hectare = 10 000 m²)",
          "Die Tabelle zeigt Einwohner (Tausend) und Parkfläche (Hektar) der Bezirke P und R. Um wie viele m² ist die Parkfläche pro Person in P größer als in R? (1 Hektar = 10 000 m²)"),
        S(["P: {p1} · 10 000 m² ÷ ({n1} · 1000 kişi) = {r1} m².", "R: {p2} · 10 000 m² ÷ ({n2} · 1000 kişi) = {r2} m².", "Fark = {r1} − {r2} = {x} m²."],
          ["P: {p1} · 10 000 m² ÷ ({n1} · 1000 people) = {r1} m².", "R: {p2} · 10 000 m² ÷ ({n2} · 1000 people) = {r2} m².", "Difference = {r1} − {r2} = {x} m²."],
          ["P: {p1} · 10 000 m² ÷ ({n1} · 1000 Personen) = {r1} m².", "R: {p2} · 10 000 m² ÷ ({n2} · 1000 Personen) = {r2} m².", "Differenz = {r1} − {r2} = {x} m²."]), { unit: "m²" }),
      K({ q1: { min: 20, max: 70 }, q2: { min: 5, max: 50 }, a: "2 * q1", b: "200 - a", c: "3 * q2", d: "300 - c", x: "q1 - q2", d1: "a - c", d2: "q1", d3: "q1 + q2", d4: "q2" }, ["q1 > q2 + 3", "a != c"],
        T("Tabloda bir taramaya katılan 200 sigara içen ve 300 içmeyen kişide öksürük şikâyetinin olup olmadığı verilmiştir. Sigara içenlerde öksürük görülme oranı, içmeyenlerdekinden kaç yüzde puan fazladır? (Bu fark tek başına neden-sonuç ilişkisi kurmaz.)",
          "The table shows whether 200 smokers and 300 non-smokers in a screening reported a cough. By how many percentage points is the cough rate among smokers higher than among non-smokers? (This difference alone does not prove cause and effect.)",
          "Die Tabelle zeigt, ob 200 Raucher und 300 Nichtraucher einer Untersuchung über Husten klagten. Um wie viele Prozentpunkte ist die Hustenquote bei Rauchern höher als bei Nichtrauchern? (Der Unterschied allein beweist keinen Ursache-Wirkungs-Zusammenhang.)"),
        S(["Sigara içenler: {a} ÷ 200 = %{q1}.", "İçmeyenler: {c} ÷ 300 = %{q2}.", "Fark = {q1} − {q2} = {x} yüzde puan."],
          ["Smokers: {a} ÷ 200 = {q1}%.", "Non-smokers: {c} ÷ 300 = {q2}%.", "Difference = {q1} − {q2} = {x} percentage points."],
          ["Raucher: {a} ÷ 200 = {q1} %.", "Nichtraucher: {c} ÷ 300 = {q2} %.", "Differenz = {q1} − {q2} = {x} Prozentpunkte."])),
    ],
  });

  // ---------- 3) Dizilerde eşik ----------
  add({
    id: "mat-12-dizi-esik", topic: "mat-diziler", level: 2,
    ...K({ a: { min: 2, max: 20 }, r: { min: 2, max: 3 }, nn: { min: 4, max: 7 }, T: "a * pow(r, nn - 1) - 1", x: "nn", d1: "nn - 1", d2: "nn + 1", d3: "nn + 2", d4: "nn - 2" }, ["T <= 30000"],
      T("Bir laboratuvarda bakteri sayısı her saat {r} katına çıkıyor; 1. ölçümde {a} bakteri sayılmıştır. n. ölçümdeki bakteri sayısı aₙ = {a} · {r}ⁿ⁻¹ ile veriliyor (şekil). Bakteri sayısı ilk kez kaçıncı ölçümde {T} sayısını aşar?",
        "In a lab the number of bacteria multiplies by {r} every hour; {a} bacteria were counted at the 1st measurement. The count at measurement n is aₙ = {a} · {r}ⁿ⁻¹ (figure). At which measurement does the count first exceed {T}?",
        "In einem Labor ver-{r}-facht sich die Bakterienzahl jede Stunde; bei der 1. Messung waren es {a}. Bei Messung n sind es aₙ = {a} · {r}ⁿ⁻¹ (Abbildung). Bei welcher Messung wird {T} erstmals überschritten?"),
      S(["Dizi geometriktir: ilk terim {a}, ortak çarpan {r}.", "a{=nn-1} = {a} · {r}^{=nn-2} = {=a*pow(r,nn-2)} ≤ {T}, a{nn} = {a} · {r}^{=nn-1} = {=a*pow(r,nn-1)} &gt; {T}.", "İlk kez {x}. ölçümde aşar."],
        ["The sequence is geometric: first term {a}, common ratio {r}.", "a{=nn-1} = {a} · {r}^{=nn-2} = {=a*pow(r,nn-2)} ≤ {T}, a{nn} = {a} · {r}^{=nn-1} = {=a*pow(r,nn-1)} &gt; {T}.", "It is first exceeded at measurement {x}."],
        ["Die Folge ist geometrisch: erstes Glied {a}, Quotient {r}.", "a{=nn-1} = {a} · {r}^{=nn-2} = {=a*pow(r,nn-2)} ≤ {T}, a{nn} = {a} · {r}^{=nn-1} = {=a*pow(r,nn-1)} &gt; {T}.", "Erstmals bei Messung {x}."])),
    // Kurgular: geometrik büyümede eşik, aritmetik dizide eşiği aşmayan terim sayısı, doğrusal ve üstel planın karşılaştırılması, en küçük terim, azalan geometrik dizide eşik
    scenarios: [
      {},
      K({ a: { min: 5, max: 30 }, d: { min: 3, max: 12 }, cnt: { min: 5, max: 15 }, T: "a + (cnt - 1) * d + floor(d / 2)", x: "cnt", d1: "cnt + 1", d2: "cnt - 1", d3: "cnt + 2", d4: "cnt - 2" }, [],
        T("Bir aritmetik dizinin ilk terimi {a}, ortak farkı ise {d} olarak veriliyor (şekilde ilk terimler). Bu dizinin kaç terimi {T} sayısından küçük ya da ona eşittir?",
          "An arithmetic sequence has first term {a} and common difference {d} (first terms in the figure). How many terms of the sequence are less than or equal to {T}?",
          "Eine arithmetische Folge hat das erste Glied {a} und die Differenz {d} (erste Glieder in der Abbildung). Wie viele Glieder sind kleiner oder gleich {T}?"),
        S(["Genel terim aₙ = {a} + (n − 1) · {d}.", "{a} + (n − 1) · {d} ≤ {T} ⇒ n − 1 ≤ {=T-a} ÷ {d}, yani n − 1 ≤ {=cnt-1}.", "n en çok {x} olabilir; {x} terim vardır."],
          ["General term aₙ = {a} + (n − 1) · {d}.", "{a} + (n − 1) · {d} ≤ {T} ⇒ n − 1 ≤ {=T-a} ÷ {d}, i.e. n − 1 ≤ {=cnt-1}.", "n is at most {x}; there are {x} terms."],
          ["Allgemeines Glied aₙ = {a} + (n − 1) · {d}.", "{a} + (n − 1) · {d} ≤ {T} ⇒ n − 1 ≤ {=T-a} ÷ {d}, also n − 1 ≤ {=cnt-1}.", "n ist höchstens {x}; es sind {x} Glieder."])),
      K({ b: { min: 1, max: 5 }, nn: { min: 3, max: 9 }, p: "b * pow(2, nn - 1) - 1", x: "nn", d1: "nn - 1", d2: "nn + 1", d3: "nn + 2", d4: "nn - 2" }, ["nn >= 3"],
        T("Bir kumbaraya A planında her gün {p} TL atılıyor. B planında ise 1. gün {b} TL atılıyor ve her gün atılan para bir önceki günün iki katı oluyor (şekil). B planında bir günde atılan para, ilk kez kaçıncı gün A planındaki günlük paradan fazla olur?",
          "Under plan A, {p} TL goes into a money box every day. Under plan B, {b} TL goes in on day 1 and each day's amount is twice the day before (figure). On which day does plan B's daily amount first exceed plan A's?",
          "Bei Plan A kommen täglich {p} TL in eine Spardose. Bei Plan B sind es am 1. Tag {b} TL, und jeder Tagesbetrag ist doppelt so groß wie am Vortag (Abbildung). An welchem Tag ist der Tagesbetrag von B erstmals größer als der von A?"),
        S(["B planındaki günlük para geometrik dizidir: bₙ = {b} · 2ⁿ⁻¹; A planındaki günlük para sabit dizidir: {p}.", "b{=nn-1} = {=b*pow(2,nn-2)} ≤ {p} ve b{nn} = {=b*pow(2,nn-1)} &gt; {p}.", "İlk kez {x}. gün fazla olur."],
          ["Plan B's daily amount is geometric: bₙ = {b} · 2ⁿ⁻¹; plan A's is the constant sequence {p}.", "b{=nn-1} = {=b*pow(2,nn-2)} ≤ {p} and b{nn} = {=b*pow(2,nn-1)} &gt; {p}.", "It is first larger on day {x}."],
          ["Der Tagesbetrag von B ist geometrisch: bₙ = {b} · 2ⁿ⁻¹; der von A ist konstant {p}.", "b{=nn-1} = {=b*pow(2,nn-2)} ≤ {p} und b{nn} = {=b*pow(2,nn-1)} &gt; {p}.", "Erstmals am Tag {x}."])),
      K({ kk: { min: 2, max: 3 }, k: "2 * kk", cplus: { min: 1, max: 20 }, c: "kk * kk + cplus", x: "c - kk * kk", d1: "kk", d2: "c", d3: "x + 1", d4: "c - kk" }, [],
        T("Genel terimi aₙ = n² − {k}n + {c} olan dizinin ilk terimleri şekilde gösterilmiştir. Bu dizinin en küçük terimi kaçtır?",
          "The figure shows the first terms of the sequence with general term aₙ = n² − {k}n + {c}. What is the smallest term of the sequence?",
          "Die Abbildung zeigt die ersten Glieder der Folge mit aₙ = n² − {k}n + {c}. Wie groß ist das kleinste Glied?"),
        S(["aₙ = (n − {kk})² + {=c-kk*kk} biçiminde yazılabilir.", "(n − {kk})² en küçük n = {kk} iken olur (n pozitif tam sayıdır).", "En küçük terim a{kk} = {x}."],
          ["aₙ can be written as (n − {kk})² + {=c-kk*kk}.", "(n − {kk})² is smallest at n = {kk} (n is a positive integer).", "Smallest term a{kk} = {x}."],
          ["aₙ lässt sich als (n − {kk})² + {=c-kk*kk} schreiben.", "(n − {kk})² ist bei n = {kk} am kleinsten (n positiv ganz).", "Kleinstes Glied a{kk} = {x}."])),
      K({ w: { min: 3, max: 9 }, mm: { min: 6, max: 8 }, A: "w * pow(2, mm)", q: "0.5", nn: { min: 3, max: 6 }, T: "A / pow(2, nn - 1) + 1", x: "nn", d1: "nn - 1", d2: "nn + 1", d3: "nn + 2", d4: "nn - 2" }, [],
        T("Değeri {A} TL olan bir cihazın değeri her yıl bir önceki yılın yarısına iniyor; aₙ, cihazın n. yıldaki değeridir ve a₁ = {A} olarak alınıyor (şekil). Cihazın değeri ilk kez kaçıncı yılda {T} TL'nin altına düşer?",
          "A device worth {A} TL loses half its value every year; aₙ is its value in year n, with a₁ = {A} (figure). In which year does its value first fall below {T} TL?",
          "Ein Gerät im Wert von {A} TL verliert jedes Jahr die Hälfte seines Werts; aₙ ist sein Wert im Jahr n, a₁ = {A} (Abbildung). In welchem Jahr fällt der Wert erstmals unter {T} TL?"),
        S(["Dizi geometriktir: aₙ = {A} · (1/2)ⁿ⁻¹.", "a{=nn-1} = {=A/pow(2,nn-2)} ≥ {T}, a{nn} = {=A/pow(2,nn-1)} &lt; {T}.", "İlk kez {x}. yılda altına düşer."],
          ["The sequence is geometric: aₙ = {A} · (1/2)ⁿ⁻¹.", "a{=nn-1} = {=A/pow(2,nn-2)} ≥ {T}, a{nn} = {=A/pow(2,nn-1)} &lt; {T}.", "It first falls below in year {x}."],
          ["Die Folge ist geometrisch: aₙ = {A} · (1/2)ⁿ⁻¹.", "a{=nn-1} = {=A/pow(2,nn-2)} ≥ {T}, a{nn} = {=A/pow(2,nn-1)} &lt; {T}.", "Erstmals im Jahr {x}."])),
    ],
  });
})();
