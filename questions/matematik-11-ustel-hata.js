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

  // ---------- 2) orta ----------
  kalip("mat-11-ustel-hata-orta", "mat-logaritma", 11, 2, [
    // 1: art arda artışta yüzdeler toplanıyor
    K({ j: ar(2, 30), p: v(10, 20, 30, 40, 50) }, "j * pow(100 + p, 2) / 100", ["j * (100 + 2 * p) * (100 + p) / 100", "j * (100 + 3 * p)", "j * (100 + 2 * p)", "j * pow(100 + 2 * p, 2) / 100"], [],
      ["Bir kolonideki birey sayısı her yıl %{p} artıyor. Bir öğrenci yüzdeleri toplayıp iki yıllık artışı %{=2*p} almış ve iki yıl sonraki birey sayısını {=j*(100+2*p)} bulmuştur. Doğru sayı kaçtır?", "The number of individuals in a colony grows by {p}% every year. A student adds the percentages, takes the growth over two years to be {=2*p}% and finds {=j*(100+2*p)} individuals after two years. What is the correct number?", "Die Zahl der Tiere in einer Kolonie wächst jedes Jahr um {p} %. Ein Schüler addiert die Prozentsätze, rechnet für zwei Jahre mit {=2*p} % Zuwachs und erhält {=j*(100+2*p)} Tiere nach zwei Jahren. Wie groß ist die richtige Zahl?"],
      [["Öğrencinin hesabı başlangıcı verir: {=j*(100+2*p)} / {=(100+2*p)/100:2} = {=100*j}", "The student's work gives the start: {=j*(100+2*p)} / {=(100+2*p)/100:2} = {=100*j}", "Aus seiner Rechnung folgt der Anfangswert: {=j*(100+2*p)} / {=(100+2*p)/100:2} = {=100*j}"],
        ["Her yıl {=(100+p)/100:2} ile çarpılır: {=100*j} · {=(100+p)/100:2} · {=(100+p)/100:2} = {y}", "Each year multiply by {=(100+p)/100:2}: {=100*j} · {=(100+p)/100:2} · {=(100+p)/100:2} = {y}", "Jedes Jahr wird mit {=(100+p)/100:2} multipliziert: {=100*j} · {=(100+p)/100:2} · {=(100+p)/100:2} = {y}"]]),
    // 2: eş üslü terimlerin toplamında üsler toplanıyor
    K({ b: ar(3, 6), w: ar(2, 9) }, "b * w - 1", ["w", "b * w", "b * w - b", "b * w + 1"], [],
      ["Bir denklemin sol tarafı {b} tane {b}<sup>x</sup> teriminin toplamı, sağ tarafı ise {b}<sup>{=b*w}</sup> sayısıdır: {b}<sup>x</sup> + … + {b}<sup>x</sup> = {b}<sup>{=b*w}</sup>. Bir öğrenci toplarken üsleri de toplamış, sol tarafı {b}<sup>{b}x</sup> yazmış ve x = {w} bulmuştur. Doğru x kaçtır?", "In an equation the left side is a sum of {b} terms {b}<sup>x</sup> and the right side is {b}<sup>{=b*w}</sup>: {b}<sup>x</sup> + … + {b}<sup>x</sup> = {b}<sup>{=b*w}</sup>. A student adds the exponents too, writes the left side as {b}<sup>{b}x</sup> and gets x = {w}. What is the correct x?", "In einer Gleichung steht links eine Summe aus {b} Summanden {b}<sup>x</sup> und rechts die Zahl {b}<sup>{=b*w}</sup>: {b}<sup>x</sup> + … + {b}<sup>x</sup> = {b}<sup>{=b*w}</sup>. Eine Schülerin addiert auch die Exponenten, schreibt links {b}<sup>{b}x</sup> und erhält x = {w}. Welches x ist richtig?"],
      [["Sol taraf {b} eş terimdir: {b} · {b}<sup>x</sup> = {b}<sup>x+1</sup>", "The left side has {b} equal terms: {b} · {b}<sup>x</sup> = {b}<sup>x+1</sup>", "Links stehen {b} gleiche Summanden: {b} · {b}<sup>x</sup> = {b}<sup>x+1</sup>"], "x + 1 = {=b*w} ⇒ x = {y}"], { decimals: 0 }),
    // 3: tabanı 1'den küçük eşitsizlikte yön çevrilmiyor
    K({ b: ar(2, 7), s: ar(3, 12), M: ar(20, 40) }, "M - s - 1", ["M - s", "s + 1", "M - s - 2", "M"], ["M - s - 1 != s"],
      ["(1/{b})<sup>x</sup> < (1/{b})<sup>a</sup> eşitsizliğini çözen bir öğrenci eşitsizliğin yönünü çevirmeden x < a yazmıştır (a tam sayı). 1'den {M} sayısına kadar olan tam sayılardan öğrencinin çözüm saydıkları {s} tanedir (şekil). Doğru çözümler kaç tanedir?", "Solving (1/{b})<sup>x</sup> < (1/{b})<sup>a</sup>, a student keeps the direction of the inequality and writes x < a (a is an integer). Among the integers from 1 to {M}, the student counts {s} solutions (see the figure). How many of these integers are really solutions?", "Beim Lösen von (1/{b})<sup>x</sup> < (1/{b})<sup>a</sup> lässt eine Schülerin die Richtung der Ungleichung unverändert und schreibt x < a (a ganzzahlig). Unter den ganzen Zahlen von 1 bis {M} zählt sie {s} Lösungen (siehe Abbildung). Wie viele dieser Zahlen sind wirklich Lösungen?"],
      [["Öğrencinin çözümleri 1, …, {s} olduğundan a = {=s+1}", "The student's solutions are 1, …, {s}, so a = {=s+1}", "Ihre Lösungen sind 1, …, {s}, also a = {=s+1}"],
        ["Taban 1'den küçük olduğundan doğru çözüm x > {=s+1}: {=s+2}, …, {M}", "The base is less than 1, so the correct solution is x > {=s+1}: {=s+2}, …, {M}", "Die Basis ist kleiner als 1, richtig ist x > {=s+1}: {=s+2}, …, {M}"], "{M} − {=s+1} = {y}"], { decimals: 0,
        figure: (u, f) => { const s = f.svg(300, 70), X = (t) => 14 + ((t - 1) / (u.M - 1)) * 270; s.add(f.line(6, 34, 292, 34, "ln"), f.line(X(1), 27, X(1), 41, "ln"), f.line(X(u.M), 27, X(u.M), 41, "ln")); for (let i = 1; i <= u.s; i++) s.add(f.dot(X(i), 34, 2.8)); s.add(et(f, X(1), 54, "1"), et(f, X(u.M), 54, f.n(u.M)), et(f, X((1 + u.s) / 2), 14, dil(f, "öğrenci: " + u.s + " sayı", "student: " + u.s + " numbers", "Schülerin: " + u.s + " Zahlen"), { a: "start", size: 12 })); return s; } }),
    // 4: kalan oran yarılanma sayısı sanılıyor
    K({ n: ar(3, 5), j: ar(1, 12), k: ar(2, 9) }, "j * pow(2, n)", ["n * j", "n * j * pow(2, n)", "n * n * j", "j * pow(2, n - 1)"], [],
      ["Radyoaktif bir maddenin {=k*pow(2,n)} mg'lık örneğinden {=n*j*pow(2,n)} gün sonra {k} mg kalmıştır (tablo). Bir öğrenci kütlelerin oranı olan {=pow(2,n)} sayısını yarılanma sayısı sanıp yarılanma süresini {=n*j} gün bulmuştur. Doğru yarılanma süresi kaç gündür?", "Of a {=k*pow(2,n)} mg sample of a radioactive substance, {k} mg remain after {=n*j*pow(2,n)} days (see the table). A student takes the mass ratio {=pow(2,n)} for the number of half-lives and gets a half-life of {=n*j} days. What is the correct half-life, in days?", "Von einer {=k*pow(2,n)}-mg-Probe eines radioaktiven Stoffs sind nach {=n*j*pow(2,n)} Tagen noch {k} mg übrig (siehe Tabelle). Ein Schüler hält das Massenverhältnis {=pow(2,n)} für die Zahl der Halbwertszeiten und erhält als Halbwertszeit {=n*j} Tage. Wie lang ist die Halbwertszeit richtig, in Tagen?"],
      [["Kütle {=pow(2,n)} = 2<sup>{n}</sup> kat azalmamış, {n} kez yarıya inmiştir.", "The first mass is {=pow(2,n)} = 2<sup>{n}</sup> times the last, so there were {n} halvings.", "Die Anfangsmasse ist {=pow(2,n)} = 2<sup>{n}</sup>-mal die Endmasse, also gab es {n} Halbierungen."],
        "{=n*j*pow(2,n)} / {n} = {y}"], {
        figure: (u, f) => tablo(f, [[dil(f, "t (gün)", "t (days)", "t (Tage)"), "0", f.n(u.n * u.j * Math.pow(2, u.n))], [dil(f, "kütle (mg)", "mass (mg)", "Masse (mg)"), f.n(u.k * Math.pow(2, u.n)), f.n(u.k)]], [100, 70]) }),
    // 5: asimptot unutulup y kesim noktası c sanılıyor
    K({ b: ar(2, 3), w: ar(3, 14), n: ar(2, 4) }, "pow(b, n) + w - 1", ["pow(b, n) + w", "pow(b, n) * w", "pow(b, n) + w + 1", "pow(b, n)"], [],
      ["Şekilde f(x) = {b}<sup>x</sup> + c fonksiyonunun grafiği ve y eksenini kestiği nokta verilmiştir. Bir öğrenci bu noktanın ordinatını c sanıp c = {w} yazmıştır. Doğru f({n}) kaçtır?", "The figure shows the graph of f(x) = {b}<sup>x</sup> + c and the point where it meets the y-axis. A student takes the y-coordinate of this point to be c and writes c = {w}. What is the correct value of f({n})?", "Die Abbildung zeigt den Graphen von f(x) = {b}<sup>x</sup> + c und seinen Schnittpunkt mit der y-Achse. Ein Schüler hält die y-Koordinate dieses Punkts für c und schreibt c = {w}. Wie groß ist f({n}) richtig?"],
      [["f(0) = {b}<sup>0</sup> + c = 1 + c = {w}", "f(0) = {b}<sup>0</sup> + c = 1 + c = {w}", "f(0) = {b}<sup>0</sup> + c = 1 + c = {w}"], "c = {w} − 1 = {=w-1}", "f({n}) = {=pow(b,n)} + {=w-1} = {y}"], {
        figure: (u, f) => { const E = eksen(f, { x: [-3, 2.3], y: [0, 8], w: 250, h: 170, sol: 30 }).cerceve(), g = (x) => Math.pow(2, x) + 2; E.s.add(f.line(E.X(-3), E.Y(2), E.X(2.2), E.Y(2), "dash")); E.fn(g, -3, 2.25, "plot", 80); E.nk(0, 3); E.yaz(0, 3, "(0, " + f.n(u.w) + ")", -10, -14, { a: "end" }); return E.s; } }),
  ]);

})();
