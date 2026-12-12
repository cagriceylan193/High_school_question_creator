// FİZİK · enerji (11) — sarkaç ailesi: orta (ters: bırakma yüksekliği) ve zor (en alt noktada ip gerilmesi). K14 parti 15, aile-18, 2026-12-07.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile18.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const R = Math.PI / 180;

  // Sarkaç şekli: askı (px, py), ip boyu Lpx (askıdan cisim merkezine), bırakma açısı th (düşeyden, °; bırakma konumu solda).
  // Cisim gövdesi (merkez = orijin) alt konumda çizilir, ip + gövde th kadar döndürülür; yazılar döndürülmez.
  const sw = (f, o) => {
    const s = f.svg(340, 196), a = o.th * R, r = o.r, bx0 = o.px, by0 = o.py + o.Lpx;
    const rx = o.px - o.Lpx * Math.sin(a), ry = o.py + o.Lpx * Math.cos(a);
    const kol = `<g transform="rotate(${o.th} ${o.px} ${o.py})">${f.line(o.px, o.py, bx0, by0 - o.ipK) + `<g transform="translate(${bx0} ${by0})">${o.gov(f)}</g>`}</g>`;
    s.add(o.env, f.line(o.px, o.py, o.px, by0 + r + 8, "dash"), f.line(rx - r - 4, ry, bx0 - r - 2, ry, "dash"), f.line(rx - r - 4, by0, bx0 - r - 2, by0, "dash"));
    s.add(kol);
    if (o.etV) { const ax = bx0 + Math.max(r, 10) + 10 + (o.gate ? 18 : 0); s.add(f.circle(bx0, by0, r, "ghost"), f.arrow(ax, by0, ax + 40, by0, "acc"), f.text(ax, by0 - 13, o.etV, { a: "start", halo: true })); }
    else s.add(f.circle(bx0, by0, r, "ghost"));
    const xd = rx - r - 16;
    s.add(f.dimV(xd, ry, by0, o.etH, true, true));
    s.add(f.dimV(o.px + Math.max(r, 10) + 4 + (o.gate ? 10 : 0), o.py, by0, o.etL, false, true));
    if (o.etM) s.add(f.text(8, 10, o.etM, { a: "start", halo: true }));
    return s;
  };
  const gos = (hh, L) => Math.acos(Math.max(-1, Math.min(1, 1 - hh / L))) / R; // bırakma açısı (°)

  // ---- kurgu ortamları ve gövdeleri (her biri farklı düzenek; destek hep sağda, sol taraf ölçü yazılarına ayrılmış) ----
  const ENV = {
    // 1: vinç kulesi + yatay bom (bomdan zincirle top asılı)
    crane: (f, p) => f.ground(10, 332, p.zy) + f.rect(316, p.py - 6, 12, p.zy - p.py + 6, "obj") + f.line(322, p.py, p.px - 12, p.py, "ln thick") + f.line(322, p.py - 22, p.px - 12, p.py, "thin") + f.line(322, p.py - 22, 322, p.py, "thin") + f.rect(p.px - 6, p.py - 4, 12, 8, "obj"),
    // 2: ağaç gövdesi + dal, altında nehir
    tree: (f, p) => f.su(10, 332, p.zy) + f.rect(314, p.py - 8, 16, p.zy - p.py + 8, "obj") + f.line(314, p.py + 14, p.px, p.py, "ln thick") + f.line(314, p.py + 30, p.px + 40, p.py + 6, "thin") + f.line(10, p.zy + 14, 332, p.zy + 14, "thin"),
    // 3: sundurma: tavan kirişi + sağda duvar, parke zemin
    porch: (f, p) => f.tavan(p.px - 70, 326, p.py) + f.duvar(326, p.py - 10, p.zy, 1) + f.zemin("parke", 10, 326, p.zy),
    // 4: laboratuvar sehpası + en alt noktada fotosel kapısı
    stand: (f, p) => f.rect(p.px - 24, p.zy - 6, 354 - p.px - 24 + 24 - 0, 6, "obj") + f.line(316, p.zy - 6, 316, p.py - 8, "ln thick") + f.line(p.px, p.py - 8, 316, p.py - 8, "ln thick") + f.circle(p.px, p.py, 2.5, "dot") + f.line(p.px, p.py - 8, p.px, p.py, "thin") +
      f.line(p.px - 13, p.by0 - 11, p.px - 13, p.by0 + 14, "ln thick") + f.line(p.px + 13, p.by0 - 11, p.px + 13, p.by0 + 14, "ln thick") + f.line(p.px - 13, p.by0 + 14, p.px + 13, p.by0 + 14, "ln thick") + f.line(p.px, p.by0 + 14, p.px, p.zy - 6, "thin"),
    // 5: lunapark: sağda A çerçeve kule, kirişle askı
    ship: (f, p) => f.ground(10, 332, p.zy) + f.line(p.px, p.py, 310, p.py, "ln thick") + f.line(310, p.py, 290, p.zy, "ln thick") + f.line(310, p.py, 332, p.zy, "ln thick") + f.line(300, p.py + 0.5 * (p.zy - p.py), 321, p.py + 0.5 * (p.zy - p.py), "thin") + f.rect(p.px - 8, p.py - 5, 16, 5, "obj", 1),
  };
  const GOV = {
    gulle: (f) => f.circle(0, 0, 12, "obj") + f.line(-8.5, -8.5, 8.5, 8.5, "thin") + f.line(-8.5, 8.5, 8.5, -8.5, "thin"),
    cocuk: (f) => f.circle(0, -9, 5.5) + f.line(0, -3.5, 0, 10) + f.line(0, 10, -6, 21) + f.line(0, 10, 6, 21) + f.line(0, -1, -2.5, -15) + f.line(0, -1, 2.5, -15),
    koltuk: (f) => f.line(0, -10, -15, 0) + f.line(0, -10, 15, 0) + f.rect(-17, 0, 34, 5, "obj", 2),
    bilye: (f) => f.circle(0, 0, 8, "obj"),
    gemi: (f) => f.poly([[-28, -6], [28, -6], [20, 8], [-20, 8]], "obj") + f.line(-28, -6, -28, -14) + f.line(28, -6, 28, -14) + f.line(0, -6, 0, -14),
  };
  // sahneler: ppm (px/m), px, py, r (gövde yarıçapı), ipK (ip ucunun gövde merkezinden uzaklığı)
  const SAHNE = {
    1: { ppm: 7.2, env: ENV.crane, gov: GOV.gulle, r: 12, ipK: 12, px: 200, py: 28 },
    2: { ppm: 14, env: ENV.tree, gov: GOV.cocuk, r: 16, ipK: 16, px: 200, py: 30 },
    3: { ppm: 26, env: ENV.porch, gov: GOV.koltuk, r: 12, ipK: 10, px: 200, py: 28 },
    4: { ppm: 62, env: ENV.stand, gov: GOV.bilye, r: 8, ipK: 8, px: 200, py: 36, gate: true },
    5: { ppm: 10, env: ENV.ship, gov: GOV.gemi, r: 14, ipK: 6, px: 180, py: 30 },
  };
  const fig = (k, mod) => (v, f) => {
    const S = SAHNE[k], Lpx = v.L * S.ppm, by0 = S.py + Lpx, zy = Math.min(190, by0 + S.r + (k === 4 ? 36 : 26));
    const hh = mod === "orta" ? v.hh : v.h;
    return sw(f, { px: S.px, py: S.py, Lpx, th: gos(hh, v.L), gov: S.gov, r: S.r, ipK: S.ipK, gate: S.gate, env: S.env(f, { px: S.px, py: S.py, zy, by0, Lpx }),
      etL: "L = " + f.n(v.L) + " m", etH: mod === "orta" ? "h = ?" : "h = " + f.n(v.h) + " m", etV: mod === "orta" ? "v = " + f.n(v.vb) + " m/s" : "", etM: mod === "zor" ? "m = " + f.n(v.m) + " kg" : null });
  };

  // ---------- fiz11-enerji-sarkac-orta: en alt noktadaki hız → bırakma yüksekliği (ters) ----------
  QB.add({
    id: "fiz11-enerji-sarkac-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-sarkac", outcome: "FİZ.10.2.4",
    answer: "vb * vb / 20", unit: "m", decimals: 2,
    distractors: ["vb * vb / 10", "vb * vb / 40", "vb / 20", "L - vb * vb / 20"],
    steps: X((w) => [
      w("İp gerilmesi cisme dik olduğundan iş yapmaz; mekanik enerji korunur. En alt noktayı yükseklik sıfır seç: m·g·h = ½·m·v².", "The rope tension is perpendicular to the motion, so it does no work; mechanical energy is conserved. Take the lowest point as height zero: m·g·h = ½·m·v².", "Die Seilkraft steht senkrecht zur Bewegung und leistet keine Arbeit; die mechanische Energie bleibt erhalten. Tiefster Punkt als Höhe null: m·g·h = ½·m·v²."),
      w("Kütle sadeleşir: h = v²/(2g) = {vb}² / (2·10) = {=vb*vb/20:2} m. İp boyu L = {L} m, h'tan büyük olduğu için ip gergin kalır.", "The mass cancels: h = v²/(2g) = {vb}² / (2·10) = {=vb*vb/20:2} m. The rope length L = {L} m is larger than h, so the rope stays taut.", "Die Masse kürzt sich: h = v²/(2g) = {vb}² / (2·10) = {=vb*vb/20:2} m. Die Seillänge L = {L} m ist größer als h, das Seil bleibt gespannt.")]),
    scenarios: [
      { // k1 yıkım topu
        vars: { vb: { values: [4, 5, 6, 7, 8, 9, 10, 12] }, L: { values: [8, 10, 12, 14] }, hh: "vb * vb / 20" },
        where: [ex("vb * vb / 20", 2), "hh < 0.8 * L"], unit: "m", figure: fig(1, "orta"),
        text: X((w) => w("Bir inşaat sahasında, ucunda gülle bulunan yıkım topu {L} m uzunluğundaki bir zincirle vinç bomuna asılıdır. Gülle bırakıldığında en alt noktadan {vb} m/s süratle geçmektedir. Hava direnci ve zincirin kütlesi önemsizdir, g = 10 m/s². Gülle, en alt noktaya göre kaç m yükseklikten bırakılmıştır?",
          "On a building site a wrecking ball hangs from a crane jib on a chain of length {L} m. When released, the ball passes the lowest point at {vb} m/s. Air resistance and the mass of the chain are negligible, g = 10 m/s². From what height above the lowest point, in m, was the ball released?",
          "Auf einer Baustelle hängt eine Abrissbirne an einer {L} m langen Kette am Kranausleger. Nach dem Loslassen durchläuft die Kugel den tiefsten Punkt mit {vb} m/s. Luftwiderstand und Kettenmasse sind vernachlässigbar, g = 10 m/s². Aus welcher Höhe über dem tiefsten Punkt (in m) wurde die Kugel losgelassen?")),
      },
      { // k2 halat salıncağı
        vars: { vb: { values: [4, 5, 6, 7, 8, 9] }, L: { values: [4, 5, 6, 8] }, hh: "vb * vb / 20" },
        where: [ex("vb * vb / 20", 2), "hh < 0.8 * L", "hh >= 0.8"], unit: "m", figure: fig(2, "orta"),
        text: X((w) => w("Bir çocuk, nehrin üzerindeki ağaç dalına bağlı {L} m'lik halata tutunarak sallanıyor. Çocuk halatla birlikte bırakıldığında en alt noktadan {vb} m/s süratle geçiyor. Sürtünmeleri ve halatın kütlesini ihmal edin, g = 10 m/s². Çocuk, en alt noktaya göre kaç m yükseklikten bırakılmıştır?",
          "A child swings on a {L} m rope tied to a tree branch over a river. Released with the rope, the child passes the lowest point at {vb} m/s. Ignore friction and the mass of the rope, g = 10 m/s². From what height above the lowest point, in m, was the child released?",
          "Ein Kind schwingt an einem {L} m langen Seil, das an einem Ast über einem Fluss befestigt ist. Nach dem Loslassen durchläuft es den tiefsten Punkt mit {vb} m/s. Reibung und Seilmasse sind zu vernachlässigen, g = 10 m/s². Aus welcher Höhe über dem tiefsten Punkt (in m) wurde das Kind losgelassen?")),
      },
      { // k3 park salıncağı
        vars: { vb: { values: [2, 3, 4, 5, 6, 7] }, L: { values: [2, 2.5, 3, 3.5, 4] }, hh: "vb * vb / 20" },
        where: [ex("vb * vb / 20", 2), "hh < 0.8 * L", "hh >= 0.2"], unit: "m", figure: fig(3, "orta"),
        text: X((w) => w("Bir parkta, halatları {L} m uzunluğunda olan salıncak sürtünmesiz sayılıyor. Salıncak serbest bırakıldığında oturağı en alt noktadan {vb} m/s süratle geçiyor. g = 10 m/s². Oturak, en alt noktaya göre kaç m yükseklikten bırakılmıştır?",
          "In a park, a swing with ropes {L} m long is treated as frictionless. After release, the seat passes the lowest point at {vb} m/s. g = 10 m/s². From what height above the lowest point, in m, was the seat released?",
          "In einem Park gilt eine Schaukel mit {L} m langen Seilen als reibungsfrei. Nach dem Loslassen durchläuft der Sitz den tiefsten Punkt mit {vb} m/s. g = 10 m/s². Aus welcher Höhe über dem tiefsten Punkt (in m) wurde der Sitz losgelassen?")),
      },
      { // k4 laboratuvar sarkacı + fotosel
        vars: { vb: { values: [1, 2, 3, 4, 5, 6] }, L: { values: [0.8, 1, 1.2, 1.5, 2, 2.5] }, hh: "vb * vb / 20" },
        where: [ex("vb * vb / 20", 2), "hh < 0.8 * L", "hh >= 0.05"], unit: "m", figure: fig(4, "orta"),
        text: X((w) => w("Bir fizik laboratuvarında {L} m uzunluğundaki ince bir iple tavan desteğine asılan çelik bilye serbest bırakılıyor. En alt noktadaki fotosel, bilyenin o noktadan {vb} m/s süratle geçtiğini ölçüyor. Hava direnci önemsizdir, g = 10 m/s². Bilye, en alt noktaya göre kaç m yükseklikten bırakılmıştır?",
          "In a physics lab a steel ball hangs from a stand on a thin string of length {L} m and is released. A photogate at the lowest point measures the ball passing it at {vb} m/s. Air resistance is negligible, g = 10 m/s². From what height above the lowest point, in m, was the ball released?",
          "Im Physiklabor hängt eine Stahlkugel an einem dünnen Faden der Länge {L} m an einem Stativ und wird losgelassen. Eine Lichtschranke am tiefsten Punkt misst für die Kugel {vb} m/s. Luftwiderstand ist vernachlässigbar, g = 10 m/s². Aus welcher Höhe über dem tiefsten Punkt (in m) wurde die Kugel losgelassen?")),
      },
      { // k5 korsan gemisi
        vars: { vb: { values: [8, 9, 10, 11, 12, 13, 14] }, L: { values: [8, 9, 10, 12, 14] }, hh: "vb * vb / 20" },
        where: [ex("vb * vb / 20", 2), "hh < 0.8 * L", "hh >= 3"], unit: "m", figure: fig(5, "orta"),
        text: X((w) => w("Bir lunaparkta, dönme ekseninden {L} m uzaklıktaki kolun ucunda sallanan korsan gemisi sürtünmesiz kabul ediliyor. Gemi serbest bırakıldıktan sonra en alt noktadan {vb} m/s süratle geçiyor. g = 10 m/s². Gemi, en alt noktaya göre kaç m yükseklikten bırakılmıştır?",
          "At an amusement park a pirate-ship ride swings on an arm {L} m long and is treated as frictionless. After release, the ship passes the lowest point at {vb} m/s. g = 10 m/s². From what height above the lowest point, in m, was the ship released?",
          "In einem Freizeitpark schwingt ein Piratenschiff an einem {L} m langen Arm; Reibung wird vernachlässigt. Nach dem Loslassen durchläuft das Schiff den tiefsten Punkt mit {vb} m/s. g = 10 m/s². Aus welcher Höhe über dem tiefsten Punkt (in m) wurde das Schiff losgelassen?")),
      },
    ],
  });

  // ---------- fiz11-enerji-sarkac-zor: en alt noktada ip gerilmesi (enerji korunumu + merkezcil kuvvet) ----------
  QB.add({
    id: "fiz11-enerji-sarkac-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "enerji-sarkac", outcome: "FİZ.11.1.10",
    answer: "m * 10 * (1 + 2 * h / L)", unit: "N", decimals: 0,
    distractors: ["m * 10 * 2 * h / L", "m * 10", "m * 10 * (1 + h / L)", "m * 10 * (1 + 4 * h / L)"],
    steps: X((w) => [
      w("1. adım (enerji): bırakma noktasından en alt noktaya mekanik enerji korunur: m·g·h = ½·m·v² → v² = 2·g·h = 2·10·{h} = {=20*h:2} m²/s².", "Step 1 (energy): mechanical energy is conserved from the release point to the lowest point: m·g·h = ½·m·v² → v² = 2·g·h = 2·10·{h} = {=20*h:2} m²/s².", "Schritt 1 (Energie): Von der Starthöhe bis zum tiefsten Punkt bleibt die mechanische Energie erhalten: m·g·h = ½·m·v² → v² = 2·g·h = 2·10·{h} = {=20*h:2} m²/s²."),
      w("2. adım (çembersel hareket): en alt noktada net kuvvet merkeze (yukarı) doğrudur: T − m·g = m·v²/L → T = m·g + m·v²/L.", "Step 2 (circular motion): at the lowest point the net force points toward the centre (upwards): T − m·g = m·v²/L → T = m·g + m·v²/L.", "Schritt 2 (Kreisbewegung): Am tiefsten Punkt zeigt die Nettokraft zum Mittelpunkt (nach oben): T − m·g = m·v²/L → T = m·g + m·v²/L."),
      w("T = {m}·10 + {m}·{=20*h:2} / {L} = {=m*10:0} + {=m*20*h/L:0} = {=m*10*(1+2*h/L):0} N.", "T = {m}·10 + {m}·{=20*h:2} / {L} = {=m*10:0} + {=m*20*h/L:0} = {=m*10*(1+2*h/L):0} N.", "T = {m}·10 + {m}·{=20*h:2} / {L} = {=m*10:0} + {=m*20*h/L:0} = {=m*10*(1+2*h/L):0} N.")]),
    scenarios: [
      { // k1 yıkım topu
        vars: { m: { values: [500, 800, 1000, 1500] }, L: { values: [8, 10, 12] }, h: { values: [2, 3, 4, 5] } },
        where: [ex("m * 10 * (1 + 2 * h / L)", 0), "h < 0.8 * L", "2 * h != L"], unit: "N", figure: fig(1, "zor"),
        text: X((w) => w("Kütlesi {m} kg olan yıkım topu, {L} m uzunluğundaki zincirle vinç bomuna asılıdır. Top, en alt noktadan {h} m yükseklikte durgun hâlden bırakılıyor. Sürtünmeleri ve zincirin kütlesini ihmal edin, g = 10 m/s². Top en alt noktadan geçerken zincirdeki gerilme kaç N olur?",
          "A wrecking ball of mass {m} kg hangs from a crane jib on a chain {L} m long. The ball is released from rest at a height of {h} m above the lowest point. Ignore friction and the mass of the chain, g = 10 m/s². What is the tension in the chain, in N, as the ball passes the lowest point?",
          "Eine Abrissbirne der Masse {m} kg hängt an einer {L} m langen Kette am Kranausleger. Sie wird aus der Ruhe in {h} m Höhe über dem tiefsten Punkt losgelassen. Reibung und Kettenmasse sind zu vernachlässigen, g = 10 m/s². Wie groß ist die Kettenkraft (in N), wenn die Kugel den tiefsten Punkt durchläuft?")),
      },
      { // k2 halat salıncağı
        vars: { m: { values: [40, 50, 60, 70] }, L: { values: [4, 5, 6, 8] }, h: { values: [1, 1.5, 2, 2.5, 3] } },
        where: [ex("m * 10 * (1 + 2 * h / L)", 0), "h < 0.8 * L", "2 * h != L"], unit: "N", figure: fig(2, "zor"),
        text: X((w) => w("Kütlesi {m} kg olan bir çocuk, nehir üzerindeki ağaç dalına bağlı {L} m'lik halata tutunuyor ve en alt noktadan {h} m yükseklikte, durgun hâlden bırakılıyor. Sürtünmeleri ve halatın kütlesini ihmal edin, g = 10 m/s². Çocuk en alt noktadan geçerken halattaki gerilme kaç N olur?",
          "A child of mass {m} kg holds a {L} m rope tied to a tree branch over a river and is released from rest at a height of {h} m above the lowest point. Ignore friction and the mass of the rope, g = 10 m/s². What is the tension in the rope, in N, as the child passes the lowest point?",
          "Ein Kind der Masse {m} kg hält sich an einem {L} m langen Seil, das an einem Ast über einem Fluss befestigt ist, und wird aus der Ruhe in {h} m Höhe über dem tiefsten Punkt losgelassen. Reibung und Seilmasse sind zu vernachlässigen, g = 10 m/s². Wie groß ist die Seilkraft (in N), wenn das Kind den tiefsten Punkt durchläuft?")),
      },
      { // k3 park salıncağı
        vars: { m: { values: [20, 25, 30, 40] }, L: { values: [2, 2.5, 3, 4] }, h: { values: [0.5, 0.75, 1, 1.5] } },
        where: [ex("m * 10 * (1 + 2 * h / L)", 0), "h < 0.8 * L", "2 * h != L"], unit: "N", figure: fig(3, "zor"),
        text: X((w) => w("Halatları {L} m uzunluğunda olan bir salıncakta oturan {m} kg kütleli çocuk, en alt noktadan {h} m yükseklikte durgun hâlden bırakılıyor. Salıncağın ve halatların kütlesi ile sürtünmeler önemsizdir, g = 10 m/s². Çocuk en alt noktadan geçerken halatlardaki toplam gerilme kaç N olur?",
          "A child of mass {m} kg sits on a swing with ropes {L} m long and is released from rest at a height of {h} m above the lowest point. The masses of the swing and ropes and all friction are negligible, g = 10 m/s². What is the total tension in the ropes, in N, as the child passes the lowest point?",
          "Ein Kind der Masse {m} kg sitzt auf einer Schaukel mit {L} m langen Seilen und wird aus der Ruhe in {h} m Höhe über dem tiefsten Punkt losgelassen. Massen von Schaukel und Seilen sowie Reibung sind vernachlässigbar, g = 10 m/s². Wie groß ist die gesamte Seilkraft (in N), wenn das Kind den tiefsten Punkt durchläuft?")),
      },
      { // k4 laboratuvar sarkacı
        vars: { m: { values: [0.2, 0.25, 0.4, 0.5] }, L: { values: [0.8, 1, 1.2, 1.6] }, h: { values: [0.2, 0.3, 0.4, 0.6] } },
        where: [ex("m * 10 * (1 + 2 * h / L)", 2), "h < 0.8 * L", "2 * h != L"], unit: "N", decimals: 2, figure: fig(4, "zor"),
        text: X((w) => w("Bir laboratuvarda {L} m uzunluğundaki ince bir iple desteğe asılan, kütlesi {m} kg olan çelik bilye en alt noktadan {h} m yükseklikte durgun hâlden bırakılıyor. Hava direnci ve ipin kütlesi önemsizdir, g = 10 m/s². Bilye en alt noktadan geçerken ipteki gerilme kaç N olur?",
          "In a lab a steel ball of mass {m} kg hangs from a stand on a thin string {L} m long and is released from rest at a height of {h} m above the lowest point. Air resistance and the mass of the string are negligible, g = 10 m/s². What is the tension in the string, in N, as the ball passes the lowest point?",
          "Im Labor hängt eine Stahlkugel der Masse {m} kg an einem {L} m langen dünnen Faden am Stativ und wird aus der Ruhe in {h} m Höhe über dem tiefsten Punkt losgelassen. Luftwiderstand und Fadenmasse sind vernachlässigbar, g = 10 m/s². Wie groß ist die Fadenkraft (in N), wenn die Kugel den tiefsten Punkt durchläuft?")),
      },
      { // k5 korsan gemisi
        vars: { m: { values: [3000, 4000, 5000] }, L: { values: [8, 10, 12] }, h: { values: [2, 3, 4, 5] } },
        where: [ex("m * 10 * (1 + 2 * h / L)", 0), "h < 0.8 * L", "2 * h != L"], unit: "N", figure: fig(5, "zor"),
        text: X((w) => w("Bir lunaparktaki korsan gemisi ile yolcularının toplam kütlesi {m} kg'dır. Gemi, dönme ekseninden {L} m uzaklıktaki kolun ucunda sallanır ve en alt noktadan {h} m yükseklikte durgun hâlden bırakılır. Sürtünmeler ve kolun kütlesi önemsizdir, g = 10 m/s². Gemi en alt noktadan geçerken kolun taşıdığı kuvvet kaç N olur?",
          "The pirate-ship ride and its passengers have a total mass of {m} kg. The ship swings on an arm {L} m long and is released from rest at a height of {h} m above the lowest point. Friction and the mass of the arm are negligible, g = 10 m/s². What force does the arm carry, in N, as the ship passes the lowest point?",
          "Piratenschiff und Fahrgäste haben zusammen die Masse {m} kg. Das Schiff schwingt an einem {L} m langen Arm und wird aus der Ruhe in {h} m Höhe über dem tiefsten Punkt losgelassen. Reibung und Armmasse sind vernachlässigbar, g = 10 m/s². Welche Kraft (in N) trägt der Arm, wenn das Schiff den tiefsten Punkt durchläuft?")),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
