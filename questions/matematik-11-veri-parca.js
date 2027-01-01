// MATEMATİK · 11. sınıf (Maarif MAT.11 iki nicel değişkenli veri): parçalı ilişki ve alt gruplar. Eşikten sonra değişen
// eğim, serpme diyagramında iki küme, yanlış gruptan tahmin, ortalama noktası ve gruba göre artıklar; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-veri-parca.js adım adım yürütme, tarama ve ikiye bölme ile bağımsız olarak bulur.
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
  const MK = (answer, text, sol) => ({ ...M(["", "", ""], answer, 6, text, sol), kesir: true });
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
  const eT = (t) => [t, t, t];
  const KS = { kesir: true, decimals: 6 };
  const lg = (b, x) => Math.log(x) / Math.log(b);
  const S0 = ["", "", ""];
  const graf = (f, x, y, o = {}) => eksen(f, { x, y, w: 270, h: 190, sol: 38, ...o }).cerceve();
  const tablo = (f, ust, alt) => { const s = f.svg(20 + 60 * ust.length, 70); [ust, alt].forEach((sat, i) => sat.forEach((h, j) => { s.add(f.poly([[10 + j * 60, 6 + i * 29], [70 + j * 60, 6 + i * 29], [70 + j * 60, 35 + i * 29], [10 + j * 60, 35 + i * 29]], "ln"), f.text(40 + j * 60, 21 + i * 29, h, { size: 13 })); })); return s; };
  const yazi = (f, x, y, t, o = {}) => f.text(x, y, t, Object.assign({ size: 12 }, o));
  const uc3 = (s) => [s, s, s];
  const alt = (n) => String(n).replace(/[0-9]/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
  const ustu = (n) => String(n).replace(/[0-9]/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
  // grafik: eğriler [fn, sınıf, başlangıç, bitiş]; x işaretleri, y işaretleri
  const cizim = (f, x, y, egri, o = {}) => {
    const E = eksen(f, { x, y, w: 300, h: 200, sol: 34, ax: o.ax || "x", ay: o.ay || "y" }).cerceve();
    egri.forEach(([g, cls, p, q]) => E.fn(g, p === undefined ? x[0] : p, q === undefined ? x[1] : q, cls || "plot", 600));
    (o.xs || []).forEach((t) => E.xt(t));
    (o.ys || []).forEach((t) => E.yt(t));
    return E;
  };
  const L2 = (a, b) => Math.log(a) / Math.log(b);
  // grafikte iki eğri için küçük açıklama: sağ üstte çizgi örneği ve ad
  const anahtar = (E, f, adlar, x0 = 222, y0 = 12) => adlar.forEach(([cls, ad], i) => E.s.add(f.line(x0, y0 + i * 17, x0 + 15, y0 + i * 17, cls), f.text(x0 + 20, y0 + i * 17, ad, { size: 12, a: "start" })));

  // adlı kutu ve yatay ok
  const kutu = (f, s, x, y, w, t) => { s.add(f.poly([[x, y], [x + w, y], [x + w, y + 30], [x, y + 30]], "obj"), f.text(x + w / 2, y + 15, t, { size: 13 })); };
  const sg = (n) => (n < 0 ? "−" + Math.abs(n) : String(n));

  const tab = (f, g, sat) => { const s = f.svg(8 + g.reduce((a, b) => a + b, 0), 12 + 28 * sat.length); s.add(f.table(4, 6, g, 28, sat)); return s; };
  // veri düzlemi: doğru parçaları [x1, y1, x2, y2, sınıf], dolu (A) ve boş (B) noktalar, eksen işaretleri
  const duz = (f, X, Y, { par = [], A = [], B = [], xs = [], ys = [], ax = "x", ay = "y" } = {}) => {
    const E = eksen(f, { x: [0, X], y: [0, Y], w: 300, h: 210, sol: 40, ax, ay }).cerceve();
    par.forEach(([p, q, r, t, cls]) => E.s.add(f.line(E.X(p), E.Y(q), E.X(r), E.Y(t), cls || "plot")));
    A.forEach(([p, q]) => E.s.add(f.dot(E.X(p), E.Y(q), 3.2)));
    B.forEach(([p, q]) => E.s.add(f.circle(E.X(p), E.Y(q), 3.8, "ln")));
    xs.forEach((t) => E.xt(t)); ys.forEach((t) => E.yt(t));
    return E;
  };
  // doğrunun çevresine simetrik serpilmiş noktalar
  const serp = (m, n, xs, e) => xs.map((x, i) => [x, m * x + n + (i % 2 ? -e : e)]);
  const dz = (m, n) => "y = " + (m === 1 ? "" : m) + "x + " + n;

  // ---------- 1) kolay ----------
  kalip("mat-11-veri-parca-kolay", "mat-veri", 11, 1, [
    // 1: eşikten sonra eğimi değişen büyümede tahmin
    K({ n: ar(5, 20), m1: ar(3, 6), m2: ar(1, 2), e: ar(3, 6), u: ar(2, 6), X: "e + u" }, "n + m1 * e + m2 * u", ["n + m1 * X", "n + m2 * X", "n + m1 * e + m2 * X", "m1 * e + m2 * u"], [],
      ["Bir fidanın boyu (cm) ilk {e} haftada y = {m1}x + {n} modeline uyuyor; {e}. haftadan sonra ise haftada yalnız {m2} cm uzuyor (x: hafta, şekil). Bu parçalı modele göre {X}. haftada boyu kaç cm olur?", "A sapling's height (cm) follows y = {m1}x + {n} during the first {e} weeks; after week {e} it grows only {m2} cm per week (x: weeks, figure). According to this two-part model, how tall is it in week {X}?", "Die Höhe (cm) eines Setzlings folgt in den ersten {e} Wochen y = {m1}x + {n}; nach Woche {e} wächst er nur noch {m2} cm pro Woche (x: Wochen, Abbildung). Wie hoch ist er nach diesem zweiteiligen Modell in Woche {X}?"],
      [["{e}. haftada boy: {m1} · {e} + {n} = {=m1*e+n}", "Height in week {e}: {m1} · {e} + {n} = {=m1*e+n}", "Höhe in Woche {e}: {m1} · {e} + {n} = {=m1*e+n}"],
        ["Kalan {X} − {e} = {u} hafta boyunca: {if:m2 == 1|{u}|{m2} · {u} = {=m2*u}}", "During the remaining {X} − {e} = {u} weeks: {if:m2 == 1|{u}|{m2} · {u} = {=m2*u}}", "In den übrigen {X} − {e} = {u} Wochen: {if:m2 == 1|{u}|{m2} · {u} = {=m2*u}}"],
        "{=m1*e+n} + {=m2*u} = {y}"],
      { figure: (u, f) => { const y1 = u.n + u.m1 * u.e, X = u.X + 2, yX = y1 + u.m2 * (X - u.e); return duz(f, X, yX * 1.15, { par: [[0, u.n, u.e, y1], [u.e, y1, X, yX]], xs: [u.e], ys: [u.n], ax: "x", ay: "y (cm)" }).s; } }),
    // 2: yanlış grubun doğrusuyla yapılan tahminin hatası
    K({ m2: ar(2, 5), d: ar(1, 3), n2: ar(5, 20), g: ar(3, 15), X: ar(4, 12), m1: "m2 + d", n1: "n2 + g" }, "d * X + g", ["d * X", "g", "m1 * X + n1", "m2 * X + n2"], [],
      ["Serpme diyagramında iki küme vardır: A türü için eğilim doğrusu y = {m1}x + {n1}, B türü için y = {m2}x + {n2} bulunmuştur. x = {X} olan A türünden bir örnek yanlışlıkla B doğrusuyla tahmin ediliyor. Bu tahmin, A doğrusunun tahmininden kaç birim küçüktür?", "A scatter plot shows two clusters: the trend line is y = {m1}x + {n1} for type A and y = {m2}x + {n2} for type B. A specimen of type A with x = {X} is mistakenly predicted with line B. By how many units is this prediction below the prediction of line A?", "Ein Streudiagramm zeigt zwei Punktwolken: Für Sorte A ist die Trendgerade y = {m1}x + {n1}, für Sorte B y = {m2}x + {n2}. Ein Exemplar der Sorte A mit x = {X} wird versehentlich mit der Geraden B geschätzt. Um wie viele Einheiten liegt diese Schätzung unter der der Geraden A?"],
      [["A doğrusu: {m1} · {X} + {n1} = {=m1*X+n1}", "Line A: {m1} · {X} + {n1} = {=m1*X+n1}", "Gerade A: {m1} · {X} + {n1} = {=m1*X+n1}"],
        ["B doğrusu: {m2} · {X} + {n2} = {=m2*X+n2}", "Line B: {m2} · {X} + {n2} = {=m2*X+n2}", "Gerade B: {m2} · {X} + {n2} = {=m2*X+n2}"],
        "{=m1*X+n1} − {=m2*X+n2} = {y}"],
      { figure: (u, f) => { const X = 14, top = u.m1 * X + u.n1; return duz(f, X, top * 1.15, { par: [[0, u.n1, X, top, "plot"], [0, u.n2, X, u.m2 * X + u.n2, "dash"]], A: serp(u.m1, u.n1, [1, 3, 5, 7, 9], 2), B: serp(u.m2, u.n2, [4, 6, 8, 10, 12], 2) }).s; } }),
    // 3: iki doğrunun aynı tahmini verdiği eşik
    K({ m2: ar(1, 4), d: ar(1, 4), n1: ar(2, 15), X: ar(3, 12), m1: "m2 + d", n2: "n1 + d * X" }, "X", ["n2 - n1", "m1 * X + n1", "X + d", "2 * X"], ["d > 1"],
      ["Yeni ve eski tip pillerle yapılan ölçümlerden iki eğilim doğrusu bulunmuştur: eski tip için y = {if:m2 == 1||{m2}}x + {n2}, yeni tip için y = {m1}x + {n1} (x: sıcaklık düzeyi, y: çalışma süresi; şekil). Hangi x değerinde iki doğru aynı süreyi tahmin eder?", "Measurements on an old and a new type of battery give two trend lines: y = {if:m2 == 1||{m2}}x + {n2} for the old type and y = {m1}x + {n1} for the new type (x: temperature level, y: running time; figure). For which x do both lines predict the same time?", "Messungen an alten und neuen Batterien liefern zwei Trendgeraden: y = {if:m2 == 1||{m2}}x + {n2} für den alten und y = {m1}x + {n1} für den neuen Typ (x: Temperaturstufe, y: Laufzeit; Abbildung). Für welches x sagen beide Geraden dieselbe Zeit voraus?"],
      [["{m1}x + {n1} = {if:m2 == 1||{m2}}x + {n2}", "{m1}x + {n1} = {if:m2 == 1||{m2}}x + {n2}", "{m1}x + {n1} = {if:m2 == 1||{m2}}x + {n2}"],
        "{d}x = {=n2-n1} ⇒ x = {y}"],
      { figure: (u, f) => { const X = u.X * 1.8, top = u.m1 * X + u.n1; const E = duz(f, X, Math.max(top, u.m2 * X + u.n2) * 1.1, { par: [[0, u.n1, X, top, "plot"], [0, u.n2, X, u.m2 * X + u.n2, "dash"]] }); anahtar(E, f, [["plot", dil(f, "yeni", "new", "neu")], ["dash", dil(f, "eski", "old", "alt")]], 230, 150); return E.s; } }),
    // 4: kırık doğru grafiğinden eğim kaybı
    K({ n: ar(4, 20), m2: ar(1, 4), s: ar(2, 5), e: ar(3, 6), u: ar(3, 6), m1: "m2 + s", X: "e + u", y1: "n + m1 * e", y2: "n + m1 * e + m2 * u" }, "s", ["m1", "m2", "m1 + m2", "s * e"], [],
      ["Bir işçinin ürettiği parça sayısı (y) ile çalışma günü (x) arasındaki ilişki, şekildeki gibi iki doğru parçasıyla modellenmiştir. {e}. günden sonra günlük artış, önceki artıştan kaç parça azdır?", "The relation between a worker's working days (x) and parts produced (y) is modelled by the two line segments in the figure. After day {e}, by how many parts is the daily increase smaller than before?", "Der Zusammenhang zwischen den Arbeitstagen (x) und den gefertigten Teilen (y) wird durch die beiden Strecken der Abbildung beschrieben. Um wie viele Teile ist die tägliche Zunahme nach Tag {e} kleiner als vorher?"],
      [["İlk parça: ({y1} − {n}) / {e} = {m1}", "First segment: ({y1} − {n}) / {e} = {m1}", "Erste Strecke: ({y1} − {n}) / {e} = {m1}"],
        ["İkinci parça: ({y2} − {y1}) / ({X} − {e}) = {m2}", "Second segment: ({y2} − {y1}) / ({X} − {e}) = {m2}", "Zweite Strecke: ({y2} − {y1}) / ({X} − {e}) = {m2}"],
        "{m1} − {m2} = {y}"],
      { figure: (u, f) => { const X = u.X * 1.12; const E = duz(f, X, u.y2 * 1.15, { par: [[0, u.n, u.e, u.y1], [u.e, u.y1, u.X, u.y2]] }); [[u.e, u.y1], [u.X, u.y2]].forEach(([p, q]) => E.iz(p, q)); [[0, u.n], [u.e, u.y1], [u.X, u.y2]].forEach(([p, q]) => E.nk(p, q)); E.xt(u.e).xt(u.X); E.yt(u.y1); E.yt(u.y2); E.s.add(f.text(E.X(0) - 7, E.Y(u.n), f.n(u.n), { size: 12, a: "end" })); return E.s; } }),
    // 5: yeni ölçümün iki gruptan hangisine yakın olduğu
    K({ m: ar(2, 5), n2: ar(3, 12), G: ar(8, 16), e: ar(1, 4), X: ar(4, 10), n1: "n2 + G", Y: "m * X + n1 - e" }, "e", ["G - e", "G", "G + e", "2 * e + G"], ["G > 2 * e + 1"],
      ["İki alt grubun eğilim doğruları y = {m}x + {n1} (I. grup) ve y = {m}x + {n2} (II. grup) bulunmuştur. Grubu bilinmeyen bir kişi ({X}, {Y}) olarak ölçülüyor (şekil). Kişi, doğrusuna düşeyde daha yakın olduğu gruba yazılacaktır. Ölçülen y ile bu grubun tahmini arasındaki fark kaç birimdir?", "The trend lines of two subgroups are y = {m}x + {n1} (group I) and y = {m}x + {n2} (group II). A person of unknown group is measured as ({X}, {Y}) (figure). The person is assigned to the group whose line is vertically closer. By how many units do the measured y and that group's prediction differ?", "Die Trendgeraden zweier Teilgruppen sind y = {m}x + {n1} (Gruppe I) und y = {m}x + {n2} (Gruppe II). Eine Person unbekannter Gruppe wird als ({X}, {Y}) gemessen (Abbildung). Sie wird der Gruppe zugeordnet, deren Gerade in y-Richtung näher liegt. Um wie viele Einheiten unterscheiden sich der gemessene y-Wert und die Vorhersage dieser Gruppe?"],
      [["I. grubun tahmini: {m} · {X} + {n1} = {=m*X+n1}, artık {Y} − {=m*X+n1} = −{e}", "Group I predicts {m} · {X} + {n1} = {=m*X+n1}, residual {Y} − {=m*X+n1} = −{e}", "Gruppe I sagt {m} · {X} + {n1} = {=m*X+n1} voraus, Residuum {Y} − {=m*X+n1} = −{e}"],
        ["II. grubun tahmini: {m} · {X} + {n2} = {=m*X+n2}, artık {=Y-m*X-n2}", "Group II predicts {m} · {X} + {n2} = {=m*X+n2}, residual {=Y-m*X-n2}", "Gruppe II sagt {m} · {X} + {n2} = {=m*X+n2} voraus, Residuum {=Y-m*X-n2}"],
        ["I. grubun doğrusu daha yakın: fark {y}", "The line of group I is closer: the difference is {y}", "Die Gerade von Gruppe I liegt näher: der Unterschied ist {y}"]],
      { figure: (u, f) => { const X = 13, top = u.m * X + u.n1; const E = duz(f, X, top * 1.15, { par: [[0, u.n1, X, top, "plot"], [0, u.n2, X, u.m * X + u.n2, "dash"]] }); E.s.add(f.dot(E.X(u.X), E.Y(u.Y), 4.5), f.text(E.X(u.X) + 10, E.Y(u.Y) + 1, "P", { size: 13, cls: "b", a: "start", halo: true })); anahtar(E, f, [["plot", "I"], ["dash", "II"]], 250, 150); return E.s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-veri-parca-orta", "mat-veri", 11, 2, [
    // 1: parçalı modelde tahminden x'e dönme
    K({ m2: ar(2, 5), r: ar(2, 3), n: ar(4, 20), e: ar(3, 6), u: ar(2, 8), m1: "r * m2", X: "e + u", Y: "n + m1 * e + m2 * u" }, "X", ["(Y - n) / m2", "X - e", "X + e", "Y - n - m1 * e"], ["Y <= 100"],
      ["Bir koşucunun haftalık antrenman mesafesi (km) ilk {e} haftada y = {m1}x + {n} ile, sonraki haftalarda ise haftada {m2} km artışla modelleniyor; model {e}. haftada süreklidir (x: hafta, şekil). Model kaçıncı haftada {Y} km tahmin eder?", "A runner's weekly training distance (km) is modelled by y = {m1}x + {n} in the first {e} weeks and afterwards by an increase of {m2} km per week; the model is continuous at week {e} (x: week, figure). In which week does it predict {Y} km?", "Die wöchentliche Trainingsstrecke (km) einer Läuferin wird in den ersten {e} Wochen durch y = {m1}x + {n} beschrieben, danach steigt sie um {m2} km pro Woche; das Modell ist in Woche {e} stetig (x: Woche, Abbildung). In welcher Woche sagt es {Y} km voraus?"],
      [["{e}. haftada: {m1} · {e} + {n} = {=m1*e+n} km", "In week {e}: {m1} · {e} + {n} = {=m1*e+n} km", "In Woche {e}: {m1} · {e} + {n} = {=m1*e+n} km"],
        ["{Y} &gt; {=m1*e+n}, o hâlde ikinci parça: {Y} − {=m1*e+n} = {=Y-m1*e-n}", "{Y} &gt; {=m1*e+n}, so the second part applies: {Y} − {=m1*e+n} = {=Y-m1*e-n}", "{Y} &gt; {=m1*e+n}, also gilt der zweite Teil: {Y} − {=m1*e+n} = {=Y-m1*e-n}"],
        "{e} + {=Y-m1*e-n} / {m2} = {y}"],
      { figure: (u, f) => { const y1 = u.n + u.m1 * u.e, X = u.X + 3, yX = y1 + u.m2 * (X - u.e); const E = duz(f, X, yX * 1.15, { par: [[0, u.n, u.e, y1], [u.e, y1, X, yX]], xs: [u.e], ax: "x", ay: "y (km)" }); E.s.add(f.line(E.X(0), E.Y(u.Y), E.X(X), E.Y(u.Y), "dash")); E.yt(u.Y); return E.s; } }),
    // 2: grup ortalama noktasından eksik x
    K({ c: ar(6, 14), m: ar(2, 5), n: ar(3, 15), a: ar(1, 4), b: ar(1, 4), p: ar(1, 2), q: ar(1, 3), x1: "c - a", x2: "c + b", x3: "c - p", K: "c + a - b + p", y1: "m * x1 + n + q", y2: "m * x2 + n - q", y3: "m * x3 + n - q", y4: "m * K + n + q" }, "K", ["c", "4 * c - x1 - x2", "y4 - n", "K + c"], ["x1 >= 1", "x3 >= 1", "x1 != x3", "K >= 1", "K != x2", "K != x1", "K != x3", "K != c"],
      ["Bir grubun eğilim doğrusu y = {m}x + {n} olup grubun (x̄, ȳ) noktasından geçer. Gruptaki dört ölçümden birinin x değeri (K) silinmiştir (tablo). K kaçtır?", "A group's trend line y = {m}x + {n} passes through the group's point (x̄, ȳ). The x-value (K) of one of the four readings was erased (table). What is K?", "Die Trendgerade y = {m}x + {n} einer Gruppe geht durch deren Punkt (x̄, ȳ). Bei einer der vier Messungen fehlt der x-Wert (K, Tabelle). Wie groß ist K?"],
      [["ȳ = ({y1} + {y2} + {y3} + {y4}) / 4 = {=(y1+y2+y3+y4)/4}", "ȳ = ({y1} + {y2} + {y3} + {y4}) / 4 = {=(y1+y2+y3+y4)/4}", "ȳ = ({y1} + {y2} + {y3} + {y4}) / 4 = {=(y1+y2+y3+y4)/4}"],
        "{m}x̄ + {n} = {=(y1+y2+y3+y4)/4} ⇒ x̄ = {c}",
        "K = 4 · {c} − ({x1} + {x2} + {x3}) = {y}"],
      { figure: (u, f) => tab(f, [40, 50, 50, 50, 50], [["x", f.n(u.x1), f.n(u.x2), f.n(u.x3), "K"], ["y", f.n(u.y1), f.n(u.y2), f.n(u.y3), f.n(u.y4)]]) }),
    // 3: sürekli iki parçalı modelde eşik
    K({ e: ar(3, 9), d: ar(2, 5), m2: ar(1, 3), n: ar(3, 15), u: ar(3, 9), m1: "m2 + d", X: "e + u", Y: "n + m1 * e + m2 * u" }, "e", ["X - e", "d * e", "e + d", "X"], [],
      ["Bir uygulamada puan (y), çalışma saati (x) için önce y = {m1}x + {n} ile artıyor; bilinmeyen bir eşikten sonra saat başına artış {m2} puana iniyor (model sürekli, şekil temsilîdir). {X}. saatte model {Y} puan veriyor. Eşik kaçıncı saattir?", "In an app the score (y) first grows with study hours (x) as y = {m1}x + {n}; after an unknown threshold it grows by only {if:m2 == 1|1 point|{m2} points} per hour (the model is continuous, figure not to scale). At hour {X} the model gives {Y} points. At which hour is the threshold?", "In einer App steigt die Punktzahl (y) mit den Lernstunden (x) zunächst nach y = {m1}x + {n}; ab einer unbekannten Schwelle sind es nur noch {if:m2 == 1|1 Punkt|{m2} Punkte} pro Stunde (Modell stetig, Abbildung nicht maßstabsgetreu). In Stunde {X} liefert das Modell {Y} Punkte. In welcher Stunde liegt die Schwelle?"],
      [["Eşik e ise Y = {m1}e + {n} + {if:m2 == 1||{m2}}({X} − e)", "If the threshold is e, then Y = {m1}e + {n} + {if:m2 == 1||{m2}}({X} − e)", "Ist e die Schwelle, so ist Y = {m1}e + {n} + {if:m2 == 1||{m2}}({X} − e)"],
        "{Y} = {d}e + {=n+m2*X} ⇒ {d}e = {=Y-n-m2*X}",
        "e = {=Y-n-m2*X} / {d} = {y}"],
      { figure: (u, f) => { const E = eksen(f, { x: [0, 10], y: [0, 10], w: 280, h: 190, sol: 40, ax: "x", ay: "y" }).cerceve(); E.s.add(f.line(E.X(0), E.Y(1.5), E.X(4.5), E.Y(7), "plot"), f.line(E.X(4.5), E.Y(7), E.X(9.5), E.Y(9), "plot"), f.line(E.X(4.5), E.Y(7), E.X(4.5), E.Y(0), "dash"), f.line(E.X(8.5), E.Y(8.6), E.X(8.5), E.Y(0), "dash")); E.nk(8.5, 8.6); E.s.add(f.text(E.X(4.5), E.Y(0) + 13, "?", { size: 13 }), f.text(E.X(8.5), E.Y(0) + 13, f.n(u.X), { size: 12 }), f.text(E.X(8.5) - 6, E.Y(8.6) - 13, "(" + f.n(u.X) + ", " + f.n(u.Y) + ")", { size: 12, a: "end", halo: true })); return E.s; } }),
    // 4: aynı y'ye iki grubun ulaştığı x'lerin farkı
    K({ m2: ar(2, 4), d: ar(1, 3), n1: ar(4, 15), a: ar(3, 10), D: ar(2, 6), m1: "m2 + d", Y: "m1 * a + n1", b: "a + D", n2: "Y - m2 * b" }, "D", ["a", "b", "a + b", "m2 * D"], ["n2 >= 1"],
      ["Yetişkinler için y = {m1}x + {n1}, çocuklar için y = {m2}x + {n2} eğilim doğruları bulunmuştur (x: alıştırma sayısı, y: puan; şekil). {Y} puan tahmini, çocuklarda yetişkinlerden kaç alıştırma sonra elde edilir?", "Trend lines y = {m1}x + {n1} for adults and y = {m2}x + {n2} for children were found (x: number of exercises, y: score; figure). How many more exercises do children need than adults for a predicted score of {Y}?", "Für Erwachsene ergab sich die Trendgerade y = {m1}x + {n1}, für Kinder y = {m2}x + {n2} (x: Anzahl Übungen, y: Punkte; Abbildung). Wie viele Übungen mehr brauchen Kinder als Erwachsene für die vorhergesagten {Y} Punkte?"],
      [["Yetişkin: {m1}x + {n1} = {Y} ⇒ x = {a}", "Adults: {m1}x + {n1} = {Y} ⇒ x = {a}", "Erwachsene: {m1}x + {n1} = {Y} ⇒ x = {a}"],
        ["Çocuk: {m2}x + {n2} = {Y} ⇒ x = {b}", "Children: {m2}x + {n2} = {Y} ⇒ x = {b}", "Kinder: {m2}x + {n2} = {Y} ⇒ x = {b}"],
        "{b} − {a} = {y}"],
      { figure: (u, f) => { const X = u.b * 1.2, top = Math.max(u.m1 * X + u.n1, u.m2 * X + u.n2); const E = duz(f, X, Math.max(u.Y * 1.35, u.m2 * X + u.n2 + 2), { ys: [], ax: "x", ay: "y" }); E.fn((x) => u.m1 * x + u.n1, 0, X, "plot", 300).fn((x) => u.m2 * x + u.n2, 0, X, "dash", 300); E.s.add(f.line(E.X(0), E.Y(u.Y), E.X(X), E.Y(u.Y), "thin")); E.yt(u.Y); anahtar(E, f, [["plot", dil(f, "yetişkin", "adults", "Erwachsene")], ["dash", dil(f, "çocuk", "children", "Kinder")]], 190, 150); return E.s; } }),
    // 5: gruplar birleşince ilişkinin yönü döner
    K({ m: ar(1, 4), s: ar(1, 4), d: ar(4, 8), k: ar(2, 6), x1: ar(3, 6), y2: ar(8, 20), x2: "x1 + d", y1: "y2 + s * d" }, "k * (m + s)", ["k * m", "k * s", "k * abs(m - s)", "s * d"], ["m != s", "y1 <= 60"],
      ["İki grubun her birinde eğilim doğrusunun eğimi {m} bulunmuştur. Grupların ortalama noktaları P({x1}, {y1}) ve Q({x2}, {y2}); bütün veriye uydurulan doğru P ile Q'dan geçiyor (şekil). x değeri {k} artınca grup doğrusunun tahmin değişimi, birleşik doğrununkinden kaç birim fazladır?", "Within each of two groups the trend line has slope {m}. The group mean points are P({x1}, {y1}) and Q({x2}, {y2}), and the line fitted to all data passes through P and Q (figure). When x grows by {k}, by how many units does the change predicted within a group exceed that of the combined line?", "In jeder der beiden Gruppen hat die Trendgerade die Steigung {m}. Die Gruppenmittelpunkte sind P({x1}, {y1}) und Q({x2}, {y2}), und die an alle Daten angepasste Gerade geht durch P und Q (Abbildung). Wenn x um {k} wächst, um wie viele Einheiten ist die in einer Gruppe vorhergesagte Änderung größer als die der gemeinsamen Geraden?"],
      [["Birleşik doğrunun eğimi: ({y2} − {y1}) / ({x2} − {x1}) = −{s}", "Slope of the combined line: ({y2} − {y1}) / ({x2} − {x1}) = −{s}", "Steigung der gemeinsamen Geraden: ({y2} − {y1}) / ({x2} − {x1}) = −{s}"],
        ["Değişimler: grup içi +{=m*k}, birleşik −{=s*k}", "Changes: within a group +{=m*k}, combined −{=s*k}", "Änderungen: in der Gruppe +{=m*k}, gemeinsam −{=s*k}"],
        "{=m*k} − (−{=s*k}) = {y}"],
      { figure: (u, f) => { const X = u.x2 + 4, Y = u.y1 + u.m * 4 + 5; const grup = (a, b) => [-2, -1, 1, 2].map((t, i) => [a + t, b + u.m * t + (i % 2 ? 1 : -1)]); const E = duz(f, X, Y, { A: grup(u.x1, u.y1), B: grup(u.x2, u.y2), xs: [u.x1, u.x2], ax: "x", ay: "y" }); E.s.add(f.line(E.X(u.x1), E.Y(u.y1), E.X(u.x2), E.Y(u.y2), "plot")); E.nk(u.x1, u.y1).nk(u.x2, u.y2); E.s.add(f.text(E.X(u.x1) + 2, E.Y(u.y1) - 17, "P", { size: 13, cls: "b", halo: true }), f.text(E.X(u.x2) - 2, E.Y(u.y2) + 19, "Q", { size: 13, cls: "b", halo: true })); return E.s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-veri-parca-zor", "mat-veri", 11, 3, [
    // 1: eşik kesişimden; eşiğin iki yanındaki tahminlerin toplamı
    K({ e: ar(5, 10), m1: ar(3, 6), m2: ar(1, 2), n1: ar(2, 15), u: ar(2, 4), w: ar(2, 6), n2: "n1 + (m1 - m2) * e", a: "e - u", b: "e + w" }, "m1 * a + n1 + m2 * b + n2", ["m1 * a + n1 + m1 * b + n1", "m2 * a + n2 + m2 * b + n2", "m2 * a + n2 + m1 * b + n1", "m2 * b + n2"], [],
      ["Bir parçalı modelde küçük x değerleri için y = {m1}x + {n1}, büyük x değerleri için y = {if:m2 == 1||{m2}}x + {n2} kullanılıyor; geçiş iki doğrunun kesiştiği eşikte yapılıyor (şekil). x = {a} ve x = {b} için model tahminlerinin toplamı kaçtır?", "A two-part model uses y = {m1}x + {n1} for small x and y = {if:m2 == 1||{m2}}x + {n2} for large x; it switches at the threshold where the two lines intersect (figure). What is the sum of the model's predictions at x = {a} and x = {b}?", "Ein zweiteiliges Modell nutzt für kleine x die Gerade y = {m1}x + {n1} und für große x die Gerade y = {if:m2 == 1||{m2}}x + {n2}; gewechselt wird an der Schwelle, wo sich die Geraden schneiden (Abbildung). Wie groß ist die Summe der Modellwerte für x = {a} und x = {b}?"],
      [["Eşik: {m1}x + {n1} = {if:m2 == 1||{m2}}x + {n2} ⇒ x = {e}", "Threshold: {m1}x + {n1} = {if:m2 == 1||{m2}}x + {n2} ⇒ x = {e}", "Schwelle: {m1}x + {n1} = {if:m2 == 1||{m2}}x + {n2} ⇒ x = {e}"],
        ["{a} &lt; {e}: {m1} · {a} + {n1} = {=m1*a+n1}", "{a} &lt; {e}: {m1} · {a} + {n1} = {=m1*a+n1}", "{a} &lt; {e}: {m1} · {a} + {n1} = {=m1*a+n1}"],
        ["{b} &gt; {e}: {if:m2 == 1||{m2} · }{b} + {n2} = {=m2*b+n2}", "{b} &gt; {e}: {if:m2 == 1||{m2} · }{b} + {n2} = {=m2*b+n2}", "{b} &gt; {e}: {if:m2 == 1||{m2} · }{b} + {n2} = {=m2*b+n2}"],
        "{=m1*a+n1} + {=m2*b+n2} = {y}"],
      { figure: (u, f) => { const X = u.b + 3, Y = u.m2 * X + u.n2 + 4; const E = duz(f, X, Y * 1.15, { ax: "x", ay: "y" }); E.fn((x) => u.m1 * x + u.n1, 0, X, "plot", 300).fn((x) => u.m2 * x + u.n2, 0, X, "dash", 300); anahtar(E, f, [["plot", dz(u.m1, u.n1)], ["dash", dz(u.m2, u.n2)]], 62, 18); return E.s; } }),
    // 2: artık toplamı sıfır koşulundan sabit, sonra grubun artık toplamı
    K({ m: ar(2, 5), c: ar(3, 20), g: ar(2, 6), x: ar(1, 4), i: ar(1, 2), j: ar(1, 2) }, "3 * g", ["g", "6 * g", "c", "4 * g"], ["c != 3 * g"],
      ["Bir sınıftaki A ve B grubunun ölçümleri tabloda verilmiştir. Bütün altı ölçüm için eğimi {m} olan y = {m}x + c doğrusu, artıkların toplamı 0 olacak biçimde seçiliyor. A grubunun artıkları toplamı kaçtır?", "The readings of groups A and B of a class are in the table. For all six readings a line y = {m}x + c with slope {m} is chosen so that the residuals add up to 0. What is the sum of the residuals of group A?", "Die Messwerte der Gruppen A und B einer Klasse stehen in der Tabelle. Für alle sechs Werte wird die Gerade y = {m}x + c mit Steigung {m} so gewählt, dass die Residuen die Summe 0 haben. Wie groß ist die Summe der Residuen von Gruppe A?"],
      [["y − {m}x farkları: A için {=c+g+i}, {=c+g-i}, {=c+g}; B için {=c-g+j}, {=c-g-j}, {=c-g}", "Differences y − {m}x: A gives {=c+g+i}, {=c+g-i}, {=c+g}; B gives {=c-g+j}, {=c-g-j}, {=c-g}", "Differenzen y − {m}x: für A {=c+g+i}, {=c+g-i}, {=c+g}; für B {=c-g+j}, {=c-g-j}, {=c-g}"],
        ["c, altı farkın ortalamasıdır: {=6*c} / 6 = {c}", "c is the mean of the six differences: {=6*c} / 6 = {c}", "c ist der Mittelwert der sechs Differenzen: {=6*c} / 6 = {c}"],
        ["A'nın artıkları (fark − {c}) toplamı: {=g+i} + {=g-i} + {g} = {y}", "Residuals of A (difference − {c}) add up to {=g+i} + {=g-i} + {g} = {y}", "Residuen von A (Differenz − {c}): {=g+i} + {=g-i} + {g} = {y}"]],
      { figure: (u, f) => { const xa = [u.x, u.x + 2, u.x + 4], xb = [u.x + 1, u.x + 3, u.x + 5], ya = [u.g + u.i, u.g - u.i, u.g], yb = [-u.g + u.j, -u.g - u.j, -u.g]; const y = (x, r) => f.n(u.m * x + u.c + r); return tab(f, [50, 40, 40, 40, 40, 40, 40], [[dil(f, "grup", "group", "Gruppe"), "A", "A", "A", "B", "B", "B"], ["x", ...xa.map((t) => f.n(t)), ...xb.map((t) => f.n(t))], ["y", ...xa.map((t, k) => y(t, ya[k])), ...xb.map((t, k) => y(t, yb[k]))]]); } }),
    // 3: iki grafikten doğruları okuyup aynı tahmini veren x
    K({ m1: ar(1, 3), d: ar(1, 2), X: ar(4, 10), t: ar(1, 4), n2: ar(2, 8), m2: "m1 + d", x: "X - t", n1: "m2 * x + n2 - m1 * X" }, "x", ["X", "X + t", "m1 * X + n1", "t"], ["n1 >= 1", "n1 != n2", "x >= 2", "n1 <= 30"],
      ["İki grubun eğilim doğrularının her birinden ikişer nokta tabloda verilmiştir. I. grupta x = {X} olan bir bireyin tahmini y değerini, II. grupta x kaç olan bireyin tahmini de verir?", "The table gives two points on the trend line of each of two groups. A member of group I with x = {X} has a certain predicted y. For which x does a member of group II get the same prediction?", "Die Tabelle gibt von den Trendgeraden zweier Gruppen je zwei Punkte an. Ein Mitglied der Gruppe I mit x = {X} hat einen bestimmten vorhergesagten Wert y. Für welches x erhält ein Mitglied der Gruppe II dieselbe Vorhersage?"],
      [["I: eğim ({=n1+2*m1} − {n1}) / 2 = {m1}, y = {if:m1 == 1||{m1}}x + {n1}", "I: slope ({=n1+2*m1} − {n1}) / 2 = {m1}, y = {if:m1 == 1||{m1}}x + {n1}", "I: Steigung ({=n1+2*m1} − {n1}) / 2 = {m1}, y = {if:m1 == 1||{m1}}x + {n1}"],
        ["II: eğim ({=n2+2*m2} − {n2}) / 2 = {m2}, y = {m2}x + {n2}", "II: slope ({=n2+2*m2} − {n2}) / 2 = {m2}, y = {m2}x + {n2}", "II: Steigung ({=n2+2*m2} − {n2}) / 2 = {m2}, y = {m2}x + {n2}"],
        ["x = {X} için I. tahmin: {=m1*X+n1}", "Prediction of I at x = {X}: {=m1*X+n1}", "Vorhersage von I bei x = {X}: {=m1*X+n1}"],
        "{m2}x + {n2} = {=m1*X+n1} ⇒ x = {y}"],
      { figure: (u, f) => tab(f, [60, 50, 50, 50, 50], [[dil(f, "grup", "group", "Gruppe"), "I", "I", "II", "II"], ["x", "0", "2", "0", "2"], ["y", f.n(u.n1), f.n(u.n1 + 2 * u.m1), f.n(u.n2), f.n(u.n2 + 2 * u.m2)]]) }),
    // 4: aynı eğimli ikinci grubun ortalama noktasından sabit, sonra tahmin
    K({ m: ar(2, 5), n: ar(2, 10), c: ar(5, 10), yo: ar(30, 60), a: ar(1, 3), b: ar(1, 3), p: ar(1, 3), X: ar(8, 20) }, "yo + m * (X - c)", ["m * X + n", "m * X + yo", "yo", "m * X + yo - c"], ["yo - m * c != n", "yo - m * c >= 1", "X != c", "yo - m * a - p >= 1"],
      ["A grubunun eğilim doğrusunun denklemi y = {m}x + {n} olarak bulunmuştur. B grubunun doğrusu buna paraleldir ve B'nin (x̄, ȳ) noktasından geçer; B grubunun dört ölçümü tabloda verilmiştir. B grubundan x = {X} olan biri için tahmin kaçtır?", "Group A has the trend line y = {m}x + {n}. The line of group B is parallel to it and passes through B's point (x̄, ȳ); the four readings of group B are in the table. What is the prediction for a member of group B with x = {X}?", "Gruppe A hat die Trendgerade y = {m}x + {n}. Die Gerade der Gruppe B ist dazu parallel und geht durch den Punkt (x̄, ȳ) von B; die vier Messungen von B stehen in der Tabelle. Welchen Wert sagt sie für ein Mitglied von B mit x = {X} voraus?"],
      [["x̄ = ({=c-a} + {=c+a} + {=c-b} + {=c+b}) / 4 = {c}", "x̄ = ({=c-a} + {=c+a} + {=c-b} + {=c+b}) / 4 = {c}", "x̄ = ({=c-a} + {=c+a} + {=c-b} + {=c+b}) / 4 = {c}"],
        ["ȳ = ({=yo-m*a+p} + {=yo+m*a-p} + {=yo-m*b-p} + {=yo+m*b+p}) / 4 = {yo}", "ȳ = ({=yo-m*a+p} + {=yo+m*a-p} + {=yo-m*b-p} + {=yo+m*b+p}) / 4 = {yo}", "ȳ = ({=yo-m*a+p} + {=yo+m*a-p} + {=yo-m*b-p} + {=yo+m*b+p}) / 4 = {yo}"],
        "y = {yo} + {m} · (x − {c})",
        "x = {X}: {yo} + {m} · {if:X < c|(−{=c-X})|{=X-c}} = {y}"],
      { figure: (u, f) => tab(f, [40, 50, 50, 50, 50], [["x", f.n(u.c - u.a), f.n(u.c + u.a), f.n(u.c - u.b), f.n(u.c + u.b)], ["y", f.n(u.yo - u.m * u.a + u.p), f.n(u.yo + u.m * u.a - u.p), f.n(u.yo - u.m * u.b - u.p), f.n(u.yo + u.m * u.b + u.p)]]) }),
    // 5: iki parçanın ikişer noktasından eşiği bulma
    K({ e: ar(4, 9), m1: ar(3, 6), m2: ar(1, 2), n: ar(2, 12), a: ar(2, 3), w: ar(1, 3), b: "e + w", c: "b + 3", yb: "n + m1 * e + m2 * w", yc: "n + m1 * e + m2 * (w + 3)" }, "e", ["a", "b", "yb - n - m2 * b", "c"], ["a < e - 1", "b != e + e"],
      ["Bir parçalı doğrusal modelin ilk parçası (0, {n}) ile ({a}, {=n+m1*a}), eşikten sonraki parçası ({b}, {yb}) ile ({c}, {yc}) noktalarından geçiyor (şekil). Model süreklidir. Eşik x kaçtır?", "The first part of a piecewise linear model passes through (0, {n}) and ({a}, {=n+m1*a}); the part after the threshold passes through ({b}, {yb}) and ({c}, {yc}) (figure). The model is continuous. At which x is the threshold?", "Der erste Teil eines stückweise linearen Modells geht durch (0, {n}) und ({a}, {=n+m1*a}), der Teil nach der Schwelle durch ({b}, {yb}) und ({c}, {yc}) (Abbildung). Das Modell ist stetig. Bei welchem x liegt die Schwelle?"],
      [["İlk parça: eğim ({=n+m1*a} − {n}) / {a} = {m1}, y = {m1}x + {n}", "First part: slope ({=n+m1*a} − {n}) / {a} = {m1}, y = {m1}x + {n}", "Erster Teil: Steigung ({=n+m1*a} − {n}) / {a} = {m1}, y = {m1}x + {n}"],
        ["İkinci parça: eğim ({yc} − {yb}) / 3 = {m2}, y = {if:m2 == 1||{m2}}x + {=yb-m2*b}", "Second part: slope ({yc} − {yb}) / 3 = {m2}, y = {if:m2 == 1||{m2}}x + {=yb-m2*b}", "Zweiter Teil: Steigung ({yc} − {yb}) / 3 = {m2}, y = {if:m2 == 1||{m2}}x + {=yb-m2*b}"],
        "{m1}x + {n} = {if:m2 == 1||{m2}}x + {=yb-m2*b} ⇒ x = {y}"],
      { figure: (u, f) => { const ya = u.n + u.m1 * u.a; const E = duz(f, u.c + 1, u.yc * 1.18, { par: [[0, u.n, u.a, ya], [u.b, u.yb, u.c, u.yc]], ax: "x", ay: "y" }); [[0, u.n], [u.a, ya], [u.b, u.yb], [u.c, u.yc]].forEach(([p, q]) => E.nk(p, q)); E.s.add(f.text(E.X(u.a) + 8, E.Y(ya) + 8, "(" + f.n(u.a) + ", " + f.n(ya) + ")", { size: 12, a: "start", halo: true }), f.text(E.X(u.b) - 4, E.Y(u.yb) + 14, "(" + f.n(u.b) + ", " + f.n(u.yb) + ")", { size: 12, a: "end", halo: true }), f.text(E.X(u.c), E.Y(u.yc) - 14, "(" + f.n(u.c) + ", " + f.n(u.yc) + ")", { size: 12, a: "end", halo: true }), f.text(E.X(0) + 8, E.Y(u.n) + 10, "(0, " + f.n(u.n) + ")", { size: 12, a: "start", halo: true })); return E.s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-veri-parca", "mat-veri", 11, 2, [
    // 1: iki kümenin doğruları
    { vars: { m2: ar(2, 4), d: ar(1, 3), n2: ar(3, 12), g: ar(4, 10), X: ar(5, 10), k: ar(3, 8), e: ar(1, 3), m1: "m2 + d", n1: "n2 + g", Y: "m2 * X + n2 + e" }, where: ["e < d * X + g - e"],
      text: ["Bir serpme diyagramında iki küme vardır: A kümesinin eğilim doğrusu y = {m1}x + {n1}, B kümesininki y = {m2}x + {n2} (şekil).", "A scatter plot has two clusters: the trend line of cluster A is y = {m1}x + {n1}, that of cluster B is y = {m2}x + {n2} (figure).", "Ein Streudiagramm hat zwei Punktwolken: Die Trendgerade von A ist y = {m1}x + {n1}, die von B ist y = {m2}x + {n2} (Abbildung)."],
      figure: (u, f) => { const X = 14, top = u.m1 * X + u.n1; const E = duz(f, X, top * 1.15, { par: [[0, u.n1, X, top, "plot"], [0, u.n2, X, u.m2 * X + u.n2, "dash"]], A: serp(u.m1, u.n1, [1, 3, 5, 7], 2), B: serp(u.m2, u.n2, [7, 9, 11, 13], 2) }); anahtar(E, f, [["plot", "A"], ["dash", "B"]], 250, 150); return E.s; },
      parts: [M(["", "", ""], "m1 * X + n1", 0, ["A kümesinden x = {X} olan bir örnek için tahmin kaçtır?", "What is the prediction for a member of cluster A with x = {X}?", "Welcher Wert wird für ein Element von A mit x = {X} vorhergesagt?"], uc3("{m1} · {X} + {n1} = {=m1*X+n1}")),
        M(["", "", ""], "k * d", 0, ["x {k} artınca A tahmini, B tahmininden kaç birim fazla artar?", "When x grows by {k}, by how many units more does the prediction of A grow than that of B?", "Um wie viele Einheiten steigt die Vorhersage von A stärker als die von B, wenn x um {k} wächst?"], uc3("({m1} − {m2}) · {k} = {if:d == 1|{k}|{d} · {k} = {=d*k}}")),
        M(["", "", ""], "e", 0, ["Kümesi bilinmeyen ({X}, {Y}) noktası, düşeyde daha yakın olduğu doğrudan kaç birim uzaktadır?", "For the point ({X}, {Y}) of unknown cluster, how many units vertically is it from the closer of the two lines?", "Wie groß ist für den Punkt ({X}, {Y}) unbekannter Wolke der Abstand in y-Richtung zur näheren der beiden Geraden?"], uc3("A: {=m1*X+n1} − {Y} = {=m1*X+n1-Y}; B: {Y} − {=m2*X+n2} = {e}; {e} &lt; {=m1*X+n1-Y}"))] },
    // 2: kırık doğruyu grafikten okuma ve uzatma hatası
    { vars: { n: ar(4, 15), m2: ar(1, 3), s: ar(2, 4), e: ar(3, 6), u: ar(2, 4), v: ar(2, 5), m1: "m2 + s", y1: "n + m1 * e", y2: "n + m1 * e + m2 * u", X: "e + u + v" }, where: [],
      text: ["Bir bitkinin yaprak sayısı (y) ile gün (x) ilişkisi şekildeki iki doğru parçasıyla modellenmiştir.", "The relation between day (x) and leaf count (y) of a plant is modelled by the two segments in the figure.", "Der Zusammenhang zwischen Tag (x) und Blattzahl (y) einer Pflanze wird durch die zwei Strecken der Abbildung beschrieben."],
      figure: (u, f) => { const E = duz(f, (u.e + u.u) * 1.12, u.y2 * 1.15, { par: [[0, u.n, u.e, u.y1], [u.e, u.y1, u.e + u.u, u.y2]] }); E.iz(u.e, u.y1).iz(u.e + u.u, u.y2); [[0, u.n], [u.e, u.y1], [u.e + u.u, u.y2]].forEach(([p, q]) => E.nk(p, q)); E.xt(u.e).xt(u.e + u.u); E.yt(u.y1).yt(u.y2); E.s.add(f.text(E.X(0) - 7, E.Y(u.n), f.n(u.n), { size: 12, a: "end" })); return E.s; },
      parts: [M(["", "", ""], "m1", 0, ["İlk parçada günlük artış kaç yapraktır?", "How many leaves per day are added on the first segment?", "Wie viele Blätter pro Tag kommen im ersten Abschnitt hinzu?"], uc3("({y1} − {n}) / {e} = {m1}")),
        M(["", "", ""], "y2 + m2 * v", 0, ["İkinci parçanın aynı eğimle sürdüğü varsayılırsa {X}. günde kaç yaprak olur?", "If the second segment continues with the same slope, how many leaves are there on day {X}?", "Wie viele Blätter sind es an Tag {X}, wenn der zweite Abschnitt mit gleicher Steigung weiterläuft?"], uc3("({y2} − {y1}) / {u} = {m2}; {y2} + {if:m2 == 1||{m2} · }{v} = {=y2+m2*v}")),
        M(["", "", ""], "s * (u + v)", 0, ["İlk parça {X}. güne kadar uzatılsaydı bu tahmini kaç yaprak aşardı?", "By how many leaves would the first segment, extended to day {X}, exceed this prediction?", "Um wie viele Blätter läge der bis Tag {X} verlängerte erste Abschnitt über dieser Vorhersage?"], uc3("{n} + {m1} · {X} = {=n+m1*X}; {=n+m1*X} − {=y2+m2*v} = {=s*(u+v)}"))] },
    // 3: toplu doğruya göre iki grubun artıkları
    { vars: { m: ar(2, 5), n: ar(3, 15), x: ar(1, 4), a: ar(2, 5), b: ar(1, 3), c: ar(1, 5), d: ar(2, 5) }, where: ["a > b"],
      text: ["Bütün öğrencilerden y = {m}x + {n} eğilim doğrusu elde edilmiştir. A ve B gruplarından üçer öğrencinin ölçümleri tabloda verilmiştir (artık = ölçülen − tahmin).", "The trend line obtained from all students is y = {m}x + {n}. The table shows three students each from groups A and B (residual = observed − predicted).", "Die aus allen Lernenden gewonnene Trendgerade ist y = {m}x + {n}. Die Tabelle zeigt je drei Lernende der Gruppen A und B (Residuum = beobachtet − vorhergesagt)."],
      figure: (u, f) => { const xa = [u.x, u.x + 2, u.x + 4], xb = [u.x + 1, u.x + 3, u.x + 5], ra = [u.a, -u.b, u.c], rb = [-u.d, u.b, -u.a]; const y = (x, r) => f.n(u.m * x + u.n + r); return tab(f, [50, 40, 40, 40, 40, 40, 40], [[dil(f, "grup", "group", "Gruppe"), "A", "A", "A", "B", "B", "B"], ["x", ...xa.map((t) => f.n(t)), ...xb.map((t) => f.n(t))], ["y", ...xa.map((t, k) => y(t, ra[k])), ...xb.map((t, k) => y(t, rb[k]))]]); },
      parts: [M(["", "", ""], "a - b + c", 0, ["A grubunun artıkları toplamı kaçtır?", "What is the sum of the residuals of group A?", "Wie groß ist die Summe der Residuen von Gruppe A?"], uc3("{a} + (−{b}) + {c} = {=a-b+c}")),
        M(["", "", ""], "d + a - b", 0, ["B grubunda ölçülen y değerlerinin toplamı, tahminlerin toplamından kaç eksiktir?", "By how much is the sum of the observed y-values of group B less than the sum of its predictions?", "Um wie viel ist die Summe der beobachteten y-Werte von Gruppe B kleiner als die Summe ihrer Vorhersagen?"], uc3("−{d} + {b} − {a} = −{=d+a-b}")),
        M(["", "", ""], "max(a, c) + b", 0, ["A grubunun en büyük artığı ile en küçük artığı arasındaki fark kaçtır?", "What is the difference between the largest and the smallest residual of group A?", "Wie groß ist die Differenz zwischen dem größten und dem kleinsten Residuum von Gruppe A?"], uc3("max = {=max(a,c)}, min = −{b}; {=max(a,c)} − (−{b}) = {=max(a,c)+b}"))] },
    // 4: tablodan eşik ve sonraki eğim
    { vars: { n: ar(3, 12), m1: ar(4, 7), m2: ar(1, 3), e: ar(3, 5), X: ar(9, 15) }, where: [],
      text: ["Bir yazma çalışmasında gün (x) ile sayfa sayısı (y) arasındaki ölçümler tabloda verilmiştir; artış bir günden sonra yavaşlıyor.", "The table shows days (x) and pages (y) in a writing project; the growth slows down after a certain day.", "Die Tabelle zeigt Tage (x) und Seiten (y) eines Schreibprojekts; ab einem bestimmten Tag wächst die Zahl langsamer."],
      figure: (u, f) => { const xs = [1, 2, 3, 4, 5, 6, 7], F = (x) => (x <= u.e ? u.n + u.m1 * x : u.n + u.m1 * u.e + u.m2 * (x - u.e)); return tab(f, [34, 34, 34, 34, 34, 34, 34, 34], [["x", ...xs.map((t) => f.n(t))], ["y", ...xs.map((t) => f.n(F(t)))]]); },
      parts: [M(["", "", ""], "m1 - m2", 0, ["Günlük artış yavaşlamadan önce, sonrakinden kaç sayfa fazladır?", "By how many pages is the daily growth before the slow-down greater than afterwards?", "Um wie viele Seiten ist die tägliche Zunahme vor der Verlangsamung größer als danach?"], uc3("Δy: {m1}, …, {m2}; {m1} − {m2} = {=m1-m2}")),
        M(["", "", ""], "e", 0, ["Artışın son kez {m1} olduğu günün x değeri kaçtır?", "What is the x-value of the last day up to which the increase is {m1}?", "Bis zu welchem x-Wert beträgt die Zunahme noch {m1}?"], uc3("y({e}) − y({=e-1}) = {m1}, y({=e+1}) − y({e}) = {m2}: x = {e}")),
        M(["", "", ""], "n + m1 * e + m2 * (X - e)", 0, ["Yavaş artış sürerse {X}. günde kaç sayfa olur?", "If the slower growth continues, how many pages are there on day {X}?", "Wie viele Seiten sind es an Tag {X}, wenn das langsamere Wachstum anhält?"], uc3("y(7) = {=n+m1*e+m2*(7-e)}; {=n+m1*e+m2*(7-e)} + {if:m2 == 1||{m2} · }({X} − 7) = {=n+m1*e+m2*(X-e)}"))] },
    // 5: üç parçalı model
    { vars: { m1: ar(6, 9), m2: ar(3, 5), m3: ar(1, 2), a: ar(3, 6), w: ar(3, 6), t: ar(2, 6), n: ar(60, 80), b: "a + w", X: "a + w + t" }, where: [],
      text: ["Bir sporcunun nabzı (y, dakikadaki atım) koşu süresine (x, dakika) göre üç parçalı bir modelle anlatılıyor: ilk {a} dakikada y = {m1}x + {n}; {a}. dakikadan {b}. dakikaya kadar nabız her dakika {m2} atım, sonrasında her dakika {m3} atım artıyor (şekil).", "A runner's pulse (y, beats per minute) is described against running time (x, minutes) by a three-part model: y = {m1}x + {n} in the first {a} minutes; from minute {a} to minute {b} the pulse rises by {m2} beats each minute, and afterwards by {if:m3 == 1|1 beat|{m3} beats} each minute (figure).", "Der Puls eines Läufers (y, Schläge pro Minute) wird abhängig von der Laufzeit (x, Minuten) durch ein dreiteiliges Modell beschrieben: in den ersten {a} Minuten y = {m1}x + {n}; von Minute {a} bis Minute {b} steigt er jede Minute um {m2} Schläge, danach jede Minute um {if:m3 == 1|1 Schlag|{m3} Schläge} (Abbildung)."],
      figure: (u, f) => { const ya = u.n + u.m1 * u.a, yb = ya + u.m2 * u.w, X = u.X + 2, yX = yb + u.m3 * (X - u.b); return duz(f, X, yX * 1.15, { par: [[0, u.n, u.a, ya], [u.a, ya, u.b, yb], [u.b, yb, X, yX]], xs: [u.a, u.b], ys: [u.n], ax: "x", ay: "y" }).s; },
      parts: [M(["", "", ""], "n + m1 * a", 0, ["{a}. dakikada model ne verir?", "What does the model give at minute {a}?", "Was liefert das Modell in Minute {a}?"], uc3("{m1} · {a} + {n} = {=m1*a+n}")),
        M(["", "", ""], "n + m1 * a + m2 * w", 0, ["{b}. dakikada model ne verir?", "What does the model give at minute {b}?", "Was liefert das Modell in Minute {b}?"], uc3("{=m1*a+n} + {m2} · {w} = {=m1*a+n+m2*w}")),
        M(["", "", ""], "n + m1 * a + m2 * w + m3 * t", 0, ["{X}. dakikada model ne verir?", "What does the model give at minute {X}?", "Was liefert das Modell in Minute {X}?"], uc3("{=m1*a+n+m2*w} + {if:m3 == 1||{m3} · }{t} = {=m1*a+n+m2*w+m3*t}"))] },
  ]);
})();
