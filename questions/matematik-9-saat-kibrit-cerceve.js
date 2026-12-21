// MATEMATİK · 9. ve 10. sınıf (Maarif MAT.9 Sayılar, MAT.9 Cebirsel İfadeler, MAT.10 Dörtgenler): saat dilimlerinde tam
// sayılarla zaman farkı; kibrit çöplerinden ızgara ve şerit örüntüleri; fotoğraf çerçevesinde alan ve çevre (şekilli)
// (#279). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-saat-kibrit-cerceve.js saati saat saat ileri/geri sayarak, çöpleri ızgarada tek tek
// sayarak (bilinmeyende n'yi deneyerek), çerçeveyi birim karelere bölüp sayarak bağımsız olarak hesaplar.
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
  const SAAT = (h) => String(((h % 24) + 24) % 24).padStart(2, "0") + ":00";
  // saat dilimi şeridi: sehirler [[ad, ofset, saat yazısı]]
  const dilim = (f, sehirler, o = {}) => {
    const W = 320, s = f.svg(W, 160), x0 = 20, x1 = 300, X = (u) => x0 + ((u + 10) / 22) * (x1 - x0);
    for (let u = -10; u < 12; u++) s.add(f.rect(X(u), 40, (x1 - x0) / 22, 60, u % 2 ? "obj" : "ghost"));
    s.add(f.line(x0, 100, x1, 100, "ln"));
    [-8, -4, 0, 4, 8].forEach((u) => s.add(f.text(X(u) + 6, 114, (u > 0 ? "+" : u < 0 ? "−" : "") + Math.abs(u), { size: 10, cls: "mut" })));
    sehirler.forEach(([ad, u, sa], i) => { const x = X(u) + 6, y = 52 + (i % 2) * 26; s.add(f.circle(x, y, 5, i === 0 ? "liq2" : "liq"), f.circle(x, y, 5, "ln"), f.text(x, y - 11, ad, { size: 11, cls: "b", halo: true })); if (sa) s.add(f.text(x, 134 + (i % 2) * 14, sa, { size: 11, halo: true })); });
    if (o.ucak) s.add(f.arrow(X(o.ucak[0]) + 6, 30, X(o.ucak[1]) + 6, 30, "acc", 7), f.text((X(o.ucak[0]) + X(o.ucak[1])) / 2 + 6, 22, o.ucakEt, { size: 11, halo: true }));
    return s;
  };
  // kibrit ızgarası: r satır × c sütun kare; ya da şerit üçgen/altıgen
  const cop = (f, s, x1, y1, x2, y2) => s.add(f.line(x1, y1, x2, y2, "ln thick"), f.dot(x2 - (x2 - x1) * 0.08, y2 - (y2 - y1) * 0.08, 2.5));
  const izgara = (f, r, c, o = {}) => {
    const s = f.svg(320, 180), k = Math.min(36, 280 / c, 140 / r), x0 = 160 - (c * k) / 2, y0 = 20;
    for (let i = 0; i <= r; i++) for (let j = 0; j < c; j++) cop(f, s, x0 + j * k + 3, y0 + i * k, x0 + (j + 1) * k - 3, y0 + i * k);
    for (let i = 0; i < r; i++) for (let j = 0; j <= c; j++) cop(f, s, x0 + j * k, y0 + i * k + 3, x0 + j * k, y0 + (i + 1) * k - 3);
    if (o.alt) s.add(f.text(160, 172, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const ucgenSerit = (f, n, o = {}) => {
    const s = f.svg(320, 130), k = Math.min(48, 560 / (n + 1)), h = k * 0.87, x0 = 160 - ((n + 1) * k) / 4, y0 = 92;
    const pts = Array.from({ length: n + 2 }, (_, i) => [x0 + (i * k) / 2, i % 2 ? y0 - h : y0]);
    const kis = (a, b) => cop(f, s, a[0] + (b[0] - a[0]) * 0.06, a[1] + (b[1] - a[1]) * 0.06, b[0] - (b[0] - a[0]) * 0.06, b[1] - (b[1] - a[1]) * 0.06);
    for (let i = 0; i <= n; i++) kis(pts[i], pts[i + 1]);
    for (let i = 0; i < n; i++) kis(pts[i], pts[i + 2]);
    if (o.alt) s.add(f.text(160, 118, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const altigen = (f, n, o = {}) => {
    const s = f.svg(320, 130), k = Math.min(40, 280 / (n * 1.5 + 0.5)), x0 = 160 - (n * 1.5 * k + 0.5 * k) / 2, cy = 60;
    for (let i = 0; i < n; i++) {
      const cx = x0 + k + i * 1.5 * k, P = [0, 1, 2, 3, 4, 5].map((j) => [cx + k * Math.cos((Math.PI / 3) * j), cy + k * Math.sin((Math.PI / 3) * j)]);
      [0, 1, 2, 3, 4, 5].forEach((j) => { if (i > 0 && j === 3) return; const a = P[j], b = P[(j + 1) % 6]; cop(f, s, a[0] + (b[0] - a[0]) * 0.06, a[1] + (b[1] - a[1]) * 0.06, b[0] - (b[0] - a[0]) * 0.06, b[1] - (b[1] - a[1]) * 0.06); });
    }
    if (o.alt) s.add(f.text(160, 118, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // çerçeve: fotoğraf a×b, kenar genişlikleri [sol, sağ, üst, alt]
  const cerceve = (f, a, b, g, et, o = {}) => {
    const [sl, sg, us, al] = g, A = a + sl + sg, B = b + us + al, sc = Math.min(220 / A, 160 / B), W = 320, x0 = 160 - (A * sc) / 2, y0 = 16, s = f.svg(W, 200);
    s.add(f.rect(x0, y0, A * sc, B * sc, "liq2"), f.rect(x0, y0, A * sc, B * sc, "ln thick"), f.rect(x0 + sl * sc, y0 + us * sc, a * sc, b * sc, "liq"), f.rect(x0 + sl * sc, y0 + us * sc, a * sc, b * sc, "ln"));
    if (et.a) s.add(f.text(x0 + (sl + a / 2) * sc, y0 + (us + b / 2) * sc - 8, et.a, { size: 12, halo: true }));
    if (et.b) s.add(f.text(x0 + (sl + a / 2) * sc, y0 + (us + b / 2) * sc + 10, et.b, { size: 12, halo: true }));
    if (et.w) s.add(f.text(x0 + A * sc + 6, y0 + (us + b / 2) * sc, et.w, { size: 12, a: "start" }));
    if (et.A) s.add(f.text(x0 + (A * sc) / 2, y0 + B * sc + 14, et.A, { size: 12 }));
    if (et.B) s.add(f.text(x0 - 6, y0 + (B * sc) / 2, et.B, { size: 12, a: "end" }));
    if (et.alt) s.add(f.text(x0 + (A * sc) / 2, y0 + (us + b + al / 2) * sc + 4, et.alt, { size: 11, halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-9-saat-dilimi": [
      (v, f) => dilim(f, [["A", v.a, SAAT(v.h)], ["B", v.b, "?"]]),
      (v, f) => dilim(f, [["A", v.a, SAAT(v.h)], ["B", v.b, "?"]], { ucak: [v.a, v.b], ucakEt: v.d + L(f, " saat uçuş", " h flight", " h Flug") }),
      (v, f) => dilim(f, [["A", v.a], ["B", v.b]]),
      (v, f) => dilim(f, [["A", v.a, "12:00"], ["B", v.b], ["C", v.c], ["D", v.e], ["E", v.g]]),
      (v, f) => dilim(f, [["A", v.a, SAAT(v.h)], ["C", v.a + v.k, SAAT(v.h + v.k)]]),
    ],
    "mat-9-kibrit-izgara": [
      (v, f) => izgara(f, v.r, v.c),
      (v, f) => izgara(f, 1, Math.min(v.n, 6), { alt: L(f, "… toplam " + v.n + " kare", "… " + v.n + " squares in all", "… insgesamt " + v.n + " Quadrate") }),
      (v, f) => ucgenSerit(f, Math.min(v.n, 8), { alt: L(f, "… toplam " + v.n + " üçgen", "… " + v.n + " triangles in all", "… insgesamt " + v.n + " Dreiecke") }),
      (v, f) => izgara(f, 1, 4, { alt: L(f, "n kare → " + v.S + " çöp", "n squares → " + v.S + " sticks", "n Quadrate → " + v.S + " Hölzer") }),
      (v, f) => altigen(f, Math.min(v.n, 5), { alt: L(f, "… toplam " + v.n + " altıgen", "… " + v.n + " hexagons in all", "… insgesamt " + v.n + " Sechsecke") }),
    ],
    "mat-10-foto-cerceve": [
      (v, f) => cerceve(f, v.a, v.b, [v.w, v.w, v.w, v.w], { a: v.a + " cm", b: v.b + " cm", w: v.w + " cm" }),
      (v, f) => cerceve(f, v.A - 2 * v.w, v.B - 2 * v.w, [v.w, v.w, v.w, v.w], { A: v.A + " cm", B: v.B + " cm", w: v.w + " cm" }),
      (v, f) => cerceve(f, v.a, v.b, [v.x, v.x, v.x, v.x], { a: v.a + " cm", b: v.b + " cm", w: "?" }),
      (v, f) => cerceve(f, v.a, v.b, [v.w, v.w, v.w, v.w], { a: v.a + " cm", b: v.b + " cm", w: v.w + " cm", A: L(f, "dış çevre = ?", "outer perimeter = ?", "Außenumfang = ?") }),
      (v, f) => cerceve(f, v.a, v.b, [v.w, v.w, v.w, 2 * v.w], { a: v.a + " cm", b: v.b + " cm", w: v.w + " cm", alt: 2 * v.w + " cm" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const DIL = { a: { min: -8, max: 9 }, b: { min: -8, max: 9 } };

  // ---------- 1) Saat dilimleri ----------
  add({
    id: "mat-9-saat-dilimi", topic: "mat-sayilar", level: 2,
    ...K({ ...DIL, h: { min: 6, max: 18 }, x: "h + b - a", d1: "h + a - b", d2: "h + b", d3: "h + b - a + 1", d4: "h - b + a + 2" }, ["a != b", "abs(a - b) >= 2", "h + b - a >= 1", "h + b - a <= 23", "h + a - b <= 23"],
      T("Şekildeki şeritte A şehrinin saat dilimi {a}, B şehrinin saat dilimi {b} olarak gösterilmiştir (UTC'ye göre saat farkı). A'da saat {h}.00 iken B'de saat kaçtır? (Saati 0–23 arasında veriniz.)",
        "On the strip, city A has time zone {a} and city B has time zone {b} (hours relative to UTC). When it is {h}:00 in A, what time is it in B? (Give the hour from 0 to 23.)",
        "Auf dem Streifen hat Stadt A die Zeitzone {a}, Stadt B die Zeitzone {b} (Stunden gegenüber UTC). Wenn es in A {h}:00 Uhr ist, wie spät ist es in B? (Stunde von 0 bis 23 angeben.)"),
      S(["Saat farkı = B'nin dilimi − A'nın dilimi = {b} − ({a}) = {=b-a} saat.", "B'deki saat = A'daki saat + fark = {h} + ({=b-a}).", "B'de saat {x}.00."],
        ["Time difference = B's zone − A's zone = {b} − ({a}) = {=b-a} h.", "Time in B = time in A + difference = {h} + ({=b-a}).", "In B it is {x}:00."],
        ["Zeitunterschied = Zone B − Zone A = {b} − ({a}) = {=b-a} h.", "Zeit in B = Zeit in A + Unterschied = {h} + ({=b-a}).", "In B ist es {x}:00 Uhr."])),
    // Kurgular: aynı anda saat, uçuşla varış saati, saat farkı, öğlen olunca öğleden sonra olan şehirler, bilinmeyen dilim
    scenarios: [
      {},
      K({ ...DIL, h: { min: 6, max: 14 }, d: { min: 2, max: 9 }, x: "h + d + b - a", d1: "h + d", d2: "h + d + a - b", d3: "h + b - a", d4: "h + d + b - a + 1" }, ["a != b", "abs(a - b) >= 2", "h + d + b - a >= 1", "h + d + b - a <= 23", "h + d + a - b <= 23", "h + d + a - b >= 1"],
        T("A şehrinin saat dilimi {a}, B şehrinin saat dilimi {b} olarak verilmiştir. Bir uçak A'dan yerel saatle {h}.00'de kalkıyor ve {d} saat uçuyor (şekil). Uçak B'ye yerel saatle kaçta iner? (Saati 0–23 arasında veriniz.)",
          "City A has time zone {a} and city B has time zone {b}. A plane leaves A at {h}:00 local time and flies for {d} hours (figure). At what local time does it land in B? (Give the hour from 0 to 23.)",
          "Stadt A hat die Zeitzone {a}, Stadt B die Zeitzone {b}. Ein Flugzeug startet in A um {h}:00 Ortszeit und fliegt {d} Stunden (Abbildung). Um wie viel Uhr Ortszeit landet es in B? (Stunde von 0 bis 23 angeben.)"),
        S(["İnişte A'daki saat: {h} + {d} = {=h+d}.", "B ile A arasındaki fark: {b} − ({a}) = {=b-a} saat.", "B'de iniş saati: {=h+d} + ({=b-a}) = {x}.00."],
          ["At landing the time in A is {h} + {d} = {=h+d}.", "Difference between B and A: {b} − ({a}) = {=b-a} h.", "Landing time in B: {=h+d} + ({=b-a}) = {x}:00."],
          ["Bei der Landung ist es in A {h} + {d} = {=h+d} Uhr.", "Unterschied zwischen B und A: {b} − ({a}) = {=b-a} h.", "Landezeit in B: {=h+d} + ({=b-a}) = {x}:00 Uhr."])),
      K({ ...DIL, x: "abs(a - b)", d1: "abs(a + b)", d2: "abs(a) + abs(b) + 2", d3: "abs(a - b) + 1", d4: "max(abs(a), abs(b))" }, ["a * b < 0"],
        T("Şekildeki şeritte A şehrinin saat dilimi {a}, B şehrininki {b} olarak gösterilmiştir. İki şehir arasında kaç saat fark vardır?",
          "On the strip, city A has time zone {a} and city B has time zone {b}. How many hours apart are the two cities?",
          "Auf dem Streifen hat Stadt A die Zeitzone {a}, Stadt B die Zeitzone {b}. Wie viele Stunden liegen die beiden Städte auseinander?"),
        S(["Fark = |dilim A − dilim B|.", "|{a} − ({b})| = |{=a-b}|.", "Fark = {x} saat."],
          ["Difference = |zone A − zone B|.", "|{a} − ({b})| = |{=a-b}|.", "Difference = {x} h."],
          ["Unterschied = |Zone A − Zone B|.", "|{a} − ({b})| = |{=a-b}|.", "Unterschied = {x} h."]), { unit: { tr: "saat", en: "h", de: "h" } }),
      K({ a: { min: -2, max: 3 }, b: { min: -8, max: 9 }, c: { min: -8, max: 9 }, e: { min: -8, max: 9 }, g: { min: -8, max: 9 }, x: "if(b > a, 1, 0) + if(c > a, 1, 0) + if(e > a, 1, 0) + if(g > a, 1, 0)", d1: "x + 1", d2: "x + 2", d3: "x + 3", d4: "if(x > 1, x - 1, 5)" }, ["b != a", "c != a", "e != a", "g != a", "b != c", "c != e", "e != g", "b != e", "b != g", "c != g"],
        T("Şekildeki şeritte A (dilim {a}), B (dilim {b}), C (dilim {c}), D (dilim {e}) ve E (dilim {g}) şehirleri gösterilmiştir. A'da saat tam 12.00 iken B, C, D ve E'den kaçında öğleden sonra (saat 12.00'yi geçmiş) olur?",
          "The strip shows cities A (zone {a}), B (zone {b}), C (zone {c}), D (zone {e}) and E (zone {g}). When it is exactly 12:00 in A, in how many of B, C, D and E is it already afternoon (after 12:00)?",
          "Der Streifen zeigt die Städte A (Zone {a}), B (Zone {b}), C (Zone {c}), D (Zone {e}) und E (Zone {g}). Wenn es in A genau 12:00 Uhr ist, in wie vielen von B, C, D und E ist es schon Nachmittag (nach 12:00)?"),
        S(["Bir şehirde saat, dilimi A'nınkinden büyükse 12.00'den ileridedir.", "Dilimi {a} sayısından büyük olan şehirleri sayarız.", "Öğleden sonra olan şehir sayısı = {x}."],
          ["A city is ahead of 12:00 if its zone is greater than A's zone.", "Count the cities with zone greater than {a}.", "Number of cities in the afternoon = {x}."],
          ["Eine Stadt ist nach 12:00, wenn ihre Zone größer als die von A ist.", "Wir zählen die Städte mit Zone größer als {a}.", "Anzahl der Städte am Nachmittag = {x}."])),
      K({ a: { min: -6, max: 3 }, k: { min: 2, max: 9 }, h: { min: 4, max: 12 }, x: "a + k", d1: "k", d2: "a + k + 2", d3: "a + k + 1", d4: "k - a" }, ["a + k <= 12", "h + k <= 23"],
        T("Şekilde A şehrinin saat dilimi {a} olarak gösterilmiştir. A'da saat {h}.00 iken C şehrinde saat {=h+k}.00'dir. C şehrinin saat dilimi n olduğuna göre n kaçtır?",
          "City A has time zone {a}. When it is {h}:00 in A, it is {=h+k}:00 in city C. City C has time zone n. What is n?",
          "Stadt A hat die Zeitzone {a}. Wenn es in A {h}:00 Uhr ist, ist es in Stadt C {=h+k}:00 Uhr. C hat die Zeitzone n. Wie groß ist n?"),
        S(["C, A'dan {=h+k} − {h} = {k} saat ileridedir.", "C'nin dilimi = A'nın dilimi + {k} = {a} + {k}.", "n = {x}."],
          ["C is {=h+k} − {h} = {k} hours ahead of A.", "Zone of C = zone of A + {k} = {a} + {k}.", "n = {x}."],
          ["C ist {=h+k} − {h} = {k} Stunden vor A.", "Zone von C = Zone von A + {k} = {a} + {k}.", "n = {x}."])),
    ],
  });

  // ---------- 2) Kibrit ızgarası ----------
  add({
    id: "mat-9-kibrit-izgara", topic: "mat-cebir", level: 2,
    ...K({ r: { min: 2, max: 4 }, c: { min: 2, max: 7 }, x: "r * (c + 1) + c * (r + 1)", d1: "4 * r * c", d2: "(r + 1) * (c + 1)", d3: "2 * r * c + r + c + 1", d4: "r * c + r + c" }, [],
      T("Şekildeki {r} satır ve {c} sütundan oluşan kare ızgara kibrit çöpleriyle yapılmıştır (her kenar bir çöp). Kaç çöp kullanılmıştır?",
        "The square grid with {r} rows and {c} columns is made of matchsticks (each side is one stick). How many sticks are used?",
        "Das Quadratgitter mit {r} Zeilen und {c} Spalten ist aus Streichhölzern gelegt (jede Seite ein Holz). Wie viele Hölzer werden verwendet?"),
      S(["Yatay çöpler: {=r+1} çizgi, her birinde {c} çöp → {=(r+1)*c}.", "Dikey çöpler: {=c+1} çizgi, her birinde {r} çöp → {=(c+1)*r}.", "Toplam = {=(r+1)*c} + {=(c+1)*r} = {x}."],
        ["Horizontal sticks: {=r+1} lines of {c} sticks → {=(r+1)*c}.", "Vertical sticks: {=c+1} lines of {r} sticks → {=(c+1)*r}.", "Total = {=(r+1)*c} + {=(c+1)*r} = {x}."],
        ["Waagrecht: {=r+1} Linien zu je {c} Hölzern → {=(r+1)*c}.", "Senkrecht: {=c+1} Linien zu je {r} Hölzern → {=(c+1)*r}.", "Summe = {=(r+1)*c} + {=(c+1)*r} = {x}."])),
    // Kurgular: r × c ızgara, kare şeridi, üçgen şeridi, çöpten kare sayısı, altıgen şeridi
    scenarios: [
      {},
      K({ n: { min: 4, max: 30 }, x: "3 * n + 1", d1: "4 * n", d2: "3 * n", d3: "2 * n + 2", d4: "3 * n + 2" }, [],
        T("Yan yana dizilen karelerden oluşan şekildeki şerit kibrit çöpleriyle yapılıyor. {n} karelik bir şerit için kaç çöp gerekir?",
          "A strip of squares in a row is made from matchsticks as shown. How many sticks are needed for a strip of {n} squares?",
          "Ein Streifen aus nebeneinanderliegenden Quadraten wird wie abgebildet aus Streichhölzern gelegt. Wie viele Hölzer braucht man für {n} Quadrate?"),
        S(["İlk kare 4 çöp ister; her yeni kare 3 çöp ekler (bir kenarını öncekiyle paylaşır).", "Çöp sayısı = 4 + 3 · ({n} − 1) = 3 · {n} + 1.", "Çöp sayısı = {x}."],
          ["The first square needs 4 sticks; each new square adds 3 (it shares one side).", "Sticks = 4 + 3 · ({n} − 1) = 3 · {n} + 1.", "Sticks = {x}."],
          ["Das erste Quadrat braucht 4 Hölzer; jedes weitere 3 (eine Seite ist gemeinsam).", "Hölzer = 4 + 3 · ({n} − 1) = 3 · {n} + 1.", "Hölzer = {x}."])),
      K({ n: { min: 4, max: 30 }, x: "2 * n + 1", d1: "3 * n", d2: "2 * n", d3: "3 * n - 1", d4: "2 * n + 2" }, [],
        T("Şekildeki gibi bir yukarı, bir aşağı bakan üçgenler yan yana kibrit çöpleriyle diziliyor. {n} üçgenlik bir şerit için kaç çöp gerekir?",
          "Triangles pointing up and down alternately are laid in a row with matchsticks as shown. How many sticks are needed for a strip of {n} triangles?",
          "Abwechselnd nach oben und unten zeigende Dreiecke werden wie abgebildet aus Streichhölzern nebeneinandergelegt. Wie viele Hölzer braucht man für {n} Dreiecke?"),
        S(["İlk üçgen 3 çöp ister; her yeni üçgen 2 çöp ekler.", "Çöp sayısı = 3 + 2 · ({n} − 1) = 2 · {n} + 1.", "Çöp sayısı = {x}."],
          ["The first triangle needs 3 sticks; each new triangle adds 2.", "Sticks = 3 + 2 · ({n} − 1) = 2 · {n} + 1.", "Sticks = {x}."],
          ["Das erste Dreieck braucht 3 Hölzer; jedes weitere 2.", "Hölzer = 3 + 2 · ({n} − 1) = 2 · {n} + 1.", "Hölzer = {x}."])),
      K({ x: { min: 5, max: 40 }, S: "3 * x + 1", d1: "S / 4", d2: "(S - 1) / 3 + 1", d3: "(S + 1) / 3", d4: "x - 1" }, ["S % 4 != 0"],
        T("Şekildeki gibi yan yana karelerden oluşan bir şerit için tam {S} kibrit çöpü kullanılmıştır. Şeritte kaç kare vardır?",
          "Exactly {S} matchsticks are used for a strip of squares in a row like the one shown. How many squares does the strip have?",
          "Für einen Streifen aus nebeneinanderliegenden Quadraten wie abgebildet werden genau {S} Streichhölzer benutzt. Wie viele Quadrate hat der Streifen?"),
        S(["n karelik şerit 3n + 1 çöp ister.", "3n + 1 = {S} ⇒ 3n = {=S-1}.", "n = {x}."],
          ["A strip of n squares needs 3n + 1 sticks.", "3n + 1 = {S} ⇒ 3n = {=S-1}.", "n = {x}."],
          ["Ein Streifen aus n Quadraten braucht 3n + 1 Hölzer.", "3n + 1 = {S} ⇒ 3n = {=S-1}.", "n = {x}."])),
      K({ n: { min: 3, max: 20 }, x: "5 * n + 1", d1: "6 * n", d2: "5 * n", d3: "4 * n + 2", d4: "6 * n - 1" }, [],
        T("Şekildeki gibi yan yana dizilen altıgenler kibrit çöpleriyle yapılıyor (komşu altıgenler bir kenarı paylaşır). {n} altıgenlik bir şerit için kaç çöp gerekir?",
          "Hexagons in a row are made from matchsticks as shown (neighbours share a side). How many sticks are needed for a strip of {n} hexagons?",
          "Nebeneinanderliegende Sechsecke werden wie abgebildet aus Streichhölzern gelegt (Nachbarn teilen eine Seite). Wie viele Hölzer braucht man für {n} Sechsecke?"),
        S(["İlk altıgen 6 çöp ister; her yeni altıgen 5 çöp ekler.", "Çöp sayısı = 6 + 5 · ({n} − 1) = 5 · {n} + 1.", "Çöp sayısı = {x}."],
          ["The first hexagon needs 6 sticks; each new one adds 5.", "Sticks = 6 + 5 · ({n} − 1) = 5 · {n} + 1.", "Sticks = {x}."],
          ["Das erste Sechseck braucht 6 Hölzer; jedes weitere 5.", "Hölzer = 6 + 5 · ({n} − 1) = 5 · {n} + 1.", "Hölzer = {x}."])),
    ],
  });

  // ---------- 3) Fotoğraf çerçevesi ----------
  add({
    id: "mat-10-foto-cerceve", topic: "mat-geometri", grade: 10, level: 2,
    ...K({ a: { min: 10, max: 30 }, b: { min: 8, max: 25 }, w: { min: 1, max: 5 }, x: "(a + 2 * w) * (b + 2 * w) - a * b", d1: "(a + w) * (b + w) - a * b", d2: "(a + 2 * w) * (b + 2 * w)", d3: "2 * w * (a + b)", d4: "4 * w * (a + b)" }, ["a > b"],
      T("Şekildeki {a} cm × {b} cm boyutlarındaki fotoğrafın çevresine her yanda {w} cm genişliğinde bir çerçeve yapılıyor. Çerçevenin (turuncu bölge) alanı kaç cm²'dir?",
        "A frame {w} cm wide on every side is put around the {a} cm × {b} cm photo. What is the area of the frame (orange region) in cm²?",
        "Um das Foto {a} cm × {b} cm kommt ein Rahmen, der auf jeder Seite {w} cm breit ist. Wie groß ist die Fläche des Rahmens (orange) in cm²?"),
      S(["Dış dikdörtgen: ({a} + 2 · {w}) × ({b} + 2 · {w}) = {=a+2*w} × {=b+2*w} = {=(a+2*w)*(b+2*w)} cm².", "Fotoğraf: {a} · {b} = {=a*b} cm².", "Çerçeve = {=(a+2*w)*(b+2*w)} − {=a*b} = {x} cm²."],
        ["Outer rectangle: ({a} + 2 · {w}) × ({b} + 2 · {w}) = {=a+2*w} × {=b+2*w} = {=(a+2*w)*(b+2*w)} cm².", "Photo: {a} · {b} = {=a*b} cm².", "Frame = {=(a+2*w)*(b+2*w)} − {=a*b} = {x} cm²."],
        ["Außenrechteck: ({a} + 2 · {w}) × ({b} + 2 · {w}) = {=a+2*w} × {=b+2*w} = {=(a+2*w)*(b+2*w)} cm².", "Foto: {a} · {b} = {=a*b} cm².", "Rahmen = {=(a+2*w)*(b+2*w)} − {=a*b} = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: çerçeve alanı, dış ölçülerden fotoğraf alanı, çerçeve alanından genişlik, dış çevre, alt kenarı geniş paspartu
    scenarios: [
      {},
      K({ A: { min: 16, max: 40 }, B: { min: 12, max: 30 }, w: { min: 1, max: 5 }, x: "(A - 2 * w) * (B - 2 * w)", d1: "(A - w) * (B - w)", d2: "A * B", d3: "A * B - (A - 2 * w) * (B - 2 * w)", d4: "(A - 2 * w) * (B - 2 * w) + 2 * w" }, ["A > B", "B - 2 * w >= 6"],
        T("Şekildeki çerçeveli fotoğrafın dış ölçüleri {A} cm × {B} cm'dir ve çerçeve her yanda {w} cm genişliğindedir. Fotoğrafın (mavi bölge) alanı kaç cm²'dir?",
          "The framed photo measures {A} cm × {B} cm on the outside and the frame is {w} cm wide on every side. What is the area of the photo (blue region) in cm²?",
          "Das gerahmte Foto ist außen {A} cm × {B} cm groß, der Rahmen ist auf jeder Seite {w} cm breit. Wie groß ist die Fläche des Fotos (blau) in cm²?"),
        S(["Fotoğrafın eni: {A} − 2 · {w} = {=A-2*w} cm; boyu: {B} − 2 · {w} = {=B-2*w} cm.", "Alan = en · boy.", "Alan = {=A-2*w} · {=B-2*w} = {x} cm²."],
          ["Photo width: {A} − 2 · {w} = {=A-2*w} cm; height: {B} − 2 · {w} = {=B-2*w} cm.", "Area = width · height.", "Area = {=A-2*w} · {=B-2*w} = {x} cm²."],
          ["Breite des Fotos: {A} − 2 · {w} = {=A-2*w} cm; Höhe: {B} − 2 · {w} = {=B-2*w} cm.", "Fläche = Breite · Höhe.", "Fläche = {=A-2*w} · {=B-2*w} = {x} cm²."]), { unit: "cm²" }),
      K({ a: { min: 10, max: 30 }, b: { min: 8, max: 25 }, x: { min: 1, max: 5 }, F: "4 * x * x + 2 * x * (a + b)", d1: "x + 1", d2: "2 * x", d3: "F / (2 * (a + b))", d4: "x + 2" }, ["a > b"],
        T("Şekildeki {a} cm × {b} cm boyutlarındaki fotoğrafın çevresine her yanda aynı genişlikte bir çerçeve yapılıyor. Çerçevenin alanı {F} cm² olduğuna göre çerçeve kaç cm genişliğindedir?",
          "A frame of the same width on every side is put around the {a} cm × {b} cm photo. The area of the frame is {F} cm². How wide is the frame, in cm?",
          "Um das Foto {a} cm × {b} cm kommt ein Rahmen, der überall gleich breit ist. Die Rahmenfläche beträgt {F} cm². Wie breit ist der Rahmen in cm?"),
        S(["Genişlik w olsun: çerçeve alanı = ({a} + 2w)({b} + 2w) − {=a*b} = 4w² + {=2*(a+b)}w.", "4w² + {=2*(a+b)}w = {F}.", "Bu denklemi sağlayan pozitif değer w = {x} cm."],
          ["Let the width be w: frame area = ({a} + 2w)({b} + 2w) − {=a*b} = 4w² + {=2*(a+b)}w.", "4w² + {=2*(a+b)}w = {F}.", "The positive solution is w = {x} cm."],
          ["Die Breite sei w: Rahmenfläche = ({a} + 2w)({b} + 2w) − {=a*b} = 4w² + {=2*(a+b)}w.", "4w² + {=2*(a+b)}w = {F}.", "Die positive Lösung ist w = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 10, max: 30 }, b: { min: 8, max: 25 }, w: { min: 1, max: 5 }, x: "2 * (a + b) + 8 * w", d1: "2 * (a + b) + 4 * w", d2: "2 * (a + b)", d3: "a + b + 4 * w", d4: "2 * (a + b) + 2 * w" }, ["a > b"],
        T("Bir çerçeveci, {a} cm × {b} cm boyutlarındaki fotoğrafa her yanı {w} cm genişliğinde bir çerçeve yapacak ve çerçevenin dış kenarı boyunca süs şeridi geçirecektir (şekil). Kaç cm şerit gerekir?",
          "A framer makes a frame {w} cm wide on every side for a {a} cm × {b} cm photo and runs a decorative ribbon along the outer edge (figure). How many cm of ribbon are needed?",
          "Eine Rahmenmacherin baut für ein Foto {a} cm × {b} cm einen Rahmen, der überall {w} cm breit ist, und legt am Außenrand ein Zierband an (Abbildung). Wie viele cm Band braucht sie?"),
        S(["Dış ölçüler: {=a+2*w} cm × {=b+2*w} cm.", "Çevre = 2 · ({=a+2*w} + {=b+2*w}).", "Dış çevre = {x} cm."],
          ["Outer size: {=a+2*w} cm × {=b+2*w} cm.", "Perimeter = 2 · ({=a+2*w} + {=b+2*w}).", "Outer perimeter = {x} cm."],
          ["Außenmaße: {=a+2*w} cm × {=b+2*w} cm.", "Umfang = 2 · ({=a+2*w} + {=b+2*w}).", "Außenumfang = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 10, max: 30 }, b: { min: 8, max: 25 }, w: { min: 1, max: 4 }, x: "(a + 2 * w) * (b + 3 * w) - a * b", d1: "(a + 2 * w) * (b + 2 * w) - a * b", d2: "(a + 2 * w) * (b + 3 * w)", d3: "(a + 3 * w) * (b + 3 * w) - a * b", d4: "(a + 2 * w) * (b + 4 * w) - a * b" }, [],
        T("Şekildeki {a} cm × {b} cm boyutlarındaki resmin çevresine bir paspartu yapılıyor: paspartu sağda, solda ve üstte {w} cm, altta ise {=2*w} cm genişliğindedir. Paspartunun (turuncu bölge) alanı kaç cm²'dir?",
          "A mount is put around the {a} cm × {b} cm picture: it is {w} cm wide on the left, right and top, and {=2*w} cm at the bottom. What is the area of the mount (orange region) in cm²?",
          "Um das Bild {a} cm × {b} cm kommt ein Passepartout: links, rechts und oben {w} cm breit, unten {=2*w} cm. Wie groß ist die Fläche des Passepartouts (orange) in cm²?"),
        S(["Dış en: {a} + 2 · {w} = {=a+2*w} cm; dış boy: {b} + {w} + {=2*w} = {=b+3*w} cm.", "Dış alan: {=a+2*w} · {=b+3*w} = {=(a+2*w)*(b+3*w)} cm².", "Paspartu = {=(a+2*w)*(b+3*w)} − {=a*b} = {x} cm²."],
          ["Outer width: {a} + 2 · {w} = {=a+2*w} cm; outer height: {b} + {w} + {=2*w} = {=b+3*w} cm.", "Outer area: {=a+2*w} · {=b+3*w} = {=(a+2*w)*(b+3*w)} cm².", "Mount = {=(a+2*w)*(b+3*w)} − {=a*b} = {x} cm²."],
          ["Außenbreite: {a} + 2 · {w} = {=a+2*w} cm; Außenhöhe: {b} + {w} + {=2*w} = {=b+3*w} cm.", "Außenfläche: {=a+2*w} · {=b+3*w} = {=(a+2*w)*(b+3*w)} cm².", "Passepartout = {=(a+2*w)*(b+3*w)} − {=a*b} = {x} cm²."]), { unit: "cm²" }),
    ],
  });
})();
