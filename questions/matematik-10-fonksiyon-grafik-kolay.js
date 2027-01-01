// MATEMATİK · 10. sınıf (Maarif Nicelikler ve Değişimler: ikinci dereceden, karekök ve rasyonel fonksiyonlar): kolay
// test kalıpları. Parabolün grafiğinden en küçük değer, kökler, y eksenini kestiği nokta, simetri ekseni ve artma-azalma;
// karekök fonksiyonunda değer ve tanım kümesi, rasyonel fonksiyonun tanımsız olduğu değer, paylaşılan kira modeli,
// değerden girdiye; grafik dönüşümleri (öteleme, yansıma, uzama) ve modeller (bahçe alanı, fren mesafesi, düşme süresi,
// ortalama gider, bayrak koşusu), tablodan kural ve değer; zor: parabol ile doğru, rasyonel fonksiyonun tersi, karekök
// denkleminin geçerli kökü, duvar kenarında en büyük alan, köklerden tepe noktası; çift kök, en küçük değer, kısıtlı
// parabolün tersi, grafikten katsayı bulma, tersin tersi, rasyonel eşitsizlik, görüntü aralığı,
// en büyük gelir (#306, 9-10 test payı). Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-10-fonksiyon-grafik-kolay.js fonksiyonları doğrudan hesaplayıp tarayarak bağımsız bulur.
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

  // ---------- fonksiyon grafikleri ----------
  // koordinat düzlemi: [x0, x1] × [y0, y1]; egriler: [{ f, cls, a, b }] (a, b: çizim aralığı); noktalar: [{ x, y, ad, dx, dy }]
  const duzlem = (f, { x0 = -6, x1 = 6, y0 = -6, y1 = 6, W = 300, H = 260, egriler = [], noktalar = [], izgara = true, dikey = [], yatay = [] } = {}) => {
    const s = f.svg(W, H), m = 22, X = (x) => m + ((x - x0) / (x1 - x0)) * (W - 2 * m), Y = (y) => H - m - ((y - y0) / (y1 - y0)) * (H - 2 * m);
    if (izgara) { for (let x = Math.ceil(x0); x <= x1; x++) s.add(f.line(X(x), Y(y0), X(x), Y(y1), "thin")); for (let y = Math.ceil(y0); y <= y1; y++) s.add(f.line(X(x0), Y(y), X(x1), Y(y), "thin")); }
    s.add(f.arrow(X(x0), Y(0), X(x1) + 8, Y(0), "ln", 7), f.arrow(X(0), Y(y0), X(0), Y(y1) - 8, "ln", 7), et(f, X(x1) + 4, Y(0) + 16, "x", { size: 11, cls: "mut" }), et(f, X(0) - 10, Y(y1) - 2, "y", { size: 11, cls: "mut" }), et(f, X(0) - 8, Y(0) + 14, "0", { size: 10, cls: "mut" }));
    if (izgara) { for (let x = Math.ceil(x0); x <= x1; x++) if (x && x % 2 === 0) s.add(et(f, X(x), Y(0) + 12, String(x).replace("-", "−"), { size: 9, cls: "mut", halo: true })); for (let y = Math.ceil(y0); y <= y1; y++) if (y && y % 2 === 0) s.add(et(f, X(0) - 4, Y(y) + 3, String(y).replace("-", "−"), { size: 9, cls: "mut", a: "end", halo: true })); }
    dikey.forEach((x) => s.add(f.line(X(x), Y(y0), X(x), Y(y1), "dash")));
    yatay.forEach((y) => s.add(f.line(X(x0), Y(y), X(x1), Y(y), "dash")));
    egriler.forEach((e) => { const a = e.a ?? x0, b = e.b ?? x1, p = []; for (let i = 0; i <= 200; i++) { const x = a + ((b - a) * i) / 200, y = e.f(x); if (isFinite(y) && y >= y0 - 0.5 && y <= y1 + 0.5) p.push([X(x), Y(Math.max(y0 - 0.5, Math.min(y1 + 0.5, y)))]); else if (p.length > 1) { s.add(f.polyline(p.splice(0), e.cls || "plot")); } else p.length = 0; } if (p.length > 1) s.add(f.polyline(p, e.cls || "plot")); if (e.bas) s.add(f.dot(X(a), Y(e.f(a)), 3.2)); });
    noktalar.forEach((q) => { s.add(f.dot(X(q.x), Y(q.y), 3)); if (q.ad) s.add(et(f, X(q.x) + (q.dx ?? 8), Y(q.y) + (q.dy ?? -8), q.ad, { size: 11, halo: true, a: q.a || "start" })); });
    return s;
  };
  const d3 = (f, tr, en, de) => dil(f, tr, en, de);
  const isr = (t) => (t < 0 ? "− " + Math.abs(t) : "+ " + t);

  kalip("mat-10-parabol-okuma-kolay", "mat-fonksiyon", 10, 1, [
    // 1: tepe noktasının y değeri grafikten
    K({ h: ar(-3, 3), k: ar(1, 5) }, "k", ["abs(h) + k + 1", "k + 1", "k + 2", "2 * k"], ["h != 0", "k != abs(h)", "abs(h) + k + 1 != 2 * k"],
      ["Şekilde f(x) = (x − a)² + b biçimindeki bir parabolün grafiği birim kareli düzlemde verilmiştir. f fonksiyonunun alabileceği en küçük değer kaçtır?", "The figure shows, on a unit grid, the graph of a parabola f(x) = (x − a)² + b. What is the least value of f?", "Die Abbildung zeigt auf einem Einheitsgitter den Graphen einer Parabel f(x) = (x − a)² + b. Was ist der kleinste Wert von f?"],
      [["Parabol yukarı açılır; en küçük değer tepe noktasının ordinatıdır: {k}", "The parabola opens upwards; the least value is the y-coordinate of the vertex: {k}", "Die Parabel ist nach oben geöffnet; der kleinste Wert ist die y-Koordinate des Scheitels: {k}"], ["En küçük değer: {y}", "The least value: {y}", "Kleinster Wert: {y}"]],
      { figure: (u, f) => duzlem(f, { y0: -2, y1: 10, egriler: [{ f: (x) => (x - u.h) ** 2 + u.k }], noktalar: [{ x: u.h, y: u.k }] }) }),
    // 2: grafikten kökler ve toplamları
    K({ r: ar(1, 3), s: ar(3, 6) }, "r + s", ["r * s", "s - r", "r + s + 2", "2 * s"], ["s - r >= 2", "r * s != r + s"],
      ["Şekilde y = f(x) parabolünün grafiği verilmiştir; parabol x eksenini iki tam sayı noktasında kesiyor. f(x) = 0 denkleminin kökleri toplamı kaçtır?", "The figure shows the graph of the parabola y = f(x); it cuts the x-axis at two integer points. What is the sum of the roots of f(x) = 0?", "Die Abbildung zeigt die Parabel y = f(x); sie schneidet die x-Achse in zwei ganzzahligen Punkten. Wie groß ist die Summe der Lösungen von f(x) = 0?"],
      [["Kökler grafiğin x eksenini kestiği yerlerdir: {r} ve {s}", "The roots are where the graph meets the x-axis: {r} and {s}", "Die Nullstellen liegen, wo der Graph die x-Achse trifft: {r} und {s}"], ["{r} + {s} = {y}", "{r} + {s} = {y}", "{r} + {s} = {y}"]],
      { figure: (u, f) => { const c = 8 / Math.max(1, ((u.s - u.r) / 2) ** 2); return duzlem(f, { x0: -2, x1: 8, y0: -8, y1: 5, egriler: [{ f: (x) => c * (x - u.r) * (x - u.s) / 1 }], noktalar: [{ x: u.r, y: 0 }, { x: u.s, y: 0 }] }); } }),
    // 3: kuraldan y eksenini kestiği nokta
    K({ a: v(1, 2, 3), b: ar(-6, 6), c: ar(1, 8) }, "c", ["abs(a + b + c) + 1", "abs(b)", "a", "c + a + 1"], ["b != 0", "abs(b) != c", "a != c", "abs(a + b + c) + 1 != c"],
      ["f(x) = {a}x² {if:b < 0|− {=-b}|+ {b}}x {if:c < 0|− {=-c}|+ {c}} fonksiyonunun grafiği y eksenini (0, m) noktasında kesiyor (şekil). m kaçtır?", "The graph of f(x) = {a}x² {if:b < 0|− {=-b}|+ {b}}x {if:c < 0|− {=-c}|+ {c}} meets the y-axis at (0, m) (figure). What is m?", "Der Graph von f(x) = {a}x² {if:b < 0|− {=-b}|+ {b}}x {if:c < 0|− {=-c}|+ {c}} schneidet die y-Achse in (0, m) (Abbildung). Wie groß ist m?"],
      [["y ekseninde x = 0: m = f(0) = {c}", "On the y-axis x = 0: m = f(0) = {c}", "Auf der y-Achse ist x = 0: m = f(0) = {c}"], ["m = {y}", "m = {y}", "m = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -6, x1: 6, y0: Math.min(-2, Math.floor(u.c - (u.b * u.b) / (4 * u.a)) - 1), y1: Math.max(u.c + 3, 4), izgara: false, egriler: [{ f: (x) => u.a * x * x + u.b * x + u.c }], noktalar: [{ x: 0, y: u.c, ad: "(0, m)", dx: 8, dy: 4 }] }) }),
    // 4: simetri ekseni ve eşit değerler
    K({ h: ar(0, 3), t: ar(1, 3), v: ar(2, 7) }, "h + t", ["abs(h - t) + 1", "h + 2 * t", "t + 5", "h + t + 2"], ["abs(h - t) + 1 != h + t"],
      ["Şekildeki parabolün simetri ekseni x = {h} doğrusudur. f({=h-t}) = {v} olduğuna göre f(x) = {v} eşitliğini sağlayan öteki x değeri kaçtır?", "The axis of symmetry of the parabola in the figure is the line x = {h}. Given f({=h-t}) = {v}, what is the other value of x with f(x) = {v}?", "Die Symmetrieachse der Parabel in der Abbildung ist die Gerade x = {h}. Mit f({=h-t}) = {v}: Welcher andere x-Wert erfüllt f(x) = {v}?"],
      [["Eşit değerli iki nokta eksene eşit uzaklıktadır: {=h-t}, eksenden {t} birim solda", "Two points with the same value are equally far from the axis: {=h-t} is {t} units to the left", "Zwei Punkte mit gleichem Wert liegen gleich weit von der Achse: {=h-t} liegt {t} Einheiten links"], ["Öteki nokta {t} birim sağda: x = {y}", "The other is {t} units to the right: x = {y}", "Der andere liegt {t} Einheiten rechts: x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -4, x1: 8, y0: -2, y1: 9, izgara: false, dikey: [u.h], egriler: [{ f: (x) => (u.v / (u.t * u.t)) * (x - u.h) ** 2 }], noktalar: [{ x: u.h - u.t, y: u.v, ad: "(" + f.n(u.h - u.t) + ", " + u.v + ")", a: "end", dx: -8 }, { x: u.h + u.t, y: u.v, ad: "?", dx: 8 }] }) }),
    // 5: tepe noktasından azalan-artan sınırı
    K({ h: ar(1, 5), k: ar(1, 4) }, "h", ["k", "h + 1", "2 * h", "h + k"], ["h != k"],
      ["Şekilde y = f(x) = −(x − a)² + b grafiği şekilde verilmiştir. f fonksiyonu hangi x değerinde artmayı bırakıp azalmaya başlar?", "The graph of y = f(x) = −(x − a)² + b is shown in the figure. At which value of x does f stop increasing and start decreasing?", "Die Abbildung zeigt den Graphen von y = f(x) = −(x − a)² + b. Bei welchem x-Wert hört f auf zu steigen und beginnt zu fallen?"],
      [["Aşağı açılan parabol tepe noktasına kadar artar, sonra azalır.", "A downward parabola increases up to the vertex and then decreases.", "Eine nach unten geöffnete Parabel steigt bis zum Scheitel und fällt dann."], ["Tepe noktasının apsisi: x = {y}", "The vertex has x = {y}", "Der Scheitel hat x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -2, x1: 8, y0: -6, y1: 6, egriler: [{ f: (x) => -((x - u.h) ** 2) + u.k }], noktalar: [{ x: u.h, y: u.k }] }) }),
  ]);

  kalip("mat-10-karekok-rasyonel-kolay", "mat-fonksiyon", 10, 1, [
    // 1: karekök fonksiyonunda değer
    K({ a: ar(1, 6), m: ar(1, 5), b: ar(1, 6) }, "m + b", ["m * m + b", "m", "m + b + 1", "a + b"], ["a != m", "a + b != m + b"],
      ["f(x) = √(x − {a}) + {b} fonksiyonunun grafiği şekilde verilmiştir. f({=a+m*m}) kaçtır?", "The graph of f(x) = √(x − {a}) + {b} is shown in the figure. What is f({=a+m*m})?", "Die Abbildung zeigt den Graphen von f(x) = √(x − {a}) + {b}. Wie groß ist f({=a+m*m})?"],
      [["f({=a+m*m}) = √({=a+m*m} − {a}) + {b} = √{=m*m} + {b}", "f({=a+m*m}) = √({=a+m*m} − {a}) + {b} = √{=m*m} + {b}", "f({=a+m*m}) = √({=a+m*m} − {a}) + {b} = √{=m*m} + {b}"], ["= {m} + {b} = {y}", "= {m} + {b} = {y}", "= {m} + {b} = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: 32, y0: -1, y1: 12, izgara: false, egriler: [{ f: (x) => Math.sqrt(x - u.a) + u.b, a: u.a, bas: true }], noktalar: [{ x: u.a + u.m * u.m, y: u.m + u.b, ad: "?" }] }) }),
    // 2: karekök fonksiyonunun tanım kümesinin en küçük elemanı
    K({ a: ar(2, 8), c: v(2, 3) }, "a", ["a + c", "c", "a - 1", "2 * a"], ["a != c", "a - 1 > 0"],
      ["Şekilde f(x) = √({c}x − {=c*a}) fonksiyonunun grafiği verilmiştir. f'nin tanımlı olduğu en küçük x değeri kaçtır?", "The graph of f(x) = √({c}x − {=c*a}) is shown in the figure. What is the least value of x for which f is defined?", "Die Abbildung zeigt den Graphen von f(x) = √({c}x − {=c*a}). Was ist der kleinste x-Wert, für den f definiert ist?"],
      [["Kök içi negatif olamaz: {c}x − {=c*a} ≥ 0", "The expression under the root cannot be negative: {c}x − {=c*a} ≥ 0", "Der Radikand darf nicht negativ sein: {c}x − {=c*a} ≥ 0"], ["x ≥ {a}; en küçük x = {y}", "x ≥ {a}; the least x is {y}", "x ≥ {a}; das kleinste x ist {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: 14, y0: -1, y1: 8, izgara: false, dikey: [u.a], egriler: [{ f: (x) => Math.sqrt(u.c * x - u.c * u.a), a: u.a, bas: true }], noktalar: [{ x: u.a, y: 0, ad: "x = ?", dx: -4, dy: 16 }] }) }),
    // 3: rasyonel fonksiyonun tanımsız olduğu değer
    K({ a: ar(1, 5), b: ar(1, 9), c: ar(1, 7) }, "c", ["a", "b", "c + a", "b - a"], ["c != a", "c != b", "b - a > 0", "b != c + a"],
      ["f(x) = ({a}x + {b}) / (x − {c}) fonksiyonunun grafiği şekilde verilmiştir; kesikli dikey doğru grafiğin yaklaştığı ama kesmediği doğrudur. f'nin tanımlı olmadığı x değeri kaçtır?", "The graph of f(x) = ({a}x + {b}) / (x − {c}) is shown; the dashed vertical line is approached but never met by the graph (figure). For which value of x does f have no value?", "Die Abbildung zeigt den Graphen von f(x) = ({a}x + {b}) / (x − {c}); der Graph nähert sich der gestrichelten senkrechten Geraden, trifft sie aber nie. Für welchen x-Wert ist f nicht definiert?"],
      [["Payda sıfır olamaz: x − {c} = 0", "The denominator cannot be zero: x − {c} = 0", "Der Nenner darf nicht null sein: x − {c} = 0"], ["x = {y} için f tanımsızdır", "f has no value for x = {y}", "f ist für x = {y} nicht definiert"]],
      { figure: (u, f) => duzlem(f, { x0: -4, x1: 12, y0: -8, y1: 14, izgara: false, dikey: [u.c], yatay: [u.a], egriler: [{ f: (x) => (u.a * x + u.b) / (x - u.c), b: u.c - 0.05 }, { f: (x) => (u.a * x + u.b) / (x - u.c), a: u.c + 0.05 }], noktalar: [{ x: u.c, y: 0, ad: "?", dx: 6, dy: 16 }] }) }),
    // 4: paylaşılan kira, k / x modeli
    K({ k: v(3600, 4800, 6000, 7200), n: v(3, 4, 5, 6, 8) }, "k / n", ["k / (n + 1)", "k / (n - 1)", "k * n / 10", "k / n + 200"], ["k % n == 0", "k % (n + 1) == 0", "k % (n - 1) == 0", "k / (n - 1) != k / n + 200"],
      ["Bir grup arkadaş {k} TL'lik bir yazlık kirasını eşit paylaşacaktır. Kişi başına düşen pay P(x) = {k} / x fonksiyonuyla hesaplanıyor; x kişi sayısıdır (şekil). {n} kişi paylaşırsa kişi başına kaç TL düşer?", "A group of friends will share the {k} TL rent of a holiday house equally. The share per person is P(x) = {k} / x, where x is the number of people (figure). How many TL does each pay if {n} people share?", "Eine Gruppe von Freunden teilt die Miete von {k} TL für ein Ferienhaus gleichmäßig. Der Anteil pro Person ist P(x) = {k} / x, x ist die Personenzahl (Abbildung). Wie viel TL zahlt jeder, wenn {n} Personen teilen?"],
      [["P({n}) = {k} / {n}", "P({n}) = {k} / {n}", "P({n}) = {k} / {n}"], ["= {y} TL", "= {y} TL", "= {y} TL"]],
      { figure: (u, f) => { const s = f.svg(300, 240), m = 34, X = (x) => m + (x / 10) * (300 - m - 12), Y = (y) => 240 - 26 - (y / u.k) * (240 - 50), p = []; for (let i = 0; i <= 100; i++) { const x = 1 + (i / 100) * 9; p.push([X(x), Y(u.k / x)]); } s.add(f.arrow(X(0), Y(0), 294, Y(0), "ln", 7), f.arrow(X(0), Y(0), X(0), 14, "ln", 7), f.polyline(p, "plot"), et(f, 290, Y(0) - 8, d3(f, "kişi", "people", "Personen"), { size: 11, cls: "mut", a: "end" }), et(f, X(0) + 6, 18, "TL", { size: 11, cls: "mut", a: "start" })); for (let x = 1; x <= 10; x++) { s.add(f.dot(X(x), Y(u.k / x), x === u.n ? 3.4 : 2.2), et(f, X(x), Y(0) + 14, String(x), { size: 10, cls: "mut" })); } s.add(et(f, X(u.n) + 6, Y(u.k / u.n) - 8, "?", { size: 12, cls: "b", a: "start" }), et(f, X(1) + 6, Y(u.k) + 4, u.k + " TL", { size: 11, a: "start", halo: true })); return s; } }),
    // 5: rasyonel fonksiyonda değerden girdiye
    K({ a: ar(1, 5), t: ar(2, 6), q: ar(1, 4), b: "t * q" }, "t", ["q", "a + 1", "t + 1", "b"], ["t != q", "t != a + 1", "b != t + 1"],
      ["Şekilde f(x) = {a} + {b} / x fonksiyonunun x > 0 için grafiği verilmiştir. Grafikte işaretlenen noktada f(x) = {=a+q} olduğuna göre bu noktanın x değeri kaçtır?", "The figure shows the graph of f(x) = {a} + {b} / x for x > 0. At the marked point f(x) = {=a+q}. What is the x-value of this point?", "Die Abbildung zeigt den Graphen von f(x) = {a} + {b} / x für x > 0. Im markierten Punkt ist f(x) = {=a+q}. Welchen x-Wert hat dieser Punkt?"],
      [["{a} + {b} / x = {=a+q} ⇒ {b} / x = {q}", "{a} + {b} / x = {=a+q} ⇒ {b} / x = {q}", "{a} + {b} / x = {=a+q} ⇒ {b} / x = {q}"], ["x = {b} / {q} = {y}", "x = {b} / {q} = {y}", "x = {b} / {q} = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: 12, y0: -1, y1: 14, izgara: false, yatay: [u.a], egriler: [{ f: (x) => u.a + u.b / x, a: 0.15 }], noktalar: [{ x: u.t, y: u.a + u.q, ad: "(?, " + (u.a + u.q) + ")" }] }) }),
  ]);

  kalip("mat-10-grafik-donusum-kolay", "mat-fonksiyon", 10, 1, [
    // 1: yukarı öteleme
    K({ a: ar(-4, 4), b: ar(1, 5), k: ar(1, 5) }, "b + k", ["b", "b - k + 10", "a + k + 10", "b * k"], ["a != 0", "b * k != b + k", "b - k + 10 != b + k", "a + k + 10 != b + k"],
      ["Şekilde y = f(x) fonksiyonunun grafiği verilmiştir; grafik A({a}, {b}) noktasından geçiyor. y = f(x) + {k} fonksiyonunun grafiği ({a}, m) noktasından geçtiğine göre m kaçtır?", "The figure shows the graph of y = f(x), which passes through A({a}, {b}). The graph of y = f(x) + {k} passes through ({a}, m). What is m?", "Die Abbildung zeigt den Graphen von y = f(x), der durch A({a}, {b}) verläuft. Der Graph von y = f(x) + {k} verläuft durch ({a}, m). Wie groß ist m?"],
      [["f(x) + {k} grafiği f'nin grafiğinin {k} birim yukarı ötelenmişidir.", "The graph of f(x) + {k} is the graph of f shifted {k} units up.", "Der Graph von f(x) + {k} ist der um {k} nach oben verschobene Graph von f."], ["m = {b} + {k} = {y}", "m = {b} + {k} = {y}", "m = {b} + {k} = {y}"]],
      { figure: (u, f) => duzlem(f, { y0: -3, y1: 11, egriler: [{ f: (x) => u.b + 0.3 * (x - u.a) ** 2 - 0.2 * (x - u.a) }, { f: (x) => u.b + u.k + 0.3 * (x - u.a) ** 2 - 0.2 * (x - u.a), cls: "dash" }], noktalar: [{ x: u.a, y: u.b, ad: "A" }, { x: u.a, y: u.b + u.k, ad: "(" + f.n(u.a) + ", m)" }] }) }),
    // 2: sağa öteleme ve tepe noktası
    K({ h: ar(-3, 3), k: ar(1, 5), c: ar(1, 5) }, "h + c", ["h - c + 8", "h", "c", "k + c"], ["h + c > 0", "h != 0", "h - c + 8 != h + c", "k + c != h + c", "h != c"],
      ["Şekildeki y = f(x) parabolünün tepe noktası T({h}, {k}) dir. y = f(x − {c}) fonksiyonunun grafiğinin tepe noktasının apsisi kaçtır?", "The vertex of the parabola y = f(x) in the figure is T({h}, {k}). What is the x-coordinate of the vertex of the graph of y = f(x − {c})?", "Der Scheitel der Parabel y = f(x) in der Abbildung ist T({h}, {k}). Welche x-Koordinate hat der Scheitel des Graphen von y = f(x − {c})?"],
      [["f(x − {c}) grafiği f'nin grafiğinin {c} birim sağa ötelenmişidir.", "The graph of f(x − {c}) is the graph of f shifted {c} units to the right.", "Der Graph von f(x − {c}) ist der um {c} nach rechts verschobene Graph von f."], ["Yeni tepe: ({=h+c}, {k}); apsis {y}", "New vertex: ({=h+c}, {k}); x = {y}", "Neuer Scheitel: ({=h+c}, {k}); x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -6, x1: 9, y0: -2, y1: 10, egriler: [{ f: (x) => (x - u.h) ** 2 + u.k }], noktalar: [{ x: u.h, y: u.k, ad: "T" }] }) }),
    // 3: x eksenine göre yansıma
    K({ a: ar(1, 5), b: ar(1, 6) }, "b", ["b + 1", "a", "a + b", "2 * b"], ["a != b", "2 * b != a + b"],
      ["Şekilde y = f(x) fonksiyonunun grafiği verilmiştir; grafik B({a}, −{b}) noktasından geçiyor. y = −f(x) fonksiyonunun grafiği ({a}, n) noktasından geçtiğine göre n kaçtır?", "The figure shows the graph of y = f(x), which passes through B({a}, −{b}). The graph of y = −f(x) passes through ({a}, n). What is n?", "Die Abbildung zeigt den Graphen von y = f(x), der durch B({a}, −{b}) verläuft. Der Graph von y = −f(x) verläuft durch ({a}, n). Wie groß ist n?"],
      [["−f(x) grafiği f'nin grafiğinin x eksenine göre yansımasıdır.", "The graph of −f(x) is the reflection of the graph of f in the x-axis.", "Der Graph von −f(x) ist das Spiegelbild des Graphen von f an der x-Achse."], ["n = −(−{b}) = {y}", "n = −(−{b}) = {y}", "n = −(−{b}) = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -2, x1: 8, y0: -8, y1: 8, egriler: [{ f: (x) => -u.b + 0.5 * (x - u.a) * (x - u.a) * (x > u.a ? 0.6 : 0.3) + 0.4 * (x - u.a) }, { f: (x) => u.b - 0.5 * (x - u.a) * (x - u.a) * (x > u.a ? 0.6 : 0.3) - 0.4 * (x - u.a), cls: "dash" }], noktalar: [{ x: u.a, y: -u.b, ad: "B", dy: 14 }, { x: u.a, y: u.b, ad: "(" + u.a + ", n)" }] }) }),
    // 4: aşağı ötelemede y eksenini kestiği nokta
    K({ m: ar(4, 10), k: ar(1, 3) }, "m - k", ["m + k", "m", "k", "m - 2 * k"], ["m - 2 * k > 0", "m - k != k"],
      ["Şekildeki y = f(x) grafiği y eksenini (0, {m}) noktasında kesiyor. y = f(x) − {k} fonksiyonunun grafiği y eksenini hangi ordinatlı noktada keser?", "The graph of y = f(x) in the figure meets the y-axis at (0, {m}). At what y-value does the graph of y = f(x) − {k} meet the y-axis?", "Der Graph von y = f(x) in der Abbildung schneidet die y-Achse in (0, {m}). Bei welchem y-Wert schneidet der Graph von y = f(x) − {k} die y-Achse?"],
      [["f(0) = {m}", "f(0) = {m}", "f(0) = {m}"], ["Yeni grafik: f(0) − {k} = {y}", "New graph: f(0) − {k} = {y}", "Neuer Graph: f(0) − {k} = {y}"]],
      { figure: (u, f) => duzlem(f, { y0: -3, y1: 12, egriler: [{ f: (x) => u.m - 0.6 * x - 0.15 * x * x }], noktalar: [{ x: 0, y: u.m, ad: "(0, " + u.m + ")" }] }) }),
    // 5: dikey uzama
    K({ a: ar(-4, 4), b: ar(1, 6), c: v(2, 3, 4) }, "c * b", ["b + c", "b", "c * b + 1", "c * (b + 1)"], ["a != 0", "b + c != c * b"],
      ["Şekilde y = f(x) fonksiyonunun grafiği verilmiştir ve f({a}) = {b} tür. y = {c} · f(x) fonksiyonunun x = {a} için değeri kaçtır?", "The figure shows the graph of y = f(x), and f({a}) = {b}. What is the value of y = {c} · f(x) at x = {a}?", "Die Abbildung zeigt den Graphen von y = f(x), und f({a}) = {b}. Welchen Wert hat y = {c} · f(x) bei x = {a}?"],
      [["{c} · f(x) grafiğinde her ordinat {c} katına çıkar.", "In the graph of {c} · f(x) every y-value is multiplied by {c}.", "Im Graphen von {c} · f(x) wird jeder y-Wert mit {c} multipliziert."], ["{c} · f({a}) = {c} · {b} = {y}", "{c} · f({a}) = {c} · {b} = {y}", "{c} · f({a}) = {c} · {b} = {y}"]],
      { figure: (u, f) => duzlem(f, { y0: -2, y1: 10, egriler: [{ f: (x) => u.b + 0.5 * Math.sin((x - u.a) / 1.5) * 2 - 0.05 * (x - u.a) ** 2 }], noktalar: [{ x: u.a, y: u.b, ad: "(" + f.n(u.a) + ", " + u.b + ")" }] }) }),
  ]);

  kalip("mat-10-fonksiyon-model-kolay", "mat-fonksiyon", 10, 1, [
    // 1: dikdörtgen bahçenin alanı
    K({ P: v(20, 24, 28, 30, 36), x: ar(2, 12) }, "x * (P / 2 - x)", ["x * P / 2", "2 * x + P", "(P / 2 - x) * (P / 2 - x)", "x * (P - x)"], ["x < P / 2", "x != P / 4", "x * (P / 2 - x) != (P / 2 - x) * (P / 2 - x)"],
      ["Çevresi {P} m olan dikdörtgen biçimli bir bahçenin bir kenarı x m'dir. Bahçenin alanı A(x) = x({=P/2} − x) fonksiyonuyla hesaplanıyor (şekil). A({x}) kaç m²'dir?", "A rectangular garden with perimeter {P} m has one side of x m. Its area is A(x) = x({=P/2} − x) (figure). What is A({x}), in m²?", "Ein rechteckiger Garten mit dem Umfang {P} m hat eine Seite von x m. Seine Fläche ist A(x) = x({=P/2} − x) (Abbildung). Wie groß ist A({x}), in m²?"],
      [["Öteki kenar {=P/2} − {x} = {=P/2-x} m", "The other side is {=P/2} − {x} = {=P/2-x} m", "Die andere Seite ist {=P/2} − {x} = {=P/2-x} m"], ["A({x}) = {x} · {=P/2-x} = {y} m²", "A({x}) = {x} · {=P/2-x} = {y} m²", "A({x}) = {x} · {=P/2-x} = {y} m²"]],
      { figure: (u, f) => { const s = f.svg(300, 200), w = 200 * (u.x / (u.P / 2)), h = 200 - w; s.add(f.rect(130, 40, Math.max(40, w), Math.max(40, Math.min(120, h)), "liq"), f.rect(130, 40, Math.max(40, w), Math.max(40, Math.min(120, h)), "ln"), et(f, 130 + Math.max(40, w) / 2, 32, "x m", { size: 12, cls: "b" }), et(f, 122, 40 + Math.max(40, Math.min(120, h)) / 2 + 4, "(" + u.P / 2 + " − x) m", { size: 12, cls: "b", a: "end" }), et(f, 150, 190, dil(f, "Çevre = " + u.P + " m", "Perimeter = " + u.P + " m", "Umfang = " + u.P + " m"), { size: 11, cls: "mut" })); return s; } }),
    // 2: fren mesafesi
    K({ v: v(30, 40, 50, 60, 70, 80, 90, 100) }, "v * v / 100", ["v / 10", "v * v / 50", "v * v / 200", "2 * v / 5"], ["v * v / 200 != v / 10", "2 * v / 5 != v * v / 100"],
      ["Kuru yolda bir otomobilin fren mesafesi yaklaşık d(v) = v² / 100 metre olarak modellenir; v, km/sa cinsinden hızdır (şekil). Saatte {v} km hızla giden otomobilin fren mesafesi kaç metredir?", "On a dry road a car's braking distance is modelled as about d(v) = v² / 100 metres, where v is the speed in km/h (figure). What is the braking distance at {v} km/h, in metres?", "Auf trockener Straße wird der Bremsweg eines Autos mit etwa d(v) = v² / 100 Metern modelliert, v ist die Geschwindigkeit in km/h (Abbildung). Wie lang ist der Bremsweg bei {v} km/h, in Metern?"],
      [["d({v}) = {v}² / 100 = {=v*v} / 100", "d({v}) = {v}² / 100 = {=v*v} / 100", "d({v}) = {v}² / 100 = {=v*v} / 100"], ["= {y} m", "= {y} m", "= {y} m"]],
      { figure: (u, f) => { const s = f.svg(300, 230), X = (x) => 40 + x * 2.4, Y = (y) => 200 - y * 1.6, p = []; for (let x = 0; x <= 110; x += 2) p.push([X(x), Y((x * x) / 100)]); s.add(f.arrow(X(0), Y(0), 294, Y(0), "ln", 7), f.arrow(X(0), Y(0), X(0), 16, "ln", 7), f.polyline(p, "plot"), f.line(X(u.v), Y(0), X(u.v), Y((u.v * u.v) / 100), "dash"), f.dot(X(u.v), Y((u.v * u.v) / 100), 3.2), et(f, X(u.v), Y(0) + 14, String(u.v), { size: 10 }), et(f, X(u.v) - 6, Y((u.v * u.v) / 100) - 8, "?", { size: 12, cls: "b", a: "end" }), et(f, 290, Y(0) - 8, "km/sa", { size: 11, cls: "mut", a: "end" }), et(f, X(0) + 6, 20, "d (m)", { size: 11, cls: "mut", a: "start" })); return s; } }),
    // 3: düşme süresi, karekök modeli
    K({ t: ar(1, 6) }, "t", ["t + 1", "5 * t", "t * t", "2 * t"], ["t * t != 2 * t", "t != 1"],
      ["Bir taşın h metre yükseklikten yere düşme süresi yaklaşık t(h) = √(h / 5) saniye olarak modellenir (şekil). {=5*t*t} m yükseklikten bırakılan taş kaç saniyede yere düşer?", "The time for a stone to fall from a height of h metres is modelled as about t(h) = √(h / 5) seconds (figure). In how many seconds does a stone dropped from {=5*t*t} m reach the ground?", "Die Fallzeit eines Steins aus h Metern Höhe wird mit etwa t(h) = √(h / 5) Sekunden modelliert (Abbildung). Nach wie vielen Sekunden erreicht ein aus {=5*t*t} m fallengelassener Stein den Boden?"],
      [["t({=5*t*t}) = √({=5*t*t} / 5) = √{=t*t}", "t({=5*t*t}) = √({=5*t*t} / 5) = √{=t*t}", "t({=5*t*t}) = √({=5*t*t} / 5) = √{=t*t}"], ["= {y} s", "= {y} s", "= {y} s"]],
      { figure: (u, f) => { const s = f.svg(300, 230), H = 5 * u.t * u.t, top = 30, yer = 200, yk = top + 10; s.add(f.rect(40, yer, 220, 8, "liq2"), f.line(40, yer, 260, yer, "ln"), f.line(110, yk, 110, yer, "dash"), f.circle(110, yk, 7, "liq"), f.circle(110, yk, 7, "ln"), f.arrow(130, yk + 10, 130, yer - 10, "ln", 7), et(f, 138, (yk + yer) / 2, H + " m", { size: 12, cls: "b", a: "start" }), et(f, 200, (yk + yer) / 2 + 20, "t = ?", { size: 12, a: "start" }), et(f, 110, 18, "t(h) = √(h / 5)", { size: 11, cls: "mut" })); return s; } }),
    // 4: ortalama maliyet, rasyonel model
    K({ F: v(200, 300, 400, 600), c: ar(2, 10), n: v(10, 20, 25, 40, 50) }, "(F + c * n) / n", ["F / n", "c", "F + c * n", "(F + c * n) / n + c"], ["F % n == 0"],
      ["Bir atölyede magnet üretiminin sabit gideri {F} TL, her magnetin malzeme gideri {c} TL'dir. x magnet üretildiğinde magnet başına ortalama gider O(x) = ({F} + {c}x) / x TL'dir (şekil). {n} magnet üretilirse magnet başına ortalama gider kaç TL olur?", "A workshop has fixed costs of {F} TL for making magnets, and each magnet costs {c} TL in materials. When x magnets are made, the average cost per magnet is O(x) = ({F} + {c}x) / x TL (figure). What is the average cost per magnet if {n} are made?", "Eine Werkstatt hat für Magnete fixe Kosten von {F} TL, und jeder Magnet kostet {c} TL Material. Bei x Magneten betragen die Durchschnittskosten O(x) = ({F} + {c}x) / x TL (Abbildung). Wie hoch sind sie bei {n} Magneten?"],
      [["O({n}) = ({F} + {c} · {n}) / {n} = {=F+c*n} / {n}", "O({n}) = ({F} + {c} · {n}) / {n} = {=F+c*n} / {n}", "O({n}) = ({F} + {c} · {n}) / {n} = {=F+c*n} / {n}"], ["= {y} TL", "= {y} TL", "= {y} TL"]],
      { figure: (u, f) => { const s = f.svg(300, 230), X = (x) => 40 + x * 4.6, top = u.F / 5 + u.c, Y = (y) => 200 - (y / top) * 170, p = []; for (let x = 5; x <= 55; x += 0.5) p.push([X(x), Y((u.F + u.c * x) / x)]); s.add(f.arrow(X(0), Y(0), 294, Y(0), "ln", 7), f.arrow(X(0), Y(0), X(0), 16, "ln", 7), f.polyline(p, "plot"), f.line(X(0), Y(u.c), 290, Y(u.c), "dash"), et(f, X(0) + 6, Y(u.c) - 6, u.c + " TL", { size: 10, cls: "mut", a: "start" }), f.line(X(u.n), Y(0), X(u.n), Y((u.F + u.c * u.n) / u.n), "dash"), f.dot(X(u.n), Y((u.F + u.c * u.n) / u.n), 3.2), et(f, X(u.n), Y(0) + 14, String(u.n), { size: 10 }), et(f, X(u.n) + 6, Y((u.F + u.c * u.n) / u.n) - 8, "?", { size: 12, cls: "b", a: "start" }), et(f, 290, Y(0) - 8, d3(f, "adet", "magnets", "Stück"), { size: 11, cls: "mut", a: "end" }), et(f, X(0) + 6, 20, "TL", { size: 11, cls: "mut", a: "start" })); return s; } }),
    // 5: paylaşılan yol, k / x
    K({ L: v(12, 24, 36, 48, 60), n: v(2, 3, 4, 6) }, "L / n", ["L * n", "L / n + n", "L - n", "L / (n + 1)"], ["L % n == 0", "L % (n + 1) == 0", "L / n + n != L - n"],
      ["{L} km'lik bir bayrak koşusu yolu, takımdaki koşucular arasında eşit bölünüyor. Kişi başına düşen yol Y(x) = {L} / x km'dir; x koşucu sayısıdır (şekil). Takımda {n} koşucu varsa her biri kaç km koşar?", "A {L} km relay route is divided equally among the runners of a team. Each runner's distance is Y(x) = {L} / x km, where x is the number of runners (figure). If the team has {n} runners, how many km does each run?", "Eine {L} km lange Staffelstrecke wird gleichmäßig auf die Läufer eines Teams verteilt. Jeder läuft Y(x) = {L} / x km, x ist die Zahl der Läufer (Abbildung). Wie viele km läuft jeder bei {n} Läufern?"],
      [["Y({n}) = {L} / {n}", "Y({n}) = {L} / {n}", "Y({n}) = {L} / {n}"], ["= {y} km", "= {y} km", "= {y} km"]],
      { figure: (u, f) => { const s = f.svg(300, 120), x0 = 24, x1 = 276; s.add(f.line(x0, 60, x1, 60, "ln")); for (let i = 0; i <= u.n; i++) { const x = x0 + ((x1 - x0) * i) / u.n; s.add(f.line(x, 52, x, 68, "ln")); if (i < u.n) s.add(et(f, x + (x1 - x0) / u.n / 2, 48, i === 0 ? "?" : "", { size: 12, cls: "b" }), f.dot(x + 6, 60, 3)); } s.add(et(f, 150, 92, u.L + " km, " + u.n + dil(f, " koşucu", " runners", " Läufer"), { size: 11, cls: "mut" }), et(f, x0, 108, dil(f, "başlangıç", "start", "Start"), { size: 10, cls: "mut", a: "start" }), et(f, x1, 108, dil(f, "bitiş", "finish", "Ziel"), { size: 10, cls: "mut", a: "end" })); return s; } }),
  ]);

  kalip("mat-10-fonksiyon-tablo-kolay", "mat-fonksiyon", 10, 1, [
    // 1: tablodan ikinci dereceden fonksiyonun değeri
    K({ c: ar(1, 9), x: ar(4, 6) }, "x * x + c", ["x * x", "2 * x + c", "x * x + c + 1", "(x + c) * x"], ["(x + c) * x != x * x + c"],
      ["f(x) = x² + c fonksiyonunun bazı değerleri tabloda verilmiştir (şekil). f({x}) kaçtır?", "Some values of f(x) = x² + c are in the table (figure). What is f({x})?", "Einige Werte von f(x) = x² + c stehen in der Tabelle (Abbildung). Wie groß ist f({x})?"],
      [["f(0) = c = {c}", "f(0) = c = {c}", "f(0) = c = {c}"], ["f({x}) = {x}² + {c} = {y}", "f({x}) = {x}² + {c} = {y}", "f({x}) = {x}² + {c} = {y}"]],
      { figure: (u, f) => tablo(f, [["x", 0, 1, 2, 3, u.x], ["f(x)", u.c, 1 + u.c, 4 + u.c, 9 + u.c, "?"]], { ilk: 60, en: 44 }) }),
    // 2: tablodan karekök fonksiyonunun girdisi
    K({ a: ar(1, 6), k: ar(3, 6) }, "k * k + a", ["k + a", "k * k", "k * k - a", "(k + 1) * (k + 1) + a"], ["k * k - a > 0", "k + a != k * k - a"],
      ["f(x) = √(x − {a}) fonksiyonunun bazı değerleri tabloda verilmiştir (şekil). f(x) = {k} olan x değeri kaçtır?", "Some values of f(x) = √(x − {a}) are in the table (figure). For which x is f(x) = {k}?", "Einige Werte von f(x) = √(x − {a}) stehen in der Tabelle (Abbildung). Für welches x gilt f(x) = {k}?"],
      [["√(x − {a}) = {k} ⇒ x − {a} = {=k*k}", "√(x − {a}) = {k} ⇒ x − {a} = {=k*k}", "√(x − {a}) = {k} ⇒ x − {a} = {=k*k}"], ["x = {y}", "x = {y}", "x = {y}"]],
      { figure: (u, f) => tablo(f, [["x", u.a, u.a + 1, u.a + 4, u.a + 9, "?"], ["f(x)", 0, 1, 2, 3, u.k]], { ilk: 60, en: 44 }) }),
    // 3: tablodan rasyonel fonksiyonun sabiti
    K({ k: v(12, 24, 36, 48, 60), x: v(2, 3, 4, 6) }, "k / x", ["k / (x + 1)", "k * x", "k / x + 1", "k - x"], ["k % x == 0", "k % (x + 1) == 0", "k / x + 1 != k / (x + 1)"],
      ["Bir musluktan akan suyla bir depo x saatte doluyorsa musluğun saatlik akışı A(x) = k / x ton olur. Tabloda x = 1 için akış verilmiştir (şekil). Depo {x} saatte dolarsa saatte kaç ton su akar?", "If a tank fills in x hours from a tap, the flow is A(x) = k / x tonnes per hour. The table gives the flow for x = 1 (figure). How many tonnes per hour flow if the tank fills in {x} hours?", "Füllt ein Hahn einen Tank in x Stunden, beträgt der Durchfluss A(x) = k / x Tonnen pro Stunde. Die Tabelle nennt den Wert für x = 1 (Abbildung). Wie viele Tonnen pro Stunde fließen, wenn der Tank in {x} Stunden voll ist?"],
      [["A(1) = k = {k}", "A(1) = k = {k}", "A(1) = k = {k}"], ["A({x}) = {k} / {x} = {y} ton", "A({x}) = {k} / {x} = {y} tonnes", "A({x}) = {k} / {x} = {y} Tonnen"]],
      { figure: (u, f) => tablo(f, [[d3(f, "x (saat)", "x (hours)", "x (Std.)"), 1, u.x], [d3(f, "A(x) (ton)", "A(x) (t)", "A(x) (t)"), u.k, "?"]], { ilk: 96, en: 50 }) }),
    // 4: doğrusal olmayan tabloda farkların farkı
    K({ a: v(1, 2, 3), b: ar(1, 5), c: ar(1, 9) }, "a * 16 + b * 4 + c", ["a * 9 + b * 3 + c", "a * 16 + c", "a * 16 + b * 4 + c + 2 * a", "a * 25 + b * 5 + c"], [],
      ["f(x) = ax² + bx + c fonksiyonunun x = 0, 1, 2, 3 için değerleri tabloda verilmiştir (şekil). Ardışık değerlerin farkları her adımda aynı miktarda arttığına göre f(4) kaçtır?", "The values of f(x) = ax² + bx + c for x = 0, 1, 2, 3 are in the table (figure). The differences of consecutive values grow by the same amount each step. What is f(4)?", "Die Werte von f(x) = ax² + bx + c für x = 0, 1, 2, 3 stehen in der Tabelle (Abbildung). Die Differenzen aufeinanderfolgender Werte wachsen jeweils um denselben Betrag. Wie groß ist f(4)?"],
      [["Farklar: {=a+b}, {=3*a+b}, {=5*a+b}; her adımda {=2*a} artıyor", "Differences: {=a+b}, {=3*a+b}, {=5*a+b}; they grow by {=2*a}", "Differenzen: {=a+b}, {=3*a+b}, {=5*a+b}; sie wachsen um {=2*a}"], ["Sonraki fark {=7*a+b}: f(4) = {=9*a+3*b+c} + {=7*a+b} = {y}", "The next difference is {=7*a+b}: f(4) = {=9*a+3*b+c} + {=7*a+b} = {y}", "Die nächste Differenz ist {=7*a+b}: f(4) = {=9*a+3*b+c} + {=7*a+b} = {y}"]],
      { figure: (u, f) => tablo(f, [["x", 0, 1, 2, 3, 4], ["f(x)", u.c, u.a + u.b + u.c, 4 * u.a + 2 * u.b + u.c, 9 * u.a + 3 * u.b + u.c, "?"], [dil(f, "fark", "difference", "Differenz"), "", u.a + u.b, 3 * u.a + u.b, 5 * u.a + u.b, "?"]], { ilk: 84, en: 44 }) }),
    // 5: tablodan ters değer
    K({ a: v(2, 3, 4, 5), b: ar(1, 9), t: ar(3, 8) }, "t", ["a * t + b", "t + 1", "a + b", "t - 1"], ["t != a + b", "t - 1 != a + b"],
      ["f(x) = {a}x + {b} fonksiyonunun bazı değerleri tabloda verilmiştir (şekil). f⁻¹({=a*t+b}) kaçtır?", "Some values of f(x) = {a}x + {b} are in the table (figure). What is f⁻¹({=a*t+b})?", "Einige Werte von f(x) = {a}x + {b} stehen in der Tabelle (Abbildung). Wie groß ist f⁻¹({=a*t+b})?"],
      [["f⁻¹({=a*t+b}) = x ⇔ f(x) = {=a*t+b}", "f⁻¹({=a*t+b}) = x ⇔ f(x) = {=a*t+b}", "f⁻¹({=a*t+b}) = x ⇔ f(x) = {=a*t+b}"], ["{a}x + {b} = {=a*t+b} ⇒ x = {y}", "{a}x + {b} = {=a*t+b} ⇒ x = {y}", "{a}x + {b} = {=a*t+b} ⇒ x = {y}"]],
      { figure: (u, f) => tablo(f, [["x", 0, 1, 2, "?"], ["f(x)", u.b, u.a + u.b, 2 * u.a + u.b, u.a * u.t + u.b]], { ilk: 60, en: 50 }) }),
  ]);

  kalip("mat-10-fonksiyon-karma-zor", "mat-fonksiyon", 10, 3, [
    // 1: parabol ile doğrunun kesişim noktaları arası
    K({ p: ar(-4, 1), q: ar(2, 6) }, "q - p", ["q + p + 8", "p * q + 20", "q", "q - p + 2"], ["q - p >= 3", "q + p + 8 != q - p", "p * q + 20 > 0"],
      ["y = x² parabolü ile y = {if:p + q == 0|0|{=p+q}}x {if:p * q > 0|− {=p*q}|+ {=-p*q}} doğrusu şekilde verilmiştir. Kesişim noktalarının apsisleri arasındaki fark (büyükten küçük) kaçtır?", "The figure shows the parabola y = x² and the line y = {if:p + q == 0|0|{=p+q}}x {if:p * q > 0|− {=p*q}|+ {=-p*q}}. What is the difference between the x-coordinates of their intersection points (larger minus smaller)?", "Die Abbildung zeigt die Parabel y = x² und die Gerade y = {if:p + q == 0|0|{=p+q}}x {if:p * q > 0|− {=p*q}|+ {=-p*q}}. Wie groß ist die Differenz der x-Koordinaten ihrer Schnittpunkte (größer minus kleiner)?"],
      [["x² = {=p+q}x − ({=p*q}) ⇒ x² − {=p+q}x + ({=p*q}) = 0", "x² = {=p+q}x − ({=p*q}) ⇒ x² − {=p+q}x + ({=p*q}) = 0", "x² = {=p+q}x − ({=p*q}) ⇒ x² − {=p+q}x + ({=p*q}) = 0"], ["(x − ({p}))(x − {q}) = 0; fark {q} − ({p}) = {y}", "(x − ({p}))(x − {q}) = 0; difference {q} − ({p}) = {y}", "(x − ({p}))(x − {q}) = 0; Differenz {q} − ({p}) = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -6, x1: 7, y0: -3, y1: 37, izgara: false, egriler: [{ f: (x) => x * x }, { f: (x) => (u.p + u.q) * x - u.p * u.q, cls: "ln" }], noktalar: [{ x: u.p, y: u.p * u.p }, { x: u.q, y: u.q * u.q }] }) }),
    // 2: rasyonel fonksiyonun tersinde değer
    K({ a: ar(1, 4), c: ar(1, 4), d: ar(1, 4), e: ar(1, 5), t: "c + d", q: "a + e", b: "q * d - a * t" }, "t", ["c", "q", "t + 1", "a + c + d + 1"], ["b != 0", "q != t", "c != t - 1", "a + c + d + 1 != q"],
      ["f(x) = ({a}x {if:b < 0|− {=-b}|+ {b}}) / (x − {c}) fonksiyonunun grafiği şekilde verilmiştir. f⁻¹({q}) kaçtır?", "The figure shows the graph of f(x) = ({a}x {if:b < 0|− {=-b}|+ {b}}) / (x − {c}). What is f⁻¹({q})?", "Die Abbildung zeigt den Graphen von f(x) = ({a}x {if:b < 0|− {=-b}|+ {b}}) / (x − {c}). Wie groß ist f⁻¹({q})?"],
      [["f⁻¹({q}) = x ⇔ f(x) = {q}: {a}x {if:b < 0|− {=-b}|+ {b}} = {q}(x − {c})", "f⁻¹({q}) = x ⇔ f(x) = {q}: {a}x {if:b < 0|− {=-b}|+ {b}} = {q}(x − {c})", "f⁻¹({q}) = x ⇔ f(x) = {q}: {a}x {if:b < 0|− {=-b}|+ {b}} = {q}(x − {c})"], ["{=q-a}x = {=q*c+b}; x = {y}", "{=q-a}x = {=q*c+b}; x = {y}", "{=q-a}x = {=q*c+b}; x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -4, x1: 12, y0: -8, y1: 14, izgara: false, dikey: [u.c], yatay: [u.a], egriler: [{ f: (x) => (u.a * x + u.b) / (x - u.c), b: u.c - 0.05 }, { f: (x) => (u.a * x + u.b) / (x - u.c), a: u.c + 0.05 }], noktalar: [{ x: u.t, y: u.q, ad: "(?, " + u.q + ")" }] }) }),
    // 3: karekök denkleminin geçerli kökü
    K({ t: ar(2, 6), b: ar(1, 4), a: "t * t - t - b" }, "t + b", ["t * t", "b", "t", "t + b + 1"], ["a > 0", "t * t != t + b", "t != b"],
      ["Şekildeki y = √(x + {a}) ve y = x − {b} grafikleri bir noktada kesişiyor. Kesişim noktasının apsisi kaçtır?", "The graphs of y = √(x + {a}) and y = x − {b} in the figure meet at one point. What is the x-coordinate of that point?", "Die Graphen von y = √(x + {a}) und y = x − {b} in der Abbildung schneiden sich in einem Punkt. Welche x-Koordinate hat dieser Punkt?"],
      [["√(x + {a}) = x − {b}; kare alınca x + {a} = (x − {b})²", "√(x + {a}) = x − {b}; squaring gives x + {a} = (x − {b})²", "√(x + {a}) = x − {b}; Quadrieren ergibt x + {a} = (x − {b})²"], ["Kökler içinden x − {b} ≥ 0 olan geçerlidir: x = {y}", "Only the root with x − {b} ≥ 0 is valid: x = {y}", "Nur die Lösung mit x − {b} ≥ 0 gilt: x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -u.a - 1, x1: u.t + u.b + 4, y0: -u.b - 1, y1: u.t + 4, izgara: false, egriler: [{ f: (x) => Math.sqrt(x + u.a), a: -u.a, bas: true }, { f: (x) => x - u.b, cls: "ln" }], noktalar: [{ x: u.t + u.b, y: u.t, ad: "?" }] }) }),
    // 4: duvar kenarında en büyük alan
    K({ k: ar(2, 10) }, "2 * k * k", ["k * k", "4 * k * k", "2 * k * k + 2 * k", "3 * k * k"], [],
      ["Bir duvarın önünde, duvar tarafı açık kalacak biçimde dikdörtgen bir tavuk kümesi {=4*k} m tel çitle çevrilecektir. Duvara dik kenar x m ise alan A(x) = x({=4*k} − 2x) olur (şekil). Kümesin alanı en çok kaç m² olabilir?", "A rectangular hen run in front of a wall is to be fenced with {=4*k} m of wire, leaving the wall side open. With x m for each side perpendicular to the wall, the area is A(x) = x({=4*k} − 2x) (figure). What is the largest possible area, in m²?", "Vor einer Mauer soll ein rechteckiger Hühnerauslauf mit {=4*k} m Draht eingezäunt werden, die Mauerseite bleibt offen. Mit x m für jede Seite senkrecht zur Mauer ist die Fläche A(x) = x({=4*k} − 2x) (Abbildung). Wie groß kann die Fläche höchstens werden, in m²?"],
      [["A(x) = −2x² + {=4*k}x; tepe noktası x = {=4*k} / 4 = {k}", "A(x) = −2x² + {=4*k}x; the vertex is at x = {=4*k} / 4 = {k}", "A(x) = −2x² + {=4*k}x; der Scheitel liegt bei x = {=4*k} / 4 = {k}"], ["A({k}) = {k} · {=2*k} = {y} m²", "A({k}) = {k} · {=2*k} = {y} m²", "A({k}) = {k} · {=2*k} = {y} m²"]],
      { figure: (u, f) => { const s = f.svg(300, 200); s.add(f.rect(30, 30, 240, 14, "liq2"), f.line(30, 44, 270, 44, "ln"), f.rect(80, 44, 140, 100, "liq"), f.polyline([[80, 44], [80, 144], [220, 144], [220, 44]], "plot"), et(f, 150, 24, dil(f, "duvar", "wall", "Mauer"), { size: 11, cls: "mut" }), et(f, 72, 98, "x", { size: 12, cls: "b", a: "end" }), et(f, 228, 98, "x", { size: 12, cls: "b", a: "start" }), et(f, 150, 162, (4 * u.k) + " − 2x", { size: 12, cls: "b" }), et(f, 150, 190, dil(f, "tel çit: " + 4 * u.k + " m", "fence: " + 4 * u.k + " m", "Zaun: " + 4 * u.k + " m"), { size: 11, cls: "mut" })); return s; } }),
    // 5: köklerinden tepe noktasının ordinatı
    K({ r: ar(-5, 1), d: v(2, 4, 6, 8) }, "d * d / 4", ["d * d / 2", "d", "d * d", "d * d / 4 + d"], ["d * d / 2 != d"],
      ["Şekilde f(x) = −x² + bx + c parabolünün grafiği verilmiştir; grafik x eksenini x = {r} ve x = {=r+d} noktalarında kesiyor. Parabolün tepe noktasının ordinatı kaçtır?", "The figure shows the parabola f(x) = −x² + bx + c; it meets the x-axis at x = {r} and x = {=r+d}. What is the y-coordinate of its vertex?", "Die Abbildung zeigt die Parabel f(x) = −x² + bx + c; sie schneidet die x-Achse bei x = {r} und x = {=r+d}. Welche y-Koordinate hat ihr Scheitel?"],
      [["f(x) = −(x − ({r}))(x − {=r+d}); tepe köklerin ortasında: x = {=r+d/2}", "f(x) = −(x − ({r}))(x − {=r+d}); the vertex is midway between the roots: x = {=r+d/2}", "f(x) = −(x − ({r}))(x − {=r+d}); der Scheitel liegt mittig: x = {=r+d/2}"], ["f({=r+d/2}) = {=d/2} · {=d/2} = {y}", "f({=r+d/2}) = {=d/2} · {=d/2} = {y}", "f({=r+d/2}) = {=d/2} · {=d/2} = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -7, x1: 9, y0: -6, y1: 18, izgara: false, egriler: [{ f: (x) => -(x - u.r) * (x - u.r - u.d) }], noktalar: [{ x: u.r, y: 0, ad: String(u.r).replace("-", "−"), dy: 14 }, { x: u.r + u.d, y: 0, ad: String(u.r + u.d).replace("-", "−"), dy: 14 }, { x: u.r + u.d / 2, y: (u.d * u.d) / 4, ad: "T" }] }) }),
  ]);

  kalip("mat-10-fonksiyon-parametre-zor", "mat-fonksiyon", 10, 3, [
    // 1: çift kök koşulundan parametre
    K({ m: ar(2, 6), c: "m * m - m" }, "m", ["m - 1", "m + 1", "2 * m", "c"], ["c != m + 1", "c != 2 * m"],
      ["m pozitif bir tam sayıdır. y = x² − 2mx + m + {c} parabolü x eksenine tek bir noktada değiyor (şekil). m kaçtır?", "m is a positive integer. The parabola y = x² − 2mx + m + {c} touches the x-axis at exactly one point (figure). What is m?", "m ist eine positive ganze Zahl. Die Parabel y = x² − 2mx + m + {c} berührt die x-Achse in genau einem Punkt (Abbildung). Wie groß ist m?"],
      [["Tek ortak nokta: Δ = 4m² − 4(m + {c}) = 0 ⇒ m² − m − {c} = 0", "One common point: Δ = 4m² − 4(m + {c}) = 0 ⇒ m² − m − {c} = 0", "Ein gemeinsamer Punkt: Δ = 4m² − 4(m + {c}) = 0 ⇒ m² − m − {c} = 0"], ["(m − {m})(m + {=m-1}) = 0; pozitif kök m = {y}", "(m − {m})(m + {=m-1}) = 0; the positive root is m = {y}", "(m − {m})(m + {=m-1}) = 0; die positive Lösung ist m = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -2, x1: 10, y0: -2, y1: 10, izgara: false, egriler: [{ f: (x) => (x - u.m) ** 2 }], noktalar: [{ x: u.m, y: 0, ad: "(m, 0)", dy: 14 }] }) }),
    // 2: en küçük değerden sabit terim
    K({ p: ar(1, 5), k: ar(1, 9) }, "k + p * p", ["k", "p * p", "k - p * p + 30", "k + 2 * p"], ["k + 2 * p != k + p * p", "k != p * p"],
      ["f(x) = x² − {=2*p}x + q fonksiyonunun alabileceği en küçük değer {k} tür (şekil). q kaçtır?", "The least value of f(x) = x² − {=2*p}x + q is {k} (figure). What is q?", "Der kleinste Wert von f(x) = x² − {=2*p}x + q ist {k} (Abbildung). Wie groß ist q?"],
      [["f(x) = (x − {p})² + q − {=p*p}; en küçük değer q − {=p*p}", "f(x) = (x − {p})² + q − {=p*p}; the least value is q − {=p*p}", "f(x) = (x − {p})² + q − {=p*p}; der kleinste Wert ist q − {=p*p}"], ["q − {=p*p} = {k} ⇒ q = {y}", "q − {=p*p} = {k} ⇒ q = {y}", "q − {=p*p} = {k} ⇒ q = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -2, x1: 8, y0: -1, y1: 20, izgara: false, yatay: [u.k], egriler: [{ f: (x) => (x - u.p) ** 2 + u.k }], noktalar: [{ x: u.p, y: u.k, ad: "y = " + u.k, dy: 16 }] }) }),
    // 3: kısıtlanmış parabolün tersi
    K({ a: ar(1, 4), b: ar(1, 5), t: ar(2, 5) }, "a + t", ["a - t + 10", "t", "a + t * t", "b + t"], ["a - t + 10 != a + t", "b + t != a + t"],
      ["x ≥ {a} için tanımlı f(x) = (x − {a})² + {b} fonksiyonunun grafiği şekilde verilmiştir. f⁻¹({=b+t*t}) kaçtır?", "The figure shows f(x) = (x − {a})² + {b}, defined for x ≥ {a}. What is f⁻¹({=b+t*t})?", "Die Abbildung zeigt f(x) = (x − {a})² + {b}, definiert für x ≥ {a}. Wie groß ist f⁻¹({=b+t*t})?"],
      [["f(x) = {=b+t*t}: (x − {a})² = {=t*t}", "f(x) = {=b+t*t}: (x − {a})² = {=t*t}", "f(x) = {=b+t*t}: (x − {a})² = {=t*t}"], ["x ≥ {a} olduğundan x − {a} = {t}; x = {y}", "Since x ≥ {a}, x − {a} = {t}; x = {y}", "Wegen x ≥ {a} ist x − {a} = {t}; x = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: 10, y0: -1, y1: 32, izgara: false, egriler: [{ f: (x) => (x - u.a) ** 2 + u.b, a: u.a, bas: true }], noktalar: [{ x: u.a + u.t, y: u.b + u.t * u.t, ad: "(?, " + (u.b + u.t * u.t) + ")", a: "end", dx: -8 }] }) }),
    // 4: rasyonel fonksiyonun grafiğinden bilinmeyen katsayı
    K({ a: ar(1, 4), c: ar(1, 4), d: ar(1, 3), q: ar(5, 12), p: "c + d" }, "q * d - a * p", ["q * d", "q - a * p", "q * d + a * p", "a * p"], ["q * d - a * p > 0", "q - a * p != q * d - a * p", "q != a"],
      ["f(x) = ({a}x + m) / (x − {c}) fonksiyonunun grafiği ({p}, {q}) noktasından geçiyor (şekil). m kaçtır?", "The graph of f(x) = ({a}x + m) / (x − {c}) passes through ({p}, {q}) (figure). What is m?", "Der Graph von f(x) = ({a}x + m) / (x − {c}) verläuft durch ({p}, {q}) (Abbildung). Wie groß ist m?"],
      [["({a} · {p} + m) / ({p} − {c}) = {q}", "({a} · {p} + m) / ({p} − {c}) = {q}", "({a} · {p} + m) / ({p} − {c}) = {q}"], ["{=a*p} + m = {q} · {d} = {=q*d}; m = {y}", "{=a*p} + m = {q} · {d} = {=q*d}; m = {y}", "{=a*p} + m = {q} · {d} = {=q*d}; m = {y}"]],
      { figure: (u, f) => { const m = u.q * u.d - u.a * u.p; return duzlem(f, { x0: -4, x1: 12, y0: -8, y1: 16, izgara: false, dikey: [u.c], yatay: [u.a], egriler: [{ f: (x) => (u.a * x + m) / (x - u.c), b: u.c - 0.05 }, { f: (x) => (u.a * x + m) / (x - u.c), a: u.c + 0.05 }], noktalar: [{ x: u.p, y: u.q, ad: "(" + u.p + ", " + u.q + ")" }] }); } }),
    // 5: karekök fonksiyonu iki noktadan geçiyor
    K({ q: ar(1, 4), e: ar(1, 3), p: ar(0, 3), r: "p + 2", s: "q + e" }, "(s * s - q * q) / 2", ["s * s - q * q", "s - q", "(s * s - q * q) / 2 + 1", "q * q"], ["(s * s - q * q) % 2 == 0", "q * q * 2 - (s * s - q * q) * p >= 0", "s - q != (s * s - q * q) / 2", "q * q != (s * s - q * q) / 2"],
      ["f(x) = √(ax + b) fonksiyonunun grafiği ({p}, {q}) ve ({r}, {s}) noktalarından geçiyor (şekil). a kaçtır?", "The graph of f(x) = √(ax + b) passes through ({p}, {q}) and ({r}, {s}) (figure). What is a?", "Der Graph von f(x) = √(ax + b) verläuft durch ({p}, {q}) und ({r}, {s}) (Abbildung). Wie groß ist a?"],
      [["Kareler: {p}a + b = {=q*q} ve {r}a + b = {=s*s}", "Squaring: {p}a + b = {=q*q} and {r}a + b = {=s*s}", "Quadrieren: {p}a + b = {=q*q} und {r}a + b = {=s*s}"], ["Çıkarınca 2a = {=s*s-q*q}; a = {y}", "Subtracting: 2a = {=s*s-q*q}; a = {y}", "Subtrahieren: 2a = {=s*s-q*q}; a = {y}"]],
      { figure: (u, f) => { const a = (u.s * u.s - u.q * u.q) / 2, b = u.q * u.q - a * u.p, x0 = -b / a; return duzlem(f, { x0: Math.min(-1, Math.floor(x0) - 1), x1: u.r + 4, y0: -1, y1: u.s + 3, izgara: false, egriler: [{ f: (x) => Math.sqrt(a * x + b), a: x0, bas: true }], noktalar: [{ x: u.p, y: u.q, ad: "(" + u.p + ", " + u.q + ")" }, { x: u.r, y: u.s, ad: "(" + u.r + ", " + u.s + ")" }] }); } }),
  ]);

  kalip("mat-10-fonksiyon-cikarim-zor", "mat-fonksiyon", 10, 3, [
    // 1: tersin tersi, iki kez ters uygulama
    K({ a: ar(1, 6), b: v(2, 3), k: ar(2, 6) }, "b * (b * k - a) - a", ["b * k - a", "b * k + a", "(k + a) / b + 10", "b * b * k"], ["b * k - a > 0", "b * (b * k - a) - a > 0", "(k + a) % b == 0"],
      ["f(x) = (x + {a}) / {b} fonksiyonu veriliyor (şekil). f⁻¹(f⁻¹({k})) kaçtır?", "The function f(x) = (x + {a}) / {b} is given (figure). What is f⁻¹(f⁻¹({k}))?", "Gegeben ist f(x) = (x + {a}) / {b} (Abbildung). Wie groß ist f⁻¹(f⁻¹({k}))?"],
      [["y = (x + {a}) / {b} ⇒ x = {b}y − {a}; f⁻¹(x) = {b}x − {a}", "y = (x + {a}) / {b} ⇒ x = {b}y − {a}; f⁻¹(x) = {b}x − {a}", "y = (x + {a}) / {b} ⇒ x = {b}y − {a}; f⁻¹(x) = {b}x − {a}"], ["f⁻¹({k}) = {=b*k-a}; f⁻¹({=b*k-a}) = {y}", "f⁻¹({k}) = {=b*k-a}; f⁻¹({=b*k-a}) = {y}", "f⁻¹({k}) = {=b*k-a}; f⁻¹({=b*k-a}) = {y}"]],
      { figure: (u, f) => { const s = f.svg(300, 120); s.add(f.rect(20, 40, 70, 40, "liq"), f.rect(20, 40, 70, 40, "ln"), f.rect(115, 40, 70, 40, "liq2"), f.rect(115, 40, 70, 40, "ln"), f.rect(210, 40, 70, 40, "liq2"), f.rect(210, 40, 70, 40, "ln"), et(f, 55, 65, String(u.k), { size: 13, cls: "b" }), f.arrow(90, 60, 113, 60, "ln", 6), et(f, 150, 65, "f⁻¹", { size: 13, cls: "b" }), f.arrow(185, 60, 208, 60, "ln", 6), et(f, 245, 65, "f⁻¹", { size: 13, cls: "b" }), f.arrow(280, 60, 296, 60, "ln", 6), et(f, 150, 28, "f(x) = (x + " + u.a + ") / " + u.b, { size: 11, cls: "mut" }), et(f, 284, 100, "?", { size: 13, cls: "b" })); return s; } }),
    // 2: rasyonel eşitsizliğin tam sayı çözümleri
    K({ a: ar(-5, 2), d: ar(3, 9) }, "d", ["d + 1", "d - 1", "2 * d", "d + 2"], [],
      ["(x {if:a < 0|+ {=-a}|− {a}}) / (x − {=a+d}) ≤ 0 eşitsizliğini sağlayan kaç tam sayı vardır (şekil)?", "How many integers satisfy (x {if:a < 0|+ {=-a}|− {a}}) / (x − {=a+d}) ≤ 0 (figure)?", "Wie viele ganze Zahlen erfüllen (x {if:a < 0|+ {=-a}|− {a}}) / (x − {=a+d}) ≤ 0 (Abbildung)?"],
      [["Pay x = {a} için sıfır olur (dâhil), payda x = {=a+d} için sıfır olur (dâhil değil)", "The numerator is zero at {a} (included), the denominator at {=a+d} (excluded)", "Der Zähler ist bei {a} null (eingeschlossen), der Nenner bei {=a+d} (ausgeschlossen)"], ["Çözüm [{a}, {=a+d}); tam sayılar {y} tane", "Solution [{a}, {=a+d}); {y} integers", "Lösung [{a}, {=a+d}); {y} ganze Zahlen"]],
      { figure: (u, f) => { const s = f.svg(300, 110), X = (x) => 20 + ((x - u.a + 2) / (u.d + 4)) * 260; s.add(f.arrow(10, 60, 294, 60, "ln", 7)); for (let x = u.a - 2; x <= u.a + u.d + 2; x++) s.add(f.line(X(x), 56, X(x), 64, "ln"), et(f, X(x), 80, String(x).replace("-", "−"), { size: 10, cls: "mut" })); s.add(f.dot(X(u.a), 60, 3.4), f.dot(X(u.a + u.d), 60, 3.4), et(f, X(u.a), 44, dil(f, "pay = 0", "numerator = 0", "Zähler = 0"), { size: 10, cls: "mut" }), et(f, X(u.a + u.d), 44, dil(f, "payda = 0", "denominator = 0", "Nenner = 0"), { size: 10, cls: "mut" })); return s; } }),
    // 3: parabolün katsayısı ve başka noktadaki değer
    K({ p: v(1, 2, 3), a: ar(1, 4), r: ar(2, 5) }, "a * r * r", ["a * p * p", "a * r", "a * r * r + a", "r * r"], ["r != p", "a != 1"],
      ["y = ax² parabolü ({p}, {=a*p*p}) noktasından geçiyor (şekil). Parabolün x = {r} için aldığı değer kaçtır?", "The parabola y = ax² passes through ({p}, {=a*p*p}) (figure). What is its value at x = {r}?", "Die Parabel y = ax² verläuft durch ({p}, {=a*p*p}) (Abbildung). Welchen Wert hat sie bei x = {r}?"],
      [["a · {p}² = {=a*p*p} ⇒ a = {a}", "a · {p}² = {=a*p*p} ⇒ a = {a}", "a · {p}² = {=a*p*p} ⇒ a = {a}"], ["y = {a} · {r}² = {y}", "y = {a} · {r}² = {y}", "y = {a} · {r}² = {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -6, x1: 6, y0: -2, y1: Math.max(12, u.a * Math.max(u.r, u.p) ** 2 + 6), izgara: false, egriler: [{ f: (x) => u.a * x * x }], noktalar: [{ x: u.p, y: u.a * u.p * u.p, ad: "(" + u.p + ", " + u.a * u.p * u.p + ")", a: "end", dx: -8 }, { x: u.r, y: u.a * u.r * u.r, ad: "?", a: "start" }] }) }),
    // 4: karekök fonksiyonunun görüntü aralığı
    K({ a: ar(0, 5), b: ar(1, 6), t: ar(2, 6) }, "t", ["t * t", "b + t", "b", "t + 1"], ["t != b", "b + t != t * t"],
      ["f(x) = √(x − {a}) + {b} fonksiyonu [{a}, {=a+t*t}] aralığında tanımlıdır (şekil). f'nin bu aralıkta alabileceği en büyük değer ile en küçük değerin farkı kaçtır?", "The function f(x) = √(x − {a}) + {b} is defined on [{a}, {=a+t*t}] (figure). What is the difference between the largest and the least value of f on this interval?", "Die Funktion f(x) = √(x − {a}) + {b} ist auf [{a}, {=a+t*t}] definiert (Abbildung). Wie groß ist die Differenz zwischen größtem und kleinstem Wert von f auf diesem Intervall?"],
      [["f artandır: en küçük f({a}) = {b}, en büyük f({=a+t*t}) = {=b+t}", "f is increasing: least f({a}) = {b}, largest f({=a+t*t}) = {=b+t}", "f ist steigend: kleinster Wert f({a}) = {b}, größter f({=a+t*t}) = {=b+t}"], ["Fark: {y}", "Difference: {y}", "Differenz: {y}"]],
      { figure: (u, f) => duzlem(f, { x0: -1, x1: u.a + u.t * u.t + 2, y0: -1, y1: u.b + u.t + 3, izgara: false, dikey: [u.a + u.t * u.t], egriler: [{ f: (x) => Math.sqrt(x - u.a) + u.b, a: u.a, b: u.a + u.t * u.t, bas: true }], noktalar: [{ x: u.a + u.t * u.t, y: u.b + u.t }] }) }),
    // 5: en büyük gelir
    K({ k: v(2, 4, 5), m: ar(2, 8) }, "k * m * m", ["2 * k * m * m", "k * m", "m * m", "k * m * m + m"], [],
      ["Bir kırtasiye, defterin fiyatı x TL olduğunda günde {=2*k*m} − {k}x defter satıyor. Günlük gelir G(x) = x({=2*k*m} − {k}x) TL'dir (şekil). Günlük gelir en çok kaç TL olabilir?", "A stationer sells {=2*k*m} − {k}x notebooks a day when the price is x TL. The daily income is G(x) = x({=2*k*m} − {k}x) TL (figure). What is the largest possible daily income, in TL?", "Ein Schreibwarenladen verkauft bei einem Preis von x TL täglich {=2*k*m} − {k}x Hefte. Die Tageseinnahme ist G(x) = x({=2*k*m} − {k}x) TL (Abbildung). Wie hoch kann die Tageseinnahme höchstens sein, in TL?"],
      [["G(x) = −{k}x² + {=2*k*m}x; tepe x = {=2*k*m} / {=2*k} = {m}", "G(x) = −{k}x² + {=2*k*m}x; the vertex is at x = {=2*k*m} / {=2*k} = {m}", "G(x) = −{k}x² + {=2*k*m}x; der Scheitel liegt bei x = {=2*k*m} / {=2*k} = {m}"], ["G({m}) = {m} · {=k*m} = {y} TL", "G({m}) = {m} · {=k*m} = {y} TL", "G({m}) = {m} · {=k*m} = {y} TL"]],
      { figure: (u, f) => { const s = f.svg(300, 230), top = u.k * u.m * u.m, X = (x) => 40 + (x / (2 * u.m)) * 240, Y = (y) => 200 - (y / top) * 160, p = []; for (let i = 0; i <= 100; i++) { const x = (2 * u.m * i) / 100; p.push([X(x), Y(x * (2 * u.k * u.m - u.k * x))]); } s.add(f.arrow(X(0), Y(0), 294, Y(0), "ln", 7), f.arrow(X(0), Y(0), X(0), 16, "ln", 7), f.polyline(p, "plot"), f.line(X(u.m), Y(0), X(u.m), Y(top), "dash"), f.dot(X(u.m), Y(top), 3.2), et(f, X(u.m) + 8, Y(top) - 6, "?", { size: 12, cls: "b", a: "start" }), et(f, 290, Y(0) - 8, d3(f, "fiyat (TL)", "price (TL)", "Preis (TL)"), { size: 11, cls: "mut", a: "end" }), et(f, X(0) + 6, 20, d3(f, "gelir (TL)", "income (TL)", "Einnahme (TL)"), { size: 11, cls: "mut", a: "start" })); return s; } }),
  ]);
})();
