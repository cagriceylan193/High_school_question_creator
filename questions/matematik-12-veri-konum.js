// MATEMATİK · 12. sınıf (Maarif MAT.12.5 Hazır Veriler Üzerinde Çalışma): bir değerin veri içindeki konumu.
// Yüzdelik sıra, kutu grafiği ve çeyrekler açıklığı, en üst dilimin sınırı, frekans tablosundan sıra, standart puan,
// iki sınavda standart puanla karşılaştırma, aykırı değer sınırı, gruplanmış veride birikimli yüzde, birleşen sınıflarda
// yüzdelik sıra, doğrusal dönüşümde yayılım, iki kutu grafiğinin karşılaştırılması ve eşit puanlarda yüzdelik sıra;
// açık uçlu (#305). Veriler uydurmadır; metinler ve şekiller bu proje için özgündür. Her kurgu ayrı bir veri düzenidir.
// Cevapları tools/solvers-matematik-12-veri-konum.js öğrencileri tek tek dizip sayarak ve sıralayarak bağımsız bulur.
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
  // kutu grafiği: gruplar [[ad, min, Q1, ortanca, Q3, max]], ortak eksen; etiket: beş sayı yazılsın mı
  const kutu = (f, gruplar, { birim, etiket = true, isaret } = {}) => {
    const W = 320, satir = 64, H = gruplar.length * satir + 50, s = f.svg(W, H), tum = gruplar.flatMap((g) => g.slice(1)), lo = Math.min(...tum), hi = Math.max(...tum, isaret || 0);
    const pay = (hi - lo) * 0.08 || 1, a = lo - pay, b = hi + pay, x0 = gruplar.length > 1 ? 44 : 16, x1 = W - 16, X = (t) => x0 + ((t - a) / (b - a)) * (x1 - x0), y0 = H - 32;
    s.add(f.arrow(x0 - 6, y0, W - 4, y0, "ln", 7), et(f, W - 8, y0 + 18, birim || "", { size: 11, cls: "mut", a: "end" }));
    gruplar.forEach(([ad, mn, q1, md, q3, mx], i) => { const y = 14 + i * satir + 14;
      s.add(f.line(X(mn), y + 10, X(q1), y + 10, "ln"), f.line(X(q3), y + 10, X(mx), y + 10, "ln"), f.line(X(mn), y + 2, X(mn), y + 18, "ln"), f.line(X(mx), y + 2, X(mx), y + 18, "ln"));
      s.add(f.rect(X(q1), y, X(q3) - X(q1), 20, "liq"), f.rect(X(q1), y, X(q3) - X(q1), 20, "ln"), f.line(X(md), y, X(md), y + 20, "ln"));
      if (gruplar.length > 1) s.add(et(f, 4, y + 14, ad, { size: 12, cls: "b", a: "start" }));
      if (etiket) [mn, q1, md, q3, mx].forEach((t, j) => s.add(et(f, X(t), j % 2 ? y - 8 : y + 34, f.n(t), { size: 10, halo: true }))); });
    if (isaret) s.add(f.line(X(isaret), 8, X(isaret), y0, "dash"), et(f, X(isaret), y0 + 14, f.n(isaret), { size: 10, cls: "b" }));
    return s;
  };
  // standart puan şeridi: ortalama ve ±1, ±2 standart sapma çentikleri; x: işaretli puan (yoksa "?")
  const zserit = (f, m, sd, x, { birim, ad } = {}) => {
    const W = 320, H = 104, s = f.svg(W, H), lo = m - 3 * sd, hi = m + 3 * sd, x0 = 16, x1 = W - 16, X = (t) => x0 + ((t - lo) / (hi - lo)) * (x1 - x0), y0 = 58;
    s.add(f.arrow(x0 - 8, y0, W - 4, y0, "ln", 7));
    [-2, -1, 0, 1, 2].forEach((k) => s.add(f.line(X(m + k * sd), y0 - 5, X(m + k * sd), y0 + 5, k ? "thin" : "ln"), et(f, X(m + k * sd), y0 + 20, f.n(m + k * sd), { size: 10, cls: k ? undefined : "b" })));
    s.add(et(f, X(m), y0 + 36, dil(f, "ortalama", "mean", "Mittelwert"), { size: 10, cls: "mut" }), f.line(X(m), y0 - 14, X(m + sd), y0 - 14, "ln"), et(f, X(m + sd / 2), y0 - 21, dil(f, "1 std. sapma", "1 std. dev.", "1 Std.-abw."), { size: 10, cls: "mut" }));
    if (x !== undefined) s.add(f.dot(X(x), y0, 5), et(f, X(x), y0 - 30, (ad ? ad + ": " : "") + f.n(x), { size: 11, cls: "b", halo: true }));
    if (birim) s.add(et(f, W - 8, y0 + 36, birim, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // öğrenci noktaları: N daire, ilk k dolu (puanı düşük olanlar), sıradaki biri vurgulu
  const noktalar = (f, N, k, { not } = {}) => {
    const sira = N <= 25 ? 5 : 10, satir = Math.ceil(N / sira), W = 320, r = 9, ara = 26, H = satir * ara + (not ? 30 : 12), s = f.svg(W, H), x0 = (W - (sira - 1) * ara) / 2;
    for (let i = 0; i < N; i++) { const x = x0 + (i % sira) * ara, y = 14 + Math.floor(i / sira) * ara; s.add(f.circle(x, y, r, i < k ? "liq" : i === k ? "liq2" : "obj"), f.circle(x, y, r, "ln")); }
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // yüzde şeridi, üç parça; yüzdesi 0 olan parça (tek kişi) kalın çizgiyle gösterilir; sayi: kişi sayıları
  // adlar: ilk parça solda, son parça sağda çubuğun altında, orta parça çubuğun üstünde
  const bolum3 = (f, parcalar, { sayi } = {}) => {
    const W = 320, H = 96, s = f.svg(W, H), x0 = 10, w = W - 20, renk = ["liq", "liq3", "liq2"], son = parcalar.length - 1;
    let x = x0;
    parcalar.forEach(([ad, p], i) => { const en = (w * p) / 100, orta = x + en / 2, yazi = sayi ? ad + ": " + f.n(sayi[i]) : ad;
      if (p > 0) s.add(f.rect(x, 34, en, 30, renk[i]));
      if (p > 0 && en >= 40) s.add(et(f, orta, 54, yz0(f, Math.round(p * 10) / 10), { size: 11, cls: "b" }));
      if (p === 0) s.add(f.line(x, 26, x, 72, "ln"), f.line(x + 1, 26, x + 1, 72, "ln"));
      if (i === 0) s.add(et(f, x0 + 2, 86, yazi, { size: 11, a: "start" }));
      else if (i === son) s.add(et(f, x0 + w - 2, 86, yazi, { size: 11, a: "end" }));
      else s.add(et(f, Math.max(70, Math.min(W - 70, orta)), 20, yazi, { size: 11, cls: "b" }), f.line(orta, 24, orta, 34, "thin"));
      x += en; });
    s.add(f.rect(x0, 34, w, 30, "ln"));
    return s;
  };
  // doğrusal dönüşüm (önce ekle, sonra çarp): a ve b, (a + c) · k ve (b + c) · k olur
  const donusum = (f, a, b, c, k) => donusumGenel(f, [a, b], [(a + c) * k, (b + c) * k]);
  // doğrusal dönüşüm (önce çarp, sonra ekle): a ve b, k · a + c ve k · b + c olur
  const donusum2 = (f, a, b, k, c) => donusumGenel(f, [a, b], [k * a + c, k * b + c]);
  const donusumGenel = (f, once, sonra) => {
    const W = 320, H = 130, s = f.svg(W, H), lo = Math.min(...once, ...sonra) - 6, hi = Math.max(...once, ...sonra) + 6, x0 = 60, x1 = W - 14, X = (t) => x0 + ((t - lo) / (hi - lo)) * (x1 - x0);
    [[dil(f, "önce", "before", "vorher"), 40, once, f.n(once[1] - once[0])], [dil(f, "sonra", "after", "nachher"), 100, sonra, "?"]].forEach(([ad, y, [p, q], d]) => {
      s.add(f.arrow(x0 - 4, y, W - 4, y, "ln", 7), et(f, 6, y + 4, ad, { size: 11, cls: "b", a: "start" }), f.dot(X(p), y, 4), f.dot(X(q), y, 4), et(f, X(p), y + 17, f.n(p), { size: 10 }), et(f, X(q), y + (X(q) - X(p) < 26 ? 30 : 17), f.n(q), { size: 10 }));
      s.add(f.line(X(p), y - 12, X(q), y - 12, "ln"), f.line(X(p), y - 16, X(p), y - 8, "ln"), f.line(X(q), y - 16, X(q), y - 8, "ln"), et(f, (X(p) + X(q)) / 2, y - 17, d, { size: 11, cls: "b" })); });
    return s;
  };

  // ---------- 1) kolay ----------
  kalip("mat-12-veri-konum-kolay", "mat-veri", 12, 1, [
    // 1: yüzdelik sıra = kendisinden düşük olanların yüzdesi
    K({ N: v(20, 25, 40, 50), k: ar(5, 45) }, "100 * k / N", ["100 * (k + 1) / N", "k", "100 - 100 * k / N", "100 * (N - k - 1) / N"], ["k < N - 1", "(100 * k) % N == 0"],
      ["Bir sınıftaki {N} öğrencinin deneme puanları sıralanmıştır. Şekildeki her daire bir öğrencidir; açık renkli daireler Ece'den düşük puan alanları, ayrı renkteki daire Ece'yi gösterir. Kimse Ece ile aynı puanı almamıştır. Ece'nin yüzdelik sırası kaçtır?", "The mock exam scores of the {N} students in a class have been ranked. Each circle in the figure is a student; the shaded circles are those who scored lower than Ece, and the circle in a different colour is Ece. Nobody scored the same as Ece. What is Ece's percentile rank?", "Die Probeprüfungspunkte der {N} Schüler einer Klasse wurden geordnet. Jeder Kreis ist ein Schüler; die schattierten Kreise haben weniger Punkte als Ece, der andersfarbige Kreis ist Ece. Niemand hat dieselbe Punktzahl wie Ece. Welchen Prozentrang hat Ece?"],
      [["Ece'den düşük: {k} öğrenci", "Lower than Ece: {k} students", "Weniger als Ece: {k} Schüler"], "100 · {k} / {N} = {y}"],
      { figure: (u, f) => noktalar(f, u.N, u.k) }),
    // 2: kutu grafiğinden çeyrekler açıklığı
    K({ mn: ar(20, 35), d1: ar(5, 15), d2: ar(4, 12), d3: ar(4, 12), d4: ar(5, 15), q1: "mn + d1", md: "q1 + d2", q3: "md + d3", mx: "q3 + d4" }, "q3 - q1", ["mx - mn", "q3 - md", "md - q1", "mx - q3"], [],
      ["Kutu grafiğinde bir kulüpteki gençlerin bir haftada kitap okumaya ayırdığı süreler (dakika/gün) özetlenmiştir. Çeyrekler açıklığı kaç dakikadır?", "The box plot summarizes how many minutes a day the young people in a club spent reading books over a week. What is the interquartile range in minutes?", "Der Kastengraf fasst zusammen, wie viele Minuten am Tag die Jugendlichen eines Clubs in einer Woche mit Lesen verbrachten. Wie groß ist der Interquartilsabstand in Minuten?"],
      [["Kutunun kenarları Q1 = {q1} ve Q3 = {q3}", "The box edges are Q1 = {q1} and Q3 = {q3}", "Die Kastenränder sind Q1 = {q1} und Q3 = {q3}"], "{q3} − {q1} = {y}"],
      { unit: "dk", figure: (u, f) => kutu(f, [["", u.mn, u.q1, u.md, u.q3, u.mx]], { birim: dil(f, "dakika/gün", "minutes/day", "Minuten/Tag") }) }),
    // 3: en yüksek yüzde 20'nin alt sınırı
    K({ a1: ar(40, 50), d2: ar(1, 6), d3: ar(1, 6), d4: ar(1, 6), d5: ar(1, 6), d6: ar(1, 6), d7: ar(1, 6), d8: ar(1, 6), d9: ar(1, 6), d10: ar(1, 6),
        a2: "a1 + d2", a3: "a2 + d3", a4: "a3 + d4", a5: "a4 + d5", a6: "a5 + d6", a7: "a6 + d7", a8: "a7 + d8", a9: "a8 + d9", a10: "a9 + d10" }, "a9", ["a8", "a10", "round((a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8 + a9 + a10) / 10)", "a7"], [],
      ["Tabloda bir yüzme takımına katılmak isteyen 10 adayın dayanıklılık testi puanları verilmiştir. Takıma puanı en yüksek yüzde 20'lik dilimde olan adaylar alınacaktır. Takıma girmek için en az kaç puan gerekir?", "The table gives the endurance test scores of 10 candidates for a swimming team. The team takes the candidates whose scores are in the top 20 percent. What is the lowest score that gets a candidate onto the team?", "Die Tabelle zeigt die Ausdauerpunkte von 10 Bewerbern für ein Schwimmteam. Aufgenommen werden die Bewerber in den oberen 20 Prozent. Welche Punktzahl reicht mindestens für die Aufnahme?"],
      [["10 adayın yüzde 20'si 2 aday", "20 percent of 10 candidates is 2 candidates", "20 Prozent von 10 Bewerbern sind 2 Bewerber"], ["Sıralanınca en yüksek iki puan {a10} ve {a9}; sınır {y}", "Sorted, the two highest scores are {a10} and {a9}; the cutoff is {y}", "Sortiert sind die zwei höchsten {a10} und {a9}; die Grenze ist {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "aday", "cand.", "Bew."), "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], [dil(f, "puan", "score", "Punkte"), u.a4, u.a9, u.a1, u.a6, u.a3, u.a7, u.a2, u.a10, u.a5, u.a8]], { ilk: 56, en: 25, ust: 11 }) }),
    // 4: frekans tablosundan en iyi sıra
    K({ c5: ar(3, 9), c4: ar(5, 14), c3: ar(6, 15), c2: ar(3, 10), c1: ar(1, 6) }, "c5 + 1", ["c5", "c4 + c5", "c4 + 1", "c4 + c5 + 1"], ["c4 != c5", "c4 > 1"],
      ["Tabloda bir kurstaki öğrencilerin proje notları (1–5) ve her notu alan öğrenci sayısı verilmiştir. Öğrenciler nota göre büyükten küçüğe sıralanıyor. 4 alan bir öğrenci bu sıralamada en iyi hâlde kaçıncı olabilir?", "The table gives the project grades (1–5) in a course and how many students got each grade. The students are ranked from the highest grade down. At best, what place can a student with a 4 have in this ranking?", "Die Tabelle zeigt die Projektnoten (1–5) eines Kurses und wie viele Schüler jede Note bekamen. Die Schüler werden von der besten Note abwärts gereiht. Welchen Platz kann ein Schüler mit einer 4 bestenfalls haben?"],
      [["Önde yalnız 5 alanlar olabilir: {c5} öğrenci", "Only those with a 5 can be ahead: {c5} students", "Nur die mit einer 5 können vorne sein: {c5} Schüler"], "{c5} + 1 = {y}"],
      { figure: (u, f) => tablo(f, [[dil(f, "not", "grade", "Note"), 5, 4, 3, 2, 1], [dil(f, "öğrenci", "students", "Schüler"), u.c5, u.c4, u.c3, u.c2, u.c1]], { ilk: 76, en: 46 }) }),
    // 5: standart puan
    K({ m: ar(50, 70), sd: v(4, 5, 6, 8, 10), z: v(1, 2, 3), x: "m + z * sd" }, "z", ["x - m", "z + 1", "round(x / sd)", "sd"], ["z != sd"],
      ["Bir okulda kaydedilen 60 metre koşu sürelerinden hesaplanan bir hız puanının ortalaması {m}, standart sapması {sd} bulunmuştur. Şekilde Umut'un puanı işaretlenmiştir. Umut'un puanı ortalamanın kaç standart sapma üstündedir?", "A speed score computed from a school's recorded 60-metre sprint times has a mean of {m} and a standard deviation of {sd}. The figure marks Umut's score. How many standard deviations above the mean is Umut's score?", "Ein aus den 60-Meter-Laufzeiten einer Schule berechneter Tempowert hat den Mittelwert {m} und die Standardabweichung {sd}. Die Abbildung markiert Umuts Wert. Wie viele Standardabweichungen liegt Umuts Wert über dem Mittelwert?"],
      [["Fark: {x} − {m} = {=x-m}", "Difference: {x} − {m} = {=x-m}", "Differenz: {x} − {m} = {=x-m}"], "{=x-m} / {sd} = {y}"],
      { figure: (u, f) => zserit(f, u.m, u.sd, u.x, { ad: "Umut" }) }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-veri-konum-orta", "mat-veri", 12, 2, [
    // 1: iki sınavda aynı standart puan
    K({ m1: ar(50, 65), s1: v(8, 10, 12), m2: ar(40, 60), s2: v(5, 6, 8), z: v(1, 1.5, 2), x2: "m2 + z * s2" }, "m1 + z * s1", ["x2", "m1 + z * s2", "m1 + s1", "m1 + 2 * z * s1"], ["(z * s1) % 1 == 0", "(z * s2) % 1 == 0", "s1 != s2"],
      ["Tabloda bir deneme sınavının matematik ve fizik bölümlerinin ortalaması ve standart sapması verilmiştir. Deniz fizikte {x2} almıştır. Deniz matematikte, fizikteki ile aynı standart puanı almak için kaç puan almalıydı?", "The table gives the mean and standard deviation of the maths and physics parts of a mock exam. Deniz scored {x2} in physics. What maths score would have given Deniz the same standard score as in physics?", "Die Tabelle zeigt Mittelwert und Standardabweichung des Mathematik- und Physikteils einer Probeprüfung. Deniz erreichte in Physik {x2} Punkte. Wie viele Punkte hätte Deniz in Mathematik für denselben Standardwert wie in Physik gebraucht?"],
      [["Fizik: z = ({x2} − {m2}) / {s2} = {z}", "Physics: z = ({x2} − {m2}) / {s2} = {z}", "Physik: z = ({x2} − {m2}) / {s2} = {z}"], "{m1} + {z} · {s1} = {y}"],
      { figure: (u, f) => tablo(f, [["", dil(f, "ortalama", "mean", "Mittelwert"), dil(f, "std. sapma", "std. dev.", "Std.-abw.")], [dil(f, "matematik", "maths", "Mathe"), u.m1, u.s1], [dil(f, "fizik", "physics", "Physik"), u.m2, u.s2]], { ilk: 96, en: 104 }) }),
    // 2: kutu grafiğinde aykırı değer sınırı
    K({ mn: ar(10, 20), d1: ar(4, 10), d2: ar(2, 8), d3: ar(2, 8), d4: ar(4, 12), q1: "mn + d1", md: "q1 + d2", iqr: v(8, 10, 12, 14, 16), q3: "q1 + iqr", mx: "q3 + d4" }, "q3 + 1.5 * iqr", ["q3 + iqr", "mx", "q3 + 3 * iqr", "1.5 * q3"], ["md < q3", "mx < q3 + 1.5 * iqr"],
      ["Kutu grafiğinde bir apartmandaki dairelerin aylık su tüketimi (m³) özetlenmiştir. Yönetim, Q3 + 1,5 · (Q3 − Q1) değerini aşan tüketimleri \"olağan dışı\" sayıp kaçak araştırması yapacaktır. Bu sınır kaç m³'tür?", "The box plot summarizes the monthly water use (m³) of the flats in a building. The management will treat any use above Q3 + 1.5 · (Q3 − Q1) as unusual and check for a leak. What is this limit in m³?", "Der Kastengraf fasst den monatlichen Wasserverbrauch (m³) der Wohnungen eines Hauses zusammen. Die Verwaltung wertet jeden Verbrauch über Q3 + 1,5 · (Q3 − Q1) als auffällig und sucht nach Lecks. Wie viele m³ beträgt diese Grenze?"],
      [["Q3 − Q1 = {q3} − {q1} = {iqr}", "Q3 − Q1 = {q3} − {q1} = {iqr}", "Q3 − Q1 = {q3} − {q1} = {iqr}"], "{q3} + 1,5 · {iqr} = {y}"],
      { unit: "m³", figure: (u, f) => kutu(f, [["", u.mn, u.q1, u.md, u.q3, u.mx]], { birim: dil(f, "su (m³/ay)", "water (m³/month)", "Wasser (m³/Monat)") }) }),
    // 3: yüzdelik sıradan daha yüksek puanlı kişi sayısı
    K({ N: v(200, 400, 500, 800), p: v(60, 70, 75, 80, 90), alt: "N * p / 100" }, "N - alt - 1", ["alt", "N - alt", "N * (100 - p) / 100 + 1", "alt - 1"], ["(N * p) % 100 == 0"],
      ["Bir okulun {N} öğrencisinin katıldığı bir bilgi yarışmasında Melis'in yüzdelik sırası {p} olmuştur: öğrencilerin yüzde {p} kadarı Melis'ten düşük puan almıştır. Kimse Melis ile aynı puanı almamıştır. Kaç öğrenci Melis'ten yüksek puan almıştır?", "In a quiz taken by {N} students of a school, Melis's percentile rank was {p}: {p} percent of the students scored lower than Melis. Nobody scored the same as Melis. How many students scored higher than Melis?", "Bei einem Wissensquiz mit {N} Schülern einer Schule hatte Melis den Prozentrang {p}: {p} Prozent der Schüler hatten weniger Punkte. Niemand hatte dieselbe Punktzahl wie Melis. Wie viele Schüler hatten mehr Punkte als Melis?"],
      [["Düşük alan: {N} · {p} / 100 = {alt}", "Lower: {N} · {p} / 100 = {alt}", "Weniger: {N} · {p} / 100 = {alt}"], ["Melis de çıkarılır: {N} − {alt} − 1 = {y}", "Melis is removed too: {N} − {alt} − 1 = {y}", "Melis selbst zählt nicht: {N} − {alt} − 1 = {y}"]],
      { figure: (u, f) => bolum3(f, [[dil(f, "düşük puan", "lower", "weniger"), u.p], [dil(f, "Melis", "Melis", "Melis"), 0], [dil(f, "yüksek puan", "higher", "mehr"), 100 - u.p]]) }),
    // 4: gruplanmış veride bir puanın altındakilerin yüzdesi
    K({ f1: ar(2, 10), f2: ar(4, 14), f3: ar(6, 18), f4: ar(4, 14), f5: ar(2, 8), N: "f1 + f2 + f3 + f4 + f5" }, "100 * (f1 + f2 + f3) / N", ["100 * (f1 + f2) / N", "100 * f3 / N", "100 * (f4 + f5) / N", "f1 + f2 + f3"], ["(100 * (f1 + f2 + f3)) % N == 0"],
      ["Histogramda bir sınavdaki puanlar 20'şer puanlık gruplarla verilmiştir. Öğrencilerin yüzde kaçı 60 puanın altında kalmıştır?", "The histogram gives the scores of an exam in groups of 20 points. What percentage of the students scored below 60?", "Das Histogramm zeigt die Punkte einer Prüfung in Gruppen zu 20 Punkten. Wie viel Prozent der Schüler blieben unter 60 Punkten?"],
      [["Toplam: {N} öğrenci; 60 altı: {f1} + {f2} + {f3} = {=f1+f2+f3}", "Total: {N} students; below 60: {f1} + {f2} + {f3} = {=f1+f2+f3}", "Insgesamt: {N} Schüler; unter 60: {f1} + {f2} + {f3} = {=f1+f2+f3}"], "100 · {=f1+f2+f3} / {N} = {y}"],
      { unit: "%", figure: (u, f) => sutun(f, ["0–20", "20–40", "40–60", "60–80", "80–100"], [u.f1, u.f2, u.f3, u.f4, u.f5], { birim: dil(f, "öğrenci", "students", "Schüler"), not: dil(f, "puan", "score", "Punkte") }) }),
    // 5: standart puandan ham puan sınırı
    K({ m: ar(55, 70), sd: v(6, 8, 10, 12), z: v(1.5, 2) }, "m + z * sd", ["m + sd", "m + 2.5 * sd", "z * m", "m + z"], ["(z * sd) % 1 == 0"],
      ["Bir bursa başvurusunda adayların sınav puanlarının ortalaması {m}, standart sapması {sd} olarak açıklanmıştır. Standart puanı en az {z} olan adaylar ikinci aşamaya çağrılacaktır. İkinci aşamaya çağrılmak için en az kaç puan gerekir?", "For a scholarship application, the exam scores had a mean of {m} and a standard deviation of {sd}. Candidates with a standard score of at least {z} will be invited to the second stage. What is the lowest score that gets an invitation?", "Bei einer Stipendienbewerbung hatten die Prüfungspunkte den Mittelwert {m} und die Standardabweichung {sd}. Bewerber mit einem Standardwert von mindestens {z} kommen in die zweite Runde. Welche Punktzahl reicht mindestens dafür?"],
      ["{m} + {z} · {sd} = {y}"],
      { figure: (u, f) => zserit(f, u.m, u.sd, undefined, { birim: dil(f, "puan", "score", "Punkte") }) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-veri-konum-zor", "mat-veri", 12, 3, [
    // 1: iki şube birleşince yüzdelik sıra
    K({ nA: v(20, 25, 30), nB: v(20, 25, 30, 45), kA: ar(8, 20), kB: ar(8, 30) }, "100 * (kA + kB) / (nA + nB)", ["100 * kA / nA", "100 * kB / nB", "round((100 * kA / nA + 100 * kB / nB) / 2)", "100 * kA / (nA + nB)"], ["kA < nA", "kB < nB", "(100 * (kA + kB)) % (nA + nB) == 0", "(100 * kA) % nA == 0", "(100 * kB) % nB == 0"],
      ["Tabloda A şubesinden Selin'in bir sınavdaki durumu ve B şubesinin aynı sınavdaki sonuçları verilmiştir. Selin kendi şubesinde {kA} kişiden, B şubesinde ise {kB} kişiden yüksek puan almıştır; kimse onunla aynı puanı almamıştır. İki şube tek listede sıralanırsa Selin'in yüzdelik sırası kaç olur?", "The table shows where Selin from class A stood in an exam and class B's results in the same exam. Selin scored higher than {kA} people in her own class and higher than {kB} people in class B; nobody had the same score as her. If both classes are ranked on one list, what is Selin's percentile rank?", "Die Tabelle zeigt Selins Stand (Klasse A) in einer Prüfung und die Ergebnisse von Klasse B in derselben Prüfung. Selin hatte mehr Punkte als {kA} Personen ihrer Klasse und als {kB} Personen der Klasse B; niemand hatte dieselbe Punktzahl. Welchen Prozentrang hat Selin, wenn beide Klassen in einer Liste gereiht werden?"],
      [["Selin'den düşük: {kA} + {kB} = {=kA+kB}; toplam {=nA+nB} kişi", "Lower than Selin: {kA} + {kB} = {=kA+kB}; {=nA+nB} people in total", "Weniger als Selin: {kA} + {kB} = {=kA+kB}; insgesamt {=nA+nB} Personen"], "100 · {=kA+kB} / {=nA+nB} = {y}"],
      { figure: (u, f) => tablo(f, [["", dil(f, "kişi", "people", "Personen"), dil(f, "Selin'den düşük", "below Selin", "unter Selin")], [dil(f, "A şubesi", "class A", "Klasse A"), u.nA, u.kA], [dil(f, "B şubesi", "class B", "Klasse B"), u.nB, u.kB]], { ilk: 84, en: 112, ust: 11 }) }),
    // 2: puanlar dönüştürülünce standart sapma
    K({ sd: v(5, 6, 8, 10, 12, 15), c: v(5, 10, 20), k: v(1.2, 1.5, 2) }, "k * sd", ["sd + c", "k * sd + c", "k * (sd + c)", "sd"], ["(k * sd) % 1 == 0"],
      ["Bir sınavda puanların standart sapması {sd} bulunmuştur. Öğretmen önce her puana {c} eklemiş, sonra bütün puanları {k} ile çarpmıştır. Şekilde iki puanın dönüşümden önceki ve sonraki yeri gösterilmiştir. Yeni puanların standart sapması kaçtır?", "The scores in an exam have a standard deviation of {sd}. The teacher first added {c} to every score and then multiplied all scores by {k}. The figure shows where two scores lie before and after the change. What is the standard deviation of the new scores?", "Die Punkte einer Prüfung haben die Standardabweichung {sd}. Die Lehrerin addierte zuerst {c} zu jedem Wert und multiplizierte dann alle Werte mit {k}. Die Abbildung zeigt die Lage zweier Werte vor und nach der Änderung. Wie groß ist die Standardabweichung der neuen Werte?"],
      [["Sabit eklemek yayılımı değiştirmez.", "Adding a constant does not change the spread.", "Eine Konstante zu addieren ändert die Streuung nicht."], ["Çarpmak her uzaklığı {k} katına çıkarır: {k} · {sd} = {y}", "Multiplying makes every distance {k} times as large: {k} · {sd} = {y}", "Multiplizieren macht jeden Abstand {k}-mal so groß: {k} · {sd} = {y}"]],
      { figure: (u, f) => donusum(f, 50, 50 + u.sd, u.c, u.k) }),
    // 3: iki kutu grafiği: B'nin en az yüzde kaçı A'nın ortancasından yüksek
    K({ q: v(1, 3), a1: ar(20, 30), e1: ar(4, 9), e2: ar(3, 8), e3: ar(3, 8), e4: ar(4, 9), g: ar(3, 8), h: ar(3, 8), k1: ar(4, 9), k2: ar(4, 9),
        amd: "a1 + e1 + e2", bq1: "if(q == 1, amd, amd - g - h)", bmd: "bq1 + g", bq3: "bmd + h", bmn: "bq1 - k1", bmx: "bq3 + k2" }, "100 - 25 * q", ["25 * q", "50", "100", "(100 - 25 * q) / 2 + 50"], [],
      ["Kutu grafiklerinde iki fidanlıktaki fidanların boyları (cm) özetlenmiştir. Kesik çizgi A fidanlığının ortancasını gösterir. B fidanlığındaki fidanların en az yüzde kaçının boyu A'nın ortancasına eşit ya da ondan uzundur?", "The box plots summarize the heights (cm) of the saplings in two nurseries. The dashed line shows nursery A's median. At least what percentage of the saplings in nursery B are as tall as A's median or taller?", "Die Kastengrafen fassen die Höhen (cm) der Setzlinge zweier Baumschulen zusammen. Die gestrichelte Linie zeigt den Median von A. Mindestens wie viel Prozent der Setzlinge in B sind mindestens so groß wie der Median von A?"],
      [["A'nın ortancası {amd}; bu değer B'de bir çeyrek sınırına denk gelir.", "A's median is {amd}; in B this value falls on a quartile boundary.", "Der Median von A ist {amd}; in B liegt dieser Wert auf einer Quartilsgrenze."], ["Bu sınırda ya da üstünde B'nin en az %{y} kadarı vardır.", "At least {y}% of B lies at or above this boundary.", "Mindestens {y} % von B liegen auf oder über dieser Grenze."]],
      { unit: "%", figure: (u, f) => kutu(f, [["A", u.a1, u.a1 + u.e1, u.amd, u.amd + u.e3, u.amd + u.e3 + u.e4], ["B", u.bmn, u.bq1, u.bmd, u.bq3, u.bmx]], { birim: dil(f, "boy (cm)", "height (cm)", "Höhe (cm)"), isaret: u.amd }) }),
    // 4: frekans tablosundan en üst yüzde 20'nin sınırı
    K({ c6: ar(6, 14), c7: ar(6, 14), c8: ar(4, 12), c9: ar(3, 9), c10: ar(1, 6), N: "c6 + c7 + c8 + c9 + c10", T: "N / 5" }, "if(c10 >= T, 10, if(c10 + c9 >= T, 9, if(c10 + c9 + c8 >= T, 8, 7)))", ["y + 1", "y - 1", "if(y < 9, y + 2, y - 2)"], ["N % 5 == 0", "c10 < T", "c10 + c9 + c8 + c7 >= T"],
      ["Tabloda bir yüzme kulübündeki sporcuların antrenör değerlendirme puanları (6–10) ve her puanı alan sporcu sayısı verilmiştir. Kulüp en yüksek puanlı yüzde 20'lik dilime ödül verecektir; sınırdaki puanı alanların hepsi ödül alır. Ödül için en az kaç puan gerekir?", "The table gives the coach's rating (6–10) of the swimmers in a club and how many swimmers got each rating. The club will reward the top 20 percent by rating; everyone with the cutoff rating gets the reward. What is the lowest rating that earns the reward?", "Die Tabelle zeigt die Trainerbewertung (6–10) der Schwimmer eines Vereins und wie viele Schwimmer jede Bewertung bekamen. Der Verein belohnt die oberen 20 Prozent; alle mit der Grenzbewertung erhalten den Preis. Welche Bewertung reicht mindestens?"],
      [["Toplam {N}; yüzde 20'si {T} sporcu", "Total {N}; 20 percent is {T} swimmers", "Insgesamt {N}; 20 Prozent sind {T} Schwimmer"], ["Yukarıdan say: 10 → {c10}, 9 → {=c10+c9}, 8 → {=c10+c9+c8}; {T} ilk olarak {y} puanda aşılır ya da tutulur.", "Count from the top: 10 → {c10}, 9 → {=c10+c9}, 8 → {=c10+c9+c8}; {T} is first reached at rating {y}.", "Von oben zählen: 10 → {c10}, 9 → {=c10+c9}, 8 → {=c10+c9+c8}; {T} wird zuerst bei {y} erreicht."]],
      { figure: (u, f) => tablo(f, [[dil(f, "puan", "rating", "Bewertung"), 10, 9, 8, 7, 6], [dil(f, "sporcu", "swimmers", "Schwimmer"), u.c10, u.c9, u.c8, u.c7, u.c6]], { ilk: 90, en: 44 }) }),
    // 5: eşit puanlarda yüzdelik sıra (düşükler + eşitlerin yarısı)
    K({ N: v(40, 50, 80, 100), e: v(2, 4, 6, 8, 10), k: ar(10, 60) }, "100 * (k + e / 2) / N", ["100 * k / N", "100 * (k + e) / N", "100 * (N - k - e) / N", "100 * (k + 1) / N"], ["k + e < N", "(100 * (k + e / 2)) % N == 0", "(100 * k) % N == 0"],
      ["Bir okulda {N} öğrencinin katıldığı bir okuma sınavında {e} öğrenci, aralarında Arda'nın da olduğu, tam olarak aynı puanı almıştır; {k} öğrenci daha düşük almıştır. Okul yüzdelik sırayı \"düşük alanlar + eşit alanların yarısı\" kuralıyla hesaplar. Arda'nın yüzdelik sırası kaçtır?", "In a reading test taken by {N} students of a school, {e} students, Arda among them, got exactly the same score, and {k} students scored lower. The school computes percentile rank by the rule \"those lower + half of those equal\". What is Arda's percentile rank?", "Bei einem Lesetest mit {N} Schülern einer Schule hatten {e} Schüler, darunter Arda, genau dieselbe Punktzahl, und {k} Schüler hatten weniger. Die Schule berechnet den Prozentrang nach der Regel „die darunter + die Hälfte der Gleichen“. Welchen Prozentrang hat Arda?"],
      [["{k} + {e} / 2 = {=k+e/2}", "{k} + {e} / 2 = {=k+e/2}", "{k} + {e} / 2 = {=k+e/2}"], "100 · {=k+e/2} / {N} = {y}"],
      { figure: (u, f) => bolum3(f, [[dil(f, "düşük", "lower", "weniger"), (100 * u.k) / u.N], [dil(f, "eşit", "equal", "gleich"), (100 * u.e) / u.N], [dil(f, "yüksek", "higher", "mehr"), (100 * (u.N - u.k - u.e)) / u.N]], { sayi: [u.k, u.e, u.N - u.k - u.e] }) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-veri-konum", "mat-veri", 12, 2, [
    // 1: kutu grafiği: açıklık, çeyrekler açıklığı, üst sınır
    { vars: { mn: ar(30, 45), d1: ar(5, 12), d2: ar(3, 9), d3: ar(3, 9), d4: ar(5, 12), q1: "mn + d1", md: "q1 + d2", iqr: v(8, 10, 12, 14), q3: "q1 + iqr", mx: "q3 + d4" }, where: ["md < q3", "mx < q3 + 1.5 * iqr"],
      text: ["Kutu grafiğinde bir kargo şirketinin bir günde taşıdığı paketlerin teslim süreleri (saat) özetlenmiştir.", "The box plot summarizes the delivery times (hours) of the parcels a courier company carried in one day.", "Der Kastengraf fasst die Lieferzeiten (Stunden) der Pakete zusammen, die ein Kurierdienst an einem Tag beförderte."],
      figure: (u, f) => kutu(f, [["", u.mn, u.q1, u.md, u.q3, u.mx]], { birim: dil(f, "teslim süresi (saat)", "delivery time (h)", "Lieferzeit (h)") }),
      parts: [M(["saat", "h", "Std."], "mx - mn", 0, ["Verilerin açıklığı kaç saattir?", "What is the range of the data in hours?", "Wie groß ist die Spannweite in Stunden?"], ["{mx} − {mn} = {=mx-mn}", "{mx} − {mn} = {=mx-mn}", "{mx} − {mn} = {=mx-mn}"]),
        M(["saat", "h", "Std."], "iqr", 0, ["Çeyrekler açıklığı kaç saattir?", "What is the interquartile range in hours?", "Wie groß ist der Interquartilsabstand in Stunden?"], ["{q3} − {q1} = {iqr}", "{q3} − {q1} = {iqr}", "{q3} − {q1} = {iqr}"]),
        M(["saat", "h", "Std."], "q3 + 1.5 * iqr", 1, ["Q3 + 1,5 · (Q3 − Q1) kuralına göre kaç saatten uzun teslimler aykırı sayılır?", "By the rule Q3 + 1.5 · (Q3 − Q1), deliveries longer than how many hours count as outliers?", "Nach der Regel Q3 + 1,5 · (Q3 − Q1): Lieferungen über wie vielen Stunden gelten als Ausreißer?"], ["{q3} + 1,5 · {iqr} = {=q3+1.5*iqr}", "{q3} + 1.5 · {iqr} = {=q3+1.5*iqr}", "{q3} + 1,5 · {iqr} = {=q3+1.5*iqr}"])] },
    // 2: iki ders: standart puanlar ve denk puan
    { vars: { m1: ar(55, 70), s1: v(8, 10, 12), z1: v(1, 2), m2: ar(40, 55), s2: v(5, 6, 8), z2: v(0.5, 1.5, 2.5), x1: "m1 + z1 * s1", x2: "m2 + z2 * s2" }, where: ["(z2 * s2) % 1 == 0", "(z2 * s1) % 1 == 0", "z1 != z2"],
      text: ["Tabloda bir okulda kimya ve biyoloji sınavlarının ortalaması ve standart sapması ile Efe'nin iki sınavdaki puanı verilmiştir.", "The table gives the mean and standard deviation of a school's chemistry and biology exams and Efe's score in each.", "Die Tabelle zeigt Mittelwert und Standardabweichung der Chemie- und Biologieprüfung einer Schule sowie Efes Punkte in beiden."],
      figure: (u, f) => tablo(f, [["", dil(f, "ortalama", "mean", "Mittel"), dil(f, "std. sapma", "std. dev.", "Std.-abw."), "Efe"], [dil(f, "kimya", "chemistry", "Chemie"), u.m1, u.s1, u.x1], [dil(f, "biyoloji", "biology", "Biologie"), u.m2, u.s2, u.x2]], { ilk: 80, en: 76, ust: 11 }),
      parts: [M(["", "", ""], "z1", 1, ["Efe'nin kimyadaki standart puanı kaçtır?", "What is Efe's standard score in chemistry?", "Welchen Standardwert hat Efe in Chemie?"], ["({x1} − {m1}) / {s1} = {z1}", "({x1} − {m1}) / {s1} = {z1}", "({x1} − {m1}) / {s1} = {z1}"]),
        M(["", "", ""], "z2", 1, ["Efe'nin biyolojideki standart puanı kaçtır?", "What is Efe's standard score in biology?", "Welchen Standardwert hat Efe in Biologie?"], ["({x2} − {m2}) / {s2} = {z2}", "({x2} − {m2}) / {s2} = {z2}", "({x2} − {m2}) / {s2} = {z2}"]),
        M(["", "", ""], "m1 + z2 * s1", 0, ["Biyolojideki başarısına denk olması için Efe kimyada kaç puan almalıydı?", "What chemistry score would match Efe's standing in biology?", "Welche Chemiepunktzahl entspräche Efes Stand in Biologie?"], ["{m1} + {z2} · {s1} = {=m1+z2*s1}", "{m1} + {z2} · {s1} = {=m1+z2*s1}", "{m1} + {z2} · {s1} = {=m1+z2*s1}"])] },
    // 3: frekans tablosundan sıra ve yüzdelik
    { vars: { c1: ar(2, 6), c2: ar(4, 10), c3: ar(6, 14), c4: ar(4, 10), c5: ar(2, 6), N: "c1 + c2 + c3 + c4 + c5" }, where: ["(100 * (c1 + c2)) % N == 0"],
      text: ["Tabloda bir satranç turnuvasındaki oyuncuların topladığı puanlar (1–5) ve her puanı toplayan oyuncu sayısı verilmiştir.", "The table gives the points (1–5) the players collected in a chess tournament and how many players collected each.", "Die Tabelle zeigt die in einem Schachturnier gesammelten Punkte (1–5) und wie viele Spieler jede Punktzahl hatten."],
      figure: (u, f) => tablo(f, [[dil(f, "puan", "points", "Punkte"), 1, 2, 3, 4, 5], [dil(f, "oyuncu", "players", "Spieler"), u.c1, u.c2, u.c3, u.c4, u.c5]], { ilk: 76, en: 46 }),
      parts: [M(["", "", ""], "N", 0, ["Turnuvada kaç oyuncu vardır?", "How many players are in the tournament?", "Wie viele Spieler nehmen teil?"], ["{c1} + {c2} + {c3} + {c4} + {c5} = {N}", "{c1} + {c2} + {c3} + {c4} + {c5} = {N}", "{c1} + {c2} + {c3} + {c4} + {c5} = {N}"]),
        M(["", "", ""], "c4 + c5", 0, ["Kaç oyuncu 3 puandan fazla toplamıştır?", "How many players collected more than 3 points?", "Wie viele Spieler hatten mehr als 3 Punkte?"], ["{c4} + {c5} = {=c4+c5}", "{c4} + {c5} = {=c4+c5}", "{c4} + {c5} = {=c4+c5}"]),
        M(["%", "%", "%"], "100 * (c1 + c2) / N", 0, ["Oyuncuların yüzde kaçı 3 puandan az toplamıştır?", "What percentage of the players collected fewer than 3 points?", "Wie viel Prozent der Spieler hatten weniger als 3 Punkte?"], ["100 · ({c1} + {c2}) / {N} = {=100*(c1+c2)/N}", "100 · ({c1} + {c2}) / {N} = {=100*(c1+c2)/N}", "100 · ({c1} + {c2}) / {N} = {=100*(c1+c2)/N}"])] },
    // 4: puan dönüşümü: yeni ortalama, yeni standart sapma, standart puan değişmez
    { vars: { m: ar(50, 65), sd: v(5, 6, 8, 10), k: v(1.5, 2), c: v(4, 6, 10), z: v(1, 2) }, where: ["(k * m) % 1 == 0", "(k * sd) % 1 == 0"],
      text: ["Bir yarışmada ilk turun puan ortalaması {m}, standart sapması {sd} olmuştur. Jüri, final turuyla aynı ölçeğe getirmek için her puanı {k} ile çarpıp sonuca {c} eklemiştir. Şekilde iki puanın dönüşümden önceki ve sonraki yeri gösterilmiştir.", "In a contest, the first-round scores had a mean of {m} and a standard deviation of {sd}. To put them on the final round's scale, the jury multiplied every score by {k} and added {c}. The figure shows where two scores lie before and after the change.", "In einem Wettbewerb hatten die Punkte der ersten Runde den Mittelwert {m} und die Standardabweichung {sd}. Um sie auf die Skala der Endrunde zu bringen, multiplizierte die Jury jeden Wert mit {k} und addierte {c}. Die Abbildung zeigt die Lage zweier Werte vor und nach der Änderung."],
      figure: (u, f) => donusum2(f, u.m, u.m + u.z * u.sd, u.k, u.c),
      parts: [M(["", "", ""], "k * m + c", 0, ["Dönüşümden sonra ortalama kaç olur?", "What is the mean after the change?", "Wie groß ist der Mittelwert nach der Änderung?"], ["{k} · {m} + {c} = {=k*m+c}", "{k} · {m} + {c} = {=k*m+c}", "{k} · {m} + {c} = {=k*m+c}"]),
        M(["", "", ""], "k * sd", 0, ["Dönüşümden sonra standart sapma kaç olur?", "What is the standard deviation after the change?", "Wie groß ist die Standardabweichung nach der Änderung?"], ["Eklenen {c} yayılımı değiştirmez: {k} · {sd} = {=k*sd}", "Adding {c} does not change the spread: {k} · {sd} = {=k*sd}", "Die addierten {c} ändern die Streuung nicht: {k} · {sd} = {=k*sd}"]),
        M(["", "", ""], "z", 0, ["İlk turda {=m+z*sd} alan yarışmacının dönüşümden sonraki standart puanı kaçtır?", "What is the standard score after the change of a contestant who scored {=m+z*sd} in the first round?", "Welchen Standardwert hat nach der Änderung ein Teilnehmer, der in der ersten Runde {=m+z*sd} Punkte hatte?"], ["({=k*(m+z*sd)+c} − {=k*m+c}) / {=k*sd} = {z}; standart puan değişmez.", "({=k*(m+z*sd)+c} − {=k*m+c}) / {=k*sd} = {z}; the standard score does not change.", "({=k*(m+z*sd)+c} − {=k*m+c}) / {=k*sd} = {z}; der Standardwert ändert sich nicht."])] },
    // 5: sıralı listede en üst yüzde 10 ve yüzdelik sıra
    { vars: { N: v(20, 30, 40, 50), k: ar(5, 30), b: ar(60, 80), d: ar(3, 9) }, where: ["k < N - N / 10 - 1", "(100 * k) % N == 0"],
      text: ["Bir kodlama yarışmasında {N} öğrenci yarışmıştır ve iki öğrenci aynı puanı almamıştır. Puanı en yüksek yüzde 10'luk dilimdeki öğrenciler finale kalacaktır. Finale kalan en düşük puan {=b+d} olmuştur. Şekilde Kaan'dan düşük puan alan öğrenciler açık renkle gösterilmiştir.", "{N} students took part in a coding contest, and no two got the same score. The students in the top 10 percent by score go to the final. The lowest score that reached the final was {=b+d}. In the figure, the students who scored lower than Kaan are shaded.", "An einem Programmierwettbewerb nahmen {N} Schüler teil, keine zwei hatten dieselbe Punktzahl. Die oberen 10 Prozent kommen ins Finale. Die niedrigste Finalpunktzahl war {=b+d}. In der Abbildung sind die Schüler schattiert, die weniger Punkte als Kaan hatten."],
      figure: (u, f) => noktalar(f, u.N, u.k),
      parts: [M(["", "", ""], "N / 10", 0, ["Kaç öğrenci finale kalmıştır?", "How many students reached the final?", "Wie viele Schüler kamen ins Finale?"], ["{N} · 10 / 100 = {=N/10}", "{N} · 10 / 100 = {=N/10}", "{N} · 10 / 100 = {=N/10}"]),
        M(["", "", ""], "100 * k / N", 0, ["Kaan'ın yüzdelik sırası kaçtır?", "What is Kaan's percentile rank?", "Welchen Prozentrang hat Kaan?"], ["100 · {k} / {N} = {=100*k/N}", "100 · {k} / {N} = {=100*k/N}", "100 · {k} / {N} = {=100*k/N}"]),
        M(["", "", ""], "N - N / 10 - k - 1", 0, ["Kaan ile finale kalanların en düşüğü arasında kaç öğrenci vardır?", "How many students are between Kaan and the lowest finalist?", "Wie viele Schüler liegen zwischen Kaan und dem schwächsten Finalisten?"], ["{N} − {=N/10} − {k} − 1 = {=N-N/10-k-1}", "{N} − {=N/10} − {k} − 1 = {=N-N/10-k-1}", "{N} − {=N/10} − {k} − 1 = {=N-N/10-k-1}"])] },
  ]);
})();
