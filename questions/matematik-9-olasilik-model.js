// MATEMATİK · 9. sınıf (Maarif Veriden Olasılığa: teorik olasılık, örnek uzay, olay, tümleyen ve ayrık olaylar):
// kolay ve zor test kalıpları (#306, 9-10 test payı). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır (torba,
// çark, zar tablosu, kartlar, oran çubuğu). Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-9-olasilik-model.js çıktıları tek tek sayarak bağımsız bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekil yardımcıları ----------
  // tablo: ilk sütun başlık; "?" hücresi vurgusuz yazılır
  const tablo = (f, satirlar, { ilk = 104, en = 50, boy = 30, not, ust = 12 } = {}) => {
    const W = ilk + en * (satirlar[0].length - 1) + 10, s = f.svg(Math.max(W, 200), boy * satirlar.length + 14 + (not ? 22 : 0));
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 6 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 6 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: i === 0 && j ? ust : j ? 12 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (not) s.add(et(f, W / 2, boy * satirlar.length + 26, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği; ust: sütun üstü yazılar (yoksa değer), birim: y ekseni adı
  const sutun = (f, adlar, deger, { birim, not, ust } = {}) => {
    const W = 320, H = 230, s = f.svg(W, H), x0 = 40, y0 = H - (not ? 44 : 30), y1 = 34, vmax = Math.max(...deger) * 1.12, bw = (W - x0 - 16) / adlar.length;
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.18; s.add(f.rect(x, y0 - h, bw * 0.64, h, "liq"), f.rect(x, y0 - h, bw * 0.64, h, "ln"), et(f, x + bw * 0.32, y0 + 15, e, { size: 11 }), et(f, x + bw * 0.32, y0 - h - 8, ust ? ust[i] : f.n(deger[i]), { size: 11, halo: true })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: seriler [{d: değerler, ad, cls}], her noktanın değeri yazılır (deger: false ise yazılmaz)
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax } = {}) => {
    const lej = seriler.some((q) => q.ad), W = 320, H = 236 + (lej ? 20 : 0), s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30) - (lej ? 20 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 && Y(t) + 17 < y0 - 12 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) { const lx = 56 + k * 130, ly = H - (not ? 30 : 16); s.add(f.line(lx, ly, lx + 24, ly, q.cls || "plot"), et(f, lx + 30, ly + 4, q.ad, { size: 11, a: "start" })); }
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");

  // ---------- şekil yardımcıları ----------
  // torba: renk grupları [[adet, sınıf, ad]]
  const torba = (f, gruplar, not) => {
    const s = f.svg(300, 205), top = gruplar.reduce((t, [n]) => t + n, 0), sut = Math.ceil(Math.sqrt(top * 1.6)), r = Math.min(10, 110 / sut);
    s.add(f.path("M 40 40 Q 30 170 120 172 Q 210 170 200 40 Z", "liq"), f.path("M 40 40 Q 30 170 120 172 Q 210 170 200 40", "ln"), f.line(34, 40, 206, 40, "ln"));
    let k = 0; gruplar.forEach(([n, cls]) => { for (let i = 0; i < n; i++, k++) { const x = 120 - ((sut - 1) * 2.2 * r) / 2 + (k % sut) * 2.2 * r, y = 160 - r - Math.floor(k / sut) * 2.2 * r; s.add(f.circle(x, y, r * 0.9, cls), f.circle(x, y, r * 0.9, "ln")); } });
    gruplar.forEach(([n, cls, ad], i) => { s.add(f.circle(220, 60 + i * 24, 7, cls), f.circle(220, 60 + i * 24, 7, "ln"), et(f, 232, 64 + i * 24, n + " " + ad, { size: 11, a: "start" })); });
    if (not) s.add(et(f, 150, 196, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çark: dilimler [[açı, sınıf, ad]]
  const cark = (f, dilimler, not) => {
    const s = f.svg(300, 212), c = [150, 95], R = 75; let a0 = 90;
    dilimler.forEach(([a, cls, ad]) => { const p = [c[0] + R * Math.cos((a0 * Math.PI) / 180), c[1] - R * Math.sin((a0 * Math.PI) / 180)], a1 = a0 - a, q = [c[0] + R * Math.cos((a1 * Math.PI) / 180), c[1] - R * Math.sin((a1 * Math.PI) / 180)]; s.add(f.path(`M${c[0]},${c[1]} L${p[0]},${p[1]} A${R},${R} 0 ${a > 180 ? 1 : 0} 1 ${q[0]},${q[1]} Z`, cls), f.path(`M${c[0]},${c[1]} L${p[0]},${p[1]} A${R},${R} 0 ${a > 180 ? 1 : 0} 1 ${q[0]},${q[1]} Z`, "ln")); if (ad) { const m = a0 - a / 2; s.add(et(f, c[0] + 0.6 * R * Math.cos((m * Math.PI) / 180), c[1] - 0.6 * R * Math.sin((m * Math.PI) / 180) + 4, ad, { size: 11, cls: "b", halo: true })); } a0 = a1; });
    s.add(f.arrow(c[0], c[1], c[0], c[1] - R + 14, "ln", 7), f.dot(c[0], c[1], 3.5));
    if (not) s.add(et(f, 150, 200, not, { size: 11, cls: "mut" }));
    return s;
  };
  // eşit dilimli çark: n dilim, ilk r tanesi vurgulu
  const esCark = (f, n, r, not) => cark(f, Array.from({ length: n }, (_, i) => [360 / n, i < r ? "liq2" : "liq", ""]), not);
  // iki zar tablosu: toplamlar, koşulu sağlayan hücreler vurgulu
  const zarTab = (f, kosul, not, deger = (i, j) => i + j) => {
    const s = f.svg(300, 230), k = 26, x0 = 80, y0 = 24;
    for (let i = 1; i <= 6; i++) s.add(et(f, x0 + (i - 0.5) * k, y0 - 6, String(i), { size: 11, cls: "b" }), et(f, x0 - 10, y0 + (i - 0.5) * k + 4, String(i), { size: 11, cls: "b", a: "end" }));
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) s.add(f.rect(x0 + (j - 1) * k, y0 + (i - 1) * k, k, k, kosul(i, j) ? "liq2" : "liq"), f.rect(x0 + (j - 1) * k, y0 + (i - 1) * k, k, k, "thin"), et(f, x0 + (j - 0.5) * k, y0 + (i - 0.5) * k + 4, String(deger(i, j)), { size: 10 }));
    if (not) s.add(et(f, 150, 208, not, { size: 11, cls: "mut" }));
    return s;
  };
  // numaralı kartlar 1 … n (en çok 50 gösterilir)
  const kartlar = (f, n, vurgu, not) => {
    const sut = 10, sat = Math.ceil(n / sut), k = Math.min(26, 150 / sat), s = f.svg(300, 40 + sat * k + 20);
    for (let i = 1; i <= n; i++) { const x = 20 + ((i - 1) % sut) * 26, y = 20 + Math.floor((i - 1) / sut) * k; s.add(f.rect(x, y, 24, k - 3, vurgu && vurgu(i) ? "liq2" : "liq"), f.rect(x, y, 24, k - 3, "thin"), et(f, x + 12, y + k / 2 + 2, String(i), { size: 9 })); }
    if (not) s.add(et(f, 150, 36 + sat * k + 10, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yuz = (f, p) => dil(f, "%" + p, p + "%", p + " %");

  kalip("mat-9-olasilik-temel-kolay", "mat-olasilik", 9, 1, [
    // 1: eşit dilimli çark
    K({ n: v(4, 5, 10, 20), r: ar(1, 9) }, "100 * r / n", ["100 * (n - r) / n", "r", "100 * r / n + 10", "100 / n"], ["r < n", "100 * r / n != 50"],
      ["{n} eş dilime bölünmüş bir çarkın {r} dilimi sarıdır (şekil). Çark çevrildiğinde okun sarı dilimde durma olasılığı yüzde kaçtır?", "A spinner divided into {n} equal sectors has {r} yellow sectors (figure). What is the probability, in percent, that the arrow stops on yellow?", "Ein Glücksrad mit {n} gleichen Feldern hat {r} gelbe Felder (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent bleibt der Pfeil auf Gelb stehen?"],
      [["Dilimler eşit olduğundan her dilimin olasılığı aynıdır: P = {r} / {n}", "The sectors are equal, so each is equally likely: P = {r} / {n}", "Die Felder sind gleich groß, also gleich wahrscheinlich: P = {r} / {n}"], ["{r} / {n} = %{y}", "{r} / {n} = {y}%", "{r} / {n} = {y} %"]],
      { figure: (u, f) => esCark(f, u.n, u.r) }),
    // 2: üç renkli torba
    K({ T: v(10, 20, 25), r: ar(1, 9), b: ar(1, 9) }, "100 * b / T", ["100 * r / T", "b", "100 * (T - b) / T", "100 * b / T + 5"], ["r + b < T", "100 * b / T != 100 * r / T"],
      ["Bir torbada {r} kırmızı, {b} mavi ve {=T-r-b} yeşil bilye var (şekil). Rastgele çekilen bir bilyenin mavi olma olasılığı yüzde kaçtır?", "A bag holds {r} red, {b} blue and {=T-r-b} green marbles (figure). What is the probability, in percent, that a randomly drawn marble is blue?", "Ein Beutel enthält {r} rote, {b} blaue und {=T-r-b} grüne Murmeln (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent ist eine zufällig gezogene Murmel blau?"],
      [["Toplam {T} bilye, {b} tanesi mavi", "{T} marbles in total, {b} of them blue", "{T} Murmeln insgesamt, davon {b} blau"], ["P = {b} / {T} = %{y}", "P = {b} / {T} = {y}%", "P = {b} / {T} = {y} %"]],
      { figure: (u, f) => torba(f, [[u.r, "liq2", dil(f, "kırmızı", "red", "rot")], [u.b, "liq", dil(f, "mavi", "blue", "blau")], [u.T - u.r - u.b, "liq3", dil(f, "yeşil", "green", "grün")]]) }),
    // 3: asal numaralı kart
    K({ i: ar(1, 4) }, "pick(i, 40, 40, 36, 30)", ["pick(i, 60, 60, 64, 70)", "pick(i, 4, 8, 9, 15)", "pick(i, 50, 50, 50, 50)", "pick(i, 40, 40, 36, 30) + 10"], [],
      ["1, 2, …, {=pick(i,10,20,25,50)} numaralı kartlardan biri rastgele çekiliyor (şekil). Kartın üzerindeki sayının asal olma olasılığı yüzde kaçtır?", "One of the cards numbered 1 to {=pick(i,10,20,25,50)} is drawn at random (figure). What is the probability, in percent, that its number is prime?", "Von den Karten mit den Nummern 1 bis {=pick(i,10,20,25,50)} wird eine zufällig gezogen (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent ist ihre Zahl eine Primzahl?"],
      [["1 asal değildir; asallar: 2, 3, 5, 7, …", "1 is not prime; primes: 2, 3, 5, 7, …", "1 ist keine Primzahl; Primzahlen: 2, 3, 5, 7, …"], ["{=pick(i,4,8,9,15)} asal / {=pick(i,10,20,25,50)} kart = %{y}", "{=pick(i,4,8,9,15)} primes / {=pick(i,10,20,25,50)} cards = {y}%", "{=pick(i,4,8,9,15)} Primzahlen / {=pick(i,10,20,25,50)} Karten = {y} %"]],
      { figure: (u, f) => kartlar(f, [10, 20, 25, 50][u.i - 1], null, dil(f, "her kartın çekilme olasılığı eşit", "every card is equally likely", "jede Karte gleich wahrscheinlich")) }),
    // 4: iki zarda toplamı veren çıktı sayısı
    K({ S: ar(3, 11) }, "6 - abs(S - 7)", ["7 - abs(S - 7)", "5 - abs(S - 7)", "36", "S - 1"], ["S != 7", "5 - abs(S - 7) > 0", "S - 1 != 7 - abs(S - 7)", "S - 1 != 5 - abs(S - 7)", "S - 1 != 6 - abs(S - 7)"],
      ["İki zar birlikte atılıyor. Üst yüzlerdeki sayıların toplamının {S} olduğu kaç farklı çıktı vardır (şekil)?", "Two dice are rolled. How many different outcomes give a sum of {S} (figure)?", "Zwei Würfel werden geworfen. Wie viele verschiedene Ergebnisse haben die Augensumme {S} (Abbildung)?"],
      [["Örnek uzayda 6 · 6 = 36 sıralı çıktı var", "The sample space has 6 · 6 = 36 ordered outcomes", "Der Ergebnisraum hat 6 · 6 = 36 geordnete Ergebnisse"], ["Tabloda toplamı {S} olan hücreler: {y}", "Cells in the table with sum {S}: {y}", "Felder der Tabelle mit Summe {S}: {y}"]],
      { figure: (u, f) => zarTab(f, () => false, dil(f, "satır: 1. zar, sütun: 2. zar", "row: 1st die, column: 2nd die", "Zeile: 1. Würfel, Spalte: 2. Würfel")) }),
    // 5: tümleyen olay
    K({ p: ar(5, 95, 5) }, "100 - p", ["p", "50", "100 - p + 5", "100 - p - 5"], ["p != 50", "100 - p != 50", "100 - p - 5 > 0"],
      ["Bir okulda rastgele seçilen bir öğrencinin servisle gelme olasılığı %{p} tir (şekil). Seçilen öğrencinin servisle gelmeme olasılığı yüzde kaçtır?", "The probability that a randomly chosen student of a school comes by school bus is {p}% (figure). What is the probability, in percent, that the student does not?", "Die Wahrscheinlichkeit, dass ein zufällig gewählter Schüler mit dem Schulbus kommt, beträgt {p} % (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent kommt er nicht mit dem Bus?"],
      [["Bir olay ile tümleyeninin olasılıkları toplamı %100 dür", "An event and its complement add up to 100%", "Ein Ereignis und sein Gegenereignis ergeben zusammen 100 %"], ["100 − {p} = {y}", "100 − {p} = {y}", "100 − {p} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120), W = 240, w = (W * u.p) / 100; s.add(f.rect(30, 40, w, 34, "liq2"), f.rect(30 + w, 40, W - w, 34, "liq"), f.rect(30, 40, W, 34, "ln"), et(f, 30 + w / 2, 62, yuz(f, u.p), { size: 11, cls: "b" }), et(f, 30 + w + (W - w) / 2, 62, "?", { size: 12, cls: "b" }), et(f, 30 + w / 2, 30, dil(f, "servis", "bus", "Bus"), { size: 11 }), et(f, 150, 102, dil(f, "bütün öğrenciler: %100", "all students: 100%", "alle Schüler: 100 %"), { size: 11, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-9-olasilik-ornek-kolay", "mat-olasilik", 9, 1, [
    // 1: örnek uzayın eleman sayısı
    K({ m: ar(1, 3) }, "pow(2, m) * 6", ["2 * m + 6", "pow(2, m) + 6", "pow(2, m) * 6 * 2", "m * 6"], ["m * 6 != pow(2, m) + 6"],
      ["{m} madeni para ve bir zar birlikte atılıyor. Örnek uzayda kaç çıktı vardır (şekil)?", "{m} coins and one die are tossed together. How many outcomes are in the sample space (figure)?", "{m} Münzen und ein Würfel werden zusammen geworfen. Wie viele Ergebnisse hat der Ergebnisraum (Abbildung)?"],
      [["Her para 2, zar 6 çıktı verir; çarpma ilkesi", "Each coin gives 2 outcomes and the die 6; multiplication principle", "Jede Münze liefert 2, der Würfel 6 Ergebnisse; Multiplikationsprinzip"], ["{if:m == 1|2|{if:m == 2|2 · 2|2 · 2 · 2}} · 6 = {y}", "{if:m == 1|2|{if:m == 2|2 · 2|2 · 2 · 2}} · 6 = {y}", "{if:m == 1|2|{if:m == 2|2 · 2|2 · 2 · 2}} · 6 = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 130); for (let k = 0; k < u.m; k++) s.add(f.circle(50 + k * 50, 55, 20, "liq2"), f.circle(50 + k * 50, 55, 20, "ln"), et(f, 50 + k * 50, 60, "Y/T", { size: 10, cls: "b" }), et(f, 50 + k * 50, 96, "2", { size: 12, cls: "b" })); const x = 60 + u.m * 50; s.add(f.rect(x, 35, 40, 40, "liq"), f.rect(x, 35, 40, 40, "ln"), f.dot(x + 12, 47, 3), f.dot(x + 28, 63, 3), f.dot(x + 20, 55, 3), et(f, x + 20, 96, "6", { size: 12, cls: "b" }), et(f, 150, 122, dil(f, "her nesnenin çıktı sayısı", "outcomes of each object", "Ergebnisse je Objekt"), { size: 11, cls: "mut" })); return s; } }),
    // 2: tam k tura
    K({ n: ar(3, 5), k: ar(1, 2) }, "if(k == 1, n, n * (n - 1) / 2)", ["pow(2, n)", "k", "if(k == 1, n, n * (n - 1) / 2) + 1", "n + k"], ["n + k != if(k == 1, n, n * (n - 1) / 2) + 1", "n + k != if(k == 1, n, n * (n - 1) / 2)"],
      ["Bir madeni para {n} kez atılıyor. Tam olarak {k} kez tura gelen kaç farklı çıktı vardır (şekil)?", "A coin is tossed {n} times. How many different outcomes have exactly {k} tails (figure)?", "Eine Münze wird {n}-mal geworfen. Wie viele verschiedene Ergebnisse haben genau {k}-mal Zahl (Abbildung)?"],
      [["Turaların hangi atışlarda geleceği seçilir: {n} atıştan {k} tanesi", "Choose which throws are tails: {k} of the {n} throws", "Wähle, bei welchen Würfen Zahl kommt: {k} von {n} Würfen"], ["Liste yazılınca {y} çıktı bulunur", "Listing them gives {y} outcomes", "Das Auflisten ergibt {y} Ergebnisse"]],
      { figure: (u, f) => { const L = []; for (let m = 0; m < 2 ** u.n; m++) { const b = m.toString(2).padStart(u.n, "0"); if ([...b].filter((c) => c === "1").length === u.k) L.push(b); } const s = f.svg(300, 150); L.slice(0, 3).forEach((b, r) => [...b].forEach((c, j) => s.add(f.circle(40 + j * 30, 30 + r * 32, 11, c === "1" ? "liq2" : "liq"), f.circle(40 + j * 30, 30 + r * 32, 11, "ln"), et(f, 40 + j * 30, 34 + r * 32, c === "1" ? "T" : "Y", { size: 10, cls: "b" })))); s.add(et(f, 60, 138, "…", { size: 14 }), et(f, 200, 138, dil(f, "Y: yazı, T: tura", "H: heads, T: tails", "K: Kopf, Z: Zahl"), { size: 11, cls: "mut" })); return s; } }),
    // 3: sınıftan öğrenci seçme
    K({ T: v(20, 25), k: ar(4, 16) }, "100 * k / T", ["100 * (T - k) / T", "k", "100 * k / T + 10", "50"], ["k < T", "100 * k / T != 50", "2 * k != T"],
      ["{T} kişilik bir sınıfta {k} öğrenci gözlük takıyor. Sınıftan rastgele seçilen bir öğrencinin gözlüklü olma olasılığı yüzde kaçtır (şekil)?", "In a class of {T}, {k} students wear glasses. What is the probability, in percent, that a randomly chosen student wears glasses (figure)?", "In einer Klasse mit {T} Schülern tragen {k} eine Brille. Mit welcher Wahrscheinlichkeit in Prozent trägt ein zufällig gewählter Schüler eine Brille (Abbildung)?"],
      [["İstenen durum {k}, bütün durumlar {T}", "Favourable cases {k}, all cases {T}", "Günstige Fälle {k}, alle Fälle {T}"], ["P = {k} / {T} = %{y}", "P = {k} / {T} = {y}%", "P = {k} / {T} = {y} %"]],
      { figure: (u, f) => { const s = f.svg(300, 150); for (let i = 0; i < u.T; i++) { const x = 30 + (i % 10) * 25, y = 24 + Math.floor(i / 10) * 36; s.add(f.circle(x, y, 8, i < u.k ? "liq2" : "liq"), f.circle(x, y, 8, "ln"), f.line(x - 6, y + 12, x + 6, y + 12, "ln")); } s.add(et(f, 150, 140, dil(f, "turuncu: gözlüklü", "orange: glasses", "orange: Brille"), { size: 11, cls: "mut" })); return s; } }),
    // 4: bozuk ampul
    K({ d: ar(2, 30) }, "100 - d", ["d", "100 - 2 * d", "100 - d + 10", "50 + d"], ["100 - 2 * d > 0", "50 + d != 100 - d", "100 - d + 10 != 50 + d"],
      ["100 ampullük bir kolide {d} ampul bozuktur. Rastgele alınan bir ampulün sağlam olma olasılığı yüzde kaçtır (şekil)?", "A box of 100 bulbs contains {d} faulty ones. What is the probability, in percent, that a randomly taken bulb works (figure)?", "Ein Karton mit 100 Glühbirnen enthält {d} defekte. Mit welcher Wahrscheinlichkeit in Prozent funktioniert eine zufällig entnommene Birne (Abbildung)?"],
      [["Sağlam ampul sayısı 100 − {d} = {=100-d}", "Working bulbs: 100 − {d} = {=100-d}", "Funktionierende Birnen: 100 − {d} = {=100-d}"], ["P = {=100-d} / 100 = %{y}", "P = {=100-d} / 100 = {y}%", "P = {=100-d} / 100 = {y} %"]],
      { figure: (u, f) => { const s = f.svg(300, 210), k = 16, x0 = 70, y0 = 16; for (let i = 0; i < 100; i++) { const x = x0 + (i % 10) * k, y = y0 + Math.floor(i / 10) * k; s.add(f.circle(x + k / 2, y + k / 2, k / 2 - 2, i < u.d ? "liq2" : "liq"), f.circle(x + k / 2, y + k / 2, k / 2 - 2, "thin")); } s.add(et(f, 150, 200, dil(f, "turuncu: bozuk", "orange: faulty", "orange: defekt"), { size: 11, cls: "mut" })); return s; } }),
    // 5: olasılıktan adet
    K({ N: v(20, 40, 50, 60, 80), p: v(10, 20, 25, 30, 40, 60, 75) }, "N * p / 100", ["N * (100 - p) / 100", "p", "N * p / 100 + 2", "N / 2"], ["(N * p) % 100 == 0", "p != 50", "N * p / 100 != N / 2"],
      ["{N} bilyenin bulunduğu bir torbadan çekilen bilyenin kırmızı olma olasılığı %{p} tir (şekil). Torbada kaç kırmızı bilye vardır?", "In a bag of {N} marbles, the probability of drawing a red one is {p}% (figure). How many red marbles are in the bag?", "In einem Beutel mit {N} Murmeln beträgt die Wahrscheinlichkeit für Rot {p} % (Abbildung). Wie viele rote Murmeln sind im Beutel?"],
      [["P(kırmızı) = kırmızı sayısı / {N}", "P(red) = number of red / {N}", "P(rot) = Anzahl rot / {N}"], ["Kırmızı = {N} · {p} / 100 = {y}", "Red = {N} · {p} / 100 = {y}", "Rot = {N} · {p} / 100 = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120), W = 240, w = (W * u.p) / 100; s.add(f.rect(30, 40, w, 34, "liq2"), f.rect(30 + w, 40, W - w, 34, "liq"), f.rect(30, 40, W, 34, "ln"), et(f, 30 + w / 2, 62, yuz(f, u.p), { size: 11, cls: "b" }), et(f, 30 + w / 2, 30, dil(f, "kırmızı", "red", "rot"), { size: 11 }), et(f, 150, 102, dil(f, "bütün bilyeler: " + u.N, "all marbles: " + u.N, "alle Murmeln: " + u.N), { size: 11, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-9-olasilik-model-zor", "mat-olasilik", 9, 3, [
    // 1: olasılığı değiştirmek için eklenecek bilye
    K({ r: ar(2, 10), p: v(10, 20, 25, 40), b: ar(1, 20) }, "100 * r / p - r - b", ["100 * r / p - r", "100 * r / p", "100 * r / p - r - b + 1", "b"], ["(100 * r) % p == 0", "100 * r / p - r - b > 1", "b != 100 * r / p - r - b"],
      ["Bir torbada {r} kırmızı ve {b} mavi bilye var. Torbaya kaç mavi bilye eklenirse rastgele çekilen bir bilyenin kırmızı olma olasılığı %{p} olur (şekil)?", "A bag holds {r} red and {b} blue marbles. How many blue marbles must be added so that a random marble is red with probability {p}% (figure)?", "Ein Beutel enthält {r} rote und {b} blaue Murmeln. Wie viele blaue Murmeln muss man hinzufügen, damit eine zufällige Murmel mit {p} % rot ist (Abbildung)?"],
      [["x mavi eklenirse {r} / ({=r+b} + x) = {p}/100", "Adding x blue: {r} / ({=r+b} + x) = {p}/100", "Mit x blauen: {r} / ({=r+b} + x) = {p}/100"], ["{=r+b} + x = {=100*r/p} ⇒ x = {y}", "{=r+b} + x = {=100*r/p} ⇒ x = {y}", "{=r+b} + x = {=100*r/p} ⇒ x = {y}"]],
      { figure: (u, f) => torba(f, [[u.r, "liq2", dil(f, "kırmızı", "red", "rot")], [u.b, "liq", dil(f, "mavi", "blue", "blau")]], dil(f, "+ x mavi", "+ x blue", "+ x blau")) }),
    // 2: iki zarda farkın en az d olması
    K({ d: ar(1, 4) }, "(6 - d) * (7 - d)", ["(6 - d) * (7 - d) / 2", "36 - (6 - d) * (7 - d)", "(6 - d) * (7 - d) + 2", "6 * (6 - d)"], ["(6 - d) * (7 - d) / 2 > 0", "6 * (6 - d) != (6 - d) * (7 - d)"],
      ["İki zar birlikte atılıyor. Üst yüzlerdeki sayıların farkının (büyükten küçük çıkarılınca) en az {d} olduğu kaç çıktı vardır (şekil)?", "Two dice are rolled. In how many outcomes is the difference of the numbers (larger minus smaller) at least {d} (figure)?", "Zwei Würfel werden geworfen. Bei wie vielen Ergebnissen ist die Differenz der Augenzahlen (größere minus kleinere) mindestens {d} (Abbildung)?"],
      [["Fark k olan sıralı çıktılar 2(6 − k) tanedir (k > 0)", "Ordered outcomes with difference k: 2(6 − k) (k > 0)", "Geordnete Ergebnisse mit Differenz k: 2(6 − k) (k > 0)"], ["k = {d}, …, 5 için toplanır: {y}", "Add them for k = {d}, …, 5: {y}", "Summiere für k = {d}, …, 5: {y}"]],
      { figure: (u, f) => zarTab(f, () => false, dil(f, "hücrelerde fark: büyük − küçük", "cells show larger − smaller", "Felder: größer − kleiner"), (i, j) => Math.abs(i - j)) }),
    // 3: beklenen sayı
    K({ p: v(10, 20, 25, 30, 40, 60, 75), N: v(40, 80, 120, 200, 400) }, "N * p / 100", ["N * (100 - p) / 100", "p", "N * p / 100 + 10", "N / 2"], ["(N * p) % 100 == 0", "N * p / 100 != N / 2"],
      ["Bir çarkta okun mavi bölgede durma olasılığı %{p} tir (şekil). Çark {N} kez çevrilirse okun yaklaşık kaç kez mavide durması beklenir?", "On a spinner the arrow stops on blue with probability {p}% (figure). If it is spun {N} times, about how many times is it expected to stop on blue?", "Bei einem Glücksrad bleibt der Pfeil mit {p} % auf Blau stehen (Abbildung). Wie oft ist bei {N} Drehungen ungefähr Blau zu erwarten?"],
      [["Beklenen sayı = deneme sayısı · olasılık", "Expected count = number of trials · probability", "Erwartete Anzahl = Anzahl der Versuche · Wahrscheinlichkeit"], ["{N} · {p}/100 = {y}", "{N} · {p}/100 = {y}", "{N} · {p}/100 = {y}"]],
      { figure: (u, f) => cark(f, [[(360 * u.p) / 100, "liq", yuz(f, u.p)], [360 - (360 * u.p) / 100, "liq2", ""]], dil(f, u.N + " kez çevriliyor", "spun " + u.N + " times", u.N + "-mal gedreht")) }),
    // 4: iki sayıdan birinin katı
    K({ i: ar(1, 5), m: ar(1, 5) }, "pick(i, 60, 40, 50, 30, 60)", ["pick(i, 70, 45, 60, 35, 50)", "pick(i, 50, 25, 50, 25, 50)", "pick(i, 60, 40, 50, 30, 60) - 10", "pick(i, 10, 5, 10, 5, 10)"], [],
      ["1, 2, …, {=20*m} numaralı kartlardan biri rastgele çekiliyor. Kart numarasının {=pick(i,2,4,2,4,2)} ile ya da {=pick(i,5,5,10,10,3)} ile tam bölünme olasılığı yüzde kaçtır (şekil)?", "One card numbered 1 to {=20*m} is drawn at random. What is the probability, in percent, that its number is divisible by {=pick(i,2,4,2,4,2)} or by {=pick(i,5,5,10,10,3)} (figure)?", "Von Karten mit den Nummern 1 bis {=20*m} wird eine zufällig gezogen. Mit welcher Wahrscheinlichkeit in Prozent ist ihre Nummer durch {=pick(i,2,4,2,4,2)} oder durch {=pick(i,5,5,10,10,3)} teilbar (Abbildung)?"],
      [["İkisiyle de bölünenler iki kez sayılmaz: A ∪ B = A + B − (A ∩ B)", "Numbers divisible by both are not counted twice: A ∪ B = A + B − (A ∩ B)", "Durch beide teilbare Zahlen nicht doppelt zählen: A ∪ B = A + B − (A ∩ B)"], ["Her 20 kartta {=pick(i,12,8,10,6,12)} uygun kart var: %{y}", "In every 20 cards {=pick(i,12,8,10,6,12)} are favourable: {y}%", "Je 20 Karten sind {=pick(i,12,8,10,6,12)} günstig: {y} %"]],
      { figure: (u, f) => { const a = [2, 4, 2, 4, 2][u.i - 1], b = [5, 5, 10, 10, 3][u.i - 1]; return kartlar(f, 20, (n) => n % a === 0 || n % b === 0, dil(f, "ilk 20 kart; örüntü her 20 kartta tekrar eder", "first 20 cards; the pattern repeats every 20", "erste 20 Karten; Muster wiederholt sich alle 20")); } }),
    // 5: olasılığı eşit yapan sayı
    K({ a: ar(2, 9), c: ar(1, 8) }, "a + c", ["a", "a - c", "2 * a", "a + c + 1"], ["a - c > 0", "2 * a != a + c"],
      ["Bir kutuda {a} sarı, {c} yeşil ve bir miktar mor top var. Rastgele çekilen topun mor olma olasılığı, sarı ya da yeşil olma olasılığına eşittir (şekil). Kutuda kaç mor top vardır?", "A box has {a} yellow, {c} green and some purple balls. The probability of drawing purple equals the probability of drawing yellow or green (figure). How many purple balls are there?", "Eine Kiste enthält {a} gelbe, {c} grüne und einige lila Kugeln. Die Wahrscheinlichkeit für Lila ist gleich der für Gelb oder Grün (Abbildung). Wie viele lila Kugeln sind in der Kiste?"],
      [["Toplam aynı olduğundan eşit olasılık eşit sayı demektir", "Since the total is the same, equal probability means equal count", "Bei gleicher Gesamtzahl bedeutet gleiche Wahrscheinlichkeit gleiche Anzahl"], ["Mor = sarı + yeşil = {a} + {c} = {y}", "Purple = yellow + green = {a} + {c} = {y}", "Lila = gelb + grün = {a} + {c} = {y}"]],
      { figure: (u, f) => torba(f, [[u.a, "liq2", dil(f, "sarı", "yellow", "gelb")], [u.c, "liq3", dil(f, "yeşil", "green", "grün")]], dil(f, "+ kaç mor top?", "+ how many purple?", "+ wie viele lila?")) }),
  ]);

  kalip("mat-9-olasilik-cikarim-zor", "mat-olasilik", 9, 3, [
    // 1: iki torbanın olasılık farkı
    K({ n1: v(10, 20, 25), r1: ar(1, 9), n2: v(10, 20, 25), r2: ar(1, 9) }, "abs(100 * r1 / n1 - 100 * r2 / n2)", ["100 * r1 / n1", "100 * r2 / n2", "abs(r1 - r2)", "abs(100 * r1 / n1 - 100 * r2 / n2) + 10"], ["r1 < n1", "r2 < n2", "abs(100 * r1 / n1 - 100 * r2 / n2) >= 5", "n1 != n2"],
      ["A torbasında {n1} bilyeden {r1} tanesi, B torbasında {n2} bilyeden {r2} tanesi kırmızıdır (şekil). İki torbadan kırmızı çekme olasılıkları arasındaki fark kaç yüzde puandır?", "In bag A {r1} of {n1} marbles are red; in bag B {r2} of {n2} are red (figure). By how many percentage points do the probabilities of drawing red differ?", "In Beutel A sind {r1} von {n1} Murmeln rot, in Beutel B {r2} von {n2} (Abbildung). Um wie viele Prozentpunkte unterscheiden sich die Wahrscheinlichkeiten für Rot?"],
      [["P(A) = {r1}/{n1} = %{=100*r1/n1}, P(B) = {r2}/{n2} = %{=100*r2/n2}", "P(A) = {r1}/{n1} = {=100*r1/n1}%, P(B) = {r2}/{n2} = {=100*r2/n2}%", "P(A) = {r1}/{n1} = {=100*r1/n1} %, P(B) = {r2}/{n2} = {=100*r2/n2} %"], ["Fark {y} puan", "Difference {y} points", "Unterschied {y} Punkte"]],
      { figure: (u, f) => { const s = f.svg(300, 130), W = 110; [[u.r1, u.n1, "A", 30], [u.r2, u.n2, "B", 160]].forEach(([r, n, ad, x]) => { const w = (W * r) / n; s.add(f.rect(x, 40, w, 30, "liq2"), f.rect(x + w, 40, W - w, 30, "liq"), f.rect(x, 40, W, 30, "ln"), et(f, x + W / 2, 30, ad + ": " + r + " / " + n, { size: 12, cls: "b" })); }); s.add(et(f, 150, 110, dil(f, "turuncu: kırmızı payı", "orange: share of red", "orange: Anteil Rot"), { size: 11, cls: "mut" })); return s; } }),
    // 2: merkez açıdan olasılık
    K({ a: v(36, 72, 90, 108, 144, 180, 216, 252) }, "100 * a / 360", ["a", "100 * (360 - a) / 360", "100 * a / 360 + 10", "a / 3"], ["100 * a / 360 != 50", "a / 3 != 100 * a / 360"],
      ["Bir çarkta kırmızı bölgenin merkez açısı {a}° dir (şekil). Okun kırmızı bölgede durma olasılığı yüzde kaçtır?", "On a spinner the red region has a central angle of {a}° (figure). What is the probability, in percent, that the arrow stops on red?", "Auf einem Glücksrad hat der rote Bereich einen Mittelpunktswinkel von {a}° (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent bleibt der Pfeil auf Rot stehen?"],
      [["Olasılık, bölgenin açısının 360° ye oranıdır", "The probability is the region's angle divided by 360°", "Die Wahrscheinlichkeit ist der Winkel des Bereichs geteilt durch 360°"], ["{a} / 360 = %{y}", "{a} / 360 = {y}%", "{a} / 360 = {y} %"]],
      { figure: (u, f) => cark(f, [[u.a, "liq2", u.a + "°"], [360 - u.a, "liq", ""]]) }),
    // 3: olmama olasılığından adet
    K({ N: v(20, 25, 40, 50), p: v(20, 40, 60, 80) }, "N * (100 - p) / 100", ["N * p / 100", "100 - p", "N * (100 - p) / 100 + 5", "N"], ["(N * p) % 100 == 0", "N * p / 100 != N * (100 - p) / 100", "100 - p != N", "100 - p != N * (100 - p) / 100"],
      ["{N} topluk bir kutudan çekilen topun beyaz olmama olasılığı %{p} tir (şekil). Kutuda kaç beyaz top vardır?", "For a box of {N} balls, the probability that a drawn ball is not white is {p}% (figure). How many white balls are in the box?", "Bei einer Kiste mit {N} Kugeln ist die Wahrscheinlichkeit, dass eine gezogene Kugel nicht weiß ist, {p} % (Abbildung). Wie viele weiße Kugeln sind in der Kiste?"],
      [["P(beyaz) = 100 − {p} = %{=100-p}", "P(white) = 100 − {p} = {=100-p}%", "P(weiß) = 100 − {p} = {=100-p} %"], ["Beyaz = {N} · {=100-p}/100 = {y}", "White = {N} · {=100-p}/100 = {y}", "Weiß = {N} · {=100-p}/100 = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120), W = 240, w = (W * u.p) / 100; s.add(f.rect(30, 40, w, 34, "liq2"), f.rect(30 + w, 40, W - w, 34, "obj"), f.rect(30, 40, W, 34, "ln"), et(f, 30 + w / 2, 62, yuz(f, u.p), { size: 11, cls: "b" }), et(f, 30 + w / 2, 30, dil(f, "beyaz değil", "not white", "nicht weiß"), { size: 11 }), et(f, 30 + w + (W - w) / 2, 30, dil(f, "beyaz", "white", "weiß"), { size: 11 }), et(f, 150, 102, dil(f, "toplam " + u.N + " top", "total " + u.N + " balls", "insgesamt " + u.N + " Kugeln"), { size: 11, cls: "mut" })); return s; } }),
    // 4: ayrık iki olayın birleşimi
    K({ p: ar(5, 45, 5), q: ar(5, 45, 5) }, "p + q", ["abs(p - q)", "100 - p - q", "p * q / 100 + p", "p + q + 10"], ["p != q", "p + q != 50", "100 - p - q != p + q", "(p * q) % 100 == 0"],
      ["Bir torbadan çekilen bilyenin sarı olma olasılığı %{p}, yeşil olma olasılığı %{q} tür (şekil). Çekilen bilyenin sarı ya da yeşil olma olasılığı yüzde kaçtır?", "The probability that a marble drawn from a bag is yellow is {p}% and that it is green is {q}% (figure). What is the probability, in percent, that it is yellow or green?", "Die Wahrscheinlichkeit, dass eine gezogene Murmel gelb ist, beträgt {p} %, dass sie grün ist, {q} % (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent ist sie gelb oder grün?"],
      [["Bir bilye aynı anda iki renk olamaz: olaylar ayrıktır", "A marble cannot be both colours: the events are disjoint", "Eine Murmel kann nicht beide Farben haben: die Ereignisse sind unvereinbar"], ["P = {p} + {q} = {y}", "P = {p} + {q} = {y}", "P = {p} + {q} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120), W = 240, a = (W * u.p) / 100, b = (W * u.q) / 100; s.add(f.rect(30, 40, a, 34, "liq2"), f.rect(30 + a, 40, b, 34, "liq3"), f.rect(30 + a + b, 40, W - a - b, 34, "liq"), f.rect(30, 40, W, 34, "ln"), et(f, 30 + a / 2, 30, dil(f, "sarı", "yellow", "gelb"), { size: 11 }), et(f, 30 + a + b / 2, 86, dil(f, "yeşil", "green", "grün"), { size: 11 }), et(f, 30 + a / 2, 62, yuz(f, u.p), { size: 10, cls: "b" }), et(f, 30 + a + b / 2, 62, yuz(f, u.q), { size: 10, cls: "b" }), et(f, 150, 110, dil(f, "aynı çubukta üst üste binme yok", "no overlap on the bar", "keine Überlappung"), { size: 11, cls: "mut" })); return s; } }),
    // 5: kartlardan iki basamaklı sayı
    K({ n: ar(3, 6) }, "n * (n - 1)", ["n * n", "n * (n - 1) / 2", "n * (n + 1)", "n * (n - 1) + 2"], [],
      ["Üzerinde 1, 2, …, {n} sayıları yazılı {n} kart var. Art arda, geri koymadan iki kart çekilip soldan sağa dizilerek iki basamaklı bir sayı yazılıyor. Kaç farklı sayı yazılabilir (şekil)?", "There are {n} cards numbered 1 to {n}. Two cards are drawn one after the other without replacement and placed left to right to form a two-digit number. How many different numbers can be formed (figure)?", "Es gibt {n} Karten mit den Zahlen 1 bis {n}. Zwei Karten werden nacheinander ohne Zurücklegen gezogen und von links nach rechts zu einer zweistelligen Zahl gelegt. Wie viele verschiedene Zahlen sind möglich (Abbildung)?"],
      [["Onlar basamağı için {n}, birler basamağı için kalan {=n-1} kart", "{n} cards for the tens digit, {=n-1} left for the units digit", "{n} Karten für die Zehner, {=n-1} übrig für die Einer"], ["{n} · {=n-1} = {y}", "{n} · {=n-1} = {y}", "{n} · {=n-1} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 130); for (let i = 1; i <= u.n; i++) s.add(f.rect(20 + (i - 1) * 40, 20, 32, 44, "liq"), f.rect(20 + (i - 1) * 40, 20, 32, 44, "ln"), et(f, 36 + (i - 1) * 40, 48, String(i), { size: 14, cls: "b" })); s.add(f.rect(110, 80, 34, 40, "liq2"), f.rect(110, 80, 34, 40, "ln"), f.rect(150, 80, 34, 40, "liq2"), f.rect(150, 80, 34, 40, "ln"), et(f, 127, 104, dil(f, "O", "T", "Z"), { size: 12, cls: "b" }), et(f, 167, 104, dil(f, "B", "U", "E"), { size: 12, cls: "b" })); return s; } }),
  ]);
})();
