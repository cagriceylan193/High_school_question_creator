// FİZİK · Newton'un hareket yasaları (11. sınıf, kolay) — aile-96 (#96): yatay düzlemde açılı (eğik) kuvvetle
// çekilen cisim ve hızın karesiyle artan hava direnci altında düşen cismin limit (son) hızı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile96.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const r1 = (x) => Math.round(x * 10) / 10;

  // Yatay zeminde kutu; sağ üst köşeden θ açısıyla F kuvveti (ip)
  const cekmeFig = (f, v, o) => {
    const s = f.svg(340, 200), yb = 150, bx = 90, bw = 86, bh = 52, a = Math.atan2(v.sn, v.cs);
    s.add(o.surt ? f.zemin("parke", 20, 320, yb) : f.zemin("buz", 20, 320, yb), f.box(bx, yb - bh, bw, bh, o.kutu || "m"));
    const px = bx + bw, py = yb - bh / 2, L = 120, ex = px + L * Math.cos(a), ey = py - L * Math.sin(a);
    s.add(f.arrow(px, py, ex, ey, "acc"), f.text(ex - 6, ey - 12, o.F || "F", { a: "end", cls: "b" }), f.dashed(px, py, px + 92, py));
    const R = 34; s.add(f.path(`M ${r1(px + R)} ${py} A ${R} ${R} 0 0 0 ${r1(px + R * Math.cos(a))} ${r1(py - R * Math.sin(a))}`, "thin"),
      f.text(px + R + 8, py - 12, "θ", { a: "start", cls: "mut" }));
    (o.sag || []).forEach((t, i) => s.add(f.text(16, 22 + 18 * i, t, { a: "start" })));
    return s;
  };
  // Düşen top (ya da paraşüt) + kuvvet okları
  const dusenFig = (f, o) => {
    const s = f.svg(340, 230), cx = 170, cy = 112;
    if (o.parasut) {
      s.add(f.path(`M ${cx - 56} ${cy - 40} Q ${cx} ${cy - 104} ${cx + 56} ${cy - 40} Z`, "obj"),
        f.line(cx - 56, cy - 40, cx - 6, cy + 4, "thin"), f.line(cx + 56, cy - 40, cx + 6, cy + 4, "thin"), f.kisi(cx, cy + 40, 40));
    } else s.add(f.circle(cx, cy, 24, "obj"), f.text(cx, cy, o.et || "m", { cls: "b", size: 13 }));
    const yU = o.parasut ? cy - 70 : cy - 26, yA = o.parasut ? cy + 44 : cy + 26;
    s.add(f.arrow(cx + (o.parasut ? 74 : 0), yU + (o.parasut ? 40 : 0), cx + (o.parasut ? 74 : 0), yU + (o.parasut ? 40 : 0) - 50, "acc"),
      f.text(cx + (o.parasut ? 82 : 10), yU + (o.parasut ? 40 : 0) - 44, o.fUst || "f = k·v²", { a: "start", cls: "b" }),
      f.arrow(cx, yA, cx, yA + 50, "acc"), f.text(cx + 10, yA + 42, "mg", { a: "start", cls: "b" }));
    if (o.v) s.add(f.arrow(cx - 96, cy - 30, cx - 96, cy + 30), f.text(cx - 96, cy - 44, o.v));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, (o.parasut ? 186 : 26) + 20 * i, t, { a: "end" })));
    return s;
  };
  const SIN = X((w) => w("sin 37° = 0,6; sin 53° = 0,8", "sin 37° = 0.6; sin 53° = 0.8", "sin 37° = 0,6; sin 53° = 0,8"));
  const aV = { sn: { values: [0.6, 0.8] }, cs: "sqrt(1 - sn * sn)", th: "if(sn < 0.7, 37, 53)" };

  // ---------- Aile "kuvvet-acili-cekme" (11 | kuvvet | kolay) ----------
  QB.add({
    id: "fiz11-kuvvet-acili-cekme-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
    aile: "kuvvet-acili-cekme",
    unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 sürtünmesiz ivme
        vars: Object.assign({ m: { values: [2, 4, 5] }, F: { values: [10, 20, 25, 30] } }, aV),
        where: ["F * sn < m * 10", tieYok("F * cs / m", 10)],
        answer: "F * cs / m",
        distractors: ["F / m", "F * sn / m", "F / (m * cs)", "F * cs * m / 10"],
        figure: (v, f) => cekmeFig(f, v, { kutu: v.m + " kg", F: "F = " + v.F + " N", sag: ["θ = " + v.th + "°"] }),
        text: X((w) => w("Sürtünmesi önemsiz yatay buz üzerinde duran {m} kg kütleli bir kızak, yatayla θ = {th}° açı yapan iple {F} N büyüklüğünde kuvvetle çekiliyor. Kızağın ivmesi kaç m/s²'dir? (" + SIN.tr + ")",
          "A {m} kg sled on frictionless horizontal ice is pulled by a rope at θ = {th}° to the horizontal with a force of {F} N. What is the sled's acceleration, in m/s²? (" + SIN.en + ")",
          "Ein Schlitten der Masse {m} kg auf reibungsfreiem waagerechtem Eis wird mit einem Seil unter θ = {th}° zur Waagerechten mit {F} N gezogen. Wie groß ist seine Beschleunigung in m/s²? (" + SIN.de + ")")),
        steps: X((w) => [
          w("Yalnız yatay bileşen hızlandırır: F_x = {F}·cos {th}° = {=F*cs:1} N.", "Only the horizontal component accelerates it: F_x = {F}·cos {th}° = {=F*cs:1} N.", "Nur die waagerechte Komponente beschleunigt: F_x = {F}·cos {th}° = {=F*cs:1} N."),
          w("a = F_x/m = {=F*cs:1}/{m} = {=F*cs/m:1} m/s².", "a = F_x/m = {=F*cs:1}/{m} = {=F*cs/m:1} m/s².", "a = F_x/m = {=F*cs:1}/{m} = {=F*cs/m:1} m/s².")]),
      },
      { // k2 zeminin tepki kuvveti
        vars: Object.assign({ m: { values: [4, 5, 8] }, F: { values: [10, 20, 25] } }, aV),
        where: ["m * 10 - F * sn > 5"],
        answer: "m * 10 - F * sn", unit: "N",
        distractors: ["m * 10", "m * 10 + F * sn", "m * 10 - F * cs", "F * sn"],
        figure: (v, f) => cekmeFig(f, v, { kutu: v.m + " kg", F: "F = " + v.F + " N", sag: ["θ = " + v.th + "°", "N = ?"] }),
        text: X((w) => w("Yatay zemindeki {m} kg kütleli bir valiz, sapından yatayla {th}° açı yapan {F} N büyüklüğünde kuvvetle çekiliyor; valiz zeminden kalkmıyor. Zeminin valize uyguladığı tepki kuvveti kaç N'dur? (g = 10 m/s²; " + SIN.tr + ")",
          "A {m} kg suitcase on a horizontal floor is pulled by its handle with a force of {F} N at {th}° to the horizontal; it does not leave the floor. What is the normal force of the floor on the suitcase, in N? (g = 10 m/s²; " + SIN.en + ")",
          "Ein Koffer der Masse {m} kg auf waagerechtem Boden wird am Griff mit {F} N unter {th}° zur Waagerechten gezogen; er hebt nicht ab. Wie groß ist die Normalkraft des Bodens auf den Koffer in N? (g = 10 m/s²; " + SIN.de + ")")),
        steps: X((w) => [
          w("Düşeyde denge: N + {F}·sin {th}° = m·g.", "Vertical balance: N + {F}·sin {th}° = m·g.", "Gleichgewicht senkrecht: N + {F}·sin {th}° = m·g."),
          w("N = {=m*10} − {=F*sn:1} = {=m*10-F*sn:1} N.", "N = {=m*10} − {=F*sn:1} = {=m*10-F*sn:1} N.", "N = {=m*10} − {=F*sn:1} = {=m*10-F*sn:1} N.")]),
      },
      { // k3 sabit hızda sürtünme katsayısı
        vars: Object.assign({ m: { values: [5, 8, 10] }, F: { values: [20, 25, 30, 40] } }, aV),
        where: ["m * 10 - F * sn > 10", "F * cs / (m * 10 - F * sn) > 0.15", tieYok("F * cs / (m * 10 - F * sn)", 100)],
        answer: "F * cs / (m * 10 - F * sn)", unit: "", decimals: 2,
        distractors: ["F * cs / (m * 10)", "F / (m * 10)", "F * cs / (m * 10 + F * sn)", "F * sn / (m * 10 - F * cs)"],
        figure: (v, f) => cekmeFig(f, v, { surt: true, kutu: v.m + " kg", F: "F = " + v.F + " N", sag: ["θ = " + v.th + "°", FC(f, "sabit hız", "constant speed", "konstante Geschw.")] }),
        text: X((w) => w("Yatay bir zeminde {m} kg kütleli bir kutu, yatayla {th}° açı yapan {F} N büyüklüğündeki kuvvetle çekildiğinde sabit hızla ilerliyor. Kutu ile zemin arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²; " + SIN.tr + ")",
          "A {m} kg box on a horizontal floor moves at constant speed when pulled with a force of {F} N at {th}° to the horizontal. What is the coefficient of kinetic friction between the box and the floor? (g = 10 m/s²; " + SIN.en + ")",
          "Eine Kiste der Masse {m} kg auf waagerechtem Boden bewegt sich mit konstanter Geschwindigkeit, wenn sie mit {F} N unter {th}° zur Waagerechten gezogen wird. Wie groß ist die Gleitreibungszahl zwischen Kiste und Boden? (g = 10 m/s²; " + SIN.de + ")")),
        steps: X((w) => [
          w("Sabit hız → yatayda denge: f_s = {F}·cos {th}° = {=F*cs:1} N. Tepki: N = {=m*10} − {=F*sn:1} = {=m*10-F*sn:1} N.", "Constant speed → horizontal balance: f_k = {F}·cos {th}° = {=F*cs:1} N. Normal force: N = {=m*10} − {=F*sn:1} = {=m*10-F*sn:1} N.", "Konstante Geschwindigkeit → waagerechtes Gleichgewicht: F_R = {F}·cos {th}° = {=F*cs:1} N. Normalkraft: N = {=m*10} − {=F*sn:1} = {=m*10-F*sn:1} N."),
          w("μ = f_s/N = {=F*cs/(m*10-F*sn):2}.", "μ = f_k/N = {=F*cs/(m*10-F*sn):2}.", "μ = F_R/N = {=F*cs/(m*10-F*sn):2}.")]),
      },
      { // k4 zeminden kesilme sınırı
        vars: Object.assign({ m: { values: [3, 4, 6, 12] } }, aV),
        answer: "m * 10 / sn", unit: "N",
        distractors: ["m * 10", "m * 10 / cs", "m * 10 * sn", "m * 10 * cs"],
        figure: (v, f) => cekmeFig(f, v, { kutu: v.m + " kg", F: "F = ?", sag: ["θ = " + v.th + "°"] }),
        text: X((w) => w("Yatay zeminde duran {m} kg kütleli bir sandık, yatayla {th}° açı yapan bir halatla çekiliyor. Halattaki kuvvet en az kaç N olursa sandık zeminden kesilir (zemine bastırmaz)? (g = 10 m/s²; " + SIN.tr + ")",
          "A {m} kg crate on a horizontal floor is pulled by a rope at {th}° to the horizontal. What is the smallest rope force, in N, at which the crate just leaves the floor (no longer presses on it)? (g = 10 m/s²; " + SIN.en + ")",
          "Eine Kiste der Masse {m} kg auf waagerechtem Boden wird mit einem Seil unter {th}° zur Waagerechten gezogen. Bei welcher kleinsten Seilkraft in N hebt die Kiste gerade vom Boden ab (drückt nicht mehr auf ihn)? (g = 10 m/s²; " + SIN.de + ")")),
        steps: X((w) => [
          w("Kesilme anında N = 0: F·sin {th}° = m·g = {=m*10} N.", "At the moment of lifting off N = 0: F·sin {th}° = m·g = {=m*10} N.", "Beim Abheben ist N = 0: F·sin {th}° = m·g = {=m*10} N."),
          w("F = {=m*10}/{sn} = {=m*10/sn:1} N.", "F = {=m*10}/{sn} = {=m*10/sn:1} N.", "F = {=m*10}/{sn} = {=m*10/sn:1} N.")]),
      },
      { // k5 duruştan alınan yol
        vars: Object.assign({ m: { values: [2, 4, 5] }, F: { values: [10, 20] }, t: { values: [2, 3, 4] } }, aV),
        where: ["F * sn < m * 10", tieYok("F * cs * t * t / (2 * m)", 10)],
        answer: "F * cs * t * t / (2 * m)", unit: "m",
        distractors: ["F * cs * t / m", "F * t * t / (2 * m)", "F * sn * t * t / (2 * m)", "F * cs * t * t / m"],
        figure: (v, f) => cekmeFig(f, v, { kutu: v.m + " kg", F: "F = " + v.F + " N", sag: ["θ = " + v.th + "°", "t = " + v.t + " s"] }),
        text: X((w) => w("Sürtünmesiz yatay bir yüzeyde durmakta olan {m} kg kütleli bir araba, yatayla {th}° açı yapan {F} N büyüklüğündeki sabit kuvvetle çekilmeye başlanıyor. Araba {t} saniyede kaç metre yol alır? (" + SIN.tr + ")",
          "A {m} kg cart at rest on a frictionless horizontal surface starts being pulled by a constant force of {F} N at {th}° to the horizontal. How far, in metres, does it travel in {t} seconds? (" + SIN.en + ")",
          "Ein ruhender Wagen der Masse {m} kg auf einer reibungsfreien waagerechten Fläche wird ab jetzt mit einer konstanten Kraft von {F} N unter {th}° zur Waagerechten gezogen. Welche Strecke in Metern legt er in {t} Sekunden zurück? (" + SIN.de + ")")),
        steps: X((w) => [
          w("a = {F}·cos {th}°/{m} = {=F*cs/m:2} m/s².", "a = {F}·cos {th}°/{m} = {=F*cs/m:2} m/s².", "a = {F}·cos {th}°/{m} = {=F*cs/m:2} m/s²."),
          w("x = ½·a·t² = ½·{=F*cs/m:2}·{t}² = {=F*cs*t*t/(2*m):1} m.", "x = ½·a·t² = ½·{=F*cs/m:2}·{t}² = {=F*cs*t*t/(2*m):1} m.", "x = ½·a·t² = ½·{=F*cs/m:2}·{t}² = {=F*cs*t*t/(2*m):1} m.")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-limit-hiz" (11 | kuvvet | kolay) ----------
  QB.add({
    id: "fiz11-kuvvet-limit-hiz-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
    aile: "kuvvet-limit-hiz",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 limit hız
        vars: { m: { values: [2, 5, 8] }, k: { values: [0.2, 0.5, 0.8] } },
        where: [tieYok("sqrt(10 * m / k)", 10)],
        answer: "sqrt(10 * m / k)",
        distractors: ["10 * m / k", "sqrt(m / k)", "sqrt(2 * 10 * m / k)", "sqrt(k / (10 * m))"],
        figure: (v, f) => dusenFig(f, { et: v.m + " kg", v: "v", sag: ["m = " + v.m + " kg", "k = " + f.n(v.k) + " kg/m"] }),
        text: X((w) => w("Havada düşen {m} kg kütleli bir cisme, hızının karesiyle orantılı f = k·v² büyüklüğünde hava direnci etki ediyor; k = {k} kg/m'dir. Cismin ulaşabileceği limit (en büyük) hız kaç m/s'dir? (g = 10 m/s²)",
          "A body of mass {m} kg falling through air experiences air resistance f = k·v², proportional to the square of its speed, with k = {k} kg/m. What is the terminal (maximum) speed it can reach, in m/s? (g = 10 m/s²)",
          "Auf einen fallenden Körper der Masse {m} kg wirkt ein Luftwiderstand f = k·v², proportional zum Quadrat der Geschwindigkeit, mit k = {k} kg/m. Wie groß ist die Grenzgeschwindigkeit (größte Geschwindigkeit) in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Limit hızda net kuvvet sıfır: k·v² = m·g = {=m*10} N.", "At terminal speed the net force is zero: k·v² = m·g = {=m*10} N.", "Bei Grenzgeschwindigkeit ist die Gesamtkraft null: k·v² = m·g = {=m*10} N."),
          w("v = √({=m*10}/{k}) = {=sqrt(10*m/k):1} m/s.", "v = √({=m*10}/{k}) = {=sqrt(10*m/k):1} m/s.", "v = √({=m*10}/{k}) = {=sqrt(10*m/k):1} m/s.")]),
      },
      { // k2 ara hızda ivme
        vars: { m: { values: [2, 4, 5] }, k: { values: [0.1, 0.2] }, v: { values: [5, 8, 10] } },
        where: ["k * v * v < m * 10 - 1", tieYok("10 - k * v * v / m", 10)],
        answer: "10 - k * v * v / m", unit: "m/s²",
        distractors: ["10", "k * v * v / m", "10 + k * v * v / m", "10 - k * v / m"],
        figure: (v, f) => dusenFig(f, { et: v.m + " kg", v: "v = " + v.v + " m/s", sag: ["m = " + v.m + " kg", "k = " + f.n(v.k) + " kg/m"] }),
        text: X((w) => w("Bir binanın tepesinden bırakılan {m} kg kütleli bir topa f = k·v² büyüklüğünde hava direnci etki ediyor (k = {k} kg/m). Topun hızı {v} m/s olduğu anda ivmesi kaç m/s²'dir? (g = 10 m/s²)",
          "A {m} kg ball dropped from the top of a building experiences air resistance f = k·v² (k = {k} kg/m). What is its acceleration, in m/s², at the instant its speed is {v} m/s? (g = 10 m/s²)",
          "Auf einen vom Dach eines Gebäudes fallen gelassenen Ball der Masse {m} kg wirkt der Luftwiderstand f = k·v² (k = {k} kg/m). Wie groß ist seine Beschleunigung in m/s² in dem Moment, in dem er {v} m/s schnell ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Hava direnci: f = {k}·{v}² = {=k*v*v:1} N; ağırlık {=m*10} N.", "Air resistance: f = {k}·{v}² = {=k*v*v:1} N; weight {=m*10} N.", "Luftwiderstand: f = {k}·{v}² = {=k*v*v:1} N; Gewicht {=m*10} N."),
          w("a = (m·g − f)/m = ({=m*10} − {=k*v*v:1})/{m} = {=10-k*v*v/m:1} m/s².", "a = (m·g − f)/m = ({=m*10} − {=k*v*v:1})/{m} = {=10-k*v*v/m:1} m/s².", "a = (m·g − f)/m = ({=m*10} − {=k*v*v:1})/{m} = {=10-k*v*v/m:1} m/s².")]),
      },
      { // k3 paraşütün k değeri
        vars: { m: { values: [60, 75, 90] }, vt: { values: [5, 6, 8] } },
        where: [tieYok("10 * m / (vt * vt)", 10)],
        answer: "10 * m / (vt * vt)", unit: "kg/m",
        distractors: ["10 * m / vt", "m / (vt * vt)", "vt * vt / (10 * m)", "10 * m * vt * vt / 100"],
        figure: (v, f) => dusenFig(f, { parasut: true, v: "v = " + v.vt + " m/s", sag: [FC(f, "toplam ", "total ", "gesamt ") + v.m + " kg", FC(f, "sabit hız", "constant speed", "konst. Geschw.")] }),
        text: X((w) => w("Paraşütüyle birlikte toplam kütlesi {m} kg olan bir paraşütçü, paraşüt açıldıktan bir süre sonra {vt} m/s'lik sabit hızla iniyor. Hava direnci f = k·v² biçiminde olduğuna göre k kaç kg/m'dir? (g = 10 m/s²)",
          "A parachutist whose total mass with the parachute is {m} kg descends at a constant {vt} m/s some time after the parachute opens. If the air resistance has the form f = k·v², what is k in kg/m? (g = 10 m/s²)",
          "Eine Fallschirmspringerin mit insgesamt {m} kg Masse (samt Schirm) sinkt einige Zeit nach dem Öffnen des Schirms mit konstant {vt} m/s. Der Luftwiderstand hat die Form f = k·v². Wie groß ist k in kg/m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sabit hız → k·v² = m·g = {=m*10} N.", "Constant speed → k·v² = m·g = {=m*10} N.", "Konstante Geschwindigkeit → k·v² = m·g = {=m*10} N."),
          w("k = {=m*10}/{vt}² = {=10*m/(vt*vt):1} kg/m.", "k = {=m*10}/{vt}² = {=10*m/(vt*vt):1} kg/m.", "k = {=m*10}/{vt}² = {=10*m/(vt*vt):1} kg/m.")]),
      },
      { // k4 aynı biçim, farklı kütle
        vars: { vt1: { values: [10, 20] }, m1: { values: [1, 2] }, m2: { values: [4, 8, 9, 18] } },
        where: ["m2 > m1", tieYok("vt1 * sqrt(m2 / m1)", 10)],
        answer: "vt1 * sqrt(m2 / m1)",
        distractors: ["vt1 * m2 / m1", "vt1 * sqrt(m1 / m2)", "vt1", "vt1 * m2 * m2 / (m1 * m1)"],
        figure: (v, f) => dusenFig(f, { et: "K", v: "v", sag: ["K: " + v.m1 + " kg → " + v.vt1 + " m/s", "L: " + v.m2 + " kg → ?"] }),
        text: X((w) => w("Biçimleri ve boyutları aynı olan K ve L toplarının kütleleri sırasıyla {m1} kg ve {m2} kg'dır; ikisine de f = k·v² biçiminde, aynı k değerli hava direnci etki ediyor. Yüksekten bırakılan K topunun limit hızı {vt1} m/s olduğuna göre L topunun limit hızı kaç m/s'dir?",
          "Balls K and L have the same shape and size, with masses {m1} kg and {m2} kg respectively; both experience air resistance f = k·v² with the same k. If ball K reaches a terminal speed of {vt1} m/s when dropped from a height, what is the terminal speed of ball L, in m/s?",
          "Die Bälle K und L haben gleiche Form und Größe und die Massen {m1} kg bzw. {m2} kg; auf beide wirkt ein Luftwiderstand f = k·v² mit demselben k. Ball K erreicht beim Fallen die Grenzgeschwindigkeit {vt1} m/s. Wie groß ist die Grenzgeschwindigkeit von Ball L in m/s?")),
        steps: X((w) => [
          w("Limit hız v = √(m·g/k) → v, √m ile orantılıdır.", "Terminal speed v = √(m·g/k) → v is proportional to √m.", "Grenzgeschwindigkeit v = √(m·g/k) → v ist proportional zu √m."),
          w("v_L = {vt1}·√({m2}/{m1}) = {=vt1*sqrt(m2/m1):1} m/s.", "v_L = {vt1}·√({m2}/{m1}) = {=vt1*sqrt(m2/m1):1} m/s.", "v_L = {vt1}·√({m2}/{m1}) = {=vt1*sqrt(m2/m1):1} m/s.")]),
      },
      { // k5 limit hızın bir kesrinde direnç
        vars: { m: { values: [2, 3, 5] }, vt: { values: [20, 30] }, v: { values: [5, 10, 15] } },
        where: ["v < vt", tieYok("10 * m * (v / vt) * (v / vt)", 10)],
        answer: "10 * m * (v / vt) * (v / vt)", unit: "N",
        distractors: ["10 * m * v / vt", "10 * m", "10 * m * (1 - (v / vt) * (v / vt))", "10 * m * vt * vt / (v * v)"],
        figure: (v, f) => dusenFig(f, { et: v.m + " kg", v: "v = " + v.v + " m/s", fUst: "f = ?", sag: ["m = " + v.m + " kg", FC(f, "limit hız ", "terminal ", "Grenzgeschw. ") + v.vt + " m/s"] }),
        text: X((w) => w("Hava direnci f = k·v² biçiminde olan {m} kg kütleli bir cismin havadaki limit hızı {vt} m/s'dir. Cisim düşerken hızı {v} m/s olduğu anda cisme etki eden hava direnci kuvveti kaç N'dur? (g = 10 m/s²)",
          "A {m} kg body whose air resistance has the form f = k·v² has a terminal speed of {vt} m/s in air. While it falls, what is the air resistance force on it, in N, at the instant its speed is {v} m/s? (g = 10 m/s²)",
          "Ein Körper der Masse {m} kg mit dem Luftwiderstand f = k·v² hat in Luft die Grenzgeschwindigkeit {vt} m/s. Wie groß ist die Luftwiderstandskraft in N in dem Moment, in dem er beim Fallen {v} m/s schnell ist? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Limit hızda k·{vt}² = m·g = {=m*10} N.", "At terminal speed k·{vt}² = m·g = {=m*10} N.", "Bei Grenzgeschwindigkeit k·{vt}² = m·g = {=m*10} N."),
          w("f = m·g·({v}/{vt})² = {=10*m*(v/vt)*(v/vt):1} N.", "f = m·g·({v}/{vt})² = {=10*m*(v/vt)*(v/vt):1} N.", "f = m·g·({v}/{vt})² = {=10*m*(v/vt)*(v/vt):1} N.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
