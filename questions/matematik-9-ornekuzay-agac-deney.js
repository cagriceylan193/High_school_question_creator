// MATEMATİK · 9. sınıf (Maarif MAT.9.7 veriden olasılığa: örnek uzay, liste, tablo ve ağaç; en çok üç aşamalı
// deneyler; deneysel ve teorik olasılığın karşılaştırılması; koşullu olasılık yoktur): seçim ve kart çekmede
// listeyle örnek uzay; para, çark ve torbayla üç aşamalı deneyler; deney sonuçlarını teorik olasılıkla karşılaştırma (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-ornekuzay-agac-deney.js örnek uzayı listeler ya da ağacın
// bütün dallarını tek tek kurup istenen sonuçları sayar; beklenen sayıları ve farkları kesirle tam hesaplar.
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
  const cark = (f, s, cx, cy, r, etiket, renk) => {
    const n = etiket.length;
    etiket.forEach((e, i) => { const a0 = (2 * Math.PI * i) / n - Math.PI / 2, a1 = (2 * Math.PI * (i + 1)) / n - Math.PI / 2, p = [[cx, cy]]; for (let k = 0; k <= 12; k++) { const a = a0 + ((a1 - a0) * k) / 12; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } s.add(f.poly(p, renk && renk[i] ? renk[i] : (i % 2 ? "liq" : "liq2")), f.poly(p, "thin")); const am = (a0 + a1) / 2; s.add(f.text(cx + 0.62 * r * Math.cos(am), cy + 0.62 * r * Math.sin(am) + 4, e, { size: 11 })); });
    s.add(f.circle(cx, cy, r, "ln"), f.circle(cx, cy, 3, "dot"));
  };
  const kartlar = (f, etiket, not) => {
    const n = etiket.length, w = Math.min(40, 270 / n - 6), s = f.svg(310, not ? 120 : 100), x0 = 155 - (n * (w + 6) - 6) / 2;
    etiket.forEach((e, i) => s.add(f.rect(x0 + i * (w + 6), 24, w, 56, "liq"), f.rect(x0 + i * (w + 6), 24, w, 56, "thin"), f.text(x0 + i * (w + 6) + w / 2, 57, String(e), { size: 13, cls: "b" })));
    if (not) s.add(f.text(155, 108, not, { size: 11, cls: "mut" }));
    return s;
  };
  const agac = (f, katlar, not) => {
    const s = f.svg(310, 230), X = [20, 105, 190, 275];
    let onceki = [[X[0], 110]];
    katlar.forEach((k, d) => { const sayi = onceki.length * k.length, yeni = []; for (let i = 0; i < sayi; i++) { const y = 18 + ((i + 0.5) * 184) / sayi, ata = onceki[Math.floor(i / k.length)]; s.add(f.line(ata[0] + 6, ata[1], X[d + 1] - 10, y, "thin")); if (sayi <= 12) s.add(f.text(X[d + 1], y + 4, k[i % k.length], { size: sayi > 8 ? 9 : 11, halo: true })); yeni.push([X[d + 1] + 8, y]); } onceki = yeni; });
    if (not) s.add(f.text(155, 224, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-liste-ornek-uzay": [
      (v, f) => kartlar(f, ["A", "B", "C", "D", "E", "F", "G", "H"].slice(0, v.n), L(f, v.n + " öğrenciden 2 kişilik ekip", "a team of 2 from " + v.n + " students", "ein Zweierteam aus " + v.n + " Personen")),
      (v, f) => kartlar(f, ["A", "B", "C", "D", "E", "F", "G", "H"].slice(0, v.n), L(f, "başkan ve yardımcı", "chair and deputy", "Vorsitz und Stellvertretung")),
      (v, f) => kartlar(f, Array.from({ length: v.k }, (_, i) => i + 1), L(f, "iki farklı kartla iki basamaklı sayı", "a two-digit number from two different cards", "zweistellige Zahl aus zwei verschiedenen Karten")),
      (v, f) => { const s = f.svg(310, 170); [0, 1, 2].forEach((i) => cark(f, s, 60 + i * 95, 80, 40, ["K", "M"], ["liq2", "liq"])); s.add(f.text(155, 160, L(f, "çark üç kez çevriliyor", "the spinner is spun three times", "das Glücksrad wird dreimal gedreht"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kartlar(f, Array.from({ length: v.n }, (_, i) => i + 1), L(f, "geri koymadan iki kart çekiliyor", "two cards drawn without replacement", "zwei Karten ohne Zurücklegen")),
    ],
    "mat-9-uc-asamali-agac": [
      (v, f) => agac(f, [["Y", "T"], Array.from({ length: Math.min(v.n, 4) }, (_, i) => String(i + 1)).concat(v.n > 4 ? ["…"] : []), ["Y", "T"]], L(f, "para – çark (1–" + v.n + ") – para", "coin – spinner (1–" + v.n + ") – coin", "Münze – Glücksrad (1–" + v.n + ") – Münze")),
      (v, f) => kutu(f, [L(f, "çorba: " + v.a + " çeşit", "soup: " + v.a + " kinds", "Suppe: " + v.a + " Sorten"), L(f, "ana yemek: " + v.b + " çeşit", "main course: " + v.b + " kinds", "Hauptgericht: " + v.b + " Sorten"), L(f, "tatlı: " + v.c + " çeşit", "dessert: " + v.c + " kinds", "Nachtisch: " + v.c + " Sorten")], { not: L(f, "her aşamada rastgele seçim", "random choice at each step", "zufällige Wahl bei jedem Schritt") }),
      (v, f) => kutu(f, [L(f, "1. karakter: " + v.k + " harften biri", "1st character: one of " + v.k + " letters", "1. Zeichen: einer von " + v.k + " Buchstaben"), L(f, "2. karakter: 0–9 rakamlarından biri", "2nd character: one of the digits 0–9", "2. Zeichen: eine der Ziffern 0–9"), L(f, "3. karakter: " + v.sm + " simgeden biri", "3rd character: one of " + v.sm + " symbols", "3. Zeichen: eines von " + v.sm + " Symbolen")], {}),
      (v, f) => { const s = f.svg(310, 170), et = Array.from({ length: v.n }, (_, i) => String(i + 1)); [0, 1, 2].forEach((i) => cark(f, s, 60 + i * 95, 80, 40, et)); s.add(f.text(155, 160, L(f, "üç özdeş çark", "three identical spinners", "drei gleiche Glücksräder"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 180); s.add(f.rect(105, 40, 100, 110, "thin")); for (let i = 0; i < v.r + v.b; i++) s.add(f.circle(122 + (i % 4) * 22, 136 - Math.floor(i / 4) * 22, 9, i < v.r ? "liq2" : "liq")); s.add(f.text(155, 172, L(f, v.r + " kırmızı, " + v.b + " mavi; geri koyarak 3 çekiliş", v.r + " red, " + v.b + " blue; 3 draws with replacement", v.r + " rot, " + v.b + " blau; 3 Züge mit Zurücklegen"), { size: 11, cls: "mut" })); return s; },
    ],
    "mat-9-deney-teori": [
      (v, f) => tablo(f, [[L(f, "yüz", "face", "Seite"), "6", L(f, "diğer", "other", "andere"), L(f, "toplam", "total", "gesamt")], [L(f, "sayı", "count", "Anzahl"), String(v.k), String(v.N - v.k), String(v.N)]]),
      (v, f) => { const s = f.svg(310, 180), r = 62, cx = 120, cy = 85, a1 = (2 * Math.PI * v.th) / 360 - Math.PI / 2, p = [[cx, cy]]; for (let k = 0; k <= 30; k++) { const a = -Math.PI / 2 + ((a1 + Math.PI / 2) * k) / 30; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } s.add(f.circle(cx, cy, r, "liq"), f.poly(p, "liq2"), f.circle(cx, cy, r, "ln"), f.text(cx + 0.55 * r * Math.cos((a1 - Math.PI / 2) / 2), cy + 0.55 * r * Math.sin((a1 - Math.PI / 2) / 2) + 4, v.th + "°", { size: 12, halo: true }), f.rect(218, 58, 14, 14, "liq2"), f.rect(218, 88, 14, 14, "liq"), f.text(240, 70, L(f, "kırmızı", "red", "rot"), { size: 12, a: "start" }), f.text(240, 100, L(f, "beyaz", "white", "weiß"), { size: 12, a: "start" }), f.text(155, 172, L(f, v.N + " kez çevrilecek", "to be spun " + v.N + " times", "wird " + v.N + "-mal gedreht"), { size: 11, cls: "mut" })); return s; },
      (v, f) => tablo(f, [[L(f, "renk", "colour", "Farbe"), L(f, "kırmızı", "red", "rot"), L(f, "diğer", "other", "andere"), L(f, "toplam", "total", "gesamt")], [L(f, "çekiliş", "draws", "Züge"), String(v.ro), String(v.N - v.ro), String(v.N)]]),
      (v, f) => tablo(f, [[L(f, "sonuç", "result", "Ergebnis"), L(f, "tura", "heads", "Kopf"), L(f, "yazı", "tails", "Zahl"), L(f, "toplam", "total", "gesamt")], [L(f, "sayı", "count", "Anzahl"), String(v.h), String(v.N - v.h), String(v.N)]]),
      (v, f) => kartlar(f, Array.from({ length: Math.min(v.n, 8) }, (_, i) => i + 1).concat(v.n > 8 ? ["…", v.n] : []), L(f, "geri koyarak " + v.N + " çekiliş", v.N + " draws with replacement", v.N + " Züge mit Zurücklegen")),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Listeyle örnek uzay ----------
  add({
    id: "mat-9-liste-ornek-uzay", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ n: { min: 4, max: 8 }, x: "2 / n", d1: "1 / n", d2: "1 / (n - 1)", d3: "(n - 1) / n", d4: "2 / (n - 1)" }, [],
      T("A, B, C, … harfleriyle gösterilen {n} öğrenciden rastgele 2 kişilik bir proje ekibi seçiliyor (şekil). Ekipte A öğrencisinin bulunma olasılığı kaçtır?",
        "A project team of 2 is chosen at random from {n} students named A, B, C, … (figure). What is the probability that student A is in the team?",
        "Aus {n} Personen A, B, C, … wird zufällig ein Zweierteam für ein Projekt gewählt (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass A im Team ist?"),
      S(["Sırasız ikililer listelenir: AB, AC, …; toplam {n} · {=n-1} / 2 = {=n*(n-1)/2} ekip.", "A'yı içeren ekipler A ile ötekilerin eşleşmesidir: {=n-1} ekip.", "Olasılık {=n-1}/{=n*(n-1)/2} = {=2/n:k}."],
        ["List the unordered pairs: AB, AC, …; in total {n} · {=n-1} / 2 = {=n*(n-1)/2} teams.", "Teams containing A pair A with each of the others: {=n-1} teams.", "Probability {=n-1}/{=n*(n-1)/2} = {=2/n:k}."],
        ["Man listet die ungeordneten Paare: AB, AC, …; insgesamt {n} · {=n-1} / 2 = {=n*(n-1)/2} Teams.", "Teams mit A: A mit jeder anderen Person, {=n-1} Teams.", "Wahrscheinlichkeit {=n-1}/{=n*(n-1)/2} = {=2/n:k}."])),
    // Kurgular: sırasız ikili ekipte belirli öğrenci, sıralı başkan ve yardımcı seçimi, kartlarla kurulan iki basamaklı sayının çift olması, iki renkli çarkı üç kez çevirme, geri koymadan iki tek sayı çekme
    scenarios: [
      {},
      K({ n: { min: 4, max: 8 }, x: "1 / (n * (n - 1))", d1: "2 / (n * (n - 1))", d2: "1 / (n * n)", d3: "1 / n", d4: "1 / (n - 1)" }, [],
        T("A, B, C, … harfleriyle gösterilen {n} kişilik bir kulüpten rastgele önce bir başkan, sonra kalanlardan bir başkan yardımcısı seçiliyor (şekil). Başkanın A, yardımcının B olma olasılığı kaçtır?",
          "From a club of {n} members named A, B, C, … a chair is chosen at random, then a deputy from the rest (figure). What is the probability that A is chair and B is deputy?",
          "Aus einem Verein mit {n} Mitgliedern A, B, C, … wird zufällig zuerst der Vorsitz, dann aus den übrigen die Stellvertretung gewählt (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass A den Vorsitz und B die Stellvertretung hat?"),
        S(["Sıra önemlidir: AB ile BA farklı sonuçlardır.", "Örnek uzayda {n} · {=n-1} = {=n*(n-1)} sıralı ikili vardır; istenen yalnız AB.", "Olasılık {=1/(n*(n-1)):k}."],
          ["Order matters: AB and BA are different outcomes.", "The sample space has {n} · {=n-1} = {=n*(n-1)} ordered pairs; only AB is wanted.", "Probability {=1/(n*(n-1)):k}."],
          ["Die Reihenfolge zählt: AB und BA sind verschiedene Ergebnisse.", "Der Ergebnisraum hat {n} · {=n-1} = {=n*(n-1)} geordnete Paare; gesucht ist nur AB.", "Wahrscheinlichkeit {=1/(n*(n-1)):k}."])),
      K({ i: { min: 2, max: 4 }, k: "2 * i + 1", x: "floor(k / 2) / k", d1: "1 / 2", d2: "floor(k / 2) / (k * (k - 1))", d3: "ceil(k / 2) / k", d4: "1 / k" }, [],
        T("Üzerinde 1'den {k} sayısına kadar rakamlar yazan {k} karttan rastgele ikisi sırayla çekilip yan yana konuyor ve iki basamaklı bir sayı oluşturuluyor (şekil). Oluşan sayının çift olma olasılığı kaçtır?",
          "Two of {k} cards showing the digits 1 to {k} are drawn at random one after the other and placed side by side to form a two-digit number (figure). What is the probability that the number is even?",
          "Von {k} Karten mit den Ziffern 1 bis {k} werden zufällig nacheinander zwei gezogen und nebeneinandergelegt; so entsteht eine zweistellige Zahl (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass die Zahl gerade ist?"),
        S(["Sayılar sıralı ikililerdir: {k} · {=k-1} = {=k*(k-1)} sayı.", "Sayı çiftse birler basamağı çifttir: {=floor(k/2)} seçenek; onlar basamağı kalan {=k-1} karttan biridir: {=floor(k/2)*(k-1)} sayı.", "Olasılık {=floor(k/2)*(k-1)}/{=k*(k-1)} = {=floor(k/2)/k:k}."],
          ["The numbers are ordered pairs: {k} · {=k-1} = {=k*(k-1)} numbers.", "An even number has an even units digit: {=floor(k/2)} choices; the tens digit is one of the other {=k-1} cards: {=floor(k/2)*(k-1)} numbers.", "Probability {=floor(k/2)*(k-1)}/{=k*(k-1)} = {=floor(k/2)/k:k}."],
          ["Die Zahlen sind geordnete Paare: {k} · {=k-1} = {=k*(k-1)} Zahlen.", "Eine gerade Zahl hat eine gerade Einerziffer: {=floor(k/2)} Möglichkeiten; die Zehnerziffer ist eine der anderen {=k-1} Karten: {=floor(k/2)*(k-1)} Zahlen.", "Wahrscheinlichkeit {=floor(k/2)*(k-1)}/{=k*(k-1)} = {=floor(k/2)/k:k}."])),
      K({ j: { min: 1, max: 5 }, c: "pick(j, 1, 3, 3, 1, 7)", x: "c / 8", d1: "c / 6", d2: "if(c == 7, 1 / 8, (8 - c) / 8)", d3: "c / 4", d4: "if(c == 1, 3 / 8, 1 / 8)" }, ["d3 < 1"],
        T("Eşit iki dilimi kırmızı (K) ve mavi (M) olan bir çark üç kez çevriliyor (şekil). {if:j == 5|En az bir kez kırmızı gelme|Tam olarak {=j-1} kez kırmızı gelme} olasılığı kaçtır?",
          "A spinner with two equal sectors, red (K) and blue (M), is spun three times (figure). What is the probability of {if:j == 5|getting red at least once|getting red exactly {=j-1} times}?",
          "Ein Glücksrad mit zwei gleichen Feldern, rot (K) und blau (M), wird dreimal gedreht (Abbildung). Wie groß ist die Wahrscheinlichkeit, {if:j == 5|mindestens einmal Rot zu erhalten|genau {=j-1}-mal Rot zu erhalten}?"),
        S(["Ağaçta her aşamada 2 dal vardır: 2 · 2 · 2 = 8 eş olası sonuç (KKK, KKM, …, MMM).", "{if:j == 5|Hiç kırmızı gelmeyen tek sonuç MMM; 8 − 1 = 7 sonuç uygun.|Tam {=j-1} kırmızı içeren sonuçlar sayılır: {c} sonuç.}", "Olasılık {c}/8 = {=c/8:k}."],
          ["The tree has 2 branches at each step: 2 · 2 · 2 = 8 equally likely outcomes (KKK, KKM, …, MMM).", "{if:j == 5|The only outcome with no red is MMM; 8 − 1 = 7 outcomes fit.|Count the outcomes with exactly {=j-1} reds: {c} outcomes.}", "Probability {c}/8 = {=c/8:k}."],
          ["Der Baum hat bei jedem Schritt 2 Äste: 2 · 2 · 2 = 8 gleich wahrscheinliche Ergebnisse (KKK, KKM, …, MMM).", "{if:j == 5|Das einzige Ergebnis ohne Rot ist MMM; 8 − 1 = 7 Ergebnisse passen.|Man zählt die Ergebnisse mit genau {=j-1}-mal Rot: {c} Ergebnisse.}", "Wahrscheinlichkeit {c}/8 = {=c/8:k}."])),
      K({ n: { min: 5, max: 10 }, o: "ceil(n / 2)", x: "o * (o - 1) / (n * (n - 1))", d1: "(o / n) * (o / n)", d2: "o / n", d3: "(o - 1) / (n - 1)", d4: "o * (o - 1) / (2 * n * (n - 1))" }, [],
        T("Üzerinde 1'den {n} sayısına kadar sayılar yazan {n} karttan geri koymadan rastgele iki kart çekiliyor (şekil). İki kartta da tek sayı bulunma olasılığı kaçtır?",
          "Two cards are drawn at random without replacement from {n} cards numbered 1 to {n} (figure). What is the probability that both cards show odd numbers?",
          "Aus {n} Karten mit den Zahlen 1 bis {n} werden zufällig zwei Karten ohne Zurücklegen gezogen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass beide Karten ungerade Zahlen zeigen?"),
        S(["Sırasız ikililer listelenirse {n} · {=n-1} / 2 = {=n*(n-1)/2} çekiliş vardır.", "{o} tek sayılı karttan oluşan ikililer {o} · {=o-1} / 2 = {=o*(o-1)/2} tanedir.", "Olasılık {=o*(o-1)/2}/{=n*(n-1)/2} = {=o*(o-1)/(n*(n-1)):k}."],
          ["Listing unordered pairs gives {n} · {=n-1} / 2 = {=n*(n-1)/2} draws.", "Pairs of the {o} odd cards: {o} · {=o-1} / 2 = {=o*(o-1)/2}.", "Probability {=o*(o-1)/2}/{=n*(n-1)/2} = {=o*(o-1)/(n*(n-1)):k}."],
          ["Ungeordnete Paare: {n} · {=n-1} / 2 = {=n*(n-1)/2} Ziehungen.", "Paare aus den {o} ungeraden Karten: {o} · {=o-1} / 2 = {=o*(o-1)/2}.", "Wahrscheinlichkeit {=o*(o-1)/2}/{=n*(n-1)/2} = {=o*(o-1)/(n*(n-1)):k}."])),
    ],
  });

  // ---------- 2) Üç aşamalı deney ağacı ----------
  add({
    id: "mat-9-uc-asamali-agac", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ n: { min: 3, max: 8 }, e: "floor(n / 2)", x: "e / (2 * n)", d1: "e / (4 * n)", d2: "e / n", d3: "1 / 4", d4: "(e + 1) / (2 * n)" }, [],
      T("Bir madenî para atılıyor, sonra 1'den {n} sayısına kadar eş dilimlere ayrılmış bir çark çevriliyor ve son olarak para yeniden atılıyor (şekil). İki atışta paranın aynı yüzünün gelmesi ve çarkın çift sayı göstermesi olasılığı kaçtır?",
        "A coin is tossed, then a spinner with equal sectors numbered 1 to {n} is spun, and finally the coin is tossed again (figure). What is the probability that both tosses show the same face and the spinner shows an even number?",
        "Eine Münze wird geworfen, dann ein Glücksrad mit gleichen Feldern 1 bis {n} gedreht und zuletzt die Münze noch einmal geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass beide Würfe dieselbe Seite zeigen und das Glücksrad eine gerade Zahl?"),
      S(["Ağaçta 2 · {n} · 2 = {=4*n} eş olası dal vardır.", "Uygun dallar: paralar YY ya da TT (2 yol), çark çift ({e} yol): 2 · {e} = {=2*e} dal.", "Olasılık {=2*e}/{=4*n} = {=e/(2*n):k}."],
        ["The tree has 2 · {n} · 2 = {=4*n} equally likely branches.", "Favourable branches: coins YY or TT (2 ways), spinner even ({e} ways): 2 · {e} = {=2*e} branches.", "Probability {=2*e}/{=4*n} = {=e/(2*n):k}."],
        ["Der Baum hat 2 · {n} · 2 = {=4*n} gleich wahrscheinliche Äste.", "Günstige Äste: Münzen YY oder TT (2 Wege), Glücksrad gerade ({e} Wege): 2 · {e} = {=2*e} Äste.", "Wahrscheinlichkeit {=2*e}/{=4*n} = {=e/(2*n):k}."])),
    // Kurgular: para, çark ve para ile üç aşamalı ağaç, üç aşamalı menü seçimi, harf-rakam-simge kodu, üç özdeş çarkta aynı sayı, geri koyarak üç bilye çekme
    scenarios: [
      {},
      K({ a: { min: 2, max: 4 }, b: { min: 2, max: 5 }, c: { min: 2, max: 4 }, x: "1 / (a * b * c)", d1: "1 / (a + b + c)", d2: "3 / (a * b * c)", d3: "1 / (a * b)", d4: "1 / (b * c)" }, ["a != c"],
        T("Bir lokantada öğle menüsü, çorba, ana yemek ve tatlıdan birer çeşit seçilerek oluşturuluyor; seçenek sayıları şekilde verilmiştir. Her aşamadaki seçim rastgele yapılıyorsa, bir müşterinin önceden belirlediği menünün tam olarak oluşma olasılığı kaçtır?",
          "A lunch menu is made by choosing one soup, one main course and one dessert; the numbers of options are in the figure. If each choice is random, what is the probability that the menu a customer had in mind comes out exactly?",
          "Ein Mittagsmenü besteht aus je einer Suppe, einem Hauptgericht und einem Nachtisch; die Zahl der Möglichkeiten steht in der Abbildung. Wenn jede Wahl zufällig ist, wie groß ist die Wahrscheinlichkeit, dass genau das gewünschte Menü herauskommt?"),
        S(["Ağaçta {a} · {b} · {c} = {=a*b*c} eş olası menü vardır.", "Belirlenen menü bu dallardan yalnız biridir.", "Olasılık {=1/(a*b*c):k}."],
          ["The tree has {a} · {b} · {c} = {=a*b*c} equally likely menus.", "The chosen menu is just one of these branches.", "Probability {=1/(a*b*c):k}."],
          ["Der Baum hat {a} · {b} · {c} = {=a*b*c} gleich wahrscheinliche Menüs.", "Das gewünschte Menü ist genau einer dieser Äste.", "Wahrscheinlichkeit {=1/(a*b*c):k}."])),
      K({ k: { min: 3, max: 8 }, sm: { min: 2, max: 5 }, x: "1 / (2 * k)", d1: "1 / k", d2: "1 / (2 * k * sm)", d3: "1 / (10 * k)", d4: "5 / (k * sm)" }, ["d4 < 1"],
        T("Bir uygulama, şekildeki kurala göre rastgele üç karakterli bir kod üretiyor. Harflerden biri A'dır. Kodun A harfiyle başlayıp ikinci karakterinin çift rakam olma olasılığı kaçtır?",
          "An app generates a random three-character code by the rule in the figure. One of the letters is A. What is the probability that the code starts with A and its second character is an even digit?",
          "Eine App erzeugt nach der Regel in der Abbildung einen zufälligen Code aus drei Zeichen. Einer der Buchstaben ist A. Wie groß ist die Wahrscheinlichkeit, dass der Code mit A beginnt und das zweite Zeichen eine gerade Ziffer ist?"),
        S(["Toplam kod sayısı {k} · 10 · {sm} = {=10*k*sm}.", "Uygun kodlar: 1 (A) · 5 (0, 2, 4, 6, 8) · {sm} = {=5*sm}.", "Olasılık {=5*sm}/{=10*k*sm} = {=1/(2*k):k}."],
          ["Total number of codes {k} · 10 · {sm} = {=10*k*sm}.", "Favourable codes: 1 (A) · 5 (0, 2, 4, 6, 8) · {sm} = {=5*sm}.", "Probability {=5*sm}/{=10*k*sm} = {=1/(2*k):k}."],
          ["Anzahl aller Codes {k} · 10 · {sm} = {=10*k*sm}.", "Günstige Codes: 1 (A) · 5 (0, 2, 4, 6, 8) · {sm} = {=5*sm}.", "Wahrscheinlichkeit {=5*sm}/{=10*k*sm} = {=1/(2*k):k}."])),
      K({ n: { min: 3, max: 6 }, x: "1 / (n * n)", d1: "1 / (n * n * n)", d2: "3 / n", d3: "1 / n", d4: "3 / (n * n)" }, ["d2 < 1"],
        T("Her biri 1'den {n} sayısına kadar eş dilimlere ayrılmış üç özdeş çark aynı anda çevriliyor (şekil). Üç çarkın da aynı sayıyı gösterme olasılığı kaçtır?",
          "Three identical spinners, each with equal sectors numbered 1 to {n}, are spun at the same time (figure). What is the probability that all three show the same number?",
          "Drei gleiche Glücksräder mit jeweils gleichen Feldern 1 bis {n} werden gleichzeitig gedreht (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass alle drei dieselbe Zahl zeigen?"),
        S(["Ağaçta {n} · {n} · {n} = {=n*n*n} eş olası sonuç vardır.", "Üçü aynı olan sonuçlar 111, 222, …: {n} sonuç.", "Olasılık {n}/{=n*n*n} = {=1/(n*n):k}."],
          ["The tree has {n} · {n} · {n} = {=n*n*n} equally likely outcomes.", "Outcomes with all three equal are 111, 222, …: {n} outcomes.", "Probability {n}/{=n*n*n} = {=1/(n*n):k}."],
          ["Der Baum hat {n} · {n} · {n} = {=n*n*n} gleich wahrscheinliche Ergebnisse.", "Ergebnisse mit drei gleichen Zahlen sind 111, 222, …: {n} Ergebnisse.", "Wahrscheinlichkeit {n}/{=n*n*n} = {=1/(n*n):k}."])),
      K({ r: { min: 1, max: 5 }, b: { min: 1, max: 5 }, t: "r + b", x: "r * r * r / (t * t * t)", d1: "r / t", d2: "3 * r / t", d3: "r * r / (t * t)", d4: "(r * (r - 1) * (r - 2) + 1) / (t * t * t)" }, ["t >= 3", "d2 < 1"],
        T("Bir torbada {r} kırmızı ve {b} mavi bilye vardır (şekil). Torbadan rastgele bir bilye çekilip rengine bakılıyor ve geri konuyor; bu işlem üç kez yapılıyor. Üç çekilişte de kırmızı bilye gelme olasılığı kaçtır?",
          "A bag holds {r} red and {b} blue marbles (figure). A marble is drawn at random, its colour noted, and it is put back; this is done three times. What is the probability that all three draws are red?",
          "Ein Beutel enthält {r} rote und {b} blaue Kugeln (Abbildung). Eine Kugel wird zufällig gezogen, die Farbe notiert und zurückgelegt; das geschieht dreimal. Wie groß ist die Wahrscheinlichkeit, dreimal Rot zu ziehen?"),
        S(["Bilye geri konduğundan her çekilişte {t} eş olası sonuç vardır; ağaçta {t} · {t} · {t} = {=t*t*t} dal.", "Üçü de kırmızı olan dallar {r} · {r} · {r} = {=r*r*r} tanedir.", "Olasılık {=r*r*r}/{=t*t*t} = {=r*r*r/(t*t*t):k}."],
          ["Since the marble is replaced, each draw has {t} equally likely outcomes; the tree has {t} · {t} · {t} = {=t*t*t} branches.", "Branches with three reds: {r} · {r} · {r} = {=r*r*r}.", "Probability {=r*r*r}/{=t*t*t} = {=r*r*r/(t*t*t):k}."],
          ["Da zurückgelegt wird, hat jeder Zug {t} gleich wahrscheinliche Ergebnisse; der Baum hat {t} · {t} · {t} = {=t*t*t} Äste.", "Äste mit dreimal Rot: {r} · {r} · {r} = {=r*r*r}.", "Wahrscheinlichkeit {=r*r*r}/{=t*t*t} = {=r*r*r/(t*t*t):k}."])),
    ],
  });

  // ---------- 3) Deneysel ve teorik olasılık ----------
  add({
    id: "mat-9-deney-teori", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ j: { min: 1, max: 3 }, N: "pick(j, 30, 60, 120)", e: { min: -8, max: 8 }, k: "N / 6 + e", x: "abs(k / N - 1 / 6)", d1: "k / N", d2: "abs(e) / 6", d3: "1 / 6", d4: "abs(e) / (N / 6)" }, ["e != 0", "k > 0"],
      T("Hilesiz bir zar {N} kez atılmış ve sonuçlar şekildeki tabloya yazılmıştır. 6 gelme olayının deneysel olasılığı ile teorik olasılığı arasındaki fark (büyükten küçüğün çıkarılmasıyla) kaçtır?",
        "A fair die was rolled {N} times and the results were recorded in the table in the figure. What is the difference (larger minus smaller) between the experimental and the theoretical probability of rolling a 6?",
        "Ein fairer Würfel wurde {N}-mal geworfen; die Ergebnisse stehen in der Tabelle der Abbildung. Wie groß ist der Unterschied (größere minus kleinere) zwischen der experimentellen und der theoretischen Wahrscheinlichkeit, eine 6 zu werfen?"),
      S(["Deneysel olasılık: 6 gelme sayısı / atış sayısı = {k}/{N}.", "Teorik olasılık: 6 yüzden biri, 1/6 = {=N/6}/{N}.", "Fark |{k} − {=N/6}|/{N} = {=abs(k/N-1/6):k}."],
        ["Experimental probability: number of sixes / number of rolls = {k}/{N}.", "Theoretical probability: one face of six, 1/6 = {=N/6}/{N}.", "Difference |{k} − {=N/6}|/{N} = {=abs(k/N-1/6):k}."],
        ["Experimentelle Wahrscheinlichkeit: Anzahl der Sechsen / Anzahl der Würfe = {k}/{N}.", "Theoretische Wahrscheinlichkeit: eine von sechs Seiten, 1/6 = {=N/6}/{N}.", "Unterschied |{k} − {=N/6}|/{N} = {=abs(k/N-1/6):k}."])),
    // Kurgular: zar deneyinde deneysel ve teorik olasılık farkı, açılı dilimden beklenen sayı, çekiliş sonuçlarından torbadaki kırmızı bilye tahmini, deneysel olasılığı 1/2 yapmak için gereken tura sayısı, kart çekilişinde beklenen sayı
    scenarios: [
      {},
      K({ j: { min: 1, max: 5 }, th: "pick(j, 45, 60, 90, 120, 150)", i: { min: 1, max: 6 }, N: "24 * i", x: "N * th / 360", d1: "N * th / 180", d2: "N - x", d3: "th", d4: "x + 2" }, ["d2 != x", "N <= 240"],
        T("Bir çarkın kırmızı dilimi şekildeki gibi {th} derecelik bir merkez açıya sahiptir; kalan kısım beyazdır. Çark {N} kez çevrilirse, teorik olasılığa göre ibrenin kırmızıda durması kaç kez beklenir?",
          "The red sector of a spinner has a {th}° central angle, as in the figure; the rest is white. If the spinner is spun {N} times, how many times would the pointer be expected to stop on red, based on the theoretical probability?",
          "Das rote Feld eines Glücksrads hat wie in der Abbildung einen Mittelpunktswinkel von {th}°; der Rest ist weiß. Wie oft erwartet man beim {N}-maligen Drehen nach der theoretischen Wahrscheinlichkeit, dass der Zeiger auf Rot stehen bleibt?"),
        S(["Kırmızıda durma olasılığı {th}/360 = {=th/360:k}.", "Beklenen sayı = deneme sayısı · olasılık = {N} · {=th/360:k}.", "{x} kez."],
          ["Probability of stopping on red {th}/360 = {=th/360:k}.", "Expected number = number of trials · probability = {N} · {=th/360:k}.", "{x} times."],
          ["Wahrscheinlichkeit für Rot {th}/360 = {=th/360:k}.", "Erwartete Anzahl = Anzahl der Versuche · Wahrscheinlichkeit = {N} · {=th/360:k}.", "{x}-mal."])),
      K({ j: { min: 1, max: 4 }, N: "pick(j, 40, 50, 80, 100)", i: { min: 2, max: 8 }, T0: "5 * i", ro: { min: 5, max: 40 }, x: "T0 * ro / N", d1: "ro", d2: "T0 - x", d3: "x + 1", d4: "T0 * ro / (2 * N)" }, ["(T0 * ro) % N == 0", "ro < N", "d2 > 0", "d2 != x"],
        T("Bir torbada toplam {T0} bilye vardır. Bir bilye rastgele çekilip rengine bakılıyor ve geri konuyor; bu işlem {N} kez yapılınca sonuçlar şekildeki tabloda olduğu gibi çıkıyor. Bu deneye göre torbada kaç kırmızı bilye olduğu tahmin edilir?",
          "A bag holds {T0} marbles in total. A marble is drawn at random, its colour noted and it is put back; after {N} draws the results are as in the table in the figure. Based on this experiment, how many red marbles are estimated to be in the bag?",
          "Ein Beutel enthält insgesamt {T0} Kugeln. Eine Kugel wird zufällig gezogen, die Farbe notiert und zurückgelegt; nach {N} Zügen ergibt sich die Tabelle in der Abbildung. Wie viele rote Kugeln schätzt man nach diesem Versuch im Beutel?"),
        S(["Kırmızının deneysel olasılığı {ro}/{N} = {=ro/N:k}.", "Torbadaki kırmızı oranı bu olasılığa yakın kabul edilir.", "Tahmin {T0} · {=ro/N:k} = {x} bilye."],
          ["The experimental probability of red is {ro}/{N} = {=ro/N:k}.", "The proportion of red marbles in the bag is taken to be close to this probability.", "Estimate {T0} · {=ro/N:k} = {x} marbles."],
          ["Die experimentelle Wahrscheinlichkeit für Rot ist {ro}/{N} = {=ro/N:k}.", "Der Anteil roter Kugeln im Beutel wird nahe an dieser Wahrscheinlichkeit angenommen.", "Schätzung {T0} · {=ro/N:k} = {x} Kugeln."])),
      K({ N: { min: 20, max: 60 }, h: { min: 5, max: 25 }, x: "N - 2 * h", d1: "N / 2 - h", d2: "h", d3: "N - h", d4: "x + 2" }, ["2 * h < N - 1", "N % 2 == 0", "d1 != d2"],
        T("Bir para {N} kez atılmış ve sonuçlar şekildeki tabloya yazılmıştır. Bundan sonraki atışların hepsinde tura gelirse, en az kaç atış daha yapıldığında turanın deneysel olasılığı 1/2 olur?",
          "A coin was tossed {N} times and the results are in the table in the figure. If every further toss shows heads, after how many more tosses does the experimental probability of heads become 1/2?",
          "Eine Münze wurde {N}-mal geworfen; die Ergebnisse stehen in der Tabelle der Abbildung. Wenn jeder weitere Wurf Kopf zeigt, nach wie vielen weiteren Würfen wird die experimentelle Wahrscheinlichkeit für Kopf 1/2?"),
        S(["y atış daha yapılırsa tura sayısı {h} + y, atış sayısı {N} + y olur.", "({h} + y) / ({N} + y) = 1/2 ⇒ {=2*h} + 2y = {N} + y.", "y = {N} − {=2*h} = {x}."],
          ["After y more tosses there are {h} + y heads in {N} + y tosses.", "({h} + y) / ({N} + y) = 1/2 ⇒ {=2*h} + 2y = {N} + y.", "y = {N} − {=2*h} = {x}."],
          ["Nach y weiteren Würfen gibt es {h} + y-mal Kopf bei {N} + y Würfen.", "({h} + y) / ({N} + y) = 1/2 ⇒ {=2*h} + 2y = {N} + y.", "y = {N} − {=2*h} = {x}."])),
      K({ n: { min: 9, max: 20 }, i: { min: 1, max: 10 }, m3: "floor(n / 3)", N: "n * i * 2", x: "N * m3 / n", d1: "N / 3", d2: "N * m3 / (2 * n)", d3: "m3", d4: "x + m3" }, ["n % 3 != 0", "N <= 300", "d1 % 1 != 0"],
        T("Üzerinde 1'den {n} sayısına kadar sayılar yazan {n} karttan bir kart rastgele çekilip geri konuyor; bu işlem {N} kez yapılacak (şekil). Teorik olasılığa göre 3'ün katı olan bir kartın kaç kez çekilmesi beklenir?",
          "From {n} cards numbered 1 to {n}, a card is drawn at random and put back; this will be done {N} times (figure). Based on the theoretical probability, how many times would a multiple of 3 be expected?",
          "Aus {n} Karten mit den Zahlen 1 bis {n} wird zufällig eine Karte gezogen und zurückgelegt; das geschieht {N}-mal (Abbildung). Wie oft erwartet man nach der theoretischen Wahrscheinlichkeit ein Vielfaches von 3?"),
        S(["1'den {n} sayısına kadar 3'ün katları: 3, 6, …; {m3} kart.", "Olasılık {m3}/{n}.", "Beklenen sayı {N} · {m3}/{n} = {x}."],
          ["Multiples of 3 from 1 to {n}: 3, 6, …; {m3} cards.", "Probability {m3}/{n}.", "Expected number {N} · {m3}/{n} = {x}."],
          ["Vielfache von 3 von 1 bis {n}: 3, 6, …; {m3} Karten.", "Wahrscheinlichkeit {m3}/{n}.", "Erwartete Anzahl {N} · {m3}/{n} = {x}."])),
    ],
  });
})();
