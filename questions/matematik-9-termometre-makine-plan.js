// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, MAT.9 Fonksiyonlar, MAT.9 Geometrik Şekiller): termometrede tam sayılarla
// sıcaklık farkı ve ortalama; girdi-çıktı makinesiyle doğrusal kural, ters işlem ve art arda uygulama; kat planında alan,
// çevre, döşeme ve maliyet (şekilli) (#273). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp
// kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar
// kodla hesaplanır; tools/solvers-matematik-9-termometre-makine-plan.js sıcaklıkları adım adım sayarak, makineyi sayıyı
// kutulardan tek tek geçirerek (ters işlemde girdileri deneyerek), planları birim karelere bölüp sayarak hesaplar.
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
  const isaretli = (t) => (t < 0 ? "−" + -t : String(t));
  // termometreler: liste = [{ t (°C), ad }]; alt, ust: ölçek sınırları; adim: yazılı çentik aralığı, ince: küçük çentik aralığı
  const termometre = (f, liste, alt, ust, adim, o = {}) => {
    const n = liste.length, W = Math.max(200, n * 74 + 40), H = 236, s = f.svg(W, H + (o.not ? 22 : 0)), yA = 196, yU = 26;
    const Y = (t) => yA - ((t - alt) / (ust - alt)) * (yA - yU), ince = o.ince || adim;
    liste.forEach((e, i) => {
      const cx = (W - (n - 1) * 74) / 2 + i * 74 - 6;
      s.add(f.rect(cx - 6, yU - 8, 12, yA - yU + 14, "obj", 6), f.circle(cx, yA + 14, 11, "obj"));
      s.add(f.rect(cx - 3, Y(e.t), 6, yA - Y(e.t) + 8, "liq2"), f.circle(cx, yA + 14, 8, "liq2"));
      s.add(f.rect(cx - 6, yU - 8, 12, yA - yU + 14, "ln", 6), f.circle(cx, yA + 14, 11, "ln"));
      for (let t = alt; t <= ust + 1e-9; t += ince) {
        const yaz = Math.abs(Math.round(t / adim) * adim - t) < 1e-9;
        s.add(f.line(cx + 6, Y(t), cx + (yaz ? 14 : 10), Y(t), "thin"));
        if (yaz && (i === 0 || o.herBiri)) s.add(f.text(cx - 10, Y(t), isaretli(t), { size: 10, a: "end", cls: "mut" }));
      }
      if (e.ad) s.add(f.text(cx, H - 6 - (o.not ? 0 : 0), e.ad, { size: 12, cls: "b" }));
      if (e.et) s.add(f.text(cx + 18, Y(e.t), e.et, { size: 12, a: "start", halo: true }));
    });
    if (o.not) s.add(f.text(W / 2, H + 14, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // girdi-çıktı makinesi: kutular = ["× 3", "+ 4"]; giris, cikis yazıları; o.tablo: [[girdi, çıktı], ...]
  const makine = (f, kutular, giris, cikis, o = {}) => {
    const n = kutular.length, kw = n > 2 ? 46 : 64, ara = n > 2 ? 22 : 34, W = 330, bas = (W - (n * kw + (n + 1) * ara)) / 2, y = 40, s = f.svg(W, o.tablo ? 190 : o.geri ? 150 : 110);
    s.add(f.text(bas + 6, y + 20, giris, { size: 14, cls: "b", halo: true, a: "end" }));
    kutular.forEach((k, i) => {
      const x = bas + ara + i * (kw + ara);
      s.add(f.arrow(x - ara + (i ? 4 : 10), y + 20, x - 2, y + 20, "ln", 7), f.rect(x, y, kw, 40, "liq", 6), f.rect(x, y, kw, 40, "ln", 6), f.text(x + kw / 2, y + 20, k, { size: 14, cls: "b" }));
      if (o.adlar) s.add(f.text(x + kw / 2, y - 12, o.adlar[i], { size: 12, cls: "mut" }));
    });
    const xs = bas + ara + n * (kw + ara);
    s.add(f.arrow(xs - ara, y + 20, xs - 10, y + 20, "ln", 7), f.text(xs + 2, y + 20, cikis, { size: 14, cls: "b", a: "start", halo: true }));
    if (o.geri) s.add(f.path(`M${xs - 8},${y + 46} Q${W / 2},${y + 86} ${bas + ara - 14},${y + 46}`, "dash"), f.text(W / 2, y + 100, o.geri, { size: 11, cls: "mut" }));
    if (o.tablo) {
      const tw = 60, tx = (W - tw * (o.tablo.length + 1)) / 2, ty = 108;
      [[f.et("girdi", "input", "Eingabe"), f.et("çıktı", "output", "Ausgabe")], ...o.tablo.map(([a, b]) => [String(a), String(b)])].forEach(([a, b], j) => {
        s.add(f.rect(tx + j * tw, ty, tw, 28, j ? "obj" : "liq3"), f.rect(tx + j * tw, ty, tw, 28, "ln"), f.text(tx + j * tw + tw / 2, ty + 14, a, { size: 12 }));
        s.add(f.rect(tx + j * tw, ty + 28, tw, 28, j ? "obj" : "liq3"), f.rect(tx + j * tw, ty + 28, tw, 28, "ln"), f.text(tx + j * tw + tw / 2, ty + 42, b, { size: 12 }));
      });
    }
    return s;
  };
  // kat planı: köşeler (metre) sırayla; et: [[i, j, yazı]] i. ve j. köşe arasındaki kenara yazı
  const plan = (f, kose, et, o = {}) => {
    const N = {}, ad = (i) => "_K" + i;
    kose.forEach((p, i) => { N[ad(i)] = p; });
    const kenar = kose.map((_, i) => [ad(i), ad((i + 1) % kose.length)]);
    return f.geoSahne({ noktalar: N, dolgu: [{ p: kose.map((_, i) => ad(i)), cls: o.cls || "liq" }], kenarlar: kenar, etiket: et.map(([i, j, y, t]) => ({ s: [ad(i), ad(j)], et: y, ...(t ? { taraf: t } : {}) })), yazi: o.yazi || [], w: 300, h: 210 });
  };
  const L = (v) => [[0, 0], [v.W, 0], [v.W, v.H - v.h], [v.W - v.w, v.H - v.h], [v.W - v.w, v.H], [0, v.H]];

  const SEKIL = {
    "mat-9-termometre": [
      (v, f) => termometre(f, [{ t: -v.a, ad: f.et("gece", "night", "Nacht") }, { t: v.b, ad: f.et("gündüz", "day", "Tag") }], -10, 20, 5, { herBiri: true }),
      (v, f) => termometre(f, [{ t: -v.a, ad: "Erzurum" }, { t: -v.c, ad: "Kars" }], -20, 5, 5, { herBiri: true }),
      (v, f) => termometre(f, [{ t: v.s, ad: f.et("başlangıç", "start", "Anfang"), et: v.s + " °C" }, { t: -v.t, ad: f.et("son", "end", "Ende"), et: "−" + v.t + " °C" }], -20, 15, 5, { herBiri: true, not: f.et("her saat " + v.k + " °C düşüyor", "falls " + v.k + " °C every hour", "sinkt jede Stunde um " + v.k + " °C") }),
      (v, f) => termometre(f, [{ t: -v.a, ad: f.et("Pzt", "Mon", "Mo") }, { t: v.b, ad: f.et("Sal", "Tue", "Di") }, { t: -v.c, ad: f.et("Çar", "Wed", "Mi") }, { t: v.d, ad: f.et("Per", "Thu", "Do") }], -10, 15, 5),
      (v, f) => termometre(f, [{ t: -v.a, ad: "" }], -20, 10, 10, { ince: 2 }),
    ],
    "mat-9-fonksiyon-makinesi": [
      (v, f) => makine(f, ["× " + v.a, "+ " + v.b], String(v.n), "?"),
      (v, f) => makine(f, ["× " + v.a, "+ " + v.b], "?", String(v.y)),
      (v, f) => makine(f, ["× " + v.a, "+ " + v.b, "× " + v.c, "− " + v.d], String(v.n), "?", { adlar: ["f", "f", "g", "g"] }),
      (v, f) => makine(f, ["?"], f.et("girdi", "input", "Eingabe"), f.et("çıktı", "output", "Ausgabe"), { tablo: [[1, v.a + v.b], [2, 2 * v.a + v.b], [3, 3 * v.a + v.b], [v.m, "?"]] }),
      (v, f) => makine(f, ["× " + v.a, "+ " + v.b], String(v.n), "?", { geri: f.et("çıktı bir kez daha makineye girer", "the output goes in once more", "die Ausgabe läuft noch einmal durch") }),
    ],
    "mat-9-kat-plani": [
      (v, f) => plan(f, L(v), [[0, 1, v.W + " m"], [5, 0, v.H + " m"], [2, 3, v.w + " m"], [3, 4, v.h + " m", -1]], { yazi: [{ p: [v.W / 3, v.H / 3], et: f.et("Alan = ?", "area = ?", "Fläche = ?") }] }),
      (v, f) => plan(f, L(v), [[0, 1, v.W + " m"], [5, 0, v.H + " m"]], { yazi: [{ p: [v.W / 3, v.H / 3], et: f.et("Çevre = ?", "perimeter = ?", "Umfang = ?") }] }),
      (v, f) => f.geoSahne({ noktalar: { _A: [0, 0], _B: [v.W, 0], _C: [v.W, v.H], _D: [0, v.H], _E: [v.s / 100, 0], _F: [v.s / 100, v.H], _G: [0, v.s / 100], _H: [v.W, v.s / 100] }, dolgu: [{ p: ["_A", "_B", "_C", "_D"], cls: "liq" }], kenarlar: [["_A", "_B"], ["_B", "_C"], ["_C", "_D"], ["_D", "_A"], { s: ["_E", "_F"], kesik: true }, { s: ["_G", "_H"], kesik: true }], etiket: [{ s: ["_A", "_B"], et: v.W + " m" }, { s: ["_D", "_A"], et: v.H + " m" }], yazi: [{ p: [0.25, 0.25], et: v.s + " cm" }], w: 300, h: 210 }),
      (v, f) => plan(f, L(v), [[0, 1, v.W + " m"], [5, 0, v.H + " m"], [2, 3, v.w + " m"], [3, 4, v.h + " m", -1]], { cls: "liq3", yazi: [{ p: [v.W / 3, v.H / 3], et: v.p + " TL/m²" }] }),
      (v, f) => { const a = (v.W - v.w) / 2; return plan(f, [[0, 0], [v.W, 0], [v.W, v.H], [a + v.w, v.H], [a + v.w, v.H - v.h], [a, v.H - v.h], [a, v.H], [0, v.H]], [[0, 1, v.W + " m"], [7, 0, v.H + " m"], [4, 5, v.w + " m"], [3, 4, v.h + " m", -1]], { yazi: [{ p: [v.W / 4, v.H / 5], et: f.et("Çevre = ?", "perimeter = ?", "Umfang = ?") }] }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Termometre ----------
  add({
    id: "mat-9-termometre", topic: "mat-sayilar", level: 1,
    ...K({ a: { min: 2, max: 9 }, b: { min: 4, max: 18 }, x: "a + b", d1: "b - a", d2: "a", d3: "b", d4: "a + b + 2" }, ["b > a"],
      T("Şekildeki termometreler bir günün gece ve gündüz sıcaklıklarını göstermektedir: gece −{a} °C, gündüz {b} °C. Gündüz sıcaklığı geceden kaç derece yüksektir?",
        "The thermometers show a day's night and daytime temperatures: −{a} °C at night and {b} °C in the day. How many degrees warmer is the day than the night?",
        "Die Thermometer zeigen die Nacht- und Tagestemperatur eines Tages: nachts −{a} °C, tagsüber {b} °C. Um wie viel Grad ist es tagsüber wärmer?"),
      S(["Fark = gündüz − gece = {b} − (−{a}).", "Negatif bir sayıyı çıkarmak, onun tersini eklemektir: {b} + {a}.", "Fark = {x} °C."],
        ["Difference = day − night = {b} − (−{a}).", "Subtracting a negative number means adding its opposite: {b} + {a}.", "Difference = {x} °C."],
        ["Unterschied = Tag − Nacht = {b} − (−{a}).", "Eine negative Zahl abziehen heißt ihr Gegenteil addieren: {b} + {a}.", "Unterschied = {x} °C."]), { unit: "°C" }),
    // Kurgular: gece-gündüz farkı, iki eksi sıcaklığın farkı, düşen sıcaklıkta süre, dört günün ortalaması, ölçekten okuma
    scenarios: [
      {},
      K({ a: { min: 6, max: 18 }, c: { min: 1, max: 12 }, x: "a - c", d1: "a + c", d2: "a", d3: "c", d4: "a - c + 2" }, ["a > c + 1"],
        T("Şekilde aynı saatte iki şehrin sıcaklıkları görülmektedir: Erzurum −{a} °C, Kars −{c} °C. İki şehrin sıcaklıkları arasındaki fark kaç derecedir?",
          "The figure shows two cities' temperatures at the same hour: Erzurum −{a} °C, Kars −{c} °C. What is the difference between them in degrees?",
          "Das Bild zeigt die Temperaturen zweier Städte zur selben Stunde: Erzurum −{a} °C, Kars −{c} °C. Wie groß ist der Unterschied in Grad?"),
        S(["Daha sıcak olan Kars'tır, çünkü −{c} sayısı −{a} sayısından büyüktür.", "Fark = −{c} − (−{a}) = −{c} + {a}.", "Fark = {x} °C."],
          ["Kars is warmer, because −{c} is greater than −{a}.", "Difference = −{c} − (−{a}) = −{c} + {a}.", "Difference = {x} °C."],
          ["Kars ist wärmer, denn −{c} ist größer als −{a}.", "Unterschied = −{c} − (−{a}) = −{c} + {a}.", "Unterschied = {x} °C."]), { unit: "°C" }),
      K({ k: { min: 2, max: 4 }, h: { min: 3, max: 8 }, s: { min: 2, max: 12 }, t: "h * k - s", x: "h", d1: "h - 1", d2: "h + 2", d3: "s + t", d4: "2 * h" }, ["t >= 2", "t <= 18"],
        T("Bir kış akşamı sıcaklık {s} °C iken her saat {k} °C düşmeye başlıyor. Sıcaklık kaç saat sonra −{t} °C olur?",
          "On a winter evening the temperature is {s} °C and starts falling by {k} °C every hour. After how many hours is it −{t} °C?",
          "An einem Winterabend sind es {s} °C, und die Temperatur sinkt jede Stunde um {k} °C. Nach wie vielen Stunden sind es −{t} °C?"),
        S(["Toplam düşüş: {s} − (−{t}) = {s} + {t} = {=s+t} °C.", "Her saat {k} °C düştüğüne göre süre = {=s+t} ÷ {k}.", "Süre = {x} saat."],
          ["Total drop: {s} − (−{t}) = {s} + {t} = {=s+t} °C.", "It drops {k} °C each hour, so time = {=s+t} ÷ {k}.", "Time = {x} hours."],
          ["Gesamter Rückgang: {s} − (−{t}) = {s} + {t} = {=s+t} °C.", "Pro Stunde {k} °C, also Zeit = {=s+t} ÷ {k}.", "Zeit = {x} Stunden."]), { unit: "saat" }),
      K({ a: { min: 1, max: 8 }, c: { min: 1, max: 8 }, b: { min: 2, max: 14 }, d: { min: 2, max: 14 }, x: "(b + d - a - c) / 4", d1: "x + 1", d2: "x + a", d3: "2 * x", d4: "(b + d) / 2" }, ["(b + d - a - c) % 4 == 0", "(b + d) % 2 == 0"],
        T("Şekildeki termometreler dört günün öğle sıcaklıklarını gösteriyor: −{a} °C, {b} °C, −{c} °C ve {d} °C. Bu dört günün öğle sıcaklıklarının ortalaması kaç °C'dir?",
          "The thermometers show the noon temperatures of four days: −{a} °C, {b} °C, −{c} °C and {d} °C. What is the mean noon temperature in °C?",
          "Die Thermometer zeigen die Mittagstemperaturen von vier Tagen: −{a} °C, {b} °C, −{c} °C und {d} °C. Wie hoch ist der Mittelwert in °C?"),
        S(["Toplam = (−{a}) + {b} + (−{c}) + {d} = {=b+d-a-c}.", "Ortalama = toplam ÷ gün sayısı = {=b+d-a-c} ÷ 4.", "Ortalama = {x} °C."],
          ["Sum = (−{a}) + {b} + (−{c}) + {d} = {=b+d-a-c}.", "Mean = sum ÷ number of days = {=b+d-a-c} ÷ 4.", "Mean = {x} °C."],
          ["Summe = (−{a}) + {b} + (−{c}) + {d} = {=b+d-a-c}.", "Mittelwert = Summe ÷ Anzahl der Tage = {=b+d-a-c} ÷ 4.", "Mittelwert = {x} °C."]), { unit: "°C" }),
      K({ j: { min: 1, max: 9 }, a: "2 * j", x: "a", d1: "j", d2: "a + 2", d3: "a + 10", d4: "20 - a" }, ["a != 10"],
        T("Şekildeki termometrenin ölçeğinde her 10 °C yazılmış, aradaki küçük çentikler 2 °C'dir. Termometre 0 °C'nin kaç derece altındaki sıcaklığı göstermektedir?",
          "On the thermometer's scale every 10 °C is labelled and the small ticks in between are 2 °C apart. How many degrees below 0 °C does it read?",
          "Auf der Skala des Thermometers ist alle 10 °C beschriftet, die kleinen Striche dazwischen liegen 2 °C auseinander. Wie viel Grad unter 0 °C zeigt es an?"),
        S(["0 ile −10 arasında 5 küçük aralık vardır; her biri 2 °C.", "Sıvının ucu 0'ın {j} küçük aralık altındadır: {j} · 2 = {a}.", "Termometre −{a} °C gösterir; 0'ın {x} derece altı."],
          ["Between 0 and −10 there are 5 small gaps of 2 °C each.", "The top of the liquid is {j} small gaps below 0: {j} · 2 = {a}.", "It reads −{a} °C: {x} degrees below 0."],
          ["Zwischen 0 und −10 liegen 5 kleine Abstände zu je 2 °C.", "Die Flüssigkeit endet {j} kleine Abstände unter 0: {j} · 2 = {a}.", "Es zeigt −{a} °C: {x} Grad unter 0."]), { unit: "°C" }),
    ],
  });

  // ---------- 2) Fonksiyon makinesi ----------
  add({
    id: "mat-9-fonksiyon-makinesi", topic: "mat-fonksiyon", level: 1,
    ...K({ a: { min: 2, max: 6 }, b: { min: 1, max: 9 }, n: { min: 2, max: 12 }, x: "a * n + b", d1: "a * (n + b)", d2: "a + n + b", d3: "a * n", d4: "a * n - b" }, [],
      T("Şekildeki makine, kendisine giren sayıyı önce {a} ile çarpıp sonra {b} ekliyor. Makineye {n} girerse hangi sayı çıkar?",
        "The machine first multiplies the number put in by {a} and then adds {b}. If {n} goes in, what comes out?",
        "Die Maschine multipliziert die eingegebene Zahl zuerst mit {a} und addiert dann {b}. Was kommt heraus, wenn {n} hineingeht?"),
      S(["Kural: f(x) = {a}x + {b}.", "Önce çarpma: {a} · {n} = {=a*n}.", "Sonra ekleme: {=a*n} + {b} = {x}."],
        ["Rule: f(x) = {a}x + {b}.", "Multiply first: {a} · {n} = {=a*n}.", "Then add: {=a*n} + {b} = {x}."],
        ["Regel: f(x) = {a}x + {b}.", "Zuerst multiplizieren: {a} · {n} = {=a*n}.", "Dann addieren: {=a*n} + {b} = {x}."])),
    // Kurgular: girdiden çıktı, çıktıdan girdi, iki makine art arda, tablodan kural, çıktının yeniden girmesi
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, b: { min: 1, max: 9 }, n: { min: 2, max: 12 }, y: "a * n + b", x: "n", d1: "(y + b) / a", d2: "y / a", d3: "y - b", d4: "n + 1" }, [],
        T("Şekildeki makine girdiyi {a} ile çarpıp {b} ekliyor. Makineden {y} çıktığına göre makineye hangi sayı girmiştir?",
          "The machine multiplies the input by {a} and adds {b}. If {y} comes out, which number went in?",
          "Die Maschine multipliziert die Eingabe mit {a} und addiert {b}. Wenn {y} herauskommt, welche Zahl ging hinein?"),
        S(["Geri gitmek için işlemleri ters sırada tersine çeviririz.", "Önce {b} çıkar: {y} − {b} = {=y-b}.", "Sonra {a} ile böl: {=y-b} ÷ {a} = {x}."],
          ["To go back, undo the steps in reverse order.", "First subtract {b}: {y} − {b} = {=y-b}.", "Then divide by {a}: {=y-b} ÷ {a} = {x}."],
          ["Um zurückzurechnen, machen wir die Schritte rückwärts rückgängig.", "Zuerst {b} abziehen: {y} − {b} = {=y-b}.", "Dann durch {a} teilen: {=y-b} ÷ {a} = {x}."])),
      K({ a: { min: 2, max: 4 }, b: { min: 1, max: 6 }, c: { min: 2, max: 3 }, d: { min: 1, max: 9 }, n: { min: 1, max: 6 }, x: "c * (a * n + b) - d", d1: "a * n + b", d2: "c * a * n + b - d", d3: "c * (a * n + b)", d4: "a * (c * n - d) + b" }, [],
        T("Şekilde f makinesi girdiyi {a} ile çarpıp {b} ekliyor; f'den çıkan sayı g makinesine giriyor ve g onu {c} ile çarpıp {d} çıkarıyor. f'ye {n} girerse g'den hangi sayı çıkar?",
          "Machine f multiplies the input by {a} and adds {b}; its output goes into machine g, which multiplies by {c} and subtracts {d}. If {n} goes into f, what comes out of g?",
          "Maschine f multipliziert die Eingabe mit {a} und addiert {b}; das Ergebnis geht in Maschine g, die mit {c} multipliziert und {d} abzieht. Was kommt aus g heraus, wenn {n} in f geht?"),
        S(["f({n}) = {a} · {n} + {b} = {=a*n+b}.", "g({=a*n+b}) = {c} · {=a*n+b} − {d}.", "= {=c*(a*n+b)} − {d} = {x}."],
          ["f({n}) = {a} · {n} + {b} = {=a*n+b}.", "g({=a*n+b}) = {c} · {=a*n+b} − {d}.", "= {=c*(a*n+b)} − {d} = {x}."],
          ["f({n}) = {a} · {n} + {b} = {=a*n+b}.", "g({=a*n+b}) = {c} · {=a*n+b} − {d}.", "= {=c*(a*n+b)} − {d} = {x}."])),
      K({ a: { min: 2, max: 7 }, b: { min: 1, max: 9 }, m: { min: 8, max: 20 }, x: "a * m + b", d1: "(a + b) * m", d2: "a * m", d3: "m + a + b", d4: "a * (m - 1) + b + 1" }, [],
        T("Şekildeki makinenin kuralı bilinmiyor; tabloda 1, 2 ve 3 girdilerine karşılık gelen çıktılar verilmiştir. Kural doğrusal olduğuna göre makineye {m} girerse hangi sayı çıkar?",
          "The machine's rule is unknown; the table gives the outputs for inputs 1, 2 and 3. The rule is linear. What comes out when {m} goes in?",
          "Die Regel der Maschine ist unbekannt; die Tabelle zeigt die Ausgaben zu den Eingaben 1, 2 und 3. Die Regel ist linear. Was kommt heraus, wenn {m} hineingeht?"),
        S(["Girdi 1 artınca çıktı {a} artıyor: kural f(x) = {a}x + b biçimindedir.", "f(1) = {a} + b = {=a+b} ⇒ b = {b}.", "f({m}) = {a} · {m} + {b} = {x}."],
          ["When the input grows by 1 the output grows by {a}: the rule is f(x) = {a}x + b.", "f(1) = {a} + b = {=a+b} ⇒ b = {b}.", "f({m}) = {a} · {m} + {b} = {x}."],
          ["Wächst die Eingabe um 1, wächst die Ausgabe um {a}: die Regel ist f(x) = {a}x + b.", "f(1) = {a} + b = {=a+b} ⇒ b = {b}.", "f({m}) = {a} · {m} + {b} = {x}."])),
      K({ a: { min: 2, max: 4 }, b: { min: 1, max: 7 }, n: { min: 1, max: 6 }, x: "a * (a * n + b) + b", d1: "a * n + b", d2: "2 * (a * n + b)", d3: "a * a * n + b", d4: "a * (a * n + b)" }, [],
        T("Şekildeki makine girdiyi {a} ile çarpıp {b} ekliyor. Makineye {n} giriyor ve çıkan sayı bir kez daha aynı makineye sokuluyor. İkinci kez çıkan sayı kaçtır?",
          "The machine multiplies the input by {a} and adds {b}. {n} goes in, and the output is put through the same machine once more. What comes out the second time?",
          "Die Maschine multipliziert die Eingabe mit {a} und addiert {b}. {n} geht hinein, und die Ausgabe läuft noch einmal durch dieselbe Maschine. Was kommt beim zweiten Mal heraus?"),
        S(["İlk geçiş: {a} · {n} + {b} = {=a*n+b}.", "İkinci geçiş: {a} · {=a*n+b} + {b}.", "= {=a*(a*n+b)} + {b} = {x}."],
          ["First pass: {a} · {n} + {b} = {=a*n+b}.", "Second pass: {a} · {=a*n+b} + {b}.", "= {=a*(a*n+b)} + {b} = {x}."],
          ["Erster Durchlauf: {a} · {n} + {b} = {=a*n+b}.", "Zweiter Durchlauf: {a} · {=a*n+b} + {b}.", "= {=a*(a*n+b)} + {b} = {x}."])),
    ],
  });

  // ---------- 3) Kat planı ----------
  const LP = { W: { min: 9, max: 14 }, H: { min: 7, max: 10 }, w: { min: 3, max: 5 }, h: { min: 3, max: 4 } };
  add({
    id: "mat-9-kat-plani", topic: "mat-geometri", level: 1,
    ...K({ ...LP, x: "W * H - w * h", d1: "W * H", d2: "2 * (W + H)", d3: "W * H - w * h + w", d4: "(W - w) * (H - h)" }, ["w < W - 2", "h < H - 2"],
      T("Şekildeki L biçimli evin planında ölçüler metre cinsinden verilmiştir. Evin taban alanı kaç m²'dir?",
        "The plan of the L-shaped house gives its measurements in metres. What is its floor area in m²?",
        "Im Grundriss des L-förmigen Hauses sind die Maße in Metern angegeben. Wie groß ist die Grundfläche in m²?"),
      S(["Planı {W} m × {H} m'lik bir dikdörtgen olarak düşün; bir köşesinden {w} m × {h} m'lik parça eksik.", "Büyük dikdörtgen: {W} · {H} = {=W*H} m²; eksik parça: {w} · {h} = {=w*h} m².", "Alan = {=W*H} − {=w*h} = {x} m²."],
        ["Think of the plan as a {W} m × {H} m rectangle with a {w} m × {h} m piece missing at one corner.", "Big rectangle: {W} · {H} = {=W*H} m²; missing piece: {w} · {h} = {=w*h} m².", "Area = {=W*H} − {=w*h} = {x} m²."],
        ["Stell dir ein {W} m × {H} m großes Rechteck vor, dem an einer Ecke ein {w} m × {h} m großes Stück fehlt.", "Großes Rechteck: {W} · {H} = {=W*H} m²; fehlendes Stück: {w} · {h} = {=w*h} m².", "Fläche = {=W*H} − {=w*h} = {x} m²."]), { unit: "m²" }),
    // Kurgular: L planın alanı, L planın çevresi (ölçüler eksik), fayans sayısı, halı maliyeti, U planın çevresi
    scenarios: [
      {},
      K({ ...LP, x: "2 * (W + H)", d1: "W * H - w * h", d2: "2 * (W + H) - 2 * w", d3: "W + H", d4: "2 * (W + H) + 2 * h" }, ["w < W - 2", "h < H - 2"],
        T("Şekildeki L biçimli bahçenin bütün köşeleri dik açıdır. En uzun iki kenarı {W} m ve {H} m'dir; içe giren köşedeki kenarların uzunlukları verilmemiştir. Bahçenin çevresi kaç metredir?",
          "All corners of the L-shaped garden are right angles. Its two longest sides are {W} m and {H} m; the sides at the inner corner are not given. What is its perimeter in metres?",
          "Alle Ecken des L-förmigen Gartens sind rechte Winkel. Die zwei längsten Seiten sind {W} m und {H} m lang; die Seiten an der inneren Ecke sind nicht angegeben. Wie groß ist der Umfang in m?"),
        S(["İçe giren köşedeki yatay kenarı yukarı, dikey kenarı sağa kaydır: çevre değişmez.", "Kaydırınca {W} m × {H} m'lik dikdörtgenin çevresi elde edilir.", "Çevre = 2 · ({W} + {H}) = {x} m."],
          ["Slide the horizontal side at the inner corner up and the vertical one to the right: the perimeter stays the same.", "This gives the perimeter of a {W} m × {H} m rectangle.", "Perimeter = 2 · ({W} + {H}) = {x} m."],
          ["Verschiebe die waagerechte Seite an der inneren Ecke nach oben und die senkrechte nach rechts: der Umfang bleibt gleich.", "So entsteht der Umfang eines {W} m × {H} m großen Rechtecks.", "Umfang = 2 · ({W} + {H}) = {x} m."]), { unit: "m" }),
      K({ W: { min: 3, max: 8 }, H: { min: 2, max: 6 }, i: { min: 1, max: 2 }, s: "pick(i, 50, 25)", c: "pick(i, 4, 16)", x: "c * W * H", d1: "W * H", d2: "c * (W + H)", d3: "2 * c * W * H", d4: "c * W * H + c" }, [],
        T("Şekildeki {W} m × {H} m'lik oda, kenarı {s} cm olan kare fayanslarla boşluk kalmadan döşenecektir. Kaç fayans gerekir?",
          "The {W} m × {H} m room is to be covered with square tiles of side {s} cm, with no gaps. How many tiles are needed?",
          "Der {W} m × {H} m große Raum wird lückenlos mit quadratischen Fliesen der Seitenlänge {s} cm belegt. Wie viele Fliesen braucht man?"),
        S(["1 m = 100 cm; 1 m'ye {=100/s} fayans sığar, 1 m²'ye {=100/s} · {=100/s} = {c} fayans.", "Oda alanı: {W} · {H} = {=W*H} m².", "Fayans sayısı = {=W*H} · {c} = {x}."],
          ["1 m = 100 cm; {=100/s} tiles fit along 1 m, so {=100/s} · {=100/s} = {c} tiles per m².", "Room area: {W} · {H} = {=W*H} m².", "Tiles = {=W*H} · {c} = {x}."],
          ["1 m = 100 cm; auf 1 m passen {=100/s} Fliesen, auf 1 m² also {=100/s} · {=100/s} = {c}.", "Raumfläche: {W} · {H} = {=W*H} m².", "Fliesen = {=W*H} · {c} = {x}."])),
      K({ ...LP, p: { values: [20, 25, 30, 40, 50] }, A: "W * H - w * h", x: "A * p", d1: "W * H * p", d2: "2 * (W + H) * p", d3: "A * p + w * h * p / 2", d4: "A + p" }, ["w < W - 2", "h < H - 2"],
        T("Şekildeki L biçimli salonun tabanı, metrekaresi {p} TL olan halıyla tamamen kaplanacaktır. Halı için kaç TL ödenir?",
          "The floor of the L-shaped hall is to be fully covered with carpet costing {p} TL per square metre. How many TL does the carpet cost?",
          "Der Boden des L-förmigen Saals wird ganz mit Teppich zu {p} TL pro Quadratmeter belegt. Wie viele TL kostet der Teppich?"),
        S(["Alan = {W} · {H} − {w} · {h} = {=W*H} − {=w*h} = {A} m².", "Her m² için {p} TL ödenir.", "Tutar = {A} · {p} = {x} TL."],
          ["Area = {W} · {H} − {w} · {h} = {=W*H} − {=w*h} = {A} m².", "Each m² costs {p} TL.", "Cost = {A} · {p} = {x} TL."],
          ["Fläche = {W} · {H} − {w} · {h} = {=W*H} − {=w*h} = {A} m².", "Jeder m² kostet {p} TL.", "Preis = {A} · {p} = {x} TL."]), { unit: "TL" }),
      K({ W: { values: [8, 10, 12, 14] }, H: { min: 5, max: 9 }, w: { values: [2, 4, 6] }, h: { min: 2, max: 4 }, x: "2 * (W + H) + 2 * h", d1: "2 * (W + H)", d2: "W * H - w * h", d3: "2 * (W + H) + h", d4: "2 * (W + H) + 2 * w" }, ["w < W - 3", "h < H - 2"],
        T("Şekildeki U biçimli binanın üst kenarının ortasında {w} m genişliğinde ve {h} m derinliğinde bir avlu boşluğu vardır. Binanın dış ölçüleri {W} m ve {H} m'dir. Binanın çevresi kaç metredir?",
          "The U-shaped building has a courtyard gap {w} m wide and {h} m deep in the middle of its top side. Its outer measurements are {W} m and {H} m. What is its perimeter in metres?",
          "Das U-förmige Gebäude hat in der Mitte der oberen Seite eine Hoflücke, {w} m breit und {h} m tief. Die Außenmaße sind {W} m und {H} m. Wie groß ist der Umfang in m?"),
        S(["Yatay kenarlar toplamı yine 2 · {W} m'dir; dikey kenarlar 2 · {H} m'ye ek olarak avlunun iki yan duvarını içerir.", "Avlunun yan duvarları: 2 · {h} = {=2*h} m.", "Çevre = 2 · ({W} + {H}) + {=2*h} = {x} m."],
          ["The horizontal sides still add up to 2 · {W} m; the vertical sides give 2 · {H} m plus the courtyard's two side walls.", "Courtyard side walls: 2 · {h} = {=2*h} m.", "Perimeter = 2 · ({W} + {H}) + {=2*h} = {x} m."],
          ["Die waagerechten Seiten ergeben weiterhin 2 · {W} m; die senkrechten 2 · {H} m und dazu die zwei Seitenwände des Hofs.", "Seitenwände des Hofs: 2 · {h} = {=2*h} m.", "Umfang = 2 · ({W} + {H}) + {=2*h} = {x} m."]), { unit: "m" }),
    ],
  });
})();
