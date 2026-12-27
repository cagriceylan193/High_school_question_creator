// MATEMATİK · 10. sınıf (Maarif MAT.10.5 sayma stratejileri ve faktöriyel; MAT.10.1 iç teğet çember):
// içerme-dışarma ile bölünebilen sayıları ve grupları sayma, sıralama sayısını faktöriyelle yazma ve sadeleştirme,
// üçgenin iç teğet çemberinde teğet uzunlukları ve iç teğet çemberin yarıçapı (şekilli). Kalıplar 10. sınıfta çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-icerme-faktoriyel-teget.js sayıları tek tek dolaşıp sayar,
// sıralamaları üretip sayar, üçgeni koordinatla kurup iç teğet çemberin merkezini ve değme noktalarını hesaplar.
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

  const venn = (f, sol, sag, o) => {
    const s = f.svg(310, 190);
    s.add(f.rect(20, 14, 270, 160, "thin"), f.circle(125, 95, 58, "liq"), f.circle(185, 95, 58, "liq2"), f.circle(125, 95, 58, "thin"), f.circle(185, 95, 58, "thin"));
    s.add(f.text(100, 31, sol, { size: 12, cls: "b", halo: true }), f.text(210, 31, sag, { size: 12, cls: "b", halo: true }));
    if (o && o.not) s.add(f.text(155, 186, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const ucgenIc = (f, a, b, c, o) => {
    // A = (0, 0), B = (c, 0), C yukarıda; kenarlar a = |BC|, b = |CA|, c = |AB|
    const cx = (b * b + c * c - a * a) / (2 * c), cy = Math.sqrt(Math.max(0, b * b - cx * cx)), P = [[0, 0], [c, 0], [cx, cy]];
    const xs = P.map((p) => p[0]), sc = Math.min(240 / (Math.max(...xs) - Math.min(...xs)), 150 / cy), mx = Math.min(...xs);
    const Q = P.map(([x, y]) => [35 + (x - mx) * sc, 175 - y * sc]), s = f.svg(310, 220), per = a + b + c;
    const I = [(a * Q[0][0] + b * Q[1][0] + c * Q[2][0]) / per, (a * Q[0][1] + b * Q[1][1] + c * Q[2][1]) / per];
    const sy = per / 2, r = (Math.sqrt(sy * (sy - a) * (sy - b) * (sy - c)) / sy) * sc;
    s.add(f.poly(Q, "liq"), f.poly(Q, "thin"), f.circle(I[0], I[1], r, "ln"));
    const tA = (sy - a) * sc, D = [Q[0][0] + tA, Q[0][1]];
    s.add(f.dot(D[0], D[1], 3));
    [["A", -10, 14], ["B", 10, 14], ["C", 0, -10]].forEach(([t, dx, dy], i) => s.add(f.text(Q[i][0] + dx, Q[i][1] + dy, t, { size: 12, cls: "b" })));
    s.add(f.text(D[0], D[1] + 16, "D", { size: 12, cls: "b" }));
    const G = [(Q[0][0] + Q[1][0] + Q[2][0]) / 3, (Q[0][1] + Q[1][1] + Q[2][1]) / 3];
    (o.et || []).forEach(([i, t]) => { const p = Q[i], q = Q[(i + 1) % 3], M = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], n = Math.hypot(M[0] - G[0], M[1] - G[1]) || 1; s.add(f.text(M[0] + ((M[0] - G[0]) / n) * 16, M[1] + ((M[1] - G[1]) / n) * 16 + 4, t, { size: 12, halo: true })); });
    if (o.r) s.add(f.line(I[0], I[1], I[0], Q[0][1], "dash"), f.text(I[0] + 6, (I[1] + Q[0][1]) / 2 + 4, o.r, { size: 11, a: "start", halo: true }));
    if (o.not) s.add(f.text(155, 214, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const disTeget = (f, t) => {
    const s = f.svg(310, 200), O = [205, 100], R = 48, P = [40, 100], d = O[0] - P[0], al = Math.asin(R / d), L = Math.sqrt(d * d - R * R);
    const A = [P[0] + L * Math.cos(al), P[1] - L * Math.sin(al)], B = [P[0] + L * Math.cos(al), P[1] + L * Math.sin(al)], T = [O[0] - R, O[1]];
    const kes = (U) => { const k = (T[0] - P[0]) / (U[0] - P[0]); return [T[0], P[1] + (U[1] - P[1]) * k]; }, D = kes(A), E = kes(B);
    s.add(f.circle(O[0], O[1], R, "ln"), f.line(P[0], P[1], A[0] + 30 * Math.cos(al), A[1] - 30 * Math.sin(al), "thin"), f.line(P[0], P[1], B[0] + 30 * Math.cos(al), B[1] + 30 * Math.sin(al), "thin"), f.line(D[0], D[1], E[0], E[1], "ln"));
    [[P, "P", -12, 4], [A, "A", 2, -10], [B, "B", 2, 18], [D, "D", -4, -10], [E, "E", -4, 20], [T, "T", -12, 4]].forEach(([q, n, dx, dy]) => s.add(f.dot(q[0], q[1], 3), f.text(q[0] + dx, q[1] + dy, n, { size: 12, cls: "b", halo: true })));
    s.add(f.text((P[0] + A[0]) / 2 - 6, (P[1] + A[1]) / 2 - 8, "|PA| = " + t, { size: 12, halo: true }));
    return s;
  };
  const SEKIL = {
    "mat-10-icerme-disarma": [
      (v, f) => venn(f, L(f, v.p + " ile", "by " + v.p, "durch " + v.p), L(f, v.q + " ile", "by " + v.q, "durch " + v.q), { not: "1, 2, …, " + v.N }),
      (v, f) => venn(f, L(f, v.p + " ile", "by " + v.p, "durch " + v.p), L(f, v.q + " ile", "by " + v.q, "durch " + v.q), { not: L(f, "ikisinin de dışı ?", "outside both ?", "außerhalb beider ?") }),
      (v, f) => venn(f, L(f, v.p + " ile", "by " + v.p, "durch " + v.p), L(f, v.q + " ile", "by " + v.q, "durch " + v.q), { not: L(f, "yalnız soldaki ?", "left only ?", "nur links ?") }),
      (v, f) => kutu(f, ["1, 2, …, " + v.N, L(f, "2, 3 ya da 5 ile bölünenler ?", "divisible by 2, 3 or 5 ?", "teilbar durch 2, 3 oder 5 ?")], {}),
      (v, f) => venn(f, L(f, "futbol " + v.a, "football " + v.a, "Fußball " + v.a), L(f, "voleybol " + v.b, "volleyball " + v.b, "Volleyball " + v.b), { not: L(f, "ikisi birden " + v.c + ", toplam " + v.T, "both " + v.c + ", total " + v.T, "beides " + v.c + ", gesamt " + v.T) }),
    ],
    "mat-10-faktoriyel-sira": [
      (v, f) => kutu(f, [L(f, v.n + " koşucu: 1. ve 2. sıra", v.n + " runners: 1st and 2nd", v.n + " Läufer: 1. und 2. Platz"), L(f, v.P + " farklı sonuç", v.P + " possible results", v.P + " mögliche Ergebnisse")], {}),
      (v, f) => kutu(f, [L(f, v.n + " kitap, 2'si yan yana", v.n + " books, 2 side by side", v.n + " Bücher, 2 nebeneinander")], {}),
      (v, f) => kutu(f, ["(" + (v.n + 1) + ")! / (" + (v.n - 1) + ")!"], {}),
      (v, f) => kutu(f, [L(f, v.n + " kişi sıraya giriyor", v.n + " people queue", v.n + " Personen in einer Reihe"), L(f, "Ece en önde", "Ece in front", "Ece vorn")], {}),
      (v, f) => kutu(f, [L(f, v.a + " kırmızı, " + v.b + " mavi bayrak", v.a + " red, " + v.b + " blue flags", v.a + " rote, " + v.b + " blaue Fahnen"), L(f, "aynı renkler özdeş", "same colours identical", "gleiche Farben identisch")], {}),
    ],
    "mat-10-teget-uzunluk": [
      (v, f) => ucgenIc(f, v.a, v.b, v.c, { et: [[0, String(v.c)], [1, String(v.a)], [2, String(v.b)]] }),
      (v, f) => disTeget(f, v.t),
      (v, f) => ucgenIc(f, v.a, v.b, v.c, { et: [[1, String(v.a)], [2, String(v.b)]], r: "r" }),
      (v, f) => ucgenIc(f, v.x, v.b, v.c, { et: [[0, String(v.c)], [2, String(v.b)]], not: "|CF| = " + v.k }),
      (v, f) => ucgenIc(f, v.a, v.b, v.c, { r: "r", not: L(f, "alan " + v.A + " m², çevre " + (v.a + v.b + v.c) + " m", "area " + v.A + " m², perimeter " + (v.a + v.b + v.c) + " m", "Fläche " + v.A + " m², Umfang " + (v.a + v.b + v.c) + " m") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) İçerme-dışarma ile sayma ----------
  const CIFT = { p: "pick(j, 2, 2, 3, 3, 4, 2, 3, 5)", q: "pick(j, 3, 5, 4, 5, 5, 7, 7, 6)" };
  add({
    id: "mat-10-icerme-disarma", topic: "mat-olasilik", level: 2,
    ...K({ j: { min: 1, max: 8 }, ...CIFT, N: { min: 30, max: 150 }, x: "floor(N / p) + floor(N / q) - floor(N / (p * q))", d1: "floor(N / p) + floor(N / q)", d2: "floor(N / (p * q))", d3: "N - x", d4: "x + 1" }, [],
      T("Bir okulda 1, 2, …, {N} numaralı dolaplar var. Numarası {p} ile ya da {q} ile tam bölünen dolaplar maviye boyanacak (şekil). Kaç dolap maviye boyanır?",
        "A school has lockers numbered 1, 2, …, {N}. Lockers whose number is divisible by {p} or by {q} will be painted blue (figure). How many lockers are painted blue?",
        "Eine Schule hat Schließfächer mit den Nummern 1, 2, …, {N}. Fächer, deren Nummer durch {p} oder durch {q} teilbar ist, werden blau gestrichen (Abbildung). Wie viele Fächer werden blau?"),
      S(["{p} ile bölünenler {=floor(N/p)}, {q} ile bölünenler {=floor(N/q)} tanedir.", "İkisiyle de bölünenler ({=p*q} ile bölünenler) iki kez sayıldı: {d2} tane.", "{=floor(N/p)} + {=floor(N/q)} − {d2} = {x}."],
        ["{=floor(N/p)} are divisible by {p} and {=floor(N/q)} by {q}.", "Those divisible by both (by {=p*q}) were counted twice: {d2}.", "{=floor(N/p)} + {=floor(N/q)} − {d2} = {x}."],
        ["{=floor(N/p)} sind durch {p} und {=floor(N/q)} durch {q} teilbar.", "Die durch beide (durch {=p*q}) teilbaren wurden doppelt gezählt: {d2}.", "{=floor(N/p)} + {=floor(N/q)} − {d2} = {x}."])),
    // Kurgular: iki sayıdan en az biriyle bölünenler, hiçbiriyle bölünmeyenler, yalnız birincisiyle bölünenler, üç sayıdan en az biriyle bölünenler, iki spora katılmayan öğrenciler
    scenarios: [
      {},
      K({ j: { min: 1, max: 8 }, ...CIFT, N: { min: 30, max: 150 }, b: "floor(N / p) + floor(N / q) - floor(N / (p * q))", x: "N - b", d1: "b", d2: "N - floor(N / p) - floor(N / q)", d3: "x + 1", d4: "N - floor(N / p)" }, ["d2 > 0"],
        T("1'den başlayarak {N} sayfaya kadar numaralanmış bir defterde sayfa numarası ne {p} ile ne de {q} ile bölünebilen sayfalara not alınacak (şekil). Kaç sayfaya not alınır?",
          "In a notebook with pages numbered 1 to {N}, notes go on pages whose number is divisible neither by {p} nor by {q} (figure). How many pages get notes?",
          "In einem Heft mit den Seiten 1 bis {N} kommen Notizen auf die Seiten, deren Nummer weder durch {p} noch durch {q} teilbar ist (Abbildung). Wie viele Seiten bekommen Notizen?"),
        S(["En az biriyle bölünenler: {=floor(N/p)} + {=floor(N/q)} − {=floor(N/(p*q))} = {b}.", "Hiçbiriyle bölünmeyenler bunun tümleyenidir.", "{N} − {b} = {x}."],
          ["Divisible by at least one: {=floor(N/p)} + {=floor(N/q)} − {=floor(N/(p*q))} = {b}.", "Divisible by neither is the complement.", "{N} − {b} = {x}."],
          ["Durch mindestens eine teilbar: {=floor(N/p)} + {=floor(N/q)} − {=floor(N/(p*q))} = {b}.", "Durch keine teilbar ist das Komplement.", "{N} − {b} = {x}."])),
      K({ j: { min: 1, max: 8 }, ...CIFT, N: { min: 30, max: 150 }, x: "floor(N / p) - floor(N / (p * q))", d1: "floor(N / p)", d2: "floor(N / q) - floor(N / (p * q))", d3: "floor(N / (p * q))", d4: "x + 2" }, [],
        T("1, 2, …, {N} sayılarından {p} ile bölünüp {q} ile bölünmeyen kaç sayı vardır (şekil)?",
          "How many of 1, 2, …, {N} are divisible by {p} but not by {q} (figure)?",
          "Wie viele der Zahlen 1, 2, …, {N} sind durch {p}, aber nicht durch {q} teilbar (Abbildung)?"),
        S(["{p} ile bölünenler {=floor(N/p)} tanedir.", "Bunlardan {q} ile de bölünenler {=p*q} ile bölünenlerdir: {d3} tane.", "{=floor(N/p)} − {d3} = {x}."],
          ["{=floor(N/p)} are divisible by {p}.", "Among them those also divisible by {q} are the multiples of {=p*q}: {d3}.", "{=floor(N/p)} − {d3} = {x}."],
          ["{=floor(N/p)} sind durch {p} teilbar.", "Davon sind die durch {q} teilbaren die Vielfachen von {=p*q}: {d3}.", "{=floor(N/p)} − {d3} = {x}."])),
      K({ N: { min: 30, max: 200 }, t: "floor(N / 2) + floor(N / 3) + floor(N / 5)", c: "floor(N / 6) + floor(N / 10) + floor(N / 15)", x: "t - c + floor(N / 30)", d1: "t", d2: "t - c", d3: "N - x", d4: "x + 1" }, ["floor(N / 30) > 0"],
        T("1, 2, …, {N} sayılarından kaçı 2, 3 ya da 5 sayılarından en az biriyle tam bölünür (şekil)?",
          "How many of 1, 2, …, {N} are divisible by at least one of 2, 3 and 5 (figure)?",
          "Wie viele der Zahlen 1, 2, …, {N} sind durch mindestens eine der Zahlen 2, 3 und 5 teilbar (Abbildung)?"),
        S(["Tek tek: {=floor(N/2)} + {=floor(N/3)} + {=floor(N/5)} = {t}.", "İkişerli ortaklar (6, 10, 15 ile bölünenler) çıkarılır: {c}; üçünün ortakları (30 ile bölünenler) geri eklenir: {=floor(N/30)}.", "{t} − {c} + {=floor(N/30)} = {x}."],
          ["Singly: {=floor(N/2)} + {=floor(N/3)} + {=floor(N/5)} = {t}.", "Subtract the pairwise overlaps (by 6, 10, 15): {c}; add back the triple overlap (by 30): {=floor(N/30)}.", "{t} − {c} + {=floor(N/30)} = {x}."],
          ["Einzeln: {=floor(N/2)} + {=floor(N/3)} + {=floor(N/5)} = {t}.", "Paarweise Überschneidungen (durch 6, 10, 15) abziehen: {c}; die dreifache (durch 30) wieder addieren: {=floor(N/30)}.", "{t} − {c} + {=floor(N/30)} = {x}."])),
      K({ c: { min: 2, max: 12 }, u: { min: 3, max: 20 }, w: { min: 3, max: 20 }, z: { min: 1, max: 15 }, a: "c + u", b: "c + w", T: "a + b - c + z", x: "z", d1: "T - a - b", d2: "c", d3: "a + b - c", d4: "z + c" }, ["d1 != 0"],
        T("{T} kişilik bir sınıfta {a} öğrenci futbol, {b} öğrenci voleybol oynuyor; {c} öğrenci iki sporu da oynuyor (şekil). İki spordan hiçbirini oynamayan kaç öğrenci vardır?",
          "In a class of {T}, {a} students play football, {b} play volleyball and {c} play both (figure). How many play neither?",
          "In einer Klasse mit {T} Personen spielen {a} Fußball, {b} Volleyball und {c} beides (Abbildung). Wie viele spielen keins von beiden?"),
        S(["En az birini oynayan: {a} + {b} − {c} = {d3}.", "İki sporu oynayanlar iki kez sayıldığı için bir kez çıkarıldı.", "Hiçbirini oynamayan: {T} − {d3} = {x}."],
          ["At least one: {a} + {b} − {c} = {d3}.", "Those playing both were counted twice, so they are subtracted once.", "Neither: {T} − {d3} = {x}."],
          ["Mindestens eins: {a} + {b} − {c} = {d3}.", "Wer beides spielt, wurde doppelt gezählt und einmal abgezogen.", "Keins: {T} − {d3} = {x}."])),
    ],
  });

  // ---------- 2) Faktöriyelle sıralama ----------
  add({
    id: "mat-10-faktoriyel-sira", topic: "mat-olasilik", level: 2,
    ...K({ n: { min: 5, max: 15 }, P: "n * (n - 1)", x: "n", d1: "P", d2: "n + 1", d3: "n - 1", d4: "2 * n" }, [],
      T("Bir yarışta birincinin ve ikincinin kim olacağına göre {P} farklı sonuç oluşabiliyor (şekil). Yarışa kaç koşucu katılmıştır?",
        "In a race there are {P} possible results for who comes first and who comes second (figure). How many runners took part?",
        "Bei einem Rennen gibt es {P} mögliche Ergebnisse dafür, wer Erster und wer Zweiter wird (Abbildung). Wie viele Läufer nahmen teil?"),
      S(["n koşucu varsa birinci n, ikinci n − 1 yoldan seçilir: n · (n − 1) = n! / (n − 2)!.", "n · (n − 1) = {P}.", "Ardışık iki sayının çarpımı {P}: {=n-1} · {n}; n = {x}."],
        ["With n runners, first can be chosen n ways and second n − 1 ways: n · (n − 1) = n! / (n − 2)!.", "n · (n − 1) = {P}.", "Two consecutive numbers with product {P}: {=n-1} · {n}; n = {x}."],
        ["Bei n Läufern gibt es n Möglichkeiten für den Ersten und n − 1 für den Zweiten: n · (n − 1) = n! / (n − 2)!.", "n · (n − 1) = {P}.", "Zwei aufeinanderfolgende Zahlen mit Produkt {P}: {=n-1} · {n}; n = {x}."])),
    // Kurgular: ilk iki sıra sayısından katılımcı sayısı, iki kitabın yan yana olduğu dizilişler, faktöriyel oranının sadeleşmesi, bir kişinin en önde olduğu sıralar, özdeş renklerle bayrak dizilişleri
    scenarios: [
      {},
      K({ n: { min: 3, max: 7 }, x: "2 * fact(n - 1)", d1: "fact(n)", d2: "fact(n - 1)", d3: "2 * fact(n)", d4: "fact(n) - x" }, [],
        T("Farklı {n} kitap bir rafa yan yana diziliyor. Ansiklopedinin iki cildinin her zaman yan yana durması isteniyor (şekil). Kaç farklı diziliş vardır?",
          "{n} different books are arranged on a shelf. The two volumes of an encyclopedia must always stand side by side (figure). How many arrangements are there?",
          "{n} verschiedene Bücher werden in ein Regal gestellt. Die beiden Bände eines Lexikons sollen immer nebeneinander stehen (Abbildung). Wie viele Anordnungen gibt es?"),
        S(["Yan yana duracak iki cilt tek blok sayılır; {=n-1} nesne {=n-1}! = {=fact(n-1)} biçimde dizilir.", "Blok içinde iki cilt 2! = 2 biçimde sıralanır.", "{=fact(n-1)} · 2 = {x}."],
          ["Treat the two volumes as one block; {=n-1} objects can be arranged in {=n-1}! = {=fact(n-1)} ways.", "Inside the block the two volumes can be ordered 2! = 2 ways.", "{=fact(n-1)} · 2 = {x}."],
          ["Die beiden Bände bilden einen Block; {=n-1} Objekte lassen sich auf {=n-1}! = {=fact(n-1)} Arten anordnen.", "Im Block gibt es 2! = 2 Reihenfolgen.", "{=fact(n-1)} · 2 = {x}."])),
      K({ n: { min: 3, max: 15 }, x: "n * (n + 1)", d1: "n + 1", d2: "n * n", d3: "x + n", d4: "2 * n + 1" }, [],
        T("({=n+1})! / ({=n-1})! ifadesinin değeri kaçtır (şekil)?",
          "What is the value of ({=n+1})! / ({=n-1})! (figure)?",
          "Wie groß ist ({=n+1})! / ({=n-1})! (Abbildung)?"),
        S(["({=n+1})! = ({=n+1}) · {n} · ({=n-1})!.", "({=n-1})! sadeleşir.", "{=n+1} · {n} = {x}."],
          ["({=n+1})! = ({=n+1}) · {n} · ({=n-1})!.", "({=n-1})! cancels.", "{=n+1} · {n} = {x}."],
          ["({=n+1})! = ({=n+1}) · {n} · ({=n-1})!.", "({=n-1})! kürzt sich.", "{=n+1} · {n} = {x}."])),
      K({ n: { min: 4, max: 8 }, x: "fact(n - 1)", d1: "fact(n)", d2: "n - 1", d3: "fact(n - 2)", d4: "x + n" }, [],
        T("Ece'nin de aralarında olduğu {n} kişi bir bilet gişesinde tek sıra oluşturacak. Ece en önde olmak koşuluyla kaç farklı sıra oluşabilir (şekil)?",
          "{n} people including Ece form a single queue at a ticket office. With Ece at the front, how many different queues are possible (figure)?",
          "{n} Personen, darunter Ece, stellen sich an einem Schalter in eine Reihe. Wie viele Reihenfolgen gibt es, wenn Ece vorn steht (Abbildung)?"),
        S(["En öndeki yer Ece'ye ayrılır.", "Kalan {=n-1} kişi kalan {=n-1} yere {=n-1}! biçimde dizilir.", "{=n-1}! = {x}."],
          ["The front place is Ece's.", "The other {=n-1} people fill the remaining {=n-1} places in {=n-1}! ways.", "{=n-1}! = {x}."],
          ["Der vordere Platz gehört Ece.", "Die übrigen {=n-1} Personen besetzen die {=n-1} Plätze auf {=n-1}! Arten.", "{=n-1}! = {x}."])),
      K({ a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, x: "comb(a + b, a)", d1: "fact(a + b)", d2: "a * b", d3: "x + 1", d4: "a + b" }, ["a + b >= 3"],
        T("Bir direğe yukarıdan aşağı {a} özdeş kırmızı ve {b} özdeş mavi bayrak dizilerek işaret veriliyor (şekil). Kaç farklı işaret verilebilir?",
          "Signals are made by hanging {a} identical red and {b} identical blue flags one above another on a pole (figure). How many different signals are possible?",
          "Signale entstehen, indem {a} gleiche rote und {b} gleiche blaue Fahnen untereinander an einen Mast gehängt werden (Abbildung). Wie viele verschiedene Signale gibt es?"),
        S(["Bayraklar farklı olsaydı ({=a+b})! diziliş olurdu.", "Aynı renkler kendi aralarında yer değiştirince işaret değişmez: {a}! · {b}! ile bölünür.", "({=a+b})! / ({a}! · {b}!) = {x}."],
          ["If all flags were different there would be ({=a+b})! orders.", "Swapping flags of the same colour changes nothing: divide by {a}! · {b}!.", "({=a+b})! / ({a}! · {b}!) = {x}."],
          ["Wären alle Fahnen verschieden, gäbe es ({=a+b})! Reihenfolgen.", "Vertauschen gleichfarbiger Fahnen ändert nichts: durch {a}! · {b}! teilen.", "({=a+b})! / ({a}! · {b}!) = {x}."])),
    ],
  });

  // ---------- 3) İç teğet çember ve teğet uzunlukları ----------
  add({
    id: "mat-10-teget-uzunluk", topic: "mat-geometri", level: 3,
    ...K({ a: { min: 5, max: 16 }, b: { min: 5, max: 16 }, c: { min: 5, max: 16 }, x: "(b + c - a) / 2", d1: "(a + b + c) / 2", d2: "(a + c - b) / 2", d3: "(a + b - c) / 2", d4: "x + 1" }, ["(b + c - a) % 2 == 0", "a < b + c", "b < a + c", "c < a + b"],
      T("ABC üçgeninde |AB| = {c} cm, |BC| = {a} cm ve |CA| = {b} cm'dir. Üçgenin iç teğet çemberi [AB] kenarına D noktasında değiyor (şekil). |AD| kaç cm'dir?",
        "In triangle ABC, |AB| = {c} cm, |BC| = {a} cm and |CA| = {b} cm. The incircle touches AB at D (figure). How long is AD, in cm?",
        "Im Dreieck ABC ist |AB| = {c} cm, |BC| = {a} cm und |CA| = {b} cm. Der Inkreis berührt AB in D (Abbildung). Wie lang ist AD in cm?"),
      S(["Bir noktadan çembere çizilen iki teğet parçası eşittir; A, B, C'den teğet uzunlukları x, y, z olsun.", "x + y = {c}, y + z = {a}, z + x = {b}; toplam x + y + z = {d1}.", "x = {d1} − {a} = {x}."],
        ["Two tangent segments from a point to a circle are equal; call the tangent lengths from A, B, C x, y, z.", "x + y = {c}, y + z = {a}, z + x = {b}; so x + y + z = {d1}.", "x = {d1} − {a} = {x}."],
        ["Zwei Tangentenabschnitte von einem Punkt an einen Kreis sind gleich lang; die Längen von A, B, C seien x, y, z.", "x + y = {c}, y + z = {a}, z + x = {b}; also x + y + z = {d1}.", "x = {d1} − {a} = {x}."])),
    // Kurgular: köşeden değme noktasına uzaklık, dış noktadan teğetlerle oluşan üçgenin çevresi, dik üçgende iç teğet yarıçapı, iki kenar ve bir teğet parçasından üçüncü kenar, alan ve çevreden iç teğet yarıçapı
    scenarios: [
      {},
      K({ t: { min: 3, max: 20 }, x: "2 * t", d1: "t", d2: "3 * t", d3: "4 * t", d4: "x + 2" }, [],
        T("Çemberin dışındaki P noktasından çizilen teğetler çembere A ve B noktalarında değiyor ve |PA| = {t} cm'dir. Çembere T noktasında teğet olan bir doğru [PA]'yı D'de, [PB]'yi E'de kesiyor (şekil). PDE üçgeninin çevresi kaç cm'dir?",
          "Tangents from an outside point P touch a circle at A and B, with |PA| = {t} cm. A line tangent to the circle at T meets PA at D and PB at E (figure). What is the perimeter of triangle PDE, in cm?",
          "Die Tangenten von einem äußeren Punkt P berühren einen Kreis in A und B, mit |PA| = {t} cm. Eine Tangente im Punkt T schneidet PA in D und PB in E (Abbildung). Wie groß ist der Umfang des Dreiecks PDE in cm?"),
        S(["D'den çizilen teğetler eşit: |DT| = |DA|; E'den: |ET| = |EB|.", "Çevre |PD| + |DT| + |TE| + |EP| = |PD| + |DA| + |EB| + |EP| = |PA| + |PB|.", "{t} + {t} = {x}."],
          ["Tangents from D are equal: |DT| = |DA|; from E: |ET| = |EB|.", "Perimeter |PD| + |DT| + |TE| + |EP| = |PD| + |DA| + |EB| + |EP| = |PA| + |PB|.", "{t} + {t} = {x}."],
          ["Tangenten von D sind gleich: |DT| = |DA|; von E: |ET| = |EB|.", "Umfang |PD| + |DT| + |TE| + |EP| = |PD| + |DA| + |EB| + |EP| = |PA| + |PB|.", "{t} + {t} = {x}."])),
      K({ j: { min: 1, max: 8 }, a: "pick(j, 3, 5, 8, 7, 6, 9, 20, 12)", b: "pick(j, 4, 12, 15, 24, 8, 12, 21, 16)", c: "pick(j, 5, 13, 17, 25, 10, 15, 29, 20)", x: "(a + b - c) / 2", d1: "(a + b + c) / 2", d2: "c - a", d3: "x + 1", d4: "2 * x" }, [],
        T("Dik kenarları {a} m ve {b} m, hipotenüsü {c} m olan üçgen biçimli bir bahçeye, üç kenara da teğet olan daire biçimli bir havuz yapılacak (şekil). Havuzun yarıçapı kaç m'dir?",
          "A round pond is built in a right-triangular garden with legs {a} m and {b} m and hypotenuse {c} m, touching all three sides (figure). What is the pond's radius, in m?",
          "In einem rechtwinklig-dreieckigen Garten mit Katheten {a} m und {b} m und Hypotenuse {c} m wird ein runder Teich angelegt, der alle drei Seiten berührt (Abbildung). Wie groß ist sein Radius in m?"),
        S(["Dik açının köşesinden iki teğet parçası r'dir (iç teğet çemberin merkezi ile oluşan kare).", "Diğer köşelerden teğetler {a} − r ve {b} − r; toplamları hipotenüs: ({a} − r) + ({b} − r) = {c}.", "r = ({a} + {b} − {c}) / 2 = {x}."],
          ["From the right-angle vertex both tangent segments equal r (a square forms with the incentre).", "From the other vertices the tangents are {a} − r and {b} − r; they add up to the hypotenuse: ({a} − r) + ({b} − r) = {c}.", "r = ({a} + {b} − {c}) / 2 = {x}."],
          ["Vom rechten Winkel aus sind beide Tangentenabschnitte r (es entsteht ein Quadrat mit dem Inkreismittelpunkt).", "Von den anderen Ecken sind die Tangenten {a} − r und {b} − r; zusammen ergeben sie die Hypotenuse: ({a} − r) + ({b} − r) = {c}.", "r = ({a} + {b} − {c}) / 2 = {x}."]), { unit: "m" }),
      K({ b: { min: 5, max: 16 }, c: { min: 5, max: 18 }, k: { min: 1, max: 10 }, x: "c - b + 2 * k", d1: "c - b", d2: "b + k", d3: "x + k", d4: "c + k" }, ["b - k > 0", "c - b + k > 0"],
        T("ABC üçgeninde |AB| = {c} cm ve |AC| = {b} cm'dir. İç teğet çember [AC] kenarına F noktasında değiyor ve |CF| = {k} cm'dir (şekil). |BC| kaç cm'dir?",
          "In triangle ABC, |AB| = {c} cm and |AC| = {b} cm. The incircle touches AC at F with |CF| = {k} cm (figure). How long is BC, in cm?",
          "Im Dreieck ABC ist |AB| = {c} cm und |AC| = {b} cm. Der Inkreis berührt AC in F mit |CF| = {k} cm (Abbildung). Wie lang ist BC in cm?"),
        S(["A'dan teğet: |AF| = {b} − {k} = {=b-k}; bu, [AB] üzerindeki teğet parçasına da eşittir.", "B'den teğet: {c} − {=b-k} = {=c-b+k}.", "|BC| = B'den teğet + C'den teğet = {=c-b+k} + {k} = {x}."],
          ["Tangent from A: |AF| = {b} − {k} = {=b-k}; the tangent segment on AB is the same.", "Tangent from B: {c} − {=b-k} = {=c-b+k}.", "|BC| = tangent from B + tangent from C = {=c-b+k} + {k} = {x}."],
          ["Tangente von A: |AF| = {b} − {k} = {=b-k}; der Abschnitt auf AB ist gleich lang.", "Tangente von B: {c} − {=b-k} = {=c-b+k}.", "|BC| = Tangente von B + Tangente von C = {=c-b+k} + {k} = {x}."])),
      K({ j: { min: 1, max: 7 }, a: "pick(j, 13, 9, 17, 11, 7, 26, 15)", b: "pick(j, 14, 10, 25, 25, 15, 28, 20)", c: "pick(j, 15, 17, 28, 30, 20, 30, 25)", A: "pick(j, 84, 36, 210, 132, 42, 336, 150)", x: "2 * A / (a + b + c)", d1: "2 * x", d2: "(a + b + c) / 2", d3: "x + 1", d4: "x + 3" }, [],
        T("Kenarları {a} m, {b} m ve {c} m olan üçgen biçimli bir parkın alanı {A} m²'dir. Parka, üç kenara da teğet olan daire biçimli bir çim alan yapılacak (şekil). Çim alanın yarıçapı kaç m'dir?",
          "A triangular park with sides {a} m, {b} m and {c} m has area {A} m². A round lawn touching all three sides is planned (figure). What is the lawn's radius, in m?",
          "Ein dreieckiger Park mit den Seiten {a} m, {b} m und {c} m hat {A} m² Fläche. Ein runder Rasen, der alle drei Seiten berührt, wird angelegt (Abbildung). Wie groß ist sein Radius in m?"),
        S(["İç teğet çemberin merkezi üçgeni üç üçgene böler; her birinin yüksekliği r'dir.", "Alan = r · (çevre / 2): {A} = r · {d2}.", "r = {A} / {d2} = {x}."],
          ["The incentre splits the triangle into three triangles, each of height r.", "Area = r · (perimeter / 2): {A} = r · {d2}.", "r = {A} / {d2} = {x}."],
          ["Der Inkreismittelpunkt zerlegt das Dreieck in drei Dreiecke, jeweils mit Höhe r.", "Fläche = r · (Umfang / 2): {A} = r · {d2}.", "r = {A} / {d2} = {x}."]), { unit: "m" }),
    ],
  });
})();
