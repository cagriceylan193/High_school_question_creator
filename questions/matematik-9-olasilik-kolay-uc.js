// MATEMATİK · 9. sınıf (Maarif MAT.9.7 veriden olasılığa: teorik olasılık, örnek uzay, olası ve istenen
// sonuçlar, tümleyen; koşullu olasılık yoktur), kolay düzey: torbadan bilye çekme; harf kartları; çark, zar ve
// madenî para deneylerinde tek adımlı olasılık (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-olasilik-kolay-uc.js örnek uzayı (bilyeler, harfler,
// çark dilimleri, zar ve para sonuçları) gerçekten listeleyip istenen sonuçları sayar.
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
  const cark = (f, s, cx, cy, r, etiket, renk) => {
    const n = etiket.length;
    etiket.forEach((e, i) => { const a0 = (2 * Math.PI * i) / n - Math.PI / 2, a1 = (2 * Math.PI * (i + 1)) / n - Math.PI / 2, p = [[cx, cy]]; for (let k = 0; k <= 12; k++) { const a = a0 + ((a1 - a0) * k) / 12; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } s.add(f.poly(p, renk && renk[i] ? renk[i] : (i % 2 ? "liq" : "liq2")), f.poly(p, "thin")); const am = (a0 + a1) / 2; s.add(f.text(cx + 0.62 * r * Math.cos(am), cy + 0.62 * r * Math.sin(am) + 4, e, { size: 11 })); });
    s.add(f.circle(cx, cy, r, "ln"), f.circle(cx, cy, 3, "dot"));
  };
  const kartlar = (f, etiket, not) => {
    const n = etiket.length, w = Math.min(40, 270 / n - 6), s = f.svg(310, not ? 120 : 100), x0 = 155 - (n * (w + 6) - 6) / 2;
    etiket.forEach((e, i) => s.add(f.rect(x0 + i * (w + 6), 24, w, 56, "liq"), f.rect(x0 + i * (w + 6), 24, w, 56, "thin"), f.text(x0 + i * (w + 6) + w / 2, 57, String(e), { size: 13, cls: "b" })));
    if (not) s.add(f.text(155, 108, not, { size: 11, cls: "mut" }));
    return s;
  };
  const agac = (f, katlar, not) => {
    const s = f.svg(310, 240), X = [20, 105, 190, 275];
    let onceki = [[X[0], 110]];
    katlar.forEach((k, d) => { const sayi = onceki.length * k.length, yeni = []; for (let i = 0; i < sayi; i++) { const y = 18 + ((i + 0.5) * 184) / sayi, ata = onceki[Math.floor(i / k.length)]; s.add(f.line(ata[0] + 6, ata[1], X[d + 1] - 10, y, "thin")); if (sayi <= 12) s.add(f.text(X[d + 1], y + 4, k[i % k.length], { size: sayi > 8 ? 9 : 11, halo: true })); yeni.push([X[d + 1] + 8, y]); } onceki = yeni; });
    if (not) s.add(f.text(155, 232, not, { size: 11, cls: "mut" }));
    return s;
  };
  const torba3 = (f, sayi, not) => { const s = f.svg(310, 186), cls = ["liq2", "liq", "thin"], top = sayi.reduce((p, q) => p + q, 0); s.add(f.rect(95, 24, 120, 132, "thin")); let i = 0; sayi.forEach((n, c) => { for (let j = 0; j < n; j++, i++) { const x = 110 + (i % 5) * 22, y = 142 - Math.floor(i / 5) * 22; s.add(f.circle(x, y, 9, cls[c]), f.circle(x, y, 9, "thin")); } }); s.add(f.text(155, 178, not, { size: 11, cls: "mut" })); return s; };
  const KELIME = ["MATEMATİK", "OLASILIK", "GEOMETRİ", "İSTATİSTİK", "ALGORİTMA", "KÜMELER", "ARALIK", "FONKSİYON", "ÇEMBER", "KAREKÖK"];

  const SEKIL = {
    "mat-9-torba-kolay": [
      (v, f) => torba3(f, [v.r, v.b, v.g], L(f, "turuncu: kırmızı, mavi: mavi, beyaz: beyaz", "orange: red, blue: blue, white: white", "orange: rot, blau: blau, weiß: weiß")),
      (v, f) => torba3(f, [v.r, v.b, v.g], L(f, v.r + " kırmızı, " + v.b + " mavi, " + v.g + " beyaz", v.r + " red, " + v.b + " blue, " + v.g + " white", v.r + " rot, " + v.b + " blau, " + v.g + " weiß")),
      (v, f) => torba3(f, [v.r, v.b, v.g], L(f, "kırmızı, mavi ve beyaz şekerler", "red, blue and white sweets", "rote, blaue und weiße Bonbons")),
      (v, f) => torba3(f, [v.r, 0, 0], L(f, v.r + " kırmızı bilye ve bilinmeyen sayıda mavi bilye", v.r + " red marbles and an unknown number of blue", v.r + " rote Kugeln und unbekannt viele blaue")),
      (v, f) => torba3(f, [v.r, v.b, 0], L(f, v.r + " kırmızı, " + v.b + " mavi; " + v.k + " kırmızı eklenecek", v.r + " red, " + v.b + " blue; " + v.k + " red to be added", v.r + " rot, " + v.b + " blau; " + v.k + " rote kommen dazu")),
    ],
    "mat-9-harf-kart-kolay": [
      (v, f) => kartlar(f, KELIME[v.jw - 1].split(""), L(f, "kartlar ters çevrilip karıştırılıyor", "cards turned over and shuffled", "Karten umgedreht und gemischt")),
      (v, f) => kartlar(f, KELIME[v.jw - 1].split(""), L(f, "bir kart rastgele çekiliyor", "one card drawn at random", "eine Karte zufällig gezogen")),
      (v, f) => kartlar(f, KELIME[v.jw - 1].split(""), L(f, "sesli harfler: A, E, I, İ, O, Ö, U, Ü", "vowels: A, E, I, İ, O, Ö, U, Ü", "Vokale: A, E, I, İ, O, Ö, U, Ü")),
      (v, f) => kartlar(f, KELIME[v.jw - 1].split(""), L(f, "bazı harfler birden çok kartta", "some letters appear on several cards", "manche Buchstaben auf mehreren Karten")),
      (v, f) => kartlar(f, KELIME[v.jw - 1].split(""), L(f, "ilk harf: " + KELIME[v.jw - 1][0], "first letter: " + KELIME[v.jw - 1][0], "erster Buchstabe: " + KELIME[v.jw - 1][0])),
    ],
    "mat-9-cark-zar-kolay": [
      (v, f) => { const s = f.svg(310, 190); cark(f, s, 155, 92, 75, Array.from({ length: v.n }, (_, i) => String(i + 1)), Array.from({ length: v.n }, (_, i) => (i % 2 ? "liq2" : "liq"))); s.add(f.text(155, 184, L(f, v.n + " eş dilimli çark", "spinner with " + v.n + " equal sectors", "Glücksrad mit " + v.n + " gleichen Feldern"), { size: 11, cls: "mut" })); return s; },
      (v, f) => { const s = f.svg(310, 190); cark(f, s, 155, 92, 75, Array.from({ length: v.n }, (_, i) => String(i + 1)), Array.from({ length: v.n }, (_, i) => (i + 1 > v.k ? "liq2" : "liq"))); s.add(f.text(155, 184, L(f, v.n + " eş dilimli çark", "spinner with " + v.n + " equal sectors", "Glücksrad mit " + v.n + " gleichen Feldern"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kartlar(f, [1, 2, 3, 4, 5, 6], L(f, "zarın yüzleri", "faces of the die", "Seiten des Würfels")),
      (v, f) => { const s = f.svg(310, 190); cark(f, s, 155, 92, 75, Array.from({ length: v.n }, () => ""), Array.from({ length: v.n }, (_, i) => (i < v.k ? "liq2" : "liq"))); s.add(f.text(155, 184, L(f, "turuncu dilim: kırmızı", "orange sector: red", "orange Feld: rot"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kartlar(f, Array.from({ length: v.n }, () => "T/Y"), L(f, v.n + " madenî para (T: tura, Y: yazı)", v.n + " coins (T: heads, Y: tails)", v.n + " Münzen (T: Kopf, Y: Zahl)")),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  const KEL = "{if:jw == 1|MATEMATİK|}{if:jw == 2|OLASILIK|}{if:jw == 3|GEOMETRİ|}{if:jw == 4|İSTATİSTİK|}{if:jw == 5|ALGORİTMA|}{if:jw == 6|KÜMELER|}{if:jw == 7|ARALIK|}{if:jw == 8|FONKSİYON|}{if:jw == 9|ÇEMBER|}{if:jw == 10|KAREKÖK|}";
  const HRF = "{if:jw == 1|T|}{if:jw == 2|L|}{if:jw == 3|E|}{if:jw == 4|T|}{if:jw == 5|A|}{if:jw == 6|E|}{if:jw == 7|A|}{if:jw == 8|O|}{if:jw == 9|E|}{if:jw == 10|K|}";
  const IL = "{if:jw == 1|M|}{if:jw == 2|O|}{if:jw == 3|G|}{if:jw == 4|İ|}{if:jw == 5|A|}{if:jw == 6|K|}{if:jw == 7|A|}{if:jw == 8|F|}{if:jw == 9|Ç|}{if:jw == 10|K|}";
  const KB = { jw: { min: 1, max: 10 }, n: "pick(jw, 9, 8, 8, 10, 9, 7, 6, 9, 6, 7)", sv: "pick(jw, 4, 4, 4, 4, 4, 3, 3, 3, 2, 3)" };

  // ---------- 1) Torbadan bilye ----------
  add({
    id: "mat-9-torba-kolay", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ r: { min: 2, max: 8 }, b: { min: 2, max: 8 }, g: { min: 1, max: 6 }, t: "r + b + g", x: "r / t", d1: "b / t", d2: "r / (b + g)", d3: "1 / t", d4: "(r + b) / t" }, ["t <= 20", "d1 != x"],
      T("Bir sınıfta piyango için kullanılan kutuda {r} kırmızı, {b} mavi ve {g} beyaz top vardır; kırmızı top çeken öğrenci kitap kazanır (şekil). Kutuya bakmadan bir top çeken öğrencinin kitap kazanma olasılığı kaçtır?",
        "A class raffle box holds {r} red, {b} blue and {g} white balls; a student who draws a red ball wins a book (figure). What is the probability that a student drawing one ball without looking wins a book?",
        "In einer Losbox einer Klasse sind {r} rote, {b} blaue und {g} weiße Bälle; wer einen roten zieht, gewinnt ein Buch (Abbildung). Wie groß ist die Wahrscheinlichkeit, ohne hinzusehen ein Buch zu gewinnen?"),
      S(["Tüm toplar eş olasılıklıdır: {r} + {b} + {g} = {t} sonuç.", "Kazandıran sonuçlar {r} kırmızı toptur.", "Olasılık {r}/{t} = {=r/t:k}."],
        ["All balls are equally likely: {r} + {b} + {g} = {t} outcomes.", "The winning outcomes are the {r} red balls.", "Probability {r}/{t} = {=r/t:k}."],
        ["Alle Bälle sind gleich wahrscheinlich: {r} + {b} + {g} = {t} Ergebnisse.", "Günstig sind die {r} roten Bälle.", "Wahrscheinlichkeit {r}/{t} = {=r/t:k}."])),
    // Kurgular: kırmızı çekme, kırmızı olmama, kırmızı veya mavi, olasılıktan mavi bilye sayısı, bilye eklenince yeni olasılık
    scenarios: [
      {},
      K({ r: { min: 2, max: 8 }, b: { min: 2, max: 8 }, g: { min: 1, max: 6 }, t: "r + b + g", x: "(b + g) / t", d1: "r / t", d2: "b / t", d3: "(b + g) / r", d4: "g / t" }, ["t <= 20", "d1 != x"],
        T("{r} kırmızı, {b} mavi ve {g} beyaz bilye bulunan bir torbadan rastgele bir bilye çekiliyor (şekil). Çekilen bilyenin kırmızı olmama olasılığı kaçtır?",
          "One marble is drawn at random from a bag with {r} red, {b} blue and {g} white marbles (figure). What is the probability that it is not red?",
          "Aus einem Beutel mit {r} roten, {b} blauen und {g} weißen Kugeln wird zufällig eine gezogen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass sie nicht rot ist?"),
        S(["Kırmızı olmayan bilyeler mavi ve beyazlardır: {=b+g} tane.", "Toplam {t} bilye.", "Olasılık {=b+g}/{t} = {=(b+g)/t:k}; bu, 1 − {=r/t:k} ile aynıdır."],
          ["The marbles that are not red are the blue and white ones: {=b+g}.", "There are {t} marbles.", "Probability {=b+g}/{t} = {=(b+g)/t:k}, the same as 1 − {=r/t:k}."],
          ["Nicht rot sind die blauen und weißen Kugeln: {=b+g}.", "Insgesamt {t} Kugeln.", "Wahrscheinlichkeit {=b+g}/{t} = {=(b+g)/t:k}, also 1 − {=r/t:k}."])),
      K({ r: { min: 2, max: 8 }, b: { min: 2, max: 8 }, g: { min: 1, max: 6 }, t: "r + b + g", x: "(r + b) / t", d1: "r / t", d2: "b / t", d3: "r * b / (t * t)", d4: "g / t" }, ["t <= 20", "d1 != d2"],
        T("Bir kavanozda {r} kırmızı, {b} mavi ve {g} beyaz şeker vardır (şekil). Bakmadan alınan bir şekerin kırmızı ya da mavi olma olasılığı kaçtır?",
          "A jar holds {r} red, {b} blue and {g} white sweets (figure). What is the probability that a sweet taken without looking is red or blue?",
          "In einem Glas sind {r} rote, {b} blaue und {g} weiße Bonbons (Abbildung). Wie groß ist die Wahrscheinlichkeit, ohne hinzusehen ein rotes oder blaues zu nehmen?"),
        S(["Bir şeker hem kırmızı hem mavi olamaz; iki olayın sonuçları toplanır.", "İstenen sonuçlar {r} + {b} = {=r+b}; toplam {t}.", "Olasılık {=r+b}/{t} = {=(r+b)/t:k}."],
          ["A sweet cannot be both red and blue, so the outcomes add up.", "Wanted outcomes {r} + {b} = {=r+b}; total {t}.", "Probability {=r+b}/{t} = {=(r+b)/t:k}."],
          ["Ein Bonbon kann nicht zugleich rot und blau sein; die Ergebnisse werden addiert.", "Günstig {r} + {b} = {=r+b}; insgesamt {t}.", "Wahrscheinlichkeit {=r+b}/{t} = {=(r+b)/t:k}."])),
      K({ k: { min: 1, max: 4 }, u: { min: 2, max: 5 }, jr: { min: 1, max: 3 }, r: "k * jr", t: "u * jr", x: "t - r", d1: "t", d2: "r", d3: "x + 1", d4: "u" }, ["k < u", "d4 != x", "d4 != d3", "d4 != d2", "d4 != d1"],
        T("Bir torbada {r} kırmızı bilye ve bir miktar mavi bilye vardır (şekil). Torbadan rastgele çekilen bir bilyenin kırmızı olma olasılığı {=r/t:k} olduğuna göre torbada kaç mavi bilye vardır?",
          "A bag holds {r} red marbles and some blue marbles (figure). If the probability of drawing a red marble at random is {=r/t:k}, how many blue marbles are in the bag?",
          "Ein Beutel enthält {r} rote und einige blaue Kugeln (Abbildung). Die Wahrscheinlichkeit, eine rote zu ziehen, ist {=r/t:k}. Wie viele blaue Kugeln sind im Beutel?"),
        S(["Toplam bilye sayısı a olsun: {r} / a = {=r/t:k}.", "a = {t}.", "Mavi bilye {t} − {r} = {x}."],
          ["Let the total be a: {r} / a = {=r/t:k}.", "a = {t}.", "Blue marbles {t} − {r} = {x}."],
          ["Die Gesamtzahl sei a: {r} / a = {=r/t:k}.", "a = {t}.", "Blaue Kugeln {t} − {r} = {x}."])),
      K({ r: { min: 1, max: 6 }, b: { min: 2, max: 8 }, k: { min: 1, max: 5 }, t: "r + b", x: "(r + k) / (t + k)", d1: "(r + k) / t", d2: "r / (t + k)", d3: "r / t", d4: "k / (t + k)" }, ["d1 < 1", "d4 != d2", "d4 != d3"],
        T("Bir torbada {r} kırmızı ve {b} mavi bilye vardır. Torbaya {k} kırmızı bilye daha ekleniyor (şekil). Bu durumda rastgele çekilen bir bilyenin kırmızı olma olasılığı kaçtır?",
          "A bag holds {r} red and {b} blue marbles. {k} more red marbles are added (figure). What is now the probability that a marble drawn at random is red?",
          "Ein Beutel enthält {r} rote und {b} blaue Kugeln. Es kommen {k} rote Kugeln dazu (Abbildung). Wie groß ist jetzt die Wahrscheinlichkeit, eine rote zu ziehen?"),
        S(["Eklemeden sonra kırmızı bilye {r} + {k} = {=r+k} tane.", "Toplam bilye {t} + {k} = {=t+k} tane.", "Olasılık {=r+k}/{=t+k} = {=(r+k)/(t+k):k}."],
          ["After adding, there are {r} + {k} = {=r+k} red marbles.", "In total {t} + {k} = {=t+k} marbles.", "Probability {=r+k}/{=t+k} = {=(r+k)/(t+k):k}."],
          ["Danach gibt es {r} + {k} = {=r+k} rote Kugeln.", "Insgesamt {t} + {k} = {=t+k} Kugeln.", "Wahrscheinlichkeit {=r+k}/{=t+k} = {=(r+k)/(t+k):k}."])),
    ],
  });

  // ---------- 2) Harf kartları ----------
  add({
    id: "mat-9-harf-kart-kolay", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ ...KB, x: "sv / n", d1: "1 / n", d2: "(n - sv) / n", d3: "sv / (n - sv)", d4: "1 / sv" }, ["d2 != x", "d4 != x", "d4 != d3"],
      T(`Şekildeki kartların her birinde ${KEL} sözcüğünün bir harfi yazılıdır. Kartlar ters çevrilip karıştırılıyor ve bir kart çekiliyor. Çekilen kartta sesli harf bulunma olasılığı kaçtır?`,
        `Each card in the figure shows one letter of the word ${KEL}. The cards are turned over and shuffled, and one is drawn. What is the probability that the card shows a vowel?`,
        `Jede Karte der Abbildung zeigt einen Buchstaben des Wortes ${KEL}. Die Karten werden umgedreht und gemischt, und eine wird gezogen. Wie groß ist die Wahrscheinlichkeit für einen Vokal?`),
      S(["Kart sayısı {n}; her kart eş olasılıklıdır.", "Sesli harfli kartlar {sv} tanedir.", "Olasılık {sv}/{n} = {=sv/n:k}."],
        ["There are {n} cards, all equally likely.", "{sv} cards show a vowel.", "Probability {sv}/{n} = {=sv/n:k}."],
        ["Es gibt {n} Karten, alle gleich wahrscheinlich.", "{sv} Karten zeigen einen Vokal.", "Wahrscheinlichkeit {sv}/{n} = {=sv/n:k}."])),
    // Kurgular: sesli harf, belirli bir harf, sessiz harf, birden çok kez geçen harf, sözcüğün ilk harfi
    scenarios: [
      {},
      K({ ...KB, c: "pick(jw, 2, 2, 2, 3, 2, 2, 2, 2, 2, 3)", x: "c / n", d1: "1 / n", d2: "c / (n - c)", d3: "(n - c) / n", d4: "1 / c" }, ["d4 != x", "d4 != d3"],
        T(`${KEL} sözcüğünün harfleri ayrı kartlara yazılıp karıştırılıyor (şekil). Rastgele çekilen bir kartta ${HRF} harfi bulunma olasılığı kaçtır?`,
          `The letters of the word ${KEL} are written on separate cards and shuffled (figure). What is the probability that a card drawn at random shows the letter ${HRF}?`,
          `Die Buchstaben des Wortes ${KEL} stehen auf einzelnen Karten, die gemischt werden (Abbildung). Wie groß ist die Wahrscheinlichkeit, den Buchstaben ${HRF} zu ziehen?`),
        S([`${HRF} harfi {c} kartta yazılıdır.`, "Toplam kart sayısı {n}.", "Olasılık {c}/{n} = {=c/n:k}."],
          [`The letter ${HRF} is on {c} cards.`, "There are {n} cards.", "Probability {c}/{n} = {=c/n:k}."],
          [`Der Buchstabe ${HRF} steht auf {c} Karten.`, "Es gibt {n} Karten.", "Wahrscheinlichkeit {c}/{n} = {=c/n:k}."])),
      K({ ...KB, x: "(n - sv) / n", d1: "sv / n", d2: "(n - sv) / (n + sv)", d3: "1 / n", d4: "(n - sv - 1) / n" }, ["d1 != x", "d4 != d1", "d4 > 0"],
        T(`${KEL} sözcüğünün her harfi bir karta yazılmıştır; sesli harfler A, E, I, İ, O, Ö, U ve Ü harfleridir (şekil). Rastgele çekilen bir kartta sessiz harf bulunma olasılığı kaçtır?`,
          `Each letter of the word ${KEL} is on a card; the Turkish vowels are A, E, I, İ, O, Ö, U and Ü (figure). What is the probability that a card drawn at random shows a consonant?`,
          `Jeder Buchstabe des Wortes ${KEL} steht auf einer Karte; die türkischen Vokale sind A, E, I, İ, O, Ö, U und Ü (Abbildung). Wie groß ist die Wahrscheinlichkeit, einen Konsonanten zu ziehen?`),
        S(["{n} karttan {sv} tanesinde sesli harf vardır.", "Sessiz harfli kartlar {n} − {sv} = {=n-sv} tanedir.", "Olasılık {=n-sv}/{n} = {=(n-sv)/n:k}."],
          ["{sv} of the {n} cards show a vowel.", "So {n} − {sv} = {=n-sv} cards show a consonant.", "Probability {=n-sv}/{n} = {=(n-sv)/n:k}."],
          ["{sv} der {n} Karten zeigen einen Vokal.", "Also zeigen {n} − {sv} = {=n-sv} Karten einen Konsonanten.", "Wahrscheinlichkeit {=n-sv}/{n} = {=(n-sv)/n:k}."])),
      K({ ...KB, c: "pick(jw, 6, 4, 2, 8, 2, 2, 2, 4, 2, 3)", x: "c / n", d1: "(n - c) / n", d2: "2 / n", d3: "c / (n + c)", d4: "1 / n" }, ["d1 != x", "d2 != x"],
        T(`${KEL} sözcüğünün harfleri ayrı kartlara yazılmıştır (şekil). Rastgele çekilen kartta, sözcükte birden çok kez geçen bir harf bulunma olasılığı kaçtır?`,
          `The letters of the word ${KEL} are on separate cards (figure). What is the probability that the card drawn shows a letter that appears more than once in the word?`,
          `Die Buchstaben des Wortes ${KEL} stehen auf einzelnen Karten (Abbildung). Wie groß ist die Wahrscheinlichkeit, einen Buchstaben zu ziehen, der im Wort mehr als einmal vorkommt?`),
        S(["Sözcükte birden çok kez geçen harfler sayılır ve bu harflerin bütün kartları alınır.", "Bu kartlar {c} tanedir; toplam {n} kart.", "Olasılık {c}/{n} = {=c/n:k}."],
          ["Count the letters that appear more than once and take all their cards.", "There are {c} such cards out of {n}.", "Probability {c}/{n} = {=c/n:k}."],
          ["Man zählt die mehrfach vorkommenden Buchstaben mit allen ihren Karten.", "Das sind {c} von {n} Karten.", "Wahrscheinlichkeit {c}/{n} = {=c/n:k}."])),
      K({ ...KB, c: "pick(jw, 2, 1, 1, 3, 2, 1, 2, 1, 1, 3)", x: "c / n", d1: "1 / n", d2: "(n - c) / n", d3: "c / 4", d4: "2 / n" }, ["d1 != x", "d4 != x", "d3 != d1", "d3 != d4", "d3 != d2"],
        T(`${KEL} sözcüğünün harfleri ayrı kartlara yazılıp karıştırılıyor (şekil). Rastgele çekilen kartta, sözcüğün ilk harfi olan ${IL} harfinin bulunma olasılığı kaçtır?`,
          `The letters of the word ${KEL} are written on separate cards and shuffled (figure). What is the probability that the card drawn shows ${IL}, the first letter of the word?`,
          `Die Buchstaben des Wortes ${KEL} stehen auf einzelnen Karten, die gemischt werden (Abbildung). Wie groß ist die Wahrscheinlichkeit, ${IL}, den ersten Buchstaben des Wortes, zu ziehen?`),
        S([`${IL} harfi sözcükte {c} kez geçer.`, "Toplam kart {n}.", "Olasılık {c}/{n} = {=c/n:k}."],
          [`The letter ${IL} occurs {c} times in the word.`, "There are {n} cards.", "Probability {c}/{n} = {=c/n:k}."],
          [`Der Buchstabe ${IL} kommt {c}-mal im Wort vor.`, "Es gibt {n} Karten.", "Wahrscheinlichkeit {c}/{n} = {=c/n:k}."])),
    ],
  });

  // ---------- 3) Çark, zar ve para ----------
  add({
    id: "mat-9-cark-zar-kolay", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ n: { min: 5, max: 12 }, e: "floor(n / 2)", x: "e / n", d1: "(n - e) / n", d2: "1 / 2", d3: "e / (n - e)", d4: "1 / n" }, ["d1 != x", "d2 != x", "d2 != d1", "d3 != d1", "d3 != d2"],
      T("1'den {n} sayısına kadar numaralanmış {n} eş dilimli bir çark çevriliyor (şekil). Okun çift sayılı bir dilimde durma olasılığı kaçtır?",
        "A spinner with {n} equal sectors numbered 1 to {n} is spun (figure). What is the probability that the arrow stops on an even number?",
        "Ein Glücksrad mit {n} gleichen Feldern, nummeriert von 1 bis {n}, wird gedreht (Abbildung). Wie groß ist die Wahrscheinlichkeit, auf einer geraden Zahl stehen zu bleiben?"),
      S(["Dilimler eş olduğundan {n} sonuç eş olasılıklıdır.", "1 ile {n} arasındaki çift sayılar {e} tanedir.", "Olasılık {e}/{n} = {=e/n:k}."],
        ["The sectors are equal, so the {n} outcomes are equally likely.", "There are {e} even numbers from 1 to {n}.", "Probability {e}/{n} = {=e/n:k}."],
        ["Die Felder sind gleich, also sind die {n} Ergebnisse gleich wahrscheinlich.", "Von 1 bis {n} gibt es {e} gerade Zahlen.", "Wahrscheinlichkeit {e}/{n} = {=e/n:k}."])),
    // Kurgular: çarkta çift sayı, çarkta belirli sayıdan büyük, zarda belirli sayıdan küçük, renkli çarkta kırmızı olmama, paraların hepsinin tura gelmesi
    scenarios: [
      {},
      K({ n: { min: 6, max: 12 }, k: { min: 2, max: 9 }, x: "(n - k) / n", d1: "k / n", d2: "(n - k + 1) / n", d3: "1 / n", d4: "(n - k) / k" }, ["k < n - 1", "d4 < 1", "d1 != x"],
        T("1'den {n} sayısına kadar numaralı {n} eş dilimli bir çark çevriliyor (şekil). Okun {k} sayısından büyük bir sayıda durma olasılığı kaçtır?",
          "A spinner with {n} equal sectors numbered 1 to {n} is spun (figure). What is the probability that the arrow stops on a number greater than {k}?",
          "Ein Glücksrad mit {n} gleichen Feldern von 1 bis {n} wird gedreht (Abbildung). Wie groß ist die Wahrscheinlichkeit, auf einer Zahl größer als {k} zu stehen?"),
        S(["{k} sayısından büyük sayılar {=k+1}, …, {n}.", "Bunlar {n} − {k} = {=n-k} tanedir.", "Olasılık {=n-k}/{n} = {=(n-k)/n:k}."],
          ["Numbers greater than {k} are {=k+1}, …, {n}.", "There are {n} − {k} = {=n-k} of them.", "Probability {=n-k}/{n} = {=(n-k)/n:k}."],
          ["Zahlen größer als {k} sind {=k+1}, …, {n}.", "Das sind {n} − {k} = {=n-k}.", "Wahrscheinlichkeit {=n-k}/{n} = {=(n-k)/n:k}."])),
      K({ k: { min: 2, max: 6 }, x: "(k - 1) / 6", d1: "k / 6", d2: "(7 - k) / 6", d3: "(k - 1) / 5", d4: "1 / 6" }, ["d2 != x", "d2 != d1", "d4 != x", "d3 != d1"],
        T("Hilesiz bir zar atılıyor (şekil). Üst yüze gelen sayının {k} sayısından küçük olma olasılığı kaçtır?",
          "A fair die is rolled (figure). What is the probability that the number on top is less than {k}?",
          "Ein fairer Würfel wird geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, eine Zahl kleiner als {k} zu werfen?"),
        S(["Zarın 6 yüzü eş olasılıklıdır.", "{k} sayısından küçük sayılar 1, …, {=k-1}: {=k-1} tane.", "Olasılık {=k-1}/6 = {=(k-1)/6:k}."],
          ["The 6 faces are equally likely.", "Numbers less than {k}: 1, …, {=k-1}, that is {=k-1}.", "Probability {=k-1}/6 = {=(k-1)/6:k}."],
          ["Die 6 Seiten sind gleich wahrscheinlich.", "Zahlen kleiner als {k}: 1, …, {=k-1}, also {=k-1}.", "Wahrscheinlichkeit {=k-1}/6 = {=(k-1)/6:k}."])),
      K({ n: { min: 5, max: 12 }, k: { min: 1, max: 9 }, x: "(n - k) / n", d1: "k / n", d2: "1 / n", d3: "k / (n - k)", d4: "(n - k) / k" }, ["k < n", "d1 != x", "d3 != d4"],
        T("{n} eş dilime ayrılmış bir çarkın {k} dilimi kırmızıya, kalanı maviye boyanmıştır (şekil). Çark çevrildiğinde okun kırmızı olmayan bir dilimde durma olasılığı kaçtır?",
          "A spinner has {n} equal sectors; {k} are painted red and the rest blue (figure). What is the probability that the arrow stops on a sector that is not red?",
          "Ein Glücksrad hat {n} gleiche Felder; {k} sind rot, die übrigen blau (Abbildung). Wie groß ist die Wahrscheinlichkeit, auf einem nicht roten Feld stehen zu bleiben?"),
        S(["Kırmızı olmayan dilimler {n} − {k} = {=n-k} tanedir.", "Dilimler eş olduğundan her biri eş olasılıklıdır.", "Olasılık {=n-k}/{n} = {=(n-k)/n:k}."],
          ["There are {n} − {k} = {=n-k} sectors that are not red.", "The sectors are equal, so all are equally likely.", "Probability {=n-k}/{n} = {=(n-k)/n:k}."],
          ["Nicht rot sind {n} − {k} = {=n-k} Felder.", "Alle Felder sind gleich wahrscheinlich.", "Wahrscheinlichkeit {=n-k}/{n} = {=(n-k)/n:k}."])),
      K({ n: { min: 2, max: 5 }, x: "1 / 2 ^ n", d1: "1 / (2 * n)", d2: "1 / n", d3: "1 / 2", d4: "1 - 1 / 2 ^ n" }, ["d1 != x", "d2 != d3"],
        T("{n} madenî para birlikte atılıyor (şekil). Paraların hepsinin tura gelme olasılığı kaçtır?",
          "{n} coins are tossed together (figure). What is the probability that all of them land heads?",
          "{n} Münzen werden zusammen geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, dass alle Kopf zeigen?"),
        S(["Her paranın 2 sonucu vardır; {n} paranın birlikte {=2^n} eş olasılıklı sonucu vardır.", "Hepsinin tura geldiği sonuç yalnız 1 tanedir.", "Olasılık 1/{=2^n}."],
          ["Each coin has 2 outcomes; {n} coins together have {=2^n} equally likely outcomes.", "Only 1 of them is all heads.", "Probability 1/{=2^n}."],
          ["Jede Münze hat 2 Ergebnisse; {n} Münzen zusammen {=2^n} gleich wahrscheinliche.", "Nur 1 davon ist ganz Kopf.", "Wahrscheinlichkeit 1/{=2^n}."])),
    ],
  });
})();
