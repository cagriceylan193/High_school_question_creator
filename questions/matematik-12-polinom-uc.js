// MATEMATİK · 12. sınıf (Maarif MAT.12 Polinom Fonksiyonlar; polinom ve rasyonel eşitsizlikler): uç davranış ve dönüm
// noktaları. Dönüm noktalarından en küçük derece, baş katsayısı negatif eğride işaret, dördüncü derecede eşitsizlik, W
// biçimli eğride çözüm sayısı, katlılık ve uç davranıştan derece, doğru ile parabolün çarpımı, büyük x'te baskın terim,
// dört çözüm veren k değerleri, iki grafikten bölüm eşitsizliği, yerel uç değerleri kesirli eğride k sayısı ve tablodan
// baş katsayı; açık uçlu (#305). Kök-katsayı bağıntıları ve karmaşık kökler kullanılmaz. Metinler ve şekiller bu proje
// için özgündür. Cevapları tools/solvers-matematik-12-polinom-uc.js eğriyi sayısal olarak tarayıp tam sayıları tek tek
// deneyerek bağımsız bulur.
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
  // ---------- şekil: polinom grafiği ----------
  // fns: [{ fn, cls }]; xet: [[x, yazı]] eksen altı; yet: [[y, yazı]] y ekseni yanı; yatay: [[y, yazı]] kesik yatay doğru;
  // noktalar: [[x, y, yazı]]; aralik: [a, b] x ekseninde kalın çizgiyle gösterilen bölge
  const grafik = (f, fns, { xmin, xmax, ymin, ymax, xet = [], yet = [], yatay = [], noktalar = [], aralik, ad } = {}) => {
    const W = 320, H = 250 + (ad ? 18 : 0), s = f.svg(W, H), L = 30, R = W - 18, T = 18, B = H - 26 - (ad ? 18 : 0);
    const X = (x) => L + ((x - xmin) / (xmax - xmin)) * (R - L), Y = (y) => B - ((y - ymin) / (ymax - ymin)) * (B - T);
    const y0 = Math.min(B, Math.max(T, Y(0))), x0 = Math.min(R, Math.max(L, X(0)));
    for (let k = Math.ceil(xmin); k <= Math.floor(xmax); k++) if (k) s.add(f.line(X(k), y0 - 3, X(k), y0 + 3, "thin"));
    s.add(f.arrow(L - 6, y0, R + 10, y0, "ln", 7), f.arrow(x0, B + 6, x0, T - 10, "ln", 7), et(f, R + 8, y0 - 8, "x", { size: 11, cls: "mut" }), et(f, x0 + 8, T - 4, "y", { size: 11, cls: "mut", a: "start" }));
    if (aralik) s.add(f.line(X(aralik[0]), y0, X(aralik[1]), y0, "plot"));
    yatay.forEach(([y, t]) => s.add(f.line(L, Y(y), R, Y(y), "dash"), et(f, R, Y(y) - 5, t, { size: 11, cls: "b", a: "end", halo: true })));
    fns.forEach(({ fn, cls }) => { let p = []; const bitir = () => { if (p.length > 1) s.add(f.polyline(p, cls || "plot")); p = []; };
      for (let i = 0; i <= 200; i++) { const x = xmin + ((xmax - xmin) * i) / 200, y = fn(x); if (y >= ymin - 0.02 * (ymax - ymin) && y <= ymax + 0.02 * (ymax - ymin)) p.push([X(x), Y(y)]); else bitir(); } bitir(); });
    xet.forEach(([x, t]) => s.add(et(f, X(x), y0 + 16, t, { size: 11, halo: true })));
    yet.forEach(([y, t]) => s.add(f.line(x0 - 3, Y(y), x0 + 3, Y(y), "ln"), et(f, x0 - 6, Y(y) + 4, t, { size: 11, a: "end", halo: true })));
    noktalar.forEach(([x, y, t, yon]) => s.add(f.dot(X(x), Y(y), 3.5), ...(t ? [et(f, X(x) + (yon || 0) * 8, Y(y) + (yon ? 4 : -9), t, { size: 11, halo: true, a: yon > 0 ? "start" : yon < 0 ? "end" : "middle" })] : [])));
    if (ad) s.add(et(f, W / 2, H - 9, ad, { size: 11, cls: "mut" }));
    return s;
  };
  // y aralığını fonksiyonun [xmin, xmax] içindeki değerlerinden seç (pay ile)
  const yAralik = (fns, xmin, xmax, ek = []) => { let lo = Math.min(0, ...ek), hi = Math.max(0, ...ek); fns.forEach((fn) => { for (let i = 0; i <= 200; i++) { const y = fn(xmin + ((xmax - xmin) * i) / 200); lo = Math.min(lo, y); hi = Math.max(hi, y); } }); const p = (hi - lo) * 0.1 || 1; return { ymin: lo - p, ymax: hi + p }; };
  const P3 = (a, r1, r2, r3) => (x) => a * (x - r1) * (x - r2) * (x - r3);
  // sıkıştırma: büyük değerleri k · asinh(y / k) ile küçültür; köklerde eğim ve işaret korunur
  const sikistir = (fn0, xmin, xmax) => { let m = 0; for (let i = 0; i <= 200; i++) m = Math.max(m, Math.abs(fn0(xmin + ((xmax - xmin) * i) / 200))); const k = m / 12 || 1; return (x) => k * Math.asinh(fn0(x) / k); };
  const ciz = (f, fn0, xmin, xmax, o = {}) => { const fn = o.sik ? sikistir(fn0, xmin, xmax) : fn0; return grafik(f, [{ fn }], { xmin, xmax, ...yAralik([fn], xmin, xmax, o.ek || []), ...o }); };
  const kokEt = (f, l) => l.map((r) => [r, f.n(r)]);
  // W biçimli dördüncü derece: P(x) = ½(x² − 4)² + t·x + c; yerel uç değerleri sayısal bulunur (sırayla en küçük, en büyük, en küçük)
  const kritik = (fn, lo, hi) => { const out = []; let dp = null; for (let i = 0; i <= 4000; i++) { const x = lo + ((hi - lo) * i) / 4000, d = fn(x + 1e-5) - fn(x - 1e-5); if (dp !== null && Math.sign(d) !== Math.sign(dp) && d !== 0) out.push(x); dp = d; } return out; };
  const Q4 = (t, c) => (x) => 0.5 * (x + 2) * (x + 2) * (x - 2) * (x - 2) + t * x + c;
  const uc4 = (t, c) => kritik(Q4(t, c), -4, 4).map(Q4(t, c));

  // ---------- 1) kolay ----------
  kalip("mat-12-polinom-uc-kolay", "mat-polinom", 12, 1, [
    // 1: dönüm noktalarından en küçük derece
    K({ t: v(1, 2, 3, 4, 5) }, "t + 1", ["t", "t + 2", "t + 3"], [],
      ["Grafikte bir polinom fonksiyonunun grafiği verilmiştir. Eğrinin artmaktan azalmaya ya da azalmaktan artmaya geçtiği noktalar işaretlidir. Bu polinomun derecesi en az kaçtır?", "The graph shows a polynomial function. The points where the curve turns from rising to falling or from falling to rising are marked. What is the smallest possible degree of this polynomial?", "Das Schaubild zeigt eine Polynomfunktion. Die Punkte, an denen die Kurve vom Steigen ins Fallen oder umgekehrt wechselt, sind markiert. Welchen Grad hat das Polynom mindestens?"],
      [["n. dereceden bir polinomun grafiğinde en çok n − 1 dönüm noktası olur.", "The graph of a polynomial of degree n has at most n − 1 turning points.", "Das Schaubild eines Polynoms vom Grad n hat höchstens n − 1 Wendestellen der Richtung."], ["{t} dönüm noktası için derece en az {t} + 1 = {y}", "{t} turning points need degree at least {t} + 1 = {y}", "{t} Umkehrpunkte erfordern mindestens Grad {t} + 1 = {y}"]],
      { figure: (u, f) => { const r = [-3.4, -2, -0.6, 0.8, 2.2, 3.6].slice(0, u.t + 1), fn = (x) => r.reduce((p, q) => p * (x - q), 1) * (u.t % 2 ? 1 : -1); const kr = kritik(fn, -4.2, 4.4); const sc = sikistir(fn, -4.2, 4.4); return grafik(f, [{ fn: sc }], { xmin: -4.2, xmax: 4.4, ...yAralik([sc], -4.2, 4.4), noktalar: kr.map((x) => [x, sc(x)]) }); } }),
    // 2: baş katsayısı negatif kübik: P(x) > 0 olan en büyük tam sayı
    K({ r1: ar(-4, -1), g1: ar(2, 3), g2: ar(2, 4), r2: "r1 + g1", r3: "r2 + g2" }, "r3 - 1", ["r3", "r3 + 1", "r3 - 2", "r3 - r1 + 1"], ["r3 >= 3", "r2 != 0", "r1 != 0"],
      ["Grafikte P(x) = −(x − {r1})(x − {r2})(x − {r3}) polinomunun grafiği verilmiştir. P(x) > 0 eşitsizliğini sağlayan en büyük tam sayı kaçtır?", "The graph shows P(x) = −(x − {r1})(x − {r2})(x − {r3}). What is the largest integer that satisfies P(x) > 0?", "Das Schaubild zeigt P(x) = −(x − {r1})(x − {r2})(x − {r3}). Welche ist die größte ganze Zahl mit P(x) > 0?"],
      [["Baş katsayı negatif: x büyüdükçe P(x) negatif olur.", "The leading coefficient is negative: P(x) becomes negative for large x.", "Der Leitkoeffizient ist negativ: Für große x wird P(x) negativ."], ["P(x) > 0: x < {r1} ya da {r2} < x < {r3}; en büyük tam sayı {y}", "P(x) > 0: x < {r1} or {r2} < x < {r3}; the largest integer is {y}", "P(x) > 0: x < {r1} oder {r2} < x < {r3}; größte ganze Zahl {y}"]],
      { figure: (u, f) => ciz(f, P3(-1, u.r1, u.r2, u.r3), u.r1 - 1, u.r3 + 1, { sik: 1, xet: kokEt(f, [u.r1, u.r2, u.r3]) }) }),
    // 3: baş katsayısı negatif dördüncü derece: P(x) ≥ 0 olan tam sayılar
    K({ r1: ar(-5, -3), g1: ar(1, 3), g2: ar(2, 3), g3: ar(1, 3), r2: "r1 + g1", r3: "r2 + g2", r4: "r3 + g3" }, "(r2 - r1 + 1) + (r4 - r3 + 1)", ["(r2 - r1 - 1) + (r4 - r3 - 1)", "r4 - r1 + 1", "r3 - r2 - 1", "(r2 - r1 + 1) + (r4 - r3 + 1) + 2"], ["r2 != 0", "r3 != 0", "r1 != 0", "r4 != 0"],
      ["Grafikte baş katsayısı negatif olan dördüncü dereceden P(x) polinomunun grafiği verilmiştir. P(x) ≥ 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The graph shows a quartic P(x) with negative leading coefficient. How many integers satisfy P(x) ≥ 0?", "Das Schaubild zeigt ein Polynom vierten Grades P(x) mit negativem Leitkoeffizienten. Wie viele ganze Zahlen erfüllen P(x) ≥ 0?"],
      [["Çift derece ve negatif baş katsayı: iki uç da aşağı gider, çözüm kümesi sınırlıdır.", "Even degree and negative leading coefficient: both ends go down, so the solution set is bounded.", "Gerader Grad und negativer Leitkoeffizient: Beide Enden fallen, die Lösungsmenge ist beschränkt."], ["[{r1}, {r2}] ve [{r3}, {r4}]: {=r2-r1+1} + {=r4-r3+1} = {y}", "[{r1}, {r2}] and [{r3}, {r4}]: {=r2-r1+1} + {=r4-r3+1} = {y}", "[{r1}, {r2}] und [{r3}, {r4}]: {=r2-r1+1} + {=r4-r3+1} = {y}"]],
      { figure: (u, f) => ciz(f, (x) => -(x - u.r1) * (x - u.r2) * (x - u.r3) * (x - u.r4), u.r1 - 0.8, u.r4 + 0.8, { sik: 1, xet: kokEt(f, [u.r1, u.r2, u.r3, u.r4]) }) }),
    // 4: W biçimli eğride P(x) = k çözüm sayısı
    K({ t: v(-2, -1, 1, 2), c: ar(-3, 3), b: v(2, 4), j: ar(2, 6) }, "b", ["if(b == 4, 2, 4)", "3", "1"], [],
      ["Grafikte dördüncü dereceden P(x) = ½(x² − 4)² + {t}x + {c} polinomunun grafiği ile y = k doğrusu verilmiştir. P(x) = k denkleminin kaç farklı reel kökü vardır?", "The graph shows the quartic P(x) = ½(x² − 4)² + {t}x + {c} and the line y = k. How many different real roots does P(x) = k have?", "Das Schaubild zeigt P(x) = ½(x² − 4)² + {t}x + {c} und die Gerade y = k. Wie viele verschiedene reelle Lösungen hat P(x) = k?"],
      [["Doğrunun eğriyi kestiği noktalar sayılır.", "Count where the line meets the curve.", "Schnittpunkte der Geraden mit der Kurve zählen."], ["Çözüm sayısı: {y}", "Number of solutions: {y}", "Anzahl der Lösungen: {y}"]],
      { figure: (u, f) => { const fn = Q4(u.t, u.c), e = uc4(u.t, u.c), M = e[1], alt = Math.max(e[0], e[2]), k = u.b === 4 ? (alt + M) / 2 : M + u.j; return grafik(f, [{ fn }], { xmin: -3.4, xmax: 3.4, ...yAralik([fn], -3.4, 3.4, [k]), yatay: [[k, "y = k"]] }); } }),
    // 5: katlılık ve uç davranıştan derece
    K({ k: v(2, 4, 6), c: v(1, 2) }, "k + c", ["k", "k + c + 1", "2 * k"], [],
      ["P(x) = (x − 1)ᵐ · (x + 2)^{k} polinomunun grafiği x = 1 noktasında şekildeki gibi davranmaktadır. m pozitif tam sayı olduğuna göre P(x)'in derecesi en az kaçtır?", "The graph of P(x) = (x − 1)ᵐ · (x + 2)^{k} behaves at x = 1 as shown. If m is a positive integer, what is the smallest possible degree of P(x)?", "Das Schaubild von P(x) = (x − 1)ᵐ · (x + 2)^{k} verhält sich bei x = 1 wie gezeigt. Welchen Grad hat P(x) mindestens, wenn m eine positive ganze Zahl ist?"],
      [["x = 1'de eğri ekseni {if:c == 1|kesiyor: m tek, en az 1|kesmeden dönüyor: m çift, en az 2}.", "At x = 1 the curve {if:c == 1|crosses the axis: m is odd, at least 1|turns back without crossing: m is even, at least 2}.", "Bei x = 1 {if:c == 1|schneidet die Kurve die Achse: m ungerade, mindestens 1|kehrt die Kurve ohne Schnitt um: m gerade, mindestens 2}."], "Derece: m + {k} = {c} + {k} = {y}"],
      { figure: (u, f) => { const fn = (x) => Math.pow(x - 1, u.c) * Math.pow(x + 2, 2) * 0.4; return ciz(f, fn, -0.2, 2.2, { sik: 1, xet: [[1, "1"]] }); } }),
  ]);
  // dördüncü derece W eğrisi: yerel en küçükler m1 (x = −2) ve m2 (x = 2), yerel en büyük M (x = 0); P(x) = α x⁴ + β x³ + γ x² + δ
  // x = ±2 ve 0 kritik: P'(x) = 4αx(x² − 4) + 3βx² ... yerine iki ayrı kollu eğri: x ≤ 0 için m1 ve M, x ≥ 0 için M ve m2 ile
  // birleşen dördüncü derece parçalar (kritik noktalar tam bu değerlerde)
  const egri4 = (m1, M, m2) => (x) => { const h = x <= 0 ? M - m1 : M - m2; const u = x / 2; return M - h * (2 * u * u - u * u * u * u); };

  // ---------- 2) orta ----------
  kalip("mat-12-polinom-uc-orta", "mat-polinom", 12, 2, [
    // 1: doğru ile parabolün çarpımı negatif
    K({ p: ar(-4, -1), g1: ar(2, 3), g2: ar(2, 4), q1: "p + g1", q2: "q1 + g2", l: ar(1, 3), rr: ar(1, 3), L: "p - l", R: "q2 + rr" }, "(p - L) + (q2 - q1 - 1)", ["(q1 - p - 1) + (R - q2)", "(p - L) + (q2 - q1 + 1)", "R - L + 1", "q2 - q1 - 1"], ["q1 != 0"],
      ["Şekilde f(x) = x − ({p}) doğrusu ile g(x) = (x − {q1})(x − {q2}) parabolü verilmiştir. {L} ≤ x ≤ {R} aralığında f(x) · g(x) < 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The figure shows the line f(x) = x − ({p}) and the parabola g(x) = (x − {q1})(x − {q2}). How many integers x with {L} ≤ x ≤ {R} satisfy f(x) · g(x) < 0?", "Die Abbildung zeigt die Gerade f(x) = x − ({p}) und die Parabel g(x) = (x − {q1})(x − {q2}). Wie viele ganze Zahlen x mit {L} ≤ x ≤ {R} erfüllen f(x) · g(x) < 0?"],
      [["Çarpım, grafiklerden biri x ekseninin üstünde, diğeri altındayken negatiftir.", "The product is negative where one graph is above the x-axis and the other below.", "Das Produkt ist negativ, wo ein Graph über und der andere unter der x-Achse liegt."], ["x < {p} ya da {q1} < x < {q2}: {=p-L} + {=q2-q1-1} = {y}", "x < {p} or {q1} < x < {q2}: {=p-L} + {=q2-q1-1} = {y}", "x < {p} oder {q1} < x < {q2}: {=p-L} + {=q2-q1-1} = {y}"]],
      { figure: (u, f) => { const a = (x) => x - u.p, b = (x) => ((x - u.q1) * (x - u.q2)) / 2, lo = u.L - 0.4, hi = u.R + 0.4; return grafik(f, [{ fn: a, cls: "dash" }, { fn: b }], { xmin: lo, xmax: hi, ...yAralik([a, b], lo, hi), xet: kokEt(f, [u.p, u.q1, u.q2]), ad: dil(f, "kesik: f, düz: g", "dashed: f, solid: g", "gestrichelt: f, durchgezogen: g") }); } }),
    // 2: büyük x'te baskın terim
    K({ A: ar(10, 40), B: ar(1, 90) }, "A + 1", ["A", "A + 2", "B + 1", "A - 1"], ["B < (A + 1) * (A + 1)"],
      ["P(x) = 2x³ − {A}x² ve Q(x) = x³ + {B} polinomlarının grafikleri şekilde verilmiştir. x büyüdükçe baş terimler belirleyici olur. P(x) > Q(x) eşitsizliğini sağlayan en küçük pozitif tam sayı kaçtır?", "The graphs of P(x) = 2x³ − {A}x² and Q(x) = x³ + {B} are shown. For large x the leading terms decide. What is the smallest positive integer that satisfies P(x) > Q(x)?", "Die Schaubilder von P(x) = 2x³ − {A}x² und Q(x) = x³ + {B} sind gezeigt. Für große x entscheiden die Leitterme. Welche ist die kleinste positive ganze Zahl mit P(x) > Q(x)?"],
      [["P(x) − Q(x) = x³ − {A}x² − {B} = x²(x − {A}) − {B}", "P(x) − Q(x) = x³ − {A}x² − {B} = x²(x − {A}) − {B}", "P(x) − Q(x) = x³ − {A}x² − {B} = x²(x − {A}) − {B}"], ["x ≤ {A} için negatif; x = {=A+1} için {=(A+1)*(A+1)} − {B} > 0: {y}", "Negative for x ≤ {A}; for x = {=A+1}: {=(A+1)*(A+1)} − {B} > 0: {y}", "Negativ für x ≤ {A}; bei x = {=A+1}: {=(A+1)*(A+1)} − {B} > 0: {y}"]],
      { figure: (u, f) => { const P = (x) => 2 * x ** 3 - u.A * x * x, Q = (x) => x ** 3 + u.B, hi = u.A * 1.35; return grafik(f, [{ fn: Q, cls: "dash" }, { fn: P }], { xmin: -0.05 * hi, xmax: hi, ...yAralik([P, Q], 0, hi), ad: dil(f, "kesik: Q, düz: P", "dashed: Q, solid: P", "gestrichelt: Q, durchgezogen: P") }); } }),
    // 3: dört çözüm için k'nin tam sayı değerleri (uç değerler işaretli)
    K({ m1: ar(-6, -1), d1: ar(0, 3), M: ar(4, 9) }, "M - (m1 + d1) - 1", ["M - m1 - 1", "M - (m1 + d1)", "M - (m1 + d1) + 1", "M + m1 + d1"], ["M - (m1 + d1) - 1 > 0"],
      ["Grafikte dördüncü dereceden bir P(x) polinomunun grafiği verilmiştir; iki yerel en küçük değeri {m1} ve {=m1+d1}, yerel en büyük değeri {M} olarak işaretlidir. P(x) = k denkleminin dört farklı reel kökünün olması için k'nin alabileceği kaç tam sayı değeri vardır?", "The graph shows a quartic P(x); its two local minimum values are marked as {m1} and {=m1+d1}, its local maximum as {M}. For how many integers k does P(x) = k have four different real roots?", "Das Schaubild zeigt ein Polynom vierten Grades P(x); die lokalen Minima {m1} und {=m1+d1} und das lokale Maximum {M} sind markiert. Für wie viele ganze Zahlen k hat P(x) = k vier verschiedene reelle Lösungen?"],
      [["Dört kesişim için doğru iki çukurun da üstünde, tepenin altında olmalı: {=m1+d1} < k < {M}", "For four intersections the line must be above both dips and below the peak: {=m1+d1} < k < {M}", "Für vier Schnittpunkte muss die Gerade über beiden Tälern und unter dem Gipfel liegen: {=m1+d1} < k < {M}"], ["k = {=m1+d1+1}, …, {=M-1}: {y} değer", "k = {=m1+d1+1}, …, {=M-1}: {y} values", "k = {=m1+d1+1}, …, {=M-1}: {y} Werte"]],
      { figure: (u, f) => { const m2 = u.m1 + u.d1, g = egri4(u.m1, u.M, m2); return grafik(f, [{ fn: g }], { xmin: -3.2, xmax: 3.2, ...yAralik([g], -3.2, 3.2), yatay: [[u.M, f.n(u.M)], [u.m1, f.n(u.m1)], ...(u.d1 ? [[m2, f.n(m2)]] : [])] }); } }),
    // 4: x ekseninde kesme ve değmeden en küçük derece, uç davranış
    K({ c1: v(1, 2), c2: v(1, 2) }, "c1 + c2 + 1", ["c1 + c2", "c1 + c2 + 2", "3"], ["c1 + c2 != 2"],
      ["Grafikte P(x) = (x + 2)ᵃ · (x − 1)ᵇ · (3 − x) polinomunun grafiği verilmiştir; a ve b pozitif tam sayılardır. Grafiğin x eksenini kestiği ya da eksene değdiği noktalara bakarak P(x)'in derecesinin en az kaç olduğunu bulunuz.", "The graph shows P(x) = (x + 2)ᵃ · (x − 1)ᵇ · (3 − x), where a and b are positive integers. From where the graph crosses or touches the x-axis, find the smallest possible degree of P(x).", "Das Schaubild zeigt P(x) = (x + 2)ᵃ · (x − 1)ᵇ · (3 − x) mit positiven ganzen Zahlen a und b. Bestimme aus den Schnitt- und Berührpunkten mit der x-Achse den kleinsten möglichen Grad von P(x)."],
      [["Kesen kökün katı tek (en az 1), değen kökün katı çift (en az 2) olur.", "A crossing root has odd multiplicity (at least 1), a touching root even multiplicity (at least 2).", "Eine Schnittnullstelle hat ungerade (mindestens 1), eine Berührnullstelle gerade Vielfachheit (mindestens 2)."], "a + b + 1 = {c1} + {c2} + 1 = {y}"],
      { figure: (u, f) => { const fn = (x) => Math.pow(x + 2, u.c1) * Math.pow(x - 1, u.c2) * (3 - x); return ciz(f, fn, -2.8, 3.6, { sik: 1, xet: [[-2, "−2"], [1, "1"], [3, "3"]] }); } }),
    // 5: tablodan baş katsayı
    K({ a: v(2, 3, 4, 5), b: ar(-40, 40, 10), c: ar(-900, 900, 100) }, "a", ["a + 1", "abs(b)", "a * 10", "a - 1"], ["b != 0", "abs(b) != a"],
      ["Tabloda üçüncü dereceden P(x) = ax³ + bx² + c polinomunun büyük x değerlerindeki değerleri verilmiştir; a, b ve c tam sayılardır. x büyüdükçe P(x) / x³ oranı a sayısına yaklaşır. a kaçtır?", "The table gives the values of the cubic P(x) = ax³ + bx² + c for large x; a, b and c are integers. As x grows, P(x) / x³ gets close to a. What is a?", "Die Tabelle zeigt die Werte des Polynoms P(x) = ax³ + bx² + c für große x; a, b und c sind ganze Zahlen. Für wachsendes x nähert sich P(x) / x³ der Zahl a. Wie groß ist a?"],
      [["P(1000) / 1000³ = {=a+b/1000+c/1000000000:4}", "P(1000) / 1000³ = {=a+b/1000+c/1000000000:4}", "P(1000) / 1000³ = {=a+b/1000+c/1000000000:4}"], ["Bu değer {y} sayısına çok yakındır ve a tam sayıdır: a = {y}", "This is very close to {y} and a is an integer: a = {y}", "Das liegt sehr nahe an {y}, und a ist ganzzahlig: a = {y}"]],
      { figure: (u, f) => tablo(f, [["x", "P(x)"], ["10", f.n(u.a * 1000 + u.b * 100 + u.c)], ["100", f.n(u.a * 1e6 + u.b * 1e4 + u.c)], ["1000", f.n(u.a * 1e9 + u.b * 1e6 + u.c)]], { ilk: 70, en: 160 }) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-polinom-uc-zor", "mat-polinom", 12, 3, [
    // 1: x⁴ − A x³ ile B x² karşılaştırması
    K({ A: ar(3, 12), k: ar(1, 4), B: "k * (A + k)" }, "A + k + 1", ["A + k", "A + 1", "A + 2 * k", "k + 1"], [],
      ["P(x) = x⁴ − {A}x³ ve Q(x) = {B}x² polinomları veriliyor. Şekilde iki grafik çizilmiştir. P(x) > Q(x) eşitsizliğini sağlayan en küçük pozitif tam sayı kaçtır?", "The polynomials P(x) = x⁴ − {A}x³ and Q(x) = {B}x² are given, and both graphs are drawn. What is the smallest positive integer that satisfies P(x) > Q(x)?", "Gegeben sind P(x) = x⁴ − {A}x³ und Q(x) = {B}x²; beide Schaubilder sind gezeichnet. Welche ist die kleinste positive ganze Zahl mit P(x) > Q(x)?"],
      [["P(x) − Q(x) = x²(x² − {A}x − {B}) = x²(x − {=A+k})(x + {k})", "P(x) − Q(x) = x²(x² − {A}x − {B}) = x²(x − {=A+k})(x + {k})", "P(x) − Q(x) = x²(x² − {A}x − {B}) = x²(x − {=A+k})(x + {k})"], ["x > 0 için pozitif olması x > {=A+k} demektir: {y}", "For x > 0 it is positive exactly when x > {=A+k}: {y}", "Für x > 0 positiv genau für x > {=A+k}: {y}"]],
      { figure: (u, f) => { const P = (x) => x ** 4 - u.A * x ** 3, Q = (x) => u.B * x * x, hi = (u.A + u.k) * 1.2; return grafik(f, [{ fn: Q, cls: "dash" }, { fn: P }], { xmin: -0.1 * hi, xmax: hi, ...yAralik([P, Q], 0, hi), ad: dil(f, "kesik: Q, düz: P", "dashed: Q, solid: P", "gestrichelt: Q, durchgezogen: P") }); } }),
    // 2: M biçimli eğride dört çözüm
    K({ M1: ar(4, 9), d1: ar(0, 3), m: ar(-5, 1) }, "(M1 - d1) - m - 1", ["M1 - m - 1", "(M1 - d1) - m", "(M1 - d1) - m + 1", "M1 - d1 + m"], ["(M1 - d1) - m - 1 > 0"],
      ["Grafikte baş katsayısı negatif olan dördüncü dereceden bir P(x) polinomunun grafiği verilmiştir; yerel en büyük değerleri {M1} ve {=M1-d1}, yerel en küçük değeri {m} olarak işaretlidir. P(x) = k denkleminin dört farklı reel kökünün olması için k'nin alabileceği kaç tam sayı değeri vardır?", "The graph shows a quartic P(x) with negative leading coefficient; its local maximum values are marked as {M1} and {=M1-d1}, its local minimum as {m}. For how many integers k does P(x) = k have four different real roots?", "Das Schaubild zeigt ein Polynom vierten Grades P(x) mit negativem Leitkoeffizienten; die lokalen Maxima {M1} und {=M1-d1} und das lokale Minimum {m} sind markiert. Für wie viele ganze Zahlen k hat P(x) = k vier verschiedene reelle Lösungen?"],
      [["Uçlar aşağı gider; dört kesişim için {m} < k < {=M1-d1} olmalı.", "Both ends go down; four intersections need {m} < k < {=M1-d1}.", "Beide Enden fallen; vier Schnittpunkte erfordern {m} < k < {=M1-d1}."], ["k = {=m+1}, …, {=M1-d1-1}: {y} değer", "k = {=m+1}, …, {=M1-d1-1}: {y} values", "k = {=m+1}, …, {=M1-d1-1}: {y} Werte"]],
      { figure: (u, f) => { const g0 = egri4(-u.M1, -u.m, -(u.M1 - u.d1)), g = (x) => -g0(x); return grafik(f, [{ fn: g }], { xmin: -3.2, xmax: 3.2, ...yAralik([g], -3.2, 3.2), yatay: [[u.M1, f.n(u.M1)], [u.m, f.n(u.m)], ...(u.d1 ? [[u.M1 - u.d1, f.n(u.M1 - u.d1)]] : [])] }); } }),
    // 3: iki grafikten bölüm eşitsizliği
    K({ p: ar(-4, -1), g1: ar(2, 3), g2: ar(2, 4), q1: "p + g1", q2: "q1 + g2", rr: ar(1, 3), l: ar(1, 2), L: "p - l", R: "q2 + rr" }, "(q1 - p) + (R - q2)", ["(q1 - p + 1) + (R - q2 + 1)", "(q1 - p) + (R - q2 + 1)", "q2 - q1 - 1", "R - L - 1"], ["q1 != 0"],
      ["Şekilde f(x) = x − ({p}) doğrusu ile g(x) = (x − {q1})(x − {q2}) parabolü verilmiştir. {L} ≤ x ≤ {R} aralığında f(x) / g(x) ≥ 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "The figure shows the line f(x) = x − ({p}) and the parabola g(x) = (x − {q1})(x − {q2}). How many integers x with {L} ≤ x ≤ {R} satisfy f(x) / g(x) ≥ 0?", "Die Abbildung zeigt die Gerade f(x) = x − ({p}) und die Parabel g(x) = (x − {q1})(x − {q2}). Wie viele ganze Zahlen x mit {L} ≤ x ≤ {R} erfüllen f(x) / g(x) ≥ 0?"],
      [["g(x) = 0 olan {q1} ve {q2} çözüm olamaz; f(x) = 0 olan {p} çözümdür.", "{q1} and {q2}, where g(x) = 0, cannot be solutions; {p}, where f(x) = 0, is one.", "{q1} und {q2} mit g(x) = 0 sind keine Lösungen; {p} mit f(x) = 0 ist eine."], ["{p} ≤ x < {q1} ya da x > {q2}: {=q1-p} + {=R-q2} = {y}", "{p} ≤ x < {q1} or x > {q2}: {=q1-p} + {=R-q2} = {y}", "{p} ≤ x < {q1} oder x > {q2}: {=q1-p} + {=R-q2} = {y}"]],
      { figure: (u, f) => { const a = (x) => x - u.p, b = (x) => ((x - u.q1) * (x - u.q2)) / 2, lo = u.L - 0.4, hi = u.R + 0.4; return grafik(f, [{ fn: a, cls: "dash" }, { fn: b }], { xmin: lo, xmax: hi, ...yAralik([a, b], lo, hi), xet: kokEt(f, [u.p, u.q1, u.q2]), ad: dil(f, "kesik: f, düz: g", "dashed: f, solid: g", "gestrichelt: f, durchgezogen: g") }); } }),
    // 4: uç değerleri kesirli olan kübikte k sayısı
    K({ p: v(2, 3, 5, 6, 7), c3: "3 * p" }, "2 * floor(2 * p * sqrt(p)) + 1", ["2 * floor(2 * p * sqrt(p))", "2 * floor(2 * p * sqrt(p)) + 3", "4 * p + 1"], [],
      ["Grafikte P(x) = x³ − {c3}x polinomunun grafiği verilmiştir. Yerel en büyük ve en küçük noktalar x = ±√{p} apsislidir. P(x) = k denkleminin üç farklı reel kökünün olması için k'nin alabileceği kaç tam sayı değeri vardır?", "The graph shows P(x) = x³ − {c3}x. The local maximum and minimum are at x = ±√{p}. For how many integers k does P(x) = k have three different real roots?", "Das Schaubild zeigt P(x) = x³ − {c3}x. Hoch- und Tiefpunkt liegen bei x = ±√{p}. Für wie viele ganze Zahlen k hat P(x) = k drei verschiedene reelle Lösungen?"],
      [["P(−√{p}) = −{p}√{p} + {c3}√{p} = 2 · {p}√{p} ≈ {=2*p*sqrt(p):2}", "P(−√{p}) = −{p}√{p} + {c3}√{p} = 2 · {p}√{p} ≈ {=2*p*sqrt(p):2}", "P(−√{p}) = −{p}√{p} + {c3}√{p} = 2 · {p}√{p} ≈ {=2*p*sqrt(p):2}"], ["−{=2*p*sqrt(p):2} < k < {=2*p*sqrt(p):2}: k = −{=floor(2*p*sqrt(p))}, …, {=floor(2*p*sqrt(p))}; {y} değer", "−{=2*p*sqrt(p):2} < k < {=2*p*sqrt(p):2}: k = −{=floor(2*p*sqrt(p))}, …, {=floor(2*p*sqrt(p))}; {y} values", "−{=2*p*sqrt(p):2} < k < {=2*p*sqrt(p):2}: k = −{=floor(2*p*sqrt(p))}, …, {=floor(2*p*sqrt(p))}; {y} Werte"]],
      { figure: (u, f) => { const s = Math.sqrt(u.p), fn = (x) => x ** 3 - u.c3 * x; return ciz(f, fn, -2.2 * s, 2.2 * s, { noktalar: [[-s, fn(-s)], [s, fn(s)]], xet: [[-s, "−√" + u.p], [s, "√" + u.p]] }); } }),
    // 5: tablodan baş katsayı ve ikinci katsayı
    K({ a: v(2, 3, 4), b: ar(-9, 9), c: ar(-500, 500, 100) }, "b", ["a", "a + b", "abs(b) + 10", "b + a * 10"], ["b > 0", "b != a"],
      ["Tabloda P(x) = ax³ + bx² + c polinomunun büyük x değerlerindeki değerleri verilmiştir; a, b ve c tam sayılardır. (P(x) − ax³) / x² oranı x büyüdükçe b sayısına yaklaşır. b kaçtır?", "The table gives the values of P(x) = ax³ + bx² + c for large x; a, b and c are integers. As x grows, (P(x) − ax³) / x² gets close to b. What is b?", "Die Tabelle zeigt die Werte von P(x) = ax³ + bx² + c für große x; a, b und c sind ganze Zahlen. Für wachsendes x nähert sich (P(x) − ax³) / x² der Zahl b. Wie groß ist b?"],
      [["P(1000) / 1000³ ≈ {=a+b/1000:3}: a = {a}", "P(1000) / 1000³ ≈ {=a+b/1000:3}: a = {a}", "P(1000) / 1000³ ≈ {=a+b/1000:3}: a = {a}"], ["(P(1000) − {a} · 1000³) / 1000² = {=b+c/1000000:4} ≈ {y}", "(P(1000) − {a} · 1000³) / 1000² = {=b+c/1000000:4} ≈ {y}", "(P(1000) − {a} · 1000³) / 1000² = {=b+c/1000000:4} ≈ {y}"]],
      { figure: (u, f) => tablo(f, [["x", "P(x)"], ["100", f.n(u.a * 1e6 + u.b * 1e4 + u.c)], ["1000", f.n(u.a * 1e9 + u.b * 1e6 + u.c)]], { ilk: 70, en: 170 }) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-polinom-uc", "mat-polinom", 12, 2, [
    // 1: baş katsayısı negatif kübik
    { vars: { r1: ar(-4, -2), g1: ar(2, 3), g2: ar(2, 3), r2: "r1 + g1", r3: "r2 + g2" }, where: ["r2 != 0", "r3 > 1"],
      text: ["Grafikte P(x) = −(x − {r1})(x − {r2})(x − {r3}) polinomunun grafiği verilmiştir.", "The graph shows P(x) = −(x − {r1})(x − {r2})(x − {r3}).", "Das Schaubild zeigt P(x) = −(x − {r1})(x − {r2})(x − {r3})."],
      figure: (u, f) => ciz(f, P3(-1, u.r1, u.r2, u.r3), u.r1 - 1, u.r3 + 1, { sik: 1, xet: kokEt(f, [u.r1, u.r2, u.r3]) }),
      parts: [M(["", "", ""], "r1 * r2 * r3", 0, ["P(0) kaçtır?", "What is P(0)?", "Wie groß ist P(0)?"], ["−(−{r1})(−{r2})(−{r3}) = {=r1*r2*r3}", "−(−{r1})(−{r2})(−{r3}) = {=r1*r2*r3}", "−(−{r1})(−{r2})(−{r3}) = {=r1*r2*r3}"]),
        M(["", "", ""], "r3 - 1", 0, ["P(x) > 0 olan en büyük tam sayı kaçtır?", "What is the largest integer with P(x) > 0?", "Welche ist die größte ganze Zahl mit P(x) > 0?"], ["{r2} < x < {r3} aralığında P > 0; en büyük tam sayı {=r3-1}", "P > 0 on {r2} < x < {r3}; the largest integer is {=r3-1}", "P > 0 auf {r2} < x < {r3}; größte ganze Zahl {=r3-1}"]),
        M(["", "", ""], "r2 - r1 - 1", 0, ["{r1} < x < {r2} aralığında P(x) < 0 olan kaç tam sayı vardır?", "How many integers with {r1} < x < {r2} have P(x) < 0?", "Wie viele ganze Zahlen mit {r1} < x < {r2} haben P(x) < 0?"], ["Bu aralıkta P < 0: {=r2-r1-1} tam sayı", "P < 0 on this interval: {=r2-r1-1} integers", "P < 0 auf diesem Intervall: {=r2-r1-1} ganze Zahlen"])] },
    // 2: W biçimli eğri
    { vars: { m1: ar(-6, -2), d1: ar(1, 3), M: ar(3, 8) }, where: [],
      text: ["Grafikte dördüncü dereceden bir P(x) polinomunun grafiği verilmiştir; iki yerel en küçük değeri {m1} ve {=m1+d1}, yerel en büyük değeri {M} olarak işaretlidir.", "The graph shows a quartic P(x); its local minimum values are marked as {m1} and {=m1+d1}, its local maximum as {M}.", "Das Schaubild zeigt ein Polynom vierten Grades P(x); die lokalen Minima {m1} und {=m1+d1} und das lokale Maximum {M} sind markiert."],
      figure: (u, f) => { const g = egri4(u.m1, u.M, u.m1 + u.d1); return grafik(f, [{ fn: g }], { xmin: -3.2, xmax: 3.2, ...yAralik([g], -3.2, 3.2), yatay: [[u.M, f.n(u.M)], [u.m1, f.n(u.m1)], [u.m1 + u.d1, f.n(u.m1 + u.d1)]] }); },
      parts: [M(["", "", ""], "M - (m1 + d1) - 1", 0, ["P(x) = k denkleminin dört farklı kökü olması için k'nin alabileceği kaç tam sayı değeri vardır?", "For how many integers k does P(x) = k have four different roots?", "Für wie viele ganze Zahlen k hat P(x) = k vier verschiedene Lösungen?"], ["{=m1+d1} < k < {M}: {=M-(m1+d1)-1} değer", "{=m1+d1} < k < {M}: {=M-(m1+d1)-1} values", "{=m1+d1} < k < {M}: {=M-(m1+d1)-1} Werte"]),
        M(["", "", ""], "d1 - 1", 0, ["P(x) = k denkleminin tam iki kökü olması için k'nin {m1} ile {=m1+d1} arasında alabileceği kaç tam sayı değeri vardır?", "For how many integers k strictly between {m1} and {=m1+d1} does P(x) = k have exactly two roots?", "Für wie viele ganze Zahlen k echt zwischen {m1} und {=m1+d1} hat P(x) = k genau zwei Lösungen?"], ["{m1} < k < {=m1+d1}: {=d1-1} değer", "{m1} < k < {=m1+d1}: {=d1-1} values", "{m1} < k < {=m1+d1}: {=d1-1} Werte"]),
        M(["", "", ""], "m1", 0, ["P(x) = k denkleminin kökü olması için k en az kaç olmalıdır?", "What is the smallest k for which P(x) = k has a root?", "Für welches kleinste k hat P(x) = k eine Lösung?"], ["En küçük değer {m1}", "The smallest value is {m1}", "Der kleinste Wert ist {m1}"])] },
    // 3: baskın terim
    { vars: { A: ar(8, 30), B: ar(1, 60) }, where: ["B < (A + 1) * (A + 1)", "B > 0"],
      text: ["P(x) = 2x³ − {A}x² ve Q(x) = x³ + {B} polinomları veriliyor. Şekilde iki grafik çizilmiştir.", "The polynomials P(x) = 2x³ − {A}x² and Q(x) = x³ + {B} are given, and both graphs are drawn.", "Gegeben sind P(x) = 2x³ − {A}x² und Q(x) = x³ + {B}; beide Schaubilder sind gezeichnet."],
      figure: (u, f) => { const P = (x) => 2 * x ** 3 - u.A * x * x, Q = (x) => x ** 3 + u.B, hi = u.A * 1.35; return grafik(f, [{ fn: Q, cls: "dash" }, { fn: P }], { xmin: -0.05 * hi, xmax: hi, ...yAralik([P, Q], 0, hi), ad: dil(f, "kesik: Q, düz: P", "dashed: Q, solid: P", "gestrichelt: Q, durchgezogen: P") }); },
      parts: [M(["", "", ""], "B", 0, ["x = {A} için Q(x) − P(x) kaçtır?", "What is Q(x) − P(x) for x = {A}?", "Wie groß ist Q(x) − P(x) für x = {A}?"], ["P({A}) − Q({A}) = {A}² · 0 − {B}; Q − P = {B}", "P({A}) − Q({A}) = {A}² · 0 − {B}; Q − P = {B}", "P({A}) − Q({A}) = {A}² · 0 − {B}; Q − P = {B}"]),
        M(["", "", ""], "(A + 1) * (A + 1) - B", 0, ["x = {=A+1} için P(x) − Q(x) kaçtır?", "What is P(x) − Q(x) for x = {=A+1}?", "Wie groß ist P(x) − Q(x) für x = {=A+1}?"], ["{=A+1}² · 1 − {B} = {=(A+1)*(A+1)-B}", "{=A+1}² · 1 − {B} = {=(A+1)*(A+1)-B}", "{=A+1}² · 1 − {B} = {=(A+1)*(A+1)-B}"]),
        M(["", "", ""], "A + 1", 0, ["P(x) > Q(x) eşitsizliğini sağlayan en küçük pozitif tam sayı kaçtır?", "What is the smallest positive integer with P(x) > Q(x)?", "Welche ist die kleinste positive ganze Zahl mit P(x) > Q(x)?"], ["x ≤ {A} için x²(x − {A}) − {B} < 0; ilk pozitif değer x = {=A+1}", "For x ≤ {A}, x²(x − {A}) − {B} < 0; the first positive value is at x = {=A+1}", "Für x ≤ {A} ist x²(x − {A}) − {B} < 0; zuerst positiv bei x = {=A+1}"])] },
    // 4: tablodan katsayılar
    { vars: { a: v(2, 3, 4), b: ar(2, 9), c: ar(-500, 500, 100) }, where: ["c != 0"],
      text: ["Tabloda P(x) = ax³ + bx² + c polinomunun bazı değerleri verilmiştir; a, b ve c tam sayılardır.", "The table gives some values of P(x) = ax³ + bx² + c; a, b and c are integers.", "Die Tabelle zeigt einige Werte von P(x) = ax³ + bx² + c; a, b und c sind ganze Zahlen."],
      figure: (u, f) => tablo(f, [["x", "P(x)"], ["0", f.n(u.c)], ["100", f.n(u.a * 1e6 + u.b * 1e4 + u.c)], ["1000", f.n(u.a * 1e9 + u.b * 1e6 + u.c)]], { ilk: 70, en: 170 }),
      parts: [M(["", "", ""], "c", 0, ["c kaçtır?", "What is c?", "Wie groß ist c?"], ["P(0) = c = {c}", "P(0) = c = {c}", "P(0) = c = {c}"]),
        M(["", "", ""], "a", 0, ["a kaçtır?", "What is a?", "Wie groß ist a?"], ["P(1000) / 1000³ ≈ {=a+b/1000:3}; a = {a}", "P(1000) / 1000³ ≈ {=a+b/1000:3}; a = {a}", "P(1000) / 1000³ ≈ {=a+b/1000:3}; a = {a}"]),
        M(["", "", ""], "b", 0, ["b kaçtır?", "What is b?", "Wie groß ist b?"], ["(P(100) − {a} · 100³ − ({c})) / 100² = {b}", "(P(100) − {a} · 100³ − ({c})) / 100² = {b}", "(P(100) − {a} · 100³ − ({c})) / 100² = {b}"])] },
    // 5: doğru ile parabolün çarpım ve bölümü
    { vars: { p: ar(-3, -1), g1: ar(2, 3), g2: ar(2, 3), q1: "p + g1", q2: "q1 + g2", rr: ar(1, 2), R: "q2 + rr", L: "p - 2" }, where: ["q1 != 0"],
      text: ["Şekilde f(x) = x − ({p}) doğrusu ile g(x) = (x − {q1})(x − {q2}) parabolü verilmiştir. {L} ≤ x ≤ {R} aralığındaki tam sayılar inceleniyor.", "The figure shows the line f(x) = x − ({p}) and the parabola g(x) = (x − {q1})(x − {q2}). The integers with {L} ≤ x ≤ {R} are studied.", "Die Abbildung zeigt die Gerade f(x) = x − ({p}) und die Parabel g(x) = (x − {q1})(x − {q2}). Untersucht werden die ganzen Zahlen mit {L} ≤ x ≤ {R}."],
      figure: (u, f) => { const a = (x) => x - u.p, b = (x) => ((x - u.q1) * (x - u.q2)) / 2, lo = u.L - 0.4, hi = u.R + 0.4; return grafik(f, [{ fn: a, cls: "dash" }, { fn: b }], { xmin: lo, xmax: hi, ...yAralik([a, b], lo, hi), xet: kokEt(f, [u.p, u.q1, u.q2]), ad: dil(f, "kesik: f, düz: g", "dashed: f, solid: g", "gestrichelt: f, durchgezogen: g") }); },
      parts: [M(["", "", ""], "(p - L) + (q2 - q1 - 1)", 0, ["f(x) · g(x) < 0 olan kaç tam sayı vardır?", "How many integers have f(x) · g(x) < 0?", "Wie viele ganze Zahlen haben f(x) · g(x) < 0?"], ["x < {p} ya da {q1} < x < {q2}: {=(p-L)+(q2-q1-1)}", "x < {p} or {q1} < x < {q2}: {=(p-L)+(q2-q1-1)}", "x < {p} oder {q1} < x < {q2}: {=(p-L)+(q2-q1-1)}"]),
        M(["", "", ""], "(q1 - p) + (R - q2)", 0, ["f(x) / g(x) ≥ 0 olan kaç tam sayı vardır?", "How many integers have f(x) / g(x) ≥ 0?", "Wie viele ganze Zahlen haben f(x) / g(x) ≥ 0?"], ["{p} ≤ x < {q1} ya da x > {q2}: {=(q1-p)+(R-q2)}", "{p} ≤ x < {q1} or x > {q2}: {=(q1-p)+(R-q2)}", "{p} ≤ x < {q1} oder x > {q2}: {=(q1-p)+(R-q2)}"]),
        M(["", "", ""], "2", 0, ["f(x) / g(x) ifadesinin tanımsız olduğu kaç tam sayı vardır?", "For how many integers is f(x) / g(x) not defined?", "Für wie viele ganze Zahlen ist f(x) / g(x) nicht definiert?"], ["g(x) = 0: x = {q1} ve x = {q2}; 2 tam sayı", "g(x) = 0: x = {q1} and x = {q2}; 2 integers", "g(x) = 0: x = {q1} und x = {q2}; 2 ganze Zahlen"])] },
  ]);
})();
