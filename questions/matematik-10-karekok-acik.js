// MATEMATİK · 10. sınıf, karekök fonksiyonu ve ters fonksiyon (açık uçlu, #306): sarkacın periyodu, ufuk uzaklığı,
// kare tarlada çit, grafikte öteleme ve fren izinden hız. Her kurgunun kendi bağlamı ve grafiği vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-karekok-acik.js değerleri tarayarak ve ters işlemle bağımsız çözer.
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
  const { L3 } = QB.ORTAK;
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // sayı doğrusu: noktalar = [[değer, üst yazı, cls]]; değerin kendisi alta yazılır
  const dogru = (f, lo, hi, noktalar, birim) => {
    const s = f.svg(320, 100), X = (v) => 24 + (264 * (v - lo)) / (hi - lo), y = 62;
    s.add(f.arrow(10, y, 310, y, "thin", 7));
    if (birim) s.add(f.text(308, y + 30, birim, { size: 11, cls: "mut", a: "end" }));
    noktalar.forEach(([v, ust, cls, alt]) => {
      s.add(f.line(X(v), y - 6, X(v), y + 6, "ln"), f.circle(X(v), y, 4.5, cls || "dot"));
      if (ust) s.add(f.text(X(v), y - 14, ust, { size: 12, cls: "b", halo: true }));
      s.add(f.text(X(v), y + 20, alt == null ? f.n(v) : alt, { size: 11, halo: true }));
    });
    return s;
  };
  // kırık çizgi grafiği: sol altta başlangıç, eksen adları, noktalar [[x, y]]
  const kirik = (f, pts, xr, yr, o) => {
    const s = f.svg(320, 196), x0 = 44, y0 = 160, W = 250, H = 132, X = (x) => x0 + (W * (x - xr[0])) / (xr[1] - xr[0]), Y = (y) => y0 - (H * (y - yr[0])) / (yr[1] - yr[0]);
    s.add(f.arrow(x0 - 6, y0, x0 + W + 14, y0, "thin", 7), f.arrow(x0, y0 + 6, x0, y0 - H - 16, "thin", 7));
    s.add(f.text(x0 + W + 12, y0 + 24, o.xad, { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, y0 - H - 14, o.yad, { size: 11, a: "start", cls: "mut" }));
    s.add(f.polyline(pts.map(([x, y]) => [X(x), Y(y)]), "plot"));
    (o.xt || []).forEach(([x, t]) => s.add(f.line(X(x), y0 - 4, X(x), y0 + 4, "ln"), f.text(X(x), y0 + 16, t, { size: 11, halo: true })));
    (o.yt || []).forEach(([y, t]) => s.add(f.line(x0 - 4, Y(y), x0 + 4, Y(y), "ln"), f.text(x0 - 8, Y(y) + 4, t, { size: 11, a: "end", halo: true })));
    (o.kesik || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash")));
    (o.et || []).forEach(([x, y, t]) => s.add(f.text(X(x), Y(y), t, { size: 12, cls: "b", halo: true })));
    return s;
  };
  // iki sütunlu bilgi kutusu (tablo)
  const bilgi = (f, satir, gen) => { const s = f.svg(320, 18 + 28 * satir.length); s.add(f.table(10, 8, gen || [170, 130], 28, satir)); return s; };
  const egri = (f, g, lo, hi, xr, yr, o) => { const pts = []; for (let i = 0; i <= 60; i++) { const x = lo + ((hi - lo) * i) / 60; pts.push([x, g(x)]); } return kirik(f, pts, xr, yr, o); };

  const SEKIL = {
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const AC = [
    // --- 1) sarkacın periyodu ---
    {
      vars: { q: { min: 2, max: 8 }, p: { min: 2, max: 8 }, L: "q * q / 4" },
      where: ["p != q"],
      text: gir("Bir bilim merkezindeki sarkacın bir tam salınım süresi T (saniye), ip uzunluğu L (metre) olmak üzere yaklaşık T(L) = 2√L fonksiyonuyla hesaplanıyor.",
        "At a science centre the time T (seconds) of one full swing of a pendulum with string length L (metres) is approximately T(L) = 2√L.",
        "In einem Wissenschaftszentrum gilt für die Schwingungsdauer T (Sekunden) eines Pendels mit Fadenlänge L (Meter) näherungsweise T(L) = 2√L."),
      figure: (v, f) => egri(f, (x) => 2 * Math.sqrt(x), 0, 16, [0, 19], [0, 8], { xad: "L (m)", yad: "T (s)", xt: [[4, "4"], [9, "9"], [16, "16"]], yt: [[4, "4"], [6, "6"], [8, "8"]], kesik: [[v.L, 0, v.L, v.q], [0, v.q, v.L, v.q]] }),
      parts: [
        say(2, "q", ["İp uzunluğu {L} m olan sarkacın periyodu kaç saniyedir?", "What is the period, in seconds, of a pendulum with a {L} m string?", "Welche Schwingungsdauer (s) hat ein Pendel mit {L} m Faden?"],
          ["T = 2√{L} = 2 · {=q/2} = {q}.", "T = 2√{L} = 2 · {=q/2} = {q}.", "T = 2√{L} = 2 · {=q/2} = {q}."]),
        say(2, "p * p / 4", ["Periyodu {p} saniye olan bir sarkacın ipi kaç m olmalıdır?", "How long, in m, must the string be for a period of {p} seconds?", "Wie lang (m) muss der Faden für {p} s sein?"],
          ["Ters fonksiyon: L = (T / 2)² = ({p} / 2)² = {=p*p/4}.", "Inverse function: L = (T / 2)² = ({p} / 2)² = {=p*p/4}.", "Umkehrfunktion: L = (T / 2)² = ({p} / 2)² = {=p*p/4}."],
          { partial: [{ points: 1, text: L3("Ters işlemi kurar ama kareyi almaz.", "Sets up the inverse but does not square.", "Stellt die Umkehrung auf, quadriert aber nicht.") }] }),
        say(2, "2 * q", ["İp {=4*L} m yapılırsa periyot kaç saniye olur?", "If the string is made {=4*L} m long, what is the period in seconds?", "Bei {=4*L} m Faden: welche Schwingungsdauer (s)?"],
          ["2√{=4*L} = 2 · {q} = {=2*q}; ip 4 katına çıkınca periyot 2 katına çıkar.", "2√{=4*L} = 2 · {q} = {=2*q}; four times the string gives twice the period.", "2√{=4*L} = 2 · {q} = {=2*q}; vierfache Länge, doppelte Dauer."]),
        say(2, "1 / 4", ["Periyodu 1 saniye olan sarkacın ipi kaç m'dir? Kesir olarak yazınız.", "How long, in m, is the string of a pendulum with a period of 1 second? Give a fraction.", "Wie lang (m) ist der Faden bei 1 s Schwingungsdauer? Als Bruch."],
          ["L = (1 / 2)² = 1/4.", "L = (1 / 2)² = 1/4.", "L = (1 / 2)² = 1/4."], { kesir: true }),
        yazi(["Bir öğrenci \"İpi iki katına çıkarırsam periyot da iki katına çıkar\" diyor. Bu sözü fonksiyonun grafiği ve formülüyle değerlendiriniz.", "A student says: \"If I double the string, the period doubles too.\" Judge this using the graph and the formula.", "Jemand sagt: \"Verdopple ich den Faden, verdoppelt sich die Dauer.\" Beurteile das mit Graph und Formel."],
          ["Söz yanlıştır. T(2L) = 2√(2L) = √2 · 2√L olduğundan periyot yaklaşık 1,41 katına çıkar, 2 katına değil. Periyodu iki katına çıkarmak için ip 4 katına çıkarılmalıdır. Grafik doğru değil, gittikçe yatıklaşan bir eğridir; bu da eşit uzatmaların periyodu giderek daha az artırdığını gösterir.", "The claim is wrong. T(2L) = 2√(2L) = √2 · 2√L, so the period grows by about 1.41, not 2. To double the period the string must be four times as long. The graph is not a line but a curve that flattens, so equal extensions add less and less to the period.", "Falsch. T(2L) = 2√(2L) = √2 · 2√L, die Dauer wächst nur etwa um den Faktor 1,41. Für die doppelte Dauer braucht man die vierfache Länge. Der Graph ist keine Gerade, sondern flacht ab: gleiche Verlängerungen bringen immer weniger."],
          [["√2 katı olduğunu formülle gösterir.", "Shows the factor √2 with the formula.", "Zeigt den Faktor √2."], ["Grafiğin doğrusal olmadığını ya da 4 katı gerektiğini açıklar.", "Explains the curve is not linear or that four times is needed.", "Erklärt Nichtlinearität oder den Faktor 4."]]),
      ],
    },
    // --- 2) ufuk uzaklığı ---
    {
      vars: { u: { min: 2, max: 10 }, w: { min: 3, max: 12 }, h: "u * u" },
      where: ["w > u"],
      text: gir("Deniz kenarında h metre yükseklikteki bir gözlemcinin görebildiği ufuk uzaklığı d (km), yaklaşık d(h) = 4√h fonksiyonuyla bulunuyor.",
        "At the sea, the distance d (km) to the horizon for an observer h metres high is approximately d(h) = 4√h.",
        "Am Meer ist die Sichtweite d (km) bis zum Horizont für jemanden in h Metern Höhe näherungsweise d(h) = 4√h."),
      figure: (v, f) => egri(f, (x) => 4 * Math.sqrt(x), 0, 144, [0, 170], [0, 48], { xad: "h (m)", yad: "d (km)", xt: [[36, "36"], [81, "81"], [144, "144"]], yt: [[24, "24"], [36, "36"], [48, "48"]], kesik: [[v.h, 0, v.h, 4 * v.u], [0, 4 * v.u, v.h, 4 * v.u]] }),
      parts: [
        say(2, "4 * u", ["{h} m yükseklikteki bir deniz fenerinden ufuk kaç km uzaktadır?", "How far, in km, is the horizon from a lighthouse {h} m high?", "Wie weit (km) ist der Horizont von einem {h} m hohen Leuchtturm?"],
          ["d = 4√{h} = 4 · {u} = {=4*u}.", "d = 4√{h} = 4 · {u} = {=4*u}.", "d = 4√{h} = 4 · {u} = {=4*u}."]),
        say(2, "w * w", ["Ufku {=4*w} km uzakta görmek için kaç m yükseğe çıkmak gerekir?", "How high, in m, must one be to see the horizon {=4*w} km away?", "Wie hoch (m) muss man sein, um {=4*w} km weit zu sehen?"],
          ["h = (d / 4)² = {w}² = {=w*w}.", "h = (d / 4)² = {w}² = {=w*w}.", "h = (d / 4)² = {w}² = {=w*w}."],
          { partial: [{ points: 1, text: L3("d / 4 değerini bulur ama kareyi almaz.", "Finds d / 4 but does not square.", "Findet d / 4, quadriert aber nicht.") }] }),
        say(2, "4 * (w - u)", ["Gözlemci {h} m'den {=w*w} m yüksekliğe çıkarsa ufuk kaç km daha uzağa gider?", "If the observer goes up from {h} m to {=w*w} m, how many km further is the horizon?", "Steigt man von {h} m auf {=w*w} m, um wie viele km rückt der Horizont weiter?"],
          ["4 · {w} − 4 · {u} = {=4*(w-u)}.", "4 · {w} − 4 · {u} = {=4*(w-u)}.", "4 · {w} − 4 · {u} = {=4*(w-u)}."]),
        say(2, "9", ["Ufuk uzaklığını 3 katına çıkarmak için yükseklik kaç katına çıkmalıdır?", "By what factor must the height grow to triple the horizon distance?", "Um welchen Faktor muss die Höhe wachsen, damit die Sichtweite sich verdreifacht?"],
          ["4√(k · h) = 3 · 4√h ⇒ √k = 3 ⇒ k = 9.", "4√(k · h) = 3 · 4√h ⇒ √k = 3 ⇒ k = 9.", "4√(k · h) = 3 · 4√h ⇒ √k = 3 ⇒ k = 9."]),
        yazi(["d(h) = 4√h fonksiyonunun tersini yazınız. Ters fonksiyonun hangi soruyu yanıtladığını ve tanım kümesinin neden yalnız negatif olmayan sayılardan oluştuğunu açıklayınız.", "Write the inverse of d(h) = 4√h. Explain which question the inverse answers and why its domain contains only non-negative numbers.", "Gib die Umkehrfunktion von d(h) = 4√h an. Welche Frage beantwortet sie, und warum enthält ihr Definitionsbereich nur nicht negative Zahlen?"],
          ["d = 4√h ise √h = d / 4 ve h = d² / 16 olur; ters fonksiyon d⁻¹(x) = x² / 16 (x ≥ 0). Ters fonksiyon \"belli bir uzaklığı görmek için ne kadar yükseğe çıkmalıyım?\" sorusunu yanıtlar. Uzaklık negatif olamaz ve d'nin görüntü kümesi negatif olmayan sayılardır; tersin tanım kümesi bu görüntü kümesidir.", "From d = 4√h, √h = d / 4 and h = d² / 16; the inverse is d⁻¹(x) = x² / 16 (x ≥ 0). It answers \"how high must I go to see a given distance?\". A distance cannot be negative and the range of d is the non-negative numbers; the inverse's domain is that range.", "Aus d = 4√h folgt √h = d / 4 und h = d² / 16; Umkehrfunktion d⁻¹(x) = x² / 16 (x ≥ 0). Sie beantwortet \"Wie hoch muss ich für eine bestimmte Sichtweite?\". Eine Entfernung ist nie negativ; der Wertebereich von d ist der Definitionsbereich der Umkehrung."],
          [["Ters fonksiyonu doğru yazar.", "Writes the inverse correctly.", "Gibt die Umkehrung richtig an."], ["Anlamını ve tanım kümesini görüntü kümesiyle açıklar.", "Explains its meaning and the domain via the range.", "Erklärt Bedeutung und Definitionsbereich."]]),
      ],
    },
    // --- 3) kare tarlada çit ---
    {
      vars: { s: { min: 6, max: 20 }, t: { min: 6, max: 24 } },
      where: ["t != s"],
      text: gir("Kare biçimli tarlaların çevresine tel çit çekiliyor. Alanı A m² olan bir tarlanın çit uzunluğu P(A) = 4√A fonksiyonuyla bulunuyor.",
        "Wire fences go around square fields. For a field of area A m² the fence length is P(A) = 4√A.",
        "Quadratische Felder werden eingezäunt. Für ein Feld mit A m² gilt für die Zaunlänge P(A) = 4√A."),
      figure: (v, f) => { const s = f.svg(320, 150), k = 110 / Math.max(v.s, v.t); [[v.s, 30, "liq"], [v.t, 170, "liq2"]].forEach(([a, x, c]) => s.add(f.rect(x, 130 - a * k, a * k, a * k, c), f.rect(x, 130 - a * k, a * k, a * k, "ln"), f.text(x + (a * k) / 2, 130 - (a * k) / 2 + 4, f.n(a * a) + " m²", { size: 11, halo: true }))); return s; },
      parts: [
        say(2, "4 * s", ["Alanı {=s*s} m² olan tarla için kaç m çit gerekir?", "How many m of fence does a field of {=s*s} m² need?", "Wie viele m Zaun braucht ein Feld mit {=s*s} m²?"],
          ["4√{=s*s} = 4 · {s} = {=4*s}.", "4√{=s*s} = 4 · {s} = {=4*s}.", "4√{=s*s} = 4 · {s} = {=4*s}."]),
        say(2, "t * t", ["{=4*t} m çit tam olarak bir tarlayı çeviriyorsa tarlanın alanı kaç m²'dir?", "If {=4*t} m of fence exactly surrounds a field, what is its area in m²?", "Umschließen {=4*t} m Zaun genau ein Feld, wie groß ist es (m²)?"],
          ["P⁻¹(x) = (x / 4)²: ({=4*t} / 4)² = {=t*t}.", "P⁻¹(x) = (x / 4)²: ({=4*t} / 4)² = {=t*t}.", "P⁻¹(x) = (x / 4)²: ({=4*t} / 4)² = {=t*t}."]),
        say(2, "4 * abs(t - s)", ["Şekildeki iki tarlanın çit uzunlukları arasındaki fark kaç m'dir?", "How many m apart are the fence lengths of the two fields in the figure?", "Um wie viele m unterscheiden sich die Zaunlängen der beiden Felder?"],
          ["|{=4*t} − {=4*s}| = {=4*abs(t-s)}.", "|{=4*t} − {=4*s}| = {=4*abs(t-s)}.", "|{=4*t} − {=4*s}| = {=4*abs(t-s)}."]),
        say(2, "4 * s", ["Alanı {=s*s} m² olan tarla 4 katına büyütülürse çit kaç m uzar?", "If the {=s*s} m² field is enlarged to four times its area, how many m longer is the fence?", "Wird das {=s*s}-m²-Feld auf die vierfache Fläche vergrößert, um wie viele m wird der Zaun länger?"],
          ["4√{=4*s*s} = {=8*s}; {=8*s} − {=4*s} = {=4*s}.", "4√{=4*s*s} = {=8*s}; {=8*s} − {=4*s} = {=4*s}.", "4√{=4*s*s} = {=8*s}; {=8*s} − {=4*s} = {=4*s}."]),
        yazi(["Aynı toplam alanı tek bir büyük kare tarla ya da iki eş küçük kare tarla olarak bölmek mümkün. Hangisi daha az çit gerektirir? Karekök fonksiyonunu kullanarak açıklayınız.", "The same total area can be one big square field or two equal smaller square fields. Which needs less fence? Explain with the square-root function.", "Dieselbe Fläche kann ein großes Quadratfeld oder zwei gleiche kleinere sein. Was braucht weniger Zaun? Erkläre mit der Wurzelfunktion."],
          ["Toplam alan A olsun. Tek tarla için çit 4√A'dır. İki tarlanın her biri A / 2 alanlıdır ve toplam çit 2 · 4√(A / 2) = 4√2 · √A, yani 4√A'nın √2 ≈ 1,41 katıdır. Bu yüzden tek büyük tarla daha az çit gerektirir. Örneğin A = {=s*s} için tek tarla {=4*s} m çit ister.", "Let the total area be A. One field needs 4√A. Two fields of A / 2 need 2 · 4√(A / 2) = 4√2 · √A, about 1.41 times 4√A. So one big field needs less fence. For A = {=s*s}, one field needs {=4*s} m.", "Sei die Gesamtfläche A. Ein Feld braucht 4√A. Zwei Felder mit A / 2 brauchen 2 · 4√(A / 2) = 4√2 · √A, etwa das 1,41-Fache. Ein großes Feld braucht also weniger Zaun; für A = {=s*s} sind es {=4*s} m."],
          [["İki durum için çiti fonksiyonla yazar.", "Writes the fence for both cases with the function.", "Schreibt beide Zaunlängen mit der Funktion."], ["√2 katını bulur ve tek tarlayı seçer.", "Finds the factor √2 and chooses the single field.", "Findet √2 und wählt das einzelne Feld."]]),
      ],
    },
    // --- 4) grafikte öteleme ---
    {
      vars: { a: { min: 1, max: 5 }, b: { min: 1, max: 4 }, c: { min: 1, max: 3 }, d: { min: 1, max: 3 } },
      where: ["c != d"],
      text: gir("Şekilde f(x) = √(x − {a}) + {b} fonksiyonunun grafiği verilmiştir. f, tanım kümesinde artan bir fonksiyondur.",
        "The figure shows the graph of f(x) = √(x − {a}) + {b}. f is increasing on its domain.",
        "Die Abbildung zeigt den Graphen von f(x) = √(x − {a}) + {b}. f ist auf dem Definitionsbereich steigend."),
      figure: (v, f) => egri(f, (x) => Math.sqrt(x - v.a) + v.b, v.a, v.a + 10, [0, v.a + 10], [0, v.b + 4], { xad: "x", yad: "y", xt: [[v.a, f.n(v.a)], [v.a + 9, f.n(v.a + 9)]], yt: [[v.b, f.n(v.b)], [v.b + 3, f.n(v.b + 3)]], kesik: [[0, v.b, v.a, v.b]] }),
      parts: [
        say(2, "a", ["f'nin tanım kümesindeki en küçük sayı kaçtır?", "What is the smallest number in the domain of f?", "Was ist die kleinste Zahl im Definitionsbereich von f?"],
          ["x − {a} ≥ 0 ⇒ x ≥ {a}.", "x − {a} ≥ 0 ⇒ x ≥ {a}.", "x − {a} ≥ 0 ⇒ x ≥ {a}."]),
        say(2, "c + b", ["f({=a+c*c}) kaçtır?", "What is f({=a+c*c})?", "Was ist f({=a+c*c})?"],
          ["√({=a+c*c} − {a}) + {b} = √{=c*c} + {b} = {=c+b}.", "√({=a+c*c} − {a}) + {b} = √{=c*c} + {b} = {=c+b}.", "√({=a+c*c} − {a}) + {b} = √{=c*c} + {b} = {=c+b}."]),
        say(2, "a + d * d", ["f⁻¹({=b+d}) kaçtır?", "What is f⁻¹({=b+d})?", "Was ist f⁻¹({=b+d})?"],
          ["√(x − {a}) + {b} = {=b+d} ⇒ √(x − {a}) = {d} ⇒ x = {a} + {=d*d} = {=a+d*d}.", "√(x − {a}) + {b} = {=b+d} ⇒ √(x − {a}) = {d} ⇒ x = {a} + {=d*d} = {=a+d*d}.", "√(x − {a}) + {b} = {=b+d} ⇒ √(x − {a}) = {d} ⇒ x = {a} + {=d*d} = {=a+d*d}."],
          { partial: [{ points: 1, text: L3("Denklemi kurar ama {b} çıkarmayı unutur.", "Sets up the equation but forgets to subtract {b}.", "Stellt die Gleichung auf, vergisst aber {b} abzuziehen.") }] }),
        say(2, "b", ["f'nin görüntü kümesindeki en küçük sayı kaçtır?", "What is the smallest number in the range of f?", "Was ist die kleinste Zahl im Wertebereich von f?"],
          ["√(x − {a}) ≥ 0 olduğundan f(x) ≥ {b}.", "√(x − {a}) ≥ 0, so f(x) ≥ {b}.", "√(x − {a}) ≥ 0, also f(x) ≥ {b}."]),
        yazi(["f'nin grafiği y = √x grafiğinden nasıl elde edilir? f⁻¹ fonksiyonunun kuralını ve tanım kümesini yazınız.", "How is the graph of f obtained from the graph of y = √x? Write the rule and domain of f⁻¹.", "Wie entsteht der Graph von f aus y = √x? Gib Vorschrift und Definitionsbereich von f⁻¹ an."],
          ["y = √x grafiği {a} birim sağa ve {b} birim yukarı ötelenir; başlangıç noktası (0, 0)'dan ({a}, {b})'ye gider. y = √(x − {a}) + {b} ise y − {b} = √(x − {a}), x = (y − {b})² + {a}. Bu yüzden ters fonksiyonun kuralı f⁻¹(x) = (x − {b})² + {a} olur; tanım kümesi f'nin görüntü kümesi olan x ≥ {b} sayılarıdır.", "The graph of y = √x is shifted {a} units right and {b} units up; its starting point moves from (0, 0) to ({a}, {b}). From y = √(x − {a}) + {b}: y − {b} = √(x − {a}), x = (y − {b})² + {a}. So f⁻¹(x) = (x − {b})² + {a}, with domain x ≥ {b}, the range of f.", "Der Graph von y = √x wird um {a} nach rechts und {b} nach oben verschoben; der Startpunkt wandert von (0, 0) nach ({a}, {b}). Aus y = √(x − {a}) + {b} folgt x = (y − {b})² + {a}. Also f⁻¹(x) = (x − {b})² + {a} mit x ≥ {b}, dem Wertebereich von f."],
          [["Ötelemeyi doğru anlatır.", "Describes the shift correctly.", "Beschreibt die Verschiebung."], ["f⁻¹ kuralını ve tanım kümesini doğru yazar.", "Writes the rule and domain of f⁻¹ correctly.", "Gibt Vorschrift und Definitionsbereich von f⁻¹ an."]]),
      ],
    },
    // --- 5) fren izinden hız ---
    {
      vars: { r: { min: 3, max: 9 }, w: { min: 4, max: 12 } },
      where: ["w != r"],
      text: gir("Kaza incelemesinde kuru asfaltta bir aracın fren izi s metre ise aracın fren öncesi hızı yaklaşık v(s) = 8√s km/sa fonksiyonuyla tahmin ediliyor.",
        "In accident analysis on dry asphalt, if a car leaves a skid mark of s metres, its speed before braking is estimated as v(s) = 8√s km/h.",
        "Bei Unfallanalysen auf trockenem Asphalt schätzt man aus einer Bremsspur von s Metern die Geschwindigkeit vor dem Bremsen mit v(s) = 8√s km/h."),
      figure: (v, f) => egri(f, (x) => 8 * Math.sqrt(x), 0, 144, [0, 170], [0, 96], { xad: "s (m)", yad: "v (km/sa)", xt: [[36, "36"], [81, "81"], [144, "144"]], yt: [[48, "48"], [72, "72"], [96, "96"]], kesik: [[v.r * v.r, 0, v.r * v.r, 8 * v.r]] }),
      parts: [
        say(2, "8 * r", ["Fren izi {=r*r} m olan aracın hızı yaklaşık kaç km/sa'tir?", "About how fast, in km/h, was a car with a {=r*r} m skid mark?", "Wie schnell (km/h) war ein Auto mit {=r*r} m Bremsspur etwa?"],
          ["8√{=r*r} = 8 · {r} = {=8*r}.", "8√{=r*r} = 8 · {r} = {=8*r}.", "8√{=r*r} = 8 · {r} = {=8*r}."]),
        say(2, "w * w", ["{=8*w} km/sa hızla giden bir aracın fren izi yaklaşık kaç m olur?", "About how long, in m, is the skid mark of a car at {=8*w} km/h?", "Wie lang (m) ist die Bremsspur bei {=8*w} km/h etwa?"],
          ["s = (v / 8)² = {w}² = {=w*w}.", "s = (v / 8)² = {w}² = {=w*w}.", "s = (v / 8)² = {w}² = {=w*w}."]),
        say(2, "4", ["Hız iki katına çıkarsa fren izi kaç katına çıkar?", "If the speed doubles, by what factor does the skid mark grow?", "Um welchen Faktor wächst die Bremsspur bei doppelter Geschwindigkeit?"],
          ["s = (v / 8)²: v yerine 2v gelince s, 2² = 4 katına çıkar.", "s = (v / 8)²: replacing v with 2v multiplies s by 2² = 4.", "s = (v / 8)²: mit 2v statt v wird s mit 2² = 4 multipliziert."],
          { partial: [{ points: 1, text: L3("İz ile hızın orantılı olduğunu varsayar.", "Assumes the mark is proportional to the speed.", "Nimmt Proportionalität an.") }] }),
        say(2, "8 * abs(w - r)", ["İzleri {=r*r} m ve {=w*w} m olan iki aracın hızları arasındaki fark kaç km/sa'tir?", "What is the difference, in km/h, between the speeds of two cars with marks of {=r*r} m and {=w*w} m?", "Wie groß ist der Geschwindigkeitsunterschied (km/h) zweier Autos mit {=r*r} m und {=w*w} m Spur?"],
          ["|8 · {w} − 8 · {r}| = {=8*abs(w-r)}.", "|8 · {w} − 8 · {r}| = {=8*abs(w-r)}.", "|8 · {w} − 8 · {r}| = {=8*abs(w-r)}."]),
        yazi(["Sürücü kursunda \"hızını biraz artırmak fren mesafesini çok artırır\" deniyor. Bu sözü v(s) = 8√s fonksiyonunun tersiyle açıklayınız.", "At driving school they say \"a little more speed means a much longer braking distance\". Explain this with the inverse of v(s) = 8√s.", "In der Fahrschule heißt es: \"Etwas schneller heißt viel längerer Bremsweg.\" Erkläre das mit der Umkehrfunktion von v(s) = 8√s."],
          ["Ters fonksiyon s(v) = v² / 64'tür; fren izi hızın karesiyle büyür. Örneğin {=8*r} km/sa'te iz {=r*r} m iken hız {=8*(r+1)} km/sa olunca iz {=(r+1)*(r+1)} m olur: hız yalnız 8 km/sa artarken iz {=2*r+1} m uzar. Hız büyüdükçe aynı artış izi daha çok uzatır.", "The inverse is s(v) = v² / 64, so the mark grows with the square of the speed. At {=8*r} km/h the mark is {=r*r} m; at {=8*(r+1)} km/h it is {=(r+1)*(r+1)} m: 8 km/h more adds {=2*r+1} m. The faster you go, the more the same increase lengthens the mark.", "Die Umkehrung ist s(v) = v² / 64; die Spur wächst mit dem Quadrat der Geschwindigkeit. Bei {=8*r} km/h sind es {=r*r} m, bei {=8*(r+1)} km/h {=(r+1)*(r+1)} m: 8 km/h mehr ergeben {=2*r+1} m mehr. Je schneller, desto stärker wirkt dieselbe Steigerung."],
          [["Ters fonksiyonu s = v² / 64 olarak yazar.", "Writes the inverse as s = v² / 64.", "Gibt s = v² / 64 an."], ["Karesel büyümeyi sayısal bir örnekle açıklar.", "Explains the quadratic growth with a numerical example.", "Erklärt das quadratische Wachstum mit Beispiel."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-karekok-model", topic: "mat-fonksiyon", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
