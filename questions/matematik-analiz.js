// MATEMATİK · Limit, türev ve integral — AYT (grade 12) (#219).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız AYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-analiz.js bağımsız olarak limiti noktaya çok yakın değerlerle, türevi küçük farklarla,
// integrali ince dikdörtgenlerin toplamıyla sayısal olarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-analiz", grade: 12, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const S = (tr, en, de) => ({ tr, en, de });
  const KS = { kesir: true };

  // ---------- 1) Kolay: limit ----------
  add({
    id: "mat-ayt-limit", level: 1,
    ...K({ a: { min: -4, max: 5 }, b: { min: -6, max: 6 }, c: { min: -9, max: 9 }, x: "a * a + b * a + c", d1: "a * a + b * a", d2: "2 * a + b", d3: "a * a - b * a + c", d4: "a * a + b + c" },
      ["b != 0", "c != 0", "a != 0", "a != 1"],
      T("lim<sub>x→{a}</sub> ({poly:1,b,c}) limitinin değeri kaçtır?", "What is lim<sub>x→{a}</sub> ({poly:1,b,c})?", "Wie groß ist lim<sub>x→{a}</sub> ({poly:1,b,c})?"),
      S(["Polinomlar her yerde süreklidir; x yerine {a} yazılır.", "({a})² + ({b}) · ({a}) + ({c}) = {x}."], ["Polynomials are continuous; substitute x = {a}.", "({a})² + ({b}) · ({a}) + ({c}) = {x}."], ["Polynome sind stetig; setze x = {a} ein.", "({a})² + ({b}) · ({a}) + ({c}) = {x}."])),
    // Kurgular: polinom, iki kare farkı, çarpanlara ayırma, sonsuzda limit, köklü ifade
    scenarios: [
      {},
      K({ a: { min: 2, max: 12 }, A2: "a * a", x: "2 * a", d1: "a", d2: "0", d3: "A2", d4: "2 * a + 1" },
        [],
        T("(x² − {A2}) / (x − {a}) ifadesi x = {a} için tanımsızdır. x, {a} sayısına yaklaşırken bu ifade hangi değere yaklaşır?", "The expression (x² − {A2}) / (x − {a}) is not defined at x = {a}. Which value does it approach as x gets close to {a}?", "Der Ausdruck (x² − {A2}) / (x − {a}) ist bei x = {a} nicht definiert. Welchem Wert nähert er sich, wenn x gegen {a} geht?"),
        S(["Doğrudan yazınca 0/0 çıkar; x² − {A2} = (x − {a})(x + {a}).", "Sadeleşince x + {a}; x = {a} için {x}."], ["Direct substitution gives 0/0; x² − {A2} = (x − {a})(x + {a}).", "After cancelling: x + {a}; at x = {a} this is {x}."], ["Direktes Einsetzen ergibt 0/0; x² − {A2} = (x − {a})(x + {a}).", "Nach dem Kürzen: x + {a}; bei x = {a} ist das {x}."])),
      K({ r: { min: -5, max: 6 }, q: { min: -6, max: 6 }, b: "0 - r - q", c: "r * q", x: "r - q", d1: "r + q", d2: "q - r", d3: "0", d4: "r * q" },
        ["r != q", "r != 0", "q != 0"],
        T("lim<sub>x→{r}</sub> ({poly:1,b,c}) / (x {if:r>0|− {r}|+ {=0-r}}) limitinin değeri kaçtır?", "What is lim<sub>x→{r}</sub> ({poly:1,b,c}) / (x {if:r>0|− {r}|+ {=0-r}})?", "Wie groß ist lim<sub>x→{r}</sub> ({poly:1,b,c}) / (x {if:r>0|− {r}|+ {=0-r}})?"),
        S(["Pay (x − ({r}))(x − ({q})) olarak çarpanlarına ayrılır.", "Sadeleşince x − ({q}); x = {r} için {x}."], ["Factor the numerator: (x − ({r}))(x − ({q})).", "After cancelling: x − ({q}); at x = {r} this is {x}."], ["Zähler faktorisieren: (x − ({r}))(x − ({q})).", "Nach dem Kürzen: x − ({q}); bei x = {r} ist das {x}."])),
      K({ a: { min: 1, max: 9 }, p: { min: 2, max: 9 }, b: { min: -5, max: 5 }, x: "a / p", d1: "p / a", d2: "0", d3: "a", d4: "(a + b) / p" },
        ["a != p", "b != 0", "a % p != 0"],
        T("x sınırsız büyürken ({poly:a,b,1}) / ({poly:p,0,3}) ifadesi hangi sayıya yaklaşır?", "As x grows without bound, which number does ({poly:a,b,1}) / ({poly:p,0,3}) approach?", "Welcher Zahl nähert sich ({poly:a,b,1}) / ({poly:p,0,3}), wenn x über alle Grenzen wächst?"),
        S(["Pay ve paydanın dereceleri eşittir (2).", "Limit en yüksek dereceli terimlerin katsayıları oranıdır: {a}/{p} = {=x:k}."], ["Numerator and denominator have the same degree (2).", "The limit is the ratio of the leading coefficients: {a}/{p} = {=x:k}."], ["Zähler und Nenner haben denselben Grad (2).", "Der Grenzwert ist das Verhältnis der Leitkoeffizienten: {a}/{p} = {=x:k}."]),
        KS),
      K({ m: { min: 2, max: 9 }, A: "m * m", x: "1 / (2 * m)", d1: "1 / m", d2: "2 * m", d3: "0", d4: "1 / (2 * A)" },
        [],
        T("√x − {m} farkının x − {A} farkına oranı, x sayısı {A} sayısına yaklaştıkça hangi değere yaklaşır?", "As x approaches {A}, which value does the ratio of √x − {m} to x − {A} approach?", "Welchem Wert nähert sich das Verhältnis von √x − {m} zu x − {A}, wenn x gegen {A} geht?"),
        S(["x − {A} = (√x − {m})(√x + {m}).", "Sadeleşince 1 / (√x + {m}); x = {A} için 1/{=2*m} = {=x:k}."], ["x − {A} = (√x − {m})(√x + {m}).", "After cancelling: 1 / (√x + {m}); at x = {A} this is 1/{=2*m} = {=x:k}."], ["x − {A} = (√x − {m})(√x + {m}).", "Nach dem Kürzen: 1 / (√x + {m}); bei x = {A} ist das 1/{=2*m} = {=x:k}."]),
        KS),
    ],
  });

  // ---------- 2) Kolay: polinomun türevi ----------
  add({
    id: "mat-ayt-turev-polinom", level: 1,
    ...K({ a: { min: 1, max: 4 }, b: { min: -5, max: 5 }, c: { min: -6, max: 6 }, v: { min: -3, max: 3 }, x: "3 * a * v * v + 2 * b * v + c", d1: "a * v * v * v + b * v * v + c * v", d2: "3 * a * v * v + b * v + c", d3: "6 * a * v + 2 * b", d4: "3 * a * v + 2 * b + c" },
      ["b != 0", "c != 0", "v != 0", "v != 1"],
      T("f(x) = {poly:a,b,c,0} olduğuna göre f′({v}) kaçtır?", "Given f(x) = {poly:a,b,c,0}, what is f′({v})?", "Für f(x) = {poly:a,b,c,0}: Wie groß ist f′({v})?"),
      S(["f′(x) = {=3*a}x² + {=2*b}x + ({c}).", "f′({v}) = {=3*a} · {=v*v} + {=2*b} · ({v}) + ({c}) = {x}. (Sık hata: f({v}) hesaplamak.)"], ["f′(x) = {=3*a}x² + {=2*b}x + ({c}).", "f′({v}) = {=3*a} · {=v*v} + {=2*b} · ({v}) + ({c}) = {x}. (Common mistake: computing f({v}).)"], ["f′(x) = {=3*a}x² + {=2*b}x + ({c}).", "f′({v}) = {=3*a} · {=v*v} + {=2*b} · ({v}) + ({c}) = {x}. (Häufiger Fehler: f({v}) berechnen.)"])),
    // Kurgular: üçüncü derece, kare ifade, çarpım, zincir kuralı, türevin tanımı
    scenarios: [
      {},
      K({ a: { min: 2, max: 5 }, b: { min: -6, max: 6 }, v: { min: -3, max: 4 }, x: "2 * a * (a * v + b)", d1: "2 * (a * v + b)", d2: "(a * v + b) * (a * v + b)", d3: "2 * a * v", d4: "a * (a * v + b)" },
        ["b != 0", "a * v + b != 0"],
        T("f(x) = ({poly:a,b})² olduğuna göre f′({v}) kaçtır?", "Given f(x) = ({poly:a,b})², what is f′({v})?", "Für f(x) = ({poly:a,b})²: Wie groß ist f′({v})?"),
        S(["Zincir kuralı: f′(x) = 2({poly:a,b}) · {a}.", "f′({v}) = 2 · {=a*v+b} · {a} = {x}. (Sık hata: içteki türevi unutmak.)"], ["Chain rule: f′(x) = 2({poly:a,b}) · {a}.", "f′({v}) = 2 · {=a*v+b} · {a} = {x}. (Common mistake: forgetting the inner derivative.)"], ["Kettenregel: f′(x) = 2({poly:a,b}) · {a}.", "f′({v}) = 2 · {=a*v+b} · {a} = {x}. (Häufiger Fehler: innere Ableitung vergessen.)"])),
      K({ p: { min: -6, max: 6 }, q: { min: -6, max: 6 }, v: { min: -4, max: 5 }, x: "2 * v + p + q", d1: "(v + p) * (v + q)", d2: "v + p + q", d3: "2 * v + p * q", d4: "2 * v" },
        ["p != q", "p != 0", "q != 0"],
        T("f(x) = (x {if:p < 0|− {=0-p}|+ {p}})(x {if:q < 0|− {=0-q}|+ {q}}) olduğuna göre f′({v}) kaçtır?", "Given f(x) = (x {if:p < 0|− {=0-p}|+ {p}})(x {if:q < 0|− {=0-q}|+ {q}}), what is f′({v})?", "Für f(x) = (x {if:p < 0|− {=0-p}|+ {p}})(x {if:q < 0|− {=0-q}|+ {q}}): Wie groß ist f′({v})?"),
        S(["Çarpım kuralı: f′(x) = (x {if:q < 0|− {=0-q}|+ {q}}) + (x {if:p < 0|− {=0-p}|+ {p}}) = {poly:2,p+q}.", "f′({v}) = {x}."], ["Product rule: f′(x) = (x {if:q < 0|− {=0-q}|+ {q}}) + (x {if:p < 0|− {=0-p}|+ {p}}) = {poly:2,p+q}.", "f′({v}) = {x}."], ["Produktregel: f′(x) = (x {if:q < 0|− {=0-q}|+ {q}}) + (x {if:p < 0|− {=0-p}|+ {p}}) = {poly:2,p+q}.", "f′({v}) = {x}."])),
      K({ a: { values: [1, 2, 3] }, b: { min: -3, max: 3 }, n: { values: [3, 4] }, x: "n * a * pow(a + b, n - 1)", d1: "n * pow(a + b, n - 1)", d2: "pow(a + b, n)", d3: "n * a * pow(a + b, n)", d4: "a * pow(a + b, n - 1)" },
        ["b != 0", "a + b != 0", "a + b != 1"],
        T("Zincir kuralı kullanılarak ({poly:a,b})<sup>{n}</sup> fonksiyonunun x = 1 noktasındaki türevi hesaplanıyor. Sonuç kaçtır?", "Using the chain rule, the derivative of ({poly:a,b})<sup>{n}</sup> at x = 1 is computed. What is the result?", "Mit der Kettenregel wird die Ableitung von ({poly:a,b})<sup>{n}</sup> an der Stelle x = 1 berechnet. Wie groß ist sie?"),
        S(["f′(x) = {n} · ({poly:a,b})<sup>{=n-1}</sup> · {a}.", "x = 1: {n} · {=a+b}<sup>{=n-1}</sup> · {a} = {x}."], ["f′(x) = {n} · ({poly:a,b})<sup>{=n-1}</sup> · {a}.", "x = 1: {n} · {=a+b}<sup>{=n-1}</sup> · {a} = {x}."], ["f′(x) = {n} · ({poly:a,b})<sup>{=n-1}</sup> · {a}.", "x = 1: {n} · {=a+b}<sup>{=n-1}</sup> · {a} = {x}."])),
      K({ a: { min: -6, max: 8 }, c: { min: 1, max: 5 }, x: "2 * c * a", d1: "c * a * a", d2: "c * a", d3: "2 * a", d4: "2 * c * a + c" },
        ["a != 0", "c != 2"],
        T("f(x) = {c}x² için lim<sub>h→0</sub> (f({a} + h) − f({a})) / h limitinin değeri kaçtır?", "For f(x) = {c}x², what is lim<sub>h→0</sub> (f({a} + h) − f({a})) / h?", "Für f(x) = {c}x²: Wie groß ist lim<sub>h→0</sub> (f({a} + h) − f({a})) / h?"),
        S(["Bu limit, türevin tanımıdır: f′({a}).", "f′(x) = {=2*c}x ⇒ f′({a}) = {x}."], ["This limit is the definition of f′({a}).", "f′(x) = {=2*c}x ⇒ f′({a}) = {x}."], ["Dieser Grenzwert ist die Definition von f′({a}).", "f′(x) = {=2*c}x ⇒ f′({a}) = {x}."])),
    ],
  });

  // ---------- 3) Orta: teğet ----------
  add({
    id: "mat-ayt-teget", level: 2,
    ...K({ b: { min: -6, max: 6 }, c: { min: -6, max: 6 }, a: { min: -4, max: 4 }, x: "2 * a + b", d1: "a * a + b * a + c", d2: "2 * a", d3: "a + b", d4: "2 * a + b + c" },
      ["b != 0", "c != 0", "a != 0"],
      T("y = {poly:1,b,c} eğrisine x = {a} apsisli noktasından çizilen teğetin eğimi kaçtır?", "What is the slope of the tangent to y = {poly:1,b,c} at x = {a}?", "Welche Steigung hat die Tangente an y = {poly:1,b,c} bei x = {a}?"),
      S(["Teğetin eğimi o noktadaki türevdir: y′ = 2x + ({b}).", "y′({a}) = {x}."], ["The slope of the tangent is the derivative there: y′ = 2x + ({b}).", "y′({a}) = {x}."], ["Die Tangentensteigung ist die Ableitung dort: y′ = 2x + ({b}).", "y′({a}) = {x}."])),
    // Kurgular: eğim, teğetin y eksenini kestiği nokta, yatay teğet, verilen eğim, normal eğimi
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, c: { min: -5, max: 6 }, x: "c - a * a", d1: "c + a * a", d2: "c", d3: "2 * a", d4: "a * a + c - 2 * a" },
        ["c != 0"],
        T("y = {poly:1,0,c} eğrisine x = {a} noktasında çizilen teğet doğru y eksenini hangi ordinatlı noktada keser?", "The tangent to y = {poly:1,0,c} at x = {a} crosses the y axis at what y value?", "Die Tangente an y = {poly:1,0,c} bei x = {a} schneidet die y-Achse bei welchem y-Wert?"),
        S(["Değme noktası ({a}, {=a*a+c}); eğim 2 · {a} = {=2*a}.", "Teğet: y = {=2*a}x + n; {=a*a+c} = {=2*a*a} + n ⇒ n = {x}."], ["Point of contact ({a}, {=a*a+c}); slope 2 · {a} = {=2*a}.", "Tangent: y = {=2*a}x + n; {=a*a+c} = {=2*a*a} + n ⇒ n = {x}."], ["Berührpunkt ({a}, {=a*a+c}); Steigung 2 · {a} = {=2*a}.", "Tangente: y = {=2*a}x + n; {=a*a+c} = {=2*a*a} + n ⇒ n = {x}."])),
      K({ r: { min: -6, max: 6 }, c: { min: -9, max: 9 }, b: "0 - 2 * r", x: "r", d1: "0 - r", d2: "b", d3: "r * r", d4: "2 * r" },
        ["r != 0", "r != 1", "r != -1", "c != 0"],
        T("y = {poly:1,b,c} eğrisinin hangi apsisli noktasındaki teğeti x eksenine paraleldir?", "At what x value is the tangent to y = {poly:1,b,c} parallel to the x axis?", "An welcher Stelle x ist die Tangente an y = {poly:1,b,c} parallel zur x-Achse?"),
        S(["Yatay teğette eğim 0: y′ = 2x + ({b}) = 0.", "x = {x}."], ["A horizontal tangent has slope 0: y′ = 2x + ({b}) = 0.", "x = {x}."], ["Eine waagrechte Tangente hat Steigung 0: y′ = 2x + ({b}) = 0.", "x = {x}."])),
      K({ a: { values: [1, 2, 3] }, t: { min: -4, max: 5 }, m: "2 * a * t", x: "t", d1: "m", d2: "0 - t", d3: "m / 2", d4: "t + 1" },
        ["t != 0", "a != 1"],
        T("y = {a}x² eğrisinin eğimi {m} olan teğetinin değme noktasının apsisi kaçtır?", "The tangent to y = {a}x² has slope {m}. What is the x coordinate of its point of contact?", "Die Tangente an y = {a}x² hat die Steigung {m}. Welche x-Koordinate hat der Berührpunkt?"),
        S(["y′ = {=2*a}x.", "{=2*a}x = {m} ⇒ x = {x}."], ["y′ = {=2*a}x.", "{=2*a}x = {m} ⇒ x = {x}."], ["y′ = {=2*a}x.", "{=2*a}x = {m} ⇒ x = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: -4, max: 4 }, m: "2 * a + b", x: "0 - 1 / m", d1: "1 / m", d2: "0 - m", d3: "m", d4: "0 - 1 / (m + 1)" },
        ["m != 0", "m != 1", "m != -1", "b != 0", "m + 1 != 0"],
        T("y = {poly:1,b,0} eğrisine x = {a} noktasında çizilen normalin (teğete dik doğrunun) eğimi kaçtır?", "What is the slope of the normal (the line perpendicular to the tangent) to y = {poly:1,b,0} at x = {a}?", "Welche Steigung hat die Normale (senkrecht zur Tangente) an y = {poly:1,b,0} bei x = {a}?"),
        S(["Teğetin eğimi: 2 · {a} + ({b}) = {m}.", "Dik doğruların eğimleri çarpımı −1: normalin eğimi {=x:k}."], ["Tangent slope: 2 · {a} + ({b}) = {m}.", "Perpendicular slopes multiply to −1: normal slope {=x:k}."], ["Tangentensteigung: 2 · {a} + ({b}) = {m}.", "Senkrechte Steigungen ergeben multipliziert −1: Normalensteigung {=x:k}."]),
        KS),
    ],
  });

  // ---------- 4) Orta: maksimum ve minimum ----------
  add({
    id: "mat-ayt-ekstremum", level: 2,
    ...K({ a: { min: 1, max: 4 }, A2: "3 * a * a", x: "2 * a * a * a", d1: "0 - 2 * a * a * a", d2: "a", d3: "a * a * a", d4: "4 * a * a * a" },
      [],
      T("f(x) = x³ − {A2}x fonksiyonunun yerel maksimum değeri kaçtır?", "What is the local maximum value of f(x) = x³ − {A2}x?", "Welchen lokalen Maximalwert hat f(x) = x³ − {A2}x?"),
      S(["f′(x) = 3x² − {A2} = 0 ⇒ x = ±{a}.", "f′ önce pozitif sonra negatif olduğu için x = −{a} yerel maksimum: f(−{a}) = {x}."], ["f′(x) = 3x² − {A2} = 0 ⇒ x = ±{a}.", "f′ changes from + to − at x = −{a}, a local maximum: f(−{a}) = {x}."], ["f′(x) = 3x² − {A2} = 0 ⇒ x = ±{a}.", "f′ wechselt bei x = −{a} von + nach −: lokales Maximum f(−{a}) = {x}."])),
    // Kurgular: kübik yerel maksimum, parabol maksimumu, yerel minimum apsisi, en büyük alan, en büyük çarpım
    scenarios: [
      {},
      K({ p: { min: 1, max: 8 }, q: { min: -5, max: 10 }, b: "2 * p", x: "p * p + q", d1: "q", d2: "p", d3: "2 * p * p + q", d4: "p * p" },
        ["q != 0"],
        T("f(x) = {poly:-1,b,q} fonksiyonunun alabileceği en büyük değer kaçtır?", "What is the greatest value of f(x) = {poly:-1,b,q}?", "Welchen größten Wert nimmt f(x) = {poly:-1,b,q} an?"),
        S(["f′(x) = −2x + {b} = 0 ⇒ x = {p}.", "f({p}) = −{=p*p} + {=b*p} + ({q}) = {x}."], ["f′(x) = −2x + {b} = 0 ⇒ x = {p}.", "f({p}) = −{=p*p} + {=b*p} + ({q}) = {x}."], ["f′(x) = −2x + {b} = 0 ⇒ x = {p}.", "f({p}) = −{=p*p} + {=b*p} + ({q}) = {x}."])),
      K({ p: { min: -4, max: 2 }, e: { values: [2, 4, 6] }, q: "p + e", B: "0 - 3 * (p + q) / 2", C: "3 * p * q", x: "q", d1: "p", d2: "p + q", d3: "0 - q", d4: "q + 1" },
        ["p != 0", "q != 0", "B != 0"],
        T("f(x) = {poly:1,B,C,0} fonksiyonunun yerel minimum noktasının apsisi kaçtır?", "At what x does f(x) = {poly:1,B,C,0} have its local minimum?", "An welcher Stelle x hat f(x) = {poly:1,B,C,0} sein lokales Minimum?"),
        S(["f′(x) = 3x² + ({=2*B})x + ({C}) = 3(x − ({p}))(x − ({q})).", "Başkatsayı pozitif: önce maksimum ({p}), sonra minimum ({q}). Cevap {x}."], ["f′(x) = 3x² + ({=2*B})x + ({C}) = 3(x − ({p}))(x − ({q})).", "Positive leading coefficient: first a maximum ({p}), then a minimum ({q}). Answer {x}."], ["f′(x) = 3x² + ({=2*B})x + ({C}) = 3(x − ({p}))(x − ({q})).", "Positiver Leitkoeffizient: erst Maximum ({p}), dann Minimum ({q}). Antwort {x}."])),
      K({ P: { values: [20, 24, 28, 32, 36, 40, 48, 60] }, x: "(P / 4) * (P / 4)", d1: "(P / 2) * (P / 2)", d2: "P * P / 8", d3: "(P / 4) * (P / 4 + 1)", d4: "P" },
        [],
        T("Çevresi {P} m olacak dikdörtgen biçiminde bir bahçe yapılacak. Bahçenin alanı en çok kaç m² olabilir?", "A rectangular garden will have a perimeter of {P} m. What is the largest possible area in m²?", "Ein rechteckiger Garten soll den Umfang {P} m haben. Wie groß kann seine Fläche höchstens sein, in m²?"),
        S(["Kenarlar x ve {=P/2} − x: A(x) = x({=P/2} − x).", "A′(x) = {=P/2} − 2x = 0 ⇒ x = {=P/4}; en büyük alan {x} m² (kare)."], ["Sides x and {=P/2} − x: A(x) = x({=P/2} − x).", "A′(x) = {=P/2} − 2x = 0 ⇒ x = {=P/4}; largest area {x} m² (a square)."], ["Seiten x und {=P/2} − x: A(x) = x({=P/2} − x).", "A′(x) = {=P/2} − 2x = 0 ⇒ x = {=P/4}; größte Fläche {x} m² (ein Quadrat)."]),
        { unit: "m²" }),
      K({ s: { values: [10, 12, 14, 16, 18, 20, 24, 30] }, x: "s * s / 4", d1: "s * s / 2", d2: "s", d3: "(s / 2 - 1) * (s / 2 + 1)", d4: "s * s" },
        [],
        T("Toplamları {s} olan iki gerçek sayının çarpımı en çok kaç olabilir?", "Two real numbers add up to {s}. What is the largest possible product?", "Zwei reelle Zahlen haben die Summe {s}. Wie groß kann ihr Produkt höchstens sein?"),
        S(["Sayılar x ve {s} − x: Ç(x) = x({s} − x).", "Ç′(x) = {s} − 2x = 0 ⇒ x = {=s/2}; en büyük çarpım {x}."], ["Numbers x and {s} − x: P(x) = x({s} − x).", "P′(x) = {s} − 2x = 0 ⇒ x = {=s/2}; largest product {x}."], ["Zahlen x und {s} − x: P(x) = x({s} − x).", "P′(x) = {s} − 2x = 0 ⇒ x = {=s/2}; größtes Produkt {x}."])),
    ],
  });

  // ---------- 5) Kolay: belirsiz integral ----------
  add({
    id: "mat-ayt-integral-belirsiz", level: 1, grade: 11, // Maarif 12. sınıf programında yok: 12. sınıf listesine girmez, yalnız AYT
    ...K({ a: { values: [2, 4, 6] }, b: { min: -5, max: 6 }, v: { min: 1, max: 5 }, x: "a * v * v / 2 + b * v", d1: "a * v + b", d2: "a * v * v + b * v", d3: "a", d4: "a * v * v / 2 + b" },
      ["b != 0"],
      T("F(x) = ∫ ({poly:a,b}) dx ve F(0) = 0 olduğuna göre F({v}) kaçtır?", "If F(x) = ∫ ({poly:a,b}) dx and F(0) = 0, what is F({v})?", "Ist F(x) = ∫ ({poly:a,b}) dx mit F(0) = 0, wie groß ist F({v})?"),
      S(["F(x) = {=a/2}x² + ({b})x + C; F(0) = 0 ⇒ C = 0.", "F({v}) = {=a/2} · {=v*v} + ({b}) · {v} = {x}."], ["F(x) = {=a/2}x² + ({b})x + C; F(0) = 0 ⇒ C = 0.", "F({v}) = {=a/2} · {=v*v} + ({b}) · {v} = {x}."], ["F(x) = {=a/2}x² + ({b})x + C; F(0) = 0 ⇒ C = 0.", "F({v}) = {=a/2} · {=v*v} + ({b}) · {v} = {x}."])),
    // Kurgular: doğrusal integrand, sabiti bulma, türevi verilen fonksiyon, kuvvet kuralı, hızdan konum
    scenarios: [
      {},
      K({ k: { min: -5, max: 6 }, x: "8 + k - 1", d1: "8 + k", d2: "12 + k", d3: "k + 1", d4: "8" },
        ["k != 0", "k != 1"],
        T("F, 3x² fonksiyonunun bir ilkelidir ve F(1) = {k}. Buna göre F(2) kaçtır?", "F is an antiderivative of 3x² with F(1) = {k}. What is F(2)?", "F ist eine Stammfunktion von 3x² mit F(1) = {k}. Wie groß ist F(2)?"),
        S(["F(x) = x³ + C; F(1) = 1 + C = {k} ⇒ C = {=k-1}.", "F(2) = 8 + ({=k-1}) = {x}."], ["F(x) = x³ + C; F(1) = 1 + C = {k} ⇒ C = {=k-1}.", "F(2) = 8 + ({=k-1}) = {x}."], ["F(x) = x³ + C; F(1) = 1 + C = {k} ⇒ C = {=k-1}.", "F(2) = 8 + ({=k-1}) = {x}."])),
      K({ b: { min: -5, max: 5 }, c: { min: -6, max: 6 }, v: { min: 1, max: 5 }, x: "v * v + b * v + c", d1: "2 * v + b", d2: "v * v + b * v", d3: "v * v + c", d4: "2 * v + b + c" },
        ["b != 0", "c != 0"],
        T("Bir f fonksiyonunun grafiğinin her noktadaki eğimi 2x + ({b}) ile veriliyor ve grafik (0, {c}) noktasından geçiyor. f({v}) kaçtır?", "The slope of the graph of f at every point is 2x + ({b}), and the graph passes through (0, {c}). What is f({v})?", "Die Steigung des Graphen von f ist überall 2x + ({b}), und der Graph geht durch (0, {c}). Wie groß ist f({v})?"),
        S(["f(x) = x² + ({b})x + C; f(0) = C = {c}.", "f({v}) = {=v*v} + ({=b*v}) + ({c}) = {x}."], ["f(x) = x² + ({b})x + C; f(0) = C = {c}.", "f({v}) = {=v*v} + ({=b*v}) + ({c}) = {x}."], ["f(x) = x² + ({b})x + C; f(0) = C = {c}.", "f({v}) = {=v*v} + ({=b*v}) + ({c}) = {x}."])),
      K({ n: { min: 2, max: 6 }, N1: "n + 1", x: "pow(2, n + 1)", d1: "pow(2, n)", d2: "N1 * pow(2, n)", d3: "pow(2, n + 1) / N1", d4: "pow(2, n + 2)" },
        [],
        T("{N1}x<sup>{n}</sup> fonksiyonunun orijinden geçen ilkelinin x = 2 noktasındaki değeri kaçtır?", "The antiderivative of {N1}x<sup>{n}</sup> passes through the origin. What is its value at x = 2?", "Die Stammfunktion von {N1}x<sup>{n}</sup> geht durch den Ursprung. Welchen Wert hat sie bei x = 2?"),
        S(["Kuvvet kuralı: ∫ {N1}x<sup>{n}</sup> dx = x<sup>{N1}</sup> + C; C = 0.", "F(2) = 2<sup>{N1}</sup> = {x}."], ["Power rule: ∫ {N1}x<sup>{n}</sup> dx = x<sup>{N1}</sup> + C; C = 0.", "F(2) = 2<sup>{N1}</sup> = {x}."], ["Potenzregel: ∫ {N1}x<sup>{n}</sup> dx = x<sup>{N1}</sup> + C; C = 0.", "F(2) = 2<sup>{N1}</sup> = {x}."]),
        KS),
      K({ a: { values: [2, 4, 6, 8, 10] }, Tt: { min: 2, max: 8 }, x: "a * Tt * Tt / 2", d1: "a * Tt", d2: "a * Tt * Tt", d3: "a * Tt / 2", d4: "a * Tt * Tt / 2 + a" },
        [],
        T("Duran bir aracın hızı t saniye sonra v(t) = {a}t m/s oluyor. Araç ilk {Tt} saniyede kaç m yol alır? (Konum, hızın integralidir.)", "A car starting from rest has speed v(t) = {a}t m/s after t seconds. How far does it go in the first {Tt} seconds? (Position is the integral of speed.)", "Ein Auto fährt aus dem Stand an und hat nach t Sekunden v(t) = {a}t m/s. Wie weit fährt es in den ersten {Tt} Sekunden? (Der Ort ist das Integral der Geschwindigkeit.)"),
        S(["x(t) = ∫ {a}t dt = {=a/2}t² (başlangıçta 0).", "x({Tt}) = {=a/2} · {=Tt*Tt} = {x} m."], ["x(t) = ∫ {a}t dt = {=a/2}t² (starting at 0).", "x({Tt}) = {=a/2} · {=Tt*Tt} = {x} m."], ["x(t) = ∫ {a}t dt = {=a/2}t² (Start bei 0).", "x({Tt}) = {=a/2} · {=Tt*Tt} = {x} m."]),
        { unit: "m" }),
    ],
  });

  // ---------- 6) Orta: belirli integral ----------
  add({
    id: "mat-ayt-integral-belirli", level: 2, grade: 11, // Maarif 12. sınıf programında yok: 12. sınıf listesine girmez, yalnız AYT
    ...K({ a: { min: 2, max: 12 }, x: "a * a", d1: "2 * a", d2: "a * a / 2", d3: "a * a * 2", d4: "a" },
      [],
      T("2x fonksiyonunun 0 ile {a} arasındaki belirli integrali kaçtır?", "What is the definite integral of 2x from 0 to {a}?", "Wie groß ist das bestimmte Integral von 2x von 0 bis {a}?"),
      S(["∫ 2x dx = x².", "{a}² − 0² = {x}."], ["∫ 2x dx = x².", "{a}² − 0² = {x}."], ["∫ 2x dx = x².", "{a}² − 0² = {x}."]),
      KS),
    // Kurgular: 2x, 3x², doğrusal, parabol altında alan, azalan doğru
    scenarios: [
      {},
      K({ p: { min: 0, max: 3 }, e: { min: 1, max: 3 }, q: "p + e", x: "q * q * q - p * p * p", d1: "q * q * q", d2: "3 * (q * q - p * p)", d3: "q * q * q + p * p * p", d4: "pow(q - p, 3)" },
        ["p != 0"],
        T("∫<sub>{p}</sub><sup>{q}</sup> 3x² dx integralinin değeri kaçtır?", "What is ∫<sub>{p}</sub><sup>{q}</sup> 3x² dx?", "Wie groß ist ∫<sub>{p}</sub><sup>{q}</sup> 3x² dx?"),
        S(["∫ 3x² dx = x³.", "{q}³ − {p}³ = {=q*q*q} − {=p*p*p} = {x}."], ["∫ 3x² dx = x³.", "{q}³ − {p}³ = {=q*q*q} − {=p*p*p} = {x}."], ["∫ 3x² dx = x³.", "{q}³ − {p}³ = {=q*q*q} − {=p*p*p} = {x}."])),
      K({ p: { min: -3, max: 2 }, e: { min: 1, max: 4 }, q: "p + e", c: { min: -4, max: 5 }, x: "q * q - p * p + c * (q - p)", d1: "q * q - p * p", d2: "2 * (q - p) + c", d3: "q * q + p * p + c * (q - p)", d4: "q * q - p * p + c" },
        ["c != 0", "p != 0"],
        T("∫<sub>{p}</sub><sup>{q}</sup> ({poly:2,c}) dx integralinin değeri kaçtır?", "What is ∫<sub>{p}</sub><sup>{q}</sup> ({poly:2,c}) dx?", "Wie groß ist ∫<sub>{p}</sub><sup>{q}</sup> ({poly:2,c}) dx?"),
        S(["Bir ilkel: x² + ({c})x.", "({=q*q} + {=c*q}) − ({=p*p} + {=c*p}) = {x}."], ["An antiderivative: x² + ({c})x.", "({=q*q} + {=c*q}) − ({=p*p} + {=c*p}) = {x}."], ["Eine Stammfunktion: x² + ({c})x.", "({=q*q} + {=c*q}) − ({=p*p} + {=c*p}) = {x}."])),
      K({ a: { values: [3, 6, 9] }, x: "a * a * a / 3", d1: "a * a * a", d2: "a * a / 2", d3: "a * a", d4: "a * a * a / 2" },
        ["d4 * 2 == round(d4 * 2)"],
        T("y = x² eğrisi, x ekseni ve x = {a} doğrusu arasında kalan bölgenin alanı kaç birimkaredir?", "What is the area of the region between the curve y = x², the x axis and the line x = {a}, in square units?", "Wie groß ist die Fläche zwischen der Kurve y = x², der x-Achse und der Geraden x = {a}?"),
        S(["Alan = ∫<sub>0</sub><sup>{a}</sup> x² dx = x³ / 3 (0'dan {a} sayısına).", "{=a*a*a} / 3 = {x}."], ["Area = ∫<sub>0</sub><sup>{a}</sup> x² dx = x³ / 3 (from 0 to {a}).", "{=a*a*a} / 3 = {x}."], ["Fläche = ∫<sub>0</sub><sup>{a}</sup> x² dx = x³ / 3 (von 0 bis {a}).", "{=a*a*a} / 3 = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: 6, max: 14 }, x: "a * b - a * a", d1: "a * b", d2: "a * b - 2 * a * a", d3: "b - 2 * a", d4: "a * b - a * a / 2" },
        ["b > 2 * a"],
        T("Fren yapan bir aracın hızı t saniye sonra v(t) = {b} − 2t m/s oluyor. Araç ilk {a} saniyede kaç m yol alır?", "A braking car has speed v(t) = {b} − 2t m/s after t seconds. How far does it travel in the first {a} seconds?", "Ein bremsendes Auto hat nach t Sekunden v(t) = {b} − 2t m/s. Wie weit fährt es in den ersten {a} Sekunden?"),
        S(["Bir ilkel: {b}x − x².", "{=a*b} − {=a*a} = {x}."], ["An antiderivative: {b}x − x².", "{=a*b} − {=a*a} = {x}."], ["Eine Stammfunktion: {b}x − x².", "{=a*b} − {=a*a} = {x}."]),
        { kesir: true, unit: "m" }),
    ],
  });

  // ---------- 7) Orta: türevin uygulamaları ----------
  add({
    id: "mat-ayt-turev-uygulama", level: 2,
    ...K({ p: { min: 1, max: 6 }, Tt: { min: 1, max: 6 }, x: "3 * Tt * Tt - 2 * p * Tt", d1: "Tt * Tt * Tt - p * Tt * Tt", d2: "6 * Tt - 2 * p", d3: "3 * Tt * Tt - p * Tt", d4: "3 * Tt * Tt" },
      ["x != 0"],
      T("Bir parçacığın t saniyedeki konumu x(t) = t³ − {if:p == 1||{p}}t² metredir. t = {Tt} anındaki hızı kaç m/s olur?", "A particle's position at time t is x(t) = t³ − {if:p == 1||{p}}t² metres. What is its velocity at t = {Tt}, in m/s?", "Ein Teilchen hat zur Zeit t den Ort x(t) = t³ − {if:p == 1||{p}}t² Meter. Wie groß ist seine Geschwindigkeit bei t = {Tt} in m/s?"),
      S(["Hız konumun türevidir: v(t) = 3t² − {=2*p}t.", "v({Tt}) = {=3*Tt*Tt} − {=2*p*Tt} = {x} m/s."], ["Velocity is the derivative of position: v(t) = 3t² − {=2*p}t.", "v({Tt}) = {=3*Tt*Tt} − {=2*p*Tt} = {x} m/s."], ["Geschwindigkeit ist die Ableitung des Ortes: v(t) = 3t² − {=2*p}t.", "v({Tt}) = {=3*Tt*Tt} − {=2*p*Tt} = {x} m/s."]),
      { unit: "m/s" }),
    // Kurgular: hız, ivme, marjinal maliyet, küpün hacim değişimi, azalan aralık
    scenarios: [
      {},
      K({ p: { min: 1, max: 9 }, Tt: { min: 1, max: 6 }, x: "6 * Tt - 2 * p", d1: "3 * Tt * Tt - 2 * p * Tt", d2: "6 * Tt", d3: "3 * Tt - 2 * p", d4: "6 * Tt - p" },
        ["x != 0"],
        T("Konumu x(t) = t³ − {if:p == 1||{p}}t² metre olan bir parçacığın t = {Tt} anındaki ivmesi kaç m/s² olur?", "A particle has position x(t) = t³ − {if:p == 1||{p}}t² metres. What is its acceleration at t = {Tt}, in m/s²?", "Ein Teilchen hat den Ort x(t) = t³ − {if:p == 1||{p}}t² Meter. Wie groß ist seine Beschleunigung bei t = {Tt} in m/s²?"),
        S(["v(t) = 3t² − {=2*p}t; ivme hızın türevi: a(t) = 6t − {=2*p}.", "a({Tt}) = {x} m/s²."], ["v(t) = 3t² − {=2*p}t; acceleration is its derivative: a(t) = 6t − {=2*p}.", "a({Tt}) = {x} m/s²."], ["v(t) = 3t² − {=2*p}t; Beschleunigung ist deren Ableitung: a(t) = 6t − {=2*p}.", "a({Tt}) = {x} m/s²."]),
        { unit: "m/s²" }),
      K({ b: { min: 2, max: 20 }, c: { values: [100, 200, 500] }, v: { min: 5, max: 30 }, x: "2 * v + b", d1: "v * v + b * v + c", d2: "2 * v", d3: "v + b", d4: "2 * v + b + c" },
        [],
        T("Bir atölyede x ürünün toplam maliyeti C(x) = x² + {b}x + {c} TL. Üretim x = {v} iken marjinal maliyet C′({v}) kaç TL olur?", "A workshop's total cost for x items is C(x) = x² + {b}x + {c} TL. At x = {v}, what is the marginal cost C′({v}) in TL?", "Die Gesamtkosten einer Werkstatt für x Stück sind C(x) = x² + {b}x + {c} TL. Wie hoch sind bei x = {v} die Grenzkosten C′({v}) in TL?"),
        S(["C′(x) = 2x + {b}.", "C′({v}) = {=2*v} + {b} = {x} TL."], ["C′(x) = 2x + {b}.", "C′({v}) = {=2*v} + {b} = {x} TL."], ["C′(x) = 2x + {b}.", "C′({v}) = {=2*v} + {b} = {x} TL."]),
        { unit: "TL" }),
      K({ a: { min: 2, max: 12 }, x: "3 * a * a", d1: "a * a * a", d2: "6 * a * a", d3: "3 * a", d4: "2 * a * a" },
        [],
        T("Bir küpün hacmi V(a) = a³ ayrıta bağlıdır. Ayrıt a = {a} cm iken hacmin ayrıta göre değişim hızı V′({a}) kaçtır?", "A cube's volume V(a) = a³ depends on its edge. When a = {a} cm, what is the rate of change V′({a})?", "Das Würfelvolumen V(a) = a³ hängt von der Kante ab. Wie groß ist bei a = {a} cm die Änderungsrate V′({a})?"),
        S(["V′(a) = 3a².", "V′({a}) = 3 · {=a*a} = {x}."], ["V′(a) = 3a².", "V′({a}) = 3 · {=a*a} = {x}."], ["V′(a) = 3a².", "V′({a}) = 3 · {=a*a} = {x}."])),
      K({ p: { min: 2, max: 9 }, b: "2 * p", x: "p", d1: "b", d2: "0 - p", d3: "p * p", d4: "p + 1" },
        [],
        T("f(x) = x² − {b}x fonksiyonu, x ≤ k olan bütün x değerlerinde azalandır. k en çok kaç olabilir?", "f(x) = x² − {b}x is decreasing for all x with x ≤ k. What is the largest possible k?", "f(x) = x² − {b}x ist für alle x mit x ≤ k fallend. Wie groß kann k höchstens sein?"),
        S(["f′(x) = 2x − {b}; f′(x) ≤ 0 ⇔ x ≤ {p}.", "k en çok {x}."], ["f′(x) = 2x − {b}; f′(x) ≤ 0 ⇔ x ≤ {p}.", "k is at most {x}."], ["f′(x) = 2x − {b}; f′(x) ≤ 0 ⇔ x ≤ {p}.", "k ist höchstens {x}."])),
    ],
  });

  // ---------- 8) Zor: süreklilik ve parametreli limit ----------
  add({
    id: "mat-ayt-sureklilik", level: 3,
    ...K({ a: { min: 2, max: 10 }, A2: "a * a", x: "2 * a", d1: "a", d2: "A2", d3: "0", d4: "2 * a + 1" },
      [],
      T("x ≠ {a} için f(x) = (x² − {A2}) / (x − {a}) ve f({a}) = k olarak tanımlanıyor. f fonksiyonu x = {a} noktasında sürekli ise k kaçtır?",
        "f(x) = (x² − {A2}) / (x − {a}) for x ≠ {a}, and f({a}) = k. If f is continuous at x = {a}, what is k?",
        "f(x) = (x² − {A2}) / (x − {a}) für x ≠ {a} und f({a}) = k. Wenn f bei x = {a} stetig ist, wie groß ist k?"),
      S(["Süreklilik için k, x → {a} limitine eşit olmalı.", "Limit: x + {a} → {x}. k = {x}."], ["For continuity k must equal the limit as x → {a}.", "Limit: x + {a} → {x}. So k = {x}."], ["Für Stetigkeit muss k gleich dem Grenzwert für x → {a} sein.", "Grenzwert: x + {a} → {x}. Also k = {x}."])),
    // Kurgular: kaldırılabilir süreksizlik, parçalı fonksiyon, parametreli limit, küp farkı, türevin tanımı (küp)
    scenarios: [
      {},
      K({ p: { min: 1, max: 4 }, a: { min: -3, max: 4 }, x: "p * p - a * p", d1: "p * p", d2: "a * p", d3: "p * p + a * p", d4: "p - a" },
        ["a != 0", "a != p"],
        T("f(x), x değeri {p} sayısından küçükken {if:abs(a) == 1|{if:a < 0|−|}|{a}}x + b, {p} ve sonrasında x² olarak tanımlanıyor. f her yerde sürekli ise b kaçtır?",
          "f(x) is {if:abs(a) == 1|{if:a < 0|−|}|{a}}x + b while x is less than {p}, and x² from {p} on. If f is continuous everywhere, what is b?",
          "f(x) ist {if:abs(a) == 1|{if:a < 0|−|}|{a}}x + b für x kleiner als {p} und x² ab {p}. Wenn f überall stetig ist, wie groß ist b?"),
        S(["x = {p} noktasında iki parça buluşmalı: {a} · {p} + b = {p}².", "b = {=p*p} − ({=a*p}) = {x}."], ["The pieces must meet at x = {p}: {a} · {p} + b = {p}².", "b = {=p*p} − ({=a*p}) = {x}."], ["Die Teile müssen sich bei x = {p} treffen: {a} · {p} + b = {p}².", "b = {=p*p} − ({=a*p}) = {x}."])),
      K({ r: { values: [1, 2, 3] }, s: { min: -5, max: 5 }, m: "0 - r - s", n: "r * s", x: "m", d1: "r - s", d2: "0 - m", d3: "n", d4: "m + r" },
        ["s != 0", "s != r", "m != 0"],
        T("lim<sub>x→{r}</sub> (x² + mx {if:n>0|+ {n}|− {=0-n}}) / (x − {r}) limiti bir gerçek sayı ise m kaçtır?", "If lim<sub>x→{r}</sub> (x² + mx {if:n>0|+ {n}|− {=0-n}}) / (x − {r}) is a real number, what is m?", "Wenn lim<sub>x→{r}</sub> (x² + mx {if:n>0|+ {n}|− {=0-n}}) / (x − {r}) eine reelle Zahl ist, wie groß ist m?"),
        S(["Payda 0 olurken limitin sonlu olması için pay da x = {r} iken 0 olmalı.", "{=r*r} + {r}m + ({n}) = 0 ⇒ m = {x}."], ["The denominator goes to 0, so for a finite limit the numerator must vanish at x = {r}.", "{=r*r} + {r}m + ({n}) = 0 ⇒ m = {x}."], ["Der Nenner geht gegen 0; für einen endlichen Grenzwert muss der Zähler bei x = {r} null sein.", "{=r*r} + {r}m + ({n}) = 0 ⇒ m = {x}."])),
      K({ a: { min: 2, max: 6 }, A3: "a * a * a", x: "3 * a * a", d1: "a * a", d2: "A3", d3: "2 * a * a", d4: "3 * a" },
        [],
        T("lim<sub>x→{a}</sub> (x³ − {A3}) / (x − {a}) limitinin değeri kaçtır?", "What is lim<sub>x→{a}</sub> (x³ − {A3}) / (x − {a})?", "Wie groß ist lim<sub>x→{a}</sub> (x³ − {A3}) / (x − {a})?"),
        S(["İki küp farkı: x³ − {A3} = (x − {a})(x² + {a}x + {=a*a}).", "Sadeleşince x = {a} için {=a*a} + {=a*a} + {=a*a} = {x}."], ["Difference of cubes: x³ − {A3} = (x − {a})(x² + {a}x + {=a*a}).", "After cancelling, at x = {a}: {=a*a} + {=a*a} + {=a*a} = {x}."], ["Differenz von Kuben: x³ − {A3} = (x − {a})(x² + {a}x + {=a*a}).", "Nach dem Kürzen bei x = {a}: {=a*a} + {=a*a} + {=a*a} = {x}."])),
      K({ a: { min: -4, max: 5 }, c: { min: 1, max: 3 }, x: "3 * c * a * a", d1: "c * a * a * a", d2: "3 * a * a", d3: "2 * c * a", d4: "3 * c * a" },
        ["a != 0", "a != 1"],
        T("f(x) = {c}x³ fonksiyonu için lim<sub>h→0</sub> (f({a} + h) − f({a})) / h limitinin değeri kaçtır?", "For f(x) = {c}x³, what is lim<sub>h→0</sub> (f({a} + h) − f({a})) / h?", "Für f(x) = {c}x³: Wie groß ist lim<sub>h→0</sub> (f({a} + h) − f({a})) / h?"),
        S(["Bu, f′({a}) değeridir.", "f′(x) = {=3*c}x² ⇒ f′({a}) = {=3*c} · {=a*a} = {x}."], ["This is f′({a}).", "f′(x) = {=3*c}x² ⇒ f′({a}) = {=3*c} · {=a*a} = {x}."], ["Das ist f′({a}).", "f′(x) = {=3*c}x² ⇒ f′({a}) = {=3*c} · {=a*a} = {x}."])),
    ],
  });
})();
