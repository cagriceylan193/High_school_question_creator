// MATEMATİK · 11. sınıf logaritma fonksiyonunda parçalı tanım ve aralıklar: eşikte buluşma, tam kısım aralıkları,
// işaret incelemesi, iki parçanın birleşimi, parçalı fonksiyonun tersi; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-log-parca.js tarama, sayma ve ikiye bölme ile bağımsız olarak bulur.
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

  // üs yazısı: taban ve üs değişkenlerinden HTML
  const LOG = (b) => "log<sub>" + b + "</sub>";
  // temsilî düzlem: 0–10 × 0–10; eğri parçaları, x ekseninde adlı düşey kesikler, nokta ve yazılar
  const sema = (f, parca, o = {}) => {
    const E = eksen(f, { x: [0, 10], y: [o.alt || 0, 10], w: 300, h: 190, sol: 44, ax: o.ax || "x", ay: o.ay || "y" }).cerceve();
    parca.forEach(([g, p, q, cls]) => E.fn(g, p, q, cls || "plot", 300));
    (o.dik || []).forEach(([x, u, et]) => { E.s.add(f.line(E.X(x), E.Y(0), E.X(x), E.Y(u), "dash")); if (et !== undefined) E.s.add(f.text(E.X(x), E.Y(0) + 13, et, { size: 12 })); });
    (o.yat || []).forEach(([u, x, et, duz]) => { if (!duz) E.s.add(f.line(E.X(0), E.Y(u), E.X(x), E.Y(u), "dash")); if (et !== undefined) E.s.add(f.text(E.X(0) - 6, E.Y(u), et, { size: 12, a: "end" })); });
    (o.dolu || []).forEach(([x, u]) => E.nk(x, u));
    (o.bos || []).forEach(([x, u]) => E.s.add(f.circle(E.X(x), E.Y(u), 3.5, "ln")));
    (o.yaz || []).forEach(([x, u, et, a]) => E.s.add(f.text(E.X(x), E.Y(u), et, { size: 12, a: a || "middle" })));
    return E.s;
  };
  const kutu = (f, s, x, y, w, t) => { s.add(f.poly([[x, y], [x + w, y], [x + w, y + 30], [x, y + 30]], "obj"), f.text(x + w / 2, y + 15, t, { size: 13 })); };
  // doğrusal başlayıp eşikten sonra logaritmik süren model
  const dl = (f, o) => sema(f, [[(x) => 2 * x, 0, 3], [(x) => 6 + 2.4 * Math.log(x / 3), 3, 9.6]], o);
  const dly = (x) => (x <= 3 ? 2 * x : 6 + 2.4 * Math.log(x / 3));
  // sabit başlayıp eşikten sonra artan model
  const sl = (f, o) => sema(f, [[() => 2.5, 0, 3], [(x) => 2.5 + 4 * Math.log(x / 3), 3, 9.6]], o);
  const sly = (x) => (x <= 3 ? 2.5 : 2.5 + 4 * Math.log(x / 3));

  // ---------- 1) kolay ----------
  kalip("mat-11-log-parca-kolay", "mat-logaritma", 11, 1, [
    // 1: eşikte buluşma sabiti
    K({ b: v(2, 3, 5), p: ar(2, 4), m: ar(2, 9), k: ar(2, 9), e: "pow(b, p)" }, "m * e - k * p", ["m * e", "m * e + k * p", "m * e - k", "m * e - p"], ["e <= 125"],
      ["Bir okuma uygulaması x sayfaya f(x) puan veriyor: x ≤ {e} iken f(x) = {m}x, x &gt; {e} iken f(x) = c + {k} · log<sub>{b}</sub> x (şekil temsilîdir). Eşikte puanın sıçramaması için c kaç olmalıdır?", "A reading app gives f(x) points for x pages: f(x) = {m}x if x ≤ {e}, and f(x) = c + {k} · log<sub>{b}</sub> x if x &gt; {e} (figure not to scale). What must c be so that the score does not jump at the threshold?", "Eine Lese-App vergibt für x Seiten f(x) Punkte: f(x) = {m}x für x ≤ {e} und f(x) = c + {k} · log<sub>{b}</sub> x für x &gt; {e} (Abbildung nicht maßstabsgetreu). Wie groß muss c sein, damit die Punktzahl an der Schwelle nicht springt?"],
      [["x = {e} için doğrusal parça {m} · {e} = {=m*e} verir", "At x = {e} the linear part gives {m} · {e} = {=m*e}", "Für x = {e} liefert der lineare Teil {m} · {e} = {=m*e}"],
        "log<sub>{b}</sub> {e} = {p}",
        "c + {k} · {p} = {=m*e} ⇒ c = {=m*e} − {=k*p} = {y}"],
      { figure: (u, f) => dl(f, { ax: "x", ay: "f", dik: [[3, 6, f.n(u.e)]], dolu: [[3, 6]] }) }),
    // 2: parçalı makineyi iki kez uygulama
    K({ b: v(2, 3), n: ar(3, 7), m: ar(2, 9), x: "pow(b, n) / m", t: v(20, 30, 40, 50, 100) }, "n", ["pow(b, n)", "n + 1", "n - 1", "n * m"], [TAM("pow(b, n) / m"), "x >= 2", "x < t", "pow(b, n) >= t", "pow(b, n) <= 2000"],
      ["Bir sayı makinesi, girilen x sayısı {t} sayısından küçükse {m}x, küçük değilse log<sub>{b}</sub> x çıkarıyor. Makineye {x} giriliyor ve çıkan sayı yeniden makineye veriliyor (şekil). İkinci çıktı kaçtır?", "A number machine returns {m}x if the input x is less than {t}, and log<sub>{b}</sub> x otherwise. The number {x} is entered and the output is entered again (figure). What is the second output?", "Eine Zahlenmaschine gibt {m}x aus, wenn die Eingabe x kleiner als {t} ist, sonst log<sub>{b}</sub> x. Man gibt {x} ein und führt die Ausgabe noch einmal zu (Abbildung). Wie lautet die zweite Ausgabe?"],
      [["{x} &lt; {t} olduğundan ilk çıktı {m} · {x} = {=pow(b,n)}", "Since {x} &lt; {t}, the first output is {m} · {x} = {=pow(b,n)}", "Wegen {x} &lt; {t} ist die erste Ausgabe {m} · {x} = {=pow(b,n)}"],
        ["{=pow(b,n)} sayısı {t} sayısından küçük değildir, logaritmalı kural uygulanır", "{=pow(b,n)} is not less than {t}, so the logarithm rule applies", "{=pow(b,n)} ist nicht kleiner als {t}, also gilt die Logarithmusregel"],
        "log<sub>{b}</sub> {=pow(b,n)} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 70); [[56, "f"], [176, "f"]].forEach(([x, t]) => kutu(f, s, x, 20, 44, t)); s.add(f.text(18, 35, f.n(u.x), { size: 13 }), f.arrow(34, 35, 54, 35, "thin", 7), f.arrow(102, 35, 124, 35, "thin", 7), f.text(139, 35, "□", { size: 16 }), f.arrow(154, 35, 174, 35, "thin", 7), f.arrow(222, 35, 250, 35, "thin", 7), f.text(264, 35, "?", { size: 15 })); return s; } }),
    // 3: aynı artışı veren aralığın uzunluğu
    K({ b: v(2, 3, 5), k: ar(10, 40), n: ar(2, 6), r: ar(3, 6), m: "n * r" }, "r", ["1", "m - n", "r + 1", "r - 1"], ["m - n != r + 1"],
      ["Bir yazı kursunda t saatlik çalışma sonunda puan P(t) = {k} · log<sub>{b}</sub> t oluyor (t ≥ 1; şekil temsilîdir). {n}. saatten {=n+1}. saate kadar kazanılan puan kadar artış, {m}. saatten sonra kaç saatte kazanılır?", "In a typing course the score after t hours of practice is P(t) = {k} · log<sub>{b}</sub> t (t ≥ 1; figure not to scale). How many hours after hour {m} does it take to gain as many points as between hour {n} and hour {=n+1}?", "In einem Tippkurs beträgt die Punktzahl nach t Übungsstunden P(t) = {k} · log<sub>{b}</sub> t (t ≥ 1; Abbildung nicht maßstabsgetreu). Wie viele Stunden nach Stunde {m} braucht man, um so viele Punkte zu gewinnen wie zwischen Stunde {n} und Stunde {=n+1}?"],
      [["İlk artış: {k} · log<sub>{b}</sub>({=n+1}/{n})", "First gain: {k} · log<sub>{b}</sub>({=n+1}/{n})", "Erster Zuwachs: {k} · log<sub>{b}</sub>({=n+1}/{n})"],
        ["İkinci artış h saat sürerse: {k} · log<sub>{b}</sub>(({m} + h)/{m})", "If the second gain takes h hours: {k} · log<sub>{b}</sub>(({m} + h)/{m})", "Dauert der zweite Zuwachs h Stunden: {k} · log<sub>{b}</sub>(({m} + h)/{m})"],
        "({m} + h)/{m} = {=n+1}/{n} ⇒ h = {m}/{n} = {y}"],
      { figure: (u, f) => { const g = (x) => 3.6 * Math.log(x + 0.6) + 0.5; return sema(f, [[g, 0.5, 9.6]], { ax: "t", ay: "P", dik: [[1.2, g(1.2), f.n(u.n)], [2.6, g(2.6), f.n(u.n + 1)], [5, g(5), f.n(u.m)], [8.6, g(8.6), "?"]], dolu: [[1.2, g(1.2)], [2.6, g(2.6)], [5, g(5)], [8.6, g(8.6)]] }); } }),
    // 4: tabanı 1'den küçük ve büyük iki parça
    K({ b: ar(2, 5), c: v(2, 3, 5), p: ar(2, 4), q: ar(3, 6) }, "p + q", ["q - p", "p * q", "p + q + 1", "2 * (p + q)"], ["b != c", "q > p", "pow(c, q) <= 1000"],
      ["Bir terazide ölçülen kütlenin hedef kütleye oranı r olmak üzere sapma puanı D(r); 0 &lt; r &lt; 1 iken log<sub>1/{b}</sub> r, r ≥ 1 iken log<sub>{c}</sub> r'dir (şekil temsilîdir). D(1/{=pow(b,p)}) + D({=pow(c,q)}) kaçtır?", "On a scale, r is the ratio of the measured mass to the target mass. The deviation score D(r) is log<sub>1/{b}</sub> r for 0 &lt; r &lt; 1 and log<sub>{c}</sub> r for r ≥ 1 (figure not to scale). What is D(1/{=pow(b,p)}) + D({=pow(c,q)})?", "Bei einer Waage sei r das Verhältnis der gemessenen Masse zur Zielmasse. Die Abweichungspunktzahl D(r) ist log<sub>1/{b}</sub> r für 0 &lt; r &lt; 1 und log<sub>{c}</sub> r für r ≥ 1 (Abbildung nicht maßstabsgetreu). Wie groß ist D(1/{=pow(b,p)}) + D({=pow(c,q)})?"],
      [["1/{=pow(b,p)} &lt; 1: log<sub>1/{b}</sub>(1/{b})<sup>{p}</sup> = {p}", "1/{=pow(b,p)} &lt; 1: log<sub>1/{b}</sub>(1/{b})<sup>{p}</sup> = {p}", "1/{=pow(b,p)} &lt; 1: log<sub>1/{b}</sub>(1/{b})<sup>{p}</sup> = {p}"],
        "{=pow(c,q)} ≥ 1: log<sub>{c}</sub> {c}<sup>{q}</sup> = {q}",
        "{p} + {q} = {y}"],
      { figure: (u, f) => sema(f, [[(x) => -3.2 * Math.log(x / 3), 0.25, 3], [(x) => 3.6 * Math.log(x / 3), 3, 9.6]], { ax: "r", ay: "D", dik: [[3, 0, "1"]], dolu: [[3, 0]] }) }),
    // 5: eşiğe kadar sabit, sonra logaritmik gösterge
    K({ b: v(2, 3), n: ar(2, 5), s: ar(1, 9), k: ar(2, 9), I: v(5, 10, 20, 50), X: "I * pow(b, n)" }, "s + k * n", ["k * n", "s + k * (n + 1)", "s + n", "s + k * pow(b, n)"], [],
      ["Bir telefonun parlaklık göstergesi, ortam ışığı x ≤ {I} lüks iken S(x) = {s}, x &gt; {I} lüks iken S(x) = {s} + {k} · log<sub>{b}</sub>(x/{I}) değerini alıyor (şekil temsilîdir). S({X}) kaçtır?", "A phone's brightness level is S(x) = {s} for ambient light x ≤ {I} lux and S(x) = {s} + {k} · log<sub>{b}</sub>(x/{I}) for x &gt; {I} lux (figure not to scale). What is S({X})?", "Die Helligkeitsstufe eines Handys ist S(x) = {s} bei Umgebungslicht x ≤ {I} Lux und S(x) = {s} + {k} · log<sub>{b}</sub>(x/{I}) bei x &gt; {I} Lux (Abbildung nicht maßstabsgetreu). Wie groß ist S({X})?"],
      [["{X} &gt; {I} olduğundan ikinci kural kullanılır: {X}/{I} = {=pow(b,n)}", "Since {X} &gt; {I}, use the second rule: {X}/{I} = {=pow(b,n)}", "Wegen {X} &gt; {I} gilt die zweite Regel: {X}/{I} = {=pow(b,n)}"],
        "log<sub>{b}</sub> {=pow(b,n)} = {n}",
        "S = {s} + {k} · {n} = {y}"],
      { figure: (u, f) => sl(f, { ax: "x", ay: "S", dik: [[3, 2.5, f.n(u.I)]], yat: [[2.5, 3, f.n(u.s), true]], dolu: [[3, 2.5]] }) }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-log-parca-orta", "mat-logaritma", 11, 2, [
    // 1: ücretten kullanım miktarına
    K({ b: v(2, 3, 5), p: ar(2, 3), j: ar(2, 4), m: ar(2, 5), k: ar(3, 9), e: "pow(b, p)", F: "m * e + k * j" }, "e * pow(b, j)", ["pow(b, j)", "e * j", "e * pow(b, j - 1)", "e + k * j"], ["e * pow(b, j) <= 2000"],
      ["Bir bulut depolama ücreti x GB için U(x) TL'dir: x ≤ {e} iken U(x) = {m}x, x &gt; {e} iken U(x) = {=m*e} + {k} · log<sub>{b}</sub>(x/{e}) (şekil temsilîdir). {F} TL ödeyen bir kullanıcı kaç GB kullanmıştır?", "Cloud storage costs U(x) TL for x GB: U(x) = {m}x if x ≤ {e}, and U(x) = {=m*e} + {k} · log<sub>{b}</sub>(x/{e}) if x &gt; {e} (figure not to scale). A user paid {F} TL. How many GB did they use?", "Cloud-Speicher kostet für x GB U(x) TL: U(x) = {m}x für x ≤ {e} und U(x) = {=m*e} + {k} · log<sub>{b}</sub>(x/{e}) für x &gt; {e} (Abbildung nicht maßstabsgetreu). Jemand hat {F} TL bezahlt. Wie viele GB waren es?"],
      [["{F} &gt; {=m*e} olduğundan x &gt; {e}", "Since {F} &gt; {=m*e}, x &gt; {e}", "Wegen {F} &gt; {=m*e} ist x &gt; {e}"],
        "{k} · log<sub>{b}</sub>(x/{e}) = {F} − {=m*e} = {=k*j} ⇒ log<sub>{b}</sub>(x/{e}) = {j}",
        "x = {e} · {b}<sup>{j}</sup> = {y}"],
      { figure: (u, f) => dl(f, { ax: "x", ay: "U", dik: [[3, 6, f.n(u.e)], [8, dly(8), "?"]], yat: [[dly(8), 8, f.n(u.F)]], dolu: [[3, 6], [8, dly(8)]] }) }),
    // 2: tek gözlemden eşiği bulma
    K({ b: v(2, 3), p: ar(2, 4), d: ar(2, 4), m: ar(3, 9), k: ar(2, 9), q: "p + d", X: "pow(b, q)", F: "m * pow(b, p) + k * d" }, "pow(b, p)", ["pow(b, p - 1)", "pow(b, p + 1)", "pow(b, q)", "p"], ["k < 2 * m", "pow(b, q) <= 2000"],
      ["Bir koşu uygulaması x dakikalık koşuya puan veriyor: x ≤ e iken {m}x puan, x &gt; e iken {m}e + {k} · log<sub>{b}</sub>(x/e) puan; e eşiği {b} sayısının bir tam sayı kuvvetidir. {X} dakikalık koşu {F} puan kazandırdığına göre (şekil temsilîdir). e kaçtır?", "A running app gives {m}x points for a run of x ≤ e minutes and {m}e + {k} · log<sub>{b}</sub>(x/e) points for x &gt; e minutes, where e is an integer power of {b}. A run of {X} minutes earns {F} points (figure not to scale). What is e?", "Eine Lauf-App vergibt für x Minuten Lauf {m}x Punkte, falls x ≤ e, und {m}e + {k} · log<sub>{b}</sub>(x/e) Punkte, falls x &gt; e; die Schwelle e ist eine ganzzahlige Potenz von {b}. Ein Lauf von {X} Minuten bringt {F} Punkte (Abbildung nicht maßstabsgetreu). Wie groß ist e?"],
      [["e = {b}<sup>n</sup> olsun: {m} · {b}<sup>n</sup> + {k} · ({q} − n) = {F}", "Let e = {b}<sup>n</sup>: {m} · {b}<sup>n</sup> + {k} · ({q} − n) = {F}", "Sei e = {b}<sup>n</sup>: {m} · {b}<sup>n</sup> + {k} · ({q} − n) = {F}"],
        ["Sol taraf n büyüdükçe artar; n = {p} için {m} · {=pow(b,p)} + {k} · {d} = {F}", "The left side increases with n; for n = {p} it is {m} · {=pow(b,p)} + {k} · {d} = {F}", "Die linke Seite wächst mit n; für n = {p} ist sie {m} · {=pow(b,p)} + {k} · {d} = {F}"],
        "e = {b}<sup>{p}</sup> = {y}"],
      { figure: (u, f) => dl(f, { ax: "x", ay: dil(f, "puan", "points", "Punkte"), dik: [[3, 6, "e"], [8, dly(8), f.n(u.X)]], yat: [[dly(8), 8, f.n(u.F)]], dolu: [[3, 6], [8, dly(8)]] }) }),
    // 3: iki logaritma parçasının birleştiği nokta
    K({ b: v(2, 3, 5), p: ar(1, 5), d: ar(2, 3), q: "p + d" }, "pow(b, 2 * d)", ["pow(b, d)", "pow(b, 2 * d - 1)", "pow(b, 2 * d + 1)", "pow(b, d) + d"], ["pow(b, 2 * d) <= 750"],
      ["Bir oyunda x deneyim puanındaki karakterin gücü h(x)'tir: h(x) = log<sub>{b}</sub> x + {p} kuralı 1 ≤ x ≤ t için, h(x) = log<sub>{=b*b}</sub> x + {q} kuralı x &gt; t için geçerlidir (şekil temsilîdir). Grafik kopuk olmadığına göre t kaçtır?", "In a game the strength of a character with x experience points is h(x): h(x) = log<sub>{b}</sub> x + {p} holds for 1 ≤ x ≤ t and h(x) = log<sub>{=b*b}</sub> x + {q} for x &gt; t (figure not to scale). The graph has no break. What is t?", "In einem Spiel ist h(x) die Stärke einer Figur mit x Erfahrungspunkten: Es gilt h(x) = log<sub>{b}</sub> x + {p} für 1 ≤ x ≤ t und h(x) = log<sub>{=b*b}</sub> x + {q} für x &gt; t (Abbildung nicht maßstabsgetreu). Der Graph hat keinen Sprung. Wie groß ist t?"],
      [["x = t için iki kural aynı değeri verir: log<sub>{b}</sub> t + {p} = log<sub>{=b*b}</sub> t + {q}", "At x = t both rules agree: log<sub>{b}</sub> t + {p} = log<sub>{=b*b}</sub> t + {q}", "Für x = t stimmen beide Regeln überein: log<sub>{b}</sub> t + {p} = log<sub>{=b*b}</sub> t + {q}"],
        "log<sub>{=b*b}</sub> t = (log<sub>{b}</sub> t)/2 ⇒ (log<sub>{b}</sub> t)/2 = {d}",
        "t = {b}<sup>{=2*d}</sup> = {y}"],
      { figure: (u, f) => sema(f, [[(x) => 2 + 2.6 * Math.log(x), 1, 4.5], [(x) => 2 + 2.6 * Math.log(4.5) + 1.3 * Math.log(x / 4.5), 4.5, 9.6]], { ax: "x", ay: "h", dik: [[1, 2, "1"], [4.5, 2 + 2.6 * Math.log(4.5), "t"]], dolu: [[1, 2], [4.5, 2 + 2.6 * Math.log(4.5)]] }) }),
    // 4: sıçramalı iki parçada en büyük ile en küçük farkı
    K({ b: v(2, 3), c: v(2, 3, 5), m: ar(2, 6), n: ar(2, 5), u: ar(4, 9), w: ar(1, 5) }, "max(u + m, w + n) - w", ["max(u + m, w + n)", "max(m, n)", "m + n", "max(u + m, w + n) - u"], ["w < u", "u + m != w + n", "b != c", "pow(c, n) <= 250"],
      ["f(x) fonksiyonu 0 &lt; x &lt; 1 iken log<sub>1/{b}</sub> x + {u}, x ≥ 1 iken log<sub>{c}</sub> x + {w} kuralıyla veriliyor (şekil temsilîdir). f'nin [1/{=pow(b,m)}, {=pow(c,n)}] aralığındaki en büyük değeri ile en küçük değerinin farkı kaçtır?", "The function f(x) is log<sub>1/{b}</sub> x + {u} for 0 &lt; x &lt; 1 and log<sub>{c}</sub> x + {w} for x ≥ 1 (figure not to scale). On [1/{=pow(b,m)}, {=pow(c,n)}], what is the greatest value of f minus its smallest value?", "Die Funktion f(x) ist log<sub>1/{b}</sub> x + {u} für 0 &lt; x &lt; 1 und log<sub>{c}</sub> x + {w} für x ≥ 1 (Abbildung nicht maßstabsgetreu). Wie groß ist auf [1/{=pow(b,m)}, {=pow(c,n)}] der größte Funktionswert minus dem kleinsten?"],
      [["Sol parça azalan: en büyük değeri f(1/{=pow(b,m)}) = {m} + {u} = {=m+u}", "The left part decreases: its greatest value is f(1/{=pow(b,m)}) = {m} + {u} = {=m+u}", "Der linke Teil fällt: sein größter Wert ist f(1/{=pow(b,m)}) = {m} + {u} = {=m+u}"],
        ["Sağ parça artan: f(1) = {w}, f({=pow(c,n)}) = {n} + {w} = {=n+w}", "The right part increases: f(1) = {w}, f({=pow(c,n)}) = {n} + {w} = {=n+w}", "Der rechte Teil wächst: f(1) = {w}, f({=pow(c,n)}) = {n} + {w} = {=n+w}"],
        ["Sol parçanın değerleri {u} sayısından büyüktür; en küçük değer {w}, en büyük değer {=max(u+m,w+n)}", "The left part stays above {u}; the smallest value is {w}, the greatest is {=max(u+m,w+n)}", "Der linke Teil bleibt über {u}; der kleinste Wert ist {w}, der größte {=max(u+m,w+n)}"],
        "{=max(u+m,w+n)} − {w} = {y}"],
      { figure: (u, f) => sema(f, [[(x) => 4.5 - 2.6 * Math.log(x / 3), 0.6, 2.99], [(x) => 2 + 3 * Math.log(x / 3), 3, 9]], { ax: "x", ay: "f", dik: [[0.6, 4.5 - 2.6 * Math.log(0.2), "1/" + f.n(Math.pow(u.b, u.m))], [3, 4.5, "1"], [9, 2 + 3 * Math.log(3), f.n(Math.pow(u.c, u.n))]], bos: [[3, 4.5]], dolu: [[3, 2], [9, 2 + 3 * Math.log(3)], [0.6, 4.5 - 2.6 * Math.log(0.2)]] }) }),
    // 5: tam kısmın sabit kaldığı aralıkların uzunluk farkı
    K({ b: v(2, 3, 4), n: ar(2, 6), D: "pow(b, n) * (b - 1) * (b - 1)" }, "n", ["n + 1", "n - 1", "n + 2", "pow(b, n)"], ["D <= 1500"],
      ["Bir oyunda P puanı (P pozitif tam sayı) olan oyuncunun seviyesi, log<sub>{b}</sub> P sayısının tam kısmıdır (şekil temsilîdir). (n + 1). seviyeyi veren puan değerlerinin sayısı, n. seviyeyi verenlerden {D} fazladır. n kaçtır?", "In a game the level of a player with P points (P a positive integer) is the integer part of log<sub>{b}</sub> P (figure not to scale). There are {D} more scores giving level n + 1 than scores giving level n. What is n?", "In einem Spiel ist die Stufe bei P Punkten (P positive ganze Zahl) der ganzzahlige Anteil von log<sub>{b}</sub> P (Abbildung nicht maßstabsgetreu). Für Stufe n + 1 gibt es {D} Punktestände mehr als für Stufe n. Wie groß ist n?"],
      [["n. seviye: {b}<sup>n</sup> ≤ P &lt; {b}<sup>n+1</sup>, yani {if:b == 2||({b} − 1) · }{b}<sup>n</sup> puan değeri", "Level n: {b}<sup>n</sup> ≤ P &lt; {b}<sup>n+1</sup>, that is {if:b == 2||({b} − 1) · }{b}<sup>n</sup> scores", "Stufe n: {b}<sup>n</sup> ≤ P &lt; {b}<sup>n+1</sup>, also {if:b == 2||({b} − 1) · }{b}<sup>n</sup> Punktestände"],
        ["(n + 1). seviyede bu sayı {b} katıdır; fark {if:b == 2||({b} − 1)<sup>2</sup> · }{b}<sup>n</sup>", "For level n + 1 the number is {b} times as large; the difference is {if:b == 2||({b} − 1)<sup>2</sup> · }{b}<sup>n</sup>", "Für Stufe n + 1 ist die Anzahl {b}-mal so groß; der Unterschied ist {if:b == 2||({b} − 1)<sup>2</sup> · }{b}<sup>n</sup>"],
        "{b}<sup>n</sup> = {=pow(b,n)} ⇒ n = {y}"],
      { figure: (u, f) => sema(f, [[() => 2, 0.8, 1.8], [() => 4, 1.8, 3.8], [() => 6.5, 3.8, 8.8]], { ax: "P", ay: dil(f, "seviye", "level", "Stufe"), yat: [[4, 1.8, "n"], [6.5, 3.8, "n + 1"]], dolu: [[0.8, 2], [1.8, 4], [3.8, 6.5]], bos: [[1.8, 2], [3.8, 4], [8.8, 6.5]] }) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-log-parca-zor", "mat-logaritma", 11, 3, [
    // 1: eşik sonrası katsayıyı bir ölçümden bulup başka değeri hesaplama
    K({ b: v(2, 3), p: ar(2, 3), d: ar(2, 3), g: ar(1, 3), m: ar(2, 6), k: ar(2, 9), e: "pow(b, p)", X: "pow(b, p + d)", Z: "pow(b, p + d + g)", F: "m * e + k * d" }, "F + k * g", ["m * Z", "F + g", "F + k * (d + g)", "m * e + k * (p + d + g)"], ["Z <= 2200"],
      ["Bir kargo ücreti x kg için: x ≤ {e} iken {m}x TL, x &gt; {e} iken c + k · log<sub>{b}</sub> x TL'dir ve eşikte sıçrama yoktur (şekil temsilîdir). {X} kg için {F} TL ödendiğine göre {Z} kg için kaç TL ödenir?", "A freight fee for x kg is {m}x TL if x ≤ {e}, and c + k · log<sub>{b}</sub> x TL if x &gt; {e}, with no jump at the threshold (figure not to scale). {X} kg costs {F} TL. How many TL does {Z} kg cost?", "Eine Frachtgebühr beträgt für x kg {m}x TL, falls x ≤ {e}, und c + k · log<sub>{b}</sub> x TL, falls x &gt; {e}, ohne Sprung an der Schwelle (Abbildung nicht maßstabsgetreu). {X} kg kosten {F} TL. Wie viele TL kosten {Z} kg?"],
      [["Eşikte: c + k · {p} = {m} · {e} = {=m*e}", "At the threshold: c + k · {p} = {m} · {e} = {=m*e}", "An der Schwelle: c + k · {p} = {m} · {e} = {=m*e}"],
        "x = {X}: c + k · {=p+d} = {F} ⇒ k · {d} = {F} − {=m*e} ⇒ k = {k}",
        "x = {Z}: {F} + {k} · ({=p+d+g} − {=p+d}) = {y}"],
      { figure: (u, f) => dl(f, { ax: "x", ay: "TL", dik: [[3, 6, f.n(u.e)], [5.6, dly(5.6), f.n(u.X)], [9, dly(9), f.n(u.Z)]], yat: [[dly(5.6), 5.6, f.n(u.F)]], dolu: [[3, 6], [5.6, dly(5.6)], [9, dly(9)]] }) }),
    // 2: iki kökün oranından fonksiyon değeri
    K({ b: ar(2, 5), c: ar(2, 6), t: ar(2, 5), N: "pow(b * c, t)" }, "t", ["2 * t", "t + 1", "t - 1", "b * c"], ["b != c", "N <= 10000"],
      ["f(x) fonksiyonu 0 &lt; x &lt; 1 iken log<sub>1/{b}</sub> x, x ≥ 1 iken log<sub>{c}</sub> x kuralıyla veriliyor (şekil temsilîdir). k &gt; 0 olmak üzere f(x) = k denkleminin büyük kökü, küçük kökünün {N} katıdır. k kaçtır?", "The function f(x) is log<sub>1/{b}</sub> x for 0 &lt; x &lt; 1 and log<sub>{c}</sub> x for x ≥ 1 (figure not to scale). For some k &gt; 0, the larger solution of f(x) = k is {N} times the smaller one. What is k?", "Die Funktion f(x) ist log<sub>1/{b}</sub> x für 0 &lt; x &lt; 1 und log<sub>{c}</sub> x für x ≥ 1 (Abbildung nicht maßstabsgetreu). Für ein k &gt; 0 ist die größere Lösung von f(x) = k das {N}-Fache der kleineren. Wie groß ist k?"],
      [["Küçük kök (1'den küçük): log<sub>1/{b}</sub> x = k ⇒ x = (1/{b})<sup>k</sup>", "Smaller solution (below 1): log<sub>1/{b}</sub> x = k ⇒ x = (1/{b})<sup>k</sup>", "Kleinere Lösung (unter 1): log<sub>1/{b}</sub> x = k ⇒ x = (1/{b})<sup>k</sup>"],
        ["Büyük kök: x = {c}<sup>k</sup>", "Larger solution: x = {c}<sup>k</sup>", "Größere Lösung: x = {c}<sup>k</sup>"],
        "{c}<sup>k</sup> : (1/{b})<sup>k</sup> = {=b*c}<sup>k</sup> = {N} ⇒ k = {y}"],
      { figure: (u, f) => sema(f, [[(x) => -3.4 * Math.log(x / 3), 0.25, 3], [(x) => 5.2 * Math.log(x / 3), 3, 9.6]], { ax: "x", ay: "f", yat: [[5, 3 * Math.exp(5 / 5.2), "k"]], dik: [[3, 0, "1"]], dolu: [[3, 0], [3 * Math.exp(-5 / 3.4), 5], [3 * Math.exp(5 / 5.2), 5]] }) }),
    // 3: iki logaritmalı çarpımın işareti
    K({ b: v(2, 3, 4, 5), p: ar(2, 5), c: ar(2, 9), e: "pow(b, p)" }, "e - c - 2", ["e - c - 1", "e - c", "e - 1", "e - 2"], ["e - c >= 5", "e <= 64"],
      ["g(x) = log<sub>{b}</sub> x − {p} ve h(x) = log<sub>1/2</sub>(x − {c}) fonksiyonları veriliyor (grafikler temsilîdir). g(x) · h(x) &gt; 0 eşitsizliğini sağlayan kaç x tam sayısı vardır?", "Given g(x) = log<sub>{b}</sub> x − {p} and h(x) = log<sub>1/2</sub>(x − {c}) (graphs not to scale), how many integers x satisfy g(x) · h(x) &gt; 0?", "Gegeben sind g(x) = log<sub>{b}</sub> x − {p} und h(x) = log<sub>1/2</sub>(x − {c}) (Graphen nicht maßstabsgetreu). Wie viele ganze Zahlen x erfüllen g(x) · h(x) &gt; 0?"],
      [["Ortak tanım kümesi x &gt; {c}. g(x) &gt; 0 ⇔ x &gt; {e}", "The common domain is x &gt; {c}. g(x) &gt; 0 ⇔ x &gt; {e}", "Der gemeinsame Definitionsbereich ist x &gt; {c}. g(x) &gt; 0 ⇔ x &gt; {e}"],
        "h(x) &gt; 0 ⇔ {c} &lt; x &lt; {=c+1}",
        ["İkisi birden pozitif olamaz; ikisi birden negatif olan aralık {=c+1} &lt; x &lt; {e}", "Both cannot be positive; both are negative for {=c+1} &lt; x &lt; {e}", "Beide können nicht positiv sein; beide sind negativ für {=c+1} &lt; x &lt; {e}"],
        "x = {=c+2}, …, {=e-1}: {=e-1} − {=c+2} + 1 = {y}"],
      { figure: (u, f) => sema(f, [[(x) => 3.2 * Math.log(x / 7), 0.9, 9.6, "plot"], [(x) => -2.2 * Math.log((x - 1.8) / 1.6), 1.86, 9.6, "dash"]], { alt: -6, ax: "x", ay: "y", yaz: [[9.6, 2.2, "g"], [9.6, -4.4, "h"]] }) }),
    // 4: tam kısmı çift olan sayıları sayma
    K({ b: v(2, 3), j: ar(2, 3), r: ar(2, 13), N: "pow(b, 2 * j) + r", S: "(pow(b, 2 * j) - 1) / (b + 1)" }, "S + r + 1", ["r + 1", "S", "N - S - r - 1", "S + r + 1 + pow(b, 2 * j - 1) * (b - 1)"], ["N <= 1000"],
      ["Bir çekilişte biletler 1'den {N} sayısına kadar numaralanmıştır. Numarası x olan bilet, log<sub>{b}</sub> x sayısının tam kısmı çift ise (0 dâhil) hediye kazanıyor (şekil temsilîdir). Kaç bilet hediye kazanır?", "Raffle tickets are numbered from 1 to {N}. Ticket x wins a gift if the integer part of log<sub>{b}</sub> x is even (0 included) (figure not to scale). How many tickets win?", "Lose sind von 1 bis {N} nummeriert. Das Los x gewinnt ein Geschenk, wenn der ganzzahlige Anteil von log<sub>{b}</sub> x gerade ist (0 eingeschlossen) (Abbildung nicht maßstabsgetreu). Wie viele Lose gewinnen?"],
      [["Tam kısım n ise {b}<sup>n</sup> ≤ x &lt; {b}<sup>n+1</sup>", "Integer part n means {b}<sup>n</sup> ≤ x &lt; {b}<sup>n+1</sup>", "Ganzzahliger Anteil n heißt {b}<sup>n</sup> ≤ x &lt; {b}<sup>n+1</sup>"],
        ["Tam aralıklar: {if:j == 2|n = 0 ve n = 2 için {=b-1} + {=(b-1)*b*b} = {S}|n = 0, 2, 4 için {=b-1} + {=(b-1)*b*b} + {=(b-1)*pow(b,4)} = {S}} bilet", "Complete intervals: {if:j == 2|for n = 0 and n = 2, {=b-1} + {=(b-1)*b*b} = {S}|for n = 0, 2, 4, {=b-1} + {=(b-1)*b*b} + {=(b-1)*pow(b,4)} = {S}} tickets", "Vollständige Intervalle: {if:j == 2|für n = 0 und n = 2 sind es {=b-1} + {=(b-1)*b*b} = {S}|für n = 0, 2, 4 sind es {=b-1} + {=(b-1)*b*b} + {=(b-1)*pow(b,4)} = {S}} Lose"],
        ["Son aralık (n = {=2*j}): {=pow(b,2*j)} ile {N} arası {=r+1} bilet", "Last interval (n = {=2*j}): from {=pow(b,2*j)} to {N}, {=r+1} tickets", "Letztes Intervall (n = {=2*j}): von {=pow(b,2*j)} bis {N}, {=r+1} Lose"],
        "{S} + {=r+1} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 70), k = [28, 38, 54, 74, 84]; let x = 10; const ad = ["0", "1", "2", "3", "…"]; k.forEach((w, i) => { s.add(f.poly([[x, 18], [x + w, 18], [x + w, 46], [x, 46]], i % 2 === 0 && i < 4 ? "liq" : "ln"), f.text(x + w / 2, 32, ad[i], { size: 13 })); x += w; }); s.add(f.text(10, 60, "1", { size: 12 }), f.text(x, 60, f.n(u.N), { size: 12, a: "end" })); return s; } }),
    // 5: eşik altından başlayan gösterge
    K({ b: v(2, 3), u: ar(2, 4), g: ar(2, 5), s: ar(5, 20), k: ar(2, 9), j: "u + g", D: "k * g", M: "pow(b, u + g)" }, "pow(b, u)", ["pow(b, j)", "pow(b, g)", "pow(b, u + 1)", "b * u"], ["u != g", "M <= 729"],
      ["Bir duman algılayıcısının göstergesi, yoğunluk x ≤ x₀ iken {s}, x &gt; x₀ iken {s} + {k} · log<sub>{b}</sub>(x/x₀) değerindedir (şekil temsilîdir). Gösterge {s} iken yoğunluk {M} katına çıkınca gösterge {=s+D} oluyor. Eşiğin altındaki baştaki yoğunluk x₀/n olduğuna göre n kaçtır?", "A smoke detector shows {s} for a concentration x ≤ x₀ and {s} + {k} · log<sub>{b}</sub>(x/x₀) for x &gt; x₀ (figure not to scale). It shows {s}; after the concentration becomes {M} times as large it shows {=s+D}. The initial concentration, below the threshold, equals x₀/n. What is n?", "Ein Rauchmelder zeigt bei einer Konzentration x ≤ x₀ den Wert {s} und für x &gt; x₀ den Wert {s} + {k} · log<sub>{b}</sub>(x/x₀) (Abbildung nicht maßstabsgetreu). Er zeigt {s}; wird die Konzentration {M}-mal so groß, zeigt er {=s+D}. Die Anfangskonzentration unter der Schwelle ist x₀/n. Wie groß ist n?"],
      [["Sonraki yoğunluk x: {s} + {k} · log<sub>{b}</sub>(x/x₀) = {=s+D} ⇒ log<sub>{b}</sub>(x/x₀) = {g} ⇒ x = {=pow(b,g)} · x₀", "New concentration x: {s} + {k} · log<sub>{b}</sub>(x/x₀) = {=s+D} ⇒ log<sub>{b}</sub>(x/x₀) = {g} ⇒ x = {=pow(b,g)} · x₀", "Neue Konzentration x: {s} + {k} · log<sub>{b}</sub>(x/x₀) = {=s+D} ⇒ log<sub>{b}</sub>(x/x₀) = {g} ⇒ x = {=pow(b,g)} · x₀"],
        ["Baştaki yoğunluk x/{M} = {=pow(b,g)} · x₀ / {M}", "The initial concentration is x/{M} = {=pow(b,g)} · x₀ / {M}", "Die Anfangskonzentration ist x/{M} = {=pow(b,g)} · x₀ / {M}"],
        "= x₀ / {=pow(b,u)} ⇒ n = {y}"],
      { figure: (u, f) => sl(f, { ax: "x", ay: dil(f, "gösterge", "reading", "Anzeige"), dik: [[3, 2.5, "x₀"], [1.2, 2.5, "x₀/n"], [8.4, sly(8.4)]], yat: [[2.5, 3, f.n(u.s), true], [sly(8.4), 8.4, f.n(u.s + u.D)]], dolu: [[3, 2.5], [1.2, 2.5], [8.4, sly(8.4)]] }) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-log-parca", "mat-logaritma", 11, 2, [
    // 1: sadakat puanı: doğrusal ve logaritmik bölüm, eşik puanının iki katı
    { vars: { b: v(2, 3), p: ar(2, 3), m: ar(2, 6), j: ar(2, 3), e: "pow(b, p)", k: "m * pow(b, p) / j" }, where: [TAM("m * pow(b, p) / j"), "e * pow(b, j) <= 250"],
      text: ["Bir mağaza x (yüz TL) alışverişe P(x) sadakat puanı veriyor: x ≤ {e} iken P(x) = {m}x, x &gt; {e} iken P(x) = {=m*e} + {k} · log<sub>{b}</sub>(x/{e}) (şekil temsilîdir).", "A shop gives P(x) loyalty points for x hundred TL of shopping: P(x) = {m}x if x ≤ {e}, and P(x) = {=m*e} + {k} · log<sub>{b}</sub>(x/{e}) if x &gt; {e} (figure not to scale).", "Ein Geschäft vergibt für x hundert TL Einkauf P(x) Treuepunkte: P(x) = {m}x für x ≤ {e} und P(x) = {=m*e} + {k} · log<sub>{b}</sub>(x/{e}) für x &gt; {e} (Abbildung nicht maßstabsgetreu)."],
      figure: (u, f) => dl(f, { ax: "x", ay: "P", dik: [[3, 6, f.n(u.e)]], dolu: [[3, 6]] }),
      parts: [M(["", "", ""], "m * e / b", 0, ["P({=e/b}) kaçtır?", "What is P({=e/b})?", "Wie groß ist P({=e/b})?"], uc3("{=e/b} ≤ {e} ⇒ P = {m} · {=e/b} = {=m*e/b}")),
        M(["", "", ""], "m * e + 2 * k", 0, ["P({=e*b*b}) kaçtır?", "What is P({=e*b*b})?", "Wie groß ist P({=e*b*b})?"], uc3("{=e*b*b} / {e} = {b}<sup>2</sup> ⇒ P = {=m*e} + {k} · 2 = {=m*e+2*k}")),
        M(["", "", ""], "e * pow(b, j)", 0, ["Eşikteki puanın iki katını almak için x kaç olmalıdır?", "What must x be to receive twice the points given at the threshold?", "Wie groß muss x sein, um doppelt so viele Punkte wie an der Schwelle zu erhalten?"], uc3("{=m*e} + {k} · log<sub>{b}</sub>(x/{e}) = {=2*m*e} ⇒ log<sub>{b}</sub>(x/{e}) = {=m*e}/{k} = {j} ⇒ x = {e} · {b}<sup>{j}</sup> = {=e*pow(b,j)}"))] },
    // 2: aralıklardaki artışlar
    { vars: { b: v(2, 3, 5), k: ar(3, 12), p: ar(1, 2), d: ar(2, 3), r: ar(3, 4), q: "p + d", g: ar(2, 3) }, where: ["pow(b, r) <= 700", "pow(b, q) <= 700", "g != d"],
      text: ["Bir arının topladığı polen puanı, x dakikalık uçuşta f(x) = {k} · log<sub>{b}</sub> x (x ≥ 1) olarak modelleniyor (şekil temsilîdir).", "The pollen score of a bee after a flight of x minutes is modelled by f(x) = {k} · log<sub>{b}</sub> x (x ≥ 1) (figure not to scale).", "Die Pollenpunktzahl einer Biene nach x Minuten Flug wird durch f(x) = {k} · log<sub>{b}</sub> x (x ≥ 1) beschrieben (Abbildung nicht maßstabsgetreu)."],
      figure: (u, f) => sema(f, [[(x) => 3.6 * Math.log(x), 1, 9.6]], { ax: "x", ay: "f", dik: [[1, 0, "1"]], dolu: [[1, 0]] }),
      parts: [M(["", "", ""], "k * d", 0, ["x = {=pow(b,p)} ile x = {=pow(b,q)} arasında puan kaç artar?", "By how much does the score rise between x = {=pow(b,p)} and x = {=pow(b,q)}?", "Um wie viel steigt die Punktzahl von x = {=pow(b,p)} bis x = {=pow(b,q)}?"], uc3("{k} · {q} − {k} · {p} = {=k*d}")),
        M(["", "", ""], "k * r", 0, ["f(2) − f(1), f(3) − f(2), … biçimindeki birer dakikalık artışların x = {=pow(b,r)} dakikasına kadar olanlarının toplamı kaçtır?", "What is the sum of the one-minute gains f(2) − f(1), f(3) − f(2), … up to minute {=pow(b,r)}?", "Wie groß ist die Summe der Ein-Minuten-Zuwächse f(2) − f(1), f(3) − f(2), … bis Minute {=pow(b,r)}?"], uc3("f({=pow(b,r)}) − f(1) = {k} · {r} − 0 = {=k*r}")),
        M(["", "", ""], "pow(b, g)", 0, ["Puanın {=k*g} artması için uçuş süresi kaç katına çıkmalıdır?", "By what factor must the flight time grow for the score to rise by {=k*g}?", "Auf das Wievielfache muss die Flugzeit wachsen, damit die Punktzahl um {=k*g} steigt?"], uc3("{k} · log<sub>{b}</sub> c = {=k*g} ⇒ log<sub>{b}</sub> c = {g} ⇒ c = {=pow(b,g)}"))] },
    // 3: bir süre sabit kalıp logaritmik azalan hatırlama puanı
    { vars: { b: v(2, 3), t: v(2, 3, 5), p: ar(2, 3), q: ar(4, 5), d: ar(2, 4), k: ar(3, 9), H: v(70, 80, 90, 100) }, where: ["t * pow(b, q) <= 1300"],
      text: ["Bir kelime listesini hatırlama puanı, x saat sonra x ≤ {t} iken R(x) = {H}, x &gt; {t} iken R(x) = {H} − {k} · log<sub>{b}</sub>(x/{t}) oluyor (şekil temsilîdir).", "The recall score for a word list after x hours is R(x) = {H} for x ≤ {t} and R(x) = {H} − {k} · log<sub>{b}</sub>(x/{t}) for x &gt; {t} (figure not to scale).", "Die Erinnerungspunktzahl für eine Wortliste beträgt nach x Stunden R(x) = {H} für x ≤ {t} und R(x) = {H} − {k} · log<sub>{b}</sub>(x/{t}) für x &gt; {t} (Abbildung nicht maßstabsgetreu)."],
      figure: (u, f) => sema(f, [[() => 8, 0, 3], [(x) => 8 - 3.2 * Math.log(x / 3), 3, 9.6]], { ax: "x", ay: "R", dik: [[3, 8, f.n(u.t)]], yat: [[8, 3, f.n(u.H), true]], dolu: [[3, 8]] }),
      parts: [M(["", "", ""], "H - k * p", 0, ["R({=t*pow(b,p)}) kaçtır?", "What is R({=t*pow(b,p)})?", "Wie groß ist R({=t*pow(b,p)})?"], uc3("{=t*pow(b,p)} / {t} = {b}<sup>{p}</sup> ⇒ R = {H} − {k} · {p} = {=H-k*p}")),
        M(["saat", "hours", "Stunden"], "t * pow(b, q)", 0, ["Puan kaçıncı saatte {=H-k*q} olur?", "After how many hours is the score {=H-k*q}?", "Nach wie vielen Stunden beträgt die Punktzahl {=H-k*q}?"], uc3("{H} − {k} · log<sub>{b}</sub>(x/{t}) = {=H-k*q} ⇒ log<sub>{b}</sub>(x/{t}) = {q} ⇒ x = {t} · {b}<sup>{q}</sup> = {=t*pow(b,q)}")),
        M(["", "", ""], "k * d", 0, ["x &gt; {t} iken süre {=pow(b,d)} katına çıkınca puan kaç azalır?", "For x &gt; {t}, by how much does the score drop when the time becomes {=pow(b,d)} times as long?", "Um wie viel sinkt die Punktzahl für x &gt; {t}, wenn die Zeit {=pow(b,d)}-mal so lang wird?"], uc3("R(x) − R({=pow(b,d)}x) = {k} · log<sub>{b}</sub> {=pow(b,d)} = {k} · {d} = {=k*d}"))] },
    // 4: iki logaritma çarpımı: tanım, kökler, pozitif aralık
    { vars: { b: v(2, 3, 5), c: ar(1, 8), w: ar(4, 12), d: "c + w" }, where: [],
      text: ["h(x) = log<sub>{b}</sub>(x − {c}) · log<sub>{b}</sub>({d} − x) fonksiyonu veriliyor (grafik temsilîdir).", "The function h(x) = log<sub>{b}</sub>(x − {c}) · log<sub>{b}</sub>({d} − x) is given (graph not to scale).", "Gegeben ist die Funktion h(x) = log<sub>{b}</sub>(x − {c}) · log<sub>{b}</sub>({d} − x) (Graph nicht maßstabsgetreu)."],
      figure: (u, f) => sema(f, [[(x) => 2 * Math.log(x - 1) * Math.log(9 - x), 1.05, 8.95]], { alt: -10, ax: "x", ay: "h" }),
      parts: [M(["", "", ""], "w - 1", 0, ["h'nin tanım kümesinde kaç tam sayı vardır?", "How many integers are in the domain of h?", "Wie viele ganze Zahlen liegen im Definitionsbereich von h?"], uc3("{c} &lt; x &lt; {d}: x = {=c+1}, …, {=d-1}; {=d-1} − {=c+1} + 1 = {=w-1}")),
        M(["", "", ""], "(c + 1) * (d - 1)", 0, ["h(x) = 0 denkleminin köklerinin çarpımı kaçtır?", "What is the product of the solutions of h(x) = 0?", "Wie groß ist das Produkt der Lösungen von h(x) = 0?"], uc3("x − {c} = 1 ⇒ x = {=c+1}; {d} − x = 1 ⇒ x = {=d-1}; {=c+1} · {=d-1} = {=(c+1)*(d-1)}")),
        M(["", "", ""], "w - 2", 0, ["h(x) &gt; 0 eşitsizliğinin çözüm aralığının uzunluğu kaçtır?", "How long is the solution interval of h(x) &gt; 0?", "Wie lang ist das Lösungsintervall von h(x) &gt; 0?"], uc3("{=c+1} &lt; x &lt; {=d-1}: {=d-1} − {=c+1} = {=w-2}"))] },
    // 5: tam kısımla seviye
    { vars: { b: v(2, 3, 5), n: ar(3, 5), r: ar(1, 7), N: "pow(b, n) + r" }, where: ["pow(b, n + 2) <= 1000", "pow(b, n) * (b - 1) > r"],
      text: ["Bir yürüyüş uygulamasında P (pozitif tam sayı) adım puanı olan kullanıcının rozet numarası, log<sub>{b}</sub> P sayısının tam kısmıdır (şekil temsilîdir).", "In a walking app the badge number of a user with P step points (a positive integer) is the integer part of log<sub>{b}</sub> P (figure not to scale).", "In einer Geh-App ist die Abzeichennummer bei P Schrittpunkten (positive ganze Zahl) der ganzzahlige Anteil von log<sub>{b}</sub> P (Abbildung nicht maßstabsgetreu)."],
      figure: (u, f) => sema(f, [[() => 2, 0.8, 1.8], [() => 4, 1.8, 3.8], [() => 6.5, 3.8, 8.8]], { ax: "P", ay: dil(f, "rozet", "badge", "Abzeichen"), dolu: [[0.8, 2], [1.8, 4], [3.8, 6.5]], bos: [[1.8, 2], [3.8, 4], [8.8, 6.5]] }),
      parts: [M(["", "", ""], "n", 0, ["{N} puanı olan kullanıcının rozet numarası kaçtır?", "What is the badge number for {N} points?", "Welche Abzeichennummer gehört zu {N} Punkten?"], uc3("{b}<sup>{n}</sup> = {=pow(b,n)} ≤ {N} &lt; {=pow(b,n+1)} = {b}<sup>{=n+1}</sup> ⇒ {n}")),
        M(["", "", ""], "pow(b, n + 2)", 0, ["Rozet numarası {=n+2} olan en küçük puan kaçtır?", "What is the smallest number of points with badge number {=n+2}?", "Was ist die kleinste Punktzahl mit der Abzeichennummer {=n+2}?"], uc3("P ≥ {b}<sup>{=n+2}</sup> = {=pow(b,n+2)}")),
        M(["", "", ""], "pow(b, n) * (b * b - 1)", 0, ["Rozet numarası {n} ya da {=n+1} olan kaç farklı puan vardır?", "How many different point totals give badge number {n} or {=n+1}?", "Wie viele verschiedene Punktzahlen ergeben die Abzeichennummer {n} oder {=n+1}?"], uc3("{=pow(b,n)} ≤ P &lt; {=pow(b,n+2)} ⇒ {=pow(b,n+2)} − {=pow(b,n)} = {=pow(b,n)*(b*b-1)}"))] },
  ]);
})();
