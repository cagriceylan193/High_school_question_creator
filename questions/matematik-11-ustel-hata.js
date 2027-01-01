// MATEMATİK · 11. sınıf üstel fonksiyonda hata çözümleme: doğrusal artış sanısı, üslerde toplama, azalan fonksiyonda uç değer, oda sıcaklığını unutma, başlangıç değeri; yüzdeleri toplama, eş terimleri toplama, yönü çevirmeme, yarı ömür sayısı, kesim noktası; tesadüfi doğruluk, doğrusal tahminin gecikmesi, karışımın yarı ömrü, katsayı ile tabanın yer değiştirmesi, ikinci dereceden üslü eşitsizlik, açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-ustel-hata.js benzetme, sayma ya da sayısal hesapla bağımsız olarak bulur.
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
  const eT = (t) => [t, t, t];
  const KS = { kesir: true, decimals: 6 };
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 13 }, o));
  const lg = (b, x) => Math.log(x) / Math.log(b);
  // küçük tablo: satırlar hazır yazı dizileri; w ilk sütun ve öteki sütun genişlikleri
  const tablo = (f, h, [w0, w1] = [70, 64]) => { const s = f.svg(w0 + w1 * (h[0].length - 1) + 12, 32 * h.length + 12); h.forEach((r, i) => r.forEach((t, j) => { const x = 6 + (j ? w0 + (j - 1) * w1 : 0); s.add(f.rect(x, 6 + i * 32, j ? w1 : w0, 32, j ? "ln" : "obj"), et(f, x + (j ? w1 : w0) / 2, 22 + i * 32, t, { cls: j ? "" : "b" })); })); return s; };
  // ---------- 1) kolay ----------
  kalip("mat-11-ustel-hata-kolay", "mat-logaritma", 11, 1, [
    // 1: ikiye katlanma doğrusal artış sanılıyor
    K({ m: ar(2, 30), h: ar(2, 6), n: ar(4, 7) }, "50 * m * (pow(2, n) - n - 1)", ["50 * m * (pow(2, n) - n)", "50 * m * pow(2, n)", "50 * m * (n + 1)", "50 * m * (pow(2, n) - 1)"], [],
      ["Bir kültürde başlangıçta {=50*m} hücre vardır ve hücre sayısı her {h} saatte iki katına çıkıyor. Bir öğrenci artışı doğrusal sanıp her {h} saatte {=50*m} hücre eklendiğini kabul ediyor (şekil: iki modelin ilk adımı). {=n*h} saat sonra gerçek hücre sayısı, öğrencinin bulduğundan kaç fazladır?", "A culture starts with {=50*m} cells and the number of cells doubles every {h} hours. A student takes the growth to be linear, assuming that {=50*m} cells are added every {h} hours (figure: the first step of both models). After {=n*h} hours, by how much does the true number of cells exceed the student's value?", "Eine Kultur beginnt mit {=50*m} Zellen, und die Zellzahl verdoppelt sich alle {h} Stunden. Eine Schülerin hält das Wachstum für linear und nimmt an, dass alle {h} Stunden {=50*m} Zellen dazukommen (Abbildung: der erste Schritt beider Modelle). Um wie viel übersteigt nach {=n*h} Stunden die wahre Zellzahl ihren Wert?"],
      [["{=n*h} saatte {n} kez iki katına çıkar: {=50*m} · 2<sup>{n}</sup> = {=50*m*pow(2,n)}", "In {=n*h} hours it doubles {n} times: {=50*m} · 2<sup>{n}</sup> = {=50*m*pow(2,n)}", "In {=n*h} Stunden verdoppelt sie sich {n}-mal: {=50*m} · 2<sup>{n}</sup> = {=50*m*pow(2,n)}"],
        ["Öğrencinin modeli: {=50*m} + {n} · {=50*m} = {=50*m*(n+1)}", "Student's model: {=50*m} + {n} · {=50*m} = {=50*m*(n+1)}", "Modell der Schülerin: {=50*m} + {n} · {=50*m} = {=50*m*(n+1)}"],
        "{=50*m*pow(2,n)} − {=50*m*(n+1)} = {y}"], {
        figure: (u, f) => { const N = 50 * u.m, E = eksen(f, { x: [0, 2.3], y: [0, 4.4], w: 270, h: 170, sol: 46, ax: "t", ay: dil(f, "hücre", "cells", "Zellen") }).cerceve(); E.fn((t) => Math.pow(2, t), 0, 2.05, "plot", 60).fn((t) => 1 + t, 0, 2.05, "dash", 2).yt(1, f.n(N)).yt(2, f.n(2 * N)).xt(1, f.n(u.h)).iz(1, 2).nk(0, 1).nk(1, 2); E.yaz(1.85, 4.15, dil(f, "gerçek", "true", "wahr"), 0, 0, { a: "end" }).yaz(2.28, 2.5, dil(f, "öğrenci", "student", "Schülerin"), 0, 0, { a: "end" }); return E.s; } }),
    // 2: f(x + n) = f(x) + f(n) sanısı
    K({ b: ar(2, 5), p: ar(2, 6), n: ar(1, 4) }, "pow(b, p + n) - pow(b, p) - pow(b, n)", ["pow(b, p + n)", "pow(b, p) + pow(b, n)", "pow(b, p + n) - pow(b, p)", "pow(b, p + n) - pow(b, n)"], ["pow(b, p + n) <= 5000", "p != n"],
      ["f(x) = {b}<sup>x</sup> fonksiyonu için bir öğrenci f(x + {n}) = f(x) + f({n}) yazıyor. f({=p+n}) için doğru değer, öğrencinin bu kuralla x = {p} alarak bulduğu değerden kaç fazladır?", "For f(x) = {b}<sup>x</sup> a student writes f(x + {n}) = f(x) + f({n}). By how much does the true value of f({=p+n}) exceed the value the student gets from this rule with x = {p}?", "Für f(x) = {b}<sup>x</sup> schreibt ein Schüler f(x + {n}) = f(x) + f({n}). Um wie viel ist der wahre Wert von f({=p+n}) größer als der Wert, den er mit dieser Regel für x = {p} erhält?"],
      [["Doğru kural üsleri toplar, değerleri çarpar: f({=p+n}) = {b}<sup>{=p+n}</sup> = {=pow(b,p+n)}", "The correct rule multiplies the values: f({=p+n}) = {b}<sup>{=p+n}</sup> = {=pow(b,p+n)}", "Richtig werden die Werte multipliziert: f({=p+n}) = {b}<sup>{=p+n}</sup> = {=pow(b,p+n)}"],
        ["Öğrenci: f({p}) + f({n}) = {=pow(b,p)} + {=pow(b,n)} = {=pow(b,p)+pow(b,n)}", "Student: f({p}) + f({n}) = {=pow(b,p)} + {=pow(b,n)} = {=pow(b,p)+pow(b,n)}", "Schüler: f({p}) + f({n}) = {=pow(b,p)} + {=pow(b,n)} = {=pow(b,p)+pow(b,n)}"],
        "{=pow(b,p+n)} − {=pow(b,p)+pow(b,n)} = {y}"]),
    // 3: taban 0 ile 1 arasında: en büyük değer sol uçta
    K({ b: ar(2, 6), p: ar(1, 4), d: ar(2, 6) }, "pow(b, d)", ["pow(b, d - 1)", "b * d", "d", "pow(b, d + 1)"], ["pow(b, d) <= 1300"],
      ["f(x) = (1/{b})<sup>x</sup> fonksiyonu [{p}, {=p+d}] aralığında inceleniyor (şekil). Bir öğrenci en büyük değerin x = {=p+d} noktasında alındığını söylüyor. Doğru en büyük değer, öğrencinin en büyük sandığı değerin kaç katıdır?", "The function f(x) = (1/{b})<sup>x</sup> is studied on [{p}, {=p+d}] (see the figure). A student says that the greatest value is taken at x = {=p+d}. The true greatest value is how many times the value the student takes to be the greatest?", "Die Funktion f(x) = (1/{b})<sup>x</sup> wird auf [{p}, {=p+d}] untersucht (siehe Abbildung). Eine Schülerin sagt, der größte Wert werde bei x = {=p+d} angenommen. Wie viel Mal so groß wie dieser Wert ist der wahre größte Wert?"],
      [["Taban 0 ile 1 arasında olduğundan f azalandır; en büyük değer sol uçta, f({p}) değeridir.", "The base lies between 0 and 1, so f is decreasing; the greatest value is at the left end, f({p}).", "Die Basis liegt zwischen 0 und 1, also fällt f; der größte Wert liegt am linken Rand, f({p})."],
        "f({p}) / f({=p+d}) = {b}<sup>{=p+d} − {p}</sup> = {b}<sup>{d}</sup> = {y}"], {
        figure: (u, f) => { const E = eksen(f, { x: [0, 3.4], y: [0, 1.35], w: 270, h: 160, sol: 22 }).cerceve(), g = (x) => Math.pow(0.5, x); E.fn(g, 0, 3.25, "plot", 70); const s = E.s; [[0.7, f.n(u.p)], [2.6, f.n(u.p + u.d)]].forEach(([t, ad]) => { E.xt(t, ad); s.add(f.line(E.X(t), E.Y(0), E.X(t), E.Y(g(t)), "dash")); E.nk(t, g(t)); }); E.yaz(0.25, g(0.25), "f", 12, -8); return s; } }),
    // 4: soğumada oda sıcaklığı unutuluyor
    K({ R: v(16, 24), k: ar(6, 9), n: ar(2, 3), h: ar(4, 12) }, "R - R / pow(2, n)", ["8 * k / pow(2, n) + R", "(R + 8 * k) / pow(2, n)", "R", "R / pow(2, n)"], ["R + 8 * k <= 96", TAM("(R + 8 * k) / pow(2, n)")],
      ["{=R+8*k} °C sıcaklığındaki çay, {R} °C'lik bir odada soğuyor; çay ile oda arasındaki sıcaklık farkı her {h} dakikada yarıya iniyor (şekil). Bir öğrenci oda sıcaklığını unutup çayın sıcaklığının her {h} dakikada yarıya indiğini sanıyor. {=n*h} dakika sonra çayın gerçek sıcaklığı, öğrencinin bulduğundan kaç °C yüksektir?", "Tea at {=R+8*k} °C is cooling in a room at {R} °C; the temperature difference between tea and room halves every {h} minutes (see the figure). A student forgets the room temperature and thinks that the temperature of the tea halves every {h} minutes. After {=n*h} minutes, by how many °C is the tea warmer than the student's value?", "Tee mit {=R+8*k} °C kühlt in einem Raum mit {R} °C ab; der Temperaturunterschied zwischen Tee und Raum halbiert sich alle {h} Minuten (siehe Abbildung). Ein Schüler vergisst die Raumtemperatur und glaubt, die Teetemperatur halbiere sich alle {h} Minuten. Um wie viel °C ist der Tee nach {=n*h} Minuten wärmer als nach seiner Rechnung?"],
      [["Fark {n} kez yarıya iner: {=8*k} / {=pow(2,n)} = {=8*k/pow(2,n)} °C; gerçek sıcaklık {R} + {=8*k/pow(2,n)} = {=R+8*k/pow(2,n)} °C", "The difference halves {n} times: {=8*k} / {=pow(2,n)} = {=8*k/pow(2,n)} °C; true temperature {R} + {=8*k/pow(2,n)} = {=R+8*k/pow(2,n)} °C", "Der Unterschied halbiert sich {n}-mal: {=8*k} / {=pow(2,n)} = {=8*k/pow(2,n)} °C; wahre Temperatur {R} + {=8*k/pow(2,n)} = {=R+8*k/pow(2,n)} °C"],
        ["Öğrenci: {=R+8*k} / {=pow(2,n)} = {=(R+8*k)/pow(2,n)} °C", "Student: {=R+8*k} / {=pow(2,n)} = {=(R+8*k)/pow(2,n)} °C", "Schüler: {=R+8*k} / {=pow(2,n)} = {=(R+8*k)/pow(2,n)} °C"],
        "{=R+8*k/pow(2,n)} − {=(R+8*k)/pow(2,n)} = {y} °C"], { unit: "°C", decimals: 0,
        figure: (u, f) => { const s = f.svg(270, 150), T = u.R + 8 * u.k; s.add(f.rect(6, 6, 258, 138, "ln"), f.line(6, 118, 264, 118, "ln"), f.rect(74, 64, 60, 54, "liq"), f.rect(74, 52, 60, 66, "ln thick"), f.polyline(Array.from({ length: 13 }, (_, i) => [134 + 17 * Math.sin((i * Math.PI) / 12), 84 - 17 * Math.cos((i * Math.PI) / 12)]), "ln thick")); [92, 110].forEach((x) => s.add(f.polyline([[x, 46], [x - 5, 38], [x + 4, 30], [x - 2, 22]], "thin"))); s.add(et(f, 104, 134, dil(f, "çay: " + T + " °C", "tea: " + T + " °C", "Tee: " + T + " °C")), et(f, 206, 38, dil(f, "oda: " + u.R + " °C", "room: " + u.R + " °C", "Raum: " + u.R + " °C"))); return s; } }),
    // 5: 1. günün değeri başlangıç sanılıyor
    K({ a: ar(2, 12), r: ar(2, 4), n: ar(4, 6) }, "a * pow(r, n)", ["a * pow(r, n + 1)", "a * pow(r, n - 1)", "a * pow(r, n + 1) - a * r", "a * r * n"], ["a * pow(r, n + 1) <= 20000", "a != r"],
      ["Bir havuzdaki su mercimeği kütlesi M(t) = M<sub>0</sub> · r<sup>t</sup> gramdır (t: gün); tabloda iki ölçüm var. Bir öğrenci 1. günün ölçümünü başlangıç değeri sanıp M(t) = {=a*r} · r<sup>t</sup> yazmış ve M({n}) = {=a*pow(r,n+1)} bulmuştur. Doğru M({n}) kaç gramdır?", "The mass of duckweed in a pond is M(t) = M<sub>0</sub> · r<sup>t</sup> grams (t in days); the table shows two measurements. A student takes the measurement of day 1 as the initial value, writes M(t) = {=a*r} · r<sup>t</sup> and gets M({n}) = {=a*pow(r,n+1)}. What is the correct value of M({n}), in grams?", "Die Masse der Wasserlinsen in einem Teich beträgt M(t) = M<sub>0</sub> · r<sup>t</sup> Gramm (t in Tagen); die Tabelle zeigt zwei Messungen. Ein Schüler hält die Messung von Tag 1 für den Anfangswert, schreibt M(t) = {=a*r} · r<sup>t</sup> und erhält M({n}) = {=a*pow(r,n+1)}. Wie groß ist M({n}) richtig, in Gramm?"],
      [["Tablodan r = {=a*r*r} / {=a*r} = {r}", "From the table r = {=a*r*r} / {=a*r} = {r}", "Aus der Tabelle: r = {=a*r*r} / {=a*r} = {r}"],
        ["M<sub>0</sub> = {=a*r} / {r} = {a}; öğrencinin sonucu {r} kat fazladır.", "M<sub>0</sub> = {=a*r} / {r} = {a}; the student's result is {r} times too large.", "M<sub>0</sub> = {=a*r} / {r} = {a}; das Ergebnis des Schülers ist {r}-mal zu groß."],
        "M({n}) = {=a*pow(r,n+1)} / {r} = {y} g"], { unit: "g",
        figure: (u, f) => tablo(f, [[dil(f, "t (gün)", "t (days)", "t (Tage)"), "1", "2"], ["M(t) (g)", f.n(u.a * u.r), f.n(u.a * u.r * u.r)]], [78, 60]) }),
  ]);

})();
