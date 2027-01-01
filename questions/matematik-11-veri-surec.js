// MATEMATİK · 11. sınıf (Maarif MAT.11 iki nicel değişkenli veri): veri toplama süreci. Ölçüm planı, ölçüm hatasını
// düzeltme, yeni ölçümle ortalama noktasının ve doğrunun değişmesi, veri birleştirme, model güncelleme; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-veri-surec.js adım adım yürütme, sayma ve tarama ile bağımsız olarak bulur.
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
  const MK = (answer, text, sol) => ({ ...M(["", "", ""], answer, 6, text, sol), kesir: true });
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
  const KS = { kesir: true, decimals: 6 };
  const lg = (b, x) => Math.log(x) / Math.log(b);
  const S0 = ["", "", ""];
  const graf = (f, x, y, o = {}) => eksen(f, { x, y, w: 270, h: 190, sol: 38, ...o }).cerceve();
  const tablo = (f, ust, alt) => { const s = f.svg(20 + 60 * ust.length, 70); [ust, alt].forEach((sat, i) => sat.forEach((h, j) => { s.add(f.poly([[10 + j * 60, 6 + i * 29], [70 + j * 60, 6 + i * 29], [70 + j * 60, 35 + i * 29], [10 + j * 60, 35 + i * 29]], "ln"), f.text(40 + j * 60, 21 + i * 29, h, { size: 13 })); })); return s; };
  const yazi = (f, x, y, t, o = {}) => f.text(x, y, t, Object.assign({ size: 12 }, o));
  const uc3 = (s) => [s, s, s];
  const alt = (n) => String(n).replace(/[0-9]/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
  const ustu = (n) => String(n).replace(/[0-9]/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
  // grafik: eğriler [fn, sınıf, başlangıç, bitiş]; x işaretleri, y işaretleri
  const cizim = (f, x, y, egri, o = {}) => {
    const E = eksen(f, { x, y, w: 300, h: 200, sol: 34, ax: o.ax || "x", ay: o.ay || "y" }).cerceve();
    egri.forEach(([g, cls, p, q]) => E.fn(g, p === undefined ? x[0] : p, q === undefined ? x[1] : q, cls || "plot", 600));
    (o.xs || []).forEach((t) => E.xt(t));
    (o.ys || []).forEach((t) => E.yt(t));
    return E;
  };
  const L2 = (a, b) => Math.log(a) / Math.log(b);
  // grafikte iki eğri için küçük açıklama: sağ üstte çizgi örneği ve ad
  const anahtar = (E, f, adlar, x0 = 222, y0 = 12) => adlar.forEach(([cls, ad], i) => E.s.add(f.line(x0, y0 + i * 17, x0 + 15, y0 + i * 17, cls), f.text(x0 + 20, y0 + i * 17, ad, { size: 12, a: "start" })));

  // adlı kutu ve yatay ok
  const kutu = (f, s, x, y, w, t) => { s.add(f.poly([[x, y], [x + w, y], [x + w, y + 30], [x, y + 30]], "obj"), f.text(x + w / 2, y + 15, t, { size: 13 })); };
  const sg = (n) => (n < 0 ? "−" + Math.abs(n) : String(n));

  const tab = (f, g, sat) => { const s = f.svg(8 + g.reduce((a, b) => a + b, 0), 12 + 28 * sat.length); s.add(f.table(4, 6, g, 28, sat)); return s; };
  // veri düzlemi: doğru parçaları [x1, y1, x2, y2, sınıf], dolu (A) ve boş (B) noktalar, eksen işaretleri
  const duz = (f, X, Y, { par = [], A = [], B = [], xs = [], ys = [], ax = "x", ay = "y" } = {}) => {
    const E = eksen(f, { x: [0, X], y: [0, Y], w: 300, h: 210, sol: 40, ax, ay }).cerceve();
    par.forEach(([p, q, r, t, cls]) => E.s.add(f.line(E.X(p), E.Y(q), E.X(r), E.Y(t), cls || "plot")));
    A.forEach(([p, q]) => E.s.add(f.dot(E.X(p), E.Y(q), 3.2)));
    B.forEach(([p, q]) => E.s.add(f.circle(E.X(p), E.Y(q), 3.8, "ln")));
    xs.forEach((t) => E.xt(t)); ys.forEach((t) => E.yt(t));
    return E;
  };
  // doğrunun çevresine simetrik serpilmiş noktalar
  const serp = (m, n, xs, e) => xs.map((x, i) => [x, m * x + n + (i % 2 ? -e : e)]);
  const dz = (m, n) => "y = " + (m === 1 ? "" : m) + "x + " + n;


  const tabT = (f, g, sat) => { const s = f.svg(8 + g.reduce((a, b) => a + b, 0), 12 + 28 * sat.length); s.add(f.table(4, 6, g, 28, sat)); return s; };
  const sg2 = (n) => (n < 0 ? "−" + Math.abs(n) : String(n));
  // zaman çizelgesi: p grup, her grupta r deneme kutusu, gruplar arasında bekleme boşluğu (ölçekli)
  const cizelge = (f, p, r, t, u) => { const s = f.svg(320, 96), top = p * r * t + (p - 1) * u, k = 296 / top; let x = 12; for (let i = 0; i < p; i++) { for (let j = 0; j < r; j++) { s.add(f.poly([[x, 20], [x + t * k, 20], [x + t * k, 44], [x, 44]], "obj")); x += t * k; } if (i < p - 1) s.add(f.line(x + 4, 32, x + u * k - 4, 32, "dash")); x += u * k; } s.add(f.poly([[12, 62], [26, 62], [26, 74], [12, 74]], "obj"), f.text(32, 68, dil(f, "bir deneme: " + t + " dk", "one trial: " + t + " min", "ein Versuch: " + t + " min"), { size: 12, a: "start" }), f.line(12, 86, 26, 86, "dash"), f.text(32, 86, dil(f, "boşluk: bekleme " + u + " dk", "gap: waiting " + u + " min", "Lücke: Warten " + u + " min"), { size: 12, a: "start" })); return s; };
  // iki doğru (şematik): kesişim noktası G'de; eksende yalnız verilen işaretler
  const ikiDogru = (f, gx, isaret, { G = true, ax = "x", ay = "y" } = {}) => { const E = eksen(f, { x: [0, 12], y: [0, 12], w: 280, h: 200, sol: 30, ax, ay }).cerceve(); E.fn((t) => 6 + 0.35 * (t - gx), 0.3, 11.5, "plot"); E.fn((t) => 6 + 0.8 * (t - gx), 0.3, 11.5, "dash"); if (G) { E.nk(gx, 6); E.yaz(gx, 6, "G", -4, -13); } isaret.forEach(([t, et]) => E.xt(t, et)); return E; };

  // ---------- 1) kolay ----------
  kalip("mat-11-veri-surec-kolay", "mat-veri", 11, 1, [
    // 1: ölçüm planının süresi
    K({ p: ar(3, 5), r: ar(3, 4), t: ar(3, 8), u: ar(6, 15) }, "p * r * t + (p - 1) * u", ["p * r * t", "p * r * t + p * u", "p * r * t + (p * r - 1) * u", "p * (t + u)"], ["u != t", "u > t"],
      ["Bir öğrenci suyun sıcaklığı (x) ile şekerin çözünme süresi (y) arasındaki ilişki için veri toplayacak. {p} farklı sıcaklığın her birinde art arda {r} deneme yapacak; her deneme için {t} dakika, bir sıcaklıktan ötekine geçerken ise suyu ısıtmak için {u} dakika ayıracaktır (şekil). İlk denemenin başından son denemenin sonuna kadar kaç dakika geçer?",
        "A student collects data on the relation between water temperature (x) and the time sugar takes to dissolve (y). At each of {p} temperatures the student runs {r} trials in a row, allowing {t} minutes per trial and {u} minutes to heat the water when moving to the next temperature (see figure). How many minutes pass from the start of the first trial to the end of the last one?",
        "Eine Schülerin sammelt Daten zum Zusammenhang zwischen Wassertemperatur (x) und Lösedauer von Zucker (y). Bei jeder von {p} Temperaturen führt sie {r} Versuche nacheinander durch; pro Versuch plant sie {t} Minuten ein und beim Wechsel zur nächsten Temperatur {u} Minuten zum Erwärmen (siehe Abbildung). Wie viele Minuten vergehen vom Beginn des ersten bis zum Ende des letzten Versuchs?"],
      [["Deneme sayısı {p} · {r} = {=p*r}, deneme süresi {=p*r} · {t} = {=p*r*t} dk", "Number of trials {p} · {r} = {=p*r}, trial time {=p*r} · {t} = {=p*r*t} min", "Anzahl der Versuche {p} · {r} = {=p*r}, Versuchszeit {=p*r} · {t} = {=p*r*t} min"],
        ["Sıcaklıklar arasında {=p-1} geçiş var: {=p-1} · {u} = {=(p-1)*u} dk", "There are {=p-1} changes of temperature: {=p-1} · {u} = {=(p-1)*u} min", "Es gibt {=p-1} Temperaturwechsel: {=p-1} · {u} = {=(p-1)*u} min"],
        "{=p*r*t} + {=(p-1)*u} = {y}"],
      { unit: ["dk", "min", "min"], figure: (u, f) => cizelge(f, u.p, u.r, u.t, u.u) }),
    // 2: kırık cetvelle yazılan uzunluklardan kurulan modelle tahmin
    K({ m: ar(2, 6), n: ar(1, 9), z: ar(2, 5), L: ar(8, 20) }, "m * (L + z) + n", ["m * L + n", "m * (L - z) + n", "m * L + z + n", "m * (L + z)"], [],
      ["Bir grup, tel parçalarının uzunluğu (x, cm) ile kütlesini (y, g) ölçerken baştan {z} cm'si kırık bir cetvel kullanmış: telin ucunu kırık kenara dayayıp cetvelde okunan sayıyı x diye yazmış (şekil). Bu kayıtlarla y = {m}x + {n} modeli kurulmuştur. Gerçek uzunluğu {L} cm olan bir telin kütlesi için model doğru kullanılırsa kaç g tahmin eder?",
        "Measuring the length (x, cm) and mass (y, g) of pieces of wire, a group used a ruler whose first {z} cm are broken off: they put the end of the wire at the broken edge and wrote down the number read on the ruler as x (see figure). From these records the model y = {m}x + {n} was built. Used correctly, what mass does the model predict for a wire whose true length is {L} cm, in g?",
        "Eine Gruppe misst Länge (x, cm) und Masse (y, g) von Drahtstücken mit einem Lineal, dessen erste {z} cm abgebrochen sind: Sie legt das Drahtende an die Bruchkante und notiert die am Lineal abgelesene Zahl als x (siehe Abbildung). Aus diesen Werten entstand das Modell y = {m}x + {n}. Welche Masse sagt das richtig verwendete Modell für einen Draht mit der wahren Länge {L} cm voraus, in g?"],
      [["Kayıtlar gerçek uzunluktan {z} cm büyüktür: x = {L} + {z} = {=L+z}", "Each record is {z} cm more than the true length: x = {L} + {z} = {=L+z}", "Jeder Wert ist um {z} cm größer als die wahre Länge: x = {L} + {z} = {=L+z}"],
        "{m} · {=L+z} + {n} = {y}"],
      { unit: "g", figure: (u, f) => { const s = f.svg(320, 110), X = (t) => 20 + (t - u.z) * 22; s.add(f.poly([[X(u.z), 30], [X(u.z + 13), 30], [X(u.z + 13), 58], [X(u.z), 58]], "obj")); for (let i = 0; i <= 13; i++) s.add(f.line(X(u.z + i), 30, X(u.z + i), 38, "thin")); for (let i = 0; i <= 12; i += 2) s.add(f.text(X(u.z + i) + (i === 0 ? 7 : 0), 49, String(u.z + i), { size: 11 })); s.add(f.line(X(u.z), 20, X(u.z + 8.4), 20, "ln thick"), f.line(X(u.z), 14, X(u.z), 62, "dash"), f.text(X(u.z + 4), 10, dil(f, "tel", "wire", "Draht"), { size: 12 }), f.text(20, 76, dil(f, "kırık kenar: " + u.z + " cm çizgisi", "broken edge: " + u.z + " cm mark", "Bruchkante: " + u.z + "-cm-Strich"), { size: 12, a: "start" })); return s; } }),
    // 3: güncellemede doğru ortalama noktası çevresinde dönüyor
    K({ X: ar(4, 9), Y: ar(20, 60), m1: ar(2, 5), d: ar(1, 4), k: ar(3, 9), m2: "m1 + d", a: "X + k" }, "d * k", ["m2 * k", "d * a", "m1 * k", "d + k"], [],
      ["Bir eğilim doğrusunun eğimi {m1} olup doğru, verinin ortalama noktası G({X}, {Y}) noktasından geçmektedir. Yeni ölçümler eklendiğinde ortalama noktası değişmiyor; güncel eğilim doğrusu yine G'den geçiyor, eğimi ise {m2} oluyor (şekil temsilîdir). x = {a} için güncel model eskisinden kaç birim büyük tahmin eder?",
        "A trend line with slope {m1} passes through the point of means G({X}, {Y}) of the data. After new measurements are added the point of means does not change; the updated trend line still passes through G, but its slope is {m2} (schematic figure). By how many units does the updated model predict more than the old one at x = {a}?",
        "Eine Trendgerade mit der Steigung {m1} verläuft durch den Mittelwertpunkt G({X}, {Y}) der Daten. Nach dem Hinzufügen neuer Messwerte bleibt der Mittelwertpunkt gleich; die neue Trendgerade verläuft weiterhin durch G, hat aber die Steigung {m2} (schematische Abbildung). Um wie viel sagt das neue Modell bei x = {a} mehr voraus als das alte?"],
      [["G'den x = {a} değerine yatay uzaklık {a} − {X} = {k}", "The horizontal step from G to x = {a} is {a} − {X} = {k}", "Vom Punkt G bis x = {a} sind es waagerecht {a} − {X} = {k}"],
        ["Eski tahmin G'ye göre {m1} · {k} = {=m1*k}, güncel tahmin {m2} · {k} = {=m2*k} artar.", "Measured from G, the old prediction rises by {m1} · {k} = {=m1*k} and the new one by {m2} · {k} = {=m2*k}.", "Von G aus steigt die alte Vorhersage um {m1} · {k} = {=m1*k}, die neue um {m2} · {k} = {=m2*k}."],
        "{=m2*k} − {=m1*k} = {y}"],
      { figure: (u, f) => { const E = ikiDogru(f, 4, [[4, String(u.X)], [10, String(u.a)]]); E.s.add(f.line(E.X(10), E.Y(0), E.X(10), E.Y(9), "grid")); anahtar(E, f, [["plot", dil(f, "eski", "old", "alt")], ["dash", dil(f, "güncel", "updated", "neu")]], 70, 18); return E.s; } }),
    // 4: kabul kuralıyla ölçüm eleme
    K({ m: ar(2, 5), n: ar(5, 20), e: ar(2, 3), r1: ar(-6, 6), r2: ar(-6, 6), r3: ar(-6, 6), r4: ar(-6, 6), r5: ar(-6, 6) }, "(abs(r1) <= e) + (abs(r2) <= e) + (abs(r3) <= e) + (abs(r4) <= e) + (abs(r5) <= e)",
      ["5 - y", "(r1 <= e) + (r2 <= e) + (r3 <= e) + (r4 <= e) + (r5 <= e)", "(abs(r1) < e) + (abs(r2) < e) + (abs(r3) < e) + (abs(r4) < e) + (abs(r5) < e)", "5"], ["y >= 2", "y <= 4"],
      ["Bir araştırmada eğilim doğrusu y = {m}x + {n} olarak bulunmuştur. Kurala göre yeni bir ölçüm, y değeri doğrunun tahmininden en çok {e} birim büyük ya da küçükse veri kümesine eklenir; yoksa yeniden ölçülür. Tablodaki beş yeni ölçümden kaçı veri kümesine eklenir?",
        "In a study the trend line is y = {m}x + {n}. By the rule, a new measurement is added to the data set if its y-value is at most {e} units above or below the prediction of the line; otherwise it is measured again. How many of the five new measurements in the table are added to the data set?",
        "In einer Untersuchung lautet die Trendgerade y = {m}x + {n}. Laut Regel wird eine neue Messung in den Datensatz aufgenommen, wenn ihr y-Wert höchstens {e} Einheiten über oder unter der Vorhersage der Geraden liegt; sonst wird neu gemessen. Wie viele der fünf neuen Messungen in der Tabelle werden aufgenommen?"],
      [["Tahminler (x = 2, 3, 5, 6, 8): {=2*m+n}, {=3*m+n}, {=5*m+n}, {=6*m+n}, {=8*m+n}", "Predictions (x = 2, 3, 5, 6, 8): {=2*m+n}, {=3*m+n}, {=5*m+n}, {=6*m+n}, {=8*m+n}", "Vorhersagen (x = 2, 3, 5, 6, 8): {=2*m+n}, {=3*m+n}, {=5*m+n}, {=6*m+n}, {=8*m+n}"],
        ["Ölçülen − tahmin: {r1}, {r2}, {r3}, {r4}, {r5}", "Measured − predicted: {r1}, {r2}, {r3}, {r4}, {r5}", "Messwert − Vorhersage: {r1}, {r2}, {r3}, {r4}, {r5}"],
        ["−{e} ile {e} arasında kalan (uçlar dâhil) fark sayısı: {y}", "Number of differences from −{e} to {e} inclusive: {y}", "Anzahl der Differenzen von −{e} bis einschließlich {e}: {y}"]],
      { figure: (u, f) => tabT(f, [34, 46, 46, 46, 46, 46], [["x", "2", "3", "5", "6", "8"], ["y", ...[2, 3, 5, 6, 8].map((x, i) => String(u.m * x + u.n + u["r" + (i + 1)]))]]) }),
    // 5: takvim tarihinden x değişkenine
    K({ d0: ar(15, 28), g: ar(3, 25), m: ar(3, 9), n: ar(5, 20), X: "31 - d0 + g" }, "m * X + n", ["m * (X - 1) + n", "m * (X + 1) + n", "m * g + n", "m * X"], [],
      ["Fasulye tohumları {d0} Mart'ta ekiliyor. x ekimden sonra geçen gün sayısı, y fidenin boyu (mm) olmak üzere ölçümlerden y = {m}x + {n} modeli kuruluyor. Bu modele göre {g} Nisan'daki boy kaç mm olarak tahmin edilir (Mart 31 gündür)?",
        "Bean seeds are sown on {d0} March. With x the number of days since sowing and y the height of the seedling (mm), the model y = {m}x + {n} is built from measurements. What height does the model predict for {g} April, in mm (March has 31 days)?",
        "Bohnen werden am {d0}. März gesät. Mit x als Anzahl der Tage seit der Aussaat und y als Höhe des Keimlings (mm) entsteht aus Messungen das Modell y = {m}x + {n}. Welche Höhe sagt das Modell für den {g}. April voraus, in mm (der März hat 31 Tage)?"],
      [["Mart'ta ekimden sonra 31 − {d0} = {=31-d0} gün, Nisan'da {g} gün: x = {X}", "Days after sowing: 31 − {d0} = {=31-d0} in March and {g} in April: x = {X}", "Tage nach der Aussaat: 31 − {d0} = {=31-d0} im März und {g} im April: x = {X}"],
        "{m} · {X} + {n} = {y}"],
      { unit: "mm", figure: (u, f) => { const s = f.svg(320, 84), a = 31 - u.d0, k = 280 / (a + u.g), X = (t) => 20 + t * k; s.add(f.line(X(0), 40, X(a + u.g), 40, "ln")); [0, a, a + u.g].forEach((t) => s.add(f.line(X(t), 33, X(t), 47, "ln"))); s.add(f.text(X(0), 60, dil(f, u.d0 + " Mart", u.d0 + " March", u.d0 + ". März"), { size: 12, a: "start" }), f.text(X(a), 20, dil(f, "31 Mart", "31 March", "31. März"), { size: 12 }), f.text(X(a + u.g), 60, dil(f, u.g + " Nisan", u.g + " April", u.g + ". April"), { size: 12, a: "end" }), f.text(X(0), 20, dil(f, "ekim", "sowing", "Aussaat"), { size: 12, a: "start" })); return s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-veri-surec-orta", "mat-veri", 11, 2, [
    // 1: terazinin okumasını iki kontrol tartımıyla düzeltme
    K({ a: ar(4, 20), q: v(96, 98, 102, 104, 105), T: v(100, 150, 200, 250, 300, 350, 400), b: "a + 5 * q", R: "a + q * T / 100" }, "T", ["R - a", "R * 100 / q", "R * q / 100 - a", "(R + a) * 100 / q"], [TAM("q * T / 100"), "R < 500"],
      ["Bir grubun terazisi boşken {a} g, üzerine 500 g'lık kontrol kütlesi konunca {b} g gösteriyor (şekil); gösterge gerçek kütleye doğrusal olarak bağlıdır. Grup, diyagrama işleyeceği ölçümleri düzeltmek istiyor. Terazide {R} g okunan bir cismin gerçek kütlesi kaç g'dır?",
        "A group's scale shows {a} g when empty and {b} g with a 500 g check weight on it (see figure); the display depends linearly on the true mass. The group wants to correct its readings before plotting them. What is the true mass of an object for which the scale reads {R} g, in g?",
        "Die Waage einer Gruppe zeigt leer {a} g und mit einem 500-g-Prüfgewicht {b} g an (siehe Abbildung); die Anzeige hängt linear von der wahren Masse ab. Die Gruppe will ihre Messwerte vor dem Eintragen korrigieren. Welche wahre Masse hat ein Körper, für den die Waage {R} g anzeigt, in g?"],
      [["500 g gerçek kütle göstergeyi {b} − {a} = {=b-a} artırır: 1 g için {=(b-a)/500:2}", "A true mass of 500 g raises the display by {b} − {a} = {=b-a}: {=(b-a)/500:2} per gram", "500 g wahre Masse erhöhen die Anzeige um {b} − {a} = {=b-a}: {=(b-a)/500:2} pro Gramm"],
        "({R} − {a}) / {=(b-a)/500:2} = {y}"],
      { unit: "g", figure: (u, f) => { const s = f.svg(320, 110); [[70, u.a, false], [230, u.b, true]].forEach(([x, g, yuk]) => { s.add(f.poly([[x - 55, 62], [x + 55, 62], [x + 55, 96], [x - 55, 96]], "obj"), f.line(x - 45, 56, x + 45, 56, "ln thick"), f.line(x, 56, x, 62, "ln"), f.text(x, 79, g + " g", { size: 13 })); if (yuk) s.add(f.poly([[x - 26, 24], [x + 26, 24], [x + 26, 54], [x - 26, 54]], "obj"), f.text(x, 39, "500 g", { size: 12 })); else s.add(f.text(x, 39, dil(f, "boş", "empty", "leer"), { size: 12, cls: "mut" })); }); return s; } }),
    // 2: ortalama noktasının kaymasından eski ölçüm sayısı
    K({ X: ar(3, 8), Y: ar(5, 12), s: ar(1, 2), t: ar(1, 2), N: ar(3, 7), px: "X + s * (N + 1)", py: "Y + t * (N + 1)" }, "N", ["N + 1", "N - 1", "N + 2", "2 * N"], [],
      ["Bir veri kümesinin ortalama noktası G({X}, {Y}) iken kümeye P({px}, {py}) ölçümü ekleniyor ve ortalama noktası H({=X+s}, {=Y+t}) oluyor (şekil). Ölçüm eklenmeden önce kümede kaç ölçüm vardı?",
        "The point of means of a data set is G({X}, {Y}). The measurement P({px}, {py}) is added and the point of means becomes H({=X+s}, {=Y+t}) (see figure). How many measurements did the set contain before this one was added?",
        "Ein Datensatz hat den Mittelwertpunkt G({X}, {Y}). Die Messung P({px}, {py}) wird hinzugefügt, und der Mittelwertpunkt wird H({=X+s}, {=Y+t}) (siehe Abbildung). Wie viele Messwerte enthielt der Datensatz vorher?"],
      [["n ölçümün x toplamı {X}n; yeni ortalama ({X}n + {px}) / (n + 1) = {=X+s}", "The n old x-values add up to {X}n; the new mean is ({X}n + {px}) / (n + 1) = {=X+s}", "Die n alten x-Werte haben die Summe {X}n; der neue Mittelwert ist ({X}n + {px}) / (n + 1) = {=X+s}"],
        "{X}n + {px} = {=X+s}n + {=X+s} ⇒ {if:s == 1||{s}}n = {=px-X-s}{if:s == 1|| ⇒ n = {y}}",
        "y: ({y} · {Y} + {py}) / {=y+1} = {=Y+t}"],
      { figure: (u, f) => { const E = eksen(f, { x: [0, u.px * 1.15], y: [0, u.py * 1.15], w: 290, h: 220, sol: 34 }).cerceve(); E.s.add(f.line(E.X(u.X), E.Y(u.Y), E.X(u.px), E.Y(u.py), "dash")); [[u.X, u.Y, "G", 14, 8], [u.X + u.s, u.Y + u.t, "H", -10, -11], [u.px, u.py, "P", -11, -9]].forEach(([p, q, ad, dx, dy]) => { E.nk(p, q); E.s.add(f.text(E.X(p) + dx, E.Y(q) + dy, ad, { size: 13, halo: true })); }); return E.s; } }),
    // 3: iki kayıt cihazının ortak anları; en az N nokta için süre
    K({ a: ar(4, 12), b: ar(6, 18), N: ar(5, 12), L: "lcm(a, b)" }, "(N - 1) * L", ["N * L", "(N - 1) * a * b", "(N - 1) * max(a, b)", "(N - 1) * (a + b)"], ["a < b", "b % a != 0", "gcd(a, b) > 1"],
      ["Bir deneyde sıcaklık sensörü her {a} dakikada, gaz sayacı her {b} dakikada bir kayıt alıyor; ikisi de ilk kaydı aynı anda, t = 0'da alıyor (şekil). Serpme diyagramına yalnız iki cihazın aynı anda kayıt aldığı anlar nokta olarak işleniyor. Diyagramda {N} nokta olması için deney en az kaç dakika sürmelidir?",
        "In an experiment a temperature sensor records every {a} minutes and a gas meter every {b} minutes; both make their first record at the same time, t = 0 (see figure). Only the instants at which both devices record are plotted as points in the scatter plot. For how many minutes at least must the experiment run for the plot to have {N} points?",
        "In einem Versuch misst ein Temperatursensor alle {a} Minuten und ein Gaszähler alle {b} Minuten; beide messen erstmals gleichzeitig bei t = 0 (siehe Abbildung). Ins Streudiagramm kommen nur die Zeitpunkte, zu denen beide Geräte messen. Wie viele Minuten muss der Versuch mindestens dauern, damit das Diagramm {N} Punkte hat?"],
      [["İki cihaz ekok({a}, {b}) = {L} dakikada bir birlikte kayıt alır.", "Both devices record together every lcm({a}, {b}) = {L} minutes.", "Beide Geräte messen gemeinsam alle kgV({a}, {b}) = {L} Minuten."],
        ["İlk nokta t = 0 anındadır; {N} nokta için {=N-1} aralık gerekir.", "The first point is at t = 0; {N} points need {=N-1} intervals.", "Der erste Punkt liegt bei t = 0; für {N} Punkte braucht man {=N-1} Abstände."],
        "{=N-1} · {L} = {y}"],
      { unit: ["dk", "min", "min"], figure: (u, f) => { const s = f.svg(320, 112), k = 250 / (2.3 * u.b), X = (t) => 44 + t * k; [[u.a, 36, dil(f, "°C", "°C", "°C")], [u.b, 84, dil(f, "gaz", "gas", "Gas")]].forEach(([d, y, ad]) => { s.add(f.line(X(0), y, X(2.3 * u.b), y, "ln"), f.text(20, y, ad, { size: 12 })); for (let t = 0; t <= 2.15 * u.b; t += d) s.add(f.dot(X(t), y, 3.4)); s.add(f.text(X(0), y - 14, "0", { size: 12 }), f.text(X(d), y - 14, String(d), { size: 12 }), f.text(X(2.3 * u.b) + 12, y, "…", { size: 12 })); }); return s; } }),
    // 4: bir ölçüm mm olarak girilmiş; ortalamalardan gerçek değer
    K({ n: ar(6, 12), c: ar(15, 35), w: ar(14, 38), W: "c + 9 * w / n" }, "w", ["10 * w", "9 * w", "9 * w / 10", "n * w / 10"], [TAM("9 * w / n", 1), "w != n", "w != c"],
      ["{n} fidenin gübre miktarı (x) ile boyu (y, cm) kaydedilirken boylardan biri cm yerine mm cinsinden yazılmıştır (şekil temsilîdir). Hatalı listede boy ortalaması {=W:1} cm, hata düzeltilince {c} cm çıkıyor. Yanlış yazılan fidenin boyu gerçekte kaç cm'dir?",
        "While the amount of fertiliser (x) and the height (y, cm) of {n} seedlings were recorded, one height was written in mm instead of cm (schematic figure). The mean height in the wrong list is {=W:1} cm; after correcting the error it is {c} cm. What is the true height of that seedling, in cm?",
        "Beim Erfassen von Düngermenge (x) und Höhe (y, cm) von {n} Keimlingen wurde eine Höhe in mm statt in cm notiert (schematische Abbildung). In der falschen Liste beträgt die mittlere Höhe {=W:1} cm, nach der Korrektur {c} cm. Wie hoch ist dieser Keimling wirklich, in cm?"],
      [["Boy h cm ise listeye 10h yazılmıştır; toplam 9h fazla çıkar.", "If the height is h cm, 10h was entered, so the total is 9h too large.", "Ist die Höhe h cm, wurde 10h eingetragen; die Summe ist also um 9h zu groß."],
        "9h = {n} · ({=W:1} − {c}) = {=9*w}",
        "h = {y}"],
      { unit: "cm", figure: (u, f) => { const E = eksen(f, { x: [0, 14], y: [0, 12], w: 280, h: 200, sol: 30 }).cerceve(); for (let i = 0; i < u.n; i++) if (i !== 3) E.nk(1 + i, 2 + i * 0.3 + (i % 2 ? 0.4 : -0.3)); E.nk(4, 10.4); E.s.add(f.circle(E.X(4), E.Y(10.4), 9, "ln")); E.yaz(4, 10.4, "?", 18, 0); return E.s; } }),
    // 5: güncellemenin etkisi iki noktada biliniyor; iki doğrunun buluştuğu x
    K({ a: ar(2, 8), p: ar(1, 6), q: ar(1, 6), k: ar(1, 4), b: "a + (p + q) * k" }, "a + p * k", ["(a + b) / 2", "b - p * k", "p * k", "a + b - p * k"], ["p != q", "abs(p - q) * k > 1"],
      ["Yeni ölçümler eklenince eğilim doğrusu güncelleniyor. x = {a} için güncel model eskisinden {p} birim küçük, x = {b} için ise {q} birim büyük tahmin ediyor (şekil temsilîdir). İki model hangi x değeri için aynı tahmini verir?",
        "After new measurements are added the trend line is updated. At x = {a} the updated model predicts {if:p == 1|1 unit|{p} units} less than the old one, and at x = {b} it predicts {if:q == 1|1 unit|{q} units} more (schematic figure). For which value of x do the two models give the same prediction?",
        "Nach neuen Messungen wird die Trendgerade aktualisiert. Bei x = {a} sagt das neue Modell {if:p == 1|1 Einheit|{p} Einheiten} weniger voraus als das alte, bei x = {b} dagegen {if:q == 1|1 Einheit|{q} Einheiten} mehr (schematische Abbildung). Für welches x liefern beide Modelle dieselbe Vorhersage?"],
      [["Güncel − eski farkı da doğrusaldır: x = {a} için −{p} olan fark, x = {b} için {q} olur.", "The difference new − old is also linear: as x goes from {a} to {b} it rises from −{p} to {q}.", "Die Differenz neu − alt ist ebenfalls linear: von x = {a} bis x = {b} wächst sie von −{p} auf {q}."],
        ["x {=b-a} artınca fark {q} + {p} = {=p+q} artar; yani farktaki 1 birimlik artış için x {k} artar.", "While x grows by {=b-a}, the difference grows by {q} + {p} = {=p+q}; so each unit of difference takes {k} units of x.", "Wächst x um {=b-a}, so wächst die Differenz um {q} + {p} = {=p+q}; je Einheit Differenz also {k} Einheiten von x."],
        ["Farkın {p} artıp 0 olduğu yer: {a} + {if:k == 1||{k} · }{p} = {y}", "The difference has grown by {p} and is 0 at: {a} + {if:k == 1||{k} · }{p} = {y}", "Die Differenz ist um {p} gewachsen und 0 bei: {a} + {if:k == 1||{k} · }{p} = {y}"]],
      { figure: (u, f) => { const E = eksen(f, { x: [0, 12], y: [0, 12], w: 280, h: 200, sol: 30 }).cerceve(); E.fn((t) => 3 + 0.4 * t, 0.5, 11.5, "plot"); const t0 = 2 + (8 * u.p) / (u.p + u.q); E.fn((t) => 3 + 0.4 * t + 0.3 * (t - t0), 0.5, 11.5, "dash"); E.xt(2, String(u.a)); E.xt(10, String(u.b)); [2, 10].forEach((t) => E.s.add(f.line(E.X(t), E.Y(0), E.X(t), E.Y(8.6), "grid"))); anahtar(E, f, [["plot", dil(f, "eski", "old", "alt")], ["dash", dil(f, "güncel", "updated", "neu")]], 70, 18); return E.s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-veri-surec-zor", "mat-veri", 11, 3, [
    // 1: sensör kayması, ölçümler büyük x'ten küçüğe yapılmış
    K({ N: ar(6, 9), d: ar(1, 3), M: ar(2, 6), B: ar(30, 50), a: ar(2, 8) }, "(M + d) * a + B - N * d", ["M * a + B", "M * a + B - (a - 1) * d", "(M + d) * a + B", "(M - d) * a + B"], ["a < N", "B > N * d"],
      ["x = 1, 2, …, {N} düzeylerinde ölçüm, büyük x'ten küçüğe doğru sırayla yapılmıştır (tablo). Sensör ilk ölçümde doğru, sonraki her ölçümde bir öncekine göre {d} birim daha fazla göstermiştir. Okunan değerlerin noktaları tam olarak y = {M}x + {B} doğrusu üzerindedir. Hata giderilirse x = {a} için doğru model kaç tahmin eder?",
        "Measurements at the levels x = 1, 2, …, {N} were made one after another from the largest x down to the smallest (table). The sensor was correct in the first measurement and in every later one read {d} units more in excess than in the one before. The points of the readings lie exactly on the line y = {M}x + {B}. With the error removed, what does the correct model predict for x = {a}?",
        "Gemessen wurde bei x = 1, 2, …, {N} nacheinander vom größten zum kleinsten x (Tabelle). Der Sensor zeigte beim ersten Mal richtig an und bei jeder weiteren Messung um {d} Einheiten mehr zu viel als bei der vorigen. Die abgelesenen Werte liegen genau auf der Geraden y = {M}x + {B}. Was sagt das richtige, vom Fehler befreite Modell für x = {a} voraus?"],
      [["x düzeyinin sıra numarası {N} − x + 1, okumadaki fazlalık ({N} − x) · {d} olur.", "Level x was measured in position {N} − x + 1; its excess is ({N} − x) · {d}.", "Die Stufe x wurde an Position {N} − x + 1 gemessen; der Überschuss ist ({N} − x) · {d}."],
        "y = {M}x + {B} − ({N} − x) · {d} = {=M+d}x + {=B-N*d}",
        "{=M+d} · {a} + {=B-N*d} = {y}"],
      { figure: (u, f) => { const l = Array.from({ length: u.N }, (_, i) => i + 1); return tabT(f, [62, ...l.map(() => 27)], [["x", ...l.map(String)], [dil(f, "sıra", "order", "Nr."), ...l.map((x) => String(u.N + 1 - x))]]); } }),
    // 2: güncellemeden önce ve sonra tahminleri yakın kalan tam sayılar
    K({ m: ar(2, 6), d: ar(2, 4), G: ar(8, 12), c: ar(3, 15), s: ar(1, 7), t: ar(1, 7), e: ar(5, 16), h: "floor(e / d)" }, "min(s, h) + min(t, h) + 1", ["2 * h + 1", "min(s, h) + min(t, h)", "s + t + 1", "h + 1"], ["e % d != 0", "(s - h) * (t - h) < 0"],
      ["Bir modelin eğilim doğrusu y = {m}x + {=c+d*G} iken yeni ölçümlerle y = {=m+d}x + {c} oluyor (şekil temsilîdir). Model yalnız {=G-s} ≤ x ≤ {=G+t} için kullanılıyor. Bu aralıkta eski ve güncel tahminler arasındaki fark en çok {e} olan kaç x tam sayısı vardır?",
        "A model's trend line y = {m}x + {=c+d*G} becomes y = {=m+d}x + {c} with new measurements (schematic figure). The model is used only for {=G-s} ≤ x ≤ {=G+t}. For how many integers x in this range do the old and the updated prediction differ by at most {e}?",
        "Die Trendgerade eines Modells, y = {m}x + {=c+d*G}, wird durch neue Messungen zu y = {=m+d}x + {c} (schematische Abbildung). Das Modell wird nur für {=G-s} ≤ x ≤ {=G+t} verwendet. Für wie viele ganze Zahlen x in diesem Bereich unterscheiden sich alte und neue Vorhersage höchstens um {e}?"],
      [["İki doğru {d}x = {=d*G} iken, yani x = {G} için kesişir; x bir birim uzaklaşınca fark {d} artar.", "The lines meet where {d}x = {=d*G}, i.e. x = {G}; each unit away from there adds {d} to the difference.", "Die Geraden schneiden sich bei {d}x = {=d*G}, also x = {G}; jede Einheit Abstand davon vergrößert die Differenz um {d}."],
        ["Fark en çok {e} ise x, {G} sayısından en çok {h} uzakta olabilir.", "For a difference of at most {e}, x may be at most {h} away from {G}.", "Für eine Differenz von höchstens {e} darf x höchstens {h} von {G} entfernt sein."],
        ["Aralığa göre solda {=min(s,h)}, sağda {=min(t,h)} tam sayı ve {G} sayısının kendisi: {y}", "Within the range there are {=min(s,h)} integers on the left, {=min(t,h)} on the right, plus {G} itself: {y}", "Im Bereich liegen links {=min(s,h)}, rechts {=min(t,h)} ganze Zahlen, dazu {G} selbst: {y}"]],
      { figure: (u, f) => { const E = ikiDogru(f, 2 + (8 * u.s) / (u.s + u.t), [[2, String(u.G - u.s)], [10, String(u.G + u.t)]], { G: false }); [2, 10].forEach((t) => E.s.add(f.line(E.X(t), E.Y(0), E.X(t), E.Y(10), "grid"))); anahtar(E, f, [["plot", dil(f, "eski", "old", "alt")], ["dash", dil(f, "güncel", "updated", "neu")]], 70, 18); return E.s; } }),
    // 3: model değişmeden kabul edilebilecek en büyük yeni ölçüm
    K({ N: ar(5, 12), m: ar(2, 6), n: ar(3, 20), h: ar(2, 4), a: ar(4, 12) }, "m * a + n + h * (N + 1)", ["m * a + n + h", "m * a + n + h * N", "m * a + n", "h * (N + 1)"], [],
      ["{N} ölçümün eğilim doğrusu y = {m}x + {n} olup verinin ortalama noktasından geçmektedir. Kural: yeni bir ölçüm eklendikten sonra ortalama noktası bu doğrunun düşeyde en çok {h} birim üstünde kalıyorsa model değiştirilmez. x = {a} için yapılacak yeni ölçümde, model değiştirilmeden kabul edilebilecek en büyük y tam sayısı kaçtır (şekil temsilîdir)?",
        "The trend line y = {m}x + {n} of {N} measurements passes through the point of means. Rule: if after adding a new measurement the point of means lies at most {h} units vertically above this line, the model is not changed. For a new measurement at x = {a}, what is the largest integer y that can be accepted without changing the model (schematic figure)?",
        "Die Trendgerade y = {m}x + {n} zu {N} Messwerten verläuft durch den Mittelwertpunkt. Regel: Liegt der Mittelwertpunkt nach einer neuen Messung in y-Richtung höchstens {h} Einheiten über dieser Geraden, bleibt das Modell unverändert. Welches ist bei einer neuen Messung für x = {a} das größte ganzzahlige y, das ohne Änderung des Modells möglich ist (schematische Abbildung)?"],
      [["Eski noktaların ortalaması doğru üzerindedir; yeni ölçümün farkı r ise {=N+1} ölçümlük ortalama noktası bu doğrunun r / {=N+1} üstünde kalır.", "The mean of the old points is on the line; if the new measurement differs by r, the point of means of all {=N+1} lies r / {=N+1} above the line.", "Der Mittelwert der alten Punkte liegt auf der Geraden; weicht die neue Messung um r ab, liegt der Mittelwertpunkt aller {=N+1} um r / {=N+1} über der Geraden."],
        "r / {=N+1} ≤ {h} ⇒ r ≤ {=h*(N+1)}",
        "y = {m} · {a} + {n} + {=h*(N+1)} = {y}"],
      { figure: (u, f) => { const E = eksen(f, { x: [0, 12], y: [0, 12], w: 280, h: 200, sol: 30 }).cerceve(); const g = (t) => 1.5 + 0.5 * t; E.fn(g, 0.3, 11.5); [1, 2, 4, 5, 6, 7].forEach((t, i) => E.nk(t, g(t) + (i % 2 ? 0.6 : -0.6))); E.xt(9, String(u.a)); E.s.add(f.line(E.X(9), E.Y(0), E.X(9), E.Y(10.4), "dash"), f.circle(E.X(9), E.Y(10.4), 4, "ln")); E.yaz(9, 10.4, "y = ?", 10, 0, { a: "start" }); return E.s; } }),
    // 4: her yeni ölçümden sonra sabit terim artığın yarısı kadar kaydırılıyor
    K({ m: ar(2, 5), n: ar(10, 30), u: ar(-4, 6), w: ar(-4, 6), x1: ar(2, 5), x2: ar(6, 9), x3: ar(10, 14), y1: "m * x1 + n + 2 * u", y2: "m * x2 + n + u + 2 * w" }, "m * x3 + n + u + w", ["m * x3 + n + 2 * u + 2 * w", "m * x3 + n + u + (u + 2 * w) / 2", "m * x3 + n", "m * x3 + n + u"], ["u != 0", "w != 0", "u + w != 0", "abs(u) >= 2"],
      ["Bir tahmin programı y = {m}x + {n} modeliyle başlıyor. Her yeni ölçümden sonra eğimi değiştirmeden sabit terime, o anki modele göre artığın (ölçülen − tahmin) yarısını ekliyor. Tablodaki iki ölçüm sırayla girildiğine göre program x = {x3} için kaç tahmin eder?",
        "A prediction program starts with the model y = {m}x + {n}. After each new measurement it keeps the slope and adds to the constant term half of the residual (measured − predicted) with respect to the model at that moment. The two measurements in the table are entered in order. What does the program then predict for x = {x3}?",
        "Ein Vorhersageprogramm startet mit dem Modell y = {m}x + {n}. Nach jeder neuen Messung behält es die Steigung bei und addiert zum Achsenabschnitt die Hälfte des Residuums (Messwert − Vorhersage) bezüglich des aktuellen Modells. Die beiden Messungen der Tabelle werden nacheinander eingegeben. Was sagt das Programm dann für x = {x3} voraus?"],
      [["1. ölçüm: artık {y1} − {=m*x1+n} = {=2*u}; sabit terim {=n+u} olur.", "1st measurement: residual {y1} − {=m*x1+n} = {=2*u}; the constant term becomes {=n+u}.", "1. Messung: Residuum {y1} − {=m*x1+n} = {=2*u}; der Achsenabschnitt wird {=n+u}."],
        ["2. ölçüm: artık {y2} − {=m*x2+n+u} = {=2*w}; sabit terim {=n+u+w} olur.", "2nd measurement: residual {y2} − {=m*x2+n+u} = {=2*w}; the constant term becomes {=n+u+w}.", "2. Messung: Residuum {y2} − {=m*x2+n+u} = {=2*w}; der Achsenabschnitt wird {=n+u+w}."],
        "{m} · {x3} + {=n+u+w} = {y}"],
      { figure: (u, f) => tabT(f, [86, 56, 56], [[dil(f, "ölçüm", "measurement", "Messung"), "1", "2"], ["x", String(u.x1), String(u.x2)], ["y", String(u.y1), String(u.y2)]]) }),
    // 5: ortak x değerleri ortalanarak birleştirme, ardından ortalama noktasından doğru
    K({ m: ar(2, 4), c: ar(8, 20), e1: ar(-2, 3), e2: ar(-2, 3), e3: ar(-2, 3), e4: ar(-2, 3), g3: ar(-2, 3), g4: ar(-2, 3), g5: ar(-2, 3), g6: ar(-2, 3), S: "e1 + e2 + (e3 + g3) / 2 + (e4 + g4) / 2 + g5 + g6" }, "c + S / 6", ["c + S / 6 + m * 7 / 2", "c + S / 6 + m / 2", "c + S / 6 - m / 2", "c + S / 6 - m * 5 / 2"], [TAM("S / 6", 1), "abs((e3 + g3) % 2) == 0", "abs((e4 + g4) % 2) == 0", "S != 0", "e3 != g3", "e4 != g4"],
      ["A grubu x = 1, 2, 3, 4 için, B grubu x = 3, 4, 5, 6 için y ölçmüştür (tablo). İki liste birleştirilirken iki grubun da ölçtüğü x değerlerinde y'lerin ortalaması alınıp tek nokta yazılıyor. Bu yeni verinin ortalama noktasından geçen, eğimi {m} olan doğru y eksenini hangi ordinatta keser?",
        "Group A measured y for x = 1, 2, 3, 4 and group B for x = 3, 4, 5, 6 (table). When the two lists are merged, at the x-values measured by both groups the mean of the two y-values is entered as a single point. At what y-value does the line with slope {m} through the point of means of the new data meet the y-axis?",
        "Gruppe A hat y für x = 1, 2, 3, 4 gemessen, Gruppe B für x = 3, 4, 5, 6 (Tabelle). Beim Zusammenführen wird bei den x-Werten, die beide Gruppen gemessen haben, der Mittelwert der beiden y-Werte als ein Punkt eingetragen. An welcher Stelle schneidet die Gerade mit der Steigung {m} durch den Mittelwertpunkt der neuen Daten die y-Achse?"],
      [["Yeni veri (x = 1, …, 6): {=m+c+e1}, {=2*m+c+e2}, {=3*m+c+(e3+g3)/2}, {=4*m+c+(e4+g4)/2}, {=5*m+c+g5}, {=6*m+c+g6}", "New data (x = 1, …, 6): {=m+c+e1}, {=2*m+c+e2}, {=3*m+c+(e3+g3)/2}, {=4*m+c+(e4+g4)/2}, {=5*m+c+g5}, {=6*m+c+g6}", "Neue Daten (x = 1, …, 6): {=m+c+e1}, {=2*m+c+e2}, {=3*m+c+(e3+g3)/2}, {=4*m+c+(e4+g4)/2}, {=5*m+c+g5}, {=6*m+c+g6}"],
        "x̄ = {=3.5:1}, ȳ = {=21*m+6*c+S} / 6",
        "{=(21*m+6*c+S)/6:2} − {m} · {=3.5:1} = {=y:1}"],
      { decimals: 1, eksi: false, figure: (u, f) => { const m = u.m, c = u.c, sat = (g, l) => [g, ...l.map((t, i) => (t === null ? "–" : String((i + 1) * m + c + t)))]; return tabT(f, [36, 38, 38, 38, 38, 38, 38], [["x", "1", "2", "3", "4", "5", "6"], sat("A", [u.e1, u.e2, u.e3, u.e4, null, null]), sat("B", [null, null, u.g3, u.g4, u.g5, u.g6])]); } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-veri-surec", "mat-veri", 11, 2, [
    // 1: yeni ölçüm eklenince ortalama noktası ve doğru
    { vars: { N: ar(4, 9), m: ar(2, 4), X: ar(5, 12), Y: ar(50, 80), s: ar(1, 3), t: ar(2, 9) }, where: ["t != m * s"],
      text: ["{N} ölçümlü bir verinin ortalama noktası G({X}, {Y}) noktasıdır. Veriye ({=X+(N+1)*s}, {=Y+(N+1)*t}) ölçümü ekleniyor; güncel model, yeni ortalama noktasından geçen ve eğimi {m} olan doğrudur.", "A data set of {N} measurements has the point of means G({X}, {Y}). The measurement ({=X+(N+1)*s}, {=Y+(N+1)*t}) is added; the updated model is the line with slope {m} through the new point of means.", "Ein Datensatz mit {N} Messwerten hat den Mittelwertpunkt G({X}, {Y}). Die Messung ({=X+(N+1)*s}, {=Y+(N+1)*t}) wird hinzugefügt; das neue Modell ist die Gerade mit der Steigung {m} durch den neuen Mittelwertpunkt."],
      parts: [M("", "X + s", 0, ["Yeni x ortalaması kaçtır?", "What is the new mean of x?", "Wie groß ist der neue Mittelwert von x?"], eT("({N} · {X} + {=X+(N+1)*s}) / {=N+1} = {=X+s}")), M("", "Y + t", 0, ["Yeni y ortalaması kaçtır?", "What is the new mean of y?", "Wie groß ist der neue Mittelwert von y?"], eT("({N} · {Y} + {=Y+(N+1)*t}) / {=N+1} = {=Y+t}")), M("", "Y + t - m * (X + s)", 0, ["Güncel modelin sabit terimi kaçtır?", "What is the constant term of the updated model?", "Wie groß ist der Achsenabschnitt des neuen Modells?"], eT("{=Y+t} − {m} · {=X+s} = {=Y+t-m*(X+s)}"))] },
    // 2: iki ölçümcüden biri sistematik fazla okuyor
    { vars: { p: ar(3, 6), q: ar(4, 9), j: ar(1, 2), e: "(p + q) * j", X: ar(6, 12), Y: ar(140, 165), m: ar(2, 5), a: ar(13, 16) }, where: ["p != q", "a != X"],
      text: ["Bir okulda kol açıklığı (x, dm) ile boy (y, cm) ölçülüyor: {p} ölçümü Ayşe, {q} ölçümü Can yapıyor. Ayşe'nin şeridi her boyu {e} mm fazla göstermiştir. Düzeltilmemiş listede x̄ = {X}, ȳ = {=Y+p*j/10:1} cm'dir (tablo).", "At a school arm span (x, dm) and height (y, cm) are measured: Ayşe takes {p} of the measurements and Can takes {q}. Ayşe's tape read every height {e} mm too large. In the uncorrected list x̄ = {X} and ȳ = {=Y+p*j/10:1} cm (table).", "An einer Schule werden Armspannweite (x, dm) und Körpergröße (y, cm) gemessen: Ayşe führt {p} Messungen durch, Can {q}. Ayşes Maßband zeigte jede Größe um {e} mm zu groß an. In der unkorrigierten Liste ist x̄ = {X} und ȳ = {=Y+p*j/10:1} cm (Tabelle)."],
      figure: (u, f) => tabT(f, [76, 66, 100], [["", dil(f, "ölçüm", "count", "Anzahl"), dil(f, "hata (mm)", "error (mm)", "Fehler (mm)")], ["Ayşe", String(u.p), "+" + u.e], ["Can", String(u.q), "0"]]),
      parts: [M("cm", "Y", 1, ["Hata düzeltilince ȳ kaç cm olur?", "What is ȳ after the error is corrected, in cm?", "Wie groß ist ȳ nach der Korrektur, in cm?"], eT("{=Y+p*j/10:1} − {p} · {=e/10:1} / {=p+q} = {Y}")), M("", "Y - m * X", 0, ["Düzeltilmiş verinin ortalama noktasından geçen ve eğimi {m} olan doğrunun sabit terimi kaçtır?", "What is the constant term of the line with slope {m} through the point of means of the corrected data?", "Wie groß ist der Achsenabschnitt der Geraden mit der Steigung {m} durch den Mittelwertpunkt der korrigierten Daten?"], eT("{Y} − {m} · {X} = {=Y-m*X}")), M("cm", "m * a + Y - m * X", 0, ["Bu doğruya göre kol açıklığı {a} dm olan bir öğrencinin boyu kaç cm tahmin edilir?", "What height does this line predict for a student with an arm span of {a} dm, in cm?", "Welche Körpergröße sagt diese Gerade für eine Armspannweite von {a} dm voraus, in cm?"], eT("{m} · {a} + {=Y-m*X} = {=m*a+Y-m*X}"))] },
    // 3: iki sınıfın verisini birleştirme
    { vars: { p: ar(2, 6), q: ar(2, 7), X: ar(4, 10), Y: ar(20, 40), m: ar(2, 4), s: ar(1, 2), t: ar(3, 10) }, where: ["p != q", "t > m * s"],
      text: ["A sınıfının {=10*p} ölçümünün ortalama noktası ({X}, {Y}), B sınıfının {=10*q} ölçümününki ({=X+(p+q)*s}, {=Y+(p+q)*t}) noktasıdır (şekil). A sınıfının eğilim doğrusu kendi ortalama noktasından geçer ve eğimi {m} olur.", "The point of means of the {=10*p} measurements of class A is ({X}, {Y}), that of the {=10*q} measurements of class B is ({=X+(p+q)*s}, {=Y+(p+q)*t}) (see figure). The trend line of class A passes through its own point of means and has slope {m}.", "Der Mittelwertpunkt der {=10*p} Messwerte der Klasse A ist ({X}, {Y}), der der {=10*q} Messwerte der Klasse B ist ({=X+(p+q)*s}, {=Y+(p+q)*t}) (siehe Abbildung). Die Trendgerade der Klasse A verläuft durch deren Mittelwertpunkt und hat die Steigung {m}."],
      figure: (u, f) => { const x2 = u.X + (u.p + u.q) * u.s, y2 = u.Y + (u.p + u.q) * u.t, E = eksen(f, { x: [0, x2 * 1.2], y: [0, y2 * 1.15], w: 290, h: 210, sol: 34 }).cerceve(); [[u.X, u.Y, "A (" + u.X + ", " + u.Y + ")"], [x2, y2, "B (" + x2 + ", " + y2 + ")"]].forEach(([p, q, ad], i) => { E.nk(p, q); E.s.add(f.text(E.X(p) + (i ? -9 : 9), E.Y(q) + (i ? -6 : 8), ad, { size: 12, halo: true, a: i ? "end" : "start" })); }); return E.s; },
      parts: [M("", "X + q * s", 0, ["Birleştirilmiş verinin x ortalaması kaçtır?", "What is the mean of x in the merged data?", "Wie groß ist der Mittelwert von x in den zusammengeführten Daten?"], eT("({=10*p} · {X} + {=10*q} · {=X+(p+q)*s}) / {=10*(p+q)} = {=X+q*s}")), M("", "Y + q * t", 0, ["Birleştirilmiş verinin y ortalaması kaçtır?", "What is the mean of y in the merged data?", "Wie groß ist der Mittelwert von y in den zusammengeführten Daten?"], eT("({=10*p} · {Y} + {=10*q} · {=Y+(p+q)*t}) / {=10*(p+q)} = {=Y+q*t}")), M("", "q * (t - m * s)", 0, ["Birleşik ortalama noktası, A doğrusunun düşeyde kaç birim üstündedir?", "How many units vertically above line A is the merged point of means?", "Wie viele Einheiten liegt der gemeinsame Mittelwertpunkt in y-Richtung über der Geraden A?"], eT("{=Y+q*t} − ({Y} + {m} · {=q*s}) = {=q*(t-m*s)}"))] },
    // 4: eski ve güncel modeli karşılaştırma
    { vars: { m: ar(2, 5), d: ar(1, 3), n: ar(20, 40), K: ar(4, 8), u: ar(3, 7), h: ar(1, 3), a: "K - 3" }, where: ["d * u > 2 * h", "n > d * K"],
      text: ["Bir veride eski eğilim doğrusu y = {=m+d}x + {=n-d*K}, yeni ölçümlerle bulunan güncel doğru y = {m}x + {n} oluyor (şekil temsilîdir).", "In a data set the old trend line is y = {=m+d}x + {=n-d*K} and the updated line found with new measurements is y = {m}x + {n} (schematic figure).", "In einem Datensatz lautet die alte Trendgerade y = {=m+d}x + {=n-d*K}, die mit neuen Messwerten gefundene Gerade y = {m}x + {n} (schematische Abbildung)."],
      figure: (u, f) => { const E = eksen(f, { x: [0, 12], y: [0, 12], w: 280, h: 200, sol: 30 }).cerceve(); E.fn((t) => 1.5 + 0.8 * t, 0.4, 11.5, "plot"); E.fn((t) => 3.9 + 0.4 * t, 0.4, 11.5, "dash"); anahtar(E, f, [["plot", dil(f, "eski", "old", "alt")], ["dash", dil(f, "güncel", "updated", "neu")]], 70, 18); return E.s; },
      parts: [M("", "d * 3", 0, ["x = {a} için iki tahmin arasındaki fark kaçtır?", "What is the difference between the two predictions at x = {a}?", "Wie groß ist der Unterschied der beiden Vorhersagen bei x = {a}?"], eT("{=m*a+n} − {=(m+d)*a+n-d*K} = {=3*d}")), M("", "K", 0, ["İki model hangi x için aynı tahmini verir?", "For which x do the two models give the same prediction?", "Für welches x liefern beide Modelle dieselbe Vorhersage?"], eT("{=m+d}x + {=n-d*K} = {m}x + {n} ⇒ x = {K}")), M("", "d * u - 2 * h", 0, ["x = {=K+u} için {=m*(K+u)+n+h} ölçülüyor. Güncel modelin hatası, eski modelinkinden kaç birim küçüktür?", "At x = {=K+u} the value {=m*(K+u)+n+h} is measured. By how many units is the error of the updated model smaller than that of the old one?", "Bei x = {=K+u} wird {=m*(K+u)+n+h} gemessen. Um wie viele Einheiten ist der Fehler des neuen Modells kleiner als der des alten?"], eT("{=(m+d)*(K+u)+n-d*K} − {=m*(K+u)+n+h} = {=d*u-h};  {=d*u-h} − {h} = {=d*u-2*h}"))] },
    // 5: sensör okumasıyla kurulan model
    { vars: { k: ar(2, 4), s: ar(5, 20), M0: v(1, 2, 3), B: ar(4, 20), g: ar(10, 30), w: ar(5, 15) }, where: ["g != w"],
      text: ["Bir toprak nemi sensörünün okuması r, gerçek nem g (%) ile r = {k}g + {s} bağıntısını sağlıyor. Fide boyu y (mm) ile sensör okuması arasında y = {if:M0 == 1||{M0}}r + {B} eğilim doğrusu bulunmuştur (şekil).", "The reading r of a soil moisture sensor and the true moisture g (%) satisfy r = {k}g + {s}. The trend line between seedling height y (mm) and the sensor reading is y = {if:M0 == 1||{M0}}r + {B} (see figure).", "Für die Anzeige r eines Bodenfeuchtesensors und die wahre Feuchte g (%) gilt r = {k}g + {s}. Zwischen der Höhe y (mm) der Keimlinge und der Sensoranzeige gilt die Trendgerade y = {if:M0 == 1||{M0}}r + {B} (siehe Abbildung)."],
      figure: (u, f) => { const s = f.svg(320, 70); [[10, "g (%)"], [118, "r"], [226, "y (mm)"]].forEach(([x, ad]) => kutu(f, s, x, 20, 76, ad)); s.add(f.arrow(90, 35, 114, 35, "ln", 7), f.arrow(198, 35, 222, 35, "ln", 7)); return s; },
      parts: [M("", "k * g + s", 0, ["Gerçek nem %{g} iken sensör kaç okur?", "What does the sensor read at a true moisture of {g}%?", "Was zeigt der Sensor bei einer wahren Feuchte von {g} % an?"], eT("{k} · {g} + {s} = {=k*g+s}")), M("mm", "M0 * (k * g + s) + B", 0, ["Gerçek nem %{g} iken fide boyu kaç mm tahmin edilir?", "What seedling height is predicted at a true moisture of {g}%, in mm?", "Welche Höhe wird bei einer wahren Feuchte von {g} % vorhergesagt, in mm?"], eT("{if:M0 == 1||{M0} · }{=k*g+s} + {B} = {=M0*(k*g+s)+B}")), M("mm", "M0 * k * w", 0, ["Gerçek nem {w} puan artarsa tahmin edilen boy kaç mm artar?", "By how many mm does the predicted height increase if the true moisture rises by {w} percentage points?", "Um wie viel mm steigt die vorhergesagte Höhe, wenn die wahre Feuchte um {w} Prozentpunkte zunimmt?"], eT("{if:M0 == 1||{M0} · }{k} · {w} = {=M0*k*w}"))] },
  ]);
})();
