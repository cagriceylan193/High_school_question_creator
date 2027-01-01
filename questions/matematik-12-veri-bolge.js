// MATEMATİK · 12. sınıf (Maarif MAT.12.5 Hazır Veriler Üzerinde Çalışma): bölgelere göre verilen hazır veriler.
// Nüfus yoğunluğu, renk sınıflı harita okuma, kişi başına bütçe, ızgara haritada toplam, toplam ile kişi başı sıralaması,
// birleşen bölgelerin yoğunluğu, sınıf ortasıyla tahmin, hedef yoğunluk, alan ve nüfus paylarından yoğunluk, kişi başı
// değişim, alanla ağırlıklı yoğunluk, yoğunluklardan alan, komşu hücrelere hizmet, sınır değişince yoğunluk ve alan
// küçülünce yoğunluk; açık uçlu (#305). Veriler uydurmadır; metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-12-veri-bolge.js bölgeleri hücre hücre kurup toplayarak bağımsız bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekil yardımcıları ----------
  // tablo: ilk sütun başlık; "?" hücresi vurgusuz yazılır
  const tablo = (f, satirlar, { ilk = 104, en = 50, boy = 30, not, ust = 12 } = {}) => {
    const W = ilk + en * (satirlar[0].length - 1) + 10, s = f.svg(Math.max(W, 200), boy * satirlar.length + 14 + (not ? 22 : 0));
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 6 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 6 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: i === 0 && j ? ust : j ? 12 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (not) s.add(et(f, W / 2, boy * satirlar.length + 26, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği; ust: sütun üstü yazılar (yoksa değer), birim: y ekseni adı
  const sutun = (f, adlar, deger, { birim, not, ust } = {}) => {
    const W = 320, H = 230, s = f.svg(W, H), x0 = 40, y0 = H - (not ? 44 : 30), y1 = 34, vmax = Math.max(...deger) * 1.12, bw = (W - x0 - 16) / adlar.length;
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.18; s.add(f.rect(x, y0 - h, bw * 0.64, h, "liq"), f.rect(x, y0 - h, bw * 0.64, h, "ln"), et(f, x + bw * 0.32, y0 + 15, e, { size: 11 }), et(f, x + bw * 0.32, y0 - h - 8, ust ? ust[i] : f.n(deger[i]), { size: 11, halo: true })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: seriler [{d: değerler, ad, cls}], her noktanın değeri yazılır (deger: false ise yazılmaz)
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax } = {}) => {
    const lej = seriler.some((q) => q.ad), W = 320, H = 236 + (lej ? 20 : 0), s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30) - (lej ? 20 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 && Y(t) + 17 < y0 - 12 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) { const lx = 56 + k * 130, ly = H - (not ? 30 : 16); s.add(f.line(lx, ly, lx + 24, ly, q.cls || "plot"), et(f, lx + 30, ly + 4, q.ad, { size: 11, a: "start" })); }
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");
  // ızgara harita: satır × sütun hücre; degerler dizisi (satır satır); sinif: [alt sınırlar] verilirse hücre rengi sınıfa göre
  // goster: hücrede değer yazılsın mı; isaret: vurgulu hücre indisleri; adlar: hücre adları (yoksa yok)
  const harita = (f, sat, sut, degerler, { sinif, goster = true, isaret = [], adlar, lejant, birim } = {}) => {
    const h = 46, w = Math.min(64, 250 / sut), W = 320, lej = sinif ? 22 * sinif.length + 8 : 0, H = sat * h + 20 + (lejant ? lej : 0) + (birim ? 20 : 0), s = f.svg(W, H), x0 = (W - sut * w) / 2, R = [null, "liq", "liq3"];
    const boya = (x, y, ww, hh, k) => [...(R[k] ? [f.rect(x, y, ww, hh, R[k])] : []), ...(k === 2 ? [0.08, 0.38, 0.68].map((t) => f.line(x + ww * t, y + hh - 1, x + ww * (t + 0.24), y + 1, "thin")) : [])];
    degerler.forEach((d, i) => { const r = Math.floor(i / sut), c = i % sut, x = x0 + c * w, y = 10 + r * h, k = sinif ? sinif.filter((a) => d >= a).length - 1 : 1;
      s.add(...boya(x, y, w, h, sinif ? Math.max(0, k) : 1), f.rect(x, y, w, h, isaret.includes(i) ? "ln" : "thin"));
      if (isaret.includes(i)) s.add(f.rect(x + 3, y + 3, w - 6, h - 6, "ln"));
      if (adlar) s.add(et(f, x + 8, y + 14, adlar[i], { size: 10, cls: "mut", a: "start" }));
      if (goster) s.add(et(f, x + w / 2, y + h / 2 + (adlar ? 9 : 5), f.n(d), { size: 13, cls: "b" })); });
    if (lejant) lejant.forEach((t, i) => { const y = sat * h + 22 + i * 22; s.add(...boya(x0, y, 16, 16, i), f.rect(x0, y, 16, 16, "thin"), et(f, x0 + 24, y + 12, t, { size: 11, a: "start" })); });
    if (birim) s.add(et(f, W - 6, sat * h + 24, birim, { size: 10, cls: "mut", a: "end" }));
    return s;
  };
  // iki küçük pasta: her birinde bir bölgenin payı
  const ikiPasta = (f, p1, p2, ad) => {
    const W = 320, H = 156, s = f.svg(W, H), r = 46;
    [p1, p2].forEach(([baslik, p], i) => { const cx = 80 + i * 160, cy = 64, t = (2 * Math.PI * p) / 100, x = cx + r * Math.sin(t), y = cy - r * Math.cos(t);
      s.add(f.circle(cx, cy, r, "obj"), f.path(`M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${p > 50 ? 1 : 0} 1 ${x.toFixed(1)},${y.toFixed(1)} Z`, "liq"), f.path(`M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${p > 50 ? 1 : 0} 1 ${x.toFixed(1)},${y.toFixed(1)} Z`, "ln"), f.circle(cx, cy, r, "ln"));
      s.add(et(f, cx + (r / 2) * Math.sin(t / 2), cy - (r / 2) * Math.cos(t / 2) + 4, yz0(f, p), { size: 11, cls: "b", halo: true }), et(f, cx, cy + r + 18, baslik, { size: 12, cls: "b" })); });
    s.add(f.rect(104, H - 22, 12, 12, "liq"), f.rect(104, H - 22, 12, 12, "ln"), et(f, 122, H - 12, ad, { size: 11, a: "start" }));
    return s;
  };
  // ada: dışta kıyı şeridi, içte iç kesim; her kesimde yoğunluğu yazılır
  const ada = (f, d1, d2) => {
    const W = 320, H = 170, s = f.svg(W, H), cx = 160, cy = 82, elips = (rx, ry) => `M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`;
    s.add(f.path(elips(140, 72), "liq2"), f.path(elips(140, 72), "ln"), f.path(elips(92, 42), "liq"), f.path(elips(92, 42), "ln"));
    s.add(et(f, cx, cy - 4, dil(f, "iç kesim", "inland", "Inneres"), { size: 11, cls: "b" }), et(f, cx, cy + 14, f.n(d2) + " " + dil(f, "kişi/km²", "people/km²", "Pers./km²"), { size: 11 }));
    s.add(et(f, cx, cy - 54, dil(f, "kıyı şeridi", "coastal strip", "Küstenstreifen"), { size: 11, cls: "b" }), et(f, cx, cy + 62, f.n(d1) + " " + dil(f, "kişi/km²", "people/km²", "Pers./km²"), { size: 11 }));
    return s;
  };
  const ikiGrup = (f, bas, satirlar, o = {}) => tablo(f, [bas, ...satirlar], Object.assign({ ilk: 92, en: 96, ust: 11 }, o));
  // 9 hücreli harita için ifade yardımcıları: [lo, hi) aralığındaki hücre sayısı
  const H9 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const kac = (lo, hi) => H9.map((i) => `if(h${i} >= ${lo}, if(h${i} < ${hi}, 1, 0), 0)`).join(" + ");
  const hucre = (lo, hi) => Object.fromEntries(H9.map((i) => ["h" + i, ar(lo, hi)]));
  const dokuz = (u) => H9.map((i) => u["h" + i]);
  const ilce = (f) => dil(f, "ilçe", "district", "Bezirk");
  const lej3 = (f, a, b, c, d, br) => [a + "–" + b, b + "–" + c, c + "–" + d].map((t) => t + " " + br);

  // ---------- 1) kolay ----------
  kalip("mat-12-veri-bolge-kolay", "mat-veri", 12, 1, [
    // 1: kalabalık olan ile yoğun olan aynı değil
    K({ A1: v(500, 800, 1000), d1: ar(40, 90, 10), A2: v(100, 200, 250), d2: ar(120, 300, 10), P1: "d1 * A1 / 1000", P2: "d2 * A2 / 1000" }, "d2", ["d1", "P1 + P2", "round(1000 * (P1 + P2) / (A1 + A2))", "d2 - d1"], ["P1 > P2", "(d1 * A1) % 1000 == 0", "(d2 * A2) % 1000 == 0"],
      ["Tabloda iki ilçenin nüfusu (bin kişi) ve yüzölçümü (km²) verilmiştir. Nüfus yoğunluğu daha yüksek olan ilçede km² başına kaç kişi düşer?", "The table gives the population (thousands) and area (km²) of two districts. In the district with the higher population density, how many people are there per km²?", "Die Tabelle zeigt Einwohnerzahl (Tausend) und Fläche (km²) zweier Bezirke. Wie viele Menschen leben je km² im Bezirk mit der höheren Bevölkerungsdichte?"],
      [["K: {=1000*P1} / {A1} = {d1}; L: {=1000*P2} / {A2} = {d2}", "K: {=1000*P1} / {A1} = {d1}; L: {=1000*P2} / {A2} = {d2}", "K: {=1000*P1} / {A1} = {d1}; L: {=1000*P2} / {A2} = {d2}"], ["Nüfusu az olan L daha yoğundur: {y}", "L, with fewer people, is denser: {y}", "L mit weniger Einwohnern ist dichter: {y}"]],
      { figure: (u, f) => ikiGrup(f, [ilce(f), dil(f, "nüfus (bin)", "pop. (k)", "Einw. (Tsd.)"), dil(f, "alan (km²)", "area (km²)", "Fläche (km²)")], [["K", u.P1, u.A1], ["L", u.P2, u.A2]], { ilk: 60 }) }),
    // 2: renk sınıflı haritada sayma
    K({ ...hucre(5, 95) }, kac(60, 100), [kac(30, 60), kac(0, 30), `9 - (${kac(60, 100)})`], [`(${kac(60, 100)}) >= 2`, `(${kac(60, 100)}) <= 6`, `(${kac(0, 30)}) >= 1`],
      ["Haritada bir ilin dokuz ilçesinde evlerin yüzde kaçının güneş paneli kullandığı renk sınıflarıyla gösterilmiştir. Kaç ilçede evlerin en az %60'ı güneş paneli kullanmaktadır?", "The map shows, in colour classes, what percentage of homes use solar panels in the nine districts of a province. In how many districts do at least 60% of homes use solar panels?", "Die Karte zeigt in Farbklassen, wie viel Prozent der Häuser in den neun Bezirken einer Provinz Solarmodule nutzen. In wie vielen Bezirken nutzen mindestens 60 % der Häuser Solarmodule?"],
      [["En koyu renk sınıfı 60–100 aralığıdır.", "The darkest colour class is 60–100.", "Die dunkelste Farbklasse ist 60–100."], ["Bu renkteki ilçeler sayılır: {y}", "Count the districts in this colour: {y}", "Bezirke in dieser Farbe zählen: {y}"]],
      { figure: (u, f) => harita(f, 3, 3, dokuz(u), { sinif: [0, 30, 60], goster: false, lejant: ["%0–30", "%30–60", "%60–100"] }) }),
    // 3: ızgara haritada işaretli hücrelerin toplamı
    K({ ...hucre(10, 60) }, "h2 + h3 + h5 + h6", ["h1 + h2 + h3 + h4 + h5 + h6 + h7 + h8 + h9", "h2 + h3 + h5", "h5 + h6 + h8 + h9", "h2 + h5"], [],
      ["Izgara haritada bir ormanın her biri 1 km² olan dokuz bölümündeki ağaç sayıları (yüz ağaç) verilmiştir. Kalın çerçeveli bölümler koruma alanıdır. Koruma alanında kaç yüz ağaç vardır?", "The grid map gives the number of trees (hundreds) in the nine 1 km² parts of a forest. The parts with a thick frame form a protected area. How many hundred trees are in the protected area?", "Die Rasterkarte zeigt die Baumzahl (Hunderte) in den neun je 1 km² großen Teilen eines Waldes. Die dick umrandeten Teile sind Schutzgebiet. Wie viele Hundert Bäume stehen im Schutzgebiet?"],
      ["{h2} + {h3} + {h5} + {h6} = {y}"],
      { figure: (u, f) => harita(f, 3, 3, dokuz(u), { isaret: [1, 2, 4, 5], birim: dil(f, "yüz ağaç", "hundred trees", "hundert Bäume") }) }),
    // 4: kişi başına bütçe: büyük bütçe, küçük kişi başı
    K({ P1: v(100, 200, 250, 400), k1: ar(200, 500, 50), P2: v(20, 40, 50), k2: ar(600, 1200, 100), B1: "P1 * k1 / 1000", B2: "P2 * k2 / 1000" }, "k2", ["k1", "B1", "1000 * (B1 + B2) / (P1 + P2)", "k2 - k1"], ["B1 > B2", "(P1 * k1) % 1000 == 0", "(P2 * k2) % 1000 == 0", "(1000 * (B1 + B2)) % (P1 + P2) == 0"],
      ["Tabloda iki belediyenin yıllık kültür bütçesi (milyon TL) ve nüfusu (bin kişi) verilmiştir. Kişi başına daha çok kültür harcaması yapan belediye kişi başına kaç TL harcamaktadır?", "The table gives the yearly culture budget (million TL) and the population (thousands) of two municipalities. The municipality that spends more on culture per person spends how many TL per person?", "Die Tabelle zeigt das jährliche Kulturbudget (Mio. TL) und die Einwohnerzahl (Tausend) zweier Gemeinden. Wie viele TL pro Kopf gibt die Gemeinde mit den höheren Pro-Kopf-Kulturausgaben aus?"],
      [["Kişi başına = 1 000 000 · bütçe / (1000 · nüfus) = 1000 · bütçe / nüfus", "Per person = 1 000 000 · budget / (1000 · population) = 1000 · budget / population", "Pro Kopf = 1 000 000 · Budget / (1000 · Einwohner) = 1000 · Budget / Einwohner"], ["M: {k1} TL, N: {k2} TL; büyük olan {y}", "M: {k1} TL, N: {k2} TL; the larger is {y}", "M: {k1} TL, N: {k2} TL; größer ist {y}"]],
      { unit: "TL", figure: (u, f) => ikiGrup(f, [dil(f, "belediye", "town", "Gemeinde"), dil(f, "bütçe (mn TL)", "budget (m TL)", "Budget (Mio.)"), dil(f, "nüfus (bin)", "pop. (k)", "Einw. (Tsd.)")], [["M", u.B1, u.P1], ["N", u.B2, u.P2]], { ilk: 80, en: 104 }) }),
    // 5: yoğunluk oranı
    K({ A2: v(40, 50, 80, 100), d2: ar(20, 60, 5), k: v(2, 3, 4, 5), A1: v(10, 20, 25), d1: "k * d2", P1: "d1 * A1", P2: "d2 * A2" }, "k", ["round(P1 / P2)", "round(A2 / A1)", "k + 1", "d2"], ["P1 != P2", "d2 != k"],
      ["Tabloda iki adanın nüfusu ve yüzölçümü (km²) verilmiştir. Birinci adanın nüfus yoğunluğu ikinci adanınkinin kaç katıdır?", "The table gives the population and area (km²) of two islands. How many times the second island's population density is the first island's?", "Die Tabelle zeigt Einwohnerzahl und Fläche (km²) zweier Inseln. Das Wievielfache der Bevölkerungsdichte der zweiten Insel ist die der ersten?"],
      [["1. ada: {P1} / {A1} = {d1}; 2. ada: {P2} / {A2} = {d2}", "Island 1: {P1} / {A1} = {d1}; island 2: {P2} / {A2} = {d2}", "Insel 1: {P1} / {A1} = {d1}; Insel 2: {P2} / {A2} = {d2}"], "{d1} / {d2} = {y}"],
      { figure: (u, f) => ikiGrup(f, [dil(f, "ada", "island", "Insel"), dil(f, "nüfus", "population", "Einwohner"), dil(f, "alan (km²)", "area (km²)", "Fläche (km²)")], [["1", u.P1, u.A1], ["2", u.P2, u.A2]], { ilk: 56 }) }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-veri-bolge-orta", "mat-veri", 12, 2, [
    // 1: birleşen iki ilçenin yoğunluğu
    K({ A1: v(100, 200, 250, 400), d1: ar(100, 400, 20), A2: v(300, 500, 600, 800), d2: ar(20, 80, 10), P1: "d1 * A1 / 1000", P2: "d2 * A2 / 1000" }, "1000 * (P1 + P2) / (A1 + A2)", ["(d1 + d2) / 2", "d1 + d2", "round(1000 * (P1 + P2) / A1)", "d1 - d2"], ["(d1 * A1) % 1000 == 0", "(d2 * A2) % 1000 == 0", "(1000 * (P1 + P2)) % (A1 + A2) == 0"],
      ["Tabloda birleştirilmesi düşünülen iki ilçenin yüzölçümü (km²) ve nüfus yoğunluğu (kişi/km²) verilmiştir. İki ilçe birleşirse yeni ilçenin nüfus yoğunluğu kaç kişi/km² olur?", "The table gives the area (km²) and population density (people/km²) of two districts that may be merged. If they merge, what is the new district's population density in people/km²?", "Die Tabelle zeigt Fläche (km²) und Bevölkerungsdichte (Personen/km²) zweier Bezirke, die zusammengelegt werden sollen. Welche Dichte in Personen/km² hätte der neue Bezirk?"],
      [["Nüfus: {d1} · {A1} + {d2} · {A2} = {=1000*(P1+P2)}", "Population: {d1} · {A1} + {d2} · {A2} = {=1000*(P1+P2)}", "Einwohner: {d1} · {A1} + {d2} · {A2} = {=1000*(P1+P2)}"], "{=1000*(P1+P2)} / {=A1+A2} = {y}"],
      { unit: { tr: "kişi/km²", en: "people/km²", de: "Pers./km²" }, figure: (u, f) => ikiGrup(f, [ilce(f), dil(f, "alan (km²)", "area (km²)", "Fläche (km²)"), dil(f, "kişi/km²", "people/km²", "Pers./km²")], [["K", u.A1, u.d1], ["L", u.A2, u.d2]], { ilk: 60 }) }),
    // 2: renk sınıflarının ortasıyla tahmini toplam
    K({ ...hucre(2, 59) }, `10 * (${kac(0, 20)}) + 30 * (${kac(20, 40)}) + 50 * (${kac(40, 60)})`, ["h1 + h2 + h3 + h4 + h5 + h6 + h7 + h8 + h9", `20 * (${kac(0, 20)}) + 40 * (${kac(20, 40)}) + 60 * (${kac(40, 60)})`, "270", `30 * 9 - 20 * (${kac(0, 20)})`], [`(${kac(0, 20)}) >= 1`, `(${kac(40, 60)}) >= 1`],
      ["Haritada bir kentin dokuz mahallesindeki hane sayıları (yüz hane) yalnızca renk sınıflarıyla verilmiştir. Her mahallenin hane sayısı kendi sınıfının orta değeri alınarak kentteki hane sayısı tahmin ediliyor. Tahmin kaç yüz hanedir?", "The map gives the number of households (hundreds) in a city's nine neighbourhoods only as colour classes. The city's households are estimated by taking each neighbourhood at the middle of its class. What is the estimate in hundreds of households?", "Die Karte zeigt die Haushaltszahl (Hunderte) in neun Stadtvierteln nur als Farbklassen. Die Haushalte der Stadt werden geschätzt, indem jedes Viertel mit der Klassenmitte angesetzt wird. Wie lautet die Schätzung in Hundert Haushalten?"],
      [["Sınıf ortaları 10, 30 ve 50", "The class middles are 10, 30 and 50", "Die Klassenmitten sind 10, 30 und 50"], ["10 · {=" + kac(0, 20) + "} + 30 · {=" + kac(20, 40) + "} + 50 · {=" + kac(40, 60) + "} = {y}", "10 · {=" + kac(0, 20) + "} + 30 · {=" + kac(20, 40) + "} + 50 · {=" + kac(40, 60) + "} = {y}", "10 · {=" + kac(0, 20) + "} + 30 · {=" + kac(20, 40) + "} + 50 · {=" + kac(40, 60) + "} = {y}"]],
      { figure: (u, f) => harita(f, 3, 3, dokuz(u), { sinif: [0, 20, 40], goster: false, lejant: lej3(f, 0, 20, 40, 60, dil(f, "yüz hane", "hundred households", "hundert Haushalte")) }) }),
    // 3: hedef yoğunluğa ulaşmak için gereken ek nüfus
    K({ A: v(20, 25, 40, 50), d0: ar(1000, 3000, 100), e: ar(200, 1200, 100), d: "d0 + e", P: "d0 * A / 1000" }, "e * A / 1000", ["d * A / 1000", "e", "P", "e * A / 100"], ["(d0 * A) % 1000 == 0", "(e * A) % 1000 == 0"],
      ["Bir kentsel dönüşüm planında {A} km²'lik bir bölgenin nüfusu {P} bin kişidir. Planlayıcılar raylı sistem yapılabilmesi için yoğunluğun en az {d} kişi/km² olmasını istiyor. Bölgeye en az kaç bin kişi daha yerleşmelidir?", "In an urban renewal plan, an area of {A} km² has a population of {P} thousand. The planners want a density of at least {d} people/km² so that a rail line can be built. At least how many thousand more people must settle in the area?", "In einem Stadterneuerungsplan hat ein Gebiet von {A} km² {P} Tausend Einwohner. Für eine Stadtbahn wollen die Planer mindestens {d} Personen/km². Wie viele Tausend Menschen müssen mindestens noch zuziehen?"],
      [["Gereken nüfus: {d} · {A} = {=d*A} kişi = {=d*A/1000} bin", "Needed population: {d} · {A} = {=d*A} people = {=d*A/1000} thousand", "Nötige Einwohner: {d} · {A} = {=d*A} Personen = {=d*A/1000} Tausend"], "{=d*A/1000} − {P} = {y}"],
      { figure: (u, f) => sutun(f, [dil(f, "şimdi", "now", "jetzt"), dil(f, "hedef", "target", "Ziel")], [u.d0, u.d], { birim: dil(f, "kişi/km²", "people/km²", "Pers./km²"), ust: [f.n(u.d0), f.n(u.d)] }) }),
    // 4: alan ve nüfus paylarından bölge yoğunluğu
    K({ D: ar(60, 150, 10), a: v(10, 20, 25, 40), b: v(30, 40, 50, 60) }, "D * b / a", ["D * a / b", "D", "D * (100 - b) / (100 - a)", "b - a"], ["(D * b) % a == 0", "b > a"],
      ["Bir ilin nüfus yoğunluğu {D} kişi/km²'dir. Pasta grafiklerde ilin merkez ilçesinin ilin yüzölçümündeki ve nüfusundaki payı verilmiştir. Merkez ilçenin nüfus yoğunluğu kaç kişi/km²'dir?", "A province has a population density of {D} people/km². The pie charts give the central district's share of the province's area and of its population. What is the central district's population density in people/km²?", "Eine Provinz hat {D} Personen/km². Die Kreisdiagramme zeigen den Anteil des zentralen Bezirks an Fläche und Einwohnern der Provinz. Welche Dichte in Personen/km² hat der zentrale Bezirk?"],
      [["Merkez: nüfusun %{b}, alanın %{a}", "Centre: {b}% of the people, {a}% of the area", "Zentrum: {b} % der Einwohner, {a} % der Fläche"], "{D} · {b} / {a} = {y}"],
      { unit: { tr: "kişi/km²", en: "people/km²", de: "Pers./km²" }, figure: (u, f) => ikiPasta(f, [dil(f, "alan", "area", "Fläche"), u.a], [dil(f, "nüfus", "population", "Einwohner"), u.b], dil(f, "merkez ilçe", "central district", "zentraler Bezirk")) }),
    // 5: nüfus ve bütçe birlikte artınca kişi başı değişim
    K({ g: v(4, 5, 10, 20, 25), h: v(20, 26, 32, 44, 50) }, "100 * (100 + h) / (100 + g) - 100", ["h - g", "h", "h + g", "100 * (100 + g) / (100 + h) - 100 + 50"], ["(100 * (100 + h)) % (100 + g) == 0", "h > g"],
      ["Bir ilçede bir yılda nüfus %{g}, belediyenin yol bakım bütçesi %{h} artmıştır. Kişi başına düşen yol bakım bütçesi yüzde kaç artmıştır?", "In a district, the population grew by {g}% in a year and the municipality's road maintenance budget by {h}%. By what percentage did the road budget per person rise?", "In einem Bezirk wuchs die Bevölkerung in einem Jahr um {g} % und das Straßenbudget der Gemeinde um {h} %. Um wie viel Prozent stieg das Straßenbudget pro Kopf?"],
      [["Kişi başı çarpanı: {=1+h/100} / {=1+g/100} = {=(100+h)/(100+g)}", "Per person factor: {=1+h/100} / {=1+g/100} = {=(100+h)/(100+g)}", "Faktor pro Kopf: {=1+h/100} / {=1+g/100} = {=(100+h)/(100+g)}"], ["Artış: %{y}", "Rise: {y}%", "Anstieg: {y} %"]],
      { unit: "%", figure: (u, f) => sutun(f, [dil(f, "nüfus", "population", "Einwohner"), dil(f, "bütçe", "budget", "Budget"), dil(f, "kişi başı", "per person", "pro Kopf")], [100 + u.g, 100 + u.h, (100 * (100 + u.h)) / (100 + u.g)], { birim: dil(f, "geçen yıl = 100", "last year = 100", "Vorjahr = 100"), ust: [f.n(100 + u.g), f.n(100 + u.h), "?"] }) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-veri-bolge-zor", "mat-veri", 12, 3, [
    // 1: alanla ağırlıklı il yoğunluğu
    K({ A1: v(100, 200), d1: ar(200, 500, 50), A2: v(300, 400, 500), d2: ar(50, 150, 10), A3: v(500, 800, 1000), d3: ar(10, 40, 5) }, "(A1 * d1 + A2 * d2 + A3 * d3) / (A1 + A2 + A3)", ["(d1 + d2 + d3) / 3", "d2", "round((A1 * d3 + A2 * d2 + A3 * d1) / (A1 + A2 + A3))", "round((d1 + d3) / 2)"], ["(A1 * d1 + A2 * d2 + A3 * d3) % (A1 + A2 + A3) == 0", "(d1 + d2 + d3) % 3 == 0"],
      ["Tabloda bir ilin üç ilçesinin yüzölçümü (km²) ve nüfus yoğunluğu (kişi/km²) verilmiştir. İlin nüfus yoğunluğu kaç kişi/km²'dir?", "The table gives the area (km²) and population density (people/km²) of a province's three districts. What is the province's population density in people/km²?", "Die Tabelle zeigt Fläche (km²) und Bevölkerungsdichte (Personen/km²) der drei Bezirke einer Provinz. Welche Dichte in Personen/km² hat die Provinz?"],
      [["Nüfus: {A1} · {d1} + {A2} · {d2} + {A3} · {d3} = {=A1*d1+A2*d2+A3*d3}", "Population: {A1} · {d1} + {A2} · {d2} + {A3} · {d3} = {=A1*d1+A2*d2+A3*d3}", "Einwohner: {A1} · {d1} + {A2} · {d2} + {A3} · {d3} = {=A1*d1+A2*d2+A3*d3}"], ["Alan: {=A1+A2+A3}; yoğunluk {y}. Yoğunlukların düz ortalaması alanları hesaba katmaz.", "Area: {=A1+A2+A3}; density {y}. The plain mean of the densities ignores the areas.", "Fläche: {=A1+A2+A3}; Dichte {y}. Der einfache Mittelwert der Dichten übersieht die Flächen."]],
      { unit: { tr: "kişi/km²", en: "people/km²", de: "Pers./km²" }, figure: (u, f) => ikiGrup(f, [ilce(f), dil(f, "alan (km²)", "area (km²)", "Fläche (km²)"), dil(f, "kişi/km²", "people/km²", "Pers./km²")], [["K", u.A1, u.d1], ["L", u.A2, u.d2], ["M", u.A3, u.d3]], { ilk: 60 }) }),
    // 2: iki yoğunluk ve toplamlardan bir bölgenin alanı
    K({ d1: v(200, 300, 400, 500), d2: v(20, 40, 50), A1: v(20, 40, 50, 80), A2: v(100, 200, 300), A: "A1 + A2", P: "d1 * A1 + d2 * A2" }, "A1", ["A2", "round(P / d1)", "round(A / 2)", "round(P / (d1 + d2))"], ["A1 != A2"],
      ["Bir adada kıyı şeridindeki yerleşimlerde yoğunluk {d1} kişi/km², iç kesimde {d2} kişi/km²'dir. Adanın yüzölçümü {A} km², nüfusu {P} kişidir. Kıyı şeridindeki yerleşim alanı kaç km²'dir?", "On an island, the density is {d1} people/km² in the coastal settlements and {d2} people/km² inland. The island covers {A} km² and has {P} people. How many km² do the coastal settlements cover?", "Auf einer Insel beträgt die Dichte in den Küstenorten {d1} Personen/km² und im Inneren {d2} Personen/km². Die Insel hat {A} km² und {P} Einwohner. Wie viele km² umfassen die Küstenorte?"],
      [["Kıyı alanı x olsun: {d1} · x + {d2} · ({A} − x) = {P}", "Let x be the coastal area: {d1} · x + {d2} · ({A} − x) = {P}", "Küstenfläche x: {d1} · x + {d2} · ({A} − x) = {P}"], "x = ({P} − {d2} · {A}) / ({d1} − {d2}) = {y}"],
      { unit: "km²", figure: (u, f) => ada(f, u.d1, u.d2) }),
    // 3: ızgara haritada sağlık ocağının hizmet alanı
    K({ ...hucre(3, 30) }, "h5 + h2 + h4 + h6 + h8", ["h1 + h2 + h3 + h4 + h5 + h6 + h7 + h8 + h9", "h5", "h1 + h3 + h5 + h7 + h9", "h2 + h4 + h6 + h8"], [],
      ["Izgara haritada bir ilçenin dokuz mahallesinin nüfusu (bin kişi) verilmiştir. Ortadaki mahalleye açılacak sağlık ocağı kendi mahallesine ve bu mahalleyle ortak kenarı olan mahallelere hizmet verecektir. Sağlık ocağı kaç bin kişiye hizmet verir?", "The grid map gives the population (thousands) of a district's nine neighbourhoods. A health centre opening in the middle neighbourhood will serve its own neighbourhood and those that share a side with it. How many thousand people will it serve?", "Die Rasterkarte zeigt die Einwohnerzahl (Tausend) der neun Viertel eines Bezirks. Ein Gesundheitszentrum im mittleren Viertel versorgt dieses Viertel und die mit gemeinsamer Seite. Wie viele Tausend Menschen versorgt es?"],
      [["Ortak kenarlı mahalleler: üst, alt, sol, sağ; köşeler dahil değildir.", "Side neighbours: top, bottom, left, right; the corners are not included.", "Nachbarn mit gemeinsamer Seite: oben, unten, links, rechts; die Ecken zählen nicht."], "{h5} + {h2} + {h8} + {h4} + {h6} = {y}"],
      { figure: (u, f) => harita(f, 3, 3, dokuz(u), { isaret: [4], birim: dil(f, "bin kişi", "thousand people", "Tausend Pers.") }) }),
    // 4: sınır değişince yoğunluk
    K({ A2: v(40, 50, 80), P2: ar(40, 120), a: v(5, 10, 20), p: ar(10, 60), A1: v(100, 200), P1: ar(60, 150) }, "1000 * (P2 + p) / (A2 + a)", ["round(1000 * P2 / A2)", "round(1000 * (P1 - p) / (A1 - a))", "round(1000 * (P2 + p) / A2)", "round(1000 * (P1 + P2) / (A1 + A2))"], ["(1000 * (P2 + p)) % (A2 + a) == 0", "p < P1"],
      ["Tabloda iki komşu ilçenin nüfusu (bin kişi) ve yüzölçümü (km²) verilmiştir. Yeni düzenlemeyle {a} km² alanı ve {p} bin nüfusu olan bir mahalle K ilçesinden L ilçesine geçecektir. Düzenlemeden sonra L ilçesinin nüfus yoğunluğu kaç kişi/km² olur?", "The table gives the population (thousands) and area (km²) of two neighbouring districts. Under a new plan, a neighbourhood of {a} km² with {p} thousand people moves from district K to district L. What will district L's population density be afterwards, in people/km²?", "Die Tabelle zeigt Einwohnerzahl (Tausend) und Fläche (km²) zweier Nachbarbezirke. Nach einer Neuordnung wechselt ein Viertel mit {a} km² und {p} Tausend Einwohnern von K nach L. Welche Dichte in Personen/km² hat L danach?"],
      [["L: nüfus {P2} + {p} = {=P2+p} bin, alan {A2} + {a} = {=A2+a} km²", "L: population {P2} + {p} = {=P2+p} thousand, area {A2} + {a} = {=A2+a} km²", "L: Einwohner {P2} + {p} = {=P2+p} Tsd., Fläche {A2} + {a} = {=A2+a} km²"], "{=1000*(P2+p)} / {=A2+a} = {y}"],
      { unit: { tr: "kişi/km²", en: "people/km²", de: "Pers./km²" }, figure: (u, f) => ikiGrup(f, [ilce(f), dil(f, "nüfus (bin)", "pop. (k)", "Einw. (Tsd.)"), dil(f, "alan (km²)", "area (km²)", "Fläche (km²)")], [["K", u.P1, u.A1], ["L", u.P2, u.A2], [dil(f, "giden mahalle", "moving part", "wechselnd"), u.p, u.a]], { ilk: 120 }) }),
    // 5: ilçe bölününce yoğunluk değişimi
    K({ s: v(20, 25, 40, 50, 60), t: v(4, 10, 20, 25) }, "100 * (100 - t) / (100 - s) - 100", ["s - t", "s", "t", "100 * (100 - s) / (100 - t) - 100 + 100"], ["(100 * (100 - t)) % (100 - s) == 0", "s > t"],
      ["Bir ilçenin kırsal kesimi ayrılıp yeni bir ilçe kurulmuştur. Bu ayrılıkla eski ilçe yüzölçümünün %{s} kadarını, nüfusunun ise yalnızca %{t} kadarını kaybetmiştir. Eski ilçenin nüfus yoğunluğu yüzde kaç artmıştır?", "The rural part of a district was split off to form a new district. With this, the old district lost {s}% of its area but only {t}% of its population. By what percentage did the old district's population density rise?", "Der ländliche Teil eines Bezirks wurde als neuer Bezirk abgetrennt. Dabei verlor der alte Bezirk {s} % seiner Fläche, aber nur {t} % seiner Einwohner. Um wie viel Prozent stieg die Bevölkerungsdichte des alten Bezirks?"],
      [["Yoğunluk çarpanı: {=1-t/100} / {=1-s/100} = {=(100-t)/(100-s)}", "Density factor: {=1-t/100} / {=1-s/100} = {=(100-t)/(100-s)}", "Dichtefaktor: {=1-t/100} / {=1-s/100} = {=(100-t)/(100-s)}"], ["Artış: %{y}", "Rise: {y}%", "Anstieg: {y} %"]],
      { unit: "%", figure: (u, f) => sutun(f, [dil(f, "alan", "area", "Fläche"), dil(f, "nüfus", "population", "Einwohner"), dil(f, "yoğunluk", "density", "Dichte")], [100 - u.s, 100 - u.t, (100 * (100 - u.t)) / (100 - u.s)], { birim: dil(f, "önceki = 100", "before = 100", "vorher = 100"), ust: [f.n(100 - u.s), f.n(100 - u.t), "?"] }) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-veri-bolge", "mat-veri", 12, 2, [
    // 1: iki ilçe ve il yoğunluğu
    { vars: { A1: v(50, 100, 200), d1: ar(200, 600, 50), A2: v(400, 500, 800), d2: ar(20, 80, 10) }, where: ["(A1 * d1 + A2 * d2) % (A1 + A2) == 0", "(A1 * d1) % 1000 == 0", "(A2 * d2) % 1000 == 0"],
      text: ["Tabloda bir ilin iki ilçesinin nüfusu (bin kişi) ve yüzölçümü (km²) verilmiştir.", "The table gives the population (thousands) and area (km²) of a province's two districts.", "Die Tabelle zeigt Einwohnerzahl (Tausend) und Fläche (km²) zweier Bezirke einer Provinz."],
      figure: (u, f) => ikiGrup(f, [ilce(f), dil(f, "nüfus (bin)", "pop. (k)", "Einw. (Tsd.)"), dil(f, "alan (km²)", "area (km²)", "Fläche (km²)")], [["K", (u.A1 * u.d1) / 1000, u.A1], ["L", (u.A2 * u.d2) / 1000, u.A2]], { ilk: 60 }),
      parts: [M(["kişi/km²", "people/km²", "Pers./km²"], "d1", 0, ["K ilçesinin nüfus yoğunluğu kaçtır?", "What is district K's population density?", "Welche Dichte hat Bezirk K?"], ["{=A1*d1} / {A1} = {d1}", "{=A1*d1} / {A1} = {d1}", "{=A1*d1} / {A1} = {d1}"]),
        M(["kişi/km²", "people/km²", "Pers./km²"], "d2", 0, ["L ilçesinin nüfus yoğunluğu kaçtır?", "What is district L's population density?", "Welche Dichte hat Bezirk L?"], ["{=A2*d2} / {A2} = {d2}", "{=A2*d2} / {A2} = {d2}", "{=A2*d2} / {A2} = {d2}"]),
        M(["kişi/km²", "people/km²", "Pers./km²"], "(A1 * d1 + A2 * d2) / (A1 + A2)", 0, ["İki ilçeden oluşan ilin nüfus yoğunluğu kaçtır?", "What is the population density of the province made up of both districts?", "Welche Dichte hat die Provinz aus beiden Bezirken?"], ["{=A1*d1+A2*d2} / {=A1+A2} = {=(A1*d1+A2*d2)/(A1+A2)}", "{=A1*d1+A2*d2} / {=A1+A2} = {=(A1*d1+A2*d2)/(A1+A2)}", "{=A1*d1+A2*d2} / {=A1+A2} = {=(A1*d1+A2*d2)/(A1+A2)}"])] },
    // 2: renk sınıflı harita
    { vars: { ...hucre(2, 59) }, where: [`(${kac(0, 20)}) >= 1`, `(${kac(40, 60)}) >= 1`, `(${kac(20, 40)}) >= 1`],
      text: ["Haritada bir ovadaki dokuz tarla bölgesinde bir yılda düşen yağış (santimetre) yalnızca renk sınıflarıyla gösterilmiştir.", "The map shows the yearly rainfall (centimetres) in nine field areas of a plain, only as colour classes.", "Die Karte zeigt den Jahresniederschlag (Zentimeter) in neun Feldgebieten einer Ebene nur als Farbklassen."],
      figure: (u, f) => harita(f, 3, 3, dokuz(u), { sinif: [0, 20, 40], goster: false, lejant: lej3(f, 0, 20, 40, 60, "cm") }),
      parts: [M(["", "", ""], kac(40, 60), 0, ["Kaç bölgede yağış en az 40 cm'dir?", "In how many areas is the rainfall at least 40 cm?", "In wie vielen Gebieten fallen mindestens 40 cm?"], ["En koyu renkli bölgeler: {=" + kac(40, 60) + "}", "Darkest areas: {=" + kac(40, 60) + "}", "Dunkelste Gebiete: {=" + kac(40, 60) + "}"]),
        M(["", "", ""], kac(0, 20), 0, ["Kaç bölgede yağış 20 cm'nin altındadır?", "In how many areas is the rainfall below 20 cm?", "In wie vielen Gebieten fallen weniger als 20 cm?"], ["En açık renkli bölgeler: {=" + kac(0, 20) + "}", "Lightest areas: {=" + kac(0, 20) + "}", "Hellste Gebiete: {=" + kac(0, 20) + "}"]),
        M(["cm", "cm", "cm"], `(10 * (${kac(0, 20)}) + 30 * (${kac(20, 40)}) + 50 * (${kac(40, 60)})) / 9`, 1, ["Her bölge kendi sınıfının orta değeriyle alınırsa bölgelerin ortalama yağışı kaç cm olur?", "If each area is taken at the middle of its class, what is the mean rainfall of the areas in cm?", "Wie viel cm beträgt der mittlere Niederschlag, wenn jedes Gebiet mit der Klassenmitte angesetzt wird?"], ["(10 · {=" + kac(0, 20) + "} + 30 · {=" + kac(20, 40) + "} + 50 · {=" + kac(40, 60) + "}) / 9 = {=(10 * (" + kac(0, 20) + ") + 30 * (" + kac(20, 40) + ") + 50 * (" + kac(40, 60) + ")) / 9:1}", "(10 · {=" + kac(0, 20) + "} + 30 · {=" + kac(20, 40) + "} + 50 · {=" + kac(40, 60) + "}) / 9 = {=(10 * (" + kac(0, 20) + ") + 30 * (" + kac(20, 40) + ") + 50 * (" + kac(40, 60) + ")) / 9:1}", "(10 · {=" + kac(0, 20) + "} + 30 · {=" + kac(20, 40) + "} + 50 · {=" + kac(40, 60) + "}) / 9 = {=(10 * (" + kac(0, 20) + ") + 30 * (" + kac(20, 40) + ") + 50 * (" + kac(40, 60) + ")) / 9:1}"])] },
    // 3: hizmet alanı ızgarası: köşedeki istasyon
    { vars: { ...hucre(2, 25) }, where: [],
      text: ["Izgara haritada bir kentin dokuz bölgesinin nüfusu (bin kişi) verilmiştir. Sol üst köşedeki bölgeye bir itfaiye istasyonu kuruluyor; istasyon kendi bölgesine ve bu bölgeyle ortak kenarı olan bölgelere 5 dakikada ulaşabiliyor.", "The grid map gives the population (thousands) of a city's nine areas. A fire station is being built in the top-left area; it can reach its own area and the areas sharing a side with it within 5 minutes.", "Die Rasterkarte zeigt die Einwohnerzahl (Tausend) der neun Gebiete einer Stadt. Im Gebiet oben links entsteht eine Feuerwache; sie erreicht ihr Gebiet und die mit gemeinsamer Seite in 5 Minuten."],
      figure: (u, f) => harita(f, 3, 3, dokuz(u), { isaret: [0], birim: dil(f, "bin kişi", "thousand people", "Tausend Pers.") }),
      parts: [M(["", "", ""], "h1 + h2 + h4", 0, ["İstasyon 5 dakikada kaç bin kişiye ulaşabilir?", "How many thousand people can the station reach within 5 minutes?", "Wie viele Tausend Menschen erreicht die Wache in 5 Minuten?"], ["{h1} + {h2} + {h4} = {=h1+h2+h4}", "{h1} + {h2} + {h4} = {=h1+h2+h4}", "{h1} + {h2} + {h4} = {=h1+h2+h4}"]),
        M(["", "", ""], "h1 + h2 + h3 + h4 + h5 + h6 + h7 + h8 + h9", 0, ["Kentin nüfusu kaç bin kişidir?", "What is the city's population in thousands?", "Wie viele Tausend Einwohner hat die Stadt?"], ["Dokuz hücrenin toplamı: {=h1+h2+h3+h4+h5+h6+h7+h8+h9}", "Sum of the nine cells: {=h1+h2+h3+h4+h5+h6+h7+h8+h9}", "Summe der neun Zellen: {=h1+h2+h3+h4+h5+h6+h7+h8+h9}"]),
        M(["%", "%", "%"], "100 * (h1 + h2 + h4) / (h1 + h2 + h3 + h4 + h5 + h6 + h7 + h8 + h9)", 1, ["Nüfusun yüzde kaçı 5 dakikalık alanın içindedir?", "What percentage of the population lives within the 5-minute area?", "Wie viel Prozent der Einwohner wohnen im 5-Minuten-Gebiet?"], ["100 · {=h1+h2+h4} / {=h1+h2+h3+h4+h5+h6+h7+h8+h9} = {=100*(h1+h2+h4)/(h1+h2+h3+h4+h5+h6+h7+h8+h9):1}", "100 · {=h1+h2+h4} / {=h1+h2+h3+h4+h5+h6+h7+h8+h9} = {=100*(h1+h2+h4)/(h1+h2+h3+h4+h5+h6+h7+h8+h9):1}", "100 · {=h1+h2+h4} / {=h1+h2+h3+h4+h5+h6+h7+h8+h9} = {=100*(h1+h2+h4)/(h1+h2+h3+h4+h5+h6+h7+h8+h9):1}"])] },
    // 4: kişi başı bütçenin değişimi
    { vars: { P: v(40, 50, 80, 100), k: ar(200, 600, 50), g: v(5, 10, 20, 25), h: v(26, 32, 50, 65) }, where: ["(P * k) % 1000 == 0", "(k * (100 + h)) % (100 + g) == 0", "(100 * (100 + h)) % (100 + g) == 0", "h > g"],
      text: ["Bir belediyenin geçen yıl {P} bin kişilik nüfusu için kişi başına {k} TL park bakım bütçesi vardı. Bu yıl nüfus %{g}, toplam park bakım bütçesi %{h} artmıştır.", "Last year a municipality had a park maintenance budget of {k} TL per person for its population of {P} thousand. This year the population grew by {g}% and the total park budget by {h}%.", "Eine Gemeinde hatte im Vorjahr für {P} Tausend Einwohner ein Parkbudget von {k} TL pro Kopf. In diesem Jahr wuchs die Bevölkerung um {g} % und das gesamte Parkbudget um {h} %."],
      figure: (u, f) => sutun(f, [dil(f, "nüfus", "population", "Einwohner"), dil(f, "bütçe", "budget", "Budget")], [100 + u.g, 100 + u.h], { birim: dil(f, "geçen yıl = 100", "last year = 100", "Vorjahr = 100") }),
      parts: [M(["mn TL", "m TL", "Mio. TL"], "P * k / 1000", 1, ["Geçen yılki toplam bütçe kaç milyon TL idi?", "What was last year's total budget in million TL?", "Wie hoch war das Gesamtbudget im Vorjahr in Mio. TL?"], ["{P} · 1000 · {k} / 1 000 000 = {=P*k/1000}", "{P} · 1000 · {k} / 1 000 000 = {=P*k/1000}", "{P} · 1000 · {k} / 1 000 000 = {=P*k/1000}"]),
        M(["TL", "lira", "Lira"], "k * (100 + h) / (100 + g)", 0, ["Bu yıl kişi başına kaç TL düşmektedir?", "How many TL per person are there this year?", "Wie viele TL pro Kopf sind es in diesem Jahr?"], ["{k} · {=1+h/100} / {=1+g/100} = {=k*(100+h)/(100+g)}", "{k} · {=1+h/100} / {=1+g/100} = {=k*(100+h)/(100+g)}", "{k} · {=1+h/100} / {=1+g/100} = {=k*(100+h)/(100+g)}"]),
        M(["%", "%", "%"], "100 * (100 + h) / (100 + g) - 100", 0, ["Kişi başı bütçe yüzde kaç artmıştır?", "By what percentage did the budget per person rise?", "Um wie viel Prozent stieg das Budget pro Kopf?"], ["100 · {=(100+h)/(100+g)} − 100 = {=100*(100+h)/(100+g)-100}", "100 · {=(100+h)/(100+g)} − 100 = {=100*(100+h)/(100+g)-100}", "100 · {=(100+h)/(100+g)} − 100 = {=100*(100+h)/(100+g)-100}"])] },
    // 5: sınır değişimi iki ilçede
    { vars: { A1: v(100, 200), P1: ar(60, 160), A2: v(40, 50, 80), P2: ar(30, 100), a: v(10, 20), p: ar(10, 50) }, where: ["p < P1", "(1000 * (P1 - p)) % (A1 - a) == 0", "(1000 * (P2 + p)) % (A2 + a) == 0", "(1000 * (P1 + P2)) % (A1 + A2) == 0"],
      text: ["Tabloda iki komşu ilçenin nüfusu (bin kişi) ve yüzölçümü (km²) verilmiştir. {a} km² alanı ve {p} bin nüfusu olan bir mahalle K ilçesinden L ilçesine geçecektir.", "The table gives the population (thousands) and area (km²) of two neighbouring districts. A neighbourhood of {a} km² with {p} thousand people will move from district K to district L.", "Die Tabelle zeigt Einwohnerzahl (Tausend) und Fläche (km²) zweier Nachbarbezirke. Ein Viertel mit {a} km² und {p} Tausend Einwohnern wechselt von K nach L."],
      figure: (u, f) => ikiGrup(f, [ilce(f), dil(f, "nüfus (bin)", "pop. (k)", "Einw. (Tsd.)"), dil(f, "alan (km²)", "area (km²)", "Fläche (km²)")], [["K", u.P1, u.A1], ["L", u.P2, u.A2], [dil(f, "giden mahalle", "moving part", "wechselnd"), u.p, u.a]], { ilk: 120 }),
      parts: [M(["kişi/km²", "people/km²", "Pers./km²"], "1000 * (P1 - p) / (A1 - a)", 0, ["Düzenlemeden sonra K ilçesinin yoğunluğu kaçtır?", "What is district K's density afterwards?", "Welche Dichte hat K danach?"], ["{=1000*(P1-p)} / {=A1-a} = {=1000*(P1-p)/(A1-a)}", "{=1000*(P1-p)} / {=A1-a} = {=1000*(P1-p)/(A1-a)}", "{=1000*(P1-p)} / {=A1-a} = {=1000*(P1-p)/(A1-a)}"]),
        M(["kişi/km²", "people/km²", "Pers./km²"], "1000 * (P2 + p) / (A2 + a)", 0, ["Düzenlemeden sonra L ilçesinin yoğunluğu kaçtır?", "What is district L's density afterwards?", "Welche Dichte hat L danach?"], ["{=1000*(P2+p)} / {=A2+a} = {=1000*(P2+p)/(A2+a)}", "{=1000*(P2+p)} / {=A2+a} = {=1000*(P2+p)/(A2+a)}", "{=1000*(P2+p)} / {=A2+a} = {=1000*(P2+p)/(A2+a)}"]),
        M(["kişi/km²", "people/km²", "Pers./km²"], "1000 * (P1 + P2) / (A1 + A2)", 0, ["İki ilçenin birlikte yoğunluğu düzenlemeden sonra kaçtır?", "What is the density of the two districts together after the change?", "Welche Dichte haben beide Bezirke zusammen danach?"], ["Toplam nüfus ve alan değişmez: {=1000*(P1+P2)} / {=A1+A2} = {=1000*(P1+P2)/(A1+A2)}", "The totals do not change: {=1000*(P1+P2)} / {=A1+A2} = {=1000*(P1+P2)/(A1+A2)}", "Die Summen bleiben gleich: {=1000*(P1+P2)} / {=A1+A2} = {=1000*(P1+P2)/(A1+A2)}"])] },
  ]);
})();
