// FİZİK · tork ve denge (11) — dayanağı ucuna yakın, kendi ağırlığı olan homojen çubuk (kütle merkezi dayanağın bir yanında).
// orta (ters): çubuğun kütlesi sorulur; zor: sağ yükle birlikte sol yükün (karşı ağırlığın) kütlesi sorulur.
// K14 parti 15, aile-18, 2026-12-07. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile18.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const X0 = 35, YB = 84;

  // ---- şekil: çubuk (ölçekli, 270 px = L), dayanak p'de, sol yük dayanaktan aL, sağ yük aR uzakta ----
  // k: 1 masa kenarında tahta + kitap yığını · 2 kantar · 3 kule vinç bomu · 4 otopark bariyeri · 5 bıçak kenarında metre çubuğu
  const U = { 1: ["m", "kg"], 2: ["m", "kg"], 3: ["m", "kg"], 4: ["m", "kg"], 5: ["cm", "g"] };
  const cubuk = (k, mod) => (v, f) => {
    const [uL, uM] = U[k], L = v.L, pxm = 270 / L, xs = (u) => X0 + u * pxm, th = k === 2 ? 6 : 8, yb = YB, top = yb - th / 2, bot = yb + th / 2;
    const xP = xs(v.p), xL = xP - v.aL * pxm, xR = xP + v.aR * pxm, s = f.svg(340, 224), zor = mod === "zor";
    let env = "", yukL = "", yukR = "", lbL, lbR, G = 150;
    const ip = (x, n) => f.line(x, bot, x, bot + n);
    if (k === 1) {
      env = f.ground(10, 330, G) + f.rect(10, bot, xP - 10, 7, "obj") + f.line(26, bot + 7, 26, G) + f.line(xP - 14, bot + 7, xP - 14, G) + f.dot(xP, bot, 3.5);
      yukL = f.nesne("parcel", xL - 16, top - 20, 32, 20, ""); lbL = [xL, top - 32];
      yukR = zor ? ip(xR, 10) + f.nesne("bucket", xR - 10, bot + 10, 20, 22, "") : ""; lbR = [xR, bot + 44];
    } else if (k === 2) {
      env = f.line(xP, top, xP, top - 24) + f.circle(xP, top - 29, 5) + f.dot(xP, bot, 0.1);
      yukL = ip(xL, 10) + f.nesne("basket", xL - 13, bot + 10, 26, 20, ""); lbL = [xL, bot + 42];
      yukR = zor ? ip(xR, 10) + f.nesne("weight", xR - 8, bot + 10, 16, 20, "") : ""; lbR = [xR, bot + 42];
      for (let i = 1; i < 9; i++) env += f.line(xs(L * i / 9), bot, xs(L * i / 9), bot + 3, "thin");
    } else if (k === 3) {
      env = f.ground(10, 330, G) + f.rect(xP - 8, bot, 16, G - bot, "obj") + f.rect(xP - 11, top - 14, 22, 14, "obj", 2) + f.line(xP - 8, bot + 40, xP + 8, bot + 70, "thin") + f.line(xP + 8, bot + 40, xP - 8, bot + 70, "thin");
      yukL = ip(xL, 8) + f.rect(xL - 14, bot + 8, 28, 22, "obj", 1) + f.line(xL - 14, bot + 19, xL + 14, bot + 19, "thin"); lbL = [8, 28, "start"];
      yukR = zor ? ip(xR, 18) + f.rect(xR - 2, bot + 18, 4, 6, "obj") + f.nesne("crate", xR - 12, bot + 24, 24, 22, "") : ""; lbR = [xR + 16, bot + 40, "start"];
    } else if (k === 4) {
      env = f.ground(10, 330, G) + f.rect(xP - 17, bot, 34, G - bot, "obj", 1) + f.line(xP - 17, bot + 24, xP + 17, bot + 24, "thin") + f.dot(xP, yb, 3);
      yukL = ip(xL, 8) + f.nesne("crate", xL - 13, bot + 8, 26, 22, ""); lbL = [8, 28, "start"];
      yukR = zor ? ip(xR, 10) + f.rect(xR - 14, bot + 10, 28, 18, "obj", 1) + f.line(xR - 14, bot + 19, xR + 14, bot + 19, "thin") : ""; lbR = [xR, bot + 42];
    } else {
      env = f.ground(10, 330, G) + f.rect(xP - 30, G - 6, 60, 6, "obj") + f.line(xP, G - 6, xP, bot + 14, "ln thick") + f.poly([[xP, bot], [xP - 9, bot + 14], [xP + 9, bot + 14]]);
      yukL = ip(xL, 12) + f.nesne("weight", xL - 9, bot + 12, 18, 24, ""); lbL = [xL, bot + 46];
      yukR = zor ? ip(xR, 12) + f.nesne("weight", xR - 8, bot + 12, 16, 22, "") : ""; lbR = [xR, bot + 46];
    }
    s.add(env, f.rect(X0, top, 270, th, "obj", 1), yukL, yukR);
    // ölçüler: sol ve sağ kol (dayanaktan), p (sol uçtan dayanağa)
    if (!zor) s.add(f.dimH(xL, xP, 180, "a₁ = " + f.n(v.aL) + " " + uL, false, true), f.dimH(X0, xP, 205, "p = " + f.n(v.p) + " " + uL, false, true));
    else { // kısa kolda a₁ ve a₂ yazıları üst üste binmesin: gerekirse a₁ sola, a₂ sağa kaydırılır (en az 8 px ara)
      const s1 = "a₁ = " + f.n(v.aL) + " " + uL, s2 = "a₂ = " + f.n(v.aR) + " " + uL, w1 = [...s1].length * 6.4, w2 = [...s2].length * 6.4;
      let c1 = (xL + xP) / 2, c2 = (xP + xR) / 2;
      if (c2 - w2 / 2 - (c1 + w1 / 2) < 8) { c1 = Math.max(4 + w1 / 2, xP - 4 - w1 / 2); c2 = Math.min(336 - w2 / 2, Math.max(c2, c1 + w1 / 2 + 8 + w2 / 2)); }
      s.add(f.dimH(xL, xP, 180, "", false, true), f.dimH(xP, xR, 180, "", false, true), f.text(c1, 170, s1, { cls: "mut", halo: true }), f.text(c2, 170, s2, { cls: "mut", halo: true }),
        f.dimH(X0, xP, 205, "p = " + f.n(v.p) + " " + uL, false, true));
    }
    s.add(f.text(8, 10, "L = " + f.n(L) + " " + uL, { a: "start", halo: true }));
    s.add(f.text(lbL[0], lbL[1], zor ? "m₁ = ?" : "m₁ = " + f.n(v.m1) + " " + uM, { a: lbL[2] || "middle", halo: true, cls: zor ? "b" : "" }));
    if (zor) s.add(f.text(lbR[0], lbR[1], "m₂ = " + f.n(v.m2) + " " + uM, { a: lbR[2] || "middle", halo: true }), f.text(332, 10, "M = " + f.n(v.M) + " " + uM, { a: "end", halo: true }));
    else s.add(f.text(332, 10, "M = ?", { a: "end", halo: true, cls: "b" }));
    return s;
  };

  const MO = "m1 * aL / (L / 2 - p)", MZ = "(M * (L / 2 - p) + m2 * aR) / aL";
  const sO = (o) => ({ vars: o.vars, where: [ex(MO, o.dec), "aL <= p", "p < L / 2"], unit: o.unit, decimals: o.dec, figure: cubuk(o.k, "orta"), text: o.text });
  QB.add({
    id: "fiz11-tork-agir-cubuk-orta", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "tork-agir-cubuk", outcome: "FİZ.12.1.2",
    answer: MO, unit: "kg", decimals: 1,
    distractors: ["m1 * aL / (L / 2)", "m1 * (L / 2 - p) / aL", "m1 * aL / (L - p)", "m1 * aL / p"],
    steps: X((w) => [
      w("Homojen çubuğun ağırlığı orta noktasında etki eder. Dayanak sol uçtan p uzaklıkta olduğundan orta nokta dayanağın L/2 − p = {=L/2-p:3} sağındadır; ağırlığı çubuğu sağa (saat yönünde) döndürmeye çalışır, sol yük ise engeller.", "The weight of a uniform rod acts at its midpoint. The support is p from the left end, so the midpoint lies L/2 − p = {=L/2-p:3} to the right of the support; its weight tries to turn the rod clockwise while the left load prevents it.", "Das Gewicht eines homogenen Stabes greift in der Mitte an. Die Stütze liegt p vom linken Ende, die Mitte liegt also L/2 − p = {=L/2-p:3} rechts der Stütze; ihr Gewicht dreht den Stab im Uhrzeigersinn, die linke Last hält dagegen."),
      w("Dayanağa göre tork dengesi: m₁·g·a₁ = M·g·(L/2 − p) → M = m₁·a₁ / (L/2 − p).", "Torque balance about the support: m₁·g·a₁ = M·g·(L/2 − p) → M = m₁·a₁ / (L/2 − p).", "Drehmomentgleichgewicht um die Stütze: m₁·g·a₁ = M·g·(L/2 − p) → M = m₁·a₁ / (L/2 − p)."),
      w("M = {m1}·{aL} / {=L/2-p:3} = {=m1*aL/(L/2-p):2}.", "M = {m1}·{aL} / {=L/2-p:3} = {=m1*aL/(L/2-p):2}.", "M = {m1}·{aL} / {=L/2-p:3} = {=m1*aL/(L/2-p):2}.")]),
    scenarios: [
      sO({ k: 1, dec: 1, unit: "kg", vars: { L: { values: [2, 2.4] }, p: { values: [0.5, 0.6, 0.8] }, aL: { values: [0.3, 0.4, 0.5] }, m1: { values: [3, 4, 5, 6, 8] }, aR: "0", m2: "0" },
        text: X((w) => w("{L} m uzunluğundaki homojen bir tahta, sol ucundan {p} m uzaklıktaki noktası masanın kenarında olacak biçimde masaya yerleştirilmiş; tahtanın sağ kısmı masanın dışına taşıyor. Masa kenarından {aL} m içeride tahtanın üstüne {m1} kg'lık bir kitap yığını konulduğunda tahta tam devrilmek üzere dengede kalıyor. Tahtanın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform plank {L} m long is laid on a table so that the point {p} m from its left end is at the table edge; the right part of the plank overhangs. When a stack of books of {m1} kg is placed on the plank {aL} m inside the table edge, the plank is just about to tip. What is the mass of the plank, in kg? (g = 10 m/s²)",
          "Ein homogenes Brett der Länge {L} m liegt so auf einem Tisch, dass der Punkt {p} m vom linken Ende an der Tischkante liegt; der rechte Teil ragt über. Wird {aL} m innerhalb der Tischkante ein Bücherstapel von {m1} kg auf das Brett gelegt, steht das Brett gerade vor dem Kippen. Welche Masse hat das Brett (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 2, dec: 2, unit: "kg", vars: { L: { values: [0.6, 0.8, 1] }, p: { values: [0.05, 0.1, 0.15] }, aL: "p", m1: { values: [0.5, 1, 1.5, 2, 2.5] }, aR: "0", m2: "0" },
        text: X((w) => w("Homogen bir kantar çubuğunun boyu {L} m'dir ve asma ilmiği sol uçtan {p} m uzaktadır. Sürgü çıkarılmışken, sol uçtaki çengele {m1} kg'lık mal asıldığında çubuk yatay dengede kalıyor. Çubuğun kütlesi kaç kg'dır? (g = 10 m/s²)",
          "The rod of a uniform steelyard is {L} m long and its suspension ring is {p} m from the left end. With the sliding weight removed, the rod stays horizontal when {m1} kg of goods hangs on the hook at the left end. What is the mass of the rod, in kg? (g = 10 m/s²)",
          "Der Stab einer homogenen Schnellwaage ist {L} m lang, die Aufhängeöse sitzt {p} m vom linken Ende. Ohne das Laufgewicht bleibt der Stab waagerecht, wenn am Haken am linken Ende {m1} kg Ware hängen. Welche Masse hat der Stab (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 3, dec: 0, unit: "kg", vars: { L: { values: [30, 36, 40] }, p: { values: [6, 8, 10] }, aL: { values: [5, 6, 7, 8] }, m1: { values: [5000, 6000, 7000, 8000, 9000] }, aR: "0", m2: "0" },
        text: X((w) => w("Homojen bir kule vinç bomunun uzunluğu {L} m'dir ve kule, bomun sol ucundan {p} m uzaktaki noktayı taşır. Bomun sol (kısa) kolunda, kuleden {aL} m uzaktaki karşı ağırlık {m1} kg kütlelidir. Kancada yük yokken bom yatay dengede olduğuna göre bomun kütlesi kaç kg'dır? (g = 10 m/s²)",
          "The jib of a tower crane is a uniform beam {L} m long and the tower supports it at the point {p} m from its left end. The counterweight on the short left arm, {aL} m from the tower, has a mass of {m1} kg. With no load on the hook the jib is horizontal. What is the mass of the jib, in kg? (g = 10 m/s²)",
          "Der Ausleger eines Turmdrehkrans ist ein homogener Träger von {L} m Länge, den der Turm am Punkt {p} m vom linken Ende stützt. Das Gegengewicht auf dem kurzen linken Arm, {aL} m vom Turm entfernt, hat eine Masse von {m1} kg. Ohne Last am Haken liegt der Ausleger waagerecht. Welche Masse hat der Ausleger (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 4, dec: 1, unit: "kg", vars: { L: { values: [4, 5] }, p: { values: [0.4, 0.5] }, aL: { values: [0.3, 0.4, 0.5] }, m1: { values: [20, 30, 36, 40, 45] }, aR: "0", m2: "0" },
        text: X((w) => w("Bir otoparkın homojen bariyer kolu {L} m uzunluğundadır; dönme ekseni kolun sol ucundan {p} m uzaktadır. Eksenden {aL} m uzağa, kolun altına {m1} kg'lık bir karşı ağırlık bağlanmıştır ve kol yatay dengededir (kolun ucunda başka yük yoktur). Kolun kütlesi kaç kg'dır? (g = 10 m/s²)",
          "The uniform barrier arm of a car park is {L} m long and its pivot is {p} m from the left end. A counterweight of {m1} kg is attached under the arm {aL} m from the pivot, and the arm is horizontal (no other load at its end). What is the mass of the arm, in kg? (g = 10 m/s²)",
          "Der homogene Schrankenbaum eines Parkplatzes ist {L} m lang, sein Drehpunkt liegt {p} m vom linken Ende. {aL} m vom Drehpunkt entfernt ist unter dem Baum ein Gegengewicht von {m1} kg befestigt, und der Baum liegt waagerecht (keine weitere Last am Ende). Welche Masse hat der Baum (in kg)? (g = 10 m/s²)")) }),
      sO({ k: 5, dec: 0, unit: "g", vars: { L: { values: [100] }, p: { values: [30, 35, 40] }, aL: { values: [10, 15, 20, 25, 30] }, m1: { values: [50, 100, 150, 200] }, aR: "0", m2: "0" },
        text: X((w) => w("Boyu {L} cm olan homojen bir metre çubuğu, sol ucundan {p} cm uzaktaki bıçak kenarı üzerinde dengelenmek isteniyor. Dayanaktan {aL} cm solda çubuğa {m1} g'lık bir kütle asıldığında çubuk yatay dengede kalıyor. Çubuğun kütlesi kaç g'dır? (g = 10 m/s²)",
          "A uniform metre rod {L} cm long is balanced on a knife edge {p} cm from its left end. When a mass of {m1} g is hung from the rod {aL} cm to the left of the support, the rod stays horizontal. What is the mass of the rod, in g? (g = 10 m/s²)",
          "Ein homogener Meterstab von {L} cm Länge wird auf einer Schneide {p} cm vom linken Ende ausbalanciert. Hängt man {aL} cm links der Stütze eine Masse von {m1} g an den Stab, bleibt er waagerecht. Welche Masse hat der Stab (in g)? (g = 10 m/s²)")) }),
    ],
  });

  const sZ = (o) => ({ vars: o.vars, where: [ex(MZ, o.dec), "aL <= p", "p < L / 2", "aR < L - p"].concat(o.k === 5 ? ["aL + aR >= 50"] : []), unit: o.unit, decimals: o.dec, figure: cubuk(o.k, "zor"), text: o.text });
  QB.add({
    id: "fiz11-tork-agir-cubuk-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
    aile: "tork-agir-cubuk", outcome: "FİZ.12.1.2",
    answer: MZ, unit: "kg", decimals: 1,
    distractors: ["m2 * aR / aL", "(M * L / 2 + m2 * aR) / aL", "M * (L / 2 - p) / aL", "(M * (L / 2 - p) + m2 * (L - p)) / aL"],
    steps: X((w) => [
      w("1. adım (çubuğun kendi torku): ağırlık merkezi dayanağın L/2 − p = {=L/2-p:3} sağındadır; sağa dönme torku M·g·(L/2 − p) = {=M*10*(L/2-p):2} (g = 10 ile).", "Step 1 (the rod's own torque): its centre of mass is L/2 − p = {=L/2-p:3} to the right of the support; clockwise torque M·g·(L/2 − p) = {=M*10*(L/2-p):2} (g = 10).", "Schritt 1 (Eigendrehmoment des Stabs): Der Schwerpunkt liegt L/2 − p = {=L/2-p:3} rechts der Stütze; rechtsdrehendes Drehmoment M·g·(L/2 − p) = {=M*10*(L/2-p):2} (g = 10)."),
      w("2. adım (sağ yükün torku): m₂·g·a₂ = {=m2*aR*10:2}. Sağa dönmeyi sol yük dengelemelidir: m₁·g·a₁ = M·g·(L/2 − p) + m₂·g·a₂.", "Step 2 (torque of the right load): m₂·g·a₂ = {=m2*aR*10:2}. The left load must balance the clockwise turning: m₁·g·a₁ = M·g·(L/2 − p) + m₂·g·a₂.", "Schritt 2 (Drehmoment der rechten Last): m₂·g·a₂ = {=m2*aR*10:2}. Die linke Last muss das Rechtsdrehen ausgleichen: m₁·g·a₁ = M·g·(L/2 − p) + m₂·g·a₂."),
      w("m₁ = [M·(L/2 − p) + m₂·a₂] / a₁ = [{M}·{=L/2-p:3} + {m2}·{aR}] / {aL} = {=(M*(L/2-p)+m2*aR)/aL:2}.", "m₁ = [M·(L/2 − p) + m₂·a₂] / a₁ = [{M}·{=L/2-p:3} + {m2}·{aR}] / {aL} = {=(M*(L/2-p)+m2*aR)/aL:2}.", "m₁ = [M·(L/2 − p) + m₂·a₂] / a₁ = [{M}·{=L/2-p:3} + {m2}·{aR}] / {aL} = {=(M*(L/2-p)+m2*aR)/aL:2}.")]),
    scenarios: [
      sZ({ k: 1, dec: 1, unit: "kg", vars: { L: { values: [2, 2.4] }, p: { values: [0.5, 0.6, 0.8] }, aL: { values: [0.3, 0.4, 0.5] }, M: { values: [4, 5, 6, 8] }, m2: { values: [1, 2, 3] }, aR: { values: [0.8, 1, 1.2] } },
        text: X((w) => w("{L} m uzunluğundaki, {M} kg kütleli homojen bir tahta, sol ucundan {p} m uzaktaki noktası masanın kenarında olacak biçimde masaya yerleştirilmiş. Kenardan {aR} m dışarıda, tahtanın ucuna doğru {m2} kg'lık bir kova asılı. Masa kenarından {aL} m içeriye, tahtanın üstüne bir kitap yığını konuyor ve tahta tam devrilmek üzere dengede kalıyor. Kitap yığınının kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform plank of length {L} m and mass {M} kg is laid on a table so that the point {p} m from its left end is at the table edge. A bucket of {m2} kg hangs from the plank {aR} m beyond the edge. A stack of books is placed on the plank {aL} m inside the table edge, and the plank is just about to tip. What is the mass of the stack of books, in kg? (g = 10 m/s²)",
          "Ein homogenes Brett der Länge {L} m und der Masse {M} kg liegt so auf einem Tisch, dass der Punkt {p} m vom linken Ende an der Tischkante liegt. Ein Eimer von {m2} kg hängt {aR} m hinter der Kante am Brett. {aL} m innerhalb der Tischkante wird ein Bücherstapel auf das Brett gelegt, und das Brett steht gerade vor dem Kippen. Welche Masse hat der Bücherstapel (in kg)? (g = 10 m/s²)")) }),
      sZ({ k: 2, dec: 2, unit: "kg", vars: { L: { values: [0.6, 0.8, 1] }, p: { values: [0.05, 0.1, 0.15] }, aL: "p", M: { values: [0.2, 0.3, 0.5] }, m2: { values: [0.2, 0.3, 0.5] }, aR: { values: [0.3, 0.4, 0.5] } },
        text: X((w) => w("Homojen bir kantar çubuğunun boyu {L} m ve kütlesi {M} kg'dır; asma ilmiği sol uçtan {p} m uzaktadır. Sol uçtaki çengele mal asılıdır; ilmikten {aR} m uzağa yerleştirilen {m2} kg'lık sürgü ile çubuk yatay dengede kalıyor. Malın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "The rod of a uniform steelyard is {L} m long with a mass of {M} kg; the suspension ring is {p} m from the left end. Goods hang on the hook at the left end; with the sliding weight of {m2} kg placed {aR} m from the ring, the rod stays horizontal. What is the mass of the goods, in kg? (g = 10 m/s²)",
          "Der Stab einer homogenen Schnellwaage ist {L} m lang und {M} kg schwer; die Aufhängeöse sitzt {p} m vom linken Ende. Am Haken am linken Ende hängt Ware; mit dem Laufgewicht von {m2} kg, {aR} m von der Öse entfernt, bleibt der Stab waagerecht. Welche Masse hat die Ware (in kg)? (g = 10 m/s²)")) }),
      sZ({ k: 3, dec: 0, unit: "kg", vars: { L: { values: [30, 36, 40] }, p: { values: [6, 8, 10] }, aL: { values: [5, 6, 7, 8] }, M: { values: [2000, 3000, 4000] }, m2: { values: [1000, 2000, 3000] }, aR: { values: [10, 12, 15, 18] } },
        text: X((w) => w("Homojen bir kule vinç bomunun uzunluğu {L} m, kütlesi {M} kg'dır; kule bomu sol ucundan {p} m uzaktaki noktadan taşır. Kuleden {aR} m uzaktaki kancadan {m2} kg'lık bir yük asılıyken bom, sol kısa koldaki karşı ağırlıkla ({aL} m uzakta) yatay dengede kalıyor. Karşı ağırlığın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "The jib of a tower crane is a uniform beam {L} m long with a mass of {M} kg; the tower supports it at the point {p} m from its left end. With a load of {m2} kg hanging from the hook {aR} m from the tower, the jib stays horizontal thanks to the counterweight on the short left arm ({aL} m from the tower). What is the mass of the counterweight, in kg? (g = 10 m/s²)",
          "Der Ausleger eines Turmdrehkrans ist ein homogener Träger von {L} m Länge und {M} kg Masse; der Turm stützt ihn {p} m vom linken Ende. Hängt am Haken, {aR} m vom Turm entfernt, eine Last von {m2} kg, bleibt der Ausleger dank des Gegengewichts am kurzen linken Arm ({aL} m vom Turm) waagerecht. Welche Masse hat das Gegengewicht (in kg)? (g = 10 m/s²)")) }),
      sZ({ k: 4, dec: 1, unit: "kg", vars: { L: { values: [4, 5] }, p: { values: [0.4, 0.5] }, aL: { values: [0.3, 0.4, 0.5] }, M: { values: [10, 12, 15, 18, 20] }, m2: { values: [2, 3, 5] }, aR: { values: [2.5, 3, 3.5] } },
        text: X((w) => w("Bir otoparkın homojen bariyer kolu {L} m uzunluğunda ve {M} kg kütlelidir; dönme ekseni kolun sol ucundan {p} m uzaktadır. Eksenden {aR} m uzakta kola {m2} kg'lık bir tabela asılıdır. Kolu yatay tutmak için eksenden {aL} m uzağa, kolun altına bir karşı ağırlık bağlanıyor. Karşı ağırlığın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "The uniform barrier arm of a car park is {L} m long with a mass of {M} kg; its pivot is {p} m from the left end. A sign of {m2} kg hangs from the arm {aR} m from the pivot. To keep the arm horizontal, a counterweight is attached under the arm {aL} m from the pivot. What is the mass of the counterweight, in kg? (g = 10 m/s²)",
          "Der homogene Schrankenbaum eines Parkplatzes ist {L} m lang und {M} kg schwer; sein Drehpunkt liegt {p} m vom linken Ende. {aR} m vom Drehpunkt entfernt hängt ein Schild von {m2} kg am Baum. Damit der Baum waagerecht bleibt, wird {aL} m vom Drehpunkt entfernt unter dem Baum ein Gegengewicht befestigt. Welche Masse hat das Gegengewicht (in kg)? (g = 10 m/s²)")) }),
      sZ({ k: 5, dec: 0, unit: "g", vars: { L: { values: [100] }, p: { values: [30, 35, 40] }, aL: { values: [10, 15, 20, 25, 30] }, M: { values: [100, 150, 200] }, m2: { values: [20, 50, 100] }, aR: { values: [20, 30, 40, 50] } },
        text: X((w) => w("Boyu {L} cm ve kütlesi {M} g olan homojen bir metre çubuğu, sol ucundan {p} cm uzaktaki bıçak kenarı üzerinde dengelenmiştir. Dayanağın {aR} cm sağına {m2} g'lık bir kütle asılıdır. Çubuğu yatay tutmak için dayanağın {aL} cm soluna asılması gereken kütle kaç g'dır? (g = 10 m/s²)",
          "A uniform metre rod of length {L} cm and mass {M} g is balanced on a knife edge {p} cm from its left end. A mass of {m2} g hangs {aR} cm to the right of the support. What mass, in g, must be hung {aL} cm to the left of the support to keep the rod horizontal? (g = 10 m/s²)",
          "Ein homogener Meterstab der Länge {L} cm und der Masse {M} g wird auf einer Schneide {p} cm vom linken Ende ausbalanciert. {aR} cm rechts der Stütze hängt eine Masse von {m2} g. Welche Masse (in g) muss {aL} cm links der Stütze angehängt werden, damit der Stab waagerecht bleibt? (g = 10 m/s²)")) }),
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
