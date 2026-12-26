// MATEMATİK · 10. sınıf: kareköklü denklem modelleri, çarpanlara ayırmayla ikinci derece denklem, denklem kurma (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-karekok-denklem-model.js denklemleri deneyerek ya da
// yarıya bölme yöntemiyle çözer.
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
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const KP = (vars, where, text, steps, extra) => K(vars, [...POS, ...where], text, steps, extra);
  const br = (tr, en, de) => ({ unit: { tr, en, de } });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const kutu = (f, s, x, y, w, h, t, cls, size) => s.add(f.rect(x, y, w, h, cls || "ln"), f.rect(x, y, w, h, "ln"), f.text(x + w / 2, y + h / 2, t, { size: size || 13, cls: "b" }));
  const add = (t) => QB.add({ subject: "matematik", grade: 10, ...t });

  // ---------- 1) Kareköklü denklem modelleri ----------
  add({
    id: "mat-10-karekok-denklem", topic: "mat-fonksiyon", level: 3,
    ...KP({ a: { min: 3, max: 8 }, b: { min: 5, max: 14 }, k: "3.6 * (b - a)", h1: "a * a", h2: "b * b", x: "h2 - h1", d1: "h2", d2: "(b - a) * (b - a)", d3: "b - a", d4: "h2 + h1" }, ["b - a >= 2"],
      T("Deniz seviyesinden h metre yükseklikteki bir gözcünün gördüğü ufka uzaklık yaklaşık d = 3,6√h km'dir. Gözcü {h1} m yüksekliktedir. Ufuk uzaklığının {k} km daha fazla olması için gözcü kaç metre daha yukarı çıkmalıdır?",
        "For a lookout h metres above sea level, the distance to the horizon is about d = 3.6√h km. The lookout is at {h1} m. How many metres higher must the lookout climb so that the horizon is {k} km farther away?",
        "Für einen Ausguck in h Metern Höhe beträgt die Sichtweite bis zum Horizont etwa d = 3,6√h km. Er steht in {h1} m Höhe. Wie viele Meter höher muss er steigen, damit der Horizont {k} km weiter entfernt ist?"),
      L3(["Şimdiki uzaklık 3,6√{h1} = {=3.6*a} km; istenen {=3.6*b} km.", "3,6√h = {=3.6*b} ise √h = {b}, h = {h2} m.", "Tırmanılacak yükseklik {h2} − {h1} = {x} m."],
        ["The present distance is 3.6√{h1} = {=3.6*a} km; the target is {=3.6*b} km.", "3.6√h = {=3.6*b} gives √h = {b}, so h = {h2} m.", "Climb {h2} − {h1} = {x} m."],
        ["Jetzt sind es 3,6√{h1} = {=3.6*a} km, gewünscht {=3.6*b} km.", "Aus 3,6√h = {=3.6*b} folgt √h = {b}, also h = {h2} m.", "Er muss {h2} − {h1} = {x} m höher."]),
      { unit: "m", figure: (v, f) => {
          const s = f.svg(320, 180);
          s.add(f.rect(0, 148, 320, 32, "liq"), f.line(0, 148, 320, 148, "ln"));
          const top = 148 - 8 - Math.min(96, v.h1 * 1.4);
          s.add(f.rect(36, top, 18, 148 - top, "liq3"), f.rect(36, top, 18, 148 - top, "ln"), f.circle(45, top - 8, 6, "liq2"), f.circle(45, top - 8, 6, "ln"), f.line(52, top - 8, 280, 146, "dash"), yaz(f, 62, (top + 148) / 2, f.n(v.h1) + " m", { a: "start" }), yaz(f, 190, 164, L(f, "ufuk uzaklığı ≈ 3,6√h km", "horizon ≈ 3.6√h km", "Horizont ≈ 3,6√h km"), { size: 11 }));
          return s;
        } }),
    scenarios: [
      {},
      KP({ m: { min: 2, max: 11 }, b: { min: -3, max: 8 }, r: "b + m", a: "m * m - r", s: "2 * b + 1 - r", x: "r", d1: "abs(s)", d2: "m", d3: "r + abs(s)", d4: "r * abs(s)" }, ["a > 0", "a <= 110", "b != 0", "s != 0", "r != m"],
        T("Şekilde y = √(x + {a}) eğrisi ile y = x {if:b < 0|+ {=0-b}|− {b}} doğrusu çizilmiştir. Eğri ile doğrunun kesişim noktasının apsisi kaçtır?",
          "The figure shows the curve y = √(x + {a}) and the line y = x {if:b < 0|+ {=0-b}|− {b}}. What is the x-coordinate of their intersection point?",
          "Die Abbildung zeigt die Kurve y = √(x + {a}) und die Gerade y = x {if:b < 0|+ {=0-b}|− {b}}. Wie lautet die x-Koordinate ihres Schnittpunkts?"),
        L3(["x {if:b < 0|+ {=0-b}|− {b}} = √(x + {a}) denkleminde iki tarafın karesi alınır: {poly:1,0-(2*b+1),b*b-a} = 0.", "Kökler {r} ve {s} olur.", "Karekök negatif olamaz; {s} için sağ taraf tutmaz, sahte köktür. Cevap {x}."],
          ["Square both sides of x {if:b < 0|+ {=0-b}|− {b}} = √(x + {a}): {poly:1,0-(2*b+1),b*b-a} = 0.", "The roots are {r} and {s}.", "A square root is never negative, so {s} is extraneous. Answer {x}."],
          ["Quadriere x {if:b < 0|+ {=0-b}|− {b}} = √(x + {a}): {poly:1,0-(2*b+1),b*b-a} = 0.", "Die Lösungen sind {r} und {s}.", "Eine Wurzel ist nie negativ, {s} ist eine Scheinlösung. Ergebnis {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 200), xmax = v.r + 3, xmin = -v.a - 1, sx = 260 / (xmax - xmin), ymax = Math.sqrt(xmax + v.a) + 1, sy = 150 / ymax;
            const X = (x) => 30 + (x - xmin) * sx, Y = (y) => 172 - y * sy;
            s.add(f.arrow(16, Y(0), 312, Y(0), "ln"), yaz(f, 306, Y(0) + 14, "x", { size: 11 }));
            const pts = [];
            for (let i = 0; i <= 60; i++) { const x = -v.a + ((xmax + v.a) * i) / 60; pts.push([X(x), Y(Math.sqrt(x + v.a))]); }
            s.add(f.curve(pts, "plot"));
            const x0 = Math.max(xmin, v.b), x1 = Math.min(xmax, v.b + ymax - 0.2);
            s.add(f.line(X(x0), Y(x0 - v.b), X(x1), Y(x1 - v.b), "ln thick"), f.circle(X(v.r), Y(v.m), 4, "dot"), f.line(X(v.r), Y(v.m), X(v.r), Y(0), "dash"), yaz(f, X(v.r), Y(0) + 14, "?"), yaz(f, 60, 24, "y = √(x + " + f.n(v.a) + ")", { size: 11, a: "start" }), yaz(f, 60, 42, "y = x " + (v.b < 0 ? "+ " + f.n(-v.b) : "− " + f.n(v.b)), { size: 11, a: "start" }));
            return s;
          } }),
      KP({ j: { min: 2, max: 20 }, k: { values: [1.5, 2, 2.5, 3] }, L: "j / 5", d: "(k * k - 1) * L", x: "L", d1: "d / (k - 1)", d2: "d / (k * k)", d3: "d / (k * k + 1)", d4: "d" }, ["d <= 25", "d >= 0.5", "round(100 * d) == 100 * d"],
        T("Bir sarkacın periyodu yaklaşık T = 2√L saniyedir (L metre olarak ip boyu). İpin boyu {d} m uzatılınca periyot {k} katına çıkıyor. İpin ilk boyu kaç metredir?",
          "The period of a pendulum is about T = 2√L seconds (L is the string length in metres). When the string is made {d} m longer, the period becomes {k} times as long. How long was the string at first, in metres?",
          "Die Schwingungsdauer eines Pendels ist etwa T = 2√L Sekunden (L: Fadenlänge in Metern). Verlängert man den Faden um {d} m, wird die Schwingungsdauer {k}-mal so groß. Wie lang war der Faden anfangs in Metern?"),
        L3(["Denklem: 2√(L + {d}) = {k} · 2√L.", "İki tarafın karesi alınır: L + {d} = {=k*k}L.", "{=k*k-1}L = {d}, L = {x} m."],
          ["Equation: 2√(L + {d}) = {k} · 2√L.", "Square both sides: L + {d} = {=k*k}L.", "{=k*k-1}L = {d}, so L = {x} m."],
          ["Gleichung: 2√(L + {d}) = {k} · 2√L.", "Beide Seiten quadrieren: L + {d} = {=k*k}L.", "{=k*k-1}L = {d}, also L = {x} m."]),
        { unit: "m", figure: (v, f) => {
            const s = f.svg(320, 180), l1 = 60, l2 = Math.min(130, l1 * v.k * v.k > 130 ? 130 : l1 * v.k * v.k);
            [[90, l1, "L", "T"], [220, l2, "L + " + f.n(v.d), f.n(v.k) + "T"]].forEach(([x, len, et, per]) => { s.add(f.line(x - 30, 14, x + 30, 14, "ln thick"), f.line(x, 14, x, 14 + len, "ln"), f.circle(x, 14 + len + 9, 9, "liq2"), f.circle(x, 14 + len + 9, 9, "ln"), yaz(f, x + 10, 14 + len / 2, et, { a: "start" }), yaz(f, x, 14 + len + 30, per)); });
            return s;
          } }),
      KP({ i: { min: 2, max: 9 }, j: { min: 3, max: 14 }, p: "i / 2", q: "j / 2", a: "q * q - p * p", st: "p + q", x: "p * p", d1: "q * q", d2: "p", d3: "q", d4: "a" }, ["j - i >= 2", "a <= 40", "st <= 10"],
        T("Şekilde f(x) = √(x + {a}) ve g(x) = {st} − √x fonksiyonlarının grafikleri verilmiştir. Grafiklerin kesiştiği noktanın apsisi kaçtır?",
          "The figure shows the graphs of f(x) = √(x + {a}) and g(x) = {st} − √x. What is the x-coordinate of the point where they meet?",
          "Die Abbildung zeigt die Graphen von f(x) = √(x + {a}) und g(x) = {st} − √x. Wie lautet die x-Koordinate ihres Schnittpunkts?"),
        L3(["√(x + {a}) = {st} − √x denkleminin iki tarafının karesi alınır: x + {a} = {=st*st} − {=2*st}√x + x.", "{=2*st}√x = {=st*st-a}, yani √x = {p}.", "x = {x}."],
          ["Square √(x + {a}) = {st} − √x: x + {a} = {=st*st} − {=2*st}√x + x.", "{=2*st}√x = {=st*st-a}, so √x = {p}.", "x = {x}."],
          ["Quadriere √(x + {a}) = {st} − √x: x + {a} = {=st*st} − {=2*st}√x + x.", "{=2*st}√x = {=st*st-a}, also √x = {p}.", "x = {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 200), xmax = Math.min(v.st * v.st, v.p * v.p * 2 + 4), ymax = Math.max(v.st, Math.sqrt(xmax + v.a)) + 0.6, X = (x) => 40 + (x / xmax) * 250, Y = (y) => 176 - (y / ymax) * 150;
            const A = [], B = [];
            for (let i = 0; i <= 60; i++) { const x = (xmax * i) / 60; A.push([X(x), Y(Math.sqrt(x + v.a))]); B.push([X(x), Y(v.st - Math.sqrt(x))]); }
            s.add(f.arrow(40, 176, 308, 176, "ln"), f.arrow(40, 176, 40, 14, "ln"), f.curve(A, "plot"), f.curve(B, "ln thick"), f.circle(X(v.x), Y(v.q), 4, "dot"), f.line(X(v.x), Y(v.q), X(v.x), 176, "dash"), yaz(f, X(v.x), 190, "?"), yaz(f, 304, 190, "x", { size: 11 }), yaz(f, 28, 18, "y", { size: 11 }), yaz(f, 306, Y(Math.sqrt(xmax + v.a)) - 12, "f", { a: "end" }), yaz(f, 306, Math.min(170, Y(v.st - Math.sqrt(xmax)) + 12), "g", { a: "end" }));
            return s;
          } }),
      KP({ j: { min: 1, max: 10 }, t: { min: 1, max: 4 }, h: "t * pick(j, 3, 4, 5, 12, 8, 15, 7, 24, 9, 12)", x: "t * pick(j, 4, 3, 12, 5, 15, 8, 24, 7, 12, 9)", c: "t * pick(j, 5, 5, 13, 13, 17, 17, 25, 25, 15, 15)", H: "x + c", d1: "H - h", d2: "c", d3: "h", d4: "2 * x" }, ["H <= 120"],
        T("{H} dm yüksekliğindeki dik bir direk bir noktadan kırılıyor; kırılan üst parçanın ucu yere değiyor ve direğin dibine {h} dm uzaklıkta kalıyor. Direk yerden kaç dm yükseklikte kırılmıştır?",
          "A vertical pole {H} dm tall breaks at one point; the top of the broken part touches the ground {h} dm from the foot of the pole. At what height above the ground, in dm, did it break?",
          "Ein senkrechter Mast von {H} dm Höhe knickt an einer Stelle; die Spitze des abgeknickten Teils berührt {h} dm vom Fuß entfernt den Boden. In welcher Höhe in dm ist er geknickt?"),
        L3(["Kırılma yüksekliği y olsun: kırılan parça {H} − y olur.", "Pisagor: √(y² + {h}²) = {H} − y.", "Kare alınır: y² + {=h*h} = {=H*H} − {=2*H}y + y², y = {x}."],
          ["Let y be the break height; the broken part is {H} − y long.", "Pythagoras: √(y² + {h}²) = {H} − y.", "Square: y² + {=h*h} = {=H*H} − {=2*H}y + y², so y = {x}."],
          ["y sei die Knickhöhe; das abgeknickte Stück ist {H} − y lang.", "Pythagoras: √(y² + {h}²) = {H} − y.", "Quadrieren: y² + {=h*h} = {=H*H} − {=2*H}y + y², also y = {x}."]),
        { unit: "dm", figure: (v, f) => {
            const H = v.H, h = v.h, y = v.x, k = Math.min(140 / H, 200 / h), bx = 66, by = 170, s = f.svg(320, 190);
            const P = [bx, by - y * k], Q = [bx + h * k, by];
            s.add(f.line(20, by, 300, by, "ln thick"), f.line(bx, by, P[0], P[1], "ln thick"), f.line(P[0], P[1], Q[0], Q[1], "ln thick"), f.line(bx, P[1], bx, by - H * k, "dash"), f.circle(P[0], P[1], 4, "dot"), f.circle(Q[0], Q[1], 4, "dot"), yaz(f, bx + (h * k) / 2, by + 13, f.n(h) + " dm"), yaz(f, bx - 10, by - (y * k) / 2, "y", { a: "end" }), f.line(30, by, 30, by - H * k, "thin"), f.line(26, by - H * k, 34, by - H * k, "thin"), yaz(f, 30, by - H * k - 9, f.n(H) + " dm", { size: 11 }));
            return s;
          } }),
    ],
  });

  // ---------- 2) Çarpanlara ayırma: tek adım ----------
  add({
    id: "mat-10-ikinci-derece-sayi-model", topic: "mat-cebir", level: 1,
    ...K({ a: { min: 1, max: 6 }, b: { min: 2, max: 9 }, x: "0 - (a + b)", d1: "a + b", d2: "a * b", d3: "0 - b", d4: "0 - a" }, ["a < b"],
      T("Cebir karoları şekildeki gibi bir dikdörtgen oluşturmuştur. Bu dikdörtgenin alanını sıfır yapan x değerlerinin toplamı kaçtır?",
        "Algebra tiles form the rectangle shown in the figure. What is the sum of the values of x that make its area expression zero?",
        "Die Algebraplättchen bilden das abgebildete Rechteck. Wie groß ist die Summe der x-Werte, für die der Flächenterm null wird?"),
      L3(["Alan (x + {a})(x + {b}) olur; sıfır çarpım kuralıyla x = −{a} ya da x = −{b}.", "Toplam −{a} + (−{b}) = {x}."],
        ["The area is (x + {a})(x + {b}); by the zero product rule x = −{a} or x = −{b}.", "The sum is −{a} + (−{b}) = {x}."],
        ["Der Flächeninhalt ist (x + {a})(x + {b}); nach dem Nullproduktsatz x = −{a} oder x = −{b}.", "Die Summe ist −{a} + (−{b}) = {x}."]),
      { figure: (v, f) => {
          const u = Math.max(14, Math.min(17, 110 / Math.max(v.a, v.b))), X = 70, s = f.svg(320, 28 + X + v.b * u), x0 = 160 - (X + v.a * u) / 2, y0 = 14;
          kutu(f, s, x0, y0, X, X, "x²", "liq3");
          for (let i = 0; i < v.a; i++) kutu(f, s, x0 + X + i * u, y0, u, X, "x", "liq2", 10);
          for (let j = 0; j < v.b; j++) { kutu(f, s, x0, y0 + X + j * u, X, u, "x", "liq2", 10); for (let i = 0; i < v.a; i++) kutu(f, s, x0 + X + i * u, y0 + X + j * u, u, u, "1", "liq", 9); }
          return s;
        } }),
    scenarios: [
      {},
      K({ r: { min: 2, max: 9 }, t: { min: 1, max: 8 }, s: "r + t", x: "s", d1: "r", d2: "0 - s", d3: "r + s", d4: "r * s" }, [],
        T("Alan modelinde dikdörtgen dört parçaya ayrılmış ve parçaların alanları yazılmıştır. Toplam alan sıfır olacak biçimde x² − {=r+s}x + {=r*s} = 0 denklemi kuruluyor. Bu denklemin büyük kökü kaçtır?",
          "The area model splits a rectangle into four parts with the areas written inside. The equation x² − {=r+s}x + {=r*s} = 0 sets the total to zero. What is the larger root?",
          "Das Flächenmodell teilt ein Rechteck in vier Teile mit eingetragenen Flächen. Die Gleichung x² − {=r+s}x + {=r*s} = 0 setzt die Summe null. Wie groß ist die größere Lösung?"),
        L3(["x² − {r}x − {s}x + {=r*s} = (x − {r})(x − {s}).", "Kökler {r} ve {s}; büyüğü {x}."],
          ["x² − {r}x − {s}x + {=r*s} = (x − {r})(x − {s}).", "Roots {r} and {s}; the larger is {x}."],
          ["x² − {r}x − {s}x + {=r*s} = (x − {r})(x − {s}).", "Lösungen {r} und {s}; die größere ist {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 180);
            s.add(f.text(120, 14, "x", { size: 13 }), f.text(215, 14, "− ?", { size: 13 }), f.text(48, 65, "x", { size: 13 }), f.text(48, 133, "− ?", { size: 13 }));
            kutu(f, s, 66, 24, 108, 82, "x²", "liq3", 16); kutu(f, s, 174, 24, 82, 82, "−" + v.r + "x", "liq2", 15);
            kutu(f, s, 66, 106, 108, 56, "−" + v.s + "x", "liq2", 15); kutu(f, s, 174, 106, 82, 56, String(v.r * v.s), "liq", 15);
            return s;
          } }),
      K({ p: { min: 3, max: 11 }, q: { min: 2, max: 9 }, c: { min: 2, max: 4 }, x: "p - q / c", d1: "p + q", d2: "p * q", d3: "p - q", d4: "p + q / c" }, ["q % c != 0", "x > 0"],
        T("Şekildeki iki makineden birine x − {p}, diğerine {c}x + {q} ifadesi giriyor ve çıkan sonuç bu iki ifadenin çarpımıdır. Sonuç sıfır olduğuna göre x'in alabileceği değerlerin toplamı kaçtır?",
          "In the figure one machine takes x − {p} and the other {c}x + {q}; the output is the product of the two. If the output is zero, what is the sum of the possible values of x?",
          "In der Abbildung erhält eine Maschine x − {p}, die andere {c}x + {q}; das Ergebnis ist ihr Produkt. Ist das Ergebnis null, wie groß ist die Summe der möglichen x-Werte?"),
        L3(["x − {p} = 0 ise x = {p}; {c}x + {q} = 0 ise x = −{=q/c}.", "Toplam {p} − {=q/c} = {x}."],
          ["x − {p} = 0 gives x = {p}; {c}x + {q} = 0 gives x = −{=q/c}.", "The sum is {p} − {=q/c} = {x}."],
          ["x − {p} = 0 ergibt x = {p}; {c}x + {q} = 0 ergibt x = −{=q/c}.", "Summe {p} − {=q/c} = {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 150);
            kutu(f, s, 30, 24, 110, 40, "x − " + v.p, "liq2"); kutu(f, s, 180, 24, 110, 40, v.c + "x + " + v.q, "liq2");
            s.add(f.arrow(85, 64, 135, 96, "ln"), f.arrow(235, 64, 185, 96, "ln"), f.circle(160, 112, 20, "liq3"), f.circle(160, 112, 20, "ln"), f.text(160, 112, "×", { size: 18 }), f.arrow(182, 112, 236, 112, "ln"), yaz(f, 258, 112, "0", { size: 18 }));
            return s;
          } }),
      K({ r: { min: 1, max: 6 }, s: { min: 1, max: 8 }, x: "0 - (r - s)", d1: "r - s", d2: "r + s", d3: "0 - r * s", d4: "r * s" }, ["r != s"],
        T("Sayı doğrusunda x² + bx + c = 0 denkleminin iki kökü işaretlenmiştir. b kaçtır?",
          "The two roots of x² + bx + c = 0 are marked on the number line. What is b?",
          "Auf dem Zahlenstrahl sind die beiden Lösungen von x² + bx + c = 0 markiert. Wie groß ist b?"),
        L3(["Kökler −{s} ve {r}: (x + {s})(x − {r}) = 0.", "Açılım {poly:1,s-r,0-r*s}; b = {x}."],
          ["The roots are −{s} and {r}: (x + {s})(x − {r}) = 0.", "Expanding gives {poly:1,s-r,0-r*s}; b = {x}."],
          ["Die Lösungen sind −{s} und {r}: (x + {s})(x − {r}) = 0.", "Ausmultipliziert {poly:1,s-r,0-r*s}; b = {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 80), lo = -9, hi = 9, X = (x) => 20 + ((x - lo) * 280) / (hi - lo);
            s.add(f.arrow(12, 36, 312, 36, "ln"));
            for (let k = -8; k <= 8; k++) s.add(f.line(X(k), 31, X(k), 41, "ln"));
            [0, -v.s, v.r].forEach((k, i) => { s.add(f.text(X(k), 57, f.n(k), { size: 12, cls: i ? "b" : "mut" })); if (i) s.add(f.circle(X(k), 36, 6, "dot")); });
            return s;
          } }),
      KP({ m: { min: 4, max: 20 }, k: { min: 2, max: 6 }, x: "m * k", d1: "m + k", d2: "m", d3: "k * m * m", d4: "(m + k) * k" }, [],
        T("Kenarı x cm olan karenin alanı, kenarları x cm ve {m} cm olan dikdörtgenin alanının {k} katıdır (x > 0). x kaçtır?",
          "The area of a square with side x cm is {k} times the area of a rectangle with sides x cm and {m} cm (x > 0). What is x?",
          "Der Flächeninhalt eines Quadrats mit Seite x cm ist {k}-mal so groß wie der eines Rechtecks mit den Seiten x cm und {m} cm (x > 0). Wie groß ist x?"),
        L3(["x² = {k} · {m}x, yani x(x − {=k*m}) = 0.", "x > 0 olduğundan x = {x}."],
          ["x² = {k} · {m}x, so x(x − {=k*m}) = 0.", "Since x > 0, x = {x}."],
          ["x² = {k} · {m}x, also x(x − {=k*m}) = 0.", "Wegen x > 0 ist x = {x}."]),
        { unit: "cm", figure: (v, f) => {
            const s = f.svg(320, 170);
            s.add(f.rect(30, 24, 112, 112, "liq3"), f.rect(30, 24, 112, 112, "ln"), yaz(f, 86, 150, "x"), yaz(f, 20, 80, "x"), f.rect(190, 56, 90, 80, "liq2"), f.rect(190, 56, 90, 80, "ln"), yaz(f, 235, 150, "x"), yaz(f, 292, 96, f.n(v.m), { a: "start" }), f.text(166, 96, "=" , { size: 16 }), yaz(f, 174, 40, f.n(v.k) + " ×", { a: "start" }));
            return s;
          } }),
    ],
  });

  // ---------- 3) Denklem kurma ----------
  add({
    id: "mat-10-denklem-kur-zor", topic: "mat-cebir", level: 3,
    ...KP({ n: { min: 5, max: 18 }, m: { values: [2, 3] }, T: "n * (n - 1)", x: "m * (2 * n + m - 1)", d1: "2 * m * n", d2: "m * (n + m - 1)", d3: "(n + m) * (n + m - 1)", d4: "m * (2 * n - 1)" }, [],
      T("Bir satranç liginde her oyuncu diğer her oyuncuyla iki kez maç yapmış ve toplam {T} maç oynanmıştır. Lige {m} yeni oyuncu katılsaydı aynı kuralla kaç maç daha oynanırdı?",
        "In a chess league every player has played every other player twice, {T} games in all. If {m} new players joined, how many more games would be played under the same rule?",
        "In einer Schachliga hat jeder gegen jeden zweimal gespielt, insgesamt {T} Partien. Kämen {m} neue Spieler hinzu: Wie viele Partien mehr wären es nach derselben Regel?"),
      L3(["Oyuncu sayısı n olsun: n(n − 1) = {T}, yani n² − n − {T} = 0.", "Pozitif kök n = {n}.", "Yeni toplam {=n+m} · {=n+m-1} = {=(n+m)*(n+m-1)}; fark {=(n+m)*(n+m-1)} − {T} = {x}."],
        ["Let n players: n(n − 1) = {T}, so n² − n − {T} = 0.", "The positive root is n = {n}.", "New total {=n+m} · {=n+m-1} = {=(n+m)*(n+m-1)}; difference {=(n+m)*(n+m-1)} − {T} = {x}."],
        ["n Spieler: n(n − 1) = {T}, also n² − n − {T} = 0.", "Positive Lösung n = {n}.", "Neue Gesamtzahl {=n+m} · {=n+m-1} = {=(n+m)*(n+m-1)}; Unterschied {=(n+m)*(n+m-1)} − {T} = {x}."]),
      { figure: (v, f) => {
          const s = f.svg(320, 170), P = [];
          for (let i = 0; i < 5; i++) { const q = (2 * Math.PI * i) / 5; P.push([160 + 62 * Math.sin(q), 78 - 62 * Math.cos(q)]); }
          for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) s.add(f.line(P[i][0], P[i][1], P[j][0], P[j][1], "thin"));
          P.forEach(([x, y]) => s.add(f.circle(x, y, 11, "liq2"), f.circle(x, y, 11, "ln")));
          s.add(yaz(f, 160, 158, L(f, "her ikili iki kez oynar (örnek: 5 oyuncu)", "each pair plays twice (example: 5 players)", "jedes Paar spielt zweimal (Beispiel: 5 Spieler)"), { size: 11 }));
          return s;
        } }),
    scenarios: [
      {},
      KP({ x: { min: 1, max: 5 }, a: { min: 8, max: 30 }, b: { min: 6, max: 24 }, R: "(a - x) * (b - x)", d1: "2 * x", d2: "(a * b - R) / (a + b)", d3: "a - x", d4: "b - x" }, ["a > b", "b - x >= 4"],
        T("{a} m × {b} m boyutlarındaki dikdörtgen bahçenin içine, şekildeki gibi kenarlara paralel, eşit genişlikte iki dik yol yapılmıştır. Yollar dışında kalan yeşil alan {R} m² olduğuna göre yolun genişliği kaç metredir?",
          "Inside a rectangular garden {a} m × {b} m two perpendicular paths of equal width, parallel to the sides, are built as shown. The remaining green area is {R} m². How wide is each path, in metres?",
          "In einem rechteckigen Garten von {a} m × {b} m werden wie abgebildet zwei senkrecht zueinander verlaufende, gleich breite Wege angelegt. Die verbleibende Grünfläche ist {R} m². Wie breit ist ein Weg in Metern?"),
        L3(["Yollar kenara kaydırılırsa yeşil alan ({a} − w)({b} − w) olur.", "({a} − w)({b} − w) = {R}, yani w² − {=a+b}w + {=a*b-R} = 0.", "Kökler {x} ve {=a+b-x}; genişlik {b} m'den küçük olmalı: w = {x}."],
          ["Sliding the paths to the edges, the green area is ({a} − w)({b} − w).", "({a} − w)({b} − w) = {R}, so w² − {=a+b}w + {=a*b-R} = 0.", "Roots {x} and {=a+b-x}; the width must be below {b} m: w = {x}."],
          ["Schiebt man die Wege an den Rand, ist die Grünfläche ({a} − w)({b} − w).", "({a} − w)({b} − w) = {R}, also w² − {=a+b}w + {=a*b-R} = 0.", "Lösungen {x} und {=a+b-x}; die Breite muss kleiner als {b} m sein: w = {x}."]),
        { unit: "m", figure: (v, f) => {
            const k = Math.min(240 / v.a, 140 / v.b), W = v.a * k, H = v.b * k, x0 = 170 - W / 2, y0 = 14, w = v.x * k, s = f.svg(320, H + 60);
            s.add(f.rect(x0, y0, W, H, "liq"), f.rect(x0 + W * 0.42, y0, w, H, "liq2"), f.rect(x0, y0 + H * 0.4, W, w, "liq2"), f.rect(x0, y0, W, H, "ln"));
            [[x0 + W * 0.42, y0, x0 + W * 0.42, y0 + H], [x0 + W * 0.42 + w, y0, x0 + W * 0.42 + w, y0 + H], [x0, y0 + H * 0.4, x0 + W, y0 + H * 0.4], [x0, y0 + H * 0.4 + w, x0 + W, y0 + H * 0.4 + w]].forEach(([a, b, c, d]) => s.add(f.line(a, b, c, d, "thin")));
            s.add(yaz(f, x0 + W / 2, y0 + H + 16, f.n(v.a) + " m"), yaz(f, x0 - 8, y0 + H / 2, f.n(v.b) + " m", { a: "end" }), yaz(f, x0 + W * 0.42 + w / 2, y0 + H + 34, L(f, "yol", "path", "Weg"), { size: 11 }));
            return s;
          } }),
      KP({ r: { min: 8, max: 18 }, d: { min: 2, max: 8 }, ek: { min: 2, max: 4 }, s: "r + d", N: "r * s", x: "r * (s + ek)", d1: "N + ek", d2: "(r + ek) * s", d3: "r", d4: "s + ek" }, [],
        T("Bir salondaki sıra sayısı, bir sıradaki koltuk sayısından {d} eksiktir ve salonda {N} koltuk vardır. Her sıraya {ek} koltuk eklenirse salondaki koltuk sayısı kaç olur?",
          "In a hall the number of rows is {d} less than the number of seats in one row, and there are {N} seats. If {ek} seats are added to every row, how many seats will the hall have?",
          "In einem Saal ist die Zahl der Reihen um {d} kleiner als die Zahl der Sitze je Reihe; es gibt {N} Sitze. Kommen in jede Reihe {ek} Sitze dazu: Wie viele Sitze hat der Saal dann?"),
        L3(["Sıra sayısı r: r(r + {d}) = {N}.", "r² + {d}r − {N} = 0 denkleminin pozitif kökü r = {r}; sırada {s} koltuk vardır.", "Yeni sayı {r} · ({s} + {ek}) = {x}."],
          ["Let r rows: r(r + {d}) = {N}.", "The positive root of r² + {d}r − {N} = 0 is r = {r}; each row has {s} seats.", "New count {r} · ({s} + {ek}) = {x}."],
          ["r Reihen: r(r + {d}) = {N}.", "Die positive Lösung von r² + {d}r − {N} = 0 ist r = {r}; je Reihe {s} Sitze.", "Neu: {r} · ({s} + {ek}) = {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 170);
            s.add(f.rect(60, 12, 200, 24, "liq3"), f.rect(60, 12, 200, 24, "ln"), f.text(160, 24, L(f, "sahne", "stage", "Bühne"), { size: 12, cls: "b" }));
            for (let i = 0; i < 4; i++) { for (let j = 0; j < 8; j++) s.add(f.rect(70 + j * 23, 52 + i * 24, 16, 16, "liq2"), f.rect(70 + j * 23, 52 + i * 24, 16, 16, "ln")); }
            s.add(f.text(276, 100, "…", { size: 16 }), f.text(160, 155, L(f, "koltuk sayısı: " + v.N, "number of seats: " + v.N, "Anzahl Sitze: " + v.N), { size: 12, cls: "b" }));
            return s;
          } }),
      KP({ p: { values: [10, 12, 15, 16, 18, 20, 24, 30] }, n: { min: 30, max: 90 }, m: { min: 2, max: 8 }, i: { min: 1, max: 6 }, H: "(p - i) * (n + m * i)", x: "p - i", d1: "p + i", d2: "i", d3: "p", d4: "n + m * i" }, ["i < p / 2", "H > p * n", "(p * m - n) / m - i >= p / 2"],
        T("Bir tiyatroda bilet {p} TL iken her gösteride {n} bilet satılıyor. Fiyat her 1 TL düşürüldüğünde {m} bilet daha satılıyor. İndirimli bir gösteride {H} TL toplanmıştır. İndirimli fiyat, {p} sayısının yarısından fazla olduğuna göre bilet kaç TL'ye satılmıştır?",
          "A theatre sells {n} tickets per show at {p} TL. Each 1 TL price cut sells {m} more tickets. A discounted show took {H} TL, and the reduced price was more than half of {p} TL. What was the ticket price in TL?",
          "Ein Theater verkauft bei {p} TL je Vorstellung {n} Karten. Je 1 TL Preissenkung werden {m} Karten mehr verkauft. Eine ermäßigte Vorstellung brachte {H} TL ein; der Preis lag über der Hälfte von {p} TL. Wie hoch war er in TL?"),
        L3(["İndirim t TL: ({p} − t)({n} + {m}t) = {H}.", "Denklem: {m}t² − {=m*p-n}t + {=H-p*n} = 0.", "Fiyat koşulunu sağlayan kök t = {i}; fiyat {p} − {i} = {x} TL."],
          ["With a cut of t TL: ({p} − t)({n} + {m}t) = {H}.", "Equation: {m}t² − {=m*p-n}t + {=H-p*n} = 0.", "The root meeting the price condition is t = {i}; price {p} − {i} = {x} TL."],
          ["Bei t TL Rabatt: ({p} − t)({n} + {m}t) = {H}.", "Gleichung: {m}t² − {=m*p-n}t + {=H-p*n} = 0.", "Die passende Lösung ist t = {i}; Preis {p} − {i} = {x} TL."]),
        { unit: "TL", figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.rect(40, 26, 240, 74, "liq2"), f.rect(40, 26, 240, 74, "ln"), f.line(210, 26, 210, 100, "dash"), f.text(125, 48, L(f, "TİYATRO", "THEATRE", "THEATER"), { size: 14, cls: "b" }), f.text(125, 76, f.n(v.p) + " TL, " + f.n(v.n) + " " + L(f, "bilet", "tickets", "Karten"), { size: 12 }), f.text(245, 63, "−1 TL", { size: 12, cls: "b" }), f.text(245, 80, "+" + v.m, { size: 12, cls: "b" }), yaz(f, 160, 124, L(f, "hasılat: " + v.H + " TL", "takings: " + v.H + " TL", "Einnahmen: " + v.H + " TL"), { size: 12 }));
            return s;
          } }),
      KP({ a: { min: 4, max: 19 }, d: { min: 3, max: 11 }, P: "a * (a + d)", b: "a + d", x: "d * (2 * a + d)", d1: "d * d", d2: "2 * a + d", d3: "a * a + b * b", d4: "d * a" }, [],
        T("Biri diğerinden {d} fazla olan iki pozitif sayının çarpımı {P} eder. Büyük sayının karesi ile küçük sayının karesinin farkı kaçtır?",
          "Two positive numbers differ by {d} and their product is {P}. What is the difference between the squares of the larger and the smaller number?",
          "Zwei positive Zahlen unterscheiden sich um {d}, ihr Produkt ist {P}. Wie groß ist die Differenz der Quadrate der größeren und der kleineren Zahl?"),
        L3(["Küçük sayı k: k(k + {d}) = {P}, yani k² + {d}k − {P} = 0.", "Pozitif kök k = {a}, büyük sayı {b}.", "{b}² − {a}² = {x}."],
          ["Smaller number k: k(k + {d}) = {P}, so k² + {d}k − {P} = 0.", "Positive root k = {a}, larger number {b}.", "{b}² − {a}² = {x}."],
          ["Kleinere Zahl k: k(k + {d}) = {P}, also k² + {d}k − {P} = 0.", "Positive Lösung k = {a}, größere Zahl {b}.", "{b}² − {a}² = {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 130);
            kutu(f, s, 40, 30, 90, 40, "k", "liq2", 15); kutu(f, s, 190, 30, 90, 40, "k + " + v.d, "liq3", 15);
            s.add(f.text(160, 50, "×", { size: 18 }), f.arrow(160, 76, 160, 100, "ln"), yaz(f, 160, 115, f.n(v.P), { size: 16 }));
            return s;
          } }),
    ],
  });
})();
