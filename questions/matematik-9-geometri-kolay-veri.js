// MATEMATİK · 9. sınıf (#306): geometri yargıları, tek adımlık mantık ve katı cisim soruları. Her kalıpta 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-geometri-kolay-veri.js açıları ve uzunlukları koordinat kurup ölçerek, mantık ve katı
// sorularını sayarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const topla = (n, fn) => Array.from({ length: n }, (_, i) => `(${fn(i)})`).join(" + ");
  const diger = { d1: "1 + x % 5", d2: "1 + (x + 1) % 5", d3: "1 + (x + 2) % 5", d4: "1 + (x + 3) % 5" };
  const RAD = Math.PI / 180;
  // üçgen: taban BC ve B, C açıları (derece) ile köşeler; kutuya sığdırılır
  const ucgen = (B, C, w, h, x0, y0) => {
    const ab = Math.sin(C * RAD) / Math.sin((B + C) * RAD), A = [ab * Math.cos(B * RAD), ab * Math.sin(B * RAD)];
    const xs = [0, 1, A[0]], sc = Math.min(w / (Math.max(...xs) - Math.min(...xs)), h / A[1]), m = Math.min(...xs);
    const P = ([x, y]) => [x0 + (x - m) * sc, y0 + h - y * sc];
    return { A: P(A), B: P([0, 0]), C: P([1, 0]), sc };
  };
  const koseler = (s, f, P, adlar) => [["A", P.A, 0, -12], ["B", P.B, -12, 6], ["C", P.C, 12, 6]].forEach(([n, p, dx, dy], i) => s.add(f.text(p[0] + dx, p[1] + dy, (adlar || ["A", "B", "C"])[i], { size: 13, cls: "b", halo: true })));
  // kenar uzunluğu yazısı: kenarın ortasından dışarı doğru
  const kenar = (s, f, p, q, o, t) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; let nx = q[1] - p[1], ny = p[0] - q[0]; const u = Math.hypot(nx, ny) || 1; nx /= u; ny /= u; if ((mx - o[0]) * nx + (my - o[1]) * ny < 0) { nx = -nx; ny = -ny; } s.add(f.text(mx + nx * 15, my + ny * 13, t, { size: 12, halo: true })); };
  const merkez = (P) => [(P.A[0] + P.B[0] + P.C[0]) / 3, (P.A[1] + P.B[1] + P.C[1]) / 3];
  const ucKenar = (a, b, c, w, h, x0, y0) => { const B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) / RAD, C = Math.acos((a * a + b * b - c * c) / (2 * a * b)) / RAD; return ucgen(B, C, w, h, x0, y0); };
  const enb = "if(a > b and a > c, 1, if(b > c, 2, 3))";
  const kenarAd = (v) => `{if:${v} == 1|[BC]|{if:${v} == 2|[AC]|[AB]}}`;
  const koseAd = (v) => `{if:${v} == 1|A|{if:${v} == 2|B|C}}`;

  // ---------- 1) Geometri yargıları ----------
  const GY = [
    {
      vars: { ...FL, al: { min: 40, max: 75 }, V1: "if(s1 == 1, al, 180 - al)", V2: "if(s2 == 1, 180 - al, al)", V3: "if(s3 == 1, 2 * al, 180)" }, where: [],
      text: yg("Şekilde d₁ ∥ d₂ olup k doğrusu bu iki doğruyu kesmektedir.", "In the figure d₁ ∥ d₂ and line k crosses both.", "In der Abbildung ist d₁ ∥ d₂; die Gerade k schneidet beide."),
      statements: Y3(T("x = {V1}° olur.", "x = {V1}°.", "x = {V1}°."), "s1 == 1",
        T("y = {V2}° olur.", "y = {V2}°.", "y = {V2}°."), "s2 == 1",
        T("x + z = {V3}° olur.", "x + z = {V3}°.", "x + z = {V3}°."), "s3 == 1"),
      steps: T(["x, ölçüsü {al}° olan açının yöndeş açısıdır: x = {al}°.", "y, x ile bütünlerdir: y = {=180-al}°.", "z, ölçüsü {al}° olan açının ters açısıdır: x + z = {=2*al}°."],
        ["x is the corresponding angle of {al}°: x = {al}°.", "y is supplementary to x: y = {=180-al}°.", "z is vertically opposite to {al}°: x + z = {=2*al}°."],
        ["x ist Stufenwinkel zu {al}°: x = {al}°.", "y ergänzt x zu 180°: y = {=180-al}°.", "z ist Scheitelwinkel zu {al}°: x + z = {=2*al}°."]),
    },
    {
      vars: { ...FL, a: { min: 45, max: 95 }, b: { min: 35, max: 75 }, c: "180 - a - b", V1: "if(s1 == 1, a + b, 180 - b)", V2: "if(s2 == 1, c, 180 - c)", L: enb, G: "if(s3 == 1, L, 1 + L % 3)" }, where: ["c >= 30", "c != 90", "a != b", "b != c", "a != c", "180 - b != a + b"],
      text: yg("Şekildeki ABC üçgeninde m(A) = {a}° ve m(B) = {b}° olarak veriliyor. [BC] kenarı C yönünde D noktasına uzatılmıştır.", "In triangle ABC, angle A = {a}° and angle B = {b}°. Side [BC] is extended beyond C to D.", "Im Dreieck ABC ist Winkel A = {a}° und Winkel B = {b}°. Die Seite [BC] ist über C hinaus bis D verlängert."),
      statements: Y3(T("C köşesindeki dış açı olan ACD açısı {V1}° olur.", "The exterior angle ACD at C is {V1}°.", "Der Außenwinkel ACD bei C ist {V1}°."), "s1 == 1",
        T("ACB açısının ölçüsü {V2}° olur.", "Angle ACB measures {V2}°.", "Der Winkel ACB misst {V2}°."), "s2 == 1",
        T("Üçgenin en uzun kenarı " + kenarAd("G") + " kenarıdır.", "The longest side of the triangle is " + kenarAd("G") + ".", "Die längste Seite ist " + kenarAd("G") + "."), "s3 == 1"),
      steps: T(["Dış açı, komşu olmayan iki iç açının toplamıdır: {a}° + {b}° = {=a+b}°.", "m(ACB) = 180° − {=a+b}° = {c}°.", "En büyük açının karşısındaki kenar en uzundur: " + kenarAd("L") + "."],
        ["An exterior angle equals the sum of the two remote angles: {a}° + {b}° = {=a+b}°.", "Angle ACB = 180° − {=a+b}° = {c}°.", "The side opposite the largest angle is longest: " + kenarAd("L") + "."],
        ["Außenwinkel = Summe der nicht anliegenden Winkel: {a}° + {b}° = {=a+b}°.", "Winkel ACB = 180° − {=a+b}° = {c}°.", "Die Seite gegenüber dem größten Winkel ist die längste: " + kenarAd("L") + "."]),
    },
    {
      vars: { ...FL, a: { min: 4, max: 12 }, b: { min: 4, max: 12 }, c: { min: 4, max: 12 }, L: enb, G: "if(s1 == 1, L, 1 + L % 3)", m: "max(a, b, c)", q: "a * a + b * b + c * c - 2 * m * m", I: "if(q > 0, s3, 1 - s3)", gt: "if(a > b, s2, 1 - s2)" }, where: ["a + b > c + 1", "a + c > b + 1", "b + c > a + 1", "a != b", "b != c", "a != c", "q != 0"],
      text: yg("Şekildeki ABC üçgeninde |BC| = {a} cm, |AC| = {b} cm ve |AB| = {c} cm'dir.", "In triangle ABC, |BC| = {a} cm, |AC| = {b} cm and |AB| = {c} cm.", "Im Dreieck ABC ist |BC| = {a} cm, |AC| = {b} cm und |AB| = {c} cm."),
      statements: Y3(T("En büyük açı " + koseAd("G") + " köşesindeki açıdır.", "The largest angle is at vertex " + koseAd("G") + ".", "Der größte Winkel liegt bei " + koseAd("G") + "."), "s1 == 1",
        T("m(A) {if:gt == 1|&gt;|&lt;} m(B) eşitsizliği doğrudur.", "The inequality m(A) {if:gt == 1|&gt;|&lt;} m(B) is true.", "Die Ungleichung m(A) {if:gt == 1|&gt;|&lt;} m(B) ist wahr."), "s2 == 1",
        T("ABC üçgeni {if:I == 1|dar|geniş} açılı bir üçgendir.", "Triangle ABC is {if:I == 1|acute|obtuse}.", "Das Dreieck ABC ist {if:I == 1|spitzwinklig|stumpfwinklig}."), "s3 == 1"),
      steps: T(["En uzun kenar {m} cm'dir; karşısındaki açı en büyüktür.", "A'nın karşısında {a} cm, B'nin karşısında {b} cm vardır.", "En uzun kenarın karesi {=m*m}, diğerlerinin kareleri toplamı {=a*a+b*b+c*c-m*m} ile karşılaştırılır."],
        ["The longest side is {m} cm; the opposite angle is the largest.", "Opposite A is {a} cm, opposite B is {b} cm.", "Compare {=m*m} with the sum of the other squares {=a*a+b*b+c*c-m*m}."],
        ["Die längste Seite ist {m} cm; der gegenüberliegende Winkel ist der größte.", "Gegenüber A liegen {a} cm, gegenüber B {b} cm.", "Vergleiche {=m*m} mit der Summe der anderen Quadrate {=a*a+b*b+c*c-m*m}."]),
    },
    {
      vars: { ...FL, a: { min: 4, max: 8 }, b: { min: 3, max: 7 }, c: { min: 4, max: 8 }, k: { min: 2, max: 3 }, V1: "if(s1 == 1, k, k + 1)", P: "a + b + c", V2: "if(s2 == 1, k * P, P + 3 * k)", V3: "if(s3 == 1, k * k, k)" }, where: ["a + b > c + 1", "a + c > b + 1", "b + c > a + 1", "k * P != P + 3 * k"],
      text: yg("Şekilde ABC ~ DEF olan iki üçgen verilmiştir; DEF üçgeninin kenarları ABC'ninkilerin aynı katıdır.", "The figure shows similar triangles ABC ~ DEF; each side of DEF is the same multiple of the matching side of ABC.", "Die Abbildung zeigt ähnliche Dreiecke ABC ~ DEF; jede Seite von DEF ist dasselbe Vielfache der entsprechenden Seite von ABC."),
      statements: Y3(T("DEF'nin ABC'ye benzerlik oranı {V1} olur.", "The similarity ratio of DEF to ABC is {V1}.", "Das Ähnlichkeitsverhältnis von DEF zu ABC ist {V1}."), "s1 == 1",
        T("DEF üçgeninin çevresi {V2} cm olur.", "The perimeter of DEF is {V2} cm.", "Der Umfang von DEF ist {V2} cm."), "s2 == 1",
        T("DEF'nin alanı ABC'nin alanının {V3} katıdır.", "The area of DEF is {V3} times that of ABC.", "Der Inhalt von DEF ist das {V3}-Fache von ABC."), "s3 == 1"),
      steps: T(["|DE| / |AB| = {=k*c} / {c} = {k}.", "Çevre de aynı oranla büyür: {k} · {P} = {=k*P} cm.", "Alanlar oranı benzerlik oranının karesidir: {=k*k}."],
        ["|DE| / |AB| = {=k*c} / {c} = {k}.", "Perimeter scales the same: {k} · {P} = {=k*P} cm.", "Areas scale with the square: {=k*k}."],
        ["|DE| / |AB| = {=k*c} / {c} = {k}.", "Der Umfang wächst gleich: {k} · {P} = {=k*P} cm.", "Flächen wachsen im Quadrat: {=k*k}."]),
    },
    {
      vars: { ...FL, t: { min: 1, max: 5 }, p: "pick(t, 3, 6, 5, 9, 8)", q: "pick(t, 4, 8, 12, 12, 15)", r: "pick(t, 5, 10, 13, 15, 17)", V1: "if(s1 == 1, p * p + q * q, (p + q) * (p + q))", V2: "if(s2 == 1, p + q + r, p + q + r + 2)", V3: "if(s3 == 1, p * q / 2, p * q)" }, where: [],
      text: yg("Dik kenarları {p} cm ve {q} cm olan şekildeki dik üçgenin hipotenüsü üzerine bir kare kurulmuştur.", "A square is built on the hypotenuse of the right triangle with legs {p} cm and {q} cm.", "Über der Hypotenuse des rechtwinkligen Dreiecks mit den Katheten {p} cm und {q} cm ist ein Quadrat errichtet."),
      statements: Y3(T("Karenin alanı {V1} cm² olur.", "The area of the square is {V1} cm².", "Der Flächeninhalt des Quadrats ist {V1} cm²."), "s1 == 1",
        T("Dik üçgenin çevresi {V2} cm olur.", "The perimeter of the triangle is {V2} cm.", "Der Umfang des Dreiecks ist {V2} cm."), "s2 == 1",
        T("Dik üçgenin alanı {V3} cm² olur.", "The area of the triangle is {V3} cm².", "Der Flächeninhalt des Dreiecks ist {V3} cm²."), "s3 == 1"),
      steps: T(["Pisagor: {p}² + {q}² = {=p*p+q*q} olup hipotenüs {r} cm'dir.", "Çevre {p} + {q} + {r} = {=p+q+r} cm'dir.", "Alan {p} · {q} / 2 = {=p*q/2} cm²'dir."],
        ["Pythagoras: {p}² + {q}² = {=p*p+q*q}, hypotenuse {r} cm.", "Perimeter {p} + {q} + {r} = {=p+q+r} cm.", "Area {p} · {q} / 2 = {=p*q/2} cm²."],
        ["Pythagoras: {p}² + {q}² = {=p*p+q*q}, Hypotenuse {r} cm.", "Umfang {p} + {q} + {r} = {=p+q+r} cm.", "Fläche {p} · {q} / 2 = {=p*q/2} cm²."]),
    },
  ];
  add({ id: "mat-9-geometri-yargi2", topic: "mat-geometri", level: 2, type: "statements", ...GY[0], scenarios: [{}, ...GY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 180), y1 = 52, y2 = 132, dx = (y2 - y1) / Math.tan(v.al * RAD), xu = 160 + dx / 2, xl = 160 - dx / 2, u = [Math.cos(v.al * RAD), -Math.sin(v.al * RAD)];
      s.add(f.line(30, y1, 290, y1, "ln"), f.line(30, y2, 290, y2, "ln"), f.text(302, y1, "d₁", { size: 13 }), f.text(302, y2, "d₂", { size: 13 }));
      s.add(f.line(xl - 34 * u[0], y2 - 34 * u[1], xu + 34 * u[0], y1 + 34 * u[1], "ln"), f.text(xu + 40 * u[0] + 8, y1 + 38 * u[1], "k", { size: 13 }));
      const etiket = (x, y, deg, t) => s.add(f.text(x + 24 * Math.cos(deg * RAD), y - 20 * Math.sin(deg * RAD), t, { size: 13, cls: "b", halo: true }));
      etiket(xu, y1, v.al / 2, f.n(v.al) + "°"); etiket(xl, y2, v.al / 2, "x"); etiket(xl, y2, (180 + v.al) / 2, "y"); etiket(xu, y1, 180 + v.al / 2, "z");
      return s; },
    (v, f) => { const s = f.svg(320, 176), P = ucgen(v.b, v.c, 190, 122, 30, 24);
      s.add(f.poly([P.A, P.B, P.C], "obj"), f.line(P.C[0], P.C[1], P.C[0] + 64, P.C[1], "ln"), f.text(P.C[0] + 72, P.C[1] + 5, "D", { size: 13, cls: "b" }));
      koseler(s, f, { ...P, C: [P.C[0] - 12, P.C[1] + 11] });
      const ic = (p, q, r, t) => { const d = [(q[0] + r[0]) / 2 - p[0], (q[1] + r[1]) / 2 - p[1]], n = Math.hypot(d[0], d[1]); s.add(f.text(p[0] + (d[0] / n) * 27, p[1] + (d[1] / n) * 22, t, { size: 11, halo: true })); };
      ic(P.A, P.B, P.C, f.n(v.a) + "°"); ic(P.B, P.A, P.C, f.n(v.b) + "°");
      return s; },
    (v, f) => { const s = f.svg(320, 180), P = ucKenar(v.a, v.b, v.c, 220, 120, 50, 30), o = merkez(P);
      s.add(f.poly([P.A, P.B, P.C], "obj")); koseler(s, f, P);
      kenar(s, f, P.B, P.C, o, f.n(v.a) + " cm"); kenar(s, f, P.A, P.C, o, f.n(v.b) + " cm"); kenar(s, f, P.A, P.B, o, f.n(v.c) + " cm");
      return s; },
    (v, f) => { const s = f.svg(320, 180), B = ucKenar(v.a, v.b, v.c, 150, 126, 150, 24), P = ucKenar(v.a, v.b, v.c, 150 / v.k, 126 / v.k, 36, 150 - 126 / v.k);
      s.add(f.poly([P.A, P.B, P.C], "obj"), f.poly([B.A, B.B, B.C], "obj")); koseler(s, f, P); koseler(s, f, B, ["D", "E", "F"]);
      s.add(f.text(8, 14, "|AB| = " + f.n(v.c) + " cm", { size: 12, a: "start" }), f.text(8, 30, "|BC| = " + f.n(v.a) + " cm", { size: 12, a: "start" }), f.text(8, 46, "|AC| = " + f.n(v.b) + " cm", { size: 12, a: "start" }));
      kenar(s, f, B.A, B.B, merkez(B), f.n(v.k * v.c) + " cm");
      return s; },
    (v, f) => { const sc = 128 / (v.p + v.q), s = f.svg(320, 196), O = [106, 160], Bp = [O[0] + v.q * sc * 1.0, O[1]], Ap = [O[0], O[1] - v.p * sc];
      const d = [Bp[0] - Ap[0], Bp[1] - Ap[1]], n = [-d[1], d[0]];
      const kare = [Ap, Bp, [Bp[0] - n[0], Bp[1] - n[1]], [Ap[0] - n[0], Ap[1] - n[1]]];
      s.add(f.poly([O, Bp, Ap], "obj"), f.poly(kare, "liq"));
      kare.forEach((p, i) => s.add(f.line(p[0], p[1], kare[(i + 1) % 4][0], kare[(i + 1) % 4][1], "ln")));
      s.add(f.rect(O[0], O[1] - 9, 9, 9, "ln"), f.text(O[0] - 12, (O[1] + Ap[1]) / 2, f.n(v.p) + " cm", { size: 13, a: "end" }), f.text((O[0] + Bp[0]) / 2, O[1] + 14, f.n(v.q) + " cm", { size: 13 }));
      return s; },
  ]);

  // ---------- 2) Mantık: tek adım ----------
  const L5 = [1, 2, 3, 4, 5];
  const kartlar = (f, list, y) => { const s = f.svg(320, 16 + list.length * 28); s.add(f.rect(30, 4, 260, 8 + list.length * 28, "obj", 6)); list.forEach((t, i) => s.add(f.text(160, 22 + i * 28, t, { size: 13 }))); return s; };
  const asal = (n) => `(${n} == 11 or ${n} == 13 or ${n} == 17 or ${n} == 19 or ${n} == 23 or ${n} == 29)`;
  const CUM = [
    [["Bir yılda on iki ay vardır.", "A year has twelve months.", "Ein Jahr hat zwölf Monate."], ["Bugün hava nasıl?", "How is the weather today?", "Wie ist das Wetter heute?"]],
    [["7 sayısı çifttir.", "7 is an even number.", "7 ist eine gerade Zahl."], ["Lütfen kapıyı kapatın.", "Please close the door.", "Bitte schließt die Tür."]],
    [["Ankara Türkiye'nin başkentidir.", "Ankara is the capital of Turkey.", "Ankara ist die Hauptstadt der Türkei."], ["Ne güzel bir manzara!", "What a lovely view!", "Was für eine schöne Aussicht!"]],
    [["Üçgenin iç açıları toplamı 180°'dir.", "A triangle's angles sum to 180°.", "Die Winkelsumme im Dreieck ist 180°."], ["x + 3 = 10", "x + 3 = 10", "x + 3 = 10"]],
    [["3 · 5 = 16 eder.", "3 · 5 equals 16.", "3 · 5 ergibt 16."], ["Yarın sinemaya gidelim.", "Let's go to the cinema tomorrow.", "Gehen wir morgen ins Kino."]],
    [["Dünya bir gezegendir.", "Earth is a planet.", "Die Erde ist ein Planet."], ["Kaç yaşındasın?", "How old are you?", "Wie alt bist du?"]],
  ];
  const slot = (i) => `i${i}`;
  add({
    id: "mat-9-mantik-kolay", topic: "mat-mantik", level: 1,
    ...K({ a: { min: 3, max: 9 }, b: { min: 3, max: 9 }, c1: { values: [0, 1] }, d: { min: 3, max: 9 }, e: { min: 3, max: 9 }, c2: { values: [0, 1] }, g: { min: 3, max: 9 }, c3: { values: [0, 1] }, m: { min: 11, max: 29 }, n: { min: 12, max: 40 },
        c: "a + b + c1", F: "d * e - 1 + 2 * c2", H: "g * g + 2 * c3", x: `(c1 == 0) + (c2 == 0) + (c3 == 0) + ${asal("m")} + (n % 2 == 0)`, ...diger }, ["x >= 1"],
      T("Şekildeki beş önermeden kaçının doğruluk değeri 1'dir?",
        "How many of the five propositions shown have truth value 1?",
        "Wie viele der fünf abgebildeten Aussagen haben den Wahrheitswert 1?"),
      T(["Doğru hesaplar: {a} + {b} = {=a+b}, {d} · {e} = {=d*e}, {g}² = {=g*g}; verilenlerle karşılaştırılır.", "Ayrıca {m} sayısının asal, {n} sayısının çift olup olmadığına bakılır.", "Doğru olanların sayısı {x}."],
        ["Correct values: {a} + {b} = {=a+b}, {d} · {e} = {=d*e}, {g}² = {=g*g}; compare.", "Also test whether {m} is prime and {n} even.", "{x} propositions are true."],
        ["Richtig: {a} + {b} = {=a+b}, {d} · {e} = {=d*e}, {g}² = {=g*g}; vergleichen.", "Außerdem: ist {m} prim, {n} gerade?", "{x} Aussagen sind wahr."])),
    scenarios: [
      {},
      K({ ...Object.fromEntries(L5.flatMap((i) => [["t" + i, { values: [0, 1] }], ["a" + i, { values: [0, 1] }], ["b" + i, { values: [0, 1] }]])),
          x: topla(5, (i) => `if(t${i + 1} == 0, a${i + 1} * b${i + 1}, max(a${i + 1}, b${i + 1}))`), ...diger }, ["x >= 1"],
        T("Şekildeki beş devrede anahtarlar açık ya da kapalı konumdadır. Kaç devrede lamba yanar?",
          "In the five circuits shown, each switch is open or closed. In how many circuits does the lamp light?",
          "In den fünf abgebildeten Stromkreisen sind die Schalter offen oder geschlossen. In wie vielen leuchtet die Lampe?"),
        T(["Seri devrede lambanın yanması için iki anahtar da kapalı olmalıdır (ve).", "Paralel devrede birinin kapalı olması yeterlidir (veya).", "Buna göre {x} devrede lamba yanar."],
          ["In series both switches must be closed (and).", "In parallel one closed switch is enough (or).", "So the lamp lights in {x} circuits."],
          ["In Reihe müssen beide Schalter geschlossen sein (und).", "Parallel genügt ein geschlossener Schalter (oder).", "Die Lampe leuchtet in {x} Stromkreisen."])),
      K({ i1: { values: [0, 1] }, i2: { values: [0, 1] }, i3: { values: [0, 1] }, i4: { values: [0, 1] }, i5: { values: [0, 1] }, j: { min: 1, max: 6 }, x: "i1 + i2 + i3 + i4 + i5", ...diger }, ["x >= 1", "x <= 4"],
        T("Şekilde verilen beş cümleden kaçı bir önermedir?",
          "How many of the five sentences shown are propositions?",
          "Wie viele der fünf abgebildeten Sätze sind Aussagen?"),
        T(["Önerme, doğru ya da yanlış kesin bir hüküm bildiren cümledir.", "Soru, emir, ünlem, istek cümleleri ve değişkenli ifadeler önerme değildir.", "Önerme sayısı {x}."],
          ["A proposition is a sentence that is definitely true or false.", "Questions, commands, exclamations, wishes and open sentences are not propositions.", "There are {x} propositions."],
          ["Eine Aussage ist eindeutig wahr oder falsch.", "Fragen, Befehle, Ausrufe, Wünsche und Aussageformen sind keine Aussagen.", "Es sind {x} Aussagen."])),
      K({ s: { min: -5, max: -1 }, t: { min: 1, max: 20 }, x: topla(7, (i) => `(s + ${i}) * (s + ${i}) <= t`), ...diger }, ["x >= 1", "x <= 5"],
        T("A kümesinin elemanları şekildeki kartlarda yazılıdır. \"∀x ∈ A, x² &gt; {t}\" önermesini yanlışlayan kaç farklı x değeri vardır?",
          "The elements of A are on the cards. How many values of x make the statement \"∀x ∈ A, x² &gt; {t}\" false (are counterexamples)?",
          "Die Elemente von A stehen auf den Karten. Wie viele x-Werte widerlegen die Aussage „∀x ∈ A, x² &gt; {t}“?"),
        T(["Yanlışlayan x için x² ≤ {t} olmalıdır.", "Kartlardaki sayıların kareleri alınır.", "Bu koşulu sağlayan sayı adedi {x}."],
          ["A counterexample satisfies x² ≤ {t}.", "Square each number on the cards.", "{x} numbers satisfy this."],
          ["Ein Gegenbeispiel erfüllt x² ≤ {t}.", "Man quadriert jede Zahl der Karten.", "{x} Zahlen erfüllen das."])),
      K({ ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7].flatMap((i) => [["y" + i, { values: [0, 1] }], ["u" + i, { values: [0, 1] }]])),
          x: topla(7, (i) => `y${i + 1} * (1 - u${i + 1})`), d1: topla(7, (i) => `y${i + 1}`), d2: topla(7, (i) => `1 - u${i + 1}`), d3: topla(7, (i) => `abs(y${i + 1} - u${i + 1})`), d4: "7 - x" }, ["x >= 1"],
        T("Ece \"Yağmur yağarsa şemsiye alırım.\" demiştir. Tabloda 7 güne ait durum verilmiştir (1: oldu, 0: olmadı). Kaç günde Ece'nin sözü yanlış çıkmıştır?",
          "Ece said: \"If it rains, I take an umbrella.\" The table shows 7 days (1: happened, 0: not). On how many days was her statement false?",
          "Ece sagte: „Wenn es regnet, nehme ich einen Schirm mit.“ Die Tabelle zeigt 7 Tage (1: ja, 0: nein). An wie vielen Tagen war die Aussage falsch?"),
        T(["p ⇒ q yalnız p doğru, q yanlışken yanlıştır.", "Yağmur yağan ama şemsiye alınmayan günler sayılır.", "Bu günlerin sayısı {x}."],
          ["p ⇒ q is false only if p is true and q false.", "Count the rainy days without an umbrella.", "There are {x} such days."],
          ["p ⇒ q ist nur falsch, wenn p wahr und q falsch ist.", "Man zählt die Regentage ohne Schirm.", "Es sind {x} Tage."])),
    ],
  }, [
    (v, f) => kartlar(f, [
      `${v.a} + ${v.b} = ${v.c}`, `${v.d} · ${v.e} > ${v.F}`, `${v.g}² = ${v.H}`,
      L(f, `${v.m} asal sayıdır.`, `${v.m} is a prime number.`, `${v.m} ist eine Primzahl.`), L(f, `${v.n} çift sayıdır.`, `${v.n} is even.`, `${v.n} ist gerade.`)]),
    (v, f) => { const s = f.svg(320, 236), ciz = (ox, oy, i) => { const t = v["t" + i], a = v["a" + i], b = v["b" + i];
        const anahtar = (x, y, kap) => { s.add(f.circle(x, y, 2.5, "dot"), f.circle(x + 22, y, 2.5, "dot"), f.line(x, y, x + (kap ? 22 : 18), y - (kap ? 0 : 11), "ln")); };
        s.add(f.rect(ox, oy, 150, 72, "ln", 6), f.text(ox + 12, oy + 12, f.n(i), { size: 12, cls: "b" }));
        const lx = ox + 122, y = oy + 36;
        if (t === 0) { s.add(f.line(ox + 14, y, ox + 30, y, "ln")); anahtar(ox + 30, y, a); s.add(f.line(ox + 52, y, ox + 70, y, "ln")); anahtar(ox + 70, y, b); s.add(f.line(ox + 92, y, lx - 9, y, "ln")); }
        else { s.add(f.line(ox + 14, y, ox + 34, y, "ln"), f.line(ox + 34, y - 17, ox + 34, y + 19, "ln"), f.line(ox + 34, y - 17, ox + 50, y - 17, "ln"), f.line(ox + 34, y + 19, ox + 50, y + 19, "ln")); anahtar(ox + 50, y - 17, a); anahtar(ox + 50, y + 19, b); s.add(f.line(ox + 72, y - 17, ox + 88, y - 17, "ln"), f.line(ox + 72, y + 19, ox + 88, y + 19, "ln"), f.line(ox + 88, y - 17, ox + 88, y + 19, "ln"), f.line(ox + 88, y, lx - 9, y, "ln")); }
        s.add(f.circle(lx, y, 9, "obj"), f.line(lx - 6, y - 6, lx + 6, y + 6, "ln"), f.line(lx - 6, y + 6, lx + 6, y - 6, "ln"), f.line(lx + 9, y, ox + 140, y, "ln")); };
      L5.forEach((i) => ciz(i === 5 ? 85 : 6 + ((i - 1) % 2) * 158, 4 + Math.floor((i - 1) / 2) * 78, i));
      return s; },
    (v, f) => { const list = L5.map((i) => { const c = CUM[(v.j - 1 + i - 1) % 6][v["i" + i] ? 0 : 1]; return i + ". " + L(f, c[0], c[1], c[2]); }); return kartlar(f, list); },
    (v, f) => { const s = f.svg(320, 66); s.add(f.text(160, 12, "A", { size: 13, cls: "b" })); for (let i = 0; i < 7; i++) s.add(f.rect(16 + i * 41, 24, 36, 32, "obj", 4), f.text(34 + i * 41, 40, f.n(v.s + i), { size: 13 })); return s; },
    (v, f) => { const s = f.svg(320, 108); s.add(f.table(6, 8, [76, 33, 33, 33, 33, 33, 33, 33], 30, [
      [L(f, "gün", "day", "Tag"), "1", "2", "3", "4", "5", "6", "7"],
      [L(f, "yağmur", "rain", "Regen"), ...[1, 2, 3, 4, 5, 6, 7].map((i) => f.n(v["y" + i]))],
      [L(f, "şemsiye", "umbrella", "Schirm"), ...[1, 2, 3, 4, 5, 6, 7].map((i) => f.n(v["u" + i]))]])); return s; },
  ]);

  // ---------- 3) Katı cisimler: tek adım ----------
  add({
    id: "mat-9-kati-kolay", topic: "mat-kati", level: 1,
    ...K({ a: { min: 4, max: 9 }, b: { min: 3, max: 8 }, c: { min: 2, max: 6 }, x: "2 * (a * b + b * c + a * c)", d1: "a * b + b * c + a * c", d2: "a * b * c", d3: "4 * (a + b + c)", d4: "2 * (a * b + b * c) + a * c" }, ["a > b"],
      T("Şekildeki açınımı katlanınca ayrıtları {a} cm, {b} cm ve {c} cm olan bir dikdörtgenler prizması oluşuyor. Prizmanın yüzey alanı kaç cm²'dir?",
        "Folding the net shown gives a rectangular prism with edges {a} cm, {b} cm and {c} cm. What is its surface area in cm²?",
        "Das abgebildete Netz ergibt gefaltet einen Quader mit den Kanten {a} cm, {b} cm, {c} cm. Wie groß ist die Oberfläche in cm²?"),
      T(["Açınımda ikişer eş yüz vardır: {a}×{b}, {a}×{c}, {b}×{c}.", "Alan 2 · ({=a*b} + {=a*c} + {=b*c}) = {x} cm²."], ["Faces come in equal pairs: {a}×{b}, {a}×{c}, {b}×{c}.", "Area 2 · ({=a*b} + {=a*c} + {=b*c}) = {x} cm²."], ["Je zwei gleiche Flächen: {a}×{b}, {a}×{c}, {b}×{c}.", "Fläche 2 · ({=a*b} + {=a*c} + {=b*c}) = {x} cm²."])),
    scenarios: [
      {},
      K({ h1: { min: 1, max: 5 }, h2: { min: 1, max: 5 }, h3: { min: 1, max: 5 }, h4: { min: 1, max: 5 }, h5: { min: 1, max: 5 }, h6: { min: 1, max: 5 }, mx: "max(h1, h2, h3, h4, h5, h6)",
          x: "h1 + h2 + h3 + h4 + h5 + h6", d1: "6 * mx", d2: "h1 + h2 + h3", d3: "x - mx", d4: "max(h1, h4) + max(h2, h5) + max(h3, h6)" }, [],
        T("Ayrıtı 1 cm olan birim küplerle yapılan bir yapının üstten görünümü şekildedir; her karedeki sayı o sütundaki küp sayısıdır. Yapının hacmi kaç cm³'tür?",
          "The top view of a solid built from unit cubes (edge 1 cm) is shown; each number is the number of cubes in that column. What is the volume in cm³?",
          "Die Draufsicht eines Baus aus Einheitswürfeln (Kante 1 cm) ist abgebildet; jede Zahl gibt die Würfel dieser Säule an. Wie groß ist das Volumen in cm³?"),
        T(["Her birim küpün hacmi 1 cm³'tür.", "Sütunlardaki küpler toplanır: {h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {x}."], ["Each unit cube has volume 1 cm³.", "Add the columns: {h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {x}."], ["Jeder Einheitswürfel hat 1 cm³.", "Säulen addieren: {h1} + {h2} + {h3} + {h4} + {h5} + {h6} = {x}."])),
      K({ r: { min: 3, max: 9 }, h: { min: 4, max: 15 }, x: "2 * r * h", d1: "r * h", d2: "r * r * h", d3: "2 * r * h + 2 * r * r", d4: "2 * r * h + r * r" }, [],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindirin açınımı şekildedir. Silindirin yan yüzey alanı kπ cm² olduğuna göre k kaçtır?",
          "The net of a cylinder with radius {r} cm and height {h} cm is shown. If its curved surface area is kπ cm², what is k?",
          "Abgebildet ist das Netz eines Zylinders mit Radius {r} cm und Höhe {h} cm. Die Mantelfläche ist kπ cm². Wie groß ist k?"),
        T(["Yan yüz, kenarları 2πr ve h olan dikdörtgendir.", "Alan 2π · {r} · {h} = {x}π, yani k = {x}."], ["The curved face is a rectangle with sides 2πr and h.", "Area 2π · {r} · {h} = {x}π, so k = {x}."], ["Der Mantel ist ein Rechteck mit den Seiten 2πr und h.", "Fläche 2π · {r} · {h} = {x}π, also k = {x}."])),
      K({ r: { min: 3, max: 12 }, h: { values: [6, 12, 18, 24] }, V: "r * r * h", x: "V / 3", d1: "V", d2: "V / 2", d3: "r * h", d4: "2 * V / 3" }, ["V % 6 == 0"],
        T("Şekildeki silindir ile koninin taban yarıçapları {r} cm, yükseklikleri {h} cm'dir. Koninin hacmi kπ cm³ olduğuna göre k kaçtır?",
          "The cylinder and the cone shown both have radius {r} cm and height {h} cm. If the cone's volume is kπ cm³, what is k?",
          "Zylinder und Kegel der Abbildung haben Radius {r} cm und Höhe {h} cm. Der Kegel hat das Volumen kπ cm³. Wie groß ist k?"),
        T(["Silindirin hacmi π · {r}² · {h} = {V}π cm³'tür.", "Koni bunun üçte biridir: k = {V} / 3 = {x}."], ["The cylinder holds π · {r}² · {h} = {V}π cm³.", "The cone is one third: k = {V} / 3 = {x}."], ["Zylinder: π · {r}² · {h} = {V}π cm³.", "Der Kegel ist ein Drittel: k = {V} / 3 = {x}."])),
      K({ r: { min: 3, max: 30 }, x: "4 * r * r", d1: "2 * r * r", d2: "3 * r * r", d3: "r * r", d4: "8 * r" }, [],
        T("Yarıçapı {r} cm olan şekildeki kürenin yüzey alanı kπ cm² olduğuna göre k kaçtır?",
          "The sphere shown has radius {r} cm and surface area kπ cm². What is k?",
          "Die abgebildete Kugel hat den Radius {r} cm und die Oberfläche kπ cm². Wie groß ist k?"),
        T(["Kürenin yüzey alanı 4πr² formülüyle bulunur.", "4π · {r}² = {x}π, yani k = {x}."], ["A sphere has surface area 4πr².", "4π · {r}² = {x}π, so k = {x}."], ["Die Kugeloberfläche ist 4πr².", "4π · {r}² = {x}π, also k = {x}."])),
    ],
  }, [
    (v, f) => { const sc = Math.min(270 / (2 * v.a + 2 * v.c), 170 / (v.b + 2 * v.c)), A = v.a * sc, B = v.b * sc, C = v.c * sc, x0 = 160 - (A + C), y0 = 20 + C, s = f.svg(320, B + 2 * C + 48);
      s.add(f.rect(x0, y0, A, B, "liq"), f.rect(x0 + A, y0, C, B, "obj"), f.rect(x0 + A + C, y0, A, B, "liq"), f.rect(x0 + 2 * A + C, y0, C, B, "obj"), f.rect(x0, y0 - C, A, C, "obj"), f.rect(x0, y0 + B, A, C, "obj"));
      s.add(f.rect(x0, y0, A, B, "ln"), f.rect(x0 + A + C, y0, A, B, "ln"));
      s.add(f.text(x0 + A / 2, y0 - C - 10, f.n(v.a) + " cm", { size: 12 }), f.text(x0 - 6, y0 + B / 2, f.n(v.b) + " cm", { size: 12, a: "end", halo: true }), f.text(x0 + A + 4, y0 - 10, f.n(v.c) + " cm", { size: 12, a: "start" }));
      return s; },
    (v, f) => { const s = f.svg(320, 112); const h = [v.h1, v.h2, v.h3, v.h4, v.h5, v.h6];
      h.forEach((t, i) => s.add(f.rect(94 + (i % 3) * 44, 10 + Math.floor(i / 3) * 44, 44, 44, "liq"), f.rect(94 + (i % 3) * 44, 10 + Math.floor(i / 3) * 44, 44, 44, "ln"), f.text(116 + (i % 3) * 44, 32 + Math.floor(i / 3) * 44, f.n(t), { size: 15, cls: "b" })));
      return s; },
    (v, f) => { const sc = Math.min(230 / (2 * Math.PI * v.r), 90 / v.h, 12), W = 2 * Math.PI * v.r * sc, H = v.h * sc, R = v.r * sc, s = f.svg(320, H + 4 * R + 24), x0 = 160 - W / 2, y0 = 10 + 2 * R;
      s.add(f.rect(x0, y0, W, H, "liq"), f.circle(160, y0 - R, R, "obj"), f.circle(160, y0 + H + R, R, "obj"), f.line(160, y0 - R, 160 + R, y0 - R, "ln"), f.circle(160, y0 - R, 2.5, "dot"));
      s.add(f.text(160 + R + 8, y0 - R, "r = " + f.n(v.r) + " cm", { size: 12, a: "start" }), f.text(x0 - 6, y0 + H / 2, f.n(v.h) + " cm", { size: 12, a: "end" }));
      return s; },
    (v, f) => { const sc = Math.min(55 / v.r, 130 / v.h), R = v.r * sc, H = v.h * sc, ry = R * 0.28, y0 = 24 + ry, s = f.svg(320, H + 2 * ry + 56), elips = (cx, cy) => `M${cx - R},${cy} A${R},${ry} 0 1 0 ${cx + R},${cy} A${R},${ry} 0 1 0 ${cx - R},${cy}`;
      s.add(f.path(elips(92, y0), "ln"), f.path(elips(92, y0 + H), "ln"), f.line(92 - R, y0, 92 - R, y0 + H, "ln"), f.line(92 + R, y0, 92 + R, y0 + H, "ln"));
      s.add(f.path(elips(228, y0 + H), "ln"), f.line(228 - R, y0 + H, 228, y0, "ln"), f.line(228 + R, y0 + H, 228, y0, "ln"), f.line(228, y0 + H, 228 + R, y0 + H, "dash"), f.line(228, y0, 228, y0 + H, "dash"));
      s.add(f.text(92, y0 + H + ry + 18, "r = " + f.n(v.r) + ", h = " + f.n(v.h) + " cm", { size: 12 }), f.text(228, y0 + H + ry + 18, "r = " + f.n(v.r) + ", h = " + f.n(v.h) + " cm", { size: 12 }));
      return s; },
    (v, f) => { const R = 40 + v.r * 1.3, s = f.svg(320, 2 * R + 20), cx = 140, cy = R + 10;
      s.add(f.circle(cx, cy, R, "liq"), f.circle(cx, cy, R, "ln"), f.path(`M${cx - R},${cy} A${R},${R * 0.3} 0 0 0 ${cx + R},${cy}`, "ln"), f.path(`M${cx - R},${cy} A${R},${R * 0.3} 0 0 1 ${cx + R},${cy}`, "dash"));
      s.add(f.line(cx, cy, cx + R * Math.cos(35 * RAD), cy - R * Math.sin(35 * RAD), "ln thick"), f.circle(cx, cy, 3, "dot"), f.text(cx + R + 10, cy - R * 0.55, "r = " + f.n(v.r) + " cm", { size: 13, a: "start" }));
      return s; },
  ]);
})();
