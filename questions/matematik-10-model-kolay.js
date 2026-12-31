// MATEMATİK · 10. sınıf (Maarif MAT.10.4 doğrusal, karesel ve rasyonel fonksiyonlarla modellenen gerçek yaşam
// durumları), kolay düzey: su deposu, fide boyu, fatura, yakıt ve tablo modellerinde doğrusal fonksiyon; atış, alan,
// gelir ve kemer modellerinde karesel fonksiyon; paylaşım, iş, hız, derişim ve basınçta k/x biçiminde rasyonel fonksiyon.
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-model-kolay.js modeli adım adım ilerletir ya da istenen
// değeri tarayarak bulur; formülü kalıptaki gibi yeniden kurmaz.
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

  const SEKIL = {
    "mat-10-dogrusal-model-kolay": [
      (v, f) => grafik(f, [[(t) => v.V0 + v.r * t, 0, (v.C - v.V0) / v.r + 2]], { x: [-1, (v.C - v.V0) / v.r + 3], y: [-v.C * 0.06, v.C * 1.2], yatay: [[v.C, v.C + " L"]], nokta: [[0, v.V0, v.V0 + " L"]], not: "V(t) = " + v.V0 + " + " + v.r + "t" }),
      (v, f) => { const s = f.svg(310, 184); [0, 1, 2].forEach((i) => { const h = 30 + i * 30, x = 70 + i * 85; s.add(f.line(x, 150, x, 150 - h, "ln"), f.circle(x - 8, 150 - h + 8, 7, "liq2"), f.circle(x + 8, 150 - h + 14, 7, "liq2"), f.text(x, 170, L(f, i === 0 ? "başta" : i === 1 ? "1 hafta" : "2 hafta", i === 0 ? "start" : i === 1 ? "1 week" : "2 weeks", i === 0 ? "Anfang" : i === 1 ? "1 Woche" : "2 Wochen"), { size: 10 })); }); s.add(f.line(20, 150, 290, 150, "ln"), f.text(155, 20, "h(w) = " + v.h0 + " + " + v.g + "w (cm)", { size: 12 })); return s; },
      (v, f) => kutu(f, [L(f, "aylık sabit: " + v.F + " TL", "monthly fixed: " + v.F + " TL", "monatlich fest: " + v.F + " TL"), L(f, "her GB: " + v.p + " TL", "each GB: " + v.p + " TL", "je GB: " + v.p + " TL"), L(f, "fatura: " + v.B + " TL", "bill: " + v.B + " TL", "Rechnung: " + v.B + " TL")], {}),
      (v, f) => grafik(f, [[(d) => v.L0 - (v.c * d) / 100, 0, (100 * v.L0) / v.c]], { x: [-20, (100 * v.L0) / v.c + 40], y: [-3, v.L0 + 8], nokta: [[0, v.L0, v.L0 + " L"]], isaret: [[v.d, v.d + " km"]], not: L(f, "depodaki yakıt (L) – yol (km)", "fuel in the tank (L) – distance (km)", "Kraftstoff im Tank (L) – Strecke (km)") }),
      (v, f) => tablo(f, [[L(f, "ay", "month", "Monat"), "0", "1", "2", "3"], [L(f, "üye", "members", "Mitglieder"), String(v.a), String(v.a + v.g), String(v.a + 2 * v.g), String(v.a + 3 * v.g)]]),
    ],
    "mat-10-karesel-model-kolay": [
      (v, f) => grafik(f, [[(t) => -5 * t * t + v.vv * t, 0, v.vv / 5]], { x: [-0.3, v.vv / 5 + 0.5], y: [-v.vv * v.vv / 200, v.vv * v.vv / 20 * 1.25], nokta: [[v.vv / 10, v.vv * v.vv / 20, L(f, "en yüksek nokta", "highest point", "höchster Punkt")]], not: "h(t) = −5t² + " + v.vv + "t" }),
      (v, f) => grafik(f, [[(t) => -5 * t * t + v.vv * t, 0, v.vv / 5]], { x: [-0.3, v.vv / 5 + 0.5], y: [-v.vv * v.vv / 200, v.vv * v.vv / 20 * 1.25], isaret: [[v.t, "t = " + v.t]], not: "h(t) = −5t² + " + v.vv + "t" }),
      (v, f) => { const s = f.svg(310, 190), k = 140 / (v.x0 + v.a); s.add(f.rect(80, 20, (v.x0 + v.a) * k, (v.x0 + v.a) * k, "liq"), f.rect(80, 20, v.x0 * k, v.x0 * k, "liq2"), f.rect(80, 20, (v.x0 + v.a) * k, (v.x0 + v.a) * k, "thin"), f.text(80 + (v.x0 * k) / 2, 20 + (v.x0 * k) / 2 + 4, "x", { size: 12 }), f.text(80 + ((v.x0 + v.a) * k) / 2, 178, "x + " + v.a, { size: 12 })); return s; },
      (v, f) => kutu(f, [L(f, "fiyat p TL → satış " + v.N + " − " + v.k + "p adet", "price p TL → sales " + v.N + " − " + v.k + "p units", "Preis p TL → Absatz " + v.N + " − " + v.k + "p Stück"), "G(p) = p(" + v.N + " − " + v.k + "p)"], {}),
      (v, f) => grafik(f, [[(x) => v.H - (x * x) / v.a, -Math.sqrt(v.H * v.a), Math.sqrt(v.H * v.a)]], { x: [-Math.sqrt(v.H * v.a) - 1, Math.sqrt(v.H * v.a) + 1], y: [-1, v.H * 1.3], isaret: [[v.dd, "x = " + v.dd]], not: "y = " + v.H + " − x² / " + v.a }),
    ],
    "mat-10-rasyonel-model-kolay": [
      (v, f) => grafik(f, [[(n) => v.T / n, v.T / (1.2 * v.T / 4), 2 * v.T / v.c]], { x: [-0.5, 2 * v.T / v.c + 1], y: [-v.c * 0.2, v.T / 4 * 1.25], yatay: [[v.c, v.c + " TL"]], not: L(f, "kişi başı (TL) = " + v.T + " / n", "per person (TL) = " + v.T + " / n", "pro Person (TL) = " + v.T + " / n") }),
      (v, f) => kutu(f, [L(f, "1 makine: " + v.W + " saat", "1 machine: " + v.W + " hours", "1 Maschine: " + v.W + " Stunden"), L(f, "süre(n) = " + v.W + " / n", "time(n) = " + v.W + " / n", "Zeit(n) = " + v.W + " / n")], { not: L(f, "n özdeş makine", "n identical machines", "n gleiche Maschinen") }),
      (v, f) => grafik(f, [[(vv) => v.d / vv, v.d / 10, v.d / 1.5]], { x: [-5, v.d / 1.5 + 10], y: [-0.5, 11], isaret: [[v.v, v.v + " km/sa"]], not: "t(v) = " + v.d + " / v" }),
      (v, f) => { const s = f.svg(310, 180); s.add(f.rect(70, 40, 90, 110, "thin"), f.rect(72, 90, 86, 58, "liq"), f.arrow(250, 40, 175, 80), f.text(115, 30, v.V + " L", { size: 12 }), f.text(115, 124, v.S + " g", { size: 11, halo: true }), f.text(250, 30, "+ " + v.xx + " L", { size: 12 }), f.text(155, 174, "C(x) = " + v.S + " / (" + v.V + " + x)", { size: 11, cls: "mut" })); return s; },
      (v, f) => grafik(f, [[(V) => v.k / V, v.k / 600, v.k / 50]], { x: [-v.k / 600, v.k / 50 + 2], y: [-40, 650], nokta: [[v.V, v.k / v.V, "V = " + v.V]], not: "P(V) = " + v.k + " / V" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Doğrusal model, kolay ----------
  add({
    id: "mat-10-dogrusal-model-kolay", topic: "mat-problemler", level: 1,
    ...K({ i: { min: 2, max: 10 }, V0: "50 * i", r: { min: 10, max: 40 }, t: { min: 4, max: 20 }, C: "V0 + r * t", x: "t", d1: "C / r", d2: "t + 2", d3: "V0 / r", d4: "t - 1" }, ["r % 5 == 0", "d1 % 1 == 0", "d3 % 1 == 0", "d3 != d4", "d1 != d2"],
      T("İçinde {V0} L su bulunan bir depoya dakikada {r} L su akıyor; depodaki su t dakika sonra V(t) = {V0} + {r}t litredir (şekil). Deponun kapasitesi {C} L ise depo kaç dakikada dolar?",
        "Water flows at {r} L per minute into a tank that already holds {V0} L; after t minutes it holds V(t) = {V0} + {r}t litres (figure). If the tank holds {C} L, after how many minutes is it full?",
        "In einen Tank mit {V0} L Wasser fließen {r} L pro Minute; nach t Minuten enthält er V(t) = {V0} + {r}t Liter (Abbildung). Wenn der Tank {C} L fasst, nach wie vielen Minuten ist er voll?"),
      S(["Depo dolunca V(t) = {C}.", "{V0} + {r}t = {C} ⇒ {r}t = {=C-V0}.", "t = {x} dakika."],
        ["The tank is full when V(t) = {C}.", "{V0} + {r}t = {C} ⇒ {r}t = {=C-V0}.", "t = {x} minutes."],
        ["Der Tank ist voll, wenn V(t) = {C}.", "{V0} + {r}t = {C} ⇒ {r}t = {=C-V0}.", "t = {x} Minuten."]), { unit: "min" }),
    // Kurgular: dolan deponun dolma süresi, haftalık büyüyen fidenin boyu, internet faturasından kullanılan GB, yakıt tüketiminde kalan yakıt, tablodan doğrusal değişimle değer
    scenarios: [
      {},
      K({ h0: { min: 3, max: 12 }, g: { min: 2, max: 6 }, n: { min: 3, max: 10 }, x: "h0 + g * n", d1: "g * n", d2: "h0 + g * (n + 1)", d3: "(h0 + g) * n", d4: "h0 + n" }, [],
        T("Bir fidenin boyu, dikildikten w hafta sonra h(w) = {h0} + {g}w cm olarak modelleniyor (şekil). Fidenin {n} hafta sonraki boyu kaç cm olur?",
          "A seedling's height w weeks after planting is modelled by h(w) = {h0} + {g}w cm (figure). How tall is it after {n} weeks, in cm?",
          "Die Höhe eines Setzlings w Wochen nach dem Pflanzen ist h(w) = {h0} + {g}w cm (Abbildung). Wie hoch ist er nach {n} Wochen, in cm?"),
        S(["w = {n} yazılır.", "h({n}) = {h0} + {g} · {n} = {h0} + {=g*n}.", "{x} cm."],
          ["Substitute w = {n}.", "h({n}) = {h0} + {g} · {n} = {h0} + {=g*n}.", "{x} cm."],
          ["Man setzt w = {n} ein.", "h({n}) = {h0} + {g} · {n} = {h0} + {=g*n}.", "{x} cm."]), { unit: "cm" }),
      K({ i: { min: 10, max: 30 }, F: "10 * i", p: { min: 5, max: 25 }, gb: { min: 3, max: 30 }, B: "F + p * gb", x: "gb", d1: "B / p", d2: "gb + 2", d3: "F / p", d4: "gb - 1" }, ["d1 % 1 == 0", "d3 % 1 == 0", "d3 != d4", "d1 != d2"],
        T("Bir internet paketinde aylık sabit ücret {F} TL'dir ve kullanılan her GB için {p} TL daha ödeniyor (şekil). Bir ayın faturası {B} TL geldiyse o ay kaç GB kullanılmıştır?",
          "An internet plan costs {F} TL a month plus {p} TL for each GB used (figure). If one month's bill is {B} TL, how many GB were used that month?",
          "Ein Internettarif kostet {F} TL im Monat plus {p} TL je verbrauchtem GB (Abbildung). Wenn die Monatsrechnung {B} TL beträgt, wie viele GB wurden verbraucht?"),
        S(["Fatura f(g) = {F} + {p}g.", "{F} + {p}g = {B} ⇒ {p}g = {=B-F}.", "g = {x} GB."],
          ["Bill f(g) = {F} + {p}g.", "{F} + {p}g = {B} ⇒ {p}g = {=B-F}.", "g = {x} GB."],
          ["Rechnung f(g) = {F} + {p}g.", "{F} + {p}g = {B} ⇒ {p}g = {=B-F}.", "g = {x} GB."]), { unit: "GB" }),
      K({ L0: { min: 40, max: 60 }, c: { min: 5, max: 9 }, j: { min: 1, max: 6 }, d: "100 * j", x: "L0 - c * d / 100", d1: "c * d / 100", d2: "L0 - c * j - c", d3: "L0 - c", d4: "x + c" }, ["x > 5", "d2 != x"],
        T("Bir aracın deposunda {L0} L yakıt var ve araç her 100 km'de {c} L yakıt harcıyor (şekil). Araç {d} km yol gittikten sonra depoda kaç litre yakıt kalır?",
          "A car has {L0} L of fuel in its tank and uses {c} L every 100 km (figure). How many litres are left after it drives {d} km?",
          "Ein Auto hat {L0} L Kraftstoff im Tank und verbraucht {c} L je 100 km (Abbildung). Wie viele Liter sind nach {d} km noch im Tank?"),
        S(["Kalan yakıt L(d) = {L0} − {c} · d / 100.", "L({d}) = {L0} − {c} · {j} = {L0} − {=c*j}.", "{x} L."],
          ["Fuel left L(d) = {L0} − {c} · d / 100.", "L({d}) = {L0} − {c} · {j} = {L0} − {=c*j}.", "{x} L."],
          ["Restkraftstoff L(d) = {L0} − {c} · d / 100.", "L({d}) = {L0} − {c} · {j} = {L0} − {=c*j}.", "{x} L."]), { unit: "L" }),
      K({ a: { min: 20, max: 80 }, g: { min: 4, max: 15 }, m: { min: 6, max: 12 }, x: "a + g * m", d1: "a + g * m + g", d2: "g * m", d3: "a + 3 * g + m", d4: "a + g * (m - 1)" }, ["d1 != x"],
        T("Yeni açılan bir spor kulübünün üye sayısı her ay aynı miktarda artıyor; ilk aylardaki sayılar şekildeki tabloda verilmiştir. Bu artış sürerse {m}. ayda kulübün kaç üyesi olur?",
          "The membership of a new sports club grows by the same amount every month; the first months are in the table in the figure. If the growth continues, how many members will the club have in month {m}?",
          "Die Mitgliederzahl eines neuen Sportvereins wächst jeden Monat um gleich viel; die ersten Monate stehen in der Tabelle der Abbildung. Wie viele Mitglieder hat der Verein in Monat {m}, wenn es so weitergeht?"),
        S(["Her ay {g} üye artıyor; başlangıç {a} üye.", "Üye sayısı u(t) = {a} + {g}t.", "u({m}) = {a} + {=g*m} = {x}."],
          ["Membership grows by {g} each month, starting at {a}.", "Members u(t) = {a} + {g}t.", "u({m}) = {a} + {=g*m} = {x}."],
          ["Jeden Monat kommen {g} Mitglieder hinzu; Anfang {a}.", "Mitglieder u(t) = {a} + {g}t.", "u({m}) = {a} + {=g*m} = {x}."])),
    ],
  });

  // ---------- 2) Karesel model, kolay ----------
  add({
    id: "mat-10-karesel-model-kolay", topic: "mat-problemler", level: 1,
    ...K({ j: { min: 1, max: 4 }, vv: "10 * j", x: "vv * vv / 20", d1: "vv * vv / 10", d2: "vv / 10", d3: "vv * vv / 40", d4: "vv * vv / 20 + 5" }, ["d3 != d2"],
      T("Yerden dikey olarak yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + {vv}t metredir. Top en yüksek noktaya t = {=vv/10} saniyede ulaşıyor (şekil). Topun çıkabildiği en büyük yükseklik kaç metredir?",
        "A ball is thrown straight up; its height after t seconds is h(t) = −5t² + {vv}t metres. It reaches its highest point at t = {=vv/10} s (figure). What is the greatest height it reaches, in metres?",
        "Ein Ball wird senkrecht nach oben geworfen; seine Höhe nach t Sekunden ist h(t) = −5t² + {vv}t Meter. Den höchsten Punkt erreicht er bei t = {=vv/10} s (Abbildung). Wie hoch kommt er höchstens, in Metern?"),
      S(["En büyük yükseklik h({=vv/10}) değeridir.", "h({=vv/10}) = −5 · {=(vv/10)*(vv/10)} + {vv} · {=vv/10} = −{=vv*vv/20} + {=vv*vv/10}.", "{x} m."],
        ["The greatest height is h({=vv/10}).", "h({=vv/10}) = −5 · {=(vv/10)*(vv/10)} + {vv} · {=vv/10} = −{=vv*vv/20} + {=vv*vv/10}.", "{x} m."],
        ["Die größte Höhe ist h({=vv/10}).", "h({=vv/10}) = −5 · {=(vv/10)*(vv/10)} + {vv} · {=vv/10} = −{=vv*vv/20} + {=vv*vv/10}.", "{x} m."]), { unit: "m" }),
    // Kurgular: atılan topun en büyük yüksekliği, verilen anda topun yüksekliği, kenarı uzatılan kare bahçenin alanı, fiyata bağlı gelir, kemer köprüde verilen noktadaki yükseklik
    scenarios: [
      {},
      K({ j: { min: 2, max: 5 }, vv: "10 * j", t: { min: 1, max: 9 }, x: "-5 * t * t + vv * t", d1: "vv * t", d2: "5 * t * t", d3: "-5 * t + vv * t", d4: "x + 5" }, ["t < vv / 5", "d3 != x"],
        T("Yerden dikey olarak yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + {vv}t metredir (şekil). Top atıldıktan {t} saniye sonra yerden kaç metre yüksektedir?",
          "A ball is thrown straight up; its height after t seconds is h(t) = −5t² + {vv}t metres (figure). How many metres above the ground is it {t} seconds after the throw?",
          "Ein Ball wird senkrecht nach oben geworfen; seine Höhe nach t Sekunden ist h(t) = −5t² + {vv}t Meter (Abbildung). Wie viele Meter über dem Boden ist er {t} Sekunden nach dem Wurf?"),
        S(["t = {t} yazılır.", "h({t}) = −5 · {=t*t} + {vv} · {t} = −{=5*t*t} + {=vv*t}.", "{x} m."],
          ["Substitute t = {t}.", "h({t}) = −5 · {=t*t} + {vv} · {t} = −{=5*t*t} + {=vv*t}.", "{x} m."],
          ["Man setzt t = {t} ein.", "h({t}) = −5 · {=t*t} + {vv} · {t} = −{=5*t*t} + {=vv*t}.", "{x} m."]), { unit: "m" }),
      K({ x0: { min: 4, max: 15 }, a: { min: 2, max: 6 }, x: "(x0 + a) * (x0 + a)", d1: "x0 * x0 + a * a", d2: "x0 * x0 + a", d3: "4 * (x0 + a)", d4: "(x0 + a) * x0" }, [],
        T("Kenarı x m olan kare bir bahçenin her kenarı {a} m uzatılarak daha büyük kare bir bahçe yapılıyor; yeni alan A(x) = (x + {a})² m²'dir (şekil). x = {x0} için yeni bahçenin alanı kaç m²'dir?",
          "Each side of a square garden of side x m is extended by {a} m to make a larger square garden; the new area is A(x) = (x + {a})² m² (figure). What is the new area for x = {x0}, in m²?",
          "Jede Seite eines quadratischen Gartens mit Seitenlänge x m wird um {a} m verlängert; die neue Fläche ist A(x) = (x + {a})² m² (Abbildung). Wie groß ist die neue Fläche für x = {x0}, in m²?"),
        S(["x = {x0} yazılır.", "A({x0}) = ({x0} + {a})² = {=x0+a}².", "{x} m²."],
          ["Substitute x = {x0}.", "A({x0}) = ({x0} + {a})² = {=x0+a}².", "{x} m²."],
          ["Man setzt x = {x0} ein.", "A({x0}) = ({x0} + {a})² = {=x0+a}².", "{x} m²."]), { unit: "m²" }),
      K({ k: { min: 2, max: 6 }, N: { min: 100, max: 300 }, p: { min: 5, max: 40 }, x: "p * (N - k * p)", d1: "N - k * p", d2: "p * N", d3: "p * (N - p)", d4: "x + p" }, ["N - k * p > 10", "N % 10 == 0"],
        T("Bir ürünün fiyatı p TL olduğunda haftada {N} − {k}p adet satılıyor; haftalık gelir G(p) = p({N} − {k}p) TL'dir (şekil). Fiyat {p} TL olursa haftalık gelir kaç TL olur?",
          "When a product costs p TL, {N} − {k}p units sell per week; the weekly revenue is G(p) = p({N} − {k}p) TL (figure). What is the weekly revenue when the price is {p} TL?",
          "Kostet ein Produkt p TL, werden pro Woche {N} − {k}p Stück verkauft; der Wochenumsatz ist G(p) = p({N} − {k}p) TL (Abbildung). Wie groß ist der Wochenumsatz beim Preis {p} TL?"),
        S(["p = {p} yazılır.", "Satış {N} − {k} · {p} = {=N-k*p} adet.", "G({p}) = {p} · {=N-k*p} = {x} TL."],
          ["Substitute p = {p}.", "Sales {N} − {k} · {p} = {=N-k*p} units.", "G({p}) = {p} · {=N-k*p} = {x} TL."],
          ["Man setzt p = {p} ein.", "Absatz {N} − {k} · {p} = {=N-k*p} Stück.", "G({p}) = {p} · {=N-k*p} = {x} TL."]), { unit: "TL" }),
      K({ a: { min: 2, max: 8 }, H: { min: 10, max: 30 }, e: { min: 1, max: 4 }, dd: "a * e", x: "H - a * e * e", d1: "H - a * e", d2: "a * e * e", d3: "H - e * e", d4: "H + a * e * e" }, ["x > 1", "dd * dd < H * a", "d3 != d1"],
        T("Bir köprünün kemeri, ortası orijin olacak biçimde y = {H} − x²/{a} parabolüyle modelleniyor; uzunluklar metredir (şekil). Ortadan yatayda {dd} m uzaktaki noktada kemer yerden kaç metre yüksektedir?",
          "The arch of a bridge is modelled by the parabola y = {H} − x²/{a}, with its middle at the origin; lengths are in metres (figure). How high is the arch at a point {dd} m from the middle horizontally?",
          "Der Bogen einer Brücke wird durch die Parabel y = {H} − x²/{a} beschrieben, die Mitte liegt im Ursprung; Längen in Metern (Abbildung). Wie hoch ist der Bogen an einer Stelle {dd} m waagrecht von der Mitte entfernt?"),
        S(["x = {dd} yazılır.", "y = {H} − {=dd*dd}/{a} = {H} − {=a*e*e}.", "{x} m."],
          ["Substitute x = {dd}.", "y = {H} − {=dd*dd}/{a} = {H} − {=a*e*e}.", "{x} m."],
          ["Man setzt x = {dd} ein.", "y = {H} − {=dd*dd}/{a} = {H} − {=a*e*e}.", "{x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 3) Rasyonel model, kolay ----------
  add({
    id: "mat-10-rasyonel-model-kolay", topic: "mat-problemler", level: 1,
    ...K({ n0: { min: 4, max: 20 }, jc: { min: 5, max: 30 }, c: "10 * jc", T: "n0 * c", x: "n0", d1: "n0 + 2", d2: "T / (c + 10)", d3: "c / 10", d4: "n0 - 1" }, ["d2 % 1 != 0", "d3 != x", "d3 != d1"],
      T("Bir grubun düzenlediği gezinin toplam gideri {T} TL'dir ve gider katılanlara eşit paylaştırılıyor; n kişi katılırsa kişi başı ödeme {T}/n TL olur (şekil). Kişi başı ödeme {c} TL olduysa geziye kaç kişi katılmıştır?",
        "A group trip costs {T} TL in total, shared equally; if n people go, each pays {T}/n TL (figure). If each person paid {c} TL, how many people went on the trip?",
        "Ein Gruppenausflug kostet insgesamt {T} TL und wird gleichmäßig aufgeteilt; bei n Personen zahlt jede {T}/n TL (Abbildung). Wenn jede Person {c} TL gezahlt hat, wie viele haben teilgenommen?"),
      S(["{T}/n = {c}.", "n = {T}/{c}.", "{x} kişi."],
        ["{T}/n = {c}.", "n = {T}/{c}.", "{x} people."],
        ["{T}/n = {c}.", "n = {T}/{c}.", "{x} Personen."])),
    // Kurgular: eşit paylaşılan gezide kişi sayısı, özdeş makinelerle iş süresi, hıza bağlı yolculuk süresi, su eklenen karışımın derişimi, hacmi değişen gazın basıncı
    scenarios: [
      {},
      K({ n: { min: 2, max: 8 }, q: { min: 2, max: 9 }, W: "n * q", x: "q", d1: "W - n", d2: "W * n", d3: "q + n", d4: "q + 1" }, ["d1 != x"],
        T("Bir baskı işini tek bir makine {W} saatte bitiriyor. Aynı işi n özdeş makine birlikte çalışarak {W}/n saatte bitiriyor (şekil). {n} makine bu işi kaç saatte bitirir?",
          "A single machine finishes a printing job in {W} hours. n identical machines working together finish it in {W}/n hours (figure). How many hours do {n} machines need?",
          "Eine einzelne Maschine erledigt einen Druckauftrag in {W} Stunden. n gleiche Maschinen schaffen ihn zusammen in {W}/n Stunden (Abbildung). Wie viele Stunden brauchen {n} Maschinen?"),
        S(["n = {n} yazılır.", "Süre {W}/{n}.", "{x} saat."],
          ["Substitute n = {n}.", "Time {W}/{n}.", "{x} hours."],
          ["Man setzt n = {n} ein.", "Zeit {W}/{n}.", "{x} Stunden."]), { unit: "h" }),
      K({ v: { min: 40, max: 120 }, t: { min: 2, max: 8 }, d: "v * t", x: "t", d1: "d / (v + 10)", d2: "t + 1", d3: "v / 10", d4: "d / (v - 10)" }, ["v % 10 == 0", "d1 % 1 != 0", "d3 != x", "d4 % 1 != 0", "d3 != d2"],
        T("{d} km'lik bir yolu saatte v km hızla giden bir araç t(v) = {d}/v saatte tamamlıyor (şekil). Araç saatte {v} km hızla giderse yol kaç saat sürer?",
          "A car driving a {d} km route at v km/h needs t(v) = {d}/v hours (figure). How many hours does the trip take at {v} km/h?",
          "Ein Auto braucht für eine {d} km lange Strecke bei v km/h die Zeit t(v) = {d}/v Stunden (Abbildung). Wie viele Stunden dauert die Fahrt bei {v} km/h?"),
        S(["v = {v} yazılır.", "t({v}) = {d}/{v}.", "{x} saat."],
          ["Substitute v = {v}.", "t({v}) = {d}/{v}.", "{x} hours."],
          ["Man setzt v = {v} ein.", "t({v}) = {d}/{v}.", "{x} Stunden."]), { unit: "h" }),
      K({ V: { min: 2, max: 10 }, xx: { min: 1, max: 10 }, c: { min: 3, max: 20 }, S: "c * (V + xx)", x: "c", d1: "S / V", d2: "S / xx", d3: "c + 1", d4: "S" }, ["d1 % 1 == 0", "d2 % 1 == 0", "d1 != d2"],
        T("{V} L suda {S} g şeker çözünmüş bir karışıma x L su ekleniyor; şeker derişimi C(x) = {S}/({V} + x) g/L oluyor (şekil). {xx} L su eklenince derişim kaç g/L olur?",
          "x L of water is added to a mixture of {S} g of sugar dissolved in {V} L of water; the sugar concentration becomes C(x) = {S}/({V} + x) g/L (figure). What is the concentration after {xx} L of water is added, in g/L?",
          "Zu einer Mischung aus {S} g Zucker, gelöst in {V} L Wasser, werden x L Wasser gegeben; die Zuckerkonzentration ist dann C(x) = {S}/({V} + x) g/L (Abbildung). Wie groß ist sie nach Zugabe von {xx} L, in g/L?"),
        S(["x = {xx} yazılır.", "C({xx}) = {S}/({V} + {xx}) = {S}/{=V+xx}.", "{x} g/L."],
          ["Substitute x = {xx}.", "C({xx}) = {S}/({V} + {xx}) = {S}/{=V+xx}.", "{x} g/L."],
          ["Man setzt x = {xx} ein.", "C({xx}) = {S}/({V} + {xx}) = {S}/{=V+xx}.", "{x} g/L."]), { unit: "g/L" }),
      K({ j: { min: 1, max: 6 }, k: "pick(j, 2400, 3600, 4800, 6000, 7200, 9000)", jv: { min: 1, max: 6 }, V: "pick(jv, 12, 15, 20, 24, 30, 40)", x: "k / V", d1: "k / V + 20", d2: "V * 10", d3: "k / (2 * V)", d4: "k / 100" }, ["x % 1 == 0", "d3 % 1 == 0", "d4 != x", "d2 != x", "d4 != d1"],
        T("Sıcaklığı sabit tutulan bir kaptaki gazın basıncı, hacmi V litre iken P(V) = {k}/V birimdir (şekil). Gazın hacmi {V} L olduğunda basıncı kaç birimdir?",
          "The pressure of a gas kept at constant temperature in a container is P(V) = {k}/V units when its volume is V litres (figure). What is the pressure when the volume is {V} L?",
          "Der Druck eines Gases bei konstanter Temperatur in einem Behälter ist P(V) = {k}/V Einheiten bei V Litern Volumen (Abbildung). Wie groß ist der Druck bei {V} L?"),
        S(["V = {V} yazılır.", "P({V}) = {k}/{V}.", "{x} birim."],
          ["Substitute V = {V}.", "P({V}) = {k}/{V}.", "{x} units."],
          ["Man setzt V = {V} ein.", "P({V}) = {k}/{V}.", "{x} Einheiten."])),
    ],
  });
})();
