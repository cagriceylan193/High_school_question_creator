// MATEMATİK · 11. sınıf (Maarif MAT.11.2 Geometrik Şekiller: dışbükey ve içbükey çokgenler, düzgün çokgenlerin kenar,
// açı, köşegen ve alan özellikleri): düzgün altıgende alan ve köşegenler, düzgün çokgenlerde köşegen ve uzantı açıları,
// içbükey çokgenlerde açılar (şekilli). Kalıplar 11. sınıfta ve AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-duzgun-icbukey-cokgen.js çokgenleri koordinatlarla kurup açıları
// vektörlerden, alanları ayakkabı bağı formülüyle, kenar sayılarını ise n değerlerini tek tek deneyerek bulur.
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
  const ADLAR = ["A", "B", "C", "D", "E", "F", "G", "H"];
  // düzgün n-gen: merkez (cx, cy), yarıçap R, ilk köşe alt solda; köşe adları dışarıya
  const duzgunNokta = (n, cx, cy, R) => { const pts = []; for (let i = 0; i < n; i++) { const t = Math.PI / 2 + Math.PI / n + (2 * Math.PI * i) / n; pts.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); } return pts; };
  const adYaz = (s, f, pts, cx, cy, adlar) => pts.forEach((p, i) => { if (!adlar[i]) return; const dx = p[0] - cx, dy = p[1] - cy, k = Math.hypot(dx, dy) || 1; s.add(f.text(p[0] + (dx / k) * 15, p[1] + (dy / k) * 15 + 4, adlar[i], { size: 13, cls: "b" })); });
  const altigen = (f, o) => {
    const s = f.svg(300, 250), cx = 150, cy = 122, pts = duzgunNokta(6, cx, cy, 92);
    s.add(f.poly(pts, "liq"));
    if (o.ucgen) s.add(f.poly([pts[0], pts[2], pts[4]], "liq2"));
    if (o.ucgenABC) s.add(f.poly([pts[0], pts[1], pts[2]], "liq2"));
    (o.cizgi || []).forEach(([i, j]) => s.add(f.line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], "ln thick")));
    if (o.apotem) { const m = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2]; s.add(f.line(cx, cy, m[0], m[1], "dash"), f.dot(cx, cy, 3), f.text(cx + 8, (cy + m[1]) / 2 + 4, o.apotem, { size: 12, a: "start", halo: true })); }
    if (o.kenar) { const m = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2], k = Math.hypot(m[0] - cx, m[1] - cy); s.add(f.text(m[0] + ((m[0] - cx) / k) * 24, m[1] + ((m[1] - cy) / k) * 18 + 4, o.kenar, { size: 12, halo: true })); }
    adYaz(s, f, pts, cx, cy, ADLAR);
    if (o.not) s.add(f.text(150, 244, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // düzgün çokgen ve isteğe bağlı çizimler
  const cokgen = (f, n, o) => {
    const s = f.svg(310, 250), cx = o.uzanti ? 185 : o.kare ? 175 : 155, cy = o.kare ? 100 : 120, R = o.uzanti ? 80 : o.kare ? 72 : 92, pts = duzgunNokta(n, cx, cy, R);
    s.add(f.poly(pts, "liq"));
    if (o.kare) { const [P, Q] = [pts[0], pts[1]], dx = Q[0] - P[0], dy = Q[1] - P[1], nx = dy, ny = -dx; const P2 = [P[0] + nx, P[1] + ny], Q2 = [Q[0] + nx, Q[1] + ny]; s.add(f.poly([P, Q, Q2, P2], "liq2")); s.add(f.text(Q2[0] - 12, Q2[1] + 4, "K", { size: 13, cls: "b" }), f.text(P2[0] - 4, P2[1] + 16, "L", { size: 13, cls: "b" })); }
    (o.cizgi || []).forEach(([i, j]) => s.add(f.line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], "ln thick")));
    if (o.uzanti) {
      // AB ve DC kenarlarının uzantıları (A=0, B=1, C=2, D=3) P'de kesişir
      const [A, B, C, D] = pts, d1 = [B[0] - A[0], B[1] - A[1]], d2 = [C[0] - D[0], C[1] - D[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
      const t = ((D[0] - A[0]) * d2[1] - (D[1] - A[1]) * d2[0]) / den, P = [A[0] + t * d1[0], A[1] + t * d1[1]];
      s.add(f.line(B[0], B[1], P[0], P[1], "dash"), f.line(C[0], C[1], P[0], P[1], "dash"), f.dot(P[0], P[1], 3), f.text(P[0] - 12, P[1] + 4, "P", { size: 13, cls: "b" }));
    }
    if (o.aci) s.add(f.text(o.aci[0], o.aci[1], o.aci[2], { size: 12, halo: true }));
    adYaz(s, f, pts, cx, cy, ADLAR);
    if (o.not) s.add(f.text(155, 244, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  // içbükey çizimler: ok ucu (dart), beş köşeli yıldız, L biçimi
  const okUcu = (f, o) => {
    const s = f.svg(300, 236), A = [150, 30], B = [40, 196], C = [260, 196], D = [150, 140];
    s.add(f.poly([A, C, D, B], "liq"));
    [[A, "A", 0, -10], [B, "B", -12, 8], [C, "C", 12, 8], [D, "D", 0, -10]].forEach(([p, ad, dx, dy]) => s.add(f.text(p[0] + dx, p[1] + dy, ad, { size: 13, cls: "b" })));
    if (o.a) s.add(f.text(150, 66, o.a, { size: 12, halo: true }));
    if (o.b) s.add(f.text(80, 184, o.b, { size: 12, halo: true }));
    if (o.c) s.add(f.text(220, 184, o.c, { size: 12, halo: true }));
    if (o.d) s.add(f.text(150, 168, o.d, { size: 12, halo: true }));
    if (o.not) s.add(f.text(150, 228, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const yildiz = (f, o) => {
    const s = f.svg(300, 250), cx = 150, cy = 130, R = 100, pts = [];
    for (let i = 0; i < 5; i++) { const t = -Math.PI / 2 + (2 * Math.PI * i) / 5; pts.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); }
    s.add(f.polyline([pts[0], pts[2], pts[4], pts[1], pts[3], pts[0]], "ln"));
    pts.forEach((p, i) => { const dx = p[0] - cx, dy = p[1] - cy, k = Math.hypot(dx, dy); s.add(f.text(p[0] + (dx / k) * 15, p[1] + (dy / k) * 15 + 4, ADLAR[i], { size: 13, cls: "b" })); if (o.acilar[i]) s.add(f.text(p[0] - (dx / k) * 30, p[1] - (dy / k) * 30 + 4, o.acilar[i], { size: 12, halo: true })); });
    if (o.not) s.add(f.text(150, 246, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const lOda = (f, o) => {
    const s = f.svg(300, 236), pts = [[40, 196], [260, 196], [260, 100], [170, 100], [170, 36], [40, 36]];
    s.add(f.poly(pts, "liq"));
    s.add(f.text(150, 214, o.alt, { size: 12, halo: true }), f.text(22, 120, o.sol, { size: 12, halo: true }));
    if (o.ic) s.add(f.text(215, 92, o.ic, { size: 12, halo: true }));
    if (o.not) s.add(f.text(150, 230, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const besgenIc = (f, o) => {
    const s = f.svg(300, 236), pts = [[50, 190], [250, 190], [240, 50], [150, 120], [60, 50]];
    s.add(f.poly(pts, "liq"));
    pts.forEach((p, i) => s.add(f.text(p[0] + [-10, 10, 12, 0, -12][i], p[1] + [16, 16, -4, -12, -4][i], ADLAR[i], { size: 13, cls: "b" })));
    (o.acilar || []).forEach((y, i) => { if (y) s.add(f.text(pts[i][0] + [22, -22, -16, 0, 16][i], pts[i][1] + [-8, -8, 26, 24, 26][i], y, { size: 12, halo: true })); });
    if (o.not) s.add(f.text(150, 230, o.not, { size: 12, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-11-duzgun-altigen": [
      (v, f) => altigen(f, { kenar: v.s + " cm", not: L(f, "alan k√3 cm²", "area k√3 cm²", "Fläche k√3 cm²") }),
      (v, f) => altigen(f, { apotem: v.t + "√3 cm", kenar: "?" }),
      (v, f) => altigen(f, { kenar: v.s + " cm", cizgi: [[0, 2]], not: "|AC|² = ?" }),
      (v, f) => altigen(f, { ucgen: true, not: L(f, "altıgenin alanı " + v.S + " cm²", "hexagon area " + v.S + " cm²", "Sechseckfläche " + v.S + " cm²") }),
      (v, f) => altigen(f, { ucgenABC: true, not: L(f, "çevre " + 6 * v.s + " cm", "perimeter " + 6 * v.s + " cm", "Umfang " + 6 * v.s + " cm") }),
    ],
    "mat-11-duzgun-cokgen-aci": [
      (v, f) => cokgen(f, Math.min(v.n, 8), { cizgi: [[0, 2]], not: L(f, "düzgün " + v.n + "-gen (temsilî çizim)", "regular " + v.n + "-gon (sketch)", "regelmäßiges " + v.n + "-Eck (Skizze)") }),
      (v, f) => cokgen(f, Math.min(v.n, 8), { kare: true, not: L(f, "düzgün " + v.n + "-gen ve kare", "regular " + v.n + "-gon and square", "regelmäßiges " + v.n + "-Eck und Quadrat") }),
      (v, f) => cokgen(f, 6, { uzanti: true, not: L(f, "düzgün " + v.n + "-gen (temsilî çizim)", "regular " + v.n + "-gon (sketch)", "regelmäßiges " + v.n + "-Eck (Skizze)") }),
      (v, f) => cokgen(f, 6, { cizgi: [[0, 2], [0, 3], [0, 4]], not: L(f, "köşegen sayısı = " + v.k + " · kenar sayısı", "diagonals = " + v.k + " · sides", "Diagonalen = " + v.k + " · Seiten") }),
      (v, f) => cokgen(f, 6, { not: L(f, "iç açı − dış açı = " + v.D + "°", "interior − exterior = " + v.D + "°", "Innen- − Außenwinkel = " + v.D + "°") }),
    ],
    "mat-11-icbukey-cokgen": [
      (v, f) => okUcu(f, { a: v.a + "°", b: v.b + "°", c: v.c + "°", d: "x", not: L(f, "x: D köşesinde dışarıdan görülen açı", "x: angle at D seen from outside", "x: Winkel bei D von außen") }),
      (v, f) => okUcu(f, { a: v.a + "°", b: v.b + "°", c: v.c + "°", not: L(f, "D'deki iç açı (180°'den büyük) = ?", "interior angle at D (over 180°) = ?", "Innenwinkel bei D (über 180°) = ?") }),
      (v, f) => yildiz(f, { acilar: [v.a + "°", v.b + "°", v.c + "°", v.d + "°", "?"] }),
      (v, f) => lOda(f, { alt: v.W + " m", sol: v.H + " m", not: L(f, "bütün köşeler dik", "all corners are right angles", "alle Ecken rechtwinklig") }),
      (v, f) => besgenIc(f, { acilar: [v.a + "°", v.b + "°", v.c + "°", "?", v.e + "°"] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Düzgün altıgen ----------
  add({
    id: "mat-11-duzgun-altigen", topic: "mat-geometri", level: 2,
    ...K({ s2: { min: 1, max: 10 }, s: "2 * s2", x: "6 * s2 * s2", d1: "3 * s2 * s2", d2: "4 * s2 * s2", d3: "12 * s2", d4: "12 * s2 * s2" }, [],
      T("Şekildeki ABCDEF düzgün altıgeninin bir kenarı {s} cm'dir. Altıgenin alanı k√3 cm² olduğuna göre k kaçtır?",
        "Regular hexagon ABCDEF in the figure has side {s} cm. Its area is k√3 cm². What is k?",
        "Das regelmäßige Sechseck ABCDEF der Abbildung hat die Seite {s} cm. Seine Fläche ist k√3 cm². Wie groß ist k?"),
      S(["Merkez köşelere birleştirilince altıgen, kenarı {s} cm olan 6 eşkenar üçgene ayrılır.", "Bir eşkenar üçgenin alanı {s}² · √3 / 4 = {=s*s/4}√3 cm².", "Altıgenin alanı 6 · {=s*s/4}√3 = {x}√3 cm², k = {x}."],
        ["Joining the centre to the vertices splits the hexagon into 6 equilateral triangles of side {s} cm.", "Each has area {s}² · √3 / 4 = {=s*s/4}√3 cm².", "Hexagon area = 6 · {=s*s/4}√3 = {x}√3 cm², so k = {x}."],
        ["Verbindet man die Mitte mit den Ecken, zerfällt das Sechseck in 6 gleichseitige Dreiecke mit Seite {s} cm.", "Jedes hat die Fläche {s}² · √3 / 4 = {=s*s/4}√3 cm².", "Sechseckfläche = 6 · {=s*s/4}√3 = {x}√3 cm², also k = {x}."])),
    // Kurgular: alan, merkezin kenara uzaklığından kenar, kısa köşegenin karesi, ACE üçgeninin alanı, ABC üçgeninin alanı
    scenarios: [
      {},
      K({ t: { min: 1, max: 15 }, x: "2 * t", d1: "t", d2: "3 * t", d3: "4 * t", d4: "2 * t + 2" }, [],
        T("Şekildeki düzgün altıgenin merkezinin bir kenara uzaklığı {t}√3 cm'dir. Altıgenin bir kenarı kaç cm'dir?",
          "In the regular hexagon in the figure, the distance from the centre to a side is {t}√3 cm. How long is one side, in cm?",
          "Im regelmäßigen Sechseck der Abbildung ist der Abstand der Mitte von einer Seite {t}√3 cm. Wie lang ist eine Seite in cm?"),
        S(["Merkez ile bir kenarın uçları eşkenar üçgen oluşturur; merkezin kenara uzaklığı bu üçgenin yüksekliğidir.", "Kenarı a olan eşkenar üçgenin yüksekliği a√3 / 2'dir: a√3 / 2 = {t}√3.", "a = 2 · {t} = {x} cm."],
          ["The centre and the ends of a side form an equilateral triangle; the distance to the side is its height.", "An equilateral triangle with side a has height a√3 / 2: a√3 / 2 = {t}√3.", "a = 2 · {t} = {x} cm."],
          ["Die Mitte und die Endpunkte einer Seite bilden ein gleichseitiges Dreieck; der Abstand ist seine Höhe.", "Ein gleichseitiges Dreieck mit Seite a hat die Höhe a√3 / 2: a√3 / 2 = {t}√3.", "a = 2 · {t} = {x} cm."]), { unit: "cm" }),
      K({ s: { min: 2, max: 20 }, x: "3 * s * s", d1: "2 * s * s", d2: "4 * s * s", d3: "s * s", d4: "3 * s * s + s" }, [],
        T("Şekildeki ABCDEF düzgün altıgeninin bir kenarı {s} cm'dir. [AC] köşegeninin uzunluğunun karesi kaçtır?",
          "Regular hexagon ABCDEF has side {s} cm. What is the square of the length of diagonal [AC]?",
          "Das regelmäßige Sechseck ABCDEF hat die Seite {s} cm. Wie groß ist das Quadrat der Länge der Diagonale [AC]?"),
        S(["Düzgün altıgenin bir iç açısı 120°'dir; ABC üçgeninde |AB| = |BC| = {s} ve m(B) = 120°.", "Kosinüs teoremi: |AC|² = {s}² + {s}² − 2 · {s} · {s} · cos 120°.", "cos 120° = −1/2 olduğundan |AC|² = 3 · {s}² = {x}."],
          ["A regular hexagon has interior angles of 120°; in triangle ABC, |AB| = |BC| = {s} and m(B) = 120°.", "Law of cosines: |AC|² = {s}² + {s}² − 2 · {s} · {s} · cos 120°.", "Since cos 120° = −1/2, |AC|² = 3 · {s}² = {x}."],
          ["Ein regelmäßiges Sechseck hat Innenwinkel von 120°; im Dreieck ABC ist |AB| = |BC| = {s} und m(B) = 120°.", "Kosinussatz: |AC|² = {s}² + {s}² − 2 · {s} · {s} · cos 120°.", "Mit cos 120° = −1/2 ist |AC|² = 3 · {s}² = {x}."])),
      K({ u: { min: 4, max: 60 }, S: "6 * u", x: "3 * u", d1: "2 * u", d2: "u", d3: "4 * u", d4: "S" }, [],
        T("Şekildeki ABCDEF düzgün altıgeninin alanı {S} cm²'dir. A, C ve E köşeleri birleştirilerek ACE üçgeni çiziliyor. ACE üçgeninin alanı kaç cm²'dir?",
          "Regular hexagon ABCDEF has area {S} cm². Joining vertices A, C and E gives triangle ACE. What is the area of triangle ACE in cm²?",
          "Das regelmäßige Sechseck ABCDEF hat die Fläche {S} cm². Verbindet man A, C und E, entsteht das Dreieck ACE. Wie groß ist seine Fläche in cm²?"),
        S(["Altıgen, merkezde birleşen 6 eş eşkenar üçgenden oluşur; her biri {=S/6} cm².", "ABC, CDE ve EFA üçgenlerinin her biri, merkezdeki iki üçgenden oluşan eşkenar dörtgenin yarısıdır: {=S/6} cm².", "ACE = {S} − 3 · {=S/6} = {x} cm²."],
          ["The hexagon is made of 6 congruent equilateral triangles meeting at the centre, each {=S/6} cm².", "Each of triangles ABC, CDE and EFA is half of a rhombus made of two central triangles: {=S/6} cm².", "ACE = {S} − 3 · {=S/6} = {x} cm²."],
          ["Das Sechseck besteht aus 6 kongruenten gleichseitigen Dreiecken um die Mitte, je {=S/6} cm².", "Jedes der Dreiecke ABC, CDE und EFA ist die Hälfte einer Raute aus zwei Mitteldreiecken: {=S/6} cm².", "ACE = {S} − 3 · {=S/6} = {x} cm²."]), { unit: "cm²" }),
      K({ w: { min: 1, max: 12 }, s: "2 * w", x: "w * w", d1: "2 * w * w", d2: "6 * w * w", d3: "4 * w * w", d4: "2 * w" }, [],
        T("Şekildeki ABCDEF düzgün altıgeninin çevresi {=6*s} cm'dir. Taralı ABC üçgeninin alanı k√3 cm² olduğuna göre k kaçtır?",
          "Regular hexagon ABCDEF has perimeter {=6*s} cm. The shaded triangle ABC has area k√3 cm². What is k?",
          "Das regelmäßige Sechseck ABCDEF hat den Umfang {=6*s} cm. Das schraffierte Dreieck ABC hat die Fläche k√3 cm². Wie groß ist k?"),
        S(["Bir kenar {=6*s} / 6 = {s} cm; ABC üçgeninde |AB| = |BC| = {s} cm ve m(B) = 120°.", "Alan = (1/2) · {s} · {s} · sin 120° ve sin 120° = √3 / 2.", "Alan = {=s*s} · √3 / 4 = {x}√3 cm², k = {x}."],
          ["One side is {=6*s} / 6 = {s} cm; in triangle ABC, |AB| = |BC| = {s} cm and m(B) = 120°.", "Area = (1/2) · {s} · {s} · sin 120° with sin 120° = √3 / 2.", "Area = {=s*s} · √3 / 4 = {x}√3 cm², so k = {x}."],
          ["Eine Seite ist {=6*s} / 6 = {s} cm; im Dreieck ABC ist |AB| = |BC| = {s} cm und m(B) = 120°.", "Fläche = (1/2) · {s} · {s} · sin 120° mit sin 120° = √3 / 2.", "Fläche = {=s*s} · √3 / 4 = {x}√3 cm², also k = {x}."])),
    ],
  });

  // ---------- 2) Düzgün çokgende açılar ----------
  const NIC = { i: { min: 1, max: 6 }, n: "pick(i, 5, 6, 8, 9, 10, 12)", ic: "180 - 360 / n" };
  add({
    id: "mat-11-duzgun-cokgen-aci", topic: "mat-geometri", level: 2,
    ...K({ i: { min: 1, max: 7 }, n: "pick(i, 5, 6, 9, 10, 12, 15, 18)", x: "180 / n", d1: "360 / n", d2: "180 - 360 / n", d3: "180 - 180 / n", d4: "180 / n + 10" }, [],
      T("Bir düzgün {n}-genin ardışık üç köşesi A, B ve C'dir (şekil). [AC] köşegeni çizildiğine göre m(BAC) kaç derecedir?",
        "A, B and C are three consecutive vertices of a regular {n}-gon (figure). Diagonal [AC] is drawn. What is m(BAC) in degrees?",
        "A, B und C sind drei aufeinanderfolgende Ecken eines regelmäßigen {n}-Ecks (Abbildung). Die Diagonale [AC] wird gezogen. Wie groß ist m(BAC) in Grad?"),
      S(["Düzgün {n}-genin bir iç açısı ({n} − 2) · 180 / {n} = {=180-360/n}°'dir.", "ABC üçgeninde |AB| = |BC| olduğundan taban açıları eşittir.", "m(BAC) = (180 − {=180-360/n}) / 2 = {x}°."],
        ["An interior angle of a regular {n}-gon is ({n} − 2) · 180 / {n} = {=180-360/n}°.", "In triangle ABC, |AB| = |BC|, so the base angles are equal.", "m(BAC) = (180 − {=180-360/n}) / 2 = {x}°."],
        ["Ein Innenwinkel des regelmäßigen {n}-Ecks ist ({n} − 2) · 180 / {n} = {=180-360/n}°.", "Im Dreieck ABC ist |AB| = |BC|, die Basiswinkel sind gleich.", "m(BAC) = (180 − {=180-360/n}) / 2 = {x}°."]), { unit: "°" }),
    // Kurgular: köşegenle oluşan taban açısı, kare ile çokgen arasında kalan açı, kenar uzantılarının açısı, köşegen sayısından kenar sayısı, iç ve dış açı farkından kenar sayısı
    scenarios: [
      {},
      K({ ...NIC, x: "270 - ic", d1: "ic", d2: "360 - ic", d3: "ic - 90", d4: "280 - ic" }, [],
        T("Şekilde bir düzgün {n}-genin [AB] kenarı üzerine, çokgenin dışında kalacak biçimde ABKL karesi çizilmiştir. B köşesinde, karenin [BK] kenarı ile çokgenin [BC] kenarı arasında kalan ve iki şeklin de dışındaki açı kaç derecedir?",
          "On side [AB] of a regular {n}-gon, square ABKL is drawn outside the polygon (figure). At vertex B, what is the angle between square side [BK] and polygon side [BC] that lies outside both shapes, in degrees?",
          "Auf der Seite [AB] eines regelmäßigen {n}-Ecks ist außen das Quadrat ABKL gezeichnet (Abbildung). Wie groß ist bei B der Winkel zwischen der Quadratseite [BK] und der Seite [BC], der außerhalb beider Figuren liegt, in Grad?"),
        S(["B noktası çevresindeki açıların toplamı 360°'dir.", "Çokgenin iç açısı {ic}°, karenin açısı 90°.", "İstenen açı = 360 − {ic} − 90 = {x}°."],
          ["The angles around point B add up to 360°.", "The polygon's interior angle is {ic}°, the square's angle is 90°.", "Required angle = 360 − {ic} − 90 = {x}°."],
          ["Die Winkel um den Punkt B ergeben 360°.", "Der Innenwinkel des Vielecks ist {ic}°, der des Quadrats 90°.", "Gesuchter Winkel = 360 − {ic} − 90 = {x}°."]), { unit: "°" }),
      K({ ...NIC, x: "180 - 720 / n", d1: "360 / n", d2: "ic", d3: "720 / n", d4: "200 - 720 / n" }, [],
        T("Şekilde bir düzgün {n}-genin ardışık dört köşesi A, B, C ve D'dir. [AB] ve [DC] kenarlarının B ve C yönündeki uzantıları P noktasında kesişiyor. m(BPC) kaç derecedir?",
          "A, B, C and D are four consecutive vertices of a regular {n}-gon (figure). Sides [AB] and [DC], extended beyond B and C, meet at P. What is m(BPC) in degrees?",
          "A, B, C und D sind vier aufeinanderfolgende Ecken eines regelmäßigen {n}-Ecks (Abbildung). Die über B bzw. C hinaus verlängerten Seiten [AB] und [DC] schneiden sich in P. Wie groß ist m(BPC) in Grad?"),
        S(["Düzgün {n}-genin bir dış açısı 360 / {n} = {=360/n}°'dir.", "PBC üçgeninde B ve C'deki açılar birer dış açıdır: her biri {=360/n}°.", "m(BPC) = 180 − 2 · {=360/n} = {x}°."],
          ["An exterior angle of a regular {n}-gon is 360 / {n} = {=360/n}°.", "In triangle PBC, the angles at B and C are exterior angles, {=360/n}° each.", "m(BPC) = 180 − 2 · {=360/n} = {x}°."],
          ["Ein Außenwinkel des regelmäßigen {n}-Ecks ist 360 / {n} = {=360/n}°.", "Im Dreieck PBC sind die Winkel bei B und C Außenwinkel, je {=360/n}°.", "m(BPC) = 180 − 2 · {=360/n} = {x}°."]), { unit: "°" }),
      K({ k: { min: 1, max: 10 }, x: "2 * k + 3", d1: "2 * k", d2: "2 * k + 1", d3: "2 * k + 5", d4: "k + 3" }, [],
        T("Bir dışbükey çokgenin köşegen sayısı, kenar sayısının {k} katıdır (şekil). Bu çokgen kaç kenarlıdır?",
          "A convex polygon has {k} times as many diagonals as sides (figure). How many sides does it have?",
          "Ein konvexes Vieleck hat {k}-mal so viele Diagonalen wie Seiten (Abbildung). Wie viele Seiten hat es?"),
        S(["n kenarlı dışbükey çokgende her köşeden n − 3 köşegen çıkar; her köşegen iki kez sayılır: n(n − 3) / 2.", "n(n − 3) / 2 = {k} · n ⇒ n − 3 = {=2*k}.", "n = {x}."],
          ["In a convex n-gon each vertex sends n − 3 diagonals, each counted twice: n(n − 3) / 2.", "n(n − 3) / 2 = {k} · n ⇒ n − 3 = {=2*k}.", "n = {x}."],
          ["Im konvexen n-Eck gehen von jeder Ecke n − 3 Diagonalen aus, jede doppelt gezählt: n(n − 3) / 2.", "n(n − 3) / 2 = {k} · n ⇒ n − 3 = {=2*k}.", "n = {x}."])),
      K({ i: { min: 1, max: 11 }, x: "pick(i, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 36)", D: "180 - 720 / x", d1: "x + 1", d2: "x - 1", d3: "2 * x", d4: "x + 2" }, [],
        T("Bir düzgün çokgenin bir iç açısı, bir dış açısından {D}° fazladır (şekil). Bu çokgen kaç kenarlıdır?",
          "An interior angle of a regular polygon is {D}° larger than an exterior angle (figure). How many sides does the polygon have?",
          "Ein Innenwinkel eines regelmäßigen Vielecks ist um {D}° größer als ein Außenwinkel (Abbildung). Wie viele Seiten hat das Vieleck?"),
        S(["Dış açı d olsun; iç açı 180 − d olur.", "(180 − d) − d = {D} ⇒ d = {=360/x}°.", "Kenar sayısı = 360 / {=360/x} = {x}."],
          ["Let the exterior angle be d; the interior angle is 180 − d.", "(180 − d) − d = {D} ⇒ d = {=360/x}°.", "Number of sides = 360 / {=360/x} = {x}."],
          ["Der Außenwinkel sei d; der Innenwinkel ist 180 − d.", "(180 − d) − d = {D} ⇒ d = {=360/x}°.", "Seitenzahl = 360 / {=360/x} = {x}."])),
    ],
  });

  // ---------- 3) İçbükey çokgenler ----------
  add({
    id: "mat-11-icbukey-cokgen", topic: "mat-geometri", level: 2,
    ...K({ a: { min: 20, max: 70 }, b: { min: 15, max: 50 }, c: { min: 15, max: 50 }, x: "a + b + c", d1: "360 - a - b - c", d2: "180 - a", d3: "a + b", d4: "180 - b - c" }, ["a + b + c < 170"],
      T("Şekildeki ABCD dörtgeni ok ucu biçiminde içbükey bir dörtgendir. m(BAC) = {a}°, m(ABD) = {b}° ve m(ACD) = {c}°'dir. D köşesinde, dörtgenin dışından bakıldığında görülen BDC açısı (şekilde x) kaç derecedir?",
        "Quadrilateral ABCD in the figure is concave, shaped like an arrowhead. m(BAC) = {a}°, m(ABD) = {b}° and m(ACD) = {c}°. At D, what is angle BDC seen from outside the quadrilateral (x in the figure), in degrees?",
        "Das Viereck ABCD der Abbildung ist konkav und pfeilspitzenförmig. m(BAC) = {a}°, m(ABD) = {b}° und m(ACD) = {c}°. Wie groß ist bei D der von außen sichtbare Winkel BDC (x in der Abbildung) in Grad?"),
      S(["İçbükey dörtgenin de iç açıları toplamı 360°'dir; D'deki iç açı 360 − ({a} + {b} + {c}) olur.", "x, D'deki iç açıyla birlikte tam açıyı (360°) tamamlar.", "x = {a} + {b} + {c} = {x}°."],
        ["The interior angles of a concave quadrilateral also add up to 360°; the interior angle at D is 360 − ({a} + {b} + {c}).", "x and the interior angle at D together make a full turn (360°).", "x = {a} + {b} + {c} = {x}°."],
        ["Auch beim konkaven Viereck ergeben die Innenwinkel 360°; der Innenwinkel bei D ist 360 − ({a} + {b} + {c}).", "x und der Innenwinkel bei D ergeben zusammen den Vollwinkel (360°).", "x = {a} + {b} + {c} = {x}°."]), { unit: "°" }),
    // Kurgular: ok ucunda dış açı, ok ucunda 180°'den büyük iç açı, yıldızın uç açısı, L biçimli odanın çevresi, içbükey beşgende iç açı
    scenarios: [
      {},
      K({ a: { min: 20, max: 70 }, b: { min: 15, max: 50 }, c: { min: 15, max: 50 }, x: "360 - a - b - c", d1: "a + b + c", d2: "180 + a", d3: "360 - a - b", d4: "180 + b + c" }, ["a + b + c < 170"],
        T("Şekildeki ok ucu biçimli ABCD dörtgeni içbükeydir. m(BAC) = {a}°, m(ABD) = {b}° ve m(ACD) = {c}°'dir. Dörtgenin D köşesindeki iç açısı kaç derecedir?",
          "Arrowhead-shaped quadrilateral ABCD is concave. m(BAC) = {a}°, m(ABD) = {b}° and m(ACD) = {c}°. What is the interior angle of the quadrilateral at D, in degrees?",
          "Das pfeilspitzenförmige Viereck ABCD ist konkav. m(BAC) = {a}°, m(ABD) = {b}° und m(ACD) = {c}°. Wie groß ist der Innenwinkel bei D in Grad?"),
        S(["Bir dörtgen içbükey de olsa iç açılarının toplamı 360°'dir; bunu bir köşegenle iki üçgene ayırarak görebiliriz.", "{a} + {b} + {c} + m(D) = 360.", "m(D) = 360 − {=a+b+c} = {x}°; açı 180°'den büyüktür, D içbükey köşedir."],
          ["Even a concave quadrilateral has interior angles adding up to 360°; a diagonal splits it into two triangles.", "{a} + {b} + {c} + m(D) = 360.", "m(D) = 360 − {=a+b+c} = {x}°; it is over 180°, so D is the reflex vertex."],
          ["Auch ein konkaves Viereck hat die Innenwinkelsumme 360°; eine Diagonale teilt es in zwei Dreiecke.", "{a} + {b} + {c} + m(D) = 360.", "m(D) = 360 − {=a+b+c} = {x}°; über 180°, D ist die überstumpfe Ecke."]), { unit: "°" }),
      K({ a: { min: 20, max: 45 }, b: { min: 20, max: 45 }, c: { min: 20, max: 45 }, d: { min: 20, max: 45 }, x: "180 - a - b - c - d", d1: "360 - a - b - c - d", d2: "540 - a - b - c - d", d3: "180 - a - b", d4: "180 - c - d" }, ["a + b + c + d <= 165"],
        T("Şekildeki beş köşeli yıldızın A, B, C ve D uçlarındaki açılar sırasıyla {a}°, {b}°, {c}° ve {d}°'dir. Yıldızın E ucundaki açı kaç derecedir?",
          "In the five-pointed star in the figure, the angles at tips A, B, C and D are {a}°, {b}°, {c}° and {d}°. What is the angle at tip E, in degrees?",
          "Beim fünfzackigen Stern der Abbildung sind die Winkel an den Spitzen A, B, C und D {a}°, {b}°, {c}° und {d}°. Wie groß ist der Winkel an der Spitze E in Grad?"),
        S(["Yıldızın içindeki beşgenin her köşesinde, iki ucun açılarının toplamı bir dış açıya eşittir; bu yüzden beş uç açısının toplamı bir üçgenin açıları kadardır.", "Uç açılarının toplamı 180°'dir.", "E ucundaki açı = 180 − ({a} + {b} + {c} + {d}) = {x}°."],
          ["At each vertex of the inner pentagon, two tip angles add up to an exterior angle; so the five tip angles add up like the angles of a triangle.", "The tip angles add up to 180°.", "Angle at E = 180 − ({a} + {b} + {c} + {d}) = {x}°."],
          ["An jeder Ecke des inneren Fünfecks ergeben zwei Spitzenwinkel einen Außenwinkel; daher ergeben die fünf Spitzenwinkel zusammen 180°.", "Die Spitzenwinkel ergeben 180°.", "Winkel bei E = 180 − ({a} + {b} + {c} + {d}) = {x}°."]), { unit: "°" }),
      K({ W: { min: 6, max: 20 }, H: { min: 4, max: 16 }, x: "2 * (W + H)", d1: "W * H", d2: "W + H", d3: "2 * (W + H) + 4", d4: "3 * (W + H)" }, ["W > H"],
        T("Şekildeki L biçimli odanın bütün köşeleri dik açıdır. Odanın en uzun kenarı {W} m, soldaki kenarı {H} m'dir. Girintinin ölçüleri verilmediği hâlde odanın çevresi bulunabilir. Odanın çevresi kaç m'dir?",
          "All corners of the L-shaped room in the figure are right angles. Its longest side is {W} m and its left side is {H} m. The perimeter can be found even though the notch is not measured. What is the perimeter in m?",
          "Alle Ecken des L-förmigen Raums der Abbildung sind rechte Winkel. Die längste Seite ist {W} m, die linke {H} m lang. Der Umfang lässt sich bestimmen, obwohl die Aussparung nicht vermessen ist. Wie groß ist er in m?"),
        S(["Üstteki iki yatay kenarın toplamı alttaki kenara eşittir: {W} m.", "Sağdaki iki düşey kenarın toplamı soldaki kenara eşittir: {H} m.", "Çevre = 2 · {W} + 2 · {H} = {x} m."],
          ["The two upper horizontal sides add up to the bottom side: {W} m.", "The two right vertical sides add up to the left side: {H} m.", "Perimeter = 2 · {W} + 2 · {H} = {x} m."],
          ["Die beiden oberen waagerechten Seiten ergeben zusammen die untere: {W} m.", "Die beiden rechten senkrechten Seiten ergeben zusammen die linke: {H} m.", "Umfang = 2 · {W} + 2 · {H} = {x} m."]), { unit: "m" }),
      K({ a: { min: 70, max: 95 }, b: { min: 70, max: 95 }, c: { min: 30, max: 60 }, e: { min: 30, max: 60 }, x: "540 - a - b - c - e", d1: "x - 180", d2: "x + 180", d3: "a + b + c + e - 180", d4: "540 - a - b - c" }, ["x > 190", "x < 300"],
        T("Şekildeki ABCDE beşgeni içbükeydir; D köşesindeki iç açı 180°'den büyüktür. m(A) = {a}°, m(B) = {b}°, m(C) = {c}° ve m(E) = {e}° olduğuna göre D köşesindeki iç açı kaç derecedir?",
          "Pentagon ABCDE in the figure is concave; its interior angle at D is over 180°. Given m(A) = {a}°, m(B) = {b}°, m(C) = {c}° and m(E) = {e}°, what is the interior angle at D, in degrees?",
          "Das Fünfeck ABCDE der Abbildung ist konkav; sein Innenwinkel bei D ist größer als 180°. Mit m(A) = {a}°, m(B) = {b}°, m(C) = {c}° und m(E) = {e}°: Wie groß ist der Innenwinkel bei D in Grad?"),
        S(["Beşgenin iç açıları toplamı, içbükey olsa da (5 − 2) · 180 = 540°'dir.", "{a} + {b} + {c} + {e} = {=a+b+c+e}.", "m(D) = 540 − {=a+b+c+e} = {x}°."],
          ["A pentagon's interior angles add up to (5 − 2) · 180 = 540°, concave or not.", "{a} + {b} + {c} + {e} = {=a+b+c+e}.", "m(D) = 540 − {=a+b+c+e} = {x}°."],
          ["Die Innenwinkel eines Fünfecks ergeben (5 − 2) · 180 = 540°, auch wenn es konkav ist.", "{a} + {b} + {c} + {e} = {=a+b+c+e}.", "m(D) = 540 − {=a+b+c+e} = {x}°."]), { unit: "°" }),
    ],
  });
})();
