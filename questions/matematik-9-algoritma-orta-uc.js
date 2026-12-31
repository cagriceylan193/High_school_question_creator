// MATEMATİK · 9. sınıf (Maarif MAT.9.1 mantık ve algoritma: sözde kod, akış şeması, koşul ve döngü yapıları,
// algoritmanın çıktısını izleme), orta düzey: döngünün son değeri ve adım sayısı, koşullu kurallardan geriye çözme
// ve sayma, adım adım büyüyen çizimlerde n. adım (şekilli).
// Kalıplar 9. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-algoritma-orta-uc.js her algoritmayı gerçekten çalıştırır,
// aralıktaki her sayıyı tek tek dener ve çizimleri adım adım kurup parçaları sayar.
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
  // sözde kod kutusu
  const kod = (f, satir, not) => {
    const h = 30 + 22 * satir.length, s = f.svg(310, h + (not ? 24 : 6));
    s.add(f.rect(24, 10, 262, h - 10, "liq"), f.rect(24, 10, 262, h - 10, "thin"));
    satir.forEach((m, i) => { const g = (m.match(/^ */) || [""])[0].length; s.add(f.text(40 + 9 * g, 34 + 22 * i, m.trim(), { size: 12, a: "start" })); });
    if (not) s.add(f.text(155, h + 14, not, { size: 11, cls: "mut" }));
    return s;
  };
  // tek karar kutulu akış şeması
  const akis = (f, giris, soru, evet, hayir, cikti) => {
    const s = f.svg(310, 260), K = (x, y, w, m) => { s.add(f.rect(x - w / 2, y - 14, w, 28, "liq"), f.rect(x - w / 2, y - 14, w, 28, "thin"), f.text(x, y + 4, m, { size: 10 })); };
    K(155, 24, 160, giris); s.add(f.line(155, 38, 155, 58, "ln"));
    s.add(f.poly([[155, 58], [235, 90], [155, 122], [75, 90]], "liq2"), f.poly([[155, 58], [235, 90], [155, 122], [75, 90]], "thin"), f.text(155, 94, soru, { size: 11 }));
    s.add(f.line(155, 122, 155, 134, "ln"), f.line(155, 134, 82, 134, "ln"), f.line(82, 134, 82, 150, "ln"), f.text(162, 132, L(f, "evet", "yes", "ja"), { size: 10, a: "start", cls: "mut" }));
    s.add(f.line(235, 90, 262, 90, "ln"), f.line(262, 90, 262, 150, "ln"), f.text(246, 84, L(f, "hayır", "no", "nein"), { size: 10, cls: "mut" }));
    K(82, 164, 124, evet); K(226, 164, 160, hayir);
    s.add(f.line(82, 178, 82, 204, "ln"), f.line(262, 178, 262, 204, "ln"), f.line(82, 204, 262, 204, "ln"), f.line(155, 204, 155, 216, "ln"));
    K(155, 230, 150, cikti);
    return s;
  };
  // adım çizimleri: her adım için kareler listesi [x, y] birim kare
  const adimlar = (f, A, not) => {
    const s = f.svg(310, not ? 196 : 176), u = 12, gw = 96;
    A.forEach((kare, i) => { const xs = kare.map((p) => p[0]), ys = kare.map((p) => p[1]), w = (Math.max(...xs) + 1) * u, h = (Math.max(...ys) + 1) * u, x0 = 10 + gw * i + (gw - w) / 2, y0 = 140 - h;
      kare.forEach(([x, y]) => s.add(f.rect(x0 + x * u, y0 + y * u, u, u, "liq"), f.rect(x0 + x * u, y0 + y * u, u, u, "thin")));
      s.add(f.text(10 + gw * i + gw / 2, 162, L(f, (i + 1) + ". adım", "step " + (i + 1), "Schritt " + (i + 1)), { size: 11, cls: "b" })); });
    if (not) s.add(f.text(155, 186, not, { size: 11, cls: "mut" }));
    return s;
  };
  const arti = (n) => { const o = [[n, n]]; for (let k = 1; k <= n; k++) o.push([n + k, n], [n - k, n], [n, n + k], [n, n - k]); return o; };
  const cerceve = (n) => { const o = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i === 0 || j === 0 || i === n - 1 || j === n - 1) o.push([i, j]); return o; };
  const merdiven = (n) => { const o = []; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) o.push([i, n - 1 - j]); return o; };
  const elKare = (n) => { const o = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) o.push([i, j]); return o; };
  // dallanan ağaç: n düzey
  const agacG = (f, n, not) => {
    const s = f.svg(310, not ? 196 : 176), dal = (x, y, d, k) => { s.add(f.dot(x, y, 3)); if (k === 0) return; const y2 = y - 38; s.add(f.line(x, y, x - d, y2, "ln"), f.line(x, y, x + d, y2, "ln")); dal(x - d, y2, d / 2, k - 1); dal(x + d, y2, d / 2, k - 1); };
    for (let i = 1; i <= 3; i++) { const cx = 55 + 100 * (i - 1); s.add(f.line(cx, 150, cx, 138, "ln")); dal(cx, 138, 22, i); s.add(f.text(cx, 168, L(f, i + ". adım", "step " + i, "Schritt " + i), { size: 11, cls: "b" })); }
    if (not) s.add(f.text(155, 186, not, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-9-dongu-sonuc-orta": [
      (v, f) => kod(f, ["x ← " + v.s, L(f, v.n + " kez tekrarla:", "repeat " + v.n + " times:", v.n + "-mal wiederholen:"), "  x ← 2 · x − " + v.c, L(f, "yaz x", "print x", "ausgeben x")]),
      (v, f) => kod(f, [L(f, "i ← 1, sayaç ← 0", "i ← 1, count ← 0", "i ← 1, Zähler ← 0"), L(f, "i < " + v.N + " olduğu sürece:", "while i < " + v.N + ":", "solange i < " + v.N + ":"), "  i ← 3 · i", L(f, "  sayaç ← sayaç + 1", "  count ← count + 1", "  Zähler ← Zähler + 1"), L(f, "yaz sayaç", "print count", "ausgeben Zähler")]),
      (v, f) => kod(f, [L(f, "para ← " + v.T + ", adet ← 0", "money ← " + v.T + ", n ← 0", "Geld ← " + v.T + ", n ← 0"), L(f, "b = 5, 2, 1 sırasıyla her b için:", "for each b = 5, 2, 1 in turn:", "für jedes b = 5, 2, 1 nacheinander:"), L(f, "  para ≥ b olduğu sürece:", "  while money ≥ b:", "  solange Geld ≥ b:"), L(f, "    para ← para − b", "    money ← money − b", "    Geld ← Geld − b"), L(f, "    adet ← adet + 1", "    n ← n + 1", "    n ← n + 1"), L(f, "yaz adet", "print n", "ausgeben n")], L(f, "5 TL, 2 TL ve 1 TL madenî para", "coins of 5, 2 and 1", "Münzen zu 5, 2 und 1")),
      (v, f) => kod(f, ["a ← " + v.N + ", k ← 0", L(f, "a ≥ " + v.d + " olduğu sürece:", "while a ≥ " + v.d + ":", "solange a ≥ " + v.d + ":"), "  a ← a − " + v.d, "  k ← k + 1", L(f, "yaz k + a", "print k + a", "ausgeben k + a")]),
      (v, f) => kod(f, ["n ← " + v.N + ", t ← 0", L(f, "n > 0 olduğu sürece:", "while n > 0:", "solange n > 0:"), "  t ← 10 · t + (n mod 10)", "  n ← n div 10", L(f, "yaz t − " + v.N, "print t − " + v.N, "ausgeben t − " + v.N)], L(f, "mod: kalan, div: tam bölüm", "mod: remainder, div: integer quotient", "mod: Rest, div: ganzzahliger Quotient")),
    ],
    "mat-9-akis-karar-orta": [
      (v, f) => akis(f, L(f, "x tam sayısını al", "read integer x", "ganze Zahl x lesen"), "x > " + v.a, "y ← 2 · x − " + v.a, "y ← " + v.a + " − x", L(f, "y değerini yaz", "print y", "y ausgeben")),
      (v, f) => kod(f, [L(f, "y yılını al", "read year y", "Jahr y lesen"), L(f, "y, 400 ile bölünüyorsa: artık yıl", "if 400 divides y: leap year", "wenn 400 | y: Schaltjahr"), L(f, "değilse 100 ile bölünüyorsa: değil", "else if 100 divides y: not leap", "sonst wenn 100 | y: kein"), L(f, "değilse 4 ile bölünüyorsa: artık yıl", "else if 4 divides y: leap year", "sonst wenn 4 | y: Schaltjahr"), L(f, "değilse: değil", "else: not leap", "sonst: kein")]),
      (v, f) => akis(f, L(f, "m (m³) al; u: ücret", "read m (m³); u: fee", "m (m³) lesen; u: Preis"), "m ≤ 10", "u ← " + v.p1 + " · m", "u ← " + 10 * v.p1 + " + " + v.p2 + " · (m − 10)", L(f, "u değerini yaz", "print u", "u ausgeben")),
      (v, f) => kod(f, [L(f, "t: park süresi (dakika)", "t: parking time (minutes)", "t: Parkzeit (Minuten)"), L(f, "t ≤ 60 ise ücret ← " + v.p, "if t ≤ 60: fee ← " + v.p, "wenn t ≤ 60: Preis ← " + v.p), L(f, "değilse ücret ← " + v.p + " + " + v.q + " · h", "else fee ← " + v.p + " + " + v.q + " · h", "sonst Preis ← " + v.p + " + " + v.q + " · h"), L(f, "ücret > " + v.M + " ise ücret ← " + v.M, "if fee > " + v.M + ": fee ← " + v.M, "wenn Preis > " + v.M + ": Preis ← " + v.M)], L(f, "h: ilk saatten sonra başlanan saat sayısı", "h: hours started after the first hour", "h: angefangene Stunden nach der ersten")),
      (v, f) => kod(f, [L(f, "sayaç ← 0", "count ← 0", "Zähler ← 0"), L(f, "i = 1, 2, …, " + v.N + " için:", "for i = 1, 2, …, " + v.N + ":", "für i = 1, 2, …, " + v.N + ":"), L(f, "  " + v.a + " | i veya " + v.b + " | i ise", "  if " + v.a + " | i or " + v.b + " | i", "  wenn " + v.a + " | i oder " + v.b + " | i"), L(f, "    sayaç ← sayaç + 1", "    count ← count + 1", "    Zähler ← Zähler + 1"), L(f, "yaz sayaç", "print count", "ausgeben Zähler")], L(f, "a | i: a, i sayısını tam böler", "a | i: a divides i", "a | i: a teilt i")),
    ],
    "mat-9-oruntu-adim-orta": [
      (v, f) => adimlar(f, [arti(1), arti(2), arti(3)]),
      (v, f) => adimlar(f, [cerceve(3), cerceve(4), cerceve(5)]),
      (v, f) => agacG(f, 3),
      (v, f) => adimlar(f, [merdiven(1), merdiven(2), merdiven(3)]),
      (v, f) => adimlar(f, [elKare(1), elKare(2), elKare(3)], L(f, "her adımda L biçiminde kareler eklenir", "an L of squares is added each step", "jeder Schritt fügt ein L aus Quadraten an")),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Döngünün sonucu ----------
  add({
    id: "mat-9-dongu-sonuc-orta", topic: "mat-mantik", level: 2,
    ...K({ s: { min: 4, max: 12 }, c: { min: 1, max: 6 }, n: { min: 3, max: 6 }, x: "2 ^ n * (s - c) + c", d1: "2 ^ n * s - c", d2: "2 ^ (n - 1) * (s - c) + c", d3: "2 ^ n * (s - c)", d4: "2 ^ n * s - n * c" }, ["s > c"],
      T("Şekildeki sözde kod çalıştırıldığında ekrana yazılan x değeri kaçtır?",
        "What value of x does the pseudocode in the figure print?",
        "Welchen Wert von x gibt der Pseudocode der Abbildung aus?"),
      S(["x − {c} farkı her adımda iki katına çıkar: 2x − {c} − {c} = 2(x − {c}).", "Başta x − {c} = {=s-c}; {n} adım sonra {=s-c} · 2^{n} = {=2^n*(s-c)}.", "x = {=2^n*(s-c)} + {c} = {x}."],
        ["The difference x − {c} doubles each time: 2x − {c} − {c} = 2(x − {c}).", "At the start x − {c} = {=s-c}; after {n} steps {=s-c} · 2^{n} = {=2^n*(s-c)}.", "x = {=2^n*(s-c)} + {c} = {x}."],
        ["Die Differenz x − {c} verdoppelt sich: 2x − {c} − {c} = 2(x − {c}).", "Am Anfang x − {c} = {=s-c}; nach {n} Schritten {=s-c} · 2^{n} = {=2^n*(s-c)}.", "x = {=2^n*(s-c)} + {c} = {x}."])),
    // Kurgular: her adımda iki katı eksi sabit, üçle çarparak eşiği geçme adımı, açgözlü para üstü, art arda çıkarmayla bölüm ve kalan, basamakları ters çevirip fark alma
    scenarios: [
      {},
      K({ m: { min: 2, max: 5 }, t: { min: 1, max: 18 }, N: "3 ^ (m - 1) + t", x: "m", d1: "m + 1", d2: "m - 1", d3: "m + 2", d4: "floor(N / 3)" }, ["t <= 2 * 3 ^ (m - 1)"],
        T("Şekildeki sözde kod çalıştırıldığında sayaç değişkeninin ekrana yazılan değeri kaçtır?",
          "When the pseudocode in the figure runs, what value of the counter is printed?",
          "Welcher Zählerwert wird ausgegeben, wenn der Pseudocode der Abbildung läuft?"),
        S(["i sırasıyla 1, 3, 9, 27, … değerlerini alır; her çarpmada sayaç 1 artar.", "i = {=3^(m-1)} iken hâlâ {N} sayısından küçüktür; bir çarpma daha i = {=3^m} yapar.", "Döngü {x} kez çalışır; yazılan değer {x}."],
          ["i takes the values 1, 3, 9, 27, …; each multiplication adds 1 to the counter.", "At i = {=3^(m-1)} it is still below {N}; one more step gives i = {=3^m}.", "The loop runs {x} times; it prints {x}."],
          ["i nimmt 1, 3, 9, 27, … an; jede Multiplikation erhöht den Zähler um 1.", "Bei i = {=3^(m-1)} ist es noch kleiner als {N}; ein weiterer Schritt ergibt i = {=3^m}.", "Die Schleife läuft {x}-mal; ausgegeben wird {x}."])),
      K({ T: { min: 11, max: 60 }, x: "floor(T / 5) + floor((T % 5) / 2) + (T % 5) % 2", d1: "floor(T / 5)", d2: "x + 1", d3: "floor(T / 2)", d4: "x - 1" }, [],
        T("Bir otomat para üstünü şekildeki algoritmayla madenî para olarak veriyor. {T} TL para üstü için kaç madenî para verilir?",
          "A vending machine gives change in coins with the algorithm in the figure. How many coins does it give for {T} of change?",
          "Ein Automat gibt Wechselgeld nach dem Algorithmus der Abbildung in Münzen. Wie viele Münzen gibt er für {T} Wechselgeld?"),
        S(["Önce 5'lik: {=floor(T/5)} tane, kalan {=T%5}.", "Sonra 2'lik: {=floor((T%5)/2)} tane, en son 1'lik: {=(T%5)%2} tane.", "Toplam {x} madenî para."],
          ["First fives: {=floor(T/5)} coins, remainder {=T%5}.", "Then twos: {=floor((T%5)/2)}, finally ones: {=(T%5)%2}.", "{x} coins in total."],
          ["Zuerst Fünfer: {=floor(T/5)}, Rest {=T%5}.", "Dann Zweier: {=floor((T%5)/2)}, zuletzt Einer: {=(T%5)%2}.", "Insgesamt {x} Münzen."])),
      K({ N: { min: 30, max: 150 }, d: { min: 3, max: 12 }, x: "floor(N / d) + N % d", d1: "floor(N / d)", d2: "N % d", d3: "x + 1", d4: "floor(N / d) + d" }, [],
        T("Şekildeki sözde kod {N} sayısından art arda {d} çıkarıyor. Döngü bittiğinde ekrana yazılan k + a toplamı kaçtır?",
          "The pseudocode in the figure keeps subtracting {d} from {N}. When the loop ends, what sum k + a is printed?",
          "Der Pseudocode zieht wiederholt {d} von {N} ab. Welche Summe k + a wird am Ende ausgegeben?"),
        S(["Döngü a sayısından {d} çıkarabildiği kadar çıkarır: k, {N} sayısının {d} ile bölümündeki bölümdür, k = {=floor(N/d)}.", "Döngü bitince a kalandır: a = {=N%d}.", "Yazılan k + a = {=floor(N/d)} + {=N%d} = {x}."],
          ["The loop subtracts {d} as often as it can: k is the quotient of {N} by {d}, k = {=floor(N/d)}.", "When it stops, a is the remainder: a = {=N%d}.", "It prints k + a = {=floor(N/d)} + {=N%d} = {x}."],
          ["Die Schleife zieht {d} so oft wie möglich ab: k ist der Quotient von {N} durch {d}, k = {=floor(N/d)}.", "Am Ende ist a der Rest: a = {=N%d}.", "Ausgabe k + a = {=floor(N/d)} + {=N%d} = {x}."])),
      K({ a: { min: 1, max: 8 }, b: { min: 0, max: 9 }, c: { min: 2, max: 9 }, N: "100 * a + 10 * b + c", x: "99 * (c - a)", d1: "100 * c + 10 * b + a", d2: "9 * (c - a)", d3: "99 * (c - a) + 9", d4: "90 * (c - a)" }, ["c > a"],
        T("Şekildeki sözde kod {N} sayısının basamaklarını ters sırayla yazıp yeni bir sayı kuruyor. Ekrana yazılan fark kaçtır?",
          "The pseudocode in the figure writes the digits of {N} in reverse order to build a new number. What difference is printed?",
          "Der Pseudocode schreibt die Ziffern von {N} rückwärts zu einer neuen Zahl. Welche Differenz wird ausgegeben?"),
        S(["Döngü sayının basamaklarını sondan başa okuyup t sayısını kurar: t = {=100*c+10*b+a}.", "Döngü n = 0 olunca durur.", "Yazılan {=100*c+10*b+a} − {N} = {x}."],
          ["The loop reads the digits from the end and builds t = {=100*c+10*b+a}.", "It stops when n = 0.", "It prints {=100*c+10*b+a} − {N} = {x}."],
          ["Die Schleife liest die Ziffern von hinten und baut t = {=100*c+10*b+a}.", "Sie endet bei n = 0.", "Ausgabe {=100*c+10*b+a} − {N} = {x}."])),
    ],
  });

  // ---------- 2) Koşullu kurallar ----------
  add({
    id: "mat-9-akis-karar-orta", topic: "mat-mantik", level: 2,
    ...K({ a: { min: 2, max: 15 }, k: { min: 3, max: 40 }, x: "(3 * a - k) / 2", d1: "(k + a) / 2", d2: "(k + a) / 2 + k - a", d3: "(3 * a + k) / 2", d4: "a" }, ["(k + a) % 2 == 0", "k > a", "3 * a > k"],
      T("Şekildeki akış şemasına bir x tam sayısı giriliyor ve ekrana {k} yazılıyor. Bu sonucu veren bütün x değerlerinin toplamı kaçtır?",
        "An integer x is entered into the flowchart in the figure and {k} is printed. What is the sum of all values of x that give this output?",
        "Eine ganze Zahl x wird in das Flussdiagramm eingegeben, und {k} wird ausgegeben. Wie groß ist die Summe aller x mit dieser Ausgabe?"),
      S(["x > {a} ise 2x − {a} = {k}, x = {=(k+a)/2}; bu değer {a} sayısından büyük olduğu için geçerlidir.", "x ≤ {a} ise {a} − x = {k}, x = {=a-k}; bu değer de koşulu sağlar.", "Toplam {=(k+a)/2} + ({=a-k}) = {x}."],
        ["If x > {a}: 2x − {a} = {k}, x = {=(k+a)/2}; it is greater than {a}, so it is valid.", "If x ≤ {a}: {a} − x = {k}, x = {=a-k}; this also satisfies the condition.", "Sum {=(k+a)/2} + ({=a-k}) = {x}."],
        ["Für x > {a}: 2x − {a} = {k}, x = {=(k+a)/2}; das ist größer als {a}, also gültig.", "Für x ≤ {a}: {a} − x = {k}, x = {=a-k}; auch das erfüllt die Bedingung.", "Summe {=(k+a)/2} + ({=a-k}) = {x}."])),
    // Kurgular: çıktıdan iki girdinin toplamı, aralıktaki artık yılları sayma, su faturasından tüketim, tavanlı otopark ücreti, iki bölenden birine bölünenleri sayma
    scenarios: [
      {},
      K({ Y1: { min: 1801, max: 1999 }, sp: { min: 50, max: 300 }, Y2: "Y1 + sp", x: "floor(Y2 / 4) - floor((Y1 - 1) / 4) - (floor(Y2 / 100) - floor((Y1 - 1) / 100)) + floor(Y2 / 400) - floor((Y1 - 1) / 400)", d1: "floor(Y2 / 4) - floor((Y1 - 1) / 4)", d2: "x - 2", d3: "x - 1", d4: "x + 3" }, [],
        T("Şekildeki algoritma bir yılın artık yıl olup olmadığına karar veriyor. {Y1} ile {Y2} yılları arasındaki (ikisi de dahil) yıllardan kaçı için algoritma \"artık yıl\" der?",
          "The algorithm in the figure decides whether a year is a leap year. For how many years from {Y1} to {Y2} (both included) does it say \"leap year\"?",
          "Der Algorithmus der Abbildung entscheidet, ob ein Jahr ein Schaltjahr ist. Für wie viele Jahre von {Y1} bis {Y2} (beide eingeschlossen) sagt er „Schaltjahr“?"),
        S(["4 ile bölünen yıllar: {=floor(Y2/4)-floor((Y1-1)/4)} tane.", "Bunlardan 100 ile bölünüp 400 ile bölünmeyenler çıkarılır: {=floor(Y2/100)-floor((Y1-1)/100)-(floor(Y2/400)-floor((Y1-1)/400))} tane.", "Artık yıl sayısı {x}."],
          ["Years divisible by 4: {=floor(Y2/4)-floor((Y1-1)/4)}.", "Remove those divisible by 100 but not by 400: {=floor(Y2/100)-floor((Y1-1)/100)-(floor(Y2/400)-floor((Y1-1)/400))}.", "Number of leap years {x}."],
          ["Durch 4 teilbare Jahre: {=floor(Y2/4)-floor((Y1-1)/4)}.", "Abzuziehen sind die durch 100, aber nicht durch 400 teilbaren: {=floor(Y2/100)-floor((Y1-1)/100)-(floor(Y2/400)-floor((Y1-1)/400))}.", "Anzahl der Schaltjahre {x}."])),
      K({ p1: { min: 2, max: 6 }, p2: { min: 3, max: 12 }, m0: { min: 11, max: 40 }, B: "10 * p1 + p2 * (m0 - 10)", x: "m0", d1: "m0 + 10", d2: "m0 - 10", d3: "floor(B / p2)", d4: "m0 + 1" }, ["p2 > p1"],
        T("Bir belediye su ücretini şekildeki akış şemasıyla hesaplıyor. Bir evin ücreti {B} TL olduğuna göre bu ev kaç m³ su kullanmıştır?",
          "A municipality computes the water fee with the flowchart in the figure. A home's fee is {B}. How many m³ of water did it use?",
          "Eine Gemeinde berechnet den Wasserpreis mit dem Flussdiagramm. Ein Haushalt zahlt {B}. Wie viele m³ Wasser hat er verbraucht?"),
        S(["10 m³ için ücret en çok {=10*p1} TL; {B} daha büyük olduğu için m > 10.", "{=10*p1} + {p2} · (m − 10) = {B}, m − 10 = {=m0-10}.", "m = {x} m³."],
          ["For 10 m³ the fee is at most {=10*p1}; {B} is more, so m > 10.", "{=10*p1} + {p2} · (m − 10) = {B}, m − 10 = {=m0-10}.", "m = {x} m³."],
          ["Für 10 m³ kostet es höchstens {=10*p1}; {B} ist mehr, also m > 10.", "{=10*p1} + {p2} · (m − 10) = {B}, m − 10 = {=m0-10}.", "m = {x} m³."])),
      K({ p: { min: 10, max: 40 }, q: { min: 5, max: 20 }, hc: { min: 3, max: 5 }, M: "p + q * hc", t: { min: 61, max: 420 }, h: "ceil((t - 60) / 60)", x: "min(M, p + q * h)", d1: "p + q * floor((t - 60) / 60)", d2: "p + q * ceil(t / 60)", d3: "M + q", d4: "x + 2 * q" }, [],
        T("Bir otopark ücreti şekildeki algoritmayla hesaplanıyor. Aracını {t} dakika park eden bir sürücü kaç TL öder?",
          "A car park computes its fee with the algorithm in the figure. How much does a driver who parks for {t} minutes pay?",
          "Ein Parkhaus berechnet die Gebühr mit dem Algorithmus der Abbildung. Wie viel zahlt jemand, der {t} Minuten parkt?"),
        S(["İlk saatten sonra {=t-60} dakika kalır; başlanan saat sayısı h = {h}.", "Kurala göre ücret {p} + {q} · {h} = {=p+q*h} TL.", "Tavan {M} TL olduğundan ödenen ücret {x} TL."],
          ["After the first hour {=t-60} minutes remain; hours started h = {h}.", "By the rule the fee is {p} + {q} · {h} = {=p+q*h}.", "With the cap of {M}, the driver pays {x}."],
          ["Nach der ersten Stunde bleiben {=t-60} Minuten; angefangene Stunden h = {h}.", "Nach der Regel kostet es {p} + {q} · {h} = {=p+q*h}.", "Mit der Obergrenze {M} zahlt man {x}."])),
      K({ ip: { min: 1, max: 8 }, a: "pick(ip, 2, 2, 3, 3, 4, 2, 3, 5)", b: "pick(ip, 3, 5, 4, 5, 5, 7, 7, 6)", N: { min: 30, max: 200 }, x: "floor(N / a) + floor(N / b) - floor(N / (a * b))", d1: "floor(N / a) + floor(N / b)", d2: "floor(N / (a * b))", d3: "x + 1", d4: "N - x" }, [],
        T("Şekildeki algoritma 1, 2, …, {N} sayılarını tek tek deniyor. Algoritma bittiğinde sayaç kaç olur?",
          "The algorithm in the figure tries the numbers 1, 2, …, {N} one by one. What is the counter when it ends?",
          "Der Algorithmus der Abbildung prüft die Zahlen 1, 2, …, {N} nacheinander. Welchen Wert hat der Zähler am Ende?"),
        S(["{a} ile bölünenler {=floor(N/a)}, {b} ile bölünenler {=floor(N/b)} tanedir.", "İkisiyle birden bölünenler ({=a*b} ile bölünenler) iki kez sayılmıştır: {=floor(N/(a*b))} tane.", "Sayaç {=floor(N/a)} + {=floor(N/b)} − {=floor(N/(a*b))} = {x}."],
          ["{=floor(N/a)} numbers are divisible by {a}, {=floor(N/b)} by {b}.", "Those divisible by both (by {=a*b}) were counted twice: {=floor(N/(a*b))}.", "Counter {=floor(N/a)} + {=floor(N/b)} − {=floor(N/(a*b))} = {x}."],
          ["{=floor(N/a)} Zahlen sind durch {a} teilbar, {=floor(N/b)} durch {b}.", "Die durch beide (durch {=a*b}) teilbaren wurden doppelt gezählt: {=floor(N/(a*b))}.", "Zähler {=floor(N/a)} + {=floor(N/b)} − {=floor(N/(a*b))} = {x}."])),
    ],
  });

  // ---------- 3) Adım adım büyüyen çizimler ----------
  add({
    id: "mat-9-oruntu-adim-orta", topic: "mat-mantik", level: 2,
    ...K({ n: { min: 8, max: 30 }, x: "4 * n + 1", d1: "4 * n", d2: "5 * n", d3: "4 * n + 5", d4: "4 * n - 3" }, [],
      T("Bir çizim programı her adımda artı biçimindeki şeklin dört koluna birer kare ekliyor (şekil). {n}. adımda şekilde kaç kare olur?",
        "A drawing program adds one square to each of the four arms of a plus shape at every step (figure). How many squares are there at step {n}?",
        "Ein Zeichenprogramm fügt bei jedem Schritt an jeden der vier Arme eines Pluszeichens ein Quadrat an (Abbildung). Wie viele Quadrate gibt es in Schritt {n}?"),
      S(["1. adımda ortadaki karenin çevresinde 4 kare vardır: 5 kare.", "Her adımda 4 kare eklenir; n. adımda 1 + 4n kare olur.", "{n}. adımda 1 + 4 · {n} = {x} kare."],
        ["Step 1 has the centre square and 4 around it: 5 squares.", "Each step adds 4, so step n has 1 + 4n squares.", "Step {n}: 1 + 4 · {n} = {x} squares."],
        ["Schritt 1 hat das Mittelquadrat und 4 drumherum: 5 Quadrate.", "Jeder Schritt fügt 4 an, also hat Schritt n genau 1 + 4n Quadrate.", "Schritt {n}: 1 + 4 · {n} = {x} Quadrate."])),
    // Kurgular: artı şeklinde n. adım, çerçeve karolarından adım numarası, ikiye dallanan ağaçta dal sayısı, merdivende küp sayısı, L eklenen karede eşiği geçen adım
    scenarios: [
      {},
      K({ n: { min: 6, max: 30 }, T: "4 * n + 4", x: "n", d1: "n + 2", d2: "n + 1", d3: "n - 1", d4: "T / 2" }, [],
        T("Bir karo ustası her adımda bir öncekinden bir karo daha geniş kare bir çerçeve döşüyor (şekil). Kaçıncı adımda çerçevede {T} karo olur?",
          "A tiler lays a square frame each step, one tile wider than the one before (figure). At which step does the frame have {T} tiles?",
          "Ein Fliesenleger legt jeden Schritt einen quadratischen Rahmen, eine Fliese breiter als zuvor (Abbildung). In welchem Schritt hat der Rahmen {T} Fliesen?"),
        S(["n. adımdaki çerçevenin bir kenarı n + 2 karodur.", "Karo sayısı 4(n + 2) − 4 = 4n + 4 olur; köşeler iki kez sayılmaz.", "4n + 4 = {T} ise n = {x}."],
          ["At step n the frame has side n + 2 tiles.", "It has 4(n + 2) − 4 = 4n + 4 tiles; corners are not counted twice.", "4n + 4 = {T} gives n = {x}."],
          ["In Schritt n hat der Rahmen die Seite n + 2 Fliesen.", "Er hat 4(n + 2) − 4 = 4n + 4 Fliesen; Ecken zählen nicht doppelt.", "4n + 4 = {T} ergibt n = {x}."])),
      K({ n: { min: 4, max: 8 }, x: "2 ^ (n + 1) - 2", d1: "2 ^ n", d2: "2 ^ (n + 1)", d3: "2 ^ (n + 1) - 1", d4: "2 ^ n - 2" }, [],
        T("Bir çizim algoritması 1. adımda gövdenin ucuna iki dal çiziyor; sonraki her adımda en uçtaki her dalın ucuna iki yeni dal ekliyor (şekil). {n}. adımın sonunda gövde dışında kaç dal vardır?",
          "A drawing algorithm draws two branches at the tip of the trunk in step 1; at each later step it adds two new branches at the tip of every outermost branch (figure). How many branches, not counting the trunk, are there after step {n}?",
          "Ein Zeichenalgorithmus zeichnet in Schritt 1 zwei Äste an die Stammspitze; danach fügt er an jede äußerste Astspitze zwei neue Äste an (Abbildung). Wie viele Äste ohne Stamm gibt es nach Schritt {n}?"),
        S(["k. adımda eklenen dal sayısı 2^k olur: 2, 4, 8, …", "Toplam 2 + 4 + … + 2^{n} = 2^{=n+1} − 2.", "{n}. adımın sonunda {x} dal vardır."],
          ["Step k adds 2^k branches: 2, 4, 8, …", "The total is 2 + 4 + … + 2^{n} = 2^{=n+1} − 2.", "After step {n} there are {x} branches."],
          ["Schritt k fügt 2^k Äste an: 2, 4, 8, …", "Zusammen 2 + 4 + … + 2^{n} = 2^{=n+1} − 2.", "Nach Schritt {n} gibt es {x} Äste."])),
      K({ n: { min: 6, max: 20 }, x: "n * (n + 1) / 2", d1: "n * n", d2: "n * (n - 1) / 2", d3: "n * (n + 1)", d4: "n * (n + 1) / 2 + n + 1" }, [],
        T("Bir çocuk her adımda merdivenin altına, en alttaki basamaktan bir küp uzun yeni bir sıra ekliyor (şekil). {n}. adımda merdivende kaç küp olur?",
          "A child adds a new bottom row to a staircase each step, one cube longer than the lowest row (figure). How many cubes are there at step {n}?",
          "Ein Kind fügt jeden Schritt unten eine neue Reihe an, einen Würfel länger als die unterste (Abbildung). Wie viele Würfel hat die Treppe in Schritt {n}?"),
        S(["Sıralarda sırasıyla 1, 2, …, n küp vardır.", "1 + 2 + … + n = n(n + 1) / 2.", "{n}. adımda {n} · {=n+1} / 2 = {x} küp."],
          ["The rows have 1, 2, …, n cubes.", "1 + 2 + … + n = n(n + 1) / 2.", "Step {n}: {n} · {=n+1} / 2 = {x} cubes."],
          ["Die Reihen haben 1, 2, …, n Würfel.", "1 + 2 + … + n = n(n + 1) / 2.", "Schritt {n}: {n} · {=n+1} / 2 = {x} Würfel."])),
      K({ m: { min: 5, max: 15 }, r: { min: 1, max: 29 }, T: "(m - 1) * (m - 1) + r", x: "m", d1: "m - 1", d2: "m + 1", d3: "2 * m - 1", d4: "m + 2" }, ["r <= 2 * m - 1"],
        T("Bir karenin kenarına her adımda L biçiminde kareler eklenerek kenarı bir birim büyütülüyor (şekil). Toplam kare sayısı kaçıncı adımda ilk kez {T} ya da daha fazla olur?",
          "Each step an L of squares is added so that the side of a square grows by one (figure). At which step does the total number of squares first reach {T} or more?",
          "Jeden Schritt wird ein L aus Quadraten angefügt, sodass die Seite eines Quadrats um eins wächst (Abbildung). In welchem Schritt erreicht die Gesamtzahl erstmals {T} oder mehr?"),
        S(["n. adımda n × n kare oluşur: n² kare.", "{=m-1}² = {=(m-1)*(m-1)} sayısı {T} sayısından küçük, {m}² = {=m*m} ise en az {T}.", "İlk kez {x}. adımda en az {T} kare olur."],
          ["Step n is an n × n square: n² squares.", "{=m-1}² = {=(m-1)*(m-1)} is less than {T}, while {m}² = {=m*m} is at least {T}.", "It first happens at step {x}."],
          ["Schritt n ist ein n × n Quadrat: n² Quadrate.", "{=m-1}² = {=(m-1)*(m-1)} ist kleiner als {T}, {m}² = {=m*m} mindestens {T}.", "Erstmals in Schritt {x}."])),
    ],
  });
})();
