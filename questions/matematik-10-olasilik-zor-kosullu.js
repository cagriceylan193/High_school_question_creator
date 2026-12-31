// MATEMATİK · 10. sınıf (Maarif MAT.10.7 veriden olasılığa: koşullu olasılık, bağımlı ve bağımsız olaylar),
// zor düzey: geri koymadan çekilişte ikinci çekilişin olasılığı ve tersine koşullu olasılık; Venn şemasında koşullu
// olasılık ve bağımsızlıktan bilinmeyen olasılık; bağımsız olayların birlikte ve en az birinin gerçekleşmesi.
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-olasilik-zor.js örnek uzayı listeler (sıralı çekilişler,
// zar sonuçları), Venn bölgelerini sayar ve bağımsız olayların bütün sonuç bileşimlerini toplar.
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
  const venn = (f, adA, adB, sA, sAB, sB, sD, not) => {
    const s = f.svg(310, not ? 200 : 184);
    s.add(f.rect(20, 14, 270, 150, "thin"), f.circle(120, 90, 62, "liq"), f.circle(190, 90, 62, "liq2"), f.circle(120, 90, 62, "thin"), f.circle(190, 90, 62, "thin"));
    s.add(f.text(90, 36, adA, { size: 12, cls: "b", halo: true }), f.text(220, 36, adB, { size: 12, cls: "b", halo: true }), f.text(95, 95, String(sA), { size: 13, cls: "b", halo: true }), f.text(155, 95, String(sAB), { size: 13, cls: "b", halo: true }), f.text(215, 95, String(sB), { size: 13, cls: "b", halo: true }), f.text(272, 156, String(sD), { size: 13, cls: "b", halo: true }));
    if (not) s.add(f.text(155, 192, not, { size: 11, cls: "mut" }));
    return s;
  };
  const torbaS = (f, r, b, not) => { const s = f.svg(310, 180); s.add(f.rect(105, 30, 100, 120, "thin")); for (let i = 0; i < r + b; i++) s.add(f.circle(122 + (i % 4) * 22, 136 - Math.floor(i / 4) * 22, 9, i < r ? "liq2" : "liq")); s.add(f.text(155, 172, not, { size: 11, cls: "mut" })); return s; };

  const SEKIL = {
    "mat-10-ikinci-cekilis": [
      (v, f) => torbaS(f, v.r, v.b, L(f, v.r + " kırmızı, " + v.b + " mavi; geri koymadan 2 çekiliş", v.r + " red, " + v.b + " blue; 2 draws without replacement", v.r + " rot, " + v.b + " blau; 2 Züge ohne Zurücklegen")),
      (v, f) => agac(f, [["K", "M"], ["K", "M"]], L(f, "1. ve 2. çekiliş (geri koymadan)", "draws 1 and 2 (no replacement)", "1. und 2. Zug (ohne Zurücklegen)")),
      (v, f) => torbaS(f, v.r, v.b, L(f, v.r + " turuncu, " + v.b + " mavi bilet", v.r + " orange, " + v.b + " blue tickets", v.r + " orange, " + v.b + " blaue Lose")),
      (v, f) => kartlar(f, Array.from({ length: Math.min(v.n, 9) }, (_, i) => i + 1).concat(v.n > 9 ? ["…", v.n] : []), L(f, "iki kart sırayla, geri konmadan", "two cards in turn, not replaced", "zwei Karten nacheinander, ohne Zurücklegen")),
      (v, f) => torbaS(f, v.r, v.b, L(f, "geri koyarak mı, koymadan mı?", "with or without replacement?", "mit oder ohne Zurücklegen?")),
    ],
    "mat-10-kosullu-venn": [
      (v, f) => venn(f, L(f, "Satranç", "Chess", "Schach"), L(f, "Müzik", "Music", "Musik"), v.oa, v.ab, v.ob, v.no, L(f, "kulüp üyelikleri (kişi)", "club memberships (people)", "Clubmitgliedschaften (Personen)")),
      (v, f) => venn(f, L(f, "Otobüs", "Bus", "Bus"), L(f, "Metro", "Metro", "U-Bahn"), v.oa, v.ab, v.ob, v.no, L(f, "işe gidişte kullanılan araçlar", "transport used to commute", "genutzte Verkehrsmittel")),
      (v, f) => kutu(f, ["P(A) = " + v.pa + "/20", "P(B) = " + v.pb + "/20", "P(A ∪ B) = " + v.pu + "/20"]),
      (v, f) => { const g = (x, y) => (y ? g(y, x % y) : x), k = g(v.U, v.D2); return kutu(f, ["P(A) = " + v.a1 + "/" + v.a2, "P(A ∪ B) = " + v.U / k + "/" + v.D2 / k, L(f, "A ve B bağımsız", "A and B independent", "A und B unabhängig")]); },
      (v, f) => venn(f, L(f, "Resim", "Art", "Kunst"), L(f, "Tiyatro", "Drama", "Theater"), v.oa, v.ab, v.ob, v.no, L(f, "atölyeye katılanlar (kişi)", "workshop participants (people)", "Teilnehmende (Personen)")),
    ],
    "mat-10-bagimsiz-tekrar": [
      (v, f) => { const s = f.svg(310, 170); [[80, "I", v.p1n + "/" + v.p1d], [230, "II", v.p2n + "/" + v.p2d]].forEach(([x, ad, p]) => { [40, 28, 16].forEach((rr, i) => s.add(f.circle(x, 80, rr, i % 2 ? "liq" : "liq2"))); s.add(f.circle(x, 80, 40, "thin"), f.text(x, 140, ad + ": " + p, { size: 12, cls: "b" })); }); s.add(f.text(155, 162, L(f, "iki atıcının isabet olasılıkları", "hit probabilities of two archers", "Trefferwahrscheinlichkeiten zweier Schützen"), { size: 11, cls: "mut" })); return s; },
      (v, f) => agac(f, [["V", "K"], ["V", "K"]], L(f, "I. ve II. atıcı (V: vurdu, K: kaçırdı)", "archers I and II (V: hit, K: miss)", "Schützen I und II (V: Treffer, K: Fehlschuss)")),
      (v, f) => kartlar(f, Array.from({ length: v.n }, (_, i) => (i + 1) + "."), L(f, "zar " + v.n + " kez atılıyor", "die rolled " + v.n + " times", "Würfel " + v.n + "-mal geworfen")),
      (v, f) => kutu(f, ["P(A) = " + v.a1 + "/" + v.a2, "P(B) = " + v.b1 + "/" + v.b2, L(f, "A ve B bağımsız", "A and B independent", "A und B unabhängig")]),
      (v, f) => { const g = (x, y) => (y ? g(y, x % y) : x), k1 = g(v.s1, v.D), k2 = g(v.t1, v.D); return kutu(f, ["P(A ∩ B) = " + v.s1 / k1 + "/" + v.D / k1, "P(A ∩ B′) = " + v.t1 / k2 + "/" + v.D / k2, L(f, "A ve B bağımsız", "A and B independent", "A und B unabhängig")]); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const PN = (j) => `pick(${j}, 1, 1, 2, 1, 3, 2, 3, 4)`, PD = (j) => `pick(${j}, 2, 3, 3, 4, 4, 5, 5, 5)`;

  // ---------- 1) Geri koymadan çekilişte koşullu olasılık ----------
  add({
    id: "mat-10-ikinci-cekilis", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ r: { min: 2, max: 7 }, b: { min: 2, max: 7 }, t: "r + b", x: "r / t", d1: "(r - 1) / (t - 1)", d2: "r / (t - 1)", d3: "r * (r - 1) / (t * (t - 1))", d4: "(r - 1) / t" }, [],
      T("Bir torbada {r} kırmızı ve {b} mavi bilye vardır (şekil). Torbadan geri konmadan art arda iki bilye çekiliyor. İkinci çekilen bilyenin kırmızı olma olasılığı kaçtır?",
        "A bag holds {r} red and {b} blue marbles (figure). Two marbles are drawn one after the other without replacement. What is the probability that the second marble is red?",
        "Ein Beutel enthält {r} rote und {b} blaue Kugeln (Abbildung). Es werden nacheinander zwei Kugeln ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass die zweite Kugel rot ist?"),
      S(["İkinci bilye iki yolla kırmızı olur: önce kırmızı sonra kırmızı, ya da önce mavi sonra kırmızı.", "{r}/{t} · {=r-1}/{=t-1} + {b}/{t} · {r}/{=t-1} = {=r*(r-1)+b*r}/{=t*(t-1)}.", "Sadeleşince {=r/t:k}; birinci çekilişle aynıdır, çünkü ilk sonuç bilinmemektedir."],
        ["The second marble is red in two ways: red then red, or blue then red.", "{r}/{t} · {=r-1}/{=t-1} + {b}/{t} · {r}/{=t-1} = {=r*(r-1)+b*r}/{=t*(t-1)}.", "This simplifies to {=r/t:k}, the same as for the first draw, because the first result is unknown."],
        ["Die zweite Kugel ist auf zwei Wegen rot: rot dann rot oder blau dann rot.", "{r}/{t} · {=r-1}/{=t-1} + {b}/{t} · {r}/{=t-1} = {=r*(r-1)+b*r}/{=t*(t-1)}.", "Gekürzt {=r/t:k}, wie beim ersten Zug, weil das erste Ergebnis unbekannt ist."])),
    // Kurgular: ikinci çekilişin kırmızı olması, ikinci kırmızıysa birincinin de kırmızı olması, iki biletin farklı renkte olması, ilk kart çiftse ikincinin de çift olması, geri koyarak ve koymadan çekilişin farkı
    scenarios: [
      {},
      K({ r: { min: 2, max: 7 }, b: { min: 2, max: 7 }, t: "r + b", x: "(r - 1) / (t - 1)", d1: "r / t", d2: "r * (r - 1) / (t * (t - 1))", d3: "r / (t - 1)", d4: "(r - 1) / t" }, [],
        T("{r} kırmızı ve {b} mavi bilye bulunan bir torbadan geri konmadan art arda iki bilye çekiliyor ve ikinci bilyenin kırmızı olduğu görülüyor (şekil). Buna göre birinci bilyenin de kırmızı olma olasılığı kaçtır?",
          "Two marbles are drawn without replacement from a bag with {r} red and {b} blue marbles, and the second one turns out to be red (figure). Given this, what is the probability that the first one was red too?",
          "Aus einem Beutel mit {r} roten und {b} blauen Kugeln werden zwei Kugeln ohne Zurücklegen gezogen; die zweite ist rot (Abbildung). Wie groß ist unter dieser Bedingung die Wahrscheinlichkeit, dass auch die erste rot war?"),
        S(["İkisinin de kırmızı olması: {r}/{t} · {=r-1}/{=t-1} = {=r*(r-1)/(t*(t-1)):k}.", "İkincinin kırmızı olması: {=r/t:k}.", "Koşullu olasılık {=r*(r-1)/(t*(t-1)):k} ÷ {=r/t:k} = {=(r-1)/(t-1):k}."],
          ["Both red: {r}/{t} · {=r-1}/{=t-1} = {=r*(r-1)/(t*(t-1)):k}.", "Second red: {=r/t:k}.", "Conditional probability {=r*(r-1)/(t*(t-1)):k} ÷ {=r/t:k} = {=(r-1)/(t-1):k}."],
          ["Beide rot: {r}/{t} · {=r-1}/{=t-1} = {=r*(r-1)/(t*(t-1)):k}.", "Zweite rot: {=r/t:k}.", "Bedingte Wahrscheinlichkeit {=r*(r-1)/(t*(t-1)):k} ÷ {=r/t:k} = {=(r-1)/(t-1):k}."])),
      K({ r: { min: 2, max: 7 }, b: { min: 2, max: 7 }, t: "r + b", x: "2 * r * b / (t * (t - 1))", d1: "r * b / (t * (t - 1))", d2: "2 * r * b / (t * t)", d3: "1 - x", d4: "r * b / (t * t)" }, ["d3 != x"],
        T("Bir çekiliş kutusunda {r} turuncu ve {b} mavi bilet vardır (şekil). Kutudan geri konmadan art arda iki bilet çekiliyor. Çekilen iki biletin farklı renkte olma olasılığı kaçtır?",
          "A draw box holds {r} orange and {b} blue tickets (figure). Two tickets are drawn one after the other without replacement. What is the probability that the two tickets have different colours?",
          "In einer Lostrommel sind {r} orange und {b} blaue Lose (Abbildung). Es werden nacheinander zwei Lose ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass sie verschiedene Farben haben?"),
        S(["Önce turuncu sonra mavi: {r}/{t} · {b}/{=t-1}.", "Önce mavi sonra turuncu: {b}/{t} · {r}/{=t-1}; iki dal eşittir.", "Toplam 2 · {=r*b}/{=t*(t-1)} = {=2*r*b/(t*(t-1)):k}."],
          ["Orange then blue: {r}/{t} · {b}/{=t-1}.", "Blue then orange: {b}/{t} · {r}/{=t-1}; the two branches are equal.", "Total 2 · {=r*b}/{=t*(t-1)} = {=2*r*b/(t*(t-1)):k}."],
          ["Erst orange, dann blau: {r}/{t} · {b}/{=t-1}.", "Erst blau, dann orange: {b}/{t} · {r}/{=t-1}; beide Äste sind gleich.", "Zusammen 2 · {=r*b}/{=t*(t-1)} = {=2*r*b/(t*(t-1)):k}."])),
      K({ n: { min: 6, max: 15 }, e: "floor(n / 2)", x: "(e - 1) / (n - 1)", d1: "e / n", d2: "(e - 1) / n", d3: "e / (n - 1)", d4: "e * (e - 1) / (n * (n - 1))" }, ["d1 != x", "d3 != d1"],
        T("1'den {n} sayısına kadar numaralı {n} kart karıştırılıyor ve geri konmadan art arda iki kart çekiliyor (şekil). İlk kartın çift sayı olduğu bilindiğine göre ikinci kartın da çift sayı olma olasılığı kaçtır?",
          "{n} cards numbered 1 to {n} are shuffled and two cards are drawn one after the other without replacement (figure). Given that the first card is even, what is the probability that the second card is even too?",
          "{n} Karten mit den Zahlen 1 bis {n} werden gemischt, und es werden nacheinander zwei Karten ohne Zurücklegen gezogen (Abbildung). Die erste Karte ist gerade. Wie groß ist dann die Wahrscheinlichkeit, dass auch die zweite gerade ist?"),
        S(["Kartlarda {e} çift sayı vardır.", "İlk kart çift olduğundan geriye {=n-1} kart ve {=e-1} çift sayı kalır.", "Olasılık {=e-1}/{=n-1} = {=(e-1)/(n-1):k}; iki çekiliş bağımlıdır."],
          ["There are {e} even numbers on the cards.", "Since the first card is even, {=n-1} cards remain, {=e-1} of them even.", "Probability {=e-1}/{=n-1} = {=(e-1)/(n-1):k}; the two draws are dependent."],
          ["Es gibt {e} gerade Zahlen.", "Da die erste Karte gerade ist, bleiben {=n-1} Karten, davon {=e-1} gerade.", "Wahrscheinlichkeit {=e-1}/{=n-1} = {=(e-1)/(n-1):k}; die beiden Züge sind abhängig."])),
      K({ r: { min: 2, max: 7 }, b: { min: 2, max: 7 }, t: "r + b", x: "r * r / (t * t) - r * (r - 1) / (t * (t - 1))", d1: "r * r / (t * t)", d2: "r * (r - 1) / (t * (t - 1))", d3: "r / (t * t)", d4: "1 / t" }, ["d3 != x", "d4 != x", "d3 != d4"],
        T("{r} kırmızı ve {b} mavi bilye bulunan bir torbadan iki bilye çekilecektir (şekil). Bilyeler geri konarak çekilirse iki bilyenin de kırmızı olma olasılığı, geri konmadan çekilirse olan olasılıktan ne kadar büyüktür?",
          "Two marbles will be drawn from a bag with {r} red and {b} blue marbles (figure). By how much is the probability of two reds with replacement larger than without replacement?",
          "Aus einem Beutel mit {r} roten und {b} blauen Kugeln werden zwei Kugeln gezogen (Abbildung). Um wie viel ist die Wahrscheinlichkeit für zweimal Rot mit Zurücklegen größer als ohne Zurücklegen?"),
        S(["Geri koyarak çekilişler bağımsızdır: {r}/{t} · {r}/{t} = {=r*r/(t*t):k}.", "Geri koymadan ikinci çekiliş birinciye bağlıdır: {r}/{t} · {=r-1}/{=t-1} = {=r*(r-1)/(t*(t-1)):k}.", "Fark {=r*r/(t*t)-r*(r-1)/(t*(t-1)):k}."],
          ["With replacement the draws are independent: {r}/{t} · {r}/{t} = {=r*r/(t*t):k}.", "Without replacement the second draw depends on the first: {r}/{t} · {=r-1}/{=t-1} = {=r*(r-1)/(t*(t-1)):k}.", "Difference {=r*r/(t*t)-r*(r-1)/(t*(t-1)):k}."],
          ["Mit Zurücklegen sind die Züge unabhängig: {r}/{t} · {r}/{t} = {=r*r/(t*t):k}.", "Ohne Zurücklegen hängt der zweite Zug vom ersten ab: {r}/{t} · {=r-1}/{=t-1} = {=r*(r-1)/(t*(t-1)):k}.", "Unterschied {=r*r/(t*t)-r*(r-1)/(t*(t-1)):k}."])),
    ],
  });

  // ---------- 2) Venn şemasında koşullu olasılık ----------
  add({
    id: "mat-10-kosullu-venn", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ oa: { min: 2, max: 15 }, ab: { min: 1, max: 10 }, ob: { min: 2, max: 15 }, no: { min: 1, max: 10 }, N: "oa + ab + ob + no", x: "ab / (oa + ab)", d1: "ab / N", d2: "ab / (ab + ob)", d3: "(oa + ab) / N", d4: "ab / (oa + ab + ob)" }, [],
      T("Bir sınıftaki {N} öğrencinin satranç ve müzik kulüplerine üyelikleri şekildeki Venn şemasında verilmiştir. Rastgele seçilen bir öğrencinin satranç kulübüne üye olduğu bilindiğine göre müzik kulübüne de üye olma olasılığı kaçtır?",
        "The memberships of {N} students in the chess and music clubs are shown in the Venn diagram. A student chosen at random is known to be in the chess club. What is the probability that the student is also in the music club?",
        "Die Mitgliedschaften von {N} Lernenden im Schach- und im Musikclub zeigt das Venn-Diagramm. Eine zufällig gewählte Person ist im Schachclub. Wie groß ist die Wahrscheinlichkeit, dass sie auch im Musikclub ist?"),
      S(["Koşul satranç kulübüdür; örnek uzay {oa} + {ab} = {=oa+ab} öğrenciye daralır.", "Bunlardan iki kulübe de üye olanlar {ab} kişidir.", "Olasılık {ab}/{=oa+ab} = {=ab/(oa+ab):k}."],
        ["The condition is the chess club; the sample space shrinks to {oa} + {ab} = {=oa+ab} students.", "{ab} of them are in both clubs.", "Probability {ab}/{=oa+ab} = {=ab/(oa+ab):k}."],
        ["Bedingung ist der Schachclub; der Ergebnisraum schrumpft auf {oa} + {ab} = {=oa+ab} Lernende.", "Davon sind {ab} in beiden Clubs.", "Wahrscheinlichkeit {ab}/{=oa+ab} = {=ab/(oa+ab):k}."])),
    // Kurgular: bir kulübe üye olduğuna göre öbürüne de üye olma, bir aracı kullanmadığına göre öbürünü kullanma, olasılıklardan koşullu olasılık, bağımsızlıktan bilinmeyen olasılık, en az birine katıldığına göre ikisine de katılma
    scenarios: [
      {},
      K({ oa: { min: 2, max: 15 }, ab: { min: 1, max: 10 }, ob: { min: 2, max: 15 }, no: { min: 1, max: 10 }, N: "oa + ab + ob + no", x: "ob / (ob + no)", d1: "ob / N", d2: "ob / (ob + ab)", d3: "no / (ob + no)", d4: "(ob + no) / N" }, ["d3 != x"],
        T("Bir iş yerindeki {N} çalışanın işe gelirken otobüs ve metro kullanımı şekildeki Venn şemasında verilmiştir. Otobüs kullanmadığı bilinen bir çalışanın metro kullanıyor olma olasılığı kaçtır?",
          "How {N} employees use the bus and the metro to get to work is shown in the Venn diagram. An employee is known not to use the bus. What is the probability that the employee uses the metro?",
          "Wie {N} Beschäftigte Bus und U-Bahn auf dem Arbeitsweg nutzen, zeigt das Venn-Diagramm. Eine Person nutzt keinen Bus. Wie groß ist die Wahrscheinlichkeit, dass sie die U-Bahn nutzt?"),
        S(["Otobüs kullanmayanlar dairenin dışındakilerdir: {ob} + {no} = {=ob+no} kişi.", "Bunlardan metro kullananlar {ob} kişidir.", "Olasılık {ob}/{=ob+no} = {=ob/(ob+no):k}."],
          ["Those not using the bus lie outside its circle: {ob} + {no} = {=ob+no} people.", "{ob} of them use the metro.", "Probability {ob}/{=ob+no} = {=ob/(ob+no):k}."],
          ["Wer keinen Bus nutzt, liegt außerhalb dessen Kreises: {ob} + {no} = {=ob+no} Personen.", "Davon nutzen {ob} die U-Bahn.", "Wahrscheinlichkeit {ob}/{=ob+no} = {=ob/(ob+no):k}."])),
      K({ pa: { min: 4, max: 14 }, pb: { min: 4, max: 14 }, pab: { min: 1, max: 6 }, pu: "pa + pb - pab", x: "pab / pb", d1: "pab / 20", d2: "pab / pa", d3: "pu / 20", d4: "pb / 20" }, ["pab < pa", "pab < pb", "pu <= 20", "pa != pb"],
        T("A ve B olayları için P(A), P(B) ve P(A ∪ B) değerleri şekilde verilmiştir. B olayının gerçekleştiği bilindiğine göre A olayının da gerçekleşme olasılığı kaçtır?",
          "The values of P(A), P(B) and P(A ∪ B) for events A and B are given in the figure. Given that B has occurred, what is the probability that A has occurred too?",
          "Für die Ereignisse A und B sind P(A), P(B) und P(A ∪ B) in der Abbildung gegeben. Wie groß ist die Wahrscheinlichkeit von A, wenn B eingetreten ist?"),
        S(["P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ({pa} + {pb} − {pu})/20 = {pab}/20.", "P(A | B) = P(A ∩ B) / P(B).", "= ({pab}/20) ÷ ({pb}/20) = {=pab/pb:k}."],
          ["P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ({pa} + {pb} − {pu})/20 = {pab}/20.", "P(A | B) = P(A ∩ B) / P(B).", "= ({pab}/20) ÷ ({pb}/20) = {=pab/pb:k}."],
          ["P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ({pa} + {pb} − {pu})/20 = {pab}/20.", "P(A | B) = P(A ∩ B) / P(B).", "= ({pab}/20) ÷ ({pb}/20) = {=pab/pb:k}."])),
      K({ ja: { min: 1, max: 8 }, jb: { min: 1, max: 8 }, a1: PN("ja"), a2: PD("ja"), b1: PN("jb"), b2: PD("jb"), D2: "a2 * b2", U: "a2 * b2 - (a2 - a1) * (b2 - b1)", x: "b1 / b2", d1: "U / D2 - a1 / a2", d2: "U / D2", d3: "1 - b1 / b2", d4: "a1 / a2" }, ["ja != jb", "d3 != x", "d4 != x", "d3 != d4"],
        T("Bağımsız A ve B olayları için P(A) ve P(A ∪ B) şekilde verilmiştir. P(B) kaçtır?",
          "For independent events A and B, P(A) and P(A ∪ B) are given in the figure. What is P(B)?",
          "Für unabhängige Ereignisse A und B sind P(A) und P(A ∪ B) in der Abbildung gegeben. Wie groß ist P(B)?"),
        S(["Bağımsız olaylarda P(A ∩ B) = P(A) · P(B) olduğundan P(A ∪ B) = P(A) + P(B) − P(A) · P(B).", "Düzenlenince P(A ∪ B) − P(A) = P(B) · (1 − P(A)).", "P(B) = ({=U/D2:k} − {=a1/a2:k}) ÷ {=1-a1/a2:k} = {=b1/b2:k}."],
          ["For independent events P(A ∩ B) = P(A) · P(B), so P(A ∪ B) = P(A) + P(B) − P(A) · P(B).", "Rearranged: P(A ∪ B) − P(A) = P(B) · (1 − P(A)).", "P(B) = ({=U/D2:k} − {=a1/a2:k}) ÷ {=1-a1/a2:k} = {=b1/b2:k}."],
          ["Bei unabhängigen Ereignissen ist P(A ∩ B) = P(A) · P(B), also P(A ∪ B) = P(A) + P(B) − P(A) · P(B).", "Umgeformt: P(A ∪ B) − P(A) = P(B) · (1 − P(A)).", "P(B) = ({=U/D2:k} − {=a1/a2:k}) ÷ {=1-a1/a2:k} = {=b1/b2:k}."])),
      K({ oa: { min: 2, max: 15 }, ab: { min: 1, max: 10 }, ob: { min: 2, max: 15 }, no: { min: 1, max: 10 }, N: "oa + ab + ob + no", E: "oa + ab + ob", x: "ab / E", d1: "ab / N", d2: "ab / (oa + ab)", d3: "(oa + ob) / E", d4: "ab / (ab + ob)" }, ["d3 != x", "d2 != d4"],
        T("Bir kültür merkezindeki resim ve tiyatro atölyelerine katılım şekildeki Venn şemasında verilmiştir. Atölyelerden en az birine katıldığı bilinen bir kişinin iki atölyeye de katılmış olma olasılığı kaçtır?",
          "Attendance at the art and drama workshops of a cultural centre is shown in the Venn diagram. A person is known to attend at least one workshop. What is the probability that the person attends both?",
          "Die Teilnahme an den Kunst- und Theaterwerkstätten eines Kulturzentrums zeigt das Venn-Diagramm. Eine Person nimmt an mindestens einer Werkstatt teil. Wie groß ist die Wahrscheinlichkeit, dass sie an beiden teilnimmt?"),
        S(["En az bir atölyeye katılanlar iki dairenin içindekilerdir: {oa} + {ab} + {ob} = {E}.", "İkisine de katılanlar kesişimdeki {ab} kişidir.", "Olasılık {ab}/{E} = {=ab/E:k}."],
          ["People attending at least one lie inside the circles: {oa} + {ab} + {ob} = {E}.", "Those attending both are the {ab} in the overlap.", "Probability {ab}/{E} = {=ab/E:k}."],
          ["Wer an mindestens einer teilnimmt, liegt in den Kreisen: {oa} + {ab} + {ob} = {E}.", "An beiden nehmen die {ab} in der Schnittmenge teil.", "Wahrscheinlichkeit {ab}/{E} = {=ab/E:k}."])),
    ],
  });

  // ---------- 3) Bağımsız olaylar ----------
  add({
    id: "mat-10-bagimsiz-tekrar", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ j1: { min: 1, max: 8 }, j2: { min: 1, max: 8 }, p1n: PN("j1"), p1d: PD("j1"), p2n: PN("j2"), p2d: PD("j2"), p1: "p1n / p1d", p2: "p2n / p2d", x: "1 - (1 - p1) * (1 - p2)", d1: "p1 * p2", d2: "(1 - p1) * (1 - p2)", d3: "(p1 + p2) / 2", d4: "p1 * (1 - p2) + p2 * (1 - p1)" }, ["j1 != j2"],
      T("İki okçu aynı hedefe birbirinden bağımsız olarak birer ok atıyor; isabet olasılıkları şekilde verilmiştir. Hedefin en az bir okla vurulma olasılığı kaçtır?",
        "Two archers each shoot one arrow at the same target, independently of each other; their hit probabilities are in the figure. What is the probability that the target is hit by at least one arrow?",
        "Zwei Bogenschützen schießen unabhängig voneinander je einen Pfeil auf dieselbe Scheibe; ihre Trefferwahrscheinlichkeiten stehen in der Abbildung. Wie groß ist die Wahrscheinlichkeit, dass die Scheibe mindestens einmal getroffen wird?"),
      S(["Tümleyen olay: iki okçunun da ıskalaması.", "Bağımsız olduklarından ({=1-p1:k}) · ({=1-p2:k}) = {=(1-p1)*(1-p2):k}.", "Olasılık 1 − {=(1-p1)*(1-p2):k} = {=1-(1-p1)*(1-p2):k}."],
        ["Complement: both archers miss.", "Being independent: ({=1-p1:k}) · ({=1-p2:k}) = {=(1-p1)*(1-p2):k}.", "Probability 1 − {=(1-p1)*(1-p2):k} = {=1-(1-p1)*(1-p2):k}."],
        ["Gegenereignis: beide verfehlen.", "Wegen der Unabhängigkeit: ({=1-p1:k}) · ({=1-p2:k}) = {=(1-p1)*(1-p2):k}.", "Wahrscheinlichkeit 1 − {=(1-p1)*(1-p2):k} = {=1-(1-p1)*(1-p2):k}."])),
    // Kurgular: en az bir isabet, vurulduysa yalnız birincinin vurmuş olması, tekrarlanan zar atışında en az bir kez istenen sonuç, bağımsız olaylarda biri olup öbürü olmama, kesişim ve farktan ikinci olayın olasılığı
    scenarios: [
      {},
      K({ j1: { min: 1, max: 8 }, j2: { min: 1, max: 8 }, p1n: PN("j1"), p1d: PD("j1"), p2n: PN("j2"), p2d: PD("j2"), p1: "p1n / p1d", p2: "p2n / p2d", H: "1 - (1 - p1) * (1 - p2)", x: "p1 * (1 - p2) / H", d1: "p1 * (1 - p2)", d2: "p1", d3: "p1 / H", d4: "(p1 * (1 - p2) + p2 * (1 - p1)) / H" }, ["j1 != j2", "d3 < 1", "d2 != x"],
        T("İsabet olasılıkları şekildeki ağaçta verilen iki okçu aynı hedefe birbirinden bağımsız olarak birer ok atıyor (I: {=p1:k}, II: {=p2:k}). Hedefin vurulduğu bilindiğine göre yalnız I. okçunun isabet ettirmiş olma olasılığı kaçtır?",
          "Two archers whose hit probabilities appear in the tree each shoot one arrow at the same target independently (I: {=p1:k}, II: {=p2:k}). Given that the target was hit, what is the probability that only archer I hit it?",
          "Zwei Schützen mit den Trefferwahrscheinlichkeiten im Baum schießen unabhängig je einen Pfeil auf dieselbe Scheibe (I: {=p1:k}, II: {=p2:k}). Die Scheibe wurde getroffen. Wie groß ist die Wahrscheinlichkeit, dass nur Schütze I getroffen hat?"),
        S(["Hedefin vurulma olasılığı 1 − ({=1-p1:k}) · ({=1-p2:k}) = {=H:k}.", "Yalnız I. okçunun vurması: {=p1:k} · {=1-p2:k} = {=p1*(1-p2):k}.", "Koşullu olasılık {=p1*(1-p2):k} ÷ {=H:k} = {=p1*(1-p2)/H:k}."],
          ["The target is hit with probability 1 − ({=1-p1:k}) · ({=1-p2:k}) = {=H:k}.", "Only archer I hits: {=p1:k} · {=1-p2:k} = {=p1*(1-p2):k}.", "Conditional probability {=p1*(1-p2):k} ÷ {=H:k} = {=p1*(1-p2)/H:k}."],
          ["Getroffen wird mit 1 − ({=1-p1:k}) · ({=1-p2:k}) = {=H:k}.", "Nur Schütze I trifft: {=p1:k} · {=1-p2:k} = {=p1*(1-p2):k}.", "Bedingte Wahrscheinlichkeit {=p1*(1-p2):k} ÷ {=H:k} = {=p1*(1-p2)/H:k}."])),
      K({ jf: { min: 1, max: 3 }, n: { min: 2, max: 4 }, q: "pick(jf, 5 / 6, 2 / 3, 1 / 2)", x: "1 - q ^ n", d1: "n * (1 - q)", d2: "(1 - q) ^ n", d3: "q ^ n", d4: "1 - (1 - q) ^ n" }, ["d1 < 1", "d3 != x", "d4 != x"],
        T("Hilesiz bir zar {n} kez atılıyor (şekil). Atışların en az birinde {if:jf == 1|6|}{if:jf == 2|5 ya da 6|}{if:jf == 3|çift sayı|} gelme olasılığı kaçtır?",
          "A fair die is rolled {n} times (figure). What is the probability of getting {if:jf == 1|a 6|}{if:jf == 2|a 5 or a 6|}{if:jf == 3|an even number|} in at least one roll?",
          "Ein fairer Würfel wird {n}-mal geworfen (Abbildung). Wie groß ist die Wahrscheinlichkeit, mindestens einmal {if:jf == 1|eine 6|}{if:jf == 2|eine 5 oder 6|}{if:jf == 3|eine gerade Zahl|} zu werfen?"),
        S(["Atışlar bağımsızdır; tümleyen olay hiçbir atışta istenen sonucun gelmemesidir.", "Bir atışta gelmeme olasılığı {=q:k}; {n} atışta ({=q:k})^{n} = {=q^n:k}.", "Olasılık 1 − {=q^n:k} = {=1-q^n:k}."],
          ["The rolls are independent; the complement is that the outcome never appears.", "One roll misses with probability {=q:k}; over {n} rolls ({=q:k})^{n} = {=q^n:k}.", "Probability 1 − {=q^n:k} = {=1-q^n:k}."],
          ["Die Würfe sind unabhängig; Gegenereignis: das Ergebnis kommt nie.", "Ein Wurf verfehlt mit {=q:k}; bei {n} Würfen ({=q:k})^{n} = {=q^n:k}.", "Wahrscheinlichkeit 1 − {=q^n:k} = {=1-q^n:k}."])),
      K({ ja: { min: 1, max: 8 }, jb: { min: 1, max: 8 }, a1: PN("ja"), a2: PD("ja"), b1: PN("jb"), b2: PD("jb"), p: "a1 / a2", q: "b1 / b2", x: "p * (1 - q)", d1: "p * q", d2: "1 - p * q", d3: "(1 - p) * q", d4: "p + q - p * q" }, ["ja != jb", "d3 != x"],
        T("A ve B bağımsız olaylardır; olasılıkları şekilde verilmiştir. A olayının gerçekleşip B olayının gerçekleşmeme olasılığı, yani P(A ∩ B′) kaçtır?",
          "A and B are independent events with the probabilities shown in the figure. What is the probability that A happens and B does not, that is P(A ∩ B′)?",
          "A und B sind unabhängige Ereignisse mit den Wahrscheinlichkeiten der Abbildung. Wie groß ist die Wahrscheinlichkeit, dass A eintritt und B nicht, also P(A ∩ B′)?"),
        S(["A ile B bağımsızsa A ile B′ de bağımsızdır.", "P(B′) = 1 − {=q:k} = {=1-q:k}.", "P(A ∩ B′) = {=p:k} · {=1-q:k} = {=p*(1-q):k}."],
          ["If A and B are independent, so are A and B′.", "P(B′) = 1 − {=q:k} = {=1-q:k}.", "P(A ∩ B′) = {=p:k} · {=1-q:k} = {=p*(1-q):k}."],
          ["Sind A und B unabhängig, so auch A und B′.", "P(B′) = 1 − {=q:k} = {=1-q:k}.", "P(A ∩ B′) = {=p:k} · {=1-q:k} = {=p*(1-q):k}."])),
      K({ ja: { min: 1, max: 8 }, jb: { min: 1, max: 8 }, pn: PN("ja"), pd: PD("ja"), qn: PN("jb"), qd: PD("jb"), D: "pd * qd", s1: "pn * qn", t1: "pn * (qd - qn)", x: "qn / qd", d1: "s1 / D", d2: "(s1 + t1) / D", d3: "t1 / (s1 + t1)", d4: "(D - s1) / D" }, ["ja != jb", "d3 != x"],
        T("A ve B bağımsız olaylardır. P(A ∩ B) ve P(A ∩ B′) değerleri şekilde verilmiştir. P(B) kaçtır?",
          "A and B are independent events. P(A ∩ B) and P(A ∩ B′) are given in the figure. What is P(B)?",
          "A und B sind unabhängige Ereignisse. P(A ∩ B) und P(A ∩ B′) stehen in der Abbildung. Wie groß ist P(B)?"),
        S(["P(A) = P(A ∩ B) + P(A ∩ B′) = {=s1/D:k} + {=t1/D:k} = {=(s1+t1)/D:k}.", "Bağımsızlıktan P(A ∩ B) = P(A) · P(B).", "P(B) = {=s1/D:k} ÷ {=(s1+t1)/D:k} = {=qn/qd:k}."],
          ["P(A) = P(A ∩ B) + P(A ∩ B′) = {=s1/D:k} + {=t1/D:k} = {=(s1+t1)/D:k}.", "By independence P(A ∩ B) = P(A) · P(B).", "P(B) = {=s1/D:k} ÷ {=(s1+t1)/D:k} = {=qn/qd:k}."],
          ["P(A) = P(A ∩ B) + P(A ∩ B′) = {=s1/D:k} + {=t1/D:k} = {=(s1+t1)/D:k}.", "Wegen Unabhängigkeit P(A ∩ B) = P(A) · P(B).", "P(B) = {=s1/D:k} ÷ {=(s1+t1)/D:k} = {=qn/qd:k}."])),
    ],
  });
})();
