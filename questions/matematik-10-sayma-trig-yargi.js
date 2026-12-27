// MATEMATİK · 10. sınıf: sayma yargıları, ortak kenarlı iki üçgende sinüs/kosinüs teoremi ve serpme grafiği yargıları (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-10-sayma-trig-yargi.js tek tek sayarak ve noktaları koordinata yerleştirip ölçerek hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcısı: matematik koordinatlı noktaları ölçekleyip çizer ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const geo = (f, P, o) => {
    const ps = Object.values(P), xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const k = Math.min(214 / w, (o.boy || 156) / h), H = Math.round(k * h) + 56 + (o.ek || 0), ox = 160 - (k * w) / 2;
    const Q = (p) => { const q = typeof p === "string" ? P[p] : p; return [ox + k * (q[0] - x0), H - 28 - (o.ek || 0) - k * (q[1] - y0)]; };
    const s = f.svg(320, H);
    for (const d of o.dolgu || []) s.add(f.poly(d.map(Q), "liq"));
    for (const [a, b, cls] of o.cizgi || []) { const A = Q(a), B = Q(b); s.add(f.line(A[0], A[1], B[0], B[1], cls || "ln thick")); }
    for (const [v, u, w2] of o.dik || []) {
      const V = Q(v), n = (t) => { const q = Q(t), d = Math.hypot(q[0] - V[0], q[1] - V[1]); return [(9 * (q[0] - V[0])) / d, (9 * (q[1] - V[1])) / d]; }, a = n(u), b = n(w2);
      s.add(f.polyline([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], "thin"));
    }
    const names = o.ad || Object.keys(P);
    const g = [ps.reduce((t, p) => t + Q(p)[0], 0) / ps.length, ps.reduce((t, p) => t + Q(p)[1], 0) / ps.length];
    for (const n of names) {
      const q = Q(n), d = (o.yon && o.yon[n]) || (() => { const vx = q[0] - g[0], vy = q[1] - g[1], l = Math.hypot(vx, vy) || 1; return [vx / l, vy / l]; })();
      s.add(f.circle(q[0], q[1], 3, "dot"), et(f, q[0] + 13 * d[0], q[1] + 13 * d[1] + 4, n));
    }
    // ölçü yazısı: parçanın ortasında, yan = [nx, ny] birim yönünde
    for (const [a, b, yazi, yan, t] of o.olcu || []) {
      const A = Q(a), B = Q(b), m = [A[0] + (B[0] - A[0]) * (t || 0.5), A[1] + (B[1] - A[1]) * (t || 0.5)];
      let n = yan;
      if (!n) { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; n = [-(B[1] - A[1]) / l, (B[0] - A[0]) / l]; if (n[0] * (m[0] - g[0]) + n[1] * (m[1] - g[1]) < 0) n = [-n[0], -n[1]]; }
      s.add(et(f, m[0] + 11 * n[0], m[1] + 11 * n[1] + 4, yazi, { size: 11, a: n[0] > 0.45 ? "start" : n[0] < -0.45 ? "end" : "middle" }));
    }
    s.Q = Q; s.k = k;
    return s;
  };
  const kenar = (...ad) => ad.map((a, i) => [a, ad[(i + 1) % ad.length]]);
  const orta = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const ara = (A, B, t) => [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
  // kenarları a = |BC|, b = |AC|, c = |AB| olan üçgen
  const ucgen = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };

  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps) => ({ vars: { ...vars, ...FL }, where, text, statements, steps });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  const ciz = (f, s, x, y, r, cls) => s.add(f.circle(x, y, r, cls || "obj"), f.circle(x, y, r, "ln"));

  // ---------- 1) Sayma yargıları ----------
  SEKIL["mat-10-sayma-yargi"] = [
    // Pascal üçgeni: ilk satırlar
    (v, f) => {
      const s = f.svg(320, 200);
      let sat = [1];
      for (let r = 0; r <= 6; r++) {
        sat.forEach((d, i) => { const x = 160 + (i - r / 2) * 36, y = 18 + r * 27; ciz(f, s, x, y, 12, r <= 4 ? "obj" : "liq"); if (r <= 4) s.add(f.text(x, y, String(d), { size: 11 })); });
        sat = [1, ...sat.slice(1).map((d, i) => d + sat[i]), 1];
      }
      return s;
    },
    // kız ve erkek öğrenciler
    (v, f) => {
      const s = f.svg(320, 110), n = v.k + v.e;
      for (let i = 0; i < n; i++) { const x = 24 + (i % 10) * 30, y = 20 + Math.floor(i / 10) * 34; ciz(f, s, x, y, 12, i < v.k ? "liq2" : "liq"); s.add(f.text(x, y, L(f, i < v.k ? "K" : "E", i < v.k ? "G" : "B", i < v.k ? "M" : "J"), { size: 11 })); }
      s.add(f.text(160, 98, L(f, "K: kız, E: erkek", "G: girl, B: boy", "M: Mädchen, J: Junge"), { size: 11 }));
      return s;
    },
    // rakam kartları
    (v, f) => {
      const s = f.svg(320, 110);
      for (let i = 1; i <= v.m; i++) { const x = 160 - v.m * 18 + (i - 1) * 36 + 3; kutu(f, s, x, 14, 30, 40); s.add(f.text(x + 15, 34, String(i), { size: 14, cls: "b" })); }
      for (let i = 0; i < 3; i++) kutu(f, s, 101 + i * 42, 70, 34, 30, "liq");
      return s;
    },
    // sıra
    (v, f) => {
      const s = f.svg(320, 90);
      for (let i = 0; i < v.n; i++) { const x = 160 - v.n * 19 + i * 38 + 3; kutu(f, s, x, 30, 32, 26, i < 2 ? "liq2" : "obj"); s.add(f.text(x + 16, 43, "ABCDEFGH"[i], { size: 13, cls: "b" })); }
      s.add(f.line(14, 66, 306, 66, "ln thick"));
      return s;
    },
    // iki paralel doğru üzerindeki noktalar
    (v, f) => {
      const s = f.svg(320, 130);
      [[30, v.a], [100, v.b]].forEach(([y, n]) => { s.add(f.line(20, y, 300, y, "ln thick")); for (let i = 0; i < n; i++) s.add(f.circle(50 + (i * 220) / (n - 1), y, 4, "dot")); });
      s.add(et(f, 308, 30, "d"), et(f, 308, 100, "e"));
      return s;
    },
  ];
  const SY = [
    yargi({ n: { min: 6, max: 12 }, r: { min: 2, max: 5 } }, ["r <= n / 2"],
      T("Şekilde Pascal üçgeninin ilk satırları verilmiştir; en üstteki satır 0. satırdır. Aşağıdaki yargıları inceleyiniz.",
        "The figure shows the first rows of Pascal's triangle; the top row is row 0. Examine the statements below.",
        "Die Abbildung zeigt die ersten Zeilen des Pascalschen Dreiecks; die oberste Zeile ist Zeile 0. Prüfe die folgenden Aussagen."),
      [B("{n}. satırdaki sayıların toplamı {=if(s1 == 1, 2^n, 2*n)} olur.", "The numbers in row {n} add up to {=if(s1 == 1, 2^n, 2*n)}.", "Die Summe der Zahlen in Zeile {n} ist {=if(s1 == 1, 2^n, 2*n)}.", "s1 == 1"),
        B("{n}. satırda soldan {=r+1}. sırada {=if(s2 == 1, comb(n, r), comb(n, r)*fact(r))} sayısı vardır.", "In row {n}, position {=r+1} from the left holds the number {=if(s2 == 1, comb(n, r), comb(n, r)*fact(r))}.", "In Zeile {n} steht an Position {=r+1} von links die Zahl {=if(s2 == 1, comb(n, r), comb(n, r)*fact(r))}.", "s2 == 1"),
        B(`{n}. satırda soldan {=r+1}. sayı, {=n-1}. satırda soldan {r}. ve {=r+1}. sayıların ${sb("s3", "toplamıdır", "çarpımıdır")}.`, `Position {=r+1} of row {n} is the ${sb("s3", "sum", "product")} of positions {r} and {=r+1} of row {=n-1}.`, `Position {=r+1} der Zeile {n} ist ${sb("s3", "die Summe", "das Produkt")} der Positionen {r} und {=r+1} der Zeile {=n-1}.`, "s3 == 1")],
      L3(["{n}. satırın toplamı 2 üzeri {n} = {=2^n}.", "Soldan {=r+1}. sayı C({n}, {r}) = {=comb(n, r)}.", "Her sayı üstündeki iki sayının toplamıdır: {=comb(n-1, r-1)} + {=comb(n-1, r)} = {=comb(n, r)}."],
        ["Row {n} adds up to 2^{n} = {=2^n}.", "Position {=r+1} is C({n}, {r}) = {=comb(n, r)}.", "Each entry is the sum of the two above it: {=comb(n-1, r-1)} + {=comb(n-1, r)} = {=comb(n, r)}."],
        ["Die Summe der Zeile {n} ist 2^{n} = {=2^n}.", "Position {=r+1} ist C({n}, {r}) = {=comb(n, r)}.", "Jede Zahl ist die Summe der beiden darüber: {=comb(n-1, r-1)} + {=comb(n-1, r)} = {=comb(n, r)}."])),
    yargi({ k: { min: 3, max: 7 }, e: { min: 3, max: 8 }, n: "k + e" }, ["k + e <= 14", "k != e"],
      T("Bir kulüpte {k} kız ve {e} erkek öğrenci vardır (şekil). Aşağıdaki yargıları inceleyiniz.",
        "A club has {k} girls and {e} boys (figure). Examine the statements below.",
        "Ein Klub hat {k} Mädchen und {e} Jungen (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Kulüpten 3 kişilik bir ekip {=if(s1 == 1, comb(n, 3), n*(n-1)*(n-2))} farklı biçimde seçilebilir.", "A team of 3 can be chosen in {=if(s1 == 1, comb(n, 3), n*(n-1)*(n-2))} ways.", "Ein 3er-Team kann auf {=if(s1 == 1, comb(n, 3), n*(n-1)*(n-2))} Arten gewählt werden.", "s1 == 1"),
        B("Bir başkan ve bir yazman {=if(s2 == 1, n*(n-1), comb(n, 2))} farklı biçimde seçilebilir.", "A president and a secretary can be chosen in {=if(s2 == 1, n*(n-1), comb(n, 2))} ways.", "Vorsitz und Schriftführung können auf {=if(s2 == 1, n*(n-1), comb(n, 2))} Arten besetzt werden.", "s2 == 1"),
        B("En az bir kız bulunan 2 kişilik ekiplerin sayısı {=if(s3 == 1, comb(n, 2) - comb(e, 2), k*(n-1))} olur.", "The number of 2-person teams with at least one girl is {=if(s3 == 1, comb(n, 2) - comb(e, 2), k*(n-1))}.", "Die Anzahl der 2er-Teams mit mindestens einem Mädchen ist {=if(s3 == 1, comb(n, 2) - comb(e, 2), k*(n-1))}.", "s3 == 1")],
      L3(["Ekipte sıra önemsizdir: C({n}, 3) = {=comb(n, 3)}.", "Görevler farklıdır: {n} · {=n-1} = {=n*(n-1)}.", "Tümünden yalnız erkeklerden oluşanlar çıkar: {=comb(n, 2)} − {=comb(e, 2)} = {=comb(n, 2)-comb(e, 2)}."],
        ["Order does not matter: C({n}, 3) = {=comb(n, 3)}.", "The posts differ: {n} · {=n-1} = {=n*(n-1)}.", "Subtract all-boy pairs: {=comb(n, 2)} − {=comb(e, 2)} = {=comb(n, 2)-comb(e, 2)}."],
        ["Die Reihenfolge zählt nicht: C({n}, 3) = {=comb(n, 3)}.", "Die Ämter sind verschieden: {n} · {=n-1} = {=n*(n-1)}.", "Reine Jungenpaare abziehen: {=comb(n, 2)} − {=comb(e, 2)} = {=comb(n, 2)-comb(e, 2)}."])),
    yargi({ m: { min: 4, max: 8 }, o: "round(m / 2 - 0.25)", c: "m - o" }, [],
      T("Üzerinde 1'den {m} sayısına kadar rakamlar yazılı kartlarla üç basamaklı sayılar oluşturuluyor (şekil). Aşağıdaki yargıları inceleyiniz.",
        "Three-digit numbers are formed with cards showing the digits 1 to {m} (figure). Examine the statements below.",
        "Mit Ziffernkarten von 1 bis {m} werden dreistellige Zahlen gebildet (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Rakamları birbirinden farklı {=if(s1 == 1, m*(m-1)*(m-2), m^3)} sayı yazılabilir.", "{=if(s1 == 1, m*(m-1)*(m-2), m^3)} numbers with distinct digits can be formed.", "Es lassen sich {=if(s1 == 1, m*(m-1)*(m-2), m^3)} Zahlen mit verschiedenen Ziffern bilden.", "s1 == 1"),
        B("Rakamları farklı çift sayıların sayısı {=if(s2 == 1, o*(m-1)*(m-2), c*(m-1)*(m-2) + o)} olur.", "There are {=if(s2 == 1, o*(m-1)*(m-2), c*(m-1)*(m-2) + o)} even numbers with distinct digits.", "Es gibt {=if(s2 == 1, o*(m-1)*(m-2), c*(m-1)*(m-2) + o)} gerade Zahlen mit verschiedenen Ziffern.", "s2 == 1"),
        B("Rakam tekrarına izin verilirse {=if(s3 == 1, m^3, 3*m)} sayı yazılabilir.", "If digits may repeat, {=if(s3 == 1, m^3, 3*m)} numbers can be formed.", "Dürfen Ziffern wiederholt werden, lassen sich {=if(s3 == 1, m^3, 3*m)} Zahlen bilden.", "s3 == 1")],
      L3(["Farklı rakamlı: {m} · {=m-1} · {=m-2} = {=m*(m-1)*(m-2)}.", "Çift sayıda birler basamağına {o} seçenek: {o} · {=m-1} · {=m-2} = {=o*(m-1)*(m-2)}.", "Tekrarlı: {m} · {m} · {m} = {=m^3}."],
        ["Distinct digits: {m} · {=m-1} · {=m-2} = {=m*(m-1)*(m-2)}.", "Even: {o} choices for the units digit: {o} · {=m-1} · {=m-2} = {=o*(m-1)*(m-2)}.", "With repetition: {m} · {m} · {m} = {=m^3}."],
        ["Verschiedene Ziffern: {m} · {=m-1} · {=m-2} = {=m*(m-1)*(m-2)}.", "Gerade: {o} Möglichkeiten für die Einerstelle: {o} · {=m-1} · {=m-2} = {=o*(m-1)*(m-2)}.", "Mit Wiederholung: {m} · {m} · {m} = {=m^3}."])),
    yargi({ n: { min: 4, max: 8 } }, [],
      T("A ve B adlı iki arkadaşın da aralarında bulunduğu {n} kişi yan yana bir sıraya dizilecektir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "{n} people, among them the friends A and B, line up in a row (figure). Examine the statements below.",
        "{n} Personen, darunter die Freunde A und B, stellen sich nebeneinander auf (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Toplam {=if(s1 == 1, fact(n), n^2)} farklı diziliş vardır.", "There are {=if(s1 == 1, fact(n), n^2)} different line-ups in total.", "Insgesamt gibt es {=if(s1 == 1, fact(n), n^2)} verschiedene Aufstellungen.", "s1 == 1"),
        B("A ile B'nin yan yana olduğu diziliş sayısı {=if(s2 == 1, 2*fact(n-1), fact(n-1))} olur.", "The number of line-ups with A and B next to each other is {=if(s2 == 1, 2*fact(n-1), fact(n-1))}.", "Die Anzahl der Aufstellungen mit A und B nebeneinander ist {=if(s2 == 1, 2*fact(n-1), fact(n-1))}.", "s2 == 1"),
        B("A ile B'nin yan yana olmadığı diziliş sayısı {=if(s3 == 1, fact(n) - 2*fact(n-1), fact(n) - fact(n-1))} olur.", "The number of line-ups with A and B apart is {=if(s3 == 1, fact(n) - 2*fact(n-1), fact(n) - fact(n-1))}.", "Die Anzahl der Aufstellungen, in denen A und B nicht nebeneinander stehen, ist {=if(s3 == 1, fact(n) - 2*fact(n-1), fact(n) - fact(n-1))}.", "s3 == 1")],
      L3(["Tüm dizilişler: {n}! = {=fact(n)}.", "A ile B tek blok sayılır: {=n-1}! · 2 = {=2*fact(n-1)}.", "Yan yana olmayanlar: {=fact(n)} − {=2*fact(n-1)} = {=fact(n)-2*fact(n-1)}."],
        ["All line-ups: {n}! = {=fact(n)}.", "Treat A and B as one block: {=n-1}! · 2 = {=2*fact(n-1)}.", "Apart: {=fact(n)} − {=2*fact(n-1)} = {=fact(n)-2*fact(n-1)}."],
        ["Alle Aufstellungen: {n}! = {=fact(n)}.", "A und B als Block: {=n-1}! · 2 = {=2*fact(n-1)}.", "Getrennt: {=fact(n)} − {=2*fact(n-1)} = {=fact(n)-2*fact(n-1)}."])),
    yargi({ a: { min: 3, max: 7 }, b: { min: 3, max: 8 } }, ["a != b"],
      T("Birbirine paralel d ve e doğrularından d üzerinde {a}, e üzerinde {b} nokta işaretlenmiştir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "On the parallel lines d and e, {a} points are marked on d and {b} points on e (figure). Examine the statements below.",
        "Auf den parallelen Geraden d und e sind {a} Punkte auf d und {b} Punkte auf e markiert (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Bir ucu d'de, öteki ucu e'de olan {=if(s1 == 1, a*b, comb(a+b, 2))} doğru parçası çizilebilir.", "{=if(s1 == 1, a*b, comb(a+b, 2))} segments with one end on d and the other on e can be drawn.", "Es lassen sich {=if(s1 == 1, a*b, comb(a+b, 2))} Strecken mit je einem Endpunkt auf d und e zeichnen.", "s1 == 1"),
        B("Köşeleri bu noktalardan olan {=if(s2 == 1, a*comb(b, 2) + b*comb(a, 2), comb(a+b, 3))} üçgen çizilebilir.", "{=if(s2 == 1, a*comb(b, 2) + b*comb(a, 2), comb(a+b, 3))} triangles with vertices among these points can be drawn.", "Mit diesen Punkten als Ecken lassen sich {=if(s2 == 1, a*comb(b, 2) + b*comb(a, 2), comb(a+b, 3))} Dreiecke zeichnen.", "s2 == 1"),
        B("Bu noktaların en az ikisinden geçen farklı doğruların sayısı {=if(s3 == 1, a*b + 2, comb(a+b, 2))} olur.", "The number of different lines through at least two of these points is {=if(s3 == 1, a*b + 2, comb(a+b, 2))}.", "Die Anzahl verschiedener Geraden durch mindestens zwei dieser Punkte ist {=if(s3 == 1, a*b + 2, comb(a+b, 2))}.", "s3 == 1")],
      L3(["Her iki doğrudan birer nokta: {a} · {b} = {=a*b}.", "Üç nokta aynı doğru üzerinde olamaz: {a} · C({b}, 2) + {b} · C({a}, 2) = {=a*comb(b, 2)+b*comb(a, 2)}.", "Doğrular: {=a*b} kesen doğru ile d ve e, toplam {=a*b+2}."],
        ["One point from each line: {a} · {b} = {=a*b}.", "Three points must not be collinear: {a} · C({b}, 2) + {b} · C({a}, 2) = {=a*comb(b, 2)+b*comb(a, 2)}.", "Lines: {=a*b} crossing lines plus d and e, {=a*b+2} in total."],
        ["Je ein Punkt pro Gerade: {a} · {b} = {=a*b}.", "Drei Punkte dürfen nicht kollinear sein: {a} · C({b}, 2) + {b} · C({a}, 2) = {=a*comb(b, 2)+b*comb(a, 2)}.", "Geraden: {=a*b} Querverbindungen und d, e, insgesamt {=a*b+2}."])),
  ];
  QB.add(sekilli({ subject: "matematik", grade: 10, type: "statements", id: "mat-10-sayma-yargi", topic: "mat-olasilik", level: 2, ...SY[0], scenarios: [{}, ...SY.slice(1)] }));

  // ---------- 2) Ortak kenarlı iki üçgen ----------
  const D2R = Math.PI / 180;
  const uc = (P, ang, r) => [P[0] + r * Math.cos(ang * D2R), P[1] + r * Math.sin(ang * D2R)];
  // AB parçasının sol tarafında (ters: sağında) A'dan uzaklığı ra, B'den uzaklığı rb olan nokta
  const tepe = (A, B, ra, rb, ters) => {
    const d = Math.hypot(B[0] - A[0], B[1] - A[1]), x = (ra * ra - rb * rb + d * d) / (2 * d), y = Math.sqrt(Math.max(0, ra * ra - x * x)) * (ters ? -1 : 1), u = [(B[0] - A[0]) / d, (B[1] - A[1]) / d];
    return [A[0] + x * u[0] - y * u[1], A[1] + x * u[1] + y * u[0]];
  };
  SEKIL["mat-10-trig-iki-ucgen"] = [
    (v, f) => {
      const A = [0, 0], C = [v.c * v.k, 0], Bp = tepe(A, C, v.a * v.k, v.b * v.k), al = Math.asin(v.p1 / v.h1), de = Math.asin(v.p2 / v.h2);
      const AD = (v.c * v.k * Math.sin(al + de)) / Math.sin(de), Dp = [AD * Math.cos(al), -AD * Math.sin(al)];
      return geo(f, { A, B: Bp, C, D: Dp }, { boy: 190, cizgi: [...kenar("A", "B", "C"), ["C", "D", "ln thick"], ["A", "D", "ln thick"]], olcu: [["A", "B", v.a * v.k + " km"], ["B", "C", v.b * v.k + " km"]] });
    },
    (v, f) => {
      const AB = v.a * v.k, A = [0, 0], Bp = [AB, 0];
      const sB = v.pb / v.hb, sC = v.pc / v.hc, angB = Math.asin(sB), angC = Math.asin(sC), AC2 = (AB * sB) / sC, angA = Math.PI - angB - angC;
      const C = [AC2 * Math.cos(angA), AC2 * Math.sin(angA)], Dp = [v.b * v.k * 0.5, (-v.b * v.k * Math.sqrt(3)) / 2];
      return geo(f, { A, B: Bp, C, D: Dp }, { boy: 190, cizgi: [["A", "B"], ["A", "C"], ["B", "C"], ["A", "D"], ["B", "D"]], olcu: [["A", "C", Math.round(AC2) + " m"], ["A", "D", v.b * v.k + " m", undefined, 0.68]] });
    },
    (v, f) => {
      const c = v.c * v.k, A = [0, 0], C = [c, 0], Bp = tepe(A, C, v.a * v.k, v.b * v.k), Dp = tepe(A, C, v.e * v.k, v.g * v.k, true);
      return geo(f, { A, B: Bp, C, D: Dp }, { boy: 190, cizgi: [...kenar("A", "B", "C"), ["C", "D", "ln thick"], ["A", "D", "ln thick"], ["A", "C", "dash"]],
        olcu: [["A", "B", v.a * v.k + " m"], ["B", "C", v.b * v.k + " m"], ["A", "D", v.e * v.k + " m"], ["D", "C", v.g * v.k + " m"]] });
    },
    (v, f) => {
      const c = v.c * v.k, al = Math.asin(v.pa / v.ha), AT = v.t * v.k, A = [0, 0], Bp = [c, 0], Tt = [AT * Math.cos(al), AT * Math.sin(al)];
      return geo(f, { A, B: Bp, T: Tt, H: [Tt[0], 0] }, { boy: 150, ek: 12, cizgi: [["A", "B"], ["A", "T"], ["B", "T"], ["T", "H", "dash"]], dik: [["H", "T", "B"]], yon: { H: [0, 0.9] },
        olcu: [["A", "B", c + " m", [0, 2.4]]] });
    },
    (v, f) => {
      const m = v.m * v.k, A = [0, 0], Bp = [0, m], C = uc(Bp, 30, v.b1 * v.k), Dp = uc(Bp, 30, v.b2 * v.k);
      return geo(f, { A, B: Bp, C, D: Dp }, { boy: 170, cizgi: [["A", "B"], ["B", "D"], ["A", "C", "ln"], ["A", "D", "dash"]], yon: { C: [-0.5, -0.9] },
        olcu: [["A", "B", m + " dm", [-1, 0]]] });
    },
  ];
  const TI = [
    K({ i: { min: 1, max: 6 }, a: "pick(i, 3, 7, 5, 11, 16, 8)", b: "pick(i, 5, 8, 16, 24, 39, 7)", c: "pick(i, 7, 13, 19, 31, 49, 13)", j: { min: 1, max: 5 }, p1: "pick(j, 3, 4, 1, 3, 4)", h1: "pick(j, 5, 5, 2, 5, 5)", p2: "pick(j, 4, 3, 4, 1, 1)", h2: "pick(j, 5, 5, 5, 2, 2)", k: { values: [1, 2, 3] },
      x: "c * k * p1 * h2 / (h1 * p2)", d1: "c * k * p2 * h1 / (h2 * p1)", d2: "(a + b) * k * p1 * h2 / (h1 * p2)", d3: "c * k * p1 / h1", d4: "c * k" }, ["c * k <= 80", "(a*a + b*b + a*b) == c*c"],
      T("Bir gemi A limanından B adasına {=a*k} km, oradan C adasına {=b*k} km gidiyor; m(ABC) = 120°'dir. Kaptan C adasından D fenerini görüyor: sin(m(CAD)) = {p1}/{h1}, sin(m(ADC)) = {p2}/{h2} ve CAD ile ADC açıları dardır (şekil). |CD| kaç km'dir?",
        "A ship sails {=a*k} km from port A to island B and then {=b*k} km to island C, with m(ABC) = 120°. From C the captain sees lighthouse D: sin(m(CAD)) = {p1}/{h1}, sin(m(ADC)) = {p2}/{h2}, both angles acute (figure). What is |CD| in km?",
        "Ein Schiff fährt {=a*k} km von Hafen A zur Insel B und dann {=b*k} km zur Insel C, wobei m(ABC) = 120° ist. Von C sieht der Kapitän den Leuchtturm D: sin(m(CAD)) = {p1}/{h1}, sin(m(ADC)) = {p2}/{h2}, beide Winkel spitz (Abbildung). Wie lang ist |CD| in km?"),
      L3(["ABC'de kosinüs teoremi: |AC|² = {=a*k}² + {=b*k}² + {=a*k} · {=b*k}, |AC| = {=c*k} km.", "ACD'de sinüs teoremi: |CD| / {p1}/{h1} = |AC| / {p2}/{h2}.", "|CD| = {=c*k} · {p1}/{h1} ÷ {p2}/{h2} = {=x:k} km."],
        ["Cosine rule in ABC: |AC|² = {=a*k}² + {=b*k}² + {=a*k} · {=b*k}, |AC| = {=c*k} km.", "Sine rule in ACD: |CD| / {p1}/{h1} = |AC| / {p2}/{h2}.", "|CD| = {=c*k} · {p1}/{h1} ÷ {p2}/{h2} = {=x:k} km."],
        ["Kosinussatz in ABC: |AC|² = {=a*k}² + {=b*k}² + {=a*k} · {=b*k}, |AC| = {=c*k} km.", "Sinussatz in ACD: |CD| / {p1}/{h1} = |AC| / {p2}/{h2}.", "|CD| = {=c*k} · {p1}/{h1} ÷ {p2}/{h2} = {=x:k} km."]), { unit: "km", kesir: true }),
    K({ i: { min: 1, max: 6 }, a: "pick(i, 8, 8, 15, 15, 21, 21)", b: "pick(i, 3, 5, 8, 7, 5, 16)", c: "pick(i, 7, 7, 13, 13, 19, 19)", j: { min: 1, max: 4 }, pc: "pick(j, 4, 3, 1, 3)", hc: "pick(j, 5, 5, 2, 5)", pb: "pick(j, 3, 4, 3, 1)", hb: "pick(j, 5, 5, 5, 2)", k: { values: [5, 10, 15, 20, 25] },
      AB: "a * k", AC: "a * k * pb * hc / (hb * pc)", x: "c * k", d1: "(a - b) * k", d2: "(a + b) * k", d3: "sqrt(a * a + b * b) * k", d4: "a * k" }, ["round(AC) == AC", "AC <= 800", "a * a + b * b - a * b == c * c"],
      T("Irmağın iki yanındaki köprü ayakları A ve B arasındaki uzaklığı bulmak için |AC| = {AC} m ölçülüyor; sin(m(ACB)) = {pc}/{hc}, sin(m(ABC)) = {pb}/{hb} ve iki açı da dardır. A noktasından {=b*k} m uzaktaki D direği için m(BAD) = 60°'dir (şekil). |BD| kaç m'dir?",
        "To find the distance between bridge piers A and B across a river, |AC| = {AC} m is measured; sin(m(ACB)) = {pc}/{hc}, sin(m(ABC)) = {pb}/{hb}, both acute. A mast D is {=b*k} m from A with m(BAD) = 60° (figure). What is |BD| in m?",
        "Um den Abstand der Brückenpfeiler A und B über einem Fluss zu bestimmen, misst man |AC| = {AC} m; sin(m(ACB)) = {pc}/{hc}, sin(m(ABC)) = {pb}/{hb}, beide spitz. Ein Mast D steht {=b*k} m von A, mit m(BAD) = 60° (Abbildung). Wie lang ist |BD| in m?"),
      L3(["ABC'de sinüs teoremi: |AB| = |AC| · sin C ÷ sin B = {AC} · {pc}/{hc} ÷ {pb}/{hb} = {AB} m.", "ABD'de kosinüs teoremi: |BD|² = {AB}² + {=b*k}² − {AB} · {=b*k}.", "|BD| = {x} m."],
        ["Sine rule in ABC: |AB| = |AC| · sin C ÷ sin B = {AC} · {pc}/{hc} ÷ {pb}/{hb} = {AB} m.", "Cosine rule in ABD: |BD|² = {AB}² + {=b*k}² − {AB} · {=b*k}.", "|BD| = {x} m."],
        ["Sinussatz in ABC: |AB| = |AC| · sin C ÷ sin B = {AC} · {pc}/{hc} ÷ {pb}/{hb} = {AB} m.", "Kosinussatz in ABD: |BD|² = {AB}² + {=b*k}² − {AB} · {=b*k}.", "|BD| = {x} m."]), { unit: "m" }),
    K({ i: { min: 1, max: 6 }, a: "pick(i, 8, 3, 8, 15, 8, 7)", b: "pick(i, 15, 8, 15, 7, 5, 15)", c: "pick(i, 13, 7, 13, 13, 7, 13)", e: "pick(i, 15, 8, 20, 13, 8, 15)", g: "pick(i, 14, 9, 21, 10, 9, 14)", k: { min: 2, max: 8 },
      x: "(e * e + g * g - c * c) / (2 * e * g)", d1: "(e * e + g * g - c * c) / (e * g)", d2: "(e * e + c * c - g * g) / (2 * e * c)", d3: "(g * g + c * c - e * e) / (2 * g * c)", d4: "1 / 2" }, ["a * a + b * b - a * b == c * c"],
      T("ABCD biçimindeki bir arsada |AB| = {=a*k} m, |BC| = {=b*k} m, m(ABC) = 60°, |AD| = {=e*k} m ve |DC| = {=g*k} m'dir (şekil). cos(m(ADC)) kaçtır?",
        "A plot ABCD has |AB| = {=a*k} m, |BC| = {=b*k} m, m(ABC) = 60°, |AD| = {=e*k} m and |DC| = {=g*k} m (figure). What is cos(m(ADC))?",
        "Ein Grundstück ABCD hat |AB| = {=a*k} m, |BC| = {=b*k} m, m(ABC) = 60°, |AD| = {=e*k} m und |DC| = {=g*k} m (Abbildung). Wie groß ist cos(m(ADC))?"),
      L3(["ABC'de: |AC|² = {=a*k}² + {=b*k}² − {=a*k} · {=b*k}, |AC| = {=c*k} m.", "ADC'de: cos D = ({=e*k}² + {=g*k}² − {=c*k}²) ÷ (2 · {=e*k} · {=g*k}).", "cos D = {=x:k}."],
        ["In ABC: |AC|² = {=a*k}² + {=b*k}² − {=a*k} · {=b*k}, |AC| = {=c*k} m.", "In ADC: cos D = ({=e*k}² + {=g*k}² − {=c*k}²) ÷ (2 · {=e*k} · {=g*k}).", "cos D = {=x:k}."],
        ["In ABC: |AC|² = {=a*k}² + {=b*k}² − {=a*k} · {=b*k}, |AC| = {=c*k} m.", "In ADC: cos D = ({=e*k}² + {=g*k}² − {=c*k}²) ÷ (2 · {=e*k} · {=g*k}).", "cos D = {=x:k}."]), { kesir: true }),
    K({ i: { min: 1, max: 4 }, pa: "pick(i, 3, 4, 3, 4)", ha: "5", pb: "pick(i, 5, 5, 12, 12)", pg: "pick(i, 56, 63, 63, 56)", c: "pick(i, 56, 63, 63, 56)", t: "pick(i, 25, 25, 60, 60)", h: "pick(i, 15, 20, 36, 48)", k: { min: 1, max: 6 },
      x: "h * k", d1: "t * k", d2: "c * k * pa / ha", d3: "c * k * pb / 13", d4: "t * k * pb / 13" }, [],
      T("Yerdeki A ve B noktaları arasında {=c*k} m vardır; bu noktaların üzerindeki T balonu için sin(m(TAB)) = {pa}/{ha}, sin(m(TBA)) = {pb}/13 ve sin(m(ATB)) = {pg}/65 olarak ölçülüyor; TAB ve TBA açıları dardır (şekil). Balonun yerden yüksekliği kaç m'dir?",
        "Points A and B on the ground are {=c*k} m apart; for balloon T above them sin(m(TAB)) = {pa}/{ha}, sin(m(TBA)) = {pb}/13 and sin(m(ATB)) = {pg}/65, with angles TAB and TBA acute (figure). How high is the balloon, in m?",
        "Die Bodenpunkte A und B sind {=c*k} m voneinander entfernt; für den Ballon T darüber gilt sin(m(TAB)) = {pa}/{ha}, sin(m(TBA)) = {pb}/13 und sin(m(ATB)) = {pg}/65; TAB und TBA sind spitz (Abbildung). Wie hoch ist der Ballon in m?"),
      L3(["ABT'de sinüs teoremi: |AT| = {=c*k} · {pb}/13 ÷ {pg}/65 = {=t*k} m.", "A'dan balonun izdüşümüne dik üçgen kurulur: yükseklik = |AT| · sin A.", "h = {=t*k} · {pa}/{ha} = {x} m."],
        ["Sine rule in ABT: |AT| = {=c*k} · {pb}/13 ÷ {pg}/65 = {=t*k} m.", "Right triangle from A to the point under the balloon: height = |AT| · sin A.", "h = {=t*k} · {pa}/{ha} = {x} m."],
        ["Sinussatz in ABT: |AT| = {=c*k} · {pb}/13 ÷ {pg}/65 = {=t*k} m.", "Rechtwinkliges Dreieck von A zum Fußpunkt: Höhe = |AT| · sin A.", "h = {=t*k} · {pa}/{ha} = {x} m."]), { unit: "m" }),
    K({ i: { min: 1, max: 5 }, m: "pick(i, 15, 21, 24, 16, 15)", b1: "pick(i, 25, 24, 11, 5, 9)", c1: "pick(i, 35, 39, 31, 19, 21)", b2: "pick(i, 48, 35, 40, 39, 25)", c2: "pick(i, 57, 49, 56, 49, 35)", k: { min: 1, max: 6 },
      x: "(c2 - c1) * k", d1: "(b2 - b1) * k", d2: "c2 * k", d3: "c1 * k", d4: "(sqrt(m * m + b2 * b2) - sqrt(m * m + b1 * b1)) * k" }, ["m * m + b1 * b1 + m * b1 == c1 * c1", "m * m + b2 * b2 + m * b2 == c2 * c2"],
      T("Bir vinçte dikey direğin boyu |AB| = {=m*k} dm, kol ile direk arasındaki açı m(ABC) = 120°'dir. Teleskopik kol |BC| = {=b1*k} dm iken A'dan C ucuna halat gergindir; kol aynı doğrultuda |BD| = {=b2*k} dm olacak biçimde uzatılıyor (şekil). Halat kaç dm uzatılmalıdır?",
        "A crane has an upright mast |AB| = {=m*k} dm and the boom makes m(ABC) = 120° with it. With the telescopic boom |BC| = {=b1*k} dm a taut cable runs from A to C; the boom is then extended along the same line to |BD| = {=b2*k} dm (figure). By how many dm must the cable be lengthened?",
        "Ein Kran hat einen senkrechten Mast |AB| = {=m*k} dm, der Ausleger bildet mit ihm m(ABC) = 120°. Bei |BC| = {=b1*k} dm spannt ein Seil von A nach C; der Ausleger wird in gleicher Richtung auf |BD| = {=b2*k} dm verlängert (Abbildung). Um wie viele dm muss das Seil verlängert werden?"),
      L3(["|AC|² = {=m*k}² + {=b1*k}² + {=m*k} · {=b1*k}, |AC| = {=c1*k} dm.", "|AD|² = {=m*k}² + {=b2*k}² + {=m*k} · {=b2*k}, |AD| = {=c2*k} dm.", "Uzatma = {=c2*k} − {=c1*k} = {x} dm."],
        ["|AC|² = {=m*k}² + {=b1*k}² + {=m*k} · {=b1*k}, |AC| = {=c1*k} dm.", "|AD|² = {=m*k}² + {=b2*k}² + {=m*k} · {=b2*k}, |AD| = {=c2*k} dm.", "Extension = {=c2*k} − {=c1*k} = {x} dm."],
        ["|AC|² = {=m*k}² + {=b1*k}² + {=m*k} · {=b1*k}, |AC| = {=c1*k} dm.", "|AD|² = {=m*k}² + {=b2*k}² + {=m*k} · {=b2*k}, |AD| = {=c2*k} dm.", "Verlängerung = {=c2*k} − {=c1*k} = {x} dm."]), { unit: "dm" }),
  ];
  QB.add(sekilli({ subject: "matematik", grade: 10, id: "mat-10-trig-iki-ucgen", topic: "mat-trigonometri", level: 3, ...TI[0], scenarios: [{}, ...TI.slice(1)] }));

  // ---------- 3) Serpme grafiği yargıları ----------
  // noktalar: (x0 + dx·(i−1), y_i), i = 1…8
  const serpme = (f, o) => {
    // noktalar küçük ızgara çizgilerinin üzerindedir; eksende her "ad" birimde bir sayı yazar
    const ys = o.ys, ymax = Math.ceil((Math.max(...ys) + 1) / o.ad) * o.ad, s = f.svg(320, 250), X = (i) => 46 + i * 32, Y = (y) => 212 - (y / ymax) * 180;
    for (let y = 0; y <= ymax; y += o.ince) s.add(f.line(40, Y(y), 302, Y(y), "grid"));
    for (let y = 0; y <= ymax; y += o.ad) s.add(f.line(36, Y(y), 40, Y(y), "thin"), f.text(33, Y(y), String(y), { size: 10, a: "end" }));
    s.add(f.arrow(40, 212, 310, 212, "thin", 7), f.arrow(40, 212, 40, 22, "thin", 7));
    ys.forEach((y, i) => { s.add(f.line(X(i), 212, X(i), 216, "thin"), f.text(X(i), 225, String(o.x0 + o.dx * i), { size: 10 }), f.circle(X(i), Y(y), 3.5, "dot")); });
    s.add(f.text(8, 10, o.yl, { size: 11, a: "start" }), f.text(172, 242, o.xl, { size: 11 }));
    return s;
  };
  const pts = (v) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => v["y" + i]);
  SEKIL["mat-10-veri-yargi-iki"] = [
    (v, f) => serpme(f, { ys: pts(v), ad: 10, ince: 5, x0: 1, dx: 1, xl: L(f, "günlük çalışma (saat)", "daily study (hours)", "Lernzeit pro Tag (h)"), yl: L(f, "puan", "score", "Punkte") }),
    (v, f) => serpme(f, { ys: pts(v), ad: 10, ince: 5, x0: 2, dx: 2, xl: L(f, "araç yaşı (yıl)", "car age (years)", "Alter (Jahre)"), yl: L(f, "fiyat (10 bin TL)", "price (10 000 TL)", "Preis (10 000 TL)") }),
    (v, f) => serpme(f, { ys: pts(v), ad: 5, ince: 1, x0: 20, dx: 5, xl: L(f, "satılan dondurma (adet)", "ice creams sold", "verkaufte Eis"), yl: L(f, "güneş yanığı başvurusu", "sunburn cases", "Sonnenbrandfälle") }),
    (v, f) => serpme(f, { ys: pts(v), ad: 4, ince: 2, x0: 0, dx: 2, xl: L(f, "dış sıcaklık (°C)", "outdoor temperature (°C)", "Außentemperatur (°C)"), yl: L(f, "doğal gaz (m³)", "gas (m³)", "Gas (m³)") }),
    (v, f) => serpme(f, { ys: pts(v), ad: 10, ince: 5, x0: 36, dx: 1, xl: L(f, "ayakkabı numarası", "shoe size", "Schuhgröße"), yl: L(f, "matematik puanı ÷ 2", "maths score ÷ 2", "Mathepunkte ÷ 2") }),
  ];
  // taban[i] + sapma ∈ {−s, 0, s}
  const ver = (taban, s) => Object.fromEntries(taban.map((t, i) => ["y" + (i + 1), { values: [t - s, t, t + s] }]));
  const sayi = (T0, ilk) => [1, 2, 3, 4].map((i) => `if(y${ilk + i - 1} >= ${T0}, 1, 0)`).join(" + ");
  const YANLIS = "if(say == 4, say - 1, say + 1)";
  const son = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");
  const VY = [
    yargi({ ...ver([30, 40, 45, 55, 60, 70, 70, 85], 5), say: sayi(60, 5) }, ["say > 0"],
      son("Sekiz öğrencinin günlük çalışma süreleri ile deneme puanları serpme grafiğinde verilmiştir (yatay eksen: saat).",
        "A scatter plot shows the daily study time and test score of eight students.", "Ein Streudiagramm zeigt die tägliche Lernzeit und die Testpunkte von acht Schülern."),
      [B(`Çalışma süresi ile puan arasında ${sb("s1", "pozitif", "negatif")} yönlü bir ilişki vardır.`, `There is a ${sb("s1", "positive", "negative")} association between study time and score.`, `Zwischen Lernzeit und Punkten besteht ein ${sb("s1", "positiver", "negativer")} Zusammenhang.`, "s1 == 1"),
        B(`Günde 5 saat ve daha çok çalışanlardan puanı 60 ya da daha yüksek olanların oranı {=if(s2 == 1, say, ${YANLIS})/4:k} olur.`, `Among those studying 5 hours or more, the fraction scoring at least 60 is {=if(s2 == 1, say, ${YANLIS})/4:k}.`, `Unter den Personen mit mindestens 5 Lernstunden ist der Anteil mit mindestens 60 Punkten {=if(s2 == 1, say, ${YANLIS})/4:k}.`, "s2 == 1"),
        B(`Bu grafik, puan artışının tek nedeninin çalışma süresi olduğunu ${sb("s3", "kanıtlamaz", "kanıtlar")}.`, `This plot ${sb("s3", "does not prove", "proves")} that study time is the only cause of higher scores.`, `Das Diagramm ${sb("s3", "beweist nicht", "beweist")}, dass die Lernzeit die einzige Ursache höherer Punkte ist.`, "s3 == 1")],
      L3(["Süre arttıkça puan artma eğiliminde: ilişki pozitiftir.", "5, 6, 7, 8 saat çalışan 4 öğrenciden {say} tanesinin puanı en az 60'tır: {=say/4:k}.", "Birlikte değişim neden-sonuç kanıtı değildir."],
        ["Scores tend to rise with study time: positive association.", "Of the 4 students with 5 to 8 hours, {say} score at least 60: {=say/4:k}.", "Association is not proof of causation."],
        ["Mit mehr Lernzeit steigen die Punkte tendenziell: positiv.", "Von den 4 mit 5 bis 8 Stunden haben {say} mindestens 60: {=say/4:k}.", "Ein Zusammenhang beweist keine Ursache."])),
    yargi({ ...ver([80, 70, 60, 50, 40, 35, 30, 70], 5), say: sayi(40, 1) }, ["say > 0", "y8 > y6", "y8 > y7"],
      son("Bir galerideki sekiz aracın yaşı ile fiyatı serpme grafiğinde verilmiştir; en yaşlı araç bir klasik otomobildir.",
        "A scatter plot shows age and price of eight cars at a dealer; the oldest one is a classic car.", "Ein Streudiagramm zeigt Alter und Preis von acht Autos eines Händlers; das älteste ist ein Oldtimer."),
      [B(`Klasik otomobil dışındaki araçlarda yaş ile fiyat arasında ${sb("s1", "negatif", "pozitif")} yönlü bir ilişki vardır.`, `Apart from the classic car, age and price are ${sb("s1", "negatively", "positively")} associated.`, `Abgesehen vom Oldtimer besteht zwischen Alter und Preis ein ${sb("s1", "negativer", "positiver")} Zusammenhang.`, "s1 == 1"),
        B(`Yaşı 8 ve daha küçük olan araçlardan fiyatı en az 40 olanların oranı {=if(s2 == 1, say, ${YANLIS})/4:k} olur.`, `Among cars aged 8 years or less, the fraction priced at least 40 is {=if(s2 == 1, say, ${YANLIS})/4:k}.`, `Unter den höchstens 8 Jahre alten Autos ist der Anteil mit Preis mindestens 40 gleich {=if(s2 == 1, say, ${YANLIS})/4:k}.`, "s2 == 1"),
        B(`Genel eğilime uymayan uç değer, ${sb("s3", "en yaşlı", "en yeni")} araca aittir.`, `The outlier that does not follow the trend belongs to the ${sb("s3", "oldest", "newest")} car.`, `Der Ausreißer gehört zum ${sb("s3", "ältesten", "neuesten")} Auto.`, "s3 == 1")],
      L3(["İlk yedi araçta yaş arttıkça fiyat düşer: negatif ilişki.", "2, 4, 6, 8 yaşındaki 4 araçtan {say} tanesinin fiyatı en az 40'tır: {=say/4:k}.", "Klasik araç en yaşlı olduğu hâlde fiyatı yüksektir: uç değerdir."],
        ["Among the first seven cars price falls with age: negative.", "Of the 4 cars aged 2 to 8 years, {say} cost at least 40: {=say/4:k}.", "The classic car is oldest yet expensive: it is the outlier."],
        ["Bei den ersten sieben Autos sinkt der Preis mit dem Alter: negativ.", "Von den 4 Autos mit 2 bis 8 Jahren kosten {say} mindestens 40: {=say/4:k}.", "Der Oldtimer ist am ältesten und doch teuer: Ausreißer."])),
    yargi({ ...ver([4, 7, 8, 12, 13, 17, 18, 22], 1), say: sayi(15, 5) }, ["say > 0"],
      son("Bir sahil kasabasında sekiz günde satılan dondurma sayısı ile güneş yanığı nedeniyle sağlık merkezine yapılan başvuru sayısı serpme grafiğinde verilmiştir.",
        "A scatter plot shows, for eight days in a seaside town, ice creams sold and sunburn cases at the health centre.", "Ein Streudiagramm zeigt für acht Tage in einem Küstenort verkaufte Eis und Sonnenbrandfälle."),
      [B(`Dondurma satışı arttıkça başvuru sayısı ${sb("s1", "artma", "azalma")} eğilimindedir.`, `As ice cream sales rise, the number of cases tends to ${sb("s1", "rise", "fall")}.`, `Mit steigendem Eisverkauf ${sb("s1", "steigt", "sinkt")} die Fallzahl tendenziell.`, "s1 == 1"),
        B(`40 ve daha çok dondurma satılan günlerin {=if(s2 == 1, say, ${YANLIS})/4:k} kadarında başvuru sayısı en az 15'tir.`, `On days with at least 40 ice creams, the share with at least 15 cases is {=if(s2 == 1, say, ${YANLIS})/4:k}.`, `An Tagen mit mindestens 40 Eis ist der Anteil mit mindestens 15 Fällen {=if(s2 == 1, say, ${YANLIS})/4:k}.`, "s2 == 1"),
        B(`Bu grafik, dondurma yemenin güneş yanığına yol açtığını ${sb("s3", "göstermez; iki sayı sıcak havada birlikte artmış olabilir", "kanıtlar; iki sayı birlikte artmaktadır")}.`, `This plot ${sb("s3", "does not show that eating ice cream causes sunburn; hot weather may raise both", "proves that eating ice cream causes sunburn because both rise together")}.`, `Das Diagramm ${sb("s3", "zeigt nicht, dass Eis Sonnenbrand verursacht; heißes Wetter kann beides erhöhen", "beweist, dass Eis Sonnenbrand verursacht, weil beides zugleich steigt")}.`, "s3 == 1")],
      L3(["Satış arttıkça başvuru artar: pozitif ilişki.", "40, 45, 50, 55 satışlı 4 günün {say} tanesinde başvuru en az 15'tir: {=say/4:k}.", "Üçüncü bir değişken (sıcaklık) iki sayıyı da artırabilir."],
        ["Cases rise with sales: positive association.", "Of the 4 days with 40 to 55 sales, {say} have at least 15 cases: {=say/4:k}.", "A third variable (temperature) may raise both."],
        ["Mit den Verkäufen steigen die Fälle: positiv.", "Von den 4 Tagen mit 40 bis 55 Verkäufen haben {say} mindestens 15 Fälle: {=say/4:k}.", "Eine dritte Größe (Temperatur) kann beides erhöhen."])),
    yargi({ ...ver([24, 22, 20, 18, 14, 12, 10, 8], 2), say: sayi(18, 1), t1: "(y1 + y2 + y3 + y4) / 4", t2: "(y5 + y6 + y7 + y8) / 4" }, ["say > 0"],
      son("Bir evde sekiz kış gününde dış sıcaklık ile harcanan doğal gaz miktarı serpme grafiğinde verilmiştir.",
        "A scatter plot shows outdoor temperature and gas use of a house on eight winter days.", "Ein Streudiagramm zeigt Außentemperatur und Gasverbrauch eines Hauses an acht Wintertagen."),
      [B(`Sıcaklık ile gaz tüketimi arasında ${sb("s1", "negatif", "pozitif")} yönlü bir ilişki vardır.`, `Temperature and gas use are ${sb("s1", "negatively", "positively")} associated.`, `Temperatur und Gasverbrauch hängen ${sb("s1", "negativ", "positiv")} zusammen.`, "s1 == 1"),
        B(`Sıcaklığı 6 °C ve daha düşük olan günlerin {=if(s2 == 1, say, ${YANLIS})/4:k} kadarında tüketim en az 18 m³'tür.`, `On days at 6 °C or colder, the share using at least 18 m³ is {=if(s2 == 1, say, ${YANLIS})/4:k}.`, `An Tagen mit höchstens 6 °C ist der Anteil mit mindestens 18 m³ gleich {=if(s2 == 1, say, ${YANLIS})/4:k}.`, "s2 == 1"),
        B("En soğuk dört günün ortalama tüketimi, öteki dört günün ortalamasından {=if(s3 == 1, t1 - t2, t1 - t2 + 3)} m³ fazladır.", "The mean use on the four coldest days exceeds that of the other four by {=if(s3 == 1, t1 - t2, t1 - t2 + 3)} m³.", "Der Mittelwert der vier kältesten Tage liegt um {=if(s3 == 1, t1 - t2, t1 - t2 + 3)} m³ über dem der anderen vier.", "s3 == 1")],
      L3(["Sıcaklık arttıkça tüketim azalır: negatif ilişki.", "0, 2, 4, 6 °C olan 4 günden {say} tanesinde tüketim en az 18 m³'tür: {=say/4:k}.", "Ortalamalar {=t1} ve {=t2}; fark {=t1-t2} m³."],
        ["Gas use falls as temperature rises: negative.", "Of the 4 days at 0 to 6 °C, {say} use at least 18 m³: {=say/4:k}.", "Means {=t1} and {=t2}; difference {=t1-t2} m³."],
        ["Mit steigender Temperatur sinkt der Verbrauch: negativ.", "Von den 4 Tagen mit 0 bis 6 °C verbrauchen {say} mindestens 18 m³: {=say/4:k}.", "Mittelwerte {=t1} und {=t2}; Differenz {=t1-t2} m³."])),
    yargi({ ...ver([40, 25, 45, 35, 30, 45, 25, 40], 5), say: sayi(35, 5), R: "max(y1, max(y2, max(y3, max(y4, max(y5, max(y6, max(y7, y8))))))) - min(y1, min(y2, min(y3, min(y4, min(y5, min(y6, min(y7, y8)))))))" }, ["say > 0", "abs(7*y8 + 5*y7 + 3*y6 + y5 - y4 - 3*y3 - 5*y2 - 7*y1) <= 60"],
      son("Sekiz öğrencinin ayakkabı numarası ile matematik puanının yarısı serpme grafiğinde verilmiştir.",
        "A scatter plot shows shoe size and half the maths score of eight students.", "Ein Streudiagramm zeigt Schuhgröße und halbe Mathepunkte von acht Schülern."),
      [B(`Ayakkabı numarası ile puan arasında belirgin bir doğrusal ilişki ${sb("s1", "yoktur", "vardır")}.`, `There is ${sb("s1", "no clear", "a clear")} linear association between shoe size and score.`, `Zwischen Schuhgröße und Punkten besteht ${sb("s1", "kein deutlicher", "ein deutlicher")} linearer Zusammenhang.`, "s1 == 1"),
        B(`Numarası 40 ve daha büyük olan öğrencilerden grafikteki değeri en az 35 olanların oranı {=if(s2 == 1, say, ${YANLIS})/4:k} olur.`, `Among students with size 40 or more, the fraction with a plotted value of at least 35 is {=if(s2 == 1, say, ${YANLIS})/4:k}.`, `Unter den Schülern ab Größe 40 ist der Anteil mit einem Wert von mindestens 35 gleich {=if(s2 == 1, say, ${YANLIS})/4:k}.`, "s2 == 1"),
        B("Grafikte gösterilen değerlerin açıklığı {=if(s3 == 1, R, R + 4)} olur.", "The range of the plotted values is {=if(s3 == 1, R, R + 4)}.", "Die Spannweite der dargestellten Werte ist {=if(s3 == 1, R, R + 4)}.", "s3 == 1")],
      L3(["Noktalar belirli bir doğru çevresinde toplanmıyor: belirgin ilişki yok.", "40–43 numaralı 4 öğrenciden {say} tanesinin değeri en az 35'tir: {=say/4:k}.", "Açıklık = en büyük − en küçük = {R}."],
        ["The points do not cluster around a line: no clear association.", "Of the 4 students with sizes 40 to 43, {say} have at least 35: {=say/4:k}.", "Range = largest − smallest = {R}."],
        ["Die Punkte liegen nicht um eine Gerade: kein deutlicher Zusammenhang.", "Von den 4 mit Größe 40 bis 43 haben {say} mindestens 35: {=say/4:k}.", "Spannweite = größter − kleinster Wert = {R}."])),
  ];
  QB.add(sekilli({ subject: "matematik", grade: 10, type: "statements", id: "mat-10-veri-yargi-iki", topic: "mat-veri", level: 2, ...VY[0], scenarios: [{}, ...VY.slice(1)] }));
})();
