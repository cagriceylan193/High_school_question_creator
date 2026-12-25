// MATEMATİK · 11. sınıf (Maarif MAT.11 Trigonometri, Olasılık, Analitik Geometri): güneş ışınının açısından direk ve
// gölge (tan 37° = 3/4); iki spor kulübü üyeliğinde Venn şemasıyla olasılık ve koşullu olasılık; sinyal kulesinin düz
// yola uzaklığında nokta–doğru uzaklığı (şekilli) (#281). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-golge-venn-sinyal.js 3-4-5 üçgenini ölçekleyerek, öğrencileri
// tek tek listeleyip sayarak, doğruyu ve çemberi koordinatla kesiştirerek bağımsız olarak hesaplar.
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
  // tek direk: gölge ucu tx, direk xp, zemin yb; piksel boyları
  const direk = (s, f, xp, yb, gpx, hpx, o = {}) => {
    const tx = xp - gpx, hy = Math.hypot(gpx, hpx);
    s.add(f.rect(xp - 4, yb - hpx, 8, hpx, o.agac ? "liq3" : "obj"), f.rect(xp - 4, yb - hpx, 8, hpx, "ln"));
    if (o.agac) s.add(f.circle(xp, yb - hpx, Math.max(8, hpx * 0.18), "liq3"), f.circle(xp, yb - hpx, Math.max(8, hpx * 0.18), "ln"));
    s.add(f.line(tx, yb, xp, yb, "acc"));
    if (!o.isinsiz) s.add(f.line(tx, yb, xp, yb - hpx, "dash"));
    if (o.aci) s.add(f.path(`M${tx + 22},${yb} A22,22 0 0,0 ${tx + (22 * gpx) / hy},${yb - (22 * hpx) / hy}`, "thin"), f.text(tx + 30, yb - 7, o.aci, { size: 10, a: "start", halo: true }));
    if (o.hl) s.add(f.text(xp + (o.agac ? 14 : 10), Math.min(yb - hpx / 2, yb - 14), o.hl, { size: 12, cls: "b", a: "start" }));
    if (o.gl) s.add(f.text(tx + gpx / 2, yb + 16, o.gl, { size: 12, cls: "b" }));
    if (o.il) s.add(f.text(tx + gpx / 2 - 8, yb - hpx / 2 - 8, o.il, { size: 12, cls: "b", a: "end", halo: true }));
  };
  const golge = (f, g, h, o = {}) => {
    const s = f.svg(320, 200), yb = 170, sc = Math.min(170 / g, 100 / h), gpx = g * sc, hpx = h * sc, xp = 40 + gpx;
    s.add(f.line(10, yb, 310, yb, "ln"));
    s.add(f.line(xp, yb - hpx, xp + gpx * 0.3, yb - hpx - hpx * 0.3, "dash"), f.circle(xp + gpx * 0.3 + 8, yb - hpx * 1.3 - 6, 8, "liq2"));
    direk(s, f, xp, yb, gpx, hpx, o);
    return s;
  };
  // iki açıda tek direk: g1 > g2
  const golge2 = (f, h, g1, g2, a1, a2) => {
    const s = f.svg(320, 210), yb = 170, sc = Math.min(220 / g1, 110 / h), hpx = h * sc, xp = 30 + g1 * sc;
    s.add(f.line(10, yb, 310, yb, "ln"));
    direk(s, f, xp, yb, g1 * sc, hpx, { aci: a1 + "°" });
    direk(s, f, xp, yb, g2 * sc, hpx, { aci: a2 + "°", hl: h + " m" });
    s.add(f.line(xp - g1 * sc, yb + 10, xp - g2 * sc, yb + 10, "thin"), f.text(xp - ((g1 + g2) * sc) / 2, yb + 24, "?", { size: 12, cls: "b" }));
    return s;
  };
  // çubuk ve ağaç
  const cubukAgac = (f, a1, b1, h2, b2) => {
    const s = f.svg(320, 200), yb = 170, sc = Math.min(210 / (b1 + b2), 120 / h2), x1 = 24 + b1 * sc, x2 = x1 + 40 + b2 * sc;
    s.add(f.line(10, yb, 310, yb, "ln"));
    direk(s, f, x1, yb, b1 * sc, a1 * sc, { hl: a1 + " m", gl: b1 + " m" });
    direk(s, f, x2, yb, b2 * sc, h2 * sc, { agac: true, hl: "?", gl: b2 + " m" });
    return s;
  };
  // Venn şeması
  const venn = (f, n, a, b, c, alt, vurgu) => {
    const s = f.svg(320, 214);
    s.add(f.rect(10, 14, 300, 178, "ghost", 6), f.rect(10, 14, 300, 178, "ln", 6));
    s.add(f.circle(128, 108, 58, vurgu === "a" ? "liq2" : "liq"), f.circle(192, 108, 58, vurgu === "b" ? "liq2" : "liq3"));
    s.add(f.circle(128, 108, 58, "ln"), f.circle(192, 108, 58, "ln"));
    s.add(f.text(100, 36, L(f, "Futbol: " + a, "Football: " + a, "Fußball: " + a), { size: 11, cls: "b" }), f.text(222, 36, L(f, "Basketbol: " + b, "Basketball: " + b, "Basketball: " + b), { size: 11, cls: "b" }));
    s.add(f.text(160, 108, String(c), { size: 13, cls: "b", halo: true }));
    s.add(f.text(302, 182, L(f, n + " öğrenci", n + " students", n + " Schüler"), { size: 10, cls: "mut", a: "end" }));
    s.add(f.text(160, 208, alt, { size: 11, cls: "mut" }));
    return s;
  };
  // koordinat düzlemi: doğrular [[A, B, R]], kule, çember, dik
  const duzlem = (f, A, B, Rs, o = {}) => {
    const s = f.svg(320, 210), ox = 34, oy = 186;
    let X = Math.max(...Rs.map((R) => R / A)), Y = Math.max(...Rs.map((R) => R / B));
    if (o.kule) { X = Math.max(X, o.kule[0] + (o.r || 0)); Y = Math.max(Y, o.kule[1] + (o.r || 0)); }
    const sc = Math.min(260 / (X * 1.08), 166 / (Y * 1.08)), P = (x, y) => [ox + x * sc, oy - y * sc];
    s.add(f.arrow(ox, oy, 312, oy, "thin"), f.arrow(ox, oy, ox, 8, "thin"), f.text(312, oy + 12, "x", { size: 11, a: "end" }), f.text(ox - 8, 14, "y", { size: 11, a: "end" }), f.text(ox - 6, oy + 12, "O", { size: 10, a: "end" }));
    if (o.kenar) { const R = Rs[0], p = P(R / A, 0), q = P(0, R / B); s.add(f.poly([P(0, 0), p, q], "liq"), f.text(p[0], oy + 14, String(R / A), { size: 11 }), f.text(ox - 10, q[1], String(R / B), { size: 11, a: "end" })); }
    Rs.forEach((R) => { const p = P(R / A, 0), q = P(0, R / B); s.add(f.line(p[0], p[1], q[0], q[1], "ln thick")); });
    if (Rs.length > 1) { const N = A * A + B * B, p = P((A * Rs[0]) / N, (B * Rs[0]) / N), q = P((A * Rs[1]) / N, (B * Rs[1]) / N); s.add(f.line(p[0], p[1], q[0], q[1], "dash"), f.text((p[0] + q[0]) / 2 + 8, (p[1] + q[1]) / 2, "?", { size: 12, cls: "b", a: "start", halo: true })); }
    if (o.kule) {
      const [u, v] = o.kule, N = Math.hypot(A, B), D = (A * u + B * v - Rs[0]) / N, ft = [u - (A * D) / N, v - (B * D) / N], k = P(u, v), fp = P(ft[0], ft[1]);
      if (o.r) {
        s.add(f.circle(k[0], k[1], o.r * sc, "dash"));
        const hc = Math.sqrt(Math.max(0, o.r * o.r - D * D)), e1 = P(ft[0] + (B * hc) / N, ft[1] - (A * hc) / N), e2 = P(ft[0] - (B * hc) / N, ft[1] + (A * hc) / N);
        s.add(f.line(e1[0], e1[1], e2[0], e2[1], "acc"));
      }
      if (!o.r || o.dik) s.add(f.line(k[0], k[1], fp[0], fp[1], "dash"));
      s.add(f.poly([[k[0] - 6, k[1] + 4], [k[0] + 6, k[1] + 4], [k[0], k[1] - 14]], "obj"), f.poly([[k[0] - 6, k[1] + 4], [k[0] + 6, k[1] + 4], [k[0], k[1] - 14]], "ln"), f.dot(k[0], k[1] + 4));
      s.add(f.text(k[0] + 9, k[1] - 6, "(" + u + ", " + v + ")", { size: 10, a: "start", halo: true }));
      if (!o.r) s.add(f.text((k[0] + fp[0]) / 2 + 8, (k[1] + fp[1]) / 2 + 2, "?", { size: 12, cls: "b", a: "start", halo: true }));
    }
    if (o.alt) s.add(f.text(312, 22, o.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };

  const SEKIL = {
    "mat-11-golge-aci": [
      (v, f) => golge(f, v.g, v.h, { aci: v.a + "°", gl: v.g + " m", hl: "?" }),
      (v, f) => golge(f, v.g, v.h, { aci: v.a + "°", gl: "?", hl: v.h + " m" }),
      (v, f) => golge2(f, v.h, v.g1, v.g2, 37, 53),
      (v, f) => cubukAgac(f, v.a1, v.b1, v.x, v.b2),
      (v, f) => golge(f, v.g, v.h, { aci: v.a + "°", il: v.Lp + " m", hl: "?" }),
    ],
    "mat-11-venn-olasilik": [
      (v, f) => venn(f, v.n, v.a, v.b, v.c, L(f, "P(ikisi de) = ?", "P(both) = ?", "P(beide) = ?")),
      (v, f) => venn(f, v.n, v.a, v.b, v.c, L(f, "P(en az biri) = ?", "P(at least one) = ?", "P(mindestens eins) = ?")),
      (v, f) => venn(f, v.n, v.a, v.b, v.c, L(f, "P(yalnız futbol) = ?", "P(football only) = ?", "P(nur Fußball) = ?"), "a"),
      (v, f) => venn(f, v.n, v.a, v.b, v.c, L(f, "P(basketbol | futbol) = ?", "P(basketball | football) = ?", "P(Basketball | Fußball) = ?"), "a"),
      (v, f) => venn(f, v.n, v.a, v.b, v.c, L(f, "P(hiçbiri) = ?", "P(neither) = ?", "P(keins) = ?")),
    ],
    "mat-11-sinyal-kulesi": [
      (v, f) => duzlem(f, v.A, v.B, [v.R], { kule: [v.u, v.v] }),
      (v, f) => duzlem(f, v.A, v.B, [v.R], { kule: [v.u, v.v], r: v.r, alt: L(f, "menzil " + v.r + " km", "range " + v.r + " km", "Reichweite " + v.r + " km") }),
      (v, f) => duzlem(f, v.A, v.B, [v.R, v.R2], { alt: L(f, "iki yol arası = ?", "gap between roads = ?", "Abstand der Straßen = ?") }),
      (v, f) => duzlem(f, v.A, v.B, [v.R], { kenar: true, alt: L(f, "alan = ?", "area = ?", "Fläche = ?") }),
      (v, f) => duzlem(f, v.A, v.B, [v.R], { kenar: true, alt: L(f, "yol parçası = ?", "road segment = ?", "Straßenstück = ?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Gölge ve açı ----------
  const GA = { j: { min: 1, max: 2 }, a: "pick(j, 37, 53)", m: { min: 1, max: 8 }, h: "pick(j, 3, 4) * m", g: "pick(j, 4, 3) * m" };
  const NOT = T(" (tan 37° = 3/4, tan 53° = 4/3 alınız.)", " (tan 37° = 3/4, tan 53° = 4/3)", " (tan 37° = 3/4, tan 53° = 4/3)");
  const NOTS = T(" (sin 37° = 0,6, sin 53° = 0,8 alınız.)", " (sin 37° = 0.6, sin 53° = 0.8)", " (sin 37° = 0,6, sin 53° = 0,8)");
  const ek = (t, n) => T(t.tr + n.tr, t.en + n.en, t.de + n.de);
  add({
    id: "mat-11-golge-aci", topic: "mat-trigonometri", level: 1,
    ...K({ ...GA, x: "h", d1: "g", d2: "5 * m", d3: "2 * h", d4: "g + h" }, [],
      ek(T("Güneş ışınlarının yerle {a}° açı yaptığı bir anda şekildeki direğin gölgesi {g} m uzunluğundadır. Direğin boyu kaç m'dir?",
        "At a moment when the sun's rays make an angle of {a}° with the ground, the pole casts a shadow {g} m long. How tall is the pole, in m?",
        "In einem Moment, in dem die Sonnenstrahlen mit dem Boden einen Winkel von {a}° bilden, wirft der Mast einen {g} m langen Schatten. Wie hoch ist der Mast, in m?"), NOT),
      S(["Direk, gölge ve ışın bir dik üçgen oluşturur; {a}° açısı gölgenin ucundadır.", "tan {a}° = direk / gölge ⇒ direk = {g} · tan {a}°.", "Direk = {x} m."],
        ["Pole, shadow and ray form a right triangle; the {a}° angle is at the tip of the shadow.", "tan {a}° = pole / shadow ⇒ pole = {g} · tan {a}°.", "Pole = {x} m."],
        ["Mast, Schatten und Strahl bilden ein rechtwinkliges Dreieck; der Winkel {a}° liegt an der Schattenspitze.", "tan {a}° = Mast / Schatten ⇒ Mast = {g} · tan {a}°.", "Mast = {x} m."]), { unit: "m" }),
    // Kurgular: boy, gölge, iki saatteki gölge farkı, çubukla orantı, ışın uzunluğundan boy
    scenarios: [
      {},
      K({ ...GA, x: "g", d1: "h", d2: "5 * m", d3: "2 * g", d4: "g + h" }, [],
        ek(T("Şekildeki direğin boyu {h} m'dir. Güneş ışınları yerle {a}° açı yaptığında direğin gölgesi kaç m olur?",
          "The pole is {h} m tall. When the sun's rays make an angle of {a}° with the ground, how long is its shadow, in m?",
          "Der Mast ist {h} m hoch. Wie lang ist sein Schatten, wenn die Sonnenstrahlen mit dem Boden {a}° einschließen, in m?"), NOT),
        S(["Işın yerle {a}° açı yapar: tan {a}° = direk / gölge.", "Gölge = {h} / tan {a}°.", "Gölge = {x} m."],
          ["The ray meets the ground at {a}°: tan {a}° = pole / shadow.", "Shadow = {h} / tan {a}°.", "Shadow = {x} m."],
          ["Der Strahl trifft den Boden unter {a}°: tan {a}° = Mast / Schatten.", "Schatten = {h} / tan {a}°.", "Schatten = {x} m."]), { unit: "m" }),
      K({ k: { min: 1, max: 4 }, h: "12 * k", g1: "16 * k", g2: "9 * k", x: "7 * k", d1: "16 * k", d2: "9 * k", d3: "12 * k", d4: "25 * k" }, [],
        ek(T("Şekildeki {h} m boyundaki direğin gölgesi sabah ışınlar yerle 37° açı yaptığında, öğleden sonra ise 53° açı yaptığında ölçülüyor. İki gölgenin uzunlukları arasındaki fark kaç m'dir?",
          "The shadow of the {h} m pole is measured in the morning, when the rays make 37° with the ground, and in the afternoon, when they make 53°. By how many metres do the two shadows differ?",
          "Der Schatten des {h} m hohen Mastes wird morgens gemessen, wenn die Strahlen 37° mit dem Boden bilden, und nachmittags bei 53°. Um wie viele Meter unterscheiden sich die beiden Schatten?"), NOT),
        S(["37° iken gölge = {h} / (3/4) = {g1} m.", "53° iken gölge = {h} / (4/3) = {g2} m.", "Fark = {g1} − {g2} = {x} m."],
          ["At 37° the shadow = {h} / (3/4) = {g1} m.", "At 53° the shadow = {h} / (4/3) = {g2} m.", "Difference = {g1} − {g2} = {x} m."],
          ["Bei 37° ist der Schatten {h} / (3/4) = {g1} m.", "Bei 53° ist der Schatten {h} / (4/3) = {g2} m.", "Unterschied = {g1} − {g2} = {x} m."]), { unit: "m", level: 2 }),
      K({ a1: { min: 1, max: 3 }, b1: { min: 2, max: 6 }, kk: { min: 3, max: 8 }, b2: "b1 * kk", x: "a1 * kk", d1: "b2", d2: "a1 * kk + a1", d3: "a1 + b2 - b1", d4: "kk" }, ["a1 != b1"],
        T("Aynı anda boyu {a1} m olan bir çubuğun gölgesi {b1} m, şekildeki ağacın gölgesi {b2} m olarak ölçülüyor. Ağacın boyu kaç m'dir?",
          "At the same moment a stick {a1} m tall casts a {b1} m shadow and the tree casts a {b2} m shadow. How tall is the tree, in m?",
          "Im selben Moment wirft ein {a1} m hoher Stab einen {b1} m langen Schatten und der Baum einen {b2} m langen. Wie hoch ist der Baum, in m?"),
        S(["Aynı anda ışınlar ikisine de aynı açıyla gelir; üçgenler benzerdir.", "Boy / gölge oranı aynıdır: {a1} / {b1} = boy / {b2}.", "Boy = {b2} · {a1} / {b1} = {x} m."],
          ["At the same moment the rays reach both at the same angle; the triangles are similar.", "Height / shadow is the same: {a1} / {b1} = height / {b2}.", "Height = {b2} · {a1} / {b1} = {x} m."],
          ["Im selben Moment treffen die Strahlen beide unter demselben Winkel; die Dreiecke sind ähnlich.", "Höhe / Schatten ist gleich: {a1} / {b1} = Höhe / {b2}.", "Höhe = {b2} · {a1} / {b1} = {x} m."]), { unit: "m" }),
      K({ ...GA, Lp: "5 * m", x: "h", d1: "g", d2: "5 * m", d3: "6 * m", d4: "2 * m" }, [],
        ek(T("Şekildeki direğin tepesinden gölgesinin ucuna kadar gerilen ipin uzunluğu {Lp} m'dir. İp yerle {a}° açı yaptığına göre direğin boyu kaç m'dir?",
          "A rope stretched from the top of the pole to the tip of its shadow is {Lp} m long and makes an angle of {a}° with the ground. How tall is the pole, in m?",
          "Ein Seil von der Mastspitze bis zur Schattenspitze ist {Lp} m lang und bildet mit dem Boden einen Winkel von {a}°. Wie hoch ist der Mast, in m?"), NOTS),
        S(["İp hipotenüstür; direk, {a}° açısının karşısındaki dik kenardır.", "sin {a}° = direk / {Lp} ⇒ direk = {Lp} · sin {a}°.", "Direk = {x} m."],
          ["The rope is the hypotenuse; the pole is the leg opposite the {a}° angle.", "sin {a}° = pole / {Lp} ⇒ pole = {Lp} · sin {a}°.", "Pole = {x} m."],
          ["Das Seil ist die Hypotenuse; der Mast ist die Kathete gegenüber dem Winkel {a}°.", "sin {a}° = Mast / {Lp} ⇒ Mast = {Lp} · sin {a}°.", "Mast = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 2) Venn şemasıyla olasılık ----------
  const VN = { n: { min: 20, max: 36 }, c: { min: 2, max: 6 }, a: { min: 6, max: 14 }, b: { min: 6, max: 14 }, y: "n - a - b + c" };
  const VNW = ["a > c + 1", "b > c + 1", "a + b < n", "a != b"];
  add({
    id: "mat-11-venn-olasilik", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ ...VN, x: "c / n", d1: "(a + b - c) / n", d2: "c / a", d3: "(c + 1) / n", d4: "c / (a + b)" }, VNW,
      T("Şekildeki Venn şeması {n} kişilik bir sınıfta futbol ve basketbol oynayanları göstermektedir: futbol {a}, basketbol {b}, ikisi birden {c}. Sınıf başkanını kurayla belirlemek için bir isim çekiliyor. Çekilen öğrencinin iki sporu da yapan biri olma olasılığı kaçtır?", "The Venn diagram shows who plays football and basketball in a class of {n}: football {a}, basketball {b}, both {c}. A name is drawn by lot to pick the class representative. What is the probability that the student drawn plays both sports?", "Das Venn-Diagramm zeigt, wer in einer Klasse mit {n} Personen Fußball und Basketball spielt: Fußball {a}, Basketball {b}, beides {c}. Für die Klassensprecherwahl wird ein Name ausgelost. Wie groß ist die Wahrscheinlichkeit, dass die geloste Person beide Sportarten spielt?"),
      S(["Her öğrenci eşit şanslı: toplam {n} durum.", "İki sporu da yapanlar kesişimdedir: {c} öğrenci.", "Olasılık = {c}/{n} = {=x:k}."],
        ["Every student is equally likely: {n} outcomes.", "Those who play both are in the overlap: {c} students.", "Probability = {c}/{n} = {=x:k}."],
        ["Jede Person ist gleich wahrscheinlich: {n} Ergebnisse.", "Wer beides spielt, liegt im Durchschnitt: {c} Personen.", "Wahrscheinlichkeit = {c}/{n} = {=x:k}."])),
    // Kurgular: ikisi de, en az biri, yalnız futbol, koşullu, hiçbiri
    scenarios: [
      {},
      K({ ...VN, x: "(a + b - c) / n", d1: "(a + b) / n", d2: "c / n", d3: "y / n", d4: "(a + b - c) / (n - c)" }, VNW,
        T("Okulun spor şenliğinde {n} öğrenciden {a} tanesi futbol, {b} tanesi basketbol takımına yazılmış; {c} öğrenci iki takımda da yer almıştır (şekil). Şenlik tişörtü rastgele bir öğrenciye hediye edilirse bu öğrencinin en az bir takımda olma olasılığı kaçtır?", "At the school sports day, of {n} students {a} signed up for the football team and {b} for the basketball team; {c} are in both (diagram). If the event T-shirt goes to a random student, what is the probability that this student is in at least one team?", "Beim Schulsportfest haben sich von {n} Schülerinnen und Schülern {a} für das Fußballteam und {b} für das Basketballteam gemeldet; {c} sind in beiden (Abbildung). Das Festshirt geht an eine zufällige Person. Wie groß ist die Wahrscheinlichkeit, dass sie in mindestens einem Team ist?"),
        S(["Birleşim: {a} + {b} − {c} (kesişim iki kez sayılmasın diye çıkarılır).", "En az birini yapan = {=a+b-c} öğrenci.", "Olasılık = {=a+b-c}/{n} = {=x:k}."],
          ["Union: {a} + {b} − {c} (subtract the overlap so it is not counted twice).", "At least one sport: {=a+b-c} students.", "Probability = {=a+b-c}/{n} = {=x:k}."],
          ["Vereinigung: {a} + {b} − {c} (der Durchschnitt wird abgezogen, damit er nicht doppelt zählt).", "Mindestens eine Sportart: {=a+b-c} Personen.", "Wahrscheinlichkeit = {=a+b-c}/{n} = {=x:k}."])),
      K({ ...VN, x: "(a - c) / n", d1: "a / n", d2: "(b - c) / n", d3: "(a - c) / a", d4: "c / n" }, VNW,
        T("Bir anket, {n} öğrencinin {a} tanesinin futbol, {b} tanesinin basketbol oynadığını ve {c} öğrencinin ikisini de oynadığını göstermiştir (Venn şeması). Anket formlarından biri rastgele alınırsa formun yalnızca futbol oynayan bir öğrenciye ait olma olasılığı kaçtır?", "A survey of {n} students found that {a} play football, {b} play basketball and {c} play both (Venn diagram). If one survey form is taken at random, what is the probability that it belongs to a student who plays football only?", "Eine Umfrage unter {n} Schülerinnen und Schülern ergab: {a} spielen Fußball, {b} Basketball, {c} beides (Venn-Diagramm). Ein Fragebogen wird zufällig herausgegriffen. Wie groß ist die Wahrscheinlichkeit, dass er von jemandem stammt, der nur Fußball spielt?"),
        S(["Futbol oynayan {a} öğrencinin {c} tanesi basketbol da oynar.", "Yalnız futbol = {a} − {c} = {=a-c} öğrenci.", "Olasılık = {=a-c}/{n} = {=x:k}."],
          ["Of the {a} football players, {c} also play basketball.", "Football only = {a} − {c} = {=a-c} students.", "Probability = {=a-c}/{n} = {=x:k}."],
          ["Von den {a} Fußballspielenden spielen {c} auch Basketball.", "Nur Fußball = {a} − {c} = {=a-c} Personen.", "Wahrscheinlichkeit = {=a-c}/{n} = {=x:k}."])),
      K({ ...VN, x: "c / a", d1: "c / b", d2: "c / n", d3: "a / n", d4: "(a - c) / a" }, VNW,
        T("Şekildeki Venn şemasına göre {n} kişilik sınıfta futbol oynayan {a}, basketbol oynayan {b} ve her ikisini de oynayan {c} öğrenci vardır. Rastgele seçilen bir öğrencinin futbol oynadığı biliniyor. Bu öğrencinin basketbol da oynama olasılığı kaçtır?",
          "According to the Venn diagram, in a class of {n}, {a} play football, {b} play basketball and {c} play both. A randomly chosen student is known to play football. What is the probability that this student also plays basketball?",
          "Laut Venn-Diagramm spielen in einer Klasse mit {n} Personen {a} Fußball, {b} Basketball und {c} beides. Von einer zufällig gewählten Person weiß man, dass sie Fußball spielt. Wie groß ist die Wahrscheinlichkeit, dass sie auch Basketball spielt?"),
        S(["Koşul: seçilen futbol oynayanlar arasından, yani {a} öğrenciden biridir.", "Bunlardan basketbol da oynayanlar: {c} öğrenci.", "P(basketbol | futbol) = {c}/{a} = {=x:k}."],
          ["Condition: the student is one of the {a} football players.", "Of these, {c} also play basketball.", "P(basketball | football) = {c}/{a} = {=x:k}."],
          ["Bedingung: die Person ist eine der {a} Fußballspielenden.", "Davon spielen {c} auch Basketball.", "P(Basketball | Fußball) = {c}/{a} = {=x:k}."]), { level: 2 }),
      K({ ...VN, x: "y / n", d1: "(n - a - b) / n", d2: "c / n", d3: "(a + b - c) / n", d4: "y / (n - c)" }, VNW,
        T("Şekilde {n} öğrencinin spor tercihleri verilmiştir: {a} futbol, {b} basketbol, {c} öğrenci her ikisi. Beden eğitimi öğretmeni hiçbir takımda olmayanlara yeni bir kulüp önerecektir. Rastgele seçilen bir öğrencinin bu kulübe uygun, yani iki sporu da yapmayan biri olma olasılığı kaçtır?", "The diagram shows the sports of {n} students: {a} football, {b} basketball, {c} both. The PE teacher will suggest a new club to those in no team. What is the probability that a randomly chosen student fits the club, that is, plays neither sport?", "Die Abbildung zeigt die Sportarten von {n} Schülerinnen und Schülern: {a} Fußball, {b} Basketball, {c} beides. Die Sportlehrkraft schlägt allen ohne Team einen neuen Club vor. Wie groß ist die Wahrscheinlichkeit, dass eine zufällig gewählte Person passt, also keine der beiden Sportarten spielt?"),
        S(["En az birini yapan: {a} + {b} − {c} = {=a+b-c} öğrenci.", "Hiçbirini yapmayan: {n} − {=a+b-c} = {y} öğrenci.", "Olasılık = {y}/{n} = {=x:k}."],
          ["At least one sport: {a} + {b} − {c} = {=a+b-c} students.", "Neither: {n} − {=a+b-c} = {y} students.", "Probability = {y}/{n} = {=x:k}."],
          ["Mindestens eine Sportart: {a} + {b} − {c} = {=a+b-c} Personen.", "Keine: {n} − {=a+b-c} = {y} Personen.", "Wahrscheinlichkeit = {y}/{n} = {=x:k}."]), { level: 2 }),
    ],
  });

  // ---------- 3) Sinyal kulesi ve yol ----------
  const DG = { j: { min: 1, max: 4 }, A: "pick(j, 3, 4, 5, 12)", B: "pick(j, 4, 3, 12, 5)", N: "pick(j, 5, 5, 13, 13)" };
  const BIR = T("Şekildeki koordinat düzleminde birimler km'dir. ", "In the coordinate plane shown, units are km. ", "In der abgebildeten Koordinatenebene sind die Einheiten km. ");
  const ek2 = (t) => T(BIR.tr + t.tr, BIR.en + t.en, BIR.de + t.de);
  add({
    id: "mat-11-sinyal-kulesi", topic: "mat-analitik", level: 2,
    ...K({ ...DG, u: { min: 2, max: 12 }, v: { min: 2, max: 12 }, D: { min: 1, max: 6 }, R: "A * u + B * v - N * D", x: "D", d1: "N * D", d2: "D + 1", d3: "u + v", d4: "2 * D" }, ["R > 0", "N * u >= A * D", "N * v >= B * D"],
      ek2(T("Düz bir yol {A}x + {B}y = {R} doğrusu üzerindedir ve bir sinyal kulesi ({u}, {v}) noktasındadır. Kulenin yola en kısa uzaklığı kaç km'dir?",
        "A straight road lies on the line {A}x + {B}y = {R}, and a signal tower stands at ({u}, {v}). What is the shortest distance from the tower to the road, in km?",
        "Eine gerade Straße liegt auf der Geraden {A}x + {B}y = {R}, ein Funkturm steht im Punkt ({u}, {v}). Wie groß ist der kürzeste Abstand des Turms zur Straße, in km?")),
      S(["Nokta–doğru uzaklığı: d = |{A}·{u} + {B}·{v} − {R}| / √({A}² + {B}²).", "Pay: |{=A*u} + {=B*v} − {R}| = {=N*D}; payda: √{=A*A+B*B} = {N}.", "d = {=N*D} / {N} = {x} km."],
        ["Point–line distance: d = |{A}·{u} + {B}·{v} − {R}| / √({A}² + {B}²).", "Numerator: |{=A*u} + {=B*v} − {R}| = {=N*D}; denominator: √{=A*A+B*B} = {N}.", "d = {=N*D} / {N} = {x} km."],
        ["Abstand Punkt–Gerade: d = |{A}·{u} + {B}·{v} − {R}| / √({A}² + {B}²).", "Zähler: |{=A*u} + {=B*v} − {R}| = {=N*D}; Nenner: √{=A*A+B*B} = {N}.", "d = {=N*D} / {N} = {x} km."]), { unit: "km" }),
    // Kurgular: kule–yol uzaklığı, menzildeki yol parçası, iki paralel yol arası, eksenlerle üçgen alanı, eksenler arası yol
    scenarios: [
      {},
      K({ j: { min: 1, max: 2 }, A: "pick(j, 3, 4)", B: "pick(j, 4, 3)", N: "5", i: { min: 1, max: 4 }, D: "pick(i, 3, 4, 6, 8)", hc: "pick(i, 4, 3, 8, 6)", r: "pick(i, 5, 5, 10, 10)", u: { min: 5, max: 20 }, v: { min: 5, max: 20 }, R: "A * u + B * v - N * D", x: "2 * hc", d1: "hc", d2: "2 * r", d3: "r - D", d4: "2 * D" }, ["R > 0", "u >= r", "v >= r", "N * u - A * D - B * hc >= 0", "N * v - B * D - A * hc >= 0"],
        ek2(T("Düz bir yol {A}x + {B}y = {R} doğrusu üzerindedir. ({u}, {v}) noktasındaki kulenin sinyali {r} km uzaklığa kadar ulaşıyor. Yolun sinyal alan kısmı kaç km uzunluğundadır?",
          "A straight road lies on the line {A}x + {B}y = {R}. The tower at ({u}, {v}) reaches {r} km. How long is the part of the road that gets a signal, in km?",
          "Eine gerade Straße liegt auf der Geraden {A}x + {B}y = {R}. Der Turm im Punkt ({u}, {v}) reicht {r} km weit. Wie lang ist der Teil der Straße mit Empfang, in km?")),
        S(["Kulenin yola uzaklığı: |{=A*u} + {=B*v} − {R}| / {N} = {D} km.", "Sinyal alan parça, yarıçapı {r} km olan çemberin kirişidir; yarısı √({r}² − {D}²) = {hc} km.", "Parça = 2 · {hc} = {x} km."],
          ["Distance from tower to road: |{=A*u} + {=B*v} − {R}| / {N} = {D} km.", "The covered part is a chord of the circle of radius {r} km; half of it is √({r}² − {D}²) = {hc} km.", "Part = 2 · {hc} = {x} km."],
          ["Abstand Turm–Straße: |{=A*u} + {=B*v} − {R}| / {N} = {D} km.", "Der versorgte Teil ist eine Sehne des Kreises mit Radius {r} km; die Hälfte ist √({r}² − {D}²) = {hc} km.", "Teil = 2 · {hc} = {x} km."]), { unit: "km", level: 3 }),
      K({ ...DG, R: { min: 10, max: 40 }, E: { min: 1, max: 6 }, R2: "R + N * E", x: "E", d1: "N * E", d2: "E + 1", d3: "E + 2", d4: "2 * E" }, [],
        ek2(T("İki düz yol {A}x + {B}y = {R} ve {A}x + {B}y = {R2} doğruları üzerindedir. Bu iki paralel yol arasındaki uzaklık kaç km'dir?",
          "Two straight roads lie on the lines {A}x + {B}y = {R} and {A}x + {B}y = {R2}. What is the distance between these two parallel roads, in km?",
          "Zwei gerade Straßen liegen auf den Geraden {A}x + {B}y = {R} und {A}x + {B}y = {R2}. Wie groß ist der Abstand zwischen diesen parallelen Straßen, in km?")),
        S(["Katsayılar aynı olduğu için doğrular paraleldir.", "Paralel doğrular arası uzaklık: |{R2} − {R}| / √({A}² + {B}²) = {=N*E} / {N}.", "Uzaklık = {x} km."],
          ["The coefficients are the same, so the lines are parallel.", "Distance between parallel lines: |{R2} − {R}| / √({A}² + {B}²) = {=N*E} / {N}.", "Distance = {x} km."],
          ["Die Koeffizienten sind gleich, also sind die Geraden parallel.", "Abstand paralleler Geraden: |{R2} − {R}| / √({A}² + {B}²) = {=N*E} / {N}.", "Abstand = {x} km."]), { unit: "km" }),
      K({ ...DG, m: { min: 1, max: 3 }, R: "A * B * m", x: "A * B * m * m / 2", d1: "A * B * m * m", d2: "(A + B) * m", d3: "N * m", d4: "A * B * m" }, [],
        ek2(T("Düz bir yol {A}x + {B}y = {R} doğrusu üzerindedir. Yol, x ve y eksenleri boyunca uzanan iki kanalla birlikte üçgen biçiminde bir arazi sınırlar. Bu arazinin alanı kaç km²'dir?",
          "A straight road lies on the line {A}x + {B}y = {R}. Together with two canals along the x- and y-axes, it encloses a triangular plot. What is the area of the plot, in km²?",
          "Eine gerade Straße liegt auf der Geraden {A}x + {B}y = {R}. Zusammen mit zwei Kanälen entlang der x- und y-Achse begrenzt sie ein dreieckiges Grundstück. Wie groß ist seine Fläche, in km²?")),
        S(["x-ekseninde y = 0: x = {R} / {A} = {=B*m}.", "y-ekseninde x = 0: y = {R} / {B} = {=A*m}.", "Alan = {=B*m} · {=A*m} / 2 = {x} km²."],
          ["On the x-axis y = 0: x = {R} / {A} = {=B*m}.", "On the y-axis x = 0: y = {R} / {B} = {=A*m}.", "Area = {=B*m} · {=A*m} / 2 = {x} km²."],
          ["Auf der x-Achse y = 0: x = {R} / {A} = {=B*m}.", "Auf der y-Achse x = 0: y = {R} / {B} = {=A*m}.", "Fläche = {=B*m} · {=A*m} / 2 = {x} km²."]), { unit: "km²", level: 1 }),
      K({ ...DG, m: { min: 1, max: 3 }, R: "A * B * m", x: "N * m", d1: "(A + B) * m", d2: "A * B * m * m / 2", d3: "(A + B + N) * m", d4: "A * B * m" }, [],
        ek2(T("Düz bir yol {A}x + {B}y = {R} doğrusu üzerindedir. Yolun x ekseni ile y ekseni arasında kalan parçası kaç km uzunluğundadır?",
          "A straight road lies on the line {A}x + {B}y = {R}. How long is the part of the road between the x-axis and the y-axis, in km?",
          "Eine gerade Straße liegt auf der Geraden {A}x + {B}y = {R}. Wie lang ist das Straßenstück zwischen der x-Achse und der y-Achse, in km?")),
        S(["Eksenleri kestiği noktalar: ({=B*m}, 0) ve (0, {=A*m}).", "Parça, dik kenarları {=B*m} ve {=A*m} olan dik üçgenin hipotenüsüdür.", "√({=B*m}² + {=A*m}²) = {x} km."],
          ["It meets the axes at ({=B*m}, 0) and (0, {=A*m}).", "The part is the hypotenuse of a right triangle with legs {=B*m} and {=A*m}.", "√({=B*m}² + {=A*m}²) = {x} km."],
          ["Sie schneidet die Achsen in ({=B*m}, 0) und (0, {=A*m}).", "Das Stück ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten {=B*m} und {=A*m}.", "√({=B*m}² + {=A*m}²) = {x} km."]), { unit: "km", level: 1 }),
    ],
  });
})();
