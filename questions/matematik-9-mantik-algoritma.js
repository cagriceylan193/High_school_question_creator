// 9. sınıf matematik: algoritma ve bilişim (robot komutları, karar yapıları, döngü izleme; sıralama algoritmaları).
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

  // farkli: değişkenlerin ikişer ikişer farklı olması koşulları
  const farkli = (...v) => { const l = []; for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) l.push(v[i] + " != " + v[j]); return l; };
  const sol = (a, b) => "if(" + a + " > " + b + ", 1, 0)";
  // kartlar: sıralı sayı kartları
  const kartlar = (f, l, { ust, not, vurgu = [] } = {}) => {
    const n = l.length, w = n > 6 ? 34 : 40, g = n > 6 ? 5 : 8, x0 = 150 - (n * w + (n - 1) * g) / 2, s = f.svg(300, not ? 124 : 104);
    if (ust) s.add(et(f, 150, 18, ust, { size: 11, cls: "mut" }));
    l.forEach((v, i) => { const x = x0 + i * (w + g); s.add(f.rect(x, 34, w, 50, vurgu.includes(i) ? "liq2" : "liq", 6), f.rect(x, 34, w, 50, "ln", 6), et(f, x + w / 2, 60, String(v), { size: 15, cls: "b" }), et(f, x + w / 2, 96, String(i + 1) + ".", { size: 9, cls: "mut" })); });
    if (not) s.add(et(f, 150, 116, not, { size: 11, cls: "mut" }));
    return s;
  };
  // kod: sözde kod kutusu
  const kod = (f, satirlar, { not } = {}) => {
    const h = 24 + satirlar.length * 20, s = f.svg(300, h + (not ? 32 : 12));
    s.add(f.rect(30, 8, 240, h, "liq", 8), f.rect(30, 8, 240, h, "ln", 8));
    satirlar.forEach((t, i) => { const g = t.length - t.trimStart().length; s.add(et(f, 44, 30 + i * 20, String(i + 1), { size: 10, cls: "mut", a: "start" }), et(f, 60 + g * 4, 30 + i * 20, t.trimStart(), { size: 12, a: "start" })); });
    if (not) s.add(et(f, 150, h + 20, not, { size: 11, cls: "mut" }));
    return s;
  };
  // izgara: robotun başladığı kare ızgara (yol çizilmez); komutlar üstte
  const izgara = (f, komut, { sut = 9, sat = 6, bx = 1, by = 1, alt } = {}) => {
    const k = 24, W = sut * k, x0 = 150 - W / 2, y0 = 40, s = f.svg(300, y0 + sat * k + (alt ? 30 : 12));
    s.add(et(f, 150, 18, komut, { size: 10, cls: "b" }));
    if (alt) s.add(et(f, 150, y0 + sat * k + 18, alt, { size: 11, cls: "mut" }));
    for (let i = 0; i <= sut; i++) s.add(f.line(x0 + i * k, y0, x0 + i * k, y0 + sat * k, "thin"));
    for (let j = 0; j <= sat; j++) s.add(f.line(x0, y0 + j * k, x0 + W, y0 + j * k, "thin"));
    const cx = x0 + bx * k + k / 2, cy = y0 + (sat - by) * k - k / 2;
    s.add(f.circle(cx, cy, 8, "liq2"), f.circle(cx, cy, 8, "ln"), f.arrow(cx, cy, cx + 15, cy, "acc", 6));
    return s;
  };

  kalip("mat-9-robot-komut-kolay", "mat-mantik", 9, 1, [
    // 1: başlangıca uzaklık
    K({ a: ar(3, 7), b: ar(2, 4), c: ar(1, 6) }, "abs(a - c) + b", ["a + b + c", "a + b", "abs(a - c)", "b + c"], ["c != a", "abs(a - c) != b"],
      ["Doğuya bakan robot sırasıyla şu komutları uyguluyor: {a} ileri, sola dön, {b} ileri, sola dön, {c} ileri (şekil). Robot durduğunda başladığı kareye yatay ve dikey olarak toplam kaç kare uzaktadır?", "A robot facing east runs: forward {a}, turn left, forward {b}, turn left, forward {c} (figure). When it stops, how many squares in total (horizontal plus vertical) is it from its start?", "Ein nach Osten schauender Roboter führt aus: {a} vor, links drehen, {b} vor, links drehen, {c} vor (Abbildung). Wie viele Felder (waagerecht plus senkrecht) ist er am Ende vom Start entfernt?"],
      [["Yatay: {a} doğu, sonra {c} batı ⇒ {=abs(a-c)} kare; dikey: {b} kare kuzey", "Horizontal: {a} east, then {c} west ⇒ {=abs(a-c)} squares; vertical: {b} north", "Waagerecht: {a} Osten, dann {c} Westen ⇒ {=abs(a-c)} Felder; senkrecht: {b} Norden"], ["{=abs(a-c)} + {b} = {y}", "{=abs(a-c)} + {b} = {y}", "{=abs(a-c)} + {b} = {y}"]],
      { figure: (u, f) => izgara(f, dil(f, u.a + " ileri · sola · " + u.b + " ileri · sola · " + u.c + " ileri", u.a + " fwd · left · " + u.b + " fwd · left · " + u.c + " fwd", u.a + " vor · links · " + u.b + " vor · links · " + u.c + " vor"), { bx: Math.max(0, u.c - u.a), sut: Math.max(9, u.c + 1, u.a + 2) > 11 ? 11 : 9 }) }),
    // 2: geçilen kareler
    K({ a: ar(2, 6), b: ar(2, 4), c: ar(1, 5) }, "a + b + c + 1", ["a + b + c", "a + b + c + 2", "a * b", "a + b + 1"], ["c <= a"],
      ["Doğuya bakan robot başladığı kareyi ve üzerinden geçtiği her kareyi boyuyor. Komutlar: {a} ileri, sola dön, {b} ileri, sola dön, {c} ileri (şekil). Kaç kare boyanır?", "A robot facing east paints its starting square and every square it passes. Commands: forward {a}, turn left, forward {b}, turn left, forward {c} (figure). How many squares are painted?", "Ein nach Osten schauender Roboter färbt sein Startfeld und jedes überfahrene Feld. Befehle: {a} vor, links drehen, {b} vor, links drehen, {c} vor (Abbildung). Wie viele Felder werden gefärbt?"],
      [["Her ileri adım yeni bir kareye gider: {a} + {b} + {c} = {=a+b+c} kare", "Each forward step reaches a new square: {a} + {b} + {c} = {=a+b+c}", "Jeder Schritt erreicht ein neues Feld: {a} + {b} + {c} = {=a+b+c}"], ["Başlangıç karesiyle {y} kare", "With the starting square: {y}", "Mit dem Startfeld: {y}"]],
      { figure: (u, f) => izgara(f, dil(f, "boya · " + u.a + " ileri · sola · " + u.b + " ileri · sola · " + u.c + " ileri", "paint · " + u.a + " fwd · left · " + u.b + " fwd · left · " + u.c + " fwd", "färben · " + u.a + " vor · links · " + u.b + " vor · links · " + u.c + " vor"), { bx: 1, by: 1 }) }),
    // 3: tekrar döngüsüyle kare
    K({ a: ar(2, 5) }, "a * a", ["4 * a", "a * a + 4 * a", "(a + 1) * (a + 1)", "2 * a"], ["4 * a != a * a"],
      ["Robot şu programı uyguluyor: 4 kez tekrarla [{a} ileri, sağa dön] (şekil). Robotun çizdiği yolun çevrelediği bölge kaç birimkaredir?", "A robot runs: repeat 4 times [forward {a}, turn right] (figure). What is the area, in square units, enclosed by its path?", "Ein Roboter führt aus: 4-mal wiederholen [{a} vor, rechts drehen] (Abbildung). Welche Fläche (Flächeneinheiten) umschließt sein Weg?"],
      [["Dört eş kenar ve dört dik dönüş: kenarı {a} olan kare", "Four equal sides and four right turns: a square of side {a}", "Vier gleiche Seiten und vier rechte Winkel: Quadrat mit Seite {a}"], ["Alan {a} · {a} = {y}", "Area {a} · {a} = {y}", "Fläche {a} · {a} = {y}"]],
      { figure: (u, f) => izgara(f, dil(f, "4 kez: [" + u.a + " ileri, sağa dön]", "4 times: [" + u.a + " fwd, turn right]", "4-mal: [" + u.a + " vor, rechts]"), { bx: 1, by: 5 }) }),
    // 4: merdiven
    K({ n: ar(2, 5), a: ar(1, 2) }, "2 * n * a", ["n * a", "4 * n * a", "2 * n * a + 2", "n * n * a"], ["n * a <= 6"],
      ["Doğuya bakan robot şu programı uyguluyor: {n} kez tekrarla [{a} ileri, sola dön, {a} ileri, sağa dön] (şekil). Robot durduğunda başladığı kareye yatay ve dikey olarak toplam kaç kare uzaktadır?", "A robot facing east runs: repeat {n} times [forward {a}, turn left, forward {a}, turn right] (figure). When it stops, how many squares in total (horizontal plus vertical) is it from its start?", "Ein nach Osten schauender Roboter führt aus: {n}-mal wiederholen [{a} vor, links, {a} vor, rechts] (Abbildung). Wie viele Felder (waagerecht plus senkrecht) ist er am Ende vom Start entfernt?"],
      [["Her tekrarda {a} doğu ve {a} kuzey (robot yine doğuya bakar)", "Each repeat: {a} east and {a} north (the robot faces east again)", "Jede Wiederholung: {a} Osten und {a} Norden (danach wieder Blick nach Osten)"], ["{n} · ({a} + {a}) = {y}", "{n} · ({a} + {a}) = {y}", "{n} · ({a} + {a}) = {y}"]],
      { figure: (u, f) => izgara(f, dil(f, u.n + " kez: [" + u.a + " ileri, sola, " + u.a + " ileri, sağa]", u.n + " times: [" + u.a + " fwd, left, " + u.a + " fwd, right]", u.n + "-mal: [" + u.a + " vor, links, " + u.a + " vor, rechts]"), { bx: 0, by: 0, sut: 8, sat: 7 }) }),
    // 5: enerji hesabı
    K({ m: ar(3, 6), a: ar(2, 5), e: ar(2, 4) }, "m * (e * a + 1)", ["m * e * a", "m * (a + 1)", "e * a + m", "m * (e * a + 2)"], [],
      ["Bir robot her ileri adımda {e} birim, her dönüşte 1 birim enerji harcıyor. Program: {m} kez tekrarla [{a} ileri, sağa dön] (şekil). Robot toplam kaç birim enerji harcar?", "A robot uses {e} units of energy per forward step and 1 unit per turn. Program: repeat {m} times [forward {a}, turn right] (figure). How many units does it use in total?", "Ein Roboter verbraucht je Schritt {e} Einheiten und je Drehung 1 Einheit Energie. Programm: {m}-mal wiederholen [{a} vor, rechts drehen] (Abbildung). Wie viele Einheiten verbraucht er insgesamt?"],
      [["Bir tekrar: {a} · {e} + 1 = {=e*a+1} birim", "One repeat: {a} · {e} + 1 = {=e*a+1} units", "Eine Wiederholung: {a} · {e} + 1 = {=e*a+1} Einheiten"], ["{m} tekrar: {m} · {=e*a+1} = {y}", "{m} repeats: {m} · {=e*a+1} = {y}", "{m} Wiederholungen: {m} · {=e*a+1} = {y}"]],
      { figure: (u, f) => izgara(f, dil(f, u.m + " kez: [" + u.a + " ileri, sağa dön]", u.m + " times: [" + u.a + " fwd, right]", u.m + "-mal: [" + u.a + " vor, rechts]"), { bx: 2, by: 5, alt: dil(f, "ileri adım: " + u.e + " birim,  dönüş: 1 birim", "step: " + u.e + " units,  turn: 1 unit", "Schritt: " + u.e + " Einheiten,  Drehung: 1 Einheit") }) }),
  ]);

  kalip("mat-9-karar-yapisi-kolay", "mat-mantik", 9, 1, [
    // 1: yaşa göre bilet
    K({ n1: ar(1, 3), n2: ar(1, 3), n3: ar(1, 2), a: ar(20, 40, 5), b: ar(50, 90, 10), c: ar(25, 45, 5) }, "n1 * a + n2 * b + n3 * c", ["(n1 + n2 + n3) * b", "n1 * a + n2 * b", "n1 * a + (n2 + n3) * b", "(n1 + n2 + n3) * a"], ["a != c"],
      ["Bir müzenin bilet kuralı: yaş 12'den küçükse {a} TL, 65 ve üstüyse {c} TL, diğer durumlarda {b} TL. Şekildeki ailenin bilet ücreti toplam kaç TL'dir?", "A museum's ticket rule: under 12 pays {a} TL, 65 and over pays {c} TL, everyone else {b} TL. What is the total ticket price, in TL, for the family in the figure?", "Ticketregel eines Museums: unter 12 zahlt {a} TL, ab 65 zahlt {c} TL, alle anderen {b} TL. Wie viel TL kosten die Tickets der Familie in der Abbildung insgesamt?"],
      [["{n1} çocuk, {n2} yetişkin, {n3} yaşlı", "{n1} children, {n2} adults, {n3} seniors", "{n1} Kinder, {n2} Erwachsene, {n3} Senioren"], ["{n1} · {a} + {n2} · {b} + {n3} · {c} = {y}", "{n1} · {a} + {n2} · {b} + {n3} · {c} = {y}", "{n1} · {a} + {n2} · {b} + {n3} · {c} = {y}"]],
      { figure: (u, f) => { const yas = [...[7, 10, 4].slice(0, u.n1), ...[38, 45, 17].slice(0, u.n2), ...[67, 72].slice(0, u.n3)], s = f.svg(300, 110), w = 280 / yas.length; yas.forEach((y, i) => { const x = 10 + w * i + w / 2, r = y < 12 ? 7 : 9; s.add(f.circle(x, 30, r, "liq"), f.circle(x, 30, r, "ln"), f.rect(x - r, 42, 2 * r, y < 12 ? 22 : 30, "liq2", 5), f.rect(x - r, 42, 2 * r, y < 12 ? 22 : 30, "ln", 5), et(f, x, 94, y + dil(f, " yaş", " y", " J."), { size: 11, cls: "b" })); }); return s; } }),
    // 2: puana göre harf notu
    K({ p1: ar(50, 99), p2: ar(50, 99), p3: ar(50, 99), p4: ar(50, 99), p5: ar(50, 99), p6: ar(50, 99) }, "if(p1 >= 70 && p1 < 85, 1, 0) + if(p2 >= 70 && p2 < 85, 1, 0) + if(p3 >= 70 && p3 < 85, 1, 0) + if(p4 >= 70 && p4 < 85, 1, 0) + if(p5 >= 70 && p5 < 85, 1, 0) + if(p6 >= 70 && p6 < 85, 1, 0)", ["if(p1 >= 85, 1, 0) + if(p2 >= 85, 1, 0) + if(p3 >= 85, 1, 0) + if(p4 >= 85, 1, 0) + if(p5 >= 85, 1, 0) + if(p6 >= 85, 1, 0)", "if(p1 >= 70, 1, 0) + if(p2 >= 70, 1, 0) + if(p3 >= 70, 1, 0) + if(p4 >= 70, 1, 0) + if(p5 >= 70, 1, 0) + if(p6 >= 70, 1, 0)", "if(p1 < 70, 1, 0) + if(p2 < 70, 1, 0) + if(p3 < 70, 1, 0) + if(p4 < 70, 1, 0) + if(p5 < 70, 1, 0) + if(p6 < 70, 1, 0)", "6"], ["p1 != 70", "p2 != 85", "p3 != 70", "p4 != 85"],
      ["Bir program puanı 85 ve üstü olana A, 70 ile 84 arasında olana B, 70'in altında olana C notu veriyor. Şekildeki altı puandan kaç tanesi B notu alır?", "A program gives A for 85 and above, B for 70 to 84 and C below 70. How many of the six scores in the figure get a B?", "Ein Programm vergibt A ab 85, B für 70 bis 84 und C unter 70. Wie viele der sechs Punktzahlen in der Abbildung erhalten ein B?"],
      [["B için iki koşul birden: puan ≥ 70 ve puan < 85", "B needs both conditions: score ≥ 70 and score < 85", "B verlangt beide Bedingungen: Punkte ≥ 70 und Punkte < 85"], ["Uyan puanlar: {y} tane", "Matching scores: {y}", "Passende Punktzahlen: {y}"]],
      { figure: (u, f) => kartlar(f, [u.p1, u.p2, u.p3, u.p4, u.p5, u.p6], { not: "A: ≥ 85  |  B: 70–84  |  C: < 70" }) }),
    // 3: tavanlı otopark ücreti
    K({ a: ar(20, 40, 5), b: ar(10, 20, 5), M: ar(80, 150, 10), t: ar(2, 12) }, "min(a + (t - 1) * b, M)", ["a + t * b", "t * b", "M - b", "a + (t - 2) * b"], ["a + (t - 1) * b > M || a + (t - 1) * b < M - 20"],
      ["Bir otopark ilk saat için {a} TL, sonraki her saat için {b} TL alır; ancak günlük ücret {M} TL'yi geçmez (şekil). {t} saat kalan bir araç kaç TL öder?", "A car park charges {a} TL for the first hour and {b} TL for each further hour, but never more than {M} TL a day (figure). How much does a car pay for {t} hours, in TL?", "Ein Parkhaus verlangt {a} TL für die erste Stunde und {b} TL für jede weitere, aber höchstens {M} TL am Tag (Abbildung). Wie viel zahlt ein Auto für {t} Stunden, in TL?"],
      [["Hesap: {a} + {=t-1} · {b} = {=a+(t-1)*b} TL", "Computed: {a} + {=t-1} · {b} = {=a+(t-1)*b} TL", "Rechnung: {a} + {=t-1} · {b} = {=a+(t-1)*b} TL"], ["{M} ile karşılaştır: ödenen {y} TL", "Compare with {M}: the charge is {y} TL", "Mit {M} vergleichen: zu zahlen {y} TL"]],
      { figure: (u, f) => kod(f, [dil(f, "ucret ← " + u.a + " + (saat − 1) · " + u.b, "fee ← " + u.a + " + (hours − 1) · " + u.b, "preis ← " + u.a + " + (std − 1) · " + u.b), dil(f, "eğer ucret > " + u.M + " ise", "if fee > " + u.M + " then", "wenn preis > " + u.M + " dann"), dil(f, "    ucret ← " + u.M, "    fee ← " + u.M, "    preis ← " + u.M), dil(f, "yaz ucret", "print fee", "ausgeben preis")], { not: dil(f, "saat = " + u.t, "hours = " + u.t, "std = " + u.t) }) }),
    // 4: kargo ağırlık dilimleri
    K({ w1: ar(1, 9), w2: ar(1, 9), w3: ar(1, 9), w4: ar(1, 9), a: ar(30, 50, 5), b: ar(60, 90, 10), c: ar(100, 140, 10) }, "if(w1 <= 2, a, if(w1 <= 5, b, c)) + if(w2 <= 2, a, if(w2 <= 5, b, c)) + if(w3 <= 2, a, if(w3 <= 5, b, c)) + if(w4 <= 2, a, if(w4 <= 5, b, c))", ["4 * b", "a + b + c", "4 * c", "2 * a + 2 * c"], [],
      ["Bir kargo firması 2 kg'a kadar paketlerden {a} TL, 2 kg'dan ağır 5 kg'a kadar olanlardan {b} TL, 5 kg'dan ağır olanlardan {c} TL alıyor. Şekildeki dört paketin kargo ücreti toplam kaç TL'dir?", "A courier charges {a} TL for parcels up to 2 kg, {b} TL for over 2 kg up to 5 kg and {c} TL over 5 kg. What is the total charge, in TL, for the four parcels in the figure?", "Ein Paketdienst verlangt {a} TL bis 2 kg, {b} TL über 2 kg bis 5 kg und {c} TL über 5 kg. Wie viel TL kosten die vier Pakete der Abbildung zusammen?"],
      [["Her paketin dilimini bul: {w1}, {w2}, {w3}, {w4} kg", "Find each parcel's band: {w1}, {w2}, {w3}, {w4} kg", "Stufe je Paket: {w1}, {w2}, {w3}, {w4} kg"], ["Ücretlerin toplamı {y} TL", "Sum of the charges: {y} TL", "Summe der Preise: {y} TL"]],
      { figure: (u, f) => { const s = f.svg(300, 120), W = [u.w1, u.w2, u.w3, u.w4]; W.forEach((w, i) => { const sz = 20 + w * 3, x = 40 + i * 70 - sz / 2, y = 80 - sz; s.add(f.rect(x, y, sz, sz, "liq2", 3), f.rect(x, y, sz, sz, "ln", 3), f.line(x, y + sz / 3, x + sz, y + sz / 3, "thin"), et(f, 40 + i * 70, 100, w + " kg", { size: 11, cls: "b" })); }); s.add(f.line(10, 80, 290, 80, "ln")); return s; } }),
    // 5: ATM banknot algoritması
    K({ X: ar(150, 950, 50) }, "floor(X / 200) + floor((X % 200) / 100) + (X % 100) / 50", ["X / 50", "floor(X / 200)", "floor(X / 100)", "floor(X / 200) + floor((X % 200) / 100) + (X % 100) / 50 + 1"], ["X % 200 != 0"],
      ["Bir ATM, çekilen parayı şekildeki algoritmayla veriyor: önce olabildiğince çok 200 TL, sonra olabildiğince çok 100 TL, kalanı 50 TL. {X} TL çeken kişi toplam kaç banknot alır?", "An ATM pays out with the algorithm in the figure: as many 200 TL notes as possible, then as many 100 TL notes as possible, the rest in 50 TL notes. How many notes does someone withdrawing {X} TL get?", "Ein Geldautomat zahlt nach dem Algorithmus der Abbildung aus: möglichst viele 200-TL-Scheine, dann möglichst viele 100-TL-Scheine, der Rest in 50-TL-Scheinen. Wie viele Scheine erhält jemand, der {X} TL abhebt?"],
      [["200'lük: {=floor(X/200)} tane, kalan {=X%200} TL", "200 TL notes: {=floor(X/200)}, remaining {=X%200} TL", "200-TL-Scheine: {=floor(X/200)}, Rest {=X%200} TL"], ["100'lük: {=floor((X%200)/100)}, 50'lik: {=(X%100)/50}; toplam {y}", "100 TL: {=floor((X%200)/100)}, 50 TL: {=(X%100)/50}; total {y}", "100 TL: {=floor((X%200)/100)}, 50 TL: {=(X%100)/50}; zusammen {y}"]],
      { figure: (u, f) => kod(f, [dil(f, "kalan ← " + u.X, "rest ← " + u.X, "rest ← " + u.X), dil(f, "kalan ≥ 200 oldukça: 200 ver", "while rest ≥ 200: give 200", "solange rest ≥ 200: 200 geben"), dil(f, "kalan ≥ 100 oldukça: 100 ver", "while rest ≥ 100: give 100", "solange rest ≥ 100: 100 geben"), dil(f, "kalan ≥ 50 oldukça: 50 ver", "while rest ≥ 50: give 50", "solange rest ≥ 50: 50 geben")], { not: dil(f, "her verişte kalan azalır", "each payout lowers the rest", "jede Ausgabe verringert den Rest") }) }),
  ]);

  kalip("mat-9-dongu-izleme-kolay", "mat-mantik", 9, 1, [
    // 1: ardışık toplam
    K({ n: ar(5, 14) }, "n * (n + 1) / 2", ["n * n", "n * (n - 1) / 2", "2 * n", "n * (n + 1)"], [],
      ["Şekildeki sözde kod çalıştırıldığında ekrana hangi sayı yazılır?", "What number does the pseudocode in the figure print?", "Welche Zahl gibt der Pseudocode der Abbildung aus?"],
      [["s sırasıyla 1, 2, …, {n} sayılarını toplar", "s adds 1, 2, …, {n} in turn", "s addiert nacheinander 1, 2, …, {n}"], ["s = 1 + 2 + … + {n} = {y}", "s = 1 + 2 + … + {n} = {y}", "s = 1 + 2 + … + {n} = {y}"]],
      { figure: (u, f) => kod(f, ["s ← 0", dil(f, "i = 1, 2, …, " + u.n + " için", "for i = 1, 2, …, " + u.n, "für i = 1, 2, …, " + u.n), "    s ← s + i", dil(f, "yaz s", "print s", "ausgeben s")]) }),
    // 2: adımlı sayaç
    K({ a: ar(1, 9), c: ar(2, 5), k: ar(4, 12) }, "k + 1", ["k", "k + 2", "c * k", "a + k"], ["a + c * k <= 80", "a + k != k + 2"],
      ["Şekildeki sözde kod i'yi {a} sayısından başlatıp her adımda {c} artırıyor ve i ≤ {=a+c*k+c-1} olduğu sürece i'yi ekrana yazıyor. Ekrana kaç sayı yazılır?", "The pseudocode in the figure starts i at {a}, increases it by {c} each time and prints i while i ≤ {=a+c*k+c-1}. How many numbers are printed?", "Der Pseudocode der Abbildung startet i bei {a}, erhöht es jeweils um {c} und gibt i aus, solange i ≤ {=a+c*k+c-1}. Wie viele Zahlen werden ausgegeben?"],
      [["Yazılanlar: {a}, {=a+c}, {=a+2*c}, …, {=a+c*k}", "Printed: {a}, {=a+c}, {=a+2*c}, …, {=a+c*k}", "Ausgegeben: {a}, {=a+c}, {=a+2*c}, …, {=a+c*k}"], ["({=a+c*k} − {a}) / {c} + 1 = {y}", "({=a+c*k} − {a}) / {c} + 1 = {y}", "({=a+c*k} − {a}) / {c} + 1 = {y}"]],
      { figure: (u, f) => kod(f, ["i ← " + u.a, dil(f, "i ≤ " + (u.a + u.c * u.k + u.c - 1) + " oldukça", "while i ≤ " + (u.a + u.c * u.k + u.c - 1), "solange i ≤ " + (u.a + u.c * u.k + u.c - 1)), dil(f, "    yaz i", "    print i", "    ausgeben i"), "    i ← i + " + u.c]) }),
    // 3: tekrarlı çıkarma (kalan)
    K({ d: ar(3, 9), q: ar(3, 12), r: ar(1, 8) }, "r", ["q", "d - r", "r + d", "q + r"], ["r < d", "q != d - r", "q + r != r + d", "q != r + d"],
      ["Şekildeki sözde kodda x = {=d*q+r} iken x ≥ {d} olduğu sürece x'ten {d} çıkarılıyor. Döngü bitince ekrana yazılan x kaçtır?", "In the pseudocode, x = {=d*q+r}, and {d} is subtracted from x while x ≥ {d}. What value of x is printed after the loop?", "Im Pseudocode ist x = {=d*q+r}; solange x ≥ {d}, wird {d} von x abgezogen. Welcher Wert von x wird nach der Schleife ausgegeben?"],
      [["{d} çıkarma {q} kez yapılabilir: {q} · {d} = {=d*q}", "{d} can be subtracted {q} times: {q} · {d} = {=d*q}", "{d} lässt sich {q}-mal abziehen: {q} · {d} = {=d*q}"], ["Kalan: {=d*q+r} − {=d*q} = {y}", "Left over: {=d*q+r} − {=d*q} = {y}", "Rest: {=d*q+r} − {=d*q} = {y}"]],
      { figure: (u, f) => kod(f, ["x ← " + (u.d * u.q + u.r), dil(f, "x ≥ " + u.d + " oldukça", "while x ≥ " + u.d, "solange x ≥ " + u.d), "    x ← x − " + u.d, dil(f, "yaz x", "print x", "ausgeben x")], { not: dil(f, "tekrarlı çıkarma", "repeated subtraction", "wiederholtes Abziehen") }) }),
    // 4: koşullu toplam (çift sayılar)
    K({ m: ar(4, 10) }, "m * (m + 1)", ["m * m", "m * (m + 1) / 2", "2 * m", "(m + 1) * (m + 1)"], ["m * m != 2 * m"],
      ["Şekildeki sözde kod 1'den başlayarak sayıları tarıyor ve yalnız çift olanları t toplamına ekliyor. Ekrana hangi sayı yazılır?", "The pseudocode scans the numbers from 1 and adds only the even ones to the sum t. What number is printed?", "Der Pseudocode durchläuft die Zahlen ab 1 und addiert nur die geraden zur Summe t. Welche Zahl wird ausgegeben?"],
      [["Yalnız çift i değerleri eklenir: 2, 4, …, {=2*m}", "Only even values of i are added: 2, 4, …, {=2*m}", "Nur gerade i werden addiert: 2, 4, …, {=2*m}"], ["2 · (1 + 2 + … + {m}) = {y}", "2 · (1 + 2 + … + {m}) = {y}", "2 · (1 + 2 + … + {m}) = {y}"]],
      { figure: (u, f) => kod(f, ["t ← 0", dil(f, "i = 1, 2, …, " + (2 * u.m + 1) + " için", "for i = 1, 2, …, " + (2 * u.m + 1), "für i = 1, 2, …, " + (2 * u.m + 1)), dil(f, "    eğer i çift ise t ← t + i", "    if i is even then t ← t + i", "    wenn i gerade, dann t ← t + i"), dil(f, "yaz t", "print t", "ausgeben t")]) }),
    // 5: basamak sayan döngü
    K({ k: ar(3, 7), i: ar(1, 5) }, "k", ["k + 1", "k - 1", "pick(i, 1, 2, 3, 4, 5)", "2 * k"], ["pick(i, 1, 2, 3, 4, 5) != k", "pick(i, 1, 2, 3, 4, 5) != k - 1", "pick(i, 1, 2, 3, 4, 5) != k + 1"],
      ["Şekildeki sözde kod n = {=pick(i,1,2,3,4,5)*pow(10,k-1)+pick(i,3,7,1,8,6)} için çalıştırılıyor. n > 0 olduğu sürece n, 10'a bölümünün tam kısmıyla değiştiriliyor ve c bir artırılıyor. Ekrana yazılan c kaçtır?", "The pseudocode runs for n = {=pick(i,1,2,3,4,5)*pow(10,k-1)+pick(i,3,7,1,8,6)}. While n > 0, n is replaced by the whole part of n divided by 10 and c is increased by one. What value of c is printed?", "Der Pseudocode läuft für n = {=pick(i,1,2,3,4,5)*pow(10,k-1)+pick(i,3,7,1,8,6)}. Solange n > 0, wird n durch den ganzzahligen Teil von n geteilt durch 10 ersetzt und c um eins erhöht. Welcher Wert von c wird ausgegeben?"],
      [["Her turda sayının son basamağı atılır", "Each turn drops the last digit", "Jede Runde streicht die letzte Ziffer"], ["{k} basamak ⇒ {k} tur ⇒ c = {y}", "{k} digits ⇒ {k} turns ⇒ c = {y}", "{k} Ziffern ⇒ {k} Runden ⇒ c = {y}"]],
      { figure: (u, f) => kod(f, ["n ← " + (u.i * Math.pow(10, u.k - 1) + [3, 7, 1, 8, 6][u.i - 1]), "c ← 0", dil(f, "n > 0 oldukça", "while n > 0", "solange n > 0"), dil(f, "    n ← n ÷ 10 (tam kısım)", "    n ← n ÷ 10 (whole part)", "    n ← n ÷ 10 (ganzzahlig)"), "    c ← c + 1", dil(f, "yaz c", "print c", "ausgeben c")]) }),
  ]);

  const V5 = ["a", "b", "c", "d", "e"], V6 = ["a", "b", "c", "d", "e", "g"];
  const ters = (v) => { const l = []; for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) l.push(sol(v[i], v[j])); return l.join(" + "); };
  const solBuyuk = (v, k) => v.slice(0, k).map((x) => sol(x, v[k])).join(" + ");
  const tur = (v) => "max(" + v.slice(1).map((_, k) => solBuyuk(v, k + 1)).join(", ") + ")";
  const enk = (v) => v.slice(1).map((x, k) => "if(" + x + " < min(" + v.slice(0, k + 1).join(", ") + "), 1, 0)").join(" + ");
  const sayi = { a: ar(1, 30), b: ar(1, 30), c: ar(1, 30), d: ar(1, 30), e: ar(1, 30), g: ar(1, 30) };
  const l5 = (u) => [u.a, u.b, u.c, u.d, u.e], l6 = (u) => [u.a, u.b, u.c, u.d, u.e, u.g];

  kalip("mat-9-siralama-model-zor", "mat-mantik", 9, 3, [
    // 1: kabarcık sıralamasında toplam yer değiştirme
    K({ ...sayi }, ters(V5), [ters(V5) + " + 1", ters(V5) + " - 1", "10 - (" + ters(V5) + ")", "4"], [...farkli(...V5), ters(V5) + " >= 3", ters(V5) + " <= 8", "10 - (" + ters(V5) + ") != " + ters(V5)],
      ["Şekildeki kartlar kabarcık sıralamasıyla küçükten büyüğe diziliyor: yan yana iki kartta soldaki büyükse yerleri değiştiriliyor ve liste sıralanana kadar turlar sürüyor. Toplam kaç yer değiştirme yapılır?", "The cards in the figure are sorted from smallest to largest by bubble sort: whenever the left card of a neighbouring pair is larger, they swap, and passes continue until the list is sorted. How many swaps are made in total?", "Die Karten der Abbildung werden mit Bubblesort aufsteigend sortiert: Ist bei zwei Nachbarkarten die linke größer, werden sie vertauscht, bis die Liste sortiert ist. Wie viele Vertauschungen gibt es insgesamt?"],
      [["Her yer değiştirme, sırası bozuk tek bir çifti düzeltir", "Each swap fixes exactly one pair that is out of order", "Jede Vertauschung behebt genau ein falsch geordnetes Paar"], ["Soldaki sağdakinden büyük olan çift sayısı: {y}", "Number of pairs whose left number is larger: {y}", "Anzahl der Paare mit größerer linker Zahl: {y}"]],
      { figure: (u, f) => kartlar(f, l5(u), { ust: dil(f, "yalnız yan yana kartlar yer değiştirir", "only neighbouring cards swap", "nur benachbarte Karten tauschen") }) }),
    // 2: kaç turda sıralanır
    K({ ...sayi }, tur(V5), [tur(V5) + " + 1", tur(V5) + " - 1", "4", ters(V5)], [...farkli(...V5), tur(V5) + " >= 2", tur(V5) + " <= 3", ters(V5) + " != " + tur(V5) + " + 1"],
      ["Şekildeki kartlara kabarcık sıralaması uygulanıyor. Bir turda kartlar soldan sağa ikişer ikişer karşılaştırılır ve soldaki büyükse yer değiştirir. Liste en erken kaçıncı turun sonunda sıralı olur?", "Bubble sort is applied to the cards in the figure. In one pass the cards are compared in neighbouring pairs from left to right and swapped if the left one is larger. After which pass, at the earliest, is the list sorted?", "Auf die Karten der Abbildung wird Bubblesort angewandt. In einem Durchgang werden Nachbarpaare von links nach rechts verglichen und vertauscht, wenn die linke größer ist. Nach welchem Durchgang ist die Liste frühestens sortiert?"],
      [["Bir turda bir kart en çok bir basamak sola kayabilir", "In one pass a card can move at most one place to the left", "In einem Durchgang rückt eine Karte höchstens eine Stelle nach links"], ["Solunda en çok büyük kart bulunan kartın büyük komşu sayısı: {y} tur", "The card with the most larger cards on its left has {y}: {y} passes", "Die Karte mit den meisten größeren Karten links davon hat {y}: {y} Durchgänge"]],
      { figure: (u, f) => kartlar(f, l5(u), { not: dil(f, "1. tur: (1,2), (2,3), (3,4), (4,5) karşılaştırılır", "pass 1 compares (1,2), (2,3), (3,4), (4,5)", "Durchgang 1 vergleicht (1,2), (2,3), (3,4), (4,5)") }) }),
    // 3: ekleme sıralamasında kaydırma
    K({ a: ar(1, 6), p1: ar(1, 6), p2: ar(1, 6), p3: ar(1, 6), p4: ar(1, 6), b: "a + p1", c: "b + p2", d: "c + p3", e: "d + p4", g: ar(1, 30) }, solBuyuk(V6, 5), [solBuyuk(V6, 5) + " + 1", solBuyuk(V6, 5) + " + 2", "6", solBuyuk(V6, 5) + " - 1"], [...farkli(...V6), solBuyuk(V6, 5) + " >= 2", solBuyuk(V6, 5) + " <= 4"],
      ["Şekildeki ilk beş kart sıralıdır. Ekleme sıralamasında son kart, solundaki kartlarla sağdan sola karşılaştırılıp yerine yerleştiriliyor; kendisinden büyük her kart bir basamak sağa kayıyor. Kaç kart sağa kayar?", "The first five cards in the figure are in order. In insertion sort the last card is compared with the cards on its left from right to left and put in place; every larger card moves one place right. How many cards move right?", "Die ersten fünf Karten der Abbildung sind sortiert. Beim Einfügesortieren wird die letzte Karte von rechts nach links verglichen und eingefügt; jede größere Karte rückt eine Stelle nach rechts. Wie viele Karten rücken nach rechts?"],
      [["Kayan kartlar: son karttan ({g}) büyük olanlar", "The cards that move: those larger than the last card ({g})", "Es rücken die Karten, die größer als die letzte Karte ({g}) sind"], ["Sayısı {y}", "Their number: {y}", "Ihre Anzahl: {y}"]],
      { figure: (u, f) => kartlar(f, l6(u), { vurgu: [5], not: dil(f, "son kart yerine yerleştirilecek", "the last card is to be inserted", "die letzte Karte wird eingefügt") }) }),
    // 4: en küçüğü bulan algoritmada güncelleme
    K({ ...sayi }, enk(V6), [enk(V6) + " + 1", enk(V6) + " + 2", "6", enk(V6) + " + 3"], [...farkli(...V6), enk(V6) + " >= 1", enk(V6) + " <= 3"],
      ["Şekildeki sözde kod, kartlardaki sayıların en küçüğünü buluyor: enk ilk karttaki sayıyla başlıyor, sonra her kart sırayla bakılıyor ve daha küçükse enk değiştiriliyor. İlk atama dışında enk kaç kez değişir?", "The pseudocode finds the smallest number on the cards: min starts with the first card, then each card is checked in turn and min changes when the card is smaller. Apart from the first assignment, how many times does min change?", "Der Pseudocode sucht die kleinste Zahl auf den Karten: min startet mit der ersten Karte, dann wird jede Karte geprüft und min geändert, wenn die Karte kleiner ist. Wie oft ändert sich min außer bei der ersten Zuweisung?"],
      [["enk, yalnız kendinden öncekilerin hepsinden küçük bir kart gelince değişir", "min changes only when a card is smaller than every card before it", "min ändert sich nur bei einer Karte, die kleiner als alle vorherigen ist"], ["Böyle kartların sayısı: {y}", "Number of such cards: {y}", "Anzahl solcher Karten: {y}"]],
      { figure: (u, f) => kartlar(f, l6(u), { ust: dil(f, "enk: ilk kart; daha küçüğü gelince değişir", "min: first card; changes for a smaller one", "min: erste Karte; ändert sich bei kleinerer") }) }),
    // 5: seçmeli sıralamanın ilk adımı
    K({ ...sayi }, "max(a, b, c, d, e) + e", ["max(a, b, c, d, e) + d", "max(a, b, c, d, e) + a", "max(a, b, c, d, e) + min(a, b, c, d, e)", "e + a"], [...farkli(...V5), "e != max(a, b, c, d, e)", "a != max(a, b, c, d, e)", "d != max(a, b, c, d, e)"],
      ["Şekildeki kartlar seçmeli sıralamayla küçükten büyüğe diziliyor: her turda sıralanmamış kartların en büyüğü bulunup sıralanmamış kısmın en sağındaki kartla yer değiştiriyor. İlk turda yer değiştiren iki kartın toplamı kaçtır?", "The cards are sorted from smallest to largest by selection sort: in each pass the largest unsorted card is found and swapped with the rightmost unsorted card. What is the sum of the two cards swapped in the first pass?", "Die Karten werden mit Selectionsort aufsteigend sortiert: In jedem Durchgang wird die größte unsortierte Karte gesucht und mit der rechtesten unsortierten Karte vertauscht. Wie groß ist die Summe der beiden im ersten Durchgang vertauschten Karten?"],
      [["En büyük kart {=max(a,b,c,d,e)}, en sağdaki kart {e}", "The largest card is {=max(a,b,c,d,e)}, the rightmost is {e}", "Die größte Karte ist {=max(a,b,c,d,e)}, die rechteste {e}"], ["{=max(a,b,c,d,e)} + {e} = {y}", "{=max(a,b,c,d,e)} + {e} = {y}", "{=max(a,b,c,d,e)} + {e} = {y}"]],
      { figure: (u, f) => kartlar(f, l5(u), { not: dil(f, "en büyük, en sağa", "largest goes to the far right", "die größte nach ganz rechts") }) }),
  ]);

  const V7 = ["a", "b", "c", "d", "e", "g", "h"];
  const sayi7 = { a: ar(1, 40), b: ar(1, 40), c: ar(1, 40), d: ar(1, 40), e: ar(1, 40), g: ar(1, 40), h: ar(1, 40) };
  const l7 = (u) => [u.a, u.b, u.c, u.d, u.e, u.g, u.h];
  const kacBuyuk = (v, k) => v.map((x) => "if(" + x + " > " + k + ", 1, 0)").join(" + ");
  const kacKucuk = (v, k) => v.map((x) => "if(" + x + " < " + k + ", 1, 0)").join(" + ");
  kalip("mat-9-arama-sayma-kolay", "mat-mantik", 9, 1, [
    // 1: doğrusal arama
    K({ ...sayi7, i: ar(2, 7) }, "i", ["i + 1", "i - 1", "7", "8 - i"], [...farkli(...V7), "8 - i != i", "8 - i != i + 1", "8 - i != i - 1"],
      ["Şekildeki listede {=pick(i,b,b,c,d,e,g,h)} sayısı soldan başlayarak tek tek aranıyor; her kart aranan sayıyla karşılaştırılıyor ve sayı bulununca arama duruyor. Kaç karşılaştırma yapılır?", "The number {=pick(i,b,b,c,d,e,g,h)} is searched for in the list from the left, one card at a time; each card is compared with it and the search stops when it is found. How many comparisons are made?", "Die Zahl {=pick(i,b,b,c,d,e,g,h)} wird in der Liste von links Karte für Karte gesucht; jede Karte wird verglichen, und die Suche endet beim Fund. Wie viele Vergleiche gibt es?"],
      [["Aranan sayı soldan {i}. kartta", "The number is on card {i} from the left", "Die Zahl steht auf der {i}. Karte von links"], ["1., 2., …, {i}. kartlar karşılaştırılır: {y}", "Cards 1 to {i} are compared: {y}", "Karten 1 bis {i} werden verglichen: {y}"]],
      { figure: (u, f) => kartlar(f, l7(u), { ust: dil(f, "aranan: " + l7(u)[u.i - 1], "searching for " + l7(u)[u.i - 1], "gesucht: " + l7(u)[u.i - 1]) }) }),
    // 2: sıralı listede erken duran arama
    K({ a: ar(1, 5), p1: ar(1, 6), p2: ar(1, 6), p3: ar(1, 6), p4: ar(1, 6), p5: ar(1, 6), p6: ar(1, 6), b: "a + p1", c: "b + p2", d: "c + p3", e: "d + p4", g: "e + p5", h: "g + p6", X: ar(2, 39) }, kacKucuk(V7, "X") + " + 1", [kacKucuk(V7, "X"), kacKucuk(V7, "X") + " + 2", "7", "7 - (" + kacKucuk(V7, "X") + ")"], [...V7.map((v) => v + " != X"), "X > a", "X < h", "7 - (" + kacKucuk(V7, "X") + ") != " + kacKucuk(V7, "X") + " + 1", "7 - (" + kacKucuk(V7, "X") + ") != " + kacKucuk(V7, "X") + " + 2", "7 - (" + kacKucuk(V7, "X") + ") != " + kacKucuk(V7, "X")],
      ["Şekildeki sıralı listede {X} sayısı soldan aranıyor. Aranan sayıdan büyük bir karta gelindiğinde sayının listede olmadığı anlaşılıp arama bitiyor. Kaç karşılaştırma yapılır?", "The number {X} is searched for from the left in the sorted list. When a card larger than it is reached, the search ends because the number cannot be in the list. How many comparisons are made?", "In der sortierten Liste wird {X} von links gesucht. Sobald eine größere Karte erreicht ist, endet die Suche, weil die Zahl nicht vorkommen kann. Wie viele Vergleiche gibt es?"],
      [["{X} sayısından küçük kartlar: {=y-1} tane", "Cards smaller than {X}: {=y-1}", "Karten kleiner als {X}: {=y-1}"], ["Bir de ilk büyük kart: {y} karşılaştırma", "Plus the first larger card: {y} comparisons", "Dazu die erste größere Karte: {y} Vergleiche"]],
      { figure: (u, f) => kartlar(f, l7(u), { ust: dil(f, "sıralı liste, aranan: " + u.X, "sorted list, searching for " + u.X, "sortierte Liste, gesucht: " + u.X) }) }),
    // 3: eleme turnuvası
    K({ k: ar(2, 6) }, "pow(2, k) - 1", ["pow(2, k)", "pow(2, k - 1)", "k", "pow(2, k) / 2 + 1"], ["pow(2, k - 1) != pow(2, k) / 2 + 1"],
      ["{=pow(2,k)} takımlı bir turnuvada her maçı kaybeden elenir ve şampiyon kalana kadar maçlar sürer (şekil). Kaç maç oynanır?", "In a knockout tournament with {=pow(2,k)} teams, the loser of each match is out and matches go on until one champion is left (figure). How many matches are played?", "In einem K.-o.-Turnier mit {=pow(2,k)} Mannschaften scheidet jeder Verlierer aus, bis ein Sieger übrig ist (Abbildung). Wie viele Spiele gibt es?"],
      [["Her maçta tam bir takım elenir", "Each match knocks out exactly one team", "Jedes Spiel scheidet genau eine Mannschaft aus"], ["Şampiyon dışındaki {=pow(2,k)-1} takım elenmeli: {y} maç", "All {=pow(2,k)-1} teams except the champion must go out: {y} matches", "Alle {=pow(2,k)-1} außer dem Sieger scheiden aus: {y} Spiele"]],
      { figure: (u, f) => { const s = f.svg(300, 150), n = Math.min(8, Math.pow(2, u.k)), h = 120 / n; for (let i = 0; i < n; i++) s.add(f.rect(20, 14 + i * h, 50, h - 4, "liq", 3), f.rect(20, 14 + i * h, 50, h - 4, "ln", 3)); for (let i = 0; i < n / 2; i++) { const y1 = 12 + i * 2 * h + h / 2, y2 = y1 + h; s.add(f.polyline([[70, y1], [100, y1], [100, y2], [70, y2]], "ln"), f.line(100, (y1 + y2) / 2, 130, (y1 + y2) / 2, "ln")); } s.add(et(f, 222, 70, dil(f, Math.pow(2, u.k) + " takım", Math.pow(2, u.k) + " teams", Math.pow(2, u.k) + " Teams"), { size: 12, cls: "b" }), et(f, 222, 92, dil(f, "her maçta bir takım elenir", "one team out per match", "pro Spiel scheidet einer aus"), { size: 10, cls: "mut" }), et(f, 45, 142, n < Math.pow(2, u.k) ? "⋮" : " ", { size: 12 })); return s; } }),
    // 4: koşula uyanları sayma
    K({ ...sayi7, k: ar(10, 30) }, kacBuyuk(V7, "k"), [kacBuyuk(V7, "k") + " + 1", "7 - (" + kacBuyuk(V7, "k") + ")", kacBuyuk(V7, "k") + " - 1", "7"], [...farkli(...V7), ...V7.map((v) => v + " != k"), kacBuyuk(V7, "k") + " >= 2", kacBuyuk(V7, "k") + " <= 5", "7 - (" + kacBuyuk(V7, "k") + ") != " + kacBuyuk(V7, "k") + " + 1", "7 - (" + kacBuyuk(V7, "k") + ") != " + kacBuyuk(V7, "k") + " - 1"],
      ["Şekildeki sözde kod, listedeki her sayıyı {k} ile karşılaştırıyor ve {k} sayısından büyükse sayacı bir artırıyor. Ekrana yazılan sayaç değeri kaçtır?", "The pseudocode compares each number in the list with {k} and adds one to a counter when the number is greater than {k}. What counter value is printed?", "Der Pseudocode vergleicht jede Zahl der Liste mit {k} und erhöht einen Zähler, wenn die Zahl größer als {k} ist. Welcher Zählerwert wird ausgegeben?"],
      [["{k} sayısından büyük kartlar tek tek sayılır", "The cards greater than {k} are counted one by one", "Die Karten größer als {k} werden einzeln gezählt"], ["Sayaç = {y}", "Counter = {y}", "Zähler = {y}"]],
      { figure: (u, f) => kartlar(f, l7(u), { ust: dil(f, "her x için: x > " + u.k + " ise sayaç + 1", "for each x: if x > " + u.k + ", counter + 1", "für jedes x: wenn x > " + u.k + ", Zähler + 1") }) }),
    // 5: ortalama algoritması
    K({ a: ar(2, 20), b: ar(2, 20), c: ar(2, 20), d: ar(2, 20), e: ar(2, 20) }, "(a + b + c + d + e) / 5", ["a + b + c + d + e", "(a + b + c + d + e) / 5 + 1", "(a + e) / 2", "max(a, b, c, d, e)"], ["(a + b + c + d + e) % 5 == 0", "(a + e) % 2 == 0"],
      ["Şekildeki sözde kod, beş sayıyı sırayla s toplamına ekleyip sonunda s'yi sayı adedine bölüyor. Ekrana hangi sayı yazılır?", "The pseudocode adds the five numbers one by one to the sum s and finally divides s by how many numbers there are. What number is printed?", "Der Pseudocode addiert die fünf Zahlen nacheinander zur Summe s und teilt s am Ende durch ihre Anzahl. Welche Zahl wird ausgegeben?"],
      [["s = {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e}", "s = {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e}", "s = {a} + {b} + {c} + {d} + {e} = {=a+b+c+d+e}"], ["{=a+b+c+d+e} / 5 = {y}", "{=a+b+c+d+e} / 5 = {y}", "{=a+b+c+d+e} / 5 = {y}"]],
      { figure: (u, f) => kartlar(f, [u.a, u.b, u.c, u.d, u.e], { ust: dil(f, "s ← s + x (her kart); yaz s ÷ 5", "s ← s + x (each card); print s ÷ 5", "s ← s + x (jede Karte); ausgeben s ÷ 5") }) }),
  ]);
})();
