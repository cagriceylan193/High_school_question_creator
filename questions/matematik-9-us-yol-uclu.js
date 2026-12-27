// MATEMATİK · 9. sınıf (Maarif MAT.9.1 üslü gösterimle işlemler; MAT.9.2 mutlak değer fonksiyonu ve sayı doğrusunda
// uzaklık; MAT.9.7 en çok üç olaylı deneylerde örnek uzay): bellek birimleri ve üslü sayılar, düz bir yol üzerindeki
// konumlar arasında mutlak değerle uzaklık, üç aşamalı deneylerde liste ve ağaçla sayma (şekilli). Kalıplar 9. sınıfta
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-us-yol-uclu.js üslü işlemleri tam sayılarla çarparak,
// uzaklıkları konumları tek tek deneyerek, olasılıkları örnek uzayı listeleyip sayarak bulur.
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

  const yol = (f, isaret, o) => {
    const s = f.svg(310, 120), a = o.a, b = o.b, X = (x) => 25 + ((x - a) / (b - a)) * 260;
    s.add(f.line(15, 64, 295, 64, "plot"));
    for (let v = a; v <= b; v += o.adim || 1) s.add(f.line(X(v), 59, X(v), 69, "thin"), f.text(X(v), 86, String(v), { size: 10, cls: "mut" }));
    isaret.forEach(([v, t]) => s.add(f.dot(X(v), 64, 4.5), f.text(X(v), 46, t, { size: 12, cls: "b", halo: true })));
    if (o.not) s.add(f.text(155, 112, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const agac = (f, dallar, o) => {
    const s = f.svg(310, 210), seviye = dallar.length === 2 ? 3 : 2, k = dallar.length;
    let dugum = [[155, 16]];
    for (let l = 1; l <= seviye; l++) {
      const yeni = [], y = 16 + l * (seviye === 3 ? 52 : 70), adet = dugum.length * k, gen = 290 / adet;
      dugum.forEach((p, i) => dallar.forEach((t, j) => { const x = 10 + gen * (i * k + j) + gen / 2; s.add(f.line(p[0], p[1] + 6, x, y - 10, "thin"), f.text(x, y, t, { size: l === seviye && adet > 8 ? 9 : 11 })); yeni.push([x, y]); }));
      dugum = yeni;
    }
    s.add(f.dot(155, 16, 3));
    if (o && o.not) s.add(f.text(155, 204, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const SEKIL = {
    "mat-9-us-bellek": [
      (v, f) => kutu(f, ["1 GB = 2¹⁰ MB", L(f, "fotoğraf: 2^" + v.a + " MB", "photo: 2^" + v.a + " MB", "Foto: 2^" + v.a + " MB"), L(f, "bellek: 2^" + v.b + " GB", "memory: 2^" + v.b + " GB", "Speicher: 2^" + v.b + " GB")], {}),
      (v, f) => kutu(f, ["1 KB = 2¹⁰ B,  1 MB = 2¹⁰ KB", L(f, "dosya: 2^" + v.a + " KB", "file: 2^" + v.a + " KB", "Datei: 2^" + v.a + " KB")], {}),
      (v, f) => tablo(f, [[L(f, "dakika", "minute", "Minute"), "0", "1", "2", String(v.t)], [L(f, "hücre", "cells", "Zellen"), "1", String(v.r), String(v.r * v.r), "?"]]),
      (v, f) => kutu(f, [v.n + " · 10^" + v.p + " + " + v.m + " · 10^" + (v.p - 1), L(f, "= k · 10^" + (v.p - 1), "= k · 10^" + (v.p - 1), "= k · 10^" + (v.p - 1))], {}),
      (v, f) => kutu(f, [L(f, "her adımda kâğıt ikiye katlanır", "the paper is folded in half each step", "das Papier wird jedes Mal gefaltet"), L(f, "n katlamada kat sayısı: 2ⁿ", "layers after n folds: 2ⁿ", "Lagen nach n Faltungen: 2ⁿ")], {}),
    ],
    "mat-9-mutlak-yol": [
      (v, f) => yol(f, [[v.a, "K"]], { a: 0, b: 20, adim: 2, not: L(f, "|x − " + v.a + "| = " + v.d, "|x − " + v.a + "| = " + v.d, "|x − " + v.a + "| = " + v.d) }),
      (v, f) => yol(f, [[v.p, "A"], [v.q, "B"]], { a: 0, b: 20, adim: 2 }),
      (v, f) => yol(f, [[v.a, "M"]], { a: 0, b: 20, adim: 2, not: "|x − " + v.a + "| ≤ " + v.d }),
      (v, f) => yol(f, [[v.p, "1"], [v.q, "2"], [v.r, "3"]], { a: 0, b: 20, adim: 2, not: L(f, "depo 0'da", "depot at 0", "Lager bei 0") }),
      (v, f) => yol(f, [[v.p, "A"], [v.q, "B"]], { a: 0, b: 20, adim: 2, not: "|x − " + v.p + "| + |x − " + v.q + "|" }),
    ],
    "mat-9-uclu-deney": [
      (v, f) => agac(f, ["Y", "T"], { not: L(f, "üç atış", "three tosses", "drei Würfe") }),
      (v, f) => agac(f, ["K", "E"], { not: L(f, "üç çocuk", "three children", "drei Kinder") }),
      (v, f) => kutu(f, [L(f, "soru sayısı: 3,  şık sayısı: " + v.s, "questions: 3,  choices: " + v.s, "Fragen: 3,  Optionen: " + v.s)], {}),
      (v, f) => agac(f, ["A", "B", "C"], { not: L(f, "üç seçim, tekrar olabilir", "three picks, repeats allowed", "drei Wahlen, Wiederholung erlaubt") }),
      (v, f) => tablo(f, [[L(f, "deney", "trial", "Versuch"), "1", "2", "3"], [L(f, "sonuç", "outcomes", "Ergebnisse"), String(v.a), String(v.b), String(v.c)]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Üslü sayılarla bellek ve büyüme ----------
  add({
    id: "mat-9-us-bellek", topic: "mat-sayilar", level: 2,
    ...K({ a: { min: 1, max: 5 }, b: { min: 0, max: 3 }, e: "b + 10 - a", x: "pow(2, e)", d1: "pow(2, e - 1)", d2: "pow(2, e + 1)", d3: "e", d4: "pow(2, b + 10)" }, ["e >= 4", "e <= 10", "d4 != d2"],
      T("Bir fotoğraf makinesinin her fotoğrafı 2^{a} MB yer kaplıyor; hafıza kartı 2^{b} GB'tır (1 GB = 2¹⁰ MB, şekil). Karta bu fotoğraflardan en çok kaç tane sığar?",
        "Each photo from a camera takes 2^{a} MB; the memory card holds 2^{b} GB (1 GB = 2¹⁰ MB, figure). At most how many photos fit on the card?",
        "Jedes Foto einer Kamera braucht 2^{a} MB; die Speicherkarte fasst 2^{b} GB (1 GB = 2¹⁰ MB, Abbildung). Wie viele Fotos passen höchstens darauf?"),
      S(["Kartın kapasitesi 2^{b} · 2¹⁰ = 2^{=b+10} MB.", "Fotoğraf sayısı 2^{=b+10} / 2^{a} = 2^{e}.", "{x} fotoğraf."],
        ["Card capacity 2^{b} · 2¹⁰ = 2^{=b+10} MB.", "Number of photos 2^{=b+10} / 2^{a} = 2^{e}.", "{x} photos."],
        ["Kapazität 2^{b} · 2¹⁰ = 2^{=b+10} MB.", "Anzahl Fotos 2^{=b+10} / 2^{a} = 2^{e}.", "{x} Fotos."])),
    // Kurgular: karta sığan fotoğraf, dosyanın bayt cinsinden üssü, bölünen hücreler, bilimsel gösterimde toplama, katlamada eşik
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, x: "a + 10", d1: "a * 10", d2: "a + 20", d3: "10 - a", d4: "x + 1" }, ["d3 > 0", "d3 != x"],
        T("Bir metin dosyası 2^{a} KB büyüklüğündedir (1 KB = 2¹⁰ bayt, şekil). Dosyanın bayt cinsinden büyüklüğü 2ⁿ ise n kaçtır?",
          "A text file is 2^{a} KB (1 KB = 2¹⁰ bytes, figure). If its size in bytes is 2ⁿ, what is n?",
          "Eine Textdatei ist 2^{a} KB groß (1 KB = 2¹⁰ Byte, Abbildung). Wenn ihre Größe in Byte 2ⁿ ist, wie groß ist n?"),
        S(["2^{a} KB = 2^{a} · 2¹⁰ bayt.", "Tabanları aynı üslü sayılar çarpılırken üsler toplanır: 2^{=a+10}.", "n = {x}."],
          ["2^{a} KB = 2^{a} · 2¹⁰ bytes.", "Multiplying powers with the same base adds the exponents: 2^{=a+10}.", "n = {x}."],
          ["2^{a} KB = 2^{a} · 2¹⁰ Byte.", "Bei gleicher Basis werden beim Multiplizieren die Exponenten addiert: 2^{=a+10}.", "n = {x}."])),
      K({ r: { min: 2, max: 3 }, t: { min: 3, max: 7 }, x: "pow(r, t)", d1: "r * t", d2: "pow(r, t - 1)", d3: "pow(t, r)", d4: "pow(r, t + 1)" }, ["x <= 2187", "d3 != x"],
        T("Laboratuvardaki bir hücre her dakika {r} hücreye bölünüyor; ilk dakikaların sayıları şekildeki tabloda verilmiştir. {t}. dakikanın sonunda kaç hücre olur?",
          "A lab cell splits into {r} cells every minute; the first counts are in the table. How many cells are there after {t} minutes?",
          "Eine Laborzelle teilt sich jede Minute in {r} Zellen; die ersten Werte stehen in der Tabelle. Wie viele Zellen gibt es nach {t} Minuten?"),
        S(["Her dakika sayı {r} ile çarpılır.", "{t} dakika sonra {r}^{t}.", "{x} hücre."],
          ["Every minute the number is multiplied by {r}.", "After {t} minutes: {r}^{t}.", "{x} cells."],
          ["Jede Minute wird mit {r} multipliziert.", "Nach {t} Minuten: {r}^{t}.", "{x} Zellen."])),
      K({ n: { min: 1, max: 9 }, m: { min: 1, max: 9 }, p: { min: 3, max: 9 }, x: "10 * n + m", d1: "n + m", d2: "n * m", d3: "10 * m + n", d4: "100 * n + m" }, ["d3 != x", "d2 != d1"],
        T("Bir şehrin bütçesi {n} · 10^{p} TL, ek ödenek {m} · 10^{=p-1} TL'dir. Toplam k · 10^{=p-1} TL biçiminde yazılırsa k kaçtır (şekil)?",
          "A city's budget is {n} · 10^{p} TL and an extra grant is {m} · 10^{=p-1} TL. Written as k · 10^{=p-1} TL, what is k (figure)?",
          "Ein Stadtbudget beträgt {n} · 10^{p} TL, ein Zuschuss {m} · 10^{=p-1} TL. Schreibt man die Summe als k · 10^{=p-1} TL, wie groß ist k (Abbildung)?"),
        S(["{n} · 10^{p} = {n} · 10 · 10^{=p-1} = {=10*n} · 10^{=p-1}.", "Toplam ({=10*n} + {m}) · 10^{=p-1}.", "k = {x}."],
          ["{n} · 10^{p} = {n} · 10 · 10^{=p-1} = {=10*n} · 10^{=p-1}.", "Sum ({=10*n} + {m}) · 10^{=p-1}.", "k = {x}."],
          ["{n} · 10^{p} = {n} · 10 · 10^{=p-1} = {=10*n} · 10^{=p-1}.", "Summe ({=10*n} + {m}) · 10^{=p-1}.", "k = {x}."])),
      K({ n: { min: 4, max: 10 }, N: "pow(2, n - 1) + 1", x: "n", d1: "n - 1", d2: "n + 1", d3: "n + 2", d4: "2 * n" }, [],
        T("Bir kâğıt her katlamada ikiye katlanıyor ve kat sayısı iki katına çıkıyor (şekil). Kat sayısı ilk kez {N} veya daha fazla olduğunda kaç katlama yapılmıştır?",
          "A sheet of paper is folded in half each time, doubling the number of layers (figure). After how many folds is the number of layers {N} or more for the first time?",
          "Ein Blatt wird immer wieder halbiert gefaltet; die Zahl der Lagen verdoppelt sich (Abbildung). Nach wie vielen Faltungen sind es erstmals {N} oder mehr Lagen?"),
        S(["n katlamadan sonra 2ⁿ kat olur.", "2^{=n-1} = {=pow(2,n-1)} < {N} ve 2^{n} = {=pow(2,n)} ≥ {N}.", "{x} katlama."],
          ["After n folds there are 2ⁿ layers.", "2^{=n-1} = {=pow(2,n-1)} < {N} and 2^{n} = {=pow(2,n)} ≥ {N}.", "{x} folds."],
          ["Nach n Faltungen gibt es 2ⁿ Lagen.", "2^{=n-1} = {=pow(2,n-1)} < {N} und 2^{n} = {=pow(2,n)} ≥ {N}.", "{x} Faltungen."])),
    ],
  });

  // ---------- 2) Düz yolda mutlak değerle uzaklık ----------
  add({
    id: "mat-9-mutlak-yol", topic: "mat-mutlak", level: 2,
    ...K({ a: { min: 4, max: 16 }, d: { min: 1, max: 6 }, x: "2 * a", d1: "2 * d", d2: "a + d", d3: "a", d4: "x + d" }, ["a - d >= 0", "a + d <= 20", "d2 != x"],
      T("Düz bir yol üzerinde konumlar km cinsinden sayı doğrusuyla gösteriliyor; köprü K noktası {a}. km'dedir (şekil). Köprüye uzaklığı {d} km olan iki durağın konumları x için |x − {a}| = {d} eşitliğini sağlar. Bu iki konumun toplamı kaçtır?",
        "Positions on a straight road are shown on a number line in km; bridge K is at km {a} (figure). The two stops {d} km from the bridge satisfy |x − {a}| = {d}. What is the sum of these two positions?",
        "Positionen auf einer geraden Straße werden in km auf einem Zahlenstrahl gezeigt; die Brücke K ist bei km {a} (Abbildung). Die zwei Haltestellen {d} km von der Brücke erfüllen |x − {a}| = {d}. Wie groß ist die Summe dieser Positionen?"),
      S(["|x − {a}| = {d} ⇒ x − {a} = {d} ya da x − {a} = −{d}.", "x = {=a+d} ya da x = {=a-d}.", "Toplam {=a+d} + {=a-d} = {x}."],
        ["|x − {a}| = {d} ⇒ x − {a} = {d} or x − {a} = −{d}.", "x = {=a+d} or x = {=a-d}.", "Sum {=a+d} + {=a-d} = {x}."],
        ["|x − {a}| = {d} ⇒ x − {a} = {d} oder x − {a} = −{d}.", "x = {=a+d} oder x = {=a-d}.", "Summe {=a+d} + {=a-d} = {x}."]), { unit: "km" }),
    // Kurgular: köprüye eşit uzak iki durak, iki noktaya eşit uzak nokta, belli uzaklık içindeki tam kilometreler, dağıtım turunun toplam yolu, iki noktaya uzaklıklar toplamının en küçüğü
    scenarios: [
      {},
      K({ p: { min: 1, max: 9 }, q: { min: 11, max: 19 }, x: "(p + q) / 2", d1: "q - p", d2: "(q - p) / 2", d3: "x + 1", d4: "p + q" }, ["(p + q) % 2 == 0", "d2 != x", "d1 != x"],
        T("Düz bir yol üzerinde A {p}. km'de, B {q}. km'dedir (şekil). |x − {p}| = |x − {q}| koşulunu sağlayan, iki noktaya eşit uzaklıktaki x konumu kaçıncı kilometrededir?",
          "On a straight road A is at km {p} and B at km {q} (figure). Which position x is equally far from both, that is |x − {p}| = |x − {q}|?",
          "Auf einer geraden Straße ist A bei km {p} und B bei km {q} (Abbildung). Welche Position x ist von beiden gleich weit entfernt, also |x − {p}| = |x − {q}|?"),
        S(["İki noktaya eşit uzak nokta, aralarının tam ortasıdır.", "x − {p} = {q} − x ⇒ 2x = {=p+q}.", "x = {x}."],
          ["The point equally far from both is exactly in the middle.", "x − {p} = {q} − x ⇒ 2x = {=p+q}.", "x = {x}."],
          ["Der Punkt mit gleichem Abstand liegt genau in der Mitte.", "x − {p} = {q} − x ⇒ 2x = {=p+q}.", "x = {x}."]), { unit: "km" }),
      K({ a: { min: 6, max: 14 }, d: { min: 1, max: 6 }, x: "2 * d + 1", d1: "2 * d", d2: "d + 1", d3: "2 * d - 1", d4: "x + 2" }, ["a - d >= 0", "a + d <= 20"],
        T("Bir yarış parkurunda su istasyonu M, {a}. km'dedir (şekil). Koşucular istasyona en çok {d} km uzaklıktaki tam kilometre noktalarında ölçüm yapacak: |x − {a}| ≤ {d}. Kaç ölçüm noktası vardır?",
          "On a race course the water station M is at km {a} (figure). Runners will be timed at whole-kilometre points at most {d} km from the station: |x − {a}| ≤ {d}. How many timing points are there?",
          "Auf einer Laufstrecke liegt die Wasserstation M bei km {a} (Abbildung). Gemessen wird an ganzen Kilometerpunkten höchstens {d} km von der Station: |x − {a}| ≤ {d}. Wie viele Messpunkte gibt es?"),
        S(["|x − {a}| ≤ {d} ⇒ −{d} ≤ x − {a} ≤ {d}.", "{=a-d} ≤ x ≤ {=a+d}.", "Tam sayılar {=a-d}, …, {=a+d}: {x} nokta."],
          ["|x − {a}| ≤ {d} ⇒ −{d} ≤ x − {a} ≤ {d}.", "{=a-d} ≤ x ≤ {=a+d}.", "Integers {=a-d}, …, {=a+d}: {x} points."],
          ["|x − {a}| ≤ {d} ⇒ −{d} ≤ x − {a} ≤ {d}.", "{=a-d} ≤ x ≤ {=a+d}.", "Ganze Zahlen {=a-d}, …, {=a+d}: {x} Punkte."])),
      K({ p: { min: 2, max: 8 }, q: { min: 10, max: 18 }, r: { min: 4, max: 14 }, x: "p + abs(q - p) + abs(r - q) + r", d1: "p + q + r", d2: "q + r", d3: "x + p", d4: "2 * (p + r)" }, ["r != q", "r != p"],
        T("Bir kurye 0. km'deki depodan çıkıp düz yol üzerindeki 1, 2 ve 3 numaralı adreslere (sırasıyla {p}, {q} ve {r}. km) bu sırayla uğruyor, sonra depoya dönüyor (şekil). Kurye toplam kaç km yol yapar?",
          "A courier leaves the depot at km 0, visits addresses 1, 2 and 3 on a straight road (at km {p}, {q} and {r}) in this order, then returns (figure). How many km does the courier travel in total?",
          "Ein Kurier startet am Lager bei km 0, fährt auf einer geraden Straße die Adressen 1, 2 und 3 (bei km {p}, {q} und {r}) in dieser Reihenfolge an und kehrt zurück (Abbildung). Wie viele km fährt er insgesamt?"),
        S(["Her parça yolun uzunluğu konumların farkının mutlak değeridir.", "|{p} − 0| + |{q} − {p}| + |{r} − {q}| + |0 − {r}| = {p} + {=abs(q-p)} + {=abs(r-q)} + {r}.", "Toplam {x} km."],
          ["Each leg's length is the absolute value of the difference of positions.", "|{p} − 0| + |{q} − {p}| + |{r} − {q}| + |0 − {r}| = {p} + {=abs(q-p)} + {=abs(r-q)} + {r}.", "Total {x} km."],
          ["Jede Teilstrecke ist der Betrag der Positionsdifferenz.", "|{p} − 0| + |{q} − {p}| + |{r} − {q}| + |0 − {r}| = {p} + {=abs(q-p)} + {=abs(r-q)} + {r}.", "Insgesamt {x} km."]), { unit: "km" }),
      K({ p: { min: 1, max: 8 }, q: { min: 10, max: 19 }, x: "q - p", d1: "p + q", d2: "(p + q) / 2", d3: "x + 2", d4: "2 * (q - p)" }, ["(p + q) % 2 == 0", "d2 != x"],
        T("Düz bir yol üzerinde A {p}. km'de, B {q}. km'dedir (şekil). İki aile, yolun x. kilometresinde buluşacak; ailelerin toplam yolu f(x) = |x − {p}| + |x − {q}| ile veriliyor. f(x)'in en küçük değeri kaçtır?",
          "On a straight road A is at km {p} and B at km {q} (figure). Two families will meet at km x; their total distance is f(x) = |x − {p}| + |x − {q}|. What is the least value of f(x)?",
          "Auf einer geraden Straße ist A bei km {p}, B bei km {q} (Abbildung). Zwei Familien treffen sich bei km x; ihr Gesamtweg ist f(x) = |x − {p}| + |x − {q}|. Was ist der kleinste Wert von f(x)?"),
        S(["{p} ≤ x ≤ {q} iken f(x) = (x − {p}) + ({q} − x) = {=q-p}.", "Bu aralığın dışında toplam yol daha uzundur.", "En küçük değer {x} km."],
          ["For {p} ≤ x ≤ {q}, f(x) = (x − {p}) + ({q} − x) = {=q-p}.", "Outside this interval the total is longer.", "Least value {x} km."],
          ["Für {p} ≤ x ≤ {q} gilt f(x) = (x − {p}) + ({q} − x) = {=q-p}.", "Außerhalb ist der Gesamtweg länger.", "Kleinster Wert {x} km."]), { unit: "km" }),
    ],
  });

  // ---------- 3) Üç aşamalı deneyler ----------
  add({
    id: "mat-9-uclu-deney", topic: "mat-olasilik", level: 2,
    ...K({ j: { min: 1, max: 5 }, x: "pick(j, 7, 3, 2, 4, 4)", d1: "8", d2: "x + 1", d3: "x - 1", d4: "6" }, ["d4 != x", "d3 > 0", "d2 != d1"],
      T("Bir para art arda üç kez atılıyor; tura Y, yazı T ile gösteriliyor (şekildeki ağaç). Sekiz sonuçtan kaç tanesinde {if:j == 1|en az bir T vardır|}{if:j == 2|tam iki Y vardır|}{if:j == 3|üç sonuç aynıdır|}{if:j == 4|ilk atış Y'dir|}{if:j == 5|Y sayısı T sayısından fazladır|}?",
        "A coin is tossed three times; heads is Y and tails T (tree in the figure). Of the eight outcomes, how many {if:j == 1|contain at least one T|}{if:j == 2|have exactly two Y|}{if:j == 3|are all the same|}{if:j == 4|start with Y|}{if:j == 5|have more Y than T|}?",
        "Eine Münze wird dreimal geworfen; Kopf ist Y, Zahl T (Baum in der Abbildung). Wie viele der acht Ergebnisse {if:j == 1|enthalten mindestens ein T|}{if:j == 2|haben genau zwei Y|}{if:j == 3|sind alle gleich|}{if:j == 4|beginnen mit Y|}{if:j == 5|haben mehr Y als T|}?"),
      S(["Örnek uzay: YYY, YYT, YTY, YTT, TYY, TYT, TTY, TTT (2 · 2 · 2 = 8).", "Koşula uyanlar tek tek sayılır.", "{x} sonuç."],
        ["Sample space: YYY, YYT, YTY, YTT, TYY, TYT, TTY, TTT (2 · 2 · 2 = 8).", "Count the outcomes that fit.", "{x} outcomes."],
        ["Ergebnisraum: YYY, YYT, YTY, YTT, TYY, TYT, TTY, TTT (2 · 2 · 2 = 8).", "Die passenden Ergebnisse zählen.", "{x} Ergebnisse."])),
    // Kurgular: üç para atışında koşullu sayma, üç çocuklu ailede koşullu sayma, rastgele işaretlenen testte hepsi yanlış, üç seçimde tekrarlı sayma, üç aşamalı deneyin örnek uzayı
    scenarios: [
      {},
      K({ j: { min: 1, max: 4 }, x: "pick(j, 4, 3, 1, 6)", d1: "8", d2: "x + 1", d3: "x + 2", d4: "2" }, ["d4 != x"],
        T("Üç çocuklu ailelerde çocukların cinsiyet dizilişi K (kız) ve E (erkek) ile yazılıyor (şekildeki ağaç). Sekiz eşit olası dizilişten kaç tanesinde {if:j == 1|en az iki kız vardır|}{if:j == 2|ilk çocuk erkek ve en az bir kız vardır|}{if:j == 3|hiç kız yoktur|}{if:j == 4|iki cinsiyet de vardır|}?",
          "In three-child families the order of girls (K) and boys (E) is written as a string (tree in the figure). Of the eight equally likely orders, how many {if:j == 1|have at least two girls|}{if:j == 2|start with a boy and include at least one girl|}{if:j == 3|have no girls|}{if:j == 4|include both|}?",
          "In Familien mit drei Kindern wird die Reihenfolge von Mädchen (K) und Jungen (E) notiert (Baum in der Abbildung). Wie viele der acht gleich wahrscheinlichen Reihenfolgen {if:j == 1|haben mindestens zwei Mädchen|}{if:j == 2|beginnen mit einem Jungen und enthalten mindestens ein Mädchen|}{if:j == 3|haben kein Mädchen|}{if:j == 4|enthalten beide|}?"),
        S(["Örnek uzay: KKK, KKE, KEK, KEE, EKK, EKE, EEK, EEE.", "Koşula uyanlar listeden sayılır.", "{x} diziliş."],
          ["Sample space: KKK, KKE, KEK, KEE, EKK, EKE, EEK, EEE.", "Count those that fit from the list.", "{x} orders."],
          ["Ergebnisraum: KKK, KKE, KEK, KEE, EKK, EKE, EEK, EEE.", "Die passenden aus der Liste zählen.", "{x} Reihenfolgen."])),
      K({ s: { min: 3, max: 5 }, x: "pow(s - 1, 3)", d1: "pow(s, 3)", d2: "3 * (s - 1)", d3: "pow(s, 3) - 1", d4: "pow(s - 1, 2)" }, [],
        T("Üç sorulu bir testte her sorunun {s} şıkkı ve tek doğru cevabı var (şekil). Bir öğrenci her soruyu rastgele işaretliyor. Mümkün cevap dizilerinden kaç tanesinde üç sorunun hepsi yanlıştır?",
          "A three-question test has {s} choices per question and one correct answer each (figure). A student answers at random. How many possible answer strings have all three wrong?",
          "Ein Test mit drei Fragen hat je {s} Optionen und eine richtige Antwort (Abbildung). Jemand kreuzt zufällig an. Bei wie vielen möglichen Antwortfolgen sind alle drei falsch?"),
        S(["Her soruda yanlış seçenek sayısı {=s-1}.", "Üç soru için çarpma ilkesi: {=s-1} · {=s-1} · {=s-1}.", "{x} dizi."],
          ["Each question has {=s-1} wrong choices.", "Multiplication principle for three questions: {=s-1} · {=s-1} · {=s-1}.", "{x} strings."],
          ["Jede Frage hat {=s-1} falsche Optionen.", "Multiplikationsprinzip: {=s-1} · {=s-1} · {=s-1}.", "{x} Folgen."])),
      K({ j: { min: 1, max: 3 }, x: "pick(j, 6, 18, 19)", d1: "27", d2: "pick(j, 3, 9, 8)", d3: "x + 3", d4: "x - 3" }, [],
        T("Bir torbadan A, B ve C kartlarından biri çekilip not ediliyor ve geri atılıyor; bu üç kez yapılıyor (şekildeki ağaç). 27 sonuçtan kaç tanesinde {if:j == 1|üç harf de farklıdır|}{if:j == 2|tam iki harf aynıdır|}{if:j == 3|en az bir A vardır|}?",
          "A card A, B or C is drawn from a bag, noted and put back, three times (tree in the figure). Of the 27 outcomes, how many {if:j == 1|have three different letters|}{if:j == 2|have exactly two equal letters|}{if:j == 3|contain at least one A|}?",
          "Aus einem Beutel wird dreimal mit Zurücklegen eine Karte A, B oder C gezogen (Baum in der Abbildung). Wie viele der 27 Ergebnisse {if:j == 1|haben drei verschiedene Buchstaben|}{if:j == 2|haben genau zwei gleiche Buchstaben|}{if:j == 3|enthalten mindestens ein A|}?"),
        S(["Örnek uzayda 3 · 3 · 3 = 27 sonuç var.", "{if:j == 1|Hepsi farklı: 3 · 2 · 1.|}{if:j == 2|Üçü aynı olan 3 sonuç ve hepsi farklı olan 6 sonuç çıkarılır: 27 − 3 − 6.|}{if:j == 3|Hiç A olmayan 2 · 2 · 2 = 8 sonuç çıkarılır: 27 − 8.|}", "{x} sonuç."],
          ["The sample space has 3 · 3 · 3 = 27 outcomes.", "{if:j == 1|All different: 3 · 2 · 1.|}{if:j == 2|Remove the 3 all-equal and the 6 all-different outcomes: 27 − 3 − 6.|}{if:j == 3|Remove the 2 · 2 · 2 = 8 outcomes without A: 27 − 8.|}", "{x} outcomes."],
          ["Der Ergebnisraum hat 3 · 3 · 3 = 27 Ergebnisse.", "{if:j == 1|Alle verschieden: 3 · 2 · 1.|}{if:j == 2|Ohne die 3 gleichen und die 6 verschiedenen: 27 − 3 − 6.|}{if:j == 3|Ohne die 2 · 2 · 2 = 8 ohne A: 27 − 8.|}", "{x} Ergebnisse."])),
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, c: { min: 2, max: 6 }, x: "a * b * c", d1: "a + b + c", d2: "a * b + c", d3: "x + 1", d4: "a * b * c - a" }, ["d2 != x", "d4 != d1"],
        T("Üç aşamalı bir deneyde birinci aşamanın {a}, ikinci aşamanın {b}, üçüncü aşamanın {c} olası sonucu vardır (şekildeki tablo). Deneyin örnek uzayında kaç sonuç bulunur?",
          "A three-stage experiment has {a} outcomes in stage one, {b} in stage two and {c} in stage three (table in the figure). How many outcomes does the sample space have?",
          "Ein dreistufiges Experiment hat {a} Ergebnisse in Stufe eins, {b} in Stufe zwei und {c} in Stufe drei (Tabelle). Wie viele Ergebnisse hat der Ergebnisraum?"),
        S(["Her aşamanın her sonucu, sonraki aşamanın her sonucuyla eşleşir.", "Çarpma ilkesi: {a} · {b} · {c}.", "{x} sonuç."],
          ["Every outcome of one stage pairs with every outcome of the next.", "Multiplication principle: {a} · {b} · {c}.", "{x} outcomes."],
          ["Jedes Ergebnis einer Stufe kombiniert sich mit jedem der nächsten.", "Multiplikationsprinzip: {a} · {b} · {c}.", "{x} Ergebnisse."])),
    ],
  });
})();
