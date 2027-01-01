// MATEMATİK · 12. sınıf (Maarif MAT.12 Değişimin Matematiği: türev ve kuralları, türevin uygulamaları: artan/azalan,
// ekstremum, en iyileme): açık uçlu türev modelleri. Duvara dayalı bahçe, konumu verilen bisikletlinin hızı, ortalama
// birim maliyet, parabol altındaki dikdörtgen ve şişirilen balonun hacmi (#305). Metinler ve şekiller bu proje için
// özgündür. Cevapları tools/solvers-matematik-12-turev-model.js fonksiyonu sık aralıklarla tarayarak ve sayısal türevle
// bağımsız bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekiller ----------
  // fonksiyon grafiği: fn eğrisi, işaretli noktalar [x, y, yazı]
  const egri = (f, fn, xmin, xmax, ymin, ymax, { noktalar = [], xad = "x", yad = "y", xet = [] } = {}) => {
    const W = 300, H = 220, s = f.svg(W, H), L = 38, R = W - 16, T = 16, B = H - 28;
    const X = (x) => L + ((x - xmin) / (xmax - xmin)) * (R - L), Y = (y) => B - ((y - ymin) / (ymax - ymin)) * (B - T);
    s.add(f.arrow(L, Y(0), R + 8, Y(0), "ln", 7), f.arrow(X(0), B + 6, X(0), T - 8, "ln", 7), et(f, R + 4, Y(0) - 8, xad, { size: 12, cls: "mut", a: "end" }), et(f, X(0) + 6, T, yad, { size: 12, cls: "mut", a: "start" }));
    const p = []; for (let i = 0; i <= 120; i++) { const x = xmin + ((xmax - xmin) * i) / 120, y = fn(x); if (y >= ymin - 0.05 * (ymax - ymin) && y <= ymax) p.push([X(x), Y(y)]); }
    s.add(f.polyline(p, "plot"));
    xet.forEach((x) => s.add(f.line(X(x), Y(0) - 3, X(x), Y(0) + 3, "ln"), et(f, X(x), Y(0) + 16, f.n(x), { size: 11 })));
    noktalar.forEach(([x, y, e]) => s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.dot(X(x), Y(y), 3.6), et(f, X(x) + 6, Y(y) - 8, e, { size: 11, cls: "b", a: "start", halo: true })));
    return s;
  };
  // duvara dayalı bahçe
  const bahce = (f, L) => {
    const W = 300, H = 190, s = f.svg(W, H), x0 = 60, x1 = 240, y0 = 40, y1 = 140;
    s.add(f.rect(20, y0 - 14, 260, 14, "obj"), et(f, 150, y0 - 20, dil(f, "duvar", "wall", "Mauer"), { size: 11, cls: "mut" }));
    s.add(f.rect(x0, y0, x1 - x0, y1 - y0, "liq"), f.polyline([[x0, y0], [x0, y1], [x1, y1], [x1, y0]], "ln"));
    s.add(et(f, x0 - 8, (y0 + y1) / 2 + 4, "x", { size: 13, cls: "b", a: "end" }), et(f, x1 + 8, (y0 + y1) / 2 + 4, "x", { size: 13, cls: "b", a: "start" }), et(f, (x0 + x1) / 2, y1 + 18, L + " − 2x", { size: 13, cls: "b" }));
    s.add(et(f, 150, H - 8, dil(f, "çit: " + L + " m (üç kenar)", "fence: " + L + " m (three sides)", "Zaun: " + L + " m (drei Seiten)"), { size: 11, cls: "mut" }));
    return s;
  };
  // parabol altındaki dikdörtgen
  const parabolDik = (f, k, a) => {
    const r = Math.sqrt(k) * 1.1, s = egri(f, (x) => k - x * x, -r, r, -0.15 * k, k * 1.15, { xet: [] });
    const W = 300, H = 220, L = 38, R = W - 16, T = 16, B = H - 28, X = (x) => L + ((x + r) / (2 * r)) * (R - L), Y = (y) => B - ((y + 0.15 * k) / (1.3 * k)) * (B - T);
    s.add(f.rect(X(-a), Y(k - a * a), X(a) - X(-a), Y(0) - Y(k - a * a), "liq"), f.polyline([[X(-a), Y(0)], [X(-a), Y(k - a * a)], [X(a), Y(k - a * a)], [X(a), Y(0)]], "ln"));
    s.add(f.dot(X(a), Y(k - a * a), 3.6), et(f, X(a) + 6, Y(k - a * a) - 6, "P(x, y)", { size: 11, cls: "b", a: "start", halo: true }), et(f, X(0), Y(0) + 16, "O", { size: 11 }));
    return s;
  };
  // büyüyen balon: üç anın çemberleri
  const balon = (f) => {
    const W = 300, H = 170, s = f.svg(W, H);
    [1, 3, 5].forEach((r, i) => { const cx = 46 + i * 96; s.add(f.circle(cx, 86, 10 + r * 7, "liq"), f.circle(cx, 86, 10 + r * 7, "ln"), f.dot(cx, 86, 2.5), f.line(cx, 86, cx + 10 + r * 7, 86, "thin"), f.line(cx, 86 + 10 + r * 7, cx, 162, "thin"), et(f, cx, 20, "t = " + [0, 1, 2][i] + " s", { size: 11, cls: "b" })); });
    return s;
  };

  // ---------- açık uçlu ----------
  yazili("yazili-mat-12-turev-model", "mat-analiz", 12, 2, [
    // 1: duvara dayalı bahçe
    { vars: { k: ar(5, 15), L: "4 * k", a: ar(2, 4) }, where: ["a < k"],
      text: ["Bir bahçenin bir kenarı duvardır; öbür üç kenarına toplam {L} m çit çekilecektir. Duvara dik kenarların her biri x m'dir (şekil). Bahçenin alanı A(x) = x({L} − 2x) olur.", "One side of a garden is a wall; the other three sides get {L} m of fence in total. Each side at right angles to the wall is x m (figure). The garden's area is A(x) = x({L} − 2x).", "Eine Gartenseite ist eine Mauer; die anderen drei Seiten bekommen zusammen {L} m Zaun. Jede zur Mauer senkrechte Seite ist x m lang (Abbildung). Die Fläche ist A(x) = x({L} − 2x)."],
      figure: (u, f) => bahce(f, u.L),
      parts: [M(["m²", "m²", "m²"], "a * (L - 2 * a)", 0, ["x = {a} için bahçenin alanı kaç m²'dir?", "What is the area for x = {a}, in m²?", "Wie groß ist die Fläche für x = {a}, in m²?"], ["A({a}) = {a} · ({L} − {=2*a}) = {=a*(L-2*a)} m²", "A({a}) = {a} · ({L} − {=2*a}) = {=a*(L-2*a)} m²", "A({a}) = {a} · ({L} − {=2*a}) = {=a*(L-2*a)} m²"]),
        M(["m", "m", "m"], "k", 0, ["Alanın en büyük olması için x kaç m olmalıdır?", "What must x be, in m, for the largest area?", "Wie groß muss x sein (in m), damit die Fläche am größten ist?"], ["A′(x) = {L} − 4x = 0 ⇒ x = {k} m; A′ burada + değerden − değere geçer.", "A′(x) = {L} − 4x = 0 ⇒ x = {k} m; A′ changes from + to − there.", "A′(x) = {L} − 4x = 0 ⇒ x = {k} m; A′ wechselt dort von + zu −."]),
        M(["m²", "m²", "m²"], "2 * k * k", 0, ["Bahçenin alabileceği en büyük alan kaç m²'dir?", "What is the largest possible area, in m²?", "Wie groß ist die größtmögliche Fläche, in m²?"], ["A({k}) = {k} · ({L} − {=2*k}) = {=2*k*k} m²", "A({k}) = {k} · ({L} − {=2*k}) = {=2*k*k} m²", "A({k}) = {k} · ({L} − {=2*k}) = {=2*k*k} m²"])] },
    // 2: konumdan hız
    { vars: { p: ar(2, 4) }, where: [],
      text: ["Düz bir yolda ilerleyen bir bisikletlinin başlangıçtan uzaklığı t saniye sonra s(t) = −t³ + {=3*p}t² metredir (0 ≤ t ≤ {=2*p}; şekil). Hız, konumun türevidir: v(t) = s′(t).", "A cyclist on a straight road is s(t) = −t³ + {=3*p}t² metres from the start after t seconds (0 ≤ t ≤ {=2*p}; figure). The velocity is the derivative of the position: v(t) = s′(t).", "Ein Radfahrer auf gerader Straße ist nach t Sekunden s(t) = −t³ + {=3*p}t² Meter vom Start entfernt (0 ≤ t ≤ {=2*p}; Abbildung). Die Geschwindigkeit ist die Ableitung des Ortes: v(t) = s′(t)."],
      figure: (u, f) => egri(f, (t) => -(t ** 3) + 3 * u.p * t * t, 0, 2 * u.p * 1.08, 0, 4 * u.p ** 3 * 1.15, { xad: "t (s)", yad: "s (m)", xet: [u.p, 2 * u.p] }),
      parts: [M(["m/s", "m/s", "m/s"], "6 * p - 3", 0, ["t = 1 saniyede bisikletlinin hızı kaç m/s'dir?", "What is the velocity at t = 1 s, in m/s?", "Wie groß ist die Geschwindigkeit bei t = 1 s, in m/s?"], ["v(t) = −3t² + {=6*p}t ⇒ v(1) = −3 + {=6*p} = {=6*p-3} m/s", "v(t) = −3t² + {=6*p}t ⇒ v(1) = −3 + {=6*p} = {=6*p-3} m/s", "v(t) = −3t² + {=6*p}t ⇒ v(1) = −3 + {=6*p} = {=6*p-3} m/s"]),
        M(["s", "s", "s"], "p", 0, ["Hız kaçıncı saniyede en büyük olur?", "At which second is the velocity largest?", "In welcher Sekunde ist die Geschwindigkeit am größten?"], ["v′(t) = −6t + {=6*p} = 0 ⇒ t = {p} s", "v′(t) = −6t + {=6*p} = 0 ⇒ t = {p} s", "v′(t) = −6t + {=6*p} = 0 ⇒ t = {p} s"]),
        M(["m/s", "m/s", "m/s"], "3 * p * p", 0, ["Bisikletlinin en büyük hızı kaç m/s'dir?", "What is the cyclist's largest velocity, in m/s?", "Wie groß ist die größte Geschwindigkeit, in m/s?"], ["v({p}) = −3 · {=p*p} + {=6*p} · {p} = {=3*p*p} m/s", "v({p}) = −3 · {=p*p} + {=6*p} · {p} = {=3*p*p} m/s", "v({p}) = −3 · {=p*p} + {=6*p} · {p} = {=3*p*p} m/s"])] },
    // 3: ortalama birim maliyet
    { vars: { m: ar(4, 12, 2) }, where: [],
      text: ["Bir atölyede x adet ürünün birim başına ortalama maliyeti C(x) = x + {=m*m}/x bin TL'dir (x > 0; şekil).", "In a workshop the average cost per item for x items is C(x) = x + {=m*m}/x thousand TL (x > 0; figure).", "In einer Werkstatt betragen die Durchschnittskosten pro Stück bei x Stück C(x) = x + {=m*m}/x Tausend TL (x > 0; Abbildung)."],
      figure: (u, f) => egri(f, (x) => x + (u.m * u.m) / x, 0, 3 * u.m, 0, 4 * u.m, { xad: "x", yad: "C", noktalar: [[u.m, 2 * u.m, ""]], xet: [u.m] }),
      parts: [M(["", "", ""], "1 - 1 / 4", 2, ["C′({=2*m}) kaçtır?", "What is C′({=2*m})?", "Wie groß ist C′({=2*m})?"], ["C′(x) = 1 − {=m*m}/x² ⇒ C′({=2*m}) = 1 − {=m*m}/{=4*m*m} = 0,75", "C′(x) = 1 − {=m*m}/x² ⇒ C′({=2*m}) = 1 − {=m*m}/{=4*m*m} = 0.75", "C′(x) = 1 − {=m*m}/x² ⇒ C′({=2*m}) = 1 − {=m*m}/{=4*m*m} = 0,75"]),
        M(["", "", ""], "m", 0, ["Ortalama maliyet kaç adet üretimde en küçük olur?", "For how many items is the average cost smallest?", "Bei wie vielen Stück sind die Durchschnittskosten am kleinsten?"], ["C′(x) = 0 ⇒ x² = {=m*m} ⇒ x = {m}; C′ burada − değerden + değere geçer.", "C′(x) = 0 ⇒ x² = {=m*m} ⇒ x = {m}; C′ changes from − to + there.", "C′(x) = 0 ⇒ x² = {=m*m} ⇒ x = {m}; C′ wechselt dort von − zu +."]),
        M(["bin TL", "thousand TL", "Tausend TL"], "2 * m", 0, ["En küçük ortalama maliyet kaç bin TL'dir?", "What is the smallest average cost, in thousand TL?", "Wie groß sind die kleinsten Durchschnittskosten, in Tausend TL?"], ["C({m}) = {m} + {=m*m}/{m} = {=2*m}", "C({m}) = {m} + {=m*m}/{m} = {=2*m}", "C({m}) = {m} + {=m*m}/{m} = {=2*m}"])] },
    // 4: parabol altındaki en büyük dikdörtgen
    { vars: { a: ar(1, 4), k: "3 * a * a" }, where: [],
      text: ["Şekildeki dikdörtgenin bir kenarı x ekseni üzerindedir, üst köşeleri y = {k} − x² parabolü üzerindedir ve dikdörtgen y eksenine göre simetriktir. Sağ üst köşe P(x, y) olmak üzere alan A(x) = 2x({k} − x²) olur (0 < x < √{k}).", "The rectangle in the figure has one side on the x-axis, its upper corners on the parabola y = {k} − x², and is symmetric about the y-axis. With upper right corner P(x, y), its area is A(x) = 2x({k} − x²) (0 < x < √{k}).", "Das Rechteck der Abbildung liegt mit einer Seite auf der x-Achse, seine oberen Ecken liegen auf der Parabel y = {k} − x², und es ist symmetrisch zur y-Achse. Mit der rechten oberen Ecke P(x, y) ist seine Fläche A(x) = 2x({k} − x²) (0 < x < √{k})."],
      figure: (u, f) => parabolDik(f, u.k, u.a * 0.8),
      parts: [M(["", "", ""], "2 * k - 2", 0, ["x = 1 için dikdörtgenin alanı kaçtır?", "What is the area for x = 1?", "Wie groß ist die Fläche für x = 1?"], ["A(1) = 2 · 1 · ({k} − 1) = {=2*k-2}", "A(1) = 2 · 1 · ({k} − 1) = {=2*k-2}", "A(1) = 2 · 1 · ({k} − 1) = {=2*k-2}"]),
        M(["", "", ""], "a", 0, ["Alanın en büyük olduğu x değeri kaçtır?", "For which x is the area largest?", "Für welches x ist die Fläche am größten?"], ["A(x) = {=2*k}x − 2x³ ⇒ A′(x) = {=2*k} − 6x² = 0 ⇒ x² = {=a*a} ⇒ x = {a}", "A(x) = {=2*k}x − 2x³ ⇒ A′(x) = {=2*k} − 6x² = 0 ⇒ x² = {=a*a} ⇒ x = {a}", "A(x) = {=2*k}x − 2x³ ⇒ A′(x) = {=2*k} − 6x² = 0 ⇒ x² = {=a*a} ⇒ x = {a}"]),
        M(["", "", ""], "4 * a * a * a", 0, ["Dikdörtgenin en büyük alanı kaçtır?", "What is the largest area of the rectangle?", "Wie groß ist die größte Fläche des Rechtecks?"], ["A({a}) = 2 · {a} · ({k} − {=a*a}) = {=4*a*a*a}", "A({a}) = 2 · {a} · ({k} − {=a*a}) = {=4*a*a*a}", "A({a}) = 2 · {a} · ({k} − {=a*a}) = {=4*a*a*a}"])] },
    // 5: şişirilen balonun hacim değişim hızı
    { vars: { c: ar(1, 3), t0: ar(1, 4) }, where: [],
      text: ["Küre biçimli bir balon şişiriliyor; t saniye sonra yarıçapı r(t) = {c}t + 1 cm'dir (şekil). Kürenin hacmi V = (4/3)πr³'tür; π = 3 alınız.", "A spherical balloon is being blown up; after t seconds its radius is r(t) = {c}t + 1 cm (figure). The volume of a sphere is V = (4/3)πr³; use π = 3.", "Ein kugelförmiger Ballon wird aufgeblasen; nach t Sekunden ist sein Radius r(t) = {c}t + 1 cm (Abbildung). Das Kugelvolumen ist V = (4/3)πr³; nimm π = 3."],
      figure: (u, f) => balon(f),
      parts: [M(["cm", "cm", "cm"], "c * t0 + 1", 0, ["t = {t0} saniyede balonun yarıçapı kaç cm'dir?", "What is the radius at t = {t0} s, in cm?", "Wie groß ist der Radius bei t = {t0} s, in cm?"], ["r({t0}) = {c} · {t0} + 1 = {=c*t0+1} cm", "r({t0}) = {c} · {t0} + 1 = {=c*t0+1} cm", "r({t0}) = {c} · {t0} + 1 = {=c*t0+1} cm"]),
        M(["cm³", "cm³", "cm³"], "4 * pow(c * t0 + 1, 3)", 0, ["O anda balonun hacmi kaç cm³'tür?", "What is the volume at that moment, in cm³?", "Wie groß ist das Volumen in diesem Moment, in cm³?"], ["V = (4/3) · 3 · r³ = 4r³ = 4 · {=c*t0+1}³ = {=4*pow(c*t0+1,3)} cm³", "V = (4/3) · 3 · r³ = 4r³ = 4 · {=c*t0+1}³ = {=4*pow(c*t0+1,3)} cm³", "V = (4/3) · 3 · r³ = 4r³ = 4 · {=c*t0+1}³ = {=4*pow(c*t0+1,3)} cm³"]),
        M(["cm³/s", "cm³/s", "cm³/s"], "12 * c * pow(c * t0 + 1, 2)", 0, ["O anda hacim saniyede kaç cm³ artmaktadır?", "At that moment, by how many cm³ per second is the volume growing?", "Um wie viele cm³ pro Sekunde wächst das Volumen in diesem Moment?"], ["V(t) = 4({c}t + 1)³ ⇒ V′(t) = 12 · {c} · ({c}t + 1)² ⇒ V′({t0}) = {=12*c} · {=c*t0+1}² = {=12*c*pow(c*t0+1,2)} cm³/s", "V(t) = 4({c}t + 1)³ ⇒ V′(t) = 12 · {c} · ({c}t + 1)² ⇒ V′({t0}) = {=12*c} · {=c*t0+1}² = {=12*c*pow(c*t0+1,2)} cm³/s", "V(t) = 4({c}t + 1)³ ⇒ V′(t) = 12 · {c} · ({c}t + 1)² ⇒ V′({t0}) = {=12*c} · {=c*t0+1}² = {=12*c*pow(c*t0+1,2)} cm³/s"])] },
  ]);
})();
