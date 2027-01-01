// MATEMATİK · 10. sınıf, problemler (açık uçlu, #306): şurup karışımı, dairesel pistte koşu, zam ve indirim zinciri,
// yaş oranları ve tarif ölçekleme. Her kurgunun kendi bağlamı, şekli ve maddeleri vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-problem-acik.js adım adım benzeterek bağımsız hesaplar.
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
    // --- 1) şurup karışımı ---
    {
      vars: { i: { min: 1, max: 3 }, j: { min: 5, max: 8 }, p: "10 * i", q: "10 * j", x1: { values: [10, 20, 30, 40] }, y1: { values: [10, 20, 30, 40] }, T: { values: [20, 40, 50, 60, 80, 100] }, t: { values: [25, 30, 35, 40, 45, 50, 55, 60, 65, 70] }, s: { values: [10, 15, 20, 25, 30, 35, 40] },
        su: "(p * x1 + q * y1) / 100", yu: "100 * su / (x1 + y1)", aa: "T * (q - t) / (q - p)", w: "T * (t - s) / s" },
      where: ["x1 != y1", "yu == round(yu)", "t > p", "t < q", "aa == round(aa)", "s < t", "w == round(w)", "w <= 200"],
      text: gir("Bir pastane iki çeşit şeker şurubu kullanıyor. Birinci şurubun kütlece %{p}, ikinci şurubun kütlece %{q} kadarı şekerdir. Karışımlar bu iki şuruptan, gerektiğinde su eklenerek hazırlanıyor.",
        "A bakery uses two sugar syrups. By mass, {p} % of the first syrup and {q} % of the second is sugar. Mixtures are made from these two syrups, adding water if needed.",
        "Eine Konditorei verwendet zwei Zuckersirupe. Massenanteilig bestehen der erste Sirup zu {p} % und der zweite zu {q} % aus Zucker. Mischungen werden aus beiden Sirupen hergestellt, bei Bedarf mit Wasser."),
      figure: (v, f) => {
        const s = f.svg(320, 150), kap = (x, y, w, h, dol, ad, alt) => { s.add(f.rect(x, y + h * (1 - dol), w, h * dol, "liq"), f.poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], "ln thick")); s.add(f.text(x + w / 2, y + h + 18, ad, { size: 12, cls: "b" }), f.text(x + w / 2, y - 8, alt, { size: 12, halo: true })); };
        kap(28, 30, 70, 80, 0.55, L(f, "1. şurup", "Syrup 1", "Sirup 1"), "%" + f.n(v.p));
        kap(125, 30, 70, 80, 0.75, L(f, "2. şurup", "Syrup 2", "Sirup 2"), "%" + f.n(v.q));
        kap(222, 30, 70, 80, 0.35, L(f, "su", "water", "Wasser"), "%0");
        return s;
      },
      parts: [
        say(2, "su", ["Birinci şuruptan {x1} kg ile ikinci şuruptan {y1} kg karıştırılırsa karışımda kaç kg şeker bulunur?", "If {x1} kg of the first and {y1} kg of the second syrup are mixed, how many kg of sugar does the mixture contain?", "Wie viele kg Zucker enthält eine Mischung aus {x1} kg des ersten und {y1} kg des zweiten Sirups?"],
          ["{x1} · {p}/100 + {y1} · {q}/100 = {=p*x1/100} + {=q*y1/100} = {su}.", "{x1} · {p}/100 + {y1} · {q}/100 = {=p*x1/100} + {=q*y1/100} = {su}.", "{x1} · {p}/100 + {y1} · {q}/100 = {=p*x1/100} + {=q*y1/100} = {su}."]),
        say(2, "yu", ["Bu karışım kütlece yüzde kaç şekerlidir?", "What percentage of this mixture is sugar by mass?", "Wie viel Prozent der Mischung sind Zucker?"],
          ["{su} / {=x1+y1} · 100 = %{yu}.", "{su} / {=x1+y1} · 100 = {yu} %.", "{su} / {=x1+y1} · 100 = {yu} %."]),
        say(2, "aa", ["Yalnız bu iki şuruptan {T} kg ve %{t} şekerli karışım hazırlanacaktır. Birinci şuruptan kaç kg kullanılmalıdır?", "A mixture of {T} kg with {t} % sugar is to be made from the two syrups only. How many kg of the first syrup are needed?", "Aus den beiden Sirupen allein sollen {T} kg mit {t} % Zucker entstehen. Wie viele kg des ersten Sirups braucht man?"],
          ["Birinciden a kg: {p}a + {q}({T} − a) = {t} · {T} ⇒ {=q-p}a = {=T*(q-t)} ⇒ a = {aa}.", "a kg of the first: {p}a + {q}({T} − a) = {t} · {T} ⇒ {=q-p}a = {=T*(q-t)} ⇒ a = {aa}.", "a kg vom ersten: {p}a + {q}({T} − a) = {t} · {T} ⇒ {=q-p}a = {=T*(q-t)} ⇒ a = {aa}."],
          { partial: [{ points: 1, text: L3("Şeker kütlesi için denklemi doğru kurar.", "Sets up the sugar equation correctly.", "Stellt die Zuckergleichung richtig auf.") }] }),
        say(2, "w", ["Bu {T} kg'lık %{t} şekerli karışıma kaç kg su eklenirse karışım %{s} şekerli olur?", "How many kg of water must be added to these {T} kg with {t} % sugar to get {s} % sugar?", "Wie viele kg Wasser muss man zu diesen {T} kg mit {t} % Zucker geben, damit {s} % entstehen?"],
          ["Şeker {=t*T/100} kg kalır: {=t*T/100} = {s}/100 · ({T} + w) ⇒ w = {w}.", "The sugar stays {=t*T/100} kg: {=t*T/100} = {s}/100 · ({T} + w) ⇒ w = {w}.", "Der Zucker bleibt {=t*T/100} kg: {=t*T/100} = {s}/100 · ({T} + w) ⇒ w = {w}."]),
        yazi(["Bir çalışan \"İki şurubu hangi miktarda karıştırırsam karıştırayım karışım %{=(p+q)/2} şekerli olur\" diyor. Bu görüşü bir örnekle değerlendiriniz.", "A worker says: however much of each syrup I mix, the result is always {=(p+q)/2} % sugar. Evaluate this claim with an example.", "Jemand sagt: Egal in welchem Verhältnis ich mische, es entstehen immer {=(p+q)/2} % Zucker. Bewerte die Aussage mit einem Beispiel."],
          ["Görüş yanlıştır. %{=(p+q)/2} yalnız iki şuruptan eşit kütle alınırsa elde edilir. Karışımın yüzdesi ağırlıklı ortalamadır: hangi şuruptan daha çok konursa yüzde ona yaklaşır. Örneğin {x1} kg ve {y1} kg karıştırınca %{yu} bulunur.", "The claim is false. {=(p+q)/2} % comes only from equal masses. The mixture's percentage is a weighted average: it moves towards the syrup used more. For example, {x1} kg and {y1} kg give {yu} %.", "Die Aussage ist falsch. {=(p+q)/2} % entsteht nur bei gleichen Massen. Der Anteil ist ein gewichtetes Mittel und liegt näher beim Sirup, von dem mehr genommen wird. Zum Beispiel ergeben {x1} kg und {y1} kg {yu} %."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."], ["Ağırlıklı ortalamayı ya da miktarın etkisini açıklar.", "Explains the weighted average or the effect of the amounts.", "Erklärt das gewichtete Mittel oder den Einfluss der Mengen."], ["Sayısal bir örnek verir.", "Gives a numerical example.", "Gibt ein Zahlenbeispiel."]]),
      ],
    },
    // --- 2) dairesel pistte koşu ---
    {
      vars: { v2: { values: [60, 80, 90, 100, 120, 150, 160, 180, 200] }, d: { values: [10, 20, 30, 40, 50] }, t1: { min: 1, max: 4 }, n: { min: 3, max: 8 }, r: { min: 0, max: 3 }, v1: "v2 + d", C: "t1 * (v1 + v2)", tS: "C / d", Tm: "n * t1 + r" },
      where: ["v2 % d == 0", "C >= 200", "C <= 900", "r < t1", "tS <= 60"],
      text: gir("Çevresi {C} m olan dairesel bir koşu pistinde iki koşucu aynı noktadan aynı anda koşmaya başlıyor. Birinci koşucu dakikada {v1} m, ikinci koşucu dakikada {v2} m koşuyor ve hızlarını değiştirmiyor.",
        "Two runners start at the same time from the same point of a circular track {C} m long. The first runs {v1} m per minute, the second {v2} m per minute, both at constant speed.",
        "Zwei Läufer starten gleichzeitig am selben Punkt einer kreisförmigen Bahn von {C} m Länge. Der erste läuft {v1} m pro Minute, der zweite {v2} m pro Minute, beide mit konstantem Tempo."),
      figure: (v, f) => {
        const s = f.svg(320, 170), cx = 160, cy = 85, R = 62;
        s.add(f.circle(cx, cy, R + 8, "ln"), f.circle(cx, cy, R - 8, "ln"), f.circle(cx, cy - R, 5, "dot"), f.text(cx, cy - R - 16, L(f, "başlangıç", "start", "Start"), { size: 12, cls: "b", halo: true }));
        s.add(f.text(cx, cy + 4, f.n(v.C) + " m", { size: 13, cls: "b" }));
        s.add(f.text(6, 24, "1: " + f.n(v.v1) + L(f, " m/dk", " m/min", " m/min"), { size: 12, a: "start" }), f.text(6, 160, "2: " + f.n(v.v2) + L(f, " m/dk", " m/min", " m/min"), { size: 12, a: "start" }));
        return s;
      },
      parts: [
        say(2, "t1", ["Koşucular zıt yönlerde koşarsa ilk kez kaç dakika sonra karşılaşırlar?", "If they run in opposite directions, after how many minutes do they first meet?", "Laufen sie in entgegengesetzte Richtungen: Nach wie vielen Minuten begegnen sie sich zum ersten Mal?"],
          ["Birlikte bir tur alırlar: {C} / ({v1} + {v2}) = {C} / {=v1+v2} = {t1}.", "Together they cover one lap: {C} / ({v1} + {v2}) = {C} / {=v1+v2} = {t1}.", "Zusammen legen sie eine Runde zurück: {C} / ({v1} + {v2}) = {C} / {=v1+v2} = {t1}."]),
        say(2, "tS", ["Aynı yönde koşarlarsa birinci koşucu ikinciyi ilk kez kaç dakika sonra yakalar?", "If they run in the same direction, after how many minutes does the first runner first catch up with the second?", "Laufen sie in dieselbe Richtung: Nach wie vielen Minuten holt der erste den zweiten zum ersten Mal ein?"],
          ["Aradaki fark bir tur olunca: {C} / ({v1} − {v2}) = {C} / {d} = {tS}.", "When the gap is one lap: {C} / ({v1} − {v2}) = {C} / {d} = {tS}.", "Wenn der Abstand eine Runde beträgt: {C} / ({v1} − {v2}) = {C} / {d} = {tS}."],
          { partial: [{ points: 1, text: L3("Hız farkını kullanır.", "Uses the difference of the speeds.", "Verwendet die Geschwindigkeitsdifferenz.") }] }),
        say(2, "n", ["Zıt yönlerde koşarlarsa ilk {Tm} dakikada kaç kez karşılaşırlar?", "Running in opposite directions, how many times do they meet in the first {Tm} minutes?", "Wie oft begegnen sie sich in den ersten {Tm} Minuten, wenn sie entgegengesetzt laufen?"],
          ["Her {t1} dakikada bir karşılaşırlar: {Tm} / {t1} sayısının tam kısmı {n}.", "They meet every {t1} minutes: the whole part of {Tm} / {t1} is {n}.", "Sie begegnen sich alle {t1} Minuten: der ganzzahlige Teil von {Tm} / {t1} ist {n}."]),
        say(2, "v1 / d", ["Aynı yönde koşarken birinci koşucu ikinciyi ilk kez yakaladığında kaç tur koşmuş olur?", "In the same direction, how many laps has the first runner completed when first catching up?", "Wie viele Runden hat der erste Läufer beim ersten Einholen in derselben Richtung zurückgelegt?"],
          ["{v1} · {tS} = {=v1*tS} m; {=v1*tS} / {C} = {=v1/d} tur.", "{v1} · {tS} = {=v1*tS} m; {=v1*tS} / {C} = {=v1/d} laps.", "{v1} · {tS} = {=v1*tS} m; {=v1*tS} / {C} = {=v1/d} Runden."]),
        yazi(["Aynı yönde koşarken buluşmanın zıt yönde koşarken buluşmaktan neden daha uzun sürdüğünü açıklayınız.", "Explain why meeting takes longer when running in the same direction than in opposite directions.", "Erkläre, warum das Treffen bei gleicher Laufrichtung länger dauert als bei entgegengesetzter."],
          ["Zıt yönlerde koşucular birbirine doğru yaklaşır; aradaki mesafe her dakika {=v1+v2} m kapanır. Aynı yönde ise hızlı koşucu yavaşı yalnız hız farkı kadar, dakikada {d} m geçer. Kapanması gereken mesafe her iki durumda da bir tur ({C} m) olduğundan küçük hızla kapanan mesafe daha uzun sürer: {tS} dakikaya karşı {t1} dakika.", "In opposite directions they approach each other; the gap closes by {=v1+v2} m per minute. In the same direction the faster runner gains only the speed difference, {d} m per minute. The gap is one lap ({C} m) in both cases, so the smaller rate takes longer: {tS} minutes against {t1} minutes.", "Entgegengesetzt laufen sie aufeinander zu; der Abstand schrumpft um {=v1+v2} m pro Minute. In gleicher Richtung gewinnt der Schnellere nur die Differenz, {d} m pro Minute. Zu schließen ist jeweils eine Runde ({C} m), daher dauert es mit der kleineren Rate länger: {tS} statt {t1} Minuten."],
          [["Zıt yönde hızların toplandığını belirtir.", "States that the speeds add in opposite directions.", "Nennt die Summe der Geschwindigkeiten."], ["Aynı yönde hız farkının kullanıldığını belirtir.", "States that the speed difference applies in the same direction.", "Nennt die Differenz in gleicher Richtung."], ["Kapanacak mesafenin bir tur olduğunu kullanır.", "Uses that the gap to close is one lap.", "Nutzt, dass eine Runde zu schließen ist."]]),
      ],
    },
    // --- 3) zam ve indirim zinciri ---
    {
      vars: { P: { values: [400, 500, 800, 1000, 1200, 1500, 2000, 2500] }, a: { values: [10, 20, 25, 30, 40, 50] }, b: { values: [10, 20, 25, 30, 40, 50] },
        F1: "P * (100 + a) / 100", F2: "F1 * (100 - b) / 100", net: "100 * (P - F2) / P", F3: "P * (100 - b) / 100" },
      where: ["b > a", "F1 == round(F1)", "F2 == round(F2)", "net == round(net)", "net > 0", "F3 == round(F3)"],
      text: gir("Bir mağazada etiket fiyatı {P} TL olan bir montun fiyatı sonbaharda %{a} artırılıyor. Kışın sonunda ise yeni fiyat üzerinden %{b} indirim yapılıyor.",
        "In a shop, a coat with a price tag of {P} TL is increased by {a} % in autumn. At the end of winter the new price is reduced by {b} %.",
        "In einem Geschäft wird der Preis eines Mantels von {P} TL im Herbst um {a} % erhöht. Am Ende des Winters wird der neue Preis um {b} % gesenkt."),
      figure: (v, f) => {
        const s = f.svg(320, 112), kutu2 = (x, ust, alt) => { s.add(f.rect(x, 34, 74, 40, "obj"), f.text(x + 37, 59, ust, { size: 13, cls: "b" }), f.text(x + 37, 92, alt, { size: 11, cls: "mut" })); };
        kutu2(14, f.n(v.P) + " TL", L(f, "etiket", "tag", "Etikett"));
        kutu2(123, "?", L(f, "sonbahar", "autumn", "Herbst"));
        kutu2(232, "?", L(f, "kış sonu", "end of winter", "Winterende"));
        s.add(f.arrow(90, 54, 121, 54, "ln", 6), f.arrow(199, 54, 230, 54, "ln", 6), f.text(106, 24, "+%" + f.n(v.a), { size: 12, cls: "b", halo: true }), f.text(215, 24, "−%" + f.n(v.b), { size: 12, cls: "b", halo: true }));
        return s;
      },
      parts: [
        say(2, "F1", ["Zamdan sonra montun fiyatı kaç TL olur?", "What is the price of the coat after the increase, in TL?", "Wie viel kostet der Mantel nach der Erhöhung in TL?"],
          ["{P} · {=100+a}/100 = {F1}.", "{P} · {=100+a}/100 = {F1}.", "{P} · {=100+a}/100 = {F1}."]),
        say(2, "F2", ["İndirimden sonra montun fiyatı kaç TL olur?", "What is the price after the reduction, in TL?", "Wie viel kostet er nach der Senkung in TL?"],
          ["{F1} · {=100-b}/100 = {F2}.", "{F1} · {=100-b}/100 = {F2}.", "{F1} · {=100-b}/100 = {F2}."]),
        say(2, "net", ["Montun son fiyatı etiket fiyatına göre yüzde kaç azalmıştır?", "By what percentage has the final price fallen compared with the tag price?", "Um wie viel Prozent ist der Endpreis gegenüber dem Etikett gesunken?"],
          ["({P} − {F2}) / {P} · 100 = %{net}.", "({P} − {F2}) / {P} · 100 = {net} %.", "({P} − {F2}) / {P} · 100 = {net} %."],
          { partial: [{ points: 1, text: L3("Fiyat farkını doğru bulur.", "Finds the price difference correctly.", "Findet die Preisdifferenz richtig.") }] }),
        say(2, "F2", ["Mağaza önce %{b} indirim, sonra yeni fiyata %{a} zam yapsaydı montun son fiyatı kaç TL olurdu?", "If the shop had first reduced the price by {b} % and then raised the new price by {a} %, what would the final price be in TL?", "Hätte das Geschäft zuerst um {b} % gesenkt und dann um {a} % erhöht, wie hoch wäre der Endpreis in TL?"],
          ["{P} · {=100-b}/100 = {F3}; {F3} · {=100+a}/100 = {F2}. Çarpmanın sırası sonucu değiştirmez.", "{P} · {=100-b}/100 = {F3}; {F3} · {=100+a}/100 = {F2}. The order of the factors does not matter.", "{P} · {=100-b}/100 = {F3}; {F3} · {=100+a}/100 = {F2}. Die Reihenfolge der Faktoren ändert nichts."]),
        yazi(["Bir müşteri \"Önce %{a} zam, sonra %{a} indirim yapılırsa fiyat eski haline döner\" diyor. Bu görüşü gerekçesiyle değerlendiriniz.", "A customer says: after a {a} % increase and then a {a} % reduction the price is back where it was. Evaluate this claim with a reason.", "Jemand sagt: Nach {a} % Erhöhung und {a} % Senkung ist der Preis wieder wie vorher. Bewerte die Aussage begründet."],
          ["Görüş yanlıştır. İndirim yüzdesi zamlı fiyat üzerinden hesaplanır ve zamlı fiyat eski fiyattan büyüktür; bu yüzden indirim tutarı zam tutarından fazladır. Fiyat {P} · {=100+a}/100 · {=100-a}/100 = {=P*(100+a)*(100-a)/10000} TL olur, yani eski fiyattan düşüktür.", "The claim is false. The reduction is a percentage of the increased price, which is larger than the old one, so the amount taken off is bigger than the amount added. The price becomes {P} · {=100+a}/100 · {=100-a}/100 = {=P*(100+a)*(100-a)/10000} TL, below the old price.", "Die Aussage ist falsch. Die Senkung wird vom erhöhten Preis berechnet, der größer ist als der alte; der abgezogene Betrag ist daher größer als der aufgeschlagene. Der Preis ist {P} · {=100+a}/100 · {=100-a}/100 = {=P*(100+a)*(100-a)/10000} TL, also niedriger."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."], ["Yüzdelerin farklı tutarlar üzerinden hesaplandığını açıklar.", "Explains that the percentages apply to different amounts.", "Erklärt die unterschiedlichen Grundwerte."], ["Sonucu bir hesapla gösterir.", "Shows the result with a calculation.", "Zeigt das Ergebnis rechnerisch."]]),
      ],
    },
    // --- 4) yaş oranları ---
    {
      vars: { c: { min: 4, max: 12 }, k: { min: 3, max: 7 }, m: { min: 2, max: 4 }, n: "c * (k - m) / (m - 1)", A: "k * c", z: { min: 3, max: 15 } },
      where: ["m < k", "n == round(n)", "n >= 2", "A <= 50", "A - c >= 18"],
      text: gir("Bir annenin bugünkü yaşı, çocuğunun yaşının {k} katıdır. {n} yıl sonra annenin yaşı, çocuğunun o zamanki yaşının {m} katı olacaktır.",
        "Today a mother is {k} times as old as her child. In {n} years she will be {m} times as old as the child will be then.",
        "Eine Mutter ist heute {k}-mal so alt wie ihr Kind. In {n} Jahren wird sie {m}-mal so alt sein wie das Kind dann."),
      figure: (v, f) => {
        const s = f.svg(320, 120);
        s.add(f.table(10, 8, [96, 100, 100], 28, [["", L(f, "Bugün", "Today", "Heute"), L(f, "{n} yıl sonra", "in {n} years", "in {n} Jahren").replace("{n}", f.n(v.n))], [L(f, "Çocuk", "Child", "Kind"), "c", "c + " + f.n(v.n)], [L(f, "Anne", "Mother", "Mutter"), f.n(v.k) + "c", f.n(v.m) + " · (c + " + f.n(v.n) + ")"]]));
        return s;
      },
      parts: [
        say(2, "c", ["Çocuk bugün kaç yaşındadır?", "How old is the child today?", "Wie alt ist das Kind heute?"],
          ["{k}c + {n} = {m}(c + {n}) ⇒ {=k-m}c = {=(m-1)*n} ⇒ c = {c}.", "{k}c + {n} = {m}(c + {n}) ⇒ {=k-m}c = {=(m-1)*n} ⇒ c = {c}.", "{k}c + {n} = {m}(c + {n}) ⇒ {=k-m}c = {=(m-1)*n} ⇒ c = {c}."],
          { partial: [{ points: 1, text: L3("Denklemi doğru kurar.", "Sets up the equation correctly.", "Stellt die Gleichung richtig auf.") }] }),
        say(2, "A", ["Anne bugün kaç yaşındadır?", "How old is the mother today?", "Wie alt ist die Mutter heute?"],
          ["{k} · {c} = {A}.", "{k} · {c} = {A}.", "{k} · {c} = {A}."]),
        say(2, "A - c", ["Anne, çocuğu doğduğunda kaç yaşındaydı?", "How old was the mother when the child was born?", "Wie alt war die Mutter bei der Geburt des Kindes?"],
          ["Yaş farkı: {A} − {c} = {=A-c}.", "Age difference: {A} − {c} = {=A-c}.", "Altersunterschied: {A} − {c} = {=A-c}."]),
        say(2, "z", ["Anne ile çocuğun yaşlarının toplamı bugünden kaç yıl sonra {=A+c+2*z} olur?", "In how many years will the sum of their ages be {=A+c+2*z}?", "In wie vielen Jahren ist die Summe ihrer Alter {=A+c+2*z}?"],
          ["Bugünkü toplam {=A+c}; toplam her yıl 2 artar: ({=A+c+2*z} − {=A+c}) / 2 = {z}.", "Today the sum is {=A+c}; it grows by 2 each year: ({=A+c+2*z} − {=A+c}) / 2 = {z}.", "Heute ist die Summe {=A+c}; sie wächst jährlich um 2: ({=A+c+2*z} − {=A+c}) / 2 = {z}."]),
        yazi(["Anne ile çocuğun yaşları arasındaki fark yıllar geçtikçe nasıl değişir? Yaş oranı ({k}, sonra {m}) neden küçülür? Açıklayınız.", "How does the age difference change over the years? Why does the age ratio fall (from {k} to {m})? Explain.", "Wie ändert sich der Altersunterschied im Lauf der Jahre? Warum sinkt das Altersverhältnis (von {k} auf {m})? Erkläre."],
          ["Her yıl ikisinin de yaşı 1 artar, bu yüzden fark hep {=A-c} kalır. Oran ise (c + {=A-c}) / c = 1 + {=A-c}/c biçimindedir; c büyüdükçe {=A-c}/c küçülür, oran 1'e yaklaşır. Bu yüzden oran {k} iken {m} olur.", "Each year both ages grow by 1, so the difference stays {=A-c}. The ratio is (c + {=A-c}) / c = 1 + {=A-c}/c; as c grows, {=A-c}/c gets smaller and the ratio approaches 1. That is why it falls from {k} to {m}.", "Jedes Jahr werden beide 1 Jahr älter, der Unterschied bleibt {=A-c}. Das Verhältnis ist (c + {=A-c}) / c = 1 + {=A-c}/c; wächst c, wird {=A-c}/c kleiner und das Verhältnis nähert sich 1. Deshalb sinkt es von {k} auf {m}."],
          [["Farkın sabit kaldığını belirtir.", "States that the difference stays constant.", "Nennt den konstanten Unterschied."], ["Oranın neden küçüldüğünü açıklar.", "Explains why the ratio falls.", "Erklärt, warum das Verhältnis sinkt."]]),
      ],
    },
    // --- 5) tarif ölçekleme ---
    {
      vars: { kisi: { values: [4, 6, 8] }, u: { values: [300, 360, 400, 480, 600] }, e: { min: 2, max: 4 }, yk: { values: [10, 12, 15, 20] }, pk: { values: [30, 45, 60, 75, 90] }, un: { values: [1000, 2000, 2500, 3000] }, N: { values: [12, 16, 18, 20, 24, 30, 36, 40] },
        un1: "u * N / kisi", yum: "e * N / kisi", pak: "ceil(yum / yk)", enCok: "floor(un * kisi / u)" },
      where: ["un1 == round(un1)", "yum == round(yum)", "N != kisi", "enCok < N"],
      text: gir("Bir börek tarifi {kisi} kişiliktir ve {u} g un ile {e} yumurta gerektirir. Bir okul kermesi için tarif, malzemeler aynı oranda kalacak biçimde büyütülecektir. Yumurtalar, içinde {yk} yumurta bulunan kolilerle satılıyor; bir koli {pk} TL'dir.",
        "A pastry recipe serves {kisi} people and needs {u} g of flour and {e} eggs. For a school fair the recipe is scaled up, keeping the ingredients in the same ratio. Eggs are sold in boxes of {yk} for {pk} TL.",
        "Ein Teigrezept reicht für {kisi} Personen und braucht {u} g Mehl und {e} Eier. Für ein Schulfest wird es im gleichen Verhältnis vergrößert. Eier gibt es in Packungen zu {yk} Stück für {pk} TL."),
      figure: (v, f) => bilgi(f, [[L(f, "Tarif", "Recipe", "Rezept"), f.n(v.kisi) + L(f, " kişilik", " people", " Personen")], [L(f, "Un", "Flour", "Mehl"), f.n(v.u) + " g"], [L(f, "Yumurta", "Eggs", "Eier"), f.n(v.e)], [L(f, "Yumurta kolisi", "Egg box", "Eierpackung"), f.n(v.yk) + L(f, " adet · ", " · ", " St. · ") + f.n(v.pk) + " TL"]]),
      parts: [
        say(2, "un1", ["{N} kişilik börek için kaç gram un gerekir?", "How many grams of flour are needed for {N} people?", "Wie viele Gramm Mehl braucht man für {N} Personen?"],
          ["{u} · {N} / {kisi} = {un1}.", "{u} · {N} / {kisi} = {un1}.", "{u} · {N} / {kisi} = {un1}."]),
        say(2, "yum", ["{N} kişilik börek için kaç yumurta gerekir?", "How many eggs are needed for {N} people?", "Wie viele Eier braucht man für {N} Personen?"],
          ["{e} · {N} / {kisi} = {yum}.", "{e} · {N} / {kisi} = {yum}.", "{e} · {N} / {kisi} = {yum}."]),
        say(2, "pak * pk", ["Yumurtalar yalnız koli hâlinde alınabiliyorsa yumurtalara en az kaç TL ödenir?", "If eggs can only be bought in whole boxes, what is the least amount paid for them in TL?", "Wenn Eier nur in ganzen Packungen zu haben sind: Wie viel TL kosten sie mindestens?"],
          ["{yum} / {yk} yukarı yuvarlanır: {pak} koli; {pak} · {pk} = {=pak*pk} TL.", "{yum} / {yk} rounded up: {pak} boxes; {pak} · {pk} = {=pak*pk} TL.", "{yum} / {yk} aufgerundet: {pak} Packungen; {pak} · {pk} = {=pak*pk} TL."],
          { partial: [{ points: 1, text: L3("Koli sayısını yukarı yuvarlar.", "Rounds the number of boxes up.", "Rundet die Packungszahl auf.") }] }),
        say(2, "enCok", ["Elde yalnız {un} g un varsa tarif en çok kaç kişilik yapılabilir (kişi sayısı tam sayı)?", "With only {un} g of flour, for at most how many people can the recipe be made (a whole number)?", "Mit nur {un} g Mehl: Für höchstens wie viele Personen reicht das Rezept (ganze Zahl)?"],
          ["Kişi başına {u}/{kisi} g: {un} · {kisi} / {u} = {=un*kisi/u}; tam kısmı {enCok}.", "Per person {u}/{kisi} g: {un} · {kisi} / {u} = {=un*kisi/u}; whole part {enCok}.", "Pro Person {u}/{kisi} g: {un} · {kisi} / {u} = {=un*kisi/u}; ganzzahliger Teil {enCok}."]),
        yazi(["Bir öğrenci \"Kişi sayısı {=N-kisi} arttığına göre un miktarı da {=N-kisi} gram artar\" diyor. Bu görüşün neden yanlış olduğunu açıklayınız ve doğru düşünme biçimini yazınız.", "A student says that since the number of people grows by {=N-kisi}, the flour grows by {=N-kisi} g. Explain why this is wrong and describe the correct reasoning.", "Jemand sagt: Da die Personenzahl um {=N-kisi} steigt, steigt das Mehl um {=N-kisi} g. Erkläre, warum das falsch ist, und beschreibe das richtige Vorgehen."],
          ["Malzemeler kişi sayısıyla doğru orantılıdır; artış farkla değil oranla hesaplanır. Kişi sayısı {N}/{kisi} katına çıkınca un da {N}/{kisi} katına çıkar: {u} · {N}/{kisi} = {un1} g. Yani artış {=un1-u} g'dır.", "The ingredients are directly proportional to the number of people, so scaling uses the ratio, not the difference. If the people are multiplied by {N}/{kisi}, the flour is too: {u} · {N}/{kisi} = {un1} g, an increase of {=un1-u} g.", "Die Zutaten sind direkt proportional zur Personenzahl; man skaliert mit dem Verhältnis, nicht mit der Differenz. Wächst die Personenzahl auf das {N}/{kisi}-Fache, wächst das Mehl ebenso: {u} · {N}/{kisi} = {un1} g, also {=un1-u} g mehr."],
          [["Doğru orantıyı belirtir.", "States direct proportion.", "Nennt die direkte Proportionalität."], ["Doğru un miktarını hesaplar.", "Computes the correct amount of flour.", "Berechnet die richtige Mehlmenge."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-problem-plan", topic: "mat-problemler", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
