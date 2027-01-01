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
    gruplar.forEach(([n, cls, ad], i) => { s.add(f.circle(220, 60 + i * 24, 7, cls), f.circle(220, 60 + i * 24, 7, "ln"), et(f, 234, 64 + i * 24, n + " " + ad, { size: 11, a: "start" })); });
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

  // iki yönlü tablo: [satır adları], [sütun adları], hücreler [[a, b], [c, d]]; gizli: [i, j] gösterilmez
  const tablo22 = (f, satir, sutun, h, gizli, not) => {
    const sat = [["", ...sutun, dil(f, "toplam", "total", "gesamt")]];
    h.forEach((r, i) => sat.push([satir[i], ...r.map((x, j) => (gizli && gizli[0] === i && gizli[1] === j ? "x" : String(x))), String(r[0] + r[1])]));
    sat.push([dil(f, "toplam", "total", "gesamt"), String(h[0][0] + h[1][0]), String(h[0][1] + h[1][1]), String(h[0][0] + h[0][1] + h[1][0] + h[1][1])]);
    return tablo(f, sat, { ilk: 78, en: 72, boy: 28, not });
  };

  kalip("mat-9-olasilik-zar-kolay", "mat-olasilik", 9, 1, [
    // 1: tek zarda k'dan büyük
    K({ k: ar(1, 4) }, "6 - k", ["k", "7 - k", "5 - k", "6"], ["5 - k > 0", "k != 6 - k", "k != 5 - k", "k != 7 - k"],
      ["Bir zar atılıyor. Üst yüzdeki sayının {k} ten büyük olduğu kaç çıktı vardır (şekil)?", "A die is rolled. In how many outcomes is the top number greater than {k} (figure)?", "Ein Würfel wird geworfen. Bei wie vielen Ergebnissen ist die Augenzahl größer als {k} (Abbildung)?"],
      [["Örnek uzay: 1, 2, 3, 4, 5, 6", "Sample space: 1, 2, 3, 4, 5, 6", "Ergebnisraum: 1, 2, 3, 4, 5, 6"], ["{=k+1}, …, 6: {y} çıktı", "{=k+1}, …, 6: {y} outcomes", "{=k+1}, …, 6: {y} Ergebnisse"]],
      { figure: (u, f) => { const s = f.svg(300, 110); for (let i = 1; i <= 6; i++) { const x = 20 + (i - 1) * 45; s.add(f.rect(x, 24, 38, 38, "liq"), f.rect(x, 24, 38, 38, "ln"), et(f, x + 19, 48, String(i), { size: 14, cls: "b" })); } s.add(et(f, 150, 92, dil(f, "zarın yüzleri: eşit olası", "faces of the die: equally likely", "Würfelseiten: gleich wahrscheinlich"), { size: 11, cls: "mut" })); return s; } }),
    // 2: iki zarda toplamı k'dan küçük
    K({ k: ar(4, 8) }, "(k - 1) * (k - 2) / 2", ["(k - 1) * (k - 2) / 2 + k - 1", "k - 1", "36 - (k - 1) * (k - 2) / 2", "(k - 1) * (k - 2) / 2 + 1"], ["k - 1 != (k - 1) * (k - 2) / 2", "k - 1 != (k - 1) * (k - 2) / 2 + 1"],
      ["İki zar birlikte atılıyor. Üst yüzlerdeki sayıların toplamının {k} ten küçük olduğu kaç çıktı vardır (şekil)?", "Two dice are rolled. In how many outcomes is the sum less than {k} (figure)?", "Zwei Würfel werden geworfen. Bei wie vielen Ergebnissen ist die Augensumme kleiner als {k} (Abbildung)?"],
      [["Toplam 2, 3, …, {=k-1} olan hücreler sayılır", "Count the cells with sum 2, 3, …, {=k-1}", "Zähle die Felder mit Summe 2, 3, …, {=k-1}"], ["1 + 2 + … + {=k-2} = {y}", "1 + 2 + … + {=k-2} = {y}", "1 + 2 + … + {=k-2} = {y}"]],
      { figure: (u, f) => zarTab(f, () => false, dil(f, "hücrelerde iki zarın toplamı", "cells show the sum of both dice", "Felder: Summe beider Würfel")) }),
    // 3: en olası renk
    K({ r: ar(2, 8), b: ar(2, 8) }, "100 * max(r, max(b, 20 - r - b)) / 20", ["100 * min(r, min(b, 20 - r - b)) / 20", "max(r, max(b, 20 - r - b))", "100 * max(r, max(b, 20 - r - b)) / 20 + 10", "50"], ["20 - r - b > 0", "r != b", "r != 20 - r - b", "b != 20 - r - b", "100 * max(r, max(b, 20 - r - b)) / 20 != 50"],
      ["Bir torbada {r} kırmızı, {b} mavi ve {=20-r-b} yeşil bilye var (şekil). Çekilme olasılığı en yüksek olan rengin olasılığı yüzde kaçtır?", "A bag holds {r} red, {b} blue and {=20-r-b} green marbles (figure). What is the probability, in percent, of the most likely colour?", "Ein Beutel enthält {r} rote, {b} blaue und {=20-r-b} grüne Murmeln (Abbildung). Wie groß ist in Prozent die Wahrscheinlichkeit der wahrscheinlichsten Farbe?"],
      [["En çok bilyesi olan renk en olasıdır: {=max(r,max(b,20-r-b))} bilye", "The colour with most marbles is most likely: {=max(r,max(b,20-r-b))} marbles", "Die Farbe mit den meisten Murmeln ist am wahrscheinlichsten: {=max(r,max(b,20-r-b))}"], ["{=max(r,max(b,20-r-b))} / 20 = %{y}", "{=max(r,max(b,20-r-b))} / 20 = {y}%", "{=max(r,max(b,20-r-b))} / 20 = {y} %"]],
      { figure: (u, f) => torba(f, [[u.r, "liq2", dil(f, "kırmızı", "red", "rot")], [u.b, "liq", dil(f, "mavi", "blue", "blau")], [20 - u.r - u.b, "liq3", dil(f, "yeşil", "green", "grün")]]) }),
    // 4: tablodan olasılık
    K({ T: v(20, 25, 50), a: ar(2, 9), b: ar(2, 9), c: ar(2, 9) }, "100 * a / T", ["100 * (a + b) / T", "a", "100 * (a + c) / T", "100 * a / T + 10"], ["T - a - b - c > 0", "a != b", "a != c", "100 * (a + b) / T != 100 * a / T + 10", "100 * (a + c) / T != 100 * a / T + 10"],
      ["Bir spor kulübündeki {T} üyenin dağılımı tabloda verilmiştir (şekil). Rastgele seçilen bir üyenin yüzme kursuna giden bir kız olma olasılığı yüzde kaçtır?", "The table shows the {T} members of a sports club (figure). What is the probability, in percent, that a randomly chosen member is a girl who takes swimming?", "Die Tabelle zeigt die {T} Mitglieder eines Sportvereins (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent ist ein zufällig gewähltes Mitglied ein Mädchen beim Schwimmen?"],
      [["Kız ve yüzme hücresi: {a} kişi", "Girl and swimming cell: {a} people", "Feld Mädchen und Schwimmen: {a} Personen"], ["P = {a} / {T} = %{y}", "P = {a} / {T} = {y}%", "P = {a} / {T} = {y} %"]],
      { figure: (u, f) => tablo22(f, [dil(f, "kız", "girl", "Mädchen"), dil(f, "erkek", "boy", "Junge")], [dil(f, "yüzme", "swim", "Schwimmen"), dil(f, "tenis", "tennis", "Tennis")], [[u.a, u.b], [u.c, u.T - u.a - u.b - u.c]]) }),
    // 5: para ve zar birlikte
    K({ k: ar(1, 4) }, "6 - k", ["12 - 2 * k", "6", "7 - k", "k"], ["k != 6 - k", "7 - k != 12 - 2 * k", "k != 12 - 2 * k"],
      ["Bir madeni para ile bir zar birlikte atılıyor. Paranın tura, zarın {k} ten büyük geldiği kaç çıktı vardır (şekil)?", "A coin and a die are tossed together. In how many outcomes is the coin tails and the die greater than {k} (figure)?", "Eine Münze und ein Würfel werden zusammen geworfen. Bei wie vielen Ergebnissen zeigt die Münze Zahl und der Würfel mehr als {k} (Abbildung)?"],
      [["Örnek uzay 2 · 6 = 12 çıktı; tura satırı 6 çıktı", "Sample space 2 · 6 = 12 outcomes; the tails row has 6", "Ergebnisraum 2 · 6 = 12; die Zahl-Zeile hat 6"], ["Tura satırında {=k+1}, …, 6: {y}", "In the tails row {=k+1}, …, 6: {y}", "In der Zahl-Zeile {=k+1}, …, 6: {y}"]],
      { figure: (u, f) => { const sat = [["", "1", "2", "3", "4", "5", "6"], [dil(f, "yazı", "heads", "Kopf"), "Y1", "Y2", "Y3", "Y4", "Y5", "Y6"], [dil(f, "tura", "tails", "Zahl"), "T1", "T2", "T3", "T4", "T5", "T6"]]; return tablo(f, sat, { ilk: 60, en: 36, boy: 30, not: dil(f, "para × zar: 12 çıktı", "coin × die: 12 outcomes", "Münze × Würfel: 12 Ergebnisse") }); } }),
  ]);

  kalip("mat-9-olasilik-tablo-kolay", "mat-olasilik", 9, 1, [
    // 1: ulaşım tablosunda bir satır
    K({ T: v(20, 25, 50), a: ar(2, 9), b: ar(2, 9), c: ar(2, 9) }, "100 * (a + b) / T", ["100 * a / T", "a + b", "100 * (a + c) / T", "100 * (T - a - b) / T"], ["T - a - b - c > 0", "b != c", "2 * (a + b) != T"],
      ["Bir sınıftaki {T} öğrencinin okula geliş biçimi tabloda verilmiştir (şekil). Rastgele seçilen öğrencinin sabah grubundan olma olasılığı yüzde kaçtır?", "The table shows how the {T} students of a school get to school (figure). What is the probability, in percent, that a randomly chosen student is in the morning group?", "Die Tabelle zeigt, wie die {T} Schüler zur Schule kommen (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent gehört ein zufällig gewählter Schüler zur Morgengruppe?"],
      [["Sabah grubu satır toplamı: {a} + {b} = {=a+b}", "Morning group row total: {a} + {b} = {=a+b}", "Zeilensumme Morgengruppe: {a} + {b} = {=a+b}"], ["P = {=a+b} / {T} = %{y}", "P = {=a+b} / {T} = {y}%", "P = {=a+b} / {T} = {y} %"]],
      { figure: (u, f) => tablo22(f, [dil(f, "sabah", "morning", "Morgen"), dil(f, "öğle", "noon", "Mittag")], [dil(f, "yürüyerek", "on foot", "zu Fuß"), dil(f, "servisle", "by bus", "mit Bus")], [[u.a, u.b], [u.c, u.T - u.a - u.b - u.c]]) }),
    // 2: bir sütunun olasılığı
    K({ T: v(20, 25, 50), a: ar(2, 9), b: ar(2, 9), c: ar(2, 9) }, "100 * (a + c) / T", ["100 * a / T", "a + c", "100 * (a + b) / T", "100 * (T - a - c) / T"], ["T - a - b - c > 0", "b != c", "2 * (a + c) != T"],
      ["Bir kütüphaneye bir günde gelen {T} ziyaretçinin dağılımı tabloda verilmiştir (şekil). Rastgele seçilen bir ziyaretçinin roman okumuş olma olasılığı yüzde kaçtır?", "The table shows the {T} visitors of a library on one day (figure). What is the probability, in percent, that a randomly chosen visitor read a novel?", "Die Tabelle zeigt die {T} Besucher einer Bibliothek an einem Tag (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent hat ein zufällig gewählter Besucher einen Roman gelesen?"],
      [["Roman sütunu toplamı: {a} + {c} = {=a+c}", "Novel column total: {a} + {c} = {=a+c}", "Spaltensumme Roman: {a} + {c} = {=a+c}"], ["P = {=a+c} / {T} = %{y}", "P = {=a+c} / {T} = {y}%", "P = {=a+c} / {T} = {y} %"]],
      { figure: (u, f) => tablo22(f, [dil(f, "öğrenci", "student", "Schüler"), dil(f, "yetişkin", "adult", "Erwachsene")], [dil(f, "roman", "novel", "Roman"), dil(f, "dergi", "magazine", "Zeitschrift")], [[u.a, u.b], [u.c, u.T - u.a - u.b - u.c]]) }),
    // 3: eksik hücreli tablo
    K({ T: v(20, 25, 50), a: ar(2, 9), b: ar(2, 9), c: ar(2, 9) }, "100 * (T - a - b - c) / T", ["100 * (a + b + c) / T", "T - a - b - c", "100 * c / T", "100 * (T - a - b - c) / T + 10"], ["T - a - b - c >= 2", "c != T - a - b - c"],
      ["Bir anket sonucu tabloda verilmiş, bir hücresi x ile gösterilmiştir (şekil). Ankete katılan {T} kişiden rastgele seçilen birinin x hücresinden olma olasılığı yüzde kaçtır?", "A survey result is shown in the table; one cell is marked x (figure). Of the {T} people surveyed, what is the probability, in percent, that a randomly chosen one is in cell x?", "Ein Umfrageergebnis steht in der Tabelle, ein Feld ist mit x markiert (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent gehört eine zufällig gewählte der {T} Personen zu Feld x?"],
      [["x = {T} − {a} − {b} − {c} = {=T-a-b-c}", "x = {T} − {a} − {b} − {c} = {=T-a-b-c}", "x = {T} − {a} − {b} − {c} = {=T-a-b-c}"], ["P = {=T-a-b-c} / {T} = %{y}", "P = {=T-a-b-c} / {T} = {y}%", "P = {=T-a-b-c} / {T} = {y} %"]],
      { figure: (u, f) => { const sat = [["", dil(f, "evet", "yes", "ja"), dil(f, "hayır", "no", "nein")], [dil(f, "9. sınıf", "grade 9", "Klasse 9"), String(u.a), String(u.b)], [dil(f, "10. sınıf", "grade 10", "Klasse 10"), String(u.c), "x"]]; return tablo(f, sat, { ilk: 86, en: 70, boy: 30, not: dil(f, "toplam " + u.T + " kişi", "total " + u.T + " people", "insgesamt " + u.T + " Personen") }); } }),
    // 4: tabloda tümleyen
    K({ T: v(20, 25, 50), a: ar(2, 9), b: ar(2, 9), c: ar(2, 9) }, "100 - 100 * a / T", ["100 * a / T", "T - a", "100 - 100 * (a + b) / T", "100 - 100 * a / T - 10"], ["T - a - b - c > 0", "100 * a / T != 50"],
      ["Bir kafede bir günde satılan {T} içeceğin dağılımı tabloda verilmiştir (şekil). Rastgele seçilen bir satışın büyük boy sıcak içecek olmama olasılığı yüzde kaçtır?", "The table shows the {T} drinks a café sold in one day (figure). What is the probability, in percent, that a randomly chosen sale is not a large hot drink?", "Die Tabelle zeigt die {T} an einem Tag verkauften Getränke eines Cafés (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent ist ein zufällig gewählter Verkauf kein großes Heißgetränk?"],
      [["P(büyük ve sıcak) = {a} / {T} = %{=100*a/T}", "P(large and hot) = {a} / {T} = {=100*a/T}%", "P(groß und heiß) = {a} / {T} = {=100*a/T} %"], ["Tümleyen: 100 − {=100*a/T} = {y}", "Complement: 100 − {=100*a/T} = {y}", "Gegenereignis: 100 − {=100*a/T} = {y}"]],
      { figure: (u, f) => tablo22(f, [dil(f, "büyük", "large", "groß"), dil(f, "küçük", "small", "klein")], [dil(f, "sıcak", "hot", "heiß"), dil(f, "soğuk", "cold", "kalt")], [[u.a, u.b], [u.c, u.T - u.a - u.b - u.c]]) }),
    // 5: iki hücrenin birleşimi
    K({ T: v(20, 25, 50), a: ar(2, 9), b: ar(2, 9), c: ar(2, 9) }, "100 * (b + c) / T", ["100 * b / T", "b + c", "100 * (a + b + c) / T", "100 * (T - b - c) / T"], ["T - a - b - c > 0", "2 * (b + c) != T"],
      ["Bir okulun {T} öğretmeninin dağılımı tabloda verilmiştir (şekil). Rastgele seçilen bir öğretmenin ya 'sabah - sayısal' ya da 'öğle - sözel' hücresinden olma olasılığı yüzde kaçtır?", "The table shows the {T} teachers of a school (figure). What is the probability, in percent, that a randomly chosen teacher is in the cell 'morning - science' or in 'noon - humanities'?", "Die Tabelle zeigt die {T} Lehrkräfte einer Schule (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent gehört eine zufällig gewählte Lehrkraft zu 'Morgen - Natur' oder zu 'Mittag - Sprache'?"],
      [["İki hücre ortak eleman içermez: {b} + {c} = {=b+c}", "The two cells share no one: {b} + {c} = {=b+c}", "Die beiden Felder sind disjunkt: {b} + {c} = {=b+c}"], ["P = {=b+c} / {T} = %{y}", "P = {=b+c} / {T} = {y}%", "P = {=b+c} / {T} = {y} %"]],
      { figure: (u, f) => tablo22(f, [dil(f, "sabah", "morning", "Morgen"), dil(f, "öğle", "noon", "Mittag")], [dil(f, "sözel", "humanities", "Sprache"), dil(f, "sayısal", "science", "Natur")], [[u.a, u.b], [u.c, u.T - u.a - u.b - u.c]]) }),
  ]);

  kalip("mat-9-olasilik-sayi-zor", "mat-olasilik", 9, 3, [
    // 1: rakamları toplamı k olan iki basamaklı sayılar
    K({ k: ar(3, 9) }, "k", ["k + 1", "k - 1", "9", "2 * k"], ["k != 9", "k - 1 != 9", "k + 1 != 9", "2 * k != 9"],
      ["İki basamaklı bir sayı rastgele seçiliyor. Rakamları toplamı {k} olan kaç sayı vardır (şekil)?", "A two-digit number is chosen at random. How many numbers have digit sum {k} (figure)?", "Eine zweistellige Zahl wird zufällig gewählt. Wie viele Zahlen haben die Quersumme {k} (Abbildung)?"],
      [["Onlar basamağı 1, 2, …, {k} olabilir; birler basamağı {k} − onlar", "The tens digit can be 1, 2, …, {k}; the units digit is {k} − tens", "Die Zehnerziffer kann 1, 2, …, {k} sein; die Einerziffer ist {k} − Zehner"], ["{y} sayı", "{y} numbers", "{y} Zahlen"]],
      { figure: (u, f) => { const sat = [[dil(f, "onlar", "tens", "Zehner"), "1", "2", "3", "…"], [dil(f, "birler", "units", "Einer"), String(u.k - 1), String(u.k - 2), String(u.k - 3), "…"]]; return tablo(f, sat, { ilk: 70, en: 50, boy: 30, not: dil(f, "onlar + birler = " + u.k, "tens + units = " + u.k, "Zehner + Einer = " + u.k) }); } }),
    // 2: tam kare seçme olasılığı
    K({ i: ar(1, 4) }, "pick(i, 20, 20, 14, 10)", ["pick(i, 80, 80, 86, 90)", "pick(i, 4, 5, 7, 10)", "pick(i, 20, 20, 14, 10) + 10", "pick(i, 25, 16, 10, 5)"], [],
      ["1, 2, …, {=pick(i,20,25,50,100)} sayılarından biri rastgele seçiliyor. Seçilen sayının bir tam kare olma olasılığı yüzde kaçtır (şekil)?", "One of the numbers 1, 2, …, {=pick(i,20,25,50,100)} is chosen at random. What is the probability, in percent, that it is a perfect square (figure)?", "Eine der Zahlen 1, 2, …, {=pick(i,20,25,50,100)} wird zufällig gewählt. Mit welcher Wahrscheinlichkeit in Prozent ist sie eine Quadratzahl (Abbildung)?"],
      [["Tam kareler: 1, 4, 9, …, {=pick(i,16,25,49,100)} ⇒ {=pick(i,4,5,7,10)} tane", "Perfect squares: 1, 4, 9, …, {=pick(i,16,25,49,100)} ⇒ {=pick(i,4,5,7,10)}", "Quadratzahlen: 1, 4, 9, …, {=pick(i,16,25,49,100)} ⇒ {=pick(i,4,5,7,10)}"], ["{=pick(i,4,5,7,10)} / {=pick(i,20,25,50,100)} = %{y}", "{=pick(i,4,5,7,10)} / {=pick(i,20,25,50,100)} = {y}%", "{=pick(i,4,5,7,10)} / {=pick(i,20,25,50,100)} = {y} %"]],
      { figure: (u, f) => { const s = f.svg(300, 128); [1, 2, 3, 4].forEach((n, i) => { const x = 30 + i * 62; s.add(f.rect(x, 80 - n * 14, n * 14, n * 14, "liq"), f.rect(x, 80 - n * 14, n * 14, n * 14, "ln"), et(f, x + (n * 14) / 2, 98, String(n * n), { size: 11, cls: "b" })); }); s.add(et(f, 150, 114, dil(f, "tam kare: bir sayının karesi", "perfect square: a number squared", "Quadratzahl: eine Zahl zum Quadrat"), { size: 11, cls: "mut" })); return s; } }),
    // 3: ikinci zar birinciden en az d büyük
    K({ d: ar(1, 4) }, "(6 - d) * (7 - d) / 2", ["(6 - d) * (7 - d)", "6 - d", "(6 - d) * (7 - d) / 2 + 6", "36 - (6 - d) * (7 - d) / 2"], ["6 - d != (6 - d) * (7 - d) / 2"],
      ["Bir zar art arda iki kez atılıyor. İkinci sonucun birinciden en az {d} fazla olduğu kaç çıktı vardır (şekil)?", "A die is rolled twice. In how many outcomes is the second result at least {d} more than the first (figure)?", "Ein Würfel wird zweimal geworfen. Bei wie vielen Ergebnissen ist das zweite Ergebnis mindestens {d} größer als das erste (Abbildung)?"],
      [["Birinci a, ikinci b için b − a ≥ {d}", "With first a and second b: b − a ≥ {d}", "Mit erstem a und zweitem b: b − a ≥ {d}"], ["a = 1 için {=6-d}, a = 2 için {=5-d}, …: toplam {y}", "a = 1 gives {=6-d}, a = 2 gives {=5-d}, …: total {y}", "a = 1 liefert {=6-d}, a = 2 liefert {=5-d}, …: zusammen {y}"]],
      { figure: (u, f) => zarTab(f, () => false, dil(f, "hücrelerde ikinci − birinci", "cells show second − first", "Felder: zweiter − erster"), (i, j) => j - i) }),
    // 4: geri koyarak iki kırmızı
    K({ n: v(5, 10), r: ar(1, 4) }, "100 * r * r / (n * n)", ["100 * r / n", "100 * 2 * r / n", "100 * r * r / (n * n) + 10", "r * r"], ["r < n", "100 * 2 * r / n <= 100", "100 * r * r / (n * n) != r * r", "100 * r * r / (n * n) + 10 != 100 * r / n"],
      ["Bir torbada {n} bilyeden {r} tanesi kırmızıdır. Bir bilye çekilip geri konuyor, sonra yeniden bir bilye çekiliyor. İki bilyenin de kırmızı olma olasılığı yüzde kaçtır (şekil)?", "{r} of the {n} marbles in a bag are red. A marble is drawn and put back, then another is drawn. What is the probability, in percent, that both are red (figure)?", "{r} der {n} Murmeln in einem Beutel sind rot. Eine Murmel wird gezogen und zurückgelegt, dann wird erneut gezogen. Mit welcher Wahrscheinlichkeit in Prozent sind beide rot (Abbildung)?"],
      [["Sıralı iki çekilişte {n} · {n} = {=n*n} eşit olası çıktı", "Two ordered draws give {n} · {n} = {=n*n} equally likely outcomes", "Zwei geordnete Züge: {n} · {n} = {=n*n} gleich wahrscheinliche Ergebnisse"], ["İkisi kırmızı: {r} · {r} = {=r*r}; P = {=r*r} / {=n*n} = %{y}", "Both red: {r} · {r} = {=r*r}; P = {=r*r} / {=n*n} = {y}%", "Beide rot: {r} · {r} = {=r*r}; P = {=r*r} / {=n*n} = {y} %"]],
      { figure: (u, f) => { const s = f.svg(300, 220), k = Math.min(18, 170 / u.n), x0 = 90, y0 = 20; for (let i = 0; i < u.n; i++) for (let j = 0; j < u.n; j++) s.add(f.rect(x0 + j * k, y0 + i * k, k, k, i < u.r && j < u.r ? "liq2" : "liq"), f.rect(x0 + j * k, y0 + i * k, k, k, "thin")); s.add(f.rect(x0, y0, u.n * k, u.n * k, "ln"), et(f, x0 - 8, y0 + (u.n * k) / 2 + 4, dil(f, "1. çekiliş", "1st draw", "1. Zug"), { size: 10, a: "end" }), et(f, x0 + (u.n * k) / 2, y0 + u.n * k + 16, dil(f, "2. çekiliş", "2nd draw", "2. Zug"), { size: 10 })); return s; } }),
    // 5: hileli zar
    K({ i: ar(1, 3) }, "pick(i, 50, 75, 80)", ["pick(i, 10, 5, 4)", "pick(i, 20, 30, 40)", "pick(i, 50, 75, 80) - 10", "pick(i, 60, 80, 85)"], [],
      ["Hileli bir zarda 6 gelme olasılığı, diğer yüzlerin her birinin gelme olasılığının {=pick(i,5,15,20)} katıdır; diğer beş yüzün olasılıkları eşittir (şekil). Bu zarda 6 gelme olasılığı yüzde kaçtır?", "On a loaded die, rolling a 6 is {=pick(i,5,15,20)} times as likely as each of the other faces, which are equally likely (figure). What is the probability, in percent, of rolling a 6?", "Bei einem gezinkten Würfel ist eine 6 {=pick(i,5,15,20)}-mal so wahrscheinlich wie jede der anderen, untereinander gleich wahrscheinlichen Seiten (Abbildung). Wie groß ist die Wahrscheinlichkeit für eine 6 in Prozent?"],
      [["Diğer yüzlerin olasılığı p ise 5p + {=pick(i,5,15,20)}p = 1", "If each other face has probability p: 5p + {=pick(i,5,15,20)}p = 1", "Hat jede andere Seite die Wahrscheinlichkeit p: 5p + {=pick(i,5,15,20)}p = 1"], ["p = 1/{=5+pick(i,5,15,20)}; P(6) = {=pick(i,5,15,20)}/{=5+pick(i,5,15,20)} = %{y}", "p = 1/{=5+pick(i,5,15,20)}; P(6) = {=pick(i,5,15,20)}/{=5+pick(i,5,15,20)} = {y}%", "p = 1/{=5+pick(i,5,15,20)}; P(6) = {=pick(i,5,15,20)}/{=5+pick(i,5,15,20)} = {y} %"]],
      { figure: (u, f) => { const m = [5, 15, 20][u.i - 1], s = f.svg(300, 140), W = 240, w = (W * m) / (5 + m), e = (W - w) / 5; for (let k = 0; k < 5; k++) s.add(f.rect(30 + k * e, 40, e, 34, "liq"), f.rect(30 + k * e, 40, e, 34, "ln"), et(f, 30 + k * e + e / 2, 90, String(k + 1), { size: 10 })); s.add(f.rect(30 + 5 * e, 40, w, 34, "liq2"), f.rect(30 + 5 * e, 40, w, 34, "ln"), et(f, 30 + 5 * e + w / 2, 62, "6: " + m + "p", { size: 11, cls: "b" }), et(f, 30 + 2.5 * e, 30, "p", { size: 11 }), et(f, 150, 124, dil(f, "bütün çubuk: 1", "whole bar: 1", "ganzer Balken: 1"), { size: 11, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-9-olasilik-oyun-zor", "mat-olasilik", 9, 3, [
    // 1: çarkta iki bölgenin olasılık oranı
    K({ a: v(30, 40, 45, 60), k: ar(2, 5) }, "k", ["k + 1", "a * k", "k - 1", "2 * k"], ["a + a * k < 360", "k - 1 > 0", "2 * k != k + 1"],
      ["Bir çarkta A bölgesinin merkez açısı {a}°, B bölgesinin merkez açısı {=a*k}° dir (şekil). Okun B'de durma olasılığı A'da durma olasılığının kaç katıdır?", "On a spinner region A has a central angle of {a}° and region B of {=a*k}° (figure). How many times as likely is the arrow to stop on B as on A?", "Auf einem Glücksrad hat Bereich A den Mittelpunktswinkel {a}° und Bereich B {=a*k}° (Abbildung). Wie viel Mal so wahrscheinlich bleibt der Pfeil auf B wie auf A stehen?"],
      [["Olasılıklar açılarla orantılıdır: P(B) / P(A) = {=a*k} / {a}", "Probabilities are proportional to the angles: P(B) / P(A) = {=a*k} / {a}", "Wahrscheinlichkeiten sind proportional zu den Winkeln: P(B) / P(A) = {=a*k} / {a}"], ["= {y}", "= {y}", "= {y}"]],
      { figure: (u, f) => cark(f, [[u.a, "liq2", "A"], [u.a * u.k, "liq3", "B"], [360 - u.a - u.a * u.k, "liq", ""]]) }),
    // 2: çekilip dışarı konan bilyeden sonra
    K({ i: ar(1, 6) }, "pick(i, 30, 40, 20, 35, 60, 24)", ["pick(i, 40, 50, 25, 40, 64, 28)", "pick(i, 70, 60, 80, 65, 40, 76)", "pick(i, 30, 40, 20, 35, 60, 24) + 10", "pick(i, 3, 4, 2, 7, 15, 6)"], [],
      ["Bir torbada {=pick(i,4,5,3,8,16,7)} kırmızı ve {=pick(i,7,6,8,13,10,19)} mavi bilye var. Önce bir kırmızı bilye çekilip torbaya geri konmuyor. Sonra çekilen bilyenin kırmızı olma olasılığı yüzde kaçtır (şekil)?", "A bag holds {=pick(i,4,5,3,8,16,7)} red and {=pick(i,7,6,8,13,10,19)} blue marbles. First a red marble is drawn and not put back. What is the probability, in percent, that the next marble drawn is red (figure)?", "Ein Beutel enthält {=pick(i,4,5,3,8,16,7)} rote und {=pick(i,7,6,8,13,10,19)} blaue Murmeln. Zuerst wird eine rote gezogen und nicht zurückgelegt. Mit welcher Wahrscheinlichkeit in Prozent ist die nächste Murmel rot (Abbildung)?"],
      [["Kalanlar: {=pick(i,3,4,2,7,15,6)} kırmızı, {=pick(i,7,6,8,13,10,19)} mavi; toplam {=pick(i,10,10,10,20,25,25)}", "Left: {=pick(i,3,4,2,7,15,6)} red, {=pick(i,7,6,8,13,10,19)} blue; total {=pick(i,10,10,10,20,25,25)}", "Übrig: {=pick(i,3,4,2,7,15,6)} rot, {=pick(i,7,6,8,13,10,19)} blau; zusammen {=pick(i,10,10,10,20,25,25)}"], ["P = {=pick(i,3,4,2,7,15,6)} / {=pick(i,10,10,10,20,25,25)} = %{y}", "P = {=pick(i,3,4,2,7,15,6)} / {=pick(i,10,10,10,20,25,25)} = {y}%", "P = {=pick(i,3,4,2,7,15,6)} / {=pick(i,10,10,10,20,25,25)} = {y} %"]],
      { figure: (u, f) => torba(f, [[[4, 5, 3, 8, 16, 7][u.i - 1], "liq2", dil(f, "kırmızı", "red", "rot")], [[7, 6, 8, 13, 10, 19][u.i - 1], "liq", dil(f, "mavi", "blue", "blau")]], dil(f, "önce 1 kırmızı dışarı", "first 1 red removed", "zuerst 1 rote entfernt")) }),
    // 3: ayrık olmayan iki olayın birleşimi
    K({ p: ar(20, 60, 5), q: ar(20, 60, 5), r: ar(5, 15, 5) }, "p + q - r", ["p + q", "p + q - 2 * r", "p * q / 100", "100 - r"], ["p + q - r <= 100", "r < p", "r < q", "p + q <= 100", "(p * q) % 100 == 0", "p * q / 100 != p + q - 2 * r"],
      ["Bir sınıftaki öğrencilerin %{p} i satranç, %{q} i müzik kulübünde; %{r} i ise iki kulübe birden gidiyor (şekil). Rastgele seçilen bir öğrencinin en az bir kulübe gitme olasılığı yüzde kaçtır?", "In a class {p}% of the students are in the chess club and {q}% in the music club; {r}% are in both (figure). What is the probability, in percent, that a randomly chosen student is in at least one club?", "In einer Klasse sind {p} % im Schachclub und {q} % im Musikclub; {r} % sind in beiden (Abbildung). Mit welcher Wahrscheinlichkeit in Prozent ist ein zufällig gewählter Schüler in mindestens einem Club?"],
      [["P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"], ["{p} + {q} − {r} = {y}", "{p} + {q} − {r} = {y}", "{p} + {q} − {r} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 170); s.add(f.circle(115, 80, 60, "liq"), f.circle(185, 80, 60, "liq2"), f.circle(115, 80, 60, "ln"), f.circle(185, 80, 60, "ln"), et(f, 85, 84, yuz(f, u.p - u.r), { size: 12, cls: "b" }), et(f, 150, 84, yuz(f, u.r), { size: 12, cls: "b" }), et(f, 215, 84, yuz(f, u.q - u.r), { size: 12, cls: "b" }), et(f, 70, 14, dil(f, "satranç", "chess", "Schach"), { size: 11 }), et(f, 230, 14, dil(f, "müzik", "music", "Musik"), { size: 11 }), et(f, 150, 162, dil(f, "dışarıda: hiçbiri", "outside: neither", "außen: keiner"), { size: 11, cls: "mut" })); return s; } }),
    // 4: zar atışında beklenen sayı
    K({ m: ar(2, 20) }, "m * 10", ["m * 60", "m * 6", "m * 10 + 10", "m * 20"], [],
      ["Adil bir zar {=60*m} kez atılıyor. Üst yüze 4 gelmesinin kaç kez beklendiğini bulunuz (şekil).", "A fair die is rolled {=60*m} times. How many times is a 4 expected (figure)?", "Ein fairer Würfel wird {=60*m}-mal geworfen. Wie oft ist eine 4 zu erwarten (Abbildung)?"],
      [["P(4) = 1/6", "P(4) = 1/6", "P(4) = 1/6"], ["{=60*m} · 1/6 = {y}", "{=60*m} · 1/6 = {y}", "{=60*m} · 1/6 = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 130); for (let i = 1; i <= 6; i++) { const x = 20 + (i - 1) * 45; s.add(f.rect(x, 24, 38, 38, i === 4 ? "liq2" : "liq"), f.rect(x, 24, 38, 38, "ln"), et(f, x + 19, 48, String(i), { size: 14, cls: "b" }), et(f, x + 19, 84, "1/6", { size: 11 })); } s.add(et(f, 150, 118, dil(f, (60 * u.m) + " atış", (60 * u.m) + " rolls", (60 * u.m) + " Würfe"), { size: 11, cls: "mut" })); return s; } }),
    // 5: kazanma şansını eşitleyen kural
    K({ n: v(10, 20, 30) }, "n / 2", ["n / 2 + 1", "n / 2 - 1", "n", "n / 5"], ["n / 5 != n / 2 - 1"],
      ["1, 2, …, {n} numaralı kartlardan biri çekiliyor. Ali, çekilen sayı k ya da daha küçükse; Ece, k'dan büyükse kazanıyor. İkisinin kazanma olasılığının eşit olması için k kaç olmalıdır (şekil)?", "One of the cards numbered 1 to {n} is drawn. Ali wins if the number is k or less, Ece wins if it is greater than k. What must k be for both to have equal chances (figure)?", "Eine der Karten mit den Nummern 1 bis {n} wird gezogen. Ali gewinnt bei k oder weniger, Ece bei mehr als k. Wie groß muss k sein, damit beide gleiche Chancen haben (Abbildung)?"],
      [["Ali için k kart, Ece için {n} − k kart uygun", "k cards favour Ali and {n} − k favour Ece", "k Karten für Ali, {n} − k für Ece"], ["k = {n} − k ⇒ k = {y}", "k = {n} − k ⇒ k = {y}", "k = {n} − k ⇒ k = {y}"]],
      { figure: (u, f) => kartlar(f, Math.min(u.n, 30), null, dil(f, "Ali: 1 … k · Ece: k + 1 … " + u.n, "Ali: 1 … k · Ece: k + 1 … " + u.n, "Ali: 1 … k · Ece: k + 1 … " + u.n)) }),
  ]);
})();
