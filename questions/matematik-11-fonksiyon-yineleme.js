// MATEMATİK · 11. sınıf (Maarif fonksiyonlarda bileşke): bir fonksiyonun kendisiyle art arda uygulanması; tuş, ok şeması,
// sabit nokta, döngü ve periyot, kendi kendisinin tersi olan kurallar, geriye gitme (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır. Cevapları tools/solvers-matematik-11-fonksiyon-yineleme.js
// adım adım benzetme ve deneme ile bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { eksi, yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, ...(eksi ? [] : ["y > 0", ...ds.map((d) => `(${d}) > 0`)]), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, level, kurgular) => QB.add({ id, subject: "matematik", topic: "mat-fonksiyon", grade: 11, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, level, kurgular) => QB.add({ id, subject: "matematik", topic: "mat-fonksiyon", grade: 11, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });

  // ---------- sayı tabloları (tohumlu, her yüklemede aynı) ----------
  const prng = (tohum) => { let a = tohum >>> 0; return () => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return a / 4294967296; }; };
  const karistir = (r, l) => { const c = l.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
  const sec = (l) => `pick(i, ${l.join(", ")})`;
  // tablo satırlarından değişken tanımları: sütun başına bir pick
  const sutun = (R, adlar) => Object.fromEntries(adlar.map((a) => [a, sec(R.map((s) => s[a]))]));
  const diz = (n, on) => Array.from({ length: n }, (_, k) => on + (k + 1));
  const vals = (u, on, n) => diz(n, on).map((a) => u[a]);
  const uygula = (f, x, n) => { for (let i = 0; i < n; i++) x = f(x); return x; };

  // ---------- şekil yardımcıları ----------
  const et = (f, x, y, t, o) => f.text(x, y - 4.5, t, Object.assign({ size: 13 }, o));
  // yönlü ok: düğümler arasında hafif eğik (ikili döngüde iki ok ayrı görünür)
  const ok = (f, s, a, b, kavis = 11, r = 14) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, c = [(a[0] + b[0]) / 2 + uy * kavis, (a[1] + b[1]) / 2 - ux * kavis];
    const bez = (t) => [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]];
    const P = []; for (let i = 0; i <= 60; i++) { const p = bez(i / 60); if (Math.hypot(p[0] - a[0], p[1] - a[1]) >= r && Math.hypot(p[0] - b[0], p[1] - b[1]) >= r) P.push(p); }
    s.add(f.polyline(P.slice(0, -4), "ln"));
    s.add(f.arrow(...P[P.length - 5], ...P[P.length - 1], "ln", 8));
  };
  // yerler: düğüm konumları, kenar: her düğümün gittiği düğüm, ad: düğümün sayısı
  const sema = (f, w, h, yerler, kenar, ad) => {
    const s = f.svg(w, h);
    kenar.forEach((j, i) => {
      if (j === i) { const [x, y] = yerler[i]; const P = []; for (let k = 0; k <= 24; k++) { const t = ((150 + (k * 300) / 24 - 90) * Math.PI) / 180; P.push([x - 20 + 11 * Math.cos(t), y + 11 * Math.sin(t)]); } s.add(f.polyline(P.slice(0, 22), "ln"), f.arrow(...P[20], ...P[23], "ln", 7)); } else ok(f, s, yerler[i], yerler[j]);
    });
    yerler.forEach(([x, y], i) => s.add(f.circle(x, y, 12, "obj"), et(f, x, y + 4.5, f.n(ad[i]), { cls: "b" })));
    return s;
  };
  // makine: giriş, kutu, çıkış ve geri dönen yol
  const makine = (f, giris, kural, { geri = true } = {}) => {
    const s = f.svg(300, geri ? 118 : 74);
    s.add(et(f, 30, 34, giris), f.arrow(52, 30, 96, 30, "ln", 8), f.rect(98, 8, 112, 44, "obj"), et(f, 154, 35, kural, { cls: "b" }), f.arrow(212, 30, 262, 30, "ln", 8), et(f, 278, 35, "?"));
    if (geri) s.add(f.polyline([[238, 30], [238, 86], [74, 86], [74, 46]], "dash"), f.arrow(74, 58, 74, 36, "ln", 8), et(f, 156, 104, f.t({ tr: "çıkan sayı yeniden girer", en: "the output is fed back", de: "die Ausgabe geht wieder hinein" }), { size: 12 }));
    return s;
  };
  // tablo: satır adları ve sayılar
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length - 1, g = 34, s = f.svg(74 + n * g + 8, satirlar.length * 30 + 8);
    satirlar.forEach((sat, i) => sat.forEach((t, j) => { const x = j === 0 ? 4 : 74 + (j - 1) * g, w = j === 0 ? 70 : g; s.add(f.rect(x, 4 + i * 30, w, 30, j === 0 || i === 0 ? "liq" : "thin"), f.rect(x, 4 + i * 30, w, 30, "thin"), et(f, x + w / 2, 4 + i * 30 + 20, typeof t === "number" ? f.n(t) : t, { cls: j === 0 ? "b" : "" })); }));
    return s;
  };
  // 0..6 ızgarada kırık çizgi grafiği
  const izgara = (f, deger) => {
    const g = 30, x0 = 30, y0 = 6 * g + 14, s = f.svg(6 * g + 62, 6 * g + 40), X = (t) => x0 + t * g, Y = (t) => y0 - t * g;
    for (let t = 0; t <= 6; t++) { s.add(f.line(X(t), Y(0), X(t), Y(6), "grid"), f.line(X(0), Y(t), X(6), Y(t), "grid")); s.add(et(f, X(t), Y(0) + 14, f.n(t), { size: 11 })); if (t) s.add(et(f, X(0) - 7, Y(t) + 4, f.n(t), { size: 11, a: "end" })); }
    s.add(f.arrow(X(0), Y(0), X(6) + 16, Y(0), "thin", 7), f.arrow(X(0), Y(0), X(0), Y(6) - 12, "thin", 7), et(f, X(6) + 22, Y(0) - 5, "x", { size: 12, cls: "mut" }), et(f, X(0) + 9, Y(6) - 6, "y", { size: 12, cls: "mut", a: "start" }));
    s.add(f.polyline(deger.map((d, t) => [X(t), Y(d)]), "plot"));
    deger.forEach((d, t) => s.add(f.dot(X(t), Y(d), 3)));
    return s;
  };

  // ---------- ok şeması tabloları (6 elemanlı, dört ayrı biçim) ----------
  const BICIM = [
    { kenar: [1, 2, 0, 0, 1, 4], yer: [[96, 60], [176, 60], [136, 128], [36, 60], [236, 60], [272, 128]] },
    { kenar: [1, 0, 0, 0, 1, 4], yer: [[108, 90], [188, 90], [48, 36], [48, 144], [248, 36], [262, 116]] },
    { kenar: [0, 0, 1, 1, 3, 0], yer: [[152, 40], [92, 92], [36, 40], [36, 142], [110, 160], [232, 92]] },
    { kenar: [1, 2, 0, 4, 3, 3], yer: [[36, 52], [116, 52], [76, 122], [176, 72], [256, 72], [176, 148]] },
  ];
  const SEMA = (() => {
    const r = prng(91), R = [];
    for (let k = 0; k < 120 && R.length < 72; k++) {
      const b = R.length % 4, et_ = karistir(r, [1, 2, 3, 4, 5, 6]), g = BICIM[b].kenar, fv = [];
      for (let i = 0; i < 6; i++) fv[et_[i] - 1] = et_[g[i]];
      const hedef = [1, 2, 3, 4, 5, 6].map((t) => ({ t, on: [1, 2, 3, 4, 5, 6].filter((x) => fv[fv[x - 1] - 1] === t) })).filter((h) => h.on.length >= 2);
      const h = hedef[Math.floor(r() * hedef.length)];
      const top = h.on.reduce((a, x) => a + x, 0), tek = [1, 2, 3, 4, 5, 6].filter((x) => fv[x - 1] === h.t).reduce((a, x) => a + x, 0);
      const D = [tek, top - h.on[0], top + h.on[0], h.on.length, fv[fv[h.t - 1] - 1], 21 - top, top + h.t].filter((d, i, l) => d > 0 && Math.abs(d - top) > 0.04 * top && l.indexOf(d) === i);
      if (D.length < 4) continue;
      R.push({ b: b + 1, t: h.t, top, d1: D[0], d2: D[1], d3: D[2], d4: D[3], ...Object.fromEntries(et_.map((e, i) => ["a" + (i + 1), e])), ...Object.fromEntries(fv.map((e, i) => ["f" + (i + 1), e])), liste: h.on });
    }
    return R;
  })();
  // ---------- sabit noktalı kırık çizgi grafikleri ----------
  const GRAF = (() => {
    const r = prng(17), R = [], gor = new Set();
    while (R.length < 70) {
      const d = Array.from({ length: 7 }, () => Math.floor(r() * 7));
      const e = d.map((y, x) => y - x), sabit = e.flatMap((t, x) => (t === 0 ? [x] : []));
      let uygun = sabit.length >= 3 && sabit.length <= 4 && d.every((y, x) => x === 0 || y !== d[x - 1]);
      for (let x = 0; x < 6; x++) if (e[x] * e[x + 1] < 0 || (e[x] === 0 && e[x + 1] === 0)) uygun = false;
      const top = sabit.reduce((a, x) => a + x, 0);
      if (!uygun || gor.has(d.join()) || top < 5) continue;
      const D = [top - sabit[sabit.length - 1], sabit.length, top + 6, sabit[sabit.length - 1], 21 - top, top + d[0]].filter((t, i, l) => t > 0 && Math.abs(t - top) > 0.04 * top && l.indexOf(t) === i);
      if (D.length < 4) continue;
      gor.add(d.join());
      R.push({ top, d1: D[0], d2: D[1], d3: D[2], d4: D[3], liste: sabit, ...Object.fromEntries(d.map((t, i) => ["g" + i, t])) });
    }
    return R;
  })();
  const Gler = (u) => [u.g0, u.g1, u.g2, u.g3, u.g4, u.g5, u.g6];

  // ---------- 1) kolay ----------
  const FN = (u) => vals(u, "f", 6), AD = (u) => vals(u, "a", 6);
  kalip("mat-11-fonksiyon-yineleme-kolay", 1, [
    K({ b: v(4, 8, 12, 16), m: ar(2, 30) }, "m + 7 * b / 4", ["m / 1 + 3 * b / 2", "m + b / 4", "m + 3 * b", "m + 15 * b / 8"], [],
      ["Bir hesap oyuncağının tuşu, ekrandaki sayının yarısına {b} ekleyip sonucu yine ekrana yazıyor (şekil). Ekranda {=8*m} varken tuşa art arda üç kez basılırsa ekranda hangi sayı görünür?", "A button of a calculating toy halves the number on the screen, adds {b} and writes the result back (see the figure). The screen shows {=8*m}. Which number appears after the button is pressed three times in a row?", "Eine Taste eines Rechenspielzeugs halbiert die Zahl auf dem Display, addiert {b} und zeigt das Ergebnis wieder an (siehe Abbildung). Auf dem Display steht {=8*m}. Welche Zahl erscheint, wenn die Taste dreimal nacheinander gedrückt wird?"],
      [["1. basış: {=8*m} : 2 + {b} = {=4*m+b}", "Press 1: {=8*m} ÷ 2 + {b} = {=4*m+b}", "1. Druck: {=8*m} : 2 + {b} = {=4*m+b}"], ["2. basış: {=4*m+b} : 2 + {b} = {=2*m+3*b/2}", "Press 2: {=4*m+b} ÷ 2 + {b} = {=2*m+3*b/2}", "2. Druck: {=4*m+b} : 2 + {b} = {=2*m+3*b/2}"], ["3. basış: {=2*m+3*b/2} : 2 + {b} = {y}", "Press 3: {=2*m+3*b/2} ÷ 2 + {b} = {y}", "3. Druck: {=2*m+3*b/2} : 2 + {b} = {y}"]],
      { figure: (u, f) => makine(f, f.n(8 * u.m), "x/2 + " + f.n(u.b)) }),
    K({ i: ar(1, SEMA.length), ...sutun(SEMA, ["b", "t", "top", "d1", "d2", "d3", "d4", "a1", "a2", "a3", "a4", "a5", "a6", "f1", "f2", "f3", "f4", "f5", "f6"]) }, "top", ["d1", "d2", "d3", "d4"], [],
      ["Şekildeki ok şeması, A = &#123;1, 2, 3, 4, 5, 6&#125; kümesinden yine A kümesine tanımlı f fonksiyonunu gösteriyor; her sayıdan çıkan ok, o sayının görüntüsüne gider. f(f(x)) = {t} eşitliğini sağlayan x sayılarının toplamı kaçtır?", "The arrow diagram shows a function f from the set A = &#123;1, 2, 3, 4, 5, 6&#125; to A itself; the arrow leaving a number points to its image. What is the sum of all x with f(f(x)) = {t}?", "Das Pfeildiagramm zeigt eine Funktion f von der Menge A = &#123;1, 2, 3, 4, 5, 6&#125; nach A; der Pfeil, der von einer Zahl ausgeht, zeigt auf ihr Bild. Wie groß ist die Summe aller x mit f(f(x)) = {t}?"],
      [["f(f(x)) = {t} için x'ten iki ok ilerleyince {t} sayısına varılmalıdır.", "f(f(x)) = {t} means that two arrow steps from x end at {t}.", "f(f(x)) = {t} bedeutet: Zwei Pfeilschritte von x aus enden bei {t}."], ["Önce {t} sayısına ok gönderen sayılar, sonra onlara ok gönderen sayılar bulunur.", "First find the numbers with an arrow to {t}, then the numbers with an arrow to those.", "Zuerst sucht man die Zahlen mit Pfeil zu {t}, dann die Zahlen mit Pfeil zu diesen."], ["İki adımda {t} sayısına varanların toplamı {y}.", "The numbers reaching {t} in two steps add up to {y}.", "Die Zahlen, die in zwei Schritten {t} erreichen, haben die Summe {y}."]],
      { figure: (u, f) => sema(f, 300, 180, BICIM[u.b - 1].yer, BICIM[u.b - 1].kenar, AD(u)) }),
    K({ i: ar(1, GRAF.length), ...sutun(GRAF, ["top", "d1", "d2", "d3", "d4", "g0", "g1", "g2", "g3", "g4", "g5", "g6"]) }, "top", ["d1", "d2", "d3", "d4"], [],
      ["Şekilde [0, 6] aralığında tanımlı f fonksiyonunun grafiği verilmiştir (köşeler ızgara noktalarındadır). f(x) = x eşitliğini sağlayan x sayılarına f'nin sabit noktaları denir. f fonksiyonunun sabit noktalarının toplamı kaçtır?", "The figure shows the graph of a function f defined on [0, 6] (the corners lie on grid points). A number x with f(x) = x is called a fixed point of f. What is the sum of the fixed points of f?", "Die Abbildung zeigt den Graphen einer auf [0, 6] definierten Funktion f (die Ecken liegen auf Gitterpunkten). Eine Zahl x mit f(x) = x heißt Fixpunkt von f. Wie groß ist die Summe der Fixpunkte von f?"],
      [["Sabit noktada grafikteki noktanın ordinatı apsisine eşittir (y = x doğrusuyla kesişim).", "At a fixed point the graph's y-coordinate equals its x-coordinate (intersection with y = x).", "In einem Fixpunkt ist die y-Koordinate gleich der x-Koordinate (Schnitt mit y = x)."], ["(0, 0), (1, 1), …, (6, 6) noktaları sırayla grafikle karşılaştırılır.", "Compare the points (0, 0), (1, 1), …, (6, 6) with the graph one by one.", "Man vergleicht der Reihe nach die Punkte (0, 0), (1, 1), …, (6, 6) mit dem Graphen."], ["Grafiğin y = x doğrusunda bulunan noktalarının apsisleri toplamı {y}.", "The x-coordinates of the graph points on y = x add up to {y}.", "Die x-Koordinaten der Graphenpunkte auf y = x haben die Summe {y}."]],
      { figure: (u, f) => izgara(f, Gler(u)) }),
    K({ m: ar(20, 60), x: ar(2, 19), N: ar(101, 199) }, "(N % 2 == 1) * (m + 1 - x) + (N % 2 == 0) * x", ["(N % 2 == 1) * x + (N % 2 == 0) * (m + 1 - x)", "m - x", "m + x", "N - x"], ["2 * x != m + 1", "x < m"],
      ["Bir tiyatroda {m} koltuk 1'den {m} sayısına kadar numaralanmıştır. Sahnedeki bir oyuncu her \"değiş\" dediğinde x numaralı koltukta oturan seyirci f(x) = {=m+1} − x numaralı koltuğa geçer. {x} numaralı koltukta oturan Deniz, oyuncu {N} kez \"değiş\" dedikten sonra kaç numaralı koltukta olur?", "A theatre has {m} seats numbered 1 to {m}. Each time an actor on stage calls \"swap\", the person in seat x moves to seat f(x) = {=m+1} − x. Deniz sits in seat {x}. In which seat is Deniz after the actor has called \"swap\" {N} times?", "Ein Theater hat {m} Plätze mit den Nummern 1 bis {m}. Jedes Mal, wenn ein Schauspieler auf der Bühne „Tausch“ ruft, wechselt die Person von Platz x auf Platz f(x) = {=m+1} − x. Deniz sitzt auf Platz {x}. Auf welchem Platz sitzt Deniz, nachdem der Schauspieler {N}-mal „Tausch“ gerufen hat?"],
      [["f(f(x)) = {=m+1} − ({=m+1} − x) = x: iki çağrı sonunda herkes eski yerine döner.", "f(f(x)) = {=m+1} − ({=m+1} − x) = x: after two calls everyone is back.", "f(f(x)) = {=m+1} − ({=m+1} − x) = x: Nach zwei Rufen sitzt jeder wieder am alten Platz."], ["{N} sayısı {if:N % 2 == 1|tek|çift} olduğundan sonuç {if:N % 2 == 1|f({x})|{x}} olur.", "{N} is {if:N % 2 == 1|odd|even}, so the result is {if:N % 2 == 1|f({x})|{x}}.", "{N} ist {if:N % 2 == 1|ungerade|gerade}, also ergibt sich {if:N % 2 == 1|f({x})|{x}}."], ["Deniz'in koltuğu: {y}", "Deniz's seat: {y}", "Platz von Deniz: {y}"]],
      { yakin: true }),
    K({ a: v(2, 3, 4, 5), b: ar(1, 12) }, "b * (a * a + a + 1)", ["3 * b", "b * (a + 1)", "b * (a * a + 1)", "a * a * a * b"], [],
      ["Gerçek sayılarda f(x) = {a}x + {b} olarak tanımlanan fonksiyon için (f ∘ f ∘ f)(x) ifadesi en sade biçimde yazıldığında sabit terim kaç olur?", "For the function f(x) = {a}x + {b} on the real numbers, what is the constant term of (f ∘ f ∘ f)(x) written in simplest form?", "Für die Funktion f(x) = {a}x + {b} auf den reellen Zahlen: Wie lautet das konstante Glied von (f ∘ f ∘ f)(x) in vereinfachter Form?"],
      ["(f ∘ f)(x) = {a}({a}x + {b}) + {b} = {=a*a}x + {=a*b+b}", "(f ∘ f ∘ f)(x) = {a}({=a*a}x + {=a*b+b}) + {b} = {=a*a*a}x + {y}"],
      { figure: (u, f) => { const s = f.svg(320, 62), k = f.n(u.a) + "x + " + f.n(u.b); [0, 1, 2].forEach((j) => { const x = 34 + j * 94; s.add(f.arrow(x - 26, 30, x - 2, 30, "ln", 7), f.rect(x, 10, 66, 40, "obj"), et(f, x + 33, 35, k, { cls: "b" })); }); s.add(f.arrow(290, 30, 314, 30, "ln", 7), et(f, 10, 20, "x")); return s; } }),
  ]);

  // ---------- 2) orta ----------
  const YER7 = (u) => vals(u, "f", 7);
  // iki döngülü yer değiştirme tabloları
  const DONGU = (() => {
    const r = prng(33), R = [], cift = [[3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7], [4, 6], [6, 3], [2, 3]];
    for (let k = 0; R.length < 63 && k < 500; k++) {
      const [p, q] = cift[k % cift.length], n = p + q, m = Math.max(n, 7), yer = karistir(r, Array.from({ length: m }, (_, i) => i + 1)), fv = yer.map((_, i) => i + 1);
      const dizi = [yer.slice(0, p), yer.slice(p, n)];
      dizi.forEach((c) => c.forEach((x, i) => { fv[x - 1] = c[(i + 1) % c.length]; }));
      let ok_ = 1; for (let i = 0; i < m; i++) if (fv[i] === i + 1 && m === n) ok_ = 0;
      const y = (p * q) / ((a, b) => { while (b) [a, b] = [b, a % b]; return a; })(p, q);
      const D = [n, p * q, Math.max(p, q), m, y + p, 2 * y].filter((d, i, l) => Math.abs(d - y) > 0.04 * y && l.indexOf(d) === i);
      if (!ok_ || D.length < 4) continue;
      R.push({ m, y_: y, p, q, d1: D[0], d2: D[1], d3: D[2], d4: D[3], ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => ["f" + (i + 1), i < m ? fv[i] : 0])) });
    }
    return R;
  })();
  const FD = (u) => vals(u, "f", u.m);
  // f ∘ f tablosundan f'yi bulma (5'li döngü)
  const KARE = (() => {
    const r = prng(57), R = [];
    for (let k = 0; R.length < 60 && k < 600; k++) {
      const c = karistir(r, [1, 2, 3, 4, 5]), fv = [];
      c.forEach((x, i) => { fv[x - 1] = c[(i + 1) % 5]; });
      const g = fv.map((x) => fv[x - 1]), a = c[0], b = fv[a - 1], h = 2 + (k % 2), z = uygula((x) => g[x - 1], a, h), y = fv[z - 1];
      if (z === a || z === b) continue;
      const D = [g[z - 1], b, g[b - 1], 1, 2, 3, 4, 5].filter((d, i, l) => d !== y && l.indexOf(d) === i);
      R.push({ a, b, z, y_: y, d1: D[0], d2: D[1], d3: D[2], d4: D[3], g1: g[0], g2: g[1], g3: g[2], g4: g[3], g5: g[4] });
    }
    return R;
  })();
  // çift/tek kuralında iki basışın geriye çözülmesi
  const PAR = (() => {
    const R = [], g = (x, k) => (x % 2 ? x + k : x / 2);
    for (const k of [1, 3, 5, 7, 9]) for (let N = 4; N <= 40; N++) {
      const kok = []; for (let x = 1; x <= 400; x++) if (g(g(x, k), k) === N) kok.push(x);
      const y = kok.reduce((a, x) => a + x, 0), tek = [];
      for (let x = 1; x <= 400; x++) if (g(x, k) === N) tek.push(x);
      const tk = tek.reduce((a, x) => a + x, 0), D = [4 * N, tk, y - Math.min(...kok), 2 * tk, y + N, y - Math.max(...kok)].filter((d, i, l) => d > 0 && Math.abs(d - y) > 0.04 * y && l.indexOf(d) === i);
      if (kok.length >= 2 && D.length >= 4 && (N + k) % 4 !== 3) R.push({ k, N, y_: y, d1: D[0], d2: D[1], d3: D[2], d4: D[3], say: kok.length, kok, ara: tek });
    }
    return R.filter((_, i) => i % 2 === 0);
  })();
  kalip("mat-11-fonksiyon-yineleme-orta", 2, [
    K({ a: v(2, 3, 4), b: ar(1, 9), c: ar(3, 20) }, "c", ["a * c - b", "c + b", "a * a * c - a * b - b", "c + 1", "2 * c"], ["a * c > 2 * b", "a * a * a * c - b * (a * a + a + 1) > 0"],
      ["Bir sayı makinesi girdiyi {a} ile çarpıp {b} çıkarıyor. Makineden çıkan sayı iki kez daha makineye veriliyor ve üçüncü çıkış {=a*a*a*c - b*(a*a+a+1)} oluyor (şekil). Makineye ilk verilen sayı kaçtır?", "A number machine multiplies its input by {a} and subtracts {b}. The output is fed back twice more, and the third output is {=a*a*a*c - b*(a*a+a+1)} (see the figure). Which number was fed in first?", "Eine Zahlenmaschine multipliziert die Eingabe mit {a} und subtrahiert {b}. Die Ausgabe wird noch zweimal wieder eingegeben, und die dritte Ausgabe ist {=a*a*a*c - b*(a*a+a+1)} (siehe Abbildung). Welche Zahl wurde zuerst eingegeben?"],
      [["Sondan geriye gidilir: her adımda {b} eklenip {a} ile bölünür.", "Work backwards: at each step add {b} and divide by {a}.", "Man rechnet rückwärts: In jedem Schritt {b} addieren und durch {a} teilen."], ["İkinci çıkış: ({=a*a*a*c - b*(a*a+a+1)} + {b}) : {a} = {=a*a*c - a*b - b}", "Second output: ({=a*a*a*c - b*(a*a+a+1)} + {b}) ÷ {a} = {=a*a*c - a*b - b}", "Zweite Ausgabe: ({=a*a*a*c - b*(a*a+a+1)} + {b}) : {a} = {=a*a*c - a*b - b}"], ["Birinci çıkış: ({=a*a*c - a*b - b} + {b}) : {a} = {=a*c - b}", "First output: ({=a*a*c - a*b - b} + {b}) ÷ {a} = {=a*c - b}", "Erste Ausgabe: ({=a*a*c - a*b - b} + {b}) : {a} = {=a*c - b}"], ["İlk sayı: ({=a*c - b} + {b}) : {a} = {y}", "First number: ({=a*c - b} + {b}) ÷ {a} = {y}", "Erste Zahl: ({=a*c - b} + {b}) : {a} = {y}"]],
      { figure: (u, f) => { const s = f.svg(320, 62), N = u.a ** 3 * u.c - u.b * (u.a * u.a + u.a + 1); s.add(et(f, 14, 35, "?")); [0, 1, 2].forEach((j) => { const x = 52 + j * 76; s.add(f.arrow(x - 24, 30, x - 2, 30, "ln", 7), f.rect(x, 10, 52, 40, "obj"), et(f, x + 26, 35, "×" + f.n(u.a) + ", −" + f.n(u.b), { size: 12, cls: "b" })); }); s.add(f.arrow(258, 30, 282, 30, "ln", 7), et(f, 300, 35, f.n(N))); return s; } }),
    K({ a: v(2, 3, 4, 5), p: ar(2, 12), q: ar(1, 15) }, "a * q - p * (a - 1)", ["a * q + p * (a - 1)", "(a - 1) * q + p", "a * q - p", "a * a * q - p * (a * a - 1)"], ["q > p", "q <= 2 * p + 6"],
      ["Doğrusal f fonksiyonu artandır ve f({p}) = {p} eşitliğini sağlar; yani {p} sayısı f'nin sabit noktasıdır. Ayrıca (f ∘ f)(0) = −{=p*(a*a-1)} veriliyor. f({q}) kaçtır?", "The linear function f is increasing and satisfies f({p}) = {p}, so {p} is a fixed point of f. Also, (f ∘ f)(0) = −{=p*(a*a-1)}. What is f({q})?", "Die lineare Funktion f ist streng monoton wachsend und erfüllt f({p}) = {p}, also ist {p} ein Fixpunkt von f. Außerdem gilt (f ∘ f)(0) = −{=p*(a*a-1)}. Wie groß ist f({q})?"],
      [["f(x) = mx + n (m > 0); f({p}) = {p} eşitliğinden n = {p}(1 − m).", "f(x) = mx + n (m > 0); from f({p}) = {p} we get n = {p}(1 − m).", "f(x) = mx + n (m > 0); aus f({p}) = {p} folgt n = {p}(1 − m)."], ["f(f(0)) = f(n) = mn + n = n(m + 1) = {p}(1 − m²) = −{=p*(a*a-1)} ⇒ m² = {=a*a}, m = {a}", "f(f(0)) = f(n) = mn + n = n(m + 1) = {p}(1 − m²) = −{=p*(a*a-1)} ⇒ m² = {=a*a}, m = {a}", "f(f(0)) = f(n) = mn + n = n(m + 1) = {p}(1 − m²) = −{=p*(a*a-1)} ⇒ m² = {=a*a}, m = {a}"], "f(x) = {a}x − {=p*(a-1)} ⇒ f({q}) = {y}"], { eksi: false }),
    K({ i: ar(1, DONGU.length), ...sutun(DONGU, ["m", "y_", "p", "q", "d1", "d2", "d3", "d4", ...diz(12, "f")]) }, "y_", ["d1", "d2", "d3", "d4"], [],
      ["Bir sınıfta {m} öğrenci 1'den {m} sayısına kadar numaralı sandalyelerde oturuyor. Her zil çaldığında x numaralı sandalyedeki öğrenci, tablodaki f(x) numaralı sandalyeye geçiyor. Zil en az kaç kez çalınca bütün öğrenciler ilk kez aynı anda başlangıçtaki sandalyelerine döner?", "In a class {m} pupils sit on chairs numbered 1 to {m}. Each time the bell rings, the pupil on chair x moves to chair f(x) given in the table. After how many rings, at the earliest, are all pupils back on their starting chairs at the same time?", "In einer Klasse sitzen {m} Schüler auf Stühlen mit den Nummern 1 bis {m}. Bei jedem Klingeln wechselt der Schüler von Stuhl x auf den Stuhl f(x) aus der Tabelle. Nach wie vielen Klingelzeichen sitzen frühestens alle gleichzeitig wieder auf ihren Anfangsstühlen?"],
      [["Tablodan döngüler izlenir: bir numaradan başlanıp başa dönene kadar f uygulanır.", "Follow the cycles in the table: apply f from a number until you return to it.", "Man verfolgt die Kreisläufe in der Tabelle: f so lange anwenden, bis man wieder am Start ist."], ["Döngü uzunlukları {p} ve {q}{if:m > p + q| (kalan sandalyeler yerinden kımıldamaz)|}.", "The cycle lengths are {p} and {q}{if:m > p + q| (the other chairs stay where they are)|}.", "Die Kreisläufe haben die Längen {p} und {q}{if:m > p + q| (die übrigen Stühle bleiben gleich)|}."], ["En küçük ortak kat: {y}", "Least common multiple: {y}", "Kleinstes gemeinsames Vielfaches: {y}"]],
      { figure: (u, f) => tablo(f, [["x", ...Array.from({ length: u.m }, (_, i) => i + 1)], ["f(x)", ...FD(u)]]) }),
    K({ i: ar(1, PAR.length), ...sutun(PAR, ["k", "N", "y_", "d1", "d2", "d3", "d4"]) }, "y_", ["d1", "d2", "d3", "d4"], [],
      ["Pozitif tam sayılarda f(x) fonksiyonu, x çift ise x/2, x tek ise x + {k} olarak tanımlanıyor (şekil). f(f(x)) = {N} eşitliğini sağlayan bütün x sayılarının toplamı kaçtır?", "For positive integers the function f is defined by f(x) = x/2 if x is even and f(x) = x + {k} if x is odd (see the figure). What is the sum of all x with f(f(x)) = {N}?", "Für positive ganze Zahlen ist f(x) = x/2, falls x gerade ist, und f(x) = x + {k}, falls x ungerade ist (siehe Abbildung). Wie groß ist die Summe aller x mit f(f(x)) = {N}?"],
      [["Geriye gidilir: f(u) = {N} eşitliğini sağlayan u değerleri {if:(N - k) > 0 && (N - k) % 2 == 1|{=2*N} (çift) ve {=N-k} (tek)|yalnız {=2*N} (çift)}.", "Work backwards: the values u with f(u) = {N} are {if:(N - k) > 0 && (N - k) % 2 == 1|{=2*N} (even) and {=N-k} (odd)|only {=2*N} (even)}.", "Rückwärts: Die Werte u mit f(u) = {N} sind {if:(N - k) > 0 && (N - k) % 2 == 1|{=2*N} (gerade) und {=N-k} (ungerade)|nur {=2*N} (gerade)}."], ["Her u için f(x) = u eşitliği çözülür: çift x = 2u; u − {k} tek ve pozitifse x = u − {k} de olur.", "Then solve f(x) = u for each u: even x = 2u; also x = u − {k} if u − {k} is positive and odd.", "Dann löst man f(x) = u für jedes u: gerades x = 2u; außerdem x = u − {k}, falls u − {k} positiv und ungerade ist."], ["Bulunan x sayılarının toplamı {y}", "Sum of the x found: {y}", "Summe der gefundenen x: {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 122); s.add(et(f, 22, 60, "x"), f.arrow(34, 55, 70, 55, "ln", 8), f.poly([[120, 24], [168, 55], [120, 86], [72, 55]], "obj"), et(f, 120, 59, f.t({ tr: "çift mi?", en: "even?", de: "gerade?" }), { size: 12 }), f.arrow(168, 55, 208, 55, "ln", 8), et(f, 190, 44, f.t({ tr: "evet", en: "yes", de: "ja" }), { size: 12 }), f.rect(210, 36, 72, 38, "obj"), et(f, 246, 60, "x/2", { cls: "b" }), f.line(120, 86, 120, 98, "ln"), f.arrow(120, 98, 208, 98, "ln", 8), et(f, 152, 113, f.t({ tr: "hayır", en: "no", de: "nein" }), { size: 12 }), f.rect(210, 82, 72, 30, "obj"), et(f, 246, 102, "x + " + f.n(u.k), { cls: "b" })); return s; } }),
    K({ i: ar(1, KARE.length), ...sutun(KARE, ["a", "b", "z", "y_", "d1", "d2", "d3", "d4", "g1", "g2", "g3", "g4", "g5"]) }, "y_", ["d1", "d2", "d3", "d4"], [],
      ["f, A = &#123;1, 2, 3, 4, 5&#125; kümesinden A kümesine bire bir ve örten bir fonksiyondur. Tabloda yalnız f ∘ f fonksiyonunun değerleri verilmiştir ve f({a}) = {b} olduğu biliniyor. f({z}) kaçtır?", "f is a one-to-one and onto function from A = &#123;1, 2, 3, 4, 5&#125; to A. The table gives only the values of f ∘ f, and it is known that f({a}) = {b}. What is f({z})?", "f ist eine bijektive Funktion von A = &#123;1, 2, 3, 4, 5&#125; nach A. Die Tabelle gibt nur die Werte von f ∘ f an, und es ist f({a}) = {b}. Wie groß ist f({z})?"],
      [["f(f(f(x))) iki biçimde yazılır: f((f ∘ f)(x)) = (f ∘ f)(f(x)).", "f(f(f(x))) can be read two ways: f((f ∘ f)(x)) = (f ∘ f)(f(x)).", "f(f(f(x))) lässt sich zweifach lesen: f((f ∘ f)(x)) = (f ∘ f)(f(x))."], ["Buna göre f({a}) = {b} bilinirken f((f ∘ f)({a})) = (f ∘ f)({b}) olur; aynı işlem sürdürülür.", "Hence from f({a}) = {b} we get f((f ∘ f)({a})) = (f ∘ f)({b}); repeat this.", "Aus f({a}) = {b} folgt also f((f ∘ f)({a})) = (f ∘ f)({b}); das wiederholt man."], ["f({z}) = {y}", "f({z}) = {y}", "f({z}) = {y}"]],
      { yakin: true, figure: (u, f) => tablo(f, [["x", 1, 2, 3, 4, 5], ["(f∘f)(x)", u.g1, u.g2, u.g3, u.g4, u.g5]]) }),
  ]);

  // ---------- 3) zor ----------
  const DONGU8 = [4, 16, 37, 58, 89, 145, 42, 20];
  const kareTop = (n) => String(n).split("").reduce((t, c) => t + c * c, 0);
  const BASLA = (() => {
    const R = [];
    for (let s = 2; s < 100; s++) { let x = s, t = 0; while (!DONGU8.includes(x) && x !== 1 && t < 30) { x = kareTop(x); t++; } if (x !== 1 && t >= 1 && t <= 9) R.push({ s, e: (DONGU8.indexOf(x) - t + 800) % 8, t }); }
    return R;
  })();
  const DON = (k) => `pick(1 + (e + N + ${k}) % 8, ${DONGU8.join(", ")})`;
  // tahta üzerinde ilerleyen piyon
  const TAHTA = (() => {
    const r = prng(5), R = [], g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
    for (let k = 0; R.length < 80 && k < 3000; k++) {
      const m = 12 + Math.floor(r() * 9), a = 3 + Math.floor(r() * (m - 5)), s = 1 + Math.floor(r() * m), t = 1 + Math.floor(r() * m);
      if (g(m, a) !== 1 || s === t) continue;
      let n = 1; while (((s - 1 + n * a) % m) + 1 !== t) n++;
      if (n < 3 || n * a < 2 * m) continue;
      const y = n * a, D = [(t - s + m) % m, n, (n - 1) * a, (n + 1) * a, y - m].filter((d, i, l) => d > 0 && Math.abs(d - y) > 0.04 * y && l.indexOf(d) === i);
      if (D.length < 4) continue;
      R.push({ m, a, s, t, n, y_: y, d1: D[0], d2: D[1], d3: D[2], d4: D[3] });
    }
    return R;
  })();
  const tahta = (f, m, s0, t0) => {
    const yakin = (i) => (i === t0 && [1, m - 1].includes(Math.abs(s0 - t0)) ? 15 : 0); // komşu karelerde iki yazı üst üste binmesin
    const s = f.svg(250, 250), cx = 125, cy = 125, R = 100;
    for (let i = 1; i <= m; i++) {
      const q = ((i - 1) / m) * 2 * Math.PI - Math.PI / 2, x = cx + R * Math.cos(q), y = cy + R * Math.sin(q);
      s.add(f.circle(x, y, 13, i === s0 || i === t0 ? "liq" : "obj"), f.circle(x, y, 13, "thin"), et(f, x, y + 4.5, f.n(i), { size: 12, cls: i === s0 || i === t0 ? "b" : "" }));
      if (i === s0 || i === t0) s.add(et(f, cx + (R - 38 - yakin(i)) * Math.cos(q), cy + (R - 34 - yakin(i)) * Math.sin(q) + 4, f.t(i === s0 ? { tr: "baş", en: "start", de: "Start" } : { tr: "hedef", en: "goal", de: "Ziel" }), { size: 12 }));
    }
    const yay = []; for (let k = 0; k <= 30; k++) { const q = ((-120 + k * 8) * Math.PI) / 180; yay.push([cx + 30 * Math.cos(q), cy + 30 * Math.sin(q)]); }
    s.add(f.polyline(yay.slice(0, 29), "ln"), f.arrow(...yay[26], ...yay[30], "ln", 9));
    return s;
  };
  kalip("mat-11-fonksiyon-yineleme-zor", 3, [
    K({ i: ar(1, BASLA.length), s: sec(BASLA.map((x) => x.s)), e: sec(BASLA.map((x) => x.e)), N: ar(2001, 2099) }, DON(0), [DON(1), DON(7), DON(2), DON(4)], [],
      ["f fonksiyonu pozitif bir tam sayıyı rakamlarının kareleri toplamına eşliyor; örneğin f(23) = 2² + 3² = 13. f¹ = f ve fⁿ⁺¹ = f ∘ fⁿ olmak üzere f<sup>{N}</sup>({s}) kaçtır?", "The function f maps a positive integer to the sum of the squares of its digits; for example f(23) = 2² + 3² = 13. With f¹ = f and fⁿ⁺¹ = f ∘ fⁿ, what is f<sup>{N}</sup>({s})?", "Die Funktion f ordnet einer positiven ganzen Zahl die Summe der Quadrate ihrer Ziffern zu; z. B. f(23) = 2² + 3² = 13. Mit f¹ = f und fⁿ⁺¹ = f ∘ fⁿ: Wie groß ist f<sup>{N}</sup>({s})?"],
      [["{s} sayısından başlayıp f art arda uygulanınca sonunda şu döngüye girilir: 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 (uzunluk 8).", "Applying f repeatedly from {s} eventually enters the cycle 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 (length 8).", "Wiederholtes Anwenden ab {s} führt schließlich in den Kreislauf 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 (Länge 8)."], ["Döngüye girdikten sonra {N} sayısı 8 ile bölümünden kalana göre yer belirlenir; 8 adımda bir aynı sayı gelir.", "Once inside the cycle the position repeats every 8 steps, so only {N} modulo 8 matters.", "Im Kreislauf wiederholt sich der Wert alle 8 Schritte; es zählt also nur {N} modulo 8."], "f<sup>{N}</sup>({s}) = {y}"],
      { yakin: true, figure: (u, f) => { const s = f.svg(300, 76); s.add(et(f, 26, 44, f.n(u.s)), f.arrow(46, 38, 90, 38, "ln", 8), f.rect(92, 16, 130, 46, "obj"), et(f, 157, 44, f.t({ tr: "rakam kareleri", en: "digit squares", de: "Ziffernquadrate" }), { size: 12, cls: "b" }), f.arrow(224, 38, 268, 38, "ln", 8), et(f, 284, 44, "?")); return s; } }),
    K({ b: v(10, 12, 15, 20, 25, 30, 40, 50), D: ar(40, 600), e: ar(2, 9) }, "floor(ln(D / e) / ln(2)) + 1", ["floor(ln(D / e) / ln(2))", "floor(ln(D / e) / ln(2)) + 2", "floor(ln((2 * b + D) / (2 * b + e)) / ln(2)) + 1", "floor(ln(D / e) / ln(2)) + 3", "floor(ln(D) / ln(2)) + 1"], ["abs(ln(D / e) / ln(2) - round(ln(D / e) / ln(2))) > 0.001", "D > 5 * e"],
      ["Bir su deposunda {=2*b+D} L su vardır. Her gün önce depodaki suyun yarısı kullanılıyor, ardından depoya {b} L su ekleniyor (şekil). Depodaki su miktarı ilk kez kaçıncı günün sonunda {=2*b+e} L'den az olur?", "A water tank holds {=2*b+D} L. Each day half of the water is used first, then {b} L are added (see the figure). At the end of which day is the amount of water for the first time less than {=2*b+e} L?", "Ein Wassertank enthält {=2*b+D} L. Jeden Tag wird zuerst die Hälfte des Wassers verbraucht, dann werden {b} L nachgefüllt (siehe Abbildung). Am Ende welches Tages sind erstmals weniger als {=2*b+e} L im Tank?"],
      [["Bir gün f(x) = x/2 + {b} dönüşümüdür; f(x) = x eşitliğinden değişmeyen miktar {=2*b} L bulunur.", "One day is f(x) = x/2 + {b}; f(x) = x gives the unchanging amount {=2*b} L.", "Ein Tag ist f(x) = x/2 + {b}; f(x) = x liefert die unveränderliche Menge {=2*b} L."], ["f(x) − {=2*b} = (x − {=2*b}) / 2: fazlalık {D} L iken her gün yarıya iner.", "f(x) − {=2*b} = (x − {=2*b}) / 2: the excess, initially {D} L, halves every day.", "f(x) − {=2*b} = (x − {=2*b}) / 2: Der Überschuss, anfangs {D} L, halbiert sich täglich."], ["{D}/2ⁿ < {e} eşitsizliğini sağlayan en küçük n = {y}", "The smallest n with {D}/2ⁿ < {e} is {y}", "Das kleinste n mit {D}/2ⁿ < {e} ist {y}"]],
      { yakin: true, figure: (u, f) => { const s = f.svg(300, 130); s.add(f.rect(20, 14, 110, 100, "ln thick"), f.rect(20, 44, 110, 70, "liq"), f.rect(20, 44, 110, 70, "ln"), et(f, 75, 82, f.n(2 * u.b + u.D) + " L", { cls: "b" }), f.arrow(140, 92, 196, 92, "ln", 8), et(f, 228, 96, "× 1/2", { cls: "b" }), f.arrow(196, 30, 134, 30, "ln", 8), et(f, 228, 34, "+ " + f.n(u.b) + " L", { cls: "b" })); return s; } }),
    K({ L: v(6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48), r: v(1, 2, 3), p: "pick(r, L / 3, L / 2, 2 * L / 3)", x1: "L * (L / (L - p)) / (1 + (L / p) * (L / (L - p)))", x2: "x1 * L / p", xs: "L * L / (2 * L - p)" }, "x1 + x2", ["x1 + x2 + xs", "xs", "x2", "L", "x1"], ["r != 2 || L % 2 == 0"],
      ["Şekilde f: [0, {L}] → [0, {L}] fonksiyonunun iki doğru parçasından oluşan grafiği verilmiştir: (0, 0), ({p}, {L}) ve ({L}, 0) noktaları birleştirilmiştir. f(f(x)) = x eşitliğini sağlayan, fakat f(x) = x eşitliğini sağlamayan x sayılarının toplamı kaçtır?", "The figure shows the graph of f: [0, {L}] → [0, {L}], made of two segments joining (0, 0), ({p}, {L}) and ({L}, 0). What is the sum of all x with f(f(x)) = x but f(x) ≠ x?", "Die Abbildung zeigt den Graphen von f: [0, {L}] → [0, {L}] aus zwei Strecken durch (0, 0), ({p}, {L}) und ({L}, 0). Wie groß ist die Summe aller x mit f(f(x)) = x, aber f(x) ≠ x?"],
      [["f(f(x)) = x ama f(x) ≠ x ise x ve y = f(x) birbirine eşlenir: f(x) = y, f(y) = x; biri sol parçada, öteki sağ parçada olur.", "If f(f(x)) = x but f(x) ≠ x, then x and y = f(x) swap: f(x) = y, f(y) = x; one lies on the left segment, the other on the right.", "Ist f(f(x)) = x, aber f(x) ≠ x, so vertauschen x und y = f(x): f(x) = y, f(y) = x; eines liegt links, das andere rechts."], ["Sol parça y = {=L/p:k}·x, sağ parça y = {=L/(L-p):k}·({L} − x). x = {=x1:k} ve y = {=x2:k} bulunur.", "Left segment y = {=L/p:k}·x, right segment y = {=L/(L-p):k}·({L} − x). This gives x = {=x1:k} and y = {=x2:k}.", "Links y = {=L/p:k}·x, rechts y = {=L/(L-p):k}·({L} − x). Daraus x = {=x1:k} und y = {=x2:k}."], "{=x1:k} + {=x2:k} = {y:k}"],
      { kesir: true, decimals: 6, yakin: true, figure: (u, f) => { const s = f.svg(270, 232), X = (t) => 40 + (t / u.L) * 200, Y = (t) => 200 - (t / u.L) * 170; s.add(f.arrow(40, 200, 258, 200, "thin", 7), f.arrow(40, 200, 40, 14, "thin", 7), et(f, 262, 195, "x", { size: 12, cls: "mut" }), et(f, 49, 12, "y", { size: 12, cls: "mut", a: "start" }), f.line(X(u.p), Y(u.L), X(u.p), Y(0), "dash"), f.line(X(0), Y(u.L), X(u.p), Y(u.L), "dash"), f.line(X(0), Y(0), X(u.p), Y(u.L), "plot"), f.line(X(u.p), Y(u.L), X(u.L), Y(0), "plot"), et(f, X(u.p), 217, f.n(u.p), { size: 12 }), et(f, X(u.L), 217, f.n(u.L), { size: 12 }), et(f, 33, Y(u.L) + 4, f.n(u.L), { size: 12, a: "end" }), et(f, 33, 214, "O", { size: 12 })); return s; } }),
    K({ i: ar(1, TAHTA.length), ...sutun(TAHTA, ["m", "a", "s", "t", "n", "y_", "d1", "d2", "d3", "d4"]) }, "y_", ["d1", "d2", "d3", "d4"], [],
      ["Bir oyun tahtasında {m} kare halka biçiminde dizilmiş ve 1'den {m} sayısına kadar numaralanmıştır (şekil). x numaralı karedeki piyon her turda {a} kare ileri gider; {m} numaralı kareyi geçince 1'den devam eder. Piyon {s} numaralı kareden başlıyor. İlk kez {t} numaralı karede durduğunda toplam kaç kare ilerlemiş olur?", "A board has {m} squares arranged in a ring and numbered 1 to {m} (see the figure). In each turn the piece moves {a} squares forward; after square {m} it continues with 1. It starts on square {s}. How many squares has it moved in total when it first stops on square {t}?", "Ein Spielbrett hat {m} ringförmig angeordnete Felder mit den Nummern 1 bis {m} (siehe Abbildung). In jeder Runde rückt die Figur {a} Felder vor; nach Feld {m} geht es bei 1 weiter. Sie startet auf Feld {s}. Wie viele Felder ist sie insgesamt gezogen, wenn sie erstmals auf Feld {t} stehen bleibt?"],
      [["Bir tur f(x) = x + {a} (sonuç {m} sayısını aşarsa {m} çıkarılır) dönüşümüdür.", "A turn is f(x) = x + {a} (subtract {m} if the result exceeds {m}).", "Eine Runde ist f(x) = x + {a} (ist das Ergebnis größer als {m}, subtrahiert man {m})."], ["f art arda uygulanınca {s} sayısından ilk kez {t} sayısına {n}. turda ulaşılır.", "Applying f repeatedly from {s}, the number {t} is first reached on turn {n}.", "Wiederholtes Anwenden ab {s} erreicht {t} erstmals in Runde {n}."], "{n} · {a} = {y}"],
      { yakin: true, figure: (u, f) => tahta(f, u.m, u.s, u.t) }),
    K({ d: ar(5, 29), s: ar(40, 400), N: ar(1001, 2999), r: "s % d", q: "floor(s / d)" }, "pick(1 + (N - q) % 2, r, d - r)", ["pick(1 + (N - q) % 2, d - r, r)", "d", "r + d", "s - d", "2 * d - r"], ["r > 0", "2 * r != d", "q >= 3"],
      ["f(x) = |x − {d}| fonksiyonu art arda uygulanıyor: f¹ = f ve fⁿ⁺¹ = f ∘ fⁿ. f<sup>{N}</sup>({s}) kaçtır?", "The function f(x) = |x − {d}| is applied repeatedly: f¹ = f and fⁿ⁺¹ = f ∘ fⁿ. What is f<sup>{N}</sup>({s})?", "Die Funktion f(x) = |x − {d}| wird wiederholt angewendet: f¹ = f und fⁿ⁺¹ = f ∘ fⁿ. Wie groß ist f<sup>{N}</sup>({s})?"],
      [["x > {d} iken f her adımda {d} çıkarır: {q} adım sonra {s} − {q}·{d} = {r} elde edilir.", "While x > {d}, f subtracts {d}: after {q} steps we have {s} − {q}·{d} = {r}.", "Solange x > {d} ist, subtrahiert f den Wert {d}: Nach {q} Schritten erhält man {s} − {q}·{d} = {r}."], ["Sonra değerler {r} ve {d} − {r} = {=d-r} arasında gidip gelir.", "Then the values alternate between {r} and {d} − {r} = {=d-r}.", "Danach wechseln die Werte zwischen {r} und {d} − {r} = {=d-r}."], ["Kalan adım sayısı {N} − {q} = {=N-q} ({if:(N - q) % 2 == 0|çift|tek}) ⇒ {y}", "Remaining steps {N} − {q} = {=N-q} ({if:(N - q) % 2 == 0|even|odd}) ⇒ {y}", "Restschritte {N} − {q} = {=N-q} ({if:(N - q) % 2 == 0|gerade|ungerade}) ⇒ {y}"]],
      { yakin: true }),
  ]);

  // ---------- 4) açık uçlu ----------
  // kuyruklu döngü tabloları
  const KUYRUK = (() => {
    const r = prng(71), R = [];
    for (let k = 0; R.length < 48; k++) {
      const c = 3 + (k % 3), kuy = 2 + Math.floor(r() * 2), yan = Math.min(1 + Math.floor(r() * 2), 9 - c - kuy), n = c + kuy + yan, lab = karistir(r, Array.from({ length: n }, (_, i) => i + 1)), kenar = [];
      for (let i = 0; i < c; i++) kenar[i] = (i + 1) % c;
      for (let i = 0; i < kuy; i++) kenar[c + i] = i === 0 ? 0 : c + i - 1;
      for (let i = 0; i < yan; i++) kenar[c + kuy + i] = i === 0 ? Math.floor(c / 2) : c + kuy + i - 1;
      const fv = []; kenar.forEach((j, i) => { fv[lab[i] - 1] = lab[j]; });
      const a = lab[c + kuy - 1], N = 100 + Math.floor(r() * 1900), son = uygula((x) => fv[x - 1], a, 100 + ((N - 100) % (c * 1)));
      R.push({ c, kuy, yan, n, a, N, ff: fv[fv[a - 1] - 1], son, ...Object.fromEntries(Array.from({ length: 9 }, (_, i) => ["l" + (i + 1), i < n ? lab[i] : 0])), ...Object.fromEntries(Array.from({ length: 9 }, (_, i) => ["f" + (i + 1), i < n ? fv[i] : 0])) });
    }
    return R;
  })();
  const kuyrukSema = (f, u) => {
    const { c, kuy, yan } = u, yer = [], kenar = [], cx = 170, cy = 92, R = 44;
    for (let i = 0; i < c; i++) { const q = Math.PI + (i * 2 * Math.PI) / c; yer.push([cx + R * Math.cos(q), cy + R * Math.sin(q)]); kenar.push((i + 1) % c); }
    for (let i = 0; i < kuy; i++) { yer.push([cx - R - 36 * (i + 1), cy + (i % 2 ? -28 : 24)]); kenar.push(i === 0 ? 0 : c + i - 1); }
    const b = Math.floor(c / 2), bx = yer[b][0];
    for (let i = 0; i < yan; i++) { yer.push([bx + 48 + 40 * i, yer[b][1] + (i % 2 ? 30 : -24)]); kenar.push(i === 0 ? b : c + kuy + i - 1); }
    return sema(f, 330, 180, yer, kenar, vals(u, "l", u.n));
  };
  yazili("yazili-mat-11-fonksiyon-yineleme", 2, [
    { vars: { i: ar(1, KUYRUK.length), ...sutun(KUYRUK, ["c", "kuy", "yan", "n", "a", "N", "ff", "son", ...diz(9, "l"), ...diz(9, "f")]) },
      text: ["Şekildeki ok şeması, 1'den {n} sayısına kadar olan sayılar kümesinden yine bu kümeye tanımlı f fonksiyonunu gösteriyor.", "The arrow diagram shows a function f from the set of numbers 1 to {n} into the same set.", "Das Pfeildiagramm zeigt eine Funktion f von der Menge der Zahlen 1 bis {n} in dieselbe Menge."],
      figure: (u, f) => kuyrukSema(f, u),
      parts: [
        M("", "ff", 0, ["(f ∘ f)({a}) kaçtır?", "What is (f ∘ f)({a})?", "Wie groß ist (f ∘ f)({a})?"], ["{a} sayısından iki ok ilerlenir: (f ∘ f)({a}) = {ff}.", "Two arrow steps from {a}: (f ∘ f)({a}) = {ff}.", "Zwei Pfeilschritte von {a}: (f ∘ f)({a}) = {ff}."]),
        M("", "c", 0, ["fⁿ(x) = x eşitliğini bir n ≥ 1 için sağlayan kaç farklı x vardır?", "For how many different x does fⁿ(x) = x hold for some n ≥ 1?", "Für wie viele verschiedene x gilt fⁿ(x) = x für ein n ≥ 1?"], ["Yalnız döngü üzerindeki sayılar kendine döner; döngüde {c} sayı vardır.", "Only the numbers on the cycle return to themselves; the cycle has {c} numbers.", "Nur die Zahlen auf dem Kreislauf kehren zu sich zurück; er enthält {c} Zahlen."]),
        M("", "son", 0, ["f<sup>{N}</sup>({a}) kaçtır? (f¹ = f, fⁿ⁺¹ = f ∘ fⁿ)", "What is f<sup>{N}</sup>({a})? (f¹ = f, fⁿ⁺¹ = f ∘ fⁿ)", "Wie groß ist f<sup>{N}</sup>({a})? (f¹ = f, fⁿ⁺¹ = f ∘ fⁿ)"], ["{a} sayısından {kuy} adım sonra döngüye girilir ve döngü {c} adımda bir yinelenir; {N} − {kuy} = {=N-kuy}, bunun {c} ile bölümünden kalan {=(N-kuy)%c} olduğundan döngüye giriş noktasından {=(N-kuy)%c} adım ilerlenir: {son}.", "From {a} the cycle is entered after {kuy} steps and repeats every {c} steps; {N} − {kuy} = {=N-kuy} leaves remainder {=(N-kuy)%c} on division by {c}, so move {=(N-kuy)%c} steps from the entry point: {son}.", "Von {a} aus erreicht man nach {kuy} Schritten den Kreislauf, der sich alle {c} Schritte wiederholt; {N} − {kuy} = {=N-kuy} lässt bei Division durch {c} den Rest {=(N-kuy)%c}, also geht man vom Eintrittspunkt {=(N-kuy)%c} Schritte weiter: {son}."]),
      ] },
    { vars: { m: ar(20, 40), k: ar(3, 15), p: ar(2, 19), c: ar(2, 19) }, where: ["p != c", "k < m"],
      text: ["Bir şifreleme düzeninde semboller 1'den {m} sayısına kadar numaralıdır. f(x) = {=m+1} − x sırayı ters çevirir. g(x) ise x + {k} sayısıdır; sonuç {m} sayısını aşarsa {m} çıkarılır. Bir sembol x, h = g ∘ f kuralıyla şifrelenir (şekil).", "In a cipher the symbols are numbered 1 to {m}. f(x) = {=m+1} − x reverses the order. g(x) is x + {k}; if the result exceeds {m}, subtract {m}. A symbol x is encrypted by h = g ∘ f (see the figure).", "In einem Chiffrierverfahren sind die Zeichen von 1 bis {m} nummeriert. f(x) = {=m+1} − x kehrt die Reihenfolge um. g(x) ist x + {k}; ist das Ergebnis größer als {m}, subtrahiert man {m}. Ein Zeichen x wird mit h = g ∘ f verschlüsselt (siehe Abbildung)."],
      figure: (u, f) => { const s = f.svg(300, 62); s.add(et(f, 14, 34, "x"), f.arrow(26, 30, 62, 30, "ln", 8), f.rect(64, 10, 76, 40, "obj"), et(f, 102, 35, "f", { cls: "b" }), f.arrow(142, 30, 178, 30, "ln", 8), f.rect(180, 10, 76, 40, "obj"), et(f, 218, 35, "g", { cls: "b" }), f.arrow(258, 30, 288, 30, "ln", 8), et(f, 296, 34, "?")); return s; },
      parts: [
        M("", "((m + 1 - p + k - 1) % m) + 1", 0, ["{p} numaralı sembol şifrelenince kaç numaralı sembol olur?", "Into which symbol number is symbol {p} encrypted?", "In welches Zeichen wird Zeichen {p} verschlüsselt?"], ["f({p}) = {=m+1-p} olur; g ile {k} eklenip gerekirse {m} çıkarılır: {=((m+1-p+k-1)%m)+1}.", "f({p}) = {=m+1-p}; g adds {k}, subtracting {m} if needed: {=((m+1-p+k-1)%m)+1}.", "f({p}) = {=m+1-p}; g addiert {k} und subtrahiert notfalls {m}: {=((m+1-p+k-1)%m)+1}."]),
        M("", "((m + 1 - c + k - 1) % m) + 1", 0, ["Şifresi {c} olan sembol kaç numaralıdır?", "Which symbol has the code {c}?", "Welches Zeichen hat den Code {c}?"], ["Geriye gidilir: f(x) = g⁻¹({c}), yani {c} sayısından {k} geri gidilip (gerekirse {m} eklenir) sıra ters çevrilir; h(h(x)) = x olduğundan sonuç h({c}) = {=((m+1-c+k-1)%m)+1}.", "Work backwards: go {k} back from {c} (adding {m} if needed) and reverse the order; since h(h(x)) = x the result is h({c}) = {=((m+1-c+k-1)%m)+1}.", "Rückwärts: von {c} um {k} zurückgehen (notfalls {m} addieren) und die Reihenfolge umkehren; wegen h(h(x)) = x ist das Ergebnis h({c}) = {=((m+1-c+k-1)%m)+1}."]),
        M("", "(m % 2 == 1) + (m % 2 == 0) * (k % 2 == 1) * 2", 0, ["Şifrelenince değişmeyen kaç sembol vardır?", "How many symbols stay unchanged after encryption?", "Wie viele Zeichen bleiben bei der Verschlüsselung unverändert?"], ["h(x) = x için {=m+1} − x + {k} sayısı x ile ya aynı olmalı ya da ondan {m} fazla olmalıdır: 2x = {=m+1+k} ya da 2x = {=k+1}. 1 ile {m} arasında tam sayı çözümler sayılır: {=(m%2==1)+(m%2==0)*(k%2==1)*2}.", "h(x) = x needs {=m+1} − x + {k} to equal x or x + {m}: 2x = {=m+1+k} or 2x = {=k+1}. Count the integer solutions between 1 and {m}: {=(m%2==1)+(m%2==0)*(k%2==1)*2}.", "Für h(x) = x muss {=m+1} − x + {k} gleich x oder x + {m} sein: 2x = {=m+1+k} oder 2x = {=k+1}. Man zählt die ganzzahligen Lösungen zwischen 1 und {m}: {=(m%2==1)+(m%2==0)*(k%2==1)*2}."]),
      ] },
    { vars: { b: ar(10, 60), m: ar(3, 30), t: ar(3, 40) }, where: ["4 * m != 2 * b", "abs(t - 2 * b) >= 2", "8 * t > 14 * b", "8 * t - 14 * b != 4 * m", "8 * t <= 600"],
      text: ["Bir oyunda karakterin enerjisi her turda yarıya iniyor, ardından {b} puan ekleniyor; yani bir tur f(x) = x/2 + {b} kuralıdır (şekil).", "In a game the character's energy is halved in each round and then {b} points are added, so one round is f(x) = x/2 + {b} (see the figure).", "In einem Spiel wird die Energie einer Figur in jeder Runde halbiert, danach kommen {b} Punkte dazu; eine Runde ist also f(x) = x/2 + {b} (siehe Abbildung)."],
      figure: (u, f) => makine(f, "x", "x/2 + " + f.n(u.b)),
      parts: [
        M(["puan", "points", "Punkte"], "m + 3 * b / 2", 1, ["Enerjisi {=4*m} olan karakterin iki tur sonraki enerjisi kaç puandır?", "A character has {=4*m} energy. How much is it after two rounds?", "Eine Figur hat {=4*m} Energie. Wie viel ist es nach zwei Runden?"], ["1. tur: {=4*m} : 2 + {b} = {=2*m+b}; 2. tur: {=2*m+b} : 2 + {b} = {=m+3*b/2}.", "Round 1: {=4*m} ÷ 2 + {b} = {=2*m+b}; round 2: {=2*m+b} ÷ 2 + {b} = {=m+3*b/2}.", "Runde 1: {=4*m} : 2 + {b} = {=2*m+b}; Runde 2: {=2*m+b} : 2 + {b} = {=m+3*b/2}."]),
        M(["puan", "points", "Punkte"], "2 * b", 0, ["Hangi enerji değeri turlar boyunca hiç değişmez?", "Which energy value never changes from round to round?", "Welcher Energiewert bleibt von Runde zu Runde unverändert?"], ["f(x) = x ise x/2 + {b} = x, buradan x/2 = {b} ve x = {=2*b}.", "f(x) = x means x/2 + {b} = x, so x/2 = {b} and x = {=2*b}.", "f(x) = x bedeutet x/2 + {b} = x, also x/2 = {b} und x = {=2*b}."]),
        M(["puan", "points", "Punkte"], "8 * t - 14 * b", 0, ["Üç tur sonunda enerjisi {t} olan karakter oyuna kaç puanla başlamıştır?", "A character has {t} energy after three rounds. With how much did it start?", "Eine Figur hat nach drei Runden {t} Energie. Mit wie viel ist sie gestartet?"], ["Geriye gidilir: x = 2(y − {b}). Üçüncü turdan önce 2({t} − {b}) = {=2*(t-b)}, ikinciden önce 2({=2*(t-b)} − {b}) = {=4*t-6*b}, başta 2({=4*t-6*b} − {b}) = {=8*t-14*b}.", "Work backwards with x = 2(y − {b}): before round three 2({t} − {b}) = {=2*(t-b)}, before round two 2({=2*(t-b)} − {b}) = {=4*t-6*b}, at the start 2({=4*t-6*b} − {b}) = {=8*t-14*b}.", "Rückwärts mit x = 2(y − {b}): vor Runde drei 2({t} − {b}) = {=2*(t-b)}, vor Runde zwei 2({=2*(t-b)} − {b}) = {=4*t-6*b}, am Anfang 2({=4*t-6*b} − {b}) = {=8*t-14*b}."]),
      ] },
    { vars: { k: ar(3, 12), j: ar(0, 4), c: "k * k - k" }, where: ["j < k - 1"],
      text: ["Gerçek sayılarda f(x) = x² − {c} fonksiyonu veriliyor.", "The function f(x) = x² − {c} is given on the real numbers.", "Auf den reellen Zahlen ist die Funktion f(x) = x² − {c} gegeben."],
      parts: [
        M("", "(j * j - c) * (j * j - c) - c", 0, ["f(f({j})) kaçtır?", "What is f(f({j}))?", "Wie groß ist f(f({j}))?"], ["f({j}) = {=j*j} − {c} = {=j*j-c}; f({=j*j-c}) = ({=j*j-c})² − {c} = {=(j*j-c)*(j*j-c)-c}.", "f({j}) = {=j*j} − {c} = {=j*j-c}; f({=j*j-c}) = ({=j*j-c})² − {c} = {=(j*j-c)*(j*j-c)-c}.", "f({j}) = {=j*j} − {c} = {=j*j-c}; f({=j*j-c}) = ({=j*j-c})² − {c} = {=(j*j-c)*(j*j-c)-c}."]),
        M("", "k", 0, ["f(x) = x eşitliğini sağlayan pozitif x sayısı kaçtır?", "What is the positive number x with f(x) = x?", "Welche positive Zahl x erfüllt f(x) = x?"], ["x² − x − {c} = 0 ⇒ (x − {k})(x + {=k-1}) = 0 ⇒ pozitif kök {k}.", "x² − x − {c} = 0 ⇒ (x − {k})(x + {=k-1}) = 0 ⇒ the positive root is {k}.", "x² − x − {c} = 0 ⇒ (x − {k})(x + {=k-1}) = 0 ⇒ die positive Lösung ist {k}."]),
        M("", "4 * k * k - 4 * k", 0, ["f(f(x)) = {k} eşitliğini sağlayan bütün x sayılarının kareleri toplamı kaçtır?", "What is the sum of the squares of all x with f(f(x)) = {k}?", "Wie groß ist die Summe der Quadrate aller x mit f(f(x)) = {k}?"], ["f(u) = {k} ⇒ u² = {=k*k} ⇒ u = ±{k}. f(x) = {k} ⇒ x² = {=k*k}; f(x) = −{k} ⇒ x² = {=k*k-2*k}. Her birinden iki kök gelir: 2 · {=k*k} + 2 · {=k*k-2*k} = {=4*k*k-4*k}.", "f(u) = {k} ⇒ u² = {=k*k} ⇒ u = ±{k}. f(x) = {k} ⇒ x² = {=k*k}; f(x) = −{k} ⇒ x² = {=k*k-2*k}. Each gives two roots: 2 · {=k*k} + 2 · {=k*k-2*k} = {=4*k*k-4*k}.", "f(u) = {k} ⇒ u² = {=k*k} ⇒ u = ±{k}. f(x) = {k} ⇒ x² = {=k*k}; f(x) = −{k} ⇒ x² = {=k*k-2*k}. Jede liefert zwei Lösungen: 2 · {=k*k} + 2 · {=k*k-2*k} = {=4*k*k-4*k}."]),
      ] },
    { vars: { a: ar(2, 8), d: ar(2, 6), s: ar(1, 6), n: ar(8, 30), M: ar(60, 240) }, where: ["s != a", "M > s + 4 * d"],
      text: ["Bir sayı doğrusunda A aynası {a}, B aynası {=a+d} noktasındadır (şekil). r(x) = {=2*a} − x bir noktayı A'ya göre, q(x) = {=2*(a+d)} − x ise B'ye göre yansıtır. h = q ∘ r olarak tanımlanıyor ve başlangıç noktası {s} sayısıdır.", "On a number line, mirror A is at {a} and mirror B at {=a+d} (see the figure). r(x) = {=2*a} − x reflects a point in A, q(x) = {=2*(a+d)} − x reflects it in B. Let h = q ∘ r, with starting point {s}.", "Auf einer Zahlengeraden steht Spiegel A bei {a} und Spiegel B bei {=a+d} (siehe Abbildung). r(x) = {=2*a} − x spiegelt einen Punkt an A, q(x) = {=2*(a+d)} − x an B. Es sei h = q ∘ r mit dem Startpunkt {s}."],
      figure: (u, f) => { const W = 310, s = f.svg(W, 74), L = 20, hi = u.a + u.d + 2, lo = Math.min(u.s, u.a) - 1, X = (t) => L + ((t - lo) / (hi - lo)) * (W - 2 * L); s.add(f.arrow(6, 40, W - 4, 40, "thin", 7)); for (let t = lo; t <= hi; t++) s.add(f.line(X(t), 37, X(t), 43, "thin")); [[u.a, "A"], [u.a + u.d, "B"]].forEach(([t, n]) => s.add(f.line(X(t), 24, X(t), 40, "ln thick"), et(f, X(t), 15, n, { cls: "b" }), et(f, X(t), 58, f.n(t), { size: 12 }))); s.add(f.dot(X(u.s), 40, 4), et(f, X(u.s), 58, f.n(u.s), { size: 12 })); return s; },
      parts: [
        M("", "s + 2 * d", 0, ["h({s}) kaçtır?", "What is h({s})?", "Wie groß ist h({s})?"], ["r({s}) = {=2*a-s}, sonra q: {=2*(a+d)} − {if:2 * a - s < 0|({=2*a-s})|{=2*a-s}} = {=s+2*d}.", "r({s}) = {=2*a-s}, then q: {=2*(a+d)} − {if:2 * a - s < 0|({=2*a-s})|{=2*a-s}} = {=s+2*d}.", "r({s}) = {=2*a-s}, dann q: {=2*(a+d)} − {if:2 * a - s < 0|({=2*a-s})|{=2*a-s}} = {=s+2*d}."]),
        M("", "s + 2 * d * n", 0, ["h fonksiyonu {s} noktasına art arda {n} kez uygulanırsa hangi nokta elde edilir?", "Which point is obtained when h is applied {n} times in a row to {s}?", "Welcher Punkt ergibt sich, wenn h {n}-mal nacheinander auf {s} angewendet wird?"], ["h(x) = {=2*(a+d)} − ({=2*a} − x) = x + {=2*d}: her uygulama {=2*d} birim sağa öteler. {s} + {n} · {=2*d} = {=s+2*d*n}.", "h(x) = {=2*(a+d)} − ({=2*a} − x) = x + {=2*d}: each application shifts right by {=2*d}. {s} + {n} · {=2*d} = {=s+2*d*n}.", "h(x) = {=2*(a+d)} − ({=2*a} − x) = x + {=2*d}: Jede Anwendung verschiebt um {=2*d} nach rechts. {s} + {n} · {=2*d} = {=s+2*d*n}."]),
        M("", "floor((M - s) / (2 * d)) + 1", 0, ["h en az kaç kez art arda uygulanmalıdır ki elde edilen nokta {M} noktasının sağına geçsin?", "At least how many times must h be applied so that the point lies to the right of {M}?", "Wie oft muss h mindestens angewendet werden, damit der Punkt rechts von {M} liegt?"], ["{s} + n · {=2*d} > {M} ⇒ n > {=M-s} / {=2*d}; en küçük tam sayı n = {=floor((M-s)/(2*d))+1}.", "{s} + n · {=2*d} > {M} ⇒ n > {=M-s} / {=2*d}; the least integer is n = {=floor((M-s)/(2*d))+1}.", "{s} + n · {=2*d} > {M} ⇒ n > {=M-s} / {=2*d}; die kleinste ganze Zahl ist n = {=floor((M-s)/(2*d))+1}."]),
      ] },
  ]);
})();
