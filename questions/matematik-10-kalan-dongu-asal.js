// MATEMATİK · 10. sınıf: bölme ve kalanla döngüler, asal çarpan yargıları, açık uçlu asal çarpan ve bölen (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kalan-dongu-asal.js döngüleri adım adım yürütür,
// bölenleri tek tek sayar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`${exprs[i]} != ${exprs[j]}`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const kutu = (f, s, x, y, w, h, t, cls, size) => s.add(f.rect(x, y, w, h, cls || "ln"), f.rect(x, y, w, h, "ln"), f.text(x + w / 2, y + h / 2, t, { size: size || 12, cls: "b" }));

  // ---------- 1) Kalan ve döngü ----------
  QB.add({
    subject: "matematik", grade: 10, id: "mat-10-kalan-dongu", topic: "mat-sayilar", level: 2,
    ...K({ h: { min: 1, max: 12 }, n: { min: 30, max: 300 }, r: "n % 12", x: "(h - r + 11) % 12 + 1", d1: "(h + r - 1) % 12 + 1", d2: "r", d3: "12 - r", d4: "(h - r + 12) % 12 + 1" }, ["r != 0", "h != x"],
      T("Şekildeki 12 saatlik kadranlı duvar saati şu anda {h} sayısını göstermektedir. Akrep bundan {n} saat önce hangi sayıyı gösteriyordu?",
        "The 12-hour wall clock in the figure now points to {h}. Which number did the hour hand point to {n} hours ago?",
        "Die 12-Stunden-Wanduhr in der Abbildung zeigt jetzt auf die {h}. Auf welche Zahl zeigte der Stundenzeiger vor {n} Stunden?"),
      L3(["Akrep her 12 saatte aynı yere döner: {n} = 12 · {=floor(n/12)} + {r}.", "Geriye doğru yalnız {r} saat saymak yeter.", "{h} sayısından {r} geriye gidilirse {x} bulunur."],
        ["The hour hand returns every 12 hours: {n} = 12 · {=floor(n/12)} + {r}.", "Only {r} hours need to be counted backwards.", "Going {r} back from {h} gives {x}."],
        ["Der Zeiger kehrt alle 12 Stunden zurück: {n} = 12 · {=floor(n/12)} + {r}.", "Man muss nur {r} Stunden rückwärts zählen.", "Von {h} aus {r} zurück ergibt {x}."]),
      { figure: (v, f) => {
          const s = f.svg(320, 190), cx = 160, cy = 95, R = 82;
          s.add(f.circle(cx, cy, R, "liq"), f.circle(cx, cy, R, "ln"));
          for (let k = 1; k <= 12; k++) { const a = (k * Math.PI) / 6; s.add(f.text(cx + 66 * Math.sin(a), cy - 66 * Math.cos(a), String(k), { size: 13, cls: "b" })); }
          const a = (v.h * Math.PI) / 6;
          s.add(f.arrow(cx, cy, cx + 44 * Math.sin(a), cy - 44 * Math.cos(a), "ln thick", 10), f.circle(cx, cy, 4, "dot"));
          return s;
        } }),
    scenarios: [
      {},
      K({ g: { min: 1, max: 7 }, k: { min: 9, max: 20 }, n: { min: 8, max: 30 }, gun: "(n - 1) * k", x: "(g - 1 + gun) % 7 + 1", d1: "(g - 1 + n * k) % 7 + 1", d2: "(g - 1 + gun + 6) % 7 + 1", d3: "gun % 7 + 1", d4: "(g - 1 + n - 1) % 7 + 1" }, ["k % 7 != 0", "x != g"],
        T("Bir kütüphanede kitap kulübü her {k} günde bir toplanmaktadır. İlk toplantı haftanın {g}. gününde yapılmıştır (pazartesi = 1, …, pazar = 7). {n}. toplantı haftanın kaçıncı gününe denk gelir?",
          "A library book club meets every {k} days. The first meeting was on day {g} of the week (Monday = 1, …, Sunday = 7). On which day of the week (number) does meeting {n} fall?",
          "Ein Lesekreis trifft sich alle {k} Tage. Das erste Treffen war am {g}. Wochentag (Montag = 1, …, Sonntag = 7). Auf den wievielten Wochentag fällt das {n}. Treffen?"),
        L3(["İlk toplantıdan {n}. toplantıya {=n-1} aralık vardır: {=n-1} · {k} = {gun} gün geçer.", "{gun} = 7 · {=floor(gun/7)} + {=gun%7}.", "{g}. günden {=gun%7} gün sonrası haftanın {x}. günüdür."],
          ["From the first to meeting {n} there are {=n-1} intervals: {=n-1} · {k} = {gun} days.", "{gun} = 7 · {=floor(gun/7)} + {=gun%7}.", "{=gun%7} days after day {g} is day {x} of the week."],
          ["Vom ersten bis zum {n}. Treffen liegen {=n-1} Abstände: {=n-1} · {k} = {gun} Tage.", "{gun} = 7 · {=floor(gun/7)} + {=gun%7}.", "{=gun%7} Tage nach dem {g}. Wochentag ist der {x}. Wochentag."]),
        { figure: (v, f) => {
            const s = f.svg(320, 130), ad = [L(f, "Pzt", "Mon", "Mo"), L(f, "Sal", "Tue", "Di"), L(f, "Çar", "Wed", "Mi"), L(f, "Per", "Thu", "Do"), L(f, "Cum", "Fri", "Fr"), L(f, "Cmt", "Sat", "Sa"), L(f, "Paz", "Sun", "So")];
            ad.forEach((t, i) => { kutu(f, s, 13 + i * 42, 30, 42, 26, t, "liq3", 11); kutu(f, s, 13 + i * 42, 56, 42, 30, String(i + 1), i + 1 === v.g ? "liq2" : "ln"); });
            s.add(f.arrow(34 + (v.g - 1) * 42, 112, 34 + (v.g - 1) * 42, 89, "ln"), yaz(f, Math.min(262, Math.max(58, 34 + (v.g - 1) * 42)), 121, L(f, "ilk toplantı", "first meeting", "erstes Treffen"), { size: 11 }));
            return s;
          } }),
      K({ p: { min: 3, max: 5 }, q: { min: 2, max: 4 }, r: { min: 2, max: 5 }, n: { min: 40, max: 200 }, P: "p + q + r", t: "floor(n / P)", k: "n % P", ek: "max(0, min(k - p, q))", x: "t * q + ek", d1: "t * q", d2: "t * q + q", d3: "floor(n * q / P) + 2", d4: "t * r + max(0, k - p - q)" }, ["ek > 0", "ek < q", "q != r"],
        T("Bir kolyede boncuklar baştan itibaren {p} kırmızı, {q} mavi, {r} sarı biçiminde dizilmekte ve bu sıra tekrar etmektedir. İlk {n} boncuğun kaç tanesi mavidir?",
          "In a necklace the beads follow the pattern {p} red, {q} blue, {r} yellow from the start, repeating. How many of the first {n} beads are blue?",
          "In einer Kette folgen die Perlen von Anfang an dem Muster {p} rote, {q} blaue, {r} gelbe, das sich wiederholt. Wie viele der ersten {n} Perlen sind blau?"),
        L3(["Bir tekrarda {p} + {q} + {r} = {P} boncuk vardır: {n} = {P} · {t} + {k}.", "Tam tekrarlardan {t} · {q} = {=t*q} mavi gelir.", "Kalan {k} boncukta {p} kırmızıdan sonra {ek} mavi vardır: {=t*q} + {ek} = {x}."],
          ["One repeat has {p} + {q} + {r} = {P} beads: {n} = {P} · {t} + {k}.", "The full repeats give {t} · {q} = {=t*q} blue beads.", "Among the remaining {k} beads, {ek} blue follow the {p} red: {=t*q} + {ek} = {x}."],
          ["Ein Muster hat {p} + {q} + {r} = {P} Perlen: {n} = {P} · {t} + {k}.", "Die vollen Muster liefern {t} · {q} = {=t*q} blaue Perlen.", "Unter den restlichen {k} Perlen folgen nach {p} roten noch {ek} blaue: {=t*q} + {ek} = {x}."]),
        { figure: (v, f) => {
            const P = v.p + v.q + v.r, list = [], s = f.svg(320, 120), n = Math.min(P + 3, 14);
            for (let i = 0; i < n; i++) { const j = i % P; list.push(j < v.p ? ["liq2", L(f, "K", "R", "R")] : j < v.p + v.q ? ["liq", L(f, "M", "B", "B")] : ["liq3", L(f, "S", "Y", "G")]); }
            const w = 280 / n, rr = Math.min(10, w / 2 - 1), x0 = 160 - (n * w) / 2;
            s.add(f.line(8, 62, 312, 62, "thin"));
            list.forEach(([c, t], i) => { const x = x0 + w * (i + 0.5); s.add(f.circle(x, 44, rr, c), f.circle(x, 44, rr, "ln"), f.text(x, 44, t, { size: 11, cls: "b" })); });
            s.add(f.text(160, 82, L(f, "K: kırmızı, M: mavi, S: sarı", "R: red, B: blue, Y: yellow", "R: rot, B: blau, G: gelb"), { size: 11 }), yaz(f, 160, 104, L(f, "desen tekrar ediyor …", "the pattern repeats …", "das Muster wiederholt sich …"), { size: 11 }));
            return s;
          } }),
      K({ p: { values: [7, 8, 9, 10, 11] }, a: { min: 2, max: 5 }, t: { min: 15, max: 90 }, adim: "a * t", x: "adim % p + 1", d1: "adim % p", d2: "t % p + 1", d3: "(a * (t - 1)) % p + 1", d4: "(a * (t + 1)) % p + 1" }, ["adim % p != 0", "gcd(a, p) == 1"],
        T("{p} oyuncu bir çember üzerinde 1'den {p} sayısına kadar sırayla numaralanmıştır. Top önce 1 numaralı oyuncudadır ve her atışta, numaraların arttığı yönde {a} oyuncu ileriye atılır. {t}. atıştan sonra top kaç numaralı oyuncudadır?",
          "{p} players stand in a circle numbered 1 to {p}. Player 1 starts with the ball, and at every throw it goes {a} players forward in increasing order. Which player has the ball after throw {t}?",
          "{p} Spieler stehen im Kreis, nummeriert von 1 bis {p}. Spieler 1 hat zuerst den Ball, und bei jedem Wurf geht er {a} Spieler weiter in aufsteigender Richtung. Welcher Spieler hat den Ball nach dem {t}. Wurf?"),
        L3(["{t} atışta toplam {t} · {a} = {adim} oyuncu ileri gidilir.", "{adim} = {p} · {=floor(adim/p)} + {=adim%p}.", "1 numaradan {=adim%p} ileri: {x} numara."],
          ["In {t} throws the ball moves {t} · {a} = {adim} players.", "{adim} = {p} · {=floor(adim/p)} + {=adim%p}.", "{=adim%p} players after number 1 is number {x}."],
          ["In {t} Würfen rückt der Ball {t} · {a} = {adim} Spieler weiter.", "{adim} = {p} · {=floor(adim/p)} + {=adim%p}.", "{=adim%p} Plätze nach Nummer 1 ist Nummer {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 200), cx = 160, cy = 100, R = 78;
            const P = [];
            for (let i = 0; i < v.p; i++) { const q = (2 * Math.PI * i) / v.p; P.push([cx + R * Math.sin(q), cy - R * Math.cos(q)]); }
            P.forEach(([x, y], i) => s.add(f.circle(x, y, 13, i === 0 ? "liq2" : "liq"), f.circle(x, y, 13, "ln"), f.text(x, y, String(i + 1), { size: 12, cls: "b" })));
            const A = P[0], B = P[v.a], dx = B[0] - A[0], dy = B[1] - A[1], m = Math.hypot(dx, dy);
            s.add(f.arrow(A[0] + (dx / m) * 16, A[1] + (dy / m) * 16, B[0] - (dx / m) * 16, B[1] - (dy / m) * 16, "ln"), yaz(f, cx, cy + 24, L(f, "ilk atış", "first throw", "erster Wurf"), { size: 11 }));
            return s;
          } }),
      K({ a: { min: 1, max: 9 }, b: { min: 0, max: 9 }, c: { min: 0, max: 9 }, d: { min: 0, max: 9 }, e: { min: 0, max: 9 }, n: { min: 33, max: 120 }, S: "a + b + c + d + e", t: "floor(n / 5)", k: "n % 5", ek: "if(k >= 1, a, 0) + if(k >= 2, b, 0) + if(k >= 3, c, 0) + if(k >= 4, d, 0)", x: "t * S + ek", d1: "t * S", d2: "t * S + S", d3: "n * S", d4: "t * S + k" }, ["k >= 2", "a != b", "b != c", "c != d", "d != e"],
        T("Bir ondalık sayının virgülden sonraki basamakları {a}, {b}, {c}, {d}, {e} rakamlarının bu sırayla sürekli tekrarlanmasıyla oluşuyor. Virgülden sonraki ilk {n} rakamın toplamı kaçtır?",
          "After the decimal point a number consists of the digits {a}, {b}, {c}, {d}, {e} repeated forever in this order. What is the sum of the first {n} digits after the point?",
          "Die Nachkommastellen einer Zahl entstehen, indem die Ziffern {a}, {b}, {c}, {d}, {e} in dieser Reihenfolge immer wieder geschrieben werden. Wie groß ist die Summe der ersten {n} Nachkommaziffern?"),
        L3(["Tekrar eden blokta 5 rakam vardır: {n} = 5 · {t} + {k}.", "Bir blokun toplamı {S}; {t} blok {=t*S} eder.", "Kalan {k} rakamın toplamı {ek}: {=t*S} + {ek} = {x}."],
          ["The repeating block has 5 digits: {n} = 5 · {t} + {k}.", "One block sums to {S}, so {t} blocks give {=t*S}.", "The remaining {k} digits sum to {ek}: {=t*S} + {ek} = {x}."],
          ["Der Block hat 5 Ziffern: {n} = 5 · {t} + {k}.", "Ein Block hat die Summe {S}, {t} Blöcke ergeben {=t*S}.", "Die restlichen {k} Ziffern haben die Summe {ek}: {=t*S} + {ek} = {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 110), list = [v.a, v.b, v.c, v.d, v.e, v.a, v.b, v.c, v.d, v.e];
            s.add(f.text(18, 40, L(f, "0,", "0.", "0,"), { size: 17, cls: "b" }));
            list.forEach((d, i) => kutu(f, s, 30 + i * 26, 26, 26, 28, String(d), i < 5 ? "liq2" : "liq", 14));
            s.add(f.text(303, 40, "…", { size: 17 }), f.line(30, 66, 160, 66, "ln"), f.line(30, 60, 30, 72, "ln"), f.line(160, 60, 160, 72, "ln"), yaz(f, 95, 86, L(f, "tekrar eden blok", "repeating block", "Wiederholblock"), { size: 11 }));
            return s;
          } }),
    ],
  });

  // ---------- 2) Asal çarpan yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const sup = (k) => (k > 1 ? "⁰¹²³⁴⁵⁶⁷⁸⁹"[k] : "");
  const carpim = (list) => list.filter(([, k]) => k > 0).map(([p, k]) => p + sup(k)).join(" · ");
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  // çarpan ağacı: n = p1 · (n/p1) · …, her dal bir asal ayırır
  const agac = (f, s, x, y, fs, ad) => {
    let m = fs.reduce((a, b) => a * b, 1), cx = x;
    s.add(yaz(f, cx, y, f.n(m), { size: 14 }));
    for (let i = 0; i < fs.length - 1; i++) {
      const p = fs[i];
      m /= p;
      const px = cx - 28, nx = cx + 24, ny = y + 36;
      s.add(f.line(cx - 6, y + 9, px, ny - 10, "ln"), f.line(cx + 6, y + 9, nx, ny - 10, "ln"), f.circle(px, ny, 9.5, "liq2"), f.circle(px, ny, 9.5, "ln"), f.text(px, ny, String(p), { size: 11, cls: "b" }));
      cx = nx; y = ny;
      if (i === fs.length - 2) s.add(f.circle(cx, y, 9.5, "liq2"), f.circle(cx, y, 9.5, "ln"), f.text(cx, y, String(m), { size: 11, cls: "b" }));
      else s.add(yaz(f, cx, y, f.n(m), { size: 12 }));
    }
    s.add(yaz(f, x, 14, ad, { size: 13 }));
  };
  const YARGI = [
    {
      vars: { a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, b1: { min: 1, max: 2 }, b2: { min: 1, max: 2 }, c: { min: 0, max: 1 }, d: { min: 0, max: 1 }, ...FL,
        A: "2^a1 * 3^b1 * 5^c", B: "2^a2 * 3^b2 * 7^d", g: "2^min(a1, a2) * 3^min(b1, b2)", E: "A * B / g",
        Q: "if(s1 == 1, g, 2^max(a1, a2) * 3^max(b1, b2))", R: "if(s2 == 1, E, A * B)", S: "if(s3 == 1, (a2 + 1) * (b2 + 1) * (d + 1), a2 + b2 + d)" },
      where: ["A <= 120", "B <= 200", "c + d >= 1", "A != B", "s1 == 1 || Q != g", "s2 == 1 || R != E", "s3 == 1 || S != (a2 + 1) * (b2 + 1) * (d + 1)", "a1 + b1 + c >= 3", "a2 + b2 + d >= 3"],
      text: T("Şekildeki çarpan ağaçlarıyla A ve B sayıları asal çarpanlarına ayrılmıştır. Aşağıdaki yargıları inceleyiniz.",
        "The factor trees in the figure split the numbers A and B into prime factors. Examine the statements below.",
        "Die Faktorbäume in der Abbildung zerlegen die Zahlen A und B in Primfaktoren. Prüfe die folgenden Aussagen."),
      statements: Y3(T("EBOB(A, B) = {Q}", "GCD(A, B) = {Q}", "ggT(A, B) = {Q}"), "s1 == 1", T("EKOK(A, B) = {R}", "LCM(A, B) = {R}", "kgV(A, B) = {R}"), "s2 == 1", T("B sayısının {S} tane pozitif tam sayı böleni vardır.", "B has {S} positive divisors.", "B hat {S} positive Teiler."), "s3 == 1"),
      steps: L3(["A = {A} = 2<sup>{a1}</sup> · 3<sup>{b1}</sup> {if:c > 0| · 5<sup>{c}</sup>|}, B = {B} = 2<sup>{a2}</sup> · 3<sup>{b2}</sup>{if:d > 0| · 7<sup>{d}</sup>|}.", "EBOB ortak asalların küçük üsleriyle {g}, EKOK büyük üslerle {E} olur.", "B sayısının bölen sayısı ({a2}+1)({b2}+1)({d}+1) = {=(a2+1)*(b2+1)*(d+1)}."],
        ["A = {A} = 2<sup>{a1}</sup> · 3<sup>{b1}</sup> {if:c > 0| · 5<sup>{c}</sup>|}, B = {B} = 2<sup>{a2}</sup> · 3<sup>{b2}</sup>{if:d > 0| · 7<sup>{d}</sup>|}.", "The GCD uses the smaller exponents of the common primes: {g}; the LCM uses the larger ones: {E}.", "B has ({a2}+1)({b2}+1)({d}+1) = {=(a2+1)*(b2+1)*(d+1)} divisors."],
        ["A = {A} = 2<sup>{a1}</sup> · 3<sup>{b1}</sup> {if:c > 0| · 5<sup>{c}</sup>|}, B = {B} = 2<sup>{a2}</sup> · 3<sup>{b2}</sup>{if:d > 0| · 7<sup>{d}</sup>|}.", "Der ggT nimmt die kleineren Exponenten der gemeinsamen Primzahlen: {g}; das kgV die größeren: {E}.", "B hat ({a2}+1)({b2}+1)({d}+1) = {=(a2+1)*(b2+1)*(d+1)} Teiler."]),
      figure: (v, f) => {
        const s = f.svg(320, 236), ac = (n2, n3, p, k) => [...Array(n2).fill(2), ...Array(n3).fill(3), ...(k ? [p] : [])];
        const x = ac(v.a1, v.b1, 5, v.c), y = ac(v.a2, v.b2, 7, v.d);
        agac(f, s, 66, 40, x, "A"); agac(f, s, 210, 40, y, "B");
        return s;
      },
    },
    {
      vars: { g2: { min: 1, max: 2 }, g3: { min: 0, max: 2 }, p: { values: [5, 7, 11] }, q: { values: [3, 5, 7] }, ...FL, G: "2^g2 * 3^g3", A: "G * p", B: "G * q",
        Q: "if(s1 == 1, G, G * p)", E: "G * p * q", R: "if(s2 == 1, E, A * B)" },
      where: ["p != q", "s3 == 1 || A != B", "s2 == 1 || R != E", "A != B", "(2 * A > 3 * B) == (s3 == 1)", "g3 >= 1 || q != 3"],
      text: T("Venn şemasında A ve B sayılarının asal çarpanları gösterilmiştir; kesişim bölgesinde ortak asal çarpanlar, bir sayıya ait bölümde yalnız o sayının çarpanı yazılıdır. Aşağıdaki yargıları inceleyiniz.",
        "The Venn diagram shows the prime factors of the numbers A and B: common factors are in the overlap and a factor of only one number is in its own part. Examine the statements below.",
        "Das Venn-Diagramm zeigt die Primfaktoren der Zahlen A und B: gemeinsame Faktoren stehen im Schnitt, Faktoren nur einer Zahl in ihrem eigenen Teil. Prüfe die folgenden Aussagen."),
      statements: Y3(T("EBOB(A, B) = {Q}", "GCD(A, B) = {Q}", "ggT(A, B) = {Q}"), "s1 == 1", T("EKOK(A, B) = {R}", "LCM(A, B) = {R}", "kgV(A, B) = {R}"), "s2 == 1", T("A sayısı, B sayısının 1,5 katından büyüktür.", "A is greater than 1.5 times B.", "A ist größer als das 1,5-Fache von B."), "s3 == 1"),
      steps: L3(["Kesişimdekilerin çarpımı EBOB: {G}.", "Tüm bölgelerdeki çarpanların çarpımı EKOK: {E}.", "A = {A}, B = {B}; 1,5 · B = {=3*B/2} olduğundan A {if:s3 == 1|büyüktür|büyük değildir}."],
        ["The product of the overlap is the GCD: {G}.", "The product of all factors is the LCM: {E}.", "A = {A}, B = {B}; 1.5 · B = {=3*B/2}, so A is {if:s3 == 1|greater|not greater}."],
        ["Das Produkt im Schnitt ist der ggT: {G}.", "Das Produkt aller Faktoren ist das kgV: {E}.", "A = {A}, B = {B}; 1,5 · B = {=3*B/2}, also ist A {if:s3 == 1|größer|nicht größer}."]),
      figure: (v, f) => {
        const s = f.svg(320, 190), ortak = [...Array(v.g2).fill(2), ...Array(v.g3).fill(3)];
        s.add(f.circle(125, 100, 74, "liq"), f.circle(195, 100, 74, "liq2"), f.circle(125, 100, 74, "ln"), f.circle(195, 100, 74, "ln"), yaz(f, 66, 20, "A", { size: 14 }), yaz(f, 254, 20, "B", { size: 14 }));
        ortak.forEach((t, i) => s.add(yaz(f, 160, 100 + (i - (ortak.length - 1) / 2) * 22, String(t), { size: 15 })));
        s.add(yaz(f, 86, 100, String(v.p), { size: 15 }), yaz(f, 234, 100, String(v.q), { size: 15 }));
        return s;
      },
    },
    {
      vars: { a: { min: 1, max: 4 }, b: { min: 0, max: 3 }, c: { min: 0, max: 2 }, e: { min: 1, max: 4 }, g: { min: 0, max: 2 }, ...FL,
        am: "e * s1", bm: "if(s1 == 1, 0, g)", cm: "if(s1 == 1, 0, e % 3)", tau: "(a + 1) * (b + 1) * (c + 1)", as: "1 + if(b > 0, 1, 0) + if(c > 0, 1, 0)",
        R: "if(s2 == 1, tau - as, tau)", K: "2^a * 3^b * 5^c", M: "7^if(s1 == 1, e, 0) * 3^bm * 2^if(s1 == 1, 0, e) * 5^cm" },
      where: ["b + c >= 1", "K <= 600", "(s3 == 1) == ((a + if(s1 == 1, 0, e)) % 2 == 0 && (b + bm) % 2 == 0 && (c + cm) % 2 == 0 && (s1 != 1 || e % 2 == 0))", "K != M"],
      text: T("K ve M sayılarının asal çarpanlarının üsleri tabloda verilmiştir (üs 0 ise o asal çarpan yoktur). Aşağıdaki yargıları inceleyiniz.",
        "The table gives the exponents of the prime factors of K and M (exponent 0 means the prime does not occur). Examine the statements below.",
        "Die Tabelle gibt die Exponenten der Primfaktoren von K und M an (Exponent 0: die Primzahl kommt nicht vor). Prüfe die folgenden Aussagen."),
      statements: Y3(T("K ile M aralarında asaldır.", "K and M are coprime.", "K und M sind teilerfremd."), "s1 == 1", T("K sayısının asal olmayan pozitif bölenlerinin sayısı {R} olur.", "K has {R} positive divisors that are not prime.", "K hat {R} positive Teiler, die keine Primzahlen sind."), "s2 == 1", T("K · M çarpımı bir tam karedir.", "The product K · M is a perfect square.", "Das Produkt K · M ist eine Quadratzahl."), "s3 == 1"),
      steps: L3(["Aralarında asal olmak için ortak asal çarpan bulunmamalıdır.", "K sayısının {tau} böleni, {as} asal böleni vardır: asal olmayan {=tau-as} tanedir.", "K · M tam kare olması için her asalın toplam üssü çift olmalıdır."],
        ["Coprime numbers have no common prime factor.", "K has {tau} divisors, {as} of them prime, so {=tau-as} are not prime.", "K · M is a square only if every total exponent is even."],
        ["Teilerfremde Zahlen haben keinen gemeinsamen Primfaktor.", "K hat {tau} Teiler, davon {as} prim, also {=tau-as} nicht prim.", "K · M ist nur dann Quadratzahl, wenn jeder Gesamtexponent gerade ist."]),
      figure: (v, f) => {
        const s = f.svg(320, 120);
        s.add(f.table(20, 18, [56, 56, 56, 56, 56], 30, [["", "2", "3", "5", "7"], ["K", v.a, v.b, v.c, 0], ["M", v.s1 === 1 ? 0 : v.e, v.bm, v.cm, v.s1 === 1 ? v.e : 0]]));
        return s;
      },
    },
    {
      vars: { x2: { min: 1, max: 3 }, x3: { min: 0, max: 2 }, y2: { min: 1, max: 3 }, y3: { min: 1, max: 2 }, p: { values: [5, 7] }, ...FL,
        A: "2^x2 * 3^x3 * p", B: "2^y2 * 3^y3", g2: "min(x2, y2)", g3: "min(x3, y3)", G: "2^g2 * 3^g3", E: "A * B / G",
        Q: "if(s1 == 1, E, A * B)", R: "if(s2 == 1, E / G, A * B / G)", tg: "(g2 + 1) * (g3 + 1)", S: "if(s3 == 1, tg, g2 + g3)" },
      where: ["A <= 120", "B <= 72", "G >= 2", "s1 == 1 || Q != E", "s2 == 1 || R != E / G", "s3 == 1 || S != tg", "A != B"],
      text: T("Şekilde A ve B sayılarının asal çarpanlarına ayrılışı bölme listesiyle gösterilmiştir. Aşağıdaki yargıları inceleyiniz.",
        "The figure shows the prime factorisation of A and B as division lists. Examine the statements below.",
        "Die Abbildung zeigt die Primfaktorzerlegung von A und B als Teilerlisten. Prüfe die folgenden Aussagen."),
      statements: Y3(T("EKOK(A, B) = {Q}", "LCM(A, B) = {Q}", "kgV(A, B) = {Q}"), "s1 == 1", T("EKOK(A, B) sayısının EBOB(A, B) sayısına bölümü {R} olur.", "LCM(A, B) divided by GCD(A, B) equals {R}.", "kgV(A, B) geteilt durch ggT(A, B) ergibt {R}."), "s2 == 1", T("EBOB(A, B) sayısının {S} tane pozitif tam sayı böleni vardır.", "GCD(A, B) has {S} positive divisors.", "ggT(A, B) hat {S} positive Teiler."), "s3 == 1"),
      steps: L3(["A = {A} = 2<sup>{x2}</sup> {if:x3 > 0| · 3<sup>{x3}</sup>|} · {p}, B = {B} = 2<sup>{y2}</sup> · 3<sup>{y3}</sup>.", "EBOB = 2<sup>{g2}</sup>{if:g3 > 0| · 3<sup>{g3}</sup>|} = {G}, EKOK = {E}; bölüm {=E/G}.", "{G} sayısının bölen sayısı ({g2}+1)({g3}+1) = {tg}."],
        ["A = {A} = 2<sup>{x2}</sup> {if:x3 > 0| · 3<sup>{x3}</sup>|} · {p}, B = {B} = 2<sup>{y2}</sup> · 3<sup>{y3}</sup>.", "GCD = 2<sup>{g2}</sup>{if:g3 > 0| · 3<sup>{g3}</sup>|} = {G}, LCM = {E}; quotient {=E/G}.", "{G} has ({g2}+1)({g3}+1) = {tg} divisors."],
        ["A = {A} = 2<sup>{x2}</sup> {if:x3 > 0| · 3<sup>{x3}</sup>|} · {p}, B = {B} = 2<sup>{y2}</sup> · 3<sup>{y3}</sup>.", "ggT = 2<sup>{g2}</sup>{if:g3 > 0| · 3<sup>{g3}</sup>|} = {G}, kgV = {E}; Quotient {=E/G}.", "{G} hat ({g2}+1)({g3}+1) = {tg} Teiler."]),
      figure: (v, f) => {
        const s = f.svg(320, 196);
        [[80, "A", [...Array(v.x2).fill(2), ...Array(v.x3).fill(3), v.p]], [230, "B", [...Array(v.y2).fill(2), ...Array(v.y3).fill(3)]]].forEach(([x, ad, fs]) => {
          let m = fs.reduce((a, b) => a * b, 1);
          s.add(yaz(f, x, 14, ad, { size: 13 }), f.line(x + 6, 24, x + 6, 34 + (fs.length + 1) * 22, "ln"));
          fs.concat([null]).forEach((p, i) => { const y = 36 + i * 22; s.add(f.text(x - 8, y, f.n(m), { size: 13, a: "end", cls: "b" })); if (p) { s.add(f.text(x + 22, y, String(p), { size: 13 })); m /= p; } });
        });
        return s;
      },
    },
    {
      vars: { a: { min: 2, max: 4 }, b: { min: 1, max: 3 }, ...FL, tau: "(a + 1) * (b + 1)", kk: "(floor(a / 2) + 1) * (floor(b / 2) + 1)", tek: "b + 1",
        R: "if(s1 == 1, tau, a * b)", S: "if(s2 == 1, kk, kk + 2)", U: "if(s3 == 1, tek, a + 1)" },
      where: ["s1 == 1 || R != tau", "s3 == 1 || U != tek", "a != b"],
      text: T("Tablodaki her kutuda, N = 2<sup>{a}</sup> · 3<sup>{b}</sup> sayısının bir pozitif böleni yazılıdır (sütunda 2, satırda 3 kuvvetleri). Aşağıdaki yargıları inceleyiniz.",
        "Each box of the table holds one positive divisor of N = 2<sup>{a}</sup> · 3<sup>{b}</sup> (powers of 2 in the columns, powers of 3 in the rows). Examine the statements below.",
        "In jedem Feld der Tabelle steht ein positiver Teiler von N = 2<sup>{a}</sup> · 3<sup>{b}</sup> (Zweierpotenzen in den Spalten, Dreierpotenzen in den Zeilen). Prüfe die folgenden Aussagen."),
      statements: Y3(T("N sayısının {R} tane pozitif böleni vardır.", "N has {R} positive divisors.", "N hat {R} positive Teiler."), "s1 == 1", T("N sayısının bölenlerinden {S} tanesi tam karedir.", "{S} of the divisors of N are perfect squares.", "{S} der Teiler von N sind Quadratzahlen."), "s2 == 1", T("N sayısının bölenlerinden {U} tanesi tektir.", "{U} of the divisors of N are odd.", "{U} der Teiler von N sind ungerade."), "s3 == 1"),
      steps: L3(["Bölen sayısı ({a}+1)({b}+1) = {tau}.", "Tam kare bölende iki üs de çift olmalıdır: {kk} tane.", "Tek bölenlerde 2 çarpanı yoktur: {tek} tane."],
        ["The number of divisors is ({a}+1)({b}+1) = {tau}.", "A square divisor needs both exponents even: {kk}.", "Odd divisors contain no factor 2: {tek}."],
        ["Die Teileranzahl ist ({a}+1)({b}+1) = {tau}.", "Ein quadratischer Teiler braucht gerade Exponenten: {kk} Stück.", "Ungerade Teiler enthalten keinen Faktor 2: {tek} Stück."]),
      figure: (v, f) => {
        const s = f.svg(320, 50 + (v.b + 2) * 28), w = Math.min(54, 280 / (v.a + 2)), x0 = 160 - ((v.a + 2) * w) / 2;
        kutu(f, s, x0, 14, w, 28, "×", "liq3");
        for (let i = 0; i <= v.a; i++) kutu(f, s, x0 + (i + 1) * w, 14, w, 28, i === 0 ? "1" : "2" + sup(i) + (i === 1 ? "¹" : ""), "liq3");
        for (let j = 0; j <= v.b; j++) {
          kutu(f, s, x0, 42 + j * 28, w, 28, j === 0 ? "1" : "3" + sup(j) + (j === 1 ? "¹" : ""), "liq3");
          for (let i = 0; i <= v.a; i++) kutu(f, s, x0 + (i + 1) * w, 42 + j * 28, w, 28, String(2 ** i * 3 ** j), "ln");
        }
        return s;
      },
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-asal-yargi", topic: "mat-sayilar", level: 2, type: "statements", ...YARGI[0], scenarios: [{}, ...YARGI.slice(1)] });
  // ---------- 3) Açık uçlu: asal çarpan ve bölen ----------
  const say = (points, unit, answer, text, solution) => ({ kind: "number", points, unit, answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const AC = [
    // --- dolap açıp kapama ---
    {
      vars: { N: { min: 110, max: 390 }, a: { min: 1, max: 4 }, b: { min: 1, max: 3 }, m: "2^a * 3^b", r: "floor(sqrt(N))", pc: "primecount(2, r)" },
      where: ["m <= N", "m >= 12"],
      text: gir("Bir koridorda 1'den {N} sayısına kadar numaralanmış, hepsi kapalı {N} dolap vardır. {N} öğrenci sırayla geçer: k numaralı öğrenci, numarası k sayısının katı olan her dolabın durumunu değiştirir (kapalıysa açar, açıksa kapatır).",
        "A corridor has {N} lockers numbered 1 to {N}, all closed. {N} students walk past in turn: student k changes the state of every locker whose number is a multiple of k (opens it if closed, closes it if open).",
        "In einem Flur stehen {N} von 1 bis {N} nummerierte Schließfächer, alle geschlossen. {N} Schüler gehen nacheinander vorbei: Schüler k ändert den Zustand jedes Fachs, dessen Nummer ein Vielfaches von k ist (öffnet ein geschlossenes, schließt ein offenes)."),
      figure: (v, f) => {
        const s = f.svg(320, 124);
        for (let i = 1; i <= 7; i++) { const x = 14 + (i - 1) * 38; kutu(f, s, x, 20, 34, 70, String(i), "liq", 13); s.add(f.line(x + 27, 56, x + 27, 64, "ln thick")); }
        s.add(f.text(292, 55, "…", { size: 18 })); kutu(f, s, 283, 94, 34, 26, f.n(v.N), "liq", 11);
        s.add(yaz(f, 140, 108, L(f, "başta hepsi kapalı", "all closed at the start", "anfangs alle zu"), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "", "(a + 1) * (b + 1)", ["{m} numaralı dolabın durumu kaç kez değiştirilir?", "How many times is the state of locker {m} changed?", "Wie oft wird der Zustand von Fach {m} geändert?"], ["{m} = 2<sup>{a}</sup> · 3<sup>{b}</sup>: bölen sayısı ({a}+1)({b}+1) = {=(a+1)*(b+1)}.", "{m} = 2<sup>{a}</sup> · 3<sup>{b}</sup> has ({a}+1)({b}+1) = {=(a+1)*(b+1)} divisors.", "{m} = 2<sup>{a}</sup> · 3<sup>{b}</sup> hat ({a}+1)({b}+1) = {=(a+1)*(b+1)} Teiler."]),
        say(2, "", "r", ["Sonunda kaç dolap açık kalır?", "How many lockers are open at the end?", "Wie viele Fächer sind am Ende offen?"], ["Açık kalanlar tam karelerdir: 1², …, {r}² ≤ {N}; {r} tane.", "The open ones are the squares 1², …, {r}² ≤ {N}: {r} lockers.", "Offen sind die Quadratzahlen 1², …, {r}² ≤ {N}: {r} Fächer."]),
        say(2, "", "pc", ["Durumu tam olarak 3 kez değiştirilen kaç dolap vardır?", "How many lockers are changed exactly 3 times?", "Wie viele Fächer werden genau 3-mal verändert?"], ["3 böleni olan sayılar asal karelerdir: p² ≤ {N}, p ≤ {r}. Asal sayısı {pc}.", "Numbers with 3 divisors are squares of primes: p² ≤ {N}, p ≤ {r}; there are {pc} such primes.", "Zahlen mit 3 Teilern sind Primzahlquadrate: p² ≤ {N}, p ≤ {r}; das sind {pc} Primzahlen."]),
        say(2, "", "r * r", ["Açık kalan dolapların en büyük numarası kaçtır?", "What is the largest number of an open locker?", "Welche ist die größte Nummer eines offenen Fachs?"], ["En büyük tam kare {r}² = {=r*r}.", "The largest square is {r}² = {=r*r}.", "Die größte Quadratzahl ist {r}² = {=r*r}."]),
        yazi(["Açık kalan dolapların numaraları neden tam kare sayılardır? Bölen çiftlerini kullanarak açıklayınız.", "Why are the numbers of the open lockers perfect squares? Explain using divisor pairs.", "Warum sind die Nummern der offenen Fächer Quadratzahlen? Erkläre mit Teilerpaaren."],
          ["Bir dolabın durumu, numarasının her böleni için bir kez değişir. Bölenler d ve n/d biçiminde çiftlenir; çift sayıda değişim dolabı kapalı bırakır. Yalnız tam karelerde d = n/d olduğu için bölen sayısı tektir ve dolap açık kalır.", "A locker changes once for each divisor of its number. Divisors pair up as d and n/d, so an even number of changes leaves it closed. Only squares have a divisor with d = n/d, so the count is odd and the locker stays open.", "Ein Fach ändert sich einmal je Teiler der Nummer. Teiler bilden Paare d und n/d, eine gerade Anzahl lässt es zu. Nur bei Quadratzahlen ist d = n/d, die Anzahl ist ungerade und das Fach bleibt offen."],
          [["Değişim sayısının bölen sayısına eşit olduğunu belirtir.", "States that the number of changes equals the number of divisors.", "Gibt an, dass die Änderungen der Teileranzahl entsprechen."], ["Bölenleri çiftler halinde eşler.", "Pairs the divisors.", "Bildet Teilerpaare."], ["Tam karelerde bölen sayısının tek olduğunu gösterir.", "Shows that squares have an odd number of divisors.", "Zeigt, dass Quadratzahlen eine ungerade Teileranzahl haben."]]),
      ],
    },
    // --- kutulama ---
    {
      vars: { k1: { min: 1, max: 8 }, g: "pick(k1, 12, 18, 24, 30, 36, 40, 42, 48)", i: { min: 1, max: 6 }, j: { min: 1, max: 6 }, A: "g * pick(i, 2, 3, 4, 5, 7, 8)", B: "g * pick(j, 3, 5, 7, 9, 11, 13)", C: "g * pick(j, 2, 3, 4, 5, 6, 7) / 2" },
      where: ["gcd(A, B) == g", "A != B", "C % 1 == 0", "C != A", "C != B"],
      text: gir("Bir şekerlemeci {A} çilekli ve {B} limonlu şekeri, her kutuda yalnız bir çeşit ve bütün kutularda eşit sayıda şeker olacak biçimde hiç şeker artırmadan kutulayacaktır.",
        "A confectioner packs {A} strawberry and {B} lemon sweets into boxes so that each box holds only one kind, all boxes hold the same number and no sweet is left over.",
        "Eine Konditorin verpackt {A} Erdbeer- und {B} Zitronenbonbons so in Schachteln, dass jede nur eine Sorte enthält, alle gleich viele haben und keines übrig bleibt."),
      figure: (v, f) => {
        const s = f.svg(320, 130);
        [[20, "liq2", L(f, "çilekli", "strawberry", "Erdbeer"), v.A], [180, "liq", L(f, "limonlu", "lemon", "Zitrone"), v.B]].forEach(([x, cls, ad, n]) => {
          s.add(f.rect(x, 46, 120, 56, cls), f.rect(x, 46, 120, 56, "ln"), f.line(x, 62, x + 120, 62, "ln"), f.rect(x + 44, 38, 32, 8, "ln"), f.text(x + 60, 82, ad, { size: 13, cls: "b" }), yaz(f, x + 60, 24, f.n(n) + " " + L(f, "şeker", "sweets", "Bonbons")));
        });
        s.add(f.text(160, 118, L(f, "kutu başına eşit sayıda", "equal number per box", "gleich viele je Schachtel"), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "", "g", ["Bir kutuya en fazla kaç şeker konabilir?", "What is the largest number of sweets that one box can hold?", "Wie viele Bonbons passen höchstens in eine Schachtel?"], ["EBOB({A}, {B}) = {g}.", "GCD({A}, {B}) = {g}.", "ggT({A}, {B}) = {g}."]),
        say(2, "", "(A + B) / g", ["Kutuya en çok şeker konduğunda toplam kaç kutu kullanılır?", "With the largest boxes, how many boxes are used in total?", "Wie viele Schachteln braucht man dann insgesamt?"], ["{=A/g} + {=B/g} = {=(A+B)/g} kutu.", "{=A/g} + {=B/g} = {=(A+B)/g} boxes.", "{=A/g} + {=B/g} = {=(A+B)/g} Schachteln."]),
        say(2, "", "pick(k1, 6, 6, 8, 8, 9, 8, 8, 10)", ["Kutulardaki şeker sayısı kaç farklı değer alabilir?", "How many different values can the number of sweets per box take?", "Wie viele verschiedene Werte kann die Anzahl je Schachtel annehmen?"], ["Ortak bölenler {g} sayısının bölenleridir.", "The common divisors are the divisors of {g}.", "Die gemeinsamen Teiler sind die Teiler von {g}."]),
        say(2, "", "gcd(g, C)", ["Aynı kutulama koşuluyla {C} naneli şeker de katılırsa bir kutuya en fazla kaç şeker konabilir?", "If {C} mint sweets are added under the same rules, what is the largest number per box?", "Kommen unter denselben Bedingungen noch {C} Minzbonbons dazu: Wie viele passen höchstens in eine Schachtel?"], ["EBOB({g}, {C}) = {=gcd(g,C)}.", "GCD({g}, {C}) = {=gcd(g,C)}.", "ggT({g}, {C}) = {=gcd(g,C)}."]),
        yazi(["Bu problemde neden EKOK değil de EBOB kullanılır? Kutu sayısının en az olmasıyla ilişkisini de açıklayınız.", "Why is the GCD used here and not the LCM? Also explain how this relates to using as few boxes as possible.", "Warum verwendet man hier den ggT und nicht das kgV? Erkläre auch den Zusammenhang mit möglichst wenigen Schachteln."],
          ["Kutudaki sayı hem {A} hem {B} sayısını tam bölmelidir; bu yüzden ortak bölen aranır. Toplam şeker sabit olduğundan kutudaki sayı büyüdükçe kutu sayısı azalır, en az kutu için en büyük ortak bölen gerekir. EKOK ise kutulanacak sayılardan büyük olur.", "The number per box must divide both {A} and {B}, so we need a common divisor. The total is fixed, so larger boxes mean fewer boxes: the greatest common divisor gives the fewest. The LCM would exceed the numbers being packed.", "Die Anzahl je Schachtel muss {A} und {B} teilen, man sucht also einen gemeinsamen Teiler. Die Gesamtzahl ist fest, größere Schachteln bedeuten weniger Schachteln: der größte gemeinsame Teiler gibt die wenigsten. Das kgV wäre größer als die Mengen."],
          [["Kutu sayısının iki miktarı da bölmesi gerektiğini yazar.", "States the box size must divide both amounts.", "Nennt, dass die Anzahl beide Mengen teilen muss."], ["Büyük kutu–az kutu ilişkisini açıklar.", "Explains larger boxes mean fewer boxes.", "Erklärt: größere Schachteln, weniger Schachteln."], ["EKOK'un uygun olmadığını gerekçelendirir.", "Justifies why the LCM does not fit.", "Begründet, warum das kgV nicht passt."]]),
      ],
    },
    // --- karo döşeme ---
    {
      vars: { k2: { min: 1, max: 7 }, g: "pick(k2, 20, 24, 30, 36, 40, 48, 60)", p: { min: 3, max: 9 }, q: { min: 4, max: 13 }, a: "g * p", b: "g * q" },
      where: ["p < q", "gcd(p, q) == 1", "b <= 660"],
      text: gir("Bir ustanın {b} cm × {a} cm boyutundaki dikdörtgen bir duvarı, hiç kesmeden, eş ve olabildiğince büyük kare karolarla boşluksuz kaplaması istenmektedir.",
        "A tiler must cover a rectangular wall of {b} cm × {a} cm without cutting, using identical square tiles that are as large as possible.",
        "Ein Fliesenleger soll eine rechteckige Wand von {b} cm × {a} cm ohne Zuschnitt lückenlos mit gleichen, möglichst großen quadratischen Fliesen bedecken."),
      figure: (v, f) => {
        const k = Math.min(230 / v.b, 130 / v.a), w = v.b * k, h = v.a * k, x = 170 - w / 2, y = 16, s = f.svg(320, h + 46);
        s.add(f.rect(x, y, w, h, "liq"), f.rect(x, y, w, h, "ln"), yaz(f, x + w / 2, y + h + 18, f.n(v.b) + " cm"), yaz(f, x - 8, y + h / 2, f.n(v.a) + " cm", { a: "end" }), f.text(x + w / 2, y + h / 2, L(f, "duvar", "wall", "Wand"), { size: 12 }));
        return s;
      },
      parts: [
        say(2, "cm", "g", ["Karonun bir kenarı kaç santimetre olmalıdır?", "What must the side of a tile be, in centimetres?", "Wie lang muss die Seite einer Fliese in Zentimetern sein?"], ["EBOB({a}, {b}) = {g} cm.", "GCD({a}, {b}) = {g} cm.", "ggT({a}, {b}) = {g} cm."]),
        say(2, "", "p * q", ["Bu karolardan kaç tane kullanılır?", "How many of these tiles are used?", "Wie viele dieser Fliesen braucht man?"], ["{=b/g} · {=a/g} = {=p*q} karo.", "{=b/g} · {=a/g} = {=p*q} tiles.", "{=b/g} · {=a/g} = {=p*q} Fliesen."]),
        say(2, "", "2 * (p + q) - 4", ["Duvarın dış kenarına değen kaç karo vardır?", "How many tiles touch the outer edge of the wall?", "Wie viele Fliesen berühren den Rand der Wand?"], ["Kenar boyunca 2 · ({q} + {p}) − 4 = {=2*(p+q)-4}.", "Along the edge 2 · ({q} + {p}) − 4 = {=2*(p+q)-4}.", "Am Rand 2 · ({q} + {p}) − 4 = {=2*(p+q)-4}."]),
        say(2, "", "pick(k2, 2, 2, 3, 3, 3, 4, 6)", ["Kenarı tam sayı santimetre ve en az 10 cm olan kare karolarla duvar kesmeden kaplanacaksa kaç farklı karo boyu seçilebilir?", "If square tiles with a whole-number side of at least 10 cm are to cover the wall without cutting, how many tile sizes are possible?", "Wie viele Fliesengrößen mit ganzzahliger Seite von mindestens 10 cm sind ohne Zuschnitt möglich?"], ["Boylar {g} sayısının 10 ve üzeri bölenleridir.", "The sizes are the divisors of {g} that are at least 10.", "Die Größen sind die Teiler von {g}, die mindestens 10 sind."]),
        yazi(["Karonun kenarı yarıya indirilirse karo sayısı nasıl değişir? Alanları kullanarak açıklayınız.", "If the side of the tile is halved, how does the number of tiles change? Explain using areas.", "Wie ändert sich die Anzahl der Fliesen, wenn man die Seite halbiert? Erkläre mit den Flächen."],
          ["Kenar yarıya inince bir karonun alanı dörtte birine iner. Duvarın alanı aynı olduğu için karo sayısı 4 katına çıkar; her sıradaki karo sayısı ve sıra sayısı ikişer katlanır.", "Halving the side divides the area of a tile by four. The wall area is unchanged, so four times as many tiles are needed: both the number per row and the number of rows double.", "Halbiert man die Seite, wird die Fliesenfläche auf ein Viertel reduziert. Die Wandfläche bleibt gleich, also braucht man viermal so viele Fliesen: je Reihe und Anzahl der Reihen verdoppeln sich."],
          [["Karo alanının dörtte bire indiğini belirtir.", "States the tile area becomes a quarter.", "Nennt das Viertel der Fliesenfläche."], ["Karo sayısının 4 katına çıktığını söyler.", "Says the count becomes four times.", "Sagt, dass sich die Anzahl vervierfacht."], ["Gerekçeyi duvar alanının sabit kalmasına dayandırır.", "Bases the reason on the constant wall area.", "Begründet mit der festen Wandfläche."]]),
      ],
    },
    // --- otobüs seferleri ---
    {
      vars: { i: { min: 1, max: 12 }, S: { min: 6, max: 9 }, B: { min: 17, max: 23 }, a: "pick(i, 8, 9, 10, 12, 12, 15, 15, 18, 20, 16, 24, 14)", b: "pick(i, 12, 12, 15, 18, 20, 20, 25, 24, 30, 20, 30, 21)", c: "pick(i, 18, 16, 20, 24, 30, 24, 30, 30, 36, 24, 36, 28)", L: "lcm(a, b)", L3: "lcm(L, c)", n: "floor((B - S) * 60 / L) + 1" },
      where: ["L3 <= (B - S) * 60"],
      text: gir("Bir duraktan A hattı otobüsü {a} dakikada bir, B hattı otobüsü {b} dakikada bir kalkmaktadır. İki hattın ilk seferleri saat {S}.00'da birlikte başlar.",
        "From one stop, line A leaves every {a} minutes and line B every {b} minutes. The first buses of both lines leave together at {S}.00.",
        "An einer Haltestelle fährt Linie A alle {a} Minuten und Linie B alle {b} Minuten ab. Die ersten Busse beider Linien fahren um {S}.00 Uhr gemeinsam ab."),
      figure: (v, f) => {
        const s = f.svg(320, 130);
        s.add(f.arrow(20, 40, 305, 40, "ln"), f.arrow(20, 90, 305, 90, "ln"), f.text(14, 40, "A", { size: 13, cls: "b" }), f.text(14, 90, "B", { size: 13, cls: "b" }));
        const k = 230 / Math.max(v.a, v.b);
        [[40, v.a], [90, v.b]].forEach(([y, t]) => { [0, t].forEach((m) => s.add(f.line(36 + m * k, y - 8, 36 + m * k, y + 8, "ln thick"))); s.add(yaz(f, 36 + (t * k) / 2, y - 14, f.n(t) + " " + L(f, "dk", "min", "min"), { size: 11 }), f.text(290, y - 12, "…", { size: 14 })); });
        s.add(yaz(f, 36, 116, f.n(v.S) + ".00"), f.text(190, 116, L(f, "ilk kalkış birlikte", "first departure together", "erste Abfahrt gemeinsam"), { size: 11, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "", "L", ["Birlikte kalktıktan kaç dakika sonra ilk kez yeniden birlikte kalkarlar?", "After leaving together, after how many minutes do they next leave together?", "Nach wie vielen Minuten fahren sie nach einer gemeinsamen Abfahrt das nächste Mal wieder gemeinsam ab?"], ["EKOK({a}, {b}) = {L} dakika.", "LCM({a}, {b}) = {L} minutes.", "kgV({a}, {b}) = {L} Minuten."]),
        say(2, "", "n", ["Saat {S}.00 ile {B}.00 arasında (iki uç dahil) kaç kez birlikte kalkarlar?", "How many times do they leave together from {S}.00 to {B}.00 (both ends included)?", "Wie oft fahren sie von {S}.00 bis {B}.00 Uhr (beide Grenzen eingeschlossen) gemeinsam ab?"], ["{=(B-S)*60} dakikada {=floor((B-S)*60/L)} aralık vardır; başlangıçla {n} kez.", "{=(B-S)*60} minutes hold {=floor((B-S)*60/L)} intervals; with the start {n} times.", "{=(B-S)*60} Minuten enthalten {=floor((B-S)*60/L)} Abstände; mit dem Start {n}-mal."]),
        say(2, "", "L / a - L / b", ["Ardışık iki ortak kalkış arasında, başlangıçtaki sefer dahil sondaki hariç, A hattı B hattından kaç sefer fazla kalkar?", "Between two consecutive joint departures, counting the first and not the last, how many more departures does line A make than line B?", "Wie viele Abfahrten mehr hat Linie A als B zwischen zwei gemeinsamen Abfahrten (die erste mitgezählt, die letzte nicht)?"], ["A: {L} / {a} = {=L/a}, B: {L} / {b} = {=L/b}; fark {=L/a-L/b}.", "A: {L} / {a} = {=L/a}, B: {L} / {b} = {=L/b}; difference {=L/a-L/b}.", "A: {L} / {a} = {=L/a}, B: {L} / {b} = {=L/b}; Unterschied {=L/a-L/b}."]),
        say(2, "", "L3", ["{c} dakikada bir kalkan C hattı da {S}.00'da birlikte başlarsa üç hat kaç dakika sonra ilk kez yeniden birlikte kalkar?", "If line C, leaving every {c} minutes, also starts at {S}.00, after how many minutes do all three next leave together?", "Startet auch Linie C, die alle {c} Minuten fährt, um {S}.00 Uhr: nach wie vielen Minuten fahren alle drei wieder gemeinsam ab?"], ["EKOK({a}, {b}, {c}) = EKOK({L}, {c}) = {L3}.", "LCM({a}, {b}, {c}) = LCM({L}, {c}) = {L3}.", "kgV({a}, {b}, {c}) = kgV({L}, {c}) = {L3}."]),
        yazi(["Bir öğrenci ortak kalkış aralığını {a} · {b} = {=a*b} dakika olarak buluyor. Bu sonucun neden her zaman en küçük ortak aralık olmadığını açıklayınız.", "A student takes {a} · {b} = {=a*b} minutes as the joint interval. Explain why this is not always the smallest common interval.", "Ein Schüler nimmt {a} · {b} = {=a*b} Minuten als gemeinsamen Abstand. Erkläre, warum das nicht immer der kleinste gemeinsame Abstand ist."],
          ["{a} · {b} iki sayının da katıdır, ama ortak asal çarpanlar iki kez sayıldığı için daha büyük olabilir. En küçük ortak kat EKOK({a}, {b}) = {L} dakikadır ve EKOK · EBOB = a · b eşitliği geçerlidir.", "{a} · {b} is a common multiple, but shared prime factors are counted twice, so it can be larger. The least common multiple is LCM({a}, {b}) = {L} minutes, and LCM · GCD = a · b.", "{a} · {b} ist ein gemeinsames Vielfaches, aber gemeinsame Primfaktoren zählen doppelt, es kann also größer sein. Das kgV({a}, {b}) = {L} Minuten ist das kleinste, und kgV · ggT = a · b."],
          [["a · b'nin ortak kat olduğunu belirtir.", "States a · b is a common multiple.", "Nennt a · b als gemeinsames Vielfaches."], ["Ortak asal çarpanların iki kez sayıldığını açıklar.", "Explains that common factors are counted twice.", "Erklärt, dass gemeinsame Faktoren doppelt zählen."], ["EKOK değerini doğru verir ya da EBOB ilişkisini kullanır.", "Gives the correct LCM or uses the relation with the GCD.", "Gibt das richtige kgV an oder nutzt den Zusammenhang mit dem ggT."]]),
      ],
    },
    // --- çarpan dikdörtgenleri ---
    {
      vars: { t: { min: 1, max: 26 }, N: "pick(t, 40, 48, 54, 60, 72, 80, 90, 96, 108, 120, 150, 160, 162, 180, 200, 216, 240, 270, 288, 300, 320, 360, 384, 432, 450, 480)", a: "pick(t, 3, 4, 1, 2, 3, 4, 1, 5, 2, 3, 1, 5, 1, 2, 3, 3, 4, 1, 5, 2, 6, 3, 7, 4, 1, 5)", b: "pick(t, 0, 1, 3, 1, 2, 0, 2, 1, 3, 1, 1, 0, 4, 2, 0, 3, 1, 3, 2, 1, 0, 2, 1, 3, 2, 1)", c: "pick(t, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 2, 1, 0, 1, 2, 0, 1, 1, 0, 2, 1, 1, 0, 0, 2, 1)", kisa: "pick(t, 5, 6, 6, 6, 8, 8, 9, 8, 9, 10, 10, 10, 9, 12, 10, 12, 15, 15, 16, 15, 16, 18, 16, 18, 18, 20)", tau: "(a + 1) * (b + 1) * (c + 1)", sf: "2^(a % 2) * 3^(b % 2) * 5^(c % 2)" },
      where: ["sf > 1"],
      text: gir("Ela'nın {N} tane özdeş kare kartonu vardır. Kartonların tamamını kullanarak dolu dikdörtgenler kurmayı deniyor (döndürülünce aynı olan dikdörtgenler bir sayılır, kare de dikdörtgendir).",
        "Ela has {N} identical square cards. She tries to build filled rectangles using all of them (rectangles that match after turning count once; a square is a rectangle).",
        "Ela hat {N} gleiche quadratische Karten. Sie versucht, mit allen Karten gefüllte Rechtecke zu legen (gedrehte Rechtecke zählen einmal, ein Quadrat ist ein Rechteck)."),
      figure: (v, f) => {
        const s = f.svg(320, 140);
        for (let i = 0; i < 12; i++) s.add(f.rect(20 + i * 20, 20, 20, 20, "liq2"), f.rect(20 + i * 20, 20, 20, 20, "ln"));
        s.add(f.text(272, 30, "…", { size: 16 }), f.text(160, 60, L(f, "tek sıralı dikdörtgen", "rectangle with one row", "Rechteck mit einer Reihe"), { size: 11 }));
        for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) s.add(f.rect(80 + i * 20, 74 + j * 20, 20, 20, "liq"), f.rect(80 + i * 20, 74 + j * 20, 20, 20, "ln"));
        s.add(f.text(216, 94, "…", { size: 16 }), f.text(160, 130, L(f, "iki sıralı dikdörtgen", "rectangle with two rows", "Rechteck mit zwei Reihen"), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "", "floor((tau + 1) / 2)", ["Kaç farklı dikdörtgen kurulabilir?", "How many different rectangles can be built?", "Wie viele verschiedene Rechtecke kann man legen?"], ["{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup>{if:c > 0| · 5|}: {tau} böleni vardır, bölen çiftlerinden {=floor((tau+1)/2)} dikdörtgen çıkar.", "{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup>{if:c > 0| · 5|} has {tau} divisors; the pairs give {=floor((tau+1)/2)} rectangles.", "{N} = 2<sup>{a}</sup> · 3<sup>{b}</sup>{if:c > 0| · 5|} hat {tau} Teiler; die Paare ergeben {=floor((tau+1)/2)} Rechtecke."]),
        say(2, "br", "2 * (N + 1)", ["Kurulabilecek dikdörtgenlerden çevresi en büyük olanın çevresi kaç birimdir? (Kartonun kenarı 1 birimdir.)", "What is the largest perimeter among these rectangles? (A card has side 1 unit.)", "Wie groß ist der größte Umfang dieser Rechtecke? (Eine Karte hat die Seite 1 Einheit.)"], ["En uzun dikdörtgen 1 × {N}: çevre 2 · (1 + {N}) = {=2*(N+1)}.", "The longest is 1 × {N}: perimeter 2 · (1 + {N}) = {=2*(N+1)}.", "Das längste ist 1 × {N}: Umfang 2 · (1 + {N}) = {=2*(N+1)}."]),
        say(2, "br", "2 * (kisa + N / kisa)", ["Çevresi en küçük olan dikdörtgenin çevresi kaç birimdir?", "What is the smallest perimeter among these rectangles?", "Wie groß ist der kleinste Umfang dieser Rechtecke?"], ["Kenarlar birbirine en yakın bölen çiftidir: {kisa} × {=N/kisa}; çevre {=2*(kisa+N/kisa)}.", "The sides are the closest divisor pair: {kisa} × {=N/kisa}; perimeter {=2*(kisa+N/kisa)}.", "Die Seiten sind das nächstliegende Teilerpaar: {kisa} × {=N/kisa}; Umfang {=2*(kisa+N/kisa)}."]),
        say(2, "", "sf", ["Kare yapabilmek için karton sayısı en az kaç katına çıkarılmalıdır?", "By which smallest factor must the number of cards be multiplied so that a square can be built?", "Mit welchem kleinsten Faktor muss man die Kartenzahl multiplizieren, um ein Quadrat legen zu können?"], ["Tek üslü asallardan birer tane gerekir: çarpan {sf}.", "Each prime with an odd exponent is needed once: factor {sf}.", "Jede Primzahl mit ungeradem Exponenten wird einmal gebraucht: Faktor {sf}."]),
        yazi(["Bir sayının bölen sayısı tek ise bu sayı için kurulabilen dikdörtgenlerden biri hakkında ne söylenebilir? Gerekçesiyle yazınız.", "If a number has an odd number of divisors, what can be said about one of its rectangles? Give reasons.", "Was lässt sich über eines der Rechtecke sagen, wenn eine Zahl eine ungerade Teileranzahl hat? Begründe."],
          ["Bölenler d ve N/d çiftlerine ayrılır. Sayı tek olduğunda bir bölen kendi kendisiyle eşleşir (d = N/d), yani N = d² olur ve dikdörtgenlerden biri karedir.", "The divisors split into pairs d and N/d. An odd count means one divisor pairs with itself (d = N/d), so N = d² and one rectangle is a square.", "Die Teiler bilden Paare d und N/d. Bei ungerader Anzahl ist ein Teiler sein eigener Partner (d = N/d), also N = d², und eines der Rechtecke ist ein Quadrat."],
          [["Bölenleri çiftler halinde eşler.", "Pairs the divisors.", "Bildet Teilerpaare."], ["Bir bölenin kendisiyle eşleştiğini belirtir.", "States one divisor pairs with itself.", "Nennt, dass ein Teiler sein eigener Partner ist."], ["Dikdörtgenlerden birinin kare olduğunu yazar.", "Concludes one rectangle is a square.", "Folgert, dass ein Rechteck ein Quadrat ist."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, type: "yazili", id: "yazili-mat-10-asal-bolen", topic: "mat-sayilar", level: 3, skills: ["hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
