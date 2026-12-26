// MATEMATİK · 10. sınıf: ters fonksiyon, rasyonel denklem modelleri ve parabol modeliyle açık uçlu soru (şekilli) (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-ters-rasyonel-acik.js değerleri ikiye bölerek ve tarayarak
// bağımsız olarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const L3 = T;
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
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
    const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer; P(x, y) ekran noktası verir
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = 36, y0 = 24, w = 248, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    if (!o.eksensiz) s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 10, y0 - 8, "y", { size: 11 }));
    const egri = (fn, a, b, cls) => { const p = []; for (let i = 0; i <= 60; i++) { const x = a + ((b - a) * i) / 60; p.push([X(x), Y(fn(x))]); } return f.polyline(p, cls || "plot"); };
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  const nokta = (f, s, p) => s.add(f.circle(p[0], p[1], 4, "dot"));

  const SEKIL = {
    "mat-10-ters-fonksiyon": [
      (v, f) => {
        const s = f.svg(320, 220);
        [[80, v.p, L(f, "donma", "freezing", "Gefrieren")], [200, v.q, L(f, "kaynama", "boiling", "Sieden")]].forEach(([x, val, ad], i) => {
          s.add(f.rect(x - 6, 30, 12, 130, "ln"), f.circle(x, 172, 13, "liq2"), f.circle(x, 172, 13, "ln"), f.rect(x - 6, i ? 46 : 138, 12, i ? 118 : 26, "liq2"), et(f, x, 14, ad), et(f, x + 14, i ? 46 : 138, val + " °X", { a: "start" }), et(f, x - 14, i ? 46 : 138, i ? "100 °C" : "0 °C", { a: "end", size: 11 }));
        });
        s.add(et(f, 160, 208, L(f, "okunan: " + v.r + " °X", "reading: " + v.r + " °X", "Ablesung: " + v.r + " °X"), { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 238), fx = (x) => v.y0 + v.s1 * Math.min(x, 2) + v.s2 * Math.max(0, Math.min(x - 2, 2)) + v.s3 * Math.max(0, x - 4), top = fx(6), X = (x) => 48 + x * 40, Y = (y) => 206 - y * (174 / (top + 1));
        for (let x = 1; x <= 6; x++) s.add(f.line(X(x), Y(0), X(x), Y(top), "dash"), f.text(X(x), 220, String(x), { size: 11 }));
        for (let y = 1; y <= top; y++) s.add(f.line(X(0), Y(y), X(6), Y(y), "dash"), f.text(40, Y(y), String(y), { size: 10, a: "end" }));
        s.add(f.arrow(X(0), Y(0), 308, Y(0), "ln"), f.arrow(X(0), Y(0), X(0), 14, "ln"), f.text(310, Y(0) + 13, "x", { size: 11 }), f.text(56, 12, "y", { size: 11 }), f.polyline([0, 2, 4, 6].map((x) => [X(x), Y(fx(x))]), "plot"));
        [0, 2, 4, 6].forEach((x) => s.add(f.circle(X(x), Y(fx(x)), 3, "dot")));
        s.add(et(f, X(6) + 8, Y(top), "f", { a: "start" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 150), kut = (x, w, ad, t) => s.add(f.rect(x, 40, w, 62, "liq"), f.rect(x, 40, w, 62, "ln"), et(f, x + w / 2, 58, ad, { size: 13 }), f.text(x + w / 2, 82, t, { size: 11 }));
        kut(52, 78, "f", v.a + "x − " + v.b);
        kut(186, 78, "g", L(f, "kare al", "square", "quadrieren"));
        s.add(f.arrow(12, 71, 50, 71, "ln thick"), f.arrow(132, 71, 184, 71, "ln thick"), f.arrow(266, 71, 306, 71, "ln thick"), et(f, 20, 55, "x = ?"), et(f, 296, 55, String(v.y)), et(f, 160, 128, L(f, "çıkan sayı: " + v.y + ", x pozitif", "output " + v.y + ", x positive", "Ausgabe " + v.y + ", x positiv"), { size: 11 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 214), X = (x) => 160 + x * 14, Y = (y) => 110 - y * 6, fn = (x) => (v.a * x + v.b) / (x - v.c);
        s.add(f.arrow(16, Y(0), 308, Y(0), "thin"), f.arrow(X(0), 206, X(0), 12, "thin"), f.text(308, Y(0) + 12, "x", { size: 11 }), f.text(X(0) - 9, 16, "y", { size: 11 }));
        [[-10, v.c - 0.1], [v.c + 0.1, 10]].forEach(([u, w]) => { const p = []; for (let i = 0; i <= 80; i++) { const x = u + ((w - u) * i) / 80, y = fn(x); if (Math.abs(y) <= 15) p.push([X(x), Y(y)]); } if (p.length > 1) s.add(f.polyline(p, "plot")); });
        s.add(f.line(X(v.c), 14, X(v.c), 206, "dash"), f.line(16, Y(v.a), 304, Y(v.a), "dash"), et(f, X(v.c) + 4, 200, "x = " + v.c, { a: "start", size: 11 }), et(f, 18, Y(v.a) - 10, "y = " + v.a, { a: "start", size: 11 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), k = 150 / v.H, taban = 178, ust = taban - v.H * k;
        s.add(f.rect(40, ust, 44, v.H * k, "liq3"), f.rect(40, ust, 44, v.H * k, "ln"), f.line(16, taban, 304, taban, "ln thick"), f.circle(110, ust, 8, "dot"), f.arrow(110, ust + 12, 110, ust + 46, "ln"));
        s.add(f.line(96, taban - v.h0 * k, 244, taban - v.h0 * k, "dash"), et(f, 250, taban - v.h0 * k - 9, "h = " + v.h0 + " m", { a: "start" }), et(f, 128, ust, L(f, "t = 0", "t = 0", "t = 0"), { a: "start" }), et(f, 62, ust - 12, v.H + " m"), et(f, 160, 198, "h(t) = " + v.H + " − 5t²", { size: 13 }));
        return s;
      },
    ],
    "mat-10-rasyonel-denklem": [
      (v, f) => {
        const s = f.svg(320, 200);
        s.add(f.rect(70, 82, 180, 88, "ln"), et(f, 160, 130, L(f, "boş havuz", "empty pool", "leeres Becken"), { size: 12 }));
        [[104, "A", "x"], [216, "B", "x + " + v.k]].forEach(([x, ad, t]) => s.add(f.line(x - 30, 34, x, 34, "ln thick"), f.line(x, 34, x, 52, "ln thick"), f.line(x, 56, x, 76, "dash"), et(f, x - 12, 18, ad + ": " + t + L(f, " saat", " h", " h"))));
        s.add(et(f, 160, 188, L(f, "ikisi birlikte: " + v.T + " saat", "both together: " + v.T + " h", "beide zusammen: " + v.T + " h"), { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 190);
        s.add(f.rect(16, 60, 288, 60, "liq"), f.line(16, 60, 304, 60, "ln"), f.line(16, 120, 304, 120, "ln"), f.circle(30, 90, 6, "dot"), f.circle(290, 90, 6, "dot"), et(f, 30, 45, "A"), et(f, 290, 45, "B"), f.arrow(130, 108, 194, 108, "ln"), et(f, 162, 92, L(f, "akıntı", "current", "Strömung"), { size: 11 }));
        s.add(f.dimH(30, 290, 140, v.D + " km"), et(f, 160, 168, L(f, "durgun suda " + v.v + " km/sa, gidiş-dönüş " + f.n(v.t) + " saat", "still water " + v.v + " km/h, round trip " + f.n(v.t) + " h", "stilles Wasser " + v.v + " km/h, hin und zurück " + f.n(v.t) + " h"), { size: 11 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 214), X = (x) => 52 + (x / (v.x * 2.2)) * 240, Y = (c) => 180 - (c / (v.p * 1.15)) * 150, p = [];
        for (let i = 0; i <= 60; i++) { const x = (v.x * 2.2 * i) / 60; p.push([X(x), Y((v.p * v.m) / (v.m + x))]); }
        s.add(f.arrow(52, 180, 308, 180, "ln"), f.arrow(52, 180, 52, 14, "ln"), f.polyline(p, "plot"), f.circle(X(0), Y(v.p), 3.5, "dot"), f.text(44, Y(v.p), "%" + v.p, { size: 11, a: "end" }), f.line(52, Y(v.q), 292, Y(v.q), "dash"), f.text(44, Y(v.q), "%" + v.q, { size: 11, a: "end" }));
        s.add(et(f, 180, 200, L(f, "eklenen su (g)", "water added (g)", "zugegebenes Wasser (g)"), { size: 11 }), et(f, 62, 16, L(f, "derişim", "concentration", "Konzentration"), { a: "start", size: 11 }), et(f, 300, 40, L(f, "başta " + v.m + " g", "start: " + v.m + " g", "Anfang: " + v.m + " g"), { a: "end", size: 12 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 170);
        s.add(f.line(30, 70, 290, 70, "ln thick"), f.circle(30, 70, 6, "dot"), f.circle(290, 70, 6, "dot"), f.arrow(90, 52, 230, 52, "ln"), f.arrow(230, 90, 90, 90, "ln"));
        s.add(et(f, 160, 36, L(f, "gidiş: v km/sa", "out: v km/h", "Hinweg: v km/h")), et(f, 160, 108, L(f, "dönüş: v + " + v.k + " km/sa", "back: v + " + v.k + " km/h", "Rückweg: v + " + v.k + " km/h")), et(f, 160, 146, L(f, "ortalama hız: " + v.V + " km/sa", "average speed: " + v.V + " km/h", "Durchschnitt: " + v.V + " km/h"), { size: 13 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180), bas = (x, y, cls) => s.add(f.circle(x, y, 6, cls || "liq2"), f.circle(x, y, 6, "ln"), f.line(x, y + 6, x, y + 22, "ln"), f.line(x - 8, y + 12, x + 8, y + 12, "ln"));
        for (let i = 0; i < 4; i++) bas(30 + i * 22, 40);
        for (let i = 0; i < v.mm; i++) bas(178 + (i % 5) * 24, v.mm > 5 ? 36 + Math.floor(i / 5) * 28 : 40, "dash");
        s.add(f.text(122, 48, "…", { size: 16 }), et(f, 72, 20, L(f, "ilk grup (n kişi)", "first group (n)", "erste Gruppe (n)")), et(f, 232, 14, L(f, "sonradan " + v.mm + " kişi", v.mm + " more join", v.mm + " kommen dazu")), f.rect(70, 92, 180, 54, "liq"), f.rect(70, 92, 180, 54, "ln"), et(f, 160, 110, L(f, "toplam " + v.C + " TL", "total " + v.C + " TL", "insgesamt " + v.C + " TL"), { size: 13 }), et(f, 160, 130, L(f, "kişi başı " + v.dd + " TL azalır", "share drops by " + v.dd + " TL", "Anteil sinkt um " + v.dd + " TL"), { size: 11 }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const birim = (tr, en, de) => ({ unit: { tr, en, de } });

  // ---------- 7) Ters fonksiyon ----------
  add({
    id: "mat-10-ters-fonksiyon", topic: "mat-fonksiyon", level: 2,
    ...K({ p: { values: [-10, 10, 20, 30, 40] }, D: { values: [50, 150, 200] }, c: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90] }, q: "p + D", r: "p + c * D / 100", x: "c", d1: "r - p", d2: "r * 100 / q", d3: "(r - p) * D / 100", d4: "(r + p) * 100 / D" }, ["r != 0"],
      T("Doğrusal bölmeli bir X termometresinde suyun donma sıcaklığı {p} °X, kaynama sıcaklığı {q} °X'tir. Celsius sıcaklığını X ölçeğine çeviren f fonksiyonuna göre f⁻¹({r}) kaç °C'tur?",
        "On a linear thermometer X water freezes at {p} °X and boils at {q} °X. For the function f that converts Celsius to X, what is f⁻¹({r}) in °C?",
        "Auf einem linearen Thermometer X gefriert Wasser bei {p} °X und siedet bei {q} °X. f rechnet Celsius in X um. Wie viel °C ist f⁻¹({r})?"),
      S(["f(C) = {p} + ({=q-p} / 100) · C.", "f⁻¹({r}) için {p} + {=D/100:2} · C = {r} denklemi çözülür.", "C = ({r} − ({p})) · 100 / {D} = {x} °C."],
        ["f(C) = {p} + ({=q-p} / 100) · C.", "For f⁻¹({r}) solve {p} + {=D/100:2} · C = {r}.", "C = ({r} − ({p})) · 100 / {D} = {x} °C."],
        ["f(C) = {p} + ({=q-p} / 100) · C.", "Für f⁻¹({r}) löst man {p} + {=D/100:2} · C = {r}.", "C = ({r} − ({p})) · 100 / {D} = {x} °C."]), birim("°C", "°C", "°C")),
    scenarios: [
      {},
      K({ y0: { min: 0, max: 2 }, s1: { min: 1, max: 2 }, s2: { min: 1, max: 2 }, s3: { min: 1, max: 2 }, x1: { values: [1, 3, 5] }, x2: { values: [2, 3, 4, 5, 6] }, a: "y0 + s1 * min(x1, 2) + s2 * max(0, min(x1 - 2, 2)) + s3 * max(0, x1 - 4)", b: "y0 + s1 * min(x2, 2) + s2 * max(0, min(x2 - 2, 2)) + s3 * max(0, x2 - 4)", x: "x1 + x2", d1: "a + b", d2: "x2", d3: "abs(x2 - x1)", d4: "x1 * x2" }, ["x1 != x2", "max(max(s1, s2), s3) != min(min(s1, s2), s3)"],
        T("Şekilde [0, 6] aralığında tanımlı, artan f fonksiyonunun grafiği verilmiştir. f⁻¹({a}) + f⁻¹({b}) toplamı kaçtır?",
          "The graph shows an increasing function f on [0, 6]. What is f⁻¹({a}) + f⁻¹({b})?",
          "Die Abbildung zeigt eine wachsende Funktion f auf [0, 6]. Wie groß ist f⁻¹({a}) + f⁻¹({b})?"),
        S(["f⁻¹({a}): grafikte y = {a} olan noktanın apsisi {x1}.", "f⁻¹({b}): y = {b} olan noktanın apsisi {x2}.", "Toplam {x1} + {x2} = {x}."],
          ["f⁻¹({a}): the x-value where y = {a} is {x1}.", "f⁻¹({b}): the x-value where y = {b} is {x2}.", "Sum {x1} + {x2} = {x}."],
          ["f⁻¹({a}): der x-Wert mit y = {a} ist {x1}.", "f⁻¹({b}): der x-Wert mit y = {b} ist {x2}.", "Summe {x1} + {x2} = {x}."])),
      K({ a: { min: 2, max: 6 }, c: { min: 1, max: 5 }, x0: { min: 3, max: 15 }, b: "a * c", s: "a * (x0 - c)", y: "s * s", x: "x0", d1: "(s - b) / a", d2: "s / a + b", d3: "(y + b) / a", d4: "s + b" }, ["x0 > 2 * c"],
        T("f makinesi girdiyi {a} ile çarpıp {b} çıkarıyor, g makinesi ise gelen sayının karesini alıyor (şekil). f ve g art arda çalışınca {y} çıktığına ve f'ye giren x sayısı ile f'nin çıktısı pozitif olduğuna göre x kaçtır?",
          "Machine f multiplies its input by {a} and subtracts {b}; machine g squares what it receives (figure). The output of g after f is {y}, and both x and the output of f are positive. What is x?",
          "Maschine f multipliziert die Eingabe mit {a} und subtrahiert {b}; Maschine g quadriert (Abbildung). Nach f und g kommt {y} heraus, x und die Ausgabe von f sind positiv. Wie groß ist x?"),
        S(["g'nin tersi kök alır: f'nin çıktısı √{y} = {s}.", "f'nin tersi: {b} eklenip {a} sayısına bölünür.", "x = ({s} + {b}) / {a} = {x}."],
          ["The inverse of g takes the root: the output of f is √{y} = {s}.", "The inverse of f adds {b} and divides by {a}.", "x = ({s} + {b}) / {a} = {x}."],
          ["Die Umkehrung von g zieht die Wurzel: f liefert √{y} = {s}.", "Die Umkehrung von f addiert {b} und teilt durch {a}.", "x = ({s} + {b}) / {a} = {x}."])),
      K({ a: { min: 2, max: 7 }, b: { min: 1, max: 9 }, c: { min: 1, max: 6 }, x: "c + b", d1: "a + b", d2: "a + c", d3: "abs(b - c)", d4: "c * b" }, [],
        T("f(x) = ({a}x + {b}) / (x − {c}) fonksiyonunun tersi f⁻¹(x) = (mx + n) / (x − {a}) biçimindedir (şekil). m + n kaçtır?",
          "The inverse of f(x) = ({a}x + {b}) / (x − {c}) has the form f⁻¹(x) = (mx + n) / (x − {a}) (figure). What is m + n?",
          "Die Umkehrung von f(x) = ({a}x + {b}) / (x − {c}) hat die Form f⁻¹(x) = (mx + n) / (x − {a}) (Abbildung). Wie groß ist m + n?"),
        S(["y = ({a}x + {b}) / (x − {c}) yazılır: y(x − {c}) = {a}x + {b}.", "x(y − {a}) = {c}y + {b}, yani f⁻¹(x) = ({c}x + {b}) / (x − {a}).", "m + n = {c} + {b} = {x}."],
          ["Write y = ({a}x + {b}) / (x − {c}): y(x − {c}) = {a}x + {b}.", "x(y − {a}) = {c}y + {b}, so f⁻¹(x) = ({c}x + {b}) / (x − {a}).", "m + n = {c} + {b} = {x}."],
          ["Ansatz y = ({a}x + {b}) / (x − {c}): y(x − {c}) = {a}x + {b}.", "x(y − {a}) = {c}y + {b}, also f⁻¹(x) = ({c}x + {b}) / (x − {a}).", "m + n = {c} + {b} = {x}."])),
      K({ tt: { min: 2, max: 6 }, h0: { values: [5, 10, 15, 20, 25, 30, 35, 40] }, H: "5 * tt * tt + h0", x: "tt", d1: "tt * tt", d2: "sqrt(H / 5)", d3: "(H - h0) / 10", d4: "sqrt((H + h0) / 5)" }, [],
        T("{H} m yükseklikten bırakılan bir cismin t saniye sonraki yerden yüksekliği h(t) = {H} − 5t² (t ≥ 0) fonksiyonuyla veriliyor. h⁻¹({h0}) kaçtır?",
          "An object dropped from {H} m has height h(t) = {H} − 5t² (t ≥ 0) after t seconds. What is h⁻¹({h0})?",
          "Ein aus {H} m Höhe fallen gelassener Körper hat nach t Sekunden die Höhe h(t) = {H} − 5t² (t ≥ 0). Wie groß ist h⁻¹({h0})?"),
        S(["h⁻¹({h0}), yüksekliğin {h0} m olduğu andır: {H} − 5t² = {h0}.", "t² = ({H} − {h0}) / 5 = {=(H-h0)/5}.", "t ≥ 0 olduğundan t = {x} s."],
          ["h⁻¹({h0}) is the instant at which the height is {h0} m: {H} − 5t² = {h0}.", "t² = ({H} − {h0}) / 5 = {=(H-h0)/5}.", "Since t ≥ 0, t = {x} s."],
          ["h⁻¹({h0}) ist der Zeitpunkt mit der Höhe {h0} m: {H} − 5t² = {h0}.", "t² = ({H} − {h0}) / 5 = {=(H-h0)/5}.", "Wegen t ≥ 0 ist t = {x} s."]), { ...birim("s", "s", "s"), decimals: 2 }),
    ],
  });

  // ---------- 8) Rasyonel denklem modelleri ----------
  add({
    id: "mat-10-rasyonel-denklem", topic: "mat-fonksiyon", level: 3,
    ...K({ i: { min: 1, max: 9 }, c: { min: 1, max: 8 }, x: "c * pick(i, 3, 4, 5, 6, 10, 7, 8, 9, 21)", k: "c * pick(i, 3, 8, 15, 24, 5, 35, 48, 63, 7)", T: "c * pick(i, 2, 3, 4, 5, 6, 6, 7, 8, 12)", d1: "x + k", d2: "2 * T", d3: "T + k", d4: "k / 2 + T" }, ["x <= 45", "x + k <= 100"],
      T("A musluğu boş bir havuzu tek başına B musluğundan {k} saat daha kısa sürede dolduruyor. İki musluk birlikte açılınca havuz {T} saatte doluyor. A musluğu havuzu tek başına kaç saatte doldurur?",
        "Tap A fills an empty pool {k} hours faster than tap B. With both open the pool fills in {T} hours. How many hours does tap A need alone?",
        "Hahn A füllt ein leeres Becken allein um {k} Stunden schneller als Hahn B. Zusammen füllen sie es in {T} Stunden. Wie viele Stunden braucht Hahn A allein?"),
      S(["A için x saat: 1/x + 1/(x + {k}) = 1/{T}.", "x² + ({k} − 2 · {T})x − {T} · {k} = 0 denklemi elde edilir.", "Pozitif kök x = {x} saat."],
        ["With x hours for A: 1/x + 1/(x + {k}) = 1/{T}.", "This gives x² + ({k} − 2 · {T})x − {T} · {k} = 0.", "The positive root is x = {x} hours."],
        ["Mit x Stunden für A: 1/x + 1/(x + {k}) = 1/{T}.", "Daraus folgt x² + ({k} − 2 · {T})x − {T} · {k} = 0.", "Die positive Lösung ist x = {x} Stunden."]), birim("saat", "h", "h")),
    scenarios: [
      {},
      K({ v: { min: 8, max: 30 }, c: { min: 1, max: 8 }, D: { values: [12, 15, 18, 20, 24, 30, 36, 40, 45, 48, 60, 72] }, t: "2 * D * v / (v * v - c * c)", x: "c", d1: "2 * D / t", d2: "v - c", d3: "v + c", d4: "c * c" }, ["2 * c < v", "abs(4 * t - round(4 * t)) < 0.000001", "t >= 1", "t <= 10"],
        T("Durgun suda hızı {v} km/sa olan bir tekne, A iskelesinden {D} km uzaktaki B iskelesine akıntı yönünde gidip hemen aynı yoldan dönüyor. Gidiş-dönüş toplam {t} saat sürdüğüne göre akıntının hızı kaç km/sa'tir?",
          "A boat with speed {v} km/h in still water goes downstream from pier A to pier B {D} km away and returns at once. The round trip takes {t} hours. What is the speed of the current in km/h?",
          "Ein Boot fährt in stillem Wasser {v} km/h, fährt flussabwärts von A zum {D} km entfernten B und sofort zurück. Hin und zurück dauern {t} Stunden. Wie schnell ist die Strömung in km/h?"),
        S(["Akıntı c: {D}/({v} + c) + {D}/({v} − c) = {t}.", "Paydalar eşitlenince 2 · {D} · {v} = {t} · ({v}² − c²).", "c² = {=c*c} olduğundan c = {x} km/sa."],
          ["With current c: {D}/({v} + c) + {D}/({v} − c) = {t}.", "Clearing denominators: 2 · {D} · {v} = {t} · ({v}² − c²).", "Then c² = {=c*c}, so c = {x} km/h."],
          ["Mit der Strömung c: {D}/({v} + c) + {D}/({v} − c) = {t}.", "Nenner beseitigen: 2 · {D} · {v} = {t} · ({v}² − c²).", "Also c² = {=c*c} und c = {x} km/h."]), birim("km/sa", "km/h", "km/h")),
      K({ m: { values: [100, 150, 200, 250, 300, 400, 500, 600] }, p: { values: [12, 15, 18, 20, 24, 25, 30, 36] }, q: { values: [3, 4, 5, 6, 8, 9, 10, 12, 15] }, x: "m * (p - q) / q", d1: "m * (p - q) / p", d2: "m * p / q", d3: "m * (p - q) / 100", d4: "m * q / (p - q)" }, ["q < p", "x == round(x)", "x <= 1500"],
        T("Kütlesi {m} g olan, %{p} tuz içeren tuzlu suya su eklenerek tuz oranı %{q} yapılmak isteniyor. Kaç gram su eklenmelidir?",
          "Water is added to {m} g of salt water containing {p}% salt until the salt content is {q}%. How many grams of water must be added?",
          "Zu {m} g Salzwasser mit {p} % Salz wird Wasser gegeben, bis der Salzgehalt {q} % beträgt. Wie viele Gramm Wasser sind nötig?"),
        S(["Tuz miktarı {m} · {p}/100 = {=m*p/100:2} g ve değişmez.", "{=m*p/100:2} / ({m} + x) = {q}/100 denklemi kurulur.", "x = {m} · ({p} − {q}) / {q} = {x} g."],
          ["The salt {m} · {p}/100 = {=m*p/100:2} g stays the same.", "Set up {=m*p/100:2} / ({m} + x) = {q}/100.", "x = {m} · ({p} − {q}) / {q} = {x} g."],
          ["Die Salzmenge {m} · {p}/100 = {=m*p/100:2} g bleibt gleich.", "Ansatz {=m*p/100:2} / ({m} + x) = {q}/100.", "x = {m} · ({p} − {q}) / {q} = {x} g."]), birim("g", "g", "g")),
      K({ v: { values: [12, 15, 18, 20, 24, 30, 36, 40, 45, 50, 54, 60, 63, 70, 72, 75, 80, 84, 90] }, k: { values: [6, 8, 9, 10, 12, 15, 18, 20, 24, 28, 30, 36, 40, 45, 60, 72, 90] }, V: "2 * v * (v + k) / (2 * v + k)", x: "v", d1: "V - k / 2", d2: "v + k", d3: "V", d4: "V + k / 2" }, ["V == round(V)"],
        T("Bir araç A'dan B'ye sabit v km/sa hızla gidiyor, aynı yoldan {k} km/sa daha hızlı dönüyor. Gidiş-dönüşün ortalama hızı {V} km/sa olduğuna göre v kaçtır?",
          "A car drives from A to B at a constant v km/h and returns by the same road {k} km/h faster. The average speed of the round trip is {V} km/h. What is v?",
          "Ein Auto fährt mit konstant v km/h von A nach B und auf demselben Weg {k} km/h schneller zurück. Die Durchschnittsgeschwindigkeit ist {V} km/h. Wie groß ist v?"),
        S(["Ortalama hız = toplam yol / toplam süre: 2 / (1/v + 1/(v + {k})) = {V}.", "2v(v + {k}) = {V}(2v + {k}) denklemi çözülür.", "Pozitif kök v = {x} km/sa."],
          ["Average speed = total distance / total time: 2 / (1/v + 1/(v + {k})) = {V}.", "Solve 2v(v + {k}) = {V}(2v + {k}).", "The positive root is v = {x} km/h."],
          ["Durchschnitt = Gesamtweg / Gesamtzeit: 2 / (1/v + 1/(v + {k})) = {V}.", "Man löst 2v(v + {k}) = {V}(2v + {k}).", "Die positive Lösung ist v = {x} km/h."]), birim("km/sa", "km/h", "km/h")),
      K({ n: { min: 4, max: 30 }, mm: { min: 2, max: 10 }, dd: { values: [5, 10, 15, 20, 25, 30, 40, 50] }, C: "dd * n * (n + mm) / mm", x: "n", d1: "n + mm", d2: "mm * dd", d3: "n - mm", d4: "floor(C / (dd * mm))" }, ["C == round(C)", "C <= 12000", "n > mm"],
        T("Bir grup, {C} TL tutan bir gezinin ücretini eşit paylaşacaktır. Gruba {mm} kişi daha katılınca kişi başı ödeme {dd} TL azalıyor. Başlangıçta grupta kaç kişi vardır?",
          "A group shares the {C} TL cost of a trip equally. When {mm} more people join, each share drops by {dd} TL. How many people were in the group at first?",
          "Eine Gruppe teilt die Kosten eines Ausflugs von {C} TL gleichmäßig. Kommen {mm} Personen dazu, zahlt jeder {dd} TL weniger. Wie viele waren es am Anfang?"),
        S(["Başta n kişi: {C}/n − {C}/(n + {mm}) = {dd}.", "n(n + {mm}) = {C} · {mm} / {dd} = {=C*mm/dd}.", "Pozitif kök n = {x}."],
          ["With n people: {C}/n − {C}/(n + {mm}) = {dd}.", "n(n + {mm}) = {C} · {mm} / {dd} = {=C*mm/dd}.", "The positive root is n = {x}."],
          ["Mit n Personen: {C}/n − {C}/(n + {mm}) = {dd}.", "n(n + {mm}) = {C} · {mm} / {dd} = {=C*mm/dd}.", "Die positive Lösung ist n = {x}."])),
    ],
  });
  // ---------- 9) Açık uçlu: parabol modeli ----------
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const num = (unit, answer, text, solution, decimals, partial) => ({ kind: "number", points: 2, unit, answer, decimals, text, solution, partial });
  const acik = (text, model, rubric) => ({ kind: "text", text, model, rubric: rubric.map((r) => ({ points: 1, text: r })) });
  const onek = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);

  const grafikY = (f, s, x0, x1, fn, ox, oy, kx, ky, cls) => { const p = []; for (let i = 0; i <= 60; i++) { const x = x0 + ((x1 - x0) * i) / 60; p.push([ox + x * kx, oy - fn(x) * ky]); } s.add(f.polyline(p, cls || "dash")); };
  const YSEKIL = [
    (v, f) => {
      const s = f.svg(320, 222), k = 46, oy = 186, ox = 34;
      s.add(f.line(14, oy, 306, oy, "ln thick"));
      grafikY(f, s, 0, 0.62 * v.L, (x) => v.y0 + v.b * x - (x * x) / v.c, ox, oy, k, 34);
      const hx = ox + v.L * k, hy = oy - 3.05 * 34;
      s.add(f.line(hx + 14, oy, hx + 14, hy - 26, "ln thick"), f.line(hx - 10, hy, hx + 14, hy, "ln thick"), f.rect(hx + 14, hy - 30, 6, 34, "dot"), f.circle(ox, oy - v.y0 * 34, 8, "liq2"), f.circle(ox, oy - v.y0 * 34, 8, "ln"), f.line(ox, oy, ox, oy - v.y0 * 34 + 8, "ln"));
      s.add(f.dimH(ox, hx, oy + 24, f.n(v.L) + " m"), et(f, hx - 4, hy + 16, "3,05 m", { a: "end", size: 11 }), et(f, 8, 14, "y = " + f.n(v.y0) + " + " + (v.b === 1 ? "" : f.n(v.b)) + "x − x²/" + v.c, { a: "start" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 196), R = v.s * v.p, top = (v.s * v.s * v.p) / 4, k = Math.min(264 / R, 130 / top), oy = 160, ox = 160 - (R * k) / 2;
      s.add(f.rect(14, oy, 292, 14, "liq"), f.line(14, oy, 306, oy, "ln"), f.rect(ox - 6, oy - 10, 12, 10, "liq3"), f.rect(ox - 6, oy - 10, 12, 10, "ln"));
      grafikY(f, s, 0, R, (x) => v.s * x - (x * x) / v.p, ox, oy, k, k);
      s.add(et(f, ox, oy + 26, L(f, "fıskiye", "nozzle", "Düse"), { size: 11 }), et(f, 312, 16, "y = " + (v.s === 1 ? "" : f.n(v.s)) + "x − x²/" + v.p, { a: "end" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 210), k = Math.min(132 / v.w, 130 / v.H), oy = 168, X = (x) => 160 + x * k, p = [];
      for (let i = 0; i <= 60; i++) { const x = -v.w + (2 * v.w * i) / 60; p.push([X(x), oy - (v.H - v.a * x * x) * k]); }
      s.add(f.rect(14, oy, 292, 16, "liq"), f.line(14, oy, 306, oy, "ln"), f.polyline(p, "ln thick"), f.line(160, oy - v.H * k, 160, oy, "dash"), et(f, 166, oy - (v.H * k) / 2, f.n(v.H) + " m", { a: "start" }), f.dimH(X(-v.w), X(v.w), oy + 30, 2 * v.w + " m"), et(f, 160, 14, L(f, "köprü kemeri", "bridge arch", "Brückenbogen")));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 200), t2 = v.t1 + v.T, k = 240 / (t2 + 0.3), ky = Math.min(100 / ((5 * v.T * v.T) / 4), 60 / v.d), oy = 130, X = (t) => 40 + t * k, p = [];
      for (let i = 0; i <= 60; i++) { const t = ((t2 + 0.15) * i) / 60; p.push([X(t), oy - (-5 * t * t + v.v * t - v.d) * ky]); }
      s.add(f.rect(40, oy, 266, 60, "liq"), f.line(20, oy, 308, oy, "ln thick"), f.arrow(40, 194, 40, 14, "ln"), f.polyline(p, "plot"), et(f, 300, oy - 12, L(f, "su yüzeyi", "water surface", "Wasser"), { a: "end", size: 11 }), et(f, 48, 16, "h (m)", { a: "start", size: 11 }), et(f, 312, oy + 14, "t (s)", { a: "end", size: 11 }), f.text(34, oy - 9, "0", { size: 11, a: "end" }));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 170);
      s.add(f.rect(48, 26, 224, 108, "liq2"), f.rect(48, 26, 224, 108, "ln"), f.line(204, 26, 204, 134, "dash"), et(f, 126, 46, L(f, "BİLET", "TICKET", "KARTE"), { size: 14 }), et(f, 126, 74, L(f, "fiyat: " + v.p0 + " TL", "price: " + v.p0 + " TL", "Preis: " + v.p0 + " TL")), et(f, 126, 94, L(f, "satış: " + v.n0, "sold: " + v.n0, "Verkauf: " + v.n0)), et(f, 126, 118, L(f, "1 TL zam: −" + v.k + " bilet", "+1 TL: −" + v.k + " tickets", "+1 TL: −" + v.k + " Karten"), { size: 11 }), et(f, 238, 80, "x TL", { size: 13 }));
      s.add(et(f, 160, 156, L(f, "zam x TL olunca gelir R(x)", "revenue R(x) for a rise of x TL", "Einnahme R(x) bei Aufschlag x TL"), { size: 11 }));
      return s;
    },
  ];
  const YK = [];
  // 1) basket atışı
  YK.push({
    vars: { i: { min: 1, max: 5 }, c: "pick(i, 5, 5, 5, 4, 4)", pp: "pick(i, 2, 2.5, 3, 2, 3)", b: "pick(i, 0.8, 1, 1.2, 1, 1.5)", y0: { values: [1.8, 1.9, 2, 2.1, 2.2] }, L: { values: [3.5, 4, 4.5, 5] }, H: "y0 + pp * pp / c", hL: "y0 + b * L - L * L / c" },
    where: ["abs(100 * hL - round(100 * hL)) < 0.000001", "hL > 0.5", "L <= 2 * pp + 1"],
    text: onek("Bir basketbolcunun attığı topun yerden yüksekliği, atış noktasından yatay uzaklık x (m) olmak üzere y = {y0} + {if:b == 1||{b}}x − x²/{c} (m) ile modellenmiştir. Pota yatayda {L} m uzakta ve yerden 3,05 m yüksektedir.",
      "The height of a basketball above the floor is modelled by y = {y0} + {if:b == 1||{b}}x − x²/{c} (m), where x (m) is the horizontal distance from the release point. The hoop is {L} m away horizontally and 3.05 m above the floor.",
      "Die Höhe eines Basketballs über dem Boden wird durch y = {y0} + {if:b == 1||{b}}x − x²/{c} (m) beschrieben, x (m) ist die waagerechte Entfernung vom Abwurf. Der Korb ist waagerecht {L} m entfernt und 3,05 m hoch."),
    parts: [
      num("m", "H", L3("Top en fazla kaç metre yüksekliğe ulaşır?", "What is the greatest height of the ball in metres?", "Wie hoch fliegt der Ball höchstens (m)?"), L3("Tepe noktası x = {b} · {c} / 2 = {pp}; y = {y0} + {b} · {pp} − {pp}² / {c} = {=H:2} m.", "The vertex is at x = {b} · {c} / 2 = {pp}; y = {y0} + {b} · {pp} − {pp}² / {c} = {=H:2} m.", "Der Scheitel liegt bei x = {b} · {c} / 2 = {pp}; y = {y0} + {b} · {pp} − {pp}² / {c} = {=H:2} m."), 2, [{ points: 1, text: L3("Tepe noktasının apsisini doğru bulur.", "Finds the x-coordinate of the vertex.", "Bestimmt die x-Koordinate des Scheitels.") }]),
      num("m", "hL", L3("Top potanın yatay uzaklığında kaç metre yüksektedir?", "How high is the ball at the horizontal distance of the hoop (m)?", "Wie hoch ist der Ball beim waagerechten Abstand des Korbs (m)?"), L3("x = {L}: y = {y0} + {b} · {L} − {L}² / {c} = {=hL:2} m.", "x = {L}: y = {y0} + {b} · {L} − {L}² / {c} = {=hL:2} m.", "x = {L}: y = {y0} + {b} · {L} − {L}² / {c} = {=hL:2} m."), 2),
      num("m", "2 * pp", L3("Top atıldığı yüksekliğe yeniden kaç metre yatay uzaklıkta iner?", "At what horizontal distance is the ball back at its release height (m)?", "In welcher waagerechten Entfernung ist der Ball wieder auf Abwurfhöhe (m)?"), L3("{y0} + {b}x − x²/{c} = {y0} ise x({b} − x/{c}) = 0, x = {=b*c:2} m.", "{y0} + {b}x − x²/{c} = {y0} gives x({b} − x/{c}) = 0, x = {=b*c:2} m.", "{y0} + {b}x − x²/{c} = {y0} ergibt x({b} − x/{c}) = 0, x = {=b*c:2} m."), 2),
      acik(L3("Parabolün kollarının yönünü ve tepe noktasının bu atışta ne anlama geldiğini açıklayınız. Pota yüksekliği 3,05 m ile karşılaştırarak atışın sonucunu yorumlayınız.", "Explain which way the parabola opens and what its vertex means in this shot. Comment on the shot by comparing with the hoop height 3.05 m.", "Erkläre, in welche Richtung die Parabel geöffnet ist und was ihr Scheitel bei diesem Wurf bedeutet. Deute den Wurf durch Vergleich mit der Korbhöhe 3,05 m."),
        L3("x² katsayısı negatif olduğundan parabol aşağı açılır; tepe noktası topun en yüksek konumunu ({=H:2} m, yatayda {pp} m) verir. Pota uzaklığında top {=hL:2} m yüksektedir; 3,05 m ile farkı atışın potanın üstünden mi altından mı geçtiğini gösterir.", "The coefficient of x² is negative, so the parabola opens downwards; its vertex is the highest position of the ball ({=H:2} m at {pp} m). At the hoop the ball is {=hL:2} m high; the difference from 3.05 m shows whether the shot passes above or below the rim.", "Der Koeffizient von x² ist negativ, die Parabel ist nach unten geöffnet; der Scheitel ist der höchste Punkt ({=H:2} m bei {pp} m). Am Korb ist der Ball {=hL:2} m hoch; der Unterschied zu 3,05 m zeigt, ob er über oder unter dem Ring durchgeht."),
        [L3("Kolların aşağı baktığını katsayıyla gerekçelendirir.", "Justifies the downward opening from the coefficient.", "Begründet die Öffnung nach unten mit dem Koeffizienten."), L3("Tepe noktasını en yüksek konum olarak yorumlar.", "Interprets the vertex as the highest position.", "Deutet den Scheitel als höchsten Punkt."), L3("Pota yüksekliğiyle karşılaştırma yapar.", "Compares with the hoop height.", "Vergleicht mit der Korbhöhe.")]),
    ],
  });
  // 2) su fıskiyesi
  YK.push({
    vars: { p: { values: [2, 4, 5, 8] }, s: { values: [1, 1.5, 2, 2.5, 3] }, x1: { values: [1, 2, 3, 4] }, Hh: "s * x1 - x1 * x1 / p" },
    where: ["2 * x1 < s * p", "abs(100 * Hh - round(100 * Hh)) < 0.000001", "abs(100 * s * s * p / 4 - round(100 * s * s * p / 4)) < 0.000001", "s * s * p / 4 <= 12"],
    text: onek("Yer düzeyindeki bir fıskiyeden çıkan suyun izlediği yol, fıskiyeden yatay uzaklık x (m) olmak üzere y = {if:s == 1||{s}}x − x²/{p} (m) parabolüdür.",
      "Water from a fountain nozzle at ground level follows the parabola y = {if:s == 1||{s}}x − x²/{p} (m), where x (m) is the horizontal distance from the nozzle.",
      "Das Wasser aus einer Düse am Boden folgt der Parabel y = {if:s == 1||{s}}x − x²/{p} (m), x (m) ist die waagerechte Entfernung von der Düse."),
    parts: [
      num("m", "s * p", L3("Su fıskiyeden yatayda kaç metre uzağa düşer?", "How far from the nozzle does the water land (m)?", "Wie weit von der Düse trifft das Wasser auf (m)?"), L3("y = 0: x({s} − x/{p}) = 0, x = {=s*p:2} m.", "y = 0: x({s} − x/{p}) = 0, x = {=s*p:2} m.", "y = 0: x({s} − x/{p}) = 0, x = {=s*p:2} m."), 2),
      num("m", "s * s * p / 4", L3("Su en çok kaç metre yükselir?", "What is the greatest height of the water (m)?", "Wie hoch steigt das Wasser höchstens (m)?"), L3("Tepe x = {=s*p/2:2}; y = {=s*s*p/4:2} m.", "Vertex x = {=s*p/2:2}; y = {=s*s*p/4:2} m.", "Scheitel x = {=s*p/2:2}; y = {=s*s*p/4:2} m."), 2),
      num("m", "x1", L3("Suyun yerden yüksekliği {Hh} m olan iki noktadan fıskiyeye yakın olanı yatayda kaç metre uzaktadır?", "The water is {Hh} m high at two points. How far (horizontally, m) is the one nearer to the nozzle?", "An zwei Stellen ist das Wasser {Hh} m hoch. Wie weit (waagerecht, m) ist die nähere von der Düse?"), L3("{s}x − x²/{p} = {Hh} denkleminin kökleri {x1} ve {=s*p-x1:2}; küçüğü {x1} m.", "The roots of {s}x − x²/{p} = {Hh} are {x1} and {=s*p-x1:2}; the smaller is {x1} m.", "Die Lösungen von {s}x − x²/{p} = {Hh} sind {x1} und {=s*p-x1:2}; die kleinere ist {x1} m."), 2, [{ points: 1, text: L3("Denklemi x² − {=s*p:2}x + {=Hh*p:2} = 0 biçimine getirir.", "Rewrites the equation as x² − {=s*p:2}x + {=Hh*p:2} = 0.", "Formt zu x² − {=s*p:2}x + {=Hh*p:2} = 0 um.") }]),
      acik(L3("Aynı yükseklikte iki farklı nokta bulunmasını parabolün simetrisiyle açıklayınız. Fıskiyenin önüne {=s*p/2:2} m uzağa {=s*s*p/4:2} m'den kısa bir çocuk durursa suyun ona değip değmeyeceğini tartışınız.", "Explain, using the symmetry of the parabola, why the same height occurs at two points. Discuss whether the water touches a child shorter than {=s*s*p/4:2} m who stands {=s*p/2:2} m from the nozzle.", "Erkläre mit der Symmetrie der Parabel, warum dieselbe Höhe an zwei Stellen vorkommt. Diskutiere, ob das Wasser ein Kind, kleiner als {=s*s*p/4:2} m, trifft, das {=s*p/2:2} m vor der Düse steht."),
        L3("Parabol x = {=s*p/2:2} doğrusuna göre simetriktir; bu eksenden eşit uzaklıktaki iki noktada yükseklik aynıdır. {=s*p/2:2} m uzakta su en yüksek noktadadır ({=s*s*p/4:2} m), boyu bundan kısa olan çocuğun başının üstünden geçer.", "The parabola is symmetric about x = {=s*p/2:2}, so two points equally far from this axis have equal height. At {=s*p/2:2} m the water is at its highest ({=s*s*p/4:2} m), so it passes over a shorter child.", "Die Parabel ist zu x = {=s*p/2:2} symmetrisch, also haben zwei gleich weit entfernte Stellen dieselbe Höhe. Bei {=s*p/2:2} m ist das Wasser am höchsten ({=s*s*p/4:2} m) und geht über ein kleineres Kind hinweg."),
        [L3("Simetri eksenini x = {=s*p/2:2} olarak belirtir.", "States the axis of symmetry x = {=s*p/2:2}.", "Nennt die Symmetrieachse x = {=s*p/2:2}."), L3("Aynı yüksekliğin eksene eşit uzaklıkta olduğunu açıklar.", "Explains that equal heights are equally far from the axis.", "Erklärt, dass gleiche Höhen gleich weit von der Achse liegen."), L3("Çocuk için en yüksek noktayla karşılaştırır.", "Compares with the highest point for the child.", "Vergleicht für das Kind mit dem höchsten Punkt.")]),
    ],
  });
  // 3) köprü kemeri
  YK.push({
    vars: { a: { values: [0.1, 0.125, 0.2, 0.25, 0.4, 0.5] }, w: { values: [4, 5, 6, 8, 10] }, H: "a * w * w", u: { min: 1, max: 6 }, m: { min: 2, max: 7 }, h1: "H - a * u * u", bb: "H - a * m * m" },
    where: ["H >= 3", "H <= 16", "u < w", "m < w", "u != m", "bb > 0.4", "abs(100 * h1 - round(100 * h1)) < 0.000001", "abs(100 * bb - round(100 * bb)) < 0.000001"],
    text: onek("Parabol biçimli bir köprü kemerinin su düzeyindeki açıklığı {=2*w} m, en yüksek noktasının su düzeyinden yüksekliği {H} m'dir. Açıklığın orta noktası başlangıç alınınca kemer y = {H} − kx² ile gösterilir.",
      "A parabolic bridge arch spans {=2*w} m at water level and its highest point is {H} m above the water. With the middle of the span as origin the arch is y = {H} − kx².",
      "Ein parabelförmiger Brückenbogen überspannt in Wasserhöhe {=2*w} m, sein höchster Punkt liegt {H} m über dem Wasser. Mit der Mitte als Ursprung ist der Bogen y = {H} − kx²."),
    parts: [
      num("", "a", L3("k sayısı kaçtır?", "What is k?", "Wie groß ist k?"), L3("x = {w} için y = 0: {H} − k · {=w*w} = 0, k = {a}.", "For x = {w}, y = 0: {H} − k · {=w*w} = 0, k = {a}.", "Für x = {w} ist y = 0: {H} − k · {=w*w} = 0, k = {a}."), 3),
      num("m", "h1", L3("Ortadan {u} m uzakta kemerin sudan yüksekliği kaç metredir?", "How high is the arch {u} m from the middle (m)?", "Wie hoch ist der Bogen {u} m von der Mitte (m)?"), L3("y = {H} − {a} · {u}² = {=h1:2} m.", "y = {H} − {a} · {u}² = {=h1:2} m.", "y = {H} − {a} · {u}² = {=h1:2} m."), 2),
      num("m", "2 * m", L3("Sudan yüksekliği {bb} m olan bir teknenin kemere değmeden geçebileceği en büyük genişlik kaç metredir?", "What is the greatest width of a boat {bb} m high above water that fits under the arch (m)?", "Wie breit darf ein {bb} m hohes Boot höchstens sein, um unter dem Bogen durchzupassen (m)?"), L3("{H} − {a}x² = {bb} ise x² = {=m*m}, x = {m}; genişlik 2 · {m} = {=2*m} m.", "{H} − {a}x² = {bb} gives x² = {=m*m}, x = {m}; width 2 · {m} = {=2*m} m.", "{H} − {a}x² = {bb} ergibt x² = {=m*m}, x = {m}; Breite 2 · {m} = {=2*m} m."), 2, [{ points: 1, text: L3("Tekne kenarlarının ortadan eşit uzaklıkta olması gerektiğini kullanır.", "Uses that the boat's sides are equally far from the middle.", "Nutzt, dass die Bootsseiten gleich weit von der Mitte sind.") }]),
      acik(L3("Teknenin köprünün tam ortasından geçmesinin neden en iyi konum olduğunu açıklayınız. Su düzeyi yükselirse sorudaki cevapların nasıl değişeceğini belirtiniz.", "Explain why passing through the middle is the best position for the boat. State how the answers would change if the water level rose.", "Erkläre, warum die Mitte die beste Durchfahrtsposition ist. Gib an, wie sich die Antworten bei steigendem Wasserstand ändern."),
        L3("Kemer orta doğruya göre simetrik ve en yüksek noktası ortadadır; tekne kenarları ortadan eşit uzaklıkta olunca her iki kenarda da en fazla boşluk kalır. Su yükselirse kemerin sudan yüksekliği ve açıklığı küçülür, geçebilecek tekne genişliği azalır.", "The arch is symmetric about the middle line and highest there; with the sides equally far from the middle, both have the most clearance. If the water rises, the height above water and the span shrink, so the allowed width decreases.", "Der Bogen ist zur Mittellinie symmetrisch und dort am höchsten; liegen beide Bootsseiten gleich weit von der Mitte, ist der Abstand auf beiden Seiten am größten. Steigt das Wasser, werden Höhe und Spannweite kleiner, die erlaubte Breite sinkt."),
        [L3("Simetri ve en yüksek nokta ile orta konumu gerekçelendirir.", "Justifies the middle position with symmetry and the highest point.", "Begründet die Mitte mit Symmetrie und höchstem Punkt."), L3("Su yükselince yüksekliğin azaldığını belirtir.", "States that the height above water decreases.", "Gibt an, dass die Höhe über dem Wasser abnimmt."), L3("Geçebilecek genişliğin azaldığı sonucuna varır.", "Concludes that the allowed width decreases.", "Schließt, dass die erlaubte Breite sinkt.")]),
    ],
  });
  // 4) yunus atlayışı
  YK.push({
    vars: { t1: { values: [0.2, 0.4, 0.6, 0.8] }, T: { values: [0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8] }, v: "5 * (2 * t1 + T)", d: "5 * t1 * (t1 + T)", M: "5 * T * T / 4" },
    where: ["d >= 0.6", "d <= 9"],
    text: onek("Bir yunusun sudan sıçrayışı sırasında su yüzeyine göre yüksekliği, harekete başladığı andan t saniye sonra h(t) = −5t² + {v}t − {d} (m) ile verilir. Yunus başlangıçta suyun altındadır.",
      "During a leap, the height of a dolphin relative to the water surface t seconds after it starts is h(t) = −5t² + {v}t − {d} (m). At the start it is under water.",
      "Bei einem Sprung hat ein Delfin t Sekunden nach dem Start die Höhe h(t) = −5t² + {v}t − {d} (m) über der Wasseroberfläche. Am Anfang ist er unter Wasser."),
    parts: [
      num("s", "t1", L3("Yunus kaçıncı saniyede sudan çıkar?", "After how many seconds does the dolphin leave the water?", "Nach wie vielen Sekunden verlässt der Delfin das Wasser?"), L3("h(t) = 0: −5t² + {v}t − {d} = 0; küçük kök t = {t1} s.", "h(t) = 0: −5t² + {v}t − {d} = 0; the smaller root is t = {t1} s.", "h(t) = 0: −5t² + {v}t − {d} = 0; die kleinere Lösung ist t = {t1} s."), 2, [{ points: 1, text: L3("h(t) = 0 denklemini kurar.", "Sets up h(t) = 0.", "Stellt h(t) = 0 auf.") }]),
      num("s", "T", L3("Yunus havada kaç saniye kalır?", "How many seconds is it in the air?", "Wie viele Sekunden ist er in der Luft?"), L3("Kökler {t1} ve {=t1+T:2}; fark {=t1+T:2} − {t1} = {T} s.", "The roots are {t1} and {=t1+T:2}; difference {=t1+T:2} − {t1} = {T} s.", "Die Lösungen sind {t1} und {=t1+T:2}; Differenz {=t1+T:2} − {t1} = {T} s."), 2),
      num("m", "M", L3("Yunus suyun en çok kaç metre üstüne çıkar?", "How high above the water does it get at most (m)?", "Wie hoch über dem Wasser kommt er höchstens (m)?"), L3("Tepe t = {v}/10; h = {=M:2} m.", "The vertex is at t = {v}/10; h = {=M:2} m.", "Der Scheitel liegt bei t = {v}/10; h = {=M:2} m."), 2),
      acik(L3("h(t) = 0 denkleminin iki kökünün sıçrayışta ne anlama geldiğini açıklayınız. Tepe anının bu iki kökün tam ortasında olmasını gerekçelendiriniz.", "Explain what the two roots of h(t) = 0 mean for the leap. Justify why the highest instant is halfway between them.", "Erkläre, was die beiden Lösungen von h(t) = 0 beim Sprung bedeuten. Begründe, warum der höchste Zeitpunkt genau dazwischen liegt."),
        L3("Küçük kök yunusun sudan çıktığı, büyük kök suya döndüğü andır. Parabol tepe doğrusuna göre simetriktir ve h = 0 olan iki an bu doğrudan eşit uzaklıktadır; bu yüzden tepe anı {=t1+T/2:2} s, köklerin ortalamasıdır.", "The smaller root is when the dolphin leaves the water, the larger when it returns. The parabola is symmetric about its axis and both instants with h = 0 are equally far from it, so the highest instant {=t1+T/2:2} s is the mean of the roots.", "Die kleinere Lösung ist der Austritt, die größere der Wiedereintritt. Die Parabel ist zur Achse symmetrisch, beide Zeitpunkte mit h = 0 liegen gleich weit davon; der höchste Zeitpunkt {=t1+T/2:2} s ist der Mittelwert."),
        [L3("Kökleri çıkış ve giriş anı olarak yorumlar.", "Reads the roots as exit and entry times.", "Deutet die Lösungen als Austritt und Eintritt."), L3("Parabolün simetrisini kullanır.", "Uses the symmetry of the parabola.", "Nutzt die Symmetrie der Parabel."), L3("Tepe anını köklerin ortalaması olarak gösterir.", "Shows the highest instant is the mean of the roots.", "Zeigt, dass der höchste Zeitpunkt der Mittelwert ist.")]),
    ],
  });
  // 5) bilet fiyatı ve gelir
  YK.push({
    vars: { p0: { values: [20, 30, 40, 50] }, k: { values: [2, 3, 4, 5] }, xs: { values: [5, 10, 15, 20, 25] }, a: { values: [2, 4, 6, 8] }, n0: "k * (2 * xs + p0)", Ra: "(p0 + a) * (n0 - k * a)", Rm: "(p0 + xs) * (n0 - k * xs)" },
    where: ["a < xs", "n0 <= 500"],
    text: onek("Bir konserde bilet {p0} TL'den satılınca {n0} bilet satılıyor. Bilet fiyatı her 1 TL artırıldığında satılan bilet sayısı {k} azalıyor. Artış x TL olduğunda gelir R(x) = ({p0} + x)({n0} − {k}x) TL'dir.",
      "At {p0} TL a concert sells {n0} tickets. For every 1 TL price rise, {k} fewer tickets are sold. With a rise of x TL the revenue is R(x) = ({p0} + x)({n0} − {k}x) TL.",
      "Bei {p0} TL werden für ein Konzert {n0} Karten verkauft. Pro 1 TL Aufschlag sinkt die Zahl um {k}. Bei einem Aufschlag von x TL ist die Einnahme R(x) = ({p0} + x)({n0} − {k}x) TL."),
    parts: [
      num("TL", "Ra", L3("Fiyat {a} TL artırılırsa gelir kaç TL olur?", "What is the revenue if the price rises by {a} TL?", "Wie hoch ist die Einnahme bei {a} TL Aufschlag?"), L3("R({a}) = {=p0+a} · {=n0-k*a} = {Ra} TL.", "R({a}) = {=p0+a} · {=n0-k*a} = {Ra} TL.", "R({a}) = {=p0+a} · {=n0-k*a} = {Ra} TL."), 0),
      num("TL", "xs", L3("Gelirin en büyük olması için fiyat kaç TL artırılmalıdır?", "By how many TL must the price rise for the greatest revenue?", "Um wie viel TL muss der Preis für die größte Einnahme steigen?"), L3("Kökler −{p0} ve {=n0/k}; tepe noktasının apsisi ortalamaları: {xs} TL.", "The roots are −{p0} and {=n0/k}; the vertex is their mean: {xs} TL.", "Die Nullstellen sind −{p0} und {=n0/k}; der Scheitel ist ihr Mittel: {xs} TL."), 0, [{ points: 1, text: L3("R(x) = 0 köklerini bulur.", "Finds the roots of R(x) = 0.", "Findet die Nullstellen von R(x) = 0.") }]),
      num("TL", "Rm", L3("Elde edilebilecek en büyük gelir kaç TL'dir?", "What is the greatest possible revenue (TL)?", "Wie groß ist die höchstmögliche Einnahme (TL)?"), L3("R({xs}) = {=p0+xs} · {=n0-k*xs} = {Rm} TL.", "R({xs}) = {=p0+xs} · {=n0-k*xs} = {Rm} TL.", "R({xs}) = {=p0+xs} · {=n0-k*xs} = {Rm} TL."), 0),
      acik(L3("Fiyatı sürekli artırmanın neden geliri hep büyütmediğini açıklayınız. Modelin x için hangi aralıkta anlamlı olduğunu belirtiniz.", "Explain why raising the price again and again does not keep increasing revenue. State the interval of x for which the model makes sense.", "Erkläre, warum ständiges Erhöhen des Preises die Einnahme nicht immer vergrößert. Gib an, für welches Intervall von x das Modell sinnvoll ist."),
        L3("Her artışta bilet başına gelir büyür ama satılan bilet sayısı azalır; x² katsayısı negatif olduğundan R aşağı açılan bir paraboldür ve tepeden sonra azalır. Bilet sayısı negatif olamayacağı için 0 ≤ x ≤ {=n0/k} aralığı anlamlıdır.", "Each rise gives more per ticket but sells fewer; R is a parabola opening downwards (negative x² coefficient) and decreases after its vertex. Since the number of tickets cannot be negative, 0 ≤ x ≤ {=n0/k} makes sense.", "Jeder Aufschlag bringt mehr je Karte, verkauft aber weniger; R ist eine nach unten geöffnete Parabel (negativer x²-Koeffizient) und fällt nach dem Scheitel. Da die Kartenzahl nicht negativ sein kann, ist 0 ≤ x ≤ {=n0/k} sinnvoll."),
        [L3("Fiyat ile bilet sayısının ters yönde değiştiğini belirtir.", "States that price and tickets change in opposite directions.", "Gibt an, dass Preis und Kartenzahl gegenläufig sind."), L3("Parabolün tepe sonrası azaldığını açıklar.", "Explains that the parabola decreases after the vertex.", "Erklärt, dass die Parabel nach dem Scheitel fällt."), L3("0 ≤ x ≤ {=n0/k} aralığını bulur.", "Finds 0 ≤ x ≤ {=n0/k}.", "Findet 0 ≤ x ≤ {=n0/k}.")]),
    ],
  });
  YK.forEach((k, i) => { k.figure = YSEKIL[i]; });
  QB.add({ subject: "matematik", grade: 10, type: "yazili", id: "yazili-mat-10-atis-parabol", topic: "mat-fonksiyon", level: 3, skills: ["model", "hesap", "gerekce"], ...YK[0], scenarios: [{}, YK[1], YK[2], YK[3], YK[4]] });
})();
