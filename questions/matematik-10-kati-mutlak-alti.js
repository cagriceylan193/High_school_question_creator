// MATEMATİK · 10. sınıf: katı cisim ve mutlak değer (kolay/zor) kalıpları (#306).
// Her kalıpta 5 kurgu ve ayrı şekil. Metinler bu proje için özgündür; tools/solvers-matematik-10-kati-mutlak-alti.js dilimleme, tarama ve saymayla doğrular.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`, cls || "ln");
  const yarim = (f, cx, cy, rx, ry, on) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 0 ${on ? 0 : 1} ${cx + rx},${cy}`, on ? "ln" : "dash");
  const ekle = (id, level, topic, AL) => QB.add({ subject: "matematik", grade: 10, id, topic, level, ...AL[0], scenarios: [{}, ...AL.slice(1)] });
  // koordinat düzlemi (iki eksende aynı birim), birim kareli
  const kafes = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const u = Math.min((o.w || 264) / (xmax - xmin), (o.h || 180) / (ymax - ymin)), top = o.top || 20;
    const ox = 160 - ((xmin + xmax) / 2) * u, oy = top + ymax * u;
    const X = (x) => ox + x * u, Y = (y) => oy - y * u;
    if (u >= 7) {
      for (let i = xmin; i <= xmax; i++) s.add(f.line(X(i), Y(ymin), X(i), Y(ymax), "grid"));
      for (let j = ymin; j <= ymax; j++) s.add(f.line(X(xmin), Y(j), X(xmax), Y(j), "grid"));
    }
    s.add(f.arrow(X(xmin) - 4, Y(0), X(xmax) + 12, Y(0), "thin"), f.text(X(xmax) + 16, Y(0) - 10, "x", { size: 11 }), f.arrow(X(0), Y(ymin) + 4, X(0), Y(ymax) - 10, "thin"), f.text(X(0) + 9, Y(ymax) - 9, "y", { size: 11, a: "start", halo: true }));
    return { X, Y, u, alt: Y(ymin) };
  };
  const dogru = (f, s, y, x0, x1) => s.add(f.arrow(x0, y, x1, y, "ln"));
  const tik = (f, s, x, y) => s.add(f.line(x, y - 5, x, y + 5, "ln"));

  // ---------- 1) Katı cisim: benzerlik, dönel cisim, su seviyesi, yüzeyde en kısa yol ----------
  const KZ = [
    // --- kesik kare piramit ---
    K({ b: { min: 2, max: 8 }, k: { values: [2, 3] }, t: { min: 2, max: 6 }, a: "b * k", h: "3 * t", x: "t * (a * a + a * b + b * b)", d1: "a * a * (h * k / (k - 1)) / 3", d2: "h * (a * a + b * b) / 2", d3: "t * (a * a + b * b)", d4: "a * a * h" }, ["(a * a * h * k) % (3 * (k - 1)) == 0", "(h * (a * a + b * b)) % 2 == 0"],
      T("Kare tabanlı bir piramit, tabanına paralel bir düzlemle kesilerek beton bir kaide elde ediliyor (şekil). Kaidenin alt tabanının bir ayrıtı {a} dm, üst tabanının bir ayrıtı {b} dm ve yüksekliği {h} dm'dir. Kaidenin hacmi kaç dm³'tür?",
        "A concrete pedestal is made by cutting a square pyramid with a plane parallel to its base (figure). The lower base has edge {a} dm, the upper base has edge {b} dm and the height is {h} dm. What is the volume of the pedestal in dm³?",
        "Ein Betonsockel entsteht, indem eine quadratische Pyramide parallel zur Grundfläche abgeschnitten wird (Abbildung). Die untere Kante ist {a} dm, die obere {b} dm, die Höhe {h} dm. Wie groß ist das Volumen des Sockels in dm³?"),
      L3(["Benzerlikten tüm piramidin yüksekliği H ve kesilen küçük piramidin yüksekliği H − {h} için (H − {h}) / H = {b}/{a} olur: H = {=h*k/(k-1)} dm.", "Büyük piramit: {a}² · {=h*k/(k-1)} / 3 = {=a*a*h*k/(3*(k-1))} dm³; küçük piramit: {b}² · {=h/(k-1)} / 3 = {=b*b*h/(3*(k-1))} dm³.", "Kaide: {=a*a*h*k/(3*(k-1))} − {=b*b*h/(3*(k-1))} = {x} dm³."],
        ["By similarity, with full height H, (H − {h}) / H = {b}/{a}, so H = {=h*k/(k-1)} dm.", "Large pyramid: {a}² · {=h*k/(k-1)} / 3 = {=a*a*h*k/(3*(k-1))} dm³; small one: {b}² · {=h/(k-1)} / 3 = {=b*b*h/(3*(k-1))} dm³.", "Pedestal: {=a*a*h*k/(3*(k-1))} − {=b*b*h/(3*(k-1))} = {x} dm³."],
        ["Ähnlichkeit: mit Gesamthöhe H gilt (H − {h}) / H = {b}/{a}, also H = {=h*k/(k-1)} dm.", "Große Pyramide: {a}² · {=h*k/(k-1)} / 3 = {=a*a*h*k/(3*(k-1))} dm³; kleine: {b}² · {=h/(k-1)} / 3 = {=b*b*h/(3*(k-1))} dm³.", "Sockel: {=a*a*h*k/(3*(k-1))} − {=b*b*h/(3*(k-1))} = {x} dm³."]),
      { unit: "dm³", figure: (v, f) => {
        const s = f.svg(320, 190), m = Math.min(128 / v.a, 100 / v.h), A = v.a * m, B = v.b * m, H = v.h * m, cx = 140, yb = 158, dx = 0.42, dy = -0.22;
        const P = [cx - A / 2 - A * dx / 2, yb], Q = [P[0] + A, yb], R = [Q[0] + A * dx, yb + A * dy], S = [P[0] + A * dx, yb + A * dy];
        const mx = (P[0] + Q[0] + R[0] + S[0]) / 4, my = yb + A * dy / 2;
        const U = (p) => [mx + (p[0] - mx) * (B / A), my - H + (p[1] - my) * (B / A)];
        const P2 = U(P), Q2 = U(Q), R2 = U(R), S2 = U(S);
        s.add(f.poly([P, Q, Q2, P2], "liq"), f.polyline([P, Q, R], "ln"), f.polyline([P2, Q2, R2, S2, P2], "ln"), f.line(P[0], P[1], P2[0], P2[1], "ln"), f.line(Q[0], Q[1], Q2[0], Q2[1], "ln"), f.line(R[0], R[1], R2[0], R2[1], "ln"), f.polyline([P, S, R], "dash"), f.line(S[0], S[1], S2[0], S2[1], "dash"));
        s.add(f.line(mx, my, mx, my - H, "dash"), et(f, mx + 6, my - H / 2, v.h + " dm", { a: "start" }), et(f, (P[0] + Q[0]) / 2, yb + 15, v.a + " dm"), et(f, (P2[0] + Q2[0]) / 2, Math.min(S2[1], R2[1]) - 9, v.b + " dm"));
        return s;
      } }),
    // --- dönel cisim: eksenden uzakta dikdörtgen ---
    K({ d: { min: 2, max: 8 }, w: { min: 2, max: 8 }, h: { min: 3, max: 12 }, x: "3 * h * ((d + w) * (d + w) - d * d)", d1: "3 * h * w * w", d2: "3 * h * (d + w) * (d + w)", d3: "3 * h * ((d + w) * (d + w) + d * d)", d4: "h * ((d + w) * (d + w) - d * d)" }, [],
      T("Kenarları {w} cm ve {h} cm olan bir dikdörtgen, {h} cm'lik kenarına paralel ve ona {d} cm uzaktaki bir doğru etrafında bir tam tur döndürülüyor (şekil). Oluşan cismin hacmi kaç cm³'tür? (π = 3 alınız.)",
        "A rectangle with sides {w} cm and {h} cm is turned one full turn about a line parallel to its {h} cm side and {d} cm away from it (figure). What is the volume of the resulting solid in cm³? (Take π = 3.)",
        "Ein Rechteck mit den Seiten {w} cm und {h} cm wird einmal vollständig um eine Gerade gedreht, die parallel zur Seite der Länge {h} cm liegt und {d} cm von ihr entfernt ist (Abbildung). Wie groß ist das Volumen des Körpers in cm³? (π = 3)"),
      L3(["Cisim bir halka silindirdir: dış yarıçap {d} + {w} = {=d+w} cm, iç yarıçap {d} cm.", "Hacim 3 · {h} · ({=d+w}² − {d}²) = 3 · {h} · {=(d+w)*(d+w)-d*d} = {x} cm³."],
        ["The solid is a hollow cylinder: outer radius {d} + {w} = {=d+w} cm, inner radius {d} cm.", "Volume 3 · {h} · ({=d+w}² − {d}²) = 3 · {h} · {=(d+w)*(d+w)-d*d} = {x} cm³."],
        ["Es entsteht ein Hohlzylinder: Außenradius {d} + {w} = {=d+w} cm, Innenradius {d} cm.", "Volumen 3 · {h} · ({=d+w}² − {d}²) = 3 · {h} · {=(d+w)*(d+w)-d*d} = {x} cm³."]),
      { unit: "cm³", figure: (v, f) => {
        const s = f.svg(320, 210), m = Math.min(200 / (v.d + v.w), 120 / v.h), D = v.d * m, W = v.w * m, H = v.h * m, ax = 40, y0 = 40;
        s.add(f.line(ax, y0 - 20, ax, y0 + H + 40, "dash"), f.rect(ax + D, y0, W, H, "liq"), f.rect(ax + D, y0, W, H, "ln"));
        s.add(f.dimH(ax, ax + D, y0 + H + 18, v.d + " cm", true), f.dimH(ax + D, ax + D + W, y0 - 10, v.w + " cm"), et(f, ax + D + W + 8, y0 + H / 2, v.h + " cm", { a: "start" }));
        s.add(f.path(`M${ax - 16},${y0 - 14} Q${ax},${y0 - 2} ${ax + 16},${y0 - 14}`, "thin"), f.arrow(ax + 13, y0 - 11.5, ax + 18, y0 - 17, "thin"));
        return s;
      } }),
    // --- su seviyesi: tamamen batan koniler ---
    K({ m: { values: [2, 3] }, r: { min: 1, max: 4 }, H: { min: 3, max: 12 }, n: { min: 2, max: 18 }, h0: { min: 6, max: 20 }, R: "m * r", t: "n * H / (3 * m * m)", x: "h0 + t", d1: "h0 + 3 * t", d2: "h0 + m * t", d3: "t", d4: "h0 + H" }, ["(n * H) % (3 * m * m) == 0", "h0 >= H + 2", "t >= 1", "t <= 12"],
      T("Taban yarıçapı {R} cm olan dik silindir biçimli bir kapta {h0} cm yüksekliğinde su vardır (şekil). Kaba, taban yarıçapı {r} cm, yüksekliği {H} cm olan birbirine eş {n} dik koni biçimli metal ağırlık bırakılıyor; hepsi tamamen suya batıyor ve su taşmıyor. Suyun yüksekliği kaç cm olur?",
        "A right cylindrical container with base radius {R} cm holds water {h0} cm deep (figure). {n} identical metal right cones with base radius {r} cm and height {H} cm are dropped in; all are fully submerged and no water overflows. How deep is the water then, in cm?",
        "Ein zylindrisches Gefäß mit dem Radius {R} cm ist {h0} cm hoch mit Wasser gefüllt (Abbildung). {n} gleiche Metallkegel mit Radius {r} cm und Höhe {H} cm werden hineingelegt; alle sind ganz unter Wasser, nichts läuft über. Wie hoch steht das Wasser dann (cm)?"),
      L3(["Konilerin toplam hacmi {n} · π · {r}² · {H} / 3 olur.", "Su yükselmesi bu hacmin taban alanına bölümüdür: ({n} · {r}² · {H} / 3) / {R}² = {t} cm.", "Yeni yükseklik {h0} + {t} = {x} cm."],
        ["The cones have total volume {n} · π · {r}² · {H} / 3.", "The rise is this volume divided by the base area: ({n} · {r}² · {H} / 3) / {R}² = {t} cm.", "New depth {h0} + {t} = {x} cm."],
        ["Die Kegel haben das Gesamtvolumen {n} · π · {r}² · {H} / 3.", "Anstieg = Volumen / Grundfläche: ({n} · {r}² · {H} / 3) / {R}² = {t} cm.", "Neue Höhe {h0} + {t} = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 196), m = Math.min(90 / v.R, 120 / (v.h0 + 4)), R = v.R * m, hw = v.h0 * m, cx = 110, yb = 164, top = yb - hw - 26, ry = R * 0.24;
        s.add(f.rect(cx - R, yb - hw, 2 * R, hw, "liq"), elips(f, cx, yb - hw, R, ry, "thin"), elips(f, cx, top, R, ry), f.line(cx - R, top, cx - R, yb, "ln"), f.line(cx + R, top, cx + R, yb, "ln"), yarim(f, cx, yb, R, ry, true), yarim(f, cx, yb, R, ry, false));
        s.add(f.dimV(cx - R - 12, yb - hw, yb, v.h0 + " cm", true), f.line(cx, yb, cx + R, yb, "dash"), et(f, cx + R / 2, yb - 9, v.R + " cm"));
        const k = Math.min(30 / v.r, 62 / v.H), r = v.r * k, H = v.H * k, x2 = 250, y2 = 132;
        s.add(f.line(x2 - r, y2, x2, y2 - H, "ln"), f.line(x2 + r, y2, x2, y2 - H, "ln"), yarim(f, x2, y2, r, r * 0.3, true), yarim(f, x2, y2, r, r * 0.3, false), f.line(x2, y2, x2, y2 - H, "dash"), f.line(x2, y2, x2 + r, y2, "dash"));
        s.add(et(f, x2, y2 - H - 12, v.n + L(f, " adet", " pieces", " Stück")), et(f, x2 + r / 2 + 2, y2 + 18, v.r + " cm"), et(f, x2 + r + 8, y2 - H / 2, v.H + " cm", { a: "start" }));
        return s;
      } }),
    // --- koni yüzeyinde en kısa yol ---
    K({ i: { min: 1, max: 8 }, l: "pick(i, 8, 12, 12, 24, 24, 20, 24, 40)", p: "pick(i, 6, 5, 9, 10, 18, 15, 7, 9)", r: "l / 2", x: "sqrt(l * l + p * p)", d1: "l + p", d2: "3 * r + l - p", d3: "3 * r", d4: "2 * l - p" }, [],
      T("Taban yarıçapı {r} cm, ana doğrusu {l} cm olan bir dik koni veriliyor (şekil). A noktası taban çemberi üzerindedir; B noktası ise A'nın tam karşısındaki ana doğru üzerinde, tepeden {p} cm uzaktadır. Bir karınca yalnız koninin yanal yüzeyinde yürüyerek A'dan B'ye gidecektir. En kısa yol kaç cm'dir?",
        "A right cone has base radius {r} cm and slant height {l} cm (figure). Point A lies on the base circle; point B lies on the generator directly opposite A, {p} cm from the apex. An ant walks from A to B on the lateral surface only. How long is the shortest path, in cm?",
        "Ein gerader Kegel hat den Radius {r} cm und die Mantellinie {l} cm (Abbildung). A liegt auf dem Grundkreis; B liegt auf der A genau gegenüberliegenden Mantellinie, {p} cm von der Spitze entfernt. Eine Ameise läuft nur auf der Mantelfläche von A nach B. Wie lang ist der kürzeste Weg (cm)?"),
      L3(["Yanal yüzey açılınca yarıçapı {l} cm, merkez açısı 360° · {r}/{l} = 180° olan yarım daire elde edilir.", "Karşıdaki ana doğru, açınımda A'nın ana doğrusuyla 90° açı yapar; A ile B bir dik üçgenin köşeleridir.", "|AB| = √({l}² + {p}²) = {x} cm."],
        ["Unrolling the surface gives a sector of radius {l} cm with central angle 360° · {r}/{l} = 180°.", "The opposite generator makes 90° with the generator of A in the net, so A and B are corners of a right triangle.", "|AB| = √({l}² + {p}²) = {x} cm."],
        ["Der abgewickelte Mantel ist ein Kreissektor mit Radius {l} cm und Winkel 360° · {r}/{l} = 180°.", "Die gegenüberliegende Mantellinie bildet im Netz 90° mit der von A; A und B liegen in einem rechtwinkligen Dreieck.", "|AB| = √({l}² + {p}²) = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 214), m = 150 / v.l, r = v.r * m, h = v.l * m * Math.sqrt(3) / 2, cx = 160, yb = 166, T0 = [cx, yb - h], ry = r * 0.28;
        const B = [cx + (r * v.p) / v.l, yb - h + (h * v.p) / v.l];
        s.add(f.line(cx - r, yb, T0[0], T0[1], "ln"), f.line(cx + r, yb, T0[0], T0[1], "ln"), yarim(f, cx, yb, r, ry, true), yarim(f, cx, yb, r, ry, false));
        nokta(f, s, [cx - r, yb]); nokta(f, s, B); nokta(f, s, T0);
        s.add(et(f, cx - r - 10, yb, "A"), et(f, B[0] + 11, B[1] + 2, "B"), et(f, cx - r / 2 - 8, yb - h / 2, v.l + " cm", { a: "end" }), et(f, (T0[0] + B[0]) / 2 + 10, (T0[1] + B[1]) / 2 - 4, v.p + " cm", { a: "start" }));
        s.add(f.line(cx, yb, cx + r, yb, "dash"), et(f, cx + r / 2, yb + ry + 12, v.r + " cm"));
        return s;
      } }),
    // --- koni kapta su: benzerlik oranı küp ---
    K({ j: { min: 1, max: 6 }, t: { min: 2, max: 9 }, p: "pick(j, 1, 2, 1, 3, 2, 3)", q: "pick(j, 2, 3, 3, 4, 5, 5)", V: "p * p * p * t", x: "(q * q * q - p * p * p) * t", d1: "q * q * q * t", d2: "p * p * t * (q - p)", d3: "p * t * (q * q - p * p)", d4: "(q * q * q + p * p * p) * t" }, [],
      T("Tepesi aşağıda olan dik koni biçimli bir kapta {V} cm³ su vardır ve suyun yüksekliği kabın yüksekliğinin {p}/{q} katıdır (şekil). Kabı ağzına kadar doldurmak için kaç cm³ su daha eklenmelidir?",
        "A right conical container stands with its apex at the bottom. It holds {V} cm³ of water, and the water height is {p}/{q} of the height of the container (figure). How many cm³ of water must be added to fill it to the brim?",
        "Ein gerades kegelförmiges Gefäß steht mit der Spitze unten. Es enthält {V} cm³ Wasser, die Wasserhöhe ist {p}/{q} der Gefäßhöhe (Abbildung). Wie viel cm³ Wasser müssen noch zugefüllt werden, bis es voll ist?"),
      L3(["Su, kaba benzer bir koni oluşturur; benzerlik oranı {p}/{q}, hacim oranı {=p*p*p}/{=q*q*q} olur.", "Kabın tamamı {V} · {=q*q*q} / {=p*p*p} = {=q*q*q*t} cm³ alır.", "Eklenecek su {=q*q*q*t} − {V} = {x} cm³."],
        ["The water forms a cone similar to the container: ratio {p}/{q}, volume ratio {=p*p*p}/{=q*q*q}.", "The whole container holds {V} · {=q*q*q} / {=p*p*p} = {=q*q*q*t} cm³.", "Water to add: {=q*q*q*t} − {V} = {x} cm³."],
        ["Das Wasser bildet einen ähnlichen Kegel: Verhältnis {p}/{q}, Volumenverhältnis {=p*p*p}/{=q*q*q}.", "Das ganze Gefäß fasst {V} · {=q*q*q} / {=p*p*p} = {=q*q*q*t} cm³.", "Noch nötig: {=q*q*q*t} − {V} = {x} cm³."]),
      { unit: "cm³", figure: (v, f) => {
        const s = f.svg(320, 196), H = 138, R = 70, cx = 150, yt = 36, ya = yt + H, k = v.p / v.q, ry = R * 0.2;
        const yw = ya - H * k;
        s.add(f.poly([[cx - R * k, yw], [cx + R * k, yw], [cx, ya]], "liq"), elips(f, cx, yw, R * k, ry * k, "thin"), elips(f, cx, yt, R, ry), f.line(cx - R, yt, cx, ya, "ln"), f.line(cx + R, yt, cx, ya, "ln"));
        s.add(f.dimV(cx + R + 16, yt, ya, "h"), f.dimV(cx - R - 14, yw, ya, (v.p === 1 ? "" : v.p) + "h/" + v.q, true), et(f, cx + R * k + 4, ya - 12, L(f, "su: ", "water: ", "Wasser: ") + v.V + " cm³", { a: "start" }));
        return s;
      } }),
  ];
  ekle("mat-10-kati-zor-alti", 3, "mat-kati", KZ);

  // ---------- 2) Mutlak değer: doğrudan ----------
  const MK = [
    // --- basit denklem: köklerin çarpımı ---
    K({ a: { min: 3, max: 15 }, b: { min: 1, max: 12 }, x: "a * a - b * b", d1: "a * a + b * b", d2: "2 * a", d3: "a * b", d4: "a * a" }, ["a > b + 1"],
      T("Sayı doğrusunda, |x − {a}| = {b} denklemini sağlayan iki nokta, {a} noktasına {b} birim uzaktadır (şekil). Bu denklemin köklerinin çarpımı kaçtır?",
        "On the number line, the two points satisfying |x − {a}| = {b} are {b} units from the point {a} (figure). What is the product of the roots?",
        "Auf der Zahlengeraden haben die beiden Lösungen von |x − {a}| = {b} den Abstand {b} zum Punkt {a} (Abbildung). Wie groß ist das Produkt der Lösungen?"),
      L3(["Kökler {a} + {b} = {=a+b} ve {a} − {b} = {=a-b} olur.", "Çarpım {=a+b} · {=a-b} = {x}."], ["The roots are {a} + {b} = {=a+b} and {a} − {b} = {=a-b}.", "Product {=a+b} · {=a-b} = {x}."], ["Die Lösungen sind {a} + {b} = {=a+b} und {a} − {b} = {=a-b}.", "Produkt {=a+b} · {=a-b} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 100), X1 = 70, C = 160, X2 = 250;
        dogru(f, s, 60, 20, 300); [X1, C, X2].forEach((x) => tik(f, s, x, 60)); nokta(f, s, [X1, 60]); nokta(f, s, [X2, 60]);
        s.add(et(f, C, 77, String(v.a)), et(f, X1, 77, "x₁"), et(f, X2, 77, "x₂"), f.dimH(X1, C, 36, String(v.b)), f.dimH(C, X2, 36, String(v.b)));
        return s;
      } }),
    // --- tablo okuma: tolerans ---
    (() => {
      const P = [[0, 2, -3, 5, -1, 1], [-4, 1, 2, -2, 0, 6], [3, -5, 1, 0, 4, -1], [2, 2, -6, 1, -3, 0], [5, -2, -1, 3, -4, 6], [1, -1, 4, -2, 0, -5], [6, 3, -3, 2, -2, 5]];
      const T0 = [2, 2, 3, 2, 3, 2, 3];
      const say = (p, t) => p.filter((e) => Math.abs(e) <= t).length;
      const list = [];
      P.forEach((p, i) => { const t = T0[i], x = say(p, t), strict = p.filter((e) => Math.abs(e) < t).length, ust = p.filter((e) => e >= 0 && e <= t).length, alt = p.filter((e) => e <= 0 && e >= -t).length;
        const c = [6 - x, strict, ust, alt, x + 1, x - 1, 6];
        const d = []; for (const u of c) if (u > 0 && u !== x && !d.includes(u)) d.push(u);
        list.push({ e: p, t, x, d: d.slice(0, 4) }); });
      const sec = (fn) => `pick(i, ${list.map(fn).join(", ")})`;
      const vars = { i: { min: 1, max: list.length }, m: { min: 40, max: 75, step: 5 }, t: sec((r) => r.t), x: sec((r) => r.x), d1: sec((r) => r.d[0]), d2: sec((r) => r.d[1]), d3: sec((r) => r.d[2]), d4: sec((r) => r.d[3]) };
      for (let k = 0; k < 6; k++) vars["u" + (k + 1)] = "m + " + sec((r) => r.e[k]);
      return K(vars, [],
        T("Bir fabrikada üretilen vidaların boyu milimetre cinsinden ölçülüyor; boyu x mm olan vida |x − {m}| ≤ {t} koşulunu sağlıyorsa kabul ediliyor. Tabloda altı vidanın boyu verilmiştir. Bu vidalardan kaç tanesi kabul edilir?",
          "A factory measures screw lengths in millimetres; a screw of length x mm is accepted if |x − {m}| ≤ {t}. The table lists the lengths of six screws. How many of them are accepted?",
          "In einer Fabrik werden Schraubenlängen in mm gemessen; eine Schraube der Länge x mm wird angenommen, wenn |x − {m}| ≤ {t} gilt. Die Tabelle zeigt sechs Schrauben. Wie viele werden angenommen?"),
        L3(["|x − {m}| ≤ {t} koşulu {=m-t} ≤ x ≤ {=m+t} demektir.", "Tabloda bu aralıkta (sınırlar dâhil) kalan vida sayısı {x} olur."],
          ["|x − {m}| ≤ {t} means {=m-t} ≤ x ≤ {=m+t}.", "{x} screws in the table lie in this interval (ends included)."],
          ["|x − {m}| ≤ {t} heißt {=m-t} ≤ x ≤ {=m+t}.", "{x} Schrauben der Tabelle liegen in diesem Intervall (Grenzen eingeschlossen)."]),
        { figure: (v, f) => {
          const s = f.svg(320, 110);
          s.add(f.table(20, 30, [70, 35, 35, 35, 35, 35, 35], 26, [[L(f, "Vida", "Screw", "Nr."), "1", "2", "3", "4", "5", "6"], [L(f, "Boy (mm)", "mm", "mm"), v.u1, v.u2, v.u3, v.u4, v.u5, v.u6].map(String)]));
          return s;
        } });
    })(),
    // --- sayı doğrusundaki aralıktan eşitsizlik ---
    K({ m: { min: 3, max: 9 }, r: { min: 2, max: 8 }, Lo: "m - r", Hi: "m + r", x: "m * r", d1: "2 * r * m", d2: "Lo * r", d3: "m + r", d4: "Hi * r" }, ["m > r"],
      T("Şekildeki sayı doğrusunda, uçları dâhil taranan aralık |x − m| ≤ r eşitsizliğinin çözüm kümesidir (r pozitiftir). m · r çarpımı kaçtır?",
        "The shaded interval on the number line, ends included, is the solution set of |x − m| ≤ r (with r positive). What is m · r?",
        "Das markierte Intervall auf der Zahlengeraden (Enden eingeschlossen) ist die Lösungsmenge von |x − m| ≤ r (r positiv). Wie groß ist m · r?"),
      L3(["Merkez uçların orta noktasıdır: m = ({Lo} + {Hi}) / 2 = {m}.", "Yarıçap r = ({Hi} − {Lo}) / 2 = {r}; m · r = {x}."], ["The centre is the midpoint: m = ({Lo} + {Hi}) / 2 = {m}.", "r = ({Hi} − {Lo}) / 2 = {r}; m · r = {x}."], ["Die Mitte ist m = ({Lo} + {Hi}) / 2 = {m}.", "r = ({Hi} − {Lo}) / 2 = {r}; m · r = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 90);
        dogru(f, s, 46, 20, 302); s.add(f.line(80, 46, 240, 46, "plot"), f.line(80, 40, 240, 40, "thin"));
        nokta(f, s, [80, 46]); nokta(f, s, [240, 46]);
        s.add(et(f, 80, 66, eksi(v.Lo)), et(f, 240, 66, eksi(v.Hi)), et(f, 160, 26, L(f, "çözüm kümesi", "solution set", "Lösungsmenge")));
        return s;
      } }),
    // --- grafik eşleştirme ---
    (() => {
      const G = K({ a: { min: 2, max: 4 }, b: { min: 1, max: 3 }, pos: { min: 1, max: 5 }, x: "pos", d1: "pos % 5 + 1", d2: "(pos + 1) % 5 + 1", d3: "(pos + 2) % 5 + 1", d4: "(pos + 3) % 5 + 1" }, [],
        T("Aşağıdaki beş grafikten biri y = |x − {a}| − {b} fonksiyonuna aittir (şekil, her küçük kare 1 birimdir). Bu grafik kaç numaralıdır?",
          "One of the five graphs below is the graph of y = |x − {a}| − {b} (figure; each small square is 1 unit). What is its number?",
          "Einer der fünf Graphen unten gehört zu y = |x − {a}| − {b} (Abbildung; ein Kästchen ist 1 Einheit). Welche Nummer hat er?"),
        L3(["y = |x − {a}| − {b} grafiğinin tepe noktası ({a}, −{b}) olur ve kolları yukarı bakar.", "Bu özellikteki grafik {x} numaralıdır."],
          ["The vertex of y = |x − {a}| − {b} is ({a}, −{b}) and the arms point upwards.", "Graph number {x} has these properties."],
          ["Der Scheitel von y = |x − {a}| − {b} liegt bei ({a}, −{b}), die Äste zeigen nach oben.", "Graph Nummer {x} hat diese Eigenschaften."]),
        { figure: (v, f) => {
          const s = f.svg(320, 232);
          const tur = [[v.a, -v.b, 1], [-v.a, -v.b, 1], [v.a, v.b, 1], [-v.a, v.b, 1], [v.a, -v.b, -1]];
          const u = 7.2, yer = [[56, 60], [160, 60], [264, 60], [108, 174], [212, 174]];
          yer.forEach(([cx, cy], n) => {
            const idx = (n - (v.pos - 1) + 5) % 5, [h, k, yon] = tur[idx];
            for (let i = -6; i <= 6; i++) s.add(f.line(cx + i * u, cy - 6 * u, cx + i * u, cy + 6 * u, "grid"), f.line(cx - 6 * u, cy + i * u, cx + 6 * u, cy + i * u, "grid"));
            s.add(f.line(cx - 6 * u, cy, cx + 6 * u, cy, "thin"), f.line(cx, cy - 6 * u, cx, cy + 6 * u, "thin"));
            const F = (x) => yon * Math.abs(x - h) + k;
            const uc = (d) => { let x = h; while (Math.abs(x + d) <= 6 && Math.abs(F(x + d)) <= 6) x += d; return x; };
            s.add(f.polyline([uc(-1), h, uc(1)].map((x) => [cx + x * u, cy - F(x) * u]), "plot"));
            s.add(et(f, cx, cy - 6 * u - 9, String(n + 1)));
          });
          return s;
        } });
      return G;
    })(),
    // --- iki sayıya eşit uzaklık ---
    K({ a: { min: 1, max: 9 }, x: { min: 2, max: 12 }, b: "2 * x + a", d1: "(a + b) / 2", d2: "b - a", d3: "b + a", d4: "b" }, [],
      T("Sayı doğrusunda −{a} ve {b} noktalarına eşit uzaklıkta olan bir x sayısı aranıyor (şekil): |x + {a}| = |x − {b}|. Bu x sayısı kaçtır?",
        "A number x on the number line is equally far from −{a} and {b} (figure): |x + {a}| = |x − {b}|. What is x?",
        "Gesucht ist eine Zahl x auf der Zahlengeraden mit gleichem Abstand zu −{a} und {b} (Abbildung): |x + {a}| = |x − {b}|. Wie groß ist x?"),
      L3(["x, −{a} ile {b} noktalarının tam ortasındadır.", "x = (−{a} + {b}) / 2 = {x}."], ["x lies exactly halfway between −{a} and {b}.", "x = (−{a} + {b}) / 2 = {x}."], ["x liegt genau in der Mitte zwischen −{a} und {b}.", "x = (−{a} + {b}) / 2 = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 90), lo = -v.a - 3, hi = v.b + 3, X = (x) => 24 + ((x - lo) / (hi - lo)) * 272;
        dogru(f, s, 50, 14, 306); [-v.a, 0, v.b].forEach((x) => tik(f, s, X(x), 50)); nokta(f, s, [X(-v.a), 50]); nokta(f, s, [X(v.b), 50]);
        s.add(et(f, X(-v.a), 70, "−" + v.a), et(f, X(v.b), 70, String(v.b)), et(f, X(0), 30, "0"), et(f, X(-v.a), 28, "A"), et(f, X(v.b), 28, "B"));
        return s;
      } }),
  ];
  ekle("mat-10-mutlak-kolay-alti", 1, "mat-mutlak", MK);

  // ---------- 3) Mutlak değer: iki adım ---------- 
  const MZ = [
    // --- y = |x + a| − |x − b|: tek kök veren k ---
    K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, x: "2 * (a + b) - 1", d1: "2 * (a + b) + 1", d2: "a + b - 1", d3: "2 * (a + b)", d4: "a + b + 1" }, ["a != b"],
      T("f(x) = |x + {a}| − |x − {b}| fonksiyonunun grafiği şekilde verilmiştir. f(x) = k denkleminin tam bir tane gerçek kökü olmasını sağlayan kaç farklı tam sayı k vardır?",
        "The figure shows the graph of f(x) = |x + {a}| − |x − {b}|. For how many integers k does f(x) = k have exactly one real root?",
        "Die Abbildung zeigt den Graphen von f(x) = |x + {a}| − |x − {b}|. Für wie viele ganze Zahlen k hat f(x) = k genau eine reelle Lösung?"),
      L3(["x ≤ −{a} için f(x) = −{=a+b}, x ≥ {b} için f(x) = {=a+b}; arada f(x) sürekli artar.", "Tek kök için k, −{=a+b} ile {=a+b} arasında kalmalıdır (uçlar sonsuz kök verir).", "Bu aralıkta {x} tam sayı vardır."],
        ["f(x) = −{=a+b} for x ≤ −{a}, f(x) = {=a+b} for x ≥ {b}; in between f increases.", "Exactly one root needs −{=a+b} < k < {=a+b} (the ends give infinitely many roots).", "There are {x} integers in this interval."],
        ["f(x) = −{=a+b} für x ≤ −{a}, f(x) = {=a+b} für x ≥ {b}; dazwischen steigt f.", "Genau eine Lösung: −{=a+b} < k < {=a+b} (die Grenzen ergeben unendlich viele).", "In diesem Intervall liegen {x} ganze Zahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 200), S = v.a + v.b, lo = -v.a - 4, hi = v.b + 4, X = (x) => 20 + ((x - lo) / (hi - lo)) * 280, Y = (y) => 104 - (y / (S + 3)) * 76;
        s.add(f.arrow(12, Y(0), 312, Y(0), "thin"), f.text(312, Y(0) - 10, "x", { size: 11 }), f.arrow(X(0), 190, X(0), 14, "thin"), f.text(X(0) + 8, 18, "y", { size: 11, a: "start", halo: true }));
        const F = (x) => Math.abs(x + v.a) - Math.abs(x - v.b);
        s.add(f.polyline([lo, -v.a, v.b, hi].map((x) => [X(x), Y(F(x))]), "plot"), f.line(X(-v.a), Y(-S), X(-v.a), Y(0), "dash"), f.line(X(v.b), Y(S), X(v.b), Y(0), "dash"));
        nokta(f, s, [X(-v.a), Y(-S)]); nokta(f, s, [X(v.b), Y(S)]);
        s.add(et(f, X(-v.a), Y(0) - 11, "−" + v.a), et(f, X(v.b), Y(0) + 13, String(v.b)), et(f, X(hi) - 14, Y(S) - 11, "y = f(x)", { a: "end" }));
        return s;
      } }),
    // --- |x − a| + |x − b| ≤ c ---
    K({ a: { min: 2, max: 10 }, u: { min: 2, max: 10 }, e: { min: 1, max: 5 }, b: "a + u", c: "u + 2 * e", x: "(c + 1) * (a + b) / 2", d1: "(c + 1) * (a + b)", d2: "(c - 1) * (a + b) / 2", d3: "(u + 1) * (a + b) / 2", d4: "c + 1" }, ["(a + b + c) % 2 == 0", "((c - 1) * (a + b)) % 2 == 0", "((u + 1) * (a + b)) % 2 == 0", "a + b > c"],
      T("Düz bir yol üzerinde A durağı {a}, B durağı {b} numaralı kilometrededir (şekil). |x − {a}| + |x − {b}| ≤ {c} eşitsizliğini sağlayan bütün x tam sayılarının toplamı kaçtır?",
        "On a straight road, stop A is at kilometre {a} and stop B at kilometre {b} (figure). What is the sum of all integers x with |x − {a}| + |x − {b}| ≤ {c}?",
        "Auf einer geraden Straße liegt Haltestelle A bei km {a} und B bei km {b} (Abbildung). Wie groß ist die Summe aller ganzen Zahlen x mit |x − {a}| + |x − {b}| ≤ {c}?"),
      L3(["{a} ≤ x ≤ {b} aralığında toplam uzaklık {u} olur; dışarıda her birim uzaklaşmada 2 artar.", "{c} = {u} + 2 · {e} olduğundan aralık iki yana {e} birim genişler: {=a-e} ≤ x ≤ {=b+e}.", "Aralıkta {=c+1} tam sayı vardır; ortalamaları {=(a+b)/2} olduğundan toplam {x}."],
        ["For {a} ≤ x ≤ {b} the total distance is {u}; outside it grows by 2 per unit.", "The bound {c} = {u} + 2 · {e} widens the interval by {e} on each side: {=a-e} ≤ x ≤ {=b+e}.", "It contains {=c+1} integers with mean {=(a+b)/2}, so the sum is {x}."],
        ["Für {a} ≤ x ≤ {b} ist die Summe der Abstände {u}; außerhalb wächst sie um 2 pro Einheit.", "Wegen {c} = {u} + 2 · {e} reicht das Intervall je {e} weiter: {=a-e} ≤ x ≤ {=b+e}.", "Darin liegen {=c+1} ganze Zahlen mit Mittelwert {=(a+b)/2}, also Summe {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 90), lo = v.a - 4, hi = v.b + 4, X = (x) => 24 + ((x - lo) / (hi - lo)) * 272;
        dogru(f, s, 48, 14, 306); [v.a, v.b].forEach((x) => { tik(f, s, X(x), 48); nokta(f, s, [X(x), 48]); });
        s.add(et(f, X(v.a), 30, "A"), et(f, X(v.b), 30, "B"), et(f, X(v.a), 68, v.a + " km"), et(f, X(v.b), 68, v.b + " km"));
        return s;
      } }),
    // --- |x| + 2|y| ≤ 2k: tam sayı noktaları ---
    K({ k: { min: 2, max: 12 }, x: "4 * k * k + 2 * k + 1", d1: "4 * k * k", d2: "(4 * k + 1) * (2 * k + 1)", d3: "2 * k * k + 2 * k + 1", d4: "4 * k * k + 4 * k + 1" }, [],
      T("|x| + 2|y| ≤ {=2*k} eşitsizliğini sağlayan noktaların bölgesi şekildeki dörtgendir. Bu bölgede (sınırlar dâhil), iki koordinatı da tam sayı olan kaç nokta vardır?",
        "The region of points with |x| + 2|y| ≤ {=2*k} is the quadrilateral in the figure. How many points with two integer coordinates does it contain (boundary included)?",
        "Das Gebiet |x| + 2|y| ≤ {=2*k} ist das Viereck in der Abbildung. Wie viele Punkte mit zwei ganzzahligen Koordinaten enthält es (Rand eingeschlossen)?"),
      L3(["y = 0 satırında x, −{=2*k} ile {=2*k} arasındadır: {=4*k+1} nokta.", "|y| = 1, 2, …, {k} satırlarının her birinde nokta sayısı 4 azalır ve her satır iki kez (üstte, altta) sayılır.", "Toplam {=4*k+1} + 2 · ({=4*k-3} + … + 1) = {x}."],
        ["On the row y = 0, x runs from −{=2*k} to {=2*k}: {=4*k+1} points.", "For |y| = 1, …, {k} each row has 4 points fewer and is counted twice (above and below).", "Total {=4*k+1} + 2 · ({=4*k-3} + … + 1) = {x}."],
        ["In der Zeile y = 0 läuft x von −{=2*k} bis {=2*k}: {=4*k+1} Punkte.", "Für |y| = 1, …, {k} hat jede Zeile 4 Punkte weniger und zählt doppelt.", "Summe {=4*k+1} + 2 · ({=4*k-3} + … + 1) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 190), a = 2 * v.k, b = v.k, p = kafes(f, s, -a - 2, a + 2, -b - 2, b + 2, { h: 150, w: 270 });
        s.add(f.poly([[p.X(a), p.Y(0)], [p.X(0), p.Y(b)], [p.X(-a), p.Y(0)], [p.X(0), p.Y(-b)]], "liq"), f.polyline([[p.X(a), p.Y(0)], [p.X(0), p.Y(b)], [p.X(-a), p.Y(0)], [p.X(0), p.Y(-b)], [p.X(a), p.Y(0)]], "plot"));
        nokta(f, s, [p.X(a), p.Y(0)]); nokta(f, s, [p.X(0), p.Y(b)]);
        s.add(et(f, p.X(a), p.Y(0) + 14, String(a)), et(f, p.X(0) - 9, p.Y(b) - 9, String(b), { a: "end" }));
        return s;
      } }),
    // --- x² − a|x| − b = 0: köklerin kareleri toplamı ---
    K({ p: { min: 3, max: 9 }, q: { min: 1, max: 8 }, a: "p - q", b: "p * q", x: "2 * p * p", d1: "p * p + q * q", d2: "2 * q * q", d3: "p * p", d4: "4 * p * p" }, ["p > q", "p - q >= 2"],
      T("Şekilde y = x² − {a}|x| − {b} fonksiyonunun grafiği verilmiştir. x² − {a}|x| − {b} = 0 denkleminin gerçek köklerinin kareleri toplamı kaçtır?",
        "The figure shows the graph of y = x² − {a}|x| − {b}. What is the sum of the squares of the real roots of x² − {a}|x| − {b} = 0?",
        "Die Abbildung zeigt den Graphen von y = x² − {a}|x| − {b}. Wie groß ist die Summe der Quadrate der reellen Lösungen von x² − {a}|x| − {b} = 0?"),
      L3(["t = |x| alınırsa t² − {a}t − {b} = 0, yani (t − {p})(t + {q}) = 0 olur.", "t ≥ 0 olduğundan t = {p}; x = {p} ya da x = −{p}.", "Kareler toplamı {=p*p} + {=p*p} = {x}."],
        ["With t = |x|: t² − {a}t − {b} = 0, i.e. (t − {p})(t + {q}) = 0.", "Since t ≥ 0, t = {p}, so x = {p} or x = −{p}.", "Sum of squares {=p*p} + {=p*p} = {x}."],
        ["Mit t = |x|: t² − {a}t − {b} = 0, also (t − {p})(t + {q}) = 0.", "Wegen t ≥ 0 ist t = {p}, also x = {p} oder x = −{p}.", "Summe der Quadrate {=p*p} + {=p*p} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 200), F = (x) => x * x - v.a * Math.abs(x) - v.b, m = v.p + 1.2, min = -(v.a * v.a) / 4 - v.b, top = F(m), X = (x) => 160 + (x / m) * 130, Y = (y) => 24 + ((top - y) / (top - min)) * 160;
        s.add(f.arrow(14, Y(0), 312, Y(0), "thin"), f.text(312, Y(0) - 10, "x", { size: 11 }), f.arrow(X(0), 194, X(0), 12, "thin"), f.text(X(0) + 8, 16, "y", { size: 11, a: "start", halo: true }));
        s.add(f.polyline(Array.from({ length: 121 }, (_, i) => { const x = -m + (2 * m * i) / 120; return [X(x), Y(F(x))]; }), "plot"));
        nokta(f, s, [X(0), Y(-v.b)]);
        s.add(et(f, X(0) + 9, Y(-v.b) - 10, "−" + v.b, { a: "start" }));
        return s;
      } }),
    // --- ağırlıklı medyan ---
    K({ a: { min: 2, max: 10 }, u: { min: 3, max: 12 }, w: { min: 3, max: 12 }, m: { min: 10, max: 30 }, n: { min: 15, max: 40 }, r: { min: 8, max: 28 }, b: "a + u", c: "b + w", x: "m * u + r * w", d1: "n * u + r * (c - a)", d2: "m * (c - a) + n * w", d3: "(m + r) * (c - a) / 2 + n * abs(u - w) / 2", d4: "n * u + n * w" }, ["m < n + r", "r < m + n", "n != m", "n != r", "((m + r) * (c - a) + n * abs(u - w)) % 2 == 0"],
      T("Düz bir yol üzerinde A köyü {a}. km, B köyü {b}. km, C köyü {c}. km'dedir (şekil). A köyünde {m}, B köyünde {n}, C köyünde {r} öğrenci vardır. Bu yol üzerine yapılacak bir okula öğrencilerin yürüyeceği yolların toplamı en az olsun isteniyor. Okula en uygun yerde kurulduğunda bu toplam kaç km olur?",
        "Villages A, B and C lie at km {a}, {b} and {c} of a straight road (figure), with {m}, {n} and {r} students respectively. A school is to be built on the road so that the total distance walked by all students is as small as possible. What is that smallest total, in km?",
        "Die Dörfer A, B und C liegen bei km {a}, {b} und {c} einer geraden Straße (Abbildung) und haben {m}, {n} bzw. {r} Schüler. Eine Schule an der Straße soll die Summe aller Fußwege möglichst klein machen. Wie groß ist diese kleinste Summe (km)?"),
      L3(["Toplam, {m}·|x − {a}| + {n}·|x − {b}| + {r}·|x − {c}| fonksiyonudur.", "Okul B'nin solundayken de sağındayken de bir adım B'ye yaklaşmak toplamı azaltır; en küçük değer x = {b} noktasındadır.", "Toplam {m} · {u} + {r} · {w} = {x} km."],
        ["The total is {m}·|x − {a}| + {n}·|x − {b}| + {r}·|x − {c}|.", "Moving towards B always lowers the total, so the minimum is at x = {b}.", "Total {m} · {u} + {r} · {w} = {x} km."],
        ["Die Summe ist {m}·|x − {a}| + {n}·|x − {b}| + {r}·|x − {c}|.", "Ein Schritt in Richtung B verringert die Summe; das Minimum liegt bei x = {b}.", "Summe {m} · {u} + {r} · {w} = {x} km."]),
      { unit: "km", figure: (v, f) => {
        const s = f.svg(320, 108), lo = v.a - 2, hi = v.c + 2, X = (x) => 24 + ((x - lo) / (hi - lo)) * 272;
        s.add(f.line(14, 56, 306, 56, "ln thick"));
        [[v.a, "A", v.m], [v.b, "B", v.n], [v.c, "C", v.r]].forEach(([p, ad, n]) => { nokta(f, s, [X(p), 56]); s.add(et(f, X(p), 24, ad), et(f, X(p), 40, n + L(f, " öğr.", " st.", " Sch.")), et(f, X(p), 76, p + " km")); });
        return s;
      } }),
  ];
  ekle("mat-10-mutlak-zor-alti", 3, "mat-mutlak", MZ);
})();
