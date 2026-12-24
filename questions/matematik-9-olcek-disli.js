// MATEMATİK · 9. sınıf (Maarif MAT.9 Oran-orantı ve Sayılar): harita ölçeği ile uzunluk, alan ve süre; dişliler ve
// yanıp sönen ışıklarla EKOK (şekilli) (#269). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her
// kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-olcek-disli.js ölçeği santimetreden kilometreye çevirerek ve
// dişlileri / ışıkları zaman adım adım ilerletip ilk buluşmayı arayarak hesaplar.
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
  // harita: iki şehir arası kesikli yol, ölçek çubuğu; o.yol: yol yazısı; o.kare: park karesi yazısı; o.baslik
  const harita = (f, k, o = {}) => {
    const s = f.svg(300, 190);
    s.add(f.rect(14, 10, 272, 140, "obj", 6));
    if (o.baslik) s.add(f.text(24, 26, o.baslik, { size: 11, cls: "mut", a: "start" }));
    if (o.kare) s.add(f.rect(118, 50, 64, 64, "liq"), f.rect(118, 50, 64, 64, "ln"), f.text(150, 128, o.kare, { size: 12, halo: true }));
    else {
      const A = [60, 110], B = [240, 52];
      s.add(f.line(A[0], A[1], B[0], B[1], "dash"), f.circle(A[0], A[1], 6, "liq2"), f.circle(A[0], A[1], 6, "ln"), f.circle(B[0], B[1], 6, "liq2"), f.circle(B[0], B[1], 6, "ln"));
      s.add(f.text(A[0] - 2, A[1] + 18, "A", { size: 13, cls: "b" }), f.text(B[0] + 2, B[1] - 16, "B", { size: 13, cls: "b" }));
      if (o.yol) s.add(f.text(150, 70, o.yol, { size: 12, halo: true }));
    }
    s.add(f.line(30, 172, 90, 172, "ln thick"), f.line(30, 166, 30, 178), f.line(90, 166, 90, 178), f.text(60, 162, "1 cm", { size: 11, cls: "mut" }), f.text(98, 172, "= " + k + " km", { size: 12, a: "start" }));
    return s;
  };
  // iki dişli: diş sayıları a ve b, işaretli dişler değme noktasında
  const disliler = (f, a, b, o = {}) => {
    const s = f.svg(300, o.not ? 222 : 200), RA = 70, RB = (70 * b) / a, cy = 96, xA = 24 + RA, xB = xA + RA + RB + 8;
    const disli = (cx, R, n, cls, isaretAci) => {
      s.add(f.circle(cx, cy, R, cls), f.circle(cx, cy, R, "ln"), f.dot(cx, cy, 3));
      for (let i = 0; i < n; i++) { const t = isaretAci + (2 * Math.PI * i) / n, c = Math.cos(t), sn = Math.sin(t); s.add(f.line(cx + R * c, cy - R * sn, cx + (R + 7) * c, cy - (R + 7) * sn, i === 0 ? "acc" : "ln")); }
    };
    disli(xA, RA, a, "liq", 0);
    disli(xB, RB, b, "liq2", Math.PI);
    s.add(f.text(xA, cy + RA + 22, a + f.et(" diş", " teeth", " Zähne"), { size: 12 }), f.text(xB, cy + RB + 22, b + f.et(" diş", " teeth", " Zähne"), { size: 12 }));
    if (o.not) s.add(f.text(150, 214, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  // zaman çizelgesi: her satır bir periyot; L anı vurgulanır
  const zaman = (f, satir, L, o = {}) => {
    const s = f.svg(310, 50 + satir.length * 34), x0 = 92, x1 = 296, X = (t) => x0 + (t / (L * 1.25)) * (x1 - x0);
    satir.forEach(([p, ad], i) => {
      const y = 26 + i * 34;
      s.add(f.text(x0 - 10, y, ad, { size: 12, cls: "b", a: "end" }), f.line(x0, y, x1, y, "thin"));
      for (let t = 0; t <= L * 1.25 + 1e-9; t += p) s.add(f.circle(X(t), y, 4, ["liq", "liq2", "liq3"][i % 3]), f.circle(X(t), y, 4, "ln"));
    });
    const yb = 26 + satir.length * 34 - 14;
    s.add(f.line(X(L), 12, X(L), yb, "dash"), f.text(X(L), yb + 12, "?", { size: 13, cls: "b" }), f.text(X(0), yb + 12, "0", { size: 11, cls: "mut" }));
    if (o.not) s.add(f.text(155, yb + 28, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-harita-olcek": [
      (v, f) => harita(f, v.k, { yol: v.d + " cm" }),
      (v, f) => harita(f, v.k, { yol: "? cm", baslik: f.et("gerçek uzaklık ", "real distance ", "wirkliche Entfernung ") + v.R + " km" }),
      (v, f) => harita(f, v.k, { kare: v.s + " cm" }),
      (v, f) => harita(f, 10 * v.t, { yol: v.d + " cm", baslik: f.et("1. harita", "map 1", "Karte 1") }),
      (v, f) => harita(f, v.k, { yol: v.d + " cm", baslik: f.et("hız ", "speed ", "Tempo ") + v.v + " km/sa" }),
    ],
    "mat-9-ekok-periyot": [
      (v, f) => disliler(f, v.g * v.p, v.g * v.q),
      (v, f) => disliler(f, v.g * v.p, v.g * v.q, { not: f.et("Büyük dişli kaç tur döner?", "how many turns does the big gear make?", "Wie oft dreht sich das große Rad?") }),
      (v, f) => zaman(f, [[v.g * v.p, f.et("1. ışık", "light 1", "Licht 1")], [v.g * v.q, f.et("2. ışık", "light 2", "Licht 2")]], v.g * v.p * v.q),
      (v, f) => zaman(f, [[v.g * v.p, f.et("1. ışık", "light 1", "Licht 1")], [v.g * v.q, f.et("2. ışık", "light 2", "Licht 2")]], v.g * v.p * v.q, { not: f.et("süre: ", "time: ", "Zeit: ") + v.n * v.g * v.p * v.q + " sn" }),
      (v, f) => zaman(f, [[v.a, f.et("1. otobüs", "bus 1", "Bus 1")], [v.b, f.et("2. otobüs", "bus 2", "Bus 2")], [v.c, f.et("3. otobüs", "bus 3", "Bus 3")]], v.L),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Harita ölçeği ----------
  const OL = { d: { min: 2, max: 9 }, k: { values: [5, 10, 20, 25, 50] } };
  add({
    id: "mat-9-harita-olcek", topic: "mat-problemler", level: 2,
    ...K({ ...OL, x: "d * k", d1: "d + k", d2: "10 * d * k", d3: "(d + 1) * k", d4: "(d - 1) * k" }, [],
      T("Şekildeki haritada 1 cm, gerçekte {k} km uzunluğu gösterir. Haritada A ile B şehirleri arası {d} cm olduğuna göre gerçek uzaklık kaç km'dir?",
        "On this map 1 cm stands for {k} km. Towns A and B are {d} cm apart on the map. What is the real distance in km?",
        "Auf dieser Karte entspricht 1 cm in Wirklichkeit {k} km. Die Orte A und B sind auf der Karte {d} cm entfernt. Wie groß ist die wirkliche Entfernung in km?"),
      S(["Her 1 cm, {k} km'ye karşılık gelir.", "{d} cm → {d} · {k} km.", "Gerçek uzaklık = {x} km."],
        ["Each 1 cm matches {k} km.", "{d} cm → {d} · {k} km.", "Real distance = {x} km."],
        ["Jeder 1 cm entspricht {k} km.", "{d} cm → {d} · {k} km.", "Wirkliche Entfernung = {x} km."]), { unit: "km" }),
    // Kurgular: haritadan gerçek uzaklık, gerçek uzaklıktan harita, alan ölçeği, iki harita, süre
    scenarios: [
      {},
      K({ ...OL, R: "d * k", x: "d", d1: "R * k", d2: "d + 1", d3: "2 * d", d4: "d - 1" }, ["d3 != x"],
        T("1 cm'nin gerçekte {k} km olduğu şekildeki haritada, gerçek uzaklığı {R} km olan A ve B şehirleri arası kaç cm olarak çizilmelidir?",
          "On a map where 1 cm stands for {k} km, towns A and B are really {R} km apart. How many cm apart should they be drawn?",
          "Auf einer Karte, auf der 1 cm für {k} km steht, sind A und B in Wirklichkeit {R} km entfernt. Wie viele cm liegen sie auf der Karte auseinander?"),
        S(["Haritadaki uzunluk = gerçek uzunluk ÷ (1 cm'nin gösterdiği uzunluk).", "{R} ÷ {k}.", "= {x} cm."],
          ["Map length = real length ÷ (length per 1 cm).", "{R} ÷ {k}.", "= {x} cm."],
          ["Kartenlänge = wirkliche Länge ÷ (Länge pro 1 cm).", "{R} ÷ {k}.", "= {x} cm."]), { unit: "cm" }),
      K({ s: { min: 1, max: 4 }, k: { values: [1, 2, 3, 5] }, x: "s * s * k * k", d1: "s * s * k", d2: "s * k", d3: "4 * s * k", d4: "2 * s * s * k * k" }, ["d3 != x"],
        T("1 cm'nin gerçekte {k} km olduğu şekildeki haritada kare biçimli bir milli parkın kenarı {s} cm olarak çizilmiştir. Parkın gerçek alanı kaç km²'dir?",
          "On a map where 1 cm stands for {k} km, a square national park is drawn with side {s} cm. What is its real area in km²?",
          "Auf einer Karte, auf der 1 cm für {k} km steht, ist ein quadratischer Nationalpark mit der Seite {s} cm gezeichnet. Wie groß ist seine wirkliche Fläche in km²?"),
        S(["Gerçek kenar: {s} · {k} = {=s*k} km.", "Alan, kenarın karesidir; ölçeğin karesiyle büyür.", "{=s*k} · {=s*k} = {x} km²."],
          ["Real side: {s} · {k} = {=s*k} km.", "Area is the square of the side, so it grows with the square of the scale.", "{=s*k} · {=s*k} = {x} km²."],
          ["Wirkliche Seite: {s} · {k} = {=s*k} km.", "Die Fläche ist das Quadrat der Seite und wächst mit dem Quadrat des Maßstabs.", "{=s*k} · {=s*k} = {x} km²."]), { unit: "km²" }),
      K({ d: { min: 2, max: 9 }, t: { min: 1, max: 5 }, kB: { values: [2, 5] }, x: "d * 10 * t / kB", d1: "d * kB / (10 * t)", d2: "d * 10 * t", d3: "d * kB", d4: "x + d" }, [],
        T("Şekildeki 1. haritada 1 cm, {=10*t} km'yi gösterir ve bir yol {d} cm uzunluğundadır. 1 cm'nin {kB} km'yi gösterdiği 2. haritada aynı yol kaç cm olur?",
          "On map 1, 1 cm stands for {=10*t} km and a road is {d} cm long. On map 2, where 1 cm stands for {kB} km, how many cm long is the same road?",
          "Auf Karte 1 steht 1 cm für {=10*t} km, und eine Straße ist {d} cm lang. Wie viele cm lang ist dieselbe Straße auf Karte 2, auf der 1 cm für {kB} km steht?"),
        S(["Gerçek uzunluk: {d} · {=10*t} = {=d*10*t} km.", "2. haritada her cm {kB} km'dir.", "{=d*10*t} ÷ {kB} = {x} cm."],
          ["Real length: {d} · {=10*t} = {=d*10*t} km.", "On map 2 each cm is {kB} km.", "{=d*10*t} ÷ {kB} = {x} cm."],
          ["Wirkliche Länge: {d} · {=10*t} = {=d*10*t} km.", "Auf Karte 2 ist jeder cm {kB} km.", "{=d*10*t} ÷ {kB} = {x} cm."]), { unit: "cm" }),
      K({ ...OL, v: { values: [40, 50, 60, 80, 100] }, x: "d * k / v", d1: "d * k", d2: "d * k / v + 1", d3: "v / k", d4: "2 * d * k / v" }, ["(d * k) % v == 0"],
        T("1 cm'nin gerçekte {k} km olduğu şekildeki haritada A ile B arası {d} cm'dir. Saatte {v} km hızla giden bir araç A'dan B'ye kaç saatte gider?",
          "On a map where 1 cm stands for {k} km, A and B are {d} cm apart. How many hours does a car at {v} km/h need from A to B?",
          "Auf einer Karte, auf der 1 cm für {k} km steht, sind A und B {d} cm entfernt. Wie viele Stunden braucht ein Auto mit {v} km/h von A nach B?"),
        S(["Gerçek uzaklık {d} · {k} = {=d*k} km.", "Süre = yol ÷ hız.", "{=d*k} ÷ {v} = {x} saat."],
          ["Real distance {d} · {k} = {=d*k} km.", "Time = distance ÷ speed.", "{=d*k} ÷ {v} = {x} hours."],
          ["Wirkliche Entfernung {d} · {k} = {=d*k} km.", "Zeit = Weg ÷ Geschwindigkeit.", "{=d*k} ÷ {v} = {x} Stunden."])),
    ],
  });

  // ---------- 2) EKOK ile periyotlar ----------
  const EK = { g: { min: 2, max: 6 }, p: { min: 3, max: 6 }, q: { min: 2, max: 5 } };
  add({
    id: "mat-9-ekok-periyot", topic: "mat-sayilar", level: 2,
    ...K({ ...EK, x: "p", d1: "q", d2: "g * p * q", d3: "p * q", d4: "p + q" }, ["p > q", "gcd(p, q) == 1"],
      T("Şekilde {=g*p} dişli ve {=g*q} dişli iki çark birbirine geçmiştir; birbirine değen dişler işaretlenmiştir. İşaretli dişlerin ilk kez yeniden karşılaşması için küçük çark en az kaç tur dönmelidir?",
        "A gear with {=g*p} teeth meshes with one with {=g*q} teeth; the touching teeth are marked. At least how many turns must the small gear make before the marked teeth meet again?",
        "Ein Zahnrad mit {=g*p} Zähnen greift in eines mit {=g*q} Zähnen; die sich berührenden Zähne sind markiert. Wie viele Umdrehungen muss das kleine Rad mindestens machen, bis sich die markierten Zähne wieder treffen?"),
      S(["İki çark da aynı sayıda diş ilerler; işaretli dişlerin buluşması için bu sayı {=g*p} ve {=g*q} sayılarının ortak katı olmalıdır.", "En küçük ortak kat: EKOK({=g*p}, {=g*q}) = {=g*p*q} diş.", "Küçük çark {=g*p*q} ÷ {=g*q} = {x} tur döner."],
        ["Both gears advance by the same number of teeth; for the marks to meet, that number must be a common multiple of {=g*p} and {=g*q}.", "Least common multiple: lcm({=g*p}, {=g*q}) = {=g*p*q} teeth.", "The small gear turns {=g*p*q} ÷ {=g*q} = {x} times."],
        ["Beide Räder rücken um gleich viele Zähne vor; damit sich die Markierungen treffen, muss die Zahl gemeinsames Vielfaches von {=g*p} und {=g*q} sein.", "Kleinstes gemeinsames Vielfaches: kgV({=g*p}, {=g*q}) = {=g*p*q} Zähne.", "Das kleine Rad dreht sich {=g*p*q} ÷ {=g*q} = {x}-mal."])),
    // Kurgular: küçük çarkın turu, büyük çarkın turu, iki ışığın buluşması, süre içinde birlikte yanma sayısı, üç otobüs
    scenarios: [
      {},
      K({ ...EK, x: "q", d1: "p", d2: "g * q", d3: "p * q", d4: "q + 1" }, ["p > q", "gcd(p, q) == 1"],
        T("{=g*p} dişli büyük çark ile {=g*q} dişli küçük çark birbirine geçmiştir ve değen dişler işaretlenmiştir. İşaretli dişler ilk kez yeniden karşılaştığında büyük çark kaç tur dönmüş olur?",
          "A big gear with {=g*p} teeth meshes with a small one with {=g*q} teeth and the touching teeth are marked. How many turns has the big gear made when the marks first meet again?",
          "Ein großes Rad mit {=g*p} Zähnen greift in ein kleines mit {=g*q} Zähnen, die sich berührenden Zähne sind markiert. Wie viele Umdrehungen hat das große Rad gemacht, wenn sich die Markierungen zum ersten Mal wieder treffen?"),
        S(["Buluşma için ilerleyen diş sayısı EKOK({=g*p}, {=g*q}) = {=g*p*q} olmalıdır.", "Büyük çarkın bir turu {=g*p} diştir.", "{=g*p*q} ÷ {=g*p} = {x} tur."],
          ["The marks meet after lcm({=g*p}, {=g*q}) = {=g*p*q} teeth have passed.", "One turn of the big gear is {=g*p} teeth.", "{=g*p*q} ÷ {=g*p} = {x} turns."],
          ["Die Markierungen treffen sich nach kgV({=g*p}, {=g*q}) = {=g*p*q} Zähnen.", "Eine Umdrehung des großen Rades sind {=g*p} Zähne.", "{=g*p*q} ÷ {=g*p} = {x} Umdrehungen."])),
      K({ ...EK, x: "g * p * q", d1: "g * p * g * q", d2: "g", d3: "g * (p + q)", d4: "p * q" }, ["p > q", "gcd(p, q) == 1"],
        T("Şekildeki iki ışıktan biri {=g*p} saniyede bir, diğeri {=g*q} saniyede bir yanıp sönüyor. İkisi birlikte yandıktan en az kaç saniye sonra yine birlikte yanar?",
          "One light flashes every {=g*p} seconds and the other every {=g*q} seconds. After flashing together, at least how many seconds pass before they flash together again?",
          "Ein Licht blinkt alle {=g*p} Sekunden, das andere alle {=g*q} Sekunden. Nach gemeinsamem Aufleuchten: Nach wie vielen Sekunden leuchten sie frühestens wieder gemeinsam?"),
        S(["Birlikte yanma anları iki periyodun ortak katlarıdır.", "EKOK({=g*p}, {=g*q}) = {g} · {p} · {q}.", "= {x} saniye."],
          ["They flash together at common multiples of both periods.", "lcm({=g*p}, {=g*q}) = {g} · {p} · {q}.", "= {x} seconds."],
          ["Gemeinsames Aufleuchten geschieht bei gemeinsamen Vielfachen beider Perioden.", "kgV({=g*p}, {=g*q}) = {g} · {p} · {q}.", "= {x} Sekunden."]), { unit: "sn" }),
      K({ ...EK, n: { min: 2, max: 6 }, x: "n + 1", d1: "n", d2: "n + 2", d3: "2 * n", d4: "n * q + 1" }, ["p > q", "gcd(p, q) == 1"],
        T("Biri {=g*p}, diğeri {=g*q} saniyede bir yanıp sönen iki ışık 0. saniyede birlikte yanıyor. 0 ile {=n*g*p*q}. saniyeler arasında (ikisi de dahil) ışıklar kaç kez birlikte yanar?",
          "Two lights flash every {=g*p} and every {=g*q} seconds and flash together at second 0. How many times do they flash together from second 0 to second {=n*g*p*q}, both included?",
          "Zwei Lichter blinken alle {=g*p} bzw. {=g*q} Sekunden und leuchten bei Sekunde 0 gemeinsam. Wie oft leuchten sie von Sekunde 0 bis Sekunde {=n*g*p*q} (beide eingeschlossen) gemeinsam?"),
        S(["Birlikte yanma anları EKOK({=g*p}, {=g*q}) = {=g*p*q} saniyenin katlarıdır: 0, {=g*p*q}, {=2*g*p*q}, …", "{=n*g*p*q} ÷ {=g*p*q} = {n}, yani 0'dan sonra {n} kez daha.", "Toplam {n} + 1 = {x} kez."],
          ["They flash together at multiples of lcm({=g*p}, {=g*q}) = {=g*p*q} s: 0, {=g*p*q}, {=2*g*p*q}, …", "{=n*g*p*q} ÷ {=g*p*q} = {n}, so {n} more times after 0.", "Total {n} + 1 = {x} times."],
          ["Gemeinsam bei Vielfachen von kgV({=g*p}, {=g*q}) = {=g*p*q} s: 0, {=g*p*q}, {=2*g*p*q}, …", "{=n*g*p*q} ÷ {=g*p*q} = {n}, also {n}-mal nach 0.", "Insgesamt {n} + 1 = {x}-mal."])),
      K({ a: { values: [4, 6, 8, 9, 10, 12] }, b: { values: [6, 8, 10, 12, 15] }, c: { values: [10, 12, 15, 18, 20] }, L: "lcm(lcm(a, b), c)", x: "L", d1: "a * b * c", d2: "lcm(a, b)", d3: "L / 2", d4: "a + b + c" }, ["a < b", "b < c", "L <= 120"],
        T("Bir duraktan üç otobüs hattı sırasıyla {a}, {b} ve {c} dakikada bir kalkıyor. Üçü 08.00'de birlikte kalktıktan sonra en az kaç dakika geçince yine birlikte kalkarlar?",
          "Three bus lines leave a stop every {a}, {b} and {c} minutes. They all leave together at 08:00. At least how many minutes later do they next leave together?",
          "Drei Buslinien fahren alle {a}, {b} bzw. {c} Minuten von einer Haltestelle ab. Um 08:00 fahren alle gemeinsam. Nach wie vielen Minuten frühestens fahren sie wieder gemeinsam?"),
        S(["Birlikte kalkış anları üç periyodun ortak katlarıdır.", "EKOK({a}, {b}) = {=lcm(a,b)}; EKOK({=lcm(a,b)}, {c}) = {L}.", "En az {x} dakika."],
          ["They leave together at common multiples of all three periods.", "lcm({a}, {b}) = {=lcm(a,b)}; lcm({=lcm(a,b)}, {c}) = {L}.", "At least {x} minutes."],
          ["Gemeinsame Abfahrten sind gemeinsame Vielfache aller drei Takte.", "kgV({a}, {b}) = {=lcm(a,b)}; kgV({=lcm(a,b)}, {c}) = {L}.", "Frühestens nach {x} Minuten."]), { unit: "dk" }),
    ],
  });
})();
