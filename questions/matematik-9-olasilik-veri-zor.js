// MATEMATİK · 9. sınıf, olasılık ve veri (şekilli): iki aşamalı deneyler, iki grubun verilerini karşılaştırma ve
// açık uçlu veriye dayalı karar soruları (#306). Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler
// bu proje için özgün yazılmıştır; tools/solvers-matematik-9-olasilik-veri-zor.js sonuçları tek tek sayarak ve
// verileri kurup sıralayarak bağımsız hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, answer, text, solution, ...(extra || {}) });
  const kismi = (...t) => [{ points: 1, text: L3(...t) }];
  const metin = (text, model, rubrik) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubrik.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const giris = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });

  // ---------- 7) İki aşamalı olasılık ----------
  const cark = (f, s, cx, cy, r, n, ad) => {
    s.add(f.circle(cx, cy, r, "obj"));
    for (let i = 0; i < n; i++) {
      const t = (2 * Math.PI * i) / n - Math.PI / 2, m = t + Math.PI / n;
      s.add(f.line(cx, cy, cx + r * Math.cos(t), cy + r * Math.sin(t), "thin"), f.text(cx + 0.7 * r * Math.cos(m), cy + 0.7 * r * Math.sin(m), f.n(i + 1), { size: 11 }));
    }
    s.add(f.circle(cx, cy, 3, "dot"), f.text(cx, cy + r + 14, ad, { size: 12, cls: "b" }));
  };
  const torba = (f, s, x, y, r, m, ad) => {
    s.add(f.rect(x, y, 100, 80, "ln", 10), f.text(x + 50, y + 94, ad, { size: 12, cls: "b" }));
    const hepsi = [...Array(r).fill(L(f, "K", "R", "R")), ...Array(m).fill(L(f, "M", "B", "B"))];
    hepsi.forEach((h, i) => { const cx = x + 16 + (i % 4) * 23, cy = y + 16 + Math.floor(i / 4) * 24; s.add(f.circle(cx, cy, 10, h === L(f, "K", "R", "R") ? "obj" : "liq"), f.circle(cx, cy, 10, "ln"), f.text(cx, cy, h, { size: 11 })); });
  };
  SEKIL["mat-9-olasilik-agac-zor"] = [
    (v, f) => {
      const s = f.svg(320, 176);
      cark(f, s, 86, 78, 66, v.m, L(f, "1. çark", "Spinner 1", "Rad 1"));
      cark(f, s, 234, 78, 66, v.n, L(f, "2. çark", "Spinner 2", "Rad 2"));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 176);
      torba(f, s, 30, 62, v.r1, v.b1, L(f, "1. torba (yazı)", "Bag 1 (heads)", "Beutel 1 (Kopf)"));
      torba(f, s, 190, 62, v.r2, v.b2, L(f, "2. torba (tura)", "Bag 2 (tails)", "Beutel 2 (Zahl)"));
      s.add(f.circle(160, 26, 22, "obj"), f.text(160, 26, L(f, "Para", "Coin", "Münze"), { size: 10, cls: "b" }), f.line(139, 34, 90, 58, "dash"), f.line(181, 34, 230, 58, "dash"));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 224), c = 180 / v.n, x0 = 100, y0 = 34;
      for (let i = 0; i <= v.n; i++) s.add(f.line(x0 + i * c, y0, x0 + i * c, y0 + 180, "thin"), f.line(x0, y0 + i * c, x0 + 180, y0 + i * c, "thin"));
      for (let i = 1; i <= v.n; i++) s.add(f.text(x0 + (i - 0.5) * c, y0 - 8, f.n(i), { size: 9 }), f.text(x0 - 8, y0 + (i - 0.5) * c, f.n(i), { size: 9 }));
      s.add(f.text(x0 + 90, 10, L(f, "1. zar", "Die 1", "Würfel 1"), { size: 11, cls: "b" }), f.text(x0 - 22, y0 + 90, L(f, "2. zar", "Die 2", "Würfel 2"), { size: 11, cls: "b", a: "end" }));
      return s;
    },
    (v, f) => {
      const sat = Math.ceil(v.n / 6), s = f.svg(320, sat * 56 + 28);
      for (let i = 0; i < v.n; i++) {
        const x = 16 + (i % 6) * 50, y = 6 + Math.floor(i / 6) * 56;
        s.add(f.rect(x, y, 36, 46, "obj", 5), f.text(x + 18, y + 23, f.n(i + 1), { size: 14, cls: "b" }));
      }
      s.add(f.text(160, sat * 56 + 16, L(f, "Geri koymadan iki kart", "Two cards without replacement", "Zwei Karten ohne Zurücklegen"), { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 190), c = 56, x0 = 70, y0 = 150;
      for (let i = 0; i < 3; i++) s.add(f.line(x0 + i * c, y0, x0 + i * c, y0 - 2 * c, "grid"), f.line(x0, y0 - i * c, x0 + 2 * c, y0 - i * c, "grid"));
      s.add(f.circle(x0, y0, 5, "dot"), f.circle(x0 + c, y0 - c, 5, "obj"));
      s.add(f.text(x0 - 10, y0 + 12, L(f, "Başlangıç", "Start", "Start"), { size: 11 }), et(f, x0 + c + 8, y0 - c - 12, "P", { a: "start", cls: "b" }));
      s.add(f.arrow(228, 60, 268, 60, "ln"), f.arrow(228, 120, 228, 80, "ln"));
      s.add(f.text(248, 46, "≤ " + f.n(v.k), { size: 12 }), f.text(240, 100, "> " + f.n(v.k), { size: 12, a: "start" }));
      s.add(f.text(160, 180, L(f, "Zar yüz sayısı: ", "Faces of the die: ", "Würfelflächen: ") + f.n(v.n), { size: 12 }));
      return s;
    },
  ];
  add({
    id: "mat-9-olasilik-agac-zor", level: 3, topic: "mat-olasilik", kesir: true,
    ...K({ m: { min: 3, max: 10 }, n: { min: 3, max: 10 }, x: "1 - ceil(m / 2) * ceil(n / 2) / (m * n)", d1: "ceil(m / 2) * ceil(n / 2) / (m * n)", d2: "floor(m / 2) * floor(n / 2) / (m * n)", d3: "floor(m / 2) / m + floor(n / 2) / n", d4: "floor((m + n) / 2) / (m + n)" }, ["d3 < 1"],
      T("Birinci çark 1'den {m} sayısına, ikinci çark 1'den {n} sayısına kadar numaralanmış eş dilimlerden oluşuyor (şekil). İki çark birlikte çevrildiğinde gelen sayıların çarpımının çift olma olasılığı kaçtır?",
        "Spinner 1 has equal sectors numbered 1 to {m} and spinner 2 sectors numbered 1 to {n} (figure). Both are spun. What is the probability that the product of the two numbers is even?",
        "Rad 1 hat gleich große Felder mit den Zahlen 1 bis {m}, Rad 2 mit den Zahlen 1 bis {n} (Abbildung). Beide werden gedreht. Wie groß ist die Wahrscheinlichkeit, dass das Produkt der Zahlen gerade ist?"),
      T(["Örnek uzay {m} · {n} = {=m*n} eş olasılıklı ikiliden oluşur.", "Çarpım yalnız iki sayı da tek iken tektir: {=ceil(m/2)} · {=ceil(n/2)} = {=ceil(m/2)*ceil(n/2)} ikili.", "İstenen olasılık 1 − {=ceil(m/2)*ceil(n/2)/(m*n):k} = {=x:k}."],
        ["The sample space has {m} · {n} = {=m*n} equally likely pairs.", "The product is odd only if both are odd: {=ceil(m/2)} · {=ceil(n/2)} = {=ceil(m/2)*ceil(n/2)} pairs.", "So the probability is 1 − {=ceil(m/2)*ceil(n/2)/(m*n):k} = {=x:k}."],
        ["Der Ergebnisraum hat {m} · {n} = {=m*n} gleich wahrscheinliche Paare.", "Das Produkt ist nur ungerade, wenn beide ungerade sind: {=ceil(m/2)} · {=ceil(n/2)} = {=ceil(m/2)*ceil(n/2)} Paare.", "Also 1 − {=ceil(m/2)*ceil(n/2)/(m*n):k} = {=x:k}."])),
    // Kurgular: iki çarkın çarpımı, madeni para + iki torba, iki zarın farkı, kart toplamı (geri koymadan), ızgarada iki adım
    scenarios: [
      {},
      K({ r1: { min: 1, max: 5 }, b1: { min: 1, max: 5 }, r2: { min: 1, max: 5 }, b2: { min: 1, max: 5 }, x: "(r1 / (r1 + b1) + r2 / (r2 + b2)) / 2", d1: "(r1 + r2) / (r1 + b1 + r2 + b2)", d2: "r1 / (r1 + b1) + r2 / (r2 + b2)", d3: "r1 / (r1 + b1) * r2 / (r2 + b2)", d4: "r1 / (r1 + b1) / 2" }, ["r1 + b1 <= 8", "r2 + b2 <= 8", "d2 < 1"],
        T("Bir madeni para atılıyor; yazı gelirse 1. torbadan, tura gelirse 2. torbadan rastgele bir bilye çekiliyor. 1. torbada {r1} kırmızı, {b1} mavi; 2. torbada {r2} kırmızı, {b2} mavi bilye vardır (şekil). Çekilen bilyenin kırmızı olma olasılığı kaçtır?",
          "A coin is tossed; on heads a marble is drawn from bag 1, on tails from bag 2. Bag 1 holds {r1} red and {b1} blue marbles, bag 2 holds {r2} red and {b2} blue (figure). What is the probability of drawing a red marble?",
          "Eine Münze wird geworfen; bei Kopf zieht man eine Murmel aus Beutel 1, bei Zahl aus Beutel 2. Beutel 1 enthält {r1} rote und {b1} blaue, Beutel 2 {r2} rote und {b2} blaue Murmeln (Abbildung). Wie groß ist die Wahrscheinlichkeit für Rot?"),
        T(["Her torbanın seçilme olasılığı 1/2'dir.", "Yazı ve kırmızı: 1/2 · {=r1/(r1+b1):k}; tura ve kırmızı: 1/2 · {=r2/(r2+b2):k}.", "Toplam olasılık {=x:k}."],
          ["Each bag is chosen with probability 1/2.", "Heads and red: 1/2 · {=r1/(r1+b1):k}; tails and red: 1/2 · {=r2/(r2+b2):k}.", "Total {=x:k}."],
          ["Jeder Beutel wird mit Wahrscheinlichkeit 1/2 gewählt.", "Kopf und Rot: 1/2 · {=r1/(r1+b1):k}; Zahl und Rot: 1/2 · {=r2/(r2+b2):k}.", "Zusammen {=x:k}."])),
      K({ i: { min: 1, max: 5 }, n: "pick(i, 4, 6, 8, 10, 12)", k: { min: 1, max: "n - 1" }, x: "(n - k) * (n - k + 1) / (n * n)", d1: "(n - k) * (n - k + 1) / (2 * n * n)", d2: "1 - (n - k) * (n - k + 1) / (n * n)", d3: "(n - k) * (n - k + 1) / (n * (n - 1))", d4: "(n - k) * (n - k + 1) / (n * (n + 1))" }, [],
        T("Yüzleri 1'den {n} sayısına kadar numaralanmış iki zar birlikte atılıyor (şekil: örnek uzay tablosu). Üste gelen sayıların farkının mutlak değerinin en az {k} olma olasılığı kaçtır?",
          "Two dice, each numbered 1 to {n}, are rolled together (figure: sample space grid). What is the probability that the absolute difference of the numbers is at least {k}?",
          "Zwei Würfel mit den Zahlen 1 bis {n} werden zusammen geworfen (Abbildung: Ergebnisraum). Wie groß ist die Wahrscheinlichkeit, dass der Betrag der Differenz mindestens {k} ist?"),
        T(["Örnek uzayda {n} · {n} = {=n*n} eş olasılıklı sonuç vardır.", "Farkı en az {k} olan sıralı ikililer: {=(n-k)*(n-k+1)} tanedir (her iki sıra birlikte).", "Olasılık {=(n-k)*(n-k+1)} / {=n*n} = {=x:k}."],
          ["The sample space has {n} · {n} = {=n*n} equally likely outcomes.", "Ordered pairs with difference at least {k}: {=(n-k)*(n-k+1)} (both orders counted).", "Probability {=(n-k)*(n-k+1)} / {=n*n} = {=x:k}."],
          ["Der Ergebnisraum hat {n} · {n} = {=n*n} gleich wahrscheinliche Ergebnisse.", "Geordnete Paare mit Differenz mindestens {k}: {=(n-k)*(n-k+1)} (beide Reihenfolgen).", "Wahrscheinlichkeit {=(n-k)*(n-k+1)} / {=n*n} = {=x:k}."])),
      K({ n: { min: 5, max: 14 }, t: { min: 5, max: "n + 1" }, c: "floor((t - 1) * (t - 1) / 4)", x: "c / (n * (n - 1) / 2)", d1: "t * (t - 1) / 2 / (n * n)", d2: "1 - c / (n * (n - 1) / 2)", d3: "floor((t - 2) * (t - 2) / 4) / (n * (n - 1) / 2)", d4: "(t - 1) / (n * (n - 1) / 2)" }, ["d1 < 1", "d4 < 1"],
        T("Üzerlerinde 1'den {n} sayısına kadar sayılar yazılı kartlar arasından geri koymadan rastgele iki kart çekiliyor (şekil). Kartlardaki sayıların toplamının {t} sayısından büyük olmama olasılığı kaçtır?",
          "Two cards are drawn at random without replacement from cards numbered 1 to {n} (figure). What is the probability that the sum of the numbers is at most {t}?",
          "Aus Karten mit den Zahlen 1 bis {n} werden zufällig zwei Karten ohne Zurücklegen gezogen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass die Summe höchstens {t} ist?"),
        T(["Sıra önemsiz alınırsa {n} karttan {=n*(n-1)/2} farklı ikili oluşur.", "Toplamı en çok {t} olan ikililer küçük karta göre sayılırsa {c} tanedir.", "Olasılık {c} / {=n*(n-1)/2} = {=x:k}."],
          ["Ignoring order, there are {=n*(n-1)/2} pairs.", "Counting by the smaller card, {c} pairs have sum at most {t}.", "Probability {c} / {=n*(n-1)/2} = {=x:k}."],
          ["Ohne Reihenfolge gibt es {=n*(n-1)/2} Paare.", "Nach der kleineren Karte gezählt haben {c} Paare eine Summe von höchstens {t}.", "Wahrscheinlichkeit {c} / {=n*(n-1)/2} = {=x:k}."])),
      K({ i: { min: 1, max: 5 }, n: "pick(i, 4, 6, 8, 10, 12)", k: { min: 1, max: "n - 1" }, x: "2 * k * (n - k) / (n * n)", d1: "k * (n - k) / (n * n)", d2: "k * k / (n * n)", d3: "1 - 2 * k * (n - k) / (n * n)", d4: "(n - k) * (n - k) / (n * n)" }, [],
        T("Bir piyon, yüzleri 1'den {n} sayısına kadar numaralanmış bir zar atışıyla ilerliyor: {k} ya da daha küçük gelirse bir birim sağa, daha büyük gelirse bir birim yukarı gider (şekil). İki atış sonunda piyonun P noktasında olma olasılığı kaçtır?",
          "A token moves according to a die numbered 1 to {n}: if the result is at most {k} it goes one unit right, otherwise one unit up (figure). After two rolls, what is the probability that it is at point P?",
          "Eine Figur zieht nach einem Würfel mit den Zahlen 1 bis {n}: bei höchstens {k} eine Einheit nach rechts, sonst eine nach oben (Abbildung). Wie wahrscheinlich steht sie nach zwei Würfen auf P?"),
        T(["Bir atışta sağa gitme olasılığı {=k/n:k}, yukarı gitme olasılığı {=(n-k)/n:k} olur.", "P için bir sağ bir yukarı gerekir: sağ-yukarı ya da yukarı-sağ.", "Olasılık 2 · {=k/n:k} · {=(n-k)/n:k} = {=x:k}."],
          ["One roll moves right with probability {=k/n:k} and up with {=(n-k)/n:k}.", "P needs one right and one up: right-up or up-right.", "Probability 2 · {=k/n:k} · {=(n-k)/n:k} = {=x:k}."],
          ["Ein Wurf führt mit {=k/n:k} nach rechts und mit {=(n-k)/n:k} nach oben.", "Für P braucht man einmal rechts und einmal oben: rechts-oben oder oben-rechts.", "Wahrscheinlichkeit 2 · {=k/n:k} · {=(n-k)/n:k} = {=x:k}."])),
    ],
  });

  // ---------- 8) İki grubun verisini karşılaştırma ----------
  const noktalar = (f, s, y, vals, lo, hi, ad) => {
    const X = (v) => 30 + (270 * (v - lo)) / (hi - lo), say = {};
    s.add(f.arrow(20, y, 308, y, "thin", 6), f.text(12, y - 34, ad, { size: 12, cls: "b", a: "start" }));
    for (const v of vals) { say[v] = (say[v] || 0) + 1; s.add(f.circle(X(v), y - 9 * say[v], 4, "dot")); }
    for (let v = lo; v <= hi; v++) { s.add(f.line(X(v), y - 3, X(v), y + 3, "thin")); if ((v - lo) % 2 === 0) s.add(f.text(X(v), y + 13, f.n(v), { size: 10 })); }
  };
  const kutu = (f, s, y, q, lo, hi, ad) => {
    const X = (v) => 24 + (272 * (v - lo)) / (hi - lo);
    s.add(f.text(8, y - 26, ad, { size: 12, cls: "b", a: "start" }), f.line(X(q[0]), y, X(q[1]), y, "ln"), f.line(X(q[3]), y, X(q[4]), y, "ln"));
    s.add(f.rect(X(q[1]), y - 14, X(q[3]) - X(q[1]), 28, "obj"), f.line(X(q[2]), y - 14, X(q[2]), y + 14, "ln thick"), f.line(X(q[0]), y - 8, X(q[0]), y + 8, "ln"), f.line(X(q[4]), y - 8, X(q[4]), y + 8, "ln"));
    q.forEach((v, i) => s.add(f.text(X(v), y + 26, f.n(v), { size: 11 })));
  };
  const sirali = (v) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => v["v" + i]);
  SEKIL["mat-9-veri-karsilastirma"] = [
    (v, f) => {
      const t = sirali(v), s = f.svg(320, 190), lo = v.v1 - (v.v1 % 2), hi = v.v10 + (v.v10 % 2);
      noktalar(f, s, 68, [t[0], t[1], t[3], t[4], t[6]], lo, hi, L(f, "A grubu", "Group A", "Gruppe A"));
      noktalar(f, s, 156, [t[2], t[5], t[7], t[8], t[9]], lo, hi, L(f, "B grubu", "Group B", "Gruppe B"));
      return s;
    },
    (v, f) => {
      const d = [v.m, v.m - v.q, v.H, v.m + v.r, v.m - v.p, v.m + v.q + v.p - v.r], s = f.svg(320, 196), k = 130 / v.H;
      s.add(f.line(20, 160, 305, 160, "ln"));
      d.forEach((h, i) => { const x = 34 + i * 46; s.add(f.rect(x, 160 - k * h, 26, k * h, i === 2 ? "liq" : "obj"), f.text(x + 13, 160 - k * h - 9, f.n(h), { size: 12 }), f.text(x + 13, 174, "ABCDEF"[i], { size: 12, cls: "b" })); });
      s.add(f.text(160, 190, L(f, "Altı koşucunun süreleri (sn)", "Times of six runners (s)", "Zeiten von sechs Läufern (s)"), { size: 12 }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 200), lo = Math.min(v.a0, v.b0) - 2, hi = Math.max(v.a4, v.b4) + 2;
      kutu(f, s, 48, [v.a0, v.a1, v.a2, v.a3, v.a4], lo, hi, L(f, "A sınıfı", "Class A", "Klasse A"));
      kutu(f, s, 140, [v.b0, v.b1, v.b2, v.b3, v.b4], lo, hi, L(f, "B sınıfı", "Class B", "Klasse B"));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 100);
      s.add(f.table(20, 8, [70, 72, 72, 68], 28, [
        ["", L(f, "1. yazılı", "Exam 1", "Test 1"), L(f, "2. yazılı", "Exam 2", "Test 2"), L(f, "Perf.", "Perf.", "Leist.")],
        ["Ali", f.n(v.a), f.n(v.b), f.n(v.c)],
        ["Ece", f.n(v.d), f.n(v.e), "?"],
      ]));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 180), mx = Math.max(v.a1, v.a2, v.a3, v.a4, v.b1, v.b2, v.b3, v.b4), k = 90 / mx;
      [[[v.a1, v.a2, v.a3, v.a4], 14, "A"], [[v.b1, v.b2, v.b3, v.b4], 174, "B"]].forEach(([h, x0, ad]) => {
        s.add(f.line(x0, 130, x0 + 136, 130, "ln"), f.text(x0 + 68, 14, ad + L(f, " sınıfı", " class", " Klasse"), { size: 12, cls: "b" }));
        h.forEach((c, i) => { const x = x0 + 8 + i * 30; s.add(f.rect(x, 130 - k * c, 30, k * c, "liq"), f.rect(x, 130 - k * c, 30, k * c, "ln"), f.text(x + 15, 130 - k * c - 9, f.n(c), { size: 11 })); });
        for (let i = 0; i <= 4; i++) s.add(f.text(x0 + 8 + i * 30, 144, f.n(10 * i), { size: 11 }));
      });
      s.add(f.text(160, 168, L(f, "Okuma süresi (dakika)", "Reading time (minutes)", "Lesezeit (Minuten)"), { size: 12 }));
      return s;
    },
  ];
  const sira = {}; for (let i = 2; i <= 10; i++) sira["v" + i] = `v${i - 1} + e${i - 1}`;
  const artis = {}; for (let i = 1; i <= 9; i++) artis["e" + i] = { min: 1, max: 2 };
  add({
    id: "mat-9-veri-karsilastirma", level: 3, topic: "mat-veri",
    ...K({ v1: { min: 3, max: 9 }, ...artis, ...sira, x: "(v5 + v6) / 2 - v4", d1: "(v8 - v4) / 2", d2: "v8 - v4", d3: "v6 - v4", d4: "v5 - v4" }, ["v10 <= v1 + 16"],
      T("İki grubun beşer öğrencisinin çözdüğü bulmaca sayıları nokta grafikleriyle verilmiştir (şekil). İki grup birleştirildiğinde oluşan 10 verinin ortancası, A grubunun ortancasından kaç fazladır?",
        "The dot plots show the numbers of puzzles solved by five pupils in each of two groups (figure). By how much does the median of all 10 values exceed the median of group A?",
        "Die Punktdiagramme zeigen, wie viele Rätsel je fünf Schüler zweier Gruppen gelöst haben (Abbildung). Um wie viel ist der Median aller 10 Werte größer als der Median der Gruppe A?"),
      T(["A grubunun sıralı verileri: {v1}, {v2}, {v4}, {v5}, {v7}; ortanca {v4}.", "Birleşik 10 verinin ortasındaki iki değer {v5} ve {v6}; ortanca {=(v5+v6)/2:1}.", "Fark {=(v5+v6)/2:1} − {v4} = {=x:1}."],
        ["Group A sorted: {v1}, {v2}, {v4}, {v5}, {v7}; median {v4}.", "The two middle values of all 10 are {v5} and {v6}; median {=(v5+v6)/2:1}.", "Difference {=(v5+v6)/2:1} − {v4} = {=x:1}."],
        ["Gruppe A sortiert: {v1}, {v2}, {v4}, {v5}, {v7}; Median {v4}.", "Die zwei mittleren von 10 Werten sind {v5} und {v6}; Median {=(v5+v6)/2:1}.", "Differenz {=(v5+v6)/2:1} − {v4} = {=x:1}."]), { decimals: 1 }),
    // Kurgular: birleşik ortanca, en büyük değer çıkınca ortalama+ortanca, kutu grafiklerinden çeyrekler açıklığı, ağırlıklı not, histogramdan ortalama farkı
    scenarios: [
      {},
      K({ m: { min: 14, max: 30 }, p: { min: 1, max: 4 }, q: { min: 3, max: 9 }, r: { min: 1, max: 5 }, t: { min: 2, max: 6 }, H: "m + 6 * t", x: "t + r / 2", d1: "t", d2: "r / 2", d3: "t + r", d4: "6 * t / 5 + r / 2" }, ["q > p", "2 * r < q + p", "H > m + q + p - r"],
        T("Altı koşucunun yarış süreleri sütun grafiğiyle verilmiştir (şekil). En uzun süreyi yapan koşucu yarıştan diskalifiye edilip verisi çıkarılıyor. Kalan verilerin ortalamasındaki ve ortancasındaki azalma miktarlarının toplamı kaç saniyedir?",
          "The bar chart shows the times of six runners (figure). The runner with the longest time is disqualified and removed. What is the sum of the decreases in the mean and in the median, in seconds?",
          "Das Säulendiagramm zeigt die Zeiten von sechs Läufern (Abbildung). Der Läufer mit der längsten Zeit wird disqualifiziert und gestrichen. Wie groß ist die Summe der Abnahmen von Mittelwert und Median in Sekunden?"),
        T(["Altı verinin ortalaması {=m+t}, ortancası {=m+r/2:1}.", "En büyük değer {H} çıkınca ortalama {m}, ortanca {m} olur.", "Azalmalar: {t} + {=r/2:1} = {=x:1} saniye."],
          ["With six values the mean is {=m+t} and the median {=m+r/2:1}.", "Without the largest value {H}, mean and median are both {m}.", "Decreases: {t} + {=r/2:1} = {=x:1} seconds."],
          ["Bei sechs Werten ist der Mittelwert {=m+t}, der Median {=m+r/2:1}.", "Ohne den größten Wert {H} sind beide {m}.", "Abnahmen: {t} + {=r/2:1} = {=x:1} Sekunden."]), { decimals: 1 }),
      K({ a0: { min: 10, max: 18 }, u1: { min: 3, max: 7 }, u2: { min: 4, max: 8 }, u3: { min: 4, max: 8 }, u4: { min: 3, max: 7 }, b0: { min: 10, max: 18 }, w1: { min: 3, max: 7 }, w2: { min: 3, max: 6 }, w3: { min: 3, max: 6 }, w4: { min: 3, max: 7 },
          a1: "a0 + u1", a2: "a1 + u2", a3: "a2 + u3", a4: "a3 + u4", b1: "b0 + w1", b2: "b1 + w2", b3: "b2 + w3", b4: "b3 + w4",
          x: "(a3 - a1) - (b3 - b1)", d1: "abs((a4 - a0) - (b4 - b0))", d2: "abs(a2 - b2)", d3: "(a3 - a1) + (b3 - b1)", d4: "a3 - a1" }, [],
        T("İki sınıfın proje puanları kutu grafikleriyle gösterilmiştir (şekil). Çeyrekler açıklığı büyük olan sınıfın çeyrekler açıklığı, diğerininkinden kaç puan fazladır?",
          "The box plots show the project scores of two classes (figure). By how many points does the larger interquartile range exceed the smaller one?",
          "Die Boxplots zeigen die Projektpunkte zweier Klassen (Abbildung). Um wie viele Punkte ist der größere Quartilsabstand größer als der kleinere?"),
        T(["A sınıfı: {a3} − {a1} = {=a3-a1}.", "B sınıfı: {b3} − {b1} = {=b3-b1}.", "Fark {=a3-a1} − {=b3-b1} = {x}."],
          ["Class A: {a3} − {a1} = {=a3-a1}.", "Class B: {b3} − {b1} = {=b3-b1}.", "Difference {=a3-a1} − {=b3-b1} = {x}."],
          ["Klasse A: {a3} − {a1} = {=a3-a1}.", "Klasse B: {b3} − {b1} = {=b3-b1}.", "Differenz {=a3-a1} − {=b3-b1} = {x}."])),
      K({ c: { min: 55, max: 85 }, d: { min: 55, max: 80 }, e: { min: 55, max: 80 }, i: { min: -3, max: 3 }, j: { min: -3, max: 3 }, a: "d + 4 * i", b: "e + 4 * j", x: "c + 3 * (i + j)", G: "(3 * a + 3 * b + 4 * c) / 10", d1: "c", d2: "G", d3: "a + b + c - d - e", d4: "c - 3 * (i + j)" }, ["i + j != 0", "x <= 100", "x >= 40"],
        T("Bir dersin dönem notunda iki yazılının her biri yüzde 30, performans yüzde 40 ağırlıklıdır. Ali ve Ece'nin puanları tabloda verilmiştir. Ece'nin dönem notunun Ali'nin dönem notuna eşit olması için performans puanı kaç olmalıdır?",
          "In a course each of two exams counts 30 % and performance 40 % of the term mark. The scores of Ali and Ece are in the table. What performance score does Ece need for the same term mark as Ali?",
          "In einem Fach zählen zwei Klassenarbeiten je 30 % und die Leistung 40 % der Note. Die Punkte von Ali und Ece stehen in der Tabelle. Welche Leistungspunkte braucht Ece für dieselbe Note wie Ali?"),
        T(["Ali'nin notu 0,3 · {a} + 0,3 · {b} + 0,4 · {c} = {=G:1}.", "Ece için 0,3 · {d} + 0,3 · {e} + 0,4y = {=G:1}.", "y = {x}."],
          ["Ali's mark: 0.3 · {a} + 0.3 · {b} + 0.4 · {c} = {=G:1}.", "For Ece: 0.3 · {d} + 0.3 · {e} + 0.4y = {=G:1}.", "y = {x}."],
          ["Alis Note: 0,3 · {a} + 0,3 · {b} + 0,4 · {c} = {=G:1}.", "Für Ece: 0,3 · {d} + 0,3 · {e} + 0,4y = {=G:1}.", "y = {x}."]), { decimals: 1 }),
      K({ a1: { min: 1, max: 4 }, a2: { min: 1, max: 4 }, a3: { min: 1, max: 4 }, a4: "10 - a1 - a2 - a3", b1: { min: 1, max: 7 }, b2: { min: 1, max: 7 }, b3: { min: 1, max: 7 }, b4: "20 - b1 - b2 - b3",
          SA: "5 * a1 + 15 * a2 + 25 * a3 + 35 * a4", SB: "5 * b1 + 15 * b2 + 25 * b3 + 35 * b4", x: "SB / 20 - SA / 10", d1: "(SB - SA) / 10", d2: "(SB - SA) / 4", d3: "SB / 20", d4: "SB / 20 - SA / 10 + 5" }, ["a4 >= 1", "a4 <= 5", "b4 >= 1", "b4 <= 9", "x >= 1"],
        T("İki sınıftaki öğrencilerin günlük kitap okuma süreleri histogramlarla verilmiştir (şekil). Grup orta noktaları kullanılarak hesaplanan yaklaşık ortalamaya göre B sınıfının ortalaması A sınıfınınkinden kaç dakika fazladır?",
          "The histograms show the daily reading times in two classes (figure). Using class midpoints, by how many minutes does the approximate mean of class B exceed that of class A?",
          "Die Histogramme zeigen die täglichen Lesezeiten zweier Klassen (Abbildung). Um wie viele Minuten ist der mit den Klassenmitten geschätzte Mittelwert von Klasse B größer als der von A?"),
        T(["A: (5·{a1} + 15·{a2} + 25·{a3} + 35·{a4}) / 10 = {=SA/10:1} dk.", "B: (5·{b1} + 15·{b2} + 25·{b3} + 35·{b4}) / 20 = {=SB/20:2} dk.", "Fark {=SB/20:2} − {=SA/10:1} = {=x:2} dk."],
          ["A: (5·{a1} + 15·{a2} + 25·{a3} + 35·{a4}) / 10 = {=SA/10:1} min.", "B: (5·{b1} + 15·{b2} + 25·{b3} + 35·{b4}) / 20 = {=SB/20:2} min.", "Difference {=SB/20:2} − {=SA/10:1} = {=x:2} min."],
          ["A: (5·{a1} + 15·{a2} + 25·{a3} + 35·{a4}) / 10 = {=SA/10:1} min.", "B: (5·{b1} + 15·{b2} + 25·{b3} + 35·{b4}) / 20 = {=SB/20:2} min.", "Differenz {=SB/20:2} − {=SA/10:1} = {=x:2} min."]), { decimals: 2 }),
    ],
  });

  // ---------- 9) Açık uçlu: veriye dayalı karar ----------
  const ort = (ad, liste) => L3("Ortalama: (" + liste.tr + ") / " + liste.n + " = " + ad + ".", "Mean: (" + liste.tr + ") / " + liste.n + " = " + ad + ".", "Mittelwert: (" + liste.tr + ") / " + liste.n + " = " + ad + ".");
  const liste = (...e) => ({ tr: e.join(" + "), n: e.length });
  const sapma = (ad) => L3("Sapmaların kareleri toplanıp (5 − 1) sayısına bölünür: varyans {=" + ad + "*" + ad + "}; standart sapma {" + ad + "}.", "Sum of squared deviations divided by (5 − 1): variance {=" + ad + "*" + ad + "}, standard deviation {" + ad + "}.", "Summe der quadrierten Abweichungen durch (5 − 1): Varianz {=" + ad + "*" + ad + "}, Standardabweichung {" + ad + "}.");

  // k1: iki sporcu (aynı ortalama, farklı yayılım)
  const spVars = { m: { min: 16, max: 26 }, a: { min: 1, max: 3 }, b: { min: 5, max: 8 } };
  const spA = ["{=m+a}", "{=m-a}", "{m}", "{=m+a}", "{=m-a}"], spB = ["{=m-b}", "{=m+b}", "{m}", "{=m-b}", "{=m+b}"];
  const spParts = [
    num(2, "m", L3("A oyuncusunun ortalama sayısı kaçtır?", "What is player A's mean score?", "Wie groß ist der Mittelwert von Spieler A?"), ort("{m}", liste(...spA))),
    num(2, "a", L3("A oyuncusunun sayılarının standart sapması kaçtır?", "What is the standard deviation of player A's scores?", "Wie groß ist die Standardabweichung von A?"), sapma("a"), { partial: kismi("Sapmaların karelerini doğru yazar.", "Writes the squared deviations correctly.", "Schreibt die quadrierten Abweichungen richtig.") }),
    num(2, "m", L3("B oyuncusunun ortalama sayısı kaçtır?", "What is player B's mean score?", "Wie groß ist der Mittelwert von Spieler B?"), ort("{m}", liste(...spB))),
    num(2, "b", L3("B oyuncusunun sayılarının standart sapması kaçtır?", "What is the standard deviation of player B's scores?", "Wie groß ist die Standardabweichung von B?"), sapma("b")),
    metin(["Her maçta yakın sayı atacak bir oyuncu aranıyor. Hangi oyuncu seçilmelidir? Ölçülere dayanarak gerekçelendiriniz.", "A player who scores a similar number in every match is wanted. Which player should be chosen? Justify with the measures.", "Gesucht ist ein Spieler, der in jedem Spiel ähnlich viele Punkte macht. Wer sollte gewählt werden? Begründe mit den Kennzahlen."],
      ["İki oyuncunun ortalaması aynıdır ({m}). A'nın standart sapması {a}, B'ninki {b} olduğundan A'nın sayıları ortalamaya daha yakındır; yani daha istikrarlıdır. A seçilmelidir.", "Both players have the same mean ({m}). A's standard deviation is {a}, B's is {b}, so A's scores lie closer to the mean and A is more consistent: choose A.", "Beide haben denselben Mittelwert ({m}). Die Standardabweichung ist bei A {a}, bei B {b}, also streut A weniger und ist beständiger: A wählen."],
      [["Ortalamaların eşit olduğunu belirtir.", "States that the means are equal.", "Nennt gleiche Mittelwerte."], ["Küçük standart sapmaya dayanarak A'yı seçer.", "Chooses A because of the smaller standard deviation.", "Wählt A wegen der kleineren Standardabweichung."]]),
  ];
  const spFig = (v, f) => {
    const s = f.svg(320, 100), A = [v.m + v.a, v.m - v.a, v.m, v.m + v.a, v.m - v.a], B = [v.m - v.b, v.m + v.b, v.m, v.m - v.b, v.m + v.b];
    s.add(f.table(10, 8, [70, 46, 46, 46, 46, 46], 28, [[L(f, "Maç", "Match", "Spiel"), "1", "2", "3", "4", "5"], ["A", ...A.map((n) => f.n(n))], ["B", ...B.map((n) => f.n(n))]]));
    return s;
  };

  // k2: iki otobüs hattının gecikmesi (A'da uç değer)
  const otoVars = { p: { min: 2, max: 6 }, j: { min: 1, max: 3 }, hk: { min: 4, max: 8 }, hu: "5 * hk", q: "p + j" };
  const otoA = ["{=p-1}", "{p}", "{p}", "{=p+1}", "{=p+hu}"], otoB = ["{=q-2}", "{=q-1}", "{q}", "{=q+1}", "{=q+2}"];
  const otoParts = [
    num(2, "p + hk", L3("A hattının ortalama gecikmesi kaç dakikadır?", "What is the mean delay of line A, in minutes?", "Wie groß ist die mittlere Verspätung der Linie A in Minuten?"), ort("{=p+hk}", liste(...otoA))),
    num(2, "p", L3("A hattının gecikmelerinin ortancası kaç dakikadır?", "What is the median delay of line A, in minutes?", "Wie groß ist der Median der Verspätungen von A in Minuten?"),
      L3("Sıralı veriler: {=p-1}, {p}, {p}, {=p+1}, {=p+hu}; ortadaki değer {p}.", "Sorted: {=p-1}, {p}, {p}, {=p+1}, {=p+hu}; the middle value is {p}.", "Sortiert: {=p-1}, {p}, {p}, {=p+1}, {=p+hu}; der mittlere Wert ist {p}.")),
    num(2, "q", L3("B hattının ortalama gecikmesi kaç dakikadır?", "What is the mean delay of line B, in minutes?", "Wie groß ist die mittlere Verspätung der Linie B in Minuten?"), ort("{q}", liste(...otoB))),
    num(2, "hu + 1", L3("A hattının gecikmelerinin açıklığı kaç dakikadır?", "What is the range of line A's delays, in minutes?", "Wie groß ist die Spannweite der Verspätungen von A in Minuten?"),
      L3("{=p+hu} − {=p-1} = {=hu+1}.", "{=p+hu} − {=p-1} = {=hu+1}.", "{=p+hu} − {=p-1} = {=hu+1}."), { partial: kismi("En büyük ve en küçük değeri belirler.", "Identifies the largest and smallest values.", "Bestimmt größten und kleinsten Wert.") }),
    metin(["Ortalamaya bakıp A hattını daha kötü saymak doğru mudur? Hangi ölçünün neden kullanılacağını açıklayıp bir hat seçiniz.", "Is it right to call line A worse by looking at the mean? Explain which measure to use and why, and choose a line.", "Ist es richtig, A nach dem Mittelwert als schlechter einzustufen? Erkläre, welche Kennzahl man warum nutzt, und wähle eine Linie."],
      ["A'nın ortalaması {=p+hk}, B'ninki {q} dakikadır; ortalamaya göre A daha kötü görünür. Ancak bu, {=p+hu} dakikalık tek uç değerden kaynaklanır. Ortanca A'da {p}, B'de {q} dakikadır; A genellikle daha az gecikir ama nadiren çok gecikebilir. Kesin zamanında varmak isteyen B'yi, tipik yolculuğu kısa isteyen A'yı seçer.", "The mean of A is {=p+hk}, of B {q} minutes, so A looks worse. But this comes from the single outlier of {=p+hu} minutes. The median is {p} for A and {q} for B: A is usually less late but now and then very late. Choose B for reliability, A for a typically shorter delay.", "Der Mittelwert von A ist {=p+hk}, von B {q} Minuten, A wirkt schlechter. Das liegt aber am einen Ausreißer von {=p+hu} Minuten. Der Median ist bei A {p}, bei B {q}: A ist meist weniger verspätet, selten aber stark. Für Verlässlichkeit B, für typisch kurze Verspätung A."],
      [["Uç değerin ortalamayı büyüttüğünü belirtir.", "States that the outlier inflates the mean.", "Nennt, dass der Ausreißer den Mittelwert erhöht."], ["Ortanca ve yayılımı kullanarak tutarlı bir seçim yapar.", "Makes a consistent choice using median and spread.", "Trifft mit Median und Streuung eine begründete Wahl."]]),
  ];
  const otoFig = (v, f) => {
    const A = [v.p - 1, v.p, v.p, v.p + 1, v.p + v.hu], B = [v.q - 2, v.q - 1, v.q, v.q + 1, v.q + 2];
    const s = f.svg(320, 210), k = 130 / Math.max(...A, ...B);
    s.add(f.line(14, 160, 308, 160, "ln"));
    A.forEach((h, i) => { const x = 18 + i * 58; s.add(f.rect(x, 160 - k * h, 22, k * h, "liq"), f.rect(x + 24, 160 - k * B[i], 22, k * B[i], "obj"), f.text(x + 11, 160 - k * h - 9, f.n(h), { size: 11 }), f.text(x + 35, 160 - k * B[i] - 9, f.n(B[i]), { size: 11 }), f.text(x + 23, 174, f.n(i + 1), { size: 11 })); });
    s.add(f.text(160, 196, L(f, "Gün (her çiftte sol: A, sağ: B; dakika)", "Day (in each pair left: A, right: B; minutes)", "Tag (je Paar links: A, rechts: B; Minuten)"), { size: 11 }));
    return s;
  };

  // k3: pil ömrü
  const pilVars = { m: { min: 30, max: 45 }, a: { min: 1, max: 3 }, c: { min: 4, max: 7 }, gz: { min: 1, max: 4 }, mb: "m + gz" };
  const pilA = ["{=m-2*a}", "{=m-a}", "{m}", "{=m+a}", "{=m+2*a}"], pilB = ["{=mb-2*c}", "{=mb-c}", "{mb}", "{=mb+c}", "{=mb+2*c}"];
  const pilParts = [
    num(2, "m", L3("A markasının ortalama pil ömrü kaç saattir?", "What is the mean battery life of brand A, in hours?", "Wie groß ist die mittlere Laufzeit der Marke A in Stunden?"), ort("{m}", liste(...pilA))),
    num(2, "mb", L3("B markasının ortalama pil ömrü kaç saattir?", "What is the mean battery life of brand B, in hours?", "Wie groß ist die mittlere Laufzeit der Marke B in Stunden?"), ort("{mb}", liste(...pilB))),
    num(2, "4 * a", L3("A markasının açıklığı kaç saattir?", "What is the range of brand A, in hours?", "Wie groß ist die Spannweite bei A in Stunden?"), L3("{=m+2*a} − {=m-2*a} = {=4*a}.", "{=m+2*a} − {=m-2*a} = {=4*a}.", "{=m+2*a} − {=m-2*a} = {=4*a}.")),
    num(2, "4 * c", L3("B markasının açıklığı kaç saattir?", "What is the range of brand B, in hours?", "Wie groß ist die Spannweite bei B in Stunden?"), L3("{=mb+2*c} − {=mb-2*c} = {=4*c}.", "{=mb+2*c} − {=mb-2*c} = {=4*c}.", "{=mb+2*c} − {=mb-2*c} = {=4*c}."), { partial: kismi("En uzun ve en kısa ömrü belirler.", "Identifies the longest and shortest life.", "Bestimmt längste und kürzeste Laufzeit.") }),
    metin(["Bir hastane cihazında pillerin erken bitmemesi çok önemlidir. Hangi marka seçilmelidir? Gerekçelendiriniz.", "In a hospital device it is crucial that batteries do not run out early. Which brand should be chosen? Justify.", "In einem Klinikgerät darf die Batterie auf keinen Fall früh leer sein. Welche Marke wählt man? Begründe."],
      ["B'nin ortalaması {mb} saat, A'nınki {m} saattir; B biraz yüksektir. Ancak B'nin açıklığı {=4*c}, en kısa ömrü {=mb-2*c} saattir. A'nın en kısa ömrü {=m-2*a} saattir. Erken bitme riskini azaltmak için yayılımı küçük, en düşük değeri yüksek olan A seçilmelidir.", "B's mean of {mb} hours is a little higher than A's {m}, but B's range is {=4*c} and its shortest life {=mb-2*c} hours, while A's shortest is {=m-2*a} hours. To avoid early failure choose A, with small spread and a higher minimum.", "B liegt mit {mb} Stunden etwas über A ({m}), doch die Spannweite von B ist {=4*c} und das Minimum {=mb-2*c} Stunden, bei A {=m-2*a}. Gegen frühes Ausfallen wählt man A: kleine Streuung, höheres Minimum."],
      [["En düşük ömürleri ya da açıklıkları karşılaştırır.", "Compares minima or ranges.", "Vergleicht Minima oder Spannweiten."], ["Güvenilirlik gerekçesiyle A'yı seçer.", "Chooses A for reliability.", "Wählt A wegen der Verlässlichkeit."]]),
  ];
  const pilFig = (v, f) => {
    const s = f.svg(320, 150), lo = v.mb - 2 * v.c - 2, hi = v.mb + 2 * v.c + 2, X = (t) => 40 + (262 * (t - lo)) / (hi - lo);
    [[[-2, -1, 0, 1, 2].map((k) => v.m + k * v.a), 40, "A"], [[-2, -1, 0, 1, 2].map((k) => v.mb + k * v.c), 100, "B"]].forEach(([d, y, ad]) => {
      s.add(f.line(34, y, 310, y, "thin"), f.text(16, y, ad, { size: 13, cls: "b" }));
      d.forEach((t) => s.add(f.circle(X(t), y, 4.5, "dot"), f.text(X(t), y + (d[1] - d[0] < 3 && d.indexOf(t) % 2 ? -13 : 15), f.n(t), { size: 10 })));
    });
    s.add(f.text(170, 138, L(f, "Pil ömrü (saat)", "Battery life (hours)", "Laufzeit (Stunden)"), { size: 11 }));
    return s;
  };

  // k4: iki sınıfın sınav notu (7'şer)
  const siVars = { m: { min: 55, max: 70 }, st: { min: 3, max: 6 }, u: { min: 2, max: 4 }, j: { min: 2, max: 6 }, n: "m + j" };
  const siA = [-3, -2, -1, 0, 1, 2, 3], siB = [-2, -1, 0, 0, 1, 1, 1];
  const siE = (b, k, s) => "{=" + b + (k ? (k > 0 ? "+" : "-") + Math.abs(k) + "*" + s : "") + "}";
  const siAm = siA.map((k) => siE("m", k, "st")), siBm = siB.map((k) => siE("n", k, "u"));
  const siParts = [
    num(2, "m", L3("A sınıfının ortancası kaçtır?", "What is the median of class A?", "Wie groß ist der Median der Klasse A?"), L3("Sıralı 7 verinin dördüncüsü {m} değeridir.", "The 4th of the 7 sorted values is {m}.", "Der 4. von 7 sortierten Werten ist {m}.")),
    num(2, "6 * st", L3("A sınıfının açıklığı kaçtır?", "What is the range of class A?", "Wie groß ist die Spannweite der Klasse A?"), L3("{=m+3*st} − {=m-3*st} = {=6*st}.", "{=m+3*st} − {=m-3*st} = {=6*st}.", "{=m+3*st} − {=m-3*st} = {=6*st}.")),
    num(2, "3 * u", L3("B sınıfının açıklığı kaçtır?", "What is the range of class B?", "Wie groß ist die Spannweite der Klasse B?"), L3("{=n+u} − {=n-2*u} = {=3*u}.", "{=n+u} − {=n-2*u} = {=3*u}.", "{=n+u} − {=n-2*u} = {=3*u}.")),
    num(2, "n", L3("B sınıfının ortalaması kaçtır?", "What is the mean of class B?", "Wie groß ist der Mittelwert der Klasse B?"), ort("{n}", liste(...siBm)), { partial: kismi("Yedi puanın toplamını doğru bulur.", "Finds the total of the seven scores.", "Bestimmt die Summe der sieben Punktzahlen.") }),
    metin(["Hangi sınıfın başarısı daha yüksek ve daha tutarlıdır? Grafikteki verilere dayanarak açıklayınız.", "Which class performs higher and more consistently? Explain using the data.", "Welche Klasse ist besser und gleichmäßiger? Erkläre mit den Daten."],
      ["B'nin ortalaması ve ortancası {n}, A'nınki {m} olduğundan B'nin başarısı yüksektir. B'nin açıklığı {=3*u}, A'nınki {=6*st} olduğundan B'nin puanları birbirine daha yakındır; B daha tutarlıdır.", "B's mean and median are {n}, A's are {m}, so B performs higher. B's range {=3*u} is smaller than A's {=6*st}, so B's scores are closer together: B is more consistent.", "B hat Mittelwert und Median {n}, A {m}: B ist besser. Die Spannweite von B ({=3*u}) ist kleiner als die von A ({=6*st}), B ist gleichmäßiger."],
      [["Merkezi eğilim ölçüsüyle başarıyı karşılaştırır.", "Compares achievement using a centre measure.", "Vergleicht die Leistung mit einem Lagemaß."], ["Açıklığa dayanarak tutarlılığı değerlendirir.", "Judges consistency with the range.", "Beurteilt die Gleichmäßigkeit mit der Spannweite."]]),
  ];
  const siFig = (v, f) => {
    const A = siA.map((k) => v.m + k * v.st), B = siB.map((k) => v.n + k * v.u), lo = Math.min(...A, ...B) - 2, hi = Math.max(...A, ...B) + 2;
    const s = f.svg(320, 176), X = (t) => 46 + (260 * (t - lo)) / (hi - lo);
    [[A, 60, "A"], [B, 132, "B"]].forEach(([d, y, ad]) => {
      const say = {};
      s.add(f.line(36, y, 312, y, "thin"), f.text(18, y - 12, ad, { size: 13, cls: "b" }));
      d.forEach((t) => { say[t] = (say[t] || 0) + 1; s.add(f.circle(X(t), y - 10 * say[t] + 4, 4, "dot")); });
      [...new Set(d)].forEach((t, i) => s.add(f.text(X(t), y + 12 + (i % 2 ? 11 : 0), f.n(t), { size: 10 })));
    });
    return s;
  };

  // k5: iki şehrin sıcaklığı
  const scVars = { m: { min: 14, max: 22 }, a: { min: 1, max: 2 }, c: { min: 3, max: 5 }, dz: { min: 1, max: 4 }, mk: "m - dz" };
  const scA = ["{=m-a}", "{m}", "{=m+a}", "{=m-a}", "{=m+a}"], scB = ["{=mk-2*c}", "{=mk+c}", "{=mk+2*c}", "{=mk-c}", "{mk}"];
  const scParts = [
    num(2, "m", L3("K şehrinin beş günlük ortalama sıcaklığı kaç °C'tur?", "What is the mean temperature of town K over the five days, in °C?", "Wie groß ist die mittlere Temperatur der Stadt K in °C?"), ort("{m}", liste(...scA))),
    num(2, "a", L3("K şehrinin sıcaklıklarının standart sapması kaç °C'tur?", "What is the standard deviation of town K's temperatures, in °C?", "Wie groß ist die Standardabweichung bei K in °C?"), sapma("a"), { partial: kismi("Sapmaların karelerini doğru yazar.", "Writes the squared deviations correctly.", "Schreibt die quadrierten Abweichungen richtig.") }),
    num(2, "mk", L3("L şehrinin ortalama sıcaklığı kaç °C'tur?", "What is the mean temperature of town L, in °C?", "Wie groß ist die mittlere Temperatur der Stadt L in °C?"), ort("{mk}", liste(...scB))),
    num(2, "4 * c", L3("L şehrinin sıcaklık açıklığı kaç °C'tur?", "What is the temperature range of town L, in °C?", "Wie groß ist die Spannweite bei L in °C?"), L3("{=mk+2*c} − {=mk-2*c} = {=4*c}.", "{=mk+2*c} − {=mk-2*c} = {=4*c}.", "{=mk+2*c} − {=mk-2*c} = {=4*c}.")),
    metin(["Ani sıcaklık değişiminden etkilenen bir fidan için hangi şehir daha uygundur? Gerekçelendiriniz.", "Which town suits a seedling that is harmed by sudden temperature changes? Justify.", "Welche Stadt eignet sich für einen Setzling, dem plötzliche Temperaturwechsel schaden? Begründe."],
      ["K şehrinde sıcaklıklar ortalama {m} °C etrafında az yayılır (standart sapma {a}); L şehrinde ise açıklık {=4*c} °C'tur ve günden güne büyük değişimler vardır. Ani değişimden etkilenen fidan için K daha uygundur.", "In town K the temperatures spread little around {m} °C (standard deviation {a}), while in L the range is {=4*c} °C with large day-to-day changes. Town K suits the seedling.", "In K streuen die Temperaturen wenig um {m} °C (Standardabweichung {a}), in L beträgt die Spannweite {=4*c} °C mit großen Tagessprüngen. K eignet sich besser."],
      [["Yayılım ölçülerini karşılaştırır.", "Compares measures of spread.", "Vergleicht Streuungsmaße."], ["Az değişen şehri gerekçeyle seçer.", "Chooses the steadier town with reason.", "Wählt begründet die gleichmäßigere Stadt."]]),
  ];
  const scFig = (v, f) => {
    const K1 = [v.m - v.a, v.m, v.m + v.a, v.m - v.a, v.m + v.a], L1 = [v.mk - 2 * v.c, v.mk + v.c, v.mk + 2 * v.c, v.mk - v.c, v.mk];
    const s = f.svg(320, 176), lo = Math.min(...L1) - 2, hi = Math.max(...L1, ...K1) + 2, Y = (t) => 130 - (108 * (t - lo)) / (hi - lo), X = (i) => 50 + i * 56;
    s.add(f.line(30, 132, 300, 132, "ln"), f.line(30, 132, 30, 14, "ln"), f.text(20, 12, "°C", { size: 11 }));
    for (const [d, cls] of [[K1, "ln thick"], [L1, "dash"]]) d.forEach((t, i) => { if (i) s.add(f.line(X(i - 1), Y(d[i - 1]), X(i), Y(t), cls)); });
    const ad = (hi - lo) * 12 > 108 ? (hi - lo > 18 ? 5 : 4) : 2;
    for (let t = Math.ceil(lo / ad) * ad; t <= hi; t += ad) s.add(f.line(27, Y(t), 33, Y(t), "thin"), f.text(16, Y(t), f.n(t), { size: 9 }));
    for (const d of [K1, L1]) d.forEach((t, i) => s.add(f.circle(X(i), Y(t), 3.5, "dot")));
    for (let i = 0; i < 5; i++) s.add(f.text(X(i), 144, f.n(i + 1), { size: 11 }));
    s.add(f.line(44, 164, 70, 164, "ln thick"), f.text(78, 164, "K", { size: 11, a: "start" }), f.line(130, 164, 156, 164, "dash"), f.text(164, 164, "L", { size: 11, a: "start" }), f.text(230, 164, L(f, "Gün", "Day", "Tag"), { size: 11 }));
    return s;
  };

  QB.add({
    id: "yazili-mat-9-veri-karar", subject: "matematik", type: "yazili", grade: 9, level: 3, topic: "mat-veri",
    skills: ["veri", "hesap", "gerekce"],
    parts: spParts,
    scenarios: [
      { vars: spVars, parts: spParts, figure: spFig,
        text: giris("Bir antrenör, iki basketbol oyuncusunun son beş maçta attığı sayıları tabloda kaydetmiştir.",
          "A coach recorded in a table the points scored by two basketball players in their last five matches.",
          "Ein Trainer hat die Punkte zweier Basketballspieler in den letzten fünf Spielen notiert.") },
      { vars: otoVars, parts: otoParts, figure: otoFig,
        text: giris("Aynı durağa gelen iki otobüs hattının beş gündeki gecikmeleri sütun grafiğiyle verilmiştir.",
          "The bar chart gives the delays on five days of two bus lines that serve the same stop.",
          "Das Säulendiagramm zeigt die Verspätungen zweier Buslinien an derselben Haltestelle an fünf Tagen.") },
      { vars: pilVars, where: ["gz + 2 * a < 2 * c"], parts: pilParts, figure: pilFig,
        text: giris("İki marka pilden beşer tanesinin ömrü (saat) ölçülmüş ve her marka için ayrı bir sayı doğrusuna işaretlenmiştir.",
          "The lifetimes (hours) of five batteries of each of two brands were measured and marked on separate number lines.",
          "Die Laufzeiten (Stunden) von je fünf Batterien zweier Marken wurden gemessen und auf getrennten Zahlengeraden markiert.") },
      { vars: siVars, parts: siParts, figure: siFig,
        text: giris("İki sınıftan seçilen yedişer öğrencinin matematik sınavı puanları nokta grafikleriyle gösterilmiştir.",
          "The dot plots show the maths test scores of seven pupils chosen from each of two classes.",
          "Die Punktdiagramme zeigen die Mathematikpunkte von je sieben Schülern aus zwei Klassen.") },
      { vars: scVars, parts: scParts, figure: scFig,
        text: giris("Bir meteoroloji kaydında K ve L şehirlerinin beş gündeki öğle sıcaklıkları grafikle verilmiştir.",
          "A weather record shows graphically the noon temperatures of towns K and L over five days.",
          "Ein Wetterprotokoll zeigt die Mittagstemperaturen der Städte K und L an fünf Tagen.") },
    ],
  });
})();
