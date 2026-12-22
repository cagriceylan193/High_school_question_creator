// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, MAT.9 Cebirsel İfadeler, MAT.9 Veri): takvimde haftanın günleri ve takvim
// kutularındaki sayı örüntüleri; toplama piramidi (her kutu altındaki iki kutunun toplamı); çetele tablosundan veri okuma
// (şekilli) (#275). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-takvim-piramit-cetele.js takvimi gün gün sayarak, piramidi kat kat toplayarak (bilinmeyende
// değer deneyerek), çeteleyi işaret işaret sayarak bağımsız olarak hesaplar.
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
  const GUNL = (f) => f.t({ tr: "Pzt Sal Çar Per Cum Cmt Paz", en: "Mon Tue Wed Thu Fri Sat Sun", de: "Mo Di Mi Do Fr Sa So" }).split(" ");
  // takvim: ay ilk günü bas (1 = Pazartesi) ile başlar, gun gün sürer; o.vurgu(n) → sınıf; o.gizle(n) → sayı yerine "?" ya da boş
  const takvim = (f, bas, gun, o = {}) => {
    const cw = 40, ch = 28, x0 = 10, y0 = 34, sat = Math.ceil((bas - 1 + gun) / 7), s = f.svg(cw * 7 + 20, y0 + ch * sat + (o.alt ? 30 : 10));
    if (o.baslik) s.add(f.text(x0 + (cw * 7) / 2, 10, o.baslik, { size: 12, cls: "b" }));
    GUNL(f).forEach((g, i) => s.add(f.text(x0 + i * cw + cw / 2, 24, g, { size: 11, cls: "mut" })));
    for (let n = 1; n <= gun; n++) {
      const k = bas - 1 + n - 1, i = k % 7, j = Math.floor(k / 7), x = x0 + i * cw, y = y0 + j * ch, sn = o.vurgu ? o.vurgu(n) : "";
      s.add(f.rect(x, y, cw, ch, sn || "obj"), f.rect(x, y, cw, ch, "ln"));
      const yaz = o.gizle ? o.gizle(n) : String(n);
      if (yaz) s.add(f.text(x + cw / 2, y + ch / 2, yaz, { size: 12, cls: sn ? "b" : "" }));
    }
    if (o.alt) s.add(f.text(x0 + (cw * 7) / 2, y0 + ch * sat + 18, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // haftanın günleri şeridi; bugün vurgulu
  const hafta = (f, b, alt) => {
    const s = f.svg(300, 110);
    GUNL(f).forEach((t, i) => s.add(f.rect(10 + i * 40, 30, 40, 34, i === b - 1 ? "liq" : "obj"), f.rect(10 + i * 40, 30, 40, 34, "ln"), f.text(30 + i * 40, 47, t, { size: 12, cls: "b" }), f.text(30 + i * 40, 76, String(i + 1), { size: 10, cls: "mut" })));
    s.add(f.text(30 + (b - 1) * 40, 18, L(f, "bugün", "today", "heute"), { size: 11, cls: "mut" }), f.text(150, 98, alt, { size: 12, cls: "mut" }));
    return s;
  };
  // piramit: satirlar alttan üste; her satır bir dizi yazı
  const piramit = (f, satirlar, o = {}) => {
    const n = satirlar.length, bw = Math.min(64, 300 / satirlar[0].length), bh = 34, W = 320, s = f.svg(W, n * bh + 20 + (o.alt ? 20 : 0));
    satirlar.forEach((sat, k) => {
      const y = 10 + (n - 1 - k) * bh, x0 = (W - sat.length * bw) / 2;
      sat.forEach((t, i) => { const bos = t === "?" || /x/.test(t); s.add(f.rect(x0 + i * bw, y, bw, bh, bos ? "liq2" : k === 0 ? "liq" : "obj"), f.rect(x0 + i * bw, y, bw, bh, "ln"), f.text(x0 + i * bw + bw / 2, y + bh / 2, t, { size: 13, cls: "b" })); });
    });
    if (o.alt) s.add(f.text(W / 2, n * bh + 26, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // çetele: satırlar [ad, işaret sayısı]; beşli gruplar çaprazla kapatılır
  const cetele = (f, satirlar, o = {}) => {
    const W = 330, rh = 34, s = f.svg(W, 30 + satirlar.length * rh + (o.alt ? 22 : 4)), xa = 110;
    s.add(f.rect(10, 10, W - 20, 22, "liq3"), f.text(60, 21, o.bas1 || L(f, "seçenek", "option", "Antwort"), { size: 12, cls: "b" }), f.text(xa + 100, 21, L(f, "çetele", "tally", "Strichliste"), { size: 12, cls: "b" }));
    satirlar.forEach(([ad, n], k) => {
      const y = 32 + k * rh;
      s.add(f.rect(10, y, W - 20, rh, "obj"), f.rect(10, y, W - 20, rh, "ln"), f.line(xa, y, xa, y + rh, "ln"), f.text(60, y + rh / 2, ad, { size: 12 }));
      for (let i = 0; i < n; i++) {
        const g = Math.floor(i / 5), r = i % 5, x = xa + 12 + g * 40 + r * 7;
        if (r < 4) s.add(f.line(x, y + 8, x, y + rh - 8, "ln"));
        else s.add(f.line(x - 30, y + rh - 10, x + 3, y + 10, "ln"));
      }
    });
    if (o.alt) s.add(f.text(W / 2, 30 + satirlar.length * rh + 14, o.alt, { size: 12, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-takvim": [
      (v, f) => takvim(f, v.d, 30, { vurgu: (n) => (n === v.n ? "liq2" : n === 1 ? "liq" : ""), gizle: (n) => (n === 1 || n === v.n ? String(n) : ""), alt: L(f, "ayın " + v.n + ". günü = ?", "day " + v.n + " of the month = ?", v.n + ". Tag des Monats = ?") }),
      (v, f) => takvim(f, v.d, 31, { vurgu: (n) => (n === 1 ? "liq" : ""), gizle: (n) => (n === 1 ? "1" : ""), alt: L(f, "ayın 3. Cuma günü = ?", "3rd Friday of the month = ?", "3. Freitag des Monats = ?") }),
      (v, f) => hafta(f, v.b, L(f, v.N + " gün sonra = ?", "in " + v.N + " days = ?", "in " + v.N + " Tagen = ?")),
      (v, f) => takvim(f, v.d, 30, { vurgu: (n) => { const r = Math.floor((v.d - 2 + n) / 7) - Math.floor((v.d - 2 + v.c) / 7), c = ((v.d - 2 + n) % 7) - ((v.d - 2 + v.c) % 7); return Math.abs(r) <= 1 && Math.abs(c) <= 1 ? "liq" : ""; }, gizle: () => "", alt: L(f, "taralı 9 sayının toplamı ", "sum of the 9 shaded numbers ", "Summe der 9 markierten Zahlen ") + 9 * v.c }),
      (v, f) => takvim(f, v.d, 30, { vurgu: (n) => (n === v.a || n === v.a + 1 || n === v.a + 7 || n === v.a + 8 ? "liq" : ""), gizle: (n) => (n === v.a ? String(n) : ""), alt: L(f, "taralı 4 sayının toplamı = ?", "sum of the 4 shaded numbers = ?", "Summe der 4 markierten Zahlen = ?") }),
    ],
    "mat-9-sayi-piramidi": [
      (v, f) => piramit(f, [[v.a, v.b, v.c].map(String), ["", ""], ["?"]]),
      (v, f) => piramit(f, [[String(v.a), "?", String(v.c)], ["", ""], [String(v.T)]]),
      (v, f) => piramit(f, [[v.a, v.b, v.c, v.e].map(String), ["", "", ""], ["", ""], ["?"]]),
      (v, f) => piramit(f, [["x", "x + 1", "x + 2"], ["", ""], [String(v.T)]], { alt: "x = ?" }),
      (v, f) => piramit(f, [[String(v.a), "", "?"], [String(v.m1), String(v.m2)], [""]]),
    ],
    "mat-9-cetele": [
      (v, f) => cetele(f, [[L(f, "futbol", "football", "Fußball"), v.a], [L(f, "basketbol", "basketball", "Basketball"), v.b], [L(f, "voleybol", "volleyball", "Volleyball"), v.c], [L(f, "yüzme", "swimming", "Schwimmen"), v.e]], { alt: L(f, "en sevilen spor anketi", "favourite sport survey", "Umfrage: Lieblingssport") }),
      (v, f) => cetele(f, [[L(f, "elma", "apple", "Apfel"), v.a], [L(f, "muz", "banana", "Banane"), v.b], [L(f, "çilek", "strawberry", "Erdbeere"), v.c], [L(f, "kiraz", "cherry", "Kirsche"), v.e]]),
      (v, f) => cetele(f, [[L(f, "evet", "yes", "ja"), v.a], [L(f, "hayır", "no", "nein"), v.b], [L(f, "kararsız", "undecided", "unentschieden"), v.c]], { alt: L(f, "toplam " + v.N + " kişi", "total " + v.N + " people", "insgesamt " + v.N + " Personen") }),
      (v, f) => cetele(f, [["0", v.a], ["1", v.b], ["2", v.c], ["3", v.e]], { bas1: L(f, "kardeş sayısı", "siblings", "Geschwister") }),
      (v, f) => cetele(f, [[L(f, "otobüs", "bus", "Bus"), v.a], [L(f, "yürüyerek", "on foot", "zu Fuß"), v.b], [L(f, "servis", "school bus", "Schulbus"), v.c]], { alt: L(f, "her işaret 2 öğrenci", "each mark = 2 students", "jeder Strich = 2 Schüler") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Takvim ----------
  add({
    id: "mat-9-takvim", topic: "mat-sayilar", level: 1,
    ...K({ d: { min: 1, max: 7 }, n: { min: 9, max: 30 }, x: "(d - 1 + n - 1) % 7 + 1", d1: "(d + n - 1) % 7 + 1", d2: "(d + n + 4) % 7 + 1", d3: "(d + n + 1) % 7 + 1", d4: "(d + n + 2) % 7 + 1" }, [],
      T("Şekildeki takvimde ayın 1'i haftanın {d}. günüdür (Pazartesi 1., Pazar 7. gün). Ayın {n}. günü haftanın kaçıncı günüdür?",
        "In the calendar the 1st of the month is day {d} of the week (Monday is day 1, Sunday day 7). Which day of the week is the {n}th?",
        "Im Kalender ist der 1. des Monats der {d}. Wochentag (Montag = 1., Sonntag = 7.). Der wievielte Wochentag ist der {n}.?"),
      S(["Aynı haftanın günü her 7 günde bir tekrar eder.", "Ayın 1'inden {n}. gününe kadar {=n-1} gün ilerlenir; {=n-1} = 7 · {=floor((n-1)/7)} + {=(n-1)%7}.", "Haftanın günü: {d} ile başlayıp {=(n-1)%7} gün ileri sayılır: {x}. gün."],
        ["The same weekday comes back every 7 days.", "From the 1st to the {n}th is {=n-1} days; {=n-1} = 7 · {=floor((n-1)/7)} + {=(n-1)%7}.", "Weekday: start at {d} and count {=(n-1)%7} days on: day {x}."],
        ["Derselbe Wochentag kehrt alle 7 Tage wieder.", "Vom 1. bis zum {n}. sind es {=n-1} Tage; {=n-1} = 7 · {=floor((n-1)/7)} + {=(n-1)%7}.", "Wochentag: bei {d} beginnen und {=(n-1)%7} Tage weiterzählen: Tag {x}."])),
    // Kurgular: ayın n. günü, ayın 3. cuması, N gün sonra, 3 × 3 karenin ortası, 2 × 2 karenin toplamı
    scenarios: [
      {},
      K({ d: { min: 1, max: 7 }, f1: "(5 - d + 7) % 7 + 1", x: "f1 + 14", d1: "f1 + 21", d2: "f1 + 7", d3: "f1 + 15", d4: "f1 + 13" }, [],
        T("Şekildeki 31 günlük ayın 1'i haftanın {d}. günüdür (Pazartesi 1., Cuma 5. gün). Ayın üçüncü Cuma günü ayın kaçıdır?",
          "The 1st of this 31-day month is weekday {d} (Monday is 1, Friday 5). On which date is the third Friday?",
          "Der 1. dieses Monats mit 31 Tagen ist der {d}. Wochentag (Montag = 1, Freitag = 5). Auf welches Datum fällt der dritte Freitag?"),
        S(["İlk Cuma: 1'inden başlayıp 5. güne gelene kadar say; ilk Cuma ayın {f1}. günüdür.", "Her Cuma 7 gün sonra tekrar eder: {f1}, {=f1+7}, {=f1+14}.", "Üçüncü Cuma ayın {x}. günüdür."],
          ["First Friday: count from the 1st until weekday 5; it is the {f1}th.", "Fridays repeat every 7 days: {f1}, {=f1+7}, {=f1+14}.", "The third Friday is the {x}th."],
          ["Erster Freitag: vom 1. bis Wochentag 5 zählen; es ist der {f1}.", "Freitage wiederholen sich alle 7 Tage: {f1}, {=f1+7}, {=f1+14}.", "Der dritte Freitag ist der {x}."])),
      K({ b: { min: 1, max: 7 }, N: { values: [30, 45, 50, 60, 75, 80, 100, 150, 200, 365] }, x: "(b - 1 + N) % 7 + 1", d1: "(b + N) % 7 + 1", d2: "(b + N + 4) % 7 + 1", d3: "(b + N + 1) % 7 + 1", d4: "(b + N + 2) % 7 + 1" }, [],
        T("Bugün haftanın {b}. günüdür (Pazartesi 1., Pazar 7. gün; şekil). Bugünden {N} gün sonra haftanın kaçıncı günü olur?",
          "Today is weekday {b} (Monday is 1, Sunday 7; figure). Which weekday is it {N} days from today?",
          "Heute ist der {b}. Wochentag (Montag = 1, Sonntag = 7; Bild). Welcher Wochentag ist in {N} Tagen?"),
        S(["7 günde bir aynı güne dönülür; önemli olan, {N} sayısının 7'ye bölümünden kalandır.", "{N} = 7 · {=floor(N/7)} + {=N%7}.", "{b}. günden {=N%7} gün ileri: haftanın {x}. günü."],
          ["Every 7 days we are back on the same weekday; what matters is the remainder of {N} divided by 7.", "{N} = 7 · {=floor(N/7)} + {=N%7}.", "From day {b}, {=N%7} days on: weekday {x}."],
          ["Alle 7 Tage ist wieder derselbe Wochentag; entscheidend ist der Rest von {N} geteilt durch 7.", "{N} = 7 · {=floor(N/7)} + {=N%7}.", "Von Tag {b} aus {=N%7} Tage weiter: Wochentag {x}."])),
      K({ d: { min: 1, max: 7 }, c: { min: 9, max: 21 }, x: "c", d1: "c - 8", d2: "c + 1", d3: "c + 7", d4: "9 * c / 8" }, ["(d - 2 + c) % 7 >= 1", "(d - 2 + c) % 7 <= 5", "floor((d - 2 + c) / 7) >= 1", "c + 8 <= 30"],
        T("Şekildeki takvimde 3 × 3'lük bir kare içine alınan 9 sayının toplamı {=9*c} olarak bulunmuştur. Karenin tam ortasındaki sayı kaçtır?",
          "In the calendar a 3 × 3 square encloses 9 numbers whose sum is {=9*c}. What is the number in the very middle?",
          "Im Kalender umschließt ein 3 × 3-Quadrat 9 Zahlen mit der Summe {=9*c}. Welche Zahl steht genau in der Mitte?"),
        S(["Ortadaki sayı m olsun; komşular m ± 1, m ± 7, m ± 6, m ± 8 biçimindedir.", "Karşılıklı sayılar çift çift birbirini götürür: toplam = 9m.", "9m = {=9*c} ⇒ m = {x}."],
          ["Let the middle number be m; the others are m ± 1, m ± 7, m ± 6 and m ± 8.", "Opposite numbers cancel in pairs: the sum is 9m.", "9m = {=9*c} ⇒ m = {x}."],
          ["Die Mittelzahl sei m; die anderen sind m ± 1, m ± 7, m ± 6 und m ± 8.", "Gegenüberliegende Zahlen heben sich paarweise auf: Summe = 9m.", "9m = {=9*c} ⇒ m = {x}."])),
      K({ d: { min: 1, max: 7 }, a: { min: 1, max: 22 }, x: "4 * a + 16", d1: "4 * a + 8", d2: "4 * a + 4", d3: "4 * a", d4: "2 * a + 16" }, ["(d - 2 + a) % 7 <= 5"],
        T("Şekildeki takvimde 2 × 2'lik taralı karenin sol üst köşesinde {a} sayısı vardır. Taralı karedeki dört sayının toplamı kaçtır?",
          "In the calendar the shaded 2 × 2 square has {a} in its top left corner. What is the sum of its four numbers?",
          "Im Kalender steht in der linken oberen Ecke des schraffierten 2 × 2-Quadrats die Zahl {a}. Wie groß ist die Summe seiner vier Zahlen?"),
        S(["Sağındaki sayı {=a+1}, altındaki {=a+7}, çapraz altındaki sayı ise {=a+8} olur.", "Toplam = {a} + {=a+1} + {=a+7} + {=a+8}.", "= 4 · {a} + 16 = {x}."],
          ["The number to its right is {=a+1}, below it {=a+7}, diagonally {=a+8}.", "Sum = {a} + {=a+1} + {=a+7} + {=a+8}.", "= 4 · {a} + 16 = {x}."],
          ["Rechts daneben steht {=a+1}, darunter {=a+7}, schräg darunter {=a+8}.", "Summe = {a} + {=a+1} + {=a+7} + {=a+8}.", "= 4 · {a} + 16 = {x}."])),
    ],
  });

  // ---------- 2) Sayı piramidi ----------
  add({
    id: "mat-9-sayi-piramidi", topic: "mat-cebir", level: 1,
    ...K({ a: { min: 1, max: 15 }, b: { min: 1, max: 15 }, c: { min: 1, max: 15 }, x: "a + 2 * b + c", d1: "a + b + c", d2: "2 * (a + b + c)", d3: "a + b + 2 * c", d4: "2 * a + b + c" }, ["a != c"],
      T("Şekildeki sayı piramidinde her kutudaki sayı, hemen altındaki iki kutudaki sayıların toplamıdır. En alt satırda {a}, {b} ve {c} yazdığına göre en üstteki kutuda hangi sayı vardır?",
        "In the number pyramid each box holds the sum of the two boxes directly below it. The bottom row reads {a}, {b} and {c}. What number is in the top box?",
        "In der Zahlenpyramide steht in jedem Kästchen die Summe der zwei Kästchen darunter. Unten stehen {a}, {b} und {c}. Welche Zahl steht im obersten Kästchen?"),
      S(["İkinci satır: {a} + {b} = {=a+b} ve {b} + {c} = {=b+c}.", "Tepe: {=a+b} + {=b+c}.", "Tepe = {x}."],
        ["Second row: {a} + {b} = {=a+b} and {b} + {c} = {=b+c}.", "Top: {=a+b} + {=b+c}.", "Top = {x}."],
        ["Zweite Reihe: {a} + {b} = {=a+b} und {b} + {c} = {=b+c}.", "Spitze: {=a+b} + {=b+c}.", "Spitze = {x}."])),
    // Kurgular: tabandan tepe, tepeden ortadaki taban sayısı, dört katlı piramit, cebirsel taban, orta satırdan taban
    scenarios: [
      {},
      K({ a: { min: 1, max: 15 }, b: { min: 1, max: 15 }, c: { min: 1, max: 15 }, T: "a + 2 * b + c", x: "b", d1: "T - a - c", d2: "(T - a) / 2", d3: "b + 1", d4: "T / 2" }, ["d2 != x", "d4 != x"],
        T("Şekildeki sayı piramidinde her kutu, altındaki iki kutunun toplamıdır. En altta {a}, ? ve {c}; en üstte {T} yazmaktadır. Soru işaretli kutuda hangi sayı vardır?",
          "In the number pyramid each box is the sum of the two below it. The bottom row is {a}, ? and {c}, and the top is {T}. What number goes in the box with the question mark?",
          "In der Zahlenpyramide ist jedes Kästchen die Summe der zwei darunter. Unten stehen {a}, ? und {c}, oben {T}. Welche Zahl gehört in das Kästchen mit dem Fragezeichen?"),
        S(["Ortadaki sayı t olsun; ikinci satır {a} + t ve t + {c}.", "Tepe: {a} + 2t + {c} = {T} ⇒ 2t = {=T-a-c}.", "t = {x}."],
          ["Let the middle number be t; the second row is {a} + t and t + {c}.", "Top: {a} + 2t + {c} = {T} ⇒ 2t = {=T-a-c}.", "t = {x}."],
          ["Die mittlere Zahl sei t; die zweite Reihe ist {a} + t und t + {c}.", "Spitze: {a} + 2t + {c} = {T} ⇒ 2t = {=T-a-c}.", "t = {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, e: { min: 1, max: 9 }, x: "a + 3 * b + 3 * c + e", d1: "a + b + c + e", d2: "a + 2 * b + 2 * c + e", d3: "3 * (a + b + c + e)", d4: "2 * (a + b + c + e)" }, [],
        T("Şekildeki dört katlı sayı piramidinde her kutu, altındaki iki kutunun toplamıdır. En alt satır {a}, {b}, {c}, {e} olduğuna göre tepedeki sayı kaçtır?",
          "In the four-level number pyramid each box is the sum of the two below it. The bottom row is {a}, {b}, {c}, {e}. What is the number at the top?",
          "In der vierstöckigen Zahlenpyramide ist jedes Kästchen die Summe der zwei darunter. Unten stehen {a}, {b}, {c}, {e}. Welche Zahl steht oben?"),
        S(["2. satır: {=a+b}, {=b+c}, {=c+e}.", "3. satır: {=a+2*b+c}, {=b+2*c+e}.", "Tepe: {=a+2*b+c} + {=b+2*c+e} = {x}."],
          ["Row 2: {=a+b}, {=b+c}, {=c+e}.", "Row 3: {=a+2*b+c}, {=b+2*c+e}.", "Top: {=a+2*b+c} + {=b+2*c+e} = {x}."],
          ["Reihe 2: {=a+b}, {=b+c}, {=c+e}.", "Reihe 3: {=a+2*b+c}, {=b+2*c+e}.", "Spitze: {=a+2*b+c} + {=b+2*c+e} = {x}."])),
      K({ x: { min: 2, max: 20 }, T: "4 * x + 4", d1: "x + 1", d2: "T / 2", d3: "x - 1", d4: "(T - 4) / 2" }, [],
        T("Şekildeki sayı piramidinin en alt satırında x, x + 1 ve x + 2 vardır; her kutu altındaki iki kutunun toplamıdır. Tepedeki sayı {T} olduğuna göre x kaçtır?",
          "The bottom row of the number pyramid holds x, x + 1 and x + 2; each box is the sum of the two below it. The top number is {T}. What is x?",
          "In der untersten Reihe der Zahlenpyramide stehen x, x + 1 und x + 2; jedes Kästchen ist die Summe der zwei darunter. Oben steht {T}. Wie groß ist x?"),
        S(["2. satır: x + (x + 1) = 2x + 1 ve (x + 1) + (x + 2) = 2x + 3.", "Tepe: (2x + 1) + (2x + 3) = 4x + 4 = {T}.", "4x = {=T-4} ⇒ x = {x}."],
          ["Row 2: x + (x + 1) = 2x + 1 and (x + 1) + (x + 2) = 2x + 3.", "Top: (2x + 1) + (2x + 3) = 4x + 4 = {T}.", "4x = {=T-4} ⇒ x = {x}."],
          ["Reihe 2: x + (x + 1) = 2x + 1 und (x + 1) + (x + 2) = 2x + 3.", "Spitze: (2x + 1) + (2x + 3) = 4x + 4 = {T}.", "4x = {=T-4} ⇒ x = {x}."])),
      K({ a: { min: 1, max: 12 }, b: { min: 1, max: 12 }, c: { min: 1, max: 12 }, m1: "a + b", m2: "b + c", x: "c", d1: "m2 - a", d2: "m1 - a", d3: "m2", d4: "c + 1" }, ["d1 != x", "d2 != x"],
        T("Şekildeki sayı piramidinde her kutu, altındaki iki kutunun toplamıdır. En alt satırın ilk sayısı {a}; ikinci satırda {m1} ve {m2} yazmaktadır. En alt satırın soru işaretli son sayısı kaçtır?",
          "In the number pyramid each box is the sum of the two below it. The bottom row starts with {a}; the second row reads {m1} and {m2}. What is the last number of the bottom row (the question mark)?",
          "In der Zahlenpyramide ist jedes Kästchen die Summe der zwei darunter. Die unterste Reihe beginnt mit {a}; in der zweiten Reihe stehen {m1} und {m2}. Welche Zahl steht als letzte unten (Fragezeichen)?"),
        S(["En alt ortadaki sayı: {m1} − {a} = {=m1-a}.", "Son sayı t için: {=m1-a} + t = {m2}.", "t = {m2} − {=m1-a} = {x}."],
          ["Middle number of the bottom row: {m1} − {a} = {=m1-a}.", "For the last number t: {=m1-a} + t = {m2}.", "t = {m2} − {=m1-a} = {x}."],
          ["Mittlere Zahl unten: {m1} − {a} = {=m1-a}.", "Für die letzte Zahl t: {=m1-a} + t = {m2}.", "t = {m2} − {=m1-a} = {x}."])),
    ],
  });

  // ---------- 3) Çetele ----------
  const CT = { a: { min: 3, max: 17 }, b: { min: 3, max: 17 }, c: { min: 3, max: 17 }, e: { min: 3, max: 17 } };
  add({
    id: "mat-9-cetele", topic: "mat-veri", level: 1,
    ...K({ ...CT, x: "a + b + c + e", d1: "a + b + c", d2: "a + b + c + e + 5", d3: "max(a, b, c, e) * 4", d4: "a + b + c + e - 4" }, ["d3 != x"],
      T("Şekildeki çetele tablosu, bir sınıftaki öğrencilerin en sevdiği sporu göstermektedir; her çizgi bir öğrencidir ve beşinci çizgi dört çizginin üstüne çapraz çekilir. Ankete toplam kaç öğrenci katılmıştır?",
        "The tally chart shows each student's favourite sport; every stroke is one student and every fifth stroke is drawn across the four before it. How many students took part in the survey?",
        "Die Strichliste zeigt den Lieblingssport der Klasse; jeder Strich ist eine Person, jeder fünfte Strich wird quer über die vier davor gezogen. Wie viele haben an der Umfrage teilgenommen?"),
      S(["Her çapraz çizilmiş grup 5 öğrencidir; kalan tek çizgiler tek tek sayılır.", "Futbol {a}, basketbol {b}, voleybol {c}, yüzme {e}.", "Toplam = {a} + {b} + {c} + {e} = {x}."],
        ["Each crossed group is 5 students; leftover strokes are counted one by one.", "Football {a}, basketball {b}, volleyball {c}, swimming {e}.", "Total = {a} + {b} + {c} + {e} = {x}."],
        ["Jede durchgestrichene Gruppe sind 5 Personen; übrige Striche zählt man einzeln.", "Fußball {a}, Basketball {b}, Volleyball {c}, Schwimmen {e}.", "Gesamt = {a} + {b} + {c} + {e} = {x}."])),
    // Kurgular: toplam katılımcı, en çok ile en az arasındaki fark, bir seçeneğin yüzdesi, kardeş sayılarının toplamı, işaret başına 2 kişi
    scenarios: [
      {},
      K({ ...CT, x: "max(a, b, c, e) - min(a, b, c, e)", d1: "max(a, b, c, e)", d2: "min(a, b, c, e)", d3: "max(a, b, c, e) - min(a, b, c, e) + 5", d4: "a + b + c + e - max(a, b, c, e)" }, ["x >= 2"],
        T("Şekildeki çetele tablosu öğrencilerin en sevdiği meyveyi göstermektedir. En çok seçilen meyveyi seçen öğrenci sayısı, en az seçilen meyveyi seçenlerden kaç fazladır?",
          "The tally chart shows the students' favourite fruit. How many more students chose the most popular fruit than the least popular one?",
          "Die Strichliste zeigt das Lieblingsobst der Klasse. Wie viele Personen mehr wählten das beliebteste Obst als das am wenigsten gewählte?"),
        S(["Çeteleler: elma {a}, muz {b}, çilek {c}, kiraz {e}.", "En çok {=max(a,b,c,e)}, en az {=min(a,b,c,e)}.", "Fark = {x}."],
          ["Tallies: apple {a}, banana {b}, strawberry {c}, cherry {e}.", "Most {=max(a,b,c,e)}, fewest {=min(a,b,c,e)}.", "Difference = {x}."],
          ["Striche: Apfel {a}, Banane {b}, Erdbeere {c}, Kirsche {e}.", "Am meisten {=max(a,b,c,e)}, am wenigsten {=min(a,b,c,e)}.", "Unterschied = {x}."])),
      K({ k: { min: 1, max: 2 }, N: "20 * k", i: { min: 1, max: 5 }, a: "k * pick(i, 4, 9, 6, 10, 7)", b: "k * pick(i, 10, 6, 9, 5, 8)", c: "N - a - b", x: "100 * a / N", d1: "a", d2: "100 * b / N", d3: "100 * c / N", d4: "100 - 100 * a / N" }, ["c >= 2", "d4 != d2"],
        T("Şekildeki çetele tablosunda {N} kişinin bir soruya verdiği cevaplar görülüyor. \"Evet\" diyenler toplamın yüzde kaçıdır?",
          "The tally chart shows how {N} people answered a question. What percentage answered \"yes\"?",
          "Die Strichliste zeigt die Antworten von {N} Personen auf eine Frage. Wie viel Prozent antworteten mit \"ja\"?"),
        S(["Çeteleden \"evet\" sayısı: {a}.", "Oran: {a}/{N}.", "Yüzde = {a}/{N} · 100 = %{x}."],
          ["\"Yes\" from the tally: {a}.", "Share: {a}/{N}.", "Percentage = {a}/{N} · 100 = {x}%."],
          ["\"Ja\" laut Strichliste: {a}.", "Anteil: {a}/{N}.", "Prozent = {a}/{N} · 100 = {x} %."]), { unit: "%" }),
      K({ ...CT, x: "b + 2 * c + 3 * e", d1: "a + b + c + e", d2: "b + c + e", d3: "a + 2 * b + 3 * c", d4: "6 * (a + b + c + e) / 4" }, ["d4 != x"],
        T("Şekildeki çetele tablosu, öğrencilerin kardeş sayılarını göstermektedir (0, 1, 2 ya da 3 kardeş). Bu öğrencilerin kardeşlerinin toplam sayısı kaçtır?",
          "The tally chart shows how many siblings each student has (0, 1, 2 or 3). How many siblings do these students have altogether?",
          "Die Strichliste zeigt, wie viele Geschwister jede Person hat (0, 1, 2 oder 3). Wie viele Geschwister haben alle zusammen?"),
        S(["Her satırdaki öğrenci sayısı, o satırdaki kardeş sayısıyla çarpılır.", "0 · {a} + 1 · {b} + 2 · {c} + 3 · {e}.", "= {b} + {=2*c} + {=3*e} = {x}."],
          ["Multiply the number of students in each row by that row's sibling count.", "0 · {a} + 1 · {b} + 2 · {c} + 3 · {e}.", "= {b} + {=2*c} + {=3*e} = {x}."],
          ["Die Anzahl in jeder Zeile wird mit der Geschwisterzahl der Zeile multipliziert.", "0 · {a} + 1 · {b} + 2 · {c} + 3 · {e}.", "= {b} + {=2*c} + {=3*e} = {x}."])),
      K({ a: { min: 3, max: 14 }, b: { min: 3, max: 14 }, c: { min: 3, max: 14 }, x: "2 * (a + b + c)", d1: "a + b + c", d2: "2 * (a + b + c) + 2", d3: "2 * (a + b)", d4: "4 * (a + b + c)" }, [],
        T("Şekildeki çetele tablosu öğrencilerin okula geliş biçimini göstermektedir; burada her çizgi 2 öğrenciyi temsil eder. Okulda kaç öğrenci vardır?",
          "The tally chart shows how students get to school; here each stroke stands for 2 students. How many students are there?",
          "Die Strichliste zeigt, wie die Lernenden zur Schule kommen; hier steht jeder Strich für 2 Personen. Wie viele Lernende gibt es?"),
        S(["Çizgiler: otobüs {a}, yürüyerek {b}, servis {c}; toplam {=a+b+c} çizgi.", "Her çizgi 2 öğrenci.", "Öğrenci sayısı = 2 · {=a+b+c} = {x}."],
          ["Strokes: bus {a}, walking {b}, school bus {c}; {=a+b+c} strokes in all.", "Each stroke is 2 students.", "Students = 2 · {=a+b+c} = {x}."],
          ["Striche: Bus {a}, zu Fuß {b}, Schulbus {c}; zusammen {=a+b+c}.", "Jeder Strich sind 2 Personen.", "Anzahl = 2 · {=a+b+c} = {x}."])),
    ],
  });
})();
