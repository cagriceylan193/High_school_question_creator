// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, Denklemler ve Problemler): yaş problemlerinde şerit modeli; iki
// bisikletlinin karşılaşma ve yetişme problemleri; hücre bölünmesinde üslü sayılar (şekilli) (#282). Kalıplar TYT'de
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-yas-karsilasma-hucre.js yaşları yıl yıl ilerleterek, bisikletlileri dakika dakika
// yürüterek, hücreleri saat saat bölerek bağımsız olarak hesaplar.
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
  // şerit modeli: satırlar [ad, değer (ölçek için), yazı, sınıf]
  const serit = (f, sat, o = {}) => {
    const s = f.svg(320, 40 + sat.length * 40 + (o.alt ? 20 : 0)), m = Math.max(...sat.map((r) => r[1])), sc = 170 / m;
    sat.forEach(([ad, d, yazi, cls], i) => {
      const y = 22 + i * 40, w = Math.max(14, d * sc);
      s.add(f.text(70, y + 10, ad, { size: 11, a: "end" }), f.rect(80, y, w, 20, cls || "liq", 3), f.rect(80, y, w, 20, "ln", 3), f.text(80 + w + 8, y + 10, yazi, { size: 12, cls: "b", a: "start" }));
    });
    if (o.alt) s.add(f.text(160, 30 + sat.length * 40, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // yol: A–B arası D, hızlar; aynı yön için yetis
  const yol = (f, o) => {
    const s = f.svg(320, 170), x0 = 30, x1 = 290, y = 96;
    s.add(f.line(x0, y, x1, y, "ln thick"), f.dot(x0, y), f.dot(x1, y), f.text(x0, y + 18, "A", { size: 12, cls: "b" }), f.text(x1, y + 18, "B", { size: 12, cls: "b" }));
    if (o.dl) s.add(f.line(x0, y + 32, x1, y + 32, "thin"), f.text((x0 + x1) / 2, y + 46, o.dl, { size: 12, cls: "b" }));
    if (o.yetis) {
      s.add(f.arrow(x0, y - 22, x0 + 60, y - 22, "acc"), f.text(x0, y - 36, o.v1, { size: 11, cls: "b", a: "start" }));
      s.add(f.arrow(x1 - 70, y - 22, x1 - 10, y - 22, "acc"), f.text(x1 - 10, y - 36, o.v2, { size: 11, cls: "b", a: "end" }));
    } else {
      s.add(f.arrow(x0, y - 22, x0 + 60, y - 22, "acc"), f.text(x0, y - 36, o.v1, { size: 11, cls: "b", a: "start" }));
      s.add(f.arrow(x1, y - 22, x1 - 60, y - 22, "acc"), f.text(x1, y - 36, o.v2, { size: 11, cls: "b", a: "end" }));
    }
    if (o.bul !== undefined) { const bx = x0 + (x1 - x0) * o.bul; s.add(f.circle(bx, y, 6, "liq2"), f.circle(bx, y, 6, "ln"), f.text(bx, y - 14, o.bulEt || "C", { size: 11, cls: "b", halo: true })); if (o.aci) s.add(f.line(x0 + 8, y + 22, bx, y + 22, "acc"), f.text((x0 + 8 + bx) / 2, y + 16, "?", { size: 12, cls: "b", halo: true })); }
    if (o.alt) s.add(f.text(160, 20, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // hücre satırları: her satırda en çok 16 hücre
  const hucre = (f, a, k, adim, o = {}) => {
    const s = f.svg(320, 44 + adim.length * 30), n = (i) => (o.azal ? a * Math.pow(k, o.n - i) : a * Math.pow(k, i));
    adim.forEach((i, r) => {
      const y = 24 + r * 30, c = n(i), g = Math.min(c, 14);
      s.add(f.text(48, y, L(f, i + ". sa", "h " + i, i + ". Std."), { size: 10, cls: "mut", a: "end" }));
      for (let j = 0; j < g; j++) s.add(f.circle(64 + j * 15, y, 6, r % 2 ? "liq2" : "liq"), f.circle(64 + j * 15, y, 6, "thin"));
      s.add(f.text(64 + g * 15 + 4, y, c > 14 ? "… " + c : String(c), { size: 11, cls: "b", a: "start" }));
    });
    if (o.alt) s.add(f.text(160, 34 + adim.length * 30, o.alt, { size: 11, cls: "b" }));
    return s;
  };

  const SEKIL = {
    "mat-9-yas-cubuk": [
      (v, f) => serit(f, [[L(f, "anne", "mother", "Mutter"), v.k * 4, "", "liq2"], [L(f, "kız", "daughter", "Tochter"), 4, "?", "liq"]], { alt: L(f, "toplam " + v.S, "sum " + v.S, "Summe " + v.S) }),
      (v, f) => serit(f, [[L(f, "anne", "mother", "Mutter"), v.k * v.c, v.k * v.c + " + ?", "liq2"], [L(f, "kız", "daughter", "Tochter"), v.c, v.c + " + ?", "liq"]], { alt: L(f, "anne = 2 · kız", "mother = 2 · daughter", "Mutter = 2 · Tochter") }),
      (v, f) => serit(f, [[L(f, "büyük", "older", "älter"), v.o, "?", "liq2"], [L(f, "küçük", "younger", "jünger"), v.y, "", "liq"]], { alt: L(f, "fark " + v.dd + ", toplam " + v.S, "difference " + v.dd + ", sum " + v.S, "Differenz " + v.dd + ", Summe " + v.S) }),
      (v, f) => serit(f, [[L(f, "baba", "father", "Vater"), v.k * v.s, v.k + " × " + L(f, "oğul", "son", "Sohn"), "liq2"], [L(f, "oğul", "son", "Sohn"), v.s, "?", "liq"]], { alt: L(f, v.n + " yıl önce; bugün toplam " + v.S, v.n + " years ago; sum today " + v.S, "vor " + v.n + " Jahren; heute Summe " + v.S) }),
      (v, f) => serit(f, [[L(f, "1. kardeş", "sibling 1", "Kind 1"), v.m - 2, "", "liq"], [L(f, "2. kardeş", "sibling 2", "Kind 2"), v.m, "", "liq3"], [L(f, "3. kardeş", "sibling 3", "Kind 3"), v.m + 2, "?", "liq2"]], { alt: L(f, "toplam " + v.S, "sum " + v.S, "Summe " + v.S) }),
    ],
    "mat-9-karsilasma": [
      (v, f) => yol(f, { dl: v.D + " km", v1: v.v1 + L(f, " km/sa", " km/h", " km/h"), v2: v.v2 + L(f, " km/sa", " km/h", " km/h"), alt: L(f, "karşılaşma: ? saat sonra", "meet after ? h", "Treffen nach ? h") }),
      (v, f) => yol(f, { dl: v.D + " km", v1: v.v1 + L(f, " km/sa", " km/h", " km/h"), v2: v.v2 + L(f, " km/sa", " km/h", " km/h"), bul: v.v1 / (v.v1 + v.v2), aci: true }),
      (v, f) => yol(f, { dl: v.D0 + " km", v1: v.v1 + L(f, " km/sa", " km/h", " km/h"), v2: v.v2 + L(f, " km/sa", " km/h", " km/h"), yetis: true, alt: L(f, "aynı yönde", "same direction", "gleiche Richtung") }),
      (v, f) => yol(f, { dl: v.D + " km", v1: v.v1 + L(f, " km/sa", " km/h", " km/h"), v2: v.v2 + L(f, " km/sa", " km/h", " km/h"), alt: L(f, "B'deki bisikletli " + v.h + " saat sonra çıkıyor", "the B rider starts " + v.h + " h later", "Start in B " + v.h + " h später") }),
      (v, f) => yol(f, { dl: v.D + " km", v1: v.v1 + L(f, " km/sa", " km/h", " km/h"), v2: v.v2 + L(f, " km/sa", " km/h", " km/h"), bul: v.v1 / (v.v1 + v.v2), alt: L(f, v.T + ". saatte aradaki uzaklık?", "gap after " + v.T + " h?", "Abstand nach " + v.T + " h?") }),
    ],
    "mat-9-us-hucre": [
      (v, f) => hucre(f, v.a, 2, [0, 1, 2, 3], { alt: L(f, v.n + ". saatte ?", "after " + v.n + " h ?", "nach " + v.n + " h ?") }),
      (v, f) => hucre(f, v.a, 2, [0, 1, 2], { alt: v.N + L(f, " hücre: kaçıncı saat?", " cells: which hour?", " Zellen: welche Stunde?") }),
      (v, f) => hucre(f, v.a, 3, [0, 1, 2], { alt: L(f, v.n + ". saatte ?", "after " + v.n + " h ?", "nach " + v.n + " h ?") }),
      (v, f) => hucre(f, 1, 2, [0, 1, 2, 3], { alt: L(f, "2^" + v.k + " kap, her kapta 2^" + v.n, "2^" + v.k + " dishes, 2^" + v.n + " each", "2^" + v.k + " Schalen, je 2^" + v.n) }),
      (v, f) => hucre(f, v.a, 2, [0, 1, 2], { azal: true, n: v.n, alt: L(f, "her saat yarıya iniyor", "halved every hour", "stündlich halbiert") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const SA = { tr: "saat", en: "h", de: "h" };

  // ---------- 1) Yaş problemleri ----------
  add({
    id: "mat-9-yas-cubuk", topic: "mat-problemler", level: 1,
    ...K({ c: { min: 4, max: 14 }, k: { min: 3, max: 5 }, a: "k * c", S: "a + c", x: "c", d1: "a", d2: "S / k", d3: "c + 1", d4: "c + k" }, [],
      T("Bir annenin yaşı kızının yaşının {k} katıdır ve ikisinin yaşları toplamı {S} olarak veriliyor. Şekildeki şerit modelini kullanarak kızın kaç yaşında olduğunu bulunuz.",
        "A mother is {k} times as old as her daughter, and their ages add up to {S}. Use the bar model to find the daughter's age.",
        "Eine Mutter ist {k}-mal so alt wie ihre Tochter, zusammen sind sie {S} Jahre alt. Bestimme mit dem Streifenmodell das Alter der Tochter."),
      S(["Kızın yaşı 1 parça ise annenin yaşı {k} parçadır.", "Toplam {=k+1} parça = {S} ⇒ 1 parça = {S} ÷ {=k+1}.", "Kız {x} yaşındadır."],
        ["If the daughter's age is 1 part, the mother's is {k} parts.", "{=k+1} parts in all = {S} ⇒ 1 part = {S} ÷ {=k+1}.", "The daughter is {x}."],
        ["Ist das Alter der Tochter 1 Teil, so ist das der Mutter {k} Teile.", "Zusammen {=k+1} Teile = {S} ⇒ 1 Teil = {S} ÷ {=k+1}.", "Die Tochter ist {x}."])),
    // Kurgular: oran ve toplam, kaç yıl sonra 2 kat, fark ve toplam, geçmişteki kat, ardışık çift yaşlar
    scenarios: [
      {},
      K({ c: { min: 3, max: 12 }, k: { min: 3, max: 5 }, x: "c * (k - 2)", d1: "c", d2: "k * c", d3: "c * (k - 2) + 2", d4: "(k - 1) * c" }, ["k * c <= 50"],
        T("Bir anne {=k*c}, kızı {c} yaşındadır. Kaç yıl sonra annenin yaşı kızının yaşının 2 katı olur?",
          "A mother is {=k*c} and her daughter is {c}. In how many years will the mother be twice as old as the daughter?",
          "Eine Mutter ist {=k*c}, ihre Tochter {c} Jahre alt. In wie vielen Jahren ist die Mutter doppelt so alt wie die Tochter?"),
        S(["n yıl sonra: anne {=k*c} + n, kız {c} + n.", "{=k*c} + n = 2 · ({c} + n) ⇒ {=k*c} + n = {=2*c} + 2n.", "n = {=k*c} − {=2*c} = {x}."],
          ["In n years: mother {=k*c} + n, daughter {c} + n.", "{=k*c} + n = 2 · ({c} + n) ⇒ {=k*c} + n = {=2*c} + 2n.", "n = {=k*c} − {=2*c} = {x}."],
          ["In n Jahren: Mutter {=k*c} + n, Tochter {c} + n.", "{=k*c} + n = 2 · ({c} + n) ⇒ {=k*c} + n = {=2*c} + 2n.", "n = {=k*c} − {=2*c} = {x}."]), { unit: { tr: "yıl", en: "years", de: "Jahre" } }),
      K({ y: { min: 3, max: 15 }, dd: { min: 2, max: 8 }, o: "y + dd", S: "o + y", x: "o", d1: "y", d2: "o + dd", d3: "S - dd", d4: "dd + y + 2" }, [],
        T("İki kardeşin yaşları arasındaki fark {dd}, yaşlarının toplamı ise {S} olarak veriliyor. Şekildeki şerit modeline göre büyük kardeş kaç yaşındadır?",
          "Two siblings differ in age by {dd} years and their ages add up to {S}. According to the bar model, how old is the older one?",
          "Zwei Geschwister sind {dd} Jahre auseinander, zusammen sind sie {S}. Wie alt ist laut Streifenmodell das ältere?"),
        S(["Büyüğün şeridi, küçüğün şeridinden {dd} uzundur.", "Farkı çıkarınca iki eşit şerit kalır: ({S} − {dd}) ÷ 2 = {y}.", "Büyük = {y} + {dd} = {x}."],
          ["The older bar is {dd} longer than the younger one.", "Take away the difference and two equal bars remain: ({S} − {dd}) ÷ 2 = {y}.", "Older = {y} + {dd} = {x}."],
          ["Der Streifen des älteren Kindes ist {dd} länger.", "Ohne den Unterschied bleiben zwei gleiche Streifen: ({S} − {dd}) ÷ 2 = {y}.", "Älteres = {y} + {dd} = {x}."])),
      K({ s: { min: 3, max: 10 }, k: { min: 3, max: 6 }, n: { min: 2, max: 8 }, S: "(k + 1) * s + 2 * n", x: "s + n", d1: "s", d2: "k * s + n", d3: "s + 2 * n", d4: "s + n + k" }, [],
        T("{n} yıl önce bir babanın yaşı oğlunun yaşının {k} katıydı. Bugün ikisinin yaşları toplamı {S} olduğuna göre oğul bugün kaç yaşındadır?",
          "{n} years ago a father was {k} times as old as his son. Today their ages add up to {S}. How old is the son today?",
          "Vor {n} Jahren war ein Vater {k}-mal so alt wie sein Sohn. Heute sind beide zusammen {S} Jahre alt. Wie alt ist der Sohn heute?"),
        S(["{n} yıl önce oğul s, baba {k}s yaşındaydı; o günkü toplam ({=k+1})s.", "Her biri {n} yaş büyüdü: ({=k+1})s + {=2*n} = {S} ⇒ s = {s}.", "Oğul bugün {s} + {n} = {x} yaşındadır."],
          ["{n} years ago the son was s and the father {k}s; their sum then was ({=k+1})s.", "Each has grown {n} years: ({=k+1})s + {=2*n} = {S} ⇒ s = {s}.", "The son is {s} + {n} = {x} today."],
          ["Vor {n} Jahren war der Sohn s und der Vater {k}s; die Summe damals ({=k+1})s.", "Beide sind {n} Jahre älter geworden: ({=k+1})s + {=2*n} = {S} ⇒ s = {s}.", "Der Sohn ist heute {s} + {n} = {x}."]), { level: 2 }),
      K({ j: { min: 3, max: 10 }, m: "2 * j", S: "3 * m", x: "m + 2", d1: "m", d2: "m - 2", d3: "m + 4", d4: "S - m" }, [],
        T("Üç kardeşin yaşları ardışık çift sayılardır ve bu yaşların toplamı {S} olarak veriliyor. En büyük kardeş kaç yaşındadır?",
          "Three siblings' ages are consecutive even numbers and add up to {S}. How old is the oldest?",
          "Das Alter von drei Geschwistern sind aufeinanderfolgende gerade Zahlen mit der Summe {S}. Wie alt ist das älteste?"),
        S(["Yaşlar m − 2, m ve m + 2 olsun; toplam 3m.", "3m = {S} ⇒ m = {m}.", "En büyük = {m} + 2 = {x}."],
          ["Let the ages be m − 2, m and m + 2; the sum is 3m.", "3m = {S} ⇒ m = {m}.", "Oldest = {m} + 2 = {x}."],
          ["Das Alter sei m − 2, m und m + 2; die Summe ist 3m.", "3m = {S} ⇒ m = {m}.", "Ältestes = {m} + 2 = {x}."])),
    ],
  });

  // ---------- 2) Karşılaşma problemleri ----------
  const KS = { v1: { min: 10, max: 30 }, v2: { min: 10, max: 30 }, t: { min: 1, max: 5 }, D: "(v1 + v2) * t" };
  add({
    id: "mat-9-karsilasma", topic: "mat-problemler", level: 1,
    ...K({ ...KS, x: "t", d1: "t + 1", d2: "2 * t + 1", d3: "t + 3", d4: "3 * t + 2" }, ["v1 != v2"],
      T("Aralarında {D} km bulunan A ve B kentlerinden iki bisikletli aynı anda birbirine doğru yola çıkıyor. A'dan çıkanın hızı saatte {v1} km, B'den çıkanınki saatte {v2} km'dir. Kaç saat sonra karşılaşırlar?",
        "Two cyclists set off at the same time towards each other from towns A and B, {D} km apart. The one from A rides at {v1} km/h, the one from B at {v2} km/h. After how many hours do they meet?",
        "Zwei Radfahrende starten gleichzeitig aus den {D} km entfernten Orten A und B aufeinander zu. Von A aus fährt man {v1} km/h, von B aus {v2} km/h. Nach wie vielen Stunden treffen sie sich?"),
      S(["Birbirlerine yaklaşırken her saat aradaki uzaklık {v1} + {v2} = {=v1+v2} km azalır.", "Süre = yol ÷ yaklaşma hızı = {D} ÷ {=v1+v2}.", "Süre = {x} saat."],
        ["Approaching each other, the gap shrinks by {v1} + {v2} = {=v1+v2} km every hour.", "Time = distance ÷ closing speed = {D} ÷ {=v1+v2}.", "Time = {x} h."],
        ["Beim Aufeinanderzufahren schrumpft der Abstand stündlich um {v1} + {v2} = {=v1+v2} km.", "Zeit = Strecke ÷ Annäherungsgeschwindigkeit = {D} ÷ {=v1+v2}.", "Zeit = {x} h."]), { unit: SA }),
    // Kurgular: karşılaşma süresi, karşılaşma noktasının A'ya uzaklığı, yetişme süresi, geç çıkma, karşılaştıktan sonraki uzaklık
    scenarios: [
      {},
      K({ ...KS, x: "v1 * t", d1: "v2 * t", d2: "D", d3: "v1 * (t + 1)", d4: "D - v1" }, ["v1 != v2"],
        T("A ve B kentleri arası {D} km'dir. A'dan saatte {v1} km, B'den saatte {v2} km hızla iki bisikletli aynı anda birbirine doğru çıkıyor ve C noktasında karşılaşıyor. C noktası A'ya kaç km uzaklıktadır?",
          "Towns A and B are {D} km apart. Cyclists leave A at {v1} km/h and B at {v2} km/h at the same time, riding towards each other, and meet at C. How far is C from A, in km?",
          "A und B sind {D} km voneinander entfernt. Gleichzeitig fahren Radfahrende von A mit {v1} km/h und von B mit {v2} km/h aufeinander zu und treffen sich in C. Wie weit ist C von A entfernt, in km?"),
        S(["Karşılaşma süresi: {D} ÷ ({v1} + {v2}) = {t} saat.", "A'dan çıkan bu sürede {v1} · {t} km gider.", "|AC| = {x} km."],
          ["Meeting time: {D} ÷ ({v1} + {v2}) = {t} h.", "The rider from A covers {v1} · {t} km in that time.", "|AC| = {x} km."],
          ["Treffzeit: {D} ÷ ({v1} + {v2}) = {t} h.", "Von A aus legt man in dieser Zeit {v1} · {t} km zurück.", "|AC| = {x} km."]), { unit: "km" }),
      K({ v1: { min: 15, max: 35 }, v2: { min: 8, max: 25 }, t: { min: 1, max: 6 }, D0: "(v1 - v2) * t", x: "t", d1: "t + 1", d2: "2 * t + 1", d3: "t + 3", d4: "3 * t + 2" }, ["v1 > v2"],
        T("A'daki bisikletli saatte {v1} km, ondan {D0} km ileride B'de bulunan bisikletli ise saatte {v2} km hızla aynı anda aynı yönde yola çıkıyor. Arkadaki öndekine kaç saat sonra yetişir?",
          "A cyclist at A rides at {v1} km/h; another, {D0} km ahead at B, rides at {v2} km/h. They set off at the same time in the same direction. After how many hours does the one behind catch up?",
          "Eine Radfahrerin in A fährt {v1} km/h, eine andere {D0} km weiter vorn in B fährt {v2} km/h. Beide starten gleichzeitig in dieselbe Richtung. Nach wie vielen Stunden holt die hintere die vordere ein?"),
        S(["Aynı yönde giderken aradaki uzaklık her saat {v1} − {v2} = {=v1-v2} km kapanır.", "Süre = {D0} ÷ {=v1-v2}.", "Süre = {x} saat."],
          ["Going the same way, the gap closes by {v1} − {v2} = {=v1-v2} km every hour.", "Time = {D0} ÷ {=v1-v2}.", "Time = {x} h."],
          ["In gleicher Richtung schließt sich der Abstand stündlich um {v1} − {v2} = {=v1-v2} km.", "Zeit = {D0} ÷ {=v1-v2}.", "Zeit = {x} h."]), { unit: SA }),
      K({ v1: { min: 10, max: 30 }, v2: { min: 10, max: 30 }, t: { min: 2, max: 6 }, h: { min: 1, max: 3 }, D: "v1 * t + v2 * (t - h)", x: "t", d1: "t - h", d2: "t + h", d3: "t + 1", d4: "2 * t" }, ["h < t", "v1 != v2"],
        T("Aralarında {D} km olan A ve B kentlerinden A'daki bisikletli saatte {v1} km hızla yola çıkıyor. B'deki bisikletli {h} saat sonra saatte {v2} km hızla A'ya doğru çıkıyor. A'dan çıkan bisikletli, yola çıktıktan kaç saat sonra diğeriyle karşılaşır?",
          "Towns A and B are {D} km apart. A cyclist leaves A at {v1} km/h. {h} h later a cyclist leaves B towards A at {v2} km/h. How many hours after leaving does the cyclist from A meet the other one?",
          "A und B sind {D} km voneinander entfernt. Eine Radfahrerin startet in A mit {v1} km/h. {h} h später startet jemand in B mit {v2} km/h Richtung A. Wie viele Stunden nach ihrem Start trifft die Radfahrerin aus A die andere Person?"),
        S(["A'dan çıkan t saat, B'den çıkan t − {h} saat yol alır.", "{v1}t + {v2}(t − {h}) = {D} ⇒ {=v1+v2}t = {=D+v2*h}.", "t = {x} saat."],
          ["The rider from A rides t hours, the one from B t − {h} hours.", "{v1}t + {v2}(t − {h}) = {D} ⇒ {=v1+v2}t = {=D+v2*h}.", "t = {x} h."],
          ["Von A aus fährt man t Stunden, von B aus t − {h} Stunden.", "{v1}t + {v2}(t − {h}) = {D} ⇒ {=v1+v2}t = {=D+v2*h}.", "t = {x} h."]), { unit: SA, level: 2 }),
      K({ ...KS, gT: { min: 1, max: 3 }, T: "t + gT", x: "(v1 + v2) * gT", d1: "(v1 + v2) * T", d2: "D", d3: "abs(v1 - v2) * T", d4: "(v1 + v2) * gT + v1" }, ["v1 != v2"],
        T("A ve B arası {D} km'dir. İki bisikletli A'dan saatte {v1} km, B'den saatte {v2} km hızla aynı anda birbirine doğru çıkıyor ve karşılaştıktan sonra aynı hızlarla yollarına devam ediyor. Yola çıktıktan {T} saat sonra aralarındaki uzaklık kaç km olur?",
          "A and B are {D} km apart. Cyclists leave A at {v1} km/h and B at {v2} km/h at the same time towards each other, and after meeting they ride on at the same speeds. How far apart are they {T} h after starting, in km?",
          "A und B sind {D} km voneinander entfernt. Radfahrende starten gleichzeitig in A mit {v1} km/h und in B mit {v2} km/h aufeinander zu und fahren nach dem Treffen mit gleicher Geschwindigkeit weiter. Wie weit sind sie {T} h nach dem Start voneinander entfernt, in km?"),
        S(["Karşılaşma: {D} ÷ {=v1+v2} = {t}. saatte.", "Sonraki {gT} saatte aralarındaki uzaklık her saat {=v1+v2} km artar.", "Uzaklık = {=v1+v2} · {gT} = {x} km."],
          ["They meet after {D} ÷ {=v1+v2} = {t} h.", "In the next {gT} h the gap grows by {=v1+v2} km every hour.", "Gap = {=v1+v2} · {gT} = {x} km."],
          ["Treffen nach {D} ÷ {=v1+v2} = {t} h.", "In den nächsten {gT} h wächst der Abstand stündlich um {=v1+v2} km.", "Abstand = {=v1+v2} · {gT} = {x} km."]), { unit: "km", level: 2 }),
    ],
  });

  // ---------- 3) Hücre bölünmesi ----------
  add({
    id: "mat-9-us-hucre", topic: "mat-sayilar", level: 1,
    ...K({ a: { min: 1, max: 5 }, n: { min: 4, max: 9 }, x: "a * pow(2, n)", d1: "a * 2 * n", d2: "pow(2, n)", d3: "a * pow(2, n - 1)", d4: "a * pow(2, n + 1)" }, ["a != 1"],
      T("Bir besi ortamına {a} hücre konuyor. Şekildeki gibi her hücre her saatin sonunda ikiye bölünüyor. {n}. saatin sonunda ortamda kaç hücre olur?",
        "{a} cells are placed in a dish. As shown, every cell splits in two at the end of each hour. How many cells are there at the end of hour {n}?",
        "In eine Schale werden {a} Zellen gegeben. Wie abgebildet teilt sich jede Zelle am Ende jeder Stunde in zwei. Wie viele Zellen sind es am Ende von Stunde {n}?"),
      S(["Her saat hücre sayısı 2 ile çarpılır.", "{n} saat sonra: {a} · 2^{n}.", "{a} · {=pow(2,n)} = {x} hücre."],
        ["Every hour the number of cells is multiplied by 2.", "After {n} hours: {a} · 2^{n}.", "{a} · {=pow(2,n)} = {x} cells."],
        ["Jede Stunde verdoppelt sich die Zellzahl.", "Nach {n} Stunden: {a} · 2^{n}.", "{a} · {=pow(2,n)} = {x} Zellen."])),
    // Kurgular: n saat sonra, kaçıncı saatte N hücre, üçe bölünme, üslerle toplam, yarıya inme
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, n: { min: 4, max: 10 }, N: "a * pow(2, n)", x: "n", d1: "n + 1", d2: "n - 1", d3: "N / (2 * a)", d4: "2 * n" }, [],
        T("Bir besi ortamına konan {a} hücrenin her biri, şekildeki gibi her saatin sonunda ikiye bölünüyor. Ortamdaki hücre sayısı kaçıncı saatin sonunda {N} olur?",
          "{a} cells are placed in a dish, and each splits in two at the end of every hour, as shown. At the end of which hour are there {N} cells?",
          "{a} Zellen kommen in eine Schale, jede teilt sich wie abgebildet am Ende jeder Stunde in zwei. Am Ende welcher Stunde sind es {N} Zellen?"),
        S(["n saat sonra hücre sayısı {a} · 2^n.", "{a} · 2^n = {N} ⇒ 2^n = {=N/a}.", "2^{x} = {=N/a} ⇒ n = {x}."],
          ["After n hours there are {a} · 2^n cells.", "{a} · 2^n = {N} ⇒ 2^n = {=N/a}.", "2^{x} = {=N/a} ⇒ n = {x}."],
          ["Nach n Stunden sind es {a} · 2^n Zellen.", "{a} · 2^n = {N} ⇒ 2^n = {=N/a}.", "2^{x} = {=N/a} ⇒ n = {x}."])),
      K({ a: { min: 1, max: 4 }, n: { min: 3, max: 6 }, x: "a * pow(3, n)", d1: "a * 3 * n", d2: "pow(3, n)", d3: "a * pow(2, n)", d4: "a * pow(3, n + 1)" }, ["a != 1"],
        T("Bir türde her hücre her saatin sonunda üçe bölünür (şekil). Başlangıçta {a} hücre varsa {n}. saatin sonunda kaç hücre olur?",
          "In one species every cell splits into three at the end of each hour (figure). Starting with {a} cells, how many are there at the end of hour {n}?",
          "Bei einer Art teilt sich jede Zelle am Ende jeder Stunde in drei (Abbildung). Wie viele Zellen sind es mit {a} Startzellen am Ende von Stunde {n}?"),
        S(["Her saat hücre sayısı 3 ile çarpılır.", "{n} saat sonra: {a} · 3^{n} = {a} · {=pow(3,n)}.", "Toplam {x} hücre."],
          ["Every hour the number of cells is multiplied by 3.", "After {n} hours: {a} · 3^{n} = {a} · {=pow(3,n)}.", "{x} cells in all."],
          ["Jede Stunde verdreifacht sich die Zellzahl.", "Nach {n} Stunden: {a} · 3^{n} = {a} · {=pow(3,n)}.", "Insgesamt {x} Zellen."])),
      K({ k: { min: 2, max: 5 }, n: { min: 3, max: 9 }, x: "n + k", d1: "n * k", d2: "n + k + 1", d3: "n", d4: "k" }, [],
        T("Bir laboratuvarda 2^{k} besi kabı vardır ve her kapta 2^{n} hücre bulunmaktadır. Toplam hücre sayısı 2'nin kaçıncı kuvvetidir?",
          "A lab has 2^{k} dishes, each holding 2^{n} cells. The total number of cells is 2 to which power?",
          "Ein Labor hat 2^{k} Schalen mit je 2^{n} Zellen. Die Gesamtzahl der Zellen ist 2 hoch wie viel?"),
        S(["Toplam = kap sayısı · bir kaptaki hücre = 2^{k} · 2^{n}.", "Tabanları aynı üslü sayılar çarpılırken üsler toplanır.", "2^{k} · 2^{n} = 2^{x}."],
          ["Total = dishes · cells per dish = 2^{k} · 2^{n}.", "When multiplying powers with the same base, add the exponents.", "2^{k} · 2^{n} = 2^{x}."],
          ["Gesamt = Schalen · Zellen je Schale = 2^{k} · 2^{n}.", "Beim Multiplizieren von Potenzen mit gleicher Basis addiert man die Exponenten.", "2^{k} · 2^{n} = 2^{x}."])),
      K({ a: { min: 1, max: 5 }, n: { min: 5, max: 10 }, h: { min: 2, max: 4 }, N: "a * pow(2, n)", x: "a * pow(2, n - h)", d1: "a * pow(2, n - h + 1)", d2: "a * pow(2, h)", d3: "N - h", d4: "pow(2, n - h)" }, ["a != 1", "h < n"],
        T("Bir ilaç verildikten sonra ortamdaki {N} bakterinin sayısı her saat yarıya iniyor (şekil). {h} saat sonra ortamda kaç bakteri kalır?",
          "After a medicine is given, the {N} bacteria in a dish halve every hour (figure). How many bacteria are left after {h} hours?",
          "Nach Gabe eines Medikaments halbiert sich die Zahl der {N} Bakterien stündlich (Abbildung). Wie viele Bakterien bleiben nach {h} Stunden?"),
        S(["Her saat sayı 2'ye bölünür.", "{h} saat sonra: {N} ÷ 2^{h} = {N} ÷ {=pow(2,h)}.", "Kalan {x} bakteri."],
          ["Every hour the number is divided by 2.", "After {h} hours: {N} ÷ 2^{h} = {N} ÷ {=pow(2,h)}.", "{x} bacteria are left."],
          ["Jede Stunde wird die Zahl durch 2 geteilt.", "Nach {h} Stunden: {N} ÷ 2^{h} = {N} ÷ {=pow(2,h)}.", "Es bleiben {x} Bakterien."]), { level: 2 }),
    ],
  });
})();
