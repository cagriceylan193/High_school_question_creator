// MATEMATİK · 10. sınıf (Maarif MAT.10 Üçgenler, Sayma ve Olasılık): televizyon ekranının köşegeninde Pisagor ve
// kenar oranı; sınıftan takım seçmede kombinasyon; numaralı kartlardan çekmede olasılık (şekilli) (#281). Kalıplar TYT'de
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-ekran-takim-kart.js ekranı koordinatla ölçerek, takımları tek tek sayarak, kartları tek tek
// deneyerek bağımsız olarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  // ekran: kenar oranı q : p (genişlik : yükseklik), etiketler dize
  const ekran = (f, q, p, o = {}) => {
    const s = f.svg(320, 210), sc = Math.min(200 / q, 120 / p), W = q * sc, H = p * sc, x0 = 160 - W / 2, y0 = 26;
    s.add(f.rect(x0 - 6, y0 - 6, W + 12, H + 12, "obj", 6), f.rect(x0, y0, W, H, "liq"), f.rect(x0, y0, W, H, "ln"));
    s.add(f.line(x0, y0 + H, x0 + W, y0, "dash"));
    s.add(f.rect(150, y0 + H + 6, 20, 10, "obj"), f.rect(130, y0 + H + 16, 60, 5, "obj", 2));
    if (o.wl) s.add(f.text(160, y0 + H + 36, o.wl, { size: 12, cls: "b" }));
    if (o.hl) s.add(f.text(x0 - 12, y0 + H / 2, o.hl, { size: 12, cls: "b", a: "end" }));
    if (o.dl) s.add(f.text(x0 + W * 0.32, y0 + H * 0.3, o.dl, { size: 12, cls: "b", halo: true }));
    if (o.oran) s.add(f.text(x0 + W + 12, y0 + H / 2, o.oran, { size: 11, cls: "mut", a: "start" }));
    if (o.alt) s.add(f.text(160, 204, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // kişiler: satırlar [[sayı, sınıf, etiket]]; isaret: ilk satırda vurgulanacak kişi
  const kisiler = (f, satir, o = {}) => {
    const s = f.svg(320, 50 + satir.reduce((t, r) => t + Math.ceil(r[0] / 10), 0) * 30);
    let y = 24;
    satir.forEach(([n, cls, et], si) => {
      if (et) s.add(f.text(10, y, et, { size: 10, cls: "mut", a: "start" }));
      for (let i = 0; i < n; i++) {
        const x = 70 + (i % 10) * 24, yy = y + Math.floor(i / 10) * 30, vur = si === 0 && i === 0 && o.isaret;
        s.add(f.circle(x, yy - 5, 5, vur ? "acc" : cls), f.path(`M${x - 8},${yy + 10} Q${x},${yy - 2} ${x + 8},${yy + 10} Z`, vur ? "acc" : cls), f.circle(x, yy - 5, 5, "thin"));
        if (vur) s.add(f.text(x, yy - 17, "A", { size: 10, cls: "b" }));
      }
      y += Math.ceil(n / 10) * 30;
    });
    if (o.alt) s.add(f.rect(60, y - 4, 200, 22, "liq2", 5), f.rect(60, y - 4, 200, 22, "ln", 5), f.text(160, y + 7, o.alt, { size: 11, cls: "b" }));
    return s;
  };
  // kartlar 1..n, 10'lu sıralar
  const kartlar = (f, n, o = {}) => {
    const sat = Math.ceil(n / 10), s = f.svg(320, 50 + sat * 42 + (o.cek ? 40 : 0));
    for (let i = 1; i <= n; i++) {
      const x = 20 + ((i - 1) % 10) * 28, y = 14 + Math.floor((i - 1) / 10) * 42;
      s.add(f.rect(x, y, 24, 34, "liq3", 3), f.rect(x, y, 24, 34, "ln", 3), f.text(x + 12, y + 17, String(i), { size: 11, cls: "b" }));
    }
    let y = 22 + sat * 42;
    if (o.cek) {
      s.add(f.rect(90, y, 24, 34, "ghost", 3), f.rect(90, y, 24, 34, "dash", 3), f.text(102, y + 17, "?", { size: 12, cls: "b" }), f.rect(206, y, 24, 34, "ghost", 3), f.rect(206, y, 24, 34, "dash", 3), f.text(218, y + 17, "?", { size: 12, cls: "b" }));
      s.add(f.text(80, y + 17, L(f, "1.", "1st", "1."), { size: 10, cls: "mut", a: "end" }), f.text(196, y + 17, L(f, "2.", "2nd", "2."), { size: 10, cls: "mut", a: "end" }));
      y += 40;
    }
    if (o.alt) s.add(f.text(160, y + 8, o.alt, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-ekran-kosegen": [
      (v, f) => ekran(f, v.q, v.p, { wl: v.w + " cm", hl: v.h + " cm", dl: "?" }),
      (v, f) => ekran(f, v.q, v.p, { wl: v.w + " cm", hl: "?", dl: v.d + " cm" }),
      (v, f) => ekran(f, v.q, v.p, { wl: v.w + " cm", dl: v.d + " cm", alt: L(f, "alan = ?", "area = ?", "Fläche = ?") }),
      (v, f) => ekran(f, v.q, v.p, { dl: v.d + " cm", oran: v.q + " : " + v.p, alt: L(f, "çevre = ?", "perimeter = ?", "Umfang = ?") }),
      (v, f) => ekran(f, v.q, v.p, { wl: "? cm", dl: v.d + L(f, " inç", " in", " Zoll"), oran: v.q + " : " + v.p }),
    ],
    "mat-10-takim-secim": [
      (v, f) => kisiler(f, [[v.n, "liq", L(f, "öğrenci", "students", "Schüler")]], { alt: L(f, "takım: " + v.k + " kişi", "team: " + v.k, "Team: " + v.k) }),
      (v, f) => kisiler(f, [[v.n, "liq", L(f, "öğrenci", "students", "Schüler")]], { alt: L(f, v.k + " kişi, 1 kaptan", v.k + " people, 1 captain", v.k + " Personen, 1 Kapitän") }),
      (v, f) => kisiler(f, [[v.a, "liq2", L(f, "kız", "girls", "Mädchen")], [v.b, "liq", L(f, "erkek", "boys", "Jungen")]], { alt: L(f, "2 kız + 2 erkek", "2 girls + 2 boys", "2 Mädchen + 2 Jungen") }),
      (v, f) => kisiler(f, [[v.n, "liq", L(f, "öğrenci", "students", "Schüler")]], { isaret: true, alt: L(f, "A takımda, " + v.k + " kişi", "A in the team, " + v.k, "A im Team, " + v.k) }),
      (v, f) => kisiler(f, [[v.a, "liq2", L(f, "kız", "girls", "Mädchen")], [v.b, "liq", L(f, "erkek", "boys", "Jungen")]], { alt: L(f, v.k + " kişi, en az 1 kız", v.k + " people, at least 1 girl", v.k + " Personen, mind. 1 Mädchen") }),
    ],
    "mat-10-kart-cekme": [
      (v, f) => kartlar(f, v.n, { alt: L(f, "P(çift) = ?", "P(even) = ?", "P(gerade) = ?") }),
      (v, f) => kartlar(f, v.n, { alt: L(f, "P(3'ün katı) = ?", "P(multiple of 3) = ?", "P(Vielfaches von 3) = ?") }),
      (v, f) => kartlar(f, v.n, { cek: true, alt: L(f, "geri konmadan iki kart", "two cards, not replaced", "zwei Karten ohne Zurücklegen") }),
      (v, f) => kartlar(f, v.n, { alt: L(f, "P(asal) = ?", "P(prime) = ?", "P(Primzahl) = ?") }),
      (v, f) => kartlar(f, v.n, { alt: L(f, "P(2 ya da 3 ile bölünür) = ?", "P(divisible by 2 or 3) = ?", "P(durch 2 oder 3 teilbar) = ?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Ekran köşegeni ----------
  // Pisagor üçlüleri: p : q yükseklik : genişlik, r köşegen
  const EK = { j: { min: 1, max: 5 }, p: "pick(j, 3, 5, 8, 7, 20)", q: "pick(j, 4, 12, 15, 24, 21)", r: "pick(j, 5, 13, 17, 25, 29)", t: { min: 2, max: 20 }, w: "t * q", h: "t * p", d: "t * r" };
  const EKW = ["d <= 150", "h >= 15"];
  add({
    id: "mat-10-ekran-kosegen", topic: "mat-geometri", level: 1,
    ...K({ ...EK, x: "d", d1: "w + h", d2: "d + t", d3: "2 * (w + h)", d4: "d - t" }, EKW,
      T("Şekildeki televizyon ekranının genişliği {w} cm, yüksekliği {h} cm'dir. Ekranın köşegen uzunluğu kaç cm'dir?",
        "The TV screen is {w} cm wide and {h} cm high. How long is the diagonal of the screen, in cm?",
        "Der Fernsehbildschirm ist {w} cm breit und {h} cm hoch. Wie lang ist die Diagonale des Bildschirms, in cm?"),
      S(["Köşegen, kenarları {w} cm ve {h} cm olan dik üçgenin hipotenüsüdür.", "Köşegen² = {w}² + {h}² = {=w*w} + {=h*h} = {=d*d}.", "Köşegen = {x} cm."],
        ["The diagonal is the hypotenuse of a right triangle with legs {w} cm and {h} cm.", "Diagonal² = {w}² + {h}² = {=w*w} + {=h*h} = {=d*d}.", "Diagonal = {x} cm."],
        ["Die Diagonale ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten {w} cm und {h} cm.", "Diagonale² = {w}² + {h}² = {=w*w} + {=h*h} = {=d*d}.", "Diagonale = {x} cm."]), { unit: "cm" }),
    // Kurgular: köşegen, eksik yükseklik, alan, orandan çevre, inçten cm genişlik
    scenarios: [
      {},
      K({ ...EK, x: "h", d1: "d - w", d2: "w", d3: "t * (p + 1)", d4: "2 * h" }, EKW,
        T("Şekildeki televizyon ekranının köşegeni {d} cm, genişliği {w} cm'dir. Ekranın yüksekliği kaç cm'dir?",
          "The TV screen has a diagonal of {d} cm and a width of {w} cm. How high is the screen, in cm?",
          "Der Fernsehbildschirm hat eine Diagonale von {d} cm und ist {w} cm breit. Wie hoch ist der Bildschirm, in cm?"),
        S(["Genişlik, yükseklik ve köşegen bir dik üçgen oluşturur; köşegen hipotenüstür.", "Yükseklik² = {d}² − {w}² = {=d*d} − {=w*w} = {=h*h}.", "Yükseklik = {x} cm."],
          ["Width, height and diagonal form a right triangle; the diagonal is the hypotenuse.", "Height² = {d}² − {w}² = {=d*d} − {=w*w} = {=h*h}.", "Height = {x} cm."],
          ["Breite, Höhe und Diagonale bilden ein rechtwinkliges Dreieck; die Diagonale ist die Hypotenuse.", "Höhe² = {d}² − {w}² = {=d*d} − {=w*w} = {=h*h}.", "Höhe = {x} cm."]), { unit: "cm" }),
      K({ ...EK, x: "w * h", d1: "2 * (w + h)", d2: "w * d", d3: "w * h / 2", d4: "h * d" }, EKW,
        T("Dikdörtgen biçimindeki şekildeki ekranın yalnızca genişliği ({w} cm) ve köşegeni ({d} cm) ölçülebilmiştir. Bu ekran kaç cm² yer kaplar?",
          "Only the width ({w} cm) and the diagonal ({d} cm) of the rectangular screen shown could be measured. How many cm² does the screen cover?",
          "Vom abgebildeten rechteckigen Bildschirm konnten nur die Breite ({w} cm) und die Diagonale ({d} cm) gemessen werden. Wie viele cm² bedeckt der Bildschirm?"),
        S(["Önce yükseklik: √({d}² − {w}²) = √{=h*h} = {h} cm.", "Ekran bir dikdörtgendir: alan = genişlik · yükseklik.", "Alan = {w} · {h} = {x} cm²."],
          ["First the height: √({d}² − {w}²) = √{=h*h} = {h} cm.", "The screen is a rectangle: area = width · height.", "Area = {w} · {h} = {x} cm²."],
          ["Zuerst die Höhe: √({d}² − {w}²) = √{=h*h} = {h} cm.", "Der Bildschirm ist ein Rechteck: Fläche = Breite · Höhe.", "Fläche = {w} · {h} = {x} cm²."]), { unit: "cm²" }),
      K({ ...EK, x: "2 * (w + h)", d1: "w + h", d2: "4 * d", d3: "w * h / t", d4: "2 * (w + h) + 2 * t" }, EKW,
        T("Şekildeki televizyon ekranında genişliğin yüksekliğe oranı {q} : {p} ve köşegen {d} cm'dir. Ekranın çevresi kaç cm'dir?",
          "On the TV screen the ratio of width to height is {q} : {p} and the diagonal is {d} cm. What is the perimeter of the screen, in cm?",
          "Beim Fernsehbildschirm ist das Verhältnis von Breite zu Höhe {q} : {p}, die Diagonale ist {d} cm lang. Wie groß ist der Umfang des Bildschirms, in cm?"),
        S(["Genişlik {q}k, yükseklik {p}k olsun; köşegen √({=q*q} + {=p*p}) · k = {r}k.", "{r}k = {d} ⇒ k = {t}; genişlik {w} cm, yükseklik {h} cm.", "Çevre = 2 · ({w} + {h}) = {x} cm."],
          ["Let the width be {q}k and the height {p}k; the diagonal is √({=q*q} + {=p*p}) · k = {r}k.", "{r}k = {d} ⇒ k = {t}; width {w} cm, height {h} cm.", "Perimeter = 2 · ({w} + {h}) = {x} cm."],
          ["Breite {q}k, Höhe {p}k; die Diagonale ist √({=q*q} + {=p*p}) · k = {r}k.", "{r}k = {d} ⇒ k = {t}; Breite {w} cm, Höhe {h} cm.", "Umfang = 2 · ({w} + {h}) = {x} cm."]), { unit: "cm" }),
      K({ ...EK, t: { min: 1, max: 12 }, x: "w * 5 / 2", d1: "w", d2: "d * 5 / 2", d3: "h * 5 / 2", d4: "2 * w" }, ["d >= 20", "d <= 90", "round(w * 5 / 2) == w * 5 / 2"],
        T("Şekildeki televizyonun ekran köşegeni {d} inç ve genişliğin yüksekliğe oranı {q} : {p} olarak verilmiştir. 1 inç 2,5 cm alındığında ekranın genişliği kaç cm olur?",
          "The TV has a screen diagonal of {d} inches and a width-to-height ratio of {q} : {p}. Taking 1 inch as 2.5 cm, how wide is the screen, in cm?",
          "Der Fernseher hat eine Bildschirmdiagonale von {d} Zoll und ein Verhältnis von Breite zu Höhe {q} : {p}. Mit 1 Zoll = 2,5 cm: Wie breit ist der Bildschirm, in cm?"),
        S(["Köşegen {r}k = {d} inç ⇒ k = {t} ({q} : {p} : {r} bir Pisagor üçlüsüdür).", "Genişlik = {q} · {t} = {w} inç.", "{w} · 2,5 = {x} cm."],
          ["Diagonal {r}k = {d} inches ⇒ k = {t} ({q} : {p} : {r} is a Pythagorean triple).", "Width = {q} · {t} = {w} inches.", "{w} · 2.5 = {x} cm."],
          ["Diagonale {r}k = {d} Zoll ⇒ k = {t} ({q} : {p} : {r} ist ein pythagoreisches Tripel).", "Breite = {q} · {t} = {w} Zoll.", "{w} · 2,5 = {x} cm."]), { unit: "cm", level: 2 }),
    ],
  });

  // ---------- 2) Takım seçme ----------
  const TS = { n: { min: 6, max: 12 }, k: { min: 3, max: 5 } };
  const KB = { a: { min: 3, max: 7 }, b: { min: 3, max: 7 } };
  add({
    id: "mat-10-takim-secim", topic: "mat-olasilik", level: 2,
    ...K({ ...TS, x: "comb(n, k)", d1: "perm(n, k)", d2: "comb(n, k - 1)", d3: "n * k", d4: "comb(n + 1, k)" }, ["k < n"],
      T("Şekildeki {n} öğrenci arasından {k} kişilik bir takım seçilecektir. Takım kaç farklı biçimde seçilebilir?",
        "A team of {k} is to be chosen from the {n} students shown. In how many different ways can the team be chosen?",
        "Aus den {n} abgebildeten Schülerinnen und Schülern soll ein Team aus {k} Personen gewählt werden. Auf wie viele Arten geht das?"),
      S(["Takımda sıra önemli değildir: seçim kombinasyondur.", "C({n}, {k}) = {n}! / ({k}! · {=n-k}!).", "C({n}, {k}) = {x}."],
        ["Order does not matter in a team: it is a combination.", "C({n}, {k}) = {n}! / ({k}! · {=n-k}!).", "C({n}, {k}) = {x}."],
        ["Im Team spielt die Reihenfolge keine Rolle: eine Kombination.", "C({n}, {k}) = {n}! / ({k}! · {=n-k}!).", "C({n}, {k}) = {x}."])),
    // Kurgular: takım, kaptanlı takım, kız-erkek karışık takım, belirli bir kişinin bulunduğu takım, en az bir kız
    scenarios: [
      {},
      K({ ...TS, x: "comb(n, k) * k", d1: "comb(n, k)", d2: "perm(n, k)", d3: "comb(n, k) + k", d4: "comb(n, k) * n" }, ["k < n"],
        T("Şekildeki {n} öğrenci arasından {k} kişilik bir takım seçilecek ve takımdakilerden biri kaptan yapılacaktır. Bu seçim kaç farklı biçimde yapılabilir?",
          "A team of {k} is to be chosen from the {n} students shown, and one team member is made captain. In how many different ways can this be done?",
          "Aus den {n} abgebildeten Schülerinnen und Schülern wird ein Team aus {k} Personen gewählt, und eine Person im Team wird Kapitän. Auf wie viele Arten geht das?"),
        S(["Önce takım: C({n}, {k}) = {=comb(n,k)}.", "Takımdaki {k} kişiden biri kaptan olur: {k} seçenek.", "Toplam = {=comb(n,k)} · {k} = {x}."],
          ["First the team: C({n}, {k}) = {=comb(n,k)}.", "One of the {k} team members becomes captain: {k} choices.", "Total = {=comb(n,k)} · {k} = {x}."],
          ["Zuerst das Team: C({n}, {k}) = {=comb(n,k)}.", "Eine der {k} Personen wird Kapitän: {k} Möglichkeiten.", "Insgesamt = {=comb(n,k)} · {k} = {x}."])),
      K({ ...KB, x: "comb(a, 2) * comb(b, 2)", d1: "comb(a, 2) + comb(b, 2)", d2: "comb(a + b, 4)", d3: "a * b", d4: "perm(a, 2) * perm(b, 2)" }, [],
        T("Şekildeki sınıfta {a} kız ve {b} erkek öğrenci vardır. 2 kız ve 2 erkekten oluşan 4 kişilik bir takım kaç farklı biçimde seçilebilir?",
          "The class shown has {a} girls and {b} boys. In how many different ways can a team of 4 with 2 girls and 2 boys be chosen?",
          "In der abgebildeten Klasse sind {a} Mädchen und {b} Jungen. Auf wie viele Arten kann ein Team aus 2 Mädchen und 2 Jungen gewählt werden?"),
        S(["Kızlardan 2 kişi: C({a}, 2) = {=comb(a,2)}.", "Erkeklerden 2 kişi: C({b}, 2) = {=comb(b,2)}.", "İki seçim birlikte yapılır, çarpılır: {=comb(a,2)} · {=comb(b,2)} = {x}."],
          ["2 of the girls: C({a}, 2) = {=comb(a,2)}.", "2 of the boys: C({b}, 2) = {=comb(b,2)}.", "Both choices are made together, so multiply: {=comb(a,2)} · {=comb(b,2)} = {x}."],
          ["2 der Mädchen: C({a}, 2) = {=comb(a,2)}.", "2 der Jungen: C({b}, 2) = {=comb(b,2)}.", "Beide Wahlen zusammen, also multiplizieren: {=comb(a,2)} · {=comb(b,2)} = {x}."])),
      K({ ...TS, x: "comb(n - 1, k - 1)", d1: "comb(n, k)", d2: "comb(n - 1, k)", d3: "comb(n, k - 1)", d4: "comb(n - 1, k - 2)" }, ["k < n"],
        T("Şekildeki {n} öğrenciden biri A ile gösterilmiştir. {k} kişilik bir takım seçilecek ve A mutlaka takımda olacaktır. Takım kaç farklı biçimde seçilebilir?",
          "One of the {n} students shown is marked A. A team of {k} is to be chosen and A must be in it. In how many different ways can the team be chosen?",
          "Eine der {n} abgebildeten Personen ist mit A markiert. Ein Team aus {k} Personen wird gewählt, und A muss dabei sein. Auf wie viele Arten geht das?"),
        S(["A takıma alınır; geriye {=k-1} yer kalır.", "Bu yerler kalan {=n-1} öğrenciden seçilir.", "C({=n-1}, {=k-1}) = {x}."],
          ["A is put in the team; {=k-1} places are left.", "These places are filled from the other {=n-1} students.", "C({=n-1}, {=k-1}) = {x}."],
          ["A kommt ins Team; es bleiben {=k-1} Plätze.", "Diese werden aus den übrigen {=n-1} Personen besetzt.", "C({=n-1}, {=k-1}) = {x}."])),
      K({ ...KB, k: { min: 3, max: 4 }, x: "comb(a + b, k) - comb(b, k)", d1: "comb(a + b, k)", d2: "a * comb(a + b - 1, k - 1)", d3: "comb(b, k)", d4: "comb(a + b, k) - comb(a, k)" }, ["b >= k", "a >= k"],
        T("Şekildeki sınıfta {a} kız ve {b} erkek öğrenci vardır. Bu öğrencilerden {k} kişilik bir takım seçilecek ve takımda en az bir kız bulunacaktır. Takım kaç farklı biçimde seçilebilir?",
          "The class shown has {a} girls and {b} boys. A team of {k} is to be chosen with at least one girl in it. In how many different ways can the team be chosen?",
          "In der abgebildeten Klasse sind {a} Mädchen und {b} Jungen. Ein Team aus {k} Personen mit mindestens einem Mädchen soll gewählt werden. Auf wie viele Arten geht das?"),
        S(["Tüm takımlar: C({=a+b}, {k}) = {=comb(a+b,k)}.", "Hiç kız olmayan takımlar yalnız erkeklerden: C({b}, {k}) = {=comb(b,k)}.", "En az bir kız = {=comb(a+b,k)} − {=comb(b,k)} = {x}."],
          ["All teams: C({=a+b}, {k}) = {=comb(a+b,k)}.", "Teams with no girl use boys only: C({b}, {k}) = {=comb(b,k)}.", "At least one girl = {=comb(a+b,k)} − {=comb(b,k)} = {x}."],
          ["Alle Teams: C({=a+b}, {k}) = {=comb(a+b,k)}.", "Teams ohne Mädchen bestehen nur aus Jungen: C({b}, {k}) = {=comb(b,k)}.", "Mindestens ein Mädchen = {=comb(a+b,k)} − {=comb(b,k)} = {x}."]), { level: 3 }),
    ],
  });

  // ---------- 3) Kart çekme ----------
  const KC = { n: { min: 10, max: 20 }, e: "floor(n / 2)", u: "floor(n / 3)", al: "floor(n / 6)", pr: "pick(n - 9, 4, 5, 5, 6, 6, 6, 6, 7, 7, 8, 8)" };
  add({
    id: "mat-10-kart-cekme", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ ...KC, x: "e / n", d1: "(e - 1) / n", d2: "1 / n", d3: "e / (n - 1)", d4: "(e + 1) / n" }, [],
      T("Şekildeki 1'den {n} sayısına kadar numaralanmış kartlar ters çevrilip karıştırılıyor ve rastgele bir kart çekiliyor. Çekilen kartın numarasının çift olma olasılığı kaçtır?",
        "The cards numbered 1 to {n} are turned face down and shuffled, and one card is drawn at random. What is the probability that its number is even?",
        "Die Karten mit den Nummern 1 bis {n} werden verdeckt gemischt, und eine Karte wird zufällig gezogen. Wie groß ist die Wahrscheinlichkeit, dass ihre Nummer gerade ist?"),
      S(["Toplam {n} kart var ve her biri eşit şanslı.", "Çift numaralı kartlar 2, 4, 6, …: {e} tane.", "Olasılık = {e}/{n} = {=x:k}."],
        ["There are {n} cards, each equally likely.", "Even-numbered cards 2, 4, 6, …: {e} of them.", "Probability = {e}/{n} = {=x:k}."],
        ["Es gibt {n} Karten, jede gleich wahrscheinlich.", "Gerade Nummern 2, 4, 6, …: {e} Karten.", "Wahrscheinlichkeit = {e}/{n} = {=x:k}."])),
    // Kurgular: çift, 3'ün katı, geri koymadan iki çift, asal, 2 ya da 3 ile bölünen
    scenarios: [
      {},
      K({ ...KC, x: "u / n", d1: "1 / 3", d2: "(u + 1) / n", d3: "u / (n - 1)", d4: "3 / n" }, [],
        T("Şekildeki 1'den {n} sayısına kadar numaralanmış kartlardan rastgele bir kart çekiliyor. Çekilen kartın numarasının 3'ün katı olma olasılığı kaçtır?",
          "One of the cards numbered 1 to {n} is drawn at random. What is the probability that its number is a multiple of 3?",
          "Aus den Karten mit den Nummern 1 bis {n} wird zufällig eine gezogen. Wie groß ist die Wahrscheinlichkeit, dass ihre Nummer ein Vielfaches von 3 ist?"),
        S(["Toplam {n} kart var.", "3'ün katları 3, 6, 9, …: {u} tane.", "Olasılık = {u}/{n} = {=x:k}."],
          ["There are {n} cards.", "Multiples of 3 are 3, 6, 9, …: {u} of them.", "Probability = {u}/{n} = {=x:k}."],
          ["Es gibt {n} Karten.", "Vielfache von 3 sind 3, 6, 9, …: {u} Karten.", "Wahrscheinlichkeit = {u}/{n} = {=x:k}."])),
      K({ ...KC, x: "e * (e - 1) / (n * (n - 1))", d1: "e * e / (n * n)", d2: "e / n", d3: "(e - 1) / (n - 1)", d4: "2 * e / (n * (n - 1))" }, [],
        T("Şekildeki 1'den {n} sayısına kadar numaralanmış kartlardan, çekilen kart geri konmadan art arda iki kart çekiliyor. İki kartın da numarasının çift olma olasılığı kaçtır?",
          "Two cards are drawn one after the other from the cards numbered 1 to {n}, without putting the first back. What is the probability that both numbers are even?",
          "Aus den Karten mit den Nummern 1 bis {n} werden nacheinander ohne Zurücklegen zwei Karten gezogen. Wie groß ist die Wahrscheinlichkeit, dass beide Nummern gerade sind?"),
        S(["{n} kartın {e} tanesi çift: 1. kart için {e}/{n}.", "Geri konmadığı için {=n-1} kartın {=e-1} tanesi çift kalır: {=e-1}/{=n-1}.", "Olasılık = {e}/{n} · {=e-1}/{=n-1} = {=x:k}."],
          ["{e} of the {n} cards are even: {e}/{n} for the first card.", "Without putting it back, {=e-1} of {=n-1} cards are even: {=e-1}/{=n-1}.", "Probability = {e}/{n} · {=e-1}/{=n-1} = {=x:k}."],
          ["{e} der {n} Karten sind gerade: {e}/{n} für die erste Karte.", "Ohne Zurücklegen sind {=e-1} von {=n-1} Karten gerade: {=e-1}/{=n-1}.", "Wahrscheinlichkeit = {e}/{n} · {=e-1}/{=n-1} = {=x:k}."]), { level: 2 }),
      K({ ...KC, x: "pr / n", d1: "(pr + 1) / n", d2: "(pr - 1) / n", d3: "(n - pr) / n", d4: "pr / (n - 1)" }, [],
        T("Bir oyunda şekildeki kartlar karıştırılıyor ve oyuncu gözü kapalı bir kart seçiyor. Kartlar 1, 2, 3, …, {n} diye numaralı olduğuna göre seçilen sayının asal olma olasılığı kaçtır?",
          "In a game the cards shown are shuffled and a player picks one with eyes closed. The cards are numbered 1, 2, 3, …, {n}. What is the probability that the number picked is a prime?",
          "In einem Spiel werden die abgebildeten Karten gemischt, und jemand zieht mit geschlossenen Augen eine. Die Karten tragen die Nummern 1, 2, 3, …, {n}. Wie groß ist die Wahrscheinlichkeit, dass die gezogene Zahl eine Primzahl ist?"),
        S(["Asal sayılar 2, 3, 5, 7, 11, …; 1 asal değildir.", "1 ile {n} arasında {pr} asal sayı vardır.", "Olasılık = {pr}/{n} = {=x:k}."],
          ["The primes are 2, 3, 5, 7, 11, …; 1 is not a prime.", "Between 1 and {n} there are {pr} primes.", "Probability = {pr}/{n} = {=x:k}."],
          ["Primzahlen sind 2, 3, 5, 7, 11, …; 1 ist keine Primzahl.", "Zwischen 1 und {n} gibt es {pr} Primzahlen.", "Wahrscheinlichkeit = {pr}/{n} = {=x:k}."])),
      K({ ...KC, c: "e + u - al", x: "c / n", d1: "(e + u) / n", d2: "al / n", d3: "(n - c) / n", d4: "(c + 1) / n" }, [],
        T("Şekildeki 1'den {n} sayısına kadar numaralanmış kartlardan rastgele bir kart çekiliyor. Çekilen kartın numarasının 2 ya da 3 ile tam bölünme olasılığı kaçtır?",
          "One of the cards numbered 1 to {n} is drawn at random. What is the probability that its number is divisible by 2 or by 3?",
          "Aus den Karten mit den Nummern 1 bis {n} wird zufällig eine gezogen. Wie groß ist die Wahrscheinlichkeit, dass ihre Nummer durch 2 oder durch 3 teilbar ist?"),
        S(["2 ile bölünenler {e}, 3 ile bölünenler {u} tane.", "Hem 2 hem 3 ile, yani 6 ile bölünenler iki kez sayıldı: {al} tane.", "{e} + {u} − {al} = {c}; olasılık = {c}/{n} = {=x:k}."],
          ["Divisible by 2: {e}; divisible by 3: {u}.", "Those divisible by both, that is by 6, were counted twice: {al}.", "{e} + {u} − {al} = {c}; probability = {c}/{n} = {=x:k}."],
          ["Durch 2 teilbar: {e}; durch 3 teilbar: {u}.", "Die durch beide, also durch 6 teilbaren wurden doppelt gezählt: {al}.", "{e} + {u} − {al} = {c}; Wahrscheinlichkeit = {c}/{n} = {=x:k}."]), { level: 2 }),
    ],
  });
})();
