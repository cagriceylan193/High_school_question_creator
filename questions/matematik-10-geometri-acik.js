// MATEMATİK · 10. sınıf, üçgende yardımcı elemanlar ve alan (açık uçlu, #306): levhanın denge noktası, açıortayla
// yol ayrımı, çubuklarla üçgen eşitsizliği, paralel yollar arasında eş alanlı parseller, açılarla kenar sıralaması.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-geometri-acik.js koordinatlarla ve tarayarak bağımsız çözer.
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
  const cizim = (f, P, dolgu, kenar, ad, et, not) => {
    const s = f.svg(310, not ? 222 : 206);
    if (dolgu) s.add(f.poly(dolgu.map((n) => P[n]), "liq"));
    kenar.forEach(([u, w, c]) => s.add(f.line(P[u][0], P[u][1], P[w][0], P[w][1], c || "ln")));
    Object.keys(ad).forEach((n) => s.add(f.text(P[n][0] + ad[n][0], P[n][1] + ad[n][1], n, { size: 12, cls: "b" })));
    et.forEach(([x, y, m, a]) => s.add(f.text(x, y, m, { size: 12, a: a || "middle", halo: true })));
    if (not) s.add(f.text(155, 216, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {

  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const PA = [150, 30], PB = [34, 182], PC = [286, 182];
  const AC = [
    // --- 1) levhanın denge noktası: ağırlık merkezi ---
    {
      vars: { t: { min: 3, max: 10 }, q: { min: 4, max: 15 }, S: "6 * q", m: "3 * t" },
      where: [],
      text: gir("Bir sanatçı, alanı {S} cm² olan üçgen biçimli ince bir metal levhayı tek bir noktasından iple asarak yatay dengede tutmak istiyor. Levha ABC üçgenidir; D noktası [BC] kenarının orta noktası ve [AD] kenarortayının uzunluğu {m} cm'dir. Denge noktası, kenarortayların kesiştiği G noktasıdır.",
        "An artist wants to hang a thin triangular metal plate of area {S} cm² from a single point so that it stays level. The plate is triangle ABC; D is the midpoint of [BC] and the median [AD] is {m} cm long. The balance point is the point G where the medians meet.",
        "Ein Künstler möchte eine dünne dreieckige Metallplatte mit {S} cm² Fläche an einem Punkt waagerecht aufhängen. Die Platte ist das Dreieck ABC; D ist der Mittelpunkt von [BC], die Seitenhalbierende [AD] ist {m} cm lang. Der Gleichgewichtspunkt ist der Schnittpunkt G der Seitenhalbierenden."),
      figure: (v, f) => { const D = [160, 182], G = [(PA[0] + PB[0] + PC[0]) / 3, (PA[1] + PB[1] + PC[1]) / 3], E = [(PA[0] + PC[0]) / 2, (PA[1] + PC[1]) / 2]; const s = cizim(f, { A: PA, B: PB, C: PC, D, G, E }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"], ["A", "D", "dash"], ["B", "E", "dash"]], { A: [0, -8], B: [-10, 8], C: [10, 8], D: [0, 18], G: [16, 14] }, [[160, 96, "|AD| = " + f.n(v.m) + " cm", "start"]]); s.add(f.dot(G[0], G[1], 3.5)); return s; },
      parts: [
        say(2, "2 * t", ["|AG| kaç cm'dir?", "How long is |AG| in cm?", "Wie lang ist |AG| in cm?"],
          ["G, kenarortayı tepeden itibaren 2 : 1 oranında böler: |AG| = 2/3 · {m} = {=2*t}.", "G divides the median in the ratio 2 : 1 from the vertex: |AG| = 2/3 · {m} = {=2*t}.", "G teilt die Seitenhalbierende vom Eckpunkt aus im Verhältnis 2 : 1: |AG| = 2/3 · {m} = {=2*t}."],
          { partial: [{ points: 1, text: L3("Oranı 1 : 2 olarak ters alır.", "Takes the ratio the wrong way round.", "Nimmt das Verhältnis verkehrt herum.") }] }),
        say(2, "S / 2", ["ABD üçgeninin alanı kaç cm²'dir?", "What is the area of triangle ABD in cm²?", "Wie groß ist die Fläche des Dreiecks ABD in cm²?"],
          ["Kenarortay tabanı iki eş parçaya böler ve yükseklik ortaktır: {S} / 2 = {=S/2}.", "The median halves the base and the height is shared: {S} / 2 = {=S/2}.", "Die Seitenhalbierende halbiert die Grundseite bei gleicher Höhe: {S} / 2 = {=S/2}."]),
        say(2, "S / 3", ["GBC üçgeninin alanı kaç cm²'dir?", "What is the area of triangle GBC in cm²?", "Wie groß ist die Fläche des Dreiecks GBC in cm²?"],
          ["G'nin BC'ye uzaklığı A'nınkinin 1/3'ü olduğundan alan {S} / 3 = {=S/3}.", "G is one third as far from BC as A is, so the area is {S} / 3 = {=S/3}.", "G hat ein Drittel des Abstands von A zu BC, also {S} / 3 = {=S/3}."]),
        say(2, "S / 6", ["GBD üçgeninin alanı kaç cm²'dir?", "What is the area of triangle GBD in cm²?", "Wie groß ist die Fläche des Dreiecks GBD in cm²?"],
          ["GBD, GBC üçgeninin yarısıdır: {=S/3} / 2 = {=S/6}.", "GBD is half of GBC: {=S/3} / 2 = {=S/6}.", "GBD ist die Hälfte von GBC: {=S/3} / 2 = {=S/6}."]),
        yazi(["Kenarortaylar levhayı kaç küçük üçgene böler ve bu üçgenlerin alanları neden eşittir? Levhanın G noktasında dengede durmasıyla ilişkilendiriniz.", "Into how many small triangles do the medians divide the plate, and why are their areas equal? Relate this to the plate balancing at G.", "In wie viele kleine Dreiecke teilen die Seitenhalbierenden die Platte, und warum sind sie flächengleich? Verbinde das mit dem Gleichgewicht in G."],
          ["Üç kenarortay levhayı 6 küçük üçgene böler. Her kenarortay, karşı kenarı iki eş parçaya ayırdığından ortak yükseklikli komşu üçgenler eş alanlıdır; bu eşitlikler birleşince altı üçgenin her biri {S} / 6 = {=S/6} cm² olur. Levhanın kütlesi G çevresinde her yöne eşit dağıldığı için levha G noktasından asılınca dengede kalır.", "The three medians cut the plate into 6 small triangles. Each median halves the opposite side, so neighbouring triangles with the same height have equal areas; together this makes each of the six {S} / 6 = {=S/6} cm². The mass is spread evenly around G, so the plate balances when hung from G.", "Die drei Seitenhalbierenden zerlegen die Platte in 6 kleine Dreiecke. Jede halbiert die Gegenseite, also sind benachbarte Dreiecke gleicher Höhe flächengleich; zusammen ergibt jedes der sechs {S} / 6 = {=S/6} cm². Die Masse ist um G gleich verteilt, daher hängt die Platte in G im Gleichgewicht."],
          [["6 eş alanlı üçgeni belirtir.", "Names the 6 triangles of equal area.", "Nennt 6 flächengleiche Dreiecke."], ["Eşitliği ortak yükseklik ve eş tabanla gerekçelendirir.", "Justifies with equal bases and a shared height.", "Begründet mit gleicher Grundseite und Höhe."], ["Dengeyi alan dağılımıyla ilişkilendirir.", "Links balance to the spread of area.", "Verbindet Gleichgewicht mit Flächenverteilung."]]),
      ],
    },
    // --- 2) açıortayla yol ayrımı ---
    {
      vars: { k: { min: 3, max: 9 }, p: { min: 2, max: 5 }, q: { min: 2, max: 5 }, r: { min: 2, max: 8 }, c: "k * p", b: "k * q", a: "(p + q) * r", BD: "p * r", DC: "q * r", Sa: { values: [1, 2, 3, 4, 5, 6] }, S: "Sa * 10 * (p + q)" },
      where: ["p != q", "r < k", "(p + q) * r > k * abs(p - q)"],
      text: gir("A köyünden çıkan iki düz yol B ve C köylerine gidiyor: |AB| = {c} km, |AC| = {b} km. B ile C arasındaki düz yolun uzunluğu {a} km'dir. A'dan çıkıp BAC açısını iki eş açıya bölen yeni bir yol, [BC] yolunu D noktasında kesecektir.",
        "Two straight roads lead from village A to villages B and C: |AB| = {c} km, |AC| = {b} km. The straight road between B and C is {a} km long. A new road from A will bisect angle BAC and meet road [BC] at D.",
        "Vom Dorf A führen zwei gerade Straßen zu den Dörfern B und C: |AB| = {c} km, |AC| = {b} km. Die gerade Straße zwischen B und C ist {a} km lang. Eine neue Straße von A halbiert den Winkel BAC und trifft [BC] im Punkt D."),
      figure: (v, f) => { const D = [PB[0] + ((PC[0] - PB[0]) * v.p) / (v.p + v.q), 182]; return cizim(f, { A: PA, B: PB, C: PC, D }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"], ["A", "D", "dash"]], { A: [0, -8], B: [-10, 8], C: [10, 8], D: [0, 18] }, [[82, 100, f.n(v.c) + " km", "end"], [226, 100, f.n(v.b) + " km", "start"], [250, 204, "|BC| = " + f.n(v.a) + " km"]]); },
      parts: [
        say(2, "BD", ["|BD| kaç km'dir?", "How long is |BD| in km?", "Wie lang ist |BD| in km?"],
          ["Açıortay teoremi: |BD| / |DC| = |AB| / |AC| = {c} / {b}. |BD| = {a} · {c} / ({c} + {b}) = {BD}.", "Angle bisector theorem: |BD| / |DC| = |AB| / |AC| = {c} / {b}. |BD| = {a} · {c} / ({c} + {b}) = {BD}.", "Winkelhalbierendensatz: |BD| / |DC| = |AB| / |AC| = {c} / {b}. |BD| = {a} · {c} / ({c} + {b}) = {BD}."],
          { partial: [{ points: 1, text: L3("Oranı doğru kurar ama bölmeyi yanlış yapar.", "Sets up the ratio but divides wrongly.", "Stellt das Verhältnis auf, teilt aber falsch.") }] }),
        say(2, "DC", ["|DC| kaç km'dir?", "How long is |DC| in km?", "Wie lang ist |DC| in km?"],
          ["{a} − {BD} = {DC}.", "{a} − {BD} = {DC}.", "{a} − {BD} = {DC}."]),
        say(2, "p / q", ["ABD ve ADC üçgen biçimli bölgelerin alanları oranı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "What is the ratio of the areas of triangles ABD and ADC? Give a fraction in lowest terms.", "In welchem Verhältnis stehen die Flächen der Dreiecke ABD und ADC? Als gekürzter Bruch."],
          ["Yükseklikler ortak: alanlar oranı |BD| / |DC| = {BD}/{DC} = {=p/q:k}.", "The heights are equal: the ratio is |BD| / |DC| = {BD}/{DC} = {=p/q:k}.", "Gleiche Höhe: Verhältnis |BD| / |DC| = {BD}/{DC} = {=p/q:k}."], { kesir: true }),
        say(2, "S * p / (p + q)", ["ABC bölgesinin alanı {S} km² ise ABD bölgesinin alanı kaç km²'dir?", "If region ABC has area {S} km², what is the area of region ABD?", "Wenn ABC {S} km² groß ist, wie groß ist ABD?"],
          ["{S} · {BD} / {a} = {=S*p/(p+q)}.", "{S} · {BD} / {a} = {=S*p/(p+q)}.", "{S} · {BD} / {a} = {=S*p/(p+q)}."]),
        yazi(["D noktasının AB ve AC yollarına uzaklıklarının eşit olduğunu kullanarak |BD| / |DC| = |AB| / |AC| eşitliğini alanlarla açıklayınız.", "Using that D is equally far from roads AB and AC, explain |BD| / |DC| = |AB| / |AC| with areas.", "Erkläre mit den Flächen und dem gleichen Abstand von D zu AB und AC, warum |BD| / |DC| = |AB| / |AC| gilt."],
          ["Açıortay üzerindeki her nokta açının kollarına eşit uzaklıktadır; D'nin AB ve AC'ye uzaklığı aynı h olsun. O zaman A(ABD) = |AB| · h / 2 ve A(ADC) = |AC| · h / 2, yani alanlar oranı |AB| / |AC| olur. Aynı iki üçgen A'dan BC'ye inen ortak yüksekliğe de sahiptir; bu yüzden alanlar oranı |BD| / |DC| olur. İki oran eşit olduğundan |BD| / |DC| = |AB| / |AC| = {c} / {b}.", "Every point on an angle bisector is equally far from the arms; let D be at distance h from AB and AC. Then A(ABD) = |AB| · h / 2 and A(ADC) = |AC| · h / 2, so the area ratio is |AB| / |AC|. The same triangles share the height from A to BC, so the area ratio is also |BD| / |DC|. Hence |BD| / |DC| = |AB| / |AC| = {c} / {b}.", "Jeder Punkt der Winkelhalbierenden hat zu beiden Schenkeln den gleichen Abstand h. Dann ist A(ABD) = |AB| · h / 2 und A(ADC) = |AC| · h / 2, das Flächenverhältnis also |AB| / |AC|. Beide Dreiecke haben auch dieselbe Höhe von A auf BC, also ist das Verhältnis |BD| / |DC|. Daher |BD| / |DC| = |AB| / |AC| = {c} / {b}."],
          [["D'nin kollara eşit uzaklıkta olduğunu kullanır.", "Uses that D is equidistant from the arms.", "Nutzt den gleichen Abstand zu den Schenkeln."], ["Alanları iki farklı biçimde oranlar.", "Compares the areas in two ways.", "Vergleicht die Flächen auf zwei Arten."]]),
      ],
    },
    // --- 3) çubuklarla üçgen eşitsizliği ---
    {
      vars: { a: { min: 4, max: 12 }, d: { min: 2, max: 9 }, b: "a + d", ck: "floor((a + b - 1) / 2) - floor(d / 2)" },
      where: ["2 * a > b"],
      text: gir("Bir öğrenci maket için uzunlukları {a} cm ve {b} cm olan iki çubuk kullanıyor. Üçüncü çubuğun uzunluğu c, tam sayı santimetre olacak ve üç çubuk uç uca eklenerek bir üçgen oluşturulacaktır.",
        "For a model a student uses two rods {a} cm and {b} cm long. The third rod has a whole-number length c in cm, and the three rods are joined end to end to form a triangle.",
        "Für ein Modell nutzt jemand zwei Stäbe mit {a} cm und {b} cm Länge. Der dritte Stab hat eine ganzzahlige Länge c in cm; die drei Stäbe sollen ein Dreieck bilden."),
      figure: (v, f) => { const s = f.svg(320, 140), u = 260 / (2 * v.b); [[v.a, f.n(v.a) + " cm"], [v.b, f.n(v.b) + " cm"], [0, "c = ?"]].forEach(([l, t], i) => { const w = l ? l * u * 1.6 : 120; s.add(f.rect(30, 20 + 38 * i, w, 14, i === 2 ? "obj" : "liq"), f.rect(30, 20 + 38 * i, w, 14, "ln"), f.text(40 + w, 32 + 38 * i, t, { size: 12, a: "start", cls: "b" })); }); return s; },
      parts: [
        say(2, "2 * a - 1", ["c kaç farklı değer alabilir?", "How many values can c take?", "Wie viele Werte kann c annehmen?"],
          ["Üçgen eşitsizliği: {b} − {a} &lt; c &lt; {b} + {a}, yani {=d+1} ≤ c ≤ {=a+b-1}: {=2*a-1} değer.", "Triangle inequality: {b} − {a} &lt; c &lt; {b} + {a}, so {=d+1} ≤ c ≤ {=a+b-1}: {=2*a-1} values.", "Dreiecksungleichung: {b} − {a} &lt; c &lt; {b} + {a}, also {=d+1} ≤ c ≤ {=a+b-1}: {=2*a-1} Werte."],
          { partial: [{ points: 1, text: L3("Eşitsizliğin bir yanını doğru kurar.", "Sets up one side of the inequality.", "Stellt eine Seite der Ungleichung auf.") }] }),
        say(2, "2 * b + 1", ["Oluşan üçgenin çevresi en az kaç cm olabilir?", "What is the smallest possible perimeter of the triangle in cm?", "Wie klein kann der Umfang des Dreiecks höchstens sein (cm)?"],
          ["c en az {=d+1}: {a} + {b} + {=d+1} = {=2*b+1}.", "c is at least {=d+1}: {a} + {b} + {=d+1} = {=2*b+1}.", "c ist mindestens {=d+1}: {a} + {b} + {=d+1} = {=2*b+1}."]),
        say(2, "a + b - 1", ["c en çok kaç cm olabilir?", "What is the largest possible c in cm?", "Wie groß kann c höchstens sein (cm)?"],
          ["c &lt; {=a+b} ve c tam sayı: en çok {=a+b-1}.", "c &lt; {=a+b} and c is an integer: at most {=a+b-1}.", "c &lt; {=a+b}, c ganzzahlig: höchstens {=a+b-1}."]),
        say(2, "ck", ["c'nin çift sayı olduğu kaç farklı üçgen kurulabilir?", "For how many triangles is c an even number?", "Bei wie vielen Dreiecken ist c gerade?"],
          ["{=d+1} ile {=a+b-1} arasındaki çift sayılar sayılınca {ck} bulunur.", "Counting the even numbers from {=d+1} to {=a+b-1} gives {ck}.", "Gerade Zahlen von {=d+1} bis {=a+b-1}: {ck}."]),
        yazi(["c = {=a+b} cm seçilirse üç çubukla neden üçgen kurulamaz? Çubukların durumunu anlatarak açıklayınız.", "Why can no triangle be made if c = {=a+b} cm? Explain by describing how the rods lie.", "Warum entsteht mit c = {=a+b} cm kein Dreieck? Beschreibe die Lage der Stäbe."],
          ["c = {a} + {b} olursa {a} cm ve {b} cm'lik çubuklar uç uca eklenince tam c uzunluğunu kaplar; üç çubuk aynı doğru üzerinde yatar ve üçüncü köşe oluşmaz. Üçgen için iki kenarın toplamı üçüncü kenardan kesin olarak büyük olmalıdır; bu yüzden c &lt; {=a+b} gerekir.", "If c = {a} + {b}, the {a} cm and {b} cm rods laid end to end cover exactly c; all three lie on one line and no third corner appears. For a triangle the sum of any two sides must be strictly greater than the third, so c &lt; {=a+b} is needed.", "Ist c = {a} + {b}, decken die Stäbe {a} cm und {b} cm aneinandergelegt genau c ab; alle drei liegen auf einer Geraden, es entsteht keine dritte Ecke. Im Dreieck muss die Summe zweier Seiten echt größer als die dritte sein, also c &lt; {=a+b}."],
          [["Çubukların doğrusal olduğunu belirtir.", "States that the rods lie on a line.", "Nennt die Lage auf einer Geraden."], ["Kesin eşitsizlik gerektiğini açıklar.", "Explains that a strict inequality is needed.", "Erklärt die echte Ungleichung."]]),
      ],
    },
    // --- 4) paralel yollar arasında eş alanlı parseller ---
    {
      vars: { h: { min: 20, max: 60 }, c: { values: [30, 40, 50, 60, 80] }, e: { values: [10, 15, 20, 25] }, d: { values: [24, 36, 45, 48] } },
      where: ["e < c"],
      text: gir("Birbirine paralel iki düz yol arasındaki uzaklık {h} m'dir. Alttaki yol üzerinde |AB| = {c} m'lik bir kenar alınıyor ve tepesi üstteki yol üzerinde olan üçgen biçimli parseller çiziliyor. Şekilde C₁, C₂ ve C₃ üstteki yol üzerindedir.",
        "Two straight parallel roads are {h} m apart. A side |AB| = {c} m is taken on the lower road, and triangular plots with their apex on the upper road are drawn. C₁, C₂ and C₃ lie on the upper road.",
        "Zwei gerade parallele Straßen sind {h} m voneinander entfernt. Auf der unteren wird eine Seite |AB| = {c} m gewählt; dreieckige Grundstücke haben ihre Spitze auf der oberen Straße. C₁, C₂ und C₃ liegen auf der oberen Straße."),
      figure: (v, f) => { const s = f.svg(320, 160), A = [80, 130], B = [170, 130], C = [[30, 40], [140, 40], [240, 40]]; s.add(f.line(10, 40, 256, 40, "ln thick"), f.line(10, 130, 256, 130, "ln thick")); C.forEach((P, i) => s.add(f.poly([A, B, P], i === 1 ? "liq" : "obj"), f.poly([A, B, P], "ln"), f.text(P[0], P[1] - 8, "C" + ["₁", "₂", "₃"][i], { size: 12, cls: "b" }))); s.add(f.text(A[0], 148, "A", { size: 12, cls: "b" }), f.text(B[0], 148, "B", { size: 12, cls: "b" }), f.dimV(272, 40, 130, f.n(v.h) + " m")); return s; },
      parts: [
        say(2, "c * h / 2", ["ABC₁ parselinin alanı kaç m²'dir?", "What is the area of plot ABC₁ in m²?", "Wie groß ist das Grundstück ABC₁ in m²?"],
          ["Taban {c} m, yükseklik yollar arası uzaklık {h} m: {c} · {h} / 2 = {=c*h/2}.", "Base {c} m, height the distance between the roads {h} m: {c} · {h} / 2 = {=c*h/2}.", "Grundseite {c} m, Höhe der Straßenabstand {h} m: {c} · {h} / 2 = {=c*h/2}."]),
        say(2, "e * h / 2", ["[AB] üzerinde |AE| = {e} m olacak biçimde E noktası alınıyor. AEC₂ parselinin alanı kaç m²'dir?", "E is taken on [AB] with |AE| = {e} m. What is the area of plot AEC₂ in m²?", "E liegt auf [AB] mit |AE| = {e} m. Wie groß ist das Grundstück AEC₂ in m²?"],
          ["Yükseklik yine {h} m: {e} · {h} / 2 = {=e*h/2}.", "The height is again {h} m: {e} · {h} / 2 = {=e*h/2}.", "Die Höhe ist wieder {h} m: {e} · {h} / 2 = {=e*h/2}."]),
        say(2, "e / c", ["AEC₂ parselinin alanı ABC₃ parselinin alanının kaçta kaçıdır? Sadeleştirilmiş kesir olarak yazınız.", "What fraction of the area of plot ABC₃ is the area of AEC₂? Give it in lowest terms.", "Welcher Bruchteil der Fläche von ABC₃ ist die Fläche von AEC₂? Gekürzt angeben."],
          ["Yükseklikler eşit; oran tabanların oranıdır: {e} / {c} = {=e/c:k}.", "The heights are equal; the ratio equals the ratio of the bases: {e} / {c} = {=e/c:k}.", "Gleiche Höhen; das Verhältnis ist das der Grundseiten: {e} / {c} = {=e/c:k}."], { kesir: true, partial: [{ points: 1, text: L3("Tepe noktalarının farklı olmasını sorun sanır.", "Thinks the different apexes matter.", "Hält die verschiedenen Spitzen für wichtig.") }] }),
        say(2, "d * h / 2", ["Bir kenarı üstteki yol üzerinde ve {d} m uzunluğunda olan, tepesi A olan üçgenin alanı kaç m²'dir?", "A triangle has a side of {d} m on the upper road and its apex at A. What is its area in m²?", "Ein Dreieck hat eine Seite von {d} m auf der oberen Straße und die Spitze A. Wie groß ist es in m²?"],
          ["Yükseklik yine yollar arası uzaklık: {d} · {h} / 2 = {=d*h/2}.", "The height is again the distance between the roads: {d} · {h} / 2 = {=d*h/2}.", "Die Höhe ist wieder der Straßenabstand: {d} · {h} / 2 = {=d*h/2}."]),
        yazi(["ABC₁, ABC₂ ve ABC₃ parsellerinin biçimleri çok farklı göründüğü hâlde alanlarının neden eşit olduğunu açıklayınız.", "Explain why plots ABC₁, ABC₂ and ABC₃ have equal areas although they look very different.", "Erkläre, warum ABC₁, ABC₂ und ABC₃ trotz unterschiedlicher Form gleich groß sind."],
          ["Üçgenin alanı taban · yükseklik / 2'dir. Üç parselin tabanı aynı [AB] kenarıdır. Tepe noktaları alttaki yola paralel olan üstteki yolda olduğundan her tepenin AB doğrusuna uzaklığı yollar arası uzaklığa, yani {h} m'ye eşittir. Taban ve yükseklik aynı olduğundan alanlar da aynıdır: {=c*h/2} m².", "A triangle's area is base · height / 2. All three plots have the same base [AB]. Their apexes lie on the upper road, parallel to the lower one, so each apex is {h} m from line AB. Same base and same height give the same area: {=c*h/2} m².", "Die Dreiecksfläche ist Grundseite · Höhe / 2. Alle drei haben die Grundseite [AB]. Die Spitzen liegen auf der parallelen oberen Straße, also je {h} m von AB entfernt. Gleiche Grundseite und Höhe ergeben gleiche Fläche: {=c*h/2} m²."],
          [["Tabanların aynı olduğunu belirtir.", "States that the bases are the same.", "Nennt die gleiche Grundseite."], ["Paralellik nedeniyle yüksekliklerin eşit olduğunu açıklar.", "Explains equal heights from the parallel roads.", "Erklärt gleiche Höhen durch Parallelität."]]),
      ],
    },
    // --- 5) açılarla kenar sıralaması ---
    {
      vars: { al: { values: [40, 44, 50, 56, 60, 64, 70, 76, 80] }, be: { values: [30, 36, 40, 46, 50, 54, 64, 70] }, ga: "180 - al - be" },
      where: ["ga > 20", "ga != al", "ga != be", "al != be"],
      text: gir("Bir kamp alanında üç kazık üçgen biçiminde çakılıp iplerle birleştiriliyor. Kazıklar A, B ve C noktalarıdır. Ölçümlere göre A köşesindeki açı {al}°, B köşesindeki açı {be}°'dir.",
        "On a campsite three pegs are driven in as a triangle and joined with ropes. The pegs are A, B and C. The angle at A measures {al}° and the angle at B {be}°.",
        "Auf einem Zeltplatz werden drei Heringe als Dreieck eingeschlagen und mit Seilen verbunden. Die Heringe sind A, B und C. Der Winkel bei A misst {al}°, der bei B {be}°."),
      figure: (v, f) => cizim(f, { A: PA, B: PB, C: PC }, ["A", "B", "C"], [["A", "B"], ["B", "C"], ["C", "A"]], { A: [0, -8], B: [-10, 8], C: [10, 8] }, [[150, 60, f.n(v.al) + "°"], [70, 172, f.n(v.be) + "°"], [248, 172, "?"]]),
      parts: [
        say(2, "ga", ["C köşesindeki açı kaç derecedir?", "What is the angle at C in degrees?", "Wie groß ist der Winkel bei C?"],
          ["180° − {al}° − {be}° = {ga}°.", "180° − {al}° − {be}° = {ga}°.", "180° − {al}° − {be}° = {ga}°."]),
        say(2, "max(al, max(be, ga))", ["En uzun ipin karşısındaki açı kaç derecedir?", "What is the angle opposite the longest rope, in degrees?", "Wie groß ist der Winkel gegenüber dem längsten Seil?"],
          ["Üçgende en uzun kenar en büyük açının karşısındadır: açılar {al}°, {be}°, {ga}°; en büyüğü {=max(al,max(be,ga))}°.", "The longest side lies opposite the largest angle: the angles are {al}°, {be}°, {ga}°; the largest is {=max(al,max(be,ga))}°.", "Die längste Seite liegt dem größten Winkel gegenüber: {al}°, {be}°, {ga}°; der größte ist {=max(al,max(be,ga))}°."],
          { partial: [{ points: 1, text: L3("C açısını doğru bulur ama karşılaştırmayı yanlış yapar.", "Finds angle C but compares wrongly.", "Findet C, vergleicht aber falsch.") }] }),
        say(2, "180 - al", ["A köşesindeki dış açı kaç derecedir?", "What is the exterior angle at A, in degrees?", "Wie groß ist der Außenwinkel bei A?"],
          ["180° − {al}° = {=180-al}° (bu değer {be}° + {ga}° toplamına eşittir).", "180° − {al}° = {=180-al}° (equal to {be}° + {ga}°).", "180° − {al}° = {=180-al}° (gleich {be}° + {ga}°)."]),
        say(2, "90 + al / 2", ["B ve C açılarının açıortayları I noktasında kesişiyor. BIC açısı kaç derecedir?", "The bisectors of angles B and C meet at I. What is angle BIC in degrees?", "Die Winkelhalbierenden von B und C schneiden sich in I. Wie groß ist der Winkel BIC?"],
          ["BIC = 180° − ({be}° + {ga}°) / 2 = 180° − {=(be+ga)/2}° = {=90+al/2}°.", "BIC = 180° − ({be}° + {ga}°) / 2 = 180° − {=(be+ga)/2}° = {=90+al/2}°.", "BIC = 180° − ({be}° + {ga}°) / 2 = 180° − {=(be+ga)/2}° = {=90+al/2}°."]),
        yazi(["İplerin uzunluklarını en kısadan en uzuna sıralayınız ve sıralamayı açı-kenar bağıntısıyla gerekçelendiriniz.", "Order the ropes from shortest to longest and justify the order with the angle–side relation.", "Ordne die Seile von kurz nach lang und begründe mit der Winkel-Seiten-Beziehung."],
          ["Bir üçgende büyük açının karşısında büyük kenar bulunur. Açılar A: {al}°, B: {be}°, C: {ga}° olduğundan kenarlar karşı açıların sırasıyla aynı sırada dizilir: |BC| A'nın, |AC| B'nin, |AB| C'nin karşısındadır. En küçük açının karşısındaki ip en kısa, en büyük açının karşısındaki ip en uzundur.", "In a triangle the larger angle is opposite the longer side. With A: {al}°, B: {be}°, C: {ga}°, the sides are ordered like their opposite angles: |BC| is opposite A, |AC| opposite B, |AB| opposite C. The rope opposite the smallest angle is shortest, the one opposite the largest angle longest.", "Im Dreieck liegt dem größeren Winkel die längere Seite gegenüber. Mit A: {al}°, B: {be}°, C: {ga}° sind die Seiten wie ihre Gegenwinkel geordnet: |BC| gegenüber A, |AC| gegenüber B, |AB| gegenüber C. Das Seil gegenüber dem kleinsten Winkel ist am kürzesten, gegenüber dem größten am längsten."],
          [["Her kenarın karşısındaki açıyı doğru eşler.", "Matches each side with its opposite angle.", "Ordnet jeder Seite den Gegenwinkel zu."], ["Sıralamayı doğru yazar ve bağıntıyla gerekçelendirir.", "Writes the correct order with the relation as reason.", "Schreibt die Reihenfolge mit Begründung."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-ucgen-karar", topic: "mat-geometri", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
