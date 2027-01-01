// MATEMATİK · 9. sınıf, sayılar (açık uçlu, #306): karekökle bahçe ölçüsü, düşme süresinde kök, fotoğraf büyütmede
// kesirli kuvvetler, bilimsel gösterimle karşılaştırma ve kare farkı özdeşliğiyle oturma düzeni. Her kurgunun kendi bağlamı ve şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-sayi-acik.js sayarak ve adım adım hesaplayarak bağımsız çözer.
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
    // --- 1) karekökle bahçe ---
    {
      vars: { a: { min: 2, max: 7 }, b: { values: [2, 3, 5, 6, 7] }, A: "a * a * b", kk: "floor(A ^ 0.5)", cit: "ceil(4 * a * b ^ 0.5)" },
      where: ["A <= 300", "A >= 20"],
      text: gir("Kare biçimli bir sebze bahçesinin alanı {A} m²'dir. Bahçenin kenar uzunluğu √{A} m'dir.",
        "A square vegetable garden has an area of {A} m². Its side length is √{A} m.",
        "Ein quadratischer Gemüsegarten hat eine Fläche von {A} m². Seine Seitenlänge ist √{A} m."),
      figure: (v, f) => {
        const s = f.svg(320, 170);
        s.add(f.rect(100, 24, 120, 120, "liq2"), f.rect(100, 24, 120, 120, "ln thick"), f.text(160, 88, f.n(v.A) + " m²", { size: 14, cls: "b" }));
        s.add(f.dimH(100, 220, 158, "√" + f.n(v.A) + " m"));
        return s;
      },
      parts: [
        say(2, "kk", ["√{A} hangi iki ardışık tam sayı arasındadır? Küçük olanı yazınız.", "Between which two consecutive integers does √{A} lie? Write the smaller one.", "Zwischen welchen zwei aufeinanderfolgenden ganzen Zahlen liegt √{A}? Gib die kleinere an."],
          ["{kk}² = {=kk*kk} &lt; {A} &lt; {=(kk+1)*(kk+1)} = {=kk+1}² olduğundan {kk} &lt; √{A} &lt; {=kk+1}.", "{kk}² = {=kk*kk} &lt; {A} &lt; {=(kk+1)*(kk+1)} = {=kk+1}², so {kk} &lt; √{A} &lt; {=kk+1}.", "{kk}² = {=kk*kk} &lt; {A} &lt; {=(kk+1)*(kk+1)} = {=kk+1}², also {kk} &lt; √{A} &lt; {=kk+1}."]),
        say(2, "a", ["Kenar uzunluğu a√{b} biçiminde yazılırsa a kaçtır?", "If the side length is written as a√{b}, what is a?", "Schreibt man die Seitenlänge als a√{b}, wie groß ist a?"],
          ["√{A} = √({=a*a} · {b}) = {a}√{b}.", "√{A} = √({=a*a} · {b}) = {a}√{b}.", "√{A} = √({=a*a} · {b}) = {a}√{b}."]),
        say(2, "cit", ["Bahçenin çevresine çit çekilecektir. Çit 1 m'lik parçalar hâlinde satılıyorsa en az kaç parça alınmalıdır?", "The garden is to be fenced. If the fence is sold in 1 m pieces, how many pieces are needed at least?", "Der Garten soll eingezäunt werden. Der Zaun wird in 1-m-Stücken verkauft. Wie viele Stücke braucht man mindestens?"],
          ["Çevre 4 · {a}√{b} = {=4*a}√{b} ≈ {=round(400*a*b^0.5)/100} m; yukarı yuvarlanınca {cit} parça.", "Perimeter 4 · {a}√{b} = {=4*a}√{b} ≈ {=round(400*a*b^0.5)/100} m; rounded up, {cit} pieces.", "Umfang 4 · {a}√{b} = {=4*a}√{b} ≈ {=round(400*a*b^0.5)/100} m; aufgerundet {cit} Stücke."],
          { partial: [{ points: 1, text: L3("Çevreyi doğru hesaplar ama yuvarlamayı yanlış yapar.", "Computes the perimeter but rounds wrongly.", "Berechnet den Umfang, rundet aber falsch.") }] }),
        say(2, "kk * kk", ["Kenar uzunluğu tam sayı metre olan ve bu bahçenin içine sığan en büyük kare bahçenin alanı kaç m²'dir?", "What is the area of the largest square garden with a whole-number side in metres that fits inside this garden?", "Welche Fläche hat der größte quadratische Garten mit ganzzahliger Seitenlänge (m), der in diesen Garten passt?"],
          ["Kenar en çok {kk} m olabilir: {kk}² = {=kk*kk} m².", "The side can be at most {kk} m: {kk}² = {=kk*kk} m².", "Die Seite ist höchstens {kk} m: {kk}² = {=kk*kk} m²."]),
        yazi(["Bir öğrenci kenar uzunluğunu bir kesir olarak tam doğru yazmaya çalışıyor. Bunun neden mümkün olmadığını açıklayınız.", "A student tries to write the side length exactly as a fraction. Explain why this is impossible.", "Jemand versucht, die Seitenlänge exakt als Bruch zu schreiben. Erkläre, warum das unmöglich ist."],
          ["{A} bir tam sayının karesi değildir; {=a*a} ile {b} çarpımıdır ve {b} tam kare değildir. Bu yüzden √{A} = {a}√{b} irrasyonel bir sayıdır. İrrasyonel sayılar iki tam sayının oranı olarak yazılamaz; ondalık gösterimleri devretmeden sonsuza kadar sürer. Kesirle ancak yaklaşık değer verilebilir.", "{A} is not a perfect square; it is {=a*a} times {b}, and {b} is not a perfect square. So √{A} = {a}√{b} is irrational. Irrational numbers cannot be written as a ratio of two integers; their decimals go on forever without repeating. A fraction can only approximate it.", "{A} ist keine Quadratzahl; es ist {=a*a} mal {b}, und {b} ist keine Quadratzahl. Daher ist √{A} = {a}√{b} irrational. Irrationale Zahlen lassen sich nicht als Quotient zweier ganzer Zahlen schreiben; ihre Dezimalentwicklung ist unendlich und nicht periodisch. Ein Bruch kann nur annähern."],
          [["{A} sayısının tam kare olmadığını belirtir.", "States that {A} is not a perfect square.", "Nennt, dass {A} keine Quadratzahl ist."], ["Sayının irrasyonel olduğunu ve kesirle yazılamayacağını söyler.", "States that the number is irrational and cannot be a fraction.", "Sagt, dass die Zahl irrational ist und kein Bruch sein kann."]]),
      ],
    },
    // --- 2) düşme süresi t = √(h/5) ---
    {
      vars: { t0: { min: 2, max: 6 }, w: { values: [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20] }, T: { min: 2, max: 5 }, h0: "5 * t0 * t0", h1: "5 * w", tk: "floor(w ^ 0.5)" },
      where: ["T != t0"],
      text: gir("Hava direnci ihmal edildiğinde h metre yükseklikten serbest bırakılan bir cismin yere düşme süresi yaklaşık t = √(h / 5) saniyedir.",
        "Ignoring air resistance, an object released from a height of h metres takes about t = √(h / 5) seconds to reach the ground.",
        "Ohne Luftwiderstand braucht ein aus h Metern Höhe losgelassener Körper etwa t = √(h / 5) Sekunden bis zum Boden."),
      figure: (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.rect(60, 20, 50, 150, "obj"), f.line(20, 170, 300, 170, "ln thick"), f.circle(150, 28, 8, "dot"), f.arrow(150, 42, 150, 150, "dash", 6));
        s.add(f.dimV(196, 28, 170, "h", false), f.text(230, 104, "t = √(h / 5)", { size: 13, cls: "b", a: "start" }));
        return s;
      },
      parts: [
        say(2, "t0", ["{h0} m yükseklikten bırakılan cisim kaç saniyede yere düşer?", "How many seconds does an object released from {h0} m take to fall?", "Wie viele Sekunden braucht ein Körper aus {h0} m Höhe?"],
          ["t = √({h0} / 5) = √{=t0*t0} = {t0}.", "t = √({h0} / 5) = √{=t0*t0} = {t0}.", "t = √({h0} / 5) = √{=t0*t0} = {t0}."]),
        say(2, "4 * h0", ["Düşme süresinin {=2*t0} saniye olması için cisim kaç metre yükseklikten bırakılmalıdır?", "From what height in metres must the object be released to fall for {=2*t0} seconds?", "Aus welcher Höhe (m) muss der Körper fallen, damit es {=2*t0} Sekunden dauert?"],
          ["√(h / 5) = {=2*t0} ⇒ h / 5 = {=4*t0*t0} ⇒ h = {=20*t0*t0}.", "√(h / 5) = {=2*t0} ⇒ h / 5 = {=4*t0*t0} ⇒ h = {=20*t0*t0}.", "√(h / 5) = {=2*t0} ⇒ h / 5 = {=4*t0*t0} ⇒ h = {=20*t0*t0}."],
          { partial: [{ points: 1, text: L3("Her iki yanın karesini alır.", "Squares both sides.", "Quadriert beide Seiten.") }] }),
        say(2, "tk", ["{h1} m yükseklikten düşme süresi hangi iki ardışık tam sayı arasındadır? Küçük olanı yazınız.", "Between which two consecutive integers does the fall time from {h1} m lie? Write the smaller one.", "Zwischen welchen zwei aufeinanderfolgenden ganzen Zahlen liegt die Fallzeit aus {h1} m? Gib die kleinere an."],
          ["t = √({h1} / 5) = √{w}; {tk}² = {=tk*tk} &lt; {w} &lt; {=(tk+1)*(tk+1)} olduğundan {tk} &lt; t &lt; {=tk+1}.", "t = √({h1} / 5) = √{w}; {tk}² = {=tk*tk} &lt; {w} &lt; {=(tk+1)*(tk+1)}, so {tk} &lt; t &lt; {=tk+1}.", "t = √({h1} / 5) = √{w}; {tk}² = {=tk*tk} &lt; {w} &lt; {=(tk+1)*(tk+1)}, also {tk} &lt; t &lt; {=tk+1}."]),
        say(2, "5 * T * T", ["Düşme süresinin en çok {T} saniye olduğu kaç farklı tam sayı metre yükseklik vardır (h ≥ 1)?", "For how many whole-number heights in metres (h ≥ 1) is the fall time at most {T} seconds?", "Für wie viele ganzzahlige Höhen in Metern (h ≥ 1) dauert der Fall höchstens {T} Sekunden?"],
          ["√(h / 5) ≤ {T} ⇔ h ≤ {=5*T*T}. 1 ≤ h ≤ {=5*T*T}: {=5*T*T} değer.", "√(h / 5) ≤ {T} ⇔ h ≤ {=5*T*T}. 1 ≤ h ≤ {=5*T*T}: {=5*T*T} values.", "√(h / 5) ≤ {T} ⇔ h ≤ {=5*T*T}. 1 ≤ h ≤ {=5*T*T}: {=5*T*T} Werte."]),
        yazi(["Bir öğrenci \"Yükseklik iki katına çıkarsa düşme süresi de iki katına çıkar\" diyor. Bu görüşü değerlendiriniz.", "A student says: if the height doubles, the fall time doubles too. Evaluate this claim.", "Jemand sagt: Verdoppelt sich die Höhe, verdoppelt sich auch die Fallzeit. Bewerte die Aussage."],
          ["Görüş yanlıştır. h yerine 2h yazılırsa t = √(2h / 5) = √2 · √(h / 5) olur; süre √2 ≈ 1,41 katına çıkar. Süreyi iki katına çıkarmak için yükseklik 4 katına çıkarılmalıdır: örneğin {h0} m için {t0} s, {=4*h0} m için {=2*t0} s.", "The claim is false. With 2h instead of h, t = √(2h / 5) = √2 · √(h / 5), so the time grows by √2 ≈ 1.41. To double the time the height must be multiplied by 4: for example {h0} m gives {t0} s and {=4*h0} m gives {=2*t0} s.", "Die Aussage ist falsch. Mit 2h statt h ist t = √(2h / 5) = √2 · √(h / 5); die Zeit wächst nur um √2 ≈ 1,41. Für die doppelte Zeit braucht man die 4-fache Höhe: {h0} m ergeben {t0} s, {=4*h0} m ergeben {=2*t0} s."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."], ["√2 katını gösterir.", "Shows the factor √2.", "Zeigt den Faktor √2."], ["Dört kat yüksekliğin süreyi iki katına çıkardığını belirtir.", "States that four times the height doubles the time.", "Nennt die vierfache Höhe."]]),
      ],
    },
    // --- 3) fotoğraf büyütme: (3/2)^n ---
    {
      vars: { u: { min: 2, max: 6 }, w0: "8 * u", iR: { min: 1, max: 4 }, R: "pick(iR, 4, 5, 10, 20)", n1: "pick(iR, 2, 2, 3, 4)", Lm: { values: [60, 80, 100, 120, 150] }, nL: "if(w0 * 3 / 2 <= Lm, 1, 0) + if(w0 * 9 / 4 <= Lm, 1, 0) + if(w0 * 27 / 8 <= Lm, 1, 0) + if(w0 * 81 / 16 <= Lm, 1, 0) + if(w0 * 243 / 32 <= Lm, 1, 0) + if(w0 * 729 / 64 <= Lm, 1, 0)" },
      where: ["Lm > w0 * 3 / 2"],
      text: gir("Bir fotoğrafçı, genişliği {w0} cm olan bir fotoğrafı her büyütmede hem genişliğini hem yüksekliğini 3/2 katına çıkararak basıyor.",
        "A photographer prints a photo {w0} cm wide; each enlargement multiplies both its width and its height by 3/2.",
        "Ein Fotograf druckt ein Foto von {w0} cm Breite; jede Vergrößerung multipliziert Breite und Höhe mit 3/2."),
      figure: (v, f) => {
        const s = f.svg(320, 160), k = 0.8;
        [[40, 1], [60, 1.5], [90, 2.25]].forEach(([w, c], i) => { const W = w * k * 1.6, H = W * 0.7, x = 12 + [0, 62, 150][i]; s.add(f.rect(x, 140 - H, W, H, i === 0 ? "liq" : "obj"), f.rect(x, 140 - H, W, H, "ln")); s.add(f.text(x + W / 2, 154, i === 0 ? f.n(v.w0) + " cm" : i === 1 ? "× 3/2" : "× 3/2", { size: 11, cls: i ? "mut" : "b" })); });
        return s;
      },
      parts: [
        say(2, "w0 * 9 / 4", ["İki büyütmeden sonra fotoğrafın genişliği kaç cm olur?", "What is the width in cm after two enlargements?", "Wie breit ist das Foto nach zwei Vergrößerungen (cm)?"],
          ["{w0} · (3/2)² = {w0} · 9/4 = {=w0*9/4}.", "{w0} · (3/2)² = {w0} · 9/4 = {=w0*9/4}.", "{w0} · (3/2)² = {w0} · 9/4 = {=w0*9/4}."]),
        say(2, "81 / 16", ["İki büyütmeden sonra fotoğrafın alanı ilk alanın kaç katı olur? Kesir olarak yazınız.", "After two enlargements, how many times the original area is the area? Give a fraction.", "Das Wievielfache der ursprünglichen Fläche ist die Fläche nach zwei Vergrößerungen? Als Bruch."],
          ["Her büyütmede alan (3/2)² = 9/4 katına çıkar; iki büyütmede (9/4)² = 81/16.", "Each enlargement multiplies the area by (3/2)² = 9/4; two give (9/4)² = 81/16.", "Jede Vergrößerung multipliziert die Fläche mit (3/2)² = 9/4; zwei ergeben (9/4)² = 81/16."],
          { kesir: true, partial: [{ points: 1, text: L3("Alanın 9/4 katına çıktığını bulur.", "Finds that the area grows by 9/4.", "Findet den Faktor 9/4 für die Fläche.") }] }),
        say(2, "n1", ["Fotoğrafın alanı ilk kez kaçıncı büyütmede ilk alanın {R} katını geçer?", "After which enlargement does the area first exceed {R} times the original?", "Nach der wievielten Vergrößerung überschreitet die Fläche erstmals das {R}-Fache?"],
          ["(9/4)¹ = 2,25; (9/4)² ≈ 5,06; (9/4)³ ≈ 11,39; (9/4)⁴ ≈ 25,63. {R} ilk kez {n1}. büyütmede geçilir.", "(9/4)¹ = 2.25; (9/4)² ≈ 5.06; (9/4)³ ≈ 11.39; (9/4)⁴ ≈ 25.63. {R} is first exceeded after enlargement {n1}.", "(9/4)¹ = 2,25; (9/4)² ≈ 5,06; (9/4)³ ≈ 11,39; (9/4)⁴ ≈ 25,63. {R} wird erstmals nach Vergrößerung {n1} überschritten."]),
        say(2, "nL", ["Baskı makinesi en çok {Lm} cm genişliğinde basabiliyor. Fotoğraf en çok kaç kez büyütülebilir?", "The printer can print at most {Lm} cm wide. At most how many enlargements are possible?", "Der Drucker druckt höchstens {Lm} cm breit. Wie viele Vergrößerungen sind höchstens möglich?"],
          ["Genişlikler: {w0}; {=w0*3/2}; {=w0*9/4}; {=w0*27/8}; … {Lm} cm'yi geçmeyen son adım {nL}. büyütmedir.", "Widths: {w0}; {=w0*3/2}; {=w0*9/4}; {=w0*27/8}; … The last step not exceeding {Lm} cm is enlargement {nL}.", "Breiten: {w0}; {=w0*3/2}; {=w0*9/4}; {=w0*27/8}; … Der letzte Schritt bis {Lm} cm ist Vergrößerung {nL}."]),
        yazi(["Kenarlar 3/2 katına çıkınca alanın neden 3/2 katına değil 9/4 katına çıktığını açıklayınız.", "Explain why the area is multiplied by 9/4, not 3/2, when the sides are multiplied by 3/2.", "Erkläre, warum sich die Fläche mit 9/4 und nicht mit 3/2 vervielfacht, wenn die Seiten mit 3/2 multipliziert werden."],
          ["Alan genişlik ile yüksekliğin çarpımıdır ve ikisi de 3/2 katına çıkar. Yeni alan (3/2 · genişlik) · (3/2 · yükseklik) = (3/2)² · eski alan = 9/4 · eski alan olur.", "Area is width times height, and both are multiplied by 3/2. The new area is (3/2 · width) · (3/2 · height) = (3/2)² · old area = 9/4 · old area.", "Die Fläche ist Breite mal Höhe, beide werden mit 3/2 multipliziert. Neue Fläche = (3/2 · Breite) · (3/2 · Höhe) = (3/2)² · alte Fläche = 9/4 · alte Fläche."],
          [["Alanın iki boyutun çarpımı olduğunu kullanır.", "Uses that area is a product of two lengths.", "Nutzt, dass die Fläche ein Produkt zweier Längen ist."], ["(3/2)² = 9/4 sonucuna ulaşır.", "Arrives at (3/2)² = 9/4.", "Kommt auf (3/2)² = 9/4."]]),
      ],
    },
    // --- 4) bilimsel gösterimle karşılaştırma ---
    {
      vars: { a: { values: [4, 6, 8] }, b: { values: [1, 2, 4, 5] }, c: { values: [8, 12, 16, 24] }, N: { values: [200, 400, 500, 800, 1000] } },
      where: ["(1000 * a) % b == 0", "c % a == 0"],
      text: gir("Bir insan saç telinin kalınlığı yaklaşık {a} · 10<sup>−5</sup> m, bir virüsün çapı yaklaşık {b} · 10<sup>−8</sup> m, bir kâğıt yaprağının kalınlığı ise yaklaşık {c} · 10<sup>−5</sup> m'dir.",
        "A human hair is about {a} · 10<sup>−5</sup> m thick, a virus about {b} · 10<sup>−8</sup> m across and a sheet of paper about {c} · 10<sup>−5</sup> m thick.",
        "Ein menschliches Haar ist etwa {a} · 10<sup>−5</sup> m dick, ein Virus hat etwa {b} · 10<sup>−8</sup> m Durchmesser, ein Blatt Papier ist etwa {c} · 10<sup>−5</sup> m dick."),
      figure: (v, f) => bilgi(f, [[L(f, "Nesne", "Object", "Objekt"), L(f, "Ölçü (m)", "Size (m)", "Größe (m)")], [L(f, "Saç teli", "Hair", "Haar"), f.n(v.a) + " · 10⁻⁵"], [L(f, "Virüs", "Virus", "Virus"), f.n(v.b) + " · 10⁻⁸"], [L(f, "Kâğıt yaprağı", "Sheet of paper", "Papierblatt"), f.n(v.c) + " · 10⁻⁵"]], [136, 164]),
      parts: [
        say(2, "1000 * a / b", ["Saç telinin kalınlığı virüsün çapının kaç katıdır?", "How many times the virus diameter is the thickness of the hair?", "Das Wievielfache des Virusdurchmessers ist die Haardicke?"],
          ["({a} · 10<sup>−5</sup>) / ({b} · 10<sup>−8</sup>) = {=a/b} · 10³ = {=1000*a/b}.", "({a} · 10<sup>−5</sup>) / ({b} · 10<sup>−8</sup>) = {=a/b} · 10³ = {=1000*a/b}.", "({a} · 10<sup>−5</sup>) / ({b} · 10<sup>−8</sup>) = {=a/b} · 10³ = {=1000*a/b}."],
          { partial: [{ points: 1, text: L3("10'un kuvvetlerini doğru böler.", "Divides the powers of 10 correctly.", "Teilt die Zehnerpotenzen richtig.") }] }),
        say(2, "100000 / b", ["1 mm uzunluğa yan yana kaç virüs dizilebilir?", "How many viruses fit side by side along 1 mm?", "Wie viele Viren passen nebeneinander auf 1 mm?"],
          ["1 mm = 10<sup>−3</sup> m; 10<sup>−3</sup> / ({b} · 10<sup>−8</sup>) = 10<sup>5</sup> / {b} = {=100000/b}.", "1 mm = 10<sup>−3</sup> m; 10<sup>−3</sup> / ({b} · 10<sup>−8</sup>) = 10<sup>5</sup> / {b} = {=100000/b}.", "1 mm = 10<sup>−3</sup> m; 10<sup>−3</sup> / ({b} · 10<sup>−8</sup>) = 10<sup>5</sup> / {b} = {=100000/b}."]),
        say(2, "c / a", ["Bir kâğıt yaprağının kalınlığı, üst üste konmuş kaç saç telinin kalınlığına eşittir?", "The thickness of one sheet equals that of how many hairs laid on top of each other?", "Der Dicke wie vieler übereinanderliegender Haare entspricht ein Blatt?"],
          ["({c} · 10<sup>−5</sup>) / ({a} · 10<sup>−5</sup>) = {c} / {a} = {=c/a}.", "({c} · 10<sup>−5</sup>) / ({a} · 10<sup>−5</sup>) = {c} / {a} = {=c/a}.", "({c} · 10<sup>−5</sup>) / ({a} · 10<sup>−5</sup>) = {c} / {a} = {=c/a}."]),
        say(2, "N * c / 100", ["{N} yapraklık bir defterin kâğıtları üst üste konursa yüksekliği kaç mm olur?", "If the {N} sheets of a notebook are stacked, how high is the stack in mm?", "Wie hoch (mm) ist ein Stapel aus den {N} Blättern eines Heftes?"],
          ["{N} · {c} · 10<sup>−5</sup> m = {=N*c} · 10<sup>−5</sup> m = {=N*c/100} · 10<sup>−3</sup> m = {=N*c/100} mm.", "{N} · {c} · 10<sup>−5</sup> m = {=N*c} · 10<sup>−5</sup> m = {=N*c/100} · 10<sup>−3</sup> m = {=N*c/100} mm.", "{N} · {c} · 10<sup>−5</sup> m = {=N*c} · 10<sup>−5</sup> m = {=N*c/100} · 10<sup>−3</sup> m = {=N*c/100} mm."]),
        yazi(["Bir öğrenci \"−8, −5'ten küçük olduğu için 10<sup>−8</sup> m, 10<sup>−5</sup> m'den büyüktür\" diyor. Bu görüşü değerlendiriniz.", "A student says: since −8 is smaller than −5, 10<sup>−8</sup> m is larger than 10<sup>−5</sup> m. Evaluate this claim.", "Jemand sagt: Da −8 kleiner als −5 ist, ist 10<sup>−8</sup> m größer als 10<sup>−5</sup> m. Bewerte die Aussage."],
          ["Görüş yanlıştır. 10<sup>−8</sup> = 1 / 10<sup>8</sup> ve 10<sup>−5</sup> = 1 / 10<sup>5</sup> olur. Payda büyüdükçe kesir küçülür; bu yüzden 10<sup>−8</sup>, 10<sup>−5</sup> sayısının binde biridir. Negatif üs küçüldükçe sayı küçülür; virüs saç telinden çok daha küçüktür.", "The claim is false. 10<sup>−8</sup> = 1 / 10<sup>8</sup> and 10<sup>−5</sup> = 1 / 10<sup>5</sup>. A larger denominator gives a smaller fraction, so 10<sup>−8</sup> is one thousandth of 10<sup>−5</sup>. The smaller the negative exponent, the smaller the number; the virus is much smaller than the hair.", "Die Aussage ist falsch. 10<sup>−8</sup> = 1 / 10<sup>8</sup> und 10<sup>−5</sup> = 1 / 10<sup>5</sup>. Ein größerer Nenner gibt einen kleineren Bruch, also ist 10<sup>−8</sup> ein Tausendstel von 10<sup>−5</sup>. Je kleiner der negative Exponent, desto kleiner die Zahl; das Virus ist viel kleiner als das Haar."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."], ["Negatif üssü 1 / 10<sup>n</sup> olarak yorumlar.", "Interprets the negative exponent as 1 / 10<sup>n</sup>.", "Deutet den negativen Exponenten als 1 / 10<sup>n</sup>."]]),
      ],
    },
    // --- 5) kare farkı özdeşliğiyle oturma düzeni ---
    {
      vars: { m: { values: [30, 40, 50, 60] }, k: { min: 2, max: 9 }, j: { min: 2, max: 9 }, N: "(m - k) * (m + k)" },
      where: ["j != k"],
      text: gir("Bir spor salonunda kare biçimli {m} × {m} koltuk düzeni planlanıyordu. Sahne ve çıkışlar için düzen değiştirildi: sıra sayısı {k} azaltıldı, her sıradaki koltuk sayısı {k} artırıldı.",
        "A sports hall was planned with a square {m} × {m} seating layout. For the stage and exits the layout was changed: the number of rows went down by {k} and the seats in each row went up by {k}.",
        "Eine Halle sollte quadratisch mit {m} × {m} Sitzen bestuhlt werden. Wegen Bühne und Ausgängen wurde geändert: {k} Reihen weniger, dafür {k} Sitze mehr pro Reihe."),
      figure: (v, f) => {
        const s = f.svg(320, 170), u = 120 / v.m, x0 = 30, y0 = 20, a = v.m * u, d = v.k * u;
        s.add(f.rect(x0, y0, a, a, "liq2"), f.rect(x0, y0, a + d, a - d, "liq"), f.rect(x0, y0, a + d, a - d, "ln"), f.rect(x0, y0, a, a, "dash"),
          f.dimH(x0, x0 + a + d, y0 + a + 20, f.n(v.m) + " + " + f.n(v.k)), f.text(x0 + a + d + 8, y0 + (a - d) / 2 + 4, f.n(v.m) + " − " + f.n(v.k), { size: 11, a: "start" }));
        return s;
      },
      parts: [
        say(2, "N", ["Yeni düzende kaç koltuk vardır?", "How many seats are in the new layout?", "Wie viele Sitze hat die neue Anordnung?"],
          ["({m} − {k})({m} + {k}) = {m}² − {k}² = {=m*m} − {=k*k} = {N}.", "({m} − {k})({m} + {k}) = {m}² − {k}² = {=m*m} − {=k*k} = {N}.", "({m} − {k})({m} + {k}) = {m}² − {k}² = {=m*m} − {=k*k} = {N}."]),
        say(2, "k * k", ["Kare düzene göre kaç koltuk eksiktir?", "How many seats fewer than the square layout is that?", "Wie viele Sitze weniger als quadratisch sind das?"],
          ["{=m*m} − {N} = {=k*k}, yani {k}².", "{=m*m} − {N} = {=k*k}, that is {k}².", "{=m*m} − {N} = {=k*k}, also {k}²."],
          { partial: [{ points: 1, text: L3("Farkı bulur ama k² olduğunu göstermez.", "Finds the difference but does not show it is k².", "Findet die Differenz, zeigt aber nicht k².") }] }),
        say(2, "(m - j) * (m + j)", ["Sıra sayısı {j} azaltılıp her sıraya {j} koltuk eklenseydi kaç koltuk olurdu?", "If the rows went down by {j} and each row got {j} more seats, how many seats would there be?", "Bei {j} Reihen weniger und {j} Sitzen mehr pro Reihe: wie viele Sitze?"],
          ["{m}² − {j}² = {=m*m} − {=j*j} = {=m*m-j*j}.", "{m}² − {j}² = {=m*m} − {=j*j} = {=m*m-j*j}.", "{m}² − {j}² = {=m*m} − {=j*j} = {=m*m-j*j}."]),
        say(2, "(m - 1) * (m + 1) + 1", ["Salon görevlisi 49 · 51 çarpımını zihinden 2500 − 1 olarak hesaplıyor. Aynı yolla ({m} − 1)({m} + 1) + 1 kaçtır?", "An attendant works out 49 · 51 mentally as 2500 − 1. In the same way, what is ({m} − 1)({m} + 1) + 1?", "Jemand rechnet 49 · 51 im Kopf als 2500 − 1. Was ergibt ebenso ({m} − 1)({m} + 1) + 1?"],
          ["({m} − 1)({m} + 1) = {m}² − 1, bu yüzden sonuç {m}² = {=m*m}.", "({m} − 1)({m} + 1) = {m}² − 1, so the result is {m}² = {=m*m}.", "({m} − 1)({m} + 1) = {m}² − 1, also ist das Ergebnis {m}² = {=m*m}."]),
        yazi(["Sıra sayısı kaç azaltılıp sıradaki koltuk sayısı aynı kadar artırılırsa artırılsın, koltuk sayısının hiçbir zaman {=m*m} sayısını geçemeyeceğini özdeşlikle açıklayınız. Şekildeki alanlarla da ilişkilendiriniz.", "Use an identity to explain why, however many rows are removed and seats per row added by the same number, the total can never exceed {=m*m}. Relate it to the areas in the figure.", "Erkläre mit einer Identität, warum die Sitzzahl nie über {=m*m} steigt, egal um wie viel man Reihen abzieht und Sitze pro Reihe hinzufügt. Verbinde es mit den Flächen."],
          ["({m} − x)({m} + x) = {m}² − x² özdeşliğine göre koltuk sayısı her zaman {m}²'den x² kadar azdır ve x² hiçbir zaman negatif olmaz. Şekilde üstte kaldırılan {m} × x şerit, sağa eklenen ({m} − x) × x şeritten x × x kadar büyüktür; bu kare kaybı gösterir. En çok koltuk x = 0 iken, yani kare düzende olur.", "By the identity ({m} − x)({m} + x) = {m}² − x², the seat count is always x² less than {m}², and x² is never negative. In the figure the removed {m} × x strip is x × x larger than the ({m} − x) × x strip added on the side; that square is the loss. The maximum is at x = 0, the square layout.", "Nach ({m} − x)({m} + x) = {m}² − x² ist die Sitzzahl immer um x² kleiner als {m}², und x² ist nie negativ. Im Bild ist der entfernte {m} × x Streifen um ein x × x Quadrat größer als der angefügte ({m} − x) × x Streifen. Das Maximum liegt bei x = 0, der quadratischen Anordnung."],
          [["Kare farkı özdeşliğini kullanır.", "Uses the difference of squares.", "Nutzt die dritte binomische Formel."], ["x²'nin negatif olmadığını ve alan farkını açıklar.", "Explains x² ≥ 0 and the area difference.", "Erklärt x² ≥ 0 und die Flächendifferenz."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-sayi-model", topic: "mat-sayilar", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
