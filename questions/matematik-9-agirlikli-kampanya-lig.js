// MATEMATİK · 9. ve 10. sınıf (Maarif MAT.9 Veri ve Problemler, MAT.10 Sayma): ağırlıklı ortalama; alışveriş
// kampanyalarını karşılaştırma; lig ve turnuvalarda maç sayısı (şekilli) (#286). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-agirlikli-kampanya-lig.js notları
// kişi kişi toplayarak, sepeti ürün ürün fiyatlayarak, maçları takım çiftlerini tek tek sayarak bağımsız olarak hesaplar.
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
  const PC = (f, p) => L(f, "%" + p, p + "%", p + " %");
  // sütunlar: [yükseklik değeri, üst yazı, alt yazı, sınıf]
  const sutun = (f, list, o = {}) => {
    const s = f.svg(320, 170), n = list.length, bw = 54, gap = (260 - n * bw) / (n + 1), y0 = 130, mx = o.mx || 100;
    s.add(f.line(24, y0, 300, y0, "ln"));
    list.forEach(([v, ust, alt, cls], i) => { const x = 30 + gap + i * (bw + gap), h = (v / mx) * 90; s.add(f.rect(x, y0 - h, bw, h, cls || "liq"), f.rect(x, y0 - h, bw, h, "ln")); s.add(f.text(x + bw / 2, y0 - h - 8, ust, { size: 12, cls: "b" }), (Array.isArray(alt) ? alt : [alt]).forEach((a, k) => s.add(f.text(x + bw / 2, y0 + 14 + 12 * k, a, { size: 10 })))); });
    if (o.ust) s.add(f.text(160, 16, o.ust, { size: 11, cls: "mut" }));
    if (o.alt) s.add(f.text(160, 160, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // kampanya etiketleri: iki kart yan yana
  const etiket = (f, a, b, o = {}) => {
    const s = f.svg(320, 150);
    [[a, 14, "liq"], [b, 168, "liq3"]].forEach(([sat, x, cls]) => { s.add(f.rect(x, 34, 138, 74, cls, 8), f.rect(x, 34, 138, 74, "ln", 8), f.circle(x + 12, 46, 4, "thin")); sat.forEach((t, i) => s.add(f.text(x + 69, 62 + i * 18, t, { size: i === 0 ? 13 : 11, cls: i === 0 ? "b" : "" }))); });
    s.add(f.text(83, 24, "A", { size: 12, cls: "b" }), f.text(237, 24, "B", { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 134, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // takımlar: çember üzerinde noktalar ve aralarındaki maçlar
  const lig = (f, n, o = {}) => {
    const s = f.svg(320, 180), g = Math.min(n, 8), cx = 160, cy = 92, R = 58, P = [];
    for (let i = 0; i < g; i++) { const a = -Math.PI / 2 + (2 * Math.PI * i) / g; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    for (let i = 0; i < g; i++) for (let j = i + 1; j < g; j++) s.add(f.line(P[i][0], P[i][1], P[j][0], P[j][1], o.soru ? "dash" : o.cift ? "ln" : "thin"));
    P.forEach(([x, y]) => s.add(f.circle(x, y, 7, "liq2"), f.circle(x, y, 7, "ln")));
    if (n > g) s.add(f.text(cx + R + 22, cy, "…", { size: 14 }));
    if (o.ust) s.add(f.text(160, 14, o.ust, { size: 11, cls: "b" }));
    if (o.alt) s.add(f.text(160, 172, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // gruplar: g grup kutusu, içinde t takım
  const gruplar = (f, g, t, o = {}) => {
    const s = f.svg(320, 170), gg = Math.min(g, 4), w = (280 - (gg - 1) * 10) / gg;
    for (let i = 0; i < gg; i++) { const x = 20 + i * (w + 10); s.add(f.rect(x, 30, w, 80, "liq", 6), f.rect(x, 30, w, 80, "ln", 6), f.text(x + w / 2, 46, L(f, "Grup ", "Group ", "Gruppe ") + String.fromCharCode(65 + i), { size: 11, cls: "b" })); for (let j = 0; j < Math.min(t, 6); j++) s.add(f.circle(x + 14 + (j % 3) * ((w - 28) / 2), 66 + Math.floor(j / 3) * 22, 6, "liq2"), f.circle(x + 14 + (j % 3) * ((w - 28) / 2), 66 + Math.floor(j / 3) * 22, 6, "thin")); }
    if (g > gg) s.add(f.text(306, 70, "…", { size: 14 }));
    s.add(f.rect(110, 124, 100, 24, "liq3", 6), f.rect(110, 124, 100, 24, "ln", 6), f.text(160, 137, L(f, "final grubu", "final group", "Finalgruppe"), { size: 11, cls: "b" }));
    if (o.alt) s.add(f.text(160, 163, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // eleme ağacı
  const eleme = (f, n, o = {}) => {
    const s = f.svg(320, 170), k = Math.round(Math.log2(n)), cols = Math.min(k, 4) + 1, dx = 270 / (cols - 1);
    for (let c = 0; c < cols; c++) { const m = Math.min(Math.pow(2, Math.min(k, 4) - c), 16), dy = 120 / m; for (let i = 0; i < m; i++) { const x = 20 + c * dx, y = 30 + dy * (i + 0.5); s.add(f.circle(x, y, 3, c === cols - 1 ? "acc" : "obj")); if (c < cols - 1) { const y2 = 30 + (120 / (m / 2)) * (Math.floor(i / 2) + 0.5); s.add(f.line(x, y, x + dx, y2, "thin")); } } }
    if (o.ust) s.add(f.text(160, 14, o.ust, { size: 11, cls: "b" }));
    if (o.alt) s.add(f.text(160, 164, o.alt, { size: 11, cls: "mut" }));
    return s;
  };

  const KISI = (f, n) => n + L(f, " kişi", " people", " Pers.");
  const SEKIL = {
    "mat-9-agirlikli-ortalama": [
      (v, f) => sutun(f, [[v.o1, String(v.o1), KISI(f, v.n1)], [v.o2, String(v.o2), KISI(f, v.n2)], [v.x, "?", L(f, "tümü", "all", "alle"), "liq3"]], { ust: L(f, "sınıf ortalamaları", "class averages", "Klassendurchschnitte") }),
      (v, f) => sutun(f, [[v.s1, String(v.s1), [L(f, "ara sınav", "midterm", "Zwischenpr."), PC(f, v.a)]], [v.s2, String(v.s2), [L(f, "final", "final", "Abschluss"), PC(f, 100 - v.a)]], [v.x, "?", L(f, "dönem notu", "term grade", "Semesternote"), "liq3"]]),
      (v, f) => sutun(f, [[v.s1, String(v.s1), [L(f, "ara sınav", "midterm", "Zwischenpr."), PC(f, v.a)]], [v.x, "?", [L(f, "final", "final", "Abschluss"), PC(f, 100 - v.a)], "liq3"], [v.T, String(v.T), L(f, "hedef", "target", "Ziel"), "liq2"]]),
      (v, f) => sutun(f, [[v.o1, String(v.o1), KISI(f, v.n1)], [v.x, "?", KISI(f, v.n2), "liq3"], [v.o, String(v.o), L(f, "birlikte", "together", "zusammen"), "liq2"]], { ust: L(f, "kulüp ortalamaları", "club averages", "Vereinsdurchschnitte") }),
      (v, f) => sutun(f, [[v.o1, String(v.o1), KISI(f, v.n1)], [v.o2, String(v.o2), L(f, "? kişi", "? people", "? Pers."), "liq3"], [v.o, String(v.o), L(f, "birlikte", "together", "zusammen"), "liq2"]], { ust: L(f, "yaş ortalamaları", "average ages", "Durchschnittsalter"), mx: 60 }),
    ],
    "mat-9-kampanya-karsilastirma": [
      (v, f) => etiket(f, [L(f, "3 al 2 öde", "buy 3 pay 2", "3 für 2")], [PC(f, v.a) + L(f, " indirim", " off", " Rabatt")], { alt: L(f, "3 ürün · tanesi " + v.p + " TL", "3 items · " + v.p + " TL each", "3 Stück · je " + v.p + " TL") }),
      (v, f) => etiket(f, [L(f, "2. ürün", "2nd item", "2. Artikel"), PC(f, v.b) + L(f, " indirimli", " off", " billiger")], [L(f, "her ürüne", "every item", "jeder Artikel"), L(f, "% ? indirim", "?% off", "? % Rabatt")], { alt: L(f, "aynı fiyatlı 2 ürün", "2 items, same price", "2 gleich teure Artikel") }),
      (v, f) => etiket(f, [v.D + L(f, " TL indirim", " TL off", " TL Rabatt"), L(f, v.Lm + " TL ve üzeri", "from " + v.Lm + " TL", "ab " + v.Lm + " TL")], [PC(f, v.a) + L(f, " indirim", " off", " Rabatt")], { alt: L(f, "eşit indirim: sepet = ? TL", "equal saving: basket = ? TL", "gleicher Rabatt: Korb = ? TL") }),
      (v, f) => etiket(f, [L(f, "önce kupon", "coupon first", "erst Gutschein"), L(f, "sonra ", "then ", "dann ") + PC(f, v.a)], [L(f, "önce ", "first ", "erst ") + PC(f, v.a), L(f, "sonra kupon", "then coupon", "dann Gutschein")], { alt: L(f, "kupon " + v.C + " TL · fark = ?", "coupon " + v.C + " TL · difference = ?", "Gutschein " + v.C + " TL · Unterschied = ?") }),
      (v, f) => etiket(f, [v.q1 + " g", v.p1 + " TL"], [v.q2 + " g", v.p2 + " TL"], { alt: L(f, "kilogram fiyatı farkı = ?", "price per kg difference = ?", "Kilopreis-Unterschied = ?") }),
    ],
    "mat-10-lig-mac": [
      (v, f) => lig(f, v.n, { ust: v.n + L(f, " takım", " teams", " Teams"), alt: L(f, "her çift bir kez oynar", "each pair plays once", "jedes Paar spielt einmal") }),
      (v, f) => lig(f, v.n, { cift: true, ust: v.n + L(f, " takım", " teams", " Teams"), alt: L(f, "iç saha + deplasman", "home + away", "Heim + Auswärts") }),
      (v, f) => gruplar(f, v.g, v.t, { alt: v.g + L(f, " grup × ", " groups × ", " Gruppen × ") + v.t + L(f, " takım", " teams", " Teams") }),
      (v, f) => lig(f, 6, { soru: true, ust: v.M + L(f, " maç", " matches", " Spiele"), alt: L(f, "kaç takım?", "how many teams?", "wie viele Teams?") }),
      (v, f) => eleme(f, v.n, { ust: v.n + L(f, " takım, eleme", " teams, knockout", " Teams, K.-o.-System"), alt: L(f, "+ üçüncülük maçı", "+ third-place match", "+ Spiel um Platz 3") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const PU = { tr: "puan", en: "points", de: "Punkte" };

  // ---------- 1) Ağırlıklı ortalama ----------
  add({
    id: "mat-9-agirlikli-ortalama", topic: "mat-veri", level: 2,
    ...K({ n1: { min: 10, max: 30 }, n2: { min: 10, max: 30 }, o1: { min: 50, max: 90 }, o2: { min: 50, max: 90 }, x: "(n1 * o1 + n2 * o2) / (n1 + n2)", d1: "(o1 + o2) / 2", d2: "o1 + o2 - x", d3: "x + 3", d4: "x - 4" }, ["(n1 * o1 + n2 * o2) % (n1 + n2) == 0", "(o1 + o2) % 2 == 0", "n1 != n2"],
      T("Bir okulda {n1} kişilik A sınıfının matematik sınavı ortalaması {o1}, {n2} kişilik B sınıfınınki ise {o2} puandır (şekil). İki sınıfın tüm öğrencilerinin ortalaması kaç puandır?",
        "In a school, class A has {n1} students with a maths test average of {o1}, and class B has {n2} students with an average of {o2} (figure). What is the average of all students in both classes?",
        "An einer Schule hat Klasse A {n1} Lernende mit einem Mathe-Durchschnitt von {o1}, Klasse B {n2} Lernende mit einem Durchschnitt von {o2} Punkten (Abbildung). Wie hoch ist der Durchschnitt aller Lernenden beider Klassen?"),
      S(["A sınıfının toplamı: {n1} · {o1} = {=n1*o1}; B sınıfının toplamı: {n2} · {o2} = {=n2*o2}.", "Tüm toplam {=n1*o1+n2*o2}, öğrenci sayısı {=n1+n2}.", "Ortalama = {=n1*o1+n2*o2} ÷ {=n1+n2} = {x}."],
        ["Total of class A: {n1} · {o1} = {=n1*o1}; total of class B: {n2} · {o2} = {=n2*o2}.", "Overall total {=n1*o1+n2*o2}, number of students {=n1+n2}.", "Average = {=n1*o1+n2*o2} ÷ {=n1+n2} = {x}."],
        ["Summe der Klasse A: {n1} · {o1} = {=n1*o1}; Summe der Klasse B: {n2} · {o2} = {=n2*o2}.", "Gesamtsumme {=n1*o1+n2*o2}, Anzahl {=n1+n2}.", "Durchschnitt = {=n1*o1+n2*o2} ÷ {=n1+n2} = {x}."]), { unit: PU }),
    // Kurgular: iki sınıfın ortak ortalaması, yüzdeli dönem notu, hedef için gereken final notu, eksik grubun ortalaması, eksik grubun kişi sayısı
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, a: "pick(i, 30, 40, 60, 70)", s1: { min: 40, max: 100 }, s2: { min: 40, max: 100 }, x: "(a * s1 + (100 - a) * s2) / 100", d1: "(s1 + s2) / 2", d2: "((100 - a) * s1 + a * s2) / 100", d3: "x + 5", d4: "x - 5" }, ["(a * s1 + (100 - a) * s2) % 100 == 0", "((100 - a) * s1 + a * s2) % 100 == 0", "(s1 + s2) % 2 == 0", "s1 != s2"],
        T("Bir dersin dönem notunda ara sınav yüzde {a}, final sınavı yüzde {=100-a} ağırlıklıdır. Ara sınavdan {s1}, finalden {s2} alan bir öğrencinin dönem notu kaçtır (şekil)?",
          "In a course, the midterm counts for {a}% and the final exam for {=100-a}% of the term grade. A student scores {s1} on the midterm and {s2} on the final. What is the term grade (figure)?",
          "In einem Kurs zählt die Zwischenprüfung {a} % und die Abschlussprüfung {=100-a} % der Semesternote. Jemand erreicht {s1} in der Zwischenprüfung und {s2} in der Abschlussprüfung. Wie lautet die Semesternote (Abbildung)?"),
        S(["Ara sınavın katkısı: {s1} · {a}/100 = {=a*s1/100}.", "Finalin katkısı: {s2} · {=100-a}/100 = {=(100-a)*s2/100}.", "Dönem notu = {=a*s1/100} + {=(100-a)*s2/100} = {x}."],
          ["Midterm share: {s1} · {a}/100 = {=a*s1/100}.", "Final share: {s2} · {=100-a}/100 = {=(100-a)*s2/100}.", "Term grade = {=a*s1/100} + {=(100-a)*s2/100} = {x}."],
          ["Anteil Zwischenprüfung: {s1} · {a}/100 = {=a*s1/100}.", "Anteil Abschluss: {s2} · {=100-a}/100 = {=(100-a)*s2/100}.", "Semesternote = {=a*s1/100} + {=(100-a)*s2/100} = {x}."]), { unit: PU }),
      K({ i: { min: 1, max: 4 }, a: "pick(i, 30, 40, 50, 60)", s1: { min: 30, max: 90 }, T: { min: 50, max: 85 }, x: "(100 * T - a * s1) / (100 - a)", d1: "2 * T - s1", d2: "T", d3: "x + 10", d4: "x - 5" }, ["(100 * T - a * s1) % (100 - a) == 0", "x <= 100", "s1 != T", "a != 50"],
        T("Bir dersin dönem notunda ara sınav yüzde {a}, final yüzde {=100-a} ağırlıklıdır. Ara sınavdan {s1} alan bir öğrencinin dönem notunun tam {T} olması için finalden kaç alması gerekir (şekil)?",
          "The midterm counts for {a}% and the final for {=100-a}% of a term grade. A student scored {s1} on the midterm. What final score gives a term grade of exactly {T} (figure)?",
          "Die Zwischenprüfung zählt {a} %, die Abschlussprüfung {=100-a} % der Semesternote. Jemand hat {s1} in der Zwischenprüfung. Welche Abschlussnote ergibt genau die Semesternote {T} (Abbildung)?"),
        S(["Final notu y olsun: {s1} · {a}/100 + y · {=100-a}/100 = {T}.", "Ara sınavın katkısı {=a*s1/100}; y · {=100-a}/100 = {=T-a*s1/100}.", "y = {x}."],
          ["Let the final score be y: {s1} · {a}/100 + y · {=100-a}/100 = {T}.", "Midterm share {=a*s1/100}; y · {=100-a}/100 = {=T-a*s1/100}.", "y = {x}."],
          ["Abschlussnote y: {s1} · {a}/100 + y · {=100-a}/100 = {T}.", "Anteil Zwischenprüfung {=a*s1/100}; y · {=100-a}/100 = {=T-a*s1/100}.", "y = {x}."]), { unit: PU, level: 3 }),
      K({ n1: { min: 8, max: 25 }, n2: { min: 8, max: 25 }, o1: { min: 50, max: 90 }, o2: { min: 50, max: 90 }, o: "(n1 * o1 + n2 * o2) / (n1 + n2)", x: "o2", d1: "2 * o - o1", d2: "o", d3: "o2 + 4", d4: "o2 - 6" }, ["(n1 * o1 + n2 * o2) % (n1 + n2) == 0", "n1 != n2", "o1 != o2"],
        T("Bir satranç kulübünde {n1} kişilik birinci grubun puan ortalaması {o1} puandır. Bu gruba {n2} kişilik ikinci grup katılınca tüm üyelerin ortalaması {o} oluyor (şekil). İkinci grubun ortalaması kaçtır?",
          "In a chess club, the first group of {n1} members has an average score of {o1}. When a second group of {n2} joins, the average of all members becomes {o} (figure). What is the second group's average?",
          "In einem Schachverein hat die erste Gruppe aus {n1} Mitgliedern einen Punktedurchschnitt von {o1}. Kommt eine zweite Gruppe aus {n2} Mitgliedern dazu, liegt der Gesamtdurchschnitt bei {o} (Abbildung). Wie hoch ist der Durchschnitt der zweiten Gruppe?"),
        S(["Tüm üyelerin toplamı: {=n1+n2} · {o} = {=(n1+n2)*o}.", "Birinci grubun toplamı: {n1} · {o1} = {=n1*o1}; ikinci grubun toplamı {=(n1+n2)*o-n1*o1}.", "Ortalama = {=(n1+n2)*o-n1*o1} ÷ {n2} = {x}."],
          ["Total of all members: {=n1+n2} · {o} = {=(n1+n2)*o}.", "First group total: {n1} · {o1} = {=n1*o1}; second group total {=(n1+n2)*o-n1*o1}.", "Average = {=(n1+n2)*o-n1*o1} ÷ {n2} = {x}."],
          ["Summe aller: {=n1+n2} · {o} = {=(n1+n2)*o}.", "Erste Gruppe: {n1} · {o1} = {=n1*o1}; zweite Gruppe {=(n1+n2)*o-n1*o1}.", "Durchschnitt = {=(n1+n2)*o-n1*o1} ÷ {n2} = {x}."]), { unit: PU }),
      K({ n1: { min: 6, max: 30 }, n2: { min: 6, max: 30 }, o1: { min: 20, max: 55 }, o2: { min: 20, max: 55 }, o: "(n1 * o1 + n2 * o2) / (n1 + n2)", x: "n2", d1: "n1", d2: "n2 + 2", d3: "n1 + n2", d4: "abs(n2 - 3)" }, ["(n1 * o1 + n2 * o2) % (n1 + n2) == 0", "o1 != o2", "n1 != n2"],
        T("Bir kursta yaş ortalaması {o1} olan {n1} kişilik bir grup ile yaş ortalaması {o2} olan ikinci bir grup birleşiyor ve tüm kursiyerlerin yaş ortalaması {o} oluyor (şekil). İkinci grupta kaç kişi vardır?",
          "In a course, a group of {n1} people with an average age of {o1} joins a second group whose average age is {o2}, and the average age of everyone becomes {o} (figure). How many people are in the second group?",
          "In einem Kurs kommen eine Gruppe aus {n1} Personen mit Durchschnittsalter {o1} und eine zweite Gruppe mit Durchschnittsalter {o2} zusammen; das Durchschnittsalter aller ist dann {o} (Abbildung). Wie viele Personen hat die zweite Gruppe?"),
        S(["İkinci grupta k kişi olsun: {n1} · {o1} + k · {o2} = ({n1} + k) · {o}.", "{n1} · ({o1} − {o}) = k · ({o} − {o2}).", "k = {=n1*(o1-o)} ÷ {=o-o2} = {x}."],
          ["Let the second group have k people: {n1} · {o1} + k · {o2} = ({n1} + k) · {o}.", "{n1} · ({o1} − {o}) = k · ({o} − {o2}).", "k = {=n1*(o1-o)} ÷ {=o-o2} = {x}."],
          ["Die zweite Gruppe habe k Personen: {n1} · {o1} + k · {o2} = ({n1} + k) · {o}.", "{n1} · ({o1} − {o}) = k · ({o} − {o2}).", "k = {=n1*(o1-o)} ÷ {=o-o2} = {x}."]), { unit: { tr: "kişi", en: "people", de: "Personen" }, level: 3 }),
    ],
  });

  // ---------- 2) Kampanya karşılaştırma ----------
  add({
    id: "mat-9-kampanya-karsilastirma", topic: "mat-problemler", level: 2,
    ...K({ u: { min: 2, max: 25 }, p: "20 * u", i: { min: 1, max: 4 }, a: "pick(i, 20, 25, 40, 50)", A1: "2 * p", B1: "3 * p * (100 - a) / 100", x: "abs(A1 - B1)", d1: "A1", d2: "B1", d3: "p", d4: "3 * p * a / 100" }, [],
      T("Bir mağazada tanesi {p} TL olan tişörtlerden 3 tane almak isteyen biri iki kampanyadan birini seçebiliyor: A kampanyası “3 al 2 öde”, B kampanyası her üründe yüzde {a} indirimdir (şekil). İki kampanyada ödenecek tutarlar arasındaki fark kaç TL'dir?",
        "Someone wants to buy 3 T-shirts at {p} TL each and may choose one offer: offer A is “buy 3, pay for 2”, offer B is {a}% off every item (figure). By how many TL do the two amounts to pay differ?",
        "Jemand möchte 3 T-Shirts zu je {p} TL kaufen und kann ein Angebot wählen: Angebot A ist „3 für 2“, Angebot B ist {a} % Rabatt auf jeden Artikel (Abbildung). Um wie viele TL unterscheiden sich die zu zahlenden Beträge?"),
      S(["A kampanyası: 2 · {p} = {A1} TL.", "B kampanyası: 3 · {p} · {=100-a}/100 = {B1} TL.", "Fark = {x} TL."],
        ["Offer A: 2 · {p} = {A1} TL.", "Offer B: 3 · {p} · {=100-a}/100 = {B1} TL.", "Difference = {x} TL."],
        ["Angebot A: 2 · {p} = {A1} TL.", "Angebot B: 3 · {p} · {=100-a}/100 = {B1} TL.", "Unterschied = {x} TL."]), { unit: "TL" }),
    // Kurgular: 3 al 2 öde ile yüzde indirim, ikinci ürün indiriminin yüzde karşılığı, eşit indirim sağlayan sepet, kupon ile yüzdenin sırası, kilogram fiyatı karşılaştırma
    scenarios: [
      {},
      K({ i: { min: 1, max: 5 }, b: "pick(i, 20, 30, 40, 50, 60)", x: "b / 2", d1: "b", d2: "b / 4", d3: "100 - b", d4: "b / 2 + 10" }, [],
        T("Bir kitapçıda “ikinci kitap yüzde {b} indirimli” kampanyası var. Aynı fiyatlı iki kitap alan biri için bu kampanya, her iki kitaba birden yüzde kaç indirim yapılmasına eşittir (şekil)?",
          "A bookshop offers “second book {b}% off”. For someone buying two books of the same price, this equals what percentage discount on both books together (figure)?",
          "Eine Buchhandlung bietet „zweites Buch {b} % billiger“ an. Wer zwei gleich teure Bücher kauft: Welchem Prozentrabatt auf beide Bücher zusammen entspricht das (Abbildung)?"),
        S(["Bir kitabın fiyatı 100 olsun; iki kitap normalde 200.", "Kampanyayla ödenen: 100 + {=100-b} = {=200-b}; indirim {b}.", "İndirim yüzdesi = {b} ÷ 200 · 100 = {x}."],
          ["Let one book cost 100; two books normally cost 200.", "With the offer: 100 + {=100-b} = {=200-b}; the saving is {b}.", "Discount percentage = {b} ÷ 200 · 100 = {x}."],
          ["Ein Buch koste 100; zwei Bücher normal 200.", "Mit Angebot: 100 + {=100-b} = {=200-b}; Ersparnis {b}.", "Rabattprozent = {b} ÷ 200 · 100 = {x}."]), { unit: "%" }),
      K({ i: { min: 1, max: 3 }, a: "pick(i, 10, 20, 25)", w: { min: 4, max: 12 }, D: "a * w", Lm: "100 * (w - 2)", x: "100 * w", d1: "D", d2: "x / 2", d3: "x + 100", d4: "x + 200" }, [],
        T("Bir markette A kampanyası {Lm} TL ve üzeri alışverişe {D} TL indirim, B kampanyası ise tüm sepete yüzde {a} indirim sağlıyor (şekil). Sepet tutarı kaç TL olursa iki kampanya aynı indirimi sağlar?",
          "At a supermarket, offer A gives {D} TL off purchases of {Lm} TL or more, and offer B gives {a}% off the whole basket (figure). For what basket total, in TL, do both offers save the same amount?",
          "In einem Supermarkt gibt Angebot A {D} TL Rabatt ab einem Einkauf von {Lm} TL, Angebot B {a} % auf den ganzen Korb (Abbildung). Bei welchem Korbwert in TL sparen beide Angebote gleich viel?"),
        S(["Sepet tutarı s olsun; B kampanyasının indirimi s · {a}/100.", "s · {a}/100 = {D} ⇒ s = {D} · 100 ÷ {a}.", "s = {x} TL; bu tutar {Lm} TL'den fazla olduğu için A kampanyası da geçerlidir."],
          ["Let the basket total be s; offer B saves s · {a}/100.", "s · {a}/100 = {D} ⇒ s = {D} · 100 ÷ {a}.", "s = {x} TL; this is more than {Lm} TL, so offer A also applies."],
          ["Korbwert s; Angebot B spart s · {a}/100.", "s · {a}/100 = {D} ⇒ s = {D} · 100 ÷ {a}.", "s = {x} TL; das ist mehr als {Lm} TL, also gilt auch Angebot A."]), { unit: "TL", level: 3 }),
      K({ u: { min: 4, max: 20 }, M: "50 * u", i: { min: 1, max: 4 }, a: "pick(i, 10, 20, 30, 40)", j: { min: 1, max: 4 }, C: "pick(j, 50, 100, 150, 200)", x: "a * C / 100", d1: "C", d2: "a", d3: "2 * x", d4: "C - x" }, ["M > 2 * C"],
        T("{M} TL'lik bir alışverişte hem {C} TL'lik kupon hem de yüzde {a} indirim kullanılabiliyor. A seçeneğinde önce kupon düşülüp sonra yüzde indirim yapılıyor, B seçeneğinde önce yüzde indirim yapılıp sonra kupon düşülüyor (şekil). İki seçenekte ödenecek tutarlar arasındaki fark kaç TL'dir?",
          "On a {M} TL purchase, both a {C} TL coupon and {a}% off can be used. Option A takes the coupon off first and then the percentage; option B applies the percentage first and then the coupon (figure). By how many TL do the amounts to pay differ?",
          "Bei einem Einkauf über {M} TL können ein Gutschein über {C} TL und {a} % Rabatt genutzt werden. Bei A wird erst der Gutschein, dann der Prozentrabatt abgezogen, bei B erst der Prozentrabatt, dann der Gutschein (Abbildung). Um wie viele TL unterscheiden sich die Beträge?"),
        S(["A: ({M} − {C}) · {=100-a}/100 = {=(M-C)*(100-a)/100} TL.", "B: {M} · {=100-a}/100 − {C} = {=M*(100-a)/100-C} TL.", "Fark = {x} TL; kupon önce düşülünce kuponun yüzde {a} kadarı kaybolur."],
          ["A: ({M} − {C}) · {=100-a}/100 = {=(M-C)*(100-a)/100} TL.", "B: {M} · {=100-a}/100 − {C} = {=M*(100-a)/100-C} TL.", "Difference = {x} TL; taking the coupon first loses {a}% of the coupon."],
          ["A: ({M} − {C}) · {=100-a}/100 = {=(M-C)*(100-a)/100} TL.", "B: {M} · {=100-a}/100 − {C} = {=M*(100-a)/100-C} TL.", "Unterschied = {x} TL; zuerst der Gutschein verliert {a} % des Gutscheins."]), { unit: "TL" }),
      K({ r1: { min: 20, max: 60 }, t: { min: 1, max: 10 }, e1: "4 * r1", e2: "e1 - 4 * t", i: { min: 1, max: 3 }, q1: "pick(i, 250, 500, 750)", j: { min: 1, max: 2 }, q2: "pick(j, 1000, 2000)", p1: "e1 * q1 / 1000", p2: "e2 * q2 / 1000", x: "e1 - e2", d1: "abs(p2 - p1)", d2: "e1", d3: "x / 2", d4: "x + 8" }, ["e2 > 0", "p1 != p2"],
        T("Bir markette aynı peynirin {q1} gramlık paketi {p1} TL, {q2} gramlık paketi {p2} TL'ye satılıyor (şekil). Büyük paketin kilogram fiyatı, küçük paketinkinden kaç TL daha azdır?",
          "A shop sells the same cheese in a {q1} g pack for {p1} TL and a {q2} g pack for {p2} TL (figure). How many TL less per kilogram does the large pack cost than the small one?",
          "Ein Laden verkauft denselben Käse in einer {q1}-g-Packung für {p1} TL und einer {q2}-g-Packung für {p2} TL (Abbildung). Um wie viele TL ist der Kilopreis der großen Packung niedriger als der der kleinen?"),
        S(["Küçük paket: {p1} TL · 1000/{q1} = {e1} TL/kg.", "Büyük paket: {p2} TL · 1000/{q2} = {e2} TL/kg.", "Fark = {e1} − {e2} = {x} TL."],
          ["Small pack: {p1} TL · 1000/{q1} = {e1} TL/kg.", "Large pack: {p2} TL · 1000/{q2} = {e2} TL/kg.", "Difference = {e1} − {e2} = {x} TL."],
          ["Kleine Packung: {p1} TL · 1000/{q1} = {e1} TL/kg.", "Große Packung: {p2} TL · 1000/{q2} = {e2} TL/kg.", "Unterschied = {e1} − {e2} = {x} TL."]), { unit: "TL" }),
    ],
  });

  // ---------- 3) Lig ve turnuva maç sayısı ----------
  const MAC = { tr: "maç", en: "matches", de: "Spiele" };
  add({
    id: "mat-10-lig-mac", topic: "mat-olasilik", grade: 10, level: 1,
    ...K({ n: { min: 6, max: 20 }, x: "comb(n, 2)", d1: "n * (n - 1)", d2: "n * n", d3: "comb(n, 2) + n", d4: "n * (n - 1) / 2 - 1" }, [],
      T("Bir okul futbol liginde {n} takım var ve her takım diğer her takımla yalnız bir kez karşılaşıyor (şekil). Ligde toplam kaç maç oynanır?",
        "A school football league has {n} teams, and every team plays every other team exactly once (figure). How many matches are played in total?",
        "Eine Schulfußball-Liga hat {n} Teams, und jedes Team spielt genau einmal gegen jedes andere (Abbildung). Wie viele Spiele gibt es insgesamt?"),
      S(["Her maç, {n} takımdan seçilen 2 takımla belirlenir.", "C({n}, 2) = {n} · {=n-1} ÷ 2.", "Toplam {x} maç."],
        ["Each match is fixed by choosing 2 of the {n} teams.", "C({n}, 2) = {n} · {=n-1} ÷ 2.", "{x} matches in total."],
        ["Jedes Spiel ist durch die Wahl von 2 der {n} Teams festgelegt.", "C({n}, 2) = {n} · {=n-1} ÷ 2.", "Insgesamt {x} Spiele."]), { unit: MAC }),
    // Kurgular: tek devreli lig, çift devreli lig, gruplar ve final grubu, maç sayısından takım sayısı, eleme ve üçüncülük maçı
    scenarios: [
      {},
      K({ n: { min: 5, max: 18 }, x: "n * (n - 1)", d1: "comb(n, 2)", d2: "n * n", d3: "2 * n", d4: "n * (n + 1)" }, [],
        T("Bir voleybol liginde {n} takım var; her takım diğer her takımla biri kendi salonunda, biri rakibin salonunda olmak üzere iki kez oynuyor (şekil). Ligde toplam kaç maç oynanır?",
          "A volleyball league has {n} teams; each team plays every other team twice, once at home and once away (figure). How many matches are played in total?",
          "Eine Volleyball-Liga hat {n} Teams; jedes Team spielt gegen jedes andere zweimal, einmal zu Hause und einmal auswärts (Abbildung). Wie viele Spiele gibt es insgesamt?"),
        S(["Her takım çifti 2 maç yapar; çift sayısı C({n}, 2) = {=comb(n,2)}.", "Toplam = 2 · {=comb(n,2)}.", "{x} maç; bu sayı {n} · {=n-1} çarpımına eşittir."],
          ["Each pair of teams plays 2 matches; number of pairs C({n}, 2) = {=comb(n,2)}.", "Total = 2 · {=comb(n,2)}.", "{x} matches; this equals {n} · {=n-1}."],
          ["Jedes Teampaar spielt 2-mal; Anzahl der Paare C({n}, 2) = {=comb(n,2)}.", "Gesamt = 2 · {=comb(n,2)}.", "{x} Spiele; das ist {n} · {=n-1}."]), { unit: MAC }),
      K({ g: { min: 2, max: 6 }, t: { min: 3, max: 6 }, x: "g * comb(t, 2) + comb(g, 2)", d1: "g * comb(t, 2)", d2: "comb(g * t, 2)", d3: "g * t + comb(g, 2)", d4: "x + g" }, [],
        T("Bir turnuvada {g} grup var ve her grupta {t} takım bulunuyor. Önce her grupta takımlar birbiriyle birer kez oynuyor; sonra grup birincileri bir final grubunda yine birbiriyle birer kez oynuyor (şekil). Turnuvada toplam kaç maç oynanır?",
          "A tournament has {g} groups of {t} teams. First, the teams in each group play each other once; then the group winners play each other once in a final group (figure). How many matches are played in total?",
          "Ein Turnier hat {g} Gruppen mit je {t} Teams. Zuerst spielen die Teams jeder Gruppe einmal gegeneinander; dann spielen die Gruppensieger in einer Finalgruppe einmal gegeneinander (Abbildung). Wie viele Spiele gibt es insgesamt?"),
        S(["Bir grupta C({t}, 2) = {=comb(t,2)} maç; {g} grupta {=g*comb(t,2)} maç.", "Final grubunda {g} takım: C({g}, 2) = {=comb(g,2)} maç.", "Toplam = {=g*comb(t,2)} + {=comb(g,2)} = {x}."],
          ["One group: C({t}, 2) = {=comb(t,2)} matches; {g} groups: {=g*comb(t,2)} matches.", "Final group of {g} teams: C({g}, 2) = {=comb(g,2)} matches.", "Total = {=g*comb(t,2)} + {=comb(g,2)} = {x}."],
          ["Eine Gruppe: C({t}, 2) = {=comb(t,2)} Spiele; {g} Gruppen: {=g*comb(t,2)} Spiele.", "Finalgruppe mit {g} Teams: C({g}, 2) = {=comb(g,2)} Spiele.", "Gesamt = {=g*comb(t,2)} + {=comb(g,2)} = {x}."]), { unit: MAC, level: 2 }),
      K({ n: { min: 6, max: 24 }, M: "comb(n, 2)", x: "n", d1: "n + 1", d2: "n - 1", d3: "2 * n", d4: "n + 2" }, [],
        T("Her takımın diğer her takımla yalnız bir kez karşılaştığı bir basketbol liginde toplam {M} maç oynanıyor (şekil). Ligde kaç takım vardır?",
          "In a basketball league where every team plays every other team exactly once, {M} matches are played in total (figure). How many teams are in the league?",
          "In einer Basketball-Liga, in der jedes Team genau einmal gegen jedes andere spielt, gibt es insgesamt {M} Spiele (Abbildung). Wie viele Teams hat die Liga?"),
        S(["Takım sayısı k olsun: k · (k − 1) ÷ 2 = {M}.", "k · (k − 1) = {=2*M}; ardışık iki sayının çarpımı {=2*M}.", "{x} · {=n-1} = {=2*M} olduğundan k = {x}."],
          ["Let the number of teams be k: k · (k − 1) ÷ 2 = {M}.", "k · (k − 1) = {=2*M}; two consecutive numbers multiply to {=2*M}.", "Since {x} · {=n-1} = {=2*M}, k = {x}."],
          ["Anzahl der Teams k: k · (k − 1) ÷ 2 = {M}.", "k · (k − 1) = {=2*M}; zwei aufeinanderfolgende Zahlen ergeben {=2*M}.", "Da {x} · {=n-1} = {=2*M}, ist k = {x}."]), { unit: { tr: "takım", en: "teams", de: "Teams" }, level: 2 }),
      K({ i: { min: 1, max: 4 }, n: "pick(i, 8, 16, 32, 64)", x: "n", d1: "n - 1", d2: "n / 2", d3: "comb(n, 2)", d4: "2 * n - 1" }, [],
        T("Bir tenis turnuvasına {n} oyuncu katılıyor. Her maçı kaybeden elenir; ayrıca yarı finalde kaybeden iki oyuncu üçüncülük için bir maç daha yapıyor (şekil). Turnuvada toplam kaç maç oynanır?",
          "A tennis tournament has {n} players. The loser of each match is knocked out, and the two semi-final losers also play one match for third place (figure). How many matches are played in total?",
          "An einem Tennisturnier nehmen {n} Personen teil. Wer ein Spiel verliert, scheidet aus; die beiden Halbfinal-Verlierer spielen zusätzlich um Platz 3 (Abbildung). Wie viele Spiele gibt es insgesamt?"),
        S(["Her eleme maçında tam bir oyuncu elenir.", "Şampiyon dışındaki {=n-1} oyuncu elendiği için {=n-1} eleme maçı oynanır.", "Üçüncülük maçıyla toplam {=n-1} + 1 = {x} maç."],
          ["Each knockout match eliminates exactly one player.", "All {=n-1} players except the champion are eliminated, so {=n-1} knockout matches are played.", "With the third-place match: {=n-1} + 1 = {x} matches."],
          ["Jedes K.-o.-Spiel scheidet genau eine Person aus.", "Alle {=n-1} außer der siegreichen Person scheiden aus, also {=n-1} K.-o.-Spiele.", "Mit dem Spiel um Platz 3: {=n-1} + 1 = {x} Spiele."]), { unit: MAC }),
    ],
  });
})();
