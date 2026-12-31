// MATEMATİK · 10. sınıf (Maarif MAT.10.2 iki kategorik değişken, iki yönlü tablo, koşullu göreli sıklık, kümeli
// sütun grafiği, ilişkililik; neden-sonuç değil), zor düzey: yüzdelerden iki yönlü tablo kurma; koşullu göreli
// sıklıklarla ilişkinin gücünü karşılaştırma; yüzdeli (yığılmış) ve kümeli sütun grafiklerinden sayı ve oran bulma.
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-veri-zor-tablo.js tabloyu hücre hücre kurup sayar.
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
  const kumeli = (f, kat, a, b, ad) => {
    const s = f.svg(310, 230), n = kat.length, mx = Math.max(...a, ...b), X0 = 40, Y0 = 180, H = 140, gw = 250 / n, bw = Math.min(26, gw / 2 - 6), Y = (v) => Y0 - (v / mx) * H;
    s.add(f.line(X0, Y0, X0 + 255, Y0, "ln"), f.line(X0, Y0, X0, Y0 - H - 10, "ln"));
    kat.forEach((k, i) => { const x = X0 + i * gw + gw / 2; [[a[i], "liq", -bw - 1], [b[i], "liq2", 1]].forEach(([v, c, dx]) => s.add(f.rect(x + dx, Y(v), bw, Y0 - Y(v), c), f.rect(x + dx, Y(v), bw, Y0 - Y(v), "thin"), f.text(x + dx + bw / 2, Y(v) - 6, String(v), { size: 10 }))); s.add(f.text(x, Y0 + 14, k, { size: 10 })); });
    s.add(f.rect(60, 206, 12, 12, "liq"), f.text(78, 216, ad[0], { size: 11, a: "start" }), f.rect(170, 206, 12, 12, "liq2"), f.text(188, 216, ad[1], { size: 11, a: "start" }));
    return s;
  };
  const tabloG = (f, satirlar, w0 = 104) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), cw = (290 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 10 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };
  const yigili = (f, ad, p, T, ads) => {
    const s = f.svg(310, 240), Y0 = 180, H = 140, bw = 50;
    s.add(f.line(30, Y0, 290, Y0, "ln"));
    ad.forEach((g, i) => { const x = 50 + i * 85, h = (p[i] / 100) * H; s.add(f.rect(x, Y0 - H, bw, H - h, "liq"), f.rect(x, Y0 - h, bw, h, "liq2"), f.rect(x, Y0 - H, bw, H, "thin"), f.text(x + bw / 2, Y0 - h / 2 + 4, "%" + p[i], { size: 11, cls: "b" }), f.text(x + bw / 2, Y0 - H + (H - h) / 2 + 4, "%" + (100 - p[i]), { size: 10 }), f.text(x + bw / 2, Y0 + 15, g, { size: 11, cls: "b" }), f.text(x + bw / 2, Y0 + 29, "n = " + T[i], { size: 10, cls: "mut" })); });
    s.add(f.rect(40, 222, 12, 12, "liq2"), f.text(58, 232, ads[0], { size: 11, a: "start" }), f.rect(190, 222, 12, 12, "liq"), f.text(208, 232, ads[1], { size: 11, a: "start" }));
    return s;
  };
  const yuzde = (f, v) => L(f, "%" + v, v + "%", v + " %");

  const SEKIL = {
    "mat-10-yuzdeden-tablo": [
      (v, f) => tabloG(f, [["", L(f, "Grup payı", "Share", "Anteil"), L(f, "Geçenler", "Passed", "Bestanden")], [L(f, "Sabah", "Morning", "Vormittag"), yuzde(f, v.a), yuzde(f, v.b)], [L(f, "Öğleden sonra", "Afternoon", "Nachmittag"), yuzde(f, 100 - v.a), yuzde(f, v.c)], [L(f, "Toplam", "Total", "Gesamt"), String(v.N), "?"]], 120),
      (v, f) => tabloG(f, [["", L(f, "Kişi", "People", "Personen"), L(f, "Bisiklet", "Bicycle", "Fahrrad")], [L(f, "Merkez", "Centre", "Zentrum"), yuzde(f, v.a), yuzde(f, v.b)], [L(f, "Çevre", "Outskirts", "Stadtrand"), yuzde(f, 100 - v.a), yuzde(f, v.c)], [L(f, "Toplam", "Total", "Gesamt"), String(v.N), "?"]], 120),
      (v, f) => tabloG(f, [["", L(f, "Gönüllü", "Volunteer", "Freiwillig"), L(f, "Değil", "Not", "Nicht"), L(f, "Toplam", "Total", "Gesamt")], ["A", "?", "?", "?"], ["B", "?", "?", "?"], [L(f, "Toplam", "Total", "Gesamt"), "", "", String(v.N)]], 90),
      (v, f) => tabloG(f, [["", L(f, "Pay", "Share", "Anteil"), L(f, "Kahvaltı yapan", "Eat breakfast", "Frühstücken")], [L(f, "Yatılı", "Boarding", "Internat"), yuzde(f, v.a), yuzde(f, v.b)], [L(f, "Gündüzlü", "Day", "Tagesschüler"), yuzde(f, 100 - v.a), "?"], [L(f, "Genel", "Overall", "Insgesamt"), "", yuzde(f, v.g)]], 120),
      (v, f) => tabloG(f, [["", L(f, "Kişi", "People", "Personen"), L(f, "Bağış yapan", "Donors", "Spender")], [L(f, "Çevrim içi", "Online", "Online"), "?", yuzde(f, v.b)], [L(f, "Yüz yüze", "In person", "Vor Ort"), "?", yuzde(f, v.c)], [L(f, "Toplam", "Total", "Gesamt"), String(v.N), L(f, "eşit", "equal", "gleich")]], 120),
    ],
    "mat-10-iliski-guc": [
      (v, f) => tabloG(f, [[L(f, "50 kişilik grup", "group of 50", "Gruppe à 50"), L(f, "Spor yapan", "Do sport", "Treiben Sport")], [L(f, "1. ilçe, düzenli uyuyan", "District 1, regular sleep", "Bezirk 1, regelmäßig"), String(v.a1)], [L(f, "1. ilçe, düzensiz", "District 1, irregular", "Bezirk 1, unregelmäßig"), String(v.a2)], [L(f, "2. ilçe, düzenli uyuyan", "District 2, regular sleep", "Bezirk 2, regelmäßig"), String(v.b1)], [L(f, "2. ilçe, düzensiz", "District 2, irregular", "Bezirk 2, unregelmäßig"), String(v.b2)]], 190),
      (v, f) => kumeli(f, [L(f, "A şubesi", "Class A", "Klasse A"), L(f, "B şubesi", "Class B", "Klasse B"), L(f, "C şubesi", "Class C", "Klasse C")], [v.x1, v.x2, v.x3], [v.T1 - v.x1, v.T2 - v.x2, v.T3 - v.x3], [L(f, "projeyi bitiren", "finished project", "Projekt fertig"), L(f, "bitirmeyen", "not finished", "nicht fertig")]),
      (v, f) => tabloG(f, [["", L(f, "Hedefe ulaşan", "Reached goal", "Ziel erreicht"), L(f, "Toplam", "Total", "Gesamt")], [L(f, "Planlı çalışan", "Planned study", "Mit Plan"), String(v.x1), String(v.T1)], [L(f, "Plansız çalışan", "No plan", "Ohne Plan"), String(v.x2), "50"]], 120),
      (v, f) => tabloG(f, [["", L(f, "Geçenler", "Passed", "Bestanden"), L(f, "Geçemeyenler", "Failed", "Nicht bestanden")], [L(f, "Kişi sayısı", "People", "Personen"), String(v.P), String(v.Q)], [L(f, "Kursa katılan", "In course", "Im Kurs"), yuzde(f, v.g), yuzde(f, v.h)]], 90),
      (v, f) => tabloG(f, [["", L(f, "Evet", "Yes", "Ja"), L(f, "Hayır", "No", "Nein"), L(f, "Toplam", "Total", "Gesamt")], ["A", "?", "?", "50"], ["B", "?", "?", "25"], [L(f, "Toplam", "Total", "Gesamt"), String(v.E), "", "75"]], 90),
    ],
    "mat-10-yigili-sutun": [
      (v, f) => yigili(f, ["I", "II", "III"], [v.p1, v.p2, v.p3], [v.T1, v.T2, v.T3], [L(f, "evet", "yes", "ja"), L(f, "hayır", "no", "nein")]),
      (v, f) => yigili(f, [L(f, "Kuzey", "North", "Nord"), L(f, "Orta", "Centre", "Mitte"), L(f, "Güney", "South", "Süd")], [v.p1, v.p2, v.p3], [v.T1, v.T2, v.T3], [L(f, "geri dönüşüm yapan", "recycles", "recycelt"), L(f, "yapmayan", "does not", "nicht")]),
      (v, f) => yigili(f, [L(f, "Sabah", "Morning", "Früh"), L(f, "Öğle", "Noon", "Mittag"), L(f, "Akşam", "Evening", "Abend")], [v.p1, v.p2, v.p3], [v.T1, v.T2, v.T3], [L(f, "memnun", "satisfied", "zufrieden"), L(f, "memnun değil", "not satisfied", "unzufrieden")]),
      (v, f) => kumeli(f, ["I", "II", "III"], [v.c1, v.c2, v.c3], [v.T1 - v.c1, v.T2 - v.c2, v.T3 - v.c3], [L(f, "aşı olan", "vaccinated", "geimpft"), L(f, "olmayan", "not", "nicht")]),
      (v, f) => yigili(f, ["A", "B", "C"], [v.p1, v.p2, v.p3], [v.T1, v.T2, v.T3], [L(f, "kulübe üye", "club member", "Clubmitglied"), L(f, "üye değil", "not a member", "kein Mitglied")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Yüzdelerden iki yönlü tablo kurma ----------
  add({
    id: "mat-10-yuzdeden-tablo", topic: "mat-veri", level: 3, kesir: true,
    ...K({ u: { min: 2, max: 6 }, ja: { min: 2, max: 8 }, jb: { min: 2, max: 9 }, jc: { min: 1, max: 8 }, a: "10 * ja", b: "10 * jb", c: "10 * jc", N: "100 * u", A: "u * a", B: "N - A", xa: "A * b / 100", xb: "B * c / 100", x: "xa + xb", d1: "xa", d2: "xb", d3: "N * (b + c) / 200", d4: "N * b / 100" }, ["b != c"],
      T("Bir kursun {N} katılımcısının %{a} kadarı sabah grubunda, kalanı öğleden sonra grubundadır. Sabah grubundakilerin %{b} kadarı, öğleden sonra grubundakilerin %{c} kadarı sertifika sınavını geçmiştir (şekil). Sınavı geçen toplam kaç katılımcı vardır?",
        "A course has {N} participants: {a}% are in the morning group and the rest in the afternoon group. {b}% of the morning group and {c}% of the afternoon group passed the certificate exam (figure). How many participants passed in total?",
        "Ein Kurs hat {N} Teilnehmende: {a} % sind in der Vormittagsgruppe, der Rest in der Nachmittagsgruppe. {b} % der Vormittagsgruppe und {c} % der Nachmittagsgruppe haben die Zertifikatsprüfung bestanden (Abbildung). Wie viele haben insgesamt bestanden?"),
      S(["Sabah grubu {A}, öğleden sonra grubu {B} kişidir.", "Geçenler: sabah {A} · {b}/100 = {xa}, öğleden sonra {B} · {c}/100 = {xb}.", "Toplam {xa} + {xb} = {x}."],
        ["The morning group has {A}, the afternoon group {B} people.", "Passed: morning {A} · {b}/100 = {xa}, afternoon {B} · {c}/100 = {xb}.", "Total {xa} + {xb} = {x}."],
        ["Vormittagsgruppe {A}, Nachmittagsgruppe {B} Personen.", "Bestanden: vormittags {A} · {b}/100 = {xa}, nachmittags {B} · {c}/100 = {xb}.", "Zusammen {xa} + {xb} = {x}."])),
    // Kurgular: geçenlerin toplamı, bisiklet kullananların kaçta kaçının merkezden olduğu, gönüllü olmayanların bir gruptaki sayısı, genel yüzdeden öbür grubun yüzdesi, eşit bağışçı sayısından grup büyüklüğü
    scenarios: [
      {},
      K({ u: { min: 2, max: 6 }, ja: { min: 2, max: 8 }, jb: { min: 1, max: 9 }, jc: { min: 1, max: 9 }, a: "10 * ja", b: "10 * jb", c: "10 * jc", N: "100 * u", A: "u * a", B: "N - A", xa: "A * b / 100", xb: "B * c / 100", x: "xa / (xa + xb)", d1: "a / 100", d2: "b / (b + c)", d3: "xb / (xa + xb)", d4: "xa / N" }, ["b != c"],
        T("Bir ilçede ankete katılan {N} kişinin %{a} kadarı merkezde, kalanı çevre mahallelerde oturmaktadır. Merkezde oturanların %{b} kadarı, çevrede oturanların %{c} kadarı işe bisikletle gitmektedir (şekil). İşe bisikletle gidenlerin kaçta kaçı merkezde oturmaktadır?",
          "Of {N} people surveyed in a district, {a}% live in the centre and the rest in the outskirts. {b}% of those in the centre and {c}% of those in the outskirts cycle to work (figure). What fraction of those who cycle to work live in the centre?",
          "Von {N} befragten Personen eines Bezirks wohnen {a} % im Zentrum, der Rest am Stadtrand. {b} % der Zentrumsbewohner und {c} % der Stadtrandbewohner fahren mit dem Fahrrad zur Arbeit (Abbildung). Welcher Anteil der Radfahrenden wohnt im Zentrum?"),
        S(["Merkez {A}, çevre {B} kişi.", "Bisikletle gidenler: merkezden {xa}, çevreden {xb}; toplam {=xa+xb}.", "İstenen oran {xa}/{=xa+xb} = {=xa/(xa+xb):k}."],
          ["Centre {A}, outskirts {B} people.", "Cyclists: {xa} from the centre, {xb} from the outskirts; {=xa+xb} in all.", "Fraction {xa}/{=xa+xb} = {=xa/(xa+xb):k}."],
          ["Zentrum {A}, Stadtrand {B} Personen.", "Radfahrende: {xa} aus dem Zentrum, {xb} vom Stadtrand; zusammen {=xa+xb}.", "Anteil {xa}/{=xa+xb} = {=xa/(xa+xb):k}."])),
      K({ u: { min: 2, max: 6 }, ja: { min: 2, max: 8 }, jb: { min: 1, max: 9 }, jc: { min: 1, max: 9 }, a: "10 * ja", b: "10 * jb", c: "10 * jc", N: "100 * u", A: "u * a", B: "N - A", xa: "A * b / 100", xb: "B * c / 100", x: "B - xb", d1: "xb", d2: "A - xa", d3: "N - xa - xb", d4: "B" }, ["b != c"],
        T("Bir okulun {N} öğrencisi A ve B binalarında ders görmektedir; öğrencilerin %{a} kadarı A binasındadır. A binasındakilerin %{b} kadarı, B binasındakilerin %{c} kadarı bir çevre projesine gönüllü olmuştur. Şekildeki tabloda B binasında gönüllü olmayan öğrencilerin hücresine kaç yazılmalıdır?",
          "A school's {N} students study in buildings A and B; {a}% of them are in building A. {b}% of those in A and {c}% of those in B volunteered for an environmental project. Which number belongs in the table cell for students in building B who did not volunteer (figure)?",
          "Die {N} Lernenden einer Schule verteilen sich auf die Gebäude A und B; {a} % sind in Gebäude A. {b} % der Lernenden in A und {c} % der in B haben sich freiwillig für ein Umweltprojekt gemeldet. Welche Zahl gehört in die Tabellenzelle für Lernende in B, die sich nicht gemeldet haben (Abbildung)?"),
        S(["B binasında {N} − {A} = {B} öğrenci vardır.", "Bunların {B} · {c}/100 = {xb} kadarı gönüllüdür.", "Gönüllü olmayanlar {B} − {xb} = {x}."],
          ["Building B has {N} − {A} = {B} students.", "{B} · {c}/100 = {xb} of them volunteered.", "Non-volunteers {B} − {xb} = {x}."],
          ["In Gebäude B sind {N} − {A} = {B} Lernende.", "Davon haben sich {B} · {c}/100 = {xb} gemeldet.", "Nicht gemeldet: {B} − {xb} = {x}."])),
      K({ ja: { min: 2, max: 8 }, jb: { min: 1, max: 9 }, jc: { min: 1, max: 9 }, a: "10 * ja", b: "10 * jb", c: "10 * jc", g: "(a * b + (100 - a) * c) / 100", x: "c", d1: "2 * g - b", d2: "g", d3: "b", d4: "100 - c" }, ["b != c", "d1 > 0", "d1 < 100"],
        T("Bir okulun öğrencilerinin %{a} kadarı yatılı, kalanı gündüzlüdür. Yatılı öğrencilerin %{b} kadarı okulda kahvaltı yapmaktadır. Tüm öğrencilerin %{g} kadarı okulda kahvaltı yaptığına göre gündüzlü öğrencilerin yüzde kaçı okulda kahvaltı yapmaktadır (şekil)?",
          "{a}% of a school's students are boarders and the rest are day students. {b}% of the boarders eat breakfast at school. If {g}% of all students eat breakfast at school, what percentage of the day students do so (figure)?",
          "{a} % der Lernenden einer Schule wohnen im Internat, die übrigen sind Tagesschüler. {b} % der Internatsschüler frühstücken in der Schule. Wenn {g} % aller Lernenden in der Schule frühstücken, wie viel Prozent der Tagesschüler tun das (Abbildung)?"),
        S(["100 öğrenci düşünülür: {a} yatılı, {=100-a} gündüzlü.", "Kahvaltı yapan {g} kişinin {=a*b/100} kadarı yatılıdır; gündüzlülerden {=g-a*b/100} kişi kalır.", "{=g-a*b/100}/{=100-a} = %{x}."],
          ["Take 100 students: {a} boarders, {=100-a} day students.", "Of the {g} who eat breakfast, {=a*b/100} are boarders; {=g-a*b/100} are day students.", "{=g-a*b/100}/{=100-a} = {x}%."],
          ["Man denkt an 100 Lernende: {a} im Internat, {=100-a} Tagesschüler.", "Von den {g} Frühstückenden sind {=a*b/100} im Internat; {=g-a*b/100} sind Tagesschüler.", "{=g-a*b/100}/{=100-a} = {x} %."])),
      K({ jb: { min: 1, max: 9 }, jc: { min: 1, max: 9 }, w: { min: 2, max: 6 }, b: "10 * jb", c: "10 * jc", A: "c * w", B: "b * w", N: "A + B", x: "A", d1: "B", d2: "N / 2", d3: "A * b / 100", d4: "N * c / 100" }, ["b != c"],
        T("Bir yardım kampanyasına {N} kişi katılmıştır; katılımcıların bir kısmı çevrim içi, kalanı yüz yüze katılmıştır. Çevrim içi katılanların %{b} kadarı, yüz yüze katılanların %{c} kadarı bağış yapmıştır ve iki gruptan bağış yapanların sayısı eşittir (şekil). Çevrim içi katılan kaç kişi vardır?",
          "{N} people took part in a charity campaign, some online and the rest in person. {b}% of the online participants and {c}% of the in-person participants donated, and the two groups have the same number of donors (figure). How many took part online?",
          "An einer Spendenaktion nahmen {N} Personen teil, ein Teil online, der Rest vor Ort. {b} % der Online-Teilnehmenden und {c} % der Teilnehmenden vor Ort haben gespendet, und beide Gruppen haben gleich viele Spender (Abbildung). Wie viele nahmen online teil?"),
        S(["Çevrim içi sayısına a denirse yüz yüze katılan {N} − a kişidir.", "a · {b} = ({N} − a) · {c}, buradan a = {N} · {c} / ({b} + {c}).", "a = {x}."],
          ["Call the online count a; then {N} − a took part in person.", "a · {b} = ({N} − a) · {c}, so a = {N} · {c} / ({b} + {c}).", "a = {x}."],
          ["Nennt man die Online-Zahl a, so waren {N} − a vor Ort.", "a · {b} = ({N} − a) · {c}, also a = {N} · {c} / ({b} + {c}).", "a = {x}."])),
    ],
  });

  // ---------- 2) Koşullu göreli sıklıklarla ilişkinin gücü ----------
  add({
    id: "mat-10-iliski-guc", topic: "mat-veri", level: 3,
    ...K({ a1: { min: 5, max: 45 }, a2: { min: 5, max: 45 }, b1: { min: 5, max: 45 }, b2: { min: 5, max: 45 }, DA: "2 * abs(a1 - a2)", DB: "2 * abs(b1 - b2)", x: "max(DA, DB)", d1: "min(DA, DB)", d2: "2 * abs(a1 - b1)", d3: "abs(a1 - a2) + abs(b1 - b2)", d4: "max(abs(a1 - a2), abs(b1 - b2))" }, ["DA != DB", "d1 > 0", "d2 > 0"],
      T("İki ilçede uyku düzeni ile düzenli spor yapma arasındaki ilişki inceleniyor. Her ilçede düzenli uyuyan 50 ve düzensiz uyuyan 50 kişiye soru sorulmuş, spor yapanların sayıları tabloda verilmiştir (şekil). İki yüzde arasındaki fark daha büyük olan ilçede bu fark kaç yüzde puandır?",
        "Two districts study the relation between sleep pattern and regular exercise. In each district 50 regular and 50 irregular sleepers were asked; the numbers who exercise are in the table (figure). In the district where the gap between the two percentages is larger, how many percentage points is that gap?",
        "In zwei Bezirken wird der Zusammenhang zwischen Schlafrhythmus und regelmäßigem Sport untersucht. In jedem Bezirk wurden 50 regelmäßig und 50 unregelmäßig Schlafende befragt; die Zahlen der Sporttreibenden stehen in der Tabelle (Abbildung). Wie viele Prozentpunkte beträgt der Unterschied im Bezirk mit dem größeren Unterschied?"),
      S(["Her grup 50 kişi olduğundan yüzde, sayının 2 katıdır.", "1. ilçede fark |{=2*a1} − {=2*a2}| = {DA}, 2. ilçede |{=2*b1} − {=2*b2}| = {DB} puan.", "Büyük olan {x} puandır; ilişki o ilçede daha güçlü görünür."],
        ["Each group has 50 people, so the percentage is twice the count.", "District 1: |{=2*a1} − {=2*a2}| = {DA}; district 2: |{=2*b1} − {=2*b2}| = {DB} points.", "The larger is {x} points; the relation looks stronger there."],
        ["Jede Gruppe hat 50 Personen, also ist der Prozentwert das Doppelte der Anzahl.", "Bezirk 1: |{=2*a1} − {=2*a2}| = {DA}; Bezirk 2: |{=2*b1} − {=2*b2}| = {DB} Punkte.", "Der größere Wert ist {x} Punkte; dort wirkt der Zusammenhang stärker."])),
    // Kurgular: iki ilçede yüzde farkı, üç şubede en yüksek ve en düşük oran farkı, iki oranın kaç katı olduğu, sütun yüzdelerinden satır yüzdesi, puan farkı ve toplamdan hücre
    scenarios: [
      {},
      K({ j1: { min: 1, max: 3 }, j2: { min: 1, max: 3 }, j3: { min: 1, max: 3 }, T1: "pick(j1, 20, 25, 50)", T2: "pick(j2, 20, 25, 50)", T3: "pick(j3, 20, 25, 50)", x1: { min: 2, max: 18 }, x2: { min: 2, max: 18 }, x3: { min: 2, max: 18 }, P1: "100 * x1 / T1", P2: "100 * x2 / T2", P3: "100 * x3 / T3", x: "max(P1, P2, P3) - min(P1, P2, P3)", d1: "max(x1, x2, x3) - min(x1, x2, x3)", d2: "max(P1, P2, P3)", d3: "100 - x", d4: "abs(P1 - P3)" }, ["x1 < T1", "x2 < T2", "x3 < T3", "x > 0", "d4 != x", "d1 != x"],
        T("Grafikte A, B ve C şubelerinde dönem projesini bitiren ve bitirmeyen öğrenci sayıları verilmiştir (şekil). Projeyi bitirenlerin oranı en yüksek olan şube ile en düşük olan şube arasındaki fark kaç yüzde puandır?",
          "The chart shows how many students in classes A, B and C finished and did not finish the term project (figure). How many percentage points separate the class with the highest finishing rate from the class with the lowest?",
          "Das Diagramm zeigt, wie viele Lernende der Klassen A, B und C das Semesterprojekt beendet bzw. nicht beendet haben (Abbildung). Wie viele Prozentpunkte liegen zwischen der Klasse mit der höchsten und der mit der niedrigsten Abschlussquote?"),
        S(["Şube mevcutları {T1}, {T2}, {T3}.", "Bitirme oranları %{P1}, %{P2}, %{P3}.", "Fark {=max(P1,P2,P3)} − {=min(P1,P2,P3)} = {x} puan."],
          ["Class sizes {T1}, {T2}, {T3}.", "Finishing rates {P1}%, {P2}%, {P3}%.", "Gap {=max(P1,P2,P3)} − {=min(P1,P2,P3)} = {x} points."],
          ["Klassengrößen {T1}, {T2}, {T3}.", "Abschlussquoten {P1} %, {P2} %, {P3} %.", "Unterschied {=max(P1,P2,P3)} − {=min(P1,P2,P3)} = {x} Punkte."])),
      K({ u: { min: 1, max: 4 }, jq: { min: 1, max: 4 }, jt: { min: 1, max: 2 }, q: "pick(jq, 1.5, 2, 2.5, 3)", p2: "10 * u", p1: "q * p2", T1: "pick(jt, 20, 40)", x1: "p1 * T1 / 100", x2: "5 * u", x: "q", d1: "p1 - p2", d2: "x1 / x2", d3: "q + 1", d4: "q - 0.5" }, ["p1 <= 95", "d2 != x", "d4 > 0"],
        T("Bir okulda planlı çalışan {T1} öğrenciden {x1} kişi, plansız çalışan 50 öğrenciden {x2} kişi dönem hedefine ulaşmıştır (şekil). Planlı çalışanlarda hedefe ulaşma oranı, plansız çalışanlardakinin kaç katıdır?",
          "At a school, {x1} of {T1} students who study with a plan and {x2} of 50 who study without one reached their term goal (figure). How many times the no-plan rate is the with-plan rate?",
          "An einer Schule haben {x1} von {T1} Lernenden mit Lernplan und {x2} von 50 ohne Plan ihr Semesterziel erreicht (Abbildung). Das Wievielfache der Quote ohne Plan ist die Quote mit Plan?"),
        S(["Planlı: {x1}/{T1} = %{p1}.", "Plansız: {x2}/50 = %{p2}.", "{p1} / {p2} = {x} kat; bu bir ilişki gösterir, tek başına neden-sonuç göstermez."],
          ["With plan: {x1}/{T1} = {p1}%.", "Without plan: {x2}/50 = {p2}%.", "{p1} / {p2} = {x} times; this shows a relation, not by itself cause and effect."],
          ["Mit Plan: {x1}/{T1} = {p1} %.", "Ohne Plan: {x2}/50 = {p2} %.", "{p1} / {p2} = {x}-fach; das zeigt einen Zusammenhang, für sich allein aber keine Ursache."])),
      K({ jk: { min: 1, max: 3 }, K: "pick(jk, 20, 25, 50)", c1: { min: 3, max: 22 }, jg: { min: 1, max: 4 }, jh: { min: 1, max: 4 }, g: "pick(jg, 10, 20, 25, 50)", h: "pick(jh, 10, 20, 25, 50)", c2: "K - c1", P: "c1 * 100 / g", Q: "c2 * 100 / h", x: "100 * c1 / K", d1: "g", d2: "round(100 * P / (P + Q))", d3: "100 - x", d4: "h" }, ["c1 < K", "g != h", "P <= 400", "Q <= 400"],
        T("Bir sınavı geçen {P} ve geçemeyen {Q} öğrenciye hazırlık kursuna katılıp katılmadıkları sorulmuştur. Geçenlerin %{g} kadarı, geçemeyenlerin %{h} kadarı kursa katılmıştır (şekil). Kursa katılan öğrencilerin yüzde kaçı sınavı geçmiştir?",
          "{P} students who passed an exam and {Q} who failed were asked whether they took a preparation course. {g}% of those who passed and {h}% of those who failed took it (figure). What percentage of the course participants passed?",
          "{P} Lernende, die eine Prüfung bestanden haben, und {Q}, die nicht bestanden haben, wurden nach einem Vorbereitungskurs gefragt. {g} % der Bestandenen und {h} % der Nichtbestandenen nahmen teil (Abbildung). Wie viel Prozent der Kursteilnehmenden haben bestanden?"),
        S(["Kursa katılan geçenler {P} · {g}/100 = {c1}, geçemeyenler {Q} · {h}/100 = {c2}.", "Kursa katılanlar toplam {K} kişidir.", "{c1}/{K} = %{x}."],
          ["Course participants who passed: {P} · {g}/100 = {c1}; who failed: {Q} · {h}/100 = {c2}.", "So {K} took the course.", "{c1}/{K} = {x}%."],
          ["Kursteilnehmende mit Bestehen: {P} · {g}/100 = {c1}; ohne: {Q} · {h}/100 = {c2}.", "Also nahmen {K} teil.", "{c1}/{K} = {x} %."])),
      K({ b: { min: 2, max: 20 }, e: { min: 1, max: 20 }, xA: "2 * b + e", E: "3 * b + e", dd: "2 * e", x: "xA", d1: "b", d2: "floor(E / 2)", d3: "xA + e", d4: "E - e" }, ["xA <= 45", "d2 != x", "d3 <= 50"],
        T("A grubunda 50, B grubunda 25 kişiye bir etkinliğe katılıp katılmayacakları sorulmuştur. Evet diyenlerin oranı A grubunda B grubundakinden {dd} yüzde puanı fazladır ve iki grupta toplam {E} kişi evet demiştir (şekil). A grubunda kaç kişi evet demiştir?",
          "50 people in group A and 25 in group B were asked whether they will join an event. The share of yes answers is {dd} percentage points higher in A than in B, and {E} people said yes in total (figure). How many said yes in group A?",
          "In Gruppe A wurden 50, in Gruppe B 25 Personen gefragt, ob sie an einer Veranstaltung teilnehmen. Der Ja-Anteil ist in A um {dd} Prozentpunkte höher als in B, und insgesamt sagten {E} Personen ja (Abbildung). Wie viele sagten in A ja?"),
        S(["A'daki evet sayısı a, B'deki evet sayısı b olsun: a + b = {E}.", "Yüzdeler 2a ve 4b olduğundan 2a − 4b = {dd}.", "İki denklemden a = ({dd} + 4 · {E}) / 6 = {x}."],
          ["Let a and b be the yes counts in A and B: a + b = {E}.", "The percentages are 2a and 4b, so 2a − 4b = {dd}.", "Hence a = ({dd} + 4 · {E}) / 6 = {x}."],
          ["Seien a und b die Ja-Zahlen in A und B: a + b = {E}.", "Die Prozentwerte sind 2a und 4b, also 2a − 4b = {dd}.", "Daraus a = ({dd} + 4 · {E}) / 6 = {x}."])),
    ],
  });

  // ---------- 3) Yüzdeli (yığılmış) ve kümeli sütun grafikleri ----------
  add({
    id: "mat-10-yigili-sutun", topic: "mat-veri", level: 3, kesir: true,
    ...K({ t1: { min: 1, max: 5 }, t2: { min: 1, max: 5 }, t3: { min: 1, max: 5 }, q1: { min: 4, max: 16 }, q2: { min: 4, max: 16 }, q3: { min: 4, max: 16 }, T1: "20 * t1", T2: "20 * t2", T3: "20 * t3", p1: "5 * q1", p2: "5 * q2", p3: "5 * q3", c1: "t1 * q1", c2: "t2 * q2", c3: "t3 * q3", x: "c1 + c2 + c3", d1: "c1 + c2", d2: "round((p1 + p2 + p3) * (T1 + T2 + T3) / 300)", d3: "T1 + T2 + T3 - x", d4: "p1 + p2 + p3" }, ["d2 != x"],
      T("Yüzdeli sütun grafiği üç gruptaki kişilerin bir soruya verdiği yanıtları gösteriyor; her sütunun altında grubun kişi sayısı yazılıdır (şekil). Üç grupta toplam kaç kişi evet demiştir?",
        "The percentage bar chart shows the answers of three groups to a question; each bar has the group size below it (figure). How many people in the three groups said yes in total?",
        "Das Prozent-Säulendiagramm zeigt die Antworten dreier Gruppen auf eine Frage; unter jeder Säule steht die Gruppengröße (Abbildung). Wie viele Personen haben in den drei Gruppen insgesamt mit Ja geantwortet?"),
      S(["Her grupta evet sayısı = kişi sayısı · yüzde.", "{T1} · {p1}/100 = {c1}, {T2} · {p2}/100 = {c2}, {T3} · {p3}/100 = {c3}.", "Toplam {x}; yüzdeler doğrudan toplanmaz, çünkü gruplar farklı büyüklüktedir."],
        ["Yes count in each group = group size · percentage.", "{T1} · {p1}/100 = {c1}, {T2} · {p2}/100 = {c2}, {T3} · {p3}/100 = {c3}.", "Total {x}; percentages cannot be added directly because the groups differ in size."],
        ["Ja-Anzahl je Gruppe = Gruppengröße · Prozentwert.", "{T1} · {p1}/100 = {c1}, {T2} · {p2}/100 = {c2}, {T3} · {p3}/100 = {c3}.", "Zusammen {x}; Prozentwerte darf man nicht einfach addieren, weil die Gruppen verschieden groß sind."])),
    // Kurgular: toplam evet sayısı, geri dönüşüm yapanların kaçta kaçının bir bölgeden olduğu, memnun olmayanların en çok ve en az olduğu grupların farkı, kümeli sütunda en yüksek oran, yeni katılımla değişen oran
    scenarios: [
      {},
      K({ t1: { min: 1, max: 5 }, t2: { min: 1, max: 5 }, t3: { min: 1, max: 5 }, q1: { min: 4, max: 16 }, q2: { min: 4, max: 16 }, q3: { min: 4, max: 16 }, T1: "20 * t1", T2: "20 * t2", T3: "20 * t3", p1: "5 * q1", p2: "5 * q2", p3: "5 * q3", c1: "t1 * q1", c2: "t2 * q2", c3: "t3 * q3", S3: "c1 + c2 + c3", x: "c1 / S3", d1: "p1 / (p1 + p2 + p3)", d2: "T1 / (T1 + T2 + T3)", d3: "p1 / 100", d4: "(c2 + c3) / S3" }, [],
        T("Grafikte üç bölgede ankete katılanların geri dönüşüm yapıp yapmadığı yüzde olarak, katılımcı sayıları sütunların altında verilmiştir (şekil). Geri dönüşüm yapan katılımcıların kaçta kaçı Kuzey bölgesindendir?",
          "The chart shows, as percentages, whether respondents in three regions recycle, with the number of respondents under each bar (figure). What fraction of the respondents who recycle are from the North region?",
          "Das Diagramm zeigt in Prozent, ob die Befragten in drei Regionen recyceln; die Anzahl der Befragten steht unter jeder Säule (Abbildung). Welcher Anteil der Recycelnden stammt aus der Region Nord?"),
        S(["Geri dönüşüm yapanlar: Kuzey {c1}, Orta {c2}, Güney {c3}.", "Toplam {S3}.", "Kuzeyin payı {c1}/{S3} = {=c1/S3:k}."],
          ["Recyclers: North {c1}, Centre {c2}, South {c3}.", "Total {S3}.", "North's share {c1}/{S3} = {=c1/S3:k}."],
          ["Recycelnde: Nord {c1}, Mitte {c2}, Süd {c3}.", "Zusammen {S3}.", "Anteil Nord {c1}/{S3} = {=c1/S3:k}."])),
      K({ t1: { min: 1, max: 5 }, t2: { min: 1, max: 5 }, t3: { min: 1, max: 5 }, q1: { min: 4, max: 16 }, q2: { min: 4, max: 16 }, q3: { min: 4, max: 16 }, T1: "20 * t1", T2: "20 * t2", T3: "20 * t3", p1: "5 * q1", p2: "5 * q2", p3: "5 * q3", h1: "T1 - t1 * q1", h2: "T2 - t2 * q2", h3: "T3 - t3 * q3", x: "max(h1, h2, h3) - min(h1, h2, h3)", d1: "max(p1, p2, p3) - min(p1, p2, p3)", d2: "max(t1 * q1, t2 * q2, t3 * q3) - min(t1 * q1, t2 * q2, t3 * q3)", d3: "abs(h1 - h2)", d4: "max(h1, h2, h3)" }, ["x > 0", "d3 != x"],
        T("Bir lokantada sabah, öğle ve akşam servisinden memnun olan ve olmayan müşterilerin yüzdeleri grafikte, müşteri sayıları sütunların altında verilmiştir (şekil). Memnun olmayan müşteri sayısı en çok olan servis ile en az olan servis arasında kaç kişi fark vardır?",
          "The chart gives the percentages of satisfied and unsatisfied customers at a restaurant's morning, noon and evening service, with customer numbers below the bars (figure). By how many people does the service with the most unsatisfied customers exceed the one with the fewest?",
          "Das Diagramm zeigt für Früh-, Mittags- und Abendservice eines Lokals die Anteile zufriedener und unzufriedener Gäste; die Gästezahlen stehen unter den Säulen (Abbildung). Um wie viele Personen übertrifft der Service mit den meisten Unzufriedenen den mit den wenigsten?"),
        S(["Memnun olmayan sayısı = kişi sayısı · (100 − memnun yüzdesi)/100.", "Sabah {h1}, öğle {h2}, akşam {h3}.", "Fark {=max(h1,h2,h3)} − {=min(h1,h2,h3)} = {x}."],
          ["Unsatisfied = customers · (100 − satisfied percentage)/100.", "Morning {h1}, noon {h2}, evening {h3}.", "Difference {=max(h1,h2,h3)} − {=min(h1,h2,h3)} = {x}."],
          ["Unzufriedene = Gäste · (100 − Zufriedenenanteil)/100.", "Früh {h1}, mittags {h2}, abends {h3}.", "Unterschied {=max(h1,h2,h3)} − {=min(h1,h2,h3)} = {x}."])),
      K({ j1: { min: 1, max: 3 }, j2: { min: 1, max: 3 }, j3: { min: 1, max: 3 }, T1: "pick(j1, 20, 25, 50)", T2: "pick(j2, 20, 25, 50)", T3: "pick(j3, 20, 25, 50)", c1: { min: 2, max: 45 }, c2: { min: 2, max: 45 }, c3: { min: 2, max: 45 }, r1: "c1 / T1", r2: "c2 / T2", r3: "c3 / T3", x: "max(r1, r2, r3)", d1: "max(c1, c2, c3) / (c1 + c2 + c3)", d2: "min(r1, r2, r3)", d3: "max(c1, c2, c3) / max(T1, T2, T3)", d4: "(c1 + c2 + c3) / (T1 + T2 + T3)" }, ["c1 < T1", "c2 < T2", "c3 < T3", "r1 != r2", "r2 != r3", "r1 != r3"],
        T("Kümeli sütun grafiği üç mahallede aşı olan ve olmayan kişi sayılarını gösteriyor (şekil). Aşı olanların oranı en yüksek olan mahallede bu oran kaçtır?",
          "The grouped bar chart shows how many people in three neighbourhoods are vaccinated and not vaccinated (figure). In the neighbourhood with the highest vaccination rate, what is that rate?",
          "Das gruppierte Säulendiagramm zeigt, wie viele Personen in drei Vierteln geimpft bzw. nicht geimpft sind (Abbildung). Wie hoch ist die Impfquote im Viertel mit der höchsten Quote?"),
        S(["Her mahallenin toplamı iki sütunun toplamıdır: {T1}, {T2}, {T3}.", "Oranlar {c1}/{T1}, {c2}/{T2}, {c3}/{T3}.", "En büyüğü {=max(r1,r2,r3):k}; en uzun sütun en yüksek oranı göstermeyebilir."],
          ["Each neighbourhood's total is the sum of its two bars: {T1}, {T2}, {T3}.", "Rates {c1}/{T1}, {c2}/{T2}, {c3}/{T3}.", "The largest is {=max(r1,r2,r3):k}; the tallest bar need not have the highest rate."],
          ["Die Summe beider Säulen ist die Viertelgröße: {T1}, {T2}, {T3}.", "Quoten {c1}/{T1}, {c2}/{T2}, {c3}/{T3}.", "Die größte ist {=max(r1,r2,r3):k}; die höchste Säule muss nicht die höchste Quote haben."])),
      K({ t1: { min: 1, max: 4 }, t2: { min: 1, max: 5 }, t3: { min: 1, max: 5 }, q1: { min: 4, max: 16 }, q2: { min: 4, max: 16 }, q3: { min: 4, max: 16 }, y: { min: 5, max: 20 }, T1: "20 * t1", T2: "20 * t2", T3: "20 * t3", p1: "5 * q1", p2: "5 * q2", p3: "5 * q3", c1: "t1 * q1", x: "(c1 + y) / (T1 + y)", d1: "(c1 + y) / T1", d2: "c1 / (T1 + y)", d3: "c1 / T1", d4: "(c1 + y) / (T1 + T2 + T3 + y)" }, ["d1 < 1"],
        T("Grafikte A, B ve C gruplarındaki öğrencilerden kulübe üye olanların yüzdeleri ve grupların öğrenci sayıları verilmiştir (şekil). A grubuna kulübe üye olan {y} yeni öğrenci katılırsa A grubunda üyelerin oranı kaç olur?",
          "The chart shows, for groups A, B and C, the percentage of students who are club members and the group sizes (figure). If {y} new students who are club members join group A, what will the members' share in group A be?",
          "Das Diagramm zeigt für die Gruppen A, B und C den Prozentsatz der Clubmitglieder und die Gruppengrößen (Abbildung). Wenn {y} neue Lernende, die Clubmitglieder sind, zu Gruppe A kommen, wie groß ist dann der Mitgliederanteil in A?"),
        S(["A grubunda {T1} · {p1}/100 = {c1} üye vardır.", "Yeni durumda üye {=c1+y}, toplam {=T1+y} kişi.", "Oran {=c1+y}/{=T1+y} = {=(c1+y)/(T1+y):k}."],
          ["Group A has {T1} · {p1}/100 = {c1} members.", "Afterwards there are {=c1+y} members out of {=T1+y}.", "Share {=c1+y}/{=T1+y} = {=(c1+y)/(T1+y):k}."],
          ["Gruppe A hat {T1} · {p1}/100 = {c1} Mitglieder.", "Danach sind es {=c1+y} Mitglieder von {=T1+y}.", "Anteil {=c1+y}/{=T1+y} = {=(c1+y)/(T1+y):k}."])),
    ],
  });
})();
