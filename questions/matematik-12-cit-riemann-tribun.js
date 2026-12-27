// MATEMATİK · 12. sınıf (Maarif MAT.12 Türev Uygulamaları, MAT.12 İntegral, MAT.12 Diziler): sabit uzunlukta çitle en
// büyük alan (nehir kenarı, bölmeli ağıl); eğri altındaki alanı dikdörtgenlerle tahmin etme ve toplam sembolü; tribün
// sıralarında aritmetik dizi (şekilli) (#279). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp
// kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-cit-riemann-tribun.js çitin bir kenarını küçük adımlarla
// tarayıp en büyük alanı seçerek, dikdörtgenleri tek tek çizip alanlarını toplayarak (kesin alanda çok ince
// dikdörtgenlerle), tribün sıralarını tek tek sayarak bağımsız olarak hesaplar.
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
  // çit: nehir (o.nehir) ya da yok; bölme sayısı; etiketler
  const cit = (f, o) => {
    const s = f.svg(320, 210), x0 = 70, y0 = o.nehir ? 56 : 30, Wd = 180, Hd = 120;
    if (o.nehir) s.add(f.rect(0, 10, 320, 40, "liq"), f.text(300, 34, L(f, "nehir", "river", "Fluss"), { size: 11, a: "end", cls: "mut" }));
    s.add(f.rect(x0, y0, Wd, Hd, "ghost"));
    const kn = o.nehir ? [[x0, y0, x0, y0 + Hd], [x0, y0 + Hd, x0 + Wd, y0 + Hd], [x0 + Wd, y0 + Hd, x0 + Wd, y0]] : [[x0, y0, x0 + Wd, y0], [x0 + Wd, y0, x0 + Wd, y0 + Hd], [x0 + Wd, y0 + Hd, x0, y0 + Hd], [x0, y0 + Hd, x0, y0]];
    kn.forEach((k) => s.add(f.line(...k, "ln thick")));
    if (o.nehir) s.add(f.line(x0, y0, x0 + Wd, y0, "dash"));
    if (o.bolme) s.add(f.line(x0 + Wd / 2, y0, x0 + Wd / 2, y0 + Hd, "ln thick"));
    if (o.x) s.add(f.text(x0 - 8, y0 + Hd / 2, o.x, { size: 13, a: "end" }));
    if (o.y) s.add(f.text(x0 + Wd / 2, y0 + Hd + 18, o.y, { size: 13 }));
    if (o.ic) s.add(f.text(x0 + Wd / 2 + (o.bolme ? 45 : 0), y0 + Hd / 2, o.ic, { size: 12, halo: true }));
    if (o.alt) s.add(f.text(160, 204, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // dikdörtgenlerle alan: F, [0, b], n dikdörtgen, uc: "sag" | "sol"
  const riemann = (f, F, b, n, uc, o = {}) => {
    const W = 320, H = 220, x0 = 34, y0 = 192, ym = F(b) * 1.1, sx = (W - x0 - 24) / b, sy = (y0 - 20) / ym, X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy, s = f.svg(W, H), h = b / n;
    for (let i = 0; i < n; i++) { const xa = i * h, yv = F(uc === "sag" ? xa + h : xa); s.add(f.rect(X(xa), Y(yv), h * sx, yv * sy, i % 2 ? "liq" : "liq3"), f.rect(X(xa), Y(yv), h * sx, yv * sy, "ln")); if (o.yaz) s.add(f.text(X(xa + h / 2), Y(yv) - 7, String(Math.round(yv * 100) / 100), { size: 10, cls: "b" })); }
    const p = []; for (let i = 0; i <= 80; i++) { const x = (b * i) / 80; p.push([X(x), Y(F(x))]); }
    s.add(f.polyline(p, "plot"), f.arrow(x0, y0, W - 10, y0, "thin", 7), f.arrow(x0, y0, x0, 12, "thin", 7));
    for (let i = 0; i <= n; i++) if (Math.abs(i * h - Math.round(i * h)) < 1e-9 && (b <= 10 || Math.round(i * h) % 2 === 0)) s.add(f.text(X(i * h), y0 + 13, String(Math.round(i * h * 100) / 100), { size: 10, cls: "mut" }));
    if (o.ust) s.add(f.text(W - 12, 22, o.ust, { size: 12, a: "end", halo: true }));
    return s;
  };
  // tribün: n sıra, ilk a koltuk, artış d (en çok 9 sıra çizilir)
  const tribun = (f, a, d, n, o = {}) => {
    const s = f.svg(320, 210), k = Math.min(n, 7), ust = a + (k - 1) * d, dw = Math.min(10, 280 / Math.max(ust, 1)), rh = 22, y0 = 186;
    for (let i = 0; i < k; i++) {
      const say = a + i * d, ww = say * dw, x = 160 - ww / 2, y = y0 - (i + 1) * rh, sec = o.vurgu && o.vurgu(i);
      s.add(f.rect(x, y, ww, rh - 4, sec ? "liq2" : i % 2 ? "liq" : "liq3"), f.rect(x, y, ww, rh - 4, "ln"));
      s.add(f.text(x - 6, y + (rh - 4) / 2, String(i + 1) + ".", { size: 10, a: "end", cls: "mut" }));
      if (o.yaz && o.yaz(i) !== null) s.add(f.text(160, y + (rh - 4) / 2, o.yaz(i), { size: 11, cls: "b", halo: true }));
    }
    if (n > k) s.add(f.text(160, y0 - k * rh - 6, "⋮", { size: 14 }));
    s.add(f.rect(40, y0, 240, 8, "obj"), f.text(160, y0 + 20, L(f, "saha", "pitch", "Spielfeld"), { size: 10, cls: "mut" }));
    if (o.ust) s.add(f.text(310, 14, o.ust, { size: 11, a: "end", cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-12-cit-optimizasyon": [
      (v, f) => cit(f, { nehir: true, x: "x", y: "y", ic: L(f, "alan = ?", "area = ?", "Fläche = ?"), alt: L(f, "çit: " + v.Lc + " m", "fence: " + v.Lc + " m", "Zaun: " + v.Lc + " m") }),
      (v, f) => cit(f, { nehir: true, x: "x = ?", y: "y", alt: L(f, "çit: " + v.Lc + " m, alan en büyük", "fence: " + v.Lc + " m, largest area", "Zaun: " + v.Lc + " m, größte Fläche") }),
      (v, f) => cit(f, { bolme: true, x: "x", y: "y", ic: "?", alt: L(f, "çit: " + v.Lc + " m", "fence: " + v.Lc + " m", "Zaun: " + v.Lc + " m") }),
      (v, f) => cit(f, { x: "x", y: "y", ic: L(f, "alan = ?", "area = ?", "Fläche = ?"), alt: L(f, "çit: " + v.Lc + " m", "fence: " + v.Lc + " m", "Zaun: " + v.Lc + " m") }),
      (v, f) => cit(f, { nehir: true, x: "x", y: "y", ic: v.A + " m²", alt: L(f, "en az çit = ?", "least fence = ?", "kürzester Zaun = ?") }),
    ],
    "mat-12-riemann-sutun": [
      (v, f) => riemann(f, (x) => x * x, v.n, v.n, "sag", { ust: L(f, "f(x) = x², sağ uçlar", "f(x) = x², right ends", "f(x) = x², rechte Enden") }),
      (v, f) => riemann(f, (x) => x * x, v.n, v.n, "sol", { ust: L(f, "f(x) = x², sol uçlar", "f(x) = x², left ends", "f(x) = x², linke Enden") }),
      (v, f) => riemann(f, (x) => v.c * x, v.n, v.n, "sag", { ust: "f(x) = " + v.c + "x" }),
      (v, f) => riemann(f, (x) => x * x, v.n, 3 * v.n, "sag", { ust: "∫₀^" + v.n + " x² dx = ?" }),
      (v, f) => riemann(f, (x) => x, 2 * v.n, v.n, "sag", { ust: "f(x) = x" }),
    ],
    "mat-12-tribun-dizi": [
      (v, f) => tribun(f, v.a, v.d, v.n, { yaz: (i) => (i === 0 ? String(v.a) : i === 1 ? String(v.a + v.d) : null), ust: v.n + L(f, ". sıra = ?", ". row = ?", ". Reihe = ?") }),
      (v, f) => tribun(f, v.a, v.d, v.n, { yaz: (i) => (i === 0 ? String(v.a) : i === 1 ? String(v.a + v.d) : null), ust: L(f, v.n + " sıra, toplam = ?", v.n + " rows, total = ?", v.n + " Reihen, gesamt = ?") }),
      (v, f) => tribun(f, v.a, v.d, v.x + 1, { yaz: (i) => (i === 0 ? String(v.a) : i === 1 ? String(v.a + v.d) : null), ust: v.S + L(f, " koltuk: kaçıncı sıra?", " seats: which row?", " Sitze: welche Reihe?") }),
      (v, f) => tribun(f, v.a, v.d, v.x, { yaz: (i) => (i === 0 ? String(v.a) : i === 1 ? String(v.a + v.d) : null), ust: L(f, "toplam " + v.Tt + " koltuk", v.Tt + " seats in all", "insgesamt " + v.Tt + " Sitze") }),
      (v, f) => tribun(f, v.a, v.d, v.n, { yaz: (i) => (i === 0 ? String(v.a) : null), vurgu: (i) => i === 0, ust: v.n + L(f, ". sıra: ", ". row: ", ". Reihe: ") + (v.a + (v.n - 1) * v.d) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Çit ile en büyük alan ----------
  add({
    id: "mat-12-cit-optimizasyon", topic: "mat-analiz", level: 3,
    ...K({ k: { min: 5, max: 30 }, Lc: "4 * k", x: "2 * k * k", d1: "k * k", d2: "4 * k * k", d3: "2 * k * k - k", d4: "3 * k * k" }, [],
      T("Nehir kenarındaki dikdörtgen bir bahçenin nehre bakan kenarına çit yapılmayacak, diğer üç kenarına toplam {Lc} m çit çekilecektir (şekil). Bahçenin alanı en çok kaç m² olabilir?",
        "A rectangular garden lies along a river; no fence is needed on the river side and the other three sides get {Lc} m of fence in all (figure). What is the largest possible area in m²?",
        "Ein rechteckiger Garten liegt am Fluss; an der Flussseite kommt kein Zaun, die anderen drei Seiten bekommen zusammen {Lc} m Zaun (Abbildung). Wie groß kann die Fläche höchstens sein, in m²?"),
      S(["Nehre dik kenarlar x, nehre paralel kenar y olsun: 2x + y = {Lc}, alan A(x) = x · ({Lc} − 2x).", "A′(x) = {Lc} − 4x = 0 ⇒ x = {k} m, y = {=2*k} m.", "En büyük alan = {k} · {=2*k} = {x} m²."],
        ["Let the sides perpendicular to the river be x and the parallel side y: 2x + y = {Lc}, area A(x) = x · ({Lc} − 2x).", "A′(x) = {Lc} − 4x = 0 ⇒ x = {k} m, y = {=2*k} m.", "Largest area = {k} · {=2*k} = {x} m²."],
        ["Die Seiten senkrecht zum Fluss seien x, die parallele Seite y: 2x + y = {Lc}, Fläche A(x) = x · ({Lc} − 2x).", "A′(x) = {Lc} − 4x = 0 ⇒ x = {k} m, y = {=2*k} m.", "Größte Fläche = {k} · {=2*k} = {x} m²."]), { unit: "m²" }),
    // Kurgular: nehir kenarında en büyük alan, en büyük alanı veren dik kenar, bölmeli ağıl, dört kenarı çitli, verilen alanda en az çit
    scenarios: [
      {},
      K({ k: { min: 5, max: 30 }, Lc: "4 * k", x: "k", d1: "2 * k", d2: "Lc / 3", d3: "k + 2", d4: "3 * k" }, [],
        T("Nehir kenarındaki dikdörtgen bahçenin üç kenarına toplam {Lc} m çit çekilecektir (nehir tarafına çit yok). Alanın en büyük olması için nehre dik kenarların her biri (x) kaç metre olmalıdır?",
          "A rectangular garden by a river gets {Lc} m of fence on three sides (none on the river side). For the largest area, how long should each side perpendicular to the river (x) be, in metres?",
          "Ein rechteckiger Garten am Fluss bekommt an drei Seiten {Lc} m Zaun (keinen an der Flussseite). Wie lang muss jede Seite senkrecht zum Fluss (x) für die größte Fläche sein, in Metern?"),
        S(["2x + y = {Lc} ⇒ A(x) = x({Lc} − 2x) = {Lc}x − 2x².", "A′(x) = {Lc} − 4x = 0.", "x = {Lc} / 4 = {x} m."],
          ["2x + y = {Lc} ⇒ A(x) = x({Lc} − 2x) = {Lc}x − 2x².", "A′(x) = {Lc} − 4x = 0.", "x = {Lc} / 4 = {x} m."],
          ["2x + y = {Lc} ⇒ A(x) = x({Lc} − 2x) = {Lc}x − 2x².", "A′(x) = {Lc} − 4x = 0.", "x = {Lc} / 4 = {x} m."]), { unit: "m" }),
      K({ k: { min: 2, max: 10 }, Lc: "12 * k", x: "6 * k * k", d1: "9 * k * k", d2: "4 * k * k", d3: "8 * k * k", d4: "12 * k * k" }, [],
        T("Bir çiftçi toplam {Lc} m çitle, şekildeki gibi ortasından bir çitle ikiye bölünmüş dikdörtgen bir ağıl yapacaktır. Ağılın toplam alanı en çok kaç m² olabilir?",
          "A farmer uses {Lc} m of fence to build a rectangular pen divided in two by a fence across the middle, as shown. What is the largest possible total area in m²?",
          "Eine Bäuerin baut mit insgesamt {Lc} m Zaun ein rechteckiges Gehege, das wie abgebildet in der Mitte durch einen Zaun geteilt ist. Wie groß kann die Gesamtfläche höchstens sein, in m²?"),
        S(["Bölmeye paralel 3 kenar x, diğer 2 kenar y: 3x + 2y = {Lc} ⇒ y = ({Lc} − 3x) / 2.", "A(x) = x · ({Lc} − 3x) / 2; A′(x) = ({Lc} − 6x) / 2 = 0 ⇒ x = {=2*k} m, y = {=3*k} m.", "En büyük alan = {=2*k} · {=3*k} = {x} m²."],
          ["The 3 sides parallel to the divider are x, the other 2 are y: 3x + 2y = {Lc} ⇒ y = ({Lc} − 3x) / 2.", "A(x) = x · ({Lc} − 3x) / 2; A′(x) = ({Lc} − 6x) / 2 = 0 ⇒ x = {=2*k} m, y = {=3*k} m.", "Largest area = {=2*k} · {=3*k} = {x} m²."],
          ["Die 3 Seiten parallel zur Trennwand sind x, die anderen 2 sind y: 3x + 2y = {Lc} ⇒ y = ({Lc} − 3x) / 2.", "A(x) = x · ({Lc} − 3x) / 2; A′(x) = ({Lc} − 6x) / 2 = 0 ⇒ x = {=2*k} m, y = {=3*k} m.", "Größte Fläche = {=2*k} · {=3*k} = {x} m²."]), { unit: "m²" }),
      K({ k: { min: 3, max: 25 }, Lc: "4 * k", x: "k * k", d1: "2 * k * k", d2: "4 * k * k", d3: "k * k - k", d4: "k * (k + 1)" }, [],
        T("Toplam {Lc} m çitle dört kenarı da çevrili dikdörtgen bir alan yapılacaktır (şekil). Bu alan en çok kaç m² olabilir?",
          "A rectangle fenced on all four sides is made with {Lc} m of fence in all (figure). What is the largest possible area in m²?",
          "Mit insgesamt {Lc} m Zaun wird ein an allen vier Seiten eingezäuntes Rechteck gebaut (Abbildung). Wie groß kann die Fläche höchstens sein, in m²?"),
        S(["2x + 2y = {Lc} ⇒ y = {=2*k} − x; A(x) = x({=2*k} − x).", "A′(x) = {=2*k} − 2x = 0 ⇒ x = {k} m, y = {k} m (kare).", "En büyük alan = {k} · {k} = {x} m²."],
          ["2x + 2y = {Lc} ⇒ y = {=2*k} − x; A(x) = x({=2*k} − x).", "A′(x) = {=2*k} − 2x = 0 ⇒ x = {k} m, y = {k} m (a square).", "Largest area = {k} · {k} = {x} m²."],
          ["2x + 2y = {Lc} ⇒ y = {=2*k} − x; A(x) = x({=2*k} − x).", "A′(x) = {=2*k} − 2x = 0 ⇒ x = {k} m, y = {k} m (ein Quadrat).", "Größte Fläche = {k} · {k} = {x} m²."]), { unit: "m²" }),
      K({ m: { min: 3, max: 20 }, A: "2 * m * m", x: "4 * m", d1: "3 * m", d2: "2 * m", d3: "4 * m + 2", d4: "6 * m" }, [],
        T("Nehir kenarında alanı {A} m² olan dikdörtgen bir bahçe yapılacak; nehir tarafına çit çekilmeyecektir (şekil). En az kaç metre çit gerekir?",
          "A rectangular garden of area {A} m² is built by a river, with no fence on the river side (figure). What is the least length of fence needed, in metres?",
          "Am Fluss entsteht ein rechteckiger Garten mit {A} m² Fläche, an der Flussseite ohne Zaun (Abbildung). Wie viele Meter Zaun braucht man mindestens?"),
        S(["x · y = {A} ⇒ y = {A} / x; çit Ç(x) = 2x + {A} / x.", "Ç′(x) = 2 − {A} / x² = 0 ⇒ x² = {=m*m} ⇒ x = {m} m, y = {=2*m} m.", "En az çit = 2 · {m} + {=2*m} = {x} m."],
          ["x · y = {A} ⇒ y = {A} / x; fence F(x) = 2x + {A} / x.", "F′(x) = 2 − {A} / x² = 0 ⇒ x² = {=m*m} ⇒ x = {m} m, y = {=2*m} m.", "Least fence = 2 · {m} + {=2*m} = {x} m."],
          ["x · y = {A} ⇒ y = {A} / x; Zaun Z(x) = 2x + {A} / x.", "Z′(x) = 2 − {A} / x² = 0 ⇒ x² = {=m*m} ⇒ x = {m} m, y = {=2*m} m.", "Kürzester Zaun = 2 · {m} + {=2*m} = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 2) Dikdörtgenlerle alan tahmini ----------
  add({
    id: "mat-12-riemann-sutun", topic: "mat-analiz", grade: 11, level: 2,
    ...K({ n: { min: 3, max: 8 }, x: "n * (n + 1) * (2 * n + 1) / 6", d1: "(n - 1) * n * (2 * n - 1) / 6", d2: "n * n * n / 3", d3: "n * (n + 1) / 2", d4: "n * n * n" }, [],
      T("Şekilde f(x) = x² eğrisinin altında [0, {n}] aralığı genişliği 1 olan {n} dikdörtgene bölünmüştür; her dikdörtgenin yüksekliği sağ ucundaki f değeridir. Dikdörtgenlerin alanları toplamı kaçtır?",
        "Under the curve f(x) = x², the interval [0, {n}] is split into {n} rectangles of width 1; each rectangle's height is the value of f at its right end. What is the total area of the rectangles?",
        "Unter der Kurve f(x) = x² wird das Intervall [0, {n}] in {n} Rechtecke der Breite 1 geteilt; die Höhe jedes Rechtecks ist der Wert von f am rechten Ende. Wie groß ist die Summe der Rechteckflächen?"),
      S(["Toplam = 1 · (1² + 2² + ... + {n}²) = Σ k² (k = 1, ..., {n}).", "Σ k² = n(n + 1)(2n + 1)/6 = {n} · {=n+1} · {=2*n+1} / 6.", "Toplam = {x}."],
        ["Sum = 1 · (1² + 2² + ... + {n}²) = Σ k² (k = 1, ..., {n}).", "Σ k² = n(n + 1)(2n + 1)/6 = {n} · {=n+1} · {=2*n+1} / 6.", "Sum = {x}."],
        ["Summe = 1 · (1² + 2² + ... + {n}²) = Σ k² (k = 1, ..., {n}).", "Σ k² = n(n + 1)(2n + 1)/6 = {n} · {=n+1} · {=2*n+1} / 6.", "Summe = {x}."])),
    // Kurgular: sağ uçlarla x², sol uçlarla x², doğrusal fonksiyonda sağ uçlar, kesin alan (integral), genişliği 2 olan dikdörtgenler
    scenarios: [
      {},
      K({ n: { min: 3, max: 8 }, x: "(n - 1) * n * (2 * n - 1) / 6", d1: "n * (n + 1) * (2 * n + 1) / 6", d2: "n * n * n / 3", d3: "(n - 1) * n / 2", d4: "n * n * (n - 1)" }, [],
        T("Bir öğrenci, x = 0 ile x = {n} arasında f(x) = x² eğrisinin altındaki alanı tahmin etmek için şekildeki 1 birim genişliğindeki dikdörtgenleri çiziyor ve her birinin yüksekliğini sol ucundaki değer olarak alıyor. Öğrencinin tahmini kaç birimkaredir?",
          "To estimate the area under f(x) = x² between x = 0 and x = {n}, a student draws the rectangles of width 1 shown and takes each height as the value at the left end. What is the student's estimate?",
          "Um die Fläche unter f(x) = x² zwischen x = 0 und x = {n} zu schätzen, zeichnet eine Schülerin die abgebildeten Rechtecke der Breite 1 und nimmt als Höhe jeweils den Wert am linken Ende. Wie groß ist ihre Schätzung?"),
        S(["Sol uçlar 0, 1, ..., {=n-1}: toplam = 0² + 1² + ... + {=n-1}².", "Σ k² (k = 0, ..., {=n-1}) = {=n-1} · {n} · {=2*n-1} / 6.", "Toplam = {x}."],
          ["The left ends are 0, 1, ..., {=n-1}: sum = 0² + 1² + ... + {=n-1}².", "Σ k² (k = 0, ..., {=n-1}) = {=n-1} · {n} · {=2*n-1} / 6.", "Sum = {x}."],
          ["Die linken Enden sind 0, 1, ..., {=n-1}: Summe = 0² + 1² + ... + {=n-1}².", "Σ k² (k = 0, ..., {=n-1}) = {=n-1} · {n} · {=2*n-1} / 6.", "Summe = {x}."])),
      K({ n: { min: 4, max: 10 }, c: { min: 2, max: 5 }, x: "c * n * (n + 1) / 2", d1: "c * n * (n - 1) / 2", d2: "c * n * n / 2", d3: "n * (n + 1) / 2", d4: "c * n * (n + 1)" }, [],
        T("Şekilde f(x) = {c}x doğrusunun altında [0, {n}] aralığı genişliği 1 olan dikdörtgenlere bölünmüştür; yükseklikler sağ uçlardaki f değerleridir. Dikdörtgenlerin alanları toplamı kaçtır?",
          "Under the line f(x) = {c}x, the interval [0, {n}] is split into rectangles of width 1; the heights are the values of f at the right ends. What is the total area of the rectangles?",
          "Unter der Geraden f(x) = {c}x wird [0, {n}] in Rechtecke der Breite 1 geteilt; die Höhen sind die Werte von f an den rechten Enden. Wie groß ist die Summe der Rechteckflächen?"),
        S(["Yükseklikler {c} · 1, {c} · 2, ..., {c} · {n}.", "Toplam = {c} · (1 + 2 + ... + {n}) = {c} · {n} · {=n+1} / 2.", "Toplam = {x}."],
          ["The heights are {c} · 1, {c} · 2, ..., {c} · {n}.", "Sum = {c} · (1 + 2 + ... + {n}) = {c} · {n} · {=n+1} / 2.", "Sum = {x}."],
          ["Die Höhen sind {c} · 1, {c} · 2, ..., {c} · {n}.", "Summe = {c} · (1 + 2 + ... + {n}) = {c} · {n} · {=n+1} / 2.", "Summe = {x}."])),
      K({ j: { min: 1, max: 3 }, n: "3 * j", x: "n * n * n / 3", d1: "n * (n + 1) * (2 * n + 1) / 6", d2: "n * n * n", d3: "n * n / 2", d4: "n * n * n / 2" }, [],
        T("Şekilde f(x) = x² eğrisinin altındaki alan, dikdörtgenler incelerek gittikçe daha iyi tahmin ediliyor. Eğrinin altında x = 0 ile x = {n} arasındaki kesin alan kaç birimkaredir?",
          "The area under f(x) = x² is estimated better and better as the rectangles get thinner. What is the exact area under the curve between x = 0 and x = {n}?",
          "Die Fläche unter f(x) = x² wird mit immer schmaleren Rechtecken immer besser geschätzt. Wie groß ist die genaue Fläche unter der Kurve zwischen x = 0 und x = {n}?"),
        S(["Kesin alan belirli integraldir: ∫ x² dx (0'dan {n} sınırına).", "x²'nin ilkeli x³/3: {n}³/3 − 0.", "Alan = {=n*n*n} / 3 = {x}."],
          ["The exact area is the definite integral ∫ x² dx from 0 to {n}.", "An antiderivative of x² is x³/3: {n}³/3 − 0.", "Area = {=n*n*n} / 3 = {x}."],
          ["Die genaue Fläche ist das bestimmte Integral ∫ x² dx von 0 bis {n}.", "Eine Stammfunktion von x² ist x³/3: {n}³/3 − 0.", "Fläche = {=n*n*n} / 3 = {x}."])),
      K({ n: { min: 3, max: 8 }, x: "2 * n * (n + 1)", d1: "n * (n + 1)", d2: "2 * n * n", d3: "4 * n * (n + 1)", d4: "2 * n * (n - 1)" }, [],
        T("Şekilde f(x) = x doğrusunun altında [0, {=2*n}] aralığı genişliği 2 olan {n} dikdörtgene bölünmüştür; yükseklikler sağ uçlardaki f değerleridir. Dikdörtgenlerin alanları toplamı kaçtır?",
          "Under the line f(x) = x, the interval [0, {=2*n}] is split into {n} rectangles of width 2; the heights are the values of f at the right ends. What is the total area of the rectangles?",
          "Unter der Geraden f(x) = x wird [0, {=2*n}] in {n} Rechtecke der Breite 2 geteilt; die Höhen sind die Werte von f an den rechten Enden. Wie groß ist die Summe der Rechteckflächen?"),
        S(["Sağ uçlar 2, 4, ..., {=2*n}; yükseklikler de bunlardır.", "Toplam = 2 · (2 + 4 + ... + {=2*n}) = 2 · 2 · (1 + 2 + ... + {n}) = 4 · {n} · {=n+1} / 2.", "Toplam = {x}."],
          ["The right ends are 2, 4, ..., {=2*n}, and so are the heights.", "Sum = 2 · (2 + 4 + ... + {=2*n}) = 2 · 2 · (1 + 2 + ... + {n}) = 4 · {n} · {=n+1} / 2.", "Sum = {x}."],
          ["Die rechten Enden sind 2, 4, ..., {=2*n}, ebenso die Höhen.", "Summe = 2 · (2 + 4 + ... + {=2*n}) = 2 · 2 · (1 + 2 + ... + {n}) = 4 · {n} · {=n+1} / 2.", "Summe = {x}."])),
    ],
  });

  // ---------- 3) Tribün sıraları ----------
  const TR = { a: { min: 10, max: 30 }, d: { min: 2, max: 6 } };
  add({
    id: "mat-12-tribun-dizi", topic: "mat-diziler", level: 2,
    ...K({ ...TR, n: { min: 8, max: 25 }, x: "a + (n - 1) * d", d1: "a + n * d", d2: "n * d", d3: "a + (n - 2) * d", d4: "a * n" }, [],
      T("Şekildeki tribünün 1. sırasında {a} koltuk vardır ve her sıra bir öncekinden {d} koltuk fazladır. {n}. sırada kaç koltuk vardır?",
        "The first row of the stand has {a} seats and each row has {d} seats more than the one before. How many seats are in row {n}?",
        "Die erste Reihe der Tribüne hat {a} Sitze, jede Reihe hat {d} Sitze mehr als die vorherige. Wie viele Sitze hat Reihe {n}?"),
      S(["Koltuk sayıları aritmetik dizi: a₁ = {a}, ortak fark {d}.", "aₙ = a₁ + (n − 1) · d = {a} + {=n-1} · {d}.", "{n}. sıra = {x} koltuk."],
        ["The seat counts form an arithmetic sequence: a₁ = {a}, difference {d}.", "aₙ = a₁ + (n − 1) · d = {a} + {=n-1} · {d}.", "Row {n} = {x} seats."],
        ["Die Sitzzahlen bilden eine arithmetische Folge: a₁ = {a}, Differenz {d}.", "aₙ = a₁ + (n − 1) · d = {a} + {=n-1} · {d}.", "Reihe {n} = {x} Sitze."])),
    // Kurgular: n. sıradaki koltuk, n sıradaki toplam koltuk, koltuk sayısından sıra, toplamdan sıra sayısı, sıra başına ortalama
    scenarios: [
      {},
      K({ ...TR, n: { min: 8, max: 20 }, x: "n * (2 * a + (n - 1) * d) / 2", d1: "n * (a + (n - 1) * d)", d2: "n * a", d3: "n * (2 * a + n * d) / 2", d4: "a + (n - 1) * d" }, [],
        T("Şekildeki tribünün 1. sırasında {a} koltuk vardır, her sıra bir öncekinden {d} koltuk fazladır ve tribün {n} sıradır. Tribünde toplam kaç koltuk vardır?",
          "The first row of the stand has {a} seats, each row has {d} more than the one before, and there are {n} rows. How many seats are there in all?",
          "Die erste Reihe der Tribüne hat {a} Sitze, jede Reihe {d} mehr als die vorherige, und es gibt {n} Reihen. Wie viele Sitze sind es insgesamt?"),
        S(["Son sıra: {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Toplam = (ilk + son) · sıra sayısı / 2 = ({a} + {=a+(n-1)*d}) · {n} / 2.", "Toplam = {x} koltuk."],
          ["Last row: {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Total = (first + last) · rows / 2 = ({a} + {=a+(n-1)*d}) · {n} / 2.", "Total = {x} seats."],
          ["Letzte Reihe: {a} + {=n-1} · {d} = {=a+(n-1)*d}.", "Summe = (erste + letzte) · Reihen / 2 = ({a} + {=a+(n-1)*d}) · {n} / 2.", "Summe = {x} Sitze."])),
      K({ ...TR, x: { min: 8, max: 25 }, S: "a + (x - 1) * d", d1: "x - 1", d2: "x + 1", d3: "S / d", d4: "x + 2" }, [],
        T("Şekildeki tribünün 1. sırasında {a} koltuk vardır ve her sıra bir öncekinden {d} koltuk fazladır. Kaçıncı sırada {S} koltuk vardır?",
          "The first row of the stand has {a} seats and each row has {d} more than the one before. Which row has {S} seats?",
          "Die erste Reihe der Tribüne hat {a} Sitze, jede Reihe {d} mehr als die vorherige. Welche Reihe hat {S} Sitze?"),
        S(["{a} + (n − 1) · {d} = {S}.", "(n − 1) · {d} = {=S-a} ⇒ n − 1 = {=(S-a)/d}.", "n = {x}."],
          ["{a} + (n − 1) · {d} = {S}.", "(n − 1) · {d} = {=S-a} ⇒ n − 1 = {=(S-a)/d}.", "n = {x}."],
          ["{a} + (n − 1) · {d} = {S}.", "(n − 1) · {d} = {=S-a} ⇒ n − 1 = {=(S-a)/d}.", "n = {x}."])),
      K({ a: { min: 10, max: 30 }, d: { min: 2, max: 4 }, x: { min: 6, max: 15 }, Tt: "x * (2 * a + (x - 1) * d) / 2", d1: "x + 1", d2: "x - 1", d3: "x + 2", d4: "2 * x" }, [],
        T("Şekildeki tribünün 1. sırasında {a} koltuk vardır, her sıra bir öncekinden {d} koltuk fazladır ve tribünde toplam {Tt} koltuk vardır. Tribün kaç sıradır?",
          "The first row of the stand has {a} seats, each row has {d} more than the one before, and the stand has {Tt} seats in all. How many rows are there?",
          "Die erste Reihe der Tribüne hat {a} Sitze, jede Reihe {d} mehr als die vorherige, und insgesamt sind es {Tt} Sitze. Wie viele Reihen hat die Tribüne?"),
        S(["n sıralık toplam: n(2 · {a} + (n − 1) · {d}) / 2 = {Tt}.", "Sıra sayılarını sırayla deneriz; toplam n = {x} için tam {Tt} olur.", "Tribün {x} sıradır."],
          ["Total for n rows: n(2 · {a} + (n − 1) · {d}) / 2 = {Tt}.", "Trying row counts one by one, the total is exactly {Tt} for n = {x}.", "The stand has {x} rows."],
          ["Summe für n Reihen: n(2 · {a} + (n − 1) · {d}) / 2 = {Tt}.", "Probieren wir die Reihenzahlen der Reihe nach, ergibt n = {x} genau {Tt}.", "Die Tribüne hat {x} Reihen."])),
      K({ ...TR, n: { min: 8, max: 20 }, x: "a + (n - 1) * d / 2", d1: "(a + (n - 1) * d) / 2", d2: "a + n * d / 2", d3: "a + (n - 1) * d", d4: "a" }, ["((n - 1) * d) % 2 == 0"],
        T("Şekildeki tribünün 1. sırasında {a}, {n}. (son) sırasında {=a+(n-1)*d} koltuk vardır ve koltuk sayıları sıradan sıraya eşit miktarda artmaktadır. Sıra başına ortalama kaç koltuk düşer?",
          "The first row of the stand has {a} seats, the {n}th (last) row has {=a+(n-1)*d}, and the counts increase by the same amount from row to row. What is the average number of seats per row?",
          "Die erste Reihe der Tribüne hat {a} Sitze, die {n}. (letzte) {=a+(n-1)*d}, und die Zahl steigt von Reihe zu Reihe um denselben Betrag. Wie viele Sitze hat eine Reihe im Durchschnitt?"),
        S(["Aritmetik dizide terimlerin ortalaması, ilk ve son terimin ortalamasıdır.", "Ortalama = ({a} + {=a+(n-1)*d}) / 2.", "Ortalama = {x} koltuk."],
          ["In an arithmetic sequence the mean of the terms is the mean of the first and last terms.", "Mean = ({a} + {=a+(n-1)*d}) / 2.", "Mean = {x} seats."],
          ["In einer arithmetischen Folge ist der Mittelwert der Glieder der Mittelwert aus erstem und letztem Glied.", "Mittelwert = ({a} + {=a+(n-1)*d}) / 2.", "Mittelwert = {x} Sitze."])),
    ],
  });
})();
