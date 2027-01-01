// MATEMATİK · 9. sınıf, doğrusal denklem ve eşitsizlik (açık uçlu, #306): yük asansörü, bisiklet kiralama bütçesi,
// dolan ve boşalan iki tank, dört sınavın ortalaması ve çevresi sınırlı çerçeve. Her kurgunun kendi bağlamı ve şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-denklem-acik.js tam sayıları tek tek deneyerek bağımsız çözer.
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
    // --- 1) yük asansörü ---
    {
      vars: { Lm: { values: [630, 800, 900, 1000] }, p: { min: 70, max: 90 }, k: { min: 22, max: 40 } },
      where: ["(Lm - p) % k != 0"],
      text: gir("Bir yük asansörünün taşıyabileceği en büyük kütle {Lm} kg'dır. Asansörü {p} kg kütleli bir görevli kullanıyor ve her biri {k} kg olan koliler taşıyor.",
        "A goods lift can carry at most {Lm} kg. It is operated by a worker of mass {p} kg who carries boxes of {k} kg each.",
        "Ein Lastenaufzug trägt höchstens {Lm} kg. Eine Person mit {p} kg bedient ihn und transportiert Kisten zu je {k} kg."),
      figure: (v, f) => { const s = f.svg(320, 150); s.add(f.rect(110, 14, 100, 120, "liq"), f.rect(110, 14, 100, 120, "ln"), f.text(160, 34, L(f, "en çok ", "max ", "max. ") + f.n(v.Lm) + " kg", { size: 12, cls: "b", halo: true })); [0, 1, 2].forEach((i) => s.add(f.rect(150 + i * 18, 110, 16, 16, "liq2"), f.rect(150 + i * 18, 110, 16, 16, "ln"))); s.add(f.circle(130, 86, 7, "obj"), f.line(130, 93, 130, 118, "ln"), f.line(130, 118, 124, 134, "ln"), f.line(130, 118, 136, 134, "ln"), f.text(230, 122, "x · " + f.n(v.k) + " kg", { size: 11, a: "start" })); return s; },
      parts: [
        say(2, "floor((Lm - p) / k)", ["Görevli bir seferde en çok kaç koli taşıyabilir?", "At most how many boxes can the worker take in one trip?", "Wie viele Kisten kann die Person pro Fahrt höchstens mitnehmen?"],
          ["{p} + {k}x ≤ {Lm} ⇒ x ≤ {=(Lm-p)/k}; x tam sayı: en çok {=floor((Lm-p)/k)}.", "{p} + {k}x ≤ {Lm} ⇒ x ≤ {=(Lm-p)/k}; x is whole: at most {=floor((Lm-p)/k)}.", "{p} + {k}x ≤ {Lm} ⇒ x ≤ {=(Lm-p)/k}; x ganzzahlig: höchstens {=floor((Lm-p)/k)}."],
          { partial: [{ points: 1, text: L3("Eşitsizliği kurar ama tam sayıya doğru yuvarlamaz.", "Sets up the inequality but rounds wrongly.", "Stellt die Ungleichung auf, rundet aber falsch.") }] }),
        say(2, "Lm - p - k * floor((Lm - p) / k)", ["Bu kadar koliyle asansörün sınırına kaç kg kalır?", "With that many boxes, how many kg below the limit is the lift?", "Wie viele kg fehlen dann noch bis zur Grenze?"],
          ["{Lm} − {p} − {k} · {=floor((Lm-p)/k)} = {=Lm-p-k*floor((Lm-p)/k)}.", "{Lm} − {p} − {k} · {=floor((Lm-p)/k)} = {=Lm-p-k*floor((Lm-p)/k)}.", "{Lm} − {p} − {k} · {=floor((Lm-p)/k)} = {=Lm-p-k*floor((Lm-p)/k)}."]),
        say(2, "floor((Lm - 2 * p) / k)", ["Asansöre {p} kg kütleli ikinci bir görevli binerse en çok kaç koli taşınabilir?", "If a second worker of {p} kg also rides, at most how many boxes can be carried?", "Fährt eine zweite Person mit {p} kg mit, wie viele Kisten höchstens?"],
          ["{=2*p} + {k}x ≤ {Lm} ⇒ x ≤ {=(Lm-2*p)/k}; en çok {=floor((Lm-2*p)/k)}.", "{=2*p} + {k}x ≤ {Lm} ⇒ x ≤ {=(Lm-2*p)/k}; at most {=floor((Lm-2*p)/k)}.", "{=2*p} + {k}x ≤ {Lm} ⇒ x ≤ {=(Lm-2*p)/k}; höchstens {=floor((Lm-2*p)/k)}."]),
        say(2, "ceil(200 / k)", ["Görevli, bir seferde taşıdığı koli sayısıyla toplam en az 200 kg koli taşımak istiyor. En az kaç koli almalıdır?", "The worker wants the boxes of one trip to weigh at least 200 kg in total. At least how many boxes?", "Die Kisten einer Fahrt sollen zusammen mindestens 200 kg wiegen. Wie viele Kisten mindestens?"],
          ["{k}x ≥ 200 ⇒ x ≥ {=200/k}; x tam sayı: en az {=ceil(200/k)}.", "{k}x ≥ 200 ⇒ x ≥ {=200/k}; x is whole: at least {=ceil(200/k)}.", "{k}x ≥ 200 ⇒ x ≥ {=200/k}; ganzzahlig: mindestens {=ceil(200/k)}."]),
        yazi(["İlk maddede x ≤ {=(Lm-p)/k} bulunuyor ama cevap {=floor((Lm-p)/k)} oluyor; son maddede ise sonuç yukarı yuvarlanıyor. İki durumda neden farklı yöne yuvarlandığını açıklayınız.", "In the first item x ≤ {=(Lm-p)/k} but the answer is {=floor((Lm-p)/k)}; in the last item the result is rounded up. Explain why the rounding goes different ways.", "In der ersten Aufgabe gilt x ≤ {=(Lm-p)/k}, die Antwort ist aber {=floor((Lm-p)/k)}; in der letzten wird aufgerundet. Erkläre, warum verschieden gerundet wird."],
          ["Koli sayısı tam sayı olmalıdır. İlk maddede x bir üst sınırın altında kalmalıdır; {=floor((Lm-p)/k)} + 1 koli sınırı aşar, bu yüzden sınırın altındaki en büyük tam sayı seçilir. Son maddede x bir alt sınırın üstünde olmalıdır; sınırdan küçük bir tam sayı 200 kg'a ulaşmaz, bu yüzden sınırın üstündeki en küçük tam sayı seçilir.", "The number of boxes must be whole. In the first item x must stay below an upper bound; {=floor((Lm-p)/k)} + 1 boxes would exceed it, so the largest whole number below it is chosen. In the last item x must be above a lower bound; a smaller whole number would not reach 200 kg, so the smallest whole number above it is chosen.", "Die Kistenzahl ist ganzzahlig. Oben muss x unter einer Grenze bleiben; {=floor((Lm-p)/k)} + 1 wäre zu viel, also nimmt man die größte ganze Zahl darunter. Unten muss x über einer Grenze liegen; weniger erreicht keine 200 kg, also nimmt man die kleinste ganze Zahl darüber."],
          [["Tam sayı koşulunu belirtir.", "Notes that the count must be whole.", "Nennt die Ganzzahligkeit."], ["Üst ve alt sınıra göre yuvarlama yönünü doğru açıklar.", "Explains the rounding direction for upper and lower bounds.", "Erklärt die Rundungsrichtung."]]),
      ],
    },
    // --- 2) bisiklet kiralama bütçesi ---
    {
      vars: { c: { values: [20, 30, 40, 50] }, r: { values: [15, 20, 25, 30, 35] }, B: { values: [200, 250, 300, 350, 400] }, m: { min: 2, max: 5 }, e: { values: [50, 60, 75, 100] } },
      where: ["floor((B - c) / r) >= m + 1", "(B - c) % r != 0"],
      text: gir("Bir bisiklet kiralama noktası {c} TL sabit ücret ve saat başına {r} TL alıyor. Bir öğrencinin bütçesi {B} TL'dir ve bisikleti en az {m} saat kullanmak istiyor.",
        "A bike rental charges a fixed {c} TL plus {r} TL per hour. A student has a budget of {B} TL and wants to ride for at least {m} hours.",
        "Ein Fahrradverleih nimmt {c} TL Grundgebühr und {r} TL pro Stunde. Jemand hat {B} TL und möchte mindestens {m} Stunden fahren."),
      figure: (v, f) => { const hm = Math.floor((v.B - v.c) / v.r); return dogru(f, Math.max(0, v.m - 2), hm + 2, [[v.m, L(f, "en az", "min", "min"), "dot"], [hm, L(f, "en çok", "max", "max"), "dot"]], L(f, "saat", "hours", "Stunden")); },
      parts: [
        say(2, "floor((B - c) / r)", ["Öğrenci bisikleti en çok kaç tam saat kiralayabilir?", "At most how many whole hours can the student rent the bike?", "Wie viele volle Stunden höchstens?"],
          ["{c} + {r}h ≤ {B} ⇒ h ≤ {=(B-c)/r}; en çok {=floor((B-c)/r)}.", "{c} + {r}h ≤ {B} ⇒ h ≤ {=(B-c)/r}; at most {=floor((B-c)/r)}.", "{c} + {r}h ≤ {B} ⇒ h ≤ {=(B-c)/r}; höchstens {=floor((B-c)/r)}."]),
        say(2, "c + r * m", ["En az kullanım süresi için kaç TL ödenir?", "How much is paid for the minimum time, in TL?", "Wie viel kostet die Mindestzeit (TL)?"],
          ["{c} + {r} · {m} = {=c+r*m}.", "{c} + {r} · {m} = {=c+r*m}.", "{c} + {r} · {m} = {=c+r*m}."]),
        say(2, "floor((B - c) / r) - m + 1", ["Öğrencinin iki koşulu da sağlayan kaç farklı tam saat seçeneği vardır?", "How many different whole-hour options satisfy both conditions?", "Wie viele ganze Stundenzahlen erfüllen beide Bedingungen?"],
          ["{m} ≤ h ≤ {=floor((B-c)/r)}: {=floor((B-c)/r)} − {m} + 1 = {=floor((B-c)/r)-m+1}.", "{m} ≤ h ≤ {=floor((B-c)/r)}: {=floor((B-c)/r)} − {m} + 1 = {=floor((B-c)/r)-m+1}.", "{m} ≤ h ≤ {=floor((B-c)/r)}: {=floor((B-c)/r)} − {m} + 1 = {=floor((B-c)/r)-m+1}."],
          { partial: [{ points: 1, text: L3("Uçlardan birini saymayı unutur.", "Forgets to count one endpoint.", "Vergisst einen Randwert.") }] }),
        say(2, "floor((B + e - c) / r)", ["Bütçe {e} TL artarsa öğrenci en çok kaç tam saat kiralayabilir?", "If the budget grows by {e} TL, at most how many whole hours?", "Bei {e} TL mehr Budget: wie viele volle Stunden höchstens?"],
          ["{c} + {r}h ≤ {=B+e} ⇒ h ≤ {=(B+e-c)/r}; en çok {=floor((B+e-c)/r)}.", "{c} + {r}h ≤ {=B+e} ⇒ h ≤ {=(B+e-c)/r}; at most {=floor((B+e-c)/r)}.", "{c} + {r}h ≤ {=B+e} ⇒ h ≤ {=(B+e-c)/r}; höchstens {=floor((B+e-c)/r)}."]),
        yazi(["Öğrencinin koşullarını tek bir bileşik eşitsizlik olarak yazınız ve çözüm kümesini sayı doğrusunda nasıl göstereceğinizi açıklayınız.", "Write the student's conditions as one compound inequality and explain how to show the solution set on a number line.", "Schreibe die Bedingungen als eine Doppelungleichung und erkläre die Darstellung der Lösungsmenge am Zahlenstrahl."],
          ["Süre h saat olsun: h ≥ {m} ve {c} + {r}h ≤ {B}. Birlikte {m} ≤ h ≤ {=(B-c)/r} olur. h tam saat olduğundan çözüm kümesi {m}, {=m+1}, …, {=floor((B-c)/r)} sayılarıdır. Sayı doğrusunda {m} ile {=floor((B-c)/r)} arasındaki tam sayılar dolu noktalarla işaretlenir; iki uç da kümeye dâhildir.", "Let h be the hours: h ≥ {m} and {c} + {r}h ≤ {B}. Together {m} ≤ h ≤ {=(B-c)/r}. As h is whole, the solution set is {m}, {=m+1}, …, {=floor((B-c)/r)}. On the number line the whole numbers from {m} to {=floor((B-c)/r)} are marked with filled dots; both ends are included.", "Sei h die Stundenzahl: h ≥ {m} und {c} + {r}h ≤ {B}, zusammen {m} ≤ h ≤ {=(B-c)/r}. Ganzzahlig: {m}, {=m+1}, …, {=floor((B-c)/r)}. Am Zahlenstrahl werden diese ganzen Zahlen mit ausgefüllten Punkten markiert; beide Enden gehören dazu."],
          [["Bileşik eşitsizliği doğru yazar.", "Writes the compound inequality correctly.", "Schreibt die Doppelungleichung richtig."], ["Tam sayı çözümleri ve uç noktaları doğru gösterir.", "Shows the whole-number solutions and endpoints correctly.", "Zeigt ganze Lösungen und Ränder richtig."]]),
      ],
    },
    // --- 3) dolan ve boşalan iki tank ---
    {
      vars: { a0: { values: [20, 40, 60, 80] }, ra: { min: 3, max: 8 }, rb: { min: 2, max: 6 }, t: { min: 6, max: 20 }, b0: "a0 + (ra + rb) * t", D: { values: [22, 33, 44, 55] } },
      where: ["b0 % rb == 0", "(b0 - a0 + D) / (ra + rb) < b0 / rb"],
      text: gir("A tankında {a0} L su var ve tanka dakikada {ra} L su ekleniyor. B tankında {b0} L su var ve tanktan dakikada {rb} L su boşaltılıyor. İki işlem aynı anda başlıyor.",
        "Tank A holds {a0} L and gains {ra} L per minute. Tank B holds {b0} L and loses {rb} L per minute. Both start at the same time.",
        "Tank A enthält {a0} L und erhält {ra} L pro Minute. Tank B enthält {b0} L und verliert {rb} L pro Minute. Beides beginnt gleichzeitig."),
      figure: (v, f) => { const s = f.svg(320, 160), k = 100 / v.b0; [[60, v.a0, "A", "+" + f.n(v.ra) + " L/dk"], [200, v.b0, "B", "−" + f.n(v.rb) + " L/dk"]].forEach(([x, m, ad, et]) => s.add(f.rect(x, 32, 60, 100, "ln"), f.rect(x, 132 - m * k, 60, m * k, "liq"), f.text(x + 30, 150, ad, { size: 12, cls: "b" }), f.text(x + 30, 18, et, { size: 11 }), f.text(x + 30, Math.min(128, 132 - m * k + 16), f.n(m) + " L", { size: 11, halo: true }))); return s; },
      parts: [
        say(2, "t", ["Kaçıncı dakikada iki tanktaki su miktarları eşit olur?", "After how many minutes do the tanks hold equal amounts?", "Nach wie vielen Minuten ist gleich viel Wasser in beiden Tanks?"],
          ["{a0} + {ra}t = {b0} − {rb}t ⇒ {=ra+rb}t = {=b0-a0} ⇒ t = {t}.", "{a0} + {ra}t = {b0} − {rb}t ⇒ {=ra+rb}t = {=b0-a0} ⇒ t = {t}.", "{a0} + {ra}t = {b0} − {rb}t ⇒ {=ra+rb}t = {=b0-a0} ⇒ t = {t}."],
          { partial: [{ points: 1, text: L3("Denklemi doğru kurar.", "Sets up the equation correctly.", "Stellt die Gleichung richtig auf.") }] }),
        say(2, "a0 + ra * t", ["O anda her tankta kaç L su vardır?", "How many litres are in each tank at that moment?", "Wie viele Liter sind dann in jedem Tank?"],
          ["{a0} + {ra} · {t} = {=a0+ra*t}.", "{a0} + {ra} · {t} = {=a0+ra*t}.", "{a0} + {ra} · {t} = {=a0+ra*t}."]),
        say(2, "ceil((b0 - a0 + D) / (ra + rb))", ["A tankı B tankından en az {D} L fazla su içerdiği ilk tam dakika hangisidir?", "What is the first whole minute when tank A holds at least {D} L more than tank B?", "In welcher ersten vollen Minute enthält A mindestens {D} L mehr als B?"],
          ["({a0} + {ra}t) − ({b0} − {rb}t) ≥ {D} ⇒ {=ra+rb}t ≥ {=b0-a0+D} ⇒ t ≥ {=(b0-a0+D)/(ra+rb)}; ilk tam dakika {=ceil((b0-a0+D)/(ra+rb))}.", "({a0} + {ra}t) − ({b0} − {rb}t) ≥ {D} ⇒ {=ra+rb}t ≥ {=b0-a0+D} ⇒ t ≥ {=(b0-a0+D)/(ra+rb)}; first whole minute {=ceil((b0-a0+D)/(ra+rb))}.", "({a0} + {ra}t) − ({b0} − {rb}t) ≥ {D} ⇒ {=ra+rb}t ≥ {=b0-a0+D} ⇒ t ≥ {=(b0-a0+D)/(ra+rb)}; erste volle Minute {=ceil((b0-a0+D)/(ra+rb))}."]),
        say(2, "b0 / rb", ["B tankı kaçıncı dakikada tamamen boşalır?", "After how many minutes is tank B empty?", "Nach wie vielen Minuten ist Tank B leer?"],
          ["{b0} − {rb}t = 0 ⇒ t = {=b0/rb}.", "{b0} − {rb}t = 0 ⇒ t = {=b0/rb}.", "{b0} − {rb}t = 0 ⇒ t = {=b0/rb}."]),
        yazi(["Eşitlik anını bulurken neden iki tankın dakikalık değişimleri toplanıyor? \"Aradaki fark her dakika kaç litre kapanıyor?\" sorusuyla açıklayınız.", "Why are the per-minute changes of the two tanks added when finding the moment of equality? Explain with \"by how many litres does the gap close each minute?\".", "Warum addiert man die Änderungen pro Minute, um den Zeitpunkt der Gleichheit zu finden? Erkläre mit der Frage, um wie viele Liter die Differenz pro Minute schrumpft."],
          ["Başta B'de {=b0-a0} L daha fazla su vardır. Her dakika A {ra} L artar, B {rb} L azalır; bu yüzden aradaki fark her dakika {ra} + {rb} = {=ra+rb} L kapanır. Farkın tamamen kapanması için {=b0-a0} / {=ra+rb} = {t} dakika gerekir. Denklemde {ra}t ile {rb}t'nin aynı tarafta toplanması bunu gösterir.", "At the start B has {=b0-a0} L more. Each minute A gains {ra} L and B loses {rb} L, so the gap closes by {ra} + {rb} = {=ra+rb} L per minute. Closing it fully takes {=b0-a0} / {=ra+rb} = {t} minutes. Collecting {ra}t and {rb}t on one side of the equation shows this.", "Anfangs hat B {=b0-a0} L mehr. Jede Minute gewinnt A {ra} L und B verliert {rb} L; die Differenz schrumpft um {ra} + {rb} = {=ra+rb} L. Dafür braucht es {=b0-a0} / {=ra+rb} = {t} Minuten; das Zusammenfassen von {ra}t und {rb}t zeigt genau das."],
          [["Başlangıçtaki farkı belirtir.", "States the initial gap.", "Nennt die Anfangsdifferenz."], ["Farkın her dakika iki değişimin toplamı kadar kapandığını açıklar.", "Explains the gap closes by the sum of the changes each minute.", "Erklärt das Schrumpfen um die Summe."]]),
      ],
    },
    // --- 4) dört sınavın ortalaması ---
    {
      vars: { n1: { min: 45, max: 80 }, n2: { min: 45, max: 80 }, n3: { min: 45, max: 80 }, H: { values: [60, 65, 70, 75] }, S: "n1 + n2 + n3" },
      where: ["S % 3 == 0", "4 * H - S > 0", "4 * H - S <= 100", "S / 3 < H"],
      text: gir("Bir öğrencinin bir dersten aldığı ilk üç sınav notu {n1}, {n2} ve {n3} puandır. Dersten geçmek için dört sınavın ortalamasının en az {H} olması gerekiyor. Notlar 0 ile 100 arasındadır.",
        "A student's first three test scores in a course are {n1}, {n2} and {n3}. To pass, the mean of four tests must be at least {H}. Scores are between 0 and 100.",
        "Die ersten drei Testnoten sind {n1}, {n2} und {n3}. Zum Bestehen muss der Mittelwert von vier Tests mindestens {H} sein. Punkte liegen zwischen 0 und 100."),
      figure: (v, f) => bilgi(f, [[L(f, "Sınav", "Test", "Test"), "1", "2", "3", "4"], [L(f, "Not", "Score", "Punkte"), f.n(v.n1), f.n(v.n2), f.n(v.n3), "x"]], [90, 55, 55, 55, 55]),
      parts: [
        say(2, "S / 3", ["İlk üç sınavın ortalaması kaçtır?", "What is the mean of the first three tests?", "Wie groß ist der Mittelwert der ersten drei Tests?"],
          ["({n1} + {n2} + {n3}) / 3 = {S} / 3 = {=S/3}.", "({n1} + {n2} + {n3}) / 3 = {S} / 3 = {=S/3}.", "({n1} + {n2} + {n3}) / 3 = {S} / 3 = {=S/3}."]),
        say(2, "4 * H - S", ["Dersten geçmek için dördüncü sınavdan en az kaç almalıdır?", "What is the least score needed on the fourth test to pass?", "Wie viele Punkte braucht man im vierten Test mindestens?"],
          ["({S} + x) / 4 ≥ {H} ⇒ x ≥ {=4*H} − {S} = {=4*H-S}.", "({S} + x) / 4 ≥ {H} ⇒ x ≥ {=4*H} − {S} = {=4*H-S}.", "({S} + x) / 4 ≥ {H} ⇒ x ≥ {=4*H} − {S} = {=4*H-S}."],
          { partial: [{ points: 1, text: L3("Eşitsizliği kurar ama 4 ile çarpmayı unutur.", "Sets up the inequality but forgets to multiply by 4.", "Vergisst die Multiplikation mit 4.") }] }),
        say(2, "(S + 100) / 4", ["Dördüncü sınavdan 100 alırsa ortalaması kaç olur?", "What would the mean be with 100 on the fourth test?", "Welcher Mittelwert ergibt sich mit 100 Punkten im vierten Test?"],
          ["({S} + 100) / 4 = {=(S+100)/4}.", "({S} + 100) / 4 = {=(S+100)/4}.", "({S} + 100) / 4 = {=(S+100)/4}."]),
        say(2, "101 - (4 * H - S)", ["Dördüncü sınavda dersten geçmesini sağlayan kaç farklı tam sayı not vardır?", "How many different whole-number scores on the fourth test let the student pass?", "Wie viele ganzzahlige Noten im vierten Test reichen zum Bestehen?"],
          ["{=4*H-S} ≤ x ≤ 100: 100 − {=4*H-S} + 1 = {=101-(4*H-S)}.", "{=4*H-S} ≤ x ≤ 100: 100 − {=4*H-S} + 1 = {=101-(4*H-S)}.", "{=4*H-S} ≤ x ≤ 100: 100 − {=4*H-S} + 1 = {=101-(4*H-S)}."]),
        yazi(["Bir arkadaşı \"Ortalaman şu an {=S/3}; {H} olması için son sınavdan {H} alman yeter\" diyor. Bu düşünce doğru mu? Açıklayınız.", "A friend says: \"Your mean is {=S/3} now; scoring {H} on the last test is enough to reach {H}.\" Is this right? Explain.", "Jemand sagt: \"Dein Mittelwert ist {=S/3}; mit {H} im letzten Test erreichst du {H}.\" Stimmt das? Erkläre."],
          ["Doğru değil. Son sınavdan {H} alınırsa ortalama ({S} + {H}) / 4 = {=(S+H)/4} olur; bu değer {H} puandan küçüktür, çünkü önceki üç sınavın notları {H} puanın altında kalmıştır. Ortalamanın {H} olması için dört notun toplamı {=4*H} olmalıdır; eksik kalan {=4*H-S} puan son sınavdan gelmelidir.", "No. With {H} on the last test the mean is ({S} + {H}) / 4 = {=(S+H)/4}, which is below {H} because the first three tests were below {H}. For a mean of {H} the four scores must add to {=4*H}; the missing {=4*H-S} points must come from the last test.", "Nein. Mit {H} wäre der Mittelwert ({S} + {H}) / 4 = {=(S+H)/4}, also unter {H}, weil die ersten drei darunter lagen. Für {H} müssen die vier Noten zusammen {=4*H} ergeben; die fehlenden {=4*H-S} Punkte muss der letzte Test bringen."],
          [["Önerilen durumda ortalamayı hesaplayıp yetmediğini gösterir.", "Computes the mean in the suggested case and shows it falls short.", "Rechnet nach und zeigt, dass es nicht reicht."], ["Toplamın {=4*H} olması gerektiğini açıklar.", "Explains the total must be {=4*H}.", "Erklärt die nötige Summe."]]),
      ],
    },
    // --- 5) çevresi sınırlı çerçeve ---
    {
      vars: { w: { min: 8, max: 24 }, g: { min: 3, max: 6 }, P: "6 * w + 6" },
      where: ["w > g"],
      text: gir("Bir ahşap çerçevenin uzun kenarı, kısa kenarının 2 katından 3 cm uzun olacaktır. Çerçeve için en fazla {P} cm çıta kullanılabilir. Kısa kenar tam sayı santimetre ve en az {g} cm olmalıdır.",
        "The long side of a wooden frame is to be 3 cm more than twice the short side. At most {P} cm of moulding can be used. The short side must be a whole number of cm and at least {g} cm.",
        "Die lange Seite eines Holzrahmens soll 3 cm länger als das Doppelte der kurzen sein. Höchstens {P} cm Leiste sind verfügbar. Die kurze Seite ist ganzzahlig und mindestens {g} cm."),
      figure: (v, f) => { const s = f.svg(320, 150); s.add(f.rect(60, 30, 200, 90, "liq2"), f.rect(60, 30, 200, 90, "ln"), f.rect(76, 46, 168, 58, "liq"), f.rect(76, 46, 168, 58, "ln"), f.dimH(60, 260, 138, "2x + 3"), f.text(48, 80, "x", { size: 12, a: "end", cls: "b" })); return s; },
      parts: [
        say(2, "w", ["Kısa kenar en çok kaç cm olabilir?", "At most how long can the short side be, in cm?", "Wie lang darf die kurze Seite höchstens sein (cm)?"],
          ["Çevre 2(x + 2x + 3) = 6x + 6 ≤ {P} ⇒ x ≤ {w}.", "Perimeter 2(x + 2x + 3) = 6x + 6 ≤ {P} ⇒ x ≤ {w}.", "Umfang 2(x + 2x + 3) = 6x + 6 ≤ {P} ⇒ x ≤ {w}."],
          { partial: [{ points: 1, text: L3("Çevreyi doğru ifade eder.", "Expresses the perimeter correctly.", "Drückt den Umfang richtig aus.") }] }),
        say(2, "2 * w + 3", ["Bu durumda uzun kenar kaç cm olur?", "How long is the long side then, in cm?", "Wie lang ist dann die lange Seite (cm)?"],
          ["2 · {w} + 3 = {=2*w+3}.", "2 · {w} + 3 = {=2*w+3}.", "2 · {w} + 3 = {=2*w+3}."]),
        say(2, "w - g + 1", ["Koşulları sağlayan kaç farklı çerçeve yapılabilir?", "How many different frames satisfy the conditions?", "Wie viele verschiedene Rahmen erfüllen die Bedingungen?"],
          ["{g} ≤ x ≤ {w}: {w} − {g} + 1 = {=w-g+1}.", "{g} ≤ x ≤ {w}: {w} − {g} + 1 = {=w-g+1}.", "{g} ≤ x ≤ {w}: {w} − {g} + 1 = {=w-g+1}."]),
        say(2, "P - 6 * g - 6", ["Kısa kenar {g} cm seçilirse kaç cm çıta artar?", "If the short side is {g} cm, how many cm of moulding are left over?", "Bei {g} cm kurzer Seite: wie viele cm Leiste bleiben übrig?"],
          ["Çevre 6 · {g} + 6 = {=6*g+6}; {P} − {=6*g+6} = {=P-6*g-6}.", "Perimeter 6 · {g} + 6 = {=6*g+6}; {P} − {=6*g+6} = {=P-6*g-6}.", "Umfang 6 · {g} + 6 = {=6*g+6}; {P} − {=6*g+6} = {=P-6*g-6}."]),
        yazi(["Bu problemde çözüm kümesini belirleyen iki sınır hangileridir? Sınırlardan biri eşitsizliği çözerek, diğeri sorudaki koşuldan geliyor; her birini açıklayınız.", "Which two bounds determine the solution set here? One comes from solving the inequality, the other from a condition in the question; explain each.", "Welche zwei Grenzen bestimmen die Lösungsmenge? Eine folgt aus der Ungleichung, die andere aus einer Bedingung; erkläre beide."],
          ["Üst sınır çıta miktarından gelir: 6x + 6 ≤ {P} eşitsizliğinin çözümü x ≤ {w} olur. Alt sınır sorudaki \"en az {g} cm\" koşuludur; ayrıca kenar uzunluğu pozitif olmalıdır ama {g} bu koşulu zaten sağlar. Bu yüzden çözüm kümesi {g} ≤ x ≤ {w} aralığındaki tam sayılardır.", "The upper bound comes from the moulding: 6x + 6 ≤ {P} gives x ≤ {w}. The lower bound is the condition \"at least {g} cm\"; a side must also be positive, but {g} already ensures that. So the solution set is the whole numbers with {g} ≤ x ≤ {w}.", "Die obere Grenze kommt von der Leiste: 6x + 6 ≤ {P} ergibt x ≤ {w}. Die untere ist die Bedingung \"mindestens {g} cm\"; positiv muss die Seite auch sein, was {g} schon sichert. Lösungsmenge: ganze Zahlen mit {g} ≤ x ≤ {w}."],
          [["Üst sınırı eşitsizlikten doğru bulur.", "Finds the upper bound from the inequality.", "Findet die obere Grenze."], ["Alt sınırı koşuldan açıklar ve kümeyi yazar.", "Explains the lower bound and writes the set.", "Erklärt die untere Grenze und die Menge."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-denklem-esitsizlik", topic: "mat-cebir", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
