// MATEMATİK · 12. sınıf (Maarif MAT.12 Çember ve Daire, Türev): dış noktadan çizilen teğet uzunluğu ve teğet
// dörtgeni; hacmi sabit konserve kutusunda türevle en az malzeme; pizza ve yelpaze dilimlerinde daire dilimi alanı ve yay
// uzunluğu (π = 3) (şekilli) (#284). Kalıplar AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi
// ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-12-teget-silindir-dilim.js teğeti koordinatla kurup uzunlukları ölçerek, kutunun
// yüzey alanını yarıçap üzerinde tarayarak, dilimi küçük üçgenlere bölüp toplayarak bağımsız olarak hesaplar.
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
  const rad = (d) => (d * Math.PI) / 180;
  // dış noktadan teğet(ler): r yarıçap, d merkez uzaklığı
  const teget = (f, r, d, et) => {
    const s = f.svg(320, 214), sc = Math.min(70 / r, 230 / (d + r)), R = r * sc, D = d * sc, cx = 40 + R, cy = 107, Px = cx + D;
    const al = Math.acos(r / d), A = [cx + R * Math.cos(al), cy - R * Math.sin(al)], B = [A[0], 2 * cy - A[1]];
    if (et.dortgen) s.add(f.poly([[cx, cy], A, [Px, cy], B], "liq2"));
    s.add(f.circle(cx, cy, R, "liq"), f.circle(cx, cy, R, "ln"), f.dot(cx, cy), f.text(cx - 6, cy + 14, "O", { size: 11, cls: "b", a: "end" }));
    s.add(f.line(Px, cy, A[0], A[1], "ln thick"), f.line(cx, cy, A[0], A[1], "ln"), f.dot(A[0], A[1]), f.dot(Px, cy), f.text(A[0], A[1] - 10, "A", { size: 12, cls: "b" }), f.text(Px + 8, cy, "P", { size: 12, cls: "b", a: "start" }));
    if (et.iki) s.add(f.line(Px, cy, B[0], B[1], "ln thick"), f.line(cx, cy, B[0], B[1], "ln"), f.dot(B[0], B[1]), f.text(B[0], B[1] + 18, "B", { size: 12, cls: "b" }));
    if (et.po) s.add(f.line(cx, cy, Px, cy, "dash"), f.text((cx + R + Px) / 2, cy + 14, et.po, { size: 12, cls: "b", halo: true }));
    if (et.kisa) s.add(f.line(cx + R, cy, Px, cy, "acc"), f.text((cx + R + Px) / 2, cy + 14, et.kisa, { size: 12, cls: "b", halo: true }));
    if (et.r) s.add(f.text((cx + A[0]) / 2 - 8, (cy + A[1]) / 2, et.r, { size: 12, cls: "b", a: "end", halo: true }));
    if (et.t) s.add(f.text((A[0] + Px) / 2 + 6, (A[1] + cy) / 2 - 8, et.t, { size: 12, cls: "b", a: "start", halo: true }));
    const dik = 7, ux = (Px - A[0]) / Math.hypot(Px - A[0], cy - A[1]), uy = (cy - A[1]) / Math.hypot(Px - A[0], cy - A[1]), vx = (cx - A[0]) / R, vy = (cy - A[1]) / R;
    s.add(f.polyline([[A[0] + ux * dik, A[1] + uy * dik], [A[0] + (ux + vx) * dik, A[1] + (uy + vy) * dik], [A[0] + vx * dik, A[1] + vy * dik]], "thin"));
    if (et.alt) s.add(f.text(308, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // silindir
  const silindir = (f, r, h, et) => {
    const s = f.svg(320, 214), sc = Math.min(70 / r, 150 / h), R = r * sc, H = h * sc, cx = 140, top = 30 + (150 - H) / 2, ry = R * 0.3;
    s.add(f.rect(cx - R, top, 2 * R, H, "liq"), f.path(`M${cx - R},${top + H} A${R},${ry} 0 0,0 ${cx + R},${top + H}`, "ln"), f.path(`M${cx - R},${top + H} A${R},${ry} 0 0,1 ${cx + R},${top + H}`, "dash"));
    s.add(f.line(cx - R, top, cx - R, top + H, "ln"), f.line(cx + R, top, cx + R, top + H, "ln"), f.path(`M${cx - R},${top} A${R},${ry} 0 1,0 ${cx + R},${top} A${R},${ry} 0 1,0 ${cx - R},${top}`, et.acik ? "ghost" : "liq3"), f.path(`M${cx - R},${top} A${R},${ry} 0 1,0 ${cx + R},${top} A${R},${ry} 0 1,0 ${cx - R},${top}`, et.acik ? "dash" : "ln"));
    s.add(f.line(cx, top, cx + R, top, "acc"), f.dot(cx, top), f.text(cx + R / 2, top - 8, et.r, { size: 12, cls: "b", halo: true }));
    s.add(f.line(cx + R + 14, top, cx + R + 14, top + H, "thin"), f.text(cx + R + 20, top + H / 2, et.h, { size: 12, cls: "b", a: "start" }));
    if (et.alt) s.add(f.text(308, 208, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // daire dilimi: yarıçap r, açı th; iç yarıçap ri (halka dilimi)
  const dilim = (f, r, th, et) => {
    const s = f.svg(320, 214), R = 80, cx = 150, cy = 115, a0 = rad(90 - th / 2), a1 = rad(90 + th / 2), P = (rr, a) => [cx + rr * Math.cos(a), cy - rr * Math.sin(a)];
    s.add(f.circle(cx, cy, R, "dash"));
    const buyuk = th > 180 ? 1 : 0, p0 = P(R, a0), p1 = P(R, a1);
    if (et.ri) { const ri = (R * et.ri) / r, q0 = P(ri, a0), q1 = P(ri, a1); s.add(f.path(`M${q0[0]},${q0[1]} L${p0[0]},${p0[1]} A${R},${R} 0 ${buyuk},0 ${p1[0]},${p1[1]} L${q1[0]},${q1[1]} A${ri},${ri} 0 ${buyuk},1 ${q0[0]},${q0[1]} Z`, "liq2"), f.path(`M${q0[0]},${q0[1]} L${p0[0]},${p0[1]} A${R},${R} 0 ${buyuk},0 ${p1[0]},${p1[1]} L${q1[0]},${q1[1]} A${ri},${ri} 0 ${buyuk},1 ${q0[0]},${q0[1]} Z`, "ln"), f.text((cx + q0[0]) / 2 + 8, (cy + q0[1]) / 2, "r = " + et.ril, { size: 11, cls: "b", a: "start", halo: true })); }
    else s.add(f.path(`M${cx},${cy} L${p0[0]},${p0[1]} A${R},${R} 0 ${buyuk},0 ${p1[0]},${p1[1]} Z`, "liq2"), f.path(`M${cx},${cy} L${p0[0]},${p0[1]} A${R},${R} 0 ${buyuk},0 ${p1[0]},${p1[1]} Z`, "ln"));
    if (et.yay) s.add(f.path(`M${p0[0]},${p0[1]} A${R},${R} 0 ${buyuk},0 ${p1[0]},${p1[1]}`, "acc"));
    s.add(f.dot(cx, cy), f.path(`M${P(18, a0)[0]},${P(18, a0)[1]} A18,18 0 0,0 ${P(18, a1)[0]},${P(18, a1)[1]}`, "thin"), f.text(cx, cy + 16, th + "°", { size: 11, cls: "b", halo: true }));
    if (et.ri) s.add(f.text((cx + p1[0]) / 2 - 10, (cy + p1[1]) / 2 + 4, "R = " + et.r, { size: 12, cls: "b", a: "end", halo: true }));
    else s.add(f.text((cx + p0[0]) / 2 + 10, (cy + p0[1]) / 2 + 4, et.r, { size: 12, cls: "b", a: "start", halo: true }));
    if (et.alt) s.add(f.text(310, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };

  const SEKIL = {
    "mat-12-teget-uzunluk": [
      (v, f) => teget(f, v.r, v.d, { r: String(v.r), po: String(v.d), t: "?" }),
      (v, f) => teget(f, v.r, v.d, { r: String(v.r), t: String(v.t), po: "?" }),
      (v, f) => teget(f, v.r, v.d, { t: String(v.t), kisa: "?", alt: "|PO| = " + v.d }),
      (v, f) => teget(f, v.r, v.d, { r: String(v.r), t: String(v.t), iki: true, dortgen: true, alt: L(f, "A(PAOB) = ?", "A(PAOB) = ?", "A(PAOB) = ?") }),
      (v, f) => teget(f, v.r, v.d, { r: String(v.r), po: String(v.d), iki: true, dortgen: true, alt: L(f, "çevre(PAOB) = ?", "perimeter(PAOB) = ?", "Umfang(PAOB) = ?") }),
    ],
    "mat-12-silindir-min": [
      (v, f) => silindir(f, v.r, 2 * v.r, { r: "r = ?", h: "h", alt: "V = " + v.V + " cm³" }),
      (v, f) => silindir(f, v.r, 2 * v.r, { r: "r", h: "h = ?", alt: "V = " + v.V + " cm³" }),
      (v, f) => silindir(f, v.r, 2 * v.r, { r: "r", h: "h", alt: L(f, "en az yüzey = ?", "least surface = ?", "kleinste Oberfläche = ?") }),
      (v, f) => silindir(f, v.r, v.r, { r: "r", h: "h = ?", acik: true, alt: L(f, "üstü açık, V = " + v.V + " cm³", "open top, V = " + v.V + " cm³", "oben offen, V = " + v.V + " cm³") }),
      (v, f) => silindir(f, 2 * v.R, v.R / 2, { r: "r = " + 2 * v.R, h: "h", alt: "S'(" + 2 * v.R + ") = ?" }),
    ],
    "mat-12-daire-dilimi": [
      (v, f) => dilim(f, v.r, v.th, { r: v.r + " cm", alt: L(f, "dilim alanı = ?", "slice area = ?", "Stückfläche = ?") }),
      (v, f) => dilim(f, v.r, v.th, { r: v.r + " cm", yay: true, alt: L(f, "yay uzunluğu = ?", "arc length = ?", "Bogenlänge = ?") }),
      (v, f) => dilim(f, v.r, v.th, { r: v.r + " cm", yay: true, alt: L(f, "dilimin çevresi = ?", "slice perimeter = ?", "Umfang des Stücks = ?") }),
      (v, f) => dilim(f, v.x, v.th, { r: "r = ?", alt: L(f, "alan " + v.A + " cm²", "area " + v.A + " cm²", "Fläche " + v.A + " cm²") }),
      (v, f) => dilim(f, v.R, v.th, { r: v.R + " cm", ri: v.ri, ril: v.ri + " cm", alt: L(f, "kumaş alanı = ?", "fabric area = ?", "Stofffläche = ?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));
  const PI3 = T(" (π = 3 alınız.)", " (π = 3)", " (π = 3)");
  const pi = (t) => T(t.tr + PI3.tr, t.en + PI3.en, t.de + PI3.de);

  // ---------- 1) Teğet uzunluğu ----------
  const TG = { i: { min: 1, max: 7 }, k: { min: 1, max: 2 }, r: "k * pick(i, 3, 5, 6, 8, 9, 7, 4)", t: "k * pick(i, 4, 12, 8, 15, 12, 24, 3)", d: "k * pick(i, 5, 13, 10, 17, 15, 25, 5)" };
  add({
    id: "mat-12-teget-uzunluk", topic: "mat-geometri", level: 1,
    ...K({ ...TG, x: "t", d1: "d - r", d2: "d + r", d3: "t + 1", d4: "d" }, [],
      T("Şekilde O merkezli, {r} cm yarıçaplı çembere dışındaki P noktasından çizilen teğet çembere A noktasında değiyor. |PO| = {d} cm olduğuna göre |PA| kaç cm'dir?",
        "From the point P outside the circle with centre O and radius {r} cm, a tangent touches the circle at A. |PO| = {d} cm. How long is |PA|, in cm?",
        "Vom Punkt P außerhalb des Kreises mit Mittelpunkt O und Radius {r} cm berührt eine Tangente den Kreis in A. |PO| = {d} cm. Wie lang ist |PA|, in cm?"),
      S(["Teğet, değme noktasındaki yarıçapa diktir: OAP dik üçgen.", "|PA|² = |PO|² − |OA|² = {=d*d} − {=r*r} = {=t*t}.", "|PA| = {x} cm."],
        ["The tangent is perpendicular to the radius at the point of contact: OAP is a right triangle.", "|PA|² = |PO|² − |OA|² = {=d*d} − {=r*r} = {=t*t}.", "|PA| = {x} cm."],
        ["Die Tangente steht im Berührpunkt senkrecht auf dem Radius: OAP ist rechtwinklig.", "|PA|² = |PO|² − |OA|² = {=d*d} − {=r*r} = {=t*t}.", "|PA| = {x} cm."]), { unit: "cm" }),
    // Kurgular: teğet uzunluğu, merkeze uzaklık, çembere en kısa uzaklık, teğet dörtgeninin alanı, çevresi
    scenarios: [
      {},
      K({ ...TG, x: "d", d1: "t + r", d2: "t", d3: "d - 1", d4: "d + r" }, [],
        T("Yarıçapı {r} cm olan çembere P noktasından çizilen teğet parçasının uzunluğu |PA| = {t} cm'dir (şekil). P noktasının çemberin merkezine uzaklığı kaç cm'dir?",
          "The tangent segment from P to a circle of radius {r} cm has length |PA| = {t} cm (figure). How far is P from the centre of the circle, in cm?",
          "Der Tangentenabschnitt von P an einen Kreis mit Radius {r} cm ist |PA| = {t} cm lang (Abbildung). Wie weit ist P vom Kreismittelpunkt entfernt, in cm?"),
        S(["OA ⊥ PA olduğundan OAP dik üçgendir.", "|PO|² = {r}² + {t}² = {=r*r+t*t}.", "|PO| = {x} cm."],
          ["OA ⊥ PA, so OAP is a right triangle.", "|PO|² = {r}² + {t}² = {=r*r+t*t}.", "|PO| = {x} cm."],
          ["OA ⊥ PA, also ist OAP rechtwinklig.", "|PO|² = {r}² + {t}² = {=r*r+t*t}.", "|PO| = {x} cm."]), { unit: "cm" }),
      K({ ...TG, x: "d - r", d1: "r", d2: "d", d3: "abs(t - r) + d", d4: "d + r" }, [],
        T("P noktasından bir çembere çizilen teğet parçasının uzunluğu {t} cm, P noktasının çemberin merkezine uzaklığı {d} cm'dir (şekil). P noktasının çembere olan en kısa uzaklığı kaç cm'dir?",
          "The tangent segment from P to a circle is {t} cm long, and P is {d} cm from the centre (figure). What is the shortest distance from P to the circle, in cm?",
          "Der Tangentenabschnitt von P an einen Kreis ist {t} cm lang, P ist {d} cm vom Mittelpunkt entfernt (Abbildung). Wie groß ist der kürzeste Abstand von P zum Kreis, in cm?"),
        S(["Önce yarıçap: r² = {d}² − {t}² = {=r*r} ⇒ r = {r}.", "En kısa uzaklık, merkezden geçen doğru üzerinde: |PO| − r.", "{d} − {r} = {x} cm."],
          ["First the radius: r² = {d}² − {t}² = {=r*r} ⇒ r = {r}.", "The shortest distance lies along the line through the centre: |PO| − r.", "{d} − {r} = {x} cm."],
          ["Zuerst der Radius: r² = {d}² − {t}² = {=r*r} ⇒ r = {r}.", "Der kürzeste Abstand liegt auf der Geraden durch den Mittelpunkt: |PO| − r.", "{d} − {r} = {x} cm."]), { unit: "cm", level: 2 }),
      K({ ...TG, x: "r * t", d1: "r * t / 2", d2: "2 * r * t", d3: "2 * (r + t)", d4: "d * r" }, [],
        T("P noktasından O merkezli, {r} cm yarıçaplı çembere çizilen teğetler çembere A ve B noktalarında değiyor ve |PA| = {t} cm'dir (şekil). PAOB dörtgeninin alanı kaç cm²'dir?",
          "The tangents from P to the circle with centre O and radius {r} cm touch it at A and B, and |PA| = {t} cm (figure). What is the area of quadrilateral PAOB, in cm²?",
          "Die Tangenten von P an den Kreis mit Mittelpunkt O und Radius {r} cm berühren ihn in A und B, |PA| = {t} cm (Abbildung). Wie groß ist die Fläche des Vierecks PAOB, in cm²?"),
        S(["PAOB, PO köşegeniyle iki eş dik üçgene ayrılır: OAP ve OBP.", "Bir üçgen: {r} · {t} / 2 = {=r*t/2}.", "Alan = 2 · {=r*t/2} = {x} cm²."],
          ["PO splits PAOB into two congruent right triangles: OAP and OBP.", "One triangle: {r} · {t} / 2 = {=r*t/2}.", "Area = 2 · {=r*t/2} = {x} cm²."],
          ["PO teilt PAOB in zwei kongruente rechtwinklige Dreiecke: OAP und OBP.", "Ein Dreieck: {r} · {t} / 2 = {=r*t/2}.", "Fläche = 2 · {=r*t/2} = {x} cm²."]), { unit: "cm²", level: 2 }),
      K({ ...TG, x: "2 * (r + t)", d1: "r + t", d2: "2 * (d + r)", d3: "4 * t", d4: "2 * (r + t) + 2" }, [],
        T("O merkezli, {r} cm yarıçaplı çembere P noktasından çizilen teğetler çembere A ve B noktalarında değiyor; |PO| = {d} cm'dir (şekil). PAOB dörtgeninin çevresi kaç cm'dir?",
          "The tangents from P to the circle with centre O and radius {r} cm touch it at A and B; |PO| = {d} cm (figure). What is the perimeter of quadrilateral PAOB, in cm?",
          "Die Tangenten von P an den Kreis mit Mittelpunkt O und Radius {r} cm berühren ihn in A und B; |PO| = {d} cm (Abbildung). Wie groß ist der Umfang des Vierecks PAOB, in cm?"),
        S(["|PA|² = {d}² − {r}² = {=t*t} ⇒ |PA| = |PB| = {t}.", "Çevre = |PA| + |AO| + |OB| + |BP|.", "Çevre = 2 · ({t} + {r}) = {x} cm."],
          ["|PA|² = {d}² − {r}² = {=t*t} ⇒ |PA| = |PB| = {t}.", "Perimeter = |PA| + |AO| + |OB| + |BP|.", "Perimeter = 2 · ({t} + {r}) = {x} cm."],
          ["|PA|² = {d}² − {r}² = {=t*t} ⇒ |PA| = |PB| = {t}.", "Umfang = |PA| + |AO| + |OB| + |BP|.", "Umfang = 2 · ({t} + {r}) = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) En az malzemeli silindir ----------
  add({
    id: "mat-12-silindir-min", topic: "mat-analiz", level: 2,
    ...K({ r: { min: 2, max: 8 }, V: "6 * r * r * r", x: "r", d1: "2 * r", d2: "r + 1", d3: "3 * r", d4: "r * r" }, [],
      pi(T("Hacmi {V} cm³ olan kapalı, dik dairesel silindir biçiminde bir konserve kutusu en az malzemeyle (en küçük yüzey alanıyla) yapılmak isteniyor (şekil). Kutunun taban yarıçapı kaç cm olmalıdır?",
        "A closed can in the shape of a right circular cylinder with volume {V} cm³ is to use the least material (smallest surface area) (figure). What should the base radius be, in cm?",
        "Eine geschlossene Dose in Form eines geraden Kreiszylinders mit {V} cm³ Volumen soll mit möglichst wenig Material (kleinster Oberfläche) gebaut werden (Abbildung). Welchen Grundradius muss sie haben, in cm?")),
      S(["V = 3r²h = {V} ⇒ h = {V} / (3r²).", "S(r) = 2 · 3r² + 2 · 3r · h = 6r² + {=2*V}/r; S'(r) = 12r − {=2*V}/r².", "S'(r) = 0 ⇒ r³ = {=V/6} ⇒ r = {x} cm."],
        ["V = 3r²h = {V} ⇒ h = {V} / (3r²).", "S(r) = 2 · 3r² + 2 · 3r · h = 6r² + {=2*V}/r; S'(r) = 12r − {=2*V}/r².", "S'(r) = 0 ⇒ r³ = {=V/6} ⇒ r = {x} cm."],
        ["V = 3r²h = {V} ⇒ h = {V} / (3r²).", "S(r) = 2 · 3r² + 2 · 3r · h = 6r² + {=2*V}/r; S'(r) = 12r − {=2*V}/r².", "S'(r) = 0 ⇒ r³ = {=V/6} ⇒ r = {x} cm."]), { unit: "cm" }),
    // Kurgular: en iyi yarıçap, en iyi yükseklik, en küçük yüzey, üstü açık kutunun yüksekliği, türevin değeri
    scenarios: [
      {},
      K({ r: { min: 2, max: 8 }, V: "6 * r * r * r", x: "2 * r", d1: "r", d2: "4 * r", d3: "3 * r", d4: "r + 2" }, [],
        pi(T("Hacmi {V} cm³ olan kapalı silindir biçimli bir kutunun yüzey alanı en küçük olacak biçimde yapılıyor (şekil). Bu durumda kutunun yüksekliği kaç cm olur?",
          "A closed cylindrical can of volume {V} cm³ is made with the smallest possible surface area (figure). How tall is the can then, in cm?",
          "Eine geschlossene zylindrische Dose mit {V} cm³ wird mit möglichst kleiner Oberfläche gebaut (Abbildung). Wie hoch ist sie dann, in cm?")),
        S(["S(r) = 6r² + {=2*V}/r; S'(r) = 0 ⇒ r³ = {=V/6} ⇒ r = {r}.", "h = {V} / (3 · {=r*r}).", "h = {x} cm (yani h = 2r)."],
          ["S(r) = 6r² + {=2*V}/r; S'(r) = 0 ⇒ r³ = {=V/6} ⇒ r = {r}.", "h = {V} / (3 · {=r*r}).", "h = {x} cm (that is, h = 2r)."],
          ["S(r) = 6r² + {=2*V}/r; S'(r) = 0 ⇒ r³ = {=V/6} ⇒ r = {r}.", "h = {V} / (3 · {=r*r}).", "h = {x} cm (also h = 2r)."]), { unit: "cm" }),
      K({ r: { min: 2, max: 6 }, V: "6 * r * r * r", x: "18 * r * r", d1: "12 * r * r", d2: "6 * r * r", d3: "36 * r * r", d4: "18 * r * r + 6 * r" }, [],
        pi(T("Hacmi {V} cm³ olan kapalı silindir biçimli bir kutu için kullanılabilecek en az malzeme kaç cm²'dir (şekil)?",
          "What is the least amount of material, in cm², needed for a closed cylindrical can of volume {V} cm³ (figure)?",
          "Wie viel Material braucht man mindestens, in cm², für eine geschlossene zylindrische Dose mit {V} cm³ (Abbildung)?")),
        S(["En küçük yüzeyde r = {r}, h = {=2*r}.", "S = 2 · 3 · {r}² + 2 · 3 · {r} · {=2*r}.", "S = {=6*r*r} + {=12*r*r} = {x} cm²."],
          ["At the minimum r = {r}, h = {=2*r}.", "S = 2 · 3 · {r}² + 2 · 3 · {r} · {=2*r}.", "S = {=6*r*r} + {=12*r*r} = {x} cm²."],
          ["Im Minimum ist r = {r}, h = {=2*r}.", "S = 2 · 3 · {r}² + 2 · 3 · {r} · {=2*r}.", "S = {=6*r*r} + {=12*r*r} = {x} cm²."]), { unit: "cm²", level: 3 }),
      K({ r: { min: 2, max: 9 }, V: "3 * r * r * r", x: "r", d1: "2 * r", d2: "3 * r", d3: "r + 1", d4: "r * r" }, [],
        pi(T("Hacmi {V} cm³ olan, üstü açık silindir biçiminde bir saksı en az malzemeyle yapılmak isteniyor (şekil). Saksının yüksekliği kaç cm olmalıdır?",
          "An open-top cylindrical plant pot of volume {V} cm³ is to use the least material (figure). How tall should the pot be, in cm?",
          "Ein oben offener zylindrischer Blumentopf mit {V} cm³ soll mit möglichst wenig Material gebaut werden (Abbildung). Wie hoch muss er sein, in cm?")),
        S(["Üstü açık: S(r) = 3r² + 2 · 3r · h, h = {V} / (3r²) ⇒ S(r) = 3r² + {=2*V}/r.", "S'(r) = 6r − {=2*V}/r² = 0 ⇒ r³ = {=V/3} ⇒ r = {r}.", "h = {V} / (3 · {=r*r}) = {x} cm."],
          ["Open top: S(r) = 3r² + 2 · 3r · h, h = {V} / (3r²) ⇒ S(r) = 3r² + {=2*V}/r.", "S'(r) = 6r − {=2*V}/r² = 0 ⇒ r³ = {=V/3} ⇒ r = {r}.", "h = {V} / (3 · {=r*r}) = {x} cm."],
          ["Oben offen: S(r) = 3r² + 2 · 3r · h, h = {V} / (3r²) ⇒ S(r) = 3r² + {=2*V}/r.", "S'(r) = 6r − {=2*V}/r² = 0 ⇒ r³ = {=V/3} ⇒ r = {r}.", "h = {V} / (3 · {=r*r}) = {x} cm."]), { unit: "cm", level: 3 }),
      K({ R: { min: 1, max: 6 }, V: "6 * R * R * R", x: "21 * R", d1: "24 * R", d2: "3 * R", d3: "12 * R", d4: "27 * R" }, [],
        pi(T("Hacmi {V} cm³ olan kapalı silindir biçimli kutunun yüzey alanı S(r) = 6r² + {=2*V}/r ile veriliyor (şekil). S'({=2*R}) değeri kaçtır?",
          "The surface area of a closed cylindrical can of volume {V} cm³ is S(r) = 6r² + {=2*V}/r (figure). What is S'({=2*R})?",
          "Die Oberfläche einer geschlossenen zylindrischen Dose mit {V} cm³ ist S(r) = 6r² + {=2*V}/r (Abbildung). Wie groß ist S'({=2*R})?")),
        S(["S'(r) = 12r − {=2*V}/r².", "S'({=2*R}) = 12 · {=2*R} − {=2*V} / {=4*R*R}.", "S'({=2*R}) = {=24*R} − {=3*R} = {x}."],
          ["S'(r) = 12r − {=2*V}/r².", "S'({=2*R}) = 12 · {=2*R} − {=2*V} / {=4*R*R}.", "S'({=2*R}) = {=24*R} − {=3*R} = {x}."],
          ["S'(r) = 12r − {=2*V}/r².", "S'({=2*R}) = 12 · {=2*R} − {=2*V} / {=4*R*R}.", "S'({=2*R}) = {=24*R} − {=3*R} = {x}."]), { level: 2 }),
    ],
  });

  // ---------- 3) Daire dilimi ----------
  const DL = { i: { min: 1, max: 5 }, th: "pick(i, 30, 45, 60, 90, 120)", r: { min: 4, max: 20 } };
  add({
    id: "mat-12-daire-dilimi", topic: "mat-geometri", level: 1,
    ...K({ ...DL, x: "3 * r * r * th / 360", d1: "3 * r * r", d2: "r * th / 60", d3: "r * r * th / 360", d4: "3 * r * r * th / 180" }, ["round(3 * r * r * th / 360) == 3 * r * r * th / 360"],
      pi(T("Yarıçapı {r} cm olan bir pizzadan merkez açısı {th}° olan bir dilim kesiliyor (şekil). Dilimin alanı kaç cm²'dir?",
        "A slice with a central angle of {th}° is cut from a pizza of radius {r} cm (figure). What is the area of the slice, in cm²?",
        "Aus einer Pizza mit Radius {r} cm wird ein Stück mit Mittelpunktswinkel {th}° geschnitten (Abbildung). Wie groß ist die Fläche des Stücks, in cm²?")),
      S(["Daire dilimi alanı = πr² · α / 360°.", "= 3 · {=r*r} · {th} / 360.", "Alan = {x} cm²."],
        ["Sector area = πr² · α / 360°.", "= 3 · {=r*r} · {th} / 360.", "Area = {x} cm²."],
        ["Sektorfläche = πr² · α / 360°.", "= 3 · {=r*r} · {th} / 360.", "Fläche = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: dilim alanı, yay uzunluğu, dilim çevresi, alandan yarıçap, halka dilimi (yelpaze)
    scenarios: [
      {},
      K({ ...DL, x: "r * th / 60", d1: "3 * r * r * th / 360", d2: "2 * r", d3: "6 * r", d4: "r * th / 60 + r" }, ["round(r * th / 60) == r * th / 60"],
        pi(T("Yarıçapı {r} cm olan pizzadan kesilen dilimin merkez açısı {th}°'dir (şekil). Dilimin kenar (yay) uzunluğu kaç cm'dir?",
          "A slice cut from a pizza of radius {r} cm has a central angle of {th}° (figure). How long is its crust (arc), in cm?",
          "Ein Stück aus einer Pizza mit Radius {r} cm hat einen Mittelpunktswinkel von {th}° (Abbildung). Wie lang ist sein Rand (Bogen), in cm?")),
        S(["Yay uzunluğu = 2πr · α / 360°.", "= 2 · 3 · {r} · {th} / 360.", "Yay = {x} cm."],
          ["Arc length = 2πr · α / 360°.", "= 2 · 3 · {r} · {th} / 360.", "Arc = {x} cm."],
          ["Bogenlänge = 2πr · α / 360°.", "= 2 · 3 · {r} · {th} / 360.", "Bogen = {x} cm."]), { unit: "cm" }),
      K({ ...DL, x: "2 * r + r * th / 60", d1: "r * th / 60", d2: "2 * r", d3: "2 * r + r * th / 30", d4: "r + r * th / 60" }, ["round(r * th / 60) == r * th / 60"],
        pi(T("Yarıçapı {r} cm olan bir pastadan {th}°'lik bir dilim kesiliyor (şekil). Dilimin çevresi (iki düz kenar ve yay) kaç cm'dir?",
          "A {th}° slice is cut from a cake of radius {r} cm (figure). What is the perimeter of the slice (two straight edges and the arc), in cm?",
          "Aus einem Kuchen mit Radius {r} cm wird ein {th}°-Stück geschnitten (Abbildung). Wie groß ist der Umfang des Stücks (zwei gerade Kanten und Bogen), in cm?")),
        S(["İki düz kenar: 2 · {r} = {=2*r} cm.", "Yay: 2 · 3 · {r} · {th} / 360 = {=r*th/60} cm.", "Çevre = {=2*r} + {=r*th/60} = {x} cm."],
          ["Two straight edges: 2 · {r} = {=2*r} cm.", "Arc: 2 · 3 · {r} · {th} / 360 = {=r*th/60} cm.", "Perimeter = {=2*r} + {=r*th/60} = {x} cm."],
          ["Zwei gerade Kanten: 2 · {r} = {=2*r} cm.", "Bogen: 2 · 3 · {r} · {th} / 360 = {=r*th/60} cm.", "Umfang = {=2*r} + {=r*th/60} = {x} cm."]), { unit: "cm", level: 2 }),
      K({ i: { min: 1, max: 5 }, th: "pick(i, 30, 45, 60, 90, 120)", x: { min: 4, max: 20 }, A: "3 * x * x * th / 360", d1: "x * x", d2: "2 * x", d3: "A / x", d4: "x + 2" }, ["round(3 * x * x * th / 360) == 3 * x * x * th / 360"],
        pi(T("Merkez açısı {th}° olan bir daire diliminin alanı {A} cm²'dir (şekil). Dilimin yarıçapı kaç cm'dir?",
          "A sector with a central angle of {th}° has an area of {A} cm² (figure). What is its radius, in cm?",
          "Ein Kreissektor mit Mittelpunktswinkel {th}° hat eine Fläche von {A} cm² (Abbildung). Wie groß ist sein Radius, in cm?")),
        S(["{A} = 3 · r² · {th} / 360.", "r² = {A} · 360 / (3 · {th}) = {=x*x}.", "r = {x} cm."],
          ["{A} = 3 · r² · {th} / 360.", "r² = {A} · 360 / (3 · {th}) = {=x*x}.", "r = {x} cm."],
          ["{A} = 3 · r² · {th} / 360.", "r² = {A} · 360 / (3 · {th}) = {=x*x}.", "r = {x} cm."]), { unit: "cm", level: 2 }),
      K({ j: { min: 1, max: 3 }, th: "pick(j, 60, 90, 120)", R: { min: 10, max: 30 }, ri: { min: 2, max: 9 }, x: "3 * (R * R - ri * ri) * th / 360", d1: "3 * R * R * th / 360", d2: "3 * ri * ri * th / 360", d3: "3 * (R - ri) * (R - ri) * th / 360", d4: "3 * (R * R - ri * ri) * th / 360 + 3" }, ["round(3 * (R * R - ri * ri) * th / 360) == 3 * (R * R - ri * ri) * th / 360", "round(3 * ri * ri * th / 360) == 3 * ri * ri * th / 360", "R > ri + 4"],
        pi(T("Bir el yelpazesinin kumaşı, şekildeki gibi merkez açısı {th}° olan iki daire diliminin farkı biçimindedir: dış yarıçap {R} cm, iç yarıçap {ri} cm. Kumaşın alanı kaç cm²'dir?",
          "The fabric of a hand fan is the difference of two sectors with a central angle of {th}°, as shown: outer radius {R} cm, inner radius {ri} cm. What is the area of the fabric, in cm²?",
          "Der Stoff eines Handfächers ist wie abgebildet die Differenz zweier Sektoren mit Mittelpunktswinkel {th}°: Außenradius {R} cm, Innenradius {ri} cm. Wie groß ist die Stofffläche, in cm²?")),
        S(["Büyük dilim: 3 · {=R*R} · {th} / 360 = {=3*R*R*th/360}.", "Küçük dilim: 3 · {=ri*ri} · {th} / 360 = {=3*ri*ri*th/360}.", "Kumaş = {=3*R*R*th/360} − {=3*ri*ri*th/360} = {x} cm²."],
          ["Large sector: 3 · {=R*R} · {th} / 360 = {=3*R*R*th/360}.", "Small sector: 3 · {=ri*ri} · {th} / 360 = {=3*ri*ri*th/360}.", "Fabric = {=3*R*R*th/360} − {=3*ri*ri*th/360} = {x} cm²."],
          ["Großer Sektor: 3 · {=R*R} · {th} / 360 = {=3*R*R*th/360}.", "Kleiner Sektor: 3 · {=ri*ri} · {th} / 360 = {=3*ri*ri*th/360}.", "Stoff = {=3*R*R*th/360} − {=3*ri*ri*th/360} = {x} cm²."]), { unit: "cm²", level: 2 }),
    ],
  });
})();
