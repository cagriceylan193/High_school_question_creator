// MATEMATİK · 9. sınıf (Maarif MAT.9.7 İstatistiksel araştırma süreci): daire grafiği, sütun grafiği ve çizgi grafiği
// okuma ve yorumlama (şekilli) (#251). Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-grafik-okuma.js veriyi tek tek kişi/gün kayıtlarına açıp
// sayarak, daire dilimlerini açılardan oranlayarak yeniden hesaplar.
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
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları ----------
  // daire grafiği: yüzdeler p (toplam 100), adlar; o.aci: yüzde yerine açı yaz; o.gizle: o dilimin yazısı "?"
  const daire = (f, p, adlar, o = {}) => {
    const cls = ["liq", "liq2", "liq3", "obj"], dil = [], yazi = [];
    let a = 90;
    p.forEach((q, i) => {
      const b = a - q * 3.6, orta = ((a + b) / 2) * (Math.PI / 180);
      dil.push({ m: "_O", r: 1, a1: b, a2: a, cls: o.vurgu ? (o.vurgu.includes(i) ? "liq2" : "obj") : cls[i] });
      const et = i === o.gizle ? "?" : o.aci ? f.n(q * 3.6) + "°" : "%" + q;
      yazi.push({ p: [1.36 * Math.cos(orta), 1.3 * Math.sin(orta)], et: adlar[i] }, { p: [0.6 * Math.cos(orta), 0.6 * Math.sin(orta)], et });
      a = b;
    });
    const ken = []; const N = { _O: [0, 0] };
    let c = 90; p.forEach((q, i) => { N["_r" + i] = [Math.cos((c * Math.PI) / 180), Math.sin((c * Math.PI) / 180)]; ken.push(["_O", "_r" + i]); c -= q * 3.6; });
    if (o.alt) yazi.push({ p: [0, -1.55], et: o.alt });
    return f.geoSahne({ noktalar: { ...N, _s1: [-1.6, 0], _s2: [1.6, 0], ...(o.alt ? { _s3: [0, -1.7] } : {}) }, dilimler: dil, cemberler: [{ m: "_O", r: 1 }], kenarlar: ken, yazi, w: 320, h: 240 });
  };
  // sütun grafiği: değerler (bir ya da iki seri), adlar
  const sutun = (f, seri, adlar, o = {}) => {
    const s = f.svg(330, 220), x0 = 46, y0 = 176, W = 260, H = 132, n = adlar.length, gw = W / n, ymax = Math.max(...seri.flat()) * 1.15;
    const cls = ["liq", "liq2"];
    adlar.forEach((ad, i) => {
      seri.forEach((ser, j) => {
        const bw = (gw * 0.6) / seri.length, x = x0 + i * gw + gw * 0.2 + j * bw, h = (ser[i] / ymax) * H;
        s.add(f.rect(x, y0 - h, bw, h, cls[j]), f.rect(x, y0 - h, bw, h, "thin"), f.text(x + bw / 2, y0 - h - 8, i === o.gizle && j === 0 ? "?" : f.n(ser[i]), { size: 11 }));
      });
      s.add(f.text(x0 + i * gw + gw / 2, y0 + 14, ad, { size: 11, cls: "mut" }));
    });
    s.add(f.arrow(x0, y0, x0, y0 - H - 22), f.arrow(x0, y0, x0 + W + 14, y0), f.text(x0 + 4, y0 - H - 28, o.yEt, { a: "start", size: 12 }));
    if (o.lejant) o.lejant.forEach((l, j) => s.add(f.rect(x0 + W - 92 + j * 52, 6, 10, 10, cls[j]), f.text(x0 + W - 78 + j * 52, 11, l, { a: "start", size: 11 })));
    return s;
  };
  // çizgi grafiği: günlere göre değerler
  const cizgi = (f, ys, adlar, o = {}) => {
    const s = f.svg(330, 220), x0 = 46, y0 = 176, W = 250, H = 132, n = ys.length, ymax = Math.max(...ys) * 1.15;
    const X = (i) => x0 + 18 + (i * (W - 36)) / (n - 1), Y = (v) => y0 - (v / ymax) * H;
    s.add(f.polyline(ys.map((v, i) => [X(i), Y(v)]), "plot"));
    ys.forEach((v, i) => { s.add(f.dot(X(i), Y(v), 3), f.text(X(i), Y(v) - 10, i === o.gizle ? "?" : f.n(v), { size: 11, halo: true }), f.text(X(i), y0 + 14, adlar[i], { size: 11, cls: "mut" })); });
    s.add(f.arrow(x0, y0, x0, y0 - H - 22), f.arrow(x0, y0, x0 + W + 14, y0), f.text(x0 + 4, y0 - H - 28, o.yEt, { a: "start", size: 12 }));
    return s;
  };
  const GUN = (f) => [t3(f, "Pzt", "Mon", "Mo"), t3(f, "Sal", "Tue", "Di"), t3(f, "Çar", "Wed", "Mi"), t3(f, "Per", "Thu", "Do"), t3(f, "Cum", "Fri", "Fr"), t3(f, "Cmt", "Sat", "Sa")];
  const SPOR = (f) => [t3(f, "Futbol", "Football", "Fußball"), t3(f, "Basketbol", "Basketball", "Basketball"), t3(f, "Voleybol", "Volleyball", "Volleyball"), t3(f, "Yüzme", "Swimming", "Schwimmen")];
  const PV = (v) => [v.p1, v.p2, v.p3, 100 - v.p1 - v.p2 - v.p3];

  const SEKIL = {
    "mat-9-daire-grafigi": [
      (v, f) => daire(f, PV(v), SPOR(f), { alt: "N = " + v.N }),
      (v, f) => daire(f, PV(v), SPOR(f), { gizle: 1 }),
      (v, f) => daire(f, PV(v), SPOR(f), { alt: "N = " + v.N, vurgu: [0, 2] }),
      (v, f) => daire(f, PV(v), [t3(f, "Kira", "Rent", "Miete"), t3(f, "Gıda", "Food", "Essen"), t3(f, "Ulaşım", "Transport", "Verkehr"), t3(f, "Diğer", "Other", "Sonstiges")]),
      (v, f) => daire(f, PV(v), [t3(f, "Otobüs", "Bus", "Bus"), t3(f, "Yürüyüş", "Walk", "Zu Fuß"), t3(f, "Araba", "Car", "Auto"), t3(f, "Bisiklet", "Bike", "Rad")], { aci: true, gizle: 3 }),
    ],
    "mat-9-sutun-grafigi": [
      (v, f) => sutun(f, [[v.a, v.b, v.c, v.d, v.e]], ["A", "B", "C", "D", "E"], { yEt: t3(f, "Kitap sayısı", "Books", "Bücher") }),
      (v, f) => sutun(f, [[v.a, v.b, v.c, v.d, v.e]], ["A", "B", "C", "D", "E"], { yEt: t3(f, "Satış (adet)", "Sales", "Verkauf (Stk.)") }),
      (v, f) => sutun(f, [[v.a, v.b, v.c, v.d, v.e]], [t3(f, "Oca", "Jan", "Jan"), t3(f, "Şub", "Feb", "Feb"), t3(f, "Mar", "Mar", "Mär"), t3(f, "Nis", "Apr", "Apr"), t3(f, "May", "May", "Mai")], { yEt: t3(f, "Yağış (mm)", "Rain (mm)", "Regen (mm)") }),
      (v, f) => sutun(f, [[v.a, v.b, v.c, v.d, v.e]], ["A", "B", "C", "D", "E"], { yEt: t3(f, "Öğrenci", "Students", "Schüler"), gizle: 2 }),
      (v, f) => sutun(f, [[v.a, v.b, v.c, v.d], [v.k1, v.k2, v.k3, v.k4]], ["9A", "9B", "9C", "9D"], { yEt: t3(f, "Öğrenci", "Students", "Schüler"), lejant: [t3(f, "Kız", "Girls", "Mädchen"), t3(f, "Erkek", "Boys", "Jungen")] }),
    ],
    "mat-9-cizgi-grafigi": [
      (v, f) => cizgi(f, [v.y1, v.y2, v.y3, v.y4, v.y5, v.y6], GUN(f), { yEt: "°C" }),
      (v, f) => cizgi(f, [v.y1, v.y2, v.y3, v.y4, v.y5, v.y6], GUN(f), { yEt: t3(f, "Ziyaretçi", "Visitors", "Besucher") }),
      (v, f) => cizgi(f, [v.y1, v.y2, v.y3, v.y4, v.y5, v.y6], GUN(f), { yEt: t3(f, "Adım (bin)", "Steps (k)", "Schritte (Tsd.)") }),
      (v, f) => cizgi(f, [v.y1, v.y2, v.y3, v.y4, v.y5, v.y6], ["1", "2", "3", "4", "5", "6"], { yEt: t3(f, "Boy (cm)", "Height (cm)", "Höhe (cm)") }),
      (v, f) => cizgi(f, [v.y1, v.y2, v.y3, v.y4, v.y5, v.y6], GUN(f), { yEt: "TL", gizle: 5 }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-veri", grade: 9, ...t }));

  // ---------- 1) Daire grafiği ----------
  const DV = { u1: { min: 4, max: 9 }, u2: { min: 3, max: 6 }, u3: { min: 3, max: 5 }, p1: "5 * u1", p2: "5 * u2", p3: "5 * u3", p4: "100 - p1 - p2 - p3" };
  const DW = ["p4 >= 15", "p1 != p2", "p2 != p3", "p1 != p3", "p4 != p1", "p4 != p2", "p4 != p3"];
  add({
    id: "mat-9-daire-grafigi", level: 1,
    ...K({ ...DV, n: { min: 2, max: 8 }, N: "20 * n", x: "N * p2 / 100", d1: "N * p1 / 100", d2: "p2", d3: "N * p3 / 100", d4: "N * p2 / 100 + 2" },
      [...DW],
      T("Daire grafiğinde bir okuldaki {N} öğrencinin en sevdiği sporlara göre dağılımı yüzde olarak verilmiştir. Basketbolu en çok seven kaç öğrenci vardır?",
        "The pie chart shows, in percent, the favourite sports of {N} students at a school. How many students like basketball best?",
        "Das Kreisdiagramm zeigt in Prozent die Lieblingssportarten von {N} Schülern einer Schule. Wie viele Schüler mögen Basketball am liebsten?"),
      S(["Basketbol dilimi %{p2}.", "{N} · {p2} / 100 = {x} öğrenci."],
        ["The basketball slice is {p2}%.", "{N} · {p2} / 100 = {x} students."],
        ["Der Basketball-Anteil beträgt {p2} %.", "{N} · {p2} / 100 = {x} Schüler."])),
    // Kurgular: dilimden kişi sayısı, eksik dilimin merkez açısı, iki dilim farkı, bütçeden toplam, açıdan yüzde
    scenarios: [
      {},
      K({ ...DV, x: "3.6 * p2", d1: "p2", d2: "3.6 * p1", d3: "360 - 3.6 * p2", d4: "1.8 * p2" },
        [...DW, "d3 != x"],
        T("Daire grafiğinde bir sınıftaki öğrencilerin en sevdiği sporlar gösterilmiştir; basketbol diliminin yüzdesi silinmiştir. Basketbol diliminin merkez açısı kaç derecedir?",
          "The pie chart shows the favourite sports in a class; the percentage of the basketball slice has been erased. What is the central angle of the basketball slice, in degrees?",
          "Das Kreisdiagramm zeigt die Lieblingssportarten einer Klasse; der Prozentwert für Basketball wurde gelöscht. Wie groß ist der Mittelpunktswinkel des Basketball-Ausschnitts in Grad?"),
        S(["Basketbol: 100 − {p1} − {p3} − {=100-p1-p2-p3} = %{p2}.", "Tüm daire 360° ve %1 = 3,6°.", "Merkez açı: {p2} · 3,6 = {x}°."],
          ["Basketball: 100 − {p1} − {p3} − {=100-p1-p2-p3} = {p2}%.", "The whole circle is 360°, so 1% = 3.6°.", "Central angle: {p2} · 3.6 = {x}°."],
          ["Basketball: 100 − {p1} − {p3} − {=100-p1-p2-p3} = {p2} %.", "Der ganze Kreis hat 360°, also 1 % = 3,6°.", "Mittelpunktswinkel: {p2} · 3,6 = {x}°."]), { unit: "°" }),
      K({ ...DV, n: { min: 2, max: 8 }, N: "20 * n", x: "N * (p1 - p3) / 100", d1: "p1 - p3", d2: "N * p1 / 100", d3: "N * (p1 + p3) / 100", d4: "N * (p1 - p3) / 50" },
        [...DW, "p1 > p3"],
        T("Daire grafiğinde {N} öğrencinin en sevdiği sporlar verilmiştir. Futbolu seçen öğrenci sayısı voleybolu seçenlerden kaç fazladır?",
          "The pie chart shows the favourite sports of {N} students. How many more students chose football than volleyball?",
          "Das Kreisdiagramm zeigt die Lieblingssportarten von {N} Schülern. Wie viele Schüler mehr haben Fußball als Volleyball gewählt?"),
        S(["Yüzde farkı: {p1} − {p3} = {=p1-p3}.", "Öğrenci farkı: {N} · {=p1-p3} / 100 = {x}."],
          ["Difference in percent: {p1} − {p3} = {=p1-p3}.", "Difference in students: {N} · {=p1-p3} / 100 = {x}."],
          ["Differenz in Prozent: {p1} − {p3} = {=p1-p3}.", "Differenz in Schülern: {N} · {=p1-p3} / 100 = {x}."])),
      K({ ...DV, n: { min: 2, max: 10 }, x: "n * 100", d1: "n * p3", d2: "n * 100 / p3 * 10", d3: "n * (100 - p3)", d4: "n * 100 + n * p3" },
        [...DW],
        T("Daire grafiğinde bir ailenin aylık harcamalarının dağılımı verilmiştir. Aile ulaşıma ayda {=n*p3} TL harcadığına göre ailenin toplam aylık harcaması kaç TL'dir?",
          "The pie chart shows how a family's monthly spending is divided. The family spends {=n*p3} TL a month on transport. What is the family's total monthly spending in TL?",
          "Das Kreisdiagramm zeigt die monatlichen Ausgaben einer Familie. Für Verkehr gibt sie im Monat {=n*p3} TL aus. Wie hoch sind die monatlichen Gesamtausgaben in TL?"),
        S(["Ulaşım payı %{p3}: {=n*p3} TL toplamın {p3}/100'üdür.", "Toplam = {=n*p3} · 100 / {p3} = {x} TL."],
          ["Transport is {p3}%: {=n*p3} TL is {p3}/100 of the total.", "Total = {=n*p3} · 100 / {p3} = {x} TL."],
          ["Verkehr hat {p3} %: {=n*p3} TL sind {p3}/100 der Gesamtsumme.", "Gesamt = {=n*p3} · 100 / {p3} = {x} TL."])),
      K({ ...DV, x: "p4", d1: "3.6 * p4", d2: "p4 + 10", d3: "100 - p4", d4: "p4 / 2" },
        [...DW, "d4 != x"],
        T("Daire grafiğinde bir okuldaki öğrencilerin okula geliş biçimleri merkez açılarıyla gösterilmiştir. Bisiklet diliminin açısı silinmiştir. Bisikletle gelenler öğrencilerin yüzde kaçıdır?",
          "The pie chart shows, with central angles, how the students of a school get to school. The angle of the bike slice has been erased. What percentage of the students come by bike?",
          "Das Kreisdiagramm zeigt mit Mittelpunktswinkeln, wie die Schüler einer Schule zur Schule kommen. Der Winkel des Ausschnitts für das Rad wurde gelöscht. Wie viel Prozent der Schüler kommen mit dem Rad?"),
        S(["Bilinen açıların toplamı: {=3.6*p1}° + {=3.6*p2}° + {=3.6*p3}° = {=3.6*(p1+p2+p3)}°.", "Bisiklet: 360° − {=3.6*(p1+p2+p3)}° = {=3.6*p4}°.", "Yüzde: {=3.6*p4} / 3,6 = %{x}."],
          ["Sum of the known angles: {=3.6*p1}° + {=3.6*p2}° + {=3.6*p3}° = {=3.6*(p1+p2+p3)}°.", "Bike: 360° − {=3.6*(p1+p2+p3)}° = {=3.6*p4}°.", "Percentage: {=3.6*p4} / 3.6 = {x}%."],
          ["Summe der bekannten Winkel: {=3.6*p1}° + {=3.6*p2}° + {=3.6*p3}° = {=3.6*(p1+p2+p3)}°.", "Rad: 360° − {=3.6*(p1+p2+p3)}° = {=3.6*p4}°.", "Prozent: {=3.6*p4} / 3,6 = {x} %."]), { unit: "%" }),
    ],
  });

  // ---------- 2) Sütun grafiği ----------
  const SV = { a: { min: 3, max: 15 }, b: { min: 3, max: 15 }, c: { min: 3, max: 15 }, d: { min: 3, max: 15 }, e: { min: 3, max: 15 } };
  add({
    id: "mat-9-sutun-grafigi", level: 1,
    ...K({ ...SV, x: "a + b + c + d + e", d1: "a + b + c + d", d2: "max(a, b, c, d, e) * 5", d3: "x + 5", d4: "x - min(a, b, c, d, e)" },
      ["d2 != x"],
      T("Sütun grafiğinde beş öğrencinin (A, B, C, D, E) bir ayda okuduğu kitap sayıları verilmiştir. Bu öğrenciler toplam kaç kitap okumuştur?",
        "The bar chart shows how many books five students (A, B, C, D, E) read in a month. How many books did they read in total?",
        "Das Säulendiagramm zeigt, wie viele Bücher fünf Schüler (A, B, C, D, E) in einem Monat gelesen haben. Wie viele Bücher sind es insgesamt?"),
      S(["Sütun yüksekliklerini topla: {a} + {b} + {c} + {d} + {e} = {x}."],
        ["Add the bar heights: {a} + {b} + {c} + {d} + {e} = {x}."],
        ["Säulenhöhen addieren: {a} + {b} + {c} + {d} + {e} = {x}."])),
    // Kurgular: toplam, en çok ile en az farkı, aylık ortalama, eksik sütun (ortalamadan), iki seride fark
    scenarios: [
      {},
      K({ ...SV, x: "max(a, b, c, d, e) - min(a, b, c, d, e)", d1: "max(a, b, c, d, e)", d2: "min(a, b, c, d, e)", d3: "x + 1", d4: "a - e + 20" },
        ["x >= 3", "d4 != x"],
        T("Sütun grafiğinde bir kırtasiyede beş ürünün (A, B, C, D, E) bir günlük satış adetleri verilmiştir. En çok satan ürün ile en az satan ürünün satış adetleri arasındaki fark kaçtır?",
          "The bar chart shows the daily sales of five products (A, B, C, D, E) in a stationery shop. What is the difference between the best-selling and the worst-selling product?",
          "Das Säulendiagramm zeigt den Tagesverkauf von fünf Produkten (A, B, C, D, E) in einem Schreibwarenladen. Wie groß ist der Unterschied zwischen dem meistverkauften und dem am wenigsten verkauften Produkt?"),
        S(["En yüksek sütun {=max(a,b,c,d,e)}, en alçak sütun {=min(a,b,c,d,e)}.", "Fark: {=max(a,b,c,d,e)} − {=min(a,b,c,d,e)} = {x}."],
          ["Tallest bar {=max(a,b,c,d,e)}, shortest bar {=min(a,b,c,d,e)}.", "Difference: {=max(a,b,c,d,e)} − {=min(a,b,c,d,e)} = {x}."],
          ["Höchste Säule {=max(a,b,c,d,e)}, niedrigste {=min(a,b,c,d,e)}.", "Differenz: {=max(a,b,c,d,e)} − {=min(a,b,c,d,e)} = {x}."])),
      K({ a: { min: 20, max: 90 }, b: { min: 20, max: 90 }, c: { min: 20, max: 90 }, d: { min: 20, max: 90 }, e: { min: 20, max: 90 }, x: "(a + b + c + d + e) / 5", d1: "(a + b + c + d + e) / 4", d2: "(max(a, b, c, d, e) + min(a, b, c, d, e)) / 2", d3: "x + 5", d4: "c" },
        ["(a + b + c + d + e) % 5 == 0", "d2 != x", "c != x"],
        T("Sütun grafiğinde bir şehirde ocak-mayıs aylarında düşen aylık yağış miktarları milimetre olarak verilmiştir. Bu beş ayın aylık yağış ortalaması kaç mm'dir?",
          "The bar chart shows the monthly rainfall in a city from January to May, in millimetres. What is the mean monthly rainfall for these five months?",
          "Das Säulendiagramm zeigt den monatlichen Niederschlag einer Stadt von Januar bis Mai in Millimetern. Wie groß ist der Monatsdurchschnitt dieser fünf Monate in mm?"),
        S(["Toplam: {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e} mm.", "Ortalama: {=a+b+c+d+e} / 5 = {x} mm."],
          ["Total: {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e} mm.", "Mean: {=a+b+c+d+e} / 5 = {x} mm."],
          ["Summe: {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e} mm.", "Mittelwert: {=a+b+c+d+e} / 5 = {x} mm."])),
      K({ ...SV, M: "(a + b + c + d + e) / 5", x: "c", d1: "M", d2: "5 * M - a - b - d", d3: "c + 2", d4: "c - 1" },
        ["(a + b + c + d + e) % 5 == 0", "c != M"],
        T("Sütun grafiğinde beş sınıfın (A, B, C, D, E) bir etkinliğe katılan öğrenci sayıları verilmiş, C sınıfının sütunundaki sayı silinmiştir. Sınıf başına ortalama katılım {=(a+b+c+d+e)/5} öğrenci olduğuna göre C sınıfından kaç öğrenci katılmıştır?",
          "The bar chart shows how many students from five classes (A, B, C, D, E) joined an event; the number for class C has been erased. The mean is {=(a+b+c+d+e)/5} students per class. How many students from class C joined?",
          "Das Säulendiagramm zeigt, wie viele Schüler aus fünf Klassen (A, B, C, D, E) an einer Veranstaltung teilnahmen; die Zahl für Klasse C fehlt. Der Durchschnitt beträgt {=(a+b+c+d+e)/5} Schüler pro Klasse. Wie viele Schüler aus Klasse C nahmen teil?"),
        S(["Toplam = ortalama · 5 = {=(a+b+c+d+e)/5} · 5 = {=a+b+c+d+e}.", "Bilinenler: {a} + {b} + {d} + {e} = {=a+b+d+e}.", "C: {=a+b+c+d+e} − {=a+b+d+e} = {x}."],
          ["Total = mean · 5 = {=(a+b+c+d+e)/5} · 5 = {=a+b+c+d+e}.", "Known bars: {a} + {b} + {d} + {e} = {=a+b+d+e}.", "C: {=a+b+c+d+e} − {=a+b+d+e} = {x}."],
          ["Summe = Mittelwert · 5 = {=(a+b+c+d+e)/5} · 5 = {=a+b+c+d+e}.", "Bekannte Säulen: {a} + {b} + {d} + {e} = {=a+b+d+e}.", "C: {=a+b+c+d+e} − {=a+b+d+e} = {x}."])),
      K({ a: { min: 8, max: 18 }, b: { min: 8, max: 18 }, c: { min: 8, max: 18 }, d: { min: 8, max: 18 }, k1: { min: 8, max: 18 }, k2: { min: 8, max: 18 }, k3: { min: 8, max: 18 }, k4: { min: 8, max: 18 }, x: "abs((a + b + c + d) - (k1 + k2 + k3 + k4))", d1: "abs(a - k1)", d2: "a + b + c + d", d3: "x + 2", d4: "x + 4" },
        ["x >= 3", "d1 != x"],
        T("Sütun grafiğinde 9. sınıf şubelerindeki kız ve erkek öğrenci sayıları verilmiştir. Bu dört şubedeki toplam kız sayısı ile toplam erkek sayısı arasındaki fark kaçtır?",
          "The bar chart shows the numbers of girls and boys in four grade 9 classes. What is the difference between the total number of girls and the total number of boys?",
          "Das Säulendiagramm zeigt die Zahl der Mädchen und Jungen in vier Klassen der 9. Stufe. Wie groß ist der Unterschied zwischen der Gesamtzahl der Mädchen und der Jungen?"),
        S(["Kızlar: {a} + {b} + {c} + {d} = {=a+b+c+d}.", "Erkekler: {k1} + {k2} + {k3} + {k4} = {=k1+k2+k3+k4}.", "Fark: {x}."],
          ["Girls: {a} + {b} + {c} + {d} = {=a+b+c+d}.", "Boys: {k1} + {k2} + {k3} + {k4} = {=k1+k2+k3+k4}.", "Difference: {x}."],
          ["Mädchen: {a} + {b} + {c} + {d} = {=a+b+c+d}.", "Jungen: {k1} + {k2} + {k3} + {k4} = {=k1+k2+k3+k4}.", "Differenz: {x}."])),
    ],
  });

  // ---------- 3) Çizgi grafiği ----------
  const CV = (lo, hi) => ({ y1: { min: lo, max: hi }, y2: { min: lo, max: hi }, y3: { min: lo, max: hi }, y4: { min: lo, max: hi }, y5: { min: lo, max: hi }, y6: { min: lo, max: hi } });
  add({
    id: "mat-9-cizgi-grafigi", level: 2,
    ...K({ ...CV(8, 30), x: "max(y1, y2, y3, y4, y5, y6) - min(y1, y2, y3, y4, y5, y6)", d1: "max(y1, y2, y3, y4, y5, y6)", d2: "y6 - y1 + 40", d3: "x + 2", d4: "min(y1, y2, y3, y4, y5, y6)" },
      ["x >= 4", "d2 != x"],
      T("Çizgi grafiğinde bir şehirde bir hafta boyunca ölçülen öğle sıcaklıkları verilmiştir. Bu ölçümlerin açıklığı (en yüksek ile en düşük sıcaklık farkı) kaç °C'dir?",
        "The line graph shows the noon temperatures in a city over a week. What is the range (difference between highest and lowest) of these measurements, in °C?",
        "Das Liniendiagramm zeigt die Mittagstemperaturen einer Stadt in einer Woche. Wie groß ist die Spannweite (Differenz zwischen höchster und tiefster Temperatur) in °C?"),
      S(["En yüksek: {=max(y1,y2,y3,y4,y5,y6)} °C, en düşük: {=min(y1,y2,y3,y4,y5,y6)} °C.", "Açıklık: {x} °C."],
        ["Highest: {=max(y1,y2,y3,y4,y5,y6)} °C, lowest: {=min(y1,y2,y3,y4,y5,y6)} °C.", "Range: {x} °C."],
        ["Höchste: {=max(y1,y2,y3,y4,y5,y6)} °C, tiefste: {=min(y1,y2,y3,y4,y5,y6)} °C.", "Spannweite: {x} °C."]), { unit: "°C" }),
    // Kurgular: açıklık, en büyük günlük artış, ortalama, iki ölçüm arasındaki büyüme hızı, eksik değer ortalamadan
    scenarios: [
      {},
      K({ ...CV(100, 400), x: "max(y2 - y1, y3 - y2, y4 - y3, y5 - y4, y6 - y5)", d1: "y6 - y1", d2: "max(y1, y2, y3, y4, y5, y6) - min(y1, y2, y3, y4, y5, y6)", d3: "x + 10", d4: "x - 5" },
        ["x >= 20", "d1 != x", "d2 != x"],
        T("Çizgi grafiğinde bir müzenin bir haftadaki günlük ziyaretçi sayıları verilmiştir. Bir günden ertesi güne en büyük artış kaç ziyaretçidir?",
          "The line graph shows a museum's daily visitors over a week. What is the largest increase from one day to the next?",
          "Das Liniendiagramm zeigt die täglichen Besucherzahlen eines Museums in einer Woche. Wie groß ist die größte Zunahme von einem Tag zum nächsten?"),
        S(["Ardışık farklar: {=y2-y1}, {=y3-y2}, {=y4-y3}, {=y5-y4}, {=y6-y5}.", "En büyük artış: {x}."],
          ["Day-to-day changes: {=y2-y1}, {=y3-y2}, {=y4-y3}, {=y5-y4}, {=y6-y5}.", "Largest increase: {x}."],
          ["Änderungen von Tag zu Tag: {=y2-y1}, {=y3-y2}, {=y4-y3}, {=y5-y4}, {=y6-y5}.", "Größte Zunahme: {x}."])),
      K({ ...CV(4, 15), x: "(y1 + y2 + y3 + y4 + y5 + y6) / 6", d1: "(y1 + y2 + y3 + y4 + y5 + y6) / 5", d2: "(max(y1, y2, y3, y4, y5, y6) + min(y1, y2, y3, y4, y5, y6)) / 2", d3: "x + 1", d4: "y6" },
        ["(y1 + y2 + y3 + y4 + y5 + y6) % 6 == 0", "d2 != x", "y6 != x", "d1 != d4"],
        T("Çizgi grafiğinde Ayşe'nin bir haftada her gün attığı adım sayıları bin adım cinsinden verilmiştir. Ayşe günde ortalama kaç bin adım atmıştır?",
          "The line graph shows the number of steps Ayşe took each day of a week, in thousands. On average, how many thousand steps did she take per day?",
          "Das Liniendiagramm zeigt Ayşes Schritte an jedem Tag einer Woche in Tausend. Wie viele tausend Schritte ging sie im Durchschnitt pro Tag?"),
        S(["Toplam: {y1} + {y2} + {y3} + {y4} + {y5} + {y6} = {=y1+y2+y3+y4+y5+y6}.", "Ortalama: {=y1+y2+y3+y4+y5+y6} / 6 = {x}."],
          ["Total: {y1} + {y2} + {y3} + {y4} + {y5} + {y6} = {=y1+y2+y3+y4+y5+y6}.", "Mean: {=y1+y2+y3+y4+y5+y6} / 6 = {x}."],
          ["Summe: {y1} + {y2} + {y3} + {y4} + {y5} + {y6} = {=y1+y2+y3+y4+y5+y6}.", "Mittelwert: {=y1+y2+y3+y4+y5+y6} / 6 = {x}."])),
      K({ y1: { min: 5, max: 10 }, g: { min: 2, max: 6 }, y2: "y1 + g", y3: "y2 + g", y4: "y3 + g", y5: "y4 + g", y6: "y5 + g", t: { min: 8, max: 12 }, x: "y1 + (t - 1) * g", d1: "y1 + t * g", d2: "y6 + (t - 5) * g + g", d3: "t * g", d4: "y6 + t - 6" },
        ["d2 != x", "d2 != d1"],
        T("Çizgi grafiğinde bir fidanın haftalara göre boyu verilmiştir. Fidan her hafta aynı miktarda uzamaya devam ederse {t}. haftanın sonunda boyu kaç cm olur?",
          "The line graph shows a seedling's height week by week. If it keeps growing by the same amount each week, how tall will it be at the end of week {t}, in cm?",
          "Das Liniendiagramm zeigt die Höhe eines Setzlings Woche für Woche. Wenn er weiter jede Woche gleich viel wächst, wie hoch ist er am Ende der Woche {t} in cm?"),
        S(["Grafik doğrusal artıyor: her hafta {g} cm uzuyor.", "Boy = {y1} + (hafta − 1) · {g}.", "{t}. hafta: {y1} + {=t-1} · {g} = {x} cm."],
          ["The graph increases linearly: it grows {g} cm every week.", "Height = {y1} + (week − 1) · {g}.", "Week {t}: {y1} + {=t-1} · {g} = {x} cm."],
          ["Der Graph steigt linear: jede Woche {g} cm.", "Höhe = {y1} + (Woche − 1) · {g}.", "Woche {t}: {y1} + {=t-1} · {g} = {x} cm."])),
      K({ ...CV(20, 60), M: "(y1 + y2 + y3 + y4 + y5 + y6) / 6", x: "y6", d1: "M", d2: "y5", d3: "y6 + 5", d4: "y6 - 3" },
        ["(y1 + y2 + y3 + y4 + y5 + y6) % 6 == 0", "y6 != M", "y5 != y6"],
        T("Çizgi grafiğinde bir kantinin bir haftadaki günlük kazançları (TL) verilmiş, cumartesi gününün değeri silinmiştir. Altı günün ortalama kazancı {=(y1+y2+y3+y4+y5+y6)/6} TL olduğuna göre cumartesi kazancı kaç TL'dir?",
          "The line graph shows a canteen's daily earnings (TL) for a week; Saturday's value has been erased. The mean for the six days is {=(y1+y2+y3+y4+y5+y6)/6} TL. What did the canteen earn on Saturday, in TL?",
          "Das Liniendiagramm zeigt die Tageseinnahmen (TL) einer Kantine in einer Woche; der Wert für Samstag fehlt. Der Durchschnitt der sechs Tage beträgt {=(y1+y2+y3+y4+y5+y6)/6} TL. Wie viel TL wurden am Samstag eingenommen?"),
        S(["Toplam = {=(y1+y2+y3+y4+y5+y6)/6} · 6 = {=y1+y2+y3+y4+y5+y6} TL.", "Diğer günler: {y1} + {y2} + {y3} + {y4} + {y5} = {=y1+y2+y3+y4+y5}.", "Cumartesi: {=y1+y2+y3+y4+y5+y6} − {=y1+y2+y3+y4+y5} = {x} TL."],
          ["Total = {=(y1+y2+y3+y4+y5+y6)/6} · 6 = {=y1+y2+y3+y4+y5+y6} TL.", "Other days: {y1} + {y2} + {y3} + {y4} + {y5} = {=y1+y2+y3+y4+y5}.", "Saturday: {=y1+y2+y3+y4+y5+y6} − {=y1+y2+y3+y4+y5} = {x} TL."],
          ["Summe = {=(y1+y2+y3+y4+y5+y6)/6} · 6 = {=y1+y2+y3+y4+y5+y6} TL.", "Übrige Tage: {y1} + {y2} + {y3} + {y4} + {y5} = {=y1+y2+y3+y4+y5}.", "Samstag: {=y1+y2+y3+y4+y5+y6} − {=y1+y2+y3+y4+y5} = {x} TL."])),
    ],
  });
})();
