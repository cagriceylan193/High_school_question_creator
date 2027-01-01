// MATEMATİK · 9. sınıf, katı cisimler (açık uçlu, #306): kutu açınımında karton, havuzu doldurma, boya rulosu
// silindiri, birim küplerden merdiven ve beton rampa prizması. Her kurgunun kendi bağlamı ve şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-kati-acik.js birim küpleri sayarak ve adım adım hesaplayarak bağımsız çözer.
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
    // --- 1) kutu açınımında karton ---
    {
      vars: { a: { min: 6, max: 14 }, b: { min: 4, max: 10 }, h: { min: 5, max: 15 }, A: "2 * (a * b + a * h + b * h)", V: "a * b * h", K: "(2 * a + 2 * b) * (h + 2 * b)" },
      where: ["a != b", "a != h", "b != h"],
      text: gir("Bir hediye kutusu, boyutları {a} cm, {b} cm ve {h} cm olan kapaklı bir dikdörtgenler prizmasıdır. Kutu, şekildeki açınım dikdörtgen bir karton levhadan kesilerek yapılıyor: yan yüzler yan yana, taban ve kapak ise {a} cm'lik yüzün altında ve üstündedir.",
        "A gift box is a closed rectangular prism measuring {a} cm, {b} cm and {h} cm. It is made by cutting the net shown from a rectangular card: the side faces in a row, the base and lid below and above a {a} cm face.",
        "Eine Geschenkschachtel ist ein geschlossener Quader mit {a} cm, {b} cm und {h} cm. Sie wird aus dem gezeigten Netz aus einem rechteckigen Karton geschnitten: Seitenflächen nebeneinander, Boden und Deckel unter und über einer {a}-cm-Fläche."),
      figure: (v, f) => { const W = 2 * v.a + 2 * v.b, H = v.h + 2 * v.b, k = Math.min(280 / W, 170 / H), s = f.svg(320, H * k + 30), x0 = 20, y0 = 10, R = (x, y, w, h, c) => s.add(f.rect(x0 + x * k, y0 + y * k, w * k, h * k, c), f.rect(x0 + x * k, y0 + y * k, w * k, h * k, "ln")); s.add(f.rect(x0, y0, W * k, H * k, "dash")); [[0, v.a], [v.a, v.b], [v.a + v.b, v.a], [2 * v.a + v.b, v.b]].forEach(([x, w]) => R(x, v.b, w, v.h, "liq")); R(0, 0, v.a, v.b, "liq2"); R(0, v.b + v.h, v.a, v.b, "liq2"); s.add(f.text(x0 + (v.a / 2) * k, y0 + (v.b + v.h / 2) * k + 4, f.n(v.a) + " × " + f.n(v.h), { size: 10, halo: true })); return s; },
      parts: [
        say(2, "A", ["Kutunun yüzey alanı kaç cm²'dir?", "What is the surface area of the box in cm²?", "Wie groß ist die Oberfläche der Schachtel in cm²?"],
          ["2 · ({a} · {b} + {a} · {h} + {b} · {h}) = 2 · {=a*b+a*h+b*h} = {A}.", "2 · ({a} · {b} + {a} · {h} + {b} · {h}) = 2 · {=a*b+a*h+b*h} = {A}.", "2 · ({a} · {b} + {a} · {h} + {b} · {h}) = 2 · {=a*b+a*h+b*h} = {A}."],
          { partial: [{ points: 1, text: L3("Yüzlerden birini eksik sayar.", "Misses one of the faces.", "Vergisst eine Fläche.") }] }),
        say(2, "V", ["Kutunun hacmi kaç cm³'tür?", "What is the volume of the box in cm³?", "Wie groß ist das Volumen in cm³?"],
          ["{a} · {b} · {h} = {V}.", "{a} · {b} · {h} = {V}.", "{a} · {b} · {h} = {V}."]),
        say(2, "K", ["Açınımın sığdığı en küçük dikdörtgen karton levhanın alanı kaç cm²'dir?", "What is the area of the smallest rectangular card that holds the net, in cm²?", "Wie groß ist der kleinste rechteckige Karton für das Netz (cm²)?"],
          ["Genişlik 2 · {a} + 2 · {b} = {=2*a+2*b}, yükseklik {h} + 2 · {b} = {=h+2*b}; alan {K}.", "Width 2 · {a} + 2 · {b} = {=2*a+2*b}, height {h} + 2 · {b} = {=h+2*b}; area {K}.", "Breite 2 · {a} + 2 · {b} = {=2*a+2*b}, Höhe {h} + 2 · {b} = {=h+2*b}; Fläche {K}."]),
        say(2, "K - A", ["Bu levhadan açınım kesildikten sonra kaç cm² karton artar?", "How many cm² of card are left over after cutting out the net?", "Wie viele cm² Karton bleiben nach dem Ausschneiden übrig?"],
          ["{K} − {A} = {=K-A}.", "{K} − {A} = {=K-A}.", "{K} − {A} = {=K-A}."]),
        yazi(["Kutunun yüksekliği iki katına çıkarılırsa hacim ve yüzey alanı da iki katına çıkar mı? Açıklayınız.", "If the box's height is doubled, do the volume and surface area double as well? Explain.", "Verdoppeln sich Volumen und Oberfläche, wenn die Höhe verdoppelt wird? Erkläre."],
          ["Hacim {a} · {b} · {h} çarpımıdır; yalnız bir çarpan iki katına çıktığı için hacim de iki katına çıkar: {=2*V} cm³. Yüzey alanında ise taban ve kapak ({=2*a*b} cm²) yükseklikten bağımsızdır; yalnız yan yüzler iki katına çıkar. Yeni alan {=2*a*b+4*(a*h+b*h)} cm² olur, bu {=2*A} cm²'den küçüktür.", "The volume is the product {a} · {b} · {h}; only one factor doubles, so the volume doubles: {=2*V} cm³. In the surface area the base and lid ({=2*a*b} cm²) do not depend on the height; only the sides double. The new area is {=2*a*b+4*(a*h+b*h)} cm², less than {=2*A} cm².", "Das Volumen ist {a} · {b} · {h}; ein Faktor verdoppelt sich, also das Volumen auch: {=2*V} cm³. Boden und Deckel ({=2*a*b} cm²) hängen nicht von der Höhe ab; nur die Seiten verdoppeln sich. Neue Oberfläche {=2*a*b+4*(a*h+b*h)} cm², weniger als {=2*A} cm²."],
          [["Hacmin iki katına çıktığını gerekçelendirir.", "Justifies that the volume doubles.", "Begründet die Volumenverdopplung."], ["Yüzey alanının iki katına çıkmadığını gösterir.", "Shows the surface area does not double.", "Zeigt, dass die Oberfläche sich nicht verdoppelt."]]),
      ],
    },
    // --- 2) havuzu doldurma ---
    {
      vars: { a: { values: [8, 10, 12, 15] }, b: { values: [4, 5, 6] }, d: { values: [1.2, 1.5, 2] }, q: { values: [400, 500, 600, 800, 1000] }, t: { min: 30, max: 120 }, V: "a * b * d", dk: "1000 * V / q", hs: "q * t / (10 * a * b)" },
      where: ["dk == round(dk)", "hs == round(hs)", "hs < 100 * d"],
      text: gir("Dikdörtgenler prizması biçimli bir yüzme havuzunun iç ölçüleri {a} m, {b} m ve derinliği {d} m'dir. Havuz boşken bir pompa dakikada {q} litre su basarak havuzu dolduruyor (1 m³ = 1000 L).",
        "A swimming pool shaped like a rectangular prism measures {a} m by {b} m inside and is {d} m deep. Starting empty, a pump fills it at {q} litres per minute (1 m³ = 1000 L).",
        "Ein quaderförmiges Schwimmbecken ist innen {a} m mal {b} m groß und {d} m tief. Eine Pumpe füllt das leere Becken mit {q} Litern pro Minute (1 m³ = 1000 L)."),
      figure: (v, f) => { const s = f.svg(320, 160), W = 200, H = 60, dx = 60, dy = 40, x0 = 30, y0 = 130; s.add(f.poly([[x0, y0 - H], [x0 + dx, y0 - H - dy], [x0 + dx + W, y0 - H - dy], [x0 + W, y0 - H]], "liq2"), f.poly([[x0, y0], [x0 + W, y0], [x0 + W, y0 - H], [x0, y0 - H]], "liq"), f.poly([[x0 + W, y0], [x0 + W + dx, y0 - dy], [x0 + W + dx, y0 - dy - H], [x0 + W, y0 - H]], "liq"), f.poly([[x0, y0], [x0 + W, y0], [x0 + W, y0 - H], [x0, y0 - H]], "ln"), f.poly([[x0 + W, y0], [x0 + W + dx, y0 - dy], [x0 + W + dx, y0 - dy - H], [x0 + W, y0 - H]], "ln"), f.poly([[x0, y0 - H], [x0 + dx, y0 - H - dy], [x0 + dx + W, y0 - H - dy], [x0 + W, y0 - H]], "ln"), f.text(x0 + W / 2, y0 + 18, f.n(v.a) + " m", { size: 11 }), f.text(x0 + W + dx / 2 + 8, y0 - dy / 2 + 12, f.n(v.b) + " m", { size: 11, a: "start" }), f.text(x0 - 6, y0 - H / 2 + 4, f.n(v.d) + " m", { size: 11, a: "end" })); return s; },
      parts: [
        say(2, "V", ["Havuzun hacmi kaç m³'tür?", "What is the pool's volume in m³?", "Wie groß ist das Volumen in m³?"],
          ["{a} · {b} · {d} = {V}.", "{a} · {b} · {d} = {V}.", "{a} · {b} · {d} = {V}."]),
        say(2, "dk", ["Havuz kaç dakikada tamamen dolar?", "How many minutes does it take to fill the pool?", "Nach wie vielen Minuten ist das Becken voll?"],
          ["{V} m³ = {=1000*V} L; {=1000*V} / {q} = {dk} dakika.", "{V} m³ = {=1000*V} L; {=1000*V} / {q} = {dk} minutes.", "{V} m³ = {=1000*V} L; {=1000*V} / {q} = {dk} Minuten."],
          { partial: [{ points: 1, text: L3("m³'ü litreye çevirmeyi unutur.", "Forgets to convert m³ to litres.", "Vergisst die Umrechnung in Liter.") }] }),
        say(2, "hs", ["Pompa çalışmaya başladıktan {t} dakika sonra su yüksekliği kaç cm olur?", "How high is the water, in cm, {t} minutes after the pump starts?", "Wie hoch steht das Wasser {t} Minuten nach dem Start (cm)?"],
          ["{=q*t} L = {=q*t/1000} m³; yükseklik {=q*t/1000} / ({a} · {b}) m = {hs} cm.", "{=q*t} L = {=q*t/1000} m³; height {=q*t/1000} / ({a} · {b}) m = {hs} cm.", "{=q*t} L = {=q*t/1000} m³; Höhe {=q*t/1000} / ({a} · {b}) m = {hs} cm."]),
        say(2, "2 * (a + b) * d + a * b", ["Havuzun iç yüzeyi (dört duvar ve taban) fayansla kaplanacaktır. Kaç m² fayans gerekir?", "The inside (four walls and the floor) is to be tiled. How many m² of tiles are needed?", "Die Innenfläche (vier Wände und Boden) wird gefliest. Wie viele m² Fliesen braucht man?"],
          ["Duvarlar 2 · ({a} + {b}) · {d} = {=2*(a+b)*d}; taban {=a*b}; toplam {=2*(a+b)*d+a*b}.", "Walls 2 · ({a} + {b}) · {d} = {=2*(a+b)*d}; floor {=a*b}; total {=2*(a+b)*d+a*b}.", "Wände 2 · ({a} + {b}) · {d} = {=2*(a+b)*d}; Boden {=a*b}; zusammen {=2*(a+b)*d+a*b}."]),
        yazi(["Su yüksekliğinin zamanla düzgün (her dakika aynı miktar) artmasının nedenini havuzun biçimiyle açıklayınız. Havuz aşağı doğru daralan bir biçimde olsaydı ne değişirdi?", "Explain with the pool's shape why the water level rises evenly (the same amount each minute). What would change if the pool narrowed towards the bottom?", "Erkläre mit der Beckenform, warum der Wasserstand gleichmäßig steigt. Was änderte sich bei einem nach unten schmaler werdenden Becken?"],
          ["Havuzun her yükseklikteki kesiti aynı {a} m × {b} m dikdörtgenidir. Her dakika aynı {q} L su geldiği için yükseklik her dakika aynı miktar, {=q/(10*a*b)} cm artar. Havuz aşağı doğru daralsaydı altta kesit küçük olurdu; aynı su altta yüksekliği daha hızlı, üstte daha yavaş artırırdı.", "Every horizontal cross-section is the same {a} m × {b} m rectangle. As {q} L arrive each minute, the level rises by the same {=q/(10*a*b)} cm every minute. If the pool narrowed downwards, the bottom cross-sections would be smaller, so the level would rise faster at first and slower later.", "Jeder waagerechte Querschnitt ist dasselbe Rechteck {a} m × {b} m. Da jede Minute {q} L kommen, steigt der Pegel jede Minute um {=q/(10*a*b)} cm. Wäre das Becken unten schmaler, stiege der Pegel zuerst schneller und oben langsamer."],
          [["Kesitin sabit olduğunu belirtir.", "States that the cross-section is constant.", "Nennt den konstanten Querschnitt."], ["Daralan biçimde artış hızının değişeceğini açıklar.", "Explains the changing rate for a narrowing shape.", "Erklärt die veränderte Geschwindigkeit."]]),
      ],
    },
    // --- 3) boya rulosu silindiri ---
    {
      vars: { r: { values: [2, 2.5, 3, 4] }, L: { values: [20, 25, 30] }, W: { values: [3, 4, 5, 6] }, H: { values: [2.5, 3] }, tur1: "2 * 3 * r * L", tur: "ceil(W * H * 10000 / tur1)" },
      where: ["tur1 == round(tur1)"],
      text: gir("Bir boya rulosunun silindir biçimindeki başlığının yarıçapı {r} cm, uzunluğu {L} cm'dir. Rulo duvarda kaymadan yuvarlandığında, yanal yüzeyi duvara boya sürer (π yerine 3 alınız).",
        "The cylindrical head of a paint roller has radius {r} cm and length {L} cm. When it rolls on the wall without slipping, its curved surface paints the wall (use 3 for π).",
        "Die zylindrische Walze einer Farbrolle hat den Radius {r} cm und die Länge {L} cm. Rollt sie ohne zu rutschen, färbt ihre Mantelfläche die Wand (π = 3)."),
      figure: (v, f) => { const s = f.svg(320, 140), E = (cx, cls) => f.path("M" + cx + " 26 A16 34 0 1 0 " + cx + " 94 A16 34 0 1 0 " + cx + " 26 Z", cls); s.add(f.rect(70, 26, 150, 68, "liq"), E(220, "liq"), E(220, "ln"), f.line(70, 26, 220, 26, "ln"), f.line(70, 94, 220, 94, "ln"), E(70, "liq2"), E(70, "ln"), f.line(70, 60, 86, 60, "ln"), f.line(236, 60, 290, 112, "ln"), f.line(237, 61, 291, 113, "ln"), f.circle(292, 114, 5, "obj"), f.dimH(70, 220, 118, f.n(v.L) + " cm"), f.text(70, 16, "r = " + f.n(v.r) + " cm", { size: 11 })); return s; },
      parts: [
        say(2, "tur1", ["Rulo bir tam tur döndüğünde kaç cm² alanı boyar?", "What area, in cm², does the roller paint in one full turn?", "Welche Fläche (cm²) färbt die Rolle bei einer Umdrehung?"],
          ["Yanal alan 2πrL = 2 · 3 · {r} · {L} = {tur1}.", "Curved area 2πrL = 2 · 3 · {r} · {L} = {tur1}.", "Mantel 2πrL = 2 · 3 · {r} · {L} = {tur1}."],
          { partial: [{ points: 1, text: L3("Taban alanlarını da ekler.", "Also adds the end faces.", "Addiert auch die Grundflächen.") }] }),
        say(2, "2 * 3 * r", ["Rulo bir tam turda duvarda kaç cm yol alır?", "How far, in cm, does the roller travel on the wall in one turn?", "Wie weit (cm) rollt sie pro Umdrehung?"],
          ["Çevre 2πr = 2 · 3 · {r} = {=6*r}.", "Circumference 2πr = 2 · 3 · {r} = {=6*r}.", "Umfang 2πr = 2 · 3 · {r} = {=6*r}."]),
        say(2, "tur", ["{W} m × {H} m boyutundaki duvarı bir kat boyamak için rulo en az kaç tam tur dönmelidir?", "At least how many full turns are needed to give a {W} m × {H} m wall one coat?", "Wie viele volle Umdrehungen braucht man mindestens für eine {W} m × {H} m große Wand?"],
          ["Duvar {=W*H*10000} cm²; {=W*H*10000} / {tur1} yukarı yuvarlanınca {tur}.", "The wall is {=W*H*10000} cm²; {=W*H*10000} / {tur1} rounded up gives {tur}.", "Die Wand hat {=W*H*10000} cm²; {=W*H*10000} / {tur1} aufgerundet: {tur}."]),
        say(2, "2 * tur1", ["Rulonun yarıçapı aynı kalıp uzunluğu iki katına çıkarılırsa bir turda boyanan alan kaç cm² olur?", "If the radius stays and the length doubles, what area is painted per turn, in cm²?", "Gleicher Radius, doppelte Länge: Welche Fläche wird pro Umdrehung gefärbt (cm²)?"],
          ["2 · 3 · {r} · {=2*L} = {=2*tur1}.", "2 · 3 · {r} · {=2*L} = {=2*tur1}.", "2 · 3 · {r} · {=2*L} = {=2*tur1}."]),
        yazi(["Rulonun bir turda boyadığı alanın neden silindirin yanal alanına eşit olduğunu açıklayınız. Silindirin yanal yüzeyi açıldığında nasıl bir şekil oluşur?", "Explain why the area painted in one turn equals the curved area of the cylinder. What shape does the curved surface form when unrolled?", "Erkläre, warum die pro Umdrehung gefärbte Fläche gleich der Mantelfläche ist. Welche Form hat der abgerollte Mantel?"],
          ["Rulo kaymadan bir tur dönünce yanal yüzeyinin her noktası duvara bir kez değer. Yanal yüzey açıldığında kenarları {L} cm ve 2πr = {=6*r} cm olan bir dikdörtgen olur. Duvarda boyanan şerit de bu dikdörtgendir; bu yüzden alan {tur1} cm²'dir.", "Rolling once without slipping, every point of the curved surface touches the wall once. Unrolled, the curved surface is a rectangle with sides {L} cm and 2πr = {=6*r} cm. The painted strip is that rectangle, so its area is {tur1} cm².", "Bei einer Umdrehung ohne Rutschen berührt jeder Punkt des Mantels die Wand einmal. Abgerollt ist der Mantel ein Rechteck mit {L} cm und 2πr = {=6*r} cm. Der gefärbte Streifen ist dieses Rechteck: {tur1} cm²."],
          [["Yanal yüzeyin bir kez değdiğini belirtir.", "States that the surface touches once.", "Nennt die einmalige Berührung."], ["Açınımın dikdörtgen olduğunu ve kenarlarını yazar.", "States the net is a rectangle with its sides.", "Nennt das Rechteck mit Seiten."]]),
      ],
    },
    // --- 4) birim küplerden merdiven ---
    {
      vars: { n: { min: 3, max: 7 }, w: { min: 2, max: 5 }, V: "w * n * (n + 1) / 2", A: "n * (n + 1) + 4 * n * w" },
      where: [],
      text: gir("Kenarı 1 m olan küp biçimli beton bloklarla {n} basamaklı bir merdiven yapılıyor. En alttaki sırada {n}, bir üstte {=n-1}, …, en üstte 1 blok vardır ve merdivenin genişliği {w} blok (metre) boyunca aynıdır. Merdiven yere oturmaktadır.",
        "A staircase with {n} steps is built from concrete cubes with 1 m edges. The bottom row has {n} blocks, the next {=n-1}, …, the top 1, and the staircase is {w} blocks (metres) wide throughout. It stands on the ground.",
        "Aus Betonwürfeln mit 1 m Kante wird eine Treppe mit {n} Stufen gebaut: unten {n} Blöcke, darüber {=n-1}, …, oben 1; die Treppe ist durchgehend {w} Blöcke (Meter) breit und steht auf dem Boden."),
      figure: (v, f) => { const u = Math.min(150 / v.n, 24), s = f.svg(320, v.n * u + 40), x0 = 40, y0 = v.n * u + 20, dx = 0.5 * u * Math.min(v.w, 3), dy = 0.35 * u * Math.min(v.w, 3); for (let i = 0; i < v.n; i++) for (let j = 0; j <= i; j++) { const x = x0 + (v.n - 1 - i + j) * u, y = y0 - (v.n - i) * u; s.add(f.rect(x, y, u, u, "liq"), f.rect(x, y, u, u, "ln")); } s.add(f.text(x0 + v.n * u + dx + 20, y0 - 4, L(f, "genişlik ", "width ", "Breite ") + f.n(v.w) + " m", { size: 11, a: "start" })); return s; },
      parts: [
        say(2, "V", ["Merdivende kaç blok vardır (hacim kaç m³'tür)?", "How many blocks are in the staircase (what is its volume in m³)?", "Wie viele Blöcke hat die Treppe (Volumen in m³)?"],
          ["Bir kesitte 1 + 2 + … + {n} = {=n*(n+1)/2} blok; genişlik {w}: {=n*(n+1)/2} · {w} = {V}.", "One cross-section has 1 + 2 + … + {n} = {=n*(n+1)/2} blocks; width {w}: {=n*(n+1)/2} · {w} = {V}.", "Ein Querschnitt hat 1 + 2 + … + {n} = {=n*(n+1)/2} Blöcke; Breite {w}: {=n*(n+1)/2} · {w} = {V}."],
          { partial: [{ points: 1, text: L3("Kesitteki blok sayısını doğru bulur.", "Finds the blocks in one cross-section.", "Findet die Blöcke eines Querschnitts.") }] }),
        say(2, "A", ["Merdivenin bütün dış yüzeyinin (taban dâhil) alanı kaç m²'dir?", "What is the total outer surface area (base included) in m²?", "Wie groß ist die gesamte Oberfläche (mit Boden) in m²?"],
          ["İki yan yüz: 2 · {=n*(n+1)/2}; basamak üstleri ve önleri: {n} + {n}; arka ve taban: {n} + {n}; bunlar {w} m genişliktedir. Toplam {=n*(n+1)} + 4 · {n} · {w} = {A}.", "Two side faces: 2 · {=n*(n+1)/2}; step tops and fronts: {n} + {n}; back and base: {n} + {n}, each {w} m wide. Total {=n*(n+1)} + 4 · {n} · {w} = {A}.", "Zwei Seiten: 2 · {=n*(n+1)/2}; Stufenoberseiten und -fronten: {n} + {n}; Rückseite und Boden: {n} + {n}, je {w} m breit. Zusammen {=n*(n+1)} + 4 · {n} · {w} = {A}."]),
        say(2, "w * n * n - V", ["Merdiveni {n} m × {n} m × {w} m boyutlarında tam bir dikdörtgenler prizmasına tamamlamak için kaç blok daha gerekir?", "How many more blocks would complete it to a full {n} m × {n} m × {w} m prism?", "Wie viele Blöcke fehlen zu einem vollen Quader {n} m × {n} m × {w} m?"],
          ["{=w*n*n} − {V} = {=w*n*n-V}.", "{=w*n*n} − {V} = {=w*n*n-V}.", "{=w*n*n} − {V} = {=w*n*n-V}."]),
        say(2, "2 * n * w", ["Basamakların üst ve ön yüzleri (yürünen ve görünen yüzler) boyanacaktır. Kaç m² boyanır?", "The tops and fronts of the steps are to be painted. How many m² are painted?", "Die Ober- und Vorderseiten der Stufen werden gestrichen. Wie viele m²?"],
          ["Üstler {n} · {w}, önler {n} · {w}: {=2*n*w}.", "Tops {n} · {w}, fronts {n} · {w}: {=2*n*w}.", "Oberseiten {n} · {w}, Fronten {n} · {w}: {=2*n*w}."]),
        yazi(["Basamakların üst yüzlerinin toplam alanı neden yalnız en üst basamağın değil, bütün basamakların genişliği ve derinliğiyle belirlenir? Basamak üstlerini yukarıdan bakınca görülen alanla ilişkilendirerek açıklayınız.", "Why is the total area of the step tops determined by all steps? Relate it to the area seen from above.", "Warum hängt die Gesamtfläche der Stufenoberseiten von allen Stufen ab? Verbinde das mit der Draufsicht."],
          ["Yukarıdan bakıldığında her basamağın üst yüzü 1 m derinliğinde ve {w} m genişliğinde bir şerit olarak görünür ve bu şeritler üst üste binmez. {n} şerit yan yana dizilerek merdivenin tabanını tam kaplar; bu yüzden üst yüzlerin toplamı tabanın alanına, {n} · {w} = {=n*w} m²'ye eşittir.", "Seen from above, each step top is a strip 1 m deep and {w} m wide, and the strips do not overlap. The {n} strips side by side exactly cover the base, so the tops add up to the base area, {n} · {w} = {=n*w} m².", "Von oben ist jede Stufenoberseite ein Streifen, 1 m tief und {w} m breit, ohne Überlappung. Die {n} Streifen bedecken genau den Boden; die Summe ist die Bodenfläche {n} · {w} = {=n*w} m²."],
          [["Üst yüzlerin yukarıdan şerit olarak görüldüğünü belirtir.", "States that the tops appear as strips from above.", "Nennt die Streifen in der Draufsicht."], ["Toplamın taban alanına eşit olduğunu gösterir.", "Shows the sum equals the base area.", "Zeigt die Gleichheit mit der Bodenfläche."]]),
      ],
    },
    // --- 5) beton rampa prizması ---
    {
      vars: { it: { min: 1, max: 4 }, k: { min: 1, max: 3 }, w: { values: [2, 3, 4] }, a: "k * pick(it, 3, 5, 8, 6)", b: "k * pick(it, 4, 12, 15, 8)", c: "k * pick(it, 5, 13, 17, 10)" },
      where: ["a <= 20"],
      text: gir("Bir bina girişine dik üçgen prizma biçiminde beton bir rampa yapılacaktır. Rampanın yan yüzü dik kenarları {a} dm (yükseklik) ve {b} dm (yatay uzunluk) olan bir dik üçgendir; rampanın genişliği {w} m'dir.",
        "A concrete ramp shaped like a right triangular prism is to be built at an entrance. Its side face is a right triangle with legs {a} dm (height) and {b} dm (horizontal length); the ramp is {w} m wide.",
        "Vor einem Eingang wird eine Betonrampe in Form eines geraden Dreiecksprismas gebaut. Ihre Seitenfläche ist ein rechtwinkliges Dreieck mit den Katheten {a} dm (Höhe) und {b} dm (Länge); die Rampe ist {w} m breit."),
      figure: (v, f) => { const k = Math.min(200 / v.b, 100 / v.a), s = f.svg(320, v.a * k + 80), x0 = 30, y0 = v.a * k + 50, dx = 36, dy = 34; s.add(f.poly([[x0 + v.b * k, y0], [x0 + v.b * k + dx, y0 - dy], [x0 + v.b * k + dx, y0 - v.a * k - dy], [x0 + v.b * k, y0 - v.a * k]], "obj"), f.poly([[x0, y0], [x0 + dx, y0 - dy], [x0 + v.b * k + dx, y0 - v.a * k - dy], [x0 + v.b * k, y0 - v.a * k]], "liq2"), f.poly([[x0, y0], [x0 + v.b * k, y0], [x0 + v.b * k, y0 - v.a * k]], "liq"), f.poly([[x0, y0], [x0 + v.b * k, y0], [x0 + v.b * k, y0 - v.a * k]], "ln"), f.poly([[x0 + v.b * k, y0], [x0 + v.b * k + dx, y0 - dy], [x0 + v.b * k + dx, y0 - v.a * k - dy], [x0 + v.b * k, y0 - v.a * k]], "ln"), f.poly([[x0, y0], [x0 + dx, y0 - dy], [x0 + v.b * k + dx, y0 - v.a * k - dy], [x0 + v.b * k, y0 - v.a * k]], "ln")); s.add(f.text(x0 + (v.b * k) / 2, y0 + 16, f.n(v.b) + " dm", { size: 11 }), f.text(x0 + v.b * k - 6, y0 - (v.a * k) / 2, f.n(v.a) + " dm", { size: 11, a: "end", halo: true }), f.text(x0 + v.b * k + dx / 2 + 8, y0 - dy / 2 + 14, f.n(v.w) + " m", { size: 11, a: "start" })); return s; },
      parts: [
        say(2, "c", ["Rampanın eğik yüzeyinin uzunluğu (hipotenüs) kaç dm'dir?", "How long, in dm, is the sloping surface (the hypotenuse)?", "Wie lang ist die schräge Fläche (Hypotenuse) in dm?"],
          ["√({a}² + {b}²) = √{=a*a+b*b} = {c}.", "√({a}² + {b}²) = √{=a*a+b*b} = {c}.", "√({a}² + {b}²) = √{=a*a+b*b} = {c}."]),
        say(2, "5 * a * b * w", ["Rampa için kaç dm³ beton gerekir?", "How many dm³ of concrete are needed?", "Wie viele dm³ Beton braucht man?"],
          ["Genişlik {w} m = {=10*w} dm. Taban alanı {a} · {b} / 2 = {=a*b/2}; hacim {=a*b/2} · {=10*w} = {=5*a*b*w}.", "Width {w} m = {=10*w} dm. Base area {a} · {b} / 2 = {=a*b/2}; volume {=a*b/2} · {=10*w} = {=5*a*b*w}.", "Breite {w} m = {=10*w} dm. Grundfläche {a} · {b} / 2 = {=a*b/2}; Volumen {=a*b/2} · {=10*w} = {=5*a*b*w}."],
          { partial: [{ points: 1, text: L3("Genişliği dm'ye çevirmeyi unutur.", "Forgets to convert the width to dm.", "Vergisst die Umrechnung der Breite.") }] }),
        say(2, "c * 10 * w", ["Rampanın eğik yüzeyine kaydırmaz kaplama yapılacaktır. Kaç dm² kaplama gerekir?", "The sloping surface gets a non-slip coating. How many dm² are needed?", "Die Schrägfläche erhält einen rutschfesten Belag. Wie viele dm²?"],
          ["{c} · {=10*w} = {=10*c*w}.", "{c} · {=10*w} = {=10*c*w}.", "{c} · {=10*w} = {=10*c*w}."]),
        say(2, "a * b", ["Rampanın iki üçgen yan yüzü boyanacaktır. Toplam kaç dm² boyanır?", "The two triangular side faces are to be painted. How many dm² in total?", "Die beiden Dreiecksseiten werden gestrichen. Wie viele dm² insgesamt?"],
          ["2 · {a} · {b} / 2 = {=a*b}.", "2 · {a} · {b} / 2 = {=a*b}.", "2 · {a} · {b} / 2 = {=a*b}."]),
        yazi(["Rampanın hacmi neden aynı boyutlardaki dikdörtgenler prizmasının hacminin yarısıdır? Açıklayınız.", "Why is the ramp's volume half the volume of a rectangular prism with the same dimensions? Explain.", "Warum ist das Rampenvolumen halb so groß wie das eines Quaders mit denselben Maßen? Erkläre."],
          ["Kenarları {a} dm, {b} dm ve {=10*w} dm olan dikdörtgenler prizması, yan yüzlerinin köşegeni boyunca kesilince iki eş dik üçgen prizmaya ayrılır. Rampa bunlardan biridir. Başka bir deyişle prizmanın hacmi taban alanı ile yüksekliğin çarpımıdır ve rampanın tabanı (dik üçgen) dikdörtgenin yarısıdır.", "A rectangular prism with edges {a} dm, {b} dm and {=10*w} dm splits along the diagonal of its side faces into two congruent right triangular prisms; the ramp is one of them. Put differently, a prism's volume is base area times length, and the ramp's base (a right triangle) is half of the rectangle.", "Ein Quader mit {a} dm, {b} dm und {=10*w} dm zerfällt entlang der Diagonale der Seitenflächen in zwei kongruente Dreiecksprismen; die Rampe ist eines davon. Anders gesagt: Volumen = Grundfläche mal Länge, und die Dreiecksgrundfläche ist die Hälfte des Rechtecks."],
          [["Prizmanın iki eş parçaya bölündüğünü ya da taban alanının yarı olduğunu belirtir.", "States the split into two congruent parts or the half base.", "Nennt die Teilung oder die halbe Grundfläche."], ["Hacim formülüyle gerekçelendirir.", "Justifies with the volume formula.", "Begründet mit der Volumenformel."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-kati-model", topic: "mat-kati", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
