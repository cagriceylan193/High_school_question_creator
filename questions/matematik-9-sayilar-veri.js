// 9. sınıf matematik: üslü ve köklü gösterim, özdeşlikler; merkezi eğilim ve yayılım (ortalama, ortanca, tepe değer, açıklık).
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

  const ust = (t, u) => t + String(u).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c] || c).join("");
  const kok = (x) => "√" + x;
  // blok: üslü ifadeyi bloklarla gösteren basit kutu dizisi
  const kutular = (f, gruplar, { not } = {}) => {
    const s = f.svg(300, not ? 120 : 100), W = gruplar.map(([t]) => Math.max(44, t.length * 9.5 + 10)); let x = 150 - (W.reduce((p, q) => p + q, 0) + 8 * (W.length - 1)) / 2;
    gruplar.forEach(([t, cls], i) => { const w = W[i]; s.add(f.rect(x, 30, w, 40, cls || "liq", 6), f.rect(x, 30, w, 40, "ln", 6), et(f, x + w / 2, 50, t, { size: 14, cls: "b" })); x += w + 8; if (i < gruplar.length - 1 && gruplar[i + 1][0] === "") x += 0; });
    if (not) s.add(et(f, 150, 108, not, { size: 11, cls: "mut" }));
    return s;
  };
  const satir = (f, t, { not, alt } = {}) => { const s = f.svg(300, 100); s.add(f.rect(20, 18, 260, 48, "liq", 8), f.rect(20, 18, 260, 48, "ln", 8), et(f, 150, 42, t, { size: 15, cls: "b" })); if (not) s.add(et(f, 150, 86, not, { size: 11, cls: "mut" })); return s; };

  kalip("mat-9-uslu-gosterim-kolay", "mat-sayilar", 9, 1, [
    // 1: hücre bölünmesi
    K({ n: ar(3, 8) }, "pow(2, n)", ["2 * n", "pow(2, n - 1)", "n * n", "pow(2, n) + 2"], ["2 * n != n * n", "n * n != pow(2, n - 1)"],
      ["Başta 1 olan bir hücre her saat ikiye bölünüyor (şekil). {n} saat sonra kaç hücre olur?", "A single cell splits in two every hour (figure). How many cells are there after {n} hours?", "Eine Zelle teilt sich jede Stunde in zwei (Abbildung). Wie viele Zellen gibt es nach {n} Stunden?"],
      [["Her saat hücre sayısı 2 ile çarpılır", "Each hour the number of cells is multiplied by 2", "Jede Stunde wird die Zellzahl mit 2 multipliziert"], ["2 üzeri {n} = {y}", "2 to the power {n} = {y}", "2 hoch {n} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 130), Y = [24, 60, 96]; let prev = [150]; Y.forEach((y, d) => { const xs = []; prev.forEach((x) => { const g = 60 / Math.pow(2, d); if (d === 0) xs.push(x); else xs.push(x - g, x + g); }); if (d > 0) prev.forEach((x, i) => { s.add(f.line(x, Y[d - 1] + 8, xs[2 * i], y - 8, "thin"), f.line(x, Y[d - 1] + 8, xs[2 * i + 1], y - 8, "thin")); }); xs.forEach((x) => s.add(f.circle(x, y, 8, "liq"), f.circle(x, y, 8, "ln"))); s.add(et(f, 262, y + 4, d + dil(f, ". saat", " h", " Std."), { size: 10, cls: "mut", a: "start" })); prev = xs; }); s.add(et(f, 150, 122, "…  " + u.n + dil(f, " saat sonra ?", " hours later ?", " Stunden später ?"), { size: 11, cls: "mut" })); return s; } }),
    // 2: aynı tabanlı çarpma
    K({ a: ar(2, 9), b: ar(2, 9), t: ar(2, 5) }, "a + b", ["a * b", "a + b + 1", "t * (a + b)", "a + b - 1"], ["a != b"],
      ["{=t}<sup>{a}</sup> · {=t}<sup>{b}</sup> = {=t}<sup>x</sup> olduğuna göre x kaçtır (şekil)?", "If {=t}<sup>{a}</sup> · {=t}<sup>{b}</sup> = {=t}<sup>x</sup>, what is x (figure)?", "Wenn {=t}<sup>{a}</sup> · {=t}<sup>{b}</sup> = {=t}<sup>x</sup>, wie groß ist x (Abbildung)?"],
      [["Aynı tabanlı kuvvetler çarpılırken üsler toplanır", "When powers with the same base are multiplied, the exponents add", "Bei gleicher Basis werden beim Multiplizieren die Exponenten addiert"], ["x = {a} + {b} = {y}", "x = {a} + {b} = {y}", "x = {a} + {b} = {y}"]],
      { figure: (u, f) => kutular(f, [[dil(f, u.a + " tane " + u.t, u.a + " factors " + u.t, u.a + " Faktoren " + u.t), "liq"], ["·", "liq3"], [dil(f, u.b + " tane " + u.t, u.b + " factors " + u.t, u.b + " Faktoren " + u.t), "liq2"]], { not: dil(f, u.t + " sayısı toplam kaç kez çarpılıyor?", "how many factors of " + u.t + " in total?", "wie viele Faktoren " + u.t + " insgesamt?") }) }),
    // 3: kuvvetin kuvveti
    K({ a: ar(2, 6), b: ar(2, 5), t: ar(2, 7) }, "a * b", ["a + b", "a * b + 1", "pow(a, b)", "a * b - 1"], ["pow(a, b) != a * b + 1", "a != b"],
      ["Bir oyunda her seviyede puan, bir önceki seviyedeki puanın {t}<sup>{a}</sup> katı oluyor. Başlangıç puanı 1 olduğuna göre {b}. seviyedeki puan {t}<sup>x</sup> biçiminde yazılırsa x kaçtır (şekil)?", "In a game the score at each level is {t}<sup>{a}</sup> times the score at the level before. Starting from 1, the score at level {b} is {t}<sup>x</sup>. What is x (figure)?", "In einem Spiel ist die Punktzahl jeder Stufe das {t}<sup>{a}</sup>-Fache der vorigen. Ab 1 beträgt sie auf Stufe {b} dann {t}<sup>x</sup>. Wie groß ist x (Abbildung)?"],
      [["{=t}<sup>{a}</sup> ifadesi {b} kez çarpılıyor", "{=t}<sup>{a}</sup> is multiplied {b} times", "{=t}<sup>{a}</sup> wird {b}-mal multipliziert"], ["x = {a} · {b} = {y}", "x = {a} · {b} = {y}", "x = {a} · {b} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 110), n = u.b, w = Math.min(50, 260 / n - 6); for (let i = 0; i < n; i++) { const x = 150 - (n * (w + 6)) / 2 + i * (w + 6); s.add(f.rect(x, 30, w, 36, "liq", 5), f.rect(x, 30, w, 36, "ln", 5), et(f, x + w / 2, 48, ust(u.t, u.a), { size: 13, cls: "b" })); } s.add(et(f, 150, 92, dil(f, u.b + " tane aynı kutu çarpılıyor", u.b + " equal boxes multiplied", u.b + " gleiche Kästen multipliziert"), { size: 11, cls: "mut" })); return s; } }),
    // 4: küpün hacmi
    K({ a: ar(2, 6) }, "3 * a", ["a + 3", "pow(a, 3)", "2 * a", "3 * a + 1"], ["pow(a, 3) != 3 * a + 1", "a + 3 != 2 * a"],
      ["Bir kenarı 2<sup>{a}</sup> cm olan küpün hacmi 2<sup>x</sup> cm³ tür (şekil). x kaçtır?", "A cube with edge 2<sup>{a}</sup> cm has volume 2<sup>x</sup> cm³ (figure). What is x?", "Ein Würfel mit Kantenlänge 2<sup>{a}</sup> cm hat das Volumen 2<sup>x</sup> cm³ (Abbildung). Wie groß ist x?"],
      [["Hacim = kenar · kenar · kenar = (2<sup>{a}</sup>)<sup>3</sup>", "Volume = edge · edge · edge = (2<sup>{a}</sup>)<sup>3</sup>", "Volumen = Kante · Kante · Kante = (2<sup>{a}</sup>)<sup>3</sup>"], ["x = 3 · {a} = {y}", "x = 3 · {a} = {y}", "x = 3 · {a} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 150), a = 70, d = 30, x = 100, y = 50; s.add(f.poly([[x, y], [x + a, y], [x + a + d, y - d * 0.6], [x + d, y - d * 0.6]], "liq2"), f.poly([[x + a, y], [x + a + d, y - d * 0.6], [x + a + d, y + a - d * 0.6], [x + a, y + a]], "liq3"), f.rect(x, y, a, a, "liq"), f.rect(x, y, a, a, "ln"), f.polyline([[x, y], [x + d, y - d * 0.6], [x + a + d, y - d * 0.6], [x + a + d, y + a - d * 0.6], [x + a, y + a]], "ln"), f.line(x + a, y, x + a + d, y - d * 0.6, "ln"), et(f, x + a / 2, y + a + 16, ust(2, u.a) + " cm", { size: 12, cls: "b" }), et(f, x + a + d + 8, y + a / 2 - 8, ust(2, u.a) + " cm", { size: 11, a: "start" })); return s; } }),
    // 5: negatif üs
    K({ a: ar(2, 6), b: ar(4, 12) }, "b - a", ["a + b", "b - a + 1", "b", "b - a + 2"], ["b > a + 1"],
      ["Bir kapta 3<sup>{b}</sup> damla ilaç var. İlaç, 3<sup>−{a}</sup> ile çarpılarak seyreltiliyor ve damla sayısı 3<sup>x</sup> oluyor (şekil). x kaçtır?", "A container holds 3<sup>{b}</sup> drops of medicine. It is diluted by multiplying by 3<sup>−{a}</sup>, giving 3<sup>x</sup> drops (figure). What is x?", "Ein Gefäß enthält 3<sup>{b}</sup> Tropfen Arznei. Sie wird durch Multiplizieren mit 3<sup>−{a}</sup> verdünnt und ergibt 3<sup>x</sup> Tropfen (Abbildung). Wie groß ist x?"],
      [["3<sup>−{a}</sup> = 1 / 3<sup>{a}</sup>: {a} tane 3 ile bölmek demektir", "3<sup>−{a}</sup> = 1 / 3<sup>{a}</sup>: dividing by 3 {a} times", "3<sup>−{a}</sup> = 1 / 3<sup>{a}</sup>: {a}-mal durch 3 teilen"], ["x = {b} − {a} = {y}", "x = {b} − {a} = {y}", "x = {b} − {a} = {y}"]],
      { figure: (u, f) => kutular(f, [[dil(f, u.b + " tane 3", u.b + " factors 3", u.b + " Faktoren 3"), "liq"], ["÷", "liq3"], [dil(f, u.a + " tane 3", u.a + " factors 3", u.a + " Faktoren 3"), "liq2"]], { not: dil(f, "bölen 3'ler çarpılan 3'lerin bir kısmını götürür", "dividing 3s cancel some multiplying 3s", "teilende 3en kürzen einige der Faktoren 3") }) }),
  ]);

  kalip("mat-9-koklu-gosterim-kolay", "mat-sayilar", 9, 1, [
    // 1: karenin kenarı
    K({ m: ar(4, 15) }, "m", ["m * m", "2 * m", "m + 1", "m / 2"], ["m % 2 == 0"],
      ["Alanı {=m*m} cm² olan kare biçimli bir karonun bir kenarı kaç cm'dir (şekil)?", "A square tile has area {=m*m} cm². How long is one side, in cm (figure)?", "Eine quadratische Fliese hat {=m*m} cm² Fläche. Wie lang ist eine Seite in cm (Abbildung)?"],
      [["Kenar = √(alan) = √{=m*m}", "Side = √(area) = √{=m*m}", "Seite = √(Fläche) = √{=m*m}"], ["{y} · {y} = {=m*m} olduğundan kenar {y} cm", "Since {y} · {y} = {=m*m}, the side is {y} cm", "Da {y} · {y} = {=m*m}, ist die Seite {y} cm"]],
      { figure: (u, f) => { const s = f.svg(300, 150); s.add(f.rect(95, 20, 110, 110, "liq"), f.rect(95, 20, 110, 110, "ln"), et(f, 150, 80, (u.m * u.m) + " cm²", { size: 14, cls: "b" }), et(f, 150, 144, "?", { size: 12, cls: "b" }), et(f, 220, 80, "?", { size: 12, cls: "b" })); return s; } }),
    // 2: kök dışına çıkarma
    K({ m: ar(2, 9), k: ar(2, 7) }, "m", ["k", "m * m", "m + k", "m * k"], ["k != 4", "m != k", "m * k != m * m"],
      ["√{=k*m*m} sayısı a√{k} biçiminde yazılırsa a kaçtır (şekil)?", "If √{=k*m*m} is written as a√{k}, what is a (figure)?", "Schreibt man √{=k*m*m} als a√{k}, wie groß ist a (Abbildung)?"],
      [["{=k*m*m} = {=m*m} · {k} ve {=m*m} tam karedir", "{=k*m*m} = {=m*m} · {k} and {=m*m} is a perfect square", "{=k*m*m} = {=m*m} · {k}, und {=m*m} ist eine Quadratzahl"], ["√{=k*m*m} = √{=m*m} · √{k} = {y}√{k}", "√{=k*m*m} = √{=m*m} · √{k} = {y}√{k}", "√{=k*m*m} = √{=m*m} · √{k} = {y}√{k}"]],
      { figure: (u, f) => kutular(f, [["√" + (u.k * u.m * u.m), "liq"], ["=", "liq3"], ["√" + (u.m * u.m) + " · √" + u.k, "liq2"]], { not: dil(f, "tam kare çarpanı kökün dışına çıkar", "the square factor comes out of the root", "der Quadratfaktor kommt vor die Wurzel") }) }),
    // 3: kök çarpımı
    K({ p: ar(2, 7), q: ar(2, 6), k: ar(2, 7) }, "p * q * k", ["p * q", "p * q * k * k", "p + q + k", "k * (p + q)"], ["k != 4", "p != q"],
      ["√{=p*p*k} · √{=q*q*k} çarpımı kaçtır (şekil)?", "What is √{=p*p*k} · √{=q*q*k} (figure)?", "Wie groß ist √{=p*p*k} · √{=q*q*k} (Abbildung)?"],
      [["√{=p*p*k} · √{=q*q*k} = √{=p*p*q*q*k*k}", "√{=p*p*k} · √{=q*q*k} = √{=p*p*q*q*k*k}", "√{=p*p*k} · √{=q*q*k} = √{=p*p*q*q*k*k}"], ["{y} · {y} = {=p*p*q*q*k*k} ⇒ sonuç {y}", "{y} · {y} = {=p*p*q*q*k*k} ⇒ result {y}", "{y} · {y} = {=p*p*q*q*k*k} ⇒ Ergebnis {y}"]],
      { figure: (u, f) => satir(f, "√" + (u.p * u.p * u.k) + "  ·  √" + (u.q * u.q * u.k) + "  =  ?", { not: dil(f, "kökler çarpılınca kök içleri çarpılır", "multiply roots by multiplying what is inside", "Wurzeln multipliziert man über ihren Inhalt") }) }),
    // 4: kökün tam kısmı
    K({ n: ar(5, 90) }, "floor(sqrt(n))", ["floor(sqrt(n)) + 1", "floor(sqrt(n)) - 1", "floor(n / 2)", "floor(sqrt(n)) + 2"], ["floor(sqrt(n)) * floor(sqrt(n)) != n", "floor(sqrt(n)) >= 2"],
      ["√{n} sayısı sayı doğrusunda ardışık iki tam sayı arasındadır (şekil). Bu tam sayılardan küçük olanı kaçtır?", "On the number line, √{n} lies between two consecutive integers (figure). What is the smaller of them?", "Auf dem Zahlenstrahl liegt √{n} zwischen zwei aufeinanderfolgenden ganzen Zahlen (Abbildung). Welche ist die kleinere?"],
      [["{y}² = {=floor(sqrt(n))*floor(sqrt(n))} < {n} < {=(floor(sqrt(n))+1)*(floor(sqrt(n))+1)} = {=floor(sqrt(n))+1}²", "{y}² = {=floor(sqrt(n))*floor(sqrt(n))} < {n} < {=(floor(sqrt(n))+1)*(floor(sqrt(n))+1)} = {=floor(sqrt(n))+1}²", "{y}² = {=floor(sqrt(n))*floor(sqrt(n))} < {n} < {=(floor(sqrt(n))+1)*(floor(sqrt(n))+1)} = {=floor(sqrt(n))+1}²"], ["{y} < √{n} < {=floor(sqrt(n))+1}", "{y} < √{n} < {=floor(sqrt(n))+1}", "{y} < √{n} < {=floor(sqrt(n))+1}"]],
      { figure: (u, f) => { const s = f.svg(300, 100); s.add(f.arrow(10, 50, 292, 50, "ln", 7), f.line(90, 44, 90, 56, "ln"), f.line(210, 44, 210, 56, "ln"), et(f, 90, 72, "k", { size: 12, cls: "b" }), et(f, 210, 72, "k + 1", { size: 12, cls: "b" }), f.circle(90 + 120 * (Math.sqrt(u.n) - Math.floor(Math.sqrt(u.n))), 50, 4.5, "acc"), et(f, 90 + 120 * (Math.sqrt(u.n) - Math.floor(Math.sqrt(u.n))), 32, "√" + u.n, { size: 12, cls: "b" }), et(f, 150, 92, dil(f, "k ve k + 1 ardışık tam sayılar", "k and k + 1 are consecutive integers", "k und k + 1 sind aufeinanderfolgende ganze Zahlen"), { size: 10, cls: "mut" })); return s; } }),
    // 5: benzer köklerle toplama
    K({ a: ar(2, 9), b: ar(2, 9), m: ar(2, 5), k: ar(2, 7) }, "a + b * m", ["a + b", "a * b * m", "a + b + m", "(a + b) * m"], ["k != 4"],
      ["{a}√{k} + {b}√{=k*m*m} ifadesi c√{k} biçiminde yazılırsa c kaçtır (şekil)?", "If {a}√{k} + {b}√{=k*m*m} is written as c√{k}, what is c (figure)?", "Schreibt man {a}√{k} + {b}√{=k*m*m} als c√{k}, wie groß ist c (Abbildung)?"],
      [["√{=k*m*m} = {m}√{k}, yani {b}√{=k*m*m} = {=b*m}√{k}", "√{=k*m*m} = {m}√{k}, so {b}√{=k*m*m} = {=b*m}√{k}", "√{=k*m*m} = {m}√{k}, also {b}√{=k*m*m} = {=b*m}√{k}"], ["c = {a} + {=b*m} = {y}", "c = {a} + {=b*m} = {y}", "c = {a} + {=b*m} = {y}"]],
      { figure: (u, f) => kutular(f, [[u.a + "√" + u.k, "liq"], ["+", "liq3"], [u.b + "√" + (u.k * u.m * u.m), "liq2"]], { not: dil(f, "önce √" + (u.k * u.m * u.m) + " sayısını √" + u.k + " cinsinden yaz", "first write √" + (u.k * u.m * u.m) + " using √" + u.k, "schreibe zuerst √" + (u.k * u.m * u.m) + " mit √" + u.k) }) }),
  ]);

  // alan modeli: (x + a)² karesi, parçalarına ayrılmış
  const alanModel = (f, a, { ust, etiket = true } = {}) => {
    const s = f.svg(300, 204), X = 70, Y = 24, L = 110, A = 40;
    s.add(f.rect(X, Y, L, L, "liq"), f.rect(X + L, Y, A, L, "liq2"), f.rect(X, Y + L, L, A, "liq2"), f.rect(X + L, Y + L, A, A, "liq3"));
    [[X, Y, L, L], [X + L, Y, A, L], [X, Y + L, L, A], [X + L, Y + L, A, A]].forEach(([x, y, w, h]) => s.add(f.rect(x, y, w, h, "ln")));
    s.add(et(f, X + L / 2, Y - 8, "x", { size: 12, cls: "b" }), et(f, X + L + A / 2, Y - 8, String(a), { size: 12, cls: "b" }), et(f, X - 10, Y + L / 2, "x", { size: 12, cls: "b" }), et(f, X - 10, Y + L + A / 2, String(a), { size: 12, cls: "b" }));
    if (etiket) s.add(et(f, X + L / 2, Y + L / 2, "x²", { size: 13 }), et(f, X + L + A / 2, Y + L / 2, "?", { size: 12 }), et(f, X + L / 2, Y + L + A / 2, "?", { size: 12 }), et(f, X + L + A / 2, Y + L + A / 2, String(a * a), { size: 11 }));
    if (ust) s.add(et(f, 150, 190, ust, { size: 11, cls: "mut" }));
    return s;
  };

  kalip("mat-9-ozdeslik-kolay", "mat-sayilar", 9, 1, [
    // 1: (x + a)² açılımı
    K({ a: ar(2, 9) }, "2 * a", ["a", "a * a", "2 * a + 1", "a + 2"], ["a * a != 2 * a + 1"],
      ["Şekildeki karenin kenarı x + {a} tür. Alanı x² + bx + {=a*a} biçiminde yazılırsa b kaçtır?", "The square in the figure has side x + {a}. If its area is written as x² + bx + {=a*a}, what is b?", "Das Quadrat der Abbildung hat die Seite x + {a}. Schreibt man die Fläche als x² + bx + {=a*a}, wie groß ist b?"],
      [["İki dikdörtgen parçanın her biri {a}x", "Each of the two rectangles is {a}x", "Jedes der beiden Rechtecke ist {a}x"], ["b = {a} + {a} = {y}", "b = {a} + {a} = {y}", "b = {a} + {a} = {y}"]],
      { figure: (u, f) => alanModel(f, u.a, { ust: dil(f, "dört parçanın alanları toplamı", "sum of the four parts", "Summe der vier Teile") }) }),
    // 2: özdeşlikle hızlı kare
    K({ m: ar(2, 9), d: ar(1, 4) }, "(10 * m + d) * (10 * m + d)", ["100 * m * m + d * d", "(10 * m + d) * (10 * m + d) + 10", "100 * m * m + 10 * m * d + d * d", "(10 * m + d) * (10 * m + d) - 10"], [],
      ["{=10*m+d}² sayısı (a + b)² = a² + 2ab + b² özdeşliğiyle {=10*m}² + 2 · {=10*m} · {d} + {d}² olarak hesaplanıyor (şekil). Sonuç kaçtır?", "{=10*m+d}² is computed with (a + b)² = a² + 2ab + b² as {=10*m}² + 2 · {=10*m} · {d} + {d}² (figure). What is the result?", "{=10*m+d}² wird mit (a + b)² = a² + 2ab + b² als {=10*m}² + 2 · {=10*m} · {d} + {d}² berechnet (Abbildung). Wie lautet das Ergebnis?"],
      [["{=100*m*m} + {=20*m*d} + {=d*d}", "{=100*m*m} + {=20*m*d} + {=d*d}", "{=100*m*m} + {=20*m*d} + {=d*d}"], ["= {y}", "= {y}", "= {y}"]],
      { yakin: true, figure: (u, f) => alanModel(f, u.d, { etiket: false, ust: dil(f, "x yerine " + 10 * u.m + " konuyor", "x stands for " + 10 * u.m, "x steht für " + 10 * u.m) }) }),
    // 3: iki kare farkı
    K({ a: ar(31, 79), d: ar(2, 9) }, "2 * a * d - d * d", ["d * d", "(2 * a - d) * (d + 1)", "2 * a * d", "a * a - d * d"], ["a - d > 20"],
      ["{a}² − {=a-d}² farkı kaçtır (şekil)?", "What is {a}² − {=a-d}² (figure)?", "Wie groß ist {a}² − {=a-d}² (Abbildung)?"],
      [["a² − b² = (a − b)(a + b)", "a² − b² = (a − b)(a + b)", "a² − b² = (a − b)(a + b)"], ["({a} − {=a-d}) · ({a} + {=a-d}) = {d} · {=2*a-d} = {y}", "({a} − {=a-d}) · ({a} + {=a-d}) = {d} · {=2*a-d} = {y}", "({a} − {=a-d}) · ({a} + {=a-d}) = {d} · {=2*a-d} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 184), L = 120, l = L * (u.a - u.d) / u.a, X = 90, Y = 20; s.add(f.rect(X, Y, L, L, "liq2"), f.rect(X, Y, L, L, "ln"), f.rect(X, Y, l, l, "ghost"), f.rect(X, Y, l, l, "dash"), et(f, X + l / 2, Y + l / 2, (u.a - u.d) + "²", { size: 12 }), et(f, X + L / 2, Y + L + 14, String(u.a), { size: 11, cls: "b" }), et(f, X + L + 14, Y + L / 2, String(u.a), { size: 11, cls: "b" }), et(f, 150, 170, dil(f, "renkli L biçimli bölge", "the coloured L-shaped region", "der farbige L-förmige Bereich"), { size: 10, cls: "mut" })); return s; } }),
    // 4: iki kare farkını çarpanlara ayırma
    K({ a: ar(2, 12) }, "a", ["a * a", "2 * a", "a + 1", "a - 1"], ["a - 1 != 2"],
      ["x² − {=a*a} = (x − {a})(x + m) olduğuna göre m kaçtır (şekil)?", "If x² − {=a*a} = (x − {a})(x + m), what is m (figure)?", "Wenn x² − {=a*a} = (x − {a})(x + m), wie groß ist m (Abbildung)?"],
      [["x² − {=a*a} = x² − {a}², iki kare farkı", "x² − {=a*a} = x² − {a}², a difference of two squares", "x² − {=a*a} = x² − {a}², eine Differenz zweier Quadrate"], ["x² − {a}² = (x − {a})(x + {a}) ⇒ m = {y}", "x² − {a}² = (x − {a})(x + {a}) ⇒ m = {y}", "x² − {a}² = (x − {a})(x + {a}) ⇒ m = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 178), L = 120, l = 40, X = 90, Y = 20; s.add(f.rect(X, Y, L, L, "liq"), f.rect(X + L - l, Y + L - l, l, l, "ghost"), f.polyline([[X, Y], [X + L, Y], [X + L, Y + L - l], [X + L - l, Y + L - l], [X + L - l, Y + L], [X, Y + L], [X, Y]], "ln"), f.rect(X + L - l, Y + L - l, l, l, "dash"), et(f, X + L / 2, Y - 8, "x", { size: 12, cls: "b" }), et(f, X - 10, Y + L / 2, "x", { size: 12, cls: "b" }), et(f, X + L - l / 2, Y + L - l / 2, u.a + "²", { size: 11 }), et(f, 150, 164, dil(f, "büyük kareden küçük kare çıkarıldı", "a small square cut from the big one", "kleines Quadrat vom großen abgezogen"), { size: 10, cls: "mut" })); return s; } }),
    // 5: iki parantezin çarpımı
    K({ a: ar(1, 9), b: ar(1, 9) }, "a + b", ["a * b", "a + b + 1", "2 * (a + b)", "a * b + 1"], ["a != b", "a * b != a + b + 1"],
      ["(x + {a})(x + {b}) = x² + px + {=a*b} olduğuna göre p kaçtır (şekil)?", "If (x + {a})(x + {b}) = x² + px + {=a*b}, what is p (figure)?", "Wenn (x + {a})(x + {b}) = x² + px + {=a*b}, wie groß ist p (Abbildung)?"],
      [["Dikdörtgenin parçaları: x², {a}x, {b}x ve {=a*b}", "The rectangle's parts: x², {a}x, {b}x and {=a*b}", "Die Teile des Rechtecks: x², {a}x, {b}x und {=a*b}"], ["p = {a} + {b} = {y}", "p = {a} + {b} = {y}", "p = {a} + {b} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 190), X = 70, Y = 24, L = 110, A = 16 + u.a * 4, B = 16 + u.b * 4; s.add(f.rect(X, Y, L, L, "liq"), f.rect(X + L, Y, A, L, "liq2"), f.rect(X, Y + L, L, B, "liq2"), f.rect(X + L, Y + L, A, B, "liq3")); [[X, Y, L, L], [X + L, Y, A, L], [X, Y + L, L, B], [X + L, Y + L, A, B]].forEach(([x, y, w, h]) => s.add(f.rect(x, y, w, h, "ln"))); s.add(et(f, X + L / 2, Y - 8, "x", { size: 12, cls: "b" }), et(f, X + L + A / 2, Y - 8, String(u.a), { size: 12, cls: "b" }), et(f, X - 10, Y + L / 2, "x", { size: 12, cls: "b" }), et(f, X - 10, Y + L + B / 2, String(u.b), { size: 12, cls: "b" }), et(f, X + L / 2, Y + L / 2, "x²", { size: 13 }), et(f, X + L + A / 2, Y + L / 2, "?", { size: 12 }), et(f, X + L / 2, Y + L + B / 2, "?", { size: 12 })); return s; } }),
  ]);

  kalip("mat-9-ozdeslik-model-zor", "mat-sayilar", 9, 3, [
    // 1: toplamın ve farkın karelerinden çarpım
    K({ x: ar(2, 12), z: ar(1, 10) }, "x * z", ["(x + z) * (x + z) - (x - z) * (x - z)", "x * z + 1", "2 * x * z", "x + z"], ["x > z"],
      ["(a + b)² = {=(x+z)*(x+z)} ve (a − b)² = {=(x-z)*(x-z)} olduğuna göre a · b kaçtır (şekil)?", "Given (a + b)² = {=(x+z)*(x+z)} and (a − b)² = {=(x-z)*(x-z)}, what is a · b (figure)?", "Gegeben (a + b)² = {=(x+z)*(x+z)} und (a − b)² = {=(x-z)*(x-z)}. Wie groß ist a · b (Abbildung)?"],
      [["(a + b)² − (a − b)² = 4ab", "(a + b)² − (a − b)² = 4ab", "(a + b)² − (a − b)² = 4ab"], ["4ab = {=(x+z)*(x+z)} − {=(x-z)*(x-z)} = {=4*x*z} ⇒ ab = {y}", "4ab = {=(x+z)*(x+z)} − {=(x-z)*(x-z)} = {=4*x*z} ⇒ ab = {y}", "4ab = {=(x+z)*(x+z)} − {=(x-z)*(x-z)} = {=4*x*z} ⇒ ab = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 178), L = 130, p = L * u.x / (u.x + u.z), q = L - p, X = 85, Y = 18; s.add(f.rect(X, Y, L, L, "liq2"), f.rect(X, Y, L, L, "ln"), f.rect(X + q, Y + q, p - q, p - q, "liq"), f.rect(X + q, Y + q, p - q, p - q, "ln")); s.add(f.line(X + p, Y, X + p, Y + q, "thin"), f.line(X, Y + q, X + q, Y + q, "thin"), f.line(X + q, Y + p, X + q, Y + L, "thin"), f.line(X + p, Y + p, X + L, Y + p, "thin"), et(f, X + L / 2, Y + L / 2, "(a−b)²", { size: 9, halo: true }), et(f, X + p / 2, Y + q / 2, "ab", { size: 11 }), et(f, X + L + 16, Y + L / 2, "a + b", { size: 11, cls: "b", a: "start" }), et(f, 150, 164, "(a + b)² = 4ab + (a − b)²", { size: 10, cls: "mut" })); return s; } }),
    // 2: kenar artınca alan artışı
    K({ x: ar(3, 20), d: ar(1, 4) }, "x", ["x + d", "x - 1", "2 * x", "x + 2 * d"], ["x - 1 != d"],
      ["Kare biçimli bir bahçenin her kenarı {d} m uzatılınca alanı {=2*d*x+d*d} m² artıyor (şekil). Bahçenin ilk kenarı kaç m'dir?", "Each side of a square garden is extended by {d} m and its area grows by {=2*d*x+d*d} m² (figure). What was the original side, in m?", "Jede Seite eines quadratischen Gartens wird um {d} m verlängert, die Fläche wächst um {=2*d*x+d*d} m² (Abbildung). Wie lang war die Seite ursprünglich, in m?"],
      [["(x + {d})² − x² = {=2*d}x + {=d*d}", "(x + {d})² − x² = {=2*d}x + {=d*d}", "(x + {d})² − x² = {=2*d}x + {=d*d}"], ["{=2*d}x + {=d*d} = {=2*d*x+d*d} ⇒ x = {y}", "{=2*d}x + {=d*d} = {=2*d*x+d*d} ⇒ x = {y}", "{=2*d}x + {=d*d} = {=2*d*x+d*d} ⇒ x = {y}"]],
      { figure: (u, f) => alanModel(f, u.d, { etiket: false, ust: dil(f, "artış: iki şerit + köşe karesi", "increase: two strips + corner", "Zuwachs: 2 Streifen + Ecke") }) }),
    // 3: çarpımı özdeşlikle hesaplama
    K({ k: ar(2, 3), m: ar(1, 9) }, "pow(10, 2 * k) - m * m", ["pow(10, 2 * k)", "pow(10, 2 * k) + m * m", "pow(10, 2 * k) - 2 * m", "pow(10, 2 * k) - m * m - 1"], [],
      ["({=pow(10,k)} − {m}) · ({=pow(10,k)} + {m}) çarpımı kaçtır (şekil)?", "What is ({=pow(10,k)} − {m}) · ({=pow(10,k)} + {m}) (figure)?", "Wie groß ist ({=pow(10,k)} − {m}) · ({=pow(10,k)} + {m}) (Abbildung)?"],
      [["(a − b)(a + b) = a² − b², a = {=pow(10,k)}, b = {m}", "(a − b)(a + b) = a² − b², a = {=pow(10,k)}, b = {m}", "(a − b)(a + b) = a² − b², a = {=pow(10,k)}, b = {m}"], ["{=pow(10,2*k)} − {=m*m} = {y}", "{=pow(10,2*k)} − {=m*m} = {y}", "{=pow(10,2*k)} − {=m*m} = {y}"]],
      { yakin: true, figure: (u, f) => satir(f, (Math.pow(10, u.k) - u.m) + " · " + (Math.pow(10, u.k) + u.m) + " = ?", { not: dil(f, "iki çarpan " + Math.pow(10, u.k) + " sayısına eşit uzaklıkta", "both factors are equally far from " + Math.pow(10, u.k), "beide Faktoren sind gleich weit von " + Math.pow(10, u.k)) }) }),
    // 4: tam kare tamamlama
    K({ a: ar(2, 9), c: ar(1, 30) }, "a * a", ["2 * a", "a * a + c", "a * a - c", "4 * a"], ["a * a - c > 0", "a * a != 4 * a"],
      ["x² − {=2*a}x + k ifadesi bir tam kare, yani (x − m)² biçiminde olduğuna göre k kaçtır (şekil)?", "x² − {=2*a}x + k is a perfect square, i.e. of the form (x − m)². What is k (figure)?", "x² − {=2*a}x + k ist ein vollständiges Quadrat, also von der Form (x − m)². Wie groß ist k (Abbildung)?"],
      [["(x − m)² = x² − 2mx + m² ⇒ 2m = {=2*a} ⇒ m = {a}", "(x − m)² = x² − 2mx + m² ⇒ 2m = {=2*a} ⇒ m = {a}", "(x − m)² = x² − 2mx + m² ⇒ 2m = {=2*a} ⇒ m = {a}"], ["k = m² = {y}", "k = m² = {y}", "k = m² = {y}"]],
      { figure: (u, f) => alanModel(f, "m", { etiket: false, ust: "(x − m)² = x² − 2mx + m²" }) }),
    // 5: ardışık dört sayının çarpımı
    K({ n: ar(2, 12) }, "n * n + 3 * n + 1", ["n * n + 3 * n", "(n + 1) * (n + 2) + 1", "n * n + 1", "n * n + 2 * n + 1"], [],
      ["√({n} · {=n+1} · {=n+2} · {=n+3} + 1) kaçtır (şekil)?", "What is √({n} · {=n+1} · {=n+2} · {=n+3} + 1) (figure)?", "Wie groß ist √({n} · {=n+1} · {=n+2} · {=n+3} + 1) (Abbildung)?"],
      [["{n} · {=n+3} = {=n*(n+3)} ve {=n+1} · {=n+2} = {=n*(n+3)+2}; t = {=n*(n+3)} deyince t(t + 2) + 1 = (t + 1)²", "{n} · {=n+3} = {=n*(n+3)} and {=n+1} · {=n+2} = {=n*(n+3)+2}; with t = {=n*(n+3)}, t(t + 2) + 1 = (t + 1)²", "{n} · {=n+3} = {=n*(n+3)} und {=n+1} · {=n+2} = {=n*(n+3)+2}; mit t = {=n*(n+3)} gilt t(t + 2) + 1 = (t + 1)²"], ["√ = t + 1 = {y}", "√ = t + 1 = {y}", "√ = t + 1 = {y}"]],
      { yakin: true, figure: (u, f) => kutular(f, [[u.n + "·" + (u.n + 3), "liq"], ["·", "liq3"], [(u.n + 1) + "·" + (u.n + 2), "liq2"], ["+ 1", "liq3"]], { not: dil(f, "dıştakileri ve içtekileri ayrı çarp", "multiply the outer pair and the inner pair", "äußeres und inneres Paar getrennt multiplizieren") }) }),
  ]);

  // nokta grafiği: degerler x0..x0+n-1, sayilar her değerin tekrar sayısı
  const noktaGraf = (f, x0, sayilar, { not, baslik } = {}) => {
    const n = sayilar.length, s = f.svg(300, 158), w = 240 / n, X = (i) => 30 + w * i + w / 2;
    if (baslik) s.add(et(f, 150, 14, baslik, { size: 11, cls: "mut" }));
    s.add(f.line(20, 116, 280, 116, "ln"));
    sayilar.forEach((c, i) => { s.add(f.line(X(i), 112, X(i), 120, "ln"), et(f, X(i), 132, String(x0 + i), { size: 11 })); for (let k = 0; k < c; k++) s.add(f.circle(X(i), 104 - k * 14, 5, "liq2"), f.circle(X(i), 104 - k * 14, 5, "ln")); });
    if (not) s.add(et(f, 150, 150, not, { size: 10, cls: "mut" }));
    return s;
  };
  const yedi = (u) => [u.a, u.b, u.c, u.d, u.e];

  kalip("mat-9-merkezi-egilim-kolay", "mat-veri", 9, 1, [
    // 1: ortanca (karışık sıralı liste)
    K({ a: ar(2, 20), p1: ar(1, 6), p2: ar(1, 6), p3: ar(1, 6), p4: ar(1, 6), b: "a + p1", c: "b + p2", d: "c + p3", e: "d + p4" }, "c", ["b", "d", "(a + e) / 2", "e - a"], ["(a + e) % 2 == 0", "(a + e) / 2 != c"],
      ["Beş öğrencinin bir haftada okuduğu sayfa sayıları (onlarla) şekildeki kartlarda karışık sırayla yazılıdır. Bu verilerin ortancası kaçtır?", "The numbers of pages (in tens) five students read in a week are on the cards in mixed order. What is the median?", "Die Seitenzahlen (in Zehnern), die fünf Schüler in einer Woche gelesen haben, stehen ungeordnet auf den Karten. Wie groß ist der Median?"],
      [["Küçükten büyüğe: {a}, {b}, {c}, {d}, {e}", "In order: {a}, {b}, {c}, {d}, {e}", "Geordnet: {a}, {b}, {c}, {d}, {e}"], ["Ortadaki (3.) değer: {y}", "The middle (3rd) value: {y}", "Der mittlere (3.) Wert: {y}"]],
      { figure: (u, f) => kartlar(f, [u.d, u.a, u.e, u.c, u.b], { not: dil(f, "önce sırala, sonra ortadakini al", "sort first, then take the middle one", "zuerst ordnen, dann den mittleren nehmen") }) }),
    // 2: tepe değer (nokta grafiği)
    K({ x0: ar(0, 5), i: ar(1, 5), c1: ar(1, 3), c2: ar(1, 3), c3: ar(1, 3), c4: ar(1, 3), c5: ar(1, 3) }, "x0 + i - 1", ["x0 + pick(i, 2, 3, 4, 5, 1) - 1", "x0 + pick(i, 3, 4, 5, 1, 2) - 1", "x0 + 2", "x0 + 5"], ["pick(i, c1, c2, c3, c4, c5) == 3", "c1 + c2 + c3 + c4 + c5 - 3 <= 8", "if(c1 == 3, 1, 0) + if(c2 == 3, 1, 0) + if(c3 == 3, 1, 0) + if(c4 == 3, 1, 0) + if(c5 == 3, 1, 0) == 1"],
      ["Şekildeki nokta grafiği bir sınıftaki öğrencilerin kardeş sayılarını gösteriyor; her nokta bir öğrencidir. Verilerin tepe değeri kaçtır?", "The dot plot shows the numbers of siblings of students in a class; each dot is one student. What is the mode?", "Das Punktdiagramm zeigt die Geschwisterzahlen der Schüler einer Klasse; jeder Punkt ist ein Schüler. Wie groß ist der Modalwert?"],
      [["Tepe değer: en çok tekrar eden değer", "Mode: the value that occurs most often", "Modalwert: der häufigste Wert"], ["En uzun nokta sütunu {y} değerinde", "The tallest column of dots is at {y}", "Die höchste Punktsäule steht bei {y}"]],
      { figure: (u, f) => noktaGraf(f, u.x0, [u.c1, u.c2, u.c3, u.c4, u.c5], { not: dil(f, "kardeş sayısı", "number of siblings", "Anzahl der Geschwister") }) }),
    // 3: ortalama
    K({ a: ar(10, 40), b: ar(10, 40), c: ar(10, 40), d: ar(10, 40), e: ar(10, 40) }, "(a + b + c + d + e) / 5", ["(a + b + c + d + e) / 5 + 2", "(max(a, b, c, d, e) + min(a, b, c, d, e)) / 2", "a + b + c + d + e", "(a + b + c + d + e) / 5 - 2"], ["(a + b + c + d + e) % 5 == 0", "(max(a, b, c, d, e) + min(a, b, c, d, e)) % 2 == 0"],
      ["Bir fırının beş günde sattığı ekmek sayıları (yüz adet) şekildeki sütun grafiğinde verilmiştir. Günlük satışların aritmetik ortalaması kaç yüz adettir?", "The bar chart gives the numbers of loaves (hundreds) a bakery sold on five days. What is the mean daily sale, in hundreds?", "Das Säulendiagramm zeigt die an fünf Tagen verkauften Brote (Hunderte) einer Bäckerei. Wie groß ist der Mittelwert pro Tag, in Hunderten?"],
      [["Toplam: {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e}", "Total: {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e}", "Summe: {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e}"], ["{=a+b+c+d+e} / 5 = {y}", "{=a+b+c+d+e} / 5 = {y}", "{=a+b+c+d+e} / 5 = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 170), V = [u.a, u.b, u.c, u.d, u.e], g = dil(f, "Pt Sa Ça Pe Cu", "Mo Tu We Th Fr", "Mo Di Mi Do Fr").split(" "); s.add(f.line(40, 140, 280, 140, "ln"), f.line(40, 140, 40, 14, "ln")); V.forEach((v, i) => { const h = v * 3, x = 56 + i * 46; s.add(f.rect(x, 140 - h, 30, h, "liq"), f.rect(x, 140 - h, 30, h, "ln"), et(f, x + 15, 134 - h, String(v), { size: 11, cls: "b" }), et(f, x + 15, 156, g[i], { size: 11 })); }); return s; } }),
    // 4: açıklık (tablo)
    K({ a: ar(5, 30), b: ar(5, 30), c: ar(5, 30), d: ar(5, 30), e: ar(5, 30), g: ar(5, 30) }, "max(a, b, c, d, e, g) - min(a, b, c, d, e, g)", ["max(a, b, c, d, e, g)", "max(a, b, c, d, e, g) - min(a, b, c, d, e, g) + 1", "g - a", "(a + b + c + d + e + g) / 6"], ["(a + b + c + d + e + g) % 6 == 0", "g > a", "max(a, b, c, d, e, g) - min(a, b, c, d, e, g) >= 8"],
      ["Tabloda bir şehirde altı gün ölçülen en yüksek sıcaklıklar (°C) verilmiştir. Bu verilerin açıklığı kaçtır?", "The table gives the highest temperatures (°C) measured in a city on six days. What is the range of the data?", "Die Tabelle zeigt die Höchsttemperaturen (°C) einer Stadt an sechs Tagen. Wie groß ist die Spannweite?"],
      [["En büyük: {=max(a,b,c,d,e,g)}, en küçük: {=min(a,b,c,d,e,g)}", "Largest: {=max(a,b,c,d,e,g)}, smallest: {=min(a,b,c,d,e,g)}", "Größter: {=max(a,b,c,d,e,g)}, kleinster: {=min(a,b,c,d,e,g)}"], ["Açıklık = {=max(a,b,c,d,e,g)} − {=min(a,b,c,d,e,g)} = {y}", "Range = {=max(a,b,c,d,e,g)} − {=min(a,b,c,d,e,g)} = {y}", "Spannweite = {=max(a,b,c,d,e,g)} − {=min(a,b,c,d,e,g)} = {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "gün", "day", "Tag"), "1", "2", "3", "4", "5", "6"], ["°C", String(u.a), String(u.b), String(u.c), String(u.d), String(u.e), String(u.g)]], { ilk: 50, en: 38, boy: 30, not: dil(f, "açıklık = en büyük − en küçük", "range = largest − smallest", "Spannweite = größter − kleinster") }) }),
    // 5: ortalamadan eksik veri
    K({ m: ar(10, 30), a: ar(5, 40), b: ar(5, 40), c: ar(5, 40) }, "4 * m - a - b - c", ["m", "4 * m - a - b", "3 * m - a - b - c", "4 * m - a - b - c + 4"], ["4 * m - a - b - c > 0", "3 * m - a - b - c > 0"],
      ["Dört arkadaşın bir oyundaki puanlarının ortalaması {m} tür. Üç arkadaşın puanı şekilde verilmiştir. Dördüncü arkadaşın puanı kaçtır?", "The mean score of four friends in a game is {m}. Three of the scores are given in the figure. What is the fourth friend's score?", "Der mittlere Punktestand von vier Freunden in einem Spiel ist {m}. Drei Punktzahlen stehen in der Abbildung. Wie viele Punkte hat der vierte Freund?"],
      [["Toplam puan = 4 · {m} = {=4*m}", "Total = 4 · {m} = {=4*m}", "Summe = 4 · {m} = {=4*m}"], ["{=4*m} − ({a} + {b} + {c}) = {y}", "{=4*m} − ({a} + {b} + {c}) = {y}", "{=4*m} − ({a} + {b} + {c}) = {y}"]],
      { figure: (u, f) => kartlar(f, [u.a, u.b, u.c, "?"], { not: dil(f, "ortalama " + u.m, "mean " + u.m, "Mittelwert " + u.m) }) }),
  ]);

  const sikTablo = (f, baslik, x0, F, not) => tablo(f, [[baslik, ...F.map((_, i) => String(x0 + i))], [dil(f, "kişi", "people", "Personen"), ...F.map(String)]], { ilk: 96, en: 38, boy: 30, not });
  kalip("mat-9-siklik-tablosu-kolay", "mat-veri", 9, 1, [
    // 1: sıklık tablosundan ortalama
    K({ f0: ar(1, 6), f1: ar(1, 6), f2: ar(1, 6), f3: ar(1, 6) }, "(f1 + 2 * f2 + 3 * f3) / (f0 + f1 + f2 + f3)", ["f0 + f1 + f2 + f3", "(f1 + 2 * f2 + 3 * f3) / (f0 + f1 + f2 + f3) + 1", "f1 + f2 + f3", "f1 + 2 * f2 + 3 * f3"], ["(f1 + 2 * f2 + 3 * f3) % (f0 + f1 + f2 + f3) == 0"],
      ["Tabloda bir grubun kardeş sayıları ve her kardeş sayısına sahip kişi sayısı verilmiştir. Kardeş sayılarının aritmetik ortalaması kaçtır?", "The table gives numbers of siblings and how many people have each. What is the mean number of siblings?", "Die Tabelle zeigt Geschwisterzahlen und wie viele Personen jeweils so viele haben. Wie groß ist die mittlere Geschwisterzahl?"],
      [["Toplam kardeş: 0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} = {=f1+2*f2+3*f3}; kişi: {=f0+f1+f2+f3}", "Total siblings: 0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} = {=f1+2*f2+3*f3}; people: {=f0+f1+f2+f3}", "Geschwister gesamt: 0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} = {=f1+2*f2+3*f3}; Personen: {=f0+f1+f2+f3}"], ["{=f1+2*f2+3*f3} / {=f0+f1+f2+f3} = {y}", "{=f1+2*f2+3*f3} / {=f0+f1+f2+f3} = {y}", "{=f1+2*f2+3*f3} / {=f0+f1+f2+f3} = {y}"]],
      { figure: (u, f) => sikTablo(f, dil(f, "kardeş", "siblings", "Geschwister"), 0, [u.f0, u.f1, u.f2, u.f3], dil(f, "her değeri kişi sayısıyla çarp", "multiply each value by its count", "jeden Wert mit seiner Anzahl multiplizieren")) }),
    // 2: sıklık tablosundan ortanca
    K({ f1: ar(1, 5), f2: ar(1, 5), f3: ar(1, 5), f4: ar(1, 5), f5: ar(1, 5) }, "if(f1 >= (f1 + f2 + f3 + f4 + f5 + 1) / 2, 1, if(f1 + f2 >= (f1 + f2 + f3 + f4 + f5 + 1) / 2, 2, if(f1 + f2 + f3 >= (f1 + f2 + f3 + f4 + f5 + 1) / 2, 3, if(f1 + f2 + f3 + f4 >= (f1 + f2 + f3 + f4 + f5 + 1) / 2, 4, 5))))", ["3", "if(f1 >= max(f2, f3, f4, f5), 1, if(f2 >= max(f3, f4, f5), 2, if(f3 >= max(f4, f5), 3, if(f4 >= f5, 4, 5))))", "(f1 + f2 + f3 + f4 + f5 + 1) / 2", "5"], ["(f1 + f2 + f3 + f4 + f5) % 2 == 1"],
      ["Bir anketteki memnuniyet puanları (1–5) ve her puanı veren kişi sayısı tabloda verilmiştir. Puanların ortancası kaçtır?", "The table gives satisfaction scores (1–5) and how many people gave each. What is the median score?", "Die Tabelle zeigt Zufriedenheitswerte (1–5) und wie viele Personen sie vergaben. Wie groß ist der Median?"],
      [["{=f1+f2+f3+f4+f5} kişi: sıralanınca ortadaki {=(f1+f2+f3+f4+f5+1)/2}. kişi", "{=f1+f2+f3+f4+f5} people: the middle one in order is number {=(f1+f2+f3+f4+f5+1)/2}", "{=f1+f2+f3+f4+f5} Personen: geordnet ist die mittlere die Nummer {=(f1+f2+f3+f4+f5+1)/2}"], ["Birikimli sayılara bakınca ortanca {y}", "Counting up the table, the median is {y}", "Aufsummiert ergibt sich der Median {y}"]],
      { figure: (u, f) => sikTablo(f, dil(f, "puan", "score", "Wert"), 1, [u.f1, u.f2, u.f3, u.f4, u.f5], dil(f, "toplam kişi tek sayı", "the total number of people is odd", "die Gesamtzahl ist ungerade")) }),
    // 3: sıklık tablosundan açıklık ve kişi
    K({ x0: ar(10, 20), f1: ar(0, 4), f2: ar(1, 5), f3: ar(1, 5), f4: ar(1, 5), f5: ar(0, 4), k: ar(1, 3) }, "if(f5 > 0, 4, 3) - if(f1 > 0, 0, 1)", ["4", "f1 + f2 + f3 + f4 + f5", "if(f5 > 0, 4, 3) - if(f1 > 0, 0, 1) + 1", "x0 + 4"], ["f1 == 0 || f5 == 0"],
      ["Tabloda bir sınıftaki öğrencilerin yaşlara göre sayısı verilmiştir (0, o yaşta öğrenci olmadığını gösterir). Yaşların açıklığı kaçtır?", "The table gives the number of students of each age in a class (0 means no student of that age). What is the range of the ages?", "Die Tabelle zeigt, wie viele Schüler einer Klasse jedes Alter haben (0 heißt: niemand in diesem Alter). Wie groß ist die Spannweite der Alter?"],
      [["En küçük yaş: {=x0+if(f1>0,0,1)}, en büyük yaş: {=x0+if(f5>0,4,3)}", "Youngest: {=x0+if(f1>0,0,1)}, oldest: {=x0+if(f5>0,4,3)}", "Jüngstes Alter: {=x0+if(f1>0,0,1)}, ältestes: {=x0+if(f5>0,4,3)}"], ["Açıklık {y}", "Range {y}", "Spannweite {y}"]],
      { figure: (u, f) => sikTablo(f, dil(f, "yaş", "age", "Alter"), u.x0, [u.f1, u.f2, u.f3, u.f4, u.f5], dil(f, "0 olan sütunlar veride yok", "columns with 0 are not in the data", "Spalten mit 0 gehören nicht zu den Daten")) }),
    // 4: toplam (değer · sıklık)
    K({ f0: ar(1, 5), f1: ar(1, 6), f2: ar(1, 6), f3: ar(1, 5), f4: ar(1, 4) }, "f1 + 2 * f2 + 3 * f3 + 4 * f4", ["f0 + f1 + f2 + f3 + f4", "f1 + f2 + f3 + f4", "10", "f1 + 2 * f2 + 3 * f3 + 4 * f4 + f0"], [],
      ["Tabloda bir sınıftaki öğrencilerin tatilde okuduğu kitap sayıları ve her sayıyı okuyan öğrenci sayısı verilmiştir. Sınıfta toplam kaç kitap okunmuştur?", "The table gives how many books students in a class read over the holiday and how many students read each number. How many books were read in total?", "Die Tabelle zeigt, wie viele Bücher Schüler einer Klasse in den Ferien gelesen haben, und wie viele Schüler jeweils. Wie viele Bücher wurden insgesamt gelesen?"],
      [["Her kitap sayısı, o sayıyı okuyan öğrenci sayısıyla çarpılır", "Each number of books is multiplied by how many students read it", "Jede Bücherzahl wird mit der Schülerzahl multipliziert"], ["0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} + 4 · {f4} = {y}", "0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} + 4 · {f4} = {y}", "0 · {f0} + 1 · {f1} + 2 · {f2} + 3 · {f3} + 4 · {f4} = {y}"]],
      { figure: (u, f) => sikTablo(f, dil(f, "kitap", "books", "Bücher"), 0, [u.f0, u.f1, u.f2, u.f3, u.f4], dil(f, "2 kitap okuyan " + u.f2 + " kişi: " + 2 * u.f2 + " kitap", u.f2 + " people read 2 books: " + 2 * u.f2 + " books", u.f2 + " Personen lasen 2 Bücher: " + 2 * u.f2 + " Bücher")) }),
    // 5: en sık ve en seyrek arasındaki fark
    K({ f1: ar(1, 12), f2: ar(1, 12), f3: ar(1, 12), f4: ar(1, 12), f5: ar(1, 12) }, "max(f1, f2, f3, f4, f5) - min(f1, f2, f3, f4, f5)", ["max(f1, f2, f3, f4, f5)", "f5 - f1", "max(f1, f2, f3, f4, f5) - min(f1, f2, f3, f4, f5) + 1", "4"], ["f5 > f1"],
      ["Tabloda bir kantinde beş ürünü tercih eden öğrenci sayıları verilmiştir. En çok tercih edilen ürünü seçenler, en az tercih edileni seçenlerden kaç kişi fazladır?", "The table gives how many students chose each of five canteen items. How many more students chose the most popular item than the least popular one?", "Die Tabelle zeigt, wie viele Schüler jedes von fünf Kantinenprodukten wählten. Wie viele mehr wählten das beliebteste als das am wenigsten gewählte?"],
      [["En büyük sıklık {=max(f1,f2,f3,f4,f5)}, en küçük sıklık {=min(f1,f2,f3,f4,f5)}", "Largest count {=max(f1,f2,f3,f4,f5)}, smallest {=min(f1,f2,f3,f4,f5)}", "Größte Anzahl {=max(f1,f2,f3,f4,f5)}, kleinste {=min(f1,f2,f3,f4,f5)}"], ["Fark {y}", "Difference {y}", "Unterschied {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "ürün", "item", "Produkt"), "A", "B", "C", "D", "E"], [dil(f, "kişi", "people", "Personen"), String(u.f1), String(u.f2), String(u.f3), String(u.f4), String(u.f5)]], { ilk: 96, en: 38, boy: 30 }) }),
  ]);

  kalip("mat-9-veri-karsilastir-kolay", "mat-veri", 9, 1, [
    // 1: iki grubun ortalama farkı
    K({ a1: ar(4, 10), a2: ar(4, 10), a3: ar(4, 10), b1: ar(4, 10), b2: ar(4, 10), b3: ar(4, 10) }, "abs((a1 + a2 + a3) - (b1 + b2 + b3)) / 3", ["abs((a1 + a2 + a3) - (b1 + b2 + b3))", "abs((a1 + a2 + a3) - (b1 + b2 + b3)) / 3 + 1", "abs(a1 - b1)", "abs(max(a1, a2, a3) - max(b1, b2, b3))"], ["abs((a1 + a2 + a3) - (b1 + b2 + b3)) % 3 == 0", "abs((a1 + a2 + a3) - (b1 + b2 + b3)) > 0"],
      ["Sütun grafiğinde A ve B takımlarının üç maçta attığı gol sayıları verilmiştir. İki takımın maç başına gol ortalamaları farkı kaçtır?", "The bar chart shows the goals teams A and B scored in three matches. What is the difference between their mean goals per match?", "Das Säulendiagramm zeigt die Tore der Teams A und B in drei Spielen. Wie groß ist der Unterschied ihrer Torschnitte pro Spiel?"],
      [["A: ({a1} + {a2} + {a3}) / 3 = {=(a1+a2+a3)/3}; B: ({b1} + {b2} + {b3}) / 3 = {=(b1+b2+b3)/3}", "A: ({a1} + {a2} + {a3}) / 3 = {=(a1+a2+a3)/3}; B: ({b1} + {b2} + {b3}) / 3 = {=(b1+b2+b3)/3}", "A: ({a1} + {a2} + {a3}) / 3 = {=(a1+a2+a3)/3}; B: ({b1} + {b2} + {b3}) / 3 = {=(b1+b2+b3)/3}"], ["Fark {y}", "Difference {y}", "Unterschied {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 170), A = [u.a1, u.a2, u.a3], B = [u.b1, u.b2, u.b3]; s.add(f.line(30, 140, 290, 140, "ln")); for (let i = 0; i < 3; i++) { const x = 50 + i * 80; s.add(f.rect(x, 140 - A[i] * 10, 24, A[i] * 10, "liq"), f.rect(x, 140 - A[i] * 10, 24, A[i] * 10, "ln"), f.rect(x + 26, 140 - B[i] * 10, 24, B[i] * 10, "liq2"), f.rect(x + 26, 140 - B[i] * 10, 24, B[i] * 10, "ln"), et(f, x + 12, 134 - A[i] * 10, String(A[i]), { size: 10, cls: "b" }), et(f, x + 38, 134 - B[i] * 10, String(B[i]), { size: 10, cls: "b" }), et(f, x + 25, 156, (i + 1) + dil(f, ". maç", ". match", ". Spiel"), { size: 10 })); } s.add(f.rect(210, 8, 10, 10, "liq"), et(f, 224, 14, "A", { size: 10, a: "start" }), f.rect(244, 8, 10, 10, "liq2"), et(f, 258, 14, "B", { size: 10, a: "start" })); return s; } }),
    // 2: herkese sabit ekleme
    K({ n: ar(10, 30), m: ar(40, 80), c: ar(2, 15) }, "m + c", ["m", "m + 2 * c", "m + n * c", "m - c"], [],
      ["Bir sınavda {n} öğrencinin puan ortalaması {m} tür. Öğretmen her öğrencinin puanına {c} puan ekliyor (şekil). Yeni ortalama kaçtır?", "In a test the mean score of {n} students is {m}. The teacher adds {c} points to every score (figure). What is the new mean?", "In einem Test ist der Mittelwert von {n} Schülern {m}. Die Lehrkraft addiert zu jeder Punktzahl {c} Punkte (Abbildung). Wie groß ist der neue Mittelwert?"],
      [["Toplam {n} · {c} = {=n*c} puan artar; kişi sayısı aynı", "The total grows by {n} · {c} = {=n*c}; the count stays the same", "Die Summe wächst um {n} · {c} = {=n*c}; die Anzahl bleibt"], ["Yeni ortalama {m} + {c} = {y}", "New mean {m} + {c} = {y}", "Neuer Mittelwert {m} + {c} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 150); s.add(f.line(30, 124, 270, 124, "ln"), f.rect(70, 124 - u.m, 60, u.m, "liq"), f.rect(70, 124 - u.m, 60, u.m, "ln"), f.rect(170, 124 - u.m, 60, u.m, "liq"), f.rect(170, 124 - u.m - u.c, 60, u.c, "liq2"), f.rect(170, 124 - u.m - u.c, 60, u.m + u.c, "ln"), et(f, 100, 118 - u.m, String(u.m), { size: 11, cls: "b" }), et(f, 200, 118 - u.m - u.c, "?", { size: 12, cls: "b" }), et(f, 100, 140, dil(f, "önce", "before", "vorher"), { size: 11 }), et(f, 200, 140, dil(f, "her puana +" + u.c, "+" + u.c + " to each", "+" + u.c + " für jeden"), { size: 11 })); return s; } }),
    // 3: yeni veri eklenince ortalama
    K({ n: ar(4, 9), m: ar(10, 30), k: ar(1, 6) }, "m + k", ["m", "(n * m + m + k) / n", "m + k * (n + 1)", "m + 2 * k"], ["(n * m + m + k) % n == 0"],
      ["{n} oyuncunun puan ortalaması {m} tür. Takıma {=m+k*(n+1)} puanlı yeni bir oyuncu katılıyor (şekil). {=n+1} oyuncunun puan ortalaması kaç olur?", "The mean score of {n} players is {m}. A new player with {=m+k*(n+1)} points joins (figure). What is the mean of the {=n+1} players?", "Der Mittelwert von {n} Spielern ist {m}. Ein neuer Spieler mit {=m+k*(n+1)} Punkten kommt dazu (Abbildung). Wie groß ist der Mittelwert der {=n+1} Spieler?"],
      [["Eski toplam {n} · {m} = {=n*m}; yeni toplam {=n*m} + {=m+k*(n+1)} = {=n*m+m+k*(n+1)}", "Old total {n} · {m} = {=n*m}; new total {=n*m} + {=m+k*(n+1)} = {=n*m+m+k*(n+1)}", "Alte Summe {n} · {m} = {=n*m}; neue Summe {=n*m} + {=m+k*(n+1)} = {=n*m+m+k*(n+1)}"], ["{=n*m+m+k*(n+1)} / {=n+1} = {y}", "{=n*m+m+k*(n+1)} / {=n+1} = {y}", "{=n*m+m+k*(n+1)} / {=n+1} = {y}"]],
      { figure: (u, f) => kartlar(f, [...(u.n <= 5 ? Array(u.n).fill("?") : ["?", "?", "?", "…", "?"]), String(u.m + u.k * (u.n + 1))], { vurgu: [Math.min(u.n, 5)], not: dil(f, u.n + " oyuncu: ortalama " + u.m + ",  yeni oyuncu: " + (u.m + u.k * (u.n + 1)), u.n + " players: mean " + u.m + ",  new: " + (u.m + u.k * (u.n + 1)), u.n + " Spieler: Mittel " + u.m + ",  neu: " + (u.m + u.k * (u.n + 1))) }) }),
    // 4: verileri katlayınca açıklık
    K({ lo: ar(2, 20), R: ar(5, 25), k: ar(2, 4) }, "k * R", ["R", "R + k", "k * R + k", "k * (lo + R)"], [],
      ["Bir verinin en küçük değeri {lo}, en büyük değeri {=lo+R} dir. Verilerin her biri {k} ile çarpılıyor (şekil). Yeni verilerin açıklığı kaçtır?", "The smallest value of a data set is {lo} and the largest is {=lo+R}. Every value is multiplied by {k} (figure). What is the range of the new data?", "Der kleinste Wert einer Datenreihe ist {lo}, der größte {=lo+R}. Jeder Wert wird mit {k} multipliziert (Abbildung). Wie groß ist die neue Spannweite?"],
      [["Yeni en küçük {=k*lo}, yeni en büyük {=k*(lo+R)}", "New smallest {=k*lo}, new largest {=k*(lo+R)}", "Neuer kleinster {=k*lo}, neuer größter {=k*(lo+R)}"], ["{=k*(lo+R)} − {=k*lo} = {y}", "{=k*(lo+R)} − {=k*lo} = {y}", "{=k*(lo+R)} − {=k*lo} = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120), M = u.k * (u.lo + u.R), X = (x) => 20 + (x / M) * 260; s.add(f.arrow(10, 40, 292, 40, "ln", 6), f.line(X(u.lo), 40, X(u.lo + u.R), 40, "plot"), f.dot(X(u.lo), 40, 3.5), f.dot(X(u.lo + u.R), 40, 3.5), et(f, X(u.lo), 58, String(u.lo), { size: 10 }), et(f, X(u.lo + u.R), 58, String(u.lo + u.R), { size: 10 }), f.arrow(10, 88, 292, 88, "ln", 6), f.dot(X(u.k * u.lo), 88, 3.5), f.dot(X(M), 88, 3.5), f.line(X(u.k * u.lo), 88, X(M), 88, "dash"), et(f, 150, 112, dil(f, "her değer × " + u.k, "each value × " + u.k, "jeder Wert × " + u.k), { size: 10, cls: "mut" })); return s; } }),
    // 5: iki grubun açıklık farkı
    K({ a1: ar(10, 50), a2: ar(10, 50), a3: ar(10, 50), a4: ar(10, 50), b1: ar(10, 50), b2: ar(10, 50), b3: ar(10, 50), b4: ar(10, 50) }, "abs((max(a1, a2, a3, a4) - min(a1, a2, a3, a4)) - (max(b1, b2, b3, b4) - min(b1, b2, b3, b4)))", ["max(a1, a2, a3, a4) - min(a1, a2, a3, a4)", "max(b1, b2, b3, b4) - min(b1, b2, b3, b4)", "abs(max(a1, a2, a3, a4) - max(b1, b2, b3, b4))", "abs((a1 + a2 + a3 + a4) - (b1 + b2 + b3 + b4)) / 4"], ["abs((a1 + a2 + a3 + a4) - (b1 + b2 + b3 + b4)) % 4 == 0"],
      ["Tabloda iki fidanın dört haftalık boyları (cm) verilmiştir. İki fidanın boy açıklıkları arasındaki fark kaç cm'dir?", "The table gives the heights (cm) of two seedlings over four weeks. What is the difference between their ranges, in cm?", "Die Tabelle zeigt die Höhen (cm) zweier Setzlinge über vier Wochen. Wie groß ist der Unterschied ihrer Spannweiten in cm?"],
      [["A'nın açıklığı {=max(a1,a2,a3,a4)-min(a1,a2,a3,a4)}, B'nin açıklığı {=max(b1,b2,b3,b4)-min(b1,b2,b3,b4)}", "Range of A: {=max(a1,a2,a3,a4)-min(a1,a2,a3,a4)}, range of B: {=max(b1,b2,b3,b4)-min(b1,b2,b3,b4)}", "Spannweite A: {=max(a1,a2,a3,a4)-min(a1,a2,a3,a4)}, Spannweite B: {=max(b1,b2,b3,b4)-min(b1,b2,b3,b4)}"], ["Fark {y}", "Difference {y}", "Unterschied {y}"]],
      { figure: (u, f) => tablo(f, [[dil(f, "hafta", "week", "Woche"), "1", "2", "3", "4"], ["A", String(u.a1), String(u.a2), String(u.a3), String(u.a4)], ["B", String(u.b1), String(u.b2), String(u.b3), String(u.b4)]], { ilk: 70, en: 44, boy: 30 }) }),
  ]);
})();
