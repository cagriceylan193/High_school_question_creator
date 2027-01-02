// MATEMATİK · 11. sınıf fonksiyonlarda "kuralı bul": germe, öteleme, yansıma, bileşke ve dört işlemle kurulan fonksiyonu tablo,
// grafik ve denemelerden belirleyip yeni değer bulma; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-fonksiyon-tahmin.js kuralı aday taraması ve deneme ile bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e, k = 0) => `abs((${e}) * ${10 ** k} - round((${e}) * ${10 ** k})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek): çeldiriciler cevaptan ve birbirinden ayrı, işaretler olumlu
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { eksi, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, ...(eksi ? [] : ["y > 0", ...ds.map((d) => `(${d}) > 0`)]), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  // test kalıbı: 5 kurgu ayrı düzenek
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  // açık uçlu: madde(birim, cevap, ondalık, soru, çözüm)
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  // koordinat düzlemi: x ve y aralığı, piksel boyutu; fn eğri çizer, iz bir noktayı eksenlere kesik çizgiyle bağlar
  const eksen = (f, { x: [a, b], y: [c, d], w = 300, h = 200, ax = "x", ay = "y", sol = 34 }) => {
    const s = f.svg(w, h), X = (t) => sol + ((t - a) / (b - a)) * (w - sol - 30), Y = (t) => h - 24 - ((t - c) / (d - c)) * (h - 50);
    const y0 = Y(Math.max(c, 0)), x0 = X(Math.max(a, 0));
    const E = {
      s, X, Y,
      cerceve: () => { s.add(f.arrow(X(a), y0, X(b) + 12, y0, "thin", 7), f.arrow(x0, Y(c), x0, Y(d) - 12, "thin", 7), f.text(X(b) + 16, y0 - 10, ax, { size: 12, cls: "mut" }), f.text(x0 + 8, Y(d) - 14, ay, { size: 12, cls: "mut", a: "start" })); return E; },
      fn: (g, p = a, q = b, cls = "plot", n = 90) => { let l = []; const bas = () => { if (l.length > 1) s.add(f.polyline(l, cls)); l = []; }; for (let i = 0; i <= n; i++) { const t = p + ((q - p) * i) / n, u = g(t); if (Number.isFinite(u) && u >= c - 1e-9 && u <= d + 1e-9) l.push([X(t), Y(u)]); else bas(); } bas(); return E; },
      alan: (g, p, q, alt = () => 0, n = 60, cls = "liq") => { const l = []; for (let i = 0; i <= n; i++) l.push([X(p + ((q - p) * i) / n), Y(g(p + ((q - p) * i) / n))]); for (let i = n; i >= 0; i--) l.push([X(p + ((q - p) * i) / n), Y(alt(p + ((q - p) * i) / n))]); s.add(f.poly(l, cls)); return E; },
      nk: (p, q) => { s.add(f.dot(X(p), Y(q), 3)); return E; },
      xt: (t, et, dy = 13, dx = 0) => { s.add(f.line(X(t), y0 - 3, X(t), y0 + 3, "thin"), f.text(X(t) + dx, y0 + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true })); return E; },
      yt: (t, et, dx = -7, dy = 0) => { s.add(f.line(x0 - 3, Y(t), x0 + 3, Y(t), "thin"), f.text(x0 + dx, Y(t) + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true, a: dx < 0 ? "end" : "start" })); return E; },
      iz: (p, q) => { s.add(f.line(X(p), Y(q), X(p), y0, "dash"), f.line(X(p), Y(q), x0, Y(q), "dash")); return E; },
      yaz: (p, q, et, dx = 0, dy = 0, o = {}) => { s.add(f.text(X(p) + dx, Y(q) + dy, et, { size: 12, halo: true, ...o })); return E; },
    };
    return E;
  };
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 13 }, o));
  // yan yana işlem makineleri: giriş yazısı, kutular, ara oklardaki yazılar, çıkış yazısı
  const hat = (f, kutu, ara, o = {}) => {
    const n = kutu.length, bw = o.bw || 62, gap = o.gap || 34, w = (n + 1) * gap + n * bw, s = f.svg(w, o.h || 78);
    kutu.forEach((t, i) => { const x = gap + i * (bw + gap); s.add(f.rect(x, 30, bw, 34, "liq"), f.rect(x, 30, bw, 34, "ln"), et(f, x + bw / 2, 47, t, { cls: "b" })); });
    for (let i = 0; i <= n; i++) { const x = i * (bw + gap); s.add(f.arrow(x + 3, 47, x + gap - 2, 47, "thin", 6)); if (ara[i] !== undefined) s.add(et(f, x + gap / 2 + (i === 0 ? -2 : i === n ? 2 : 0), 16, ara[i], { size: 12 })); }
    return s;
  };
  // çizelge: ilk sütun başlık
  const cizelge = (f, satirlar, bas = 44, en = 28) => {
    const s = f.svg(bas + en * (satirlar[0].length - 1) + 8, 30 * satirlar.length + 8);
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? 4 + bas + (j - 1) * en : 4, w = j ? en : bas; s.add(f.rect(x, 4 + i * 30, w, 30, j ? "ln" : "obj"), et(f, x + w / 2, 19 + i * 30, j ? f.n(t) : t, { cls: j ? "" : "b" })); }));
    return s;
  };
  // tablo: her satır [başlık, hücreler…]; hücreler yazı ya da sayı
  const tablo = (f, sat, bas = 48, en = 40) => {
    const s = f.svg(bas + en * (sat[0].length - 1) + 12, 30 * sat.length + 12);
    sat.forEach((q, i) => q.forEach((t, j) => { const x = j ? 6 + bas + (j - 1) * en : 6, w = j ? en : bas; s.add(f.rect(x, 6 + i * 30, w, 30, j ? "ln" : "obj"), et(f, x + w / 2, 21 + i * 30, typeof t === "number" ? f.n(t) : t, { size: 12, cls: j ? "" : "b" })); }));
    return s;
  };
  // ızgaralı parçalı doğrusal grafik: noktalar, x adımı (xa), y sonu; ad eğri adı
  const izgara = (f, P, { xs, xa, ys, ya, ax = "x", ay = "y", w = 290, h = 220, ad, ady = -12 }) => {
    const E = eksen(f, { x: [0, xs + 0.4 * xa], y: [0, ys + 0.6 * ya], w, h, sol: 34, ax, ay });
    for (let t = xa; t <= xs + 1e-9; t += xa) E.s.add(f.line(E.X(t), E.Y(0), E.X(t), E.Y(ys), "dash"));
    for (let t = ya; t <= ys + 1e-9; t += ya) E.s.add(f.line(E.X(0), E.Y(t), E.X(xs), E.Y(t), "dash"));
    E.cerceve();
    for (let t = xa; t <= xs + 1e-9; t += xa) E.xt(t);
    for (let t = ya; t <= ys + 1e-9; t += ya) E.yt(t);
    if (P) { E.s.add(f.polyline(P.map(([p, q]) => [E.X(p), E.Y(q)]), "plot")); P.forEach(([p, q]) => E.nk(p, q)); if (ad) E.yaz(P[P.length - 1][0], P[P.length - 1][1], ad, 10, ady); }
    return E;
  };
  const zik = (u, xa = 2) => [u.v0, u.v1, u.v2, u.v3].map((q, i) => [xa * i, q]);
  // tek gizli makine: giriş, kutu, çıkış
  const makine = (f, ic, sol, sag) => hat(f, [ic], [sol, sag], { bw: 110, gap: 56, h: 78 });

  // ---------- 1) kolay ----------
  const V = (i) => `pick(${i} + 1, v0, v1, v2, v3)`;
  const F = (t) => `pick((${t}) + 1, v0, v0 + d1, v0 + d1 + d2, v0 + d1 + d2 + d3, v0 + d1 + d2 + d3 + d4, v0 + d1 + d2 + d3 + d4 + d5, v0 + d1 + d2 + d3 + d4 + d5 + d6)`;
  const artan = { v0: ar(3, 15), d1: ar(2, 6), d2: ar(2, 6), d3: ar(2, 6), d4: ar(2, 6), d5: ar(2, 6), d6: ar(2, 6) };
  const fd = (u) => { const l = [u.v0]; [u.d1, u.d2, u.d3, u.d4, u.d5, u.d6].forEach((d) => l.push(l[l.length - 1] + d)); return l; };
  kalip("mat-11-fonksiyon-tahmin-kolay", "mat-fonksiyon", 11, 1, [
    // 1: dikey germe katsayısı tek noktadan
    K({ v0: ar(1, 6), v1: ar(1, 6), v2: ar(1, 6), v3: ar(1, 6), i: ar(0, 3), j: ar(0, 3), k: ar(2, 6), R: `k * ${V("i")}`, fi: V("i"), fj: V("j") }, "k * fj", ["fj + R - fi", "R", "fj + k", "R + fj"], ["fi != fj", "v0 != v1", "v1 != v2", "v2 != v3"],
      ["Bir balkondaki küçük damlama düzeneği, açıldıktan x saat sonra saatte f(x) litre hızla su veriyor (şekildeki grafik). Bir seradaki büyük düzeneğin hızı aynı anda, bilinmeyen bir k sabiti için saatte g(x) = k · f(x) litredir. g({=2*i}) = {R} olduğuna göre g({=2*j}) kaçtır?", "A small drip system on a balcony delivers water at a rate of f(x) litres per hour x hours after it is switched on (graph in the figure). At the same moment a large system in a greenhouse runs at g(x) = k · f(x) litres per hour, for an unknown constant k. If g({=2*i}) = {R}, what is g({=2*j})?", "Eine kleine Tropfanlage auf einem Balkon gibt x Stunden nach dem Einschalten f(x) Liter Wasser pro Stunde ab (Graph in der Abbildung). Eine große Anlage im Gewächshaus gibt im selben Moment g(x) = k · f(x) Liter pro Stunde ab, mit unbekannter Konstante k. Es ist g({=2*i}) = {R}. Wie groß ist g({=2*j})?"],
      [["Grafikten f({=2*i}) = {fi}; k = {R} : {fi} = {k}", "From the graph f({=2*i}) = {fi}; k = {R} : {fi} = {k}", "Aus dem Graphen f({=2*i}) = {fi}; k = {R} : {fi} = {k}"], ["Grafikten f({=2*j}) = {fj}; g({=2*j}) = {k} · {fj} = {y}", "From the graph f({=2*j}) = {fj}; g({=2*j}) = {k} · {fj} = {y}", "Aus dem Graphen f({=2*j}) = {fj}; g({=2*j}) = {k} · {fj} = {y}"]],
      { figure: (u, f) => izgara(f, zik(u), { xs: 6, xa: 2, ys: 6, ya: 1, ay: dil(f, "y (L/sa)", "y (L/h)", "y (L/h)"), ad: "f", h: 230 }).s }),
    // 2: fiyat tablosuna her ürün için eklenen bilinmeyen ücret
    K({ p1: ar(10, 30), s1: ar(5, 15), s2: ar(3, 12), s3: ar(2, 10), a: ar(2, 9), j: ar(1, 2), X: ar(3, 4), fj: "pick(j, p1, p1 + s1)", fX: "pick(X - 2, p1 + s1 + s2, p1 + s1 + s2 + s3)", H: "fj + a * j" }, "fX + a * X", ["fX + a * j", "fX + a", "round(H * X / j)", "fX"], [],
      ["Bir pastanede x tane kurabiyenin fiyatı f(x) TL'dir (tablo). Hediye paketi istenirse her kurabiye için aynı bilinmeyen ücret eklenir; paketli toplam h(x) = f(x) + a · x olur. h({j}) = {H} olduğuna göre h({X}) kaç TL'dir?", "In a pastry shop x cookies cost f(x) TL (table). With gift wrapping the same unknown fee is added for each cookie, so the wrapped total is h(x) = f(x) + a · x. If h({j}) = {H}, how many TL is h({X})?", "In einer Konditorei kosten x Kekse f(x) TL (Tabelle). Mit Geschenkverpackung kommt für jeden Keks dieselbe unbekannte Gebühr hinzu; verpackt zahlt man h(x) = f(x) + a · x. Es ist h({j}) = {H}. Wie viele TL sind h({X})?"],
      [["f({j}) = {fj}; {if:j == 1|a|2a} = {H} − {fj} = {=a*j} ⇒ a = {a}", "f({j}) = {fj}; {if:j == 1|a|2a} = {H} − {fj} = {=a*j} ⇒ a = {a}", "f({j}) = {fj}; {if:j == 1|a|2a} = {H} − {fj} = {=a*j} ⇒ a = {a}"], "h({X}) = f({X}) + {a} · {X} = {fX} + {=a*X} = {y}"],
      { unit: "TL", figure: (u, f) => tablo(f, [["x", 1, 2, 3, 4], ["f(x)", u.p1, u.p1 + u.s1, u.p1 + u.s1 + u.s2, u.p1 + u.s1 + u.s2 + u.s3]]) }),
    // 3: gecikmeli ikinci sensör
    K({ ...artan, d: ar(1, 3), p: ar(2, 6), T: ar(3, 8), w: F("p - d") }, F("T - d"), [F("min(T, 6)"), F("T - d - 1"), F("min(T + d, 6)"), "w"], ["p >= d", "T - d >= 1", "T - d <= 6", "p - d <= 6", "abs(T - p) >= 1"],
      ["Bir borunun girişindeki sensörün t. dakikada ölçtüğü sıcaklık f(t) °C'dir (tablo). Çıkıştaki sensör aynı değerleri d dakika sonra okuyor: g(t) = f(t − d). Gecikme d pozitif bir tam sayıdır ve g({p}) = {w} olduğuna göre g({T}) kaçtır?", "The sensor at the inlet of a pipe measures f(t) °C at minute t (table). The sensor at the outlet reads the same values d minutes later: g(t) = f(t − d). The delay d is a positive whole number and g({p}) = {w}. What is g({T})?", "Der Sensor am Eingang eines Rohrs misst in Minute t die Temperatur f(t) °C (Tabelle). Der Sensor am Ausgang liest dieselben Werte d Minuten später: g(t) = f(t − d). Die Verzögerung d ist eine positive ganze Zahl und g({p}) = {w}. Wie groß ist g({T})?"],
      [["Tabloda {w} değeri t = {=p-d} anındadır; d = {p} − {=p-d} = {d}", "In the table the value {w} belongs to t = {=p-d}; d = {p} − {=p-d} = {d}", "In der Tabelle gehört der Wert {w} zu t = {=p-d}; d = {p} − {=p-d} = {d}"], "g({T}) = f({T} − {d}) = f({=T-d}) = {y}"],
      { unit: "°C", figure: (u, f) => tablo(f, [["t", 0, 1, 2, 3, 4, 5, 6], ["f(t)", ...fd(u)]], 42, 34) }),
    // 4: kalan miktar = depo − harcanan
    K({ d1: ar(1, 4), d2: ar(1, 4), d3: ar(1, 4), i: ar(1, 3), j: ar(1, 3), C: ar(14, 30), fi: "pick(i, d1, d1 + d2, d1 + d2 + d3)", fj: "pick(j, d1, d1 + d2, d1 + d2 + d3)", R: "C - fi" }, "C - fj", ["R + fj - fi", "fj", "R - fj", "C"], ["i != j"],
      ["Dolu bir depodan t. saatin sonuna kadar çekilen su f(t) tondur (şekildeki grafik). Depoda kalan su, deponun dolu hâldeki miktarı C olmak üzere g(t) = C − f(t) olur. g({=2*i}) = {R} olduğuna göre g({=2*j}) kaç tondur?", "The water drawn from a full tank by the end of hour t is f(t) tonnes (graph in the figure). With C the amount in the full tank, the water left is g(t) = C − f(t). If g({=2*i}) = {R}, how many tonnes is g({=2*j})?", "Aus einem vollen Tank wurden bis zum Ende von Stunde t f(t) Tonnen Wasser entnommen (Graph in der Abbildung). Ist C die Menge im vollen Tank, so bleibt g(t) = C − f(t). Es ist g({=2*i}) = {R}. Wie viele Tonnen sind g({=2*j})?"],
      [["Grafikten f({=2*i}) = {fi}; C = {R} + {fi} = {C}", "From the graph f({=2*i}) = {fi}; C = {R} + {fi} = {C}", "Aus dem Graphen f({=2*i}) = {fi}; C = {R} + {fi} = {C}"], ["g({=2*j}) = {C} − f({=2*j}) = {C} − {fj} = {y}", "g({=2*j}) = {C} − f({=2*j}) = {C} − {fj} = {y}", "g({=2*j}) = {C} − f({=2*j}) = {C} − {fj} = {y}"]],
      { figure: (u, f) => izgara(f, [[0, 0], [2, u.d1], [4, u.d1 + u.d2], [6, u.d1 + u.d2 + u.d3]], { xs: 6, xa: 2, ys: 12, ya: 1, ax: "t", ay: "f", h: 270 }).s }),
    // 5: ax² + b biçiminde iki fiyattan üçüncüsü
    K({ a: ar(2, 6), b: ar(10, 60), p: ar(2, 4), q: ar(5, 7), s: ar(8, 12), P: "a * p * p + b", Q: "a * q * q + b" }, "a * s * s + b", ["round(P + (Q - P) * (s - p) / (q - p))", "a * s * s", "a * s + b", "a * s * s + P"], [],
      ["Bir atölyede kenarı x dm olan kare aynanın fiyatı f(x) = ax² + b TL biçimindedir; a ve b sabittir. Fiyat etiketleri şekildeki gibidir. Kenarı {s} dm olan aynanın fiyatı kaç TL'dir?", "In a workshop a square mirror with side x dm costs f(x) = ax² + b TL, where a and b are constants. The price tags are shown in the figure. How many TL does a mirror with side {s} dm cost?", "In einer Werkstatt kostet ein quadratischer Spiegel mit Seite x dm f(x) = ax² + b TL; a und b sind konstant. Die Preisschilder zeigt die Abbildung. Wie viele TL kostet ein Spiegel mit Seite {s} dm?"],
      [["a · {=p*p} + b = {P} ve a · {=q*q} + b = {Q}", "a · {=p*p} + b = {P} and a · {=q*q} + b = {Q}", "a · {=p*p} + b = {P} und a · {=q*q} + b = {Q}"], ["Taraf tarafa çıkarılır: {=q*q-p*p} · a = {=Q-P} ⇒ a = {a}, b = {b}", "Subtracting: {=q*q-p*p} · a = {=Q-P} ⇒ a = {a}, b = {b}", "Subtraktion: {=q*q-p*p} · a = {=Q-P} ⇒ a = {a}, b = {b}"], "f({s}) = {a} · {=s*s} + {b} = {y}"],
      { unit: "TL", figure: (u, f) => { const s = f.svg(260, 132); [[u.p, f.n(u.a * u.p * u.p + u.b) + " TL", 10, 40], [u.q, f.n(u.a * u.q * u.q + u.b) + " TL", 76, 62], [u.s, "? TL", 166, 84]].forEach(([k, t, x, w]) => { s.add(f.rect(x, 96 - w, w, w, "liq"), f.rect(x, 96 - w, w, w, "ln"), et(f, x + w / 2, 109, f.n(k) + " dm", { size: 12 }), et(f, x + w / 2, 124, t, { size: 12, cls: "b" })); }); return s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-fonksiyon-tahmin-orta", "mat-fonksiyon", 11, 2, [
    // 1: iki puanın bilinmeyen katsayılı toplamı
    K({ f1: ar(2, 9), g1: ar(2, 9), f2: ar(2, 9), g2: ar(2, 9), f3: ar(2, 9), g3: ar(2, 9), m: ar(2, 6), n: ar(2, 6), h1: "m * f1 + n * g1", h2: "m * f2 + n * g2" }, "m * f3 + n * g3", ["n * f3 + m * g3", "m * f3 + g3", "h2 + h2 - h1", "f3 + g3"], ["f1 * g2 != f2 * g1", "m != n"],
      ["Bir yarışmada x numaralı takımın hız puanı f(x), doğruluk puanı g(x)'tir; toplam puan, m ve n sabit katsayılar olmak üzere h(x) = m · f(x) + n · g(x) kuralıyla hesaplanır. Tabloya göre h(3) kaçtır?", "In a contest team x has speed score f(x) and accuracy score g(x); the total is h(x) = m · f(x) + n · g(x) with constant coefficients m and n. According to the table, what is h(3)?", "In einem Wettbewerb hat Team x die Tempopunkte f(x) und die Genauigkeitspunkte g(x); die Gesamtpunkte sind h(x) = m · f(x) + n · g(x) mit festen Koeffizienten m und n. Wie groß ist laut Tabelle h(3)?"],
      [["{f1}m + {g1}n = {h1} ve {f2}m + {g2}n = {h2}", "{f1}m + {g1}n = {h1} and {f2}m + {g2}n = {h2}", "{f1}m + {g1}n = {h1} und {f2}m + {g2}n = {h2}"], ["Bu iki eşitlikten m = {m}, n = {n}", "From these two equations m = {m}, n = {n}", "Aus den beiden Gleichungen folgt m = {m}, n = {n}"], "h(3) = {m} · {f3} + {n} · {g3} = {y}"],
      { figure: (u, f) => tablo(f, [["x", 1, 2, 3], ["f(x)", u.f1, u.f2, u.f3], ["g(x)", u.g1, u.g2, u.g3], ["h(x)", u.m * u.f1 + u.n * u.g1, u.m * u.f2 + u.n * u.g2, "?"]]) }),
    // 2: yatay germe katsayısı tepe noktasından, sonra bitiş anı
    K({ a: v(2, 3, 4), c: v(2, 4, 6), H: ar(3, 8), k: ar(2, 5), b: "a + c", P: "k * a" }, "k * b", ["b + P - a", "b + k", "P + b", "k * b + a"], [],
      ["Bir oyuncak robotun rampadaki yüksekliği t. saniyede f(t) dm'dir (şekil). İkinci robot aynı hareketi daha yavaş yapıyor: g(t) = f(t / k), burada k > 1 sabittir. İkinci robot en yüksek noktaya {P}. saniyede vardığına göre kaçıncı saniyede yeniden yere iner?", "The height of a toy robot on a ramp at second t is f(t) dm (see the figure). A second robot makes the same movement more slowly: g(t) = f(t / k), where k > 1 is constant. The second robot reaches the highest point after {P} seconds. At what time t, in seconds, is it back on the ground?", "Die Höhe eines Spielzeugroboters auf einer Rampe ist in Sekunde t f(t) dm (siehe Abbildung). Ein zweiter Roboter macht dieselbe Bewegung langsamer: g(t) = f(t / k) mit konstantem k > 1. Der zweite Roboter erreicht den höchsten Punkt nach {P} Sekunden. Nach wie vielen Sekunden ist er wieder unten?"],
      [["f en büyük değerini t = {a} anında alır; {P} / k = {a} ⇒ k = {k}", "f is greatest at t = {a}; {P} / k = {a} ⇒ k = {k}", "f ist bei t = {a} am größten; {P} / k = {a} ⇒ k = {k}"], ["f, t = {b} anında 0 olur; t / {k} = {b} ⇒ t = {y}", "f is 0 at t = {b}; t / {k} = {b} ⇒ t = {y}", "f ist bei t = {b} gleich 0; t / {k} = {b} ⇒ t = {y}"]],
      { unit: ["s", "s", "s"], figure: (u, f) => { const E = izgara(f, null, { xs: 10, xa: 1, ys: u.H, ya: u.H, ax: "t (s)", ay: "f (dm)", w: 300, h: 190 }); E.s.add(f.polyline([[E.X(0), E.Y(0)], [E.X(u.a), E.Y(u.H)], [E.X(u.b), E.Y(0)]], "plot")); E.nk(u.a, u.H).nk(u.b, 0); return E.s; } }),
    // 3: yatay bir doğruya göre yansıma, sonra çarpım
    K({ v0: ar(1, 7), v1: ar(1, 7), v2: ar(1, 7), v3: ar(1, 7), i: ar(0, 3), j: ar(0, 3), m: ar(4, 9), fi: V("i"), fj: V("j"), r: "2 * m - fi" }, "fj * (2 * m - fj)", ["fj * (m - fj)", "fj * r", "2 * m - fj", "fj * fj"], ["fi != fj", "2 * m - fi > 0", "2 * m - fj > 0", "v0 != v1", "v1 != v2", "v2 != v3", "fj != m"],
      ["Şekilde f fonksiyonunun grafiği verilmiştir. g grafiği, f grafiğinin y = m yatay doğrusuna göre yansımasıdır (m sabit, bilinmiyor). g({=2*i}) = {r} olduğuna göre (f · g)({=2*j}) kaçtır?", "The figure shows the graph of f. The graph of g is the reflection of the graph of f in the horizontal line y = m (m is an unknown constant). If g({=2*i}) = {r}, what is (f · g)({=2*j})?", "Die Abbildung zeigt den Graphen von f. Der Graph von g ist das Spiegelbild des Graphen von f an der waagrechten Geraden y = m (m ist eine unbekannte Konstante). Es ist g({=2*i}) = {r}. Wie groß ist (f · g)({=2*j})?"],
      [["Yansımada g(x) = 2m − f(x); f({=2*i}) = {fi} olduğundan 2m = {r} + {fi} = {=2*m}", "Reflection gives g(x) = 2m − f(x); since f({=2*i}) = {fi}, 2m = {r} + {fi} = {=2*m}", "Spiegelung heißt g(x) = 2m − f(x); wegen f({=2*i}) = {fi} ist 2m = {r} + {fi} = {=2*m}"], ["f({=2*j}) = {fj}, g({=2*j}) = {=2*m} − {fj} = {=2*m-fj}", "f({=2*j}) = {fj}, g({=2*j}) = {=2*m} − {fj} = {=2*m-fj}", "f({=2*j}) = {fj}, g({=2*j}) = {=2*m} − {fj} = {=2*m-fj}"], "{fj} · {=2*m-fj} = {y}"],
      { figure: (u, f) => izgara(f, zik(u), { xs: 6, xa: 2, ys: 7, ya: 1, ad: "f", h: 240 }).s }),
    // 4: yarım çevre ve kenar farkından alan
    K({ a1: ar(2, 6), b1: ar(6, 15), a2: ar(1, 5), b2: ar(2, 5), T: ar(4, 9), s1: "a1 + b1 + a2 + b2", s2: "2 * a1 + b1 + 2 * a2 + b2", d1: "a1 + b1 - a2 - b2", d2: "2 * a1 + b1 - 2 * a2 - b2", P: "a1 * T + b1", Q: "a2 * T + b2" }, "P * Q", ["(P + Q) * (P - Q)", "(P + Q) * (P + Q) / 4", "2 * (P + Q)", "2 * P * Q"], ["a1 > a2", "b1 > b2"],
      ["Bir animasyonda dikdörtgen bir pencere büyüyor. t. saniyede uzun ve kısa kenar uzunlukları (cm) f(t) ve g(t) doğrusal fonksiyonlarıdır; yalnız s(t) = f(t) + g(t) ve d(t) = f(t) − g(t) değerleri kaydedilmiştir (tablo). {T}. saniyede pencerenin alanı kaç cm²'dir?", "In an animation a rectangular window grows. At second t its longer and shorter side lengths (cm) are linear functions f(t) and g(t); only s(t) = f(t) + g(t) and d(t) = f(t) − g(t) were recorded (table). What is the area of the window at second {T}, in cm²?", "In einer Animation wächst ein rechteckiges Fenster. In Sekunde t sind die längere und die kürzere Seite (cm) lineare Funktionen f(t) und g(t); gespeichert wurden nur s(t) = f(t) + g(t) und d(t) = f(t) − g(t) (Tabelle). Wie groß ist die Fläche des Fensters in Sekunde {T}, in cm²?"],
      [["f = (s + d) / 2, g = (s − d) / 2", "f = (s + d) / 2, g = (s − d) / 2", "f = (s + d) / 2, g = (s − d) / 2"], "f(1) = {=a1+b1}, f(2) = {=2*a1+b1} ⇒ f(t) = {a1}t + {b1}", "g(1) = {=a2+b2}, g(2) = {=2*a2+b2} ⇒ g(t) = {if:a2 == 1||{a2}}t + {b2}", "f({T}) · g({T}) = {P} · {Q} = {y}"],
      { unit: "cm²", figure: (u, f) => tablo(f, [["t", 1, 2], ["s(t)", u.a1 + u.b1 + u.a2 + u.b2, 2 * u.a1 + u.b1 + 2 * u.a2 + u.b2], ["d(t)", u.a1 + u.b1 - u.a2 - u.b2, 2 * u.a1 + u.b1 - 2 * u.a2 - u.b2]]) }),
    // 5: a / n + b kuralında kişi sayısını geri bulma
    K({ a: v(240, 360, 480, 600, 720, 840, 960, 1200), b: ar(20, 90), n1: v(4, 5, 6), n2: v(8, 10, 12), N: v(15, 16, 20, 24, 30, 40), A: "a / n1 + b", B: "a / n2 + b", W: "a / N + b" }, "N", ["round(n1 + (A - W) * (n2 - n1) / (A - B))", "round(a / (W - b / 2))", "N + n1", "N - n2"], [TAM("a / n1"), TAM("a / n2"), TAM("a / N")],
      ["Bir gezide kişi başı ücret f(n) = a / n + b TL biçimindedir (n: katılan sayısı; a ve b sabit). Tabloda iki durum verilmiştir. Kişi başı ücretin {W} TL olması için geziye kaç kişi katılmalıdır?", "On a trip the price per person is f(n) = a / n + b TL (n: number of participants; a and b constant). The table gives two cases. How many people must take part for the price per person to be {W} TL?", "Bei einem Ausflug beträgt der Preis pro Person f(n) = a / n + b TL (n: Teilnehmerzahl; a und b konstant). Die Tabelle nennt zwei Fälle. Wie viele Personen müssen teilnehmen, damit der Preis pro Person {W} TL ist?"],
      [["a / {n1} + b = {A} ve a / {n2} + b = {B}", "a / {n1} + b = {A} and a / {n2} + b = {B}", "a / {n1} + b = {A} und a / {n2} + b = {B}"], ["Fark: a / {n1} − a / {n2} = {=A-B} ⇒ a = {a}, b = {b}", "Difference: a / {n1} − a / {n2} = {=A-B} ⇒ a = {a}, b = {b}", "Differenz: a / {n1} − a / {n2} = {=A-B} ⇒ a = {a}, b = {b}"], "{a} / n + {b} = {W} ⇒ n = {a} / {=W-b} = {y}"],
      { decimals: 0, figure: (u, f) => tablo(f, [["n", u.n1, u.n2, "?"], ["f(n)", u.a / u.n1 + u.b, u.a / u.n2 + u.b, u.a / u.N + u.b]]) }),
  ]);

  // ---------- 3) zor ----------
  const L = "(k * h * (e - q) / (e - s) + b)";
  kalip("mat-11-fonksiyon-tahmin-zor", "mat-fonksiyon", 11, 3, [
    // 1: germe + iki öteleme, grafiğin yalnız iki noktası verilmiş
    K({ s: v(1, 2), w: v(2, 4), h: v(2, 4), e: "s + w", q: ar(2, 5), k: ar(2, 3), a: ar(1, 4), b: ar(1, 4), X: "a + q" }, L, ["h * (e - q) / (e - s) + b", "k * h * (e - q) / (e - s)", "k * (h * (e - q) / (e - s) + b)", "k * h + b"], ["q > s", "q < e", TAM("h * (e - q) / (e - s)")],
      ["Şekilde f fonksiyonunun grafiği ile A ve B noktaları verilmiştir. g(x) = k · f(x − c) + d (k > 0) olup A noktası g grafiğinin sol uç noktası, B ise en yüksek noktasıdır. Buna göre g({X}) kaçtır?", "The figure shows the graph of f and the points A and B. Here g(x) = k · f(x − c) + d (k > 0), A is the left end point of the graph of g and B is its highest point. What is g({X})?", "Die Abbildung zeigt den Graphen von f sowie die Punkte A und B. Es gilt g(x) = k · f(x − c) + d (k > 0); A ist der linke Endpunkt des Graphen von g und B sein höchster Punkt. Wie groß ist g({X})?"],
      [["A, f'nin (0, 0) noktasının görüntüsüdür: c = {a}, d = {b}", "A is the image of the point (0, 0) of f: c = {a}, d = {b}", "A ist das Bild des Punktes (0, 0) von f: c = {a}, d = {b}"], ["B, ({s}, {h}) noktasının görüntüsüdür: {h}k + {b} = {=k*h+b} ⇒ k = {k}", "B is the image of ({s}, {h}): {h}k + {b} = {=k*h+b} ⇒ k = {k}", "B ist das Bild von ({s}, {h}): {h}k + {b} = {=k*h+b} ⇒ k = {k}"], "g({X}) = {k} · f({=X-a}) + {b} = {k} · {=h*(e-q)/(e-s)} + {b} = {y}"],
      { figure: (u, f) => { const Ys = u.k * u.h + u.b, E = izgara(f, [[0, 0], [u.s, u.h], [u.e, 0]], { xs: 10, xa: 1, ys: Ys, ya: 1, w: 310, h: 60 + 18 * Math.max(Ys, 8) }); E.nk(u.a, u.b).nk(u.a + u.s, Ys); E.yaz(u.a, u.b, "A", 9, -9).yaz(u.a + u.s, Ys, "B", 9, -9); E.yaz(u.e, 0, "f", 8, -12); return E.s; } }),
    // 2: kare alanlardan gizli doğrusal kenar
    K({ a: ar(2, 6), b: ar(1, 9), p: ar(1, 3), d: ar(2, 4), q: "p + d", s: ar(8, 15), P: "pow(a * p + b, 2)", Q: "pow(a * q + b, 2)" }, "pow(a * s + b, 2)", ["round(P + (Q - P) * (s - p) / (q - p))", "a * s + b", "a * a * s * s + b * b", "pow(a * s, 2)"], [],
      ["Bir yazılım, x. adımda kenar uzunluğu g(x) cm olan bir kare çiziyor; g pozitif değerli, doğrusal bir fonksiyondur. Karenin alanı h(x) = (g(x))² cm² olur. Tabloya göre {s}. adımdaki karenin alanı kaç cm²'dir?", "In step x a program draws a square with side length g(x) cm; g is a linear function with positive values. The area of the square is h(x) = (g(x))² cm². According to the table, what is the area of the square in step {s}, in cm²?", "Ein Programm zeichnet im Schritt x ein Quadrat mit der Seitenlänge g(x) cm; g ist eine lineare Funktion mit positiven Werten. Die Fläche ist h(x) = (g(x))² cm². Wie groß ist laut Tabelle die Fläche des Quadrats im Schritt {s}, in cm²?"],
      [["Kenar pozitiftir: g({p}) = √{P} = {=a*p+b}, g({q}) = √{Q} = {=a*q+b}", "Side lengths are positive: g({p}) = √{P} = {=a*p+b}, g({q}) = √{Q} = {=a*q+b}", "Seitenlängen sind positiv: g({p}) = √{P} = {=a*p+b}, g({q}) = √{Q} = {=a*q+b}"], "g(x) = {a}x + {b}", "h({s}) = ({a} · {s} + {b})² = {=a*s+b}² = {y}"],
      { unit: "cm²", figure: (u, f) => tablo(f, [["x", u.p, u.p + u.d, u.s], ["h(x)", Math.pow(u.a * u.p + u.b, 2), Math.pow(u.a * (u.p + u.d) + u.b, 2), "?"]], 48, 52) }),
    // 3: çarpımdan gizli çarpanı ayırma
    K({ f1: ar(20, 60), df: ar(5, 15), g1: ar(60, 120), dg: ar(3, 12), X: ar(5, 7), R1: "f1 * g1", R2: "(f1 + df) * (g1 - dg)", fX: "f1 + df * (X - 1)", gX: "g1 - dg * (X - 1)" }, "fX * gX", ["R1 + (R2 - R1) * (X - 1)", "fX * (g1 - dg)", "(f1 + df) * gX", "fX * g1"], ["gX > 10"],
      ["Bir tiyatroda x. hafta bilet fiyatı f(x) TL, satılan bilet sayısı g(x)'tir; f ve g doğrusal fonksiyonlardır ve hasılat r = f · g olur. Tabloda ilk iki haftanın fiyatı ile hasılatı verilmiştir. {X}. haftanın hasılatı kaç TL'dir?", "In a theatre the ticket price in week x is f(x) TL and g(x) tickets are sold; f and g are linear functions and the takings are r = f · g. The table gives price and takings of the first two weeks. How many TL are the takings in week {X}?", "In einem Theater kostet die Karte in Woche x f(x) TL, verkauft werden g(x) Karten; f und g sind lineare Funktionen, und die Einnahmen sind r = f · g. Die Tabelle nennt Preis und Einnahmen der ersten zwei Wochen. Wie viele TL sind die Einnahmen in Woche {X}?"],
      [["g = r / f: g(1) = {R1} : {f1} = {g1}, g(2) = {R2} : {=f1+df} = {=g1-dg}", "g = r / f: g(1) = {R1} : {f1} = {g1}, g(2) = {R2} : {=f1+df} = {=g1-dg}", "g = r / f: g(1) = {R1} : {f1} = {g1}, g(2) = {R2} : {=f1+df} = {=g1-dg}"], ["f her hafta {df} artar, g her hafta {dg} azalır: f({X}) = {fX}, g({X}) = {gX}", "Each week f rises by {df} and g falls by {dg}: f({X}) = {fX}, g({X}) = {gX}", "Pro Woche steigt f um {df} und g sinkt um {dg}: f({X}) = {fX}, g({X}) = {gX}"], "r({X}) = {fX} · {gX} = {y}"],
      { unit: "TL", figure: (u, f) => tablo(f, [["x", 1, 2], ["f(x)", u.f1, u.f1 + u.df], ["r(x)", u.f1 * u.g1, (u.f1 + u.df) * (u.g1 - u.dg)]], 48, 58) }),
    // 4: artış miktarı ve çıktının yeniden girdi olması
    K({ a: ar(2, 6), b: ar(1, 12), X: ar(5, 15), w: "a * (a + b) + b" }, "a * X + b", ["w + a * (X - 1)", "a * X", "a * X + w", "a * X + w - a * a"], [],
      ["Gizli bir makine x sayısını doğrusal bir f fonksiyonuyla dönüştürüyor. Girdi 1 artırılınca çıktı her zaman {a} artıyor. Makineye 1 verilip çıkan sayı aynı makineye yeniden verilince {w} elde ediliyor (şekil). f({X}) kaçtır?", "A hidden machine transforms x with a linear function f. Increasing the input by 1 always increases the output by {a}. If 1 is fed in and the result is fed into the same machine again, {w} comes out (see the figure). What is f({X})?", "Eine geheime Maschine wandelt x mit einer linearen Funktion f um. Erhöht man die Eingabe um 1, wächst die Ausgabe immer um {a}. Gibt man 1 ein und steckt das Ergebnis noch einmal in dieselbe Maschine, erhält man {w} (siehe Abbildung). Wie groß ist f({X})?"],
      [["f(x) = {a}x + b", "f(x) = {a}x + b", "f(x) = {a}x + b"], ["f(1) = {a} + b ve f(f(1)) = {a} · ({a} + b) + b = {w}", "f(1) = {a} + b and f(f(1)) = {a} · ({a} + b) + b = {w}", "f(1) = {a} + b und f(f(1)) = {a} · ({a} + b) + b = {w}"], "{=a+1}b = {=w-a*a} ⇒ b = {b}", "f({X}) = {a} · {X} + {b} = {y}"],
      { figure: (u, f) => hat(f, ["f", "f"], ["1", undefined, f.n(u.a * (u.a + u.b) + u.b)], { bw: 56, gap: 46 }) }),
    // 5: bileşkeden iç fonksiyonu ayır, sırayı değiştir
    K({ a: ar(2, 5), c: ar(1, 9), m: ar(2, 6), n: ar(1, 9), p: ar(2, 9), h1: "a * (m + n) + c", h2: "a * (2 * m + n) + c" }, "m * (a * p + c) + n", ["a * (m * p + n) + c", "m * p + n", "(a * p + c) * (m * p + n)", "h1 * p + c"], ["a != m"],
      ["f(x) = {a}x + {c} fonksiyonu bilinmektedir. g doğrusal bir fonksiyondur ve f ∘ g bileşkesinin iki değeri tabloda verilmiştir. Buna göre (g ∘ f)({p}) kaçtır?", "The function f(x) = {a}x + {c} is known. g is a linear function, and the table gives two values of the composition f ∘ g. What is (g ∘ f)({p})?", "Die Funktion f(x) = {a}x + {c} ist bekannt. g ist eine lineare Funktion, und die Tabelle nennt zwei Werte der Verkettung f ∘ g. Wie groß ist (g ∘ f)({p})?"],
      [["f(g(x)) = {a} · g(x) + {c}; g(x) = ((f ∘ g)(x) − {c}) / {a}", "f(g(x)) = {a} · g(x) + {c}; g(x) = ((f ∘ g)(x) − {c}) / {a}", "f(g(x)) = {a} · g(x) + {c}; g(x) = ((f ∘ g)(x) − {c}) / {a}"], "g(1) = {=m+n}, g(2) = {=2*m+n} ⇒ g(x) = {m}x + {n}", "(g ∘ f)({p}) = g({=a*p+c}) = {m} · {=a*p+c} + {n} = {y}"],
      { figure: (u, f) => tablo(f, [["x", 1, 2], ["(f∘g)(x)", u.a * (u.m + u.n) + u.c, u.a * (2 * u.m + u.n) + u.c]], 70, 50) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-fonksiyon-tahmin", "mat-fonksiyon", 11, 2, [
    // 1: kart sırası, tek ve çift numaralara ayrı doğrusal kural
    { vars: { m: ar(8, 20), j: ar(3, 8), r: ar(2, 7), i: ar(1, 3), z: "4 * i + 3", P: "m + r" }, where: ["j <= m", "r <= m", "z < 2 * m"],
      text: ["1, 2, 3, …, {=2*m} numaralı kartlar bir kurala göre yeniden sıralanıyor: x numaralı kart f(x). sıraya gidiyor. Tek numaralarda f bir doğrusal kurala, çift numaralarda başka bir doğrusal kurala uyuyor. İlk dört kartın yeni yerleri tabloda verilmiştir.", "Cards numbered 1 to {=2*m} are put into a new order: card x goes to position f(x). For odd numbers f follows one linear rule, for even numbers another linear rule. The table shows the new positions of the first four cards.", "Karten mit den Nummern 1 bis {=2*m} werden neu geordnet: Karte x kommt an die Stelle f(x). Für ungerade Nummern folgt f einer linearen Regel, für gerade Nummern einer anderen. Die Tabelle zeigt die neuen Stellen der ersten vier Karten."],
      figure: (u, f) => tablo(f, [["x", 1, 2, 3, 4], ["f(x)", 1, u.m + 1, 2, u.m + 2]]),
      parts: [
        M("", "m + j", 0, ["{=2*j} numaralı kart kaçıncı sıraya gider?", "To which position does card {=2*j} go?", "An welche Stelle kommt Karte {=2*j}?"], ["Çift numaralarda f(x) = x / 2 + {m}; f({=2*j}) = {j} + {m} = {=m+j}", "For even numbers f(x) = x / 2 + {m}; f({=2*j}) = {j} + {m} = {=m+j}", "Für gerade Nummern f(x) = x / 2 + {m}; f({=2*j}) = {j} + {m} = {=m+j}"]),
        M("", "2 * r", 0, ["{P}. sırada hangi numaralı kart bulunur?", "Which card is at position {P}?", "Welche Karte liegt an Stelle {P}?"], ["Tek kartlar ilk {m} sırayı doldurur; {P} > {m} olduğundan kart çifttir: x / 2 + {m} = {P} ⇒ x = {=2*r}", "The odd cards fill the first {m} positions; as {P} > {m} the card is even: x / 2 + {m} = {P} ⇒ x = {=2*r}", "Die ungeraden Karten füllen die ersten {m} Stellen; wegen {P} > {m} ist die Karte gerade: x / 2 + {m} = {P} ⇒ x = {=2*r}"]),
        M("", "m + i + 1", 0, ["Sıralama iki kez art arda yapılırsa {z} numaralı kart sonunda kaçıncı sırada olur?", "If the reordering is done twice in a row, at which position does card {z} end up?", "Wird zweimal nacheinander umgeordnet, an welcher Stelle liegt Karte {z} am Ende?"], ["Tek numaralarda f(x) = (x + 1) / 2: f({z}) = {=2*i+2}; bu çift olduğundan f({=2*i+2}) = {=i+1} + {m} = {=m+i+1}", "For odd numbers f(x) = (x + 1) / 2: f({z}) = {=2*i+2}; this is even, so f({=2*i+2}) = {=i+1} + {m} = {=m+i+1}", "Für ungerade Nummern f(x) = (x + 1) / 2: f({z}) = {=2*i+2}; das ist gerade, also f({=2*i+2}) = {=i+1} + {m} = {=m+i+1}"]),
      ] },
    // 2: harf numaralarını şifreleyen doğrusal kural
    { vars: { a: ar(2, 6), d: ar(1, 4), z: ar(4, 12), b: "d * z", x1: ar(1, 4), h: ar(2, 5), x2: "x1 + h", X: ar(13, 29), W: ar(10, 28) }, where: ["x2 != z", "W != X"],
      text: ["Bir şifrede harfin sıra numarası x, doğrusal bir f kuralıyla f(x) sayısına dönüştürülüyor. İki harfin şifresi şekilde verilmiştir.", "In a cipher the position x of a letter is turned into the number f(x) by a linear rule f. The codes of two letters are shown in the figure.", "In einer Geheimschrift wird die Nummer x eines Buchstabens durch eine lineare Regel f in die Zahl f(x) verwandelt. Die Codes zweier Buchstaben zeigt die Abbildung."],
      figure: (u, f) => { const s = f.svg(240, 100); [[u.x1, u.a * u.x1 + u.d * u.z, 8], [u.x2, u.a * u.x2 + u.d * u.z, 56]].forEach(([x, y, t]) => { s.add(f.rect(30, t, 60, 34, "ln"), et(f, 60, t + 17, f.n(x), { cls: "b" }), f.arrow(98, t + 17, 142, t + 17, "thin", 6), f.rect(150, t, 60, 34, "liq"), f.rect(150, t, 60, 34, "ln"), et(f, 180, t + 17, f.n(y), { cls: "b" })); }); return s; },
      parts: [
        M("", "a * X + d * z", 0, ["{X} numaralı harfin şifresi kaçtır?", "What is the code of letter number {X}?", "Welchen Code hat Buchstabe Nummer {X}?"], ["f'nin artış oranı ({=a*x2+b} − {=a*x1+b}) / {h} = {a}; sabit terim {=a*x1+b} − {a} · {x1} = {b}; f({X}) = {a} · {X} + {b} = {=a*X+b}", "Rate of change ({=a*x2+b} − {=a*x1+b}) / {h} = {a}; constant term {=a*x1+b} − {a} · {x1} = {b}; f({X}) = {a} · {X} + {b} = {=a*X+b}", "Änderungsrate ({=a*x2+b} − {=a*x1+b}) / {h} = {a}; konstantes Glied {=a*x1+b} − {a} · {x1} = {b}; f({X}) = {a} · {X} + {b} = {=a*X+b}"]),
        M("", "W", 0, ["Şifresi {=a*W+b} olan harfin numarası kaçtır?", "Which letter number has the code {=a*W+b}?", "Welche Buchstabennummer hat den Code {=a*W+b}?"], ["x = f⁻¹({=a*W+b}) = ({=a*W+b} − {b}) / {a} = {W}", "x = f⁻¹({=a*W+b}) = ({=a*W+b} − {b}) / {a} = {W}", "x = f⁻¹({=a*W+b}) = ({=a*W+b} − {b}) / {a} = {W}"]),
        M("", "z", 0, ["Şifresi, kendi sıra numarasının {=a+d} katı olan harfin numarası kaçtır?", "For which letter number is the code {=a+d} times the number itself?", "Bei welcher Buchstabennummer ist der Code das {=a+d}-Fache der Nummer?"], ["{a}x + {b} = {=a+d}x ⇒ {if:d == 1|x|{d}x} = {b} ⇒ x = {z}", "{a}x + {b} = {=a+d}x ⇒ {if:d == 1|x|{d}x} = {b} ⇒ x = {z}", "{a}x + {b} = {=a+d}x ⇒ {if:d == 1|x|{d}x} = {b} ⇒ x = {z}"]),
      ] },
    // 3: a · f + b biçimindeki ikinci ölçek
    { vars: { a: ar(2, 6), b: ar(3, 30), t1: ar(2, 9), s2: ar(1, 5), s3: ar(1, 5), s4: ar(1, 5), t2: "t1 + s2", t3: "t2 + s3", t4: "t3 + s4" }, where: [],
      text: ["Bir sınavda x numaralı öğrencinin ham puanı f(x), ölçekli puanı ise a ve b sabit olmak üzere g(x) = a · f(x) + b'dir. Tabloda bazı g değerleri silinmiştir.", "In an exam pupil x has the raw score f(x) and the scaled score g(x) = a · f(x) + b with constants a and b. Some values of g are missing from the table.", "In einer Prüfung hat Person x die Rohpunktzahl f(x) und die skalierte Punktzahl g(x) = a · f(x) + b mit Konstanten a und b. Einige Werte von g fehlen in der Tabelle."],
      figure: (u, f) => tablo(f, [["x", 1, 2, 3, 4], ["f(x)", u.t1, u.t2, u.t3, u.t4], ["g(x)", u.a * u.t1 + u.b, u.a * u.t2 + u.b, "?", "?"]]),
      parts: [
        M("", "a * t3 + b", 0, ["g(3) kaçtır?", "What is g(3)?", "Wie groß ist g(3)?"], ["a = ({=a*t2+b} − {=a*t1+b}) / ({t2} − {t1}) = {a}, b = {=a*t1+b} − {a} · {t1} = {b}; g(3) = {a} · {t3} + {b} = {=a*t3+b}", "a = ({=a*t2+b} − {=a*t1+b}) / ({t2} − {t1}) = {a}, b = {=a*t1+b} − {a} · {t1} = {b}; g(3) = {a} · {t3} + {b} = {=a*t3+b}", "a = ({=a*t2+b} − {=a*t1+b}) / ({t2} − {t1}) = {a}, b = {=a*t1+b} − {a} · {t1} = {b}; g(3) = {a} · {t3} + {b} = {=a*t3+b}"]),
        M("", "4", 0, ["g(x) = {=a*t4+b} olan öğrencinin numarası x kaçtır?", "For which pupil number x is g(x) = {=a*t4+b}?", "Für welche Nummer x ist g(x) = {=a*t4+b}?"], ["{a} · f(x) + {b} = {=a*t4+b} ⇒ f(x) = {t4}; tabloda bu değer x = 4 içindir.", "{a} · f(x) + {b} = {=a*t4+b} ⇒ f(x) = {t4}; in the table this value belongs to x = 4.", "{a} · f(x) + {b} = {=a*t4+b} ⇒ f(x) = {t4}; in der Tabelle gehört dieser Wert zu x = 4."]),
        M("", "(a - 1) * t4 + b", 0, ["(g − f)(4) kaçtır?", "What is (g − f)(4)?", "Wie groß ist (g − f)(4)?"], ["(g − f)(4) = g(4) − f(4) = {=a*t4+b} − {t4} = {=(a-1)*t4+b}", "(g − f)(4) = g(4) − f(4) = {=a*t4+b} − {t4} = {=(a-1)*t4+b}", "(g − f)(4) = g(4) − f(4) = {=a*t4+b} − {t4} = {=(a-1)*t4+b}"]),
      ] },
    // 4: a · 2^x + b biçiminde gizli makine
    { vars: { a: ar(2, 9), b: ar(1, 20), n: ar(4, 6), w: ar(7, 9) }, where: [],
      text: ["Gizli bir makine x tam sayısını f(x) = a · 2<sup>x</sup> + b kuralıyla dönüştürüyor (a ve b sabit). İki deneme tabloda verilmiştir.", "A hidden machine turns a whole number x into f(x) = a · 2<sup>x</sup> + b (a and b constant). Two trials are shown in the table.", "Eine geheime Maschine macht aus einer ganzen Zahl x den Wert f(x) = a · 2<sup>x</sup> + b (a und b konstant). Zwei Versuche zeigt die Tabelle."],
      figure: (u, f) => tablo(f, [["x", 1, 3], ["f(x)", 2 * u.a + u.b, 8 * u.a + u.b]], 48, 50),
      parts: [
        M("", "a + b", 0, ["f(0) kaçtır?", "What is f(0)?", "Wie groß ist f(0)?"], ["2a + b = {=2*a+b} ve 8a + b = {=8*a+b} ⇒ 6a = {=6*a} ⇒ a = {a}, b = {b}; f(0) = {a} + {b} = {=a+b}", "2a + b = {=2*a+b} and 8a + b = {=8*a+b} ⇒ 6a = {=6*a} ⇒ a = {a}, b = {b}; f(0) = {a} + {b} = {=a+b}", "2a + b = {=2*a+b} und 8a + b = {=8*a+b} ⇒ 6a = {=6*a} ⇒ a = {a}, b = {b}; f(0) = {a} + {b} = {=a+b}"]),
        M("", "a * pow(2, n) + b", 0, ["f({n}) kaçtır?", "What is f({n})?", "Wie groß ist f({n})?"], ["f({n}) = {a} · {=pow(2,n)} + {b} = {=a*pow(2,n)+b}", "f({n}) = {a} · {=pow(2,n)} + {b} = {=a*pow(2,n)+b}", "f({n}) = {a} · {=pow(2,n)} + {b} = {=a*pow(2,n)+b}"]),
        M("", "w", 0, ["f(x) = {=a*pow(2,w)+b} olan x kaçtır?", "For which x is f(x) = {=a*pow(2,w)+b}?", "Für welches x ist f(x) = {=a*pow(2,w)+b}?"], ["{a} · 2<sup>x</sup> = {=a*pow(2,w)+b} − {b} = {=a*pow(2,w)} ⇒ 2<sup>x</sup> = {=pow(2,w)} ⇒ x = {w}", "{a} · 2<sup>x</sup> = {=a*pow(2,w)+b} − {b} = {=a*pow(2,w)} ⇒ 2<sup>x</sup> = {=pow(2,w)} ⇒ x = {w}", "{a} · 2<sup>x</sup> = {=a*pow(2,w)+b} − {b} = {=a*pow(2,w)} ⇒ 2<sup>x</sup> = {=pow(2,w)} ⇒ x = {w}"]),
      ] },
    // 5: bilinmeyen doğruya göre yatay yansıma
    { vars: { v0: ar(1, 4), v1: ar(6, 8), v2: ar(1, 5), v3: ar(1, 5), c: ar(7, 12), P: "c - 2" }, where: ["v1 != v2", "v2 != v3", "v0 != v3"],
      text: ["Şekilde [0, 6] aralığında tanımlı f fonksiyonunun grafiği verilmiştir. g fonksiyonu, c sabit olmak üzere g(x) = f(c − x) ile tanımlanıyor (c − 6 ≤ x ≤ c) ve en büyük değerini x = {P} için alıyor.", "The figure shows the graph of a function f defined on [0, 6]. The function g is defined by g(x) = f(c − x) with a constant c (c − 6 ≤ x ≤ c), and it takes its greatest value at x = {P}.", "Die Abbildung zeigt den Graphen einer auf [0, 6] definierten Funktion f. Die Funktion g ist durch g(x) = f(c − x) mit konstantem c erklärt (c − 6 ≤ x ≤ c) und nimmt ihren größten Wert bei x = {P} an."],
      figure: (u, f) => izgara(f, zik(u), { xs: 6, xa: 2, ys: 8, ya: 1, ad: "f", h: 250 }).s,
      parts: [
        M("", "c", 0, ["c kaçtır?", "What is c?", "Wie groß ist c?"], ["f en büyük değerini x = 2'de alır; c − {P} = 2 ⇒ c = {c}", "f is greatest at x = 2; c − {P} = 2 ⇒ c = {c}", "f ist bei x = 2 am größten; c − {P} = 2 ⇒ c = {c}"]),
        M("", "v2 + v3", 0, ["g({=c-4}) + g({=c-6}) kaçtır?", "What is g({=c-4}) + g({=c-6})?", "Wie groß ist g({=c-4}) + g({=c-6})?"], ["g({=c-4}) = f(4) = {v2}, g({=c-6}) = f(6) = {v3}; toplam {=v2+v3}", "g({=c-4}) = f(4) = {v2}, g({=c-6}) = f(6) = {v3}; sum {=v2+v3}", "g({=c-4}) = f(4) = {v2}, g({=c-6}) = f(6) = {v3}; Summe {=v2+v3}"]),
        M("", "c - 6", 0, ["g fonksiyonunun tanım aralığının sol ucu kaçtır?", "What is the left end of the domain of g?", "Wie groß ist das linke Ende des Definitionsbereichs von g?"], ["0 ≤ c − x ≤ 6 olmalıdır: c − 6 ≤ x ≤ c; sol uç {c} − 6 = {=c-6}", "We need 0 ≤ c − x ≤ 6: c − 6 ≤ x ≤ c; the left end is {c} − 6 = {=c-6}", "Es muss 0 ≤ c − x ≤ 6 gelten: c − 6 ≤ x ≤ c; linkes Ende {c} − 6 = {=c-6}"]),
      ] },
  ]);
})();
