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
})();
