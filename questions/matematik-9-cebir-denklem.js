// 9. sınıf matematik: doğrusal denklem ve eşitsizlik (denge modeli, eşitsizlik modelleri, denklem kurma, parametreli denklemler, eşitsizlikle karar).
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
  // kartlar: sıralı sayı kartları
  const kartlar = (f, l, { ust, not, vurgu = [] } = {}) => {
    const n = l.length, w = n > 6 ? 34 : 40, g = n > 6 ? 5 : 8, x0 = 150 - (n * w + (n - 1) * g) / 2, s = f.svg(300, not ? 124 : 104);
    if (ust) s.add(et(f, 150, 18, ust, { size: 11, cls: "mut" }));
    l.forEach((v, i) => { const x = x0 + i * (w + g); s.add(f.rect(x, 34, w, 50, vurgu.includes(i) ? "liq2" : "liq", 6), f.rect(x, 34, w, 50, "ln", 6), et(f, x + w / 2, 60, String(v), { size: 15, cls: "b" }), et(f, x + w / 2, 96, String(i + 1) + ".", { size: 9, cls: "mut" })); });
    if (not) s.add(et(f, 150, 116, not, { size: 11, cls: "mut" }));
    return s;
  };
  // blok: üslü ifadeyi bloklarla gösteren basit kutu dizisi
  const kutular = (f, gruplar, { not } = {}) => {
    const s = f.svg(300, not ? 120 : 100); let x = 20;
    gruplar.forEach(([t, cls], i) => { const w = Math.max(44, t.length * 8); s.add(f.rect(x, 30, w, 40, cls || "liq", 6), f.rect(x, 30, w, 40, "ln", 6), et(f, x + w / 2, 50, t, { size: 14, cls: "b" })); x += w + 8; if (i < gruplar.length - 1 && gruplar[i + 1][0] === "") x += 0; });
    if (not) s.add(et(f, 150, 108, not, { size: 11, cls: "mut" }));
    return s;
  };

  // terazi: iki kefeli terazi; sol ve sağ: [["x", n], ["1", m]] gibi parçalar (x kutusu ya da 1'lik ağırlık)
  const terazi = (f, sol, sag, { not } = {}) => {
    const s = f.svg(300, not ? 160 : 140);
    s.add(f.line(150, 40, 150, 120, "ln"), f.poly([[130, 124], [170, 124], [150, 110]], "liq3"), f.line(40, 40, 260, 40, "ln"), f.line(60, 40, 20, 96, "thin"), f.line(60, 40, 100, 96, "thin"), f.line(240, 40, 200, 96, "thin"), f.line(240, 40, 280, 96, "thin"), f.line(20, 96, 100, 96, "ln"), f.line(200, 96, 280, 96, "ln"));
    const kef = (cx, l) => { let x = cx - 38, y = 92; l.forEach(([t, n]) => { for (let i = 0; i < n; i++) { const w = t === "x" ? 18 : 12; if (x + w > cx + 40) { x = cx - 38; y -= 20; } s.add(f.rect(x, y - (t === "x" ? 18 : 12), w, t === "x" ? 18 : 12, t === "x" ? "liq" : "liq2", 2), f.rect(x, y - (t === "x" ? 18 : 12), w, t === "x" ? 18 : 12, "ln", 2)); if (t === "x") s.add(et(f, x + 9, y - 9, "x", { size: 9 })); x += w + 2; } }); };
    kef(60, sol); kef(240, sag);
    s.add(et(f, 150, 136, dil(f, "denge", "balanced", "im Gleichgewicht"), { size: 10, cls: "mut" }));
    if (not) s.add(et(f, 150, 152, not, { size: 10, cls: "mut" }));
    return s;
  };
  // sayı doğrusu (basit)
  const dogru = (f, a, b, noktalar, { not, aralik } = {}) => {
    const s = f.svg(300, not ? 110 : 90), X = (x) => 24 + ((x - a) / (b - a)) * 252;
    s.add(f.arrow(8, 50, 294, 50, "ln", 7));
    for (let x = Math.ceil(a); x <= b; x++) { s.add(f.line(X(x), 46, X(x), 54, "ln")); if (b - a <= 12 || x % 2 === 0) s.add(et(f, X(x), 70, String(x).replace("-", "−"), { size: 10, cls: "mut" })); }
    if (aralik) s.add(f.line(X(aralik[0]), 50, X(aralik[1]), 50, "plot"));
    noktalar.forEach(([x, bos]) => s.add(bos ? f.circle(X(x), 50, 4, "obj") : f.dot(X(x), 50, 4)));
    if (not) s.add(et(f, 150, 100, not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo2 = (f, satirlar, o) => tablo(f, satirlar, o);

  kalip("mat-9-denge-denklem-kolay", "mat-cebir", 9, 1, [
    // 1: terazi
    K({ a: ar(2, 5), b: ar(1, 4), c: ar(1, 6), x: ar(1, 6) }, "x", ["x + 1", "x + 2", "c", "(c + (a - b) * x) / a"], ["a > b", "c + (a - b) * x <= 14", "c != x", "(c + (a - b) * x) % a == 0"],
      ["Şekildeki terazi dengededir; kutuların her biri x kg, küçük ağırlıkların her biri 1 kg'dır. Bir kutu kaç kg'dır?", "The balance in the figure is level; each box weighs x kg and each small weight 1 kg. How many kg does one box weigh?", "Die Waage der Abbildung ist im Gleichgewicht; jede Kiste wiegt x kg, jedes kleine Gewicht 1 kg. Wie viel kg wiegt eine Kiste?"],
      [["{a}x + {c} = {b}x + {=c+(a-b)*x}", "{a}x + {c} = {b}x + {=c+(a-b)*x}", "{a}x + {c} = {b}x + {=c+(a-b)*x}"], ["İki kefeden {b} kutu ve {c} ağırlık çıkar: {=a-b}x = {=(a-b)*x} ⇒ x = {y}", "Remove {b} boxes and {c} weights from both pans: {=a-b}x = {=(a-b)*x} ⇒ x = {y}", "Von beiden Schalen {b} Kisten und {c} Gewichte entfernen: {=a-b}x = {=(a-b)*x} ⇒ x = {y}"]],
      { figure: (u, f) => terazi(f, [["x", u.a], ["1", u.c]], [["x", u.b], ["1", u.c + (u.a - u.b) * u.x]]) }),
    // 2: parantezli denklem
    K({ m: ar(2, 6), a: ar(1, 9), x: ar(2, 12) }, "x", ["x + a", "x - 1", "m * x", "x + m"], ["x > a"],
      ["{m}(x − {a}) = {=m*(x-a)} denkleminin çözümü kaçtır (şekil)?", "What is the solution of {m}(x − {a}) = {=m*(x-a)} (figure)?", "Wie lautet die Lösung von {m}(x − {a}) = {=m*(x-a)} (Abbildung)?"],
      [["İki tarafı {m} ile böl: x − {a} = {=x-a}", "Divide both sides by {m}: x − {a} = {=x-a}", "Beide Seiten durch {m} teilen: x − {a} = {=x-a}"], ["x = {=x-a} + {a} = {y}", "x = {=x-a} + {a} = {y}", "x = {=x-a} + {a} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110), w = 240 / u.m; for (let i = 0; i < u.m; i++) s.add(f.rect(30 + i * w, 30, w - 4, 34, "liq", 4), f.rect(30 + i * w, 30, w - 4, 34, "ln", 4), et(f, 30 + i * w + (w - 4) / 2, 47, "x − " + u.a, { size: Math.min(12, w / 4.5) })); s.add(et(f, 150, 86, dil(f, u.m + " eş parça, toplam " + u.m * (u.x - u.a), u.m + " equal parts, total " + u.m * (u.x - u.a), u.m + " gleiche Teile, zusammen " + u.m * (u.x - u.a)), { size: 11, cls: "mut" })); return s; } }),
    // 3: kesirli katsayı
    K({ d: ar(2, 5), a: ar(1, 9), q: ar(2, 9) }, "d * q", ["q", "d * q + a", "d + q", "d * (q + a)"], [],
      ["Bir sayı {d} ile bölünüyor ve bölüme {a} ekleniyor; sonuç {=q+a} oluyor (şekil). Bu sayı kaçtır?", "A number is divided by {d} and {a} is added to the result, giving {=q+a} (figure). What is the number?", "Eine Zahl wird durch {d} geteilt und {a} addiert; das Ergebnis ist {=q+a} (Abbildung). Wie heißt die Zahl?"],
      [["x/{d} = {=q+a} − {a} = {q}", "x/{d} = {=q+a} − {a} = {q}", "x/{d} = {=q+a} − {a} = {q}"], ["x = {d} · {q} = {y}", "x = {d} · {q} = {y}", "x = {d} · {q} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110); s.add(f.rect(30, 30, 240, 30, "ln")); for (let i = 0; i < u.d; i++) s.add(f.rect(30 + (i * 240) / u.d, 30, 240 / u.d, 30, i === 0 ? "liq" : "ghost"), f.rect(30 + (i * 240) / u.d, 30, 240 / u.d, 30, "ln")); s.add(et(f, 30 + 120 / u.d, 46, "x/" + u.d, { size: 11, cls: "b" }), et(f, 150, 80, dil(f, "bütün şerit: x", "whole strip: x", "ganzer Streifen: x"), { size: 11 }), et(f, 150, 100, "x/" + u.d + " + " + u.a + " = " + (u.q + u.a), { size: 11, cls: "mut" })); return s; } }),
    // 4: iki tarafta bilinmeyen
    K({ a: ar(3, 9), b: ar(1, 8), c: ar(2, 3), x: ar(1, 9) }, "x", ["x + 1", "x + 2", "a - c", "b"], ["a > c + 1", "b != x", "a - c != x", "(a - c) * x - b > 0"],
      ["{a}x − {b} = {c}x + {=(a-c)*x-b} denkleminin çözümü kaçtır (şekil)?", "What is the solution of {a}x − {b} = {c}x + {=(a-c)*x-b} (figure)?", "Wie lautet die Lösung von {a}x − {b} = {c}x + {=(a-c)*x-b} (Abbildung)?"],
      [["x'li terimler bir yana: {=a-c}x = {=(a-c)*x-b} + {b} = {=(a-c)*x}", "Collect x terms: {=a-c}x = {=(a-c)*x-b} + {b} = {=(a-c)*x}", "x-Terme sammeln: {=a-c}x = {=(a-c)*x-b} + {b} = {=(a-c)*x}"], ["x = {y}", "x = {y}", "x = {y}"]],
      { figure: (u, f) => kutular(f, [[u.a + "x − " + u.b, "liq"], ["=", "liq3"], [u.c + "x + " + ((u.a - u.c) * u.x - u.b), "liq2"]], { not: dil(f, "her iki taraftan " + u.c + "x çıkar", "subtract " + u.c + "x from both sides", "auf beiden Seiten " + u.c + "x abziehen") }) }),
    // 5: tartı ile iki adımlı
    K({ p: ar(2, 6), q: ar(5, 20), x: ar(2, 15) }, "x", ["x + 1", "q", "p * x", "x - 1"], ["q != x", "x - 1 != 1"],
      ["Bir çocuk aynı ağırlıktaki {p} kitap ve {q} kg'lık çantasıyla tartıya çıkınca tartı, çocuktan {=p*x+q} kg fazla gösteriyor (şekil). Bir kitap kaç kg'dır?", "A child steps on scales with {p} books of equal weight and a {q} kg bag; the scales show {=p*x+q} kg more than the child (figure). How many kg does one book weigh?", "Ein Kind stellt sich mit {p} gleich schweren Büchern und einer {q}-kg-Tasche auf die Waage; sie zeigt {=p*x+q} kg mehr als das Kind (Abbildung). Wie viel kg wiegt ein Buch?"],
      [["{p}x + {q} = {=p*x+q}", "{p}x + {q} = {=p*x+q}", "{p}x + {q} = {=p*x+q}"], ["{p}x = {=p*x} ⇒ x = {y}", "{p}x = {=p*x} ⇒ x = {y}", "{p}x = {=p*x} ⇒ x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120), w = 150 / u.p; for (let i = 0; i < u.p; i++) s.add(f.rect(20 + i * w, 36, w, 30, "liq"), f.rect(20 + i * w, 36, w, 30, "ln"), et(f, 20 + i * w + w / 2, 51, "x", { size: 11, cls: "b" })); s.add(f.rect(170, 36, 110, 30, "liq2"), f.rect(170, 36, 110, 30, "ln"), et(f, 225, 51, dil(f, "çanta ", "bag ", "Tasche ") + u.q + " kg", { size: 11, cls: "b" }), f.polyline([[20, 76], [20, 84], [280, 84], [280, 76]], "ln"), et(f, 150, 100, dil(f, "toplam ", "total ", "zusammen ") + (u.p * u.x + u.q) + " kg", { size: 11, cls: "b" }), et(f, 150, 20, dil(f, u.p + " kitap", u.p + " books", u.p + " Bücher"), { size: 10, cls: "mut" })); return s; } }),
  ]);

  kalip("mat-9-esitsizlik-model-kolay", "mat-cebir", 9, 1, [
    // 1: asansör kapasitesi
    K({ W: ar(300, 600, 50), a: ar(60, 90, 5), b: ar(15, 40, 5) }, "floor((W - a) / b)", ["floor((W - a) / b) + 1", "floor(W / b)", "floor((W - a) / b) - 1", "ceil((W - a) / b) + 1"], ["(W - a) % b != 0", "floor(W / b) != floor((W - a) / b) + 1", "ceil((W - a) / b) + 1 != floor(W / b)"],
      ["Bir yük asansörü en çok {W} kg taşıyabiliyor. {a} kg'lık bir görevli, her biri {b} kg olan kolilerle asansöre biniyor (şekil). En çok kaç koli taşınabilir?", "A goods lift can carry at most {W} kg. A worker weighing {a} kg rides with boxes of {b} kg each (figure). At most how many boxes can go?", "Ein Lastenaufzug trägt höchstens {W} kg. Ein Arbeiter mit {a} kg fährt mit Kisten zu je {b} kg (Abbildung). Wie viele Kisten passen höchstens?"],
      [["{a} + {b}x ≤ {W} ⇒ {b}x ≤ {=W-a}", "{a} + {b}x ≤ {W} ⇒ {b}x ≤ {=W-a}", "{a} + {b}x ≤ {W} ⇒ {b}x ≤ {=W-a}"], ["x ≤ {=W-a} / {b} ⇒ en çok {y} koli", "x ≤ {=W-a} / {b} ⇒ at most {y} boxes", "x ≤ {=W-a} / {b} ⇒ höchstens {y} Kisten"]],
      { figure: (u, f) => { const s = f.svg(300, 162); s.add(f.rect(80, 14, 140, 120, "ln", 4), f.circle(110, 60, 9, "liq"), f.circle(110, 60, 9, "ln"), f.rect(101, 72, 18, 40, "liq", 4), f.rect(101, 72, 18, 40, "ln", 4)); for (let i = 0; i < 6; i++) s.add(f.rect(135 + (i % 3) * 26, 88 - Math.floor(i / 3) * 24, 22, 22, "liq2", 2), f.rect(135 + (i % 3) * 26, 88 - Math.floor(i / 3) * 24, 22, 22, "ln", 2)); s.add(et(f, 150, 152, dil(f, "en çok " + u.W + " kg", "at most " + u.W + " kg", "höchstens " + u.W + " kg"), { size: 11, cls: "b" }), et(f, 110, 124, u.a + " kg", { size: 10 }), et(f, 174, 124, dil(f, "her koli " + u.b, "each " + u.b, "je " + u.b), { size: 10 })); return s; } }),
    // 2: bütçe
    K({ B: ar(100, 400, 10), p: ar(12, 45) }, "floor(B / p)", ["floor(B / p) + 1", "floor(B / p) - 1", "ceil(B / p) + 1", "floor(B / (p + 5))"], ["B % p != 0", "floor(B / (p + 5)) != floor(B / p) - 1", "floor(B / p) >= 3"],
      ["Tanesi {p} TL olan defterlerden {B} TL ile en çok kaç tane alınabilir (şekil)?", "Notebooks cost {p} TL each. At most how many can be bought with {B} TL (figure)?", "Hefte kosten je {p} TL. Wie viele kann man mit {B} TL höchstens kaufen (Abbildung)?"],
      [["{p}x ≤ {B}", "{p}x ≤ {B}", "{p}x ≤ {B}"], ["x ≤ {B} / {p} ⇒ en büyük tam sayı {y}", "x ≤ {B} / {p} ⇒ largest whole number {y}", "x ≤ {B} / {p} ⇒ größte ganze Zahl {y}"]],
      { figure: (u, f) => dogru(f, 0, Math.ceil(u.B / u.p) + 2, [[u.B / u.p, true]], { aralik: [0, u.B / u.p], not: dil(f, "boş nokta: " + u.B + " / " + u.p, "open dot: " + u.B + " / " + u.p, "offener Punkt: " + u.B + " / " + u.p) }) }),
    // 3: negatif katsayı
    K({ k: ar(2, 6), m: ar(2, 9) }, "m + 1", ["m", "m - 1", "m + 2", "k * m"], ["k * m != m + 2"],
      ["−{k}x < {=-k*m} eşitsizliğini sağlayan en küçük x tam sayısı kaçtır (şekil)?", "What is the smallest integer x with −{k}x < {=-k*m} (figure)?", "Welches ist die kleinste ganze Zahl x mit −{k}x < {=-k*m} (Abbildung)?"],
      [["İki tarafı −{k} ile böl; negatif sayıya bölünce yön değişir: x > {m}", "Divide by −{k}; dividing by a negative number flips the sign: x > {m}", "Durch −{k} teilen; bei negativer Zahl dreht sich das Zeichen: x > {m}"], ["{m} alınmaz; en küçük tam sayı {y}", "{m} is excluded; smallest integer {y}", "{m} gehört nicht dazu; kleinste ganze Zahl {y}"]],
      { figure: (u, f) => kutular(f, [["−" + u.k + "x < −" + (u.k * u.m), "liq"], ["÷ (−" + u.k + ")", "liq3"], ["x ? " + u.m, "liq2"]], { not: dil(f, "negatife bölünce < işareti > olur", "dividing by a negative turns < into >", "Teilen durch eine negative Zahl macht aus < ein >") }) }),
    // 4: ideal sıcaklık aralığı
    K({ lo: ar(16, 20), d: ar(3, 8) }, "d + 1", ["d", "d + 2", "2 * d", "d - 1"], ["d - 1 != 2"],
      ["Bir sera için uygun sıcaklık {lo} °C ile {=lo+d} °C arasıdır (uçlar dahil) (şekil). Termostat yalnız tam sayı sıcaklıklar seçebiliyorsa kaç farklı uygun sıcaklık seçilebilir?", "A greenhouse needs a temperature from {lo} °C to {=lo+d} °C (inclusive) (figure). If the thermostat only sets whole degrees, how many suitable settings are there?", "Ein Gewächshaus braucht {lo} °C bis {=lo+d} °C (einschließlich) (Abbildung). Wenn der Thermostat nur ganze Grade einstellt, wie viele passende Werte gibt es?"],
      [["{lo} ≤ T ≤ {=lo+d}", "{lo} ≤ T ≤ {=lo+d}", "{lo} ≤ T ≤ {=lo+d}"], ["{=lo+d} − {lo} + 1 = {y}", "{=lo+d} − {lo} + 1 = {y}", "{=lo+d} − {lo} + 1 = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 160), T = (t) => 140 - (t - 10) * 4; s.add(f.rect(140, 14, 20, 126, "ln", 10), f.rect(144, T(u.lo + u.d), 12, T(u.lo) - T(u.lo + u.d), "liq2"), f.circle(150, 146, 11, "liq2"), f.circle(150, 146, 11, "ln")); for (let t = 10; t <= 40; t += 5) s.add(f.line(160, T(t), 168, T(t), "ln"), et(f, 172, T(t) + 4, t + " °C", { size: 9, a: "start" })); s.add(f.line(120, T(u.lo), 140, T(u.lo), "plot"), f.line(120, T(u.lo + u.d), 140, T(u.lo + u.d), "plot"), et(f, 116, T(u.lo) + 4, String(u.lo), { size: 10, cls: "b", a: "end" }), et(f, 116, T(u.lo + u.d) + 4, String(u.lo + u.d), { size: 10, cls: "b", a: "end" })); return s; } }),
    // 5: hedefe ulaşmak için en az gün
    K({ s0: ar(0, 50, 10), r: ar(15, 40, 5), H: ar(200, 500, 10) }, "ceil((H - s0) / r)", ["ceil((H - s0) / r) + 1", "floor((H - s0) / r)", "ceil(H / r)", "ceil((H - s0) / r) + 2"], ["(H - s0) % r != 0", "ceil(H / r) != ceil((H - s0) / r) + 1", "ceil(H / r) != ceil((H - s0) / r) + 2", "s0 > 0"],
      ["Bir kumbarada {s0} TL var ve her gün {r} TL atılıyor. Kumbaradaki para en az {H} TL olması için en az kaç gün gerekir (şekil)?", "A money box holds {s0} TL and {r} TL is added every day. At least how many days are needed for it to hold at least {H} TL (figure)?", "In einer Spardose sind {s0} TL, jeden Tag kommen {r} TL dazu. Wie viele Tage braucht es mindestens, bis mindestens {H} TL darin sind (Abbildung)?"],
      [["{s0} + {r}x ≥ {H} ⇒ x ≥ {=H-s0} / {r}", "{s0} + {r}x ≥ {H} ⇒ x ≥ {=H-s0} / {r}", "{s0} + {r}x ≥ {H} ⇒ x ≥ {=H-s0} / {r}"], ["En küçük tam sayı: {y} gün", "Smallest whole number: {y} days", "Kleinste ganze Zahl: {y} Tage"]],
      { figure: (u, f) => tablo(f, [[dil(f, "gün", "day", "Tag"), "0", "1", "2", "3", "…"], ["TL", String(u.s0), String(u.s0 + u.r), String(u.s0 + 2 * u.r), String(u.s0 + 3 * u.r), "≥ " + u.H]], { ilk: 56, en: 44, boy: 30 }) }),
  ]);

  kalip("mat-9-denklem-kurma-orta", "mat-cebir", 9, 2, [
    // 1: yaş problemi
    K({ c: ar(4, 12), k: ar(2, 4), t: ar(2, 10) }, "c", ["c + t", "k * c", "c - 1", "k * c + t"], ["t != c"],
      ["Bir annenin yaşı çocuğunun yaşının {=k+1} katıdır. {t} yıl sonra annenin yaşı çocuğun yaşından {=k*c} fazla olacaktır (şekil). Çocuk bugün kaç yaşındadır?", "A mother is {=k+1} times as old as her child. In {t} years she will be {=k*c} years older than the child (figure). How old is the child today?", "Eine Mutter ist {=k+1}-mal so alt wie ihr Kind. In {t} Jahren ist sie {=k*c} Jahre älter als das Kind (Abbildung). Wie alt ist das Kind heute?"],
      [["Yaş farkı hiç değişmez: {=k+1}x − x = {=k*c}", "The age gap never changes: {=k+1}x − x = {=k*c}", "Der Altersunterschied bleibt gleich: {=k+1}x − x = {=k*c}"], ["{k}x = {=k*c} ⇒ x = {y}", "{k}x = {=k*c} ⇒ x = {y}", "{k}x = {=k*c} ⇒ x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 130), w = 36; s.add(et(f, 20, 40, dil(f, "çocuk", "child", "Kind"), { size: 11, a: "start" }), f.rect(80, 28, w, 22, "liq"), f.rect(80, 28, w, 22, "ln"), et(f, 98, 40, "x", { size: 11, cls: "b" }), et(f, 20, 84, dil(f, "anne", "mother", "Mutter"), { size: 11, a: "start" })); for (let i = 0; i <= u.k; i++) s.add(f.rect(80 + i * w, 72, w, 22, "liq"), f.rect(80 + i * w, 72, w, 22, "ln"), et(f, 98 + i * w, 84, "x", { size: 11, cls: "b" })); s.add(f.polyline([[80 + w, 100], [80 + w, 106], [80 + (u.k + 1) * w, 106], [80 + (u.k + 1) * w, 100]], "ln"), et(f, 80 + w + (u.k * w) / 2, 120, dil(f, "fark: " + u.k * u.c + " yıl", "gap: " + u.k * u.c + " years", "Unterschied: " + u.k * u.c + " Jahre"), { size: 10, cls: "mut" })); return s; } }),
    // 2: karşılıklı hareket
    K({ v1: ar(40, 80, 10), v2: ar(50, 90, 10), t: ar(2, 5) }, "t", ["t + 1", "t - 1", "2 * t", "t + 2"], ["v1 != v2", "t - 1 != 1"],
      ["Aralarında {=(v1+v2)*t} km olan iki şehirden aynı anda birbirine doğru iki araç yola çıkıyor; hızları saatte {v1} km ve {v2} km'dir (şekil). Kaç saat sonra karşılaşırlar?", "Two vehicles leave at the same time from two cities {=(v1+v2)*t} km apart and drive towards each other at {v1} km/h and {v2} km/h (figure). After how many hours do they meet?", "Zwei Fahrzeuge starten gleichzeitig in zwei {=(v1+v2)*t} km entfernten Städten aufeinander zu, mit {v1} km/h und {v2} km/h (Abbildung). Nach wie vielen Stunden treffen sie sich?"],
      [["Her saat aradaki uzaklık {v1} + {v2} = {=v1+v2} km azalır", "The gap shrinks by {v1} + {v2} = {=v1+v2} km per hour", "Der Abstand schrumpft pro Stunde um {v1} + {v2} = {=v1+v2} km"], ["{=v1+v2}t = {=(v1+v2)*t} ⇒ t = {y}", "{=v1+v2}t = {=(v1+v2)*t} ⇒ t = {y}", "{=v1+v2}t = {=(v1+v2)*t} ⇒ t = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110); s.add(f.line(20, 60, 280, 60, "ln"), f.circle(20, 60, 6, "liq2"), f.circle(280, 60, 6, "liq2"), f.arrow(34, 44, 90, 44, "acc", 6), f.arrow(266, 44, 210, 44, "acc", 6), et(f, 62, 32, u.v1 + " km/sa", { size: 10 }), et(f, 238, 32, u.v2 + " km/sa", { size: 10 }), et(f, 150, 80, (u.v1 + u.v2) * u.t + " km", { size: 12, cls: "b" })); return s; } }),
    // 3: madeni paralar
    K({ n: ar(8, 20), b: ar(2, 9) }, "b", ["n - b", "b + 1", "2 * b", "n - 2 * b"], ["b < n - 1", "n - b != 2 * b", "n - 2 * b > 0", "n - 2 * b != b + 1"],
      ["Bir kumbarada yalnız 1 TL'lik ve 5 TL'lik madenî paralardan toplam {n} tane var; paraların toplamı {=n+4*b} TL'dir (şekil). Kaç tane 5 TL'lik para vardır?", "A money box holds {n} coins, all 1 TL or 5 TL; together they are worth {=n+4*b} TL (figure). How many 5 TL coins are there?", "In einer Spardose sind {n} Münzen, nur 1-TL- und 5-TL-Münzen; zusammen {=n+4*b} TL (Abbildung). Wie viele 5-TL-Münzen sind es?"],
      [["5 TL'lik sayısı x ⇒ 5x + 1 · ({n} − x) = {=n+4*b}", "Number of 5 TL coins x ⇒ 5x + 1 · ({n} − x) = {=n+4*b}", "Anzahl der 5-TL-Münzen x ⇒ 5x + 1 · ({n} − x) = {=n+4*b}"], ["4x = {=4*b} ⇒ x = {y}", "4x = {=4*b} ⇒ x = {y}", "4x = {=4*b} ⇒ x = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110); for (let i = 0; i < Math.min(u.n, 12); i++) { const x = 30 + i * 21; s.add(f.circle(x, 44, 9, "liq3"), f.circle(x, 44, 9, "ln"), et(f, x, 48, "?", { size: 9 })); } s.add(et(f, 150, 80, dil(f, u.n + " para, toplam " + (u.n + 4 * u.b) + " TL", u.n + " coins, " + (u.n + 4 * u.b) + " TL in all", u.n + " Münzen, zusammen " + (u.n + 4 * u.b) + " TL"), { size: 11, cls: "b" }), et(f, 150, 100, dil(f, "her biri 1 TL ya da 5 TL", "each 1 TL or 5 TL", "je 1 TL oder 5 TL"), { size: 10, cls: "mut" })); return s; } }),
    // 4: bilet türleri
    K({ N: ar(10, 30), a: ar(20, 60, 5), c: ar(10, 30, 5), k: ar(2, 9) }, "k", ["N - k", "k + 1", "k + 2", "N - k - 1"], ["a > c", "k < N - 2", "N - k != k + 1", "N - k - 1 != k + 2"],
      ["Bir tiyatroya yetişkin bileti {a} TL, öğrenci bileti {c} TL olmak üzere toplam {N} bilet satılmış ve {=a*k+c*(N-k)} TL toplanmıştır (şekil). Kaç yetişkin bileti satılmıştır?", "A theatre sold {N} tickets in all, adult tickets at {a} TL and student tickets at {c} TL, taking {=a*k+c*(N-k)} TL (figure). How many adult tickets were sold?", "Ein Theater verkaufte {N} Karten, Erwachsene zu {a} TL und Schüler zu {c} TL, und nahm {=a*k+c*(N-k)} TL ein (Abbildung). Wie viele Erwachsenenkarten wurden verkauft?"],
      [["{a}x + {c}({N} − x) = {=a*k+c*(N-k)} ⇒ {=a-c}x + {=c*N} = {=a*k+c*(N-k)}", "{a}x + {c}({N} − x) = {=a*k+c*(N-k)} ⇒ {=a-c}x + {=c*N} = {=a*k+c*(N-k)}", "{a}x + {c}({N} − x) = {=a*k+c*(N-k)} ⇒ {=a-c}x + {=c*N} = {=a*k+c*(N-k)}"], ["{=a-c}x = {=(a-c)*k} ⇒ x = {y}", "{=a-c}x = {=(a-c)*k} ⇒ x = {y}", "{=a-c}x = {=(a-c)*k} ⇒ x = {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "bilet", "ticket", "Karte"), dil(f, "yetişkin", "adult", "Erwachs."), dil(f, "öğrenci", "student", "Schüler"), dil(f, "toplam", "total", "gesamt")], [dil(f, "adet", "number", "Anzahl"), "x", u.N + " − x", String(u.N)], ["TL", String(u.a), String(u.c), String(u.a * u.k + u.c * (u.N - u.k))]], { ilk: 70, en: 70, boy: 30 }) }),
    // 5: kademeli ücretten miktar
    K({ n: ar(20, 50, 10), a: ar(2, 4), b: ar(1, 1), m: ar(5, 40) }, "n + m", ["m", "n", "n + 2 * m", "(n * a + m * b) / a"], ["(n * a + m * b) % a == 0", "a > b"],
      ["Bir fotokopici ilk {n} sayfanın her biri için {a} TL, sonraki her sayfa için {b} TL alıyor. {=n*a+m*b} TL ödeyen bir müşteri kaç sayfa fotokopi çektirmiştir (şekil)?", "A copy shop charges {a} TL per page for the first {n} pages and {b} TL for each further page. A customer pays {=n*a+m*b} TL. How many pages were copied (figure)?", "Ein Copyshop verlangt {a} TL pro Seite für die ersten {n} Seiten und {b} TL für jede weitere. Ein Kunde zahlt {=n*a+m*b} TL. Wie viele Seiten wurden kopiert (Abbildung)?"],
      [["İlk {n} sayfa: {=n*a} TL; kalan {=n*a+m*b} − {=n*a} = {=m*b} TL", "First {n} pages: {=n*a} TL; the rest {=n*a+m*b} − {=n*a} = {=m*b} TL", "Erste {n} Seiten: {=n*a} TL; Rest {=n*a+m*b} − {=n*a} = {=m*b} TL"], ["{=m*b} / {b} = {m} sayfa daha ⇒ toplam {y}", "{=m*b} / {b} = {m} more pages ⇒ total {y}", "{=m*b} / {b} = {m} weitere Seiten ⇒ zusammen {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "sayfa", "pages", "Seiten"), "1 – " + u.n, u.n + " +"], [dil(f, "sayfa başı", "per page", "pro Seite"), u.a + " TL", u.b + " TL"]], { ilk: 96, en: 80, boy: 30, not: dil(f, "ödenen: " + (u.n * u.a + u.m * u.b) + " TL", "paid: " + (u.n * u.a + u.m * u.b) + " TL", "bezahlt: " + (u.n * u.a + u.m * u.b) + " TL") }) }),
  ]);

  kalip("mat-9-denklem-parametre-zor", "mat-cebir", 9, 3, [
    // 1: çözümsüz denklem
    K({ c: ar(2, 9), d: ar(1, 9), e: ar(1, 9) }, "c", ["c + 1", "d", "c - 1", "c + d"], ["d != e", "d != c", "c - 1 != d"],
      ["(a − 1)x + {d} = ({c} − 1)x + {e} denkleminin çözümü olmadığına göre a kaçtır (şekil)?", "The equation (a − 1)x + {d} = ({c} − 1)x + {e} has no solution. What is a (figure)?", "Die Gleichung (a − 1)x + {d} = ({c} − 1)x + {e} hat keine Lösung. Wie groß ist a (Abbildung)?"],
      [["x'li terimler eşit olmalı, sabitler ({d} ≠ {e}) farklı: paralel iki doğru", "The x terms must match while the constants ({d} ≠ {e}) differ: two parallel lines", "Die x-Terme müssen gleich sein, die Konstanten ({d} ≠ {e}) verschieden: zwei parallele Geraden"], ["a − 1 = {c} − 1 ⇒ a = {y}", "a − 1 = {c} − 1 ⇒ a = {y}", "a − 1 = {c} − 1 ⇒ a = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 160); s.add(f.arrow(30, 130, 290, 130, "ln", 6), f.arrow(40, 140, 40, 10, "ln", 6)); [u.d, u.e].forEach((b, i) => s.add(f.line(40, 120 - b * 6, 280, 60 - b * 6, i ? "plot" : "ln"))); s.add(et(f, 160, 152, dil(f, "aynı eğim, farklı başlangıç: kesişmez", "same slope, different start: no meeting", "gleiche Steigung, anderer Start: kein Schnitt"), { size: 10, cls: "mut" })); return s; } }),
    // 2: her x için sağlanan denklem
    K({ p: ar(2, 7), q: ar(1, 9) }, "p + p * q", ["p", "p * q", "p + q", "2 * p * q"], ["p * q != p + q"],
      ["{p}(x + {q}) = ax + b eşitliği her x gerçek sayısı için doğru olduğuna göre a + b kaçtır (şekil)?", "{p}(x + {q}) = ax + b holds for every real x. What is a + b (figure)?", "{p}(x + {q}) = ax + b gilt für jedes reelle x. Wie groß ist a + b (Abbildung)?"],
      [["Sol taraf: {p}x + {=p*q}; her x için eşitse katsayılar eşittir", "Left side: {p}x + {=p*q}; for every x the coefficients must match", "Linke Seite: {p}x + {=p*q}; für jedes x müssen die Koeffizienten gleich sein"], ["a = {p}, b = {=p*q} ⇒ a + b = {y}", "a = {p}, b = {=p*q} ⇒ a + b = {y}", "a = {p}, b = {=p*q} ⇒ a + b = {y}"]],
      { figure: (u, f) => kutular(f, [[u.p + "(x + " + u.q + ")", "liq"], ["≡", "liq3"], ["ax + b", "liq2"]], { not: dil(f, "≡: her x için eşit", "≡: equal for every x", "≡: gleich für jedes x") }) }),
    // 3: ortak kök
    K({ r: ar(1, 8), m: ar(2, 5), c: ar(1, 9) }, "m * r + c", ["m * r", "r + c", "m * r - c", "m + r + c"], ["m * r - c > 0"],
      ["2x − {=2*r} = 0 ve {m}x − k = −{c} denklemlerinin çözümü aynı sayıdır (şekil). k kaçtır?", "The equations 2x − {=2*r} = 0 and {m}x − k = −{c} have the same solution (figure). What is k?", "Die Gleichungen 2x − {=2*r} = 0 und {m}x − k = −{c} haben dieselbe Lösung (Abbildung). Wie groß ist k?"],
      [["Birinci denklemden x = {r}", "From the first equation x = {r}", "Aus der ersten Gleichung x = {r}"], ["{m} · {r} − k = −{c} ⇒ k = {y}", "{m} · {r} − k = −{c} ⇒ k = {y}", "{m} · {r} − k = −{c} ⇒ k = {y}"]],
      { figure: (u, f) => kutular(f, [["2x − " + 2 * u.r + " = 0", "liq"], ["&", "liq3"], [u.m + "x − k = −" + u.c, "liq2"]], { not: dil(f, "aynı x iki denklemi de sağlar", "the same x solves both", "dasselbe x löst beide") }) }),
    // 4: çözümü verilen aralıkta olan parametre
    K({ a: ar(2, 5), lo: ar(1, 5), d: ar(3, 8) }, "d + 1", ["d", "d + 2", "a * d", "d - 1"], ["a * d != d + 2"],
      ["{a}x = k denkleminin çözümü {lo} ile {=lo+d} arasında (uçlar dahil) bir tam sayıdır (şekil). k kaç farklı değer alabilir?", "The solution of {a}x = k is an integer from {lo} to {=lo+d} (inclusive) (figure). How many different values can k take?", "Die Lösung von {a}x = k ist eine ganze Zahl von {lo} bis {=lo+d} (einschließlich) (Abbildung). Wie viele verschiedene Werte kann k annehmen?"],
      [["x = k/{a}; x'in her tam sayı değeri bir k verir: k = {a}x", "x = k/{a}; each integer x gives one k: k = {a}x", "x = k/{a}; jedes ganzzahlige x liefert ein k: k = {a}x"], ["x = {lo}, …, {=lo+d}: {y} değer", "x = {lo}, …, {=lo+d}: {y} values", "x = {lo}, …, {=lo+d}: {y} Werte"]],
      { figure: (u, f) => dogru(f, u.lo - 1, u.lo + u.d + 1, [[u.lo], [u.lo + u.d]], { aralik: [u.lo, u.lo + u.d], not: dil(f, "x bu aralıkta bir tam sayı", "x is an integer in this interval", "x ist eine ganze Zahl in diesem Intervall") }) }),
    // 5: iki denklemli sistem (yerine koyma)
    K({ x: ar(1, 9), z: ar(1, 9), k: ar(2, 4) }, "x + z", ["x", "z", "x * z", "k * x + z"], ["x != z", "x * z != x + z"],
      ["x + y = a ve y = {k}x − {=k*x-z} denklemlerinin ortak çözümünde x = {x} tür (şekil). a kaçtır?", "In the common solution of x + y = a and y = {k}x − {=k*x-z}, x = {x} (figure). What is a?", "In der gemeinsamen Lösung von x + y = a und y = {k}x − {=k*x-z} ist x = {x} (Abbildung). Wie groß ist a?"],
      [["y = {k} · {x} − {=k*x-z} = {z}", "y = {k} · {x} − {=k*x-z} = {z}", "y = {k} · {x} − {=k*x-z} = {z}"], ["a = x + y = {x} + {z} = {y}", "a = x + y = {x} + {z} = {y}", "a = x + y = {x} + {z} = {y}"]],
      { figure: (u, f) => kutular(f, [["x + y = a", "liq"], ["&", "liq3"], ["y = " + u.k + "x − " + (u.k * u.x - u.z), "liq2"]], { not: dil(f, "x = " + u.x + " ikinci denklemde yerine konur", "put x = " + u.x + " into the second equation", "x = " + u.x + " in die zweite Gleichung einsetzen") }) }),
  ]);

  kalip("mat-9-esitsizlik-karar-zor", "mat-cebir", 9, 3, [
    // 1: hangi dakikadan sonra B ucuz
    K({ A: ar(0, 40, 10), p: ar(3, 6), B: ar(60, 150, 10), q: ar(1, 2) }, "floor((B - A) / (p - q)) + 1", ["floor((B - A) / (p - q))", "floor((B - A) / (p - q)) + 2", "ceil(B / p)", "floor(B / (p - q))"], ["p > q", "(B - A) % (p - q) != 0", "B > A"],
      ["A tarifesi aylık {A} TL sabit ve dakikası {p} TL, B tarifesi aylık {B} TL sabit ve dakikası {q} TL'dir. En az kaç dakika konuşan biri için B tarifesi A'dan ucuzdur (şekil)?", "Plan A costs {A} TL a month plus {p} TL per minute; plan B {B} TL a month plus {q} TL per minute. From how many whole minutes on is plan B cheaper than A (figure)?", "Tarif A kostet {A} TL im Monat plus {p} TL pro Minute, Tarif B {B} TL plus {q} TL pro Minute. Ab wie vielen ganzen Minuten ist B billiger als A (Abbildung)?"],
      [["{B} + {q}x < {A} + {p}x ⇒ {=p-q}x > {=B-A}", "{B} + {q}x < {A} + {p}x ⇒ {=p-q}x > {=B-A}", "{B} + {q}x < {A} + {p}x ⇒ {=p-q}x > {=B-A}"], ["x > {=B-A} / {=p-q} ⇒ en az {y} dakika", "x > {=B-A} / {=p-q} ⇒ at least {y} minutes", "x > {=B-A} / {=p-q} ⇒ mindestens {y} Minuten"]],
      { figure: (u, f) => { const s = f.svg(300, 160), M = 2 * (u.B - u.A) / (u.p - u.q), top = u.A + u.p * M, X = (x) => 30 + (x / M) * 250, Y = (y) => 140 - (y / top) * 120; s.add(f.arrow(30, 140, 290, 140, "ln", 6), f.arrow(30, 140, 30, 10, "ln", 6), f.line(X(0), Y(u.A), X(M), Y(u.A + u.p * M), "plot"), f.line(X(0), Y(u.B), X(M), Y(u.B + u.q * M), "ln"), et(f, X(M) - 4, Y(u.A + u.p * M) + 14, "A", { size: 11, cls: "b", a: "end" }), et(f, X(M) - 4, Y(u.B + u.q * M) + 14, "B", { size: 11, cls: "b", a: "end" }), et(f, 284, 154, dil(f, "dakika", "minutes", "Minuten"), { size: 10, a: "end" }), et(f, 34, 16, "TL", { size: 10, a: "start" })); return s; } }),
    // 2: son sınavdan gereken en az puan
    K({ n: ar(2, 4), m: ar(55, 80), H: ar(65, 85), k: ar(1, 9) }, "(n + 1) * H - n * m", ["(n + 1) * H - n * m + k", "H", "2 * H - m", "(n + 1) * H - n * m - k"], ["(n + 1) * H - n * m <= 100", "(n + 1) * H - n * m > H", "k < 5"],
      ["Bir öğrencinin ilk {n} sınavının ortalaması {m} tür. Bir sonraki sınavdan sonra ortalamasının en az {H} olması için bu sınavdan en az kaç puan alması gerekir (şekil)?", "A student's mean over the first {n} tests is {m}. At least what score is needed on the next test for the mean to be at least {H} (figure)?", "Der Mittelwert der ersten {n} Tests ist {m}. Wie viele Punkte braucht es im nächsten Test mindestens, damit der Mittelwert mindestens {H} ist (Abbildung)?"],
      [["({n} · {m} + x) / {=n+1} ≥ {H} ⇒ {=n*m} + x ≥ {=(n+1)*H}", "({n} · {m} + x) / {=n+1} ≥ {H} ⇒ {=n*m} + x ≥ {=(n+1)*H}", "({n} · {m} + x) / {=n+1} ≥ {H} ⇒ {=n*m} + x ≥ {=(n+1)*H}"], ["x ≥ {y}", "x ≥ {y}", "x ≥ {y}"]],
      { figure: (u, f) => kartlar(f, [...Array(u.n).fill("?"), "x"], { vurgu: [u.n], not: dil(f, "ilk " + u.n + " sınav ortalaması " + u.m + ", hedef ortalama ≥ " + u.H, "first " + u.n + " tests: mean " + u.m + ", target mean ≥ " + u.H, "erste " + u.n + " Tests: Mittel " + u.m + ", Ziel ≥ " + u.H) }) }),
    // 3: iki ürünle bütçe
    K({ B: ar(200, 500, 10), a: ar(30, 60, 5), b: ar(10, 25, 5), n: ar(2, 5) }, "floor((B - n * a) / b)", ["floor((B - n * a) / b) + 1", "floor(B / b)", "floor((B - n * a) / b) - 1", "floor((B - a) / b)"], ["B - n * a > 2 * b", "(B - n * a) % b != 0", "floor((B - a) / b) != floor((B - n * a) / b) + 1"],
      ["{B} TL'si olan bir öğrenci tanesi {a} TL olan {n} kitap alacak, kalan parayla tanesi {b} TL olan defterlerden alabildiği kadar alacaktır (şekil). En çok kaç defter alabilir?", "A student with {B} TL buys {n} books at {a} TL each and then as many notebooks at {b} TL as possible (figure). At most how many notebooks?", "Ein Schüler mit {B} TL kauft {n} Bücher zu je {a} TL und dann so viele Hefte zu je {b} TL wie möglich (Abbildung). Wie viele Hefte höchstens?"],
      [["{n} · {a} + {b}y ≤ {B} ⇒ {b}y ≤ {=B-n*a}", "{n} · {a} + {b}y ≤ {B} ⇒ {b}y ≤ {=B-n*a}", "{n} · {a} + {b}y ≤ {B} ⇒ {b}y ≤ {=B-n*a}"], ["y ≤ {=B-n*a} / {b} ⇒ en çok {y}", "y ≤ {=B-n*a} / {b} ⇒ at most {y}", "y ≤ {=B-n*a} / {b} ⇒ höchstens {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110), L = 260 / u.B; s.add(f.rect(20, 40, u.B * L, 28, "ln")); for (let i = 0; i < u.n; i++) s.add(f.rect(20 + i * u.a * L, 40, u.a * L, 28, "liq"), f.rect(20 + i * u.a * L, 40, u.a * L, 28, "ln")); s.add(f.rect(20 + u.n * u.a * L, 40, (u.B - u.n * u.a) * L, 28, "ghost"), et(f, 20 + (u.n * u.a * L) / 2, 30, dil(f, u.n + " kitap", u.n + " books", u.n + " Bücher"), { size: 10 }), et(f, 20 + u.n * u.a * L + ((u.B - u.n * u.a) * L) / 2, 56, dil(f, "defterler ?", "notebooks ?", "Hefte ?"), { size: 10, cls: "b" }), et(f, 150, 92, dil(f, "bütçe " + u.B + " TL", "budget " + u.B + " TL", "Budget " + u.B + " TL"), { size: 11, cls: "mut" })); return s; } }),
    // 4: azalan su seviyesi
    K({ V: ar(400, 900, 50), r: ar(25, 60, 5), E: ar(50, 150, 10) }, "ceil((V - E) / r)", ["ceil((V - E) / r) + 1", "floor((V - E) / r)", "ceil(V / r)", "ceil((V - E) / r) + 2"], ["(V - E) % r != 0", "V > E + 2 * r", "ceil(V / r) != ceil((V - E) / r) + 1"],
      ["Bir depoda {V} L su vardır ve depodan saatte {r} L su kullanılmaktadır. Depodaki su en az kaç saat sonra {E} L'ye ya da daha aza düşer (şekil)?", "A tank holds {V} L of water and {r} L is used every hour. After at least how many whole hours is the water at {E} L or less (figure)?", "Ein Tank enthält {V} L Wasser, stündlich werden {r} L verbraucht. Nach wie vielen ganzen Stunden sind höchstens noch {E} L darin (Abbildung)?"],
      [["{V} − {r}t ≤ {E} ⇒ {r}t ≥ {=V-E}", "{V} − {r}t ≤ {E} ⇒ {r}t ≥ {=V-E}", "{V} − {r}t ≤ {E} ⇒ {r}t ≥ {=V-E}"], ["t ≥ {=V-E} / {r} ⇒ en az {y} saat", "t ≥ {=V-E} / {r} ⇒ at least {y} hours", "t ≥ {=V-E} / {r} ⇒ mindestens {y} Stunden"]],
      { figure: (u, f) => { const s = f.svg(300, 150), H = 110, Y = (v) => 130 - (v / u.V) * H; s.add(f.rect(110, 20, 80, H, "ln", 4), f.rect(110, Y(u.V), 80, (u.V / u.V) * H, "liq"), f.line(100, Y(u.E), 200, Y(u.E), "dash"), et(f, 96, Y(u.E) + 4, u.E + " L", { size: 10, a: "end", cls: "b" }), et(f, 204, Y(u.V) + 10, u.V + " L", { size: 10, a: "start" }), f.arrow(204, 60, 204, 100, "acc", 6), et(f, 214, 84, dil(f, "saatte " + u.r + " L", u.r + " L/h", u.r + " L/Std."), { size: 10, a: "start" })); return s; } }),
    // 5: kitabı bitirmek için en az gün
    K({ N: ar(150, 400, 10), b: ar(20, 45, 5) }, "ceil(N / b)", ["ceil(N / b) + 1", "floor(N / b)", "ceil(N / b) + 2", "floor(N / (b + 5))"], ["N % b != 0", "floor(N / (b + 5)) != floor(N / b)", "floor(N / (b + 5)) != ceil(N / b) + 1"],
      ["{N} sayfalık bir kitabı her gün en çok {b} sayfa okuyarak bitirmek isteyen bir öğrenci en az kaç günde bitirebilir (şekil)?", "A student reads at most {b} pages a day. In at least how many days can a {N}-page book be finished (figure)?", "Ein Schüler liest höchstens {b} Seiten pro Tag. In wie vielen Tagen kann er ein Buch mit {N} Seiten mindestens beenden (Abbildung)?"],
      [["{b}g ≥ {N} ⇒ g ≥ {N} / {b}", "{b}g ≥ {N} ⇒ g ≥ {N} / {b}", "{b}g ≥ {N} ⇒ g ≥ {N} / {b}"], ["Gün sayısı tam sayı: en az {y}", "Days are whole numbers: at least {y}", "Tage sind ganzzahlig: mindestens {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110), L = 260 / u.N; s.add(f.rect(20, 40, 260, 28, "ghost"), f.rect(20, 40, u.b * L, 28, "liq2"), f.rect(20, 40, u.b * L, 28, "ln"), f.rect(20, 40, 260, 28, "ln"), et(f, 20 + (u.b * L) / 2, 30, dil(f, "1 gün ≤ " + u.b, "1 day ≤ " + u.b, "1 Tag ≤ " + u.b), { size: 10, a: "start" }), et(f, 150, 92, u.N + dil(f, " sayfa", " pages", " Seiten"), { size: 11, cls: "mut" })); return s; } }),
  ]);
})();
