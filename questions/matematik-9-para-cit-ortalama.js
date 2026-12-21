// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, MAT.9 Problemler, MAT.9 Veri): alışverişte ondalık sayılarla para üstü;
// çitte ve yol kenarında direk/ağaç sayısı (aralık sayma); sütun grafiğinde eksik değer ve aritmetik ortalama (şekilli)
// (#279). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-para-cit-ortalama.js parayı kuruş kuruş hesaplayarak, direkleri çit boyunca tek tek dikerek,
// ortalamayı değerleri tek tek toplayarak (eksik değerde aday değerleri deneyerek) bağımsız olarak hesaplar.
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
  const TL = (f, v) => { const t = Number.isInteger(v) ? String(v) : v.toFixed(2); return L(f, t.replace(".", ","), t, t.replace(".", ",")) + " TL"; };
  // etiketler: [[ad, fiyat yazısı]]; banknot: değer ya da null; madeni: [[değer yazısı, adet]]
  const alisveris = (f, etiketler, banknot, o = {}) => {
    const W = 320, s = f.svg(W, 170);
    etiketler.forEach(([ad, fy], i) => { const x = 14 + i * 104; s.add(f.poly([[x, 30], [x + 84, 30], [x + 96, 52], [x + 84, 74], [x, 74]], "obj"), f.poly([[x, 30], [x + 84, 30], [x + 96, 52], [x + 84, 74], [x, 74]], "ln"), f.circle(x + 84, 52, 3, "ln"), f.text(x + 40, 44, ad, { size: 11, cls: "mut" }), f.text(x + 40, 62, fy, { size: 13, cls: "b" })); });
    if (banknot !== null) s.add(f.rect(40, 100, 130, 56, "liq2", 6), f.rect(40, 100, 130, 56, "ln", 6), f.rect(48, 108, 114, 40, "ln", 4), f.text(105, 128, banknot + " TL", { size: 18, cls: "b" }));
    if (o.yan) s.add(f.text(250, 128, o.yan, { size: 13, cls: "b" }));
    return s;
  };
  const madeni = (f, gruplar) => {
    const s = f.svg(320, 150);
    gruplar.forEach(([et, n, r], g) => { const x0 = 30 + g * 100; for (let i = 0; i < n; i++) { const x = x0 + (i % 3) * 22, y = 40 + Math.floor(i / 3) * 24; s.add(f.circle(x, y, r, g === 0 ? "liq2" : g === 1 ? "obj" : "liq3"), f.circle(x, y, r, "ln")); } s.add(f.text(x0 + 22, 130, et + " × " + n, { size: 12, cls: "b" })); });
    return s;
  };
  // çit: düz (n direk), dikdörtgen (a, b, d), daire (n)
  const duzCit = (f, n, o = {}) => {
    const W = 320, s = f.svg(W, 120), x0 = 24, x1 = 296, k = Math.min(n, 16), cift = o.cift;
    [0, cift ? 1 : null].filter((v) => v !== null).forEach((j) => {
      const y = j ? 92 : 46;
      s.add(f.line(x0, y, x1, y, "ln"));
      for (let i = 0; i < k; i++) { const x = x0 + ((x1 - x0) * i) / (k - 1); if (k < n && i === k - 2) { s.add(f.text(x, y - 12, "…", { size: 14 })); continue; } s.add(o.agac ? f.circle(x, y - 10, 7, "liq3") : f.rect(x - 3, y - 18, 6, 22, "liq2"), o.agac ? f.circle(x, y - 10, 7, "ln") : f.rect(x - 3, y - 18, 6, 22, "ln")); }
    });
    if (cift) s.add(f.rect(x0, 52, x1 - x0, 18, "ghost"), f.text(160, 62, L(f, "yol", "road", "Straße"), { size: 11, cls: "mut" }));
    if (o.L) s.add(f.line(x0, cift ? 112 : 72, x1, cift ? 112 : 72, "thin"), f.text(160, cift ? 112 : 72, o.L, { size: 12, halo: true }));
    if (o.ara) s.add(f.text((x0 + x0 + (x1 - x0) / (k - 1)) / 2, 18, o.ara, { size: 11, halo: true }));
    return s;
  };
  const kareCit = (f, a, b, d, o = {}) => {
    const s = f.svg(320, 190), sc = Math.min(240 / a, 130 / b), x0 = 160 - (a * sc) / 2, y0 = 30, W = a * sc, H = b * sc;
    s.add(f.rect(x0, y0, W, H, "liq"), f.rect(x0, y0, W, H, "ln"));
    const nx = a / d, ny = b / d;
    for (let i = 0; i <= nx; i++) [y0, y0 + H].forEach((y) => s.add(f.circle(x0 + (W * i) / nx, y, 3.5, "liq2"), f.circle(x0 + (W * i) / nx, y, 3.5, "ln")));
    for (let j = 1; j < ny; j++) [x0, x0 + W].forEach((x) => s.add(f.circle(x, y0 + (H * j) / ny, 3.5, "liq2"), f.circle(x, y0 + (H * j) / ny, 3.5, "ln")));
    s.add(f.text(160, y0 + H + 18, a + " m", { size: 12 }), f.text(x0 - 8, y0 + H / 2, b + " m", { size: 12, a: "end" }));
    if (o.ara) s.add(f.text(x0 + (W / nx) / 2, y0 - 10, o.ara, { size: 11 }));
    return s;
  };
  const daireCit = (f, n, o = {}) => {
    const s = f.svg(320, 190), cx = 160, cy = 95, R = 70;
    s.add(f.circle(cx, cy, R - 6, "liq"), f.circle(cx, cy, R, "ln"));
    const k = Math.min(n, 24);
    for (let i = 0; i < k; i++) { const t = (2 * Math.PI * i) / k; s.add(f.circle(cx + R * Math.cos(t), cy + R * Math.sin(t), 3.5, "liq2"), f.circle(cx + R * Math.cos(t), cy + R * Math.sin(t), 3.5, "ln")); }
    if (o.ic) s.add(f.text(cx, cy, o.ic, { size: 12, halo: true }));
    return s;
  };
  // sütun grafiği: degerler (null → ?), etiketler; o.ort: ortalama çizgisi yazısı
  const sutun = (f, degerler, adlar, o = {}) => {
    const W = 320, H = 210, n = degerler.length, x0 = 40, y0 = 180, bw = Math.min(40, 240 / n - 10), ym = o.ym || Math.max(...degerler.filter((v) => v !== null), o.tahmin || 0) * 1.2, sy = (y0 - 30) / ym, s = f.svg(W, H);
    s.add(f.arrow(x0, y0, W - 10, y0, "thin", 7), f.arrow(x0, y0, x0, 14, "thin", 7));
    degerler.forEach((v, i) => { const x = x0 + 12 + i * (bw + 10), h = (v === null ? o.tahmin || ym / 2 : v) * sy; s.add(f.rect(x, y0 - h, bw, h, v === null ? "ghost" : o.renk ? o.renk(i) : "liq"), f.rect(x, y0 - h, bw, h, v === null ? "dash" : "ln"), f.text(x + bw / 2, y0 + 12, adlar[i], { size: 11 }), f.text(x + bw / 2, y0 - h - 8, v === null ? "?" : String(v), { size: 11, cls: "b" })); });
    if (o.ort !== undefined) s.add(f.line(x0, y0 - o.ort * sy, W - 14, y0 - o.ort * sy, "dash"), f.text(W - 14, y0 - o.ort * sy - 6, o.ortEt, { size: 11, a: "end", halo: true }));
    if (o.ust) s.add(f.text(W - 12, 14, o.ust, { size: 11, a: "end", cls: "mut" }));
    return s;
  };
  const HARF = ["A", "B", "C", "D", "E", "F"];

  const SEKIL = {
    "mat-9-para-ustu": [
      (v, f) => alisveris(f, [[L(f, "defter", "notebook", "Heft"), TL(f, v.p1)], [L(f, "kalem", "pen", "Stift"), TL(f, v.p2)]], v.B),
      (v, f) => alisveris(f, [[L(f, "1 tane", "each", "Stück"), TL(f, v.u)]], v.B, { yan: "× " + v.q }),
      (v, f) => alisveris(f, [[L(f, "1 kg", "1 kg", "1 kg"), TL(f, v.u)]], v.B, { yan: f.n(v.w, 1) + " kg" }),
      (v, f) => madeni(f, [["1 TL", v.a, 14], ["50 kr", v.b, 12], ["25 kr", v.c, 10]]),
      (v, f) => alisveris(f, [[L(f, "hesap", "bill", "Rechnung"), TL(f, v.Tt)]], null, { yan: v.n + " " + L(f, "kişi", "people", "Personen") }),
    ],
    "mat-9-cit-direk": [
      (v, f) => duzCit(f, v.x, { L: v.L + " m", ara: v.d + " m" }),
      (v, f) => kareCit(f, v.a, v.b, v.d, { ara: v.d + " m" }),
      (v, f) => duzCit(f, v.L / v.d + 1, { cift: true, agac: true, L: v.L + " m", ara: v.d + " m" }),
      (v, f) => daireCit(f, v.x, { ic: v.C + " m" }),
      (v, f) => duzCit(f, v.n, { L: v.L + " m", ara: "?" }),
    ],
    "mat-9-eksik-ortalama": [
      (v, f) => sutun(f, [v.a, v.b, null, v.c, v.e], HARF, { tahmin: v.x, ust: L(f, "ortalama = ", "mean = ", "Mittelwert = ") + v.M }),
      (v, f) => sutun(f, [v.a, v.b, v.c, v.e, null], HARF, { tahmin: v.x, ust: L(f, "ilk 4: ortalama ", "first 4: mean ", "erste 4: Mittelwert ") + v.M1 }),
      (v, f) => sutun(f, [v.a, v.b, v.c, v.e, v.g], HARF, { ust: L(f, "ortalama = ?", "mean = ?", "Mittelwert = ?") }),
      (v, f) => sutun(f, [v.a, v.b, v.w, v.c, v.e], HARF, { renk: (i) => (i === 2 ? "liq2" : "liq"), ust: L(f, "C yanlış yazılmış", "C recorded wrongly", "C falsch notiert") }),
      (v, f) => sutun(f, [v.m1, v.m2], [L(f, "1. grup", "group 1", "Gruppe 1"), L(f, "2. grup", "group 2", "Gruppe 2")], { renk: (i) => (i ? "liq2" : "liq"), ust: v.n1 + " + " + v.n2 + L(f, " kişi", " students", " Lernende") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const KR = (ad) => ({ [ad + "t"]: { min: 3, max: 30 }, [ad + "k"]: { min: 0, max: 3 }, [ad]: `${ad}t + 0.25 * ${ad}k` });

  // ---------- 1) Para üstü ----------
  add({
    id: "mat-9-para-ustu", topic: "mat-sayilar", level: 1, decimals: 2,
    ...K({ ...KR("p1"), ...KR("p2"), j: { min: 1, max: 3 }, B: "pick(j, 50, 100, 200)", x: "B - p1 - p2", d1: "B - p1", d2: "B - p2", d3: "B - p1 - p2 + 1", d4: "B - p1 - p2 - 0.5" }, ["B - p1 - p2 >= 2"],
      T("Şekildeki defter ve kalemi alan Ece kasaya {B} TL veriyor. Ece kaç TL para üstü alır?",
        "Ece buys the notebook and the pen shown and pays with a {B} TL note. How much change does Ece get, in TL?",
        "Ece kauft das abgebildete Heft und den Stift und bezahlt mit einem {B}-TL-Schein. Wie viel Wechselgeld bekommt Ece in TL?"),
      S(["Toplam tutar: {p1} + {p2} = {=p1+p2} TL.", "Para üstü = verilen − tutar.", "{B} − {=p1+p2} = {x} TL."],
        ["Total: {p1} + {p2} = {=p1+p2} TL.", "Change = amount paid − total.", "{B} − {=p1+p2} = {x} TL."],
        ["Summe: {p1} + {p2} = {=p1+p2} TL.", "Wechselgeld = gezahlt − Summe.", "{B} − {=p1+p2} = {x} TL."]), { unit: "TL" }),
    // Kurgular: iki ürün, aynı üründen birkaç tane, kilo ile, cüzdandaki bozuk paralar, hesabı paylaşma
    scenarios: [
      {},
      K({ ...KR("u"), q: { min: 2, max: 6 }, j: { min: 1, max: 3 }, B: "pick(j, 50, 100, 200)", x: "B - q * u", d1: "B - u", d2: "q * u", d3: "B - q * u + u", d4: "B - q * u - u" }, ["B - q * u >= 1"],
        T("Şekildeki üründen {q} tane alan Can kasaya {B} TL veriyor. Can kaç TL para üstü alır?",
          "Can buys {q} of the item shown and pays with a {B} TL note. How much change does Can get, in TL?",
          "Can kauft {q} Stück des abgebildeten Artikels und bezahlt mit {B} TL. Wie viel Wechselgeld bekommt Can in TL?"),
        S(["Tutar: {q} · {u} = {=q*u} TL.", "Para üstü = {B} − {=q*u}.", "Para üstü = {x} TL."],
          ["Total: {q} · {u} = {=q*u} TL.", "Change = {B} − {=q*u}.", "Change = {x} TL."],
          ["Summe: {q} · {u} = {=q*u} TL.", "Wechselgeld = {B} − {=q*u}.", "Wechselgeld = {x} TL."]), { unit: "TL" }),
      K({ ut: { min: 12, max: 60 }, uk: { min: 0, max: 1 }, u: "ut + 0.5 * uk", i: { min: 1, max: 4 }, w: "pick(i, 0.5, 1.5, 2, 2.5)", j: { min: 1, max: 2 }, B: "pick(j, 100, 200)", x: "B - w * u", d1: "B - u", d2: "w * u", d3: "B - w * u - u / 2", d4: "B - 2 * w * u" }, ["B - w * u >= 1", "round(100 * w * u) == 100 * w * u"],
        T("Kilogramı şekildeki fiyattan satılan peynirden {w} kg alan bir müşteri {B} TL veriyor. Müşteri kaç TL para üstü alır?",
          "A customer buys {w} kg of cheese at the price per kilogram shown and pays {B} TL. How much change does the customer get, in TL?",
          "Eine Kundin kauft {w} kg Käse zum abgebildeten Kilopreis und zahlt {B} TL. Wie viel Wechselgeld bekommt sie in TL?"),
        S(["Tutar: {w} · {u} = {=w*u} TL.", "Para üstü = {B} − {=w*u}.", "Para üstü = {x} TL."],
          ["Total: {w} · {u} = {=w*u} TL.", "Change = {B} − {=w*u}.", "Change = {x} TL."],
          ["Summe: {w} · {u} = {=w*u} TL.", "Wechselgeld = {B} − {=w*u}.", "Wechselgeld = {x} TL."]), { unit: "TL" }),
      K({ a: { min: 2, max: 9 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, x: "a + 0.5 * b + 0.25 * c", d1: "a + b + c", d2: "a + 0.5 * b", d3: "a + 0.25 * b + 0.5 * c", d4: "a + 0.5 * b + 0.25 * c + 0.25" }, [],
        T("Şekildeki cüzdanda {a} tane 1 TL, {b} tane 50 kuruş ve {c} tane 25 kuruş vardır. Cüzdanda toplam kaç TL vardır?",
          "The purse holds {a} coins of 1 TL, {b} coins of 50 kuruş and {c} coins of 25 kuruş. How much money is in the purse, in TL?",
          "Im Geldbeutel sind {a} Münzen zu 1 TL, {b} Münzen zu 50 Kuruş und {c} Münzen zu 25 Kuruş. Wie viel Geld ist es insgesamt in TL?"),
        S(["1 TL'likler: {a} TL; 50 kuruşluklar: {b} · 0,5 = {=0.5*b} TL.", "25 kuruşluklar: {c} · 0,25 = {=0.25*c} TL.", "Toplam = {a} + {=0.5*b} + {=0.25*c} = {x} TL."],
          ["1 TL coins: {a} TL; 50 kuruş coins: {b} · 0.5 = {=0.5*b} TL.", "25 kuruş coins: {c} · 0.25 = {=0.25*c} TL.", "Total = {a} + {=0.5*b} + {=0.25*c} = {x} TL."],
          ["1-TL-Münzen: {a} TL; 50-Kuruş-Münzen: {b} · 0,5 = {=0.5*b} TL.", "25-Kuruş-Münzen: {c} · 0,25 = {=0.25*c} TL.", "Summe = {a} + {=0.5*b} + {=0.25*c} = {x} TL."]), { unit: "TL" }),
      K({ n: { min: 2, max: 6 }, kt: { min: 20, max: 90 }, kk: { min: 0, max: 3 }, k: "kt + 0.25 * kk", Tt: "n * k", x: "k", d1: "Tt / (n + 1)", d2: "Tt - n", d3: "k + 0.5", d4: "2 * k" }, [],
        T("{n} arkadaş şekildeki hesabı eşit olarak paylaşıyor. Her biri kaç TL öder?",
          "{n} friends split the bill shown equally. How much does each of them pay, in TL?",
          "{n} Freunde teilen die abgebildete Rechnung gleichmäßig. Wie viel zahlt jede Person in TL?"),
        S(["Kişi başı = hesap ÷ kişi sayısı.", "{Tt} ÷ {n}.", "Her biri {x} TL öder."],
          ["Each pays = bill ÷ number of people.", "{Tt} ÷ {n}.", "Each pays {x} TL."],
          ["Pro Person = Rechnung ÷ Anzahl.", "{Tt} ÷ {n}.", "Jede Person zahlt {x} TL."]), { unit: "TL" }),
    ],
  });

  // ---------- 2) Çit ve direkler ----------
  add({
    id: "mat-9-cit-direk", topic: "mat-problemler", level: 2,
    ...K({ d: { min: 2, max: 5 }, k: { min: 5, max: 20 }, L: "d * k", x: "k + 1", d1: "k", d2: "k - 1", d3: "k + 2", d4: "2 * k" }, [],
      T("{L} m uzunluğundaki düz bir çitin iki ucuna da direk dikilecek ve direkler arası {d} m olacaktır (şekil). Kaç direk gerekir?",
        "A straight fence {L} m long gets a post at each end and the posts are {d} m apart (figure). How many posts are needed?",
        "Ein gerader Zaun von {L} m Länge bekommt an beiden Enden einen Pfosten, die Pfosten stehen {d} m auseinander (Abbildung). Wie viele Pfosten werden gebraucht?"),
      S(["Aralık sayısı: {L} ÷ {d} = {k}.", "Düz çitte iki uç da dolu olduğundan direk sayısı aralık sayısından 1 fazladır.", "Direk sayısı = {k} + 1 = {x}."],
        ["Number of gaps: {L} ÷ {d} = {k}.", "On a straight fence with both ends used, there is one more post than gaps.", "Posts = {k} + 1 = {x}."],
        ["Anzahl der Abstände: {L} ÷ {d} = {k}.", "Bei einem geraden Zaun mit beiden Enden gibt es einen Pfosten mehr als Abstände.", "Pfosten = {k} + 1 = {x}."])),
    // Kurgular: düz çit, dikdörtgen bahçe, yolun iki yanı, dairesel havuz, direk sayısından aralık
    scenarios: [
      {},
      K({ d: { min: 2, max: 5 }, i: { min: 3, max: 12 }, j: { min: 2, max: 8 }, a: "d * i", b: "d * j", x: "2 * (a + b) / d", d1: "2 * (a + b) / d + 4", d2: "2 * (a + b) / d - 4", d3: "(a + b) / d", d4: "a * b / d" }, ["i > j"],
        T("Şekildeki {a} m × {b} m boyutlarındaki dikdörtgen bahçenin çevresine, köşelere de gelecek biçimde {d} m arayla direk dikiliyor. Kaç direk kullanılır?",
          "Posts are placed {d} m apart around the {a} m × {b} m rectangular garden, including the corners. How many posts are used?",
          "Um den rechteckigen Garten {a} m × {b} m werden im Abstand von {d} m Pfosten gesetzt, auch an den Ecken. Wie viele Pfosten werden benutzt?"),
        S(["Çevre: 2 · ({a} + {b}) = {=2*(a+b)} m.", "Kapalı bir çizgide direk sayısı aralık sayısına eşittir.", "Direk sayısı = {=2*(a+b)} ÷ {d} = {x}."],
          ["Perimeter: 2 · ({a} + {b}) = {=2*(a+b)} m.", "On a closed line the number of posts equals the number of gaps.", "Posts = {=2*(a+b)} ÷ {d} = {x}."],
          ["Umfang: 2 · ({a} + {b}) = {=2*(a+b)} m.", "Auf einer geschlossenen Linie gibt es so viele Pfosten wie Abstände.", "Pfosten = {=2*(a+b)} ÷ {d} = {x}."])),
      K({ d: { min: 4, max: 10 }, k: { min: 5, max: 20 }, L: "d * k", x: "2 * (k + 1)", d1: "k + 1", d2: "2 * k", d3: "2 * k + 1", d4: "2 * (k + 2)" }, [],
        T("{L} m uzunluğundaki bir yolun iki yanına, yolun başından sonuna kadar {d} m arayla ağaç dikilecektir (şekil). Toplam kaç ağaç dikilir?",
          "Trees are planted {d} m apart along both sides of a road {L} m long, from its start to its end (figure). How many trees are planted in all?",
          "Entlang beider Seiten einer {L} m langen Straße werden vom Anfang bis zum Ende im Abstand von {d} m Bäume gepflanzt (Abbildung). Wie viele Bäume sind es insgesamt?"),
        S(["Bir yanda aralık sayısı {L} ÷ {d} = {k}, ağaç sayısı {k} + 1 = {=k+1}.", "Yolun iki yanı aynıdır.", "Toplam = 2 · {=k+1} = {x}."],
          ["On one side: {L} ÷ {d} = {k} gaps, {k} + 1 = {=k+1} trees.", "Both sides are the same.", "Total = 2 · {=k+1} = {x}."],
          ["Eine Seite: {L} ÷ {d} = {k} Abstände, {k} + 1 = {=k+1} Bäume.", "Beide Seiten sind gleich.", "Gesamt = 2 · {=k+1} = {x}."])),
      K({ d: { min: 2, max: 5 }, x: { min: 10, max: 24 }, C: "d * x", d1: "x + 1", d2: "x - 1", d3: "2 * x", d4: "x + 2" }, [],
        T("Çevresi {C} m olan şekildeki dairesel havuzun kenarına {d} m arayla lamba dikiliyor. Kaç lamba gerekir?",
          "Lamps are placed {d} m apart around the edge of the circular pool, whose circumference is {C} m. How many lamps are needed?",
          "Am Rand des runden Beckens mit {C} m Umfang werden im Abstand von {d} m Lampen aufgestellt. Wie viele Lampen braucht man?"),
        S(["Kapalı eğride son lamba ilk lambaya komşudur; aralık sayısı = lamba sayısı.", "Aralık sayısı = {C} ÷ {d}.", "Lamba sayısı = {x}."],
          ["On a closed curve the last lamp is next to the first; gaps = lamps.", "Gaps = {C} ÷ {d}.", "Lamps = {x}."],
          ["Auf einer geschlossenen Kurve ist die letzte Lampe Nachbar der ersten; Abstände = Lampen.", "Abstände = {C} ÷ {d}.", "Lampen = {x}."])),
      K({ x: { min: 2, max: 6 }, k: { min: 6, max: 15 }, L: "x * k", n: "k + 1", d1: "L / n", d2: "L / (n + 1)", d3: "x + 1", d4: "2 * x" }, [],
        T("{L} m uzunluğundaki düz bir çite, iki ucuna da gelecek biçimde eşit aralıklarla {n} direk dikilmiştir (şekil). İki komşu direk arası kaç metredir?",
          "{n} posts stand at equal distances along a straight fence {L} m long, one at each end (figure). How far apart are two neighbouring posts, in metres?",
          "Entlang eines geraden Zauns von {L} m Länge stehen {n} Pfosten in gleichen Abständen, je einer an den Enden (Abbildung). Wie weit sind zwei Nachbarpfosten voneinander entfernt, in Metern?"),
        S(["{n} direk arasında {n} − 1 = {k} aralık vardır.", "Aralık = {L} ÷ {k}.", "Aralık = {x} m."],
          ["{n} posts leave {n} − 1 = {k} gaps.", "Gap = {L} ÷ {k}.", "Gap = {x} m."],
          ["{n} Pfosten bilden {n} − 1 = {k} Abstände.", "Abstand = {L} ÷ {k}.", "Abstand = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 3) Eksik değer ve ortalama ----------
  const BES = { a: { min: 3, max: 18 }, b: { min: 3, max: 18 }, c: { min: 3, max: 18 }, e: { min: 3, max: 18 } };
  add({
    id: "mat-9-eksik-ortalama", topic: "mat-veri", level: 2,
    ...K({ ...BES, M: { min: 6, max: 14 }, x: "5 * M - a - b - c - e", d1: "4 * M - a - b - c - e", d2: "M", d3: "5 * M - a - b - c - e + 5", d4: "(a + b + c + e) / 4" }, ["x <= 20", "x >= 2"],
      T("Şekildeki sütun grafiği beş öğrencinin (A–E) bir haftada okuduğu kitap sayısını gösteriyor; C öğrencisinin sütunu silinmiştir. Beş öğrencinin ortalaması {M} kitap olduğuna göre C kaç kitap okumuştur?",
        "The bar chart shows how many books five students (A–E) read in a week; the bar for C has been rubbed out. The mean for the five students is {M} books. How many books did C read?",
        "Das Säulendiagramm zeigt, wie viele Bücher fünf Lernende (A–E) in einer Woche gelesen haben; die Säule von C ist gelöscht. Der Mittelwert der fünf beträgt {M} Bücher. Wie viele Bücher hat C gelesen?"),
      S(["Beş değerin toplamı = ortalama · 5 = {M} · 5 = {=5*M}.", "Bilinen dört değerin toplamı: {a} + {b} + {c} + {e} = {=a+b+c+e}.", "C = {=5*M} − {=a+b+c+e} = {x}."],
        ["Sum of the five values = mean · 5 = {M} · 5 = {=5*M}.", "Sum of the four known values: {a} + {b} + {c} + {e} = {=a+b+c+e}.", "C = {=5*M} − {=a+b+c+e} = {x}."],
        ["Summe der fünf Werte = Mittelwert · 5 = {M} · 5 = {=5*M}.", "Summe der vier bekannten Werte: {a} + {b} + {c} + {e} = {=a+b+c+e}.", "C = {=5*M} − {=a+b+c+e} = {x}."])),
    // Kurgular: eksik değer, yeni değerle ortalama değişimi, ortalamayı hesaplama, yanlış yazılan değer, iki grubun birleşik ortalaması
    scenarios: [
      {},
      K({ ...BES, M1: "(a + b + c + e) / 4", M2: "M1 + 2", x: "5 * M2 - 4 * M1", d1: "M2", d2: "M1 + M2", d3: "5 * M2 - 4 * M1 - 2", d4: "4 * M2 - 4 * M1" }, ["(a + b + c + e) % 4 == 0", "x <= 30"],
        T("Şekildeki grafikte ilk dört öğrencinin (A–D) okuduğu kitap sayılarının ortalaması {M1} kitaptır. E öğrencisi de eklenince ortalama {M2} kitap oluyor. E kaç kitap okumuştur?",
          "In the chart, the mean number of books read by the first four students (A–D) is {M1}. When student E is added, the mean becomes {M2}. How many books did E read?",
          "Im Diagramm beträgt der Mittelwert der ersten vier Lernenden (A–D) {M1} Bücher. Mit E zusammen wird der Mittelwert {M2}. Wie viele Bücher hat E gelesen?"),
        S(["İlk dördün toplamı: 4 · {M1} = {=4*M1}.", "Beşinin toplamı: 5 · {M2} = {=5*M2}.", "E = {=5*M2} − {=4*M1} = {x}."],
          ["Sum of the first four: 4 · {M1} = {=4*M1}.", "Sum of all five: 5 · {M2} = {=5*M2}.", "E = {=5*M2} − {=4*M1} = {x}."],
          ["Summe der ersten vier: 4 · {M1} = {=4*M1}.", "Summe aller fünf: 5 · {M2} = {=5*M2}.", "E = {=5*M2} − {=4*M1} = {x}."])),
      K({ ...BES, g: { min: 3, max: 18 }, x: "(a + b + c + e + g) / 5", d1: "(a + b + c + e + g) / 4", d2: "a + b + c + e + g", d3: "(max(a, b, c, e, g) + min(a, b, c, e, g)) / 2", d4: "(a + b + c + e + g) / 5 + 1" }, ["(a + b + c + e + g) % 5 == 0", "(max(a, b, c, e, g) + min(a, b, c, e, g)) % 2 == 0"],
        T("Şekildeki sütun grafiği beş öğrencinin (A–E) okuduğu kitap sayılarını gösteriyor. Öğrencilerin okuduğu kitap sayılarının aritmetik ortalaması kaçtır?",
          "The bar chart shows the number of books read by five students (A–E). What is the mean number of books read?",
          "Das Säulendiagramm zeigt die Anzahl gelesener Bücher von fünf Lernenden (A–E). Wie groß ist der Mittelwert?"),
        S(["Toplam: {a} + {b} + {c} + {e} + {g} = {=a+b+c+e+g}.", "Öğrenci sayısı 5.", "Ortalama = {=a+b+c+e+g} ÷ 5 = {x}."],
          ["Sum: {a} + {b} + {c} + {e} + {g} = {=a+b+c+e+g}.", "There are 5 students.", "Mean = {=a+b+c+e+g} ÷ 5 = {x}."],
          ["Summe: {a} + {b} + {c} + {e} + {g} = {=a+b+c+e+g}.", "Es sind 5 Lernende.", "Mittelwert = {=a+b+c+e+g} ÷ 5 = {x}."])),
      K({ ...BES, k: { min: 1, max: 3 }, w: { min: 2, max: 10 }, v: "w + 5 * k", M: { min: 6, max: 14 }, x: "M + k", d1: "M - k", d2: "M + 5 * k", d3: "M + k + 1", d4: "M" }, ["(a + b + w + c + e) == 5 * M"],
        T("Şekildeki grafikte beş öğrencinin ortalaması {M} kitap olarak hesaplanmıştır. Sonra C öğrencisinin okuduğu kitap sayısının {v} yerine yanlışlıkla {w} yazıldığı fark ediliyor. Doğru ortalama kaçtır?",
          "The mean of the five students in the chart was calculated as {M} books. Then it turns out that C's value was written as {w} instead of {v}. What is the correct mean?",
          "Der Mittelwert der fünf Lernenden im Diagramm wurde mit {M} Büchern berechnet. Dann stellt sich heraus, dass bei C statt {v} versehentlich {w} notiert wurde. Wie groß ist der richtige Mittelwert?"),
        S(["Yanlış toplam: 5 · {M} = {=5*M}.", "Doğru toplam: {=5*M} − {w} + {v} = {=5*M-w+v}.", "Doğru ortalama = {=5*M-w+v} ÷ 5 = {x}."],
          ["Wrong sum: 5 · {M} = {=5*M}.", "Correct sum: {=5*M} − {w} + {v} = {=5*M-w+v}.", "Correct mean = {=5*M-w+v} ÷ 5 = {x}."],
          ["Falsche Summe: 5 · {M} = {=5*M}.", "Richtige Summe: {=5*M} − {w} + {v} = {=5*M-w+v}.", "Richtiger Mittelwert = {=5*M-w+v} ÷ 5 = {x}."])),
      K({ n1: { min: 10, max: 30 }, n2: { min: 10, max: 30 }, m1: { min: 50, max: 90 }, m2: { min: 50, max: 90 }, x: "(n1 * m1 + n2 * m2) / (n1 + n2)", d1: "(m1 + m2) / 2", d2: "(n1 * m2 + n2 * m1) / (n1 + n2)", d3: "max(m1, m2)", d4: "(n1 * m1 + n2 * m2) / (n1 + n2) + 1" }, ["(n1 * m1 + n2 * m2) % (n1 + n2) == 0", "n1 != n2", "abs(m1 - m2) >= 6", "(m1 + m2) % 2 == 0", "(n1 * m2 + n2 * m1) % (n1 + n2) == 0"],
        T("Şekildeki grafik iki sınıfın sınav ortalamalarını gösteriyor: {n1} kişilik 1. grubun ortalaması {m1}, {n2} kişilik 2. grubun ortalaması {m2}. İki grubun birlikte ortalaması kaçtır?",
          "The chart shows the test means of two classes: group 1 with {n1} students has mean {m1}, group 2 with {n2} students has mean {m2}. What is the mean of both groups together?",
          "Das Diagramm zeigt die Testmittelwerte zweier Klassen: Gruppe 1 mit {n1} Lernenden hat {m1}, Gruppe 2 mit {n2} Lernenden hat {m2}. Wie groß ist der gemeinsame Mittelwert?"),
        S(["1. grubun puan toplamı: {n1} · {m1} = {=n1*m1}; 2. grubun: {n2} · {m2} = {=n2*m2}.", "Toplam kişi: {=n1+n2}.", "Ortalama = ({=n1*m1} + {=n2*m2}) ÷ {=n1+n2} = {x}."],
          ["Total score of group 1: {n1} · {m1} = {=n1*m1}; group 2: {n2} · {m2} = {=n2*m2}.", "Total students: {=n1+n2}.", "Mean = ({=n1*m1} + {=n2*m2}) ÷ {=n1+n2} = {x}."],
          ["Punktsumme Gruppe 1: {n1} · {m1} = {=n1*m1}; Gruppe 2: {n2} · {m2} = {=n2*m2}.", "Lernende insgesamt: {=n1+n2}.", "Mittelwert = ({=n1*m1} + {=n2*m2}) ÷ {=n1+n2} = {x}."])),
    ],
  });
})();
