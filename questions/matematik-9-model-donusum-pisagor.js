// MATEMATİK · 9. sınıf (Maarif MAT.9.2 doğrusal fonksiyonla modelleme; MAT.9.4 eşlik, dönüşümler ve Pisagor): tablodan
// doğrusal model, koordinat düzleminde ardışık dönüşümler, Pisagor bağıntısıyla gerçek yaşam problemleri (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-model-donusum-pisagor.js doğruyu tablodaki iki satırdan kurar,
// noktayı dönüşüm adımlarını sırayla uygulayarak taşır ve uzunlukları koordinatlardan hesaplar.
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
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 104, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  const duzlem = (f, pts, o) => {
    const s = f.svg(310, 262), X = (x) => 160 + x * 18, Y = (y) => 125 - y * 18;
    for (let v = -7; v <= 7; v++) s.add(f.line(X(v), Y(-6.5), X(v), Y(6.5), "grid"), f.line(X(-7.5), Y(v), X(7.5), Y(v), "grid"));
    s.add(f.arrow(X(-7.8), Y(0), X(8), Y(0)), f.arrow(X(0), Y(-6.8), X(0), Y(6.8)), f.text(X(8) - 2, Y(0) + 14, "x", { cls: "mut" }), f.text(X(0) + 8, Y(6.8) + 4, "y", { cls: "mut", a: "start" }));
    for (let v = -6; v <= 6; v += 2) s.add(f.text(X(v), Y(-6.5) + 12, String(v), { size: 9, cls: "mut" }), f.text(X(-7.5) - 3, Y(v) + 3, String(v), { size: 9, a: "end", cls: "mut" }));
    (o.dogru || []).forEach(([a, b, c, d, t]) => s.add(f.line(X(a), Y(b), X(c), Y(d), "dash"), f.text(X(c) + 3, Y(d) + 12, t, { size: 11, a: "start", halo: true })));
    pts.forEach(([x, y, t]) => s.add(f.dot(X(x), Y(y), 3.6), f.text(X(x) + 6, Y(y) - 6, t, { size: 12, cls: "b", a: "start", halo: true })));
    return s;
  };
  const SEKIL = {
    "mat-9-dogrusal-tablo": [
      (v, f) => tablo(f, [[L(f, "Süre (saat)", "Time (h)", "Zeit (h)"), 0, v.t1, v.t2], [L(f, "Boy (cm)", "Height (cm)", "Höhe (cm)"), v.h0, v.h0 - v.r * v.t1, v.h0 - v.r * v.t2]]),
      (v, f) => tablo(f, [[L(f, "Dakika", "Minutes", "Minuten"), v.t1, v.t2, v.t3], [L(f, "Şarj (%)", "Charge (%)", "Ladung (%)"), v.b0 + v.r * v.t1, v.b0 + v.r * v.t2, v.b0 + v.r * v.t3]]),
      (v, f) => tablo(f, [["x", v.x1, v.x2], ["f(x)", v.m * v.x1 + v.n, v.m * v.x2 + v.n]]),
      (v, f) => tablo(f, [[L(f, "km", "km", "km"), 0, v.k1, v.k2], [L(f, "Yakıt (L)", "Fuel (L)", "Kraftstoff (L)"), v.F, v.F - v.k1 / v.e, v.F - v.k2 / v.e]]),
      (v, f) => tablo(f, [[L(f, "Hafta", "Week", "Woche"), 1, 2, 3, 4], [L(f, "Birikim (TL)", "Savings (TL)", "Erspartes (TL)"), v.a + v.d, v.a + 2 * v.d, v.a + 3 * v.d, v.a + 4 * v.d]]),
    ],
    "mat-9-donusum-koordinat": [
      (v, f) => duzlem(f, [[v.px, v.py, "A"]], {}),
      (v, f) => duzlem(f, [[v.px, v.py, "A"], [0, 0, "O"]], { dogru: [[0, 0, v.px, v.py, ""]] }),
      (v, f) => duzlem(f, [[v.px, v.py, "A"]], { dogru: [[v.a, -6.5, v.a, 6.5, "x = " + v.a]] }),
      (v, f) => duzlem(f, [[v.px, v.py, "A"], [v.qx, v.qy, "B"]], {}),
      (v, f) => duzlem(f, [[v.px, v.py, "A"]], { dogru: [[-6.5, -6.5, 6.5, 6.5, "y = x"]] }),
    ],
    "mat-9-pisagor-model": [
      (v, f) => { const s = f.svg(310, 200); s.add(f.rect(40, 30, 230, 140, "liq"), f.line(40, 170, 270, 30, "dash"), f.text(155, 186, 4 * v.k + " m", { size: 12 }), f.text(282, 104, 3 * v.k + " m", { size: 12, a: "start" }), f.text(40, 186, "A", { size: 13, cls: "b" }), f.text(278, 26, "B", { size: 13, cls: "b" })); return s; },
      (v, f) => { const s = f.svg(310, 215), A = v.i === 1 ? [6, 8, 10] : [5, 12, 13], sc = 140 / A[2]; s.add(f.line(40, 180, 280, 180, "thin"), f.line(250, 180, 250, 20, "thin"), f.line(250 - A[0] * sc, 180, 250, 180 - A[1] * sc, "plot")); s.add(f.text(250 - (A[0] * sc) / 2, 196, A[0] * v.k + " m", { size: 12 }), f.text(250 - (A[0] * sc) / 2 - 8, 180 - (A[1] * sc) / 2, A[2] * v.k + " m", { size: 12, a: "end", halo: true }), f.text(262, 180 - (A[1] * sc) / 2, L(f, "duvar", "wall", "Wand"), { size: 11, a: "start", cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 170); s.add(f.rect(60, 40, 190, 100, "liq"), f.line(60, 140, 250, 40, "plot"), f.text(155, 156, v.a + " cm", { size: 12 }), f.text(258, 94, v.b + " cm", { size: 12, a: "start" }), f.text(150, 84, "?", { size: 13, cls: "b", halo: true })); return s; },
      (v, f) => { const s = f.svg(310, 200); s.add(f.line(60, 170, 260, 170, "thin"), f.line(60, 170, 60, 40, "thin"), f.line(60, 40, 260, 170, "dash"), f.dot(60, 170, 4), f.dot(60, 40, 4), f.dot(260, 170, 4)); s.add(f.text(48, 40, L(f, "Kuzey", "North", "Nord"), { size: 11, a: "end" }), f.text(160, 188, v.b + " km", { size: 12 }), f.text(48, 110, v.a + " km", { size: 12, a: "end" })); return s; },
      (v, f) => { const s = f.svg(310, 190); s.add(f.poly([[60, 160], [260, 160], [260, 40]], "liq"), f.text(160, 178, String(v.p), { size: 12 }), f.text(270, 104, "?", { size: 13, a: "start", cls: "b" }), f.text(150, 90, String(v.c), { size: 12, halo: true })); return s; },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Tablodan doğrusal model ----------
  add({
    id: "mat-9-dogrusal-tablo", topic: "mat-fonksiyon", level: 2,
    ...K({ r: { min: 1, max: 4 }, q: { min: 6, max: 15 }, h0: "r * q", t1: { min: 1, max: 2 }, t2: { min: 3, max: 5 }, x: "q", d1: "h0", d2: "q + 1", d3: "q - 1", d4: "2 * q" }, ["t2 < q", "h0 >= 12"],
      T("Yanan bir mumun boyunun zamanla değişimi şekildeki tabloda verilmiştir; boy düzenli olarak azalıyor. Mum yandıktan kaç saat sonra tamamen biter?",
        "The table shows how the height of a burning candle changes; it decreases steadily. After how many hours is the candle used up?",
        "Die Tabelle zeigt, wie sich die Höhe einer brennenden Kerze ändert; sie nimmt gleichmäßig ab. Nach wie vielen Stunden ist die Kerze abgebrannt?"),
      S(["Saatlik azalma ({h0} − {=h0-r*t1}) / {t1} = {r} cm; boy h(t) = {h0} − {r}t.", "Mum bittiğinde h(t) = 0: {h0} − {r}t = 0.", "t = {h0} / {r} = {x} saat."],
        ["Hourly decrease ({h0} − {=h0-r*t1}) / {t1} = {r} cm; height h(t) = {h0} − {r}t.", "The candle is used up when h(t) = 0: {h0} − {r}t = 0.", "t = {h0} / {r} = {x} hours."],
        ["Abnahme pro Stunde ({h0} − {=h0-r*t1}) / {t1} = {r} cm; Höhe h(t) = {h0} − {r}t.", "Abgebrannt bei h(t) = 0: {h0} − {r}t = 0.", "t = {h0} / {r} = {x} Stunden."]), { unit: "saat" }),
    // Kurgular: mumun bitme süresi, telefonun dolma süresi, tablodan fonksiyonun sıfırı, deponun bittiği yol, birikim hedefine ulaşılan hafta
    scenarios: [
      {},
      K({ r: { min: 1, max: 4 }, b0: { min: 4, max: 30 }, t1: { min: 2, max: 5 }, t2: { min: 6, max: 9 }, t3: { min: 10, max: 14 }, x: "(100 - b0) / r", d1: "100 / r", d2: "x + t1", d3: "x - t1", d4: "100 - b0" }, ["(100 - b0) % r == 0", "b0 + r * t3 < 100", "r > 1"],
        T("Şarja takılan bir telefonun şarj yüzdesi düzenli olarak artıyor; bazı ölçümler şekildeki tabloda verilmiştir. Telefon şarja takıldıktan kaç dakika sonra %100'e ulaşır?",
          "A phone on charge gains charge steadily; some readings are in the table. How many minutes after plugging in does it reach 100%?",
          "Ein Handy lädt gleichmäßig; einige Messungen stehen in der Tabelle. Wie viele Minuten nach dem Einstecken erreicht es 100 %?"),
        S(["Dakikalık artış ({=b0+r*t2} − {=b0+r*t1}) / ({t2} − {t1}) = {r}; başlangıçtaki şarj {=b0+r*t1} − {r} · {t1} = %{b0}.", "{b0} + {r}t = 100.", "t = {x} dakika."],
          ["Increase per minute ({=b0+r*t2} − {=b0+r*t1}) / ({t2} − {t1}) = {r}; starting charge {=b0+r*t1} − {r} · {t1} = {b0}%.", "{b0} + {r}t = 100.", "t = {x} minutes."],
          ["Zunahme pro Minute ({=b0+r*t2} − {=b0+r*t1}) / ({t2} − {t1}) = {r}; Anfangsladung {=b0+r*t1} − {r} · {t1} = {b0} %.", "{b0} + {r}t = 100.", "t = {x} Minuten."]), { unit: "dk" }),
      K({ m: { min: -4, max: 4 }, z: { min: 1, max: 9 }, n: "0 - m * z", x1: { min: -3, max: 0 }, x2: { min: 10, max: 12 }, x: "z", d1: "abs(n)", d2: "z + 1", d3: "abs(m) + z", d4: "z + 2" }, ["m != 0", "d1 != z", "d3 != z + 1", "d3 != z + 2"],
        T("Doğrusal bir f fonksiyonunun iki değeri şekildeki tabloda verilmiştir. f(x) = 0 eşitliğini sağlayan x değeri kaçtır?",
          "The table gives two values of a linear function f. Which x satisfies f(x) = 0?",
          "Die Tabelle gibt zwei Werte einer linearen Funktion f an. Welches x erfüllt f(x) = 0?"),
        S(["Eğim ({=m*x2+n} − ({=m*x1+n})) / ({x2} − ({x1})) = {m}.", "f(x) = {m}x + ({n}).", "{m}x + ({n}) = 0 ⇒ x = {x}."],
          ["Slope ({=m*x2+n} − ({=m*x1+n})) / ({x2} − ({x1})) = {m}.", "f(x) = {m}x + ({n}).", "{m}x + ({n}) = 0 ⇒ x = {x}."],
          ["Steigung ({=m*x2+n} − ({=m*x1+n})) / ({x2} − ({x1})) = {m}.", "f(x) = {m}x + ({n}).", "{m}x + ({n}) = 0 ⇒ x = {x}."])),
      K({ e: { min: 10, max: 20 }, F: { min: 30, max: 60 }, j: { min: 1, max: 3 }, k1: "e * 10 * j", k2: "e * 20 * j", x: "F * e", d1: "F + e", d2: "x - e * 10", d3: "x + e * 10", d4: "k2 * 2" }, ["F > 20 * j + 5", "d4 != x"],
        T("Bir aracın deposundaki yakıt, gidilen yolla düzenli olarak azalıyor; tablo bazı değerleri gösteriyor. Depo tamamen boşalana kadar araç başlangıçtan itibaren kaç km yol gidebilir?",
          "The fuel in a car's tank falls steadily with distance; the table shows some values. How many km can the car travel from the start until the tank is empty?",
          "Der Kraftstoff im Tank nimmt mit der Strecke gleichmäßig ab; die Tabelle zeigt einige Werte. Wie viele km kann das Auto vom Start fahren, bis der Tank leer ist?"),
        S(["Her {k1} km'de {=k1/e} L yakıt azalıyor: 1 L yakıtla {e} km gidiliyor.", "Başlangıçta depoda {F} L var.", "Gidilebilecek yol {F} · {e} = {x} km."],
          ["Every {k1} km uses {=k1/e} L: 1 L lasts {e} km.", "The tank starts with {F} L.", "Range {F} · {e} = {x} km."],
          ["Alle {k1} km werden {=k1/e} L verbraucht: 1 L reicht {e} km.", "Anfangs sind {F} L im Tank.", "Reichweite {F} · {e} = {x} km."]), { unit: "km" }),
      K({ a: { min: 50, max: 300 }, d: { min: 20, max: 80 }, w0: { min: 6, max: 15 }, u: { min: 0, max: 15 }, S: "a + d * w0 - u", x: "w0", d1: "w0 - 1", d2: "w0 + 1", d3: "floor(S / d)", d4: "w0 + 2" }, ["u < d", "d3 != w0", "d3 != w0 + 1", "d3 != w0 - 1", "d3 != w0 + 2"],
        T("Bir öğrencinin birikimi her hafta aynı miktar artıyor; ilk dört haftanın sonundaki birikimler şekildeki tabloda verilmiştir. Birikim ilk kez kaçıncı haftanın sonunda {S} TL veya daha fazla olur?",
          "A student's savings grow by the same amount each week; the table gives the totals at the end of the first four weeks. At the end of which week do the savings first reach {S} TL or more?",
          "Das Ersparte eines Schülers wächst jede Woche um denselben Betrag; die Tabelle zeigt die Stände am Ende der ersten vier Wochen. Am Ende welcher Woche sind es erstmals {S} TL oder mehr?"),
        S(["Haftalık artış {d} TL; başlangıç birikimi {=a+d} − {d} = {a} TL; n. hafta sonunda {a} + {d}n.", "{a} + {d}n ≥ {S} ⇒ n ≥ ({S} − {a}) / {d}.", "En küçük tam sayı n = {x}."],
          ["Weekly increase {d} TL; starting savings {=a+d} − {d} = {a} TL; after week n: {a} + {d}n.", "{a} + {d}n ≥ {S} ⇒ n ≥ ({S} − {a}) / {d}.", "Smallest whole n = {x}."],
          ["Wöchentlicher Zuwachs {d} TL; Startbetrag {=a+d} − {d} = {a} TL; nach Woche n: {a} + {d}n.", "{a} + {d}n ≥ {S} ⇒ n ≥ ({S} − {a}) / {d}.", "Kleinstes ganzes n = {x}."])),
    ],
  });

  // ---------- 2) Koordinat düzleminde dönüşümler ----------
  add({
    id: "mat-9-donusum-koordinat", topic: "mat-geometri", level: 2,
    ...K({ px: { min: -6, max: 6 }, py: { min: -6, max: 6 }, u: { min: -4, max: 6 }, w: { min: -4, max: 6 }, x: "u - px + py + w", d1: "px + u + py + w", d2: "u - px", d3: "py + w", d4: "x + 2" }, ["px != 0", "u != 0", "w != 0", "abs(u - px) <= 7", "abs(py + w) <= 7"],
      T("Şekildeki A({px}, {py}) noktası önce y eksenine göre yansıtılıyor, sonra {if:u < 0|{=0-u} birim sola|{u} birim sağa} ve {if:w < 0|{=0-w} birim aşağı|{w} birim yukarı} öteleniyor. Elde edilen noktanın koordinatları toplamı kaçtır?",
        "Point A({px}, {py}) is first reflected in the y-axis, then moved {if:u < 0|{=0-u} units left|{u} units right} and {if:w < 0|{=0-w} units down|{w} units up}. What is the sum of the coordinates of the resulting point?",
        "Der Punkt A({px}, {py}) wird zuerst an der y-Achse gespiegelt und dann um {if:u < 0|{=0-u} nach links|{u} nach rechts} und {if:w < 0|{=0-w} nach unten|{w} nach oben} verschoben. Wie groß ist die Summe der Koordinaten des Ergebnispunkts?"),
      S(["y eksenine göre yansımada x'in işareti değişir: ({=0-px}, {py}).", "Öteleme: ({=0-px} + ({u}), {py} + ({w})) = ({=u-px}, {=py+w}).", "Koordinatlar toplamı {x}."],
        ["Reflecting in the y-axis changes the sign of x: ({=0-px}, {py}).", "Translation: ({=0-px} + ({u}), {py} + ({w})) = ({=u-px}, {=py+w}).", "Sum of coordinates {x}."],
        ["Spiegelung an der y-Achse wechselt das Vorzeichen von x: ({=0-px}, {py}).", "Verschiebung: ({=0-px} + ({u}), {py} + ({w})) = ({=u-px}, {=py+w}).", "Koordinatensumme {x}."])),
    // Kurgular: yansıma ve öteleme, dönme ve yansıma, dikey doğruya göre yansıma, aynı ötelemenin başka noktaya uygulanması, y = x'e göre yansıma
    scenarios: [
      {},
      K({ px: { min: -6, max: 6 }, py: { min: -6, max: 6 }, x: "0 - px - py", d1: "x + 2", d2: "abs(px - py)", d3: "x + 1", d4: "abs(px) + abs(py) + x" }, ["px != 0", "py != 0", "px != py"],
        T("Şekildeki A({px}, {py}) noktası orijin etrafında saat yönünün tersine 90° döndürülüyor, sonra x eksenine göre yansıtılıyor. Son noktanın koordinatları toplamı kaçtır?",
          "Point A({px}, {py}) is rotated 90° anticlockwise about the origin and then reflected in the x-axis. What is the sum of the final point's coordinates?",
          "Der Punkt A({px}, {py}) wird um den Ursprung um 90° gegen den Uhrzeigersinn gedreht und dann an der x-Achse gespiegelt. Wie groß ist die Koordinatensumme des Endpunkts?"),
        S(["Saat yönünün tersine 90° dönme: (x, y) → (−y, x); A' = ({=0-py}, {px}).", "x eksenine göre yansıma: (x, y) → (x, −y); A'' = ({=0-py}, {=0-px}).", "Toplam {x}."],
          ["Rotating 90° anticlockwise: (x, y) → (−y, x); A' = ({=0-py}, {px}).", "Reflecting in the x-axis: (x, y) → (x, −y); A'' = ({=0-py}, {=0-px}).", "Sum {x}."],
          ["Drehung um 90° gegen den Uhrzeigersinn: (x, y) → (−y, x); A' = ({=0-py}, {px}).", "Spiegelung an der x-Achse: (x, y) → (x, −y); A'' = ({=0-py}, {=0-px}).", "Summe {x}."])),
      K({ a: { min: -3, max: 4 }, px: { min: -6, max: 6 }, py: { min: -6, max: 6 }, x: "2 * a - px", d1: "a - px", d2: "2 * a + px", d3: "x + 1", d4: "abs(px) + a + 6" }, ["x >= 1", "x <= 7", "px != a", "a != 0"],
        T("Şekildeki A({px}, {py}) noktasının x = {a} doğrusuna göre yansıması A' noktasıdır. A' noktasının apsisi kaçtır?",
          "A' is the reflection of A({px}, {py}) in the line x = {a}. What is the x-coordinate of A'?",
          "A' ist die Spiegelung von A({px}, {py}) an der Geraden x = {a}. Welche x-Koordinate hat A'?"),
        S(["Yansımada nokta ile görüntüsü doğruya eşit uzaklıktadır ve ordinat değişmez.", "A, doğrudan {=a-px} birim {if:px < a|solda|sağda}; A' aynı uzaklıkta öbür taraftadır.", "Apsis 2 · {a} − ({px}) = {x}."],
          ["In a reflection the point and its image are the same distance from the line, and y stays.", "A is {=abs(a-px)} units from the line; A' is the same distance on the other side.", "x-coordinate 2 · {a} − ({px}) = {x}."],
          ["Bei der Spiegelung haben Punkt und Bild gleichen Abstand zur Geraden, y bleibt.", "A ist {=abs(a-px)} Einheiten von der Geraden entfernt; A' liegt ebenso weit auf der anderen Seite.", "x-Koordinate 2 · {a} − ({px}) = {x}."])),
      K({ px: { min: -6, max: 6 }, py: { min: -6, max: 6 }, qx: { min: -6, max: 6 }, qy: { min: -6, max: 6 }, c1: { min: -5, max: 5 }, c2: { min: -5, max: 5 }, x: "c1 + c2 + qx - px + qy - py", d1: "qx + qy", d2: "c1 + c2 + 1", d3: "x + 2", d4: "abs(qx - px) + abs(qy - py) + 1" }, ["x >= 1", "px != qx || py != qy", "d2 >= 1"],
        T("Şekilde A({px}, {py}) ve B({qx}, {qy}) noktaları verilmiştir. A'yı B'ye götüren öteleme C({c1}, {c2}) noktasına uygulanırsa elde edilen noktanın koordinatları toplamı kaçtır?",
          "The figure shows A({px}, {py}) and B({qx}, {qy}). If the translation taking A to B is applied to C({c1}, {c2}), what is the sum of the image's coordinates?",
          "Die Abbildung zeigt A({px}, {py}) und B({qx}, {qy}). Wendet man die Verschiebung, die A auf B abbildet, auf C({c1}, {c2}) an: Wie groß ist die Koordinatensumme des Bildes?"),
        S(["Öteleme vektörü ({qx} − ({px}), {qy} − ({py})) = ({=qx-px}, {=qy-py}).", "C'nin görüntüsü ({=c1+qx-px}, {=c2+qy-py}).", "Toplam {x}."],
          ["Translation vector ({qx} − ({px}), {qy} − ({py})) = ({=qx-px}, {=qy-py}).", "Image of C: ({=c1+qx-px}, {=c2+qy-py}).", "Sum {x}."],
          ["Verschiebung ({qx} − ({px}), {qy} − ({py})) = ({=qx-px}, {=qy-py}).", "Bild von C: ({=c1+qx-px}, {=c2+qy-py}).", "Summe {x}."])),
      K({ px: { min: -6, max: 6 }, py: { min: 1, max: 6 }, x: "py", d1: "abs(px) + py", d2: "py + 1", d3: "if(px == 0, 7, abs(px))", d4: "py + 2" }, ["px != py", "abs(px) != py", "abs(px) != py + 1", "abs(px) != py + 2"],
        T("Şekildeki A({px}, {py}) noktası önce y = x doğrusuna göre, sonra x eksenine göre yansıtılıyor. Son noktanın apsisi kaçtır?",
          "Point A({px}, {py}) is reflected first in the line y = x and then in the x-axis. What is the x-coordinate of the final point?",
          "Der Punkt A({px}, {py}) wird zuerst an der Geraden y = x und dann an der x-Achse gespiegelt. Welche x-Koordinate hat der Endpunkt?"),
        S(["y = x doğrusuna göre yansıma koordinatların yerini değiştirir: ({py}, {px}).", "x eksenine göre yansıma ordinatın işaretini değiştirir: ({py}, {=0-px}).", "Apsis {x}."],
          ["Reflecting in y = x swaps the coordinates: ({py}, {px}).", "Reflecting in the x-axis changes the sign of y: ({py}, {=0-px}).", "x-coordinate {x}."],
          ["Die Spiegelung an y = x vertauscht die Koordinaten: ({py}, {px}).", "Die Spiegelung an der x-Achse ändert das Vorzeichen von y: ({py}, {=0-px}).", "x-Koordinate {x}."])),
    ],
  });

  // ---------- 3) Pisagor bağıntısıyla problemler ----------
  add({
    id: "mat-9-pisagor-model", topic: "mat-geometri", level: 2,
    ...K({ k: { min: 2, max: 30 }, x: "2 * k", d1: "5 * k", d2: "7 * k", d3: "k", d4: "3 * k" }, [],
      T("Dikdörtgen biçimli bir parkın kenarları {=4*k} m ve {=3*k} m'dir (şekil). A köşesinden B köşesine kenarlar boyunca yürümek yerine köşegen boyunca yürüyen biri kaç metre daha az yürür?",
        "A rectangular park measures {=4*k} m by {=3*k} m (figure). Walking from corner A to corner B along the diagonal instead of along the edges saves how many metres?",
        "Ein rechteckiger Park misst {=4*k} m mal {=3*k} m (Abbildung). Wie viele Meter spart man, wenn man von Ecke A nach B diagonal statt an den Rändern entlang geht?"),
      S(["Kenarlar boyunca yol {=4*k} + {=3*k} = {=7*k} m.", "Köşegen √({=16*k*k} + {=9*k*k}) = {=5*k} m (Pisagor).", "Fark {=7*k} − {=5*k} = {x} m."],
        ["Along the edges: {=4*k} + {=3*k} = {=7*k} m.", "Diagonal √({=16*k*k} + {=9*k*k}) = {=5*k} m (Pythagoras).", "Difference {=7*k} − {=5*k} = {x} m."],
        ["An den Rändern: {=4*k} + {=3*k} = {=7*k} m.", "Diagonale √({=16*k*k} + {=9*k*k}) = {=5*k} m (Pythagoras).", "Unterschied {=7*k} − {=5*k} = {x} m."]), { unit: "m" }),
    // Kurgular: parkta köşegen yolu, kayan merdiven, ekran köşegeni, kuzey-doğu yolculuğu, hipotenüs ve bir dik kenardan diğer kenar
    scenarios: [
      {},
      K({ i: { min: 1, max: 2 }, k: { min: 1, max: 3 }, x: "if(i == 1, 2 * k, 7 * k)", d1: "if(i == 1, 4 * k, 5 * k)", d2: "if(i == 1, 6 * k, 12 * k)", d3: "x + k", d4: "if(i == 1, 8 * k, 13 * k)" }, [],
        T("{if:i == 1|{=10*k}|{=13*k}} m uzunluğundaki bir merdiven duvara dayalıdır; ayağı duvardan {if:i == 1|{=6*k}|{=5*k}} m uzaktadır (şekil). Merdivenin ayağı duvardan {if:i == 1|{=8*k}|{=12*k}} m uzaklaşacak şekilde kaydırılırsa üst ucu kaç metre aşağı iner?",
          "A ladder {if:i == 1|{=10*k}|{=13*k}} m long leans on a wall with its foot {if:i == 1|{=6*k}|{=5*k}} m from the wall (figure). If the foot slides out to {if:i == 1|{=8*k}|{=12*k}} m from the wall, how many metres does the top drop?",
          "Eine {if:i == 1|{=10*k}|{=13*k}} m lange Leiter lehnt an einer Wand, ihr Fuß steht {if:i == 1|{=6*k}|{=5*k}} m von der Wand (Abbildung). Rutscht der Fuß auf {if:i == 1|{=8*k}|{=12*k}} m hinaus, um wie viele Meter sinkt das obere Ende?"),
        S(["Başta yükseklik √({if:i == 1|{=10*k}|{=13*k}}² − {if:i == 1|{=6*k}|{=5*k}}²) = {if:i == 1|{=8*k}|{=12*k}} m.", "Sonra yükseklik √({if:i == 1|{=10*k}|{=13*k}}² − {if:i == 1|{=8*k}|{=12*k}}²) = {if:i == 1|{=6*k}|{=5*k}} m.", "İniş {x} m."],
          ["At first the height is √({if:i == 1|{=10*k}|{=13*k}}² − {if:i == 1|{=6*k}|{=5*k}}²) = {if:i == 1|{=8*k}|{=12*k}} m.", "Afterwards √({if:i == 1|{=10*k}|{=13*k}}² − {if:i == 1|{=8*k}|{=12*k}}²) = {if:i == 1|{=6*k}|{=5*k}} m.", "Drop {x} m."],
          ["Anfangs ist die Höhe √({if:i == 1|{=10*k}|{=13*k}}² − {if:i == 1|{=6*k}|{=5*k}}²) = {if:i == 1|{=8*k}|{=12*k}} m.", "Danach √({if:i == 1|{=10*k}|{=13*k}}² − {if:i == 1|{=8*k}|{=12*k}}²) = {if:i == 1|{=6*k}|{=5*k}} m.", "Absinken {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 4 }, s: { min: 1, max: 5 }, a: "s * pick(i, 4, 12, 15, 24)", b: "s * pick(i, 3, 5, 8, 7)", x: "s * pick(i, 5, 13, 17, 25)", d1: "a + b", d2: "x + s", d3: "a", d4: "x - s" }, ["x <= 130"],
        T("Dikdörtgen biçimli bir ekranın genişliği {a} cm, yüksekliği {b} cm'dir (şekil). Ekranın köşegeni kaç cm'dir?",
          "A rectangular screen is {a} cm wide and {b} cm tall (figure). How long is its diagonal in cm?",
          "Ein rechteckiger Bildschirm ist {a} cm breit und {b} cm hoch (Abbildung). Wie lang ist seine Diagonale in cm?"),
        S(["Köşegen, kenarları {a} ve {b} olan dik üçgenin hipotenüsüdür.", "Köşegen² = {a}² + {b}² = {=a*a+b*b}.", "Köşegen {x} cm."],
          ["The diagonal is the hypotenuse of a right triangle with legs {a} and {b}.", "Diagonal² = {a}² + {b}² = {=a*a+b*b}.", "Diagonal {x} cm."],
          ["Die Diagonale ist die Hypotenuse eines rechtwinkligen Dreiecks mit Katheten {a} und {b}.", "Diagonale² = {a}² + {b}² = {=a*a+b*b}.", "Diagonale {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 4 }, s: { min: 1, max: 6 }, a: "s * pick(i, 3, 5, 8, 7)", b: "s * pick(i, 4, 12, 15, 24)", x: "s * pick(i, 5, 13, 17, 25)", d1: "a + b", d2: "b - a", d3: "x + s", d4: "x - s" }, ["x <= 150"],
        T("Bir tekne limandan önce {a} km kuzeye, sonra {b} km doğuya gidiyor (şekil). Tekne limana kuş uçuşu kaç km uzaklıktadır?",
          "A boat sails {a} km north from the harbour and then {b} km east (figure). How far is it from the harbour in a straight line, in km?",
          "Ein Boot fährt vom Hafen {a} km nach Norden und dann {b} km nach Osten (Abbildung). Wie weit ist es in Luftlinie vom Hafen entfernt (km)?"),
        S(["Kuzey ve doğu yönleri dik açı oluşturur.", "Uzaklık² = {a}² + {b}² = {=a*a+b*b}.", "Uzaklık {x} km."],
          ["North and east form a right angle.", "Distance² = {a}² + {b}² = {=a*a+b*b}.", "Distance {x} km."],
          ["Norden und Osten bilden einen rechten Winkel.", "Entfernung² = {a}² + {b}² = {=a*a+b*b}.", "Entfernung {x} km."]), { unit: "km" }),
      K({ i: { min: 1, max: 4 }, s: { min: 1, max: 6 }, p: "s * pick(i, 3, 5, 8, 7)", q: "s * pick(i, 4, 12, 15, 24)", c: "s * pick(i, 5, 13, 17, 25)", x: "q", d1: "c - p", d2: "c + p", d3: "q + s", d4: "p" }, [],
        T("Şekildeki dik üçgende bir dik kenar {p} cm, hipotenüs {c} cm'dir. Diğer dik kenar kaç cm'dir?",
          "In the right triangle shown, one leg is {p} cm and the hypotenuse is {c} cm. How long is the other leg in cm?",
          "Im abgebildeten rechtwinkligen Dreieck ist eine Kathete {p} cm und die Hypotenuse {c} cm lang. Wie lang ist die andere Kathete in cm?"),
        S(["Pisagor: dik kenar² = hipotenüs² − diğer dik kenar².", "{c}² − {p}² = {=c*c-p*p}.", "Dik kenar {x} cm."],
          ["Pythagoras: leg² = hypotenuse² − other leg².", "{c}² − {p}² = {=c*c-p*p}.", "Leg {x} cm."],
          ["Pythagoras: Kathete² = Hypotenuse² − andere Kathete².", "{c}² − {p}² = {=c*c-p*p}.", "Kathete {x} cm."]), { unit: "cm" }),
    ],
  });
})();
