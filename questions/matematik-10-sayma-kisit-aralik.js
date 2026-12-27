// MATEMATİK · 10. sınıf (şekilli): kısıtlı sayma, sayma ile olasılık ve ikinci derece eşitsizliklerde tam sayı/süre
// aralığı (#306). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-10-sayma-kisit-aralik.js bütün durumları üretip sayarak bağımsız hesaplar.
(function () {
  "use strict";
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
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 7) Kısıtlı sayma ----------
  const araba = (f, x, y, ad) => [f.rect(x - 12, y - 7, 24, 10, "liq", 3), f.circle(x - 7, y + 4, 3, "obj"), f.circle(x + 7, y + 4, 3, "obj"), et(f, x, y - 17, ad)].join("");
  SEKIL["mat-10-sayma-kisitli"] = [
    (v, f) => {
      const s = f.svg(320, 150), w = Math.min(30, 300 / v.n), x0 = 160 - (v.n * w) / 2;
      for (let i = 0; i < v.n; i++) s.add(f.rect(x0 + i * w, 76, w, 44, "obj"), et(f, x0 + i * w + w / 2, 134, String(i + 1), { size: 9, cls: "mut" }));
      s.add(araba(f, 130, 42, "A"), araba(f, 190, 42, "B"));
      return s;
    },
    (v, f) => {
      const k = Math.min(44, 240 / v.w, 140 / v.h), x0 = 160 - (v.w * k) / 2, y0 = 30 + v.h * k;
      const s = f.svg(320, y0 + 34), P = (x, y) => [x0 + x * k, y0 - y * k];
      for (let x = 0; x <= v.w; x++) s.add(f.line(P(x, 0)[0], y0, P(x, 0)[0], P(x, v.h)[1], "ln"));
      for (let y = 0; y <= v.h; y++) s.add(f.line(x0, P(0, y)[1], P(v.w, 0)[0], P(0, y)[1], "ln"));
      [["A", 0, 0, -10, 12], ["B", v.w, v.h, 10, -10], ["C", v.cx, v.cy, -10, -10], ["D", v.ex, v.ey, -10, -10]].forEach(([ad, x, y, dx, dy]) => { const p = P(x, y); s.add(f.circle(p[0], p[1], 4.5, "dot"), et(f, p[0] + dx, p[1] + dy, ad, { size: 12 })); });
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 150);
      const sira = (n, y, sinif, ad) => { for (let i = 0; i < n; i++) { const x = 120 + i * 26; s.add(f.circle(x, y - 8, 6, sinif), f.rect(x - 8, y - 1, 16, 18, sinif, 5)); } s.add(et(f, 96, y + 2, ad, { a: "end" })); };
      sira(v.m, 34, "liq", L(f, "doktor", "doctors", "Ärzte"));
      sira(v.n, 90, "obj", L(f, "hemşire", "nurses", "Pflege"));
      s.add(et(f, 160, 136, L(f, "ekip: 4 kişi", "team: 4 people", "Team: 4 Personen")));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 150), w = Math.min(28, 300 / (v.m + 1)), x0 = 160 - ((v.m + 1) * w) / 2;
      for (let d = 0; d <= v.m; d++) s.add(f.rect(x0 + d * w + 2, 18, w - 4, 34, "liq2", 3), et(f, x0 + d * w + w / 2, 35, String(d), { size: 13 }));
      for (let i = 0; i < 3; i++) s.add(f.rect(101 + i * 42, 80, 34, 40, "obj", 3), et(f, 118 + i * 42, 100, "?", { size: 14 }));
      s.add(et(f, 160, 138, L(f, "yüzler, onlar, birler", "hundreds, tens, units", "Hunderter, Zehner, Einer")));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 160), w = Math.min(40, 240 / v.n), x0 = 160 - (v.n * w) / 2;
      s.add(f.line(x0 - 6, 14, x0 - 6, 150, "ln thick"));
      for (let i = 0; i < v.n; i++) s.add(f.rect(x0 + i * w, 30, w, 70, i === 0 || i === v.n - 1 ? "liq" : "obj"), et(f, x0 + i * w + w / 2, 65, i === 0 || i === v.n - 1 ? "★" : "?", { size: 13 }));
      s.add(et(f, 160, 126, L(f, "★ şeritler aynı renk", "★ stripes: same colour", "★ Streifen: gleiche Farbe")));
      return s;
    },
  ];
  const P2 = "comb(cx + cy, cx) * comb(w - cx + h - cy, w - cx)", P3 = "comb(ex + ey, ex) * comb(w - ex + h - ey, w - ex)", P23 = "comb(cx + cy, cx) * comb(ex - cx + ey - cy, ex - cx) * comb(w - ex + h - ey, w - ex)";
  add({
    id: "mat-10-sayma-kisitli", topic: "mat-olasilik", level: 3,
    ...K({ n: { min: 6, max: 16 }, g: { min: 2, max: 4 }, x: "(n - g) * (n - g - 1)", d1: "n * (n - 1)", d2: "(n - g) * (n - g - 1) / 2", d3: "(n - 1) * (n - 2)", d4: "(n - g - 1) * (n - g - 2)" }, ["n - g >= 4"],
      T("Yan yana {n} boş park yerine (şekil) A ve B araçları, aralarında en az {g} boş park yeri kalacak biçimde kaç farklı şekilde park edebilir?",
        "In how many ways can the cars A and B be parked in {n} empty spaces in a row (figure) so that at least {g} empty spaces lie between them?",
        "Auf wie viele Arten können die Autos A und B auf {n} freien Plätzen in einer Reihe (Abbildung) so parken, dass mindestens {g} freie Plätze zwischen ihnen liegen?"),
      T(["Aralarında en az {g} boşluk olacağından, {g} yeri baştan ayır: seçilecek konum sayısı {=n-g} olur.", "Önde ve arkada kalacak araç sırası önemlidir: {=n-g} · {=n-g-1}.", "Sonuç {x}."],
        ["Set aside {g} spaces that must stay between them: {=n-g} positions remain to choose from.", "The order of the cars matters: {=n-g} · {=n-g-1}.", "Result: {x}."],
        ["Lege {g} Plätze zwischen den Autos fest: Es bleiben {=n-g} wählbare Positionen.", "Die Reihenfolge der Autos zählt: {=n-g} · {=n-g-1}.", "Ergebnis: {x}."])),
    // Kurgular: aralıklı park, iki noktadan en az birine uğrayan yol, sağlık ekibi, koşullu çift sayı, uçları aynı renk bayrak
    scenarios: [
      {},
      K({ w: { min: 4, max: 6 }, h: { min: 3, max: 4 }, cx: { min: 1, max: 3 }, cy: { min: 0, max: 2 }, ex: { min: 2, max: 5 }, ey: { min: 1, max: 3 },
          x: P2 + " + " + P3 + " - " + P23, d1: P2 + " + " + P3, d2: P23, d3: "comb(w + h, w) - (" + P2 + " + " + P3 + " - " + P23 + ")", d4: "comb(w + h, w)" }, ["ex > cx", "ey >= cy", "ex < w", "ey < h", "cy < h"],
        T("Şekildeki sokak ızgarasında yalnız sağa ve yukarı gidilerek A'dan B'ye giden en kısa yollardan kaç tanesi C ya da D noktalarının en az birinden geçer?",
          "In the street grid shown, going only right and up, how many shortest routes from A to B pass through at least one of the points C and D?",
          "Im abgebildeten Straßenraster geht man nur nach rechts und oben. Wie viele kürzeste Wege von A nach B führen durch mindestens einen der Punkte C und D?"),
        T(["C'den geçen yol sayısı {=" + P2 + "}, D'den geçen {=" + P3 + "}.", "İkisinden de geçenler iki kez sayıldı: {=" + P23 + "}.", "Sonuç = {=" + P2 + "} + {=" + P3 + "} − {=" + P23 + "} = {x}."],
          ["Routes through C: {=" + P2 + "}; through D: {=" + P3 + "}.", "Routes through both are counted twice: {=" + P23 + "}.", "Result = {=" + P2 + "} + {=" + P3 + "} − {=" + P23 + "} = {x}."],
          ["Wege durch C: {=" + P2 + "}; durch D: {=" + P3 + "}.", "Wege durch beide werden doppelt gezählt: {=" + P23 + "}.", "Ergebnis = {=" + P2 + "} + {=" + P3 + "} − {=" + P23 + "} = {x}."])),
      K({ m: { min: 3, max: 8 }, n: { min: 3, max: 7 }, x: "comb(m, 2) * comb(n, 2) + comb(m, 3) * n", d1: "comb(m, 2) * comb(n, 2)", d2: "comb(m, 3) * n", d3: "comb(m, 2) * comb(m + n - 2, 2)", d4: "comb(m + n, 4)" }, [],
        T("Bir hastanede {m} doktor ve {n} hemşire arasından 4 kişilik bir ekip kurulacaktır. Ekipte en az 2 doktor ve en az 1 hemşire bulunacaksa kaç farklı ekip kurulabilir?",
          "A team of 4 is to be formed from {m} doctors and {n} nurses. If the team must have at least 2 doctors and at least 1 nurse, how many different teams are possible?",
          "Aus {m} Ärzten und {n} Pflegekräften wird ein Team aus 4 Personen gebildet. Wie viele Teams sind möglich, wenn mindestens 2 Ärzte und mindestens 1 Pflegekraft dabei sein müssen?"),
        T(["İki durum vardır: 2 doktor + 2 hemşire ya da 3 doktor + 1 hemşire.", "C({m}, 2) · C({n}, 2) = {=comb(m,2)*comb(n,2)} ve C({m}, 3) · {n} = {=comb(m,3)*n}.", "Toplam {x} ekip."],
          ["Two cases: 2 doctors + 2 nurses or 3 doctors + 1 nurse.", "C({m}, 2) · C({n}, 2) = {=comb(m,2)*comb(n,2)} and C({m}, 3) · {n} = {=comb(m,3)*n}.", "{x} teams in total."],
          ["Zwei Fälle: 2 Ärzte + 2 Pflegekräfte oder 3 Ärzte + 1 Pflegekraft.", "C({m}, 2) · C({n}, 2) = {=comb(m,2)*comb(n,2)} und C({m}, 3) · {n} = {=comb(m,3)*n}.", "Insgesamt {x} Teams."])),
      K({ m: { min: 4, max: 9 }, h: { min: 2, max: 8 }, E: "floor(m / 2) + 1", EA: "floor(m / 2) - floor((h - 1) / 2)", x: "((m - h + 1) * E - EA) * (m - 1)", d1: "(m - h + 1) * m * (m - 1)", d2: "((m - h + 1) * E - EA) * m", d3: "((m - h + 1) * E - EA) * (m + 1)", d4: "(m - h + 1) * (E - 1) * (m - 1)" }, ["h < m"],
        T("Rakamları 0'dan {m} sayısına kadar olan rakam kartlarından seçilen, rakamları birbirinden farklı ve {=100*h} sayısından büyük kaç tane üç basamaklı çift sayı yazılabilir?",
          "Using digit cards from 0 to {m}, how many three-digit even numbers with distinct digits and greater than {=100*h} can be written?",
          "Mit Ziffernkarten von 0 bis {m}: Wie viele dreistellige gerade Zahlen mit verschiedenen Ziffern und größer als {=100*h} lassen sich bilden?"),
        T(["Yüzler basamağı {h} ile {m} arasında: {=m-h+1} seçenek; bunların {EA} tanesi çifttir.", "Yüzler ile birler için uygun ikili sayısı {=m-h+1} · {E} − {EA} = {=(m-h+1)*E-EA}.", "Onlar basamağı için {=m-1} seçenek kalır: sonuç {x}."],
          ["Hundreds digit from {h} to {m}: {=m-h+1} choices, {EA} of them even.", "Suitable (hundreds, units) pairs: {=m-h+1} · {E} − {EA} = {=(m-h+1)*E-EA}.", "{=m-1} choices remain for the tens digit: {x}."],
          ["Hunderterziffer von {h} bis {m}: {=m-h+1} Möglichkeiten, davon {EA} gerade.", "Passende Paare (Hunderter, Einer): {=m-h+1} · {E} − {EA} = {=(m-h+1)*E-EA}.", "Für die Zehnerziffer bleiben {=m-1} Möglichkeiten: {x}."])),
      K({ n: { min: 4, max: 7 }, k: { min: 3, max: 9 }, x: "pow(k - 1, n - 1) + if(n % 2 == 1, k - 1, 1 - k)", d1: "k * pow(k - 1, n - 1)", d2: "k * pow(k - 1, n - 2)", d3: "pow(k - 1, n - 1)", d4: "k * pow(k - 2, n - 1)" }, ["x <= 40000"],
        T("Şekildeki {n} şeritli bayrağın şeritleri {k} renkten boyanacaktır. Yan yana iki şerit farklı renkte, en soldaki ile en sağdaki şerit ise aynı renkte olacaktır. Kaç farklı bayrak elde edilebilir?",
          "The {n} stripes of the flag shown are painted with {k} colours. Neighbouring stripes get different colours, while the leftmost and rightmost stripes get the same colour. How many different flags are possible?",
          "Die {n} Streifen der abgebildeten Flagge werden mit {k} Farben gefärbt. Benachbarte Streifen sind verschieden, der linke und der rechte Randstreifen gleich gefärbt. Wie viele Flaggen sind möglich?"),
        T(["İki uç aynı renk olduğundan bayrak, {=n-1} bölgeli bir halka gibi boyanır.", "Komşuları farklı renkli {=n-1} bölgeli halka için sayım: ({k} − 1) sayısının {=n-1}. kuvveti {if:n % 2 == 1|artı|eksi} ({k} − 1).", "Sonuç {x}."],
          ["Since both ends match, the flag behaves like a ring of {=n-1} regions.", "Ring of {=n-1} regions with different neighbours: ({k} − 1) to the power {=n-1} {if:n % 2 == 1|plus|minus} ({k} − 1).", "Result: {x}."],
          ["Weil beide Ränder gleich sind, verhält sich die Flagge wie ein Ring aus {=n-1} Feldern.", "Ring aus {=n-1} Feldern mit verschiedenen Nachbarn: ({k} − 1) hoch {=n-1} {if:n % 2 == 1|plus|minus} ({k} − 1).", "Ergebnis: {x}."])),
    ],
  });

  // ---------- 8) Sayma ile olasılık ----------
  const KO = (vars, where, text, steps) => ({ vars, where: ["x > 0", "x < 1", ...ANS.slice(1).map((d) => `round(1000000 * ${d}) != round(1000000 * x)`), ...where], answer: "x", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  SEKIL["mat-10-olasilik-secme"] = [
    (v, f) => {
      const s = f.svg(320, 150);
      [[34, v.m, "d₁"], [110, v.n, "d₂"]].forEach(([y, n, ad]) => { s.add(f.line(20, y, 290, y, "ln"), et(f, 304, y, ad)); for (let i = 0; i < n; i++) s.add(f.circle(48 + (i * 210) / (n - 1) + (y > 60 ? 6 : 0), y, 4.5, "dot")); });
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 196), top = v.r + v.m, sut = Math.ceil(top / 2);
      s.add(f.polyline([[60, 40], [72, 170], [248, 170], [260, 40]], "ln thick"));
      for (let i = 0; i < top; i++) { const x = 160 - ((sut - 1) * 25) / 2 + (i % sut) * 25, y = 150 - Math.floor(i / sut) * 30, k = i < v.r; s.add(f.circle(x, y, 11, k ? "liq" : "obj"), et(f, x, y, k ? L(f, "K", "R", "R") : "M", { size: 10 })); }
      s.add(et(f, 160, 188, L(f, "K: kırmızı, M: mavi", "R: red, M: blue", "R: rot, M: blau")));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 230), R = 84, cx = 160, cy = 108;
      s.add(f.circle(cx, cy, 52, "liq2"), et(f, cx, cy, L(f, v.k + " kişilik kurul", "committee of " + v.k, v.k + "er-Ausschuss"), { size: 10 }));
      for (let i = 0; i < v.n; i++) { const a = (2 * Math.PI * i) / v.n - Math.PI / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); s.add(f.circle(x, y, 11, i < 2 ? "liq" : "obj")); if (i < 2) s.add(et(f, x, y, i ? "B" : "A", { size: 10 })); }
      s.add(et(f, 160, 218, L(f, v.n + " aday", v.n + " candidates", v.n + " Kandidaten")));
      return s;
    },
    (v, f) => {
      const k = Math.min(36, 280 / v.b, 180 / v.a), x0 = 160 - (v.b * k) / 2;
      const s = f.svg(320, v.a * k + 24);
      for (let i = 0; i < v.a; i++) for (let j = 0; j < v.b; j++) s.add(f.rect(x0 + j * k, 12 + i * k, k, k, (i + j) % 2 ? "obj" : "liq3"));
      for (let i = 0; i <= v.a; i++) s.add(f.line(x0, 12 + i * k, x0 + v.b * k, 12 + i * k, "ln"));
      for (let j = 0; j <= v.b; j++) s.add(f.line(x0 + j * k, 12, x0 + j * k, 12 + v.a * k, "ln"));
      return s;
    },
    (v, f) => {
      const n = v.g + v.b, w = Math.min(32, 300 / n), x0 = 160 - (n * w) / 2;
      const s = f.svg(320, 160);
      for (let i = 0; i < n; i++) s.add(f.rect(x0 + i * w + 2, 80, w - 4, 26, i === 0 || i === n - 1 ? "liq" : "obj", 3), et(f, x0 + i * w + w / 2, 93, String(i + 1), { size: 10 }));
      for (let i = 0; i < v.g; i++) s.add(f.circle(78 + i * 24, 34, 9, "liq2"));
      for (let i = 0; i < v.b; i++) s.add(f.circle(78 + i * 24, 60, 9, "obj"));
      s.add(et(f, 62, 34, L(f, "kız", "girls", "M"), { a: "end" }), et(f, 62, 60, L(f, "erkek", "boys", "J"), { a: "end" }), et(f, x0 + w / 2, 122, L(f, "uç", "end", "Rand"), { size: 10 }), et(f, x0 + n * w - w / 2, 122, L(f, "uç", "end", "Rand"), { size: 10 }));
      return s;
    },
  ];
  add({
    id: "mat-10-olasilik-secme", topic: "mat-olasilik", level: 3, kesir: true,
    ...KO({ m: { min: 3, max: 7 }, n: { min: 3, max: 7 }, C: "comb(m + n, 3)", x: "1 - (comb(m, 3) + comb(n, 3)) / C", d1: "(comb(m, 3) + comb(n, 3)) / C", d2: "comb(m, 2) * n / C", d3: "1 - comb(m, 3) / C", d4: "m * n / comb(m + n, 2)" }, [],
      T("d₁ ∥ d₂ doğruları üzerinde sırasıyla {m} ve {n} nokta vardır (şekil). Bu {=m+n} noktadan rastgele seçilen 3 noktanın bir üçgen belirtme olasılığı kaçtır?",
        "There are {m} points on line d₁ and {n} points on the parallel line d₂ (figure). If 3 of these {=m+n} points are chosen at random, what is the probability that they form a triangle?",
        "Auf den parallelen Geraden d₁ und d₂ liegen {m} bzw. {n} Punkte (Abbildung). Man wählt zufällig 3 dieser {=m+n} Punkte. Wie groß ist die Wahrscheinlichkeit, dass sie ein Dreieck bilden?"),
      T(["Tüm seçimler C({=m+n}, 3) = {C}.", "Üçgen olmaması için üç nokta aynı doğruda olmalı: C({m}, 3) + C({n}, 3) = {=comb(m,3)+comb(n,3)}.", "Olasılık = 1 − {=comb(m,3)+comb(n,3)}/{C} = {=1-(comb(m,3)+comb(n,3))/C:k}."],
        ["All choices: C({=m+n}, 3) = {C}.", "No triangle only if all three lie on one line: C({m}, 3) + C({n}, 3) = {=comb(m,3)+comb(n,3)}.", "Probability = 1 − {=comb(m,3)+comb(n,3)}/{C} = {=1-(comb(m,3)+comb(n,3))/C:k}."],
        ["Alle Auswahlen: C({=m+n}, 3) = {C}.", "Kein Dreieck nur, wenn alle drei auf einer Geraden liegen: C({m}, 3) + C({n}, 3) = {=comb(m,3)+comb(n,3)}.", "Wahrscheinlichkeit = 1 − {=comb(m,3)+comb(n,3)}/{C} = {=1-(comb(m,3)+comb(n,3))/C:k}."])),
    // Kurgular: paralel doğrularda üçgen, renklerin sırayla gelmesi, kurulda A var B yok, komşu iki kare, uçta en az bir kız
    scenarios: [
      {},
      KO({ r: { min: 2, max: 7 }, m: { min: 2, max: 7 }, n: "r + m", x: "r * m / (n * (n - 1))", d1: "r * m * (r - 1) / (n * (n - 1) * (n - 2))", d2: "(r * r * m + m * m * r) / (n * n * n)", d3: "comb(r, 2) * m / comb(n, 3)", d4: "r * m / (n * n)" }, ["r != m", "n >= 6"],
        T("Bir torbada {r} kırmızı ve {m} mavi top vardır. Torbadan, geri atılmadan art arda 3 top çekiliyor. Renklerin sırayla değişme (kırmızı, mavi, kırmızı ya da mavi, kırmızı, mavi) olasılığı kaçtır?",
          "A bag holds {r} red and {m} blue balls. Three balls are drawn one after another without replacement. What is the probability that the colours alternate (red, blue, red or blue, red, blue)?",
          "In einem Beutel sind {r} rote und {m} blaue Kugeln. Man zieht nacheinander 3 Kugeln ohne Zurücklegen. Wie groß ist die Wahrscheinlichkeit, dass die Farben abwechseln (rot, blau, rot oder blau, rot, blau)?"),
        T(["Kırmızı, mavi, kırmızı: {r}/{n} · {m}/{=n-1} · {=r-1}/{=n-2}.", "Mavi, kırmızı, mavi: {m}/{n} · {r}/{=n-1} · {=m-1}/{=n-2}.", "Toplam {=r*m/(n*(n-1)):k}."],
          ["Red, blue, red: {r}/{n} · {m}/{=n-1} · {=r-1}/{=n-2}.", "Blue, red, blue: {m}/{n} · {r}/{=n-1} · {=m-1}/{=n-2}.", "Sum: {=r*m/(n*(n-1)):k}."],
          ["Rot, blau, rot: {r}/{n} · {m}/{=n-1} · {=r-1}/{=n-2}.", "Blau, rot, blau: {m}/{n} · {r}/{=n-1} · {=m-1}/{=n-2}.", "Summe: {=r*m/(n*(n-1)):k}."])),
      KO({ n: { min: 5, max: 14 }, k: { min: 2, max: 4 }, x: "comb(n - 2, k - 1) / comb(n, k)", d1: "k / n", d2: "comb(n - 2, k - 2) / comb(n, k)", d3: "comb(n - 2, k - 1) / comb(n - 1, k)", d4: "(k / n) * (k / n)" }, ["k < n - 1"],
        T("Aralarında A ve B'nin de bulunduğu {n} adaydan rastgele {k} kişilik bir kurul seçiliyor. Kurulda A'nın bulunup B'nin bulunmama olasılığı kaçtır?",
          "A committee of {k} is chosen at random from {n} candidates, two of whom are A and B. What is the probability that A is on it and B is not?",
          "Aus {n} Kandidaten, darunter A und B, wird zufällig ein Ausschuss aus {k} Personen gewählt. Wie groß ist die Wahrscheinlichkeit, dass A dabei ist und B nicht?"),
        T(["Tüm kurullar: C({n}, {k}) = {=comb(n,k)}.", "A kurulda, B değil: kalan {=k-1} üye diğer {=n-2} kişiden: C({=n-2}, {=k-1}) = {=comb(n-2,k-1)}.", "Olasılık {=comb(n-2,k-1)/comb(n,k):k}."],
          ["All committees: C({n}, {k}) = {=comb(n,k)}.", "A in, B out: the other {=k-1} members from the remaining {=n-2}: C({=n-2}, {=k-1}) = {=comb(n-2,k-1)}.", "Probability {=comb(n-2,k-1)/comb(n,k):k}."],
          ["Alle Ausschüsse: C({n}, {k}) = {=comb(n,k)}.", "A dabei, B nicht: die übrigen {=k-1} Mitglieder aus {=n-2} Personen: C({=n-2}, {=k-1}) = {=comb(n-2,k-1)}.", "Wahrscheinlichkeit {=comb(n-2,k-1)/comb(n,k):k}."])),
      KO({ a: { min: 2, max: 6 }, b: { min: 3, max: 10 }, E: "a * (b - 1) + b * (a - 1)", C: "comb(a * b, 2)", x: "E / C", d1: "2 * E / C", d2: "a * (b - 1) / C", d3: "E / (a * b * a * b)", d4: "4 / (a * b - 1)" }, ["b > a"],
        T("Şekildeki {a} × {b} birim karelik tahtadan rastgele iki farklı kare seçiliyor. Seçilen karelerin ortak bir kenarı olma olasılığı kaçtır?",
          "Two different squares are chosen at random from the {a} × {b} board shown. What is the probability that they share a side?",
          "Aus dem abgebildeten {a} × {b}-Brett werden zufällig zwei verschiedene Felder gewählt. Wie groß ist die Wahrscheinlichkeit, dass sie eine Seite gemeinsam haben?"),
        T(["Tüm seçimler C({=a*b}, 2) = {C}.", "Ortak kenar sayısı: {a} · {=b-1} + {b} · {=a-1} = {E}.", "Olasılık = {=E/C:k}."],
          ["All choices: C({=a*b}, 2) = {C}.", "Number of shared sides: {a} · {=b-1} + {b} · {=a-1} = {E}.", "Probability = {=E/C:k}."],
          ["Alle Auswahlen: C({=a*b}, 2) = {C}.", "Anzahl gemeinsamer Seiten: {a} · {=b-1} + {b} · {=a-1} = {E}.", "Wahrscheinlichkeit = {=E/C:k}."])),
      KO({ g: { min: 2, max: 6 }, b: { min: 2, max: 7 }, n: "g + b", x: "1 - b * (b - 1) / (n * (n - 1))", d1: "g * (g - 1) / (n * (n - 1))", d2: "2 * g / n", d3: "b * (b - 1) / (n * (n - 1))", d4: "g / n" }, ["n <= 11"],
        T("{g} kız ve {b} erkek öğrenci rastgele yan yana diziliyor. Sıranın iki ucundakilerden en az birinin kız olma olasılığı kaçtır?",
          "{g} girls and {b} boys line up in a random order. What is the probability that at least one of the two people at the ends is a girl?",
          "{g} Mädchen und {b} Jungen stellen sich in zufälliger Reihenfolge auf. Wie groß ist die Wahrscheinlichkeit, dass mindestens eine der beiden Personen am Rand ein Mädchen ist?"),
        T(["Tersini say: iki uçta da erkek olsun.", "Olasılığı ({b}/{n}) · ({=b-1}/{=n-1}) = {=b*(b-1)/(n*(n-1)):k}.", "İstenen = 1 − {=b*(b-1)/(n*(n-1)):k} = {=1-b*(b-1)/(n*(n-1)):k}."],
          ["Count the opposite: both ends are boys.", "Probability ({b}/{n}) · ({=b-1}/{=n-1}) = {=b*(b-1)/(n*(n-1)):k}.", "Wanted = 1 − {=b*(b-1)/(n*(n-1)):k} = {=1-b*(b-1)/(n*(n-1)):k}."],
          ["Zähle das Gegenteil: an beiden Rändern steht ein Junge.", "Wahrscheinlichkeit ({b}/{n}) · ({=b-1}/{=n-1}) = {=b*(b-1)/(n*(n-1)):k}.", "Gesucht = 1 − {=b*(b-1)/(n*(n-1)):k} = {=1-b*(b-1)/(n*(n-1)):k}."])),
    ],
  });

  // ---------- 9) İkinci derece eşitsizlik ----------
  // grafik çerçevesi: x ∈ [x0, x1], y ∈ [y0, y1] → 320 × 200
  const cerceve = (x0, x1, y0, y1) => (x, y) => [30 + ((x - x0) / (x1 - x0)) * 260, 176 - ((y - y0) / (y1 - y0)) * 156];
  const egri = (f, P, fn, a, b, cls) => f.polyline(Array.from({ length: 41 }, (_, i) => { const x = a + ((b - a) * i) / 40; return P(x, fn(x)); }), cls || "ln thick");
  SEKIL["mat-10-ikinci-derece-esitsizlik"] = [
    (v, f) => {
      const g = (x) => v.mg * x + v.cg, fn = (x) => g(x) + (x - v.p) * (x - v.q), x0 = Math.min(v.p, 0) - 1, x1 = v.q + 1;
      const ys = [0]; for (let x = x0; x <= x1; x += 0.25) ys.push(fn(x), g(x));
      const P = cerceve(x0, x1, Math.min(...ys), Math.max(...ys)), s = f.svg(320, 204), O = P(0, 0);
      s.add(f.arrow(16, O[1], 310, O[1], "thin", 7), f.arrow(O[0], 196, O[0], 10, "thin", 7), et(f, 312, O[1] - 9, "x", { size: 10 }), et(f, O[0] + 9, 12, "y", { size: 10 }));
      s.add(egri(f, P, fn, x0, x1), egri(f, P, g, x0, x1, "ln"));
      for (const x of [v.p, v.q]) { const [px, py] = P(x, g(x)); s.add(f.line(px, py, px, O[1], "dash"), f.circle(px, py, 4, "dot"), et(f, px, O[1] + (py > O[1] ? -10 : 12), eksi(x))); }
      s.add(et(f, P(x1, fn(x1))[0] - 8, P(x1, fn(x1))[1] + 4, "f", { a: "end" }), et(f, P(x0, g(x0))[0] + 4, P(x0, g(x0))[1] - 10, "g", { a: "start" }));
      return s;
    },
    (v, f) => {
      const fn = (t) => -5 * t * t + v.v * t, tson = v.v / 5, P = cerceve(0, tson * 1.08, 0, fn(tson / 2) * 1.12), s = f.svg(320, 204), O = P(0, 0), y = P(0, v.H)[1];
      s.add(f.arrow(O[0], O[1], 310, O[1], "thin", 7), f.arrow(O[0], O[1], O[0], 10, "thin", 7), et(f, 308, O[1] + 14, "t (s)", { size: 10 }), et(f, O[0] + 8, 12, "h (m)", { size: 10, a: "start" }));
      s.add(egri(f, P, fn, 0, tson), f.line(O[0], y, 296, y, "dash"), et(f, 298, y - 10, "h = " + v.H, { a: "end" }));
      return s;
    },
    (v, f) => {
      const fn = (x) => (x - v.c) * (v.a - x), P = cerceve(v.c - 1, v.a + 1, 0, fn((v.a + v.c) / 2) * 1.12), s = f.svg(320, 204), y = P(0, v.P)[1], O = P(v.c - 1, 0);
      s.add(f.arrow(O[0], O[1], 310, O[1], "thin", 7), f.arrow(O[0], O[1], O[0], 10, "thin", 7), et(f, 314, O[1] - 10, "x (TL)", { size: 10, a: "end" }), et(f, O[0] + 8, 12, L(f, "kâr (TL)", "profit (TL)", "Gewinn (TL)"), { size: 10, a: "start" }));
      s.add(egri(f, P, fn, v.c, v.a), f.line(O[0], y, 296, y, "dash"), et(f, 298, y - 10, String(v.P), { a: "end" }));
      for (const x of [v.c, v.a]) { const p = P(x, 0); s.add(f.circle(p[0], p[1], 3.5, "dot"), et(f, p[0], p[1] + 14, String(x))); }
      return s;
    },
    (v, f) => {
      const x = v.L / 5, w = v.L - 2 * x, k = Math.min(220 / w, 110 / x), W = w * k, Hh = x * k, x0 = 160 - W / 2;
      const s = f.svg(320, 196);
      s.add(f.rect(x0 - 20, 28, W + 40, 12, "liq3"), f.line(x0 - 20, 40, x0 + W + 20, 40, "ln thick"), f.rect(x0, 40, W, Hh, "liq"), f.line(x0, 40, x0, 40 + Hh, "ln thick"), f.line(x0, 40 + Hh, x0 + W, 40 + Hh, "ln thick"), f.line(x0 + W, 40, x0 + W, 40 + Hh, "ln thick"));
      s.add(et(f, 160, 16, L(f, "duvar", "wall", "Mauer")), et(f, x0 - 9, 40 + Hh / 2, "x", { a: "end" }), et(f, x0 + W + 9, 40 + Hh / 2, "x", { a: "start" }), et(f, 160, 40 + Hh + 15, v.L + " − 2x"));
      return s;
    },
    (v, f) => {
      const x0 = v.a - 1, x1 = v.b + 1, X = (t) => 24 + ((t - x0) / (x1 - x0)) * 272, s = f.svg(320, 110);
      s.add(f.arrow(10, 56, 312, 56, "ln", 8), et(f, 312, 42, "x", { size: 10 }));
      for (let t = x0; t <= x1; t++) s.add(f.line(X(t), 51, X(t), 61, "thin"));
      for (const t of [v.a, v.c, v.e, v.b]) s.add(f.circle(X(t), 56, 4.5, "dot"), et(f, X(t), 78, eksi(t)));
      return s;
    },
  ];
  const Y = (n) => `{if:${n} < 0|+ {=0-${n}}|− {${n}}}`; // (x − n) yazımı
  add({
    id: "mat-10-ikinci-derece-esitsizlik", topic: "mat-cebir", level: 2,
    ...K({ p: { min: -3, max: 2 }, q: { min: 3, max: 8 }, mg: { values: [-1, 1] }, cg: { min: 1, max: 4 }, x: "(p + q) * (q - p + 1) / 2", d1: "q - p + 1", d2: "(p + q) * (q - p - 1) / 2", d3: "p + q", d4: "q * (q + 1) / 2" }, ["p != 0", "p + q >= 2"],
      T("Şekilde y = f(x) parabolü ile y = g(x) doğrusu, apsisleri {p} ve {q} olan noktalarda kesişiyor. f(x) ≤ g(x) eşitsizliğini sağlayan tam sayıların toplamı kaçtır?",
        "In the figure the parabola y = f(x) and the line y = g(x) intersect at the points with x-coordinates {p} and {q}. What is the sum of the integers satisfying f(x) ≤ g(x)?",
        "In der Abbildung schneiden sich die Parabel y = f(x) und die Gerade y = g(x) in den Punkten mit den x-Koordinaten {p} und {q}. Wie groß ist die Summe der ganzen Zahlen mit f(x) ≤ g(x)?"),
      T(["f(x) ≤ g(x), parabolün doğrunun altında ya da üzerinde olduğu yerdir: {p} ≤ x ≤ {q}.", "Bu aralıkta {=q-p+1} tam sayı vardır.", "Toplam = ({p} + {q}) · {=q-p+1} ÷ 2 = {x}."],
        ["f(x) ≤ g(x) where the parabola is on or below the line: {p} ≤ x ≤ {q}.", "This interval contains {=q-p+1} integers.", "Sum = ({p} + {q}) · {=q-p+1} ÷ 2 = {x}."],
        ["f(x) ≤ g(x) dort, wo die Parabel auf oder unter der Geraden liegt: {p} ≤ x ≤ {q}.", "Das Intervall enthält {=q-p+1} ganze Zahlen.", "Summe = ({p} + {q}) · {=q-p+1} ÷ 2 = {x}."])),
    // Kurgular: parabol–doğru grafiği, topun belli yükseklikte kalma süresi, kâr eden fiyatlar, duvar önünde alan, eşitsizlik sistemi
    scenarios: [
      {},
      K({ t1: { min: 1, max: 6 }, w: { min: 1, max: 8 }, t2: "t1 + w", v: "5 * (t1 + t2)", H: "5 * t1 * t2", x: "w", d1: "t2", d2: "t1 + t2", d3: "t1", d4: "w / 2" }, ["t2 <= 11"],
        T("Yerden düşey yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + {v}t metredir. Top kaç saniye boyunca yerden en az {H} m yüksekte kalır?",
          "A ball thrown straight up from the ground is h(t) = −5t² + {v}t metres high after t seconds. For how many seconds is it at least {H} m above the ground?",
          "Ein vom Boden senkrecht nach oben geworfener Ball ist nach t Sekunden h(t) = −5t² + {v}t Meter hoch. Wie viele Sekunden lang ist er mindestens {H} m hoch?"),
        T(["−5t² + {v}t ≥ {H} eşitsizliği t² − {=t1+t2}t + {=t1*t2} ≤ 0 olur.", "(t − {t1})(t − {t2}) ≤ 0, yani {t1} ≤ t ≤ {t2}.", "Süre {t2} − {t1} = {x} saniye."],
          ["−5t² + {v}t ≥ {H} becomes t² − {=t1+t2}t + {=t1*t2} ≤ 0.", "(t − {t1})(t − {t2}) ≤ 0, so {t1} ≤ t ≤ {t2}.", "Duration {t2} − {t1} = {x} seconds."],
          ["−5t² + {v}t ≥ {H} wird zu t² − {=t1+t2}t + {=t1*t2} ≤ 0.", "(t − {t1})(t − {t2}) ≤ 0, also {t1} ≤ t ≤ {t2}.", "Dauer {t2} − {t1} = {x} Sekunden."]), { unit: { tr: "s", en: "s", de: "s" } }),
      K({ c: { min: 10, max: 40, step: 5 }, u: { min: 3, max: 9 }, w: { min: 2, max: 8 }, a: "c + 2 * u + w", r1: "c + u", r2: "c + u + w", P: "u * (u + w)", x: "w + 1", d1: "w", d2: "w - 1", d3: "r2", d4: "a - c - 1" }, [],
        T("Maliyeti {c} TL olan bir ürün x TL'ye satıldığında günde ({a} − x) tane satılıyor. Günlük kârın en az {P} TL olması için x kaç farklı tam sayı değeri alabilir?",
          "A product costs {c} TL to make. At a price of x TL, ({a} − x) items are sold per day. For how many integer values of x is the daily profit at least {P} TL?",
          "Ein Artikel kostet in der Herstellung {c} TL. Beim Preis x TL werden täglich ({a} − x) Stück verkauft. Für wie viele ganzzahlige x beträgt der Tagesgewinn mindestens {P} TL?"),
        T(["Kâr: (x − {c})({a} − x) ≥ {P}.", "Düzenle: x² − {=a+c}x + {=a*c+P} ≤ 0, yani {r1} ≤ x ≤ {r2}.", "{r2} − {r1} + 1 = {x} farklı tam sayı fiyat."],
          ["Profit: (x − {c})({a} − x) ≥ {P}.", "Rearranged: x² − {=a+c}x + {=a*c+P} ≤ 0, so {r1} ≤ x ≤ {r2}.", "{r2} − {r1} + 1 = {x} integer prices."],
          ["Gewinn: (x − {c})({a} − x) ≥ {P}.", "Umgeformt: x² − {=a+c}x + {=a*c+P} ≤ 0, also {r1} ≤ x ≤ {r2}.", "{r2} − {r1} + 1 = {x} ganzzahlige Preise."])),
      K({ p: { min: 2, max: 8 }, w: { min: 3, max: 10 }, q: "p + w", L: "2 * (p + q)", A: "2 * p * q", x: "w - 1", d1: "w + 1", d2: "w", d3: "q", d4: "p + q - 1" }, [],
        T("Bir duvarın önüne, duvar tarafı açık kalacak biçimde {L} m çitle dikdörtgen bir bahçe yapılacaktır (şekil). Bahçenin alanının {A} m² değerinden büyük olması için x kaç farklı tam sayı değeri alabilir?",
          "A rectangular garden is fenced with {L} m of fence in front of a wall, leaving the wall side open (figure). For how many integer values of x is the area greater than {A} m²?",
          "Vor einer Mauer wird mit {L} m Zaun ein rechteckiger Garten angelegt, die Mauerseite bleibt offen (Abbildung). Für wie viele ganzzahlige x ist die Fläche größer als {A} m²?"),
        T(["Alan: x({L} − 2x) > {A}.", "Düzenle: x² − {=p+q}x + {=p*q} < 0, yani {p} < x < {q}.", "Aradaki tam sayı sayısı {q} − {p} − 1 = {x}."],
          ["Area: x({L} − 2x) > {A}.", "Rearranged: x² − {=p+q}x + {=p*q} < 0, so {p} < x < {q}.", "Number of integers in between: {q} − {p} − 1 = {x}."],
          ["Fläche: x({L} − 2x) > {A}.", "Umgeformt: x² − {=p+q}x + {=p*q} < 0, also {p} < x < {q}.", "Anzahl der ganzen Zahlen dazwischen: {q} − {p} − 1 = {x}."])),
      K({ a: { min: -5, max: -1 }, s1: { min: 1, max: 4 }, s2: { min: 1, max: 4 }, s3: { min: 1, max: 5 }, c: "a + s1", e: "c + s2", b: "e + s3", x: "(b - a + 1) - (e - c + 1)", d1: "b - a + 1", d2: "e - c + 1", d3: "(b - a + 1) - (e - c - 1)", d4: "b - a - (e - c) - 1" }, ["b != 0", "c != 0", "e != 0"],
        T("(x " + Y("a") + ")(x " + Y("b") + ") ≤ 0 ve (x " + Y("c") + ")(x " + Y("e") + ") > 0 eşitsizliklerinin ikisini de sağlayan kaç tam sayı vardır?",
          "How many integers satisfy both (x " + Y("a") + ")(x " + Y("b") + ") ≤ 0 and (x " + Y("c") + ")(x " + Y("e") + ") > 0?",
          "Wie viele ganze Zahlen erfüllen sowohl (x " + Y("a") + ")(x " + Y("b") + ") ≤ 0 als auch (x " + Y("c") + ")(x " + Y("e") + ") > 0?"),
        T(["Birinci eşitsizlik: {a} ≤ x ≤ {b}; {=b-a+1} tam sayı.", "İkinci eşitsizlik köklerin dışında sağlanır; {c} ≤ x ≤ {e} arasındaki {=e-c+1} tam sayı atılır.", "Kalan {=b-a+1} − {=e-c+1} = {x}."],
          ["First inequality: {a} ≤ x ≤ {b}; {=b-a+1} integers.", "The second holds outside its roots; drop the {=e-c+1} integers with {c} ≤ x ≤ {e}.", "Remaining: {=b-a+1} − {=e-c+1} = {x}."],
          ["Erste Ungleichung: {a} ≤ x ≤ {b}; {=b-a+1} ganze Zahlen.", "Die zweite gilt außerhalb ihrer Nullstellen; streiche die {=e-c+1} Zahlen mit {c} ≤ x ≤ {e}.", "Es bleiben {=b-a+1} − {=e-c+1} = {x}."])),
    ],
  });
})();
