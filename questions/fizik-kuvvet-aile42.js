// FİZİK · kuvvet (11. sınıf, zor ×3) — K14 aile-42 (#72), YAZAR A.
//   ayrilma-sonrasi : bağlı cisimler; asılı cisim yere çarpar ya da halat kopar → ayrıldıktan sonraki hareket (iki evre)
//   ivmeli-arac     : ivmeli araçtaki cisim (sarkaç açısı, statik sürtünme sınırı, emniyet kemeri) → aracın ivmesi → kuvvet/hız/süre
//   itisme          : etki–tepki (Newton'un 3. yasası) ile iki cismin ivmesi → ayrılma/buluşma hareketi
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42.js, YAZAR A bölümü) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;

  // ================= 1) kuvvet-ayrilma-sonrasi (11 zor) =================
  // 1. evre: bağlı sistem birlikte hızlanır (Newton'un 2. yasası); 2. evre: ip gevşer/kopar, cisim yeni net kuvvetle hareket eder.
  const ayrFig = (kind) => (v, f) => {
    if (kind === "masa") { // sürtünmeli masa + kenarda makara + asılı cisim yerden h yukarıda
      const s = f.svg(340, 190), yt = 60, yf = 176, hp = 90 * v.h, yw = yf - hp - 26;
      s.add(f.zemin("plain", 8, 332, yf), f.rect(14, yt, 176, 6, "obj"), f.line(24, yt + 6, 24, yf, "ln thick"), f.line(180, yt + 6, 180, yf, "ln thick"));
      s.add(f.nesne("block", 40, yt - 26, 48, 26, "m₁"), f.line(190, yt + 2, 196, 55), f.makara(196, 55, 8));
      s.add(f.line(88, 47, 196, 47), f.line(204, 55, 204, yw), f.nesne("weight", 190, yw, 28, 26, ""), f.text(224, yw + 18, "m₂", { a: "start", halo: true }));
      s.add(f.dimV(262, yf - hp, yf, "h = " + f.$("h") + " m", false, true), f.text(100, yt + 22, "μ = " + f.$("mu"), { cls: "mut", halo: true }));
      s.add(f.text(14, 16, "m₁ = " + f.$("m1") + " kg, m₂ = " + f.$("m2") + " kg", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    if (kind === "atwood") { // tavanda makara; ağır cisim yerden h yukarıda, hafif cisim yerde
      const s = f.svg(320, 200), yf = 186, hp = 60 * v.h, yh = yf - hp - 30;
      s.add(f.tavan(120, 220, 12), f.line(170, 12, 170, 40), f.makara(170, 40, 14), f.zemin("plain", 30, 300, yf));
      s.add(f.line(156, 40, 156, yh), f.line(184, 40, 184, yf - 28), f.nesne("weight", 141, yh, 30, 30, ""), f.nesne("weight", 170, yf - 28, 28, 28, ""));
      s.add(f.text(137, yh + 20, "m₁", { a: "end", halo: true }), f.text(204, yf - 10, "m₂", { a: "start", halo: true }));
      s.add(f.dimV(124, yf - hp, yf, "h = " + f.$("h") + " m", true, true));
      s.add(f.text(220, 70, "m₁ = " + f.$("m1") + " kg", { a: "start", cls: "mut", halo: true }), f.text(220, 90, "m₂ = " + f.$("m2") + " kg", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    if (kind === "egik") { // sürtünmesiz eğik düzlem + tepede makara + düşey yüzün yanında asılı cisim
      const s = f.svg(340, 200), a = v.ang * Math.PI / 180, o = { x: 20, yb: 182, L: 190, aci: v.ang, yon: 1, aciEt: v.ang + "°", blok: { s: 0.4, w: 34, h: 22, et: "m₁" } };
      const xt = o.x + o.L, ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a), [px, py] = f.egikNokta(o, 0.4);
      const r0 = 7, A0 = [px + 17 * ux + 11 * nx, py + 17 * uy + 11 * ny], tt = (xt + 4 - A0[0]) / ux, T0 = [A0[0] + tt * ux, A0[1] + tt * uy], P = [T0[0] - r0 * nx, T0[1] - r0 * ny];
      const hp = 50 * v.h, yw = o.yb - hp - 26, xr = P[0] + r0;
      s.add(f.egikDuzlem(o), f.zemin("plain", xt, 330, o.yb), f.line(A0[0], A0[1], T0[0], T0[1]), f.makara(P[0], P[1], r0), f.line(xt, P[1] + 4, P[0], P[1]));
      s.add(f.line(xr, P[1], xr, yw), f.nesne("weight", xr - 12, yw, 24, 26, ""), f.text(xr + 16, yw + 18, "m₂", { a: "start", halo: true }));
      s.add(f.dimV(xr + 36, o.yb - hp, o.yb, "h = " + f.$("h") + " m", false, true));
      s.add(f.text(14, 16, "m₁ = " + f.$("m1") + " kg", { a: "start", cls: "mut", halo: true }), f.text(14, 36, "m₂ = " + f.$("m2") + " kg", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    if (kind === "kuyu") { // kuyu: kova su yüzeyinde, halat yukarıda makaradan geçer
      const s = f.svg(320, 200), yg = 44, ys = 172;
      s.add(f.zemin("plain", 20, 110, yg), f.zemin("plain", 190, 300, yg), f.duvar(110, yg, 190, -1), f.duvar(190, yg, 190, 1));
      s.add(f.rect(111, ys, 78, 16, "liq"), f.su(111, 189, ys), f.line(124, yg, 124, 14, "ln thick"), f.line(176, yg, 176, 14, "ln thick"), f.line(118, 14, 182, 14, "ln thick"));
      s.add(f.makara(150, 24, 8), f.line(158, 24, 172, 6), f.line(150, 32, 150, ys - 30), f.nesne("bucket", 136, ys - 30, 28, 30, ""));
      s.add(f.arrow(168, ys - 14, 168, ys - 58, "ln", 7), f.text(174, ys - 40, "T", { a: "start", cls: "b", halo: true }));
      s.add(f.text(214, 70, "T = " + f.$("T") + " N", { a: "start", cls: "mut", halo: true }), f.text(214, 90, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }), f.text(214, 110, "t₁ = " + f.$("t1") + " s", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    // rampa: eğimli rampada halatla çekilen yük arabası
    const s = f.svg(340, 190), a = v.ang * Math.PI / 180, L = Math.min(240, 140 / Math.tan(a)), o = { x: 20, yb: 176, L, aci: v.ang, yon: 1, aciEt: v.ang + "°" };
    const ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a), [px, py] = f.egikNokta(o, 0.3), [qx, qy] = f.egikNokta(o, 0.97);
    const C = [px + 11.5 * nx, py + 11.5 * ny], R0 = [px + 20 * ux + 9 * nx, py + 20 * uy + 9 * ny], W = [qx + 9 * nx, qy + 9 * ny];
    s.add(f.egikDuzlem(o), f.zemin("plain", o.x + L, 332, o.yb), f.simgeBuyuk("cart", C[0], C[1], 1, -v.ang), f.line(R0[0], R0[1], W[0], W[1]), f.makara(W[0], W[1] - 2, 6));
    const A1 = [R0[0] + 10 * ux + 18 * nx, R0[1] + 10 * uy + 18 * ny], A2 = [A1[0] + 44 * ux, A1[1] + 44 * uy];
    s.add(f.arrow(A1[0], A1[1], A2[0], A2[1], "ln", 8), f.text(A2[0] + 14 * nx - 6, A2[1] + 14 * ny - 4, "F = " + f.$("F") + " N", { a: "end", halo: true }));
    s.add(f.text(14, 16, "m = " + f.$("m") + " kg, t₁ = " + f.$("t1") + " s", { a: "start", cls: "mut", halo: true }));
    return s;
  };
  QB.add({
    id: "fiz11-kuvvet-ayrilma-sonrasi-zor", subject: "fizik", topic: "kuvvet", grade: 11, level: 3,
    aile: "kuvvet-ayrilma-sonrasi", outcome: "FİZ.11.1.5", celdiriciIsaret: true,
    unit: "m",
    scenarios: [
      { // k1 sürtünmeli masa + makara: asılı cisim yere çarpınca blok sürtünmeyle durur → ek kayma yolu
        vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [1, 2, 3, 4] }, mu: { values: [0.1, 0.2, 0.25] }, h: { values: [0.4, 0.5, 0.6, 0.8, 1] },
          a: "10 * (m2 - mu * m1) / (m1 + m2)", v2: "2 * a * h", D: "v2 / (20 * mu)" },
        where: ["a > 0", "D >= 0.1", "D <= 3", ex("D", 2), ex("a", 3)],
        answer: "D", decimals: 2, unit: "m",
        distractors: ["h", "10 * m2 / (m1 + m2) * 2 * h / (20 * mu)", "v2 / (10 * mu)", "h + D", "v2 / 20"],
        figure: ayrFig("masa"),
        text: X((w) => w("Yatay bir masadaki m<sub>1</sub> = {m1} kg kütleli blok, masanın kenarındaki hafif ve sürtünmesiz bir makaradan geçen iple m<sub>2</sub> = {m2} kg kütleli asılı bir cisme bağlıdır. Asılı cisim yerden h = {h} m yükseklikteyken sistem durgun hâlden serbest bırakılıyor; cisim yere çarpınca ip gevşiyor. Blok ile masa arasındaki kinetik sürtünme katsayısı μ = {mu} olduğuna göre blok, asılı cisim yere çarptıktan sonra kaç m daha kayıp durur? (g = 10 m/s²; masa yeterince uzundur.)",
          "A block of mass m<sub>1</sub> = {m1} kg on a horizontal table is tied by a string over a light, frictionless pulley at the table's edge to a hanging object of mass m<sub>2</sub> = {m2} kg. With the hanging object h = {h} m above the floor, the system is released from rest; when the object hits the floor the string goes slack. The coefficient of kinetic friction between block and table is μ = {mu}. How many more metres does the block slide after the hanging object hits the floor before it stops? (g = 10 m/s²; the table is long enough.)",
          "Ein Block der Masse m<sub>1</sub> = {m1} kg auf einem waagerechten Tisch ist über eine leichte, reibungsfreie Rolle an der Tischkante mit einem hängenden Körper der Masse m<sub>2</sub> = {m2} kg verbunden. Der hängende Körper befindet sich h = {h} m über dem Boden, als das System aus der Ruhe losgelassen wird; beim Aufprall auf den Boden wird der Faden schlaff. Die Gleitreibungszahl zwischen Block und Tisch ist μ = {mu}. Wie viele m rutscht der Block nach dem Aufprall noch, bis er stehen bleibt? (g = 10 m/s²; der Tisch ist lang genug.)")),
        steps: X((w) => [
          w("1. adım (sistem birlikte): a = (m<sub>2</sub>·g − μ·m<sub>1</sub>·g) / (m<sub>1</sub> + m<sub>2</sub>) = ({=10*m2} − {=10*mu*m1:2}) / {=m1+m2} = {=a:3} m/s². Asılı cisim h kadar inince v² = 2·a·h = {=v2:3} m²/s².",
            "Step 1 (system together): a = (m<sub>2</sub>·g − μ·m<sub>1</sub>·g) / (m<sub>1</sub> + m<sub>2</sub>) = ({=10*m2} − {=10*mu*m1:2}) / {=m1+m2} = {=a:3} m/s². When the hanging object has fallen h: v² = 2·a·h = {=v2:3} m²/s².",
            "Schritt 1 (System gemeinsam): a = (m<sub>2</sub>·g − μ·m<sub>1</sub>·g) / (m<sub>1</sub> + m<sub>2</sub>) = ({=10*m2} − {=10*mu*m1:2}) / {=m1+m2} = {=a:3} m/s². Nach der Fallstrecke h: v² = 2·a·h = {=v2:3} m²/s²."),
          w("2. adım (ip gevşedikten sonra blokta yalnız sürtünme): a' = μ·g = {=10*mu} m/s² (yavaşlatır) → d = v² / (2·a') = {=v2:3} / {=20*mu} = {=D:2} m.",
            "Step 2 (after the string goes slack only friction acts on the block): a' = μ·g = {=10*mu} m/s² (slowing down) → d = v² / (2·a') = {=v2:3} / {=20*mu} = {=D:2} m.",
            "Schritt 2 (nach dem Erschlaffen wirkt auf den Block nur die Reibung): a' = μ·g = {=10*mu} m/s² (bremsend) → d = v² / (2·a') = {=v2:3} / {=20*mu} = {=D:2} m.")]),
      },
      { // k2 Atwood: ağır cisim yere çarpınca hafif cisim yalnız ağırlıkla yükselmeye devam eder → toplam yükselme
        vars: { m1: { values: [3, 4, 5, 6] }, m2: { values: [1, 2, 3] }, h: { values: [0.5, 0.8, 1, 1.2, 1.5] },
          a: "10 * (m1 - m2) / (m1 + m2)", v2: "2 * a * h", H: "h + v2 / 20" },
        where: ["m1 > m2", ex("H", 2), ex("a", 3)],
        answer: "H", decimals: 2, unit: "m",
        distractors: ["h", "v2 / 20", "h + v2 / 10", "2 * h"],
        figure: ayrFig("atwood"),
        text: X((w) => w("Tavana asılı, hafif ve sürtünmesiz bir makaradan geçen ipin uçlarına m<sub>1</sub> = {m1} kg ve m<sub>2</sub> = {m2} kg kütleli iki cisim bağlanmıştır. m<sub>1</sub> yerden h = {h} m yükseklikte, m<sub>2</sub> ise yerdeyken sistem durgun hâlden serbest bırakılıyor; m<sub>1</sub> yere çarpınca ip gevşiyor. m<sub>2</sub> cismi, ilk konumundan en fazla kaç m yükselir? (g = 10 m/s²; m<sub>2</sub> makaraya ulaşmıyor.)",
          "Two objects of masses m<sub>1</sub> = {m1} kg and m<sub>2</sub> = {m2} kg hang from the ends of a string passing over a light, frictionless pulley attached to the ceiling. With m<sub>1</sub> at h = {h} m above the floor and m<sub>2</sub> on the floor, the system is released from rest; when m<sub>1</sub> hits the floor the string goes slack. What is the greatest height, in m, that m<sub>2</sub> rises above its starting position? (g = 10 m/s²; m<sub>2</sub> does not reach the pulley.)",
          "An den Enden eines Fadens, der über eine an der Decke hängende leichte, reibungsfreie Rolle läuft, hängen zwei Körper der Massen m<sub>1</sub> = {m1} kg und m<sub>2</sub> = {m2} kg. Während m<sub>1</sub> h = {h} m über dem Boden und m<sub>2</sub> auf dem Boden ist, wird das System aus der Ruhe losgelassen; beim Aufprall von m<sub>1</sub> wird der Faden schlaff. Wie viele m steigt m<sub>2</sub> höchstens über seine Anfangslage? (g = 10 m/s²; m<sub>2</sub> erreicht die Rolle nicht.)")),
        steps: X((w) => [
          w("1. adım (ip gerili, sistem birlikte): a = (m<sub>1</sub> − m<sub>2</sub>)·g / (m<sub>1</sub> + m<sub>2</sub>) = {=a:3} m/s². m<sub>1</sub> yere çarptığında m<sub>2</sub> de h = {h} m yükselmiştir ve v² = 2·a·h = {=v2:3} m²/s².",
            "Step 1 (string taut, system together): a = (m<sub>1</sub> − m<sub>2</sub>)·g / (m<sub>1</sub> + m<sub>2</sub>) = {=a:3} m/s². When m<sub>1</sub> lands, m<sub>2</sub> has risen h = {h} m and v² = 2·a·h = {=v2:3} m²/s².",
            "Schritt 1 (Faden gespannt, System gemeinsam): a = (m<sub>1</sub> − m<sub>2</sub>)·g / (m<sub>1</sub> + m<sub>2</sub>) = {=a:3} m/s². Beim Aufprall von m<sub>1</sub> ist m<sub>2</sub> um h = {h} m gestiegen, und v² = 2·a·h = {=v2:3} m²/s²."),
          w("2. adım (ip gevşek, m<sub>2</sub>'ye yalnız ağırlık etki eder): g ile yavaşlayarak v² / (2g) = {=v2/20:3} m daha yükselir. Toplam: {h} + {=v2/20:3} = {=H:2} m.",
            "Step 2 (string slack, only the weight acts on m<sub>2</sub>): slowing at g it rises a further v² / (2g) = {=v2/20:3} m. Total: {h} + {=v2/20:3} = {=H:2} m.",
            "Schritt 2 (Faden schlaff, auf m<sub>2</sub> wirkt nur die Gewichtskraft): mit der Verzögerung g steigt er noch v² / (2g) = {=v2/20:3} m. Insgesamt: {h} + {=v2/20:3} = {=H:2} m.")]),
      },
      { // k3 sürtünmesiz eğik düzlem + makara: asılı cisim yere çarpınca blok eğik düzlemde yavaşlayarak çıkmaya devam eder
        vars: { s: { values: [1, 2] }, ang: "pick(s, 30, 37)", sn: "pick(s, 0.5, 0.6)", m1: { values: [2, 3, 4, 5] }, m2: { values: [2, 3, 4, 5] }, h: { values: [0.5, 0.8, 1, 1.2] },
          a: "10 * (m2 - m1 * sn) / (m1 + m2)", v2: "2 * a * h", D: "v2 / (20 * sn)" },
        where: ["a > 0", "D >= 0.1", ex("D", 2), ex("a", 3)],
        answer: "D", decimals: 2, unit: "m",
        distractors: ["h", "v2 / 20", "v2 / (10 * sn)", "h + D", "10 * m2 / (m1 + m2) * 2 * h / (20 * sn)"],
        figure: ayrFig("egik"),
        text: X((w) => w("Eğim açısı {ang}° olan sürtünmesiz bir eğik düzlemdeki m<sub>1</sub> = {m1} kg kütleli blok, düzlemin tepesindeki hafif ve sürtünmesiz bir makaradan geçen iple m<sub>2</sub> = {m2} kg kütleli asılı bir cisme bağlıdır. Asılı cisim yerden h = {h} m yükseklikteyken sistem durgun hâlden serbest bırakılıyor; cisim yere çarpınca ip gevşiyor. Blok, bu andan sonra eğik düzlem boyunca kaç m daha yukarı çıkar? (g = 10 m/s², sin {ang}° = {sn}; düzlem yeterince uzundur.)",
          "A block of mass m<sub>1</sub> = {m1} kg on a frictionless incline of angle {ang}° is tied by a string over a light, frictionless pulley at the top of the incline to a hanging object of mass m<sub>2</sub> = {m2} kg. With the hanging object h = {h} m above the floor, the system is released from rest; when the object hits the floor the string goes slack. How many more metres does the block move up along the incline after that moment? (g = 10 m/s², sin {ang}° = {sn}; the incline is long enough.)",
          "Ein Block der Masse m<sub>1</sub> = {m1} kg auf einer reibungsfreien schiefen Ebene mit dem Neigungswinkel {ang}° ist über eine leichte, reibungsfreie Rolle an der Spitze mit einem hängenden Körper der Masse m<sub>2</sub> = {m2} kg verbunden. Der hängende Körper befindet sich h = {h} m über dem Boden, als das System aus der Ruhe losgelassen wird; beim Aufprall wird der Faden schlaff. Wie viele m bewegt sich der Block danach noch die Ebene hinauf? (g = 10 m/s², sin {ang}° = {sn}; die Ebene ist lang genug.)")),
        steps: X((w) => [
          w("1. adım (sistem birlikte): a = (m<sub>2</sub>·g − m<sub>1</sub>·g·sin{ang}°) / (m<sub>1</sub> + m<sub>2</sub>) = ({=10*m2} − {=10*m1*sn:2}) / {=m1+m2} = {=a:3} m/s². Asılı cisim h kadar inince blok da h kadar yol almıştır: v² = 2·a·h = {=v2:3} m²/s².",
            "Step 1 (system together): a = (m<sub>2</sub>·g − m<sub>1</sub>·g·sin{ang}°) / (m<sub>1</sub> + m<sub>2</sub>) = ({=10*m2} − {=10*m1*sn:2}) / {=m1+m2} = {=a:3} m/s². When the hanging object has fallen h, the block has also moved h: v² = 2·a·h = {=v2:3} m²/s².",
            "Schritt 1 (System gemeinsam): a = (m<sub>2</sub>·g − m<sub>1</sub>·g·sin{ang}°) / (m<sub>1</sub> + m<sub>2</sub>) = ({=10*m2} − {=10*m1*sn:2}) / {=m1+m2} = {=a:3} m/s². Nach der Fallstrecke h hat auch der Block h zurückgelegt: v² = 2·a·h = {=v2:3} m²/s²."),
          w("2. adım (ip gevşek): blokta yalnız ağırlığın eğim bileşeni kalır, a' = g·sin{ang}° = {=10*sn} m/s² (yavaşlatır) → d = v² / (2·a') = {=v2:3} / {=20*sn} = {=D:2} m.",
            "Step 2 (string slack): only the component of the weight along the incline remains, a' = g·sin{ang}° = {=10*sn} m/s² (slowing down) → d = v² / (2·a') = {=v2:3} / {=20*sn} = {=D:2} m.",
            "Schritt 2 (Faden schlaff): es bleibt nur die Hangabtriebskomponente, a' = g·sin{ang}° = {=10*sn} m/s² (bremsend) → d = v² / (2·a') = {=v2:3} / {=20*sn} = {=D:2} m.")]),
      },
      { // k4 kuyudan çekilen kova: halat t₁ sonra kopar, kova önce yükselip sonra su yüzeyine düşer → kopmadan sonra geçen süre
        vars: { s: { values: [1, 2] }, a: "pick(s, 1.25, 2.25)", m: { values: [6, 8, 10, 12] }, t1: { values: [1, 2, 3, 4] },
          T: "m * (10 + a)", v: "a * t1", hh: "a * t1 * t1 / 2", tt: "(v + sqrt(v * v + 20 * hh)) / 10" },
        where: [ex("tt", 2), ex("T", 1)],
        answer: "tt", decimals: 2, unit: "s",
        distractors: ["sqrt(2 * hh / 10)", "v / 10", "2 * v / 10", "tt + t1"],
        figure: ayrFig("kuyu"),
        text: X((w) => w("Kütlesi (içindeki suyla) m = {m} kg olan bir kova, kuyudaki su yüzeyinden durgun hâlden düşey yukarı çekilmeye başlanıyor. Halat kovayı büyüklüğü T = {T} N olan sabit bir kuvvetle çekiyor ve t<sub>1</sub> = {t1} s sonra kopuyor. Kova, halat koptuktan kaç s sonra su yüzeyine çarpar? (g = 10 m/s²; hava direnci önemsizdir.)",
          "A bucket of mass m = {m} kg (with its water) starts from rest at the water surface in a well and is pulled vertically upward. The rope pulls it with a constant force of magnitude T = {T} N and breaks after t<sub>1</sub> = {t1} s. How many seconds after the rope breaks does the bucket hit the water surface? (g = 10 m/s²; air resistance is negligible.)",
          "Ein Eimer der Masse m = {m} kg (samt Wasser) wird von der Wasseroberfläche in einem Brunnen aus der Ruhe senkrecht nach oben gezogen. Das Seil zieht mit einer konstanten Kraft vom Betrag T = {T} N und reißt nach t<sub>1</sub> = {t1} s. Wie viele Sekunden nach dem Reißen des Seils trifft der Eimer auf die Wasseroberfläche? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (halat gerili): a = (T − m·g) / m = ({T} − {=10*m}) / {m} = {a} m/s². Kopma anında v = a·t<sub>1</sub> = {=v:2} m/s (yukarı) ve kova su yüzeyinden h = ½·a·t<sub>1</sub>² = {=hh:3} m yukarıdadır.",
            "Step 1 (rope taut): a = (T − m·g) / m = ({T} − {=10*m}) / {m} = {a} m/s². When it breaks, v = a·t<sub>1</sub> = {=v:2} m/s (upward) and the bucket is h = ½·a·t<sub>1</sub>² = {=hh:3} m above the water.",
            "Schritt 1 (Seil gespannt): a = (T − m·g) / m = ({T} − {=10*m}) / {m} = {a} m/s². Beim Reißen ist v = a·t<sub>1</sub> = {=v:2} m/s (nach oben), und der Eimer ist h = ½·a·t<sub>1</sub>² = {=hh:3} m über dem Wasser."),
          w("2. adım (halat koptu, yalnız ağırlık): yukarı yön (+) ile −h = v·t − ½·g·t² → 5t² − {=v:2}·t − {=hh:3} = 0 → t = (v + √(v² + 2·g·h)) / g = ({=v:2} + {=sqrt(v*v+20*hh):3}) / 10 = {=tt:2} s.",
            "Step 2 (rope broken, only the weight acts): with upward (+), −h = v·t − ½·g·t² → 5t² − {=v:2}·t − {=hh:3} = 0 → t = (v + √(v² + 2·g·h)) / g = ({=v:2} + {=sqrt(v*v+20*hh):3}) / 10 = {=tt:2} s.",
            "Schritt 2 (Seil gerissen, nur Gewichtskraft): mit nach oben (+) gilt −h = v·t − ½·g·t² → 5t² − {=v:2}·t − {=hh:3} = 0 → t = (v + √(v² + 2·g·h)) / g = ({=v:2} + {=sqrt(v*v+20*hh):3}) / 10 = {=tt:2} s.")]),
      },
      { // k5 eğimli rampada halatla çekilen yük arabası: halat kopar, araba durup geri kayar → kopma noktasına dönüş süresi
        vars: { s: { values: [1, 2] }, ang: "pick(s, 30, 37)", sn: "pick(s, 0.5, 0.6)", m: { values: [20, 40, 50, 80] }, a1: { values: [0.5, 1, 1.5, 2] }, t1: { values: [2, 3, 4] },
          F: "m * (a1 + 10 * sn)", v: "a1 * t1", tg: "2 * v / (10 * sn)" },
        where: [ex("tg", 2)],
        answer: "tg", decimals: 2, unit: "s",
        distractors: ["v / (10 * sn)", "2 * v / 10", "tg + t1", "2 * (F / m) * t1 / (10 * sn)"],
        figure: ayrFig("rampa"),
        text: X((w) => w("Eğim açısı {ang}° olan sürtünmesiz bir yükleme rampasında durgun duran m = {m} kg kütleli tekerlekli bir yük arabası, rampaya paralel bir halatla büyüklüğü F = {F} N olan sabit bir kuvvetle yukarı çekiliyor. Halat, çekme başladıktan t<sub>1</sub> = {t1} s sonra kopuyor. Araba, halatın koptuğu noktaya kopmadan kaç s sonra geri döner? (g = 10 m/s², sin {ang}° = {sn}; rampa yeterince uzundur.)",
          "A wheeled cart of mass m = {m} kg is at rest on a frictionless loading ramp inclined at {ang}°. A rope parallel to the ramp pulls it up with a constant force of magnitude F = {F} N. The rope breaks t<sub>1</sub> = {t1} s after the pulling starts. How many seconds after the break does the cart return to the point where the rope broke? (g = 10 m/s², sin {ang}° = {sn}; the ramp is long enough.)",
          "Ein Transportwagen der Masse m = {m} kg ruht auf einer reibungsfreien Laderampe mit dem Neigungswinkel {ang}°. Ein zur Rampe paralleles Seil zieht ihn mit einer konstanten Kraft vom Betrag F = {F} N hinauf. Das Seil reißt t<sub>1</sub> = {t1} s nach Beginn des Ziehens. Wie viele Sekunden nach dem Reißen ist der Wagen wieder an der Stelle, an der das Seil riss? (g = 10 m/s², sin {ang}° = {sn}; die Rampe ist lang genug.)")),
        steps: X((w) => [
          w("1. adım (halat gerili): a<sub>1</sub> = (F − m·g·sin{ang}°) / m = ({F} − {=10*m*sn}) / {m} = {a1} m/s² → kopma anında v = a<sub>1</sub>·t<sub>1</sub> = {=v:2} m/s (rampa yukarı).",
            "Step 1 (rope taut): a<sub>1</sub> = (F − m·g·sin{ang}°) / m = ({F} − {=10*m*sn}) / {m} = {a1} m/s² → at the break v = a<sub>1</sub>·t<sub>1</sub> = {=v:2} m/s (up the ramp).",
            "Schritt 1 (Seil gespannt): a<sub>1</sub> = (F − m·g·sin{ang}°) / m = ({F} − {=10*m*sn}) / {m} = {a1} m/s² → beim Reißen v = a<sub>1</sub>·t<sub>1</sub> = {=v:2} m/s (rampenaufwärts)."),
          w("2. adım (halat koptu): arabada yalnız ağırlığın eğim bileşeni kalır, a<sub>2</sub> = g·sin{ang}° = {=10*sn} m/s² (aşağı yönlü). Araba önce durur, sonra geri kayar; aynı noktaya dönüş süresi t = 2·v / a<sub>2</sub> = {=2*v:2} / {=10*sn} = {=tg:2} s.",
            "Step 2 (rope broken): only the component of the weight along the ramp remains, a<sub>2</sub> = g·sin{ang}° = {=10*sn} m/s² (down the ramp). The cart stops, then slides back; the time to return to the same point is t = 2·v / a<sub>2</sub> = {=2*v:2} / {=10*sn} = {=tg:2} s.",
            "Schritt 2 (Seil gerissen): es bleibt nur die Hangabtriebskomponente, a<sub>2</sub> = g·sin{ang}° = {=10*sn} m/s² (rampenabwärts). Der Wagen hält an und rollt zurück; die Zeit bis zur selben Stelle ist t = 2·v / a<sub>2</sub> = {=2*v:2} / {=10*sn} = {=tg:2} s.")]),
      },
    ],
  });

  // ================= 2) kuvvet-ivmeli-arac (11 zor) =================
  // 1. adım: araçla birlikte hareket eden cisim (sarkaç, yaslanan blok, bant üstündeki valiz, yolcu, rampadaki sandık) için
  // Newton'un 2. yasası → aracın ivmesi; 2. adım: bu ivmeyle araç için kuvvet / süre / hız.
  const aracFig = (kind) => (v, f) => {
    if (kind === "sarkac") { // ivmelenen minibüsün tavanından asılı sarkaç geriye sapar
      const s = f.svg(340, 180), yz = 166, th = Math.atan(v.tq), L = 62, hx = 170, hy = 66, bx = hx - L * Math.sin(th), by = hy + L * Math.cos(th);
      s.add(f.zemin("plain", 8, 332, yz), f.rect(92, 60, 180, 86, "obj", 8), f.rect(234, 70, 30, 30, "thin", 3), f.circle(126, yz - 10, 10), f.circle(230, yz - 10, 10));
      s.add(f.dashed(hx, hy, hx, hy + L + 10), f.line(hx, hy, bx, by), f.circle(bx, by, 6, "obj"), f.dot(hx, hy, 2.5));
      s.add(f.path(`M ${hx} ${hy + 30} A 30 30 0 0 1 ${hx - 30 * Math.sin(th)} ${hy + 30 * Math.cos(th)}`, "thin"), f.text(hx + 8, hy + 44, "θ", { a: "start", cls: "mut", halo: true }));
      s.add(f.text(190, 120, "tan θ = " + f.$("tq"), { a: "start", cls: "mut", halo: true }));
      s.add(f.arrow(250, 34, 310, 34, "ln", 8), f.text(246, 34, FC(f, "hareket", "motion", "Bewegung"), { a: "end", cls: "mut", halo: true }));
      s.add(f.arrow(90, 128, 44, 128, "ln", 8), f.text(14, 110, "f = " + f.$("f") + " N", { a: "start", halo: true }), f.text(12, 20, "M = " + f.$("M") + " kg", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    if (kind === "yasli") { // deney arabasının ön yüzüne yaslanmış blok düşmeden durur
      const s = f.svg(340, 160), yz = 132;
      s.add(f.zemin("ray", 8, 332, yz), f.nesne("cart", 120, yz - 62, 110, 62, "M"), f.nesne("block", 230, yz - 58, 26, 32, ""), f.text(262, yz - 42, "m", { a: "start", halo: true }));
      s.add(f.arrow(60, yz - 34, 116, yz - 34, "ln", 8), f.text(88, yz - 50, "F = ?", { cls: "b", halo: true }));
      s.add(f.text(12, 18, "M = " + f.$("M") + " kg, m = " + f.$("m") + " kg, μₛ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
      return s;
    }
    if (kind === "bant") { // eğimli taşıma bandı + valiz
      const s = f.svg(340, 180), a = v.ang * Math.PI / 180, x0 = 50, y0 = 150, run = 120 / Math.tan(a), x1 = x0 + run, y1 = y0 - 120;
      const ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a), r0 = 8;
      s.add(f.zemin("plain", 8, 332, 172), f.line(x0 - r0 * nx, y0 - r0 * ny, x1 - r0 * nx, y1 - r0 * ny, "ln thick"), f.line(x0 + r0 * nx, y0 + r0 * ny, x1 + r0 * nx, y1 + r0 * ny, "ln thick"));
      s.add(f.circle(x0, y0, r0), f.circle(x1, y1, r0), f.line(x0, y0 + r0, x0, 172), f.line(x1, y1 + r0, x1, 172));
      const bx = x0 + 70 * ux + (r0) * nx, by = y0 + 70 * uy + (r0) * ny, P = (p, q) => [bx + p * ux + q * nx, by + p * uy + q * ny];
      s.add(f.poly([P(-17, 0), P(17, 0), P(17, 24), P(-17, 24)], "obj"));
      s.add(f.dashed(x0, y0, x0 + 60, y0), f.path(`M ${x0 + 40} ${y0} A 40 40 0 0 0 ${x0 + 40 * ux} ${y0 + 40 * uy}`, "thin"), f.text(x0 + 46, y0 - 9, v.ang + "°", { a: "start", cls: "mut", halo: true }));
      const A1 = P(22, 40), A2 = P(60, 40);
      s.add(f.arrow(A1[0], A1[1], A2[0], A2[1], "ln", 8), f.text(A1[0] - 6, A1[1] - 6, "v", { a: "end", cls: "b", halo: true }));
      s.add(f.text(12, 18, "μₛ = " + f.$("mu") + ", v = " + f.$("v") + " m/s", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    if (kind === "kemer") { // frenleyen otomobil: başlangıç ve duruş konumu
      const s = f.svg(340, 170), yz = 118, k = 220 / 50, x1 = 70, x2 = x1 + k * v.d;
      s.add(f.zemin("plain", 8, 332, yz), f.simgeBuyuk("car", x1 - 24, yz - 12.5, 1.2), f.rect(x2 - 48, yz - 24, 48, 21, "ghost"));
      s.add(f.arrow(x1 - 40, yz - 50, x1 + 10, yz - 50, "ln", 8), f.text(x1 - 15, yz - 64, "v₀ = " + f.$("v0") + " m/s", { halo: true }));
      s.add(f.dimH(x1, x2, yz + 20, "d = " + f.$("d") + " m", true, true), f.line(x1, yz - 4, x1, yz + 24, "thin"), f.text(x2 - 30, yz - 44, FC(f, "durur", "stops", "steht"), { cls: "mut", halo: true }));
      s.add(f.text(330, 18, FC(f, "yolcu: ", "passenger: ", "Fahrgast: ") + f.$("m") + " kg", { a: "end", cls: "mut", halo: true }));
      return s;
    }
    // kamyon kasasında sürtünmesiz rampa (arkası yüksek) + sandık
    const s = f.svg(340, 170), yz = 158, a = Math.atan(v.tq), xk = 40, xr0 = 70, xr1 = 230, yk = 110, H = (xr1 - xr0) * v.tq;
    s.add(f.zemin("plain", 8, 332, yz), f.rect(xk - 10, yk, 240, 18, "obj"), f.rect(250, 72, 56, 56, "obj", 6), f.rect(262, 80, 30, 20, "thin", 3), f.circle(80, yz - 12, 12), f.circle(270, yz - 12, 12));
    s.add(f.poly([[xr0, yk], [xr1, yk], [xr0, yk - H]], "obj"));
    const ux = Math.cos(a), uy = Math.sin(a), nx = Math.sin(a), ny = -Math.cos(a), sx = xr0 + 60 * ux, sy = yk - H + 60 * uy, P = (p, q) => [sx + p * ux + q * nx, sy + p * uy + q * ny];
    s.add(f.poly([P(-14, 0), P(14, 0), P(14, 22), P(-14, 22)], "obj"));
    s.add(f.path(`M ${xr1 - 40} ${yk} A 40 40 0 0 1 ${xr1 - 40 * ux} ${yk - 40 * uy}`, "thin"), f.text(xr1 - 46, yk - 10, "α", { a: "end", cls: "mut", halo: true }));
    s.add(f.arrow(250, 40, 310, 40, "ln", 8), f.text(246, 40, FC(f, "hareket", "motion", "Bewegung"), { a: "end", cls: "mut", halo: true }), f.text(12, 18, "tan α = " + f.$("tq") + ", t = " + f.$("t") + " s", { a: "start", cls: "mut", halo: true }));
    return s;
  };
  QB.add({
    id: "fiz11-kuvvet-ivmeli-arac-zor", subject: "fizik", topic: "kuvvet", grade: 11, level: 3,
    aile: "kuvvet-ivmeli-arac", outcome: "FİZ.11.1.5", celdiriciIsaret: true,
    unit: "N",
    scenarios: [
      { // k1 minibüs tavanındaki sarkaç açısından ivme → motorun itme kuvveti (direnç var)
        vars: { M: { values: [1000, 1200, 1500] }, tq: { values: [0.1, 0.15, 0.2, 0.25, 0.3] }, f: { values: [300, 400, 500, 600] }, a: "10 * tq", Fm: "M * a + f" },
        where: ["M * a > f"],
        answer: "Fm", decimals: 0, unit: "N",
        distractors: ["M * a", "M * a - f", "M * tq + f", "M * a + 2 * f"],
        figure: aracFig("sarkac"),
        text: X((w) => w("Düz ve yatay bir yolda sabit ivmeyle hızlanan, yolcularıyla birlikte kütlesi M = {M} kg olan bir minibüsün tavanına hafif bir iple küçük bir cisim asılmıştır. Hızlanma sırasında ip, düşeyle tan θ = {tq} olacak biçimde θ açısı yapıp minibüse göre sabit duruyor. Minibüse hareketine zıt yönde toplam f = {f} N direnç kuvveti etki ettiğine göre motorun minibüse sağladığı itme kuvveti kaç N'dur? (g = 10 m/s²)",
          "A small object hangs on a light string from the roof of a minibus that, together with its passengers, has mass M = {M} kg and speeds up with constant acceleration on a straight horizontal road. While speeding up, the string stays at rest relative to the minibus, making an angle θ with the vertical such that tan θ = {tq}. A total resistive force f = {f} N acts on the minibus opposite to its motion. What is the driving force provided by the engine, in N? (g = 10 m/s²)",
          "Am Dach eines Kleinbusses, der samt Fahrgästen die Masse M = {M} kg hat und auf einer geraden waagerechten Straße gleichmäßig beschleunigt, hängt an einem leichten Faden ein kleiner Körper. Beim Beschleunigen ruht der Faden relativ zum Bus und bildet mit der Senkrechten den Winkel θ mit tan θ = {tq}. Entgegen der Bewegung wirkt insgesamt die Widerstandskraft f = {f} N. Wie groß ist die Antriebskraft des Motors, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("1. adım (sarkaç cismi, Newton'un 2. yasası): düşeyde T·cos θ = m·g, yatayda T·sin θ = m·a → a = g·tan θ = 10·{tq} = {=a:2} m/s² (minibüsün ivmesi).",
            "Step 1 (the hanging object, Newton's second law): vertically T·cos θ = m·g, horizontally T·sin θ = m·a → a = g·tan θ = 10·{tq} = {=a:2} m/s² (the minibus's acceleration).",
            "Schritt 1 (hängender Körper, zweites newtonsches Gesetz): senkrecht T·cos θ = m·g, waagerecht T·sin θ = m·a → a = g·tan θ = 10·{tq} = {=a:2} m/s² (Beschleunigung des Busses)."),
          w("2. adım (minibüs): F − f = M·a → F = {M}·{=a:2} + {f} = {=Fm} N.",
            "Step 2 (minibus): F − f = M·a → F = {M}·{=a:2} + {f} = {=Fm} N.",
            "Schritt 2 (Bus): F − f = M·a → F = {M}·{=a:2} + {f} = {=Fm} N.")]),
      },
      { // k2 arabanın ön yüzüne yaslanan blok düşmesin → en küçük ivme → arabayı iten en küçük kuvvet
        vars: { M: { values: [1, 1.5, 2] }, m: { values: [0.2, 0.25, 0.5] }, mu: { values: [0.5, 0.8, 1] }, a: "10 / mu", Fk: "(M + m) * a" },
        where: [ex("Fk", 2)],
        answer: "Fk", decimals: 2, unit: "N",
        distractors: ["M * a", "(M + m) * 10 * mu", "m * a", "(M + m) * 10"],
        figure: aracFig("yasli"),
        text: X((w) => w("Sürtünmesiz yatay bir rayda duran M = {M} kg kütleli bir deney arabasının düşey ön yüzüne m = {m} kg kütleli bir blok yaslanıyor ve araba arkadan yatay bir F kuvvetiyle itilerek hızlandırılıyor. Blok ile arabanın ön yüzü arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olduğuna göre bloğun aşağı kaymadan araba ile birlikte gitmesi için F en az kaç N olmalıdır? (g = 10 m/s²)",
          "A block of mass m = {m} kg is held against the vertical front face of a lab cart of mass M = {M} kg standing on a frictionless horizontal track, and the cart is pushed from behind by a horizontal force F so that it accelerates. The coefficient of static friction between the block and the cart's front face is μ<sub>s</sub> = {mu}. What is the least value of F, in N, for the block to move with the cart without sliding down? (g = 10 m/s²)",
          "An die senkrechte Vorderseite eines Versuchswagens der Masse M = {M} kg, der auf einer reibungsfreien waagerechten Schiene steht, wird ein Block der Masse m = {m} kg gelegt; der Wagen wird von hinten mit einer waagerechten Kraft F beschleunigt. Die Haftreibungszahl zwischen Block und Vorderseite ist μ<sub>s</sub> = {mu}. Wie groß muss F mindestens sein, damit der Block nicht herunterrutscht und mitfährt, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("1. adım (blok): yatayda ön yüz bloğu iter, N = m·a; düşeyde sürtünme ağırlığı taşımalı: μ<sub>s</sub>·N ≥ m·g → a ≥ g / μ<sub>s</sub> = 10 / {mu} = {=a:2} m/s².",
            "Step 1 (block): horizontally the front face pushes the block, N = m·a; vertically friction must hold the weight: μ<sub>s</sub>·N ≥ m·g → a ≥ g / μ<sub>s</sub> = 10 / {mu} = {=a:2} m/s².",
            "Schritt 1 (Block): waagerecht drückt die Vorderseite den Block, N = m·a; senkrecht muss die Reibung das Gewicht tragen: μ<sub>s</sub>·N ≥ m·g → a ≥ g / μ<sub>s</sub> = 10 / {mu} = {=a:2} m/s²."),
          w("2. adım (araba + blok birlikte): F = (M + m)·a = {=M+m:2}·{=a:2} = {=Fk:2} N.",
            "Step 2 (cart + block together): F = (M + m)·a = {=M+m:2}·{=a:2} = {=Fk:2} N.",
            "Schritt 2 (Wagen + Block gemeinsam): F = (M + m)·a = {=M+m:2}·{=a:2} = {=Fk:2} N.")]),
      },
      { // k3 eğimli taşıma bandı: valiz kaymadan en büyük ivme → banda v hızını kazandırmanın en kısa süresi
        vars: { mu: { values: [0.8, 0.9, 1] }, v: { values: [1, 1.2, 1.5, 2, 2.4, 3] }, ang: 37, sn: 0.6, cs: 0.8, a: "10 * (mu * cs - sn)", tt: "v / a" },
        where: [ex("tt", 2), "tt <= 6"],
        answer: "tt", decimals: 2, unit: "s",
        distractors: ["v / (10 * mu * cs)", "v / (10 * (mu * cs + sn))", "v / (10 * (mu - sn))", "v / (10 * mu)"],
        figure: aracFig("bant"),
        text: X((w) => w("Bir havalimanında eğim açısı 37° olan bir taşıma bandı durgunken üzerine bir valiz konuyor. Bant, valizi kaydırmadan yukarı yönde sabit ivmeyle hızlandırılarak v = {v} m/s hızına çıkarılacaktır. Valiz ile bant arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olduğuna göre bu hızlanma en az kaç s sürmelidir? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)",
          "At an airport, a suitcase is placed on a conveyor belt inclined at 37° while the belt is at rest. The belt is to be accelerated uniformly upward, without the suitcase slipping, to a speed of v = {v} m/s. The coefficient of static friction between suitcase and belt is μ<sub>s</sub> = {mu}. What is the shortest time, in s, this speeding up can take? (g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8)",
          "Auf einem Flughafen wird ein Koffer auf ein ruhendes, um 37° geneigtes Förderband gelegt. Das Band soll den Koffer ohne Rutschen gleichmäßig nach oben auf v = {v} m/s beschleunigen. Die Haftreibungszahl zwischen Koffer und Band ist μ<sub>s</sub> = {mu}. Wie viele Sekunden muss dieses Beschleunigen mindestens dauern? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)")),
        steps: X((w) => [
          w("1. adım (valiz, Newton'un 2. yasası): bant boyunca yukarı f<sub>s</sub> − m·g·sin 37° = m·a; en büyük statik sürtünme f<sub>s</sub> = μ<sub>s</sub>·m·g·cos 37° → a<sub>max</sub> = g·(μ<sub>s</sub>·cos 37° − sin 37°) = 10·({=mu*cs:2} − 0,6) = {=a:2} m/s².",
            "Step 1 (suitcase, Newton's second law): up along the belt f<sub>s</sub> − m·g·sin 37° = m·a; the greatest static friction is f<sub>s</sub> = μ<sub>s</sub>·m·g·cos 37° → a<sub>max</sub> = g·(μ<sub>s</sub>·cos 37° − sin 37°) = 10·({=mu*cs:2} − 0.6) = {=a:2} m/s².",
            "Schritt 1 (Koffer, zweites newtonsches Gesetz): längs des Bandes nach oben f<sub>s</sub> − m·g·sin 37° = m·a; die größte Haftreibung ist f<sub>s</sub> = μ<sub>s</sub>·m·g·cos 37° → a<sub>max</sub> = g·(μ<sub>s</sub>·cos 37° − sin 37°) = 10·({=mu*cs:2} − 0,6) = {=a:2} m/s²."),
          w("2. adım: en kısa süre en büyük ivmeyle olur, t = v / a<sub>max</sub> = {v} / {=a:2} = {=tt:2} s.",
            "Step 2: the shortest time comes with the greatest acceleration, t = v / a<sub>max</sub> = {v} / {=a:2} = {=tt:2} s.",
            "Schritt 2: die kürzeste Zeit ergibt sich mit der größten Beschleunigung, t = v / a<sub>max</sub> = {v} / {=a:2} = {=tt:2} s.")]),
      },
      { // k4 fren yapan otomobil: duruş yolundan ivme → emniyet kemerinin yolcuya ortalama kuvveti
        vars: { v0: { values: [10, 15, 20, 25] }, d: { values: [20, 25, 30, 40, 50] }, m: { values: [50, 60, 70, 80] }, a: "v0 * v0 / (2 * d)", Fk: "m * a" },
        where: ["a >= 2", "a <= 8", ex("Fk", 1)],
        answer: "Fk", decimals: 1, unit: "N",
        distractors: ["m * v0 * v0 / d", "m * v0 / d", "m * 10", "m * a + m * 10"],
        figure: aracFig("kemer"),
        text: X((w) => w("Düz ve yatay bir yolda v<sub>0</sub> = {v0} m/s hızla giden bir otomobilin sürücüsü fren yapıyor ve otomobil düzgün yavaşlayarak d = {d} m yol alıp duruyor. Ön koltuktaki yolcunun kütlesi m = {m} kg'dır ve yolcuyu araçla birlikte yavaşlatan yatay kuvveti yalnız emniyet kemeri sağlıyor. Bu kuvvetin büyüklüğü kaç N'dur?",
          "A car moving at v<sub>0</sub> = {v0} m/s on a straight horizontal road brakes and, slowing down uniformly, stops after travelling d = {d} m. The front-seat passenger has mass m = {m} kg, and the horizontal force that slows the passenger down together with the car is provided only by the seat belt. What is the magnitude of this force, in N?",
          "Ein Auto fährt auf einer geraden waagerechten Straße mit v<sub>0</sub> = {v0} m/s, bremst und kommt gleichmäßig verzögert nach d = {d} m zum Stehen. Der Beifahrer hat die Masse m = {m} kg; die waagerechte Kraft, die ihn zusammen mit dem Wagen abbremst, liefert nur der Sicherheitsgurt. Wie groß ist diese Kraft, in N?")),
        steps: X((w) => [
          w("1. adım (otomobilin ivmesi): 0 = v<sub>0</sub>² − 2·a·d → a = v<sub>0</sub>² / (2·d) = {=v0*v0} / {=2*d} = {=a:3} m/s² (yavaşlama).",
            "Step 1 (the car's acceleration): 0 = v<sub>0</sub>² − 2·a·d → a = v<sub>0</sub>² / (2·d) = {=v0*v0} / {=2*d} = {=a:3} m/s² (deceleration).",
            "Schritt 1 (Beschleunigung des Autos): 0 = v<sub>0</sub>² − 2·a·d → a = v<sub>0</sub>² / (2·d) = {=v0*v0} / {=2*d} = {=a:3} m/s² (Verzögerung)."),
          w("2. adım (yolcu, Newton'un 2. yasası): yolcu da aynı ivmeyle yavaşlar; yatayda tek kuvvet kemerinki: F = m·a = {m}·{=a:3} = {=Fk:1} N. (Ağırlık düşeydir, koltuk tarafından dengelenir.)",
            "Step 2 (passenger, Newton's second law): the passenger slows with the same acceleration; the only horizontal force is the belt's: F = m·a = {m}·{=a:3} = {=Fk:1} N. (The weight is vertical and balanced by the seat.)",
            "Schritt 2 (Fahrgast, zweites newtonsches Gesetz): der Fahrgast wird gleich stark verzögert; die einzige waagerechte Kraft ist die des Gurts: F = m·a = {m}·{=a:3} = {=Fk:1} N. (Die Gewichtskraft ist senkrecht und wird vom Sitz ausgeglichen.)")]),
      },
      { // k5 kamyon kasasında sürtünmesiz rampadaki sandık kaymıyor → kamyonun ivmesi → t s sonraki hız
        vars: { tq: { values: [0.1, 0.15, 0.2, 0.25] }, t: { values: [3, 4, 5, 6] }, a: "10 * tq", vv: "a * t" },
        answer: "vv", decimals: 1, unit: "m/s",
        distractors: ["10 * tq", "5 * tq * t * t", "5 * tq * t", "10 * t * tq / sqrt(1 + tq * tq)"],
        figure: aracFig("kamyon"),
        text: X((w) => w("Bir kamyonun yatay kasasına, eğim açısı α (tan α = {tq}) olan sürtünmesiz bir rampa sabitlenmiştir; rampanın yüksek ucu kamyonun arka tarafındadır. Kamyon durgun hâlden düz yolda sabit ivmeyle hızlanırken rampanın üzerindeki sandık rampaya göre kaymadan duruyor. Kamyonun t = {t} s sonraki hızı kaç m/s'dir? (g = 10 m/s²)",
          "A frictionless ramp with incline angle α (tan α = {tq}) is fixed on the horizontal bed of a truck, with its high end towards the back of the truck. As the truck speeds up from rest with constant acceleration on a straight road, a crate on the ramp stays at rest relative to the ramp. What is the truck's speed after t = {t} s, in m/s? (g = 10 m/s²)",
          "Auf der waagerechten Ladefläche eines Lastwagens ist eine reibungsfreie Rampe mit dem Neigungswinkel α (tan α = {tq}) befestigt; ihr hohes Ende zeigt zum Heck. Während der Lastwagen aus der Ruhe auf gerader Straße gleichmäßig beschleunigt, ruht eine Kiste auf der Rampe relativ zur Rampe. Wie groß ist die Geschwindigkeit des Lastwagens nach t = {t} s, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("1. adım (sandık, Newton'un 2. yasası): sürtünme yok; yalnız ağırlık ve rampanın dik tepkisi N vardır. Düşeyde N·cos α = m·g, yatayda N·sin α = m·a → a = g·tan α = 10·{tq} = {=a:2} m/s².",
            "Step 1 (crate, Newton's second law): there is no friction; only the weight and the normal force N of the ramp act. Vertically N·cos α = m·g, horizontally N·sin α = m·a → a = g·tan α = 10·{tq} = {=a:2} m/s².",
            "Schritt 1 (Kiste, zweites newtonsches Gesetz): keine Reibung; es wirken nur die Gewichtskraft und die Normalkraft N der Rampe. Senkrecht N·cos α = m·g, waagerecht N·sin α = m·a → a = g·tan α = 10·{tq} = {=a:2} m/s²."),
          w("2. adım (kamyon, sandıkla aynı ivme): v = a·t = {=a:2}·{t} = {=vv:1} m/s.",
            "Step 2 (truck, same acceleration as the crate): v = a·t = {=a:2}·{t} = {=vv:1} m/s.",
            "Schritt 2 (Lastwagen, gleiche Beschleunigung wie die Kiste): v = a·t = {=a:2}·{t} = {=vv:1} m/s.")]),
      },
    ],
  });

  // ================= 3) kuvvet-itisme (11 zor) =================
  // 1. adım: etki-tepki (Newton'un 3. yasası) → iki cisme eşit büyüklükte zıt kuvvet; Newton'un 2. yasası → ivme/hız;
  // 2. adım: hareket denklemleri → uzaklık / süre / buluşma noktası.
  const itsFig = (kind) => (v, f) => {
    const L1 = (s) => f.text(12, 18, s, { a: "start", cls: "mut", halo: true }), L2 = (s) => f.text(12, 36, s, { a: "start", cls: "mut", halo: true });
    const kaykay = (x, yb, w) => f.rect(x, yb - 9, w, 5, "obj", 2) + f.circle(x + 7, yb - 4, 4) + f.circle(x + w - 7, yb - 4, 4);
    if (kind === "kizak") { // karlı zeminde iki kızak; çocuklar birbirini itiyor
      const s = f.svg(340, 150), yz = 126;
      s.add(f.zemin("kar", 8, 332, yz), f.nesne("sled", 98, yz - 22, 72, 22, ""), f.nesne("sled", 172, yz - 22, 72, 22, ""), f.text(120, yz - 44, "m₁", { halo: true }), f.text(222, yz - 44, "m₂", { halo: true }));
      s.add(f.kisi(150, yz - 22, 44, 1), f.kisi(188, yz - 22, 44, -1));
      s.add(f.arrow(94, yz - 11, 50, yz - 11, "ln", 8), f.text(60, yz - 24, "F", { cls: "b", halo: true }), f.arrow(248, yz - 11, 292, yz - 11, "ln", 8), f.text(282, yz - 24, "F", { cls: "b", halo: true }));
      s.add(L1("m₁ = " + f.$("m1") + " kg, m₂ = " + f.$("m2") + " kg"), L2("F = " + f.$("F") + " N, Δt = " + f.$("dt") + " s, μ = " + f.$("mu")));
      return s;
    }
    if (kind === "uzay") { // istasyon dışında astronot alet kutusunu istasyondan uzağa itiyor
      const s = f.svg(340, 150), xa = 42 + 10 * v.L;
      s.add(f.duvar(34, 40, 132, -1), f.rect(34, 64, 8, 40, "thin", 2), f.text(48, 58, FC(f, "kapak", "hatch", "Luke"), { a: "start", cls: "mut", halo: true }));
      s.add(f.kisi(xa, 112, 46, 1), f.text(xa - 14, 98, "m₁", { a: "end", halo: true }), f.rect(xa + 18, 70, 28, 22, "obj", 2), f.text(xa + 32, 62, "m₂", { halo: true }));
      s.add(f.arrow(xa + 50, 81, xa + 94, 81, "ln", 8), f.text(xa + 102, 81, "F", { a: "start", cls: "b", halo: true }));
      s.add(f.dimH(42, xa, 130, "L = " + f.$("L") + " m", true, true));
      s.add(f.text(330, 18, "m₁ = " + f.$("m1") + " kg, m₂ = " + f.$("m2") + " kg", { a: "end", cls: "mut", halo: true }), f.text(330, 36, "F = " + f.$("F") + " N, Δt = " + f.$("dt") + " s", { a: "end", cls: "mut", halo: true }));
      return s;
    }
    if (kind === "ip") { // buzda iki kızak bir iple birbirine çekiliyor
      const s = f.svg(340, 150), yz = 112, g = 12 * v.L, xl = (340 - 120 - g) / 2, xr = xl + 60 + g;
      s.add(f.zemin("buz", 8, 332, yz), f.nesne("sled", xl, yz - 22, 60, 22, ""), f.nesne("sled", xr, yz - 22, 60, 22, ""), f.line(xl + 60, yz - 14, xr, yz - 14), f.text(xl + 30, yz - 32, "m₁", { halo: true }), f.text(xr + 30, yz - 32, "m₂", { halo: true }));
      s.add(f.arrow(xl + 8, yz - 52, xl + 52, yz - 52, "ln", 8), f.text(xl + 30, yz - 64, "T", { cls: "b", halo: true }), f.arrow(xr + 52, yz - 52, xr + 8, yz - 52, "ln", 8), f.text(xr + 30, yz - 64, "T", { cls: "b", halo: true }));
      s.add(f.dimH(xl + 60, xr, yz + 16, "L = " + f.$("L") + " m", true, true));
      s.add(L1("m₁ = " + f.$("m1") + " kg, m₂ = " + f.$("m2") + " kg, T = " + f.$("T") + " N"));
      return s;
    }
    if (kind === "duvar") { // kaykaydaki çocuk duvarı iterek uzaklaşıyor
      const s = f.svg(340, 150), yz = 124;
      s.add(f.zemin("plain", 8, 332, yz), f.duvar(40, 40, yz, -1), kaykay(46, yz, 50), f.kisi(64, yz - 9, 52, -1));
      s.add(f.arrow(80, yz - 36, 126, yz - 36, "ln", 8), f.text(134, yz - 36, "F", { a: "start", cls: "b", halo: true }));
      s.add(f.text(330, 18, "m = " + f.$("m") + " kg, F = " + f.$("F") + " N", { a: "end", cls: "mut", halo: true }), f.text(330, 36, "Δt = " + f.$("dt") + " s, f = " + f.$("f") + " N", { a: "end", cls: "mut", halo: true }));
      return s;
    }
    // kaykaydaki çocuk ip ile bahçe arabasını kendine çekiyor
    const s = f.svg(340, 150), yz = 116, xc = 60, xa = xc + 16 * v.L, hx = xc + 0.35 * 52, hy = yz - 9 - 0.68 * 52;
    s.add(f.zemin("plain", 8, 332, yz), kaykay(xc - 25, yz, 50), f.kisi(xc, yz - 9, 52, 1), f.nesne("cart", xa, yz - 34, 64, 34, "m₂"), f.line(hx, hy, xa, yz - 22));
    s.add(f.text(xc, yz - 70, "m₁", { halo: true }), f.dimH(xc, xa, yz + 16, "L = " + f.$("L") + " m", true, true));
    s.add(L1("T = " + f.$("T") + " N"), f.text(330, 18, "m₁ = " + f.$("m1") + " kg, f₁ = " + f.$("f1") + " N", { a: "end", cls: "mut", halo: true }), f.text(330, 36, "m₂ = " + f.$("m2") + " kg, f₂ = " + f.$("f2") + " N", { a: "end", cls: "mut", halo: true }));
    return s;
  };
  QB.add({
    id: "fiz11-kuvvet-itisme-ayrilma-zor", subject: "fizik", topic: "kuvvet", grade: 11, level: 3,
    aile: "kuvvet-itisme", outcome: "FİZ.11.1.4", celdiriciIsaret: true,
    unit: "m",
    scenarios: [
      { // k1 karda iki kızak itişiyor (itmede de sürtünme var) → ayrılınca durana kadar aradaki uzaklığın artışı
        vars: { m1: { values: [40, 50, 60] }, m2: { values: [30, 40, 50] }, F: { values: [120, 150, 200, 240] }, dt: { values: [0.2, 0.25, 0.3, 0.4, 0.5] }, mu: { values: [0.05, 0.1] },
          v1: "F * dt / m1 - 10 * mu * dt", v2: "F * dt / m2 - 10 * mu * dt", D: "(v1^2 + v2^2) / (20 * mu)" },
        where: ["abs(m1 - m2) > 1", "v1 >= 0.5", "v2 >= 0.5", "v1 <= 3", "v2 <= 3", "D <= 30", ex("D", 2)],
        answer: "D", decimals: 2, unit: "m",
        distractors: ["((F * dt / m1)^2 + (F * dt / m2)^2) / (20 * mu)", "(v1 + v2)^2 / (20 * mu)", "(v1^2 + v2^2) / (10 * mu)", "v1^2 / (20 * mu) + v2^2 / (20 * mu) + (v1 + v2) * dt / 2"],
        figure: itsFig("kizak"),
        text: X((w) => w("Karla kaplı düz bir zeminde, kızaklarıyla birlikte kütleleri m₁ = {m1} kg ve m₂ = {m2} kg olan iki çocuk yan yana durmaktadır. Çocuklar Δt = {dt} s boyunca birbirlerini F = {F} N büyüklüğünde sabit kuvvetle itip ayrılıyor. Kızaklarla kar arasındaki sürtünme katsayısı μ = {mu} olup sürtünme itme sırasında da etki etmektedir. İtme bittiği andan kızakların ikisi de durana kadar kızaklar arasındaki uzaklık kaç m artar? (g = 10 m/s²)",
          "On a flat snow-covered ground, two children who, together with their sleds, have masses m₁ = {m1} kg and m₂ = {m2} kg are at rest side by side. They push each other with a constant force of magnitude F = {F} N for Δt = {dt} s and move apart. The coefficient of friction between the sleds and the snow is μ = {mu}, and friction also acts during the push. From the moment the push ends until both sleds stop, by how many metres does the distance between the sleds increase? (g = 10 m/s²)",
          "Auf einem ebenen, schneebedeckten Boden stehen zwei Kinder, die samt Schlitten die Massen m₁ = {m1} kg und m₂ = {m2} kg haben, nebeneinander in Ruhe. Sie stoßen sich Δt = {dt} s lang mit einer konstanten Kraft vom Betrag F = {F} N voneinander ab. Die Reibungszahl zwischen Schlitten und Schnee ist μ = {mu}; die Reibung wirkt auch während des Abstoßens. Um wie viele Meter wächst der Abstand der Schlitten vom Ende des Abstoßens, bis beide Schlitten stehen? (g = 10 m/s²)")),
        steps: X((w) => [
          w("1. adım (etki-tepki + Newton'un 2. yasası, itme sırasında): iki kızağa eşit büyüklükte, zıt yönlü F etki eder; sürtünme de var. a₁ = F/m₁ − μ·g, v₁ = a₁·Δt = {=v1:2} m/s; a₂ = F/m₂ − μ·g, v₂ = a₂·Δt = {=v2:2} m/s.",
            "Step 1 (action–reaction + Newton's second law, during the push): the two sleds receive forces of equal magnitude F in opposite directions; friction also acts. a₁ = F/m₁ − μ·g, v₁ = a₁·Δt = {=v1:2} m/s; a₂ = F/m₂ − μ·g, v₂ = a₂·Δt = {=v2:2} m/s.",
            "Schritt 1 (actio = reactio + zweites newtonsches Gesetz, während des Abstoßens): Beide Schlitten erfahren gleich große, entgegengesetzte Kräfte F; dazu wirkt Reibung. a₁ = F/m₁ − μ·g, v₁ = a₁·Δt = {=v1:2} m/s; a₂ = F/m₂ − μ·g, v₂ = a₂·Δt = {=v2:2} m/s."),
          w("2. adım (ayrıldıktan sonra yalnız sürtünme, yavaşlama μ·g): her kızak v²/(2·μ·g) kadar kayar ve zıt yönlerde gider. Uzaklık artışı = (v₁² + v₂²)/(2·μ·g) = {=D:2} m.",
            "Step 2 (after separating only friction acts, deceleration μ·g): each sled slides v²/(2·μ·g) and they move in opposite directions. Increase in distance = (v₁² + v₂²)/(2·μ·g) = {=D:2} m.",
            "Schritt 2 (nach dem Trennen nur Reibung, Verzögerung μ·g): Jeder Schlitten gleitet v²/(2·μ·g) weit, in entgegengesetzte Richtungen. Zunahme des Abstands = (v₁² + v₂²)/(2·μ·g) = {=D:2} m.")]),
      },
      { // k2 astronot alet kutusunu istasyondan uzağa itiyor → kapağa varma süresi
        vars: { m1: { values: [100, 120, 150] }, m2: { values: [10, 20, 25, 30] }, F: { values: [40, 50, 60, 80] }, dt: { values: [0.5, 1, 1.5] }, L: { values: [6, 8, 10, 12, 15] },
          v1: "F * dt / m1", tt: "L / v1" },
        where: ["tt >= 5", "tt <= 60", ex("tt", 0)],
        answer: "tt", decimals: 0, unit: "s",
        distractors: ["L * m2 / (F * dt)", "L * (m1 + m2) / (F * dt)", "L * m1 / (2 * F * dt)", "L * m1 / F"],
        figure: itsFig("uzay"),
        text: X((w) => w("İstasyonun dışında, kapağa L = {L} m uzaklıkta duran ve donanımıyla birlikte kütlesi m₁ = {m1} kg olan bir astronot, elindeki m₂ = {m2} kg kütleli alet kutusunu istasyondan uzaklaşacak yönde Δt = {dt} s boyunca F = {F} N büyüklüğünde sabit kuvvetle itiyor. Astronotun itme sırasındaki yer değiştirmesi önemsenmeyecek kadar küçüktür ve başka kuvvet etki etmemektedir. İtme bittikten kaç s sonra astronot kapağa ulaşır?",
          "Outside the station, an astronaut who, with equipment, has mass m₁ = {m1} kg is at rest L = {L} m from the hatch. The astronaut pushes a tool box of mass m₂ = {m2} kg away from the station with a constant force of magnitude F = {F} N for Δt = {dt} s. The astronaut's displacement during the push is negligible and no other force acts. How many seconds after the push ends does the astronaut reach the hatch?",
          "Außerhalb der Station ruht ein Astronaut, der mit Ausrüstung die Masse m₁ = {m1} kg hat, im Abstand L = {L} m von der Luke. Er stößt eine Werkzeugkiste der Masse m₂ = {m2} kg Δt = {dt} s lang mit einer konstanten Kraft vom Betrag F = {F} N von der Station weg. Seine Verschiebung während des Stoßens ist vernachlässigbar, und es wirken keine weiteren Kräfte. Wie viele Sekunden nach dem Stoß erreicht der Astronaut die Luke?")),
        steps: X((w) => [
          w("1. adım (etki-tepki + Newton'un 2. yasası): kutu da astronotu F büyüklüğünde ve istasyona doğru iter. a₁ = F/m₁, v₁ = F·Δt/m₁ = {F}·{dt}/{m1} = {=v1:3} m/s (kutunun kütlesi astronotun hızını değiştirmez).",
            "Step 1 (action–reaction + Newton's second law): the box pushes the astronaut with a force of magnitude F towards the station. a₁ = F/m₁, v₁ = F·Δt/m₁ = {F}·{dt}/{m1} = {=v1:3} m/s (the box's mass does not affect the astronaut's speed).",
            "Schritt 1 (actio = reactio + zweites newtonsches Gesetz): Die Kiste drückt den Astronauten mit dem Betrag F zur Station hin. a₁ = F/m₁, v₁ = F·Δt/m₁ = {F}·{dt}/{m1} = {=v1:3} m/s (die Masse der Kiste ändert seine Geschwindigkeit nicht)."),
          w("2. adım (sabit hızlı hareket): t = L/v₁ = {L}/{=v1:3} = {=tt} s.",
            "Step 2 (uniform motion): t = L/v₁ = {L}/{=v1:3} = {=tt} s.",
            "Schritt 2 (gleichförmige Bewegung): t = L/v₁ = {L}/{=v1:3} = {=tt} s.")]),
      },
      { // k3 buzda ip ile birbirine çekilen iki kızak → karşılaşma süresi
        vars: { m1: { values: [30, 40, 50, 60] }, m2: { values: [20, 25, 30, 40] }, T: { values: [10, 15, 20, 24, 25, 30, 40, 50] }, L: { values: [4, 5, 6, 8, 9, 10, 12, 15] },
          a1: "T / m1", a2: "T / m2", tt: "sqrt(2 * L / (a1 + a2))" },
        where: ["tt <= 6", "abs(m1 - m2) > 1", ex("tt", 2)],
        answer: "tt", decimals: 2, unit: "s",
        distractors: ["sqrt(2 * L / a1)", "sqrt(L / (a1 + a2))", "sqrt(2 * L * (m1 + m2) / T)", "sqrt(2 * L / a2)"],
        figure: itsFig("ip"),
        text: X((w) => w("Sürtünmesiz kabul edilen buz üzerinde, aralarında L = {L} m uzaklık bulunan ve kütleleri (çocuklarıyla birlikte) m₁ = {m1} kg ile m₂ = {m2} kg olan iki kızak durmaktadır. Kızaklar arasındaki gergin ip çekilerek ipteki gerilme kuvveti T = {T} N değerinde sabit tutuluyor. Kızaklar harekete başladıktan kaç s sonra karşılaşır? (Kızakların boyutları önemsizdir.)",
          "Two sleds whose masses (with the children) are m₁ = {m1} kg and m₂ = {m2} kg rest on ice, taken to be frictionless, a distance L = {L} m apart. The taut rope between them is pulled so that the tension in it stays constant at T = {T} N. How many seconds after they start moving do the sleds meet? (The sizes of the sleds are negligible.)",
          "Auf Eis, das als reibungsfrei gilt, ruhen im Abstand L = {L} m zwei Schlitten mit den Massen (samt Kindern) m₁ = {m1} kg und m₂ = {m2} kg. Am straffen Seil zwischen ihnen wird so gezogen, dass die Seilkraft konstant T = {T} N bleibt. Nach wie vielen Sekunden treffen sich die Schlitten? (Die Ausdehnung der Schlitten ist vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (ip iki kızağı eşit T ile birbirine doğru çeker; Newton'un 2. yasası): a₁ = T/m₁ = {=a1:3} m/s², a₂ = T/m₂ = {=a2:3} m/s².",
            "Step 1 (the rope pulls both sleds towards each other with the same T; Newton's second law): a₁ = T/m₁ = {=a1:3} m/s², a₂ = T/m₂ = {=a2:3} m/s².",
            "Schritt 1 (das Seil zieht beide Schlitten mit gleichem T zueinander; zweites newtonsches Gesetz): a₁ = T/m₁ = {=a1:3} m/s², a₂ = T/m₂ = {=a2:3} m/s²."),
          w("2. adım (ikisinin aldığı yolların toplamı L): ½·a₁·t² + ½·a₂·t² = L → t = √(2L/(a₁ + a₂)) = {=tt:2} s.",
            "Step 2 (the two distances add up to L): ½·a₁·t² + ½·a₂·t² = L → t = √(2L/(a₁ + a₂)) = {=tt:2} s.",
            "Schritt 2 (die beiden Wege ergeben zusammen L): ½·a₁·t² + ½·a₂·t² = L → t = √(2L/(a₁ + a₂)) = {=tt:2} s.")]),
      },
      { // k4 kaykaydaki çocuk duvarı itiyor (yuvarlanma direnci var) → durduğunda duvara uzaklık
        vars: { m: { values: [40, 45, 50, 60] }, F: { values: [100, 120, 150, 180, 200] }, f: { values: [10, 15, 20, 25, 30] }, dt: { values: [0.4, 0.5, 0.6, 0.8] },
          v: "(F - f) * dt / m", d1: "v * dt / 2", d2: "m * v^2 / (2 * f)", dd: "d1 + d2" },
        where: ["v >= 0.8", "v <= 3", "dd <= 15", ex("dd", 2)],
        answer: "dd", decimals: 2, unit: "m",
        distractors: ["d2", "m * (F * dt / m)^2 / (2 * f) + F * dt^2 / (2 * m)", "v * dt + d2", "d1 + m * v^2 / f"],
        figure: itsFig("duvar"),
        text: X((w) => w("Kaykayıyla birlikte kütlesi m = {m} kg olan bir çocuk, duvarın dibinde durgun hâldeyken duvarı Δt = {dt} s boyunca iterek duvardan uzaklaşıyor. İtme sırasında duvarın çocuğa uyguladığı kuvvet F = {F} N büyüklüğünde ve sabittir. Kaykaya hareket boyunca f = {f} N büyüklüğünde sabit bir yuvarlanma direnci etki etmektedir. Çocuk durduğunda duvara uzaklığı kaç m olur?",
          "A child who, with the skateboard, has mass m = {m} kg is at rest next to a wall and pushes on the wall for Δt = {dt} s, moving away from it. During the push the force the wall exerts on the child is constant with magnitude F = {F} N. A constant rolling resistance of magnitude f = {f} N acts on the skateboard throughout the motion. How far from the wall, in m, is the child when coming to rest?",
          "Ein Kind, das samt Skateboard die Masse m = {m} kg hat, steht ruhig an einer Wand und stößt sich Δt = {dt} s lang von ihr ab. Während des Abstoßens übt die Wand auf das Kind eine konstante Kraft vom Betrag F = {F} N aus. Auf das Skateboard wirkt während der ganzen Bewegung ein konstanter Rollwiderstand vom Betrag f = {f} N. Wie weit, in m, ist das Kind von der Wand entfernt, wenn es zum Stehen kommt?")),
        steps: X((w) => [
          w("1. adım (çocuk duvarı iter, duvar da çocuğu F ile iter; itme süresince): a = (F − f)/m, v = a·Δt = {=v:2} m/s, bu sürede alınan yol v·Δt/2 = {=d1:2} m.",
            "Step 1 (the child pushes the wall, the wall pushes the child with F; during the push): a = (F − f)/m, v = a·Δt = {=v:2} m/s, distance covered meanwhile v·Δt/2 = {=d1:2} m.",
            "Schritt 1 (das Kind drückt gegen die Wand, die Wand drückt mit F zurück; während des Abstoßens): a = (F − f)/m, v = a·Δt = {=v:2} m/s, dabei zurückgelegter Weg v·Δt/2 = {=d1:2} m."),
          w("2. adım (yalnız direnç, yavaşlama f/m): v² = 2·(f/m)·x → x = m·v²/(2f) = {=d2:2} m. Duvara uzaklık = {=d1:2} + {=d2:2} = {=dd:2} m.",
            "Step 2 (only the resistance, deceleration f/m): v² = 2·(f/m)·x → x = m·v²/(2f) = {=d2:2} m. Distance from the wall = {=d1:2} + {=d2:2} = {=dd:2} m.",
            "Schritt 2 (nur der Widerstand, Verzögerung f/m): v² = 2·(f/m)·x → x = m·v²/(2f) = {=d2:2} m. Abstand zur Wand = {=d1:2} + {=d2:2} = {=dd:2} m.")]),
      },
      { // k5 kaykaydaki çocuk ip ile bahçe arabasını çekiyor (ikisine de direnç) → buluşma noktası
        vars: { m1: { values: [40, 50, 60] }, m2: { values: [20, 25, 30, 40] }, T: { values: [60, 80, 100, 120] }, f1: { values: [10, 15, 20] }, f2: { values: [10, 15, 20] }, L: { values: [6, 8, 10, 12] },
          a1: "(T - f1) / m1", a2: "(T - f2) / m2", x1: "L * a1 / (a1 + a2)" },
        where: ["a1 <= 3", "a2 <= 4", "abs(x1 - L * m2 / (m1 + m2)) > 0.05", "abs(x1 - L / 2) > 0.05", ex("x1", 2)],
        answer: "x1", decimals: 2, unit: "m",
        distractors: ["L * m2 / (m1 + m2)", "L - x1", "L * (T - f1) / (2 * T - f1 - f2)", "L / 2"],
        figure: itsFig("cekme"),
        text: X((w) => w("Kaykayıyla birlikte kütlesi m₁ = {m1} kg olan bir çocuk, L = {L} m ötedeki m₂ = {m2} kg kütleli tekerlekli el arabasına bağlı yatay ipi çekiyor; ikisi de başlangıçta durgundur. İpteki gerilme kuvveti T = {T} N değerinde sabittir. Kaykaya f₁ = {f1} N, arabaya f₂ = {f2} N büyüklüğünde sabit yuvarlanma direnci etki etmektedir. Çocuk ile araba, çocuğun başlangıç konumundan kaç m uzakta karşılaşır?",
          "A child who, with the skateboard, has mass m₁ = {m1} kg pulls a horizontal rope tied to a hand cart of mass m₂ = {m2} kg standing L = {L} m away; both are initially at rest. The tension in the rope is constant at T = {T} N. Constant rolling resistances of magnitude f₁ = {f1} N on the skateboard and f₂ = {f2} N on the cart act. How far from the child's starting position, in m, do the child and the cart meet?",
          "Ein Kind, das samt Skateboard die Masse m₁ = {m1} kg hat, zieht an einem waagerechten Seil, das an einem L = {L} m entfernten Handwagen der Masse m₂ = {m2} kg befestigt ist; beide sind anfangs in Ruhe. Die Seilkraft ist konstant T = {T} N. Auf das Skateboard wirkt ein konstanter Rollwiderstand vom Betrag f₁ = {f1} N, auf den Wagen f₂ = {f2} N. In welchem Abstand, in m, von der Startposition des Kindes treffen sich Kind und Wagen?")),
        steps: X((w) => [
          w("1. adım (ip ikisini de T ile birbirine doğru çeker; Newton'un 2. yasası): a₁ = (T − f₁)/m₁ = {=a1:3} m/s², a₂ = (T − f₂)/m₂ = {=a2:3} m/s².",
            "Step 1 (the rope pulls both towards each other with T; Newton's second law): a₁ = (T − f₁)/m₁ = {=a1:3} m/s², a₂ = (T − f₂)/m₂ = {=a2:3} m/s².",
            "Schritt 1 (das Seil zieht beide mit T zueinander; zweites newtonsches Gesetz): a₁ = (T − f₁)/m₁ = {=a1:3} m/s², a₂ = (T − f₂)/m₂ = {=a2:3} m/s²."),
          w("2. adım (aynı t sürede, ikisi de durgundan): x₁ = ½·a₁·t², x₂ = ½·a₂·t², x₁ + x₂ = L → x₁ = L·a₁/(a₁ + a₂) = {=x1:2} m.",
            "Step 2 (same time t, both from rest): x₁ = ½·a₁·t², x₂ = ½·a₂·t², x₁ + x₂ = L → x₁ = L·a₁/(a₁ + a₂) = {=x1:2} m.",
            "Schritt 2 (gleiche Zeit t, beide aus der Ruhe): x₁ = ½·a₁·t², x₂ = ½·a₂·t², x₁ + x₂ = L → x₁ = L·a₁/(a₁ + a₂) = {=x1:2} m.")]),
      },
    ],
  });

  //@@KALIPLAR@@


})();
