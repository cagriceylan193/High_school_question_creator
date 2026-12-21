// MATEMATİK · 12. sınıf (Maarif MAT.12.2 Çember ve daire): kirişin merkeze uzaklığı, kiriş uzunluğu, paralel kirişler,
// teğet parçası uzunluğu (şekilli) (#251). Kalıplar TYT'de (grade 9) ve Maarif 12. sınıfta (_mufredat-matematik.js: 12) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-kiris.js çemberi ve kirişleri koordinatla kurup kesişim
// noktalarını bularak, uzunlukları uzaklık formülüyle ölçerek yeniden hesaplar.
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

  // Pisagor üçlüleri (yarım kiriş, uzaklık, yarıçap) × k
  const UC = { i: { min: 1, max: 5 }, k: { min: 1, max: 3 }, h: "k * pick(i, 4, 3, 12, 5, 8)", d: "k * pick(i, 3, 4, 5, 12, 6)", r: "k * pick(i, 5, 5, 13, 13, 10)" };
  // şekil: birim çember, kiriş y = −e (e = d / r, şematik)
  const kiris = (f, v, o) => {
    const e = Math.min(Math.max(v.d / v.r, 0.3), 0.62), w = Math.sqrt(1 - e * e);
    const N = { O: [0, 0], A: [-w, -e], B: [w, -e], H: [0, -e], ...(o.noktalar || {}) };
    const yazi = [];
    if (o.AB) yazi.push({ p: [-w / 2, -e - 0.13], et: o.AB });
    if (o.OH) yazi.push({ p: [0.12, -e / 2], et: o.OH });
    if (o.OA) yazi.push({ p: [-w / 2 - 0.1, -e / 2 + 0.06], et: o.OA });
    return f.geoSahne({ noktalar: N, cemberler: [{ m: "O", r: 1 }], kenarlar: [["A", "B"], { s: ["O", "H"], kesik: true }, ...(o.OA ? [{ s: ["O", "A"], kesik: true }] : []), ...(o.kenarlar || [])], acilar: [{ k: ["O", "H", "B"], dik: true, r: 7 }], yazi: [...yazi, ...(o.yazi || [])], isaret: ["O"], konum: { O: [0, -12], H: [0, 14], ...(o.konum || {}) }, w: 260, h: 230 });
  };

  const SEKIL = {
    "mat-12-kiris-uzaklik": [
      (v, f) => kiris(f, v, { OH: f.n(v.d), OA: "r = " + v.r, AB: "?" }),
      (v, f) => kiris(f, v, { AB: f.n(2 * v.h), OA: "r = " + v.r, OH: "?" }),
      (v, f) => kiris(f, v, { AB: f.n(2 * v.h), OH: f.n(v.d), OA: "?" }),
      (v, f) => { const e1 = 0.35, e2 = 0.75, w1 = Math.sqrt(1 - e1 * e1), w2 = Math.sqrt(1 - e2 * e2);
        return f.geoSahne({ noktalar: { O: [0, 0], A: [-w1, e1], B: [w1, e1], C: [-w2, -e2], D: [w2, -e2], _H1: [0, e1], _H2: [0, -e2] }, cemberler: [{ m: "O", r: 1 }],
          kenarlar: [["A", "B"], ["C", "D"], { s: ["_H1", "_H2"], kesik: true }], yazi: [{ p: [0, e1 + 0.13], et: f.n(2 * v.h1) }, { p: [0, -e2 - 0.14], et: f.n(2 * v.h2) }, { p: [0.22, (e1 - e2) / 2 - 0.15], et: "?" }], isaret: ["O"], konum: { O: [-12, 4] }, w: 260, h: 230 }); },
      (v, f) => { const e = 0.55, w = Math.sqrt(1 - e * e);
        return f.geoSahne({ noktalar: { _O: [0, 0], _A: [-w, e], _B: [w, e], _H: [0, e], _T: [0, 1] }, cemberler: [{ m: "_O", r: 1 }], kenarlar: [["_A", "_B"], { s: ["_H", "_T"], kesik: true }], dolgu: [],
          yazi: [{ p: [0, e - 0.14], et: f.n(2 * v.h) + " m" }, { p: [0.22, (e + 1) / 2], et: f.n(v.r - v.d) + " m" }], w: 260, h: 220 }); },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-geometri", grade: 9, ...t }));

  add({
    id: "mat-12-kiris-uzaklik", level: 2,
    ...K({ ...UC, x: "2 * h", d1: "h", d2: "r + d", d3: "2 * (r - d)", d4: "2 * h + 2" },
      ["d2 != x", "d3 != x"],
      T("Şekilde O merkezli, yarıçapı {r} cm olan çemberde [AB] kirişinin merkeze uzaklığı |OH| = {d} cm'dir. |AB| kaç cm'dir?",
        "In the circle with centre O and radius {r} cm, the chord [AB] is |OH| = {d} cm from the centre. How many cm is |AB|?",
        "Im Kreis mit Mittelpunkt O und Radius {r} cm hat die Sehne [AB] den Abstand |OH| = {d} cm vom Mittelpunkt. Wie viele cm ist |AB| lang?"),
      S(["Merkezden kirişe inilen dikme kirişi ortalar: |AH| = |HB|.", "OHA dik üçgeni: |AH|² = {r}² − {d}² = {=h*h} ⇒ |AH| = {h}.", "|AB| = 2 · {h} = {x} cm."],
        ["The perpendicular from the centre bisects the chord: |AH| = |HB|.", "Right triangle OHA: |AH|² = {r}² − {d}² = {=h*h} ⇒ |AH| = {h}.", "|AB| = 2 · {h} = {x} cm."],
        ["Das Lot vom Mittelpunkt halbiert die Sehne: |AH| = |HB|.", "Rechtwinkliges Dreieck OHA: |AH|² = {r}² − {d}² = {=h*h} ⇒ |AH| = {h}.", "|AB| = 2 · {h} = {x} cm."])),
    // Kurgular: kiriş uzunluğu, merkeze uzaklık, yarıçap, paralel iki kiriş arası, köprü kemeri (yay yüksekliği)
    scenarios: [
      {},
      K({ ...UC, x: "d", d1: "h", d2: "r - h", d3: "d + 1", d4: "2 * d" },
        ["d2 != x", "d1 != x"],
        T("Şekildeki O merkezli çemberin yarıçapı {r} cm ve [AB] kirişinin uzunluğu {=2*h} cm'dir. Kirişin merkeze uzaklığı |OH| kaç cm'dir?",
          "The circle with centre O has radius {r} cm and the chord [AB] is {=2*h} cm long. How far is the chord from the centre, |OH|, in cm?",
          "Der Kreis mit Mittelpunkt O hat den Radius {r} cm, die Sehne [AB] ist {=2*h} cm lang. Wie groß ist ihr Abstand |OH| vom Mittelpunkt in cm?"),
        S(["H, [AB]'nin orta noktasıdır: |AH| = {h}.", "|OH|² = {r}² − {h}² = {=d*d} ⇒ |OH| = {x} cm."],
          ["H is the midpoint of [AB]: |AH| = {h}.", "|OH|² = {r}² − {h}² = {=d*d} ⇒ |OH| = {x} cm."],
          ["H ist der Mittelpunkt von [AB]: |AH| = {h}.", "|OH|² = {r}² − {h}² = {=d*d} ⇒ |OH| = {x} cm."])),
      K({ ...UC, x: "r", d1: "h + d", d2: "2 * h", d3: "r + 1", d4: "d" },
        ["d1 != x", "d2 != x"],
        T("Şekildeki çemberde {=2*h} cm uzunluğundaki [AB] kirişinin merkeze uzaklığı {d} cm'dir. Çemberin yarıçapı kaç cm'dir?",
          "In the circle, the chord [AB] of length {=2*h} cm is {d} cm from the centre. What is the radius of the circle in cm?",
          "Im Kreis hat die {=2*h} cm lange Sehne [AB] den Abstand {d} cm vom Mittelpunkt. Wie groß ist der Radius in cm?"),
        S(["Yarım kiriş {h}, uzaklık {d}, yarıçap hipotenüs.", "r² = {h}² + {d}² = {=r*r} ⇒ r = {x} cm."],
          ["Half the chord is {h}, the distance is {d}, the radius is the hypotenuse.", "r² = {h}² + {d}² = {=r*r} ⇒ r = {x} cm."],
          ["Halbe Sehne {h}, Abstand {d}, der Radius ist die Hypotenuse.", "r² = {h}² + {d}² = {=r*r} ⇒ r = {x} cm."])),
      K({ k: { min: 1, max: 3 }, r: "25 * k", h1: "24 * k", d1v: "7 * k", h2: "15 * k", d2v: "20 * k", x: "d1v + d2v", d1: "d2v - d1v", d2: "h1 - h2", d3: "x + k", d4: "r" },
        ["d4 != x"],
        T("Yarıçapı {r} cm olan bir çemberde, merkezin farklı taraflarında bulunan iki paralel kirişin uzunlukları {=2*h1} cm ve {=2*h2} cm'dir. Bu iki kiriş arasındaki uzaklık kaç cm'dir?",
          "In a circle of radius {r} cm, two parallel chords on opposite sides of the centre are {=2*h1} cm and {=2*h2} cm long. How far apart are the chords, in cm?",
          "In einem Kreis mit Radius {r} cm liegen zwei parallele Sehnen auf verschiedenen Seiten des Mittelpunkts; sie sind {=2*h1} cm und {=2*h2} cm lang. Wie weit sind sie voneinander entfernt, in cm?"),
        S(["Birinci kirişin merkeze uzaklığı: √({r}² − {h1}²) = {d1v}.", "İkinci kirişin merkeze uzaklığı: √({r}² − {h2}²) = {d2v}.", "Merkezin farklı taraflarında oldukları için uzaklık {d1v} + {d2v} = {x} cm."],
          ["Distance of the first chord from the centre: √({r}² − {h1}²) = {d1v}.", "Distance of the second chord: √({r}² − {h2}²) = {d2v}.", "They are on opposite sides of the centre, so the gap is {d1v} + {d2v} = {x} cm."],
          ["Abstand der ersten Sehne vom Mittelpunkt: √({r}² − {h1}²) = {d1v}.", "Abstand der zweiten Sehne: √({r}² − {h2}²) = {d2v}.", "Sie liegen auf verschiedenen Seiten, also beträgt der Abstand {d1v} + {d2v} = {x} cm."])),
      K({ ...UC, x: "r", d1: "h", d2: "2 * h", d3: "r - d + h", d4: "r + d" },
        ["d1 != x", "d3 != x"],
        T("Bir kemerli kapının üst kısmı bir çember yayıdır. Yayın iki ucu arasındaki yatay uzaklık {=2*h} m, yayın en yüksek noktasının bu doğruya uzaklığı {=r-d} m'dir. Yayın ait olduğu çemberin yarıçapı kaç metredir?",
          "The top of an arched door is an arc of a circle. The horizontal distance between the ends of the arc is {=2*h} m and the highest point of the arc is {=r-d} m above that line. What is the radius of the circle, in metres?",
          "Der obere Teil einer Bogentür ist ein Kreisbogen. Der waagerechte Abstand zwischen den Bogenenden ist {=2*h} m, der höchste Punkt liegt {=r-d} m über dieser Linie. Wie groß ist der Radius des Kreises in Metern?"),
        S(["Uçları birleştiren doğru parçası bir kiriştir; yarısı {h} m.", "Merkezin kirişe uzaklığı r − {=r-d}; r² = {h}² + (r − {=r-d})².", "r² = {=h*h} + r² − {=2*(r-d)}r + {=(r-d)*(r-d)} ⇒ {=2*(r-d)}r = {=h*h+(r-d)*(r-d)} ⇒ r = {x} m."],
          ["The segment joining the ends is a chord; half of it is {h} m.", "The centre is r − {=r-d} from the chord; r² = {h}² + (r − {=r-d})².", "r² = {=h*h} + r² − {=2*(r-d)}r + {=(r-d)*(r-d)} ⇒ {=2*(r-d)}r = {=h*h+(r-d)*(r-d)} ⇒ r = {x} m."],
          ["Die Strecke zwischen den Enden ist eine Sehne; ihre Hälfte ist {h} m.", "Der Mittelpunkt hat von der Sehne den Abstand r − {=r-d}; r² = {h}² + (r − {=r-d})².", "r² = {=h*h} + r² − {=2*(r-d)}r + {=(r-d)*(r-d)} ⇒ {=2*(r-d)}r = {=h*h+(r-d)*(r-d)} ⇒ r = {x} m."])),
    ],
  });
})();
