// MATEMATİK · 10. sınıf: mutlak değer ve karekök, ikinci derece en iyileme, eşitsizlik sistemleri (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-esitsizlik-problem.js tam sayıları tek tek deneyerek ve
// en büyük / en küçük değerleri tarayarak bulur.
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
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls), f.rect(x, y, w, h, "ln"));
  const nokta = (f, s, p) => s.add(f.circle(p[0], p[1], 4, "dot"));
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = 36, y0 = 24, w = 248, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "ln thick");
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };

  // ---------- 1) Mutlak değer ve karekök ----------
  const MUT = [
    // kare levha toleransı
    K({ a: { min: 10, max: 40 }, t: { min: 1, max: 3 }, x: "4 * a * t", d1: "2 * t", d2: "4 * t * t", d3: "2 * a * t", d4: "(a + t) * (a + t)" }, [],
      T("Bir atölyede kenarı x cm olan kare levhalardan yalnız √((x − {a})²) ≤ {t} koşulunu sağlayanlar kabul ediliyor. Kabul edilen levhaların en büyük alanı ile en küçük alanı arasındaki fark kaç cm²'dir?",
        "A workshop accepts square plates of side x cm only if √((x − {a})²) ≤ {t}. What is the difference between the largest and the smallest accepted area, in cm²?",
        "Eine Werkstatt nimmt quadratische Platten der Seitenlänge x cm nur an, wenn √((x − {a})²) ≤ {t} gilt. Wie groß ist der Unterschied zwischen größter und kleinster zulässiger Fläche in cm²?"),
      L3(["√((x − {a})²) = |x − {a}| olduğundan {=a-t} ≤ x ≤ {=a+t}.", "Fark {=a+t}² − {=a-t}² = {x} cm²."],
        ["Since √((x − {a})²) = |x − {a}|, we get {=a-t} ≤ x ≤ {=a+t}.", "Difference {=a+t}² − {=a-t}² = {x} cm²."],
        ["Wegen √((x − {a})²) = |x − {a}| folgt {=a-t} ≤ x ≤ {=a+t}.", "Unterschied {=a+t}² − {=a-t}² = {x} cm²."]),
      { figure: (v, f) => {
        const s = f.svg(320, 190), k = 150 / (v.a + v.t), A = (v.a + v.t) * k, B = (v.a - v.t) * k;
        kutu(f, s, 80, 8, A, A, "liq"); kutu(f, s, 80, 8 + A - B, B, B, "liq2");
        s.add(et(f, 80 + B / 2, 8 + A - B / 2, L(f, "en küçük", "smallest", "kleinste")), f.text(80 + A + 8, 16, L(f, "en büyük", "largest", "größte"), { size: 11, a: "start" }), f.text(80 + A / 2, 176, "√((x − " + v.a + ")²) ≤ " + v.t, { size: 13, cls: "b" }));
        return s;
      } }),
    // |x² − a| ≤ b
    K({ a: { min: 10, max: 60 }, b: { min: 5, max: 30 }, u: "floor(sqrt(a + b))", l: "ceil(sqrt(a - b))", x: "2 * (u - l + 1)", d1: "u - l + 1", d2: "2 * u + 1", d3: "x + 1", d4: "2 * b + 1" }, ["a - b >= 2", "u >= l"],
      T("|x² − {a}| ≤ {b} eşitsizliğini sağlayan kaç tam sayı x vardır?",
        "How many integers x satisfy |x² − {a}| ≤ {b}?",
        "Wie viele ganze Zahlen x erfüllen |x² − {a}| ≤ {b}?"),
      L3(["{=a-b} ≤ x² ≤ {=a+b}.", "Pozitif çözümler {l}, …, {u}: {=u-l+1} tane.", "Negatifleri de vardır: toplam {x} tane."],
        ["{=a-b} ≤ x² ≤ {=a+b}.", "Positive solutions {l}, …, {u}: {=u-l+1} of them.", "The negatives count too: {x} in total."],
        ["{=a-b} ≤ x² ≤ {=a+b}.", "Positive Lösungen {l}, …, {u}: {=u-l+1} Stück.", "Die negativen zählen auch: insgesamt {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 214), u = Math.sqrt(v.a + v.b) * 1.12, d = duzlem(f, s, -u, u, -2, u * u * 1.02, { h: 170 });
        s.add(d.egri((x) => x * x, -u, u));
        [v.a - v.b, v.a + v.b].forEach((y) => s.add(f.line(d.X(-u), d.Y(y), d.X(u), d.Y(y), "dash"), et(f, d.X(u) + 4, d.Y(y), String(y), { a: "start", size: 11 })));
        s.add(et(f, d.X(u * 0.55), d.Y(u * u * 0.92), "y = x²", { a: "end" }));
        return s;
      } }),
    // |f(x)| = k üç kök
    K({ r1: { values: [-7, -6, -5, -4, -3, -2, -1, 1, 2, 3] }, w: { values: [4, 6, 8, 10] }, r2: "r1 + w", x: "w * w / 4", d1: "w * w", d2: "w", d3: "abs(r1 * r2)", d4: "w / 2" }, ["r2 != 0"],
      T("Şekilde y = |f(x)| grafiği verilmiştir; f(x) = (x {if:r1 < 0|+ {=0-r1}|− {r1}})(x {if:r2 < 0|+ {=0-r2}|− {r2}}) fonksiyonudur. |f(x)| = k denkleminin tam üç farklı gerçek kökü olduğuna göre k kaçtır?",
        "The figure shows y = |f(x)| for f(x) = (x {if:r1 < 0|+ {=0-r1}|− {r1}})(x {if:r2 < 0|+ {=0-r2}|− {r2}}). The equation |f(x)| = k has exactly three distinct real roots. What is k?",
        "Die Abbildung zeigt y = |f(x)| für f(x) = (x {if:r1 < 0|+ {=0-r1}|− {r1}})(x {if:r2 < 0|+ {=0-r2}|− {r2}}). Die Gleichung |f(x)| = k hat genau drei verschiedene reelle Lösungen. Wie groß ist k?"),
      L3(["Üç kök, y = k doğrusu ortadaki tepeye teğet olduğunda oluşur.", "Tepe apsisi iki kökün ortası: x = {=r1+w/2}.", "k = |f({=r1+w/2})| = {=w/2} · {=w/2} = {x}."],
        ["Three roots occur when the line y = k touches the middle peak.", "The peak is halfway between the zeros: x = {=r1+w/2}.", "k = |f({=r1+w/2})| = {=w/2} · {=w/2} = {x}."],
        ["Drei Lösungen gibt es, wenn y = k den mittleren Gipfel berührt.", "Der Gipfel liegt mittig zwischen den Nullstellen: x = {=r1+w/2}.", "k = |f({=r1+w/2})| = {=w/2} · {=w/2} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 204), F = (x) => Math.abs((x - v.r1) * (x - v.r2)), a = v.r1 - v.w * 0.28, b = v.r2 + v.w * 0.28;
        const d = duzlem(f, s, Math.min(a, 0) - 1, Math.max(b, 0) + 1, -v.w * v.w * 0.05, F(a) * 1.05);
        s.add(d.egri(F, a, v.r1), d.egri(F, v.r1, v.r2), d.egri(F, v.r2, b));
        [v.r1, v.r2].forEach((r) => { nokta(f, s, d.P(r, 0)); s.add(et(f, d.X(r), d.Y(0) + 14, eksi(r), { size: 11 })); });
        return s;
      } }),
    // uzaklıklar oranı
    K({ k: { min: 2, max: 4 }, m: { min: 1, max: 9 }, a: { min: 1, max: 20 }, D: "(k * k - 1) * m", b: "a + D", x: "2 * k * m", d1: "D", d2: "k * D / (k + 1)", d3: "D / (k - 1)", d4: "D / (k + 1)" }, ["D <= 90"],
      T("Düz bir yol üzerinde A deposu {a}. km'de, B deposu {b}. km'dedir. x. km'de bekleyen bir kamyonun A deposuna uzaklığı, B deposuna uzaklığının {k} katıdır: |x − {a}| = {k} · |x − {b}|. Kamyonun bulunabileceği iki konum arasındaki uzaklık kaç km'dir?",
        "On a straight road depot A is at km {a} and depot B at km {b}. A truck waiting at km x is {k} times as far from A as from B: |x − {a}| = {k} · |x − {b}|. What is the distance between the two possible positions, in km?",
        "An einer geraden Straße liegt Depot A bei km {a}, Depot B bei km {b}. Ein Lkw bei km x ist von A {k}-mal so weit entfernt wie von B: |x − {a}| = {k} · |x − {b}|. Wie weit liegen die beiden möglichen Positionen auseinander (km)?"),
      L3(["Kamyon A ile B arasındaysa: x − {a} = {k} · ({b} − x), x = {=a+k*D/(k+1)}.", "B'nin ötesindeyse: x − {a} = {k} · (x − {b}), x = {=a+k*D/(k-1)}.", "Uzaklık {=a+k*D/(k-1)} − {=a+k*D/(k+1)} = {x} km."],
        ["Between A and B: x − {a} = {k} · ({b} − x), x = {=a+k*D/(k+1)}.", "Beyond B: x − {a} = {k} · (x − {b}), x = {=a+k*D/(k-1)}.", "Distance {=a+k*D/(k-1)} − {=a+k*D/(k+1)} = {x} km."],
        ["Zwischen A und B: x − {a} = {k} · ({b} − x), x = {=a+k*D/(k+1)}.", "Hinter B: x − {a} = {k} · (x − {b}), x = {=a+k*D/(k-1)}.", "Abstand {=a+k*D/(k-1)} − {=a+k*D/(k+1)} = {x} km."]),
      { unit: "km", figure: (v, f) => {
        const s = f.svg(320, 96);
        s.add(f.arrow(12, 48, 308, 48, "ln thick"));
        [[60, "A", v.a], [220, "B", v.b]].forEach(([x, ad, km]) => { nokta(f, s, [x, 48]); s.add(et(f, x, 28, ad, { size: 14 }), et(f, x, 68, "km " + km, { size: 11 })); });
        s.add(f.dimH(60, 220, 82, v.D + " km"));
        return s;
      } }),
    // √(x² − 2ax + a²) = px − q
    K({ p: { min: 2, max: 4 }, a: { min: 4, max: 14 }, x: { min: 2, max: 12 }, q: "x * (p + 1) - a", d1: "(q - a) / (p - 1)", d2: "x + d1", d3: "a", d4: "q / p" }, ["x < a", "q > a"],
      T("√(x² − {=2*a}x + {=a*a}) = {p}x − {q} denklemini sağlayan x değeri kaçtır?",
        "What is the value of x satisfying √(x² − {=2*a}x + {=a*a}) = {p}x − {q}?",
        "Welcher Wert von x erfüllt √(x² − {=2*a}x + {=a*a}) = {p}x − {q}?"),
      L3(["Sol taraf √((x − {a})²) = |x − {a}|; sağ taraf negatif olamaz: x ≥ {=q/p:k}.", "x ≥ {a} ise x − {a} = {p}x − {q}, x = {=(q-a)/(p-1):k}; bu {a} sayısından küçük olduğundan alınmaz.", "x &lt; {a} ise {a} − x = {p}x − {q}, x = {x}."],
        ["The left side is √((x − {a})²) = |x − {a}|; the right side cannot be negative: x ≥ {=q/p:k}.", "For x ≥ {a}: x − {a} = {p}x − {q}, x = {=(q-a)/(p-1):k}; it is below {a}, so rejected.", "For x &lt; {a}: {a} − x = {p}x − {q}, x = {x}."],
        ["Links steht √((x − {a})²) = |x − {a}|; rechts darf nichts Negatives stehen: x ≥ {=q/p:k}.", "Für x ≥ {a}: x − {a} = {p}x − {q}, x = {=(q-a)/(p-1):k}; das ist kleiner als {a}, also ungültig.", "Für x &lt; {a}: {a} − x = {p}x − {q}, x = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), g = (t) => Math.abs(t - v.a), h = (t) => v.p * t - v.q, b = v.a * 1.7, t0 = v.q / v.p, d = duzlem(f, s, -1.5, b, -v.a * 0.25, v.a * 1.35);
        const ust = Math.min(b, (v.a * 1.3 + v.q) / v.p);
        s.add(d.egri(g, 0, v.a), d.egri(g, v.a, b), d.egri(h, Math.max(0, (v.q - v.a * 0.2) / v.p), ust, "plot"));
        nokta(f, s, d.P(v.a, 0));
        s.add(et(f, d.X(v.a), d.Y(0) + 14, String(v.a), { size: 11 }), et(f, d.X(ust) - 8, d.Y(h(ust)), "y = " + v.p + "x − " + v.q, { a: "end", size: 11 }), et(f, 312, 220, "y = |x − " + v.a + "|", { a: "end", size: 11 }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-mutlak-kare", topic: "mat-mutlak", level: 2, kesir: true, ...MUT[0], scenarios: [{}, ...MUT.slice(1)] });

  // ---------- 2) En iyileme ----------
  const OPT = [
    // bölmeli ağıl
    K({ L: { values: [24, 30, 36, 40, 48, 56, 60, 64, 72, 80, 84, 90, 96, 108, 120, 144] }, n: { min: 2, max: 4 }, x: "L * L / (8 * (n + 1))", d1: "L * L / 16", d2: "L * L / (4 * (n + 1))", d3: "L * L / (16 * (n + 1))", d4: "(L / (n + 3)) * (L / (n + 3))" }, ["L % (2 * (n + 1)) == 0", "L % 4 == 0"],
      T("Bir çiftçi, toplam {L} m telle dikdörtgen biçimli bir ağılın çevresini çevirecek ve kenarlardan birine paralel tellerle onu {n} bölmeye ayıracaktır (şekil). Ağılın toplam alanı en çok kaç m² olabilir?",
        "A farmer uses {L} m of fence in total for the boundary of a rectangular pen and for dividers parallel to one side that split it into {n} sections (figure). What is the largest possible total area, in m²?",
        "Ein Landwirt verwendet insgesamt {L} m Zaun für den Rand eines rechteckigen Pferchs und für Trennzäune parallel zu einer Seite, die ihn in {n} Abteile teilen (Abbildung). Wie groß ist die größtmögliche Gesamtfläche in m²?"),
      L3(["Yatay kenar g, dikey tel uzunluğu h: 2g + {=n+1}h = {L}.", "Alan g · h = h · ({L} − {=n+1}h) / 2; en büyük değer h = {=L/(2*(n+1)):k} ve g = {=L/4:k} iken olur.", "Alan = {=L/4:k} · {=L/(2*(n+1)):k} = {=x:k} m²."],
        ["Horizontal side g, vertical fences h: 2g + {=n+1}h = {L}.", "Area g · h = h · ({L} − {=n+1}h) / 2 is largest when h = {=L/(2*(n+1)):k} and g = {=L/4:k}.", "Area = {=L/4:k} · {=L/(2*(n+1)):k} = {=x:k} m²."],
        ["Waagerechte Seite g, senkrechte Zäune h: 2g + {=n+1}h = {L}.", "Die Fläche g · h = h · ({L} − {=n+1}h) / 2 ist am größten für h = {=L/(2*(n+1)):k} und g = {=L/4:k}.", "Fläche = {=L/4:k} · {=L/(2*(n+1)):k} = {=x:k} m²."]),
      { unit: "m²", figure: (v, f) => {
        const s = f.svg(320, 166);
        kutu(f, s, 40, 14, 240, 100, "liq");
        for (let i = 1; i < v.n; i++) s.add(f.line(40 + (240 * i) / v.n, 14, 40 + (240 * i) / v.n, 114, "ln thick"));
        s.add(et(f, 160, 134, L(f, "toplam tel: " + v.L + " m", "total fence: " + v.L + " m", "Zaun gesamt: " + v.L + " m"), { size: 13 }), et(f, 28, 64, "h"), et(f, 160, 150, v.n + " " + L(f, "bölme", "sections", "Abteile"), { size: 11 }));
        return s;
      } }),
    // fiyat ve gelir
    K({ u: { min: 8, max: 20 }, k: { min: 2, max: 8 }, d: { values: [2, 5] }, e: { values: [5, 10] }, p: "d * u", n: "e * (u + 2 * k)", x: "d * e * (u + k) * (u + k)", d1: "p * n", d2: "d * (u + 2 * k) * e * (u + k)", d3: "(p + d * (k + 1)) * (n - e * (k + 1))", d4: "p * (n - e * k)" }, ["p >= 20", "p <= 100"],
      T("Bir tiyatro, biletini {p} TL'den sattığında her gösteriye {n} seyirci geliyor. Bilet fiyatına yapılan her {d} TL'lik artışta seyirci sayısı {e} azalıyor. Bir gösteriden elde edilebilecek en büyük bilet geliri kaç TL'dir?",
        "A theatre sells {n} tickets per show at {p} TL. Every price increase of {d} TL loses {e} spectators. What is the largest possible ticket revenue per show, in TL?",
        "Ein Theater verkauft bei {p} TL pro Vorstellung {n} Karten. Jede Preiserhöhung um {d} TL kostet {e} Zuschauer. Welche größte Einnahme je Vorstellung ist möglich (TL)?"),
      L3(["t kez zam yapılırsa gelir R(t) = ({p} + {d}t)({n} − {e}t).", "Kökler t = −{u} ve t = {=u+2*k}; tepe ortadadır: t = {k}.", "R = {=p+d*k} · {=n-e*k} = {x} TL."],
        ["After t increases revenue is R(t) = ({p} + {d}t)({n} − {e}t).", "Zeros t = −{u} and t = {=u+2*k}; the vertex is halfway: t = {k}.", "R = {=p+d*k} · {=n-e*k} = {x} TL."],
        ["Nach t Erhöhungen ist die Einnahme R(t) = ({p} + {d}t)({n} − {e}t).", "Nullstellen t = −{u} und t = {=u+2*k}; der Scheitel liegt mittig: t = {k}.", "R = {=p+d*k} · {=n-e*k} = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 130);
        s.add(f.table(20, 18, [100, 90, 90], 32, [[L(f, "zam sayısı", "increases", "Erhöhungen"), L(f, "fiyat (TL)", "price (TL)", "Preis (TL)"), L(f, "seyirci", "audience", "Zuschauer")], ["0", String(v.p), String(v.n)], ["1", String(v.p + v.d), String(v.n - v.e)]]));
        return s;
      } }),
    // tel: kare + 2:1 dikdörtgen
    K({ L: { min: 34, max: 238, step: 17 }, x: "L * L / 34", d1: "L * L / 32", d2: "L * L / 16", d3: "L * L / 18", d4: "L * L / 68" }, [],
      T("{L} cm uzunluğunda bir tel iki parçaya kesiliyor. Bir parçasıyla bir kare, ötekiyle uzun kenarı kısa kenarının 2 katı olan bir dikdörtgen yapılıyor. İki şeklin alanları toplamı en az kaç cm² olabilir?",
        "A wire of length {L} cm is cut into two pieces. One is bent into a square, the other into a rectangle whose long side is twice its short side. What is the smallest possible sum of the two areas, in cm²?",
        "Ein {L} cm langer Draht wird in zwei Stücke geschnitten. Aus einem wird ein Quadrat, aus dem anderen ein Rechteck gebogen, dessen lange Seite doppelt so lang ist wie die kurze. Wie groß ist die kleinstmögliche Flächensumme in cm²?"),
      L3(["Karenin kenarı a, dikdörtgenin kısa kenarı b: 4a + 6b = {L}.", "a = ({L} − 6b) / 4 ve toplam alan a² + 2b², b'ye göre ikinci derecedir.", "En küçük değer b = {=3*L/34:k} iken {=x:k} cm²."],
        ["Square side a, short side b: 4a + 6b = {L}.", "With a = ({L} − 6b) / 4 the total area a² + 2b² is quadratic in b.", "Its minimum, at b = {=3*L/34:k}, is {=x:k} cm²."],
        ["Quadratseite a, kurze Rechteckseite b: 4a + 6b = {L}.", "Mit a = ({L} − 6b) / 4 ist die Summe a² + 2b² quadratisch in b.", "Ihr Minimum bei b = {=3*L/34:k} beträgt {=x:k} cm²."]),
      { unit: "cm²", figure: (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.line(20, 20, 300, 20, "ln thick"), f.line(160, 12, 160, 28, "ln"), et(f, 160, 42, L(f, "tel: " + v.L + " cm", "wire: " + v.L + " cm", "Draht: " + v.L + " cm")));
        kutu(f, s, 44, 62, 90, 90, "liq"); kutu(f, s, 176, 82, 100, 50, "liq2");
        s.add(et(f, 89, 166, "a"), et(f, 226, 148, "2b"), et(f, 286, 107, "b"), et(f, 34, 107, "a"));
        return s;
      } }),
    // dik üçgen içinde en büyük dikdörtgen: köşegen
    K({ j: { min: 1, max: 4 }, g: { min: 2, max: 12 }, a: "g * pick(j, 3, 5, 8, 7)", b: "g * pick(j, 4, 12, 15, 24)", c: "g * pick(j, 5, 13, 17, 25)", x: "c / 2", d1: "c", d2: "(a + b) / 2", d3: "a * b / 4", d4: "c / 4" }, ["b <= 100"],
      T("Dik kenarları {a} cm ve {b} cm olan dik üçgen biçimli bir kartondan, iki kenarı dik kenarlar üzerinde ve bir köşesi hipotenüste olan bir dikdörtgen kesilecektir. Alanı en büyük olan dikdörtgenin köşegeni kaç cm'dir?",
        "From a right-triangle piece of card with legs {a} cm and {b} cm a rectangle is cut with two sides on the legs and one corner on the hypotenuse. What is the diagonal of the rectangle of largest area, in cm?",
        "Aus einem rechtwinkligen Karton mit den Katheten {a} cm und {b} cm wird ein Rechteck mit zwei Seiten auf den Katheten und einer Ecke auf der Hypotenuse geschnitten. Wie lang ist die Diagonale des flächengrößten Rechtecks (cm)?"),
      L3(["Kenarlar u ve y ise benzerlikten y = {a} · (1 − u/{b}).", "Alan u · y en büyük u = {=b/2} iken olur; y = {=a/2:k}.", "Köşegen √({=b/2}² + {=a/2:k}²) = {=x:k} cm."],
        ["With sides u and y similarity gives y = {a} · (1 − u/{b}).", "The area u · y is largest for u = {=b/2}; then y = {=a/2:k}.", "Diagonal √({=b/2}² + {=a/2:k}²) = {=x:k} cm."],
        ["Mit den Seiten u und y folgt aus der Ähnlichkeit y = {a} · (1 − u/{b}).", "Die Fläche u · y ist am größten für u = {=b/2}; dann ist y = {=a/2:k}.", "Diagonale √({=b/2}² + {=a/2:k}²) = {=x:k} cm."]),
      { unit: "cm", figure: (v, f) => {
        const k = Math.min(230 / v.b, 130 / v.a), x0 = 50, y0 = 156, W = v.b * k, H = v.a * k, s = f.svg(320, 190);
        kutu(f, s, x0, y0 - H * 0.6, W * 0.4, H * 0.6, "liq2");
        s.add(f.line(x0, y0, x0 + W, y0, "ln thick"), f.line(x0, y0, x0, y0 - H, "ln thick"), f.line(x0, y0 - H, x0 + W, y0, "ln thick"), et(f, x0 + W / 2, y0 + 16, v.b + " cm"), et(f, x0 - 8, y0 - H / 2, v.a + " cm", { a: "end" }));
        return s;
      } }),
    // iki teknenin en yakın uzaklığı
    K({ z: { values: [15, 20, 25, 30, 35, 40] }, t: { values: [0, 1] }, u: "if(t == 1, 3 * z / 5, 4 * z / 5)", w: "if(t == 1, 4 * z / 5, 3 * z / 5)", a: { values: [10, 15, 20, 30, 40, 45, 50, 60] }, x: "a * w / z", d1: "a * u / z", d2: "a", d3: "a * w / (u + w)", d4: "a * u / (z * z)" }, [],
      T("Bir limanın {a} km batısındaki A teknesi limana doğru saatte {u} km hızla yol alıyor. Aynı anda limandan ayrılan B teknesi saatte {w} km hızla kuzeye gidiyor. İki tekne arasındaki en kısa uzaklık kaç km olur?",
        "Boat A, {a} km west of a harbour, sails towards it at {u} km/h. At the same moment boat B leaves the harbour and sails north at {w} km/h. What is the shortest distance between the boats, in km?",
        "Boot A liegt {a} km westlich eines Hafens und fährt mit {u} km/h auf ihn zu. Gleichzeitig verlässt Boot B den Hafen und fährt mit {w} km/h nach Norden. Wie groß ist der kleinste Abstand der Boote (km)?"),
      L3(["t saat sonra uzaklığın karesi d² = ({a} − {u}t)² + ({w}t)².", "t'ye göre ikinci derece ifade en küçük t = {a} · {u} / {=u*u+w*w} iken olur.", "d² = {=x*x:k} ve d = {=x:k} km."],
        ["After t hours d² = ({a} − {u}t)² + ({w}t)².", "This quadratic in t is smallest at t = {a} · {u} / {=u*u+w*w}.", "d² = {=x*x:k}, so d = {=x:k} km."],
        ["Nach t Stunden ist d² = ({a} − {u}t)² + ({w}t)².", "Dieser quadratische Term ist am kleinsten für t = {a} · {u} / {=u*u+w*w}.", "d² = {=x*x:k}, also d = {=x:k} km."]),
      { unit: "km", figure: (v, f) => {
        const s = f.svg(320, 190), px = 240, py = 150;
        s.add(f.line(16, py, 304, py, "dash"), f.line(px, py, px, 14, "dash"), f.circle(px, py, 6, "dot"), et(f, px + 10, py + 16, L(f, "liman", "harbour", "Hafen"), { a: "start" }));
        s.add(f.circle(50, py, 7, "liq2"), f.circle(50, py, 7, "ln"), f.arrow(62, py - 10, 122, py - 10, "ln"), et(f, 50, py + 18, "A"), et(f, 96, py - 24, v.u + " " + L(f, "km/sa", "km/h", "km/h"), { size: 11 }));
        s.add(f.arrow(px + 12, py - 24, px + 12, py - 84, "ln"), et(f, px + 18, py - 54, v.w + " " + L(f, "km/sa", "km/h", "km/h"), { a: "start", size: 11 }), et(f, px - 10, py - 40, "B", { a: "end" }), f.dimH(50, px, py + 34, v.a + " km"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-optimizasyon", topic: "mat-problemler", level: 3, kesir: true, ...OPT[0], scenarios: [{}, ...OPT.slice(1)] });

  // ---------- 3) Eşitsizlik sistemi ----------
  const SIS = [
    // bahçe: çevre ve alan koşulu
    K({ r: { min: 3, max: 9 }, d: { min: 2, max: 8 }, n: { min: 3, max: 9 }, e: { values: [0, 2] }, M: "r + n - 1", P: "4 * M + 2 * d + e", A: "r * (r + d)", x: "n", d1: "n - 1", d2: "M", d3: "r", d4: "n + 1" }, ["r != n - 1", "r != n", "r != n + 1"],
      T("Dikdörtgen biçimli bir bahçenin uzun kenarı kısa kenarından {d} m fazladır. Bahçenin çevresi en çok {P} m, alanı en az {A} m² olacaktır. Kısa kenarın metre cinsinden uzunluğu bir tam sayı olduğuna göre kaç farklı değer alabilir?",
        "The long side of a rectangular garden is {d} m longer than the short side. The perimeter must be at most {P} m and the area at least {A} m². If the short side is a whole number of metres, how many values can it take?",
        "Die lange Seite eines rechteckigen Gartens ist {d} m länger als die kurze. Der Umfang darf höchstens {P} m betragen, die Fläche muss mindestens {A} m² sein. Die kurze Seite ist eine ganze Zahl in Metern; wie viele Werte sind möglich?"),
      L3(["Kısa kenar s: 2(2s + {d}) ≤ {P} ise s ≤ {=(P-2*d)/4:k}.", "s(s + {d}) ≥ {A} ise (s − {r})(s + {=r+d}) ≥ 0, s ≥ {r}.", "s = {r}, …, {M}: {x} değer."],
        ["Short side s: 2(2s + {d}) ≤ {P} gives s ≤ {=(P-2*d)/4:k}.", "s(s + {d}) ≥ {A} gives (s − {r})(s + {=r+d}) ≥ 0, so s ≥ {r}.", "s = {r}, …, {M}: {x} values."],
        ["Kurze Seite s: 2(2s + {d}) ≤ {P} ergibt s ≤ {=(P-2*d)/4:k}.", "s(s + {d}) ≥ {A} ergibt (s − {r})(s + {=r+d}) ≥ 0, also s ≥ {r}.", "s = {r}, …, {M}: {x} Werte."]),
      { figure: (v, f) => {
        const s = f.svg(320, 150);
        kutu(f, s, 60, 14, 200, 100, "liq3");
        s.add(et(f, 48, 64, "s", { a: "end" }), et(f, 160, 132, "s + " + v.d), et(f, 160, 52, L(f, "çevre ≤ " + v.P + " m", "perimeter ≤ " + v.P + " m", "Umfang ≤ " + v.P + " m")), et(f, 160, 80, L(f, "alan ≥ " + v.A + " m²", "area ≥ " + v.A + " m²", "Fläche ≥ " + v.A + " m²")));
        return s;
      } }),
    // rasyonel eşitsizlik + x² koşulu
    K({ a: { min: -5, max: -1 }, c: { min: 0, max: 2 }, g: { min: 2, max: 5 }, m: { min: 9, max: 40 }, b: "c + g", q: "floor(sqrt(m))", x: "a + q + 1 + min(b, q) - c", d1: "x + 1", d2: "b - a + 1", d3: "min(b, q) - c", d4: "2 * q + 1" }, ["q >= 0 - a", "q > c"],
      T("(x {if:a < 0|+ {=0-a}|− {a}})(x − {b}) / {if:c == 0|x|(x − {c})} ≤ 0 ve x² ≤ {m} eşitsizliklerini birlikte sağlayan kaç tam sayı x vardır?",
        "How many integers x satisfy both (x {if:a < 0|+ {=0-a}|− {a}})(x − {b}) / {if:c == 0|x|(x − {c})} ≤ 0 and x² ≤ {m}?",
        "Wie viele ganze Zahlen x erfüllen zugleich (x {if:a < 0|+ {=0-a}|− {a}})(x − {b}) / {if:c == 0|x|(x − {c})} ≤ 0 und x² ≤ {m}?"),
      L3(["Sıfır yapan değerler {a}, {c}, {b}; {c} tanımsız yapar. İşaret tablosu: x ≤ {a} ya da {c} &lt; x ≤ {b}.", "x² ≤ {m} ise −{q} ≤ x ≤ {q}.", "Tam sayılar: {=a+q+1} + {=min(b,q)-c} = {x} tane."],
        ["Critical values {a}, {c}, {b}; x = {c} is excluded. Sign table: x ≤ {a} or {c} &lt; x ≤ {b}.", "x² ≤ {m} gives −{q} ≤ x ≤ {q}.", "Integers: {=a+q+1} + {=min(b,q)-c} = {x}."],
        ["Kritische Werte {a}, {c}, {b}; x = {c} ist ausgeschlossen. Vorzeichentabelle: x ≤ {a} oder {c} &lt; x ≤ {b}.", "x² ≤ {m} ergibt −{q} ≤ x ≤ {q}.", "Ganze Zahlen: {=a+q+1} + {=min(b,q)-c} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 96), lo = v.a - 2, hi = v.b + 2, X = (t) => 24 + ((t - lo) / (hi - lo)) * 272;
        s.add(f.arrow(12, 46, 310, 46, "ln"), et(f, 310, 64, "x", { size: 11 }));
        [[v.a, true], [v.c, false], [v.b, true]].forEach(([t, dolu]) => { s.add(dolu ? f.circle(X(t), 46, 5, "dot") : f.circle(X(t), 46, 5, "ln"), et(f, X(t), 68, eksi(t))); });
        s.add(f.text(160, 18, L(f, "payı ve paydayı sıfır yapan değerler", "zeros of numerator and denominator", "Nullstellen von Zähler und Nenner"), { size: 11 }));
        return s;
      } }),
    // dar açılı üçgen
    K({ a: { min: 6, max: 18 }, b: { min: 5, max: 17 }, lo: "floor(sqrt(a * a - b * b)) + 1", hi: "ceil(sqrt(a * a + b * b)) - 1", x: "hi - lo + 1", d1: "2 * b - 1", d2: "hi - (a - b)", d3: "a + b - lo", d4: "x + 1" }, ["a > b", "a <= 1.8 * b"],
      T("Kenar uzunlukları {a} cm, {b} cm ve x cm olan üçgenin bütün açıları dardır. x bir tam sayı olduğuna göre kaç farklı değer alabilir?",
        "A triangle with sides {a} cm, {b} cm and x cm has only acute angles. If x is an integer, how many values can it take?",
        "Ein Dreieck mit den Seiten {a} cm, {b} cm und x cm hat nur spitze Winkel. Wenn x eine ganze Zahl ist, wie viele Werte sind möglich?"),
      L3(["Dar açı koşulu: x² &lt; {a}² + {b}² = {=a*a+b*b} ve {a}² &lt; x² + {b}².", "Yani {=a*a-b*b} &lt; x² &lt; {=a*a+b*b} (üçgen eşitsizliği de sağlanır).", "x = {lo}, …, {hi}: {x} değer."],
        ["Acute means x² &lt; {a}² + {b}² = {=a*a+b*b} and {a}² &lt; x² + {b}².", "So {=a*a-b*b} &lt; x² &lt; {=a*a+b*b} (the triangle inequality then holds).", "x = {lo}, …, {hi}: {x} values."],
        ["Spitzwinklig: x² &lt; {a}² + {b}² = {=a*a+b*b} und {a}² &lt; x² + {b}².", "Also {=a*a-b*b} &lt; x² &lt; {=a*a+b*b} (die Dreiecksungleichung gilt dann).", "x = {lo}, …, {hi}: {x} Werte."]),
      { figure: (v, f) => {
        const s = f.svg(320, 180), a = v.a, b = v.b, g = (70 * Math.PI) / 180, k = Math.min(200 / a, 120 / (b * Math.sin(g))), x0 = 160 - (a * k) / 2, y0 = 150;
        const P = [x0 + b * Math.cos(g) * k, y0 - b * Math.sin(g) * k], A = [x0, y0], B = [x0 + a * k, y0];
        s.add(f.poly([A, B, P], "liq"), f.line(A[0], A[1], B[0], B[1], "ln thick"), f.line(A[0], A[1], P[0], P[1], "ln thick"), f.line(P[0], P[1], B[0], B[1], "ln thick"));
        s.add(et(f, (A[0] + B[0]) / 2, y0 + 16, a + " cm"), et(f, (A[0] + P[0]) / 2 - 8, (A[1] + P[1]) / 2, b + " cm", { a: "end" }), et(f, (B[0] + P[0]) / 2 + 8, (B[1] + P[1]) / 2 - 4, "x cm", { a: "start" }));
        return s;
      } }),
    // parabol, yatay ve eğik doğru arasında
    K({ p: { min: -7, max: -2 }, qq: { min: 3, max: 9 }, m: { values: [2, 3, 5, 6, 7, 8, 10, 11, 12] }, sm: "p + qq", tm: "0 - p * qq", h: "floor(sqrt(m))", x: "qq - h + if(0 - p > h, 0 - p - h, 0)", d1: "qq - p + 1", d2: "qq - h", d3: "x + 1", d4: "qq - p + 1 - x" }, ["sm != 0", "h < qq"],
      T("y = x² parabolü üzerinde, y = {m} doğrusunun üstünde kalan fakat y = {if:sm == 1|x|{if:sm == -1|−x|{sm}x}} + {tm} doğrusunun üstüne çıkmayan noktaların apsisi kaç farklı tam sayı değeri alabilir?",
        "For how many integers x does the point of y = x² lie above the line y = {m} but not above the line y = {if:sm == 1|x|{if:sm == -1|−x|{sm}x}} + {tm}?",
        "Für wie viele ganze Zahlen x liegt der Punkt von y = x² oberhalb der Geraden y = {m}, aber nicht oberhalb der Geraden y = {if:sm == 1|x|{if:sm == -1|−x|{sm}x}} + {tm}?"),
      L3(["Koşullar: x² &gt; {m} ve x² ≤ {if:sm == 1|x|{if:sm == -1|−x|{sm}x}} + {tm}.", "İkincisi (x {if:p < 0|+ {=0-p}|− {p}})(x − {qq}) ≤ 0: {p} ≤ x ≤ {qq}.", "x² &gt; {m} için |x| ≥ {=h+1} olmalıdır: {x} tam sayı."],
        ["Conditions: x² &gt; {m} and x² ≤ {if:sm == 1|x|{if:sm == -1|−x|{sm}x}} + {tm}.", "The second is (x + {=0-p})(x − {qq}) ≤ 0: {p} ≤ x ≤ {qq}.", "x² &gt; {m} needs |x| ≥ {=h+1}: {x} integers."],
        ["Bedingungen: x² &gt; {m} und x² ≤ {if:sm == 1|x|{if:sm == -1|−x|{sm}x}} + {tm}.", "Die zweite ist (x + {=0-p})(x − {qq}) ≤ 0: {p} ≤ x ≤ {qq}.", "x² &gt; {m} verlangt |x| ≥ {=h+1}: {x} ganze Zahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), a = v.p - 0.8, b = v.qq + 0.8, ym = Math.max(a * a, b * b), d = duzlem(f, s, a - 0.5, b + 0.5, -ym * 0.06, ym * 1.04, { h: 170 }), g = (x) => v.sm * x + v.tm;
        s.add(d.egri((x) => x * x, a, b), d.egri(g, a, b, "plot"), f.line(d.X(a), d.Y(v.m), d.X(b), d.Y(v.m), "dash"));
        s.add(et(f, 312, 222, "y = x², y = " + (Math.abs(v.sm) === 1 ? (v.sm < 0 ? "−" : "") : eksi(v.sm)) + "x + " + v.tm + ", y = " + v.m, { a: "end", size: 11 }));
        return s;
      } }),
    // iki musluk
    K({ d: { min: 2, max: 10 }, T: { min: 4, max: 12 }, L: { min: 1, max: 3 }, hi: "floor((2 * T - d + sqrt(d * d + 4 * T * T)) / 2)", x: "hi - L + 1", d1: "hi", d2: "T - L + 1", d3: "2 * T - L + 1", d4: "x + 1" }, ["x >= 3"],
      T("Bir havuzu A musluğu tek başına x saatte, B musluğu tek başına x + {d} saatte dolduruyor. İki musluk birlikte açıldığında havuz en çok {T} saatte dolacak ve x en az {L} olacaktır. x tam sayı olduğuna göre kaç farklı değer alabilir?",
        "Tap A fills a pool alone in x hours, tap B in x + {d} hours. With both taps the pool must be full in at most {T} hours, and x is at least {L}. If x is an integer, how many values can it take?",
        "Hahn A füllt ein Becken allein in x Stunden, Hahn B in x + {d} Stunden. Mit beiden soll es in höchstens {T} Stunden voll sein, und x ist mindestens {L}. Wie viele ganzzahlige Werte kann x annehmen?"),
      L3(["1/x + 1/(x + {d}) ≥ 1/{T} eşitsizliğinde x &gt; 0 olduğundan paydalar pozitiftir.", "{T}(2x + {d}) ≥ x(x + {d}), yani x² {if:d > 2*T|+ {=d-2*T}x|{if:d < 2*T|− {=2*T-d}x|}} − {=T*d} ≤ 0; en büyük tam sayı çözüm {hi}.", "x = {L}, …, {hi}: {x} değer."],
        ["In 1/x + 1/(x + {d}) ≥ 1/{T} with x &gt; 0 the denominators are positive.", "{T}(2x + {d}) ≥ x(x + {d}), i.e. x² {if:d > 2*T|+ {=d-2*T}x|{if:d < 2*T|− {=2*T-d}x|}} − {=T*d} ≤ 0; the largest integer solution is {hi}.", "x = {L}, …, {hi}: {x} values."],
        ["In 1/x + 1/(x + {d}) ≥ 1/{T} sind wegen x &gt; 0 alle Nenner positiv.", "{T}(2x + {d}) ≥ x(x + {d}), also x² {if:d > 2*T|+ {=d-2*T}x|{if:d < 2*T|− {=2*T-d}x|}} − {=T*d} ≤ 0; die größte ganze Lösung ist {hi}.", "x = {L}, …, {hi}: {x} Werte."]),
      { figure: (v, f) => {
        const s = f.svg(320, 170);
        [[64, "A", "x"], [184, "B", "x + " + v.d]].forEach(([x, ad, t]) => { s.add(f.line(x, 8, x, 36, "ln thick"), f.line(x - 14, 36, x + 14, 36, "ln thick"), f.line(x, 40, x, 66, "dash"), et(f, x + 16, 20, ad + ": " + t + " " + L(f, "sa", "h", "h"), { a: "start" })); });
        s.add(f.rect(50, 100, 220, 46, "liq"), f.path("M50,70 L50,146 L270,146 L270,70", "ln thick"), et(f, 160, 124, L(f, "birlikte ≤ " + v.T + " saat", "together ≤ " + v.T + " h", "zusammen ≤ " + v.T + " h")));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-esitsizlik-sistem", topic: "mat-cebir", level: 3, kesir: true, ...SIS[0], scenarios: [{}, ...SIS.slice(1)] });
})();
