// 9. sınıf matematik: kümeler (Venn şeması, alt küme, küme gösterimi, tümleme; küme problemleri).
// Her kalıpta 5 kurgu; her sorunun açıklayıcı bir şekli var.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekil yardımcıları ----------
  // tablo: ilk sütun başlık; "?" hücresi vurgusuz yazılır
  const tablo = (f, satirlar, { ilk = 104, en = 50, boy = 30, not, ust = 12 } = {}) => {
    const W = ilk + en * (satirlar[0].length - 1) + 10, s = f.svg(Math.max(W, 200), boy * satirlar.length + 14 + (not ? 22 : 0));
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 6 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 6 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: i === 0 && j ? ust : j ? 12 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (not) s.add(et(f, W / 2, boy * satirlar.length + 26, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği; ust: sütun üstü yazılar (yoksa değer), birim: y ekseni adı
  const sutun = (f, adlar, deger, { birim, not, ust } = {}) => {
    const W = 320, H = 230, s = f.svg(W, H), x0 = 40, y0 = H - (not ? 44 : 30), y1 = 34, vmax = Math.max(...deger) * 1.12, bw = (W - x0 - 16) / adlar.length;
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.18; s.add(f.rect(x, y0 - h, bw * 0.64, h, "liq"), f.rect(x, y0 - h, bw * 0.64, h, "ln"), et(f, x + bw * 0.32, y0 + 15, e, { size: 11 }), et(f, x + bw * 0.32, y0 - h - 8, ust ? ust[i] : f.n(deger[i]), { size: 11, halo: true })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: seriler [{d: değerler, ad, cls}], her noktanın değeri yazılır (deger: false ise yazılmaz)
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax } = {}) => {
    const lej = seriler.some((q) => q.ad), W = 320, H = 236 + (lej ? 20 : 0), s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30) - (lej ? 20 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 && Y(t) + 17 < y0 - 12 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) { const lx = 56 + k * 130, ly = H - (not ? 30 : 16); s.add(f.line(lx, ly, lx + 24, ly, q.cls || "plot"), et(f, lx + 30, ly + 4, q.ad, { size: 11, a: "start" })); }
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");

  // venn2: iki küme; d = { A, AB, B, dis } (null = yazılmaz); E çerçevesi ve alt not
  const venn2 = (f, d, { ad = ["A", "B"], E = true, not, ust } = {}) => {
    const s = f.svg(300, not ? 222 : 200);
    if (E) s.add(f.rect(14, 20, 272, 172, "ln"), et(f, 26, 38, "E", { size: 12, cls: "b" }));
    s.add(f.circle(122, 108, 64, "liq"), f.circle(182, 108, 64, "liq"), f.circle(122, 108, 64, "ln"), f.circle(182, 108, 64, "ln"));
    s.add(et(f, 96, 44, ad[0], { size: 12, cls: "b", halo: true }), et(f, 208, 44, ad[1], { size: 12, cls: "b", halo: true }));
    const yaz = (x, y, v) => { if (v !== null && v !== undefined) s.add(et(f, x, y, String(v), { size: 13, cls: "b", halo: true })); };
    yaz(92, 113, d.A); yaz(152, 113, d.AB); yaz(212, 113, d.B); if (E) yaz(262, 180, d.dis);
    if (ust) s.add(et(f, 150, 14, ust, { size: 11, cls: "mut" }));
    if (not) s.add(et(f, 150, 212, not, { size: 11, cls: "mut" }));
    return s;
  };
  // venn3: üç küme; d = [A, B, C, AB, AC, BC, ABC, dis]
  const venn3 = (f, d, { ad = ["A", "B", "C"], not } = {}) => {
    const s = f.svg(300, not ? 246 : 226), M = [[122, 92], [180, 92], [151, 142]], r = 56;
    s.add(f.rect(14, 10, 272, 208, "ln"), et(f, 26, 28, "E", { size: 12, cls: "b" }));
    M.forEach(([x, y]) => s.add(f.circle(x, y, r, "liq"))); M.forEach(([x, y]) => s.add(f.circle(x, y, r, "ln")));
    s.add(et(f, 74, 46, ad[0], { size: 12, cls: "b", halo: true }), et(f, 230, 46, ad[1], { size: 12, cls: "b", halo: true }), et(f, 151, 212, ad[2], { size: 12, cls: "b", halo: true }));
    const P = [[100, 80], [202, 80], [151, 168], [151, 70], [118, 128], [184, 128], [151, 108], [262, 206]];
    d.forEach((v, i) => { if (v !== null && v !== undefined) s.add(et(f, P[i][0], P[i][1] + 4, String(v), { size: 12, cls: "b", halo: true })); });
    if (not) s.add(et(f, 150, 238, not, { size: 11, cls: "mut" }));
    return s;
  };
  // kume: elemanları içinde yazılı bir küme; vurgu: vurgulanan elemanlar
  const kume = (f, ad, elemanlar, { vurgu = [], not } = {}) => {
    const s = f.svg(300, not ? 170 : 150), n = elemanlar.length, sut = Math.min(n, 4), sat = Math.ceil(n / sut);
    s.add(f.rect(50, 20, 200, 30 + sat * 34, "liq", 40), f.rect(50, 20, 200, 30 + sat * 34, "ln", 40), et(f, 40, 24, ad, { size: 13, cls: "b" }));
    elemanlar.forEach((e, i) => { const x = 150 + ((i % sut) - (sut - 1) / 2) * 44, y = 46 + Math.floor(i / sut) * 34; if (vurgu.includes(e)) s.add(f.circle(x + 2, y + 1, 12, "acc")); s.add(f.dot(x - 12, y - 4, 2.4), et(f, x + 2, y + 1, e, { size: 13, cls: "b" })); });
    if (not) s.add(et(f, 150, 162, not, { size: 11, cls: "mut" }));
    return s;
  };
  // serit: 1..N sayı şeridi; A: gölgeli hücreler, B: altı çizgili hücreler
  const serit = (f, N, A, B, { adA = "A", adB = "B", not } = {}) => {
    const s = f.svg(300, 132), w = Math.min(20, 270 / N), x0 = 150 - (N * w) / 2;
    for (let i = 1; i <= N; i++) { const x = x0 + (i - 1) * w; if (A(i)) s.add(f.rect(x, 30, w, 26, "liq")); s.add(f.rect(x, 30, w, 26, "ln"), et(f, x + w / 2, 48, String(i), { size: 10 })); if (B(i)) s.add(f.line(x + 2, 64, x + w - 2, 64, "plot")); }
    s.add(f.rect(x0, 84, 14, 12, "liq"), f.rect(x0, 84, 14, 12, "ln"), et(f, x0 + 20, 94, adA, { size: 11, a: "start" }), f.line(x0 + 120, 90, x0 + 136, 90, "plot"), et(f, x0 + 142, 94, adB, { size: 11, a: "start" }));
    if (not) s.add(et(f, 150, 122, not, { size: 11, cls: "mut" }));
    return s;
  };
  const sn = (f, X) => dil(f, "s(" + X + ")", "n(" + X + ")", "|" + X + "|");

  kalip("mat-9-kume-venn-oku-kolay", "mat-kumeler", 9, 1, [
    // 1: kesişimdeki elemanların toplamı
    K({ a1: ar(1, 9), a2: ar(20, 29), m1: ar(2, 9), m2: ar(10, 19), b1: ar(30, 39), b2: ar(40, 49) }, "m1 + m2", ["a1 + a2", "b1 + b2", "m1 + m2 + a1", "a1 + m1"], ["a1 != m1"],
      ["Şekildeki Venn şemasında A ve B kümelerinin elemanları yazılıdır. A ∩ B kümesinin elemanlarının toplamı kaçtır?", "The Venn diagram shows the elements of the sets A and B. What is the sum of the elements of A ∩ B?", "Das Venn-Diagramm zeigt die Elemente der Mengen A und B. Wie groß ist die Summe der Elemente von A ∩ B?"],
      [["A ∩ B: iki dairenin ortak bölgesi: {m1} ve {m2}", "A ∩ B: the shared region of the two circles: {m1} and {m2}", "A ∩ B: der gemeinsame Bereich beider Kreise: {m1} und {m2}"], ["{m1} + {m2} = {y}", "{m1} + {m2} = {y}", "{m1} + {m2} = {y}"]],
      { figure: (u, f) => venn2(f, { A: u.a1 + ", " + u.a2, AB: u.m1 + ", " + u.m2, B: u.b1 + ", " + u.b2 }, { E: false, not: dil(f, "bölgelerde elemanların kendisi yazılı", "the elements themselves are written in the regions", "in den Bereichen stehen die Elemente selbst") }) }),
    // 2: fark
    K({ p: ar(8, 25), b: ar(2, 7), c: ar(3, 12) }, "p - b", ["p", "p + b", "p - b + c", "p - c"], ["p - b > 2", "p - c > 0"],
      ["s(A) = {p} ve s(A ∩ B) = {b} olduğuna göre s(A − B) kaçtır (şekil)?", "Given n(A) = {p} and n(A ∩ B) = {b}, what is n(A − B) (figure)?", "Gegeben |A| = {p} und |A ∩ B| = {b}. Wie groß ist |A − B| (Abbildung)?"],
      [["A − B: A'nın B'de olmayan kısmı", "A − B: the part of A that is not in B", "A − B: der Teil von A, der nicht in B liegt"], ["{p} − {b} = {y}", "{p} − {b} = {y}", "{p} − {b} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "?", AB: u.b, B: u.c }, { E: false, not: "" + sn(f, "A") + " = " + u.p }) }),
    // 3: kesişimin tümleyeni
    K({ a: ar(2, 12), b: ar(2, 8), c: ar(3, 12), d: ar(2, 10) }, "a + c + d", ["b + d", "a + b + c", "a + c", "a + b + c + d"], ["a != c", "b + d != a + c", "b != d"],
      ["Şekildeki Venn şemasında bölgelerdeki sayılar eleman sayılarıdır. s((A ∩ B)') kaçtır?", "In the Venn diagram, the numbers are the numbers of elements in each region. What is n((A ∩ B)')?", "Im Venn-Diagramm stehen die Elementanzahlen der Bereiche. Wie groß ist |(A ∩ B)'|?"],
      [["(A ∩ B)': ortak bölge dışındaki bütün bölgeler", "(A ∩ B)': every region except the shared one", "(A ∩ B)': alle Bereiche außer dem gemeinsamen"], ["{a} + {c} + {d} = {y}", "{a} + {c} + {d} = {y}", "{a} + {c} + {d} = {y}"]],
      { figure: (u, f) => venn2(f, { A: u.a, AB: u.b, B: u.c, dis: u.d }, { ust: dil(f, "ortak bölge dışında kalanlar", "everything outside the shared region", "alles außerhalb des gemeinsamen Bereichs") }) }),
    // 4: kesişim (içerme-dışarma)
    K({ p: ar(8, 20), q: ar(8, 20), r: ar(2, 7) }, "r", ["p + q - r", "r + 1", "2 * r", "p - r"], ["p - r > 2", "q - r > 2", "p != q"],
      ["Bir okulun A korosunda {p}, B korosunda {q} öğrenci şarkı söylüyor; en az bir koroda olan öğrenci sayısı {=p+q-r} dir (şekil). İki koroda birden kaç öğrenci vardır?", "At a school, {p} students sing in choir A and {q} in choir B; {=p+q-r} students are in at least one choir (figure). How many students are in both choirs?", "An einer Schule singen {p} Schüler im Chor A und {q} im Chor B; {=p+q-r} sind in mindestens einem Chor (Abbildung). Wie viele sind in beiden Chören?"],
      [["s(A) + s(B) kesişimi iki kez sayar", "n(A) + n(B) counts the overlap twice", "|A| + |B| zählt die Schnittmenge doppelt"], ["s(A ∩ B) = {p} + {q} − {=p+q-r} = {y}", "n(A ∩ B) = {p} + {q} − {=p+q-r} = {y}", "|A ∩ B| = {p} + {q} − {=p+q-r} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "", AB: "?", B: "" }, { E: false, not: "" + sn(f, "A") + " = " + u.p + ",  " + sn(f, "B") + " = " + u.q + ",  " + sn(f, "A ∪ B") + " = " + (u.p + u.q - u.r) }) }),
    // 5: hiçbirinde olmayanlar (eleman sayılarından)
    K({ p: ar(6, 15), q: ar(6, 15), r: ar(2, 5), d: ar(2, 9) }, "d", ["p + q - r", "d + r", "p + q + d", "d + 1"], ["p != q", "p - r > 1", "q - r > 1"],
      ["s(E) = {=p+q-r+d}, s(A) = {p}, s(B) = {q} ve s(A ∩ B) = {r} tir (şekil). A'da da B'de de bulunmayan kaç eleman vardır?", "n(E) = {=p+q-r+d}, n(A) = {p}, n(B) = {q} and n(A ∩ B) = {r} (figure). How many elements are in neither A nor B?", "|E| = {=p+q-r+d}, |A| = {p}, |B| = {q} und |A ∩ B| = {r} (Abbildung). Wie viele Elemente liegen weder in A noch in B?"],
      [["s(A ∪ B) = {p} + {q} − {r} = {=p+q-r}", "n(A ∪ B) = {p} + {q} − {r} = {=p+q-r}", "|A ∪ B| = {p} + {q} − {r} = {=p+q-r}"], ["{=p+q-r+d} − {=p+q-r} = {y}", "{=p+q-r+d} − {=p+q-r} = {y}", "{=p+q-r+d} − {=p+q-r} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "", AB: u.r, B: "", dis: "?" }, { not: "" + sn(f, "E") + " = " + (u.p + u.q - u.r + u.d) + ",  " + sn(f, "A") + " = " + u.p + ",  " + sn(f, "B") + " = " + u.q }) }),
  ]);

  const harf = (n) => "abcdefgh".slice(0, n).split("");
  kalip("mat-9-alt-kume-kolay", "mat-kumeler", 9, 1, [
    // 1: alt küme sayısı
    K({ n: ar(3, 6) }, "pow(2, n)", ["pow(2, n - 1)", "2 * n", "n * n", "pow(2, n) + n"], [],
      ["Şekildeki A kümesinin kaç alt kümesi vardır?", "How many subsets does the set A in the figure have?", "Wie viele Teilmengen hat die Menge A in der Abbildung?"],
      [["Her eleman için iki seçenek var: alt kümede ya var ya yok", "Each element has two choices: in the subset or not", "Jedes Element hat zwei Möglichkeiten: in der Teilmenge oder nicht"], ["2 üzeri {n} = {y}", "2 to the power {n} = {y}", "2 hoch {n} = {y}"]],
      { figure: (u, f) => kume(f, "A", harf(u.n), { not: dil(f, "her eleman: var / yok", "each element: in / out", "jedes Element: drin / nicht drin") }) }),
    // 2: öz alt küme sayısı
    K({ n: ar(3, 6) }, "pow(2, n) - 1", ["pow(2, n + 1) - 1", "pow(2, n - 1) - 1", "n * n", "2 * n - 1"], [],
      ["Şekildeki B kümesinin kaç öz alt kümesi vardır?", "How many proper subsets does the set B in the figure have?", "Wie viele echte Teilmengen hat die Menge B in der Abbildung?"],
      [["Alt küme sayısı 2 üzeri {n} = {=pow(2,n)}", "Number of subsets: 2 to the power {n} = {=pow(2,n)}", "Anzahl der Teilmengen: 2 hoch {n} = {=pow(2,n)}"], ["Kümenin kendisi çıkarılır: {=pow(2,n)} − 1 = {y}", "Remove the set itself: {=pow(2,n)} − 1 = {y}", "Die Menge selbst fällt weg: {=pow(2,n)} − 1 = {y}"]],
      { figure: (u, f) => kume(f, "B", Array.from({ length: u.n }, (_, i) => String(2 * i + 1)), { not: dil(f, "öz alt küme: kümenin kendisi değil", "proper subset: not the set itself", "echte Teilmenge: nicht die Menge selbst") }) }),
    // 3: belli bir elemanı içeren alt kümeler
    K({ n: ar(3, 6) }, "pow(2, n - 1)", ["pow(2, n)", "pow(2, n - 1) - 1", "n", "pow(2, n - 2)"], [],
      ["Şekildeki A kümesinin alt kümelerinden kaç tanesinde a elemanı bulunur?", "How many subsets of the set A in the figure contain the element a?", "Wie viele Teilmengen der Menge A in der Abbildung enthalten das Element a?"],
      [["a her zaman var; kalan {=n-1} elemanın her biri var ya da yok", "a is always in; each of the other {=n-1} elements is in or out", "a ist immer dabei; jedes der übrigen {=n-1} Elemente ist drin oder nicht"], ["2 üzeri {=n-1} = {y}", "2 to the power {=n-1} = {y}", "2 hoch {=n-1} = {y}"]],
      { figure: (u, f) => kume(f, "A", harf(u.n), { vurgu: ["a"], not: dil(f, "a her alt kümede olmalı", "a must be in every subset", "a muss in jeder Teilmenge sein") }) }),
    // 4: iki elemanlı alt kümeler
    K({ n: ar(3, 7) }, "n * (n - 1) / 2", ["n * (n - 1)", "2 * n", "pow(2, n) / 2", "n"], ["n * (n - 1) != pow(2, n) / 2", "2 * n != n * (n - 1) / 2", "n != n * (n - 1) / 2"],
      ["Şekildeki K kümesinin 2 elemanlı kaç alt kümesi vardır?", "How many 2-element subsets does the set K in the figure have?", "Wie viele zweielementige Teilmengen hat die Menge K in der Abbildung?"],
      [["Her eleman diğer {=n-1} elemanla eşleşir: {n} · {=n-1}", "Each element pairs with the other {=n-1}: {n} · {=n-1}", "Jedes Element paart sich mit den übrigen {=n-1}: {n} · {=n-1}"], ["Her çift iki kez sayıldı: {=n*(n-1)} / 2 = {y}", "Each pair was counted twice: {=n*(n-1)} / 2 = {y}", "Jedes Paar wurde doppelt gezählt: {=n*(n-1)} / 2 = {y}"]],
      { figure: (u, f) => kume(f, "K", Array.from({ length: u.n }, (_, i) => String(i + 1)), { not: dil(f, "örnek: 1 ile 2, 1 ile 3, …", "example: 1 with 2, 1 with 3, …", "Beispiel: 1 mit 2, 1 mit 3, …") }) }),
    // 5: iki elemanı içermeyen alt kümeler
    K({ n: ar(3, 7) }, "pow(2, n - 2)", ["pow(2, n)", "pow(2, n - 1)", "pow(2, n) - 2", "pow(2, n - 2) - 1"], ["pow(2, n - 2) - 1 > 0"],
      ["Şekildeki A kümesinin alt kümelerinden kaç tanesinde a ve b elemanlarının ikisi de bulunmaz?", "How many subsets of the set A in the figure contain neither a nor b?", "Wie viele Teilmengen der Menge A in der Abbildung enthalten weder a noch b?"],
      [["a ve b hiç seçilmez; kalan {=n-2} eleman serbest", "a and b are never chosen; the other {=n-2} elements are free", "a und b werden nie gewählt; die übrigen {=n-2} Elemente sind frei"], ["2 üzeri {=n-2} = {y}", "2 to the power {=n-2} = {y}", "2 hoch {=n-2} = {y}"]],
      { figure: (u, f) => kume(f, "A", harf(u.n), { vurgu: ["a", "b"], not: dil(f, "a ve b alt kümede olmayacak", "a and b stay out of the subset", "a und b bleiben draußen") }) }),
  ]);

  kalip("mat-9-kume-gosterim-kolay", "mat-kumeler", 9, 1, [
    // 1: aralıktaki çift sayılar
    K({ a: ar(2, 20, 2), k: ar(4, 12) }, "k + 1", ["k", "2 * k + 1", "k + 2", "2 * k"], [],
      ["A, {a} ile {=a+2*k} arasındaki (uçlar dahil) çift sayıların kümesidir. s(A) kaçtır (şekil)?", "A is the set of even numbers from {a} to {=a+2*k} (inclusive). What is n(A) (figure)?", "A ist die Menge der geraden Zahlen von {a} bis {=a+2*k} (einschließlich). Wie groß ist |A| (Abbildung)?"],
      [["Elemanlar {a}, {=a+2}, …, {=a+2*k}: ikişer artıyor", "Elements {a}, {=a+2}, …, {=a+2*k}: step 2", "Elemente {a}, {=a+2}, …, {=a+2*k}: Schritt 2"], ["({=a+2*k} − {a}) / 2 + 1 = {y}", "({=a+2*k} − {a}) / 2 + 1 = {y}", "({=a+2*k} − {a}) / 2 + 1 = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110); s.add(f.arrow(10, 56, 292, 56, "ln", 7)); const X = [30, 74, 118, 230, 270], L = [u.a, u.a + 2, u.a + 4, u.a + 2 * u.k - 2, u.a + 2 * u.k]; X.forEach((x, i) => s.add(f.dot(x, 56, 3.6), et(f, x, 78, String(L[i]), { size: 11, cls: "b" }))); s.add(et(f, 174, 60, "…", { size: 16 }), et(f, 52, 44, "+2", { size: 10, cls: "mut" }), et(f, 96, 44, "+2", { size: 10, cls: "mut" }), et(f, 250, 44, "+2", { size: 10, cls: "mut" }), et(f, 150, 102, dil(f, "kaç tane nokta?", "how many points?", "wie viele Punkte?"), { size: 11, cls: "mut" })); return s; } }),
    // 2: ortak özellikle verilen kümenin en büyük elemanı
    K({ c: ar(2, 5), d: ar(1, 4), n: ar(4, 10) }, "c * n + d", ["c * (n - 1) + d", "c * n", "c + n + d", "c * n + d + c"], ["d < c"],
      ["B kümesinin elemanları, k = 0, 1, 2, …, {n} için {c}k + {d} ifadesinin aldığı değerlerdir. B'nin en büyük elemanı kaçtır (şekil)?", "The elements of B are the values of {c}k + {d} for k = 0, 1, 2, …, {n}. What is the largest element of B (figure)?", "Die Elemente von B sind die Werte von {c}k + {d} für k = 0, 1, 2, …, {n}. Was ist das größte Element von B (Abbildung)?"],
      [["k = 0, 1, …, {n}; ifade k büyüdükçe büyür", "k = 0, 1, …, {n}; the expression grows with k", "k = 0, 1, …, {n}; der Ausdruck wächst mit k"], ["k = {n}: {c} · {n} + {d} = {y}", "k = {n}: {c} · {n} + {d} = {y}", "k = {n}: {c} · {n} + {d} = {y}"]],
      { figure: (u, f) => tablo(f, [["k", "0", "1", "2", "…", String(u.n)], [u.c + "k + " + u.d, String(u.d), String(u.c + u.d), String(2 * u.c + u.d), "…", "?"]], { ilk: 70, en: 40, boy: 30 }) }),
    // 3: bölenler kümesi
    K({ i: ar(1, 7) }, "pick(i, 6, 6, 6, 8, 6, 8, 9)", ["pick(i, 6, 6, 6, 8, 6, 8, 9) - 1", "pick(i, 6, 6, 6, 8, 6, 8, 9) + 2", "pick(i, 12, 18, 20, 24, 28, 30, 36) / 2", "pick(i, 6, 6, 6, 8, 6, 8, 9) / 2"], ["pick(i, 12, 18, 20, 24, 28, 30, 36) / 2 != pick(i, 6, 6, 6, 8, 6, 8, 9) + 2"],
      ["C, {=pick(i,12,18,20,24,28,30,36)} sayısının pozitif bölenlerinin kümesidir. s(C) kaçtır (şekil)?", "C is the set of positive divisors of {=pick(i,12,18,20,24,28,30,36)}. What is n(C) (figure)?", "C ist die Menge der positiven Teiler von {=pick(i,12,18,20,24,28,30,36)}. Wie groß ist |C| (Abbildung)?"],
      [["Bölenler çift çift bulunur: a · b = {=pick(i,12,18,20,24,28,30,36)}", "Divisors come in pairs: a · b = {=pick(i,12,18,20,24,28,30,36)}", "Teiler kommen paarweise: a · b = {=pick(i,12,18,20,24,28,30,36)}"], ["Bütün çiftler yazılınca {y} bölen", "Listing every pair gives {y} divisors", "Alle Paare ergeben {y} Teiler"]],
      { figure: (u, f) => { const N = [12, 18, 20, 24, 28, 30, 36][u.i - 1]; return tablo(f, [["a", "1", "2", "…"], ["b", String(N), String(N / 2), "…"]], { ilk: 60, en: 60, boy: 30, not: "a · b = " + N }); } }),
    // 4: tam sayı aralığı
    K({ a: ar(-8, 4), k: ar(3, 12) }, "k", ["k + 1", "k - 1", "k + 2", "2 * k"], ["a + k <= 14"],
      ["D, {a} < x ≤ {=a+k} koşulunu sağlayan x tam sayılarının kümesidir. s(D) kaçtır (şekil)?", "D is the set of integers x with {a} < x ≤ {=a+k}. What is n(D) (figure)?", "D ist die Menge der ganzen Zahlen x mit {a} < x ≤ {=a+k}. Wie groß ist |D| (Abbildung)?"],
      [["{a} alınmaz, {=a+k} alınır", "{a} is excluded, {=a+k} is included", "{a} gehört nicht dazu, {=a+k} schon"], ["{=a+1}, …, {=a+k}: {y} tam sayı", "{=a+1}, …, {=a+k}: {y} integers", "{=a+1}, …, {=a+k}: {y} ganze Zahlen"]],
      { figure: (u, f) => { const s = f.svg(300, 100), X = (x) => 30 + ((x - u.a) / u.k) * 240; s.add(f.arrow(10, 50, 292, 50, "ln", 7), f.line(X(u.a), 50, X(u.a + u.k), 50, "plot"), f.circle(X(u.a), 50, 4, "obj"), f.dot(X(u.a + u.k), 50, 4), et(f, X(u.a), 74, String(u.a).replace("-", "−"), { size: 11, cls: "b" }), et(f, X(u.a + u.k), 74, String(u.a + u.k).replace("-", "−"), { size: 11, cls: "b" }), et(f, 150, 94, dil(f, "boş nokta: dahil değil, dolu nokta: dahil", "open dot: excluded, filled dot: included", "offener Punkt: ausgeschlossen, voller Punkt: eingeschlossen"), { size: 10, cls: "mut" })); return s; } }),
    // 5: kareleri sınırlı tam sayılar
    K({ m: ar(5, 60) }, "2 * floor(sqrt(m - 1)) + 1", ["floor(sqrt(m - 1))", "2 * floor(sqrt(m - 1))", "floor(sqrt(m - 1)) + 1", "2 * floor(sqrt(m - 1)) + 2"], ["floor(sqrt(m - 1)) >= 2"],
      ["K, x² < {m} koşulunu sağlayan x tam sayılarının kümesidir. s(K) kaçtır (şekil)?", "K is the set of integers x with x² < {m}. What is n(K) (figure)?", "K ist die Menge der ganzen Zahlen x mit x² < {m}. Wie groß ist |K| (Abbildung)?"],
      [["x² < {m}: en büyük uygun x = {=floor(sqrt(m-1))} ({=floor(sqrt(m-1))}² = {=pow(floor(sqrt(m-1)),2)})", "x² < {m}: the largest suitable x is {=floor(sqrt(m-1))} ({=floor(sqrt(m-1))}² = {=pow(floor(sqrt(m-1)),2)})", "x² < {m}: das größte passende x ist {=floor(sqrt(m-1))} ({=floor(sqrt(m-1))}² = {=pow(floor(sqrt(m-1)),2)})"], ["−{=floor(sqrt(m-1))}, …, 0, …, {=floor(sqrt(m-1))}: {y} tam sayı", "−{=floor(sqrt(m-1))}, …, 0, …, {=floor(sqrt(m-1))}: {y} integers", "−{=floor(sqrt(m-1))}, …, 0, …, {=floor(sqrt(m-1))}: {y} ganze Zahlen"]],
      { figure: (u, f) => { const s = f.svg(300, 100); s.add(f.arrow(10, 50, 292, 50, "ln", 7), f.line(50, 50, 250, 50, "plot"), f.circle(50, 50, 4, "obj"), f.circle(250, 50, 4, "obj"), f.line(150, 45, 150, 55, "ln"), et(f, 150, 72, "0", { size: 11 }), et(f, 50, 74, "−√" + u.m, { size: 11, cls: "b" }), et(f, 250, 74, "√" + u.m, { size: 11, cls: "b" }), et(f, 150, 94, dil(f, "x² < " + u.m + " ⇔ −√" + u.m + " < x < √" + u.m, "x² < " + u.m + " ⇔ −√" + u.m + " < x < √" + u.m, "x² < " + u.m + " ⇔ −√" + u.m + " < x < √" + u.m), { size: 10, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-9-kume-tumleme-kolay", "mat-kumeler", 9, 1, [
    // 1: gözlüklüler kümesinin tümleyeni
    K({ N: ar(12, 24), p: ar(3, 9) }, "N - p", ["p", "N", "N - p + 1", "N + p"], ["N - p > p + 1"],
      ["Bir sınıfta {N} öğrenci vardır ve bunların {p} tanesi gözlük takar (şekil). E sınıfın, A gözlüklülerin kümesi ise s(A') kaçtır?", "A class has {N} students, {p} of whom wear glasses (figure). If E is the class and A the set of students with glasses, what is n(A')?", "Eine Klasse hat {N} Schüler, {p} davon tragen eine Brille (Abbildung). Ist E die Klasse und A die Menge der Brillenträger, wie groß ist |A'|?"],
      [["A': sınıfta olup gözlük takmayanlar", "A': the students in the class without glasses", "A': die Schüler der Klasse ohne Brille"], ["{N} − {p} = {y}", "{N} − {p} = {y}", "{N} − {p} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 150), sut = 8; for (let i = 0; i < u.N; i++) { const x = 38 + (i % sut) * 32, y = 30 + Math.floor(i / sut) * 32; s.add(f.circle(x, y, 11, i < u.p ? "liq2" : "liq"), f.circle(x, y, 11, "ln")); } s.add(f.rect(40, 122, 12, 12, "liq2"), f.rect(40, 122, 12, 12, "ln"), et(f, 58, 132, dil(f, "gözlüklü (A)", "glasses (A)", "Brille (A)"), { size: 11, a: "start" })); return s; } }),
    // 2: yalnız B (A' ∩ B)
    K({ a: ar(3, 12), b: ar(2, 8), c: ar(3, 12), d: ar(2, 9) }, "c", ["b + c", "c + d", "a + c", "b + c + d"], ["a != c", "c != d", "b != c", "a + c != b + c + d"],
      ["Şekildeki Venn şemasında bölgelerdeki sayılar eleman sayılarıdır. s(A' ∩ B) kaçtır?", "In the Venn diagram, the numbers are the numbers of elements in each region. What is n(A' ∩ B)?", "Im Venn-Diagramm stehen die Elementanzahlen der Bereiche. Wie groß ist |A' ∩ B|?"],
      [["A' ∩ B: B'de olup A'da olmayanlar", "A' ∩ B: in B but not in A", "A' ∩ B: in B, aber nicht in A"], ["Yalnız B bölgesi: {y}", "The B-only region: {y}", "Nur-B-Bereich: {y}"]],
      { figure: (u, f) => venn2(f, { A: u.a, AB: u.b, B: u.c, dis: u.d }, { ust: dil(f, "A' ∩ B: A'nın dışı ile B'nin ortak kısmı", "A' ∩ B: outside A and inside B", "A' ∩ B: außerhalb von A und in B") }) }),
    // 3: De Morgan
    K({ N: ar(20, 40), r: ar(3, 10) }, "N - r", ["r", "N", "N - 2 * r", "N + r"], ["N - 2 * r > r"],
      ["s(E) = {N} ve s(A ∩ B) = {r} olduğuna göre s(A' ∪ B') kaçtır (şekil)?", "Given n(E) = {N} and n(A ∩ B) = {r}, what is n(A' ∪ B') (figure)?", "Gegeben |E| = {N} und |A ∩ B| = {r}. Wie groß ist |A' ∪ B'| (Abbildung)?"],
      [["A' ∪ B' = (A ∩ B)' (De Morgan kuralı)", "A' ∪ B' = (A ∩ B)' (De Morgan's law)", "A' ∪ B' = (A ∩ B)' (De-Morgan-Regel)"], ["{N} − {r} = {y}", "{N} − {r} = {y}", "{N} − {r} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "", AB: u.r, B: "" }, { not: "" + sn(f, "E") + " = " + u.N + ",  A' ∪ B' = (A ∩ B)'" }) }),
    // 4: asal sayılar şeridi
    K({ N: ar(12, 14), k: ar(5, 11) }, "pick(k - 4, 3, 3, 4, 4, 4, 4, 5)", ["pick(k - 4, 3, 3, 4, 4, 4, 4, 5) + 1", "pick(N - 11, 5, 6, 6)", "k", "pick(N - 11, 5, 6, 6) - pick(k - 4, 3, 3, 4, 4, 4, 4, 5)"], ["k < N - 1", "pick(N - 11, 5, 6, 6) - pick(k - 4, 3, 3, 4, 4, 4, 4, 5) > 0"],
      ["E, 1'den {N} sayısına kadar olan doğal sayılar; A, E'deki asal sayılar; B ise {k} ten büyük sayılardır (şekil). s(A ∩ B') kaçtır?", "E is the natural numbers from 1 to {N}; A is the primes in E and B the numbers greater than {k} (figure). What is n(A ∩ B')?", "E sind die natürlichen Zahlen von 1 bis {N}; A sind die Primzahlen in E, B die Zahlen größer als {k} (Abbildung). Wie groß ist |A ∩ B'|?"],
      [["B': {k} ve daha küçük sayılar", "B': the numbers up to {k}", "B': die Zahlen bis {k}"], ["{k} ve altındaki asal sayılar: {y} tane", "Primes up to {k}: {y}", "Primzahlen bis {k}: {y}"]],
      { figure: (u, f) => serit(f, u.N, (i) => [2, 3, 5, 7, 11, 13].includes(i), (i) => i > u.k, { adA: dil(f, "A (asal)", "A (prime)", "A (Primzahl)"), adB: "B", not: dil(f, "gölgeli ama altı çizili değil", "shaded but not underlined", "gefärbt, aber nicht unterstrichen") }) }),
    // 5: haftanın günleri
    K({ i: ar(1, 5) }, "pick(i, 3, 1, 2, 4, 1)", ["pick(i, 3, 1, 2, 4, 1) + 1", "pick(i, 3, 4, 3, 2, 4)", "pick(i, 5, 5, 5, 6, 5)", "7 - pick(i, 3, 1, 2, 4, 1)"], [],
      ["Tabloda bir haftada ders (A) ve spor (B) yapılan günler işaretlenmiştir. E haftanın günleri ise s((A ∪ B)') kaçtır?", "The table marks the days of a week with a lesson (A) and with sport (B). If E is the days of the week, what is n((A ∪ B)')?", "Die Tabelle markiert die Wochentage mit Unterricht (A) und mit Sport (B). Ist E die Menge der Wochentage, wie groß ist |(A ∪ B)'|?"],
      [["(A ∪ B)': ne ders ne spor olan günler", "(A ∪ B)': days with neither a lesson nor sport", "(A ∪ B)': Tage ohne Unterricht und ohne Sport"], ["İki satırda da işaret olmayan sütunlar: {y}", "Columns with no mark in either row: {y}", "Spalten ohne Markierung in beiden Zeilen: {y}"]],
      { figure: (u, f) => { const A = [[1, 1, 0, 1, 0, 0, 0], [1, 0, 1, 1, 1, 0, 0], [0, 1, 1, 0, 1, 0, 0], [1, 0, 0, 1, 0, 0, 0], [1, 1, 1, 0, 1, 0, 0]][u.i - 1], B = [[0, 1, 0, 0, 1, 0, 0], [0, 1, 0, 0, 0, 1, 0], [1, 0, 0, 0, 0, 1, 0], [0, 0, 1, 0, 0, 0, 0], [0, 0, 0, 1, 0, 1, 0]][u.i - 1], g = dil(f, "Pt Sa Ça Pe Cu Ct Pz", "Mo Tu We Th Fr Sa Su", "Mo Di Mi Do Fr Sa So").split(" "), m = (r) => r.map((v) => (v ? "✓" : "")); return tablo(f, [["", ...g], ["A", ...m(A)], ["B", ...m(B)]], { ilk: 40, en: 36, boy: 28 }); } }),
  ]);

  kalip("mat-9-kume-problem-model-zor", "mat-kumeler", 9, 3, [
    // 1: hiçbirini yapmayanlar bilinince ikisini birden yapanlar
    K({ F: ar(10, 25), V: ar(8, 22), r: ar(3, 9), h: ar(2, 8) }, "r", ["F + V - r", "r + h", "F + V - r + h", "h"], ["F - r > 2", "V - r > 2", "r != h", "r + h != F + V - r"],
      ["{=F+V-r+h} kişilik bir sınıfta futbol oynayan {F}, voleybol oynayan {V} öğrenci vardır; {h} öğrenci hiçbirini oynamaz (şekil). Kaç öğrenci iki sporu da oynar?", "In a class of {=F+V-r+h}, {F} students play football, {V} play volleyball and {h} play neither (figure). How many students play both?", "In einer Klasse mit {=F+V-r+h} Schülern spielen {F} Fußball, {V} Volleyball und {h} keins von beiden (Abbildung). Wie viele spielen beides?"],
      [["En az birini oynayan: {=F+V-r+h} − {h} = {=F+V-r}", "At least one sport: {=F+V-r+h} − {h} = {=F+V-r}", "Mindestens eine Sportart: {=F+V-r+h} − {h} = {=F+V-r}"], ["İkisi birden: {F} + {V} − {=F+V-r} = {y}", "Both: {F} + {V} − {=F+V-r} = {y}", "Beides: {F} + {V} − {=F+V-r} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "", AB: "?", B: "", dis: u.h }, { ad: ["F", "V"], not: "" + sn(f, "E") + " = " + (u.F + u.V - u.r + u.h) + ",  " + sn(f, "F") + " = " + u.F + ",  " + sn(f, "V") + " = " + u.V }) }),
    // 2: ikisini birden bilenlerin en az sayısı
    K({ N: ar(20, 40), a: ar(12, 30), b: ar(12, 30) }, "a + b - N", ["min(a, b)", "a + b - N + 1", "N - a", "N - b"], ["a + b - N >= 2", "a < N", "b < N", "a != b", "N - a != a + b - N", "N - b != a + b - N", "N - a != N - b"],
      ["{N} kişilik bir grupta {a} kişi İngilizce, {b} kişi Almanca biliyor; herkes en az birini bilmek zorunda değil (şekil). İki dili birden bilen en az kaç kişi vardır?", "In a group of {N}, {a} people speak English and {b} speak German; not everyone has to speak one of them (figure). At least how many people speak both?", "In einer Gruppe von {N} Personen sprechen {a} Englisch und {b} Deutsch; nicht jeder muss eine davon sprechen (Abbildung). Wie viele sprechen mindestens beide?"],
      [["s(İ ∪ A) en çok {N} olabilir", "n(E ∪ G) is at most {N}", "|E ∪ D| ist höchstens {N}"], ["s(İ ∩ A) = {a} + {b} − s(İ ∪ A) ≥ {a} + {b} − {N} = {y}", "n(E ∩ G) = {a} + {b} − n(E ∪ G) ≥ {a} + {b} − {N} = {y}", "|E ∩ D| = {a} + {b} − |E ∪ D| ≥ {a} + {b} − {N} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 150), L = 250 / u.N, x0 = 25; s.add(f.rect(x0, 24, u.N * L, 22, "ln"), et(f, 150, 35, dil(f, "grup: ", "group: ", "Gruppe: ") + u.N, { size: 11, cls: "b" }), f.rect(x0, 62, u.a * L, 22, "liq"), f.rect(x0, 62, u.a * L, 22, "ln"), et(f, x0 + 6, 73, dil(f, "İngilizce ", "English ", "Englisch ") + u.a, { size: 11, a: "start", halo: true }), f.rect(x0 + (u.N - u.b) * L, 96, u.b * L, 22, "liq2"), f.rect(x0 + (u.N - u.b) * L, 96, u.b * L, 22, "ln"), et(f, x0 + u.N * L - 6, 107, dil(f, "Almanca ", "German ", "Deutsch ") + u.b, { size: 11, a: "end", halo: true }), f.line(x0 + (u.N - u.b) * L, 56, x0 + (u.N - u.b) * L, 124, "dash"), f.line(x0 + u.a * L, 56, x0 + u.a * L, 124, "dash"), et(f, 150, 142, dil(f, "uçlara yaslanınca örtüşme en az", "pushed to opposite ends, the overlap is smallest", "an entgegengesetzten Enden ist die Überlappung am kleinsten"), { size: 10, cls: "mut" })); return s; } }),
    // 3: yalnız birine katılanlar
    K({ p: ar(10, 25), q: ar(10, 25), r: ar(2, 8) }, "p + q - 2 * r", ["p + q - r", "p + q", "p + q - 3 * r", "p - r"], ["p - r > 2", "q - r > 2", "p != q", "p - r != p + q - 3 * r"],
      ["Bir okulda satranç kulübünde {p}, müzik kulübünde {q} öğrenci var; {r} öğrenci iki kulübe de üye (şekil). Yalnız bir kulübe üye olan kaç öğrenci vardır?", "A school's chess club has {p} members and its music club {q}; {r} students are in both (figure). How many students are in exactly one club?", "Der Schachclub einer Schule hat {p} Mitglieder, der Musikclub {q}; {r} Schüler sind in beiden (Abbildung). Wie viele sind in genau einem Club?"],
      [["Yalnız satranç: {p} − {r} = {=p-r}; yalnız müzik: {q} − {r} = {=q-r}", "Chess only: {p} − {r} = {=p-r}; music only: {q} − {r} = {=q-r}", "Nur Schach: {p} − {r} = {=p-r}; nur Musik: {q} − {r} = {=q-r}"], ["{=p-r} + {=q-r} = {y}", "{=p-r} + {=q-r} = {y}", "{=p-r} + {=q-r} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "?", AB: u.r, B: "?" }, { E: false, ad: ["S", "M"], not: "" + sn(f, "S") + " = " + u.p + ",  " + sn(f, "M") + " = " + u.q }) }),
    // 4: oranlı kümeler
    K({ b: ar(5, 15), r: ar(2, 8) }, "2 * b", ["b", "3 * b - r", "2 * b - r", "2 * b + r"], ["r < b - 1"],
      ["A ve B kümeleri için s(A) = 2 · s(B), s(A ∩ B) = {r} ve s(A ∪ B) = {=3*b-r} dir (şekil). s(A) kaçtır?", "For sets A and B, n(A) = 2 · n(B), n(A ∩ B) = {r} and n(A ∪ B) = {=3*b-r} (figure). What is n(A)?", "Für die Mengen A und B gilt |A| = 2 · |B|, |A ∩ B| = {r} und |A ∪ B| = {=3*b-r} (Abbildung). Wie groß ist |A|?"],
      [["s(B) = x ⇒ 2x + x − {r} = {=3*b-r} ⇒ 3x = {=3*b}", "n(B) = x ⇒ 2x + x − {r} = {=3*b-r} ⇒ 3x = {=3*b}", "|B| = x ⇒ 2x + x − {r} = {=3*b-r} ⇒ 3x = {=3*b}"], ["x = {b} ⇒ s(A) = {y}", "x = {b} ⇒ n(A) = {y}", "x = {b} ⇒ |A| = {y}"]],
      { figure: (u, f) => venn2(f, { A: "2x − " + u.r, AB: u.r, B: "x − " + u.r }, { E: false, not: "" + sn(f, "A") + " = 2x,  " + sn(f, "B") + " = x,  s(A ∪ B) = " + (3 * u.b - u.r) }) }),
    // 5: üç kümeli şema
    K({ p: ar(15, 30), d: ar(2, 6), e: ar(2, 6), t: ar(1, 4), g: ar(3, 9), h: ar(3, 9), k: ar(3, 9), m: ar(2, 6) }, "p - d - e - t", ["p - d - e", "p - t", "p - d - e - 2 * t", "p - e - t"], ["p - d - e - 2 * t > 2"],
      ["Şekildeki üç kümeli Venn şemasında bölgelerdeki sayılar eleman sayılarıdır. s(A) = {p} olduğuna göre yalnız A'da bulunan kaç eleman vardır?", "In the three-set Venn diagram, the numbers are the numbers of elements in each region. If n(A) = {p}, how many elements are in A only?", "Im Venn-Diagramm mit drei Mengen stehen die Elementanzahlen der Bereiche. Wenn |A| = {p}, wie viele Elemente liegen nur in A?"],
      [["A'nın diğer bölgeleri: {d} + {e} + {t} = {=d+e+t}", "The other regions of A: {d} + {e} + {t} = {=d+e+t}", "Die übrigen Bereiche von A: {d} + {e} + {t} = {=d+e+t}"], ["{p} − {=d+e+t} = {y}", "{p} − {=d+e+t} = {y}", "{p} − {=d+e+t} = {y}"]],
      { figure: (u, f) => venn3(f, ["?", u.g, u.h, u.d, u.e, u.k, u.t, u.m], { not: "" + sn(f, "A") + " = " + u.p }) }),
  ]);

  kalip("mat-9-alt-kume-kosul-zor", "mat-kumeler", 9, 3, [
    // 1: a'yı içeren, b'yi içermeyen
    K({ n: ar(4, 8) }, "pow(2, n - 2)", ["pow(2, n - 1)", "pow(2, n)", "pow(2, n - 2) - 1", "pow(2, n - 3)"], [],
      ["Şekildeki A kümesinin alt kümelerinden kaç tanesi a'yı içerir ama b'yi içermez?", "How many subsets of the set A in the figure contain a but not b?", "Wie viele Teilmengen der Menge A in der Abbildung enthalten a, aber nicht b?"],
      [["a kesin var, b kesin yok: ikisi sabit", "a is certainly in and b certainly out: both are fixed", "a sicher drin, b sicher nicht: beide fest"], ["Kalan {=n-2} eleman serbest: 2 üzeri {=n-2} = {y}", "The other {=n-2} elements are free: 2 to the power {=n-2} = {y}", "Die übrigen {=n-2} Elemente sind frei: 2 hoch {=n-2} = {y}"]],
      { figure: (u, f) => kume(f, "A", harf(u.n), { vurgu: ["a"], not: dil(f, "a: var,  b: yok,  diğerleri: serbest", "a: in,  b: out,  others: free", "a: drin,  b: nicht,  Rest: frei") }) }),
    // 2: iki elemandan en az birini içeren
    K({ n: ar(3, 7) }, "pow(2, n) - pow(2, n - 2)", ["pow(2, n - 2)", "pow(2, n - 1)", "pow(2, n)", "pow(2, n) - 1"], [],
      ["Şekildeki A kümesinin alt kümelerinden kaç tanesinde 1 ya da 2 elemanlarından en az biri bulunur?", "How many subsets of the set A in the figure contain at least one of the elements 1 and 2?", "Wie viele Teilmengen der Menge A in der Abbildung enthalten mindestens eines der Elemente 1 und 2?"],
      [["Tüm alt kümeler: 2 üzeri {n} = {=pow(2,n)}; 1 ve 2'yi hiç içermeyenler: 2 üzeri {=n-2} = {=pow(2,n-2)}", "All subsets: 2 to the power {n} = {=pow(2,n)}; those with neither 1 nor 2: 2 to the power {=n-2} = {=pow(2,n-2)}", "Alle Teilmengen: 2 hoch {n} = {=pow(2,n)}; ohne 1 und 2: 2 hoch {=n-2} = {=pow(2,n-2)}"], ["{=pow(2,n)} − {=pow(2,n-2)} = {y}", "{=pow(2,n)} − {=pow(2,n-2)} = {y}", "{=pow(2,n)} − {=pow(2,n-2)} = {y}"]],
      { figure: (u, f) => kume(f, "A", Array.from({ length: u.n }, (_, i) => String(i + 1)), { vurgu: ["1", "2"], not: dil(f, "tümü − (1 ve 2 yok)", "all − (no 1 and no 2)", "alle − (ohne 1 und 2)") }) }),
    // 3: öz alt küme sayısından iki elemanlı alt kümelere
    K({ n: ar(3, 8) }, "n * (n - 1) / 2", ["n", "pow(2, n)", "n * (n - 1)", "n * (n + 1) / 2"], ["n * (n - 1) != pow(2, n)"],
      ["Bir kümenin öz alt küme sayısı {=pow(2,n)-1} dir. Bu kümenin 2 elemanlı kaç alt kümesi vardır (şekil)?", "A set has {=pow(2,n)-1} proper subsets. How many 2-element subsets does it have (figure)?", "Eine Menge hat {=pow(2,n)-1} echte Teilmengen. Wie viele zweielementige Teilmengen hat sie (Abbildung)?"],
      [["2 üzeri n − 1 = {=pow(2,n)-1} ⇒ 2 üzeri n = {=pow(2,n)} ⇒ n = {n}", "2 to the power n − 1 = {=pow(2,n)-1} ⇒ 2 to the power n = {=pow(2,n)} ⇒ n = {n}", "2 hoch n − 1 = {=pow(2,n)-1} ⇒ 2 hoch n = {=pow(2,n)} ⇒ n = {n}"], ["İki elemanlı: {n} · {=n-1} / 2 = {y}", "Two-element: {n} · {=n-1} / 2 = {y}", "Zweielementig: {n} · {=n-1} / 2 = {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "eleman sayısı", "elements", "Elemente"), "1", "2", "3", "…", "n"], [dil(f, "öz alt küme", "proper subsets", "echte Teilmengen"), "1", "3", "7", "…", String(Math.pow(2, u.n) - 1)]], { ilk: 110, en: 34, boy: 30 }) }),
    // 4: arada kalan kümeler
    K({ a: ar(1, 4), m: ar(2, 5) }, "pow(2, m)", ["pow(2, m) - 1", "pow(2, a + m)", "pow(2, m) - 2", "m + 1"], ["pow(2, m) - 2 > 0", "m + 1 != pow(2, m) - 1", "m + 1 != pow(2, m) - 2"],
      ["K ⊆ L, s(K) = {a} ve s(L) = {=a+m} dir. K ⊆ X ⊆ L koşulunu sağlayan kaç X kümesi vardır (şekil)?", "K ⊆ L, n(K) = {a} and n(L) = {=a+m}. How many sets X satisfy K ⊆ X ⊆ L (figure)?", "K ⊆ L, |K| = {a} und |L| = {=a+m}. Wie viele Mengen X erfüllen K ⊆ X ⊆ L (Abbildung)?"],
      [["X, K'nin {a} elemanını kesin içerir", "X certainly contains the {a} elements of K", "X enthält sicher die {a} Elemente von K"], ["L − K'deki {m} eleman serbest: 2 üzeri {m} = {y}", "The {m} elements of L − K are free: 2 to the power {m} = {y}", "Die {m} Elemente von L − K sind frei: 2 hoch {m} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 170); s.add(f.rect(20, 20, 260, 130, "ln", 30), et(f, 34, 40, "L", { size: 13, cls: "b" }), f.rect(40, 50, 100, 80, "liq", 24), f.rect(40, 50, 100, 80, "ln", 24), et(f, 56, 68, "K", { size: 13, cls: "b" })); for (let i = 0; i < u.a; i++) s.add(f.dot(70 + (i % 2) * 40, 88 + Math.floor(i / 2) * 26, 3.4)); for (let i = 0; i < u.m; i++) s.add(f.circle(170 + (i % 3) * 36, 70 + Math.floor(i / 3) * 40, 5, "obj")); s.add(et(f, 150, 164, dil(f, "K'deki noktalar kesin, boş noktalar serbest", "dots in K: fixed, open dots: free", "Punkte in K: fest, offene Punkte: frei"), { size: 10, cls: "mut" })); return s; } }),
    // 5: en az bir çift sayı içeren alt kümeler
    K({ n: ar(3, 8) }, "pow(2, n) - pow(2, ceil(n / 2))", ["pow(2, n) - pow(2, floor(n / 2))", "pow(2, floor(n / 2))", "pow(2, n) - 1", "pow(2, n - 1)"], ["n % 2 == 1 || n >= 4"],
      ["A kümesinin elemanları 1, 2, …, {n} sayılarıdır. A'nın alt kümelerinden kaç tanesinde en az bir çift sayı bulunur (şekil)?", "The elements of A are the numbers 1, 2, …, {n}. How many subsets of A contain at least one even number (figure)?", "Die Elemente von A sind die Zahlen 1, 2, …, {n}. Wie viele Teilmengen von A enthalten mindestens eine gerade Zahl (Abbildung)?"],
      [["Hiç çift sayı içermeyenler yalnız {=ceil(n/2)} tek sayıdan kurulur: 2 üzeri {=ceil(n/2)} = {=pow(2,ceil(n/2))}", "Subsets with no even number use only the {=ceil(n/2)} odd numbers: 2 to the power {=ceil(n/2)} = {=pow(2,ceil(n/2))}", "Teilmengen ohne gerade Zahl bestehen nur aus den {=ceil(n/2)} ungeraden: 2 hoch {=ceil(n/2)} = {=pow(2,ceil(n/2))}"], ["{=pow(2,n)} − {=pow(2,ceil(n/2))} = {y}", "{=pow(2,n)} − {=pow(2,ceil(n/2))} = {y}", "{=pow(2,n)} − {=pow(2,ceil(n/2))} = {y}"]],
      { figure: (u, f) => kume(f, "A", Array.from({ length: u.n }, (_, i) => String(i + 1)), { vurgu: Array.from({ length: Math.floor(u.n / 2) }, (_, i) => String(2 * i + 2)), not: dil(f, "tümü − (yalnız tek sayılardan kurulanlar)", "all − (only odd numbers)", "alle − (nur ungerade Zahlen)") }) }),
  ]);

  kalip("mat-9-kume-fark-model-zor", "mat-kumeler", 9, 3, [
    // 1: farklardan küme
    K({ p: ar(3, 12), q: ar(3, 12), r: ar(2, 8) }, "p + r", ["p", "p + q + r", "q + r", "p + q"], ["p != q", "q + r != p + q"],
      ["s(A − B) = {p}, s(B − A) = {q} ve s(A ∪ B) = {=p+q+r} olduğuna göre s(A) kaçtır (şekil)?", "Given n(A − B) = {p}, n(B − A) = {q} and n(A ∪ B) = {=p+q+r}, what is n(A) (figure)?", "Gegeben |A − B| = {p}, |B − A| = {q} und |A ∪ B| = {=p+q+r}. Wie groß ist |A| (Abbildung)?"],
      [["s(A ∩ B) = {=p+q+r} − {p} − {q} = {r}", "n(A ∩ B) = {=p+q+r} − {p} − {q} = {r}", "|A ∩ B| = {=p+q+r} − {p} − {q} = {r}"], ["s(A) = {p} + {r} = {y}", "n(A) = {p} + {r} = {y}", "|A| = {p} + {r} = {y}"]],
      { figure: (u, f) => venn2(f, { A: u.p, AB: "", B: u.q }, { E: false, not: "" + sn(f, "A ∪ B") + " = " + (u.p + u.q + u.r) }) }),
    // 2: tümleyenlerden kesişim
    K({ N: ar(20, 40), a: ar(8, 16), b: ar(8, 16), r: ar(2, 7) }, "r", ["N - a - b", "a + b - r", "r + 2", "N - a - b + r + r"], ["N - a - b + r > 1", "N - a - b > 0", "N - a - b != r", "a != b"],
      ["s(E) = {N}, s(A') = {=N-a}, s(B') = {=N-b} ve s((A ∪ B)') = {=N-a-b+r} olduğuna göre s(A ∩ B) kaçtır (şekil)?", "Given n(E) = {N}, n(A') = {=N-a}, n(B') = {=N-b} and n((A ∪ B)') = {=N-a-b+r}, what is n(A ∩ B) (figure)?", "Gegeben |E| = {N}, |A'| = {=N-a}, |B'| = {=N-b} und |(A ∪ B)'| = {=N-a-b+r}. Wie groß ist |A ∩ B| (Abbildung)?"],
      [["s(A) = {a}, s(B) = {b}, s(A ∪ B) = {N} − {=N-a-b+r} = {=a+b-r}", "n(A) = {a}, n(B) = {b}, n(A ∪ B) = {N} − {=N-a-b+r} = {=a+b-r}", "|A| = {a}, |B| = {b}, |A ∪ B| = {N} − {=N-a-b+r} = {=a+b-r}"], ["s(A ∩ B) = {a} + {b} − {=a+b-r} = {y}", "n(A ∩ B) = {a} + {b} − {=a+b-r} = {y}", "|A ∩ B| = {a} + {b} − {=a+b-r} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "", AB: "?", B: "", dis: u.N - u.a - u.b + u.r }, { not: "" + sn(f, "E") + " = " + u.N + ",  " + sn(f, "A'") + " = " + (u.N - u.a) + ",  " + sn(f, "B'") + " = " + (u.N - u.b) }) }),
    // 3: alt küme sayıları oranı
    K({ n: ar(5, 9), k: ar(1, 3), r: ar(1, 3) }, "2 * n - k - r", ["2 * n - k", "n + k - r", "2 * n - r", "n - k + r"], ["r < n - k", "n + k - r != 2 * n - k - r"],
      ["s(A) = {n} tir. A'nın alt küme sayısı B'nin alt küme sayısının {=pow(2,k)} katıdır ve s(A ∩ B) = {r} dir. s(A ∪ B) kaçtır (şekil)?", "n(A) = {n}. A has {=pow(2,k)} times as many subsets as B, and n(A ∩ B) = {r}. What is n(A ∪ B) (figure)?", "|A| = {n}. A hat {=pow(2,k)}-mal so viele Teilmengen wie B, und |A ∩ B| = {r}. Wie groß ist |A ∪ B| (Abbildung)?"],
      [["2 üzeri {n} = {=pow(2,k)} · 2 üzeri s(B) ⇒ s(B) = {=n-k}", "2 to the power {n} = {=pow(2,k)} · 2 to the power n(B) ⇒ n(B) = {=n-k}", "2 hoch {n} = {=pow(2,k)} · 2 hoch |B| ⇒ |B| = {=n-k}"], ["s(A ∪ B) = {n} + {=n-k} − {r} = {y}", "n(A ∪ B) = {n} + {=n-k} − {r} = {y}", "|A ∪ B| = {n} + {=n-k} − {r} = {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "küme", "set", "Menge"), "A", "B"], [dil(f, "eleman sayısı", "elements", "Elemente"), String(u.n), "?"], [dil(f, "alt küme sayısı", "subsets", "Teilmengen"), String(Math.pow(2, u.n)), String(Math.pow(2, u.n - u.k))]], { ilk: 120, en: 70, boy: 30, not: "" + sn(f, "A ∩ B") + " = " + u.r }) }),
    // 4: cebirsel eleman sayıları
    K({ x: ar(4, 12), a: ar(1, 6), b: ar(1, 3) }, "x - b", ["x", "x + a", "2 * x", "2 * x - b"], ["x - b >= 2", "x + a != 2 * x"],
      ["s(A) = x + {a}, s(B) = 2x, s(A ∩ B) = x − {b} ve s(A ∪ B) = {=2*x+a+b} tir (şekil). s(A ∩ B) kaçtır?", "n(A) = x + {a}, n(B) = 2x, n(A ∩ B) = x − {b} and n(A ∪ B) = {=2*x+a+b} (figure). What is n(A ∩ B)?", "|A| = x + {a}, |B| = 2x, |A ∩ B| = x − {b} und |A ∪ B| = {=2*x+a+b} (Abbildung). Wie groß ist |A ∩ B|?"],
      [["(x + {a}) + 2x − (x − {b}) = {=2*x+a+b} ⇒ 2x + {=a+b} = {=2*x+a+b} ⇒ 2x = {=2*x} ⇒ x = {x}", "(x + {a}) + 2x − (x − {b}) = {=2*x+a+b} ⇒ 2x + {=a+b} = {=2*x+a+b} ⇒ 2x = {=2*x} ⇒ x = {x}", "(x + {a}) + 2x − (x − {b}) = {=2*x+a+b} ⇒ 2x + {=a+b} = {=2*x+a+b} ⇒ 2x = {=2*x} ⇒ x = {x}"], ["s(A ∩ B) = {x} − {b} = {y}", "n(A ∩ B) = {x} − {b} = {y}", "|A ∩ B| = {x} − {b} = {y}"]],
      { figure: (u, f) => venn2(f, { A: "", AB: "x − " + u.b, B: "" }, { E: false, not: "" + sn(f, "A") + " = x + " + u.a + ",  " + sn(f, "B") + " = 2x,  " + sn(f, "A ∪ B") + " = " + (2 * u.x + u.a + u.b) }) }),
    // 5: birleşimin alabileceği değerler
    K({ N: ar(20, 40), p: ar(8, 20), q: ar(8, 20) }, "min(p + q, N) - max(p, q) + 1", ["min(p + q, N) - max(p, q)", "min(p + q, N) - max(p, q) + 2", "max(p, q) - min(p, q) + 1", "min(p + q, N) - min(p, q) + 1"], ["p != q", "p < N", "q < N"],
      ["s(E) = {N} olmak üzere A ve B, E'nin alt kümeleridir; s(A) = {p}, s(B) = {q} dur (şekil). s(A ∪ B) kaç farklı değer alabilir?", "A and B are subsets of E with n(E) = {N}; n(A) = {p} and n(B) = {q} (figure). How many different values can n(A ∪ B) take?", "A und B sind Teilmengen von E mit |E| = {N}; |A| = {p} und |B| = {q} (Abbildung). Wie viele verschiedene Werte kann |A ∪ B| annehmen?"],
      [["En küçük: küçük küme büyüğün içinde ⇒ {=max(p,q)}; en büyük: örtüşme en az ⇒ {=min(p+q,N)}", "Smallest: the smaller set inside the larger ⇒ {=max(p,q)}; largest: least overlap ⇒ {=min(p+q,N)}", "Kleinster Wert: kleinere Menge in der größeren ⇒ {=max(p,q)}; größter: kleinste Überlappung ⇒ {=min(p+q,N)}"], ["{=max(p,q)}, …, {=min(p+q,N)}: {y} değer", "{=max(p,q)}, …, {=min(p+q,N)}: {y} values", "{=max(p,q)}, …, {=min(p+q,N)}: {y} Werte"]],
      { figure: (u, f) => { const s = f.svg(300, 160), L = 250 / u.N, x0 = 25, P = Math.max(u.p, u.q), Q = Math.min(u.p, u.q), bar = (x, y, n, cls, t) => { s.add(f.rect(x, y, n * L, 16, cls), f.rect(x, y, n * L, 16, "ln"), et(f, x + (n * L) / 2, y + 8, t, { size: 10, cls: "b", halo: true })); }; s.add(f.rect(x0, 14, u.N * L, 16, "ln"), et(f, x0 + (u.N * L) / 2, 22, "E: " + u.N, { size: 10, cls: "b" })); s.add(et(f, 150, 44, dil(f, "en az örtüşme", "least overlap", "kleinste Überlappung"), { size: 10, cls: "mut" })); bar(x0, 52, P, "liq", String(P)); bar(u.p + u.q <= u.N ? x0 + P * L : x0 + (u.N - Q) * L, 72, Q, "liq2", String(Q)); s.add(et(f, 150, 106, dil(f, "en çok örtüşme", "most overlap", "größte Überlappung"), { size: 10, cls: "mut" })); bar(x0, 114, P, "liq", String(P)); bar(x0, 134, Q, "liq2", String(Q)); return s; } }),
  ]);
})();
