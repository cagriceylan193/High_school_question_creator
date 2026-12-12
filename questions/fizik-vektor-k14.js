// FİZİK · vektör (Maarif 9) — K14 parti 14, aile-17 (2026-12-07): 3 kolay + 3 zor test kalıbı.
//   kolay: gidiş-dönüş yer değiştirme, bileşkenin alabileceği değer, dengede bilinmeyen kuvvet
//   zor:   bileşke yönü (kareli zemin), denge bozulunca net kuvvet, eğik kuvvetin bileşenleri + denge
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-vektor-k14.js) yeniden hesaplar.
// sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; tan37° = 3/4; tan53° = 4/3; g = 10 N/kg.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const D2R = Math.PI / 180;
  // kesikli uçlu ok (bilinmeyen kuvvet; uzunluğu ölçekli değildir)
  const dOk = (f, x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return f.dashed(x1, y1, x2, y2) + f.poly([[x2, y2], [x2 - 9 * Math.cos(a - 0.4), y2 - 9 * Math.sin(a - 0.4)], [x2 - 9 * Math.cos(a + 0.4), y2 - 9 * Math.sin(a + 0.4)]], "head");
  };

  // ---------- 1) fiz9-vektor-gidis-donus-yer-degistirme (kolay): aynı doğruda ileri-geri-ileri ----------
  // legs: işaretli parça uzunlukları [a, -b, c]; yatay ya da düşey (asansör) şerit; her parça kendi satırında/sütununda, ölçekli.
  const legFig = (f, o) => {
    const sg = o.ters ? -1 : 1, L = o.legs, pos = [0];
    L.forEach((d) => pos.push(pos[pos.length - 1] + sg * d));
    const mn = Math.min(...pos), mx = Math.max(...pos), E = mx - mn, et = (d) => f.n(Math.abs(d)) + " " + o.unit;
    const bas = FC(f, "başlangıç", "start", "Start");
    if (o.yay) { // tek eksen üzerinde dönüşümlü üst/alt yarım elips yaylar (yatay genişlik ölçekli)
      const s = f.svg(340, 170), k = 270 / E, px = (p) => 35 + (p - mn) * k, ya = 88, cy = [];
      s.add(f.line(15, ya, 330, ya, "thin"));
      L.forEach((d, i) => {
        const x1 = px(pos[i]), x2 = px(pos[i + 1]), up = i % 2 === 0 ? -1 : 1, rx = Math.abs(x2 - x1) / 2, ry = Math.min(rx * 0.55, 58), sw = x2 > x1 ? (up < 0 ? 1 : 0) : (up < 0 ? 0 : 1);
        s.add(f.path(`M ${x1} ${ya} A ${rx} ${ry} 0 0 ${sw} ${x2} ${ya}`, "acc"), f.poly([[x2, ya], [x2 - 4.5, ya + up * 9], [x2 + 4.5, ya + up * 9]], "acc-head"), f.dot(x1, ya, 2.5));
        s.add(f.text((x1 + x2) / 2, ya + up * (ry + 9) + (up > 0 ? 4 : 0), et(d), { halo: true }));
      });
      s.add(f.dot(px(0), ya, 3.5), f.text(px(0), ya + 14, bas, { cls: "mut", size: 10, halo: true }));
      s.add(f.simgeBuyuk(o.ikon, 300, 124, 0.7));
      return s;
    }
    if (!o.dikey) {
      const s = f.svg(340, 160), k = 240 / E, yb = 140, X0 = (q) => 50 + (q - mn) * k;
      L.forEach((d, i) => {
        const y = 40 + i * 32, xa = X0(pos[i]), xb = X0(pos[i + 1]);
        s.add(f.arrow(xa, y, xb, y, "acc"), f.dot(xa, y, 2.5), f.text((xa + xb) / 2, y - 11, et(d), { halo: true }));
        if (i > 0) s.add(f.dashed(xa, y - 32, xa, y));
      });
      s.add(f.dashed(X0(0), 40, X0(0), yb), f.line(20, yb, 330, yb, "thin"), f.dot(X0(0), yb, 3), f.text(X0(0), yb + 11, bas, { cls: "mut", size: 10, halo: true }));
      s.add(f.simgeBuyuk(o.ikon, o.ters ? X0(0) - 14 : 30, 24, 0.7));
      return s;
    }
    const s = f.svg(340, 200), k = 130 / E, py = (p) => 172 - (p - mn) * k;
    L.forEach((d, i) => {
      const x = 130 + i * 70;
      s.add(f.arrow(x, py(pos[i]), x, py(pos[i + 1]), "acc"), f.dot(x, py(pos[i]), 2.5), f.text(x + 8, (py(pos[i]) + py(pos[i + 1])) / 2, et(d), { a: "start", halo: true }));
      if (i > 0) s.add(f.dashed(x - 70, py(pos[i]), x, py(pos[i])));
    });
    s.add(f.dashed(40, py(0), 290, py(0)), f.dot(130, py(0), 3), f.text(290, py(0) - 9, bas, { a: "end", cls: "mut", size: 10, halo: true }));
    const top = Math.min(py(mn), py(mx)), bot = Math.max(py(mn), py(mx));
    s.add(f.rect(46, top - 12, 34, bot - top + 24, "thin", 2), f.simgeBuyuk(o.ikon, 63, o.ters ? top - 8 : bot + 4, 0.7));
    return s;
  };
  QB.add({
    id: "fiz9-vektor-gidis-donus-yer-degistirme", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "vektor-dogru-yol", outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    answer: "a - b + c", decimals: 0, unit: "m",
    where: ["b != c", "c != 2 * b", "b != 2 * c", "a != b"],
    distractors: ["a + b + c", "a + c", "a - b", "a + b - c"],
    steps: X((w) => [
      w("Başlangıçtan ilk hareketin yönü pozitif (+) alınır; ters yöndeki hareket negatiftir (−): +{a}, −{b}, +{c}. Yer değiştirme vektörel bir niceliktir, ters yönlü hareketler birbirini azaltır.",
        "Take the direction of the first motion from the start as positive (+); motion in the opposite direction is negative (−): +{a}, −{b}, +{c}. Displacement is a vector, so opposite motions partly cancel.",
        "Die Richtung der ersten Bewegung vom Start aus gilt als positiv (+); die entgegengesetzte Bewegung ist negativ (−): +{a}, −{b}, +{c}. Die Verschiebung ist ein Vektor, entgegengesetzte Bewegungen heben sich teilweise auf."),
      w("Yer değiştirme = {a} − {b} + {c} = {=a-b+c} {if:kurgu==5|cm|{if:kurgu==4|km|m}}. (Alınan yol ise {a} + {b} + {c} = {=a+b+c} {if:kurgu==5|cm|{if:kurgu==4|km|m}}'dir; yol ile yer değiştirme aynı şey değildir.)",
        "Displacement = {a} − {b} + {c} = {=a-b+c} {if:kurgu==5|cm|{if:kurgu==4|km|m}}. (The distance travelled is {a} + {b} + {c} = {=a+b+c} {if:kurgu==5|cm|{if:kurgu==4|km|m}}; distance and displacement are different things.)",
        "Verschiebung = {a} − {b} + {c} = {=a-b+c} {if:kurgu==5|cm|{if:kurgu==4|km|m}}. (Der zurückgelegte Weg beträgt {a} + {b} + {c} = {=a+b+c} {if:kurgu==5|cm|{if:kurgu==4|km|m}}; Weg und Verschiebung sind verschieden.)"),
    ]),
    scenarios: [
      { // k1 koşucu, düz pist (yatay)
        vars: { a: { values: [40, 60, 80, 100] }, b: { values: [20, 30, 40] }, c: { values: [10, 20, 30] } }, unit: "m",
        figure: (v, f) => legFig(f, { legs: [v.a, -v.b, v.c], unit: "m", ikon: "person" }),
        text: X((w) => w("Düz bir koşu pistinde bir sporcu, başlangıç çizgisinden ileri doğru {a} m koşuyor, sonra geri dönüp {b} m koşuyor ve yeniden ileri dönerek {c} m daha koşuyor (şekil). Sporcunun başlangıç çizgisine göre yer değiştirmesinin büyüklüğü kaç m'dir?",
          "On a straight running track an athlete runs {a} m forward from the starting line, turns back and runs {b} m, then turns forward again and runs another {c} m (figure). What is the magnitude of the athlete's displacement from the starting line, in m?",
          "Auf einer geraden Laufbahn läuft ein Sportler von der Startlinie aus {a} m vorwärts, kehrt um und läuft {b} m zurück, dann wieder {c} m vorwärts (Abbildung). Wie groß ist der Betrag der Verschiebung des Sportlers gegenüber der Startlinie, in m?")),
      },
      { // k2 asansör (düşey)
        vars: { a: { values: [12, 16, 20, 24] }, b: { values: [4, 6, 8] }, c: { values: [2, 5, 7] } }, unit: "m",
        figure: (v, f) => legFig(f, { legs: [v.a, -v.b, v.c], unit: "m", ikon: "lift", dikey: true }),
        text: X((w) => w("Bir gökdelenin asansörü zemin kattan kalkıp önce {a} m yukarı çıkıyor, sonra {b} m aşağı iniyor ve son olarak {c} m yukarı çıkıp duruyor (şekil). Asansörün zemin kata göre yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A skyscraper lift leaves the ground floor, first rises {a} m, then descends {b} m and finally rises {c} m before stopping (figure). What is the magnitude of the lift's displacement relative to the ground floor, in m?",
          "Der Aufzug eines Hochhauses fährt vom Erdgeschoss los, steigt zuerst {a} m, sinkt dann {b} m und steigt zuletzt noch {c} m, bevor er hält (Abbildung). Wie groß ist der Betrag der Verschiebung des Aufzugs gegenüber dem Erdgeschoss, in m?")),
      },
      { // k3 maden kuyusu kovası (düşey, ilk hareket aşağı)
        vars: { a: { values: [30, 40, 50, 60] }, b: { values: [10, 15, 20] }, c: { values: [5, 8, 12] } }, unit: "m",
        figure: (v, f) => legFig(f, { legs: [v.a, -v.b, v.c], unit: "m", ikon: "bucket", dikey: true, ters: true }),
        text: X((w) => w("Bir maden kuyusunda ağzın hizasından bırakılan kova önce {a} m aşağı iniyor, {b} m yukarı çekiliyor ve ardından {c} m daha aşağı indirilip bırakılıyor (şekil). Kovanın kuyu ağzına göre yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A bucket lowered from the mouth of a mine shaft first goes down {a} m, is pulled up {b} m and is then lowered another {c} m and left there (figure). What is the magnitude of the bucket's displacement relative to the shaft mouth, in m?",
          "Ein Eimer in einem Minenschacht wird vom Schachtrand aus zuerst {a} m abgelassen, dann {b} m hochgezogen und anschließend noch {c} m abgelassen und dort gelassen (Abbildung). Wie groß ist der Betrag der Verschiebung des Eimers gegenüber dem Schachtrand, in m?")),
      },
      { // k4 tren, hat (km)
        vars: { a: { values: [80, 120, 150, 200] }, b: { values: [30, 40, 50] }, c: { values: [20, 60, 70] } }, unit: "km",
        figure: (v, f) => legFig(f, { legs: [v.a, -v.b, v.c], unit: "km", ikon: "train", ters: true }),
        text: X((w) => w("Düz bir demiryolu hattında bir yolcu treni istasyondan çıkıp önce batıya doğru {a} km ilerliyor, bir sinyal arızası yüzünden {b} km geri manevra yapıyor ve ardından yeniden batıya doğru {c} km gidiyor (şekil). Trenin çıktığı istasyona göre yer değiştirmesinin büyüklüğü kaç km'dir?",
          "A passenger train leaves a station on a straight railway line and first travels {a} km west, reverses {b} km because of a signal fault, and then travels west another {c} km (figure). What is the magnitude of the train's displacement from the station it left, in km?",
          "Ein Personenzug fährt auf einer geraden Bahnstrecke vom Bahnhof los, legt zuerst {a} km zurück, setzt wegen einer Signalstörung {b} km zurück und fährt dann noch {c} km nach Westen (Abbildung). Wie groß ist der Betrag der Verschiebung des Zuges gegenüber dem Abfahrtsbahnhof, in km?")),
      },
      { // k5 robot süpürge, tek eksende yay şeklinde gösterim (cm)
        vars: { a: { values: [120, 150, 200, 250] }, b: { values: [40, 50, 60, 80] }, c: { values: [30, 70, 90] } }, unit: "cm",
        figure: (v, f) => legFig(f, { legs: [v.a, -v.b, v.c], unit: "cm", ikon: "robot", yay: true }),
        text: X((w) => w("Düz bir koridorda şarj istasyonundan ayrılan bir robot süpürge önce ileri doğru {a} cm gidiyor, bir engele takılıp {b} cm geri geliyor, sonra yeniden ileri yönde {c} cm gidip duruyor; hareket şekilde tek eksen üzerinde yaylarla gösterilmiştir. Robotun şarj istasyonuna göre yer değiştirmesinin büyüklüğü kaç cm'dir?",
          "A robot vacuum leaves its charging station in a straight corridor, first moves {a} cm forward, gets caught on an obstacle and comes back {b} cm, then moves {c} cm forward again and stops; the motion is shown as arcs along a single axis in the figure. What is the magnitude of the robot's displacement from the charging station, in cm?",
          "Ein Saugroboter verlässt in einem geraden Flur seine Ladestation, fährt zuerst {a} cm vorwärts, bleibt an einem Hindernis hängen und fährt {b} cm zurück, dann wieder {c} cm vorwärts und hält an; die Bewegung ist in der Abbildung als Bögen entlang einer Achse dargestellt. Wie groß ist der Betrag der Verschiebung des Roboters gegenüber der Ladestation, in cm?")),
      },
    ],
  });

  // ---------- 2) fiz9-vektor-bileske-olabilecek-deger (kolay): iki vektörün bileşkesi |a−b| ile a+b arasındadır ----------
  const tab = (sat) => (i) => "pick(p, " + sat.map((r) => r[i]).join(", ") + ")";
  const SAT = [[6, 10, 12, 2, 3, 18, 20], [8, 12, 15, 2, 3, 22, 24], [5, 9, 10, 1, 2, 16, 18], [9, 15, 18, 3, 4, 26, 30], [7, 11, 9, 1, 2, 20, 22], [10, 14, 20, 2, 3, 26, 28]];
  const ikiVek = (f, o) => {
    const s = f.svg(340, 160), k = 100 / Math.max(o.a, o.b), A = o.a * k, B = o.b * k;
    if (o.uc) { // uç uca: ilk yürüyüş sabit, ikinci yürüyüşün yönü bilinmiyor (kesikli)
      const ox = 70, oy = 116, t1 = -8 * D2R, t2 = -58 * D2R, p1 = [ox + A * Math.cos(t1), oy + A * Math.sin(t1)], p2 = [p1[0] + B * Math.cos(t2), p1[1] + B * Math.sin(t2)];
      s.add(f.arrow(ox, oy, p1[0], p1[1], "acc"), f.arrow(p1[0], p1[1], p2[0], p2[1], "acc"), f.dot(ox, oy, 3), f.dashed(ox, oy, p2[0], p2[1]));
      s.add(f.text(ox - 6, oy + 12, FC(f, "başlangıç", "start", "Start"), { cls: "mut", size: 10, halo: true, a: "end" }), f.text((ox + p1[0]) / 2, (oy + p1[1]) / 2 + 13, o.e1, { halo: true }),
        f.text(p1[0] + 12, (p1[1] + p2[1]) / 2 + 8, o.e2, { a: "start", halo: true }), f.text((ox + p2[0]) / 2 - 12, (oy + p2[1]) / 2 - 4, "d = ?", { a: "end", cls: "b", halo: true }));
      s.add(f.simgeBuyuk(o.ikon, 296, 124, 0.8), f.text(170, 150, FC(f, "ikinci yürüyüşün yönü bilinmiyor", "direction of the second leg unknown", "Richtung des zweiten Abschnitts unbekannt"), { cls: "mut", size: 10 }));
      return s;
    }
    if (o.mod === "nehir") { // nehir: iki kıyı, akıntı hızı kıyıya paralel, teknenin hızı eğik (yönü değiştirilebilir); a: tekne, b: akıntı
      const ox = 110, oy = 90, ang = 38 * D2R, yu = 30, ya = 126, A2 = A * 0.62;
      s.add(f.line(15, yu, 325, yu, "ln thick"), f.line(15, ya, 325, ya, "ln thick"));
      for (let x = 165; x < 320; x += 46) s.add(f.path(`M ${x} 112 q 6 -5 12 0 q 6 5 12 0`, "thin"));
      s.add(f.arrow(ox, oy, ox + B, oy, "acc"), f.arrow(ox, oy, ox + A2 * Math.cos(ang), oy - A2 * Math.sin(ang), "acc"), f.dot(ox, oy, 3));
      s.add(f.path(`M ${ox + 34} ${oy} A 34 34 0 0 0 ${ox + 34 * Math.cos(ang)} ${oy - 34 * Math.sin(ang)}`, "thin"), f.text(ox + 46, oy - 8, "θ", { cls: "mut", halo: true }));
      s.add(f.text(ox + B * 0.62 + 5, oy + 12, o.e2, { a: "start", halo: true }), f.text(ox + A2 * Math.cos(ang) + 6, oy - A2 * Math.sin(ang) + 2, o.e1, { a: "start", halo: true }));
      s.add(f.simgeBuyuk(o.ikon, 40, 74, 0.7), f.text(170, 150, FC(f, "teknenin yönü değiştirilebilir", "the boat's heading can be changed", "die Fahrtrichtung des Bootes ist veränderbar"), { cls: "mut", size: 10 }));
      return s;
    }
    if (o.mod === "yol") { // iki yol kavşağı: iki aracın hız vektörleri kavşağa doğru, yollar arası açı (θ) değişebilir
      const ox = 170, oy = 114, tA = 150 * D2R, tB = 30 * D2R, U = (t, r) => [ox + r * Math.cos(t), oy - r * Math.sin(t)];
      for (const t of [tA, tB]) s.add(f.line(U(t, 118)[0], U(t, 118)[1], U(t + Math.PI, 46)[0], U(t + Math.PI, 46)[1], "thin"));
      const pa = U(tA, 26 + A * 0.8), pb = U(tB, 26 + B * 0.8);
      s.add(f.arrow(pa[0], pa[1], U(tA, 26)[0], U(tA, 26)[1], "acc"), f.arrow(pb[0], pb[1], U(tB, 26)[0], U(tB, 26)[1], "acc"), f.dot(ox, oy, 3));
      s.add(f.text(pa[0], pa[1] - 40, o.e1, { a: "middle", halo: true }), f.text(pb[0], pb[1] - 40, o.e2, { a: "middle", halo: true }));
      s.add(f.path(`M ${U(tA, 22)[0]} ${U(tA, 22)[1]} A 22 22 0 0 1 ${U(tB, 22)[0]} ${U(tB, 22)[1]}`, "thin"), f.text(ox, oy - 31, "θ", { cls: "mut", halo: true }));
      s.add(f.simgeBuyuk(o.ikon, pa[0] - 12, pa[1] - 22, 0.55), f.simgeBuyuk(o.ikon, pb[0] - 12, pb[1] - 22, 0.55), f.text(170, 152, FC(f, "yollar arasındaki açı değişebilir", "the angle between the roads can vary", "der Winkel zwischen den Straßen kann variieren"), { cls: "mut", size: 10 }));
      return s;
    }
    const ters = o.mod === "ters", R = 36, ox = ters ? 230 : 110, oy = 130, ang1 = (ters ? 166 : 14) * D2R, ang2 = (ters ? 108 : 72) * D2R;
    const P = (ang, L) => [ox + L * Math.cos(ang), oy - L * Math.sin(ang)], p1 = P(ang1, A), p2 = P(ang2, B), sa = ters ? "end" : "start", dx = ters ? -8 : 8;
    s.add(f.arrow(ox, oy, p1[0], p1[1], "acc"), f.arrow(ox, oy, p2[0], p2[1], "acc"), f.dot(ox, oy, 3));
    if (o.mod === "paralel") s.add(f.dashed(p1[0], p1[1], p1[0] + p2[0] - ox, p1[1] + p2[1] - oy), f.dashed(p2[0], p2[1], p1[0] + p2[0] - ox, p1[1] + p2[1] - oy));
    const a0 = P(ang1, R), a1 = P(ang2, R), am = (ang1 + ang2) / 2;
    s.add(f.path(`M ${a0[0]} ${a0[1]} A ${R} ${R} 0 0 ${ters ? 1 : 0} ${a1[0]} ${a1[1]}`, "thin"), f.text(ox + (R + 11) * Math.cos(am), oy - (R + 11) * Math.sin(am), "θ", { cls: "mut", halo: true }));
    s.add(f.text(p1[0] + dx, p1[1] - 2, o.e1, { a: sa, halo: true }), f.text(p2[0] + (o.mod === "paralel" ? -8 : dx), p2[1] - 4, o.e2, { a: o.mod === "paralel" ? "end" : sa, halo: true }));
    s.add(f.simgeBuyuk(o.ikon, ters ? ox + 50 : 52, 124, 0.9), f.text(ters ? 120 : 220, 150, FC(f, "θ açısı değiştirilebilir", "angle θ can be changed", "Winkel θ ist veränderbar"), { cls: "mut", size: 10 }));
    return s;
  };
  QB.add({
    id: "fiz9-vektor-bileske-olabilecek-deger", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "vektor-aralik", outcome: "FİZ.9.2.4", beceri: ["FBAB10"],
    vars: { p: { min: 1, max: 6 }, u: { values: [1, 2, 3] }, a: "u * " + tab(SAT)(0), b: "u * " + tab(SAT)(1), R: "u * " + tab(SAT)(2),
      o1: "u * " + tab(SAT)(3), o2: "u * " + tab(SAT)(4), o3: "u * " + tab(SAT)(5), o4: "u * " + tab(SAT)(6) },
    answer: "R", decimals: 0, unit: "N", distractors: ["o1", "o2", "o3", "o4"],
    steps: X((w) => [
      w("İki vektörün bileşkesi en büyük değerini aynı yönlüyken, en küçük değerini zıt yönlüyken alır: en çok {a} + {b} = {=a+b}, en az |{a} − {b}| = {=abs(a-b)}.",
        "The resultant of two vectors is largest when they point the same way and smallest when they are opposite: at most {a} + {b} = {=a+b}, at least |{a} − {b}| = {=abs(a-b)}.",
        "Die Resultierende zweier Vektoren ist am größten bei gleicher und am kleinsten bei entgegengesetzter Richtung: höchstens {a} + {b} = {=a+b}, mindestens |{a} − {b}| = {=abs(a-b)}."),
      w("Bileşke {=abs(a-b)} ile {=a+b} arasında olmalıdır. Seçeneklerden bu aralıkta kalan tek değer {R} olur; diğerleri aralığın dışındadır.",
        "The resultant must lie between {=abs(a-b)} and {=a+b}. Of the options, only {R} lies in this range; the others are outside it.",
        "Die Resultierende muss zwischen {=abs(a-b)} und {=a+b} liegen. Von den Antworten liegt nur {R} in diesem Bereich; die anderen liegen außerhalb."),
    ]),
    scenarios: [
      { unit: "N", figure: (v, f) => ikiVek(f, { a: v.a, b: v.b, e1: "F_1 = " + f.n(v.a) + " N", e2: "F_2 = " + f.n(v.b) + " N", ikon: "sled" }),
        text: X((w) => w("Buz üzerindeki bir kızağı iki çocuk, yatay düzlemde iplerle F₁ = {a} N ve F₂ = {b} N büyüklüğündeki kuvvetlerle çekiyor; çocuklar iplerin arasındaki θ açısını istedikleri gibi değiştirebiliyor. Kızağa etki eden bileşke kuvvetin büyüklüğü kaç N olabilir?",
          "Two children pull a sled on the ice with ropes in a horizontal plane, with forces F₁ = {a} N and F₂ = {b} N; they can change the angle θ between the ropes as they like. Which value, in N, could the magnitude of the resultant force on the sled have?",
          "Zwei Kinder ziehen einen Schlitten auf dem Eis mit Seilen in der Waagerechten mit den Kräften F₁ = {a} N und F₂ = {b} N; den Winkel θ zwischen den Seilen können sie beliebig ändern. Welchen Wert in N kann der Betrag der resultierenden Kraft auf den Schlitten haben?")) },
      { unit: "km", figure: (v, f) => ikiVek(f, { a: v.a, b: v.b, e1: f.n(v.a) + " km", e2: f.n(v.b) + " km", uc: true, ikon: "person" }),
        text: X((w) => w("Bir doğa yürüyüşçüsü kamp yerinden çıkıp önce {a} km yürüyor, sonra yönünü değiştirerek {b} km daha yürüyor; ikinci yürüyüşün yönü bilinmiyor. Yürüyüşçünün kamp yerine göre yer değiştirmesinin büyüklüğü kaç km olabilir?",
          "A hiker leaves camp and first walks {a} km, then changes direction and walks another {b} km; the direction of the second leg is not known. Which value, in km, could the magnitude of the hiker's displacement from the camp have?",
          "Ein Wanderer verlässt das Lager und geht zuerst {a} km, ändert dann die Richtung und geht weitere {b} km; die Richtung des zweiten Abschnitts ist nicht bekannt. Welchen Wert in km kann der Betrag der Verschiebung des Wanderers gegenüber dem Lager haben?")) },
      { unit: "km/h", vars: { p: { min: 1, max: 6 }, u: { values: [1] }, a: tab(SAT)(0), b: tab(SAT)(1), R: tab(SAT)(2), o1: tab(SAT)(3), o2: tab(SAT)(4), o3: tab(SAT)(5), o4: tab(SAT)(6) }, figure: (v, f) => ikiVek(f, { a: v.b, b: v.a, e1: FC(f, "tekne", "boat", "Boot") + " = " + f.n(v.b) + " km/h", e2: FC(f, "akıntı", "current", "Strömung") + " = " + f.n(v.a) + " km/h", ikon: "boat", mod: "nehir" }),
        text: X((w) => w("Bir nehirde akıntının hızı kıyıya paralel ve {a} km/h'tir; kaptan, durgun suya göre {b} km/h hızla giden teknesinin yönünü akıntıyla arasındaki θ açısını değiştirerek ayarlayabiliyor. Teknenin kıyıya (yere) göre hızının büyüklüğü kaç km/h olabilir?",
          "In a river the current flows parallel to the banks at {a} km/h; the captain can steer a boat that moves at {b} km/h relative to the still water, changing the angle θ between its heading and the current. Which value, in km/h, could the boat's speed relative to the bank (the ground) have?",
          "In einem Fluss strömt das Wasser parallel zum Ufer mit {a} km/h; der Kapitän kann sein Boot, das relativ zum ruhigen Wasser {b} km/h fährt, durch Ändern des Winkels θ zur Strömung steuern. Welchen Wert in km/h kann die Geschwindigkeit des Bootes relativ zum Ufer (zum Boden) haben?")) },
      { unit: "N", figure: (v, f) => { // tavandan iki telle asılı avize: teller arasındaki açı bilinmiyor
          const s = f.svg(340, 160), k = 66 / Math.max(v.a, v.b), hx = 175, hy = 102, p1 = [105, 22], p2 = [245, 22];
          const u = (p) => { const L = Math.hypot(p[0] - hx, p[1] - hy); return [(p[0] - hx) / L, (p[1] - hy) / L]; }, u1 = u(p1), u2 = u(p2);
          s.add(f.line(60, 22, 290, 22, "ln thick"), f.line(p1[0], p1[1], hx, hy), f.line(p2[0], p2[1], hx, hy), f.poly([[hx - 22, hy + 20], [hx + 22, hy + 20], [hx + 12, hy], [hx - 12, hy]], "obj"), f.line(hx, hy + 20, hx, hy + 30));
          s.add(f.arrow(hx, hy, hx + u1[0] * v.a * k, hy + u1[1] * v.a * k, "acc"), f.arrow(hx, hy, hx + u2[0] * v.b * k, hy + u2[1] * v.b * k, "acc"));
          s.add(f.text(p1[0] - 6, 40, "T_1 = " + f.n(v.a) + " N", { a: "end", halo: true }), f.text(p2[0] + 6, 40, "T_2 = " + f.n(v.b) + " N", { a: "start", halo: true }));
          s.add(f.text(170, 148, FC(f, "teller arasındaki açı verilmemiştir", "angle between the wires not given", "Winkel zwischen den Drähten unbekannt"), { cls: "mut", size: 10 }));
          return s; },
        text: X((w) => w("Tavana iki telle asılı bir avize hareketsiz duruyor. Teller avizeyi T₁ = {a} N ve T₂ = {b} N büyüklüğünde kuvvetlerle çekiyor; teller arasındaki açı verilmemiştir. Avizenin ağırlığı kaç N olabilir?",
          "A chandelier hangs motionless from the ceiling on two wires. The wires pull it with forces of T₁ = {a} N and T₂ = {b} N; the angle between the wires is not given. Which value, in N, could the weight of the chandelier have?",
          "Ein Kronleuchter hängt in Ruhe an zwei Drähten von der Decke. Die Drähte ziehen ihn mit T₁ = {a} N und T₂ = {b} N; der Winkel zwischen den Drähten ist nicht angegeben. Welchen Wert in N kann die Gewichtskraft des Kronleuchters haben?")) },
      { unit: "m/s", figure: (v, f) => ikiVek(f, { a: v.a, b: v.b, e1: "A = " + f.n(v.a) + " m/s", e2: "B = " + f.n(v.b) + " m/s", ikon: "car", mod: "yol" }),
        text: X((w) => w("İki yolun kesiştiği kavşağa doğru A aracı {a} m/s, B aracı {b} m/s büyüklüğündeki hızlarla gidiyor; yollar arasındaki θ açısı yol planına göre değişebilmektedir. A aracının B aracına göre hızının büyüklüğü kaç m/s olabilir?",
          "Car A and car B (in this order) drive toward a junction of two roads with speeds {a} m/s and {b} m/s respectively; the angle θ between the roads depends on the road layout and can vary. Which value, in m/s, could the speed of car A relative to car B have?",
          "Auto A und Auto B fahren mit {a} m/s bzw. {b} m/s auf eine Kreuzung zweier Straßen zu; der Winkel θ zwischen den Straßen hängt vom Straßenverlauf ab und kann variieren. Welchen Wert in m/s kann der Betrag der Geschwindigkeit von Auto A relativ zu Auto B haben?")) },
    ],
  });

  // ---------- 3) fiz9-vektor-denge-bilinmeyen-kuvvet (kolay): aynı doğrultuda dengede bilinmeyen kuvvet ----------
  // ar: bilinen kuvvetler [{ad, d, yon (+1 sağ/yukarı, −1 sol/aşağı)}]; bil: {ad, yon}. Bilinmeyenin uzunluğu ölçeksizdir.
  const kuvFig = (f, o) => {
    const cx = 170, mx = Math.max(...o.ar.map((a) => a.d)), s = f.svg(340, o.dikey ? 205 : 182);
    const et = (a) => a.ad + " = " + f.n(a.d) + " N";
    if (!o.dikey) {
      const k = 62 / mx, cy = 106, w = 64, h = 36, rows = { 1: 0, "-1": 0 };
      s.add(o.cizim(f, cx, cy, w, h));
      const koy = (a, bil) => {
        const r = rows[a.yon]++, y = cy - h / 2 - 20 - r * 24, x0 = cx + a.yon * (w / 2 - 3), L = bil ? 38 : a.d * k;
        s.add(f.dashed(x0, cy - h / 2, x0, y), bil ? dOk(f, x0, y, x0 + a.yon * L, y) : f.arrow(x0, y, x0 + a.yon * L, y, "acc"));
        s.add(f.text(x0 + a.yon * (L + 6), y, bil ? a.ad + " = ?" : et(a), { a: a.yon > 0 ? "start" : "end", size: 11, cls: bil ? "b" : "", halo: true }));
      };
      o.ar.forEach((a) => koy(a, false)); koy(o.bil, true);
      s.add(f.arrow(250, 172, 282, 172, "ln", 7), f.text(288, 172, "+", { a: "start", cls: "mut" }));
    } else {
      const k = 44 / mx, cy = 100, w = 90, h = 34, xs = { 1: [145, 195], "-1": [145, 195] }, n = { 1: 0, "-1": 0 };
      s.add(o.cizim(f, cx, cy, w, h));
      const koy = (a, bil) => {
        const x = xs[a.yon][n[a.yon]++], y0 = cy - a.yon * (h / 2), L = bil ? 34 : a.d * k, y1 = y0 - a.yon * L, sol = x < cx;
        s.add(bil ? dOk(f, x, y0, x, y1) : f.arrow(x, y0, x, y1, "acc"), f.text(x + (sol ? -7 : 7), y1 - a.yon * 6, bil ? a.ad + " = ?" : et(a), { a: sol ? "end" : "start", size: 11, cls: bil ? "b" : "", halo: true }));
      };
      o.ar.forEach((a) => koy(a, false)); koy(o.bil, true);
    }
    s.add(f.text(10, o.dikey ? 195 : 172, FC(f, o.bil.ad + " ölçekli çizilmemiştir", o.bil.ad + " is not drawn to scale", o.bil.ad + " ist nicht maßstäblich gezeichnet"), { cls: "mut", size: 10, halo: true, a: "start" }));
    return s;
  };
  const denge = { distractors: ["R1 + R2 + L1", "R1 + R2", "R1 + L1", "R2 + L1"] };
  QB.add({
    id: "fiz9-vektor-denge-bilinmeyen-kuvvet", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "vektor-denge-dogru", outcome: "FİZ.9.2.3", beceri: ["FBAB8"],
    unit: "N", decimals: 0,
    steps: X((w) => [
      w("Cisim dengede (ya da sabit hızlı) olduğundan bileşke kuvvet sıfırdır: bir yöndeki kuvvetlerin toplamı, ters yöndekilerin toplamına eşit olmalıdır.",
        "Since the body is in equilibrium (or moves at constant velocity), the resultant force is zero: the sum of the forces in one direction equals the sum of the forces in the opposite direction.",
        "Da der Körper im Gleichgewicht ist (oder sich mit konstanter Geschwindigkeit bewegt), ist die Resultierende null: Die Summe der Kräfte in der einen Richtung ist gleich der Summe in der Gegenrichtung."),
      w("Bilinmeyen kuvvete F diyelim: {R1} + {R2} = {L1} + F → F = {=R1+R2-L1} N.",
        "Call the unknown force F: {R1} + {R2} = {L1} + F → F = {=R1+R2-L1} N.",
        "Die unbekannte Kraft sei F: {R1} + {R2} = {L1} + F → F = {=R1+R2-L1} N."),
    ]),
    scenarios: [
      { // k1 buzda kızak: sağda iki, solda bir bilinen + bilinmeyen sol
        vars: { R1: { values: [40, 50, 60, 80] }, R2: { values: [30, 45, 70, 90] }, L1: { values: [20, 25, 35] } },
        where: ["R1 != R2", "L1 != R1", "L1 != R2", "R2 != 2 * L1", "R1 != 2 * L1", "R1 + R2 > L1 + 10"],
        answer: "R1 + R2 - L1", distractors: denge.distractors,
        figure: (v, f) => kuvFig(f, { ar: [{ ad: "F_1", d: v.R1, yon: 1 }, { ad: "F_2", d: v.R2, yon: 1 }, { ad: "F_3", d: v.L1, yon: -1 }], bil: { ad: "F_4", yon: -1 },
          cizim: (f2, cx, cy, w, h) => f2.zemin("buz", 20, 320, cy + h / 2) + f2.nesne("sled", cx - w / 2, cy - h / 2, w, h, "") }),
        text: X((w) => w("Düz buz pistinde duran bir kızağı dört kişi aynı doğrultuda çekiyor ve kızak hareketsiz kalıyor. Birinci ve ikinci kişi sağa doğru {R1} N ve {R2} N, üçüncü kişi sola doğru {L1} N büyüklüğünde kuvvet uyguluyor; dördüncü kişi sola doğru çekiyor. Dördüncü kişinin uyguladığı kuvvet kaç N'dur?",
          "Four people pull a sled standing on a flat ice rink along the same line and the sled stays at rest. The first and second people pull to the right with {R1} N and {R2} N, the third pulls to the left with {L1} N; the fourth also pulls to the left. What is the force exerted by the fourth person, in N?",
          "Vier Personen ziehen einen Schlitten auf einer ebenen Eisbahn entlang derselben Geraden, und der Schlitten bleibt in Ruhe. Die erste und zweite Person ziehen mit {R1} N und {R2} N nach rechts, die dritte mit {L1} N nach links; die vierte zieht ebenfalls nach links. Wie groß ist die Kraft der vierten Person in N?")) },
      { // k2 vinç: iki halat yukarı, ağırlık aşağı, hava direnci aşağı (bilinmeyen)
        vars: { R1: { values: [300, 400, 500, 600] }, R2: { values: [250, 350, 450, 550] }, dr: { values: [20, 40, 50, 60] }, L1: "R1 + R2 - dr" },
        where: ["R1 != R2", "L1 != R1", "L1 != R2"],
        answer: "R1 + R2 - L1", distractors: denge.distractors,
        figure: (v, f) => kuvFig(f, { dikey: true, ar: [{ ad: "T_1", d: v.R1, yon: 1 }, { ad: "T_2", d: v.R2, yon: 1 }, { ad: "G", d: v.L1, yon: -1 }], bil: { ad: "R", yon: -1 },
          cizim: (f2, cx, cy, w, h) => f2.nesne("crate", cx - w / 2, cy - h / 2, w, h, "") }),
        text: X((w) => w("Bir inşaat vinci, iki halatla bağlı bir yükü sabit hızla yukarı çekiyor. Halatlardaki gerilmeler T₁ = {R1} N ve T₂ = {R2} N, yükün ağırlığı G = {L1} N'dur. Yükün hareketine karşı aşağı yönde etkiyen hava direnci kaç N'dur?",
          "A construction crane lifts a load attached to two ropes upward at constant speed. The rope tensions are T₁ = {R1} N and T₂ = {R2} N, and the weight of the load is G = {L1} N. What is the air resistance acting downward against the motion of the load, in N?",
          "Ein Baukran hebt eine an zwei Seilen hängende Last mit konstanter Geschwindigkeit nach oben. Die Seilkräfte betragen T₁ = {R1} N und T₂ = {R2} N, die Gewichtskraft der Last G = {L1} N. Wie groß ist der nach unten gerichtete Luftwiderstand gegen die Bewegung der Last in N?")) },
      { // k3 dolap: iki kişi sağa iter, rüzgâr sola, sürtünme (bilinmeyen) sola
        vars: { R1: { values: [60, 80, 100, 120] }, R2: { values: [50, 70, 90, 110] }, L1: { values: [20, 30, 40] } },
        where: ["R1 != R2", "L1 != R1", "L1 != R2", "R2 != 2 * L1", "R1 != 2 * L1", "R1 + R2 > L1 + 10"],
        answer: "R1 + R2 - L1", distractors: denge.distractors,
        figure: (v, f) => kuvFig(f, { ar: [{ ad: "F_1", d: v.R1, yon: 1 }, { ad: "F_2", d: v.R2, yon: 1 }, { ad: "F_r", d: v.L1, yon: -1 }], bil: { ad: "f", yon: -1 },
          cizim: (f2, cx, cy, w, h) => f2.ground(20, 320, cy + h / 2) + f2.nesne("wardrobe", cx - 24, cy - h / 2 - 12, 48, h + 12, "") }),
        text: X((w) => w("Yatay zeminde duran bir dolabı iki kişi sağa doğru iterek {R1} N ve {R2} N kuvvet uyguluyor; karşıdan esen rüzgâr dolaba sola doğru {L1} N kuvvet uyguluyor. Dolap sabit hızla sağa gittiğine göre zeminin dolaba uyguladığı sürtünme kuvveti kaç N'dur?",
          "Two people push a wardrobe standing on level ground to the right with {R1} N and {R2} N; a wind blowing from the front pushes it to the left with {L1} N. If the wardrobe moves to the right at constant speed, what is the friction force of the ground on the wardrobe, in N?",
          "Zwei Personen schieben einen Schrank auf ebenem Boden mit {R1} N und {R2} N nach rechts; ein Gegenwind drückt ihn mit {L1} N nach links. Bewegt sich der Schrank mit konstanter Geschwindigkeit nach rechts, wie groß ist die Reibungskraft des Bodens auf den Schrank in N?")) },
      { // k4 avize: teller yukarı, zincir aşağı, ağırlık (bilinmeyen) aşağı
        vars: { R1: { values: [60, 80, 100, 120] }, R2: { values: [50, 70, 90, 110] }, L1: { values: [20, 30, 40] } },
        where: ["R1 != R2", "L1 != R1", "L1 != R2", "R2 != 2 * L1", "R1 != 2 * L1", "R1 + R2 > L1 + 10"],
        answer: "R1 + R2 - L1", distractors: denge.distractors,
        figure: (v, f) => kuvFig(f, { dikey: true, ar: [{ ad: "T_1", d: v.R1, yon: 1 }, { ad: "T_2", d: v.R2, yon: 1 }, { ad: "F_z", d: v.L1, yon: -1 }], bil: { ad: "G", yon: -1 },
          cizim: (f2, cx, cy, w, h) => f2.poly([[cx - w / 2, cy + h / 2], [cx + w / 2, cy + h / 2], [cx + w / 4, cy - h / 2], [cx - w / 4, cy - h / 2]], "obj") }),
        text: X((w) => w("Tavana iki telle asılı bir avize hareketsiz duruyor. Teller avizeyi yukarı doğru {R1} N ve {R2} N büyüklüğünde kuvvetlerle çekiyor; avizenin altından sarkan bir süs zinciri avizeyi aşağı doğru {L1} N kuvvetle çekiyor. Avizenin ağırlığı kaç N'dur?",
          "A chandelier hangs motionless from the ceiling on two wires. The wires pull it upward with forces of {R1} N and {R2} N; a decorative chain hanging below pulls it downward with {L1} N. What is the weight of the chandelier, in N?",
          "Ein Kronleuchter hängt in Ruhe an zwei Drähten von der Decke. Die Drähte ziehen ihn mit {R1} N und {R2} N nach oben; eine darunter hängende Zierkette zieht ihn mit {L1} N nach unten. Wie groß ist die Gewichtskraft des Kronleuchters in N?")) },
      { // k5 halat çekme: solda iki bilinen, sağda bir bilinen + bilinmeyen sağ (kuvvet ters tarafta)
        vars: { R1: { values: [80, 100, 120] }, R2: { values: [70, 90, 110] }, L1: { values: [60, 70, 90] } },
        where: ["R1 != R2", "R1 + R2 > L1 + 20", "R1 != L1", "R2 != L1", "R2 != 2 * L1", "R1 != 2 * L1"],
        answer: "R1 + R2 - L1", distractors: denge.distractors,
        figure: (v, f) => kuvFig(f, { ar: [{ ad: "F_1", d: v.R1, yon: -1 }, { ad: "F_2", d: v.R2, yon: -1 }, { ad: "F_r", d: v.L1, yon: 1 }], bil: { ad: "f", yon: 1 },
          cizim: (f2, cx, cy, w, h) => f2.zemin("ray", 20, 320, cy + h / 2) + f2.nesne("wagon", cx - w / 2, cy - h / 2, w, h, "") }),
        text: X((w) => w("Düz rayda duran bir yük vagonu, öndeki ve arkadaki iki lokomotif tarafından sola doğru {R1} N ve {R2} N büyüklüğünde kuvvetlerle çekilip itiliyor; sağdan esen rüzgâr vagona sağa doğru {L1} N kuvvet uyguluyor. Vagon sola doğru sabit hızla gittiğine göre rayın vagona uyguladığı sürtünme kuvveti kaç N'dur?",
          "A freight wagon on a straight rail is pulled and pushed to the left by a front and a rear locomotive with forces of {R1} N and {R2} N; a wind from the right exerts a {L1} N force on the wagon toward the right. If the wagon moves to the left at constant speed, what is the friction force of the rail on the wagon, in N?",
          "Ein Güterwagen auf einem geraden Gleis wird von einer vorderen und einer hinteren Lokomotive mit {R1} N und {R2} N nach links gezogen bzw. geschoben; ein Wind von rechts übt {L1} N nach rechts auf den Wagen aus. Bewegt sich der Wagen mit konstanter Geschwindigkeit nach links, wie groß ist die Reibungskraft des Gleises auf den Wagen in N?")) },
    ],
  });

  // ---------- 4) fiz9-vektor-bileske-yon-aci (zor): kareli zeminde bileşenleri topla, bileşkenin açısını bul ----------
  // vek: [{ad, p: [x1, y1], q: [x2, y2]}] kare biriminde (y yukarı +). Bileşke ya da fark çizilmez (cevap sızmasın).
  const kareFig = (f, o) => {
    const pts = [[0, 0]];
    o.vek.forEach((v) => pts.push(v.p, v.q));
    const mnx = Math.min(...pts.map((q) => q[0])), mxx = Math.max(...pts.map((q) => q[0])), mny = Math.min(...pts.map((q) => q[1])), mxy = Math.max(...pts.map((q) => q[1]));
    const cols = mxx - mnx + 2, rows = mxy - mny + 2, c = Math.max(14, Math.min(28, Math.floor(240 / cols), Math.floor(140 / rows)));
    const x0 = 14, y0 = 8, yb = y0 + rows * c, PX = (x) => x0 + (x - mnx + 1) * c, PY = (y) => y0 + (mxy + 1 - y) * c;
    const s = f.svg(340, yb + 44);
    s.add(f.grid(x0, y0, cols, rows, c), f.dot(PX(0), PY(0), 3));
    o.vek.forEach((v) => {
      const dx = v.q[0] - v.p[0], dy = v.q[1] - v.p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = -dy / L;
      s.add(f.arrow(PX(v.p[0]), PY(v.p[1]), PX(v.q[0]), PY(v.q[1]), "acc"), f.text(PX(v.q[0]) + (v.lo ? v.lo[0] : ux * 12), PY(v.q[1]) + (v.lo ? v.lo[1] : uy * 12 + 3), v.ad, { cls: "b", halo: true }));
    });
    const gx = x0 + cols * c;
    s.add(f.arrow(x0 + 4, yb + 14, x0 + 4 + 2 * c, yb + 14, "ln", 7), f.text(x0 + 10 + 2 * c, yb + 14, "+x", { cls: "mut", a: "start" }),
      f.arrow(gx + 16, yb, gx + 16, yb - 2 * c, "ln", 7), f.text(gx + 16, yb - 2 * c - 9, "+y", { cls: "mut" }));
    if (o.olcek) s.add(f.text(x0 + 4, yb + 31, o.olcek, { cls: "mut", a: "start", size: 11 }));
    if (o.ikon) s.add(f.simgeBuyuk(o.ikon, 300, 40, 0.9));
    return s;
  };
  const SK = [[1, 2, 3, 1], [2, 1, 1, 3], [3, 1, 1, 3], [2, 5, 6, 1], [5, 2, 1, 6], [1, 2, 2, 1], [7, 2, 5, 3], [2, 7, 3, 5], [9, 3, 6, 5], [3, 9, 5, 6]]; // K, L (toplam: 4-3, 3-4, 4-4, 8-6, 6-8, 3-3)
  const SM = [[6, 1, 1, 5, -3, -3], [1, 6, 5, 1, -3, -3], [5, 2, 2, 5, -3, -3], [7, 2, 2, 6, -1, -2], [2, 7, 6, 2, -2, -1], [4, 1, 1, 4, -2, -2], [8, 2, 3, 6, 1, -3], [2, 8, 6, 3, -3, 1], [9, 3, 5, 6, 1, -1], [3, 9, 6, 5, -1, 1]]; // K, L, M
  const SD = [[5, -2, -1, 5], [4, -1, -1, 5], [6, -2, -2, 6], [9, -2, -1, 8], [7, -1, -1, 9], [4, -1, -1, 4], [9, -3, 3, 8], [7, -1, -2, 13], [10, -2, 5, 10], [5, -2, 3, 17]]; // K sağ-aşağı, L sol-yukarı (toplam: 4-3, 3-4, 4-4, 8-6, 6-8, 3-3)
  const SE = [[-1, 4, 5, -1], [-1, 5, 4, -1], [-2, 5, 6, -1], [-2, 7, 10, -1], [-1, 8, 7, 0], [-1, 4, 4, -1], [-2, 10, 7, 2], [-2, 7, 14, -2], [-1, 12, 9, 3], [-1, 6, 16, 2]]; // K sol-yukarı, L sağ-aşağı (aynı toplamlar)
  const SF = [[5, 6, 2, 2], [6, 5, 2, 2], [8, 10, 2, 2], [10, 8, 2, 2], [7, 14, 2, 2], [14, 7, 2, 2], [7, 6, -2, -6], [4, 8, -4, -7], [7, 9, -5, -7]]; // K − L (3-4, 4-3, 6-8, 8-6, 5-12, 12-5): büyüklük 5, 5, 10, 10, 13, 13
  const dCelAci = ["if(th == 45, 37, 90 - th)", "if(th == 45, 53, 45)", "30", "60"];
  const tn = "(tan37° = 3/4, tan53° = 4/3, tan23° ≈ 5/12, tan67° ≈ 12/5, tan28° ≈ 8/15, tan62° ≈ 15/8)";
  QB.add({
    id: "fiz9-vektor-bileske-yon-aci", subject: "fizik", topic: "vektor", grade: 9, level: 3,
    aile: "vektor-izgara-aci", outcome: "FİZ.9.2.4", beceri: ["FBAB10"],
    unit: "°", decimals: 0, answer: "th", distractors: dCelAci,
    steps: X((w) => [
      w("Şekilden bileşenleri kare sayısıyla oku ve topla (fark istenmişse çıkar): sonuç vektörünün x bileşeni {sx} kare, y bileşeni {sy} kare olur.",
        "Read the components from the figure in squares and add them (subtract if the difference is asked): the resultant has an x component of {sx} squares and a y component of {sy} squares.",
        "Lies die Komponenten in Kästchen aus der Abbildung ab und addiere sie (bei der Differenz subtrahiere): Der Ergebnisvektor hat die x-Komponente {sx} und die y-Komponente {sy} Kästchen."),
      w("{if:kurgu==5|Büyüklük = √({sx}² + {sy}²) = {th} m/s.|{if:kurgu==4|Açı +y eksenine göre istendiğinden tanθ = {sx}/{sy}|tanθ = {sy}/{sx}} → θ = {th}°.}",
        "{if:kurgu==5|Magnitude = √({sx}² + {sy}²) = {th} m/s.|{if:kurgu==4|The angle is measured from the +y axis, so tanθ = {sx}/{sy}|tanθ = {sy}/{sx}} → θ = {th}°.}",
        "{if:kurgu==5|Betrag = √({sx}² + {sy}²) = {th} m/s.|{if:kurgu==4|Der Winkel wird zur +y-Achse gemessen, also tanθ = {sx}/{sy}|tanθ = {sy}/{sx}} → θ = {th}°.}"),
    ]),
    scenarios: [
      { // k1 bilye üzerinde iki kuvvet (ortak başlangıç)
        vars: { p: { min: 1, max: 10 }, kx: tab(SK)(0), ky: tab(SK)(1), lx: tab(SK)(2), ly: tab(SK)(3), sx: "kx + lx", sy: "ky + ly", th: "round(atan(sy / sx))" },
        figure: (v, f) => kareFig(f, { vek: [{ ad: "K", p: [0, 0], q: [v.kx, v.ky] }, { ad: "L", p: [0, 0], q: [v.lx, v.ly] }], olcek: FC(f, "1 kare = 2 N", "1 square = 2 N", "1 Kästchen = 2 N"), ikon: "ball" }),
        text: X((w) => w("Düz bir masada duran küçük bir bilyeye aynı anda K ve L kuvvetleri etki ediyor; kuvvetler kareli zeminde, ortak başlangıç noktası bilye olacak biçimde gösterilmiştir (1 kare = 2 N). K ve L kuvvetlerinin bileşkesi +x ekseniyle kaç derecelik açı yapar? " + tn,
          "Forces K and L act at the same time on a small marble on a flat table; they are drawn on the square grid with the marble as their common starting point (1 square = 2 N). What angle does the resultant of K and L make with the +x axis? (tan37° = 3/4, tan53° = 4/3)",
          "Auf eine kleine Kugel auf einem ebenen Tisch wirken gleichzeitig die Kräfte K und L; sie sind im Karogitter mit der Kugel als gemeinsamem Anfangspunkt gezeichnet (1 Kästchen = 2 N). Welchen Winkel bildet die Resultierende von K und L mit der +x-Achse? (tan37° = 3/4, tan53° = 4/3)")) },
      { // k2 dron: ardışık iki yer değiştirme (uç uca)
        vars: { p: { min: 1, max: 10 }, kx: tab(SD)(0), ky: tab(SD)(1), lx: tab(SD)(2), ly: tab(SD)(3), sx: "kx + lx", sy: "ky + ly", th: "round(atan(sy / sx))" },
        figure: (v, f) => kareFig(f, { vek: [{ ad: "K", p: [0, 0], q: [v.kx, v.ky] }, { ad: "L", p: [v.kx, v.ky], q: [v.kx + v.lx, v.ky + v.ly] }], olcek: FC(f, "1 kare = 10 m", "1 square = 10 m", "1 Kästchen = 10 m"), ikon: "robot" }),
        text: X((w) => w("Bir dron A noktasından kalkıp şekildeki K yer değiştirmesini, ardından L yer değiştirmesini yapıyor (kareli zeminde, 1 kare = 10 m). Dronun A noktasına göre toplam yer değiştirmesinin doğrultusu +x ekseniyle kaç derecelik açı yapar? " + tn,
          "A drone takes off from point A and makes displacement K and then displacement L as in the figure (square grid, 1 square = 10 m). What angle does the direction of the drone's total displacement from A make with the +x axis? (tan37° = 3/4, tan53° = 4/3)",
          "Eine Drohne startet im Punkt A und führt wie abgebildet erst die Verschiebung K und dann die Verschiebung L aus (Karogitter, 1 Kästchen = 10 m). Welchen Winkel bildet die Richtung der Gesamtverschiebung der Drohne gegenüber A mit der +x-Achse? (tan37° = 3/4, tan53° = 4/3)")) },
      { // k3 halka: üç kuvvet (ortak başlangıç)
        vars: { p: { min: 1, max: 10 }, kx: tab(SM)(0), ky: tab(SM)(1), lx: tab(SM)(2), ly: tab(SM)(3), mx: tab(SM)(4), my: tab(SM)(5), sx: "kx + lx + mx", sy: "ky + ly + my", th: "round(atan(sy / sx))" },
        figure: (v, f) => kareFig(f, { vek: [{ ad: "K", p: [0, 0], q: [v.kx, v.ky] }, { ad: "L", p: [0, 0], q: [v.lx, v.ly] }, { ad: "M", p: [0, 0], q: [v.mx, v.my] }], olcek: FC(f, "1 kare = 5 N", "1 square = 5 N", "1 Kästchen = 5 N"), ikon: "puck" }),
        text: X((w) => w("Sürtünmesiz yatay bir plakanın üzerindeki küçük bir halkaya K, L ve M kuvvetleri aynı anda etki ediyor; kuvvetler kareli zeminde, ortak başlangıç noktası halka olacak biçimde gösterilmiştir (1 kare = 5 N). Üç kuvvetin bileşkesi +x ekseniyle kaç derecelik açı yapar? " + tn,
          "Forces K, L and M act at the same time on a small ring on a frictionless horizontal plate; they are drawn on the square grid with the ring as their common starting point (1 square = 5 N). What angle does the resultant of the three forces make with the +x axis? (tan37° = 3/4, tan53° = 4/3)",
          "Auf einen kleinen Ring auf einer reibungsfreien waagerechten Platte wirken gleichzeitig die Kräfte K, L und M; sie sind im Karogitter mit dem Ring als gemeinsamem Anfangspunkt gezeichnet (1 Kästchen = 5 N). Welchen Winkel bildet die Resultierende der drei Kräfte mit der +x-Achse? (tan37° = 3/4, tan53° = 4/3)")) },
      { // k4 harita: yürüyüşçü, açı kuzeyden (+y)
        vars: { p: { min: 1, max: 10 }, kx: tab(SE)(0), ky: tab(SE)(1), lx: tab(SE)(2), ly: tab(SE)(3), sx: "kx + lx", sy: "ky + ly", th: "round(atan(sx / sy))" },
        figure: (v, f) => kareFig(f, { vek: [{ ad: "K", p: [0, 0], q: [v.kx, v.ky] }, { ad: "L", p: [v.kx, v.ky], q: [v.kx + v.lx, v.ky + v.ly] }], olcek: FC(f, "1 kare = 100 m", "1 square = 100 m", "1 Kästchen = 100 m"), ikon: "person" }),
        text: X((w) => w("Bir yürüyüşçü, haritada kareli zeminde gösterilen yolu izleyerek başlangıç noktasından önce K, sonra L yer değiştirmesini yapıyor (+x doğu, +y kuzey; 1 kare = 100 m). Yürüyüşçünün toplam yer değiştirmesi kuzey yönüyle (+y ekseniyle) kaç derecelik açı yapar? " + tn,
          "A hiker follows the route drawn on a square-grid map, making displacement K and then L from the starting point (+x is east, +y is north; 1 square = 100 m). What angle does the hiker's total displacement make with north (the +y axis)? (tan37° = 3/4, tan53° = 4/3)",
          "Ein Wanderer folgt dem im Karogitter der Karte gezeichneten Weg und macht vom Startpunkt aus erst die Verschiebung K, dann L (+x ist Ost, +y ist Nord; 1 Kästchen = 100 m). Welchen Winkel bildet die Gesamtverschiebung des Wanderers mit Norden (der +y-Achse)? (tan37° = 3/4, tan53° = 4/3)")) },
      { // k5 bisikletçi: hız değişimi Δv = v2 − v1
        vars: { p: { min: 1, max: 9 }, kx: tab(SF)(0), ky: tab(SF)(1), lx: tab(SF)(2), ly: tab(SF)(3), sx: "kx - lx", sy: "ky - ly", th: "round(sqrt(sx * sx + sy * sy))" },
        unit: "m/s", distractors: ["sx + sy", "sx", "sy", "sx * sy / 2"],
        figure: (v, f) => kareFig(f, { vek: [{ ad: "v_2", p: [0, 0], q: [v.kx, v.ky] }, { ad: "v_1", p: [0, 0], q: [v.lx, v.ly], lo: [-14, -6] }], olcek: FC(f, "1 kare = 1 m/s", "1 square = 1 m/s", "1 Kästchen = 1 m/s"), ikon: "bike" }),
        text: X((w) => w("Bir bisikletçinin hız vektörü bir virajda v₁'den v₂'ye değişiyor; iki hız vektörü kareli zeminde ortak başlangıç noktasından çizilmiştir (1 kare = 1 m/s). Hız değişimi Δv = v₂ − v₁ vektörünün büyüklüğü kaç m/s'dir?",
          "A cyclist's velocity vector changes from v₁ to v₂ in a bend; both velocity vectors are drawn on the square grid from a common starting point (1 square = 1 m/s). What is the magnitude of the change of velocity Δv = v₂ − v₁, in m/s?",
          "Der Geschwindigkeitsvektor eines Radfahrers ändert sich in einer Kurve von v₁ zu v₂; beide Vektoren sind im Karogitter von einem gemeinsamen Anfangspunkt aus gezeichnet (1 Kästchen = 1 m/s). Wie groß ist der Betrag der Geschwindigkeitsänderung Δv = v₂ − v₁ in m/s?")) },
    ],
  });

  // ---------- 5) fiz9-vektor-denge-bozulma (zor): dengedeki üç kuvvet (F₁ ⟂ F₂); biri değişince net kuvvet ----------
  // Şekil ölçekli değildir (bilinmeyen kuvvetin uzunluğu ara sonucu sızdırmasın).
  const yildizFig = (f, o) => {
    const cx = 170, cy = 92, s = f.svg(340, 204), r0 = o.rot * D2R, et = (ad, d) => ad + " = " + (d === null ? "?" : f.n(d) + " N");
    const P = (ang, r) => [cx + r * Math.cos(ang), cy - r * Math.sin(ang)];
    s.add(o.cizim(f, cx, cy));
    const kol = (ad, d, ang, a0, a1) => {
      const p0 = P(ang, a0), p1 = P(ang, a1), c = Math.cos(ang), lp = P(ang, a1 + 8), an = c > 0.25 ? "start" : c < -0.25 ? "end" : "middle";
      s.add(d === null ? dOk(f, p0[0], p0[1], p1[0], p1[1]) : f.arrow(p0[0], p0[1], p1[0], p1[1], "acc"), f.text(lp[0], lp[1] + (an === "middle" ? (Math.sin(ang) > 0 ? -7 : 7) : 0), et(ad, d), { a: an, size: 11, cls: d === null ? "b" : "", halo: true }));
    };
    kol("F_1", o.d1, r0, 18, 80); kol("F_2", o.d2, r0 + Math.PI / 2, 18, 68); kol("F_3", o.d3, r0 + Math.PI * 1.25, 18, 70);
    const q1 = P(r0, 13), q2 = P(r0 + Math.PI / 2, 13), qc = [q1[0] + q2[0] - cx, q1[1] + q2[1] - cy];
    s.add(f.path(`M ${q1[0]} ${q1[1]} L ${qc[0]} ${qc[1]} L ${q2[0]} ${q2[1]}`, "thin"));
    s.add(f.text(170, 196, FC(f, "kuvvetler ölçekli çizilmemiştir", "forces are not drawn to scale", "Kräfte sind nicht maßstäblich gezeichnet"), { cls: "mut", size: 10 }));
    return s;
  };
  const ST = [[6, 8, 10], [8, 6, 10], [12, 16, 20], [16, 12, 20], [10, 24, 26], [24, 10, 26], [30, 40, 50], [40, 30, 50]]; // F₁, F₂, F₃ (F₃² = F₁² + F₂²)
  const vD = { p: { min: 1, max: 8 }, f1: tab(ST)(0), f2: tab(ST)(1), f3: tab(ST)(2) };
  const oc = {
    halka: (f, cx, cy) => f.circle(cx, cy, 12, "obj") + f.circle(cx, cy, 4, "thin"),
    disk: (f, cx, cy) => f.nesne("puck", cx - 16, cy - 12, 32, 22, ""),
    araba: (f, cx, cy) => f.rect(cx - 15, cy - 11, 30, 20, "obj", 3) + f.circle(cx - 9, cy + 11, 3.5) + f.circle(cx + 9, cy + 11, 3.5),
    kapsul: (f, cx, cy) => f.rect(cx - 16, cy - 11, 32, 22, "obj", 9) + f.line(cx + 4, cy - 11, cx + 4, cy + 11, "thin"),
    tekne: (f, cx, cy) => f.simgeBuyuk("boat", cx, cy, 0.8),
  };
  QB.add({
    id: "fiz9-vektor-denge-bozulma", subject: "fizik", topic: "vektor", grade: 9, level: 3,
    aile: "vektor-denge-dik", outcome: "FİZ.9.2.4", beceri: ["FBAB10"],
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 halka, F₁ ters çevrilir (F₂ ve F₃ verilir)
        vars: vD, answer: "2 * f1", distractors: ["f1", "2 * f2", "f3", "2 * f3"], figure: (v, f) => yildizFig(f, { d1: null, d2: v.f2, d3: v.f3, cizim: oc.halka, rot: 0 }),
        text: X((w) => w("Sürtünmesiz yatay bir masa üzerindeki bir halkaya bağlı üç iple halka şekildeki gibi dengededir; F₁ ve F₂ kuvvetleri birbirine diktir. F₂ = {f2} N ve F₃ = {f3} N olduğuna göre, F₁ kuvvetini uygulayan kişi kuvvetin büyüklüğünü değiştirmeden yönünü tam tersine çevirirse (diğer kuvvetler aynı kalır) halkaya etki eden net kuvvet kaç N olur?",
          "A ring on a frictionless horizontal table is in equilibrium under three strings as shown; forces F₁ and F₂ are perpendicular. Given F₂ = {f2} N and F₃ = {f3} N, if the person applying F₁ reverses its direction without changing its magnitude (the other forces stay the same), what is the net force on the ring, in N?",
          "Ein Ring auf einem reibungsfreien waagerechten Tisch ist unter drei Fäden wie abgebildet im Gleichgewicht; die Kräfte F₁ und F₂ stehen senkrecht aufeinander. Mit F₂ = {f2} N und F₃ = {f3} N: Kehrt die Person, die F₁ ausübt, dessen Richtung um, ohne den Betrag zu ändern (die anderen Kräfte bleiben gleich), wie groß ist dann die Nettokraft auf den Ring in N?")),
        steps: X((w) => [
          w("Denge: F₃, F₁ ve F₂'nin bileşkesini dengeler; F₁ ⟂ F₂ olduğundan F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N.",
            "Equilibrium: F₃ balances the resultant of F₁ and F₂; since F₁ ⟂ F₂, F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N.",
            "Gleichgewicht: F₃ hebt die Resultierende von F₁ und F₂ auf; wegen F₁ ⟂ F₂ gilt F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N."),
          w("F₁ ters dönünce F₁ ile F₃ + F₂ toplamı artık sıfır değildir: net kuvvet 2F₁ = 2 · {f1} = {=2*f1} N olur (F₂ ve F₃ toplamı F₁'i dengeliyordu).",
            "After F₁ is reversed, the other two forces (F₂ and F₃) still add up to −F₁, so the net force is F₁ − (−F₁) = 2F₁ = 2 · {f1} = {=2*f1} N.",
            "Nach der Umkehrung von F₁ ergeben F₂ und F₃ weiterhin −F₁; die Nettokraft ist also 2F₁ = 2 · {f1} = {=2*f1} N.")]) },
      { // k2 buz diski, F₁ kaldırılır
        vars: vD, answer: "f1", distractors: ["f2", "f3", "f1 + f2", "f3 - f2"], figure: (v, f) => yildizFig(f, { d1: null, d2: v.f2, d3: v.f3, cizim: oc.disk, rot: 28 }),
        text: X((w) => w("Buz pistinde duran bir hokey diskine üç oyuncu şekildeki gibi yatay kuvvetler uyguluyor ve disk hareketsiz kalıyor; F₁ ve F₂ kuvvetleri birbirine diktir. F₂ = {f2} N ve F₃ = {f3} N olduğuna göre, F₁ kuvvetini uygulayan oyuncu diske uygulamayı bıraktığında diske etki eden net kuvvet kaç N olur?",
          "Three players apply horizontal forces to a hockey puck on an ice rink as shown, and the puck stays at rest; forces F₁ and F₂ are perpendicular. Given F₂ = {f2} N and F₃ = {f3} N, what is the net force on the puck, in N, once the player applying F₁ stops pushing?",
          "Drei Spieler üben wie abgebildet waagerechte Kräfte auf einen Eishockey-Puck aus, und der Puck bleibt in Ruhe; die Kräfte F₁ und F₂ stehen senkrecht aufeinander. Mit F₂ = {f2} N und F₃ = {f3} N: Wie groß ist die Nettokraft auf den Puck in N, sobald der Spieler, der F₁ ausübt, loslässt?")),
        steps: X((w) => [
          w("Denge ve F₁ ⟂ F₂ olduğundan F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N.",
            "In equilibrium with F₁ ⟂ F₂, F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N.",
            "Im Gleichgewicht mit F₁ ⟂ F₂ gilt F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N."),
          w("F₁ kalkınca kalan iki kuvvetin bileşkesi, eskiden dengelediği kuvvete eşit ve zıt kalır: net kuvvet F₁ = {f1} N olur.",
            "When F₁ is removed, the other two forces still add up to the force opposite to F₁: the net force equals F₁ = {f1} N.",
            "Fällt F₁ weg, ergeben die beiden anderen Kräfte weiterhin die zu F₁ entgegengesetzte Kraft: Die Nettokraft ist gleich F₁ = {f1} N.")]) },
      { // k3 hava masası arabası, F₂ üç katına çıkar (F₁ ve F₃ verilir)
        vars: vD, answer: "2 * f2", distractors: ["3 * f2", "f2", "4 * f2", "f3 + f2"], figure: (v, f) => yildizFig(f, { d1: v.f1, d2: null, d3: v.f3, cizim: oc.araba, rot: -22 }),
        text: X((w) => w("Hava masasında sürtünmesiz kayan oyuncak bir araba, üç ipin uyguladığı yatay kuvvetlerle şekildeki gibi hareketsiz tutuluyor; F₁ ve F₂ kuvvetleri birbirine diktir. F₁ = {f1} N ve F₃ = {f3} N olduğuna göre, F₂ kuvvetinin büyüklüğü yönü değişmeden 3 katına çıkarılırsa (diğer kuvvetler aynı kalır) araba üzerindeki net kuvvet kaç N olur?",
          "A toy car gliding without friction on an air table is held at rest by three strings exerting horizontal forces as shown; forces F₁ and F₂ are perpendicular. Given F₁ = {f1} N and F₃ = {f3} N, if the magnitude of F₂ is tripled without changing its direction (the other forces stay the same), what is the net force on the car, in N?",
          "Ein reibungsfrei auf einem Lufttisch gleitendes Spielzeugauto wird von drei Fäden mit waagerechten Kräften wie abgebildet in Ruhe gehalten; die Kräfte F₁ und F₂ stehen senkrecht aufeinander. Mit F₁ = {f1} N und F₃ = {f3} N: Wird der Betrag von F₂ bei gleicher Richtung verdreifacht (die anderen Kräfte bleiben gleich), wie groß ist dann die Nettokraft auf das Auto in N?")),
        steps: X((w) => [
          w("Denge ve F₁ ⟂ F₂ olduğundan F₃² = F₁² + F₂² → F₂ = √({f3}² − {f1}²) = {f2} N.",
            "In equilibrium with F₁ ⟂ F₂, F₃² = F₁² + F₂² → F₂ = √({f3}² − {f1}²) = {f2} N.",
            "Im Gleichgewicht mit F₁ ⟂ F₂ gilt F₃² = F₁² + F₂² → F₂ = √({f3}² − {f1}²) = {f2} N."),
          w("F₂ 3 katına çıkınca değişen tek şey F₂'dir: net kuvvet 3F₂ − F₂ = 2F₂ = 2 · {f2} = {=2*f2} N olur.",
            "Only F₂ changes: the net force is 3F₂ − F₂ = 2F₂ = 2 · {f2} = {=2*f2} N.",
            "Nur F₂ ändert sich: Die Nettokraft ist 3F₂ − F₂ = 2F₂ = 2 · {f2} = {=2*f2} N.")]) },
      { // k4 uzay kapsülü, F₃'ü uygulayan itici durur (F₁ ve F₂ verilir)
        vars: vD, answer: "f3", distractors: ["f1 + f2", "f1", "f2", "2 * f3"], figure: (v, f) => yildizFig(f, { d1: v.f1, d2: v.f2, d3: null, cizim: oc.kapsul, rot: 152 }),
        text: X((w) => w("Uzayda sabit hızla ilerleyen küçük bir kapsüle üç itici motor, şekildeki gibi birbirine dik F₁ ve F₂ ile bunları dengeleyen F₃ kuvvetini uyguluyor. F₁ = {f1} N ve F₂ = {f2} N olduğuna göre, F₃ kuvvetini uygulayan motor aniden durursa kapsüle etki eden net kuvvet kaç N olur?",
          "Three thrusters act on a small capsule moving at constant velocity in space: perpendicular forces F₁ and F₂ as shown, and F₃ balancing them. Given F₁ = {f1} N and F₂ = {f2} N, what is the net force on the capsule, in N, if the thruster producing F₃ suddenly stops?",
          "Drei Triebwerke wirken auf eine kleine, mit konstanter Geschwindigkeit fliegende Kapsel im All: die zueinander senkrechten Kräfte F₁ und F₂ wie abgebildet sowie F₃, das sie ausgleicht. Mit F₁ = {f1} N und F₂ = {f2} N: Wie groß ist die Nettokraft auf die Kapsel in N, wenn das Triebwerk für F₃ plötzlich ausfällt?")),
        steps: X((w) => [
          w("Denge: F₃, F₁ ile F₂'nin bileşkesine eşit ve zıttır; F₁ ⟂ F₂ olduğundan F₃ = √({f1}² + {f2}²) = {f3} N.",
            "In equilibrium F₃ equals and opposes the resultant of F₁ and F₂; since F₁ ⟂ F₂, F₃ = √({f1}² + {f2}²) = {f3} N.",
            "Im Gleichgewicht ist F₃ gleich groß und entgegengesetzt zur Resultierenden von F₁ und F₂; wegen F₁ ⟂ F₂ gilt F₃ = √({f1}² + {f2}²) = {f3} N."),
          w("F₃ kalkınca net kuvvet F₁ ve F₂'nin bileşkesidir: {f3} N.",
            "When F₃ drops out, the net force is the resultant of F₁ and F₂: {f3} N.",
            "Fällt F₃ weg, ist die Nettokraft die Resultierende von F₁ und F₂: {f3} N.")]) },
      { // k5 tekne, F₁ yarıya iner (F₂ ve F₃ verilir)
        vars: vD, answer: "f1 / 2", distractors: ["f1", "2 * f1", "f1 + f2", "f3 / 2"], figure: (v, f) => yildizFig(f, { d1: null, d2: v.f2, d3: v.f3, cizim: oc.tekne, rot: 205 }),
        text: X((w) => w("Durgun bir gölde duran bir tekne, üç halatla kıyıdaki üç noktaya şekildeki gibi bağlıdır; yatay F₁ ve F₂ kuvvetleri birbirine diktir. F₂ = {f2} N ve F₃ = {f3} N olduğuna göre, F₁ kuvvetini uygulayan halat gevşetilerek kuvvetin büyüklüğü yönü değişmeden yarıya indirilirse (diğer kuvvetler aynı kalır) tekneye etki eden net kuvvet kaç N olur?",
          "A boat on a calm lake is tied to three points on the shore with three ropes as shown; the horizontal forces F₁ and F₂ are perpendicular. Given F₂ = {f2} N and F₃ = {f3} N, if the rope giving F₁ is slackened so that its magnitude halves without changing direction (the other forces stay the same), what is the net force on the boat, in N?",
          "Ein Boot auf einem ruhigen See ist mit drei Seilen an drei Punkten am Ufer wie abgebildet festgemacht; die waagerechten Kräfte F₁ und F₂ stehen senkrecht aufeinander. Mit F₂ = {f2} N und F₃ = {f3} N: Wird das Seil für F₁ so gelockert, dass sich sein Betrag bei gleicher Richtung halbiert (die anderen Kräfte bleiben gleich), wie groß ist dann die Nettokraft auf das Boot in N?")),
        steps: X((w) => [
          w("Denge ve F₁ ⟂ F₂ olduğundan F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N.",
            "In equilibrium with F₁ ⟂ F₂, F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N.",
            "Im Gleichgewicht mit F₁ ⟂ F₂ gilt F₃² = F₁² + F₂² → F₁ = √({f3}² − {f2}²) = {f1} N."),
          w("F₁ yarıya inince net kuvvet F₁ − F₁/2 = F₁/2 = {f1}/2 = {=f1/2} N olur (kuvvet azaldığından net kuvvet F₁'in ters yönündedir).",
            "When F₁ halves, the net force is F₁ − F₁/2 = F₁/2 = {f1}/2 = {=f1/2} N.",
            "Halbiert sich F₁, ist die Nettokraft F₁ − F₁/2 = F₁/2 = {f1}/2 = {=f1/2} N.")]) },
    ],
  });

  // ---------- 6) fiz9-vektor-egik-kuvvet-denge (zor): eğik kuvvetin bileşenleri + yatay/düşey denge ----------
  const egikFig = (f, o) => {
    const s = f.svg(340, 175), yz = 128, a = o.ang * D2R, L = 90, R = 36, w = 60, h = 36;
    const cn = Math.cos(a), sn = Math.sin(a);
    if (o.mod === "dron") {
      const cx = 140, cy = 100, ex = cx + L * cn, ey = cy - L * sn;
      s.add(f.dron(cx, cy, ""), f.dashed(cx + 8, cy, cx + L + 24, cy), f.arrow(cx + 8, cy - 4, ex, ey, "acc"), f.text(ex + 8, ey - 2, o.et, { a: "start", halo: true }));
      s.add(f.path(`M ${cx + 8 + R} ${cy} A ${R} ${R} 0 0 0 ${cx + 8 + R * cn} ${cy - 4 - R * sn}`, "thin"), f.text(cx + 8 + (R + 14) * Math.cos(a / 2), cy - (R + 14) * Math.sin(a / 2), o.ang + "°", { cls: "mut", halo: true }));
      return s;
    }
    if (o.mod === "cek" || o.mod === "kisi") {
      const bx = 90, px = bx + w, py = yz - h * 0.55;
      s.add(o.zemin(f, 20, 320, yz), o.cizim(f, bx, yz - h, w, h));
      if (o.mod === "cek") {
        const ex = px + L * cn, ey = py - L * sn;
        s.add(f.dashed(px, py, px + L + 20, py), f.arrow(px, py, ex, ey, "acc"), f.text(ex + 8, ey - 2, o.et, { a: "start", halo: true }));
        s.add(f.path(`M ${px + R} ${py} A ${R} ${R} 0 0 0 ${px + R * cn} ${py - R * sn}`, "thin"), f.text(px + (R + 14) * Math.cos(a / 2), py - (R + 14) * Math.sin(a / 2), o.ang + "°", { cls: "mut", halo: true }));
      } else { // çocuk kısa bir iple çekiyor: el, ipin ucunda
        const hh = 70, hy = yz - 0.68 * hh, Lr = (py - hy) / sn, ex = px + Lr * cn, r2 = 24;
        s.add(f.kisi(ex + 0.35 * hh, yz, hh, -1), f.dashed(px, py, px + 60, py), f.arrow(px, py, ex, hy, "acc"), f.text(94, py - 44, o.et, { a: "start", halo: true }));
        s.add(f.path(`M ${px + r2} ${py} A ${r2} ${r2} 0 0 0 ${px + r2 * cn} ${py - r2 * sn}`, "thin"), f.text(px + 40, py - 7, o.ang + "°", { cls: "mut", halo: true, size: 11 }));
      }
      return s;
    }
    if (o.mod === "cekSol") { // cisim sağda, kuvvet sol-üste doğru
      const bx = 190, py = yz - h * 0.55, ex = bx - L * cn, ey = py - L * sn;
      s.add(o.zemin(f, 20, 320, yz), o.cizim(f, bx, yz - h, w, h), f.dashed(bx - L - 20, py, bx, py), f.arrow(bx, py, ex, ey, "acc"), f.text(ex - 6, ey - 2, o.et, { a: "end", halo: true }));
      s.add(f.path(`M ${bx - R} ${py} A ${R} ${R} 0 0 1 ${bx - R * cn} ${py - R * sn}`, "thin"), f.text(bx - (R + 14) * Math.cos(a / 2), py - (R + 14) * Math.sin(a / 2), o.ang + "°", { cls: "mut", halo: true }));
      return s;
    }
    const bx = 190, ye = yz - h * 0.8, sx = bx - L * cn, sy = ye - L * sn; // "it": kuvvet sol-üstten cisme doğru
    s.add(o.zemin(f, 20, 320, yz), o.cizim(f, bx, yz - h, w, h), f.dashed(bx - L - 20, ye, bx, ye), f.arrow(sx, sy, bx, ye, "acc"), f.text(sx - 6, sy - 6, o.et, { a: "end", halo: true }));
    s.add(f.path(`M ${bx - R} ${ye} A ${R} ${R} 0 0 1 ${bx - R * cn} ${ye - R * sn}`, "thin"), f.text(bx - (R + 14) * Math.cos(a / 2), ye - (R + 14) * Math.sin(a / 2) + 2, o.ang + "°", { cls: "mut", halo: true }));
    return s;
  };
  const cz = { sandik: (f, x, y, w, h) => f.nesne("crate", x, y, w, h, ""), arac: (f, x, y, w, h) => f.nesne("cart", x, y, w, h, ""), tas: (f, x, y, w, h) => f.nesne("stone", x, y, w, h, ""), kizak: (f, x, y, w, h) => f.nesne("sled", x, y, w, h, "") };
  const zz = { plain: (f, a, b, y) => f.ground(a, b, y), cimen: (f, a, b, y) => f.zemin("cimen", a, b, y), beton: (f, a, b, y) => f.zemin("beton", a, b, y), kar: (f, a, b, y) => f.zemin("kar", a, b, y) };
  const aci37 = { p: { values: [1, 2] }, ang: "pick(p, 37, 53)", c: "pick(p, 0.8, 0.6)", s: "pick(p, 0.6, 0.8)" };
  const scs = "(sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; g = 10 N/kg)";
  QB.add({
    id: "fiz9-vektor-egik-kuvvet-denge", subject: "fizik", topic: "vektor", grade: 9, level: 3,
    aile: "vektor-egik-kuvvet", outcome: "FİZ.9.2.4", beceri: ["FBAB10"], unit: "N",
    scenarios: [
      { // k1 sandık, yukarı eğik çekilir: zemin tepkisi N = mg − F·sinθ
        vars: { ...aci37, m: { values: [10, 15, 20, 25] }, F: { values: [20, 30, 40, 50] } }, unit: "N", decimals: 0,
        answer: "10 * m - F * s", distractors: ["10 * m + F * s", "10 * m", "10 * m - F * c", "10 * m - F"],
        figure: (v, f) => egikFig(f, { mod: "cek", ang: v.ang, et: "F = " + f.n(v.F) + " N", cizim: cz.sandik, zemin: zz.plain }),
        text: X((w) => w("Yatay zeminde duran {m} kg kütleli bir sandık, yatayla {ang}° açı yapan bir iple yukarı doğru eğik olarak {F} N'luk kuvvetle çekiliyor; sandık hareket etmiyor. Zeminin sandığa uyguladığı dik tepki kuvveti kaç N'dur? " + scs,
          "A crate of mass {m} kg on level ground is pulled obliquely upward with a force of {F} N by a rope making an angle of {ang}° with the horizontal; the crate does not move. What is the normal reaction force of the ground on the crate, in N? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8; g = 10 N/kg)",
          "Eine Kiste der Masse {m} kg auf ebenem Boden wird von einem Seil, das den Winkel {ang}° mit der Waagerechten bildet, mit {F} N schräg nach oben gezogen; die Kiste bewegt sich nicht. Wie groß ist die Normalkraft des Bodens auf die Kiste in N? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; g = 10 N/kg)")),
        steps: X((w) => [
          w("Kuvvetin düşey bileşeni yukarı yöndedir: F_y = F·sin{ang}° = {F} · {s} = {=F*s} N. Sandığın ağırlığı {=10*m} N'dur.",
            "The vertical component of the force points upward: F_y = F·sin{ang}° = {F} · {s} = {=F*s} N. The weight of the crate is {=10*m} N.",
            "Die senkrechte Komponente der Kraft zeigt nach oben: F_y = F·sin{ang}° = {F} · {s} = {=F*s} N. Die Gewichtskraft der Kiste beträgt {=10*m} N."),
          w("Düşey denge: N + F_y = G → N = {=10*m} − {=F*s} = {=10*m-F*s} N.", "Vertical equilibrium: N + F_y = G → N = {=10*m} − {=F*s} = {=10*m-F*s} N.", "Senkrechtes Gleichgewicht: N + F_y = G → N = {=10*m} − {=F*s} = {=10*m-F*s} N.")]) },
      { // k2 çim biçme makinesi, aşağı itilir: N = mg + F·sinθ
        vars: { ...aci37, m: { values: [12, 15, 20] }, F: { values: [20, 30, 40, 50] } }, unit: "N", decimals: 0,
        answer: "10 * m + F * s", distractors: ["10 * m - F * s", "10 * m", "10 * m + F * c", "10 * m + F"],
        figure: (v, f) => egikFig(f, { mod: "it", ang: v.ang, et: "F = " + f.n(v.F) + " N", cizim: cz.arac, zemin: zz.cimen }),
        text: X((w) => w("Çim biçme makinesi ({m} kg), sapı boyunca yatayla {ang}° açı yapacak biçimde aşağı doğru {F} N'luk bir kuvvetle itiliyor; makine yatay zeminde düşey doğrultuda hareket etmiyor. Zeminin makineye uyguladığı dik tepki kuvveti kaç N'dur? " + scs,
          "A lawn mower ({m} kg) is pushed along its handle with a force of {F} N directed downward at {ang}° to the horizontal; the mower does not move vertically on the level ground. What is the normal reaction force of the ground on the mower, in N? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8; g = 10 N/kg)",
          "Ein Rasenmäher ({m} kg) wird entlang seines Holms mit {F} N geschoben, die unter {ang}° zur Waagerechten nach unten gerichtet ist; der Mäher bewegt sich auf ebenem Boden senkrecht nicht. Wie groß ist die Normalkraft des Bodens auf den Mäher in N? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; g = 10 N/kg)")),
        steps: X((w) => [
          w("Kuvvetin düşey bileşeni aşağı yöndedir: F_y = F·sin{ang}° = {F} · {s} = {=F*s} N. Makinenin ağırlığı {=10*m} N'dur.",
            "The vertical component of the force points downward: F_y = F·sin{ang}° = {F} · {s} = {=F*s} N. The weight of the mower is {=10*m} N.",
            "Die senkrechte Komponente der Kraft zeigt nach unten: F_y = F·sin{ang}° = {F} · {s} = {=F*s} N. Die Gewichtskraft des Mähers beträgt {=10*m} N."),
          w("Düşey denge: N = G + F_y = {=10*m} + {=F*s} = {=10*m+F*s} N.", "Vertical equilibrium: N = G + F_y = {=10*m} + {=F*s} = {=10*m+F*s} N.", "Senkrechtes Gleichgewicht: N = G + F_y = {=10*m} + {=F*s} = {=10*m+F*s} N.")]) },
      { // k3 taş: halatla eğik çekilir ama kıpırdamaz → sürtünme = F·cosθ
        vars: { ...aci37, F: { values: [100, 150, 200, 250] } }, unit: "N", decimals: 0,
        answer: "F * c", distractors: ["F * s", "F", "F / c", "F * c * c"],
        figure: (v, f) => egikFig(f, { mod: "cekSol", ang: v.ang, et: "F = " + f.n(v.F) + " N", cizim: cz.tas, zemin: zz.beton }),
        text: X((w) => w("Bir traktör, tarlada duran büyük bir taşı yatayla {ang}° açı yapan bir zincirle {F} N'luk kuvvetle yukarı eğik çekiyor ama taş yerinden kıpırdamıyor. Zeminin taşa uyguladığı sürtünme kuvveti kaç N'dur? " + scs,
          "A tractor pulls a large stone lying in a field obliquely upward with a chain at {ang}° to the horizontal with a force of {F} N, but the stone does not budge. What is the friction force of the ground on the stone, in N? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8; g = 10 N/kg)",
          "Ein Traktor zieht einen großen Stein auf dem Feld mit einer Kette unter {ang}° zur Waagerechten mit {F} N schräg nach oben, doch der Stein bewegt sich nicht. Wie groß ist die Reibungskraft des Bodens auf den Stein in N? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; g = 10 N/kg)")),
        steps: X((w) => [
          w("Kuvvetin yatay bileşeni zincir doğrultusundaki kuvvetin açıya komşu bileşenidir: F_x = F·cos{ang}° = {F} · {c} = {=F*c} N.",
            "The horizontal component is the one adjacent to the angle: F_x = F·cos{ang}° = {F} · {c} = {=F*c} N.",
            "Die waagerechte Komponente liegt am Winkel an: F_x = F·cos{ang}° = {F} · {c} = {=F*c} N."),
          w("Taş durduğundan yatay denge vardır: sürtünme kuvveti F_x'e eşittir, f = {=F*c} N.", "The stone is at rest, so the horizontal forces balance: friction equals F_x, f = {=F*c} N.", "Der Stein ruht, die waagerechten Kräfte sind im Gleichgewicht: Die Reibung gleicht F_x, f = {=F*c} N.")]) },
      { // k4 dron: düşey bileşen ağırlığa eşit → yatay bileşen (hava direnci) = W·cotθ
        vars: { p: { values: [1, 2] }, q: { values: [1, 2] }, ang: "pick(p, 37, 53)", c: "pick(p, 0.8, 0.6)", s: "pick(p, 0.6, 0.8)", m: "pick(p, 3, 4) * q", W: "10 * m" }, unit: "N", decimals: 0,
        answer: "W * c / s", distractors: ["W", "W * s", "W / s", "W * c"],
        figure: (v, f) => egikFig(f, { mod: "dron", ang: v.ang, et: "F" }),
        text: X((w) => w("Kütlesi {m} kg olan bir dron, motorlarının uyguladığı eğik F kuvveti (yatayla {ang}° açılı, şekildeki gibi) ile havada yatay doğrultuda sabit hızla ilerliyor. Dronun yüksekliği değişmediğine göre, dronun hareketine karşı yatay yönde etkiyen hava direnci kaç N'dur? " + scs,
          "A drone of mass {m} kg flies horizontally at constant speed at constant height under the oblique force F of its motors (at {ang}° to the horizontal, as in the figure). What is the horizontal air resistance opposing its motion, in N? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8; g = 10 N/kg)",
          "Eine Drohne der Masse {m} kg fliegt in gleichbleibender Höhe mit konstanter Geschwindigkeit waagerecht unter der schrägen Kraft F ihrer Motoren (unter {ang}° zur Waagerechten, wie abgebildet). Wie groß ist der waagerechte Luftwiderstand gegen ihre Bewegung in N? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; g = 10 N/kg)")),
        steps: X((w) => [
          w("Yükseklik değişmediğinden düşey denge vardır: F·sin{ang}° = G = {W} N → F = {W}/{s} = {=W/s} N.",
            "The height is constant, so the vertical forces balance: F·sin{ang}° = G = {W} N → F = {W}/{s} = {=W/s} N.",
            "Die Höhe ist konstant, die senkrechten Kräfte sind im Gleichgewicht: F·sin{ang}° = G = {W} N → F = {W}/{s} = {=W/s} N."),
          w("Sabit hızda yatay denge vardır: hava direnci = F·cos{ang}° = {=W/s} · {c} = {=W*c/s} N.",
            "At constant speed the horizontal forces balance: air resistance = F·cos{ang}° = {=W/s} · {c} = {=W*c/s} N.",
            "Bei konstanter Geschwindigkeit sind die waagerechten Kräfte im Gleichgewicht: Luftwiderstand = F·cos{ang}° = {=W/s} · {c} = {=W*c/s} N.")]) },
      { // k5 buzda kızak: sürtünmesiz, ip eğik → ivme a = F·cosθ / m
        vars: { ...aci37, F: { values: [20, 30, 40, 50] }, m: { values: [4, 5, 6, 8, 10] } },
        where: ["abs(round(10 * F * c / m) - 10 * F * c / m) < 0.000001", "F * c / m != F / m", "10 * m > F * s"], unit: "m/s²", decimals: 1,
        answer: "F * c / m", distractors: ["F / m", "F * s / m", "F * c", "F * c / (m + 1)"],
        figure: (v, f) => egikFig(f, { mod: "kisi", ang: v.ang, et: "F = " + f.n(v.F) + " N", cizim: cz.kizak, zemin: zz.kar }),
        text: X((w) => w("Sürtünmesiz buz yüzeyinde duran {m} kg kütleli bir kızak, yatayla {ang}° açı yapan bir iple yukarı eğik olarak {F} N'luk kuvvetle çekiliyor ve buzdan ayrılmıyor. Kızağın ivmesi kaç m/s²'dir? " + scs,
          "A sled of mass {m} kg on frictionless ice is pulled obliquely upward by a rope at {ang}° to the horizontal with a force of {F} N and does not leave the ice. What is the acceleration of the sled, in m/s²? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8; g = 10 N/kg)",
          "Ein Schlitten der Masse {m} kg auf reibungsfreiem Eis wird von einem Seil unter {ang}° zur Waagerechten mit {F} N schräg nach oben gezogen und hebt nicht vom Eis ab. Wie groß ist die Beschleunigung des Schlittens in m/s²? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8; g = 10 N/kg)")),
        steps: X((w) => [
          w("Düşey doğrultuda ivme yoktur; ivmeyi yalnız kuvvetin yatay bileşeni oluşturur: F_x = F·cos{ang}° = {F} · {c} = {=F*c} N.",
            "There is no acceleration vertically; only the horizontal component produces the acceleration: F_x = F·cos{ang}° = {F} · {c} = {=F*c} N.",
            "Senkrecht gibt es keine Beschleunigung; nur die waagerechte Komponente beschleunigt: F_x = F·cos{ang}° = {F} · {c} = {=F*c} N."),
          w("Newton'un ikinci yasası: a = F_x/m = {=F*c}/{m} = {=F*c/m:1} m/s².", "Newton's second law: a = F_x/m = {=F*c}/{m} = {=F*c/m:1} m/s².", "Zweites Newtonsches Gesetz: a = F_x/m = {=F*c}/{m} = {=F*c/m:1} m/s².")]) },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
