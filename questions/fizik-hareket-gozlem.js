// FİZİK · Hareket kavramları, 2. tur — Maarif 2026, 9. sınıf (FİZ.9.2.6 hareketin temel kavramları, FİZ.9.2.7 hareket türleri):
//   1) çoklu pozlamalı fotoğraf: oyuncak arabanın iki kare arasındaki ortalama sürati (şekilli + tablolu, mc),
//   2) havuzda boy yüzen yüzücü: ilk boy ile tüm hareket arasında yol, yer değiştirme, ortalama sürat ve hız (changes),
//   3) çember biçimli koşu yolunda ortalama hız / ortalama sürat (şekilli, mc),
//   4) yörünge (doğrusal / eğrisel) ve sürat (sabit / değişen) sınıflaması (statements).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "hareket", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // ---------- 1) Çoklu pozlamalı fotoğraf (FİZ.9.2.6) ----------
  // Ortalama sürat = iki kare arasındaki yol / (aralık sayısı · Δt). Kare sayısı ile aralık sayısı karıştırılır (çit direği hatası).
  // Araba hep aynı yönde gittiği için yol = konum farkı.
  add({
    id: "fiz9-hareket-coklu-pozlama-ortalama-surat", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      dt: { values: [0.1, 0.2, 0.5] }, x0: { values: [0, 2, 4, 5] },
      d1: { min: 4, max: 14 }, d2: { min: 4, max: 14 }, d3: { min: 4, max: 14 }, d4: { min: 4, max: 14 }, d5: { min: 4, max: 14 },
      X1: "x0", X2: "x0 + d1", X3: "x0 + d1 + d2", X4: "x0 + d1 + d2 + d3", X5: "x0 + d1 + d2 + d3 + d4", X6: "x0 + d1 + d2 + d3 + d4 + d5",
      p1: { min: 1, max: 4 }, p2: { min: "p1 + 2", max: 6 },
      Xa: "pick(p1, X1, X2, X3, X4, X5, X6)", Xb: "pick(p2, X1, X2, X3, X4, X5, X6)",
      n: "p2 - p1", A: "(Xb - Xa) / 100 / (n * dt)",
      e1: "A * n", e2: "(Xb - Xa) / 100 / ((n + 1) * dt)", e3: "Xb / 100 / (n * dt)", e4: "100 * A",
    },
    where: ["X6 <= 80", isInt("100 * A"), "abs(d1 - d5) >= 3", ...distinct(["A", "e1", "e2", "e3", "e4"], 2)],
    answer: "A", decimals: 2, unit: "m/s",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Düz bir pistte hareket eden oyuncak bir araba, yanına konmuş bir metre cetveliyle birlikte karanlık bir odada fotoğraflanıyor. Fotoğraf makinesinin flaşı her {dt} saniyede bir çakıyor ve aynı kareye arabanın ardışık konumları düşüyor. Şekilde ve tabloda arabanın ön ucunun 1'den 6'ya kadar numaralanan çakmalardaki konumları verilmiştir. Araba hep aynı yönde gittiğine göre {p1} ve {p2} numaralı çakmalar arasındaki ortalama sürati kaç m/s'dir?",
      "A toy car moving along a straight track is photographed in a dark room next to a metre stick. The camera flash fires every {dt} s and the successive positions of the car fall on the same frame. The figure and the table give the position of the front of the car at the flashes numbered 1 to 6. The car always moves in the same direction. What is its average speed, in m/s, between flashes {p1} and {p2}?",
      "Ein Spielzeugauto, das auf einer geraden Bahn fährt, wird in einem dunklen Raum neben einem Meterstab fotografiert. Der Blitz leuchtet alle {dt} s auf, und die aufeinanderfolgenden Positionen des Autos landen auf demselben Bild. Abbildung und Tabelle zeigen die Position der Vorderkante des Autos bei den Blitzen 1 bis 6. Das Auto fährt immer in dieselbe Richtung. Wie groß ist sein Durchschnittstempo in m/s zwischen Blitz {p1} und Blitz {p2}?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 150);
      const X = (c) => 18 + c * 3.5, y0 = 46;
      s.add(f.rect(X(0), y0, 280, 10, "obj"));
      for (let c = 0; c <= 80; c += 5) s.add(f.line(X(c), y0, X(c), y0 + (c % 10 === 0 ? 7 : 4), "thin"));
      for (let c = 0; c <= 80; c += 20) s.add(f.text(X(c), y0 + 18, f.n(c), { cls: "mut", size: 9 }));
      s.add(f.text(X(70), y0 + 18, "(cm)", { cls: "mut", size: 9 }));
      const P = [v.X1, v.X2, v.X3, v.X4, v.X5, v.X6];
      P.forEach((p, i) => s.add(f.line(X(p), y0 - 16, X(p), y0, "acc"), f.dot(X(p), y0 - 18, 3), f.text(X(p), y0 - 29, String(i + 1), { size: 10, cls: i + 1 === v.p1 || i + 1 === v.p2 ? "b" : "mut" })));
      s.add(f.table(5, 86, [70, 40, 40, 40, 40, 40, 40], 26, [
        [f.t({ tr: "Çakma", en: "Flash", de: "Blitz" }), "1", "2", "3", "4", "5", "6"],
        ["x (cm)", ...P.map((p) => f.n(p))],
      ]));
      return s;
    },
  });

  // ---------- 2) Havuzda boy yüzen yüzücü (FİZ.9.2.6) ----------
  // İlk boy (önce) ile hareketin tamamı (sonra): yol artar; 2 boyda yer değiştirme 0'a iner, 3 boyda aynı kalır;
  // ortalama sürat sonraki boyların sürati ve dönüş süresine göre artabilir, azalabilir ya da değişmeyebilir.
  add({
    id: "fiz9-hareket-havuz-boy-yuzucu-degisim", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      L: { values: [25, 50] }, n: { values: [2, 3] }, m: { values: [1, 2, 3] },
      v1: { values: [1, 1.25, 1.5, 2] }, v2: { values: [1, 1.25, 1.5, 2] }, v3: { values: [1, 1.25, 1.5, 2] },
      tw: { values: [0, 2, 4] },
      Tn: "L / v1 + tw + L / v2 + if(n == 3, tw + L / v3, 0)",
      oa: "n * L / Tn",
    },
    where: [
      "if(m == 1, oa > v1 + 0.01, if(m == 2, oa < v1 - 0.01, abs(oa - v1) < 0.000001))",
      "n == 3 or v3 == v1",
    ],
    changes: [
      { label: T("Yer değiştirmenin büyüklüğü", "Magnitude of the displacement", "Betrag der Verschiebung"), before: "L", after: "if(n == 2, 0, L)" },
      { label: T("Ortalama sürat", "Average speed", "Durchschnittstempo"), before: "v1", after: "oa" },
      { label: T("Ortalama hızın büyüklüğü", "Magnitude of the average velocity", "Betrag der mittleren Geschwindigkeit"), before: "v1", after: "if(n == 2, 0, L / Tn)" },
    ],
    text: T(
      "Bir yüzücü, uzunluğu {L} m olan bir havuzun bir ucundan karşı ucuna {v1} m/s sabit süratle yüzüyor (1. boy). Duvara dokunup geri dönerken {if:tw == 0|zaman kaybetmiyor|her dönüşte {tw} s harcıyor}. 2. boyu {v2} m/s sabit süratle yüzüyor{if:n == 3|; 3. boyu ise {v3} m/s sabit süratle yüzüp havuzun karşı ucunda duruyor|, başladığı uçta duruyor}. Yalnız 1. boy için hesaplanan değerlerle karşılaştırıldığında, hareketin tamamı ({n} boy) için hesaplanan aşağıdaki büyüklükler nasıl değişir?",
      "A swimmer swims from one end of a {L} m pool to the other at a constant {v1} m/s (length 1). When touching the wall and turning, {if:tw == 0|she loses no time|she spends {tw} s at each turn}. She swims length 2 at a constant {v2} m/s{if:n == 3|; she swims length 3 at a constant {v3} m/s and stops at the far end|, and stops at the end where she started}. Compared with the values for length 1 alone, how do the following quantities for the whole motion ({n} lengths) change?",
      "Eine Schwimmerin schwimmt in einem {L}-m-Becken mit konstant {v1} m/s von einem Ende zum anderen (Bahn 1). Beim Anschlagen und Wenden {if:tw == 0|verliert sie keine Zeit|braucht sie jeweils {tw} s}. Bahn 2 schwimmt sie mit konstant {v2} m/s{if:n == 3|; Bahn 3 mit konstant {v3} m/s, dann hält sie am gegenüberliegenden Ende|, dann hält sie an dem Ende, an dem sie gestartet ist}. Wie ändern sich die folgenden Größen für die ganze Bewegung ({n} Bahnen) im Vergleich zu den Werten nur für Bahn 1?",
    ),
  });

  // ---------- 3) Çember biçimli koşu yolu (şekilli, FİZ.9.2.6) ----------
  // π = 3. k: 1/6, 1/2, 5/6, 3/2, 7/6 tur → yay = 6·r·f; kiriş (yer değiştirme) = r, 2r, r, 2r, r.
  add({
    id: "fiz9-hareket-cember-yol-ortalama-hiz-surat", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      r: { values: [30, 40, 45, 60, 75, 90] }, k: { min: 1, max: 5 }, tdk: { values: [1, 2, 3, 4, 5] }, q: { values: [1, 2] },
      fr: "pick(k, 1/6, 1/2, 5/6, 3/2, 7/6)",
      ch: "pick(k, r, 2 * r, r, 2 * r, r)", arc: "6 * r * fr", t: "60 * tdk",
      A: "if(q == 1, ch, arc) / t",
      e1: "if(q == 1, arc, ch) / t",
      e2: "if(q == 1, if(ch == r, 2 * r, r), 6 * r) / t",
      e3: "60 * A", e4: "60 * e1",
    },
    where: [isInt("100 * A"), "A <= 8", ...distinct(["A", "e1", "e2", "e3", "e4"], 2)],
    answer: "A", decimals: 2, unit: "m/s",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Bir parktaki çember biçimli koşu yolunun yarıçapı {r} m'dir. Bir koşucu A noktasından başlayıp yol boyunca şekilde gösterilen yönde koşuyor ve {if:k > 3|1 tam turu bitirdikten sonra |}çemberin {if:k == 1 or k == 5|altıda birini|{if:k == 3|altıda beşini|yarısını}}{if:k > 3| daha|} koşarak B noktasında duruyor. Bu hareket {tdk} dakika sürdüğüne göre koşucunun A'dan B'ye {if:q == 1|ortalama hızının büyüklüğü|ortalama sürati} kaç m/s'dir? (π = 3 alınız.)",
      "A circular running path in a park has a radius of {r} m. A runner starts at point A, runs along the path in the direction shown and, {if:k > 3|after completing 1 full lap, |}runs {if:k == 1 or k == 5|one sixth|{if:k == 3|five sixths|half}} of the circle{if:k > 3| more|} and stops at point B. The motion takes {tdk} min. What is the runner's {if:q == 1|magnitude of average velocity|average speed} from A to B, in m/s? (Take π = 3.)",
      "Ein kreisförmiger Laufweg in einem Park hat den Radius {r} m. Ein Läufer startet im Punkt A, läuft in der gezeigten Richtung und hält, {if:k > 3|nachdem er 1 volle Runde beendet hat, |}nach {if:k == 1 or k == 5|einem Sechstel|{if:k == 3|fünf Sechsteln|der Hälfte}} des Kreises{if:k > 3| zusätzlich|} im Punkt B an. Die Bewegung dauert {tdk} min. Wie groß ist {if:q == 1|der Betrag seiner mittleren Geschwindigkeit|sein Durchschnittstempo} von A nach B in m/s? (Nimm π = 3.)",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 200);
      const cx = 150, cy = 100, R = 72;
      const angB = 2 * Math.PI * v.fr;
      const P = (a, rr = R) => [cx + rr * Math.cos(a), cy - rr * Math.sin(a)];
      s.add(f.circle(cx, cy, R, "ghost"), f.dot(cx, cy, 2.5), f.text(cx - 8, cy + 10, "O", { cls: "mut", size: 11 }));
      const A = P(0), B = P(angB);
      s.add(f.line(cx, cy, cx, cy + R, "thin"), f.text(cx + 6, cy + R / 2, "r = " + f.$("r") + " m", { cls: "mut", size: 11, a: "start" }));
      const pts = [];
      for (let a = 0; a <= 0.55; a += 0.05) pts.push(P(a, R + 12));
      s.add(f.polyline(pts, "acc"), f.arrow(pts[pts.length - 2][0], pts[pts.length - 2][1], pts[pts.length - 1][0], pts[pts.length - 1][1], "acc", 8));
      s.add(f.dot(A[0], A[1], 4), f.text(A[0] + 10, A[1] + 14, "A", { cls: "b", a: "start" }));
      s.add(f.dot(B[0], B[1], 4), f.text(B[0] + 14 * Math.cos(angB), B[1] - 14 * Math.sin(angB), "B", { cls: "b" }));
      return s;
    },
  });

  // ---------- 4) Yörünge ve sürata göre hareket sınıflaması (FİZ.9.2.7) ----------
  // Y: 1 doğrusal, 2 eğrisel; S: 1 sürat sabit, 2 sürat değişiyor. Yanlış yargıda o = 1 → yörünge, o = 2 → sürat ters söylenir.
  const ORN = {
    tr: ["Düz bir rayda sabit süratle ilerleyen metro treninin hareketi",
      "Kırmızı ışıkta bekleyen bir otomobilin yeşil ışık yanınca düz yolda hızlanması",
      "Duvar saatinin akrebinin ucunun hareketi",
      "Sabit süratle dönen bir dönme dolaptaki kabinin hareketi",
      "Potaya atılan bir basketbol topunun havadaki hareketi",
      "U biçimli bir rampada inip çıkan bir kaykaycının hareketi",
      "Atıştan önce gittikçe hızlanarak döndürülen çekiç atma topunun hareketi",
      "Bir balkondan serbest bırakılan taşın düşüşü"],
    en: ["The motion of a metro train moving at constant speed along a straight track",
      "A car that was waiting at a red light speeding up along a straight road when the light turns green",
      "The motion of the tip of the hour hand of a wall clock",
      "The motion of a cabin on a Ferris wheel turning at constant speed",
      "The motion of a basketball through the air after it is thrown at the hoop",
      "The motion of a skateboarder rolling down and up a U-shaped ramp",
      "The motion of a hammer-throw ball that is swung round faster and faster before the throw",
      "The fall of a stone dropped from a balcony"],
    de: ["Die Bewegung einer U-Bahn, die mit konstantem Tempo auf einem geraden Gleis fährt",
      "Ein Auto, das an einer roten Ampel gewartet hat und bei Grün auf einer geraden Straße beschleunigt",
      "Die Bewegung der Spitze des Stundenzeigers einer Wanduhr",
      "Die Bewegung einer Gondel an einem Riesenrad, das sich mit konstantem Tempo dreht",
      "Die Bewegung eines Basketballs in der Luft, nachdem er auf den Korb geworfen wurde",
      "Die Bewegung eines Skateboarders, der in einer U-förmigen Rampe hinab- und hinauffährt",
      "Die Bewegung einer Hammerwurfkugel, die vor dem Wurf immer schneller herumgeschleudert wird",
      "Der Fall eines Steins, der von einem Balkon losgelassen wird"],
  };
  const Ys = "1, 1, 2, 2, 2, 2, 2, 1", Ss = "1, 2, 1, 1, 2, 2, 2, 2";
  const yorStmt = (j) => ({
    text: T(
      `${sel("e" + j, ORN.tr)}, {if:yc${j} == 1|doğrusal|eğrisel} yörüngeli ve {if:sc${j} == 1|süratin sabit kaldığı|süratin değiştiği} bir harekettir.`,
      `${sel("e" + j, ORN.en)} is a motion along a {if:yc${j} == 1|straight|curved} path {if:sc${j} == 1|at constant speed|with changing speed}.`,
      `${sel("e" + j, ORN.de)} ist eine Bewegung auf einer {if:yc${j} == 1|geraden|gekrümmten} Bahn {if:sc${j} == 1|mit konstantem Tempo|mit sich änderndem Tempo}.`),
    truth: `yc${j} == pick(e${j}, ${Ys}) and sc${j} == pick(e${j}, ${Ss})`,
  });
  const yv = {};
  for (const j of [1, 2, 3]) {
    yv["e" + j] = { min: 1, max: 8 }; yv["s" + j] = { values: [0, 1] }; yv["o" + j] = { values: [1, 2] };
  }
  for (const j of [1, 2, 3]) {
    yv["yc" + j] = `if(s${j} or o${j} == 2, pick(e${j}, ${Ys}), 3 - pick(e${j}, ${Ys}))`;
    yv["sc" + j] = `if(s${j} or o${j} == 1, pick(e${j}, ${Ss}), 3 - pick(e${j}, ${Ss}))`;
  }
  add({
    id: "fiz9-hareket-yorunge-surat-siniflama-yargi", level: 1,
    outcome: "FİZ.9.2.7", beceri: ["FBAB2"],
    vars: yv,
    where: ["e1 != e2", "e1 != e3", "e2 != e3"],
    statements: [yorStmt(1), yorStmt(2), yorStmt(3)],
    text: T(
      "Hareketler, izlenen yola (yörüngeye) göre doğrusal ya da eğrisel; sürate göre ise süratin sabit kaldığı ya da değiştiği hareketler olarak sınıflandırılabilir. Buna göre,",
      "Motions can be classified by their path as straight-line or curved, and by their speed as motions at constant speed or with changing speed. Accordingly,",
      "Bewegungen lassen sich nach ihrer Bahn in geradlinige und gekrümmte, nach ihrem Tempo in Bewegungen mit konstantem oder sich änderndem Tempo einteilen. Demnach:",
    ),
  });

  // ---------- adım adım çözümler ----------
  const YT = { tr: ["doğrusal", "eğrisel"], en: ["straight", "curved"], de: ["geradlinig", "gekrümmt"] };
  const ST = { tr: ["sürat sabit", "sürat değişiyor"], en: ["constant speed", "changing speed"], de: ["konstantes Tempo", "Tempo ändert sich"] };
  const yorLine = (l, j, word) => `${["I", "II", "III"][j - 1]}. ` +
    `{if:pick(e${j}, ${Ys}) == 1|${YT[l][0]}|${YT[l][1]}}, {if:pick(e${j}, ${Ss}) == 1|${ST[l][0]}|${ST[l][1]}} → ${word} {if:s${j}|${word === "yargı" ? "doğru" : word === "statement" ? "true" : "richtig"}|${word === "yargı" ? "yanlış" : word === "statement" ? "false" : "falsch"}}.`;
  QB.solve({
    "fiz9-hareket-coklu-pozlama-ortalama-surat": {
      tr: [
        "{p1}. çakmada x = {Xa} cm, {p2}. çakmada x = {Xb} cm. Araba hep aynı yönde gittiği için alınan yol {Xb} − {Xa} = {=Xb-Xa} cm = {=(Xb-Xa)/100} m.",
        "{p1}. ile {p2}. çakma arasında {n} aralık vardır (çakma sayısı {=n+1} değil, aralık sayısı {n}). Geçen süre {n} · {dt} = {=n*dt} s.",
        "Ortalama sürat = yol / süre = {=(Xb-Xa)/100} / {=n*dt} = {A} m/s.",
      ],
      en: [
        "At flash {p1}, x = {Xa} cm; at flash {p2}, x = {Xb} cm. The car always moves the same way, so the distance is {Xb} − {Xa} = {=Xb-Xa} cm = {=(Xb-Xa)/100} m.",
        "Between flashes {p1} and {p2} there are {n} intervals (not {=n+1}: count gaps, not flashes). Elapsed time {n} · {dt} = {=n*dt} s.",
        "Average speed = distance / time = {=(Xb-Xa)/100} / {=n*dt} = {A} m/s.",
      ],
      de: [
        "Bei Blitz {p1} ist x = {Xa} cm, bei Blitz {p2} ist x = {Xb} cm. Das Auto fährt immer in dieselbe Richtung, der Weg ist also {Xb} − {Xa} = {=Xb-Xa} cm = {=(Xb-Xa)/100} m.",
        "Zwischen Blitz {p1} und {p2} liegen {n} Abstände (nicht {=n+1}: Lücken zählen, nicht Blitze). Zeit {n} · {dt} = {=n*dt} s.",
        "Durchschnittstempo = Weg / Zeit = {=(Xb-Xa)/100} / {=n*dt} = {A} m/s.",
      ],
    },
    "fiz9-hareket-havuz-boy-yuzucu-degisim": {
      tr: [
        "Yalnız 1. boy: yol = yer değiştirme = {L} m, süre {L} / {v1} = {=L/v1:2} s; ortalama sürat = ortalama hızın büyüklüğü = {v1} m/s.",
        "Tamamı: yol = {n} · {L} = {=n*L} m (artar). Yüzücü {if:n == 2|başladığı uca döndüğü için yer değiştirme 0 olur (azalır)|karşı uçta durduğu için yer değiştirme yine {L} m'dir (değişmez)}.",
        "Toplam süre = {=L/v1:2} + {tw} + {=L/v2:2}{if:n == 3| + {tw} + {=L/v3:2}|} = {Tn:2} s. Ortalama sürat = {=n*L} / {Tn:2} ≈ {oa:2} m/s; {v1} m/s ile karşılaştırınca {if:oa > v1 + 0.000001|artar|{if:oa < v1 - 0.000001|azalır|değişmez}}.",
        "Ortalama hızın büyüklüğü = yer değiştirme / süre = {if:n == 2|0 (azalır)|{L} / {Tn:2} ≈ {=L/Tn:2} m/s, {v1} m/s'den küçük (azalır)}.",
      ],
      en: [
        "Length 1 only: distance = displacement = {L} m, time {L} / {v1} = {=L/v1:2} s; average speed = magnitude of average velocity = {v1} m/s.",
        "Whole motion: distance = {n} · {L} = {=n*L} m (increases). {if:n == 2|She ends where she started, so the displacement is 0 (decreases)|She ends at the far end, so the displacement is still {L} m (unchanged)}.",
        "Total time = {=L/v1:2} + {tw} + {=L/v2:2}{if:n == 3| + {tw} + {=L/v3:2}|} = {Tn:2} s. Average speed = {=n*L} / {Tn:2} ≈ {oa:2} m/s; compared with {v1} m/s it {if:oa > v1 + 0.000001|increases|{if:oa < v1 - 0.000001|decreases|is unchanged}}.",
        "Magnitude of average velocity = displacement / time = {if:n == 2|0 (decreases)|{L} / {Tn:2} ≈ {=L/Tn:2} m/s, less than {v1} m/s (decreases)}.",
      ],
      de: [
        "Nur Bahn 1: Weg = Verschiebung = {L} m, Zeit {L} / {v1} = {=L/v1:2} s; Durchschnittstempo = Betrag der mittleren Geschwindigkeit = {v1} m/s.",
        "Ganze Bewegung: Weg = {n} · {L} = {=n*L} m (nimmt zu). {if:n == 2|Sie endet am Startpunkt, die Verschiebung ist 0 (nimmt ab)|Sie endet am anderen Ende, die Verschiebung bleibt {L} m (unverändert)}.",
        "Gesamtzeit = {=L/v1:2} + {tw} + {=L/v2:2}{if:n == 3| + {tw} + {=L/v3:2}|} = {Tn:2} s. Durchschnittstempo = {=n*L} / {Tn:2} ≈ {oa:2} m/s; verglichen mit {v1} m/s {if:oa > v1 + 0.000001|nimmt es zu|{if:oa < v1 - 0.000001|nimmt es ab|bleibt es gleich}}.",
        "Betrag der mittleren Geschwindigkeit = Verschiebung / Zeit = {if:n == 2|0 (nimmt ab)|{L} / {Tn:2} ≈ {=L/Tn:2} m/s, kleiner als {v1} m/s (nimmt ab)}.",
      ],
    },
    "fiz9-hareket-cember-yol-ortalama-hiz-surat": {
      tr: [
        "Süre: {tdk} dk = {t} s. Koşucu toplam {=fr:3} tur koşmuştur; alınan yol = {=fr:3} · 2πr = {=fr:3} · 2 · 3 · {r} = {arc} m.",
        "Yer değiştirme A'dan B'ye çizilen doğru parçasıdır: {if:ch == r|A ile B arasındaki merkez açı 60° olduğundan OAB eşkenar üçgendir, AB = r = {r} m|A ile B çemberin karşılıklı noktalarıdır, AB = 2r = {ch} m}.",
        "{if:q == 1|Ortalama hızın büyüklüğü = yer değiştirme / süre = {ch} / {t} = {A} m/s.|Ortalama sürat = yol / süre = {arc} / {t} = {A} m/s.}",
      ],
      en: [
        "Time: {tdk} min = {t} s. The runner covers {=fr:3} laps; distance = {=fr:3} · 2πr = {=fr:3} · 2 · 3 · {r} = {arc} m.",
        "The displacement is the straight segment from A to B: {if:ch == r|the central angle is 60°, so OAB is equilateral and AB = r = {r} m|A and B are opposite points, AB = 2r = {ch} m}.",
        "{if:q == 1|Magnitude of average velocity = displacement / time = {ch} / {t} = {A} m/s.|Average speed = distance / time = {arc} / {t} = {A} m/s.}",
      ],
      de: [
        "Zeit: {tdk} min = {t} s. Der Läufer legt {=fr:3} Runden zurück; Weg = {=fr:3} · 2πr = {=fr:3} · 2 · 3 · {r} = {arc} m.",
        "Die Verschiebung ist die Strecke von A nach B: {if:ch == r|der Mittelpunktswinkel ist 60°, OAB ist gleichseitig, AB = r = {r} m|A und B liegen sich gegenüber, AB = 2r = {ch} m}.",
        "{if:q == 1|Betrag der mittleren Geschwindigkeit = Verschiebung / Zeit = {ch} / {t} = {A} m/s.|Durchschnittstempo = Weg / Zeit = {arc} / {t} = {A} m/s.}",
      ],
    },
    "fiz9-hareket-yorunge-surat-siniflama-yargi": {
      tr: ["Önce her örneğin yörüngesini (düz bir çizgi mi, eğri mi) ve süratinin sabit olup olmadığını belirleyelim. Bir yargının doğru olması için ikisinin de doğru söylenmesi gerekir.", ...[1, 2, 3].map((j) => yorLine("tr", j, "yargı"))],
      en: ["First decide for each example whether the path is a straight line or a curve and whether the speed is constant. A statement is true only if both parts are right.", ...[1, 2, 3].map((j) => yorLine("en", j, "statement"))],
      de: ["Bestimme zuerst für jedes Beispiel, ob die Bahn gerade oder gekrümmt ist und ob das Tempo konstant ist. Eine Aussage stimmt nur, wenn beide Teile stimmen.", ...[1, 2, 3].map((j) => yorLine("de", j, "Aussage"))],
    },
  });
})();
