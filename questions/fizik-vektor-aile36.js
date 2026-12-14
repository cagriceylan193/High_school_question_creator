// FİZİK · vektör (Maarif 11) — K14 parti 33, aile-36 (2026-12-13): 3 kolay test kalıbı.
//   1) iki vektörün farkının büyüklüğü (kareli zemin)   2) büyüklük + bir bileşen → öbür bileşen   3) çember yayında yer değiştirme (kiriş)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile36.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const D2R = Math.PI / 180;
  const tab = (sat) => (i) => "pick(p, " + sat.map((r) => r[i]).join(", ") + ")";

  // ---------- 1) fiz11-vektor-cikarma-izgara-kolay: |A − B|, kareli zemin ----------
  // (ax, ay, bx, by): her satırda A − B = (±3, ±4) ya da (±4, ±3) → fark büyüklüğü 5 kare
  const SAT = [[4, 3, 1, -1], [2, 5, -2, 2], [5, -1, 2, 3], [-1, 4, -5, 1], [1, -2, -3, -5], [-2, 3, 1, -1]];
  const C1 = 18, GX = 16, GY = 8, GC = 14, GR = 12, OI = 7, OJ = 6;
  const gx = (i) => GX + i * C1, gy = (j) => GY + j * C1;
  const vok = (f, i, j, dx, dy, ad, o) => f.vektorOk(gx(i), gy(j), gx(i + dx), gy(j - dy), ad, o);
  // mod: "ortak" (iki kuyruk aynı noktada), "carp" (v₁ çarpma noktasında biter, v₂ oradan başlar), "konum" (O'dan iki yer vektörü),
  //      "ayri" (iki aracın kuyrukları farklı yerde), "ruzgar" (aynı kuyruk + kuzey oku + bulutlar)
  function cikarmaFig(f, o) {
    const s = f.svg(290, 250), { ax, ay, bx, by } = o;
    s.add(f.grid(GX, GY, GC, GR, C1));
    const lab = (t) => (o.ad ? o.ad[t] : "");
    if (o.mod === "carp") {
      s.add(f.line(gx(OI) - 14, gy(OJ + 3), gx(OI) + 14, gy(OJ + 3), "ln thick"), f.line(gx(OI), gy(OJ + 3), gx(OI), gy(OJ - 5), "thin"),
        vok(f, OI - bx, OJ + by, bx, by, lab(1)), vok(f, OI, OJ, ax, ay, lab(0)),
        f.text(gx(OI) + 8, gy(OJ + 4) + 4, FC(f, "çarpma noktası", "point of impact", "Aufprallpunkt"), { a: "start", cls: "mut", size: 10, halo: true }));
    } else if (o.mod === "konum") {
      s.add(vok(f, OI, OJ, ax, ay, lab(0), { nokta: 3 }), vok(f, OI, OJ, bx, by, lab(1), { nokta: 0 }), f.dot(gx(OI), gy(OJ), 3.5),
        f.text(gx(OI) - 8, gy(OJ) + 11, "O", { a: "end", cls: "b", halo: true }),
        f.dot(gx(OI + ax), gy(OJ - ay), 4), f.text(gx(OI + ax) + 8, gy(OJ - ay) - 7, "A", { a: "start", cls: "b", halo: true }),
        f.dot(gx(OI + bx), gy(OJ - by), 4), f.text(gx(OI + bx) + 8, gy(OJ - by) - 7, "B", { a: "start", cls: "b", halo: true }));
    } else if (o.mod === "ayri") {
      const iA = ax >= 0 ? 2 : 8, jA = ay >= 0 ? 8 : 3, iB = bx >= 0 ? 7 : 13, jB = by >= 0 ? 11 : 1;
      s.add(vok(f, iA, jA, ax, ay, lab(0)), vok(f, iB, jB, bx, by, lab(1)));
    } else if (o.mod === "bas") { // iki hız vektörünün uçları aynı noktada (O) buluşur
      s.add(vok(f, OI - ax, OJ + ay, ax, ay, lab(0)), vok(f, OI - bx, OJ + by, bx, by, lab(1)), f.dot(gx(OI), gy(OJ), 4.5),
        f.text(gx(OI) + 9, gy(OJ) - 3, "O", { a: "start", cls: "b", halo: true }));
    } else {
      s.add(vok(f, OI, OJ, ax, ay, lab(0)), vok(f, OI, OJ, bx, by, lab(1), { nokta: 0 }), f.dot(gx(OI), gy(OJ), 3.5));
    }
    if (o.pusula) s.add(f.arrow(gx(GC) + 12, gy(3), gx(GC) + 12, gy(1), "ln", 7), f.text(gx(GC) + 12, gy(1) - 8, o.pusula, { cls: "b" }));
    s.add(f.text(gx(GC), gy(GR) + 14, FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(o.u) + " " + o.bir, { a: "end", cls: "mut" }));
    return s;
  }
  const cikCoz = X((w) => [
    w("Fark vektörünün bileşenleri, karşılıklı bileşenlerin farkıdır: kareli zeminden iki vektörün yatay ve düşey bileşenleri okunur ve çıkarılır.",
      "The components of the difference vector are the differences of the corresponding components: read the horizontal and vertical components of both vectors from the grid and subtract.",
      "Die Komponenten des Differenzvektors sind die Differenzen der entsprechenden Komponenten: Man liest die waagerechten und senkrechten Komponenten beider Vektoren am Raster ab und subtrahiert."),
    w("Fark (kare cinsinden) yatayda {=abs(ax-bx)} kare, düşeyde {=abs(ay-by)} kare olur. Büyüklük = √({=abs(ax-bx)}² + {=abs(ay-by)}²) = 5 kare.",
      "The difference is {=abs(ax-bx)} squares horizontally and {=abs(ay-by)} squares vertically. Magnitude = √({=abs(ax-bx)}² + {=abs(ay-by)}²) = 5 squares.",
      "Die Differenz beträgt waagerecht {=abs(ax-bx)} und senkrecht {=abs(ay-by)} Kästchen. Betrag = √({=abs(ax-bx)}² + {=abs(ay-by)}²) = 5 Kästchen."),
    w("Her kare {u} birimlik büyüklüğü gösterdiğinden sonuç 5 · {u} = {=5*u} olur (şekildeki birimde).",
      "Each square stands for {u} units of magnitude, so the result is 5 · {u} = {=5*u} (in the unit given in the figure).",
      "Jedes Kästchen steht für {u} Einheiten, also ist das Ergebnis 5 · {u} = {=5*u} (in der in der Abbildung angegebenen Einheit)."),
  ]);
  QB.add({
    id: "fiz11-vektor-cikarma-izgara-kolay", subject: "fizik", topic: "vektor", grade: 11, level: 1,
    aile: "aile36-vektor-fark", outcome: "FİZ.9.2.4", beceri: ["FBAB10"], unit: "m/s",
    answer: "5 * u", decimals: 0,
    distractors: ["7 * u", "abs(ax - bx) * u", "abs(ay - by) * u", "2 * abs(ax - bx) * u"],
    steps: cikCoz,
    scenarios: [
      { // k1 iki gemi, A'nın B'ye göre hızı (kuyruklar ortak, pusula)
        vars: { p: { min: 1, max: 6 }, u: { values: [2, 3, 4] }, ax: tab(SAT)(0), ay: tab(SAT)(1), bx: tab(SAT)(2), by: tab(SAT)(3) }, unit: "km/h",
        figure: (v, f) => cikarmaFig(f, { mod: "ortak", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, bir: "km/h", ad: ["v_A", "v_B"], pusula: FC(f, "K", "N", "N") }),
        text: X((w) => w("Açık denizde aynı limandan ayrılan A ve B gemilerinin deniz tabanına göre hız vektörleri kareli zeminde gösterilmiştir (üst yön kuzey, 1 kare = {u} km/h). B gemisindeki gözlemciye göre A gemisinin hızının büyüklüğü kaç km/h'dir?",
          "The velocity vectors of ships A and B, which left the same harbour, are shown relative to the sea floor on a grid (up is north, 1 square = {u} km/h). What is the magnitude of the velocity of ship A relative to an observer on ship B, in km/h?",
          "Die Geschwindigkeitsvektoren der Schiffe A und B, die vom selben Hafen ausgelaufen sind, sind bezogen auf den Meeresboden im Raster dargestellt (oben ist Norden, 1 Kästchen = {u} km/h). Wie groß ist der Betrag der Geschwindigkeit von Schiff A relativ zu einem Beobachter auf Schiff B, in km/h?")),
      },
      { // k2 tenis topu raket çarpması, Δv
        vars: { p: { min: 1, max: 6 }, u: { values: [2, 3, 4] }, ax: tab(SAT)(0), ay: tab(SAT)(1), bx: tab(SAT)(2), by: tab(SAT)(3) },
        unit: "m/s",
        figure: (v, f) => cikarmaFig(f, { mod: "carp", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, bir: "m/s", ad: ["v₂", "v₁"] }),
        text: X((w) => w("Bir tenis topu raketle şekildeki gibi karşılanıyor: çarpma noktasına v₁ hızıyla gelen top, raketten v₂ hızıyla ayrılıyor (1 kare = {u} m/s). Çarpma sırasında topun hız değişiminin büyüklüğü kaç m/s'dir?",
          "A tennis ball is returned with a racket as shown: the ball arrives at the point of impact with velocity v₁ and leaves the racket with velocity v₂ (1 square = {u} m/s). What is the magnitude of the change in the ball's velocity during the impact, in m/s?",
          "Ein Tennisball wird wie dargestellt mit dem Schläger zurückgespielt: Er trifft mit der Geschwindigkeit v₁ am Aufprallpunkt ein und verlässt den Schläger mit der Geschwindigkeit v₂ (1 Kästchen = {u} m/s). Wie groß ist der Betrag der Geschwindigkeitsänderung des Balls beim Aufprall, in m/s?")),
      },
      { // k3 iki dron, O noktasından yer vektörleri, aralarındaki uzaklık
        vars: { p: { min: 1, max: 6 }, u: { values: [10, 20, 30] }, ax: tab(SAT)(0), ay: tab(SAT)(1), bx: tab(SAT)(2), by: tab(SAT)(3) },
        unit: "m",
        figure: (v, f) => cikarmaFig(f, { mod: "konum", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, bir: "m", ad: ["r_A", "r_B"] }),
        text: X((w) => w("Bir gösteri sahasında kalkış noktası O olan A ve B dronlarının O'ya göre konum vektörleri kareli zeminde gösterilmiştir (1 kare = {u} m). A ile B dronları arasındaki uzaklık kaç m'dir?",
          "The position vectors of drones A and B relative to the launch point O at a show ground are drawn on a grid (1 square = {u} m). What is the distance between drone A and drone B, in m?",
          "Die Ortsvektoren der Drohnen A und B bezogen auf den Startpunkt O eines Vorführgeländes sind im Raster dargestellt (1 Kästchen = {u} m). Wie groß ist der Abstand zwischen Drohne A und Drohne B, in m?")),
      },
      { // k4 iki araç, kuyruklar farklı konumlarda
        vars: { p: { min: 1, max: 6 }, u: { values: [2, 3, 5] }, ax: tab(SAT)(0), ay: tab(SAT)(1), bx: tab(SAT)(2), by: tab(SAT)(3) },
        unit: "m/s",
        figure: (v, f) => cikarmaFig(f, { mod: "ayri", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, bir: "m/s", ad: ["v_A", "v_B"] }),
        text: X((w) => w("Bir otoparkta farklı yerlerde hareket eden A ve B araçlarının yere göre hız vektörleri, bulundukları noktalardan çizilmiştir (1 kare = {u} m/s). B aracındaki sürücüye göre A aracının hızının büyüklüğü kaç m/s'dir?",
          "The velocity vectors of cars A and B, moving at different places in a car park, are drawn at their positions relative to the ground (1 square = {u} m/s). What is the magnitude of the velocity of car A relative to the driver of car B, in m/s?",
          "Die Geschwindigkeitsvektoren der Autos A und B, die sich an verschiedenen Stellen eines Parkplatzes bewegen, sind bezogen auf den Boden an ihren Positionen gezeichnet (1 Kästchen = {u} m/s). Wie groß ist der Betrag der Geschwindigkeit von Auto A relativ zum Fahrer von Auto B, in m/s?")),
      },
      { // k5 iki uçak aynı havalimanına yaklaşıyor (uçlar buluşur)
        vars: { p: { min: 1, max: 6 }, u: { values: [40, 60, 80] }, ax: tab(SAT)(0), ay: tab(SAT)(1), bx: tab(SAT)(2), by: tab(SAT)(3) },
        unit: "km/h",
        figure: (v, f) => cikarmaFig(f, { mod: "bas", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, bir: "km/h", ad: ["v_A", "v_B"], pusula: FC(f, "K", "N", "N") }),
        text: X((w) => w("A ve B uçakları, şekildeki havalimanındaki O noktasına yaklaşıyor; yere göre hız vektörleri kareli zeminde gösterilmiştir (üst yön kuzey, 1 kare = {u} km/h). B uçağındaki pilota göre A uçağının hızının büyüklüğü kaç km/h'dir?",
          "Planes A and B are approaching point O at the airport in the figure; their velocities relative to the ground are drawn on a grid (up is north, 1 square = {u} km/h). What is the magnitude of the velocity of plane A relative to the pilot of plane B, in km/h?",
          "Die Flugzeuge A und B nähern sich dem Punkt O am Flughafen in der Abbildung; ihre Geschwindigkeiten über Grund sind im Raster dargestellt (oben ist Norden, 1 Kästchen = {u} km/h). Wie groß ist der Betrag der Geschwindigkeit von Flugzeug A relativ zum Piloten von Flugzeug B, in km/h?")),
      },
    ],
  });

  // ---------- 2) fiz11-vektor-bilesen-pisagor-kolay: bileşen/büyüklük ilişkisi (Pisagor ya da sin37/53) ----------
  // k1,k5: büyüklük + bir bileşen → öbür bileşen; k2,k4: büyüklük + açı → bileşen; k3: iki dik bileşen → bileşke
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 6, 10], [12, 5, 13]];
  const bilesenFig = (f, o) => {
    const s = f.svg(330, 190), ox = 66, oy = 150, k = 118 / o.c, X1 = ox + o.a * k, Y1 = oy - o.b * k, et = (q, bir) => f.n(q) + " " + bir;
    const ec = (q, bilinen) => (bilinen ? et(q, o.bir) : "?");
    const eA = o.etA !== undefined ? o.etA : ec(o.a, o.eksik !== "x"), eB = o.etB !== undefined ? o.etB : ec(o.b, o.eksik !== "y"), eC = o.etC !== undefined ? o.etC : et(o.c, o.bir);
    if (o.dekor === "top") s.add(f.ground(20, 320, oy + 7), f.top(ox, oy, 7));
    else if (o.dekor === "sandik") s.add(f.ground(20, 320, oy + 7), f.rect(ox - 44, oy - 22, 44, 29, "obj", 2));
    else if (o.dekor === "harita") s.add(f.arrow(ox - 40, oy, ox + o.a * k + 60, oy, "ln", 7), f.arrow(ox, oy + 12, ox, 14, "ln", 7), f.text(ox + o.a * k + 56, oy + 12, FC(f, "D", "E", "O"), { cls: "mut" }), f.text(ox + 12, 12, FC(f, "K", "N", "N"), { cls: "mut" }), f.dot(ox, oy, 3.5));
    else if (o.dekor === "ruzgar") s.add(f.bulut(225, 40), f.dot(ox, oy, 3.5));
    else if (o.dekor === "nehir") s.add(f.line(20, oy + 8, 320, oy + 8, "ln thick"), f.line(20, 14, 320, 14, "ln thick"), f.su(190, 310, 44), f.tekne(ox, oy, "", 34));
    s.add(f.arrow(ox, oy, X1, Y1, "acc"), f.dashed(X1, oy, X1, Y1), f.dashed(ox, oy, X1, oy));
    if (o.aci) { // açı yayı (yatayla)
      const th = Math.atan2(o.b, o.a), r = 34, pts = [];
      for (let i = 0; i <= 10; i++) { const t = th * i / 10; pts.push((ox + r * Math.cos(t)).toFixed(1) + " " + (oy - r * Math.sin(t)).toFixed(1)); }
      s.add(f.path("M " + pts.join(" L "), "thin"), f.text(ox + r + 14, oy - 8, o.aci + "°", { cls: "mut", halo: true }));
    }
    const lx = (ox + X1) / 2, ly = (oy + Y1) / 2;
    if (o.dekor === "harita") s.add(f.text(X1 + 10, Y1 - 12, (o.ad || "v") + " = " + eC, { a: "start", cls: "b", halo: true }));
    else s.add(f.text(X1 - 8, Y1 - 9, (o.ad || "v") + " = " + eC, { a: "end", cls: "b", halo: true }));
    s.add(f.text(lx, oy + (o.dekor === "nehir" ? 26 : o.dekor === "top" || o.dekor === "sandik" ? 25 : 17), eA, { cls: eA === "?" ? "b" : "", halo: true }),
      f.text(X1 + 8, (oy + Y1) / 2, eB, { a: "start", cls: eB === "?" ? "b" : "", halo: true }));
    return s;
  };
  const trig = (i) => ({ i: { values: [1, 2] }, cs: "pick(i, 0.8, 0.6)", sn: "pick(i, 0.6, 0.8)", th: "pick(i, 37, 53)" });
  const bilAd = (a, b, c) => X((w) => [
      w("Bir vektörün büyüklüğü ve iki dik bileşeni arasında c² = a² + b² bağıntısı vardır (Pisagor); açı verilmişse bileşenler c·cosθ ve c·sinθ'dır (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8).",
        "The magnitude of a vector and its two perpendicular components are related by c² = a² + b² (Pythagoras); with an angle given, the components are c·cosθ and c·sinθ (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8).",
        "Betrag und die beiden senkrechten Komponenten eines Vektors hängen über c² = a² + b² zusammen (Pythagoras); ist ein Winkel gegeben, sind die Komponenten c·cosθ und c·sinθ (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)."),
    w(a, b, c),
  ]);
  QB.add({
    id: "fiz11-vektor-bilesen-pisagor-kolay", subject: "fizik", topic: "vektor", grade: 11, level: 1,
    aile: "aile36-vektor-bilesen", outcome: "FİZ.9.2.4", beceri: ["FBAB10"], unit: "m/s",
    decimals: 0,
    vars: { q: { min: 1, max: 2 }, u: { values: [1, 2] }, a: "u * pick(q, 3, 5)", b: "u * pick(q, 4, 12)", c: "u * pick(q, 5, 13)" },
    answer: "b", distractors: ["c - a", "c + a", "a", "c ^ 2 - a ^ 2"],
    where: ["c - a != b", "c + a != b", "a != b", "c ^ 2 - a ^ 2 != c + a", "c ^ 2 - a ^ 2 != b"],
    steps: bilAd("b = √({c}² − {a}²) = {b}", "b = √({c}² − {a}²) = {b}", "b = √({c}² − {a}²) = {b}"),
    scenarios: [
      { // k1 eğik atılan top, vy aranıyor (büyüklük + yatay → düşey)
        vars: { q: { min: 1, max: 2 }, u: { values: [1, 2] }, a: "u * pick(q, 3, 5)", b: "u * pick(q, 4, 12)", c: "u * pick(q, 5, 13)" },
        answer: "b", distractors: ["c - a", "c + a", "a", "c ^ 2 - a ^ 2"], unit: "m/s",
        where: ["c <= 25", "c - a != b", "c + a != b", "a != b", "c ^ 2 - a ^ 2 != c + a", "c ^ 2 - a ^ 2 != b"],
        steps: bilAd("b = √({c}² − {a}²) = √({=c^2-a^2}) = {b} m/s.","b = √({c}² − {a}²) = √({=c^2-a^2}) = {b} m/s.","b = √({c}² − {a}²) = √({=c^2-a^2}) = {b} m/s."),
        figure: (v, f) => bilesenFig(f, { a: v.a, b: v.b, c: v.c, bir: "m/s", eksik: "y", dekor: "top", ad: "v" }),
        text: X((w) => w("Yerden eğik atılan bir topun ilk hızının büyüklüğü {c} m/s ve hızın yatay bileşeni {a} m/s'dir (şekil). İlk hızın düşey bileşeni kaç m/s'dir?",
          "A ball thrown obliquely from the ground has an initial speed of {c} m/s and the horizontal component of its velocity is {a} m/s (figure). What is the vertical component of the initial velocity, in m/s?",
          "Ein vom Boden schräg geworfener Ball hat einen Anfangsbetrag der Geschwindigkeit von {c} m/s; die waagerechte Komponente beträgt {a} m/s (Abbildung). Wie groß ist die senkrechte Komponente der Anfangsgeschwindigkeit, in m/s?")),
      },
      { // k2 halatla çekilen sandık: büyüklük + açı → yatay bileşen
        vars: Object.assign(trig(), { c: { values: [50, 100, 150, 200, 250] }, a: "c * cs", b: "c * sn" }),
        answer: "c * cs", distractors: ["c * sn", "c", "c * (cs + sn)", "c - c * sn"], unit: "N",
        where: ["c * cs != c * sn", "c * (cs + sn) != c"],
        steps: bilAd("Fₓ = F·cos{th}° = {c} · {cs} = {=c*cs} N.","Fₓ = F·cos{th}° = {c} · {cs} = {=c*cs} N.","Fₓ = F·cos{th}° = {c} · {cs} = {=c*cs} N."),
        figure: (v, f) => bilesenFig(f, { a: v.a, b: v.b, c: v.c, bir: "N", etA: "?", etB: "", dekor: "sandik", ad: "F", aci: v.th }),
        text: X((w) => w("Yatay zeminde bir sandık, yatayla {th}° açı yapan halatla {c} N büyüklüğünde bir kuvvetle çekiliyor (şekil; sin37° = 0,6, cos37° = 0,8). Kuvvetin yatay bileşeni kaç N'dur?",
          "A crate on a horizontal floor is pulled with a force of {c} N by a rope that makes {th}° with the horizontal (figure; sin37° = 0.6, cos37° = 0.8). What is the horizontal component of the force, in N?",
          "Eine Kiste auf waagerechtem Boden wird mit einer Kraft von {c} N an einem Seil gezogen, das {th}° mit der Waagerechten bildet (Abbildung; sin37° = 0,6, cos37° = 0,8). Wie groß ist die waagerechte Komponente der Kraft, in N?")),
      },
      { // k3 harita: iki dik bileşen → yer değiştirmenin büyüklüğü
        vars: { q: { min: 1, max: 4 }, u: { values: [2, 4, 6] }, a: "u * pick(q, 3, 5, 8, 12)", b: "u * pick(q, 4, 12, 6, 5)", c: "u * pick(q, 5, 13, 10, 13)" },
        answer: "c", distractors: ["a + b", "abs(a - b)", "a", "b"], unit: "km",
        where: ["a + b != c", "abs(a - b) != c", "a != b"],
        steps: bilAd("d = √({a}² + {b}²) = √({=a^2+b^2}) = {c} km.","d = √({a}² + {b}²) = √({=a^2+b^2}) = {c} km.","d = √({a}² + {b}²) = √({=a^2+b^2}) = {c} km."),
        figure: (v, f) => bilesenFig(f, { a: v.a, b: v.b, c: v.c, bir: "km", etC: "?", dekor: "harita", ad: "d" }),
        text: X((w) => w("Kalkış noktasından ayrılan bir hava balonunun yer değiştirmesinin doğu yönündeki bileşeni {a} km, kuzey yönündeki bileşeni {b} km'dir (şekil). Yer değiştirmenin büyüklüğü kaç km'dir?",
          "A hot-air balloon leaving its launch site has a displacement with an eastward component of {a} km and a northward component of {b} km (figure). What is the magnitude of the displacement, in km?",
          "Ein Heißluftballon, der seinen Startplatz verlässt, hat eine Verschiebung mit einer Komponente von {a} km nach Osten und {b} km nach Norden (Abbildung). Wie groß ist der Betrag der Verschiebung, in km?")),
      },
      { // k4 rüzgâr: büyüklük + açı → düşey bileşen
        vars: Object.assign(trig(), { c: { values: [10, 20, 25, 30, 40] }, a: "c * cs", b: "c * sn" }),
        answer: "c * sn", distractors: ["c * cs", "c", "c * (cs + sn)", "c - c * cs"], unit: "m/s",
        where: ["c * cs != c * sn", "c * (cs + sn) != c", "round(c * sn) == c * sn"],
        steps: bilAd("vᵧ = v·sin{th}° = {c} · {sn} = {=c*sn} m/s.","vᵧ = v·sin{th}° = {c} · {sn} = {=c*sn} m/s.","vᵧ = v·sin{th}° = {c} · {sn} = {=c*sn} m/s."),
        figure: (v, f) => bilesenFig(f, { a: v.a, b: v.b, c: v.c, bir: "m/s", etA: "", etB: "?", dekor: "ruzgar", ad: "v", aci: v.th }),
        text: X((w) => w("Bir rüzgâr ölçer, rüzgârın hızını {c} m/s büyüklüğünde ve yatayla {th}° açıyla yükselen yönde ölçüyor (şekil; sin37° = 0,6, cos37° = 0,8). Rüzgâr hızının düşey bileşeni kaç m/s'dir?",
          "An anemometer measures a wind speed of {c} m/s directed upwards at {th}° to the horizontal (figure; sin37° = 0.6, cos37° = 0.8). What is the vertical component of the wind velocity, in m/s?",
          "Ein Anemometer misst eine Windgeschwindigkeit von {c} m/s, die unter {th}° zur Waagerechten nach oben gerichtet ist (Abbildung; sin37° = 0,6, cos37° = 0,8). Wie groß ist die senkrechte Komponente der Windgeschwindigkeit, in m/s?")),
      },
      { // k5 nehir: büyüklük + dik bileşen → kıyıya paralel bileşen
        vars: { q: { min: 3, max: 4 }, u: { values: [1, 2] }, a: "u * pick(q - 2, 8, 12)", b: "u * pick(q - 2, 6, 5)", c: "u * pick(q - 2, 10, 13)" },
        answer: "a", distractors: ["c - b", "c + b", "b", "c ^ 2 - b ^ 2"], unit: "m/s",
        where: ["c <= 25", "c - b != a", "c + b != a", "a != b", "c ^ 2 - b ^ 2 != a"],
        steps: bilAd("a = √({c}² − {b}²) = √({=c^2-b^2}) = {a} m/s.","a = √({c}² − {b}²) = √({=c^2-b^2}) = {a} m/s.","a = √({c}² − {b}²) = √({=c^2-b^2}) = {a} m/s."),
        figure: (v, f) => bilesenFig(f, { a: v.a, b: v.b, c: v.c, bir: "m/s", eksik: "x", dekor: "nehir", ad: "v" }),
        text: X((w) => w("Bir nehirde kıyıya göre çapraz giden motorlu teknenin yere göre hızı {c} m/s olup bu hızın kıyıya dik bileşeni {b} m/s'dir (şekil). Hızın kıyıya paralel bileşeni kaç m/s'dir?",
          "A motorboat moving diagonally across a river has a velocity of {c} m/s relative to the ground, and the component of this velocity perpendicular to the bank is {b} m/s (figure). What is the component parallel to the bank, in m/s?",
          "Ein Motorboot fährt schräg über einen Fluss mit einer Geschwindigkeit von {c} m/s relativ zum Ufer; die Komponente senkrecht zum Ufer beträgt {b} m/s (Abbildung). Wie groß ist die Komponente parallel zum Ufer, in m/s?")),
      },
    ],
  });

  // ---------- 3) fiz11-vektor-cember-yer-degistirme-kolay: çember yayı üzerinde yer değiştirme (kiriş) ----------
  const yayFig = (f, o) => {
    const s = f.svg(330, 190), cx = 120, cy = 96, R = o.R || 62, t0 = (o.t0 || 200) * D2R, ph = o.ph * D2R, sg = o.sg || 1;
    const P = (t) => [cx + R * Math.cos(t), cy - R * Math.sin(t)], A = P(t0), B = P(t0 + sg * ph);
    s.add(f.circle(cx, cy, R, "ghost"));
    if (o.dekor === "saat") for (let i = 0; i < 12; i++) { const a = i * 30 * D2R; s.add(f.line(cx + (R - 6) * Math.cos(a), cy - (R - 6) * Math.sin(a), cx + R * Math.cos(a), cy - R * Math.sin(a), "thin")); }
    if (o.dekor === "pist") s.add(f.rect(cx - R - 14, cy - R - 14, 2 * R + 28, 2 * R + 28, "thin", 40));
    if (o.dekor === "dolap") s.add(f.line(cx, cy, cx - 24, cy + R + 22, "thin"), f.line(cx, cy, cx + 24, cy + R + 22, "thin"), f.ground(cx - 50, cx + 50, cy + R + 22));
    if (o.dekor === "pervane") for (const a of [0, 120, 240]) s.add(f.line(cx, cy, cx + 14 * Math.cos(a * D2R), cy - 14 * Math.sin(a * D2R), "ln thick"));
    // yay (yalnız yürünen kısım): büyük yay bayrağı ph > 180 için
    const n = Math.max(2, Math.round(ph / (6 * D2R))), pts = [];
    for (let i = 0; i <= n; i++) pts.push(P(t0 + sg * ph * i / n));
    s.add(f.path("M " + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L "), "acc"));
    const te = t0 + sg * ph, tg = [-sg * Math.sin(te), -sg * Math.cos(te)];
    s.add(f.arrow(B[0] - 16 * tg[0], B[1] - 16 * tg[1], B[0], B[1], "acc", 9));
    const dA = [Math.cos(t0), -Math.sin(t0)], dB = [Math.cos(t0 + sg * ph), -Math.sin(t0 + sg * ph)];
    s.add(f.dot(cx, cy, 2.5));
    s.add(f.dot(A[0], A[1], 4), f.dot(B[0], B[1], 4), f.text(A[0] + 14 * dA[0], A[1] + 14 * dA[1], o.A || "A", { cls: "b", halo: true }), f.text(B[0] + 14 * dB[0], B[1] + 14 * dB[1], o.B || "B", { cls: "b", halo: true }));
    const mx = (cx + A[0]) / 2, my = (cy + A[1]) / 2;
    s.add(f.dashed(cx, cy, A[0], A[1]), f.text(mx - 4, my - 9, o.rEt, { cls: "mut", halo: true }));
    s.add(f.text(262, 40, o.baslik || "", { cls: "mut", size: 11 }));
    return s;
  };
  QB.add({
    id: "fiz11-vektor-cember-yer-degistirme-kolay", subject: "fizik", topic: "vektor", grade: 11, level: 1,
    aile: "aile36-vektor-cember", outcome: "FİZ.9.2.6", beceri: ["FBAB10"], unit: "m",
    decimals: 1, answer: "2 * r * sin(phi / 2)",
    vars: { r: { values: [10, 15, 20, 25, 30] } },
    steps: X((w) => [
      w("Yer değiştirme, başlangıç ve bitiş noktalarını birleştiren doğru parçasıdır (kiriş); yolun uzunluğu değil, yayın uzunluğu yoldur. Merkez açısı φ olan kirişin uzunluğu d = 2r·sin(φ/2).",
        "Displacement is the straight segment joining start and end (the chord), not the arc length, which is the distance travelled. For a central angle φ the chord is d = 2r·sin(φ/2).",
        "Die Verschiebung ist die gerade Strecke zwischen Anfangs- und Endpunkt (die Sehne), nicht die Bogenlänge; diese ist der zurückgelegte Weg. Bei dem Mittelpunktswinkel φ gilt d = 2r·sin(φ/2)."),
      w("Merkez açısı φ = {phi}° olduğundan d = 2r·sin({=phi/2}°) = 2 · {r} · {=sin(phi/2):3} = {=2*r*sin(phi/2):1}. (Yay uzunluğu yoldur, yer değiştirme değil.)",
        "With central angle φ = {phi}°, d = 2r·sin({=phi/2}°) = 2 · {r} · {=sin(phi/2):3} = {=2*r*sin(phi/2):1}. (The arc length is the distance travelled, not the displacement.)",
        "Mit dem Mittelpunktswinkel φ = {phi}° gilt d = 2r·sin({=phi/2}°) = 2 · {r} · {=sin(phi/2):3} = {=2*r*sin(phi/2):1}. (Die Bogenlänge ist der Weg, nicht die Verschiebung.)"),
    ]),
    scenarios: [
      { // k1 atletizm pisti, yarım tur (180°)
        vars: { r: { values: [10, 15, 20, 25, 30] }, phi: { values: [180] } }, unit: "m", distractors: ["pi * r", "r", "2 * pi * r", "r * sqrt(2)"],
        figure: (v, f) => yayFig(f, { ph: 180, t0: 180, sg: -1, rEt: "r = " + f.n(v.r) + " m", dekor: "pist", A: "A", B: "B" }),
        text: X((w) => w("Bir atlet, yarıçapı r = {r} m olan dairesel bir koşu pistinde A noktasından başlayıp yarım tur koşarak B noktasında duruyor (şekil). Atletin yer değiştirmesinin büyüklüğü kaç m'dir?",
          "An athlete starts at point A on a circular running track of radius r = {r} m, runs half a lap and stops at point B (figure). What is the magnitude of the athlete's displacement, in m?",
          "Ein Läufer startet in Punkt A auf einer kreisförmigen Laufbahn mit dem Radius r = {r} m, läuft eine halbe Runde und bleibt in Punkt B stehen (Abbildung). Wie groß ist der Betrag der Verschiebung des Läufers, in m?")),
      },
      { // k2 yelkovan ucu 10 dakikada (60°)
        unit: "cm", vars: { r: { values: [10, 15, 20, 25] }, phi: { values: [60] } }, distractors: ["pi * r / 3", "2 * r", "r * sqrt(3)", "pi * r"],
        figure: (v, f) => yayFig(f, { ph: 60, t0: 90, sg: -1, rEt: "r = " + f.n(v.r) + " cm", dekor: "saat", A: "12", B: "2" }),
        text: X((w) => w("Bir duvar saatinin yelkovanının uzunluğu r = {r} cm'dir. Yelkovanın ucu, saat 12'yi gösterdiği konumdan 10 dakika sonra saat 2'yi gösterdiği konuma geliyor (şekil). Bu sürede yelkovan ucunun yer değiştirmesinin büyüklüğü kaç cm'dir?",
          "The minute hand of a wall clock has a length of r = {r} cm. In 10 minutes the tip of the minute hand moves from the position pointing at 12 to the position pointing at 2 (figure). What is the magnitude of the displacement of the tip in this time, in cm?",
          "Der Minutenzeiger einer Wanduhr ist r = {r} cm lang. In 10 Minuten wandert seine Spitze von der Stellung bei 12 zur Stellung bei 2 (Abbildung). Wie groß ist der Betrag der Verschiebung der Spitze in dieser Zeit, in cm?")),
      },
      { // k3 dönme dolap, çeyrek tur (90°)
        unit: "m", vars: { r: { values: [10, 15, 20, 25] }, phi: { values: [90] } }, distractors: ["pi * r / 2", "r", "2 * r", "pi * r"],
        figure: (v, f) => yayFig(f, { ph: 90, t0: 180, sg: 1, rEt: "r = " + f.n(v.r) + " m", dekor: "dolap", A: "K", B: "L" }),
        text: X((w) => w("Yarıçapı r = {r} m olan bir dönme dolabın kabini, şekildeki K konumundan çeyrek tur dönerek L konumuna geliyor. Kabinin yer değiştirmesinin büyüklüğü kaç m'dir? (√2 ≈ 1,41)",
          "A cabin of a Ferris wheel of radius r = {r} m turns a quarter of a revolution from position K to position L in the figure. What is the magnitude of the cabin's displacement, in m? (√2 ≈ 1.41)",
          "Eine Gondel eines Riesenrads mit dem Radius r = {r} m dreht sich um eine Vierteldrehung von Position K nach Position L in der Abbildung. Wie groß ist der Betrag der Verschiebung der Gondel, in m? (√2 ≈ 1,41)")),
      },
      { // k4 dönel kavşakta araç, 270°
        unit: "m", vars: { r: { values: [12, 15, 20, 25] }, phi: { values: [270] } }, distractors: ["3 * pi * r / 2", "r", "2 * r", "pi * r / 2"],
        figure: (v, f) => yayFig(f, { ph: 270, t0: 270, sg: 1, rEt: "r = " + f.n(v.r) + " m", dekor: "", A: FC(f, "G", "A", "A"), B: FC(f, "Ç", "B", "B"), baslik: "" }),
        text: X((w) => w("Bir araç, yarıçapı r = {r} m olan dairesel bir kavşağa G noktasından giriyor, kavşakta 3/4 tur atarak Ç noktasından çıkıyor (şekil). Aracın yer değiştirmesinin büyüklüğü kaç m'dir? (√2 ≈ 1,41)",
          "A car enters a circular roundabout of radius r = {r} m at point A, drives 3/4 of a turn around it and leaves at point B (figure). What is the magnitude of the car's displacement, in m? (√2 ≈ 1.41)",
          "Ein Auto fährt in Punkt A in einen kreisförmigen Kreisverkehr mit dem Radius r = {r} m ein, fährt 3/4 einer Runde und verlässt ihn in Punkt B (Abbildung). Wie groß ist der Betrag der Verschiebung des Autos, in m? (√2 ≈ 1,41)")),
      },
      { // k5 fan kanadı ucu, 1/3 tur (120°)
        unit: "cm", vars: { r: { values: [10, 15, 20, 25] }, phi: { values: [120] } }, distractors: ["2 * pi * r / 3", "r", "2 * r", "r * sqrt(2)"],
        figure: (v, f) => yayFig(f, { ph: 120, t0: 90, sg: 1, rEt: "r = " + f.n(v.r) + " cm", dekor: "pervane", A: "P", B: "R" }),
        text: X((w) => w("Bir masa vantilatörünün kanat ucu, şekildeki P konumundan 1/3 tur dönerek R konumuna geliyor; kanat ucunun dönme eksenine uzaklığı r = {r} cm'dir. Kanat ucunun yer değiştirmesinin büyüklüğü kaç cm'dir? (√3 ≈ 1,73)",
          "The tip of a blade of a desk fan turns one third of a revolution from position P to position R in the figure; the tip is r = {r} cm from the axis of rotation. What is the magnitude of the displacement of the blade tip, in cm? (√3 ≈ 1.73)",
          "Die Spitze eines Tischventilator-Flügels dreht sich um ein Drittel einer Umdrehung von Position P nach Position R in der Abbildung; die Spitze ist r = {r} cm von der Drehachse entfernt. Wie groß ist der Betrag der Verschiebung der Flügelspitze, in cm? (√3 ≈ 1,73)")),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
