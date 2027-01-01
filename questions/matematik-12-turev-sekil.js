// MATEMATİK · 12. sınıf (Maarif MAT.12 Limit ve türev): değer tablosundan limit ve konum-zaman grafiğinde anlık hız
// (şekilli) (#254). Kalıplar AYT'de ve Maarif 12. sınıfta (_mufredat-matematik.js: 12) çıkar. Her kalıp kendi ailesidir;
// 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-12-turev-sekil.js fonksiyonu noktaya çok yakın x değerlerinde hesaplayıp sınırı
// yuvarlayarak ve konum fonksiyonunun türevini sayısal (merkezi fark) ile bularak yeniden hesaplar.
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
  const r4 = (v) => Math.round(v * 10000) / 10000;
  // değer tablosu: a çevresinde x'ler, fsol/fsag fonksiyonları; o.fa: x = a'daki değer
  const tablo = (f, a, fsol, fsag, o = {}) => {
    const xs = [a - 0.1, a - 0.01, a - 0.001, a, a + 0.001, a + 0.01, a + 0.1];
    const s = f.svg(340, (o.g ? 130 : 100) + (o.not ? 24 : 0));
    const satir = (ad, fn) => [ad, ...xs.map((x, i) => (i === 3 ? (o.fa != null && fn !== null ? f.n(o.fa) : "") : f.n(r4(fn ? fn(x) : x))))];
    const rows = [satir("x", null).map((c, i) => (i === 4 ? f.n(a) : c)), satir("f(x)", (x) => (x < a ? fsol(x) : fsag(x)))];
    if (o.g) rows.push(["g(x)", "", "", "", "?", "", "", ""]);
    rows[0][4] = f.n(a);
    s.add(f.table(6, 16, [40, 40, 40, 46, 30, 46, 40, 40], 26, rows));
    s.add(f.text(110, 94 + (o.g ? 26 : 0), "→", { size: 14 }), f.text(250, 94 + (o.g ? 26 : 0), "←", { size: 14 }));
    if (o.not) s.add(f.text(170, 118 + (o.g ? 26 : 0), o.not, { size: 12, cls: "b" }));
    return s;
  };
  // konum-zaman grafiği: s(t) = c t² + b t (b ≥ 0 ya da negatif tepe), teğet/kiriş
  const konum = (f, sFn, tMax, o = {}) => {
    const n = 40, N = {}, ken = [];
    let smax = 0; for (let i = 0; i <= n; i++) smax = Math.max(smax, sFn((tMax * i) / n));
    const sx = 5 / tMax, sy = 3.6 / smax;
    for (let i = 0; i <= n; i++) { const t = (tMax * i) / n; N["_c" + i] = [t * sx, sFn(t) * sy]; if (i) ken.push(["_c" + (i - 1), "_c" + i]); }
    const yazi = [{ p: [4.4, -0.55], et: "t (s)" }, { p: [-0.75, 3.9], et: "s (m)" }];
    if (o.teget) { const [t0, m] = o.teget, s0 = sFn(t0), P = (t) => [t * sx, (s0 + m * (t - t0)) * sy]; N._T1 = P(Math.max(0, t0 - tMax * 0.35)); N._T2 = P(Math.min(tMax, t0 + tMax * 0.35)); ken.push({ s: ["_T1", "_T2"], kesik: true }); N.P = [t0 * sx, s0 * sy]; }
    if (o.kiris) { const [t1, t2] = o.kiris, bn = o.teget ? "_B" : "B"; N.A = [t1 * sx, sFn(t1) * sy]; N[bn] = [t2 * sx, sFn(t2) * sy]; ken.push({ s: ["A", bn], kesik: true }); }
    if (o.tepe != null) { N.T = [o.tepe * sx, sFn(o.tepe) * sy]; N._tx = [o.tepe * sx, 0]; ken.push({ s: ["T", "_tx"], kesik: true }); yazi.push({ p: [o.tepe * sx, -0.35], et: "?" }); }
    (o.yazi || []).forEach((y) => yazi.push({ p: [y[0] * sx, y[1] * sy], et: y[2] }));
    return f.geoSahne({ noktalar: N, kenarlar: ken, isaret: Object.keys(N).filter((k) => !k.startsWith("_")), yazi, eksen: { xmin: -0.2, xmax: 5.4, ymin: -0.2, ymax: 4.2 }, w: 300, h: 230 });
  };

  const SEKIL = {
    "mat-12-limit-tablo": [
      (v, f) => tablo(f, v.a, (x) => v.L + (x - v.a) * v.m, (x) => v.L + (x - v.a) * v.m),
      (v, f) => tablo(f, v.a, (x) => v.L1 + (x - v.a), (x) => v.L2 + (x - v.a), { not: f.et("sol + sağ = ?", "left + right = ?", "links + rechts = ?") }),
      (v, f) => tablo(f, v.a, (x) => v.L + (x - v.a) * 2, (x) => v.L + (x - v.a) * 2, { fa: v.c }),
      (v, f) => tablo(f, v.a, (x) => x + v.a, (x) => x + v.a, { not: "f(x) = (x² − " + v.a * v.a + ") / (x − " + v.a + ")" }),
      (v, f) => tablo(f, v.a, (x) => v.L - (x - v.a), (x) => v.L - (x - v.a), { g: true }),
    ],
    "mat-12-konum-turev": [
      (v, f) => konum(f, (t) => v.c * t * t, 2 * v.t0, { teget: [v.t0, 2 * v.c * v.t0] }),
      (v, f) => konum(f, (t) => v.c * t * t, 2 * v.t0, { kiris: [0, v.t0] }),
      (v, f) => konum(f, (t) => v.c * t * t, 2 * v.t0, { teget: [v.t0, 2 * v.c * v.t0], yazi: [[0.4 * v.t0, 1.5 * v.c * v.t0 * v.t0, "s = " + (v.c === 1 ? "" : v.c) + "t²"]] }),
      (v, f) => konum(f, (t) => -t * t + v.b * t, v.b, { tepe: v.b / 2 }),
      (v, f) => konum(f, (t) => v.c * t * t, 2 * v.t0, { teget: [v.t0, 2 * v.c * v.t0], kiris: [0, v.t0] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Değer tablosundan limit ----------
  add({
    id: "mat-12-limit-tablo", topic: "mat-analiz", level: 1,
    ...K({ a: { min: 1, max: 5 }, L: { min: 2, max: 9 }, m: { min: 1, max: 3 }, x: "L", d1: "L + 1", d2: "a", d3: "L - 1", d4: "L + a" }, ["L != a", "L - 1 != a", "L + 1 != a"],
      T("Tabloda bir f fonksiyonunun x = {a} çevresindeki bazı değerleri verilmiştir (f, x = {a} noktasında tanımlı değildir). Tabloya göre x → {a} iken f(x) hangi sayıya yaklaşır?",
        "The table gives some values of a function f near x = {a} (f is not defined at x = {a}). According to the table, which number does f(x) approach as x approaches {a}?",
        "Die Tabelle zeigt einige Werte einer Funktion f in der Nähe von x = {a} (f ist bei x = {a} nicht definiert). Welcher Zahl nähert sich f(x) laut Tabelle, wenn x gegen {a} geht?"),
      S(["Soldan gelirken değerler {=L-0.1*m}, {=L-0.01*m}, {=L-0.001*m}, ... biçiminde; yaklaştıkları sayı {L}.", "Sağdan gelirken de yaklaşılan sayı {L}.", "Sağdan ve soldan limitler eşit: limit = {x}."],
        ["From the left the values {=L-0.1*m}, {=L-0.01*m}, {=L-0.001*m}, ... approach {L}.", "From the right they also approach {L}.", "Left and right limits agree: limit = {x}."],
        ["Von links nähern sich die Werte {=L-0.1*m}, {=L-0.01*m}, {=L-0.001*m}, ... der Zahl {L}.", "Von rechts ebenfalls {L}.", "Links- und rechtsseitiger Grenzwert stimmen überein: Grenzwert = {x}."])),
    // Kurgular: iki yönlü limit, farklı tek yönlü limitler, limit ile fonksiyon değeri, rasyonel ifade, limit kuralı
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, L1: { min: 1, max: 6 }, L2: { min: 3, max: 9 }, x: "L1 + L2", d1: "L2 - L1", d2: "L1", d3: "L2", d4: "2 * L2" }, ["L1 != L2", "L2 > L1", "2 * L2 != L1 + L2"],
        T("Tabloda bir f fonksiyonunun x = {a} çevresindeki değerleri verilmiştir. Tabloya göre soldan limit ile sağdan limitin toplamı kaçtır?",
          "The table gives values of a function f near x = {a}. According to the table, what is the sum of the left-hand and right-hand limits at {a}?",
          "Die Tabelle zeigt Werte einer Funktion f in der Nähe von x = {a}. Wie groß ist laut Tabelle die Summe aus links- und rechtsseitigem Grenzwert bei {a}?"),
        S(["Soldan gelirken yaklaşılan sayı {L1}, sağdan gelirken {L2}.", "Tek yönlü limitler farklı olduğundan x = {a} noktasında limit yoktur; toplam {L1} + {L2} = {x}."],
          ["From the left the values approach {L1}, from the right {L2}.", "The one-sided limits differ, so the limit at x = {a} does not exist; the sum is {L1} + {L2} = {x}."],
          ["Von links nähern sich die Werte {L1}, von rechts {L2}.", "Die einseitigen Grenzwerte sind verschieden, der Grenzwert bei x = {a} existiert nicht; Summe {L1} + {L2} = {x}."])),
      K({ a: { min: 1, max: 5 }, L: { min: 5, max: 12 }, c: { min: 1, max: 4 }, x: "L - c", d1: "L + c", d2: "c", d3: "L", d4: "L - c + 2" }, ["L - c != c"],
        T("Tabloda bir f fonksiyonunun x = {a} çevresindeki değerleri ve f({a}) = {c} değeri verilmiştir. x → {a} iken f(x)'in limitinden f({a}) çıkarılırsa sonuç kaç olur?",
          "The table gives values of a function f near x = {a} and the value f({a}) = {c}. If f({a}) is subtracted from the limit of f(x) as x → {a}, what is the result?",
          "Die Tabelle zeigt Werte einer Funktion f in der Nähe von x = {a} sowie f({a}) = {c}. Was ergibt sich, wenn man f({a}) vom Grenzwert von f(x) für x → {a} abzieht?"),
        S(["İki yönden de yaklaşılan sayı {L}: limit {L}.", "Limit, f({a}) değerine bağlı değildir.", "{L} − {c} = {x}."],
          ["From both sides the values approach {L}: the limit is {L}.", "The limit does not depend on the value f({a}).", "{L} − {c} = {x}."],
          ["Von beiden Seiten nähern sich die Werte {L}: der Grenzwert ist {L}.", "Der Grenzwert hängt nicht von f({a}) ab.", "{L} − {c} = {x}."])),
      K({ a: { min: 2, max: 9 }, x: "2 * a", d1: "a", d2: "a * a", d3: "2 * a + 1", d4: "0.5 * a" }, [],
        T("Tabloda f(x) = (x² − {=a*a}) / (x − {a}) fonksiyonunun x = {a} çevresindeki değerleri verilmiştir. Tabloya göre x → {a} iken f(x)'in limiti kaçtır?",
          "The table gives values of f(x) = (x² − {=a*a}) / (x − {a}) near x = {a}. According to the table, what is the limit of f(x) as x → {a}?",
          "Die Tabelle zeigt Werte von f(x) = (x² − {=a*a}) / (x − {a}) in der Nähe von x = {a}. Wie groß ist laut Tabelle der Grenzwert von f(x) für x → {a}?"),
        S(["x ≠ {a} için f(x) = (x − {a})(x + {a}) / (x − {a}) = x + {a}.", "Tablodaki değerlerin yaklaştığı sayı {=2*a}; limit {x}."],
          ["For x ≠ {a}, f(x) = (x − {a})(x + {a}) / (x − {a}) = x + {a}.", "The values in the table approach {=2*a}; the limit is {x}."],
          ["Für x ≠ {a} ist f(x) = (x − {a})(x + {a}) / (x − {a}) = x + {a}.", "Die Werte der Tabelle nähern sich {=2*a}; der Grenzwert ist {x}."])),
      K({ a: { min: 1, max: 5 }, L: { min: 2, max: 9 }, k: { min: 2, max: 5 }, mm: { min: 1, max: 9 }, x: "k * L + mm", d1: "k * (L + mm)", d2: "L + mm", d3: "k * L", d4: "k + L + mm" }, [],
        T("Tabloda f fonksiyonunun x = {a} çevresindeki değerleri verilmiştir. g(x) = {k} · f(x) + {mm} olduğuna göre x → {a} iken g(x)'in limiti kaçtır?",
          "The table gives values of f near x = {a}. If g(x) = {k} · f(x) + {mm}, what is the limit of g(x) as x → {a}?",
          "Die Tabelle zeigt Werte von f in der Nähe von x = {a}. Mit g(x) = {k} · f(x) + {mm}: Wie groß ist der Grenzwert von g(x) für x → {a}?"),
        S(["Tablodan lim f(x) = {L}.", "Limit kuralları: lim g(x) = {k} · {L} + {mm} = {x}."],
          ["From the table lim f(x) = {L}.", "Limit rules: lim g(x) = {k} · {L} + {mm} = {x}."],
          ["Aus der Tabelle lim f(x) = {L}.", "Grenzwertregeln: lim g(x) = {k} · {L} + {mm} = {x}."])),
    ],
  });

  // ---------- 2) Konum-zaman grafiğinde anlık hız ----------
  add({
    id: "mat-12-konum-turev", topic: "mat-analiz", level: 2,
    ...K({ c: { min: 1, max: 4 }, t0: { min: 2, max: 6 }, x: "2 * c * t0", d1: "c * t0", d2: "c * t0 * t0", d3: "2 * c * t0 + c", d4: "c * t0 * t0 / 2" }, ["d4 == round(d4)"],
      T("Bir cismin konumu s(t) = {if:c == 1||{c}}t² (m) ile veriliyor; grafikte t = {t0} s anındaki teğet doğrusu kesikli çizilmiştir. Cismin t = {t0} s'deki anlık hızı (teğetin eğimi) kaç m/s'dir?",
        "An object's position is s(t) = {if:c == 1||{c}}t² (m); the graph shows the tangent line at t = {t0} s dashed. What is its instantaneous velocity (the slope of the tangent) at t = {t0} s, in m/s?",
        "Die Lage eines Körpers ist s(t) = {if:c == 1||{c}}t² (m); der Graph zeigt die Tangente bei t = {t0} s gestrichelt. Wie groß ist die Momentangeschwindigkeit (Steigung der Tangente) bei t = {t0} s in m/s?"),
      S(["Anlık hız konumun türevidir: v(t) = s'(t) = {=2*c}t.", "v({t0}) = {=2*c} · {t0} = {x} m/s."],
        ["Instantaneous velocity is the derivative of position: v(t) = s'(t) = {=2*c}t.", "v({t0}) = {=2*c} · {t0} = {x} m/s."],
        ["Die Momentangeschwindigkeit ist die Ableitung der Lage: v(t) = s'(t) = {=2*c}t.", "v({t0}) = {=2*c} · {t0} = {x} m/s."]), { unit: "m/s" }),
    // Kurgular: teğetin eğimi, ortalama hız (kiriş), türev kuralıyla hız, hızın sıfır olduğu an, anlık ile ortalama hız farkı
    scenarios: [
      {},
      K({ c: { min: 1, max: 4 }, t0: { min: 2, max: 6 }, x: "c * t0", d1: "2 * c * t0", d2: "c * t0 * t0", d3: "c * t0 + c", d4: "c" }, [],
        T("Konumu s(t) = {if:c == 1||{c}}t² (m) olan cismin grafiğinde t = 0 ile t = {t0} s arasındaki kiriş kesikli çizilmiştir. Bu aralıktaki ortalama hız kaç m/s'dir?",
          "On the graph of s(t) = {if:c == 1||{c}}t² (m), the chord between t = 0 and t = {t0} s is dashed. What is the average velocity over this interval, in m/s?",
          "Im Graphen von s(t) = {if:c == 1||{c}}t² (m) ist die Sehne zwischen t = 0 und t = {t0} s gestrichelt. Wie groß ist die Durchschnittsgeschwindigkeit in diesem Intervall in m/s?"),
        S(["Ortalama hız = Δs / Δt = (s({t0}) − s(0)) / {t0}.", "= ({=c*t0*t0} − 0) / {t0} = {x} m/s (kirişin eğimi)."],
          ["Average velocity = Δs / Δt = (s({t0}) − s(0)) / {t0}.", "= ({=c*t0*t0} − 0) / {t0} = {x} m/s (the slope of the chord)."],
          ["Durchschnittsgeschwindigkeit = Δs / Δt = (s({t0}) − s(0)) / {t0}.", "= ({=c*t0*t0} − 0) / {t0} = {x} m/s (Steigung der Sehne)."]), { unit: "m/s" }),
      K({ c: { min: 1, max: 4 }, t0: { min: 2, max: 6 }, x: "2 * c * t0", d1: "c * t0 * t0", d2: "2 * c", d3: "c * t0", d4: "2 * c * t0 * t0" }, [],
        T("Grafiği şekilde verilen s(t) = {if:c == 1||{c}}t² konum fonksiyonu için s'({t0}) kaçtır?",
          "For the position function s(t) = {if:c == 1||{c}}t² shown in the figure, what is s'({t0})?",
          "Für die abgebildete Lagefunktion s(t) = {if:c == 1||{c}}t²: Wie groß ist s'({t0})?"),
        S(["Kuvvet kuralı: (tⁿ)' = n tⁿ⁻¹ ⇒ s'(t) = {=2*c}t.", "s'({t0}) = {x}."],
          ["Power rule: (tⁿ)' = n tⁿ⁻¹ ⇒ s'(t) = {=2*c}t.", "s'({t0}) = {x}."],
          ["Potenzregel: (tⁿ)' = n tⁿ⁻¹ ⇒ s'(t) = {=2*c}t.", "s'({t0}) = {x}."])),
      K({ h: { min: 2, max: 8 }, b: "2 * h", x: "h", d1: "b", d2: "h * h", d3: "h + 1", d4: "h / 2" }, [],
        T("Yukarı atılan bir topun yüksekliği h(t) = −t² + {b}t (m) ile veriliyor. Şekildeki grafiğe göre topun anlık hızının sıfır olduğu an t kaç saniyedir?",
          "The height of a ball thrown upward is h(t) = −t² + {b}t (m). According to the graph, at what time t (in seconds) is its instantaneous velocity zero?",
          "Die Höhe eines nach oben geworfenen Balls ist h(t) = −t² + {b}t (m). Zu welchem Zeitpunkt t (in Sekunden) ist laut Graph seine Momentangeschwindigkeit null?"),
        S(["Hız h'(t) = −2t + {b}.", "Tepe noktasında teğet yataydır: −2t + {b} = 0 ⇒ t = {x} s."],
          ["Velocity h'(t) = −2t + {b}.", "At the top the tangent is horizontal: −2t + {b} = 0 ⇒ t = {x} s."],
          ["Geschwindigkeit h'(t) = −2t + {b}.", "Am höchsten Punkt ist die Tangente waagerecht: −2t + {b} = 0 ⇒ t = {x} s."]), { unit: "s" }),
      K({ c: { min: 1, max: 4 }, t0: { min: 2, max: 6 }, x: "c * t0", d1: "2 * c * t0", d2: "c * t0 * t0", d3: "3 * c * t0", d4: "c" }, [],
        T("Konumu s(t) = {if:c == 1||{c}}t² (m) olan cismin grafiğinde t = {t0} s'deki teğet ve t = 0 ile t = {t0} arasındaki kiriş kesikli çizilmiştir. Anlık hız, ortalama hızdan kaç m/s fazladır?",
          "On the graph of s(t) = {if:c == 1||{c}}t² (m), the tangent at t = {t0} s and the chord from t = 0 to t = {t0} are dashed. By how many m/s does the instantaneous velocity exceed the average velocity?",
          "Im Graphen von s(t) = {if:c == 1||{c}}t² (m) sind die Tangente bei t = {t0} s und die Sehne von t = 0 bis t = {t0} gestrichelt. Um wie viele m/s ist die Momentan- größer als die Durchschnittsgeschwindigkeit?"),
        S(["Anlık hız s'({t0}) = {=2*c*t0} m/s.", "Ortalama hız {=c*t0*t0} / {t0} = {=c*t0} m/s.", "Fark {=2*c*t0} − {=c*t0} = {x} m/s."],
          ["Instantaneous velocity s'({t0}) = {=2*c*t0} m/s.", "Average velocity {=c*t0*t0} / {t0} = {=c*t0} m/s.", "Difference {=2*c*t0} − {=c*t0} = {x} m/s."],
          ["Momentangeschwindigkeit s'({t0}) = {=2*c*t0} m/s.", "Durchschnittsgeschwindigkeit {=c*t0*t0} / {t0} = {=c*t0} m/s.", "Differenz {=2*c*t0} − {=c*t0} = {x} m/s."]), { unit: "m/s" }),
    ],
  });
})();
