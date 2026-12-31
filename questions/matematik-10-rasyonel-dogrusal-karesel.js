// MATEMATİK · 10. sınıf (Maarif MAT.10.4 doğrusal, karesel ve rasyonel fonksiyonlarla modellenen denklem ve eşitsizlik
// problemleri): hız, iş, fiyat ve derişim problemlerinde rasyonel denklem; birikim, tarife, mum ve depo
// problemlerinde doğrusal modellerin kesişimi; yükseklik, kâr ve alan problemlerinde karesel eşitsizlik (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-rasyonel-dogrusal-karesel.js bilinmeyeni küçük adımlarla
// tarayıp denklemi ya da eşitsizliği sağlayan değeri bulur, doğrusal modelleri dakika dakika ilerletir.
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
    "mat-10-hiz-rasyonel": [
      (v, f) => { const s = f.svg(310, 140); s.add(f.rect(20, 60, 40, 40, "liq"), f.rect(250, 50, 44, 50, "liq2"), f.rect(20, 60, 40, 40, "thin"), f.rect(250, 50, 44, 50, "thin"), f.arrow(70, 70, 240, 70), f.arrow(240, 92, 70, 92), f.text(155, 64, L(f, "yüklü: v", "loaded: v", "beladen: v"), { size: 11, halo: true }), f.text(155, 108, L(f, "boş: v + " + v.k, "empty: v + " + v.k, "leer: v + " + v.k), { size: 11, halo: true }), f.text(155, 34, v.d + " km", { size: 12, cls: "b" }), f.text(155, 132, L(f, "toplam " + v.T + " sa", "total " + v.T + " h", "insgesamt " + v.T + " h"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 170); s.add(f.rect(105, 60, 100, 90, "thin"), f.rect(107, 100, 96, 48, "liq"), f.line(60, 30, 105, 30, "ln"), f.line(105, 30, 105, 60, "ln"), f.line(250, 30, 205, 30, "ln"), f.line(205, 30, 205, 60, "ln")); s.add(f.text(60, 22, L(f, "1. musluk: " + v.a + " sa", "tap 1: " + v.a + " h", "Hahn 1: " + v.a + " h"), { size: 11, a: "start" }), f.text(250, 22, L(f, "2. musluk: ?", "tap 2: ?", "Hahn 2: ?"), { size: 11, a: "end" }), f.text(155, 166, L(f, "birlikte: " + v.c + " sa", "together: " + v.c + " h", "zusammen: " + v.c + " h"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, [L(f, "harcanan: " + v.P + " TL", "spent: " + v.P + " TL", "ausgegeben: " + v.P + " TL"), L(f, "fiyat " + v.k + " TL az → " + v.n + " ürün fazla", "price " + v.k + " TL less → " + v.n + " more items", "Preis " + v.k + " TL weniger → " + v.n + " Stück mehr")], {}),
      (v, f) => grafik(f, [[(t) => (v.A * t) / (t + v.B), 0, 3 * v.B + 2 * v.x]], { x: [-1, 3 * v.B + 2 * v.x + 1], y: [-0.1 * v.A, v.A * 1.1], yatay: [[v.A, String(v.A)], [v.V, String(v.V)]], not: "C(t) = " + v.A + "t / (t + " + v.B + ")" }),
      (v, f) => { const s = f.svg(310, 150); s.add(f.rect(10, 70, 290, 40, "liq"), f.arrow(250, 90, 290, 90), f.text(270, 82, L(f, "akıntı " + v.w, "current " + v.w, "Strömung " + v.w), { size: 11, a: "end", halo: true }), f.dot(40, 60, 4), f.dot(260, 60, 4), f.line(40, 50, 260, 50, "dash"), f.text(150, 44, v.d + " km", { size: 12, cls: "b" }), f.text(150, 134, L(f, "gidiş-dönüş " + v.T + " sa", "round trip " + v.T + " h", "hin und zurück " + v.T + " h"), { size: 11, cls: "mut" })); return s; },
    ],
    "mat-10-dogrusal-kesisim": [
      (v, f) => grafik(f, [[(t) => v.a + v.p * t, 0, 2 * v.x], [(t) => v.b + v.q * t, 0, 2 * v.x]], { x: [-0.5, 2 * v.x + 0.5], y: [Math.min(-0.5, -1), (v.b + v.q * 2 * v.x) * 1.08], not: L(f, "birikim (TL) – hafta", "savings (TL) – week", "Ersparnis (TL) – Woche") }),
      (v, f) => kutu(f, ["A: " + v.F + " + " + v.r + " · t", "B: " + v.G + " + " + v.s + " · t", L(f, "t: dakika, TL", "t: minutes, TL", "t: Minuten, TL")], {}),
      (v, f) => { const s = f.svg(310, 190), k = 140 / v.h1; [[110, v.h1, "1"], [200, v.h2, "2"]].forEach(([x, h, n]) => s.add(f.rect(x - 14, 160 - h * k, 28, h * k, "liq"), f.rect(x - 14, 160 - h * k, 28, h * k, "thin"), f.line(x, 160 - h * k - 12, x, 160 - h * k, "ln"), f.text(x, 178, h + " cm", { size: 11, cls: "b" }), f.text(x + 22, 160 - (h * k) / 2, n, { size: 11, a: "start" }))); s.add(f.line(60, 160, 260, 160, "ln")); return s; },
      (v, f) => grafik(f, [[(t) => v.V1 - v.a * t, 0, 2 * v.x], [(t) => v.V2 + v.b * t, 0, 2 * v.x]], { x: [-0.5, 2 * v.x + 0.5], y: [Math.min(-0.5, -1), v.V1 * 1.08], not: L(f, "su (L) – dakika", "water (L) – minutes", "Wasser (L) – Minuten") }),
      (v, f) => kutu(f, ["A: " + v.F1 + " + " + v.k1 + " · km", "B: " + v.F2 + " + " + v.k2 + " · km", L(f, "günlük kiralama (TL)", "daily rental (TL)", "Tagesmiete (TL)")], {}),
    ],
    "mat-10-karesel-esitsizlik": [
      (v, f) => grafik(f, [[(t) => -5 * t * t + v.vv * t, 0, v.t1 + v.t2]], { x: [-0.3, v.t1 + v.t2 + 0.3], y: [Math.min(-0.5, -1), (v.vv * v.vv) / 20 * 1.1], yatay: [[v.H, v.H + " m"]], not: "h(t) = −5t² + " + v.vv + "t" }),
      (v, f) => grafik(f, [[(p) => -(p - v.a) * (p - v.b), v.a - 2, v.b + 2]], { x: [Math.min(-0.5, v.a - 3), v.b + 3], y: [-((v.b - v.a + 4) ** 2) / 4, ((v.b - v.a) ** 2) / 4 * 1.2], not: "K(p) = −(p − " + v.a + ")(p − " + v.b + ")" }),
      (v, f) => { const s = f.svg(310, 170); s.add(f.rect(80, 40, 150, 90, "liq"), f.rect(80, 40, 150, 90, "thin"), f.text(155, 148, "x", { size: 12, cls: "b" }), f.text(244, 90, String(v.r1 + v.r2) + " − x", { size: 12, cls: "b", a: "start" }), f.text(155, 92, L(f, "alan ≥ " + v.r1 * v.r2, "area ≥ " + v.r1 * v.r2, "Fläche ≥ " + v.r1 * v.r2), { size: 12 })); return s; },
      (v, f) => kutu(f, [L(f, "sabit gider " + v.F + " TL", "fixed cost " + v.F + " TL", "Fixkosten " + v.F + " TL"), L(f, "üretim " + v.c + " TL, satış " + v.p + " TL", "make " + v.c + " TL, sell " + v.p + " TL", "Herstellung " + v.c + " TL, Verkauf " + v.p + " TL")], {}),
      (v, f) => { const s = f.svg(310, 190), k = 120 / (v.a + 6); const A = v.a * k, W = 3 * k; s.add(f.rect(155 - A / 2 - W, 95 - A / 2 - W, A + 2 * W, A + 2 * W, "liq2"), f.rect(155 - A / 2, 95 - A / 2, A, A, "liq"), f.rect(155 - A / 2 - W, 95 - A / 2 - W, A + 2 * W, A + 2 * W, "thin"), f.rect(155 - A / 2, 95 - A / 2, A, A, "thin"), f.text(155, 99, v.a + " cm", { size: 12, cls: "b" }), f.text(155, 95 + A / 2 + W + 18, L(f, "çerçeve genişliği w, alanı ≤ " + v.M + " cm²", "frame width w, area ≤ " + v.M + " cm²", "Rahmenbreite w, Fläche ≤ " + v.M + " cm²"), { size: 11, cls: "mut" })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Rasyonel denklemle modellenen problemler ----------
  add({
    id: "mat-10-hiz-rasyonel", topic: "mat-problemler", level: 3,
    ...K({ j: { min: 1, max: 12 }, v: "pick(j, 20, 20, 20, 30, 30, 40, 40, 60, 60, 90, 30, 50)", k: "pick(j, 10, 20, 30, 10, 20, 10, 20, 20, 30, 30, 30, 10)", d: "pick(j, 60, 80, 100, 120, 150, 200, 120, 240, 180, 360, 100, 300)", T: "pick(j, 5, 6, 7, 7, 8, 9, 5, 7, 5, 7, 5, 11)", x: "v", d1: "v + k", d2: "2 * d / T", d3: "v - 10", d4: "d / T" }, ["d2 != x", "d4 != x"],
      T("Bir kargo aracı {d} km uzaklıktaki depoya yüklü olarak gidiyor, boş dönerken saatteki hızı {k} km daha fazla oluyor. Gidiş ve dönüş toplam {T} saat sürüyor (şekil). Aracın gidişteki hızı saatte kaç km'dir?",
        "A delivery van drives loaded to a depot {d} km away and returns empty {k} km/h faster. Going and coming back take {T} hours in total (figure). What is its speed on the way there, in km/h?",
        "Ein Lieferwagen fährt beladen zu einem {d} km entfernten Lager und leer um {k} km/h schneller zurück. Hin- und Rückfahrt dauern zusammen {T} Stunden (Abbildung). Wie schnell fährt er auf dem Hinweg, in km/h?"),
      S(["Gidiş süresi {d}/v, dönüş süresi {d}/(v + {k}).", "{d}/v + {d}/(v + {k}) = {T}; payda eşitlenince {T}v² + {=T*k-2*d}v − {=d*k} = 0.", "Pozitif kök v = {x} km/sa."],
        ["Time there {d}/v, time back {d}/(v + {k}).", "{d}/v + {d}/(v + {k}) = {T}; clearing denominators, {T}v² + {=T*k-2*d}v − {=d*k} = 0.", "Positive root v = {x} km/h."],
        ["Hinweg {d}/v, Rückweg {d}/(v + {k}).", "{d}/v + {d}/(v + {k}) = {T}; nach dem Beseitigen der Nenner {T}v² + {=T*k-2*d}v − {=d*k} = 0.", "Positive Lösung v = {x} km/h."]), { unit: "km/h" }),
    // Kurgular: gidiş-dönüşte hız farkı, iki musluğun birlikte doldurması, fiyat düşünce artan ürün sayısı, rasyonel derişim modelinde süre, akıntılı nehirde gidiş-dönüş
    scenarios: [
      {},
      K({ a: { min: 3, max: 24 }, c: { min: 2, max: 20 }, x: "a * c / (a - c)", d1: "a - c", d2: "a + c", d3: "a * c", d4: "x + c" }, ["c < a", "(a * c) % (a - c) == 0", "x <= 60", "x != a"],
        T("Bir depoyu 1. musluk tek başına {a} saatte dolduruyor. İki musluk birlikte açılınca depo {c} saatte doluyor (şekil). 2. musluk depoyu tek başına kaç saatte doldurur?",
          "Tap 1 alone fills a tank in {a} hours. With both taps open the tank fills in {c} hours (figure). How many hours does tap 2 alone need?",
          "Hahn 1 allein füllt einen Tank in {a} Stunden. Beide Hähne zusammen füllen ihn in {c} Stunden (Abbildung). Wie viele Stunden braucht Hahn 2 allein?"),
        S(["Bir saatte doldurulan kısımlar toplanır: 1/{a} + 1/b = 1/{c}.", "1/b = 1/{c} − 1/{a} = {=a-c}/{=a*c}.", "b = {=a*c}/{=a-c} = {x} saat."],
          ["Add the parts filled per hour: 1/{a} + 1/b = 1/{c}.", "1/b = 1/{c} − 1/{a} = {=a-c}/{=a*c}.", "b = {=a*c}/{=a-c} = {x} hours."],
          ["Die Anteile pro Stunde addieren: 1/{a} + 1/b = 1/{c}.", "1/b = 1/{c} − 1/{a} = {=a-c}/{=a*c}.", "b = {=a*c}/{=a-c} = {x} Stunden."]), { unit: "h" }),
      K({ i: { min: 2, max: 10 }, j: { min: 1, max: 2 }, n: { min: 1, max: 5 }, p: "5 * i", k: "pick(j, 1, 5)", P: "n * p * (p - k) / k", x: "p", d1: "p - k", d2: "P / p", d3: "p + k", d4: "n * p" }, ["k < p", "P % 1 == 0", "P <= 2000", "d2 % 1 == 0"],
        T("Bir okul kulübü defter almak için {P} TL harcıyor. Defterin tanesi {k} TL daha ucuz olsaydı aynı parayla {n} defter fazla alınabilecekti (şekil). Bir defter kaç TL'dir?",
          "A school club spends {P} TL on notebooks. If each were {k} TL cheaper, the same money would buy {n} more (figure). How much does one notebook cost, in TL?",
          "Ein Schulclub gibt {P} TL für Hefte aus. Wäre jedes {k} TL billiger, bekäme man {n} Hefte mehr (Abbildung). Wie viel TL kostet ein Heft?"),
        S(["Defter sayısı = para / fiyat: {P}/(p − {k}) − {P}/p = {n}.", "{P} · {k} = {n} · p · (p − {k}) ⇒ p² − {k}p − {=P*k/n} = 0.", "Pozitif kök p = {x} TL."],
          ["Number of notebooks = money / price: {P}/(p − {k}) − {P}/p = {n}.", "{P} · {k} = {n} · p · (p − {k}) ⇒ p² − {k}p − {=P*k/n} = 0.", "Positive root p = {x} TL."],
          ["Anzahl = Geld / Preis: {P}/(p − {k}) − {P}/p = {n}.", "{P} · {k} = {n} · p · (p − {k}) ⇒ p² − {k}p − {=P*k/n} = 0.", "Positive Lösung p = {x} TL."]), { unit: "TL" }),
      K({ j: { min: 1, max: 4 }, A: "pick(j, 40, 60, 80, 100)", B: { min: 1, max: 10 }, i: { min: 1, max: 9 }, V: "A * i / 10", x: "V * B / (A - V)", d1: "B", d2: "A - V", d3: "x + B", d4: "V" }, ["(V * B) % (A - V) == 0", "V % 1 == 0", "x <= 90"],
        T("Bir ilacın kandaki derişimi t saat sonra C(t) = {A}t / (t + {B}) mg/L ile modelleniyor (şekil). Derişim kaç saat sonra {V} mg/L olur?",
          "A drug's blood concentration after t hours is modelled by C(t) = {A}t / (t + {B}) mg/L (figure). After how many hours is it {V} mg/L?",
          "Die Konzentration eines Medikaments im Blut nach t Stunden ist C(t) = {A}t / (t + {B}) mg/L (Abbildung). Nach wie vielen Stunden beträgt sie {V} mg/L?"),
        S(["{A}t / (t + {B}) = {V} ⇒ {A}t = {V}t + {=V*B}.", "{=A-V}t = {=V*B}.", "t = {x} saat."],
          ["{A}t / (t + {B}) = {V} ⇒ {A}t = {V}t + {=V*B}.", "{=A-V}t = {=V*B}.", "t = {x} hours."],
          ["{A}t / (t + {B}) = {V} ⇒ {A}t = {V}t + {=V*B}.", "{=A-V}t = {=V*B}.", "t = {x} Stunden."]), { unit: "h" }),
      K({ j: { min: 1, max: 6 }, v: "pick(j, 12, 10, 15, 9, 14, 20)", w: "pick(j, 4, 2, 5, 3, 6, 5)", d: "pick(j, 32, 24, 40, 24, 40, 75)", T: "pick(j, 6, 5, 6, 6, 7, 8)", x: "v", d1: "w", d2: "v + w", d3: "v - w", d4: "2 * w + v" }, [],
        T("Bir tekne, akıntı hızı saatte {w} km olan bir nehirde {d} km akıntı yönünde gidip aynı yolu geri dönüyor; gidiş-dönüş {T} saat sürüyor (şekil). Teknenin durgun sudaki hızı saatte kaç km'dir?",
          "A boat goes {d} km downstream on a river whose current is {w} km/h and returns the same way; the round trip takes {T} hours (figure). What is the boat's speed in still water, in km/h?",
          "Ein Boot fährt auf einem Fluss mit {w} km/h Strömung {d} km flussabwärts und zurück; das dauert {T} Stunden (Abbildung). Wie schnell ist es in ruhigem Wasser, in km/h?"),
        S(["Akıntı yönünde hız v + {w}, tersine v − {w}.", "{d}/(v + {w}) + {d}/(v − {w}) = {T}.", "Payda eşitlenip çözülünce pozitif ve {w} sayısından büyük kök v = {x} km/sa."],
          ["Downstream speed v + {w}, upstream v − {w}.", "{d}/(v + {w}) + {d}/(v − {w}) = {T}.", "Clearing denominators, the positive root above {w} is v = {x} km/h."],
          ["Flussabwärts v + {w}, flussaufwärts v − {w}.", "{d}/(v + {w}) + {d}/(v − {w}) = {T}.", "Nach dem Beseitigen der Nenner ist die positive Lösung über {w}: v = {x} km/h."]), { unit: "km/h" }),
    ],
  });

  // ---------- 2) Doğrusal modellerin kesişimi ----------
  add({
    id: "mat-10-dogrusal-kesisim", topic: "mat-problemler", level: 2,
    ...K({ n: { min: 3, max: 15 }, p: { min: 20, max: 80 }, g: { min: 10, max: 60 }, b: { min: 50, max: 400 }, q: "p + g", a: "b + n * g", x: "n", d1: "a - b", d2: "g", d3: "n + 1", d4: "2 * n" }, ["p % 5 == 0", "g % 5 == 0", "b % 10 == 0"],
      T("Ayşe'nin kumbarasında {a} TL var ve her hafta {p} TL ekliyor. Ali'nin kumbarasında {b} TL var ve her hafta {q} TL ekliyor (şekil). Kaç hafta sonra ikisinin parası eşit olur?",
        "Ayşe has {a} TL in her money box and adds {p} TL every week. Ali has {b} TL and adds {q} TL every week (figure). After how many weeks do they have the same amount?",
        "Ayşe hat {a} TL in ihrer Spardose und legt jede Woche {p} TL dazu. Ali hat {b} TL und legt jede Woche {q} TL dazu (Abbildung). Nach wie vielen Wochen haben beide gleich viel?"),
      S(["t hafta sonra: Ayşe {a} + {p}t, Ali {b} + {q}t.", "{a} + {p}t = {b} + {q}t ⇒ {=a-b} = {g}t.", "t = {x} hafta."],
        ["After t weeks: Ayşe {a} + {p}t, Ali {b} + {q}t.", "{a} + {p}t = {b} + {q}t ⇒ {=a-b} = {g}t.", "t = {x} weeks."],
        ["Nach t Wochen: Ayşe {a} + {p}t, Ali {b} + {q}t.", "{a} + {p}t = {b} + {q}t ⇒ {=a-b} = {g}t.", "t = {x} Wochen."])),
    // Kurgular: iki birikimin eşitlendiği hafta, ikinci tarifenin ucuz olduğu en kısa süre, iki mumun eşit boya geldiği an, boşalan ve dolan depoların eşitlendiği an, iki kiralama şirketinin eşit tuttuğu yol
    scenarios: [
      {},
      K({ F: { min: 20, max: 80 }, e: { min: 30, max: 200 }, s: { min: 1, max: 4 }, u: { min: 1, max: 4 }, G: "F + e", r: "s + u", x: "floor(e / u) + 1", d1: "floor(e / u)", d2: "x + 1", d3: "e", d4: "ceil(e / r)" }, ["e % u != 0", "d4 != x"],
        T("Bir telefon şirketinin A tarifesi aylık {F} TL ve dakikası {r} TL, B tarifesi aylık {G} TL ve dakikası {s} TL'dir (şekil). Bir ayda en az kaç tam dakika konuşulursa B tarifesi A tarifesinden ucuz olur?",
          "Plan A of a phone company costs {F} TL a month plus {r} TL a minute; plan B costs {G} TL plus {s} TL a minute (figure). What is the least whole number of minutes in a month for which plan B is cheaper?",
          "Tarif A kostet {F} TL im Monat plus {r} TL pro Minute, Tarif B {G} TL plus {s} TL pro Minute (Abbildung). Ab wie vielen ganzen Minuten im Monat ist Tarif B billiger?"),
        S(["t dakikada A: {F} + {r}t, B: {G} + {s}t.", "B daha ucuz: {G} + {s}t < {F} + {r}t ⇒ {e} < {u}t ⇒ t > {=e/u}.", "En küçük tam sayı t = {x} dakika."],
          ["For t minutes A: {F} + {r}t, B: {G} + {s}t.", "B cheaper: {G} + {s}t < {F} + {r}t ⇒ {e} < {u}t ⇒ t > {=e/u}.", "The least whole t is {x} minutes."],
          ["Bei t Minuten A: {F} + {r}t, B: {G} + {s}t.", "B billiger: {G} + {s}t < {F} + {r}t ⇒ {e} < {u}t ⇒ t > {=e/u}.", "Das kleinste ganze t ist {x} Minuten."])),
      K({ t: { min: 2, max: 8 }, r2: { min: 1, max: 3 }, u: { min: 1, max: 3 }, h2: { min: 10, max: 20 }, r1: "r2 + u", h1: "h2 + u * t", x: "t", d1: "h1 - h2", d2: "u", d3: "t + 1", d4: "floor(h1 / r1)" }, ["h1 <= 40", "d4 != x", "h2 > r2 * t"],
        T("Boyları {h1} cm ve {h2} cm olan iki mum aynı anda yakılıyor. Uzun mum saatte {r1} cm, kısa mum saatte {r2} cm kısalıyor (şekil). Kaç saat sonra iki mumun boyu eşit olur?",
          "Two candles {h1} cm and {h2} cm tall are lit at the same time. The tall one shortens by {r1} cm per hour, the short one by {r2} cm per hour (figure). After how many hours are they equally tall?",
          "Zwei Kerzen von {h1} cm und {h2} cm werden gleichzeitig angezündet. Die lange brennt {r1} cm pro Stunde ab, die kurze {r2} cm (Abbildung). Nach wie vielen Stunden sind beide gleich hoch?"),
        S(["t saat sonra boylar {h1} − {r1}t ve {h2} − {r2}t.", "{h1} − {r1}t = {h2} − {r2}t ⇒ {=h1-h2} = {u}t.", "t = {x} saat."],
          ["After t hours the heights are {h1} − {r1}t and {h2} − {r2}t.", "{h1} − {r1}t = {h2} − {r2}t ⇒ {=h1-h2} = {u}t.", "t = {x} hours."],
          ["Nach t Stunden: {h1} − {r1}t und {h2} − {r2}t.", "{h1} − {r1}t = {h2} − {r2}t ⇒ {=h1-h2} = {u}t.", "t = {x} Stunden."]), { unit: "h" }),
      K({ t: { min: 3, max: 15 }, a: { min: 2, max: 10 }, b: { min: 2, max: 10 }, V2: { min: 20, max: 200 }, V1: "V2 + (a + b) * t", x: "t", d1: "V1 - V2", d2: "a + b", d3: "floor((V1 - V2) / a)", d4: "t + 2" }, ["V1 >= a * t", "a != b", "d3 != x"],
        T("{V1} L su bulunan bir depo dakikada {a} L boşalırken, {V2} L su bulunan ikinci bir depoya dakikada {b} L su ekleniyor (şekil). Kaç dakika sonra iki depodaki su miktarı eşit olur?",
          "A tank with {V1} L of water empties at {a} L per minute while a second tank with {V2} L gains {b} L per minute (figure). After how many minutes do they hold the same amount?",
          "Ein Tank mit {V1} L verliert {a} L pro Minute, während ein zweiter mit {V2} L {b} L pro Minute dazubekommt (Abbildung). Nach wie vielen Minuten enthalten beide gleich viel?"),
        S(["t dakika sonra: {V1} − {a}t ve {V2} + {b}t.", "{V1} − {a}t = {V2} + {b}t ⇒ {=V1-V2} = {=a+b}t.", "t = {x} dakika."],
          ["After t minutes: {V1} − {a}t and {V2} + {b}t.", "{V1} − {a}t = {V2} + {b}t ⇒ {=V1-V2} = {=a+b}t.", "t = {x} minutes."],
          ["Nach t Minuten: {V1} − {a}t und {V2} + {b}t.", "{V1} − {a}t = {V2} + {b}t ⇒ {=V1-V2} = {=a+b}t.", "t = {x} Minuten."]), { unit: "min" }),
      K({ t: { min: 5, max: 40 }, k2: { min: 2, max: 6 }, u: { min: 1, max: 4 }, F1: { min: 300, max: 600 }, k1: "k2 + u", F2: "F1 + u * 10 * t", x: "10 * t", d1: "F2 - F1", d2: "u", d3: "x + 10", d4: "F2 / k2" }, ["F1 % 10 == 0", "d4 % 1 == 0"],
        T("Bir araç kiralama şirketi günlüğüne {F1} TL ve km başına {k1} TL, başka bir şirket günlüğüne {F2} TL ve km başına {k2} TL alıyor (şekil). Bir günde kaç km yol yapılırsa iki şirketin ücreti eşit olur?",
          "One rental company charges {F1} TL a day plus {k1} TL per km, another {F2} TL a day plus {k2} TL per km (figure). For how many km in a day are the two charges equal?",
          "Eine Autovermietung verlangt {F1} TL pro Tag plus {k1} TL je km, eine andere {F2} TL plus {k2} TL je km (Abbildung). Bei wie vielen km am Tag kosten beide gleich viel?"),
        S(["x km için ücretler {F1} + {k1}x ve {F2} + {k2}x.", "{F1} + {k1}x = {F2} + {k2}x ⇒ {u}x = {=F2-F1}.", "x = {x} km."],
          ["For x km the charges are {F1} + {k1}x and {F2} + {k2}x.", "{F1} + {k1}x = {F2} + {k2}x ⇒ {u}x = {=F2-F1}.", "x = {x} km."],
          ["Für x km kostet es {F1} + {k1}x und {F2} + {k2}x.", "{F1} + {k1}x = {F2} + {k2}x ⇒ {u}x = {=F2-F1}.", "x = {x} km."]), { unit: "km" }),
    ],
  });

  // ---------- 3) Karesel eşitsizlikle modellenen problemler ----------
  add({
    id: "mat-10-karesel-esitsizlik", topic: "mat-problemler", level: 3,
    ...K({ t1: { min: 1, max: 3 }, g: { min: 1, max: 4 }, t2: "t1 + g", vv: "5 * (t1 + t2)", H: "5 * t1 * t2", x: "g", d1: "t1", d2: "t2", d3: "t1 + t2", d4: "2 * g" }, ["d4 != d2", "d4 != d3"],
      T("Yerden yukarı fırlatılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + {vv}t metredir (şekil). Top kaç saniye boyunca {H} m'den yüksekte kalır?",
        "A ball thrown upward is h(t) = −5t² + {vv}t metres high after t seconds (figure). For how many seconds is it higher than {H} m?",
        "Ein nach oben geworfener Ball ist nach t Sekunden h(t) = −5t² + {vv}t Meter hoch (Abbildung). Wie viele Sekunden ist er höher als {H} m?"),
      S(["−5t² + {vv}t > {H} ⇒ 5t² − {vv}t + {H} < 0 ⇒ t² − {=t1+t2}t + {=t1*t2} < 0.", "Kökler t = {t1} ve t = {t2}; parabol aşağı açık olduğundan aradaki değerler sağlar.", "{t2} − {t1} = {x} saniye."],
        ["−5t² + {vv}t > {H} ⇒ 5t² − {vv}t + {H} < 0 ⇒ t² − {=t1+t2}t + {=t1*t2} < 0.", "Roots t = {t1} and t = {t2}; the values between them satisfy it.", "{t2} − {t1} = {x} seconds."],
        ["−5t² + {vv}t > {H} ⇒ 5t² − {vv}t + {H} < 0 ⇒ t² − {=t1+t2}t + {=t1*t2} < 0.", "Nullstellen t = {t1} und t = {t2}; dazwischen gilt die Ungleichung.", "{t2} − {t1} = {x} Sekunden."]), { unit: "s" }),
    // Kurgular: topun belirli yükseklik üstünde kaldığı süre, kârın pozitif olduğu tam sayı fiyatlar, alanı en az verilen değer olan dikdörtgen bahçe, kâra geçmek için en az ürün, alanı sınırlı çerçevenin en büyük genişliği
    scenarios: [
      {},
      K({ a: { min: 5, max: 20 }, w: { min: 4, max: 15 }, b: "a + w", x: "b - a - 1", d1: "b - a + 1", d2: "b - a", d3: "a + b", d4: "a * b" }, [],
        T("Bir ürünün fiyatı p TL iken haftalık kâr K(p) = −(p − {a})(p − {b}) bin TL olarak modelleniyor (şekil). Kârın pozitif olduğu kaç farklı tam sayı fiyat vardır?",
          "With the price p TL, the weekly profit of a product is modelled by K(p) = −(p − {a})(p − {b}) thousand TL (figure). For how many whole-number prices is the profit positive?",
          "Beim Preis p TL ist der Wochengewinn eines Produkts K(p) = −(p − {a})(p − {b}) Tausend TL (Abbildung). Für wie viele ganzzahlige Preise ist der Gewinn positiv?"),
        S(["−(p − {a})(p − {b}) > 0 ⇒ (p − {a})(p − {b}) < 0.", "Çarpım negatif olması için p iki kökün arasında: {a} < p < {b}.", "{=a+1}, …, {=b-1}: {x} fiyat."],
          ["−(p − {a})(p − {b}) > 0 ⇒ (p − {a})(p − {b}) < 0.", "A negative product needs p between the roots: {a} < p < {b}.", "{=a+1}, …, {=b-1}: {x} prices."],
          ["−(p − {a})(p − {b}) > 0 ⇒ (p − {a})(p − {b}) < 0.", "Ein negatives Produkt verlangt p zwischen den Nullstellen: {a} < p < {b}.", "{=a+1}, …, {=b-1}: {x} Preise."])),
      K({ r1: { min: 2, max: 10 }, g: { min: 2, max: 12 }, r2: "r1 + g", L: "r1 + r2", A: "r1 * r2", x: "r2 - r1 + 1", d1: "r2 - r1", d2: "r2", d3: "L", d4: "x + 2" }, [],
        T("Dikdörtgen bir bahçenin kısa ve uzun kenarlarının toplamı {L} m'dir ve kenar uzunlukları tam sayıdır. Bir kenar x m olmak üzere bahçenin alanı en az {A} m² isteniyor (şekil). x kaç farklı değer alabilir?",
          "The two side lengths of a rectangular garden add up to {L} m and are whole numbers. With one side x m, the area must be at least {A} m² (figure). How many values can x take?",
          "Die beiden Seitenlängen eines rechteckigen Gartens ergeben zusammen {L} m und sind ganzzahlig. Mit einer Seite x m soll die Fläche mindestens {A} m² sein (Abbildung). Wie viele Werte kann x annehmen?"),
        S(["Alan x · ({L} − x) ≥ {A} ⇒ x² − {L}x + {A} ≤ 0.", "Kökler x = {r1} ve x = {r2}; eşitsizlik aralarında (uçlar dahil) sağlanır.", "{r1} ≤ x ≤ {r2}: {x} değer."],
          ["Area x · ({L} − x) ≥ {A} ⇒ x² − {L}x + {A} ≤ 0.", "Roots x = {r1} and x = {r2}; it holds between them, ends included.", "{r1} ≤ x ≤ {r2}: {x} values."],
          ["Fläche x · ({L} − x) ≥ {A} ⇒ x² − {L}x + {A} ≤ 0.", "Nullstellen x = {r1} und x = {r2}; dazwischen gilt sie, Enden eingeschlossen.", "{r1} ≤ x ≤ {r2}: {x} Werte."])),
      K({ F: { min: 200, max: 3000 }, c: { min: 5, max: 40 }, u: { min: 3, max: 30 }, p: "c + u", x: "ceil(F / u)", d1: "floor(F / u)", d2: "x + 1", d3: "ceil(F / p)", d4: "x + 10" }, ["F % u != 0", "F % 10 == 0"],
        T("Bir atölyenin aylık sabit gideri {F} TL'dir. Bir ürünün üretimi {c} TL'ye mal oluyor ve ürün {p} TL'ye satılıyor (şekil). Atölyenin zarar etmemesi için bir ayda en az kaç ürün satılmalıdır?",
          "A workshop has fixed monthly costs of {F} TL. Each item costs {c} TL to make and sells for {p} TL (figure). What is the least number of items it must sell in a month to avoid a loss?",
          "Eine Werkstatt hat monatliche Fixkosten von {F} TL. Ein Stück kostet {c} TL in der Herstellung und wird für {p} TL verkauft (Abbildung). Wie viele Stücke muss sie im Monat mindestens verkaufen, um keinen Verlust zu machen?"),
        S(["n ürün satılınca kâr {p}n − {c}n − {F} = {u}n − {F}.", "Zarar etmemek için {u}n − {F} ≥ 0 ⇒ n ≥ {=F/u}.", "En küçük tam sayı n = {x}."],
          ["Selling n items gives profit {p}n − {c}n − {F} = {u}n − {F}.", "No loss: {u}n − {F} ≥ 0 ⇒ n ≥ {=F/u}.", "The least whole n is {x}."],
          ["Bei n Stück ist der Gewinn {p}n − {c}n − {F} = {u}n − {F}.", "Kein Verlust: {u}n − {F} ≥ 0 ⇒ n ≥ {=F/u}.", "Das kleinste ganze n ist {x}."])),
      K({ a: { min: 10, max: 40 }, M: { min: 100, max: 900 }, x: "floor((sqrt(a * a + M) - a) / 2)", d1: "x + 1", d2: "floor(M / (4 * a))", d3: "x + 2", d4: "ceil(sqrt(M) / 2)" }, ["x >= 1", "d2 != x", "d4 != x", "M % 10 == 0"],
        T("Kenarı {a} cm olan kare bir fotoğrafın çevresine her yerde aynı genişlikte (w cm) bir çerçeve yapılacak. Çerçevenin alanı en çok {M} cm² olabilir (şekil). w en çok kaç tam santimetre olabilir?",
          "A frame of the same width w cm all round is put around a square photo of side {a} cm. The frame's area may be at most {M} cm² (figure). What is the greatest whole number of cm for w?",
          "Um ein quadratisches Foto mit Seitenlänge {a} cm kommt ein überall gleich breiter Rahmen (w cm). Der Rahmen darf höchstens {M} cm² Fläche haben (Abbildung). Wie viele ganze cm darf w höchstens sein?"),
        S(["Çerçeve alanı ({a} + 2w)² − {a}² = 4w² + {=4*a}w.", "4w² + {=4*a}w ≤ {M}.", "w tam sayıları denenince en büyük w = {x} cm."],
          ["Frame area ({a} + 2w)² − {a}² = 4w² + {=4*a}w.", "4w² + {=4*a}w ≤ {M}.", "Trying whole values, the greatest w is {x} cm."],
          ["Rahmenfläche ({a} + 2w)² − {a}² = 4w² + {=4*a}w.", "4w² + {=4*a}w ≤ {M}.", "Ganze Werte probieren: größtes w = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
