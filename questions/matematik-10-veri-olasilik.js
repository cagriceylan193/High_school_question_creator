// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Kümeler, MAT.10 Veri ve olasılık): nokta grafiği, çarkıfelek olasılığı ve üç
// kümeli Venn şeması (şekilli) (#257). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te (nokta grafiği
// ve çarkıfelek 10, Venn 9). Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-veri-olasilik.js veriyi tek tek
// değerlere açıp sayarak, çarkın dilimlerini derece derece tarayarak ve Venn bölgelerini elemanlara açıp küme işlemleriyle
// sayarak yeniden hesaplar.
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
  const SAY = (v) => [1, 2, 3, 4, 5].map((i) => (v.j === i ? 5 : v["r" + i]));
  const nokta = (f, v, o = {}) => {
    const s = f.svg(320, 214), x0 = 40, y0 = 160, g = 56, c = SAY(v);
    s.add(f.line(x0 - 20, y0, x0 + 4 * g + 20, y0, "ln"));
    c.forEach((n, i) => {
      s.add(f.line(x0 + i * g, y0 - 4, x0 + i * g, y0 + 4), f.text(x0 + i * g, y0 + 18, f.n(v.s + i * v.h), { size: 12 }));
      for (let k = 0; k < n; k++) s.add(f.circle(x0 + i * g, y0 - 14 - k * 22, 8, o.vurgu && o.vurgu(i) ? "liq2" : "liq"), f.circle(x0 + i * g, y0 - 14 - k * 22, 8, "thin"));
    });
    if (o.alt) s.add(f.text(x0 + 2 * g, y0 + 36, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // çarkıfelek: dilim açıları ve adları
  const cark = (f, acilar, adlar, o = {}) => {
    const N = { _O: [0, 0], _s1: [-1.35, 0], _s2: [1.35, 0] }, dil = [], ken = [], yazi = [];
    let a = 90; const cls = ["liq", "liq2", "liq3", "obj"];
    acilar.forEach((q, i) => {
      const b = a - q, orta = ((a + b) / 2) * (Math.PI / 180);
      dil.push({ m: "_O", r: 1, a1: b, a2: a, cls: o.vurgu ? (o.vurgu(i) ? "liq2" : "obj") : cls[i % 4] });
      N["_r" + i] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]; ken.push(["_O", "_r" + i]);
      yazi.push({ p: [0.62 * Math.cos(orta), 0.62 * Math.sin(orta)], et: adlar[i] });
      if (o.derece) yazi.push({ p: [1.22 * Math.cos(orta), 1.18 * Math.sin(orta)], et: f.n(q) + "°" });
      a = b;
    });
    N._ok = [0, 1.22]; N._ok2 = [0, 0.98];
    return f.geoSahne({ noktalar: N, dilimler: dil, cemberler: [{ m: "_O", r: 1 }], kenarlar: [...ken, ["_ok", "_ok2"]], isaret: ["_O"], yazi, w: 260, h: 230 });
  };
  // üç kümeli Venn
  const VB = [[-0.95, 0.55], [0.95, 0.55], [0, -0.95], [0, 0.75], [-0.55, -0.25], [0.55, -0.25], [0, 0.1]];
  const venn = (f, v, o = {}) => {
    const r = [v.r1, v.r2, v.r3, v.r4, v.r5, v.r6, v.r7];
    const yazi = r.map((n, i) => ({ p: VB[i], et: o.gizle && o.gizle.includes(i) ? "?" : f.n(n) }));
    yazi.push({ p: [-1.55, 1.45], et: "A" }, { p: [1.55, 1.45], et: "B" }, { p: [1.25, -1.6], et: "C" });
    if (o.dis != null) yazi.push({ p: [1.9, -1.65], et: f.n(o.dis) }, { p: [-2.05, 1.65], et: "E" });
    return f.geoSahne({ noktalar: { _a: [-0.6, 0.35], _b: [0.6, 0.35], _c: [0, -0.6], _k1: [-2.3, -2], _k2: [2.3, 1.9], _k3: [-2.3, 1.9], _k4: [2.3, -2] }, kenarlar: o.dis != null ? [["_k1", "_k4"], ["_k4", "_k2"], ["_k2", "_k3"], ["_k3", "_k1"]] : [], cemberler: [{ m: "_a", r: 1.05 }, { m: "_b", r: 1.05 }, { m: "_c", r: 1.05 }], dolgu: o.dolgu, yazi, w: 280, h: 240 });
  };

  const SEKIL = {
    "mat-10-nokta-grafigi": [
      (v, f) => nokta(f, v, { alt: f.t({ tr: "Okunan kitap sayısı", en: "Books read", de: "Gelesene Bücher" }) }),
      (v, f) => nokta(f, v, { alt: f.t({ tr: "Günlük kayıp eşya", en: "Lost items per day", de: "Fundsachen pro Tag" }) }),
      (v, f) => nokta(f, v, { alt: f.t({ tr: "Ayakkabı numarası farkı", en: "Shoe size difference", de: "Schuhgrößen-Differenz" }) }),
      (v, f) => nokta(f, v, { alt: f.t({ tr: "Test puanı", en: "Test score", de: "Testpunkte" }) }),
      (v, f) => nokta(f, v, { alt: f.t({ tr: "Kardeş sayısı", en: "Number of siblings", de: "Anzahl der Geschwister" }) }),
    ],
    "mat-10-carkifelek": [
      (v, f) => cark(f, [v.a1, v.a2, v.a3, 360 - v.a1 - v.a2 - v.a3], ["A", "B", "C", "D"], { derece: true }),
      (v, f) => cark(f, [v.a1, v.a2, v.a3, 360 - v.a1 - v.a2 - v.a3], ["A", "B", "C", "D"], { derece: true, vurgu: (i) => i > 0 }),
      (v, f) => cark(f, [v.a1, 360 - v.a1], ["A", "B"], { derece: true }),
      (v, f) => cark(f, [v.a1, v.a2, v.a3, 360 - v.a1 - v.a2 - v.a3], ["1", "2", "3", "4"], { derece: true }),
      (v, f) => cark(f, Array.from({ length: v.n }, () => 360 / v.n), Array.from({ length: v.n }, (_, i) => String(i + 1)), { vurgu: (i) => (i + 1) % v.k === 0 }),
    ],
    "mat-9-venn-uc": [
      (v, f) => venn(f, v, {}),
      (v, f) => venn(f, v, { dis: v.r8 }),
      (v, f) => venn(f, v, { gizle: [3] }),
      (v, f) => venn(f, v, { gizle: [6] }),
      (v, f) => venn(f, v, { dis: v.r8, gizle: [0] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Nokta grafiği ----------
  const NG = { s: { min: 0, max: 6 }, h: { min: 1, max: 3 }, j: { min: 1, max: 5 }, r1: { min: 1, max: 4 }, r2: { min: 1, max: 4 }, r3: { min: 1, max: 4 }, r4: { min: 1, max: 4 }, r5: { min: 1, max: 4 } };
  const C = (i) => `if(j == ${i}, 5, r${i})`;
  const TOP = `(${C(1)} + ${C(2)} + ${C(3)} + ${C(4)} + ${C(5)})`;
  add({
    id: "mat-10-nokta-grafigi", topic: "mat-veri", level: 1,
    ...K({ ...NG, x: TOP, d1: TOP + " - 1", d2: TOP + " + 1", d3: "5", d4: TOP + " + 5" }, [TOP + " != 5", TOP + " - 1 != 5"],
      T("Bir sınıftaki öğrencilerin geçen ay okudukları kitap sayıları şekildeki nokta grafiğinde gösterilmiştir; her nokta bir öğrencidir. Sınıfta kaç öğrenci vardır?",
        "The dot plot shows how many books the students of a class read last month; each dot is one student. How many students are in the class?",
        "Das Punktdiagramm zeigt, wie viele Bücher die Lernenden einer Klasse letzten Monat gelesen haben; jeder Punkt ist eine Person. Wie viele Lernende sind in der Klasse?"),
      S(["Her sütundaki nokta sayıları: {=" + C(1) + "}, {=" + C(2) + "}, {=" + C(3) + "}, {=" + C(4) + "}, {=" + C(5) + "}.", "Toplam {x} öğrenci."],
        ["Dots per column: {=" + C(1) + "}, {=" + C(2) + "}, {=" + C(3) + "}, {=" + C(4) + "}, {=" + C(5) + "}.", "Total {x} students."],
        ["Punkte je Spalte: {=" + C(1) + "}, {=" + C(2) + "}, {=" + C(3) + "}, {=" + C(4) + "}, {=" + C(5) + "}.", "Insgesamt {x} Lernende."])),
    // Kurgular: veri sayısı, tepe değer, açıklık, bir değerden büyük olanlar, aritmetik ortalama
    scenarios: [
      {},
      K({ ...NG, x: "s + (j - 1) * h", d1: "5", d2: "s + j * h", d3: "s + 2 * h", d4: "s + 4 * h + 1" }, ["x != s + 2 * h", "s + (j - 1) * h != 5"],
        T("Bir okulda bir süre boyunca her gün bulunan kayıp eşya sayısı nokta grafiğinde gösterilmiştir. Verilerin tepe değeri (mod) kaçtır?",
          "The dot plot shows the number of lost items found each day at a school. What is the mode of the data?",
          "Das Punktdiagramm zeigt, wie viele Fundsachen an einer Schule täglich gefunden wurden. Welcher Wert ist der Modus?"),
        S(["Tepe değer en çok tekrar eden değerdir.", "En yüksek sütun 5 noktalıdır ve {x} değerindedir."],
          ["The mode is the value that occurs most often.", "The tallest column has 5 dots, at the value {x}."],
          ["Der Modus ist der häufigste Wert.", "Die höchste Säule hat 5 Punkte, beim Wert {x}."])),
      K({ ...NG, x: "4 * h", d1: "4", d2: "5 * h", d3: "s + 4 * h", d4: "4 * h + 1" }, ["h != 1", "s != 0"],
        T("Nokta grafiğinde bir sınıftaki öğrenci çiftlerinin ayakkabı numarası farkları gösterilmiştir. Verilerin açıklığı (en büyük − en küçük) kaçtır?",
          "The dot plot shows differences in shoe size between pairs of students. What is the range of the data (largest − smallest)?",
          "Das Punktdiagramm zeigt Schuhgrößen-Differenzen von Schülerpaaren. Wie groß ist die Spannweite (größter − kleinster Wert)?"),
        S(["En küçük değer {s}, en büyük değer {=s+4*h}.", "Açıklık = {=s+4*h} − {s} = {x}."],
          ["Smallest value {s}, largest {=s+4*h}.", "Range = {=s+4*h} − {s} = {x}."],
          ["Kleinster Wert {s}, größter {=s+4*h}.", "Spannweite = {=s+4*h} − {s} = {x}."])),
      K({ ...NG, x: C(4) + " + " + C(5), d1: C(5), d2: C(3) + " + " + C(4) + " + " + C(5), d3: TOP, d4: C(4) + " + " + C(5) + " + 1" }, [],
        T("Şekildeki nokta grafiğine göre değeri {=s+2*h} değerinden büyük olan kaç veri vardır?",
          "According to the dot plot, how many data values are greater than {=s+2*h}?",
          "Wie viele Werte sind laut Punktdiagramm größer als {=s+2*h}?"),
        S(["{=s+2*h} sayısından büyük değerler {=s+3*h} ve {=s+4*h}.", "Noktalar: {=" + C(4) + "} + {=" + C(5) + "} = {x}."],
          ["The values greater than {=s+2*h} are {=s+3*h} and {=s+4*h}.", "Dots: {=" + C(4) + "} + {=" + C(5) + "} = {x}."],
          ["Größer als {=s+2*h} sind {=s+3*h} und {=s+4*h}.", "Punkte: {=" + C(4) + "} + {=" + C(5) + "} = {x}."])),
      K({ ...NG, top: TOP, tp: `(${C(1)} * s + ${C(2)} * (s + h) + ${C(3)} * (s + 2 * h) + ${C(4)} * (s + 3 * h) + ${C(5)} * (s + 4 * h))`, x: "tp / top", d1: "tp / 5", d2: "tp / (top + 1)", d3: "s + 2 * h", d4: "tp / top + 1" }, ["d3 != x"],
        T("Nokta grafiğinde bir sınıftaki öğrencilerin kardeş sayıları gösterilmiştir. Kardeş sayılarının aritmetik ortalaması kaçtır?",
          "The dot plot shows the number of siblings of the students of a class. What is the mean number of siblings?",
          "Das Punktdiagramm zeigt die Anzahl der Geschwister der Lernenden einer Klasse. Wie groß ist der Mittelwert?"),
        S(["Toplam = Σ (değer · nokta sayısı) = {tp}; öğrenci sayısı {top}.", "Ortalama = {tp}/{top} = {=x:k}."],
          ["Sum = Σ (value · number of dots) = {tp}; number of students {top}.", "Mean = {tp}/{top} = {=x:k}."],
          ["Summe = Σ (Wert · Anzahl der Punkte) = {tp}; Anzahl {top}.", "Mittelwert = {tp}/{top} = {=x:k}."]), { kesir: true }),
    ],
  });

  // ---------- 2) Çarkıfelek ----------
  const CK = { u1: { min: 2, max: 5 }, u2: { min: 2, max: 4 }, u3: { min: 1, max: 3 }, a1: "30 * u1", a2: "30 * u2", a3: "30 * u3" };
  const CW = ["a1 + a2 + a3 <= 330", "a1 != a2", "a1 != a3"];
  add({
    id: "mat-10-carkifelek", topic: "mat-olasilik", grade: 10, level: 1, kesir: true,
    ...K({ ...CK, x: "a1 / 360", d1: "a2 / 360", d2: "1 / 4", d3: "a1 / 100", d4: "(360 - a1) / 360" }, [...CW, "a1 != 90", "a1 != 180"],
      T("Şekildeki çarkıfelek çevrildiğinde ok, dilimlerden birinde durur; dilimlerin merkez açıları şekilde yazılıdır. Okun A diliminde durma olasılığı kaçtır?",
        "When the spinner is spun, the arrow stops on one of the sectors; the central angles are shown. What is the probability that it stops on A?",
        "Beim Drehen des Glücksrads bleibt der Pfeil auf einem Sektor stehen; die Mittelpunktswinkel sind angegeben. Wie groß ist die Wahrscheinlichkeit, dass er auf A stehen bleibt?"),
      S(["Olasılık, dilimin açısının 360°'ye oranıdır.", "P(A) = {a1}/360 = {=x:k}."],
        ["The probability is the sector's angle divided by 360°.", "P(A) = {a1}/360 = {=x:k}."],
        ["Die Wahrscheinlichkeit ist der Sektorwinkel geteilt durch 360°.", "P(A) = {a1}/360 = {=x:k}."])),
    // Kurgular: bir dilim, tümleyen, iki çevirmede aynı dilim, çift sayılı dilimler, eş dilimlerde katlar
    scenarios: [
      {},
      K({ ...CK, x: "(360 - a1) / 360", d1: "a1 / 360", d2: "(a2 + a3) / 360", d3: "3 / 4", d4: "(360 - a1) / 300" }, [...CW, "a1 != 90", "a1 != 180"],
        T("Şekildeki çarkıfelek bir kez çevriliyor. Okun A dışındaki (boyalı) dilimlerden birinde durma olasılığı kaçtır?",
          "The spinner is spun once. What is the probability that the arrow stops on one of the shaded sectors other than A?",
          "Das Glücksrad wird einmal gedreht. Wie groß ist die Wahrscheinlichkeit, dass der Pfeil auf einem der schraffierten Sektoren außer A stehen bleibt?"),
        S(["Tümleyen olay: P(A değil) = 1 − P(A).", "1 − {a1}/360 = {=x:k}."],
          ["Complementary event: P(not A) = 1 − P(A).", "1 − {a1}/360 = {=x:k}."],
          ["Gegenereignis: P(nicht A) = 1 − P(A).", "1 − {a1}/360 = {=x:k}."])),
      K({ u1: { min: 1, max: 5 }, a1: "30 * u1", x: "(a1 / 360) * (a1 / 360)", d1: "a1 / 360", d2: "2 * a1 / 360", d3: "(a1 / 360) * ((360 - a1) / 360)", d4: "(a1 / 360) / 2" }, ["a1 != 180"],
        T("Şekildeki çarkıfelek art arda iki kez çevriliyor. Okun iki seferde de A diliminde durma olasılığı kaçtır?",
          "The spinner is spun twice. What is the probability that the arrow stops on A both times?",
          "Das Glücksrad wird zweimal gedreht. Wie groß ist die Wahrscheinlichkeit, dass der Pfeil beide Male auf A stehen bleibt?"),
        S(["Çevirmeler bağımsızdır; olasılıklar çarpılır.", "P = ({a1}/360) · ({a1}/360) = {=x:k}."],
          ["The spins are independent; multiply the probabilities.", "P = ({a1}/360) · ({a1}/360) = {=x:k}."],
          ["Die Drehungen sind unabhängig; die Wahrscheinlichkeiten werden multipliziert.", "P = ({a1}/360) · ({a1}/360) = {=x:k}."])),
      K({ ...CK, x: "(a2 + 360 - a1 - a2 - a3) / 360", d1: "(a1 + a3) / 360", d2: "1 / 2", d3: "a2 / 360", d4: "(360 - a2) / 360" }, [...CW, "a1 + a3 != 180"],
        T("Şekildeki çarkıfeleğin dilimleri 1, 2, 3 ve 4 ile numaralandırılmıştır. Ok çift numaralı bir dilimde durma olasılığı kaçtır?",
          "The sectors of the spinner are numbered 1, 2, 3 and 4. What is the probability that the arrow stops on an even number?",
          "Die Sektoren des Glücksrads sind mit 1, 2, 3 und 4 nummeriert. Wie groß ist die Wahrscheinlichkeit, dass der Pfeil auf einer geraden Zahl stehen bleibt?"),
        S(["Çift numaralı dilimler 2 ({a2}°) ve 4 ({=360-a1-a2-a3}°).", "P = ({a2} + {=360-a1-a2-a3})/360 = {=x:k}."],
          ["The even sectors are 2 ({a2}°) and 4 ({=360-a1-a2-a3}°).", "P = ({a2} + {=360-a1-a2-a3})/360 = {=x:k}."],
          ["Die geraden Sektoren sind 2 ({a2}°) und 4 ({=360-a1-a2-a3}°).", "P = ({a2} + {=360-a1-a2-a3})/360 = {=x:k}."])),
      K({ n: { min: 6, max: 12 }, k: { min: 2, max: 4 }, x: "floor(n / k) / n", d1: "1 / k", d2: "floor(n / k) / (n - 1)", d3: "(n - floor(n / k)) / n", d4: "k / n" }, ["n % k != 0"],
        T("Şekildeki çarkıfelek {n} eş dilime ayrılmış ve dilimler 1, 2, ..., {n} biçiminde numaralandırılmıştır. Okun {k} sayısının bir katında durma olasılığı kaçtır?",
          "The spinner has {n} equal sectors numbered 1 to {n}. What is the probability that the arrow stops on a multiple of {k}?",
          "Das Glücksrad hat {n} gleiche Sektoren mit den Nummern 1 bis {n}. Wie groß ist die Wahrscheinlichkeit, dass der Pfeil auf einem Vielfachen von {k} stehen bleibt?"),
        S(["1, 2, ..., {n} arasında {k} sayısının katları: {=floor(n/k)} tane (boyalı).", "Dilimler eş: P = {=floor(n/k)}/{n} = {=x:k}."],
          ["Multiples of {k} from 1 to {n}: {=floor(n/k)} (shaded).", "Equal sectors: P = {=floor(n/k)}/{n} = {=x:k}."],
          ["Vielfache von {k} von 1 bis {n}: {=floor(n/k)} (schraffiert).", "Gleiche Sektoren: P = {=floor(n/k)}/{n} = {=x:k}."])),
    ],
  });

  // ---------- 3) Üç kümeli Venn ----------
  const VN = { r1: { min: 1, max: 9 }, r2: { min: 1, max: 9 }, r3: { min: 1, max: 9 }, r4: { min: 1, max: 6 }, r5: { min: 1, max: 6 }, r6: { min: 1, max: 6 }, r7: { min: 1, max: 5 }, r8: { min: 1, max: 9 } };
  add({
    id: "mat-9-venn-uc", topic: "mat-kumeler", level: 2,
    ...K({ ...VN, x: "r1 + r4 + r5 + r7", d1: "r1", d2: "r1 + r4 + r5", d3: "r1 + r4 + r5 + r6 + r7", d4: "r1 + r2 + r4 + r7" }, [],
      T("Şekildeki Venn şemasında A, B ve C kümelerinin bölgelerindeki eleman sayıları verilmiştir. s(A) kaçtır?",
        "The Venn diagram shows the number of elements in each region of the sets A, B and C. What is n(A)?",
        "Das Venn-Diagramm zeigt die Anzahl der Elemente in jedem Bereich der Mengen A, B und C. Wie groß ist |A|?"),
      S(["A kümesi dört bölgeden oluşur: yalnız A, A∩B (yalnız), A∩C (yalnız) ve A∩B∩C.", "s(A) = {r1} + {r4} + {r5} + {r7} = {x}."],
        ["A consists of four regions: only A, A∩B only, A∩C only and A∩B∩C.", "n(A) = {r1} + {r4} + {r5} + {r7} = {x}."],
        ["A besteht aus vier Bereichen: nur A, nur A∩B, nur A∩C und A∩B∩C.", "|A| = {r1} + {r4} + {r5} + {r7} = {x}."])),
    // Kurgular: bir kümenin eleman sayısı, birleşim, kesişimden eksik bölge, ortak bölgeyi bulma, tümleyen
    scenarios: [
      {},
      K({ ...VN, x: "r1 + r2 + r3 + r4 + r5 + r6 + r7", d1: "x + r8", d2: "x - r7", d3: "r1 + r2 + r3", d4: "x + r7" }, [],
        T("Şekildeki Venn şemasında A, B, C kümeleri ve evrensel kümede bu kümelerin dışında kalan {r8} eleman gösterilmiştir. s(A ∪ B ∪ C) kaçtır?",
          "The Venn diagram shows the sets A, B, C and {r8} elements of the universal set outside them. What is n(A ∪ B ∪ C)?",
          "Das Venn-Diagramm zeigt die Mengen A, B, C und {r8} Elemente der Grundmenge außerhalb davon. Wie groß ist |A ∪ B ∪ C|?"),
        S(["Birleşim, üç dairenin içindeki yedi bölgenin toplamıdır; dışarıdaki {r8} eleman sayılmaz.", "s(A ∪ B ∪ C) = {x}."],
          ["The union is the sum of the seven regions inside the circles; the {r8} outside elements do not count.", "n(A ∪ B ∪ C) = {x}."],
          ["Die Vereinigung ist die Summe der sieben Bereiche in den Kreisen; die {r8} Elemente außerhalb zählen nicht.", "|A ∪ B ∪ C| = {x}."])),
      K({ ...VN, AB: "r4 + r7", x: "r4", d1: "AB", d2: "r7", d3: "AB + r7", d4: "r4 + r5" }, ["r4 != r7"],
        T("Şekildeki Venn şemasında soru işaretli bölge yalnız A ve B'de olan elemanları gösterir. s(A ∩ B) = {AB} ise soru işaretli bölgede kaç eleman vardır?",
          "In the Venn diagram, the region marked ? holds the elements in A and B only. If n(A ∩ B) = {AB}, how many elements are in the marked region?",
          "Im Venn-Diagramm enthält der markierte Bereich die Elemente, die nur in A und B liegen. Ist |A ∩ B| = {AB}, wie viele Elemente liegen im markierten Bereich?"),
        S(["A ∩ B iki bölgeden oluşur: yalnız A∩B ve A∩B∩C ({r7}).", "Soru işaretli bölge = {AB} − {r7} = {x}."],
          ["A ∩ B consists of two regions: A∩B only and A∩B∩C ({r7}).", "Marked region = {AB} − {r7} = {x}."],
          ["A ∩ B besteht aus zwei Bereichen: nur A∩B und A∩B∩C ({r7}).", "Markierter Bereich = {AB} − {r7} = {x}."])),
      K({ ...VN, top: "r1 + r2 + r3 + r4 + r5 + r6 + r7", x: "r7", d1: "r7 + 1", d2: "r4 + r7", d3: "r4 + r5 + r6", d4: "top - r7" }, ["r7 != r4 + r5 + r6", "r7 + 1 != r4 + r7"],
        T("Şekildeki Venn şemasında ortadaki bölge silinmiştir. s(A ∪ B ∪ C) = {top} ise A ∩ B ∩ C kümesinin eleman sayısı kaçtır?",
          "The middle region of the Venn diagram has been erased. If n(A ∪ B ∪ C) = {top}, how many elements does A ∩ B ∩ C have?",
          "Im Venn-Diagramm wurde der mittlere Bereich gelöscht. Ist |A ∪ B ∪ C| = {top}, wie viele Elemente hat A ∩ B ∩ C?"),
        S(["Görünen altı bölgenin toplamı {=top-r7}.", "s(A ∩ B ∩ C) = {top} − {=top-r7} = {x}."],
          ["The six visible regions add up to {=top-r7}.", "n(A ∩ B ∩ C) = {top} − {=top-r7} = {x}."],
          ["Die sechs sichtbaren Bereiche ergeben zusammen {=top-r7}.", "|A ∩ B ∩ C| = {top} − {=top-r7} = {x}."])),
      K({ ...VN, E: "r1 + r2 + r3 + r4 + r5 + r6 + r7 + r8", x: "r1", d1: "E - r1", d2: "r1 + r8", d3: "r1 + r4 + r5 + r7", d4: "r8" }, ["r1 != r8"],
        T("Şekildeki Venn şemasında evrensel kümenin eleman sayısı {E} olarak verilmiştir ve yalnız A bölgesi silinmiştir. Yalnız A kümesinde bulunan kaç eleman vardır?",
          "In the Venn diagram the universal set has {E} elements and the region 'only A' has been erased. How many elements are in A only?",
          "Im Venn-Diagramm hat die Grundmenge {E} Elemente, und der Bereich 'nur A' wurde gelöscht. Wie viele Elemente liegen nur in A?"),
        S(["Evrensel küme tüm bölgelerin ve dışarıdaki {r8} elemanın toplamıdır.", "Yalnız A = {E} − (diğer bölgeler ve dışarısı) = {x}."],
          ["The universal set is all the regions plus the {r8} elements outside.", "Only A = {E} − (the other regions and the outside) = {x}."],
          ["Die Grundmenge besteht aus allen Bereichen und den {r8} Elementen außerhalb.", "Nur A = {E} − (übrige Bereiche und außerhalb) = {x}."])),
    ],
  });
})();
