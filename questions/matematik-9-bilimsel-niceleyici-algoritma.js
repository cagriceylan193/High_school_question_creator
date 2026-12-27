// MATEMATİK · 9. sınıf (Maarif MAT.9.1 bilimsel gösterim ve önermeler; MAT.9.5 algoritma ve niceleyiciler): bilimsel
// gösterimle işlemler, niceleyicili önermeler ve doğruluk kümeleri, koşullu adımlı algoritmalar (şekilli). Kalıplar 9.
// sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-bilimsel-niceleyici-algoritma.js sayıları tam olarak çarpıp
// basamaklarını sayar, kümenin her elemanını önermelerde tek tek dener ve algoritmaları adım adım çalıştırır.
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

  const kod = (f, sat) => { const s = f.svg(310, 34 + 22 * sat.length); s.add(f.rect(14, 8, 282, 18 + 22 * sat.length, "thin")); sat.forEach((t, i) => { const g = (t.match(/^ */) || [""])[0].length; s.add(f.text(28 + g * 4, 30 + 22 * i, t.trim(), { size: 13, a: "start" })); }); return s; };
  const sg = (a, n) => a + " × 10" + String(n).split("").map((c) => (c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c])).join("");
  const SEKIL = {
    "mat-9-bilimsel-islem": [
      (v, f) => kutu(f, ["(" + sg(v.a, v.m) + ") · (" + sg(v.b, v.n) + ")"], {}),
      (v, f) => kutu(f, ["(" + sg(v.a, v.m) + ") / (" + sg(v.b, v.n) + ")"], {}),
      (v, f) => { const s = f.svg(310, 120); s.add(f.circle(40, 60, 22, "liq"), f.circle(270, 60, 10, "liq"), f.line(64, 60, 258, 60, "dash"), f.text(155, 50, sg(v.a, v.m) + " km", { size: 12 }), f.text(155, 100, L(f, "hız: ", "speed: ", "Geschwindigkeit: ") + sg(v.b, v.n) + " km/s", { size: 12 })); return s; },
      (v, f) => kutu(f, [sg(v.a, v.m) + " · " + sg(v.b, v.n)], { not: L(f, "sonucu basamak basamak yazın", "write the result in full", "Ergebnis ausgeschrieben") }),
      (v, f) => tablo(f, [["A", "B", "C", "D"], [sg(v.a1, v.e1), sg(v.a2, v.e2), sg(v.a3, v.e3), sg(v.a4, v.e4)]]),
    ],
    "mat-9-niceleyici": [
      (v, f) => kutu(f, ["A: 1, 2, …, " + v.n, "I) ∀x ∈ A, x + " + v.a + " > " + v.b, "II) ∃x ∈ A, x² = " + v.c, "III) ∀x ∈ A, 2x ≤ " + v.d, "IV) ∃x ∈ A, x, " + v.e + " ile bölünür"].map((t, i) => (i === 4 ? L(f, t, "IV) ∃x ∈ A, " + v.e + " divides x", "IV) ∃x ∈ A, " + v.e + " teilt x") : t)), {}),
      (v, f) => kutu(f, ["A: 1, 2, …, " + v.n, "p(x): x² − " + (v.r1 + v.r2) + "x + " + v.r1 * v.r2 + " ≤ 0"], {}),
      (v, f) => kutu(f, ["A: 1, 2, …, " + v.n, "p: ∀x ∈ A, x > " + v.k], {}),
      (v, f) => kutu(f, ["A: 1, 2, …, " + v.n, L(f, "p(x): x çifttir", "p(x): x is even", "p(x): x ist gerade"), "q(x): x > " + v.k], {}),
      (v, f) => kutu(f, ["A: 1, 2, …, " + v.n, "p(x): x ≤ " + v.a, L(f, "q(x): x tektir", "q(x): x is odd", "q(x): x ist ungerade")], {}),
    ],
    "mat-9-algoritma-kosul": [
      (v, f) => kod(f, [L(f, "girdi: sepet tutarı T", "input: basket total T", "Eingabe: Warenkorb T"), L(f, "eğer T ≥ " + v.L + " ise", "if T ≥ " + v.L, "wenn T ≥ " + v.L), L(f, "    ödenecek ← T", "    pay ← T", "    zahlen ← T"), L(f, "değilse", "otherwise", "sonst"), L(f, "    ödenecek ← T + " + v.k, "    pay ← T + " + v.k, "    zahlen ← T + " + v.k)]),
      (v, f) => tablo(f, [[L(f, "Puan", "Score", "Punkte"), "0–44", "45–54", "55–69", "70–84", "85–100"], [L(f, "Not", "Grade", "Note"), 1, 2, 3, 4, 5]]),
      (v, f) => kod(f, ["n ← " + v.n + ",  " + L(f, "adım", "steps", "Schritte") + " ← 0", L(f, "n ≠ 1 olduğu sürece:", "while n ≠ 1:", "solange n ≠ 1:"), L(f, "    n çiftse n ← n / 2", "    if n even: n ← n / 2", "    n gerade: n ← n / 2"), L(f, "    değilse n ← 3n + 1", "    else: n ← 3n + 1", "    sonst: n ← 3n + 1"), L(f, "    adım ← adım + 1", "    steps ← steps + 1", "    Schritte ← Schritte + 1")]),
      (v, f) => kod(f, [L(f, "bakiye ← " + v.B, "balance ← " + v.B, "Saldo ← " + v.B), L(f, "2 yıl boyunca her yıl:", "each year for 2 years:", "jedes Jahr, 2 Jahre lang:"), L(f, "    bakiye < " + v.E + " ise %10 ekle", "    if balance < " + v.E + ": add 10%", "    Saldo < " + v.E + ": 10 % dazu"), L(f, "    değilse %5 ekle", "    else: add 5%", "    sonst: 5 % dazu")]),
      (v, f) => kutu(f, [[v.c1, v.c2, v.c3, v.c4, v.c5].join("   ")], { not: L(f, "denenen kodlar", "codes tried", "getestete Codes") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const D5 = { d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" };

  const NOT = (s) => "(1 + if(" + s + " >= 45, 1, 0) + if(" + s + " >= 55, 1, 0) + if(" + s + " >= 70, 1, 0) + if(" + s + " >= 85, 1, 0))";
  const RS = (c) => "(floor(" + c + " / 100) + floor(" + c + " / 10) % 10 + " + c + " % 10)";
  const GEC = (c) => "if(" + RS(c) + " % 2 == 0 && " + c + " > 500, 1, 0)";

  // ---------- 1) Bilimsel gösterim ----------
  add({
    id: "mat-9-bilimsel-islem", topic: "mat-sayilar", level: 2,
    ...K({ a: { min: 1, max: 9 }, b: { min: 2, max: 9 }, m: { min: 2, max: 9 }, n: { min: 2, max: 9 }, x: "m + n + if(a * b >= 10, 1, 0)", d1: "m * n", d2: "x + 1", d3: "x - 1", d4: "m + n + 2" }, ["d1 != x"],
      T("Şekildeki çarpımın sonucu c × 10<sup>k</sup> (1 ≤ c &lt; 10) biçiminde bilimsel gösterimle yazılırsa k kaç olur?",
        "If the product in the figure is written in scientific notation as c × 10<sup>k</sup> (1 ≤ c &lt; 10), what is k?",
        "Schreibt man das Produkt der Abbildung in wissenschaftlicher Schreibweise als c × 10<sup>k</sup> (1 ≤ c &lt; 10), wie groß ist k?"),
      S(["Katsayılar ve 10'un kuvvetleri ayrı ayrı çarpılır: {a} · {b} = {=a*b}, 10<sup>{m}</sup> · 10<sup>{n}</sup> = 10<sup>{=m+n}</sup>.", "{if:a * b >= 10|{=a*b} sayısı 10'dan büyük olduğundan {=a*b/10} × 10 olarak yazılır ve üs 1 artar.|{=a*b} sayısı 1 ile 10 arasında olduğundan üs değişmez.}", "k = {x}."],
        ["Multiply the factors and the powers of 10 separately: {a} · {b} = {=a*b}, 10<sup>{m}</sup> · 10<sup>{n}</sup> = 10<sup>{=m+n}</sup>.", "{if:a * b >= 10|{=a*b} is at least 10, so write it as {=a*b/10} × 10 and the exponent goes up by 1.|{=a*b} lies between 1 and 10, so the exponent stays.}", "k = {x}."],
        ["Faktoren und Zehnerpotenzen getrennt multiplizieren: {a} · {b} = {=a*b}, 10<sup>{m}</sup> · 10<sup>{n}</sup> = 10<sup>{=m+n}</sup>.", "{if:a * b >= 10|{=a*b} ist mindestens 10, also {=a*b/10} × 10; der Exponent steigt um 1.|{=a*b} liegt zwischen 1 und 10, der Exponent bleibt.}", "k = {x}."])),
    // Kurgular: çarpımda üs, bölümde üs, ışığın yolculuk süresi, açık yazımdaki basamak sayısı, bir eşikten büyük sayılar
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, b: { min: 2, max: 9 }, m: { min: 6, max: 12 }, n: { min: 1, max: 4 }, x: "m - n - if(a < b, 1, 0)", d1: "m + n", d2: "x + 1", d3: "m * n", d4: "x + 2" }, ["d3 != x + 1", "d3 != x + 2"],
        T("Şekildeki bölümün sonucu c × 10<sup>k</sup> (1 ≤ c &lt; 10) biçiminde yazılırsa k kaç olur?",
          "If the quotient in the figure is written as c × 10<sup>k</sup> (1 ≤ c &lt; 10), what is k?",
          "Schreibt man den Quotienten der Abbildung als c × 10<sup>k</sup> (1 ≤ c &lt; 10), wie groß ist k?"),
        S(["Kuvvetler bölünür: 10<sup>{m}</sup> / 10<sup>{n}</sup> = 10<sup>{=m-n}</sup>.", "{if:a < b|{a} / {b} sayısı 1'den küçük olduğundan 10 ile çarpılıp üs 1 azaltılır.|{a} / {b} sayısı 1 ile 10 arasındadır; üs değişmez.}", "k = {x}."],
          ["Divide the powers: 10<sup>{m}</sup> / 10<sup>{n}</sup> = 10<sup>{=m-n}</sup>.", "{if:a < b|{a} / {b} is below 1, so multiply it by 10 and lower the exponent by 1.|{a} / {b} lies between 1 and 10; the exponent stays.}", "k = {x}."],
          ["Potenzen teilen: 10<sup>{m}</sup> / 10<sup>{n}</sup> = 10<sup>{=m-n}</sup>.", "{if:a < b|{a} / {b} ist kleiner als 1, also mal 10 und der Exponent sinkt um 1.|{a} / {b} liegt zwischen 1 und 10; der Exponent bleibt.}", "k = {x}."])),
      K({ b: { min: 1, max: 3 }, q: { min: 1, max: 3 }, a: "b * q", n: { min: 4, max: 5 }, g: { min: 1, max: 3 }, m: "n + g", x: "q * pow(10, g)", d1: "q * pow(10, g + 1)", d2: "q + pow(10, g)", d3: "(q + 1) * pow(10, g)", d4: "2 * x" }, ["a <= 9"],
        T("Bir uzay aracının Dünya'ya uzaklığı şekildeki gibi {a} × 10<sup>{m}</sup> km'dir. Araçtan gönderilen sinyal {b} × 10<sup>{n}</sup> km/s hızla ilerlediğine göre sinyal Dünya'ya kaç saniyede ulaşır?",
          "A spacecraft is {a} × 10<sup>{m}</sup> km from Earth, as shown. Its signal travels at {b} × 10<sup>{n}</sup> km/s. How many seconds does the signal take to reach Earth?",
          "Eine Raumsonde ist wie abgebildet {a} × 10<sup>{m}</sup> km von der Erde entfernt. Ihr Signal läuft mit {b} × 10<sup>{n}</sup> km/s. Wie viele Sekunden braucht es bis zur Erde?"),
        S(["Süre = yol / hız = ({a} × 10<sup>{m}</sup>) / ({b} × 10<sup>{n}</sup>).", "= ({a} / {b}) × 10<sup>{=m-n}</sup> = {q} × 10<sup>{g}</sup>.", "= {x} s."],
          ["Time = distance / speed = ({a} × 10<sup>{m}</sup>) / ({b} × 10<sup>{n}</sup>).", "= ({a} / {b}) × 10<sup>{=m-n}</sup> = {q} × 10<sup>{g}</sup>.", "= {x} s."],
          ["Zeit = Weg / Geschwindigkeit = ({a} × 10<sup>{m}</sup>) / ({b} × 10<sup>{n}</sup>).", "= ({a} / {b}) × 10<sup>{=m-n}</sup> = {q} × 10<sup>{g}</sup>.", "= {x} s."]), { unit: "s" }),
      K({ a: { min: 1, max: 9 }, b: { min: 2, max: 9 }, m: { min: 1, max: 6 }, n: { min: 1, max: 6 }, x: "m + n + 1 + if(a * b >= 10, 1, 0)", d1: "m + n", d2: "x + 1", d3: "x - 1", d4: "2 * x" }, [],
        T("Şekildeki çarpımın sonucu basamakları tek tek yazılarak gösterilirse kaç basamaklı bir sayı elde edilir?",
          "If the product in the figure is written out digit by digit, how many digits does the number have?",
          "Schreibt man das Produkt der Abbildung Ziffer für Ziffer aus, wie viele Stellen hat die Zahl?"),
        S(["Sonuç {=a*b} × 10<sup>{=m+n}</sup> olur.", "{=a*b} sayısı {if:a * b >= 10|2|1} basamaklıdır; 10<sup>{=m+n}</sup> ile çarpmak sonuna {=m+n} sıfır ekler.", "Basamak sayısı {x}."],
          ["The result is {=a*b} × 10<sup>{=m+n}</sup>.", "{=a*b} has {if:a * b >= 10|2|1} digit(s); multiplying by 10<sup>{=m+n}</sup> adds {=m+n} zeros.", "Number of digits {x}."],
          ["Das Ergebnis ist {=a*b} × 10<sup>{=m+n}</sup>.", "{=a*b} hat {if:a * b >= 10|2|1} Stelle(n); mal 10<sup>{=m+n}</sup> hängt {=m+n} Nullen an.", "Stellenzahl {x}."])),
      K(Object.assign({ a1: { min: 2, max: 9 }, a2: { min: 2, max: 9 }, a3: { min: 2, max: 9 }, a4: { min: 2, max: 9 }, e1: { min: 2, max: 8 }, e2: { min: 2, max: 8 }, e3: { min: 2, max: 8 }, e4: { min: 2, max: 8 }, k: { min: 3, max: 7 }, x: "if(e1 >= k, 1, 0) + if(e2 >= k, 1, 0) + if(e3 >= k, 1, 0) + if(e4 >= k, 1, 0)" }, D5), ["x >= 1", "x <= 3"],
        T("Şekildeki tabloda bilimsel gösterimle dört sayı verilmiştir. Bu sayılardan kaç tanesi 10<sup>{k}</sup> sayısından büyüktür?",
          "The table gives four numbers in scientific notation. How many of them are greater than 10<sup>{k}</sup>?",
          "Die Tabelle gibt vier Zahlen in wissenschaftlicher Schreibweise an. Wie viele davon sind größer als 10<sup>{k}</sup>?"),
        S(["Katsayıların hepsi 2 ile 9 arasında olduğundan karşılaştırmayı üsler belirler.", "Üssü {k} veya daha büyük olan bir sayı 10<sup>{k}</sup> sayısından büyüktür; üssü küçük olan küçüktür.", "Üssü en az {k} olan sayı adedi {x}."],
          ["All factors are between 2 and 9, so the exponents decide.", "A number with exponent {k} or more exceeds 10<sup>{k}</sup>; one with a smaller exponent does not.", "Numbers with exponent at least {k}: {x}."],
          ["Alle Faktoren liegen zwischen 2 und 9, also entscheiden die Exponenten.", "Eine Zahl mit Exponent {k} oder mehr ist größer als 10<sup>{k}</sup>, mit kleinerem nicht.", "Zahlen mit Exponent mindestens {k}: {x}."])),
    ],
  });

  // ---------- 2) Niceleyiciler ve doğruluk kümeleri ----------
  add({
    id: "mat-9-niceleyici", topic: "mat-mantik", level: 2,
    ...K(Object.assign({ n: { min: 5, max: 9 }, a: { min: 0, max: 6 }, b: { min: 2, max: 9 }, c: { min: 2, max: 60 }, d: { min: 8, max: 20 }, e: { min: 2, max: 12 }, x: "if(1 + a > b, 1, 0) + if(pow(floor(sqrt(c)), 2) == c && floor(sqrt(c)) <= n, 1, 0) + if(2 * n <= d, 1, 0) + if(e <= n, 1, 0)" }, D5), ["x >= 1", "x <= 3"],
      T("A kümesi 1, 2, …, {n} sayılarından oluşuyor. Şekildeki I–IV önermelerinden kaç tanesi doğrudur?",
        "The set A consists of the numbers 1, 2, …, {n}. How many of the statements I–IV in the figure are true?",
        "Die Menge A besteht aus den Zahlen 1, 2, …, {n}. Wie viele der Aussagen I–IV der Abbildung sind wahr?"),
      S(["“Her” (∀) önermesi bütün elemanlar için, “en az bir” (∃) önermesi tek bir eleman için sağlanmalıdır.", "I ve III için en kötü durum denenir (en küçük ve en büyük eleman); II ve IV için uygun bir eleman aranır.", "Doğru olan önerme sayısı {x}."],
        ["A “for all” (∀) statement must hold for every element; an “exists” (∃) statement needs one element.", "For I and III test the worst case (smallest and largest element); for II and IV look for a suitable element.", "True statements: {x}."],
        ["Eine „für alle“-Aussage (∀) muss für jedes Element gelten, eine „es gibt“-Aussage (∃) für eines.", "Für I und III den ungünstigsten Fall prüfen (kleinstes und größtes Element), für II und IV ein passendes Element suchen.", "Wahre Aussagen: {x}."])),
    // Kurgular: dört niceleyicili önerme, doğruluk kümesinin eleman sayısı, değillemenin tanıkları, ve bağlacı, ise bağlacı
    scenarios: [
      {},
      K(Object.assign({ r1: { min: 1, max: 5 }, g: { min: 1, max: 4 }, r2: "r1 + g", n: { min: 6, max: 10 }, x: "g + 1" }, D5), ["r2 <= n"],
        T("A kümesi 1, 2, …, {n} sayılarından oluşuyor. Şekildeki p(x) açık önermesini doğru yapan kaç eleman vardır?",
          "The set A consists of 1, 2, …, {n}. How many elements make the open statement p(x) in the figure true?",
          "Die Menge A besteht aus 1, 2, …, {n}. Wie viele Elemente machen die Aussageform p(x) der Abbildung wahr?"),
        S(["x² − {=r1+r2}x + {=r1*r2} = (x − {r1})(x − {r2}).", "Çarpım, x iki kök arasında ya da köklerden birine eşitken 0 veya negatiftir: {r1} ≤ x ≤ {r2}.", "Bu aralıktaki elemanlar {x} tanedir."],
          ["x² − {=r1+r2}x + {=r1*r2} = (x − {r1})(x − {r2}).", "The product is 0 or negative when x lies between the roots or equals one: {r1} ≤ x ≤ {r2}.", "There are {x} such elements."],
          ["x² − {=r1+r2}x + {=r1*r2} = (x − {r1})(x − {r2}).", "Das Produkt ist 0 oder negativ für x zwischen den Nullstellen oder gleich einer: {r1} ≤ x ≤ {r2}.", "Das sind {x} Elemente."])),
      K(Object.assign({ n: { min: 6, max: 10 }, k: { min: 1, max: 5 }, x: "k" }, D5), ["k < n"],
        T("A kümesi 1, 2, …, {n} sayılarından oluşuyor. Şekildeki p önermesinin değilinin doğru olduğunu gösteren, yani p'yi yanlışlayan kaç eleman vardır?",
          "The set A consists of 1, 2, …, {n}. How many elements show that the negation of p in the figure is true, that is, how many counterexamples to p are there?",
          "Die Menge A besteht aus 1, 2, …, {n}. Wie viele Elemente zeigen, dass die Verneinung von p wahr ist, d. h. wie viele Gegenbeispiele zu p gibt es?"),
        S(["p: ∀x ∈ A, x &gt; {k}. Değili: ∃x ∈ A, x ≤ {k}.", "Değili doğru yapan elemanlar x ≤ {k} olanlardır: 1, …, {k}.", "Sayısı {x}."],
          ["p: ∀x ∈ A, x &gt; {k}. Its negation: ∃x ∈ A, x ≤ {k}.", "Elements with x ≤ {k} make the negation true: 1, …, {k}.", "Count: {x}."],
          ["p: ∀x ∈ A, x &gt; {k}. Verneinung: ∃x ∈ A, x ≤ {k}.", "Elemente mit x ≤ {k} machen die Verneinung wahr: 1, …, {k}.", "Anzahl: {x}."])),
      K(Object.assign({ n: { min: 6, max: 12 }, k: { min: 1, max: 9 }, x: "floor(n / 2) - floor(k / 2)" }, D5), ["k < n", "x >= 1", "x <= 5"],
        T("A kümesi 1, 2, …, {n} sayılarından oluşuyor. Şekildeki p(x) ve q(x) açık önermeleri için p(x) ∧ q(x) önermesini doğru yapan kaç eleman vardır?",
          "The set A consists of 1, 2, …, {n}. For the open statements p(x) and q(x) in the figure, how many elements make p(x) ∧ q(x) true?",
          "Die Menge A besteht aus 1, 2, …, {n}. Für die Aussageformen p(x) und q(x) der Abbildung: Wie viele Elemente machen p(x) ∧ q(x) wahr?"),
        S(["“Ve” bağlacı iki önerme birlikte doğruyken doğrudur.", "A'daki çift sayılardan {k} sayısından büyük olanlar aranır.", "Bunlar {x} tanedir."],
          ["“And” is true when both statements are true.", "Look for the even numbers of A that are greater than {k}.", "There are {x}."],
          ["„Und“ ist wahr, wenn beide Aussagen wahr sind.", "Gesucht sind die geraden Zahlen von A größer als {k}.", "Es sind {x}."])),
      K({ n: { min: 6, max: 12 }, a: { min: 2, max: 10 }, x: "n - floor(a / 2)", d1: "n", d2: "floor(a / 2)", d3: "x - 1", d4: "n - a" }, ["a < n", "x - 1 >= 1"],
        T("Bir öğretmen “x sayısı {a} veya daha küçükse tektir” koşullu önermesini, 1'den başlayıp {n} sayısına kadar olan her x için tahtaya yazıyor (şekil). Bu önerme kaç x değeri için doğru olur?",
          "A teacher writes the conditional “if x is at most {a}, then x is odd” for every x from 1 up to {n} (figure). For how many values of x is it true?",
          "Eine Lehrkraft schreibt die Aussage „wenn x höchstens {a} ist, dann ist x ungerade“ für jedes x von 1 bis {n} an (Abbildung). Für wie viele Werte von x ist sie wahr?"),
        S(["“İse” önermesi yalnız p doğru, q yanlış iken yanlıştır.", "p doğru ve q yanlış: x ≤ {a} ve x çift; bunlar {=floor(a/2)} tanedir.", "Doğru yapanlar {n} − {=floor(a/2)} = {x}."],
          ["An implication is false only when p is true and q is false.", "p true and q false: x ≤ {a} and x even; there are {=floor(a/2)}.", "True for {n} − {=floor(a/2)} = {x} elements."],
          ["Eine Implikation ist nur falsch, wenn p wahr und q falsch ist.", "p wahr und q falsch: x ≤ {a} und x gerade; das sind {=floor(a/2)}.", "Wahr für {n} − {=floor(a/2)} = {x} Elemente."])),
    ],
  });

  // ---------- 3) Koşullu adımlı algoritmalar ----------
  add({
    id: "mat-9-algoritma-kosul", topic: "mat-mantik", level: 2,
    ...K({ T: { min: 60, max: 400 }, L: { min: 150, max: 300 }, k: { min: 15, max: 45 }, x: "if(T >= L, T, T + k)", d1: "if(T >= L, T + k, T)", d2: "L", d3: "L + k", d4: "T + 2 * k" }, ["abs(T - L) > 5"],
      T("Bir e-mağazanın kargo algoritması şekilde verilmiştir. Sepet tutarı {T} TL olan bir müşteri kaç TL öder?",
        "An online shop's shipping algorithm is shown. How many TL does a customer with a basket of {T} TL pay?",
        "Der Versandalgorithmus eines Onlineshops ist abgebildet. Wie viel TL zahlt ein Kunde mit einem Warenkorb von {T} TL?"),
      S(["Koşul denetlenir: {T} ≥ {L} {if:T >= L|doğrudur|yanlıştır}.", "{if:T >= L|Koşul doğru olduğundan kargo eklenmez.|Koşul yanlış olduğundan {k} TL kargo eklenir.}", "Ödenecek tutar {x} TL."],
        ["Check the condition: {T} ≥ {L} is {if:T >= L|true|false}.", "{if:T >= L|It is true, so no shipping is added.|It is false, so {k} TL shipping is added.}", "Amount to pay {x} TL."],
        ["Bedingung prüfen: {T} ≥ {L} ist {if:T >= L|wahr|falsch}.", "{if:T >= L|Sie ist wahr, also kein Versand.|Sie ist falsch, also kommen {k} TL Versand dazu.}", "Zu zahlen {x} TL."]), { unit: "TL" }),
    // Kurgular: kargo koşulu, puandan not, dönüşümlü sayı dizisinde adım sayısı, koşullu faiz, kod geçerlilik kuralı
    scenarios: [
      {},
      K({ s1: { min: 20, max: 100 }, s2: { min: 20, max: 100 }, s3: { min: 20, max: 100 }, s4: { min: 20, max: 100 }, x: NOT("s1") + " + " + NOT("s2") + " + " + NOT("s3") + " + " + NOT("s4"), d1: "x + 1", d2: "x - 1", d3: "x + 2", d4: "x - 2" }, ["x >= 3"],
        T("Bir okulun not algoritması puanı şekildeki tabloya göre nota çeviriyor. Dört öğrencinin puanları {s1}, {s2}, {s3} ve {s4} olduğuna göre notlarının toplamı kaçtır?",
          "A school's grading algorithm converts scores to grades using the table. Four students scored {s1}, {s2}, {s3} and {s4}. What is the sum of their grades?",
          "Der Notenalgorithmus einer Schule wandelt Punkte nach der Tabelle in Noten um. Vier Schüler haben {s1}, {s2}, {s3} und {s4} Punkte. Wie groß ist die Summe ihrer Noten?"),
        S(["Her puan için hangi aralıkta olduğu denetlenir.", "{s1} → {=" + NOT("s1") + "}, {s2} → {=" + NOT("s2") + "}, {s3} → {=" + NOT("s3") + "}, {s4} → {=" + NOT("s4") + "}.", "Toplam {x}."],
          ["Check the band of each score.", "{s1} → {=" + NOT("s1") + "}, {s2} → {=" + NOT("s2") + "}, {s3} → {=" + NOT("s3") + "}, {s4} → {=" + NOT("s4") + "}.", "Sum {x}."],
          ["Für jede Punktzahl den Bereich prüfen.", "{s1} → {=" + NOT("s1") + "}, {s2} → {=" + NOT("s2") + "}, {s3} → {=" + NOT("s3") + "}, {s4} → {=" + NOT("s4") + "}.", "Summe {x}."])),
      K({ i: { min: 1, max: 6 }, n: "pick(i, 3, 6, 7, 10, 12, 5)", x: "pick(i, 7, 8, 16, 6, 9, 5)", d1: "x + 1", d2: "x - 1", d3: "x + 2", d4: "2 * x" }, [],
        T("Şekildeki algoritma çalıştırıldığında döngü bittiğinde adım değeri kaç olur?",
          "When the algorithm in the figure runs, what is the value of steps when the loop ends?",
          "Welchen Wert hat Schritte, wenn die Schleife des abgebildeten Algorithmus endet?"),
        S(["n her adımda çiftse yarıya iner, tekse 3n + 1 olur; n = 1 olunca döngü durur.", "Değerler adım adım yazılır: {n}, … , 1.", "Bu, {x} adım sürer."],
          ["Each step halves n if it is even, otherwise makes it 3n + 1; the loop stops at n = 1.", "Write the values step by step: {n}, … , 1.", "This takes {x} steps."],
          ["In jedem Schritt wird n halbiert, wenn es gerade ist, sonst zu 3n + 1; bei n = 1 endet die Schleife.", "Die Werte Schritt für Schritt: {n}, … , 1.", "Das dauert {x} Schritte."])),
      K({ u: { min: 5, max: 12 }, e: { min: 8, max: 12 }, B: "100 * u", E: "100 * e", y1: "if(B < E, B * 11 / 10, B * 21 / 20)", x: "if(y1 < E, y1 * 11 / 10, y1 * 21 / 20)", d1: "B + 200", d2: "y1", d3: "x + 10", d4: "round(B * 12 / 10)" }, ["x == round(x)", "B != E", "y1 == round(y1)"],
        T("Bir birikim hesabının algoritması şekilde verilmiştir. 2 yıl sonunda bakiye kaç TL olur?",
          "A savings account's algorithm is shown. What is the balance after 2 years, in TL?",
          "Der Algorithmus eines Sparkontos ist abgebildet. Wie viel TL beträgt der Saldo nach 2 Jahren?"),
        S(["1. yıl: {B} &lt; {E} {if:B < E|doğrudur, %10 eklenir|yanlıştır, %5 eklenir}: bakiye {y1}.", "2. yıl: {y1} &lt; {E} {if:y1 < E|doğrudur, %10 eklenir|yanlıştır, %5 eklenir}.", "Bakiye {x} TL."],
          ["Year 1: {B} &lt; {E} is {if:B < E|true, add 10%|false, add 5%}: balance {y1}.", "Year 2: {y1} &lt; {E} is {if:y1 < E|true, add 10%|false, add 5%}.", "Balance {x} TL."],
          ["Jahr 1: {B} &lt; {E} ist {if:B < E|wahr, 10 % dazu|falsch, 5 % dazu}: Saldo {y1}.", "Jahr 2: {y1} &lt; {E} ist {if:y1 < E|wahr, 10 % dazu|falsch, 5 % dazu}.", "Saldo {x} TL."]), { unit: "TL" }),
      K(Object.assign({ c1: { min: 100, max: 999 }, c2: { min: 100, max: 999 }, c3: { min: 100, max: 999 }, c4: { min: 100, max: 999 }, c5: { min: 100, max: 999 }, x: GEC("c1") + " + " + GEC("c2") + " + " + GEC("c3") + " + " + GEC("c4") + " + " + GEC("c5") }, { d1: "if(x <= 1, 2, 1)", d2: "if(x <= 2, 3, 2)", d3: "if(x <= 3, 4, 3)", d4: "if(x <= 4, 5, 4)" }), ["x >= 1", "x <= 4"],
        T("Bir kilit, girilen üç basamaklı kodu şu algoritmayla kabul ediyor: kod 500'den büyükse ve rakamları toplamı çiftse “kabul”, değilse “ret”. Şekildeki kodlardan kaç tanesi kabul edilir?",
          "A lock accepts a three-digit code by this algorithm: if the code is greater than 500 and its digit sum is even, “accept”, otherwise “reject”. How many of the codes in the figure are accepted?",
          "Ein Schloss akzeptiert einen dreistelligen Code nach diesem Algorithmus: ist er größer als 500 und seine Quersumme gerade, „annehmen“, sonst „ablehnen“. Wie viele Codes der Abbildung werden angenommen?"),
        S(["Her kod için iki koşul sırayla denetlenir; ikisi de doğru olmalıdır (ve bağlacı).", "500'den küçük ya da eşit kodlar hemen elenir; kalanların rakam toplamı hesaplanır.", "Kabul edilen kod sayısı {x}."],
          ["Check both conditions for each code; both must hold (and).", "Codes up to 500 are rejected at once; for the rest compute the digit sum.", "Accepted codes: {x}."],
          ["Für jeden Code beide Bedingungen prüfen; beide müssen gelten (und).", "Codes bis 500 fallen sofort heraus; für die übrigen die Quersumme bilden.", "Angenommene Codes: {x}."])),
    ],
  });
})();
