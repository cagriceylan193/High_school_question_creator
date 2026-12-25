// MATEMATİK · 9. sınıf (Maarif MAT.9 Problemler, Sayılar ve Cebir): aynı ya da ters yönde hareket, yetişme ve pistte
// karşılaşma; üslü sayılarla katlanarak büyüme ve katlama; bütçe ve sınırlarla birinci dereceden eşitsizlik problemleri
// (şekilli) (#288). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-yetisme-katlanma-butce.js araçları saniye saniye ilerleterek, büyümeyi adım adım çarparak ve
// eşitsizlikleri tam sayıları tek tek deneyerek bağımsız olarak hesaplar.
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
  // yol: iki araç, oklar, aralarındaki uzaklık
  const arac = (f, s, x, y, ad, cls) => s.add(f.rect(x - 18, y - 10, 36, 20, cls || "liq", 5), f.rect(x - 18, y - 10, 36, 20, "ln", 5), f.circle(x - 10, y + 12, 4, "obj"), f.circle(x + 10, y + 12, 4, "obj"), f.text(x, y + 1, ad, { size: 11, cls: "b" }));
  const yol = (f, o) => {
    const s = f.svg(320, 160);
    s.add(f.line(14, 100, 306, 100, "ln thick"), f.line(14, 118, 306, 118, "dash"));
    (o.araclar || []).forEach(([x, ad, yon, hiz, cls]) => { arac(f, s, x, 84, ad, cls); s.add(yon > 0 ? f.arrow(x + 22, 70, x + 52, 70, "acc") : f.arrow(x - 22, 70, x - 52, 70, "acc"), f.text(yon > 0 ? x + 37 : x - 37, 60, hiz, { size: 11, cls: "b" })); });
    (o.olcu || []).forEach(([x1, x2, et]) => s.add(f.line(x1, 136, x2, 136, "thin"), f.line(x1, 130, x1, 142, "thin"), f.line(x2, 130, x2, 142, "thin"), f.text((x1 + x2) / 2, 152, et, { size: 11, cls: "b" })));
    (o.ek || []).forEach((e) => s.add(e));
    if (o.ust) s.add(f.text(160, 20, o.ust, { size: 11, cls: "mut" }));
    return s;
  };
  // dairesel pist
  const pist = (f, o) => {
    const s = f.svg(320, 200), cx = 160, cy = 92, R = 58;
    s.add(f.circle(cx, cy, R + 10, "liq"), f.circle(cx, cy, R - 10, "ghost"), f.circle(cx, cy, R + 10, "ln"), f.circle(cx, cy, R - 10, "ln"), f.line(cx, cy + R - 10, cx, cy + R + 10, "ln thick"));
    s.add(f.text(cx, cy - 6, o.cevre, { size: 12, cls: "b" }), f.text(cx, cy + 12, L(f, "pist", "track", "Bahn"), { size: 10, cls: "mut" }));
    s.add(f.circle(cx - 12, cy + R, 6, "liq2"), f.circle(cx - 12, cy + R, 6, "ln"), f.circle(cx + 12, cy + R, 6, "liq3"), f.circle(cx + 12, cy + R, 6, "ln"));
    s.add(f.arrow(cx - 30, cy + R + 24, cx - 70, cy + R + 8, "acc"), f.text(cx - 104, cy + R + 30, o.v1, { size: 11, cls: "b" }));
    if (o.ters) s.add(f.arrow(cx + 30, cy + R + 24, cx + 70, cy + R + 8, "acc"), f.text(cx + 104, cy + R + 30, o.v2, { size: 11, cls: "b" }));
    else s.add(f.arrow(cx + 70, cy + R + 8, cx + 30, cy + R + 24, "acc"), f.text(cx + 104, cy + R + 30, o.v2, { size: 11, cls: "b" }));
    if (o.alt) s.add(f.text(160, 14, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // ikiye/üçe dallanan ağaç (adım sayısı en çok 4 çizilir)
  const agac = (f, dal, adim, o = {}) => {
    const s = f.svg(320, 190), g = Math.min(adim, dal === 2 ? 4 : 3), dy = 130 / g;
    let kat = [[160, 30]];
    s.add(f.circle(160, 30, 6, "liq3"), f.circle(160, 30, 6, "ln"));
    for (let k = 1; k <= g; k++) { const n = Math.pow(dal, k), w = 290 / n, yeni = []; for (let i = 0; i < n; i++) yeni.push([15 + w * (i + 0.5), 30 + dy * k]); yeni.forEach(([x, y], i) => { const [px, py] = kat[Math.floor(i / dal)]; s.add(f.line(px, py, x, y, "thin"), f.circle(x, y, Math.max(2, 6 - k), "liq2")); }); kat = yeni; }
    if (adim > g) s.add(f.text(300, 30 + dy * g + 4, "…", { size: 14 }));
    if (o.ust) s.add(f.text(10, 34, o.ust, { size: 11, cls: "b", a: "start" }));
    if (o.alt) s.add(f.text(160, 184, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // katlanan kâğıt: üst üste katmanlar
  const kagit = (f, o) => {
    const s = f.svg(320, 170);
    for (let i = 0; i < 6; i++) s.add(f.rect(40 + i * 4, 40 + i * 12, 120, 10, i % 2 ? "liq" : "liq2", 2), f.rect(40 + i * 4, 40 + i * 12, 120, 10, "ln", 2));
    s.add(f.arrow(190, 80, 230, 80, "acc"), f.text(255, 64, o.sag1, { size: 12, cls: "b" }), f.text(255, 96, o.sag2, { size: 11, cls: "mut" }));
    if (o.alt) s.add(f.text(160, 160, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // küp ya da kare levha
  const levha = (f, o) => {
    const s = f.svg(320, 210), x = 100, y = 36, k = 120, n = Math.min(o.n || 1, 9);
    s.add(f.rect(x, y, k, k, "liq"), f.rect(x, y, k, k, "ln thick"));
    for (let i = 1; i < n; i++) s.add(f.line(x + (k * i) / n, y, x + (k * i) / n, y + k, "thin"), f.line(x, y + (k * i) / n, x + k, y + (k * i) / n, "thin"));
    if (o.kup) s.add(f.poly([[x, y], [x + 30, y - 20], [x + k + 30, y - 20], [x + k, y]], "liq2"), f.poly([[x + k, y], [x + k + 30, y - 20], [x + k + 30, y + k - 20], [x + k, y + k]], "liq3"), f.polyline([[x, y], [x + 30, y - 20], [x + k + 30, y - 20], [x + k + 30, y + k - 20], [x + k, y + k]], "ln thick"), f.line(x + k, y, x + k + 30, y - 20, "ln thick"));
    s.add(f.text(x + k / 2, y + k + 20, o.kenar, { size: 12, cls: "b" }));
    if (o.sag) s.add(f.text(160, y + k + 42, o.sag, { size: 11, cls: "mut" }));
    return s;
  };
  // bütçe şeridi: dolu kısımlar ve kalan
  const serit = (f, parca, top, o = {}) => {
    const s = f.svg(320, 150), x0 = 20, w = 280, X = (v) => x0 + (v / top) * w;
    let t = 0;
    parca.forEach(([d, cls, et]) => { s.add(f.rect(X(t), 56, X(t + d) - X(t), 34, cls), f.rect(X(t), 56, X(t + d) - X(t), 34, "ln")); if (et) s.add(f.text((X(t) + X(t + d)) / 2, 77, et, { size: 11, cls: "b", halo: true })); t += d; });
    s.add(f.rect(x0, 56, w, 34, "dash"), f.text(x0, 46, "0", { size: 10, a: "start" }), f.text(x0 + w, 46, o.ustSag || String(top), { size: 11, cls: "b", a: "end" }));
    if (o.ust) s.add(f.text(160, 20, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 122, o.alt, { size: 11, cls: "mut" }));
    return s;
  };

  const KMS = (f, v) => v + L(f, " km/sa", " km/h", " km/h");
  const MDK = (f, v) => v + L(f, " m/dk", " m/min", " m/min");
  const SEKIL = {
    "mat-9-hareket-yetisme": [
      (v, f) => yol(f, { araclar: [[200, "A", 1, KMS(f, v.v1)], [70, "B", 1, KMS(f, v.v2), "liq3"]], olcu: [[70, 200, L(f, "B çıkarken A " + v.v1 * v.t0 + " km önde", "A is " + v.v1 * v.t0 + " km ahead", "A ist " + v.v1 * v.t0 + " km voraus")]], ust: L(f, "aynı yön", "same direction", "gleiche Richtung") }),
      (v, f) => yol(f, { araclar: [[50, "A", 1, KMS(f, v.v1)], [270, "B", -1, KMS(f, v.v2), "liq3"]], olcu: [[50, 270, v.D + " km"]], ust: L(f, "karşılıklı", "towards each other", "aufeinander zu") }),
      (v, f) => pist(f, { cevre: v.C + " m", v1: MDK(f, v.v1), v2: MDK(f, v.v2), alt: L(f, "aynı yönde koşuyorlar", "running the same way", "laufen in dieselbe Richtung") }),
      (v, f) => pist(f, { cevre: v.C + " m", v1: MDK(f, v.v1), v2: MDK(f, v.v2), ters: true, alt: L(f, "zıt yönlerde koşuyorlar", "running opposite ways", "laufen gegenläufig") }),
      (v, f) => { const s = f.svg(320, 160); s.add(f.rect(150, 40, 130, 70, "liq3"), f.path("M150 110 L150 62 Q215 20 280 62 L280 110", "ln thick"), f.line(10, 100, 310, 100, "ln"), f.text(215, 30, L(f, "tünel " + v.Lt + " m", "tunnel " + v.Lt + " m", "Tunnel " + v.Lt + " m"), { size: 11, cls: "b" })); for (let i = 0; i < 4; i++) s.add(f.rect(14 + i * 30, 80, 26, 18, "liq", 3), f.rect(14 + i * 30, 80, 26, 18, "ln", 3)); s.add(f.arrow(130, 70, 146, 70, "acc"), f.line(14, 124, 130, 124, "thin"), f.text(72, 140, L(f, "tren " + v.Ltr + " m", "train " + v.Ltr + " m", "Zug " + v.Ltr + " m"), { size: 11, cls: "b" }), f.text(72, 70, v.v + " m/s", { size: 11, cls: "b" })); return s; },
    ],
    "mat-9-us-katlanma": [
      (v, f) => agac(f, 2, v.k, { ust: String(v.N0), alt: L(f, "her " + v.d + " dakikada iki katı", "doubles every " + v.d + " min", "verdoppelt sich alle " + v.d + " min") }),
      (v, f) => kagit(f, { sag1: L(f, "n katlama", "n folds", "n Faltungen"), sag2: L(f, "katman > " + v.Lk, "layers > " + v.Lk, "Lagen > " + v.Lk), alt: L(f, "her katlamada katman sayısı iki katına çıkar", "each fold doubles the layers", "jede Faltung verdoppelt die Lagen") }),
      (v, f) => agac(f, 3, v.n, { alt: L(f, "her kişi 3 yeni kişiye iletiyor", "each person passes it to 3 new people", "jede Person gibt es an 3 neue weiter") }),
      (v, f) => levha(f, { kup: true, kenar: "2^" + v.a + " cm", sag: L(f, "hacim = 2^? cm³", "volume = 2^? cm³", "Volumen = 2^? cm³") }),
      (v, f) => levha(f, { n: 3, kenar: "3^" + v.a + " cm", sag: L(f, "küçük kare: 3^" + v.b + " cm", "small square: 3^" + v.b + " cm", "kleines Quadrat: 3^" + v.b + " cm") }),
    ],
    "mat-9-esitsizlik-butce": [
      (v, f) => serit(f, [[v.F, "liq3", L(f, "giriş", "entry", "Eintritt")], [v.p, "liq", ""], [v.p, "liq", ""], [v.B - v.F - 2 * v.p, "ghost", "…"]], v.B, { ustSag: v.B + " TL", ust: L(f, "bütçe", "budget", "Budget"), alt: L(f, "her bilet " + v.p + " TL", "each ticket " + v.p + " TL", "jedes Ticket " + v.p + " TL") }),
      (v, f) => { const s = f.svg(320, 180), X = (m) => 40 + m * (250 / (2 * v.x)), Y = (c) => 150 - c * (120 / (v.m2 * 2 * v.x)); s.add(f.arrow(40, 150, 300, 150, "thin"), f.arrow(40, 150, 40, 20, "thin"), f.text(300, 166, L(f, "dk", "min", "min"), { size: 11 }), f.text(34, 22, "TL", { size: 11, a: "end" })); s.add(f.line(X(0), Y(v.a), X(2 * v.x), Y(v.a + v.m1 * 2 * v.x), "plot"), f.line(X(0), Y(0), X(2 * v.x), Y(v.m2 * 2 * v.x), "acc"), f.text(X(2 * v.x) - 4, Y(v.a + v.m1 * 2 * v.x) + 16, "A", { size: 12, cls: "b", a: "end" }), f.text(X(2 * v.x) - 10, Y(v.m2 * 2 * v.x) - 6, "B", { size: 12, cls: "b", a: "end" }), f.text(170, 176, L(f, "A ne zaman daha ucuz?", "when is A cheaper?", "wann ist A billiger?"), { size: 11, cls: "mut" })); return s; },
      (v, f) => serit(f, [[v.s1, "liq", String(v.s1)], [v.s2, "liq", String(v.s2)], [3 * v.T - v.s1 - v.s2, "liq3", "?"]], 300, { ustSag: "300", ust: L(f, "üç sınavın toplamı ≥ " + 3 * v.T, "sum of three exams ≥ " + 3 * v.T, "Summe dreier Prüfungen ≥ " + 3 * v.T) }),
      (v, f) => serit(f, [[v.c, "liq3", L(f, "yük", "cargo", "Fracht")], [v.w, "liq", ""], [v.w, "liq", ""], [v.W - v.c - 2 * v.w, "ghost", "…"]], v.W, { ustSag: v.W + " kg", ust: L(f, "asansör sınırı", "lift limit", "Aufzug-Grenze"), alt: L(f, "kişi başı " + v.w + " kg", v.w + " kg per person", v.w + " kg pro Person") }),
      (v, f) => serit(f, [[v.S0, "liq3", String(v.S0)], [v.G - v.S0, "ghost", L(f, "her hafta +" + v.s, "+" + v.s + " each week", "+" + v.s + " pro Woche")]], v.G, { ustSag: v.G + " TL", ust: L(f, "birikim hedefi", "savings goal", "Sparziel"), alt: L(f, "kaç hafta?", "how many weeks?", "wie viele Wochen?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const SA = { tr: "saat", en: "h", de: "h" };
  const DK = { tr: "dakika", en: "min", de: "min" };

  // ---------- 1) Hareket: yetişme ve karşılaşma ----------
  add({
    id: "mat-9-hareket-yetisme", topic: "mat-problemler", level: 2,
    ...K({ a1: { min: 8, max: 16 }, b1: { min: 2, max: 8 }, v1: "5 * a1", w: "5 * b1", v2: "v1 + w", t0: { min: 1, max: 4 }, x: "v1 * t0 / w", d1: "t0", d2: "x + t0", d3: "v1 * t0 / v2", d4: "x + 1" }, ["(v1 * t0) % w == 0", "v1 * t0 / w <= 12"],
      T("A aracı saatte {v1} km hızla yola çıkıyor. {t0} saat sonra aynı noktadan B aracı aynı yönde saatte {v2} km hızla yola çıkıyor (şekil). B, A'ya yola çıktıktan kaç saat sonra yetişir?",
        "Car A sets off at {v1} km/h. {t0} hours later, car B leaves the same point in the same direction at {v2} km/h (figure). How many hours after setting off does B catch up with A?",
        "Auto A fährt mit {v1} km/h los. {t0} Stunden später startet Auto B am selben Punkt in dieselbe Richtung mit {v2} km/h (Abbildung). Wie viele Stunden nach seinem Start holt B das Auto A ein?"),
      S(["B çıkarken A, {v1} · {t0} = {=v1*t0} km öndedir.", "B her saatte aradaki farkı {v2} − {v1} = {w} km kapatır.", "Süre = {=v1*t0} ÷ {w} = {x} saat."],
        ["When B starts, A is {v1} · {t0} = {=v1*t0} km ahead.", "B closes the gap by {v2} − {v1} = {w} km each hour.", "Time = {=v1*t0} ÷ {w} = {x} h."],
        ["Beim Start von B ist A {v1} · {t0} = {=v1*t0} km voraus.", "B holt pro Stunde {v2} − {v1} = {w} km auf.", "Zeit = {=v1*t0} ÷ {w} = {x} h."]), { unit: SA }),
    // Kurgular: aynı yönde yetişme, karşılıklı karşılaşma, pistte tur bindirme, pistte zıt yönde karşılaşma, tünelden geçen tren
    scenarios: [
      {},
      K({ a1: { min: 6, max: 18 }, a2: { min: 6, max: 18 }, v1: "5 * a1", v2: "5 * a2", t: { min: 2, max: 6 }, D: "(v1 + v2) * t", x: "t", d1: "D / v1", d2: "D / v2", d3: "t + 1", d4: "2 * t" }, ["v1 != v2", "D % v1 != 0", "D % v2 != 0"],
        T("Aralarında {D} km bulunan iki şehirden A aracı saatte {v1} km, B aracı saatte {v2} km hızla aynı anda birbirine doğru yola çıkıyor (şekil). Araçlar kaç saat sonra karşılaşır?",
          "Two towns are {D} km apart. Car A (at {v1} km/h) and car B (at {v2} km/h) leave at the same time towards each other (figure). After how many hours do they meet?",
          "Zwei Städte liegen {D} km auseinander. Auto A ({v1} km/h) und Auto B ({v2} km/h) fahren gleichzeitig aufeinander zu (Abbildung). Nach wie vielen Stunden begegnen sie sich?"),
        S(["Araçlar her saatte aradaki yolu {v1} + {v2} = {=v1+v2} km kısaltır.", "Süre = {D} ÷ {=v1+v2}.", "Süre = {x} saat."],
          ["Each hour the gap shrinks by {v1} + {v2} = {=v1+v2} km.", "Time = {D} ÷ {=v1+v2}.", "Time = {x} h."],
          ["Pro Stunde schrumpft der Abstand um {v1} + {v2} = {=v1+v2} km.", "Zeit = {D} ÷ {=v1+v2}.", "Zeit = {x} h."]), { unit: SA }),
      K({ a2: { min: 10, max: 20 }, b1: { min: 2, max: 8 }, v2: "10 * a2", w: "10 * b1", v1: "v2 + w", k: { min: 2, max: 12 }, C: "w * k", x: "k", d1: "C / v2", d2: "C / v1", d3: "k + 2", d4: "2 * k" }, ["C >= 200", "C % v2 != 0", "C % v1 != 0"],
        T("Çevresi {C} m olan dairesel bir pistte iki koşucu aynı noktadan aynı anda, aynı yönde koşmaya başlıyor; hızları dakikada {v1} m ve {v2} m'dir (şekil). Hızlı olan, yavaş olanı ilk kez kaç dakika sonra yakalar?",
          "On a circular track {C} m around, two runners start together from the same point in the same direction, at {v1} m/min and {v2} m/min (figure). After how many minutes does the faster one first catch the slower one?",
          "Auf einer Rundbahn von {C} m starten zwei Laufende gleichzeitig am selben Punkt in dieselbe Richtung, mit {v1} m/min und {v2} m/min (Abbildung). Nach wie vielen Minuten holt die schnellere Person die langsamere erstmals ein?"),
        S(["Yakalamak için hızlı koşucu bir tur fazla koşmalı: {C} m fark.", "Her dakika fark {v1} − {v2} = {w} m artar.", "Süre = {C} ÷ {w} = {x} dakika."],
          ["To catch up, the faster runner must gain one full lap: {C} m.", "The gap grows by {v1} − {v2} = {w} m each minute.", "Time = {C} ÷ {w} = {x} min."],
          ["Zum Einholen muss die schnellere Person eine Runde gutmachen: {C} m.", "Der Vorsprung wächst pro Minute um {v1} − {v2} = {w} m.", "Zeit = {C} ÷ {w} = {x} min."]), { unit: DK }),
      K({ a1: { min: 10, max: 25 }, a2: { min: 10, max: 25 }, v1: "10 * a1", v2: "10 * a2", k: { min: 2, max: 6 }, C: "(v1 + v2) * k", x: "k", d1: "C / v1", d2: "C / (v1 - v2)", d3: "k + 1", d4: "2 * k" }, ["v1 > v2", "C % (v1 - v2) == 0", "C % v1 != 0"],
        T("Çevresi {C} m olan dairesel bir pistte iki bisikletli aynı noktadan aynı anda zıt yönlerde hareket ediyor; hızları dakikada {v1} m ve {v2} m'dir (şekil). İlk kez kaç dakika sonra karşılaşırlar?",
          "On a circular track {C} m around, two cyclists start together from the same point in opposite directions, at {v1} m/min and {v2} m/min (figure). After how many minutes do they first meet?",
          "Auf einer Rundbahn von {C} m starten zwei Radfahrende gleichzeitig am selben Punkt in entgegengesetzte Richtungen, mit {v1} m/min und {v2} m/min (Abbildung). Nach wie vielen Minuten begegnen sie sich erstmals?"),
        S(["Zıt yönde giderken ikisinin aldığı yolların toplamı bir tur olunca karşılaşırlar.", "Her dakika birlikte {v1} + {v2} = {=v1+v2} m yol alırlar.", "Süre = {C} ÷ {=v1+v2} = {x} dakika."],
          ["Moving in opposite directions, they meet when their distances add up to one lap.", "Together they cover {v1} + {v2} = {=v1+v2} m each minute.", "Time = {C} ÷ {=v1+v2} = {x} min."],
          ["Gegenläufig begegnen sie sich, wenn ihre Wege zusammen eine Runde ergeben.", "Zusammen legen sie pro Minute {v1} + {v2} = {=v1+v2} m zurück.", "Zeit = {C} ÷ {=v1+v2} = {x} min."]), { unit: DK }),
      K({ i: { min: 1, max: 4 }, v: "pick(i, 10, 15, 20, 25)", a: { min: 6, max: 16 }, b: { min: 12, max: 48 }, Ltr: "v * a", Lt: "v * b", x: "(Ltr + Lt) / v", d1: "Lt / v", d2: "Ltr / v", d3: "(Lt - Ltr) / v", d4: "x + 10" }, ["Lt > Ltr", "Lt <= 1200"],
        T("Uzunluğu {Ltr} m olan bir tren saniyede {v} m sabit hızla {Lt} m uzunluğundaki bir tünele giriyor (şekil). Trenin önü tünele girdiği andan, arkası tünelden çıktığı ana kadar kaç saniye geçer?",
          "A train {Ltr} m long travels at a constant {v} m/s into a tunnel {Lt} m long (figure). How many seconds pass from the moment the front enters until the back leaves the tunnel?",
          "Ein {Ltr} m langer Zug fährt mit konstant {v} m/s in einen {Lt} m langen Tunnel (Abbildung). Wie viele Sekunden vergehen, bis das Zugende den Tunnel verlässt, gerechnet ab der Einfahrt der Spitze?"),
        S(["Trenin önü tünel boyunu, ardından da tren kendi boyunu gitmelidir.", "Toplam yol = {Lt} + {Ltr} = {=Lt+Ltr} m.", "Süre = {=Lt+Ltr} ÷ {v} = {x} saniye."],
          ["The front must travel the tunnel's length and then the train's own length.", "Total distance = {Lt} + {Ltr} = {=Lt+Ltr} m.", "Time = {=Lt+Ltr} ÷ {v} = {x} s."],
          ["Die Spitze muss die Tunnellänge und danach noch die Zuglänge zurücklegen.", "Gesamtweg = {Lt} + {Ltr} = {=Lt+Ltr} m.", "Zeit = {=Lt+Ltr} ÷ {v} = {x} s."]), { unit: { tr: "saniye", en: "s", de: "s" } }),
    ],
  });

  // ---------- 2) Üslü sayılarla büyüme ----------
  add({
    id: "mat-9-us-katlanma", topic: "mat-sayilar", level: 1,
    ...K({ N0: { min: 2, max: 50 }, i: { min: 1, max: 4 }, d: "pick(i, 10, 15, 20, 30)", k: { min: 3, max: 8 }, T: "d * k", x: "N0 * pow(2, k)", d1: "N0 * 2 * k", d2: "N0 * pow(2, k - 1)", d3: "N0 + pow(2, k)", d4: "N0 * pow(2, k + 1)" }, [],
      T("Bir laboratuvar kabında başlangıçta {N0} bakteri var ve bakteri sayısı her {d} dakikada iki katına çıkıyor (şekil). {T} dakika sonra kapta kaç bakteri olur?",
        "A dish starts with {N0} bacteria, and the number doubles every {d} minutes (figure). How many bacteria are there after {T} minutes?",
        "In einer Schale sind anfangs {N0} Bakterien, und ihre Zahl verdoppelt sich alle {d} Minuten (Abbildung). Wie viele Bakterien sind es nach {T} Minuten?"),
      S(["{T} dakikada {T} ÷ {d} = {k} kez ikiye katlanır.", "Sayı = {N0} · 2^{k} = {N0} · {=pow(2,k)}.", "Bakteri sayısı {x}."],
        ["In {T} minutes it doubles {T} ÷ {d} = {k} times.", "Number = {N0} · 2^{k} = {N0} · {=pow(2,k)}.", "There are {x} bacteria."],
        ["In {T} Minuten verdoppelt sie sich {T} ÷ {d} = {k}-mal.", "Anzahl = {N0} · 2^{k} = {N0} · {=pow(2,k)}.", "Es sind {x} Bakterien."]), { unit: { tr: "bakteri", en: "bacteria", de: "Bakterien" } }),
    // Kurgular: iki katına çıkan bakteri, katlama sayısı, üçe dallanan zincir, küpün hacminin üssü, karelere bölünen levha
    scenarios: [
      {},
      K({ n: { min: 4, max: 10 }, j: { min: 1, max: 9 }, Lk: "pow(2, n - 1) + j * pow(2, n - 1) / 10", x: "n", d1: "n - 1", d2: "n + 1", d3: "2 * n", d4: "n + 2" }, ["Lk == round(Lk)", "Lk < pow(2, n)"],
        T("Bir kâğıt her katlandığında üst üste duran katman sayısı iki katına çıkıyor (şekil). Katman sayısının {Lk} sayısını geçmesi için kâğıt en az kaç kez katlanmalıdır?",
          "Each time a sheet of paper is folded, the number of layers doubles (figure). What is the least number of folds needed for the number of layers to exceed {Lk}?",
          "Bei jeder Faltung verdoppelt sich die Zahl der Papierlagen (Abbildung). Wie oft muss man mindestens falten, damit es mehr als {Lk} Lagen sind?"),
        S(["n katlamadan sonra katman sayısı 2^n olur.", "2^{=n-1} = {=pow(2,n-1)} ≤ {Lk}, 2^{n} = {=pow(2,n)} > {Lk}.", "En az {x} katlama gerekir."],
          ["After n folds there are 2^n layers.", "2^{=n-1} = {=pow(2,n-1)} ≤ {Lk}, while 2^{n} = {=pow(2,n)} > {Lk}.", "At least {x} folds are needed."],
          ["Nach n Faltungen sind es 2^n Lagen.", "2^{=n-1} = {=pow(2,n-1)} ≤ {Lk}, aber 2^{n} = {=pow(2,n)} > {Lk}.", "Es sind mindestens {x} Faltungen nötig."]), { unit: { tr: "katlama", en: "folds", de: "Faltungen" } }),
      K({ n: { min: 3, max: 7 }, x: "pow(3, n)", d1: "3 * n", d2: "pow(3, n - 1)", d3: "pow(n, 3)", d4: "pow(3, n + 1)" }, [],
        T("Bir duyuru zincirinde ilk kişi mesajı 3 yeni kişiye iletiyor; mesajı alan her kişi de 3 yeni kişiye iletiyor (şekil). {n}. adımda mesajı yeni alan kaç kişi olur?",
          "In a message chain, the first person sends a message to 3 new people, and everyone who receives it sends it to 3 new people (figure). How many people newly receive it in step {n}?",
          "In einer Nachrichtenkette schickt die erste Person eine Nachricht an 3 neue Personen, und jede, die sie erhält, schickt sie an 3 neue weiter (Abbildung). Wie viele Personen erhalten sie in Schritt {n} neu?"),
        S(["1. adımda 3, 2. adımda 3 · 3 = 9 kişi.", "Her adımda sayı 3 ile çarpılır: {n}. adımda 3^{n}.", "3^{n} = {x} kişi."],
          ["Step 1: 3 people; step 2: 3 · 3 = 9.", "Each step multiplies by 3: in step {n} there are 3^{n}.", "3^{n} = {x} people."],
          ["Schritt 1: 3, Schritt 2: 3 · 3 = 9.", "Jeder Schritt multipliziert mit 3: in Schritt {n} sind es 3^{n}.", "3^{n} = {x} Personen."]), { unit: { tr: "kişi", en: "people", de: "Personen" } }),
      K({ a: { min: 2, max: 9 }, x: "3 * a", d1: "a + 3", d2: "a * a * a", d3: "2 * a", d4: "3 * a + 1" }, [],
        T("Kenar uzunluğu 2^{a} cm olan bir küpün hacmi 2^m cm³ biçiminde yazılırsa m kaçtır (şekil)?",
          "A cube has edge length 2^{a} cm. If its volume is written as 2^m cm³, what is m (figure)?",
          "Ein Würfel hat die Kantenlänge 2^{a} cm. Schreibt man sein Volumen als 2^m cm³, wie groß ist m (Abbildung)?"),
        S(["Küpün hacmi kenar uzunluğunun küpüdür: (2^{a})³.", "Üssün üssü çarpılır: (2^{a})³ = 2^({a} · 3).", "m = {x}."],
          ["A cube's volume is its edge cubed: (2^{a})³.", "Powers of powers multiply: (2^{a})³ = 2^({a} · 3).", "m = {x}."],
          ["Das Volumen ist die Kante hoch drei: (2^{a})³.", "Potenzen von Potenzen multiplizieren sich: (2^{a})³ = 2^({a} · 3).", "m = {x}."])),
      K({ a: { min: 3, max: 6 }, g: { min: 1, max: 3 }, b: "a - g", x: "pow(9, g)", d1: "pow(3, g)", d2: "3 * g", d3: "pow(9, g + 1)", d4: "pow(3, 2 * g + 1)" }, ["b >= 1"],
        T("Kenarı 3^{a} cm olan kare biçimindeki bir levha, kenarı 3^{b} cm olan eş karelere bölünüyor (şekil). Kaç küçük kare elde edilir?",
          "A square sheet with side 3^{a} cm is cut into equal squares with side 3^{b} cm (figure). How many small squares are there?",
          "Eine quadratische Platte mit Seite 3^{a} cm wird in gleiche Quadrate mit Seite 3^{b} cm zerlegt (Abbildung). Wie viele kleine Quadrate entstehen?"),
        S(["Bir kenara 3^{a} ÷ 3^{b} = 3^{g} kare sığar.", "Kare sayısı (3^{g})² = 3^{=2*g}.", "3^{=2*g} = {x} kare."],
          ["Along one side fit 3^{a} ÷ 3^{b} = 3^{g} squares.", "Number of squares (3^{g})² = 3^{=2*g}.", "3^{=2*g} = {x} squares."],
          ["Auf eine Seite passen 3^{a} ÷ 3^{b} = 3^{g} Quadrate.", "Anzahl (3^{g})² = 3^{=2*g}.", "3^{=2*g} = {x} Quadrate."]), { unit: { tr: "kare", en: "squares", de: "Quadrate" }, level: 2 }),
    ],
  });

  // ---------- 3) Eşitsizlik ve bütçe ----------
  add({
    id: "mat-9-esitsizlik-butce", topic: "mat-cebir", level: 1,
    ...K({ bb: { min: 30, max: 150 }, ff: { min: 2, max: 15 }, pp: { min: 5, max: 18 }, B: "10 * bb", F: "10 * ff", p: "5 * pp", x: "floor((B - F) / p)", d1: "floor(B / p)", d2: "x + 1", d3: "x - 1", d4: "ceil((B - F) / p) + 1" }, ["(B - F) % p != 0", "x >= 4", "x <= 40"],
      T("Bir lunaparka girişi {F} TL, içerideki her oyuncak bileti {p} TL'dir. {B} TL'si olan biri girişi ödedikten sonra en çok kaç bilet alabilir (şekil)?",
        "Entry to a fair costs {F} TL and every ride ticket inside costs {p} TL. Someone with {B} TL pays the entry. What is the largest number of tickets they can buy (figure)?",
        "Der Eintritt in einen Freizeitpark kostet {F} TL, jedes Fahrticket drinnen {p} TL. Jemand mit {B} TL zahlt den Eintritt. Wie viele Tickets kann diese Person höchstens kaufen (Abbildung)?"),
      S(["n bilet için harcama: {F} + {p}n ≤ {B}.", "{p}n ≤ {=B-F} ⇒ n ≤ {=B-F} ÷ {p}.", "n tam sayı olduğundan en çok {x} bilet."],
        ["Spending on n tickets: {F} + {p}n ≤ {B}.", "{p}n ≤ {=B-F} ⇒ n ≤ {=B-F} ÷ {p}.", "n is a whole number, so at most {x} tickets."],
        ["Ausgaben für n Tickets: {F} + {p}n ≤ {B}.", "{p}n ≤ {=B-F} ⇒ n ≤ {=B-F} ÷ {p}.", "n ist ganzzahlig, also höchstens {x} Tickets."]), { unit: { tr: "bilet", en: "tickets", de: "Tickets" } }),
    // Kurgular: bütçeyle en çok bilet, tarifelerin karşılaştırılması, ortalama için en düşük not, asansörde en çok kişi, birikim için en az hafta
    scenarios: [
      {},
      K({ aa: { min: 4, max: 20 }, a: "10 * aa", m1: { min: 1, max: 3 }, e: { min: 1, max: 3 }, m2: "m1 + e", x: "floor(a / e) + 1", d1: "floor(a / e)", d2: "floor(a / m2) + 1", d3: "a", d4: "x + 5" }, ["a % e != 0"],
        T("A tarifesinde aylık {a} TL sabit ücret ve dakikası {m1} TL, B tarifesinde sabit ücret olmadan dakikası {m2} TL'dir (şekil). Bir ayda en az kaç tam dakika konuşulursa A tarifesi daha ucuz olur?",
          "Plan A costs {a} TL a month plus {m1} TL per minute; plan B has no monthly fee and costs {m2} TL per minute (figure). What is the least whole number of minutes in a month for which plan A is cheaper?",
          "Tarif A kostet {a} TL im Monat plus {m1} TL pro Minute; Tarif B hat keine Grundgebühr und kostet {m2} TL pro Minute (Abbildung). Ab wie vielen ganzen Minuten im Monat ist Tarif A billiger?"),
        S(["x dakika için: {a} + {m1}x < {m2}x.", "{a} < {e}x ⇒ x > {a} ÷ {e}.", "En küçük tam sayı x = {x}."],
          ["For x minutes: {a} + {m1}x < {m2}x.", "{a} < {e}x ⇒ x > {a} ÷ {e}.", "The least whole number is x = {x}."],
          ["Für x Minuten: {a} + {m1}x < {m2}x.", "{a} < {e}x ⇒ x > {a} ÷ {e}.", "Die kleinste ganze Zahl ist x = {x}."]), { unit: DK, level: 2 }),
      K({ s1: { min: 40, max: 95 }, s2: { min: 40, max: 95 }, T: { min: 60, max: 85 }, x: "3 * T - s1 - s2", d1: "T", d2: "2 * T - s1", d3: "(s1 + s2) / 2", d4: "x + 3" }, ["x <= 100", "x >= 30", "(s1 + s2) % 2 == 0", "s1 != s2"],
        T("Bir öğrenci üç sınavın ortalamasının en az {T} olmasını istiyor. İlk iki sınavdan {s1} ve {s2} aldığına göre üçüncü sınavdan en az kaç alması gerekir (şekil)?",
          "A student wants the average of three exams to be at least {T}. With {s1} and {s2} in the first two, what is the lowest score needed in the third (figure)?",
          "Eine Schülerin oder ein Schüler möchte in drei Prüfungen einen Schnitt von mindestens {T}. Mit {s1} und {s2} in den ersten beiden: Wie viele Punkte braucht es in der dritten mindestens (Abbildung)?"),
        S(["Ortalama en az {T}: ({s1} + {s2} + y) ÷ 3 ≥ {T}.", "{=s1+s2} + y ≥ {=3*T}.", "y ≥ {x}; en az {x} puan."],
          ["Average at least {T}: ({s1} + {s2} + y) ÷ 3 ≥ {T}.", "{=s1+s2} + y ≥ {=3*T}.", "y ≥ {x}; at least {x} points."],
          ["Schnitt mindestens {T}: ({s1} + {s2} + y) ÷ 3 ≥ {T}.", "{=s1+s2} + y ≥ {=3*T}.", "y ≥ {x}; mindestens {x} Punkte."]), { unit: { tr: "puan", en: "points", de: "Punkte" } }),
      K({ ww: { min: 12, max: 24 }, cc: { min: 5, max: 25 }, j: { min: 1, max: 5 }, W: "50 * ww", c: "10 * cc", w: "pick(j, 70, 75, 80, 85, 90)", x: "floor((W - c) / w)", d1: "floor(W / w)", d2: "x + 1", d3: "x - 1", d4: "ceil((W - c) / w) + 1" }, ["(W - c) % w != 0"],
        T("Bir yük asansörünün taşıma sınırı {W} kg'dır. Asansörde {c} kg'lık yük varken, her biri {w} kg kabul edilen en çok kaç kişi binebilir (şekil)?",
          "A goods lift can carry at most {W} kg. With {c} kg of cargo already inside, how many people, counted as {w} kg each, can get in at most (figure)?",
          "Ein Lastenaufzug trägt höchstens {W} kg. Mit {c} kg Fracht darin: Wie viele Personen, je mit {w} kg gerechnet, dürfen höchstens einsteigen (Abbildung)?"),
        S(["n kişiyle: {c} + {w}n ≤ {W}.", "{w}n ≤ {=W-c} ⇒ n ≤ {=W-c} ÷ {w}.", "En çok {x} kişi."],
          ["With n people: {c} + {w}n ≤ {W}.", "{w}n ≤ {=W-c} ⇒ n ≤ {=W-c} ÷ {w}.", "At most {x} people."],
          ["Mit n Personen: {c} + {w}n ≤ {W}.", "{w}n ≤ {=W-c} ⇒ n ≤ {=W-c} ÷ {w}.", "Höchstens {x} Personen."]), { unit: { tr: "kişi", en: "people", de: "Personen" } }),
      K({ s0: { min: 5, max: 40 }, ss: { min: 3, max: 15 }, gg: { min: 8, max: 30 }, S0: "10 * s0", s: "10 * ss", G: "100 * gg", x: "ceil((G - S0) / s)", d1: "floor((G - S0) / s)", d2: "ceil(G / s)", d3: "x + 2", d4: "x - 2" }, ["(G - S0) % s != 0", "x >= 5", "x <= 60", "6 * S0 >= G"],
        T("Kumbarasında {S0} TL olan biri her hafta {s} TL daha biriktiriyor. Birikimin en az {G} TL olması için en az kaç hafta gerekir (şekil)?",
          "Someone has {S0} TL in a money box and saves {s} TL more every week. What is the least number of weeks needed to have at least {G} TL (figure)?",
          "Jemand hat {S0} TL in der Spardose und spart jede Woche {s} TL dazu. Wie viele Wochen braucht es mindestens für mindestens {G} TL (Abbildung)?"),
        S(["n hafta sonra: {S0} + {s}n ≥ {G}.", "{s}n ≥ {=G-S0} ⇒ n ≥ {=G-S0} ÷ {s}.", "n tam sayı olduğundan en az {x} hafta."],
          ["After n weeks: {S0} + {s}n ≥ {G}.", "{s}n ≥ {=G-S0} ⇒ n ≥ {=G-S0} ÷ {s}.", "n is whole, so at least {x} weeks."],
          ["Nach n Wochen: {S0} + {s}n ≥ {G}.", "{s}n ≥ {=G-S0} ⇒ n ≥ {=G-S0} ÷ {s}.", "n ist ganzzahlig, also mindestens {x} Wochen."]), { unit: { tr: "hafta", en: "weeks", de: "Wochen" } }),
    ],
  });
})();
