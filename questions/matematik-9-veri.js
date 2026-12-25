// MATEMATİK · 9. sınıf (Maarif MAT.9.7 İstatistiksel araştırma süreci, MAT.9.8 Veriden olasılığa): histogram (şekilli),
// standart sapma, ağaç şemasıyla olasılık (şekilli) (#246). Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Standart sapmada
// ders kitaplarındaki gibi (n − 1) paydası kullanılır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-veri.js
// histogramı tek tek öğrenci puanlarına açarak, veriyi listeleyip sapmaları toplayarak ve olası tüm çekilişleri sayarak yeniden hesaplar.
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
  // histogram: 5 sınıf (50–60, …, 90–100); gizli: "?" yazılacak sütun sırası (0 tabanlı)
  const histo = (f, v, o = {}) => {
    const s = f.svg(330, 220), fr = [v.f1, v.f2, v.f3, v.f4, v.f5], x0 = 52, y0 = 172, W = 240, H = 128, bw = W / 5, ymax = Math.max(...fr) * 1.15;
    fr.forEach((q, i) => {
      const h = (q / ymax) * H;
      if (i === o.gizli) s.add(f.rect(x0 + i * bw, y0 - h, bw, h, "ghost"));
      else s.add(f.rect(x0 + i * bw, y0 - h, bw, h, (o.vurgu || []).includes(i) ? "liq2" : "liq"), f.rect(x0 + i * bw, y0 - h, bw, h, "thin"));
      s.add(f.text(x0 + i * bw + bw / 2, y0 - h - 9, i === o.gizli ? "?" : f.n(q), { size: 12 }));
    });
    for (let i = 0; i <= 5; i++) s.add(f.text(x0 + i * bw, y0 + 13, f.n(50 + 10 * i), { cls: "mut", size: 11 }));
    s.add(f.arrow(x0, y0, x0, y0 - H - 24), f.arrow(x0, y0, x0 + W + 18, y0));
    s.add(f.text(x0 + 4, y0 - H - 30, o.yEt || f.t({ tr: "Öğrenci sayısı", en: "Students", de: "Schüler" }), { a: "start", size: 12 }));
    s.add(f.text(x0 + W / 2, y0 + 32, o.xEt || f.t({ tr: "Puan", en: "Score", de: "Punkte" }), { size: 12 }));
    return s;
  };
  // ağaç şeması: iki aşama; dallar [üst, alt] olasılık yazıları, sonuç adları
  const agac = (f, o) => {
    const s = f.svg(330, 210), R = [24, 105], A1 = [[120, 50], [120, 160]], U = [[[220, 22], [220, 78]], [[220, 132], [220, 188]]];
    s.add(f.circle(R[0], R[1], 3));
    A1.forEach((p, i) => {
      const vi = (o.vurgu || []).some((w) => w[0] === i);
      s.add(f.line(R[0], R[1], p[0] - 12, p[1], vi ? "acc" : "ln"), f.text(p[0], p[1], o.ad[i], { size: 13 }));
      s.add(f.text((R[0] + p[0]) / 2 - 6, (R[1] + p[1]) / 2 + (i ? 14 : -8), o.p1[i], { size: 12, halo: true }));
      U[i].forEach((q, j) => {
        const vj = (o.vurgu || []).some((w) => w[0] === i && w[1] === j);
        s.add(f.line(p[0] + 12, p[1], q[0] - 12, q[1], vj ? "acc" : "ln"), f.text(q[0], q[1], (o.ad2 || o.ad)[j], { size: 13 }));
        s.add(f.text((p[0] + q[0]) / 2 + 2, (p[1] + q[1]) / 2 + (j ? 13 : -7), o.p2[i][j], { size: 12, halo: true }));
        s.add(f.text(q[0] + 18, q[1], o.ad[i] + (o.ad2 || o.ad)[j], { a: "start", size: 12, cls: "mut" }));
      });
    });
    return s;
  };
  const kesirYaz = (p, q) => p + "/" + q;
  const torba = (v, f, iade, vurgu) => {
    const n = v.r + v.b, m = iade ? n : n - 1, K1 = f.t({ tr: "K", en: "R", de: "R" }), M1 = f.t({ tr: "M", en: "B", de: "B" });
    return agac(f, { vurgu, ad: [K1, M1], p1: [kesirYaz(v.r, n), kesirYaz(v.b, n)], p2: [[kesirYaz(iade ? v.r : v.r - 1, m), kesirYaz(v.b, m)], [kesirYaz(v.r, m), kesirYaz(iade ? v.b : v.b - 1, m)]] });
  };

  const SEKIL = {
    "mat-9-histogram": [
      (v, f) => histo(f, v),
      (v, f) => histo(f, v, { vurgu: [2, 3, 4] }),
      (v, f) => histo(f, v, { vurgu: [3, 4] }),
      (v, f) => histo(f, v, { xEt: f.t({ tr: "Puan (sınıf orta değeri: 55, 65, …)", en: "Score (class midpoints: 55, 65, …)", de: "Punkte (Klassenmitten: 55, 65, …)" }) }),
      (v, f) => histo(f, v, { gizli: 2 }),
    ],
    "mat-9-agac-olasilik": [
      (v, f) => torba(v, f, false, [[0, 0]]),
      (v, f) => torba(v, f, false, [[0, 1], [1, 0]]),
      (v, f) => torba(v, f, true, [[1, 1]]),
      (v, f) => torba(v, f, false, [[0, 0], [0, 1], [1, 0]]),
      (v, f) => agac(f, { vurgu: [[0, 0], [1, 0]], ad: [f.t({ tr: "Y", en: "R", de: "R" }), f.t({ tr: "Y'", en: "R'", de: "R'" })], ad2: [f.t({ tr: "G", en: "L", de: "V" }), f.t({ tr: "G'", en: "L'", de: "V'" })], p1: [kesirYaz(v.p, 10), kesirYaz(10 - v.p, 10)], p2: [[kesirYaz(v.q1, 10), kesirYaz(10 - v.q1, 10)], [kesirYaz(v.q2, 10), kesirYaz(10 - v.q2, 10)]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-veri", grade: 9, ...t }));

  // ---------- 1) Histogram ----------
  const FR = { f1: { min: 2, max: 9 }, f2: { min: 3, max: 12 }, f3: { min: 4, max: 15 }, f4: { min: 3, max: 12 }, f5: { min: 1, max: 8 } };
  add({
    id: "mat-9-histogram", level: 1,
    ...K({ ...FR, x: "f1 + f2 + f3 + f4 + f5", d1: "f1 + f2 + f3 + f4", d2: "f2 + f3 + f4 + f5", d3: "x + 5", d4: "max(f1, f2, f3, f4, f5) * 5" },
      [],
      T("Histogramda bir sınavdaki puanların sınıflara göre dağılımı verilmiştir. Bu sınava kaç öğrenci girmiştir?",
        "The histogram shows how the scores of an exam are distributed over classes. How many students took the exam?",
        "Das Histogramm zeigt, wie sich die Punkte einer Prüfung auf Klassen verteilen. Wie viele Schüler haben die Prüfung geschrieben?"),
      S(["Her sütunun yüksekliği o sınıftaki öğrenci sayısıdır.", "{f1} + {f2} + {f3} + {f4} + {f5} = {x}."],
        ["The height of each bar is the number of students in that class.", "{f1} + {f2} + {f3} + {f4} + {f5} = {x}."],
        ["Die Höhe jeder Säule ist die Anzahl der Schüler in dieser Klasse.", "{f1} + {f2} + {f3} + {f4} + {f5} = {x}."])),
    // Kurgular: toplam, eşik üstü sayı, yüzde, gruplanmış ortalama, eksik sütun
    scenarios: [
      {},
      K({ ...FR, x: "f3 + f4 + f5", d1: "f4 + f5", d2: "f1 + f2", d3: "f1 + f2 + f3", d4: "f3 + f4 + f5 + f2" },
        [],
        T("Histogramdaki sınavda 70 ve üzeri puan alanlar bir sonraki seviyeye geçiyor. Kaç öğrenci bir sonraki seviyeye geçmiştir?",
          "In the exam shown in the histogram, students scoring 70 or more move up a level. How many students move up?",
          "Bei der Prüfung im Histogramm steigen Schüler mit 70 oder mehr Punkten eine Stufe auf. Wie viele Schüler steigen auf?"),
        S(["70 ve üzeri puanlar 70–80, 80–90 ve 90–100 sınıflarındadır.", "{f3} + {f4} + {f5} = {x}."],
          ["Scores of 70 or more are in the classes 70–80, 80–90 and 90–100.", "{f3} + {f4} + {f5} = {x}."],
          ["Punkte ab 70 liegen in den Klassen 70–80, 80–90 und 90–100.", "{f3} + {f4} + {f5} = {x}."])),
      K({ ...FR, N: "f1 + f2 + f3 + f4 + f5", x: "100 * (f4 + f5) / N", d1: "f4 + f5", d2: "100 * f4 / N", d3: "100 * (f3 + f4 + f5) / N", d4: "100 - 100 * (f4 + f5) / N" },
        ["(100 * (f4 + f5)) % N == 0", "(100 * f4) % N == 0", "(100 * (f3 + f4 + f5)) % N == 0"],
        T("Histogramdaki sınavda 80 ve üzeri puan alan öğrenciler, sınava girenlerin yüzde kaçıdır?",
          "In the exam shown in the histogram, what percentage of the students scored 80 or more?",
          "Wie viel Prozent der Schüler haben bei der Prüfung im Histogramm 80 oder mehr Punkte erreicht?"),
        S(["Toplam öğrenci: {N}.", "80 ve üzeri: {f4} + {f5} = {=f4+f5}.", "Yüzde: {=f4+f5} / {N} · 100 = {x}."],
          ["Total students: {N}.", "80 or more: {f4} + {f5} = {=f4+f5}.", "Percentage: {=f4+f5} / {N} · 100 = {x}."],
          ["Schüler insgesamt: {N}.", "80 oder mehr: {f4} + {f5} = {=f4+f5}.", "Prozent: {=f4+f5} / {N} · 100 = {x}."]), { unit: "%" }),
      K({ ...FR, N: "f1 + f2 + f3 + f4 + f5", T0: "55 * f1 + 65 * f2 + 75 * f3 + 85 * f4 + 95 * f5", x: "T0 / N", d1: "75", d2: "T0 / 5", d3: "x + 10", d4: "x - 5" },
        ["T0 % N == 0", "T0 / N != 75"],
        T("Histogramdaki her sınıftaki öğrencilerin puanını o sınıfın orta değeri kabul ederek sınıfın puan ortalamasını yaklaşık olarak hesaplayınız.",
          "Taking every student's score as the midpoint of their class in the histogram, estimate the mean score.",
          "Nimm für jeden Schüler die Klassenmitte seiner Klasse im Histogramm als Punktzahl und schätze den Mittelwert."),
        S(["Orta değerler: 55, 65, 75, 85, 95.", "Toplam: 55 · {f1} + 65 · {f2} + 75 · {f3} + 85 · {f4} + 95 · {f5} = {T0}.", "Ortalama: {T0} / {N} = {x}."],
          ["Midpoints: 55, 65, 75, 85, 95.", "Sum: 55 · {f1} + 65 · {f2} + 75 · {f3} + 85 · {f4} + 95 · {f5} = {T0}.", "Mean: {T0} / {N} = {x}."],
          ["Klassenmitten: 55, 65, 75, 85, 95.", "Summe: 55 · {f1} + 65 · {f2} + 75 · {f3} + 85 · {f4} + 95 · {f5} = {T0}.", "Mittelwert: {T0} / {N} = {x}."])),
      K({ ...FR, N: "f1 + f2 + f3 + f4 + f5", x: "f3", d1: "N - f1 - f2 - f4", d2: "f3 + 1", d3: "N - f3", d4: "f3 + 2" },
        ["d1 != f3"],
        T("Bir sınava {N} öğrenci girmiştir. Histogramda 70–80 puan aralığının sütunu silinmiştir. Bu aralıkta kaç öğrenci vardır?",
          "{N} students took an exam. In the histogram, the bar for the 70–80 class has been erased. How many students are in this class?",
          "{N} Schüler haben eine Prüfung geschrieben. Im Histogramm fehlt die Säule für die Klasse 70–80. Wie viele Schüler sind in dieser Klasse?"),
        S(["Diğer sütunların toplamı: {f1} + {f2} + {f4} + {f5} = {=f1+f2+f4+f5}.", "70–80 aralığı: {N} − {=f1+f2+f4+f5} = {x}."],
          ["Sum of the other bars: {f1} + {f2} + {f4} + {f5} = {=f1+f2+f4+f5}.", "Class 70–80: {N} − {=f1+f2+f4+f5} = {x}."],
          ["Summe der anderen Säulen: {f1} + {f2} + {f4} + {f5} = {=f1+f2+f4+f5}.", "Klasse 70–80: {N} − {=f1+f2+f4+f5} = {x}."])),
    ],
  });

  // ---------- 2) Standart sapma ----------
  add({
    id: "mat-9-standart-sapma", level: 2,
    ...K({ m: { min: 10, max: 40 }, a: { min: 2, max: 6 }, x: "a", d1: "a * a", d2: "2 * a", d3: "a + 1", d4: "4 * a * a / 5" },
      [],
      T("Bir öğrencinin beş denemedeki net sayıları {=m+a}, {=m-a}, {m}, {=m+a} ve {=m-a} olarak kaydedilmiştir. Bu verinin standart sapması kaçtır?",
        "A student's scores in five practice tests are {=m+a}, {=m-a}, {m}, {=m+a} and {=m-a}. What is the standard deviation of these data?",
        "Die Ergebnisse eines Schülers in fünf Probetests sind {=m+a}, {=m-a}, {m}, {=m+a} und {=m-a}. Wie groß ist die Standardabweichung dieser Daten?"),
      S(["Ortalama: ({=m+a} + {=m-a} + {m} + {=m+a} + {=m-a}) / 5 = {m}.", "Sapmaların kareleri: {=a*a}, {=a*a}, 0, {=a*a}, {=a*a}; toplam {=4*a*a}.", "Standart sapma = √({=4*a*a} / (5 − 1)) = √{=a*a} = {x}."],
        ["Mean: ({=m+a} + {=m-a} + {m} + {=m+a} + {=m-a}) / 5 = {m}.", "Squared deviations: {=a*a}, {=a*a}, 0, {=a*a}, {=a*a}; sum {=4*a*a}.", "Standard deviation = √({=4*a*a} / (5 − 1)) = √{=a*a} = {x}."],
        ["Mittelwert: ({=m+a} + {=m-a} + {m} + {=m+a} + {=m-a}) / 5 = {m}.", "Quadrierte Abweichungen: {=a*a}, {=a*a}, 0, {=a*a}, {=a*a}; Summe {=4*a*a}.", "Standardabweichung = √({=4*a*a} / (5 − 1)) = √{=a*a} = {x}."])),
    // Kurgular: standart sapma, varyans, sabit ekleme, sabitle çarpma, üç ölçümlü veri
    scenarios: [
      {},
      K({ m: { min: 10, max: 40 }, a: { min: 2, max: 6 }, x: "a * a", d1: "a", d2: "4 * a * a", d3: "4 * a * a / 5", d4: "2 * a * a" },
        [],
        T("Bir fırının beş gündeki ekmek satışları (yüz adet olarak) {=m-a}, {=m+a}, {=m-a}, {m} ve {=m+a} olarak kaydedilmiştir. Bu verinin varyansı kaçtır?",
          "A bakery's bread sales over five days (in hundreds) are {=m-a}, {=m+a}, {=m-a}, {m} and {=m+a}. What is the variance of these data?",
          "Die Brotverkäufe einer Bäckerei an fünf Tagen (in Hundert) sind {=m-a}, {=m+a}, {=m-a}, {m} und {=m+a}. Wie groß ist die Varianz dieser Daten?"),
        S(["Ortalama {m}; sapmaların kareleri toplamı 4 · {=a*a} = {=4*a*a}.", "Varyans = {=4*a*a} / (5 − 1) = {x}."],
          ["The mean is {m}; the sum of squared deviations is 4 · {=a*a} = {=4*a*a}.", "Variance = {=4*a*a} / (5 − 1) = {x}."],
          ["Der Mittelwert ist {m}; die Summe der quadrierten Abweichungen ist 4 · {=a*a} = {=4*a*a}.", "Varianz = {=4*a*a} / (5 − 1) = {x}."])),
      K({ s: { min: 2, max: 9 }, c: { min: 3, max: 15 }, x: "s", d1: "s + c", d2: "s * c", d3: "c", d4: "s + 1" },
        [],
        T("Bir sınıfın sınav puanlarının standart sapması {s} olarak hesaplanmıştır. Öğretmen herkesin puanına {c} puan ekliyor. Yeni puanların standart sapması kaçtır?",
          "The standard deviation of a class's exam scores is {s}. The teacher adds {c} points to everyone's score. What is the standard deviation of the new scores?",
          "Die Standardabweichung der Prüfungspunkte einer Klasse ist {s}. Die Lehrerin addiert zu jeder Punktzahl {c} Punkte. Wie groß ist die Standardabweichung der neuen Punkte?"),
        S(["Her veriye aynı sayı eklenince ortalama da o kadar artar; sapmalar değişmez.", "Standart sapma aynı kalır: {x}."],
          ["Adding the same number to every value raises the mean by that number; the deviations do not change.", "The standard deviation stays the same: {x}."],
          ["Wird zu jedem Wert dieselbe Zahl addiert, steigt der Mittelwert um diese Zahl; die Abweichungen bleiben gleich.", "Die Standardabweichung bleibt gleich: {x}."])),
      K({ s: { min: 2, max: 9 }, k: { min: 2, max: 5 }, x: "s * k", d1: "s", d2: "s + k", d3: "s * k * k", d4: "s * k + 1" },
        [],
        T("Bir veri grubunun standart sapması {s} olarak veriliyor. Gruptaki her değer {k} ile çarpılıyor. Yeni veri grubunun standart sapması kaçtır?",
          "A data set has standard deviation {s}. Every value is multiplied by {k}. What is the standard deviation of the new data set?",
          "Ein Datensatz hat die Standardabweichung {s}. Jeder Wert wird mit {k} multipliziert. Wie groß ist die Standardabweichung des neuen Datensatzes?"),
        S(["Her değer {k} ile çarpılınca her sapma da {k} ile çarpılır.", "Yeni standart sapma: {s} · {k} = {x}."],
          ["When every value is multiplied by {k}, every deviation is multiplied by {k} too.", "New standard deviation: {s} · {k} = {x}."],
          ["Wird jeder Wert mit {k} multipliziert, wird auch jede Abweichung mit {k} multipliziert.", "Neue Standardabweichung: {s} · {k} = {x}."])),
      K({ m: { min: 20, max: 80 }, b: { min: 2, max: 9 }, x: "b", d1: "b * b", d2: "2 * b", d3: "b / 2", d4: "b + 2" },
        [],
        T("Bir sporcu uzun atlamada üç deneme yapıyor; atlayışları {=m+b}, {=m-b} ve {m} santimetre fazlasıyla 5 metreyi geçiyor. Bu üç fazlalığın standart sapması kaçtır?",
          "An athlete makes three long-jump attempts, beating 5 metres by {=m+b}, {=m-b} and {m} centimetres. What is the standard deviation of these three amounts?",
          "Eine Sportlerin springt dreimal weit und übertrifft 5 Meter um {=m+b}, {=m-b} und {m} Zentimeter. Wie groß ist die Standardabweichung dieser drei Werte?"),
        S(["Ortalama: ({=m+b} + {=m-b} + {m}) / 3 = {m}.", "Sapmaların kareleri: {=b*b}, {=b*b}, 0; toplam {=2*b*b}.", "Standart sapma = √({=2*b*b} / (3 − 1)) = {x}."],
          ["Mean: ({=m+b} + {=m-b} + {m}) / 3 = {m}.", "Squared deviations: {=b*b}, {=b*b}, 0; sum {=2*b*b}.", "Standard deviation = √({=2*b*b} / (3 − 1)) = {x}."],
          ["Mittelwert: ({=m+b} + {=m-b} + {m}) / 3 = {m}.", "Quadrierte Abweichungen: {=b*b}, {=b*b}, 0; Summe {=2*b*b}.", "Standardabweichung = √({=2*b*b} / (3 − 1)) = {x}."])),
    ],
  });

  // ---------- 3) Ağaç şemasıyla olasılık ----------
  add({
    id: "mat-9-agac-olasilik", level: 2, kesir: true,
    ...K({ r: { min: 3, max: 7 }, b: { min: 2, max: 6 }, n: "r + b", x: "r * (r - 1) / (n * (n - 1))", d1: "r * r / (n * n)", d2: "r / n", d3: "2 * r * b / (n * (n - 1))", d4: "r * (r - 1) / (n * n)" },
      ["r != b"],
      T("Bir torbada {r} kırmızı (K) ve {b} mavi (M) bilye vardır. Torbadan geri atılmadan art arda iki bilye çekiliyor. Ağaç şemasına göre iki bilyenin de kırmızı olma olasılığı kaçtır?",
        "A bag holds {r} red (R) and {b} blue (B) marbles. Two marbles are drawn one after the other without replacement. Using the tree diagram, what is the probability that both are red?",
        "Ein Beutel enthält {r} rote (R) und {b} blaue (B) Murmeln. Es werden nacheinander zwei Murmeln ohne Zurücklegen gezogen. Wie groß ist laut Baumdiagramm die Wahrscheinlichkeit, dass beide rot sind?"),
      S(["Birinci çekiliş: P(K) = {r}/{n}.", "Bir kırmızı çıktıktan sonra torbada {=r-1} kırmızı, toplam {=n-1} bilye kalır: P(K | K) = {=r-1}/{=n-1}.", "Dal boyunca çarp: {r}/{n} · {=r-1}/{=n-1} = {=x:k}."],
        ["First draw: P(R) = {r}/{n}.", "After a red, {=r-1} red out of {=n-1} marbles remain: P(R | R) = {=r-1}/{=n-1}.", "Multiply along the branch: {r}/{n} · {=r-1}/{=n-1} = {=x:k}."],
        ["Erster Zug: P(R) = {r}/{n}.", "Nach einer roten bleiben {=r-1} rote von {=n-1} Murmeln: P(R | R) = {=r-1}/{=n-1}.", "Entlang des Zweigs multiplizieren: {r}/{n} · {=r-1}/{=n-1} = {=x:k}."])),
    // Kurgular: iki kırmızı, farklı renk, geri atarak iki mavi, en az bir kırmızı, yağmur ve gecikme
    scenarios: [
      {},
      K({ r: { min: 3, max: 7 }, b: { min: 2, max: 6 }, n: "r + b", x: "2 * r * b / (n * (n - 1))", d1: "r * b / (n * (n - 1))", d2: "2 * r * b / (n * n)", d3: "r * (r - 1) / (n * (n - 1))", d4: "1 - 2 * r * b / (n * (n - 1))" },
        ["r != b"],
        T("Bir kutuda {r} kırmızı ve {b} mavi kalem vardır. Kutudan geri konmadan art arda iki kalem alınıyor. Alınan iki kalemin farklı renkte olma olasılığı kaçtır?",
          "A box holds {r} red and {b} blue pens. Two pens are taken one after the other without putting them back. What is the probability that the two pens have different colours?",
          "Eine Schachtel enthält {r} rote und {b} blaue Stifte. Es werden nacheinander zwei Stifte ohne Zurücklegen genommen. Wie groß ist die Wahrscheinlichkeit, dass sie verschiedene Farben haben?"),
        S(["İki dal uygun: KM ve MK.", "P(KM) = {r}/{n} · {b}/{=n-1}, P(MK) = {b}/{n} · {r}/{=n-1}.", "Toplam: 2 · {=r*b} / {=n*(n-1)} = {=x:k}."],
          ["Two branches fit: RB and BR.", "P(RB) = {r}/{n} · {b}/{=n-1}, P(BR) = {b}/{n} · {r}/{=n-1}.", "Total: 2 · {=r*b} / {=n*(n-1)} = {=x:k}."],
          ["Zwei Zweige passen: RB und BR.", "P(RB) = {r}/{n} · {b}/{=n-1}, P(BR) = {b}/{n} · {r}/{=n-1}.", "Summe: 2 · {=r*b} / {=n*(n-1)} = {=x:k}."])),
      K({ r: { min: 2, max: 7 }, b: { min: 2, max: 6 }, n: "r + b", x: "b * b / (n * n)", d1: "b * (b - 1) / (n * (n - 1))", d2: "b / n", d3: "2 * b / n", d4: "r * b / (n * n)" },
        ["r != b"],
        T("Bir torbada {r} kırmızı ve {b} mavi top vardır. Bir top çekilip rengine bakıldıktan sonra torbaya geri atılıyor ve ikinci bir top çekiliyor. İki topun da mavi olma olasılığı kaçtır?",
          "A bag holds {r} red and {b} blue balls. A ball is drawn, its colour noted, and it is put back; then a second ball is drawn. What is the probability that both balls are blue?",
          "Ein Beutel enthält {r} rote und {b} blaue Kugeln. Eine Kugel wird gezogen, ihre Farbe notiert und zurückgelegt; dann wird eine zweite gezogen. Wie groß ist die Wahrscheinlichkeit, dass beide blau sind?"),
        S(["Top geri atıldığı için ikinci çekilişte olasılıklar değişmez.", "P(MM) = {b}/{n} · {b}/{n} = {=x:k}."],
          ["Since the ball is put back, the probabilities on the second draw do not change.", "P(BB) = {b}/{n} · {b}/{n} = {=x:k}."],
          ["Da die Kugel zurückgelegt wird, ändern sich die Wahrscheinlichkeiten beim zweiten Zug nicht.", "P(BB) = {b}/{n} · {b}/{n} = {=x:k}."])),
      K({ r: { min: 2, max: 6 }, b: { min: 3, max: 7 }, n: "r + b", x: "1 - b * (b - 1) / (n * (n - 1))", d1: "b * (b - 1) / (n * (n - 1))", d2: "r / n", d3: "1 - b * b / (n * n)", d4: "2 * r * b / (n * (n - 1))" },
        ["r != b"],
        T("Bir torbada {r} kırmızı ve {b} mavi bilye vardır. Geri atılmadan iki bilye çekiliyor. Çekilen bilyelerden en az birinin kırmızı olma olasılığı kaçtır?",
          "A bag holds {r} red and {b} blue marbles. Two marbles are drawn without replacement. What is the probability that at least one of them is red?",
          "Ein Beutel enthält {r} rote und {b} blaue Murmeln. Es werden zwei Murmeln ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass mindestens eine rot ist?"),
        S(["Tümleyen olay: ikisi de mavi.", "P(MM) = {b}/{n} · {=b-1}/{=n-1} = {=b*(b-1)/(n*(n-1)):k}.", "P(en az bir K) = 1 − {=b*(b-1)/(n*(n-1)):k} = {=x:k}."],
          ["Complementary event: both blue.", "P(BB) = {b}/{n} · {=b-1}/{=n-1} = {=b*(b-1)/(n*(n-1)):k}.", "P(at least one R) = 1 − {=b*(b-1)/(n*(n-1)):k} = {=x:k}."],
          ["Gegenereignis: beide blau.", "P(BB) = {b}/{n} · {=b-1}/{=n-1} = {=b*(b-1)/(n*(n-1)):k}.", "P(mindestens eine R) = 1 − {=b*(b-1)/(n*(n-1)):k} = {=x:k}."])),
      K({ p: { min: 2, max: 6 }, q1: { min: 4, max: 9 }, q2: { min: 1, max: 3 }, x: "(p * q1 + (10 - p) * q2) / 100", d1: "p * q1 / 100", d2: "(q1 + q2) / 20", d3: "(p * q1 + p * q2) / 100", d4: "1 - (p * q1 + (10 - p) * q2) / 100" },
        ["q1 > q2", "p != 5"],
        T("Bir şehirde bir günün yağmurlu (Y) olma olasılığı {p}/10 olarak tahmin ediliyor. Yağmurlu günlerde servisin gecikme (G) olasılığı {q1}/10, yağmursuz günlerde ise {q2}/10 olarak ölçülmüştür. Rastgele bir günde servisin gecikme olasılığı kaçtır?",
          "In a city the probability that a day is rainy (R) is {p}/10. On rainy days the school bus is late (L) with probability {q1}/10, on dry days with probability {q2}/10. What is the probability that the bus is late on a random day?",
          "In einer Stadt ist ein Tag mit Wahrscheinlichkeit {p}/10 regnerisch (R). An Regentagen verspätet sich (V) der Schulbus mit Wahrscheinlichkeit {q1}/10, an trockenen Tagen mit {q2}/10. Wie groß ist die Wahrscheinlichkeit, dass sich der Bus an einem zufälligen Tag verspätet?"),
        S(["Gecikmeye giden iki dal var: yağmurlu ve gecikme, yağmursuz ve gecikme.", "{p}/10 · {q1}/10 + {=10-p}/10 · {q2}/10 = {=p*q1+(10-p)*q2}/100.", "Olasılık: {=x:k}."],
          ["Two branches lead to being late: rainy and late, dry and late.", "{p}/10 · {q1}/10 + {=10-p}/10 · {q2}/10 = {=p*q1+(10-p)*q2}/100.", "Probability: {=x:k}."],
          ["Zwei Zweige führen zur Verspätung: Regen und verspätet, trocken und verspätet.", "{p}/10 · {q1}/10 + {=10-p}/10 · {q2}/10 = {=p*q1+(10-p)*q2}/100.", "Wahrscheinlichkeit: {=x:k}."])),
    ],
  });
})();
