// MATEMATİK · 9. sınıf, olasılık (açık uçlu, #306): iki zarın toplamı, raptiyeyle deneysel olasılık, otobüs beklemede
// uzunluk oranı, numaralı kartlarda asal ve katlar, kareli tahtada kenar ve köşe kareleri. Her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-olasilik-acik.js çıktıları tek tek sayarak bağımsız çözer.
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
  const { L3 } = QB.ORTAK;
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // sayı doğrusu: noktalar = [[değer, üst yazı, cls]]; değerin kendisi alta yazılır
  const dogru = (f, lo, hi, noktalar, birim) => {
    const s = f.svg(320, 100), X = (v) => 24 + (264 * (v - lo)) / (hi - lo), y = 62;
    s.add(f.arrow(10, y, 310, y, "thin", 7));
    if (birim) s.add(f.text(308, y + 30, birim, { size: 11, cls: "mut", a: "end" }));
    noktalar.forEach(([v, ust, cls, alt]) => {
      s.add(f.line(X(v), y - 6, X(v), y + 6, "ln"), f.circle(X(v), y, 4.5, cls || "dot"));
      if (ust) s.add(f.text(X(v), y - 14, ust, { size: 12, cls: "b", halo: true }));
      s.add(f.text(X(v), y + 20, alt == null ? f.n(v) : alt, { size: 11, halo: true }));
    });
    return s;
  };
  // kırık çizgi grafiği: sol altta başlangıç, eksen adları, noktalar [[x, y]]
  const kirik = (f, pts, xr, yr, o) => {
    const s = f.svg(320, 196), x0 = 44, y0 = 160, W = 250, H = 132, X = (x) => x0 + (W * (x - xr[0])) / (xr[1] - xr[0]), Y = (y) => y0 - (H * (y - yr[0])) / (yr[1] - yr[0]);
    s.add(f.arrow(x0 - 6, y0, x0 + W + 14, y0, "thin", 7), f.arrow(x0, y0 + 6, x0, y0 - H - 16, "thin", 7));
    s.add(f.text(x0 + W + 12, y0 + 24, o.xad, { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, y0 - H - 14, o.yad, { size: 11, a: "start", cls: "mut" }));
    s.add(f.polyline(pts.map(([x, y]) => [X(x), Y(y)]), "plot"));
    (o.xt || []).forEach(([x, t]) => s.add(f.line(X(x), y0 - 4, X(x), y0 + 4, "ln"), f.text(X(x), y0 + 16, t, { size: 11, halo: true })));
    (o.yt || []).forEach(([y, t]) => s.add(f.line(x0 - 4, Y(y), x0 + 4, Y(y), "ln"), f.text(x0 - 8, Y(y) + 4, t, { size: 11, a: "end", halo: true })));
    (o.kesik || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash")));
    (o.et || []).forEach(([x, y, t]) => s.add(f.text(X(x), Y(y), t, { size: 12, cls: "b", halo: true })));
    return s;
  };
  // iki sütunlu bilgi kutusu (tablo)
  const bilgi = (f, satir, gen) => { const s = f.svg(320, 18 + 28 * satir.length); s.add(f.table(10, 8, gen || [170, 130], 28, satir)); return s; };

  const SEKIL = {

  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const AC = [
    // --- 1) iki zarın toplamı ---
    {
      vars: { s: { min: 3, max: 11 }, t: { min: 8, max: 11 }, im: { min: 1, max: 3 }, fa: { min: 1, max: 4 }, m: "pick(im, 3, 4, 5)", ws: "6 - abs(s - 7)", wt: "(13 - t) * (14 - t) / 2", wm: "pick(im, 12, 9, 7)", wf: "2 * (6 - fa)" },
      where: ["s != 7", "s != t"],
      text: gir("Bir kutu oyununda iki hilesiz zar birlikte atılıyor ve üst yüzlerdeki sayılara bakılıyor. Zarlardan biri kırmızı, öbürü mavidir; örneğin (kırmızı 2, mavi 5) ile (kırmızı 5, mavi 2) farklı çıktılardır.",
        "In a board game two fair dice are thrown together and the top faces are read. One die is red, the other blue; for example (red 2, blue 5) and (red 5, blue 2) are different outcomes.",
        "In einem Brettspiel werden zwei faire Würfel zusammen geworfen. Einer ist rot, der andere blau; (rot 2, blau 5) und (rot 5, blau 2) sind verschiedene Ergebnisse."),
      figure: (v, f) => {
        const s = f.svg(320, 112), zar = (x, n, cls) => { s.add(f.rect(x, 26, 60, 60, cls), f.rect(x, 26, 60, 60, "ln thick")); const P = { 1: [[30, 30]], 2: [[16, 16], [44, 44]], 3: [[16, 16], [30, 30], [44, 44]], 4: [[16, 16], [44, 16], [16, 44], [44, 44]], 5: [[16, 16], [44, 16], [30, 30], [16, 44], [44, 44]], 6: [[16, 14], [44, 14], [16, 30], [44, 30], [16, 46], [44, 46]] }[n]; P.forEach(([a, b]) => s.add(f.circle(x + a, 26 + b, 5, "dot"))); };
        zar(80, 2, "liq2"); zar(180, 5, "liq");
        s.add(f.text(110, 104, L(f, "kırmızı", "red", "rot"), { size: 11, cls: "mut" }), f.text(210, 104, L(f, "mavi", "blue", "blau"), { size: 11, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "ws / 36", ["Üst yüzlerdeki sayıların toplamının {s} olma olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "What is the probability that the sum of the top faces is {s}? Give a fraction in lowest terms.", "Wie groß ist die Wahrscheinlichkeit, dass die Augensumme {s} ist? Als gekürzter Bruch."],
          ["Örnek uzayda 6 · 6 = 36 eş olasılıklı çıktı var; toplamı {s} olan {ws} çıktı: {ws}/36 = {=ws/36:k}.", "There are 6 · 6 = 36 equally likely outcomes; {ws} give the sum {s}: {ws}/36 = {=ws/36:k}.", "Es gibt 6 · 6 = 36 gleich wahrscheinliche Ergebnisse; {ws} haben die Summe {s}: {ws}/36 = {=ws/36:k}."],
          { kesir: true, partial: [{ points: 1, text: L3("Örnek uzayı 36 çıktı olarak yazar.", "Writes the sample space as 36 outcomes.", "Nennt 36 Ergebnisse.") }] }),
        say(2, "wt / 36", ["Toplamın en az {t} olma olasılığı kaçtır?", "What is the probability that the sum is at least {t}?", "Wie groß ist die Wahrscheinlichkeit, dass die Summe mindestens {t} ist?"],
          ["Toplamı {t}, …, 12 olan çıktılar sayılınca {wt}: {wt}/36 = {=wt/36:k}.", "Counting the outcomes with sums {t}, …, 12 gives {wt}: {wt}/36 = {=wt/36:k}.", "Ergebnisse mit Summe {t}, …, 12: {wt}; {wt}/36 = {=wt/36:k}."], { kesir: true }),
        say(2, "wm / 36", ["Toplamın {m} sayısının katı olma olasılığı kaçtır?", "What is the probability that the sum is a multiple of {m}?", "Wie groß ist die Wahrscheinlichkeit, dass die Summe ein Vielfaches von {m} ist?"],
          ["{m} sayısının 2 ile 12 arasındaki katlarına ulaşan çıktılar: {wm}; {wm}/36 = {=wm/36:k}.", "Outcomes reaching a multiple of {m} between 2 and 12: {wm}; {wm}/36 = {=wm/36:k}.", "Ergebnisse mit einem Vielfachen von {m} zwischen 2 und 12: {wm}; {wm}/36 = {=wm/36:k}."], { kesir: true }),
        say(2, "wf / 36", ["İki zardaki sayılar arasındaki farkın {fa} olma olasılığı kaçtır?", "What is the probability that the two numbers differ by {fa}?", "Wie groß ist die Wahrscheinlichkeit, dass sich die Zahlen um {fa} unterscheiden?"],
          ["Fark {fa}: küçük sayı 1, …, {=6-fa} olabilir ve her biri iki sırayla gelir: 2 · {=6-fa} = {wf}; {wf}/36 = {=wf/36:k}.", "Difference {fa}: the smaller number can be 1, …, {=6-fa}, each in two orders: 2 · {=6-fa} = {wf}; {wf}/36 = {=wf/36:k}.", "Differenz {fa}: die kleinere Zahl ist 1, …, {=6-fa}, je in zwei Reihenfolgen: 2 · {=6-fa} = {wf}; {wf}/36 = {=wf/36:k}."], { kesir: true }),
        yazi(["Bir öğrenci \"Toplam 2 ile 12 arasında 11 farklı değer alır, o hâlde her toplamın olasılığı 1/11'dir\" diyor. Bu görüşü değerlendiriniz.", "A student says: the sum takes 11 values from 2 to 12, so each sum has probability 1/11. Evaluate this claim.", "Jemand sagt: Die Summe hat 11 Werte von 2 bis 12, also hat jede Summe die Wahrscheinlichkeit 1/11. Bewerte die Aussage."],
          ["Görüş yanlıştır. 11 toplam eş olasılıklı değildir; eş olasılıklı olan 36 sıralı çıktıdır. Toplam 2 yalnız (1, 1) ile, toplam 7 ise altı farklı çıktıyla oluşur. Bu yüzden P(7) = 6/36 = 1/6, P(2) = 1/36 olur.", "The claim is false. The 11 sums are not equally likely; the 36 ordered outcomes are. Sum 2 comes only from (1, 1), while sum 7 comes from six outcomes. So P(7) = 6/36 = 1/6 and P(2) = 1/36.", "Die Aussage ist falsch. Die 11 Summen sind nicht gleich wahrscheinlich, sondern die 36 geordneten Ergebnisse. Summe 2 entsteht nur aus (1, 1), Summe 7 aus sechs Ergebnissen. Also P(7) = 6/36 = 1/6 und P(2) = 1/36."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."], ["Eş olasılıklı çıktıların 36 sıralı ikili olduğunu belirtir.", "Names the 36 ordered pairs as the equally likely outcomes.", "Nennt die 36 geordneten Paare."], ["Farklı toplamların olasılıklarını örnekle karşılaştırır.", "Compares the probabilities of different sums with an example.", "Vergleicht zwei Summen an einem Beispiel."]]),
      ],
    },
    // --- 2) raptiyeyle deneysel olasılık ---
    {
      vars: { N: { values: [200, 250, 500] }, pu: { values: [40, 44, 48, 52, 56, 60, 64, 68, 72] }, N2: { values: [300, 500] }, pu2: { values: [44, 50, 56, 62, 66] }, u: "N * pu / 100", u2: "N2 * pu2 / 100" },
      where: ["pu != pu2"],
      text: gir("Bir grup öğrenci raptiyeyi {N} kez masaya atıyor ve raptiye {u} kez ucu yukarı, kalan atışlarda yan yatarak düşüyor. Başka bir grup aynı raptiyeyi {N2} kez atıyor ve {u2} kez ucu yukarı sonucunu elde ediyor.",
        "A group of students drops a drawing pin {N} times; it lands point up {u} times and on its side the other times. Another group drops the same pin {N2} times and gets point up {u2} times.",
        "Eine Gruppe lässt eine Reißzwecke {N}-mal fallen; {u}-mal landet sie mit der Spitze nach oben, sonst auf der Seite. Eine andere Gruppe wirft dieselbe Zwecke {N2}-mal und erhält {u2}-mal Spitze oben."),
      figure: (v, f) => bilgi(f, [[L(f, "Grup", "Group", "Gruppe"), L(f, "Atış", "Drops", "Würfe"), L(f, "Ucu yukarı", "Point up", "Spitze oben")], ["1", f.n(v.N), f.n(v.u)], ["2", f.n(v.N2), f.n(v.u2)]], [90, 100, 110]),
      parts: [
        say(2, "u / N", ["Birinci grubun verilerine göre raptiyenin ucu yukarı düşmesinin deneysel olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "Using the first group's data, what is the experimental probability of point up? Give a fraction in lowest terms.", "Wie groß ist nach den Daten der ersten Gruppe die experimentelle Wahrscheinlichkeit für Spitze oben? Als gekürzter Bruch."],
          ["{u} / {N} = {=u/N:k}.", "{u} / {N} = {=u/N:k}.", "{u} / {N} = {=u/N:k}."], { kesir: true }),
        say(2, "(N - u) / N", ["Birinci grubun verilerine göre raptiyenin yan yatma olasılığı kaçtır?", "Using the first group's data, what is the experimental probability of landing on its side?", "Wie groß ist nach der ersten Gruppe die experimentelle Wahrscheinlichkeit für die Seitenlage?"],
          ["Tümleyen olay: 1 − {=u/N:k} = {=(N-u)/N:k}.", "Complement: 1 − {=u/N:k} = {=(N-u)/N:k}.", "Gegenereignis: 1 − {=u/N:k} = {=(N-u)/N:k}."], { kesir: true }),
        say(2, "1000 * u / N", ["Birinci grubun sonucuna göre raptiye 1000 kez atılırsa yaklaşık kaç kez ucu yukarı düşmesi beklenir?", "Based on the first group, about how many times would point up be expected in 1000 drops?", "Wie oft ist nach der ersten Gruppe bei 1000 Würfen etwa Spitze oben zu erwarten?"],
          ["1000 · {=u/N:k} = {=1000*u/N}.", "1000 · {=u/N:k} = {=1000*u/N}.", "1000 · {=u/N:k} = {=1000*u/N}."]),
        say(2, "(u + u2) / (N + N2)", ["İki grubun verileri birleştirilirse ucu yukarı düşmenin deneysel olasılığı kaç olur?", "If the two groups' data are combined, what is the experimental probability of point up?", "Wie groß ist die experimentelle Wahrscheinlichkeit für Spitze oben, wenn man beide Gruppen zusammennimmt?"],
          ["({u} + {u2}) / ({N} + {N2}) = {=u+u2} / {=N+N2} = {=(u+u2)/(N+N2):k}.", "({u} + {u2}) / ({N} + {N2}) = {=u+u2} / {=N+N2} = {=(u+u2)/(N+N2):k}.", "({u} + {u2}) / ({N} + {N2}) = {=u+u2} / {=N+N2} = {=(u+u2)/(N+N2):k}."],
          { kesir: true, partial: [{ points: 1, text: L3("İki olasılığın ortalamasını alır.", "Averages the two probabilities instead.", "Mittelt stattdessen die beiden Wahrscheinlichkeiten.") }] }),
        yazi(["İki grubun bulduğu deneysel olasılıklar neden farklıdır? Raptiyenin gerçek olasılığını daha iyi tahmin etmek için ne yapılabilir? Açıklayınız.", "Why do the two groups get different experimental probabilities? What could be done to estimate the true probability better? Explain.", "Warum erhalten die Gruppen verschiedene experimentelle Wahrscheinlichkeiten? Wie lässt sich die wahre Wahrscheinlichkeit besser schätzen? Erkläre."],
          ["Her atışın sonucu rastlantısaldır; sınırlı sayıda atışta sonuçlar şans eseri farklılaşır. Deneysel olasılık bir tahmindir, kesin değer değildir. Atış sayısı arttıkça deneysel olasılık gerçek olasılığa yaklaşır; bu yüzden daha çok atış yapmak ya da iki grubun verilerini birleştirmek ({=u+u2} / {=N+N2}) daha güvenilir bir tahmin verir.", "Each drop is random, so in a limited number of drops the results differ by chance. An experimental probability is an estimate, not an exact value. As the number of drops grows it approaches the true probability, so more drops or combining the data ({=u+u2} / {=N+N2}) give a more reliable estimate.", "Jeder Wurf ist zufällig; bei begrenzt vielen Würfen weichen die Ergebnisse zufällig ab. Die experimentelle Wahrscheinlichkeit ist eine Schätzung. Mit mehr Würfen nähert sie sich der wahren Wahrscheinlichkeit; mehr Würfe oder das Zusammenlegen der Daten ({=u+u2} / {=N+N2}) geben eine bessere Schätzung."],
          [["Sonuçların şansa bağlı değiştiğini belirtir.", "States that results vary by chance.", "Nennt zufällige Schwankungen."], ["Deneme sayısını artırmayı ya da verileri birleştirmeyi önerir.", "Suggests more trials or combining the data.", "Schlägt mehr Versuche oder Zusammenlegen vor."]]),
      ],
    },
    // --- 3) otobüs beklemesi (tam dakikalar) ---
    {
      vars: { T: { values: [10, 12, 15, 20] }, w: { min: 2, max: 8 }, w2: { min: 2, max: 8 }, T2: { values: [6, 8, 10] } },
      where: ["w < T", "w2 < T", "w != w2", "T2 < T", "w < T2"],
      text: gir("Bir otobüs hattında otobüsler her {T} dakikada bir kalkıyor. Bir yolcu, bir otobüs kalktıktan sonraki 1., 2., …, {T}. dakikalardan birinde durağa eşit olasılıkla geliyor ve bir sonraki otobüsü bekliyor. {T}. dakikada gelirse beklemeden biniyor; k. dakikada gelirse {T} − k dakika bekliyor.",
        "On a bus line buses leave every {T} minutes. A passenger arrives at the stop with equal probability in minute 1, 2, …, {T} after a bus has left and waits for the next one. Arriving in minute {T} there is no wait; arriving in minute k the wait is {T} − k minutes.",
        "Auf einer Buslinie fährt alle {T} Minuten ein Bus. Ein Fahrgast kommt mit gleicher Wahrscheinlichkeit in Minute 1, 2, …, {T} nach einer Abfahrt an die Haltestelle und wartet auf den nächsten Bus. In Minute {T} wartet er nicht; in Minute k wartet er {T} − k Minuten."),
      figure: (v, f) => {
        const s = f.svg(320, 96), X = (m) => 20 + (280 * m) / v.T;
        s.add(f.line(20, 50, 300, 50, "ln thick"));
        for (let m = 0; m <= v.T; m++) s.add(f.line(X(m), 44, X(m), 56, "ln"));
        s.add(f.rect(X(0) - 12, 20, 24, 16, "liq"), f.rect(X(v.T) - 12, 20, 24, 16, "liq"), f.text(X(0), 74, "0", { size: 11 }), f.text(X(v.T), 74, f.n(v.T), { size: 11 }), f.text(160, 90, L(f, "dakika", "minutes", "Minuten"), { size: 11, cls: "mut" }), f.text(160, 30, L(f, "otobüs → otobüs", "bus → bus", "Bus → Bus"), { size: 11, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "(w + 1) / T", ["Yolcunun en çok {w} dakika bekleme olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "What is the probability that the passenger waits at most {w} minutes? Give a fraction in lowest terms.", "Wie groß ist die Wahrscheinlichkeit, höchstens {w} Minuten zu warten? Als gekürzter Bruch."],
          ["Bekleme {T} − k ≤ {w} ⇔ k ≥ {=T-w}: k = {=T-w}, …, {T}, yani {=w+1} dakika. Olasılık {=w+1}/{T} = {=(w+1)/T:k}.", "Wait {T} − k ≤ {w} ⇔ k ≥ {=T-w}: k = {=T-w}, …, {T}, i.e. {=w+1} minutes. Probability {=w+1}/{T} = {=(w+1)/T:k}.", "Wartezeit {T} − k ≤ {w} ⇔ k ≥ {=T-w}: k = {=T-w}, …, {T}, also {=w+1} Minuten. Wahrscheinlichkeit {=w+1}/{T} = {=(w+1)/T:k}."],
          { kesir: true, partial: [{ points: 1, text: L3("Uygun dakikaları doğru belirler ama birini eksik sayar.", "Identifies the favourable minutes but misses one.", "Findet die günstigen Minuten, zählt aber eine zu wenig.") }] }),
        say(2, "(T - w2 - 1) / T", ["Yolcunun {w2} dakikadan fazla bekleme olasılığı kaçtır?", "What is the probability of waiting more than {w2} minutes?", "Wie groß ist die Wahrscheinlichkeit, mehr als {w2} Minuten zu warten?"],
          ["{T} − k &gt; {w2} ⇔ k &lt; {=T-w2}: k = 1, …, {=T-w2-1}. Olasılık {=T-w2-1}/{T} = {=(T-w2-1)/T:k}.", "{T} − k &gt; {w2} ⇔ k &lt; {=T-w2}: k = 1, …, {=T-w2-1}. Probability {=T-w2-1}/{T} = {=(T-w2-1)/T:k}.", "{T} − k &gt; {w2} ⇔ k &lt; {=T-w2}: k = 1, …, {=T-w2-1}. Wahrscheinlichkeit {=T-w2-1}/{T} = {=(T-w2-1)/T:k}."], { kesir: true }),
        say(2, "1 / T", ["Yolcunun hiç beklemeden binme olasılığı kaçtır?", "What is the probability of boarding without waiting?", "Wie groß ist die Wahrscheinlichkeit, ohne Warten einzusteigen?"],
          ["Yalnız k = {T}: 1/{T}.", "Only k = {T}: 1/{T}.", "Nur k = {T}: 1/{T}."], { kesir: true }),
        say(2, "(w + 1) / T2", ["Belediye sefer aralığını {T2} dakikaya düşürürse en çok {w} dakika bekleme olasılığı kaç olur?", "If the council cuts the interval to {T2} minutes, what is the probability of waiting at most {w} minutes?", "Verkürzt die Stadt den Takt auf {T2} Minuten: Wie groß ist die Wahrscheinlichkeit, höchstens {w} Minuten zu warten?"],
          ["Artık k = 1, …, {T2}; uygun dakika sayısı yine {=w+1}: {=w+1}/{T2} = {=(w+1)/T2:k}.", "Now k = 1, …, {T2}; still {=w+1} favourable minutes: {=w+1}/{T2} = {=(w+1)/T2:k}.", "Jetzt k = 1, …, {T2}; weiterhin {=w+1} günstige Minuten: {=w+1}/{T2} = {=(w+1)/T2:k}."], { kesir: true }),
        yazi(["Sefer aralığı kısaldığında kısa bekleme olasılığının neden arttığını olasılık oranıyla açıklayınız.", "Explain with the probability ratio why a shorter interval makes a short wait more likely.", "Erkläre mit dem Wahrscheinlichkeitsquotienten, warum ein kürzerer Takt kurzes Warten wahrscheinlicher macht."],
          ["Olasılık, uygun dakika sayısının tüm eş olasılıklı dakikalara oranıdır. Uygun dakika sayısı {=w+1} olarak kalırken tüm dakikaların sayısı {T} yerine {T2} olur. Payda küçüldüğü için oran büyür: {=(w+1)/T:k} olasılığı {=(w+1)/T2:k} olur.", "Probability is the number of favourable minutes over all equally likely minutes. The favourable minutes stay {=w+1}, while all minutes drop from {T} to {T2}. A smaller denominator gives a larger ratio: {=(w+1)/T:k} becomes {=(w+1)/T2:k}.", "Wahrscheinlichkeit ist die Anzahl günstiger Minuten durch alle gleich wahrscheinlichen Minuten. Die günstigen bleiben {=w+1}, alle Minuten sinken von {T} auf {T2}. Ein kleinerer Nenner ergibt einen größeren Quotienten: aus {=(w+1)/T:k} wird {=(w+1)/T2:k}."],
          [["Olasılığı uygun durumların tüm durumlara oranı olarak yazar.", "Writes probability as favourable over all cases.", "Schreibt günstige durch mögliche Fälle."], ["Paydanın küçüldüğünü ve oranın arttığını gösterir.", "Shows the denominator shrinking and the ratio growing.", "Zeigt kleineren Nenner und größeren Quotienten."]]),
      ],
    },
    // --- 4) numaralı kartlarda asal ve katlar ---
    {
      vars: { iN: { min: 1, max: 6 }, N: "pick(iN, 20, 24, 25, 30, 36, 40)", pr: "pick(iN, 8, 9, 9, 10, 11, 12)", uc: "floor(N / 3)" },
      where: [],
      text: gir("Bir torbada 1'den {N} sayısına kadar numaralandırılmış {N} özdeş kart var. Torbadan rastgele bir kart çekiliyor.",
        "A bag holds {N} identical cards numbered from 1 to {N}. One card is drawn at random.",
        "Ein Beutel enthält {N} gleiche Karten mit den Nummern 1 bis {N}. Eine Karte wird zufällig gezogen."),
      figure: (v, f) => { const s = f.svg(320, 120); s.add(f.poly([[110, 30], [210, 30], [226, 110], [94, 110]], "obj"), f.poly([[110, 30], [210, 30], [226, 110], [94, 110]], "ln thick")); [[136, 56, "1"], [184, 56, "2"], [136, 88, "…"], [184, 88, f.n(v.N)]].forEach(([x, y, t]) => s.add(f.rect(x - 16, y - 13, 32, 24, "liq"), f.rect(x - 16, y - 13, 32, 24, "ln"), f.text(x, y + 4, t, { size: 12, cls: "b" }))); return s; },
      parts: [
        say(2, "pr / N", ["Çekilen kartın asal sayı olma olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "What is the probability that the card shows a prime? Give a fraction in lowest terms.", "Wie groß ist die Wahrscheinlichkeit, dass die Karte eine Primzahl zeigt? Als gekürzter Bruch."],
          ["1 ile {N} arasında {pr} asal sayı var: {pr}/{N} = {=pr/N:k}.", "There are {pr} primes from 1 to {N}: {pr}/{N} = {=pr/N:k}.", "Von 1 bis {N} gibt es {pr} Primzahlen: {pr}/{N} = {=pr/N:k}."],
          { kesir: true, partial: [{ points: 1, text: L3("1'i asal sayar ya da bir asalı atlar.", "Counts 1 as prime or misses one prime.", "Zählt 1 als Primzahl oder übersieht eine.") }] }),
        say(2, "uc / N", ["Çekilen kartın 3'ün katı olma olasılığı kaçtır?", "What is the probability that the card shows a multiple of 3?", "Wie groß ist die Wahrscheinlichkeit für ein Vielfaches von 3?"],
          ["3, 6, …: {uc} kart; {uc}/{N} = {=uc/N:k}.", "3, 6, …: {uc} cards; {uc}/{N} = {=uc/N:k}.", "3, 6, …: {uc} Karten; {uc}/{N} = {=uc/N:k}."], { kesir: true }),
        say(2, "(pr + uc - 1) / N", ["Çekilen kartın asal sayı ya da 3'ün katı olma olasılığı kaçtır?", "What is the probability that the card is a prime or a multiple of 3?", "Wie groß ist die Wahrscheinlichkeit für Primzahl oder Vielfaches von 3?"],
          ["Ortak eleman yalnız 3: {pr} + {uc} − 1 = {=pr+uc-1}; {=(pr+uc-1)/N:k}.", "The only common element is 3: {pr} + {uc} − 1 = {=pr+uc-1}; {=(pr+uc-1)/N:k}.", "Einzige gemeinsame Zahl ist 3: {pr} + {uc} − 1 = {=pr+uc-1}; {=(pr+uc-1)/N:k}."], { kesir: true }),
        say(2, "(N - pr - uc + 1) / N", ["Çekilen kartın ne asal ne de 3'ün katı olma olasılığı kaçtır?", "What is the probability that the card is neither a prime nor a multiple of 3?", "Wie groß ist die Wahrscheinlichkeit für weder Primzahl noch Vielfaches von 3?"],
          ["Tümleyen: 1 − {=(pr+uc-1)/N:k} = {=(N-pr-uc+1)/N:k}.", "Complement: 1 − {=(pr+uc-1)/N:k} = {=(N-pr-uc+1)/N:k}.", "Gegenereignis: 1 − {=(pr+uc-1)/N:k} = {=(N-pr-uc+1)/N:k}."], { kesir: true }),
        yazi(["\"Asal ya da 3'ün katı\" olayının olasılığı hesaplanırken neden 1 çıkarılır? Açıklayınız.", "Why is 1 subtracted when finding the probability of \"prime or multiple of 3\"? Explain.", "Warum zieht man bei \"Primzahl oder Vielfaches von 3\" 1 ab? Erkläre."],
          ["3 sayısı hem asal hem de 3'ün katıdır; iki olayın ortak elemanıdır. Asalların sayısı ile 3'ün katlarının sayısı toplanınca 3 iki kez sayılır. Bir kez çıkarılınca her kart bir kez sayılmış olur: s(A ∪ B) = s(A) + s(B) − s(A ∩ B).", "3 is both prime and a multiple of 3; it lies in both events. Adding the numbers of primes and of multiples of 3 counts it twice. Subtracting it once counts every card once: s(A ∪ B) = s(A) + s(B) − s(A ∩ B).", "3 ist Primzahl und Vielfaches von 3; es gehört zu beiden Ereignissen. Beim Addieren wird es doppelt gezählt. Einmal abgezogen zählt jede Karte einmal: s(A ∪ B) = s(A) + s(B) − s(A ∩ B)."],
          [["Ortak elemanın 3 olduğunu belirtir.", "Names 3 as the common element.", "Nennt 3 als gemeinsames Element."], ["İki kez sayılmayı ve birleşim kuralını açıklar.", "Explains the double count and the union rule.", "Erklärt Doppelzählung und Vereinigungsregel."]]),
      ],
    },
    // --- 5) kareli tahtada kenar ve köşe ---
    {
      vars: { n: { min: 5, max: 9 }, ke: "4 * n - 4", ic: "(n - 2) * (n - 2)", kg: "2 * n - n % 2" },
      where: [],
      text: gir("{n} × {n} boyutlu kareli bir oyun tahtasının {=n*n} karesinden biri rastgele seçiliyor. Tahtanın dış kenarına değen kareler kenar kareleri, dört köşedeki kareler ise köşe kareleridir.",
        "One of the {=n*n} squares of an {n} × {n} game board is chosen at random. Squares touching the outer edge are edge squares; the four squares in the corners are corner squares.",
        "Eines der {=n*n} Felder eines {n} × {n}-Spielbretts wird zufällig gewählt. Felder am äußeren Rand sind Randfelder, die vier Ecken sind Eckfelder."),
      figure: (v, f) => { const u = 150 / v.n, s = f.svg(320, 170), x0 = 85, y0 = 10; for (let i = 0; i < v.n; i++) for (let j = 0; j < v.n; j++) { const kenar = i === 0 || j === 0 || i === v.n - 1 || j === v.n - 1; s.add(f.rect(x0 + i * u, y0 + j * u, u, u, kenar ? "liq" : "obj"), f.rect(x0 + i * u, y0 + j * u, u, u, "ln")); } return s; },
      parts: [
        say(2, "ke / (n * n)", ["Seçilen karenin kenar karesi olma olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "What is the probability that the chosen square is an edge square? Give a fraction in lowest terms.", "Wie groß ist die Wahrscheinlichkeit für ein Randfeld? Als gekürzter Bruch."],
          ["Kenar kareleri: 4 · {n} − 4 = {ke} (köşeler iki kez sayılmasın diye 4 çıkarılır). {ke}/{=n*n} = {=ke/(n*n):k}.", "Edge squares: 4 · {n} − 4 = {ke} (subtract 4 so corners are not counted twice). {ke}/{=n*n} = {=ke/(n*n):k}.", "Randfelder: 4 · {n} − 4 = {ke} (4 abziehen, damit Ecken nicht doppelt zählen). {ke}/{=n*n} = {=ke/(n*n):k}."],
          { kesir: true, partial: [{ points: 1, text: L3("Köşeleri iki kez sayar.", "Counts the corners twice.", "Zählt Ecken doppelt.") }] }),
        say(2, "4 / (n * n)", ["Seçilen karenin köşe karesi olma olasılığı kaçtır?", "What is the probability that it is a corner square?", "Wie groß ist die Wahrscheinlichkeit für ein Eckfeld?"],
          ["4/{=n*n} = {=4/(n*n):k}.", "4/{=n*n} = {=4/(n*n):k}.", "4/{=n*n} = {=4/(n*n):k}."], { kesir: true }),
        say(2, "ic / (n * n)", ["Seçilen karenin kenara değmeyen bir iç kare olma olasılığı kaçtır?", "What is the probability that it is an inner square not touching the edge?", "Wie groß ist die Wahrscheinlichkeit für ein inneres Feld?"],
          ["İç kareler ({n} − 2)² = {ic}: {ic}/{=n*n} = {=ic/(n*n):k}. Bu, kenar karesi olmamanın olasılığıdır.", "Inner squares ({n} − 2)² = {ic}: {ic}/{=n*n} = {=ic/(n*n):k}. This is the probability of not being an edge square.", "Innere Felder ({n} − 2)² = {ic}: {ic}/{=n*n} = {=ic/(n*n):k}. Das ist die Wahrscheinlichkeit, kein Randfeld zu sein."], { kesir: true }),
        say(2, "kg / (n * n)", ["Seçilen karenin iki köşegenden en az biri üzerinde olma olasılığı kaçtır?", "What is the probability that the chosen square lies on at least one of the two diagonals?", "Wie groß ist die Wahrscheinlichkeit, dass das Feld auf mindestens einer Diagonale liegt?"],
          ["Her köşegende {n} kare var; {if:n % 2 == 1|ortadaki kare iki köşegende de olduğundan 2 · {n} − 1 = {kg}|köşegenlerin ortak karesi olmadığından 2 · {n} = {kg}}. {kg}/{=n*n} = {=kg/(n*n):k}.", "Each diagonal has {n} squares; {if:n % 2 == 1|the middle square is on both, so 2 · {n} − 1 = {kg}|they share no square, so 2 · {n} = {kg}}. {kg}/{=n*n} = {=kg/(n*n):k}.", "Jede Diagonale hat {n} Felder; {if:n % 2 == 1|das mittlere liegt auf beiden: 2 · {n} − 1 = {kg}|sie haben kein gemeinsames Feld: 2 · {n} = {kg}}. {kg}/{=n*n} = {=kg/(n*n):k}."], { kesir: true }),
        yazi(["Kenar karesi olma olasılığı ile iç kare olma olasılığının toplamı kaçtır? Bu sonucun nedenini olay ve tümleyen kavramlarıyla açıklayınız.", "What is the sum of the probabilities of an edge square and an inner square? Explain the reason using event and complement.", "Wie groß ist die Summe der Wahrscheinlichkeiten für Rand- und inneres Feld? Begründe mit Ereignis und Gegenereignis."],
          ["Toplam 1'dir: {=ke/(n*n):k} + {=ic/(n*n):k} = 1. Her kare ya kenara değer ya da değmez; iki olay ayrıktır ve birlikte bütün örnek uzayı oluşturur. Bu yüzden iç kare olayı, kenar karesi olayının tümleyenidir ve olasılıkları toplamı 1 olur.", "The sum is 1: {=ke/(n*n):k} + {=ic/(n*n):k} = 1. Every square either touches the edge or not; the two events are disjoint and together make up the whole sample space. So the inner-square event is the complement of the edge event and the probabilities add to 1.", "Die Summe ist 1: {=ke/(n*n):k} + {=ic/(n*n):k} = 1. Jedes Feld berührt den Rand oder nicht; die Ereignisse sind unvereinbar und bilden zusammen den ganzen Ergebnisraum. Das innere Feld ist das Gegenereignis zum Randfeld, die Summe ist 1."],
          [["Toplamın 1 olduğunu bulur.", "Finds that the sum is 1.", "Findet die Summe 1."], ["Olayların tümleyen olduğunu açıklar.", "Explains that the events are complements.", "Erklärt das Gegenereignis."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-olasilik-model", topic: "mat-olasilik", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
