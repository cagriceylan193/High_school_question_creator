// MATEMATİK · 10. sınıf (Maarif MAT.10.3 bölmeden kalanı tahmin etme, EBOB ve EKOK; MAT.10.4 karesel fonksiyonlarla
// modelleme): takvim, saat, örüntü ve birler basamağında kalan, aynı anda tekrarlanan olaylarda EKOK, fiyat ve gelir
// gibi karesel modellerde en büyük değer ve kökler (şekilli). Kalıplar 10. sınıfta çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kalan-ekok-gelir.js kalanları günleri ve saatleri tek tek
// sayarak, EKOK'u olayları dakika dakika ilerletip ilk ortak anı bularak, karesel modelleri tarayarak bulur.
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
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  const GUN = (f) => [L(f, "Pzt", "Mon", "Mo"), L(f, "Sal", "Tue", "Di"), L(f, "Çar", "Wed", "Mi"), L(f, "Per", "Thu", "Do"), L(f, "Cum", "Fri", "Fr"), L(f, "Cmt", "Sat", "Sa"), L(f, "Paz", "Sun", "So")];
  const boncuk = (f, desen, o) => {
    const s = f.svg(310, 90), R = { K: "liq2", M: "liq", B: "ln" };
    for (let i = 0; i < 12; i++) s.add(f.circle(22 + i * 22, 40, 10, R[desen[i % desen.length]] || "liq"), f.text(22 + i * 22, 43, desen[i % desen.length], { size: 8 }));
    s.add(f.text(292, 44, "…", { size: 14 }));
    if (o && o.not) s.add(f.text(155, 80, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-10-kalan-takvim": [
      (v, f) => tablo(f, [["", ...GUN(f)], [L(f, "kurulum", "install", "Einbau"), ...GUN(f).map((g, i) => (i + 1 === v.d ? "●" : ""))]]),
      (v, f) => { const s = f.svg(310, 190), cx = 155, cy = 95, R = 72; s.add(f.circle(cx, cy, R, "ln")); for (let i = 0; i < 24; i += 3) { const t = ((90 - 15 * i) * Math.PI) / 180; s.add(f.text(cx + (R - 12) * Math.cos(t), cy - (R - 12) * Math.sin(t) + 4, String(i), { size: 10, cls: "mut" })); } const t = ((90 - 15 * v.h) * Math.PI) / 180; s.add(f.line(cx, cy, cx + 48 * Math.cos(t), cy - 48 * Math.sin(t), "plot"), f.dot(cx, cy, 3), f.text(155, 186, L(f, "24 saatlik kadran", "24-hour dial", "24-Stunden-Zifferblatt"), { size: 11, cls: "mut" })); return s; },
      (v, f) => boncuk(f, ["KMB", "KKMB", "KKMBB", "KKKMBB"][v.j - 1], { not: L(f, "desen tekrar ediyor", "the pattern repeats", "das Muster wiederholt sich") }),
      (v, f) => tablo(f, [["n", "1", "2", "3", "4", "…"], [L(f, "birler", "units", "Einer"), ...[1, 2, 3, 4].map((n) => String(Math.pow(v.t, n) % 10)), "…"]]),
      (v, f) => kutu(f, ["A = " + v.A + ",  B = " + v.B, "(A · B + " + v.c + ") ÷ " + v.m + " → ?"], {}),
    ],
    "mat-10-ekok-bulusma": [
      (v, f) => tablo(f, [[L(f, "hat", "line", "Linie"), "1", "2"], [L(f, "dakika", "minutes", "Minuten"), String(v.p), String(v.q)]]),
      (v, f) => tablo(f, [[L(f, "lamba", "lamp", "Lampe"), "A", "B", "C"], [L(f, "saniye", "seconds", "Sekunden"), String(v.p), String(v.q), String(v.r)]]),
      (v, f) => kutu(f, [L(f, v.p + " kişilik grup: 1 artar", "groups of " + v.p + ": 1 left", v.p + "er-Gruppen: 1 übrig"), L(f, v.q + " kişilik grup: 1 artar", "groups of " + v.q + ": 1 left", v.q + "er-Gruppen: 1 übrig")], {}),
      (v, f) => { const s = f.svg(310, 170); [[100, 85, v.p * 3, String(v.p)], [100 + v.p * 3 + v.q * 3 + 2, 85, v.q * 3, String(v.q)]].forEach(([x, y, r, t]) => s.add(f.circle(x, y, r, "liq"), f.circle(x, y, r, "thin"), f.text(x, y + 4, t, { size: 12, cls: "b" }))); return s; },
      (v, f) => tablo(f, [[L(f, "koşucu", "runner", "Läufer"), "A", "B"], [L(f, "tur (sn)", "lap (s)", "Runde (s)"), String(v.p), String(v.q)]]),
    ],
    "mat-10-parabol-gelir": [
      (v, f) => grafik(f, [[(x) => x * (v.a - v.b * x), 0, v.a / v.b]], { x: [-1, v.a / v.b + 1], y: [-5, (v.a * v.a) / (4 * v.b) + 20], not: L(f, "gelir – bilet fiyatı", "revenue – ticket price", "Erlös – Ticketpreis") }),
      (v, f) => grafik(f, [[(x) => x * (v.a - v.b * x), 0, v.a / v.b]], { x: [-1, v.a / v.b + 1], y: [-5, (v.a * v.a) / (4 * v.b) + 20], isaret: [[v.a / (2 * v.b), String(v.a / (2 * v.b))]] }),
      (v, f) => grafik(f, [[(x) => x * (v.S - x), 0, v.S]], { x: [-1, v.S + 1], y: [-3, (v.S * v.S) / 4 + 5], not: "y = x(" + v.S + " − x)" }),
      (v, f) => grafik(f, [[(x) => -((x - v.h) ** 2) + v.r * v.r, v.h - v.r - 1, v.h + v.r + 1]], { x: [Math.min(-0.5, v.h - v.r - 1.5), v.h + v.r + 1.5], y: [-3, v.r * v.r + 3], nokta: [[v.h, v.r * v.r, "(" + v.h + ", " + v.r * v.r + ")"]] }),
      (v, f) => grafik(f, [[(x) => x * (v.c - x), 0, v.c]], { x: [-1, v.c + 1], y: [-3, (v.c * v.c) / 4 + 5], yatay: [[v.V, String(v.V)]] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Takvim, saat ve örüntüde kalan ----------
  add({
    id: "mat-10-kalan-takvim", topic: "mat-sayilar", level: 2,
    ...K({ d: { min: 1, max: 7 }, N: { min: 30, max: 400 }, x: "(d - 1 + N) % 7 + 1", d1: "(d + N) % 7 + 1", d2: "(d - 2 + N) % 7 + 1", d3: "N % 7", d4: "d" }, ["d3 > 0", "x != d4"],
      T("Bir fidan sulama sistemi haftanın {d}. gününde kuruldu (Pazartesi = 1, …, Pazar = 7; şekil). Sistemin ilk bakımı kurulumdan {N} gün sonra yapılacak. Bakım haftanın kaçıncı gününe denk gelir?",
        "An irrigation system was installed on day {d} of the week (Monday = 1, …, Sunday = 7; figure). Its first service is {N} days after installation. On which day of the week does the service fall?",
        "Eine Bewässerungsanlage wurde am {d}. Wochentag installiert (Montag = 1, …, Sonntag = 7; Abbildung). Die erste Wartung ist {N} Tage danach. Auf welchen Wochentag fällt sie?"),
      S(["Hafta 7 günde bir tekrar eder; {N} sayısının 7 ile bölümünden kalan önemlidir.", "{N} = 7 · {=floor(N/7)} + {=N%7}.", "{d}. günden {=N%7} gün ileri: {x}. gün."],
        ["The week repeats every 7 days, so only the remainder of {N} divided by 7 matters.", "{N} = 7 · {=floor(N/7)} + {=N%7}.", "{=N%7} days after day {d}: day {x}."],
        ["Die Woche wiederholt sich alle 7 Tage; nur der Rest von {N} durch 7 zählt.", "{N} = 7 · {=floor(N/7)} + {=N%7}.", "{=N%7} Tage nach Tag {d}: Tag {x}."])),
    // Kurgular: haftanın günü, 24 saatlik kadranda saat, tekrarlayan boncuk deseni, kuvvetin birler basamağı, çarpımın kalanı
    scenarios: [
      {},
      K({ h: { min: 1, max: 23 }, N: { min: 30, max: 500 }, x: "(h + N) % 24", d1: "(x + 12) % 24", d2: "N % 24", d3: "x + 1", d4: "(x + 23) % 24" }, ["x > 0", "d1 > 0", "d2 > 0", "d4 > 0"],
        T("24 saatlik bir saat şu an {h}.00'ı gösteriyor (şekil). {N} saat sonra saat kaçı gösterir?",
          "A 24-hour clock now shows {h}:00 (figure). What hour will it show {N} hours later?",
          "Eine 24-Stunden-Uhr zeigt jetzt {h}:00 (Abbildung). Welche Stunde zeigt sie in {N} Stunden?"),
        S(["Saat 24 saatte bir aynı değere döner.", "{h} + {N} = {=h+N}; 24 ile bölümünden kalan {x}.", "Saat {x}.00."],
          ["The clock returns to the same reading every 24 hours.", "{h} + {N} = {=h+N}; the remainder on division by 24 is {x}.", "It shows {x}:00."],
          ["Die Uhr zeigt alle 24 Stunden wieder dasselbe.", "{h} + {N} = {=h+N}; Rest bei Division durch 24 ist {x}.", "Sie zeigt {x}:00."])),
      K({ j: { min: 1, max: 4 }, P: "pick(j, 3, 4, 5, 6)", k: "pick(j, 1, 2, 2, 3)", N: { min: 20, max: 99 }, x: "floor(N / P) * k + min(N % P, k)", d1: "floor(N / P) * k", d2: "x + 1", d3: "floor(N / P)", d4: "N - x" }, ["d1 != x", "d3 != x"],
        T("Bir kolyede boncuklar şekildeki desene göre dizilmiştir; desen hep aynı sırayla tekrar ediyor (K kırmızı, M mavi, B beyaz). Kolyenin ilk {N} boncuğundan kaç tanesi kırmızıdır?",
          "The beads on a necklace follow the pattern shown, repeating in the same order (K red, M blue, B white). How many of the first {N} beads are red?",
          "Die Perlen einer Kette folgen dem gezeigten Muster, das sich wiederholt (K rot, M blau, B weiß). Wie viele der ersten {N} Perlen sind rot?"),
        S(["Desen {P} boncukta bir tekrar eder ve her tekrarda {k} kırmızı vardır.", "{N} = {P} · {=floor(N/P)} + {=N%P}: {=floor(N/P)} tam tekrar ve {=N%P} boncuk.", "{=floor(N/P)} · {k} + {=min(N%P,k)} = {x} kırmızı."],
          ["The pattern repeats every {P} beads with {k} red in each repeat.", "{N} = {P} · {=floor(N/P)} + {=N%P}: {=floor(N/P)} full repeats and {=N%P} beads.", "{=floor(N/P)} · {k} + {=min(N%P,k)} = {x} red."],
          ["Das Muster wiederholt sich alle {P} Perlen mit je {k} roten.", "{N} = {P} · {=floor(N/P)} + {=N%P}: {=floor(N/P)} volle Wiederholungen und {=N%P} Perlen.", "{=floor(N/P)} · {k} + {=min(N%P,k)} = {x} rote."])),
      K({ j: { min: 1, max: 4 }, t: "pick(j, 2, 3, 7, 8)", n: { min: 20, max: 99 }, r: "if(n % 4 == 0, 4, n % 4)", c1: "t % 10", c2: "(t * t) % 10", c3: "(t * t * t) % 10", c4: "(t * t * t * t) % 10", x: "pick(r, c1, c2, c3, c4)", d1: "pick(if(r == 4, 1, r + 1), c1, c2, c3, c4)", d2: "pick(if(r >= 3, r - 2, r + 2), c1, c2, c3, c4)", d3: "pick(if(r == 1, 4, r - 1), c1, c2, c3, c4)", d4: "5" }, [],
        T("{t}ⁿ sayılarının birler basamakları şekildeki tabloda olduğu gibi 4'lü bir döngü izliyor. {t}^{n} sayısının birler basamağındaki rakam kaçtır?",
          "The units digits of {t}ⁿ follow a cycle of 4, as in the table. What is the units digit of {t}^{n}?",
          "Die Einerziffern von {t}ⁿ folgen wie in der Tabelle einem 4er-Zyklus. Welche Einerziffer hat {t}^{n}?"),
        S(["Birler basamağı döngüsü 4 adımda tekrar eder.", "{n} sayısının 4 ile bölümünden kalan {=n%4}; döngüdeki {r}. eleman alınır.", "Birler basamağı {x}."],
          ["The units-digit cycle repeats every 4 steps.", "The remainder of {n} divided by 4 is {=n%4}; take element {r} of the cycle.", "Units digit {x}."],
          ["Der Einer-Zyklus wiederholt sich alle 4 Schritte.", "Rest von {n} durch 4 ist {=n%4}; nimm Element {r} des Zyklus.", "Einerziffer {x}."])),
      K({ m: { min: 5, max: 9 }, q1: { min: 10, max: 60 }, r1: { min: 1, max: 8 }, q2: { min: 10, max: 60 }, r2: { min: 1, max: 8 }, c: { min: 1, max: 9 }, A: "m * q1 + r1", B: "m * q2 + r2", x: "(r1 * r2 + c) % m", d1: "(r1 + r2 + c) % m", d2: "r1 * r2 + c", d3: "(r1 * r2) % m", d4: "x + 1" }, ["r1 < m", "r2 < m", "x > 0", "d1 > 0", "d3 > 0", "d1 != x", "d3 != x", "d4 < m"],
        T("A = {A} ve B = {B} sayıları veriliyor. Çarpımı hesaplamadan, A · B + {c} sayısının {m} ile bölümünden kalanı bulunuz (şekil).",
          "Given A = {A} and B = {B}, find the remainder of A · B + {c} divided by {m} without computing the product (figure).",
          "Gegeben sind A = {A} und B = {B}. Bestimme ohne das Produkt auszurechnen den Rest von A · B + {c} bei Division durch {m} (Abbildung)."),
        S(["A'nın {m} ile bölümünden kalan {r1}, B'ninki {r2}.", "Çarpımın kalanı kalanların çarpımından bulunur: {r1} · {r2} + {c} = {=r1*r2+c}.", "{=r1*r2+c} sayısının {m} ile bölümünden kalan {x}."],
          ["A leaves remainder {r1} on division by {m}, B leaves {r2}.", "The product's remainder comes from the remainders: {r1} · {r2} + {c} = {=r1*r2+c}.", "{=r1*r2+c} leaves remainder {x} on division by {m}."],
          ["A lässt bei Division durch {m} den Rest {r1}, B den Rest {r2}.", "Der Rest des Produkts ergibt sich aus den Resten: {r1} · {r2} + {c} = {=r1*r2+c}.", "{=r1*r2+c} lässt bei Division durch {m} den Rest {x}."])),
    ],
  });

  // ---------- 2) EKOK ile buluşma ----------
  add({
    id: "mat-10-ekok-bulusma", topic: "mat-sayilar", level: 2,
    ...K({ p: { min: 4, max: 20 }, q: { min: 6, max: 30 }, x: "lcm(p, q)", d1: "p * q", d2: "gcd(p, q)", d3: "p + q", d4: "2 * x" }, ["p != q", "d1 != x", "d2 > 1", "x <= 120", "x != p", "x != q"],
      T("Bir durağa 1 numaralı otobüs {p} dakikada bir, 2 numaralı otobüs {q} dakikada bir uğruyor (şekil). İki otobüs saat 08.00'de durakta birlikte bulunduktan sonra en az kaç dakika sonra yeniden birlikte bulunur?",
        "Bus 1 stops at a stop every {p} minutes and bus 2 every {q} minutes (figure). After both are there at 08:00, after at least how many minutes are they there together again?",
        "Bus 1 hält alle {p} Minuten an einer Haltestelle, Bus 2 alle {q} Minuten (Abbildung). Nachdem beide um 08:00 dort waren, nach wie vielen Minuten mindestens sind sie wieder zusammen da?"),
      S(["Birlikte bulunma anları hem {p} hem de {q} sayısının katı olmalıdır.", "En küçük ortak kat EKOK({p}, {q}).", "{x} dakika."],
        ["The meeting times must be multiples of both {p} and {q}.", "The smallest common multiple is lcm({p}, {q}).", "{x} minutes."],
        ["Die Treffzeiten müssen Vielfache von {p} und {q} sein.", "Das kleinste gemeinsame Vielfache ist kgV({p}, {q}).", "{x} Minuten."]), { unit: "dk" }),
    // Kurgular: iki otobüs, üç lamba, gruplandırmada artan, dişli çarklar, pistteki iki koşucu
    scenarios: [
      {},
      K({ p: { min: 2, max: 12 }, q: { min: 2, max: 12 }, r: { min: 2, max: 12 }, x: "lcm(lcm(p, q), r)", d1: "p * q * r", d2: "lcm(p, q)", d3: "p + q + r", d4: "x / 2" }, ["p < q", "q < r", "d1 != x", "d2 != x", "x <= 180", "d4 % 1 == 0", "d4 != d2"],
        T("Bir sahnede A, B ve C ışıkları sırasıyla {p}, {q} ve {r} saniyede bir yanıp sönüyor (şekil). Üçü aynı anda yandıktan en az kaç saniye sonra yeniden aynı anda yanar?",
          "On a stage lights A, B and C flash every {p}, {q} and {r} seconds (figure). After all three flash together, after at least how many seconds do they flash together again?",
          "Auf einer Bühne blinken die Lichter A, B und C alle {p}, {q} und {r} Sekunden (Abbildung). Nachdem alle drei zusammen geblinkt haben, nach wie vielen Sekunden mindestens wieder?"),
        S(["Ortak an, üç sayının da katı olmalıdır.", "EKOK({p}, {q}) = {=lcm(p,q)}; EKOK({=lcm(p,q)}, {r}) = {x}.", "{x} saniye."],
          ["A common moment must be a multiple of all three.", "lcm({p}, {q}) = {=lcm(p,q)}; lcm({=lcm(p,q)}, {r}) = {x}.", "{x} seconds."],
          ["Ein gemeinsamer Zeitpunkt muss ein Vielfaches aller drei sein.", "kgV({p}, {q}) = {=lcm(p,q)}; kgV({=lcm(p,q)}, {r}) = {x}.", "{x} Sekunden."]), { unit: "sn" }),
      K({ p: { min: 3, max: 9 }, q: { min: 4, max: 12 }, L: "lcm(p, q)", k: { min: 1, max: 4 }, x: "k * L + 1", d1: "k * L", d2: "k * L + 2", d3: "p * q + 1", d4: "(k + 1) * L + 1" }, ["p != q", "L > 10", "x > 20", "x < 100", "d3 != x", "d3 != d4"],
        T("Bir okulun gezi kafilesindeki öğrenciler {p} kişilik gruplara ayrıldığında da {q} kişilik gruplara ayrıldığında da 1 öğrenci artıyor (şekil). Kafilede 20'den fazla, 100'den az öğrenci vardır ve öğrenci sayısı {=k*L} ile {=(k+1)*L} arasındadır. Kafilede kaç öğrenci vardır?",
          "Students in a school trip group are split into groups of {p} and also into groups of {q}; each time 1 student is left over (figure). There are more than 20 and fewer than 100 students, between {=k*L} and {=(k+1)*L}. How many students are there?",
          "Eine Ausflugsgruppe wird in {p}er- und auch in {q}er-Gruppen geteilt; jedes Mal bleibt 1 Person übrig (Abbildung). Es sind mehr als 20 und weniger als 100, zwischen {=k*L} und {=(k+1)*L}. Wie viele sind es?"),
        S(["Öğrenci sayısının 1 eksiği hem {p} hem de {q} sayısının katıdır, yani EKOK({p}, {q}) = {L} sayısının katıdır.", "Sayı {L} · n + 1 biçimindedir; verilen aralıkta n = {k}.", "{x} öğrenci."],
          ["One less than the number is a multiple of both {p} and {q}, so a multiple of lcm({p}, {q}) = {L}.", "The number is {L} · n + 1; in the given range n = {k}.", "{x} students."],
          ["Eins weniger ist ein Vielfaches von {p} und {q}, also von kgV({p}, {q}) = {L}.", "Die Zahl ist {L} · n + 1; im Bereich gilt n = {k}.", "{x} Personen."])),
      K({ p: { min: 6, max: 20 }, q: { min: 8, max: 30 }, x: "lcm(p, q) / p", d1: "lcm(p, q) / q", d2: "q", d3: "lcm(p, q)", d4: "x + 1" }, ["p < q", "d1 != x", "d2 != x", "x > 1", "gcd(p, q) > 1"],
        T("Birbirine geçmiş iki dişli çarkın birinde {p}, diğerinde {q} diş vardır (şekil). Başlangıçta yan yana duran iki işaretli diş, küçük çark en az kaç tam tur döndükten sonra yeniden yan yana gelir?",
          "Two meshing gears have {p} and {q} teeth (figure). Two marked teeth start side by side. After at least how many full turns of the small gear are they side by side again?",
          "Zwei ineinandergreifende Zahnräder haben {p} und {q} Zähne (Abbildung). Zwei markierte Zähne stehen anfangs nebeneinander. Nach wie vielen vollen Umdrehungen des kleinen Rades stehen sie wieder nebeneinander?"),
        S(["Geçen diş sayısı hem {p} hem de {q} sayısının katı olmalıdır.", "En az EKOK({p}, {q}) = {=lcm(p,q)} diş geçer.", "Küçük çark {=lcm(p,q)} / {p} = {x} tur döner."],
          ["The number of teeth passing must be a multiple of both {p} and {q}.", "At least lcm({p}, {q}) = {=lcm(p,q)} teeth pass.", "The small gear turns {=lcm(p,q)} / {p} = {x} times."],
          ["Die Zahl der vorbeilaufenden Zähne muss Vielfaches von {p} und {q} sein.", "Mindestens kgV({p}, {q}) = {=lcm(p,q)} Zähne.", "Das kleine Rad dreht sich {=lcm(p,q)} / {p} = {x}-mal."])),
      K({ p: { min: 40, max: 90 }, q: { min: 50, max: 120 }, x: "lcm(p, q) / p", d1: "lcm(p, q) / q", d2: "x + 1", d3: "x - 1", d4: "2 * x" }, ["p < q", "p % 5 == 0", "q % 5 == 0", "lcm(p, q) <= 1200", "d1 != x", "d3 > 0", "d3 != d1"],
        T("Bir pistte iki koşucu aynı anda aynı noktadan başlıyor; A bir turu {p} saniyede, B {q} saniyede tamamlıyor (şekil). İkisi başlangıç noktasında ilk kez yeniden buluştuğunda A kaç tur atmış olur?",
          "Two runners start together from the same point on a track; A laps in {p} seconds and B in {q} seconds (figure). When they first meet again at the start, how many laps has A run?",
          "Zwei Läufer starten zugleich am selben Punkt; A läuft eine Runde in {p} Sekunden, B in {q} Sekunden (Abbildung). Wenn sie sich erstmals wieder am Start treffen, wie viele Runden hat A gelaufen?"),
        S(["Başlangıçta buluşma anı hem {p} hem de {q} sayısının katıdır.", "EKOK({p}, {q}) = {=lcm(p,q)} saniye.", "A'nın turu {=lcm(p,q)} / {p} = {x}."],
          ["A meeting at the start is a multiple of both {p} and {q}.", "lcm({p}, {q}) = {=lcm(p,q)} seconds.", "A's laps {=lcm(p,q)} / {p} = {x}."],
          ["Ein Treffen am Start ist ein Vielfaches von {p} und {q}.", "kgV({p}, {q}) = {=lcm(p,q)} Sekunden.", "Runden von A: {=lcm(p,q)} / {p} = {x}."])),
    ],
  });

  // ---------- 3) Karesel gelir modelleri ----------
  add({
    id: "mat-10-parabol-gelir", topic: "mat-fonksiyon", level: 2,
    ...K({ b: { min: 1, max: 5 }, h: { min: 5, max: 30 }, a: "2 * b * h", x: "h", d1: "a", d2: "2 * h", d3: "h + 5", d4: "h - 5" }, ["d4 > 0", "d1 != d2"],
      T("Bir tiyatroda bilet fiyatı x TL olduğunda satılan bilet sayısı ({a} − {b}x) oluyor; gelir G(x) = x({a} − {b}x) ile veriliyor (şekil). Geliri en büyük yapan bilet fiyatı kaç TL'dir?",
        "At a theatre, when the ticket price is x TL, ({a} − {b}x) tickets are sold; revenue is R(x) = x({a} − {b}x) (figure). Which price maximises revenue, in TL?",
        "Bei einem Ticketpreis von x TL werden in einem Theater ({a} − {b}x) Tickets verkauft; der Erlös ist E(x) = x({a} − {b}x) (Abbildung). Welcher Preis maximiert den Erlös, in TL?"),
      S(["G(x) aşağı açılan bir paraboldür; kökleri 0 ve {a}/{b} = {=a/b}.", "Tepe noktası köklerin ortasındadır.", "x = {=a/b} / 2 = {x} TL."],
        ["R(x) is a downward parabola with roots 0 and {a}/{b} = {=a/b}.", "The vertex lies midway between the roots.", "x = {=a/b} / 2 = {x} TL."],
        ["E(x) ist eine nach unten offene Parabel mit Nullstellen 0 und {a}/{b} = {=a/b}.", "Der Scheitel liegt in der Mitte.", "x = {=a/b} / 2 = {x} TL."]), { unit: "TL" }),
    // Kurgular: geliri en büyük yapan fiyat, en büyük gelir, toplamı sabit iki sayının en büyük çarpımı, kâr fonksiyonunun kökü, gelirin belli değere eşit olduğu adet
    scenarios: [
      {},
      K({ b: { min: 1, max: 4 }, h: { min: 5, max: 20 }, a: "2 * b * h", x: "b * h * h", d1: "a * h", d2: "b * h * h + b", d3: "h * h", d4: "x + h" }, ["d3 != x"],
        T("Bir müzede giriş ücreti x TL iken günlük ziyaretçi sayısı ({a} − {b}x) kişidir. Günlük gelir G(x) = x({a} − {b}x) TL'dir ve en büyük değerini x = {h} TL'de alır (şekil). En büyük günlük gelir kaç TL'dir?",
          "A museum gets ({a} − {b}x) visitors a day when the entry fee is x TL. Daily revenue R(x) = x({a} − {b}x) TL peaks at x = {h} TL (figure). What is the greatest daily revenue in TL?",
          "Ein Museum hat bei x TL Eintritt ({a} − {b}x) Besucher am Tag. Der Tageserlös E(x) = x({a} − {b}x) TL ist bei x = {h} TL am größten (Abbildung). Wie groß ist der größte Tageserlös in TL?"),
        S(["G({h}) = {h} · ({a} − {b} · {h}).", "{a} − {=b*h} = {=a-b*h} ziyaretçi.", "{h} · {=a-b*h} = {x} TL."],
          ["R({h}) = {h} · ({a} − {b} · {h}).", "{a} − {=b*h} = {=a-b*h} visitors.", "{h} · {=a-b*h} = {x} TL."],
          ["E({h}) = {h} · ({a} − {b} · {h}).", "{a} − {=b*h} = {=a-b*h} Besucher.", "{h} · {=a-b*h} = {x} TL."]), { unit: "TL" }),
      K({ h: { min: 4, max: 25 }, S: "2 * h", x: "h * h", d1: "S * S", d2: "S * S / 2", d3: "(h - 1) * (h + 1)", d4: "2 * h" }, ["d4 != x"],
        T("Toplamları {S} olan iki pozitif gerçek sayının çarpımı y = x({S} − x) ile veriliyor (şekil). Bu çarpımın alabileceği en büyük değer kaçtır?",
          "The product of two positive reals with sum {S} is y = x({S} − x) (figure). What is the largest value of the product?",
          "Das Produkt zweier positiver Zahlen mit Summe {S} ist y = x({S} − x) (Abbildung). Was ist der größte Wert des Produkts?"),
        S(["Parabolün kökleri 0 ve {S}; tepe x = {h}.", "y({h}) = {h} · ({S} − {h}) = {h} · {h}.", "En büyük değer {x}."],
          ["The roots are 0 and {S}; the vertex is at x = {h}.", "y({h}) = {h} · ({S} − {h}) = {h} · {h}.", "Largest value {x}."],
          ["Nullstellen 0 und {S}; Scheitel bei x = {h}.", "y({h}) = {h} · ({S} − {h}) = {h} · {h}.", "Größter Wert {x}."])),
      K({ h: { min: 3, max: 12 }, r: { min: 1, max: 6 }, x: "h + r", d1: "h - r", d2: "h", d3: "r * r", d4: "x + 1" }, ["d1 > 0", "d3 != x", "d3 != d1", "d3 != d2", "d3 != d4"],
        T("Bir atölyenin haftalık kârı, üretilen ürün sayısı x (yüz adet) olmak üzere K(x) = −(x − {h})² + {=r*r} bin TL'dir (şekil). Üretim artırıldığında kâr hangi x değerinde yeniden sıfıra iner?",
          "A workshop's weekly profit is P(x) = −(x − {h})² + {=r*r} thousand TL, where x is output in hundreds (figure). As output rises, at which x does profit drop back to zero?",
          "Der Wochengewinn einer Werkstatt ist G(x) = −(x − {h})² + {=r*r} Tausend TL, x ist die Produktion in Hundert (Abbildung). Bei welchem x fällt der Gewinn bei steigender Produktion wieder auf null?"),
        S(["K(x) = 0 ⇒ (x − {h})² = {=r*r}.", "x − {h} = {r} ya da x − {h} = −{r}.", "Büyük kök x = {x}."],
          ["P(x) = 0 ⇒ (x − {h})² = {=r*r}.", "x − {h} = {r} or x − {h} = −{r}.", "Larger root x = {x}."],
          ["G(x) = 0 ⇒ (x − {h})² = {=r*r}.", "x − {h} = {r} oder x − {h} = −{r}.", "Größere Nullstelle x = {x}."])),
      K({ r1: { min: 2, max: 10 }, w: { min: 2, max: 10 }, r2: "r1 + w", c: "r1 + r2", V: "r1 * r2", x: "r1", d1: "r2", d2: "c / 2", d3: "x + 1", d4: "w" }, ["c % 2 == 0", "d2 != x", "d4 != x", "d4 != d1", "d4 != d3"],
        T("Bir tezgâhta n ürün satıldığında gelir G(n) = n({c} − n) TL oluyor (şekil). Gelirin {V} TL olduğu iki satış adedinden küçük olanı kaçtır?",
          "At a stall, selling n items gives revenue R(n) = n({c} − n) TL (figure). Of the two sale counts that give revenue {V} TL, what is the smaller?",
          "An einem Stand bringt der Verkauf von n Stück den Erlös E(n) = n({c} − n) TL (Abbildung). Von den zwei Stückzahlen mit Erlös {V} TL, welche ist die kleinere?"),
        S(["n({c} − n) = {V} ⇒ n² − {c}n + {V} = 0.", "Çarpanlara ayırma: (n − {r1})(n − {r2}) = 0.", "Küçük olan n = {x}."],
          ["n({c} − n) = {V} ⇒ n² − {c}n + {V} = 0.", "Factor: (n − {r1})(n − {r2}) = 0.", "The smaller is n = {x}."],
          ["n({c} − n) = {V} ⇒ n² − {c}n + {V} = 0.", "Faktorisieren: (n − {r1})(n − {r2}) = 0.", "Die kleinere ist n = {x}."])),
    ],
  });
})();
