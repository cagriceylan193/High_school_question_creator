// MATEMATİK · 11. sınıf üstel fonksiyonlarda ölçek ve birim değiştirme: zaman birimi değişince taban, başlangıç anının
// kaydırılması, yatay sıkıştırma, eksen ölçeği ve küçültme adımları; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-ustel-olcek.js adım adım yürütme, tarama ve ikiye bölme ile bağımsız olarak bulur.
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
  // saat çizgisi: [x oranı, üst yazı, alt yazı] işaretleri
  const zaman = (f, isaret) => { const s = f.svg(300, 80); s.add(f.arrow(16, 40, 286, 40, "thin", 7)); isaret.forEach(([o, ust, altyazi]) => { const x = 40 + o * 200; s.add(f.line(x, 32, x, 48, "ln"), f.text(x, 18, ust, { size: 12 }), f.text(x, 62, altyazi, { size: 12 })); }); return s; };
  const saat = (n) => String(n).padStart(2, "0") + ".00";

  // ---------- 1) kolay ----------
  kalip("mat-11-ustel-olcek-kolay", "mat-logaritma", 11, 1, [
    // 1: dakikalık periyottan saatlik çarpana
    K({ a: ar(2, 5), m: v(2, 3, 4), D: "60 / m", N: ar(2, 9) }, "pow(a, m)", ["a * m", "pow(a, m - 1)", "pow(a, m + 1)", "a * D"], [],
      ["Bir deneyde hücre sayısı, t dakika cinsinden, f(t) = {=100*N} · {a}<sup>t/{D}</sup> ile modelleniyor (şekil). Aynı model s saat cinsinden g(s) = {=100*N} · b<sup>s</sup> biçiminde yazılırsa b kaç olur?", "In an experiment the number of cells is modelled by f(t) = {=100*N} · {a}<sup>t/{D}</sup> with t in minutes (figure). If the same model is written with s in hours as g(s) = {=100*N} · b<sup>s</sup>, what is b?", "In einem Versuch wird die Zellzahl mit f(t) = {=100*N} · {a}<sup>t/{D}</sup> beschrieben, t in Minuten (Abbildung). Schreibt man dasselbe Modell mit s in Stunden als g(s) = {=100*N} · b<sup>s</sup>, wie groß ist b?"],
      [["1 saat = 60 dakika, yani t = 60s", "1 hour = 60 minutes, so t = 60s", "1 Stunde = 60 Minuten, also t = 60s"],
        "{a}<sup>60s/{D}</sup> = {a}<sup>{m}s</sup> = ({a}<sup>{m}</sup>)<sup>s</sup>",
        "b = {a}<sup>{m}</sup> = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 92), w = 240 / u.m; s.add(f.line(30, 52, 270, 52, "ln")); for (let i = 0; i <= u.m; i++) s.add(f.line(30 + i * w, 45, 30 + i * w, 59, "ln"), f.text(30 + i * w, 74, f.n(i * u.D), { size: 12 })); for (let i = 0; i < u.m; i++) s.add(f.text(30 + (i + 0.5) * w, 36, "× " + f.n(u.a), { size: 13 })); s.add(f.text(270, 14, dil(f, "t (dakika)", "t (minutes)", "t (Minuten)"), { size: 12, cls: "mut", a: "end" })); return s; } }),
    // 2: tabanı b^k olan eğri yatayda sıkışır
    K({ b: ar(2, 5), k: ar(3, 5), j: ar(2, 5), p: "k * j", c: "pow(b, k)" }, "p - j", ["j", "p", "p * (k - 1)", "p - k"], ["c <= 1024"],
      ["Aynı düzlemde y = {b}<sup>x</sup> ve y = {c}<sup>x</sup> eğrileri çiziliyor. Yatay bir doğru ilk eğriyi apsisi {p} olan A noktasında, ikinci eğriyi B noktasında kesiyor (şekil temsilîdir). |AB| kaç birimdir?", "The curves y = {b}<sup>x</sup> and y = {c}<sup>x</sup> are drawn in the same plane. A horizontal line meets the first curve at A, whose x-value is {p}, and the second curve at B (figure not to scale). How long is AB?", "In dasselbe Koordinatensystem werden y = {b}<sup>x</sup> und y = {c}<sup>x</sup> gezeichnet. Eine waagerechte Gerade schneidet die erste Kurve in A mit dem x-Wert {p} und die zweite in B (Abbildung nicht maßstabsgetreu). Wie lang ist AB?"],
      [["{c}<sup>x</sup> = ({b}<sup>{k}</sup>)<sup>x</sup> = {b}<sup>{k}x</sup>", "{c}<sup>x</sup> = ({b}<sup>{k}</sup>)<sup>x</sup> = {b}<sup>{k}x</sup>", "{c}<sup>x</sup> = ({b}<sup>{k}</sup>)<sup>x</sup> = {b}<sup>{k}x</sup>"],
        ["B'nin apsisi için {k}x = {p} ⇒ x = {j}", "For B: {k}x = {p} ⇒ x = {j}", "Für B: {k}x = {p} ⇒ x = {j}"],
        "|AB| = {p} − {j} = {y}"],
      { figure: (u, f) => { const g = (x) => Math.exp(3 * (x / u.p - 1)), h = (x) => g(u.k * x), X = u.p * 1.2, E = eksen(f, { x: [0, X], y: [0, 1.9], w: 300, h: 190, sol: 34 }).cerceve(); E.fn(g, 0, X, "plot", 300).fn(h, 0, X / 1.1, "dash", 400); E.s.add(f.line(E.X(0), E.Y(1), E.X(X), E.Y(1), "thin"), f.line(E.X(u.p), E.Y(0), E.X(u.p), E.Y(1), "dash")); E.nk(u.p, 1).nk(u.j, 1); E.xt(u.p); E.s.add(f.text(E.X(u.p) + 6, E.Y(1) + 14, "A", { size: 13, cls: "b", halo: true }), f.text(E.X(u.j) - 8, E.Y(1) - 12, "B", { size: 13, cls: "b", a: "end" })); return E.s; } }),
    // 3: başlangıç anı ileri alınınca katsayı değişir
    K({ A: ar(2, 12), b: ar(2, 3), h: ar(2, 4) }, "A * pow(b, h)", ["A * b * h", "A * pow(b, h - 1)", "A * pow(b, h + 1)", "A + pow(b, h)"], [],
      ["Bir göldeki yosunun kapladığı alan (m²), saat 08.00'den t saat sonra f(t) = {A} · {b}<sup>t</sup> oluyor. İkinci bir gözlemci zamanı saat {=8+h}.00'den başlatıp aynı alanı g(s) = B · {b}<sup>s</sup> ile yazıyor (şekil). B kaçtır?", "The area (m²) covered by algae in a pond is f(t) = {A} · {b}<sup>t</sup>, t hours after 08:00. A second observer starts the clock at {=8+h}:00 and writes the same area as g(s) = B · {b}<sup>s</sup> (figure). What is B?", "Die von Algen bedeckte Fläche (m²) eines Teichs ist f(t) = {A} · {b}<sup>t</sup>, t Stunden nach 08:00 Uhr. Eine zweite Beobachterin startet die Zeit um {=8+h}:00 Uhr und schreibt dieselbe Fläche als g(s) = B · {b}<sup>s</sup> (Abbildung). Wie groß ist B?"],
      [["İki saat arasındaki fark: t = s + {h}", "The clocks differ by: t = s + {h}", "Die Zeiten unterscheiden sich so: t = s + {h}"],
        "f(s + {h}) = {A} · {b}<sup>{h}</sup> · {b}<sup>s</sup>",
        "B = {A} · {=pow(b,h)} = {y}"],
      { figure: (u, f) => zaman(f, [[0, saat(8), "t = 0"], [1, saat(8 + u.h), "s = 0"]]) }),
    // 4: çıktı birimi gramdan miligrama: taban aynı, katsayı 1000 katı
    K({ A: ar(2, 9), b: ar(2, 9) }, "1000 * A + b", ["A + b", "1000 * A + 1000 * b", "1000 * b + A", "A + 1000"], [],
      ["Bir tartımda kültürün kütlesi t gün sonra gram cinsinden f(t) = {A} · {b}<sup>t</sup> oluyor (tablo). Aynı kütle miligram cinsinden g(t) = C · D<sup>t</sup> biçiminde yazılırsa C + D kaç olur?", "The mass of a culture in grams after t days is f(t) = {A} · {b}<sup>t</sup> (table). If the same mass is written in milligrams as g(t) = C · D<sup>t</sup>, what is C + D?", "Die Masse einer Kultur in Gramm nach t Tagen ist f(t) = {A} · {b}<sup>t</sup> (Tabelle). Schreibt man dieselbe Masse in Milligramm als g(t) = C · D<sup>t</sup>, wie groß ist C + D?"],
      [["1 g = 1000 mg, yani g(t) = 1000 · f(t) = {=1000*A} · {b}<sup>t</sup>", "1 g = 1000 mg, so g(t) = 1000 · f(t) = {=1000*A} · {b}<sup>t</sup>", "1 g = 1000 mg, also g(t) = 1000 · f(t) = {=1000*A} · {b}<sup>t</sup>"],
        ["Birim değişikliği yalnız katsayıyı değiştirir: C = {=1000*A}, D = {b}", "Changing the unit of mass changes only the coefficient: C = {=1000*A}, D = {b}", "Der Einheitenwechsel ändert nur den Faktor: C = {=1000*A}, D = {b}"],
        "C + D = {=1000*A} + {b} = {y}"],
      { figure: (u, f) => tab(f, [90, 55, 55, 55], [["t (" + dil(f, "gün", "days", "Tage") + ")", "0", "1", "2"], ["f(t) (g)", f.n(u.A), f.n(u.A * u.b), f.n(u.A * u.b * u.b)]]) }),
    // 5: kenar küçültme adımlarında alanın katı
    K({ r: ar(2, 5), n: ar(2, 4), c: ar(1, 6), L: "c * pow(r, n)" }, "pow(r, 2 * n)", ["pow(r, n)", "2 * n * r", "2 * pow(r, n)", "n * r * r"], ["y <= 4096", "L <= 400"],
      ["Bir tasarım programında her adımda kare simgenin kenar uzunluğu 1/{r} katına iniyor. İlk karenin kenarı {L} mm'dir (şekil). {n} adım sonunda ilk karenin alanı son karenin alanının kaç katıdır?", "In a design program every step reduces the side of a square icon to 1/{r} of its length. The first square has side {L} mm (figure). After {n} steps, how many times the area of the last square is the area of the first?", "In einem Zeichenprogramm schrumpft bei jedem Schritt die Seite eines quadratischen Symbols auf das 1/{r}-Fache. Das erste Quadrat hat die Seite {L} mm (Abbildung). Wievielmal so groß wie das letzte ist nach {n} Schritten der Flächeninhalt des ersten?"],
      [["n adım sonra kenar {L} · (1/{r})<sup>n</sup>, alan ise (1/{r})<sup>2n</sup> katına iner", "After n steps the side is {L} · (1/{r})<sup>n</sup>, so the area is multiplied by (1/{r})<sup>2n</sup>", "Nach n Schritten ist die Seite {L} · (1/{r})<sup>n</sup>, die Fläche wird also mit (1/{r})<sup>2n</sup> multipliziert"],
        "{r}<sup>2·{n}</sup> = {r}<sup>{=2*n}</sup> = {y}"],
      { figure: (u, f) => { const s = f.svg(290, 124), k = [80, 80 / u.r, 80 / (u.r * u.r)]; let x = 20; k.forEach((a, i) => { const q = Math.max(a, 2); s.add(f.poly([[x, 90], [x + q, 90], [x + q, 90 - q], [x, 90 - q]], "obj")); if (i === 0) s.add(f.text(x + q / 2, 108, f.n(u.L) + " mm", { size: 12 })); x += q + 46; if (i < 2) s.add(f.arrow(x - 38, 70, x - 10, 70, "thin", 7)); }); s.add(f.text(x - 20, 70, "…", { size: 14 })); return s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-ustel-olcek-orta", "mat-logaritma", 11, 2, [
    // 1: tablo adımı değişince ortak çarpan
    K({ a: ar(2, 5), p: ar(2, 3), q: ar(3, 5), N: ar(2, 6) }, "pow(a, q)", ["a * q", "pow(a, p) * q", "pow(a, q - 1)", "pow(a, p + q)"], ["p != q"],
      ["Üstel bir f fonksiyonunun değerleri x = 0, {p}, {=2*p} için tabloda verilmiştir. Tablo, x değerleri {q} artacak biçimde yeniden hazırlanırsa ardışık iki değerden sonraki öncekinin kaç katı olur?", "The values of an exponential function f at x = 0, {p}, {=2*p} are given in the table. If the table is redone with x increasing by {q}, how many times the previous value is each new value?", "Die Tabelle zeigt die Werte einer Exponentialfunktion f für x = 0, {p}, {=2*p}. Wird sie so neu erstellt, dass x jeweils um {q} wächst, auf das Wievielfache wächst dann jeder Wert gegenüber dem vorigen?"],
      [["x {p} artınca değer {=pow(a,p)} katına çıkıyor: f(x) = {N} · a<sup>x</sup> için a<sup>{p}</sup> = {=pow(a,p)}", "When x grows by {p} the value is multiplied by {=pow(a,p)}: with f(x) = {N} · a<sup>x</sup>, a<sup>{p}</sup> = {=pow(a,p)}", "Wächst x um {p}, wird der Wert mit {=pow(a,p)} multipliziert: für f(x) = {N} · a<sup>x</sup> gilt a<sup>{p}</sup> = {=pow(a,p)}"],
        "a = {a}",
        ["x {q} artınca çarpan a<sup>{q}</sup> = {y}", "When x grows by {q} the factor is a<sup>{q}</sup> = {y}", "Wächst x um {q}, ist der Faktor a<sup>{q}</sup> = {y}"]],
      { figure: (u, f) => { const F = (x) => f.n(u.N * Math.pow(u.a, x)); return tab(f, [50, 60, 60, 60], [["x", "0", f.n(u.p), f.n(2 * u.p)], ["f(x)", F(0), F(u.p), F(2 * u.p)]]); } }),
    // 2: saat tabanlı modelden dakika olarak yarılanma süresi
    K({ k: ar(2, 5), T: ar(2, 12), M: v(80, 96, 160, 240, 320, 480) }, "60 * T / k", ["60 * T", "60 * T * k", "T * k", "60 * k / T"], [TAM("60 * T / k"), TAM("60 * k / T")],
      ["Bir hastaya verilen {M} mg ilacın kanda t saat sonra kalan miktarı g(t) = {M} · {=pow(2,k)}<sup>−t/{T}</sup> ile hesaplanıyor (şekil). İlacın yarılanma süresi kaç dakikadır?", "The amount of a {M} mg dose left in a patient's blood after t hours is g(t) = {M} · {=pow(2,k)}<sup>−t/{T}</sup> (figure). What is the half-life of the drug in minutes?", "Die nach t Stunden noch im Blut vorhandene Menge einer Dosis von {M} mg ist g(t) = {M} · {=pow(2,k)}<sup>−t/{T}</sup> (Abbildung). Wie groß ist die Halbwertszeit des Mittels in Minuten?"],
      [["{=pow(2,k)}<sup>−t/{T}</sup> = (2<sup>{k}</sup>)<sup>−t/{T}</sup> = (1/2)<sup>{k}t/{T}</sup>", "{=pow(2,k)}<sup>−t/{T}</sup> = (2<sup>{k}</sup>)<sup>−t/{T}</sup> = (1/2)<sup>{k}t/{T}</sup>", "{=pow(2,k)}<sup>−t/{T}</sup> = (2<sup>{k}</sup>)<sup>−t/{T}</sup> = (1/2)<sup>{k}t/{T}</sup>"],
        ["Miktarın yarıya inmesi için {k}t/{T} = 1 ⇒ t = {T}/{k} saat", "The amount halves when {k}t/{T} = 1 ⇒ t = {T}/{k} hours", "Die Menge halbiert sich für {k}t/{T} = 1 ⇒ t = {T}/{k} Stunden"],
        ["{T}/{k} saat = 60 · {T}/{k} = {y} dakika", "{T}/{k} hours = 60 · {T}/{k} = {y} minutes", "{T}/{k} Stunden = 60 · {T}/{k} = {y} Minuten"]],
      { figure: (u, f) => { const g = (x) => u.M * Math.pow(2, -u.k * x / u.T), E = eksen(f, { x: [0, u.T * 1.15], y: [0, u.M * 1.12], w: 300, h: 190, sol: 40, ax: "t", ay: "mg" }).cerceve(); E.fn(g, 0, u.T * 1.15, "plot", 300); E.s.add(f.line(E.X(u.T), E.Y(0), E.X(u.T), E.Y(g(u.T)), "dash")); E.nk(u.T, g(u.T)).nk(0, u.M); E.xt(u.T).yt(u.M); return E.s; } }),
    // 3: iki kültür: aynı sayıya ulaşma anları (zaman ölçeği)
    K({ q: ar(2, 9), p: ar(3, 15), j: ar(2, 6), t: "j * q", N: v(50, 100, 200, 500) }, "j * p", ["t + p - q", "t + p", "j * (p - q)", "t * p"], ["p > q", "y <= 60"],
      ["Aynı anda {N} hücreyle başlatılan A kültürü {p} saatte bir, B kültürü {q} saatte bir iki katına çıkıyor (şekil). B'nin {t}. saatte ulaştığı hücre sayısına A kaçıncı saatte ulaşır?", "Cultures A and B start at the same time with {N} cells each. A doubles every {p} hours and B every {q} hours (figure). At which hour does A reach the number of cells that B has at hour {t}?", "Die Kulturen A und B starten gleichzeitig mit je {N} Zellen. A verdoppelt sich alle {p} Stunden, B alle {q} Stunden (Abbildung). In welcher Stunde erreicht A die Zellzahl, die B in Stunde {t} hat?"],
      [["B {t} saatte {t}/{q} = {j} kez ikiye katlanır", "In {t} hours B doubles {t}/{q} = {j} times", "In {t} Stunden verdoppelt sich B {t}/{q} = {j}-mal"],
        ["A'nın da {j} kez ikiye katlanması gerekir: {j} · {p} = {y}", "A also has to double {j} times: {j} · {p} = {y}", "A muss sich ebenfalls {j}-mal verdoppeln: {j} · {p} = {y}"]],
      { figure: (u, f) => { const X = u.j * u.p * 1.12, top = Math.pow(2, u.j), a = (x) => Math.pow(2, x / u.p), b = (x) => Math.pow(2, x / u.q), E = eksen(f, { x: [0, X], y: [0, top * 1.35], w: 300, h: 190, sol: 34, ax: "t", ay: dil(f, "hücre", "cells", "Zellen") }).cerceve(); E.fn(a, 0, X, "plot", 300).fn(b, 0, X, "dash", 600); E.s.add(f.line(E.X(0), E.Y(top), E.X(X), E.Y(top), "thin"), f.line(E.X(u.t), E.Y(0), E.X(u.t), E.Y(top), "thin")); E.nk(u.t, top); E.xt(u.t); anahtar(E, f, [["plot", "A"], ["dash", "B"]], 250, 125); return E.s; } }),
    // 4: hacim oranından iç içe kutu sayısı
    K({ r: ar(2, 3), k: ar(2, 5), V: ar(2, 20) }, "k + 1", ["k", "3 * k", "3 * k + 1", "k + 2"], ["V * pow(r, 3 * k) <= 30000"],
      ["İç içe giren küp kutulardan her birinin ayrıtı, içindeki kutunun ayrıtının {r} katıdır. En küçük kutunun hacmi {V} cm³, en büyüğünün hacmi {=V*pow(r,3*k)} cm³'tür (şekil temsilîdir). Takımda kaç kutu vardır?", "Cube boxes nest inside one another; each box has an edge {r} times that of the box inside it. The smallest box has volume {V} cm³ and the largest {=V*pow(r,3*k)} cm³ (figure not to scale). How many boxes are in the set?", "Würfelschachteln stecken ineinander; jede hat die {r}-fache Kantenlänge der Schachtel in ihr. Die kleinste hat das Volumen {V} cm³, die größte {=V*pow(r,3*k)} cm³ (Abbildung nicht maßstabsgetreu). Wie viele Schachteln gehören zum Satz?"],
      [["Bir sonraki kutuya geçince hacim {r}³ = {=pow(r,3)} katına çıkar", "Going one box up multiplies the volume by {r}³ = {=pow(r,3)}", "Von einer Schachtel zur nächsten wird das Volumen mit {r}³ = {=pow(r,3)} multipliziert"],
        "{=V*pow(r,3*k)} / {V} = {=pow(r,3*k)} = {=pow(r,3)}<sup>{k}</sup>",
        ["{k} kez büyüme vardır; kutu sayısı {k} + 1 = {y}", "There are {k} enlargements, so the number of boxes is {k} + 1 = {y}", "Es gibt {k} Vergrößerungen, also {k} + 1 = {y} Schachteln"]],
      { figure: (u, f) => { const s = f.svg(290, 130); const kup = (x, y, a) => { const d = a * 0.35; s.add(f.poly([[x, y], [x + a, y], [x + a, y - a], [x, y - a]], "obj"), f.polyline([[x, y - a], [x + d, y - a - d], [x + a + d, y - a - d], [x + a + d, y - d], [x + a, y]], "ln"), f.line(x + a, y - a, x + a + d, y - a - d, "ln")); }; kup(30, 100, 16); s.add(f.text(38, 116, f.n(u.V) + " cm³", { size: 12 }), f.text(110, 82, "…", { size: 16 })); kup(170, 100, 62); s.add(f.text(201, 116, f.n(u.V * Math.pow(u.r, 3 * u.k)) + " cm³", { size: 12 })); return s; } }),
    // 5: b^(mx+h) biçimini A·B^x biçimine getirme
    K({ b: ar(2, 5), m: ar(2, 4), h: ar(2, 4) }, "pow(b, h) + pow(b, m)", ["pow(b, h) + m", "b * h + b * m", "pow(b, h + m)", "h + pow(b, m)"], ["h != m"],
      ["Bir hesap makinesi üstel fonksiyonları yalnız y = A · B<sup>x</sup> biçiminde kabul ediyor (şekil). y = {b}<sup>{m}x+{h}</sup> fonksiyonunu girmek için A + B kaç olmalıdır?", "A calculator accepts exponential functions only in the form y = A · B<sup>x</sup> (figure). What must A + B be to enter y = {b}<sup>{m}x+{h}</sup>?", "Ein Rechner nimmt Exponentialfunktionen nur in der Form y = A · B<sup>x</sup> an (Abbildung). Wie groß muss A + B sein, um y = {b}<sup>{m}x+{h}</sup> einzugeben?"],
      [["{b}<sup>{m}x+{h}</sup> = {b}<sup>{h}</sup> · ({b}<sup>{m}</sup>)<sup>x</sup>", "{b}<sup>{m}x+{h}</sup> = {b}<sup>{h}</sup> · ({b}<sup>{m}</sup>)<sup>x</sup>", "{b}<sup>{m}x+{h}</sup> = {b}<sup>{h}</sup> · ({b}<sup>{m}</sup>)<sup>x</sup>"],
        "A = {=pow(b,h)}, B = {=pow(b,m)}",
        "A + B = {=pow(b,h)} + {=pow(b,m)} = {y}"],
      { figure: (u, f) => { const s = f.svg(270, 84); s.add(f.poly([[10, 8], [260, 8], [260, 76], [10, 76]], "ln"), f.text(135, 28, "y = A · Bˣ", { size: 15, cls: "b" })); [["A =", 40], ["B =", 150]].forEach(([t, x]) => s.add(f.text(x, 58, t, { size: 13, a: "start" }), f.poly([[x + 28, 46], [x + 78, 46], [x + 78, 70], [x + 28, 70]], "ln"), f.text(x + 53, 58, "?", { size: 13 }))); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-ustel-olcek-zor", "mat-logaritma", 11, 3, [
    // 1: saat kaydırma ve dakika periyodu birlikte
    K({ a: ar(2, 3), c: v(2, 3, 4, 6), h: ar(1, 3), A: ar(2, 9), q: "pow(a, c)", D: "60 / c" }, "A * pow(q, h) + D", ["A * pow(a, h) + D", "A * pow(q, h) + 60 * c", "A + D", "A * q * h + D"], ["pow(q, h) <= 81"],
      ["Bir mayanın hücre sayısı, saat 08.00'den t saat sonra f(t) = {A} · {q}<sup>t</sup> (milyon) oluyor. Başka biri zamanı saat {=8+h}.00'den dakika olarak ölçüp g(m) = B · {a}<sup>m/D</sup> yazıyor (şekil). İki kural aynı sayıyı verdiğine göre B + D kaçtır?", "The number of yeast cells (millions) is f(t) = {A} · {q}<sup>t</sup>, t hours after 08:00. Someone else measures time in minutes from {=8+h}:00 and writes g(m) = B · {a}<sup>m/D</sup> (figure). Both rules give the same number. What is B + D?", "Die Zahl der Hefezellen (in Millionen) ist f(t) = {A} · {q}<sup>t</sup>, t Stunden nach 08:00 Uhr. Eine andere Person misst die Zeit ab {=8+h}:00 Uhr in Minuten und schreibt g(m) = B · {a}<sup>m/D</sup> (Abbildung). Beide Regeln liefern dieselbe Zahl. Wie groß ist B + D?"],
      [["t = {h} + m/60", "t = {h} + m/60", "t = {h} + m/60"],
        "f = {A} · {q}{if:h == 1||<sup>{h}</sup>} · {q}<sup>m/60</sup> ⇒ B = {A} · {=pow(q,h)} = {=A*pow(q,h)}",
        "{q}<sup>m/60</sup> = {a}<sup>{c}m/60</sup> = {a}<sup>m/{D}</sup> ⇒ D = {D}",
        "B + D = {=A*pow(q,h)} + {D} = {y}"],
      { figure: (u, f) => zaman(f, [[0, saat(8), "t = 0"], [1, saat(8 + u.h), "m = 0"]]) }),
    // 2: tablodan tabanı bulup iki küçük x değerine geri gitme
    K({ A: ar(3, 15), a: ar(2, 5) }, "A + A * a", ["A * a", "A + A * a * a", "A * pow(a, 3) + A", "A * a * a"], ["A * pow(a, 5) <= 20000"],
      ["f(x) = A · a<sup>x</sup> (a &gt; 0) üstel fonksiyonunun x = 2 ve x = 5 değerleri tabloda verilmiştir. f(0) + f(1) kaçtır?", "The table gives the values of the exponential function f(x) = A · a<sup>x</sup> (a &gt; 0) at x = 2 and x = 5. What is f(0) + f(1)?", "Die Tabelle gibt die Werte der Exponentialfunktion f(x) = A · a<sup>x</sup> (a &gt; 0) für x = 2 und x = 5 an. Wie groß ist f(0) + f(1)?"],
      [["f(5) / f(2) = a<sup>3</sup> = {=A*pow(a,5)} / {=A*a*a} = {=pow(a,3)} ⇒ a = {a}", "f(5) / f(2) = a<sup>3</sup> = {=A*pow(a,5)} / {=A*a*a} = {=pow(a,3)} ⇒ a = {a}", "f(5) / f(2) = a<sup>3</sup> = {=A*pow(a,5)} / {=A*a*a} = {=pow(a,3)} ⇒ a = {a}"],
        "A = f(2) / a<sup>2</sup> = {=A*a*a} / {=a*a} = {A}",
        "f(0) + f(1) = {A} + {=A*a} = {y}"],
      { figure: (u, f) => tab(f, [50, 70, 70], [["x", "2", "5"], ["f(x)", f.n(u.A * u.a * u.a), f.n(u.A * Math.pow(u.a, 5))]]) }),
    // 3: iki ekseni ölçekli kâğıtta noktanın yeri
    K({ b: ar(2, 3), u: ar(2, 5), n: ar(3, 8), k: v(2, 3, 4, 6, 8, 9, 16, 27), H: "pow(b, n) / k" }, "u * n", ["n", "u * (n - 1)", "u * (n + 1)", "H * u"], [TAM("pow(b, n) / k"), "H >= 2", "H <= 24", "u * n <= 30"],
      ["Bir kâğıda y = {b}<sup>x</sup> eğrisi çizilirken x ekseninde {u} cm 1 birimi, y ekseninde 1 cm {k} birimi gösteriyor (şekil temsilîdir). Eğrinin x ekseninden {H} cm yukarıdaki noktası y ekseninden kaç cm uzaktadır?", "On a sheet of paper the curve y = {b}<sup>x</sup> is drawn so that {u} cm on the x-axis stand for 1 unit and 1 cm on the y-axis stands for {k} units (figure not to scale). The point of the curve {H} cm above the x-axis is how many cm from the y-axis?", "Auf ein Blatt wird y = {b}<sup>x</sup> so gezeichnet, dass auf der x-Achse {u} cm für 1 Einheit stehen und auf der y-Achse 1 cm für {k} Einheiten (Abbildung nicht maßstabsgetreu). Wie viele cm ist der Kurvenpunkt, der {H} cm über der x-Achse liegt, von der y-Achse entfernt?"],
      [["{H} cm yükseklik y = {H} · {k} = {=pow(b,n)} demektir", "A height of {H} cm means y = {H} · {k} = {=pow(b,n)}", "Die Höhe {H} cm bedeutet y = {H} · {k} = {=pow(b,n)}"],
        "{b}<sup>x</sup> = {=pow(b,n)} ⇒ x = {n}",
        ["y eksenine uzaklık: {n} · {u} = {y} cm", "Distance from the y-axis: {n} · {u} = {y} cm", "Abstand von der y-Achse: {n} · {u} = {y} cm"]],
      { figure: (u, f) => { const E = eksen(f, { x: [0, 1.25], y: [0, 1.35], w: 280, h: 180, sol: 44, ax: "x", ay: "y" }).cerceve(); E.fn((x) => Math.exp(3 * (x - 1)), 0, 1.09, "plot", 200); E.s.add(f.line(E.X(0), E.Y(1), E.X(1), E.Y(1), "dash"), f.line(E.X(1), E.Y(1), E.X(1), E.Y(0), "dash")); E.nk(1, 1); E.s.add(f.text(E.X(0) - 6, E.Y(1), f.n(u.H) + " cm", { size: 12, a: "end" }), f.text(E.X(1), E.Y(0) + 13, "? cm", { size: 12 })); return E.s; } }),
    // 4: katlanma süresini iki ölçümden bulup geriye gitme
    K({ a: ar(2, 3), p: v(15, 20, 30, 40), j: ar(2, 4), k: ar(2, 5), q: ar(2, 9), g: "j * p" }, "k * p", ["k * g", "(k + 1) * p", "(k - 1) * p", "k * 60"], ["q * pow(a, k + j) <= 30000"],
      ["Bir kültürdeki bakteri sayısı eşit zaman aralıklarında {a} katına çıkıyor. Saat 14.00'te {=q*pow(a,k)}, bundan {g} dakika sonra {=q*pow(a,k+j)} bakteri sayılıyor (şekil). Bakteri sayısı {q} iken saat 14.00'e kaç dakika vardı?", "The number of bacteria in a culture is multiplied by {a} in equal time intervals. At 14:00 there are {=q*pow(a,k)} bacteria, and {g} minutes later {=q*pow(a,k+j)} (figure). When there were {q} bacteria, how many minutes was it before 14:00?", "Die Bakterienzahl einer Kultur wird in gleichen Zeitabständen mit {a} multipliziert. Um 14:00 Uhr sind es {=q*pow(a,k)} Bakterien, {g} Minuten später {=q*pow(a,k+j)} (Abbildung). Wie viele Minuten vor 14:00 Uhr waren es {q} Bakterien?"],
      [["{=q*pow(a,k+j)} / {=q*pow(a,k)} = {=pow(a,j)} = {a}<sup>{j}</sup>: {g} dakikada {j} kez {a} katına çıkmış", "{=q*pow(a,k+j)} / {=q*pow(a,k)} = {=pow(a,j)} = {a}<sup>{j}</sup>: in {g} minutes it was multiplied by {a} {j} times", "{=q*pow(a,k+j)} / {=q*pow(a,k)} = {=pow(a,j)} = {a}<sup>{j}</sup>: in {g} Minuten wurde {j}-mal mit {a} multipliziert"],
        ["Bir kez {a} katına çıkma süresi {g}/{j} = {p} dakika", "Each multiplication by {a} takes {g}/{j} = {p} minutes", "Eine Vervielfachung mit {a} dauert {g}/{j} = {p} Minuten"],
        "{=q*pow(a,k)} / {q} = {=pow(a,k)} = {a}<sup>{k}</sup>",
        "{k} · {p} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 88); s.add(f.arrow(16, 44, 286, 44, "thin", 7)); [[50, "?", f.n(u.q)], [150, "14.00", f.n(u.q * Math.pow(u.a, u.k))], [240, "+" + u.g + dil(f, " dk", " min", " min"), f.n(u.q * Math.pow(u.a, u.k + u.j))]].forEach(([x, ust, altyazi]) => s.add(f.line(x, 36, x, 52, "ln"), f.text(x, 20, ust, { size: 12 }), f.text(x, 70, altyazi, { size: 12 }))); return s; } }),
    // 5: yatay gerilip düşey ölçeklenen eğrinin iki noktasından k ve c
    K({ b: ar(2, 3), c: ar(2, 9), m: ar(2, 4), k: ar(2, 5), p: "k * m", Q: "c * pow(b, m)" }, "k + c", ["k * c", "p + c", "m + c", "k + Q"], [],
      ["y = {b}<sup>x</sup> eğrisi önce x ekseni doğrultusunda k katına geriliyor, sonra y ekseni doğrultusunda c katına çıkarılıyor. Elde edilen eğri şekilde işaretli iki noktadan geçiyor. k + c kaçtır?", "The curve y = {b}<sup>x</sup> is first stretched by the factor k in the x-direction and then by the factor c in the y-direction. The new curve passes through the two marked points in the figure. What is k + c?", "Die Kurve y = {b}<sup>x</sup> wird erst in x-Richtung mit dem Faktor k und dann in y-Richtung mit dem Faktor c gestreckt. Die neue Kurve geht durch die beiden markierten Punkte der Abbildung. Wie groß ist k + c?"],
      [["Yeni kural y = c · {b}<sup>x/k</sup>", "The new rule is y = c · {b}<sup>x/k</sup>", "Die neue Regel ist y = c · {b}<sup>x/k</sup>"],
        "x = 0: c = {c}",
        "x = {p}: {c} · {b}<sup>{p}/k</sup> = {Q} ⇒ {b}<sup>{p}/k</sup> = {=pow(b,m)} ⇒ {p}/k = {m} ⇒ k = {k}",
        "k + c = {k} + {c} = {y}"],
      { figure: (u, f) => { const g = (x) => u.c * Math.pow(u.b, x / u.k), X = u.p * 1.15, E = eksen(f, { x: [0, X], y: [0, u.Q * 1.25], w: 300, h: 200, sol: 40 }).cerceve(); E.fn(g, 0, X, "plot", 300); E.nk(0, u.c).nk(u.p, u.Q); E.s.add(f.text(E.X(0) + 8, E.Y(u.c) + 11, "(0, " + f.n(u.c) + ")", { size: 12, a: "start", halo: true }), f.text(E.X(u.p) - 7, E.Y(u.Q) - 10, "(" + f.n(u.p) + ", " + f.n(u.Q) + ")", { size: 12, a: "end", halo: true })); return E.s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-ustel-olcek", "mat-logaritma", 11, 2, [
    // 1: nilüfer: büyük periyot çarpanı, yeni başlangıç, yeni takvimde hedef
    { vars: { a: ar(2, 3), p: ar(3, 6), m: ar(2, 3), j: ar(1, 2), e: ar(2, 3), A: ar(2, 9) }, where: ["j != m"],
      text: ["Bir havuzdaki nilüferlerin kapladığı alan f(t) = {A} · {a}<sup>t/{p}</sup> dm² ile modelleniyor (t: gün). Yeni bir defter, ilk ölçümden {=j*p} gün sonra açılıyor (şekil).", "The area covered by water lilies in a pool is modelled by f(t) = {A} · {a}<sup>t/{p}</sup> dm² (t: days). A new logbook is opened {=j*p} days after the first measurement (figure).", "Die von Seerosen bedeckte Fläche eines Beckens wird mit f(t) = {A} · {a}<sup>t/{p}</sup> dm² beschrieben (t: Tage). {=j*p} Tage nach der ersten Messung wird ein neues Protokoll begonnen (Abbildung)."],
      figure: (u, f) => zaman(f, [[0, dil(f, "ilk ölçüm", "first reading", "erste Messung"), "t = 0"], [1, dil(f, "yeni defter", "new logbook", "neues Protokoll"), "t = " + u.j * u.p]]),
      parts: [M(["", "", ""], "pow(a, m)", 0, ["{=m*p} günde alan kaç katına çıkar?", "By what factor does the area grow in {=m*p} days?", "Mit welchem Faktor wächst die Fläche in {=m*p} Tagen?"], uc3("{a}<sup>{=m*p}/{p}</sup> = {a}<sup>{m}</sup> = {=pow(a,m)}")),
        M(["dm²", "dm²", "dm²"], "A * pow(a, j)", 0, ["Yeni defterde model g(s) = B · {a}<sup>s/{p}</sup> yazılırsa B kaç dm² olur?", "If the model in the new logbook is g(s) = B · {a}<sup>s/{p}</sup>, how many dm² is B?", "Lautet das Modell im neuen Protokoll g(s) = B · {a}<sup>s/{p}</sup>, wie viele dm² beträgt B?"], uc3("B = f({=j*p}) = {A} · {if:j == 1|{a}|{a}<sup>{j}</sup>} = {=A*pow(a,j)}")),
        M(["", "", ""], "e * p", 0, ["Yeni defterin kaçıncı gününde alan {=A*pow(a,j+e)} dm² olur?", "On which day of the new logbook is the area {=A*pow(a,j+e)} dm²?", "An welchem Tag des neuen Protokolls beträgt die Fläche {=A*pow(a,j+e)} dm²?"], uc3("{=A*pow(a,j)} · {a}<sup>s/{p}</sup> = {=A*pow(a,j+e)} ⇒ {a}<sup>s/{p}</sup> = {=pow(a,e)} ⇒ s = {=e*p}"))] },
    // 2: üç eğri: yatay ölçek, öteleme, kesişim
    { vars: { b: ar(2, 5), n: ar(2, 4), j: ar(1, 3), h: "j * (n - 1)" }, where: ["h >= 2", "pow(b, n) <= 256", "pow(b, h) <= 4096"],
      text: ["f(x) = {b}<sup>x</sup>, g(x) = {=pow(b,n)}<sup>x</sup> ve h(x) = {=pow(b,h)} · {b}<sup>x</sup> fonksiyonları veriliyor (grafikler temsilîdir).", "The functions f(x) = {b}<sup>x</sup>, g(x) = {=pow(b,n)}<sup>x</sup> and h(x) = {=pow(b,h)} · {b}<sup>x</sup> are given (graphs not to scale).", "Gegeben sind die Funktionen f(x) = {b}<sup>x</sup>, g(x) = {=pow(b,n)}<sup>x</sup> und h(x) = {=pow(b,h)} · {b}<sup>x</sup> (Graphen nicht maßstabsgetreu)."],
      figure: (u, f) => { const E = eksen(f, { x: [0, 2], y: [0, 5], w: 280, h: 190, sol: 34 }).cerceve(); E.fn((x) => 0.4 * Math.exp(x * 0.7), 0, 2, "plot", 200).fn((x) => 0.4 * Math.exp(x * 2.1), 0, 2, "dash", 300).fn((x) => 1.5 * Math.exp(x * 0.7), 0, 1.7, "ln", 200); E.s.add(f.text(E.X(2) + 8, E.Y(0.4 * Math.exp(1.4)) + 2, "f", { size: 13, a: "start" }), f.text(E.X(Math.log(12.5) / 2.1) - 8, E.Y(5) + 4, "g", { size: 13, a: "end" }), f.text(E.X(1.7) + 8, E.Y(1.5 * Math.exp(1.19)), "h", { size: 13, a: "start" })); return E.s; },
      parts: [M(["", "", ""], "n", 0, ["g(x) = f(kx) eşitliğini sağlayan k kaçtır?", "For which k is g(x) = f(kx)?", "Für welches k gilt g(x) = f(kx)?"], uc3("{=pow(b,n)}<sup>x</sup> = ({b}<sup>{n}</sup>)<sup>x</sup> = {b}<sup>{n}x</sup> ⇒ k = {n}")),
        M(["", "", ""], "h", 0, ["h'nin grafiği f'nin grafiğinin kaç birim sola ötelenmiş hâlidir?", "By how many units to the left is the graph of f shifted to get the graph of h?", "Um wie viele Einheiten muss der Graph von f nach links verschoben werden, um den von h zu erhalten?"], uc3("{=pow(b,h)} · {b}<sup>x</sup> = {b}<sup>{h}</sup> · {b}<sup>x</sup> = {b}<sup>x+{h}</sup> = f(x + {h})")),
        M(["", "", ""], "j", 0, ["g ile h'nin grafikleri hangi apsiste kesişir?", "At which x-value do the graphs of g and h intersect?", "An welcher Stelle x schneiden sich die Graphen von g und h?"], uc3("{b}<sup>{n}x</sup> = {b}<sup>x+{h}</sup> ⇒ {n}x = x + {h} ⇒ x = {h}{if:n == 2||/{=n-1}}{if:n == 2|| = {j}}"))] },
    // 3: ilaç: yeni başlangıçta miktar, dakika periyodu, günlük oran
    { vars: { T: v(2, 3, 4, 6, 8, 12), j: ar(1, 3), q: ar(2, 12), M: "q * 100" }, where: ["24 / T <= 12", "9 + j * T <= 23"],
      text: ["Bir ilacın kandaki miktarı saat 09.00'dan t saat sonra m(t) = {M} · (1/2)<sup>t/{T}</sup> mg oluyor. Bir hemşire zamanı saat {=9+j*T}.00'den başlatıyor (şekil).", "The amount of a drug in the blood, t hours after 09:00, is m(t) = {M} · (1/2)<sup>t/{T}</sup> mg. A nurse starts her clock at {=9+j*T}:00 (figure).", "Die Menge eines Mittels im Blut beträgt t Stunden nach 09:00 Uhr m(t) = {M} · (1/2)<sup>t/{T}</sup> mg. Eine Pflegerin beginnt ihre Zeitmessung um {=9+j*T}:00 Uhr (Abbildung)."],
      figure: (u, f) => zaman(f, [[0, saat(9), "t = 0"], [1, saat((9 + u.j * u.T) % 24), "s = 0"]]),
      parts: [M(["mg", "mg", "mg"], "M / pow(2, j)", 2, ["Hemşirenin yazdığı m = B · (1/2)<sup>s/{T}</sup> modelinde (s: saat) B kaç mg'dır?", "In the nurse's model m = B · (1/2)<sup>s/{T}</sup> (s: hours), how many mg is B?", "Wie viele mg beträgt B im Modell m = B · (1/2)<sup>s/{T}</sup> der Pflegerin (s: Stunden)?"], uc3("B = m({=j*T}) = {M} / {=pow(2,j)} = {=M/pow(2,j)}")),
        M(["", "", ""], "60 * T", 0, ["s yerine dakika cinsinden u kullanılırsa m = B · (1/2)<sup>u/D</sup> olur. D kaçtır?", "With u in minutes instead of s, m = B · (1/2)<sup>u/D</sup>. What is D?", "Mit u in Minuten statt s gilt m = B · (1/2)<sup>u/D</sup>. Wie groß ist D?"], uc3("s = u/60 ⇒ s/{T} = u/{=60*T} ⇒ D = {=60*T}")),
        M(["", "", ""], "pow(2, 24 / T)", 0, ["Herhangi bir andaki miktar, 24 saat sonraki miktarın kaç katıdır?", "How many times the amount 24 hours later is the amount at any moment?", "Wievielmal so groß wie die Menge 24 Stunden später ist die Menge zu einem beliebigen Zeitpunkt?"], uc3("24 / {T} = {=24/T}, 2<sup>{=24/T}</sup> = {=pow(2,24/T)}"))] },
    // 4: heykel maketleri: boy, ardışık kütle oranı, iki küçültmenin kütle oranı
    { vars: { r: ar(2, 3), n: ar(2, 3), w: ar(2, 9), d: ar(2, 6), H: "d * pow(r, n)", W: "w * pow(r, 3 * n)" }, where: ["H <= 300", "W <= 9000"],
      text: ["Bir atölyede bir heykelin kilden maketleri yapılıyor; her maketin bütün uzunlukları bir öncekinin 1/{r} katıdır. İlk maket {H} cm boyunda ve {W} g kütlesindedir (şekil temsilîdir).", "In a workshop clay models of a statue are made; every length of each model is 1/{r} of the previous one. The first model is {H} cm tall and has a mass of {W} g (figure not to scale).", "In einer Werkstatt werden Tonmodelle einer Statue angefertigt; jede Länge eines Modells ist das 1/{r}-Fache der vorigen. Das erste Modell ist {H} cm hoch und hat die Masse {W} g (Abbildung nicht maßstabsgetreu)."],
      figure: (u, f) => { const s = f.svg(280, 124); let x = 26; [72, 44, 26].forEach((a, i) => { const y = 94, w = a * 0.5; s.add(f.poly([[x, y], [x + w, y], [x + w * 0.75, y - a * 0.65], [x + w * 0.25, y - a * 0.65]], "obj"), f.circle(x + w / 2, y - a * 0.65 - a * 0.16, a * 0.16, "obj")); if (i === 0) s.add(f.text(x + w / 2, 112, f.n(u.H) + " cm, " + f.n(u.W) + " g", { size: 12 })); x += w + 54; }); s.add(f.text(x - 30, 84, "…", { size: 16 })); return s; },
      parts: [M(["cm", "cm", "cm"], "H / pow(r, n)", 0, ["{n} küçültmeden sonraki maketin boyu kaç cm'dir?", "How many cm tall is the model after {n} reductions?", "Wie viele cm hoch ist das Modell nach {n} Verkleinerungen?"], uc3("{H} / {r}<sup>{n}</sup> = {H} / {=pow(r,n)} = {=H/pow(r,n)}")),
        M(["", "", ""], "pow(r, 3)", 0, ["Bir maketin kütlesi, bir sonraki maketin kütlesinin kaç katıdır?", "The mass of a model is how many times the mass of the next one?", "Wievielmal so groß wie die Masse des nächsten ist die Masse eines Modells?"], uc3("{r}<sup>3</sup> = {=pow(r,3)}")),
        M(["g", "g", "g"], "W / pow(r, 3 * n)", 0, ["{n} küçültmeden sonraki maketin kütlesi kaç g'dır?", "What is the mass in g of the model after {n} reductions?", "Wie viele g wiegt das Modell nach {n} Verkleinerungen?"], uc3("{W} / {=pow(r,3)}<sup>{n}</sup> = {W} / {=pow(r,3*n)} = {=W/pow(r,3*n)}"))] },
    // 5: tablo: birim çarpan, sıkıştırılmış fonksiyon, ötelenmiş katsayı
    { vars: { a: ar(2, 4), N: ar(2, 9), c: ar(2, 3), h: ar(2, 3) }, where: ["N * pow(a, 4) <= 2000"],
      text: ["f(x) = N · a<sup>x</sup> (a &gt; 0) fonksiyonunun değerleri tabloda verilmiştir.", "The table gives values of the function f(x) = N · a<sup>x</sup> (a &gt; 0).", "Die Tabelle zeigt Werte der Funktion f(x) = N · a<sup>x</sup> (a &gt; 0)."],
      figure: (u, f) => tab(f, [50, 55, 55, 55], [["x", "0", "2", "4"], ["f(x)", f.n(u.N), f.n(u.N * u.a * u.a), f.n(u.N * Math.pow(u.a, 4))]]),
      parts: [M(["", "", ""], "a", 0, ["x 1 arttığında f(x) kaç katına çıkar?", "By what factor does f(x) grow when x increases by 1?", "Mit welchem Faktor wächst f(x), wenn x um 1 zunimmt?"], uc3("f(2) / f(0) = a<sup>2</sup> = {=a*a} ⇒ a = {a}")),
        M(["", "", ""], "pow(a, c)", 0, ["g(x) = f({c}x) fonksiyonu g(x) = {N} · b<sup>x</sup> biçiminde yazılırsa b kaç olur?", "If g(x) = f({c}x) is written as g(x) = {N} · b<sup>x</sup>, what is b?", "Schreibt man g(x) = f({c}x) als g(x) = {N} · b<sup>x</sup>, wie groß ist b?"], uc3("f({c}x) = {N} · ({a}<sup>{c}</sup>)<sup>x</sup> ⇒ b = {=pow(a,c)}")),
        M(["", "", ""], "N * pow(a, h)", 0, ["f(x + {h}) = D · {a}<sup>x</sup> eşitliğindeki D kaçtır?", "What is D in f(x + {h}) = D · {a}<sup>x</sup>?", "Wie groß ist D in f(x + {h}) = D · {a}<sup>x</sup>?"], uc3("f(x + {h}) = {N} · {a}<sup>{h}</sup> · {a}<sup>x</sup> ⇒ D = {=N*pow(a,h)}"))] },
  ]);
})();
