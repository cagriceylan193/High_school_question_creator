// MATEMATİK · 9. sınıf (Maarif MAT.9 Geometrik cisimler ve sayma, MAT.9 Oran-orantı): yüzeyi boyanmış birim küplerden
// yapılmış cisimler ve şerit (bant) modeliyle oran problemleri (şekilli) (#257). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-kup-serit.js küpleri tek tek gezip
// boyalı yüzlerini sayarak ve şerit modelini birim parça değerinden yeniden kurarak hesaplar.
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
  // a × b × c birim küpten oluşan cisim (eğik izdüşüm), görünen yüzler ızgaralı; o.ustBos: üst yüz boyasız
  const izgaraKup = (f, a, b, c, o = {}) => {
    const W = 270, H = 230, s = f.svg(W, H), dx = 0.5 * Math.cos(Math.PI / 6), dy = 0.5 * Math.sin(Math.PI / 6);
    const genis = a + b * dx, yuks = c + b * dy, k = Math.min((W - 60) / genis, (H - 60) / yuks);
    const x0 = (W - k * genis) / 2, y0 = (H + k * yuks) / 2 - 12;
    const P = (u, v, w) => [x0 + k * (u + v * dx), y0 - k * (w + v * dy)];
    const yuz = (pts, cls) => s.add(f.poly(pts, cls), f.poly(pts, "ln"));
    yuz([P(0, 0, 0), P(a, 0, 0), P(a, 0, c), P(0, 0, c)], "liq");
    yuz([P(a, 0, 0), P(a, b, 0), P(a, b, c), P(a, 0, c)], "liq2");
    yuz([P(0, 0, c), P(a, 0, c), P(a, b, c), P(0, b, c)], o.ustBos ? "obj" : "liq3");
    const L = (p, q) => s.add(f.line(p[0], p[1], q[0], q[1], "thin"));
    for (let i = 1; i < a; i++) { L(P(i, 0, 0), P(i, 0, c)); L(P(i, 0, c), P(i, b, c)); }
    for (let j = 1; j < c; j++) { L(P(0, 0, j), P(a, 0, j)); L(P(a, 0, j), P(a, b, j)); }
    for (let m = 1; m < b; m++) { L(P(a, m, 0), P(a, m, c)); L(P(0, m, c), P(a, m, c)); }
    if (o.ustBos) { const q = P(a / 2, b / 2, c); s.add(f.text(q[0], q[1], f.et("boyasız", "unpainted", "unbemalt"), { size: 11, halo: true })); }
    if (o.alt) s.add(f.text(W / 2, H - 10, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // şerit modeli: satır = [ad, parça sayısı, sağ yazı, sınıf]; o.not: altta bir satır yazı
  const serit = (f, satir, o = {}) => {
    const u = o.u || 24, x0 = 74, s = f.svg(330, 22 + satir.length * 44 + (o.not ? 22 : 0));
    satir.forEach(([ad, n, sag, cls, kay], i) => {
      const y = 12 + i * 44, xb = x0 + (kay || 0) * u;
      s.add(f.text(x0 - 10, y + 14, ad, { size: 13, cls: "b", a: "end" }));
      for (let j = 0; j < n; j++) s.add(f.rect(xb + j * u, y, u, 28, cls || "liq"), f.rect(xb + j * u, y, u, 28, "ln"));
      if (sag) s.add(f.text(xb + n * u + 8, y + 14, sag, { size: 12, a: "start" }));
    });
    if (o.not) s.add(f.text(165, 22 + satir.length * 44 + 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // harcama şeridi: 5 parça, ilk u parçası harcanmış; kalan 3 eşit parçaya bölünmüş, biri harcanmış
  const harcama = (f, v) => {
    const s = f.svg(330, 150), x0 = 30, U = 52, kx = x0 + v.u * U, kw = (5 - v.u) * U;
    for (let j = 0; j < 5; j++) s.add(f.rect(x0 + j * U, 20, U, 30, j < v.u ? "liq2" : "obj"), f.rect(x0 + j * U, 20, U, 30, "ln"));
    s.add(f.text(x0 + (v.u * U) / 2, 64, f.et("1. gün", "day 1", "1. Tag"), { size: 11, cls: "mut" }));
    for (let j = 0; j < 3; j++) s.add(f.rect(kx + (j * kw) / 3, 84, kw / 3, 30, j === 0 ? "liq3" : "obj"), f.rect(kx + (j * kw) / 3, 84, kw / 3, 30, "ln"));
    s.add(f.line(kx, 50, kx, 84, "dash"), f.line(kx + kw, 50, kx + kw, 84, "dash"));
    s.add(f.text(kx - 8, 99, f.et("2. gün", "day 2", "2. Tag"), { size: 11, cls: "mut", a: "end" }), f.text(kx + (2 * kw) / 3, 130, f.et("kalan ", "left ", "Rest ") + v.l + " TL", { size: 12, halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-9-boyali-kup": [
      (v, f) => izgaraKup(f, v.n, v.n, v.n, { alt: f.et("2 yüzü boyalı küp sayısı = ?", "cubes with 2 painted faces = ?", "Würfel mit 2 bemalten Flächen = ?") }),
      (v, f) => izgaraKup(f, v.n, v.n, v.n, { alt: f.et("Yalnız 1 yüzü boyalı küp sayısı = ?", "cubes with exactly 1 painted face = ?", "Würfel mit genau 1 bemalten Fläche = ?") }),
      (v, f) => izgaraKup(f, v.n, v.n, v.n, { alt: f.et("Hiç boyası olmayan küp sayısı = ?", "cubes with no paint = ?", "Würfel ohne Farbe = ?") }),
      (v, f) => izgaraKup(f, v.a, v.b, v.c, { alt: v.a + " × " + v.b + " × " + v.c + f.et(" prizma", " box", " Quader") }),
      (v, f) => izgaraKup(f, v.n, v.n, v.n, { ustBos: true }),
    ],
    "mat-9-serit-model": [
      (v, f) => serit(f, [["Ece", v.p, "?"], ["Can", v.q, "", "liq2"]], { not: f.et("toplam ", "total ", "zusammen ") + v.t + " TL" }),
      (v, f) => serit(f, [["Ece", v.p, ""], ["Can", v.q, f.et("fark ", "difference ", "Unterschied ") + v.t + " TL", "liq2"]]),
      (v, f) => serit(f, [["Ada", v.p, ""], ["Bora", v.q, "?", "liq2"], ["Cem", v.r, "", "liq3"]], { u: 20 }),
      (v, f) => harcama(f, v),
      (v, f) => serit(f, [["Ece", v.p, "", "liq"], ["Can", v.q, "", "liq2"], [f.et("eşit pay", "equal share", "gleich viel"), (v.p + v.q) / 2, "", "liq3"]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Yüzeyi boyanmış küp ----------
  add({
    id: "mat-9-boyali-kup", topic: "mat-kati", level: 2,
    ...K({ n: { min: 3, max: 7 }, x: "12 * (n - 2)", d1: "12 * n", d2: "6 * (n - 2)", d3: "12 * (n - 1)", d4: "4 * (n - 2)" }, [],
      T("Şekildeki büyük küp {=n*n*n} özdeş birim küpten yapılmış ve dış yüzeyinin tamamı boyanmıştır. Tam olarak 2 yüzü boyalı kaç birim küp vardır?",
        "The large cube is built from {=n*n*n} identical unit cubes and its whole outer surface is painted. How many unit cubes have exactly 2 painted faces?",
        "Der große Würfel besteht aus {=n*n*n} gleichen Einheitswürfeln, seine ganze Außenfläche ist bemalt. Wie viele Einheitswürfel haben genau 2 bemalte Flächen?"),
      S(["Her kenar boyunca {n} küp var; iki ucundaki köşe küplerinin 3 yüzü boyalıdır.", "Bir kenarın ortasında {=n-2} küp kalır, bunların 2 yüzü boyalıdır.", "Küpün 12 kenarı var: 12 · {=n-2} = {x}."],
        ["Each edge has {n} cubes; the corner cubes at both ends have 3 painted faces.", "The middle of an edge holds {=n-2} cubes with 2 painted faces.", "A cube has 12 edges: 12 · {=n-2} = {x}."],
        ["Jede Kante hat {n} Würfel; die Eckwürfel an beiden Enden haben 3 bemalte Flächen.", "In der Mitte einer Kante bleiben {=n-2} Würfel mit 2 bemalten Flächen.", "Der Würfel hat 12 Kanten: 12 · {=n-2} = {x}."])),
    // Kurgular: 2 yüzü boyalı, 1 yüzü boyalı, boyasız, prizmada boyasız, üstü açık küpte boyasız
    scenarios: [
      {},
      K({ n: { min: 4, max: 7 }, x: "6 * (n - 2) * (n - 2)", d1: "6 * n * n", d2: "6 * (n - 2)", d3: "(n - 2) * (n - 2) * (n - 2)", d4: "6 * (n - 1) * (n - 1)" }, [],
        T("Şekildeki büyük küp {=n*n*n} özdeş birim küpten yapılmış ve dış yüzeyi tamamen boyanmıştır. Yalnız 1 yüzü boyalı kaç birim küp vardır?",
          "The large cube is built from {=n*n*n} identical unit cubes and its outer surface is fully painted. How many unit cubes have exactly 1 painted face?",
          "Der große Würfel besteht aus {=n*n*n} gleichen Einheitswürfeln, seine Außenfläche ist ganz bemalt. Wie viele Einheitswürfel haben genau 1 bemalte Fläche?"),
        S(["Tek yüzü boyalı küpler her yüzün kenarlara değmeyen iç kısmındadır.", "Bir yüzde ({n} − 2) · ({n} − 2) = {=(n-2)*(n-2)} küp var.", "6 yüz: 6 · {=(n-2)*(n-2)} = {x}."],
          ["Cubes with one painted face lie in the inner part of each face, away from the edges.", "One face holds ({n} − 2) · ({n} − 2) = {=(n-2)*(n-2)} of them.", "6 faces: 6 · {=(n-2)*(n-2)} = {x}."],
          ["Würfel mit einer bemalten Fläche liegen im Inneren jeder Seitenfläche, abseits der Kanten.", "Eine Fläche enthält ({n} − 2) · ({n} − 2) = {=(n-2)*(n-2)} davon.", "6 Flächen: 6 · {=(n-2)*(n-2)} = {x}."])),
      K({ n: { min: 4, max: 7 }, x: "(n - 2) * (n - 2) * (n - 2)", d1: "(n - 1) * (n - 1) * (n - 1)", d2: "n * n * n - (n - 2) * (n - 2) * (n - 2)", d3: "6 * (n - 2) * (n - 2)", d4: "(n - 2) * (n - 2)" }, [],
        T("Şekildeki büyük küp {=n*n*n} özdeş birim küpten yapılmış ve dış yüzeyi tamamen boyanmıştır. Hiç boyası olmayan kaç birim küp vardır?",
          "The large cube is built from {=n*n*n} identical unit cubes and its outer surface is fully painted. How many unit cubes have no paint at all?",
          "Der große Würfel besteht aus {=n*n*n} gleichen Einheitswürfeln, seine Außenfläche ist ganz bemalt. Wie viele Einheitswürfel haben gar keine Farbe?"),
        S(["Boyasız küpler dış katmanın içinde kalır.", "Her yönde baştan ve sondan birer küp çıkar: içteki küpün kenarı {=n-2}.", "{=n-2} · {=n-2} · {=n-2} = {x}."],
          ["Unpainted cubes sit inside the outer layer.", "One cube drops off at each end in every direction: the inner cube has edge {=n-2}.", "{=n-2} · {=n-2} · {=n-2} = {x}."],
          ["Unbemalte Würfel liegen innerhalb der äußeren Schicht.", "In jeder Richtung fällt an beiden Enden ein Würfel weg: der innere Würfel hat die Kante {=n-2}.", "{=n-2} · {=n-2} · {=n-2} = {x}."])),
      K({ a: { min: 3, max: 6 }, b: { min: 3, max: 5 }, c: { min: 3, max: 5 }, x: "(a - 2) * (b - 2) * (c - 2)", d1: "(a - 1) * (b - 1) * (c - 1)", d2: "a * b * c - (a - 2) * (b - 2) * (c - 2)", d3: "(a - 2) * (b - 2) + 1", d4: "4 * (a + b + c - 6)" }, ["a != b"],
        T("Şekildeki dikdörtgenler prizması {a} × {b} × {c} boyutlarında, özdeş birim küplerden yapılmış ve dış yüzeyi tamamen boyanmıştır. Hiç boyası olmayan kaç birim küp vardır?",
          "The rectangular box measures {a} × {b} × {c}, is built from identical unit cubes and its outer surface is fully painted. How many unit cubes have no paint?",
          "Der Quader misst {a} × {b} × {c}, besteht aus gleichen Einheitswürfeln, und seine Außenfläche ist ganz bemalt. Wie viele Einheitswürfel haben keine Farbe?"),
        S(["Boyasız küpler, her boyuttan 2 küp eksik olan iç prizmayı oluşturur.", "İç prizma {=a-2} × {=b-2} × {=c-2}.", "Sayı = {x}."],
          ["The unpainted cubes form an inner box that is 2 cubes shorter in each direction.", "Inner box {=a-2} × {=b-2} × {=c-2}.", "Count = {x}."],
          ["Die unbemalten Würfel bilden einen inneren Quader, der in jeder Richtung 2 Würfel kürzer ist.", "Innerer Quader {=a-2} × {=b-2} × {=c-2}.", "Anzahl = {x}."])),
      K({ n: { min: 3, max: 7 }, x: "(n - 2) * (n - 2) * (n - 1)", d1: "(n - 2) * (n - 2) * (n - 2)", d2: "(n - 1) * (n - 1) * (n - 1)", d3: "(n - 2) * (n - 1) * (n - 1)", d4: "(n - 2) * (n - 2) * n" }, [],
        T("{=n*n*n} özdeş birim küpten yapılmış şekildeki büyük küpün üst yüzü dışındaki bütün dış yüzleri (alt yüz ve 4 yan yüz) boyanmıştır. Hiç boyası olmayan kaç birim küp vardır?",
          "A large cube built from {=n*n*n} identical unit cubes has every outer face painted except the top (the bottom and the 4 side faces). How many unit cubes have no paint?",
          "Ein großer Würfel aus {=n*n*n} gleichen Einheitswürfeln ist außen überall bemalt außer oben (Boden und 4 Seitenflächen). Wie viele Einheitswürfel haben keine Farbe?"),
        S(["Yanlardan ve alttan birer katman çıkar, üstten çıkmaz.", "Taban yönlerinde {=n-2} × {=n-2}, yükseklikte {=n-1} küp kalır.", "{=n-2} · {=n-2} · {=n-1} = {x}."],
          ["Remove one layer at each side and at the bottom, none at the top.", "That leaves {=n-2} × {=n-2} across and {=n-1} up.", "{=n-2} · {=n-2} · {=n-1} = {x}."],
          ["An den Seiten und unten fällt je eine Schicht weg, oben keine.", "Es bleiben {=n-2} × {=n-2} in der Breite und {=n-1} in der Höhe.", "{=n-2} · {=n-2} · {=n-1} = {x}."])),
    ],
  });

  // ---------- 2) Şerit modeliyle oran ----------
  add({
    id: "mat-9-serit-model", topic: "mat-problemler", level: 2,
    ...K({ p: { min: 2, max: 7 }, q: { min: 1, max: 6 }, k: { values: [5, 10, 15, 20, 25, 30, 40, 50] }, t: "(p + q) * k", x: "p * k", d1: "q * k", d2: "(p + 1) * k", d3: "(p - q) * k", d4: "x - k" }, ["p > q"],
      T("Ece ile Can'ın paralarının oranı şekildeki şerit modelinde gösterilmiştir: Ece {p}, Can {q} eş parça. İkisinin toplam parası {t} TL ise Ece'nin parası kaç TL'dir?",
        "The tape diagram shows the ratio of Ece's money to Can's: Ece {p} equal parts, Can {q}. Together they have {t} TL. How much does Ece have?",
        "Das Streifenmodell zeigt das Verhältnis von Eces zu Cans Geld: Ece {p} gleiche Teile, Can {q}. Zusammen haben sie {t} TL. Wie viel hat Ece?"),
      S(["Toplam parça {p} + {q} = {=p+q}.", "Bir parça {t} ÷ {=p+q} = {k} TL.", "Ece: {p} · {k} = {x} TL."],
        ["Total parts {p} + {q} = {=p+q}.", "One part {t} ÷ {=p+q} = {k} TL.", "Ece: {p} · {k} = {x} TL."],
        ["Teile insgesamt {p} + {q} = {=p+q}.", "Ein Teil {t} ÷ {=p+q} = {k} TL.", "Ece: {p} · {k} = {x} TL."]), { unit: "TL" }),
    // Kurgular: toplamdan pay, farktan toplam, üç kişilik oran, art arda harcama, eşitlemek için verilen
    scenarios: [
      {},
      K({ p: { min: 3, max: 8 }, q: { min: 1, max: 6 }, k: { values: [5, 10, 15, 20, 25, 30, 40] }, t: "(p - q) * k", x: "(p + q) * k", d1: "p * k", d2: "q * k", d3: "t * (p + q)", d4: "x - k" }, ["p > q", "d3 != x"],
        T("Şerit modelinde Ece'nin parası {p}, Can'ın parası {q} eş parça ile gösterilmiştir. Ece'nin Can'dan {t} TL fazla parası varsa ikisinin toplam parası kaç TL'dir?",
          "In the tape diagram Ece's money is {p} equal parts and Can's is {q}. Ece has {t} TL more than Can. How much do they have together?",
          "Im Streifenmodell ist Eces Geld {p} gleiche Teile, Cans {q}. Ece hat {t} TL mehr als Can. Wie viel haben beide zusammen?"),
        S(["Fark {p} − {q} = {=p-q} parça ve {t} TL.", "Bir parça {t} ÷ {=p-q} = {k} TL.", "Toplam {=p+q} parça: {=p+q} · {k} = {x} TL."],
          ["The difference is {p} − {q} = {=p-q} parts, which is {t} TL.", "One part {t} ÷ {=p-q} = {k} TL.", "Together {=p+q} parts: {=p+q} · {k} = {x} TL."],
          ["Der Unterschied ist {p} − {q} = {=p-q} Teile, also {t} TL.", "Ein Teil {t} ÷ {=p-q} = {k} TL.", "Zusammen {=p+q} Teile: {=p+q} · {k} = {x} TL."]), { unit: "TL" }),
      K({ p: { min: 1, max: 5 }, q: { min: 2, max: 6 }, r: { min: 1, max: 5 }, k: { values: [4, 6, 8, 10, 12, 15, 20] }, t: "(p + q + r) * k", x: "q * k", d1: "p * k", d2: "r * k", d3: "(q - 1) * k", d4: "(q + 1) * k" }, ["p != q", "q != r", "p != r", "d3 != x"],
        T("Ada, Bora ve Cem'in topladığı ceviz sayıları şekildeki gibi {p} : {q} : {r} oranındadır. Toplam {t} ceviz toplandıysa Bora kaç ceviz toplamıştır?",
          "The walnuts picked by Ada, Bora and Cem are in the ratio {p} : {q} : {r}, as the tape diagram shows. If {t} walnuts were picked in total, how many did Bora pick?",
          "Ada, Bora und Cem haben Walnüsse im Verhältnis {p} : {q} : {r} gesammelt, wie das Streifenmodell zeigt. Wurden insgesamt {t} Walnüsse gesammelt, wie viele hat Bora gesammelt?"),
        S(["Toplam parça {p} + {q} + {r} = {=p+q+r}.", "Bir parça {t} ÷ {=p+q+r} = {k}.", "Bora: {q} · {k} = {x}."],
          ["Total parts {p} + {q} + {r} = {=p+q+r}.", "One part {t} ÷ {=p+q+r} = {k}.", "Bora: {q} · {k} = {x}."],
          ["Teile insgesamt {p} + {q} + {r} = {=p+q+r}.", "Ein Teil {t} ÷ {=p+q+r} = {k}.", "Bora: {q} · {k} = {x}."])),
      K({ u: { min: 1, max: 3 }, z: { values: [10, 20, 30, 40, 50] }, l: "2 * (5 - u) * z", x: "15 * z", d1: "10 * z", d2: "3 * l / 2", d3: "l * 3", d4: "20 * z" }, [],
        T("Elif harçlığının 1. gün {u}/5'ini, 2. gün kalanın 1/3'ünü harcamıştır. Şekildeki gibi geriye {l} TL kalmışsa Elif'in başta kaç TL'si vardı?",
          "On day 1 Elif spent {u}/5 of the pocket money and on day 2 one third of the rest. As the figure shows, {l} TL is left. How much did Elif have at the start?",
          "Elif gab am 1. Tag {u}/5 des Taschengelds aus, am 2. Tag ein Drittel des Rests. Wie die Abbildung zeigt, bleiben {l} TL. Wie viel hatte Elif am Anfang?"),
        S(["1. günden sonra {=5-u}/5 kalır; 2. günden sonra bunun 2/3'ü kalır.", "Kalan = {=2*(5-u)}/15 · başlangıç = {l} ⇒ 1/15'i {z} TL.", "Başlangıç = 15 · {z} = {x} TL."],
          ["After day 1, {=5-u}/5 is left; after day 2, two thirds of that remain.", "Left = {=2*(5-u)}/15 of the start = {l} ⇒ one fifteenth is {z} TL.", "Start = 15 · {z} = {x} TL."],
          ["Nach Tag 1 bleiben {=5-u}/5; nach Tag 2 bleiben davon zwei Drittel.", "Rest = {=2*(5-u)}/15 des Anfangs = {l} ⇒ ein Fünfzehntel ist {z} TL.", "Anfang = 15 · {z} = {x} TL."]), { unit: "TL" }),
      K({ p: { min: 4, max: 9 }, q: { min: 1, max: 6 }, k: { values: [5, 10, 15, 20, 25] }, x: "(p - q) * k / 2", d1: "(p - q) * k", d2: "(p + q) * k / 2", d3: "q * k", d4: "x + k" }, ["p > q + 1", "(p - q) % 2 == 0"],
        T("Şerit modelinde Ece'nin parası {p}, Can'ın parası {q} eş parçadır ve bir parça {k} TL'dir. Ece, Can'a kaç TL verirse paraları eşit olur?",
          "In the tape diagram Ece has {p} equal parts and Can {q}, and one part is {k} TL. How many TL must Ece give Can so that they have the same amount?",
          "Im Streifenmodell hat Ece {p} gleiche Teile und Can {q}, ein Teil ist {k} TL. Wie viele TL muss Ece Can geben, damit beide gleich viel haben?"),
        S(["Eşit olduklarında her biri ({p} + {q}) ÷ 2 = {=(p+q)/2} parçaya sahip olur.", "Ece {p} − {=(p+q)/2} = {=(p-q)/2} parça verir.", "{=(p-q)/2} · {k} = {x} TL."],
          ["When equal, each has ({p} + {q}) ÷ 2 = {=(p+q)/2} parts.", "Ece gives {p} − {=(p+q)/2} = {=(p-q)/2} parts.", "{=(p-q)/2} · {k} = {x} TL."],
          ["Bei Gleichheit hat jeder ({p} + {q}) ÷ 2 = {=(p+q)/2} Teile.", "Ece gibt {p} − {=(p+q)/2} = {=(p-q)/2} Teile.", "{=(p-q)/2} · {k} = {x} TL."]), { unit: "TL" }),
    ],
  });
})();
