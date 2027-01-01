// MATEMATİK · 11. sınıf (Maarif MAT.11 iki nicel değişkenli veri): oran ve değişim oranı — birim fiyat, kat ile fark, başlangıç değeri varken ortalama oran, birim dönüştürme, aralık hızı,
// karışık birimli eğim, yoğunluk, iki doğrunun hızı, ağırlıklı hız, yakıt tüketimi, eşik, ölçek birimi, kişi başı, tahliye süresi, yay, açık uçlu.
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-veri-oran.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e, k = 0) => `abs((${e}) * ${10 ** k} - round((${e}) * ${10 ** k})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek): çeldiriciler cevaptan ve birbirinden ayrı, işaretler olumlu
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { eksi, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, ...(eksi ? [] : ["y > 0", ...ds.map((d) => `(${d}) > 0`)]), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  // test kalıbı: 5 kurgu ayrı düzenek
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  // açık uçlu: madde(birim, cevap, ondalık, soru, çözüm)
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  // koordinat düzlemi: x ve y aralığı, piksel boyutu; fn eğri çizer, iz bir noktayı eksenlere kesik çizgiyle bağlar
  const eksen = (f, { x: [a, b], y: [c, d], w = 300, h = 200, ax = "x", ay = "y", sol = 34 }) => {
    const s = f.svg(w, h), X = (t) => sol + ((t - a) / (b - a)) * (w - sol - 30), Y = (t) => h - 24 - ((t - c) / (d - c)) * (h - 50);
    const y0 = Y(Math.max(c, 0)), x0 = X(Math.max(a, 0));
    const E = {
      s, X, Y,
      cerceve: () => { s.add(f.arrow(X(a), y0, X(b) + 12, y0, "thin", 7), f.arrow(x0, Y(c), x0, Y(d) - 12, "thin", 7), f.text(X(b) + 16, y0 - 10, ax, { size: 12, cls: "mut" }), f.text(x0 + 8, Y(d) - 14, ay, { size: 12, cls: "mut", a: "start" })); return E; },
      fn: (g, p = a, q = b, cls = "plot", n = 90) => { let l = []; const bas = () => { if (l.length > 1) s.add(f.polyline(l, cls)); l = []; }; for (let i = 0; i <= n; i++) { const t = p + ((q - p) * i) / n, u = g(t); if (Number.isFinite(u) && u >= c - 1e-9 && u <= d + 1e-9) l.push([X(t), Y(u)]); else bas(); } bas(); return E; },
      alan: (g, p, q, alt = () => 0, n = 60, cls = "liq") => { const l = []; for (let i = 0; i <= n; i++) l.push([X(p + ((q - p) * i) / n), Y(g(p + ((q - p) * i) / n))]); for (let i = n; i >= 0; i--) l.push([X(p + ((q - p) * i) / n), Y(alt(p + ((q - p) * i) / n))]); s.add(f.poly(l, cls)); return E; },
      nk: (p, q) => { s.add(f.dot(X(p), Y(q), 3)); return E; },
      xt: (t, et, dy = 13, dx = 0) => { s.add(f.line(X(t), y0 - 3, X(t), y0 + 3, "thin"), f.text(X(t) + dx, y0 + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true })); return E; },
      yt: (t, et, dx = -7, dy = 0) => { s.add(f.line(x0 - 3, Y(t), x0 + 3, Y(t), "thin"), f.text(x0 + dx, Y(t) + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true, a: dx < 0 ? "end" : "start" })); return E; },
      iz: (p, q) => { s.add(f.line(X(p), Y(q), X(p), y0, "dash"), f.line(X(p), Y(q), x0, Y(q), "dash")); return E; },
      yaz: (p, q, et, dx = 0, dy = 0, o = {}) => { s.add(f.text(X(p) + dx, Y(q) + dy, et, { size: 12, halo: true, ...o })); return E; },
    };
    return E;
  };
  const eT = (t) => [t, t, t];
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 13 }, o));
  const ok = (f, a, b, r1, r2, cls) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return f.arrow(a[0] + u[0] * r1, a[1] + u[1] * r1, b[0] - u[0] * r2, b[1] - u[1] * r2, cls || "acc", 7); };
  const satirT = (f, ad, u, ilk = 70, hucre = 44) => { const n = ad[0].length - 1, s = f.svg(ilk + n * hucre + 8, ad.length * 30 + 8); s.add(f.table(4, 4, [ilk, ...Array(n).fill(hucre)], 30, ad)); return s; };
  // ızgaralı düzlem: x 0..xn (adım ax), y 0..ym (adım ay); eksen adları xa, ya
  const izgara = (f, { xn, ym, ax = 1, ay = 1, xa, ya, w = 300, h = 200 }) => {
    const sol = 44, s = f.svg(w, h), X = (t) => sol + (t / xn) * (w - sol - 30), Y = (t) => h - 40 - (t / ym) * (h - 72);
    for (let i = ax; i <= xn + 1e-9; i += ax) s.add(f.line(X(i), Y(0), X(i), Y(ym), "grid"), f.text(X(i), Y(0) + 12, f.n(i), { size: 11 }));
    for (let j = ay; j <= ym + 1e-9; j += ay) s.add(f.line(X(0), Y(j), X(xn), Y(j), "grid"), f.text(X(0) - 6, Y(j), f.n(j), { size: 11, a: "end" }));
    s.add(f.arrow(X(0), Y(0), X(xn) + 18, Y(0), "thin", 7), f.arrow(X(0), Y(0), X(0), Y(ym) - 14, "thin", 7), f.text(X(0) + 9, Y(ym) - 18, ya, { size: 12, cls: "mut", a: "start" }), f.text(X(xn) + 18, h - 9, xa, { size: 12, cls: "mut", a: "end" }));
    return { s, X, Y, nk: (p, q) => s.add(f.dot(X(p), Y(q), 3.6)), yaz: (p, q, t, dx = 0, dy = 0, o = {}) => s.add(f.text(X(p) + dx, Y(q) + dy, t, { size: 12, halo: true, ...o })), cizgi: (l, cls = "plot") => s.add(f.polyline(l.map(([p, q]) => [X(p), Y(q)]), cls)) };
  };
  // sabit tohumlu kayıt üretimi: koşulu sağlayan kayıtlar
  const rasgele = (t) => () => { t = (t * 48271) % 2147483647; return t / 2147483647; };
  const uret = (tohum, adet, yap) => { const r = rasgele(tohum), z = (a, b) => a + Math.floor(r() * (b - a + 1)), L = []; for (let i = 0; i < 100000 && L.length < adet; i++) { const k = yap(z); if (k) L.push(k); } return L; };
  const sec = (T, i) => `pick(j, ${T.map((l) => l[i]).join(", ")})`;
  const kayit = (T, adlar) => Object.fromEntries(adlar.map((ad, i) => [ad, sec(T, i)]));
  const karistir = (z, l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = z(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // beş paket: kütle (kg) ve kg başına fiyat (TL); en ucuz birim fiyat tek ve en ucuz paket o değil
  const PAKET = uret(911, 50, (z) => { const m = karistir(z, [1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 5), b = m.map(() => z(2, 9)), p = m.map((v, i) => v * b[i]), en = Math.min(...b), ic = b.indexOf(en); if (b.filter((v) => v === en).length > 1 || Math.max(...p) > 48) return null; if (p[ic] === Math.min(...p) || m[ic] === Math.max(...m) || new Set(m.map((v, i) => v + "," + p[i])).size < 5) return null; const enk = b[p.indexOf(Math.min(...p))], buy = b[m.indexOf(Math.max(...m))], mx = Math.max(...b), ort = Math.round(b.reduce((t, x) => t + x, 0) / 5); const d = [...new Set([enk, buy, mx, ort, en + 1, en + 2, en + 3])].filter((v) => v !== en && v > 0); if (d.length < 4) return null; return [...m, ...p, en, ...d.slice(0, 4)]; });
  // dört fidan: ilk boy ve kaç katına çıktığı (×2); en büyük kat tek ve en çok santim uzayan başka bir fidan
  const FIDAN = uret(577, 50, (z) => { const ilk = [0, 1, 2, 3].map(() => 2 * z(3, 20)), k = [0, 1, 2, 3].map(() => z(3, 7)), son = ilk.map((v, i) => (v * k[i]) / 2), en = Math.max(...k), ie = k.indexOf(en), art = son.map((v, i) => v - ilk[i]), ia = art.indexOf(Math.max(...art)); if (k.filter((v) => v === en).length > 1 || ie === ia || Math.max(...son) > 99) return null; return [...ilk, ...son, en]; });
  // su seviyesi: eşit olmayan saat aralıkları; saat başına en hızlı artış, santim olarak en büyük artış olan aralıkta değil
  const SEVIYE = uret(1301, 50, (z) => { const sure = karistir(z, [1, 2, 3, 4]), hiz = karistir(z, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), art = sure.map((s, i) => s * hiz[i]), en = Math.max(...hiz); if (hiz[art.indexOf(Math.max(...art))] === en) return null; const t = [0], h = [z(5, 20)]; sure.forEach((s, i) => { t.push(t[i] + s); h.push(h[i] + art[i]); }); const d = [...new Set([Math.max(...art), hiz[art.indexOf(Math.max(...art))], Math.round((h[4] - h[0]) / 10), en + 1, en + 2, en - 1, en + 3])].filter((v) => v !== en && v > 0); if (d.length < 4) return null; return [...t, ...h, en, ...d.slice(0, 4)]; });

  // ---------- 1) kolay ----------
  kalip("mat-11-veri-oran-kolay", "mat-veri", 11, 1, [
    K({ j: ar(1, 50), ...kayit(PAKET, ["m0", "m1", "m2", "m3", "m4", "p0", "p1", "p2", "p3", "p4", "e", "d1", "d2", "d3", "d4"]) }, "e", ["d1", "d2", "d3", "d4"], [],
      ["Diyagramdaki A, B, C, D, E noktaları beş pirinç paketinin kütlesini (x, kg) ve fiyatını (y, TL) gösteriyor. Kilogram fiyatı en düşük olan pakette 1 kg pirinç kaç TL'ye gelir?", "The points A, B, C, D, E in the diagram show the mass (x, kg) and the price (y, TL) of five bags of rice. In the bag with the lowest price per kilogram, how many TL does 1 kg of rice cost?", "Die Punkte A, B, C, D, E im Diagramm zeigen Masse (x, kg) und Preis (y, TL) von fünf Reispackungen. Wie viel TL kostet 1 kg Reis in der Packung mit dem niedrigsten Kilopreis?"],
      [["Fiyat / kütle: " + "A {=p0}/{=m0} = {=p0/m0}, B {=p1}/{=m1} = {=p1/m1}, C {=p2}/{=m2} = {=p2/m2}, D {=p3}/{=m3} = {=p3/m3}, E {=p4}/{=m4} = {=p4/m4}", "Price / mass: A {=p0}/{=m0} = {=p0/m0}, B {=p1}/{=m1} = {=p1/m1}, C {=p2}/{=m2} = {=p2/m2}, D {=p3}/{=m3} = {=p3/m3}, E {=p4}/{=m4} = {=p4/m4}", "Preis / Masse: A {=p0}/{=m0} = {=p0/m0}, B {=p1}/{=m1} = {=p1/m1}, C {=p2}/{=m2} = {=p2/m2}, D {=p3}/{=m3} = {=p3/m3}, E {=p4}/{=m4} = {=p4/m4}"], ["En küçük oran: {y} TL/kg", "Smallest ratio: {y} TL/kg", "Kleinster Quotient: {y} TL/kg"]], {
        figure: (u, f) => { const G = izgara(f, { xn: 9, ym: 50, ax: 1, ay: 5, xa: dil(f, "x (kg)", "x (kg)", "x (kg)"), ya: "y (TL)", w: 300, h: 300 }); for (let i = 0; i < 5; i++) { const x = u["m" + i], y = u["p" + i]; G.nk(x, y); G.yaz(x, y, "ABCDE"[i], -8, -9, { cls: "b" }); } return G.s; } }),
    K({ j: ar(1, 50), ...kayit(FIDAN, ["a0", "a1", "a2", "a3", "b0", "b1", "b2", "b3", "e"]) }, "e / 2", ["max(b0 - a0, max(b1 - a1, max(b2 - a2, b3 - a3)))", "e / 2 - 1", "e / 2 + 1", "e / 2 + 2"], [],
      ["Tabloda dört fidanın mart ve eylül aylarında ölçülen boyları (cm) verilmiştir. Boyu, ilk boyuna oranla en çok büyüyen fidanın eylüldeki boyu marttaki boyunun kaç katıdır?", "The table gives the heights (cm) of four young trees in March and September. For the tree that grew most relative to its first height, how many times its March height is its September height?", "Die Tabelle gibt die Höhen (cm) von vier Bäumchen im März und im September an. Das Wievielfache der Märzhöhe ist die Septemberhöhe bei dem Bäumchen, das im Verhältnis zur Anfangshöhe am stärksten gewachsen ist?"],
      [["Oranlar (eylül / mart): K {=b0}/{=a0} = {=b0/a0:1}, L {=b1}/{=a1} = {=b1/a1:1}, M {=b2}/{=a2} = {=b2/a2:1}, N {=b3}/{=a3} = {=b3/a3:1}", "Ratios (September / March): K {=b0}/{=a0} = {=b0/a0:1}, L {=b1}/{=a1} = {=b1/a1:1}, M {=b2}/{=a2} = {=b2/a2:1}, N {=b3}/{=a3} = {=b3/a3:1}", "Quotienten (September / März): K {=b0}/{=a0} = {=b0/a0:1}, L {=b1}/{=a1} = {=b1/a1:1}, M {=b2}/{=a2} = {=b2/a2:1}, N {=b3}/{=a3} = {=b3/a3:1}"], ["En büyük oran {=e/2:1}; en çok santim uzayan fidan olması gerekmez.", "The largest ratio is {=e/2:1}; it need not be the tree that gained the most centimetres.", "Der größte Quotient ist {=e/2:1}; es muss nicht das Bäumchen mit den meisten Zentimetern sein."]], { decimals: 1,
        figure: (u, f) => satirT(f, [[dil(f, "fidan", "tree", "Baum"), "K", "L", "M", "N"], [dil(f, "mart", "March", "März"), ...[0, 1, 2, 3].map((i) => f.n(u["a" + i]))], [dil(f, "eylül", "Sept.", "Sept."), ...[0, 1, 2, 3].map((i) => f.n(u["b" + i]))]], u) }),
    K({ m: ar(5, 15), a: v(2, 4, 5), h: v(2, 4, 5), c: v(20, 40, 60, 80, 100) }, "c / a - c / (a * h)", ["m * (a * h - a)", "c / a + m", "c / (a * h)", "m + c / (a * h)"], [],
      ["Bir taksinin ücreti, açılış ücreti dahil, şekildeki doğru ile gösteriliyor: açılış {c} TL, her km {m} TL. Kilometre başına ödenen ortalama tutar {a} km'lik yolculukta {=a*h} km'lik yolculuktakinden kaç TL fazladır?", "A taxi fare, including the starting fee, follows the line in the figure: {c} TL to start and {m} TL per km. How many TL more is the average cost per kilometre for a {a} km ride than for a {=a*h} km ride?", "Der Taxipreis mit Grundgebühr folgt der Geraden in der Abbildung: {c} TL Grundgebühr und {m} TL pro km. Um wie viel TL ist der durchschnittliche Preis pro Kilometer bei {a} km höher als bei {=a*h} km?"],
      [["{a} km: ({c} + {m} · {a}) / {a} = {=(c+m*a)/a} TL/km", "{a} km: ({c} + {m} · {a}) / {a} = {=(c+m*a)/a} TL/km", "{a} km: ({c} + {m} · {a}) / {a} = {=(c+m*a)/a} TL/km"], ["{=a*h} km: ({c} + {m} · {=a*h}) / {=a*h} = {=(c+m*a*h)/(a*h)} TL/km", "{=a*h} km: ({c} + {m} · {=a*h}) / {=a*h} = {=(c+m*a*h)/(a*h)} TL/km", "{=a*h} km: ({c} + {m} · {=a*h}) / {=a*h} = {=(c+m*a*h)/(a*h)} TL/km"], "{=(c+m*a)/a} − {=(c+m*a*h)/(a*h)} = {=c/a-c/(a*h):2} TL"], { decimals: 2,
        figure: (u, f) => { const ust = u.c + u.m * 25, G = izgara(f, { xn: 25, ym: ust * 1.05, ax: 5, ay: ust > 250 ? 100 : 50, xa: "x (km)", ya: "y (TL)", w: 290, h: 220 }); G.cizgi([[0, u.c], [25, ust]]); G.nk(0, u.c); return G.s; } }),
    K({ w: ar(3, 12), t: v(20, 30, 40) }, "3.6 * w", ["w", "60 * w", "w / 3.6", "1.8 * w"], [],
      ["Diyagramdaki doğru, sabit hızla giden bir bisikletlinin aldığı yolu (y, m) süreye (x, saniye) göre gösteriyor. Bisikletlinin hızı saatte kaç kilometredir?", "The line in the diagram shows the distance (y, m) covered by a cyclist riding at constant speed against time (x, seconds). What is the cyclist's speed in kilometres per hour?", "Die Gerade im Diagramm zeigt den Weg (y, m) einer mit konstanter Geschwindigkeit fahrenden Radfahrerin in Abhängigkeit von der Zeit (x, Sekunden). Wie hoch ist ihre Geschwindigkeit in Kilometern pro Stunde?"],
      [["P noktasından eğim: {=w*t} / {t} = {w} m/s", "Slope from P: {=w*t} / {t} = {w} m/s", "Steigung aus P: {=w*t} / {t} = {w} m/s"], ["1 saatte {w} · 3600 = {=3600*w} m, yani {=3.6*w:1} km", "In 1 hour {w} · 3600 = {=3600*w} m, that is {=3.6*w:1} km", "In 1 Stunde {w} · 3600 = {=3600*w} m, also {=3.6*w:1} km"]], { decimals: 1,
        figure: (u, f) => { const d = u.w * u.t, G = izgara(f, { xn: 50, ym: d * 1.4, ax: 10, ay: Math.max(20, Math.ceil(d / 4 / 20) * 20), xa: "x (s)", ya: "y (m)", w: 290, h: 220 }); G.cizgi([[0, 0], [Math.min(50, u.t * 1.35), d * Math.min(50, u.t * 1.35) / u.t]]); G.s.add(f.line(G.X(u.t), G.Y(d), G.X(u.t), G.Y(0), "dash"), f.line(G.X(u.t), G.Y(d), G.X(0), G.Y(d), "dash")); G.nk(u.t, d); G.yaz(u.t, d, `P(${f.n(u.t)}, ${f.n(d)})`, -8, -10, { a: "end" }); return G.s; } }),
    K({ j: ar(1, 50), ...kayit(SEVIYE, ["t0", "t1", "t2", "t3", "t4", "h0", "h1", "h2", "h3", "h4", "e", "d1", "d2", "d3", "d4"]) }, "e", ["d1", "d2", "d3", "d4"], [],
      ["Bir sulama havuzunda su yüksekliği tablodaki saatlerde ölçülmüştür. Ardışık iki ölçüm arasındaki ortalama yükselme hızı en çok saatte kaç cm'dir?", "The water height in an irrigation pond was measured at the hours shown in the table. What is the greatest average rate of rise between two consecutive measurements, in cm per hour?", "Die Wasserhöhe in einem Bewässerungsbecken wurde zu den Zeiten in der Tabelle gemessen. Wie groß ist die größte mittlere Anstiegsgeschwindigkeit zwischen zwei aufeinanderfolgenden Messungen, in cm pro Stunde?"],
      [["Her aralıkta yükseklik farkı, süre farkına bölünür.", "In each interval the height difference is divided by the time difference.", "In jedem Abschnitt wird der Höhenunterschied durch die Zeitspanne geteilt."], "({=h1} − {=h0}) / {=t1-t0} = {=(h1-h0)/(t1-t0)}; ({=h2} − {=h1}) / {=t2-t1} = {=(h2-h1)/(t2-t1)}; ({=h3} − {=h2}) / {=t3-t2} = {=(h3-h2)/(t3-t2)}; ({=h4} − {=h3}) / {=t4-t3} = {=(h4-h3)/(t4-t3)}", ["En büyük hız: {y} cm/saat", "Greatest rate: {y} cm/h", "Größte Geschwindigkeit: {y} cm/h"]], {
        figure: (u, f) => satirT(f, [[dil(f, "süre (saat)", "time (h)", "Zeit (h)"), ...[0, 1, 2, 3, 4].map((i) => f.n(u["t" + i]))], [dil(f, "yükseklik (cm)", "height (cm)", "Höhe (cm)"), ...[0, 1, 2, 3, 4].map((i) => f.n(u["h" + i]))]], u, 110, 40) }),
  ]);
})();
