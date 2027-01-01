// MATEMATİK · 9. sınıf (Maarif MAT.9.5 algoritma ve bilişim: liste, tablo, akış şeması ve sözde kodla verilen
// algoritma tabanlı problemler), kolay düzey: kısa sözde kodları adım adım izleme; akış şemasında girdi, çıktı,
// karar ve döngü; sayı listelerine kural uygulama (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-algoritma-kolay-uc.js sözde kodu ve akış şemasını gerçekten
// çalıştırır, listeleri baştan sona dolaşır.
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
  const kartlar = (f, etiket, not) => {
    const n = etiket.length, w = Math.min(40, 270 / n - 6), s = f.svg(310, not ? 120 : 100), x0 = 155 - (n * (w + 6) - 6) / 2;
    etiket.forEach((e, i) => s.add(f.rect(x0 + i * (w + 6), 24, w, 56, "liq"), f.rect(x0 + i * (w + 6), 24, w, 56, "thin"), f.text(x0 + i * (w + 6) + w / 2, 57, String(e), { size: 13, cls: "b" })));
    if (not) s.add(f.text(155, 108, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sözde kod: satırlar soldan hizalı, girintili satırlar "  " ile başlar
  const kod = (f, satir) => {
    const s = f.svg(310, 30 + 22 * satir.length);
    s.add(f.rect(20, 10, 270, 12 + 22 * satir.length, "liq"), f.rect(20, 10, 270, 12 + 22 * satir.length, "thin"));
    satir.forEach((t, i) => { const g = t.startsWith("  ") ? 1 : 0; s.add(f.text(26, 30 + 22 * i, (i + 1) + ".", { size: 11, cls: "mut", a: "start" }), f.text(48 + 18 * g, 30 + 22 * i, t.trim(), { size: 12, a: "start" })); });
    return s;
  };
  // akış şeması: adımlar yukarıdan aşağı; { t, k (karar), yan (hayır kutusu), geri (hayırda yukarı dönüş) }
  const akis = (f, adim, o) => {
    const h = 44, s = f.svg(310, 24 + h * adim.length + (o && o.not ? 18 : 0)), cx = 120, y = (i) => 14 + h * i;
    adim.forEach((a, i) => {
      const yy = y(i);
      if (a.k) { s.add(f.poly([[cx, yy], [cx + 70, yy + 15], [cx, yy + 30], [cx - 70, yy + 15]], "liq2"), f.poly([[cx, yy], [cx + 70, yy + 15], [cx, yy + 30], [cx - 70, yy + 15]], "thin")); }
      else s.add(f.rect(cx - 70, yy, 140, 30, a.u ? "liq2" : "liq"), f.rect(cx - 70, yy, 140, 30, "thin"));
      s.add(f.text(cx, yy + 19, a.t, { size: 11 }));
      if (i < adim.length - 1) { s.add(f.arrow(cx, yy + 30, cx, yy + h - 1, "ln", 6)); if (a.k) s.add(f.text(cx + 8, yy + 38, L(f, "evet", "yes", "ja"), { size: 9, cls: "mut", a: "start" })); }
      if (a.yan) { const yh = y(a.hedef) + 15; s.add(f.arrow(cx + 70, yy + 15, 218, yy + 15, "ln", 6), f.rect(220, yy, 80, 30, "liq"), f.rect(220, yy, 80, 30, "thin"), f.text(260, yy + 19, a.yan, { size: 11 }), f.text(206, yy + 9, L(f, "hayır", "no", "nein"), { size: 10, cls: "mut" }), f.line(260, yy + 30, 260, yh, "ln"), f.arrow(260, yh, cx + 72, yh, "ln", 6)); }
      if (a.geri !== undefined) { const yg = y(a.geri) + 15; s.add(f.line(cx - 70, yy + 15, 30, yy + 15, "ln"), f.line(30, yy + 15, 30, yg, "ln"), f.arrow(30, yg, cx - 70, yg, "ln", 6), f.text(34, yy + 28, L(f, "hayır", "no", "nein"), { size: 10, cls: "mut", a: "start" })); }
    });
    if (o && o.not) s.add(f.text(155, 24 + h * adim.length + 6, o.not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-sozde-kod-kolay": [
      (v, f) => kod(f, ["t ← " + v.b, L(f, "i = 1, 2, …, " + v.n + " için tekrarla:", "repeat for i = 1, 2, …, " + v.n + ":", "für i = 1, 2, …, " + v.n + " wiederhole:"), "  t ← t + " + v.a, L(f, "yaz t", "print t", "gib t aus")]),
      (v, f) => kod(f, ["s ← " + v.g, L(f, "eğer s mod 2 = 0 ise", "if s mod 2 = 0", "wenn s mod 2 = 0"), "  y ← s / 2", L(f, "değilse", "else", "sonst"), "  y ← 3 · s + 1", L(f, "yaz y", "print y", "gib y aus")]),
      (v, f) => kod(f, ["s ← " + v.a, "k ← 0", L(f, "s < " + v.L + " olduğu sürece:", "while s < " + v.L + ":", "solange s < " + v.L + ":"), "  s ← 2 · s", "  k ← k + 1", L(f, "yaz k", "print k", "gib k aus")]),
      (v, f) => kod(f, ["a ← " + v.p, "b ← " + v.q, "c ← a", "a ← b", "b ← c", "a ← a + 2 · b", L(f, "yaz a", "print a", "gib a aus")]),
      (v, f) => kod(f, [L(f, "sayaç ← 0", "count ← 0", "Zähler ← 0"), L(f, "i = 1, 2, …, " + v.n + " için tekrarla:", "repeat for i = 1, 2, …, " + v.n + ":", "für i = 1, 2, …, " + v.n + " wiederhole:"), L(f, "  eğer i mod " + v.m + " = " + v.r + " ise", "  if i mod " + v.m + " = " + v.r, "  wenn i mod " + v.m + " = " + v.r), L(f, "    sayaç ← sayaç + 1", "    count ← count + 1", "    Zähler ← Zähler + 1"), L(f, "yaz sayaç", "print count", "gib Zähler aus")]),
    ],
    "mat-9-akis-kolay": [
      (v, f) => akis(f, [{ t: L(f, "Başla: girdi a", "Start: input a", "Start: Eingabe a"), u: 1 }, { t: "a ← " + v.p + " · a" }, { t: "a ← a − " + v.q }, { t: L(f, "çıktı a", "output a", "Ausgabe a"), u: 1 }], { not: "a = " + v.a }),
      (v, f) => akis(f, [{ t: L(f, "Başla: girdi a", "Start: input a", "Start: Eingabe a"), u: 1 }, { t: "a ← " + v.p + " · a" }, { t: "a ← a − " + v.q }, { t: L(f, "çıktı a", "output a", "Ausgabe a"), u: 1 }], { not: L(f, "çıktı: " + v.y, "output: " + v.y, "Ausgabe: " + v.y) }),
      (v, f) => akis(f, [{ t: L(f, "Başla: girdi a", "Start: input a", "Start: Eingabe a"), u: 1 }, { t: "a > " + v.T, k: 1, yan: "a ← a + " + v.T, hedef: 3 }, { t: "a ← 2 · a" }, { t: L(f, "çıktı a", "output a", "Ausgabe a"), u: 1 }], { not: "a = " + v.a }),
      (v, f) => akis(f, [{ t: "a ← " + v.a + ",  n ← 0", u: 1 }, { t: "a ← a + " + v.d + ",  n ← n + 1" }, { t: "a ≥ " + v.H, k: 1, geri: 1 }, { t: L(f, "çıktı n", "output n", "Ausgabe n"), u: 1 }]),
      (v, f) => akis(f, [{ t: L(f, "Başla: girdi a, b", "Start: input a, b", "Start: Eingabe a, b"), u: 1 }, { t: "a > b", k: 1, yan: "a ↔ b", hedef: 2 }, { t: "c ← 2 · a − b" }, { t: L(f, "çıktı c", "output c", "Ausgabe c"), u: 1 }], { not: "a = " + v.a + ",  b = " + v.b }),
    ],
    "mat-9-liste-kural-kolay": [
      (v, f) => kartlar(f, [v.l1, v.l2, v.l3, v.l4, v.l5, v.l6, v.l7, v.l8], L(f, "her sayıya " + v.a + " eklenir", "add " + v.a + " to each number", "zu jeder Zahl " + v.a + " addieren")),
      (v, f) => kartlar(f, [v.l1, v.l2, v.l3, v.l4, v.l5, v.l6, v.l7, v.l8], L(f, "1., 3., 5. ve 7. sıradakiler toplanır", "add the 1st, 3rd, 5th and 7th", "1., 3., 5. und 7. addieren")),
      (v, f) => kartlar(f, [v.l1, v.l2, v.l3, v.l4, v.l5, v.l6, v.l7, v.l8], L(f, "günlük adım sayıları (bin)", "daily steps (thousands)", "tägliche Schritte (Tausend)")),
      (v, f) => kartlar(f, [v.l1, v.l2, v.l3, v.l4, v.l5, v.l6, v.l7, v.l8], L(f, "soldan sağa taranır", "scanned left to right", "von links nach rechts")),
      (v, f) => kartlar(f, [v.l1, v.l2, v.l3, v.l4, v.l5, v.l6, v.l7, v.l8], L(f, v.k + " ile bölünenler toplanır", "add those divisible by " + v.k, "durch " + v.k + " teilbare addieren")),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Sözde kod izleme ----------
  add({
    id: "mat-9-sozde-kod-kolay", topic: "mat-mantik", level: 1,
    ...K({ a: { min: 2, max: 9 }, b: { min: 1, max: 20 }, n: { min: 3, max: 10 }, x: "b + a * n", d1: "a * n", d2: "b + a * (n - 1)", d3: "b + a * (n + 1)", d4: "(a + b) * n" }, [],
      T("Şekildeki sözde kod, başlangıçta {b} TL bulunan bir kumbaraya {n} hafta boyunca her hafta {a} TL atılmasını modelliyor. Kod çalıştırıldığında ekrana yazılan sayı kaçtır?",
        "The pseudocode in the figure models a money box that starts with {b} TL and gets {a} TL every week for {n} weeks. Which number does it print?",
        "Der Pseudocode der Abbildung modelliert eine Spardose mit anfangs {b} TL, in die {n} Wochen lang jede Woche {a} TL kommen. Welche Zahl gibt er aus?"),
      S(["Başta t = {b}.", "Döngü {n} kez döner ve her dönüşte t değerine {a} eklenir: toplam artış {=a*n}.", "Ekrana {b} + {=a*n} = {x} yazılır."],
        ["At the start t = {b}.", "The loop runs {n} times and adds {a} each time: {=a*n} in total.", "It prints {b} + {=a*n} = {x}."],
        ["Am Anfang ist t = {b}.", "Die Schleife läuft {n}-mal und addiert jedes Mal {a}: insgesamt {=a*n}.", "Ausgegeben wird {b} + {=a*n} = {x}."])),
    // Kurgular: sayaçlı döngüde toplama, koşullu dallanma, ikiye katlayarak eşiği geçme, değişken takası, kalana göre sayma
    scenarios: [
      {},
      K({ g: { min: 5, max: 40 }, x: "if(g % 2 == 0, g / 2, 3 * g + 1)", d1: "if(g % 2 == 0, 3 * g + 1, (g - 1) / 2)", d2: "g + 1", d3: "2 * g", d4: "g" }, [],
        T("Şekildeki sözde kod, s sayısının tek ya da çift olmasına göre iki farklı işlem yapıyor. Kod çalıştırıldığında ekrana yazılan y değeri kaçtır?",
          "The pseudocode in the figure does one of two things depending on whether s is even or odd. Which value of y does it print?",
          "Der Pseudocode der Abbildung rechnet je nachdem, ob s gerade oder ungerade ist, verschieden. Welchen Wert von y gibt er aus?"),
        S(["s = {g}; {g} sayısının 2 ile bölümünden kalan {=g%2}.", "{if:g % 2 == 0|Kalan 0 olduğundan y ← s / 2 satırı çalışır.|Kalan 0 olmadığından y ← 3 · s + 1 satırı çalışır.}", "Ekrana {x} yazılır."],
          ["s = {g}; the remainder of {g} divided by 2 is {=g%2}.", "{if:g % 2 == 0|The remainder is 0, so y ← s / 2 runs.|The remainder is not 0, so y ← 3 · s + 1 runs.}", "It prints {x}."],
          ["s = {g}; der Rest von {g} geteilt durch 2 ist {=g%2}.", "{if:g % 2 == 0|Der Rest ist 0, also läuft y ← s / 2.|Der Rest ist nicht 0, also läuft y ← 3 · s + 1.}", "Ausgegeben wird {x}."])),
      K({ a: { min: 1, max: 9 }, kk: { min: 2, max: 6 }, u: { min: 1, max: 5 }, L: "a * 2 ^ (kk - 1) + u", x: "kk", d1: "kk + 1", d2: "kk - 1", d3: "a * 2 ^ kk", d4: "kk + 2" }, ["u <= a * 2 ^ (kk - 1)"],
        T("Şekildeki sözde kodda s değeri {L} sayısına ulaşana kadar iki katına çıkarılıyor ve her katlama k sayacıyla sayılıyor. Ekrana yazılan k değeri kaçtır?",
          "In the pseudocode of the figure, s is doubled until it reaches {L}, and the counter k counts the doublings. Which value of k is printed?",
          "Im Pseudocode der Abbildung wird s verdoppelt, bis es {L} erreicht; der Zähler k zählt die Verdopplungen. Welcher Wert von k wird ausgegeben?"),
        S(["s her dönüşte iki katına çıkar: {a}, {=2*a}, {=4*a}, ….", "{kk} dönüşten sonra s = {=a*2^kk}; bu sayı {L} sayısından küçük değildir, bir önceki değer {=a*2^(kk-1)} ise küçüktür.", "Döngü {kk} kez döner; ekrana {x} yazılır."],
          ["s doubles each time: {a}, {=2*a}, {=4*a}, ….", "After {kk} rounds s = {=a*2^kk}, which is not less than {L}, while the previous value {=a*2^(kk-1)} is.", "The loop runs {kk} times; it prints {x}."],
          ["s verdoppelt sich jedes Mal: {a}, {=2*a}, {=4*a}, ….", "Nach {kk} Durchläufen ist s = {=a*2^kk}, nicht kleiner als {L}; der vorige Wert {=a*2^(kk-1)} war kleiner.", "Die Schleife läuft {kk}-mal; ausgegeben wird {x}."])),
      K({ p: { min: 1, max: 12 }, q: { min: 1, max: 12 }, x: "q + 2 * p", d1: "p + 2 * q", d2: "p + q", d3: "3 * q", d4: "3 * p" }, [],
        T("Şekildeki sözde kodun 3, 4 ve 5. satırları c yardımcı değişkenini kullanarak iki değişkenin değerini yer değiştiriyor. Kodun sonunda ekrana yazılan a değeri kaçtır?",
          "Lines 3 to 5 of the pseudocode in the figure use the helper variable c to swap two values. Which value of a is printed at the end?",
          "Die Zeilen 3 bis 5 des Pseudocodes der Abbildung tauschen mit der Hilfsvariable c zwei Werte. Welcher Wert von a wird am Ende ausgegeben?"),
        S(["3., 4. ve 5. satırlar a ile b değerlerini yer değiştirir: a = {q}, b = {p}.", "6. satır: a ← {q} + 2 · {p}.", "Ekrana {x} yazılır."],
          ["Lines 3–5 swap a and b: a = {q}, b = {p}.", "Line 6: a ← {q} + 2 · {p}.", "It prints {x}."],
          ["Die Zeilen 3–5 tauschen a und b: a = {q}, b = {p}.", "Zeile 6: a ← {q} + 2 · {p}.", "Ausgegeben wird {x}."])),
      K({ m: { min: 3, max: 7 }, r: { min: 1, max: 6 }, n: { min: 20, max: 60 }, x: "floor((n - r) / m) + 1", d1: "x + 2", d2: "x + 1", d3: "x - 1", d4: "n - x" }, ["r < m"],
        T("Şekildeki sözde kod 1'den {n} sayısına kadar olan sayıları tek tek dolaşıyor ve bir koşulu sağlayanları sayıyor. Ekrana yazılan sayaç değeri kaçtır?",
          "The pseudocode in the figure goes through the numbers from 1 to {n} one by one and counts those meeting a condition. Which counter value is printed?",
          "Der Pseudocode der Abbildung geht die Zahlen von 1 bis {n} einzeln durch und zählt die, die eine Bedingung erfüllen. Welcher Zählerwert wird ausgegeben?"),
        S(["Sayaç, {m} ile bölümünden {r} kalanını veren i değerlerinde artar: {r}, {=r+m}, {=r+2*m}, ….", "Bunların en büyüğü {=r+m*(x-1)}; {n} sayısını geçmez.", "Bu değerler {x} tanedir; ekrana {x} yazılır."],
          ["The counter grows for the i with remainder {r} on division by {m}: {r}, {=r+m}, {=r+2*m}, ….", "The largest of them is {=r+m*(x-1)}, not above {n}.", "There are {x} such values; it prints {x}."],
          ["Der Zähler wächst bei den i mit Rest {r} bei Division durch {m}: {r}, {=r+m}, {=r+2*m}, ….", "Der größte davon ist {=r+m*(x-1)}, nicht über {n}.", "Das sind {x} Werte; ausgegeben wird {x}."])),
    ],
  });

  // ---------- 2) Akış şeması ----------
  add({
    id: "mat-9-akis-kolay", topic: "mat-mantik", level: 1,
    ...K({ a: { min: 3, max: 15 }, p: { min: 2, max: 6 }, q: { min: 1, max: 9 }, x: "p * a - q", d1: "(a - q) * p", d2: "p * a", d3: "p * a + q", d4: "a + p - q" }, [],
      T("Şekildeki akış şemasına a = {a} girilirse çıktı kaç olur?",
        "If a = {a} is entered into the flowchart in the figure, what is the output?",
        "Welche Ausgabe liefert das Flussdiagramm der Abbildung für a = {a}?"),
      S(["Önce a ← {p} · {a} = {=p*a}.", "Sonra a ← {=p*a} − {q}.", "Çıktı {x}."],
        ["First a ← {p} · {a} = {=p*a}.", "Then a ← {=p*a} − {q}.", "The output is {x}."],
        ["Zuerst a ← {p} · {a} = {=p*a}.", "Dann a ← {=p*a} − {q}.", "Die Ausgabe ist {x}."])),
    // Kurgular: girdiden çıktı, çıktıdan girdi, karar kutusuyla dallanma, eşiğe kadar dönen döngü, iki girdinin sıralanması
    scenarios: [
      {},
      K({ aa: { min: 2, max: 15 }, p: { min: 2, max: 6 }, q: { min: 1, max: 9 }, y: "p * aa - q", x: "aa", d1: "y + q", d2: "aa + 1", d3: "aa - 1", d4: "y" }, ["y > 0"],
        T("Şekildeki akış şemasından {y} çıktısı alınmıştır. Akış şemasına girilen a sayısı kaçtır?",
          "The flowchart in the figure gave the output {y}. Which number a was entered?",
          "Das Flussdiagramm der Abbildung lieferte die Ausgabe {y}. Welche Zahl a wurde eingegeben?"),
        S(["İşlemler sondan başa ters çevrilir: önce {q} eklenir, {y} + {q} = {=y+q}.", "Sonra {p} ile bölünür: {=y+q} / {p}.", "Girdi {x}."],
          ["Undo the steps from the end: first add {q}, {y} + {q} = {=y+q}.", "Then divide by {p}: {=y+q} / {p}.", "The input was {x}."],
          ["Die Schritte rückwärts umkehren: zuerst {q} addieren, {y} + {q} = {=y+q}.", "Dann durch {p} teilen: {=y+q} / {p}.", "Die Eingabe war {x}."])),
      K({ a: { min: 1, max: 30 }, T: { min: 10, max: 20 }, x: "if(a > T, 2 * a, a + T)", d1: "if(a > T, a + T, 2 * a)", d2: "a", d3: "x + 1", d4: "T" }, ["a != T"],
        T("Şekildeki akış şemasında karar kutusu, girilen sayının {T} sayısından büyük olup olmadığını denetliyor. a = {a} girilirse çıktı kaç olur?",
          "In the flowchart of the figure, the decision box checks whether the input is greater than {T}. What is the output for a = {a}?",
          "Im Flussdiagramm der Abbildung prüft die Entscheidung, ob die Eingabe größer als {T} ist. Welche Ausgabe ergibt sich für a = {a}?"),
        S(["Karar kutusu: {a} > {T} {if:a > T|doğrudur; evet yolu izlenir.|yanlıştır; hayır yolu izlenir.}", "{if:a > T|a ← 2 · {a}.|a ← {a} + {T}.}", "Çıktı {x}."],
          ["Decision: {a} > {T} is {if:a > T|true, so the yes branch is taken.|false, so the no branch is taken.}", "{if:a > T|a ← 2 · {a}.|a ← {a} + {T}.}", "The output is {x}."],
          ["Entscheidung: {a} > {T} ist {if:a > T|wahr; der Ja-Zweig wird genommen.|falsch; der Nein-Zweig wird genommen.}", "{if:a > T|a ← 2 · {a}.|a ← {a} + {T}.}", "Die Ausgabe ist {x}."])),
      K({ a: { min: 1, max: 10 }, d: { min: 2, max: 9 }, kk: { min: 2, max: 10 }, u: { min: 1, max: 9 }, H: "a + d * (kk - 1) + u", x: "kk", d1: "kk + 1", d2: "kk - 1", d3: "a + d * kk", d4: "H - a" }, ["u <= d"],
        T("Şekildeki akış şeması çalıştırıldığında çıktı kaç olur?",
          "What is the output when the flowchart in the figure runs?",
          "Welche Ausgabe liefert das Flussdiagramm der Abbildung?"),
        S(["Her dönüşte a değeri {d} artar, n bir artar.", "{=kk-1} dönüşten sonra a = {=a+d*(kk-1)}, bu {H} sayısından küçüktür; {kk}. dönüşte a = {=a+d*kk} olur.", "a ≥ {H} sağlandığında n = {x}; çıktı {x}."],
          ["Each round adds {d} to a and 1 to n.", "After {=kk-1} rounds a = {=a+d*(kk-1)}, less than {H}; in round {kk} a becomes {=a+d*kk}.", "When a ≥ {H} holds, n = {x}; the output is {x}."],
          ["Jede Runde addiert {d} zu a und 1 zu n.", "Nach {=kk-1} Runden ist a = {=a+d*(kk-1)}, kleiner als {H}; in Runde {kk} wird a = {=a+d*kk}.", "Sobald a ≥ {H} gilt, ist n = {x}; Ausgabe {x}."])),
      K({ a: { min: 1, max: 30 }, b: { min: 1, max: 30 }, x: "2 * max(a, b) - min(a, b)", d1: "2 * min(a, b) - max(a, b)", d2: "a + b", d3: "max(a, b)", d4: "max(a, b) - min(a, b)" }, ["a != b"],
        T("Şekildeki akış şemasına a = {a} ve b = {b} girilirse çıktı kaç olur?",
          "If a = {a} and b = {b} are entered into the flowchart in the figure, what is the output?",
          "Welche Ausgabe liefert das Flussdiagramm der Abbildung für a = {a} und b = {b}?"),
        S(["{if:a > b|{a} > {b} doğrudur; değerler yer değiştirmez.|{a} > {b} yanlıştır; a ile b yer değiştirir: a = {b}, b = {a}.}", "Artık a büyük sayıdır: c ← 2 · {=max(a,b)} − {=min(a,b)}.", "Çıktı {x}."],
          ["{if:a > b|{a} > {b} is true; nothing is swapped.|{a} > {b} is false; a and b swap: a = {b}, b = {a}.}", "Now a is the larger number: c ← 2 · {=max(a,b)} − {=min(a,b)}.", "The output is {x}."],
          ["{if:a > b|{a} > {b} ist wahr; nichts wird getauscht.|{a} > {b} ist falsch; a und b tauschen: a = {b}, b = {a}.}", "Jetzt ist a die größere Zahl: c ← 2 · {=max(a,b)} − {=min(a,b)}.", "Die Ausgabe ist {x}."])),
    ],
  });

  // ---------- 3) Listeye kural uygulama ----------
  const LV = { l1: { min: 1, max: 30 }, l2: { min: 1, max: 30 }, l3: { min: 1, max: 30 }, l4: { min: 1, max: 30 }, l5: { min: 1, max: 30 }, l6: { min: 1, max: 30 }, l7: { min: 1, max: 30 }, l8: { min: 1, max: 30 } };
  const TOP8 = (g) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => g(i)).join(" + ");
  add({
    id: "mat-9-liste-kural-kolay", topic: "mat-mantik", level: 1,
    ...K({ ...LV, a: { min: 1, max: 9 }, x: TOP8((i) => `if((l${i} + a) % 2 == 0, 1, 0)`), d1: "8 - x", d2: "x + 1", d3: "x - 1", d4: "8" }, [],
      T("Şekildeki listede bulunan her sayıya {a} ekleniyor. Elde edilen yeni listede kaç çift sayı vardır?",
        "{a} is added to every number in the list of the figure. How many even numbers are in the new list?",
        "Zu jeder Zahl der Liste in der Abbildung wird {a} addiert. Wie viele gerade Zahlen enthält die neue Liste?"),
      S(["{if:a % 2 == 0|{a} çift olduğundan sayıların tekliği çiftliği değişmez.|{a} tek olduğundan her sayının tekliği çiftliği değişir.}", "{if:a % 2 == 0|Yeni listedeki çift sayılar, listedeki çift sayılardır.|Yeni listedeki çift sayılar, listedeki tek sayılardan gelir.}", "Bunlar {x} tanedir."],
        ["{if:a % 2 == 0|{a} is even, so each number keeps its parity.|{a} is odd, so each number changes parity.}", "{if:a % 2 == 0|The even numbers of the new list come from the even ones.|The even numbers of the new list come from the odd ones.}", "There are {x} of them."],
        ["{if:a % 2 == 0|{a} ist gerade, die Parität bleibt.|{a} ist ungerade, die Parität wechselt.}", "{if:a % 2 == 0|Die geraden Zahlen der neuen Liste kommen von den geraden.|Die geraden Zahlen der neuen Liste kommen von den ungeraden.}", "Das sind {x}."])),
    // Kurgular: eklemeden sonra çift sayılar, tek sıradakilerin toplamı, en büyük ile en küçüğün farkı, öncekinden büyük olanları sayma, bölünenlerin toplamı
    scenarios: [
      {},
      K({ ...LV, x: "l1 + l3 + l5 + l7", d1: "l2 + l4 + l6 + l8", d2: "l1 + l2 + l3 + l4", d3: "l1 + l3 + l5", d4: "x + l8" }, [],
        T("Şekildeki listede soldan 1., 3., 5. ve 7. sıradaki sayılar toplanıyor. Toplam kaçtır?",
          "In the list of the figure, the numbers in positions 1, 3, 5 and 7 from the left are added. What is the sum?",
          "In der Liste der Abbildung werden die Zahlen an den Stellen 1, 3, 5 und 7 von links addiert. Wie groß ist die Summe?"),
        S(["1. sıradaki {l1}, 3. sıradaki {l3}, 5. sıradaki {l5}, 7. sıradaki {l7} sayısıdır.", "{l1} + {l3} + {l5} + {l7}.", "= {x}."],
          ["Position 1 holds {l1}, position 3 {l3}, position 5 {l5}, position 7 {l7}.", "{l1} + {l3} + {l5} + {l7}.", "= {x}."],
          ["An Stelle 1 steht {l1}, an Stelle 3 {l3}, an Stelle 5 {l5}, an Stelle 7 {l7}.", "{l1} + {l3} + {l5} + {l7}.", "= {x}."])),
      K({ ...LV, mx: "max(l1, l2, l3, l4, l5, l6, l7, l8)", mn: "min(l1, l2, l3, l4, l5, l6, l7, l8)", x: "mx - mn", d1: "mx", d2: "mn", d3: "mx + mn", d4: "abs(l8 - l1)" }, [],
        T("Bir öğrencinin 8 gün boyunca attığı günlük adım sayıları (bin olarak) şekildeki listede verilmiştir. Bir algoritma listeyi tarayıp en büyük ve en küçük değeri buluyor ve farklarını yazıyor. Algoritma hangi sayıyı yazar?",
          "The figure lists a student's daily steps (in thousands) over 8 days. An algorithm scans the list, finds the largest and the smallest value and prints their difference. Which number does it print?",
          "Die Abbildung zeigt die täglichen Schritte (in Tausend) einer lernenden Person an 8 Tagen. Ein Algorithmus sucht den größten und den kleinsten Wert und gibt die Differenz aus. Welche Zahl gibt er aus?"),
        S(["Liste baştan sona taranınca en büyük değer {mx} bulunur.", "En küçük değer {mn} bulunur.", "Fark {mx} − {mn} = {x}."],
          ["Scanning the list gives the largest value {mx}.", "The smallest value is {mn}.", "The difference is {mx} − {mn} = {x}."],
          ["Beim Durchlaufen ergibt sich der größte Wert {mx}.", "Der kleinste Wert ist {mn}.", "Die Differenz ist {mx} − {mn} = {x}."])),
      K({ ...LV, x: [2, 3, 4, 5, 6, 7, 8].map((i) => `if(l${i} > l${i - 1}, 1, 0)`).join(" + "), d1: "7 - x", d2: "x + 1", d3: "x - 1", d4: "8 - x" }, [],
        T("Şekildeki liste soldan sağa taranıyor. 2. sayıdan başlayarak her sayı kendinden hemen önceki sayıdan büyükse sayaç 1 artırılıyor. Tarama bitince sayaç kaç olur?",
          "The list in the figure is scanned from left to right. From the 2nd number on, the counter goes up by 1 whenever a number is greater than the one just before it. What is the counter at the end?",
          "Die Liste der Abbildung wird von links nach rechts durchlaufen. Ab der 2. Zahl steigt der Zähler um 1, wenn eine Zahl größer als die direkt davor ist. Welchen Wert hat der Zähler am Ende?"),
        S(["Ardışık 7 çift karşılaştırılır: ({l1}, {l2}), ({l2}, {l3}), …, ({l7}, {l8}).", "Sağdaki sayının büyük olduğu çiftler sayılır.", "Sayaç {x} olur."],
          ["Compare the 7 neighbouring pairs: ({l1}, {l2}), ({l2}, {l3}), …, ({l7}, {l8}).", "Count the pairs whose right number is larger.", "The counter ends at {x}."],
          ["Die 7 Nachbarpaare vergleichen: ({l1}, {l2}), ({l2}, {l3}), …, ({l7}, {l8}).", "Paare zählen, deren rechte Zahl größer ist.", "Der Zähler steht am Ende bei {x}."])),
      K({ ...LV, k: { min: 3, max: 5 }, x: TOP8((i) => `if(l${i} % k == 0, l${i}, 0)`), d1: TOP8((i) => `if(l${i} % k == 0, 1, 0)`), d2: "x + k", d3: "l1 + l2 + l3 + l4 + l5 + l6 + l7 + l8 - x", d4: "x - k" }, [],
        T("Şekildeki listede {k} ile tam bölünen sayılar seçilip toplanıyor. Toplam kaçtır?",
          "In the list of the figure, the numbers divisible by {k} are picked and added. What is the sum?",
          "In der Liste der Abbildung werden die durch {k} teilbaren Zahlen ausgewählt und addiert. Wie groß ist die Summe?"),
        S(["Her sayının {k} ile bölümünden kalana bakılır; kalanı 0 olanlar seçilir.", "Seçilen sayılar {=d1} tanedir.", "Toplamları {x}."],
          ["Check each number's remainder on division by {k}; pick those with remainder 0.", "{=d1} numbers are picked.", "Their sum is {x}."],
          ["Bei jeder Zahl den Rest bei Division durch {k} prüfen; die mit Rest 0 auswählen.", "Ausgewählt werden {=d1} Zahlen.", "Ihre Summe ist {x}."])),
    ],
  });
})();
