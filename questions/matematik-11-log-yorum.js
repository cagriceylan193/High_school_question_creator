// MATEMATİK · 11. sınıf logaritmanın anlamını ve logaritmik grafiği yorumlama: taban okuma, tanım kümesi ve
// asimptot, logaritma farkının oran anlamı, basamak sayısı, logaritmik ölçek, yarı logaritmik grafik; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-log-yorum.js sayma, tarama ve sayısal kök bulmayla bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e, k = 0) => `abs((${e}) * ${10 ** k} - round((${e}) * ${10 ** k})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek)
  const K = (vars, y, ds, where, text, steps, ek = {}) => ({ vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ds.map((d) => TAM(d, 2)), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 2, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...ek });
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals: 2, text: uc(text), solution: uc(Array.isArray(sol) ? sol : [sol, sol, sol]) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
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
  const tablo = (f, satir, h = 44) => { const n = satir[0][1].length, w = 46, s = f.svg(h + 8 + n * w + 8, satir.length * 30 + 12); satir.forEach(([ad, d], r) => { const y = 6 + r * 30; s.add(f.rect(6, y, h, 30, "ln"), f.text(6 + h / 2, y + 15, ad, { size: 12 })); d.forEach((t, i) => s.add(f.rect(6 + h + i * w, y, w, 30, "ln"), f.text(6 + h + i * w + w / 2, y + 15, f.n(t), { size: 12 }))); }); return s; };
  const alt = (n) => String(n).split("").map((c) => "₀₁₂₃₄₅₆₇₈₉"[+c]).join("");
  const lb = (b, x) => Math.log(x) / Math.log(b);
  const ETIKET = (f, a, b) => f.t({ tr: a, en: b[0], de: b[1] });
  // şematik artan logaritma eğrisi: eksenlerde yalnız adlandırılan değerler yazılır
  const sema = (f, { w = 300, h = 190, azalan = false } = {}) => { const E = eksen(f, { x: [0, 10], y: azalan ? [-3, 2] : [-2, 3], w, h }); E.cerceve().fn((t) => (azalan ? -1 : 1) * 1.5 * lb(2.718281828, t / 1.6), 0.45, 10); return E; };
  const syer = (t, azalan) => (azalan ? -1 : 1) * 1.5 * Math.log(t / 1.6);
  // eşit aralıklı çentikli sayı ekseni
  const cetvel = (f, yazi) => { const n = yazi.length, dx = 50, s = f.svg(40 + dx * (n - 1), 56); s.add(f.arrow(8, 24, 32 + dx * (n - 1), 24, "ln", 7)); yazi.forEach((t, i) => { s.add(f.line(20 + i * dx, 17, 20 + i * dx, 31, "ln")); if (t !== "") s.add(f.text(20 + i * dx, 43, t, { size: 13 })); }); return s; };
  // ilk sütunu başlık olan, sütun genişliği verilen çizelge
  const cizel = (f, satir, en, boy = 30) => { const s = f.svg(en.reduce((t, x) => t + x, 0) + 10, satir.length * boy + 10); satir.forEach((q, r) => { let x = 5; q.forEach((t, j) => { s.add(f.rect(x, 5 + r * boy, en[j], boy, "ln"), f.text(x + en[j] / 2, 5 + r * boy + boy / 2, t, { size: 12, cls: j === 0 || r === 0 ? "b" : "" })); x += en[j]; }); }); return s; };

  // ---------- 1) kolay ----------
  kalip("mat-11-log-yorum-kolay", "mat-logaritma", 11, 1, [
    // 1: y = 1 doğrusundan iki tabanı okumak
    K({ a: ar(2, 7), b: ar(4, 12) }, "a * b", ["a + b", "a * a", "b * b", "a * b / 2"], ["b >= a + 2"],
      ["Şekilde f(x) = log<sub>a</sub> x ve g(x) = log<sub>b</sub> x fonksiyonlarının grafikleri ile y = 1 doğrusu verilmiştir. Kesim noktalarının apsisleri eksende yazılıdır. Buna göre a · b çarpımı kaçtır?", "The figure shows the graphs of f(x) = log<sub>a</sub> x and g(x) = log<sub>b</sub> x together with the line y = 1. The x-coordinates of the intersection points are marked on the axis. What is the product a · b?", "Die Abbildung zeigt die Graphen von f(x) = log<sub>a</sub> x und g(x) = log<sub>b</sub> x sowie die Gerade y = 1. Die x-Koordinaten der Schnittpunkte stehen an der Achse. Wie groß ist das Produkt a · b?"],
      [["log<sub>a</sub> a = 1 olduğundan her eğri y = 1 doğrusunu apsisi tabanına eşit noktada keser", "Since log<sub>a</sub> a = 1, each curve meets y = 1 where x equals its base", "Wegen log<sub>a</sub> a = 1 schneidet jede Kurve y = 1 dort, wo x gleich der Basis ist"],
        ["Daha dik yükselen f'nin tabanı küçüktür: a = {a}, b = {b}", "The steeper f has the smaller base: a = {a}, b = {b}", "Das steilere f hat die kleinere Basis: a = {a}, b = {b}"],
        "a · b = {a} · {b} = {y}"],
      { figure: (u, f) => { const E = eksen(f, { x: [0, 14], y: [-1, 4], w: 310, h: 200 }); E.cerceve().fn((t) => lb(u.a, t), 0.55, 13.6).fn((t) => lb(u.b, t), 0.7, 13.6); E.s.add(f.line(E.X(0), E.Y(1), E.X(14), E.Y(1), "dash")); E.yt(1); [u.a, u.b].forEach((t) => { E.s.add(f.line(E.X(t), E.Y(1), E.X(t), E.Y(0), "dash")); E.xt(t); E.nk(t, 1); }); E.yaz(13, lb(u.a, 13), "f", 0, -11, { cls: "b" }).yaz(13, lb(u.b, 13), "g", 0, 13, { cls: "b" }); return E.s; } }),
    // 2: düşey asimptottan tanım kümesi
    K({ c: ar(5, 16), b: v(2, 3, 5) }, "c - 1", ["c", "c + 1", "c - 2", "2 * c"], [],
      ["Şekilde bir logaritma fonksiyonu olan f'nin grafiği ve düşey asimptotu (kesikli çizgi) verilmiştir. f'nin tanım kümesinde kaç pozitif tam sayı vardır?", "The figure shows the graph of a logarithmic function f and its vertical asymptote (dashed). How many positive integers belong to the domain of f?", "Die Abbildung zeigt den Graphen einer Logarithmusfunktion f und seine senkrechte Asymptote (gestrichelt). Wie viele positive ganze Zahlen gehören zum Definitionsbereich von f?"],
      [["Eğri asimptotun yalnız solunda çizilidir: x &lt; {c}", "The curve lies only to the left of the asymptote: x &lt; {c}", "Die Kurve verläuft nur links der Asymptote: x &lt; {c}"],
        ["x = {c} noktasında fonksiyon tanımsızdır", "The function is not defined at x = {c}", "Für x = {c} ist die Funktion nicht definiert"],
        "1, 2, …, {=c-1}: {y}"],
      { figure: (u, f) => { const E = eksen(f, { x: [-2, u.c + 2], y: [-2, 4], w: 300, h: 190 }); E.cerceve().fn((t) => lb(u.b, u.c - t), -2, u.c - 0.04, "plot", 300); E.s.add(f.line(E.X(u.c), E.Y(-2), E.X(u.c), E.Y(4), "dash")); E.xt(u.c, undefined, 13, 11); E.yaz(-1, lb(u.b, u.c + 1), "f", 0, -12, { cls: "b" }); return E.s; } }),
    // 3: logaritma farkı = kat
    K({ p: v(2.3, 2.6, 3.1, 3.4, 3.7, 4.2), d: ar(2, 4), e: ar(1, 2) }, "pow(10, d)", ["d", "10 * d", "pow(10, d - 1)", "pow(10, d + 1)"], ["e != d"],
      ["Bir platformdaki üç videonun izlenme sayılarının 10 tabanındaki logaritmaları tabloda verilmiştir. En çok izlenen videonun izlenme sayısı, en az izlenen videonunkinin kaç katıdır?", "The table gives the base-10 logarithms of the view counts of three videos on a platform. The view count of the most watched video is how many times that of the least watched one?", "Die Tabelle gibt die Zehnerlogarithmen der Aufrufzahlen von drei Videos einer Plattform an. Das Wievielfache der Aufrufe des am wenigsten gesehenen Videos hat das meistgesehene Video?"],
      [["En büyük logaritma {=p+d:1}, en küçük {p}", "The largest logarithm is {=p+d:1}, the smallest {p}", "Der größte Logarithmus ist {=p+d:1}, der kleinste {p}"],
        ["log A − log B = log(A / B) olduğundan log(A / B) = {=p+d:1} − {p} = {d}", "Since log A − log B = log(A / B): log(A / B) = {=p+d:1} − {p} = {d}", "Wegen log A − log B = log(A / B): log(A / B) = {=p+d:1} − {p} = {d}"],
        "A / B = 10<sup>{d}</sup> = {y}"],
      { figure: (u, f) => cizel(f, [[ETIKET(f, "Video", ["Video", "Video"]), "K", "L", "M"], ["log N", f.n(Math.round((u.p + u.e) * 10) / 10), f.n(Math.round((u.p + u.d) * 10) / 10), f.n(u.p)]], [60, 54, 54, 54]) }),
    // 4: çarpımın basamak sayısı
    K({ m: ar(3, 9), n: ar(2, 8), s: v(0.2, 0.3, 0.4), t: v(0.15, 0.25, 0.35, 0.45) }, "m + n + 1", ["m + n + 2", "m + n", "m + n + 3", "(m + 1) * (n + 1)"], [],
      ["A ve B pozitif tam sayıları için log A ≈ {=m+s:2} ve log B ≈ {=n+t:2} veriliyor (10 tabanında). A · B çarpımı kaç basamaklıdır?", "For the positive integers A and B it is given that log A ≈ {=m+s:2} and log B ≈ {=n+t:2} (base 10). How many digits does the product A · B have?", "Für die positiven ganzen Zahlen A und B gilt log A ≈ {=m+s:2} und log B ≈ {=n+t:2} (Basis 10). Wie viele Stellen hat das Produkt A · B?"],
      [["log(A · B) = log A + log B ≈ {=m+n+s+t:2}", "log(A · B) = log A + log B ≈ {=m+n+s+t:2}", "log(A · B) = log A + log B ≈ {=m+n+s+t:2}"],
        ["10<sup>{=m+n}</sup> ≤ A · B &lt; 10<sup>{=m+n+1}</sup>", "10<sup>{=m+n}</sup> ≤ A · B &lt; 10<sup>{=m+n+1}</sup>", "10<sup>{=m+n}</sup> ≤ A · B &lt; 10<sup>{=m+n+1}</sup>"],
        ["Basamak sayısı {=m+n} + 1 = {y}", "Number of digits: {=m+n} + 1 = {y}", "Stellenzahl: {=m+n} + 1 = {y}"]]),
    // 5: logaritmik eksende eşit aralık = aynı çarpan
    K({ r: ar(2, 5), u: ar(2, 9), k: ar(3, 4) }, "u * pow(r, k)", ["u * pow(r, k - 1)", "u + k * (u * r * r - u) / 2", "u * pow(r, k + 1)", "u * r * r * k"], [],
      ["Şekildeki logaritmik ölçekli eksende çentikler eşit aralıklıdır. Bir çentikte {u}, onun iki çentik sağında {=u*r*r} yazılıdır. Soru işaretli çentikte hangi sayı yazmalıdır?", "On the logarithmic scale in the figure the tick marks are equally spaced. One tick shows {u} and the tick two places to its right shows {=u*r*r}. Which number belongs at the tick with the question mark?", "Auf der logarithmisch geteilten Achse der Abbildung sind die Teilstriche gleich weit voneinander entfernt. An einem Strich steht {u}, zwei Striche weiter rechts steht {=u*r*r}. Welche Zahl gehört an den Strich mit dem Fragezeichen?"],
      [["Logaritmik eksende eşit aralık, aynı sayıyla çarpmak demektir", "On a logarithmic scale equal steps mean multiplying by the same number", "Auf einer logarithmischen Skala bedeuten gleiche Schritte Multiplikation mit derselben Zahl"],
        ["İki aralıkta çarpan {=u*r*r} / {u} = {=r*r}, bir aralıkta {r}", "The factor over two steps is {=u*r*r} / {u} = {=r*r}, over one step {r}", "Der Faktor über zwei Schritte ist {=u*r*r} / {u} = {=r*r}, über einen Schritt {r}"],
        "{u} · {r}<sup>{k}</sup> = {y}"],
      { figure: (u, f) => cetvel(f, Array.from({ length: 6 }, (_, i) => (i === 0 ? f.n(u.u) : i === 2 ? f.n(u.u * u.r * u.r) : i === u.k ? "?" : ""))) }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-log-yorum-orta", "mat-logaritma", 11, 2, [
    // 1: iki nokta arasındaki yükselişten taban
    K({ a: ar(2, 5), d: v(2, 3), p: ar(2, 20) }, "a", ["(p * pow(a, d) - p) / d", "pow(a, d)", "pow(a, d) / d", "pow(a, d) - d"], [],
      ["y = log<sub>a</sub> x grafiği üzerinde A noktasının apsisi {p}, B noktasının apsisi {=p*pow(a,d)} olarak veriliyor. B noktası A noktasından {d} birim yukarıdadır (şekil temsilîdir). a kaçtır?", "On the graph of y = log<sub>a</sub> x the point A has x-coordinate {p} and the point B has x-coordinate {=p*pow(a,d)}. B lies {d} units higher than A (the figure is schematic). What is a?", "Auf dem Graphen von y = log<sub>a</sub> x hat der Punkt A die x-Koordinate {p} und der Punkt B die x-Koordinate {=p*pow(a,d)}. B liegt {d} Einheiten höher als A (die Abbildung ist schematisch). Wie groß ist a?"],
      [["Ordinat farkı: log<sub>a</sub> {=p*pow(a,d)} − log<sub>a</sub> {p} = {d}", "Difference of the y-coordinates: log<sub>a</sub> {=p*pow(a,d)} − log<sub>a</sub> {p} = {d}", "Unterschied der y-Koordinaten: log<sub>a</sub> {=p*pow(a,d)} − log<sub>a</sub> {p} = {d}"],
        ["Fark, oranın logaritmasıdır: log<sub>a</sub> {=pow(a,d)} = {d}", "The difference is the logarithm of the ratio: log<sub>a</sub> {=pow(a,d)} = {d}", "Die Differenz ist der Logarithmus des Quotienten: log<sub>a</sub> {=pow(a,d)} = {d}"],
        "a<sup>{d}</sup> = {=pow(a,d)}, a = {y}"],
      { figure: (u, f) => { const E = sema(f); const yA = syer(3), yB = syer(8.5); E.iz(3, yA).iz(8.5, yB).nk(3, yA).nk(8.5, yB); E.xt(3, f.n(u.p)).xt(8.5, f.n(u.p * u.a ** u.d)); E.yaz(3, yA, "A", -9, -9, { cls: "b" }).yaz(8.5, yB, "B", -4, -12, { cls: "b" }); return E.s; } }),
    // 2: uzunluk birimi değişince logaritma
    K({ k: ar(8, 45), s: "k / 5" }, "s / 2 + 2.6", ["s + 2.6", "s / 2 + 0.6", "2 * s + 2", "s / 2 + 4.6"], [],
      ["Kare biçimli bir arazinin m² cinsinden alanı A için log A = {s} veriliyor. Arazinin cm cinsinden çevresi Ç ise log Ç yaklaşık kaçtır? (log 2 ≈ {=0.3:1} alınız.)", "For the area A, in m², of a square plot it is given that log A = {s}. If P is the perimeter of the plot in cm, what is log P approximately? (Use log 2 ≈ {=0.3:1}.)", "Für den Flächeninhalt A (in m²) eines quadratischen Grundstücks gilt log A = {s}. P sei sein Umfang in cm. Wie groß ist log P ungefähr? (Verwende log 2 ≈ {=0.3:1}.)"],
      [["Kenarın metre cinsinden logaritması: log √A = {s} / 2 = {=s/2:1}", "Logarithm of the side in metres: log √A = {s} / 2 = {=s/2:1}", "Logarithmus der Seite in Metern: log √A = {s} / 2 = {=s/2:1}"],
        ["cm cinsinden kenar 100 katıdır: {=s/2:1} + 2 = {=s/2+2:1}", "In cm the side is 100 times as large: {=s/2:1} + 2 = {=s/2+2:1}", "In cm ist die Seite 100-mal so groß: {=s/2:1} + 2 = {=s/2+2:1}"],
        ["Çevre 4 kenardır: log 4 = 2 · log 2 ≈ {=0.6:1}", "The perimeter is 4 sides: log 4 = 2 · log 2 ≈ {=0.6:1}", "Der Umfang sind 4 Seiten: log 4 = 2 · log 2 ≈ {=0.6:1}"],
        ["log Ç ≈ {=s/2+2:1} + {=0.6:1} = {=y:1}", "log P ≈ {=s/2+2:1} + {=0.6:1} = {=y:1}", "log P ≈ {=s/2+2:1} + {=0.6:1} = {=y:1}"]],
      { figure: (u, f) => { const s = f.svg(190, 150); s.add(f.rect(40, 20, 100, 100, "obj"), f.text(90, 70, "log A = " + f.n(u.s), { size: 13 }), f.text(90, 136, ETIKET(f, "A: alan (m²)", ["A: area (m²)", "A: Fläche (m²)"]), { size: 12 })); return s; } }),
    // 3: kayan grafikte kesişim ve bir noktadan taban ile asimptot
    K({ a: ar(2, 6), h: ar(1, 8) }, "a + h", ["a + h + 1", "a * a + h", "h + (a * a - 1) / 2", "a * a + a + h"], [],
      ["f(x) = log<sub>a</sub>(x − h) fonksiyonunun grafiği x eksenini apsisi {=h+1} olan noktada kesiyor ve ({=h+a*a}, 2) noktasından geçiyor (şekil). a + h kaçtır?", "The graph of f(x) = log<sub>a</sub>(x − h) crosses the x-axis where x = {=h+1} and passes through the point ({=h+a*a}, 2) (figure). What is a + h?", "Der Graph von f(x) = log<sub>a</sub>(x − h) schneidet die x-Achse bei x = {=h+1} und geht durch den Punkt ({=h+a*a}, 2) (Abbildung). Wie groß ist a + h?"],
      [["log<sub>a</sub> 1 = 0 olduğundan x − h = 1: h = {=h+1} − 1 = {h}", "Since log<sub>a</sub> 1 = 0, x − h = 1: h = {=h+1} − 1 = {h}", "Wegen log<sub>a</sub> 1 = 0 ist x − h = 1: h = {=h+1} − 1 = {h}"],
        ["log<sub>a</sub>({=h+a*a} − {h}) = 2, yani a² = {=a*a}, a = {a}", "log<sub>a</sub>({=h+a*a} − {h}) = 2, so a² = {=a*a}, a = {a}", "log<sub>a</sub>({=h+a*a} − {h}) = 2, also a² = {=a*a}, a = {a}"],
        "a + h = {a} + {h} = {y}"],
      { figure: (u, f) => { const q = u.h + u.a * u.a, E = eksen(f, { x: [0, q * 1.15], y: [-2, 3], w: 300, h: 190 }); E.cerceve().fn((t) => (t > u.h ? lb(u.a, t - u.h) : NaN), u.h + Math.pow(u.a, -2), q * 1.15, "plot", 240); E.iz(q, 2).nk(q, 2).nk(u.h + 1, 0); E.xt(u.h + 1, f.n(u.h + 1), 13, 4).xt(q).yt(2); return E.s; } }),
    // 4: azalan logaritma grafiğinde ters okuma
    K({ m: ar(2, 9), p: ar(1, 3), q: ar(2, 6) }, "pow(m, q)", ["pow(m, q - 1)", "pow(m, q + 1)", "pow(m, p) + q - p", "m * q"], ["q != p", "pow(m, q) <= 1300"],
      ["Şekildeki azalan y = log<sub>a</sub> x grafiği P({=pow(m,p)}, −{p}) noktasından geçiyor. Grafik üzerindeki R noktasının ordinatı −{q} olduğuna göre R noktasının apsisi kaçtır (şekil temsilîdir)?", "The decreasing graph of y = log<sub>a</sub> x in the figure passes through P({=pow(m,p)}, −{p}). The point R on the graph has y-coordinate −{q}. What is the x-coordinate of R (the figure is schematic)?", "Der fallende Graph von y = log<sub>a</sub> x in der Abbildung geht durch P({=pow(m,p)}, −{p}). Der Punkt R auf dem Graphen hat die y-Koordinate −{q}. Welche x-Koordinate hat R (die Abbildung ist schematisch)?"],
      [["log<sub>a</sub> {=pow(m,p)} = −{p} ise a<sup>−{p}</sup> = {=pow(m,p)}", "log<sub>a</sub> {=pow(m,p)} = −{p} means a<sup>−{p}</sup> = {=pow(m,p)}", "log<sub>a</sub> {=pow(m,p)} = −{p} bedeutet a<sup>−{p}</sup> = {=pow(m,p)}"],
        ["a = 1/{m}", "a = 1/{m}", "a = 1/{m}"],
        "x = (1/{m})<sup>−{q}</sup> = {m}<sup>{q}</sup> = {y}"],
      { figure: (u, f) => { const E = sema(f, { azalan: true }), t = u.q > u.p ? [5, 9] : [9, 5]; const yP = syer(t[0], true), yR = syer(t[1], true); E.nk(t[0], yP).nk(t[1], yR); E.yaz(t[0], yP, "P", 6, -9, { cls: "b" }).yaz(t[1], yR, "R", 6, -9, { cls: "b" }); return E.s; } }),
    // 5: bölümün tam kısmı için en az ve en çok basamak
    K({ m: ar(7, 20), k: ar(2, 6) }, "2 * (m - k) + 1", ["2 * (m - k)", "2 * (m - k) + 2", "m - k + 1", "2 * (m + k) - 1"], ["m - k >= 3"],
      ["A sayısı {m} basamaklı, B sayısı {k} basamaklı birer pozitif tam sayıdır. A / B bölümünün tam kısmının alabileceği en az basamak sayısı ile en çok basamak sayısının toplamı kaçtır?", "A is a positive integer with {m} digits and B is a positive integer with {k} digits. What is the sum of the smallest and the largest possible number of digits of the integer part of A / B?", "A ist eine positive ganze Zahl mit {m} Stellen, B eine mit {k} Stellen. Wie groß ist die Summe aus der kleinstmöglichen und der größtmöglichen Stellenzahl des ganzzahligen Anteils von A / B?"],
      [["{=m-1} ≤ log A &lt; {m} ve {=k-1} ≤ log B &lt; {k}", "{=m-1} ≤ log A &lt; {m} and {=k-1} ≤ log B &lt; {k}", "{=m-1} ≤ log A &lt; {m} und {=k-1} ≤ log B &lt; {k}"],
        ["log(A / B) = log A − log B, {=m-k-1} ile {=m-k+1} arasındadır (uçlar hariç)", "log(A / B) = log A − log B lies strictly between {=m-k-1} and {=m-k+1}", "log(A / B) = log A − log B liegt echt zwischen {=m-k-1} und {=m-k+1}"],
        ["Tam kısım {=m-k} ya da {=m-k+1} basamaklıdır", "The integer part has {=m-k} or {=m-k+1} digits", "Der ganzzahlige Anteil hat {=m-k} oder {=m-k+1} Stellen"],
        "{=m-k} + {=m-k+1} = {y}"]),
  ]);

  // ---------- 3) zor ----------
  const usAd = (l) => l.join(", ");
  kalip("mat-11-log-yorum-zor", "mat-logaritma", 11, 3, [
    // 1: düşey doğrudan tabanlar, yatay doğruda uzaklık
    K({ t: v(2, 3, 5, 7), p: ar(1, 4), q: ar(2, 5), k: ar(2, 6), c: "pow(t, p * q)", a: "pow(t, q)", b: "pow(t, p)" }, "pow(a, k) - pow(b, k)", ["a - b", "pow(a - b, k)", "pow(a, k + 1) - pow(b, k + 1)", "k * (a - b)"], ["p < q", "c <= 4096", "y <= 20000"],
      ["Şekilde x = {c} doğrusu f(x) = log<sub>a</sub> x eğrisini ordinatı {p} olan, g(x) = log<sub>b</sub> x eğrisini ordinatı {q} olan noktada kesiyor. y = {k} doğrusunun bu iki eğriyi kestiği noktalar arasındaki uzaklık kaç birimdir (şekil temsilîdir)?", "In the figure the line x = {c} meets the curve f(x) = log<sub>a</sub> x at the point with y-coordinate {p} and the curve g(x) = log<sub>b</sub> x at the point with y-coordinate {q}. How many units apart are the points where the line y = {k} meets these two curves (the figure is schematic)?", "In der Abbildung schneidet die Gerade x = {c} die Kurve f(x) = log<sub>a</sub> x im Punkt mit der y-Koordinate {p} und die Kurve g(x) = log<sub>b</sub> x im Punkt mit der y-Koordinate {q}. Wie viele Einheiten liegen die Schnittpunkte der Geraden y = {k} mit diesen beiden Kurven auseinander (die Abbildung ist schematisch)?"],
      [["a<sup>{p}</sup> = {c} olduğundan a = {a}; b<sup>{q}</sup> = {c} olduğundan b = {b}", "a<sup>{p}</sup> = {c} gives a = {a}; b<sup>{q}</sup> = {c} gives b = {b}", "Aus a<sup>{p}</sup> = {c} folgt a = {a}; aus b<sup>{q}</sup> = {c} folgt b = {b}"],
        ["y = {k} için apsisler a<sup>{k}</sup> = {=pow(a,k)} ve b<sup>{k}</sup> = {=pow(b,k)}", "For y = {k} the x-coordinates are a<sup>{k}</sup> = {=pow(a,k)} and b<sup>{k}</sup> = {=pow(b,k)}", "Für y = {k} sind die x-Koordinaten a<sup>{k}</sup> = {=pow(a,k)} und b<sup>{k}</sup> = {=pow(b,k)}"],
        "{=pow(a,k)} − {=pow(b,k)} = {y}"],
      { figure: (u, f) => { const E = eksen(f, { x: [0, 10], y: [-1.2, 4], w: 300, h: 200 }), A = 1.2, B = 2.3; E.cerceve(); const g = (m) => (t) => m * Math.log(t / 1.4) / Math.log(7 / 1.4); E.fn(g(A), 0.7, 10).fn(g(B), 0.9, 10); E.s.add(f.line(E.X(7), E.Y(0), E.X(7), E.Y(B), "dash"), f.line(E.X(0), E.Y(A), E.X(7), E.Y(A), "dash"), f.line(E.X(0), E.Y(B), E.X(7), E.Y(B), "dash")); E.nk(7, A).nk(7, B).xt(7, f.n(u.c)).yt(A, f.n(u.p)).yt(B, f.n(u.q)); E.yaz(10, g(A)(10), "f", -2, 14, { a: "end" }).yaz(9.4, g(B)(9.4), "g", -2, -13, { a: "end" }); return E.s; } }),
    // 2: yarı logaritmik grafikte doğrudan eşik günü
    K({ u: ar(1, 4), r: ar(1, 3), j: ar(1, 5), L: "pick(j, 500, 1000, 2000, 5000, 10000)", e: "pick(j, 9, 10, 11, 13, 14)" }, "ceil((e - u) / r)", ["ceil((e - u) / r) - 1", "ceil((e - u) / r) + 1", "ceil((e - u - r) / r / 2)", "e - u + r"], [],
      ["Bir kültürde t. günün sonunda N(t) bakteri vardır. Dikey ekseni log<sub>2</sub> N olan grafik, şekildeki iki noktadan geçen doğrudur. N(t) ilk kez kaçıncı günün sonunda {L} sayısını geçer?", "A culture has N(t) bacteria at the end of day t. The graph with log<sub>2</sub> N on the vertical axis is the straight line through the two points in the figure. At the end of which day does N(t) exceed {L} for the first time?", "In einer Kultur sind am Ende von Tag t genau N(t) Bakterien. Der Graph mit log<sub>2</sub> N auf der senkrechten Achse ist die Gerade durch die beiden Punkte der Abbildung. Am Ende welches Tages übersteigt N(t) erstmals den Wert {L}?"],
      [["Doğru (1, {=u+r}) ve (3, {=u+3*r}) noktalarından geçer: log<sub>2</sub> N = {u} + {if:r == 1||{r}}t", "The line passes through (1, {=u+r}) and (3, {=u+3*r}): log<sub>2</sub> N = {u} + {if:r == 1||{r}}t", "Die Gerade geht durch (1, {=u+r}) und (3, {=u+3*r}): log<sub>2</sub> N = {u} + {if:r == 1||{r}}t"],
        ["2<sup>{=e-1}</sup> = {=pow(2,e-1)} ≤ {L} &lt; {=pow(2,e)} = 2<sup>{e}</sup>", "2<sup>{=e-1}</sup> = {=pow(2,e-1)} ≤ {L} &lt; {=pow(2,e)} = 2<sup>{e}</sup>", "2<sup>{=e-1}</sup> = {=pow(2,e-1)} ≤ {L} &lt; {=pow(2,e)} = 2<sup>{e}</sup>"],
        ["N = 2<sup>{u} + {if:r == 1||{r}}t</sup> olduğundan t = {y} için üs {=u+r*y}, bir gün önce {=u+r*(y-1)} olur; ilk gün {y}", "N = 2<sup>{u} + {if:r == 1||{r}}t</sup>: at t = {y} the exponent is {=u+r*y}, a day earlier {=u+r*(y-1)}; so the first day is {y}", "N = 2<sup>{u} + {if:r == 1||{r}}t</sup>: Für t = {y} ist der Exponent {=u+r*y}, einen Tag früher {=u+r*(y-1)}; erster Tag ist also {y}"]],
      { figure: (u, f) => { const y1 = u.u + u.r, y3 = u.u + 3 * u.r, ust = y3 + 2, E = eksen(f, { x: [0, 4.6], y: [0, ust], w: 270, h: 200, ax: "t", ay: "log₂ N" }); E.cerceve().fn((t) => u.u + u.r * t, 0, 4); E.iz(1, y1).iz(3, y3).nk(1, y1).nk(3, y3).xt(1).xt(3).yt(y1).yt(y3); return E.s; } }),
    // 3: iki tabanda tam kısım koşulu
    K({ b: v(2, 3), c: v(5, 6, 7, 10, 11, 12, 13), p: ar(2, 12), q: ar(2, 4), lo: "max(pow(b, p), pow(c, q))", hi: "min(pow(b, p + 1), pow(c, q + 1))" }, "hi - lo", ["pow(b, p + 1) - pow(b, p)", "pow(c, q + 1) - pow(c, q)", "max(pow(b, p + 1), pow(c, q + 1)) - min(pow(b, p), pow(c, q))", "abs(pow(c, q) - pow(b, p))"], ["(pow(c, q) - pow(b, p)) * (pow(c, q + 1) - pow(b, p + 1)) > 0", "hi - lo >= 3", "hi <= 20000"],
      ["{p} ≤ log<sub>{b}</sub> n &lt; {=p+1} ve {q} ≤ log<sub>{c}</sub> n &lt; {=q+1} koşullarının ikisini de sağlayan kaç n tam sayısı vardır?", "How many integers n satisfy both {p} ≤ log<sub>{b}</sub> n &lt; {=p+1} and {q} ≤ log<sub>{c}</sub> n &lt; {=q+1}?", "Wie viele ganze Zahlen n erfüllen sowohl {p} ≤ log<sub>{b}</sub> n &lt; {=p+1} als auch {q} ≤ log<sub>{c}</sub> n &lt; {=q+1}?"],
      [["İlk koşul: {=pow(b,p)} ≤ n &lt; {=pow(b,p+1)}", "First condition: {=pow(b,p)} ≤ n &lt; {=pow(b,p+1)}", "Erste Bedingung: {=pow(b,p)} ≤ n &lt; {=pow(b,p+1)}"],
        ["İkinci koşul: {=pow(c,q)} ≤ n &lt; {=pow(c,q+1)}", "Second condition: {=pow(c,q)} ≤ n &lt; {=pow(c,q+1)}", "Zweite Bedingung: {=pow(c,q)} ≤ n &lt; {=pow(c,q+1)}"],
        ["Ortak bölge: {lo} ≤ n &lt; {hi}", "Overlap: {lo} ≤ n &lt; {hi}", "Gemeinsamer Bereich: {lo} ≤ n &lt; {hi}"],
        "{hi} − {lo} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 100), ser = (y, t) => { s.add(f.arrow(46, y, 288, y, "thin", 6), f.text(22, y, t, { size: 12 })); }; const m = Math.min(u.b ** u.p, u.c ** u.q), M2 = Math.max(u.b ** (u.p + 1), u.c ** (u.q + 1)), X = (t) => 70 + ((t - m) / (M2 - m)) * 190; ser(30, "n"); ser(68, "n"); [[30, u.b ** u.p, u.b ** (u.p + 1), "log" + alt(u.b) + " n"], [68, u.c ** u.q, u.c ** (u.q + 1), "log" + alt(u.c) + " n"]].forEach(([y, a, z, ad]) => { s.add(f.line(X(a), y, X(z), y, "plot"), f.dot(X(a), y, 3.5), f.circle(X(z), y, 3.5, "obj"), f.text((X(a) + X(z)) / 2, y - 13, ad, { size: 12 })); }); return s; } }),
    // 4: iç içe logaritmada tanım kümesindeki tam sayıların toplamı
    K({ b: ar(2, 4), k: ar(2, 4), p: ar(1, 9), n: "pow(b, k) - 1" }, "n * (2 * p + n + 1) / 2", ["n", "n * (n + 1) / 2", "n * (2 * p + n + 1) / 2 + p + n + 1", "(b * k - 1) * (2 * p + b * k) / 2"], ["n <= 80", "n >= 7"],
      ["g(x) = log<sub>2</sub>({k} − log<sub>{b}</sub>(x − {p})) fonksiyonunun en geniş tanım kümesindeki tam sayıların toplamı kaçtır?", "What is the sum of the integers in the largest possible domain of g(x) = log<sub>2</sub>({k} − log<sub>{b}</sub>(x − {p}))?", "Wie groß ist die Summe der ganzen Zahlen im größtmöglichen Definitionsbereich von g(x) = log<sub>2</sub>({k} − log<sub>{b}</sub>(x − {p}))?"],
      [["İçteki logaritma için x − {p} > 0, yani x > {p}", "For the inner logarithm x − {p} > 0, so x > {p}", "Für den inneren Logarithmus x − {p} > 0, also x > {p}"],
        ["Dıştaki için log<sub>{b}</sub>(x − {p}) &lt; {k}, yani x &lt; {=p+pow(b,k)}", "For the outer one log<sub>{b}</sub>(x − {p}) &lt; {k}, so x &lt; {=p+pow(b,k)}", "Für den äußeren log<sub>{b}</sub>(x − {p}) &lt; {k}, also x &lt; {=p+pow(b,k)}"],
        ["Tam sayılar {=p+1}, …, {=p+n}: {n} tane", "The integers are {=p+1}, …, {=p+n}: {n} numbers", "Die ganzen Zahlen sind {=p+1}, …, {=p+n}: {n} Zahlen"],
        "{n} · ({=p+1} + {=p+n}) / 2 = {y}"]),
    // 5: logaritma farkı ve sayı farkı birlikte
    K({ b: v(2, 3, 4, 5, 10), k: ar(1, 3), m: v(20, 30, 40, 50, 60, 80, 120, 150), R: "pow(b, k)", D: "(R - 1) * m" }, "R * m", ["m", "D", "D + k", "D + 2 * m"], ["R >= 4", "R <= 20"],
      ["A ve B kanallarının abone sayıları için log<sub>{b}</sub> A − log<sub>{b}</sub> B = {k} olup A kanalının B kanalından {D} fazla abonesi vardır (şekil temsilîdir). A kanalının abone sayısı kaçtır?", "For the subscriber numbers of channels A and B, log<sub>{b}</sub> A − log<sub>{b}</sub> B = {k}, and channel A has {D} more subscribers than channel B (the figure is schematic). How many subscribers does channel A have?", "Für die Abonnentenzahlen der Kanäle A und B gilt log<sub>{b}</sub> A − log<sub>{b}</sub> B = {k}, und Kanal A hat {D} Abonnenten mehr als Kanal B (die Abbildung ist schematisch). Wie viele Abonnenten hat Kanal A?"],
      [["log<sub>{b}</sub>(A / B) = {k} olduğundan A = {=R}B", "log<sub>{b}</sub>(A / B) = {k}, so A = {=R}B", "log<sub>{b}</sub>(A / B) = {k}, also A = {=R}B"],
        ["A − B = {=R-1}B = {D}, B = {m}", "A − B = {=R-1}B = {D}, B = {m}", "A − B = {=R-1}B = {D}, B = {m}"],
        "A = {R} · {m} = {y}"],
      { figure: (u, f) => { const s = f.svg(270, 150); s.add(f.line(20, 128, 250, 128, "ln"), f.rect(50, 22, 44, 106, "obj"), f.rect(140, 86, 44, 42, "obj"), f.text(72, 140, "A", { size: 13, cls: "b" }), f.text(162, 140, "B", { size: 13, cls: "b" }), f.line(96, 22, 206, 22, "dash"), f.line(186, 86, 206, 86, "dash"), f.arrow(200, 54, 200, 23, "thin", 6), f.arrow(200, 54, 200, 85, "thin", 6), f.text(206, 54, f.n(u.D), { size: 13, a: "start" })); return s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  const uclu = (tr, en, de) => [tr, en, de];
  const ayni = (t) => [t, t, t];
  yazili("yazili-mat-11-log-yorum", "mat-logaritma", 11, 2, [
    // 1: grafikten taban, ters okuma ve artışın anlamı
    { vars: { b: ar(2, 6), k: v(3, 4), m: ar(2, 4) }, where: ["pow(b, k) <= 1300"],
      text: ["Şekildeki y = log<sub>b</sub> x grafiği ({=b*b}, 2) noktasından geçiyor.", "The graph of y = log<sub>b</sub> x in the figure passes through the point ({=b*b}, 2).", "Der Graph von y = log<sub>b</sub> x in der Abbildung geht durch den Punkt ({=b*b}, 2)."],
      figure: (u, f) => { const q = u.b * u.b, E = eksen(f, { x: [0, q * 1.5], y: [-1, 3], w: 300, h: 180 }); E.cerceve().fn((t) => lb(u.b, t), 1 / u.b, q * 1.5, "plot", 240); E.iz(q, 2).nk(q, 2).xt(q).yt(2); return E.s; },
      parts: [M("", "b", uclu("Taban b kaçtır?", "What is the base b?", "Wie groß ist die Basis b?"), uclu("log<sub>b</sub> {=b*b} = 2 olduğundan b² = {=b*b}, b = {b}", "log<sub>b</sub> {=b*b} = 2, so b² = {=b*b} and b = {b}", "log<sub>b</sub> {=b*b} = 2, also b² = {=b*b} und b = {b}")),
        M("", "pow(b, k)", uclu("Ordinatı {k} olan noktanın apsisi kaçtır?", "What is the x-coordinate of the point with y-coordinate {k}?", "Welche x-Koordinate hat der Punkt mit der y-Koordinate {k}?"), uclu("log<sub>{b}</sub> x = {k}, x = {b}<sup>{k}</sup> = {=pow(b,k)}", "log<sub>{b}</sub> x = {k}, x = {b}<sup>{k}</sup> = {=pow(b,k)}", "log<sub>{b}</sub> x = {k}, x = {b}<sup>{k}</sup> = {=pow(b,k)}")),
        M("", "pow(b, m)", uclu("Ordinatın {m} birim artması için apsis kaç katına çıkmalıdır?", "By what factor must x be multiplied for y to increase by {m}?", "Mit welchem Faktor muss x multipliziert werden, damit y um {m} wächst?"), uclu("log<sub>{b}</sub>(c · x) = log<sub>{b}</sub> x + log<sub>{b}</sub> c; artış log<sub>{b}</sub> c = {m}, c = {=pow(b,m)}", "log<sub>{b}</sub>(c · x) = log<sub>{b}</sub> x + log<sub>{b}</sub> c; the increase is log<sub>{b}</sub> c = {m}, c = {=pow(b,m)}", "log<sub>{b}</sub>(c · x) = log<sub>{b}</sub> x + log<sub>{b}</sub> c; der Zuwachs ist log<sub>{b}</sub> c = {m}, c = {=pow(b,m)}"))] },
    // 2: tablodan basamak sayıları
    { vars: { m: ar(5, 9), n: ar(2, 4), s: v(0.6, 0.7, 0.8), t: v(0.45, 0.55, 0.65, 0.9) }, where: ["s != t"],
      text: ["A ve B pozitif tam sayılarının 10 tabanındaki yaklaşık logaritmaları tabloda verilmiştir.", "The table gives the approximate base-10 logarithms of the positive integers A and B.", "Die Tabelle gibt die ungefähren Zehnerlogarithmen der positiven ganzen Zahlen A und B an."],
      figure: (u, f) => cizel(f, [["N", "A", "B"], ["log N", f.n(Math.round((u.m + u.s) * 100) / 100), f.n(Math.round((u.n + u.t) * 100) / 100)]], [60, 60, 60]),
      parts: [M("", "m + 1", uclu("A sayısı kaç basamaklıdır?", "How many digits does A have?", "Wie viele Stellen hat A?"), uclu("{m} ≤ log A &lt; {=m+1} olduğundan basamak sayısı {=m+1}", "{m} ≤ log A &lt; {=m+1}, so A has {=m+1} digits", "{m} ≤ log A &lt; {=m+1}, also hat A {=m+1} Stellen")),
        M("", "m + n + 2", uclu("A · B çarpımı kaç basamaklıdır?", "How many digits does the product A · B have?", "Wie viele Stellen hat das Produkt A · B?"), uclu("log(A · B) ≈ {=m+s:2} + {=n+t:2} = {=m+n+s+t:2}, basamak sayısı {=m+n+2}", "log(A · B) ≈ {=m+s:2} + {=n+t:2} = {=m+n+s+t:2}, so {=m+n+2} digits", "log(A · B) ≈ {=m+s:2} + {=n+t:2} = {=m+n+s+t:2}, also {=m+n+2} Stellen")),
        M("", "floor(m + s - n - t) + 1", uclu("A / B bölümünün tam kısmı kaç basamaklıdır?", "How many digits does the integer part of A / B have?", "Wie viele Stellen hat der ganzzahlige Anteil von A / B?"), uclu("log(A / B) ≈ {=m+s:2} − {=n+t:2} = {=m+s-n-t:2}; bu sayının tam kısmının 1 fazlası {=floor(m+s-n-t)+1}", "log(A / B) ≈ {=m+s:2} − {=n+t:2} = {=m+s-n-t:2}; one more than its integer part is {=floor(m+s-n-t)+1}", "log(A / B) ≈ {=m+s:2} − {=n+t:2} = {=m+s-n-t:2}; der ganzzahlige Anteil davon plus 1 ist {=floor(m+s-n-t)+1}"))] },
    // 3: tanım kümesi, kök ve eşitsizlik
    { vars: { b: ar(2, 5), p: ar(1, 9), k: ar(1, 2) }, where: ["pow(b, k + 1) <= 130"],
      text: ["f(x) = log<sub>{b}</sub>(x − {p}) − {k} fonksiyonunun grafiği şekildedir (şekil temsilîdir).", "The figure shows the graph of f(x) = log<sub>{b}</sub>(x − {p}) − {k} (the figure is schematic).", "Die Abbildung zeigt den Graphen von f(x) = log<sub>{b}</sub>(x − {p}) − {k} (die Abbildung ist schematisch)."],
      figure: (u, f) => { const E = eksen(f, { x: [0, 10], y: [-2, 2], w: 290, h: 170 }); E.cerceve().fn((t) => (t > 2 ? 0.8 * Math.log(t - 2) - 0.5 : NaN), 2.16, 10, "plot", 200); E.s.add(f.line(E.X(2), E.Y(-2), E.X(2), E.Y(2), "dash")); E.yaz(9, 0.8 * Math.log(7) - 0.5, "f", 0, -12, { cls: "b" }); return E.s; },
      parts: [M("", "p + 1", uclu("Tanım kümesindeki en küçük tam sayı kaçtır?", "What is the smallest integer in the domain?", "Wie lautet die kleinste ganze Zahl im Definitionsbereich?"), uclu("x − {p} > 0, x > {p}; en küçük tam sayı {=p+1}", "x − {p} > 0, x > {p}; the smallest integer is {=p+1}", "x − {p} > 0, x > {p}; die kleinste ganze Zahl ist {=p+1}")),
        M("", "p + pow(b, k)", uclu("Grafik x eksenini hangi apsisli noktada keser?", "At which x does the graph cross the x-axis?", "Bei welchem x schneidet der Graph die x-Achse?"), uclu("log<sub>{b}</sub>(x − {p}) = {k}, x − {p} = {=pow(b,k)}, x = {=p+pow(b,k)}", "log<sub>{b}</sub>(x − {p}) = {k}, x − {p} = {=pow(b,k)}, x = {=p+pow(b,k)}", "log<sub>{b}</sub>(x − {p}) = {k}, x − {p} = {=pow(b,k)}, x = {=p+pow(b,k)}")),
        M("", "pow(b, k + 1)", uclu("f(x) ≤ 1 eşitsizliğini kaç x tam sayısı sağlar?", "How many integers x satisfy f(x) ≤ 1?", "Wie viele ganze Zahlen x erfüllen f(x) ≤ 1?"), uclu("0 &lt; x − {p} ≤ {b}<sup>{=k+1}</sup> = {=pow(b,k+1)}; x = {=p+1}, …, {=p+pow(b,k+1)} olmak üzere {=pow(b,k+1)} sayı", "0 &lt; x − {p} ≤ {b}<sup>{=k+1}</sup> = {=pow(b,k+1)}; x = {=p+1}, …, {=p+pow(b,k+1)}, that is {=pow(b,k+1)} integers", "0 &lt; x − {p} ≤ {b}<sup>{=k+1}</sup> = {=pow(b,k+1)}; x = {=p+1}, …, {=p+pow(b,k+1)}, also {=pow(b,k+1)} Zahlen"))] },
    // 4: girdi ölçeklenince grafik
    { vars: { b: ar(2, 4), k: ar(2, 3), m: ar(4, 10) }, where: ["m > k", "pow(b, m - k) <= 800"],
      text: ["f(x) = log<sub>{b}</sub> x ve g(x) = log<sub>{b}</sub>({=pow(b,k)}x) fonksiyonlarının grafikleri şekildedir (şekil temsilîdir).", "The figure shows the graphs of f(x) = log<sub>{b}</sub> x and g(x) = log<sub>{b}</sub>({=pow(b,k)}x) (the figure is schematic).", "Die Abbildung zeigt die Graphen von f(x) = log<sub>{b}</sub> x und g(x) = log<sub>{b}</sub>({=pow(b,k)}x) (die Abbildung ist schematisch)."],
      figure: (u, f) => { const E = eksen(f, { x: [0, 10], y: [-2, 4], w: 290, h: 190 }); E.cerceve().fn((t) => Math.log(t) * 0.8 - 0.4, 0.4, 10).fn((t) => Math.log(t) * 0.8 + 1.4, 0.15, 10); E.yaz(9.4, Math.log(9.4) * 0.8 - 0.4, "f", 0, 14, { cls: "b" }).yaz(9.4, Math.log(9.4) * 0.8 + 1.4, "g", 0, -12, { cls: "b" }); return E.s; },
      parts: [M("", "k", uclu("Her x > 0 için g(x) − f(x) kaçtır?", "What is g(x) − f(x) for every x > 0?", "Wie groß ist g(x) − f(x) für jedes x > 0?"), uclu("g(x) = log<sub>{b}</sub> {=pow(b,k)} + log<sub>{b}</sub> x = {k} + f(x); fark {k}", "g(x) = log<sub>{b}</sub> {=pow(b,k)} + log<sub>{b}</sub> x = {k} + f(x); the difference is {k}", "g(x) = log<sub>{b}</sub> {=pow(b,k)} + log<sub>{b}</sub> x = {k} + f(x); die Differenz ist {k}")),
        M("", "pow(b, m - k)", uclu("g(x) = {m} eşitliğini sağlayan x kaçtır?", "Which x satisfies g(x) = {m}?", "Für welches x gilt g(x) = {m}?"), uclu("{k} + log<sub>{b}</sub> x = {m}, log<sub>{b}</sub> x = {=m-k}, x = {=pow(b,m-k)}", "{k} + log<sub>{b}</sub> x = {m}, log<sub>{b}</sub> x = {=m-k}, x = {=pow(b,m-k)}", "{k} + log<sub>{b}</sub> x = {m}, log<sub>{b}</sub> x = {=m-k}, x = {=pow(b,m-k)}")),
        M("", "pow(b, k)", uclu("g(u) = f(w) ise w / u oranı kaçtır?", "If g(u) = f(w), what is the ratio w / u?", "Wenn g(u) = f(w) ist, wie groß ist das Verhältnis w / u?"), uclu("log<sub>{b}</sub>({=pow(b,k)}u) = log<sub>{b}</sub> w olduğundan w = {=pow(b,k)}u", "log<sub>{b}</sub>({=pow(b,k)}u) = log<sub>{b}</sub> w, so w = {=pow(b,k)}u", "log<sub>{b}</sub>({=pow(b,k)}u) = log<sub>{b}</sub> w, also w = {=pow(b,k)}u"))] },
    // 5: eşit aralıklı logaritma tablosu
    { vars: { a: ar(2, 5), g: v(3, 6), T: v(5, 6, 7, 8), h: ar(6, 8) }, where: ["h > a", "(h - a) % 3 != 0"],
      text: ["Bir uygulamanın t yıl sonundaki kullanıcı sayısı N(t) olup log N değerleri tabloda verilmiştir. Bu değerler her yıl aynı miktarda artmaktadır. (log 2 ≈ {=0.3:1} alınız.)", "An app has N(t) users after t years; the table gives log N. These values grow by the same amount every year. (Use log 2 ≈ {=0.3:1}.)", "Eine App hat nach t Jahren N(t) Nutzer; die Tabelle gibt log N an. Diese Werte wachsen jedes Jahr um denselben Betrag. (Verwende log 2 ≈ {=0.3:1}.)"],
      figure: (u, f) => { const d = u.g / 10; return cizel(f, [["t", "0", "1", "2"], ["log N", ...[0, 1, 2].map((i) => f.n(Math.round((u.a + i * d) * 10) / 10))]], [60, 54, 54, 54]); },
      parts: [M("", "pow(2, g / 3)", uclu("Kullanıcı sayısı her yıl yaklaşık kaç katına çıkıyor?", "By approximately what factor does the number of users grow each year?", "Mit welchem Faktor wächst die Nutzerzahl ungefähr jedes Jahr?"), uclu("Yıllık artış log N(t+1) − log N(t) = {=g/10:1} = log {=pow(2,g/3)}; çarpan {=pow(2,g/3)}", "The yearly increase is log N(t+1) − log N(t) = {=g/10:1} = log {=pow(2,g/3)}; the factor is {=pow(2,g/3)}", "Der jährliche Zuwachs ist log N(t+1) − log N(t) = {=g/10:1} = log {=pow(2,g/3)}; der Faktor ist {=pow(2,g/3)}")),
        M("", "a + T * g / 10", uclu("log N({T}) kaçtır?", "What is log N({T})?", "Wie groß ist log N({T})?"), uclu("{a} + {T} · {=g/10:1} = {=a+T*g/10:1}", "{a} + {T} · {=g/10:1} = {=a+T*g/10:1}", "{a} + {T} · {=g/10:1} = {=a+T*g/10:1}")),
        M(["yıl", "years", "Jahre"], "floor((h - a) * 10 / g) + 1", uclu("Kullanıcı sayısı ilk kez kaçıncı yılın sonunda 10<sup>{h}</sup> sayısını aşar?", "At the end of which year does the number of users first exceed 10<sup>{h}</sup>?", "Am Ende welches Jahres übersteigt die Nutzerzahl erstmals 10<sup>{h}</sup>?"), uclu("{a} + {=g/10:1}t > {h} olmalı; t > {=h-a} / {=g/10:1}, en küçük tam sayı {=floor((h-a)*10/g)+1}", "We need {a} + {=g/10:1}t > {h}; t > {=h-a} / {=g/10:1}, the smallest integer is {=floor((h-a)*10/g)+1}", "Es muss {a} + {=g/10:1}t > {h} gelten; t > {=h-a} / {=g/10:1}, die kleinste ganze Zahl ist {=floor((h-a)*10/g)+1}"))] },
  ]);
})();
