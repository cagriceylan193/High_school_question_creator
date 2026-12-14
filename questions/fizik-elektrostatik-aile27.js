// FİZİK · elektrostatik (11. sınıf, orta/zor) — aile-27 (#38 ikinci yarı): paralel levhalarda yük hareketi,
// elektriksel potansiyel enerji ve sığaç (eşdeğer sığa, yük paylaşımı).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile27.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const tam = (e) => "abs((" + e + ") - round(" + e + ")) < 0.000001";

  // ---------- ortak şekil: levhalar arası yük hareketi ----------
  // o: {dik (hareket yukarıdan aşağı), W (hareket ekseni uzunluğu), H, plates [{a, sg, delik}], par {a, q, et}, oklar [[a1, a2, b]],
  //     not [[a, b, metin]], dim [[a1, a2, metin]]}. a: hareket ekseni, b: ona dik eksen (levhalar b = 30..140).
  const kanal = (f, o) => {
    const dik = !!o.dik, W = o.W || 340, H = o.H || 190;
    const s = dik ? f.svg(H, W) : f.svg(W, H);
    const P = (a, b) => (dik ? [b, a] : [a, b]);
    const ln = (a1, b1, a2, b2, c) => { const p = P(a1, b1), q = P(a2, b2); return f.line(p[0], p[1], q[0], q[1], c); };
    const tx = (a, b, t, op) => { const p = P(a, b); return f.text(p[0], p[1], t, op); };
    (o.plates || []).forEach((pl) => {
      if (pl.delik) s.add(ln(pl.a, 30, pl.a, 76, "ln thick"), ln(pl.a, 94, pl.a, 140, "ln thick"));
      else s.add(ln(pl.a, 30, pl.a, 140, "ln thick"));
      if (pl.sg) s.add(tx(pl.a, 14, pl.sg, { size: 16, cls: "b" }));
    });
    if (o.kutu) s.add(...o.kutu.map((k) => { const p = P(k[0], k[1]), q = P(k[2], k[3]); return f.rect(Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1]), "thin", 4); }));
    (o.par || []).forEach((p) => { const c = P(p.a, p.b === undefined ? 85 : p.b); s.add(f.yuk(c[0], c[1], p.q, { r: 9, size: 13 })); });
    (o.oklar || []).forEach((k) => { const p = P(k[0], k[2] === undefined ? 85 : k[2]), q = P(k[1], k[2] === undefined ? 85 : k[2]); s.add(f.arrow(p[0], p[1], q[0], q[1], k[3] || "ln", 8)); });
    (o.not || []).forEach((k) => s.add(tx(k[0], k[1], k[2], k[3] || {})));
    (o.dim || []).forEach((k) => s.add(ln(k[0], 158, k[1], 158, "thin"), ln(k[0], 153, k[0], 163, "thin"), ln(k[1], 153, k[1], 163, "thin"),
      tx((k[0] + k[1]) / 2, 174, k[2], { cls: "mut" })));
    return s;
  };

  // ---------- Aile "elektrostatik-levha-hiz" (11 | elektrostatik | orta) ----------
  QB.add({
    id: "fiz11-elektrostatik-levha-hiz-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "elektrostatik-levha-hiz",
    unit: "V", decimals: 0,
    scenarios: [
      { // k1 elektron tabancası: çıkış hızından levhalar arası gerilim
        vars: { v: { values: [2, 3, 4, 5, 6, 8] } },
        where: [tieYok("2.84375 * v * v", 10)],
        decimals: 1,
        answer: "2.84375 * v * v",
        distractors: ["5.6875 * v * v", "1.421875 * v * v", "11.375 * v * v", "0.7109375 * v * v"],
        figure: (v, f) => kanal(f, { plates: [{ a: 60, sg: "−" }, { a: 240, sg: "+", delik: true }], par: [{ a: 78, q: -1 }],
          oklar: [[94, 222], [252, 322]], not: [[286, 62, "v = " + f.n(v.v) + "·10⁶ m/s", { halo: true }], [112, 118, "v_0 = 0"]] }),
        text: X((w) => w("Bir elektron tabancasında ilk hızı sıfır olan bir elektron, paralel iki levha arasındaki düzgün elektrik alanda hızlandırılıyor ve pozitif levhadaki delikten {v}·10⁶ m/s hızla çıkıyor. Elektronun kütlesi 9,1·10⁻³¹ kg, yükünün büyüklüğü 1,6·10⁻¹⁹ C'tur. Levhalar arasındaki potansiyel farkı kaç V'tur? (Elektrona yalnız elektrik kuvveti etki ediyor.)",
          "In an electron gun an electron starting from rest is accelerated by the uniform electric field between two parallel plates and leaves through the hole in the positive plate at {v}·10⁶ m/s. The electron's mass is 9.1·10⁻³¹ kg and its charge has magnitude 1.6·10⁻¹⁹ C. What is the potential difference between the plates, in V? (Only the electric force acts on the electron.)",
          "In einer Elektronenkanone wird ein Elektron aus der Ruhe im homogenen elektrischen Feld zwischen zwei parallelen Platten beschleunigt und verlässt die positive Platte durch ein Loch mit {v}·10⁶ m/s. Die Masse des Elektrons beträgt 9,1·10⁻³¹ kg, der Betrag seiner Ladung 1,6·10⁻¹⁹ C. Wie groß ist die Potenzialdifferenz zwischen den Platten in V? (Nur die elektrische Kraft wirkt auf das Elektron.)"),),
        steps: X((w) => [
          w("Elektrik kuvvetinin işi kinetik enerji kazandırır: e·V = ½·m·v².", "The work of the electric force becomes kinetic energy: e·V = ½·m·v².", "Die Arbeit der elektrischen Kraft wird zur kinetischen Energie: e·V = ½·m·v²."),
          w("V = m·v²/(2e) = 9,1·10⁻³¹·({v}·10⁶)²/(2·1,6·10⁻¹⁹) ≈ {=2.84375*v*v:1} V.", "V = m·v²/(2e) = 9.1·10⁻³¹·({v}·10⁶)²/(2·1.6·10⁻¹⁹) ≈ {=2.84375*v*v:1} V.", "V = m·v²/(2e) = 9,1·10⁻³¹·({v}·10⁶)²/(2·1,6·10⁻¹⁹) ≈ {=2.84375*v*v:1} V.")]),
      },
      { // k2 proton hızlandırıcının ilk bölümü
        vars: { v: { values: [100, 200, 300, 400, 500] } },
        where: [tieYok("0.00521875 * v * v", 1)],
        answer: "0.00521875 * v * v",
        distractors: ["0.0104375 * v * v", "0.002609375 * v * v", "0.0417 * v * v", "0.0013046875 * v * v"],
        figure: (v, f) => kanal(f, { plates: [{ a: 60, sg: "+" }, { a: 240, sg: "−", delik: true }], par: [{ a: 78, q: 1 }],
          oklar: [[94, 222], [252, 322]], not: [[286, 62, "v = " + f.n(v.v) + " km/s", { halo: true }], [112, 118, "v_0 = 0"]] }),
        text: X((w) => w("Bir proton hızlandırıcısının ilk bölümünde durgun hâlden bırakılan bir proton, paralel iki levha arasındaki düzgün elektrik alanla hızlandırılıp negatif levhadaki delikten {v} km/s hızla çıkıyor. Protonun kütlesi 1,67·10⁻²⁷ kg, yükü 1,6·10⁻¹⁹ C'tur. Levhalar arasındaki potansiyel farkı yaklaşık kaç V'tur?",
          "In the first stage of a proton accelerator a proton released from rest is accelerated by the uniform field between two parallel plates and leaves through the hole in the negative plate at {v} km/s. The proton's mass is 1.67·10⁻²⁷ kg and its charge is 1.6·10⁻¹⁹ C. What is the potential difference between the plates, approximately, in V?",
          "In der ersten Stufe eines Protonenbeschleunigers wird ein aus der Ruhe losgelassenes Proton im homogenen Feld zwischen zwei parallelen Platten beschleunigt und verlässt die negative Platte durch ein Loch mit {v} km/s. Die Masse des Protons beträgt 1,67·10⁻²⁷ kg, seine Ladung 1,6·10⁻¹⁹ C. Wie groß ist die Potenzialdifferenz zwischen den Platten ungefähr in V?")),
        steps: X((w) => [
          w("q·V = ½·m·v² (elektrik alanın yaptığı iş = kinetik enerji artışı).", "q·V = ½·m·v² (work done by the field = gain in kinetic energy).", "q·V = ½·m·v² (Arbeit des Feldes = Zuwachs der kinetischen Energie)."),
          w("V = m·v²/(2q) = 1,67·10⁻²⁷·({v}·10³)²/(2·1,6·10⁻¹⁹) ≈ {=0.00521875*v*v:0} V.", "V = m·v²/(2q) = 1.67·10⁻²⁷·({v}·10³)²/(2·1.6·10⁻¹⁹) ≈ {=0.00521875*v*v:0} V.", "V = m·v²/(2q) = 1,67·10⁻²⁷·({v}·10³)²/(2·1,6·10⁻¹⁹) ≈ {=0.00521875*v*v:0} V.")]),
      },
      { // k3 helyum çekirdeği, düşey hareket
        vars: { v: { values: [100, 200, 300, 400, 500] } },
        where: [tieYok("0.010375 * v * v", 1)],
        answer: "0.010375 * v * v",
        distractors: ["0.00518750 * v * v", "0.02075 * v * v", "0.0051875 * v * v * 2 * 2", "0.0025938 * v * v"],
        figure: (v, f) => kanal(f, { dik: true, W: 250, H: 185, plates: [{ a: 40, sg: "+" }, { a: 190, sg: "−", delik: true }], par: [{ a: 58, q: 2 }],
          oklar: [[72, 174], [202, 242]], not: [[222, 135, "v = " + f.n(v.v) + " km/s", { halo: true }]] }),
        text: X((w) => w("Bir iyon kaynağında durgun hâldeki bir helyum çekirdeği (He²⁺; kütlesi 6,64·10⁻²⁷ kg, yükü 3,2·10⁻¹⁹ C), düşey konumdaki paralel iki levha arasında aşağı doğru hızlandırılıp alttaki negatif levhanın deliğinden {v} km/s hızla çıkıyor. Levhalar arasındaki potansiyel farkı yaklaşık kaç V'tur? (Yerçekimi önemsizdir.)",
          "In an ion source a helium nucleus (He²⁺; mass 6.64·10⁻²⁷ kg, charge 3.2·10⁻¹⁹ C) at rest is accelerated downward between two horizontal parallel plates and leaves through the hole in the lower, negative plate at {v} km/s. What is the potential difference between the plates, approximately, in V? (Ignore gravity.)",
          "In einer Ionenquelle wird ein ruhender Heliumkern (He²⁺; Masse 6,64·10⁻²⁷ kg, Ladung 3,2·10⁻¹⁹ C) zwischen zwei waagerechten parallelen Platten nach unten beschleunigt und verlässt die untere, negative Platte durch ein Loch mit {v} km/s. Wie groß ist die Potenzialdifferenz zwischen den Platten ungefähr in V? (Schwerkraft vernachlässigen.)")),
        steps: X((w) => [
          w("Yük q = 2e = 3,2·10⁻¹⁹ C; q·V = ½·m·v².", "Charge q = 2e = 3.2·10⁻¹⁹ C; q·V = ½·m·v².", "Ladung q = 2e = 3,2·10⁻¹⁹ C; q·V = ½·m·v²."),
          w("V = m·v²/(2q) = 6,64·10⁻²⁷·({v}·10³)²/(2·3,2·10⁻¹⁹) ≈ {=0.010375*v*v:0} V.", "V = m·v²/(2q) = 6.64·10⁻²⁷·({v}·10³)²/(2·3.2·10⁻¹⁹) ≈ {=0.010375*v*v:0} V.", "V = m·v²/(2q) = 6,64·10⁻²⁷·({v}·10³)²/(2·3,2·10⁻¹⁹) ≈ {=0.010375*v*v:0} V.")]),
      },
      { // k4 uydu iyon motoru: ksenon iyonları, iyon odası + ızgara
        vars: { v: { values: [30, 40, 50] } },
        where: [tieYok("0.68125 * v * v", 1)],
        answer: "0.68125 * v * v",
        distractors: ["1.3625 * v * v", "0.340625 * v * v", "2.725 * v * v", "0.1703125 * v * v"],
        figure: (v, f) => kanal(f, { kutu: [[8, 40, 56, 130]], plates: [{ a: 62, sg: "+", delik: true }, { a: 240, sg: "−", delik: true }],
          par: [{ a: 30, q: 1, b: 62 }, { a: 30, q: 1, b: 85 }, { a: 30, q: 1, b: 108 }],
          oklar: [[74, 224], [252, 322]], not: [[32, 148, FC(f, "iyon odası", "ion chamber", "Ionenkammer"), { cls: "mut" }], [286, 62, "v = " + f.n(v.v) + " km/s", { halo: true }]] }),
        text: X((w) => w("Bir uydunun iyon motorunda ksenon iyonları (Xe⁺; kütlesi 2,18·10⁻²⁵ kg, yükü 1,6·10⁻¹⁹ C) iyon odasından durgun hâlde çıkıp iki ızgara arasındaki düzgün elektrik alanda hızlandırılıyor ve {v} km/s hızla motordan atılıyor. Izgaralar arasındaki potansiyel farkı yaklaşık kaç V'tur?",
          "In a satellite's ion engine, xenon ions (Xe⁺; mass 2.18·10⁻²⁵ kg, charge 1.6·10⁻¹⁹ C) leave the ion chamber at rest, are accelerated by the uniform field between two grids and are expelled at {v} km/s. What is the potential difference between the grids, approximately, in V?",
          "Im Ionentriebwerk eines Satelliten verlassen Xenon-Ionen (Xe⁺; Masse 2,18·10⁻²⁵ kg, Ladung 1,6·10⁻¹⁹ C) die Ionenkammer in Ruhe, werden im homogenen Feld zwischen zwei Gittern beschleunigt und mit {v} km/s ausgestoßen. Wie groß ist die Potenzialdifferenz zwischen den Gittern ungefähr in V?")),
        steps: X((w) => [
          w("Izgaralar arasında e·V = ½·m·v² (iyonun ilk kinetik enerjisi sıfır).", "Between the grids e·V = ½·m·v² (initial kinetic energy is zero).", "Zwischen den Gittern gilt e·V = ½·m·v² (Anfangsenergie null)."),
          w("V = m·v²/(2e) = 2,18·10⁻²⁵·({v}·10³)²/(2·1,6·10⁻¹⁹) ≈ {=0.68125*v*v:0} V.", "V = m·v²/(2e) = 2.18·10⁻²⁵·({v}·10³)²/(2·1.6·10⁻¹⁹) ≈ {=0.68125*v*v:0} V.", "V = m·v²/(2e) = 2,18·10⁻²⁵·({v}·10³)²/(2·1,6·10⁻¹⁹) ≈ {=0.68125*v*v:0} V.")]),
      },
      { // k5 elektrostatik boya: toz damlası, yatay levhalar
        vars: { m: { values: [0.2, 0.5, 1, 2] }, q: { values: [5, 10, 20] }, v: { values: [1, 2, 3] } },
        where: ["500 * m * v * v / q >= 20", "500 * m * v * v / q <= 3000", tieYok("500 * m * v * v / q", 1)],
        answer: "500 * m * v * v / q",
        distractors: ["1000 * m * v * v / q", "250 * m * v * v / q", "500 * m * v / q", "2000 * m * v * v / q"],
        figure: (v, f) => kanal(f, { dik: true, W: 250, H: 185, plates: [{ a: 40, sg: "−" }, { a: 190, sg: "+", delik: true }], par: [{ a: 58, q: -1 }],
          oklar: [[72, 174], [202, 242]], not: [[90, 138, "m = " + f.n(v.m) + " mg", {}], [118, 138, "q = " + f.n(v.q) + " nC", {}], [222, 135, "v = " + f.n(v.v) + " m/s", { halo: true }]] }),
        text: X((w) => w("Elektrostatik boya tabancasında kütlesi {m} mg, yükünün büyüklüğü {q} nC olan negatif yüklü bir boya damlası, yatay iki paralel levhanın üstteki negatif levhasından durgun hâlde bırakılıp alttaki pozitif levhanın deliğinden {v} m/s hızla çıkıyor. Levhalar arasındaki potansiyel farkı kaç V'tur? (Yerçekimi ve hava direnci önemsizdir.)",
          "In an electrostatic paint gun a negatively charged paint droplet of mass {m} mg and charge magnitude {q} nC is released from rest at the upper, negative plate of two horizontal parallel plates and leaves through the hole in the lower, positive plate at {v} m/s. What is the potential difference between the plates, in V? (Ignore gravity and air resistance.)",
          "In einer elektrostatischen Lackierpistole wird ein negativ geladener Lacktropfen der Masse {m} mg und mit der Ladung vom Betrag {q} nC an der oberen, negativen von zwei waagerechten parallelen Platten aus der Ruhe losgelassen und verlässt die untere, positive Platte durch ein Loch mit {v} m/s. Wie groß ist die Potenzialdifferenz zwischen den Platten in V? (Schwerkraft und Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Birimleri SI'ya çevir: m = {m}·10⁻⁶ kg, q = {q}·10⁻⁹ C. q·V = ½·m·v².", "Convert to SI: m = {m}·10⁻⁶ kg, q = {q}·10⁻⁹ C. q·V = ½·m·v².", "In SI umrechnen: m = {m}·10⁻⁶ kg, q = {q}·10⁻⁹ C. q·V = ½·m·v²."),
          w("V = m·v²/(2q) = {m}·10⁻⁶·{v}²/(2·{q}·10⁻⁹) = {=500*m*v*v/q:0} V.", "V = m·v²/(2q) = {m}·10⁻⁶·{v}²/(2·{q}·10⁻⁹) = {=500*m*v*v/q:0} V.", "V = m·v²/(2q) = {m}·10⁻⁶·{v}²/(2·{q}·10⁻⁹) = {=500*m*v*v/q:0} V.")]),
      },
    ],
  });

  // ---------- Aile "elektrostatik-levha-hiz" (11 | elektrostatik | zor): iki levha çifti ----------
  // Üç levha: P1 – P2 (delikli) – P3. Birinci bölge V1 ile hızlandırır; ikinci bölge V2, d2 ile yavaşlatır ya da hızlandırır.
  const ucLevha = (f, v, o) => kanal(f, { W: 340, H: 190,
    plates: [{ a: 50, sg: o.s1 }, { a: 170, sg: o.s2, delik: true }, { a: 290, sg: o.s3, delik: o.delik3 }],
    par: [{ a: 66, q: o.q }], oklar: [[80, 156], [182, o.ok2 || 270]].concat(o.ok3 || []),
    not: [[110, 14 + 6, "V_1 = " + f.n(v.V1) + " V", { cls: "mut" }]].concat(o.not || []), dim: o.dim || [] });
  QB.add({
    id: "fiz11-elektrostatik-levha-iki-bolge-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "elektrostatik-levha-hiz",
    unit: "mm", decimals: 1,
    scenarios: [
      { // k1 elektron: hızlandır, sonra karşı alanda durma uzaklığı
        vars: { V1: { values: [100, 200, 300, 400] }, V2: { values: [500, 600, 800, 1000] }, d2: { values: [2, 3, 4, 5] } },
        where: [tieYok("10 * V1 * d2 / V2", 10)],
        answer: "10 * V1 * d2 / V2",
        distractors: ["10 * V2 * d2 / V1", "10 * V1 * d2 / (V1 + V2)", "10 * d2 * V1 / (2 * V2)", "10 * d2 * (V2 - V1) / V2"],
        figure: (v, f) => ucLevha(f, v, { s1: "−", s2: "+", s3: "−", q: -1, ok2: 250, not: [[230, 14 + 6, "V_2 = " + f.n(v.V2) + " V", { cls: "mut" }]], dim: [[170, 290, "d_2 = " + f.n(v.d2) + " cm"]] }),
        text: X((w) => w("Bir elektron tabancasında ilk hızı sıfır olan elektron, aralarında {V1} V potansiyel farkı bulunan birinci levha çiftiyle hızlandırılıp ortadaki levhanın deliğinden geçiyor. Hemen ardından, aralarında {d2} cm uzaklık ve {V2} V potansiyel farkı bulunan ikinci levha çiftinin elektronu yavaşlatan düzgün alanına giriyor. Elektron ortadaki levhadan kaç mm uzaklıkta anlık olarak durur? (Yalnız elektrik kuvveti etki ediyor.)",
          "In an electron gun an electron starting from rest is accelerated by a first pair of plates with a potential difference of {V1} V and passes through the hole of the middle plate. It then enters the uniform field of a second pair of plates, {d2} cm apart with a potential difference of {V2} V, which decelerates it. At what distance from the middle plate, in mm, does the electron momentarily stop? (Only the electric force acts.)",
          "In einer Elektronenkanone wird ein Elektron aus der Ruhe durch ein erstes Plattenpaar mit der Potenzialdifferenz {V1} V beschleunigt und durchläuft das Loch der mittleren Platte. Danach gelangt es in das homogene, bremsende Feld eines zweiten Plattenpaars mit {d2} cm Abstand und der Potenzialdifferenz {V2} V. In welchem Abstand von der mittleren Platte kommt das Elektron in mm kurz zum Stillstand? (Nur die elektrische Kraft wirkt.)")),
        steps: X((w) => [
          w("Birinci bölgede kazanılan kinetik enerji: K = e·V₁ = {V1} eV.", "Kinetic energy gained in the first region: K = e·V₁ = {V1} eV.", "In der ersten Region gewonnene kinetische Energie: K = e·V₁ = {V1} eV."),
          w("İkinci bölgede E = V₂/d₂; durana dek e·E·x = K → x = V₁·d₂/V₂ = {=10*V1*d2/V2:1} mm.", "In the second region E = V₂/d₂; until it stops e·E·x = K → x = V₁·d₂/V₂ = {=10*V1*d2/V2:1} mm.", "In der zweiten Region ist E = V₂/d₂; bis zum Stillstand e·E·x = K → x = V₁·d₂/V₂ = {=10*V1*d2/V2:1} mm.")]),
      },
      { // k2 proton: ikinci bölgede x cm ilerleyince kinetik enerji (eV)
        vars: { V1: { values: [200, 400, 600, 800] }, V2: { values: [200, 400, 600, 800] }, d2: { values: [4, 6, 8] }, x: { values: [1, 2, 3, 4] } },
        where: ["x < d2", tam("V2 * x / d2")],
        unit: "eV", decimals: 0,
        answer: "V1 + V2 * x / d2",
        distractors: ["V1 + V2", "V2 * x / d2", "V1 + V2 * x", "V1 * V2 * x / d2"],
        figure: (v, f) => ucLevha(f, v, { s1: "+", s2: "0 V", s3: "−", q: 1, ok2: 260, not: [[230, 14 + 6, "V_2 = " + f.n(v.V2) + " V", { cls: "mut" }]], dim: [[170, 290, "d_2 = " + f.n(v.d2) + " cm"]] }),
        text: X((w) => w("Bir proton hızlandırıcısında ilk hızı sıfır olan proton, aralarında {V1} V potansiyel farkı bulunan birinci levha çiftiyle hızlandırılıp ortadaki levhanın deliğinden geçiyor. Sonra aralarında {d2} cm uzaklık ve {V2} V potansiyel farkı bulunan ikinci levha çiftinin protonu hızlandıran düzgün alanına giriyor. Proton ortadaki levhadan {x} cm ilerlediği anda kinetik enerjisi kaç eV'tur?",
          "In a proton accelerator a proton starting from rest is accelerated by a first pair of plates with a potential difference of {V1} V and passes through the hole of the middle plate. It then enters the uniform field of a second pair of plates, {d2} cm apart with a potential difference of {V2} V, which accelerates it further. What is the proton's kinetic energy, in eV, when it has travelled {x} cm beyond the middle plate?",
          "In einem Protonenbeschleuniger wird ein Proton aus der Ruhe durch ein erstes Plattenpaar mit der Potenzialdifferenz {V1} V beschleunigt und durchläuft das Loch der mittleren Platte. Danach gelangt es in das homogene, weiter beschleunigende Feld eines zweiten Plattenpaars mit {d2} cm Abstand und der Potenzialdifferenz {V2} V. Wie groß ist die kinetische Energie des Protons in eV, wenn es {x} cm hinter der mittleren Platte angelangt ist?")),
        steps: X((w) => [
          w("Birinci bölgede K₁ = e·V₁ = {V1} eV kazanır.", "In the first region it gains K₁ = e·V₁ = {V1} eV.", "In der ersten Region gewinnt es K₁ = e·V₁ = {V1} eV."),
          w("İkinci bölgede E = V₂/d₂; {x} cm'de kazanç e·E·x = {V2}·{x}/{d2} = {=V2*x/d2:0} eV. K = {=V1+V2*x/d2:0} eV.", "In the second region E = V₂/d₂; over {x} cm the gain is e·E·x = {V2}·{x}/{d2} = {=V2*x/d2:0} eV. K = {=V1+V2*x/d2:0} eV.", "In der zweiten Region ist E = V₂/d₂; auf {x} cm beträgt der Gewinn e·E·x = {V2}·{x}/{d2} = {=V2*x/d2:0} eV. K = {=V1+V2*x/d2:0} eV.")]),
      },
      { // k3 helyum çekirdeği: ikinci bölgeden çıkış enerjisi (keV)
        vars: { V1: { values: [600, 800, 1000, 1200] }, V2: { values: [200, 300, 400, 500] } },
        where: ["V1 > V2 + 200"],
        unit: "keV", decimals: 1,
        answer: "(V1 - V2) / 500",
        distractors: ["(V1 - V2) / 1000", "(V1 + V2) / 500", "V1 / 500", "(V1 - V2) / 250"],
        figure: (v, f) => ucLevha(f, v, { s1: "+", s2: "−", s3: "+", q: 2, delik3: true, ok2: 258, ok3: [[300, 332]], not: [[230, 14 + 6, "V_2 = " + f.n(v.V2) + " V", { cls: "mut" }]] }),
        text: X((w) => w("Bir helyum çekirdeği (He²⁺) ilk hızı sıfır olarak, aralarında {V1} V potansiyel farkı bulunan birinci levha çiftiyle hızlandırılıp ortadaki levhanın deliğinden geçiyor. Sonra aralarında {V2} V potansiyel farkı bulunan ikinci levha çiftinin çekirdeği yavaşlatan alanından geçip son levhanın deliğinden çıkıyor. Çekirdeğin çıkıştaki kinetik enerjisi kaç keV'tur?",
          "A helium nucleus (He²⁺) starting from rest is accelerated by a first pair of plates with a potential difference of {V1} V and passes through the hole of the middle plate. It then crosses the decelerating field of a second pair of plates with a potential difference of {V2} V and leaves through the hole of the last plate. What is the nucleus's kinetic energy at the exit, in keV?",
          "Ein Heliumkern (He²⁺) wird aus der Ruhe durch ein erstes Plattenpaar mit der Potenzialdifferenz {V1} V beschleunigt und durchläuft das Loch der mittleren Platte. Danach durchquert er das bremsende Feld eines zweiten Plattenpaars mit der Potenzialdifferenz {V2} V und verlässt es durch das Loch der letzten Platte. Wie groß ist die kinetische Energie des Kerns am Ausgang in keV?")),
        steps: X((w) => [
          w("q = 2e: birinci bölgede K₁ = 2e·V₁ = {=2*V1:0} eV kazanılır.", "q = 2e: in the first region K₁ = 2e·V₁ = {=2*V1:0} eV is gained.", "q = 2e: in der ersten Region werden K₁ = 2e·V₁ = {=2*V1:0} eV gewonnen."),
          w("İkinci bölgede 2e·V₂ = {=2*V2:0} eV kaybedilir: K = {=2*(V1-V2):0} eV = {=(V1-V2)/500:1} keV.", "In the second region 2e·V₂ = {=2*V2:0} eV is lost: K = {=2*(V1-V2):0} eV = {=(V1-V2)/500:1} keV.", "In der zweiten Region gehen 2e·V₂ = {=2*V2:0} eV verloren: K = {=2*(V1-V2):0} eV = {=(V1-V2)/500:1} keV.")]),
      },
      { // k4 ksenon iyonu: iki ızgarayla ardışık hızlandırma, çıkış hızı (km/s)
        vars: { V1: { values: [800, 1000, 1200] }, V2: { values: [300, 400, 500, 600] } },
        where: [tieYok("sqrt(1000000 * 3.2 / 2.18 * (V1 + V2)) / 1000", 10)],
        unit: "km/s", decimals: 1,
        answer: "sqrt(1000000 * 3.2 / 2.18 * (V1 + V2)) / 1000",
        distractors: ["sqrt(1000000 * 3.2 / 2.18 * V1) / 1000", "sqrt(1000000 * 3.2 / 2.18 * (V1 + V2) / 2) / 1000", "sqrt(1000000 * 3.2 / 2.18 * (V1 + V2)) / 500", "(sqrt(1000000 * 3.2 / 2.18 * V1) + sqrt(1000000 * 3.2 / 2.18 * V2)) / 1000"],
        figure: (v, f) => ucLevha(f, v, { s1: "+", s2: "0 V", s3: "−", q: 1, delik3: true, ok2: 260, ok3: [[300, 332]], not: [[230, 14 + 6, "V_2 = " + f.n(v.V2) + " V", { cls: "mut" }]] }),
        text: X((w) => w("Bir uydunun iyon motorunda durgun hâldeki ksenon iyonu (Xe⁺; kütlesi 2,18·10⁻²⁵ kg, yükü 1,6·10⁻¹⁹ C), önce aralarında {V1} V potansiyel farkı bulunan ızgaralarla hızlandırılıp ortadaki ızgaranın deliğinden geçiyor, sonra aralarında {V2} V potansiyel farkı bulunan ikinci ızgara çiftiyle daha da hızlandırılıp motordan atılıyor. İyonun çıkış hızı yaklaşık kaç km/s'dir?",
          "In a satellite's ion engine a xenon ion at rest (Xe⁺; mass 2.18·10⁻²⁵ kg, charge 1.6·10⁻¹⁹ C) is first accelerated by grids with a potential difference of {V1} V and passes through the hole of the middle grid, then accelerated further by a second pair of grids with a potential difference of {V2} V and expelled from the engine. What is the ion's exit speed, approximately, in km/s?",
          "Im Ionentriebwerk eines Satelliten wird ein ruhendes Xenon-Ion (Xe⁺; Masse 2,18·10⁻²⁵ kg, Ladung 1,6·10⁻¹⁹ C) zuerst durch Gitter mit der Potenzialdifferenz {V1} V beschleunigt und durchläuft das Loch des mittleren Gitters, dann durch ein zweites Gitterpaar mit {V2} V weiter beschleunigt und ausgestoßen. Wie groß ist die Austrittsgeschwindigkeit des Ions ungefähr in km/s?")),
        steps: X((w) => [
          w("Toplam kinetik enerji: K = e·(V₁ + V₂) = {=V1+V2:0} eV.", "Total kinetic energy: K = e·(V₁ + V₂) = {=V1+V2:0} eV.", "Gesamte kinetische Energie: K = e·(V₁ + V₂) = {=V1+V2:0} eV."),
          w("v = √(2K/m) = √(2·1,6·10⁻¹⁹·{=V1+V2:0}/2,18·10⁻²⁵) ≈ {=sqrt(1000000*3.2/2.18*(V1+V2))/1000:1} km/s.", "v = √(2K/m) = √(2·1.6·10⁻¹⁹·{=V1+V2:0}/2.18·10⁻²⁵) ≈ {=sqrt(1000000*3.2/2.18*(V1+V2))/1000:1} km/s.", "v = √(2K/m) = √(2·1,6·10⁻¹⁹·{=V1+V2:0}/2,18·10⁻²⁵) ≈ {=sqrt(1000000*3.2/2.18*(V1+V2))/1000:1} km/s.")]),
      },
      { // k5 alfa parçacığı ilk kinetik enerjiyle karşı alana giriyor
        vars: { K0: { values: [400, 600, 800, 1000, 1200] }, V2: { values: [300, 400, 500, 600] }, d2: { values: [3, 4, 5, 6] } },
        where: ["K0 / (2 * V2) < 0.9", "K0 / (2 * V2) > 0.15", tieYok("10 * d2 * K0 / (2 * V2)", 10)],
        answer: "10 * d2 * K0 / (2 * V2)",
        distractors: ["10 * d2 * K0 / V2", "10 * d2 * K0 / (4 * V2)", "10 * d2 * V2 / (2 * K0)", "10 * K0 / (2 * V2)"],
        figure: (v, f) => kanal(f, { W: 340, H: 190, plates: [{ a: 120, sg: "−", delik: true }, { a: 290, sg: "+" }], par: [{ a: 32, q: 2 }],
          oklar: [[46, 104], [132, 270]], not: [[75, 62, "K_0 = " + f.n(v.K0) + " eV", { halo: true }], [205, 20, "V_2 = " + f.n(v.V2) + " V", { cls: "mut" }]], dim: [[120, 290, "d_2 = " + f.n(v.d2) + " cm"]] }),
        text: X((w) => w("Radyoaktif bir kaynaktan çıkan bir alfa parçacığı (He²⁺) {K0} eV kinetik enerjiyle, aralarında {d2} cm uzaklık ve {V2} V potansiyel farkı bulunan paralel iki levhadan birincisindeki delikten girip ikinci levhanın itici alanında ilerliyor. Alfa parçacığı girdiği levhadan kaç mm uzaklıkta anlık olarak durur?",
          "An alpha particle (He²⁺) from a radioactive source with kinetic energy {K0} eV enters through the hole in the first of two parallel plates, {d2} cm apart with a potential difference of {V2} V, and moves in the repelling field of the second plate. At what distance from the plate it entered, in mm, does the alpha particle momentarily stop?",
          "Ein Alphateilchen (He²⁺) aus einer radioaktiven Quelle tritt mit der kinetischen Energie {K0} eV durch das Loch der ersten von zwei parallelen Platten (Abstand {d2} cm, Potenzialdifferenz {V2} V) ein und bewegt sich im abstoßenden Feld der zweiten Platte. In welchem Abstand von der Eintrittsplatte kommt das Alphateilchen in mm kurz zum Stillstand?")),
        steps: X((w) => [
          w("E = V₂/d₂ ve alfa parçacığına etki eden kuvvet F = 2e·E.", "E = V₂/d₂ and the force on the alpha particle is F = 2e·E.", "E = V₂/d₂ und die Kraft auf das Alphateilchen ist F = 2e·E."),
          w("Durana dek F·x = K₀ → x = K₀·d₂/(2e·V₂) = {=K0*d2/(2*V2):2} cm = {=10*d2*K0/(2*V2):1} mm.", "Until it stops F·x = K₀ → x = K₀·d₂/(2e·V₂) = {=K0*d2/(2*V2):2} cm = {=10*d2*K0/(2*V2):1} mm.", "Bis zum Stillstand F·x = K₀ → x = K₀·d₂/(2e·V₂) = {=K0*d2/(2*V2):2} cm = {=10*d2*K0/(2*V2):1} mm.")]),
      },
    ],
  });

  // ---------- ortak şekil: iki noktasal yük (araları r) ----------
  // o: {a: [x, işaret, ad, yarıçap], b: [...], r: "r = ?", not: [[x, y, metin]], ok: [[x1, x2, y]]}
  const ikiYuk = (f, o) => {
    const s = f.svg(340, 160);
    s.add(f.yuk(o.a[0], 60, o.a[1], { r: o.a[3] || 13, et: o.a[2], etDy: 28 }), f.yuk(o.b[0], 60, o.b[1], { r: o.b[3] || 13, et: o.b[2], etDy: 28 }),
      f.dimH(o.a[0], o.b[0], 116, o.r, false, true));
    (o.ok || []).forEach((k) => s.add(f.arrow(k[0], k[2], k[1], k[2], "ln", 8)));
    (o.not || []).forEach((k) => s.add(f.text(k[0], k[1], k[2], k[3] || {})));
    return s;
  };

  // ---------- Aile "elektrostatik-pot-enerji" (11 | elektrostatik | orta): potansiyel enerjiden uzaklık ----------
  QB.add({
    id: "fiz11-elektrostatik-pot-enerji-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "elektrostatik-pot-enerji",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 iki yalıtkan küre, itici
        vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6] }, U: { values: [90, 120, 180, 225, 360, 450] } },
        where: ["900 * q1 * q2 / U >= 5", "900 * q1 * q2 / U <= 60", tieYok("900 * q1 * q2 / U", 10)],
        answer: "900 * q1 * q2 / U",
        distractors: ["1800 * q1 * q2 / U", "450 * q1 * q2 / U", "9000 * q1 * q2 / U", "100 * q1 * q2 / U"],
        figure: (v, f) => ikiYuk(f, { a: [70, 1, "q_1 = " + f.n(v.q1) + " μC"], b: [270, 1, "q_2 = " + f.n(v.q2) + " μC"], r: "r = ?", not: [[170, 146, "U = " + f.n(v.U) + " mJ"]] }),
        text: X((w) => w("Havada birbirinden r uzaklıkta duran, yükleri +{q1} μC ve +{q2} μC olan iki küçük yalıtkan kürenin oluşturduğu sistemin elektriksel potansiyel enerjisi {U} mJ'dür. Küreler arasındaki uzaklık kaç cm'dir? (k = 9·10⁹ N·m²/C²)",
          "The electric potential energy of a system of two small insulating spheres in air, carrying charges +{q1} μC and +{q2} μC at a distance r apart, is {U} mJ. What is the distance between the spheres, in cm? (k = 9·10⁹ N·m²/C²)",
          "Die elektrische potenzielle Energie eines Systems aus zwei kleinen isolierenden Kugeln in Luft mit den Ladungen +{q1} μC und +{q2} μC im Abstand r beträgt {U} mJ. Wie groß ist der Abstand der Kugeln in cm? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("İki noktasal yükün potansiyel enerjisi U = k·q₁·q₂/r.", "The potential energy of two point charges is U = k·q₁·q₂/r.", "Die potenzielle Energie zweier Punktladungen ist U = k·q₁·q₂/r."),
          w("r = k·q₁·q₂/U = 9·10⁹·{q1}·10⁻⁶·{q2}·10⁻⁶/({U}·10⁻³) = {=900*q1*q2/U:1} cm.", "r = k·q₁·q₂/U = 9·10⁹·{q1}·10⁻⁶·{q2}·10⁻⁶/({U}·10⁻³) = {=900*q1*q2/U:1} cm.", "r = k·q₁·q₂/U = 9·10⁹·{q1}·10⁻⁶·{q2}·10⁻⁶/({U}·10⁻³) = {=900*q1*q2/U:1} cm.")]),
      },
      { // k2 zıt işaretli küreler: U negatif
        vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 6] }, U: { values: [90, 120, 180, 225, 360, 450] } },
        where: ["900 * q1 * q2 / U >= 5", "900 * q1 * q2 / U <= 60", tieYok("900 * q1 * q2 / U", 10)],
        answer: "900 * q1 * q2 / U",
        distractors: ["1800 * q1 * q2 / U", "450 * q1 * q2 / U", "9000 * q1 * q2 / U", "900 * (q1 + q2) / U"],
        figure: (v, f) => ikiYuk(f, { a: [70, -1, "q_1 = −" + f.n(v.q1) + " μC"], b: [270, 1, "q_2 = +" + f.n(v.q2) + " μC"], r: "r = ?", not: [[170, 146, "U = −" + f.n(v.U) + " mJ"]], ok: [[140, 180, 34], [200, 160, 34]] }),
        text: X((w) => w("Bir statik elektrik deneyinde, yalıtkan bir tabana sabitlenmiş zıt işaretli iki iletken küreden birinin yükü −{q1} μC, diğerinin yükü +{q2} μC'dur. Öğrenci, kürelerin birbirine uyguladığı çekim nedeniyle sistemin elektriksel potansiyel enerjisini −{U} mJ buluyor. Kürelerin merkezleri arasındaki uzaklık kaç cm'dir? (k = 9·10⁹ N·m²/C²)",
          "Two small spheres fixed on an insulating base, with charges −{q1} μC and +{q2} μC, form a system whose electric potential energy is −{U} mJ. What is the distance between the spheres, in cm? (k = 9·10⁹ N·m²/C²)",
          "Zwei auf einer isolierenden Unterlage befestigte kleine Kugeln mit den Ladungen −{q1} μC und +{q2} μC bilden ein System mit der elektrischen potenziellen Energie −{U} mJ. Wie groß ist der Abstand der Kugeln in cm? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Zıt yükler için U = k·q₁·q₂/r negatiftir; büyüklükler alınır: |U| = k·|q₁|·|q₂|/r.", "For opposite charges U = k·q₁·q₂/r is negative; use magnitudes: |U| = k·|q₁|·|q₂|/r.", "Bei ungleichnamigen Ladungen ist U = k·q₁·q₂/r negativ; mit Beträgen: |U| = k·|q₁|·|q₂|/r."),
          w("r = 9·10⁹·{q1}·10⁻⁶·{q2}·10⁻⁶/({U}·10⁻³) = {=900*q1*q2/U:1} cm.", "r = 9·10⁹·{q1}·10⁻⁶·{q2}·10⁻⁶/({U}·10⁻³) = {=900*q1*q2/U:1} cm.", "r = 9·10⁹·{q1}·10⁻⁶·{q2}·10⁻⁶/({U}·10⁻³) = {=900*q1*q2/U:1} cm.")]),
      },
      { // k3 hidrojen atomu: proton–elektron
        vars: { U: { values: [3.4, 6.8, 13.6, 27.2] } },
        unit: "pm", decimals: 0,
        where: [tieYok("1440 / U", 1)],
        answer: "1440 / U",
        distractors: ["2880 / U", "720 / U", "14400 / U", "1440 / (2 * U)"],
        figure: (v, f) => ikiYuk(f, { a: [70, 1, "p⁺", 14], b: [270, -1, "e⁻", 9], r: "r = ?", not: [[170, 146, "U = −" + f.n(v.U) + " eV"]] }),
        text: X((w) => w("Bir hidrojen atomunda proton ile elektronun elektriksel potansiyel enerjisi −{U} eV olduğunda aralarındaki uzaklık kaç pm'dir? (k·e² = 1,44 eV·nm; 1 nm = 1000 pm)",
          "In a hydrogen atom the electric potential energy of the proton and the electron is −{U} eV. What is the distance between them, in pm? (k·e² = 1.44 eV·nm; 1 nm = 1000 pm)",
          "In einem Wasserstoffatom beträgt die elektrische potenzielle Energie von Proton und Elektron −{U} eV. Wie groß ist ihr Abstand in pm? (k·e² = 1,44 eV·nm; 1 nm = 1000 pm)")),
        steps: X((w) => [
          w("|U| = k·e²/r olduğundan r = k·e²/|U|.", "Since |U| = k·e²/r, r = k·e²/|U|.", "Wegen |U| = k·e²/r gilt r = k·e²/|U|."),
          w("r = 1,44 eV·nm/{U} eV = {=1.44/U:3} nm = {=1440/U:0} pm.", "r = 1.44 eV·nm/{U} eV = {=1.44/U:3} nm = {=1440/U:0} pm.", "r = 1,44 eV·nm/{U} eV = {=1.44/U:3} nm = {=1440/U:0} pm.")]),
      },
      { // k4 boya tozu: nC / µJ / mm
        vars: { q1: { values: [10, 20, 30] }, q2: { values: [10, 20, 40] }, U: { values: [90, 180, 360, 450, 900] } },
        where: ["9 * q1 * q2 / U >= 2", "9 * q1 * q2 / U <= 80", tieYok("9 * q1 * q2 / U", 10)],
        unit: "mm", decimals: 1,
        answer: "9 * q1 * q2 / U",
        distractors: ["18 * q1 * q2 / U", "4.5 * q1 * q2 / U", "90 * q1 * q2 / U", "0.9 * q1 * q2 / U"],
        figure: (v, f) => ikiYuk(f, { a: [70, -1, "q_1 = " + f.n(v.q1) + " nC", 10], b: [270, -1, "q_2 = " + f.n(v.q2) + " nC", 10], r: "r = ?", not: [[170, 146, "U = " + f.n(v.U) + " μJ"]] }),
        text: X((w) => w("Bir fotokopi makinesinde yüklü iki toner tozu parçacığı −{q1} nC ve −{q2} nC yüke sahiptir. İkisinin oluşturduğu sistemin elektriksel potansiyel enerjisi {U} μJ ise parçacıklar arasındaki uzaklık kaç mm'dir? (k = 9·10⁹ N·m²/C²)",
          "In a photocopier two charged toner particles carry −{q1} nC and −{q2} nC. If the electric potential energy of the pair is {U} μJ, what is the distance between the particles, in mm? (k = 9·10⁹ N·m²/C²)",
          "In einem Kopierer tragen zwei geladene Tonerteilchen −{q1} nC und −{q2} nC. Beträgt die elektrische potenzielle Energie des Paares {U} μJ, wie groß ist dann der Abstand der Teilchen in mm? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Aynı işaretli yüklerde U = k·q₁·q₂/r pozitiftir.", "For like charges U = k·q₁·q₂/r is positive.", "Bei gleichnamigen Ladungen ist U = k·q₁·q₂/r positiv."),
          w("r = 9·10⁹·{q1}·10⁻⁹·{q2}·10⁻⁹/({U}·10⁻⁶) m = {=9*q1*q2/U:1} mm.", "r = 9·10⁹·{q1}·10⁻⁹·{q2}·10⁻⁹/({U}·10⁻⁶) m = {=9*q1*q2/U:1} mm.", "r = 9·10⁹·{q1}·10⁻⁹·{q2}·10⁻⁹/({U}·10⁻⁶) m = {=9*q1*q2/U:1} mm.")]),
      },
      { // k5 alfa parçacığı altın çekirdeğine yaklaşıyor: en yakın uzaklık
        vars: { K: { values: [4, 5, 6, 7.5] } },
        unit: "fm", decimals: 1,
        where: [tieYok("227.52 / K", 10)],
        answer: "227.52 / K",
        distractors: ["455.04 / K", "113.76 / K", "2275.2 / K", "1.44 * 79 / K"],
        figure: (v, f) => ikiYuk(f, { a: [70, 2, "α", 11], b: [270, 79, "Au", 17], r: "r_{min} = ?", not: [[170, 146, "K = " + f.n(v.K) + " MeV"]], ok: [[90, 140, 34]] }),
        text: X((w) => w("Bir alfa parçacığı (+2e), çok uzaktan durgun kabul edilen bir altın çekirdeğine (+79e) doğru {K} MeV kinetik enerjiyle doğrudan fırlatılıyor. Alfa parçacığı çekirdeğe en çok kaç fm yaklaşır? (k·e² = 1,44 MeV·fm; çekirdek sabit kabul edilir.)",
          "An alpha particle (+2e) is fired from far away straight at a gold nucleus (+79e), assumed at rest, with a kinetic energy of {K} MeV. How close, in fm, does the alpha particle get to the nucleus? (k·e² = 1.44 MeV·fm; the nucleus is taken as fixed.)",
          "Ein Alphateilchen (+2e) wird aus großer Entfernung mit einer kinetischen Energie von {K} MeV direkt auf einen als ruhend angenommenen Goldkern (+79e) geschossen. Wie nahe kommt das Alphateilchen dem Kern in fm? (k·e² = 1,44 MeV·fm; der Kern gilt als fest.)")),
        steps: X((w) => [
          w("En yakın noktada alfa durur: tüm kinetik enerji potansiyel enerjiye dönüşür, U = K = {K} MeV.", "At the closest point the alpha stops: all kinetic energy becomes potential energy, U = K = {K} MeV.", "Im nächsten Punkt steht das Alphateilchen still: die gesamte kinetische Energie wird potenzielle Energie, U = K = {K} MeV."),
          w("U = k·(2e)(79e)/r → r = 1,44·2·79/{K} = {=227.52/K:1} fm.", "U = k·(2e)(79e)/r → r = 1.44·2·79/{K} = {=227.52/K:1} fm.", "U = k·(2e)(79e)/r → r = 1,44·2·79/{K} = {=227.52/K:1} fm.")]),
      },
    ],
  });

  // ---------- Aile "elektrostatik-pot-enerji" (11 | elektrostatik | zor): serbest bırakılan iki yüklü cisim ----------
  // İki yüklü cisim durgun hâlden bırakılır; potansiyel enerji azalması kinetik enerjiye, momentum korunumu hızlara dağıtır.
  const serbest = (f, o) => {
    const s = f.svg(340, 170);
    s.add(f.line(20, 98, 320, 98, "thin"),
      f.yuk(130, 70, o.s1 || 1, { r: 14, et: o.e1, etDy: 40 }), f.yuk(210, 70, o.s2 || 1, { r: 14, et: o.e2, etDy: 40 }),
      f.arrow(110, 70, 60, 70, "ln", 8), f.arrow(230, 70, 280, 70, "ln", 8), f.dimH(130, 210, 24, o.r, false, true));
    if (o.not) s.add(f.text(170, 150, o.not, { cls: "mut" }));
    return s;
  };
  QB.add({
    id: "fiz11-elektrostatik-pot-enerji-serbest-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "elektrostatik-pot-enerji",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 yalıtkan yatay masada iki küre, çok uzağa
        vars: { q1: { values: [2, 3, 4, 5] }, q2: { values: [3, 4, 5] }, r1: { values: [10, 20, 30] }, m1: { values: [20, 40, 60] }, m2: { values: [40, 80, 100, 120] } },
        where: ["m1 != m2", "1800 * q1 * q2 * m2 / (r1 * m1 * (m1 + m2)) >= 1", "1800 * q1 * q2 * m2 / (r1 * m1 * (m1 + m2)) <= 225", tieYok("sqrt(1800 * q1 * q2 * m2 / (r1 * m1 * (m1 + m2)))", 10)],
        answer: "sqrt(1800 * q1 * q2 * m2 / (r1 * m1 * (m1 + m2)))",
        distractors: ["sqrt(1800 * q1 * q2 * m1 / (r1 * m2 * (m1 + m2)))", "sqrt(1800 * q1 * q2 / (r1 * m1))", "sqrt(900 * q1 * q2 / (r1 * m1))", "sqrt(1800 * q1 * q2 / (r1 * (m1 + m2)))"],
        figure: (v, f) => serbest(f, { e1: "m_1 = " + f.n(v.m1) + " g", e2: "m_2 = " + f.n(v.m2) + " g", r: "r_1 = " + f.n(v.r1) + " cm", not: FC(f, "q_1 = +" + f.n(v.q1) + " μC, q_2 = +" + f.n(v.q2) + " μC", "q_1 = +" + f.n(v.q1) + " μC, q_2 = +" + f.n(v.q2) + " μC", "q_1 = +" + f.n(v.q1) + " μC, q_2 = +" + f.n(v.q2) + " μC") }),
        text: X((w) => w("Sürtünmesiz yatay bir masada, aralarında {r1} cm uzaklık bulunan ve yükleri +{q1} μC ile +{q2} μC olan {m1} g ve {m2} g kütleli iki küçük küre durgun hâlden serbest bırakılıyor. Küreler birbirinden çok uzaklaştığında {m1} g kütleli kürenin hızı kaç m/s olur? (k = 9·10⁹ N·m²/C²)",
          "On a frictionless horizontal table two small spheres of {m1} g and {m2} g, with charges +{q1} μC and +{q2} μC and {r1} cm apart, are released from rest. When the spheres are very far apart, what is the speed of the {m1} g sphere, in m/s? (k = 9·10⁹ N·m²/C²)",
          "Auf einem reibungsfreien waagerechten Tisch werden zwei kleine Kugeln der Massen {m1} g und {m2} g mit den Ladungen +{q1} μC und +{q2} μC im Abstand {r1} cm aus der Ruhe losgelassen. Wie groß ist die Geschwindigkeit der {m1}-g-Kugel in m/s, wenn die Kugeln sehr weit voneinander entfernt sind? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Enerji: U = k·q₁·q₂/r₁ = {=0.9*q1*q2/r1:2} J sistemin toplam kinetik enerjisi olur: ½·m₁·v₁² + ½·m₂·v₂² = U.", "Energy: U = k·q₁·q₂/r₁ = {=0.9*q1*q2/r1:2} J becomes the total kinetic energy: ½·m₁·v₁² + ½·m₂·v₂² = U.", "Energie: U = k·q₁·q₂/r₁ = {=0.9*q1*q2/r1:2} J wird zur gesamten kinetischen Energie: ½·m₁·v₁² + ½·m₂·v₂² = U."),
          w("Momentum korunumu: m₁·v₁ = m₂·v₂. İkisi birlikte çözülünce v₁ = √(2U·m₂/(m₁(m₁ + m₂))) = {=sqrt(1800*q1*q2*m2/(r1*m1*(m1+m2))):1} m/s.", "Momentum conservation: m₁·v₁ = m₂·v₂. Solving both gives v₁ = √(2U·m₂/(m₁(m₁ + m₂))) = {=sqrt(1800*q1*q2*m2/(r1*m1*(m1+m2))):1} m/s.", "Impulserhaltung: m₁·v₁ = m₂·v₂. Beide zusammen ergeben v₁ = √(2U·m₂/(m₁(m₁ + m₂))) = {=sqrt(1800*q1*q2*m2/(r1*m1*(m1+m2))):1} m/s.")]),
      },
      { // k2 iyon çifti, nm / u / km/s
        vars: { m1: { values: [7, 23, 39] }, m2: { values: [23, 39, 85] }, r1: { values: [0.2, 0.3, 0.4, 0.5] } },
        where: ["m1 != m2", tieYok("sqrt(277.59 * m2 / (r1 * m1 * (m1 + m2)))", 10)],
        unit: "km/s",
        answer: "sqrt(277.59 * m2 / (r1 * m1 * (m1 + m2)))",
        distractors: ["sqrt(277.59 * m1 / (r1 * m2 * (m1 + m2)))", "sqrt(277.59 / (r1 * m1))", "sqrt(138.795 / (r1 * m1))", "sqrt(277.59 / (r1 * (m1 + m2)))"],
        figure: (v, f) => serbest(f, { e1: "m_1 = " + f.n(v.m1) + " u", e2: "m_2 = " + f.n(v.m2) + " u", r: "r_1 = " + f.n(v.r1) + " nm", not: "+e, +e" }),
        text: X((w) => w("Bir iyon tuzağında, aralarında {r1} nm uzaklık bulunan {m1} u ve {m2} u kütleli iki tek değerlikli pozitif iyon (yükleri +e) durgun hâlden bırakılıyor. İyonlar birbirinden çok uzaklaştığında {m1} u kütleli iyonun hızı kaç km/s olur? (k·e² = 2,304·10⁻²⁸ J·m; 1 u = 1,66·10⁻²⁷ kg)",
          "In an ion trap two singly charged positive ions (charge +e) of {m1} u and {m2} u, {r1} nm apart, are released from rest. When the ions are very far apart, what is the speed of the {m1} u ion, in km/s? (k·e² = 2.304·10⁻²⁸ J·m; 1 u = 1.66·10⁻²⁷ kg)",
          "In einer Ionenfalle werden zwei einfach positiv geladene Ionen (Ladung +e) der Massen {m1} u und {m2} u im Abstand {r1} nm aus der Ruhe losgelassen. Wie groß ist die Geschwindigkeit des {m1}-u-Ions in km/s, wenn die Ionen sehr weit voneinander entfernt sind? (k·e² = 2,304·10⁻²⁸ J·m; 1 u = 1,66·10⁻²⁷ kg)")),
        steps: X((w) => [
          w("U = k·e²/r₁ = 2,304·10⁻²⁸/({r1}·10⁻⁹) = {=2.304e-19/r1*1e19:2}·10⁻¹⁹ J toplam kinetik enerjiye dönüşür.", "U = k·e²/r₁ = 2.304·10⁻²⁸/({r1}·10⁻⁹) = {=2.304e-19/r1*1e19:2}·10⁻¹⁹ J becomes the total kinetic energy.", "U = k·e²/r₁ = 2,304·10⁻²⁸/({r1}·10⁻⁹) = {=2.304e-19/r1*1e19:2}·10⁻¹⁹ J wird zur gesamten kinetischen Energie."),
          w("Momentum korunumu ile v₁ = √(2U·m₂/(m₁(m₁ + m₂))) = {=sqrt(277.59*m2/(r1*m1*(m1+m2))):1} km/s.", "With momentum conservation v₁ = √(2U·m₂/(m₁(m₁ + m₂))) = {=sqrt(277.59*m2/(r1*m1*(m1+m2))):1} km/s.", "Mit der Impulserhaltung folgt v₁ = √(2U·m₂/(m₁(m₁ + m₂))) = {=sqrt(277.59*m2/(r1*m1*(m1+m2))):1} km/s.")]),
      },
      { // k3 sonlu uzaklıkta: r1'den r2'ye
        vars: { q1: { values: [3, 4, 5] }, q2: { values: [4, 5, 6] }, r1: { values: [10, 15, 20] }, r2: { values: [30, 40, 60] }, m1: { values: [30, 50, 60] }, m2: { values: [60, 90, 150] } },
        where: ["m1 != m2", "r2 > r1 + 10", tieYok("sqrt(1800 * q1 * q2 * (1 / r1 - 1 / r2) * m2 / (m1 * (m1 + m2)))", 10), "1800 * q1 * q2 * (1 / r1 - 1 / r2) * m2 / (m1 * (m1 + m2)) <= 150"],
        answer: "sqrt(1800 * q1 * q2 * (1 / r1 - 1 / r2) * m2 / (m1 * (m1 + m2)))",
        distractors: ["sqrt(1800 * q1 * q2 * (1 / r1) * m2 / (m1 * (m1 + m2)))", "sqrt(1800 * q1 * q2 * (1 / r1 - 1 / r2) / m1)", "sqrt(1800 * q1 * q2 * (1 / r1 - 1 / r2) * m1 / (m2 * (m1 + m2)))", "sqrt(1800 * q1 * q2 * (1 / r1 + 1 / r2) * m2 / (m1 * (m1 + m2)))"],
        figure: (v, f) => serbest(f, { e1: "m_1 = " + f.n(v.m1) + " g", e2: "m_2 = " + f.n(v.m2) + " g", r: "r_1 = " + f.n(v.r1) + " cm", not: "r_2 = " + f.n(v.r2) + " cm" }),
        text: X((w) => w("Yalıtkan, sürtünmesiz bir yatay rayda, yükleri +{q1} μC ve +{q2} μC olan {m1} g ve {m2} g kütleli iki küçük kızak, aralarında {r1} cm uzaklık varken durgun hâlden serbest bırakılıyor. Aralarındaki uzaklık {r2} cm olduğu anda {m1} g kütleli kızağın hızı kaç m/s'dir? (k = 9·10⁹ N·m²/C²)",
          "On an insulating, frictionless horizontal track two small sliders of {m1} g and {m2} g, with charges +{q1} μC and +{q2} μC, are released from rest when they are {r1} cm apart. What is the speed of the {m1} g slider, in m/s, at the moment they are {r2} cm apart? (k = 9·10⁹ N·m²/C²)",
          "Auf einer isolierenden, reibungsfreien waagerechten Schiene werden zwei kleine Gleiter der Massen {m1} g und {m2} g mit den Ladungen +{q1} μC und +{q2} μC im Abstand {r1} cm aus der Ruhe losgelassen. Wie groß ist die Geschwindigkeit des {m1}-g-Gleiters in m/s, wenn ihr Abstand {r2} cm beträgt? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Potansiyel enerji azalması: ΔU = k·q₁·q₂·(1/r₁ − 1/r₂) = {=0.9*q1*q2*(1/r1-1/r2):3} J = toplam kinetik enerji.", "Decrease of potential energy: ΔU = k·q₁·q₂·(1/r₁ − 1/r₂) = {=0.9*q1*q2*(1/r1-1/r2):3} J = total kinetic energy.", "Abnahme der potenziellen Energie: ΔU = k·q₁·q₂·(1/r₁ − 1/r₂) = {=0.9*q1*q2*(1/r1-1/r2):3} J = gesamte kinetische Energie."),
          w("Momentum korunumu m₁v₁ = m₂v₂ ile v₁ = √(2ΔU·m₂/(m₁(m₁ + m₂))) = {=sqrt(1800*q1*q2*(1/r1-1/r2)*m2/(m1*(m1+m2))):1} m/s.", "With momentum conservation m₁v₁ = m₂v₂: v₁ = √(2ΔU·m₂/(m₁(m₁ + m₂))) = {=sqrt(1800*q1*q2*(1/r1-1/r2)*m2/(m1*(m1+m2))):1} m/s.", "Mit der Impulserhaltung m₁v₁ = m₂v₂ folgt v₁ = √(2ΔU·m₂/(m₁(m₁ + m₂))) = {=sqrt(1800*q1*q2*(1/r1-1/r2)*m2/(m1*(m1+m2))):1} m/s.")]),
      },
      { // k4 özdeş iki toz parçacığı
        vars: { q: { values: [20, 30, 40] }, r1: { values: [5, 10, 20] }, m: { values: [5, 10, 20] } },
        where: [tieYok("3 * q / sqrt(r1 * m)", 10), "3 * q / sqrt(r1 * m) <= 20"],
        answer: "3 * q / sqrt(r1 * m)",
        distractors: ["6 * q / sqrt(r1 * m)", "3 * q / sqrt(2 * r1 * m)", "1.5 * q / sqrt(r1 * m)", "4.2426 * q / sqrt(r1 * m)"],
        figure: (v, f) => serbest(f, { e1: "m = " + f.n(v.m) + " mg", e2: "m = " + f.n(v.m) + " mg", s1: -1, s2: -1, r: "r_1 = " + f.n(v.r1) + " mm", not: "q = " + f.n(v.q) + " nC" }),
        text: X((w) => w("Bir boya püskürtücüde kütleleri {m} mg olan iki özdeş boya damlası, her biri −{q} nC yüklü olarak aralarında {r1} mm uzaklık varken durgun hâlden serbest kalıyor. Damlalar birbirinden çok uzaklaştığında her birinin hızı kaç m/s olur? (k = 9·10⁹ N·m²/C²; yerçekimi ve hava direnci önemsizdir.)",
          "In a paint sprayer two identical droplets of mass {m} mg, each carrying −{q} nC, are released from rest {r1} mm apart. When the droplets are very far apart, what is the speed of each, in m/s? (k = 9·10⁹ N·m²/C²; ignore gravity and air resistance.)",
          "In einem Farbspritzgerät werden zwei gleiche Tröpfchen der Masse {m} mg mit je −{q} nC im Abstand {r1} mm aus der Ruhe losgelassen. Wie groß ist die Geschwindigkeit jedes Tröpfchens in m/s, wenn sie sehr weit voneinander entfernt sind? (k = 9·10⁹ N·m²/C²; Schwerkraft und Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("U = k·q²/r₁ = 9·10⁹·({q}·10⁻⁹)²/({r1}·10⁻³) = {=9e-6*q*q/r1:5} J toplam kinetik enerji olur.", "U = k·q²/r₁ = 9·10⁹·({q}·10⁻⁹)²/({r1}·10⁻³) = {=9e-6*q*q/r1:5} J becomes the total kinetic energy.", "U = k·q²/r₁ = 9·10⁹·({q}·10⁻⁹)²/({r1}·10⁻³) = {=9e-6*q*q/r1:5} J wird zur gesamten kinetischen Energie."),
          w("Kütleler eşit olduğundan hızlar eşittir (momentum korunumu): 2·½·m·v² = U → v = √(U/m) = {=3*q/sqrt(r1*m):1} m/s.", "The masses are equal, so the speeds are equal (momentum conservation): 2·½·m·v² = U → v = √(U/m) = {=3*q/sqrt(r1*m):1} m/s.", "Die Massen sind gleich, also auch die Geschwindigkeiten (Impulserhaltung): 2·½·m·v² = U → v = √(U/m) = {=3*q/sqrt(r1*m):1} m/s.")]),
      },
      { // k5 yüklü laboratuvar kızakları, kg
        vars: { q1: { values: [4, 5, 6, 8] }, q2: { values: [5, 6, 8] }, r1: { values: [10, 20] }, m1: { values: [0.5, 1, 1.5] }, m2: { values: [1.5, 2, 3] } },
        where: ["m1 < m2", tieYok("sqrt(1.8 * q1 * q2 / r1 * m1 / (m2 * (m1 + m2)))", 100), "sqrt(1.8 * q1 * q2 / r1 * m1 / (m2 * (m1 + m2))) >= 0.3"],
        decimals: 2,
        answer: "sqrt(1.8 * q1 * q2 / r1 * m1 / (m2 * (m1 + m2)))",
        distractors: ["sqrt(1.8 * q1 * q2 / r1 * m2 / (m1 * (m1 + m2)))", "sqrt(1.8 * q1 * q2 / (r1 * m2))", "sqrt(0.9 * q1 * q2 / (r1 * m2))", "sqrt(1.8 * q1 * q2 / (r1 * (m1 + m2)))"],
        figure: (v, f) => serbest(f, { e1: "m_1 = " + f.n(v.m1) + " kg", e2: "m_2 = " + f.n(v.m2) + " kg", r: "r_1 = " + f.n(v.r1) + " cm", not: FC(f, "yüklü kızaklar: +" + f.n(v.q1) + " μC ve +" + f.n(v.q2) + " μC", "charged sliders: +" + f.n(v.q1) + " μC and +" + f.n(v.q2) + " μC", "geladene Gleiter: +" + f.n(v.q1) + " μC und +" + f.n(v.q2) + " μC") }),
        text: X((w) => w("Bir laboratuvarda yükleri +{q1} μC ve +{q2} μC olan {m1} kg ve {m2} kg kütleli iki yalıtkan kızak, sürtünmesiz rayda aralarında {r1} cm uzaklık varken durgun hâlden bırakılıyor. Kızaklar birbirinden çok uzaklaştığında {m2} kg kütleli kızağın hızı kaç m/s olur? (k = 9·10⁹ N·m²/C²)",
          "In a laboratory two insulating sliders of {m1} kg and {m2} kg, with charges +{q1} μC and +{q2} μC, are released from rest on a frictionless track {r1} cm apart. When the sliders are very far apart, what is the speed of the {m2} kg slider, in m/s? (k = 9·10⁹ N·m²/C²)",
          "In einem Labor werden zwei isolierende Gleiter der Massen {m1} kg und {m2} kg mit den Ladungen +{q1} μC und +{q2} μC auf einer reibungsfreien Schiene im Abstand {r1} cm aus der Ruhe losgelassen. Wie groß ist die Geschwindigkeit des {m2}-kg-Gleiters in m/s, wenn die Gleiter sehr weit voneinander entfernt sind? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("U = k·q₁·q₂/r₁ = {=0.9*q1*q2/r1:2} J, bütün enerji kinetik enerji olur: ½·m₁·v₁² + ½·m₂·v₂² = U.", "U = k·q₁·q₂/r₁ = {=0.9*q1*q2/r1:2} J, all of it becomes kinetic energy: ½·m₁·v₁² + ½·m₂·v₂² = U.", "U = k·q₁·q₂/r₁ = {=0.9*q1*q2/r1:2} J, alles wird kinetische Energie: ½·m₁·v₁² + ½·m₂·v₂² = U."),
          w("m₁·v₁ = m₂·v₂ ile v₂ = √(2U·m₁/(m₂(m₁ + m₂))) = {=sqrt(1.8*q1*q2/r1*m1/(m2*(m1+m2))):2} m/s.", "With m₁·v₁ = m₂·v₂: v₂ = √(2U·m₁/(m₂(m₁ + m₂))) = {=sqrt(1.8*q1*q2/r1*m1/(m2*(m1+m2))):2} m/s.", "Mit m₁·v₁ = m₂·v₂ folgt v₂ = √(2U·m₁/(m₂(m₁ + m₂))) = {=sqrt(1.8*q1*q2/r1*m1/(m2*(m1+m2))):2} m/s.")]),
      },
    ],
  });

  // ---------- Aile "elektrostatik-sigac" (11 | elektrostatik | orta): eşdeğer sığadan bilinmeyen sığaç ----------
  // Uçları A ve B olan sığaç düzenekleri. tur: par | seri | grupSeri (C1 ∥ C2 sonra C3 ile seri) | seriGrup (C1 ile seri, C2 ∥ C3)
  const sigacDuzenek = (f, v, tur, ce, adlar) => {
    const s = f.svg(340, 150), n = adlar;
    const uc = () => s.add(f.dot(22, 75, 3), f.dot(318, 75, 3), f.text(22, 58, "A"), f.text(318, 58, "B"));
    uc();
    if (tur === "par") {
      s.add(f.line(22, 75, 70, 75), f.line(270, 75, 318, 75), f.line(70, 40, 70, 110), f.line(270, 40, 270, 110),
        f.kondansator(70, 270, 40, n[0]), f.kondansator(70, 270, 110, n[1]));
    } else if (tur === "seri") {
      s.add(f.kondansator(22, 170, 75, n[0]), f.kondansator(170, 318, 75, n[1]));
    } else if (tur === "grupSeri") {
      s.add(f.line(22, 75, 50, 75), f.line(50, 40, 50, 110), f.line(170, 40, 170, 110), f.kondansator(50, 170, 40, n[0]), f.kondansator(50, 170, 110, n[1]),
        f.line(170, 75, 190, 75), f.kondansator(190, 318, 75, n[2]));
    } else {
      s.add(f.kondansator(22, 130, 75, n[0]), f.line(130, 75, 140, 75), f.line(140, 40, 140, 110), f.line(290, 40, 290, 110),
        f.kondansator(140, 290, 40, n[1]), f.kondansator(140, 290, 110, n[2]), f.line(290, 75, 318, 75));
    }
    s.add(f.text(170, 140, ce, { halo: true }));
    return s;
  };
  const ceEt = (f, ce) => FC(f, "C_{eş} = ", "C_{eq} = ", "C_{ges} = ") + f.n(ce) + " μF";
  QB.add({
    id: "fiz11-elektrostatik-sigac-esdeger-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "elektrostatik-sigac",
    unit: "μF", decimals: 0,
    scenarios: [
      { // k1 paralel
        vars: { C1: { values: [2, 3, 4, 6] }, Ce: { values: [5, 8, 10, 12] } },
        where: ["Ce > C1 + 1"],
        answer: "Ce - C1",
        distractors: ["Ce + C1", "Ce * C1 / (Ce + C1)", "Ce * C1 / (Ce - C1)", "Ce / C1"],
        figure: (v, f) => sigacDuzenek(f, v, "par", ceEt(f, v.Ce), ["C_1 = " + f.n(v.C1) + " μF", "C_2 = ?"]),
        text: X((w) => w("Birbirine paralel bağlı iki sığaçtan birinin sığası {C1} μF'tır. Düzeneğin A–B uçları arasındaki eşdeğer sığa {Ce} μF olduğuna göre diğer sığacın sığası kaç μF'tır?",
          "Two capacitors are connected in parallel and one of them has a capacitance of {C1} μF. The equivalent capacitance between the terminals A and B is {Ce} μF. What is the capacitance of the other capacitor, in μF?",
          "Zwei Kondensatoren sind parallel geschaltet, einer hat die Kapazität {C1} μF. Die Ersatzkapazität zwischen den Anschlüssen A und B beträgt {Ce} μF. Wie groß ist die Kapazität des anderen Kondensators in μF?")),
        steps: X((w) => [
          w("Paralel bağlamada sığalar toplanır: C_eş = C₁ + C₂.", "In parallel the capacitances add: C_eq = C₁ + C₂.", "Bei Parallelschaltung addieren sich die Kapazitäten: C_ges = C₁ + C₂."),
          w("C₂ = {Ce} − {C1} = {=Ce-C1:0} μF.", "C₂ = {Ce} − {C1} = {=Ce-C1:0} μF.", "C₂ = {Ce} − {C1} = {=Ce-C1:0} μF.")]),
      },
      { // k2 seri
        vars: { C1: { values: [6, 12, 15, 20] }, Ce: { values: [2, 3, 4, 5, 6, 8] } },
        where: ["C1 > Ce", tam("C1 * Ce / (C1 - Ce)")],
        answer: "C1 * Ce / (C1 - Ce)",
        distractors: ["C1 - Ce", "C1 + Ce", "C1 * Ce / (C1 + Ce)", "C1 / Ce"],
        figure: (v, f) => sigacDuzenek(f, v, "seri", ceEt(f, v.Ce), ["C_1 = " + f.n(v.C1) + " μF", "C_2 = ?"]),
        text: X((w) => w("Bir radyo ayar devresine arka arkaya (seri) bağlanmış iki sığaçtan birinin değeri {C1} μF'tır. A–B uçlarından ölçülen eşdeğer sığa {Ce} μF ise öbür sığaç kaç μF'lıktır?",
          "Two capacitors in a radio tuning circuit are connected one after the other (in series); one is rated {C1} μF. The equivalent capacitance measured at A and B is {Ce} μF. What is the rating of the other capacitor, in μF?",
          "In einer Radio-Abstimmschaltung liegen zwei Kondensatoren hintereinander (in Reihe); einer hat {C1} μF. Zwischen A und B wird die Ersatzkapazität {Ce} μF gemessen. Wie viel μF hat der andere Kondensator?")),
        steps: X((w) => [
          w("Seri bağlamada 1/C_eş = 1/C₁ + 1/C₂.", "In series 1/C_eq = 1/C₁ + 1/C₂.", "In Reihe gilt 1/C_ges = 1/C₁ + 1/C₂."),
          w("1/C₂ = 1/{Ce} − 1/{C1} → C₂ = {C1}·{Ce}/({C1} − {Ce}) = {=C1*Ce/(C1-Ce):0} μF.", "1/C₂ = 1/{Ce} − 1/{C1} → C₂ = {C1}·{Ce}/({C1} − {Ce}) = {=C1*Ce/(C1-Ce):0} μF.", "1/C₂ = 1/{Ce} − 1/{C1} → C₂ = {C1}·{Ce}/({C1} − {Ce}) = {=C1*Ce/(C1-Ce):0} μF.")]),
      },
      { // k3 (C1 ∥ C2) seri C3
        vars: { C1: { values: [2, 3, 4, 6] }, C2: { values: [3, 4, 6, 8] }, Ce: { values: [1, 2, 3, 4] } },
        where: ["C1 + C2 > Ce", tam("Ce * (C1 + C2) / (C1 + C2 - Ce)")],
        answer: "Ce * (C1 + C2) / (C1 + C2 - Ce)",
        distractors: ["C1 + C2 - Ce", "C1 + C2 + Ce", "Ce * (C1 + C2) / (C1 + C2 + Ce)", "C1 + C2", "(C1 + C2) / Ce", "2 * Ce"],
        figure: (v, f) => sigacDuzenek(f, v, "grupSeri", ceEt(f, v.Ce), ["C_1 = " + f.n(v.C1) + " μF", "C_2 = " + f.n(v.C2) + " μF", "C_3 = ?"]),
        text: X((w) => w("Sığaları {C1} μF ve {C2} μF olan iki sığaç birbirine paralel bağlanmış, bu grup sığası bilinmeyen C₃ sığacıyla şekildeki gibi seri bağlanmıştır. A–B uçları arasındaki eşdeğer sığa {Ce} μF olduğuna göre C₃ kaç μF'tır?",
          "Two capacitors of {C1} μF and {C2} μF are connected in parallel, and this group is connected in series with an unknown capacitor C₃ as shown. The equivalent capacitance between A and B is {Ce} μF. What is C₃, in μF?",
          "Zwei Kondensatoren mit {C1} μF und {C2} μF sind parallel geschaltet; diese Gruppe liegt wie abgebildet in Reihe mit einem unbekannten Kondensator C₃. Die Ersatzkapazität zwischen A und B beträgt {Ce} μF. Wie groß ist C₃ in μF?")),
        steps: X((w) => [
          w("Paralel grup: C₁₂ = {C1} + {C2} = {=C1+C2:0} μF; C₁₂ ile C₃ seri: 1/C_eş = 1/C₁₂ + 1/C₃.", "Parallel group: C₁₂ = {C1} + {C2} = {=C1+C2:0} μF; C₁₂ and C₃ are in series: 1/C_eq = 1/C₁₂ + 1/C₃.", "Parallelgruppe: C₁₂ = {C1} + {C2} = {=C1+C2:0} μF; C₁₂ und C₃ in Reihe: 1/C_ges = 1/C₁₂ + 1/C₃."),
          w("C₃ = C₁₂·C_eş/(C₁₂ − C_eş) = {=C1+C2:0}·{Ce}/({=C1+C2:0} − {Ce}) = {=Ce*(C1+C2)/(C1+C2-Ce):0} μF.", "C₃ = C₁₂·C_eq/(C₁₂ − C_eq) = {=C1+C2:0}·{Ce}/({=C1+C2:0} − {Ce}) = {=Ce*(C1+C2)/(C1+C2-Ce):0} μF.", "C₃ = C₁₂·C_ges/(C₁₂ − C_ges) = {=C1+C2:0}·{Ce}/({=C1+C2:0} − {Ce}) = {=Ce*(C1+C2)/(C1+C2-Ce):0} μF.")]),
      },
      { // k4 C1 ile seri, (C2 ∥ C3)
        vars: { C1: { values: [6, 8, 12] }, C2: { values: [2, 4] }, Ce: { values: [3, 4, 4.8, 6] } },
        where: ["C1 > Ce", tam("C1 * Ce / (C1 - Ce) - C2"), "C1 * Ce / (C1 - Ce) - C2 >= 1"],
        answer: "C1 * Ce / (C1 - Ce) - C2",
        distractors: ["C1 * Ce / (C1 - Ce)", "C1 * Ce / (C1 - Ce) + C2", "C1 * Ce / (C1 + Ce) + C2", "C1 + C2 - Ce", "C1 - Ce"],
        figure: (v, f) => sigacDuzenek(f, v, "seriGrup", ceEt(f, v.Ce), ["C_1 = " + f.n(v.C1) + " μF", "C_2 = " + f.n(v.C2) + " μF", "C_3 = ?"]),
        text: X((w) => w("{C1} μF'lık bir sığaç, birbirine paralel bağlı {C2} μF'lık ve sığası bilinmeyen C₃ sığaçlarından oluşan grupla şekildeki gibi seri bağlanmıştır. A–B uçları arasındaki eşdeğer sığa {Ce} μF olduğuna göre C₃ kaç μF'tır?",
          "A {C1} μF capacitor is connected in series, as shown, with a group made of a {C2} μF capacitor and an unknown capacitor C₃ in parallel. The equivalent capacitance between A and B is {Ce} μF. What is C₃, in μF?",
          "Ein Kondensator mit {C1} μF liegt wie abgebildet in Reihe mit einer Gruppe aus einem {C2}-μF-Kondensator und einem unbekannten Kondensator C₃ in Parallelschaltung. Die Ersatzkapazität zwischen A und B beträgt {Ce} μF. Wie groß ist C₃ in μF?")),
        steps: X((w) => [
          w("C₁ ile paralel grup (C_p) seri: 1/C_eş = 1/C₁ + 1/C_p → C_p = C₁·C_eş/(C₁ − C_eş) = {=C1*Ce/(C1-Ce):0} μF.", "C₁ and the parallel group (C_p) are in series: 1/C_eq = 1/C₁ + 1/C_p → C_p = C₁·C_eq/(C₁ − C_eq) = {=C1*Ce/(C1-Ce):0} μF.", "C₁ und die Parallelgruppe (C_p) liegen in Reihe: 1/C_ges = 1/C₁ + 1/C_p → C_p = C₁·C_ges/(C₁ − C_ges) = {=C1*Ce/(C1-Ce):0} μF."),
          w("Paralel grupta C_p = C₂ + C₃ → C₃ = {=C1*Ce/(C1-Ce):0} − {C2} = {=C1*Ce/(C1-Ce)-C2:0} μF.", "In the parallel group C_p = C₂ + C₃ → C₃ = {=C1*Ce/(C1-Ce):0} − {C2} = {=C1*Ce/(C1-Ce)-C2:0} μF.", "In der Parallelgruppe gilt C_p = C₂ + C₃ → C₃ = {=C1*Ce/(C1-Ce):0} − {C2} = {=C1*Ce/(C1-Ce)-C2:0} μF.")]),
      },
      { // k5 pile + toplam yük
        vars: { C1: { values: [2, 4, 5] }, Q: { values: [60, 90, 120, 150] }, V: { values: [10, 12, 15, 20] } },
        where: ["Q / V > C1", tam("Q / V - C1")],
        answer: "Q / V - C1",
        distractors: ["Q / V", "Q / V + C1", "Q / (V * C1)", "Q * V - C1"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.line(120, 35, 120, 130), f.line(300, 35, 300, 130), f.kondansator(120, 300, 35, "C_1 = " + f.n(v.C1) + " μF"), f.kondansator(120, 300, 85, "C_2 = ?"),
            f.line(120, 130, 170, 130), f.battery(170, 130, 250, 130, ""), f.line(250, 130, 300, 130), f.text(210, 108, FC(f, "V = ", "V = ", "V = ") + f.n(v.V) + " V", { halo: true }),
            f.text(60, 60, FC(f, "toplam yük", "total charge", "Gesamtladung"), { cls: "mut" }), f.text(60, 80, "Q = " + f.n(v.Q) + " μC"));
          return s;
        },
        text: X((w) => w("Sığaları {C1} μF ve bilinmeyen C₂ olan iki sığaç birbirine paralel bağlanıp {V} V'luk bir üretece bağlanıyor. Tam yüklendiklerinde iki sığaçta depolanan toplam yük {Q} μC olduğuna göre C₂ kaç μF'tır?",
          "Two capacitors, one of {C1} μF and one of unknown capacitance C₂, are connected in parallel to a {V} V source. When fully charged, the total charge stored on the two capacitors is {Q} μC. What is C₂, in μF?",
          "Zwei Kondensatoren, einer mit {C1} μF und einer mit unbekannter Kapazität C₂, werden parallel an eine {V}-V-Quelle angeschlossen. Vollständig geladen speichern beide zusammen die Ladung {Q} μC. Wie groß ist C₂ in μF?")),
        steps: X((w) => [
          w("Paralel kolda gerilim ortaktır; toplam yük Q = C_eş·V → C_eş = {Q}/{V} = {=Q/V:0} μF.", "In parallel the voltage is common; total charge Q = C_eq·V → C_eq = {Q}/{V} = {=Q/V:0} μF.", "Bei Parallelschaltung ist die Spannung gleich; Gesamtladung Q = C_ges·V → C_ges = {Q}/{V} = {=Q/V:0} μF."),
          w("C_eş = C₁ + C₂ → C₂ = {=Q/V:0} − {C1} = {=Q/V-C1:0} μF.", "C_eq = C₁ + C₂ → C₂ = {=Q/V:0} − {C1} = {=Q/V-C1:0} μF.", "C_ges = C₁ + C₂ → C₂ = {=Q/V:0} − {C1} = {=Q/V-C1:0} μF.")]),
      },
    ],
  });

  // ---------- Aile "elektrostatik-sigac" (11 | elektrostatik | zor): yük paylaşımı ----------
  // Yüklü sığaç(lar) anahtarla bağlanır. o: {v1, v2 (etiket ya da ""), p1: [sol, sağ] C1 plaka işaretleri, p2: C2 plaka işaretleri}
  const paylasim = (f, o) => {
    const s = f.svg(340, 160);
    s.add(f.kondansator(30, 120, 60, ""), f.text(75, 34, "C_1 = " + o.c1), f.line(120, 60, 148, 60), f.switchOpen(148, 60, 208, "S"), f.line(208, 60, 230, 60),
      f.kondansator(230, 320, 60, ""), f.text(275, 34, "C_2 = " + o.c2),
      f.line(30, 60, 30, 125), f.line(30, 125, 320, 125), f.line(320, 60, 320, 125));
    if (o.p1) s.add(f.text(69, 85, o.p1[0], { size: 13, cls: "b" }), f.text(81, 85, o.p1[1], { size: 13, cls: "b" }));
    if (o.p2 && o.p2[0]) s.add(f.text(269, 85, o.p2[0], { size: 13, cls: "b" }), f.text(281, 85, o.p2[1], { size: 13, cls: "b" }));
    s.add(f.text(75, 108, o.v1, { halo: true }), f.text(275, 108, o.v2, { halo: true }));
    if (o.not) s.add(f.text(175, 146, o.not, { cls: "mut" }));
    return s;
  };
  QB.add({
    id: "fiz11-elektrostatik-sigac-yuk-paylasim-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "elektrostatik-sigac",
    unit: "mJ", decimals: 1,
    scenarios: [
      { // k1 yüklü + yüksüz: kaybolan enerji
        vars: { C1: { values: [100, 200, 300, 400] }, C2: { values: [100, 200, 300, 600] }, V1: { values: [20, 30, 40, 50] } },
        where: ["C1 != C2", tieYok("0.0005 * C1 * C2 / (C1 + C2) * V1 * V1", 10)],
        answer: "0.0005 * C1 * C2 / (C1 + C2) * V1 * V1",
        distractors: ["0.0005 * C1 * V1 * V1", "0.001 * C1 * C2 / (C1 + C2) * V1 * V1", "0.0005 * C1 * C1 / (C1 + C2) * V1 * V1", "0.0005 * C2 * V1 * V1"],
        figure: (v, f) => paylasim(f, { c1: f.n(v.C1) + " μF", c2: f.n(v.C2) + " μF", v1: "V_1 = " + f.n(v.V1) + " V", v2: FC(f, "yüksüz", "uncharged", "ungeladen"), p1: ["−", "+"], p2: ["", ""], not: FC(f, "kayıp enerji = ?", "lost energy = ?", "verlorene Energie = ?") }),
        text: X((w) => w("Bir fotoğraf makinesinin flaş devresinde {C1} μF'lık bir sığaç {V1} V'a kadar yüklenmiş, {C2} μF'lık ikinci sığaç ise yüksüzdür. Üreteç sökülüp S anahtarı kapatılıyor ve sığaçlar aynı kutuplar birbirine gelecek biçimde paralel bağlanıyor. Denge kurulana dek ısı ve kıvılcım olarak kaç mJ enerji kaybolur?",
          "In a camera flash circuit a {C1} μF capacitor is charged to {V1} V and a second {C2} μF capacitor is uncharged. The source is removed and switch S is closed, connecting the capacitors in parallel with like polarities together. How much energy, in mJ, is lost as heat and spark until equilibrium is reached?",
          "In der Blitzschaltung einer Kamera ist ein {C1}-μF-Kondensator auf {V1} V geladen, ein zweiter {C2}-μF-Kondensator ist ungeladen. Die Quelle wird entfernt und der Schalter S geschlossen, sodass die Kondensatoren mit gleichen Polen parallel geschaltet werden. Wie viel Energie in mJ geht bis zum Gleichgewicht als Wärme und Funke verloren?")),
        steps: X((w) => [
          w("Yük korunur: Q = C₁·V₁ = {=C1*V1:0} μC; ortak gerilim V' = Q/(C₁ + C₂) = {=C1*V1/(C1+C2):2} V.", "Charge is conserved: Q = C₁·V₁ = {=C1*V1:0} μC; common voltage V' = Q/(C₁ + C₂) = {=C1*V1/(C1+C2):2} V.", "Die Ladung bleibt erhalten: Q = C₁·V₁ = {=C1*V1:0} μC; gemeinsame Spannung V' = Q/(C₁ + C₂) = {=C1*V1/(C1+C2):2} V."),
          w("Kayıp = ½C₁V₁² − ½(C₁ + C₂)V'² = ½·C₁C₂/(C₁ + C₂)·V₁² = {=0.0005*C1*C2/(C1+C2)*V1*V1:1} mJ.", "Loss = ½C₁V₁² − ½(C₁ + C₂)V'² = ½·C₁C₂/(C₁ + C₂)·V₁² = {=0.0005*C1*C2/(C1+C2)*V1*V1:1} mJ.", "Verlust = ½C₁V₁² − ½(C₁ + C₂)V'² = ½·C₁C₂/(C₁ + C₂)·V₁² = {=0.0005*C1*C2/(C1+C2)*V1*V1:1} mJ.")]),
      },
      { // k2 iki yüklü sığaç, aynı kutuplar
        vars: { C1: { values: [100, 200, 300, 400] }, C2: { values: [100, 200, 300, 600] }, V1: { values: [10, 20, 30, 40] }, V2: { values: [20, 30, 40, 50] } },
        where: ["C1 != C2", "V1 != V2", tieYok("(C1 * V1 + C2 * V2) / (C1 + C2)", 10)],
        unit: "V", decimals: 1,
        answer: "(C1 * V1 + C2 * V2) / (C1 + C2)",
        distractors: ["(V1 + V2) / 2", "(C1 * V1 - C2 * V2) / (C1 + C2)", "V1 + V2", "(C1 * V1 + C2 * V2) / (2 * (C1 + C2))"],
        figure: (v, f) => paylasim(f, { c1: f.n(v.C1) + " μF", c2: f.n(v.C2) + " μF", v1: "V_1 = " + f.n(v.V1) + " V", v2: "V_2 = " + f.n(v.V2) + " V", p1: ["−", "+"], p2: ["+", "−"] }),
        text: X((w) => w("Bir elektronik kartta {C1} μF'lık sığaç {V1} V'a, {C2} μF'lık sığaç ise {V2} V'a yüklenmiştir. Üreteçler sökülüp S anahtarı kapatılıyor; sığaçlar, aynı işaretli levhalar birbirine bağlanacak biçimde paralel bağlanıyor. Denge kurulduğunda sığaçların ortak gerilimi kaç V olur?",
          "On an electronic board a {C1} μF capacitor is charged to {V1} V and a {C2} μF capacitor to {V2} V. The sources are removed and switch S is closed, connecting the capacitors in parallel with plates of the same sign joined together. What is the common voltage of the capacitors at equilibrium, in V?",
          "Auf einer Platine ist ein {C1}-μF-Kondensator auf {V1} V und ein {C2}-μF-Kondensator auf {V2} V geladen. Die Quellen werden entfernt und der Schalter S geschlossen; die Kondensatoren werden so parallel geschaltet, dass gleichnamige Platten verbunden sind. Wie groß ist die gemeinsame Spannung im Gleichgewicht in V?")),
        steps: X((w) => [
          w("Aynı işaretli levhalar birleştiği için yükler toplanır: Q = C₁V₁ + C₂V₂ = {=C1*V1+C2*V2:0} μC.", "Plates of the same sign are joined, so the charges add: Q = C₁V₁ + C₂V₂ = {=C1*V1+C2*V2:0} μC.", "Gleichnamige Platten werden verbunden, die Ladungen addieren sich: Q = C₁V₁ + C₂V₂ = {=C1*V1+C2*V2:0} μC."),
          w("V' = Q/(C₁ + C₂) = {=C1*V1+C2*V2:0}/{=C1+C2:0} = {=(C1*V1+C2*V2)/(C1+C2):1} V.", "V' = Q/(C₁ + C₂) = {=C1*V1+C2*V2:0}/{=C1+C2:0} = {=(C1*V1+C2*V2)/(C1+C2):1} V.", "V' = Q/(C₁ + C₂) = {=C1*V1+C2*V2:0}/{=C1+C2:0} = {=(C1*V1+C2*V2)/(C1+C2):1} V.")]),
      },
      { // k3 ters bağlama
        vars: { C1: { values: [100, 200, 300, 400] }, C2: { values: [100, 200, 300, 600] }, V1: { values: [10, 20, 30, 40] }, V2: { values: [20, 30, 40, 50] } },
        where: ["C1 * V1 > C2 * V2", tieYok("(C1 * V1 - C2 * V2) / (C1 + C2)", 10)],
        unit: "V", decimals: 1,
        answer: "(C1 * V1 - C2 * V2) / (C1 + C2)",
        distractors: ["(C1 * V1 + C2 * V2) / (C1 + C2)", "(V1 - V2) / 2", "(C1 * V1 - C2 * V2) / (2 * (C1 + C2))", "V1 - V2"],
        figure: (v, f) => paylasim(f, { c1: f.n(v.C1) + " μF", c2: f.n(v.C2) + " μF", v1: "V_1 = " + f.n(v.V1) + " V", v2: "V_2 = " + f.n(v.V2) + " V", p1: ["−", "+"], p2: ["−", "+"] }),
        text: X((w) => w("Bir öğrenci {C1} μF'lık sığacı {V1} V'a, {C2} μF'lık sığacı {V2} V'a yüklüyor, sonra üreteçleri söküp sığaçları yanlışlıkla ters kutuplarla (artı levha eksi levhaya) paralel bağlıyor (şekilde S kapatılıyor). Denge kurulduğunda sığaçların ortak gerilimi kaç V olur?",
          "A student charges a {C1} μF capacitor to {V1} V and a {C2} μF capacitor to {V2} V, removes the sources and by mistake connects the capacitors in parallel with opposite polarities (positive plate to negative plate) by closing S. What is the common voltage at equilibrium, in V?",
          "Ein Schüler lädt einen {C1}-μF-Kondensator auf {V1} V und einen {C2}-μF-Kondensator auf {V2} V, entfernt die Quellen und schaltet die Kondensatoren versehentlich mit entgegengesetzten Polen (Pluspol an Minuspol) parallel, indem er S schließt. Wie groß ist die gemeinsame Spannung im Gleichgewicht in V?")),
        steps: X((w) => [
          w("Zıt levhalar birleşince yükler birbirini götürür: Q = C₁V₁ − C₂V₂ = {=C1*V1-C2*V2:0} μC.", "Joining opposite plates makes the charges cancel: Q = C₁V₁ − C₂V₂ = {=C1*V1-C2*V2:0} μC.", "Beim Verbinden ungleichnamiger Platten heben sich Ladungen auf: Q = C₁V₁ − C₂V₂ = {=C1*V1-C2*V2:0} μC."),
          w("V' = Q/(C₁ + C₂) = {=C1*V1-C2*V2:0}/{=C1+C2:0} = {=(C1*V1-C2*V2)/(C1+C2):1} V.", "V' = Q/(C₁ + C₂) = {=C1*V1-C2*V2:0}/{=C1+C2:0} = {=(C1*V1-C2*V2)/(C1+C2):1} V.", "V' = Q/(C₁ + C₂) = {=C1*V1-C2*V2:0}/{=C1+C2:0} = {=(C1*V1-C2*V2)/(C1+C2):1} V.")]),
      },
      { // k4 yüksüz sığaca geçen yük
        vars: { C1: { values: [100, 200, 300, 400] }, C2: { values: [100, 200, 300, 600] }, V1: { values: [20, 30, 40, 50] } },
        where: ["C1 != C2", tieYok("C1 * C2 * V1 / (C1 + C2) / 1000", 10)],
        unit: "mC", decimals: 1,
        answer: "C1 * C2 * V1 / (C1 + C2) / 1000",
        distractors: ["C1 * V1 / 1000", "C2 * V1 / 1000", "C1 * C2 * V1 / (C1 + C2) / 500", "C1 * V1 / (C1 + C2) / 1000"],
        figure: (v, f) => paylasim(f, { c1: f.n(v.C1) + " μF", c2: f.n(v.C2) + " μF", v1: "V_1 = " + f.n(v.V1) + " V", v2: "V_2 = 0", p1: ["−", "+"], p2: ["", ""], not: "Q_2 = ?" }),
        text: X((w) => w("Bir defibrilatör deney düzeneğinde {C1} μF'lık sığaç {V1} V'a yüklenmiş, {C2} μF'lık yedek sığaç yüksüzdür. Üreteç sökülüp S kapatıldığında ve denge kurulduğunda yedek sığaçta kaç mC yük birikir?",
          "In a defibrillator test set-up a {C1} μF capacitor is charged to {V1} V and a spare {C2} μF capacitor is uncharged. The source is removed and S is closed. How much charge, in mC, is stored on the spare capacitor once equilibrium is reached?",
          "In einem Defibrillator-Versuchsaufbau ist ein {C1}-μF-Kondensator auf {V1} V geladen, ein {C2}-μF-Ersatzkondensator ungeladen. Die Quelle wird entfernt und S geschlossen. Welche Ladung in mC befindet sich im Gleichgewicht auf dem Ersatzkondensator?")),
        steps: X((w) => [
          w("Yük korunur: Q = C₁V₁ = {=C1*V1:0} μC; ortak gerilim V' = Q/(C₁ + C₂) = {=C1*V1/(C1+C2):2} V.", "Charge is conserved: Q = C₁V₁ = {=C1*V1:0} μC; common voltage V' = Q/(C₁ + C₂) = {=C1*V1/(C1+C2):2} V.", "Die Ladung bleibt erhalten: Q = C₁V₁ = {=C1*V1:0} μC; gemeinsame Spannung V' = Q/(C₁ + C₂) = {=C1*V1/(C1+C2):2} V."),
          w("Yedek sığaçta Q₂ = C₂·V' = {C2}·{=C1*V1/(C1+C2):2} = {=C1*C2*V1/(C1+C2):0} μC = {=C1*C2*V1/(C1+C2)/1000:1} mC.", "On the spare capacitor Q₂ = C₂·V' = {C2}·{=C1*V1/(C1+C2):2} = {=C1*C2*V1/(C1+C2):0} μC = {=C1*C2*V1/(C1+C2)/1000:1} mC.", "Auf dem Ersatzkondensator Q₂ = C₂·V' = {C2}·{=C1*V1/(C1+C2):2} = {=C1*C2*V1/(C1+C2):0} μC = {=C1*C2*V1/(C1+C2)/1000:1} mC.")]),
      },
      { // k5 enerjinin yüzde kaçı kalıyor
        vars: { C1: { values: [100, 200, 300, 400] }, C2: { values: [100, 200, 300, 600] }, V1: { values: [20, 30, 40, 50] } },
        where: ["C1 != C2", tieYok("100 * C1 / (C1 + C2)", 1)],
        unit: "%", decimals: 0,
        answer: "100 * C1 / (C1 + C2)",
        distractors: ["100 * C2 / (C1 + C2)", "50", "100 * C1 * C1 / ((C1 + C2) * (C1 + C2))", "100 * C1 / C2"],
        figure: (v, f) => paylasim(f, { c1: f.n(v.C1) + " μF", c2: f.n(v.C2) + " μF", v1: "V_1 = " + f.n(v.V1) + " V", v2: FC(f, "yüksüz", "uncharged", "ungeladen"), p1: ["−", "+"], p2: ["", ""], not: "U' / U_0 = ?" }),
        text: X((w) => w("Bir robot yarışmasında {C1} μF'lık sığaç {V1} V'a yüklenip yüksüz {C2} μF'lık ikinci bir sığaçla S anahtarı kapatılarak paralel bağlanıyor. Sığaçlarda denge kurulduktan sonra depolanan toplam enerji, başlangıçta {C1} μF'lık sığaçta depolanan enerjinin yüzde kaçıdır?",
          "In a robot competition a {C1} μF capacitor is charged to {V1} V and then connected in parallel, by closing S, to an uncharged {C2} μF capacitor. Once equilibrium is reached, the total energy stored in the capacitors is what percentage of the energy initially stored in the {C1} μF capacitor?",
          "Bei einem Roboterwettbewerb wird ein {C1}-μF-Kondensator auf {V1} V geladen und durch Schließen von S parallel an einen ungeladenen {C2}-μF-Kondensator angeschlossen. Wie viel Prozent der anfangs im {C1}-μF-Kondensator gespeicherten Energie beträgt die im Gleichgewicht insgesamt gespeicherte Energie?")),
        steps: X((w) => [
          w("Yük korunur: V' = C₁V₁/(C₁ + C₂); son enerji U' = ½(C₁ + C₂)V'² = ½·(C₁V₁)²/(C₁ + C₂).", "Charge is conserved: V' = C₁V₁/(C₁ + C₂); final energy U' = ½(C₁ + C₂)V'² = ½·(C₁V₁)²/(C₁ + C₂).", "Die Ladung bleibt erhalten: V' = C₁V₁/(C₁ + C₂); Endenergie U' = ½(C₁ + C₂)V'² = ½·(C₁V₁)²/(C₁ + C₂)."),
          w("U'/U₀ = C₁/(C₁ + C₂) = {C1}/{=C1+C2:0} → %{=100*C1/(C1+C2):0}.", "U'/U₀ = C₁/(C₁ + C₂) = {C1}/{=C1+C2:0} → {=100*C1/(C1+C2):0}%.", "U'/U₀ = C₁/(C₁ + C₂) = {C1}/{=C1+C2:0} → {=100*C1/(C1+C2):0} %.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
