// MATEMATİK · 11. sınıf logaritma fonksiyonu tasarımı: istenen koşulu sağlayan tabanı, parametreyi ya da fonksiyonu
// bulma; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-log-tasarim.js deneme, sayma ya da ikiye bölme ile bağımsız olarak bulur.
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

  // ---------- 1) kolay ----------
  kalip("mat-11-log-tasarim-kolay", "mat-logaritma", 11, 1, [
    // 1: rampa eğrisi verilen ikinci noktadan geçecek taban
    K({ b: ar(2, 12), k: ar(2, 3), c: ar(1, 9), N: "pow(b, k)" }, "b", ["N / k", "b * k", "N - c", "b + c"], ["N % k == 0", "N <= 1000"],
      ["Bir çizim programında rampa eğrisi y = {c} + log<sub>b</sub> x (b &gt; 1) ile tanımlanıyor. Eğrinin (1, {c}) noktasından başlayıp ({N}, {=c+k}) noktasından geçmesi isteniyor (şekil). b kaç olmalıdır?", "In a drawing program a ramp curve is defined by y = {c} + log<sub>b</sub> x (b &gt; 1). It should start at (1, {c}) and pass through ({N}, {=c+k}) (figure). What must b be?", "In einem Zeichenprogramm ist eine Rampenkurve durch y = {c} + log<sub>b</sub> x (b &gt; 1) festgelegt. Sie soll in (1, {c}) beginnen und durch ({N}, {=c+k}) gehen (Abbildung). Wie groß muss b sein?"],
      [["{c} + log<sub>b</sub> {N} = {=c+k} ⇒ log<sub>b</sub> {N} = {k}", "{c} + log<sub>b</sub> {N} = {=c+k} ⇒ log<sub>b</sub> {N} = {k}", "{c} + log<sub>b</sub> {N} = {=c+k} ⇒ log<sub>b</sub> {N} = {k}"],
        "b<sup>{k}</sup> = {N} = {b}<sup>{k}</sup> ⇒ b = {b}"],
      { figure: (u, f) => { const g = (x) => u.c + lg(u.b, x), X = u.N * 1.15, E = cizim(f, [0, X], [0, (u.c + u.k) * 1.3], [[g, "plot", 1, X]]); E.iz(u.N, u.c + u.k).nk(1, u.c).nk(u.N, u.c + u.k).xt(u.N).yt(u.c).yt(u.c + u.k); return E.s; } }),
    // 2: gösterge yalnız t saniyeden önce tanımlı olsun
    K({ b: ar(2, 5), k: ar(2, 9), t: ar(3, 20) }, "k * t", ["t", "k + t", "k * t + k", "k * t - k"], [],
      ["Bir deney cihazında gösterge değeri H(x) = log<sub>{b}</sub>(m − {k}x) ile hesaplanıyor (x: geçen süre, saniye). Göstergenin 0 ≤ x &lt; {t} için tanımlı, x ≥ {t} için tanımsız kalması isteniyor (şekilde zaman ekseni). m kaç seçilmelidir?", "In a test device the display value is H(x) = log<sub>{b}</sub>(m − {k}x) (x: elapsed time in seconds). It should be defined for 0 ≤ x &lt; {t} and not defined for x ≥ {t} (the figure shows the time axis). Which m must be chosen?", "Bei einem Prüfgerät wird der Anzeigewert mit H(x) = log<sub>{b}</sub>(m − {k}x) berechnet (x: verstrichene Zeit in Sekunden). Er soll für 0 ≤ x &lt; {t} definiert und für x ≥ {t} nicht definiert sein (die Abbildung zeigt die Zeitachse). Welches m ist zu wählen?"],
      [["Logaritmanın içi pozitif olmalı: m − {k}x &gt; 0 ⇒ x &lt; m/{k}", "The argument must be positive: m − {k}x &gt; 0 ⇒ x &lt; m/{k}", "Das Argument muss positiv sein: m − {k}x &gt; 0 ⇒ x &lt; m/{k}"],
        "m/{k} = {t} ⇒ m = {k} · {t} = {y}"],
      { figure: (u, f) => { const s = f.svg(280, 78), x = 210; s.add(f.arrow(30, 40, 262, 40, "thin", 7), f.line(30, 40, x - 5, 40, "ln thick"), f.dot(30, 40, 4), f.circle(x, 40, 5, "ln"), f.text(30, 60, "0", { size: 12 }), f.text(x, 60, f.n(u.t), { size: 12 }), f.text(264, 24, "x (s)", { size: 12, cls: "mut" }), f.text(120, 20, dil(f, "tanımlı", "defined", "definiert"), { size: 12 })); return s; } }),
    // 3: puan formülünde katsayı: kelime sayısı 2^e katına çıkınca sabit artış
    K({ e: ar(2, 5), k: ar(3, 25), s: "k * e" }, "k", ["s", "s * e", "s - e", "s + e"], [],
      ["Bir dil uygulamasında n kelime öğrenen kullanıcının puanı P(n) = k · log<sub>2</sub> n olacak. Tasarımcı, öğrenilen kelime sayısı {=pow(2,e)} katına çıktığında puanın her zaman {s} artmasını istiyor (şekil). k kaç olmalıdır?", "In a language app a user who has learnt n words gets P(n) = k · log<sub>2</sub> n points. The designer wants the score always to grow by {s} when the number of words becomes {=pow(2,e)} times as large (figure). What must k be?", "In einer Sprachlern-App erhält, wer n Wörter gelernt hat, P(n) = k · log<sub>2</sub> n Punkte. Die Punktzahl soll immer um {s} steigen, wenn sich die Wortzahl auf das {=pow(2,e)}-Fache vergrößert (Abbildung). Wie groß muss k sein?"],
      [["P({=pow(2,e)}n) − P(n) = k · log<sub>2</sub> {=pow(2,e)} = {e}k", "P({=pow(2,e)}n) − P(n) = k · log<sub>2</sub> {=pow(2,e)} = {e}k", "P({=pow(2,e)}n) − P(n) = k · log<sub>2</sub> {=pow(2,e)} = {e}k"],
        "{e}k = {s} ⇒ k = {k}"],
      { figure: (u, f) => { const N = Math.pow(2, u.e), X = 2 * N * 1.15, g = (x) => lg(2, x), E = cizim(f, [0, X], [0, u.e + 2], [[g, "plot", 1, X]], { ax: "n", ay: "P" }); const a = 2, b = 2 * N; E.s.add(f.line(E.X(a), E.Y(g(a)), E.X(b), E.Y(g(a)), "dash"), f.line(E.X(b), E.Y(g(a)), E.X(b), E.Y(g(b)), "ln"), f.text(E.X(b) - 7, (E.Y(g(a)) + E.Y(g(b))) / 2 + 8, "+" + f.n(u.s), { size: 12, a: "end", halo: true })); E.nk(a, g(a)).nk(b, g(b)); return E.s; } }),
    // 4: şifre çözücü makinenin istenen çıktıyı vermesi
    K({ b: ar(2, 5), k: ar(2, 4), c: ar(2, 40), V: "c + pow(b, k)" }, "c", ["V - b * k", "V + pow(b, k)", "V - k", "V - b"], [],
      ["Bir şifreleme makinesi, x &gt; c olan x sayısını f(x) = log<sub>{b}</sub>(x − c) sayısına çeviriyor; çözücü makine f<sup>−1</sup> ile geri dönüştürüyor (şekil). Çözücüye {k} girildiğinde {V} çıkması isteniyor. c kaç olmalıdır?", "An encoding machine turns a number x &gt; c into f(x) = log<sub>{b}</sub>(x − c); a decoder reverses this with f<sup>−1</sup> (figure). Entering {k} into the decoder should give {V}. What must c be?", "Eine Verschlüsselungsmaschine macht aus einer Zahl x &gt; c die Zahl f(x) = log<sub>{b}</sub>(x − c); eine Entschlüsselung kehrt das mit f<sup>−1</sup> um (Abbildung). Bei Eingabe von {k} soll sie {V} ausgeben. Wie groß muss c sein?"],
      [["f<sup>−1</sup>({k}) = {V} ⇔ f({V}) = {k}", "f<sup>−1</sup>({k}) = {V} ⇔ f({V}) = {k}", "f<sup>−1</sup>({k}) = {V} ⇔ f({V}) = {k}"],
        "log<sub>{b}</sub>({V} − c) = {k} ⇒ {V} − c = {b}<sup>{k}</sup> = {=pow(b,k)}",
        "c = {V} − {=pow(b,k)} = {c}"],
      { figure: (u, f) => { const s = f.svg(270, 106); [[14, "x", "f", "f(x)"], [66, f.n(u.k), "f⁻¹", f.n(u.V)]].forEach(([y, a, m, b]) => { kutu(f, s, 110, y, 60, m); s.add(f.text(52, y + 15, a, { size: 13, a: "end" }), f.arrow(60, y + 15, 108, y + 15, "thin", 7), f.arrow(172, y + 15, 220, y + 15, "thin", 7), f.text(228, y + 15, b, { size: 13, a: "start" })); }); return s; } }),
    // 5: ötelenmiş grafik: istenen asimptot ve nokta
    K({ p: ar(1, 12), t: ar(1, 4), m: ar(2, 9), q: "t + m" }, "p + m", ["p + q", "m", "p + q + t", "p + pow(2, t) + m"], [],
      ["Bir afiş tasarımında y = log<sub>2</sub>(x − h) + v eğrisi çizilecek. Eğrinin düşey asimptotu x = {p} doğrusu olmalı ve eğri ({=p+pow(2,t)}, {q}) noktasından geçmelidir (şekil). h + v kaçtır?", "A poster design uses the curve y = log<sub>2</sub>(x − h) + v. Its vertical asymptote must be the line x = {p}, and it must pass through ({=p+pow(2,t)}, {q}) (figure). What is h + v?", "Für ein Plakat wird die Kurve y = log<sub>2</sub>(x − h) + v gezeichnet. Ihre senkrechte Asymptote soll die Gerade x = {p} sein, und sie soll durch ({=p+pow(2,t)}, {q}) gehen (Abbildung). Wie groß ist h + v?"],
      [["Asimptot x − h = 0 doğrusudur: h = {p}", "The asymptote is x − h = 0, so h = {p}", "Die Asymptote ist x − h = 0, also h = {p}"],
        "log<sub>2</sub> {=pow(2,t)} + v = {q} ⇒ v = {q} − {t} = {m}",
        "h + v = {p} + {m} = {y}"],
      { figure: (u, f) => { const P = u.p + Math.pow(2, u.t), X = P + Math.max(3, 0.2 * P), g = (x) => lg(2, x - u.p) + u.m, E = cizim(f, [0, X], [0, u.q + 2], [[g, "plot", u.p + 0.01, X]]); E.s.add(f.line(E.X(u.p), E.Y(0), E.X(u.p), E.Y(u.q + 2), "dash")); E.nk(P, u.q).yaz(P, u.q, "(" + f.n(P) + ", " + f.n(u.q) + ")", -4, -13, { a: "end" }); E.xt(u.p); return E.s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-log-tasarim-orta", "mat-logaritma", 11, 2, [
    // 1: iki algılayıcı eğrisi istenen apsiste kesişsin
    K({ b: v(2, 3, 5), a: ar(1, 8), t: ar(1, 9) }, "(t + a) * (t + a) - t", ["2 * a + t", "a", "(t + a) * (t + a)", "(t + a) * (t + a) + t"], [],
      ["İki algılayıcının kalibrasyon eğrileri y = log<sub>{b}</sub>(x + {a}) ve y = log<sub>{=b*b}</sub>(x + d) olarak belirleniyor (x ≥ 0). Eğrilerin apsisi {t} olan noktada kesişmesi isteniyor (şekil). d kaç olmalıdır?", "The calibration curves of two sensors are y = log<sub>{b}</sub>(x + {a}) and y = log<sub>{=b*b}</sub>(x + d) (x ≥ 0). The curves should intersect at the point with x = {t} (figure). What must d be?", "Die Kalibrierkurven zweier Sensoren sind y = log<sub>{b}</sub>(x + {a}) und y = log<sub>{=b*b}</sub>(x + d) (x ≥ 0). Sie sollen sich im Punkt mit x = {t} schneiden (Abbildung). Wie groß muss d sein?"],
      [["x = {t} için: log<sub>{b}</sub> {=t+a} = log<sub>{=b*b}</sub>({t} + d)", "At x = {t}: log<sub>{b}</sub> {=t+a} = log<sub>{=b*b}</sub>({t} + d)", "Für x = {t}: log<sub>{b}</sub> {=t+a} = log<sub>{=b*b}</sub>({t} + d)"],
        "log<sub>{b}</sub> {=t+a} = log<sub>{=b*b}</sub> {=t+a}<sup>2</sup>",
        "{t} + d = {=(t+a)*(t+a)} ⇒ d = {y}"],
      { figure: (u, f) => { const d = (u.t + u.a) * (u.t + u.a) - u.t, g = (x) => lg(u.b, x + u.a), h = (x) => lg(u.b * u.b, x + d), X = u.t * 2 + 2, E = cizim(f, [0, X], [0, Math.max(g(X), h(X)) * 1.2], [[g, "plot"], [h, "dash"]]); E.s.add(f.line(E.X(u.t), E.Y(0), E.X(u.t), E.Y(g(u.t)), "thin")); E.nk(u.t, g(u.t)).xt(u.t); anahtar(E, f, [["plot", "log" + alt(u.b) + "(x+" + u.a + ")"], ["dash", "log" + alt(u.b * u.b) + "(x+d)"]], 160, 150); return E.s; } }),
    // 2: asimptotu ve bir noktası istenen doğrusal iç
    K({ b: ar(2, 6), k: ar(2, 4), a: ar(2, 12), p: ar(1, 9), w: "pow(b, k) / a", r: "p + w" }, "a", ["w", "b * k", "pow(b, k) - w", "a * p"], [TAM("pow(b, k) / a"), "w >= 1", "w <= 60"],
      ["Bir sera programında büyüme puanı f(x) = log<sub>{b}</sub>(ax + c) ile hesaplanacak. Fonksiyonun yalnız x &gt; {p} için tanımlı olması ve f({r}) = {k} koşulunun sağlanması isteniyor (şekil). a kaç olmalıdır?", "In a greenhouse program a growth score is computed with f(x) = log<sub>{b}</sub>(ax + c). The function should be defined exactly for x &gt; {p}, and f({r}) = {k} should hold (figure). What must a be?", "In einem Gewächshausprogramm wird eine Wachstumspunktzahl mit f(x) = log<sub>{b}</sub>(ax + c) berechnet. Die Funktion soll genau für x &gt; {p} definiert sein, und es soll f({r}) = {k} gelten (Abbildung). Wie groß muss a sein?"],
      [["Tanım kümesinin ucunda iç sıfırdır: {p}a + c = 0 ⇒ c = −{p}a", "At the edge of the domain the argument is zero: {p}a + c = 0 ⇒ c = −{p}a", "Am Rand der Definitionsmenge ist das Argument null: {p}a + c = 0 ⇒ c = −{p}a"],
        "f({r}) = log<sub>{b}</sub>(a · ({r} − {p})) = {k} ⇒ {w}a = {b}<sup>{k}</sup> = {=pow(b,k)}",
        "a = {=pow(b,k)} / {w} = {a}"],
      { figure: (u, f) => { const g = (x) => lg(u.b, u.a * (x - u.p)), X = u.r + Math.max(2, 0.3 * u.r), E = cizim(f, [0, X], [-2, u.k + 2], [[g, "plot", u.p + 0.0001, X]]); E.s.add(f.line(E.X(u.p), E.Y(-2), E.X(u.p), E.Y(u.k + 2), "dash")); E.iz(u.r, u.k).nk(u.r, u.k).yt(u.k); E.s.add(f.text(E.X(u.r), E.Y(0) + 13, f.n(u.r), { size: 12, halo: true })); E.s.add(f.text(E.X(u.p) + 6, E.Y(u.k + 2) + 6, "x = " + f.n(u.p), { size: 12, a: "start", halo: true })); return E.s; } }),
    // 3: veri panosunda en büyük değeri sığdıracak en küçük tam sayı taban
    K({ H: ar(2, 5), M: ar(40, 3000), B: "ceil(exp(ln(M) / H) - 0.000001)" }, "B", ["B - 1", "B + 1", "ceil(M / H)", "ceil(M / (H * H))"], ["B >= 3", "B <= 20", "abs(exp(ln(M) / H) - B) > 0.01 || pow(B, H) == M"],
      ["Bir veri panosunda v değeri, yüksekliği y = log<sub>b</sub> v birim olan sütunla gösteriliyor (b &gt; 1 tam sayı). En büyük veri {M} olup pano en çok {H} birim yüksekliğindeki sütunu alabiliyor (şekil). b en az kaç seçilmelidir?", "On a data board a value v is shown as a bar of height y = log<sub>b</sub> v units (b &gt; 1 an integer). The largest value is {M}, and the board holds bars of at most {H} units (figure). What is the smallest b that can be chosen?", "Auf einer Anzeigetafel wird ein Wert v als Säule der Höhe y = log<sub>b</sub> v Einheiten dargestellt (b &gt; 1 ganzzahlig). Der größte Wert ist {M}, und die Tafel fasst Säulen von höchstens {H} Einheiten (Abbildung). Wie groß muss b mindestens gewählt werden?"],
      [["log<sub>b</sub> {M} ≤ {H} ⇔ {M} ≤ b<sup>{H}</sup>", "log<sub>b</sub> {M} ≤ {H} ⇔ {M} ≤ b<sup>{H}</sup>", "log<sub>b</sub> {M} ≤ {H} ⇔ {M} ≤ b<sup>{H}</sup>"],
        "{=B-1}<sup>{H}</sup> = {=pow(B-1,H)} &lt; {M} ≤ {B}<sup>{H}</sup> = {=pow(B,H)}",
        ["En küçük taban {y}", "The smallest base is {y}", "Die kleinste Basis ist {y}"]],
      { figure: (u, f) => { const s = f.svg(230, 150), y0 = 128, h = 100 / u.H; s.add(f.line(50, y0, 210, y0, "ln"), f.arrow(50, y0, 50, 12, "thin", 7), f.text(62, 12, "y", { size: 12, cls: "mut", a: "start" })); for (let i = 1; i <= u.H; i++) s.add(f.line(46, y0 - i * h, 54, y0 - i * h, "thin"), f.text(40, y0 - i * h, f.n(i), { size: 12, a: "end" })); s.add(f.line(50, y0 - u.H * h, 210, y0 - u.H * h, "dash"), f.line(100, y0, 100, y0 - u.H * h, "dash"), f.line(140, y0, 140, y0 - u.H * h, "dash"), f.text(120, y0 + 13, "v = " + f.n(u.M), { size: 12 })); return s; } }),
    // 4: iki ekseni de istenen noktada kesen eğri
    K({ b: v(2, 3, 4, 5), t: ar(1, 4), k: ar(2, 12), m: "pow(b, t)", c: "k * t", x0: "1 - m" }, "k + m", ["c + m", "k + t", "k * m", "k + m + t"], ["m <= 32", "c != m"],
      ["Bir kaydırak profili y = k · log<sub>{b}</sub>(x + m) olarak tasarlanıyor (k, m sabit). Profilin x eksenini ({=x0}, 0), y eksenini (0, {c}) noktasında kesmesi isteniyor (şekil). k + m kaçtır?", "The profile of a slide is designed as y = k · log<sub>{b}</sub>(x + m) (k, m constants). It should cross the x-axis at ({=x0}, 0) and the y-axis at (0, {c}) (figure). What is k + m?", "Das Profil einer Rutsche wird als y = k · log<sub>{b}</sub>(x + m) entworfen (k, m konstant). Es soll die x-Achse in ({=x0}, 0) und die y-Achse in (0, {c}) schneiden (Abbildung). Wie groß ist k + m?"],
      [["y = 0 ⇔ x + m = 1: {if:x0 < 0|−|}{=abs(x0)} + m = 1 ⇒ m = {m}", "y = 0 ⇔ x + m = 1: {if:x0 < 0|−|}{=abs(x0)} + m = 1 ⇒ m = {m}", "y = 0 ⇔ x + m = 1: {if:x0 < 0|−|}{=abs(x0)} + m = 1 ⇒ m = {m}"],
        "x = 0: k · log<sub>{b}</sub> {m} = {c} ⇒ {if:t == 1|k = {c}|{t}k = {c} ⇒ k = {k}}",
        "k + m = {k} + {m} = {y}"],
      { figure: (u, f) => { const g = (x) => u.k * lg(u.b, x + u.m), a = u.x0, X = u.m, lo = a - 0.25 * u.m, E = eksen(f, { x: [lo, X], y: [-u.c * 0.7, u.c * 2], w: 300, h: 200, sol: 34 }); const y0 = E.Y(0), ox = E.X(0); E.s.add(f.arrow(E.X(lo), y0, E.X(X) + 12, y0, "thin", 7), f.arrow(ox, E.Y(-u.c * 0.7), ox, E.Y(u.c * 2) - 12, "thin", 7), f.text(E.X(X) + 16, y0 - 10, "x", { size: 12, cls: "mut" }), f.text(ox + 8, E.Y(u.c * 2) - 14, "y", { size: 12, cls: "mut", a: "start" })); E.fn(g, a - u.m, X, "plot", 900); E.nk(a, 0).nk(0, u.c); E.s.add(f.text(E.X(a) - 3, y0 - 13, sg(a), { size: 12, halo: true, a: "end" }), f.text(ox + 8, E.Y(u.c) + 11, f.n(u.c), { size: 12, halo: true, a: "start" })); return E.s; } }),
    // 5: seviyede istenen sayıda farklı tecrübe puanı bulunsun
    K({ b: ar(2, 8), p: ar(2, 4), c: ar(2, 12), D: "c * pow(b, p) * (b - 1)" }, "b", ["b + 1", "b - 1", "b * p", "b + p"], ["D <= 20000"],
      ["Bir oyunda tecrübe puanı x (pozitif tam sayı) olan oyuncunun seviyesi, log<sub>b</sub>(x / {c}) sayısının tam kısmıdır (b &gt; 1 tam sayı). Tasarımcı, {p}. seviyeye tam {D} farklı tecrübe puanının karşılık gelmesini istiyor (şekil). b kaç olmalıdır?", "In a game a player with experience points x (a positive integer) has as level the integer part of log<sub>b</sub>(x / {c}) (b &gt; 1 an integer). The designer wants exactly {D} different experience values to give level {p} (figure). What must b be?", "In einem Spiel ist die Stufe bei x Erfahrungspunkten (positive ganze Zahl) der ganzzahlige Anteil von log<sub>b</sub>(x / {c}) (b &gt; 1 ganzzahlig). Genau {D} verschiedene Punktestände sollen zur Stufe {p} gehören (Abbildung). Wie groß muss b sein?"],
      [["{p} ≤ log<sub>b</sub>(x / {c}) &lt; {=p+1} ⇔ {c} · b<sup>{p}</sup> ≤ x &lt; {c} · b<sup>{=p+1}</sup>", "{p} ≤ log<sub>b</sub>(x / {c}) &lt; {=p+1} ⇔ {c} · b<sup>{p}</sup> ≤ x &lt; {c} · b<sup>{=p+1}</sup>", "{p} ≤ log<sub>b</sub>(x / {c}) &lt; {=p+1} ⇔ {c} · b<sup>{p}</sup> ≤ x &lt; {c} · b<sup>{=p+1}</sup>"],
        "{c} · b<sup>{p}</sup> · (b − 1) = {D} ⇒ b<sup>{p}</sup> · (b − 1) = {=D/c}",
        ["b = {b} sağlar: {=pow(b,p)} · {=b-1} = {=D/c}", "b = {b} works: {=pow(b,p)} · {=b-1} = {=D/c}", "b = {b} passt: {=pow(b,p)} · {=b-1} = {=D/c}"]],
      { figure: (u, f) => { const s = f.svg(280, 92), x = [24, 104, 224, 262]; s.add(f.line(14, 46, 266, 46, "ln"), f.line(x[1], 46, x[2], 46, "ln thick")); [x[1], x[2]].forEach((a, i) => s.add(f.line(a, 38, a, 54, "ln"), f.text(a, 70, i ? f.n(u.c) + " · b" + ustu(u.p + 1) : f.n(u.c) + " · b" + ustu(u.p), { size: 12 }))); s.add(f.text((x[1] + x[2]) / 2, 20, dil(f, f.n(u.p) + ". seviye", "level " + u.p, "Stufe " + u.p), { size: 13 }), f.text(266, 30, "x", { size: 12, cls: "mut" })); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-log-tasarim-zor", "mat-logaritma", 11, 3, [
    // 1: iki noktadan ötelenmiş eğriyi kurup x eksenini kestiği yeri bulma
    K({ a: ar(1, 20), i: ar(2, 5), n: ar(1, 4), q: "i - n", P: "a + pow(2, i)", R: "a + pow(2, i + 1)" }, "a + pow(2, n)", ["P", "pow(2, n)", "a", "a + pow(2, n + 1)"], ["n < i"],
      ["Bir kaydırma çubuğunun ayar eğrisi y = log<sub>2</sub>(x − a) − n biçimindedir (a, n sabit). Eğrinin ({P}, {q}) ve ({R}, {=q+1}) noktalarından geçmesi isteniyor (şekil). Bu eğri x eksenini hangi apsiste keser?", "The setting curve of a slider has the form y = log<sub>2</sub>(x − a) − n (a, n constants). It should pass through ({P}, {q}) and ({R}, {=q+1}) (figure). At which x-value does this curve cross the x-axis?", "Die Einstellkurve eines Schiebereglers hat die Form y = log<sub>2</sub>(x − a) − n (a, n konstant). Sie soll durch ({P}, {q}) und ({R}, {=q+1}) gehen (Abbildung). An welcher Stelle x schneidet diese Kurve die x-Achse?"],
      [["İki noktanın ordinat farkı 1: log<sub>2</sub>({R} − a) − log<sub>2</sub>({P} − a) = 1 ⇒ {R} − a = 2 · ({P} − a)", "The y-values differ by 1: log<sub>2</sub>({R} − a) − log<sub>2</sub>({P} − a) = 1 ⇒ {R} − a = 2 · ({P} − a)", "Die y-Werte unterscheiden sich um 1: log<sub>2</sub>({R} − a) − log<sub>2</sub>({P} − a) = 1 ⇒ {R} − a = 2 · ({P} − a)"],
        "a = 2 · {P} − {R} = {a}",
        "n = log<sub>2</sub>({P} − {a}) − {q} = {i} − {q} = {n}",
        "log<sub>2</sub>(x − {a}) = {n} ⇒ x = {a} + {=pow(2,n)} = {y}"],
      { figure: (u, f) => { const g = (x) => lg(2, x - u.a) - u.n, X = u.R * 1.15, top = u.q + 2.5, E = cizim(f, [0, X], [-u.n - 1, top], [[g, "plot", u.a + 0.001, X]]); E.nk(u.P, u.q).nk(u.R, u.q + 1); E.s.add(f.text(E.X(u.P) + 6, E.Y(u.q) + 13, "(" + f.n(u.P) + ", " + f.n(u.q) + ")", { size: 12, a: "start", halo: true }), f.text(E.X(u.R), E.Y(u.q + 1) - 14, "(" + f.n(u.R) + ", " + f.n(u.q + 1) + ")", { size: 12, a: "end", halo: true })); return E.s; } }),
    // 2: iç içe logaritmada tanım kümesinden a'yı bulup istenen değeri veren girdi
    K({ t: ar(3, 30), b: ar(2, 5), s: ar(1, 2), m: "pow(b, pow(2, s))" }, "t - 1 + m", ["t - 1 + pow(b, s)", "m", "t - 1 + b * pow(2, s)", "t + b - 1 + pow(2, s)"], [],
      ["Bir ölçüm cihazı için f(x) = log<sub>2</sub>(log<sub>{b}</sub>(x − a)) biçiminde bir dönüşüm tasarlanıyor. Dönüşüm tam olarak x &gt; {t} için tanımlı olmalıdır (şekil). a buna göre seçildikten sonra cihazın {s} değerini gösterdiği x kaçtır?", "A conversion of the form f(x) = log<sub>2</sub>(log<sub>{b}</sub>(x − a)) is designed for a measuring device. It must be defined exactly for x &gt; {t} (figure). With a chosen accordingly, at which x does the device show the value {s}?", "Für ein Messgerät wird eine Umrechnung der Form f(x) = log<sub>2</sub>(log<sub>{b}</sub>(x − a)) entworfen. Sie soll genau für x &gt; {t} definiert sein (Abbildung). a wird passend gewählt. Bei welchem x zeigt das Gerät dann den Wert {s} an?"],
      [["Dıştaki logaritma için log<sub>{b}</sub>(x − a) &gt; 0 ⇒ x − a &gt; 1 ⇒ x &gt; a + 1", "The outer logarithm needs log<sub>{b}</sub>(x − a) &gt; 0 ⇒ x − a &gt; 1 ⇒ x &gt; a + 1", "Der äußere Logarithmus verlangt log<sub>{b}</sub>(x − a) &gt; 0 ⇒ x − a &gt; 1 ⇒ x &gt; a + 1"],
        "a + 1 = {t} ⇒ a = {=t-1}",
        "log<sub>2</sub>(log<sub>{b}</sub>(x − {=t-1})) = {s} ⇒ log<sub>{b}</sub>(x − {=t-1}) = {=pow(2,s)}",
        "x = {=t-1} + {b}<sup>{=pow(2,s)}</sup> = {y}"],
      { figure: (u, f) => { const m = Math.pow(u.b, Math.pow(2, u.s)), a = u.t - 1, U = a + m, X = U * 1.15, g = (x) => lg(2, lg(u.b, x - a)), E = cizim(f, [0, X], [-3, u.s + 2], [[g, "plot", u.t + 0.002, X]]); E.s.add(f.line(E.X(u.t), E.Y(-3), E.X(u.t), E.Y(u.s + 2), "dash"), f.line(E.X(0), E.Y(u.s), E.X(X), E.Y(u.s), "thin")); E.yt(u.s); E.s.add(f.text(E.X(u.t) + 6, E.Y(u.s + 2) + 6, "x = " + f.n(u.t), { size: 12, halo: true, a: "start" })); return E.s; } }),
    // 3: eğri altına istenen alanlı dikdörtgen sığdırma
    K({ b: ar(2, 7), k: ar(2, 4), n: ar(3, 8), Q: "pow(b, k)", p: "round(Q * n / 10)", S: "(Q - p) * k" }, "b", ["k", "b + 1", "b * k", "b * b"], ["Q <= 400", "p >= 2", "Q - p >= 2"],
      ["Bir tabelada y = log<sub>b</sub> x (b &gt; 1 tam sayı) eğrisiyle birlikte bir dikdörtgen çizilecek: iki köşesi x ekseninde A({p}, 0) ve B({Q}, 0), üçüncü köşesi eğri üzerindeki C noktası (apsisi {Q}). Alanın {S} birimkare olması isteniyor (şekil). b kaç olmalıdır?", "On a sign a rectangle is to be drawn together with the curve y = log<sub>b</sub> x (b &gt; 1 an integer): two vertices on the x-axis, A({p}, 0) and B({Q}, 0), and a third vertex C on the curve (x-value {Q}). Its area should be {S} square units (figure). What must b be?", "Auf einem Schild soll zur Kurve y = log<sub>b</sub> x (b &gt; 1 ganzzahlig) ein Rechteck gezeichnet werden: zwei Ecken auf der x-Achse, A({p}, 0) und B({Q}, 0), und eine dritte Ecke C auf der Kurve (x-Wert {Q}). Sein Flächeninhalt soll {S} Flächeneinheiten betragen (Abbildung). Wie groß muss b sein?"],
      [["|AB| = {Q} − {p} = {=Q-p}, |BC| = log<sub>b</sub> {Q}", "|AB| = {Q} − {p} = {=Q-p}, |BC| = log<sub>b</sub> {Q}", "|AB| = {Q} − {p} = {=Q-p}, |BC| = log<sub>b</sub> {Q}"],
        "{=Q-p} · log<sub>b</sub> {Q} = {S} ⇒ log<sub>b</sub> {Q} = {k}",
        "b<sup>{k}</sup> = {Q} = {b}<sup>{k}</sup> ⇒ b = {b}"],
      { figure: (u, f) => { const g = (x) => lg(u.b, x), X = u.Q * 1.2, E = eksen(f, { x: [0, X], y: [-0.6, u.k * 1.5], w: 300, h: 200, sol: 34 }).cerceve(); E.s.add(f.poly([[E.X(u.p), E.Y(0)], [E.X(u.Q), E.Y(0)], [E.X(u.Q), E.Y(u.k)], [E.X(u.p), E.Y(u.k)]], "liq")); E.fn(g, 0.5, X, "plot", 600); E.xt(u.p).xt(u.Q); E.s.add(f.text(E.X(u.p) - 5, E.Y(0) - 9, "A", { size: 13, cls: "b", a: "end", halo: true }), f.text(E.X(u.Q) + 9, E.Y(0) - 9, "B", { size: 13, cls: "b", halo: true }), f.text(E.X(u.Q) + 8, E.Y(u.k) + 12, "C", { size: 13, cls: "b", halo: true })); E.nk(u.Q, u.k); return E.s; } }),
    // 4: başlangıcı 0 olan puan eğrisinde hedefe kalan görev
    K({ m: ar(2, 9), t: ar(2, 5), e: ar(1, 3), k: ar(5, 40), T: "k * t", H: "k * (t + e)", N: "m * (pow(2, t) - 1)" }, "m * (pow(2, t + e) - pow(2, t))", ["m * (pow(2, t + e) - 1)", "N * e", "pow(2, t + e) - pow(2, t)", "m * (pow(2, e) - 1)"], [],
      ["Bir uygulamada x görev yapanın puanı P(x) = k · log<sub>2</sub>(x / {m} + 1) olacak (k sabit). Tasarımcı, {N} görevde puanın tam {T} olmasını istiyor (şekil). Bu k ile {H} puana ulaşmak için {N} görevden sonra kaç görev daha yapılmalıdır?", "In an app the score after x tasks is to be P(x) = k · log<sub>2</sub>(x / {m} + 1) (k constant). The designer wants exactly {T} points after {N} tasks (figure). With this k, how many more tasks after those {N} are needed to reach {H} points?", "In einer App soll die Punktzahl nach x Aufgaben P(x) = k · log<sub>2</sub>(x / {m} + 1) sein (k konstant). Nach {N} Aufgaben sollen es genau {T} Punkte sein (Abbildung). Wie viele Aufgaben sind mit diesem k nach diesen {N} noch nötig, um {H} Punkte zu erreichen?"],
      [["P({N}) = k · log<sub>2</sub> {=pow(2,t)} = {t}k = {T} ⇒ k = {k}", "P({N}) = k · log<sub>2</sub> {=pow(2,t)} = {t}k = {T} ⇒ k = {k}", "P({N}) = k · log<sub>2</sub> {=pow(2,t)} = {t}k = {T} ⇒ k = {k}"],
        "{k} · log<sub>2</sub>(x / {m} + 1) = {H} ⇒ x / {m} + 1 = 2<sup>{=t+e}</sup> = {=pow(2,t+e)}",
        "x = {m} · {=pow(2,t+e)-1} = {=m*(pow(2,t+e)-1)}",
        "{=m*(pow(2,t+e)-1)} − {N} = {y}"],
      { figure: (u, f) => { const g = (x) => u.k * lg(2, x / u.m + 1), X = u.N * 3, E = cizim(f, [0, X], [0, Math.max(g(X), u.H) * 1.15], [[g, "plot", 0, X]], { ax: "x", ay: "P", xs: [] }); E.s.add(f.line(E.X(0), E.Y(u.H), E.X(X), E.Y(u.H), "dash")); E.iz(u.N, u.T).nk(u.N, u.T).xt(u.N).yt(u.T).yt(u.H); return E.s; } }),
    // 5: logaritmanın tam kısmını istenen sayı yapan tabanları sayma
    K({ k: ar(2, 3), N: ar(100, 5000), lo: "floor(exp(ln(N) / (k + 1)) + 0.000001) + 1", hi: "floor(exp(ln(N) / k) + 0.000001)" }, "hi - lo + 1", ["y - 1", "y + 1", "hi", "hi + lo"], ["y >= 3", "y <= 20"],
      ["Bir sayaç, b tabanında {N} için log<sub>b</sub> {N} sayısının tam kısmını gösteriyor (b &gt; 1 tam sayı). Göstergede {k} okunmasını sağlayan kaç farklı b vardır? Şekilde log<sub>b</sub> {N} değerinin tabana göre değişimi verilmiştir.", "A counter shows the integer part of log<sub>b</sub> {N} (b &gt; 1 an integer). For how many different b does it read {k}? The figure shows how log<sub>b</sub> {N} changes with the base.", "Ein Zähler zeigt den ganzzahligen Anteil von log<sub>b</sub> {N} an (b &gt; 1 ganzzahlig). Für wie viele verschiedene b zeigt er {k} an? Die Abbildung zeigt, wie sich log<sub>b</sub> {N} mit der Basis ändert."],
      [["{k} ≤ log<sub>b</sub> {N} &lt; {=k+1} ⇔ b<sup>{k}</sup> ≤ {N} &lt; b<sup>{=k+1}</sup>", "{k} ≤ log<sub>b</sub> {N} &lt; {=k+1} ⇔ b<sup>{k}</sup> ≤ {N} &lt; b<sup>{=k+1}</sup>", "{k} ≤ log<sub>b</sub> {N} &lt; {=k+1} ⇔ b<sup>{k}</sup> ≤ {N} &lt; b<sup>{=k+1}</sup>"],
        "{hi}<sup>{k}</sup> = {=pow(hi,k)} ≤ {N} &lt; {=hi+1}<sup>{k}</sup> = {=pow(hi+1,k)}",
        "{=lo-1}<sup>{=k+1}</sup> = {=pow(lo-1,k+1)} ≤ {N} &lt; {lo}<sup>{=k+1}</sup> = {=pow(lo,k+1)}",
        ["b, {lo} ile {hi} arasında: {hi} − {lo} + 1 = {y}", "b runs from {lo} to {hi}: {hi} − {lo} + 1 = {y}", "b läuft von {lo} bis {hi}: {hi} − {lo} + 1 = {y}"]],
      { figure: (u, f) => { const X = u.hi * 1.6, g = (x) => lg(x, u.N), top = u.k + 4, E = cizim(f, [0, X], [0, top], [[g, "plot", 1.2, X]], { ax: "b", ay: " " }); [u.k, u.k + 1].forEach((t) => { E.s.add(f.line(E.X(0), E.Y(t), E.X(X), E.Y(t), "dash")); E.yt(t); }); return E.s; } }),
  ]);

  // ---------- 4) açık uçlu ----------

  yazili("yazili-mat-11-log-tasarim", "mat-logaritma", 11, 2, [
    // 1: tanım ve görüntü aralığı istenen dönüşüm
    { vars: { a: ar(1, 15), m: ar(1, 3), e: ar(2, 4), c: "a + pow(2, m)", d: "a + pow(2, m + e)" }, where: [],
      text: ["Bir ekran programında f(x) = log<sub>2</sub>(x − a) dönüşümü, [{c}, d] aralığındaki girişleri [{m}, {=m+e}] aralığına taşıyacak biçimde ayarlanacaktır (şekil).", "In a screen program the conversion f(x) = log<sub>2</sub>(x − a) is to be set so that it maps inputs in [{c}, d] to [{m}, {=m+e}] (figure).", "In einem Bildschirmprogramm soll die Umrechnung f(x) = log<sub>2</sub>(x − a) so eingestellt werden, dass sie Eingaben aus [{c}, d] auf [{m}, {=m+e}] abbildet (Abbildung)."],
      figure: (u, f) => { const s = f.svg(280, 100); [[22, "[" + f.n(u.c) + ", d]", "x"], [76, "[" + f.n(u.m) + ", " + f.n(u.m + u.e) + "]", "f(x)"]].forEach(([y, t, ad]) => s.add(f.line(60, y, 220, y, "ln thick"), f.dot(60, y, 4), f.dot(220, y, 4), f.text(140, y - 12, t, { size: 13 }), f.text(28, y, ad, { size: 13 }))); s.add(f.arrow(60, 30, 60, 66, "thin", 7), f.arrow(220, 30, 220, 66, "thin", 7)); return s; },
      parts: [M(S0, "a", 0, ["a kaç olmalıdır?", "What must a be?", "Wie groß muss a sein?"], uc3("f({c}) = {m} ⇒ {c} − a = 2<sup>{m}</sup> = {=pow(2,m)} ⇒ a = {a}")),
        M(S0, "d", 0, ["d kaç olur?", "What is d?", "Wie groß ist d?"], uc3("f(d) = {=m+e} ⇒ d − {a} = 2<sup>{=m+e}</sup> = {=pow(2,m+e)} ⇒ d = {d}")),
        M(S0, "a + pow(2, m + 1)", 0, ["f<sup>−1</sup>({=m+1}) kaçtır?", "What is f<sup>−1</sup>({=m+1})?", "Wie groß ist f<sup>−1</sup>({=m+1})?"], uc3("log<sub>2</sub>(x − {a}) = {=m+1} ⇒ x = {a} + {=pow(2,m+1)} = {=a+pow(2,m+1)}"))] },
    // 2: logaritmik zaman çizelgesi
    { vars: { k: v(4, 6, 8), d: ar(2, 5), j: ar(2, 3), h: ar(1, 2), L: "d * k" }, where: ["j != k / 2"],
      text: ["Bir müzede {L} m uzunluğunda bir zaman çizelgesi tasarlanıyor: n yıl önceki olayın işareti, sol uçtan d · log n metre uzağa konuyor (log: 10 tabanında). Sol uç 1 yıl, sağ uç 10<sup>{k}</sup> yıl öncesini gösteriyor (şekil).", "A museum designs a timeline {L} m long: the mark for an event n years ago is placed d · log n metres from the left end (log: base 10). The left end stands for 1 year ago, the right end for 10<sup>{k}</sup> years ago (figure).", "Ein Museum entwirft eine {L} m lange Zeitleiste: Die Marke für ein Ereignis vor n Jahren liegt d · log n Meter vom linken Ende entfernt (log: Basis 10). Das linke Ende steht für vor 1 Jahr, das rechte für vor 10<sup>{k}</sup> Jahren (Abbildung)."],
      figure: (u, f) => { const s = f.svg(290, 80); s.add(f.line(24, 36, 260, 36, "ln"), f.line(24, 28, 24, 44, "ln"), f.line(260, 28, 260, 44, "ln"), f.text(24, 60, "1", { size: 12 }), f.text(260, 60, "10" + ustu(u.k), { size: 12 }), f.text(142, 18, f.n(u.L) + " m", { size: 13 })); return s; },
      parts: [M(["m", "m", "m"], "d", 0, ["d kaç metre olmalıdır?", "What must d be, in metres?", "Wie viele Meter muss d betragen?"], uc3("d · log 10<sup>{k}</sup> = {k}d = {L} ⇒ d = {d} m")),
        M(["m", "m", "m"], "d * j", 0, ["10<sup>{j}</sup> yıl önceki olayın işareti sol uçtan kaç metre uzaktadır?", "How many metres from the left end is the mark of an event 10<sup>{j}</sup> years ago?", "Wie viele Meter vom linken Ende entfernt liegt die Marke eines Ereignisses vor 10<sup>{j}</sup> Jahren?"], uc3("{d} · log 10<sup>{j}</sup> = {d} · {j} = {=d*j} m")),
        M(S0, "pow(10, h)", 0, ["İşaretleri arasında {=d*h} m bulunan iki olaydan eskisi, yenisinin kaç katı yıl önce gerçekleşmiştir?", "The marks of two events are {=d*h} m apart. The older event happened how many times as many years ago as the newer one?", "Die Marken zweier Ereignisse liegen {=d*h} m auseinander. Das ältere liegt wie viele Male so viele Jahre zurück wie das jüngere?"], uc3("{d} · log n<sub>2</sub> − {d} · log n<sub>1</sub> = {=d*h} ⇒ log(n<sub>2</sub> / n<sub>1</sub>) = {h} ⇒ n<sub>2</sub> / n<sub>1</sub> = {=pow(10,h)}"))] },
    // 3: iki eğriden biri katsayısı ayarlanacak
    { vars: { b: v(2, 3, 5), n: ar(1, 3), s: ar(1, 3), e: ar(1, 3), m: "pow(b, n)", t: "pow(b, s)" }, where: [],
      text: ["f(x) = log<sub>{b}</sub> x eğrisinin yanına g(x) = log<sub>{b}</sub>(mx) (m &gt; 0) eğrisi çizilecektir. g eğrisinin ({t}, {=s+n}) noktasından geçmesi istenmektedir (şekil).", "Next to the curve f(x) = log<sub>{b}</sub> x the curve g(x) = log<sub>{b}</sub>(mx) (m &gt; 0) is to be drawn. The curve of g should pass through ({t}, {=s+n}) (figure).", "Neben die Kurve f(x) = log<sub>{b}</sub> x soll die Kurve g(x) = log<sub>{b}</sub>(mx) (m &gt; 0) gezeichnet werden. Der Graph von g soll durch ({t}, {=s+n}) gehen (Abbildung)."],
      figure: (u, f) => { const X = u.t * 2.2, g = (x) => lg(u.b, u.m * x), h = (x) => lg(u.b, x), E = cizim(f, [0, X], [0, g(X) * 1.2], [[h, "plot", 1, X], [g, "dash", 1 / u.m, X]]); E.nk(u.t, u.s + u.n).xt(u.t).yt(u.s + u.n); E.s.add(f.line(E.X(u.t), E.Y(0), E.X(u.t), E.Y(u.s + u.n), "thin")); anahtar(E, f, [["plot", "f"], ["dash", "g"]], 230, 140); return E.s; },
      parts: [M(S0, "m", 0, ["m kaç olmalıdır?", "What must m be?", "Wie groß muss m sein?"], uc3("log<sub>{b}</sub>(m · {t}) = {=s+n} ⇒ {t}m = {b}<sup>{=s+n}</sup> = {=pow(b,s+n)} ⇒ m = {m}")),
        M(S0, "n", 0, ["Aynı x değerinde g(x) − f(x) kaçtır?", "What is g(x) − f(x) at the same value of x?", "Wie groß ist g(x) − f(x) an derselben Stelle x?"], uc3("log<sub>{b}</sub>({m}x) − log<sub>{b}</sub> x = log<sub>{b}</sub> {m} = {n}")),
        M(S0, "pow(b, s + e)", 0, ["g(x) = {=s+n+e} eşitliğini sağlayan x kaçtır?", "Which x satisfies g(x) = {=s+n+e}?", "Welches x erfüllt g(x) = {=s+n+e}?"], uc3("{m}x = {b}<sup>{=s+n+e}</sup> = {=pow(b,s+n+e)} ⇒ x = {=pow(b,s+e)}"))] },
    // 4: kabul aralığını logaritmayla tanımlama
    { vars: { b: ar(2, 5), m: ar(1, 3), e: ar(1, 3), n: "m + e", A: "pow(b, m)", N: "pow(b, m + e) - pow(b, m) + 1" }, where: ["n <= 5"],
      text: ["Bir cihaz yalnız m ≤ log<sub>{b}</sub> x ≤ n koşulunu sağlayan x tam sayılarını kabul edecektir (m, n tam sayı). Kabul edilen en küçük sayı {A}, kabul edilen sayıların adedi {N} olmalıdır (şekil).", "A device is to accept only the integers x with m ≤ log<sub>{b}</sub> x ≤ n (m, n integers). The smallest accepted number must be {A}, and {N} numbers must be accepted (figure).", "Ein Gerät soll nur die ganzen Zahlen x mit m ≤ log<sub>{b}</sub> x ≤ n annehmen (m, n ganzzahlig). Die kleinste angenommene Zahl soll {A} sein, und es sollen {N} Zahlen angenommen werden (Abbildung)."],
      figure: (u, f) => { const s = f.svg(280, 80); s.add(f.line(16, 36, 264, 36, "thin"), f.line(76, 36, 210, 36, "ln thick"), f.dot(76, 36, 4), f.dot(210, 36, 4), f.text(76, 58, f.n(u.A), { size: 12 }), f.text(143, 16, f.n(u.N) + dil(f, " sayı", " numbers", " Zahlen"), { size: 13 }), f.text(270, 22, "x", { size: 12, cls: "mut" })); return s; },
      parts: [M(S0, "m", 0, ["m kaçtır?", "What is m?", "Wie groß ist m?"], uc3("log<sub>{b}</sub> x = m, x = {A} ⇒ {b}<sup>m</sup> = {A} ⇒ m = {m}")),
        M(S0, "n", 0, ["n kaçtır?", "What is n?", "Wie groß ist n?"], uc3("{b}<sup>n</sup> − {A} + 1 = {N} ⇒ {b}<sup>n</sup> = {=pow(b,n)} ⇒ n = {n}")),
        MK("n / 2", ["m ≤ log<sub>{b}</sub> x ≤ n koşulu, eş değeri olan c ≤ log<sub>{=b*b}</sub> x ≤ d biçiminde yazılırsa d kaç olur?", "If the condition m ≤ log<sub>{b}</sub> x ≤ n is rewritten in the equivalent form c ≤ log<sub>{=b*b}</sub> x ≤ d, what is d?", "Schreibt man die Bedingung m ≤ log<sub>{b}</sub> x ≤ n gleichwertig als c ≤ log<sub>{=b*b}</sub> x ≤ d, wie groß ist dann d?"], uc3("d = log<sub>{=b*b}</sub> {=pow(b,n)} = {n}/2{if:n % 2 == 0| = {=n/2}|}"))] },
    // 5: azalan logaritma eğrisi tasarımı
    { vars: { b: ar(2, 6), k: ar(2, 3), j: ar(1, 3), e: ar(2, 4) }, where: ["pow(b, j) <= 250", "pow(b, j) >= 4", "j != k"],
      text: ["Bir sönme göstergesi f(x) = log<sub>a</sub> x (a &gt; 0, a ≠ 1) biçiminde olacak ve grafiği ({=pow(b,k)}, −{k}) noktasından geçecektir (şekil).", "A fading indicator is to have the form f(x) = log<sub>a</sub> x (a &gt; 0, a ≠ 1), and its graph should pass through ({=pow(b,k)}, −{k}) (figure).", "Eine Abklinganzeige soll die Form f(x) = log<sub>a</sub> x (a &gt; 0, a ≠ 1) haben, und ihr Graph soll durch ({=pow(b,k)}, −{k}) gehen (Abbildung)."],
      figure: (u, f) => { const N = Math.pow(u.b, u.k), X = N * 1.2, g = (x) => -lg(u.b, x), E = cizim(f, [0, X], [-u.k - 1, 2], [[g, "plot", 0.01, X]]); E.iz(N, -u.k).nk(N, -u.k).yt(-u.k); E.s.add(f.text(E.X(N), E.Y(0) - 11, f.n(N), { size: 12 })); return E.s; },
      parts: [MK("1 / b", ["a kaçtır?", "What is a?", "Wie groß ist a?"], uc3("a<sup>−{k}</sup> = {=pow(b,k)} ⇒ a = 1/{b}")),
        M(S0, "pow(b, j)", 0, ["f(x) ≥ −{j} eşitsizliğini sağlayan kaç x tam sayısı vardır?", "How many integers x satisfy f(x) ≥ −{j}?", "Wie viele ganze Zahlen x erfüllen f(x) ≥ −{j}?"], uc3("log<sub>1/{b}</sub> x ≥ −{j} ⇒ 0 &lt; x ≤ {b}<sup>{j}</sup> = {=pow(b,j)}: x = 1, 2, 3, …, {=pow(b,j)}")),
        M(S0, "e", 0, ["f(x) − f({=pow(b,e)}x) farkı kaçtır?", "What is the difference f(x) − f({=pow(b,e)}x)?", "Wie groß ist die Differenz f(x) − f({=pow(b,e)}x)?"], uc3("f(x) − f({=pow(b,e)}x) = −f({=pow(b,e)}) = log<sub>{b}</sub> {=pow(b,e)} = {e}"))] },
  ]);
})();
