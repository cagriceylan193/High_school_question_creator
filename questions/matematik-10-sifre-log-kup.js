// MATEMATİK · 9-11. sınıf (Maarif MAT.10 Sayma, MAT.11 Üstel ve Logaritmik Fonksiyonlar, MAT.9 Geometrik Cisimler):
// şifreli kilitte sayma; logaritmik ölçekli eksen ve pH; birim küplerden yapılmış küpten parça çıkarma (şekilli) (#271).
// Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun
// kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-sifre-log-kup.js şifreleri tek tek sayarak, eksendeki konumları Math.log ile, küplerin
// yüzey alanını ve hacmini birim küpleri tek tek koyup açıkta kalan yüzleri sayarak bağımsız olarak hesaplar.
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
  // şifreli asma kilit: haneler = her çarkta görünen yazı; o.alt: altta bir satır yazı
  const kilit = (f, haneler, o = {}) => {
    const n = haneler.length, cw = 34, bw = n * cw + (n - 1) * 8 + 40, W = 300, x0 = (W - bw) / 2, yb = 70, bh = 92, s = f.svg(W, yb + bh + (o.alt ? 44 : 18));
    s.add(f.path(`M${W / 2 - 38},${yb} L${W / 2 - 38},${yb - 30} A38,38 0 0 1 ${W / 2 + 38},${yb - 30} L${W / 2 + 38},${yb}`, "ln thick"));
    s.add(f.rect(x0, yb, bw, bh, "obj", 10), f.rect(x0, yb, bw, bh, "ln", 10));
    haneler.forEach((h, i) => {
      const x = x0 + 20 + i * (cw + 8), sinif = o.vurgu && o.vurgu.includes(i) ? "liq2" : "liq";
      s.add(f.rect(x, yb + 22, cw, 48, sinif, 4), f.rect(x, yb + 22, cw, 48, "ln", 4), f.text(x + cw / 2, yb + 46, h, { size: 18, cls: "b" }));
      s.add(f.line(x + 4, yb + 28, x + cw - 4, yb + 28, "thin"), f.line(x + 4, yb + 64, x + cw - 4, yb + 64, "thin"));
    });
    if (o.ust) s.add(f.text(W / 2, yb + 84, o.ust, { size: 11, cls: "mut" }));
    if (o.alt) s.add(f.text(W / 2, yb + bh + 26, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const say = (b, k) => String(Math.round(Math.pow(b, k)));
  // logaritmik eksen: 0..kmax konumlarında b^k çentikleri; nok: [{ k, ad }]; o.aralik: ilk aralığın üstüne uzunluk yazısı
  const logEksen = (f, b, kmax, nok, o = {}) => {
    const W = 320, s = f.svg(W, o.alt ? 130 : 108), x0 = 30, x1 = W - 30, y = 62, u = (x1 - x0) / kmax;
    s.add(f.arrow(x0 - 10, y, x1 + 18, y, "ln", 8));
    for (let k = 0; k <= kmax; k++) s.add(f.line(x0 + k * u, y - 6, x0 + k * u, y + 6, "ln"), f.text(x0 + k * u, y + 20, o.gizli && o.gizli.includes(k) ? "" : say(b, k), { size: 12 }));
    nok.forEach((p) => s.add(f.dot(x0 + p.k * u, y, 5), f.text(x0 + p.k * u, y - 16, p.ad, { size: 13, cls: "b", halo: true })));
    if (o.aralik) s.add(f.line(x0, y - 34, x0 + u, y - 34, "thin"), f.line(x0, y - 38, x0, y - 30, "thin"), f.line(x0 + u, y - 38, x0 + u, y - 30, "thin"), f.text(x0 + u / 2, y - 44, o.aralik, { size: 12 }));
    if (o.alt) s.add(f.text(W / 2, 118, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // pH cetveli 0..14, iki çözelti
  const phCetvel = (f, a, b) => {
    const W = 320, s = f.svg(W, 124), x0 = 20, x1 = W - 20, y = 72, u = (x1 - x0) / 14;
    s.add(f.rect(x0, y - 8, (x1 - x0) / 2, 16, "liq2"), f.rect((x0 + x1) / 2, y - 8, (x1 - x0) / 2, 16, "liq"), f.rect(x0, y - 8, x1 - x0, 16, "ln"));
    for (let k = 0; k <= 14; k++) s.add(f.text(x0 + k * u, y + 22, String(k), { size: 10, cls: "mut" }));
    s.add(f.text(x0 + 30, y + 40, f.et("asidik", "acidic", "sauer"), { size: 11, cls: "mut" }), f.text(x1 - 30, y + 40, f.et("bazik", "basic", "basisch"), { size: 11, cls: "mut" }));
    [[a, "A", 0], [b, "B", 1]].forEach(([p, ad, i]) => s.add(f.line(x0 + p * u, y - 20 - 18 * i, x0 + p * u, y - 8, "ln"), f.text(x0 + p * u, y - 30 - 18 * i, ad + " (pH " + p + ")", { size: 12, cls: "b", halo: true })));
    return s;
  };
  // birim küplerden cisim (eğik izdüşüm): dolu(u, v, w) → bu konumda küp var mı; n: dış küpün kenarı
  const kupler = (f, n, dolu, o = {}) => {
    const W = 260, H = 230, s = f.svg(W, H + (o.alt ? 20 : 0)), dx = 0.5 * Math.cos(Math.PI / 6), dy = 0.5 * Math.sin(Math.PI / 6);
    const k = Math.min((W - 50) / (n + n * dx), (H - 40) / (n + n * dy)), x0 = (W - k * (n + n * dx)) / 2, y0 = (H + k * (n + n * dy)) / 2;
    const P = (u, v, w) => [x0 + k * (u + v * dx), y0 - k * (w + v * dy)];
    const var_ = (u, v, w) => u >= 0 && v >= 0 && w >= 0 && u < n && v < n && w < n && dolu(u, v, w);
    for (let v = n - 1; v >= 0; v--) for (let w = 0; w < n; w++) for (let u = 0; u < n; u++) {
      if (!var_(u, v, w)) continue;
      const vur = o.vurgu && o.vurgu(u, v, w);
      if (!var_(u, v - 1, w)) s.add(f.poly([P(u, v, w), P(u + 1, v, w), P(u + 1, v, w + 1), P(u, v, w + 1)], vur ? "liq2" : "liq"), f.poly([P(u, v, w), P(u + 1, v, w), P(u + 1, v, w + 1), P(u, v, w + 1)], "ln"));
      if (!var_(u + 1, v, w)) s.add(f.poly([P(u + 1, v, w), P(u + 1, v + 1, w), P(u + 1, v + 1, w + 1), P(u + 1, v, w + 1)], vur ? "liq2" : "liq3"), f.poly([P(u + 1, v, w), P(u + 1, v + 1, w), P(u + 1, v + 1, w + 1), P(u + 1, v, w + 1)], "ln"));
      if (!var_(u, v, w + 1)) s.add(f.poly([P(u, v, w + 1), P(u + 1, v, w + 1), P(u + 1, v + 1, w + 1), P(u, v + 1, w + 1)], vur ? "liq2" : "obj"), f.poly([P(u, v, w + 1), P(u + 1, v, w + 1), P(u + 1, v + 1, w + 1), P(u, v + 1, w + 1)], "ln"));
    }
    if (o.alt) s.add(f.text(W / 2, H + 8, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const tunel = (n) => { const c = Math.floor(n / 2); return (u, v, w) => !(u === c && w === c); };

  const SEKIL = {
    "mat-10-sifre-kilit": [
      (v, f) => kilit(f, Array(v.n).fill("?"), { ust: f.et("her çarkta 1, 2, ..., ", "each wheel: 1, 2, ..., ", "jedes Rad: 1, 2, ..., ") + v.m, alt: f.et("tekrar serbest", "repeats allowed", "Wiederholung erlaubt") }),
      (v, f) => kilit(f, Array(v.n).fill("?"), { ust: f.et("her çarkta 1, 2, ..., ", "each wheel: 1, 2, ..., ", "jedes Rad: 1, 2, ..., ") + v.m, alt: f.et("bütün rakamlar farklı", "all numbers different", "alle Zahlen verschieden") }),
      (v, f) => kilit(f, ["7", ...Array(v.n - 1).fill("?")], { ust: f.et("her çarkta 0, 1, ..., ", "each wheel: 0, 1, ..., ", "jedes Rad: 0, 1, ..., ") + (v.m - 1), vurgu: [0] }),
      (v, f) => kilit(f, Array(v.n).fill("?"), { ust: f.et("her çarkta 1, 2, ..., ", "each wheel: 1, 2, ..., ", "jedes Rad: 1, 2, ..., ") + v.m, vurgu: [v.n - 1], alt: f.et("son hane çift", "last place even", "letzte Stelle gerade") }),
      (v, f) => kilit(f, Array(v.n).fill("?"), { alt: f.et("rakamlar biliniyor, sırası unutulmuş", "digits known, order forgotten", "Ziffern bekannt, Reihenfolge vergessen") }),
    ],
    "mat-11-log-cetvel": [
      (v, f) => logEksen(f, v.b, 4, [{ k: v.k, ad: "A" }], { gizli: [v.k] }),
      (v, f) => logEksen(f, v.b, 4, [{ k: v.i, ad: "A" }, { k: v.j, ad: "B" }], { gizli: [v.i, v.j] }),
      (v, f) => logEksen(f, 10, 4, [], { aralik: v.u + " cm", alt: f.et("N = " + v.N + " sayısının yeri, 1'den kaç cm sağda?", "N = " + v.N + ": how many cm to the right of 1?", "N = " + v.N + ": wie viele cm rechts von 1?") }),
      (v, f) => logEksen(f, v.b, 4, [{ k: v.i, ad: "A" }, { k: (v.i + v.j) / 2, ad: "M" }, { k: v.j, ad: "B" }], { gizli: [(v.i + v.j) / 2] }),
      (v, f) => phCetvel(f, v.a, v.c),
    ],
    "mat-9-kup-oyma": [
      (v, f) => kupler(f, v.n, (u, w, z) => !(u === v.n - 1 && w === 0 && z === v.n - 1), { alt: f.et("bir köşe küpü çıkarıldı", "one corner cube removed", "ein Eckwürfel entfernt") }),
      (v, f) => kupler(f, v.n, (u, w, z) => !(u === 1 && w === 0 && z === v.n - 1), { alt: f.et("bir ayrıtın ortasından bir küp çıkarıldı", "one cube removed from an edge", "ein Würfel an einer Kante entfernt") }),
      (v, f) => kupler(f, v.n, tunel(v.n), { alt: f.et("önden arkaya bir sıra delindi", "one row drilled from front to back", "eine Reihe von vorn bis hinten durchbohrt") }),
      (v, f) => kupler(f, v.n, tunel(v.n), { alt: f.et("Yüzey alanı = ?", "surface area = ?", "Oberfläche = ?") }),
      (v, f) => kupler(f, v.n, (u, w, z) => !(u >= v.n - v.k && w < v.k && z >= v.n - v.k), { alt: v.k + " × " + v.k + " × " + v.k + f.et(" köşe bloğu çıkarıldı", " corner block removed", "-Eckblock entfernt") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Şifreli kilit ----------
  add({
    id: "mat-10-sifre-kilit", topic: "mat-olasilik", grade: 10, level: 2,
    ...K({ n: { min: 3, max: 4 }, m: { min: 4, max: 6 }, x: "pow(m, n)", d1: "perm(m, n)", d2: "m * n", d3: "pow(n, m)", d4: "pow(m, n) - 1" }, [],
      T("Şekildeki şifreli kilidin {n} çarkı vardır ve her çarkta 1 ile {m} arasındaki tam sayılar (ikisi dahil) yazılıdır. Bir sayı birden çok çarkta kullanılabildiğine göre kaç farklı şifre oluşturulabilir?",
        "The combination lock has {n} wheels, each showing the numbers 1 to {m}. A number may appear on several wheels. How many different codes are possible?",
        "Das Zahlenschloss hat {n} Räder, jedes mit den Zahlen 1 bis {m}. Eine Zahl darf auf mehreren Rädern stehen. Wie viele verschiedene Codes gibt es?"),
      S(["Her çark birbirinden bağımsız olarak {m} biçimde ayarlanır.", "Çarpma kuralı: {m} · {m} · ... ({n} çark) = {m}^{n}.", "Şifre sayısı = {x}."],
        ["Each wheel can be set in {m} ways independently.", "Product rule: {m} · {m} · ... ({n} wheels) = {m}^{n}.", "Number of codes = {x}."],
        ["Jedes Rad lässt sich unabhängig auf {m} Arten stellen.", "Produktregel: {m} · {m} · ... ({n} Räder) = {m}^{n}.", "Anzahl der Codes = {x}."])),
    // Kurgular: tekrarlı şifre, rakamları farklı şifre, ilk hanesi bilinen şifre, son hanesi çift şifre, rakamları bilinen ama sırası unutulmuş şifre
    scenarios: [
      {},
      K({ n: { min: 3, max: 4 }, m: { min: 5, max: 7 }, x: "perm(m, n)", d1: "pow(m, n)", d2: "comb(m, n)", d3: "fact(n)", d4: "m * n" }, [],
        T("Şekildeki kilidin {n} çarkının her birinde 1 ile {m} arasındaki tam sayılar (ikisi dahil) vardır. Şifredeki bütün sayıların birbirinden farklı olması isteniyor. Kaç farklı şifre oluşturulabilir?",
          "Each of the {n} wheels of the lock shows 1 to {m}. All numbers in the code must be different. How many codes are possible?",
          "Jedes der {n} Räder des Schlosses zeigt 1 bis {m}. Alle Zahlen im Code müssen verschieden sein. Wie viele Codes gibt es?"),
        S(["1. çark {m}, 2. çark {=m-1}, 3. çark {=m-2} biçimde ayarlanır; her çarkta bir seçenek azalır.", "Bu, {m} sayıdan {n} tanesinin sıralı seçilişidir: P({m}, {n}).", "Şifre sayısı = {x}."],
          ["Wheel 1 has {m} choices, wheel 2 has {=m-1}, wheel 3 has {=m-2}; one fewer each time.", "This is an ordered choice of {n} from {m}: P({m}, {n}).", "Number of codes = {x}."],
          ["Rad 1 hat {m} Möglichkeiten, Rad 2 {=m-1}, Rad 3 {=m-2}; jedes Mal eine weniger.", "Das ist eine geordnete Auswahl von {n} aus {m}: P({m}, {n}).", "Anzahl der Codes = {x}."])),
      K({ n: { min: 3, max: 5 }, m: { min: 8, max: 10 }, x: "pow(m, n - 1)", d1: "pow(m, n)", d2: "perm(m - 1, n - 1)", d3: "m * (n - 1)", d4: "pow(m, n - 2)" }, ["x <= 20000"],
        T("Şekildeki {n} çarklı kilidin her çarkında 0 ile {=m-1} arasındaki rakamlar (ikisi dahil) vardır. Ece şifrenin ilk hanesinin 7 olduğunu hatırlıyor, diğer haneleri ise unutmuş (rakamlar tekrar edebilir). Ece en çok kaç denemede kilidi kesin açar?",
          "Each wheel of the {n}-wheel lock shows the digits 0 to {=m-1}. Ece remembers that the first digit is 7 but has forgotten the rest (digits may repeat). In at most how many tries can Ece be sure to open it?",
          "Jedes Rad des Schlosses mit {n} Rädern zeigt die Ziffern 0 bis {=m-1}. Ece weiß, dass die erste Ziffer 7 ist, die übrigen hat Ece vergessen (Ziffern dürfen sich wiederholen). Mit höchstens wie vielen Versuchen öffnet Ece es sicher?"),
        S(["İlk hane sabit: 1 seçenek.", "Kalan {=n-1} hanenin her biri {m} biçimde: {m}^{=n-1}.", "En çok {x} deneme."],
          ["The first digit is fixed: 1 choice.", "Each of the other {=n-1} digits has {m} choices: {m}^{=n-1}.", "At most {x} tries."],
          ["Die erste Ziffer steht fest: 1 Möglichkeit.", "Jede der übrigen {=n-1} Ziffern hat {m} Möglichkeiten: {m}^{=n-1}.", "Höchstens {x} Versuche."])),
      K({ n: { min: 3, max: 4 }, m: { min: 4, max: 7 }, e: "floor(m / 2)", x: "pow(m, n - 1) * floor(m / 2)", d1: "pow(m, n)", d2: "pow(m, n - 1) * (m - floor(m / 2))", d3: "pow(m, n - 1)", d4: "pow(floor(m / 2), n)" }, ["m % 2 == 1"],
        T("Şekildeki {n} çarklı kilidin her çarkında 1 ile {m} arasındaki tam sayılar (ikisi dahil) vardır. Şifrenin son hanesinin çift sayı olduğu biliniyor; sayılar tekrar edebilir. Bu koşula uyan kaç şifre vardır?",
          "Each wheel of the {n}-wheel lock shows 1 to {m}. The last place of the code is known to be even; numbers may repeat. How many codes meet this condition?",
          "Jedes Rad des Schlosses mit {n} Rädern zeigt 1 bis {m}. Die letzte Stelle des Codes ist bekanntlich gerade; Zahlen dürfen sich wiederholen. Wie viele Codes erfüllen das?"),
        S(["Son hane için 1, ..., {m} içindeki çift sayılar: {e} seçenek.", "Diğer {=n-1} hanenin her biri {m} seçenek: {m}^{=n-1} = {=pow(m,n-1)}.", "Şifre sayısı = {=pow(m,n-1)} · {e} = {x}."],
          ["Last place: the even numbers among 1, ..., {m}: {e} choices.", "Each of the other {=n-1} places: {m} choices, {m}^{=n-1} = {=pow(m,n-1)}.", "Codes = {=pow(m,n-1)} · {e} = {x}."],
          ["Letzte Stelle: die geraden Zahlen unter 1, ..., {m}: {e} Möglichkeiten.", "Jede der übrigen {=n-1} Stellen: {m} Möglichkeiten, {m}^{=n-1} = {=pow(m,n-1)}.", "Codes = {=pow(m,n-1)} · {e} = {x}."])),
      K({ n: { min: 3, max: 6 }, x: "fact(n)", d1: "pow(n, n)", d2: "n * n", d3: "fact(n - 1)", d4: "2 * fact(n)" }, [],
        T("Şekildeki {n} çarklı kilidin şifresinde {n} farklı rakam kullanıldığını ve bunların hangileri olduğunu Can biliyor, ancak sıralarını unutmuş. Can en çok kaç denemede kilidi kesin açar?",
          "Can knows which {n} different digits make up the code of the {n}-wheel lock but has forgotten their order. In at most how many tries can Can be sure to open it?",
          "Can weiß, aus welchen {n} verschiedenen Ziffern der Code des Schlosses mit {n} Rädern besteht, hat aber die Reihenfolge vergessen. Mit höchstens wie vielen Versuchen öffnet Can es sicher?"),
        S(["Bilinen {n} rakamın bütün sıralanışları denenmelidir.", "{n} farklı nesnenin sıralanış sayısı {n}!.", "{n}! = {x} deneme."],
          ["All orderings of the {n} known digits must be tried.", "The number of orderings of {n} different objects is {n}!.", "{n}! = {x} tries."],
          ["Alle Anordnungen der {n} bekannten Ziffern müssen probiert werden.", "{n} verschiedene Dinge lassen sich auf {n}! Arten anordnen.", "{n}! = {x} Versuche."])),
    ],
  });

  // ---------- 2) Logaritmik eksen ----------
  add({
    id: "mat-11-log-cetvel", topic: "mat-logaritma", grade: 11, level: 2,
    ...K({ b: { values: [2, 3, 5, 10] }, k: { min: 2, max: 4 }, x: "pow(b, k)", d1: "b * k", d2: "pow(b, k - 1)", d3: "pow(b, k + 1)", d4: "pow(k, b)" }, [],
      T("Şekildeki logaritmik ölçekli eksende çentikler eşit aralıklıdır ve her çentik bir öncekinin {b} katını gösterir; ilk çentik 1'dir. A noktası, 1'den başlayarak {k}. çentiktedir. A noktası hangi sayıyı gösterir?",
        "On the logarithmic scale the ticks are evenly spaced and each tick shows {b} times the previous one; the first tick is 1. Point A is at tick {k} counted from 1. Which number does A show?",
        "Auf der logarithmischen Skala sind die Striche gleich weit entfernt, jeder zeigt das {b}-Fache des vorigen; der erste Strich ist 1. Punkt A liegt beim {k}. Strich nach der 1. Welche Zahl zeigt A?"),
      S(["Logaritmik eksende eşit adımlar eşit çarpanlara karşılık gelir: her adım × {b}.", "1'den {k} adım sağa gidilince: 1 · {b}^{k}.", "A = {x}."],
        ["On a logarithmic scale equal steps mean equal factors: each step is × {b}.", "Going {k} steps right from 1: 1 · {b}^{k}.", "A = {x}."],
        ["Auf einer logarithmischen Skala bedeuten gleiche Schritte gleiche Faktoren: jeder Schritt × {b}.", "{k} Schritte rechts von 1: 1 · {b}^{k}.", "A = {x}."])),
    // Kurgular: çentikten sayı, iki noktanın oranı, sayıdan konum (cm), iki noktanın ortası (geometrik ortalama), pH farkından asitlik oranı
    scenarios: [
      {},
      K({ b: { values: [2, 3, 10] }, i: { min: 0, max: 2 }, j: { min: 2, max: 4 }, x: "pow(b, j - i)", d1: "b * (j - i)", d2: "pow(b, j) - pow(b, i)", d3: "pow(b, j - i + 1)", d4: "j - i" }, ["j - i >= 2"],
        T("Şekildeki logaritmik ölçekli eksende her çentik bir öncekinin {b} katını gösterir. A noktası {i}. çentikte, B noktası {j}. çentiktedir (1 sıfırıncı çentiktir). B'nin gösterdiği sayı, A'nınkinin kaç katıdır?",
          "On the logarithmic scale each tick shows {b} times the previous one. A is at tick {i} and B at tick {j} (1 is tick 0). The number at B is how many times the number at A?",
          "Auf der logarithmischen Skala zeigt jeder Strich das {b}-Fache des vorigen. A liegt bei Strich {i}, B bei Strich {j} (1 ist Strich 0). Das Wievielfache der Zahl bei A ist die Zahl bei B?"),
        S(["A ile B arasında {=j-i} adım vardır.", "Her adım sayıyı {b} ile çarpar.", "Oran = {b}^{=j-i} = {x}."],
          ["There are {=j-i} steps between A and B.", "Each step multiplies by {b}.", "Ratio = {b}^{=j-i} = {x}."],
          ["Zwischen A und B liegen {=j-i} Schritte.", "Jeder Schritt multipliziert mit {b}.", "Verhältnis = {b}^{=j-i} = {x}."])),
      K({ u: { min: 2, max: 5 }, k: { min: 2, max: 4 }, N: "pow(10, k)", x: "u * k", d1: "u * N / 10", d2: "u + k", d3: "u * (k + 1)", d4: "u * k * k" }, ["d1 <= 2000"],
        T("Şekildeki logaritmik ölçekli eksende 1 ile 10 arası {u} cm'dir ve her {u} cm'de sayı 10 katına çıkar. {N} sayısı, 1'in kaç cm sağındadır?",
          "On the logarithmic scale the gap from 1 to 10 is {u} cm, and every {u} cm the number grows tenfold. How many cm to the right of 1 is the number {N}?",
          "Auf der logarithmischen Skala ist der Abstand von 1 bis 10 genau {u} cm, alle {u} cm wird die Zahl zehnmal so groß. Wie viele cm rechts von 1 liegt die Zahl {N}?"),
        S(["Konum = {u} · log({N}) cm (log, 10 tabanında).", "log({N}) = {k}.", "Konum = {u} · {k} = {x} cm."],
          ["Position = {u} · log({N}) cm (base-10 log).", "log({N}) = {k}.", "Position = {u} · {k} = {x} cm."],
          ["Lage = {u} · lg({N}) cm (Zehnerlogarithmus).", "lg({N}) = {k}.", "Lage = {u} · {k} = {x} cm."]), { unit: "cm" }),
      K({ b: { values: [2, 3, 10] }, i: { min: 0, max: 2 }, j: { min: 2, max: 4 }, A: "pow(b, i)", B: "pow(b, j)", x: "pow(b, (i + j) / 2)", d1: "(pow(b, i) + pow(b, j)) / 2", d2: "pow(b, i) * pow(b, j)", d3: "pow(b, j - i)", d4: "pow(b, (i + j) / 2 + 1)" }, ["(i + j) % 2 == 0", "j > i"],
        T("Şekildeki logaritmik ölçekli eksende A noktası {A} sayısını, B noktası {B} sayısını göstermektedir. A ile B'nin tam ortasındaki M noktası hangi sayıyı gösterir?",
          "On the logarithmic scale point A shows {A} and point B shows {B}. Which number does M, exactly halfway between A and B, show?",
          "Auf der logarithmischen Skala zeigt Punkt A die Zahl {A} und Punkt B die Zahl {B}. Welche Zahl zeigt M genau in der Mitte zwischen A und B?"),
        S(["Eksende konum, sayının logaritmasıyla orantılıdır; orta noktada logaritmaların ortalaması vardır.", "log M = (log {A} + log {B}) / 2 ⇒ M = √({A} · {B}).", "M = √{=A*B} = {x}."],
          ["Position is proportional to the logarithm; the midpoint has the mean of the logarithms.", "log M = (log {A} + log {B}) / 2 ⇒ M = √({A} · {B}).", "M = √{=A*B} = {x}."],
          ["Die Lage ist proportional zum Logarithmus; die Mitte hat den Mittelwert der Logarithmen.", "log M = (log {A} + log {B}) / 2 ⇒ M = √({A} · {B}).", "M = √{=A*B} = {x}."])),
      K({ a: { min: 1, max: 6 }, c: { min: 3, max: 9 }, x: "pow(10, c - a)", d1: "c - a", d2: "10 * (c - a)", d3: "pow(10, c - a - 1)", d4: "pow(2, c - a)" }, ["c - a >= 2", "c - a <= 4"],
        T("pH değeri, çözeltideki hidrojen iyonu derişiminin 10 tabanında logaritmasının ters işaretlisidir: pH = −log[H⁺]. Şekildeki A çözeltisinin pH'ı {a}, B çözeltisininki ise {c} olarak ölçülmüştür. A'daki hidrojen iyonu derişimi, B'dekinin kaç katıdır?",
          "pH is minus the base-10 logarithm of the hydrogen-ion concentration: pH = −log[H⁺]. Solution A has pH {a} and solution B has pH {c}. A's hydrogen-ion concentration is how many times B's?",
          "Der pH-Wert ist der negative Zehnerlogarithmus der Wasserstoffionen-Konzentration: pH = −lg[H⁺]. Lösung A hat pH {a}, Lösung B pH {c}. Das Wievielfache der Konzentration in B ist die in A?"),
        S(["[H⁺] = 10^(−pH): A için 10^(−{a}), B için 10^(−{c}).", "Oran = 10^(−{a}) / 10^(−{c}) = 10^({c} − {a}).", "= 10^{=c-a} = {x}."],
          ["[H⁺] = 10^(−pH): A has 10^(−{a}), B has 10^(−{c}).", "Ratio = 10^(−{a}) / 10^(−{c}) = 10^({c} − {a}).", "= 10^{=c-a} = {x}."],
          ["[H⁺] = 10^(−pH): A hat 10^(−{a}), B hat 10^(−{c}).", "Verhältnis = 10^(−{a}) / 10^(−{c}) = 10^({c} − {a}).", "= 10^{=c-a} = {x}."])),
    ],
  });

  // ---------- 3) Küpten parça çıkarma ----------
  add({
    id: "mat-9-kup-oyma", topic: "mat-kati", grade: 9, level: 2,
    ...K({ n: { min: 3, max: 5 }, x: "6 * n * n", d1: "6 * n * n - 3", d2: "6 * n * n + 3", d3: "6 * n * n - 1", d4: "n * n * n - 1" }, [],
      T("Şekildeki cisim, ayrıtı 1 cm olan birim küplerden yapılmış {n} × {n} × {n} boyutlu bir küpün bir köşesindeki birim küp çıkarılarak elde edilmiştir. Cismin yüzey alanı kaç cm²'dir?",
        "The solid is a {n} × {n} × {n} cube built from unit cubes of edge 1 cm, with the unit cube at one corner removed. What is its surface area in cm²?",
        "Der Körper ist ein {n} × {n} × {n}-Würfel aus Einheitswürfeln (Kante 1 cm), bei dem der Einheitswürfel an einer Ecke entfernt wurde. Wie groß ist seine Oberfläche in cm²?"),
      S(["Büyük küpün yüzey alanı: 6 · {n}² = {=6*n*n} cm².", "Köşe küpü çıkınca dışarıdaki 3 birim kare gider, içeride 3 yeni birim kare açılır.", "Yüzey alanı değişmez: {x} cm²."],
        ["Surface of the big cube: 6 · {n}² = {=6*n*n} cm².", "Removing the corner cube takes away 3 unit squares outside and opens 3 new ones inside.", "The surface does not change: {x} cm²."],
        ["Oberfläche des großen Würfels: 6 · {n}² = {=6*n*n} cm².", "Mit dem Eckwürfel fallen außen 3 Einheitsquadrate weg, innen kommen 3 neue hinzu.", "Die Oberfläche bleibt gleich: {x} cm²."]), { unit: "cm²" }),
    // Kurgular: köşe küpü çıkarma, ayrıt ortasından küp çıkarma, delinen küpün hacmi, delinen küpün yüzey alanı, köşe bloğu çıkarma
    scenarios: [
      {},
      K({ n: { min: 3, max: 5 }, x: "6 * n * n + 2", d1: "6 * n * n", d2: "6 * n * n - 2", d3: "6 * n * n + 4", d4: "6 * n * n + 1" }, [],
        T("Ayrıtı 1 cm olan birim küplerden yapılmış {n} × {n} × {n} boyutlu küpün bir ayrıtı üzerindeki, köşede olmayan bir birim küp çıkarılıyor (şekil). Kalan cismin yüzey alanı kaç cm²'dir?",
          "From a {n} × {n} × {n} cube built from 1 cm unit cubes, one unit cube on an edge but not at a corner is removed (figure). What is the surface area of the rest in cm²?",
          "Aus einem {n} × {n} × {n}-Würfel aus Einheitswürfeln (1 cm) wird ein Einheitswürfel an einer Kante, aber nicht an einer Ecke entfernt (Bild). Wie groß ist die Oberfläche des Rests in cm²?"),
        S(["Önce: 6 · {n}² = {=6*n*n} cm².", "Çıkan küpün 2 yüzü dışarıdaydı; yerine 4 yeni birim kare açılır: +4 − 2 = +2.", "Yüzey alanı = {=6*n*n} + 2 = {x} cm²."],
          ["Before: 6 · {n}² = {=6*n*n} cm².", "The removed cube had 2 faces outside; 4 new unit squares open up: +4 − 2 = +2.", "Surface = {=6*n*n} + 2 = {x} cm²."],
          ["Vorher: 6 · {n}² = {=6*n*n} cm².", "Der entfernte Würfel hatte 2 Außenflächen; 4 neue Einheitsquadrate entstehen: +4 − 2 = +2.", "Oberfläche = {=6*n*n} + 2 = {x} cm²."]), { unit: "cm²" }),
      K({ n: { min: 3, max: 6 }, x: "n * n * n - n", d1: "n * n * n", d2: "n * n * n - n * n", d3: "n * n * n - 1", d4: "n * n * n - 2 * n" }, [],
        T("Birim küplerden yapılmış {n} × {n} × {n} boyutlu bir küpün ön yüzünden arka yüzüne kadar, şekildeki gibi bir sıra birim küp çıkarılarak küp delinmiştir. Kalan cisimde kaç birim küp vardır?",
          "A {n} × {n} × {n} cube made of unit cubes is drilled through from the front face to the back face by removing one row of unit cubes, as shown. How many unit cubes are left?",
          "Ein {n} × {n} × {n}-Würfel aus Einheitswürfeln wird wie abgebildet von vorn bis hinten durchbohrt, indem eine Reihe Einheitswürfel entfernt wird. Wie viele Einheitswürfel bleiben?"),
        S(["Başta {n}³ = {=n*n*n} birim küp vardır.", "Delik önden arkaya {n} küplük bir sıradır.", "Kalan = {=n*n*n} − {n} = {x}."],
          ["At first there are {n}³ = {=n*n*n} unit cubes.", "The hole is a row of {n} cubes from front to back.", "Left = {=n*n*n} − {n} = {x}."],
          ["Anfangs sind es {n}³ = {=n*n*n} Einheitswürfel.", "Das Loch ist eine Reihe von {n} Würfeln von vorn nach hinten.", "Übrig = {=n*n*n} − {n} = {x}."])),
      K({ n: { min: 3, max: 6 }, x: "6 * n * n + 4 * n - 2", d1: "6 * n * n - 2", d2: "6 * n * n + 4 * n", d3: "6 * n * n", d4: "6 * n * n + 2 * n - 2" }, [],
        T("Ayrıtı 1 cm olan birim küplerden yapılmış {n} × {n} × {n} boyutlu bir küp, ön yüzündeki bir birim kareden arka yüzündeki karşı birim kareye kadar delinmiştir (şekil). Delikli cismin, deliğin iç duvarları da dahil yüzey alanı kaç cm²'dir?",
          "A {n} × {n} × {n} cube of 1 cm unit cubes is drilled straight through from one unit square on the front to the opposite one on the back (figure). What is the surface area of the drilled solid, inner walls of the hole included, in cm²?",
          "Ein {n} × {n} × {n}-Würfel aus Einheitswürfeln (1 cm) wird von einem Einheitsquadrat vorn bis zum gegenüberliegenden hinten durchbohrt (Bild). Wie groß ist die Oberfläche einschließlich der Innenwände des Lochs in cm²?"),
        S(["Dış yüzey: 6 · {n}² = {=6*n*n} cm²; ön ve arkadan birer birim kare gider: {=6*n*n-2} cm².", "Deliğin 4 iç duvarı vardır, her biri {n} cm²: 4 · {n} = {=4*n} cm².", "Toplam = {=6*n*n-2} + {=4*n} = {x} cm²."],
          ["Outside: 6 · {n}² = {=6*n*n} cm²; one unit square is lost at the front and one at the back: {=6*n*n-2} cm².", "The hole has 4 inner walls of {n} cm² each: 4 · {n} = {=4*n} cm².", "Total = {=6*n*n-2} + {=4*n} = {x} cm²."],
          ["Außen: 6 · {n}² = {=6*n*n} cm²; vorn und hinten fällt je ein Einheitsquadrat weg: {=6*n*n-2} cm².", "Das Loch hat 4 Innenwände mit je {n} cm²: 4 · {n} = {=4*n} cm².", "Gesamt = {=6*n*n-2} + {=4*n} = {x} cm²."]), { unit: "cm²" }),
      K({ n: { min: 3, max: 6 }, k: { min: 2, max: 3 }, x: "n * n * n - k * k * k", d1: "n * n * n - k * k", d2: "pow(n - k, 3)", d3: "n * n * n - 3 * k", d4: "n * n * n - k" }, ["k < n"],
        T("Birim küplerden yapılmış {n} × {n} × {n} boyutlu bir küpün bir köşesinden, şekildeki gibi {k} × {k} × {k} boyutlu bir blok çıkarılıyor. Kalan cisimde kaç birim küp vardır?",
          "From one corner of a {n} × {n} × {n} cube made of unit cubes, a {k} × {k} × {k} block is removed, as shown. How many unit cubes are left?",
          "Aus einer Ecke eines {n} × {n} × {n}-Würfels aus Einheitswürfeln wird wie abgebildet ein {k} × {k} × {k}-Block entfernt. Wie viele Einheitswürfel bleiben?"),
        S(["Başta {n}³ = {=n*n*n} birim küp.", "Çıkan blok {k}³ = {=k*k*k} birim küp.", "Kalan = {=n*n*n} − {=k*k*k} = {x}."],
          ["At first {n}³ = {=n*n*n} unit cubes.", "The block removed is {k}³ = {=k*k*k} unit cubes.", "Left = {=n*n*n} − {=k*k*k} = {x}."],
          ["Anfangs {n}³ = {=n*n*n} Einheitswürfel.", "Der entfernte Block hat {k}³ = {=k*k*k} Einheitswürfel.", "Übrig = {=n*n*n} − {=k*k*k} = {x}."])),
    ],
  });
})();
