// MATEMATİK · 9. sınıf, kümeler ve aralıklar (şekilli): iki adımlı küme problemleri, gerçek sayı aralıklarıyla
// gerçek yaşam durumları ve açık uçlu küme soruları (#306). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-kume-aralik-acik.js öğeleri tek tek
// kurup sayarak bağımsız hesaplar.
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
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, answer, text, solution, ...(extra || {}) });
  const kismi = (...t) => [{ points: 1, text: L3(...t) }];
  const metin = (text, model, rubrik) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubrik.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const giris = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, topic: "mat-kumeler", ...t }));
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  // iki kümeli Venn: o = { ad: [sol, sağ], a, ab, b, dis, evren, alt }
  const venn2 = (f, o) => {
    const H = o.alt ? 214 : 190, s = f.svg(320, H);
    s.add(f.rect(8, 8, 304, 172, "obj"), f.circle(126, 100, 58, "ln"), f.circle(194, 100, 58, "ln"));
    s.add(et(f, 80, 30, o.ad[0], { cls: "b" }), et(f, 240, 30, o.ad[1], { cls: "b" }));
    if (o.a != null) s.add(et(f, 98, 100, o.a));
    if (o.ab != null) s.add(et(f, 160, 100, o.ab));
    if (o.b != null) s.add(et(f, 222, 100, o.b));
    if (o.evren) s.add(et(f, 16, 166, o.evren, { a: "start" }));
    if (o.dis != null) s.add(et(f, 304, 166, o.dis, { a: "end" }));
    if (o.alt) s.add(f.text(160, 198, o.alt, { size: 12 }));
    return s;
  };
  // üç kümeli Venn: ad = [A, B, C] etiketleri, b = bölge yazıları [yalnız A, yalnız B, yalnız C, AB, AC, BC, ABC]
  const venn3 = (f, o) => {
    const s = f.svg(320, 214);
    s.add(f.rect(8, 4, 304, 206, "obj"), f.circle(128, 82, 56, "ln"), f.circle(192, 82, 56, "ln"), f.circle(160, 134, 56, "ln"));
    s.add(et(f, 46, 26, o.ad[0], { cls: "b" }), et(f, 274, 26, o.ad[1], { cls: "b" }), et(f, 252, 190, o.ad[2], { cls: "b" }));
    const yer = [[100, 68], [220, 68], [160, 168], [160, 60], [125, 119], [195, 119], [160, 100]];
    (o.b || []).forEach((t, i) => { if (t != null) s.add(et(f, yer[i][0], yer[i][1], String(t))); });
    if (o.dis != null) s.add(et(f, 20, 196, String(o.dis), { a: "start" }));
    return s;
  };

  // ---------- 1) Kümelerde iki adım ----------
  SEKIL["mat-9-kume-iki-adim"] = [
    (v, f) => venn2(f, { ad: [L(f, "Satranç: ", "Chess: ", "Schach: ") + f.n(v.F), L(f, "Tiyatro: ", "Drama: ", "Theater: ") + f.n(v.B)], ab: "?", evren: "s(E) = " + f.n(v.N) }),
    (v, f) => venn2(f, { ad: [L(f, "Gitar: ", "Guitar: ", "Gitarre: ") + f.n(v.a), L(f, "Keman: ", "Violin: ", "Geige: ") + f.n(v.b)], a: "?", ab: "?", b: "?", alt: L(f, "Yalnız bir çalgı çalan: ", "Play exactly one: ", "Nur ein Instrument: ") + f.n(v.t) }),
    (v, f) => venn2(f, { ad: [L(f, "Resim salonu", "Painting hall", "Gemäldesaal"), L(f, "Heykel salonu", "Sculpture hall", "Skulpturensaal")], a: "?", b: "?", dis: f.n(v.n), evren: "s(E) = " + f.n(v.E) }),
    (v, f) => venn3(f, { ad: ["A: " + f.n(v.sA), "B: " + f.n(v.sB), "C: " + f.n(v.sC)], b: [null, null, null, null, null, null, f.n(v.t)] }),
    (v, f) => {
      const s = f.svg(320, 128), hep = v.N;
      s.add(f.table(10, 8, [84, 76, 76, 64], 28, [
        ["", L(f, "Yüzme alan", "Swims", "Schwimmt"), L(f, "Almayan", "Not", "Nicht"), L(f, "Toplam", "Total", "Summe")],
        [L(f, "Kadın", "Women", "Frauen"), f.n(v.a), "", f.n(v.G)],
        [L(f, "Erkek", "Men", "Männer"), "", "?", ""],
        [L(f, "Toplam", "Total", "Summe"), f.n(v.Ly), "", f.n(hep)],
      ]));
      return s;
    },
  ];
  add({
    id: "mat-9-kume-iki-adim", level: 3,
    ...K({ N: { min: 28, max: 40 }, F: { min: 16, max: 26 }, B: { min: 14, max: 25 }, x: "F + B - N + min(F, B)", d1: "min(F, B) - (F + B - N)", d2: "min(F, B)", d3: "F + B - N", d4: "max(F, B) + F + B - N" }, ["F + B - N >= 3", "F != B", "F < N", "B < N"],
      T("{N} kişilik bir sınıfta {F} öğrenci satranç, {B} öğrenci tiyatro kulübüne üyedir. İki kulübe de üye olan öğrenci sayısının alabileceği en küçük ve en büyük değerlerin toplamı kaçtır?",
        "In a class of {N} students, {F} belong to the chess club and {B} to the drama club. What is the sum of the smallest and the largest possible number of students who belong to both clubs?",
        "In einer Klasse mit {N} Schülern sind {F} im Schachklub und {B} im Theaterklub. Wie groß ist die Summe aus der kleinsten und der größten möglichen Anzahl der Schüler, die in beiden Klubs sind?"),
      T(["En küçük değer, herkes en az bir kulüpteyken olur: {F} + {B} − {N} = {=F+B-N}.", "En büyük değer, küçük küme büyüğün içindeyken olur: {=min(F,B)}.", "Toplam: {=F+B-N} + {=min(F,B)} = {x}."],
        ["The minimum occurs when everyone is in at least one club: {F} + {B} − {N} = {=F+B-N}.", "The maximum occurs when the smaller set lies inside the larger: {=min(F,B)}.", "Sum: {=F+B-N} + {=min(F,B)} = {x}."],
        ["Das Minimum tritt auf, wenn alle in mindestens einem Klub sind: {F} + {B} − {N} = {=F+B-N}.", "Das Maximum tritt auf, wenn die kleinere Menge in der größeren liegt: {=min(F,B)}.", "Summe: {=F+B-N} + {=min(F,B)} = {x}."])),
    // Kurgular: kesişimin uç değerleri, yalnız bir verisinden birleşim, tümleyenden yalnız bir, üç kümede yalnız bir, tablodan tümleyen kesişimi
    scenarios: [
      {},
      K({ m: { min: 5, max: 14 }, n: { min: 4, max: 13 }, k: { min: 3, max: 9 }, a: "m + k", b: "n + k", t: "m + n", x: "t + k", d1: "a + b", d2: "a + b - t", d3: "k", d4: "t + min(a, b)" }, ["m != n"],
        T("Bir müzik kursundaki kursiyerlerin {a} tanesi gitar, {b} tanesi keman çalıyor. Yalnız bir çalgı çalanların sayısı {t} olduğuna göre bu iki çalgıdan en az birini çalan kaç kursiyer vardır?",
          "On a music course {a} participants play the guitar and {b} play the violin. If {t} play exactly one of the two instruments, how many play at least one of them?",
          "In einem Musikkurs spielen {a} Teilnehmer Gitarre und {b} Geige. Wie viele spielen mindestens eines der beiden Instrumente, wenn {t} genau eines spielen?"),
        T(["s(G) + s(K) = yalnız bir + 2 · (ikisi de): {a} + {b} = {t} + 2 · s(G ∩ K).", "s(G ∩ K) = ({=a+b} − {t}) / 2 = {k}.", "s(G ∪ K) = {t} + {k} = {x}."],
          ["s(G) + s(V) = exactly one + 2 · both: {a} + {b} = {t} + 2 · s(G ∩ V).", "s(G ∩ V) = ({=a+b} − {t}) / 2 = {k}.", "s(G ∪ V) = {t} + {k} = {x}."],
          ["s(G) + s(V) = genau eines + 2 · beide: {a} + {b} = {t} + 2 · s(G ∩ V).", "s(G ∩ V) = ({=a+b} − {t}) / 2 = {k}.", "s(G ∪ V) = {t} + {k} = {x}."])),
      K({ a: { min: 4, max: 12 }, b: { min: 3, max: 11 }, c: { min: 5, max: 14 }, n: { min: 2, max: 8 }, E: "a + b + c + n", p: "b + n", q: "a + n", x: "a + b", d1: "p + q", d2: "p + q - n", d3: "E - n", d4: "c" }, ["a != b"],
        T("Bir müze gezisine katılan {E} kişiden {p} tanesi resim salonunu, {q} tanesi heykel salonunu gezmemiştir. İki salonu da gezmeyen {n} kişi olduğuna göre yalnız bir salonu gezen kaç kişidir?",
          "{E} people joined a museum tour. {p} of them did not visit the painting hall and {q} did not visit the sculpture hall. If {n} visited neither hall, how many visited exactly one of the two halls?",
          "An einer Museumsführung nahmen {E} Personen teil. {p} davon besuchten den Gemäldesaal nicht, {q} den Skulpturensaal nicht. Wie viele besuchten genau einen der beiden Säle, wenn {n} keinen von beiden besuchten?"),
        T(["Yalnız heykel salonunu gezen: {p} − {n} = {=p-n}; yalnız resim salonunu gezen: {q} − {n} = {=q-n}.", "Yalnız bir salonu gezen: {=p-n} + {=q-n} = {x}."],
          ["Only sculpture hall: {p} − {n} = {=p-n}; only painting hall: {q} − {n} = {=q-n}.", "Exactly one hall: {=p-n} + {=q-n} = {x}."],
          ["Nur Skulpturensaal: {p} − {n} = {=p-n}; nur Gemäldesaal: {q} − {n} = {=q-n}.", "Genau ein Saal: {=p-n} + {=q-n} = {x}."])),
      K({ r1: { min: 3, max: 10 }, r2: { min: 3, max: 10 }, r3: { min: 3, max: 10 }, r4: { min: 1, max: 6 }, r5: { min: 1, max: 6 }, r6: { min: 1, max: 6 }, t: { min: 1, max: 5 },
          sA: "r1 + r4 + r5 + t", sB: "r2 + r4 + r6 + t", sC: "r3 + r5 + r6 + t", ab: "r4 + t", ac: "r5 + t", bc: "r6 + t", x: "r1 + r2 + r3",
          d1: "sA + sB + sC - ab - ac - bc + t", d2: "sA + sB + sC - 2 * (ab + ac + bc)", d3: "sA + sB + sC - ab - ac - bc", d4: "r1 + r2 + r3 + t" }, [],
        T("Bir okulda A, B ve C kulüplerine üye öğrenci sayıları sırasıyla {sA}, {sB} ve {sC} olarak veriliyor. A ile B'ye birlikte üye {ab}, A ile C'ye birlikte üye {ac}, B ile C'ye birlikte üye {bc} öğrenci ve üç kulübe de üye {t} öğrenci vardır. Yalnız bir kulübe üye kaç öğrenci vardır?",
          "In a school, clubs A, B and C have {sA}, {sB} and {sC} members. {ab} students are in both A and B, {ac} in both A and C, {bc} in both B and C, and {t} in all three. How many students are members of exactly one club?",
          "An einer Schule haben die Klubs A, B und C {sA}, {sB} und {sC} Mitglieder. {ab} Schüler sind in A und B, {ac} in A und C, {bc} in B und C und {t} in allen drei. Wie viele Schüler sind in genau einem Klub?"),
        T(["İkili kesişimlerden üçlü çıkınca yalnız iki kulüpte olanlar: {=ab-t}, {=ac-t}, {=bc-t}.", "Yalnız A: {sA} − {=ab-t} − {=ac-t} − {t} = {r1}; yalnız B: {r2}; yalnız C: {r3}.", "Toplam: {r1} + {r2} + {r3} = {x}."],
          ["Subtracting the triple overlap, the numbers in exactly two clubs are {=ab-t}, {=ac-t}, {=bc-t}.", "Only A: {sA} − {=ab-t} − {=ac-t} − {t} = {r1}; only B: {r2}; only C: {r3}.", "Total: {r1} + {r2} + {r3} = {x}."],
          ["Zieht man den Dreifachschnitt ab, sind {=ab-t}, {=ac-t}, {=bc-t} in genau zwei Klubs.", "Nur A: {sA} − {=ab-t} − {=ac-t} − {t} = {r1}; nur B: {r2}; nur C: {r3}.", "Summe: {r1} + {r2} + {r3} = {x}."])),
      K({ a: { min: 5, max: 14 }, c: { min: 5, max: 14 }, e: { min: 4, max: 12 }, z: { min: 4, max: 15 }, G: "a + c", Ly: "a + e", N: "a + c + e + z", x: "z", d1: "N - G", d2: "N - Ly", d3: "Ly - a", d4: "G + Ly - a" }, [],
        T("Bir spor salonunun {N} üyesinden {G} tanesi kadındır. Üyelerden {Ly} tanesi yüzme dersi alıyor; yüzme dersi alan kadın {a} kişidir. K kadın üyelerin, Y yüzme dersi alan üyelerin kümesi olduğuna göre K′ ∩ Y′ kümesinin eleman sayısı kaçtır?",
          "A sports centre has {N} members, {G} of them women. {Ly} members take swimming lessons, {a} of whom are women. With K the set of women and Y the set of swimming members, how many elements does K′ ∩ Y′ have?",
          "Ein Sportzentrum hat {N} Mitglieder, davon {G} Frauen. {Ly} Mitglieder nehmen Schwimmunterricht, davon {a} Frauen. K sei die Menge der Frauen, Y die der Schwimmschüler. Wie viele Elemente hat K′ ∩ Y′?"),
        T(["K′ ∩ Y′, erkek olup yüzme dersi almayanlardır.", "Yüzme alan erkek: {Ly} − {a} = {=Ly-a}. Erkek sayısı: {N} − {G} = {=N-G}.", "Sonuç: {=N-G} − {=Ly-a} = {x}."],
          ["K′ ∩ Y′ are the men who do not take swimming lessons.", "Swimming men: {Ly} − {a} = {=Ly-a}. Number of men: {N} − {G} = {=N-G}.", "Result: {=N-G} − {=Ly-a} = {x}."],
          ["K′ ∩ Y′ sind die Männer ohne Schwimmunterricht.", "Schwimmende Männer: {Ly} − {a} = {=Ly-a}. Anzahl Männer: {N} − {G} = {=N-G}.", "Ergebnis: {=N-G} − {=Ly-a} = {x}."])),
    ],
  });

  // ---------- 2) Aralıklarda küme işlemleri ----------
  // sayı doğrusu: her aralık kendi satırında; o = { lo, hi, sira: [{ ad, a, b, sa, sb, ya, yb }], eksen }
  const dogru = (f, o) => {
    const n = o.sira.length, H = 46 * n + 36, s = f.svg(320, H), X = (v) => 24 + (272 * (v - o.lo)) / (o.hi - o.lo), ey = H - 22;
    s.add(f.arrow(10, ey, 312, ey, "thin", 7));
    o.sira.forEach((r, i) => {
      const y = 28 + 46 * i, x1 = X(r.a), x2 = X(r.b);
      s.add(f.line(x1, y, x2, y, "ln thick"), f.line(x1, y + 3, x1, ey, "dash"), f.line(x2, y + 3, x2, ey, "dash"));
      s.add(f.circle(x1, y, 4, r.sa ? "obj" : "dot"), f.circle(x2, y, 4, r.sb ? "obj" : "dot"));
      const m = Math.max(70, Math.min(250, (x1 + x2) / 2));
      s.add(f.text(m, y - 13, r.ad, { size: 12, cls: "b", halo: true }));
      s.add(f.text(x1, y + 14, r.ya, { size: 11, halo: true }), f.text(x2, y + 14, r.yb, { size: 11, halo: true }));
    });
    if (o.eksen) s.add(f.text(308, ey + 13, o.eksen, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  const say = (f, n) => (n < 0 ? "−" + f.n(-n) : f.n(n));
  const bar = (f, ad, a, b, sa, sb) => ({ ad, a, b, sa, sb, ya: say(f, a), yb: say(f, b) });
  SEKIL["mat-9-aralik-kume"] = [
    (v, f) => dogru(f, { lo: v.a - 1, hi: v.d + 1, eksen: L(f, "saat", "hour", "Uhr"), sira: [bar(f, L(f, "Fırın", "Bakery", "Bäckerei"), v.a, v.b), bar(f, L(f, "Kırtasiye", "Stationer", "Schreibwaren"), v.c, v.d)] }),
    (v, f) => dogru(f, { lo: v.a - 8, hi: v.d + 8, eksen: "°C", sira: [bar(f, L(f, "A boyası", "Paint A", "Farbe A"), v.a, v.d), bar(f, L(f, "B boyası", "Paint B", "Farbe B"), v.b, v.c, true, true)] }),
    (v, f) => dogru(f, { lo: v.e - 6, hi: v.fu + 6, eksen: L(f, "km/sa", "km/h", "km/h"), sira: [bar(f, L(f, "Otomobil", "Car", "Pkw"), v.cl, v.ch, true), bar(f, L(f, "Kamyon", "Lorry", "Lkw"), v.kl, v.kh), bar(f, L(f, "Radar", "Radar", "Radar"), v.e, v.fu)] }),
    (v, f) => dogru(f, { lo: 0, hi: v.d + 8, eksen: "kHz", sira: [bar(f, L(f, "Kedi", "Cat", "Katze"), 1, v.b), bar(f, L(f, "Yarasa", "Bat", "Fledermaus"), v.c, v.d)] }),
    (v, f) => dogru(f, { lo: v.a - 2, hi: v.c + 2, eksen: "cm", sira: [{ ad: L(f, "1. boya", "Paint 1", "Farbe 1"), a: v.a, b: v.m, ya: f.n(v.a), yb: "m" }, { ad: L(f, "2. boya", "Paint 2", "Farbe 2"), a: v.b, b: v.c, ya: f.n(v.b), yb: "c" }] }),
  ];
  add({
    id: "mat-9-aralik-kume", level: 2,
    ...K({ a: { min: 5, max: 8 }, p: { min: 2, max: 4 }, c: "a + p", q: { min: 4, max: 6 }, r: { min: 2, max: 5 }, b: "c + q", d: "b + r", x: "p + r", d1: "d - a", d2: "q", d3: "b - a + d - c", d4: "r" }, ["d <= 24"],
      T("Bir fırın [{a}, {b}], yanındaki kırtasiye [{c}, {d}] saat aralığında açıktır. Günün toplam kaç saatinde bu iki dükkândan yalnız biri açıktır?",
        "A bakery is open during the hours [{a}, {b}] and the stationer's next door during [{c}, {d}]. For how many hours a day is exactly one of the two shops open?",
        "Eine Bäckerei ist in der Zeit [{a}, {b}] geöffnet, das Schreibwarengeschäft nebenan in [{c}, {d}]. Wie viele Stunden am Tag ist genau eines der beiden Geschäfte geöffnet?"),
      T(["Birleşim [{a}, {d}], kesişim [{c}, {b}] aralığıdır.", "Yalnız biri açık: [{a}, {c}) ve ({b}, {d}]; uzunlukları {p} ve {r}.", "Toplam {p} + {r} = {x} saat."],
        ["The union is [{a}, {d}], the intersection [{c}, {b}].", "Exactly one is open in [{a}, {c}) and ({b}, {d}], of lengths {p} and {r}.", "Total {p} + {r} = {x} hours."],
        ["Die Vereinigung ist [{a}, {d}], der Durchschnitt [{c}, {b}].", "Genau eines ist in [{a}, {c}) und ({b}, {d}] geöffnet, Längen {p} und {r}.", "Zusammen {p} + {r} = {x} Stunden."])),
    // Kurgular: yalnız bir dükkânın açık olduğu süre, A − B'deki tam sayı sıcaklıklar, radarın iki yasağı, iki hayvanın insan üstü frekansı, boya aralıklarından uç noktalar
    scenarios: [
      {},
      K({ a: { min: -30, max: -15 }, u: { min: 10, max: 18 }, w: { min: 40, max: 70 }, z: { min: 10, max: 25 }, b: "a + u", c: "b + w", d: "c + z", x: "u + z + 2", d1: "u + z", d2: "d - a + 1", d3: "c - b - 1", d4: "u + 1" }, [],
        T("A boyası [{a}, {d}] °C, B boyası ({b}, {c}) °C sıcaklık aralığında bozulmuyor. A boyasının bozulmadığı ama B boyasının bozulduğu kaç tam sayı sıcaklık değeri vardır?",
          "Paint A stays intact for temperatures in [{a}, {d}] °C, paint B for temperatures in ({b}, {c}) °C. For how many integer temperatures does paint A stay intact while paint B is damaged?",
          "Farbe A bleibt bei Temperaturen in [{a}, {d}] °C unbeschädigt, Farbe B bei ({b}, {c}) °C. Für wie viele ganzzahlige Temperaturen bleibt A unbeschädigt, B aber nicht?"),
        T(["A − B = [{a}, {b}] ∪ [{c}, {d}]; B açık aralık olduğundan {b} ve {c} dahildir.", "[{a}, {b}] içinde {=u+1}, [{c}, {d}] içinde {=z+1} tam sayı vardır.", "Toplam {=u+1} + {=z+1} = {x}."],
          ["A − B = [{a}, {b}] ∪ [{c}, {d}]; since B is open, {b} and {c} are included.", "[{a}, {b}] contains {=u+1} integers and [{c}, {d}] contains {=z+1}.", "Total {=u+1} + {=z+1} = {x}."],
          ["A − B = [{a}, {b}] ∪ [{c}, {d}]; da B offen ist, gehören {b} und {c} dazu.", "[{a}, {b}] enthält {=u+1} ganze Zahlen, [{c}, {d}] enthält {=z+1}.", "Zusammen {=u+1} + {=z+1} = {x}."])),
      K({ e: { values: [10, 12, 15, 18, 20] }, kl: { min: 30, max: 45 }, cl: { min: 50, max: 65 }, kh: { values: [80, 85, 90] }, ch: { min: 120, max: 135 }, fu: { values: [160, 170, 180, 190, 200] }, x: "kl - e + fu - ch", d1: "kl - e + fu - ch + 2", d2: "fu - ch", d3: "fu - e + 1 - (kh - kl + 1) - (ch - cl)", d4: "ch - kl + 1" }, [],
        T("Bir radar, hızı [{e}, {fu}] km/sa aralığında olan araçları ölçüyor. Yolda yasal hız otomobiller için ({cl}, {ch}], kamyonlar için [{kl}, {kh}] km/sa aralığındadır. Radarın ölçebildiği tam sayı hızlardan kaç tanesi ne otomobiller ne de kamyonlar için yasaldır?",
          "A radar measures speeds in [{e}, {fu}] km/h. The legal speed on the road is ({cl}, {ch}] km/h for cars and [{kl}, {kh}] km/h for lorries. How many integer speeds that the radar can measure are illegal for both cars and lorries?",
          "Ein Radar misst Geschwindigkeiten in [{e}, {fu}] km/h. Erlaubt sind für Pkw ({cl}, {ch}] und für Lkw [{kl}, {kh}] km/h. Wie viele ganzzahlige, vom Radar messbare Geschwindigkeiten sind für beide Fahrzeugarten unerlaubt?"),
        T(["İki yasal aralık kesiştiğinden birleşimleri [{kl}, {ch}] aralığıdır.", "Radar aralığının dışarıda kalan kısmı: [{e}, {kl}) ve ({ch}, {fu}].", "Tam sayı adedi ({kl} − {e}) + ({fu} − {ch}) = {x}."],
          ["The two legal intervals overlap, so their union is [{kl}, {ch}].", "Left over in the radar range: [{e}, {kl}) and ({ch}, {fu}].", "Number of integers ({kl} − {e}) + ({fu} − {ch}) = {x}."],
          ["Die beiden erlaubten Intervalle überlappen; ihre Vereinigung ist [{kl}, {ch}].", "Übrig bleiben im Radarbereich [{e}, {kl}) und ({ch}, {fu}].", "Anzahl ganzer Zahlen ({kl} − {e}) + ({fu} − {ch}) = {x}."])),
      K({ b: { min: 45, max: 85 }, c: { min: 10, max: 18 }, d: { values: [100, 110, 120, 130, 140, 150] }, x: "b - 20", d1: "b - c", d2: "d - 20", d3: "d - b", d4: "d - c" }, [],
        T("Bir kedi [1, {b}] kHz, bir yarasa [{c}, {d}] kHz aralığındaki sesleri duyabiliyor. İnsan ise en çok 20 kHz frekansa kadar duyabiliyor. Hem kedinin hem yarasanın duyduğu ama insanın duyamadığı frekansların oluşturduğu aralığın uzunluğu kaç kHz'dir?",
          "A cat hears sounds in [1, {b}] kHz and a bat in [{c}, {d}] kHz, while humans hear up to 20 kHz at most. How long, in kHz, is the interval of frequencies that both the cat and the bat hear but humans do not?",
          "Eine Katze hört Töne in [1, {b}] kHz, eine Fledermaus in [{c}, {d}] kHz; der Mensch hört höchstens bis 20 kHz. Wie lang (in kHz) ist das Intervall der Frequenzen, die Katze und Fledermaus hören, der Mensch aber nicht?"),
        T(["Kedi ile yarasanın ortak aralığı [{c}, {b}] aralığıdır.", "İnsanın duyduğu kısım (20 kHz ve altı) çıkarılır: (20, {b}].", "Uzunluk {b} − 20 = {x} kHz."],
          ["The common range of cat and bat is [{c}, {b}].", "Remove the human range (up to 20 kHz): (20, {b}].", "Length {b} − 20 = {x} kHz."],
          ["Der gemeinsame Bereich von Katze und Fledermaus ist [{c}, {b}].", "Der menschliche Bereich (bis 20 kHz) fällt weg: (20, {b}].", "Länge {b} − 20 = {x} kHz."])),
      K({ a: { min: 2, max: 8 }, p: { min: 7, max: 14 }, b: "a + p", ov: { min: 4, max: 12 }, m: "b + ov", q: { min: 8, max: 20 }, c: "m + q", U: "c - a", x: "m + c", d1: "c + b - ov", d2: "U + b + ov", d3: "c - m", d4: "m" }, [],
        T("Bir şeridin cm ölçüsünde [{a}, m] aralığı birinci, [{b}, c] aralığı ikinci renge boyanıyor ({b} < m < c). İki rengin üst üste geldiği kısım {ov} cm, boyanmış toplam kısım {U} cm'dir. m + c toplamı kaçtır?",
          "On a tape measured in cm, the interval [{a}, m] is painted with the first colour and [{b}, c] with the second ({b} < m < c). The overlap is {ov} cm and the painted part in total is {U} cm. What is m + c?",
          "Auf einem Band (in cm) wird das Intervall [{a}, m] mit der ersten und [{b}, c] mit der zweiten Farbe gestrichen ({b} < m < c). Die Überlappung ist {ov} cm, insgesamt sind {U} cm gestrichen. Wie groß ist m + c?"),
        T(["Kesişim [{b}, m]: m − {b} = {ov}, buradan m = {m}.", "Birleşim [{a}, c]: c − {a} = {U}, buradan c = {c}.", "m + c = {m} + {c} = {x}."],
          ["The overlap is [{b}, m]: m − {b} = {ov}, so m = {m}.", "The union is [{a}, c]: c − {a} = {U}, so c = {c}.", "m + c = {m} + {c} = {x}."],
          ["Der Durchschnitt ist [{b}, m]: m − {b} = {ov}, also m = {m}.", "Die Vereinigung ist [{a}, c]: c − {a} = {U}, also c = {c}.", "m + c = {m} + {c} = {x}."])),
    ],
  });

  // ---------- 3) Açık uçlu: kümeler ----------

  // k1: spor anketi
  const sporVars = { a: { min: 5, max: 14 }, b: { min: 4, max: 13 }, ab: { min: 3, max: 12 }, n: { min: 3, max: 9 }, F: "a + ab", V: "b + ab", N: "a + b + ab + n" };
  const sporParts = [
    num(2, "N - n", L3("Futbol ya da voleboldan en az birini seven kaç öğrenci vardır?", "How many students like at least one of football and volleyball?", "Wie viele Schüler mögen mindestens eine der beiden Sportarten?"),
      L3("s(F ∪ V) = {N} − {n} = {=N-n}.", "s(F ∪ V) = {N} − {n} = {=N-n}.", "s(F ∪ V) = {N} − {n} = {=N-n}.")),
    num(2, "F + V - (N - n)", L3("İki sporu da seven kaç öğrenci vardır?", "How many students like both sports?", "Wie viele Schüler mögen beide Sportarten?"),
      L3("s(F ∩ V) = {F} + {V} − {=N-n} = {ab}.", "s(F ∩ V) = {F} + {V} − {=N-n} = {ab}.", "s(F ∩ V) = {F} + {V} − {=N-n} = {ab}."), { partial: kismi("s(F ∪ V) = s(F) + s(V) − s(F ∩ V) eşitliğini yazar.", "Writes s(F ∪ V) = s(F) + s(V) − s(F ∩ V).", "Schreibt s(F ∪ V) = s(F) + s(V) − s(F ∩ V).") }),
    num(2, "F - ab", L3("Yalnız futbolu seven kaç öğrenci vardır?", "How many students like only football?", "Wie viele Schüler mögen nur Fußball?"),
      L3("s(F − V) = {F} − {ab} = {a}.", "s(F − V) = {F} − {ab} = {a}.", "s(F − V) = {F} − {ab} = {a}.")),
    num(2, "a + b", L3("Bu iki spordan yalnız birini seven kaç öğrenci vardır?", "How many students like exactly one of the two sports?", "Wie viele Schüler mögen genau eine der beiden Sportarten?"),
      L3("Yalnız futbol {a}, yalnız voleybol {b}; toplam {=a+b}.", "Only football {a}, only volleyball {b}; total {=a+b}.", "Nur Fußball {a}, nur Volleyball {b}; zusammen {=a+b}.")),
    metin(["s(F ∪ V) sayısı neden s(F) + s(V) toplamından küçüktür? Venn şemasını kullanarak açıklayınız.", "Why is s(F ∪ V) smaller than s(F) + s(V)? Explain using the Venn diagram.", "Warum ist s(F ∪ V) kleiner als s(F) + s(V)? Erkläre mithilfe des Venn-Diagramms."],
      ["s(F) + s(V) toplamında kesişim bölgesindeki {ab} öğrenci hem F hem V içinde sayıldığı için iki kez eklenir. Birleşimde her öğrenci bir kez sayılır; bu yüzden {=F+V} − {ab} = {=N-n} olur.", "In s(F) + s(V) the {ab} students of the overlap are counted twice, once in F and once in V. The union counts each student once, so {=F+V} − {ab} = {=N-n}.", "In s(F) + s(V) werden die {ab} Schüler der Schnittmenge doppelt gezählt, in F und in V. In der Vereinigung zählt jeder einmal, also {=F+V} − {ab} = {=N-n}."],
      [["Kesişimdeki öğrencilerin iki kez sayıldığını belirtir.", "States that the overlap is counted twice.", "Nennt die doppelte Zählung der Schnittmenge."], ["Fazla sayılan kesişimin bir kez çıkarılacağını yazar.", "Writes that the overlap must be subtracted once.", "Schreibt, dass die Schnittmenge einmal abgezogen wird."]]),
  ];
  const sporFig = (v, f) => venn2(f, { ad: [L(f, "Futbol: ", "Football: ", "Fußball: ") + f.n(v.F), L(f, "Voleybol: ", "Volleyball: ", "Volleyball: ") + f.n(v.V)], a: "?", ab: "?", b: "?", evren: "s(E) = " + f.n(v.N), dis: f.n(v.n) });

  // k2: üç kulüp, bölgeler şekilde
  const kulupVars = { r1: { min: 3, max: 9 }, r2: { min: 3, max: 9 }, r3: { min: 3, max: 9 }, r4: { min: 1, max: 6 }, r5: { min: 1, max: 6 }, r6: { min: 1, max: 6 }, r7: { min: 1, max: 5 }, r0: { min: 2, max: 10 },
    N: "r1 + r2 + r3 + r4 + r5 + r6 + r7 + r0" };
  const kulupParts = [
    num(2, "r1 + r4 + r5 + r7", L3("s(A) kaçtır?", "What is s(A)?", "Wie groß ist s(A)?"),
      L3("s(A) = {r1} + {r4} + {r5} + {r7} = {=r1+r4+r5+r7}.", "s(A) = {r1} + {r4} + {r5} + {r7} = {=r1+r4+r5+r7}.", "s(A) = {r1} + {r4} + {r5} + {r7} = {=r1+r4+r5+r7}.")),
    num(2, "r1 + r2 + r4", L3("A ya da B kulübünde olup C kulübünde olmayan kaç öğrenci vardır?", "How many students are in A or B but not in C?", "Wie viele Schüler sind in A oder B, aber nicht in C?"),
      L3("s((A ∪ B) − C) = {r1} + {r2} + {r4} = {=r1+r2+r4}.", "s((A ∪ B) − C) = {r1} + {r2} + {r4} = {=r1+r2+r4}.", "s((A ∪ B) − C) = {r1} + {r2} + {r4} = {=r1+r2+r4}."), { partial: kismi("(A ∪ B) − C bölgelerini doğru belirler.", "Identifies the regions of (A ∪ B) − C.", "Bestimmt die Gebiete von (A ∪ B) − C richtig.") }),
    num(2, "r4 + r5 + r6", L3("Yalnız iki kulübe üye olan kaç öğrenci vardır?", "How many students belong to exactly two clubs?", "Wie viele Schüler sind in genau zwei Klubs?"),
      L3("İkili kesişimlerin üçlü kesişim dışındaki bölgeleri: {r4} + {r5} + {r6} = {=r4+r5+r6}.", "The pairwise regions outside the triple overlap: {r4} + {r5} + {r6} = {=r4+r5+r6}.", "Die paarweisen Gebiete ohne den Dreifachschnitt: {r4} + {r5} + {r6} = {=r4+r5+r6}.")),
    num(2, "N - (r1 + r2 + r3 + r4 + r5 + r6 + r7)", L3("Sınıfta hiçbir kulübe üye olmayan kaç öğrenci vardır?", "How many students belong to no club?", "Wie viele Schüler sind in keinem Klub?"),
      L3("Birleşim: {=r1+r2+r3+r4+r5+r6+r7}; {N} − {=r1+r2+r3+r4+r5+r6+r7} = {r0}.", "Union: {=r1+r2+r3+r4+r5+r6+r7}; {N} − {=r1+r2+r3+r4+r5+r6+r7} = {r0}.", "Vereinigung: {=r1+r2+r3+r4+r5+r6+r7}; {N} − {=r1+r2+r3+r4+r5+r6+r7} = {r0}.")),
    metin(["A ∩ (B ∪ C) kümesinin eleman sayısını iki yoldan bulup A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) eşitliğini gerekçelendiriniz.", "Find the number of elements of A ∩ (B ∪ C) in two ways and justify A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).", "Bestimme die Elementzahl von A ∩ (B ∪ C) auf zwei Wegen und begründe A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)."],
      ["A içinde B ya da C'de de bulunan bölgeler {r4}, {r5} ve {r7} elemanlıdır: toplam {=r4+r5+r7}. Öte yandan s(A ∩ B) = {=r4+r7}, s(A ∩ C) = {=r5+r7} ve ortak kısım {r7} olduğundan birleşim {=r4+r7} + {=r5+r7} − {r7} = {=r4+r5+r7} olur. İki yol da aynı bölgeleri verir.", "The regions of A that are also in B or C contain {r4}, {r5} and {r7} elements, {=r4+r5+r7} in all. Also s(A ∩ B) = {=r4+r7}, s(A ∩ C) = {=r5+r7} with common part {r7}, so the union has {=r4+r7} + {=r5+r7} − {r7} = {=r4+r5+r7}. Both ways give the same regions.", "Die Gebiete von A, die auch in B oder C liegen, enthalten {r4}, {r5} und {r7} Elemente, zusammen {=r4+r5+r7}. Ebenso s(A ∩ B) = {=r4+r7}, s(A ∩ C) = {=r5+r7} mit gemeinsamem Teil {r7}, also {=r4+r7} + {=r5+r7} − {r7} = {=r4+r5+r7}. Beide Wege liefern dieselben Gebiete."],
      [["A ∩ (B ∪ C) bölgelerinin sayısını doğru toplar.", "Adds the regions of A ∩ (B ∪ C) correctly.", "Addiert die Gebiete von A ∩ (B ∪ C) richtig."], ["(A ∩ B) ∪ (A ∩ C) için üçlü kesişimi bir kez sayarak aynı sonucu bulur.", "Gets the same result for (A ∩ B) ∪ (A ∩ C), counting the triple overlap once.", "Erhält für (A ∩ B) ∪ (A ∩ C) dasselbe und zählt den Dreifachschnitt einmal."]]),
  ];
  const kulupFig = (v, f) => venn3(f, { ad: ["A", "B", "C"], b: [v.r1, v.r2, v.r3, v.r4, v.r5, v.r6, v.r7].map((n) => f.n(n)) });

  // k3: kan grubu antijenleri
  const kanVars = { oa: { min: 14, max: 30 }, ob: { min: 6, max: 14 }, k: { min: 3, max: 8 }, z: { min: 12, max: 30 }, p: "oa + k", q: "ob + k", N: "oa + ob + k + z" };
  const kanParts = [
    num(2, "p - k", L3("Yalnız A antijeni taşıyan (A grubu) kaç bağışçı vardır?", "How many donors carry only the A antigen (group A)?", "Wie viele Spender tragen nur das A-Antigen (Gruppe A)?"),
      L3("{p} − {k} = {=p-k}.", "{p} − {k} = {=p-k}.", "{p} − {k} = {=p-k}.")),
    num(2, "N - (p + q - k)", L3("Hiç antijen taşımayan (0 grubu) kaç bağışçı vardır?", "How many donors carry neither antigen (group 0)?", "Wie viele Spender tragen keines der Antigene (Gruppe 0)?"),
      L3("s(A ∪ B) = {p} + {q} − {k} = {=p+q-k}; {N} − {=p+q-k} = {=N-p-q+k}.", "s(A ∪ B) = {p} + {q} − {k} = {=p+q-k}; {N} − {=p+q-k} = {=N-p-q+k}.", "s(A ∪ B) = {p} + {q} − {k} = {=p+q-k}; {N} − {=p+q-k} = {=N-p-q+k}."), { partial: kismi("s(A ∪ B) sayısını doğru bulur.", "Finds s(A ∪ B) correctly.", "Bestimmt s(A ∪ B) richtig.") }),
    num(2, "p + q - 2 * k", L3("Yalnız bir antijen taşıyan (A ya da B grubu) kaç bağışçı vardır?", "How many donors carry exactly one antigen (group A or B)?", "Wie viele Spender tragen genau ein Antigen (Gruppe A oder B)?"),
      L3("Yalnız A: {=p-k}, yalnız B: {=q-k}; toplam {=p+q-2*k}.", "Only A: {=p-k}, only B: {=q-k}; total {=p+q-2*k}.", "Nur A: {=p-k}, nur B: {=q-k}; zusammen {=p+q-2*k}.")),
    num(2, "(q - k) + (N - p - q + k)", L3("B grubu bir hasta yalnız B grubundan ve 0 grubundan kan alabilir. Bu hastaya kan verebilecek kaç bağışçı vardır? (Rh dikkate alınmayacaktır.)", "A patient of group B can receive blood only from groups B and 0. How many donors can give blood to this patient? (Ignore Rh.)", "Ein Patient der Gruppe B kann nur Blut der Gruppen B und 0 erhalten. Wie viele Spender kommen infrage? (Rh bleibt außer Acht.)"),
      L3("B grubu {=q-k}, 0 grubu {=N-p-q+k}; toplam {=N-p}.", "Group B {=q-k}, group 0 {=N-p-q+k}; total {=N-p}.", "Gruppe B {=q-k}, Gruppe 0 {=N-p-q+k}; zusammen {=N-p}.")),
    metin(["Bir hasta, kanında kendi kanında bulunmayan bir antijen taşıyan bağışçıdan kan alamaz. AB grubu bir hastanın bu bağışçıların tamamından kan alabilmesinin nedenini küme diliyle açıklayınız.", "A patient cannot receive blood carrying an antigen absent from their own blood. Using set language, explain why a patient of group AB can receive from all of these donors.", "Ein Patient darf kein Blut erhalten, das ein Antigen enthält, das sein eigenes Blut nicht hat. Erkläre in der Mengensprache, warum ein AB-Patient von allen Spendern Blut erhalten kann."],
      ["AB grubu hastanın antijen kümesinde A ve B vardır. Her bağışçının antijen kümesi (boş küme, yalnız A, yalnız B ya da ikisi) bu kümenin alt kümesidir. Bu yüzden hiçbir bağışçı hastada olmayan bir antijen getirmez.", "The antigen set of an AB patient contains A and B. Every donor's antigen set (the empty set, only A, only B or both) is a subset of it, so no donor brings an antigen the patient does not have.", "Die Antigenmenge eines AB-Patienten enthält A und B. Die Antigenmenge jedes Spenders (leere Menge, nur A, nur B oder beide) ist eine Teilmenge davon, also bringt kein Spender ein fremdes Antigen mit."],
      [["Hastanın antijen kümesinde A ve B olduğunu yazar.", "Writes that the patient's antigen set contains A and B.", "Schreibt, dass die Antigenmenge des Patienten A und B enthält."], ["Her bağışçı kümesinin alt küme olduğunu belirtir.", "States that every donor set is a subset.", "Nennt jede Spendermenge als Teilmenge."]]),
  ];
  const kanFig = (v, f) => venn2(f, { ad: [L(f, "A antijeni: ", "A antigen: ", "A-Antigen: ") + f.n(v.p), L(f, "B antijeni: ", "B antigen: ", "B-Antigen: ") + f.n(v.q)], ab: f.n(v.k), a: "?", b: "?", evren: "s(E) = " + f.n(v.N), dis: "?" });

  // k4: dil kursu, en az / en çok
  const dilVars = { N: { min: 30, max: 40 }, A: { min: 18, max: 27 }, B: { min: 16, max: 26 }, h: { min: 1, max: 6 } };
  const dilParts = [
    num(2, "A + B - N", L3("İki dili birden alan öğrenci sayısı en az kaç olabilir?", "What is the least possible number of students taking both languages?", "Wie viele Schüler belegen mindestens beide Sprachen?"),
      L3("En az değer herkes en az bir dil alırken olur: {A} + {B} − {N} = {=A+B-N}.", "The minimum occurs when everyone takes a language: {A} + {B} − {N} = {=A+B-N}.", "Das Minimum tritt ein, wenn jeder eine Sprache belegt: {A} + {B} − {N} = {=A+B-N}.")),
    num(2, "min(A, B)", L3("İki dili birden alan öğrenci sayısı en çok kaç olabilir?", "What is the greatest possible number of students taking both languages?", "Wie viele Schüler belegen höchstens beide Sprachen?"),
      L3("En çok değer küçük küme büyüğün içindeyken olur: {=min(A,B)}.", "The maximum occurs when the smaller set lies inside the larger: {=min(A,B)}.", "Das Maximum tritt ein, wenn die kleinere Menge in der größeren liegt: {=min(A,B)}.")),
    num(2, "N - max(A, B)", L3("Hiçbir dil almayan öğrenci sayısı en çok kaç olabilir?", "What is the greatest possible number of students taking neither language?", "Wie viele Schüler belegen höchstens keine der Sprachen?"),
      L3("Birleşim en az {=max(A,B)} olabilir: {N} − {=max(A,B)} = {=N-max(A,B)}.", "The union is at least {=max(A,B)}: {N} − {=max(A,B)} = {=N-max(A,B)}.", "Die Vereinigung hat mindestens {=max(A,B)} Elemente: {N} − {=max(A,B)} = {=N-max(A,B)}."), { partial: kismi("Birleşimin en küçük değerini bulur.", "Finds the minimum size of the union.", "Bestimmt die Mindestgröße der Vereinigung.") }),
    num(2, "A + B - (N - h)", L3("Hiç dil almayan tam {h} öğrenci olduğu öğrenilirse iki dili birden alan kaç öğrenci vardır?", "If exactly {h} students take neither language, how many take both?", "Wie viele belegen beide Sprachen, wenn genau {h} Schüler keine belegen?"),
      L3("s(A ∪ B) = {N} − {h} = {=N-h}; {A} + {B} − {=N-h} = {=A+B-N+h}.", "s(A ∪ B) = {N} − {h} = {=N-h}; {A} + {B} − {=N-h} = {=A+B-N+h}.", "s(A ∪ B) = {N} − {h} = {=N-h}; {A} + {B} − {=N-h} = {=A+B-N+h}.")),
    metin(["İki dili birden alanların sayısı neden sıfır olamaz? Açıklayınız.", "Why can the number of students taking both languages not be zero? Explain.", "Warum kann die Anzahl der Schüler mit beiden Sprachen nicht null sein? Erkläre."],
      ["Kesişim boş olsaydı s(A ∪ B) = {A} + {B} = {=A+B} olurdu. Bu sayı sınıftaki {N} öğrenciden büyüktür; birleşim sınıfı geçemeyeceği için en az {=A+B-N} öğrenci iki dili de almalıdır.", "If the overlap were empty, s(A ∪ B) = {A} + {B} = {=A+B}. That exceeds the {N} students of the class, and the union cannot exceed the class, so at least {=A+B-N} students take both.", "Wäre die Schnittmenge leer, so wäre s(A ∪ B) = {A} + {B} = {=A+B}. Das übersteigt die {N} Schüler; da die Vereinigung die Klasse nicht übersteigen kann, belegen mindestens {=A+B-N} beide."],
      [["Ayrık olsaydı birleşimin {=A+B} olacağını yazar.", "Writes that disjoint sets would give a union of {=A+B}.", "Schreibt, dass disjunkte Mengen {=A+B} ergäben."], ["Bunun sınıf mevcudunu aştığını belirterek sonuca varır.", "Concludes that this exceeds the class size.", "Folgert, dass dies die Klassengröße übersteigt."]]),
  ];
  const dilFig = (v, f) => venn2(f, { ad: [L(f, "Almanca: ", "German: ", "Deutsch: ") + f.n(v.A), L(f, "İspanyolca: ", "Spanish: ", "Spanisch: ") + f.n(v.B)], ab: "?", evren: "s(E) = " + f.n(v.N), alt: L(f, "Sınıf mevcudu = evrensel küme", "The class is the universal set", "Die Klasse ist die Grundmenge") });

  // k5: sipariş verisi (iki yönlü tablo)
  const sipVars = { i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, T: "pick(i, 20, 25, 40, 50)", pct: "pick(j, 20, 40, 60, 80)", k: "T * pct / 100", od: { min: 8, max: 24 }, yok: { min: 6, max: 30 }, I: "k + od", N: "T + od + yok", m: { min: 4, max: 9 } };
  const sipParts = [
    num(2, "I - k", L3("İçecek isteyen fakat tatlı istemeyen kaç sipariş vardır?", "How many orders include a drink but no dessert?", "Wie viele Bestellungen haben ein Getränk, aber kein Dessert?"),
      L3("{I} − {k} = {od}.", "{I} − {k} = {od}.", "{I} − {k} = {od}.")),
    num(2, "N - (I + T - k)", L3("Ne içecek ne de tatlı içeren kaç sipariş vardır?", "How many orders include neither a drink nor a dessert?", "Wie viele Bestellungen haben weder Getränk noch Dessert?"),
      L3("s(İ ∪ T) = {I} + {T} − {k} = {=I+T-k}; {N} − {=I+T-k} = {yok}.", "s(D ∪ S) = {I} + {T} − {k} = {=I+T-k}; {N} − {=I+T-k} = {yok}.", "s(G ∪ D) = {I} + {T} − {k} = {=I+T-k}; {N} − {=I+T-k} = {yok}."), { partial: kismi("En az birini içeren sipariş sayısını bulur.", "Finds the number with at least one item.", "Bestimmt die Anzahl mit mindestens einem Artikel.") }),
    num(2, "100 * k / T", L3("Tatlı içeren siparişlerin yüzde kaçında içecek de vardır?", "What percentage of the dessert orders also include a drink?", "Wie viel Prozent der Dessert-Bestellungen enthalten auch ein Getränk?"),
      L3("{k} / {T} = %{=100*k/T}.", "{k} / {T} = {=100*k/T} %.", "{k} / {T} = {=100*k/T} %.")),
    num(2, "I + T - k + m", L3("Sonradan hem içecek hem tatlı içeren {m} sipariş daha gelirse en az birini içeren sipariş sayısı kaç olur?", "If {m} more orders arrive, each with both a drink and a dessert, how many orders include at least one of the two?", "Kommen {m} weitere Bestellungen mit Getränk und Dessert hinzu: Wie viele Bestellungen enthalten dann mindestens eines davon?"),
      L3("{=I+T-k} + {m} = {=I+T-k+m}.", "{=I+T-k} + {m} = {=I+T-k+m}.", "{=I+T-k} + {m} = {=I+T-k+m}.")),
    metin(["İçecek ve tatlı içeren siparişlerin toplamı neden {I} + {T} olarak hesaplanamaz? Küme işlemleriyle açıklayınız.", "Why can the number of orders with a drink or a dessert not be computed as {I} + {T}? Explain with set operations.", "Warum darf man die Bestellungen mit Getränk oder Dessert nicht als {I} + {T} berechnen? Erkläre mit Mengenoperationen."],
      ["Her iki ürünü içeren {k} sipariş, içecek kümesinde de tatlı kümesinde de yer alır. {I} + {T} toplamında bu siparişler iki kez sayılır; doğru hesap s(İ ∪ T) = s(İ) + s(T) − s(İ ∩ T) = {=I+T-k} olur.", "The {k} orders containing both belong to the drink set and to the dessert set. {I} + {T} counts them twice; the correct count is s(D ∪ S) = s(D) + s(S) − s(D ∩ S) = {=I+T-k}.", "Die {k} Bestellungen mit beidem liegen in beiden Mengen. {I} + {T} zählt sie doppelt; richtig ist s(G ∪ D) = s(G) + s(D) − s(G ∩ D) = {=I+T-k}."],
      [["Ortak siparişlerin iki kez sayıldığını belirtir.", "States that common orders are counted twice.", "Nennt die doppelte Zählung."], ["Birleşim formülünü doğru kullanır.", "Uses the union formula correctly.", "Verwendet die Vereinigungsformel richtig."]]),
  ];
  const sipFig = (v, f) => {
    const s = f.svg(320, 128);
    s.add(f.table(10, 8, [88, 82, 72, 58], 28, [
      ["", L(f, "Tatlı var", "Dessert", "Dessert"), L(f, "Tatlı yok", "No dessert", "Ohne"), L(f, "Toplam", "Total", "Summe")],
      [L(f, "İçecek var", "Drink", "Getränk"), f.n(v.k), "?", f.n(v.I)],
      [L(f, "İçecek yok", "No drink", "Ohne"), "", "?", ""],
      [L(f, "Toplam", "Total", "Summe"), f.n(v.T), "", f.n(v.N)],
    ]));
    return s;
  };

  QB.add({
    id: "yazili-mat-9-kume-anket", subject: "matematik", type: "yazili", grade: 9, level: 2, topic: "mat-kumeler",
    skills: ["model", "hesap", "gerekce"],
    parts: sporParts,
    scenarios: [
      { vars: sporVars, parts: sporParts, figure: sporFig,
        text: giris("{N} öğrencinin katıldığı bir ankette {F} öğrenci futbolu, {V} öğrenci voleybolu sevdiğini belirtmiş; {n} öğrenci ise ikisini de sevmediğini söylemiştir.",
          "In a survey of {N} students, {F} say they like football and {V} say they like volleyball; {n} say they like neither.",
          "In einer Umfrage unter {N} Schülern geben {F} an, Fußball zu mögen, und {V} Volleyball; {n} mögen keines von beiden.") },
      { vars: kulupVars, parts: kulupParts, figure: kulupFig,
        text: giris("{N} kişilik bir sınıfta öğrencilerin A, B ve C kulüplerine üyelikleri Venn şemasında verilmiştir. Kümelerin dışındaki bölge boş bırakılmıştır.",
          "In a class of {N} students the membership of clubs A, B and C is shown in the Venn diagram. The region outside the sets has been left empty.",
          "In einer Klasse mit {N} Schülern ist die Mitgliedschaft in den Klubs A, B und C im Venn-Diagramm dargestellt. Das Gebiet außerhalb der Mengen ist leer gelassen.") },
      { vars: kanVars, parts: kanParts, figure: kanFig,
        text: giris("Bir kan merkezinde {N} bağışçının kanı incelenmiş; {p} bağışçıda A antijeni, {q} bağışçıda B antijeni, {k} bağışçıda ise iki antijen birden bulunmuştur.",
          "A blood centre examined {N} donors: {p} carry the A antigen, {q} carry the B antigen and {k} carry both.",
          "Ein Blutspendedienst untersuchte {N} Spender: {p} haben das A-Antigen, {q} das B-Antigen und {k} beide.") },
      { vars: dilVars, where: ["A != B", "A + B > N + 2", "h < N - max(A, B)"], parts: dilParts, figure: dilFig,
        text: giris("{N} öğrencilik bir okul sınıfında {A} öğrenci Almanca, {B} öğrenci İspanyolca dersi almaktadır. İki dili birden alanların sayısı bilinmemektedir.",
          "In a school class of {N} students, {A} take German and {B} take Spanish. The number taking both is unknown.",
          "In einer Klasse mit {N} Schülern belegen {A} Deutsch und {B} Spanisch. Wie viele beide belegen, ist unbekannt.") },
      { vars: sipVars, parts: sipParts, figure: sipFig,
        text: giris("Bir kafede bir günde {N} sipariş alınmıştır. Bunların {I} tanesinde içecek, {T} tanesinde tatlı, {k} tanesinde hem içecek hem tatlı vardır (tablo).",
          "A café received {N} orders in one day. {I} of them include a drink, {T} include a dessert and {k} include both (table).",
          "Ein Café erhielt an einem Tag {N} Bestellungen. {I} enthalten ein Getränk, {T} ein Dessert und {k} beides (Tabelle).") },
    ],
  });
})();
