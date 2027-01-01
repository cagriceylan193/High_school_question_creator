// MATEMATİK · 12. sınıf (Maarif MAT.12 Çember ve Daire, MAT.12 Geometrik Cisimler, MAT.12 Diziler): kare içindeki çeyrek
// dairelerle alan ve çevre; koni ve silindirde hacim, su doldurma; yere düşüp sıçrayan topta geometrik dizi (şekilli) (#271).
// Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun
// kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-12-daire-koni-top.js alanları ızgara üzerinde nokta sayarak, hacimleri dilimleyerek, topun
// yolunu sıçrayışları tek tek izleyerek bağımsız olarak hesaplar.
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
  // birim kare [0, 1]² → 150 px'lik kutu; ciz(s, X, Y, L) içeriği çizer
  const kutu = (f, ciz, o = {}) => {
    const L = 150, x0 = 75, y0 = 22, s = f.svg(300, y0 + L + (o.alt ? 46 : 30));
    const X = (u) => x0 + u * L, Y = (w) => y0 + (1 - w) * L;
    ciz(s, X, Y, L);
    if (o.alt) s.add(f.text(150, y0 + L + 34, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const harf = (f, s, X, Y, adlar) => adlar.forEach(([ad, u, w, dx, dy]) => s.add(f.text(X(u) + dx, Y(w) + dy, ad, { size: 13, cls: "b" })));
  const KOSE = [["A", 0, 0, -10, 10], ["B", 1, 0, 10, 10], ["C", 1, 1, 10, -10], ["D", 0, 1, -10, -10]];
  // yandan görünüş: elips (üst yüz ya da taban), arka yarısı kesik
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy}`, cls);
  const yarim = (f, cx, cy, rx, ry, ust, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 0 ${ust ? 1 : 0} ${cx + rx},${cy}`, cls);
  // koni (tepe yukarı ya da aşağı) ve silindir, yandan
  const koniCiz = (f, s, cx, yTaban, yTepe, R) => {
    s.add(f.poly([[cx - R, yTaban], [cx + R, yTaban], [cx, yTepe]], "obj"), elips(f, cx, yTaban, R, R * 0.28, "obj"));
    s.add(f.line(cx - R, yTaban, cx, yTepe, "ln"), f.line(cx + R, yTaban, cx, yTepe, "ln"));
    s.add(yarim(f, cx, yTaban, R, R * 0.28, yTepe < yTaban, "ln"), yarim(f, cx, yTaban, R, R * 0.28, yTepe > yTaban, "dash"));
  };
  const silindirCiz = (f, s, cx, yAlt, yUst, R) => {
    s.add(f.rect(cx - R, yUst, 2 * R, yAlt - yUst, "obj"), elips(f, cx, yAlt, R, R * 0.28, "obj"), elips(f, cx, yUst, R, R * 0.28, "obj"));
    s.add(f.line(cx - R, yUst, cx - R, yAlt, "ln"), f.line(cx + R, yUst, cx + R, yAlt, "ln"));
    s.add(yarim(f, cx, yAlt, R, R * 0.28, false, "ln"), yarim(f, cx, yAlt, R, R * 0.28, true, "dash"), elips(f, cx, yUst, R, R * 0.28, "ln"));
  };
  // silindir ve koni yan yana (koni dolusu suyla silindir doldurma)
  const silindirKoni = (f, v) => {
    const s = f.svg(320, 236), k = Math.min(70 / (v.m * v.r), 150 / (v.t * v.k)), yz = 190;
    const R1 = v.m * v.r * k, H1 = v.t * v.k * k, R2 = v.r * k, H2 = v.k * k;
    silindirCiz(f, s, 90, yz, yz - H1, R1);
    koniCiz(f, s, 245, yz - H2 + 12, yz + 12, R2);
    s.add(f.text(90, yz - H1 / 2, "h = " + v.t * v.k + " cm", { size: 12, halo: true }), f.text(90, yz + R1 * 0.28 + 14, "r = " + v.m * v.r + " cm", { size: 12, cls: "mut" }));
    s.add(f.text(245 + R2 + 8, yz - H2 / 2 + 12, v.k + " cm", { size: 12, a: "start", halo: true }), f.text(245, yz - H2 + 12 - R2 * 0.28 - 10, "r = " + v.r + " cm", { size: 12, cls: "mut" }));
    s.add(f.text(90, 16, f.et("kap", "container", "Behälter"), { size: 12, cls: "mut" }), f.text(245, 16, f.et("bardak", "cup", "Becher"), { size: 12, cls: "mut" }));
    return s;
  };
  // tepesi aşağıda koni, yüksekliğinin yarısına kadar su
  const tersKoni = (f, v) => {
    const s = f.svg(280, 232), cx = 130, yt = 54, yb = 212, R = 80, ym = (yt + yb) / 2;
    koniCiz(f, s, cx, yt, yb, R);
    s.add(f.poly([[cx - R / 2, ym], [cx + R / 2, ym], [cx, yb]], "liq"), elips(f, cx, ym, R / 2, (R / 2) * 0.28, "liq"));
    s.add(f.line(cx - R / 2, ym, cx, yb, "ln"), f.line(cx + R / 2, ym, cx, yb, "ln"), elips(f, cx, ym, R / 2, (R / 2) * 0.28, "ln"));
    s.add(f.line(cx + R + 18, yt, cx + R + 18, yb, "thin"), f.line(cx + R + 12, ym, cx + R + 24, ym, "thin"));
    s.add(f.text(cx + R + 26, (yt + ym) / 2, "h/2", { size: 12, a: "start" }), f.text(cx + R + 26, (ym + yb) / 2, "h/2", { size: 12, a: "start" }));
    s.add(f.text(cx, 16, "V = " + v.V + " cm³", { size: 12, cls: "mut" }), f.text(cx - R / 2 - 12, ym + 26, f.et("su", "water", "Wasser"), { size: 12, halo: true }));
    return s;
  };
  // sıçrayan top: hs = tepe yükseklikleri (ilk bırakış dahil), et = yükseklik yazıları (boş olanlar yazılmaz)
  const top = (f, hs, et, o = {}) => {
    const W = 330, H = 220, s = f.svg(W, H), yz = H - 34, sc = (H - 80) / hs[0];
    const gen = hs.map((h) => 26 * Math.sqrt(h / hs[0]) + 10), top0 = gen.reduce((a, b) => a + 2 * b, -gen[0]), k = Math.min(1, (W - 70) / top0);
    let x = 34, d = `M${x},${yz - hs[0] * sc}`;
    const tepe = [[x, yz - hs[0] * sc]];
    x += gen[0] * k; d += ` Q${x - gen[0] * k * 0.15},${yz - hs[0] * sc} ${x},${yz}`;
    for (let i = 1; i < hs.length; i++) {
      const w = 2 * gen[i] * k, yp = yz - hs[i] * sc;
      d += ` Q${x + w / 2},${yz - 2 * hs[i] * sc} ${x + w},${yz}`;
      tepe.push([x + w / 2, yp]); x += w;
    }
    s.add(f.line(20, yz, W - 16, yz, "ln thick"), f.path(d, "acc"), f.circle(tepe[0][0], tepe[0][1] - 7, 7, "obj"));
    tepe.forEach(([px, py], i) => { if (et[i]) s.add(f.line(px, py, px, yz, "dash"), f.text(px + (i ? 0 : 14), py - (i ? 10 : 0), et[i], { size: 12, halo: true, a: i ? "middle" : "start" })); });
    if (o.alt) s.add(f.text(W / 2, H - 12, o.alt, { size: 12, cls: "mut" }));
    return s;
  };

  const CD = (a) => ({ a: { values: a } });

  const SEKIL = {
    "mat-12-ceyrek-daire": [
      (v, f) => kutu(f, (s, X, Y, L) => {
        s.add(f.path(`M${X(1)},${Y(0)} L${X(1)},${Y(1)} L${X(0)},${Y(1)} A${L},${L} 0 0 1 ${X(1)},${Y(0)} Z`, "liq"));
        s.add(f.rect(X(0), Y(1), L, L, "ln"), f.path(`M${X(0)},${Y(1)} A${L},${L} 0 0 1 ${X(1)},${Y(0)}`, "ln"));
        harf(f, s, X, Y, KOSE); s.add(f.text(X(0.5), Y(0) + 14, v.a + " cm", { size: 12 }));
      }),
      (v, f) => kutu(f, (s, X, Y, L) => {
        s.add(f.path(`M${X(0)},${Y(0)} L${X(1)},${Y(0)} A${L},${L} 0 0 0 ${X(0)},${Y(1)} Z`, "liq"));
        s.add(f.line(X(0), Y(0), X(1), Y(0), "ln"), f.line(X(0), Y(0), X(0), Y(1), "ln"), f.path(`M${X(1)},${Y(0)} A${L},${L} 0 0 0 ${X(0)},${Y(1)}`, "acc"));
        s.add(f.polyline([[X(0) + 10, Y(0)], [X(0) + 10, Y(0) - 10], [X(0), Y(0) - 10]], "thin"));
        harf(f, s, X, Y, [["O", 0, 0, -10, 10], ["A", 1, 0, 10, 10], ["B", 0, 1, -10, -8]]); s.add(f.text(X(0.5), Y(0) + 14, v.r + " cm", { size: 12 }));
      }, { alt: f.et("Çevre = ?", "perimeter = ?", "Umfang = ?") }),
      (v, f) => kutu(f, (s, X, Y, L) => {
        s.add(f.path(`M${X(1)},${Y(0)} A${L},${L} 0 0 0 ${X(0)},${Y(1)} A${L},${L} 0 0 0 ${X(1)},${Y(0)} Z`, "liq"));
        s.add(f.rect(X(0), Y(1), L, L, "ln"), f.path(`M${X(1)},${Y(0)} A${L},${L} 0 0 0 ${X(0)},${Y(1)}`, "ln"), f.path(`M${X(0)},${Y(1)} A${L},${L} 0 0 0 ${X(1)},${Y(0)}`, "ln"));
        harf(f, s, X, Y, KOSE); s.add(f.text(X(0.5), Y(0) + 14, v.a + " cm", { size: 12 }));
      }),
      (v, f) => kutu(f, (s, X, Y, L) => {
        const R = L / 2, Rm = (w) => w;

        s.add(f.path(`M${X(0.5)},${Y(0)} A${R},${R} 0 0 1 ${X(1)},${Y(0.5)} A${R},${R} 0 0 1 ${X(0.5)},${Y(1)} A${R},${R} 0 0 1 ${X(0)},${Y(0.5)} A${R},${R} 0 0 1 ${X(0.5)},${Y(0)} Z`, "liq"));
        s.add(f.rect(X(0), Y(1), L, L, "ln"));
        for (const [p, q] of [[[0.5, 0], [0, 0.5]], [[1, 0.5], [0.5, 0]], [[0.5, 1], [1, 0.5]], [[0, 0.5], [0.5, 1]]]) s.add(f.path(`M${X(p[0])},${Y(Rm(p[1]))} A${R},${R} 0 0 0 ${X(q[0])},${Y(q[1])}`, "ln"));
        harf(f, s, X, Y, KOSE); s.add(f.text(X(0.25), Y(0) + 14, v.r + " cm", { size: 12 }), f.line(X(0.5), Y(0) - 5, X(0.5), Y(0) + 5, "thin"));
      }),
      (v, f) => kutu(f, (s, X, Y, L) => {
        s.add(f.path(`M${X(0)},${Y(0)} L${X(1)},${Y(0)} A${L},${L} 0 0 0 ${X(0)},${Y(1)} Z`, "liq"));
        s.add(f.line(X(0), Y(0), X(1), Y(0), "ln"), f.line(X(0), Y(0), X(0), Y(1), "ln"), f.path(`M${X(1)},${Y(0)} A${L},${L} 0 0 0 ${X(0)},${Y(1)}`, "ln"));
        harf(f, s, X, Y, [["O", 0, 0, -10, 10], ["A", 1, 0, 10, 10], ["B", 0, 1, -10, -8]]);
        s.add(f.text(X(0.5), Y(0) + 14, "r = ?", { size: 12 }), f.text(X(0.36), Y(0.36), v.A + " cm²", { size: 12, halo: true }));
      }),
    ],
    "mat-12-koni-su": [
      (v, f) => f.katiSekli({ tur: "koni", r: v.r, h: v.h, etR: v.r + " cm", etH: v.h + " cm" }),
      (v, f) => silindirKoni(f, v),
      (v, f) => tersKoni(f, v),
      (v, f) => f.katiSekli({ tur: "koni", r: v.r, h: v.h, etR: v.r + " cm", etL: v.l + " cm" }),
      (v, f) => f.katiSekli({ tur: "silindir", r: v.r, h: v.h, etR: v.r + " cm", etH: v.h + " cm", icKoni: true, alt: f.et("koni biçiminde oyulmuş", "cone-shaped hollow", "kegelförmig ausgehöhlt") }),
    ],
    "mat-12-sicrayan-top": [
      (v, f) => top(f, [1, v.p / v.q, (v.p / v.q) ** 2, (v.p / v.q) ** 3], [v.h + " m", "", v.n === 2 ? "?" : "", v.n === 3 ? "?" : ""]),
      (v, f) => top(f, [1, v.p / v.q, (v.p / v.q) ** 2, (v.p / v.q) ** 3, (v.p / v.q) ** 4], [v.h + " m"], { alt: f.et("durana kadar alınan toplam yol = ?", "total distance until it stops = ?", "Gesamtstrecke bis zum Stillstand = ?") }),
      (v, f) => top(f, [1, 0.5, 0.25, 0.125, 0.0625], [v.h + " m", "", "", "", ""], { alt: f.et(v.c + " m'nin altına ilk kez kaçıncı sıçrayışta iner?", "after which bounce is it first below " + v.c + " m?", "nach welchem Aufprall erstmals unter " + v.c + " m?") }),
      (v, f) => top(f, [1, v.p / v.q, (v.p / v.q) ** 2], [v.h + " m", "", ""], { alt: f.et("yere 3. kez değene kadarki yol = ?", "distance until the 3rd bounce = ?", "Strecke bis zum 3. Aufprall = ?") }),
      (v, f) => top(f, [1, v.p / v.q, (v.p / v.q) ** 2, (v.p / v.q) ** 3, (v.p / v.q) ** 4], ["?", "", v.y + " m", "", v.z + " m"]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Kare ve çeyrek daire ----------
  add({
    id: "mat-12-ceyrek-daire", topic: "mat-geometri", level: 2,
    ...K({ ...CD([6, 8, 10, 12, 14]), x: "a * a / 4", d1: "3 * a * a / 4", d2: "a * a", d3: "a * a / 2", d4: "a * a / 4 + a" }, [],
      T("Şekildeki ABCD karesinin bir kenarı {a} cm'dir. A merkezli, AB yarıçaplı çeyrek daire çizilmiştir. Taralı bölgenin alanı kaç cm²'dir? (π = 3 alınız.)",
        "Square ABCD has side {a} cm. A quarter circle centred at A with radius AB is drawn. What is the area of the shaded region in cm²? (π = 3)",
        "Das Quadrat ABCD hat die Seitenlänge {a} cm. Um A ist ein Viertelkreis mit Radius AB gezeichnet. Wie groß ist die schraffierte Fläche in cm²? (π = 3)"),
      S(["Karenin alanı: {a}² = {=a*a} cm².", "Çeyrek dairenin alanı: π · {a}² / 4 = 3 · {=a*a} / 4 = {=3*a*a/4} cm².", "Taralı alan = {=a*a} − {=3*a*a/4} = {x} cm²."],
        ["Area of the square: {a}² = {=a*a} cm².", "Area of the quarter circle: π · {a}² / 4 = 3 · {=a*a} / 4 = {=3*a*a/4} cm².", "Shaded area = {=a*a} − {=3*a*a/4} = {x} cm²."],
        ["Fläche des Quadrats: {a}² = {=a*a} cm².", "Fläche des Viertelkreises: π · {a}² / 4 = 3 · {=a*a} / 4 = {=3*a*a/4} cm².", "Schraffierte Fläche = {=a*a} − {=3*a*a/4} = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: kareden çeyrek daire çıkarma, çeyrek dairenin çevresi, iki çeyrek dairenin ortak bölgesi, dört köşedeki çeyrek dairelerin arası, alandan yarıçap
    scenarios: [
      {},
      K({ r: { values: [4, 6, 8, 10, 12] }, x: "7 * r / 2", d1: "3 * r / 2", d2: "2 * r", d3: "6 * r", d4: "3 * r * r / 4" }, [],
        T("Şekildeki O merkezli, {r} cm yarıçaplı çeyrek dairenin çevresi (iki yarıçap ve yay) kaç cm'dir? (π = 3 alınız.)",
          "The quarter circle centred at O has radius {r} cm. What is its perimeter (two radii and the arc) in cm? (π = 3)",
          "Der Viertelkreis um O hat den Radius {r} cm. Wie groß ist sein Umfang (zwei Radien und Bogen) in cm? (π = 3)"),
        S(["Yay, tam çemberin dörtte biridir: 2 · π · {r} / 4 = 6 · {r} / 4 = {=3*r/2} cm.", "İki yarıçap: 2 · {r} = {=2*r} cm.", "Çevre = {=3*r/2} + {=2*r} = {x} cm."],
          ["The arc is a quarter of the full circle: 2 · π · {r} / 4 = 6 · {r} / 4 = {=3*r/2} cm.", "Two radii: 2 · {r} = {=2*r} cm.", "Perimeter = {=3*r/2} + {=2*r} = {x} cm."],
          ["Der Bogen ist ein Viertel des Vollkreises: 2 · π · {r} / 4 = 6 · {r} / 4 = {=3*r/2} cm.", "Zwei Radien: 2 · {r} = {=2*r} cm.", "Umfang = {=3*r/2} + {=2*r} = {x} cm."]), { unit: "cm" }),
      K({ ...CD([2, 4, 6, 8, 10]), x: "a * a / 2", d1: "a * a / 4", d2: "3 * a * a / 4", d3: "a * a", d4: "3 * a * a / 2" }, [],
        T("Şekildeki ABCD karesinin bir kenarı {a} cm'dir. A ve C merkezli, kare kenarı uzunluğunda yarıçaplı iki çeyrek daire çizilmiştir. İki çeyrek dairenin ortak (taralı) bölgesinin alanı kaç cm²'dir? (π = 3 alınız.)",
          "Square ABCD has side {a} cm. Quarter circles centred at A and at C, each with radius equal to the side, are drawn. What is the area of their common (shaded) part in cm²? (π = 3)",
          "Das Quadrat ABCD hat die Seitenlänge {a} cm. Um A und um C sind Viertelkreise mit der Seitenlänge als Radius gezeichnet. Wie groß ist ihre gemeinsame (schraffierte) Fläche in cm²? (π = 3)"),
        S(["Her çeyrek dairenin alanı: 3 · {a}² / 4 = {=3*a*a/4} cm².", "İki çeyrek daire birlikte kareyi örter, ortak bölge iki kez sayılır: {=3*a*a/4} + {=3*a*a/4} = {=a*a} + taralı alan.", "Taralı alan = {=3*a*a/2} − {=a*a} = {x} cm²."],
          ["Each quarter circle has area 3 · {a}² / 4 = {=3*a*a/4} cm².", "Together they cover the square and count the common part twice: {=3*a*a/4} + {=3*a*a/4} = {=a*a} + shaded area.", "Shaded area = {=3*a*a/2} − {=a*a} = {x} cm²."],
          ["Jeder Viertelkreis hat die Fläche 3 · {a}² / 4 = {=3*a*a/4} cm².", "Zusammen bedecken sie das Quadrat, der gemeinsame Teil zählt doppelt: {=3*a*a/4} + {=3*a*a/4} = {=a*a} + schraffierte Fläche.", "Schraffierte Fläche = {=3*a*a/2} − {=a*a} = {x} cm²."]), { unit: "cm²" }),
      K({ r: { min: 2, max: 8 }, x: "r * r", d1: "3 * r * r", d2: "4 * r * r", d3: "2 * r * r", d4: "r * r + r" }, [],
        T("Şekildeki ABCD karesinin bir kenarı {=2*r} cm'dir. Karenin her köşesine, merkezi o köşede olan {r} cm yarıçaplı birer çeyrek daire çizilmiştir. Ortada kalan taralı bölgenin alanı kaç cm²'dir? (π = 3 alınız.)",
          "Square ABCD has side {=2*r} cm. At each corner a quarter circle of radius {r} cm centred at that corner is drawn. What is the area of the shaded region left in the middle, in cm²? (π = 3)",
          "Das Quadrat ABCD hat die Seitenlänge {=2*r} cm. In jeder Ecke ist ein Viertelkreis mit Radius {r} cm um diese Ecke gezeichnet. Wie groß ist die schraffierte Fläche in der Mitte in cm²? (π = 3)"),
        S(["Karenin alanı: {=2*r}² = {=4*r*r} cm².", "Dört çeyrek daire birlikte bir tam daire eder: π · {r}² = 3 · {=r*r} = {=3*r*r} cm².", "Taralı alan = {=4*r*r} − {=3*r*r} = {x} cm²."],
          ["Area of the square: {=2*r}² = {=4*r*r} cm².", "Four quarter circles make one full circle: π · {r}² = 3 · {=r*r} = {=3*r*r} cm².", "Shaded area = {=4*r*r} − {=3*r*r} = {x} cm²."],
          ["Fläche des Quadrats: {=2*r}² = {=4*r*r} cm².", "Vier Viertelkreise ergeben einen Vollkreis: π · {r}² = 3 · {=r*r} = {=3*r*r} cm².", "Schraffierte Fläche = {=4*r*r} − {=3*r*r} = {x} cm²."]), { unit: "cm²" }),
      K({ r: { values: [2, 4, 6, 8, 10, 12] }, A: "3 * r * r / 4", x: "r", d1: "2 * r", d2: "r / 2", d3: "r + 2", d4: "r * r / 4" }, [],
        T("Şekildeki O merkezli çeyrek dairenin alanı {A} cm²'dir. Çeyrek dairenin yarıçapı kaç cm'dir? (π = 3 alınız.)",
          "The quarter circle centred at O has area {A} cm². What is its radius in cm? (π = 3)",
          "Der Viertelkreis um O hat die Fläche {A} cm². Wie groß ist sein Radius in cm? (π = 3)"),
        S(["Çeyrek daire alanı: π · r² / 4 = 3r² / 4.", "3r² / 4 = {A} ⇒ r² = {=r*r}.", "r = {x} cm."],
          ["Quarter-circle area: π · r² / 4 = 3r² / 4.", "3r² / 4 = {A} ⇒ r² = {=r*r}.", "r = {x} cm."],
          ["Fläche des Viertelkreises: π · r² / 4 = 3r² / 4.", "3r² / 4 = {A} ⇒ r² = {=r*r}.", "r = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Koni ve su ----------
  add({
    id: "mat-12-koni-su", topic: "mat-kati", level: 2,
    ...K({ r: { min: 2, max: 6 }, h: { min: 3, max: 9 }, x: "r * r * h", d1: "3 * r * r * h", d2: "r * h", d3: "2 * r * r * h", d4: "r * h * h" }, [],
      T("Şekildeki dik koninin taban yarıçapı {r} cm, yüksekliği {h} cm'dir. Koninin hacmi kaç cm³'tür? (π = 3 alınız.)",
        "The right cone has base radius {r} cm and height {h} cm. What is its volume in cm³? (π = 3)",
        "Der gerade Kegel hat den Grundradius {r} cm und die Höhe {h} cm. Wie groß ist sein Volumen in cm³? (π = 3)"),
      S(["Koninin hacmi = (taban alanı · yükseklik) / 3.", "Taban alanı: π · {r}² = 3 · {=r*r} = {=3*r*r} cm².", "Hacim = {=3*r*r} · {h} / 3 = {x} cm³."],
        ["Cone volume = (base area · height) / 3.", "Base area: π · {r}² = 3 · {=r*r} = {=3*r*r} cm².", "Volume = {=3*r*r} · {h} / 3 = {x} cm³."],
        ["Kegelvolumen = (Grundfläche · Höhe) / 3.", "Grundfläche: π · {r}² = 3 · {=r*r} = {=3*r*r} cm².", "Volumen = {=3*r*r} · {h} / 3 = {x} cm³."]), { unit: "cm³" }),
    // Kurgular: hacim, koni bardakla silindir kabı doldurma, yarı yüksekliğe kadar dolu ters koni, ana doğrudan hacim, silindirden koni oyma
    scenarios: [
      {},
      K({ r: { min: 1, max: 3 }, k: { min: 3, max: 6 }, m: { min: 1, max: 2 }, t: { min: 1, max: 3 }, x: "3 * m * m * t", d1: "m * m * t", d2: "3 * m * t", d3: "2 * m * m * t", d4: "3 * m * m * t + 3" }, ["m * r <= 4", "t * k <= 12"],
        T("Şekildeki silindir biçimli kabın taban yarıçapı {=m*r} cm, yüksekliği {=t*k} cm'dir. Taban yarıçapı {r} cm, yüksekliği {k} cm olan koni biçimli bardakla bu boş kap su ile dolduruluyor. Kabın tamamen dolması için kaç bardak su gerekir?",
          "The cylindrical container has base radius {=m*r} cm and height {=t*k} cm. It is filled using a cone-shaped cup with base radius {r} cm and height {k} cm. How many cupfuls are needed to fill the empty container?",
          "Der zylinderförmige Behälter hat den Grundradius {=m*r} cm und die Höhe {=t*k} cm. Er wird mit einem kegelförmigen Becher (Grundradius {r} cm, Höhe {k} cm) gefüllt. Wie viele Becher braucht man für den leeren Behälter?"),
        S(["Kabın hacmi: π · {=m*r}² · {=t*k} = π · {=m*m*r*r*t*k} cm³.", "Bardağın hacmi: π · {r}² · {k} / 3 = π · {=r*r*k} / 3 cm³.", "Bardak sayısı = {=m*m*r*r*t*k} · 3 / {=r*r*k} = {x}."],
          ["Container: π · {=m*r}² · {=t*k} = π · {=m*m*r*r*t*k} cm³.", "Cup: π · {r}² · {k} / 3 = π · {=r*r*k} / 3 cm³.", "Number of cups = {=m*m*r*r*t*k} · 3 / {=r*r*k} = {x}."],
          ["Behälter: π · {=m*r}² · {=t*k} = π · {=m*m*r*r*t*k} cm³.", "Becher: π · {r}² · {k} / 3 = π · {=r*r*k} / 3 cm³.", "Anzahl der Becher = {=m*m*r*r*t*k} · 3 / {=r*r*k} = {x}."])),
      K({ j: { min: 1, max: 6 }, V: "48 * j", x: "6 * j", d1: "24 * j", d2: "12 * j", d3: "42 * j", d4: "8 * j" }, [],
        T("Şekildeki tepesi aşağıda duran koni biçimli kabın hacmi {V} cm³'tür. Kaba, yüksekliğinin yarısına kadar su konuyor. Kaptaki su kaç cm³'tür?",
          "The cone-shaped vessel standing on its tip has volume {V} cm³. Water is poured in up to half of its height. How many cm³ of water are in it?",
          "Das auf der Spitze stehende kegelförmige Gefäß hat das Volumen {V} cm³. Es wird bis zur halben Höhe mit Wasser gefüllt. Wie viele cm³ Wasser sind darin?"),
        S(["Suyun kapladığı bölge de bir konidir ve büyük koniye benzerdir; benzerlik oranı 1/2.", "Benzer cisimlerde hacimler oranı, uzunluklar oranının küpüdür: (1/2)³ = 1/8.", "Su = {V} / 8 = {x} cm³."],
          ["The water fills a smaller cone similar to the vessel with ratio 1/2.", "Volumes of similar solids scale with the cube of the ratio: (1/2)³ = 1/8.", "Water = {V} / 8 = {x} cm³."],
          ["Das Wasser bildet einen kleineren, ähnlichen Kegel mit dem Verhältnis 1/2.", "Volumina ähnlicher Körper verhalten sich wie die dritte Potenz: (1/2)³ = 1/8.", "Wasser = {V} / 8 = {x} cm³."]), { unit: "cm³" }),
      K({ i: { min: 1, max: 5 }, r: "pick(i, 3, 6, 5, 9, 8)", h: "pick(i, 4, 8, 12, 12, 6)", l: "pick(i, 5, 10, 13, 15, 10)", x: "r * r * h", d1: "r * r * l", d2: "3 * r * r * h", d3: "r * h * l", d4: "r * r * h / 2" }, [],
        T("Şekildeki dondurma külahı dik koni biçimindedir; ağzının yarıçapı {r} cm, yan kenarı (ana doğrusu) {l} cm'dir. Külahın hacmi kaç cm³'tür? (π = 3 alınız.)",
          "The ice-cream cone is a right cone; its opening has radius {r} cm and its slanted side (slant height) is {l} cm. What is its volume in cm³? (π = 3)",
          "Die Eistüte ist ein gerader Kegel; ihre Öffnung hat den Radius {r} cm, die schräge Seite (Mantellinie) ist {l} cm lang. Wie groß ist ihr Volumen in cm³? (π = 3)"),
        S(["Yükseklik, yarıçap ve ana doğru bir dik üçgen oluşturur: h² = {l}² − {r}² = {=h*h}, h = {h} cm.", "Taban alanı: 3 · {r}² = {=3*r*r} cm².", "Hacim = {=3*r*r} · {h} / 3 = {x} cm³."],
          ["Height, radius and slant height form a right triangle: h² = {l}² − {r}² = {=h*h}, h = {h} cm.", "Base area: 3 · {r}² = {=3*r*r} cm².", "Volume = {=3*r*r} · {h} / 3 = {x} cm³."],
          ["Höhe, Radius und Mantellinie bilden ein rechtwinkliges Dreieck: h² = {l}² − {r}² = {=h*h}, h = {h} cm.", "Grundfläche: 3 · {r}² = {=3*r*r} cm².", "Volumen = {=3*r*r} · {h} / 3 = {x} cm³."]), { unit: "cm³" }),
      K({ r: { min: 2, max: 6 }, h: { min: 3, max: 10 }, x: "2 * r * r * h", d1: "r * r * h", d2: "3 * r * r * h", d3: "4 * r * r * h", d4: "2 * r * h" }, [],
        T("Şekildeki taban yarıçapı {r} cm, yüksekliği {h} cm olan dolu silindirden, aynı taban ve aynı yükseklikte bir koni oyularak çıkarılıyor. Kalan cismin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "From a solid cylinder with base radius {r} cm and height {h} cm, a cone with the same base and height is carved out. What is the volume of what remains, in cm³? (π = 3)",
          "Aus einem vollen Zylinder (Grundradius {r} cm, Höhe {h} cm) wird ein Kegel mit gleicher Grundfläche und Höhe herausgeschnitten. Wie groß ist das Restvolumen in cm³? (π = 3)"),
        S(["Silindir: 3 · {r}² · {h} = {=3*r*r*h} cm³.", "Koni, silindirin üçte biridir: {=r*r*h} cm³.", "Kalan = {=3*r*r*h} − {=r*r*h} = {x} cm³."],
          ["Cylinder: 3 · {r}² · {h} = {=3*r*r*h} cm³.", "The cone is a third of it: {=r*r*h} cm³.", "Remaining = {=3*r*r*h} − {=r*r*h} = {x} cm³."],
          ["Zylinder: 3 · {r}² · {h} = {=3*r*r*h} cm³.", "Der Kegel ist ein Drittel davon: {=r*r*h} cm³.", "Rest = {=3*r*r*h} − {=r*r*h} = {x} cm³."]), { unit: "cm³" }),
    ],
  });

  // ---------- 3) Sıçrayan top ----------
  add({
    id: "mat-12-sicrayan-top", topic: "mat-diziler", level: 3,
    ...K({ i: { min: 1, max: 4 }, p: "pick(i, 1, 2, 3, 4)", q: "pick(i, 2, 3, 4, 5)", n: { min: 2, max: 3 }, j: { min: 1, max: 3 }, h: "j * pow(q, n)", x: "j * pow(p, n)", d1: "j * pow(p, n - 1) * q", d2: "h - x", d3: "x + p", d4: "2 * j * pow(p, n)" }, ["h <= 400"],
      T("Şekildeki top {h} m yükseklikten serbest bırakılıyor. Top yere her çarpışında, bir önceki yüksekliğin {p}/{q} katı kadar yükseliyor. Topun {n}. sıçrayışta çıkabildiği en büyük yükseklik kaç metredir?",
        "The ball is dropped from a height of {h} m. Each time it hits the ground it rises to {p}/{q} of its previous height. How high does it rise after the {n}th bounce, in metres?",
        "Der Ball wird aus {h} m Höhe fallen gelassen. Nach jedem Aufprall steigt er auf {p}/{q} der vorigen Höhe. Wie hoch steigt er nach dem {n}. Aufprall (in m)?"),
      S(["Yükseklikler oranı {p}/{q} olan bir geometrik dizi oluşturur: {h}, {h} · ({p}/{q}), ...", "{n}. sıçrayış: {h} · ({p}/{q})^{n}.", "= {x} m."],
        ["The heights form a geometric sequence with ratio {p}/{q}: {h}, {h} · ({p}/{q}), ...", "After bounce {n}: {h} · ({p}/{q})^{n}.", "= {x} m."],
        ["Die Höhen bilden eine geometrische Folge mit dem Faktor {p}/{q}: {h}, {h} · ({p}/{q}), ...", "Nach dem {n}. Aufprall: {h} · ({p}/{q})^{n}.", "= {x} m."]), { unit: "m" }),
    // Kurgular: n. sıçrayışın yüksekliği, durana kadar toplam yol, kaçıncı sıçrayışta bir değerin altına iner, 3. değişe kadarki yol, iki yükseklikten başlangıç yüksekliği
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, p: "pick(i, 1, 2, 3, 4)", q: "pick(i, 2, 3, 4, 5)", j: { min: 1, max: 4 }, h: "q * j", x: "j * q * (q + p)", d1: "j * q * q", d2: "2 * j * q * q", d3: "2 * j * q * p", d4: "j * (q + p)" }, [],
        T("Şekildeki top {h} m yükseklikten bırakılıyor ve yere her çarpışında bir önceki yüksekliğin {p}/{q} katı kadar yükseliyor. Top duruncaya kadar düşey doğrultuda toplam kaç metre yol alır?",
          "The ball is dropped from {h} m and each time it bounces it rises to {p}/{q} of its previous height. What total vertical distance does it travel until it stops, in metres?",
          "Der Ball wird aus {h} m fallen gelassen und steigt nach jedem Aufprall auf {p}/{q} der vorigen Höhe. Welche senkrechte Strecke legt er insgesamt zurück, bis er liegen bleibt (in m)?"),
        S(["İlk düşüş {h} m; sonra her sıçrayışta çıkıp aynı yüksekliği iner.", "Çıkışların toplamı sonsuz geometrik seridir: {h} · ({p}/{q}) / (1 − {p}/{q}) = {=j*q*p} m; inişler de bu kadar.", "Toplam = {h} + 2 · {=j*q*p} = {x} m."],
          ["First fall {h} m; after that it goes up and comes down the same height each time.", "The rises form an infinite geometric series: {h} · ({p}/{q}) / (1 − {p}/{q}) = {=j*q*p} m; the falls add the same.", "Total = {h} + 2 · {=j*q*p} = {x} m."],
          ["Erster Fall {h} m; danach steigt und fällt er jedes Mal dieselbe Höhe.", "Die Anstiege bilden eine unendliche geometrische Reihe: {h} · ({p}/{q}) / (1 − {p}/{q}) = {=j*q*p} m; die Fälle ebenso viel.", "Gesamt = {h} + 2 · {=j*q*p} = {x} m."]), { unit: "m" }),
      K({ m: { min: 3, max: 6 }, c: { min: 2, max: 5 }, h: "c * pow(2, m)", x: "m + 1", d1: "m", d2: "m + 2", d3: "2 * m", d4: "m - 1" }, [],
        T("Şekildeki top {h} m yükseklikten bırakılıyor; yere her çarpışında bir önceki yüksekliğin yarısı kadar yükseliyor. Topun sıçrayış yüksekliği ilk kez kaçıncı sıçrayışta {c} m'nin altına iner?",
          "The ball is dropped from {h} m and rises to half of its previous height after each bounce. After which bounce is its height below {c} m for the first time?",
          "Der Ball wird aus {h} m fallen gelassen und steigt nach jedem Aufprall auf die Hälfte der vorigen Höhe. Nach dem wievielten Aufprall liegt seine Höhe erstmals unter {c} m?"),
        S(["k. sıçrayışın yüksekliği: {h} / 2^k.", "{h} / 2^{m} = {c}; bu yükseklik {c} m'ye eşittir, altında değildir.", "Bir sonraki sıçrayışta {=c/2} m olur: cevap {x}. sıçrayış."],
          ["Height after bounce k: {h} / 2^k.", "{h} / 2^{m} = {c}; this equals {c} m and is not below it.", "The next bounce gives {=c/2} m: the answer is bounce {x}."],
          ["Höhe nach dem k. Aufprall: {h} / 2^k.", "{h} / 2^{m} = {c}; das ist gleich {c} m, nicht darunter.", "Der nächste Aufprall ergibt {=c/2} m: Antwort {x}."])),
      K({ i: { min: 1, max: 4 }, p: "pick(i, 1, 2, 3, 2)", q: "pick(i, 2, 3, 4, 5)", j: { min: 1, max: 3 }, h: "j * q * q", x: "j * (q * q + 2 * p * q + 2 * p * p)", d1: "j * (q * q + p * q + p * p)", d2: "j * (q * q + 2 * p * q)", d3: "3 * j * q * q", d4: "2 * j * (q * q + p * q + p * p)" }, [],
        T("Bir basketbol topu {h} m yükseklikten yere bırakılıyor. Top her sekişinde bir önceki yüksekliğin {p}/{q} katına çıkıyor. Bırakıldığı andan yere üçüncü kez çarptığı ana kadar top düşey doğrultuda kaç metre yol alır?",
          "A basketball is let go from {h} m above the floor. Each bounce brings it up to {p}/{q} of the previous height. How many metres does it travel vertically from release until it hits the floor for the third time?",
          "Ein Basketball wird aus {h} m Höhe losgelassen. Jeder Aufprall bringt ihn auf {p}/{q} der vorigen Höhe. Wie viele Meter legt er senkrecht vom Loslassen bis zum dritten Aufprall zurück?"),
        S(["1. değişe kadar: {h} m düşüş.", "Sonra iki sıçrayış: {=j*p*q} m çıkıp iner, {=j*p*p} m çıkıp iner: 2 · ({=j*p*q} + {=j*p*p}) = {=2*j*p*(q+p)} m.", "Toplam = {h} + {=2*j*p*(q+p)} = {x} m."],
          ["Up to the first touch: a {h} m fall.", "Then two bounces: up and down {=j*p*q} m, then up and down {=j*p*p} m: 2 · ({=j*p*q} + {=j*p*p}) = {=2*j*p*(q+p)} m.", "Total = {h} + {=2*j*p*(q+p)} = {x} m."],
          ["Bis zur ersten Berührung: {h} m Fall.", "Dann zwei Sprünge: {=j*p*q} m hinauf und hinab, dann {=j*p*p} m: 2 · ({=j*p*q} + {=j*p*p}) = {=2*j*p*(q+p)} m.", "Gesamt = {h} + {=2*j*p*(q+p)} = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 3 }, p: "pick(i, 1, 2, 1)", q: "pick(i, 2, 3, 3)", j: { min: 1, max: 3 }, y: "j * p * p * q * q", z: "j * pow(p, 4)", x: "j * pow(q, 4)", d1: "j * p * pow(q, 3)", d2: "2 * y", d3: "y + z", d4: "2 * j * pow(q, 4)" }, [],
        T("Şekildeki top bir yükseklikten bırakılıyor ve her sıçrayışta bir önceki yüksekliğin aynı oranda bir kısmı kadar yükseliyor. Top 2. sıçrayışta {y} m, 4. sıçrayışta {z} m yükseldiğine göre ilk bırakıldığı yükseklik kaç metredir?",
          "The ball is dropped and after each bounce it rises to the same fraction of its previous height. It reaches {y} m after the 2nd bounce and {z} m after the 4th. From what height was it dropped, in metres?",
          "Der Ball wird fallen gelassen und steigt nach jedem Aufprall auf denselben Bruchteil der vorigen Höhe. Nach dem 2. Aufprall erreicht er {y} m, nach dem 4. {z} m. Aus welcher Höhe wurde er fallen gelassen (in m)?"),
        S(["Oran r olsun: 4. yükseklik = 2. yükseklik · r², yani r² = {z} / {y} = {p}²/{q}², r = {p}/{q}.", "2. sıçrayış: h · r² = {y} ⇒ h = {y} · {q}² / {p}².", "h = {x} m."],
          ["Let the ratio be r: 4th height = 2nd height · r², so r² = {z} / {y} = {p}²/{q}², r = {p}/{q}.", "After bounce 2: h · r² = {y} ⇒ h = {y} · {q}² / {p}².", "h = {x} m."],
          ["Sei r der Faktor: 4. Höhe = 2. Höhe · r², also r² = {z} / {y} = {p}²/{q}², r = {p}/{q}.", "Nach dem 2. Aufprall: h · r² = {y} ⇒ h = {y} · {q}² / {p}².", "h = {x} m."]), { unit: "m" }),
    ],
  });
})();
