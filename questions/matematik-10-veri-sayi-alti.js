// MATEMATİK · 10. sınıf: iki değişkenli veri (kolay/zor) ve sayılar (zor) kalıpları (#306).
// Her kalıpta 5 kurgu ve ayrı şekil. Metinler bu proje için özgündür; tools/solvers-matematik-10-veri-sayi-alti.js sayma ve taramayla doğrular.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`, cls || "ln");
  const yarim = (f, cx, cy, rx, ry, on) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 0 ${on ? 0 : 1} ${cx + rx},${cy}`, on ? "ln" : "dash");
  const ekle = (id, level, topic, AL) => QB.add({ subject: "matematik", grade: 10, id, topic, level, ...AL[0], scenarios: [{}, ...AL.slice(1)] });
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  const sec = (list, fn) => `pick(i, ${list.map(fn).join(", ")})`;
  // birinci bölge koordinat düzlemi: y eksenine birim sayıları yazılır
  const duzlem = (f, s, xmax, ymax, o = {}) => {
    const x0 = 46, y0 = 24, w = 244, h = o.h || 140, X = (x) => x0 + (x / xmax) * w, Y = (y) => y0 + h - (y / ymax) * h;
    for (let j = o.ys; j <= ymax; j += o.ys) s.add(f.line(x0, Y(j), x0 + w, Y(j), "grid"), f.text(x0 - 6, Y(j), String(j), { size: 10, a: "end" }));
    s.add(f.arrow(x0, Y(0), x0 + w + 16, Y(0), "thin"), f.arrow(x0, Y(0), x0, y0 - 12, "thin"));
    for (let i = 1; i <= xmax; i++) { if (!o.xsiz) s.add(f.line(X(i), Y(0) - 3, X(i), Y(0) + 3, "thin"), f.text(X(i), Y(0) + 13, String(i), { size: 10 })); }
    s.add(f.text(x0 + w + 6, Y(0) + (o.xsiz ? 14 : 28), o.xad || "x", { size: 11, a: "end" }), f.text(x0 + 8, y0 - 14, o.yad || "y", { size: 11, a: "start" }));
    return { X, Y };
  };

  // ---------- 1) İki değişkenli veri: doğrudan okuma ----------
  const VK = [
    // --- eksik hücre ---
    K({ x: { min: 6, max: 40 }, a: { min: 8, max: 40 }, b: { min: 5, max: 30 }, c: { min: 4, max: 25 }, N: "x + a + b + c", d1: "x + c", d2: "x + b", d3: "a + b + c", d4: "x + a" }, [],
      T("Bir okulda {N} öğrenciye kütüphaneyi kullanıp kullanmadığı sorulmuş, sonuçlar sınıf düzeyine göre iki yönlü tabloya yazılmıştır (şekil). Tabloda soru işaretiyle gösterilen sayı kaçtır?",
        "{N} students of a school were asked whether they use the library; the results are recorded in a two-way table by grade (figure). What number does the question mark stand for?",
        "{N} Schülerinnen und Schüler wurden gefragt, ob sie die Bibliothek nutzen; die Ergebnisse stehen nach Klassenstufe in einer Vierfeldertafel (Abbildung). Welche Zahl steht für das Fragezeichen?"),
      L3(["Tablodaki dört hücrenin toplamı {N} sayısıdır.", "Soru işaretli sayı {N} − ({a} + {b} + {c}) = {x}."], ["The four cells add up to {N}.", "The missing number is {N} − ({a} + {b} + {c}) = {x}."], ["Die vier Felder ergeben zusammen {N}.", "Die fehlende Zahl ist {N} − ({a} + {b} + {c}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 130);
        tablo(f, s, 22, 20, [84, 96, 96], [["", L(f, "Kullanıyor", "Uses", "Nutzt"), L(f, "Kullanmıyor", "Does not", "Nicht")], [L(f, "9. sınıf", "Grade 9", "Kl. 9"), String(v.a), String(v.b)], [L(f, "10. sınıf", "Grade 10", "Kl. 10"), String(v.c), "?"]], 28);
        return s;
      } }),
    // --- serpme grafiklerinde ilişki yönü ---
    K({ pos: { min: 1, max: 5 }, z: { min: 0, max: 5 }, x: "pos", d1: "pos % 5 + 1", d2: "(pos + 1) % 5 + 1", d3: "(pos + 2) % 5 + 1", d4: "(pos + 3) % 5 + 1" }, [],
      T("Aşağıda beş ayrı veri grubunun serpme grafiği numaralanarak verilmiştir (şekil). Hangi numaralı grafikte iki değişken arasında negatif yönlü doğrusal bir ilişki görülür?",
        "Five numbered scatter plots of five different data sets are shown (figure). Which number shows a negative linear association between the two variables?",
        "Abgebildet sind fünf nummerierte Streudiagramme verschiedener Datensätze (Abbildung). Welche Nummer zeigt einen negativen linearen Zusammenhang?"),
      L3(["Negatif yönlü ilişkide bir değişken artarken öteki azalır; noktalar sola yukarıdan sağa aşağıya doğru dizilir.", "Bu dizilim {x} numaralı grafiktedir."],
        ["In a negative association one variable decreases as the other increases: the points run from upper left to lower right.", "Plot number {x} looks like this."],
        ["Bei negativem Zusammenhang nimmt eine Größe ab, wenn die andere wächst: die Punkte fallen von links oben nach rechts unten.", "So ist Diagramm Nummer {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 222), J = [[0, 1, -1, 0, 1, -1, 0, 1], [1, -1, 0, 1, -1, 0, 1, 0], [-1, 0, 1, -1, 0, 1, -1, 0], [1, 0, -1, 1, 0, -1, 0, -1], [0, -1, 1, 0, 1, 0, -1, 1], [-1, 1, 0, -1, 0, 1, 0, -1]][v.z];
        const C = [[5, 1, 8, 3, 9, 2, 7, 4], [8, 2, 5, 9, 1, 7, 3, 6], [3, 9, 1, 7, 2, 8, 5, 4], [6, 2, 9, 4, 8, 1, 3, 7], [4, 8, 2, 9, 5, 1, 7, 3], [7, 3, 8, 1, 6, 9, 2, 5]][v.z];
        const tur = [(k) => 9 - k + J[k], (k) => k + 1 + J[k], (k) => C[k], (k) => 9 - 0.6 * (k - 3.5) * (k - 3.5) + J[k] * 0.3, (k) => 5 + J[k] * 0.6];
        const yer = [[8, 24], [112, 24], [216, 24], [60, 134], [164, 134]];
        yer.forEach(([x0, y0], n) => {
          const idx = (n - (v.pos - 1) + 5) % 5;
          s.add(f.rect(x0, y0, 96, 82, "ln"), et(f, x0 + 48, y0 - 10, String(n + 1)));
          for (let k = 0; k < 8; k++) s.add(f.circle(x0 + 10 + k * 11, y0 + 74 - tur[idx](k) * 6.6, 2.8, "dot"));
        });
        return s;
      } }),
    // --- eğilim doğrusundan tahmin ---
    K({ m: { min: 2, max: 6 }, n: { min: 4, max: 20 }, x0: { min: 8, max: 15 }, x: "m * x0 + n", d1: "m * x0", d2: "n * x0 + m", d3: "m * (x0 - 1) + n", d4: "6 * m + n" }, [],
      T("Bir seradaki fidanın boyu altı hafta boyunca ölçülmüş ve serpme grafiğine işlenmiştir (şekil). Bu veriler için eğilim doğrusu y = {m}x + {n} olarak bulunmuştur (x: hafta, y: cm). Buna göre {x0}. haftadaki tahmini boy kaç cm'dir?",
        "The height of a seedling in a greenhouse was measured for six weeks and plotted (figure). The trend line is y = {m}x + {n} (x: week, y: cm). What height does it predict for week {x0}, in cm?",
        "Die Höhe eines Setzlings wurde sechs Wochen lang gemessen und eingetragen (Abbildung). Die Trendgerade ist y = {m}x + {n} (x: Woche, y: cm). Welche Höhe sagt sie für Woche {x0} voraus (cm)?"),
      L3(["Doğru denkleminde x yerine {x0} yazılır.", "y = {m} · {x0} + {n} = {x} cm."], ["Put x = {x0} into the line equation.", "y = {m} · {x0} + {n} = {x} cm."], ["Setze x = {x0} in die Geradengleichung ein.", "y = {m} · {x0} + {n} = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 204), E = [1, -1, 0, 1, -1, 0], top = v.m * 7 + v.n + 2, ys = top > 40 ? 10 : 5;
        const p = duzlem(f, s, 7, Math.ceil(top / ys) * ys, { ys, xad: L(f, "hafta", "week", "Woche"), yad: "cm" });
        s.add(f.line(p.X(0), p.Y(v.n), p.X(7), p.Y(7 * v.m + v.n), "plot"));
        for (let k = 1; k <= 6; k++) nokta(f, s, [p.X(k), p.Y(v.m * k + v.n + E[k - 1])]);
        return s;
      } }),
    // --- yüzde şeridi ---
    K({ g: { min: 3, max: 15 }, u: { min: 3, max: 10 }, w: { min: 3, max: 8 }, N: "20 * g", p: "5 * u", q: "5 * w", x: "g * (20 - u - w)", d1: "100 - p - q", d2: "g * u", d3: "N - g * (20 - u - w)", d4: "g * w" }, ["20 - u - w >= 3"],
      T("Bir okuldaki {N} öğrencinin okula nasıl geldiği araştırılmış ve sonuçlar yüzde şeridinde gösterilmiştir (şekil). Okula bisikletle gelen öğrenci sayısı kaçtır?",
        "How the {N} students of a school get there was surveyed and shown in a percentage bar (figure). How many students come by bicycle?",
        "Wie die {N} Schülerinnen und Schüler zur Schule kommen, zeigt der Prozentstreifen (Abbildung). Wie viele kommen mit dem Fahrrad?"),
      L3(["Bisikletin yüzdesi 100 − {p} − {q} = {=100-p-q} olur.", "{N} · {=100-p-q}/100 = {x} öğrenci."], ["Bicycle share: 100 − {p} − {q} = {=100-p-q} per cent.", "{N} · {=100-p-q}/100 = {x} students."], ["Fahrradanteil: 100 − {p} − {q} = {=100-p-q} Prozent.", "{N} · {=100-p-q}/100 = {x} Personen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 108), w = 290, x0 = 15, a = (w * v.p) / 100, b = (w * v.q) / 100;
        kutu(f, s, x0, 36, a, 36, "liq"); kutu(f, s, x0 + a, 36, b, 36); kutu(f, s, x0 + a + b, 36, w - a - b, 36, "thead");
        s.add(et(f, x0 + a / 2, 22, L(f, "yürüyen", "walk", "zu Fuß")), et(f, x0 + a + b / 2, 90, L(f, "servis", "bus", "Bus")), et(f, x0 + a + b + (w - a - b) / 2, 22, L(f, "bisiklet", "bike", "Rad")));
        s.add(et(f, x0 + a / 2, 54, "%" + v.p), et(f, x0 + a + b / 2, 54, "%" + v.q), et(f, x0 + a + b + (w - a - b) / 2, 54, "?"));
        return s;
      } }),
    // --- satır yüzdesi ---
    K({ j: { min: 1, max: 4 }, n: "pick(j, 20, 25, 40, 50)", t: { min: 3, max: 16 }, a: "n * t / 20", b: "n - a", c: { min: 5, max: 30 }, d: { min: 5, max: 30 }, x: "5 * t", d1: "100 * a / (n + c + d)", d2: "100 * a / (a + c)", d3: "100 - 5 * t", d4: "a" }, ["(n * t) % 20 == 0", "(100 * a) % (n + c + d) == 0", "(100 * a) % (a + c) == 0"],
      T("Bir okulun 9. ve 10. sınıflarında okula bisikletle gelen ve gelmeyen öğrenciler iki yönlü tabloda verilmiştir (şekil). 9. sınıf öğrencilerinin yüzde kaçı okula bisikletle gelmektedir?",
        "The two-way table shows how many students of grades 9 and 10 come to school by bicycle or not (figure). What percentage of the grade 9 students come by bicycle?",
        "Die Vierfeldertafel zeigt, wie viele aus Klasse 9 und 10 mit dem Fahrrad zur Schule kommen (Abbildung). Wie viel Prozent der Klasse 9 kommen mit dem Rad?"),
      L3(["Yalnız 9. sınıf satırına bakılır: 9. sınıfta {a} + {b} = {n} öğrenci vardır.", "Bisikletle gelenlerin oranı {a}/{n}, yani %{x} olur."], ["Look only at the grade 9 row: {a} + {b} = {n} students.", "The share of cyclists is {a}/{n}, i.e. {x}%."], ["Nur die Zeile Klasse 9: {a} + {b} = {n} Personen.", "Der Radanteil ist {a}/{n}, also {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 130);
        tablo(f, s, 22, 20, [84, 96, 96], [["", L(f, "Bisikletle", "By bike", "Mit Rad"), L(f, "Başka yolla", "Other", "Anders")], [L(f, "9. sınıf", "Grade 9", "Kl. 9"), String(v.a), String(v.b)], [L(f, "10. sınıf", "Grade 10", "Kl. 10"), String(v.c), String(v.d)]], 28);
        return s;
      } }),
  ];
  ekle("mat-10-veri-kolay-alti", 1, "mat-veri", VK);

  // ---------- 2) İki değişkenli veri: iki adım ----------
  const VZ = [
    // --- ilişki verilerek tablo tamamlama ---
    K({ a: { min: 5, max: 20 }, k: { min: 2, max: 3 }, e: { min: 6, max: 25 }, G: { min: 25, max: 60 }, x: "e", B: "a * (k + 1)", N: "G + a * k + e", d1: "N - G - a", d2: "N - B", d3: "G - a", d4: "a * k" }, ["G > a + 3"],
      T("{N} öğrencilik bir grupta her öğrenci basketbol ya da voleyboldan yalnız birini seçmiştir; {G} öğrenci kızdır ve {B} öğrenci basketbol seçmiştir. Basketbol seçen erkeklerin sayısı, basketbol seçen kızların sayısının {k} katıdır (tablo). Voleybol seçen erkek öğrenci kaç kişidir?",
        "In a group of {N} students each chose either basketball or volleyball only; {G} are girls and {B} chose basketball. The number of boys who chose basketball is {k} times that of girls who chose basketball (table). How many boys chose volleyball?",
        "In einer Gruppe von {N} Personen wählte jede entweder Basketball oder Volleyball; {G} sind Mädchen, {B} wählten Basketball. Basketball wählten {k}-mal so viele Jungen wie Mädchen (Tabelle). Wie viele Jungen wählten Volleyball?"),
      L3(["Basketbol seçen {B} öğrenci 1 + {k} eş paya ayrılır: kız {a}, erkek {=a*k} kişidir.", "Erkek sayısı {N} − {G} = {=N-G}; voleybol seçen erkek {=N-G} − {=a*k} = {x} kişi."],
        ["The {B} basketball players split into 1 + {k} equal parts: {a} girls, {=a*k} boys.", "Boys: {N} − {G} = {=N-G}; boys choosing volleyball {=N-G} − {=a*k} = {x}."],
        ["Die {B} Basketballer zerfallen in 1 + {k} Teile: {a} Mädchen, {=a*k} Jungen.", "Jungen: {N} − {G} = {=N-G}; Volleyball-Jungen {=N-G} − {=a*k} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 150);
        tablo(f, s, 20, 20, [70, 74, 74, 62], [["", L(f, "Basket", "Basket", "Basket"), L(f, "Voleybol", "Volley", "Volley"), L(f, "Toplam", "Total", "Summe")], [L(f, "Kız", "Girls", "Mädchen"), "", "", String(v.G)], [L(f, "Erkek", "Boys", "Jungen"), "", "?", ""], [L(f, "Toplam", "Total", "Summe"), String(v.B), "", String(v.N)]], 27);
        return s;
      } }),
    // --- artıkların mutlak değer toplamı ---
    (() => {
      const P = [[2, -1, 3, -2, 1], [3, -2, -1, 4, 0], [-1, 2, 2, -4, 3], [4, -3, 1, -1, 2], [1, 3, -2, -1, 2], [-3, 1, 4, 1, -1], [2, 2, -5, 3, 1]];
      const list = [];
      P.forEach((p) => {
        const x = p.reduce((t, e) => t + Math.abs(e), 0), cand = [p.reduce((t, e) => t + e, 0), Math.max(...p.map(Math.abs)), p.reduce((t, e) => t + e * e, 0), x - Math.abs(p[0]), x + 2, x - 2];
        const d = []; for (const u of cand) if (u > 0 && u !== x && !d.includes(u)) d.push(u);
        list.push({ e: p, x, d: d.slice(0, 4) });
      });
      const vars = { i: { min: 1, max: list.length }, m: { min: 2, max: 5 }, n: { min: 6, max: 12 }, x: sec(list, (r) => r.x), d1: sec(list, (r) => r.d[0]), d2: sec(list, (r) => r.d[1]), d3: sec(list, (r) => r.d[2]), d4: sec(list, (r) => r.d[3]) };
      for (let k = 0; k < 5; k++) { vars["y" + (k + 1)] = `${k + 1} * m + n + ` + sec(list, (r) => r.e[k]); vars["t" + (k + 1)] = `${k + 1} * m + n`; }
      return K(vars, [],
        T("Beş öğrencinin haftalık çalışma süresi (x, saat) ile deneme puanı (y) tabloda verilmiştir. Eğilim doğrusu y = {m}x + {n} olarak alınıyor. Artık, gözlenen değer ile doğrunun tahmini arasındaki farktır. Beş artığın mutlak değerleri toplamı kaçtır?",
          "The table gives the weekly study hours x and test scores y of five students. The trend line is y = {m}x + {n}. A residual is the observed value minus the value predicted by the line. What is the sum of the absolute values of the five residuals?",
          "Die Tabelle zeigt Lernstunden x und Testpunkte y von fünf Personen. Trendgerade: y = {m}x + {n}. Ein Residuum ist Messwert minus Vorhersage der Geraden. Wie groß ist die Summe der Beträge der fünf Residuen?"),
        L3(["Tahminler x = 1, …, 5 için sırasıyla {t1}, {t2}, {t3}, {t4}, {t5} olur.", "Mutlak farklar: |{y1} − {t1}|, |{y2} − {t2}|, |{y3} − {t3}|, |{y4} − {t4}|, |{y5} − {t5}|.", "Toplam {x}."],
          ["The predictions for x = 1, …, 5 are {t1}, {t2}, {t3}, {t4}, {t5}.", "Absolute differences: |{y1} − {t1}|, |{y2} − {t2}|, |{y3} − {t3}|, |{y4} − {t4}|, |{y5} − {t5}|.", "Sum {x}."],
          ["Vorhersagen für x = 1, …, 5: {t1}, {t2}, {t3}, {t4}, {t5}.", "Beträge: |{y1} − {t1}|, |{y2} − {t2}|, |{y3} − {t3}|, |{y4} − {t4}|, |{y5} − {t5}|.", "Summe {x}."]),
        { figure: (v, f) => {
          const s = f.svg(320, 96);
          tablo(f, s, 22, 20, [56, 44, 44, 44, 44, 44], [[L(f, "x (sa)", "x (h)", "x (h)"), "1", "2", "3", "4", "5"], ["y", v.y1, v.y2, v.y3, v.y4, v.y5].map(String)]);
          return s;
        } });
    })(),
    // --- iki okulun birleşik yüzdesi ---
    K({ u: { min: 1, max: 4 }, w: { min: 1, max: 4 }, s: { min: 1, max: 3 }, j: { min: 2, max: 9 }, g: { min: 2, max: 6 }, N1: "20 * u * g", N2: "20 * w * g", p: "5 * j", q: "5 * (j + (u + w) * s)", x: "5 * (j + w * s)", d1: "(p + q) / 2", d2: "5 * (j + u * s)", d3: "p + q", d4: "q - p" }, ["u != w", "q <= 90", "(p + q) % 2 == 0"],
      T("A okulunda {N1} öğrencinin %{p} kadarı, B okulunda {N2} öğrencinin %{q} kadarı bir bilim yarışmasına katılmıştır (şekil). İki okulun tüm öğrencileri birlikte düşünüldüğünde yarışmaya katılanların yüzdesi kaçtır?",
        "In school A, {p}% of {N1} students took part in a science contest, in school B {q}% of {N2} students (figure). Taking all students of both schools together, what percentage took part?",
        "An Schule A nahmen {p} % von {N1} Personen an einem Wissenschaftswettbewerb teil, an Schule B {q} % von {N2} (Abbildung). Wie viel Prozent aller Personen beider Schulen nahmen teil?"),
      L3(["Katılanlar: {N1} · {p}/100 = {=N1*p/100} ve {N2} · {q}/100 = {=N2*q/100}.", "Toplam {=N1*p/100+N2*q/100} öğrenci / {=N1+N2} öğrenci = %{x}."],
        ["Participants: {N1} · {p}/100 = {=N1*p/100} and {N2} · {q}/100 = {=N2*q/100}.", "{=N1*p/100+N2*q/100} of {=N1+N2} students = {x}%."],
        ["Teilnehmende: {N1} · {p}/100 = {=N1*p/100} und {N2} · {q}/100 = {=N2*q/100}.", "{=N1*p/100+N2*q/100} von {=N1+N2} = {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 124), w = 240, x0 = 56;
        [[v.N1, v.p, "A", 22], [v.N2, v.q, "B", 78]].forEach(([n, p, ad, y]) => {
          kutu(f, s, x0, y, (w * p) / 100, 26, "liq"); kutu(f, s, x0 + (w * p) / 100, y, w - (w * p) / 100, 26);
          s.add(et(f, x0 - 10, y + 13, ad, { a: "end" }), et(f, x0 + (w * p) / 200, y + 13, "%" + p), et(f, x0 + w / 2, y + 40, n + L(f, " öğrenci", " students", " Personen")));
        });
        return s;
      } }),
    // --- orantılı örneklem ---
    K({ a: { min: 3, max: 9 }, b: { min: 3, max: 9 }, c: { min: 3, max: 9 }, u: { values: [20, 30, 40] }, t: { min: 1, max: 5 }, k: { values: [1, 2, 3] }, N1: "a * u", N2: "b * u", N3: "c * u", n: "(a + b + c) * 4 * t", p: "25 * k", x: "b * t * k", d1: "(a + b + c) * t * k", d2: "N2 * p / 100", d3: "4 * b * t", d4: "a * t * k" }, ["a != b", "b != c", "a != c", "n < N1 + N2 + N3"],
      T("Bir lisede 9, 10 ve 11. sınıflarda sırasıyla {N1}, {N2} ve {N3} öğrenci vardır (şekil). Anket için {n} kişilik bir örneklem, her sınıf düzeyinden öğrenci sayısıyla orantılı biçimde seçiliyor. Örneklemdeki 10. sınıf öğrencilerinin %{p} kadarı \"evet\" dediğine göre kaç 10. sınıf öğrencisi \"evet\" demiştir?",
        "A high school has {N1}, {N2} and {N3} students in grades 9, 10 and 11 (figure). A sample of {n} students is chosen from each grade in proportion to its size. If {p}% of the sampled grade 10 students answered \"yes\", how many grade 10 students said yes?",
        "Eine Schule hat in Klasse 9, 10 und 11 {N1}, {N2} bzw. {N3} Lernende (Abbildung). Eine Stichprobe von {n} Personen wird proportional zur Klassengröße gezogen. {p} % der Zehntklässler in der Stichprobe antworten mit „Ja“. Wie viele sind das?"),
      L3(["Örneklem oranı {n}/{=N1+N2+N3} olur; 10. sınıftan {N2} · {n}/{=N1+N2+N3} = {=4*b*t} öğrenci seçilir.", "Evet diyen sayısı {=4*b*t} · {p}/100 = {x}."],
        ["The sampling fraction is {n}/{=N1+N2+N3}; grade 10 contributes {N2} · {n}/{=N1+N2+N3} = {=4*b*t} students.", "Yes answers: {=4*b*t} · {p}/100 = {x}."],
        ["Auswahlsatz {n}/{=N1+N2+N3}; aus Klasse 10 kommen {N2} · {n}/{=N1+N2+N3} = {=4*b*t} Personen.", "Ja: {=4*b*t} · {p}/100 = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 180), m = Math.max(v.N1, v.N2, v.N3), yb = 150;
        s.add(f.line(40, yb, 290, yb, "ln"));
        [v.N1, v.N2, v.N3].forEach((n, i) => { const h = (n / m) * 112, x = 60 + i * 80; kutu(f, s, x, yb - h, 44, h, "liq"); s.add(et(f, x + 22, yb - h - 10, String(n)), et(f, x + 22, yb + 14, (9 + i) + L(f, ". sınıf", "th grade", ". Kl."))); });
        return s;
      } }),
    // --- iki eğilim doğrusu ---
    K({ m1: { min: 2, max: 5 }, dm: { min: 2, max: 5 }, w: { min: 3, max: 6 }, k: { min: 1, max: 4 }, n2: { min: 3, max: 12 }, m2: "m1 + dm", n1: "n2 + dm * w", x: "m2 * (w + k) + n2", d1: "m1 * (w + k) + n1", d2: "m2 * w + n2", d3: "m2 * k + n2", d4: "w + k" }, [],
      T("Bir mağazada A ve B ürünlerinin haftalık satışı için eğilim doğruları y = {m1}x + {n1} (A) ve y = {m2}x + {n2} (B) olarak bulunmuştur (x: hafta, y: adet; şekil). İki ürünün tahmini satışı eşitlendikten {k} hafta sonra B ürününün tahmini satışı kaç adet olur?",
        "In a shop the trend lines for weekly sales are y = {m1}x + {n1} for product A and y = {m2}x + {n2} for product B (x: week, y: units; figure). {k} weeks after the predicted sales become equal, what are the predicted sales of B?",
        "In einem Laden sind die Trendgeraden für die Wochenverkäufe y = {m1}x + {n1} (A) und y = {m2}x + {n2} (B) (x: Woche, y: Stück; Abbildung). Wie viel Stück B sagt man {k} Wochen nach Gleichstand voraus?"),
      L3(["Eşitlik: {m1}x + {n1} = {m2}x + {n2} → x = {w}.", "{=w+k}. haftada B'nin tahmini {m2} · {=w+k} + {n2} = {x} adet."],
        ["Equal when {m1}x + {n1} = {m2}x + {n2}, so x = {w}.", "In week {=w+k}, B is predicted at {m2} · {=w+k} + {n2} = {x} units."],
        ["Gleich bei {m1}x + {n1} = {m2}x + {n2}, also x = {w}.", "In Woche {=w+k}: {m2} · {=w+k} + {n2} = {x} Stück."]),
      { figure: (v, f) => {
        const s = f.svg(320, 204), xm = v.w + 3, top = v.m2 * xm + v.n2, ys = top > 60 ? 20 : 10, ym = Math.ceil(top / ys) * ys;
        const p = duzlem(f, s, xm, ym, { ys, xsiz: true, xad: L(f, "hafta", "week", "Woche"), yad: L(f, "adet", "units", "Stück") });
        s.add(f.line(p.X(0), p.Y(v.n1), p.X(xm), p.Y(v.m1 * xm + v.n1), "plot"), f.line(p.X(0), p.Y(v.n2), p.X(xm), p.Y(top), "ln thick"));
        const yB = p.Y(top) - 2; s.add(et(f, p.X(xm) + 11, Math.max(p.Y(v.m1 * xm + v.n1), yB + 14), "A"), et(f, p.X(xm) + 11, yB, "B"));
        return s;
      } }),
  ];
  ekle("mat-10-veri-zor-alti", 3, "mat-veri", VZ);

  // ---------- 3) Sayılar: iki adım ----------
  const SZ = [
    // --- EBOB ve EKOK'tan en küçük toplam ---
    (() => {
      const M = [30, 42, 60, 70, 84, 90, 72, 40, 105, 140];
      const list = M.map((m) => { const pr = []; for (let i = 1; i * i <= m; i++) if (m % i === 0) { let a = i, b = m / i; while (b) [a, b] = [b, a % b]; if (a === 1) pr.push(i + m / i); } pr.sort((p, q) => p - q); return { m, min: pr[0], o: pr.filter((z) => z !== pr[0] && z !== m + 1)[0] || pr[0] + 3, max: m + 1 }; });
      return K({ i: { min: 1, max: list.length }, g: { min: 3, max: 12 }, M: sec(list, (r) => r.m), L: "g * M", x: "g * " + sec(list, (r) => r.min), d1: "g * (M + 1)", d2: "g * M", d3: "g * " + sec(list, (r) => r.o), d4: "g * " + sec(list, (r) => r.min) + " - g" }, [],
        T("İki doğal sayının EBOB değeri {g}, EKOK değeri {L} olarak veriliyor (şekil). Bu iki sayının toplamı en az kaç olabilir?",
          "Two natural numbers have greatest common divisor {g} and least common multiple {L} (figure). What is the smallest possible sum of the two numbers?",
          "Zwei natürliche Zahlen haben den ggT {g} und das kgV {L} (Abbildung). Wie groß ist die kleinstmögliche Summe der beiden Zahlen?"),
        L3(["Sayılar {g}m ve {g}n olsun; m ile n aralarında asaldır ve m · n = {L} / {g} = {M}.", "Toplam {g}(m + n); çarpımı {M} olan aralarında asal çiftlerden toplamı en küçüğü seçilir.", "En küçük toplam {x}."],
          ["Write the numbers as {g}m and {g}n with m, n coprime and m · n = {L} / {g} = {M}.", "The sum is {g}(m + n); take the coprime pair with product {M} and smallest sum.", "Smallest sum {x}."],
          ["Zahlen {g}m und {g}n mit teilerfremden m, n und m · n = {L} / {g} = {M}.", "Summe {g}(m + n); wähle das teilerfremde Paar mit kleinster Summe.", "Kleinste Summe {x}."]),
        { figure: (v, f) => {
          const s = f.svg(320, 176);
          s.add(f.circle(124, 80, 70, "ln"), f.circle(196, 80, 70, "ln"), et(f, 78, 40, "a"), et(f, 242, 40, "b"), et(f, 160, 72, L(f, "EBOB", "GCD", "ggT")), et(f, 160, 90, String(v.g)), et(f, 160, 168, L(f, "EKOK(a, b) = ", "LCM(a, b) = ", "kgV(a, b) = ") + f.n(v.L)));
          return s;
        } });
    })(),
    // --- ortak eksikli kalanlar ---
    (() => {
      const P = [[6, 8, 10, 120], [4, 6, 9, 36], [5, 6, 8, 120], [6, 9, 12, 36], [8, 10, 12, 120], [9, 12, 15, 180], [4, 5, 6, 60], [6, 8, 9, 72]];
      return K({ i: { min: 1, max: P.length }, k: { min: 1, max: 3 }, M: { min: 200, max: 700, step: 50 }, a: sec(P, (r) => r[0]), b: sec(P, (r) => r[1]), c: sec(P, (r) => r[2]), L: sec(P, (r) => r[3]), r: "a - k", s: "b - k", u: "c - k", x: "L * (floor((M + k) / L) + 1) - k", d1: "L * (floor(M / L) + 1) + k", d2: "L * (floor(M / L) + 1)", d3: "L * (floor((M + k) / L) + 2) - k", d4: "L - k" }, ["a - k >= 1", "x > M"],
        T("Bir sayma sayısı {a} ile bölündüğünde {r}, {b} ile bölündüğünde {s}, {c} ile bölündüğünde {u} kalanını vermektedir (tablo). Bu koşulları sağlayan {M} sayısından büyük en küçük sayı kaçtır?",
          "A counting number leaves remainder {r} when divided by {a}, {s} when divided by {b} and {u} when divided by {c} (table). What is the smallest such number greater than {M}?",
          "Eine Zahl lässt beim Teilen durch {a} den Rest {r}, durch {b} den Rest {s} und durch {c} den Rest {u} (Tabelle). Wie heißt die kleinste solche Zahl über {M}?"),
        L3(["Her bölmede kalan, bölenden {k} eksiktir; bu yüzden sayıya {k} eklenince {a}, {b}, {c} ile tam bölünür.", "EKOK({a}, {b}, {c}) = {L} olduğundan sayı {L}t − {k} biçimindedir.", "{M} sayısından büyük ilk değer {x}."],
          ["Each remainder is {k} less than the divisor, so number + {k} is divisible by {a}, {b}, {c}.", "The LCM is {L}, so the number has the form {L}t − {k}.", "The first one above {M} is {x}."],
          ["Jeder Rest liegt {k} unter dem Teiler; also ist Zahl + {k} durch {a}, {b}, {c} teilbar.", "kgV = {L}, die Zahl hat die Form {L}t − {k}.", "Die erste über {M} ist {x}."]),
        { figure: (v, f) => {
          const s = f.svg(320, 96);
          tablo(f, s, 25, 20, [90, 60, 60, 60], [[L(f, "Bölen", "Divisor", "Teiler"), v.a, v.b, v.c], [L(f, "Kalan", "Remainder", "Rest"), v.r, v.s, v.u]].map((r) => r.map(String)));
          return s;
        } });
    })(),
    // --- bölen sayısından üs bulma ---
    K({ x: { min: 2, max: 7 }, b: { min: 2, max: 4 }, c: { min: 1, max: 3 }, Q: "x * b * (c + 1)", d1: "x + 1", d2: "x - 1", d3: "x * (c + 1)", d4: "x + c + 1" }, [],
      T("a, b ve c sayma sayıları olmak üzere N sayısının asal çarpanlara ayrılmış biçimi tabloda verilmiştir. N sayısının 6 ile tam bölünen pozitif bölenlerinin sayısı {Q} olduğuna göre a kaçtır?",
        "The table shows the prime factorisation of N with positive integers as exponents. N has {Q} positive divisors that are divisible by 6. What is a?",
        "Die Tabelle zeigt die Primfaktorzerlegung von N mit natürlichen Exponenten. N hat {Q} positive Teiler, die durch 6 teilbar sind. Wie groß ist a?"),
      L3(["6'ya bölünen bölenlerde 2'nin üssü 1 ile a, 3'ün üssü 1 ile {b}, 5'in üssü 0 ile {c} arasında seçilir.", "Bölen sayısı a · {b} · {=c+1} = {Q}.", "a = {Q} / {=b*(c+1)} = {x}."],
        ["For divisors of 6: exponent of 2 from 1 to a, of 3 from 1 to {b}, of 5 from 0 to {c}.", "Count: a · {b} · {=c+1} = {Q}.", "a = {Q} / {=b*(c+1)} = {x}."],
        ["Durch 6 teilbare Teiler: Exponent von 2 von 1 bis a, von 3 von 1 bis {b}, von 5 von 0 bis {c}.", "Anzahl a · {b} · {=c+1} = {Q}.", "a = {Q} / {=b*(c+1)} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 112);
        tablo(f, s, 40, 20, [100, 46, 46, 46], [[L(f, "Asal çarpan", "Prime", "Primfaktor"), "2", "3", "5"], [L(f, "Üs", "Exponent", "Exponent"), "a", String(v.b), String(v.c)]], 28);
        s.add(et(f, 160, 94, "N = 2ᵃ · 3" + "⁰¹²³⁴"[v.b] + " · 5" + "⁰¹²³⁴"[v.c], { size: 14 }));
        return s;
      } }),
    // --- ışıklar: A ve B birlikte, C yanmadan ---
    (() => {
      const P = [[4, 6, 9, 12, 36], [6, 8, 9, 24, 72], [4, 10, 15, 20, 60], [6, 10, 14, 30, 210], [8, 12, 18, 24, 72], [10, 15, 8, 30, 120], [12, 18, 10, 36, 180], [6, 9, 12, 18, 36]];
      return K({ i: { min: 1, max: P.length }, m: { min: 4, max: 12 }, a: sec(P, (r) => r[0]), b: sec(P, (r) => r[1]), c: sec(P, (r) => r[2]), e: sec(P, (r) => r[3]), h: sec(P, (r) => r[4]), x: "floor(60 * m / e) - floor(60 * m / h)", d1: "floor(60 * m / e)", d2: "floor(60 * m / h)", d3: "floor(60 * m / e) - floor(60 * m / h) + 1", d4: "floor(60 * m / (a * b))" }, [],
        T("Üç lamba sırasıyla {a}, {b} ve {c} saniyede bir yanıp sönmektedir (şekil) ve ilk kez aynı anda yanmıştır. Bundan sonraki {m} dakika içinde (süre sonu dâhil) A ile B lambalarının birlikte, C lambasının ise yanmadığı an kaç kez olur?",
          "Three lamps flash every {a}, {b} and {c} seconds (figure) and have just flashed together. In the next {m} minutes (end included), how many times do A and B flash together while C does not?",
          "Drei Lampen blinken alle {a}, {b} und {c} Sekunden (Abbildung) und haben eben gemeinsam geblinkt. Wie oft blinken in den nächsten {m} Minuten (Ende eingeschlossen) A und B gemeinsam, C aber nicht?"),
        L3(["A ile B her EKOK({a}, {b}) = {e} saniyede birlikte yanar: {=60*m} / {e} → {=floor(60*m/e)} kez.", "Üçü birlikte her EKOK = {h} saniyede yanar: {=floor(60*m/h)} kez.", "C'nin yanmadığı anlar {=floor(60*m/e)} − {=floor(60*m/h)} = {x}."],
          ["A and B meet every LCM({a}, {b}) = {e} seconds: {=floor(60*m/e)} times in {=60*m} s.", "All three meet every {h} seconds: {=floor(60*m/h)} times.", "Times without C: {=floor(60*m/e)} − {=floor(60*m/h)} = {x}."],
          ["A und B alle kgV({a}, {b}) = {e} s: {=floor(60*m/e)}-mal in {=60*m} s.", "Alle drei alle {h} s: {=floor(60*m/h)}-mal.", "Ohne C: {=floor(60*m/e)} − {=floor(60*m/h)} = {x}."]),
        { figure: (v, f) => {
          const s = f.svg(320, 120);
          [[v.a, "A"], [v.b, "B"], [v.c, "C"]].forEach(([t, ad], i) => { const x = 60 + i * 100; s.add(f.circle(x, 48, 22, "liq"), f.circle(x, 48, 22, "ln"), et(f, x, 48, ad, { size: 14 }), f.rect(x - 8, 70, 16, 12, "ln"), et(f, x, 100, t + L(f, " sn", " s", " s"))); });
          return s;
        } });
    })(),
    // --- basamak bölünebilme ---
    K({ p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: { min: 1, max: 4 }, a1: "(9 - (p + q + r) % 9) % 9", a2: "(9 - (p + q + r + 5) % 9) % 9", x: "a1 + a2 + if(a1 == 0, 9, 0) + if(a2 == 0, 9, 0)", d1: "a1", d2: "a2", d3: "2 * r + 5", d4: "x + 9" }, [],
      T("Dört basamaklı {p}a{q}b sayısı 5 ile bölündüğünde {r} kalanını veriyor ve 9 ile tam bölünüyor (şekil). a rakamının alabileceği değerlerin toplamı kaçtır?",
        "The four-digit number {p}a{q}b leaves remainder {r} when divided by 5 and is divisible by 9 (figure). What is the sum of all possible values of the digit a?",
        "Die vierstellige Zahl {p}a{q}b lässt beim Teilen durch 5 den Rest {r} und ist durch 9 teilbar (Abbildung). Wie groß ist die Summe aller möglichen Werte der Ziffer a?"),
      L3(["5 ile bölümden kalan {r} ise b = {r} ya da b = {=r+5} olur.", "9 ile bölünme için {p} + a + {q} + b toplamı 9'un katı olmalı: b = {r} için a = {=a1+if(a1==0,9,0)}{if:a1==0| ya da 0|}, b = {=r+5} için a = {=a2+if(a2==0,9,0)}{if:a2==0| ya da 0|}.", "a'nın alabileceği değerlerin toplamı {x}."],
        ["Remainder {r} on division by 5 means b = {r} or b = {=r+5}.", "Digit sum {p} + a + {q} + b must be a multiple of 9: b = {r} gives a = {=a1+if(a1==0,9,0)}{if:a1==0| or 0|}, b = {=r+5} gives a = {=a2+if(a2==0,9,0)}{if:a2==0| or 0|}.", "The sum of all possible a is {x}."],
        ["Rest {r} bei Division durch 5: b = {r} oder b = {=r+5}.", "Die Quersumme {p} + a + {q} + b ist durch 9 teilbar: b = {r} ergibt a = {=a1+if(a1==0,9,0)}{if:a1==0| oder 0|}, b = {=r+5} ergibt a = {=a2+if(a2==0,9,0)}{if:a2==0| oder 0|}.", "Summe aller a: {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 100);
        [String(v.p), "a", String(v.q), "b"].forEach((c, i) => { const x = 66 + i * 50; kutu(f, s, x, 24, 40, 44, i % 2 ? "liq" : "obj"); s.add(et(f, x + 20, 46, c, { size: 18 })); });
        return s;
      } }),
  ];
  ekle("mat-10-sayi-zor-alti", 3, "mat-sayilar", SZ);
})();
