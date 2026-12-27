// MATEMATİK · 10. sınıf (Maarif MAT.10.1.2 kenar orta dikme ve çevrel çember merkezi; MAT.10.4 karekök fonksiyonu ve
// fonksiyonların tersiyle modelleme): kenar orta dikme üzerindeki noktaların uzaklığı, karekök fonksiyonlu gerçek yaşam
// modelleri, doğrusal ve karesel modellerde ters fonksiyon (şekilli). Kalıplar 10. sınıfta çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-dikme-karekok-ters.js noktaları koordinatlarla kurup uzaklıkları
// karşılaştırarak, karekök modellerini sayısal tarayarak ve ters değerleri f(c) = v denklemini tarayarak bulur.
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

  const dikme = (f, o) => {
    const s = f.svg(310, 200), A = [60, 160], B = [250, 160], M = [155, 160], P = [155, 40];
    s.add(f.line(A[0], A[1], B[0], B[1], "plot"), f.line(155, 180, 155, 25, "dash"), f.line(A[0], A[1], P[0], P[1], "thin"), f.line(B[0], B[1], P[0], P[1], "thin"), f.rect(155, 150, 10, 10, "thin"));
    [["A", A, -12, 16], ["B", B, 12, 16], ["P", P, 14, -4], ["M", M, -12, 16]].forEach(([t, p, dx, dy]) => s.add(f.text(p[0] + dx, p[1] + dy, t, { size: 13, cls: "b" })));
    (o.etiket || []).forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, halo: true })));
    return s;
  };
  const SEKIL = {
    "mat-10-kenar-orta-dikme": [
      (v, f) => dikme(f, { etiket: [[92, 96, "2t + " + v.q], [222, 96, v.r + "t − " + v.s]] }),
      (v, f) => { const s = f.svg(310, 200), A = [60, 170], B = [250, 170], C = [60, 30]; s.add(f.poly([A, B, C], "liq"), f.rect(60, 160, 10, 10, "thin"), f.dot(155, 100, 3.5), f.text(165, 96, "O", { size: 13, cls: "b", a: "start" }), f.text(155, 188, String(8 * v.k), { size: 12 }), f.text(46, 104, String(6 * v.k), { size: 12, a: "end" }), f.text(48, 186, "A", { size: 13, cls: "b" }), f.text(262, 186, "B", { size: 13, cls: "b" }), f.text(48, 26, "C", { size: 13, cls: "b" })); return s; },
      (v, f) => grafik(f, [], { x: [Math.min(v.a1, v.b1, 0) - 1, Math.max(v.a1, v.b1, v.x0) + 1], y: [-1, Math.max(v.a2, v.b2) + 1.5], nokta: [[v.a1, v.a2, "A(" + v.a1 + ", " + v.a2 + ")"], [v.b1, v.b2, "B(" + v.b1 + ", " + v.b2 + ")"]], tik: true }),
      (v, f) => dikme(f, { etiket: [[86, 150, v.a + "°"]] }),
      (v, f) => { const s = f.svg(310, 170); s.add(f.line(20, 140, 290, 140, "plot"), f.text(290, 156, L(f, "yol", "road", "Straße"), { size: 11, a: "end", cls: "mut" })); [[60, 140 - (v.h1 * 100) / Math.max(v.h1, v.h2), "K₁"], [240, 140 - (v.h2 * 100) / Math.max(v.h1, v.h2), "K₂"]].forEach(([x, y, t], i) => s.add(f.dot(x, y, 4), f.text(x, y - 12, t, { size: 12, cls: "b" }), f.line(x, y, x, 140, "dash"), f.text(x + 8, (y + 140) / 2 + 4, (i ? v.h2 : v.h1) + " km", { size: 11, a: "start", halo: true }))); s.add(f.text(60, 156, "0", { size: 11 }), f.text(240, 156, String(v.d), { size: 11 })); return s; },
    ],
    "mat-10-karekok-model": [
      (v, f) => grafik(f, [[(L) => v.k * Math.sqrt(L), 0, 1.3 * v.L]], { x: [-0.05 * v.L, 1.4 * v.L], y: [-0.5, v.k * Math.sqrt(1.4 * v.L) + 1], not: L(f, "süre – ip uzunluğu", "period – length", "Periode – Länge") }),
      (v, f) => grafik(f, [[(d) => v.k * Math.sqrt(d), 0, 1.3 * v.d]], { x: [-0.05 * v.d, 1.4 * v.d], y: [-1, v.k * Math.sqrt(1.4 * v.d) + 3], not: L(f, "hız (km/sa) – iz uzunluğu (m)", "speed (km/h) – skid length (m)", "Tempo (km/h) – Bremsspur (m)") }),
      (v, f) => grafik(f, [[(x) => Math.sqrt(x - v.h) + v.k, v.h, v.h + 30]], { x: [Math.min(-1, v.h - 1), v.h + 31], y: [Math.min(-1, v.k - 1), v.k + 7], nokta: [[v.h, v.k, "(" + v.h + ", " + v.k + ")"]] }),
      (v, f) => grafik(f, [[(h) => v.c * Math.sqrt(h), 0, 1.4 * v.H]], { x: [-0.05 * v.H, 1.5 * v.H], y: [-1, v.c * Math.sqrt(1.5 * v.H) + 3], not: L(f, "görüş uzaklığı (km) – yükseklik (m)", "view distance (km) – height (m)", "Sichtweite (km) – Höhe (m)") }),
      (v, f) => grafik(f, [[(A) => 2 * Math.sqrt(A), 0, 1.4 * v.A]], { x: [-0.05 * v.A, 1.5 * v.A], y: [-1, 2 * Math.sqrt(1.5 * v.A) + 2], not: L(f, "kenar toplamı – alan", "sum of sides – area", "Seitensumme – Fläche") }),
    ],
    "mat-10-ters-model": [
      (v, f) => grafik(f, [[(C) => 1.8 * C + 32, -10, 40]], { x: [-12, 42], y: [0, 110], not: L(f, "F = 1,8 · C + 32", "F = 1.8 · C + 32", "F = 1,8 · C + 32") }),
      (v, f) => grafik(f, [[(km) => v.a + v.b * km, 0, 30]], { x: [-1, 31], y: [0, v.a + 30 * v.b + 10], not: L(f, "ücret (TL) – km", "fare (TL) – km", "Preis (TL) – km") }),
      (v, f) => grafik(f, [[(x) => x * x + v.k, 0, 9]], { x: [-0.5, 9.5], y: [-1, 81 + v.k + 4], not: "f(x) = x² + " + v.k + ",  x ≥ 0" }),
      (v, f) => grafik(f, [[(t) => v.c - v.r * t, 0, v.c / v.r]], { x: [-0.5, v.c / v.r + 1], y: [-1, v.c + 4], not: L(f, "kalan su (L) – dakika", "water left (L) – minutes", "Restwasser (L) – Minuten") }),
      (v, f) => grafik(f, [[(n) => v.p * n - v.F, 0, 3 * v.n]], { x: [-1, 3 * v.n + 1], y: [-v.F - 5, v.p * 3 * v.n - v.F + 5], not: L(f, "kâr (TL) – satış adedi", "profit (TL) – units sold", "Gewinn (TL) – Stückzahl") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Kenar orta dikme ----------
  add({
    id: "mat-10-kenar-orta-dikme", topic: "mat-geometri", level: 2,
    ...K({ t: { min: 2, max: 9 }, r: { min: 3, max: 6 }, q: { min: 1, max: 9 }, s: "t * (r - 2) - q", x: "2 * t + q", d1: "t", d2: "2 * t + q + r", d3: "q + s", d4: "r * t" }, ["s > 0"],
      T("Şekilde P noktası [AB] doğru parçasının kenar orta dikmesi üzerindedir. |PA| = 2t + {q} ve |PB| = {r}t − {s} birim olduğuna göre |PA| kaç birimdir?",
        "In the figure, P lies on the perpendicular bisector of segment AB. If |PA| = 2t + {q} and |PB| = {r}t − {s} units, what is |PA|?",
        "In der Abbildung liegt P auf der Mittelsenkrechten der Strecke AB. Es gilt |PA| = 2t + {q} und |PB| = {r}t − {s} Einheiten. Wie lang ist |PA|?"),
      S(["Kenar orta dikme üzerindeki her nokta A ve B uç noktalarına eşit uzaklıktadır: |PA| = |PB|.", "2t + {q} = {r}t − {s} ⇒ {=r-2}t = {=q+s} ⇒ t = {t}.", "|PA| = 2 · {t} + {q} = {x}."],
        ["Every point on the perpendicular bisector is equally far from A and B: |PA| = |PB|.", "2t + {q} = {r}t − {s} ⇒ {=r-2}t = {=q+s} ⇒ t = {t}.", "|PA| = 2 · {t} + {q} = {x}."],
        ["Jeder Punkt der Mittelsenkrechten ist von A und B gleich weit entfernt: |PA| = |PB|.", "2t + {q} = {r}t − {s} ⇒ {=r-2}t = {=q+s} ⇒ t = {t}.", "|PA| = 2 · {t} + {q} = {x}."])),
    // Kurgular: dikme üzerindeki noktanın uzaklığı, dik üçgende kenar orta dikmelerin kesim noktası, x ekseninde iki noktaya eşit uzak nokta, ikizkenar üçgende tepe açısı, yola kurulacak ortak istasyon
    scenarios: [
      {},
      K({ k: { min: 1, max: 6 }, x: "5 * k", d1: "10 * k", d2: "4 * k", d3: "3 * k", d4: "7 * k" }, [],
        T("Şekildeki ABC dik üçgeninde m(BAC) = 90°, |AB| = {=8*k} birim ve |AC| = {=6*k} birimdir. Üçgenin kenar orta dikmeleri O noktasında kesişiyor. O noktasının A köşesine uzaklığı kaç birimdir?",
          "In right triangle ABC, angle BAC = 90°, |AB| = {=8*k} units and |AC| = {=6*k} units. The perpendicular bisectors of the sides meet at O. How far is O from vertex A?",
          "Im rechtwinkligen Dreieck ABC ist ∠BAC = 90°, |AB| = {=8*k} und |AC| = {=6*k} Einheiten. Die Mittelsenkrechten schneiden sich in O. Wie weit ist O von der Ecke A entfernt?"),
        S(["Kenar orta dikmelerin kesim noktası üç köşeye eşit uzaklıktadır; bu nokta çevrel çemberin merkezidir.", "Dik üçgende bu nokta hipotenüsün orta noktasıdır; hipotenüs √({=8*k}² + {=6*k}²) = {=10*k}.", "|OA| = |OB| = |OC| = {=10*k} / 2 = {x}."],
          ["The point where the perpendicular bisectors meet is equally far from all three vertices; it is the centre of the circumscribed circle.", "In a right triangle it is the midpoint of the hypotenuse; the hypotenuse is √({=8*k}² + {=6*k}²) = {=10*k}.", "|OA| = |OB| = |OC| = {=10*k} / 2 = {x}."],
          ["Der Schnittpunkt der Mittelsenkrechten ist von allen drei Ecken gleich weit entfernt; er ist der Umkreismittelpunkt.", "Im rechtwinkligen Dreieck ist er der Mittelpunkt der Hypotenuse; diese ist √({=8*k}² + {=6*k}²) = {=10*k} lang.", "|OA| = |OB| = |OC| = {=10*k} / 2 = {x}."])),
      K({ x0: { min: 5, max: 10 }, u: { min: 1, max: 4 }, v: { min: 1, max: 6 }, a1: "x0 - u", a2: "v", b1: "x0 + v", b2: "u", x: "x0", d1: "x0 + v - u", d2: "a1 + b1", d3: "x0 + 1", d4: "u + v" }, ["u != v"],
        T("Analitik düzlemde A({a1}, {a2}) ve B({b1}, {b2}) noktaları veriliyor. x ekseni üzerindeki P(p, 0) noktası [AB] doğru parçasının kenar orta dikmesi üzerindedir. p kaçtır?",
          "In the coordinate plane A({a1}, {a2}) and B({b1}, {b2}) are given. The point P(p, 0) on the x-axis lies on the perpendicular bisector of AB. What is p?",
          "In der Koordinatenebene sind A({a1}, {a2}) und B({b1}, {b2}) gegeben. Der Punkt P(p, 0) auf der x-Achse liegt auf der Mittelsenkrechten von AB. Wie groß ist p?"),
        S(["P kenar orta dikme üzerinde olduğundan |PA|² = |PB|².", "(p − {a1})² + {a2}² = (p − {b1})² + {b2}².", "Parantezler açılınca p² terimleri sadeleşir ve p = {x} bulunur."],
          ["Since P is on the perpendicular bisector, |PA|² = |PB|².", "(p − {a1})² + {a2}² = (p − {b1})² + {b2}².", "Expanding, the p² terms cancel and p = {x}."],
          ["Da P auf der Mittelsenkrechten liegt, gilt |PA|² = |PB|².", "(p − {a1})² + {a2}² = (p − {b1})² + {b2}².", "Beim Ausmultiplizieren fallen die p²-Terme weg; p = {x}."])),
      K({ j: { min: 4, max: 16 }, a: "5 * j", x: "180 - 2 * a", d1: "90 - a", d2: "2 * a", d3: "180 - a", d4: "a" }, ["d1 > 0"],
        T("Şekilde P noktası [AB] doğru parçasının kenar orta dikmesi üzerindedir ve m(PAB) = {a}° verilmiştir. m(APB) kaç derecedir?",
          "In the figure, P lies on the perpendicular bisector of AB and angle PAB = {a}°. What is angle APB in degrees?",
          "In der Abbildung liegt P auf der Mittelsenkrechten von AB, und ∠PAB = {a}°. Wie groß ist ∠APB in Grad?"),
        S(["|PA| = |PB| olduğundan PAB üçgeni ikizkenardır; taban açıları eşittir: m(PBA) = {a}°.", "İç açıların toplamı 180°'dir.", "m(APB) = 180° − 2 · {a}° = {x}°."],
          ["|PA| = |PB|, so triangle PAB is isosceles with equal base angles: angle PBA = {a}°.", "The angles of a triangle add up to 180°.", "Angle APB = 180° − 2 · {a}° = {x}°."],
          ["Wegen |PA| = |PB| ist das Dreieck PAB gleichschenklig; die Basiswinkel sind gleich: ∠PBA = {a}°.", "Die Innenwinkel ergeben zusammen 180°.", "∠APB = 180° − 2 · {a}° = {x}°."]), { unit: "°" }),
      K({ d: { min: 8, max: 20 }, p: { min: 2, max: 18 }, h1: "d - p", h2: "p", x: "p", d1: "d - p", d2: "d", d3: "p + 1", d4: "d + p" }, ["p <= d - 2", "2 * p != d"],
        T("Düz bir yolun aynı tarafındaki K₁ ve K₂ köylerinin yola uzaklıkları sırasıyla {h1} km ve {h2} km'dir; köylerden yola inilen dikmelerin ayakları arası {d} km'dir. Yol üzerine iki köye eşit uzaklıkta bir istasyon kurulacaktır. İstasyon, K₁ köyünden yola inilen dikmenin ayağından kaç km uzakta olmalıdır?",
          "Villages K₁ and K₂ on the same side of a straight road are {h1} km and {h2} km from the road; the feet of their perpendiculars to the road are {d} km apart. A station on the road must be equally far from both villages. How far from the foot of K₁'s perpendicular should it be?",
          "Die Dörfer K₁ und K₂ auf derselben Seite einer geraden Straße sind {h1} km bzw. {h2} km von ihr entfernt; die Fußpunkte ihrer Lote liegen {d} km auseinander. Auf der Straße soll eine Station gleich weit von beiden Dörfern entstehen. Wie weit vom Lotfußpunkt von K₁ muss sie liegen?"),
        S(["İstasyon, K₁K₂ doğru parçasının kenar orta dikmesinin yolu kestiği noktadır; iki köye uzaklıkları eşittir.", "İstasyon dikme ayağından p km uzakta ise p² + {h1}² = ({d} − p)² + {h2}².", "p² terimleri sadeleşir: {=2*d}p = {=d*d+h2*h2-h1*h1} ⇒ p = {x} km."],
          ["The station is where the perpendicular bisector of K₁K₂ meets the road; it is equally far from both villages.", "If it is p km from the foot, p² + {h1}² = ({d} − p)² + {h2}².", "The p² terms cancel: {=2*d}p = {=d*d+h2*h2-h1*h1} ⇒ p = {x} km."],
          ["Die Station liegt dort, wo die Mittelsenkrechte von K₁K₂ die Straße schneidet; sie ist von beiden Dörfern gleich weit entfernt.", "Liegt sie p km vom Fußpunkt entfernt, gilt p² + {h1}² = ({d} − p)² + {h2}².", "Die p²-Terme fallen weg: {=2*d}p = {=d*d+h2*h2-h1*h1} ⇒ p = {x} km."]), { unit: "km" }),
    ],
  });

  // ---------- 2) Karekök fonksiyonu ile modelleme ----------
  add({
    id: "mat-10-karekok-model", topic: "mat-fonksiyon", level: 2,
    ...K({ k: { min: 2, max: 3 }, n: { min: 2, max: 9 }, L: "n * n", T: "k * n", x: "T", d1: "k * L", d2: "n", d3: "T + k", d4: "L + k" }, [],
      T("Bir oyuncak sarkacın bir tam salınım süresi T = {k}√L saniyedir; L ipin uzunluğudur (dm). Şekilde bu fonksiyonun grafiği verilmiştir. İp uzunluğu {L} dm olan sarkacın bir tam salınımı kaç saniye sürer?",
        "A toy pendulum completes one swing in T = {k}√L seconds, where L is the string length in dm. The figure shows the graph. How many seconds does one full swing take when the string is {L} dm long?",
        "Ein Spielzeugpendel braucht für eine volle Schwingung T = {k}√L Sekunden; L ist die Fadenlänge in dm. Die Abbildung zeigt den Graphen. Wie viele Sekunden dauert eine volle Schwingung bei {L} dm Fadenlänge?"),
      S(["T(L) = {k}√L karekök fonksiyonudur; L yerine {L} yazılır.", "√{L} = {n}.", "T = {k} · {n} = {x} saniye."],
        ["T(L) = {k}√L is a square-root function; substitute L = {L}.", "√{L} = {n}.", "T = {k} · {n} = {x} seconds."],
        ["T(L) = {k}√L ist eine Wurzelfunktion; setze L = {L} ein.", "√{L} = {n}.", "T = {k} · {n} = {x} Sekunden."]), { unit: "s" }),
    // Kurgular: sarkacın salınım süresi, fren izinden hız, kaydırılmış karekök grafiğinde değer, istenen görüş uzaklığı için yükseklik, kare bahçenin iki kenarına çit
    scenarios: [
      {},
      K({ k: { min: 12, max: 16 }, m: { min: 2, max: 6 }, d: "m * m", x: "k * m", d1: "k * d", d2: "k + m", d3: "x + k", d4: "x - k" }, ["d4 > 0"],
        T("Kuru asfaltta fren yapan bir aracın frenden önceki hızı yaklaşık v = {k}√d km/sa ile tahmin ediliyor; d, yoldaki fren izinin metre cinsinden uzunluğudur. Fren izi {d} m olan bir aracın hızı yaklaşık kaç km/sa idi?",
          "On dry asphalt a braking car's speed before braking is estimated as v = {k}√d km/h, where d is the skid mark length in metres. About how fast was a car with a {d} m skid mark going?",
          "Auf trockenem Asphalt schätzt man die Geschwindigkeit vor dem Bremsen mit v = {k}√d km/h; d ist die Länge der Bremsspur in Metern. Wie schnell war ein Auto mit {d} m Bremsspur ungefähr?"),
        S(["v(d) = {k}√d; d = {d} yazılır.", "√{d} = {m}.", "v = {k} · {m} = {x} km/sa."],
          ["v(d) = {k}√d; substitute d = {d}.", "√{d} = {m}.", "v = {k} · {m} = {x} km/h."],
          ["v(d) = {k}√d; setze d = {d} ein.", "√{d} = {m}.", "v = {k} · {m} = {x} km/h."]), { unit: "km/sa" }),
      K({ h: { min: 1, max: 6 }, k: { min: 1, max: 6 }, m: { min: 2, max: 5 }, c: "k + m", x: "h + m * m", d1: "h + m", d2: "m * m", d3: "x + k", d4: "h * m" }, [],
        T("Şekilde f(x) = √(x − {h}) + {k} fonksiyonunun grafiği verilmiştir; grafik ({h}, {k}) noktasından başlıyor. f(a) = {c} olduğuna göre a kaçtır?",
          "The figure shows the graph of f(x) = √(x − {h}) + {k}; it starts at ({h}, {k}). If f(a) = {c}, what is a?",
          "Die Abbildung zeigt den Graphen von f(x) = √(x − {h}) + {k}; er beginnt im Punkt ({h}, {k}). Wenn f(a) = {c} gilt, wie groß ist a?"),
        S(["√(a − {h}) + {k} = {c} ⇒ √(a − {h}) = {m}.", "İki tarafın karesi alınır: a − {h} = {=m*m}.", "a = {x}; bu değer tanım kümesindedir çünkü a ≥ {h}."],
          ["√(a − {h}) + {k} = {c} ⇒ √(a − {h}) = {m}.", "Square both sides: a − {h} = {=m*m}.", "a = {x}; it is in the domain since a ≥ {h}."],
          ["√(a − {h}) + {k} = {c} ⇒ √(a − {h}) = {m}.", "Beide Seiten quadrieren: a − {h} = {=m*m}.", "a = {x}; es liegt im Definitionsbereich, da a ≥ {h}."])),
      K({ c: { min: 3, max: 4 }, n: { min: 3, max: 9 }, H: "n * n", D: "c * n", x: "H", d1: "n", d2: "c * H", d3: "D * D", d4: "H + c" }, [],
        T("Deniz kenarında h metre yükseklikteki bir gözlem kulesinden ufkun görülebildiği uzaklık yaklaşık D = {c}√h km olarak alınıyor. Ufkun {D} km öteden görülebilmesi için kule kaç metre yüksekliğinde olmalıdır?",
          "From a seaside lookout tower h metres high, the horizon can be seen about D = {c}√h km away. How tall must the tower be for the horizon to be seen {D} km away?",
          "Von einem h Meter hohen Aussichtsturm am Meer sieht man den Horizont etwa D = {c}√h km weit. Wie hoch muss der Turm sein, damit man {D} km weit sieht?"),
        S(["{c}√h = {D} ⇒ √h = {n}.", "Karekök fonksiyonunun tersi kare almaktır: h = {n}².", "h = {x} m."],
          ["{c}√h = {D} ⇒ √h = {n}.", "Undoing the square root means squaring: h = {n}².", "h = {x} m."],
          ["{c}√h = {D} ⇒ √h = {n}.", "Die Umkehrung der Wurzel ist das Quadrieren: h = {n}².", "h = {x} m."]), { unit: "m" }),
      K({ n: { min: 4, max: 15 }, A: "n * n", x: "2 * n", d1: "n", d2: "4 * n", d3: "A / 2", d4: "2 * n + 2" }, ["A % 2 == 0"],
        T("Kare biçimli bir bahçenin alanı {A} m²'dir. Bahçenin bir köşede birleşen iki kenarı boyunca çit çekilecektir. Çitin uzunluğu, alanın fonksiyonu olarak ç(A) = 2√A biçiminde yazılabilir. Kaç metre çit gerekir?",
          "A square garden has area {A} m². A fence runs along two sides meeting at a corner. As a function of the area, its length is f(A) = 2√A. How many metres of fence are needed?",
          "Ein quadratischer Garten hat {A} m² Fläche. Entlang zweier Seiten, die an einer Ecke zusammentreffen, wird ein Zaun gezogen. Als Funktion der Fläche gilt f(A) = 2√A. Wie viele Meter Zaun braucht man?"),
        S(["Karenin bir kenarı √A metredir: √{A} = {n}.", "İki kenar boyunca çit: 2 · {n}.", "ç({A}) = {x} m."],
          ["One side of the square is √A metres: √{A} = {n}.", "Fence along two sides: 2 · {n}.", "f({A}) = {x} m."],
          ["Eine Seite des Quadrats ist √A Meter lang: √{A} = {n}.", "Zaun entlang zweier Seiten: 2 · {n}.", "f({A}) = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 3) Ters fonksiyonla modelleme ----------
  add({
    id: "mat-10-ters-model", topic: "mat-fonksiyon", level: 2,
    ...K({ j: { min: 1, max: 8 }, F: "9 * j + 32", x: "5 * j", d1: "9 * j", d2: "5 * j + 32", d3: "5 * j + 5", d4: "5 * j - 5" }, ["d4 > 0"],
      T("Celsius cinsinden C sıcaklığının Fahrenheit karşılığı F(C) = 1,8C + 32 fonksiyonu ile bulunur (şekil). Bir termometre {F} °F gösteriyor. F fonksiyonunun tersini kullanarak bu sıcaklığın kaç °C olduğunu bulunuz.",
        "The Fahrenheit value of a Celsius temperature C is F(C) = 1.8C + 32 (figure). A thermometer reads {F} °F. Using the inverse of F, find the temperature in °C.",
        "Der Fahrenheit-Wert einer Celsius-Temperatur C ist F(C) = 1,8C + 32 (Abbildung). Ein Thermometer zeigt {F} °F. Bestimme mit der Umkehrfunktion von F die Temperatur in °C."),
      S(["y = 1,8C + 32 eşitliğinde C yalnız bırakılır: C = (y − 32) / 1,8.", "F⁻¹({F}) = ({F} − 32) / 1,8 = {=9*j} / 1,8.", "C = {x} °C."],
        ["Solve y = 1.8C + 32 for C: C = (y − 32) / 1.8.", "F⁻¹({F}) = ({F} − 32) / 1.8 = {=9*j} / 1.8.", "C = {x} °C."],
        ["Löse y = 1,8C + 32 nach C auf: C = (y − 32) / 1,8.", "F⁻¹({F}) = ({F} − 32) / 1,8 = {=9*j} / 1,8.", "C = {x} °C."]), { unit: "°C" }),
    // Kurgular: Fahrenheit'tan Celsius'a, taksi ücretinden yol, x ≥ 0 için x² + k fonksiyonunun tersi, depodaki kalan sudan geçen süre, hedef kâr için satış adedi
    scenarios: [
      {},
      K({ a5: { min: 4, max: 12 }, a: "5 * a5", b: { min: 8, max: 20 }, km: { min: 3, max: 25 }, P: "a + b * km", x: "km", d1: "km + 1", d2: "floor(P / b)", d3: "P - a", d4: "km - 1" }, ["d4 > 0", "d2 != km"],
        T("Bir taksinin ücreti, gidilen yol km olmak üzere f(km) = {a} + {b} · km TL ile hesaplanıyor (şekil). Bir yolcu {P} TL ödediğine göre f⁻¹({P}) kaçtır, yani kaç km yol gidilmiştir?",
          "A taxi charges f(km) = {a} + {b} · km TL for a ride of km kilometres (figure). A passenger paid {P} TL. What is f⁻¹({P}), that is, how many km was the ride?",
          "Ein Taxi berechnet f(km) = {a} + {b} · km TL für eine Fahrt von km Kilometern (Abbildung). Ein Fahrgast zahlte {P} TL. Wie groß ist f⁻¹({P}), also wie viele km war die Fahrt?"),
        S(["Ters fonksiyon: y = {a} + {b} · km ⇒ km = (y − {a}) / {b}.", "f⁻¹({P}) = ({P} − {a}) / {b} = {=P-a} / {b}.", "{x} km."],
          ["Inverse: y = {a} + {b} · km ⇒ km = (y − {a}) / {b}.", "f⁻¹({P}) = ({P} − {a}) / {b} = {=P-a} / {b}.", "{x} km."],
          ["Umkehrfunktion: y = {a} + {b} · km ⇒ km = (y − {a}) / {b}.", "f⁻¹({P}) = ({P} − {a}) / {b} = {=P-a} / {b}.", "{x} km."]), { unit: "km" }),
      K({ k: { min: 1, max: 9 }, n: { min: 2, max: 9 }, c: "n * n + k", x: "n", d1: "n * n", d2: "c + k", d3: "n + 1", d4: "2 * n" }, ["d1 != d2"],
        T("f(x) = x² + {k} fonksiyonu yalnız x ≥ 0 için tanımlanıyor; görüntü kümesi y ≥ {k} olan gerçek sayılardır. Bu hâliyle f bire bir ve örten olduğundan tersi vardır (şekil). f⁻¹({c}) kaçtır?",
          "f(x) = x² + {k} is defined only for x ≥ 0; its range is the real numbers y ≥ {k}. Restricted this way f is one-to-one and onto, so it has an inverse (figure). What is f⁻¹({c})?",
          "f(x) = x² + {k} ist nur für x ≥ 0 definiert; die Wertemenge sind die reellen Zahlen y ≥ {k}. So eingeschränkt ist f bijektiv und hat eine Umkehrfunktion (Abbildung). Wie groß ist f⁻¹({c})?"),
        S(["f⁻¹({c}) = a ise f(a) = {c}: a² + {k} = {c}.", "a² = {=n*n} ⇒ a = {n} ya da a = −{n}.", "Tanım kümesi x ≥ 0 olduğundan f⁻¹({c}) = {x}."],
          ["If f⁻¹({c}) = a then f(a) = {c}: a² + {k} = {c}.", "a² = {=n*n} ⇒ a = {n} or a = −{n}.", "The domain is x ≥ 0, so f⁻¹({c}) = {x}."],
          ["Ist f⁻¹({c}) = a, so gilt f(a) = {c}: a² + {k} = {c}.", "a² = {=n*n} ⇒ a = {n} oder a = −{n}.", "Der Definitionsbereich ist x ≥ 0, also f⁻¹({c}) = {x}."])),
      K({ r: { min: 2, max: 8 }, t: { min: 3, max: 15 }, u: { min: 2, max: 10 }, w: "r * u", c: "r * (t + u)", x: "t", d1: "t + u", d2: "u", d3: "t + 1", d4: "r * t" }, ["d4 != x", "d2 != x"],
        T("{c} litrelik bir depodan dakikada {r} litre su boşalıyor; t dakika sonra depoda V(t) = {c} − {r}t litre su kalıyor (şekil). Depoda {w} litre su kaldığı an, boşalma başladıktan kaç dakika sonradır?",
          "A {c}-litre tank drains {r} litres per minute; after t minutes V(t) = {c} − {r}t litres remain (figure). How many minutes after draining starts are {w} litres left?",
          "Aus einem {c}-Liter-Tank fließen pro Minute {r} Liter ab; nach t Minuten sind V(t) = {c} − {r}t Liter übrig (Abbildung). Wie viele Minuten nach Beginn sind noch {w} Liter im Tank?"),
        S(["Ters fonksiyon: y = {c} − {r}t ⇒ t = ({c} − y) / {r}.", "V⁻¹({w}) = ({c} − {w}) / {r} = {=c-w} / {r}.", "{x} dakika."],
          ["Inverse: y = {c} − {r}t ⇒ t = ({c} − y) / {r}.", "V⁻¹({w}) = ({c} − {w}) / {r} = {=c-w} / {r}.", "{x} minutes."],
          ["Umkehrfunktion: y = {c} − {r}t ⇒ t = ({c} − y) / {r}.", "V⁻¹({w}) = ({c} − {w}) / {r} = {=c-w} / {r}.", "{x} Minuten."]), { unit: "dk" }),
      K({ p: { min: 5, max: 20 }, n: { min: 10, max: 60 }, F: { min: 50, max: 400 }, kar: "p * n - F", x: "n", d1: "floor(kar / p)", d2: "2 * n", d3: "n + 1", d4: "n - 1" }, ["kar > 0", "d1 != x", "d1 != d4"],
        T("Bir öğrenci kulübü kermeste tanesi {p} TL'ye kurabiye satıyor; malzemeye {F} TL harcamıştır. n kurabiye satılınca kâr K(n) = {p}n − {F} TL'dir (şekil). Kulübün {kar} TL kâr etmesi için kaç kurabiye satması gerekir?",
          "A student club sells cookies at {p} TL each at a fair and spent {F} TL on ingredients. Selling n cookies gives profit K(n) = {p}n − {F} TL (figure). How many cookies must it sell to make {kar} TL profit?",
          "Ein Schülerclub verkauft auf einem Basar Kekse zu je {p} TL und gab {F} TL für Zutaten aus. Bei n verkauften Keksen beträgt der Gewinn K(n) = {p}n − {F} TL (Abbildung). Wie viele Kekse muss er verkaufen, um {kar} TL Gewinn zu machen?"),
        S(["Ters fonksiyon: y = {p}n − {F} ⇒ n = (y + {F}) / {p}.", "K⁻¹({kar}) = ({kar} + {F}) / {p} = {=kar+F} / {p}.", "{x} kurabiye."],
          ["Inverse: y = {p}n − {F} ⇒ n = (y + {F}) / {p}.", "K⁻¹({kar}) = ({kar} + {F}) / {p} = {=kar+F} / {p}.", "{x} cookies."],
          ["Umkehrfunktion: y = {p}n − {F} ⇒ n = (y + {F}) / {p}.", "K⁻¹({kar}) = ({kar} + {F}) / {p} = {=kar+F} / {p}.", "{x} Kekse."])),
    ],
  });
})();
