// MATEMATİK · 9. ve 10. sınıf (Maarif MAT.9 Sayılar, MAT.10 Üçgenler): çubukları ve kumaşı artıksız en büyük eş
// parçalara kesmede EBOB; durak durak otobüs yolcu sayısında tam sayılarla işlem; merdiven halısında basamak boyları ve
// Pisagor ile rampa uzunluğu (şekilli) (#281). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp
// kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-ebob-otobus-merdiven.js parça boyunu büyükten küçüğe deneyerek,
// yolcuları durak durak sayarak, merdiveni basamak basamak çizip uzunlukları toplayarak bağımsız olarak hesaplar.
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
  // çubuklar: uzunluklar (cm), kesik: parça boyu ya da null
  const cubuklar = (f, uz, kesik, o = {}) => {
    const s = f.svg(320, 50 + uz.length * 44), m = Math.max(...uz), sc = 250 / m;
    uz.forEach((u, i) => {
      const y = 22 + i * 44;
      s.add(f.rect(30, y, u * sc, 18, ["liq", "liq2", "liq3"][i % 3], 3), f.rect(30, y, u * sc, 18, "ln", 3), f.text(30 + u * sc + 6, y + 9, u + " cm", { size: 12, a: "start" }));
      if (kesik) for (let k = kesik; k < u; k += kesik) s.add(f.line(30 + k * sc, y - 4, 30 + k * sc, y + 22, "dash"));
    });
    if (o.alt) s.add(f.text(160, 40 + uz.length * 44, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  const kumas = (f, a, b, g) => {
    const s = f.svg(320, 200), sc = Math.min(220 / a, 140 / b), x0 = 180 - (a * sc) / 2, y0 = 20;
    s.add(f.rect(x0, y0, a * sc, b * sc, "liq3"), f.rect(x0, y0, a * sc, b * sc, "ln"));
    if (g) { for (let x = g; x < a; x += g) s.add(f.line(x0 + x * sc, y0, x0 + x * sc, y0 + b * sc, "dash")); for (let y = g; y < b; y += g) s.add(f.line(x0, y0 + y * sc, x0 + a * sc, y0 + y * sc, "dash")); }
    s.add(f.text(160, y0 + b * sc + 20, a + " cm", { size: 12 }), f.text(x0 - 6, y0 + (b * sc) / 2, b + " cm", { size: 12, a: "end" }));
    return s;
  };
  // otobüs hattı: duraklar [[binen, inen]] (null → ?)
  const hat = (f, bas, duraklar, o = {}) => {
    const n = duraklar.length, s = f.svg(320, 170), x0 = 40, dx = (260) / n;
    for (let i = 0; i < n; i++) s.add(f.line(x0 + i * dx + (i ? 11 : 14), 90, x0 + (i + 1) * dx - 11, 90, "ln thick"));
    s.add(f.rect(x0 - 30, 66, 44, 22, "liq2", 5), f.rect(x0 - 30, 66, 44, 22, "ln", 5), f.text(x0 - 8, 77, bas === null ? "?" : String(bas), { size: 12, cls: "b" }), f.text(x0 - 8, 104, L(f, "başlangıç", "start", "Start"), { size: 10, cls: "mut" }));
    duraklar.forEach(([bin, in_], i) => {
      const x = x0 + (i + 1) * dx;
      s.add(f.circle(x, 90, 10, "obj"), f.circle(x, 90, 10, "ln"), f.text(x, 90, String(i + 1), { size: 10, cls: "b" }));
      s.add(f.text(x, 66, "+" + (bin === null ? "?" : bin), { size: 12, cls: "b" }), f.text(x, 116, "−" + (in_ === null ? "?" : in_), { size: 12, cls: "b" }));
    });
    s.add(f.text(x0 + n * dx, 140, o.son === undefined ? "?" : o.son, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 162, o.alt, { size: 11, cls: "mut" }));
    s.add(f.text(10, 40, L(f, "binen", "on", "ein"), { size: 10, cls: "mut", a: "start" }), f.text(10, 140, L(f, "inen", "off", "aus"), { size: 10, cls: "mut", a: "start" }));
    return s;
  };
  // merdiven: n basamak, rıht h, basamak w (cm); halı: kalın çizgi
  const merdiven = (f, n, h, w, o = {}) => {
    const k = Math.min(n, 8), s = f.svg(320, 216), sc = Math.min(230 / (k * w), 160 / (k * h)), x0 = 54, y0 = 190, P = [[x0, y0]];
    for (let i = 0; i < k; i++) { const [x, y] = P[P.length - 1]; P.push([x, y - h * sc], [x + w * sc, y - h * sc]); }
    s.add(f.poly([...P, [P[P.length - 1][0], y0]], "obj"), f.polyline(P, o.hali ? "acc" : "ln thick"));
    if (o.rampa) s.add(f.line(x0, y0, P[P.length - 1][0], P[P.length - 1][1], "dash"));
    s.add(f.text(x0 - 9, y0 - (h * sc) / 2, h + " cm", { size: 11, a: "end" }), f.line(x0, y0 + 8, x0 + w * sc, y0 + 8, "thin"), f.text(x0 + (w * sc) / 2 + 4, y0 + 18, w + " cm", { size: 11, a: "start" }));
    if (n > k) s.add(f.text(P[P.length - 1][0] + 10, P[P.length - 1][1], "…", { size: 14, a: "start" }));
    if (o.ust) s.add(f.text(310, 16, o.ust, { size: 11, a: "end", cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-ebob-kesme": [
      (v, f) => cubuklar(f, [v.a, v.b], null, { alt: L(f, "en uzun eş parça = ?", "longest equal piece = ?", "längstes gleiches Stück = ?") }),
      (v, f) => cubuklar(f, [v.a, v.b], v.g, { alt: L(f, "parça sayısı = ?", "number of pieces = ?", "Anzahl der Stücke = ?") }),
      (v, f) => cubuklar(f, [v.a, v.b, v.c], null),
      (v, f) => kumas(f, v.a, v.b, v.g),
      (v, f) => cubuklar(f, [v.a, v.b], v.g, { alt: L(f, "kesim sayısı = ?", "number of cuts = ?", "Anzahl der Schnitte = ?") }),
    ],
    "mat-9-otobus-yolcu": [
      (v, f) => hat(f, v.p, [[v.b1, v.i1], [v.b2, v.i2], [v.b3, v.i3]]),
      (v, f) => hat(f, v.p, [[v.b1, v.i1], [v.b2, v.i2], [v.b3, v.i3]], { son: String(v.p + v.b1 - v.i1 + v.b2 - v.i2 + v.b3 - v.i3), alt: L(f, "inenlerin toplamı = ?", "total off = ?", "insgesamt ausgestiegen = ?") }),
      (v, f) => hat(f, v.p, [[v.b1, v.i1], [null, v.i2], [v.b3, v.i3]], { son: String(v.Sn) }),
      (v, f) => hat(f, null, [[v.b1, v.i1], [v.b2, v.i2], [v.b3, v.i3]], { son: String(v.Sn) }),
      (v, f) => hat(f, v.p, [[v.b1, v.i1], [v.b2, v.i2], [v.b3, v.i3]], { alt: L(f, "kapasite " + v.C + " kişi", "capacity " + v.C, "Kapazität " + v.C) }),
    ],
    "mat-10-merdiven-hali": [
      (v, f) => merdiven(f, v.n, v.h, v.w, { hali: true, ust: v.n + L(f, " basamak", " steps", " Stufen") }),
      (v, f) => merdiven(f, v.n, v.h, v.w, { ust: v.n + L(f, " basamak", " steps", " Stufen") }),
      (v, f) => merdiven(f, v.n, v.h, v.w, { rampa: true, ust: v.n + L(f, " basamak", " steps", " Stufen") }),
      (v, f) => merdiven(f, v.n, v.h, v.w, { hali: true, ust: L(f, "halı eni " + v.Wh + " cm", "carpet width " + v.Wh + " cm", "Teppichbreite " + v.Wh + " cm") }),
      (v, f) => merdiven(f, v.x, v.h, v.w, { ust: L(f, "toplam yükseklik " + v.H + " cm", "total height " + v.H + " cm", "Gesamthöhe " + v.H + " cm") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const EB = { g: { min: 2, max: 12 }, m1: { min: 2, max: 9 }, m2: { min: 2, max: 9 }, a: "g * m1", b: "g * m2" };
  const EBW = ["m1 > m2", "gcd(m1, m2) == 1", "a <= 120"];

  // ---------- 1) EBOB ile kesme ----------
  add({
    id: "mat-9-ebob-kesme", topic: "mat-sayilar", level: 2,
    ...K({ ...EB, x: "g", d1: "2 * g", d2: "m1", d3: "a - b", d4: "lcm(a, b)" }, [...EBW, "a - b != g", "m1 != g"],
      T("Şekildeki {a} cm ve {b} cm uzunluğundaki iki çubuk, hiç artmayacak biçimde eşit uzunlukta parçalara kesilecektir. Parçalar en çok kaç cm uzunluğunda olabilir?",
        "The two rods, {a} cm and {b} cm long, are to be cut into pieces of equal length with nothing left over. What is the greatest possible length of a piece, in cm?",
        "Die beiden Stäbe mit {a} cm und {b} cm Länge sollen ohne Rest in gleich lange Stücke geschnitten werden. Wie lang kann ein Stück höchstens sein, in cm?"),
      S(["Parça boyu hem {a} hem {b} sayısını tam bölmelidir: ortak bölen.", "En uzun parça için en büyük ortak bölen: EBOB({a}, {b}).", "EBOB = {x} cm."],
        ["The piece length must divide both {a} and {b}: a common divisor.", "For the longest piece take the greatest common divisor: gcd({a}, {b}).", "gcd = {x} cm."],
        ["Die Stücklänge muss {a} und {b} teilen: ein gemeinsamer Teiler.", "Für das längste Stück nimmt man den größten gemeinsamen Teiler: ggT({a}, {b}).", "ggT = {x} cm."]), { unit: "cm" }),
    // Kurgular: en uzun parça, toplam parça sayısı, üç çubuk, kumaştan en büyük kare, kesim sayısı
    scenarios: [
      {},
      K({ ...EB, x: "m1 + m2", d1: "m1 * m2", d2: "g", d3: "m1 + m2 - 2", d4: "m1 + m2 + 2" }, [...EBW, "g != m1 + m2"],
        T("Şekildeki {a} cm ve {b} cm uzunluğundaki iki çubuk, artmadan ve mümkün olan en uzun eş parçalara kesiliyor. Toplam kaç parça elde edilir?",
          "The rods of {a} cm and {b} cm are cut into the longest possible equal pieces with nothing left over. How many pieces are there in all?",
          "Die Stäbe mit {a} cm und {b} cm werden ohne Rest in möglichst lange gleiche Stücke geschnitten. Wie viele Stücke entstehen insgesamt?"),
        S(["Parça boyu EBOB({a}, {b}) = {g} cm.", "Parçalar: {a} ÷ {g} = {m1} ve {b} ÷ {g} = {m2}.", "Toplam = {m1} + {m2} = {x}."],
          ["Piece length: gcd({a}, {b}) = {g} cm.", "Pieces: {a} ÷ {g} = {m1} and {b} ÷ {g} = {m2}.", "Total = {m1} + {m2} = {x}."],
          ["Stücklänge: ggT({a}, {b}) = {g} cm.", "Stücke: {a} ÷ {g} = {m1} und {b} ÷ {g} = {m2}.", "Gesamt = {m1} + {m2} = {x}."])),
      K({ g: { min: 2, max: 10 }, m1: { min: 2, max: 9 }, m2: { min: 2, max: 9 }, m3: { min: 2, max: 9 }, a: "g * m1", b: "g * m2", c: "g * m3", x: "g", d1: "3 * g", d2: "g * m3", d3: "2 * g", d4: "g + 1" }, ["gcd(gcd(m1, m2), m3) == 1", "m1 > m2", "m2 > m3", "a <= 120"],
        T("Şekildeki {a} cm, {b} cm ve {c} cm uzunluğundaki üç çubuk, hiç artmadan eşit uzunlukta parçalara kesilecektir. Parçalar en çok kaç cm olabilir?",
          "The three rods, {a} cm, {b} cm and {c} cm long, are to be cut into equal pieces with nothing left over. What is the greatest possible length of a piece, in cm?",
          "Die drei Stäbe mit {a} cm, {b} cm und {c} cm sollen ohne Rest in gleich lange Stücke geschnitten werden. Wie lang kann ein Stück höchstens sein, in cm?"),
        S(["Parça boyu üç sayının da ortak böleni olmalı.", "EBOB({a}, {b}, {c}) = EBOB(EBOB({a}, {b}), {c}).", "EBOB = {x} cm."],
          ["The piece length must divide all three numbers.", "gcd({a}, {b}, {c}) = gcd(gcd({a}, {b}), {c}).", "gcd = {x} cm."],
          ["Die Stücklänge muss alle drei Zahlen teilen.", "ggT({a}, {b}, {c}) = ggT(ggT({a}, {b}), {c}).", "ggT = {x} cm."]), { unit: "cm" }),
      K({ ...EB, x: "m1 * m2", d1: "m1 + m2", d2: "g * g", d3: "a * b / g", d4: "2 * (m1 + m2)" }, [...EBW, "m1 * m2 <= 60"],
        T("Şekildeki {a} cm × {b} cm boyutlarındaki kumaş, hiç artmayacak biçimde mümkün olan en büyük eş karelere kesiliyor. Kaç kare elde edilir?",
          "The {a} cm × {b} cm cloth is cut into the largest possible equal squares with nothing left over. How many squares are there?",
          "Das Tuch {a} cm × {b} cm wird ohne Rest in möglichst große gleiche Quadrate geschnitten. Wie viele Quadrate entstehen?"),
        S(["Karenin kenarı EBOB({a}, {b}) = {g} cm.", "Bir kenarda {a} ÷ {g} = {m1}, diğerinde {b} ÷ {g} = {m2} kare.", "Kare sayısı = {m1} · {m2} = {x}."],
          ["The side of a square is gcd({a}, {b}) = {g} cm.", "Along one side {a} ÷ {g} = {m1}, along the other {b} ÷ {g} = {m2} squares.", "Squares = {m1} · {m2} = {x}."],
          ["Die Quadratseite ist ggT({a}, {b}) = {g} cm.", "Entlang einer Seite {a} ÷ {g} = {m1}, entlang der anderen {b} ÷ {g} = {m2} Quadrate.", "Quadrate = {m1} · {m2} = {x}."])),
      K({ ...EB, x: "m1 + m2 - 2", d1: "m1 + m2", d2: "m1 + m2 - 1", d3: "m1 * m2", d4: "m1 + m2 + 1" }, [...EBW],
        T("Bir marangoz, şekildeki {a} cm ve {b} cm uzunluğundaki iki tahtayı artık kalmayacak biçimde mümkün olan en uzun eş parçalara bölecektir. Testereyle toplam kaç kez kesmesi gerekir?",
          "A carpenter will divide the two boards, {a} cm and {b} cm long, into the longest possible equal pieces with nothing left over. How many saw cuts are needed in all?",
          "Ein Tischler teilt die beiden Bretter mit {a} cm und {b} cm ohne Rest in möglichst lange gleiche Stücke. Wie viele Sägeschnitte braucht er insgesamt?"),
        S(["Parça boyu EBOB = {g} cm: {m1} ve {m2} parça.", "Bir çubuktan k parça için k − 1 kesim yapılır.", "Kesim = ({m1} − 1) + ({m2} − 1) = {x}."],
          ["Piece length gcd = {g} cm: {m1} and {m2} pieces.", "k pieces from one rod need k − 1 cuts.", "Cuts = ({m1} − 1) + ({m2} − 1) = {x}."],
          ["Stücklänge ggT = {g} cm: {m1} und {m2} Stücke.", "Für k Stücke aus einem Stab braucht man k − 1 Schnitte.", "Schnitte = ({m1} − 1) + ({m2} − 1) = {x}."])),
    ],
  });

  // ---------- 2) Otobüs yolcuları ----------
  const OT = { p: { min: 5, max: 25 }, b1: { min: 1, max: 12 }, i1: { min: 1, max: 12 }, b2: { min: 1, max: 12 }, i2: { min: 1, max: 12 }, b3: { min: 1, max: 12 }, i3: { min: 1, max: 12 } };
  const OTW = ["i1 <= p", "i2 <= p + b1 - i1", "i3 <= p + b1 - i1 + b2 - i2"];
  add({
    id: "mat-9-otobus-yolcu", topic: "mat-sayilar", level: 1,
    ...K({ ...OT, x: "p + b1 - i1 + b2 - i2 + b3 - i3", d1: "p + b1 + b2 + b3", d2: "p - i1 - i2 - i3 + b1", d3: "p + b1 - i1 + b2 - i2 + b3 - i3 + 2", d4: "b1 + b2 + b3 - i1 - i2 - i3 + 10" }, OTW,
      T("Şekildeki otobüs yola {p} yolcuyla çıkıyor. Duraklarda binen (+) ve inen (−) yolcu sayıları şekilde verilmiştir. 3. duraktan sonra otobüste kaç yolcu vardır?",
        "The bus sets off with {p} passengers. The numbers getting on (+) and off (−) at each stop are shown. How many passengers are on the bus after stop 3?",
        "Der Bus fährt mit {p} Fahrgästen los. Die Zahlen der Zu- (+) und Aussteigenden (−) an jeder Haltestelle sind angegeben. Wie viele Fahrgäste sind nach Haltestelle 3 im Bus?"),
      S(["1. durak: {p} + {b1} − {i1} = {=p+b1-i1}.", "2. durak: {=p+b1-i1} + {b2} − {i2} = {=p+b1-i1+b2-i2}.", "3. durak: {=p+b1-i1+b2-i2} + {b3} − {i3} = {x}."],
        ["Stop 1: {p} + {b1} − {i1} = {=p+b1-i1}.", "Stop 2: {=p+b1-i1} + {b2} − {i2} = {=p+b1-i1+b2-i2}.", "Stop 3: {=p+b1-i1+b2-i2} + {b3} − {i3} = {x}."],
        ["Haltestelle 1: {p} + {b1} − {i1} = {=p+b1-i1}.", "Haltestelle 2: {=p+b1-i1} + {b2} − {i2} = {=p+b1-i1+b2-i2}.", "Haltestelle 3: {=p+b1-i1+b2-i2} + {b3} − {i3} = {x}."])),
    // Kurgular: son yolcu sayısı, inenlerin toplamı, eksik binen sayısı, başlangıç sayısı, boş koltuk
    scenarios: [
      {},
      K({ ...OT, x: "i1 + i2 + i3", d1: "b1 + b2 + b3", d2: "i1 + i2 + i3 + 1", d3: "p + i1 + i2 + i3", d4: "abs(b1 + b2 + b3 - i1 - i2 - i3) + 1" }, [...OTW, "b1 + b2 + b3 != i1 + i2 + i3"],
        T("Şekildeki otobüs yola {p} yolcuyla çıkıyor ve duraklarda binen (+) ve inen (−) sayıları şekilde verilmiştir. Üç durakta toplam kaç yolcu inmiştir?",
          "The bus sets off with {p} passengers; the numbers getting on (+) and off (−) are shown. How many passengers got off at the three stops altogether?",
          "Der Bus fährt mit {p} Fahrgästen los; Zu- (+) und Aussteigende (−) sind angegeben. Wie viele Fahrgäste stiegen an den drei Haltestellen insgesamt aus?"),
        S(["İnenler: {i1}, {i2} ve {i3}.", "Binenler bu soruda gerekmez.", "Toplam inen = {i1} + {i2} + {i3} = {x}."],
          ["Off: {i1}, {i2} and {i3}.", "The numbers getting on are not needed here.", "Total off = {i1} + {i2} + {i3} = {x}."],
          ["Ausgestiegen: {i1}, {i2} und {i3}.", "Die Zusteigenden braucht man hier nicht.", "Insgesamt ausgestiegen = {i1} + {i2} + {i3} = {x}."])),
      K({ ...OT, Sn: "p + b1 - i1 + b2 - i2 + b3 - i3", x: "b2", d1: "b2 + i2", d2: "Sn - p", d3: "b2 + 2", d4: "i2" }, [...OTW, "Sn > 0", "b2 != i2"],
        T("Şekildeki otobüs yola {p} yolcuyla çıkıyor. 2. durakta binen yolcu sayısı silinmiştir. 3. duraktan sonra otobüste {Sn} yolcu olduğuna göre 2. durakta kaç kişi binmiştir?",
          "The bus sets off with {p} passengers. The number getting on at stop 2 has been rubbed out. After stop 3 there are {Sn} passengers. How many got on at stop 2?",
          "Der Bus fährt mit {p} Fahrgästen los. Die Zahl der Zusteigenden an Haltestelle 2 ist unleserlich. Nach Haltestelle 3 sind {Sn} Fahrgäste im Bus. Wie viele stiegen an Haltestelle 2 zu?"),
        S(["Bilinenler: {p} + {b1} − {i1} − {i2} + {b3} − {i3} = {=p+b1-i1-i2+b3-i3}.", "Binen sayısı k olsun: {=p+b1-i1-i2+b3-i3} + k = {Sn}.", "k = {x}."],
          ["Known part: {p} + {b1} − {i1} − {i2} + {b3} − {i3} = {=p+b1-i1-i2+b3-i3}.", "Let k be the number getting on: {=p+b1-i1-i2+b3-i3} + k = {Sn}.", "k = {x}."],
          ["Bekannter Teil: {p} + {b1} − {i1} − {i2} + {b3} − {i3} = {=p+b1-i1-i2+b3-i3}.", "Die Zusteigenden seien k: {=p+b1-i1-i2+b3-i3} + k = {Sn}.", "k = {x}."])),
      K({ ...OT, Sn: "p + b1 - i1 + b2 - i2 + b3 - i3", x: "p", d1: "Sn", d2: "Sn + i1 + i2 + i3", d3: "p + 3", d4: "Sn - b1 - b2 - b3 + i1 + i2 + i3 + 4" }, [...OTW, "Sn > 0", "Sn != p"],
        T("Şekildeki otobüste duraklarda binen (+) ve inen (−) yolcu sayıları verilmiştir. 3. duraktan sonra otobüste {Sn} yolcu vardır. Otobüs yola kaç yolcuyla çıkmıştır?",
          "The numbers getting on (+) and off (−) the bus at each stop are shown. After stop 3 there are {Sn} passengers. How many passengers were on the bus at the start?",
          "Für den Bus sind an jeder Haltestelle die Zu- (+) und Aussteigenden (−) angegeben. Nach Haltestelle 3 sind {Sn} Fahrgäste im Bus. Mit wie vielen Fahrgästen fuhr er los?"),
        S(["Duraklardaki toplam değişim: ({b1} − {i1}) + ({b2} − {i2}) + ({b3} − {i3}) = {=b1-i1+b2-i2+b3-i3}.", "Başlangıç + {=b1-i1+b2-i2+b3-i3} = {Sn}.", "Başlangıç = {x}."],
          ["Total change at the stops: ({b1} − {i1}) + ({b2} − {i2}) + ({b3} − {i3}) = {=b1-i1+b2-i2+b3-i3}.", "Start + {=b1-i1+b2-i2+b3-i3} = {Sn}.", "Start = {x}."],
          ["Gesamtänderung an den Haltestellen: ({b1} − {i1}) + ({b2} − {i2}) + ({b3} − {i3}) = {=b1-i1+b2-i2+b3-i3}.", "Start + {=b1-i1+b2-i2+b3-i3} = {Sn}.", "Start = {x}."])),
      K({ ...OT, C: { min: 40, max: 60 }, Sn: "p + b1 - i1 + b2 - i2 + b3 - i3", x: "C - Sn", d1: "Sn", d2: "C - p", d3: "C - Sn + 1", d4: "C - b1 - b2 - b3" }, [...OTW, "Sn > 0", "Sn < C"],
        T("Şekildeki otobüs {C} kişiliktir ve yola {p} yolcuyla çıkıyor. Duraklarda binen ve inen sayıları şekilde verilmiştir. 3. duraktan sonra otobüste kaç kişilik boş yer kalır?",
          "The bus holds {C} people and sets off with {p} passengers. The numbers getting on and off are shown. How many free places are left after stop 3?",
          "Der Bus fasst {C} Personen und fährt mit {p} Fahrgästen los. Zu- und Aussteigende sind angegeben. Wie viele Plätze sind nach Haltestelle 3 frei?"),
        S(["3. duraktan sonra: {p} + {b1} − {i1} + {b2} − {i2} + {b3} − {i3} = {Sn} yolcu.", "Boş yer = kapasite − yolcu.", "{C} − {Sn} = {x}."],
          ["After stop 3: {p} + {b1} − {i1} + {b2} − {i2} + {b3} − {i3} = {Sn} passengers.", "Free places = capacity − passengers.", "{C} − {Sn} = {x}."],
          ["Nach Haltestelle 3: {p} + {b1} − {i1} + {b2} − {i2} + {b3} − {i3} = {Sn} Fahrgäste.", "Freie Plätze = Kapazität − Fahrgäste.", "{C} − {Sn} = {x}."])),
    ],
  });

  // ---------- 3) Merdiven halısı ----------
  const MD = { j: { min: 1, max: 3 }, h: "pick(j, 15, 18, 12)", w: "pick(j, 20, 24, 16)", dg: "pick(j, 25, 30, 20)", n: { min: 5, max: 20 } };
  add({
    id: "mat-10-merdiven-hali", topic: "mat-geometri", grade: 10, level: 2,
    ...K({ ...MD, x: "n * (h + w)", d1: "n * w", d2: "n * dg", d3: "n * h", d4: "(n + 1) * (h + w)" }, [],
      T("Şekildeki merdivenin {n} basamağı vardır; her basamağın yüksekliği (rıht) {h} cm, derinliği {w} cm'dir. Basamakları baştan sona kaplayan halı (şekildeki renkli çizgi) kaç cm uzunluğundadır?",
        "The staircase has {n} steps; each step rises {h} cm and is {w} cm deep. How long is the carpet that covers the steps from bottom to top (the coloured line), in cm?",
        "Die Treppe hat {n} Stufen; jede Stufe ist {h} cm hoch und {w} cm tief. Wie lang ist der Läufer, der die Stufen von unten bis oben bedeckt (farbige Linie), in cm?"),
      S(["Halı her basamakta bir yükseklik ve bir derinlik boyunca gider: {h} + {w} = {=h+w} cm.", "{n} basamak var.", "Halı = {n} · {=h+w} = {x} cm."],
        ["On each step the carpet runs up one rise and along one depth: {h} + {w} = {=h+w} cm.", "There are {n} steps.", "Carpet = {n} · {=h+w} = {x} cm."],
        ["Auf jeder Stufe läuft der Läufer eine Höhe und eine Tiefe entlang: {h} + {w} = {=h+w} cm.", "Es gibt {n} Stufen.", "Läufer = {n} · {=h+w} = {x} cm."]), { unit: "cm" }),
    // Kurgular: halı uzunluğu, toplam yükseklik, düz rampa uzunluğu, halı alanı, basamak sayısı
    scenarios: [
      {},
      K({ ...MD, x: "n * h", d1: "n * w", d2: "n * (h + w)", d3: "(n - 1) * h", d4: "n * dg" }, [],
        T("Şekildeki merdivenin {n} basamağı vardır ve her basamağın yüksekliği {h} cm, derinliği {w} cm'dir. Merdivenin başlangıcından en üst basamağa kadar toplam yükseklik kaç cm'dir?",
          "The staircase has {n} steps, each rising {h} cm with a depth of {w} cm. What is the total height from the bottom to the top step, in cm?",
          "Die Treppe hat {n} Stufen, jede {h} cm hoch und {w} cm tief. Wie groß ist die Gesamthöhe von unten bis zur obersten Stufe, in cm?"),
        S(["Her basamak {h} cm yükseltir; derinlik yüksekliği etkilemez.", "Toplam yükseklik = {n} · {h}.", "Yükseklik = {x} cm."],
          ["Each step raises you {h} cm; the depth does not change the height.", "Total height = {n} · {h}.", "Height = {x} cm."],
          ["Jede Stufe hebt um {h} cm; die Tiefe ändert die Höhe nicht.", "Gesamthöhe = {n} · {h}.", "Höhe = {x} cm."]), { unit: "cm" }),
      K({ ...MD, x: "n * dg", d1: "n * (h + w)", d2: "n * h + w", d3: "n * w", d4: "n * dg - dg" }, [],
        T("Şekildeki {n} basamaklı merdivende her basamağın yüksekliği {h} cm, derinliği {w} cm'dir. Merdivenin yerine alttan en üst basamağın ucuna kadar düz bir rampa (kesikli çizgi) yapılırsa rampa kaç cm uzunluğunda olur?",
          "On the staircase with {n} steps, each step rises {h} cm and is {w} cm deep. If a straight ramp (dashed line) is built from the bottom to the edge of the top step, how long is it, in cm?",
          "Bei der Treppe mit {n} Stufen ist jede Stufe {h} cm hoch und {w} cm tief. Wie lang wird eine gerade Rampe (gestrichelt) vom Boden bis zur Kante der obersten Stufe, in cm?"),
        S(["Rampa, dik kenarları {n} · {w} = {=n*w} cm ve {n} · {h} = {=n*h} cm olan dik üçgenin hipotenüsüdür.", "Rampa² = {=n*w}² + {=n*h}² = {=n*n*(w*w+h*h)}.", "Rampa = {x} cm."],
          ["The ramp is the hypotenuse of a right triangle with legs {n} · {w} = {=n*w} cm and {n} · {h} = {=n*h} cm.", "Ramp² = {=n*w}² + {=n*h}² = {=n*n*(w*w+h*h)}.", "Ramp = {x} cm."],
          ["Die Rampe ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten {n} · {w} = {=n*w} cm und {n} · {h} = {=n*h} cm.", "Rampe² = {=n*w}² + {=n*h}² = {=n*n*(w*w+h*h)}.", "Rampe = {x} cm."]), { unit: "cm" }),
      K({ ...MD, i: { min: 1, max: 3 }, Wh: "pick(i, 60, 80, 100)", x: "n * (h + w) * Wh / 10000", d1: "n * (h + w) * Wh / 1000", d2: "n * w * Wh / 10000", d3: "n * (h + w) / 100", d4: "n * (h + w) * Wh / 10000 + 1" }, ["round(100 * n * (h + w) * Wh / 10000) == 100 * n * (h + w) * Wh / 10000"],
        T("Şekildeki {n} basamaklı merdivende her basamağın yüksekliği {h} cm, derinliği {w} cm'dir. Basamaklar baştan sona {Wh} cm eninde bir halıyla kaplanacaktır. Kaç m² halı gerekir?",
          "On the staircase with {n} steps, each step rises {h} cm and is {w} cm deep. The steps are covered from bottom to top with a carpet {Wh} cm wide. How many m² of carpet are needed?",
          "Bei der Treppe mit {n} Stufen ist jede Stufe {h} cm hoch und {w} cm tief. Die Stufen werden von unten bis oben mit einem {Wh} cm breiten Läufer belegt. Wie viele m² Läufer braucht man?"),
        S(["Halı uzunluğu: {n} · ({h} + {w}) = {=n*(h+w)} cm.", "Alan = {=n*(h+w)} · {Wh} = {=n*(h+w)*Wh} cm².", "1 m² = 10 000 cm² ⇒ alan = {x} m²."],
          ["Carpet length: {n} · ({h} + {w}) = {=n*(h+w)} cm.", "Area = {=n*(h+w)} · {Wh} = {=n*(h+w)*Wh} cm².", "1 m² = 10 000 cm² ⇒ area = {x} m²."],
          ["Läuferlänge: {n} · ({h} + {w}) = {=n*(h+w)} cm.", "Fläche = {=n*(h+w)} · {Wh} = {=n*(h+w)*Wh} cm².", "1 m² = 10 000 cm² ⇒ Fläche = {x} m²."]), { unit: "m²" }),
      K({ j: { min: 1, max: 3 }, h: "pick(j, 15, 18, 12)", w: "pick(j, 20, 24, 16)", x: { min: 6, max: 24 }, H: "x * h", d1: "x + 1", d2: "x - 1", d3: "H / w", d4: "2 * x" }, ["round(H / w) != H / w"],
        T("Bir binanın iki katı arası {H} cm'dir. Bu yüksekliğe, her basamağının yüksekliği {h} cm olan şekildeki gibi bir merdivenle çıkılıyor. Merdivende kaç basamak vardır?",
          "The height between two floors of a building is {H} cm. It is climbed with a staircase like the one shown, each step rising {h} cm. How many steps are there?",
          "Zwischen zwei Stockwerken eines Gebäudes liegen {H} cm. Man steigt sie über eine Treppe wie abgebildet hinauf, jede Stufe ist {h} cm hoch. Wie viele Stufen hat die Treppe?"),
        S(["Her basamak {h} cm yükseltir.", "Basamak sayısı = {H} ÷ {h}.", "Basamak sayısı = {x}."],
          ["Each step rises {h} cm.", "Number of steps = {H} ÷ {h}.", "Steps = {x}."],
          ["Jede Stufe ist {h} cm hoch.", "Anzahl der Stufen = {H} ÷ {h}.", "Stufen = {x}."])),
    ],
  });
})();
