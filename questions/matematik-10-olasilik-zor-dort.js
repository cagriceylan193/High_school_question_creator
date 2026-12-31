// MATEMATİK · 10. sınıf (Maarif MAT.10.5 sayma: sıralama ve seçme stratejileri; MAT.10.7 koşullu olasılık), zor
// düzey: yuvarlak masada yan yana oturma, zarla seçilen torbada geriye dönük olasılık, sıradaki kartların yeri,
// seçilen ekipte en az bir kız, toplamı bilinen iki zarda bir sayının görünmesi (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-olasilik-zor-dort.js bütün dizilişleri, seçimleri ve atışları
// tek tek listeleyip uygun olanları sayar.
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

  const SEKIL = {
    "mat-10-sayma-olasilik-zor": [
      (v, f) => { const s = f.svg(310, 200); s.add(f.circle(155, 95, 50, "liq"), f.circle(155, 95, 50, "ln")); for (let i = 0; i < v.n; i++) { const t = (2 * Math.PI * i) / v.n - Math.PI / 2; s.add(f.circle(155 + 72 * Math.cos(t), 95 + 72 * Math.sin(t), 11, "thin")); } s.add(f.text(155, 99, L(f, v.n + " kişi", v.n + " people", v.n + " Personen"), { size: 12 }), f.text(155, 192, L(f, "A ve B de masada", "A and B are among them", "A und B sind dabei"), { size: 11, cls: "mut" })); return s; },
      (v, f) => tablo(f, [[L(f, "torba", "bag", "Beutel"), L(f, "seçilme", "chosen if", "gewählt bei"), L(f, "kırmızı", "red", "rot"), L(f, "toplam", "total", "gesamt")], ["A", L(f, "zar ≤ ", "die ≤ ", "Würfel ≤ ") + v.a, v.rA, v.tA], ["B", L(f, "zar > ", "die > ", "Würfel > ") + v.a, v.rB, v.tB]]),
      (v, f) => { const s = f.svg(310, 110); for (let i = 0; i < v.n; i++) s.add(f.rect(20 + i * (270 / v.n), 30, 270 / v.n - 6, 46, "liq")); s.add(f.text(155, 100, L(f, v.n + " farklı kart rastgele dizilir", v.n + " different cards in a random row", v.n + " verschiedene Karten zufällig gereiht"), { size: 11, cls: "mut" })); return s; },
      (v, f) => kutu(f, [v.n + L(f, " erkek, ", " boys, ", " Jungen, ") + v.m + L(f, " kız", " girls", " Mädchen"), L(f, "rastgele 3 kişilik ekip", "random team of 3", "zufälliges Dreierteam")]),
      (v, f) => kutu(f, [L(f, "iki zar atıldı", "two dice rolled", "zwei Würfel geworfen"), L(f, "toplam = ", "sum = ", "Summe = ") + v.S]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  add({
    id: "mat-10-sayma-olasilik-zor", topic: "mat-olasilik", level: 3, kesir: true,
    ...K({ n: { min: 5, max: 10 }, x: "2 / (n - 1)", d1: "1 / (n - 1)", d2: "2 / n", d3: "1 / n", d4: "3 / (n - 1)" }, [],
      T("Aralarında A ve B'nin de bulunduğu {n} kişi şekildeki yuvarlak masaya rastgele oturuyor. A ile B'nin yan yana oturma olasılığı kaçtır?",
        "{n} people, among them A and B, sit at random around the round table in the figure. What is the probability that A and B sit next to each other?",
        "{n} Personen, darunter A und B, setzen sich zufällig an den runden Tisch der Abbildung. Wie groß ist die Wahrscheinlichkeit, dass A und B nebeneinander sitzen?"),
      S(["A'nın yeri sabit düşünülür; B için kalan {=n-1} yer eşit olasılıklıdır.", "Bunlardan 2 yer A'nın yanındadır.", "Olasılık 2/{=n-1} = {x:k}."],
        ["Fix A's seat; the remaining {=n-1} seats are equally likely for B.", "Two of them are next to A.", "Probability 2/{=n-1} = {x:k}."],
        ["Denke A's Platz fest; für B sind die übrigen {=n-1} Plätze gleich wahrscheinlich.", "Zwei davon liegen neben A.", "Wahrscheinlichkeit 2/{=n-1} = {x:k}."])),
    // Kurgular: yuvarlak masada iki kişinin yan yana oturması, zarla seçilen torbada kırmızıya göre torba, sırada iki kartın uçlarda olması, ekipte en az bir kız, toplamı bilinen iki zarda bir sayının görünmesi
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, tA: { min: 2, max: 4 }, rA: { min: 1, max: 4 }, tB: { min: 2, max: 4 }, rB: { min: 1, max: 4 }, Pay: "a * rA * tB", Pd: "a * rA * tB + (6 - a) * rB * tA", x: "a * rA * tB / (a * rA * tB + (6 - a) * rB * tA)", d1: "rA / tA", d2: "a / 6", d3: "(6 - a) * rB * tA / (a * rA * tB + (6 - a) * rB * tA)", d4: "rA / (rA + rB)" }, ["rA <= tA", "rB <= tB", "a * rA * tB + (6 - a) * rB * tA <= 98"],
        T("Bir zar atılıyor ve tablodaki kurala göre bir torba seçilip içinden bir bilye çekiliyor. Çekilen bilye kırmızı olduğuna göre A torbasından çekilmiş olma olasılığı kaçtır?",
          "A die is rolled, a bag is chosen by the rule in the table and a marble is drawn from it. Given that the marble is red, what is the probability that it came from bag A?",
          "Ein Würfel wird geworfen, nach der Regel der Tabelle ein Beutel gewählt und daraus eine Murmel gezogen. Die Murmel ist rot. Wie groß ist die Wahrscheinlichkeit, dass sie aus Beutel A stammt?"),
        S(["P(A ve kırmızı) = ({a}/6) · ({rA}/{tA}), P(B ve kırmızı) = ({=6-a}/6) · ({rB}/{tB}).", "Ortak paydaya getirilince oran {Pay} : {=Pd-Pay} olur.", "P(A | kırmızı) = {Pay}/{Pd} = {x:k}."],
          ["P(A and red) = ({a}/6) · ({rA}/{tA}), P(B and red) = ({=6-a}/6) · ({rB}/{tB}).", "Over a common denominator the ratio is {Pay} : {=Pd-Pay}.", "P(A | red) = {Pay}/{Pd} = {x:k}."],
          ["P(A und rot) = ({a}/6) · ({rA}/{tA}), P(B und rot) = ({=6-a}/6) · ({rB}/{tB}).", "Mit gemeinsamem Nenner ist das Verhältnis {Pay} : {=Pd-Pay}.", "P(A | rot) = {Pay}/{Pd} = {x:k}."])),
      K({ n: { min: 4, max: 9 }, x: "1 / (n * (n - 1))", d1: "1 / n", d2: "2 / (n * (n - 1))", d3: "1 / (n * n)", d4: "1 / (n - 1)" }, [],
        T("Aralarında A ve B kartlarının da bulunduğu {n} farklı kart şekildeki gibi rastgele yan yana diziliyor. A kartının en başta, B kartının en sonda olma olasılığı kaçtır?",
          "{n} different cards, among them A and B, are laid in a random row as in the figure. What is the probability that A is first and B is last?",
          "{n} verschiedene Karten, darunter A und B, werden wie in der Abbildung zufällig gereiht. Wie groß ist die Wahrscheinlichkeit, dass A ganz vorn und B ganz hinten liegt?"),
        S(["A'nın en başta olma olasılığı 1/{n}.", "A baştayken B'nin kalan {=n-1} yerden en sonda olma olasılığı 1/{=n-1}.", "Olasılık 1/{n} · 1/{=n-1} = {x:k}."],
          ["A is first with probability 1/{n}.", "Given that, B is last among the remaining {=n-1} places with probability 1/{=n-1}.", "Probability 1/{n} · 1/{=n-1} = {x:k}."],
          ["A liegt vorn mit Wahrscheinlichkeit 1/{n}.", "Dann liegt B von den übrigen {=n-1} Plätzen hinten mit Wahrscheinlichkeit 1/{=n-1}.", "Wahrscheinlichkeit 1/{n} · 1/{=n-1} = {x:k}."])),
      K({ n: { min: 3, max: 6 }, m: { min: 1, max: 4 }, T: "n + m", x: "1 - n * (n - 1) * (n - 2) / (T * (T - 1) * (T - 2))", d1: "n * (n - 1) * (n - 2) / (T * (T - 1) * (T - 2))", d2: "m / T", d3: "1 - n * (n - 1) / (T * (T - 1))", d4: "3 * m / (T * (T - 1))" }, ["T <= 8"],
        T("{n} erkek ve {m} kız öğrenci arasından rastgele 3 kişilik bir ekip seçiliyor. Ekipte en az bir kız öğrenci bulunma olasılığı kaçtır?",
          "A team of 3 is chosen at random from {n} boys and {m} girls. What is the probability that the team has at least one girl?",
          "Aus {n} Jungen und {m} Mädchen wird zufällig ein Dreierteam gewählt. Wie groß ist die Wahrscheinlichkeit, dass mindestens ein Mädchen dabei ist?"),
        S(["Tümleyen olay: ekipte hiç kız yok, yani 3 kişinin hepsi erkek.", "Hepsi erkek: ({n} · {=n-1} · {=n-2}) / ({T} · {=T-1} · {=T-2}).", "Olasılık 1 − bu değer = {x:k}."],
          ["Complement: no girl, so all 3 are boys.", "All boys: ({n} · {=n-1} · {=n-2}) / ({T} · {=T-1} · {=T-2}).", "Probability 1 − that value = {x:k}."],
          ["Gegenereignis: kein Mädchen, also drei Jungen.", "Nur Jungen: ({n} · {=n-1} · {=n-2}) / ({T} · {=T-1} · {=T-2}).", "Wahrscheinlichkeit 1 − dieser Wert = {x:k}."])),
      K({ ii: { min: 1, max: 10 }, S: "pick(ii, 7, 8, 8, 9, 9, 10, 10, 6, 6, 5)", vv: "pick(ii, 3, 2, 4, 3, 5, 4, 5, 2, 3, 1)", x: "pick(ii, 2, 2, 1, 2, 2, 2, 1, 2, 1, 2) / pick(ii, 6, 5, 5, 4, 4, 3, 3, 5, 5, 4)", d1: "1 / 6", d2: "11 / 36", d3: "pick(ii, 2, 2, 1, 2, 2, 2, 1, 2, 1, 2) / 36", d4: "1 / pick(ii, 6, 5, 5, 4, 4, 3, 3, 5, 5, 4)" }, ["x != 1 / pick(ii, 6, 5, 5, 4, 4, 3, 3, 5, 5, 4)"],
        T("İki zar atılıyor ve üst yüzlerdeki sayıların toplamının {S} olduğu biliniyor. Zarlardan en az birinin {vv} gelmiş olma olasılığı kaçtır?",
          "Two dice are rolled and the sum of the top faces is known to be {S}. What is the probability that at least one die shows {vv}?",
          "Zwei Würfel werden geworfen; die Augensumme ist bekanntlich {S}. Wie groß ist die Wahrscheinlichkeit, dass mindestens ein Würfel {vv} zeigt?"),
        S(["Toplamı {S} olan sıralı ikililer koşullu örnek uzaydır.", "Bunlar içinde {vv} içerenler sayılır.", "Olasılık {x:k}."],
          ["The ordered pairs with sum {S} form the reduced sample space.", "Count those containing {vv}.", "Probability {x:k}."],
          ["Die geordneten Paare mit Summe {S} bilden den eingeschränkten Ergebnisraum.", "Zähle die Paare mit {vv}.", "Wahrscheinlichkeit {x:k}."])),
    ],
  });
})();
