// MATEMATİK · 9. sınıf (Maarif MAT.9.6 istatistiksel araştırma: tek nicel değişken, histogram, çeyrekler açıklığı,
// örneklem ve evren; veriler tam sayıdır): histogramdan ortanca ve tepe değer sınıfı, birikimli sıklık ve eksik
// sıklık; nokta grafiği, liste ve sıklık tablosundan çeyrekler açıklığı; örneklemden evrene oranla tahmin (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-histogram-ceyrek-orneklem.js verileri tek tek dizip sıralar,
// ortanca ve çeyrekleri sıralı listeden okur, sınıfları sayarak birikimli sıklığı bulur, tahminleri orantıyla hesaplar.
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
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };
  const histogram = (f, s0, w, fr, o) => {
    const s = f.svg(310, 230), n = fr.length, mx = Math.max(...fr), bw = 230 / n, H = 150, X0 = 48, Y0 = 186, Y = (v) => Y0 - (v / mx) * H;
    s.add(f.line(X0, Y0, X0 + 240, Y0, "ln"), f.line(X0, Y0, X0, Y0 - H - 8, "ln"));
    fr.forEach((v, i) => { s.add(f.rect(X0 + i * bw, Y(v), bw, Y0 - Y(v), o && o.vurgu === i ? "liq2" : "liq"), f.rect(X0 + i * bw, Y(v), bw, Y0 - Y(v), "thin")); if (!(o && o.gizli === i)) s.add(f.text(X0 + i * bw + bw / 2, Y(v) - 6, String(v), { size: 11 })); else s.add(f.text(X0 + i * bw + bw / 2, Y(v) - 6, "a", { size: 12, cls: "b" })); });
    for (let i = 0; i < n; i++) s.add(f.text(X0 + i * bw + bw / 2, Y0 + 14, (s0 + i * w) + "–" + (s0 + (i + 1) * w - 1), { size: 10 }));
    s.add(f.text(X0 - 6, Y0 - H - 24, L(f, "sıklık", "frequency", "Häufigkeit"), { size: 10, cls: "mut", a: "start" }));
    if (o && o.not) s.add(f.text(155, 224, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const noktaGrafik = (f, veri, o) => {
    const a = Math.min(...veri), b = Math.max(...veri), say = {}, s = f.svg(310, 170), X = (v) => 30 + ((v - a) / Math.max(1, b - a)) * 250;
    veri.forEach((v) => { say[v] = (say[v] || 0) + 1; s.add(f.circle(X(v), 122 - 16 * say[v], 6, "liq2"), f.circle(X(v), 122 - 16 * say[v], 6, "thin")); });
    s.add(f.line(20, 130, 290, 130, "ln"));
    for (let v = a; v <= b; v++) s.add(f.line(X(v), 127, X(v), 133, "ln"), f.text(X(v), 146, String(v), { size: 10 }));
    if (o && o.not) s.add(f.text(155, 165, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-histogram-sinif": [
      (v, f) => histogram(f, v.s0, v.w, [v.f1, v.f2, v.f3, v.f4, v.f5], { not: L(f, "puan sınıfları – öğrenci sayısı", "score classes – number of students", "Punkteklassen – Anzahl") }),
      (v, f) => histogram(f, v.s0, v.w, [v.f1, v.f2, v.f3, v.f4, v.f5], { not: L(f, "bekleme süresi (dk) – müşteri sayısı", "waiting time (min) – number of customers", "Wartezeit (min) – Anzahl Kundschaft") }),
      (v, f) => histogram(f, v.s0, v.w, [v.f1, v.f2, v.f3, v.f4, v.f5], { not: L(f, "boy (cm) – fide sayısı", "height (cm) – number of seedlings", "Höhe (cm) – Anzahl Setzlinge") }),
      (v, f) => histogram(f, v.s0, v.w, [v.f1, v.f2, v.f3, v.f4, v.f5], { gizli: 2, not: L(f, "toplam " + v.N + " koşucu", v.N + " runners in total", "insgesamt " + v.N + " Laufende") }),
      (v, f) => histogram(f, v.s0, v.w, [v.f1, v.f2, v.f3, v.f4, v.f5], { not: L(f, "okuma süresi (dk) – gün sayısı", "reading time (min) – number of days", "Lesezeit (min) – Anzahl Tage") }),
    ],
    "mat-9-ceyrek-acikligi": [
      (v, f) => noktaGrafik(f, [v.v1, v.v2, v.v3, v.v4, v.v5, v.v6, v.v7, v.v8, v.v9, v.v10, v.v11], { not: L(f, "11 öğrencinin bulmaca sayısı", "puzzles solved by 11 students", "gelöste Rätsel von 11 Personen") }),
      (v, f) => kutu(f, [[v.v4, v.v1, v.v6, v.v3, v.v7, v.v2, v.v5].join(",  ")], { not: L(f, "7 günlük en yüksek sıcaklıklar (°C)", "highest temperatures on 7 days (°C)", "Höchsttemperaturen an 7 Tagen (°C)") }),
      (v, f) => kutu(f, ["A: " + [v.a1, v.a2, v.a3, v.a4, v.a5, v.a6, v.a7].join(", "), "B: " + [v.b1, v.b2, v.b3, v.b4, v.b5, v.b6, v.b7].join(", ")], { not: L(f, "iki grubun puanları (sıralı)", "scores of two groups (sorted)", "Punkte zweier Gruppen (sortiert)") }),
      (v, f) => kutu(f, [[v.v1, v.v2, v.v3, v.v4, v.v5, v.v6, v.v7].join(",  ") + "  +  " + v.B], { not: L(f, "sıralı 7 veri ve eklenen yeni veri", "7 sorted values and the new value", "7 sortierte Werte und der neue Wert") }),
      (v, f) => noktaGrafik(f, [v.v1, v.v2, v.v3, v.v4, v.v5, v.v6, v.v7, v.v8, v.v9, v.v10, v.v11], { not: L(f, "11 günde gelen e-posta sayısı", "e-mails received on 11 days", "E-Mails an 11 Tagen") }),
    ],
    "mat-9-orneklem-evren": [
      (v, f) => { const s = f.svg(310, 170); s.add(f.circle(100, 85, 62, "liq"), f.circle(100, 85, 62, "thin"), f.circle(118, 98, 26, "liq2"), f.circle(118, 98, 26, "thin"), f.text(100, 15, L(f, "evren: " + v.N, "population: " + v.N, "Grundgesamtheit: " + v.N), { size: 11 }), f.text(118, 102, "n = " + v.n, { size: 11 }), f.text(240, 80, L(f, v.k + " kişi", v.k + " people", v.k + " Personen"), { size: 12 }), f.text(240, 98, L(f, "“evet” dedi", "said “yes”", "sagten „ja“"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, [L(f, "örneklem: " + v.n + " parça, " + v.d + " kusurlu", "sample: " + v.n + " parts, " + v.d + " faulty", "Stichprobe: " + v.n + " Teile, " + v.d + " fehlerhaft"), L(f, "parti: " + v.M + " parça", "batch: " + v.M + " parts", "Charge: " + v.M + " Teile")], {}),
      (v, f) => { const s = f.svg(310, 160), r = 52, cx = 100, cy = 78, a1 = (2 * Math.PI * v.p) / 100 - Math.PI / 2, P = [[cx, cy]]; for (let k = 0; k <= 30; k++) { const a = -Math.PI / 2 + ((a1 + Math.PI / 2) * k) / 30; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } s.add(f.circle(cx, cy, r, "liq"), f.poly(P, "liq2"), f.circle(cx, cy, r, "ln"), f.rect(180, 56, 14, 14, "liq2"), f.text(200, 68, L(f, "bisiklet %" + v.p, "bicycle " + v.p + "%", "Fahrrad " + v.p + " %"), { size: 12, a: "start" }), f.rect(180, 86, 14, 14, "liq"), f.text(200, 98, L(f, "diğer", "other", "andere"), { size: 12, a: "start" }), f.text(155, 152, L(f, "örneklemde ulaşım", "transport in the sample", "Verkehrsmittel in der Stichprobe"), { size: 11, cls: "mut" })); return s; },
      (v, f) => tablo(f, [[L(f, "şube", "class", "Klasse"), "A", "B", "C", L(f, "toplam", "total", "gesamt")], [L(f, "öğrenci", "students", "Personen"), String(v.c1), String(v.c2), String(v.c3), String(v.c1 + v.c2 + v.c3)]]),
      (v, f) => kutu(f, [L(f, "örneklem: " + v.n + " hane", "sample: " + v.n + " households", "Stichprobe: " + v.n + " Haushalte"), L(f, "ortalama günlük su: " + v.m + " L", "mean daily water: " + v.m + " L", "mittlerer Tagesverbrauch: " + v.m + " L")], { not: L(f, "mahallede " + v.N + " hane", v.N + " households in the district", v.N + " Haushalte im Viertel") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  const HV = () => ({ i: { min: 2, max: 5 }, jw: { min: 1, max: 2 }, s0: "10 * i", w: "pick(jw, 5, 10)", f1: { min: 1, max: 12 }, f2: { min: 1, max: 12 }, f3: { min: 1, max: 12 }, f4: { min: 1, max: 12 }, f5: { min: 1, max: 12 }, N: "f1 + f2 + f3 + f4 + f5", c1: "f1", c2: "c1 + f2", c3: "c2 + f3", c4: "c3 + f4" });
  const ON = (n, ilk, enb) => { const o = { s: { min: ilk, max: ilk + 8 } }; for (let k = 1; k < n; k++) o["g" + k] = { min: 0, max: enb }; o.v1 = "s"; for (let k = 2; k <= n; k++) o["v" + k] = `v${k - 1} + g${k - 1}`; return o; };
  const ON2 = (p, ilk) => { const o = {}; o[p + "s"] = { min: ilk, max: ilk + 8 }; for (let k = 1; k < 7; k++) o[p + "g" + k] = { min: 0, max: 4 }; o[p + "1"] = p + "s"; for (let k = 2; k <= 7; k++) o[p + k] = `${p}${k - 1} + ${p}g${k - 1}`; return o; };

  // ---------- 1) Histogramda sınıflar ----------
  add({
    id: "mat-9-histogram-sinif", topic: "mat-veri", level: 2,
    ...K({ ...HV(), md: "(N + 1) / 2", idx: "if(md <= c1, 1, if(md <= c2, 2, if(md <= c3, 3, if(md <= c4, 4, 5))))", x: "s0 + w * (idx - 1)", d1: "s0 + w * (idx % 5)", d2: "s0 + w * ((idx + 1) % 5)", d3: "s0 + w * ((idx + 2) % 5)", d4: "s0 + w * ((idx + 3) % 5)" }, ["N % 2 == 1"],
      T("Bir sınavdaki {N} öğrencinin puanları sınıflara ayrılarak şekildeki histogram çizilmiştir; puanlar tam sayıdır. Puanların ortancası hangi sınıftadır? Bu sınıfın en küçük değerini yazınız.",
        "The scores of {N} students in an exam were grouped into classes and drawn as the histogram in the figure; the scores are whole numbers. Which class contains the median score? Give the smallest value of that class.",
        "Die Punkte von {N} Schülerinnen und Schülern wurden in Klassen eingeteilt und als Histogramm dargestellt (Abbildung); die Punkte sind ganzzahlig. In welcher Klasse liegt der Median? Gib den kleinsten Wert dieser Klasse an."),
      S(["{N} veri sıralanınca ortanca {=(N+1)/2}. veridir.", "Birikimli sıklıklar: {c1}, {c2}, {c3}, {c4}, {N}; {=(N+1)/2}. veri {idx}. sınıftadır.", "Bu sınıf {x}–{=x+w-1}; en küçük değeri {x}."],
        ["With {N} sorted values, the median is value number {=(N+1)/2}.", "Cumulative frequencies: {c1}, {c2}, {c3}, {c4}, {N}; value number {=(N+1)/2} is in class {idx}.", "This class is {x}–{=x+w-1}; its smallest value is {x}."],
        ["Bei {N} sortierten Werten ist der Median der {=(N+1)/2}. Wert.", "Kumulierte Häufigkeiten: {c1}, {c2}, {c3}, {c4}, {N}; der {=(N+1)/2}. Wert liegt in Klasse {idx}.", "Diese Klasse ist {x}–{=x+w-1}; ihr kleinster Wert ist {x}."])),
    // Kurgular: histogramda ortancanın sınıfı, birikimli sıklıkla belirli değerin altındakiler, en büyük ve en küçük sıklık farkı, toplamdan eksik sıklık, okuma süresinde ilk iki sınıfın yüzdesi
    scenarios: [
      {},
      K({ ...HV(), t: { min: 2, max: 4 }, B: "s0 + t * w", x: "pick(t, c1, c2, c3, c4)", d1: "pick(t, c2, c3, c4, N)", d2: "N - x", d3: "pick(t, f1, f2, f3, f4)", d4: "pick(t, c1, c1, c2, c3)" }, [],
        T("Bir bankada bir günde gelen {N} müşterinin bekleme süreleri (tam dakika) şekildeki histogramda gösterilmiştir. Kaç müşteri {B} dakikadan az beklemiştir?",
          "The waiting times (whole minutes) of the {N} customers at a bank on one day are shown in the histogram in the figure. How many customers waited less than {B} minutes?",
          "Die Wartezeiten (ganze Minuten) der {N} Kundinnen und Kunden einer Bank an einem Tag zeigt das Histogramm der Abbildung. Wie viele haben weniger als {B} Minuten gewartet?"),
        S(["{B} dakikadan az bekleyenler, {B} sınırından önceki {t} sınıftadır.", "Bu sınıfların sıklıkları toplanır (birikimli sıklık).", "{x} müşteri."],
          ["Those who waited less than {B} minutes are in the {t} classes before the boundary {B}.", "Add the frequencies of these classes (cumulative frequency).", "{x} customers."],
          ["Wer weniger als {B} Minuten wartete, liegt in den {t} Klassen vor der Grenze {B}.", "Man addiert die Häufigkeiten dieser Klassen (kumulierte Häufigkeit).", "{x} Personen."])),
      K({ ...HV(), x: "max(f1, f2, f3, f4, f5) - min(f1, f2, f3, f4, f5)", d1: "max(f1, f2, f3, f4, f5)", d2: "min(f1, f2, f3, f4, f5)", d3: "max(f1, f2, f3, f4, f5) + min(f1, f2, f3, f4, f5)", d4: "x + 1" }, [],
        T("Bir serada yetiştirilen {N} fidenin boyları (tam santimetre) şekildeki histogramda gösterilmiştir. En çok fidenin bulunduğu sınıftaki fide sayısı, en az fidenin bulunduğu sınıftakinden kaç fazladır?",
          "The heights (whole centimetres) of {N} seedlings grown in a greenhouse are shown in the histogram in the figure. How many more seedlings are in the most populated class than in the least populated class?",
          "Die Höhen (ganze Zentimeter) von {N} Setzlingen aus einem Gewächshaus zeigt das Histogramm der Abbildung. Wie viele Setzlinge mehr hat die am stärksten besetzte Klasse als die am schwächsten besetzte?"),
        S(["Sütun yükseklikleri sınıf sıklıklarıdır: {f1}, {f2}, {f3}, {f4}, {f5}.", "En büyük sıklık {=max(f1,f2,f3,f4,f5)}, en küçük sıklık {=min(f1,f2,f3,f4,f5)}.", "Fark {x}."],
          ["The bar heights are the class frequencies: {f1}, {f2}, {f3}, {f4}, {f5}.", "Greatest frequency {=max(f1,f2,f3,f4,f5)}, least frequency {=min(f1,f2,f3,f4,f5)}.", "Difference {x}."],
          ["Die Säulenhöhen sind die Klassenhäufigkeiten: {f1}, {f2}, {f3}, {f4}, {f5}.", "Größte Häufigkeit {=max(f1,f2,f3,f4,f5)}, kleinste {=min(f1,f2,f3,f4,f5)}.", "Unterschied {x}."])),
      K({ ...HV(), x: "f3", d1: "N - f3 - f2", d2: "N - c2", d3: "f3 + 1", d4: "N - f4 - f5" }, ["d1 > 0", "d4 != d2"],
        T("Bir koşuya katılan {N} kişinin bitirme süreleri (tam dakika) şekildeki histogramla gösterilmiştir; ortadaki sınıfın sıklığı silinip yerine a yazılmıştır. Bu sınıfta kaç koşucu vardır?",
          "The finishing times (whole minutes) of the {N} people in a race are shown in the histogram in the figure; the frequency of the middle class has been erased and replaced by a. How many runners are in that class?",
          "Die Zielzeiten (ganze Minuten) der {N} Teilnehmenden eines Laufs zeigt das Histogramm der Abbildung; die Häufigkeit der mittleren Klasse wurde gelöscht und durch a ersetzt. Wie viele Laufende sind in dieser Klasse?"),
        S(["Silinen sıklık a olsun; sıklıkların toplamı koşucu sayısına eşittir: {f1} + {f2} + a + {f4} + {f5} = {N}.", "Bilinen sıklıkların toplamı {=N-f3}.", "a = {N} − {=N-f3} = {x}."],
          ["Call the erased frequency a; the frequencies add up to the number of runners: {f1} + {f2} + a + {f4} + {f5} = {N}.", "The known frequencies add up to {=N-f3}.", "a = {N} − {=N-f3} = {x}."],
          ["Die gelöschte Häufigkeit sei a; die Häufigkeiten ergeben zusammen die Anzahl: {f1} + {f2} + a + {f4} + {f5} = {N}.", "Die bekannten Häufigkeiten ergeben {=N-f3}.", "a = {N} − {=N-f3} = {x}."])),
      K({ ...HV(), x: "100 * c2 / N", d1: "c2", d2: "100 - x", d3: "x + 10", d4: "round(100 * f1 / N)" }, ["(100 * c2) % N == 0", "d4 != d2", "d3 != d2"],
        T("Bir öğrencinin {N} gün boyunca her gün kitap okuduğu süreler (tam dakika) şekildeki histogramda gösterilmiştir. Günlerin yüzde kaçı ilk iki sınıftadır?",
          "The times a student spent reading each day over {N} days (whole minutes) are shown in the histogram in the figure. What percentage of the days are in the first two classes?",
          "Die täglichen Lesezeiten einer Schülerin an {N} Tagen (ganze Minuten) zeigt das Histogramm der Abbildung. Wie viel Prozent der Tage liegen in den ersten beiden Klassen?"),
        S(["İlk iki sınıftaki gün sayısı {f1} + {f2} = {c2}.", "Oran {c2}/{N}.", "Yüzde {c2}/{N} · 100 = {x}."],
          ["Days in the first two classes: {f1} + {f2} = {c2}.", "Ratio {c2}/{N}.", "Percentage {c2}/{N} · 100 = {x}."],
          ["Tage in den ersten beiden Klassen: {f1} + {f2} = {c2}.", "Anteil {c2}/{N}.", "Prozent {c2}/{N} · 100 = {x}."]), { unit: "%" }),
    ],
  });

  // ---------- 2) Çeyrekler açıklığı ----------
  add({
    id: "mat-9-ceyrek-acikligi", topic: "mat-veri", level: 2,
    ...K({ ...ON(11, 2, 2), x: "v9 - v3", d1: "v11 - v1", d2: "v6", d3: "v8 - v4", d4: "v9 - v2" }, ["d3 > 0"],
      T("Bir sınıftaki 11 öğrencinin bir haftada çözdüğü bulmaca sayıları şekildeki nokta grafiğinde gösterilmiştir. Bu verinin çeyrekler açıklığı kaçtır?",
        "The numbers of puzzles solved in a week by the 11 students of a class are shown in the dot plot in the figure. What is the interquartile range of the data?",
        "Die Anzahl gelöster Rätsel von 11 Personen einer Klasse in einer Woche zeigt das Punktdiagramm der Abbildung. Wie groß ist der Interquartilsabstand der Daten?"),
      S(["Sıralı 11 verinin ortancası 6. veridir: {v6}.", "Alt yarı (ilk 5 veri) ortancası Q1 = 3. veri = {v3}; üst yarı (son 5 veri) ortancası Q3 = 9. veri = {v9}.", "Çeyrekler açıklığı Q3 − Q1 = {v9} − {v3} = {x}."],
        ["The median of 11 sorted values is the 6th value: {v6}.", "Median of the lower half (first 5) Q1 = 3rd value = {v3}; of the upper half (last 5) Q3 = 9th value = {v9}.", "Interquartile range Q3 − Q1 = {v9} − {v3} = {x}."],
        ["Der Median von 11 sortierten Werten ist der 6. Wert: {v6}.", "Median der unteren Hälfte (erste 5) Q1 = 3. Wert = {v3}; der oberen Hälfte (letzte 5) Q3 = 9. Wert = {v9}.", "Interquartilsabstand Q3 − Q1 = {v9} − {v3} = {x}."])),
    // Kurgular: nokta grafiğinden çeyrekler açıklığı, sırasız listeden çeyrekler açıklığı, iki grubun çeyrekler açıklığı farkı, uç bir veri eklenince yeni çeyrekler açıklığı, açıklık ile çeyrekler açıklığının farkı
    scenarios: [
      {},
      K({ ...ON(7, 14, 4), x: "v6 - v2", d1: "v7 - v1", d2: "v4", d3: "v5 - v3", d4: "v6 - v1" }, ["d3 > 0", "d3 != x"],
        T("Bir kentte 7 gün boyunca ölçülen en yüksek sıcaklıklar (°C) şekilde ölçüm sırasına göre verilmiştir. Bu verinin çeyrekler açıklığı kaçtır?",
          "The highest temperatures (°C) measured in a town on 7 days are given in the figure in the order measured. What is the interquartile range of the data?",
          "Die an 7 Tagen in einer Stadt gemessenen Höchsttemperaturen (°C) stehen in der Abbildung in Messreihenfolge. Wie groß ist der Interquartilsabstand der Daten?"),
        S(["Veriler sıralanır: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}; ortanca {v4}.", "Alt yarı {v1}, {v2}, {v3} ⇒ Q1 = {v2}; üst yarı {v5}, {v6}, {v7} ⇒ Q3 = {v6}.", "Q3 − Q1 = {x}."],
          ["Sort the data: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}; median {v4}.", "Lower half {v1}, {v2}, {v3} ⇒ Q1 = {v2}; upper half {v5}, {v6}, {v7} ⇒ Q3 = {v6}.", "Q3 − Q1 = {x}."],
          ["Daten sortieren: {v1}, {v2}, {v3}, {v4}, {v5}, {v6}, {v7}; Median {v4}.", "Untere Hälfte {v1}, {v2}, {v3} ⇒ Q1 = {v2}; obere Hälfte {v5}, {v6}, {v7} ⇒ Q3 = {v6}.", "Q3 − Q1 = {x}."]), { unit: "°C" }),
      K({ ...ON2("a", 40), ...ON2("b", 40), qa: "a6 - a2", qb: "b6 - b2", x: "qb - qa", d1: "(b7 - b1) - (a7 - a1)", d2: "qb", d3: "qa", d4: "x + 1" }, ["qb > qa", "d1 > 0", "qa > 0"],
        T("A ve B gruplarındaki yedişer öğrencinin bir testten aldığı puanlar şekilde küçükten büyüğe sıralanmıştır. B grubunun çeyrekler açıklığı, A grubununkinden kaç fazladır?",
          "The test scores of seven students in each of groups A and B are sorted from smallest to largest in the figure. By how much does the interquartile range of group B exceed that of group A?",
          "Die Testpunkte von je sieben Personen der Gruppen A und B sind in der Abbildung aufsteigend sortiert. Um wie viel ist der Interquartilsabstand von B größer als der von A?"),
        S(["7 veride Q1 = 2. veri, Q3 = 6. veri.", "A: {a6} − {a2} = {qa}; B: {b6} − {b2} = {qb}.", "Fark {qb} − {qa} = {x}."],
          ["With 7 values Q1 = 2nd value, Q3 = 6th value.", "A: {a6} − {a2} = {qa}; B: {b6} − {b2} = {qb}.", "Difference {qb} − {qa} = {x}."],
          ["Bei 7 Werten ist Q1 der 2. Wert, Q3 der 6. Wert.", "A: {a6} − {a2} = {qa}; B: {b6} − {b2} = {qb}.", "Unterschied {qb} − {qa} = {x}."])),
      K({ ...ON(7, 10, 4), e: { min: 20, max: 60 }, B: "v7 + e", x: "(v6 + v7 - v2 - v3) / 2", d1: "v6 - v2", d2: "B - v1", d3: "v7 - v3", d4: "x + 2" }, ["(v6 + v7 - v2 - v3) % 2 == 0", "x > 0"],
        T("Küçükten büyüğe sıralanmış 7 veriye çok büyük bir veri olan {B} ekleniyor (şekil). Yeni 8 verinin çeyrekler açıklığı kaçtır?",
          "The very large value {B} is added to 7 values sorted from smallest to largest (figure). What is the interquartile range of the new 8 values?",
          "Zu 7 aufsteigend sortierten Werten kommt der sehr große Wert {B} hinzu (Abbildung). Wie groß ist der Interquartilsabstand der neuen 8 Werte?"),
        S(["8 veri: alt yarı {v1}, {v2}, {v3}, {v4}; üst yarı {v5}, {v6}, {v7}, {B}.", "Q1 = ({v2} + {v3}) / 2 = {=(v2+v3)/2}; Q3 = ({v6} + {v7}) / 2 = {=(v6+v7)/2}.", "Q3 − Q1 = {x}; uç veri çeyrekler açıklığını az etkiler."],
          ["8 values: lower half {v1}, {v2}, {v3}, {v4}; upper half {v5}, {v6}, {v7}, {B}.", "Q1 = ({v2} + {v3}) / 2 = {=(v2+v3)/2}; Q3 = ({v6} + {v7}) / 2 = {=(v6+v7)/2}.", "Q3 − Q1 = {x}; the extreme value has little effect on the interquartile range."],
          ["8 Werte: untere Hälfte {v1}, {v2}, {v3}, {v4}; obere Hälfte {v5}, {v6}, {v7}, {B}.", "Q1 = ({v2} + {v3}) / 2 = {=(v2+v3)/2}; Q3 = ({v6} + {v7}) / 2 = {=(v6+v7)/2}.", "Q3 − Q1 = {x}; der Ausreißer beeinflusst den Interquartilsabstand kaum."])),
      K({ ...ON(11, 3, 2), x: "(v11 - v1) - (v9 - v3)", d1: "v11 - v1", d2: "v9 - v3", d3: "v6", d4: "x + 1" }, ["v9 - v3 > 0", "d3 != d4"],
        T("Bir kişiye 11 gün boyunca gelen e-posta sayıları şekildeki nokta grafiğinde gösterilmiştir. Bu verinin açıklığı, çeyrekler açıklığından kaç fazladır?",
          "The numbers of e-mails a person received on 11 days are shown in the dot plot in the figure. By how much does the range of the data exceed the interquartile range?",
          "Die Anzahl der E-Mails, die eine Person an 11 Tagen erhielt, zeigt das Punktdiagramm der Abbildung. Um wie viel ist die Spannweite größer als der Interquartilsabstand?"),
        S(["Açıklık = en büyük − en küçük = {v11} − {v1} = {=v11-v1}.", "Q1 = 3. veri = {v3}, Q3 = 9. veri = {v9}; çeyrekler açıklığı {=v9-v3}.", "Fark {=v11-v1} − {=v9-v3} = {x}."],
          ["Range = largest − smallest = {v11} − {v1} = {=v11-v1}.", "Q1 = 3rd value = {v3}, Q3 = 9th value = {v9}; interquartile range {=v9-v3}.", "Difference {=v11-v1} − {=v9-v3} = {x}."],
          ["Spannweite = größter − kleinster Wert = {v11} − {v1} = {=v11-v1}.", "Q1 = 3. Wert = {v3}, Q3 = 9. Wert = {v9}; Interquartilsabstand {=v9-v3}.", "Unterschied {=v11-v1} − {=v9-v3} = {x}."])),
    ],
  });

  // ---------- 3) Örneklemden evrene ----------
  add({
    id: "mat-9-orneklem-evren", topic: "mat-veri", level: 1,
    ...K({ i: { min: 6, max: 20 }, jn: { min: 4, max: 10 }, N: "100 * i", n: "10 * jn", k: { min: 5, max: 60 }, x: "N * k / n", d1: "k", d2: "N - x", d3: "x + n", d4: "N * k / 100" }, ["k < n - 4", "(N * k) % n == 0", "d4 != x", "d2 != d4"],
      T("{N} öğrencinin okuduğu bir okulda, rastgele seçilen {n} öğrenciye okul gezisine katılmak isteyip istemedikleri soruluyor ve {k} öğrenci “evet” diyor (şekil). Bu örnekleme göre okulda geziye katılmak isteyen öğrenci sayısı kaç olarak tahmin edilir?",
        "At a school with {N} students, {n} randomly chosen students are asked whether they want to join a school trip, and {k} say “yes” (figure). Based on this sample, how many students at the school are estimated to want to join?",
        "An einer Schule mit {N} Personen werden {n} zufällig ausgewählte gefragt, ob sie an einem Ausflug teilnehmen möchten; {k} sagen „ja“ (Abbildung). Wie viele an der Schule möchten nach dieser Stichprobe schätzungsweise teilnehmen?"),
      S(["Örneklemde “evet” oranı {k}/{n}.", "Rastgele örneklemin oranı evrenin oranına yakın kabul edilir.", "Tahmin {N} · {k}/{n} = {x} öğrenci."],
        ["The share of “yes” in the sample is {k}/{n}.", "The share in a random sample is taken to be close to the share in the population.", "Estimate {N} · {k}/{n} = {x} students."],
        ["Der Anteil „ja“ in der Stichprobe ist {k}/{n}.", "Der Anteil in einer Zufallsstichprobe wird nahe am Anteil der Grundgesamtheit angenommen.", "Schätzung {N} · {k}/{n} = {x} Personen."])),
    // Kurgular: okul anketinde oranla tahmin, kalite kontrolde kusurlu parça tahmini, yüzdeyle verilen örneklemden sayı tahmini, şubelere orantılı örneklem dağıtımı, örneklem ortalamasıyla toplam tahmini
    scenarios: [
      {},
      K({ jn: { min: 5, max: 20 }, n: "10 * jn", d: { min: 1, max: 10 }, i: { min: 2, max: 20 }, M: "500 * i", x: "M * d / n", d1: "d", d2: "M - x", d3: "2 * x", d4: "M / n" }, ["(M * d) % n == 0", "d4 % 1 == 0", "d4 != d1", "d4 != x"],
        T("Bir fabrikada üretilen {M} parçalık bir partiden rastgele {n} parça seçilip inceleniyor ve {d} parçanın kusurlu olduğu görülüyor (şekil). Bu örnekleme göre partide kaç kusurlu parça olduğu tahmin edilir?",
          "From a batch of {M} parts made in a factory, {n} parts are chosen at random and checked, and {d} of them are faulty (figure). Based on this sample, how many faulty parts are estimated to be in the batch?",
          "Aus einer Charge von {M} Teilen einer Fabrik werden {n} Teile zufällig ausgewählt und geprüft; {d} davon sind fehlerhaft (Abbildung). Wie viele fehlerhafte Teile enthält die Charge nach dieser Stichprobe schätzungsweise?"),
        S(["Örneklemde kusurlu oranı {d}/{n}.", "Partideki oran da bu kadar kabul edilir.", "Tahmin {M} · {d}/{n} = {x} parça."],
          ["The share of faulty parts in the sample is {d}/{n}.", "The share in the batch is taken to be the same.", "Estimate {M} · {d}/{n} = {x} parts."],
          ["Der Fehleranteil in der Stichprobe ist {d}/{n}.", "Der Anteil in der Charge wird gleich angenommen.", "Schätzung {M} · {d}/{n} = {x} Teile."])),
      K({ i: { min: 10, max: 60 }, N: "20 * i", j: { min: 1, max: 8 }, p: "5 * (j + 1)", n: "pick(j, 60, 80, 100, 120, 60, 80, 100, 120)", x: "N * p / 100", d1: "p", d2: "N - x", d3: "n * p / 100", d4: "x + p" }, ["d3 % 1 == 0", "d3 != d1"],
        T("{N} öğrencili bir okulda rastgele seçilen {n} öğrenciye okula nasıl geldikleri soruluyor; sonuçlar şekildeki daire grafiğinde gösteriliyor. Bu örnekleme göre okulda bisikletle gelen öğrenci sayısı kaç olarak tahmin edilir?",
          "At a school with {N} students, {n} randomly chosen students are asked how they travel to school; the results are in the pie chart in the figure. Based on this sample, how many students at the school are estimated to come by bicycle?",
          "An einer Schule mit {N} Personen werden {n} zufällig ausgewählte gefragt, wie sie zur Schule kommen; die Ergebnisse zeigt das Kreisdiagramm der Abbildung. Wie viele an der Schule kommen nach dieser Stichprobe schätzungsweise mit dem Fahrrad?"),
        S(["Örneklemde bisikletle gelenlerin oranı %{p}.", "Evrende de oran yaklaşık %{p} kabul edilir.", "Tahmin {N} · {p}/100 = {x} öğrenci."],
          ["In the sample {p}% come by bicycle.", "The share in the population is taken to be about {p}% as well.", "Estimate {N} · {p}/100 = {x} students."],
          ["In der Stichprobe kommen {p} % mit dem Fahrrad.", "In der Grundgesamtheit wird ebenfalls etwa {p} % angenommen.", "Schätzung {N} · {p}/100 = {x} Personen."])),
      K({ r: { min: 2, max: 5 }, k1: { min: 4, max: 10 }, k2: { min: 4, max: 10 }, k3: { min: 4, max: 10 }, c1: "r * k1", c2: "r * k2", c3: "r * k3", n: "k1 + k2 + k3", x: "k1", d1: "k2", d2: "k3", d3: "round(n / 3)", d4: "k1 + 1" }, ["c1 <= 40", "c2 <= 40", "c3 <= 40"],
        T("Bir okulun 9. sınıflarındaki öğrenci sayıları şekildeki tabloda verilmiştir. Toplam {n} kişilik bir örneklem, her şubeden öğrenci sayısıyla orantılı olarak seçilecektir. A şubesinden kaç öğrenci seçilmelidir?",
          "The numbers of students in the 9th-grade classes of a school are given in the table in the figure. A sample of {n} students in total will be chosen in proportion to the size of each class. How many students should be chosen from class A?",
          "Die Schülerzahlen der 9. Klassen einer Schule stehen in der Tabelle der Abbildung. Eine Stichprobe von insgesamt {n} Personen soll proportional zur Klassengröße gewählt werden. Wie viele Personen sollen aus Klasse A gewählt werden?"),
        S(["Toplam öğrenci {=c1+c2+c3}; örneklem oranı {n}/{=c1+c2+c3} = 1/{r}.", "Her şubeden öğrencilerin 1/{r} kadarı seçilir.", "A şubesi: {c1}/{r} = {x} öğrenci."],
          ["Total students {=c1+c2+c3}; sampling ratio {n}/{=c1+c2+c3} = 1/{r}.", "From each class, 1/{r} of the students is chosen.", "Class A: {c1}/{r} = {x} students."],
          ["Insgesamt {=c1+c2+c3} Personen; Auswahlquote {n}/{=c1+c2+c3} = 1/{r}.", "Aus jeder Klasse wird 1/{r} gewählt.", "Klasse A: {c1}/{r} = {x} Personen."])),
      K({ i: { min: 30, max: 90 }, N: "10 * i", jn: { min: 2, max: 6 }, n: "10 * jn", jm: { min: 15, max: 40 }, m: "10 * jm", x: "N * m", d1: "n * m", d2: "N * m / 2", d3: "N + m", d4: "(N - n) * m" }, ["d2 % 1 == 0"],
        T("{N} haneli bir mahallede rastgele seçilen {n} hanenin günlük su tüketimi ölçülüyor ve ortalama {m} L bulunuyor (şekil). Bu örnekleme göre mahallenin günlük toplam su tüketimi kaç litre olarak tahmin edilir?",
          "In a district with {N} households, the daily water use of {n} randomly chosen households is measured, and the mean is {m} L (figure). Based on this sample, what is the estimated total daily water use of the district, in litres?",
          "In einem Viertel mit {N} Haushalten wird der tägliche Wasserverbrauch von {n} zufällig ausgewählten Haushalten gemessen; der Mittelwert ist {m} L (Abbildung). Wie groß ist der geschätzte tägliche Gesamtverbrauch des Viertels, in Litern?"),
        S(["Örneklem ortalaması evren ortalamasının tahmini olarak kullanılır: hane başı yaklaşık {m} L.", "Toplam = hane sayısı · ortalama = {N} · {m}.", "{x} L."],
          ["The sample mean is used as an estimate of the population mean: about {m} L per household.", "Total = number of households · mean = {N} · {m}.", "{x} L."],
          ["Der Stichprobenmittelwert dient als Schätzung des Mittelwerts der Grundgesamtheit: etwa {m} L pro Haushalt.", "Gesamt = Anzahl Haushalte · Mittelwert = {N} · {m}.", "{x} L."]), { unit: "L" }),
    ],
  });
})();
