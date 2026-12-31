// MATEMATİK · 10. sınıf (Maarif MAT.10.2 iki kategorik değişken, iki yönlü tablo, koşullu göreli sıklık, kümeli sütun
// grafiği, ilişkililik): kümeli sütun grafiğinden koşullu yüzde okuma, satır yüzdeleri tablosundan sayı bulma, iki
// değişken arasında ilişki olmaması için eksik hücre (şekilli). Kalıplar 10. sınıfta çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kumeli-satir-iliski.js kişileri tek tek oluşturup sayar.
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

  const kumeli = (f, gruplar, kat, deg, o) => {
    // deg[g][k]: g. grubun k. kategorideki sayısı
    const s = f.svg(310, 220), en = Math.max(...deg.flat().filter((v) => v !== null), 1), yt = Math.ceil(en / 10) * 10, H = 140, X0 = 46, Y0 = 170;
    s.add(f.line(X0, Y0, 300, Y0, "ln"), f.line(X0, Y0, X0, Y0 - H - 8, "ln"));
    for (let t = 0; t <= yt; t += yt / 5) { const y = Y0 - (H * t) / yt; s.add(f.line(X0 - 3, y, 300, y, "grid"), f.text(X0 - 6, y + 4, String(t), { size: 10, a: "end" })); }
    const bw = 20, gap = 250 / kat.length;
    kat.forEach((k, i) => {
      const cx = X0 + gap * (i + 0.5);
      deg.forEach((d, g) => { const v = d[i], x = cx - bw + g * bw; if (v === null) { s.add(f.rect(x + 1, Y0 - 30, bw - 2, 30, "thin"), f.text(x + bw / 2, Y0 - 36, "?", { size: 12, cls: "b" })); } else s.add(f.rect(x + 1, Y0 - (H * v) / yt, bw - 2, (H * v) / yt, g === 0 ? "liq" : "liq2"), f.rect(x + 1, Y0 - (H * v) / yt, bw - 2, (H * v) / yt, "thin")); });
      s.add(f.text(cx, Y0 + 15, k, { size: 11 }));
    });
    gruplar.forEach((g, i) => s.add(f.rect(60 + i * 110, 200, 12, 10, i === 0 ? "liq" : "liq2"), f.text(76 + i * 110, 209, g, { size: 11, a: "start" })));
    if (o && o.not) s.add(f.text(296, 16, o.not, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  const yigin = (f, gruplar, yuzde, kat) => {
    // %100 yığılmış sütun: yuzde[g] = ilk kategorinin yüzdesi
    const s = f.svg(310, 210), H = 150, Y0 = 170;
    gruplar.forEach((g, i) => { const x = 70 + i * 100, h1 = (H * yuzde[i]) / 100; s.add(f.rect(x, Y0 - H, 60, H - h1, "liq2"), f.rect(x, Y0 - h1, 60, h1, "liq"), f.rect(x, Y0 - H, 60, H, "thin"), f.text(x + 30, Y0 + 16, g, { size: 11 }), f.text(x + 30, h1 < 24 ? Y0 - h1 - 8 : Y0 - h1 / 2 + 4, "%" + yuzde[i], { size: 11, cls: "b", halo: true })); });
    s.add(f.rect(250, 40, 12, 10, "liq"), f.text(266, 49, kat[0], { size: 10, a: "start" }), f.rect(250, 58, 12, 10, "liq2"), f.text(266, 67, kat[1], { size: 10, a: "start" }));
    return s;
  };
  const SEKIL = {
    "mat-10-kumeli-sutun": [
      (v, f) => kumeli(f, [L(f, "kızlar", "girls", "Mädchen"), L(f, "erkekler", "boys", "Jungen")], [L(f, "basket", "basketball", "Basketball"), L(f, "voleybol", "volleyball", "Volleyball"), L(f, "yüzme", "swimming", "Schwimmen")], [[v.k1, v.k2, v.k3], [v.e1, v.e2, v.e3]], { not: L(f, "öğrenci sayısı", "students", "Schüler") }),
      (v, f) => kumeli(f, [L(f, "sabah", "morning", "Morgen"), L(f, "akşam", "evening", "Abend")], [L(f, "otobüs", "bus", "Bus"), L(f, "metro", "metro", "U-Bahn"), L(f, "bisiklet", "bike", "Rad")], [[v.k1, v.k2, v.k3], [v.e1, v.e2, v.e3]], { not: L(f, "yolcu (yüz)", "riders (hundreds)", "Fahrgäste (Hundert)") }),
      (v, f) => kumeli(f, ["9-A", "9-B"], [L(f, "kitap", "book", "Buch"), L(f, "film", "film", "Film"), L(f, "oyun", "game", "Spiel")], [[v.k1, v.k2, v.k3], [v.e1, v.e2, v.e3]], { not: L(f, "tercih", "choice", "Wahl") }),
      (v, f) => kumeli(f, [L(f, "kent", "city", "Stadt"), L(f, "köy", "village", "Dorf")], [L(f, "evet", "yes", "ja"), L(f, "hayır", "no", "nein")], [[v.k1, v.k2], [null, v.e2]], { not: L(f, "anket yanıtı", "survey answer", "Umfrageantwort") }),
      (v, f) => kumeli(f, [L(f, "A ürünü", "product A", "Produkt A"), L(f, "B ürünü", "product B", "Produkt B")], [L(f, "memnun", "satisfied", "zufrieden"), L(f, "kararsız", "unsure", "unsicher"), L(f, "değil", "not", "nicht")], [[v.k1, v.k2, v.k3], [v.e1, v.e2, v.e3]], { not: L(f, "müşteri", "customers", "Kunden") }),
    ],
    "mat-10-satir-yuzde": [
      (v, f) => tablo(f, [["", L(f, "evet", "yes", "ja"), L(f, "hayır", "no", "nein"), L(f, "toplam", "total", "gesamt")], [L(f, "9. sınıf", "grade 9", "Klasse 9"), "%" + v.p, "%" + (100 - v.p), String(v.n1)], [L(f, "10. sınıf", "grade 10", "Klasse 10"), "%" + v.q, "%" + (100 - v.q), String(v.n2)]]),
      (v, f) => tablo(f, [["", L(f, "yürüyerek", "walk", "zu Fuß"), L(f, "servisle", "by bus", "Schulbus"), L(f, "toplam", "total", "gesamt")], [L(f, "A okulu", "school A", "Schule A"), "%" + v.p, "%" + (100 - v.p), String(v.n1)], [L(f, "B okulu", "school B", "Schule B"), "%" + v.q, "%" + (100 - v.q), String(v.n2)]]),
      (v, f) => tablo(f, [["", L(f, "geçti", "passed", "bestanden"), L(f, "kaldı", "failed", "nicht"), L(f, "toplam", "total", "gesamt")], [L(f, "kurs", "course", "Kurs"), String(v.a), String(v.b), String(v.a + v.b)], [L(f, "kurssuz", "no course", "ohne Kurs"), String(v.c), String(v.d), String(v.c + v.d)]]),
      (v, f) => tablo(f, [["", L(f, "çay", "tea", "Tee"), L(f, "kahve", "coffee", "Kaffee"), L(f, "toplam", "total", "gesamt")], [L(f, "öğretmen", "teachers", "Lehrer"), String(v.a), "%" + (100 - v.p), "?"], [L(f, "veli", "parents", "Eltern"), "%" + v.q, "%" + (100 - v.q), String(v.n2)]]),
      (v, f) => tablo(f, [["", L(f, "spor", "sport", "Sport"), L(f, "sanat", "art", "Kunst"), L(f, "toplam", "total", "gesamt")], [L(f, "kız", "girls", "Mädchen"), "%" + v.p, "%" + (100 - v.p), String(v.n1)], [L(f, "erkek", "boys", "Jungen"), "%" + v.q, "%" + (100 - v.q), String(v.n2)], [L(f, "hepsi", "all", "alle"), "?", "", String(v.n1 + v.n2)]]),
    ],
    "mat-10-iliski-eksik": [
      (v, f) => tablo(f, [["", L(f, "kahvaltı yapan", "breakfast", "Frühstück"), L(f, "yapmayan", "none", "keins")], [L(f, "sporcu", "sport", "Sport"), String(v.a), String(v.b)], [L(f, "sporsuz", "no sport", "ohne"), String(v.c), "x"]]),
      (v, f) => yigin(f, [L(f, "kent", "city", "Stadt"), L(f, "kırsal", "rural", "ländlich")], [v.p, v.q], [L(f, "evet", "yes", "ja"), L(f, "hayır", "no", "nein")]),
      (v, f) => tablo(f, [["", L(f, "gözlüklü", "glasses", "Brille"), L(f, "gözlüksüz", "no glasses", "ohne"), L(f, "toplam", "total", "gesamt")], [L(f, "kız", "girls", "Mädchen"), String(v.a), "", String(v.n1)], [L(f, "erkek", "boys", "Jungen"), "x", "", String(v.n2)]]),
      (v, f) => tablo(f, [["", L(f, "kırmızı", "red", "rot"), L(f, "mavi", "blue", "blau")], [L(f, "1. depo", "store 1", "Lager 1"), String(v.a), String(v.b)], [L(f, "2. depo", "store 2", "Lager 2"), String(v.c), String(v.d)]]),
      (v, f) => yigin(f, [L(f, "A hattı", "line A", "Linie A"), L(f, "B hattı", "line B", "Linie B")], [v.p, v.q], [L(f, "kusurlu", "faulty", "defekt"), L(f, "sağlam", "sound", "fehlerfrei")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Kümeli sütun grafiğinden koşullu yüzde ----------
  const GR = { j1: { min: 1, max: 3 }, j2: { min: 1, max: 3 }, S1: "pick(j1, 20, 25, 50)", S2: "pick(j2, 20, 25, 50)", k1: { min: 1, max: 24 }, k2: { min: 1, max: 24 }, e1: { min: 1, max: 24 }, e2: { min: 1, max: 24 }, k3: "S1 - k1 - k2", e3: "S2 - e1 - e2" };
  const GW = ["k3 > 0", "e3 > 0", "k1 != k2", "k2 != k3", "k1 != k3", "e1 != e2", "e2 != e3", "e1 != e3"];
  add({
    id: "mat-10-kumeli-sutun", topic: "mat-veri", level: 2,
    ...K({ ...GR, x: "100 * k1 / S1", d1: "k1", d2: "100 - x", d3: "x + 10", d4: "k1 + e1" }, GW,
      T("Kümeli sütun grafiği bir okulda kız ve erkek öğrencilerin seçtiği sporları gösteriyor (şekil). Kız öğrencilerin yüzde kaçı basketbolu seçmiştir?",
        "The clustered bar chart shows the sports chosen by girls and boys at a school (figure). What percent of the girls chose basketball?",
        "Das gruppierte Säulendiagramm zeigt, welche Sportarten Mädchen und Jungen einer Schule gewählt haben (Abbildung). Wie viel Prozent der Mädchen wählten Basketball?"),
      S(["Kızlar: basket {k1}, voleybol {k2}, yüzme {k3}; toplam {S1}.", "Kızlar içinde basketbolun koşullu göreli sıklığı {k1} / {S1}.", "{k1} / {S1} = %{x}."],
        ["Girls: basketball {k1}, volleyball {k2}, swimming {k3}; total {S1}.", "Within the girls, the conditional relative frequency of basketball is {k1} / {S1}.", "{k1} / {S1} = {x}%."],
        ["Mädchen: Basketball {k1}, Volleyball {k2}, Schwimmen {k3}; insgesamt {S1}.", "Unter den Mädchen ist die bedingte relative Häufigkeit von Basketball {k1} / {S1}.", "{k1} / {S1} = {x} %."]), { unit: "%" }),
    // Kurgular: bir grup içinde kategori yüzdesi, bir kategori içinde grup yüzdesi, iki sınıfta aynı tercihin yüzde puanı farkı, ilişki olmaması için eksik sütun, iki ürünün toplam müşterisinde memnunların yüzdesi
    scenarios: [
      {},
      K({ j1: { min: 1, max: 3 }, S1: "pick(j1, 20, 25, 50)", k1: { min: 1, max: 24 }, k2: { min: 1, max: 24 }, k3: "S1 - k1 - k2", t: { min: 1, max: 3 }, T: "pick(t, 20, 25, 50)", e2: "T - k2", e1: { min: 1, max: 24 }, e3: { min: 1, max: 24 }, x: "100 * k2 / T", d1: "100 - x", d2: "k2", d3: "x + 5", d4: "T" }, ["k3 > 0", "e2 > 0", "e2 <= 30", "x != 50", "e1 != e2", "e2 != e3", "e1 != e3", "k1 != k2"],
        T("Kümeli sütun grafiği bir hafta boyunca sabah ve akşam saatlerinde kullanılan ulaşım türlerini (yüz yolcu olarak) gösteriyor (şekil). Metro kullananların yüzde kaçı sabah yolculuk etmiştir?",
          "The clustered bar chart shows the transport used in the morning and evening during a week (in hundreds of riders) (figure). What percent of the metro riders travelled in the morning?",
          "Das gruppierte Säulendiagramm zeigt die morgens und abends genutzten Verkehrsmittel einer Woche (in Hundert Fahrgästen) (Abbildung). Wie viel Prozent der U-Bahn-Fahrgäste fuhren morgens?"),
        S(["Metro: sabah {k2}, akşam {e2} (yüz yolcu); toplam {T}.", "Koşul metro olduğundan payda metro kullananların toplamıdır.", "{k2} / {T} = %{x}."],
          ["Metro: morning {k2}, evening {e2} (hundreds); total {T}.", "The condition is metro, so the denominator is all metro riders.", "{k2} / {T} = {x}%."],
          ["U-Bahn: morgens {k2}, abends {e2} (Hundert); insgesamt {T}.", "Bedingung ist U-Bahn, also ist der Nenner die Gesamtzahl der U-Bahn-Fahrgäste.", "{k2} / {T} = {x} %."]), { unit: "%" }),
      K({ ...GR, x: "100 * k1 / S1 - 100 * e1 / S2", d1: "100 * k1 / S1", d2: "100 * e1 / S2", d3: "abs(k1 - e1)", d4: "x + 10" }, GW.concat(["d3 > 0"]),
        T("Kümeli sütun grafiği 9-A ve 9-B sınıflarındaki öğrencilerin hafta sonu etkinliği tercihlerini gösteriyor (şekil). Kitap okumayı seçenlerin oranı 9-A'da 9-B'dekinden kaç yüzde puanı fazladır?",
          "The clustered bar chart shows the weekend activity choices of students in classes 9-A and 9-B (figure). By how many percentage points is the share choosing books in 9-A higher than in 9-B?",
          "Das gruppierte Säulendiagramm zeigt die Wochenendwünsche der Klassen 9-A und 9-B (Abbildung). Um wie viele Prozentpunkte ist der Anteil, der Bücher wählt, in 9-A höher als in 9-B?"),
        S(["9-A: {k1} / {S1} = %{d1}.", "9-B: {e1} / {S2} = %{d2}.", "Fark {d1} − {d2} = {x} yüzde puanı."],
          ["9-A: {k1} / {S1} = {d1}%.", "9-B: {e1} / {S2} = {d2}%.", "Difference {d1} − {d2} = {x} percentage points."],
          ["9-A: {k1} / {S1} = {d1} %.", "9-B: {e1} / {S2} = {d2} %.", "Unterschied {d1} − {d2} = {x} Prozentpunkte."])),
      K({ k1: { min: 4, max: 20 }, k2: { min: 3, max: 15 }, m: { min: 2, max: 3 }, e2: "m * k2", x: "m * k1", d1: "e2", d2: "k1", d3: "x + 5", d4: "k1 + e2 - k2" }, ["k1 != k2", "e2 <= 40", "x <= 40"],
        T("Bir ankette kentte ve köyde yaşayanlara aynı soru soruldu. Grafikte köyde \"evet\" diyenlerin sütunu silinmiş (şekil). Yanıtlar yaşanan yerle ilişkili değilse, yani iki grupta \"evet\" ile \"hayır\" oranı aynıysa köyde kaç kişi \"evet\" demiştir?",
          "People living in a city and in a village were asked the same survey question. The bar for village \"yes\" answers has been erased (figure). If the answers are not associated with the place, i.e. the yes-to-no ratio is the same in both groups, how many in the village said \"yes\"?",
          "Bewohnern einer Stadt und eines Dorfes wurde dieselbe Frage gestellt. Die Säule der Dorf-Antworten \"ja\" fehlt (Abbildung). Wenn die Antworten nicht vom Wohnort abhängen, also das Verhältnis ja zu nein in beiden Gruppen gleich ist: Wie viele im Dorf sagten \"ja\"?"),
        S(["Kentte evet : hayır = {k1} : {k2}.", "Köyde de aynı oran olmalı: x : {e2} = {k1} : {k2}.", "x = {k1} · {e2} / {k2} = {x}."],
          ["In the city yes : no = {k1} : {k2}.", "The village must have the same ratio: x : {e2} = {k1} : {k2}.", "x = {k1} · {e2} / {k2} = {x}."],
          ["In der Stadt ja : nein = {k1} : {k2}.", "Im Dorf muss das Verhältnis gleich sein: x : {e2} = {k1} : {k2}.", "x = {k1} · {e2} / {k2} = {x}."])),
      K({ ...GR, x: "100 * (k1 + e1) / (S1 + S2)", d1: "k1 + e1", d2: "100 - x", d3: "x + 10", d4: "100 * k1 / S1" }, GW.concat(["(100 * (k1 + e1)) % (S1 + S2) == 0", "d4 != x"]),
        T("Kümeli sütun grafiği A ve B ürünlerini kullanan müşterilerin memnuniyetini gösteriyor (şekil). İki ürünü kullanan müşterilerin tamamı birlikte düşünülürse yüzde kaçı memnundur?",
          "The clustered bar chart shows how satisfied the customers of products A and B are (figure). Taking all customers of both products together, what percent are satisfied?",
          "Das gruppierte Säulendiagramm zeigt die Zufriedenheit der Kunden von Produkt A und B (Abbildung). Wie viel Prozent aller Kunden beider Produkte zusammen sind zufrieden?"),
        S(["Memnun: {k1} + {e1} = {d1}.", "Tüm müşteriler: {S1} + {S2} = {=S1+S2}.", "{d1} / {=S1+S2} = %{x}."],
          ["Satisfied: {k1} + {e1} = {d1}.", "All customers: {S1} + {S2} = {=S1+S2}.", "{d1} / {=S1+S2} = {x}%."],
          ["Zufrieden: {k1} + {e1} = {d1}.", "Alle Kunden: {S1} + {S2} = {=S1+S2}.", "{d1} / {=S1+S2} = {x} %."]), { unit: "%" }),
    ],
  });

  // ---------- 2) Satır yüzdeleri tablosu ----------
  const SY = { i: { min: 1, max: 19 }, ii: { min: 1, max: 19 }, m1: { min: 2, max: 15 }, m2: { min: 2, max: 15 }, p: "5 * i", q: "5 * ii", n1: "20 * m1", n2: "20 * m2" };
  add({
    id: "mat-10-satir-yuzde", topic: "mat-veri", level: 2,
    ...K({ ...SY, x: "p * n1 / 100", d1: "p", d2: "n1 - x", d3: "q * n2 / 100", d4: "x + 5" }, ["p != q"],
      T("Tabloda bir ankette 9. ve 10. sınıf öğrencilerinin verdiği yanıtların satır yüzdeleri ve her satırın toplam öğrenci sayısı verilmiştir (şekil). 9. sınıflardan kaç öğrenci \"evet\" demiştir?",
        "The table gives the row percentages of survey answers by grade 9 and grade 10 students and each row's total (figure). How many grade 9 students said \"yes\"?",
        "Die Tabelle zeigt die Zeilenprozente der Umfrageantworten der Klassen 9 und 10 und die Gesamtzahl jeder Zeile (Abbildung). Wie viele Schüler der Klasse 9 sagten \"ja\"?"),
      S(["Satır yüzdesi o satırın toplamına göredir.", "9. sınıf: {n1} öğrencinin %{p} kadarı.", "{n1} · {p} / 100 = {x} öğrenci."],
        ["A row percentage refers to that row's total.", "Grade 9: {p}% of {n1} students.", "{n1} · {p} / 100 = {x} students."],
        ["Zeilenprozente beziehen sich auf die Zeilensumme.", "Klasse 9: {p} % von {n1} Schülern.", "{n1} · {p} / 100 = {x} Schüler."])),
    // Kurgular: satır yüzdesinden hücre sayısı, iki satırdan sütun toplamı, sayı tablosundan sütun yüzdesi, bir hücre ve yüzdeden satır toplamı, iki satırın ağırlıklı ortalaması olan genel yüzde
    scenarios: [
      {},
      K({ ...SY, x: "p * n1 / 100 + q * n2 / 100", d1: "p * n1 / 100", d2: "q * n2 / 100", d3: "x + 10", d4: "n1 + n2 - x" }, ["p != q"],
        T("Tabloda iki okulun öğrencilerinin okula geliş biçimlerinin satır yüzdeleri ve okulların öğrenci sayıları verilmiştir (şekil). İki okuldan toplam kaç öğrenci okula yürüyerek gelir?",
          "The table gives the row percentages of how students at two schools get to school, and each school's number of students (figure). How many students in total walk to school?",
          "Die Tabelle zeigt die Zeilenprozente des Schulwegs an zwei Schulen und die Schülerzahlen (Abbildung). Wie viele Schüler kommen insgesamt zu Fuß?"),
        S(["A okulu: {n1} · {p} / 100 = {d1}.", "B okulu: {n2} · {q} / 100 = {d2}.", "Toplam {d1} + {d2} = {x}."],
          ["School A: {n1} · {p} / 100 = {d1}.", "School B: {n2} · {q} / 100 = {d2}.", "Total {d1} + {d2} = {x}."],
          ["Schule A: {n1} · {p} / 100 = {d1}.", "Schule B: {n2} · {q} / 100 = {d2}.", "Insgesamt {d1} + {d2} = {x}."])),
      K({ t: { min: 1, max: 3 }, T: "pick(t, 20, 25, 50)", a: { min: 2, max: 40 }, b: { min: 2, max: 30 }, d: { min: 2, max: 30 }, c: "T - a", x: "100 * a / T", d1: "a", d2: "100 - x", d3: "x + 10", d4: "c" }, ["c > 1", "x != 50", "a != b"],
        T("Tabloda bir sınavı geçen ve kalan öğrencilerin hazırlık kursuna gidip gitmediği verilmiştir (şekil). Sınavı geçen öğrencilerin yüzde kaçı kursa gitmiştir?",
          "The table shows students who passed or failed a test, split by whether they took a preparation course (figure). What percent of those who passed took the course?",
          "Die Tabelle zeigt bestandene und nicht bestandene Prüfungen, getrennt nach Vorbereitungskurs (Abbildung). Wie viel Prozent derer, die bestanden haben, besuchten den Kurs?"),
        S(["Sınavı geçenler: {a} + {c} = {T}.", "Bu sütunda kursa gidenler {a}.", "{a} / {T} = %{x}."],
          ["Passed: {a} + {c} = {T}.", "In this column {a} took the course.", "{a} / {T} = {x}%."],
          ["Bestanden: {a} + {c} = {T}.", "In dieser Spalte besuchten {a} den Kurs.", "{a} / {T} = {x} %."]), { unit: "%" }),
      K({ ...SY, m: { min: 1, max: 4 }, x: "20 * m", a: "p * x / 100", d1: "a", d2: "x - a", d3: "x + 20", d4: "2 * a" }, ["p != 50", "p != q", "a % 1 == 0"],
        T("Bir okul etkinliğinde öğretmenlerin ve velilerin içecek tercihleri tabloda verilmiştir; öğretmen satırının toplamı silinmiştir. Öğretmenlerden {a} kişi çay seçmiş ve öğretmenlerin %{=100-p} kadarı kahve seçmiştir (şekil). Etkinlikte kaç öğretmen vardır?",
          "Drink choices of teachers and parents at a school event are in the table; the teachers' row total has been erased. {a} teachers chose tea and {=100-p}% of the teachers chose coffee (figure). How many teachers were there?",
          "Die Getränkewahl von Lehrern und Eltern bei einem Schulfest steht in der Tabelle; die Zeilensumme der Lehrer fehlt. {a} Lehrer wählten Tee, {=100-p} % der Lehrer Kaffee (Abbildung). Wie viele Lehrer waren da?"),
        S(["Öğretmenlerin %{=100-p} kadarı kahve seçtiyse %{p} kadarı çay seçmiştir.", "{a} kişi, öğretmen sayısının %{p} kadarıdır.", "{a} · 100 / {p} = {x} öğretmen."],
          ["If {=100-p}% chose coffee, then {p}% chose tea.", "{a} people are {p}% of the teachers.", "{a} · 100 / {p} = {x} teachers."],
          ["Wenn {=100-p} % Kaffee wählten, wählten {p} % Tee.", "{a} Personen sind {p} % der Lehrer.", "{a} · 100 / {p} = {x} Lehrer."])),
      K({ ii: { min: 1, max: 9 }, jj: { min: 1, max: 9 }, m1: { min: 1, max: 10 }, m2: { min: 1, max: 10 }, p: "10 * ii", q: "10 * jj", n1: "10 * m1", n2: "10 * m2", x: "(p * n1 + q * n2) / (n1 + n2)", d1: "(p + q) / 2", d2: "p", d3: "q", d4: "x + 5" }, ["n1 != n2", "p != q", "(p * n1 + q * n2) % (n1 + n2) == 0", "d1 != x"],
        T("Tabloda bir kulüpteki kız ve erkek üyelerin spor ya da sanat dalını seçme yüzdeleri (satır yüzdeleri) ve üye sayıları verilmiştir (şekil). Kulübün tüm üyelerinin yüzde kaçı spor dalını seçmiştir?",
          "The table gives the percentages (row percentages) of girl and boy members of a club choosing sport or art, and the numbers of members (figure). What percent of all members chose sport?",
          "Die Tabelle zeigt, wie viel Prozent der Mädchen und Jungen eines Clubs Sport oder Kunst wählten (Zeilenprozente), und die Mitgliederzahlen (Abbildung). Wie viel Prozent aller Mitglieder wählten Sport?"),
        S(["Spor seçen kızlar {n1} · {p} / 100 = {=p*n1/100}, erkekler {n2} · {q} / 100 = {=q*n2/100}.", "Toplam spor seçen {=(p*n1+q*n2)/100}, tüm üyeler {=n1+n2}.", "{=(p*n1+q*n2)/100} / {=n1+n2} = %{x}; satır sayıları farklı olduğundan iki yüzdenin düz ortalaması değildir."],
          ["Girls choosing sport {n1} · {p} / 100 = {=p*n1/100}, boys {n2} · {q} / 100 = {=q*n2/100}.", "Sport in total {=(p*n1+q*n2)/100}, all members {=n1+n2}.", "{=(p*n1+q*n2)/100} / {=n1+n2} = {x}%; the rows differ in size, so it is not the plain average of the two percentages."],
          ["Mädchen mit Sport {n1} · {p} / 100 = {=p*n1/100}, Jungen {n2} · {q} / 100 = {=q*n2/100}.", "Sport insgesamt {=(p*n1+q*n2)/100}, alle Mitglieder {=n1+n2}.", "{=(p*n1+q*n2)/100} / {=n1+n2} = {x} %; die Zeilen sind verschieden groß, also nicht der einfache Mittelwert."]), { unit: "%" }),
    ],
  });

  // ---------- 3) İlişki olmaması için eksik hücre ----------
  add({
    id: "mat-10-iliski-eksik", topic: "mat-veri", level: 3,
    ...K({ a: { min: 4, max: 30 }, c: { min: 3, max: 30 }, m: { min: 2, max: 4 }, b: "m * a", x: "m * c", d1: "b + c - a", d2: "c", d3: "x + c", d4: "m + c" }, ["a != c", "b <= 90", "x <= 90"],
      T("Tabloda öğrencilerin sabah sporu yapıp yapmadığı ve kahvaltı edip etmediği verilmiştir (şekil). Bu iki değişken arasında ilişki yoksa, yani sabah sporu yapanlarda ve yapmayanlarda kahvaltı edenlerin oranı aynıysa x kaçtır?",
        "The table shows whether students do morning sport and whether they eat breakfast (figure). If the two variables are not associated, i.e. the share eating breakfast is the same with and without morning sport, what is x?",
        "Die Tabelle zeigt, ob Schüler morgens Sport treiben und ob sie frühstücken (Abbildung). Wenn die beiden Merkmale nicht zusammenhängen, also der Anteil der Frühstückenden mit und ohne Morgensport gleich ist: Wie groß ist x?"),
      S(["Sporcularda kahvaltı eden : etmeyen = {a} : {b}.", "Spor yapmayanlarda da aynı oran: {c} : x = {a} : {b}.", "x = {c} · {b} / {a} = {x}."],
        ["Among the sporty: breakfast : none = {a} : {b}.", "Same ratio without sport: {c} : x = {a} : {b}.", "x = {c} · {b} / {a} = {x}."],
        ["Mit Sport: Frühstück : keins = {a} : {b}.", "Ohne Sport dasselbe Verhältnis: {c} : x = {a} : {b}.", "x = {c} · {b} / {a} = {x}."])),
    // Kurgular: ilişkisizlik için eksik hücre, yüzdelik yığılmış sütunda iki grubun farkı, toplamları verilen tabloda eksik hücre, iki depoda renk oranları farkı, iki hattın kusur oranından toplam kusurlu sayısı
    scenarios: [
      {},
      K({ i: { min: 2, max: 18 }, ii: { min: 2, max: 18 }, p: "5 * i", q: "5 * ii", x: "abs(p - q)", d1: "p", d2: "q", d3: "100 - p", d4: "x + 10" }, ["x >= 10"],
        T("Yüzdelik yığılmış sütun grafiği kentte ve kırsalda yaşayanların bir soruya verdiği yanıtları gösteriyor (şekil). İki grupta \"evet\" diyenlerin yüzdeleri arasındaki fark kaç yüzde puanıdır?",
          "The 100% stacked bar chart shows city and rural answers to a question (figure). How many percentage points apart are the shares answering \"yes\"?",
          "Das 100-%-gestapelte Säulendiagramm zeigt die Antworten in Stadt und auf dem Land (Abbildung). Wie viele Prozentpunkte liegen die Ja-Anteile auseinander?"),
        S(["Kentte \"evet\" %{p}, kırsalda %{q}.", "Fark büyükten küçük çıkarılarak bulunur.", "{=max(p,q)} − {=min(p,q)} = {x} yüzde puanı; fark büyük olduğundan yanıt ile yaşanan yer ilişkilidir."],
          ["City \"yes\" {p}%, rural {q}%.", "Subtract the smaller from the larger.", "{=max(p,q)} − {=min(p,q)} = {x} percentage points; the gap is large, so answer and place are associated."],
          ["Stadt \"ja\" {p} %, Land {q} %.", "Kleineren vom größeren abziehen.", "{=max(p,q)} − {=min(p,q)} = {x} Prozentpunkte; der Unterschied ist groß, also hängen Antwort und Wohnort zusammen."])),
      K({ a: { min: 2, max: 20 }, r: { min: 2, max: 5 }, m: { min: 2, max: 3 }, n1: "r * a", n2: "m * n1", x: "m * a", d1: "a + n2 - n1", d2: "a", d3: "x + a", d4: "n2 - x" }, ["n2 <= 200"],
        T("Tabloda bir okuldaki kız ve erkek öğrenci sayıları ile gözlük kullanan kızların sayısı verilmiştir (şekil). Gözlük kullanmak cinsiyetle ilişkili değilse, yani iki grupta gözlük kullananların oranı aynıysa gözlüklü erkek sayısı x kaçtır?",
          "The table gives the numbers of girls and boys at a school and the number of girls who wear glasses (figure). If wearing glasses is not associated with gender, i.e. the share is the same in both groups, how many boys wear glasses?",
          "Die Tabelle zeigt die Zahl der Mädchen und Jungen einer Schule und die Zahl der Mädchen mit Brille (Abbildung). Wenn Brille tragen nicht vom Geschlecht abhängt, also der Anteil in beiden Gruppen gleich ist: Wie viele Jungen tragen eine Brille?"),
        S(["Kızlarda gözlüklü oranı {a} / {n1}.", "Erkeklerde de aynı oran: x / {n2} = {a} / {n1}.", "x = {n2} · {a} / {n1} = {x}."],
          ["Share with glasses among girls {a} / {n1}.", "Same share among boys: x / {n2} = {a} / {n1}.", "x = {n2} · {a} / {n1} = {x}."],
          ["Anteil mit Brille bei Mädchen {a} / {n1}.", "Bei Jungen gleich: x / {n2} = {a} / {n1}.", "x = {n2} · {a} / {n1} = {x}."])),
      K({ t1: { min: 1, max: 3 }, t2: { min: 1, max: 3 }, T1: "pick(t1, 20, 25, 50)", T2: "pick(t2, 20, 25, 50)", a: { min: 2, max: 48 }, c: { min: 1, max: 48 }, b: "T1 - a", d: "T2 - c", x: "100 * a / T1 - 100 * c / T2", d1: "100 * a / T1", d2: "100 * c / T2", d3: "abs(a - c) + 1", d4: "x + 5" }, ["b > 0", "d > 0"],
        T("Tabloda iki depodaki kırmızı ve mavi kumaş toplarının sayıları verilmiştir (şekil). 1. depoda kırmızıların oranı, 2. depodakinden kaç yüzde puanı fazladır?",
          "The table gives the numbers of red and blue fabric rolls in two stores (figure). By how many percentage points is the share of red higher in store 1 than in store 2?",
          "Die Tabelle zeigt die Zahl roter und blauer Stoffballen in zwei Lagern (Abbildung). Um wie viele Prozentpunkte ist der Rot-Anteil in Lager 1 höher als in Lager 2?"),
        S(["1. depo: {a} / ({a} + {b}) = %{d1}.", "2. depo: {c} / ({c} + {d}) = %{d2}.", "{d1} − {d2} = {x} yüzde puanı."],
          ["Store 1: {a} / ({a} + {b}) = {d1}%.", "Store 2: {c} / ({c} + {d}) = {d2}%.", "{d1} − {d2} = {x} percentage points."],
          ["Lager 1: {a} / ({a} + {b}) = {d1} %.", "Lager 2: {c} / ({c} + {d}) = {d2} %.", "{d1} − {d2} = {x} Prozentpunkte."])),
      K({ i: { min: 1, max: 9 }, ii: { min: 1, max: 9 }, u: { min: 2, max: 9 }, w: { min: 2, max: 9 }, p: "i", q: "ii", nA: "100 * u", nB: "100 * w", x: "p * u + q * w", d1: "p + q", d2: "p * u", d3: "q * w", d4: "x + 10" }, ["p != q", "u != w"],
        T("Yüzdelik yığılmış sütun grafiği bir fabrikanın A ve B hatlarında üretilen parçaların kusurlu ve sağlam oranlarını gösteriyor. Bir günde A hattında {nA}, B hattında {nB} parça üretiliyor (şekil). O gün toplam kaç kusurlu parça üretilmiştir?",
          "The 100% stacked bar chart shows faulty and sound shares of parts from lines A and B. In one day line A makes {nA} parts and line B {nB} (figure). How many faulty parts were made that day?",
          "Das 100-%-gestapelte Säulendiagramm zeigt defekte und fehlerfreie Anteile der Linien A und B. An einem Tag fertigt A {nA} und B {nB} Teile (Abbildung). Wie viele defekte Teile entstanden an dem Tag?"),
        S(["A hattı: {nA} · {p} / 100 = {d2}.", "B hattı: {nB} · {q} / 100 = {d3}.", "Toplam {d2} + {d3} = {x}."],
          ["Line A: {nA} · {p} / 100 = {d2}.", "Line B: {nB} · {q} / 100 = {d3}.", "Total {d2} + {d3} = {x}."],
          ["Linie A: {nA} · {p} / 100 = {d2}.", "Linie B: {nB} · {q} / 100 = {d3}.", "Insgesamt {d2} + {d3} = {x}."])),
    ],
  });
})();
