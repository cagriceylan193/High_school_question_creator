// MATEMATİK · 9. sınıf (Maarif MAT.9.1 işlem özelliklerinin cebirsel ifadesi; MAT.9.5 şifreleme algoritmaları;
// MAT.9.6 örneklem ve evren): kaydırmalı şifreleme ve döngüsel numaralama, örneklemden evren hakkında tahmin
// (işaretle-yakala, oran, ortalama), tanımlanmış işlemlerde etkisiz eleman, ters eleman, değişme ve kapalılık (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-sifre-orneklem-islem.js şifrelemeyi adım adım sayarak,
// örneklem oranlarını kesirle, işlemleri tanımı tek tek uygulayıp tarayarak çözer.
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

  const sy = (x) => (x < 0 ? "−" + -x : String(x));
  const sifreTablo = (f, N, k, sutun) => tablo(f, [[L(f, "harf no", "letter no", "Buchstabe Nr."), ...sutun.map((s) => s[0])], [L(f, "kod", "code", "Code"), ...sutun.map((s) => s[1])]]);
  const SEKIL = {
    "mat-9-kaydirma-sifre": [
      (v, f) => sifreTablo(f, v.N, v.k, [["1", String(1 + v.k)], ["2", String(2 + v.k)], ["3", String(3 + v.k)], [String(v.p), "?"]]),
      (v, f) => sifreTablo(f, v.N, v.k, [["1", String(1 + v.k)], ["2", String(2 + v.k)], ["?", String(v.c)]]),
      (v, f) => kutu(f, [String(v.p) + "  →  " + v.c, L(f, "anahtar: ?", "key: ?", "Schlüssel: ?")], { not: L(f, "numaralar 1, 2, …, " + v.N, "numbers 1, 2, …, " + v.N, "Nummern 1, 2, …, " + v.N) }),
      (v, f) => kutu(f, [String(v.p) + "  →  +" + v.k1 + "  →  +" + v.k2 + "  →  ?", L(f, "numaralar 1, 2, …, " + v.N, "numbers 1, 2, …, " + v.N, "Nummern 1, 2, …, " + v.N)], {}),
      (v, f) => { const s = f.svg(310, 220), cx = 155, cy = 110, R = 78; for (let i = 0; i < v.N; i++) { const t = (i / v.N) * 2 * Math.PI - Math.PI / 2; s.add(f.dot(cx + R * Math.cos(t), cy + R * Math.sin(t), i === 0 ? 4 : 2.2)); } s.add(f.circle(cx, cy, R, "ln"), f.text(cx, cy - R - 10, "1", { size: 11 }), f.text(cx, cy + 4, "+" + v.k, { size: 14, cls: "b" })); return s; },
    ],
    "mat-9-orneklem-tahmin": [
      (v, f) => kutu(f, [L(f, "işaretlenen: " + v.M, "tagged: " + v.M, "markiert: " + v.M), L(f, "yakalanan: " + v.n, "caught: " + v.n, "gefangen: " + v.n), L(f, "işaretli çıkan: " + v.m, "tagged among them: " + v.m, "davon markiert: " + v.m)], { not: L(f, "göldeki balık sayısı ?", "fish in the lake ?", "Fische im See ?") }),
      (v, f) => kutu(f, [L(f, "örneklem: " + v.n + " öğrenci", "sample: " + v.n + " students", "Stichprobe: " + v.n + " Schüler"), L(f, "evet diyen: " + v.s, "said yes: " + v.s, "Ja: " + v.s)], { not: L(f, "evren: " + v.T + " öğrenci", "population: " + v.T + " students", "Grundgesamtheit: " + v.T) }),
      (v, f) => tablo(f, [[L(f, "kutu", "box", "Kiste"), "1", "2", "3", L(f, "toplam", "total", "gesamt")], [L(f, "bozuk", "faulty", "defekt"), String(v.b1), String(v.b2), String(v.d - v.b1 - v.b2), String(v.d)]]),
      (v, f) => kutu(f, [L(f, "evren: " + v.N + " kişi", "population: " + v.N, "Grundgesamtheit: " + v.N), L(f, "örneklem: " + v.n + " kişi", "sample: " + v.n, "Stichprobe: " + v.n)], {}),
      (v, f) => tablo(f, [[L(f, "hane", "home", "Haushalt"), "A", "B", "C", "D"], ["m³", String(v.a - v.u), String(v.a + v.u), String(v.a - v.w), String(v.a + v.w)]]),
    ],
    "mat-9-islem-ozellik": [
      (v, f) => tablo(f, [["∗", "1", "2", "3"], ["1", sy(2 - v.k), sy(3 - v.k), sy(4 - v.k)], ["2", sy(3 - v.k), sy(4 - v.k), sy(5 - v.k)], ["3", sy(4 - v.k), sy(5 - v.k), sy(6 - v.k)]]),
      (v, f) => kutu(f, ["a ∗ b = a + b − " + v.k, L(f, "etkisiz eleman: " + v.k, "identity: " + v.k, "neutrales Element: " + v.k)], {}),
      (v, f) => kutu(f, ["a ∗ b = " + v.m + "a + " + v.n + "b", "(" + v.p + " ∗ " + v.q + ") ∗ " + v.r + " = ?"], {}),
      (v, f) => kutu(f, ["a ∗ b = t · a + " + v.d + " · b + " + v.e, L(f, "a ∗ b = b ∗ a  (her a, b için)", "a ∗ b = b ∗ a  (for all a, b)", "a ∗ b = b ∗ a  (für alle a, b)")], {}),
      (v, f) => { const R = [["⊗", ...Array.from({ length: v.n }, (_, i) => String(i))]]; for (let i = 0; i < v.n; i++) R.push([String(i), ...Array.from({ length: v.n }, (_, j) => String((i * j) % v.n))]); return tablo(f, R); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Kaydırmalı şifreleme ----------
  add({
    id: "mat-9-kaydirma-sifre", topic: "mat-mantik", level: 2,
    ...K({ j: { min: 1, max: 4 }, N: "pick(j, 24, 26, 28, 30)", k: { min: 3, max: 9 }, r: { min: 0, max: 8 }, p: "N - r", x: "k - r", d1: "p + k", d2: "x + 1", d3: "N - p + 1", d4: "k + r" }, ["r < k", "d3 != x"],
      T("Bir şifreleme algoritmasında harfler 1, 2, …, {N} diye numaralanmıştır. Her harfin numarası {k} ileri kaydırılır; {N} aşılırsa sayma 1'den devam eder. Şekildeki tabloda ilk harflerin kodları verilmiştir. {p} numaralı harfin kodu kaçtır?",
        "In an encryption algorithm the letters are numbered 1, 2, …, {N}. Each number is shifted {k} forward; past {N}, counting continues from 1. The table shows the codes of the first letters. What is the code of letter number {p}?",
        "In einem Verschlüsselungsalgorithmus sind die Buchstaben mit 1, 2, …, {N} nummeriert. Jede Nummer wird um {k} verschoben; nach {N} geht es bei 1 weiter. Die Tabelle zeigt die Codes der ersten Buchstaben. Welchen Code hat Buchstabe Nummer {p}?"),
      S(["{p} + {k} = {=p+k}, bu sayı {N} değerini aşıyor.", "Aşan kısım baştan sayılır: {=p+k} − {N} = {x}.", "Kod {x}."],
        ["{p} + {k} = {=p+k}, which is past {N}.", "The excess is counted from the start: {=p+k} − {N} = {x}.", "Code {x}."],
        ["{p} + {k} = {=p+k}, das liegt über {N}.", "Der Überschuss wird von vorn gezählt: {=p+k} − {N} = {x}.", "Code {x}."])),
    // Kurgular: sona yakın harfin kodu, koddan harfi bulma, bir harf-kod çiftinden anahtarı bulma, iki kaydırmanın birleşimi, aynı kaydırma kaç kez yapılınca başa dönülür
    scenarios: [
      {},
      K({ j: { min: 1, max: 4 }, N: "pick(j, 24, 26, 28, 30)", k: { min: 3, max: 9 }, c: { min: 1, max: 8 }, x: "c - k + N", d1: "c + k", d2: "N - c", d3: "x - 1", d4: "c + N" }, ["c <= k"],
        T("Harfleri 1, 2, …, {N} diye numaralanan bir alfabede her numara {k} ileri kaydırılarak şifreleniyor; {N} aşılırsa sayma 1'den sürüyor. Gelen bir mesajdaki kod {c} ise asıl harfin numarası kaçtır?",
          "In an alphabet numbered 1, 2, …, {N}, each number is encrypted by shifting it {k} forward; past {N}, counting continues from 1. A received code is {c}. What is the original letter's number?",
          "In einem mit 1, 2, …, {N} nummerierten Alphabet wird jede Nummer um {k} verschoben; nach {N} geht es bei 1 weiter. Ein empfangener Code ist {c}. Welche Nummer hatte der ursprüngliche Buchstabe?"),
        S(["Çözmek için {k} geri sayılır.", "{c} − {k} = {=c-k} olduğundan 1'in altına inilir; {N} eklenir.", "{=c-k} + {N} = {x}."],
          ["To decrypt, count {k} back.", "{c} − {k} = {=c-k} goes below 1, so add {N}.", "{=c-k} + {N} = {x}."],
          ["Zum Entschlüsseln zählt man {k} zurück.", "{c} − {k} = {=c-k} liegt unter 1, also addiert man {N}.", "{=c-k} + {N} = {x}."])),
      K({ j: { min: 1, max: 4 }, N: "pick(j, 24, 26, 28, 30)", k: { min: 3, max: 12 }, r: { min: 0, max: 11 }, p: "N - r", c: "k - r", x: "k", d1: "p - c", d2: "N - p", d3: "k + 1", d4: "c + r + 2" }, ["r < k", "d2 != x"],
        T("Harfleri 1, 2, …, {N} diye numaralanan bir alfabede kaydırmalı şifreleme kullanılıyor; {N} aşılınca sayma 1'den devam ediyor. {p} numaralı harfin kodu {c} olduğuna göre kaydırma miktarı (anahtar) kaçtır?",
          "A shift cipher is used on an alphabet numbered 1, 2, …, {N}; past {N}, counting continues from 1. Letter number {p} is coded as {c}. What is the shift (the key)?",
          "Für ein mit 1, 2, …, {N} nummeriertes Alphabet wird eine Verschiebechiffre benutzt; nach {N} geht es bei 1 weiter. Buchstabe Nummer {p} wird zu {c}. Wie groß ist die Verschiebung (der Schlüssel)?"),
        S(["{p} numarasından {N} numarasına {=N-p} adım vardır.", "Sonra 1'den {c} numarasına {c} adım daha atılır.", "Anahtar {=N-p} + {c} = {x}."],
          ["From {p} to {N} is {=N-p} steps.", "Then {c} more steps from the start reach {c}.", "Key {=N-p} + {c} = {x}."],
          ["Von {p} bis {N} sind es {=N-p} Schritte.", "Dann noch {c} Schritte von vorn bis {c}.", "Schlüssel {=N-p} + {c} = {x}."])),
      K({ j: { min: 1, max: 4 }, N: "pick(j, 24, 26, 28, 30)", k1: { min: 3, max: 9 }, k2: { min: 3, max: 9 }, p: { min: 10, max: 22 }, x: "(p + k1 + k2 - 1) % N + 1", d1: "p + k1 + k2", d2: "(p + k1 - 1) % N + 1", d3: "x + 1", d4: "(p + k1 * k2 - 1) % N + 1" }, ["p + k1 + k2 > N"],
        T("Harfleri 1, 2, …, {N} diye numaralanan bir alfabede bir mesaj iki kez şifreleniyor: önce {k1}, sonra {k2} ileri kaydırma yapılıyor; {N} aşılınca sayma 1'den sürüyor. {p} numaralı harfin son kodu kaçtır?",
          "In an alphabet numbered 1, 2, …, {N}, a message is encrypted twice: first shifted {k1}, then {k2} forward; past {N}, counting continues from 1. What is the final code of letter number {p}?",
          "In einem mit 1, 2, …, {N} nummerierten Alphabet wird zweimal verschlüsselt: erst um {k1}, dann um {k2} verschoben; nach {N} geht es bei 1 weiter. Welchen Endcode hat Buchstabe Nummer {p}?"),
        S(["İki kaydırma tek bir {=k1+k2} adımlık kaydırmaya eşittir.", "{p} + {=k1+k2} = {=p+k1+k2}; {N} aşılıyor.", "{=p+k1+k2} − {N} = {x}."],
          ["Two shifts equal one shift of {=k1+k2}.", "{p} + {=k1+k2} = {=p+k1+k2}, which is past {N}.", "{=p+k1+k2} − {N} = {x}."],
          ["Zwei Verschiebungen entsprechen einer um {=k1+k2}.", "{p} + {=k1+k2} = {=p+k1+k2}; das liegt über {N}.", "{=p+k1+k2} − {N} = {x}."])),
      K({ j: { min: 1, max: 4 }, N: "pick(j, 24, 26, 28, 30)", k: { min: 2, max: 12 }, x: "N / gcd(N, k)", d1: "N", d2: "k", d3: "N - k", d4: "gcd(N, k)" }, ["gcd(N, k) > 1", "x != N"],
        T("Şekildeki çarkta 1, 2, …, {N} numaraları çember üzerinde eşit aralıklarla dizilidir. Her adımda çark {k} numara ileri çevriliyor. 1 numara en az kaç adım sonra yeniden en üstteki yerine gelir?",
          "On the wheel the numbers 1, 2, …, {N} are evenly spaced around a circle. Each step turns the wheel {k} numbers forward. After at least how many steps is number 1 back at the top?",
          "Auf dem Rad sind die Zahlen 1, 2, …, {N} gleichmäßig auf einem Kreis verteilt. Jeder Schritt dreht das Rad um {k} Zahlen weiter. Nach mindestens wie vielen Schritten steht die 1 wieder oben?"),
        S(["n adımda toplam {k} · n numara kaydırılır; başa dönmek için bu sayı {N} sayısının katı olmalıdır.", "{k} · n sayısının hem {k} hem de {N} sayısının katı olan en küçük değeri EKOK({k}, {N}) = {=lcm(k,N)}.", "n = {=lcm(k,N)} / {k} = {x}."],
          ["After n steps the shift is {k} · n; to return it must be a multiple of {N}.", "The smallest such value is lcm({k}, {N}) = {=lcm(k,N)}.", "n = {=lcm(k,N)} / {k} = {x}."],
          ["Nach n Schritten beträgt die Verschiebung {k} · n; sie muss ein Vielfaches von {N} sein.", "Der kleinste solche Wert ist kgV({k}, {N}) = {=lcm(k,N)}.", "n = {=lcm(k,N)} / {k} = {x}."])),
    ],
  });

  // ---------- 2) Örneklemden evrene tahmin ----------
  add({
    id: "mat-9-orneklem-tahmin", topic: "mat-veri", level: 2,
    ...K({ M10: { min: 2, max: 8 }, M: "10 * M10", m: { min: 2, max: 9 }, r: { min: 3, max: 9 }, n: "m * r", x: "M * r", d1: "M + n", d2: "M * m", d3: "n * r", d4: "x + M" }, [],
      T("Bir göldeki balık sayısını tahmin etmek için {M} balık yakalanıp işaretleniyor ve göle geri bırakılıyor. Bir hafta sonra yakalanan {n} balıktan {m} tanesinin işaretli olduğu görülüyor. Bu örnekleme göre göldeki balık sayısı yaklaşık kaçtır?",
        "To estimate the fish in a lake, {M} fish are caught, tagged and released. A week later, {m} of {n} fish caught are tagged. Based on this sample, about how many fish are in the lake?",
        "Um die Fische in einem See zu schätzen, werden {M} Fische gefangen, markiert und freigelassen. Eine Woche später sind {m} von {n} gefangenen Fischen markiert. Wie viele Fische leben nach dieser Stichprobe etwa im See?"),
      S(["Örneklemdeki işaretli oranı gölün tamamındaki orana eşit kabul edilir: {m}/{n} = {M}/N.", "N = {M} · {n} / {m}.", "N ≈ {x} balık."],
        ["Assume the tagged share in the sample matches the lake: {m}/{n} = {M}/N.", "N = {M} · {n} / {m}.", "N ≈ {x} fish."],
        ["Man nimmt an, der markierte Anteil der Stichprobe entspricht dem im See: {m}/{n} = {M}/N.", "N = {M} · {n} / {m}.", "N ≈ {x} Fische."])),
    // Kurgular: işaretle-yakala yöntemi, anketten okul geneline tahmin, örneklemdeki bozuk oranından üretime tahmin, örneklemin evrene oranı, örneklem ortalamasından toplam tahmini
    scenarios: [
      {},
      K({ n: { min: 20, max: 60 }, s: { min: 3, max: 40 }, q: { min: 5, max: 20 }, T: "n * q", x: "s * q", d1: "T - s", d2: "s * n", d3: "x + q", d4: "T - x" }, ["s < n", "d4 != x"],
        T("{T} öğrencili bir okulda rastgele seçilen {n} öğrenciye okul gezisine katılmak isteyip istemedikleri soruluyor; {s} öğrenci evet diyor. Bu örneklem evreni temsil ediyorsa okulda geziye katılmak isteyen öğrenci sayısı yaklaşık kaçtır?",
          "At a school of {T} students, {n} randomly chosen students are asked whether they want to join a trip; {s} say yes. If the sample represents the population, about how many students in the school want to go?",
          "An einer Schule mit {T} Schülern werden {n} zufällig ausgewählte gefragt, ob sie an einem Ausflug teilnehmen möchten; {s} sagen ja. Wenn die Stichprobe repräsentativ ist, wie viele Schüler wollen etwa mit?"),
        S(["Örneklemdeki oran {s}/{n}.", "Evren örneklemin {T}/{n} = {q} katıdır.", "Tahmin {s} · {q} = {x} öğrenci."],
          ["Share in the sample {s}/{n}.", "The population is {T}/{n} = {q} times the sample.", "Estimate {s} · {q} = {x} students."],
          ["Anteil in der Stichprobe {s}/{n}.", "Die Grundgesamtheit ist {T}/{n} = {q}-mal so groß.", "Schätzung {s} · {q} = {x} Schüler."])),
      K({ n100: { min: 1, max: 4 }, n: "100 * n100", d: { min: 3, max: 12 }, b1: { min: 1, max: 3 }, b2: { min: 1, max: 3 }, P1: { min: 5, max: 40 }, P: "P1 * n", x: "P1 * d", d1: "P - x", d2: "d * n", d3: "x + P1", d4: "P1 + d" }, ["b1 + b2 < d"],
        T("Bir fabrikanın ürettiği ampullerden rastgele {n} tanesi kontrol ediliyor; bozuk çıkanlar kutulara göre şekildeki tabloda verilmiştir. Fabrika bu ay {P} ampul ürettiğine göre bozuk ampul sayısının tahmini kaçtır?",
          "From a factory's bulbs, {n} are checked at random; the faulty ones by box are in the table. The factory made {P} bulbs this month. What is the estimated number of faulty bulbs?",
          "Von den Glühbirnen einer Fabrik werden {n} zufällig geprüft; die defekten nach Kiste stehen in der Tabelle. Die Fabrik hat in diesem Monat {P} Birnen hergestellt. Wie viele defekte sind zu erwarten?"),
        S(["Örneklemde {d} bozuk var: oran {d}/{n}.", "Üretim örneklemin {P}/{n} = {P1} katıdır.", "Tahmin {d} · {P1} = {x} bozuk ampul."],
          ["The sample has {d} faulty: share {d}/{n}.", "Production is {P}/{n} = {P1} times the sample.", "Estimate {d} · {P1} = {x} faulty bulbs."],
          ["Die Stichprobe hat {d} defekte: Anteil {d}/{n}.", "Die Produktion ist {P}/{n} = {P1}-mal so groß.", "Schätzung {d} · {P1} = {x} defekte Birnen."])),
      K({ j: { min: 1, max: 7 }, r: "pick(j, 2, 4, 5, 10, 20, 25, 50)", n: { min: 20, max: 90 }, N: "n * r", x: "100 / r", d1: "r", d2: "100 - 100 / r", d3: "n / 10", d4: "2 * x" }, ["n % 10 == 0", "d3 != x", "d4 <= 100"],
        T("Bir ilçede yaşayan {N} kişilik bir topluluk evren, bu topluluktan seçilen {n} kişi örneklemdir. Örneklem, evrenin yüzde kaçıdır?",
          "A community of {N} people in a district is the population, and {n} people chosen from it form the sample. What percent of the population is the sample?",
          "Eine Gemeinschaft von {N} Menschen in einem Bezirk ist die Grundgesamtheit, {n} daraus ausgewählte bilden die Stichprobe. Wie viel Prozent der Grundgesamtheit ist die Stichprobe?"),
        S(["Oran örneklem / evren = {n}/{N}.", "{n}/{N} = 1/{r}.", "Yüzde 100/{r} = {x}."],
          ["Ratio sample / population = {n}/{N}.", "{n}/{N} = 1/{r}.", "Percent 100/{r} = {x}."],
          ["Verhältnis Stichprobe / Grundgesamtheit = {n}/{N}.", "{n}/{N} = 1/{r}.", "Prozent 100/{r} = {x}."]), { unit: "%" }),
      K({ a: { min: 8, max: 25 }, u: { min: 1, max: 4 }, w: { min: 1, max: 5 }, H10: { min: 10, max: 90 }, H: "10 * H10", x: "a * H", d1: "4 * a", d2: "a + H", d3: "x + H", d4: "(a - 1) * H" }, ["u != w", "a > w"],
        T("Bir mahalledeki {H} haneden rastgele seçilen dört hanenin aylık su tüketimleri (m³) şekildeki tabloda verilmiştir. Örneklemin ortalaması mahallenin geneline uyarlanırsa mahallenin aylık toplam su tüketimi kaç m³ tahmin edilir?",
          "The table shows the monthly water use (m³) of four homes chosen at random from the {H} homes in a neighbourhood. If the sample mean is applied to the whole neighbourhood, what is the estimated monthly total in m³?",
          "Die Tabelle zeigt den monatlichen Wasserverbrauch (m³) von vier zufällig gewählten der {H} Haushalte eines Viertels. Überträgt man den Stichprobenmittelwert auf das ganze Viertel, wie groß ist der geschätzte Gesamtverbrauch in m³?"),
        S(["Örneklem toplamı {=4*a}, ortalama {=4*a} / 4 = {a} m³.", "Her hanenin yaklaşık {a} m³ kullandığı kabul edilir.", "Toplam {a} · {H} = {x} m³."],
          ["Sample total {=4*a}, mean {=4*a} / 4 = {a} m³.", "Assume each home uses about {a} m³.", "Total {a} · {H} = {x} m³."],
          ["Stichprobensumme {=4*a}, Mittelwert {=4*a} / 4 = {a} m³.", "Man nimmt etwa {a} m³ je Haushalt an.", "Gesamt {a} · {H} = {x} m³."]), { unit: "m³" }),
    ],
  });

  // ---------- 3) Tanımlanmış işlemin özellikleri ----------
  add({
    id: "mat-9-islem-ozellik", topic: "mat-sayilar", level: 2,
    ...K({ k: { min: 2, max: 15 }, x: "k", d1: "k - 1", d2: "k + 2", d3: "2 * k", d4: "k + 1" }, ["k > 2"],
      T("Gerçek sayılar kümesinde a ∗ b = a + b − {k} işlemi tanımlanıyor; işlemin küçük sayılar için tablosu şekilde verilmiştir. Bu işlemin etkisiz (birim) elemanı kaçtır?",
        "On the real numbers the operation a ∗ b = a + b − {k} is defined; the figure gives its table for small numbers. What is the identity element of this operation?",
        "Auf den reellen Zahlen ist die Verknüpfung a ∗ b = a + b − {k} definiert; die Abbildung zeigt ihre Tabelle für kleine Zahlen. Was ist das neutrale Element?"),
      S(["Etkisiz eleman e için her a'da a ∗ e = a olmalıdır.", "a + e − {k} = a ⇒ e − {k} = 0.", "e = {x}."],
        ["The identity e must satisfy a ∗ e = a for every a.", "a + e − {k} = a ⇒ e − {k} = 0.", "e = {x}."],
        ["Für das neutrale Element e gilt a ∗ e = a für jedes a.", "a + e − {k} = a ⇒ e − {k} = 0.", "e = {x}."])),
    // Kurgular: etkisiz eleman, bir elemanın tersi, iki adımlı işlem, değişme özelliğinin sağlanması, kalanlı çarpmada kapalılık ve hesap
    scenarios: [
      {},
      K({ k: { min: 3, max: 15 }, a: { min: 1, max: 20 }, x: "2 * k - a", d1: "k - a", d2: "a + k", d3: "2 * k + a", d4: "k" }, ["a < k"],
        T("a ∗ b = a + b − {k} işleminin etkisiz elemanı e = {k} olarak bulunmuştur (şekil). Bu işleme göre {a} sayısının tersi kaçtır?",
          "The identity element of a ∗ b = a + b − {k} is {k} (figure). With respect to this operation, what is the inverse of {a}?",
          "Das neutrale Element von a ∗ b = a + b − {k} ist {k} (Abbildung). Was ist bezüglich dieser Verknüpfung das Inverse von {a}?"),
        S(["{a} sayısının tersi x için {a} ∗ x = {k} (etkisiz eleman) olmalıdır.", "{a} + x − {k} = {k}.", "x = {=2*k} − {a} = {x}."],
          ["The inverse x of {a} satisfies {a} ∗ x = {k}, the identity.", "{a} + x − {k} = {k}.", "x = {=2*k} − {a} = {x}."],
          ["Das Inverse x von {a} erfüllt {a} ∗ x = {k}, das neutrale Element.", "{a} + x − {k} = {k}.", "x = {=2*k} − {a} = {x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 2, max: 5 }, p: { min: 1, max: 6 }, q: { min: 1, max: 6 }, r: { min: 1, max: 6 }, x: "m * (m * p + n * q) + n * r", d1: "m * p + n * q", d2: "m * p + n * (n * q + m * r)", d3: "m * (p + q) + n * r", d4: "x + n" }, ["m != n"],
        T("a ∗ b = {m}a + {n}b işlemi veriliyor. ({p} ∗ {q}) ∗ {r} ifadesinin değeri kaçtır?",
          "The operation a ∗ b = {m}a + {n}b is given. What is ({p} ∗ {q}) ∗ {r}?",
          "Gegeben ist a ∗ b = {m}a + {n}b. Wie groß ist ({p} ∗ {q}) ∗ {r}?"),
        S(["Önce parantez: {p} ∗ {q} = {m} · {p} + {n} · {q} = {=m*p+n*q}.", "Sonra {=m*p+n*q} ∗ {r} = {m} · {=m*p+n*q} + {n} · {r}.", "Sonuç {x}."],
          ["Bracket first: {p} ∗ {q} = {m} · {p} + {n} · {q} = {=m*p+n*q}.", "Then {=m*p+n*q} ∗ {r} = {m} · {=m*p+n*q} + {n} · {r}.", "Result {x}."],
          ["Zuerst die Klammer: {p} ∗ {q} = {m} · {p} + {n} · {q} = {=m*p+n*q}.", "Dann {=m*p+n*q} ∗ {r} = {m} · {=m*p+n*q} + {n} · {r}.", "Ergebnis {x}."])),
      K({ d: { min: 2, max: 9 }, e: { min: 1, max: 9 }, x: "d", d1: "e", d2: "d + e", d3: "d - 1", d4: "d + 1" }, ["d != e", "e != d - 1", "e != d + 1"],
        T("Gerçek sayılarda a ∗ b = t · a + {d} · b + {e} işlemi tanımlanıyor. İşlemin değişme özelliğine sahip olması, yani her a, b için a ∗ b = b ∗ a olması için t kaç olmalıdır?",
          "On the real numbers a ∗ b = t · a + {d} · b + {e} is defined. For the operation to be commutative, that is a ∗ b = b ∗ a for all a, b, what must t be?",
          "Auf den reellen Zahlen ist a ∗ b = t · a + {d} · b + {e} definiert. Welchen Wert muss t haben, damit die Verknüpfung kommutativ ist, also a ∗ b = b ∗ a für alle a, b?"),
        S(["b ∗ a = t · b + {d} · a + {e}.", "a ∗ b = b ∗ a için a ve b katsayıları karşılıklı eşit olmalı: t = {d}.", "t = {x}."],
          ["b ∗ a = t · b + {d} · a + {e}.", "For a ∗ b = b ∗ a, the coefficients of a and b must match: t = {d}.", "t = {x}."],
          ["b ∗ a = t · b + {d} · a + {e}.", "Für a ∗ b = b ∗ a müssen die Koeffizienten übereinstimmen: t = {d}.", "t = {x}."])),
      K({ n: { min: 5, max: 7 }, p: { min: 2, max: 6 }, q: { min: 2, max: 6 }, r: { min: 2, max: 6 }, x: "(((p * q) % n) * r) % n", d1: "p * q * r", d2: "(p * q) % n", d3: "(p + q + r) % n", d4: "n" }, ["p < n", "q < n", "r < n", "x != 0"],
        T("0, 1, …, {=n-1} sayıları üzerinde a ⊗ b işlemi, a · b çarpımının {n} ile bölümünden kalan olarak tanımlanıyor; işlem tablosu şekilde verilmiştir. Bu küme işleme göre kapalıdır. ({p} ⊗ {q}) ⊗ {r} kaçtır?",
          "On the numbers 0, 1, …, {=n-1}, a ⊗ b is the remainder of a · b divided by {n}; the operation table is in the figure. The set is closed under this operation. What is ({p} ⊗ {q}) ⊗ {r}?",
          "Auf den Zahlen 0, 1, …, {=n-1} ist a ⊗ b der Rest von a · b bei Division durch {n}; die Tabelle steht in der Abbildung. Die Menge ist unter dieser Verknüpfung abgeschlossen. Wie groß ist ({p} ⊗ {q}) ⊗ {r}?"),
        S(["{p} · {q} = {=p*q}; {n} ile bölümünden kalan {=(p*q)%n}.", "{=(p*q)%n} · {r} = {=((p*q)%n)*r}; kalan {x}.", "Sonuç yine kümenin içindedir: {x}."],
          ["{p} · {q} = {=p*q}; remainder on division by {n} is {=(p*q)%n}.", "{=(p*q)%n} · {r} = {=((p*q)%n)*r}; remainder {x}.", "The result stays in the set: {x}."],
          ["{p} · {q} = {=p*q}; Rest bei Division durch {n}: {=(p*q)%n}.", "{=(p*q)%n} · {r} = {=((p*q)%n)*r}; Rest {x}.", "Das Ergebnis bleibt in der Menge: {x}."])),
    ],
  });
})();
