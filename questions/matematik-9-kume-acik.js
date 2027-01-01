// MATEMATİK · 9. sınıf, kümeler (açık uçlu, #306): malzeme seçiminde alt kümeler, kıyafet kombininde kartezyen
// çarpım, katlar kümesinde fark ve tümleyen, harf kümelerinde işlemler, sayı kümelerinde sınıflandırma.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-kume-acik.js kümeleri kurup eleman sayarak bağımsız çözer.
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
    // --- 1) malzeme seçiminde alt kümeler ---
    {
      vars: { n: { min: 4, max: 8 }, t: "2 ^ n" },
      where: [],
      text: gir("Bir pizzacıda müşteri, {n} farklı malzemeden oluşan M kümesinden istediklerini seçip pizzasına ekletebiliyor; hiç malzeme seçmemek de bir seçimdir. Malzemeler arasında mantar, sucuk ve mısır da vardır. Her seçim M kümesinin bir alt kümesidir.",
        "At a pizzeria customers choose any toppings from a set M of {n} different toppings; choosing none is also a choice. The toppings include mushroom, salami and corn. Every choice is a subset of M.",
        "In einer Pizzeria wählt man beliebige Beläge aus einer Menge M von {n} verschiedenen Belägen; keinen zu wählen ist auch eine Wahl. Darunter sind Pilze, Salami und Mais. Jede Wahl ist eine Teilmenge von M."),
      figure: (v, f) => { const s = f.svg(320, 96), ad = [L(f, "mantar", "mushroom", "Pilze"), L(f, "sucuk", "salami", "Salami"), L(f, "mısır", "corn", "Mais")]; for (let i = 0; i < v.n; i++) { const x = 20 + (280 * i) / (v.n - 1); s.add(f.circle(x, 44, 14, i < 3 ? "liq" : "obj"), f.circle(x, 44, 14, "ln")); if (i < 3) s.add(f.text(x, 80, ad[i], { size: 10, cls: "mut" })); } s.add(f.text(160, 14, "s(M) = " + f.n(v.n), { size: 12, cls: "b" })); return s; },
      parts: [
        say(2, "t", ["Müşteri kaç farklı seçim yapabilir?", "How many different choices can a customer make?", "Wie viele verschiedene Auswahlen gibt es?"],
          ["Her malzeme ya seçilir ya seçilmez: 2<sup>{n}</sup> = {t}.", "Each topping is either chosen or not: 2<sup>{n}</sup> = {t}.", "Jeder Belag wird gewählt oder nicht: 2<sup>{n}</sup> = {t}."],
          { partial: [{ points: 1, text: L3("Boş kümeyi saymayı unutur.", "Forgets the empty set.", "Vergisst die leere Menge.") }] }),
        say(2, "t - 1", ["En az bir malzeme içeren kaç seçim vardır?", "How many choices contain at least one topping?", "Wie viele Auswahlen enthalten mindestens einen Belag?"],
          ["Boş küme çıkarılır: {t} − 1 = {=t-1}.", "Remove the empty set: {t} − 1 = {=t-1}.", "Ohne leere Menge: {t} − 1 = {=t-1}."]),
        say(2, "t / 2", ["Mantarın bulunduğu kaç seçim vardır?", "How many choices include mushroom?", "Wie viele Auswahlen enthalten Pilze?"],
          ["Mantar sabit; kalan {=n-1} malzeme serbest: 2<sup>{=n-1}</sup> = {=t/2}.", "Mushroom fixed; the other {=n-1} toppings are free: 2<sup>{=n-1}</sup> = {=t/2}.", "Pilze fest; die übrigen {=n-1} frei: 2<sup>{=n-1}</sup> = {=t/2}."]),
        say(2, "t / 4", ["Ne sucuğun ne de mısırın bulunduğu kaç seçim vardır?", "How many choices include neither salami nor corn?", "Wie viele Auswahlen enthalten weder Salami noch Mais?"],
          ["İki malzeme dışarıda kalır; kalan {=n-2} malzemenin alt kümeleri: 2<sup>{=n-2}</sup> = {=t/4}.", "Two toppings are left out; subsets of the other {=n-2}: 2<sup>{=n-2}</sup> = {=t/4}.", "Zwei Beläge fallen weg; Teilmengen der übrigen {=n-2}: 2<sup>{=n-2}</sup> = {=t/4}."]),
        yazi(["Malzeme sayısı 1 artınca seçim sayısının neden iki katına çıktığını açıklayınız.", "Explain why the number of choices doubles when one more topping is added.", "Erkläre, warum sich die Zahl der Auswahlen verdoppelt, wenn ein Belag dazukommt."],
          ["Eski seçimlerin her biri yeni malzemeyle iki biçimde devam eder: yeni malzeme ya eklenir ya eklenmez. Böylece her eski alt kümeden iki yeni alt küme doğar ve sayı 2 ile çarpılır. {n} malzemede {t} seçim, {=n+1} malzemede {=2*t} seçim olur.", "Each old choice continues in two ways: the new topping is added or not. So every old subset gives two new subsets and the number is multiplied by 2. With {n} toppings there are {t} choices, with {=n+1} there are {=2*t}.", "Jede alte Auswahl geht auf zwei Arten weiter: der neue Belag kommt dazu oder nicht. Aus jeder alten Teilmenge werden zwei neue, die Anzahl verdoppelt sich. Bei {n} Belägen {t}, bei {=n+1} Belägen {=2*t} Auswahlen."],
          [["Yeni elemanın eklenip eklenmemesini iki seçenek olarak görür.", "Sees two options for the new element.", "Sieht zwei Möglichkeiten für das neue Element."], ["Sayının 2 ile çarpıldığını gösterir.", "Shows the count is multiplied by 2.", "Zeigt die Verdopplung."]]),
      ],
    },
    // --- 2) kıyafet kombininde kartezyen çarpım ---
    {
      vars: { a: { min: 3, max: 6 }, b: { min: 2, max: 5 }, c: { min: 2, max: 4 } },
      where: ["a != b"],
      text: gir("Bir öğrencinin dolabında {a} tişört (T kümesi), {b} pantolon (P kümesi) ve {c} çift ayakkabı (A kümesi) var. Bir kombin sıralı ikili (tişört, pantolon) ya da sıralı üçlü (tişört, pantolon, ayakkabı) ile gösteriliyor. Tişörtlerden biri beyazdır.",
        "A student's wardrobe has {a} T-shirts (set T), {b} pairs of trousers (set P) and {c} pairs of shoes (set A). An outfit is written as an ordered pair (T-shirt, trousers) or an ordered triple (T-shirt, trousers, shoes). One T-shirt is white.",
        "Im Schrank liegen {a} T-Shirts (Menge T), {b} Hosen (Menge P) und {c} Paar Schuhe (Menge A). Ein Outfit ist ein geordnetes Paar (T-Shirt, Hose) oder Tripel (T-Shirt, Hose, Schuhe). Ein T-Shirt ist weiß."),
      figure: (v, f) => { const s = f.svg(320, 120); [[v.a, "T", 20], [v.b, "P", 120], [v.c, "A", 220]].forEach(([n, ad, x]) => { s.add(f.rect(x, 16, 80, 80, "obj"), f.rect(x, 16, 80, 80, "ln"), f.text(x + 40, 110, ad + ": " + f.n(n), { size: 12, cls: "b" })); for (let i = 0; i < n; i++) s.add(f.circle(x + 16 + 16 * (i % 4), 34 + 22 * Math.floor(i / 4), 6, ad === "T" && i === 0 ? "obj" : "liq")); }); return s; },
      parts: [
        say(2, "a * b", ["s(T × P) kaçtır, yani kaç farklı (tişört, pantolon) ikilisi vardır?", "What is s(T × P), i.e. how many (T-shirt, trousers) pairs are there?", "Wie groß ist s(T × P), also wie viele Paare (T-Shirt, Hose) gibt es?"],
          ["s(T × P) = s(T) · s(P) = {a} · {b} = {=a*b}.", "s(T × P) = s(T) · s(P) = {a} · {b} = {=a*b}.", "s(T × P) = s(T) · s(P) = {a} · {b} = {=a*b}."]),
        say(2, "a * b * c", ["Ayakkabı da seçilirse kaç farklı kombin oluşur?", "How many outfits are there if shoes are chosen too?", "Wie viele Outfits gibt es mit Schuhen?"],
          ["{a} · {b} · {c} = {=a*b*c}.", "{a} · {b} · {c} = {=a*b*c}.", "{a} · {b} · {c} = {=a*b*c}."]),
        say(2, "b", ["T × P kümesinin elemanlarından kaçında beyaz tişört vardır?", "How many elements of T × P contain the white T-shirt?", "Wie viele Elemente von T × P enthalten das weiße T-Shirt?"],
          ["Birinci bileşen sabit: (beyaz, p) ikilileri, p ∈ P: {b} tane.", "The first component is fixed: (white, p) with p ∈ P: {b}.", "Erste Komponente fest: (weiß, p) mit p ∈ P: {b}."]),
        say(2, "(a - 1) * (b + 1)", ["Bir tişört atılıp bir pantolon alınırsa (tişört, pantolon) ikililerinin sayısı kaç olur?", "If one T-shirt is thrown away and one pair of trousers bought, how many (T-shirt, trousers) pairs are there?", "Wird ein T-Shirt aussortiert und eine Hose gekauft: Wie viele Paare gibt es dann?"],
          ["({a} − 1) · ({b} + 1) = {=a-1} · {=b+1} = {=(a-1)*(b+1)}.", "({a} − 1) · ({b} + 1) = {=a-1} · {=b+1} = {=(a-1)*(b+1)}.", "({a} − 1) · ({b} + 1) = {=a-1} · {=b+1} = {=(a-1)*(b+1)}."],
          { partial: [{ points: 1, text: L3("Eleman sayılarını toplar.", "Adds the numbers of elements.", "Addiert die Elementanzahlen.") }] }),
        yazi(["T × P ile P × T kümelerinin eleman sayıları eşit olduğu hâlde bu iki küme neden eşit değildir? Açıklayınız.", "T × P and P × T have the same number of elements. Why are the sets not equal? Explain.", "T × P und P × T haben gleich viele Elemente. Warum sind die Mengen nicht gleich? Erkläre."],
          ["İkisinin de {=a*b} elemanı vardır, ama elemanlar sıralı ikililerdir. T × P'nin elemanları (tişört, pantolon), P × T'nin elemanları (pantolon, tişört) biçimindedir; sıralı ikilide bileşenlerin yeri değişince ikili değişir. Bu yüzden ortak eleman yoktur ve kümeler eşit değildir.", "Both have {=a*b} elements, but the elements are ordered pairs. T × P contains (T-shirt, trousers), P × T contains (trousers, T-shirt); swapping the components changes an ordered pair. So they share no element and are not equal.", "Beide haben {=a*b} Elemente, aber es sind geordnete Paare. T × P enthält (T-Shirt, Hose), P × T enthält (Hose, T-Shirt); vertauschte Komponenten ergeben ein anderes Paar. Es gibt kein gemeinsames Element, die Mengen sind nicht gleich."],
          [["Elemanların sıralı ikili olduğunu belirtir.", "States that the elements are ordered pairs.", "Nennt geordnete Paare."], ["Bileşenlerin yer değiştirmesinin ikiliyi değiştirdiğini açıklar.", "Explains that swapping changes the pair.", "Erklärt das Vertauschen."]]),
      ],
    },
    // --- 3) katlar kümesinde fark ve tümleyen ---
    {
      vars: { N: { min: 30, max: 60 }, i2: "floor(N / 2)", i3: "floor(N / 3)", i6: "floor(N / 6)" },
      where: ["N % 6 != 0"],
      text: gir("E = {1, 2, 3, …, {N}} evrensel kümesinde A, 2'nin katlarından; B, 3'ün katlarından oluşan kümedir. Bir sınıf oyununda bu sayılar kartlara yazılıp kutulara ayrılıyor.".replace("E = {1, 2, 3, …, {N}}", "E evrensel kümesi 1'den {N} sayısına kadar olan doğal sayılardan oluşuyor. Bu").replace("Bu evrensel kümesinde", "Bu kümede"),
        "The universal set E consists of the natural numbers from 1 to {N}. In it, A is the set of multiples of 2 and B the set of multiples of 3. In a class game these numbers are written on cards and sorted into boxes.",
        "Die Grundmenge E besteht aus den natürlichen Zahlen von 1 bis {N}. Darin ist A die Menge der Vielfachen von 2 und B die der Vielfachen von 3. In einem Klassenspiel werden die Zahlen auf Karten geschrieben und sortiert."),
      figure: (v, f) => { const s = f.svg(320, 150); s.add(f.rect(8, 8, 304, 134, "obj"), f.circle(126, 76, 54, "ln"), f.circle(194, 76, 54, "ln"), f.text(74, 30, "A", { size: 13, cls: "b" }), f.text(246, 30, "B", { size: 13, cls: "b" }), f.text(20, 134, "E", { size: 12, cls: "b", a: "start" }), f.text(160, 80, "6, 12, …", { size: 11, halo: true }), f.text(100, 80, "2, 4, …", { size: 11, halo: true }), f.text(222, 80, "3, 9, …", { size: 11, halo: true })); return s; },
      parts: [
        say(2, "i2 - i6", ["s(A − B) kaçtır?", "What is s(A − B)?", "Wie groß ist s(A − B)?"],
          ["s(A) = {i2}, s(A ∩ B) = 6'nın katları = {i6}. s(A − B) = {i2} − {i6} = {=i2-i6}.", "s(A) = {i2}, s(A ∩ B) = multiples of 6 = {i6}. s(A − B) = {i2} − {i6} = {=i2-i6}.", "s(A) = {i2}, s(A ∩ B) = Vielfache von 6 = {i6}. s(A − B) = {i2} − {i6} = {=i2-i6}."],
          { partial: [{ points: 1, text: L3("A ∩ B kümesini 6'nın katları olarak bulur.", "Finds A ∩ B as the multiples of 6.", "Findet A ∩ B als Vielfache von 6.") }] }),
        say(2, "i3 - i6", ["s(B − A) kaçtır?", "What is s(B − A)?", "Wie groß ist s(B − A)?"],
          ["{i3} − {i6} = {=i3-i6}.", "{i3} − {i6} = {=i3-i6}.", "{i3} − {i6} = {=i3-i6}."]),
        say(2, "i2 + i3 - i6", ["s(A ∪ B) kaçtır?", "What is s(A ∪ B)?", "Wie groß ist s(A ∪ B)?"],
          ["{i2} + {i3} − {i6} = {=i2+i3-i6}.", "{i2} + {i3} − {i6} = {=i2+i3-i6}.", "{i2} + {i3} − {i6} = {=i2+i3-i6}."]),
        say(2, "N - i2 - i3 + i6", ["s(A′ ∩ B′) kaçtır?", "What is s(A′ ∩ B′)?", "Wie groß ist s(A′ ∩ B′)?"],
          ["A′ ∩ B′ = (A ∪ B)′: {N} − {=i2+i3-i6} = {=N-i2-i3+i6}.", "A′ ∩ B′ = (A ∪ B)′: {N} − {=i2+i3-i6} = {=N-i2-i3+i6}.", "A′ ∩ B′ = (A ∪ B)′: {N} − {=i2+i3-i6} = {=N-i2-i3+i6}."]),
        yazi(["A′ ∩ B′ kümesinin elemanları hangi sayılardır? Bu kümenin (A ∪ B)′ kümesine neden eşit olduğunu sözle açıklayınız.", "Which numbers are in A′ ∩ B′? Explain in words why this set equals (A ∪ B)′.", "Welche Zahlen liegen in A′ ∩ B′? Erkläre in Worten, warum diese Menge gleich (A ∪ B)′ ist."],
          ["A′ ∩ B′, ne 2'ye ne 3'e bölünen sayılardır (1, 5, 7, 11, …). Bir sayı (A ∪ B)′ kümesindeyse 2'nin katı da 3'ün katı da değildir; yani hem A′ hem B′ içindedir. Tersine hem A′ hem B′ içindeki bir sayı ne A'da ne B'dedir, yani A ∪ B dışındadır. İki küme aynı elemanlardan oluştuğu için eşittir.", "A′ ∩ B′ contains the numbers divisible by neither 2 nor 3 (1, 5, 7, 11, …). A number in (A ∪ B)′ is neither a multiple of 2 nor of 3, so it is in both A′ and B′. Conversely a number in A′ and B′ is in neither A nor B, so outside A ∪ B. The two sets have the same elements, so they are equal.", "A′ ∩ B′ enthält die Zahlen, die weder durch 2 noch durch 3 teilbar sind (1, 5, 7, 11, …). Eine Zahl in (A ∪ B)′ ist kein Vielfaches von 2 oder 3, also in A′ und B′. Umgekehrt liegt eine Zahl aus A′ und B′ weder in A noch in B, also außerhalb A ∪ B. Gleiche Elemente, gleiche Mengen."],
          [["Elemanları doğru tanımlar.", "Describes the elements correctly.", "Beschreibt die Elemente richtig."], ["İki yönlü gerekçe verir.", "Gives the argument in both directions.", "Begründet in beide Richtungen."]]),
      ],
    },
    // --- 4) harf kümelerinde işlemler ---
    {
      vars: { iw: { min: 1, max: 5 }, bir: "pick(iw, 8, 7, 9, 7, 8)", kes: "pick(iw, 2, 2, 2, 3, 3)", fa: "pick(iw, 3, 3, 4, 2, 3)", fb: "pick(iw, 3, 2, 3, 2, 2)" },
      where: [],
      text: gir("Bir kelime oyununda A kümesi {if:iw == 1|KALEM|{if:iw == 2|BAHÇE|{if:iw == 3|SİNEMA|{if:iw == 4|ORMAN|KARPUZ}}}} kelimesinin harflerinden, B kümesi {if:iw == 1|KİTAP|{if:iw == 2|BAKKAL|{if:iw == 3|MÜZİK|{if:iw == 4|ARMUT|KAVUN}}}} kelimesinin harflerinden oluşuyor.",
        "In a word game, set A consists of the letters of the word {if:iw == 1|KALEM|{if:iw == 2|BAHÇE|{if:iw == 3|SİNEMA|{if:iw == 4|ORMAN|KARPUZ}}}} and set B of the letters of {if:iw == 1|KİTAP|{if:iw == 2|BAKKAL|{if:iw == 3|MÜZİK|{if:iw == 4|ARMUT|KAVUN}}}}.",
        "In einem Wortspiel besteht A aus den Buchstaben des Wortes {if:iw == 1|KALEM|{if:iw == 2|BAHÇE|{if:iw == 3|SİNEMA|{if:iw == 4|ORMAN|KARPUZ}}}} und B aus den Buchstaben von {if:iw == 1|KİTAP|{if:iw == 2|BAKKAL|{if:iw == 3|MÜZİK|{if:iw == 4|ARMUT|KAVUN}}}}."),
      figure: (v, f) => { const w = [["KALEM", "KİTAP"], ["BAHÇE", "BAKKAL"], ["SİNEMA", "MÜZİK"], ["ORMAN", "ARMUT"], ["KARPUZ", "KAVUN"]][v.iw - 1], s = f.svg(320, 110); w.forEach((k, r) => k.split("").forEach((h, i) => s.add(f.rect(20 + 34 * i, 14 + 48 * r, 30, 34, r ? "liq" : "liq2"), f.rect(20 + 34 * i, 14 + 48 * r, 30, 34, "ln"), f.text(35 + 34 * i, 37 + 48 * r, h, { size: 15, cls: "b" })))); s.add(f.text(260, 36, "A", { size: 13, cls: "b" }), f.text(260, 84, "B", { size: 13, cls: "b" })); return s; },
      parts: [
        say(2, "bir", ["s(A ∪ B) kaçtır?", "What is s(A ∪ B)?", "Wie groß ist s(A ∪ B)?"],
          ["Her harf kümede bir kez yazılır; iki kelimedeki farklı harfler sayılınca {bir}.", "Each letter is written once in a set; counting the different letters of both words gives {bir}.", "Jeder Buchstabe steht einmal in der Menge; verschiedene Buchstaben beider Wörter: {bir}."],
          { partial: [{ points: 1, text: L3("Tekrar eden harfleri iki kez sayar.", "Counts repeated letters twice.", "Zählt doppelte Buchstaben doppelt.") }] }),
        say(2, "kes", ["s(A ∩ B) kaçtır?", "What is s(A ∩ B)?", "Wie groß ist s(A ∩ B)?"],
          ["İki kelimede de bulunan harfler: {kes}.", "Letters in both words: {kes}.", "Buchstaben in beiden Wörtern: {kes}."]),
        say(2, "fa", ["s(A − B) kaçtır?", "What is s(A − B)?", "Wie groß ist s(A − B)?"],
          ["A'da olup B'de olmayan harfler: {fa}.", "Letters in A but not in B: {fa}.", "In A, aber nicht in B: {fa}."]),
        say(2, "fa + fb", ["Yalnız bir kelimede bulunan harflerin kümesinin eleman sayısı kaçtır?", "How many letters appear in exactly one of the words?", "Wie viele Buchstaben kommen in genau einem Wort vor?"],
          ["(A − B) ∪ (B − A): {fa} + {fb} = {=fa+fb}.", "(A − B) ∪ (B − A): {fa} + {fb} = {=fa+fb}.", "(A − B) ∪ (B − A): {fa} + {fb} = {=fa+fb}."]),
        yazi(["Bir öğrenci s(A ∪ B) değerini iki kelimenin harf sayılarını toplayarak bulmak istiyor. Bu yöntemin neden yanlış sonuç verdiğini açıklayınız.", "A student wants to find s(A ∪ B) by adding the numbers of letters in the two words. Explain why this gives a wrong result.", "Jemand will s(A ∪ B) durch Addieren der Buchstabenzahlen beider Wörter bestimmen. Erkläre, warum das falsch ist."],
          ["Kümede aynı eleman bir kez yazılır. Bir kelimede tekrar eden harfler ve iki kelimede ortak olan {kes} harf toplamada fazladan sayılır. Doğrusu s(A ∪ B) = s(A) + s(B) − s(A ∩ B) kuralını kullanmaktır; sonuç {bir} olur.", "In a set each element is written once. Letters repeated in a word and the {kes} letters common to both words are counted too often by the sum. The correct rule is s(A ∪ B) = s(A) + s(B) − s(A ∩ B), giving {bir}.", "In einer Menge steht jedes Element einmal. Doppelte Buchstaben in einem Wort und die {kes} gemeinsamen Buchstaben werden zu oft gezählt. Richtig ist s(A ∪ B) = s(A) + s(B) − s(A ∩ B), also {bir}."],
          [["Kümede elemanların tekrar etmediğini belirtir.", "States that elements are not repeated in a set.", "Nennt, dass Elemente nicht doppelt vorkommen."], ["Ortak harflerin çıkarılması gerektiğini söyler.", "States that common letters must be subtracted.", "Nennt den Abzug gemeinsamer Buchstaben."]]),
      ],
    },
    // --- 5) sayı kümelerinde sınıflandırma ---
    {
      vars: { a: { min: 2, max: 9 }, ib: { min: 1, max: 6 }, b: "pick(ib, 12, 9, 10, 8, 14, 15)", c: "pick(ib, 4, 2, 5, 3, 4, 4)", id: { min: 1, max: 6 }, d: "pick(id, 16, 5, 25, 12, 9, 20)", e: { min: 1, max: 9 }, fv: { min: 1, max: 20 }, ig: { min: 1, max: 4 }, g: "pick(ig, 9, 7, 16, 11)",
        bt: "if(b % c == 0, 1, 0)", dk: "if(id % 2 == 1, 1, 0)", gk: "if(ig % 2 == 1, 1, 0)", nN: "bt + dk + 2", nZ: "nN + 1 + gk", nQ: "nZ + (1 - bt) + 1", nI: "8 - nQ" },
      where: [],
      text: gir("Tahtaya L listesindeki sekiz sayı yazılmıştır: −{a}, {b}/{c}, √{d}, 0,{e}, π, {fv}, −√{g}, 0. Öğrenciler bu sayıları ℕ (doğal), ℤ (tam), ℚ (rasyonel) ve ℝ (gerçek) sayı kümelerine yerleştiriyor.",
        "Eight numbers are written on the board in list L: −{a}, {b}/{c}, √{d}, 0.{e}, π, {fv}, −√{g}, 0. Students place them in the number sets ℕ (natural), ℤ (integers), ℚ (rationals) and ℝ (reals).",
        "An der Tafel stehen acht Zahlen der Liste L: −{a}, {b}/{c}, √{d}, 0,{e}, π, {fv}, −√{g}, 0. Die Lernenden ordnen sie ℕ (natürlich), ℤ (ganz), ℚ (rational) und ℝ (reell) zu."),
      figure: (v, f) => { const s = f.svg(320, 96), t = ["−" + f.n(v.a), f.n(v.b) + "/" + f.n(v.c), "√" + f.n(v.d), "0" + L(f, ",", ".", ",") + v.e, "π", f.n(v.fv), "−√" + f.n(v.g), "0"]; t.forEach((x, i) => { const X = 14 + 75 * (i % 4), Y = 10 + 42 * Math.floor(i / 4); s.add(f.rect(X, Y, 66, 34, "obj"), f.rect(X, Y, 66, 34, "ln"), f.text(X + 33, Y + 23, x, { size: 13, cls: "b" })); }); return s; },
      parts: [
        say(2, "nN", ["Listedeki sayılardan kaçı doğal sayıdır?", "How many numbers in the list are natural numbers?", "Wie viele Zahlen der Liste sind natürliche Zahlen?"],
          ["{fv} ve 0 doğal sayıdır{if:bt == 1|; {b}/{c} = {=b/c} de doğaldır|}{if:dk == 1|; √{d} = {=d^0.5} de doğaldır|}. Toplam {nN}.", "{fv} and 0 are natural{if:bt == 1|; {b}/{c} = {=b/c} is too|}{if:dk == 1|; √{d} = {=d^0.5} is too|}. Total {nN}.", "{fv} und 0 sind natürlich{if:bt == 1|; auch {b}/{c} = {=b/c}|}{if:dk == 1|; auch √{d} = {=d^0.5}|}. Zusammen {nN}."],
          { partial: [{ points: 1, text: L3("0'ı doğal sayı saymaz ya da sadeleşen bir sayıyı atlar.", "Does not count 0 or misses a number that simplifies.", "Zählt 0 nicht oder übersieht eine kürzbare Zahl.") }] }),
        say(2, "nZ", ["Listedeki sayılardan kaçı tam sayıdır?", "How many are integers?", "Wie viele sind ganze Zahlen?"],
          ["Doğal sayılara −{a} eklenir{if:gk == 1|; −√{g} = −{=g^0.5} de tam sayıdır|}: {nZ}.", "Add −{a} to the natural numbers{if:gk == 1|; −√{g} = −{=g^0.5} is an integer too|}: {nZ}.", "Zu den natürlichen kommt −{a}{if:gk == 1|; auch −√{g} = −{=g^0.5} ist ganz|}: {nZ}."]),
        say(2, "nQ", ["Listedeki sayılardan kaçı rasyonel sayıdır?", "How many are rational numbers?", "Wie viele sind rationale Zahlen?"],
          ["Tam sayılara 0,{e}{if:bt == 0| ve {b}/{c}|} eklenir: {nQ}.", "Add 0.{e}{if:bt == 0| and {b}/{c}|} to the integers: {nQ}.", "Zu den ganzen kommen 0,{e}{if:bt == 0| und {b}/{c}|}: {nQ}."]),
        say(2, "nI", ["Listedeki sayılardan kaçı irrasyonel sayıdır?", "How many are irrational?", "Wie viele sind irrational?"],
          ["Rasyonel olmayanlar: 8 − {nQ} = {nI} (π{if:dk == 0|, √{d}|}{if:gk == 0|, −√{g}|}).", "Not rational: 8 − {nQ} = {nI} (π{if:dk == 0|, √{d}|}{if:gk == 0|, −√{g}|}).", "Nicht rational: 8 − {nQ} = {nI} (π{if:dk == 0|, √{d}|}{if:gk == 0|, −√{g}|})."]),
        yazi(["√{d} sayısının hangi sayı kümelerine ait olduğunu gerekçesiyle yazınız. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ sıralamasını bu sayıyla örnekleyiniz.", "State with reasons which number sets √{d} belongs to. Illustrate ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ with this number.", "Gib mit Begründung an, zu welchen Zahlenmengen √{d} gehört. Veranschauliche ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ an dieser Zahl."],
          ["{if:dk == 1|{d} bir tam karedir, bu yüzden √{d} = {=d^0.5} olur. Bu sayı doğal sayıdır; her doğal sayı tam sayı, her tam sayı rasyonel ({=d^0.5}/1), her rasyonel sayı da gerçek sayıdır. Bu yüzden √{d} dört kümenin hepsindedir.|{d} tam kare değildir, bu yüzden √{d} iki tam sayının oranı olarak yazılamaz ve irrasyoneldir. Bu sayı ℕ, ℤ ve ℚ kümelerinde değildir, yalnız ℝ içindedir. Bu, ℚ ⊂ ℝ kapsamasının eşitlik olmadığını, ℝ içinde rasyonel olmayan sayılar bulunduğunu gösterir.}", "{if:dk == 1|{d} is a perfect square, so √{d} = {=d^0.5}. It is natural; every natural number is an integer, every integer rational ({=d^0.5}/1) and every rational real. So √{d} is in all four sets.|{d} is not a perfect square, so √{d} cannot be written as a ratio of integers and is irrational. It is not in ℕ, ℤ or ℚ, only in ℝ. This shows that ℚ ⊂ ℝ is not an equality: ℝ contains numbers that are not rational.}", "{if:dk == 1|{d} ist eine Quadratzahl, also √{d} = {=d^0.5}. Die Zahl ist natürlich; jede natürliche Zahl ist ganz, jede ganze rational ({=d^0.5}/1) und jede rationale reell. √{d} liegt in allen vier Mengen.|{d} ist keine Quadratzahl, daher ist √{d} kein Quotient ganzer Zahlen und irrational. Es liegt nicht in ℕ, ℤ oder ℚ, nur in ℝ. Das zeigt, dass ℚ ⊂ ℝ keine Gleichheit ist.}"],
          [["√{d} sayısının türünü doğru belirler.", "Classifies √{d} correctly.", "Ordnet √{d} richtig ein."], ["Kapsama zincirini doğru kullanır.", "Uses the chain of inclusions correctly.", "Nutzt die Inklusionskette richtig."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-kume-islem", topic: "mat-kumeler", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
