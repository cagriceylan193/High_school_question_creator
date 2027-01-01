// MATEMATİK · 12. sınıf (Maarif MAT.12.5 Hazır Veriler Üzerinde Çalışma): hazır grafikleri doğru okuma ve yanıltıcı
// gösterimleri fark etme. Kesik eksenli sütun grafiği, daire grafiğinde açıdan sayı, eşiği aşan günler, adetli ve %100
// yığılmış sütunlar, yıllık yüzde değişim grafiği, çift sütun, genişlikleri farklı histogramda sıklık yoğunluğu; açık uçlu
// (#305). Veriler uydurmadır; metinler ve şekiller bu proje için özgündür. Her kurgu ayrı bir grafik düzenidir. Cevapları
// tools/solvers-matematik-12-veri-grafik.js değerleri eksenden ve açılardan yeniden kurup sayarak, çarparak bulur.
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
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax, esik } = {}) => {
    const W = 320, H = 236, s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = Math.max(ymax || 0, ...tum) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    if (esik) s.add(f.line(x0, Y(esik), W - 14, Y(esik), "dash"), et(f, W - 14, Y(esik) - 6, f.n(esik), { size: 11, a: "end", halo: true }));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) s.add(et(f, X(n - 1) + 6, Y(q.d[n - 1]) + (k === 1 ? 30 : -22), q.ad, { size: 11, cls: "b", a: "end", halo: true }));
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");
  const yigin = (f, adlar, sutunlar, anahtar, ust) => {
    const W = 330, H = 236, s = f.svg(W, H), x0 = 14, y0 = 204, y1 = 36, bw = 70;
    sutunlar.forEach((c, i) => {
      const x = x0 + 10 + i * (bw + 34); let y = y0;
      c.forEach(([p, cls, yazi]) => { const h = (p / 100) * (y0 - y1); s.add(f.rect(x, y - h, bw, h, cls), f.rect(x, y - h, bw, h, "ln")); if (yazi) s.add(et(f, x + bw / 2, y - h / 2 + 4, yazi, { size: 12, halo: true })); y -= h; });
      s.add(et(f, x + bw / 2, y0 + 16, adlar[i], { size: 12, cls: "b" }));
      if (ust) s.add(et(f, x + bw / 2, y1 - 10, ust[i], { size: 12, cls: "b" }));
    });
    anahtar.forEach(([cls, ad], i) => s.add(f.rect(206, 46 + i * 26, 14, 14, cls), f.rect(206, 46 + i * 26, 14, 14, "ln"), et(f, 226, 57 + i * 26, ad, { size: 11, a: "start" })));
    return s;
  };
  // resim grafiği: her satırda tam ve yarım daireler; bir tam daire = k birim
  // kesik eksenli sütun grafiği: y ekseni 'taban'dan başlar, eksende kırık işareti; ticks: yazılacak değerler
  const kesik = (f, adlar, deger, { taban, ust: tepe, adim, birim } = {}) => {
    const W = 320, H = 236, s = f.svg(W, H), x0 = 48, y0 = H - 30, y1 = 34, bw = (W - x0 - 16) / adlar.length, Y = (t) => y0 - ((t - taban) / (tepe - taban)) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    s.add(f.polyline([[x0 - 6, y0 - 10], [x0 + 6, y0 - 14]], "ln"), f.polyline([[x0 - 6, y0 - 16], [x0 + 6, y0 - 20]], "ln"));
    for (let t = taban; t <= tepe + 1e-9; t += adim) s.add(f.line(x0 - 4, Y(t), x0, Y(t), "thin"), f.line(x0, Y(t), W - 12, Y(t), "grid"), et(f, x0 - 7, Y(t) + 4, f.n(t), { size: 11, a: "end" }));
    adlar.forEach((e, i) => { const x = x0 + i * bw + bw * 0.2, y = Y(deger[i]); s.add(f.rect(x, y, bw * 0.6, y0 - y, "liq"), f.rect(x, y, bw * 0.6, y0 - y, "ln"), et(f, x + bw * 0.3, y0 + 16, e, { size: 12, cls: "b" })); });
    return s;
  };
  // daire grafiği: dilimler [{a: açı, ad, yazi}], 0° yukarıdan saat yönünde
  const pasta = (f, dilimler, { w = 320, h = 230 } = {}) => {
    const s = f.svg(w, h), cx = 120, cy = h / 2, r = 86, R = ["liq", "liq2", "liq3", "ghost", "obj"];
    let a0 = 0;
    dilimler.forEach((d, i) => {
      const a1 = a0 + d.a, t0 = (a0 * Math.PI) / 180, t1 = (a1 * Math.PI) / 180, P = (t, q) => [cx + q * Math.sin(t), cy - q * Math.cos(t)];
      const [x0, y0] = P(t0, r), [x1, y1] = P(t1, r), m = (t0 + t1) / 2, [tx, ty] = P(m, r * 0.62);
      s.add(f.path(`M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${d.a > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`, R[i % R.length]), f.path(`M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${d.a > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`, "ln"));
      if (d.yazi) s.add(et(f, tx, ty + 4, d.yazi, { size: 11, halo: true }));
      s.add(f.rect(224, 30 + i * 26, 14, 14, R[i % R.length]), f.rect(224, 30 + i * 26, 14, 14, "ln"), et(f, 244, 41 + i * 26, d.ad, { size: 11, a: "start" }));
      a0 = a1;
    });
    return s;
  };
  // adetli yığılmış sütun: sutunlar [[adet, cls], ...]; her parçaya adedi yazılır
  const yiginAdet = (f, adlar, sutunlar, anahtar, { birim } = {}) => {
    const W = 330, H = 240, s = f.svg(W, H), x0 = 40, y0 = H - 28, y1 = 40, n = adlar.length, vmax = Math.max(...sutunlar.map((c) => c.reduce((a, q) => a + q[0], 0))) * 1.08, bw = Math.min(56, 150 / n), xl = x0 + 20 + n * (bw + 14);
    s.add(f.arrow(x0, y0, x0 + 20 + n * (bw + 14), y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    sutunlar.forEach((c, i) => { const x = x0 + 14 + i * (bw + 14); let y = y0; c.forEach(([q, cls]) => { const h = (q / vmax) * (y0 - y1); s.add(f.rect(x, y - h, bw, h, cls), f.rect(x, y - h, bw, h, "ln")); if (h >= 14) s.add(et(f, x + bw / 2, y - h / 2 + 4, f.n(q), { size: 11, halo: true })); y -= h; }); s.add(et(f, x + bw / 2, y0 + 16, adlar[i], { size: 11, cls: "b" })); });
    anahtar.forEach(([cls, ad], i) => s.add(f.rect(xl, 44 + i * 24, 14, 14, cls), f.rect(xl, 44 + i * 24, 14, 14, "ln"), et(f, xl + 20, 55 + i * 24, ad, { size: 11, a: "start" })));
    return s;
  };
  // eşit olmayan genişlikte histogram: y ekseni sıklık yoğunluğu (birim genişlik başına)
  const yogun = (f, sinir, yog, { birim, xad, adim } = {}) => {
    const W = 320, H = 236, s = f.svg(W, H), x0 = 48, y0 = H - 40, y1 = 34, a = sinir[0], b = sinir[sinir.length - 1], X = (t) => x0 + 6 + ((t - a) / (b - a)) * (W - x0 - 30), vmax = Math.max(...yog) * 1.2, Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }), et(f, W - 10, y0 + 30, xad || "", { size: 11, cls: "mut", a: "end" }));
    for (let t = 0; t <= vmax; t += adim) s.add(f.line(x0 - 4, Y(t), x0, Y(t), "thin"), f.line(x0, Y(t), W - 12, Y(t), "grid"), et(f, x0 - 7, Y(t) + 4, f.n(t), { size: 11, a: "end" }));
    yog.forEach((d, i) => s.add(f.rect(X(sinir[i]), Y(d), X(sinir[i + 1]) - X(sinir[i]), y0 - Y(d), "liq"), f.rect(X(sinir[i]), Y(d), X(sinir[i + 1]) - X(sinir[i]), y0 - Y(d), "ln")));
    sinir.forEach((t) => s.add(et(f, X(t), y0 + 15, f.n(t), { size: 11 })));
    return s;
  };

  // ---------- 1) kolay ----------
  kalip("mat-12-veri-grafik-kolay", "mat-veri", 12, 1, [
    // 1: kesik eksen, gerçek oran
    K({ b: v(20, 30, 40, 50), a: ar(1, 3), c: ar(4, 8), A: "b + 5 * a", C: "b + 5 * c", B: "b + 5 * (a + 1)" }, "C / A", ["(C - b) / (A - b)", "C - A", "c / a + 1", "C / A + 1"], ["(100 * C) % A == 0"],
      ["Grafikte iki fabrikanın yıllık üretimleri (bin ton) gösterilmiştir; dikey eksenin başlangıç değeri {b} olarak alınmıştır. C fabrikasının üretimi A fabrikasının üretiminin kaç katıdır?", "The graph shows the yearly output (thousand tonnes) of factories; the vertical axis starts at {b}. How many times as large as factory A's output is factory C's output?", "Das Diagramm zeigt die Jahresproduktion (Tausend Tonnen) von Fabriken; die senkrechte Achse beginnt bei {b}. Das Wievielfache der Produktion von A ist die von C?"],
      [["Eksenden okunan değerler: A = {A}, C = {C}", "Values read from the axis: A = {A}, C = {C}", "Von der Achse abgelesen: A = {A}, C = {C}"], ["{C} / {A} = {y}. Çubuk boyları ({=C-b} / {=A-b} = {=(C-b)/(A-b)}) eksen 0'dan başlamadığı için yanıltıcıdır.", "{C} / {A} = {y}. The bar lengths ({=C-b} / {=A-b} = {=(C-b)/(A-b)}) mislead because the axis does not start at 0.", "{C} / {A} = {y}. Die Säulenlängen ({=C-b} / {=A-b} = {=(C-b)/(A-b)}) täuschen, weil die Achse nicht bei 0 beginnt."]],
      { decimals: 2, figure: (u, f) => kesik(f, ["A", "B", "C"], [u.A, u.B, u.C], { taban: u.b, ust: u.b + 45, adim: 5, birim: dil(f, "üretim (bin ton)", "output (thous. t)", "Produktion (Tsd. t)") }) }),
    // 2: daire grafiğinde açıdan sayı
    K({ N: v(360, 720, 540, 180, 900), aA: ar(4, 10), aB: ar(3, 9), aC: ar(2, 8), A: "10 * aA", B: "10 * aB", C: "10 * aC", D: "360 - A - B - C" }, "N * B / 360", ["B", "N * B / 100", "N / 4", "N * A / 360"], ["D >= 40", "A != B", "B != C"],
      ["Bir ankete katılan {N} kişinin en çok kullandığı ulaşım aracı daire grafiğinde gösterilmiştir; dilimlerin açıları yazılmıştır. Metroyu seçen kaç kişidir?", "The pie chart shows the means of transport most used by the {N} people in a survey; the angles of the slices are written on them. How many people chose the metro?", "Das Kreisdiagramm zeigt das meistgenutzte Verkehrsmittel der {N} Befragten; die Winkel der Sektoren sind eingetragen. Wie viele Personen wählten die U-Bahn?"],
      [["Tam daire 360° = {N} kişidir; 1° ↔ {=N/360} kişi.", "The whole circle 360° = {N} people; 1° ↔ {=N/360} people.", "Der ganze Kreis 360° = {N} Personen; 1° ↔ {=N/360} Personen."], ["Metro: {B}° · {=N/360} = {y} kişi", "Metro: {B}° · {=N/360} = {y} people", "U-Bahn: {B}° · {=N/360} = {y} Personen"]],
      { figure: (u, f) => pasta(f, [{ a: u.A, ad: dil(f, "otobüs", "bus", "Bus"), yazi: u.A + "°" }, { a: u.B, ad: dil(f, "metro", "metro", "U-Bahn"), yazi: u.B + "°" }, { a: u.C, ad: dil(f, "bisiklet", "bicycle", "Fahrrad"), yazi: u.C + "°" }, { a: u.D, ad: dil(f, "otomobil", "car", "Auto"), yazi: u.D + "°" }]) }),
    // 3: günlük adım eşiği kaç gün aşıldı
    K({ e: v(8, 9, 10), d1: ar(4, 13), d2: ar(4, 13), d3: ar(4, 13), d4: ar(4, 13), d5: ar(4, 13), d6: ar(4, 13), d7: ar(4, 13) }, "if(d1 > e, 1, 0) + if(d2 > e, 1, 0) + if(d3 > e, 1, 0) + if(d4 > e, 1, 0) + if(d5 > e, 1, 0) + if(d6 > e, 1, 0) + if(d7 > e, 1, 0)", ["7 - y", "y + 1", "e", "7"], ["d1 != e", "d2 != e", "d3 != e", "d4 != e", "d5 != e", "d6 != e", "d7 != e", "y >= 2", "y <= 5"],
      ["Grafikte bir kişinin bir haftada her gün attığı adım sayısı (bin) verilmiştir. Kaç gün {e} bin adımdan fazla yürünmüştür?", "The graph gives the number of steps (thousands) a person walked each day for a week. On how many days were more than {e} thousand steps walked?", "Das Diagramm zeigt die täglichen Schritte (Tausend) einer Person in einer Woche. An wie vielen Tagen waren es mehr als {e} Tausend Schritte?"],
      [["{e} bin üzerindeki günler sayılır.", "Count the days above {e} thousand.", "Man zählt die Tage über {e} Tausend."], ["{y} gün", "{y} days", "{y} Tage"]],
      { yakin: true, figure: (u, f) => { const s = cizgi(f, [dil(f, "Pzt", "Mon", "Mo"), dil(f, "Sal", "Tue", "Di"), dil(f, "Çar", "Wed", "Mi"), dil(f, "Per", "Thu", "Do"), dil(f, "Cum", "Fri", "Fr"), dil(f, "Cmt", "Sat", "Sa"), dil(f, "Paz", "Sun", "So")], [{ d: [u.d1, u.d2, u.d3, u.d4, u.d5, u.d6, u.d7] }], { birim: dil(f, "adım (bin)", "steps (thous.)", "Schritte (Tsd.)"), ymax: 14, esik: u.e }); return s; } }),
    // 4: adetli yığılmış sütundan bir türün toplamı
    K({ a1: ar(12, 30), a2: ar(12, 30), a3: ar(12, 30), b1: ar(12, 30), b2: ar(12, 30), b3: ar(12, 30) }, "b1 + b2 + b3", ["a1 + a2 + a3", "a1 + a2 + a3 + b1 + b2 + b3", "b3", "(b1 + b2 + b3) / 3"], ["abs((a1 + a2 + a3) - (b1 + b2 + b3)) >= 5"],
      ["Grafikte bir pastanenin üç günde sattığı simit ve poğaça adetleri yığılmış sütunlarla gösterilmiştir. Üç günde toplam kaç poğaça satılmıştır?", "The stacked bar chart shows how many bagels and buns a bakery sold on three days. How many buns were sold in the three days in total?", "Das gestapelte Säulendiagramm zeigt, wie viele Sesamkringel und Teigtaschen eine Bäckerei an drei Tagen verkaufte. Wie viele Teigtaschen wurden insgesamt verkauft?"],
      [["Her sütunda üst parça poğaçadır: {b1}, {b2}, {b3}", "In each bar the top part is buns: {b1}, {b2}, {b3}", "In jeder Säule ist der obere Teil Teigtaschen: {b1}, {b2}, {b3}"], "{b1} + {b2} + {b3} = {y}"],
      { figure: (u, f) => yiginAdet(f, [dil(f, "Pzt", "Mon", "Mo"), dil(f, "Sal", "Tue", "Di"), dil(f, "Çar", "Wed", "Mi")], [[[u.a1, "liq"], [u.b1, "liq2"]], [[u.a2, "liq"], [u.b2, "liq2"]], [[u.a3, "liq"], [u.b3, "liq2"]]], [["liq", dil(f, "simit", "bagel", "Kringel")], ["liq2", dil(f, "poğaça", "bun", "Teigtasche")]], { birim: dil(f, "adet", "pieces", "Stück") }) }),
    // 5: ardışık dönemler arasında en büyük artış
    K({ v1: ar(20, 40), e1: ar(-6, 12), e2: ar(-6, 12), e3: ar(-6, 12), e4: ar(-6, 12), v2: "v1 + e1", v3: "v2 + e2", v4: "v3 + e3", v5: "v4 + e4" }, "max(max(e1, e2), max(e3, e4))", ["v5 - v1", "max(max(v1, v2), max(max(v3, v4), v5)) - min(min(v1, v2), min(min(v3, v4), v5))", "max(max(e1, e2), max(e3, e4)) + 2", "abs(min(min(e1, e2), min(e3, e4)))"], ["e1 != e2", "e2 != e3", "e3 != e4", "e1 != e3", "e1 != e4", "e2 != e4", "min(min(e1, e2), min(e3, e4)) < 0"],
      ["Grafikte bir barajın beş ölçümdeki (1.–5. ölçüm) doluluk oranı (%) verilmiştir. Art arda iki ölçüm arasındaki en büyük artış kaç yüzde puandır?", "The graph gives the fill level (%) of a dam at five measurements. What is the largest rise between two consecutive measurements, in percentage points?", "Das Diagramm zeigt den Füllstand (%) eines Stausees bei fünf Messungen. Wie groß ist der größte Anstieg zwischen zwei aufeinanderfolgenden Messungen in Prozentpunkten?"],
      [["Ardışık farklar: {e1}, {e2}, {e3}, {e4}", "Successive differences: {e1}, {e2}, {e3}, {e4}", "Aufeinanderfolgende Differenzen: {e1}, {e2}, {e3}, {e4}"], ["En büyük artış {y} yüzde puan", "Largest rise: {y} percentage points", "Größter Anstieg: {y} Prozentpunkte"]],
      { figure: (u, f) => cizgi(f, [1, 2, 3, 4, 5].map((i) => dil(f, i + ".", "#" + i, i + ".")), [{ d: [u.v1, u.v2, u.v3, u.v4, u.v5] }], { birim: dil(f, "doluluk (%)", "fill level (%)", "Füllstand (%)"), ymax: 60 }) }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-veri-grafik-orta", "mat-veri", 12, 2, [
    // 1: kesik eksende çubuk boyundan değer
    K({ b: v(100, 200, 300), k: v(2, 3, 4), a: ar(2, 6), A: "b + 10 * a", C: "b + 10 * a * k" }, "C", ["k * A", "A + k", "b + 10 * k", "C + 10 * a"], ["C <= b + 100"],
      ["Bir reklam broşüründeki grafikte iki yılın satışları (adet) gösterilmiştir; dikey eksenin başlangıç değeri {b} olarak alınmıştır. 2024 çubuğu 2020 çubuğunun {k} katı uzunluktadır. 2020'de {A} adet satıldığına göre 2024'te kaç adet satılmıştır?", "A chart in an advertising brochure shows the sales (units) of two years; the vertical axis starts at {b}. The 2024 bar is {k} times as long as the 2020 bar. 2020 sales were {A} units. How many units were sold in 2024?", "Ein Diagramm in einem Werbeprospekt zeigt die Verkäufe (Stück) zweier Jahre; die senkrechte Achse beginnt bei {b}. Die Säule für 2024 ist {k}-mal so lang wie die für 2020. 2020 wurden {A} Stück verkauft. Wie viele Stück wurden 2024 verkauft?"],
      [["Çubuk boyu, değerden taban değeri {b} çıkarılınca kalan kısımdır: 2020 için {A} − {b} = {=A-b}", "The bar length is the part above {b}: for 2020, {A} − {b} = {=A-b}", "Die Säulenlänge ist der Teil über {b}: für 2020 {A} − {b} = {=A-b}"], ["2024: {b} + {k} · {=A-b} = {y}; satış {k} katına değil, {=C/A} katına çıkmıştır.", "2024: {b} + {k} · {=A-b} = {y}; sales did not multiply by {k} but by {=C/A}.", "2024: {b} + {k} · {=A-b} = {y}; der Verkauf wurde nicht ver-{k}-facht, sondern mit {=C/A} multipliziert."]],
      { figure: (u, f) => { const s = f.svg(320, 236), x0 = 60, y0 = 206; s.add(f.arrow(x0, y0, 300, y0, "ln", 7), f.arrow(x0, y0, x0, 16, "ln", 7), f.polyline([[x0 - 6, y0 - 10], [x0 + 6, y0 - 14]], "ln"), f.polyline([[x0 - 6, y0 - 16], [x0 + 6, y0 - 20]], "ln"), et(f, x0 - 7, y0 + 4, f.n(u.b), { size: 11, a: "end" }), et(f, x0 + 6, 14, dil(f, "satış (adet)", "sales (units)", "Verkauf (Stück)"), { size: 11, cls: "mut", a: "start" })); const h1 = 160 / u.k, h2 = 160; s.add(f.rect(100, y0 - h1, 60, h1, "liq"), f.rect(100, y0 - h1, 60, h1, "ln"), f.rect(200, y0 - h2, 60, h2, "liq"), f.rect(200, y0 - h2, 60, h2, "ln"), et(f, 130, y0 + 16, "2020", { size: 12, cls: "b" }), et(f, 230, y0 + 16, "2024", { size: 12, cls: "b" }), et(f, 130, y0 - h1 - 8, f.n(u.A), { size: 12, halo: true }), et(f, 230, y0 - h2 - 8, "?", { size: 12, halo: true })); return s; } }),
    // 2: iki dilimin farkı
    K({ N: v(240, 360, 480, 720, 1080), aA: ar(8, 16), aB: ar(3, 8), aC: ar(3, 8), A: "10 * aA", B: "10 * aB", C: "10 * aC", D: "360 - A - B - C" }, "N * (A - D) / 360", ["A - D", "N * A / 360", "N * (A - D) / 100", "N * D / 360"], ["D >= 30", "A > D + 20", "B != C", "(N * (A - D)) % 360 == 0"],
      ["Bir okuldaki {N} öğrencinin seçtiği yabancı dil daire grafiğinde gösterilmiştir. İngilizceyi seçenler Almancayı seçenlerden kaç kişi fazladır?", "The pie chart shows the foreign language chosen by the {N} students of a school. How many more students chose English than German?", "Das Kreisdiagramm zeigt die Fremdsprache, die die {N} Schüler einer Schule gewählt haben. Wie viele Schüler mehr wählten Englisch als Deutsch?"],
      [["Almanca dilimi: 360° − {A}° − {B}° − {C}° = {D}°", "German slice: 360° − {A}° − {B}° − {C}° = {D}°", "Deutsch-Sektor: 360° − {A}° − {B}° − {C}° = {D}°"], ["Fark: ({A}° − {D}°) · {N} / 360 = {y}", "Difference: ({A}° − {D}°) · {N} / 360 = {y}", "Differenz: ({A}° − {D}°) · {N} / 360 = {y}"]],
      { figure: (u, f) => pasta(f, [{ a: u.A, ad: dil(f, "İngilizce", "English", "Englisch"), yazi: u.A + "°" }, { a: u.B, ad: dil(f, "Fransızca", "French", "Französisch"), yazi: u.B + "°" }, { a: u.C, ad: dil(f, "Arapça", "Arabic", "Arabisch"), yazi: u.C + "°" }, { a: u.D, ad: dil(f, "Almanca", "German", "Deutsch"), yazi: "?" }]) }),
    // 3: %100 yığılmış sütun ve toplamlardan sayı farkı
    K({ N1: v(400, 600, 800), N2: v(300, 500, 900), p1: ar(4, 9), p2: ar(4, 9), P1: "5 * p1", P2: "5 * p2" }, "abs(N1 * P1 - N2 * P2) / 100", ["abs(P1 - P2)", "N1 * P1 / 100", "abs(N1 - N2)", "N2 * P2 / 100"], ["(N1 * P1 - N2 * P2) != 0", "if(P1 > P2, 1, 0) != if(N1 * P1 > N2 * P2, 1, 0)"],
      ["Grafikte iki lisedeki öğrencilerin okula bisikletle gelme oranları, sütunların üstünde de okulların öğrenci sayıları verilmiştir. İki okulda bisikletle gelen öğrenci sayıları arasındaki fark kaçtır?", "The graph gives the shares of students who cycle to school at two high schools, with each school's number of students above its bar. What is the difference between the numbers of students who cycle at the two schools?", "Das Diagramm zeigt die Anteile der Schüler zweier Gymnasien, die mit dem Rad kommen; über den Säulen stehen die Schülerzahlen. Wie groß ist der Unterschied der Anzahlen der Radfahrer?"],
      [["A: {N1} · {P1} / 100 = {=N1*P1/100}; B: {N2} · {P2} / 100 = {=N2*P2/100}", "A: {N1} · {P1} / 100 = {=N1*P1/100}; B: {N2} · {P2} / 100 = {=N2*P2/100}", "A: {N1} · {P1} / 100 = {=N1*P1/100}; B: {N2} · {P2} / 100 = {=N2*P2/100}"], ["Fark = {y}. Oranı yüksek okulda bisikletli sayısı daha az olabilir.", "Difference = {y}. The school with the higher share can still have fewer cyclists.", "Differenz = {y}. Die Schule mit dem höheren Anteil kann trotzdem weniger Radfahrer haben."]],
      { figure: (u, f) => yigin(f, ["A", "B"], [[[100 - u.P1, "liq", ""], [u.P1, "liq2", yz0(f, u.P1)]], [[100 - u.P2, "liq", ""], [u.P2, "liq2", yz0(f, u.P2)]]], [["liq", dil(f, "diğer", "other", "andere")], ["liq2", dil(f, "bisiklet", "bicycle", "Fahrrad")]], [u.N1 + " " + dil(f, "öğr.", "stud.", "Sch."), u.N2 + " " + dil(f, "öğr.", "stud.", "Sch.")]) }),
    // 4: yıllık büyüme oranları grafiğinden değer
    K({ V0: v(1000, 2000, 5000), g1: v(40, 50), g2: v(-20, 30, 40) }, "V0 * (100 + g1) * (100 + g2) / 10000", ["V0 * (100 + g1 + g2) / 100", "V0 * (g1 + g2) / 100", "V0 + g1 + g2", "V0 * (100 + g1) / 100"], [],
      ["Grafikte bir kooperatifin üye sayısının her yıl bir önceki yıla göre yüzde değişimi verilmiştir. 2022'nin sonunda {V0} üye olduğuna göre 2024'ün sonunda kaç üye vardır?", "The graph gives the yearly percent change of a cooperative's membership compared with the year before. At the end of 2022 there were {V0} members. How many members were there at the end of 2024?", "Das Diagramm zeigt die jährliche prozentuale Änderung der Mitgliederzahl einer Genossenschaft gegenüber dem Vorjahr. Ende 2022 gab es {V0} Mitglieder. Wie viele Mitglieder waren es Ende 2024?"],
      [["2023: {V0} · {=1+g1/100} = {=V0*(100+g1)/100}", "2023: {V0} · {=1+g1/100} = {=V0*(100+g1)/100}", "2023: {V0} · {=1+g1/100} = {=V0*(100+g1)/100}"], ["2024: {=V0*(100+g1)/100} · {=1+g2/100} = {y}; yüzdeler toplanmaz, art arda çarpılır.", "2024: {=V0*(100+g1)/100} · {=1+g2/100} = {y}; the percents are not added but applied one after the other.", "2024: {=V0*(100+g1)/100} · {=1+g2/100} = {y}; die Prozente werden nicht addiert, sondern nacheinander angewandt."]],
      { figure: (u, f) => { const s = f.svg(320, 220), y0 = 130, X = [130, 230], k = 1.6; s.add(f.line(60, y0, 300, y0, "ln"), et(f, 52, y0 + 4, "0", { size: 11, a: "end" }), et(f, 64, 20, dil(f, "yıllık değişim (%)", "yearly change (%)", "jährl. Änderung (%)"), { size: 11, cls: "mut", a: "start" }), f.line(60, 26, 60, 200, "ln")); [u.g1, u.g2].forEach((g, i) => { const h = g * k; s.add(f.rect(X[i] - 26, g > 0 ? y0 - h : y0, 52, Math.abs(h), "liq"), f.rect(X[i] - 26, g > 0 ? y0 - h : y0, 52, Math.abs(h), "ln"), et(f, X[i], g > 0 ? y0 - h - 7 : y0 - h + 16, yz(f, g), { size: 12, halo: true }), et(f, X[i], g > 0 ? y0 + 16 : y0 - 8, i ? "2024" : "2023", { size: 12, cls: "b" })); }); return s; } }),
    // 5: çift çubuktan genel oran
    K({ k1: ar(5, 25), e1: ar(5, 25), k2: ar(5, 25), e2: ar(5, 25), k3: ar(5, 25), e3: ar(5, 25), K3: "k1 + k2 + k3", E3: "e1 + e2 + e3" }, "100 * K3 / (K3 + E3)", ["100 * k1 / (k1 + e1)", "K3", "100 * E3 / (K3 + E3)", "100 * K3 / E3"], ["(100 * K3) % (K3 + E3) == 0", "abs(K3 - E3) >= 4"],
      ["Grafikte bir kurstaki üç gruba katılan kadın ve erkek sayıları verilmiştir. Bütün katılımcıların yüzde kaçı kadındır?", "The graph gives the numbers of women and men in three groups of a course. What percent of all participants are women?", "Das Diagramm zeigt die Zahl der Frauen und Männer in drei Gruppen eines Kurses. Wie viel Prozent aller Teilnehmenden sind Frauen?"],
      [["Kadınlar: {k1} + {k2} + {k3} = {K3}; erkekler: {e1} + {e2} + {e3} = {E3}", "Women: {k1} + {k2} + {k3} = {K3}; men: {e1} + {e2} + {e3} = {E3}", "Frauen: {k1} + {k2} + {k3} = {K3}; Männer: {e1} + {e2} + {e3} = {E3}"], "{K3} / {=K3+E3} · 100 = %{y}"],
      { unit: "%", figure: (u, f) => { const s = f.svg(320, 236), x0 = 40, y0 = 206, vm = 30, Y = (t) => y0 - (t / vm) * 160; s.add(f.arrow(x0, y0, 310, y0, "ln", 7), f.arrow(x0, y0, x0, 24, "ln", 7), et(f, x0 + 6, 22, dil(f, "kişi", "people", "Personen"), { size: 11, cls: "mut", a: "start" })); [[u.k1, u.e1], [u.k2, u.e2], [u.k3, u.e3]].forEach(([k, e], i) => { const x = x0 + 22 + i * 80; s.add(f.rect(x, Y(k), 26, y0 - Y(k), "liq2"), f.rect(x, Y(k), 26, y0 - Y(k), "ln"), f.rect(x + 26, Y(e), 26, y0 - Y(e), "liq"), f.rect(x + 26, Y(e), 26, y0 - Y(e), "ln"), et(f, x + 13, Y(k) - 6, f.n(k), { size: 11, halo: true }), et(f, x + 39, Y(e) - 6, f.n(e), { size: 11, halo: true }), et(f, x + 26, y0 + 16, (i + 1) + ". " + dil(f, "grup", "group", "Gr."), { size: 11 })); }); s.add(f.rect(250, 30, 12, 12, "liq2"), f.rect(250, 30, 12, 12, "ln"), et(f, 266, 40, dil(f, "kadın", "women", "Frauen"), { size: 10, a: "start" }), f.rect(250, 50, 12, 12, "liq"), f.rect(250, 50, 12, 12, "ln"), et(f, 266, 60, dil(f, "erkek", "men", "Männer"), { size: 10, a: "start" })); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-veri-grafik-zor", "mat-veri", 12, 3, [
    // 1: açısı silinmiş dilim
    K({ nA: ar(20, 60), aA: v(40, 60, 72, 90, 120), aB: v(30, 45, 60, 80), aC: v(50, 100, 110, 100) }, "nA * (360 - aA - aB - aC) / aA", ["360 - aA - aB - aC", "nA * aB / aA", "nA * (360 - aA) / aA", "nA * (360 - aA - aB - aC) / 360"], ["360 - aA - aB - aC >= 30", "(nA * (360 - aA - aB - aC)) % aA == 0", "(nA * aB) % aA == 0"],
      ["Daire grafiğinde bir kütüphanedeki kitapların türlere göre dağılımı verilmiştir; dördüncü dilimin açısı silinmiştir. Roman türünde {nA} kitap olduğuna göre bilim kitabı kaç tanedir?", "The pie chart shows the books of a library by type; the angle of the fourth slice has been erased. There are {nA} novels. How many science books are there?", "Das Kreisdiagramm zeigt die Bücher einer Bibliothek nach Art; der Winkel des vierten Sektors ist gelöscht. Es gibt {nA} Romane. Wie viele Sachbücher über Wissenschaft gibt es?"],
      [["Bilim dilimi: 360° − {aA}° − {aB}° − {aC}° = {=360-aA-aB-aC}°", "Science slice: 360° − {aA}° − {aB}° − {aC}° = {=360-aA-aB-aC}°", "Wissenschaft: 360° − {aA}° − {aB}° − {aC}° = {=360-aA-aB-aC}°"], ["{aA}° ↔ {nA} kitap, 1° ↔ {=nA/aA} kitap", "{aA}° ↔ {nA} books, 1° ↔ {=nA/aA} books", "{aA}° ↔ {nA} Bücher, 1° ↔ {=nA/aA} Bücher"], "{=360-aA-aB-aC} · {=nA/aA} = {y}"],
      { figure: (u, f) => pasta(f, [{ a: u.aA, ad: dil(f, "roman", "novels", "Romane"), yazi: u.aA + "°" }, { a: u.aB, ad: dil(f, "şiir", "poetry", "Lyrik"), yazi: u.aB + "°" }, { a: u.aC, ad: dil(f, "tarih", "history", "Geschichte"), yazi: u.aC + "°" }, { a: 360 - u.aA - u.aB - u.aC, ad: dil(f, "bilim", "science", "Wissenschaft"), yazi: "?" }]) }),
    // 2: kesik eksenli reklam iddiası, gerçek yüzde artış
    K({ b: v(50, 60, 80), a: ar(1, 4), c: ar(6, 9), A: "b + 5 * a", C: "b + 5 * c" }, "100 * (C - A) / A", ["100 * (c - a) / a", "(C - b) / (A - b)", "C - A", "100 * (C - A) / C"], ["(100 * (C - A)) % A == 0"],
      ["Bir şirket reklamında müşteri sayısının ''birkaç kat'' arttığını söylüyor ve grafiği gösteriyor; dikey eksenin başlangıç değeri {b} olarak alınmıştır. Müşteri sayısı 2022'den 2024'e gerçekte yüzde kaç artmıştır?", "A company's advert says its customers grew ''several times over'' and shows the graph; the vertical axis starts at {b}. By what percent did the number of customers really rise from 2022 to 2024?", "Eine Firmenwerbung behauptet, die Kundenzahl sei ''um ein Vielfaches'' gestiegen, und zeigt das Diagramm; die senkrechte Achse beginnt bei {b}. Um wie viel Prozent stieg die Kundenzahl von 2022 bis 2024 wirklich?"],
      [["Değerler: 2022'de {A}, 2024'te {C} (bin)", "Values: {A} in 2022, {C} in 2024 (thousands)", "Werte: {A} im Jahr 2022, {C} im Jahr 2024 (Tausend)"], ["Çubuk boyları {=(C-b)/(A-b)} kat görünür, ama artış ({C} − {A}) / {A} · 100 = %{y}", "The bars look {=(C-b)/(A-b)} times as long, but the rise is ({C} − {A}) / {A} · 100 = {y}%", "Die Säulen wirken {=(C-b)/(A-b)}-mal so lang, aber der Anstieg ist ({C} − {A}) / {A} · 100 = {y} %"]],
      { unit: "%", figure: (u, f) => kesik(f, ["2022", "2023", "2024"], [u.A, (u.A + u.C) / 2, u.C], { taban: u.b, ust: u.b + 50, adim: 10, birim: dil(f, "müşteri (bin)", "customers (thous.)", "Kunden (Tsd.)") }) }),
    // 3: üç yılın büyüme oranı
    K({ P0: v(10000, 20000, 50000), g1: v(10, 20), g2: v(10, -10, 20), g3: v(-20, 10, 20, 50) }, "P0 * (100 + g1) * (100 + g2) * (100 + g3) / 1000000", ["P0 * (100 + g1 + g2 + g3) / 100", "P0 * (100 + g3) / 100", "P0 * (100 + g1) * (100 + g2) / 10000", "P0 + 100 * (g1 + g2 + g3)"], ["g1 + g2 + g3 != 0"],
      ["Grafikte bir kasabanın nüfusunun yıllık yüzde değişimleri verilmiştir. 2021 sonunda nüfus {P0} olduğuna göre 2024 sonunda nüfus kaçtır?", "The graph gives the yearly percent changes of a town's population. The population was {P0} at the end of 2021. What was it at the end of 2024?", "Das Diagramm zeigt die jährlichen prozentualen Änderungen der Einwohnerzahl einer Kleinstadt. Ende 2021 waren es {P0} Einwohner. Wie viele waren es Ende 2024?"],
      [["Her yıl (1 + değişim/100) ile çarpılır: {P0} · {=1+g1/100} · {=1+g2/100} · {=1+g3/100}", "Each year multiplies by (1 + change/100): {P0} · {=1+g1/100} · {=1+g2/100} · {=1+g3/100}", "Jedes Jahr wird mit (1 + Änderung/100) multipliziert: {P0} · {=1+g1/100} · {=1+g2/100} · {=1+g3/100}"], ["= {y}; yüzdelerin toplamı (%{=g1+g2+g3}) kullanılamaz.", "= {y}; the sum of the percents ({=g1+g2+g3}%) cannot be used.", "= {y}; die Summe der Prozente ({=g1+g2+g3} %) darf man nicht verwenden."]],
      { figure: (u, f) => { const s = f.svg(320, 236), y0 = 136, X = [110, 185, 260], k = 1.9; s.add(f.line(60, y0, 305, y0, "ln"), et(f, 52, y0 + 4, "0", { size: 11, a: "end" }), et(f, 64, 20, dil(f, "yıllık değişim (%)", "yearly change (%)", "jährl. Änderung (%)"), { size: 11, cls: "mut", a: "start" }), f.line(60, 26, 60, 220, "ln")); [u.g1, u.g2, u.g3].forEach((g, i) => { const h = g * k; s.add(f.rect(X[i] - 24, g > 0 ? y0 - h : y0, 48, Math.abs(h), "liq"), f.rect(X[i] - 24, g > 0 ? y0 - h : y0, 48, Math.abs(h), "ln"), et(f, X[i], g > 0 ? y0 - h - 7 : y0 - h + 16, yz(f, g), { size: 12, halo: true }), et(f, X[i], g > 0 ? y0 + 16 : y0 - 8, String(2022 + i), { size: 12, cls: "b" })); }); return s; } }),
    // 4: adetli yığılmış sütunda pay değişimi
    K({ t1: ar(2, 5), t2: ar(2, 5), k1: ar(3, 7), k2: ar(5, 10), T1: "20 * t1", T2: "20 * t2", c1: "t1 * k1", c2: "t2 * k2", a1: "floor((T1 - c1) * 0.55)", b1: "T1 - c1 - a1", a2: "floor((T2 - c2) * 0.45)", b2: "T2 - c2 - a2" }, "100 * c2 / T2 - 100 * c1 / T1", ["c2 - c1", "round(100 * (c2 - c1) / c1)", "100 * c2 / T2", "round(100 * (T2 - T1) / T1)"], ["k2 > k1", "T1 != T2", "c2 > c1"],
      ["Grafikte bir spor salonunun üyelerinin yaş gruplarına göre sayıları (yüz kişi) iki yıl için verilmiştir. 40 yaş üstü üyelerin bütün üyeler içindeki payı kaç yüzde puan artmıştır?", "The graph gives the numbers (hundreds) of a gym's members by age group for two years. By how many percentage points did the share of members over 40 among all members rise?", "Das Diagramm zeigt für zwei Jahre die Mitglieder (Hundert) eines Fitnessstudios nach Altersgruppen. Um wie viele Prozentpunkte stieg der Anteil der über 40-Jährigen an allen Mitgliedern?"],
      [["2023: {c1} / {T1} = %{=100*c1/T1}; 2024: {c2} / {T2} = %{=100*c2/T2}", "2023: {c1} / {T1} = {=100*c1/T1}%; 2024: {c2} / {T2} = {=100*c2/T2}%", "2023: {c1} / {T1} = {=100*c1/T1} %; 2024: {c2} / {T2} = {=100*c2/T2} %"], ["{=100*c2/T2} − {=100*c1/T1} = {y} yüzde puan", "{=100*c2/T2} − {=100*c1/T1} = {y} percentage points", "{=100*c2/T2} − {=100*c1/T1} = {y} Prozentpunkte"]],
      { figure: (u, f) => yiginAdet(f, ["2023", "2024"], [[[u.a1, "liq"], [u.b1, "liq3"], [u.c1, "liq2"]], [[u.a2, "liq"], [u.b2, "liq3"], [u.c2, "liq2"]]], [["liq", dil(f, "18–25", "18–25", "18–25")], ["liq3", dil(f, "26–40", "26–40", "26–40")], ["liq2", dil(f, "40 üstü", "over 40", "über 40")]], { birim: dil(f, "üye (yüz)", "members (hund.)", "Mitgl. (Hd.)") }) }),
    // 5: genişlikleri farklı histogram (sıklık yoğunluğu)
    K({ d1: ar(2, 8), d2: ar(2, 8), d3: ar(2, 8), d4: ar(1, 4) }, "20 * d3", ["d3", "10 * d3", "20 * d3 + 20", "5 * d1 + 5 * d2"], ["d3 != d2"],
      ["Histogramda bir maratona katılanların bitirme süreleri (dakika) gösterilmiştir. Aralıkların genişlikleri farklı olduğu için dikey eksende dakika başına düşen koşucu sayısı (sıklık yoğunluğu) vardır. 190 ile 210 dakika arasında bitiren kaç koşucu vardır?", "The histogram shows the finishing times (minutes) of marathon runners. The intervals have different widths, so the vertical axis gives runners per minute (frequency density). How many runners finished between 190 and 210 minutes?", "Das Histogramm zeigt die Zielzeiten (Minuten) von Marathonläufern. Die Intervalle sind verschieden breit, deshalb zeigt die senkrechte Achse Läufer pro Minute (Häufigkeitsdichte). Wie viele Läufer kamen zwischen 190 und 210 Minuten ins Ziel?"],
      [["Sıklık = yoğunluk · aralık genişliği", "Frequency = density · interval width", "Häufigkeit = Dichte · Intervallbreite"], ["190–210 aralığı 20 dakikadır: {d3} · 20 = {y}", "The interval 190–210 is 20 minutes wide: {d3} · 20 = {y}", "Das Intervall 190–210 ist 20 Minuten breit: {d3} · 20 = {y}"]],
      { figure: (u, f) => yogun(f, [150, 170, 190, 210, 250], [u.d1, u.d2, u.d3, u.d4], { birim: dil(f, "koşucu / dk", "runners / min", "Läufer / min"), xad: dil(f, "süre (dk)", "time (min)", "Zeit (min)"), adim: 2 }) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-veri-grafik", "mat-veri", 12, 2, [
    // 1: kesik eksen
    { vars: { b: v(40, 60, 80), a: ar(1, 3), c: ar(5, 8), A: "b + 5 * a", C: "b + 5 * c" }, where: ["(1000 * C) % A == 0"],
      text: ["Grafikte iki ilçedeki bisiklet yolu uzunlukları (km) verilmiştir; dikey eksenin başlangıç değeri {b} olarak alınmıştır.", "The graph gives the lengths (km) of the cycle paths in two districts; the vertical axis starts at {b}.", "Das Diagramm zeigt die Längen (km) der Radwege in zwei Bezirken; die senkrechte Achse beginnt bei {b}."],
      figure: (u, f) => kesik(f, ["P", "R"], [u.A, u.C], { taban: u.b, ust: u.b + 45, adim: 5, birim: dil(f, "uzunluk (km)", "length (km)", "Länge (km)") }),
      parts: [M(["", "", ""], "C / A", 2, ["R'deki yol P'dekinin gerçekte kaç katıdır?", "How many times as long is R's network as P's, really?", "Wie viel Mal so lang ist das Netz in R wirklich wie das in P?"], ["{C} / {A} = {=C/A}", "{C} / {A} = {=C/A}", "{C} / {A} = {=C/A}"]),
        M(["", "", ""], "(C - b) / (A - b)", 2, ["Grafikte R çubuğu P çubuğunun kaç katı uzunlukta görünür?", "How many times as long does the R bar look compared with the P bar?", "Wie viel Mal so lang wirkt die Säule R wie die Säule P?"], ["({C} − {b}) / ({A} − {b}) = {=(C-b)/(A-b)}", "({C} − {b}) / ({A} − {b}) = {=(C-b)/(A-b)}", "({C} − {b}) / ({A} − {b}) = {=(C-b)/(A-b)}"]),
        M(["%", "%", "%"], "100 * (C - A) / A", 1, ["R'deki yol P'dekinden yüzde kaç uzundur?", "By what percent is R's network longer than P's?", "Um wie viel Prozent ist das Netz in R länger als in P?"], ["({C} − {A}) / {A} · 100 = %{=100*(C-A)/A}", "({C} − {A}) / {A} · 100 = {=100*(C-A)/A}%", "({C} − {A}) / {A} · 100 = {=100*(C-A)/A} %"])] },
    // 2: daire grafiği
    { vars: { N: v(360, 720, 180, 540), A: v(90, 120, 150), B: v(60, 80, 100), C: v(40, 50, 60), D: "360 - A - B - C" }, where: ["D >= 30", "(N * D) % 360 == 0"],
      text: ["Bir festivalde satılan {N} biletin türlere göre dağılımı daire grafiğinde gösterilmiştir.", "The pie chart shows the {N} tickets sold at a festival by type.", "Das Kreisdiagramm zeigt die {N} verkauften Karten eines Festivals nach Art."],
      figure: (u, f) => pasta(f, [{ a: u.A, ad: dil(f, "tam", "full", "voll"), yazi: u.A + "°" }, { a: u.B, ad: dil(f, "öğrenci", "student", "Schüler"), yazi: u.B + "°" }, { a: u.C, ad: dil(f, "çocuk", "child", "Kind"), yazi: u.C + "°" }, { a: u.D, ad: dil(f, "davetiye", "free pass", "Freikarte"), yazi: "?" }]),
      parts: [M(["", "", ""], "N * A / 360", 0, ["Kaç tam bilet satılmıştır?", "How many full-price tickets were sold?", "Wie viele Vollpreiskarten wurden verkauft?"], ["{N} · {A} / 360 = {=N*A/360}", "{N} · {A} / 360 = {=N*A/360}", "{N} · {A} / 360 = {=N*A/360}"]),
        M(["°", "°", "°"], "D", 0, ["Davetiye diliminin açısı kaç derecedir?", "What is the angle of the free-pass slice in degrees?", "Wie groß ist der Winkel des Freikarten-Sektors in Grad?"], ["360 − {A} − {B} − {C} = {D}", "360 − {A} − {B} − {C} = {D}", "360 − {A} − {B} − {C} = {D}"]),
        M(["%", "%", "%"], "100 * A / 360", 1, ["Tam biletler bütün biletlerin yüzde kaçıdır?", "What percent of all tickets are full-price?", "Wie viel Prozent aller Karten sind Vollpreiskarten?"], ["{A} / 360 · 100 = %{=100*A/360}", "{A} / 360 · 100 = {=100*A/360}%", "{A} / 360 · 100 = {=100*A/360} %"])] },
    // 3: yıllık değişim oranları
    { vars: { V0: v(2000, 4000, 5000), g1: v(20, 25, 50), g2: v(-20, 10, 20) }, where: ["(100 + g1) * (100 + g2) != 10000"],
      text: ["Grafikte bir derneğin bağış gelirinin her yıl bir önceki yıla göre yüzde değişimi verilmiştir. 2022'de bağış geliri {V0} TL'dir.", "The graph gives the yearly percent change of a charity's donation income compared with the year before. In 2022 the donations were {V0} lira.", "Das Diagramm zeigt die jährliche prozentuale Änderung der Spendeneinnahmen eines Vereins gegenüber dem Vorjahr. 2022 betrugen die Spenden {V0} Lira."],
      figure: (u, f) => { const s = f.svg(320, 220), y0 = 136, X = [130, 230], k = 1.6; s.add(f.line(60, y0, 300, y0, "ln"), et(f, 52, y0 + 4, "0", { size: 11, a: "end" }), et(f, 64, 20, dil(f, "yıllık değişim (%)", "yearly change (%)", "jährl. Änderung (%)"), { size: 11, cls: "mut", a: "start" }), f.line(60, 26, 60, 200, "ln")); [u.g1, u.g2].forEach((g, i) => { const h = g * k; s.add(f.rect(X[i] - 26, g > 0 ? y0 - h : y0, 52, Math.abs(h), "liq"), f.rect(X[i] - 26, g > 0 ? y0 - h : y0, 52, Math.abs(h), "ln"), et(f, X[i], g > 0 ? y0 - h - 7 : y0 - h + 16, yz(f, g), { size: 12, halo: true }), et(f, X[i], g > 0 ? y0 + 16 : y0 - 8, i ? "2024" : "2023", { size: 12, cls: "b" })); }); return s; },
      parts: [M(["TL", "lira", "Lira"], "V0 * (100 + g1) / 100", 0, ["2023'te bağış geliri kaç TL'dir?", "What were the donations in 2023, in lira?", "Wie viel Lira betrugen die Spenden 2023?"], ["{V0} · {=1+g1/100} = {=V0*(100+g1)/100}", "{V0} · {=1+g1/100} = {=V0*(100+g1)/100}", "{V0} · {=1+g1/100} = {=V0*(100+g1)/100}"]),
        M(["TL", "lira", "Lira"], "V0 * (100 + g1) * (100 + g2) / 10000", 0, ["2024'te bağış geliri kaç TL'dir?", "What were the donations in 2024, in lira?", "Wie viel Lira betrugen die Spenden 2024?"], ["{=V0*(100+g1)/100} · {=1+g2/100} = {=V0*(100+g1)*(100+g2)/10000}", "{=V0*(100+g1)/100} · {=1+g2/100} = {=V0*(100+g1)*(100+g2)/10000}", "{=V0*(100+g1)/100} · {=1+g2/100} = {=V0*(100+g1)*(100+g2)/10000}"]),
        M(["%", "%", "%"], "(100 + g1) * (100 + g2) / 100 - 100", 0, ["2022'den 2024'e toplam yüzde değişim kaçtır? (Azalma ise eksi yazınız.)", "What is the total percent change from 2022 to 2024? (Write a fall as negative.)", "Wie groß ist die gesamte prozentuale Änderung von 2022 bis 2024? (Abnahme negativ.)"], ["{=(100+g1)*(100+g2)/10000} − 1 = {=(100+g1)*(100+g2)/10000-1} → %{=(100+g1)*(100+g2)/100-100}", "{=(100+g1)*(100+g2)/10000} − 1 = {=(100+g1)*(100+g2)/10000-1} → {=(100+g1)*(100+g2)/100-100}%", "{=(100+g1)*(100+g2)/10000} − 1 = {=(100+g1)*(100+g2)/10000-1} → {=(100+g1)*(100+g2)/100-100} %"])] },
    // 4: sıklık yoğunluğu
    { vars: { d1: ar(1, 5), d2: ar(2, 8), d3: ar(2, 8), d4: ar(1, 4) }, where: ["(1000 * (20 * d3 + 40 * d4)) % (10 * d1 + 10 * d2 + 20 * d3 + 40 * d4) == 0"],
      text: ["Histogramda bir köydeki evlerin bahçe alanları (m²) gösterilmiştir. Dikey eksen metrekare başına düşen ev sayısıdır (sıklık yoğunluğu); aralıkların genişlikleri farklıdır.", "The histogram shows the garden areas (m²) of the houses in a village. The vertical axis is houses per square metre (frequency density); the intervals have different widths.", "Das Histogramm zeigt die Gartenflächen (m²) der Häuser eines Dorfes. Die senkrechte Achse zeigt Häuser pro Quadratmeter (Häufigkeitsdichte); die Intervalle sind verschieden breit."],
      figure: (u, f) => yogun(f, [0, 10, 20, 40, 80], [u.d1, u.d2, u.d3, u.d4], { birim: dil(f, "ev / m²", "houses / m²", "Häuser / m²"), xad: dil(f, "alan (m²)", "area (m²)", "Fläche (m²)"), adim: 2 }),
      parts: [M(["", "", ""], "20 * d3", 0, ["Bahçesi 20 ile 40 m² arasında olan kaç ev vardır?", "How many houses have a garden between 20 and 40 m²?", "Wie viele Häuser haben einen Garten zwischen 20 und 40 m²?"], ["{d3} · 20 = {=20*d3}", "{d3} · 20 = {=20*d3}", "{d3} · 20 = {=20*d3}"]),
        M(["", "", ""], "10 * d1 + 10 * d2 + 20 * d3 + 40 * d4", 0, ["Köyde kaç ev vardır?", "How many houses are there in the village?", "Wie viele Häuser hat das Dorf?"], ["{d1} · 10 + {d2} · 10 + {d3} · 20 + {d4} · 40 = {=10*d1+10*d2+20*d3+40*d4}", "{d1} · 10 + {d2} · 10 + {d3} · 20 + {d4} · 40 = {=10*d1+10*d2+20*d3+40*d4}", "{d1} · 10 + {d2} · 10 + {d3} · 20 + {d4} · 40 = {=10*d1+10*d2+20*d3+40*d4}"]),
        M(["%", "%", "%"], "100 * (20 * d3 + 40 * d4) / (10 * d1 + 10 * d2 + 20 * d3 + 40 * d4)", 1, ["Evlerin yüzde kaçının bahçesi 20 m² veya daha büyüktür?", "What percent of the houses have a garden of 20 m² or more?", "Wie viel Prozent der Häuser haben einen Garten von 20 m² oder mehr?"], ["({=20*d3} + {=40*d4}) / {=10*d1+10*d2+20*d3+40*d4} · 100 = {=100*(20*d3+40*d4)/(10*d1+10*d2+20*d3+40*d4)}", "({=20*d3} + {=40*d4}) / {=10*d1+10*d2+20*d3+40*d4} · 100 = {=100*(20*d3+40*d4)/(10*d1+10*d2+20*d3+40*d4)}", "({=20*d3} + {=40*d4}) / {=10*d1+10*d2+20*d3+40*d4} · 100 = {=100*(20*d3+40*d4)/(10*d1+10*d2+20*d3+40*d4)}"])] },
    // 5: yaş gruplarına göre adetli yığılmış sütun
    { vars: { a1: ar(10, 40), b1: ar(10, 40), a2: ar(10, 40), b2: ar(10, 40), T1: "a1 + b1", T2: "a2 + b2" }, where: ["(1000 * b1) % T1 == 0", "(1000 * b2) % T2 == 0", "b1 * T2 != b2 * T1"],
      text: ["Grafikte bir tiyatronun iki sezondaki seyircileri (yüz kişi) yetişkin ve öğrenci olarak gösterilmiştir.", "The graph shows a theatre's audience (hundreds) in two seasons, as adults and students.", "Das Diagramm zeigt das Publikum (Hundert) eines Theaters in zwei Spielzeiten, aufgeteilt in Erwachsene und Schüler."],
      figure: (u, f) => yiginAdet(f, [dil(f, "1. sezon", "season 1", "Spielz. 1"), dil(f, "2. sezon", "season 2", "Spielz. 2")], [[[u.a1, "liq"], [u.b1, "liq2"]], [[u.a2, "liq"], [u.b2, "liq2"]]], [["liq", dil(f, "yetişkin", "adults", "Erwachsene")], ["liq2", dil(f, "öğrenci", "students", "Schüler")]], { birim: dil(f, "seyirci (yüz)", "audience (hund.)", "Publikum (Hd.)") }),
      parts: [M(["", "", ""], "100 * T1", 0, ["1. sezonda toplam kaç seyirci vardır?", "How many people watched in season 1 in total?", "Wie viele Zuschauer gab es in Spielzeit 1 insgesamt?"], ["({a1} + {b1}) · 100 = {=100*T1}", "({a1} + {b1}) · 100 = {=100*T1}", "({a1} + {b1}) · 100 = {=100*T1}"]),
        M(["%", "%", "%"], "100 * b1 / T1", 1, ["1. sezonda seyircilerin yüzde kaçı öğrencidir?", "What percent of the audience in season 1 were students?", "Wie viel Prozent des Publikums in Spielzeit 1 waren Schüler?"], ["{b1} / {T1} · 100 = {=100*b1/T1}", "{b1} / {T1} · 100 = {=100*b1/T1}", "{b1} / {T1} · 100 = {=100*b1/T1}"]),
        M(["", "", ""], "100 * b2 / T2 - 100 * b1 / T1", 1, ["Öğrencilerin payı kaç yüzde puan değişmiştir? (Azalma ise eksi yazınız.)", "By how many percentage points did the students' share change? (Write a fall as negative.)", "Um wie viele Prozentpunkte änderte sich der Schüleranteil? (Abnahme negativ.)"], ["{=100*b2/T2} − {=100*b1/T1} = {=100*b2/T2-100*b1/T1}", "{=100*b2/T2} − {=100*b1/T1} = {=100*b2/T2-100*b1/T1}", "{=100*b2/T2} − {=100*b1/T1} = {=100*b2/T2-100*b1/T1}"])] },
  ]);
})();
