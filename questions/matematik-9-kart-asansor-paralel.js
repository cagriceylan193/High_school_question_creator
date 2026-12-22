// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, MAT.9 Geometrik Şekiller): rakam kartlarıyla sayı yazma ve sayma; asansörle
// tam sayılarda hareket (zemin altı katlar); paralel iki doğru ve bir kesenin oluşturduğu açılar (şekilli) (#277). Kalıplar
// TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli
// vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-kart-asansor-paralel.js kartların bütün dizilişlerini tek tek yazarak, asansörü kat kat
// yürüterek, açıları koordinatta doğrular çizip ölçerek (bilinmeyende değer deneyerek) bağımsız olarak hesaplar.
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
  const ISA = (n) => (n < 0 ? "−" + -n : String(n));
  // rakam kartları
  const kartlar = (f, rakamlar, o = {}) => {
    const n = rakamlar.length, ara = 10, kw = Math.min(40, (300 - (n - 1) * ara) / n), kh = 54, W = 320, x0 = (W - n * kw - (n - 1) * ara) / 2, s = f.svg(W, 120);
    rakamlar.forEach((r, i) => { const x = x0 + i * (kw + ara); s.add(f.rect(x, 22, kw, kh, i % 2 ? "liq3" : "liq", 6), f.rect(x, 22, kw, kh, "ln", 6), f.text(x + kw / 2, 22 + kh / 2, String(r), { size: kw < 34 ? 20 : 24, cls: "b" })); });
    if (o.alt) s.add(f.text(W / 2, 100, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // asansör: katlar alt..ust; bas: başlangıç katı; oklar: [[k1, k2], ...] hareketler
  const asansor = (f, alt, ust, bas, oklar = [], o = {}) => {
    const n = ust - alt + 1, kh = Math.min(22, 200 / n), W = 300, y0 = 14 + n * kh, s = f.svg(W, y0 + 26), bx = 110, bw = 60, Y = (k) => y0 - (k - alt + 1) * kh;
    s.add(f.rect(bx, Y(ust), bw, n * kh, "obj"));
    for (let k = alt; k <= ust; k++) {
      s.add(f.line(bx, Y(k) + kh, bx + bw, Y(k) + kh, k === 0 ? "ln thick" : "thin"), f.text(bx - 10, Y(k) + kh / 2, ISA(k), { size: 11, a: "end", cls: k === 0 ? "b" : "" }));
      if (k < 0) s.add(f.rect(bx + bw, Y(k), 14, kh, "liq3"));
    }
    s.add(f.line(bx - 30, Y(0) + kh, bx + bw + 40, Y(0) + kh, "ln thick"), f.text(bx + bw + 44, Y(0) + kh + 4, L(f, "zemin", "ground", "Boden"), { size: 10, cls: "mut", a: "start" }));
    if (bas !== null) s.add(f.rect(bx + 14, Y(bas) + 2, bw - 28, kh - 4, "liq2", 3), f.rect(bx + 14, Y(bas) + 2, bw - 28, kh - 4, "ln", 3));
    oklar.forEach(([a, b], i) => { const x = bx + bw + 30 + i * 22; s.add(f.arrow(x, Y(a) + kh / 2, x, Y(b) + kh / 2, "acc", 6)); if (o.okEt) s.add(f.text(x + 4, (Y(a) + Y(b)) / 2 + kh / 2, o.okEt[i], { size: 10, a: "start", halo: true })); });
    if (o.ikinci !== undefined) s.add(f.rect(bx + 14, Y(o.ikinci) + 2, bw - 28, kh - 4, "liq", 3), f.rect(bx + 14, Y(o.ikinci) + 2, bw - 28, kh - 4, "ln", 3), f.text(bx + bw / 2, Y(o.ikinci) + kh / 2, "B", { size: 10, cls: "b" }), f.text(bx + bw / 2, Y(bas) + kh / 2, "A", { size: 10, cls: "b" }));
    if (o.ust) s.add(f.text(W / 2, 8, o.ust, { size: 11, cls: "mut" }));
    return s;
  };
  // paralel iki doğru (y = 70 ve y = 170) ve açısı phi (derece) olan kesen; et: { "1:0": "a°", "2:2": "?" } → kesişim:bölge
  // bölgeler: 0 = [0, φ], 1 = [φ, 180], 2 = [180, 180 + φ], 3 = [180 + φ, 360] (matematik yönünde)
  const yayP = (cx, cy, r, a1, a2) => { const p = []; for (let i = 0; i <= 16; i++) { const t = ((a1 + ((a2 - a1) * i) / 16) * Math.PI) / 180; p.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); } return p; };
  const paralel = (f, phi, et, o = {}) => {
    const W = 320, s = f.svg(W, 230), yU = 70, yA = 170, t = (phi * Math.PI) / 180, x2 = 150 - 50 / Math.tan(t), x1 = x2 + 100 / Math.tan(t), P = { 1: [x1, yU], 2: [x2, yA] };
    if (o.ic) s.add(f.rect(20, yU, 280, yA - yU, "ghost"));
    s.add(f.line(20, yU, 300, yU, "ln"), f.line(20, yA, 300, yA, "ln"), f.text(306, yU, "d₁", { size: 12, a: "start" }), f.text(306, yA, "d₂", { size: 12, a: "start" }));
    const ux = Math.cos(t), uy = -Math.sin(t), L1 = 50 / Math.sin(t);
    s.add(f.line(x2 - ux * L1, yA - uy * L1, x1 + ux * L1, yU + uy * L1, "ln"), f.text(x1 + ux * L1 + 4, yU + uy * L1, "k", { size: 12, a: "start" }));
    s.add(f.text(26, (yU + yA) / 2, "d₁ ∥ d₂", { size: 11, cls: "mut", a: "start" }));
    Object.entries(et).forEach(([k, yazi]) => {
      const [i, b] = k.split(":").map(Number), [cx, cy] = P[i], a1 = [0, phi, 180, 180 + phi][b], a2 = [phi, 180, 180 + phi, 360][b], m = (((a1 + a2) / 2) * Math.PI) / 180, r = a2 - a1 > 90 ? 16 : 20;
      const d = r + 12 + String(yazi).length * 3.4; s.add(f.polyline(yayP(cx, cy, r, a1, a2), "acc"), f.text(cx + d * Math.cos(m), cy - (r + 14) * Math.sin(m), yazi, { size: 12, halo: true }));
    });
    return s;
  };
  // zikzak: paralel doğrular arasında kırık çizgi; A'daki açı a, B'deki açı b (ikisi de sağa açılır)
  const zikzak = (f, a, b) => {
    const W = 320, s = f.svg(W, 230), yU = 60, yA = 170, xM = 250, yM = yU + (110 * a) / (a + b), ta = Math.tan((a * Math.PI) / 180), tb = Math.tan((b * Math.PI) / 180), xA = xM - (yM - yU) / ta, xB = xM - (yA - yM) / tb;
    s.add(f.line(20, yU, 300, yU, "ln"), f.line(20, yA, 300, yA, "ln"), f.text(306, yU, "d₁", { size: 12, a: "start" }), f.text(306, yA, "d₂", { size: 12, a: "start" }), f.text(26, (yU + yA) / 2, "d₁ ∥ d₂", { size: 11, cls: "mut", a: "start" }));
    s.add(f.polyline([[xA, yU], [xM, yM], [xB, yA]], "ln thick"), f.dot(xA, yU, 3), f.dot(xM, yM, 3), f.dot(xB, yA, 3), f.text(xA - 4, yU - 10, "A", { size: 12 }), f.text(xM + 10, yM, "M", { size: 12, a: "start" }), f.text(xB - 4, yA + 14, "B", { size: 12 }));
    s.add(f.polyline(yayP(xA, yU, 22, -a, 0), "acc"), f.text(xA + 44 * Math.cos((a * Math.PI) / 360), yU + 30 * Math.sin((a * Math.PI) / 360) + 2, a + "°", { size: 12, halo: true }));
    s.add(f.polyline(yayP(xB, yA, 22, 0, b), "acc"), f.text(xB + 44 * Math.cos((b * Math.PI) / 360), yA - 30 * Math.sin((b * Math.PI) / 360) - 2, b + "°", { size: 12, halo: true }));
    const g1 = (Math.atan2(-(yU - yM), xA - xM) * 180) / Math.PI, g2 = (Math.atan2(-(yA - yM), xB - xM) * 180) / Math.PI;
    s.add(f.polyline(yayP(xM, yM, 16, g1, g2 + (g2 < g1 ? 360 : 0)), "acc"), f.text(xM - 30, yM + 4, "?", { size: 13, cls: "b", halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-9-sayi-kartlari": [
      (v, f) => kartlar(f, [v.c, v.a, v.d, v.b], { alt: L(f, "en büyük − en küçük = ?", "largest − smallest = ?", "größte − kleinste = ?") }),
      (v, f) => kartlar(f, [v.b, v.d, v.a, v.c], { alt: L(f, "dört kartın hepsi kullanılır", "all four cards are used", "alle vier Karten werden benutzt") }),
      (v, f) => kartlar(f, [v.d, v.b, v.c, v.a], { alt: L(f, "iki basamaklı sayılar", "two-digit numbers", "zweistellige Zahlen") }),
      (v, f) => kartlar(f, [v.b, 0, v.c, v.a], { alt: L(f, "en küçük dört basamaklı sayı = ?", "smallest four-digit number = ?", "kleinste vierstellige Zahl = ?") }),
      (v, f) => kartlar(f, Array.from({ length: v.n }, (_, i) => i), { alt: L(f, "üç basamaklı, rakamları farklı", "three digits, all different", "dreistellig, verschiedene Ziffern") }),
    ],
    "mat-9-asansor": [
      (v, f) => asansor(f, -3, Math.max(v.e, 4), v.s, [[v.s, v.e]]),
      (v, f) => asansor(f, -3, Math.max(v.e, 4), v.s, [[v.s, v.e]], { ust: L(f, "iki kat arası " + v.h + " m", "floor to floor " + v.h + " m", "Geschosshöhe " + v.h + " m") }),
      (v, f) => asansor(f, -3, 9, v.s, [[v.s, v.s + v.u], [v.s + v.u, v.s + v.u - v.w], [v.s + v.u - v.w, v.s + v.u - v.w + v.z]], { okEt: ["+" + v.u, "−" + v.w, "+" + v.z] }),
      (v, f) => asansor(f, -v.B, v.U, null),
      (v, f) => asansor(f, -3, Math.max(v.b, 4), v.a, [], { ikinci: v.b }),
    ],
    "mat-9-paralel-kesen": [
      (v, f) => paralel(f, v.a, { "1:0": v.a + "°", "2:2": "x" }),
      (v, f) => paralel(f, v.a, { "2:0": v.a + "°", "1:3": "x" }, { ic: true }),
      (v, f) => paralel(f, 2 * v.t + v.p, { "1:2": "2t + " + v.p + "°", "2:0": "3t − " + v.q + "°" }),
      (v, f) => paralel(f, 2 * v.t + v.p, { "2:0": "2t + " + v.p + "°", "1:3": "3t + " + v.q + "°" }),
      (v, f) => zikzak(f, v.a, v.b),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const RAKAM = { a: { min: 1, max: 6 }, b: { min: 2, max: 7 }, c: { min: 3, max: 8 }, d: { min: 4, max: 9 } };
  const SIRALI = ["a < b", "b < c", "c < d"];

  // ---------- 1) Sayı kartları ----------
  add({
    id: "mat-9-sayi-kartlari", topic: "mat-sayilar", level: 1,
    ...K({ ...RAKAM, B: "1000 * d + 100 * c + 10 * b + a", k: "1000 * a + 100 * b + 10 * c + d", x: "B - k", d1: "B + k", d2: "B", d3: "999 * (d - a)", d4: "B - k + 90" }, SIRALI,
      T("Şekildeki dört kartın hepsi birer kez kullanılarak dört basamaklı sayılar yazılıyor. Yazılabilecek en büyük sayı ile en küçük sayının farkı kaçtır?",
        "Four-digit numbers are written using each of the four cards once. What is the difference between the largest and the smallest number that can be written?",
        "Mit jeder der vier Karten genau einmal werden vierstellige Zahlen gelegt. Wie groß ist der Unterschied zwischen der größten und der kleinsten möglichen Zahl?"),
      S(["En büyük sayı için rakamları büyükten küçüğe dizeriz: {B}.", "En küçük sayı için küçükten büyüğe dizeriz: {k}.", "Fark = {B} − {k} = {x}."],
        ["For the largest number put the digits from largest to smallest: {B}.", "For the smallest number put them from smallest to largest: {k}.", "Difference = {B} − {k} = {x}."],
        ["Für die größte Zahl ordnen wir die Ziffern absteigend: {B}.", "Für die kleinste Zahl aufsteigend: {k}.", "Unterschied = {B} − {k} = {x}."])),
    // Kurgular: en büyük − en küçük, çift sayı adedi, iki basamaklı en büyük + en küçük, sıfırlı kartlarla en küçük sayı, üç basamaklı sayı adedi
    scenarios: [
      {},
      K({ ...RAKAM, E: "(1 - a % 2) + (1 - b % 2) + (1 - c % 2) + (1 - d % 2)", x: "6 * E", d1: "24", d2: "2 * E", d3: "4 * E", d4: "3 * E" }, [...SIRALI, "E > 0"],
        T("Şekildeki dört kartın hepsi birer kez kullanılarak dört basamaklı sayılar yazılıyor. Bunlardan kaç tanesi çift sayıdır?",
          "Four-digit numbers are written using each of the four cards once. How many of them are even?",
          "Mit jeder der vier Karten genau einmal werden vierstellige Zahlen gelegt. Wie viele davon sind gerade?"),
        S(["Çift sayının birler basamağı çift rakam olmalı; kartlarda {E} çift rakam var.", "Birler basamağı {E} yolla seçilir, kalan üç kart 3 · 2 · 1 = 6 yolla dizilir.", "Çift sayı adedi = {E} · 6 = {x}."],
          ["An even number must end in an even digit; the cards show {E} even digits.", "The units digit can be chosen in {E} ways, the other three cards can be ordered in 3 · 2 · 1 = 6 ways.", "Number of even numbers = {E} · 6 = {x}."],
          ["Eine gerade Zahl endet auf eine gerade Ziffer; auf den Karten stehen {E} gerade Ziffern.", "Die Einerstelle hat {E} Möglichkeiten, die übrigen drei Karten lassen sich auf 3 · 2 · 1 = 6 Arten legen.", "Anzahl gerader Zahlen = {E} · 6 = {x}."])),
      K({ ...RAKAM, x: "10 * d + c + 10 * a + b", d1: "10 * d + c - 10 * a - b", d2: "10 * d + a + 10 * c + b", d3: "10 * d + c", d4: "10 * d + d + 10 * a + a" }, SIRALI,
        T("Şekildeki kartlardan iki farklı kart seçilip yan yana konarak iki basamaklı sayılar yazılıyor. Yazılabilecek en büyük sayı ile en küçük sayının toplamı kaçtır?",
          "Two different cards are placed side by side to write two-digit numbers. What is the sum of the largest and the smallest number that can be written?",
          "Zwei verschiedene Karten werden nebeneinandergelegt, so entstehen zweistellige Zahlen. Wie groß ist die Summe aus der größten und der kleinsten möglichen Zahl?"),
        S(["En büyük: onlar basamağına en büyük rakam, birler basamağına ikinci en büyük: {=10*d+c}.", "En küçük: onlar basamağına en küçük rakam, birlere ikinci en küçük: {=10*a+b}.", "Toplam = {=10*d+c} + {=10*a+b} = {x}."],
          ["Largest: the largest digit in the tens place, the second largest in the units: {=10*d+c}.", "Smallest: the smallest digit in the tens place, the second smallest in the units: {=10*a+b}.", "Sum = {=10*d+c} + {=10*a+b} = {x}."],
          ["Größte: die größte Ziffer an die Zehnerstelle, die zweitgrößte an die Einerstelle: {=10*d+c}.", "Kleinste: die kleinste Ziffer an die Zehnerstelle, die zweitkleinste an die Einerstelle: {=10*a+b}.", "Summe = {=10*d+c} + {=10*a+b} = {x}."])),
      K({ a: { min: 1, max: 7 }, b: { min: 2, max: 8 }, c: { min: 3, max: 9 }, x: "1000 * a + 10 * b + c", d1: "100 * a + 10 * b + c", d2: "1000 * c + 100 * b + 10 * a", d3: "1000 * a + 100 * b + 10 * c", d4: "1000 * b + 10 * a + c" }, ["a < b", "b < c"],
        T("Şekildeki dört kartın hepsi birer kez kullanılarak dört basamaklı sayılar yazılıyor. Yazılabilecek en küçük sayı kaçtır?",
          "Four-digit numbers are written using each of the four cards once. What is the smallest number that can be written?",
          "Mit jeder der vier Karten genau einmal werden vierstellige Zahlen gelegt. Welches ist die kleinste mögliche Zahl?"),
        S(["0 en başa yazılamaz; binler basamağına sıfır dışındaki en küçük rakam gelir: {a}.", "Kalan rakamları küçükten büyüğe sıralarız: 0, {b}, {c}.", "En küçük sayı = {x}."],
          ["0 cannot be the first digit, so the thousands digit is the smallest non-zero digit: {a}.", "The remaining digits go from smallest to largest: 0, {b}, {c}.", "Smallest number = {x}."],
          ["Die 0 darf nicht vorne stehen; an die Tausenderstelle kommt die kleinste Ziffer ungleich null: {a}.", "Die übrigen Ziffern folgen aufsteigend: 0, {b}, {c}.", "Kleinste Zahl = {x}."])),
      K({ n: { min: 4, max: 8 }, x: "(n - 1) * (n - 1) * (n - 2)", d1: "n * (n - 1) * (n - 2)", d2: "(n - 1) * (n - 1) * (n - 1)", d3: "(n - 1) * (n - 2) * (n - 3)", d4: "n * n * n" }, [],
        T("Şekildeki {n} kart kullanılarak rakamları birbirinden farklı üç basamaklı sayılar yazılıyor. Kaç farklı sayı yazılabilir?",
          "Three-digit numbers with all digits different are written with the {n} cards shown. How many different numbers can be written?",
          "Mit den {n} abgebildeten Karten werden dreistellige Zahlen mit lauter verschiedenen Ziffern gelegt. Wie viele verschiedene Zahlen gibt es?"),
        S(["Yüzler basamağına 0 gelemez: {=n-1} seçenek.", "Onlar basamağına kalan kartlardan biri: {=n-1} seçenek; birler basamağına: {=n-2} seçenek.", "Sayı adedi = {=n-1} · {=n-1} · {=n-2} = {x}."],
          ["The hundreds digit cannot be 0: {=n-1} choices.", "The tens digit is one of the remaining cards: {=n-1} choices; the units digit: {=n-2} choices.", "Count = {=n-1} · {=n-1} · {=n-2} = {x}."],
          ["Die Hunderterstelle darf nicht 0 sein: {=n-1} Möglichkeiten.", "Zehnerstelle: eine der übrigen Karten, {=n-1} Möglichkeiten; Einerstelle: {=n-2} Möglichkeiten.", "Anzahl = {=n-1} · {=n-1} · {=n-2} = {x}."])),
    ],
  });

  // ---------- 2) Asansör ----------
  add({
    id: "mat-9-asansor", topic: "mat-sayilar", level: 1,
    ...K({ s: { min: -3, max: -1 }, e: { min: 2, max: 9 }, x: "e - s", d1: "e + s", d2: "e - s + 1", d3: "e", d4: "e - s - 1" }, [],
      T("Bir binada zemin kat 0, zemin altındaki katlar −1, −2, −3 ile gösteriliyor. Şekildeki asansör {s}. kattan {e}. kata çıkıyor. Asansör kaç kat yukarı çıkmıştır?",
        "In a building the ground floor is 0 and the floors below it are −1, −2, −3. The lift goes up from floor {s} to floor {e}. How many floors does it go up?",
        "In einem Gebäude ist das Erdgeschoss 0, die Geschosse darunter heißen −1, −2, −3. Der Aufzug fährt vom Geschoss {s} ins Geschoss {e}. Wie viele Geschosse fährt er hinauf?"),
      S(["Çıkılan kat sayısı = varılan kat − başlanan kat.", "{e} − ({s}) = {e} + {=-s}.", "Asansör {x} kat yukarı çıkmıştır."],
        ["Floors climbed = final floor − starting floor.", "{e} − ({s}) = {e} + {=-s}.", "The lift goes up {x} floors."],
        ["Gefahrene Geschosse = Zielgeschoss − Startgeschoss.", "{e} − ({s}) = {e} + {=-s}.", "Der Aufzug fährt {x} Geschosse hinauf."])),
    // Kurgular: çıkılan kat sayısı, katlar arası yükseklikle metre, art arda hareketler sonrası kat (zeminin üstünde), düğme sayısı, iki asansör arası
    scenarios: [
      {},
      K({ s: { min: -3, max: -1 }, e: { min: 2, max: 9 }, h: { min: 3, max: 4 }, x: "(e - s) * h", d1: "(e + s) * h", d2: "e * h", d3: "(e - s) * h + h", d4: "e - s" }, [],
        T("Şekildeki binada iki kat arası {h} m'dir (zemin kat 0, zemin altı katlar −1, −2, −3). Asansör {s}. kattan {e}. kata çıkıyor. Asansör kaç metre yükselmiştir?",
          "In the building the height from one floor to the next is {h} m (ground floor 0, floors below −1, −2, −3). The lift goes from floor {s} to floor {e}. How many metres does it rise?",
          "Im Gebäude beträgt die Geschosshöhe {h} m (Erdgeschoss 0, darunter −1, −2, −3). Der Aufzug fährt vom Geschoss {s} ins Geschoss {e}. Um wie viele Meter steigt er?"),
        S(["Kat farkı: {e} − ({s}) = {=e-s}.", "Her kat {h} m: {=e-s} · {h}.", "Yükselme = {x} m."],
          ["Difference in floors: {e} − ({s}) = {=e-s}.", "Each floor is {h} m: {=e-s} · {h}.", "Rise = {x} m."],
          ["Geschossunterschied: {e} − ({s}) = {=e-s}.", "Jedes Geschoss {h} m: {=e-s} · {h}.", "Höhenunterschied = {x} m."]), { unit: "m" }),
      K({ s: { min: -3, max: 2 }, u: { min: 3, max: 7 }, w: { min: 2, max: 6 }, z: { min: 1, max: 5 }, x: "s + u - w + z", d1: "s + u + w + z", d2: "s + u - w - z", d3: "u - w + z", d4: "s + u - w + z + 1" }, ["s + u <= 9", "s + u - w >= -3", "s + u - w + z <= 9", "s != 0"],
        T("Şekildeki asansör {s}. kattadır (zemin kat 0). Önce {u} kat çıkıyor, sonra {w} kat iniyor, en son {z} kat çıkıyor. Asansör en sonunda kaçıncı kattadır?",
          "The lift is on floor {s} (ground floor 0). It goes up {u} floors, then down {w} floors, and finally up {z} floors. On which floor does it end up?",
          "Der Aufzug steht im Geschoss {s} (Erdgeschoss 0). Er fährt {u} Geschosse hinauf, dann {w} hinunter und zuletzt {z} hinauf. In welchem Geschoss hält er am Ende?"),
        S(["Çıkmayı +, inmeyi − ile yazarız: {s} + {u} − {w} + {z}.", "{s} + {u} = {=s+u}; {=s+u} − {w} = {=s+u-w}.", "{=s+u-w} + {z} = {x}. kat."],
          ["Write going up as + and going down as −: {s} + {u} − {w} + {z}.", "{s} + {u} = {=s+u}; {=s+u} − {w} = {=s+u-w}.", "{=s+u-w} + {z} = floor {x}."],
          ["Hinauf als +, hinunter als −: {s} + {u} − {w} + {z}.", "{s} + {u} = {=s+u}; {=s+u} − {w} = {=s+u-w}.", "{=s+u-w} + {z} = Geschoss {x}."])),
      K({ B: { min: 1, max: 4 }, U: { min: 4, max: 9 }, x: "B + U + 1", d1: "B + U", d2: "U - B", d3: "U + 1", d4: "B + U + 2" }, [],
        T("Şekildeki binada zemin kat (0), zeminin altında {B} kat ve zeminin üstünde {U} kat vardır. Asansörde her kat için bir düğme bulunduğuna göre kaç düğme vardır?",
          "The building has a ground floor (0), {B} floors below ground and {U} floors above. The lift has one button for each floor. How many buttons are there?",
          "Das Gebäude hat ein Erdgeschoss (0), {B} Geschosse darunter und {U} darüber. Der Aufzug hat für jedes Geschoss eine Taste. Wie viele Tasten sind es?"),
        S(["Katlar −{B} ile {U} arasındaki tam sayılardır.", "Negatif katlar {B} tane, pozitif katlar {U} tane, bir de zemin kat (0) var.", "Düğme sayısı = {B} + {U} + 1 = {x}."],
          ["The floors are the integers from −{B} to {U}.", "There are {B} negative floors, {U} positive floors and the ground floor (0).", "Buttons = {B} + {U} + 1 = {x}."],
          ["Die Geschosse sind die ganzen Zahlen von −{B} bis {U}.", "Es gibt {B} negative, {U} positive Geschosse und das Erdgeschoss (0).", "Tasten = {B} + {U} + 1 = {x}."])),
      K({ a: { min: -3, max: -1 }, b: { min: 1, max: 9 }, x: "b - a", d1: "b + a", d2: "b", d3: "b - a + 1", d4: "b - a - 1" }, [],
        T("Şekildeki binada A asansörü {a}. katta, B asansörü {b}. kattadır (zemin kat 0). İki asansör arasında kaç kat fark vardır?",
          "In the building, lift A is on floor {a} and lift B is on floor {b} (ground floor 0). How many floors apart are the two lifts?",
          "Im Gebäude steht Aufzug A im Geschoss {a} und Aufzug B im Geschoss {b} (Erdgeschoss 0). Wie viele Geschosse liegen zwischen den beiden?"),
        S(["Fark = büyük kat − küçük kat.", "{b} − ({a}) = {b} + {=-a}.", "Fark = {x} kat."],
          ["Difference = higher floor − lower floor.", "{b} − ({a}) = {b} + {=-a}.", "Difference = {x} floors."],
          ["Unterschied = höheres Geschoss − tieferes Geschoss.", "{b} − ({a}) = {b} + {=-a}.", "Unterschied = {x} Geschosse."])),
    ],
  });

  // ---------- 3) Paralel doğrular ve kesen ----------
  add({
    id: "mat-9-paralel-kesen", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 40, max: 80 }, x: "a", d1: "180 - a", d2: "90 - a", d3: "2 * a", d4: "a + 10" }, ["a % 5 == 0"],
      T("Şekilde d₁ ∥ d₂ doğrularını k doğrusu kesiyor. İşaretli açılardan biri {a}° olduğuna göre x kaç derecedir?",
        "The line k cuts the parallel lines d₁ ∥ d₂. One marked angle is {a}°. What is x in degrees?",
        "Die Gerade k schneidet die Parallelen d₁ ∥ d₂. Ein markierter Winkel beträgt {a}°. Wie viel Grad ist x?"),
      S(["{a}° açısı d₁'in üstünde ve k'nin sağında; x ise d₂'nin altında ve k'nin solunda.", "Bu iki açı, paralellerin dışında kesenin farklı yanlarındadır (ters açılar), birbirine eşittir.", "x = {x}°."],
        ["The {a}° angle is above d₁ to the right of k; x is below d₂ to the left of k.", "These lie outside the parallels on opposite sides of the transversal (alternate exterior angles), so they are equal.", "x = {x}°."],
        ["Der Winkel {a}° liegt über d₁ rechts von k; x liegt unter d₂ links von k.", "Beide liegen außerhalb der Parallelen auf verschiedenen Seiten der Schnittgeraden (Wechselwinkel), sie sind gleich groß.", "x = {x}°."]), { unit: "°" }),
    // Kurgular: dış ters açılar, karşı durumlu açılar (toplam 180), iç ters açılarla denklem, karşı durumlu açılarla denklem, zikzak (kırık çizgi)
    scenarios: [
      {},
      K({ a: { min: 40, max: 80 }, x: "180 - a", d1: "a", d2: "90 + a", d3: "360 - a", d4: "180 - 2 * a" }, ["a % 5 == 0"],
        T("Şekilde d₁ ∥ d₂ doğrularını k doğrusu kesiyor. d₂ üzerindeki açı {a}° olduğuna göre d₁ üzerindeki x açısı kaç derecedir?",
          "The line k cuts the parallel lines d₁ ∥ d₂. The angle at d₂ is {a}°. What is the angle x at d₁ in degrees?",
          "Die Gerade k schneidet die Parallelen d₁ ∥ d₂. Der Winkel an d₂ beträgt {a}°. Wie viel Grad ist der Winkel x an d₁?"),
        S(["İki açı da paralellerin arasında ve kesenin aynı (sağ) yanındadır: karşı durumlu açılar.", "Karşı durumlu açıların toplamı 180°'dir: x + {a} = 180.", "x = 180 − {a} = {x}°."],
          ["Both angles are between the parallels on the same (right) side of the transversal: co-interior angles.", "Co-interior angles add up to 180°: x + {a} = 180.", "x = 180 − {a} = {x}°."],
          ["Beide Winkel liegen zwischen den Parallelen auf derselben (rechten) Seite der Schnittgeraden: Nachbarwinkel an Parallelen.", "Sie ergänzen sich zu 180°: x + {a} = 180.", "x = 180 − {a} = {x}°."]), { unit: "°" }),
      K({ p: { min: 5, max: 15 }, q: { min: 5, max: 15 }, t: "p + q", x: "t", d1: "2 * t + p", d2: "t + 10", d3: "t - 5", d4: "2 * p + q" }, [],
        T("Şekilde d₁ ∥ d₂ doğrularını k doğrusu kesiyor. İşaretli açılar (2t + {p})° ve (3t − {q})° olduğuna göre t kaçtır?",
          "The line k cuts the parallel lines d₁ ∥ d₂. The marked angles are (2t + {p})° and (3t − {q})°. What is t?",
          "Die Gerade k schneidet die Parallelen d₁ ∥ d₂. Die markierten Winkel sind (2t + {p})° und (3t − {q})°. Wie groß ist t?"),
        S(["İki açı paralellerin arasında, kesenin farklı yanlarındadır: iç ters açılar eşittir.", "2t + {p} = 3t − {q} ⇒ {p} + {q} = 3t − 2t.", "t = {x}."],
          ["Both angles lie between the parallels on opposite sides of the transversal: alternate interior angles are equal.", "2t + {p} = 3t − {q} ⇒ {p} + {q} = 3t − 2t.", "t = {x}."],
          ["Beide Winkel liegen zwischen den Parallelen auf verschiedenen Seiten der Schnittgeraden: Wechselwinkel sind gleich.", "2t + {p} = 3t − {q} ⇒ {p} + {q} = 3t − 2t.", "t = {x}."])),
      K({ t: { min: 10, max: 25 }, p: { min: 5, max: 20 }, q: "180 - 5 * t - p", x: "t", d1: "2 * t + p", d2: "3 * t + q", d3: "t + 5", d4: "t - 4" }, ["2 * t + p < 90", "2 * t + p >= 35"],
        T("Şekildeki paralel d₁ ve d₂ doğrularının arasında, k keseninin sağ yanında kalan iki açı (2t + {p})° ve (3t + {q})° olarak verilmiştir. Buna göre t kaçtır?",
          "Between the parallel lines d₁ and d₂, on the right of the transversal k, the two angles are (2t + {p})° and (3t + {q})°. Find t.",
          "Zwischen den parallelen Geraden d₁ und d₂ liegen rechts der Schnittgeraden k die beiden Winkel (2t + {p})° und (3t + {q})°. Bestimme t."),
        S(["İki açı paralellerin arasında ve kesenin aynı yanındadır: toplamları 180°.", "(2t + {p}) + (3t + {q}) = 180 ⇒ 5t + {=p+q} = 180 ⇒ 5t = {=180-p-q}.", "t = {x}."],
          ["Both angles are between the parallels on the same side of the transversal: they add up to 180°.", "(2t + {p}) + (3t + {q}) = 180 ⇒ 5t + {=p+q} = 180 ⇒ 5t = {=180-p-q}.", "t = {x}."],
          ["Beide Winkel liegen zwischen den Parallelen auf derselben Seite der Schnittgeraden: zusammen 180°.", "(2t + {p}) + (3t + {q}) = 180 ⇒ 5t + {=p+q} = 180 ⇒ 5t = {=180-p-q}.", "t = {x}."])),
      K({ a: { min: 20, max: 60 }, b: { min: 20, max: 60 }, x: "a + b", d1: "180 - a - b", d2: "abs(a - b)", d3: "2 * a", d4: "a + b + 10" }, ["a % 5 == 0", "b % 5 == 0", "a + b < 120"],
        T("Şekilde d₁ ∥ d₂ ve A, B noktaları bu doğrular üzerindedir. İşaretli açılar {a}° ve {b}° olduğuna göre AMB açısı (?) kaç derecedir?",
          "In the figure d₁ ∥ d₂ and A, B lie on these lines. The marked angles are {a}° and {b}°. What is angle AMB (?) in degrees?",
          "In der Abbildung ist d₁ ∥ d₂, A und B liegen auf diesen Geraden. Die markierten Winkel sind {a}° und {b}°. Wie viel Grad ist der Winkel AMB (?)?"),
        S(["M'den d₁ ve d₂'ye paralel bir doğru çizeriz; AMB açısı iki parçaya ayrılır.", "Üst parça {a}° açısıyla, alt parça {b}° açısıyla iç ters açıdır (eşit).", "AMB = {a} + {b} = {x}°."],
          ["Draw a line through M parallel to d₁ and d₂; it splits angle AMB into two parts.", "The upper part equals {a}° and the lower part equals {b}° (alternate angles).", "AMB = {a} + {b} = {x}°."],
          ["Wir ziehen durch M eine Parallele zu d₁ und d₂; sie teilt den Winkel AMB in zwei Teile.", "Der obere Teil ist gleich {a}°, der untere gleich {b}° (Wechselwinkel).", "AMB = {a} + {b} = {x}°."]), { unit: "°" }),
    ],
  });
})();
