// MATEMATİK · Limit, türev ve integral 3 — AYT (grade 12) (#241).
// İkinci türev ve büküm, değişken değiştirme ile integral, sağdan-soldan limit ve parçalı fonksiyonlar,
// türevden fonksiyon bulma (ters türev ve başlangıç koşulu), Riemann toplamı.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-analiz3.js bağımsız olarak türevi küçük farklarla, integrali Simpson toplamıyla,
// limiti noktaya çok yakın değerlerle, toplamları terim terim sayısal olarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-analiz", grade: 12, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const KS = { kesir: true };

  // ---------- 1) Orta: ikinci türev ve büküm noktası ----------
  add({
    id: "mat-ayt-ikinci-turev", level: 2, grade: 11, // Maarif 12. sınıf programında yok: 12. sınıf listesine girmez, yalnız AYT
    ...K({ a: { min: 1, max: 4 }, b: { min: -6, max: 6 }, c: { min: -9, max: 9 }, k: { min: -3, max: 3 }, x: "6 * a * k + 2 * b", d1: "3 * a * k * k + 2 * b * k + c", d2: "6 * a * k", d3: "6 * a + 2 * b", d4: "3 * a * k + 2 * b" },
      ["b != 0", "c != 0", "k != 0", "k != 1"],
      T("f(x) = {poly:a,b,c,0} olduğuna göre f″({k}) kaçtır?",
        "f(x) = {poly:a,b,c,0}. What is f″({k})?",
        "f(x) = {poly:a,b,c,0}. Wie groß ist f″({k})?"),
      S(["f′(x) = {poly:3*a,2*b,c}.", "f″(x) = {poly:6*a,2*b}.", "f″({k}) = {=6*a} · ({k}) + ({=2*b}) = {x}. (Sık hata: f′({k}) vermek.)"],
        ["f′(x) = {poly:3*a,2*b,c}.", "f″(x) = {poly:6*a,2*b}.", "f″({k}) = {=6*a} · ({k}) + ({=2*b}) = {x}. (Common mistake: giving f′({k}).)"],
        ["f′(x) = {poly:3*a,2*b,c}.", "f″(x) = {poly:6*a,2*b}.", "f″({k}) = {=6*a} · ({k}) + ({=2*b}) = {x}. (Häufiger Fehler: f′({k}) angeben.)"])),
    // Kurgular: ikinci türevin değeri, büküm noktasının apsisi, konkavlık aralığı, büküm noktasının ordinatı, ivmenin sıfır olduğu an
    scenarios: [
      {},
      K({ r: { min: -5, max: 5 }, c: { min: -9, max: 9 }, B: "0 - 3 * r", x: "r", d1: "0 - r", d2: "3 * r", d3: "2 * r", d4: "r + 1" },
        ["r != 0", "c != 0"],
        T("f(x) = {poly:1,B,c,1} fonksiyonunun büküm noktasının apsisi kaçtır?",
          "What is the x-coordinate of the inflection point of f(x) = {poly:1,B,c,1}?",
          "Welche x-Koordinate hat der Wendepunkt von f(x) = {poly:1,B,c,1}?"),
        S(["f″(x) = 6x − ({=6*r}).", "Büküm noktasında f″ sıfır olur ve işaret değiştirir: 6x = {=6*r}.", "x = {x}. (Üçüncü dereceden fonksiyonda büküm, −b/(3a)'dadır.)"],
          ["f″(x) = 6x − ({=6*r}).", "At an inflection point f″ is zero and changes sign: 6x = {=6*r}.", "x = {x}. (For a cubic the inflection is at −b/(3a).)"],
          ["f″(x) = 6x − ({=6*r}).", "Am Wendepunkt ist f″ null und wechselt das Vorzeichen: 6x = {=6*r}.", "x = {x}. (Bei einer Funktion dritten Grades liegt er bei −b/(3a).)"])),
      K({ r: { min: -6, max: 6 }, c: { min: -9, max: 9 }, B: "0 - 3 * r", x: "r", d1: "0 - r", d2: "3 * r", d3: "r - 1", d4: "r + 1" },
        ["r != 0", "c != 0"],
        T("f(x) = {poly:1,B,c,0} fonksiyonu x &lt; m için konkav (çukurluğu aşağı), x &gt; m için konveks (çukurluğu yukarı) olduğuna göre m kaçtır?",
          "f(x) = {poly:1,B,c,0} is concave down for x &lt; m and concave up for x &gt; m. What is m?",
          "f(x) = {poly:1,B,c,0} ist für x &lt; m rechtsgekrümmt und für x &gt; m linksgekrümmt. Wie groß ist m?"),
        S(["Çukurluk yönünü f″'nün işareti belirler: f″(x) = 6x − ({=6*r}).", "f″ &lt; 0 ⇔ x &lt; {r}, f″ &gt; 0 ⇔ x &gt; {r}.", "m = {x}."],
          ["The sign of f″ decides the concavity: f″(x) = 6x − ({=6*r}).", "f″ &lt; 0 ⇔ x &lt; {r}, f″ &gt; 0 ⇔ x &gt; {r}.", "m = {x}."],
          ["Das Vorzeichen von f″ bestimmt die Krümmung: f″(x) = 6x − ({=6*r}).", "f″ &lt; 0 ⇔ x &lt; {r}, f″ &gt; 0 ⇔ x &gt; {r}.", "m = {x}."])),
      K({ r: { min: -3, max: 3 }, c: { min: -6, max: 6 }, d: { min: -9, max: 9 }, B: "0 - 3 * r", x: "r * r * r + B * r * r + c * r + d", d1: "r", d2: "d", d3: "x + 1", d4: "0 - x" },
        ["r != 0", "c != 0", "x != 0", "x != r", "x != d"],
        T("f(x) = {poly:1,B,c,d} grafiğinin çukurluk yönünü değiştirdiği noktada fonksiyonun aldığı değer kaçtır?",
          "What value does f(x) = {poly:1,B,c,d} take at the point where its graph changes concavity?",
          "Welchen Funktionswert hat f(x) = {poly:1,B,c,d} an der Stelle, an der der Graph seine Krümmung ändert?"),
        S(["f″(x) = 6x − ({=6*r}) = 0 ⇒ x = {r}.", "Ordinat f({r}) ile bulunur: ({r})<sup>3</sup> + ({B})({r})<sup>2</sup> + ({c})({r}) + ({d}).", "f({r}) = {x}."],
          ["f″(x) = 6x − ({=6*r}) = 0 ⇒ x = {r}.", "The y-coordinate is f({r}): ({r})<sup>3</sup> + ({B})({r})<sup>2</sup> + ({c})({r}) + ({d}).", "f({r}) = {x}."],
          ["f″(x) = 6x − ({=6*r}) = 0 ⇒ x = {r}.", "Die y-Koordinate ist f({r}): ({r})<sup>3</sup> + ({B})({r})<sup>2</sup> + ({c})({r}) + ({d}).", "f({r}) = {x}."])),
      K({ r: { min: 1, max: 8 }, B: "0 - 3 * r", x: "r", d1: "2 * r", d2: "3 * r", d3: "r / 2", d4: "r + 1" },
        [],
        T("Doğrusal bir yolda ilerleyen bir aracın konumu x(t) = t<sup>3</sup> − {=3*r}t<sup>2</sup> + 50t metredir. Aracın ivmesi kaçıncı saniyede sıfır olur?",
          "A car on a straight road has position x(t) = t<sup>3</sup> − {=3*r}t<sup>2</sup> + 50t metres. At what time, in seconds, is its acceleration zero?",
          "Ein Auto auf gerader Straße hat die Position x(t) = t<sup>3</sup> − {=3*r}t<sup>2</sup> + 50t Meter. Zu welcher Zeit in Sekunden ist seine Beschleunigung null?"),
        S(["Hız v(t) = x′(t) = 3t<sup>2</sup> − {=6*r}t + 50.", "İvme a(t) = x″(t) = 6t − {=6*r}.", "a(t) = 0 ⇒ t = {x} s."],
          ["Velocity v(t) = x′(t) = 3t<sup>2</sup> − {=6*r}t + 50.", "Acceleration a(t) = x″(t) = 6t − {=6*r}.", "a(t) = 0 ⇒ t = {x} s."],
          ["Geschwindigkeit v(t) = x′(t) = 3t<sup>2</sup> − {=6*r}t + 50.", "Beschleunigung a(t) = x″(t) = 6t − {=6*r}.", "a(t) = 0 ⇒ t = {x} s."]),
        { unit: "s" }),
    ],
  });

  // ---------- 2) Orta: değişken değiştirme ile integral ----------
  add({
    id: "mat-ayt-integral-degisken", level: 2, grade: 11, // Maarif 12. sınıf programında yok: 12. sınıf listesine girmez, yalnız AYT
    ...K({ a: { min: 1, max: 4 }, b: { min: 1, max: 6 }, n: { min: 2, max: 3 }, U1: "a + b", x: "(pow(a + b, n + 1) - pow(b, n + 1)) / (a * (n + 1))", d1: "(pow(a + b, n + 1) - pow(b, n + 1)) / (n + 1)", d2: "pow(a + b, n) - pow(b, n)", d3: "(pow(a + b, n + 1) - pow(b, n + 1)) / a", d4: "pow(a + b, n + 1) / (a * (n + 1))" },
      ["a != 1"],
      T("∫<sub>0</sub><sup>1</sup> ({poly:a,b})<sup>{n}</sup> dx integralinin değeri kaçtır?",
        "What is ∫<sub>0</sub><sup>1</sup> ({poly:a,b})<sup>{n}</sup> dx?",
        "Wie groß ist ∫<sub>0</sub><sup>1</sup> ({poly:a,b})<sup>{n}</sup> dx?"),
      S(["u = {poly:a,b} dersek du = {a} dx; sınırlar x = 0 → u = {b}, x = 1 → u = {U1}.", "(1/{a}) ∫<sub>{b}</sub><sup>{U1}</sup> u<sup>{n}</sup> du = (1/{a}) · [u<sup>{=n+1}</sup>/{=n+1}].", "= ({=pow(a+b,n+1)} − {=pow(b,n+1)}) / {=a*(n+1)} = {x}. (Sık hata: 1/{a} çarpanını unutmak.)"],
        ["Let u = {poly:a,b}, so du = {a} dx; limits x = 0 → u = {b}, x = 1 → u = {U1}.", "(1/{a}) ∫<sub>{b}</sub><sup>{U1}</sup> u<sup>{n}</sup> du = (1/{a}) · [u<sup>{=n+1}</sup>/{=n+1}].", "= ({=pow(a+b,n+1)} − {=pow(b,n+1)}) / {=a*(n+1)} = {x}. (Common mistake: forgetting the factor 1/{a}.)"],
        ["Setze u = {poly:a,b}, also du = {a} dx; Grenzen x = 0 → u = {b}, x = 1 → u = {U1}.", "(1/{a}) ∫<sub>{b}</sub><sup>{U1}</sup> u<sup>{n}</sup> du = (1/{a}) · [u<sup>{=n+1}</sup>/{=n+1}].", "= ({=pow(a+b,n+1)} − {=pow(b,n+1)}) / {=a*(n+1)} = {x}. (Häufiger Fehler: den Faktor 1/{a} vergessen.)"]),
      KS),
    // Kurgular: doğrusal içli kuvvet, x · (x² + c)ⁿ, türevi payda olan kesir (ln), üstel içli, belirsiz integralde sabit
    scenarios: [
      {},
      K({ c: { min: 1, max: 5 }, n: { min: 1, max: 3 }, C1: "1 + c", x: "(pow(1 + c, n + 1) - pow(c, n + 1)) / (2 * (n + 1))", d1: "(pow(1 + c, n + 1) - pow(c, n + 1)) / (n + 1)", d2: "pow(1 + c, n) - pow(c, n)", d3: "(pow(1 + c, n + 1) - pow(c, n + 1)) / 2", d4: "pow(1 + c, n + 1) / (2 * (n + 1))" },
        [],
        T("∫<sub>0</sub><sup>1</sup> x · (x<sup>2</sup> + {c})<sup>{n}</sup> dx integralinin değeri kaçtır?",
          "What is ∫<sub>0</sub><sup>1</sup> x · (x<sup>2</sup> + {c})<sup>{n}</sup> dx?",
          "Wie groß ist ∫<sub>0</sub><sup>1</sup> x · (x<sup>2</sup> + {c})<sup>{n}</sup> dx?"),
        S(["u = x<sup>2</sup> + {c} ⇒ du = 2x dx, yani x dx = du/2; sınırlar u = {c} ile u = {C1}.", "(1/2) ∫<sub>{c}</sub><sup>{C1}</sup> u<sup>{n}</sup> du = (1/2) · [u<sup>{=n+1}</sup>/{=n+1}].", "= ({=pow(1+c,n+1)} − {=pow(c,n+1)}) / {=2*(n+1)} = {x}."],
          ["u = x<sup>2</sup> + {c} ⇒ du = 2x dx, so x dx = du/2; limits u = {c} to u = {C1}.", "(1/2) ∫<sub>{c}</sub><sup>{C1}</sup> u<sup>{n}</sup> du = (1/2) · [u<sup>{=n+1}</sup>/{=n+1}].", "= ({=pow(1+c,n+1)} − {=pow(c,n+1)}) / {=2*(n+1)} = {x}."],
          ["u = x<sup>2</sup> + {c} ⇒ du = 2x dx, also x dx = du/2; Grenzen u = {c} bis u = {C1}.", "(1/2) ∫<sub>{c}</sub><sup>{C1}</sup> u<sup>{n}</sup> du = (1/2) · [u<sup>{=n+1}</sup>/{=n+1}].", "= ({=pow(1+c,n+1)} − {=pow(c,n+1)}) / {=2*(n+1)} = {x}."]),
        KS),
      K({ a: { min: 1, max: 5 }, c: { min: 2, max: 9 }, m: { min: 2, max: 9 }, V: "a * m * m + c", x: "m", d1: "m * m", d2: "2 * m", d3: "m + 1", d4: "a * m" },
        ["d4 != x", "a != 1"],
        T("e<sup>k</sup> = {V}/{c} olmak üzere ∫<sub>0</sub><sup>t</sup> {=2*a}x / ({a}x<sup>2</sup> + {c}) dx = k eşitliğini sağlayan pozitif t sayısı kaçtır?",
          "With e<sup>k</sup> = {V}/{c}, which positive t satisfies ∫<sub>0</sub><sup>t</sup> {=2*a}x / ({a}x<sup>2</sup> + {c}) dx = k?",
          "Mit e<sup>k</sup> = {V}/{c}: Welches positive t erfüllt ∫<sub>0</sub><sup>t</sup> {=2*a}x / ({a}x<sup>2</sup> + {c}) dx = k?"),
        S(["Pay, paydanın türevidir: ∫ u′/u dx = ln|u|.", "∫<sub>0</sub><sup>t</sup> = ln({a}t<sup>2</sup> + {c}) − ln {c} = ln(({a}t<sup>2</sup> + {c}) / {c}).", "Bu k'ye eşitse ({a}t<sup>2</sup> + {c}) / {c} = ({V}) / {c} ⇒ t<sup>2</sup> = {=m*m}, t = {x}."],
          ["The numerator is the derivative of the denominator: ∫ u′/u dx = ln|u|.", "∫<sub>0</sub><sup>t</sup> = ln({a}t<sup>2</sup> + {c}) − ln {c} = ln(({a}t<sup>2</sup> + {c}) / {c}).", "Setting this equal to k: ({a}t<sup>2</sup> + {c}) / {c} = ({V}) / {c} ⇒ t<sup>2</sup> = {=m*m}, t = {x}."],
          ["Der Zähler ist die Ableitung des Nenners: ∫ u′/u dx = ln|u|.", "∫<sub>0</sub><sup>t</sup> = ln({a}t<sup>2</sup> + {c}) − ln {c} = ln(({a}t<sup>2</sup> + {c}) / {c}).", "Gleich k gesetzt: ({a}t<sup>2</sup> + {c}) / {c} = ({V}) / {c} ⇒ t<sup>2</sup> = {=m*m}, t = {x}."])),
      K({ k: { min: 2, max: 6 }, m: { min: 2, max: 5 }, x: "(m - 1) / k", d1: "m - 1", d2: "(m - 1) * k", d3: "m / k", d4: "(m + 1) / k" },
        ["d3 != x"],
        T("e<sup>t</sup> = {m} olmak üzere ∫<sub>0</sub><sup>t/{k}</sup> e<sup>{k}x</sup> dx integralinin değeri kaçtır?",
          "With e<sup>t</sup> = {m}, what is ∫<sub>0</sub><sup>t/{k}</sup> e<sup>{k}x</sup> dx?",
          "Mit e<sup>t</sup> = {m}: Wie groß ist ∫<sub>0</sub><sup>t/{k}</sup> e<sup>{k}x</sup> dx?"),
        S(["u = {k}x ⇒ dx = du/{k}: ∫ e<sup>{k}x</sup> dx = e<sup>{k}x</sup>/{k}.", "[e<sup>{k}x</sup>/{k}]<sub>0</sub><sup>t/{k}</sup> = (e<sup>t</sup> − 1)/{k}.", "({m} − 1)/{k} = {x}."],
          ["u = {k}x ⇒ dx = du/{k}: ∫ e<sup>{k}x</sup> dx = e<sup>{k}x</sup>/{k}.", "[e<sup>{k}x</sup>/{k}]<sub>0</sub><sup>t/{k}</sup> = (e<sup>t</sup> − 1)/{k}.", "({m} − 1)/{k} = {x}."],
          ["u = {k}x ⇒ dx = du/{k}: ∫ e<sup>{k}x</sup> dx = e<sup>{k}x</sup>/{k}.", "[e<sup>{k}x</sup>/{k}]<sub>0</sub><sup>t/{k}</sup> = (e<sup>t</sup> − 1)/{k}.", "({m} − 1)/{k} = {x}."]),
        KS),
      K({ a: { min: 1, max: 4 }, b: { min: 1, max: 9 }, c: { min: -9, max: 12 }, k: { min: 1, max: 3 }, x: "a * k * k * k + b * k + c", d1: "3 * a * k * k + b", d2: "a * k * k * k + b * k", d3: "c", d4: "x + c" },
        ["c != 0", "d4 != x"],
        T("f′(x) = {=3*a}x<sup>2</sup> + {b} ve f(0) = {c} olduğuna göre f({k}) kaçtır?",
          "f′(x) = {=3*a}x<sup>2</sup> + {b} and f(0) = {c}. What is f({k})?",
          "f′(x) = {=3*a}x<sup>2</sup> + {b} und f(0) = {c}. Wie groß ist f({k})?"),
        S(["f(x) = ∫ f′(x) dx = {a}x<sup>3</sup> + {b}x + C.", "f(0) = C = {c}.", "f({k}) = {a} · {=k*k*k} + {b} · {k} + ({c}) = {x}. (Sık hata: C'yi yazmamak.)"],
          ["f(x) = ∫ f′(x) dx = {a}x<sup>3</sup> + {b}x + C.", "f(0) = C = {c}.", "f({k}) = {a} · {=k*k*k} + {b} · {k} + ({c}) = {x}. (Common mistake: leaving out C.)"],
          ["f(x) = ∫ f′(x) dx = {a}x<sup>3</sup> + {b}x + C.", "f(0) = C = {c}.", "f({k}) = {a} · {=k*k*k} + {b} · {k} + ({c}) = {x}. (Häufiger Fehler: C weglassen.)"])),
    ],
  });

  // ---------- 3) Orta: sağdan-soldan limit ve parçalı fonksiyon ----------
  add({
    id: "mat-ayt-limit-parcali", level: 2,
    ...K({ a: { min: -4, max: 5 }, m: { min: -5, max: 5 }, n: { min: -9, max: 9 }, p: { min: 2, max: 4 }, L: "m * a + n", R: "p * a * a", x: "L + R", d1: "L", d2: "R", d3: "L - R", d4: "2 * L" },
      ["m != 0", "n != 0", "L != R", "a != 0", "abs(m) != 1"],
      T("f(x) = {m}x " + "{if:n>=0|+ {n}|− {=0-n}}" + " (x &lt; {a}) ve f(x) = {p}x<sup>2</sup> (x ≥ {a}) olduğuna göre lim<sub>x→{a}<sup>−</sup></sub> f(x) + lim<sub>x→{a}<sup>+</sup></sub> f(x) toplamı kaçtır?",
        "f(x) = {m}x " + "{if:n>=0|+ {n}|− {=0-n}}" + " for x &lt; {a} and f(x) = {p}x<sup>2</sup> for x ≥ {a}. What is lim<sub>x→{a}<sup>−</sup></sub> f(x) + lim<sub>x→{a}<sup>+</sup></sub> f(x)?",
        "f(x) = {m}x " + "{if:n>=0|+ {n}|− {=0-n}}" + " für x &lt; {a} und f(x) = {p}x<sup>2</sup> für x ≥ {a}. Wie groß ist lim<sub>x→{a}<sup>−</sup></sub> f(x) + lim<sub>x→{a}<sup>+</sup></sub> f(x)?"),
      S(["Soldan limitte x &lt; {a} kuralı kullanılır: {m} · ({a}) + ({n}) = {L}.", "Sağdan limitte x ≥ {a} kuralı: {p} · ({a})<sup>2</sup> = {R}.", "Toplam {x}. (İki limit farklı olduğundan x → {a} iken limit yoktur.)"],
        ["The left limit uses the rule for x &lt; {a}: {m} · ({a}) + ({n}) = {L}.", "The right limit uses the rule for x ≥ {a}: {p} · ({a})<sup>2</sup> = {R}.", "Sum {x}. (Since the two differ, the limit at {a} does not exist.)"],
        ["Der linksseitige Grenzwert nutzt die Regel für x &lt; {a}: {m} · ({a}) + ({n}) = {L}.", "Der rechtsseitige nutzt die Regel für x ≥ {a}: {p} · ({a})<sup>2</sup> = {R}.", "Summe {x}. (Da beide verschieden sind, existiert der Grenzwert bei {a} nicht.)"])),
    // Kurgular: iki yönlü limitlerin toplamı, limitin var olması için parametre, tam değer fonksiyonu, işaret fonksiyonu, sürekli olmama sayısı
    scenarios: [
      {},
      K({ a: { min: -4, max: 5 }, m: { min: -5, max: 5 }, p: { min: 2, max: 4 }, x: "p * a * a - m * a", d1: "p * a * a + m * a", d2: "p * a * a", d3: "m * a - p * a * a", d4: "p * a - m" },
        ["m != 0", "a != 0", "x != 0", "abs(m) != 1"],
        T("f(x) = {m}x + k (x &lt; {a}) ve f(x) = {p}x<sup>2</sup> (x ≥ {a}) fonksiyonunun x = {a} noktasında limiti olduğuna göre k kaçtır?",
          "f(x) = {m}x + k for x &lt; {a} and f(x) = {p}x<sup>2</sup> for x ≥ {a}. f has a limit at x = {a}. What is k?",
          "f(x) = {m}x + k für x &lt; {a} und f(x) = {p}x<sup>2</sup> für x ≥ {a}. f hat bei x = {a} einen Grenzwert. Wie groß ist k?"),
        S(["Limitin olması için soldan ve sağdan limitler eşit olmalı.", "{m} · ({a}) + k = {p} · ({a})<sup>2</sup> = {=p*a*a}.", "k = {=p*a*a} − ({=m*a}) = {x}."],
          ["For the limit to exist, the left and right limits must be equal.", "{m} · ({a}) + k = {p} · ({a})<sup>2</sup> = {=p*a*a}.", "k = {=p*a*a} − ({=m*a}) = {x}."],
          ["Damit der Grenzwert existiert, müssen links- und rechtsseitiger Grenzwert gleich sein.", "{m} · ({a}) + k = {p} · ({a})<sup>2</sup> = {=p*a*a}.", "k = {=p*a*a} − ({=m*a}) = {x}."])),
      K({ a: { min: -5, max: 8 }, x: "2 * a - 1", d1: "2 * a", d2: "2 * a + 1", d3: "0", d4: "a - 1" },
        ["a != 0", "a != 1"],
        T("⟦x⟧, x'ten büyük olmayan en büyük tam sayıyı göstermek üzere lim<sub>x→{a}<sup>−</sup></sub> ⟦x⟧ + lim<sub>x→{a}<sup>+</sup></sub> ⟦x⟧ toplamı kaçtır?",
          "⟦x⟧ is the greatest integer not exceeding x. What is lim<sub>x→{a}<sup>−</sup></sub> ⟦x⟧ + lim<sub>x→{a}<sup>+</sup></sub> ⟦x⟧?",
          "⟦x⟧ ist die größte ganze Zahl, die x nicht übersteigt. Wie groß ist lim<sub>x→{a}<sup>−</sup></sub> ⟦x⟧ + lim<sub>x→{a}<sup>+</sup></sub> ⟦x⟧?"),
        S(["x soldan {a} değerine yaklaşırken {=a-1} ≤ x &lt; {a}: ⟦x⟧ = {=a-1}.", "Sağdan yaklaşırken {a} ≤ x &lt; {=a+1}: ⟦x⟧ = {a}.", "Toplam {x}. (Tam değer fonksiyonu tam sayılarda sıçrar.)"],
          ["Approaching {a} from the left, {=a-1} ≤ x &lt; {a}: ⟦x⟧ = {=a-1}.", "From the right, {a} ≤ x &lt; {=a+1}: ⟦x⟧ = {a}.", "Sum {x}. (The floor function jumps at integers.)"],
          ["Von links gilt {=a-1} ≤ x &lt; {a}: ⟦x⟧ = {=a-1}.", "Von rechts gilt {a} ≤ x &lt; {=a+1}: ⟦x⟧ = {a}.", "Summe {x}. (Die Gauß-Klammer springt an ganzen Zahlen.)"])),
      K({ a: { min: -6, max: 6 }, k: { min: 2, max: 9 }, x: "2 * k", d1: "0", d2: "k", d3: "0 - 2 * k", d4: "k * k" },
        ["a != 0", "d4 != x"],
        T("f(x) = {k} · |{poly:1,0-a}| / ({poly:1,0-a}) için lim<sub>x→{a}<sup>+</sup></sub> f(x) − lim<sub>x→{a}<sup>−</sup></sub> f(x) farkı kaçtır?",
          "For f(x) = {k} · |{poly:1,0-a}| / ({poly:1,0-a}), what is lim<sub>x→{a}<sup>+</sup></sub> f(x) − lim<sub>x→{a}<sup>−</sup></sub> f(x)?",
          "Für f(x) = {k} · |{poly:1,0-a}| / ({poly:1,0-a}): Wie groß ist lim<sub>x→{a}<sup>+</sup></sub> f(x) − lim<sub>x→{a}<sup>−</sup></sub> f(x)?"),
        S(["x &gt; {a} iken |{poly:1,0-a}| / ({poly:1,0-a}) = 1, x &lt; {a} iken −1.", "Sağdan limit {k}, soldan limit −{k}.", "{k} − (−{k}) = {x} (fonksiyonun sıçrama miktarı)."],
          ["For x &gt; {a}, |{poly:1,0-a}| / ({poly:1,0-a}) = 1; for x &lt; {a} it is −1.", "Right limit {k}, left limit −{k}.", "{k} − (−{k}) = {x} (the size of the jump)."],
          ["Für x &gt; {a} ist |{poly:1,0-a}| / ({poly:1,0-a}) = 1, für x &lt; {a} gleich −1.", "Rechtsseitig {k}, linksseitig −{k}.", "{k} − (−{k}) = {x} (Größe des Sprungs)."])),
      K({ a: { min: -6, max: 2 }, w1: { min: 1, max: 4 }, w2: { min: 1, max: 4 }, b: "a + w1", c: "b + w2", x: "3", d1: "2", d2: "1", d3: "4", d4: "0" },
        ["a != 0", "b != 0", "c != 0"],
        T("f(x) = (x + 1) / (({poly:1,0-a})({poly:1,0-b})({poly:1,0-c})) fonksiyonu kaç gerçel sayıda sürekli değildir?",
          "At how many real numbers is f(x) = (x + 1) / (({poly:1,0-a})({poly:1,0-b})({poly:1,0-c})) not continuous?",
          "An wie vielen reellen Stellen ist f(x) = (x + 1) / (({poly:1,0-a})({poly:1,0-b})({poly:1,0-c})) nicht stetig?"),
        S(["Rasyonel fonksiyon, paydayı sıfır yapmayan her noktada süreklidir.", "Payda x = {a}, x = {b}, x = {c} için sıfırdır; bu noktalarda f tanımsızdır.", "{x} noktada sürekli değildir."],
          ["A rational function is continuous wherever the denominator is not zero.", "The denominator is zero at x = {a}, x = {b} and x = {c}; f is not defined there.", "It is not continuous at {x} points."],
          ["Eine gebrochenrationale Funktion ist überall stetig, wo der Nenner nicht null ist.", "Der Nenner ist null bei x = {a}, x = {b} und x = {c}; dort ist f nicht definiert.", "An {x} Stellen ist f nicht stetig."])),
    ],
  });

  // ---------- 4) Orta: Riemann toplamı ve alan tahmini ----------
  add({
    id: "mat-ayt-riemann", level: 2, grade: 11, // Maarif 12. sınıf programında yok: 12. sınıf listesine girmez, yalnız AYT
    ...K({ n: { values: [2, 4] }, L: { values: [4, 8] }, a: { min: 2, max: 3 }, h: "L / n", x: "a * h * h * h * (n - 1) * n * (2 * n - 1) / 6", d1: "a * h * h * h * n * (n + 1) * (2 * n + 1) / 6", d2: "a * L * L * L / 3", d3: "a * h * h * (n - 1) * n * (2 * n - 1) / 6", d4: "x + a * h * h * h" },
      ["d4 != d1"],
      T("y = {a}x<sup>2</sup> eğrisinin altında [0, {L}] aralığındaki alan, {n} eş dikdörtgenle ve her dikdörtgenin yüksekliği alt aralığın sol ucundaki değer alınarak tahmin ediliyor. Tahmin kaç birimkaredir?",
        "The area under y = {a}x<sup>2</sup> on [0, {L}] is estimated with {n} equal rectangles whose heights are taken at the left end of each subinterval. What is the estimate?",
        "Die Fläche unter y = {a}x<sup>2</sup> auf [0, {L}] wird mit {n} gleich breiten Rechtecken geschätzt, deren Höhe am linken Rand jedes Teilintervalls genommen wird. Wie groß ist die Schätzung?"),
      S(["Genişlik Δx = {L}/{n} = {h}; sol uçlar 0, {h}, … , {=L-h}.", "Toplam = Δx · [f(0) + f({h}) + … + f({=L-h})].", "= {x}. (Gerçek alan {=a*L*L*L/3}; sol uç tahmini artan fonksiyonda eksik kalır.)"],
        ["Width Δx = {L}/{n} = {h}; left ends 0, {h}, …, {=L-h}.", "Sum = Δx · [f(0) + f({h}) + … + f({=L-h})].", "= {x}. (The exact area is {=a*L*L*L/3}; a left sum underestimates an increasing function.)"],
        ["Breite Δx = {L}/{n} = {h}; linke Ränder 0, {h}, …, {=L-h}.", "Summe = Δx · [f(0) + f({h}) + … + f({=L-h})].", "= {x}. (Die exakte Fläche ist {=a*L*L*L/3}; die Linkssumme unterschätzt eine wachsende Funktion.)"]),
      KS),
    // Kurgular: sol uç toplamı, sağ uç toplamı, doğrusal fonksiyonda orta nokta toplamı, sayısal toplamın integrale eşitliği, yük-zaman tablosu
    scenarios: [
      {},
      K({ n: { values: [2, 4] }, L: { values: [4, 8] }, a: { min: 2, max: 3 }, h: "L / n", x: "a * h * h * h * n * (n + 1) * (2 * n + 1) / 6", d1: "a * h * h * h * (n - 1) * n * (2 * n - 1) / 6", d2: "a * L * L * L / 3", d3: "a * h * h * n * (n + 1) * (2 * n + 1) / 6", d4: "x - a * h * h * h" },
        ["d4 != d1"],
        T("y = {a}x<sup>2</sup> eğrisinin [0, {L}] aralığındaki alanı için {n} eş alt aralığın sağ uçlarıyla kurulan dikdörtgenlerin alanları toplamı kaçtır?",
          "For the area under y = {a}x<sup>2</sup> on [0, {L}], what is the total area of the rectangles built on the right ends of {n} equal subintervals?",
          "Für die Fläche unter y = {a}x<sup>2</sup> auf [0, {L}]: Wie groß ist die Gesamtfläche der Rechtecke über den rechten Rändern von {n} gleichen Teilintervallen?"),
        S(["Δx = {h}; sağ uçlar {h}, {=2*h}, … , {L}.", "Toplam = Δx · [f({h}) + f({=2*h}) + … + f({L})].", "= {x}. (Artan fonksiyonda sağ uç toplamı gerçek alanı aşar.)"],
          ["Δx = {h}; right ends {h}, {=2*h}, …, {L}.", "Sum = Δx · [f({h}) + f({=2*h}) + … + f({L})].", "= {x}. (For an increasing function the right sum overestimates.)"],
          ["Δx = {h}; rechte Ränder {h}, {=2*h}, …, {L}.", "Summe = Δx · [f({h}) + f({=2*h}) + … + f({L})].", "= {x}. (Bei wachsender Funktion überschätzt die Rechtssumme.)"]),
        KS),
      K({ m: { min: 2, max: 5 }, c: { min: 1, max: 9 }, L: { values: [2, 4, 6] }, n: { values: [2, 4] }, x: "m * L * L / 2 + c * L", d1: "m * L * L + c * L", d2: "m * L + c", d3: "(m * L + 2 * c) / 2", d4: "m * L * L / 2" },
        [],
        T("y = {m}x + {c} doğrusunun [0, {L}] aralığındaki alanı {n} eş alt aralığın orta noktalarıyla kurulan dikdörtgenlerle tahmin ediliyor. Tahmin kaç birimkaredir?",
          "The area under y = {m}x + {c} on [0, {L}] is estimated with rectangles at the midpoints of {n} equal subintervals. What is the estimate?",
          "Die Fläche unter y = {m}x + {c} auf [0, {L}] wird mit Rechtecken über den Mittelpunkten von {n} gleichen Teilintervallen geschätzt. Wie groß ist die Schätzung?"),
        S(["Doğrusal fonksiyonda orta nokta dikdörtgeni, o şeridin yamuğuyla aynı alana sahiptir.", "Bu yüzden toplam tam olarak ∫<sub>0</sub><sup>{L}</sup> ({m}x + {c}) dx olur.", "= {=m*L*L/2} + {=c*L} = {x}."],
          ["For a linear function the midpoint rectangle has the same area as the trapezoid of that strip.", "So the sum equals ∫<sub>0</sub><sup>{L}</sup> ({m}x + {c}) dx exactly.", "= {=m*L*L/2} + {=c*L} = {x}."],
          ["Bei einer linearen Funktion hat das Mittelpunktrechteck dieselbe Fläche wie das Trapez des Streifens.", "Die Summe ist also genau ∫<sub>0</sub><sup>{L}</sup> ({m}x + {c}) dx.", "= {=m*L*L/2} + {=c*L} = {x}."]),
        KS),
      K({ n: { min: 3, max: 8 }, x: "n * (n + 1) / 2", d1: "n * n / 2", d2: "n * n", d3: "(n + 1) * (n + 1) / 2", d4: "n * (n - 1) / 2" },
        [],
        T("1 + 2 + … + {n} toplamı, y = x doğrusunun altında genişliği 1 olan sağ uç dikdörtgenlerinin alanları toplamıdır. Bu toplam kaçtır?",
          "1 + 2 + … + {n} is the total area of right-end rectangles of width 1 under the line y = x. What is the total?",
          "1 + 2 + … + {n} ist die Gesamtfläche der Rechtecke der Breite 1 über den rechten Rändern unter der Geraden y = x. Wie groß ist sie?"),
        S(["Dikdörtgenlerin yükseklikleri 1, 2, … , {n}.", "Toplam = {n}({=n+1})/2.", "{x}. (∫<sub>0</sub><sup>{n}</sup> x dx = {=n*n/2} ile karşılaştırınca fark, taşan üçgenciklerdir.)"],
          ["The heights are 1, 2, …, {n}.", "Sum = {n}({=n+1})/2.", "{x}. (Compared with ∫<sub>0</sub><sup>{n}</sup> x dx = {=n*n/2}, the difference is the small triangles sticking out.)"],
          ["Die Höhen sind 1, 2, …, {n}.", "Summe = {n}({=n+1})/2.", "{x}. (Verglichen mit ∫<sub>0</sub><sup>{n}</sup> x dx = {=n*n/2} sind die Unterschiede die überstehenden Dreiecke.)"]),
        KS),
      K({ v1: { min: 2, max: 9 }, v2: { min: 2, max: 9 }, v3: { min: 2, max: 9 }, v4: { min: 2, max: 9 }, x: "10 * (v1 + v2 + v3 + v4)", d1: "v1 + v2 + v3 + v4", d2: "40 * v4", d3: "10 * (v2 + v3 + v4)", d4: "10 * (v1 + v2 + v3)" },
        ["d2 != x", "v1 != v4"],
        T("Bir aracın hızı 10 saniyelik dört dilimin her birinde sabit kabul ediliyor: sırasıyla {v1}, {v2}, {v3} ve {v4} m/s. Bu yaklaşımla araç 40 saniyede kaç metre yol alır?",
          "A car's speed is taken as constant in each of four 10-second intervals: {v1}, {v2}, {v3} and {v4} m/s in turn. With this approximation, how many metres does it travel in 40 seconds?",
          "Die Geschwindigkeit eines Autos wird in vier 10-Sekunden-Abschnitten als konstant angenommen: nacheinander {v1}, {v2}, {v3} und {v4} m/s. Wie viele Meter legt es so in 40 Sekunden zurück?"),
        S(["Her dilimde yol = hız · süre: dikdörtgenin alanı.", "10 · {v1} + 10 · {v2} + 10 · {v3} + 10 · {v4}.", "{x} m. (Bu, hız-zaman grafiğinin altındaki alanın Riemann toplamıdır.)"],
          ["In each interval distance = speed · time: the area of a rectangle.", "10 · {v1} + 10 · {v2} + 10 · {v3} + 10 · {v4}.", "{x} m. (This is a Riemann sum for the area under the speed-time graph.)"],
          ["In jedem Abschnitt gilt Weg = Geschwindigkeit · Zeit: die Fläche eines Rechtecks.", "10 · {v1} + 10 · {v2} + 10 · {v3} + 10 · {v4}.", "{x} m. (Das ist eine Riemann-Summe für die Fläche unter dem Geschwindigkeit-Zeit-Graphen.)"]),
        { unit: "m" }),
    ],
  });
})();
