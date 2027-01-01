// MATEMATİK · 10. sınıf, mutlak değer (açık uçlu, #306): yol üstünde buluşma, termostat gücü, parkur profili,
// iki istasyona uzaklık ve depo yeri kararı. Her kurgunun kendi bağlamı, şekli ve maddeleri vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-mutlak-acik.js tam sayıları tarayarak bağımsız hesaplar.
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

  const SEKIL = {

  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const AC = [
    // --- 1) yol üstünde buluşma: |x − a| + |x − b| ---
    {
      vars: { a: { min: 5, max: 9 }, L: { min: 6, max: 14 }, e: { min: 2, max: 6 }, k: { min: 1, max: 4 }, b: "a + L" },
      where: [],
      text: gir("Düz bir sahil yolunda birinci ev yolun {a}. kilometresinde, ikinci ev {b}. kilometresindedir. İki evde oturan arkadaşlar yolun x. kilometresinde buluşacaktır. İkisinin yürüdüğü toplam yol f(x) = |x − {a}| + |x − {b}| kilometredir.",
        "On a straight coastal road the first house is at kilometre {a} and the second at kilometre {b}. Two friends living in them will meet at kilometre x. The total distance they walk is f(x) = |x − {a}| + |x − {b}| kilometres.",
        "An einer geraden Küstenstraße liegt das erste Haus bei Kilometer {a}, das zweite bei Kilometer {b}. Zwei Freunde, die dort wohnen, treffen sich bei Kilometer x. Ihr gesamter Fußweg ist f(x) = |x − {a}| + |x − {b}| Kilometer."),
      figure: (v, f) => dogru(f, v.a - v.k - 1, v.b + v.e + 1, [[v.a, L(f, "1. ev", "House 1", "Haus 1")], [v.b, L(f, "2. ev", "House 2", "Haus 2")], [v.a + v.L / 2, "x", "obj", ""]], "km"),
      parts: [
        say(2, "L + 2 * e", ["Buluşma {=b+e}. kilometrede olursa iki arkadaş toplam kaç km yürür?", "If they meet at kilometre {=b+e}, how many km do they walk in total?", "Wie viele km gehen sie insgesamt, wenn sie sich bei Kilometer {=b+e} treffen?"],
          ["f({=b+e}) = |{=b+e} − {a}| + |{=b+e} − {b}| = {=L+e} + {e} = {=L+2*e}.", "f({=b+e}) = |{=b+e} − {a}| + |{=b+e} − {b}| = {=L+e} + {e} = {=L+2*e}.", "f({=b+e}) = |{=b+e} − {a}| + |{=b+e} − {b}| = {=L+e} + {e} = {=L+2*e}."]),
        say(2, "L", ["Toplam yolun alabileceği en küçük değer kaç km'dir?", "What is the smallest possible total distance in km?", "Wie groß ist der kleinstmögliche Gesamtweg in km?"],
          ["{a} ≤ x ≤ {b} iken f(x) = (x − {a}) + ({b} − x) = {L}. Dışarıda f daha büyüktür.", "For {a} ≤ x ≤ {b}: f(x) = (x − {a}) + ({b} − x) = {L}. Outside, f is larger.", "Für {a} ≤ x ≤ {b}: f(x) = (x − {a}) + ({b} − x) = {L}. Außerhalb ist f größer."]),
        say(2, "L + 1", ["Toplam yolun en küçük olduğu kaç tam sayı x değeri vardır?", "For how many integers x is the total distance smallest?", "Für wie viele ganze x ist der Gesamtweg am kleinsten?"],
          ["x = {a}, {=a+1}, …, {b}: {=L+1} değer.", "x = {a}, {=a+1}, …, {b}: {=L+1} values.", "x = {a}, {=a+1}, …, {b}: {=L+1} Werte."]),
        say(2, "L + 1 + 2 * k", ["Toplam yolun en çok {=L+2*k} km olduğu kaç tam sayı x değeri vardır?", "For how many integers x is the total distance at most {=L+2*k} km?", "Für wie viele ganze x beträgt der Gesamtweg höchstens {=L+2*k} km?"],
          ["Evlerin dışında her kilometre toplama 2 km ekler: {=a-k} ≤ x ≤ {=b+k}. Sayı: {=L+1+2*k}.", "Outside the houses each kilometre adds 2 km: {=a-k} ≤ x ≤ {=b+k}. Count: {=L+1+2*k}.", "Außerhalb der Häuser kommen je Kilometer 2 km hinzu: {=a-k} ≤ x ≤ {=b+k}. Anzahl: {=L+1+2*k}."],
          { partial: [{ points: 1, text: L3("Aralığın bir ucunu doğru bulur.", "Finds one end of the interval correctly.", "Findet ein Intervallende richtig.") }] }),
        yazi(["Buluşma noktası iki evin arasında nereye seçilirse seçilsin toplam yolun değişmediğini mutlak değerin tanımıyla açıklayınız.", "Explain with the definition of absolute value why the total distance is the same wherever between the houses they meet.", "Erkläre mit der Definition des Betrags, warum der Gesamtweg gleich bleibt, wo auch immer zwischen den Häusern sie sich treffen."],
          ["x iki evin arasındayken x − {a} ≥ 0 ve x − {b} ≤ 0 olur. Bu yüzden |x − {a}| = x − {a}, |x − {b}| = {b} − x yazılır. Toplamda x'ler birbirini götürür ve f(x) = {L} sabit kalır: birinin fazla yürüdüğü her kilometreyi öbürü eksik yürür.", "Between the houses x − {a} ≥ 0 and x − {b} ≤ 0, so |x − {a}| = x − {a} and |x − {b}| = {b} − x. The x terms cancel and f(x) = {L} stays constant: every extra kilometre for one friend is one fewer for the other.", "Zwischen den Häusern ist x − {a} ≥ 0 und x − {b} ≤ 0, also |x − {a}| = x − {a} und |x − {b}| = {b} − x. Die x heben sich auf, f(x) = {L} bleibt konstant: Jeder Kilometer mehr für den einen ist einer weniger für den anderen."],
          [["İki mutlak değerin işaretini aralıkta doğru açar.", "Removes both absolute values with correct signs.", "Löst beide Beträge mit richtigem Vorzeichen auf."], ["x'lerin sadeleştiğini ve sonucun {L} olduğunu gösterir.", "Shows that x cancels and the result is {L}.", "Zeigt, dass x wegfällt und {L} bleibt."]]),
      ],
    },
    // --- 2) termostat gücü: P = k·|T − H| ---
    {
      vars: { H: { min: 19, max: 24 }, k: { min: 2, max: 5 }, t1: { min: 3, max: 8 }, m: { min: 2, max: 7 }, q: { min: 2, max: 6 } },
      where: ["m != t1", "q != m"],
      text: gir("Bir iklimlendirme cihazı odayı {H} °C'de tutmaya çalışıyor. Cihazın çektiği güç, oda sıcaklığı T ile {H} °C arasındaki farkla orantılıdır: P(T) = {k} · |T − {H}| (P yüz watt cinsinden).",
        "An air-conditioning unit tries to keep a room at {H} °C. The power it draws is proportional to the gap between the room temperature T and {H} °C: P(T) = {k} · |T − {H}| (P in hundreds of watts).",
        "Ein Klimagerät versucht, einen Raum auf {H} °C zu halten. Seine Leistung ist proportional zum Abstand der Raumtemperatur T von {H} °C: P(T) = {k} · |T − {H}| (P in Hundert Watt)."),
      figure: (v, f) => kirik(f, [[v.H - 9, 9 * v.k], [v.H, 0], [v.H + 9, 9 * v.k]], [v.H - 10, v.H + 10], [0, 10 * v.k], { xad: "T (°C)", yad: L(f, "P (yüz W)", "P (100 W)", "P (100 W)"), xt: [[v.H, f.n(v.H)]], yt: [[9 * v.k, f.n(9 * v.k)]], kesik: [[v.H - 9, 9 * v.k, v.H - 9, 0]], et: [[v.H - 9, -1.4 * v.k, f.n(v.H - 9)]] }),
      parts: [
        say(2, "k * t1", ["Oda {=H-t1} °C iken cihaz kaç yüz watt çeker?", "How many hundred watts does the unit draw when the room is at {=H-t1} °C?", "Wie viele Hundert Watt nimmt das Gerät bei {=H-t1} °C auf?"],
          ["P({=H-t1}) = {k} · |{=H-t1} − {H}| = {k} · {t1} = {=k*t1}.", "P({=H-t1}) = {k} · |{=H-t1} − {H}| = {k} · {t1} = {=k*t1}.", "P({=H-t1}) = {k} · |{=H-t1} − {H}| = {k} · {t1} = {=k*t1}."]),
        say(2, "2 * H", ["Cihazın {=k*m} yüz watt çektiği iki sıcaklığın toplamı kaçtır?", "What is the sum of the two temperatures at which the unit draws {=k*m} hundred watts?", "Wie groß ist die Summe der beiden Temperaturen, bei denen das Gerät {=k*m} Hundert Watt aufnimmt?"],
          ["|T − {H}| = {m}: T = {=H-m} ya da T = {=H+m}. Toplam {=2*H}.", "|T − {H}| = {m}: T = {=H-m} or T = {=H+m}. Sum {=2*H}.", "|T − {H}| = {m}: T = {=H-m} oder T = {=H+m}. Summe {=2*H}."],
          { partial: [{ points: 1, text: L3("İki sıcaklıktan birini doğru bulur.", "Finds one of the two temperatures.", "Findet eine der beiden Temperaturen.") }] }),
        say(2, "2 * m", ["Bu iki sıcaklık arasındaki fark kaç °C'dir?", "What is the difference between these two temperatures in °C?", "Wie groß ist der Unterschied der beiden Temperaturen in °C?"],
          ["{=H+m} − {=H-m} = {=2*m}.", "{=H+m} − {=H-m} = {=2*m}.", "{=H+m} − {=H-m} = {=2*m}."]),
        say(2, "2 * q + 1", ["Cihazın en çok {=k*q} yüz watt çektiği kaç tam sayı sıcaklık değeri vardır?", "For how many integer temperatures does the unit draw at most {=k*q} hundred watts?", "Bei wie vielen ganzzahligen Temperaturen nimmt das Gerät höchstens {=k*q} Hundert Watt auf?"],
          ["{k} · |T − {H}| ≤ {=k*q} ⇔ |T − {H}| ≤ {q} ⇔ {=H-q} ≤ T ≤ {=H+q}: {=2*q+1} değer.", "{k} · |T − {H}| ≤ {=k*q} ⇔ |T − {H}| ≤ {q} ⇔ {=H-q} ≤ T ≤ {=H+q}: {=2*q+1} values.", "{k} · |T − {H}| ≤ {=k*q} ⇔ |T − {H}| ≤ {q} ⇔ {=H-q} ≤ T ≤ {=H+q}: {=2*q+1} Werte."]),
        yazi(["Cihazın aynı gücü iki farklı sıcaklıkta çekmesini mutlak değerin anlamıyla açıklayınız. Bu iki sıcaklık {H} °C'ye göre nasıl konumlanır?", "Explain with the meaning of absolute value why the unit draws the same power at two different temperatures. How are these temperatures placed relative to {H} °C?", "Erkläre mit der Bedeutung des Betrags, warum das Gerät bei zwei verschiedenen Temperaturen dieselbe Leistung aufnimmt. Wie liegen diese Temperaturen zu {H} °C?"],
          ["|T − {H}|, T'nin {H} °C'ye uzaklığıdır; yön önemli değildir. Oda {H} °C'den aynı miktar soğuk ya da sıcak olduğunda uzaklık aynıdır, bu yüzden güç de aynıdır. İki sıcaklık {H} °C'ye göre simetriktir: biri {H} °C altında, öbürü aynı miktar üstündedir.", "|T − {H}| is the distance of T from {H} °C, regardless of direction. A room that is equally colder or warmer has the same distance, so the same power. The two temperatures are symmetric about {H} °C: one below, the other the same amount above.", "|T − {H}| ist der Abstand von T zu {H} °C, unabhängig von der Richtung. Ist der Raum gleich viel kälter oder wärmer, ist der Abstand gleich, also auch die Leistung. Die beiden Temperaturen liegen symmetrisch zu {H} °C: eine darunter, die andere gleich weit darüber."],
          [["Mutlak değeri uzaklık olarak yorumlar.", "Interprets absolute value as distance.", "Deutet den Betrag als Abstand."], ["İki sıcaklığın {H} °C'ye göre simetrik olduğunu belirtir.", "States that the two temperatures are symmetric about {H} °C.", "Nennt die Symmetrie um {H} °C."]]),
      ],
    },
    // --- 3) parkur profili: y = c − |x − m| ---
    {
      vars: { m: { min: 4, max: 9 }, r: { min: 1, max: 4 }, u: { min: 2, max: 8 }, c: "m + r" },
      where: ["u < m"],
      text: gir("Bir dağ bisikleti parkurunun yükseklik profili y = {c} − |x − {m}| ile modelleniyor. Burada x başlangıç noktasına olan yatay uzaklık (km), y ise deniz seviyesine göre yüksekliktir (yüz metre). Parkur, x = 0 ile x = {=2*m} arasında uzanır.",
        "The height profile of a mountain-bike trail is modelled by y = {c} − |x − {m}|, where x is the horizontal distance from the start (km) and y the height above sea level (hundreds of metres). The trail runs from x = 0 to x = {=2*m}.",
        "Das Höhenprofil einer Mountainbike-Strecke wird durch y = {c} − |x − {m}| beschrieben; x ist der waagerechte Abstand vom Start (km), y die Höhe über dem Meer (Hundert Meter). Die Strecke reicht von x = 0 bis x = {=2*m}."),
      figure: (v, f) => kirik(f, [[0, v.r], [v.m, v.c], [2 * v.m, v.r]], [0, 2 * v.m + 4], [0, v.c + 1], { xad: "x (km)", yad: L(f, "y (yüz m)", "y (100 m)", "y (100 m)"), xt: [[v.m, f.n(v.m)], [2 * v.m, f.n(2 * v.m)]], kesik: [[v.m, 0, v.m, v.c]], et: [[v.m, v.c + 0.55, L(f, "zirve", "summit", "Gipfel")]] }),
      parts: [
        say(2, "c", ["Parkurun en yüksek noktası kaç yüz metredir?", "How high is the highest point of the trail, in hundreds of metres?", "Wie hoch ist der höchste Punkt der Strecke in Hundert Metern?"],
          ["|x − {m}| ≥ 0 olduğundan y ≤ {c}; eşitlik x = {m} için olur.", "Since |x − {m}| ≥ 0, y ≤ {c}; equality at x = {m}.", "Da |x − {m}| ≥ 0, ist y ≤ {c}; Gleichheit bei x = {m}."]),
        say(2, "r", ["Başlangıç noktasının yüksekliği kaç yüz metredir?", "How high is the starting point, in hundreds of metres?", "Wie hoch liegt der Startpunkt in Hundert Metern?"],
          ["y(0) = {c} − |0 − {m}| = {c} − {m} = {r}.", "y(0) = {c} − |0 − {m}| = {c} − {m} = {r}.", "y(0) = {c} − |0 − {m}| = {c} − {m} = {r}."]),
        say(2, "2 * u", ["Yüksekliğin {=c-u} yüz metre olduğu iki nokta arasındaki yatay uzaklık kaç km'dir?", "How far apart, horizontally in km, are the two points at height {=c-u} hundred metres?", "Wie weit liegen die beiden Punkte in {=c-u} Hundert Metern Höhe waagerecht auseinander (km)?"],
          ["{c} − |x − {m}| = {=c-u} ⇔ |x − {m}| = {u}: x = {=m-u} ya da x = {=m+u}. Uzaklık {=2*u} km.", "{c} − |x − {m}| = {=c-u} ⇔ |x − {m}| = {u}: x = {=m-u} or x = {=m+u}. Distance {=2*u} km.", "{c} − |x − {m}| = {=c-u} ⇔ |x − {m}| = {u}: x = {=m-u} oder x = {=m+u}. Abstand {=2*u} km."],
          { partial: [{ points: 1, text: L3("İki noktanın x değerlerini bulur.", "Finds the x values of both points.", "Findet die x-Werte beider Punkte.") }] }),
        say(2, "2 * u + 1", ["Parkurdaki kilometre taşlarından (x tam sayı) kaç tanesi en az {=c-u} yüz metre yüksekliktedir?", "How many of the kilometre posts on the trail (x an integer) are at least {=c-u} hundred metres high?", "Wie viele Kilometersteine der Strecke (x ganzzahlig) liegen mindestens {=c-u} Hundert Meter hoch?"],
          ["|x − {m}| ≤ {u} ⇔ {=m-u} ≤ x ≤ {=m+u}: {=2*u+1} taş.", "|x − {m}| ≤ {u} ⇔ {=m-u} ≤ x ≤ {=m+u}: {=2*u+1} posts.", "|x − {m}| ≤ {u} ⇔ {=m-u} ≤ x ≤ {=m+u}: {=2*u+1} Steine."]),
        yazi(["Bir bisikletli \"Zirveye çıkış inişten daha diktir\" diyor. Modele göre bu görüşü değerlendiriniz.", "A cyclist says the climb to the summit is steeper than the descent. Evaluate this claim using the model.", "Jemand sagt, der Anstieg zum Gipfel sei steiler als die Abfahrt. Bewerte die Aussage mit dem Modell."],
          ["Görüş yanlıştır. x ≤ {m} iken y = x + {r}, x ≥ {m} iken y = {=c+m} − x olur. Çıkışta her kilometrede yükseklik 100 m artar, inişte her kilometrede 100 m azalır; iki bölümün dikliği aynıdır ve profil x = {m} doğrusuna göre simetriktir.", "The claim is false. For x ≤ {m}, y = x + {r}; for x ≥ {m}, y = {=c+m} − x. On the climb the height rises 100 m per kilometre, on the descent it falls 100 m per kilometre; both parts are equally steep and the profile is symmetric about x = {m}.", "Die Aussage ist falsch. Für x ≤ {m} ist y = x + {r}, für x ≥ {m} ist y = {=c+m} − x. Beim Anstieg steigt die Höhe je Kilometer um 100 m, bei der Abfahrt fällt sie um 100 m; beide Teile sind gleich steil, das Profil ist symmetrisch zu x = {m}."],
          [["Fonksiyonu iki parçalı olarak yazar.", "Writes the function in two pieces.", "Schreibt die Funktion in zwei Teilen."], ["İki parçada değişim hızının aynı büyüklükte olduğunu gösterir.", "Shows both parts change at the same rate.", "Zeigt die gleiche Änderungsrate in beiden Teilen."], ["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."]]),
      ],
    },
    // --- 4) iki istasyona uzaklık: |x − a| = 2|x − b| ---
    {
      vars: { a: { min: 2, max: 10 }, j: { min: 1, max: 3 }, b: "a + 6 * j" },
      where: [],
      text: gir("Düz bir karayolunun {a}. kilometresinde A baz istasyonu, {b}. kilometresinde B baz istasyonu bulunuyor. Yolda x. kilometredeki bir telefonun istasyonlara uzaklıkları |x − {a}| ve |x − {b}| km'dir.",
        "On a straight highway there is a mobile base station A at kilometre {a} and a station B at kilometre {b}. A phone at kilometre x is |x − {a}| km from A and |x − {b}| km from B.",
        "An einer geraden Landstraße steht bei Kilometer {a} der Mobilfunkmast A und bei Kilometer {b} der Mast B. Ein Telefon bei Kilometer x ist |x − {a}| km von A und |x − {b}| km von B entfernt."),
      figure: (v, f) => dogru(f, v.a - 2, v.a + 12 * v.j + 2, [[v.a, "A"], [v.b, "B"], [v.a + 12 * v.j, "", "obj", "?"]], "km"),
      parts: [
        say(2, "a + 3 * j", ["Telefon iki istasyona eşit uzaklıkta ise kaçıncı kilometrededir?", "At which kilometre is the phone if it is equally far from both stations?", "Bei welchem Kilometer ist das Telefon, wenn es von beiden Masten gleich weit entfernt ist?"],
          ["|x − {a}| = |x − {b}| ⇒ x = ({a} + {b}) / 2 = {=a+3*j}.", "|x − {a}| = |x − {b}| ⇒ x = ({a} + {b}) / 2 = {=a+3*j}.", "|x − {a}| = |x − {b}| ⇒ x = ({a} + {b}) / 2 = {=a+3*j}."]),
        say(2, "a + 12 * j", ["Telefonun A'ya uzaklığı B'ye uzaklığının 2 katıdır ve telefon B'nin ötesindedir. Telefon kaçıncı kilometrededir?", "The phone is twice as far from A as from B and lies beyond B. At which kilometre is it?", "Das Telefon ist doppelt so weit von A wie von B entfernt und liegt hinter B. Bei welchem Kilometer ist es?"],
          ["x &gt; {b}: x − {a} = 2(x − {b}) ⇒ x = 2 · {b} − {a} = {=a+12*j}.", "x &gt; {b}: x − {a} = 2(x − {b}) ⇒ x = 2 · {b} − {a} = {=a+12*j}.", "x &gt; {b}: x − {a} = 2(x − {b}) ⇒ x = 2 · {b} − {a} = {=a+12*j}."]),
        say(2, "a + 4 * j", ["Aynı koşulu A ile B arasında sağlayan nokta kaçıncı kilometrededir?", "Which kilometre between A and B satisfies the same condition?", "Welcher Kilometer zwischen A und B erfüllt dieselbe Bedingung?"],
          ["{a} &lt; x &lt; {b}: x − {a} = 2({b} − x) ⇒ 3x = {=3*a+12*j} ⇒ x = {=a+4*j}.", "{a} &lt; x &lt; {b}: x − {a} = 2({b} − x) ⇒ 3x = {=3*a+12*j} ⇒ x = {=a+4*j}.", "{a} &lt; x &lt; {b}: x − {a} = 2({b} − x) ⇒ 3x = {=3*a+12*j} ⇒ x = {=a+4*j}."],
          { partial: [{ points: 1, text: L3("Denklemi aralığa göre doğru kurar.", "Sets up the equation correctly for the interval.", "Stellt die Gleichung für das Intervall richtig auf.") }] }),
        say(2, "3 * j", ["A ile B arasındaki kilometre taşlarından (x tam sayı, {a} ≤ x ≤ {b}) kaç tanesi B'ye A'dan daha yakındır?", "How many kilometre posts between A and B (x an integer, {a} ≤ x ≤ {b}) are closer to B than to A?", "Wie viele Kilometersteine zwischen A und B (x ganzzahlig, {a} ≤ x ≤ {b}) liegen näher an B als an A?"],
          ["|x − {b}| &lt; |x − {a}| ⇔ x &gt; {=a+3*j}; {=a+3*j+1} ≤ x ≤ {b}: {=3*j} taş.", "|x − {b}| &lt; |x − {a}| ⇔ x &gt; {=a+3*j}; {=a+3*j+1} ≤ x ≤ {b}: {=3*j} posts.", "|x − {b}| &lt; |x − {a}| ⇔ x &gt; {=a+3*j}; {=a+3*j+1} ≤ x ≤ {b}: {=3*j} Steine."]),
        yazi(["|x − {a}| = 2 · |x − {b}| denkleminin neden iki çözümü olduğunu, yolu bölgelere ayırarak açıklayınız. {a}. kilometreden önce bir çözüm olabilir mi?", "Explain, by splitting the road into regions, why |x − {a}| = 2 · |x − {b}| has two solutions. Can there be a solution before kilometre {a}?", "Erkläre durch Aufteilen der Straße in Bereiche, warum |x − {a}| = 2 · |x − {b}| zwei Lösungen hat. Kann es vor Kilometer {a} eine Lösung geben?"],
          ["Mutlak değerler {a} ve {b} noktalarında işaret değiştirir; yol üç bölgeye ayrılır. x &lt; {a} iken denklem {a} − x = 2({b} − x) olur ve x = {=a+12*j} verir; bu değer bölgede olmadığından çözüm yoktur. A ile B arasında x = {=a+4*j}, B'nin ötesinde x = {=a+12*j} bulunur. Bu yüzden iki çözüm vardır.", "The absolute values change sign at {a} and {b}, giving three regions. For x &lt; {a} the equation is {a} − x = 2({b} − x), giving x = {=a+12*j}, which is not in that region, so no solution there. Between A and B we get x = {=a+4*j}, beyond B x = {=a+12*j}. Hence two solutions.", "Die Beträge wechseln bei {a} und {b} das Vorzeichen; es gibt drei Bereiche. Für x &lt; {a} lautet die Gleichung {a} − x = 2({b} − x) und liefert x = {=a+12*j}, das nicht im Bereich liegt: keine Lösung. Zwischen A und B ist x = {=a+4*j}, hinter B x = {=a+12*j}. Also zwei Lösungen."],
          [["Yolu üç bölgeye ayırır.", "Splits the road into three regions.", "Teilt die Straße in drei Bereiche."], ["Her bölgede denklemi doğru çözer.", "Solves the equation correctly in each region.", "Löst die Gleichung in jedem Bereich richtig."], ["{a}. kilometreden önce çözüm olmadığını gerekçelendirir.", "Justifies that there is no solution before {a}.", "Begründet, dass es vor {a} keine Lösung gibt."]]),
      ],
    },
    // --- 5) depo yeri: C(x) = p|x − a| + q|x − b| ---
    {
      vars: { a: { min: 2, max: 8 }, h: { min: 3, max: 8 }, p: { min: 4, max: 9 }, q: { min: 1, max: 5 }, L: "2 * h", b: "a + L" },
      where: ["p > q"],
      text: gir("Bir karayolunun {a}. kilometresindeki A fabrikasından her gün {p}, {b}. kilometresindeki B fabrikasından her gün {q} kamyon ürün çıkıyor. Ürünler aynı yol üzerinde x. kilometreye kurulacak bir depoya taşınacak. Günlük yakıt gideri C(x) = {p} · |x − {a}| + {q} · |x − {b}| yüz TL'dir.",
        "Every day {p} lorries leave factory A at kilometre {a} of a highway and {q} lorries leave factory B at kilometre {b}. The goods go to a warehouse to be built at kilometre x of the same road. The daily fuel cost is C(x) = {p} · |x − {a}| + {q} · |x − {b}| hundred TL.",
        "Täglich verlassen {p} Lkw die Fabrik A bei Kilometer {a} einer Landstraße und {q} Lkw die Fabrik B bei Kilometer {b}. Die Waren kommen in ein Lager, das bei Kilometer x an derselben Straße gebaut wird. Die täglichen Treibstoffkosten sind C(x) = {p} · |x − {a}| + {q} · |x − {b}| Hundert TL."),
      figure: (v, f) => dogru(f, v.a - 2, v.b + 2, [[v.a, "A (" + f.n(v.p) + ")"], [v.b, "B (" + f.n(v.q) + ")"], [v.a + v.h, L(f, "depo?", "depot?", "Lager?"), "obj"]], "km"),
      parts: [
        say(2, "p * L", ["Depo B fabrikasının yanına (x = {b}) kurulursa günlük gider kaç yüz TL olur?", "What is the daily cost in hundred TL if the warehouse is built next to factory B (x = {b})?", "Wie hoch sind die täglichen Kosten in Hundert TL, wenn das Lager bei Fabrik B (x = {b}) steht?"],
          ["C({b}) = {p} · {L} + {q} · 0 = {=p*L}.", "C({b}) = {p} · {L} + {q} · 0 = {=p*L}.", "C({b}) = {p} · {L} + {q} · 0 = {=p*L}."]),
        say(2, "(p + q) * h", ["Depo iki fabrikanın tam ortasına kurulursa günlük gider kaç yüz TL olur?", "What is the daily cost in hundred TL if the warehouse is exactly halfway between the factories?", "Wie hoch sind die täglichen Kosten in Hundert TL, wenn das Lager genau in der Mitte liegt?"],
          ["Orta nokta x = {=a+h}: C = {p} · {h} + {q} · {h} = {=(p+q)*h}.", "Midpoint x = {=a+h}: C = {p} · {h} + {q} · {h} = {=(p+q)*h}.", "Mittelpunkt x = {=a+h}: C = {p} · {h} + {q} · {h} = {=(p+q)*h}."]),
        say(2, "a", ["Günlük giderin en küçük olması için depo kaçıncı kilometreye kurulmalıdır?", "At which kilometre should the warehouse be built to make the daily cost smallest?", "Bei welchem Kilometer sollte das Lager stehen, damit die täglichen Kosten am kleinsten sind?"],
          ["{a} ≤ x ≤ {b} iken C(x) = {p}(x − {a}) + {q}({b} − x) olur; x 1 artınca C, {p} − {q} = {=p-q} artar, yani C artandır. Dışarıda C daha da büyüktür. En küçük değer x = {a} için.", "For {a} ≤ x ≤ {b}, C(x) = {p}(x − {a}) + {q}({b} − x); when x grows by 1, C grows by {p} − {q} = {=p-q}, so C increases. Outside, C is even larger. Smallest at x = {a}.", "Für {a} ≤ x ≤ {b} ist C(x) = {p}(x − {a}) + {q}({b} − x); wächst x um 1, wächst C um {p} − {q} = {=p-q}, C steigt also. Außerhalb ist C noch größer. Minimum bei x = {a}."],
          { partial: [{ points: 1, text: L3("Fabrikalar arasında C(x)'i doğrusal olarak yazar.", "Writes C(x) as a linear function between the factories.", "Schreibt C(x) zwischen den Fabriken linear.") }] }),
        say(2, "q * L", ["En küçük günlük gider kaç yüz TL'dir?", "What is the smallest daily cost in hundred TL?", "Wie hoch sind die kleinsten täglichen Kosten in Hundert TL?"],
          ["C({a}) = {p} · 0 + {q} · {L} = {=q*L}.", "C({a}) = {p} · 0 + {q} · {L} = {=q*L}.", "C({a}) = {p} · 0 + {q} · {L} = {=q*L}."]),
        yazi(["Bir yönetici \"Depoyu iki fabrikanın ortasına kuralım, herkes için adil olur\" diyor. Bu önerinin maliyet açısından neden en iyi seçim olmadığını açıklayınız.", "A manager suggests building the warehouse halfway between the factories to be fair. Explain why this is not the cheapest choice.", "Jemand schlägt vor, das Lager in der Mitte zu bauen, das sei fair. Erkläre, warum das nicht die günstigste Wahl ist."],
          ["Depo A'dan B'ye doğru 1 km kaydırılınca A'dan gelen {p} kamyonun her biri 1 km fazla, B'den gelen {q} kamyonun her biri 1 km az yol alır. Gider {p} − {q} = {=p-q} yüz TL artar. Bu yüzden depo, daha çok kamyonun çıktığı A fabrikasına yaklaştıkça ucuzlar; ortada gider {=(p+q)*h}, A'da {=q*L} yüz TL'dir.", "Moving the warehouse 1 km from A towards B makes each of the {p} lorries from A drive 1 km more and each of the {q} lorries from B 1 km less. The cost rises by {p} − {q} = {=p-q} hundred TL. So it gets cheaper closer to A, where more lorries start; halfway it costs {=(p+q)*h}, at A {=q*L} hundred TL.", "Verschiebt man das Lager um 1 km von A Richtung B, fahren die {p} Lkw aus A je 1 km mehr und die {q} aus B je 1 km weniger. Die Kosten steigen um {p} − {q} = {=p-q} Hundert TL. Näher an A, wo mehr Lkw starten, wird es also billiger; in der Mitte kostet es {=(p+q)*h}, bei A {=q*L} Hundert TL."],
          [["Kaydırmanın gideri {=p-q} artırdığını gösterir.", "Shows that a shift raises the cost by {=p-q}.", "Zeigt, dass eine Verschiebung die Kosten um {=p-q} erhöht."], ["Ortadaki ve A'daki giderleri karşılaştırır.", "Compares the cost at the midpoint and at A.", "Vergleicht die Kosten in der Mitte und bei A."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-mutlak-karar", topic: "mat-mutlak", level: 3, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
