// MATEMATİK · 10. sınıf: iki değişkenli veri okuma, mutlak değer grafikleri ve yargıları (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-veri-mutlak-dort.js sayma ve tarama ile bulur.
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
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const POZ = ANS.map((v) => `${v} > 0`);

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  // birim kareli koordinat düzlemi (iki eksende aynı birim)
  const kafes = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const u = Math.min((o.w || 264) / (xmax - xmin), (o.h || 190) / (ymax - ymin)), top = o.top || 18;
    const ox = 160 - ((xmin + xmax) / 2) * u, oy = top + ymax * u;
    const X = (x) => ox + x * u, Y = (y) => oy - y * u, adim = u < 9 ? 5 : u < 17 ? 2 : 1;
    for (let i = xmin; i <= xmax; i++) s.add(f.line(X(i), Y(ymin), X(i), Y(ymax), "grid"));
    for (let j = ymin; j <= ymax; j++) s.add(f.line(X(xmin), Y(j), X(xmax), Y(j), "grid"));
    s.add(f.arrow(X(xmin) - 4, Y(0), X(xmax) + 12, Y(0), "thin"), f.text(X(xmax) + 16, Y(0) - 11, o.xad || "x", { size: 11 }), f.arrow(X(0), Y(ymin) + 4, X(0), Y(ymax) - 10, "thin"), f.text(X(0) + 9, Y(ymax) - 9, o.yad || "y", { size: 11, a: "start", halo: true }));
    for (let i = xmin; i <= xmax; i++) if (i !== 0 && i % adim === 0 && !(i === -1 && ymin < 0)) s.add(f.text(X(i), Y(0) + 12, eksi(i), { size: 10, halo: true }));
    for (let j = ymin; j <= ymax; j++) if (j !== 0 && j % adim === 0) s.add(f.text(X(0) - 5, Y(j), eksi(j), { size: 10, a: "end", halo: true }));
    return { X, Y, u, P: (x, y) => [X(x), Y(y)], alt: Y(ymin) };
  };
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps, figure) => ({ vars: { ...vars, ...FL }, where, text, statements, steps, figure });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const incele = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");

  // ---------- 1) Veri: iki değişken (tablo, serpme, şerit, sütun, mozaik) ----------
  const RES = [[3, -1, 2, -1, 1, -2], [2, -1, 3, -1, 2, 0], [3, -2, 4, -1, 2, -2], [2, -3, 3, -1, 1, -1], [4, -2, 1, -3, 2, -1], [3, -1, 2, -1, 4, -2]];
  const res = (i) => `pick(i, ${RES.map((r) => r[i]).join(", ")})`;
  const VD = [
    // --- iki yönlü tablo: ilişki olmasaydı ---
    K({ i: { min: 1, max: 4 }, q: "pick(i, 4, 5, 8, 10)", p: { min: 2, max: 7 }, t: { min: 3, max: 8 }, u: { min: 3, max: 8 }, a: "q * t", b: "p * t", c: "q * u", e: { min: 4, max: 60 }, x: "p * u - e", d1: "p * u", d2: "b - e", d3: "c - p * u", d4: "c - e" },
      [...POZ, "p < q", "x >= 3", "a <= 80", "c <= 80", "a != c", "b > e"],
      T("Bir kursta sınava giren öğrencilerin deneme uygulaması kullanıp kullanmadığı ve sınavı geçip geçmediği tabloda verilmiştir. İki durum arasında ilişki olmasaydı, yani geçme oranı iki grupta aynı olsaydı, uygulamayı kullanmayanlardan kaç kişi daha sınavı geçmiş olurdu?",
        "The table shows whether students in a course used a practice app and whether they passed the exam. If there were no association, that is, if both groups had the same pass rate, how many more of the non-users would have passed?",
        "Die Tabelle zeigt, ob die Kursteilnehmenden eine Übungs-App genutzt und die Prüfung bestanden haben. Gäbe es keinen Zusammenhang, wäre also die Bestehensquote in beiden Gruppen gleich: Wie viele Nichtnutzende mehr hätten bestanden?"),
      L3(["Kullananların geçme oranı {b}/{a} = {=b/a:k} olur.", "Aynı oranla kullanmayanlardan {c} · {=b/a:k} = {=p*u} kişi geçerdi.", "Fark: {=p*u} − {e} = {x} kişi."],
        ["The pass rate of users is {b}/{a} = {=b/a:k}.", "At the same rate {c} · {=b/a:k} = {=p*u} non-users would pass.", "Difference: {=p*u} − {e} = {x}."],
        ["Die Bestehensquote der Nutzenden ist {b}/{a} = {=b/a:k}.", "Bei gleicher Quote hätten {c} · {=b/a:k} = {=p*u} Nichtnutzende bestanden.", "Unterschied: {=p*u} − {e} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 120);
        tablo(f, s, 12, 12, [104, 68, 68, 60], [["", L(f, "Geçti", "Passed", "Bestanden"), L(f, "Kaldı", "Failed", "Nicht"), L(f, "Toplam", "Total", "Summe")], [L(f, "Kullanan", "Used app", "Mit App"), String(v.b), String(v.a - v.b), String(v.a)], [L(f, "Kullanmayan", "No app", "Ohne App"), String(v.e), String(v.c - v.e), String(v.c)]], 30);
        return s;
      } }),
    // --- serpme grafiği ve doğru: doğrunun üstündeki farklar ---
    K({ i: { min: 1, max: 6 }, m: { values: [1, 2] }, n: { min: 3, max: 6 }, r1: res(0), r2: res(1), r3: res(2), r4: res(3), r5: res(4), r6: res(5), x: "max(r1, 0) + max(r2, 0) + max(r3, 0) + max(r4, 0) + max(r5, 0) + max(r6, 0)", d1: "abs(r1) + abs(r2) + abs(r3) + abs(r4) + abs(r5) + abs(r6)", d2: "if(r1 > 0, 1, 0) + if(r2 > 0, 1, 0) + if(r3 > 0, 1, 0) + if(r4 > 0, 1, 0) + if(r5 > 0, 1, 0) + if(r6 > 0, 1, 0)", d3: "d1 - x", d4: "x - d3" },
      [...POZ],
      T("Bir seradaki 6 fidenin gördüğü bakım süresi (x, hafta) ile boyu (y, cm) serpme grafiğinde verilmiştir; noktaların yanındaki sayılar fide boylarıdır. Grafikteki eğilim doğrusu y = {if:m == 1||{m}}x + {n} doğrusudur. Doğrunun üstünde kalan fidelerin gerçek boyu ile doğrunun tahmin ettiği boy arasındaki farkların toplamı kaç cm'dir?",
        "The scatter plot shows the care time (x, weeks) and height (y, cm) of 6 seedlings; the numbers next to the points are the heights. The trend line is y = {if:m == 1||{m}}x + {n}. For the seedlings above the line, what is the sum of the differences between actual and predicted height in cm?",
        "Das Streudiagramm zeigt Pflegedauer (x, Wochen) und Höhe (y, cm) von 6 Setzlingen; die Zahlen an den Punkten sind die Höhen. Die Trendgerade ist y = {if:m == 1||{m}}x + {n}. Wie groß ist die Summe der Abweichungen (cm) zwischen tatsächlicher und vorhergesagter Höhe bei den Setzlingen oberhalb der Geraden?"),
      L3(["x = 1, 2, …, 6 için tahminler sırasıyla {=m+n}, {=2*m+n}, {=3*m+n}, {=4*m+n}, {=5*m+n}, {=6*m+n} cm'dir.", "Gerçek boylar {=m+n+r1}, {=2*m+n+r2}, {=3*m+n+r3}, {=4*m+n+r4}, {=5*m+n+r5}, {=6*m+n+r6} cm'dir.", "Yalnız pozitif farklar toplanır: {x} cm."],
        ["The predictions for x = 1, …, 6 are {=m+n}, {=2*m+n}, {=3*m+n}, {=4*m+n}, {=5*m+n}, {=6*m+n} cm.", "The actual heights are {=m+n+r1}, {=2*m+n+r2}, {=3*m+n+r3}, {=4*m+n+r4}, {=5*m+n+r5}, {=6*m+n+r6} cm.", "Adding only the positive differences gives {x} cm."],
        ["Die Vorhersagen für x = 1, …, 6 sind {=m+n}, {=2*m+n}, {=3*m+n}, {=4*m+n}, {=5*m+n}, {=6*m+n} cm.", "Die tatsächlichen Höhen sind {=m+n+r1}, {=2*m+n+r2}, {=3*m+n+r3}, {=4*m+n+r4}, {=5*m+n+r5}, {=6*m+n+r6} cm.", "Nur die positiven Abweichungen addiert: {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const ys = [v.r1, v.r2, v.r3, v.r4, v.r5, v.r6].map((r, i) => v.m * (i + 1) + v.n + r), top = Math.max(...ys, 6 * v.m + v.n) + 2;
        const s = f.svg(320, 232), X = (x) => 40 + x * 36, Y = (y) => 204 - (y / top) * 184;
        for (let i = 1; i <= 6; i++) s.add(f.line(X(i), Y(0), X(i), Y(top - 1), "grid"), f.text(X(i), Y(0) + 13, String(i), { size: 11 }));
        s.add(f.arrow(X(0) - 6, Y(0), 298, Y(0), "thin"), f.arrow(X(0), Y(0) + 6, X(0), 10, "thin"), f.text(300, Y(0) + 13, "x", { size: 11 }), f.text(X(0) - 8, 16, "y", { size: 11, a: "end" }));
        s.add(f.line(X(0), Y(v.n), X(6.5), Y(6.5 * v.m + v.n), "plot"));
        ys.forEach((y, i) => { const ust = y >= v.m * (i + 1) + v.n; nokta(f, s, [X(i + 1), Y(y)]); s.add(et(f, X(i + 1), Y(y) + (ust ? -10 : 18), String(y))); });
        return s;
      } }),
    // --- yüzde şeritleri: birleşik orandan okul mevcudu ---
    K({ N1: { values: [200, 240, 300, 360, 400, 480, 500, 600] }, p1: { values: [20, 25, 30, 35, 40] }, p2: { values: [50, 55, 60, 65, 70] }, P: { values: [30, 35, 38, 40, 44, 45, 46, 50, 52, 55] }, x: "N1 * (P - p1) / (p2 - P)", d1: "round(N1 * (p2 - P) / (P - p1))", d2: "N1 + x", d3: "round(N1 * (P - p1) / (p2 - p1))", d4: "round(N1 * P / p2)" },
      [...POZ, "p1 < P", "P < p2", "N1 * (P - p1) % (p2 - P) == 0", "x % 10 == 0", "x <= 900"],
      T("Şeritlerde A ve B okullarındaki öğrencilerin okula geliş biçimlerinin yüzdeleri verilmiştir. A okulunda {N1} öğrenci vardır. İki okulun öğrencileri birlikte düşünüldüğünde servisle gelenlerin oranı %{P} olduğuna göre B okulunda kaç öğrenci vardır?",
        "The strips show the percentages of how students of schools A and B travel to school. School A has {N1} students. If the two schools together have {P}% of students coming by school bus, how many students does school B have?",
        "Die Streifen zeigen in Prozent, wie die Schülerinnen und Schüler der Schulen A und B zur Schule kommen. Schule A hat {N1} Lernende. Zusammen kommen {P} % mit dem Schulbus. Wie viele Lernende hat Schule B?"),
      L3(["A okulunda servisle gelen: {N1} · {p1}/100 = {=N1*p1/100} kişi.", "B okulunun mevcudu n ise {=N1*p1/100} + {p2}n/100 = {P}({N1} + n)/100.", "Buradan n = {x} bulunur."],
        ["Bus riders in A: {N1} · {p1}/100 = {=N1*p1/100}.", "With n students in B: {=N1*p1/100} + {p2}n/100 = {P}({N1} + n)/100.", "So n = {x}."],
        ["Mit dem Bus in A: {N1} · {p1}/100 = {=N1*p1/100}.", "Mit n Lernenden in B: {=N1*p1/100} + {p2}n/100 = {P}({N1} + n)/100.", "Also n = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 150), W = 250, x0 = 46, cls = ["liq", "liq2", "liq3"];
        [["A", v.p1, 25, 20], ["B", v.p2, 20, 74]].forEach(([ad, p, q, y]) => {
          let cx = x0;
          [p, q, 100 - p - q].forEach((z, i) => { s.add(f.rect(cx, y, (W * z) / 100, 32, cls[i]), f.rect(cx, y, (W * z) / 100, 32, "ln"), et(f, cx + (W * z) / 200, y + 21, "%" + z)); cx += (W * z) / 100; });
          s.add(et(f, 24, y + 21, ad, { size: 13 }));
        });
        [L(f, "servis", "school bus", "Schulbus"), L(f, "yürüyerek", "on foot", "zu Fuß"), L(f, "diğer", "other", "sonstige")].forEach((ad, i) => s.add(f.rect(46 + i * 88, 126, 14, 12, cls[i]), f.rect(46 + i * 88, 126, 14, 12, "ln"), f.text(66 + i * 88, 136, ad, { size: 11, a: "start" })));
        return s;
      } }),
    // --- gruplu sütun: orana ulaşmak için gereken ek ---
    K({ i: { min: 1, max: 6 }, r1: "pick(i, 30, 20, 50, 40, 60, 30)", r2: "pick(i, 40, 30, 30, 50, 40, 20)", r3: "pick(i, 20, 50, 40, 30, 50, 40)", r4: "pick(i, 50, 40, 20, 60, 30, 30)", j: { min: 1, max: 4 }, k1: "pick(j, 20, 10, 30, 20)", k2: "pick(j, 30, 20, 20, 40)", k3: "pick(j, 10, 30, 20, 30)", k4: "pick(j, 20, 40, 30, 10)", q: { values: [40, 45, 50, 60] }, Tp: "r1 + r2 + r3 + r4 + k1 + k2 + k3 + k4", Bl: "k1 + k2 + k3 + k4", x: "(q * Tp - 100 * Bl) / (100 - q)", d1: "round(q * Tp / 100 - Bl)", d2: "round(q * Tp / 100)", d3: "round((q * Tp - 100 * Bl) / q)", d4: "Bl + x" },
      [...POZ, "(q * Tp - 100 * Bl) % (100 - q) == 0", "x <= 300"],
      T("Grafikte bir okul kütüphanesinden dört ayda ödünç alınan roman ve bilim kitabı sayıları gösterilmiştir. Beşinci ayda yalnız bilim kitabı ödünç alınmıştır. Beş ayın tamamında ödünç alınan kitapların %{q} kadarı bilim kitabı olduğuna göre beşinci ayda kaç kitap ödünç alınmıştır?",
        "The chart shows how many novels and science books were borrowed from a school library in four months. In the fifth month only science books were borrowed. Over all five months {q}% of borrowed books were science books. How many books were borrowed in the fifth month?",
        "Das Diagramm zeigt die in vier Monaten aus einer Schulbibliothek entliehenen Romane und Sachbücher. Im fünften Monat wurden nur Sachbücher entliehen. In allen fünf Monaten waren {q} % der entliehenen Bücher Sachbücher. Wie viele Bücher wurden im fünften Monat entliehen?"),
      L3(["Dört ayda toplam {Tp} kitap, bunun {Bl} tanesi bilim kitabıdır.", "n yeni bilim kitabı için ({Bl} + n)/({Tp} + n) = {q}/100 yazılır.", "Buradan n = {x} bulunur."],
        ["Four months give {Tp} books, {Bl} of them science books.", "With n new science books: ({Bl} + n)/({Tp} + n) = {q}/100.", "So n = {x}."],
        ["In vier Monaten: {Tp} Bücher, davon {Bl} Sachbücher.", "Mit n weiteren Sachbüchern: ({Bl} + n)/({Tp} + n) = {q}/100.", "Also n = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 190), Y = (y) => 150 - y * 2;
        for (let y = 10; y <= 60; y += 10) s.add(f.line(36, Y(y), 304, Y(y), "grid"), f.text(30, Y(y) + 4, String(y), { size: 10, a: "end" }));
        s.add(f.line(36, 150, 304, 150, "ln"), f.line(36, 150, 36, 24, "ln"));
        const ay = [L(f, "1. ay", "month 1", "Monat 1"), L(f, "2. ay", "month 2", "Monat 2"), L(f, "3. ay", "month 3", "Monat 3"), L(f, "4. ay", "month 4", "Monat 4")];
        [[v.r1, v.k1], [v.r2, v.k2], [v.r3, v.k3], [v.r4, v.k4]].forEach(([a, b], i) => {
          const x = 52 + i * 66;
          s.add(f.rect(x, Y(a), 20, a * 2, "liq"), f.rect(x, Y(a), 20, a * 2, "ln"), f.rect(x + 20, Y(b), 20, b * 2, "liq3"), f.rect(x + 20, Y(b), 20, b * 2, "ln"), f.text(x + 20, 164, ay[i], { size: 10 }));
        });
        [["liq", L(f, "roman", "novels", "Romane")], ["liq3", L(f, "bilim kitabı", "science books", "Sachbücher")]].forEach(([c, ad], i) => s.add(f.rect(66 + i * 120, 174, 14, 11, c), f.rect(66 + i * 120, 174, 14, 11, "ln"), f.text(86 + i * 120, 184, ad, { size: 11, a: "start" })));
        return s;
      } }),
    // --- mozaik grafik: koşulu tersine çevirme ---
    K({ w1: { values: [20, 25, 30, 40, 50, 60, 70, 75, 80] }, h1: { values: [10, 20, 25, 30, 40, 50, 60, 70, 75, 80] }, h2: { values: [10, 20, 25, 30, 40, 50, 60, 70, 75, 80] }, n: "w1 * h1", m: "(100 - w1) * h2", x: "100 * n / (n + m)", d1: "h1", d2: "n / 100", d3: "round(100 * h1 / (h1 + h2))", d4: "w1" },
      [...POZ, "(100 * w1 * h1) % (w1 * h1 + (100 - w1) * h2) == 0", "h1 != h2", "n % 100 == 0"],
      T("Grafikte bir okuldaki 9 ve 10. sınıf öğrencileri gösterilmiştir. Sütunların genişlikleri sınıf mevcutlarıyla orantılıdır; boyalı alt parçalar her sınıfta kütüphane kartı olanların yüzdesini gösterir. Kütüphane kartı olan öğrencilerin yüzde kaçı 9. sınıftadır?",
        "The chart shows the grade 9 and grade 10 students of a school. The column widths are proportional to the class sizes; the shaded lower parts show the percentage with a library card in each grade. What percentage of the students with a library card are in grade 9?",
        "Das Diagramm zeigt die Lernenden der Stufen 9 und 10 einer Schule. Die Säulenbreiten sind proportional zur Größe der Stufe; die gefärbten unteren Teile zeigen den Prozentanteil mit Bibliotheksausweis. Wie viel Prozent der Lernenden mit Ausweis sind in Stufe 9?"),
      L3(["Tüm okul 100 kişi sayılırsa 9. sınıfta {w1}, 10. sınıfta {=100-w1} kişi olur.", "Kartı olanlar: {w1} · %{h1} = {=n/100} ve {=100-w1} · %{h2} = {=m/100} kişi.", "9. sınıfın payı {=n/100} / {=(n+m)/100}, yani %{x}."],
        ["Take the school as 100 students: {w1} in grade 9, {=100-w1} in grade 10.", "With a card: {h1}% of {w1} = {=n/100} and {h2}% of {=100-w1} = {=m/100}.", "Grade 9 share is {=n/100} / {=(n+m)/100}, i.e. {x}%."],
        ["Die Schule als 100 Lernende: {w1} in Stufe 9, {=100-w1} in Stufe 10.", "Mit Ausweis: {h1} % von {w1} = {=n/100} und {h2} % von {=100-w1} = {=m/100}.", "Anteil der Stufe 9: {=n/100} / {=(n+m)/100}, also {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 196), x0 = 40, W = 250, y0 = 14, H = 140, w = (W * v.w1) / 100;
        [[x0, w, v.h1, L(f, "9. sınıf", "grade 9", "Stufe 9"), v.w1], [x0 + w, W - w, v.h2, L(f, "10. sınıf", "grade 10", "Stufe 10"), 100 - v.w1]].forEach(([x, gen, h, ad, pay]) => {
          const hh = (H * h) / 100;
          s.add(f.rect(x, y0 + H - hh, gen, hh, "liq"), f.rect(x, y0, gen, H, "ln"), f.line(x, y0 + H - hh, x + gen, y0 + H - hh, "ln"), et(f, x + gen / 2, y0 + H - hh - 9, "%" + h), f.text(x + gen / 2, y0 + H + 15, ad, { size: 10 }), f.text(x + gen / 2, y0 + H + 29, "%" + pay, { size: 11 }));
        });
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-veri-orta-dort", topic: "mat-veri", level: 2, ...VD[0], scenarios: [{}, ...VD.slice(1)] });

  // ---------- 2) Mutlak değer: V grafiği okuma ----------
  const Vciz = (f, s, d, h, m, k, x0, x1, cls) => s.add(f.polyline([d.P(x0, m * Math.abs(x0 - h) + k), d.P(h, k), d.P(x1, m * Math.abs(x1 - h) + k)], cls || "plot"));
  const vtext = (tr, en, de) => T("Şekilde f(x) = a · |x − h| + k biçimindeki f fonksiyonunun grafiği verilmiştir. " + tr, "The figure shows the graph of f, which has the form f(x) = a · |x − h| + k. " + en, "Die Abbildung zeigt den Graphen von f der Form f(x) = a · |x − h| + k. " + de);
  const MK = [
    // --- tepe noktası ---
    K({ h: { min: 2, max: 9 }, k: { min: 1, max: 6 }, m: { values: [1, 2] }, x: "h + k", d1: "abs(h - k)", d2: "h * k", d3: "m * h + k", d4: "2 * h" }, [...POZ],
      vtext("f grafiğinin tepe noktasının apsisi ile ordinatının toplamı kaçtır?", "What is the sum of the x- and y-coordinates of the vertex?", "Wie groß ist die Summe aus x- und y-Koordinate des Scheitels?"),
      L3(["Tepe noktası grafiğin kırıldığı ({h}, {k}) noktasıdır.", "Toplam: {h} + {k} = {x}."], ["The vertex is the corner point ({h}, {k}).", "Sum: {h} + {k} = {x}."], ["Der Scheitel ist der Knickpunkt ({h}, {k}).", "Summe: {h} + {k} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 230), ust = v.k + 3 * v.m + 1, d = kafes(f, s, -1, v.h + 4, -1, ust);
        Vciz(f, s, d, v.h, v.m, v.k, v.h - 3, v.h + 3); nokta(f, s, d.P(v.h, v.k));
        return s;
      } }),
    // --- ters V: köklerin toplamı ---
    K({ h: { min: 1, max: 9 }, n: { min: 2, max: 6 }, m: { values: [1, 2] }, x: "2 * h", d1: "h", d2: "2 * n", d3: "h + n", d4: "m * n" }, ["x > 0", "d3 > 0", "d4 > 0"],
      vtext("f(x) = 0 denkleminin köklerinin toplamı kaçtır?", "What is the sum of the roots of f(x) = 0?", "Wie groß ist die Summe der Lösungen von f(x) = 0?"),
      L3(["Grafik x eksenini {=h-n} ve {=h+n} noktalarında keser.", "Köklerin toplamı {=h-n} + {=h+n} = {x}."], ["The graph meets the x-axis at {=h-n} and {=h+n}.", "Sum of the roots: {=h-n} + {=h+n} = {x}."], ["Der Graph schneidet die x-Achse bei {=h-n} und {=h+n}.", "Summe: {=h-n} + {=h+n} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), d = kafes(f, s, Math.min(-1, v.h - v.n - 2), v.h + v.n + 2, -v.m - 1, v.m * v.n + 1);
        s.add(f.polyline([d.P(v.h - v.n - 0.5 / v.m, -0.5), d.P(v.h, v.m * v.n), d.P(v.h + v.n + 0.5 / v.m, -0.5)], "plot"));
        return s;
      } }),
    // --- grafik dışındaki bir değer ---
    K({ h: { min: 1, max: 4 }, k: { min: 1, max: 3 }, m: { values: [2, 3] }, t: { min: 10, max: 20 }, x: "m * (t - h) + k", d1: "t - h + k", d2: "m * (t + h) + k", d3: "m * t + k", d4: "m * (t - h)" }, [...POZ],
      vtext("f({t}) değeri kaçtır?", "What is f({t})?", "Wie groß ist f({t})?"),
      L3(["Tepe noktasından h = {h}, k = {k} okunur; her 1 birim sağa gidince f değeri {m} artar, a = {m}.", "f({t}) = {m} · |{t} − {h}| + {k} = {x}."],
        ["From the vertex h = {h}, k = {k}; f rises by {m} per unit, so a = {m}.", "f({t}) = {m} · |{t} − {h}| + {k} = {x}."],
        ["Aus dem Scheitel: h = {h}, k = {k}; pro Einheit steigt f um {m}, also a = {m}.", "f({t}) = {m} · |{t} − {h}| + {k} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), d = kafes(f, s, -1, v.h + 3, -1, v.k + 2 * v.m + 1);
        Vciz(f, s, d, v.h, v.m, v.k, v.h - 2, v.h + 2); nokta(f, s, d.P(v.h, v.k));
        return s;
      } }),
    // --- uzaklık–zaman grafiği ---
    K({ h: { min: 4, max: 7 }, k: { min: 1, max: 3 }, m: { values: [1, 2] }, n: { min: 2, max: 3 }, Lm: "k + m * n", x: "2 * n", d1: "n", d2: "h + n", d3: "h - n", d4: "2 * (n + k)" }, [...POZ],
      T("Grafikte bir kurye aracının depoya olan uzaklığının (km) zamana (dakika) göre değişimi verilmiştir; grafik iki doğru parçasından oluşur. Kurye, depoya uzaklığı en çok {Lm} km olan bölgede kaç dakika bulunmuştur?",
        "The graph shows the distance (km) of a courier van from the depot against time (minutes); it consists of two line segments. For how many minutes is the courier at most {Lm} km from the depot?",
        "Das Diagramm zeigt die Entfernung (km) eines Kurierwagens vom Lager über der Zeit (Minuten); es besteht aus zwei Strecken. Wie viele Minuten ist der Kurier höchstens {Lm} km vom Lager entfernt?"),
      L3(["Uzaklık {Lm} km olduğu anlar grafikten {=h-n}. ve {=h+n}. dakikalardır.", "Aradaki süre {=h+n} − {=h-n} = {x} dakika."], ["The distance is {Lm} km at minutes {=h-n} and {=h+n}.", "The time between them is {=h+n} − {=h-n} = {x} minutes."], ["Die Entfernung beträgt {Lm} km in Minute {=h-n} und {=h+n}.", "Dazwischen liegen {=h+n} − {=h-n} = {x} Minuten."]),
      { unit: "dk", figure: (v, f) => {
        const s = f.svg(320, 232), yari = 4, d = kafes(f, s, 0, v.h + yari + 1, 0, v.k + v.m * yari + 1, { xad: L(f, "dk", "min", "min"), yad: "km" });
        Vciz(f, s, d, v.h, v.m, v.k, v.h - yari, v.h + yari); nokta(f, s, d.P(v.h, v.k));
        return s;
      } }),
    // --- yatay doğruyla kesişim ---
    K({ h: { min: 3, max: 7 }, n: { min: 1, max: 4 }, m: { values: [1, 2] }, k: { min: 1, max: 2 }, c: "k + m * n", x: "(h - n) * (h + n)", d1: "2 * h", d2: "h * n", d3: "h + n", d4: "h * h + n * n" }, [...POZ, "h > n"],
      T("Şekilde f(x) = a · |x − h| + k biçimindeki f fonksiyonunun grafiği ile g(x) = {c} sabit fonksiyonunun grafiği verilmiştir. f(x) = g(x) denkleminin köklerinin çarpımı kaçtır?",
        "The figure shows the graph of f(x) = a · |x − h| + k and of the constant function g(x) = {c}. What is the product of the roots of f(x) = g(x)?",
        "Die Abbildung zeigt den Graphen von f(x) = a · |x − h| + k und der konstanten Funktion g(x) = {c}. Wie groß ist das Produkt der Lösungen von f(x) = g(x)?"),
      L3(["Grafikler x = {=h-n} ve x = {=h+n} noktalarında kesişir.", "Çarpım: {=h-n} · {=h+n} = {x}."], ["The graphs meet at x = {=h-n} and x = {=h+n}.", "Product: {=h-n} · {=h+n} = {x}."], ["Die Graphen schneiden sich bei x = {=h-n} und x = {=h+n}.", "Produkt: {=h-n} · {=h+n} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), yari = v.n + 1, xa = Math.min(-1, v.h - yari - 1), d = kafes(f, s, xa, v.h + yari + 1, -1, v.k + v.m * yari + 1);
        Vciz(f, s, d, v.h, v.m, v.k, v.h - yari, v.h + yari);
        s.add(f.line(d.X(xa), d.Y(v.c), d.X(v.h + yari + 1), d.Y(v.c), "ln"), et(f, d.X(v.h + yari + 1) + 4, d.Y(v.c) - 6, "y = " + v.c, { a: "start" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-mutlak-kolay-iki", topic: "mat-mutlak", level: 1, ...MK[0], scenarios: [{}, ...MK.slice(1)] });

  // ---------- 3) Mutlak değer yargıları ----------
  const sayiDog = (f, s, a, b, y) => {
    const X = (x) => 24 + ((x - a) / (b - a)) * 272;
    s.add(f.arrow(14, y, 310, y, "thin"));
    for (let i = a; i <= b; i++) s.add(f.line(X(i), y - 3, X(i), y + 3, "thin"));
    return X;
  };
  const MY = [
    // --- V grafiği ---
    yargi({ h: { min: 2, max: 5 }, k: { min: 1, max: 4 }, m: { values: [1, 2] }, n: { min: 1, max: 3 }, t: { min: 1, max: 6 }, c: "k + m * n" }, ["h != k"],
      incele("Şekilde f(x) = a · |x − h| + k biçimindeki f fonksiyonunun grafiği verilmiştir.", "The figure shows the graph of f(x) = a · |x − h| + k.", "Die Abbildung zeigt den Graphen von f(x) = a · |x − h| + k."),
      [B("f fonksiyonunun en küçük değeri {=if(s1 == 1, k, h)} olur.", "The smallest value of f is {=if(s1 == 1, k, h)}.", "Der kleinste Wert von f ist {=if(s1 == 1, k, h)}.", "s1 == 1"),
        B("f(x) = {c} denkleminin köklerinin toplamı {=if(s2 == 1, 2 * h, 2 * k)} olur.", "The sum of the roots of f(x) = {c} is {=if(s2 == 1, 2 * h, 2 * k)}.", "Die Summe der Lösungen von f(x) = {c} ist {=if(s2 == 1, 2 * h, 2 * k)}.", "s2 == 1"),
        B("f({=h-t}) = f({=h+t+1-s3}) eşitliği sağlanır.", "f({=h-t}) = f({=h+t+1-s3}) holds.", "Es gilt f({=h-t}) = f({=h+t+1-s3}).", "s3 == 1")],
      L3(["Tepe noktası ({h}, {k}) olduğundan en küçük değer {k} olur.", "Grafik x = {h} doğrusuna göre simetriktir; kökler toplamı 2 · {h} = {=2*h}.", "f({=h-t}) = f({=h+t}) olur; simetri yalnız x = {h} doğrusuna göredir."],
        ["The vertex is ({h}, {k}), so the smallest value is {k}.", "The graph is symmetric about x = {h}; the roots add to 2 · {h} = {=2*h}.", "f({=h-t}) = f({=h+t}) by symmetry about x = {h}."],
        ["Der Scheitel ist ({h}, {k}), der kleinste Wert also {k}.", "Der Graph ist symmetrisch zu x = {h}; die Lösungen ergeben zusammen 2 · {h} = {=2*h}.", "Wegen der Symmetrie zu x = {h} gilt f({=h-t}) = f({=h+t})."]),
      (v, f) => {
        const s = f.svg(320, 230), d = kafes(f, s, -1, v.h + 4, -1, v.k + 3 * v.m + 1);
        Vciz(f, s, d, v.h, v.m, v.k, v.h - 3, v.h + 3); nokta(f, s, d.P(v.h, v.k));
        return s;
      }),
    // --- sayı doğrusunda çözüm aralığı ---
    yargi({ p: { min: -5, max: 2 }, r: { min: 2, max: 6 }, M: "p + r", q: "p + 2 * r" }, ["M != q - p"],
      incele("Sayı doğrusunda, |x − m| ≤ r eşitsizliğinin çözüm aralığı verilmiştir (r pozitiftir).", "The number line shows the solution interval of |x − m| ≤ r (r is positive).", "Der Zahlenstrahl zeigt die Lösungsmenge von |x − m| ≤ r (r ist positiv)."),
      [B("m değeri {=if(s1 == 1, M, q - p)} olur.", "The value of m is {=if(s1 == 1, M, q - p)}.", "Der Wert von m ist {=if(s1 == 1, M, q - p)}.", "s1 == 1"),
        B("Eşitsizliği sağlayan {=2*r+s2} tam sayı vardır.", "Exactly {=2*r+s2} integers satisfy the inequality.", "Genau {=2*r+s2} ganze Zahlen erfüllen die Ungleichung.", "s2 == 1"),
        B("{=q+s3} sayısı |x − m| > r eşitsizliğini sağlar.", "The number {=q+s3} satisfies |x − m| > r.", "Die Zahl {=q+s3} erfüllt |x − m| > r.", "s3 == 1")],
      L3(["m, aralığın orta noktasıdır: m = {M}; r = {r}.", "{p} ile {q} arasında uçlar dâhil {=2*r+1} tam sayı vardır.", "Uç noktalar eşitsizliği eşitlikle sağlar; |x − m| > r için sayı aralığın dışında olmalıdır."],
        ["m is the midpoint of the interval: m = {M}; r = {r}.", "From {p} to {q} there are {=2*r+1} integers, endpoints included.", "The endpoints give equality; |x − m| > r requires a number outside the interval."],
        ["m ist die Intervallmitte: m = {M}; r = {r}.", "Von {p} bis {q} liegen {=2*r+1} ganze Zahlen (mit Endpunkten).", "Die Endpunkte liefern Gleichheit; für |x − m| > r muss die Zahl außerhalb liegen."]),
      (v, f) => {
        const s = f.svg(320, 74), X = sayiDog(f, s, v.p - 3, v.q + 3, 38);
        s.add(f.line(X(v.p), 38, X(v.q), 38, "plot"));
        nokta(f, s, [X(v.p), 38]); nokta(f, s, [X(v.q), 38]);
        s.add(et(f, X(v.p), 60, eksi(v.p)), et(f, X(v.q), 60, eksi(v.q)));
        return s;
      }),
    // --- iki mutlak değerin toplamı ---
    yargi({ a: { min: 1, max: 3 }, d: { min: 2, max: 5 }, b: "a + d", n: { min: 1, max: 2 }, c: "d + 2 * n" }, [],
      incele("Şekilde f(x) = |x − {a}| + |x − {b}| fonksiyonunun grafiği verilmiştir.", "The figure shows the graph of f(x) = |x − {a}| + |x − {b}|.", "Die Abbildung zeigt den Graphen von f(x) = |x − {a}| + |x − {b}|."),
      [B("f fonksiyonunun en küçük değeri {=if(s1 == 1, d, a + b)} olur.", "The smallest value of f is {=if(s1 == 1, d, a + b)}.", "Der kleinste Wert von f ist {=if(s1 == 1, d, a + b)}.", "s1 == 1"),
        B("f, en küçük değerini {if:s2 == 1|sonsuz çoklukta|yalnız bir} x gerçek sayısı için alır.", "f takes its smallest value for {if:s2 == 1|infinitely many|only one} real number(s) x.", "f nimmt seinen kleinsten Wert für {if:s2 == 1|unendlich viele|nur ein} reelle(s) x an.", "s2 == 1"),
        B("f(x) = {c} denkleminin köklerinin toplamı {=if(s3 == 1, a + b, b - a)} olur.", "The sum of the roots of f(x) = {c} is {=if(s3 == 1, a + b, b - a)}.", "Die Summe der Lösungen von f(x) = {c} ist {=if(s3 == 1, a + b, b - a)}.", "s3 == 1")],
      L3(["[{a}, {b}] aralığında iki uzaklığın toplamı {d} olur; en küçük değer {d}.", "Bu değer aralıktaki her x için alınır.", "Kökler {=a-n} ve {=b+n} olur; toplamları {=a+b}."],
        ["On [{a}, {b}] the two distances add to {d}, which is the smallest value.", "It is taken at every x of that interval.", "The roots are {=a-n} and {=b+n}; they add to {=a+b}."],
        ["Auf [{a}, {b}] ergeben die Abstände zusammen {d}, das ist der kleinste Wert.", "Er wird für jedes x dieses Intervalls angenommen.", "Die Lösungen sind {=a-n} und {=b+n}, Summe {=a+b}."]),
      (v, f) => {
        const s = f.svg(320, 226), x0 = Math.max(0.4, v.a - 2), x1 = v.b + 2, g = (x) => Math.abs(x - v.a) + Math.abs(x - v.b), d = kafes(f, s, -1, x1 + 1, -1, v.d + 5);
        s.add(f.polyline([x0, v.a, v.b, x1].map((x) => d.P(x, g(x))), "plot"));
        return s;
      }),
    // --- iki mutlak değerin farkı ---
    yargi({ a: { min: 1, max: 4 }, e: { min: 1, max: 3 }, b: "a + 2 * e", M: "a + e", t: { min: 1, max: 3 } }, ["M != b - a"],
      incele("Bir noktanın {a} ve {b} sayılarına olan uzaklıklarının farkını veren f(x) = |x − {a}| − |x − {b}| fonksiyonu şekilde çizilmiştir.", "The function f(x) = |x − {a}| − |x − {b}|, the difference of the distances of x from {a} and {b}, is drawn in the figure.", "Die Funktion f(x) = |x − {a}| − |x − {b}|, also die Differenz der Abstände von x zu {a} und {b}, ist in der Abbildung dargestellt."),
      [B("f fonksiyonunun en büyük değeri {=if(s1 == 1, b - a, b + a)} olur.", "The greatest value of f is {=if(s1 == 1, b - a, b + a)}.", "Der größte Wert von f ist {=if(s1 == 1, b - a, b + a)}.", "s1 == 1"),
        B("f(x) = 0 denkleminin tek kökü {=if(s2 == 1, M, b - a)} olur.", "The only root of f(x) = 0 is {=if(s2 == 1, M, b - a)}.", "Die einzige Lösung von f(x) = 0 ist {=if(s2 == 1, M, b - a)}.", "s2 == 1"),
        B("f({=a-t}) = {if:s3 == 1|−|}{=b-a} olur.", "f({=a-t}) = {if:s3 == 1|−|}{=b-a}.", "f({=a-t}) = {if:s3 == 1|−|}{=b-a}.", "s3 == 1")],
      L3(["x ≥ {b} için f(x) = {=b-a}; bu en büyük değerdir.", "f(x) = 0 için x sayısı {a} ve {b} noktalarına eşit uzaklıkta olmalı: x = {M}.", "x ≤ {a} için f(x) = {a} − {b} = −{=b-a}."],
        ["For x ≥ {b}, f(x) = {=b-a}, the greatest value.", "f(x) = 0 means x is equidistant from {a} and {b}: x = {M}.", "For x ≤ {a}, f(x) = {a} − {b} = −{=b-a}."],
        ["Für x ≥ {b} ist f(x) = {=b-a}, der größte Wert.", "f(x) = 0 heißt: x hat von {a} und {b} gleichen Abstand: x = {M}.", "Für x ≤ {a} ist f(x) = {a} − {b} = −{=b-a}."]),
      (v, f) => {
        const s = f.svg(320, 226), d = kafes(f, s, -2, v.b + 3, -(v.b - v.a) - 1, v.b - v.a + 1), g = (x) => Math.abs(x - v.a) - Math.abs(x - v.b);
        s.add(f.polyline([-2, v.a, v.b, v.b + 3].map((x) => d.P(x, g(x))), "plot"));
        return s;
      }),
    // --- yol üzerinde iki istasyon ---
    yargi({ a: { min: 2, max: 9 }, e: { min: 1, max: 4 }, d: "6 * e", b: "a + d", M: "a + d / 2" }, ["M != d"],
      incele("Düz bir yolun {a}. kilometresinde A, {b}. kilometresinde B istasyonu vardır (şekil). x, yoldaki bir noktanın kilometre değeridir.", "Station A is at kilometre {a} and station B at kilometre {b} of a straight road (figure). x is the kilometre value of a point on the road.", "Station A liegt bei Kilometer {a}, Station B bei Kilometer {b} einer geraden Straße (Abbildung). x ist der Kilometerwert eines Punktes der Straße."),
      [B("A ve B istasyonlarına eşit uzaklıktaki nokta {=if(s1 == 1, M, d)}. kilometrededir.", "The point equidistant from A and B is at kilometre {=if(s1 == 1, M, d)}.", "Der Punkt mit gleichem Abstand zu A und B liegt bei Kilometer {=if(s1 == 1, M, d)}.", "s1 == 1"),
        B("|x − {a}| = 2 · |x − {b}| denklemini sağlayan {=1+s2} nokta vardır.", "There are {=1+s2} points satisfying |x − {a}| = 2 · |x − {b}|.", "Es gibt {=1+s2} Punkte mit |x − {a}| = 2 · |x − {b}|.", "s2 == 1"),
        B("A ve B'ye uzaklıkları toplamı {d} km olan {=d+s3} tam kilometre noktası vardır.", "There are {=d+s3} whole-kilometre points whose distances to A and B add to {d} km.", "Es gibt {=d+s3} ganze Kilometerpunkte, deren Abstände zu A und B zusammen {d} km betragen.", "s3 == 1")],
      L3(["Eşit uzaklıktaki nokta [AB]'nin orta noktasıdır: {M}. kilometre.", "|x − {a}| = 2 · |x − {b}| denkleminin kökleri {=a+4*e} ve {=a+2*d} olur: 2 nokta.", "Toplam {d} km, yalnız A ile B arasında sağlanır: {a} ile {b} arasında uçlar dâhil {=d+1} tam kilometre noktası."],
        ["The equidistant point is the midpoint of [AB]: kilometre {M}.", "The roots are {=a+4*e} and {=a+2*d}: 2 points.", "A total of {d} km only occurs between A and B: {=d+1} whole-kilometre points between {a} and {b} inclusive."],
        ["Der gleich weit entfernte Punkt ist die Mitte von [AB]: Kilometer {M}.", "Die Lösungen sind {=a+4*e} und {=a+2*d}: 2 Punkte.", "Die Summe {d} km gilt nur zwischen A und B: {=d+1} ganze Kilometerpunkte zwischen {a} und {b} einschließlich."]),
      (v, f) => {
        const s = f.svg(320, 80), X = (x) => 40 + ((x - v.a) / v.d) * 240;
        s.add(f.line(14, 40, 306, 40, "ln thick"));
        nokta(f, s, [X(v.a), 40]); nokta(f, s, [X(v.b), 40]);
        s.add(et(f, X(v.a), 26, "A"), et(f, X(v.b), 26, "B"), et(f, X(v.a), 62, v.a + ". km"), et(f, X(v.b), 62, v.b + ". km"));
        return s;
      }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-mutlak-yargi-dort", topic: "mat-mutlak", level: 2, type: "statements", ...MY[0], scenarios: [{}, ...MY.slice(1)] });
})();
