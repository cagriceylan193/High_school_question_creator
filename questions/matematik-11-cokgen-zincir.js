// MATEMATİK · 11. sınıf çokgende art arda adımlar: köşe kesme, ortak kenarlı çokgenler, köşegen sayısından
// açıya geçiş, bir çokgenden bulunan sayının ikinci çokgeni belirlemesi; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-cokgen-zincir.js çokgenleri noktalarla kurup sayarak ve ölçerek bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e, k = 0) => `abs((${e}) * ${10 ** k} - round((${e}) * ${10 ** k})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek)
  const K = (vars, y, ds, where, text, steps, ek = {}) => ({ vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ds.map((d) => TAM(d, 2)), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 2, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...ek });
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals: 2, text: uc(text), solution: uc(Array.isArray(sol) ? sol : [sol, sol, sol]) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
  const sekil = (f, N, { w = 230, h = 150, pad = 26 } = {}) => { const V = Object.values(N), xs = V.map((p) => p[0]), ys = V.map((p) => p[1]), x0 = Math.min(...xs), y1 = Math.max(...ys), k = Math.min(w / (Math.max(...xs) - x0), h / (y1 - Math.min(...ys))), W = (Math.max(...xs) - x0) * k, H = (y1 - Math.min(...ys)) * k, s = f.svg(W + 2 * pad, H + 2 * pad); const P = (a) => { const p = typeof a === "string" ? N[a] : a; return [pad + (p[0] - x0) * k, pad + (y1 - p[1]) * k]; }; const O = [pad + W / 2, pad + H / 2]; const yon = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
    const E = { s, P, k, cok: (l, c = "ln") => { s.add(f.poly((Array.isArray(l) ? l : [...l]).map(P), c)); return E; }, cz: (a, b, c = "ln") => { s.add(f.line(...P(a), ...P(b), c)); return E; }, nk: (...l) => { l.forEach((a) => s.add(f.dot(...P(a), 2.6))); return E; }, yaz: (a, t, dx = 0, dy = 0, o = {}) => { const p = P(a); s.add(f.text(p[0] + dx, p[1] + dy, t, { size: 13, ...o })); return E; }, ad: (l, yer = {}) => { [...l].forEach((n) => { const p = P(n), u = yer[n] || yon(O, p).map((t) => t * 13); s.add(f.text(p[0] + u[0], p[1] + u[1], n, { size: 13, cls: "b" })); }); return E; }, ol: (a, b, t, d = 13, o = {}) => { const p = P(a), q = P(b), u = yon(p, q); s.add(f.text((p[0] + q[0]) / 2 + u[1] * d, (p[1] + q[1]) / 2 - u[0] * d, t, { size: 13, ...o })); return E; }, dik: (a, b, c, r = 9) => { const o = P(a), u = yon(o, P(b)), v = yon(o, P(c)); s.add(f.polyline([[o[0] + u[0] * r, o[1] + u[1] * r], [o[0] + (u[0] + v[0]) * r, o[1] + (u[1] + v[1]) * r], [o[0] + v[0] * r, o[1] + v[1] * r]], "thin")); return E; }, aci: (a, b, c, t, r = 18, ek = 13) => { const o = P(a), u = yon(o, P(b)), v = yon(o, P(c)), A = Math.atan2(u[1], u[0]); let B = Math.atan2(v[1], v[0]) - A; while (B > Math.PI) B -= 2 * Math.PI; while (B < -Math.PI) B += 2 * Math.PI; const pts = Array.from({ length: 13 }, (_, i) => [o[0] + r * Math.cos(A + (B * i) / 12), o[1] + r * Math.sin(A + (B * i) / 12)]); s.add(f.polyline(pts, "thin")); if (t !== undefined && t !== "") s.add(f.text(o[0] + (r + ek) * Math.cos(A + B / 2), o[1] + (r + ek) * Math.sin(A + B / 2), t, { size: 12 })); return E; } }; return E; };
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const ara = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  // kenarı 1 birim olan, alt kenarı [P0 P1] olan düzgün n-genin köşeleri (yon = −1: kenarın altında)
  const reg = (n, yon = 1) => { const l = [[0, 0]]; for (let i = 0; i < n - 1; i++) { const p = l[i], a = (2 * Math.PI * i) / n; l.push([p[0] + Math.cos(a), p[1] + yon * Math.sin(a)]); } return l; };
  const adli = (l, on = "p") => Object.fromEntries(l.map((p, i) => [on + i, p]));
  // köşelerden bazıları kenarların t kadarından kesilmiş çokgen
  const kesik = (l, hangi, t = 0.26) => l.flatMap((p, i) => (hangi(i) ? [ara(p, l[(i + l.length - 1) % l.length], t), ara(p, l[(i + 1) % l.length], t)] : [p]));
  // a ile b arasında c yönüne bombeli kesik çizgili yay (kenar sayısı okunmasın)
  const yayla = (E, a, b, c) => { const n = 14, q = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]]; }); for (let i = 0; i < n; i += 2) E.cz(q[i], q[i + 1], "dash"); };
  // yalnız bir bölümü çizilen çokgen: dolu kenarlar + kesik çizgili kapanış
  const acik = (f, l, o = {}) => {
    const a = l[l.length - 1], b = l[0], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ort = l.reduce((t, p) => [t[0] + p[0] / l.length, t[1] + p[1] / l.length], [0, 0]);
    const c = [m[0] + (m[0] - ort[0]) * 0.9, m[1] + (m[1] - ort[1]) * 0.9];
    const yay = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]]; });
    const E = sekil(f, { ...adli(l), ...adli(yay, "y"), ...(o.ek || {}) }, { w: o.w || 190, h: o.h || 130, pad: o.pad || 30 });
    for (let i = 0; i + 1 < l.length; i++) E.cz(l[i], l[i + 1]);
    for (let i = 0; i + 1 < yay.length; i += 2) E.cz(yay[i], yay[i + 1], "dash");
    return E;
  };
  // ortak kenarlı iki düzgün çokgen: üstteki tam, alttaki yalnız ortak kenar ve komşu iki kenarıyla
  const yapisik = (f, n, m) => {
    const u = reg(n), a = reg(m, -1), alt = [a[m - 1], a[0], a[1], a[2 % m]];
    const E = sekil(f, { ...adli(u), ...adli(alt, "q") }, { w: 170, h: 180, pad: 34 });
    E.cok(u, "obj").cz(alt[0], alt[1]).cz(alt[2], alt[3]);
    yayla(E, alt[0], alt[3], [(alt[0][0] + alt[3][0]) / 2, Math.min(alt[0][1], alt[3][1]) - 0.8]);
    return { E, u, alt };
  };
  // içeride yan yana köşegenler: bir köşeden yelpaze
  const yelpaze = (f, o = {}) => { const l = reg(9).slice(0, 6), E = acik(f, l, o); for (let i = 2; i < 6; i++) E.cz(l[0], l[i], "thin"); return { E, l }; };

  // ---------- 1) kolay ----------
  kalip("mat-11-cokgen-zincir-kolay", "mat-geometri", 11, 1, [
    // 1: dış açıdan kenar sayısı, oradan ikinci çokgenin iç açıları toplamı
    K({ e: v(20, 24, 30, 36, 40, 45, 60, 72), k: ar(1, 8), n: "360 / e" }, "(n + k - 2) * 180", ["(n - 2) * 180", "(n + k) * 180", "(n + k - 1) * 180", "(n + k - 3) * 180"], ["n > 3"],
      ["Bir dış açısı {e}° olan düzgün bir çokgen veriliyor. Kenar sayısı bu çokgeninkinden {k} fazla olan dışbükey bir çokgenin iç açıları toplamı kaç derecedir?", "A regular polygon has an exterior angle of {e}°. What is the sum of the interior angles, in degrees, of a convex polygon that has {k} more sides than this one?", "Ein regelmäßiges Vieleck hat einen Außenwinkel von {e}°. Wie groß ist in Grad die Innenwinkelsumme eines konvexen Vielecks, das {k} Seiten mehr hat als dieses?"],
      [["İlk çokgenin kenar sayısı 360 / {e} = {n}", "The first polygon has 360 / {e} = {n} sides", "Das erste Vieleck hat 360 / {e} = {n} Seiten"],
        ["İkinci çokgen {n} + {k} = {=n+k} kenarlıdır", "The second polygon has {n} + {k} = {=n+k} sides", "Das zweite Vieleck hat {n} + {k} = {=n+k} Seiten"],
        "({=n+k} − 2) · 180° = {y}°"],
      { unit: "°", figure: (u, f) => { const l = reg(u.n).slice(0, 4), d = [l[2][0] + (l[2][0] - l[1][0]) * 1.1, l[2][1] + (l[2][1] - l[1][1]) * 1.1], E = acik(f, l, { ek: { d }, w: 200, h: 140, pad: 34 }); return E.cz(l[2], d, "dash").aci(l[2], d, l[3], `${f.n(u.e)}°`, 36, 18).s; } }),
    // 2: köşeleri kesilen kartonun iç açıları toplamı
    K({ n: ar(3, 8), k: ar(2, 5) }, "(n + k - 2) * 180", ["(n - 2) * 180", "(n + 2 * k - 2) * 180", "(n + k) * 180", "(n + k - 1) * 180"], ["k <= n"],
      ["{n} kenarlı dışbükey bir kartonun {k} köşesi birer düz kesikle kesilip atılıyor. Kesikler birbirine değmiyor; her biri o köşede birleşen iki kenarı keser. Kalan kartonun iç açıları toplamı kaç derecedir?", "A convex cardboard polygon has {n} sides. {k} of its corners are cut off, each with a straight cut; the cuts do not touch one another and each crosses the two sides meeting at that corner. What is the sum of the interior angles of the remaining piece, in degrees?", "Ein konvexes Kartonvieleck hat {n} Seiten. {k} seiner Ecken werden mit je einem geraden Schnitt abgeschnitten; die Schnitte berühren einander nicht, und jeder trifft die beiden Seiten an dieser Ecke. Wie groß ist in Grad die Innenwinkelsumme des restlichen Stücks?"],
      [["Her kesik bir köşe yerine iki köşe bırakır, kenar sayısı 1 artar", "Each cut replaces one corner by two, so the number of sides grows by 1", "Jeder Schnitt ersetzt eine Ecke durch zwei, die Seitenzahl wächst also um 1"],
        ["Yeni kenar sayısı {n} + {k} = {=n+k}", "New number of sides: {n} + {k} = {=n+k}", "Neue Seitenzahl: {n} + {k} = {=n+k}"],
        "({=n+k} − 2) · 180° = {y}°"],
      { unit: "°", figure: (u, f) => { const l = reg(u.n), m = kesik(l, (i) => i < u.k), E = sekil(f, adli(l), { w: 170, h: 150, pad: 16 }); E.cok(l, "dash").cok(m, "obj"); return E.s; } }),
    // 3: ortak kenarlı iki düzgün çokgenin dış çevresi
    K({ n: v(4, 5, 6, 8), e: v(36, 40, 45, 60, 72, 90), a: ar(2, 12), m: "360 / e" }, "(n + m - 2) * a", ["(n + m) * a", "(n + m - 1) * a", "n * a + m", "(n + m - 4) * a"], ["n != m"],
      ["Bir kenarı {a} cm olan {n} kenarlı düzgün çokgen ile bir dış açısı {e}° olan ve kenarı yine {a} cm olan başka bir düzgün çokgen, iç bölgeleri üst üste gelmeden bir kenarları boyunca yapıştırılıyor. Oluşan şeklin çevresi kaç cm'dir (ikinci çokgen şekilde yalnız kısmen çizilmiştir)?", "A regular {n}-gon with side {a} cm and another regular polygon with side {a} cm and exterior angle {e}° are glued along one side without overlapping. What is the perimeter of the resulting shape in cm (the second polygon is only partly drawn)?", "Ein regelmäßiges {n}-Eck mit der Seitenlänge {a} cm und ein weiteres regelmäßiges Vieleck mit derselben Seitenlänge und einem Außenwinkel von {e}° werden ohne Überlappung entlang einer Seite aneinandergeklebt. Wie groß ist der Umfang der entstehenden Figur in cm (das zweite Vieleck ist nur teilweise gezeichnet)?"],
      [["İkinci çokgenin kenar sayısı 360 / {e} = {m}", "The second polygon has 360 / {e} = {m} sides", "Das zweite Vieleck hat 360 / {e} = {m} Seiten"],
        ["Ortak kenar çevreye girmez: {n} + {m} − 2 = {=n+m-2} kenar", "The common side is not part of the outline: {n} + {m} − 2 = {=n+m-2} sides", "Die gemeinsame Seite gehört nicht zum Rand: {n} + {m} − 2 = {=n+m-2} Seiten"],
        "{=n+m-2} · {a} = {y} cm"],
      { unit: "cm", figure: (u, f) => { const { E, u: l } = yapisik(f, u.n, u.m); E.cz(l[0], l[1], "dash").ol(l[u.n - 1], l[0], `${f.n(u.a)} cm`, -12, { a: "end" }); return E.s; } }),
    // 4: aynı telden ikinci düzgün çokgen
    K({ n: v(3, 4, 5, 6, 8), a: ar(2, 12), b: ar(2, 9), m: "n * a / b" }, "180 - 360 / m", ["360 / m", "180 - 360 / n", "180 * (m - 1) / m", "90 - 180 / m"], ["m >= 3", "m <= 24", "m % 1 == 0", "m != n", TAM("360 / m", 2)],
      ["Kenarı {a} cm olan, {n} kenarlı düzgün çokgen biçimindeki bir tel açılıp kenarı {b} cm olan yeni bir düzgün çokgen biçiminde bükülüyor; tel artmıyor. Yeni çokgenin bir iç açısı kaç derecedir?", "A wire shaped as a regular {n}-gon with side {a} cm is straightened and bent into a new regular polygon with side {b} cm, with no wire left over. What is the size of one interior angle of the new polygon in degrees?", "Ein Draht in Form eines regelmäßigen {n}-Ecks mit der Seitenlänge {a} cm wird gerade gebogen und ohne Rest zu einem neuen regelmäßigen Vieleck mit der Seitenlänge {b} cm geformt. Wie groß ist in Grad ein Innenwinkel des neuen Vielecks?"],
      [["Tel uzunluğu {n} · {a} = {=n*a} cm", "Length of the wire: {n} · {a} = {=n*a} cm", "Länge des Drahts: {n} · {a} = {=n*a} cm"],
        ["Yeni kenar sayısı {=n*a} / {b} = {m}", "New number of sides: {=n*a} / {b} = {m}", "Neue Seitenzahl: {=n*a} / {b} = {m}"],
        "180° − 360° / {m} = {y}°"],
      { unit: "°", figure: (u, f) => { const l = reg(u.n), E = sekil(f, adli(l), { w: 130, h: 120, pad: 40 }); E.cok(l, "ln").ol(l[0], l[1], `${f.n(u.a)} cm`, 16); return E.s; } }),
    // 5: bir köşeden köşegen sayısından kenar sayısı, oradan çevre
    K({ d: ar(2, 12), a: ar(3, 12) }, "(d + 3) * a", ["d * a", "(d + 2) * a", "(d + 1) * a", "d * (d + 3) / 2 * a"], [],
      ["Bir düzgün çokgenin bir köşesinden {d} tane köşegen çizilebiliyor. Bu çokgenin bir kenarı {a} cm olduğuna göre çevresi kaç cm'dir (şekil temsilîdir)?", "Exactly {d} diagonals can be drawn from one vertex of a regular polygon. Its side is {a} cm long. What is its perimeter in cm (the figure is schematic)?", "Von einer Ecke eines regelmäßigen Vielecks aus lassen sich genau {d} Diagonalen zeichnen. Eine Seite ist {a} cm lang. Wie groß ist der Umfang in cm (die Abbildung ist schematisch)?"],
      [["Kenar sayısı {d} + 3 = {=d+3}", "Number of sides: {d} + 3 = {=d+3}", "Seitenzahl: {d} + 3 = {=d+3}"],
        "{=d+3} · {a} = {y} cm"],
      { unit: "cm", figure: (u, f) => { const { E, l } = yelpaze(f); E.ol(l[0], l[1], `${f.n(u.a)} cm`, -13); return E.s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-cokgen-zincir-orta", "mat-geometri", 11, 2, [
    // 1: köşegen sayısından kenar sayısı, oradan ikinci çokgenin iç açısı
    K({ n: ar(5, 16), k: ar(1, 8), D: "n * (n - 3) / 2", m: "n + k" }, "180 - 360 / m", ["360 / m", "180 - 360 / n", "180 - 360 / D", "180 - 180 / m"], [TAM("360 / m", 2)],
      ["Dışbükey bir çokgenin toplam {D} köşegeni vardır. Kenar sayısı bu çokgeninkinden {k} fazla olan düzgün bir çokgenin bir iç açısı kaç derecedir (şekil temsilîdir)?", "A convex polygon has {D} diagonals in all. What is the size in degrees of one interior angle of a regular polygon with {k} more sides than this one (the figure is schematic)?", "Ein konvexes Vieleck hat insgesamt {D} Diagonalen. Wie groß ist in Grad ein Innenwinkel eines regelmäßigen Vielecks, das {k} Seiten mehr hat als dieses (die Abbildung ist schematisch)?"],
      [["n(n − 3) / 2 = {D} ⇒ n(n − 3) = {=2*D} = {n} · {=n-3}, n = {n}", "n(n − 3) / 2 = {D} ⇒ n(n − 3) = {=2*D} = {n} · {=n-3}, n = {n}", "n(n − 3) / 2 = {D} ⇒ n(n − 3) = {=2*D} = {n} · {=n-3}, n = {n}"],
        ["Düzgün çokgen {n} + {k} = {m} kenarlıdır", "The regular polygon has {n} + {k} = {m} sides", "Das regelmäßige Vieleck hat {n} + {k} = {m} Seiten"],
        "180° − 360° / {m} = {y}°"],
      { unit: "°", figure: (u, f) => { const l = reg(8), p = [l[6], l[7], l[0], l[1], l[2], l[3]], A = acik(f, p, { w: 180 }); A.cz(p[0], p[2], "thin").cz(p[1], p[3], "thin").cz(p[2], p[4], "thin").cz(p[1], p[4], "thin"); return A.s; } }),
    // 2: bütün köşeleri kesilen çokgen
    K({ n: ar(4, 36), S: "(2 * n - 2) * 180" }, "n * (n - 3) / 2", ["n", "n * (2 * n - 3)", "(n + 1) * (n - 2) / 2", "n * (n - 3)"], [],
      ["Dışbükey bir çokgenin her köşesi, birbirine değmeyen düz birer kesikle kesiliyor. Elde edilen çokgenin iç açıları toplamı {S}° olduğuna göre ilk çokgenin kaç köşegeni vardır (şekilde köşelerden biri gösterilmiştir)?", "Every corner of a convex polygon is cut off by a straight cut; the cuts do not touch. The sum of the interior angles of the new polygon is {S}°. How many diagonals does the original polygon have (the figure shows one of the corners)?", "Jede Ecke eines konvexen Vielecks wird mit einem geraden Schnitt abgeschnitten; die Schnitte berühren sich nicht. Die Innenwinkelsumme des neuen Vielecks beträgt {S}°. Wie viele Diagonalen hat das ursprüngliche Vieleck (die Abbildung zeigt eine der Ecken)?"],
      [["Yeni çokgen {S} / 180 + 2 = {=2*n} kenarlıdır", "The new polygon has {S} / 180 + 2 = {=2*n} sides", "Das neue Vieleck hat {S} / 180 + 2 = {=2*n} Seiten"],
        ["Her köşe ikiye ayrıldığından ilk çokgen {=2*n} / 2 = {n} kenarlıdır", "Every corner became two, so the original has {=2*n} / 2 = {n} sides", "Aus jeder Ecke wurden zwei, also hat das ursprüngliche {=2*n} / 2 = {n} Seiten"],
        "{n} · ({n} − 3) / 2 = {y}"],
      { figure: (u, f) => { const c = [0, 0], p = [-1.6, -1.5], q = [1.6, -1.5], x = ara(c, p, 0.4), y = ara(c, q, 0.4), E = sekil(f, { c, p, q }, { w: 190, h: 110, pad: 20 }); return E.cz(p, x).cz(y, q).cz(x, y).cz(x, c, "dash").cz(c, y, "dash").s; } }),
    // 3: köşegenle ayrılan iki parçanın açı toplamlarından ilk çokgen
    K({ p: ar(3, 14), q: ar(3, 14), n: "p + q - 2", A: "(p - 2) * 180", B: "(q - 2) * 180" }, "180 - 360 / n", ["180 - 360 / (p + q)", "360 / n", "180 - 360 / (p + q - 4)", "180 - 360 / q"], ["p < q", "n >= 5", TAM("360 / n", 2)],
      ["Düzgün bir çokgen, bir köşegeni boyunca kesilerek iki çokgene ayrılıyor. Parçaların iç açıları toplamları {A}° ve {B}° olduğuna göre ilk çokgenin bir iç açısı kaç derecedir (şekil temsilîdir)?", "A regular polygon is cut along one diagonal into two polygons. The sums of their interior angles are {A}° and {B}°. What is the size of one interior angle of the original polygon in degrees (the figure is schematic)?", "Ein regelmäßiges Vieleck wird entlang einer Diagonale in zwei Vielecke zerschnitten. Deren Innenwinkelsummen sind {A}° und {B}°. Wie groß ist in Grad ein Innenwinkel des ursprünglichen Vielecks (die Abbildung ist schematisch)?"],
      [["Köşegen çokgenin açılarını bölüştürür: toplam {A}° + {B}° = {=A+B}°", "The diagonal only splits the angles: the total is {A}° + {B}° = {=A+B}°", "Die Diagonale teilt nur die Winkel auf: zusammen {A}° + {B}° = {=A+B}°"],
        "{=A+B} / 180 + 2 = {n}",
        "180° − 360° / {n} = {y}°"],
      { unit: "°", figure: (u, f) => { const l = reg(10).slice(0, 8), E = acik(f, l); E.cz(l[1], l[5], "acc"); return E.s; } }),
    // 4: her adımda bütün köşeler kesiliyor; adım sayısı
    K({ n: ar(3, 8), k: ar(2, 5), S: "(n * pow(2, k) - 2) * 180" }, "k", ["k + 1", "k - 1", "pow(2, k)", "n * pow(2, k) - n"], [],
      ["{n} kenarlı dışbükey bir çokgenle başlanıyor. Her adımda, o anki çokgenin bütün köşeleri birbirine değmeyen düz kesiklerle kesiliyor. Kaçıncı adımın sonunda iç açıları toplamı {S}° olan bir çokgen elde edilir (şekilde 1. adım gösterilmiştir)?", "Start with a convex polygon with {n} sides. In each step all corners of the current polygon are cut off by straight cuts that do not touch. After how many steps is the sum of the interior angles {S}° (the figure shows step 1)?", "Man beginnt mit einem konvexen Vieleck mit {n} Seiten. In jedem Schritt werden alle Ecken des jeweiligen Vielecks mit geraden Schnitten abgeschnitten, die sich nicht berühren. Nach wie vielen Schritten beträgt die Innenwinkelsumme {S}° (die Abbildung zeigt Schritt 1)?"],
      [["Son çokgenin kenar sayısı {S} / 180 + 2 = {=n*pow(2,k)}", "Number of sides at the end: {S} / 180 + 2 = {=n*pow(2,k)}", "Seitenzahl am Ende: {S} / 180 + 2 = {=n*pow(2,k)}"],
        ["Her adımda kenar sayısı 2 katına çıkar: {n} · 2<sup>x</sup> = {=n*pow(2,k)}", "Each step doubles the number of sides: {n} · 2<sup>x</sup> = {=n*pow(2,k)}", "Jeder Schritt verdoppelt die Seitenzahl: {n} · 2<sup>x</sup> = {=n*pow(2,k)}"],
        "2<sup>x</sup> = {=pow(2,k)} ⇒ x = {y}"],
      { figure: (u, f) => { const l = reg(u.n), E = sekil(f, adli(l), { w: 160, h: 140, pad: 16 }); E.cok(l, "dash").cok(kesik(l, () => true, 0.28), "obj"); return E.s; } }),
    // 5: birer atlayarak birleştirilen köşeler
    K({ t: ar(3, 40) }, "(t + 1) * (t - 2) / 2", ["t * (t - 3) / 2", "(2 * t + 2) * (2 * t - 1) / 2", "(t + 1) * (t - 2)", "t + 1"], [],
      ["Bir iç açısı, bir dış açısının {t} katı olan düzgün bir çokgenin köşeleri birer atlanarak birleştiriliyor ve yeni bir düzgün çokgen elde ediliyor. Yeni çokgenin kaç köşegeni vardır (şekil temsilîdir)?", "In a regular polygon each interior angle is {t} times an exterior angle. Joining every second vertex gives a new regular polygon. How many diagonals does the new polygon have (the figure is schematic)?", "In einem regelmäßigen Vieleck ist jeder Innenwinkel {t}-mal so groß wie ein Außenwinkel. Verbindet man jede zweite Ecke, entsteht ein neues regelmäßiges Vieleck. Wie viele Diagonalen hat das neue Vieleck (die Abbildung ist schematisch)?"],
      [["Dış açı x ise {t}x + x = 180°, x = 180° / {=t+1}", "With exterior angle x: {t}x + x = 180°, so x = 180° / {=t+1}", "Mit dem Außenwinkel x gilt {t}x + x = 180°, also x = 180° / {=t+1}"],
        ["İlk çokgen 360° / x = {=2*t+2} kenarlıdır; yeni çokgen {=t+1} kenarlıdır", "The first polygon has 360° / x = {=2*t+2} sides; the new one has {=t+1}", "Das erste Vieleck hat 360° / x = {=2*t+2} Seiten, das neue {=t+1}"],
        "{=t+1} · {=t-2} / 2 = {y}"],
      { figure: (u, f) => { const l = reg(12).slice(0, 7), E = acik(f, l); for (let i = 0; i + 2 < 7; i += 2) E.cz(l[i], l[i + 2], "acc"); E.nk(l[0], l[2], l[4], l[6]); return E.s; } }),
  ]);

  // ---------- 3) zor ----------
  const ILK = "(floor(log(360 / (180 - th) / n) / log(2)) + 1)";
  kalip("mat-11-cokgen-zincir-zor", "mat-geometri", 11, 3, [
    // 1: köşe kesme yinelenince iç açının eşiği aşması
    K({ n: v(3, 4, 5, 6), th: ar(150, 177) }, ILK, ["y + 1", "y - 1", "y + 2", "floor(360 / (180 - th) / n)"], ["y >= 2", "abs(360 / (180 - th) / n - pow(2, y - 1)) > 0.000001"],
      ["{n} kenarlı bir düzgün çokgenin bütün köşeleri kesilerek iç açıları eşit bir çokgen elde ediliyor; aynı işlem yeni çokgene, sonra onun sonucuna art arda uygulanıyor ve her adımda iç açılar eşit kalıyor. En az kaçıncı adımdan sonra bir iç açı {th}° değerini aşar (şekilde 1. adım)?", "All corners of a regular {n}-gon are cut off so that a polygon with equal interior angles results; the same step is then applied again and again, the angles staying equal each time. After which step, at the earliest, is one interior angle greater than {th}° (the figure shows step 1)?", "Alle Ecken eines regelmäßigen {n}-Ecks werden so abgeschnitten, dass ein Vieleck mit gleich großen Innenwinkeln entsteht; derselbe Schritt wird immer wieder angewendet, wobei die Winkel gleich bleiben. Nach dem wievielten Schritt ist ein Innenwinkel frühestens größer als {th}° (die Abbildung zeigt Schritt 1)?"],
      [["m kenarlı eş açılı çokgende iç açı 180° − 360° / m > {th}° ⇒ m > 360 / {=180-th} = {=360/(180-th):2}", "In an equiangular m-gon the angle is 180° − 360° / m > {th}° ⇒ m > 360 / {=180-th} = {=360/(180-th):2}", "Im gleichwinkligen m-Eck ist der Winkel 180° − 360° / m > {th}° ⇒ m > 360 / {=180-th} = {=360/(180-th):2}"],
        ["x adımdan sonra m = {n} · 2<sup>x</sup>", "After x steps m = {n} · 2<sup>x</sup>", "Nach x Schritten ist m = {n} · 2<sup>x</sup>"],
        ["{=y-1}. adımda m = {=n*pow(2,y-1)} yetmez, sonraki adımda m = {=n*pow(2,y)} yeter: {y}", "Step {=y-1} gives m = {=n*pow(2,y-1)}, not enough; the next gives m = {=n*pow(2,y)}, enough: {y}", "Schritt {=y-1} ergibt m = {=n*pow(2,y-1)}, zu wenig; der nächste ergibt m = {=n*pow(2,y)}, genug: {y}"]],
      { figure: (u, f) => { const l = reg(u.n), E = sekil(f, adli(l), { w: 160, h: 140, pad: 16 }); E.cok(l, "dash").cok(kesik(l, () => true, 0.29), "obj"); return E.s; } }),
    // 2: iki köşe kesilince artan köşegen sayısı
    K({ n: ar(4, 40), k: "2 * n - 1" }, "n * 180", ["(n - 2) * 180", "(n + 2) * 180", "(n - 1) * 180", "k * 180"], [],
      ["Dışbükey bir çokgenin iki köşesi, birbirine değmeyen düz birer kesikle kesilince köşegen sayısı {k} artıyor. Oluşan yeni çokgenin iç açıları toplamı kaç derecedir (şekil temsilîdir)?", "Cutting off two corners of a convex polygon with two straight cuts that do not touch increases its number of diagonals by {k}. What is the sum of the interior angles of the new polygon in degrees (the figure is schematic)?", "Schneidet man zwei Ecken eines konvexen Vielecks mit zwei geraden, sich nicht berührenden Schnitten ab, steigt die Zahl der Diagonalen um {k}. Wie groß ist in Grad die Innenwinkelsumme des neuen Vielecks (die Abbildung ist schematisch)?"],
      [["n kenar n + 2 olur; köşegen artışı (n + 2)(n − 1) / 2 − n(n − 3) / 2 = 2n − 1", "n sides become n + 2; the diagonals increase by (n + 2)(n − 1) / 2 − n(n − 3) / 2 = 2n − 1", "Aus n Seiten werden n + 2; die Diagonalen nehmen um (n + 2)(n − 1) / 2 − n(n − 3) / 2 = 2n − 1 zu"],
        "2n − 1 = {k} ⇒ n = {n}",
        ["Yeni çokgen {=n+2} kenarlıdır: ({=n+2} − 2) · 180° = {y}°", "The new polygon has {=n+2} sides: ({=n+2} − 2) · 180° = {y}°", "Das neue Vieleck hat {=n+2} Seiten: ({=n+2} − 2) · 180° = {y}°"]],
      { unit: "°", figure: (u, f) => { const l = reg(9).slice(0, 6), m = [l[0], ...kesik(l, (i) => i === 1 || i === 4, 0.3).slice(1)], E = acik(f, m, { w: 200, h: 130 }); E.cz(ara(l[1], l[0], 0.3), l[1], "dash").cz(l[1], ara(l[1], l[2], 0.3), "dash").cz(ara(l[4], l[3], 0.3), l[4], "dash").cz(l[4], ara(l[4], l[5], 0.3), "dash"); return E.s; } }),
    // 3: köşegen sayıları farkından iki çokgenin açı toplamı
    K({ n: ar(4, 24), k: v(2, 4, 5, 6), D: "k * (2 * n + k - 3) / 2" }, "(2 * n + k - 4) * 180", ["(2 * n + k - 2) * 180", "(n + k - 2) * 180", "(2 * n - 4) * 180", "(2 * n + k) * 180"], ["D % 1 == 0"],
      ["İki dışbükey çokgenden birinin kenar sayısı diğerininkinden {k} fazla, köşegen sayısı ise {D} fazladır. İki çokgenin bütün iç açılarının toplamı kaç derecedir (şekil temsilîdir)?", "One of two convex polygons has {k} more sides and {D} more diagonals than the other. What is the sum of all the interior angles of both polygons in degrees (the figure is schematic)?", "Von zwei konvexen Vielecken hat eines {k} Seiten und {D} Diagonalen mehr als das andere. Wie groß ist in Grad die Summe aller Innenwinkel beider Vielecke (die Abbildung ist schematisch)?"],
      [["Küçük çokgen n kenarlı olsun: (n + {k})(n {if:k < 3|−|+} {=abs(k-3)}) / 2 − n(n − 3) / 2 = {D}", "Let the smaller polygon have n sides: (n + {k})(n {if:k < 3|−|+} {=abs(k-3)}) / 2 − n(n − 3) / 2 = {D}", "Das kleinere Vieleck habe n Seiten: (n + {k})(n {if:k < 3|−|+} {=abs(k-3)}) / 2 − n(n − 3) / 2 = {D}"],
        "{=2*k}n {if:k < 3|−|+} {=abs(k*(k-3))} = {=2*D} ⇒ n = {n}",
        ["Kenar sayıları {n} ve {=n+k}", "The numbers of sides are {n} and {=n+k}", "Die Seitenzahlen sind {n} und {=n+k}"],
        "({=n-2} + {=n+k-2}) · 180° = {y}°"],
      { unit: "°", figure: (u, f) => { const p = reg(7).slice(0, 5), q = reg(11).slice(0, 7).map((t) => [t[0] + 4.6, t[1]]); const E = sekil(f, { ...adli(p), ...adli(q, "q"), a: [-1.4, -0.4], b: [7.6, 3.6] }, { w: 260, h: 140, pad: 14 }); [p, q].forEach((l) => { for (let i = 0; i + 1 < l.length; i++) E.cz(l[i], l[i + 1]); const a = l[l.length - 1], b = l[0], m = [(a[0] + b[0]) / 2 - 0.7, (a[1] + b[1]) / 2 + 0.5]; E.cz(a, m, "dash").cz(m, b, "dash"); }); return E.s; } }),
    // 4: ortak kenar uçlarındaki geniş açıdan iki eş çokgenin çevresi
    K({ n: v(5, 6, 8, 9, 10, 12, 15, 18, 20), a: ar(2, 9), r: "360 - 720 / n" }, "(2 * n - 2) * a", ["2 * n * a", "(n - 1) * a", "(2 * n - 1) * a", "(2 * n - 4) * a"], [],
      ["Kenarı {a} cm olan iki eş düzgün çokgen, iç bölgeleri üst üste gelmeden bir kenarları boyunca birleştiriliyor. Oluşan çokgenin, ortak kenarın uçlarından birindeki iç açısı {r}° olduğuna göre çevresi kaç cm'dir (çokgenler kısmen çizilmiştir)?", "Two congruent regular polygons with side {a} cm are joined along one side without overlapping. The interior angle of the resulting polygon at an end of the common side is {r}°. What is its perimeter in cm (the polygons are only partly drawn)?", "Zwei kongruente regelmäßige Vielecke mit der Seitenlänge {a} cm werden ohne Überlappung entlang einer Seite aneinandergesetzt. Der Innenwinkel des entstehenden Vielecks an einem Ende der gemeinsamen Seite beträgt {r}°. Wie groß ist sein Umfang in cm (die Vielecke sind nur teilweise gezeichnet)?"],
      [["Her çokgenin bir iç açısı {r}° / 2 = {=r/2}°", "Each polygon has an interior angle of {r}° / 2 = {=r/2}°", "Jedes Vieleck hat den Innenwinkel {r}° / 2 = {=r/2}°"],
        ["Dış açı {=180-r/2}°, kenar sayısı 360 / {=180-r/2} = {n}", "Exterior angle {=180-r/2}°, number of sides 360 / {=180-r/2} = {n}", "Außenwinkel {=180-r/2}°, Seitenzahl 360 / {=180-r/2} = {n}"],
        ["Çevrede 2 · {n} − 2 = {=2*n-2} kenar vardır", "The outline has 2 · {n} − 2 = {=2*n-2} sides", "Der Rand hat 2 · {n} − 2 = {=2*n-2} Seiten"],
        "{=2*n-2} · {a} = {y} cm"],
      { unit: "cm", figure: (u, f) => { const p = reg(u.n), q = reg(u.n, -1), l = [p[u.n - 1], p[0], p[1], p[2]], m = [q[u.n - 1], q[0], q[1], q[2]], E = sekil(f, { ...adli(l), ...adli(m, "q"), s: [-1.6, 0] }, { w: 170, h: 160, pad: 30 }); [l, m].forEach((d, j) => { for (let i = 0; i < 3; i++) E.cz(d[i], d[i + 1]); yayla(E, d[0], d[3], [(d[0][0] + d[3][0]) / 2, (d[0][1] + d[3][1]) / 2 + (j ? -0.9 : 0.9)]); }); E.cz(p[0], p[1], "dash"); const o = E.P(p[0]), A = Math.PI - (2 * Math.PI) / u.n; E.ol(p[1], p[2], `${f.n(u.a)} cm`, -12, { a: "start" }); const pts = Array.from({ length: 25 }, (_, i) => { const t = -A + (2 * A * i) / 24; return [o[0] + 13 * Math.cos(t), o[1] - 13 * Math.sin(t)]; }); E.s.add(f.polyline(pts, "thin"), f.text(o[0] + 34, o[1] - 17, `${f.n(u.r)}°`, { size: 12 })); return E.s; } }),
    // 5: ilk çokgenin köşegen sayısı ikinci çokgenin kenar sayısı
    K({ n: ar(6, 36), S: "(n - 2) * 180", D: "n * (n - 3) / 2" }, "(D - 2) * 180", ["D * 180", "(n * (n - 3) - 2) * 180", "(n * (n - 2) / 2 - 2) * 180", "(D - 1) * 180"], [],
      ["İç açıları toplamı {S}° olan dışbükey bir çokgenin köşegen sayısı kadar kenarı olan ikinci bir çokgen çiziliyor. İkinci çokgenin iç açıları toplamı kaç derecedir (şekil temsilîdir)?", "A convex polygon has an interior angle sum of {S}°. A second polygon is drawn that has as many sides as the first one has diagonals. What is the sum of the interior angles of the second polygon in degrees (the figure is schematic)?", "Ein konvexes Vieleck hat die Innenwinkelsumme {S}°. Ein zweites Vieleck wird gezeichnet, das so viele Seiten hat, wie das erste Diagonalen hat. Wie groß ist in Grad die Innenwinkelsumme des zweiten Vielecks (die Abbildung ist schematisch)?"],
      [["İlk çokgen {S} / 180 + 2 = {n} kenarlıdır", "The first polygon has {S} / 180 + 2 = {n} sides", "Das erste Vieleck hat {S} / 180 + 2 = {n} Seiten"],
        ["Köşegen sayısı {n} · {=n-3} / 2 = {D}", "Number of diagonals: {n} · {=n-3} / 2 = {D}", "Anzahl der Diagonalen: {n} · {=n-3} / 2 = {D}"],
        "({D} − 2) · 180° = {y}°"],
      { unit: "°", figure: (u, f) => { const l = reg(8).slice(0, 5), E = acik(f, l); E.cz(l[0], l[2], "thin").cz(l[0], l[3], "thin").cz(l[1], l[3], "thin").cz(l[1], l[4], "thin").cz(l[2], l[4], "thin"); return E.s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  const uclu = (tr, en, de) => [tr, en, de];
  yazili("yazili-mat-11-cokgen-zincir", "mat-geometri", 11, 2, [
    // 1: kartondan art arda köşe kesme
    { vars: { n: ar(4, 8), k: ar(2, 4), j: ar(2, 6), d: "n + k + j - 3" }, where: [],
      text: ["{n} kenarlı dışbükey bir kartondan her kesimde bir köşe düz bir çizgi boyunca kesilip atılıyor; çizgi o köşede birleşen iki kenarı keser (şekilde bir kesim).", "From a convex cardboard polygon with {n} sides one corner is cut off along a straight line in each cut; the line crosses the two sides meeting at that corner (the figure shows one cut).", "Von einem konvexen Kartonvieleck mit {n} Seiten wird bei jedem Schnitt eine Ecke entlang einer Geraden abgeschnitten; die Gerade trifft die beiden Seiten an dieser Ecke (die Abbildung zeigt einen Schnitt)."],
      figure: (u, f) => { const l = reg(u.n), E = sekil(f, adli(l), { w: 160, h: 140, pad: 16 }); E.cok(l, "dash").cok(kesik(l, (i) => i === 2, 0.3), "obj"); return E.s; },
      parts: [M(["kenar", "sides", "Seiten"], "n + k", uclu("{k} kesimden sonra çokgenin kaç kenarı olur?", "How many sides does the polygon have after {k} cuts?", "Wie viele Seiten hat das Vieleck nach {k} Schnitten?"), uclu("Her kesim kenar sayısını 1 artırır: {n} + {k} = {=n+k}", "Each cut adds one side: {n} + {k} = {=n+k}", "Jeder Schnitt bringt eine Seite dazu: {n} + {k} = {=n+k}")),
        M("°", "(n + k - 2) * 180", uclu("Bu çokgenin iç açıları toplamı kaç derecedir?", "What is the sum of its interior angles in degrees?", "Wie groß ist seine Innenwinkelsumme in Grad?"), uclu("({=n+k} − 2) · 180° = {=(n+k-2)*180}°", "({=n+k} − 2) · 180° = {=(n+k-2)*180}°", "({=n+k} − 2) · 180° = {=(n+k-2)*180}°")),
        M(["kesim", "cuts", "Schnitte"], "d + 3 - n", uclu("Bir köşeden {d} köşegen çizilebilen bir çokgen elde etmek için baştan beri toplam kaç kesim yapılmalıdır?", "How many cuts in all, counted from the start, give a polygon with {d} diagonals from one vertex?", "Wie viele Schnitte braucht man von Anfang an, damit von einer Ecke {d} Diagonalen ausgehen?"), uclu("Kenar sayısı {d} + 3 = {=d+3} olmalı: {=d+3} − {n} = {=d+3-n}", "The number of sides must be {d} + 3 = {=d+3}: {=d+3} − {n} = {=d+3-n}", "Die Seitenzahl muss {d} + 3 = {=d+3} sein: {=d+3} − {n} = {=d+3-n}"))] },
    // 2: telden önce bir, sonra başka bir düzgün çokgen
    { vars: { n: v(3, 4, 5, 6), m: v(6, 8, 9, 10, 12, 15), b: ar(2, 8), a: "m * b / n" }, where: ["m > n", "a % 1 == 0", "a <= 30"],
      text: ["Bir tel, kenarı {a} cm olan {n} kenarlı düzgün çokgen biçimindedir. Tel açılıp {m} kenarlı düzgün çokgen biçiminde yeniden bükülüyor.", "A wire has the shape of a regular {n}-gon with side {a} cm. It is straightened and bent again into a regular {m}-gon.", "Ein Draht hat die Form eines regelmäßigen {n}-Ecks mit der Seitenlänge {a} cm. Er wird gerade gebogen und zu einem regelmäßigen {m}-Eck geformt."],
      figure: (u, f) => { const l = reg(u.n), E = sekil(f, adli(l), { w: 130, h: 120, pad: 40 }); E.cok(l, "ln").ol(l[0], l[1], `${f.n(u.a)} cm`, 16); return E.s; },
      parts: [M("cm", "n * a", uclu("Telin uzunluğu kaç cm'dir?", "How long is the wire in cm?", "Wie lang ist der Draht in cm?"), uclu("{n} · {a} = {=n*a} cm", "{n} · {a} = {=n*a} cm", "{n} · {a} = {=n*a} cm")),
        M("cm", "b", uclu("Yeni çokgenin bir kenarı kaç cm'dir?", "How long is one side of the new polygon in cm?", "Wie lang ist eine Seite des neuen Vielecks in cm?"), uclu("{=n*a} / {m} = {b} cm", "{=n*a} / {m} = {b} cm", "{=n*a} / {m} = {b} cm")),
        M("°", "360 / n - 360 / m", uclu("Bir iç açı, bükme sonrasında kaç derece büyür?", "By how many degrees does one interior angle grow after bending?", "Um wie viel Grad wird ein Innenwinkel durch das Umbiegen größer?"), uclu("İlk iç açı 180° − {=360/n}° = {=180-360/n}°, yeni iç açı 180° − {=360/m}° = {=180-360/m}°; fark {=360/n-360/m}°", "First angle 180° − {=360/n}° = {=180-360/n}°, new angle 180° − {=360/m}° = {=180-360/m}°; difference {=360/n-360/m}°", "Erster Winkel 180° − {=360/n}° = {=180-360/n}°, neuer Winkel 180° − {=360/m}° = {=180-360/m}°; Unterschied {=360/n-360/m}°"))] },
    // 3: bir açısı farklı çokgen
    { vars: { n: ar(5, 16), al: ar(100, 170), be: "(n - 2) * 180 - (n - 1) * al" }, where: ["be >= 40", "be <= 175", "be != al"],
      text: ["Dışbükey bir çokgenin bir iç açısı {be}°, diğer bütün iç açıları {al}°'dir (şekil temsilîdir).", "One interior angle of a convex polygon is {be}°, all its other interior angles are {al}° (the figure is schematic).", "Ein Innenwinkel eines konvexen Vielecks beträgt {be}°, alle anderen Innenwinkel betragen {al}° (die Abbildung ist schematisch)."],
      figure: (u, f) => { const ex = (d) => ((180 - d) * Math.PI) / 180, yon = [0, ex(u.be), ex(u.be) + ex(u.al), ex(u.be) + 2 * ex(u.al)], l = yon.reduce((s, a) => [...s, [s[s.length - 1][0] + Math.cos(a), s[s.length - 1][1] + Math.sin(a)]], [[0, 0]]), E = acik(f, l, { w: 230, h: 170, pad: 24 }); E.aci(l[1], l[0], l[2], `${f.n(u.be)}°`, 16, 20).aci(l[2], l[1], l[3], `${f.n(u.al)}°`, 16, 20); return E.s; },
      parts: [M(["kenar", "sides", "Seiten"], "n", uclu("Çokgen kaç kenarlıdır?", "How many sides does the polygon have?", "Wie viele Seiten hat das Vieleck?"), uclu("Dış açılar toplamı 360°: (n − 1) · {=180-al}° + {=180-be}° = 360° ⇒ n = {n}", "The exterior angles add up to 360°: (n − 1) · {=180-al}° + {=180-be}° = 360° ⇒ n = {n}", "Die Außenwinkel ergeben 360°: (n − 1) · {=180-al}° + {=180-be}° = 360° ⇒ n = {n}")),
        M(["köşegen", "diagonals", "Diagonalen"], "n * (n - 3) / 2", uclu("Bu çokgenin kaç köşegeni vardır?", "How many diagonals does it have?", "Wie viele Diagonalen hat es?"), uclu("{n} · {=n-3} / 2 = {=n*(n-3)/2}", "{n} · {=n-3} / 2 = {=n*(n-3)/2}", "{n} · {=n-3} / 2 = {=n*(n-3)/2}")),
        M("°", "(n - 1) * 180", uclu("Açısı {be}° olan köşe, iki komşu kenarı kesen düz bir çizgiyle kesilirse yeni çokgenin iç açıları toplamı kaç derece olur?", "If the corner with the angle {be}° is cut off by a straight line crossing its two sides, what is the interior angle sum of the new polygon in degrees?", "Wird die Ecke mit dem Winkel {be}° durch eine Gerade abgeschnitten, die ihre beiden Seiten trifft: Wie groß ist die Innenwinkelsumme des neuen Vielecks in Grad?"), uclu("Yeni çokgen {=n+1} kenarlıdır: ({=n+1} − 2) · 180° = {=(n-1)*180}°", "The new polygon has {=n+1} sides: ({=n+1} − 2) · 180° = {=(n-1)*180}°", "Das neue Vieleck hat {=n+1} Seiten: ({=n+1} − 2) · 180° = {=(n-1)*180}°"))] },
    // 4: yelpaze üçgenlerinden biri atılıyor
    { vars: { t: ar(5, 40) }, where: [],
      text: ["Dışbükey bir çokgen, bir köşesinden çizilen bütün köşegenlerle {t} üçgene ayrılıyor (şekil temsilîdir).", "A convex polygon is divided into {t} triangles by all the diagonals from one of its vertices (the figure is schematic).", "Ein konvexes Vieleck wird durch alle Diagonalen, die von einer Ecke ausgehen, in {t} Dreiecke zerlegt (die Abbildung ist schematisch)."],
      figure: (u, f) => yelpaze(f).E.s,
      parts: [M(["kenar", "sides", "Seiten"], "t + 2", uclu("Çokgen kaç kenarlıdır?", "How many sides does the polygon have?", "Wie viele Seiten hat das Vieleck?"), uclu("Üçgen sayısı kenar sayısından 2 eksiktir: {t} + 2 = {=t+2}", "There are 2 fewer triangles than sides: {t} + 2 = {=t+2}", "Es gibt 2 Dreiecke weniger als Seiten: {t} + 2 = {=t+2}")),
        M(["köşegen", "diagonals", "Diagonalen"], "(t + 2) * (t - 1) / 2", uclu("Çokgenin toplam kaç köşegeni vardır?", "How many diagonals does the polygon have in all?", "Wie viele Diagonalen hat das Vieleck insgesamt?"), uclu("{=t+2} · {=t-1} / 2 = {=(t+2)*(t-1)/2}", "{=t+2} · {=t-1} / 2 = {=(t+2)*(t-1)/2}", "{=t+2} · {=t-1} / 2 = {=(t+2)*(t-1)/2}")),
        M("°", "(t - 1) * 180", uclu("En baştaki üçgen kesilip atılırsa kalan çokgenin iç açıları toplamı kaç derece olur?", "If the first of the triangles is cut away, what is the interior angle sum of the remaining polygon in degrees?", "Wird das erste der Dreiecke abgeschnitten: Wie groß ist die Innenwinkelsumme des restlichen Vielecks in Grad?"), uclu("Geriye {=t-1} üçgen kalır: {=t-1} · 180° = {=(t-1)*180}°", "{=t-1} triangles remain: {=t-1} · 180° = {=(t-1)*180}°", "Es bleiben {=t-1} Dreiecke: {=t-1} · 180° = {=(t-1)*180}°"))] },
    // 5: yan yana dizilen düzgün altıgenler
    { vars: { k: ar(2, 6), a: ar(2, 9) }, where: [],
      text: ["Kenarı {a} cm olan {k} eş düzgün altıgen, komşu iki altıgen birer kenarı paylaşacak biçimde düz bir sıra hâlinde diziliyor; ortak kenarlar silinince tek bir çokgen kalıyor.", "{k} congruent regular hexagons with side {a} cm are placed in a straight row so that neighbouring hexagons share a side; after the shared sides are erased a single polygon remains.", "{k} kongruente regelmäßige Sechsecke mit der Seitenlänge {a} cm werden in einer geraden Reihe so angeordnet, dass sich benachbarte eine Seite teilen; nach dem Löschen der gemeinsamen Seiten bleibt ein einziges Vieleck."],
      figure: (u, f) => { const r3 = Math.sqrt(3), N = {}, H = Array.from({ length: u.k }, (_, i) => Array.from({ length: 6 }, (_, j) => [i * r3 + Math.cos(((30 + 60 * j) * Math.PI) / 180), Math.sin(((30 + 60 * j) * Math.PI) / 180)])); H.forEach((h, i) => h.forEach((p, j) => (N[`h${i}${j}`] = p))); const E = sekil(f, N, { w: 250, h: 100, pad: 48 }); H.forEach((h) => E.cok(h, "ln")); E.ol(H[0][2], H[0][3], `${f.n(u.a)} cm`, -24); return E.s; },
      parts: [M(["kenar", "sides", "Seiten"], "4 * k + 2", uclu("Oluşan çokgenin kaç kenarı vardır?", "How many sides does the resulting polygon have?", "Wie viele Seiten hat das entstandene Vieleck?"), uclu("6 · {k} kenardan {=k-1} ortak kenarın ikişer sayılışı çıkar: {=6*k} − {=2*(k-1)} = {=4*k+2}", "From 6 · {k} sides remove each of the {=k-1} shared sides twice: {=6*k} − {=2*(k-1)} = {=4*k+2}", "Von 6 · {k} Seiten zieht man jede der {=k-1} gemeinsamen Seiten zweimal ab: {=6*k} − {=2*(k-1)} = {=4*k+2}")),
        M("°", "4 * k * 180", uclu("Bu çokgenin iç açıları toplamı kaç derecedir?", "What is the sum of its interior angles in degrees?", "Wie groß ist seine Innenwinkelsumme in Grad?"), uclu("({=4*k+2} − 2) · 180° = {=720*k}°", "({=4*k+2} − 2) · 180° = {=720*k}°", "({=4*k+2} − 2) · 180° = {=720*k}°")),
        M("cm", "(4 * k + 2) * a", uclu("Bu çokgenin çevresi kaç cm'dir?", "What is its perimeter in cm?", "Wie groß ist sein Umfang in cm?"), uclu("{=4*k+2} · {a} = {=(4*k+2)*a} cm", "{=4*k+2} · {a} = {=(4*k+2)*a} cm", "{=4*k+2} · {a} = {=(4*k+2)*a} cm"))] },
  ]);
})();
