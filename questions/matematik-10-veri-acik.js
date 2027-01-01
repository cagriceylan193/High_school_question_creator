// MATEMATİK · 10. sınıf, veri (açık uçlu, #306): iki dolum makinesinde standart sapma, puanlara ekleme ve çarpmanın
// etkisi, karne notunda ağırlıklı ortalama, ev fiyatlarında aykırı değer ile medyan, çocuk sayısı frekans tablosu.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-veri-acik.js verileri tek tek kurup hesaplayarak bağımsız çözer.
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
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const AC = [
    // --- 1) iki dolum makinesinde standart sapma ---
    {
      vars: { m: { values: [250, 300, 330, 500] }, t: { min: 1, max: 2 }, sB: { min: 2, max: 9 }, sA: "5 * t" },
      where: ["sB != sA"],
      text: gir("Bir fabrikada iki makine şişelere su dolduruyor. Her makineden dört şişe ölçülmüştür (mL). A makinesi: {=m-7*t}, {=m-t}, {=m+t}, {=m+7*t}. B makinesi: {=m-sB}, {=m-sB}, {=m+sB}, {=m+sB}. Standart sapma, verilerin ortalamadan farklarının karelerinin ortalamasının kareköküdür.",
        "Two machines fill water bottles. Four bottles from each were measured (mL). Machine A: {=m-7*t}, {=m-t}, {=m+t}, {=m+7*t}. Machine B: {=m-sB}, {=m-sB}, {=m+sB}, {=m+sB}. The standard deviation is the square root of the mean of the squared differences from the mean.",
        "Zwei Maschinen füllen Wasserflaschen. Von jeder wurden vier Flaschen gemessen (mL). Maschine A: {=m-7*t}, {=m-t}, {=m+t}, {=m+7*t}. Maschine B: {=m-sB}, {=m-sB}, {=m+sB}, {=m+sB}. Die Standardabweichung ist die Wurzel aus dem Mittel der quadrierten Abweichungen vom Mittelwert."),
      figure: (v, f) => { const s = f.svg(320, 120), lo = v.m - Math.max(7 * v.t, v.sB) - 3, hi = v.m + Math.max(7 * v.t, v.sB) + 3, X = (w) => 30 + (260 * (w - lo)) / (hi - lo); [["A", 36, [v.m - 7 * v.t, v.m - v.t, v.m + v.t, v.m + 7 * v.t]], ["B", 80, [v.m - v.sB, v.m - v.sB, v.m + v.sB, v.m + v.sB]]].forEach(([ad, y, w]) => { s.add(f.line(30, y, 290, y, "ln"), f.text(18, y + 4, ad, { size: 12, cls: "b" })); const kat = {}; w.forEach((x) => { kat[x] = (kat[x] || 0) + 1; s.add(f.circle(X(x), y - 10 * (kat[x] - 1), 4.5, "dot")); }); }); s.add(f.line(X(v.m), 14, X(v.m), 96, "dash"), f.text(X(v.m), 112, f.n(v.m) + " mL", { size: 11 })); return s; },
      parts: [
        say(2, "m", ["A makinesinin doldurduğu şişelerin ortalaması kaç mL'dir?", "What is the mean for machine A, in mL?", "Wie groß ist der Mittelwert bei Maschine A (mL)?"],
          ["Sapmalar −{=7*t}, −{t}, {t}, {=7*t}; toplamları 0 olduğundan ortalama {m}.", "The deviations −{=7*t}, −{t}, {t}, {=7*t} add to 0, so the mean is {m}.", "Die Abweichungen −{=7*t}, −{t}, {t}, {=7*t} ergeben 0, also ist der Mittelwert {m}."]),
        say(2, "sA", ["A makinesinin standart sapması kaç mL'dir?", "What is machine A's standard deviation in mL?", "Wie groß ist die Standardabweichung von A (mL)?"],
          ["Karelerin ortalaması ({=49*t*t} + {=t*t} + {=t*t} + {=49*t*t}) / 4 = {=25*t*t}; √{=25*t*t} = {sA}.", "Mean of squares ({=49*t*t} + {=t*t} + {=t*t} + {=49*t*t}) / 4 = {=25*t*t}; √{=25*t*t} = {sA}.", "Mittel der Quadrate ({=49*t*t} + {=t*t} + {=t*t} + {=49*t*t}) / 4 = {=25*t*t}; √{=25*t*t} = {sA}."],
          { partial: [{ points: 1, text: L3("Varyansı bulur ama karekök almaz.", "Finds the variance but takes no square root.", "Findet die Varianz, zieht aber keine Wurzel.") }] }),
        say(2, "sB", ["B makinesinin standart sapması kaç mL'dir?", "What is machine B's standard deviation in mL?", "Wie groß ist die Standardabweichung von B (mL)?"],
          ["Her sapmanın karesi {=sB*sB}: ortalama {=sB*sB}, karekök {sB}.", "Every squared deviation is {=sB*sB}: mean {=sB*sB}, root {sB}.", "Jede quadrierte Abweichung ist {=sB*sB}: Mittel {=sB*sB}, Wurzel {sB}."]),
        say(2, "min(sA, sB)", ["Daha tutarlı dolum yapan makinenin standart sapması kaç mL'dir?", "What is the standard deviation of the more consistent machine, in mL?", "Wie groß ist die Standardabweichung der gleichmäßigeren Maschine (mL)?"],
          ["Tutarlılık küçük standart sapma demektir: min({sA}, {sB}) = {=min(sA,sB)}.", "Consistency means a small standard deviation: min({sA}, {sB}) = {=min(sA,sB)}.", "Gleichmäßig heißt kleine Standardabweichung: min({sA}, {sB}) = {=min(sA,sB)}."]),
        yazi(["İki makinenin ortalamaları aynıdır. Fabrika hangi makineyi tercih etmelidir? Standart sapmanın anlamıyla açıklayınız.", "Both machines have the same mean. Which should the factory prefer? Explain with the meaning of the standard deviation.", "Beide Maschinen haben denselben Mittelwert. Welche sollte die Fabrik bevorzugen? Erkläre mit der Bedeutung der Standardabweichung."],
          ["Ortalama aynı olduğundan karar yayılıma göre verilir. Standart sapma, verilerin ortalamadan ne kadar uzaklaştığının ölçüsüdür; küçük olan makine şişeleri {m} mL'ye daha yakın doldurur. {if:sA < sB|A makinesinin standart sapması ({sA} mL) daha küçüktür, bu yüzden A tercih edilmelidir.|B makinesinin standart sapması ({sB} mL) daha küçüktür, bu yüzden B tercih edilmelidir.}", "With equal means the decision rests on the spread. The standard deviation measures how far the data lie from the mean; the machine with the smaller value fills closer to {m} mL. {if:sA < sB|Machine A has the smaller standard deviation ({sA} mL), so A is preferred.|Machine B has the smaller standard deviation ({sB} mL), so B is preferred.}", "Bei gleichem Mittelwert entscheidet die Streuung. Die Standardabweichung misst, wie weit die Daten vom Mittelwert liegen; die kleinere füllt näher an {m} mL. {if:sA < sB|A hat die kleinere Standardabweichung ({sA} mL), also A.|B hat die kleinere Standardabweichung ({sB} mL), also B.}"],
          [["Ortalamanın karar için yetmediğini belirtir.", "States that the mean alone cannot decide.", "Nennt, dass der Mittelwert nicht reicht."], ["Küçük standart sapmayı seçer ve anlamını açıklar.", "Chooses the smaller standard deviation and explains it.", "Wählt die kleinere Standardabweichung mit Begründung."]]),
      ],
    },
    // --- 2) puanlara ekleme ve çarpmanın etkisi ---
    {
      vars: { ort: { min: 55, max: 70 }, ss: { min: 6, max: 14 }, c: { min: 3, max: 10 }, kk: { values: [110, 120, 125, 150] }, k: "kk / 100" },
      where: ["(ort * kk) % 100 == 0", "(ss * kk) % 100 == 0"],
      text: gir("Bir sınıfta yapılan sınavda puanların ortalaması {ort}, standart sapması {ss} olarak hesaplanmıştır. Öğretmen iki farklı düzeltme düşünüyor: her öğrencinin puanına {c} puan eklemek ya da her puanı {k} ile çarpmak.",
        "In a class test the mean score was {ort} and the standard deviation {ss}. The teacher is considering two adjustments: adding {c} points to every score, or multiplying every score by {k}.",
        "In einem Test war der Mittelwert {ort} und die Standardabweichung {ss}. Die Lehrkraft überlegt zwei Anpassungen: jeder Punktzahl {c} Punkte hinzufügen oder jede Punktzahl mit {k} multiplizieren."),
      figure: (v, f) => bilgi(f, [["", L(f, "Ortalama", "Mean", "Mittelwert"), L(f, "Std. sapma", "Std. dev.", "Std.-abw.")], [L(f, "Şimdi", "Now", "Jetzt"), f.n(v.ort), f.n(v.ss)], ["+" + f.n(v.c), "?", "?"], ["× " + f.n(v.k), "?", "?"]], [100, 100, 100]),
      parts: [
        say(2, "ort + c", ["Her puana {c} eklenirse yeni ortalama kaç olur?", "If {c} is added to every score, what is the new mean?", "Wie groß ist der neue Mittelwert, wenn jede Punktzahl um {c} erhöht wird?"],
          ["Her veri {c} artınca toplam 'n · {c}' artar, ortalama {c} artar: {=ort+c}.", "Each value grows by {c}, so the mean grows by {c}: {=ort+c}.", "Jeder Wert wächst um {c}, also auch der Mittelwert: {=ort+c}."]),
        say(2, "ss", ["Bu durumda yeni standart sapma kaç olur?", "What is the new standard deviation then?", "Wie groß ist dann die neue Standardabweichung?"],
          ["Her veri ve ortalama aynı miktar kaydığından farklar değişmez: {ss}.", "Each value and the mean shift by the same amount, so the differences stay the same: {ss}.", "Werte und Mittelwert verschieben sich gleich, die Abweichungen bleiben: {ss}."],
          { partial: [{ points: 1, text: L3("Standart sapmaya da {c} ekler.", "Adds {c} to the standard deviation as well.", "Addiert {c} auch zur Standardabweichung.") }] }),
        say(2, "ort * k", ["Her puan {k} ile çarpılırsa yeni ortalama kaç olur?", "If every score is multiplied by {k}, what is the new mean?", "Wie groß ist der neue Mittelwert, wenn jede Punktzahl mit {k} multipliziert wird?"],
          ["{ort} · {k} = {=ort*k}.", "{ort} · {k} = {=ort*k}.", "{ort} · {k} = {=ort*k}."]),
        say(2, "ss * k", ["Bu durumda yeni standart sapma kaç olur?", "What is the new standard deviation then?", "Wie groß ist dann die neue Standardabweichung?"],
          ["Ortalamadan farklar da {k} ile çarpılır: {ss} · {k} = {=ss*k}.", "The differences from the mean are multiplied by {k} too: {ss} · {k} = {=ss*k}.", "Auch die Abweichungen werden mit {k} multipliziert: {ss} · {k} = {=ss*k}."]),
        yazi(["Puanlara sabit sayı eklemek neden standart sapmayı değiştirmez, ama puanları bir sayıyla çarpmak değiştirir? Açıklayınız.", "Why does adding a constant to the scores leave the standard deviation unchanged, while multiplying them by a number changes it? Explain.", "Warum ändert das Addieren einer Konstante die Standardabweichung nicht, das Multiplizieren aber schon? Erkläre."],
          ["Standart sapma, verilerin ortalamadan farklarına bağlıdır. {c} eklenince hem her veri hem ortalama {c} artar; farklar aynı kalır, yayılım değişmez. {k} ile çarpınca her veri ve ortalama {k} katına çıkar; farklar da {k} katına çıkar, bu yüzden standart sapma {ss} · {k} = {=ss*k} olur.", "The standard deviation depends on the differences from the mean. Adding {c} raises every value and the mean by {c}; the differences and the spread stay the same. Multiplying by {k} scales every value and the mean by {k}, so the differences and the standard deviation scale too: {ss} · {k} = {=ss*k}.", "Die Standardabweichung hängt von den Abweichungen vom Mittelwert ab. Addiert man {c}, steigen Werte und Mittelwert um {c}; die Abweichungen bleiben. Multipliziert man mit {k}, werden Werte, Mittelwert und damit die Abweichungen {k}-fach: {ss} · {k} = {=ss*k}."],
          [["Standart sapmanın farklara bağlı olduğunu belirtir.", "States that the standard deviation depends on differences.", "Nennt die Abhängigkeit von den Abweichungen."], ["Toplama ve çarpmanın farklara etkisini doğru karşılaştırır.", "Compares the effect of adding and multiplying correctly.", "Vergleicht Addition und Multiplikation richtig."]]),
      ],
    },
    // --- 3) karne notunda ağırlıklı ortalama ---
    {
      vars: { w1: { values: [40, 50, 60] }, w2: { values: [20, 30] }, y: { min: 50, max: 95 }, p: { min: 50, max: 100 }, r: { min: 50, max: 100 }, H: { values: [70, 75, 80, 85] },
        w3: "100 - w1 - w2", ort: "(w1 * y + w2 * p + w3 * r) / 100", gy: "(100 * H - w2 * p - w3 * r) / w1" },
      where: ["w3 >= 10", "ort == round(ort)", "gy == round(gy)", "gy > y", "gy <= 100"],
      text: gir("Bir dersin dönem notu; yazılı sınav %{w1}, proje %{w2} ve performans görevi %{w3} ağırlıkla hesaplanıyor. Bir öğrenci yazılıdan {y}, projeden {p}, performans görevinden {r} puan almıştır.",
        "A term grade is computed with weights {w1} % for the written exam, {w2} % for the project and {w3} % for the performance task. A student scored {y} on the exam, {p} on the project and {r} on the task.",
        "Eine Halbjahresnote wird mit {w1} % Klassenarbeit, {w2} % Projekt und {w3} % Leistungsaufgabe gewichtet. Jemand erzielte {y} in der Arbeit, {p} im Projekt und {r} in der Aufgabe."),
      figure: (v, f) => { const s = f.svg(320, 90), W = 280; let x = 20; [[v.w1, L(f, "yazılı", "exam", "Arbeit"), "liq"], [v.w2, L(f, "proje", "project", "Projekt"), "liq2"], [v.w3, L(f, "performans", "task", "Aufgabe"), "obj"]].forEach(([w, ad, c]) => { const g = (W * w) / 100; s.add(f.rect(x, 30, g, 30, c), f.rect(x, 30, g, 30, "ln"), f.text(x + g / 2, w < 15 ? 22 : 50, "%" + f.n(w), { size: 12, cls: "b", halo: true }), f.text(x + g / 2, 78, ad, { size: 11, cls: "mut" })); x += g; }); return s; },
      parts: [
        say(2, "ort", ["Öğrencinin dönem notu kaçtır?", "What is the student's term grade?", "Wie lautet die Halbjahresnote?"],
          ["({w1} · {y} + {w2} · {p} + {w3} · {r}) / 100 = {=w1*y+w2*p+w3*r} / 100 = {ort}.", "({w1} · {y} + {w2} · {p} + {w3} · {r}) / 100 = {=w1*y+w2*p+w3*r} / 100 = {ort}.", "({w1} · {y} + {w2} · {p} + {w3} · {r}) / 100 = {=w1*y+w2*p+w3*r} / 100 = {ort}."],
          { partial: [{ points: 1, text: L3("Üç puanın düz ortalamasını alır.", "Takes the plain mean of the three scores.", "Nimmt das einfache Mittel.") }] }),
        say(2, "w1 * y / 100", ["Dönem notuna yazılı sınavın katkısı kaç puandır?", "How many points does the written exam contribute to the grade?", "Wie viele Punkte trägt die Klassenarbeit zur Note bei?"],
          ["{y} · {w1}/100 = {=w1*y/100}.", "{y} · {w1}/100 = {=w1*y/100}.", "{y} · {w1}/100 = {=w1*y/100}."]),
        say(2, "gy", ["Öğrencinin dönem notunun {H} olması için yazılıdan kaç alması gerekirdi?", "What exam score would the student have needed for a grade of {H}?", "Welche Arbeitspunkte wären für die Note {H} nötig gewesen?"],
          ["{w1} · x + {=w2*p+w3*r} = {=100*H} ⇒ x = {gy}.", "{w1} · x + {=w2*p+w3*r} = {=100*H} ⇒ x = {gy}.", "{w1} · x + {=w2*p+w3*r} = {=100*H} ⇒ x = {gy}."]),
        say(2, "w1 / 10", ["Yazılı puanı 10 artarsa dönem notu kaç puan artar?", "If the exam score rises by 10, by how much does the grade rise?", "Um wie viel steigt die Note, wenn die Arbeit 10 Punkte mehr bringt?"],
          ["10 · {w1}/100 = {=w1/10}.", "10 · {w1}/100 = {=w1/10}.", "10 · {w1}/100 = {=w1/10}."]),
        yazi(["Bir öğrenci \"Üç notun ortalamasını alırsam dönem notumu bulurum\" diyor. Bu yöntemin ne zaman doğru, ne zaman yanlış sonuç verdiğini açıklayınız.", "A student says: I get my term grade by averaging the three scores. Explain when this gives the right result and when not.", "Jemand sagt: Ich erhalte meine Note als Mittel der drei Punktzahlen. Erkläre, wann das stimmt und wann nicht."],
          ["Düz ortalama her puana eşit ağırlık verir. Ağırlıklar farklı olduğunda büyük ağırlıklı yazılı sınav nota daha çok etki eder. Düz ortalama yalnız ağırlıklar eşitse ya da üç puan eşitse doğru sonuç verir. Bu öğrencide düz ortalama {=round(100*(y+p+r)/3)/100}, doğru ağırlıklı ortalama {ort} olur.", "A plain mean gives every score the same weight. With different weights the heavily weighted exam matters more. The plain mean is right only when the weights are equal or all three scores are equal. Here the plain mean is {=round(100*(y+p+r)/3)/100}, the correct weighted mean {ort}.", "Das einfache Mittel gewichtet alle gleich. Bei verschiedenen Gewichten zählt die stark gewichtete Arbeit mehr. Es stimmt nur bei gleichen Gewichten oder gleichen Punktzahlen. Hier ergibt das einfache Mittel {=round(100*(y+p+r)/3)/100}, das gewichtete {ort}."],
          [["Ağırlıkların farklı olmasının etkisini açıklar.", "Explains the effect of different weights.", "Erklärt die Wirkung verschiedener Gewichte."], ["Düz ortalamanın doğru olduğu durumu belirtir.", "Names when the plain mean is correct.", "Nennt, wann das einfache Mittel stimmt."]]),
      ],
    },
    // --- 4) ev fiyatlarında aykırı değer ---
    {
      vars: Object.assign({ h1: { min: 30, max: 40 } }, Object.fromEntries([2, 3, 4, 5, 6].map((i) => ["g" + i, { min: 1, max: 6 }])), { h2: "h1 + g2", h3: "h2 + g3", h4: "h3 + g4", h5: "h4 + g5", h6: "h5 + g6", X: { values: [300, 400, 500, 600] } }),
      where: ["(h1 + h2 + h3 + h4 + h5 + h6 + X) % 7 == 0", "(h1 + h2 + h3 + h4 + h5 + h6) % 6 == 0"],
      text: gir("Bir sokaktaki yedi evin kira bedelleri (yüz TL) şöyledir: {h1}, {h2}, {h3}, {h4}, {h5}, {h6} ve {X}. Sonuncusu büyük bir villadır. Bir emlak sitesi, sokaktaki kiraları tek bir sayıyla özetlemek istiyor.",
        "The rents of seven houses in a street (hundreds of TL) are {h1}, {h2}, {h3}, {h4}, {h5}, {h6} and {X}. The last one is a large villa. A property website wants to summarise the street's rents with one number.",
        "Die Mieten von sieben Häusern einer Straße (Hundert TL) sind {h1}, {h2}, {h3}, {h4}, {h5}, {h6} und {X}. Das letzte ist eine große Villa. Eine Immobilienseite möchte die Mieten mit einer Zahl zusammenfassen."),
      figure: (v, f) => { const s = f.svg(320, 150), d = [v.h1, v.h2, v.h3, v.h4, v.h5, v.h6, v.X], H = (x) => (110 * x) / v.X; d.forEach((x, i) => s.add(f.rect(24 + 40 * i, 124 - H(x), 28, H(x), i === 6 ? "liq2" : "liq"), f.rect(24 + 40 * i, 124 - H(x), 28, H(x), "ln"), f.text(38 + 40 * i, 140, f.n(x), { size: 10 }))); return s; },
      parts: [
        say(2, "(h1 + h2 + h3 + h4 + h5 + h6 + X) / 7", ["Yedi kiranın aritmetik ortalaması kaçtır?", "What is the arithmetic mean of the seven rents?", "Wie groß ist das arithmetische Mittel der sieben Mieten?"],
          ["Toplam {=h1+h2+h3+h4+h5+h6+X}; {=h1+h2+h3+h4+h5+h6+X} / 7 = {=(h1+h2+h3+h4+h5+h6+X)/7}.", "Total {=h1+h2+h3+h4+h5+h6+X}; divided by 7: {=(h1+h2+h3+h4+h5+h6+X)/7}.", "Summe {=h1+h2+h3+h4+h5+h6+X}; geteilt durch 7: {=(h1+h2+h3+h4+h5+h6+X)/7}."]),
        say(2, "h4", ["Kiraların medyanı kaçtır?", "What is the median rent?", "Wie groß ist der Median?"],
          ["Sıralı yedi verinin ortancası 4. veridir: {h4}.", "The middle of seven ordered values is the 4th: {h4}.", "Der Median von sieben geordneten Werten ist der 4.: {h4}."]),
        say(2, "(h1 + h2 + h3 + h4 + h5 + h6) / 6", ["Villa çıkarılırsa kalan altı kiranın ortalaması kaç olur?", "Without the villa, what is the mean of the other six rents?", "Wie groß ist ohne die Villa das Mittel der übrigen sechs?"],
          ["{=h1+h2+h3+h4+h5+h6} / 6 = {=(h1+h2+h3+h4+h5+h6)/6}.", "{=h1+h2+h3+h4+h5+h6} / 6 = {=(h1+h2+h3+h4+h5+h6)/6}.", "{=h1+h2+h3+h4+h5+h6} / 6 = {=(h1+h2+h3+h4+h5+h6)/6}."]),
        say(2, "(h3 + h4) / 2", ["Villa çıkarılırsa kalan altı kiranın medyanı kaç olur?", "Without the villa, what is the median of the other six rents?", "Wie groß ist ohne die Villa der Median der übrigen sechs?"],
          ["Altı verinin ortadaki iki değerinin ortalaması: ({h3} + {h4}) / 2 = {=(h3+h4)/2}.", "Mean of the two middle values of six: ({h3} + {h4}) / 2 = {=(h3+h4)/2}.", "Mittel der beiden mittleren Werte: ({h3} + {h4}) / 2 = {=(h3+h4)/2}."],
          { partial: [{ points: 1, text: L3("Ortadaki iki değeri bulur ama ortalamasını almaz.", "Finds the two middle values but does not average them.", "Findet die beiden Mitten, mittelt sie aber nicht.") }] }),
        yazi(["Emlak sitesi sokaktaki tipik kirayı göstermek için ortalamayı mı, medyanı mı kullanmalıdır? Villa çıkarılınca iki ölçünün nasıl değiştiğini kullanarak açıklayınız.", "Should the website use the mean or the median to show a typical rent in the street? Explain using how both change when the villa is removed.", "Sollte die Seite für eine typische Miete den Mittelwert oder den Median nehmen? Erkläre damit, wie sich beide ohne die Villa ändern."],
          ["Medyan kullanılmalıdır. Villa aykırı bir değerdir ve ortalamayı {=(h1+h2+h3+h4+h5+h6+X)/7} gibi, evlerin çoğundan yüksek bir değere çeker. Villa çıkarılınca ortalama {=(h1+h2+h3+h4+h5+h6)/6} değerine düşer, yani çok değişir; medyan ise {h4} değerinden {=(h3+h4)/2} değerine, az değişir. Medyan aykırı değerden az etkilendiği için tipik kirayı daha iyi gösterir.", "The median should be used. The villa is an outlier and pulls the mean up to {=(h1+h2+h3+h4+h5+h6+X)/7}, higher than most houses. Without it the mean drops to {=(h1+h2+h3+h4+h5+h6)/6}, a large change, while the median only moves from {h4} to {=(h3+h4)/2}. Being hardly affected by outliers, the median shows the typical rent better.", "Der Median. Die Villa ist ein Ausreißer und hebt den Mittelwert auf {=(h1+h2+h3+h4+h5+h6+X)/7}, über die meisten Häuser. Ohne sie fällt er auf {=(h1+h2+h3+h4+h5+h6)/6}, eine große Änderung; der Median ändert sich nur von {h4} auf {=(h3+h4)/2}. Er zeigt die typische Miete besser."],
          [["Medyanı seçer.", "Chooses the median.", "Wählt den Median."], ["Aykırı değerin ortalamaya etkisini sayılarla gösterir.", "Shows the outlier's effect on the mean with numbers.", "Zeigt die Wirkung des Ausreißers mit Zahlen."]]),
      ],
    },
    // --- 5) çocuk sayısı frekans tablosu ---
    {
      vars: Object.assign(Object.fromEntries([0, 1, 2, 3, 4].map((i) => ["f" + i, { min: 2, max: 14 }])), { N: "f0 + f1 + f2 + f3 + f4", T: "f1 + 2 * f2 + 3 * f3 + 4 * f4",
        mod: "if(f0 > max(f1, max(f2, max(f3, f4))), 0, if(f1 > max(f0, max(f2, max(f3, f4))), 1, if(f2 > max(f0, max(f1, max(f3, f4))), 2, if(f3 > max(f0, max(f1, max(f2, f4))), 3, 4))))",
        med: "if(f0 >= (N + 1) / 2, 0, if(f0 + f1 >= (N + 1) / 2, 1, if(f0 + f1 + f2 >= (N + 1) / 2, 2, if(f0 + f1 + f2 + f3 >= (N + 1) / 2, 3, 4))))" }),
      where: ["N % 2 == 1", "if(f4 > max(f0, max(f1, max(f2, f3))), 1, 0) + if(f3 > max(f0, max(f1, max(f2, f4))), 1, 0) + if(f2 > max(f0, max(f1, max(f3, f4))), 1, 0) + if(f1 > max(f0, max(f2, max(f3, f4))), 1, 0) + if(f0 > max(f1, max(f2, max(f3, f4))), 1, 0) == 1", "N <= 45"],
      text: gir("Bir mahallede ailelere kaç çocukları olduğu sorulmuş ve yanıtlar frekans tablosunda toplanmıştır.",
        "Families in a neighbourhood were asked how many children they have; the answers are collected in the frequency table.",
        "Familien in einem Viertel wurden nach ihrer Kinderzahl gefragt; die Antworten stehen in der Häufigkeitstabelle."),
      figure: (v, f) => { const s = f.svg(320, 76); s.add(f.table(6, 8, [104, 42, 42, 42, 42, 42], 28, [[L(f, "Çocuk sayısı", "Children", "Kinder"), "0", "1", "2", "3", "4"], [L(f, "Aile sayısı", "Families", "Familien"), ...[0, 1, 2, 3, 4].map((i) => f.n(v["f" + i]))]])); return s; },
      parts: [
        say(2, "N", ["Ankete kaç aile katılmıştır?", "How many families took part?", "Wie viele Familien haben teilgenommen?"],
          ["{f0} + {f1} + {f2} + {f3} + {f4} = {N}.", "{f0} + {f1} + {f2} + {f3} + {f4} = {N}.", "{f0} + {f1} + {f2} + {f3} + {f4} = {N}."]),
        say(2, "T / N", ["Aile başına ortalama çocuk sayısı kaçtır? (Sadeleştirilmiş kesir ya da ondalık sayı olarak yazınız.)", "What is the mean number of children per family? (Give a fraction in lowest terms or a decimal.)", "Wie viele Kinder hat eine Familie im Mittel? (Gekürzter Bruch oder Dezimalzahl.)"],
          ["Toplam çocuk: 0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} + 4 · {f4} = {T}; {T} / {N} = {=T/N:k}.", "Total children: 0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} + 4 · {f4} = {T}; {T} / {N} = {=T/N:k}.", "Kinder insgesamt: 0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} + 4 · {f4} = {T}; {T} / {N} = {=T/N:k}."],
          { kesir: true, partial: [{ points: 1, text: L3("Aile sayılarının ortalamasını alır.", "Averages the numbers of families instead.", "Mittelt stattdessen die Familienzahlen.") }] }),
        say(2, "mod", ["Verilerin modu (tepe değeri) kaçtır?", "What is the mode of the data?", "Welcher Wert ist der Modus?"],
          ["En çok aileye karşılık gelen çocuk sayısı: {mod}.", "The number of children with the most families: {mod}.", "Die Kinderzahl mit den meisten Familien: {mod}."]),
        say(2, "med", ["Verilerin medyanı kaçtır?", "What is the median of the data?", "Wie groß ist der Median?"],
          ["{N} veri sıralanınca ortadaki {=(N+1)/2}. veri, birikimli frekanslara bakılarak {med} çocuk olarak bulunur.", "With {N} values, the middle one is number {=(N+1)/2}; the cumulative frequencies show it is {med} children.", "Bei {N} Werten ist der mittlere der {=(N+1)/2}.; laut kumulierten Häufigkeiten {med} Kinder."]),
        yazi(["Bir öğrenci ortalamayı (0 + 1 + 2 + 3 + 4) / 5 = 2 olarak hesaplıyor. Bu hesabın neden yanlış olduğunu açıklayınız.", "A student computes the mean as (0 + 1 + 2 + 3 + 4) / 5 = 2. Explain why this is wrong.", "Jemand rechnet den Mittelwert als (0 + 1 + 2 + 3 + 4) / 5 = 2. Erkläre, warum das falsch ist."],
          ["Bu hesap, her çocuk sayısını bir kez sayar; oysa her değer tablodaki aile sayısı kadar tekrar eder. Örneğin {f2} aile 2 çocuklu olduğu için 2 değeri {f2} kez toplanmalıdır. Doğru ortalama, değerlerin frekanslarla çarpılıp toplanması ve toplam aile sayısına bölünmesiyle bulunur: {T} / {N} = {=T/N:k}.", "It counts each number of children once, but each value occurs as many times as there are families with it. For example {f2} families have 2 children, so 2 must be counted {f2} times. The correct mean multiplies each value by its frequency, adds, and divides by the number of families: {T} / {N} = {=T/N:k}.", "So zählt jede Kinderzahl einmal, doch jeder Wert kommt so oft vor, wie es Familien damit gibt. {f2} Familien haben 2 Kinder, also zählt 2 {f2}-mal. Richtig: Werte mal Häufigkeit addieren und durch die Familienzahl teilen: {T} / {N} = {=T/N:k}."],
          [["Frekansların dikkate alınmadığını belirtir.", "States that the frequencies were ignored.", "Nennt das Übergehen der Häufigkeiten."], ["Doğru hesap yöntemini verir.", "Gives the correct method.", "Gibt das richtige Verfahren an."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-veri-karar", topic: "mat-veri", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
