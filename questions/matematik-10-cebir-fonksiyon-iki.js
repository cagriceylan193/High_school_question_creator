// MATEMATİK · 10. sınıf: ikinci derece denklem (kolay), parabol yargıları ve ters fonksiyon (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-cebir-fonksiyon-iki.js tarama ve deneme yöntemiyle bulur.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "plot");
    const iz = (x, y) => s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.line(X(0), Y(y), X(x), Y(y), "dash"));
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri, iz };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (t1, truth1, t2, truth2, t3, truth3) => [{ text: t1, truth: truth1 }, { text: t2, truth: truth2 }, { text: t3, truth: truth3 }];
  const sec = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const ek = (e) => `{if:${e} < 0|− {=0-(${e})}|+ {=${e}}}`;
  const INC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const Ti = (tr, en, de) => T(tr + " " + INC[0], en + " " + INC[1], de + " " + INC[2]);

  // ---------- 1) İkinci derece denklem (kolay) ----------
  const DK = [
    // --- eşit kök: grafik teğet ---
    K({ n: { min: 3, max: 30 }, b: "2 * n", x: "n * n", d1: "n", d2: "2 * n", d3: "4 * n * n", d4: "2 * n * n" }, [],
      T("x² − {b}x + m = 0 denkleminin birbirine eşit iki gerçek kökü vardır; bu yüzden y = x² − {b}x + m parabolü x eksenine teğettir (şekil). m kaçtır?",
        "The equation x² − {b}x + m = 0 has two equal real roots, so the parabola y = x² − {b}x + m touches the x-axis (figure). What is m?",
        "Die Gleichung x² − {b}x + m = 0 hat zwei gleiche reelle Lösungen, die Parabel y = x² − {b}x + m berührt also die x-Achse (Abbildung). Wie groß ist m?"),
      L3(["Eşit kök için Δ = 0: {b}² − 4m = 0.", "m = {=b*b} / 4 = {x}."], ["Equal roots need Δ = 0: {b}² − 4m = 0.", "m = {=b*b} / 4 = {x}."], ["Gleiche Lösungen: Δ = 0, also {b}² − 4m = 0.", "m = {=b*b} / 4 = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 170), d = duzlem(f, s, -1.5, 9, -2, 18, { h: 120 });
        s.add(d.egri((x) => (x - 4) * (x - 4), 0, 8.2));
        nokta(f, s, d.P(4, 0));
        s.add(et(f, d.X(6.6), d.Y(13), "y = x² − " + v.b + "x + m", { a: "start" }));
        return s;
      } }),
    // --- cebir karolarıyla kareyi tamamlama ---
    K({ n: { min: 3, max: 6 }, k: { min: 1, max: 30 }, b: "2 * n", x: "n * n - k", d1: "n * n", d2: "n * n + k", d3: "4 * n * n - k", d4: "2 * n * n - k" }, ["k <= n * n - 2", "k != n"],
      T("Şekildeki cebir karoları x² + {b}x + {k} ifadesini göstermektedir: bir büyük kare, {b} dikdörtgen şerit ve {k} birim kare. Karoların tam bir kare oluşturması için kaç birim kare daha eklenmelidir?",
        "The algebra tiles in the figure show x² + {b}x + {k}: one large square, {b} strips and {k} unit squares. How many more unit squares are needed to complete a square?",
        "Die Algebraplättchen zeigen x² + {b}x + {k}: ein großes Quadrat, {b} Streifen und {k} Einerquadrate. Wie viele Einerquadrate fehlen noch zu einem vollständigen Quadrat?"),
      L3(["x² + {b}x + {=n*n} = (x + {n})² tam karedir.", "Gereken birim kare: {=n*n} − {k} = {x}."], ["x² + {b}x + {=n*n} = (x + {n})² is a perfect square.", "Missing unit squares: {=n*n} − {k} = {x}."], ["x² + {b}x + {=n*n} = (x + {n})² ist ein vollständiges Quadrat.", "Es fehlen {=n*n} − {k} = {x} Einerquadrate."]),
      { figure: (v, f) => {
        const u = 15, A = 72, n = v.n, x0 = (320 - A - n * u) / 2, y0 = 12, s = f.svg(320, A + n * u + 24);
        kutu(f, s, x0, y0, A, A, "liq"); s.add(f.text(x0 + A / 2, y0 + A / 2, "x²", { size: 14, cls: "b" }));
        for (let i = 0; i < n; i++) { kutu(f, s, x0 + A + i * u, y0, u, A, "liq2"); kutu(f, s, x0, y0 + A + i * u, A, u, "liq2"); }
        for (let i = 0; i < v.k; i++) kutu(f, s, x0 + A + (i % n) * u, y0 + A + Math.floor(i / n) * u, u, u, "liq3");
        return s;
      } }),
    // --- kare kenarı ---
    K({ a: { min: 2, max: 9 }, k: { min: 8, max: 20 }, N: "k * k", x: "k - a", d1: "k", d2: "k + a", d3: "N - a", d4: "N - a * a" }, ["x >= 2"],
      T("Kenarı (x + {a}) cm olan karenin alanı {N} cm²'dir (şekil). x kaçtır?",
        "A square with side (x + {a}) cm has area {N} cm² (figure). What is x?",
        "Ein Quadrat mit der Seite (x + {a}) cm hat den Flächeninhalt {N} cm² (Abbildung). Wie groß ist x?"),
      L3(["(x + {a})² = {N} ve kenar pozitiftir: x + {a} = {k}.", "x = {k} − {a} = {x}."], ["(x + {a})² = {N}, side positive: x + {a} = {k}.", "x = {k} − {a} = {x}."], ["(x + {a})² = {N}, Seite positiv: x + {a} = {k}.", "x = {k} − {a} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 170), W = 120, x0 = 100, y0 = 14, c = (W * (v.k - v.a)) / v.k;
        kutu(f, s, x0, y0, W, W, "liq");
        s.add(f.line(x0 + c, y0, x0 + c, y0 + W, "dash"), f.text(x0 + W / 2, y0 + W / 2, v.N + " cm²", { size: 13, cls: "b", halo: true }));
        s.add(f.dimH(x0, x0 + c, y0 + W + 14, "x", true), f.dimH(x0 + c, x0 + W, y0 + W + 14, String(v.a), true), f.dimV(x0 - 14, y0, y0 + W, "x + " + v.a, true));
        return s;
      } }),
    // --- iki işlem makinesi ---
    K({ r: { min: 5, max: 16 }, p: { min: 2, max: 11 }, q: "r * (r - p)", x: "r", d1: "r - p", d2: "p", d3: "q", d4: "2 * r - p" }, ["p <= r - 2", "r != 2 * p"],
      T("Şekildeki iki makineye aynı pozitif x sayısı giriyor. Birinci makine sayının karesini, ikinci makine sayının {p} katının {q} fazlasını veriyor. İki makineden de aynı sayı çıktığına göre x kaçtır?",
        "The same positive number x enters both machines in the figure. The first outputs its square, the second outputs {p} times the number plus {q}. Both outputs are equal. What is x?",
        "Dieselbe positive Zahl x geht in beide Maschinen. Die erste gibt ihr Quadrat aus, die zweite das {p}-Fache der Zahl plus {q}. Beide Ergebnisse sind gleich. Wie groß ist x?"),
      L3(["x² = {p}x + {q}, yani x² − {p}x − {q} = 0.", "(x − {r})(x + {=r-p}) = 0; pozitif kök x = {x}."], ["x² = {p}x + {q}, i.e. x² − {p}x − {q} = 0.", "(x − {r})(x + {=r-p}) = 0; the positive root is x = {x}."], ["x² = {p}x + {q}, also x² − {p}x − {q} = 0.", "(x − {r})(x + {=r-p}) = 0; die positive Lösung ist x = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 132);
        s.add(f.text(26, 66, "x", { size: 15, cls: "b" }), f.arrow(38, 60, 82, 34, "ln", 7), f.arrow(38, 72, 82, 100, "ln", 7));
        [[16, "x²"], [82, (v.p === 1 ? "" : v.p) + "x + " + v.q]].forEach(([y, t]) => { kutu(f, s, 86, y, 120, 34, "liq"); s.add(f.text(146, y + 17, t, { size: 13, cls: "b" })); });
        s.add(f.arrow(208, 34, 252, 60, "ln", 7), f.arrow(208, 100, 252, 72, "ln", 7), f.text(284, 66, L(f, "eşit", "equal", "gleich"), { size: 12 }));
        return s;
      } }),
    // --- ardışık sayılar ---
    K({ n: { min: 6, max: 38 }, N: "n * (n + 1)", x: "n", d1: "n + 1", d2: "n - 1", d3: "2 * n + 1", d4: "N / 2" }, [],
      T("Üzerinde ardışık iki pozitif tam sayı yazan iki karttaki sayıların çarpımı {N} ediyor (şekil). Küçük sayı kaçtır?",
        "Two cards show consecutive positive integers whose product is {N} (figure). What is the smaller number?",
        "Zwei Karten zeigen aufeinanderfolgende positive ganze Zahlen mit dem Produkt {N} (Abbildung). Wie groß ist die kleinere Zahl?"),
      L3(["x(x + 1) = {N}, yani x² + x − {N} = 0.", "(x − {n})(x + {=n+1}) = 0; x = {x}."], ["x(x + 1) = {N}, i.e. x² + x − {N} = 0.", "(x − {n})(x + {=n+1}) = 0; x = {x}."], ["x(x + 1) = {N}, also x² + x − {N} = 0.", "(x − {n})(x + {=n+1}) = 0; x = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 100);
        [[56, "x"], [142, "x + 1"]].forEach(([x, t]) => { kutu(f, s, x, 14, 56, 70, "liq2"); s.add(f.text(x + 28, 49, t, { size: 14, cls: "b" })); });
        s.add(f.text(127, 49, "·", { size: 18, cls: "b" }), f.text(226, 49, "= " + v.N, { size: 15, cls: "b", a: "start" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-ikinci-derece-kolay", topic: "mat-cebir", level: 1, ...DK[0], scenarios: [{}, ...DK.slice(1)] });

  // ---------- 2) Parabol yargıları ----------
  const PY = [
    // --- yatay doğru ile kesişim ---
    {
      vars: { p: { min: -4, max: 2 }, g: { values: [2, 3, 4] }, k: { min: 1, max: 3 }, e: { min: 3, max: 9 }, t: { min: 1, max: 5 }, ...FL, q: "p + 2 * g", h: "p + g", c: "k + e" },
      where: ["p != 0", "q != 0", "c != 0"],
      text: Ti("Şekilde, kolları yukarı doğru olan y = f(x) parabolü ile y = {c} doğrusu verilmiştir. Doğru ile parabol, apsisleri {p} ve {q} olan noktalarda kesişiyor; parabolün tepe noktasının ordinatı {k} sayısıdır.",
        "The figure shows the upward parabola y = f(x) and the line y = {c}. They meet at x = {p} and x = {q}; the vertex has y-coordinate {k}.",
        "Die Abbildung zeigt die nach oben geöffnete Parabel y = f(x) und die Gerade y = {c}. Sie schneiden sich bei x = {p} und x = {q}; der Scheitel hat die y-Koordinate {k}."),
      statements: Y3(
        T(`Parabolün simetri ekseni x = ${sec("s1", "{h}", "{=h+1}")} doğrusudur.`, `The axis of symmetry is x = ${sec("s1", "{h}", "{=h+1}")}.`, `Die Symmetrieachse ist x = ${sec("s1", "{h}", "{=h+1}")}.`), "s1 == 1",
        T(`f(x) &lt; {c} eşitsizliğini sağlayan ${sec("s2", "{=2*g-1}", "{=2*g+1}")} tam sayı vardır.`, `Exactly ${sec("s2", "{=2*g-1}", "{=2*g+1}")} integers satisfy f(x) &lt; {c}.`, `Genau ${sec("s2", "{=2*g-1}", "{=2*g+1}")} ganze Zahlen erfüllen f(x) &lt; {c}.`), "s2 == 1",
        T(`f({=h-t}) = f({=h+t+1-s3}) olur.`, `f({=h-t}) = f({=h+t+1-s3}) holds.`, `Es gilt f({=h-t}) = f({=h+t+1-s3}).`), "s3 == 1"),
      steps: L3(["Aynı yükseklikteki noktalar eksene göre simetriktir: x = ({p} + {q}) / 2 = {h}.", "f(x) &lt; {c} ⇔ {p} &lt; x &lt; {q}; bu aralıkta {=2*g-1} tam sayı vardır.", "Eksenden eşit uzaklıktaki apsislerde değerler eşittir: f({=h-t}) = f({=h+t})."],
        ["Points at equal height are symmetric: x = ({p} + {q}) / 2 = {h}.", "f(x) &lt; {c} ⇔ {p} &lt; x &lt; {q}, which holds {=2*g-1} integers.", "Equal distances from the axis give equal values: f({=h-t}) = f({=h+t})."],
        ["Punkte gleicher Höhe liegen symmetrisch: x = ({p} + {q}) / 2 = {h}.", "f(x) &lt; {c} ⇔ {p} &lt; x &lt; {q}, darin liegen {=2*g-1} ganze Zahlen.", "Gleicher Abstand zur Achse ergibt gleiche Werte: f({=h-t}) = f({=h+t})."]),
      figure: (v, f) => {
        const s = f.svg(320, 214), a = (v.c - v.k) / (v.g * v.g), fn = (x) => a * (x - v.h) * (x - v.h) + v.k;
        const lo = Math.min(0, v.p - 1.5), hi = Math.max(0, v.q + 1.5), top = v.c + 0.6 * (v.c - v.k);
        const d = duzlem(f, s, lo, hi, Math.min(0, v.k) - 1.5, Math.max(0, top), { h: 160, w: 220, x0: 48 });
        const u = v.g * Math.sqrt(1.5);
        s.add(d.egri(fn, v.h - u, v.h + u), f.line(d.X(lo), d.Y(v.c), d.X(hi), d.Y(v.c), "ln"), f.line(d.X(v.h), d.Y(v.k), d.X(0), d.Y(v.k), "dash"));
        [v.p, v.q].forEach((x) => { nokta(f, s, d.P(x, v.c)); s.add(f.line(d.X(x), d.Y(v.c), d.X(x), d.Y(0), "dash"), et(f, d.X(x), d.Y(0) + (v.c < 0 ? -9 : 12), eksi(x))); });
        nokta(f, s, d.P(v.h, v.k));
        s.add(et(f, 286, d.Y(v.c) - 9, "y = " + eksi(v.c), { a: "start" }));
        if (v.k !== 0) s.add(et(f, d.X(0) + (v.h > 0 ? -6 : 6), d.Y(v.k), eksi(v.k), { a: v.h > 0 ? "end" : "start" }));
        return s;
      },
    },
    // --- tepe noktası ve y eksenini kesen nokta ---
    {
      vars: { h: { min: 2, max: 6 }, a: { values: [1, 2] }, c: { min: 1, max: 6 }, t: { min: 1, max: 6 }, ...FL, k: "c + a * h * h" },
      where: ["k <= 50"],
      text: Ti("Şekilde tepe noktası T({h}, {k}) olan y = f(x) parabolü verilmiştir. Parabol y eksenini (0, {c}) noktasında kesiyor.",
        "The figure shows the parabola y = f(x) with vertex T({h}, {k}). It meets the y-axis at (0, {c}).",
        "Die Abbildung zeigt die Parabel y = f(x) mit dem Scheitel T({h}, {k}). Sie schneidet die y-Achse in (0, {c})."),
      statements: Y3(
        T(`f({=2*h}) = ${sec("s1", "{c}", "{k}")} olur.`, `f({=2*h}) = ${sec("s1", "{c}", "{k}")} holds.`, `Es gilt f({=2*h}) = ${sec("s1", "{c}", "{k}")}.`), "s1 == 1",
        T(`f fonksiyonu x &lt; {h} için ${sec("s2", "artandır", "azalandır")}.`, `For x &lt; {h} the function f is ${sec("s2", "increasing", "decreasing")}.`, `Für x &lt; {h} ist f ${sec("s2", "steigend", "fallend")}.`), "s2 == 1",
        T(`f(x) = {=k+t*(1-2*s3)} denkleminin iki farklı gerçek kökü vardır.`, `f(x) = {=k+t*(1-2*s3)} has two distinct real roots.`, `f(x) = {=k+t*(1-2*s3)} hat zwei verschiedene reelle Lösungen.`), "s3 == 1"),
      steps: L3(["x = {h} simetri eksenidir; 0 ile {=2*h} eksene eşit uzaklıktadır: f({=2*h}) = {c}.", "Tepe en yüksek nokta olduğundan kollar aşağıdadır: eksenin solunda f artandır.", "Kökler için değer {k} sayısından küçük olmalıdır."],
        ["x = {h} is the axis; 0 and {=2*h} are equally far from it: f({=2*h}) = {c}.", "The vertex is the highest point, so f increases left of the axis.", "Two roots need a value below {k}."],
        ["x = {h} ist die Achse; 0 und {=2*h} sind gleich weit entfernt: f({=2*h}) = {c}.", "Der Scheitel ist der höchste Punkt, links der Achse steigt f.", "Zwei Lösungen gibt es nur für Werte unter {k}."]),
      figure: (v, f) => {
        const s = f.svg(320, 214), fn = (x) => v.k - v.a * (x - v.h) * (x - v.h), u = Math.sqrt((v.k + v.k * 0.25) / v.a);
        const d = duzlem(f, s, Math.min(-1, v.h - u), v.h + u + 0.3, -v.k * 0.3, v.k * 1.15, { h: 165 });
        s.add(d.egri(fn, v.h - u, v.h + u), f.line(d.X(v.h), d.Y(v.k), d.X(v.h), d.Y(0), "dash"));
        nokta(f, s, d.P(v.h, v.k)); nokta(f, s, d.P(0, v.c));
        s.add(et(f, d.X(v.h), d.Y(v.k) - 10, "T(" + v.h + ", " + v.k + ")"), et(f, d.X(0) - 7, d.Y(v.c), String(v.c), { a: "end" }), et(f, d.X(v.h), d.Y(0) + 12, String(v.h)));
        return s;
      },
    },
    // --- tünel kemeri ---
    {
      vars: { w: { values: [3, 4, 5] }, d: { min: 1, max: 2 }, r: { min: 1, max: 2 }, b: { values: [2, 4] }, Hk: { min: 3, max: 22 }, ...FL, H: "w * w", yb: "w * w - b * b / 4" },
      where: ["Hk != yb", "abs(Hk - yb) <= 4", "b < 2 * w", "r < w"],
      text: Ti("Parabol biçimli bir tünel kemerinin yerdeki açıklığı {=2*w} m, en yüksek noktasının yerden yüksekliği {H} m'dir (şekil). Araçlar tünelin tam ortasından geçirilmektedir.",
        "A parabolic tunnel arch is {=2*w} m wide at ground level and {H} m high at its top (figure). Vehicles drive exactly through the middle.",
        "Ein parabelförmiger Tunnelbogen ist am Boden {=2*w} m breit und oben {H} m hoch (Abbildung). Fahrzeuge fahren genau in der Mitte."),
      statements: Y3(
        T(`Kemerin bir ayağından yatayda {d} m uzaklıkta kemerin yüksekliği ${sec("s1", "{=d*(2*w-d)}", "{=d*(2*w-d)+d*d}")} m'dir.`, `At a horizontal distance of {d} m from one foot the arch is ${sec("s1", "{=d*(2*w-d)}", "{=d*(2*w-d)+d*d}")} m high.`, `${sec("s1", "{=d*(2*w-d)}", "{=d*(2*w-d)+d*d}")} m hoch ist der Bogen {d} m waagerecht von einem Fußpunkt.`), "s1 == 1",
        T(`Genişliği {b} m, yüksekliği {Hk} m olan dikdörtgen kesitli bir araç tünelden kemere değmeden ${sec("s2", "geçebilir", "geçemez")}.`, `A vehicle with a rectangular cross-section {b} m wide and {Hk} m high ${sec("s2", "can", "cannot")} pass without touching the arch.`, `Ein Fahrzeug mit rechteckigem Querschnitt, {b} m breit und {Hk} m hoch, ${sec("s2", "passt", "passt nicht")} berührungsfrei hindurch.`), "(s2 == 1 && Hk < yb) || (s2 == 0 && Hk > yb)",
        T(`Kemerin yerden yüksekliği {=w*w-r*r} m olan iki noktası arasındaki yatay uzaklık ${sec("s3", "{=2*r}", "{r}")} m'dir.`, `The two points of the arch at height {=w*w-r*r} m are ${sec("s3", "{=2*r}", "{r}")} m apart horizontally.`, `Die beiden Bogenpunkte in {=w*w-r*r} m Höhe liegen waagerecht ${sec("s3", "{=2*r}", "{r}")} m auseinander.`), "s3 == 1"),
      steps: L3(["Orta noktayı başlangıç alırsak y = {H} − x².", "Ayaktan {d} m içeride x = {=w-d}: y = {=d*(2*w-d)}. Aracın köşesinde x = {=b/2}: y = {yb}.", "y = {=w*w-r*r} için x = ±{r}; uzaklık {=2*r} m."],
        ["With the origin in the middle, y = {H} − x².", "{d} m in from a foot, x = {=w-d}: y = {=d*(2*w-d)}. At the vehicle corner x = {=b/2}: y = {yb}.", "y = {=w*w-r*r} gives x = ±{r}; distance {=2*r} m."],
        ["Mit dem Ursprung in der Mitte gilt y = {H} − x².", "{d} m vom Fuß, x = {=w-d}: y = {=d*(2*w-d)}. An der Fahrzeugecke x = {=b/2}: y = {yb}.", "y = {=w*w-r*r} liefert x = ±{r}; Abstand {=2*r} m."]),
      figure: (v, f) => {
        const k = Math.min(220 / (2 * v.w), 150 / v.H), W = 2 * v.w * k, H = v.H * k, s = f.svg(320, H + 56), x0 = (320 - W) / 2, y0 = 18 + H;
        const P = Array.from({ length: 61 }, (_, i) => { const x = -v.w + (2 * v.w * i) / 60; return [160 + x * k, y0 - (v.H - x * x) * k]; });
        s.add(f.poly(P, "liq3"), f.polyline(P, "plot"), f.ground(x0 - 24, x0 + W + 24, y0), f.line(160, y0 - H, 160, y0, "dash"));
        s.add(f.dimH(x0, x0 + W, y0 + 20, 2 * v.w + " m", true), et(f, 166, y0 - H / 2, v.H + " m", { a: "start" }));
        return s;
      },
    },
    // --- dalış yapan kuş ---
    {
      vars: { r1: { min: 1, max: 4 }, n: { values: [1, 2, 3] }, m: { values: [1, 2] }, ...FL, r2: "r1 + 2 * n", c: "m * r1 * r2" },
      where: ["(r1 + r2) / 2 != r2 - r1", "c <= 48"],
      text: Ti("Bir deniz kuşunun su yüzeyine göre yüksekliği (metre), t saniye için y = f(t) parabolüyle modellenmiştir (şekil). Kuş {c} m yüksekten dalışa geçmiş, t = {r1} anında suya girmiş ve t = {r2} anında sudan çıkmıştır.",
        "The height of a seabird above the water (metres) after t seconds is modelled by the parabola y = f(t) (figure). It starts its dive from {c} m, enters the water at t = {r1} and leaves it at t = {r2}.",
        "Die Höhe eines Seevogels über dem Wasser (in Metern) nach t Sekunden wird durch die Parabel y = f(t) beschrieben (Abbildung). Er beginnt den Sturzflug in {c} m Höhe, taucht bei t = {r1} ein und bei t = {r2} wieder auf."),
      statements: Y3(
        T(`Kuş su altında ${sec("s1", "{=2*n}", "{r2}")} saniye kalmıştır.`, `The bird stays under water for ${sec("s1", "{=2*n}", "{r2}")} seconds.`, `Der Vogel bleibt ${sec("s1", "{=2*n}", "{r2}")} Sekunden unter Wasser.`), "s1 == 1",
        T(`Kuş en derin noktaya t = ${sec("s2", "{=r1+n}", "{=2*n}")} anında ulaşır.`, `The bird reaches its deepest point at t = ${sec("s2", "{=r1+n}", "{=2*n}")}.`, `Den tiefsten Punkt erreicht der Vogel bei t = ${sec("s2", "{=r1+n}", "{=2*n}")}.`), "s2 == 1",
        T(`Kuşun ulaştığı en büyük derinlik ${sec("s3", "{=m*n*n}", "{=m*n*n+m}")} metredir.`, `The greatest depth reached is ${sec("s3", "{=m*n*n}", "{=m*n*n+m}")} metres.`, `Die größte Tauchtiefe beträgt ${sec("s3", "{=m*n*n}", "{=m*n*n+m}")} Meter.`), "s3 == 1"),
      steps: L3(["f(t) = a(t − {r1})(t − {r2}) ve f(0) = {c} olduğundan a = {m}.", "Su altında {r2} − {r1} = {=2*n} s kalır; en derin an t = ({r1} + {r2}) / 2 = {=r1+n}.", "f({=r1+n}) = −{=m*n*n}; en büyük derinlik {=m*n*n} m."],
        ["f(t) = a(t − {r1})(t − {r2}) and f(0) = {c}, so a = {m}.", "Under water for {r2} − {r1} = {=2*n} s; deepest at t = ({r1} + {r2}) / 2 = {=r1+n}.", "f({=r1+n}) = −{=m*n*n}; greatest depth {=m*n*n} m."],
        ["f(t) = a(t − {r1})(t − {r2}) und f(0) = {c}, also a = {m}.", "Unter Wasser {r2} − {r1} = {=2*n} s; am tiefsten bei t = ({r1} + {r2}) / 2 = {=r1+n}.", "f({=r1+n}) = −{=m*n*n}; größte Tiefe {=m*n*n} m."]),
      figure: (v, f) => {
        const s = f.svg(320, 214), fn = (t) => v.m * (t - v.r1) * (t - v.r2), deep = v.m * v.n * v.n, lo = -Math.max(deep * 1.4, v.c * 0.25);
        const d = duzlem(f, s, -0.3, v.r2 + 0.9, lo, v.c * 1.1, { h: 165, xad: "t", yad: "y (m)", x0: 52 });
        let son = v.r2 + 0.5; while (fn(son) > v.c * 0.8) son -= 0.05;
        s.add(d.egri(fn, 0, son));
        [v.r1, v.r2].forEach((t, i) => { nokta(f, s, d.P(t, 0)); s.add(et(f, d.X(t) + (i ? 4 : -4), d.Y(0) + 12, String(t), { a: i ? "start" : "end" })); });
        nokta(f, s, d.P(0, v.c)); s.add(et(f, d.X(0) - 7, d.Y(v.c), String(v.c), { a: "end" }));
        return s;
      },
    },
    // --- ötelenmiş parabol ---
    {
      vars: { h: { min: 1, max: 3 }, k: { min: 1, max: 4 }, u: { values: [2, 3, 4] }, j: { min: 1, max: 4 }, ...FL, v: "u * (2 * j - u)" },
      where: ["v != 0", "k + v != 0", "k + v >= -5", "k + v <= 14", "v != u"],
      text: Ti("Şekilde tepe noktası A({h}, {k}) olan y = f(x) = (x − {h})² + {k} parabolü ve bu parabolün ötelenmesiyle elde edilen, tepe noktası B({=h+u}, {=k+v}) olan y = g(x) parabolü verilmiştir.",
        "The figure shows y = f(x) = (x − {h})² + {k} with vertex A({h}, {k}) and a translated copy y = g(x) with vertex B({=h+u}, {=k+v}).",
        "Die Abbildung zeigt y = f(x) = (x − {h})² + {k} mit dem Scheitel A({h}, {k}) und eine verschobene Parabel y = g(x) mit dem Scheitel B({=h+u}, {=k+v})."),
      statements: Y3(
        T(`g(x) = f(x ${sec("s1", "−", "+")} {u}) ${ek("v")} olur.`, `g(x) = f(x ${sec("s1", "−", "+")} {u}) ${ek("v")} holds.`, `Es gilt g(x) = f(x ${sec("s1", "−", "+")} {u}) ${ek("v")}.`), "s1 == 1",
        T(`g fonksiyonunun en küçük değeri ${sec("s2", "{=k+v}", "{k}")} olur.`, `The minimum value of g is ${sec("s2", "{=k+v}", "{k}")}.`, `Der kleinste Wert von g ist ${sec("s2", "{=k+v}", "{k}")}.`), "s2 == 1",
        T(`f(x) = g(x) denkleminin çözümü x = {=h+j+1-s3} olur.`, `The solution of f(x) = g(x) is x = {=h+j+1-s3}.`, `Die Lösung von f(x) = g(x) ist x = {=h+j+1-s3}.`), "s3 == 1"),
      steps: L3(["Tepe {u} birim sağa ve düşeyde {v} birim kaymıştır: g(x) = f(x − {u}) {if:v < 0|− {=0-v}|+ {v}}.", "g en küçük değerini tepesinde alır: {=k+v}.", "(x − {h})² + {k} = (x − {=h+u})² " + ek("k+v") + " eşitliği x = {=h+j} verir."],
        ["The vertex moves {u} right and {v} vertically: g(x) = f(x − {u}) {if:v < 0|− {=0-v}|+ {v}}.", "g takes its minimum at the vertex: {=k+v}.", "(x − {h})² + {k} = (x − {=h+u})² " + ek("k+v") + " gives x = {=h+j}."],
        ["Der Scheitel wandert {u} nach rechts und {v} senkrecht: g(x) = f(x − {u}) {if:v < 0|− {=0-v}|+ {v}}.", "g ist am Scheitel am kleinsten: {=k+v}.", "(x − {h})² + {k} = (x − {=h+u})² " + ek("k+v") + " ergibt x = {=h+j}."]),
      figure: (v, f) => {
        const s = f.svg(320, 214), bk = v.k + v.v, top = Math.max(v.k, bk) + 6;
        const d = duzlem(f, s, -2, v.h + v.u + 3.2, Math.min(0, bk) - 2, top + 1, { h: 165 });
        const uc = (h, k) => Math.sqrt(top - k); // eğrinin kutu içinde kalan yarı genişliği
        s.add(d.egri((x) => (x - v.h) * (x - v.h) + v.k, Math.max(-2, v.h - uc(v.h, v.k)), Math.min(v.h + v.u + 3.2, v.h + uc(v.h, v.k)), "ln thick"), d.egri((x) => (x - v.h - v.u) * (x - v.h - v.u) + bk, Math.max(-2, v.h + v.u - uc(0, bk)), Math.min(v.h + v.u + 3.2, v.h + v.u + uc(0, bk))));
        nokta(f, s, d.P(v.h, v.k)); nokta(f, s, d.P(v.h + v.u, bk));
        s.add(et(f, d.X(v.h), d.Y(v.k) + 12, "A"), et(f, d.X(v.h + v.u), d.Y(bk) - 11, "B"), et(f, 292, 14, "A: f,  B: g", { a: "end" }));
        return s;
      },
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-parabol-yargi-iki", topic: "mat-fonksiyon", level: 2, type: "statements", ...PY[0], scenarios: [{}, ...PY.slice(1)] });

  // ---------- 3) Ters fonksiyon (zor) ----------
  const TF = [
    // --- grafikten iki kez ters ---
    K({ b: { min: 1, max: 3 }, a: { min: 2, max: 5 }, c: { min: 4, max: 9 }, B: { min: 7, max: 13 }, x: "a", d1: "c", d2: "a + c", d3: "B - c", d4: "c - a" }, ["c >= a + 2", "B >= c + 2", "b < c"],
      T("Şekilde artan f fonksiyonunun doğru parçalarından oluşan grafiği verilmiştir. (f ∘ f)(x) = {B} eşitliğini sağlayan x değeri kaçtır?",
        "The figure shows the graph of an increasing function f made of line segments. For which x is (f ∘ f)(x) = {B}?",
        "Die Abbildung zeigt den aus Strecken bestehenden Graphen einer steigenden Funktion f. Für welches x gilt (f ∘ f)(x) = {B}?"),
      L3(["f(f(x)) = {B} ise grafikten f(x) = f⁻¹({B}) = {c}.", "f(x) = {c} için x = f⁻¹({c}) = {x}."], ["f(f(x)) = {B}: from the graph f(x) = f⁻¹({B}) = {c}.", "f(x) = {c} gives x = f⁻¹({c}) = {x}."], ["f(f(x)) = {B}: aus dem Graphen f(x) = f⁻¹({B}) = {c}.", "f(x) = {c} ergibt x = f⁻¹({c}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 222), d = duzlem(f, s, 0, v.c + 1, 0, v.B + 1, { h: 175 });
        const P = [[0, v.b], [v.a, v.c], [v.c, v.B]];
        d.iz(v.a, v.c); d.iz(v.c, v.B);
        s.add(f.polyline(P.map((p) => d.P(...p)), "plot"));
        P.forEach((p) => nokta(f, s, d.P(...p)));
        [v.a, v.c].forEach((x) => s.add(et(f, d.X(x), d.Y(0) + 12, String(x))));
        [v.b, v.c, v.B].forEach((y) => s.add(et(f, d.X(0) - 7, d.Y(y), String(y), { a: "end" })));
        return s;
      } }),
    // --- iki aşamalı şifre ---
    K({ a: { min: 2, max: 5 }, b: { min: 1, max: 9 }, c: { min: 2, max: 4 }, e: { min: 1, max: 9 }, m: { min: 2, max: 14 }, n: { min: 15, max: 29 }, M: "c * (a * m + b) - e", N: "c * (a * n + b) - e", x: "m + n", d1: "a * (m + n) + 2 * b", d2: "m + a * n + b", d3: "n - m", d4: "a * (m + n)" }, ["M > 0"],
      T("Bir şifreleme programı, harfin alfabedeki sıra numarası olan n sayısını önce f(n) = {a}n + {b} kuralıyla, sonra çıkan sayıyı g(m) = {c}m − {e} kuralıyla dönüştürüyor. İki harfin şifreli sayıları {M} ve {N} olarak okunuyor. Bu harflerin sıra numaralarının toplamı kaçtır?",
        "A cipher program turns a letter's alphabet position n first with f(n) = {a}n + {b} and then the result with g(m) = {c}m − {e}. Two letters are encrypted as {M} and {N}. What is the sum of their positions?",
        "Ein Verschlüsselungsprogramm wandelt die Alphabetposition n eines Buchstabens erst mit f(n) = {a}n + {b} und dann das Ergebnis mit g(m) = {c}m − {e} um. Zwei Buchstaben werden zu {M} und {N}. Wie groß ist die Summe ihrer Positionen?"),
      L3(["Önce g geri alınır: m = (şifre + {e}) / {c}, sonuçlar {=a*m+b} ve {=a*n+b}.", "Sonra f geri alınır: n = (m − {b}) / {a}, sıra numaraları {m} ve {n}.", "Toplam {x}."], ["Undo g first: m = (code + {e}) / {c}, giving {=a*m+b} and {=a*n+b}.", "Then undo f: n = (m − {b}) / {a}, positions {m} and {n}.", "Sum {x}."], ["Zuerst g umkehren: m = (Code + {e}) / {c}, also {=a*m+b} und {=a*n+b}.", "Dann f umkehren: n = (m − {b}) / {a}, Positionen {m} und {n}.", "Summe {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 108);
        s.add(f.text(20, 34, "n", { size: 14, cls: "b" }), f.arrow(30, 34, 50, 34, "ln", 7));
        [[52, "f(n) = " + v.a + "n + " + v.b], [184, "g(m) = " + v.c + "m − " + v.e]].forEach(([x, t]) => { kutu(f, s, x, 16, 112, 36, "liq"); s.add(f.text(x + 56, 34, t, { size: 11, cls: "b" })); });
        s.add(f.arrow(166, 34, 182, 34, "ln", 7), f.arrow(298, 34, 314, 34, "ln", 7), f.text(160, 86, L(f, "şifreler", "codes", "Codes") + ": " + v.M + ", " + v.N, { size: 12, cls: "b" }));
        return s;
      } }),
    // --- jeton ve puan zinciri ---
    K({ k: { values: [20, 30, 40, 50] }, r: { values: [8, 10, 12, 15] }, g: { min: 2, max: 6 }, p: { values: [20, 25, 40, 50] }, j: { min: 8, max: 20 }, P: "p * (j - g)", x: "r * j + k", d1: "r * (j - g) + k", d2: "r * j", d3: "j", d4: "r * (j - 2 * g) + k" }, ["j - 2 * g > 0"],
      T("Bir oyun salonunda {k} TL kart ücreti alındıktan sonra kalan paranın her {r} TL'si için 1 jeton veriliyor. Jetonlardan {g} tanesi giriş için ayrılıyor, kalan her jetonla {p} puan kazanılıyor. Bütün jetonlarını kullanan Ece {P} puan topladığına göre salona kaç TL ödemiştir?",
        "An arcade charges a {k} TL card fee and gives 1 token for every {r} TL of the remaining money. {g} tokens go to the entrance and each other token earns {p} points. Ece used all tokens and earned {P} points. How many TL did she pay?",
        "Eine Spielhalle nimmt {k} TL Kartengebühr und gibt für je {r} TL des restlichen Geldes 1 Jeton. {g} Jetons gehen für den Eintritt ab, jeder weitere bringt {p} Punkte. Ece hat alle Jetons verbraucht und {P} Punkte erreicht. Wie viel TL hat sie bezahlt?"),
      L3(["Puan fonksiyonu geri alınır: jeton = {P} / {p} + {g} = {j}.", "Para fonksiyonu geri alınır: {j} · {r} + {k} = {x} TL."], ["Undo the points step: tokens = {P} / {p} + {g} = {j}.", "Undo the money step: {j} · {r} + {k} = {x} TL."], ["Punkteschritt umkehren: Jetons = {P} / {p} + {g} = {j}.", "Geldschritt umkehren: {j} · {r} + {k} = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 112);
        [[6, L(f, "x TL", "x TL", "x TL")], [122, L(f, "jeton", "tokens", "Jetons")], [238, v.P + " " + L(f, "puan", "points", "Punkte")]].forEach(([x, t]) => { kutu(f, s, x, 34, 76, 36, "liq2"); s.add(f.text(x + 38, 52, t, { size: 12, cls: "b" })); });
        s.add(f.arrow(84, 52, 120, 52, "ln", 7), f.arrow(200, 52, 236, 52, "ln", 7));
        s.add(f.text(102, 16, "(x − " + v.k + ") ÷ " + v.r, { size: 11 }), f.text(218, 92, L(f, v.p + " puan × (jeton − " + v.g + ")", v.p + " points × (tokens − " + v.g + ")", v.p + " Punkte × (Jetons − " + v.g + ")"), { size: 11 }));
        return s;
      } }),
    // --- fren izi: köklü fonksiyonun tersi ---
    K({ k: { values: [8, 10, 12] }, m: { min: 4, max: 8 }, n: { min: 6, max: 11 }, V1: "k * m", V2: "k * n", x: "n * n - m * m", d1: "(n - m) * (n - m)", d2: "n * n", d3: "n * n + m * m", d4: "k * (n - m)" }, ["n >= m + 2", "V2 <= 130", "k * (n - m) != (n - m) * (n - m)"],
      T("Kuru bir yolda, fren izinin uzunluğu d metre olan aracın fren öncesi hızı v(d) = {k}√d (km/sa) ile hesaplanıyor. Hızları {V1} km/sa ve {V2} km/sa olan iki aracın fren izlerinin uzunlukları farkı kaç metredir?",
        "On a dry road the speed before braking of a car with skid length d metres is v(d) = {k}√d (km/h). What is the difference, in metres, between the skid lengths of cars travelling at {V1} km/h and {V2} km/h?",
        "Auf trockener Straße ist die Geschwindigkeit vor dem Bremsen bei einer Bremsspur von d Metern v(d) = {k}√d (km/h). Um wie viele Meter unterscheiden sich die Bremsspuren bei {V1} km/h und {V2} km/h?"),
      L3(["Ters fonksiyon: d = (v / {k})².", "d₁ = {=m*m} m, d₂ = {=n*n} m.", "Fark {x} m."], ["Inverse: d = (v / {k})².", "d₁ = {=m*m} m, d₂ = {=n*n} m.", "Difference {x} m."], ["Umkehrfunktion: d = (v / {k})².", "d₁ = {=m*m} m, d₂ = {=n*n} m.", "Unterschied {x} m."]),
      { unit: "m", figure: (v, f) => {
        const s = f.svg(320, 196), D = v.n * v.n * 1.12, d = duzlem(f, s, 0, D, 0, v.V2 * 1.18, { h: 145, x0: 76, w: 196, xad: "d (m)", yad: L(f, "v (km/sa)", "v (km/h)", "v (km/h)") });
        s.add(d.egri((x) => v.k * Math.sqrt(x), 0, D));
        [[v.m * v.m, v.V1, "d₁"], [v.n * v.n, v.V2, "d₂"]].forEach(([x, y, t]) => { d.iz(x, y); nokta(f, s, d.P(x, y)); s.add(et(f, d.X(x), d.Y(0) + 13, t), et(f, d.X(0) - 7, d.Y(y), String(y), { a: "end" })); });
        return s;
      } }),
    // --- iki tablo: bileşkenin tersi ---
    K({ p: { values: [2, 3, 4, 5, 6] }, q: { min: 0, max: 6 }, r: { values: [2, 3, 4, 5, 6] }, t: { min: 0, max: 6 }, x: { min: 1, max: 7 }, y: "(p * x + q) % 7 + 1", z: "(r * y + t) % 7 + 1", d1: "y", d2: "(r * ((p * z + q) % 7 + 1) + t) % 7 + 1", d3: "(p * z + q) % 7 + 1", d4: "(r * z + t) % 7 + 1" }, ["p != r"],
      T("1'den 7'ye kadar tam sayılarda tanımlı, bire bir ve örten f ve g fonksiyonlarının değerleri tabloda verilmiştir. (g ∘ f)⁻¹({z}) değeri kaçtır?",
        "The table lists the values of two one-to-one and onto functions f and g on the integers 1 to 7. What is (g ∘ f)⁻¹({z})?",
        "Die Tabelle zeigt die Werte zweier bijektiver Funktionen f und g auf den Zahlen 1 bis 7. Welchen Wert hat (g ∘ f)⁻¹({z})?"),
      L3(["g(f(x)) = {z} aranır. g satırında {z} değerini veren girdi {y} sayısıdır.", "f(x) = {y} veren girdi x = {x}."], ["We need g(f(x)) = {z}. In row g the input giving {z} is {y}.", "f(x) = {y} holds for x = {x}."], ["Gesucht ist g(f(x)) = {z}. In Zeile g liefert die Eingabe {y} den Wert {z}.", "f(x) = {y} gilt für x = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 96), sat = (a, b) => [1, 2, 3, 4, 5, 6, 7].map((i) => ((a * i + b) % 7) + 1);
        tablo(f, s, 20, 8, [56, 32, 32, 32, 32, 32, 32, 32], [["x", 1, 2, 3, 4, 5, 6, 7], ["f(x)", ...sat(v.p, v.q)], ["g(x)", ...sat(v.r, v.t)]]);
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-ters-fonksiyon-zor", topic: "mat-fonksiyon", level: 3, ...TF[0], scenarios: [{}, ...TF.slice(1)] });
})();
