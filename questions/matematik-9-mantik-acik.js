// MATEMATİK · 9. sınıf, mantık (açık uçlu, #306): açık önermelerin doğruluk kümeleri, niceleyicilerle sınav notları,
// koşullu önermede gün tablosu, Öklid algoritması ve akıllı ev kuralında doğruluk tablosu. Her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-mantik-acik.js durumları tek tek deneyerek bağımsız çözer.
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
  const I6 = [1, 2, 3, 4, 5, 6], I10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const topla = (dizi, fn) => dizi.map(fn).join(" + ");
  const AC = [
    // --- 1) açık önermelerin doğruluk kümeleri ---
    {
      vars: { N: { min: 20, max: 40 }, a: { min: 7, max: 30 }, ci: "floor(N / 2) - floor(a / 2)", ve: "N - a + floor(a / 2)", yk: "floor(a / 2)", hic: "a - floor(a / 2)" },
      where: ["a <= N - 5"],
      text: gir("x, 1 ile {N} arasındaki (ikisi de dâhil) doğal sayıları alsın. p: \"x çift sayıdır\" ve q: \"x &gt; {a}\" açık önermeleri veriliyor. Bir kart destesinde 1'den {N} sayısına kadar numaralı kartlar var ve her kart bir x değerini gösteriyor.",
        "Let x take the natural numbers from 1 to {N} (both included). The open statements p: \"x is even\" and q: \"x &gt; {a}\" are given. A deck has cards numbered 1 to {N}, each card showing one value of x.",
        "x durchlaufe die natürlichen Zahlen von 1 bis {N} (einschließlich). Gegeben sind die Aussageformen p: \"x ist gerade\" und q: \"x &gt; {a}\". Ein Kartenstapel hat Karten mit den Nummern 1 bis {N}, jede Karte zeigt einen Wert von x."),
      figure: (v, f) => {
        const s = f.svg(320, 112), X = (n) => 18 + (284 * (n - 1)) / (v.N - 1);
        s.add(f.line(18, 60, 302, 60, "ln"));
        for (let n = 1; n <= v.N; n++) s.add(f.circle(X(n), 60, n % 2 ? 2.2 : 3.4, n > v.a ? "dot" : "obj"));
        s.add(f.text(X(1), 80, "1", { size: 11 }), f.text(X(v.N), 80, f.n(v.N), { size: 11 }), f.line(X(v.a + 0.5), 40, X(v.a + 0.5), 74, "dash"), f.text(X(v.a + 0.5), 34, "x > " + f.n(v.a), { size: 11, cls: "b", halo: true }));
        s.add(f.text(160, 104, L(f, "büyük nokta: çift", "large dot: even", "großer Punkt: gerade"), { size: 11, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "ci", ["p ∧ q önermesini doğru yapan kaç kart vardır?", "How many cards make p ∧ q true?", "Wie viele Karten machen p ∧ q wahr?"],
          ["{=a+1} ile {N} arasındaki çift sayılar: {=floor(N/2)} − {=floor(a/2)} = {ci}.", "Even numbers from {=a+1} to {N}: {=floor(N/2)} − {=floor(a/2)} = {ci}.", "Gerade Zahlen von {=a+1} bis {N}: {=floor(N/2)} − {=floor(a/2)} = {ci}."]),
        say(2, "ve", ["p ∨ q önermesini doğru yapan kaç kart vardır?", "How many cards make p ∨ q true?", "Wie viele Karten machen p ∨ q wahr?"],
          ["q doğru: {=N-a} kart; q yanlışken p doğru: 1 ile {a} arasındaki {=floor(a/2)} çift sayı. Toplam {ve}.", "q true: {=N-a} cards; q false but p true: the {=floor(a/2)} even numbers up to {a}. Total {ve}.", "q wahr: {=N-a} Karten; q falsch, p wahr: die {=floor(a/2)} geraden Zahlen bis {a}. Zusammen {ve}."],
          { partial: [{ points: 1, text: L3("İki kümeyi toplar ama ortak elemanları çıkarmaz.", "Adds both sets without removing the overlap.", "Addiert beide Mengen ohne Abzug der Schnittmenge.") }] }),
        say(2, "yk", ["p ⇒ q önermesini yanlış yapan kaç kart vardır?", "How many cards make p ⇒ q false?", "Wie viele Karten machen p ⇒ q falsch?"],
          ["p ⇒ q yalnız p doğru, q yanlış iken yanlıştır: x ≤ {a} olan çift sayılar, {yk} kart.", "p ⇒ q is false only when p is true and q false: even x ≤ {a}, {yk} cards.", "p ⇒ q ist nur falsch, wenn p wahr und q falsch ist: gerade x ≤ {a}, {yk} Karten."]),
        say(2, "hic", ["p′ ∧ q′ önermesini doğru yapan kaç kart vardır?", "How many cards make p′ ∧ q′ true?", "Wie viele Karten machen p′ ∧ q′ wahr?"],
          ["x tek ve x ≤ {a}: {a} − {=floor(a/2)} = {hic}.", "x odd and x ≤ {a}: {a} − {=floor(a/2)} = {hic}.", "x ungerade und x ≤ {a}: {a} − {=floor(a/2)} = {hic}."]),
        yazi(["Bir öğrenci \"x = 3 kartı için p yanlış olduğundan p ⇒ q de yanlıştır\" diyor. Bu görüşü değerlendiriniz.", "A student says: for the card x = 3, p is false, so p ⇒ q is false too. Evaluate this claim.", "Jemand sagt: Bei der Karte x = 3 ist p falsch, also ist auch p ⇒ q falsch. Bewerte die Aussage."],
          ["Görüş yanlıştır. Koşullu önerme yalnız hipotez doğru, hüküm yanlış olduğunda yanlıştır. x = 3 için p yanlış olduğundan q ne olursa olsun p ⇒ q doğrudur. Bu yüzden p ⇒ q'yu yanlış yapan kartlar yalnız x ≤ {a} olan çift sayılardır.", "The claim is false. A conditional is false only when the hypothesis is true and the conclusion false. For x = 3, p is false, so p ⇒ q is true whatever q is. Hence only the even numbers x ≤ {a} make p ⇒ q false.", "Die Aussage ist falsch. Eine Implikation ist nur falsch, wenn die Voraussetzung wahr und die Folgerung falsch ist. Für x = 3 ist p falsch, also ist p ⇒ q wahr, egal wie q ist. Nur gerade x ≤ {a} machen p ⇒ q falsch."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."], ["Hipotez yanlışken koşullunun doğru olduğunu belirtir.", "States that a conditional with false hypothesis is true.", "Nennt: falsche Voraussetzung ergibt wahre Implikation."]]),
      ],
    },
    // --- 2) niceleyicilerle sınav notları ---
    {
      vars: Object.assign(Object.fromEntries(I6.map((i) => ["s" + i, { values: [35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100] }])), { a: { values: [50, 55, 60] }, b: { values: [80, 85, 90] },
        kucuk: topla(I6, (i) => `if(s${i} < a, 1, 0)`), buyuk: topla(I6, (i) => `if(s${i} >= b, 1, 0)`), esit: topla(I6, (i) => `if(s${i} <= a, 1, 0)`), enk: "min(s1, s2, s3, s4, s5, s6)" }),
      where: ["kucuk >= 1", "kucuk <= 3", "buyuk >= 1", "esit > kucuk"],
      text: gir("Bir matematik yazılısında altı öğrencinin aldığı puanlar tabloda veriliyor. Öğretmen bu puanlarla ilgili \"her\" ve \"en az bir\" içeren önermeler yazıyor.",
        "The table gives the scores of six students in a maths test. The teacher writes statements about the scores using \"every\" and \"at least one\".",
        "Die Tabelle zeigt die Punkte von sechs Lernenden in einer Mathearbeit. Die Lehrkraft formuliert Aussagen mit \"jeder\" und \"mindestens einer\"."),
      figure: (v, f) => { const s = f.svg(320, 76); s.add(f.table(8, 8, [76, 39, 39, 39, 39, 39, 39], 28, [[L(f, "Öğrenci", "Student", "Person"), "1", "2", "3", "4", "5", "6"], [L(f, "Puan", "Score", "Punkte"), ...I6.map((i) => f.n(v["s" + i]))]])); return s; },
      parts: [
        say(2, "kucuk", ["\"Her öğrenci en az {a} puan almıştır\" önermesini yanlış yapan kaç öğrenci vardır?", "How many students make the statement \"every student scored at least {a}\" false?", "Wie viele Personen machen die Aussage \"jeder hat mindestens {a} Punkte\" falsch?"],
          ["Önermeyi yanlış yapan, {a} altında alanlardır: {kucuk} öğrenci.", "Those below {a} make it false: {kucuk} students.", "Falsch machen es alle unter {a}: {kucuk} Personen."]),
        say(2, "buyuk", ["\"En az bir öğrenci {b} ya da daha fazla puan almıştır\" önermesini doğrulayan kaç öğrenci vardır?", "How many students confirm \"at least one student scored {b} or more\"?", "Wie viele Personen bestätigen \"mindestens einer hat {b} oder mehr Punkte\"?"],
          ["{b} ve üzeri alanlar: {buyuk} öğrenci; önerme doğrudur.", "Those with {b} or more: {buyuk} students; the statement is true.", "Mit {b} oder mehr: {buyuk} Personen; die Aussage ist wahr."]),
        say(2, "esit", ["\"Her öğrenci {a} puandan fazla almıştır\" önermesinin olumsuzunu doğrulayan kaç öğrenci vardır?", "How many students confirm the negation of \"every student scored more than {a}\"?", "Wie viele Personen bestätigen die Verneinung von \"jeder hat mehr als {a} Punkte\"?"],
          ["Olumsuzu: \"En az bir öğrenci {a} ya da daha az almıştır.\" {a} ve altı alanlar: {esit} öğrenci.", "Negation: \"at least one student scored {a} or less.\" Those with {a} or less: {esit} students.", "Verneinung: \"Mindestens einer hat {a} oder weniger.\" Mit {a} oder weniger: {esit} Personen."],
          { partial: [{ points: 1, text: L3("Olumsuz önermeyi doğru yazar.", "Writes the negation correctly.", "Schreibt die Verneinung richtig.") }] }),
        say(2, "enk", ["\"Her öğrenci en az k puan almıştır\" önermesinin doğru olduğu en büyük k değeri kaçtır?", "What is the largest k for which \"every student scored at least k\" is true?", "Für welches größte k ist \"jeder hat mindestens k Punkte\" wahr?"],
          ["Önerme, k en düşük puandan büyük olmadıkça doğrudur: k en çok {enk}.", "The statement holds as long as k does not exceed the lowest score: k is at most {enk}.", "Die Aussage gilt, solange k die kleinste Punktzahl nicht übersteigt: höchstens {enk}."]),
        yazi(["\"Her öğrenci en az {a} puan almıştır\" önermesinin yanlış olduğunu göstermek için kaç öğrencinin puanına bakmak yeterlidir? \"Her\" içeren önermelerin olumsuzunu kullanarak açıklayınız.", "How many students' scores are enough to show that \"every student scored at least {a}\" is false? Explain using the negation of \"every\" statements.", "Wie viele Punktzahlen genügen, um zu zeigen, dass \"jeder hat mindestens {a} Punkte\" falsch ist? Erkläre mit der Verneinung von Aussagen mit \"jeder\"."],
          ["Tek bir öğrenci yeterlidir. \"Her x için p(x)\" önermesinin olumsuzu \"En az bir x için p(x) değildir\" olur. {a} altında puan alan tek bir öğrenci (karşı örnek) olumsuzu doğru, ilk önermeyi yanlış yapar. Tabloda böyle {kucuk} öğrenci vardır.", "One student is enough. The negation of \"for every x, p(x)\" is \"for at least one x, not p(x)\". A single student below {a} (a counterexample) makes the negation true and the statement false. The table has {kucuk} such students.", "Eine Person genügt. Die Verneinung von \"für jedes x gilt p(x)\" ist \"für mindestens ein x gilt p(x) nicht\". Eine einzige Person unter {a} (Gegenbeispiel) macht die Verneinung wahr und die Aussage falsch. In der Tabelle gibt es {kucuk} solche."],
          [["Tek karşı örneğin yettiğini söyler.", "States that one counterexample suffices.", "Nennt, dass ein Gegenbeispiel genügt."], ["\"Her\" önermesinin olumsuzunu doğru yazar.", "Writes the negation of the \"every\" statement.", "Schreibt die Verneinung richtig."]]),
      ],
    },
    // --- 3) koşullu önerme: yağmur ve maç ---
    {
      vars: Object.assign(Object.fromEntries(I10.flatMap((i) => [["r" + i, { values: [0, 1] }], ["e" + i, { values: [0, 1] }]])), {
        y1: topla(I10, (i) => `r${i} * (1 - e${i})`), y2: topla(I10, (i) => `(1 - r${i}) * e${i}`), y3: topla(I10, (i) => `r${i} * e${i}`), y4: topla(I10, (i) => `(1 - r${i}) * (1 - e${i})`) }),
      where: ["y1 >= 1", "y2 >= 1", "y3 >= 2", "y4 >= 2"],
      text: gir("Bir spor kulübünün yöneticisi \"Yağmur yağarsa maç ertelenir\" diyor. Tabloda 10 maç gününde yağmur yağıp yağmadığı ve maçın ertelenip ertelenmediği (✓: evet, –: hayır) veriliyor. p: \"Yağmur yağar\", q: \"Maç ertelenir\" olsun.",
        "A club manager says: \"If it rains, the match is postponed.\" The table shows for 10 match days whether it rained and whether the match was postponed (✓: yes, –: no). Let p: \"it rains\" and q: \"the match is postponed\".",
        "Eine Vereinsleitung sagt: \"Wenn es regnet, wird das Spiel verschoben.\" Die Tabelle zeigt für 10 Spieltage, ob es regnete und ob verschoben wurde (✓: ja, –: nein). p: \"es regnet\", q: \"das Spiel wird verschoben\"."),
      figure: (v, f) => { const s = f.svg(320, 104), o = (x) => (x ? "✓" : "–"); s.add(f.table(4, 8, [92, ...I10.map(() => 22)], 28, [[L(f, "Gün", "Day", "Tag"), ...I10.map(String)], [L(f, "Yağmur", "Rain", "Regen"), ...I10.map((i) => o(v["r" + i]))], [L(f, "Ertelendi", "Postponed", "Verschoben"), ...I10.map((i) => o(v["e" + i]))]])); return s; },
      parts: [
        say(2, "y1", ["p ⇒ q önermesi kaç günde yanlıştır?", "On how many days is p ⇒ q false?", "An wie vielen Tagen ist p ⇒ q falsch?"],
          ["Yağmur yağıp maçın ertelenmediği günler: {y1}.", "Days with rain but no postponement: {y1}.", "Tage mit Regen ohne Verschiebung: {y1}."]),
        say(2, "y2", ["Karşıtı olan q ⇒ p önermesi kaç günde yanlıştır?", "On how many days is the converse q ⇒ p false?", "An wie vielen Tagen ist die Umkehrung q ⇒ p falsch?"],
          ["Maçın ertelenip yağmur yağmadığı günler: {y2}.", "Days postponed without rain: {y2}.", "Verschoben ohne Regen: {y2}."],
          { partial: [{ points: 1, text: L3("Karşıt önermeyi doğru kurar.", "Forms the converse correctly.", "Bildet die Umkehrung richtig.") }] }),
        say(2, "y3", ["p ∧ q önermesi kaç günde doğrudur?", "On how many days is p ∧ q true?", "An wie vielen Tagen ist p ∧ q wahr?"],
          ["Hem yağmur hem erteleme olan günler: {y3}.", "Days with both rain and postponement: {y3}.", "Tage mit Regen und Verschiebung: {y3}."]),
        say(2, "y4", ["p ∨ q önermesi kaç günde yanlıştır?", "On how many days is p ∨ q false?", "An wie vielen Tagen ist p ∨ q falsch?"],
          ["Ne yağmur ne erteleme olan günler: {y4}.", "Days with neither rain nor postponement: {y4}.", "Tage ohne Regen und ohne Verschiebung: {y4}."]),
        yazi(["Yöneticinin sözünün karşıt tersi olan q′ ⇒ p′ önermesini yazınız. Bu önerme tabloda kaç günde yanlıştır? Sonucu p ⇒ q ile karşılaştırarak açıklayınız.", "Write the contrapositive q′ ⇒ p′ of the manager's statement. On how many days is it false? Explain by comparing with p ⇒ q.", "Schreibe die Kontraposition q′ ⇒ p′ der Aussage. An wie vielen Tagen ist sie falsch? Vergleiche mit p ⇒ q."],
          ["q′ ⇒ p′: \"Maç ertelenmediyse yağmur yağmamıştır.\" Bu önerme q′ doğru, p′ yanlış olduğunda, yani maç ertelenmeyip yağmur yağdığında yanlıştır: {y1} gün. p ⇒ q de aynı {y1} günde yanlıştır; bir koşullu önerme ile karşıt tersi denktir.", "q′ ⇒ p′: \"If the match was not postponed, it did not rain.\" It is false when q′ is true and p′ false, i.e. no postponement but rain: {y1} days. p ⇒ q is false on the same {y1} days; a conditional and its contrapositive are equivalent.", "q′ ⇒ p′: \"Wenn nicht verschoben wurde, hat es nicht geregnet.\" Sie ist falsch, wenn q′ wahr und p′ falsch ist, also ohne Verschiebung bei Regen: {y1} Tage. p ⇒ q ist an denselben {y1} Tagen falsch; Implikation und Kontraposition sind äquivalent."],
          [["Karşıt tersi doğru yazar.", "Writes the contrapositive correctly.", "Schreibt die Kontraposition richtig."], ["Yanlış olduğu günleri sayar.", "Counts the days it is false.", "Zählt die falschen Tage."], ["p ⇒ q ile denk olduğunu belirtir.", "States equivalence with p ⇒ q.", "Nennt die Äquivalenz mit p ⇒ q."]]),
      ],
    },
    // --- 4) Öklid algoritması ---
    {
      vars: { iP: { min: 1, max: 8 }, g: { min: 2, max: 9 }, u: "pick(iP, 5, 7, 8, 13, 9, 11, 7, 12)", w: "pick(iP, 3, 4, 5, 8, 4, 3, 2, 5)", st: "pick(iP, 3, 3, 4, 5, 2, 3, 2, 3)", A: "g * u", B: "g * w" },
      where: ["A <= 120"],
      text: gir("Bir bilgisayar programı, iki pozitif tam sayının en büyük ortak bölenini şekildeki algoritmayla buluyor: a'yı b'ye böler, kalan 0 değilse a yerine b'yi, b yerine kalanı koyup bölmeyi tekrarlar. Programa a = {A} ve b = {B} giriliyor.",
        "A program finds the greatest common divisor of two positive integers with the algorithm shown: it divides a by b, and if the remainder is not 0 it replaces a by b and b by the remainder and divides again. The input is a = {A} and b = {B}.",
        "Ein Programm bestimmt den größten gemeinsamen Teiler zweier positiver ganzer Zahlen mit dem gezeigten Algorithmus: Es teilt a durch b; ist der Rest nicht 0, ersetzt es a durch b und b durch den Rest und teilt erneut. Eingabe: a = {A}, b = {B}."),
      figure: (v, f) => {
        const s = f.svg(320, 178), k = (x, y, w, t) => s.add(f.rect(x, y, w, 30, "obj"), f.rect(x, y, w, 30, "ln"), f.text(x + w / 2, y + 20, t, { size: 12 }));
        k(80, 6, 160, L(f, "a = " + f.n(v.A) + ", b = " + f.n(v.B), "a = " + f.n(v.A) + ", b = " + f.n(v.B), "a = " + f.n(v.A) + ", b = " + f.n(v.B)));
        k(50, 52, 220, L(f, "r: a ÷ b bölmesinde kalan", "r = remainder of a ÷ b", "r = Rest von a : b"));
        k(110, 98, 100, "r = 0 ?");
        k(10, 142, 110, L(f, "evet: b'yi yaz", "yes: output b", "ja: b ausgeben"));
        k(184, 142, 128, L(f, "hayır: a ← b, b ← r", "no: a ← b, b ← r", "nein: a ← b, b ← r"));
        s.add(f.arrow(160, 36, 160, 52, "ln", 5), f.arrow(160, 82, 160, 98, "ln", 5), f.arrow(130, 128, 80, 142, "ln", 5), f.arrow(190, 128, 240, 142, "ln", 5), f.line(304, 142, 304, 67, "ln"), f.arrow(304, 67, 270, 67, "ln", 5));
        return s;
      },
      parts: [
        say(2, "g", ["Algoritmanın çıktısı kaçtır?", "What is the output of the algorithm?", "Was gibt der Algorithmus aus?"],
          ["Bölmeler kalan 0 olana kadar sürer; son bölen EBOB({A}, {B}) = {g}.", "The divisions continue until the remainder is 0; the last divisor is gcd({A}, {B}) = {g}.", "Man teilt, bis der Rest 0 ist; der letzte Teiler ist ggT({A}, {B}) = {g}."]),
        say(2, "st", ["Algoritma çıktıyı verene kadar kaç bölme yapar?", "How many divisions does the algorithm make before it outputs?", "Wie viele Divisionen führt der Algorithmus bis zur Ausgabe aus?"],
          ["Bölmeler adım adım yazılır; kalan {st}. bölmede 0 olur.", "Writing the divisions step by step, the remainder becomes 0 in division {st}.", "Schrittweise aufgeschrieben wird der Rest bei Division {st} zu 0."],
          { partial: [{ points: 1, text: L3("Adımları doğru yapar ama son bölmeyi saymaz.", "Does the steps but does not count the last division.", "Rechnet richtig, zählt aber die letzte Division nicht.") }] }),
        say(2, "g * (u % w)", ["İlk bölmede kalan kaçtır?", "What is the remainder in the first division?", "Wie groß ist der Rest bei der ersten Division?"],
          ["{A} = {B} · {=floor(u/w)} + {=g*(u%w)}.", "{A} = {B} · {=floor(u/w)} + {=g*(u%w)}.", "{A} = {B} · {=floor(u/w)} + {=g*(u%w)}."]),
        say(2, "g * u * w", ["Çıktıyı kullanarak {A} ile {B} sayılarının en küçük ortak katını bulunuz.", "Using the output, find the least common multiple of {A} and {B}.", "Bestimme mit der Ausgabe das kleinste gemeinsame Vielfache von {A} und {B}."],
          ["EKOK = {A} · {B} / EBOB = {=A*B} / {g} = {=g*u*w}.", "lcm = {A} · {B} / gcd = {=A*B} / {g} = {=g*u*w}.", "kgV = {A} · {B} / ggT = {=A*B} / {g} = {=g*u*w}."]),
        yazi(["Bu algoritmanın her girdide bir gün mutlaka duracağını açıklayınız.", "Explain why this algorithm always stops, whatever the input.", "Erkläre, warum der Algorithmus bei jeder Eingabe irgendwann anhält."],
          ["Her bölmede kalan, bölenden küçüktür ve bir sonraki adımda bölen olur. Bu yüzden bölenler her adımda kesin olarak küçülen doğal sayılardır. Doğal sayılar sonsuza kadar küçülemeyeceği için kalan bir adımda 0 olur ve algoritma durur.", "In each division the remainder is smaller than the divisor and becomes the next divisor. So the divisors form a strictly decreasing list of natural numbers. Natural numbers cannot decrease forever, so at some step the remainder is 0 and the algorithm stops.", "Bei jeder Division ist der Rest kleiner als der Teiler und wird zum nächsten Teiler. Die Teiler bilden also eine streng fallende Folge natürlicher Zahlen. Diese kann nicht unendlich fallen, daher wird der Rest irgendwann 0 und der Algorithmus hält an."],
          [["Kalanın bölenden küçük olduğunu belirtir.", "States that the remainder is smaller than the divisor.", "Nennt, dass der Rest kleiner als der Teiler ist."], ["Doğal sayıların sonsuza kadar küçülemeyeceğini kullanır.", "Uses that natural numbers cannot decrease forever.", "Nutzt, dass natürliche Zahlen nicht unendlich fallen."]]),
      ],
    },
    // --- 5) akıllı ev kuralı ---
    {
      vars: { iF: { min: 1, max: 3 }, t8: "pick(iF, 5, 3, 3)", ta: "pick(iF, 4, 2, 0)", th: "pick(iF, 2, 0, 1)", ornek: "pick(iF, 0, 0, 1)" },
      where: [],
      text: gir("Bir akıllı ev sisteminde üç algılayıcı var: h: \"Hareket algılandı\", k: \"Ortam karanlık\", a: \"Alarm çalıyor\". Bahçe ışığı, L = {if:iF == 1|(h ∧ k) ∨ a|{if:iF == 2|h ∧ (k ∨ a)|(h ∨ k) ∧ a′}} önermesi doğru olduğunda yanıyor.",
        "A smart-home system has three sensors: h: \"motion detected\", k: \"it is dark\", a: \"the alarm is sounding\". The garden light is on exactly when L = {if:iF == 1|(h ∧ k) ∨ a|{if:iF == 2|h ∧ (k ∨ a)|(h ∨ k) ∧ a′}} is true.",
        "Ein Smart-Home-System hat drei Sensoren: h: \"Bewegung erkannt\", k: \"es ist dunkel\", a: \"der Alarm läuft\". Das Gartenlicht brennt genau dann, wenn L = {if:iF == 1|(h ∧ k) ∨ a|{if:iF == 2|h ∧ (k ∨ a)|(h ∨ k) ∧ a′}} wahr ist."),
      figure: (v, f) => {
        const s = f.svg(320, 104);
        [["h", L(f, "hareket", "motion", "Bewegung")], ["k", L(f, "karanlık", "dark", "dunkel")], ["a", L(f, "alarm", "alarm", "Alarm")]].forEach(([t, ad], i) => s.add(f.rect(14, 8 + 32 * i, 96, 26, "obj"), f.rect(14, 8 + 32 * i, 96, 26, "ln"), f.text(62, 26 + 32 * i, t + ": " + ad, { size: 12 }), f.arrow(110, 21 + 32 * i, 160, 52, "thin", 5)));
        s.add(f.rect(160, 34, 70, 36, "liq2"), f.rect(160, 34, 70, 36, "ln"), f.text(195, 57, "L", { size: 14, cls: "b" }), f.arrow(230, 52, 262, 52, "ln", 6), f.circle(282, 52, 14, "liq"), f.text(282, 88, L(f, "ışık", "light", "Licht"), { size: 11, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "t8", ["h, k ve a önermelerinin doğruluk değerlerinin 8 farklı durumunun kaçında ışık yanar?", "In how many of the 8 combinations of truth values of h, k and a is the light on?", "In wie vielen der 8 Wahrheitswert-Kombinationen von h, k und a brennt das Licht?"],
          ["Doğruluk tablosu kurulup L'nin doğru olduğu satırlar sayılınca {t8} bulunur.", "Building the truth table and counting the rows where L is true gives {t8}.", "Die Wahrheitstafel ergibt {t8} Zeilen, in denen L wahr ist."],
          { partial: [{ points: 1, text: L3("Doğruluk tablosunu 8 satırla kurar.", "Sets up the truth table with 8 rows.", "Stellt die Wahrheitstafel mit 8 Zeilen auf.") }] }),
        say(2, "ta", ["Alarmın çaldığı (a doğru) 4 durumun kaçında ışık yanar?", "In how many of the 4 cases with the alarm sounding (a true) is the light on?", "In wie vielen der 4 Fälle mit Alarm (a wahr) brennt das Licht?"],
          ["a = 1 satırlarında L sayılır: {ta}.", "Counting L in the rows with a = 1: {ta}.", "In den Zeilen mit a = 1: {ta}."]),
        say(2, "th", ["Hareket algılanmayan (h yanlış) 4 durumun kaçında ışık yanar?", "In how many of the 4 cases with no motion (h false) is the light on?", "In wie vielen der 4 Fälle ohne Bewegung (h falsch) brennt das Licht?"],
          ["h = 0 satırlarında L sayılır: {th}.", "Counting L in the rows with h = 0: {th}.", "In den Zeilen mit h = 0: {th}."]),
        say(2, "ornek", ["Hareket var, ortam aydınlık ve alarm çalmıyorsa L'nin doğruluk değeri nedir? (Doğru için 1, yanlış için 0 yazınız.)", "If there is motion, it is light and the alarm is off, what is the truth value of L? (Write 1 for true, 0 for false.)", "Bei Bewegung, Helligkeit und ohne Alarm: Welchen Wahrheitswert hat L? (1 für wahr, 0 für falsch.)"],
          ["h = 1, k = 0, a = 0 yazılınca L = {ornek}.", "With h = 1, k = 0, a = 0: L = {ornek}.", "Mit h = 1, k = 0, a = 0: L = {ornek}."]),
        yazi(["Işığın hangi durumlarda yandığını bileşik önermeyi kullanarak günlük dille anlatınız.", "Describe in everyday words, using the compound statement, when the light is on.", "Beschreibe mit der zusammengesetzten Aussage in Alltagssprache, wann das Licht brennt."],
          ["{if:iF == 1|Işık, ya hareket varken ortam karanlıksa ya da alarm çalıyorsa yanar; alarm çalarken diğer algılayıcılara bakılmaz.|{if:iF == 2|Işık yalnız hareket algılandığında yanabilir; bu durumda ortamın karanlık olması ya da alarmın çalması yeterlidir.|Işık, alarm çalmıyorken hareket varsa ya da ortam karanlıksa yanar; alarm çalarken hiç yanmaz.}}", "{if:iF == 1|The light is on if there is motion in the dark, or whenever the alarm sounds; with the alarm on, the other sensors do not matter.|{if:iF == 2|The light can only be on when motion is detected; then darkness or the alarm is enough.|The light is on when the alarm is off and there is motion or darkness; with the alarm on it is never on.}}", "{if:iF == 1|Das Licht brennt bei Bewegung im Dunkeln oder immer, wenn der Alarm läuft; dann zählen die anderen Sensoren nicht.|{if:iF == 2|Das Licht kann nur bei Bewegung brennen; dann genügt Dunkelheit oder Alarm.|Das Licht brennt ohne Alarm bei Bewegung oder Dunkelheit; bei Alarm brennt es nie.}}"],
          [["Bağlaçları doğru yorumlar.", "Interprets the connectives correctly.", "Deutet die Verknüpfungen richtig."], ["Işığın yandığı durumları eksiksiz anlatır.", "Describes all cases in which the light is on.", "Beschreibt alle Fälle mit Licht."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-mantik-karar", topic: "mat-mantik", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
