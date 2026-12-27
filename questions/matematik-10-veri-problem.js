// MATEMATİK · 10. sınıf: iki kategorik değişken (kolay), bölünebilme problemleri ve denklem problemleri (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-veri-problem.js sayma ve deneme yöntemiyle bulur.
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
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = 36, y0 = 24, w = o.w || 248, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 61 }, (_, i) => { const x = a + ((b - a) * i) / 60; return [X(x), Y(fn(x))]; }), cls || "ln thick");
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 4, bos ? "obj" : "dot"));
  const bos = (f, s, x, y, w, h, cls) => kutu(f, s, x, y, w, h, cls);

  // ---------- 1) İki kategorik değişken (kolay) ----------
  const VR = [
    // --- yüzdelik dilim şeritleri ---
    K({ A: { values: [40, 60, 80, 120, 160, 200] }, p: { values: [15, 25, 35, 45, 55, 65, 75] }, q: { values: [20, 30, 40, 50, 60, 70] }, B: { values: [60, 80, 100, 140, 180] }, x: "A * p / 100", d1: "A * (100 - p) / 100", d2: "B * p / 100", d3: "p", d4: "B * q / 100" }, ["p != q", "A != B", "(A * p) % 100 == 0"],
      T("Bir okulda 9. sınıfta {A}, 10. sınıfta {B} öğrenci vardır. Şeritlerde, her sınıf düzeyinde servisle gelenlerin yüzdesi gösterilmiştir. 9. sınıfta servisle gelen kaç öğrenci vardır?",
        "A school has {A} students in grade 9 and {B} in grade 10. The bars show the percentage coming by school bus in each grade. How many grade 9 students come by bus?",
        "Eine Schule hat {A} Lernende in Klasse 9 und {B} in Klasse 10. Die Balken zeigen den Anteil, der mit dem Schulbus kommt. Wie viele aus Klasse 9 kommen mit dem Bus?"),
      L3(["9. sınıfın %{p} kadarı servisle gelir: {A} · {p} / 100 = {x}."], ["{p} % of grade 9 come by bus: {A} · {p} / 100 = {x}."], ["{p} % der Klasse 9 kommen mit dem Bus: {A} · {p} / 100 = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 132), x0 = 76, W = 230;
        [[L(f, "9. sınıf", "Grade 9", "Klasse 9"), v.p, 18], [L(f, "10. sınıf", "Grade 10", "Klasse 10"), v.q, 60]].forEach(([ad, y, top]) => {
          bos(f, s, x0, top, W, 26, "obj"); bos(f, s, x0, top, (W * y) / 100, 26, "liq2");
          s.add(f.text(x0 - 6, top + 13, ad, { size: 11, a: "end" }), et(f, x0 + (W * y) / 100 + (y > 75 ? -20 : 20), top + 13, "%" + y, { size: 11 }));
        });
        s.add(f.rect(x0, 104, 14, 14, "liq2"), f.rect(x0, 104, 14, 14, "ln"), f.text(x0 + 20, 111, L(f, "servisle gelir", "by school bus", "mit Schulbus"), { size: 11, a: "start" }));
        return s;
      } }),
    // --- resim grafiği ---
    K({ n: { values: [4, 5, 10] }, a: { min: 1, max: 9 }, m: { values: [4, 5, 10] }, b: { min: 1, max: 9 }, k: { values: [2, 3, 5, 10] }, x: "100 * a / n", d1: "100 * a / (a + b)", d2: "100 * (n - a) / n", d3: "a * k", d4: "100 * b / m" }, ["a < n", "b < m", "2 * a != n"],
      T("Bir sitedeki çocuk ve yetişkinlere en sevdikleri boş zaman etkinliği sorulmuştur. Resim grafiğinde her simge {k} kişiyi gösterir. Çocukların yüzde kaçı parka gitmeyi seçmiştir?",
        "Children and adults of a housing estate were asked for their favourite leisure activity. Each symbol stands for {k} people. What percentage of the children chose going to the park?",
        "Kinder und Erwachsene einer Wohnsiedlung wurden nach ihrer liebsten Freizeitbeschäftigung gefragt. Jedes Symbol steht für {k} Personen. Wie viel Prozent der Kinder wählten den Park?"),
      L3(["Çocuklar: parka gidenler {a} simge, toplam {n} simge.", "{a} / {n} = %{x}."], ["Children: {a} symbols for the park out of {n}.", "{a} / {n} = {x} %."], ["Kinder: {a} Symbole für den Park von {n}.", "{a} / {n} = {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 148);
        [[L(f, "Çocuk", "Child", "Kind"), v.n, v.a, 30], [L(f, "Yetişkin", "Adult", "Erw."), v.m, v.b, 72]].forEach(([ad, n, a, y]) => {
          s.add(f.text(58, y, ad, { size: 11, a: "end" }));
          for (let i = 0; i < n; i++) { const x = 82 + i * 23; s.add(f.circle(x, y, 9, i < a ? "liq2" : "obj"), f.circle(x, y, 9, "ln")); }
        });
        s.add(f.circle(78, 116, 8, "liq2"), f.circle(78, 116, 8, "ln"), f.text(92, 116, L(f, "park", "park", "Park"), { size: 11, a: "start" }), f.circle(170, 116, 8, "obj"), f.circle(170, 116, 8, "ln"), f.text(184, 116, L(f, "evde", "at home", "zu Hause"), { size: 11, a: "start" }), f.text(160, 138, L(f, "1 simge", "1 symbol", "1 Symbol") + " = " + v.k, { size: 11 }));
        return s;
      } }),
    // --- kümeli sütun grafiği ---
    K({ N: { values: [50, 100, 200] }, a: { values: [5, 10, 15, 20, 25, 30, 35, 40] }, b: { values: [5, 10, 15, 20, 25, 30, 35, 40] }, c: { values: [5, 10, 15, 20, 25, 30, 35, 40] }, d: "N - a - b - c", x: "100 * (a + c) / N", d1: "100 * a / (a + b)", d2: "100 * (b + d) / N", d3: "a + c", d4: "100 * a / N" }, ["d >= 5", "d <= 90"],
      T("Sütun grafiğinde bir kütüphaneye gelen {N} üyenin, cinsiyete göre ödünç aldığı materyal türü (roman ya da dergi) gösterilmiştir. Tüm üyelerin yüzde kaçı roman almıştır?",
        "The column chart shows, by gender, whether {N} library members borrowed a novel or a magazine. What percentage of all members borrowed a novel?",
        "Das Säulendiagramm zeigt nach Geschlecht, ob {N} Mitglieder einer Bibliothek einen Roman oder eine Zeitschrift ausgeliehen haben. Wie viel Prozent aller Mitglieder liehen einen Roman?"),
      L3(["Roman alanlar: {a} + {c} = {=a+c} üye.", "{=a+c} / {N} = %{x}."], ["Novel borrowers: {a} + {c} = {=a+c}.", "{=a+c} / {N} = {x} %."], ["Romane: {a} + {c} = {=a+c}.", "{=a+c} / {N} = {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 196), m = Math.max(v.a, v.b, v.c, v.d), Y = (y) => 150 - (y / m) * 112;
        s.add(f.line(36, 150, 300, 150, "ln"));
        [[v.a, v.b, 56, L(f, "Kız", "Girl", "Mädchen")], [v.c, v.d, 184, L(f, "Erkek", "Boy", "Junge")]].forEach(([r, d, x, ad]) => {
          bos(f, s, x, Y(r), 40, 150 - Y(r), "liq"); bos(f, s, x + 46, Y(d), 40, 150 - Y(d), "liq2");
          s.add(f.text(x + 20, Y(r) - 9, String(r), { size: 11 }), f.text(x + 66, Y(d) - 9, String(d), { size: 11 }), f.text(x + 43, 164, ad, { size: 11 }));
        });
        s.add(f.rect(60, 178, 12, 12, "liq"), f.rect(60, 178, 12, 12, "ln"), f.text(78, 184, L(f, "roman", "novel", "Roman"), { size: 11, a: "start" }), f.rect(180, 178, 12, 12, "liq2"), f.rect(180, 178, 12, 12, "ln"), f.text(198, 184, L(f, "dergi", "magazine", "Zeitschrift"), { size: 11, a: "start" }));
        return s;
      } }),
    // --- ağaç diyagramı ---
    K({ t: { values: [20, 25, 40, 50] }, a: { min: 3, max: 30 }, c: "t - a", b: { min: 4, max: 40 }, d: { min: 4, max: 40 }, x: "100 * a / t", d1: "100 * a / (a + b)", d2: "100 * c / t", d3: "a", d4: "100 * a / (a + b + c + d)" }, ["a < t", "c >= 3", "(100 * a) % t == 0", "a + b != t"],
      T("Ağaç diyagramında bir okuldaki öğrencilerin sınıf düzeyine göre okul korosuna katılıp katılmadığı gösterilmiştir. Koroya katılanların yüzde kaçı 9. sınıf öğrencisidir?",
        "The tree diagram shows whether students, by grade, take part in the school choir. What percentage of the choir members are grade 9 students?",
        "Das Baumdiagramm zeigt nach Klassenstufe, ob Lernende im Schulchor sind. Wie viel Prozent der Chormitglieder sind aus Klasse 9?"),
      L3(["Koroya katılanlar: {a} + {c} = {t} öğrenci; bunların {a} tanesi 9. sınıftandır.", "{a} / {t} = %{x}."], ["Choir members: {a} + {c} = {t}; {a} of them are grade 9.", "{a} / {t} = {x} %."], ["Chormitglieder: {a} + {c} = {t}; davon {a} aus Klasse 9.", "{a} / {t} = {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 198), dal = (x1, y1, x2, y2) => s.add(f.line(x1, y1, x2, y2, "ln"));
        const kt = (x, y, w, t, cls) => { bos(f, s, x - w / 2, y - 12, w, 24, cls); s.add(f.text(x, y, t, { size: 11, cls: "b" })); };
        const koro = L(f, "koro", "choir", "Chor"), yok = L(f, "değil", "not", "nicht");
        dal(160, 30, 80, 70); dal(160, 30, 240, 70); dal(80, 94, 42, 138); dal(80, 94, 118, 138); dal(240, 94, 202, 138); dal(240, 94, 278, 138);
        kt(160, 18, 70, L(f, "öğrenciler", "students", "Lernende"), "obj");
        kt(80, 82, 66, L(f, "9. sınıf", "Grade 9", "Klasse 9"), "liq"); kt(240, 82, 70, L(f, "10. sınıf", "Grade 10", "Klasse 10"), "liq");
        [[42, v.a, koro], [118, v.b, yok], [202, v.c, koro], [278, v.d, yok]].forEach(([x, n, ad]) => { kt(x, 150, 58, ad, "liq2"); s.add(f.text(x, 178, String(n), { size: 12, cls: "b" })); });
        return s;
      } }),
    // --- toplam yüzde tablosu ---
    K({ r: { values: [20, 25, 40, 50, 60, 75, 80] }, a: { min: 4, max: 60 }, c: { min: 5, max: 40 }, x: "100 * a / r", d1: "a", d2: "100 * a / (a + c)", d3: "100 * (r - a) / r", d4: "r" }, ["a < r", "c < 100 - r", "(100 * a) % r == 0", "2 * a != r"],
      T("Tabloda bir grup yetişkinin yaş grubu ile düzenli spor yapma durumuna göre dağılımı, tüm gruba göre yüzde olarak verilmiştir. 18–35 yaş grubundakilerin yüzde kaçı düzenli spor yapmaktadır?",
        "The table shows a group of adults by age group and regular exercise, as percentages of the whole group. What percentage of the 18–35 age group exercises regularly?",
        "Die Tabelle zeigt Erwachsene nach Altersgruppe und regelmäßigem Sport, in Prozent der gesamten Gruppe. Wie viel Prozent der 18- bis 35-Jährigen treiben regelmäßig Sport?"),
      L3(["18–35 yaş satırının toplamı %{r}; tüm grubun %{a} kadarı hem bu yaşta hem spor yapıyor.", "{a} / {r} = %{x}."], ["The 18–35 row totals {r} %; {a} % of the whole group are in this row and exercise.", "{a} / {r} = {x} %."], ["Die Zeile 18–35 hat {r} %; {a} % der gesamten Gruppe sind in dieser Zeile und treiben Sport.", "{a} / {r} = {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 118);
        const b = v.r - v.a, d = 100 - v.r - v.c;
        s.add(f.table(20, 10, [90, 95, 95], 30, [[L(f, "yaş", "age", "Alter"), L(f, "spor yapar", "exercises", "Sport"), L(f, "yapmaz", "does not", "kein Sport")], ["18–35", "%" + v.a, "%" + b], ["36+", "%" + v.c, "%" + d]]));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-veri-iliski-kolay", topic: "mat-veri", level: 1, ...VR[0], scenarios: [{}, ...VR.slice(1)] });

  // ---------- 2) Bölünebilme problemleri (zor) ----------
  const SP = [
    // --- kenar karoları ---
    K({ g: { values: [15, 20, 25, 30, 35, 40, 45, 50] }, m: { min: 4, max: 13 }, n: { min: 3, max: 11 }, a: "g * m", b: "g * n", x: "2 * (m + n) - 4", d1: "m * n", d2: "2 * (m + n)", d3: "(m - 2) * (n - 2)", d4: "2 * (m + n) - 2" }, ["gcd(m, n) == 1", "m > n"],
      T("Kenarları {a} cm ve {b} cm olan dikdörtgen biçimli bir zemin, hiç kesilmeden ve artmadan olabildiğince büyük özdeş kare karolarla kaplanacaktır. Zeminin kenarlarına değen karolar farklı renkte olacaktır. Kaç tane farklı renkli karo gerekir?",
        "A rectangular floor measuring {a} cm by {b} cm is tiled without cutting by the largest possible identical square tiles. The tiles touching the edges get a different colour. How many such tiles are needed?",
        "Ein rechteckiger Boden von {a} cm mal {b} cm wird ohne Zuschnitt mit möglichst großen gleichen quadratischen Fliesen belegt. Die Fliesen am Rand erhalten eine andere Farbe. Wie viele sind das?"),
      L3(["Karo kenarı EBOB({a}, {b}) = {g} cm.", "Zeminde {m} × {n} karo vardır; kenardakiler 2 · ({m} + {n}) − 4 = {x}."], ["Tile side gcd({a}, {b}) = {g} cm.", "The floor has {m} × {n} tiles; border tiles 2 · ({m} + {n}) − 4 = {x}."], ["Fliesenseite ggT({a}, {b}) = {g} cm.", "Der Boden hat {m} × {n} Fliesen; am Rand 2 · ({m} + {n}) − 4 = {x}."]),
      { figure: (v, f) => {
        const k = 220 / v.a, W = 220, H = v.b * k, x = 40, y = 18, s = f.svg(320, H + 56);
        bos(f, s, x, y, W, H, "liq");
        s.add(f.rect(x, y, 26, 26, "liq2"), f.rect(x, y, 26, 26, "ln"), f.text(x + 13, y + 13, "?", { size: 12 }), f.dimH(x, x + W, y + H + 14, v.a + " cm", true), f.dimV(x + W + 14, y, y + H, v.b + " cm"));
        return s;
      } }),
    // --- üç zil ---
    K({ a: { values: [6, 8, 9, 10, 12, 15] }, b: { values: [10, 12, 15, 18, 20] }, c: { values: [14, 16, 21, 24, 25, 40] }, H: { values: [4, 5, 6, 8] }, T: "60 * H", L2: "lcm(a, b)", L3: "lcm(lcm(a, b), c)", x: "floor(T / L2) - floor(T / L3)", d1: "floor(T / L2)", d2: "floor(T / L3)", d3: "floor(T / L2) + floor(T / L3)", d4: "floor(T / L2) - floor(T / L3) + 1" }, ["a != b", "c != a", "c != b", "L3 != L2", "floor(T / L3) >= 1"],
      T("Bir fabrikadaki A, B ve C zilleri sırasıyla {a}, {b} ve {c} dakikada bir çalıyor. Üç zil saat 08.00'de birlikte çalmıştır. Sonraki {H} saat içinde kaç kez yalnız A ve B birlikte çalar (C çalmaz)?",
        "In a factory bells A, B and C ring every {a}, {b} and {c} minutes. All three rang together at 8:00. How many times in the following {H} hours do only A and B ring together (C not ringing)?",
        "In einer Fabrik klingeln die Glocken A, B und C alle {a}, {b} und {c} Minuten. Um 8:00 Uhr klingelten alle drei gemeinsam. Wie oft klingeln in den folgenden {H} Stunden nur A und B gemeinsam (C nicht)?"),
      L3(["A ile B her EKOK({a}, {b}) = {L2} dakikada, üçü her EKOK({a}, {b}, {c}) = {L3} dakikada birlikte çalar.", "{T} dakikada: {=floor(T/L2)} − {=floor(T/L3)} = {x}."], ["A and B together every lcm({a}, {b}) = {L2} min, all three every {L3} min.", "In {T} min: {=floor(T/L2)} − {=floor(T/L3)} = {x}."], ["A und B alle kgV({a}, {b}) = {L2} min, alle drei alle {L3} min.", "In {T} min: {=floor(T/L2)} − {=floor(T/L3)} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 118);
        [["A", v.a], ["B", v.b], ["C", v.c]].forEach(([ad, p], i) => { const x = 60 + i * 100; s.add(f.path(`M${x - 22},54 Q${x - 20},20 ${x},18 Q${x + 20},20 ${x + 22},54 Z`, i === 2 ? "liq2" : "liq"), f.path(`M${x - 22},54 Q${x - 20},20 ${x},18 Q${x + 20},20 ${x + 22},54 Z`, "ln"), f.circle(x, 60, 5, "obj"), f.text(x, 39, ad, { size: 13, cls: "b" }), f.text(x, 82, p + " " + L(f, "dk", "min", "min"), { size: 12 })); });
        s.add(f.text(160, 104, "08.00 → " + (8 + v.H) + ".00", { size: 12 }));
        return s;
      } }),
    // --- paketleme artanı ---
    K({ a: { values: [4, 6, 9] }, b: { values: [5, 8, 10] }, c: { values: [6, 12, 15] }, d: { values: [7, 11, 13] }, r: { min: 1, max: 3 }, j: { min: 3, max: 6 }, M: "lcm(lcm(a, b), c)", N: "M * j + r", x: "N % d", d1: "r", d2: "(M * (j + 1) + r) % d", d3: "(M * j) % d", d4: "d - N % d" }, ["r < a", "a != c", "M >= 40", "M * j >= 150", "M * j <= 1000"],
      T("Bir kooperatifteki yumurta sayısı {=M*(j-1)+r+1} ile {=M*j+r} arasındadır (sınırlar dahil). Her kutuya {a} yumurta, {b} yumurta ya da {c} yumurta konularak paketlendiğinde her seferinde {r} yumurta artıyor. Aynı yumurtalar kutu başına {d} yumurta konularak paketlenirse kaç yumurta artar?",
        "A cooperative has between {=M*(j-1)+r+1} and {=M*j+r} eggs (inclusive). Packed in boxes of {a}, {b} or {c}, {r} eggs are always left over. How many are left over when they are packed in boxes of {d}?",
        "Eine Genossenschaft hat zwischen {=M*(j-1)+r+1} und {=M*j+r} Eier (einschließlich). Packt man sie in Kartons zu {a}, {b} oder {c}, bleiben stets {r} übrig. Wie viele bleiben bei Kartons zu {d} übrig?"),
      L3(["N − {r}, EKOK({a}, {b}, {c}) = {M} sayısının katıdır; aralıktaki tek sayı N = {N}.", "{N} sayısının {d} ile bölümünden kalan {x}."], ["N − {r} is a multiple of lcm({a}, {b}, {c}) = {M}; the only value in range is N = {N}.", "{N} leaves remainder {x} when divided by {d}."], ["N − {r} ist ein Vielfaches von kgV({a}, {b}, {c}) = {M}; im Bereich liegt nur N = {N}.", "{N} lässt bei Division durch {d} den Rest {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 112);
        [v.a, v.b, v.c].forEach((n, i) => { const x = 20 + i * 102; bos(f, s, x, 14, 84, 62, "liq"); const su = n > 8 ? Math.ceil(n / 3) : Math.ceil(n / 2), sr = Math.ceil(n / su), g = Math.min(20, 76 / su), q = 58 / sr; for (let k = 0; k < n; k++) s.add(f.circle(x + 42 + ((k % su) - (su - 1) / 2) * g, 45 + (Math.floor(k / su) - (sr - 1) / 2) * q, Math.min(7, g * 0.4), "obj")); s.add(f.text(x + 42, 94, n + " " + L(f, "yumurta", "eggs", "Eier"), { size: 11 })); });
        return s;
      } }),
    // --- üç bölenli dolaplar ---
    K({ N: { min: 30, max: 1000 }, x: "primecount(2, floor(sqrt(N)))", d1: "floor(sqrt(N))", d2: "x + 1", d3: "floor(sqrt(N)) - x", d4: "2 * x" }, ["x >= 3", "floor(sqrt(N)) - x != x"],
      T("Bir okulda dolaplar 1'den {N} sayısına kadar numaralanmıştır. Numarasının tam 3 tane pozitif tam sayı böleni olan dolaplara etiket yapıştırılacaktır. Kaç etiket gerekir?",
        "Lockers in a school are numbered from 1 to {N}. Every locker whose number has exactly 3 positive divisors gets a sticker. How many stickers are needed?",
        "Die Schließfächer einer Schule sind von 1 bis {N} nummeriert. Jedes Fach, dessen Nummer genau 3 positive Teiler hat, erhält einen Aufkleber. Wie viele braucht man?"),
      L3(["Tam 3 böleni olan sayılar asal sayıların karesidir (p²).", "p² ≤ {N} için p ≤ {=floor(sqrt(N))}; bu aralıkta {x} asal vardır."], ["Numbers with exactly 3 divisors are squares of primes (p²).", "p² ≤ {N} means p ≤ {=floor(sqrt(N))}; there are {x} primes."], ["Genau 3 Teiler haben die Quadrate von Primzahlen (p²).", "p² ≤ {N} heißt p ≤ {=floor(sqrt(N))}; dort liegen {x} Primzahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 126);
        [1, 2, 3, 4, 5].forEach((n, i) => { const x = 14 + i * 49; bos(f, s, x, 14, 46, 88, "liq"); s.add(f.line(x + 10, 30, x + 36, 30, "thin"), f.line(x + 10, 38, x + 36, 38, "thin"), f.circle(x + 36, 62, 3, "dot"), f.text(x + 23, 84, String(n), { size: 13, cls: "b" })); });
        s.add(f.text(266, 60, "…", { size: 18 })); bos(f, s, 276, 14, 40, 88, "liq"); s.add(f.text(296, 84, String(v.N), { size: 12, cls: "b" }));
        return s;
      } }),
    // --- kalan farkı bulmacası ---
    K({ a: { values: [4, 6, 8, 9, 10, 12] }, b: { values: [5, 9, 10, 12, 14, 15] }, c: { values: [6, 8, 15, 16, 18, 20] }, k: { min: 1, max: 3 }, M: "lcm(lcm(a, b), c)", m: "ceil((100 + k) / M)", x: "M * m - k", d1: "M * m + k", d2: "M * m", d3: "M * (m + 1) - k", d4: "M - k" }, ["k < a", "a != b", "b != c", "a != c", "M >= 24", "M * (m + 1) - k <= 999", "x >= 100"],
      T("Üç basamaklı bir sayı {a} ile bölündüğünde {=a-k}, {b} ile bölündüğünde {=b-k}, {c} ile bölündüğünde {=c-k} kalanını veriyor. Bu koşulu sağlayan en küçük üç basamaklı sayı kaçtır?",
        "A three-digit number leaves remainder {=a-k} when divided by {a}, {=b-k} by {b} and {=c-k} by {c}. What is the smallest such three-digit number?",
        "Eine dreistellige Zahl lässt bei Division durch {a} den Rest {=a-k}, durch {b} den Rest {=b-k}, durch {c} den Rest {=c-k}. Wie lautet die kleinste solche dreistellige Zahl?"),
      L3(["Her bölmede kalan bölenden {k} eksiktir: sayı + {k}, EKOK({a}, {b}, {c}) = {M} sayısının katıdır.", "En küçük üç basamaklı: {M} · {m} − {k} = {x}."], ["Each remainder is {k} less than the divisor: number + {k} is a multiple of lcm({a}, {b}, {c}) = {M}.", "Smallest three-digit: {M} · {m} − {k} = {x}."], ["Jeder Rest ist um {k} kleiner als der Teiler: Zahl + {k} ist Vielfaches von kgV({a}, {b}, {c}) = {M}.", "Kleinste dreistellige: {M} · {m} − {k} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 130);
        bos(f, s, 118, 8, 84, 32, "liq2"); s.add(f.text(160, 24, "? ? ?", { size: 14, cls: "b" }));
        [v.a, v.b, v.c].forEach((n, i) => { const x = 60 + i * 100; s.add(f.arrow(160, 42, x, 66, "ln", 6)); bos(f, s, x - 34, 68, 68, 30, "liq"); s.add(f.text(x, 83, "÷ " + n, { size: 13, cls: "b" }), f.text(x, 115, L(f, "kalan", "rem.", "Rest") + " " + (n - v.k), { size: 12 })); });
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-sayi-zor", topic: "mat-sayilar", level: 3, ...SP[0], scenarios: [{}, ...SP.slice(1)] });

  // ---------- 3) Denklem problemleri ----------
  const PD = [
    // --- hız artınca süre ---
    K({ v: { values: [40, 45, 50, 60, 70, 75, 80, 90] }, h: { values: [10, 15, 20, 30] }, t: { min: 1, max: 3 }, D: "v * (v + h) * t / h", x: "v", d1: "v + h", d2: "D / t", d3: "h * t", d4: "v - h" }, ["D % 10 == 0", "D <= 900", "D / v > t"],
      T("Bir araç {D} km'lik yolu sabit hızla gidiyor. Hızı saatte {h} km daha fazla olsaydı yolu {t} saat daha kısa sürede tamamlayacaktı. Aracın hızı saatte kaç km'dir?",
        "A car covers {D} km at a constant speed. If it were {h} km/h faster, the trip would take {t} h less. What is its speed in km/h?",
        "Ein Auto fährt {D} km mit konstanter Geschwindigkeit. Mit {h} km/h mehr wäre die Fahrt {t} h kürzer. Wie schnell fährt es (km/h)?"),
      L3(["{D}/v − {D}/(v + {h}) = {t}.", "v(v + {h}) = {=D*h/t}; pozitif kök v = {x}."], ["{D}/v − {D}/(v + {h}) = {t}.", "v(v + {h}) = {=D*h/t}; positive root v = {x}."], ["{D}/v − {D}/(v + {h}) = {t}.", "v(v + {h}) = {=D*h/t}; positive Lösung v = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 112);
        s.add(f.ground(16, 306, 76), f.circle(24, 70, 4, "dot"), f.circle(296, 70, 4, "dot"), f.car(44, 70, 46));
        s.add(f.dimH(24, 296, 92, v.D + " km", true), f.text(160, 24, "v km/" + L(f, "sa", "h", "h") + "   →   (v + " + v.h + ") km/" + L(f, "sa", "h", "h"), { size: 12, cls: "b" }), f.arrow(96, 62, 150, 62, "ln", 6));
        return s;
      }, unit: T("km/sa", "km/h", "km/h") }),
    // --- işi yarı yarıya yapma ---
    K({ t: { min: 1, max: 5 }, m: { min: 1, max: 6 }, x: "m * pick(t, 3, 4, 6, 20, 6)", y: "m * pick(t, 6, 12, 12, 30, 30)", B: "m * pick(t, 2, 3, 4, 12, 5)", Y: "(x + y) / 2", d1: "y", d2: "Y", d3: "2 * B", d4: "B" }, ["(x + y) % 2 == 0"],
      T("Bir işi iki usta birlikte {B} günde bitirebiliyor. İşin yarısını birinci usta yapıp bırakır, kalan yarısını ikinci usta yaparsa iş toplam {Y} günde biter. Daha hızlı olan usta bu işi tek başına kaç günde bitirir?",
        "Two craftsmen can finish a job together in {B} days. If one does half of it and then the other does the remaining half, the job takes {Y} days in total. In how many days does the faster one finish the job alone?",
        "Zwei Handwerker schaffen eine Arbeit zusammen in {B} Tagen. Macht einer die eine Hälfte und danach der andere die andere, dauert es insgesamt {Y} Tage. In wie vielen Tagen schafft der Schnellere die Arbeit allein?"),
      L3(["Tek başlarına süreleri x ve y olsun: x/2 + y/2 = {Y} → x + y = {=x+y}.", "1/x + 1/y = 1/{B} → x · y = {=x*y}; x = {x}, y = {y}."], ["Let the times alone be x and y: x/2 + y/2 = {Y} → x + y = {=x+y}.", "1/x + 1/y = 1/{B} → x · y = {=x*y}; x = {x}, y = {y}."], ["Alleinzeiten x und y: x/2 + y/2 = {Y} → x + y = {=x+y}.", "1/x + 1/y = 1/{B} → x · y = {=x*y}; x = {x}, y = {y}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 130);
        [[L(f, "birlikte", "together", "zusammen"), v.B, 18, false], [L(f, "yarı yarıya", "half each", "je halb"), v.Y, 72, true]].forEach(([ad, n, y, iki]) => {
          s.add(f.text(82, y + 14, ad, { size: 11, a: "end" }));
          if (iki) { bos(f, s, 92, y, 100, 28, "liq"); bos(f, s, 192, y, 100, 28, "liq2"); s.add(f.text(142, y + 14, "½", { size: 13 }), f.text(242, y + 14, "½", { size: 13 })); }
          else { bos(f, s, 92, y, 200, 28, "liq"); s.add(f.text(192, y + 14, L(f, "iki usta", "both", "beide"), { size: 12 })); }
          s.add(f.text(192, y + 40, n + " " + L(f, "gün", "days", "Tage"), { size: 11 }));
        });
        return s;
      }, unit: T("gün", "days", "Tage") }),
    // --- kişi başı pay ---
    K({ n: { min: 8, max: 30 }, k: { min: 2, max: 6 }, p: { values: [20, 25, 40, 50, 60] }, C: "n * (n + k) * p / k", x: "n", d1: "n + k", d2: "p", d3: "n - k", d4: "k * n" }, ["p != n + k", "C % 10 == 0", "C <= 8000", "C / n <= 500"],
      T("Bir grup arkadaş {C} TL'lik bir hediyeyi eşit paylaşarak alacaktır. Gruba {k} kişi daha katılınca kişi başına ödenen para {p} TL azalıyor. Grupta başlangıçta kaç kişi vardı?",
        "A group of friends share the cost of a {C} TL present equally. When {k} more people join, each pays {p} TL less. How many people were in the group at first?",
        "Freunde teilen sich ein Geschenk für {C} TL. Kommen {k} Personen hinzu, zahlt jeder {p} TL weniger. Wie viele waren es am Anfang?"),
      L3(["{C}/n − {C}/(n + {k}) = {p}.", "n(n + {k}) = {=C*k/p}; pozitif kök n = {x}."], ["{C}/n − {C}/(n + {k}) = {p}.", "n(n + {k}) = {=C*k/p}; positive root n = {x}."], ["{C}/n − {C}/(n + {k}) = {p}.", "n(n + {k}) = {=C*k/p}; positive Lösung n = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 132), kis = (x, cls) => s.add(f.circle(x, 74, 7, cls), f.circle(x, 74, 7, "ln"), f.path(`M${x - 9},102 Q${x},82 ${x + 9},102`, "ln"));
        bos(f, s, 118, 6, 84, 34, "liq"); s.add(f.line(160, 6, 160, 40, "ln"), f.text(160, 52, v.C + " TL", { size: 12, cls: "b" }));
        [30, 56, 82, 108].forEach((x) => kis(x, "liq")); s.add(f.text(134, 88, "…", { size: 16 })); kis(160, "liq");
        s.add(f.text(198, 88, "+", { size: 16, cls: "b" })); [228, 254].forEach((x) => kis(x, "liq2")); s.add(f.text(285, 88, v.k + " " + L(f, "kişi", "new", "neu"), { size: 11 }));
        s.add(f.text(96, 120, "n " + L(f, "kişi", "people", "Personen"), { size: 11 }));
        return s;
      }, unit: T("kişi", "people", "Personen") }),
    // --- bahçede kesişen yollar ---
    K({ a: { min: 14, max: 30 }, b: { min: 9, max: 18 }, w: { min: 1, max: 4 }, R: "(a - w) * (b - w)", x: "w", d1: "a + b - w", d2: "b - w", d3: "2 * w", d4: "a - w" }, ["a > b + 2"],
      T("Kenarları {a} m ve {b} m olan dikdörtgen biçimli bir bahçede, kenarlara paralel ve birbirini dik kesen, aynı genişlikte iki yol yapılıyor (şekil). Yollar dışında kalan yeşil alan {R} m² olduğuna göre yolun genişliği kaç m'dir?",
        "In a rectangular garden {a} m by {b} m two paths of the same width run parallel to the sides and cross at right angles. The green area outside the paths is {R} m². What is the width of a path in m?",
        "In einem rechteckigen Garten ({a} m mal {b} m) kreuzen sich zwei gleich breite Wege parallel zu den Seiten. Die Grünfläche außerhalb der Wege beträgt {R} m². Wie breit ist ein Weg (m)?"),
      L3(["Yollar kenara kaydırılırsa yeşil alan ({a} − x)({b} − x) olur.", "({a} − x)({b} − x) = {R}: x = {x} (öteki kök {=a+b-w} bahçeden büyüktür)."], ["Shift the paths to the edges: green area ({a} − x)({b} − x).", "({a} − x)({b} − x) = {R}: x = {x} (the other root {=a+b-w} exceeds the garden)."], ["Verschiebt man die Wege an den Rand: ({a} − x)({b} − x).", "({a} − x)({b} − x) = {R}: x = {x} (die andere Lösung {=a+b-w} ist zu groß)."]),
      { figure: (v, f) => {
        const k = 220 / v.a, W = 220, H = v.b * k, x0 = 36, y0 = 28, p = Math.max(v.w * k, 16), s = f.svg(320, H + 68);
        bos(f, s, x0, y0, W, H, "liq"); s.add(f.rect(x0 + W * 0.4, y0, p, H, "liq2"), f.rect(x0, y0 + H * 0.45, W, p, "liq2"));
        s.add(f.dimH(x0, x0 + W, y0 + H + 16, v.a + " m", true), f.dimV(x0 + W + 14, y0, y0 + H, v.b + " m"), f.dimH(x0 + W * 0.4, x0 + W * 0.4 + p, y0 - 8, "x"));
        return s;
      }, unit: T("m", "m", "m") }),
    // --- çürüyen elmalar ---
    K({ n: { values: [60, 80, 100, 120, 150, 160, 200, 240] }, u: { values: [12, 15, 18, 20, 25] }, p: { values: [5, 6, 8, 10] }, r: { values: [5, 10, 15, 20] }, C: "n * u", G: "(n - r) * (u + p) - n * u", x: "n", d1: "n - r", d2: "G / p", d3: "n + r", d4: "G / p + r" }, ["G > 0", "(r * u) % p == 0", "G / p != n - r", "r * 4 <= n"],
      T("Bir manav {C} TL ödeyerek bir miktar elma alıyor. Elmaların {r} kg kadarı çürüyor. Manav kalan elmaları, kilogramını alış fiyatından {p} TL fazlaya satıp tüm alışverişten {G} TL kâr ediyor. Manav kaç kg elma almıştır?",
        "A greengrocer buys some apples for {C} TL. {r} kg of them rot. He sells the rest at {p} TL per kg above the buying price and makes a total profit of {G} TL. How many kg of apples did he buy?",
        "Ein Obsthändler kauft Äpfel für {C} TL. {r} kg verderben. Den Rest verkauft er pro kg {p} TL über dem Einkaufspreis und macht insgesamt {G} TL Gewinn. Wie viele kg hat er gekauft?"),
      L3(["x kg alınsın: alış fiyatı {C}/x TL. (x − {r})({C}/x + {p}) = {C} + {G}.", "Düzenlenince {p}x² − {=p*r+G}x − {=r*C} = 0; pozitif kök x = {x}."], ["Let x kg be bought at {C}/x TL per kg: (x − {r})({C}/x + {p}) = {C} + {G}.", "This gives {p}x² − {=p*r+G}x − {=r*C} = 0; positive root x = {x}."], ["x kg zu {C}/x TL je kg: (x − {r})({C}/x + {p}) = {C} + {G}.", "Daraus {p}x² − {=p*r+G}x − {=r*C} = 0; positive Lösung x = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 134);
        [0, 1, 2, 3].forEach((i) => { const x = 22 + i * 72; bos(f, s, x, 44, 62, 44, i === 3 ? "obj" : "liq2"); [0, 1, 2].forEach((k) => s.add(f.circle(x + 12 + k * 19, 40, 9, i === 3 ? "liq" : "liq2"), f.circle(x + 12 + k * 19, 40, 9, "ln"))); });
        s.add(f.line(238, 44, 300, 88, "ln thick"), f.line(300, 44, 238, 88, "ln thick"), f.text(269, 108, v.r + " kg " + L(f, "çürük", "rotten", "verdorben"), { size: 12 }), f.text(104, 108, L(f, "toplam alış", "total cost", "Einkauf") + ": " + v.C + " TL", { size: 12 }));
        return s;
      }, unit: T("kg", "kg", "kg") }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-denklem", topic: "mat-problemler", level: 2, kesir: true, ...PD[0], scenarios: [{}, ...PD.slice(1)] });
})();
