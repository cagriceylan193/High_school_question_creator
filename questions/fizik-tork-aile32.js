// FİZİK · tork ve denge (11) — K14 aile-32 (#49): üç düzenek × (orta + zor) = 6 test kalıbı.
//   tork-tasma-tahta   : kenardan taşan tahta (orta: devrilme sınırındaki yük; zor: karşı ağırlık + yürüyen kişi)
//   tork-kaldirac-turu : kaldıraç türleri (orta: tek kaldıraç, yük bulunur; zor: iki kaldıraç arka arkaya)
//   tork-cikrik        : çıkrık (orta: kol kuvvetinden yük; zor: kova + sarkan ip için gereken kol kuvveti)
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile32.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;

  // ================= 1) tork-tasma-tahta =================
  // sup: "masa" (ayaklı) | "blok" (dolu kenar: çatı, kaya, rıhtım). yuk: kaldirac yük türü. Konum px = metre × ks (ölçekli).
  const tasmaFig = (mod, sup, yuk, etYuk, solYuk, ask) => (v, f) => {
    const s = f.svg(340, 196), zr = mod === "zor", ks = (zr ? 238 : 262) / v.L, x0 = zr ? 48 : 24, y = 80, th = 8;
    const sol = (mod === "orta" ? v.L - v.s : v.a) * ks, sag = v.L * ks - sol, cx = x0 + sol, yb = y + th / 2, yg = yb + 46;
    if (sup === "kat") s.add(f.rect(x0 - 6, yb, sol + 6, 7, "obj", 1), f.rect(x0 + 2, yb + 7, 8, yg - yb - 7, "obj", 1), f.rect(cx - 14, yb + 7, 8, yg - yb - 7, "obj", 1), f.ground(x0 - 22, cx + 14, yg));
    else if (sup === "blok") s.add(f.rect(x0 - 6, yb, sol + 6, yg - yb, "obj", 1), f.ground(x0 - 22, cx + 14, yg));
    else s.add(f.rect(x0 - 6, yb, sol + 6, 6, "obj", 1), f.line(x0 + 4, yb + 6, x0 + 4, yg), f.line(cx - 8, yb + 6, cx - 8, yg), f.ground(x0 - 22, cx + 14, yg));
    const yukler = [], oklar = [];
    if (mod === "orta") yukler.push({ a: sag - (yuk === "kisi" ? 8 : 12), tur: yuk, et: etYuk(v, f) });
    else {
      yukler.push({ a: -sol, tur: solYuk || "kutu", et: ask === "m1" ? "m₁ = ?" : "m₁ = " + f.n(v.m1) + " kg", w: 86 });
    }
    s.add(f.kaldirac({ cx, y, sol, sag, th, dayanak: "yok", yukler, kol: [{ a: mod === "orta" ? sag : -sol, et: (mod === "orta" ? "s = " : "a = ") + f.n(mod === "orta" ? v.s : v.a) + " m" }] }));
    if (mod === "zor") {
      if (ask === "m1") s.add(f.kisi(cx + sag - 10, y - th / 2, 44, 1), f.text(cx + sag - 30, y - 62, "m₂ = " + f.n(v.m2) + " kg", { halo: true }));
      else {
        s.add(f.kisi(cx + 4, y - th / 2, 44, 1), f.text(cx - 6, y - 62, "m₂ = " + f.n(v.m2) + " kg", { halo: true }));
        s.add(f.arrow(cx + 26, y - 24, cx + 26 + Math.min(70, sag - 40), y - 24, "acc"), f.text(cx + 26 + Math.min(70, sag - 40) / 2, y - 36, "y = ?", { cls: "b", halo: true }));
      }
    }
    s.add(f.text(8, 188, "L = " + f.n(v.L) + " m  ·  M = " + (ask === "M" ? "?" : f.n(v.M) + " kg"), { a: "start", halo: true }));
    return s;
  };
  const tOrta = (o) => ({ vars: o.vars, where: [ex("M * (L / 2 - s) / s", o.dec), "L / 2 > s", "M * (L / 2 - s) / s >= " + o.mn, "M * (L / 2 - s) / s <= " + o.mx], unit: "kg", decimals: o.dec, figure: tasmaFig("orta", o.sup, o.yuk, (v, f) => "m = ?"), text: o.text });
  const TM = "m * s / (L / 2 - s)";
  const tM = (o) => ({ vars: o.vars, where: [ex(TM, o.dec), "L / 2 > s", TM + " >= " + o.mn, TM + " <= " + o.mx], unit: "kg", decimals: o.dec, answer: TM, distractors: ["m * s / (L / 2 + s)", "m * (L / 2 - s) / s", "m * s / (L - s)", "m * s / (L / 2)"], figure: tasmaFig("orta", o.sup, o.yuk, (v, f) => "m = " + f.n(v.m) + " kg", null, "M"), text: o.text,
    steps: X((w) => [
      w("Devrilme sınırında kenara göre tork dengesi: uçtaki cismin devirici torku m·g·s = {m}·10·{s} = {=m*10*s:1} N·m.", "At the limit of tipping, torque balance about the edge: the tipping torque of the load at the tip is m·g·s = {m}·10·{s} = {=m*10*s:1} N·m.", "An der Kippgrenze gilt das Drehmomentgleichgewicht um die Kante: Das Kippmoment der Last am Ende ist m·g·s = {m}·10·{s} = {=m*10*s:1} N·m."),
      w("Tahtanın ağırlığı ortasından etki eder; kenara uzaklığı L/2 − s = {=L/2-s:2} m (destek tarafında). M·g·(L/2 − s) = m·g·s → M = m·s / (L/2 − s) = {=m*s/(L/2-s):2} kg.", "The board's weight acts at its middle, L/2 − s = {=L/2-s:2} m from the edge (on the supported side). M·g·(L/2 − s) = m·g·s → M = m·s / (L/2 − s) = {=m*s/(L/2-s):2} kg.", "Das Brettgewicht greift in der Mitte an, L/2 − s = {=L/2-s:2} m von der Kante entfernt (auf der gestützten Seite). M·g·(L/2 − s) = m·g·s → M = m·s / (L/2 − s) = {=m*s/(L/2-s):2} kg.")]) });
  const stOrta = (adTR) => X((w) => [
    w("Tahta devrilmek üzereyken tork dengesi kenara göre yazılır. Homojen tahtanın ağırlığı ortasından etki eder; ortası kenardan L/2 − s = {=L/2-s:2} m uzakta, destek tarafındadır. Bu tork " + adTR + " ucundaki cismin devirici torkuna eşittir.", "At the point of tipping, torque balance is written about the edge. The weight of the uniform board acts at its middle, which lies L/2 − s = {=L/2-s:2} m from the edge on the supported side. This torque equals the tipping torque of the load at the tip.", "Kurz vor dem Kippen wird das Drehmomentgleichgewicht um die Kante aufgestellt. Das Gewicht des homogenen Bretts greift in seiner Mitte an, die L/2 − s = {=L/2-s:2} m von der Kante entfernt auf der gestützten Seite liegt. Dieses Drehmoment ist gleich dem Kippmoment der Last am Ende."),
    w("M·g·(L/2 − s) = m·g·s → m = M·(L/2 − s)/s.", "M·g·(L/2 − s) = m·g·s → m = M·(L/2 − s)/s.", "M·g·(L/2 − s) = m·g·s → m = M·(L/2 − s)/s."),
    w("m = {M}·{=L/2-s:2} / {s} = {=M*(L/2-s)/s:2} kg.", "m = {M}·{=L/2-s:2} / {s} = {=M*(L/2-s)/s:2} kg.", "m = {M}·{=L/2-s:2} / {s} = {=M*(L/2-s)/s:2} kg."),
  ]);
  QB.add({
    id: "fiz11-tork-tasma-tahta-orta", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "tork-tasma-tahta", outcome: "FİZ.12.1.2",
    answer: "M * (L / 2 - s) / s", unit: "kg", decimals: 1,
    distractors: ["M * (L - s) / s", "M * L / (2 * s)", "M * (L / 2 - s) / (L - s)", "M * (L / 2 + s) / s"],
    steps: stOrta("uçtaki"),
    scenarios: [
      tOrta({ dec: 1, mn: 30, mx: 120, sup: "kat", yuk: "kisi", vars: { L: { values: [3, 4, 5] }, M: { values: [30, 40, 50, 60] }, s: { values: [1, 1.2, 1.5, 2, 2.5] } },
        text: X((w) => w("Bir yapının kat döşemesinden {s} m dışarı taşacak biçimde {L} m uzunluğunda, {M} kg kütleli homojen bir iskele tahtası konmuştur. Tahtanın dışarı taşan ucuna basan bir işçi, tahta tam devrilmek üzereyken ne kadar kütleye sahiptir? (g = 10 m/s²)",
          "A uniform scaffold plank of length {L} m and mass {M} kg rests on a floor slab and overhangs its edge by {s} m. A worker stands on the overhanging tip just as the plank is about to tip over. What is the worker's mass? (g = 10 m/s²)",
          "Ein homogenes Gerüstbrett der Länge {L} m und der Masse {M} kg liegt auf einer Geschossdecke und ragt {s} m über deren Kante hinaus. Ein Arbeiter steht auf dem überstehenden Ende, gerade bevor das Brett kippt. Welche Masse hat der Arbeiter? (g = 10 m/s²)")) }),
      tOrta({ dec: 2, mn: 0.03, mx: 0.5, sup: "masa", yuk: "asili", vars: { L: { values: [1] }, M: { values: [0.1, 0.12, 0.15, 0.2] }, s: { values: [0.2, 0.25, 0.3, 0.4] } },
        text: X((w) => w("Laboratuvar masasında {L} m uzunluğundaki, {M} kg kütleli homojen bir metre çubuğu masa kenarından {s} m dışarı taşacak biçimde duruyor. Dışarı taşan ucuna asılan cisim, çubuk tam devrilmek üzereyken kaç kg'dır? (g = 10 m/s²)",
          "On a laboratory bench, a uniform metre rod of length {L} m and mass {M} kg overhangs the edge by {s} m. What is the mass of the body hung from the overhanging end when the rod is just about to tip over? (g = 10 m/s²)",
          "Auf einem Labortisch ragt ein homogener Meterstab der Länge {L} m und der Masse {M} kg {s} m über die Tischkante hinaus. Welche Masse hat der am überstehenden Ende hängende Körper, wenn der Stab gerade zu kippen beginnt? (g = 10 m/s²)")) }),
      tOrta({ dec: 1, mn: 5, mx: 80, sup: "masa", yuk: "kutu", vars: { L: { values: [2, 3, 4] }, M: { values: [10, 15, 20, 30] }, s: { values: [0.4, 0.5, 0.8, 1, 1.2] } },
        text: X((w) => w("Bir tezgâhın kenarından {s} m taşan, {L} m uzunluğunda ve {M} kg kütleli homojen bir kalasın dışarı taşan ucuna bir kasa konuyor. Kalas tam devrilmek üzere olduğuna göre kasanın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform plank of length {L} m and mass {M} kg overhangs the edge of a workbench by {s} m. A crate is placed on the overhanging end, and the plank is just about to tip over. What is the mass of the crate? (g = 10 m/s²)",
          "Ein homogenes Brett der Länge {L} m und der Masse {M} kg ragt {s} m über die Kante einer Werkbank hinaus. Auf das überstehende Ende wird eine Kiste gestellt, und das Brett kippt gerade. Welche Masse hat die Kiste? (g = 10 m/s²)")) }),
      tM({ dec: 1, mn: 40, mx: 200, sup: "blok", yuk: "kisi", vars: { L: { values: [4, 5, 6] }, m: { values: [50, 60, 70, 80] }, s: { values: [1, 1.5, 2, 2.5] } },
        text: X((w) => w("Bir uçurumun kayalık kenarından, {L} m uzunluğunda homojen bir ağaç gövdesi {s} m dışarı sarkıtılmış. Gövdenin ucuna yürüyen {m} kg kütleli bir dağcı, tam devrilme anında gövdeyi dengede tutuyor. Gövdenin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform tree trunk of length {L} m is pushed {s} m out over the rocky edge of a cliff. A climber of mass {m} kg walks to its tip and just balances the trunk at the point of tipping. What is the mass of the trunk? (g = 10 m/s²)",
          "Ein homogener Baumstamm der Länge {L} m ragt {s} m über die felsige Kante einer Klippe hinaus. Ein Kletterer der Masse {m} kg geht bis zur Spitze und hält den Stamm genau am Kipppunkt im Gleichgewicht. Welche Masse hat der Stamm? (g = 10 m/s²)")) }),
      tM({ dec: 0, mn: 150, mx: 1500, sup: "blok", yuk: "kutu", vars: { L: { values: [6, 8] }, m: { values: [100, 200, 300, 400] }, s: { values: [2, 2.5, 3] } },
        text: X((w) => w("Yarım kalmış bir yapının kenarından {s} m dışarı uzanan, {L} m uzunluğundaki homojen çelik profilin ucuna {m} kg kütleli bir beton kovası asılınca profil devrilme sınırına geliyor. Profilin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform steel beam of length {L} m projects {s} m out from the edge of an unfinished structure. With a {m} kg concrete bucket hung from its end it is at the limit of tipping. What is the mass of the beam? (g = 10 m/s²)",
          "Ein homogener Stahlträger der Länge {L} m ragt {s} m über die Kante eines Rohbaus hinaus. Mit einem am Ende hängenden Betonkübel von {m} kg steht er an der Kippgrenze. Welche Masse hat der Träger? (g = 10 m/s²)")) }),
    ],
  });

  const ZY = "(m1 * a + M * (a - L / 2)) / m2";
  const TW = "(m2 * (L - a) - M * (a - L / 2)) / a";
  const tW = (o) => ({ vars: o.vars, where: [ex(TW, o.dec), "L > a", TW + " >= " + o.mn, TW + " <= " + o.mx], unit: "kg", decimals: o.dec, answer: TW, distractors: ["m2 * (L - a) / a", "(m2 * (L - a) + M * (a - L / 2)) / a", "(m2 * (L - a) - M * (a - L / 2)) / (L - a)", "m2 * (L - a) * a"], figure: tasmaFig("zor", o.sup, null, null, o.solYuk, "m1"), text: o.text,
    steps: X((w) => [
      w("1. adım (devirici torklar): Kişi tahtanın ucunda, kenardan L − a = {=L-a:2} m uzakta: m₂·g·(L − a) = {m2}·10·{=L-a:2} = {=m2*10*(L-a):1} N·m. Tahtanın kendi ağırlığının kenara göre torku M·g·(a − L/2) = {=M*10*(a-L/2):1} N·m (a > L/2 ise tutucu, a < L/2 ise devirici).", "Step 1 (tipping torques): the person stands at the tip, L − a = {=L-a:2} m from the edge: m₂·g·(L − a) = {m2}·10·{=L-a:2} = {=m2*10*(L-a):1} N·m. The torque of the board's own weight about the edge is M·g·(a − L/2) = {=M*10*(a-L/2):1} N·m (restoring if a > L/2, tipping if a < L/2).", "Schritt 1 (Kippmomente): Die Person steht am Ende, L − a = {=L-a:2} m von der Kante entfernt: m₂·g·(L − a) = {m2}·10·{=L-a:2} = {=m2*10*(L-a):1} N·m. Das Moment des Eigengewichts um die Kante ist M·g·(a − L/2) = {=M*10*(a-L/2):1} N·m (rückstellend bei a > L/2, kippend bei a < L/2)."),
      w("2. adım (sınır): m₁·g·a = m₂·g·(L − a) − M·g·(a − L/2) → m₁ = {=m2*10*(L-a)-M*10*(a-L/2):1} / ({a}·10) = {=(m2*(L-a)-M*(a-L/2))/a:2} kg.", "Step 2 (limit): m₁·g·a = m₂·g·(L − a) − M·g·(a − L/2) → m₁ = {=m2*10*(L-a)-M*10*(a-L/2):1} / ({a}·10) = {=(m2*(L-a)-M*(a-L/2))/a:2} kg.", "Schritt 2 (Grenze): m₁·g·a = m₂·g·(L − a) − M·g·(a − L/2) → m₁ = {=m2*10*(L-a)-M*10*(a-L/2):1} / ({a}·10) = {=(m2*(L-a)-M*(a-L/2))/a:2} kg.")]) });
  const tZor = (o) => ({ vars: o.vars, where: [ex(ZY, o.dec), ZY + " >= 0.1", ZY + " < L - a", "L > a"], unit: "m", decimals: o.dec, figure: tasmaFig("zor", o.sup, null, null, o.solYuk), text: o.text });
  QB.add({
    id: "fiz11-tork-tasma-tahta-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
    aile: "tork-tasma-tahta", outcome: "FİZ.12.1.2",
    answer: ZY, unit: "m", decimals: 2,
    distractors: ["m1 * a / m2", "(m1 * a - M * (a - L / 2)) / m2", "(m1 * a + M * a) / m2", "(m1 * a + M * (L - a)) / m2"],
    steps: X((w) => [
      w("1. adım (karşı koyan tork): Kenara göre tahtanın ağırlığının torku M·g·(a − L/2) = {M}·10·{=a-L/2:3} = {=M*10*(a-L/2):1} N·m (artı: tahtayı destekte tutar). Sol uçtaki cismin torku m₁·g·a = {m1}·10·{a} = {=m1*10*a:1} N·m. Toplam: {=m1*10*a+M*10*(a-L/2):1} N·m.", "Step 1 (restoring torque): about the edge, the torque of the board's weight is M·g·(a − L/2) = {M}·10·{=a-L/2:3} = {=M*10*(a-L/2):1} N·m (positive: it holds the board on the support). The torque of the load at the left end is m₁·g·a = {m1}·10·{a} = {=m1*10*a:1} N·m. Total: {=m1*10*a+M*10*(a-L/2):1} N·m.", "Schritt 1 (rückstellendes Moment): Um die Kante beträgt das Moment des Brettgewichts M·g·(a − L/2) = {M}·10·{=a-L/2:3} = {=M*10*(a-L/2):1} N·m (positiv: es hält das Brett auf der Stütze). Das Moment der Last am linken Ende ist m₁·g·a = {m1}·10·{a} = {=m1*10*a:1} N·m. Summe: {=m1*10*a+M*10*(a-L/2):1} N·m."),
      w("2. adım (sınır): Kişi dışarıda y kadar ilerleyince devirici tork m₂·g·y olur. Sınırda m₂·g·y = {=m1*10*a+M*10*(a-L/2):1} → y = {=m1*10*a+M*10*(a-L/2):1} / ({m2}·10) = {=(m1*a+M*(a-L/2))/m2:2} m.", "Step 2 (limit): when the person has moved out by y, the tipping torque is m₂·g·y. At the limit m₂·g·y = {=m1*10*a+M*10*(a-L/2):1} → y = {=m1*10*a+M*10*(a-L/2):1} / ({m2}·10) = {=(m1*a+M*(a-L/2))/m2:2} m.", "Schritt 2 (Grenze): Ist die Person y nach außen gegangen, beträgt das Kippmoment m₂·g·y. An der Grenze gilt m₂·g·y = {=m1*10*a+M*10*(a-L/2):1} → y = {=m1*10*a+M*10*(a-L/2):1} / ({m2}·10) = {=(m1*a+M*(a-L/2))/m2:2} m."),
    ]),
    scenarios: [
      tZor({ dec: 2, sup: "kat", vars: { L: { values: [4, 5] }, M: { values: [20, 30, 40] }, a: { values: [1, 1.5, 2] }, m1: { values: [40, 60, 80, 100] }, m2: { values: [60, 70, 80] } },
        text: X((w) => w("{L} m uzunluğunda, {M} kg kütleli homojen bir iskele tahtasının {a} m'lik kısmı bir kat döşemesinde kalacak biçimde diğer ucu dışarı sarkıyor; döşemedeki uca {m1} kg'lık bir kum yığını konmuştur. {m2} kg kütleli bir işçi döşeme kenarından başlayıp tahtanın dışarı sarkan kısmında yürüyor. Tahta devrilmeden işçi kenardan en fazla kaç m ileri gidebilir? (g = 10 m/s²)",
          "A uniform scaffold plank of length {L} m and mass {M} kg lies with {a} m of it on a floor slab and the rest overhanging; a {m1} kg pile of sand sits on the slab end. A worker of mass {m2} kg starts at the slab edge and walks along the overhanging part. How far beyond the edge can the worker go before the plank tips? (g = 10 m/s²)",
          "Ein homogenes Gerüstbrett der Länge {L} m und der Masse {M} kg liegt mit {a} m auf einer Geschossdecke, der Rest ragt hinaus; am Deckenende liegt ein Sandhaufen von {m1} kg. Ein Arbeiter der Masse {m2} kg geht von der Deckenkante aus auf dem überstehenden Teil nach außen. Wie weit darf er über die Kante hinausgehen, bevor das Brett kippt? (g = 10 m/s²)")) }),
      tZor({ dec: 2, sup: "masa", vars: { L: { values: [1] }, M: { values: [0.1, 0.12, 0.2] }, a: { values: [0.2, 0.3, 0.4] }, m1: { values: [0.2, 0.3, 0.4, 0.5] }, m2: { values: [0.1, 0.2, 0.25] } },
        text: X((w) => w("Laboratuvar masasında {L} m'lik, {M} kg kütleli homojen bir çubuğun {a} m'si masanın üzerinde, kalanı dışarıda duruyor; masadaki uca {m1} kg'lık bir cisim konmuş. {m2} kg'lık bir mıknatıs, masa kenarından başlayarak çubuğun dışarıdaki kısmında kaydırılıyor. Çubuk devrilmeden mıknatıs kenardan en fazla kaç m ilerleyebilir? (g = 10 m/s²)",
          "On a laboratory bench, {a} m of a uniform rod of length {L} m and mass {M} kg lies on the bench and the rest overhangs; a {m1} kg body sits on the bench end. A {m2} kg magnet is slid from the bench edge along the overhanging part. How far beyond the edge can the magnet go before the rod tips? (g = 10 m/s²)",
          "Auf einem Labortisch liegt ein homogener Stab der Länge {L} m und der Masse {M} kg mit {a} m auf dem Tisch, der Rest ragt hinaus; am Tischende liegt ein Körper von {m1} kg. Ein Magnet von {m2} kg wird von der Tischkante aus entlang des überstehenden Teils geschoben. Wie weit darf er über die Kante hinaus, bevor der Stab kippt? (g = 10 m/s²)")) }),
      tZor({ dec: 2, sup: "blok", vars: { L: { values: [3, 4] }, M: { values: [30, 40, 50] }, a: { values: [1, 1.5, 2] }, m1: { values: [50, 80, 100, 120] }, m2: { values: [50, 60, 75] } },
        text: X((w) => w("Bir rıhtımdan sarkan, {L} m uzunluğunda ve {M} kg kütleli homojen bir ahşap iskele kalasının {a} m'si rıhtımda, kalanı suyun üzerindedir; rıhtımdaki uca {m1} kg'lık bir halat makarası bağlanmış. {m2} kg kütleli bir balıkçı rıhtım kenarından başlayıp kalasın üzerinde ilerliyor. Kalas devrilmeden balıkçı kenardan en fazla kaç m ileri gidebilir? (g = 10 m/s²)",
          "A uniform wooden jetty plank of length {L} m and mass {M} kg has {a} m on the quay and the rest over the water; a {m1} kg rope reel is fixed at the quay end. An angler of mass {m2} kg walks from the quay edge along the plank. How far beyond the edge can the angler go before the plank tips? (g = 10 m/s²)",
          "Ein homogenes hölzernes Stegbrett der Länge {L} m und der Masse {M} kg liegt mit {a} m auf der Kaimauer, der Rest ragt über das Wasser; am Ende auf der Mauer ist eine Seilrolle von {m1} kg befestigt. Ein Angler der Masse {m2} kg geht von der Kaikante aus auf dem Brett nach außen. Wie weit darf er über die Kante hinaus, bevor das Brett kippt? (g = 10 m/s²)")) }),
      tW({ dec: 1, mn: 5, mx: 200, sup: "masa", solYuk: "top", vars: { L: { values: [2, 3] }, M: { values: [12, 15, 20] }, a: { values: [0.5, 0.8, 1] }, m2: { values: [20, 25, 40] } },
        text: X((w) => w("{L} m uzunluğunda, {M} kg kütleli homojen bir tahtanın {a} m'si ayaklı bir masanın üzerinde, kalanı dışarıda duruyor; masadaki ucuna bir ağırlık konmuş. {m2} kg kütleli bir çocuğun tahtanın dışarıdaki ucuna kadar yürüyebilmesi için masadaki uca en az kaç kg'lık ağırlık konmalıdır? (g = 10 m/s²)",
          "{a} m of a uniform board of length {L} m and mass {M} kg lies on a table and the rest overhangs; a weight is placed on the table end. What is the minimum mass that must be placed on the table end so that a child of mass {m2} kg can walk out to the overhanging tip? (g = 10 m/s²)",
          "{a} m eines homogenen Bretts der Länge {L} m und der Masse {M} kg liegen auf einem Tisch, der Rest ragt hinaus; am Ende auf dem Tisch liegt ein Gewicht. Welche Masse muss mindestens am Tischende liegen, damit ein Kind der Masse {m2} kg bis zur überstehenden Spitze gehen kann? (g = 10 m/s²)")) }),
      tW({ dec: 0, mn: 50, mx: 1000, sup: "blok", solYuk: "top", vars: { L: { values: [6, 8] }, M: { values: [100, 150, 200] }, a: { values: [2, 2.5, 3] }, m2: { values: [60, 80, 100] } },
        text: X((w) => w("Bir kayalık kenarına, {L} m uzunluğunda ve {M} kg kütleli homojen bir kütük köprü olarak yerleştirilmiş; {a} m'si kayada, kalanı boşluğa uzanıyor ve kayadaki ucuna bir taş bağlanacak. {m2} kg kütleli bir yürüyüşçünün kütüğün boşluktaki ucuna kadar yürüyebilmesi için bu taşın kütlesi en az kaç kg olmalıdır? (g = 10 m/s²)",
          "A uniform log of length {L} m and mass {M} kg is laid as a bridge at the edge of a rock ledge: {a} m of it is on the rock, the rest reaches over the gap, and a stone is to be tied to the rock end. What is the minimum mass of this stone so that a hiker of mass {m2} kg can walk out to the tip over the gap? (g = 10 m/s²)",
          "Ein homogener Baumstamm der Länge {L} m und der Masse {M} kg liegt als Brücke an einer Felskante: {a} m liegen auf dem Fels, der Rest ragt über die Lücke, am Ende auf dem Fels wird ein Stein festgebunden. Welche Masse muss dieser Stein mindestens haben, damit ein Wanderer der Masse {m2} kg bis zur Spitze über der Lücke gehen kann? (g = 10 m/s²)")) }),
    ],
  });


  // ================= 2) tork-kaldirac-turu =================
  // Orta (tek kaldıraç, yük bulunur): tip 1 dayanak ortada (a = yük kolu, ℓ − a = kuvvet kolu); tip 2 dayanak uçta, yük aradan, kuvvet uçta; tip 3 dayanak uçta, kuvvet aradan, yük uçta.
  const ARM = { 1: ["(l - a)", "a"], 2: ["l", "a"], 3: ["a", "l"] }; // [kuvvet kolu, yük kolu]
  const kalFig = (tip, yuk, u) => (v, f) => {
    const s = f.svg(340, 206), ks = 200 / v.l, x0 = 44, y = 78;
    const sol = tip === 1 ? v.a * ks : 0, sag = tip === 1 ? (v.l - v.a) * ks : v.l * ks, cx = x0 + sol;
    const yz = y + 4 + 34, yy = yz + 36 + 20;
    const yukA = tip === 1 ? -sol : tip === 2 ? v.a * ks : sag, okA = tip === 3 ? v.a * ks : sag;
    s.add(f.kaldirac({ cx, y, sol, sag, ad: "O", yukler: [{ a: yukA, tur: yuk, et: "R = ?" }], oklar: [{ a: okA, yon: 1, boy: 38, et: "F = " + f.n(v.F) + " N" }], kol: [{ a: tip === 3 ? v.a * ks : tip === 2 ? v.a * ks : -sol, et: "a = " + f.n(v.a) + " " + u }] }));
    s.add(f.dimH(cx - sol, cx + sag, yy, "ℓ = " + f.n(v.l) + " " + u, false, true));
    return s;
  };
  const kOrta = (o) => {
    const [dF, dR] = ARM[o.tip], A = `F * ${dF} / ${dR}`;
    return { vars: o.vars, where: [ex(A, o.dec), "a < l", "a > 0", A + " >= " + o.mn, A + " <= " + o.mx], unit: "N", decimals: o.dec, answer: A, distractors: o.dis, figure: kalFig(o.tip, o.yuk, o.u), text: o.text,
      steps: X((w) => [
        w("Kaldıraç dengede: dayanak O'ya göre torklar eşittir, F·d<sub>F</sub> = R·d<sub>R</sub>. Kuvvet kolu d<sub>F</sub> = " + o.kolTR[0] + " = {=" + dF + ":3} " + o.u + ", yük kolu d<sub>R</sub> = " + o.kolTR[1] + " = {=" + dR + ":3} " + o.u + ".", "The lever is balanced: torques about the pivot O are equal, F·d<sub>F</sub> = R·d<sub>R</sub>. Effort arm d<sub>F</sub> = " + o.kolEN[0] + " = {=" + dF + ":3} " + o.u + ", load arm d<sub>R</sub> = " + o.kolEN[1] + " = {=" + dR + ":3} " + o.u + ".", "Der Hebel ist im Gleichgewicht: Die Drehmomente um den Drehpunkt O sind gleich, F·d<sub>F</sub> = R·d<sub>R</sub>. Kraftarm d<sub>F</sub> = " + o.kolDE[0] + " = {=" + dF + ":3} " + o.u + ", Lastarm d<sub>R</sub> = " + o.kolDE[1] + " = {=" + dR + ":3} " + o.u + "."),
        w("R = F·d<sub>F</sub> / d<sub>R</sub> = {F}·{=" + dF + ":3} / {=" + dR + ":3} = {=" + A + ":2} N.", "R = F·d<sub>F</sub> / d<sub>R</sub> = {F}·{=" + dF + ":3} / {=" + dR + ":3} = {=" + A + ":2} N.", "R = F·d<sub>F</sub> / d<sub>R</sub> = {F}·{=" + dF + ":3} / {=" + dR + ":3} = {=" + A + ":2} N."),
      ]) };
  };
  const D1 = ["F * l / a", "F * a / (l - a)", "F * (l + a) / a", "F * (l - a) / l"];
  const D2 = ["F * a / l", "F * (l - a) / a", "F * l / (l - a)", "F * (l + a) / a"];
  const D3 = ["F * l / a", "F * (l - a) / a", "F * a / (l - a)", "F * (l + a) / l"];
  QB.add({
    id: "fiz11-tork-kaldirac-turu-orta", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "tork-kaldirac-turu", outcome: "FİZ.12.1.2",
    answer: "F * (l - a) / a", unit: "N", decimals: 0, distractors: D1,
    scenarios: [
      kOrta({ tip: 1, yuk: "kutu", u: "m", dec: 0, mn: 300, mx: 4000, dis: D1, kolTR: ["ℓ − a", "a"], kolEN: ["ℓ − a", "a"], kolDE: ["ℓ − a", "a"],
        vars: { l: { values: [1.5, 1.8, 2, 2.4] }, a: { values: [0.2, 0.3, 0.4, 0.5] }, F: { values: [200, 250, 300, 400] } },
        text: X((w) => w("{l} m uzunluğundaki bir levye, bir ucuna {a} m kala altına konan taşla dayanak yapılarak büyük bir kayanın altına sokulmuş; levyenin diğer ucuna {F} N'luk kuvvet aşağı doğru uygulanınca kaya tam kalkmak üzere. Kayanın levyeye uyguladığı yük (ağırlık) kaç N'dur?",
          "A lever {l} m long is pushed under a large rock and pivots on a stone placed {a} m from the rock end; a downward force of {F} N at the other end is just enough to lift the rock. What load (weight) does the rock exert on the lever, in N?",
          "Ein {l} m langer Hebel ist unter einen großen Felsen geschoben und liegt auf einem Stein, der {a} m vom Felsende entfernt ist; eine Kraft von {F} N nach unten am anderen Ende reicht gerade, um den Felsen anzuheben. Welche Last (Gewichtskraft) übt der Fels auf den Hebel aus, in N?")) }),
      kOrta({ tip: 2, yuk: "top", u: "cm", dec: 0, mn: 60, mx: 600, dis: D2, kolTR: ["ℓ", "a"], kolEN: ["ℓ", "a"], kolDE: ["ℓ", "a"],
        vars: { l: { values: [12, 15, 16, 18, 20] }, a: { values: [3, 4, 5] }, F: { values: [20, 30, 40, 50] } },
        text: X((w) => w("Bir ceviz kıracağının iki kolu bir uçtaki menteşede birleşir. Kolun {l} cm uzunluğundaki ucuna {F} N'luk kuvvet uygulanınca menteşeden {a} cm uzaktaki ceviz tam kırılmak üzeredir. Cevizin kırılma direnci kaç N'dur?",
          "The two arms of a nutcracker are joined at a hinge at one end. A force of {F} N at the free end of the arm, {l} cm from the hinge, is just enough to crack the nut placed {a} cm from the hinge. What is the breaking resistance of the nut, in N?",
          "Die beiden Arme eines Nussknackers sind an einem Ende durch ein Scharnier verbunden. Eine Kraft von {F} N am freien Ende des Arms, {l} cm vom Scharnier entfernt, reicht gerade, um die {a} cm vom Scharnier entfernte Nuss zu knacken. Wie groß ist der Bruchwiderstand der Nuss, in N?")) }),
      kOrta({ tip: 3, yuk: "kutu", u: "mm", dec: 1, mn: 2, mx: 30, dis: D3, kolTR: ["a", "ℓ"], kolEN: ["a", "ℓ"], kolDE: ["a", "ℓ"],
        vars: { l: { values: [80, 100, 120, 150] }, a: { values: [20, 30, 40, 50] }, F: { values: [6, 8, 10, 12, 15] } },
        text: X((w) => w("Bir cımbızın kolları bir uçta birleşiktir. Parmaklar bu uçtan {a} mm uzağa {F} N'luk kuvvetle bastırırken cımbızın {l} mm'lik ucu küçük bir boncuğu tutuyor. Boncuğa cımbızın uyguladığı kuvvet kaç N'dur?",
          "The arms of a pair of tweezers are joined at one end. The fingers press with {F} N at {a} mm from that end while the tip, {l} mm from the joint, grips a small bead. What force do the tweezers exert on the bead, in N?",
          "Die Arme einer Pinzette sind an einem Ende verbunden. Die Finger drücken mit {F} N in {a} mm Abstand von diesem Ende, während die Spitze, {l} mm vom Gelenk entfernt, eine kleine Perle hält. Welche Kraft übt die Pinzette auf die Perle aus, in N?")) }),
      kOrta({ tip: 1, yuk: "kutu", u: "cm", dec: 0, mn: 150, mx: 900, dis: D1, kolTR: ["ℓ − a", "a"], kolEN: ["ℓ − a", "a"], kolDE: ["ℓ − a", "a"],
        vars: { l: { values: [16, 18, 20, 22] }, a: { values: [2, 3, 4] }, F: { values: [50, 60, 80, 100] } },
        text: X((w) => w("Bir kerpetenin kolu, çenenin ucundan başlayarak {l} cm uzunluğundadır ve dönme noktası çene ucundan {a} cm uzaktadır. Kolun ucuna {F} N'luk kuvvet uygulanınca tel tam kesilmek üzere ise telin kesilme direnci kaç N'dur?",
          "A pair of pliers measures {l} cm from the jaw tip to the end of the handle, and its pivot is {a} cm from the jaw tip. A force of {F} N at the end of the handle is just enough to cut a wire. What is the cutting resistance of the wire, in N?",
          "Eine Kneifzange misst {l} cm von der Backenspitze bis zum Griffende, ihr Drehpunkt liegt {a} cm von der Backenspitze entfernt. Eine Kraft von {F} N am Griffende reicht gerade, um einen Draht zu durchtrennen. Wie groß ist der Schneidwiderstand des Drahtes, in N?")) }),
      kOrta({ tip: 3, yuk: "top", u: "m", dec: 0, mn: 10, mx: 80, dis: D3, kolTR: ["a", "ℓ"], kolEN: ["a", "ℓ"], kolDE: ["a", "ℓ"],
        vars: { l: { values: [2, 2.4, 3, 3.6] }, a: { values: [0.4, 0.6, 0.8, 1] }, F: { values: [60, 80, 100, 120] } },
        text: X((w) => w("Bir balıkçı, alt ucundaki sabit elinden {a} m yukarıdan {F} N'luk kuvvetle tutarak {l} m uzunluğundaki oltayı yatay dengede tutuyor; olta ucundaki balık oltayı çekiyor. Balığın oltaya uyguladığı kuvvet kaç N'dur?",
          "An angler holds a {l} m fishing rod horizontal, with the lower hand fixed at the butt and the upper hand pushing with {F} N at {a} m from the butt, while a fish at the tip pulls on the rod. What force does the fish exert on the rod, in N?",
          "Ein Angler hält eine {l} m lange Angelrute waagerecht; die untere Hand sitzt fest am Griffende, die obere drückt mit {F} N in {a} m Abstand vom Griffende, während ein Fisch an der Spitze an der Rute zieht. Welche Kraft übt der Fisch auf die Rute aus, in N?")) }),
    ],
  });

  // Zor: iki kaldıraç arka arkaya. 1. kaldıracın F kolu d1, P kolu e1; P kuvveti 2. kaldıracın d2 koluna basar, yük kolu e2.
  const ZR = "F * d1 * d2 / (e1 * e2)";
  const zFig = (yuk, u, ask) => (v, f) => {
    const s = f.svg(340, 250), x0 = 44, xr = 270, span = v.e2 + v.d2 + v.e1 + v.d1, ks = (xr - x0) / span;
    const x2l = x0, cx2 = x0 + v.e2 * ks, x1l = cx2 + v.d2 * ks, cx1 = x1l + v.e1 * ks, y1 = 58, y2 = 142, th = 8;
    s.add(f.kaldirac({ cx: cx1, y: y1, sol: v.e1 * ks, sag: v.d1 * ks, zemin: false, ad: "", oklar: [{ a: v.d1 * ks, yon: 1, boy: 36, et: ask === "F" ? "F = ?" : "F = " + f.n(v.F) + " N" }] }));
    s.add(f.kaldirac({ cx: cx2, y: y2, sol: v.e2 * ks, sag: v.d2 * ks, ad: "", yukler: [{ a: -v.e2 * ks, tur: yuk, et: ask === "F" ? "R = " + f.n(v.R) + " N" : "R = ?" }] }));
    s.add(f.line(x1l, y1 + th / 2, x1l, y2 - th / 2, "ln thick"), f.dot(x1l, y1 + th / 2, 2.5), f.dot(x1l, y2 - th / 2, 2.5), f.text(x1l - 7, (y1 + y2) / 2, "P", { a: "end", cls: "b", halo: true }));
    const lab = (x, y, t) => f.text(x, y, t, { cls: "mut", halo: true });
    s.add(lab(cx1 + v.d1 * ks / 2, y1 + 13, "d₁"), lab(cx1 - v.e1 * ks / 2, y1 + 13, "e₁"), lab(cx2 + v.d2 * ks / 2, y2 + 13, "d₂"), lab(cx2 - v.e2 * ks / 2, y2 + 13, "e₂"));
    s.add(f.text(8, 228, "d₁ = " + f.n(v.d1) + ", e₁ = " + f.n(v.e1) + " " + u + "  ·  d₂ = " + f.n(v.d2) + ", e₂ = " + f.n(v.e2) + " " + u, { a: "start", halo: true }));
    return s;
  };
  // ortak metin: cihaz adı, yük noktası, sorulan kuvvet (tr/en/de)
  const zt = (u, d, y, q, alt) => X((w) => alt ? w(
    d[0] + ": kuvvet önce O₁ dayanaklı kaldıraca, oradan O₂ dayanaklı kaldıraca aktarılır. F = {F} N'luk kuvvet O₁'e {d1} " + u + " uzaklıktadır; O₁'in öbür yanında, {e1} " + u + " uzaklıkta etkiyen P kuvveti ikinci kaldıracı O₂'den {d2} " + u + " uzakta iter. " + y[0].charAt(0).toUpperCase() + y[0].slice(1) + " O₂'in öbür yanında {e2} " + u + " uzaklıktadır. " + q[0] + " (R) kaç N'dur?",
    d[1] + ": the force passes first through the lever pivoted at O₁ and then through the lever pivoted at O₂. F = {F} N acts {d1} " + u + " from O₁; on the other side of O₁, at {e1} " + u + ", the force P pushes the second lever {d2} " + u + " from O₂. " + y[1].charAt(0).toUpperCase() + y[1].slice(1) + " lies on the other side of O₂, {e2} " + u + " away. What is " + q[1] + " (R), in N?",
    d[2] + ": Die Kraft läuft zuerst über den Hebel mit Drehpunkt O₁ und dann über den Hebel mit Drehpunkt O₂. F = {F} N wirkt {d1} " + u + " von O₁ entfernt; auf der anderen Seite von O₁, in {e1} " + u + " Abstand, drückt die Kraft P den zweiten Hebel {d2} " + u + " von O₂ entfernt. " + y[2].charAt(0).toUpperCase() + y[2].slice(1) + " liegt auf der anderen Seite von O₂, {e2} " + u + " entfernt. Wie groß ist " + q[2] + " (R), in N?") : w(
    d[0] + " iki kaldıraçla çalışır. Birinci kaldıracın dayanağı O₁'dir: F = {F} N'luk kuvvet O₁'e {d1} " + u + ", ikinci kaldıraca ilettiği P kuvveti ise O₁'e {e1} " + u + " uzaklıkta etki eder. İkinci kaldıracın dayanağı O₂'dir: P kuvveti O₂'ye {d2} " + u + ", " + y[0] + " ise O₂'ye {e2} " + u + " uzaklıktadır. " + q[0] + " (R) kaç N'dur?",
    d[1] + " works with two levers. The pivot of the first lever is O₁: the force F = {F} N acts {d1} " + u + " from O₁, and the force P it passes on to the second lever acts {e1} " + u + " from O₁. The pivot of the second lever is O₂: P acts {d2} " + u + " from O₂, while " + y[1] + " is {e2} " + u + " from O₂. What is " + q[1] + " (R), in N?",
    d[2] + " arbeitet mit zwei Hebeln. Der Drehpunkt des ersten Hebels ist O₁: Die Kraft F = {F} N wirkt {d1} " + u + " von O₁ entfernt, die an den zweiten Hebel weitergegebene Kraft P wirkt {e1} " + u + " von O₁ entfernt. Der Drehpunkt des zweiten Hebels ist O₂: P wirkt {d2} " + u + " von O₂ entfernt, " + y[2] + " liegt {e2} " + u + " von O₂ entfernt. Wie groß ist " + q[2] + " (R), in N?"));
  const ZF = "R * e1 * e2 / (d1 * d2)";
  const zF = (o) => ({ vars: o.vars, where: [ex(ZF, 1), "d1 > e1", "d2 > e2", "e1 * 11 >= (e1 + e2 + d1 + d2) * 0.9", "e2 * 11 >= (e1 + e2 + d1 + d2) * 0.9", ZF + " >= 5"], unit: "N", decimals: 1, answer: ZF, distractors: ["R * e1 / d1", "R * e2 / d2", "R * (e1 + e2) / (d1 + d2)", "R * d1 * d2 / (e1 * e2)"], figure: zFig(o.yuk, o.u, "F"), text: o.text,
    steps: X((w) => [
      w("1. adım (ikinci kaldıraç, geriye doğru): O₂'ye göre P·d₂ = R·e₂ → P = R·e₂/d₂ = {R}·{e2} / {d2} = {=R*e2/d2:2} N.", "Step 1 (second lever, working backwards): about O₂, P·d₂ = R·e₂ → P = R·e₂/d₂ = {R}·{e2} / {d2} = {=R*e2/d2:2} N.", "Schritt 1 (zweiter Hebel, rückwärts): Um O₂ gilt P·d₂ = R·e₂ → P = R·e₂/d₂ = {R}·{e2} / {d2} = {=R*e2/d2:2} N."),
      w("2. adım (birinci kaldıraç): O₁'e göre F·d₁ = P·e₁ → F = P·e₁/d₁ = {=R*e2/d2:2}·{e1} / {d1} = {=R*e1*e2/(d1*d2):2} N.", "Step 2 (first lever): about O₁, F·d₁ = P·e₁ → F = P·e₁/d₁ = {=R*e2/d2:2}·{e1} / {d1} = {=R*e1*e2/(d1*d2):2} N.", "Schritt 2 (erster Hebel): Um O₁ gilt F·d₁ = P·e₁ → F = P·e₁/d₁ = {=R*e2/d2:2}·{e1} / {d1} = {=R*e1*e2/(d1*d2):2} N.")]) });
  // F bilinmeyen kurguların metni: zt'nin tersi (R verilmiş, F sorulur)
  const zt2 = (u, d, y, q) => X((w) => w(
    d[0] + " iki kaldıraçla çalışır. Birinci kaldıracın dayanağı O₁'dir: uygulanan F kuvveti O₁'e {d1} " + u + ", ikinci kaldıraca ilettiği P kuvveti ise O₁'e {e1} " + u + " uzaklıkta etki eder. İkinci kaldıracın dayanağı O₂'dir: P kuvveti O₂'ye {d2} " + u + ", " + y[0] + " ise O₂'ye {e2} " + u + " uzaklıktadır. " + q[0] + " R = {R} N olması için uygulanması gereken F kuvveti kaç N'dur?",
    d[1] + " works with two levers. The pivot of the first lever is O₁: the applied force F acts {d1} " + u + " from O₁, and the force P it passes on to the second lever acts {e1} " + u + " from O₁. The pivot of the second lever is O₂: P acts {d2} " + u + " from O₂, while " + y[1] + " is {e2} " + u + " from O₂. For " + q[1] + " to be R = {R} N, what force F must be applied, in N?",
    d[2] + " arbeitet mit zwei Hebeln. Der Drehpunkt des ersten Hebels ist O₁: Die aufgebrachte Kraft F wirkt {d1} " + u + " von O₁ entfernt, die an den zweiten Hebel weitergegebene Kraft P wirkt {e1} " + u + " von O₁ entfernt. Der Drehpunkt des zweiten Hebels ist O₂: P wirkt {d2} " + u + " von O₂ entfernt, " + y[2] + " liegt {e2} " + u + " von O₂ entfernt. Damit " + q[2] + " R = {R} N beträgt, welche Kraft F muss aufgebracht werden, in N?"));
  const zF2 = zF;
  const zc = (o) => ({ vars: o.vars, where: [ex(ZR, 0), "d1 > e1", "d2 > e2", "e1 * 11 >= (e1 + e2 + d1 + d2) * 0.9", "e2 * 11 >= (e1 + e2 + d1 + d2) * 0.9", ZR + " >= 100", ZR + " <= 2500"], unit: "N", decimals: 0, figure: zFig(o.yuk, o.u), text: o.text });
  QB.add({
    id: "fiz11-tork-kaldirac-zinciri-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
    aile: "tork-kaldirac-turu", outcome: "FİZ.12.1.2",
    answer: ZR, unit: "N", decimals: 0,
    distractors: ["F * d1 / e1", "F * d2 / e2", "F * (d1 + d2) / (e1 + e2)", "F * d1 * e2 / (e1 * d2)"],
    steps: X((w) => [
      w("1. adım (birinci kaldıraç): O₁'e göre F·d₁ = P·e₁ → P = F·d₁/e₁ = {F}·{d1} / {e1} = {=F*d1/e1:2} N. Bu P kuvveti ikinci kaldıracın d₂ koluna aktarılır.", "Step 1 (first lever): about O₁, F·d₁ = P·e₁ → P = F·d₁/e₁ = {F}·{d1} / {e1} = {=F*d1/e1:2} N. This force P is passed on to arm d₂ of the second lever.", "Schritt 1 (erster Hebel): Um O₁ gilt F·d₁ = P·e₁ → P = F·d₁/e₁ = {F}·{d1} / {e1} = {=F*d1/e1:2} N. Diese Kraft P wird auf den Arm d₂ des zweiten Hebels übertragen."),
      w("2. adım (ikinci kaldıraç): O₂'ye göre P·d₂ = R·e₂ → R = P·d₂/e₂ = {=F*d1/e1:2}·{d2} / {e2} = {=F*d1*d2/(e1*e2):2} N.", "Step 2 (second lever): about O₂, P·d₂ = R·e₂ → R = P·d₂/e₂ = {=F*d1/e1:2}·{d2} / {e2} = {=F*d1*d2/(e1*e2):2} N.", "Schritt 2 (zweiter Hebel): Um O₂ gilt P·d₂ = R·e₂ → R = P·d₂/e₂ = {=F*d1/e1:2}·{d2} / {e2} = {=F*d1*d2/(e1*e2):2} N."),
    ]),
    scenarios: [
      zc({ yuk: "kutu", u: "mm", vars: { F: { values: [20, 25, 30, 40] }, d1: { values: [40, 48, 60] }, e1: { values: [8, 10, 12] }, d2: { values: [24, 30, 32] }, e2: { values: [6, 8, 10] } },
        text: zt("mm", ["Bir tırnak makası", "A nail clipper", "Ein Nagelknipser"], ["tırnağın kesildiği nokta", "the point where the nail is cut", "die Schneidstelle am Nagel"], ["Tırnağa uygulanan kesme kuvveti", "the cutting force on the nail", "die Schneidkraft auf den Nagel"]) }),
      zc({ yuk: "top", u: "cm", vars: { F: { values: [20, 25, 30, 40, 50] }, d1: { values: [30, 36, 40] }, e1: { values: [6, 8, 10] }, d2: { values: [10, 12, 15] }, e2: { values: [2.5, 3, 4, 5] } },
        text: zt("cm", ["Bileşik kollu bir kilit kesme makası", "A bolt cutter with compound levers", "Ein Bolzenschneider mit Verbundhebeln"], ["çenelerin zincire değdiği nokta", "the point where the jaws meet the chain", "die Berührungsstelle der Backen an der Kette"], ["Çenelerin zincire uyguladığı kuvvet", "the force the jaws exert on the chain", "die Kraft der Backen auf die Kette"], true) }),
      zc({ yuk: "kutu", u: "cm", vars: { F: { values: [10, 15, 20, 30] }, d1: { values: [12, 15, 18] }, e1: { values: [3, 4, 5] }, d2: { values: [8, 10, 12] }, e2: { values: [2, 2.5, 3] } },
        text: zt("cm", ["Bir zımba", "A stapler", "Ein Tacker"], ["telin geçtiği nokta", "the point where the staple wire passes", "die Stelle, an der der Klammerdraht durchgeht"], ["Tele uygulanan kuvvet", "the force on the staple wire", "die Kraft auf den Klammerdraht"]) }),
      zF({ yuk: "top", u: "mm", vars: { R: { values: [200, 300, 400, 500, 600] }, d1: { values: [200, 240, 280] }, e1: { values: [40, 50, 60] }, d2: { values: [120, 140, 160] }, e2: { values: [30, 40, 50] } },
        text: zt2("mm", ["Bir kâğıt delgeci", "A paper punch", "Ein Locher"], ["delicinin kâğıda değdiği nokta", "the point where the punch meets the paper", "die Stelle, an der der Stanzdorn das Papier berührt"], ["Delicinin kâğıda uyguladığı kuvvetin", "the force the punch exerts on the paper", "die Kraft des Stanzdorns auf das Papier"]) }),
      zF({ yuk: "kutu", u: "m", vars: { R: { values: [300, 400, 500, 800] }, d1: { values: [0.4, 0.48, 0.6] }, e1: { values: [0.08, 0.1, 0.12] }, d2: { values: [0.2, 0.24, 0.3] }, e2: { values: [0.05, 0.06, 0.08] } },
        text: zt2("m", ["Çiftçinin yük kaldırmak için kurduğu iki levyeli düzenek", "A farmer's two-lever rig for lifting loads", "Die Zwei-Hebel-Vorrichtung eines Landwirts zum Anheben von Lasten"], ["yükün bulunduğu nokta", "the point where the load sits", "die Stelle der Last"], ["Düzeneğin yüke uyguladığı kuvvetin", "the force the rig exerts on the load", "die Kraft der Vorrichtung auf die Last"]) }),
    ],
  });


  // ================= 3) tork-cikrik =================
  // Tambur (yarıçap r) ve kol (R) aynı eksende; ip tamburdan sarkar, kolun ucuna F dik uygulanır. Ölçek: kol 100 px.
  const cikFig = (mod, kind, w0, h0, u) => (v, f) => {
    const s = f.svg(340, 196), ax = 140, ay = 56, kk = 100 / v.R, Rp = 100, rp = v.r * kk, xl = ax - rp, yl = 118, xe = ax + Rp;
    s.add(f.ground(40, 310, 178), f.line(ax, ay, ax, 178), f.line(ax - 22, 178, ax + 22, 178));
    s.add(f.makara(ax, ay, rp), f.line(ax, ay, xe, ay, "ln"), f.circle(xe, ay, 3.5));
    s.add(f.arrow(xe, ay + 5, xe, ay + 44, "acc"), f.text(xe + 12, ay + 26, (mod === "zor" || mod === "F") ? "F = ?" : "F = " + f.n(v.F) + " N", { a: "start", cls: "b", halo: true }));
    s.add(f.line(xl, ay, xl, yl), f.nesne(kind, xl - w0 / 2, yl, w0, h0, ""));
    s.add(f.text(xl - w0 / 2 - 6, yl + h0 / 2, (mod === "zor" || mod === "F") ? "m = " + f.n(v.m) + " kg" : "m = ?", { a: "end", halo: true }));
    s.add(f.line(ax, ay, ax - rp * 0.7, ay + rp * 0.7, "thin"), f.text(ax + 6, ay + rp + 14, "r = " + f.n(v.r) + " m", { a: "start", cls: "mut", halo: true }));
    s.add(f.text(ax + (rp + Rp) / 2, ay - 12, "R = " + f.n(v.R) + " m", { cls: "mut", halo: true }));
    if (mod === "zor" || mod === "mz") s.add(f.dimV(xl - 8, ay + 4, yl - 2, "ℓ = " + f.n(v.ell) + " m", true, true), f.text(xl - 14, yl - 16, f.n(v.lam) + " kg/m", { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const CF = "m * 10 * r / R";
  const cF = (o) => ({ vars: o.vars, where: [ex(CF, 0), CF + " >= 20", CF + " <= 600"], unit: "N", decimals: 0, answer: CF, distractors: ["m * 10 * R / r", "m * r / R", "m * 10 * r", "m * 10 / R"], figure: cikFig("F", o.nes, o.w, o.h), text: o.text,
    steps: X((w) => [
      w("1. adım (ip gerilmesi): Yük sabit hızla yükseldiği için ipteki gerilme yükün ağırlığına eşittir: W = m·g = {m}·10 = {=m*10:1} N.", "Step 1 (rope tension): since the load rises at constant speed, the rope tension equals the weight of the load: W = m·g = {m}·10 = {=m*10:1} N.", "Schritt 1 (Seilkraft): Da die Last mit konstanter Geschwindigkeit steigt, ist die Seilkraft gleich der Gewichtskraft der Last: W = m·g = {m}·10 = {=m*10:1} N."),
      w("2. adım (tork dengesi): F·R = W·r → F = W·r / R = {=m*10:1}·{r} / {R} = {=m*10*r/R:2} N.", "Step 2 (torque balance): F·R = W·r → F = W·r / R = {=m*10:1}·{r} / {R} = {=m*10*r/R:2} N.", "Schritt 2 (Drehmomentgleichgewicht): F·R = W·r → F = W·r / R = {=m*10:1}·{r} / {R} = {=m*10*r/R:2} N.")]) });
  const CO = "F * R / (10 * r)";
  const cOrta = (o) => ({ vars: o.vars, where: [ex(CO, o.dec), CO + " >= " + o.mn, CO + " <= " + o.mx], unit: "kg", decimals: o.dec, figure: cikFig("orta", o.nes, o.w, o.h), text: o.text });
  QB.add({
    id: "fiz11-tork-cikrik-orta", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "tork-cikrik", outcome: "FİZ.12.1.1",
    answer: CO, unit: "kg", decimals: 0,
    distractors: ["F * r / (10 * R)", "F * R / r", "F * R * r / 10", "F / 10"],
    steps: X((w) => [
      w("Çıkrık dengede: eksene göre kolun ucundaki kuvvetin torku, ipteki gerilmenin (= yükün ağırlığı) torkuna eşittir: F·R = m·g·r.", "The windlass is balanced: about the axis, the torque of the force at the end of the crank equals the torque of the rope tension (= weight of the load): F·R = m·g·r.", "Die Seilwinde ist im Gleichgewicht: Um die Achse ist das Drehmoment der Kraft am Kurbelende gleich dem der Seilkraft (= Gewichtskraft der Last): F·R = m·g·r."),
      w("m = F·R / (g·r) = {F}·{R} / (10·{r}) = {=F*R/(10*r):2} kg.", "m = F·R / (g·r) = {F}·{R} / (10·{r}) = {=F*R/(10*r):2} kg.", "m = F·R / (g·r) = {F}·{R} / (10·{r}) = {=F*R/(10*r):2} kg."),
    ]),
    scenarios: [
      cOrta({ dec: 0, mn: 8, mx: 40, nes: "bucket", w: 36, h: 30, vars: { R: { values: [0.3, 0.4, 0.5] }, r: { values: [0.1, 0.12, 0.15] }, F: { values: [20, 25, 30, 40, 45, 50, 60] } },
        text: X((w) => w("Bir kuyu çıkrığının kolu {R} m, ipin sarıldığı tamburun yarıçapı {r} m'dir. Kolun ucuna dik olarak {F} N'luk kuvvet uygulanınca, ipin ucundaki su dolu kova sabit hızla yükseliyor. Kova ile suyun toplam kütlesi kaç kg'dır? (g = 10 m/s²; sürtünme ve ip kütlesi önemsizdir)",
          "The crank of a well windlass is {R} m long and the drum on which the rope winds has a radius of {r} m. A force of {F} N applied perpendicular to the end of the crank raises the full bucket at the end of the rope at constant speed. What is the total mass of bucket and water, in kg? (g = 10 m/s²; friction and rope mass are negligible)",
          "Die Kurbel einer Brunnenwinde ist {R} m lang, die Trommel, auf die sich das Seil wickelt, hat den Radius {r} m. Eine senkrecht am Kurbelende angreifende Kraft von {F} N hebt den vollen Eimer am Seilende mit konstanter Geschwindigkeit. Welche Gesamtmasse haben Eimer und Wasser, in kg? (g = 10 m/s²; Reibung und Seilmasse sind vernachlässigbar)")) }),
      cOrta({ dec: 0, mn: 60, mx: 320, nes: "weight", w: 40, h: 36, vars: { R: { values: [0.8, 1, 1.2] }, r: { values: [0.2, 0.25, 0.3] }, F: { values: [150, 200, 250, 300, 400, 500] } },
        text: X((w) => w("Bir teknenin demir çıkrığında kol {R} m, zincirin sarıldığı tamburun yarıçapı {r} m'dir. Kolun ucuna dik olarak {F} N'luk kuvvet uygulanınca demir ve sarkan zincir sabit hızla yükseliyor. Çıkrığın taşıdığı toplam kütle kaç kg'dır? (g = 10 m/s²; sürtünme önemsizdir)",
          "On a boat's anchor windlass the crank is {R} m long and the drum on which the chain winds has a radius of {r} m. A force of {F} N applied perpendicular to the end of the crank raises the anchor and the hanging chain at constant speed. What total mass does the windlass carry, in kg? (g = 10 m/s²; friction is negligible)",
          "Bei der Ankerwinde eines Bootes ist die Kurbel {R} m lang, die Trommel, auf die sich die Kette wickelt, hat den Radius {r} m. Eine senkrecht am Kurbelende angreifende Kraft von {F} N hebt Anker und hängende Kette mit konstanter Geschwindigkeit. Welche Gesamtmasse trägt die Winde, in kg? (g = 10 m/s²; Reibung ist vernachlässigbar)")) }),
      cOrta({ dec: 0, mn: 20, mx: 80, nes: "basket", w: 36, h: 28, vars: { R: { values: [0.4, 0.5, 0.6] }, r: { values: [0.1, 0.12, 0.15] }, F: { values: [50, 60, 80, 100, 120, 150] } },
        text: X((w) => w("Bir inşaatta harç taşıyan çıkrığın kolu {R} m, tambur yarıçapı {r} m'dir. İşçi kolun ucuna dik olarak {F} N'luk kuvvet uygulayınca harç dolu sepet sabit hızla yükseliyor. Sepet ve harcın toplam kütlesi kaç kg'dır? (g = 10 m/s²; sürtünme önemsizdir)",
          "On a building site, the crank of a mortar hoist is {R} m long and its drum has a radius of {r} m. When the worker applies {F} N perpendicular to the end of the crank, the basket full of mortar rises at constant speed. What is the total mass of basket and mortar, in kg? (g = 10 m/s²; friction is negligible)",
          "Auf einer Baustelle hat die Kurbel einer Mörtelwinde eine Länge von {R} m, ihre Trommel einen Radius von {r} m. Wirkt der Arbeiter mit {F} N senkrecht am Kurbelende, steigt der mit Mörtel gefüllte Korb mit konstanter Geschwindigkeit. Welche Gesamtmasse haben Korb und Mörtel, in kg? (g = 10 m/s²; Reibung ist vernachlässigbar)")) }),
      cF({ nes: "bag", w: 40, h: 34, vars: { m: { values: [40, 50, 60, 80] }, R: { values: [0.4, 0.5, 0.6] }, r: { values: [0.1, 0.12, 0.15] } },
        text: X((w) => w("Bir depoda çuval kaldıran çıkrığın kolu {R} m, tambur yarıçapı {r} m'dir. Ucundaki çuvalın kütlesi {m} kg olup çuval sabit hızla yükseltilecektir. Kolun ucuna dik uygulanması gereken kuvvet kaç N'dur? (g = 10 m/s²; sürtünme ve ip kütlesi önemsizdir)",
          "In a warehouse, a windlass for lifting sacks has a crank {R} m long and a drum of radius {r} m. The sack on its rope has a mass of {m} kg and is to be raised at constant speed. What force must be applied perpendicular to the end of the crank, in N? (g = 10 m/s²; friction and rope mass are negligible)",
          "In einem Lager hat eine Winde zum Heben von Säcken eine {R} m lange Kurbel und eine Trommel mit dem Radius {r} m. Der Sack am Seil hat eine Masse von {m} kg und soll mit konstanter Geschwindigkeit gehoben werden. Welche Kraft muss senkrecht am Kurbelende aufgebracht werden, in N? (g = 10 m/s²; Reibung und Seilmasse sind vernachlässigbar)")) }),
      cF({ nes: "crate", w: 36, h: 30, vars: { m: { values: [100, 150, 200, 300] }, R: { values: [0.6, 0.75, 0.8] }, r: { values: [0.1, 0.12, 0.15] } },
        text: X((w) => w("Bir maden ocağındaki el çıkrığının kolu {R} m, tamburunun yarıçapı {r} m'dir. Cevher dolu kasanın kütlesi {m} kg olup kasa sabit hızla yukarı çekilecektir. Madencinin kolun ucuna dik uygulaması gereken kuvvet kaç N'dur? (g = 10 m/s²; sürtünme ve ip kütlesi önemsizdir)",
          "The hand windlass in a mine has a crank {R} m long and a drum of radius {r} m. The crate full of ore has a mass of {m} kg and is to be hauled up at constant speed. What force must the miner apply perpendicular to the end of the crank, in N? (g = 10 m/s²; friction and rope mass are negligible)",
          "Die Handwinde in einem Bergwerk hat eine {R} m lange Kurbel und eine Trommel mit dem Radius {r} m. Die mit Erz gefüllte Kiste hat eine Masse von {m} kg und soll mit konstanter Geschwindigkeit hochgezogen werden. Welche Kraft muss der Bergmann senkrecht am Kurbelende aufbringen, in N? (g = 10 m/s²; Reibung und Seilmasse sind vernachlässigbar)")) }),
    ],
  });

  // Zor: ağırlık = (yük + sarkan ip/zincir) · g, sonra tork dengesi
  const CZ = "(m + lam * ell) * 10 * r / R";
  const CM = "F * R / (10 * r) - lam * ell";
  const cM = (o) => ({ vars: o.vars, where: [ex("(m + lam * ell) * 10 * r / R", 0), ex(CM, 0), CM + " >= " + o.mn, CM + " <= " + o.mx], unit: "kg", decimals: 0, answer: CM, distractors: ["F * R / (10 * r)", "F * R / (10 * r) + lam * ell", "F * r / (10 * R) - lam * ell", "F * R / (10 * r) - lam"], figure: cikFig("mz", o.nes, o.w, o.h), text: o.text,
    steps: X((w) => [
      w("1. adım (tork dengesi): F·R = W·r → ipin ucundaki toplam ağırlık W = F·R / r = {F}·{R} / {r} = {=F*R/r:1} N, yani toplam kütle {=F*R/(10*r):2} kg.", "Step 1 (torque balance): F·R = W·r → the total weight at the end of the rope is W = F·R / r = {F}·{R} / {r} = {=F*R/r:1} N, i.e. a total mass of {=F*R/(10*r):2} kg.", "Schritt 1 (Drehmomentgleichgewicht): F·R = W·r → die gesamte Gewichtskraft am Seilende ist W = F·R / r = {F}·{R} / {r} = {=F*R/r:1} N, also eine Gesamtmasse von {=F*R/(10*r):2} kg."),
      w("2. adım (sarkan ip): ipin kütlesi λ·ℓ = {lam}·{ell} = {=lam*ell:2} kg. Yükün kütlesi m = {=F*R/(10*r):2} − {=lam*ell:2} = {=F*R/(10*r)-lam*ell:2} kg.", "Step 2 (hanging rope): the rope has a mass of λ·ℓ = {lam}·{ell} = {=lam*ell:2} kg. The load mass is m = {=F*R/(10*r):2} − {=lam*ell:2} = {=F*R/(10*r)-lam*ell:2} kg.", "Schritt 2 (hängendes Seil): Das Seil hat die Masse λ·ℓ = {lam}·{ell} = {=lam*ell:2} kg. Die Lastmasse ist m = {=F*R/(10*r):2} − {=lam*ell:2} = {=F*R/(10*r)-lam*ell:2} kg.")]) });
  const cZor = (o) => ({ vars: o.vars, where: [ex(CZ, o.dec), CZ + " >= " + o.mn, CZ + " <= " + o.mx], unit: "N", decimals: o.dec, figure: cikFig("zor", o.nes, o.w, o.h), text: o.text });
  QB.add({
    id: "fiz11-tork-cikrik-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
    aile: "tork-cikrik", outcome: "FİZ.12.1.1",
    answer: CZ, unit: "N", decimals: 0,
    distractors: ["m * 10 * r / R", "(m + lam * ell) * 10 * R / r", "(m + lam * ell) * 10 / R", "(m + lam) * 10 * r / R"],
    steps: X((w) => [
      w("1. adım (asılı toplam ağırlık): sarkan ipin kütlesi λ·ℓ = {lam}·{ell} = {=lam*ell:2} kg olduğundan ipin ucundaki toplam kütle {=m+lam*ell:2} kg, ağırlığı W = {=(m+lam*ell)*10:1} N olur.", "Step 1 (total hanging weight): the hanging rope has a mass of λ·ℓ = {lam}·{ell} = {=lam*ell:2} kg, so the total mass hanging is {=m+lam*ell:2} kg and its weight is W = {=(m+lam*ell)*10:1} N.", "Schritt 1 (gesamte hängende Gewichtskraft): Das hängende Seil hat die Masse λ·ℓ = {lam}·{ell} = {=lam*ell:2} kg, die gesamte hängende Masse beträgt also {=m+lam*ell:2} kg, ihre Gewichtskraft W = {=(m+lam*ell)*10:1} N."),
      w("2. adım (tork dengesi): F·R = W·r → F = W·r / R = {=(m+lam*ell)*10:1}·{r} / {R} = {=(m+lam*ell)*10*r/R:2} N.", "Step 2 (torque balance): F·R = W·r → F = W·r / R = {=(m+lam*ell)*10:1}·{r} / {R} = {=(m+lam*ell)*10*r/R:2} N.", "Schritt 2 (Drehmomentgleichgewicht): F·R = W·r → F = W·r / R = {=(m+lam*ell)*10:1}·{r} / {R} = {=(m+lam*ell)*10*r/R:2} N."),
    ]),
    scenarios: [
      cZor({ dec: 1, mn: 20, mx: 120, nes: "bucket", w: 36, h: 30, vars: { m: { values: [12, 15, 18, 20] }, lam: { values: [0.2, 0.3, 0.4] }, ell: { values: [10, 12, 15, 20] }, R: { values: [0.4, 0.5] }, r: { values: [0.1, 0.125, 0.15] } },
        text: X((w) => w("Derin bir kuyunun çıkrığında kol {R} m, tambur yarıçapı {r} m'dir. Su dolu kovanın (kova + su) kütlesi {m} kg olup {ell} m'lik ipin tamamı kuyuya sarkmaktadır; ipin kütlesi {lam} kg/m'dir. Kolun ucuna dik uygulanan ve kovayı sabit hızla yükselten kuvvet F kaç N'dur? (g = 10 m/s²; sürtünme önemsizdir)",
          "The windlass of a deep well has a crank {R} m long and a drum of radius {r} m. The full bucket (bucket + water) has a mass of {m} kg and the whole {ell} m of rope hangs into the well; the rope has a mass of {lam} kg/m. What force F, applied perpendicular to the end of the crank, raises the bucket at constant speed? (g = 10 m/s²; friction is negligible)",
          "Die Winde eines tiefen Brunnens hat eine {R} m lange Kurbel und eine Trommel mit dem Radius {r} m. Der volle Eimer (Eimer + Wasser) hat eine Masse von {m} kg, und die gesamten {ell} m Seil hängen in den Brunnen; das Seil hat eine Masse von {lam} kg/m. Welche senkrecht am Kurbelende angreifende Kraft F hebt den Eimer mit konstanter Geschwindigkeit? (g = 10 m/s²; Reibung ist vernachlässigbar)")) }),
      cZor({ dec: 0, mn: 400, mx: 4000, nes: "weight", w: 40, h: 36, vars: { m: { values: [200, 300, 400] }, lam: { values: [10, 15, 20] }, ell: { values: [8, 10, 12, 15] }, R: { values: [0.8, 1, 1.2] }, r: { values: [0.2, 0.25, 0.3] } },
        text: X((w) => w("Bir teknenin demir çıkrığında kol {R} m, zincir tamburunun yarıçapı {r} m'dir. {m} kg kütleli demir yerinden kalkarken denize {ell} m'lik zincir sarkmaktadır; zincirin kütlesi {lam} kg/m'dir. Kolun ucuna dik uygulanan ve demiri sabit hızla çeken kuvvet F kaç N'dur? (g = 10 m/s²; sürtünme ve suyun kaldırma kuvveti önemsizdir)",
          "On a boat's anchor windlass the crank is {R} m long and the chain drum has a radius of {r} m. As the {m} kg anchor leaves the bottom, {ell} m of chain hangs into the sea; the chain has a mass of {lam} kg/m. What force F, applied perpendicular to the end of the crank, pulls the anchor up at constant speed? (g = 10 m/s²; friction and buoyancy are negligible)",
          "Bei der Ankerwinde eines Bootes ist die Kurbel {R} m lang, die Kettentrommel hat den Radius {r} m. Wenn der {m} kg schwere Anker vom Grund abhebt, hängen {ell} m Kette ins Meer; die Kette hat eine Masse von {lam} kg/m. Welche senkrecht am Kurbelende angreifende Kraft F zieht den Anker mit konstanter Geschwindigkeit hoch? (g = 10 m/s²; Reibung und Auftrieb sind vernachlässigbar)")) }),
      cZor({ dec: 1, mn: 30, mx: 250, nes: "basket", w: 36, h: 28, vars: { m: { values: [25, 30, 40, 50] }, lam: { values: [0.2, 0.3, 0.5] }, ell: { values: [6, 8, 10] }, R: { values: [0.4, 0.5, 0.6] }, r: { values: [0.1, 0.12, 0.15] } },
        text: X((w) => w("Bir inşaatta harç çıkrığının kolu {R} m, tambur yarıçapı {r} m'dir. Harç dolu sepetin (sepet + harç) kütlesi {m} kg olup {ell} m'lik halatın tamamı sarkmaktadır; halatın kütlesi {lam} kg/m'dir. Sepeti sabit hızla yükselten ve kolun ucuna dik uygulanan kuvvet F kaç N'dur? (g = 10 m/s²; sürtünme önemsizdir)",
          "The crank of a mortar hoist on a building site is {R} m long and its drum has a radius of {r} m. The basket full of mortar (basket + mortar) has a mass of {m} kg and the whole {ell} m of rope hangs down; the rope has a mass of {lam} kg/m. What force F, applied perpendicular to the end of the crank, raises the basket at constant speed? (g = 10 m/s²; friction is negligible)",
          "Die Kurbel einer Mörtelwinde auf einer Baustelle ist {R} m lang, ihre Trommel hat den Radius {r} m. Der mit Mörtel gefüllte Korb (Korb + Mörtel) hat eine Masse von {m} kg, und das gesamte {ell} m lange Seil hängt herab; das Seil hat eine Masse von {lam} kg/m. Welche senkrecht am Kurbelende angreifende Kraft F hebt den Korb mit konstanter Geschwindigkeit? (g = 10 m/s²; Reibung ist vernachlässigbar)")) }),
      cM({ mn: 20, mx: 200, nes: "bag", w: 40, h: 34, vars: { m: { values: [60, 80, 100, 120] }, lam: { values: [0.4, 0.5, 0.8] }, ell: { values: [10, 15, 20] }, R: { values: [0.5, 0.6, 0.8] }, r: { values: [0.12, 0.15, 0.2] }, F: "(m + lam * ell) * 10 * r / R" },
        text: X((w) => w("Bir depodaki çıkrığın kolu {R} m, tambur yarıçapı {r} m'dir. Yük ve ipin ucundaki çuval, {ell} m'si sarkan {lam} kg/m kütleli ip ile sabit hızla yükseltilirken kolun ucuna dik uygulanan kuvvet {F} N olarak ölçülüyor. Çuvalın kütlesi kaç kg'dır? (g = 10 m/s²; sürtünme önemsizdir)",
          "The windlass in a warehouse has a crank {R} m long and a drum of radius {r} m. A sack hangs on a rope of {lam} kg/m, of which {ell} m hangs freely; while the sack is raised at constant speed, the force applied perpendicular to the end of the crank is measured as {F} N. What is the mass of the sack, in kg? (g = 10 m/s²; friction is negligible)",
          "Die Winde in einem Lager hat eine {R} m lange Kurbel und eine Trommel mit dem Radius {r} m. Ein Sack hängt an einem Seil von {lam} kg/m, von dem {ell} m frei hängen; während der Sack mit konstanter Geschwindigkeit gehoben wird, misst man die senkrecht am Kurbelende angreifende Kraft zu {F} N. Welche Masse hat der Sack, in kg? (g = 10 m/s²; Reibung ist vernachlässigbar)")) }),
      cM({ mn: 80, mx: 400, nes: "crate", w: 36, h: 30, vars: { m: { values: [100, 150, 200, 250] }, lam: { values: [8, 10, 12] }, ell: { values: [6, 8, 10] }, R: { values: [0.8, 1, 1.2] }, r: { values: [0.1, 0.12, 0.15] }, F: "(m + lam * ell) * 10 * r / R" },
        text: X((w) => w("Bir limandaki çıkrığın kolu {R} m, zincir tamburunun yarıçapı {r} m'dir. Kasa, {lam} kg/m kütleli zincirin {ell} m'si sarkacak biçimde sabit hızla çekilirken kolun ucuna dik uygulanan kuvvet {F} N olarak ölçülüyor. Kasanın kütlesi kaç kg'dır? (g = 10 m/s²; sürtünme önemsizdir)",
          "The windlass at a harbour has a crank {R} m long and a chain drum of radius {r} m. While the crate is hauled up at constant speed with {ell} m of chain (mass {lam} kg/m) hanging, the force applied perpendicular to the end of the crank is measured as {F} N. What is the mass of the crate, in kg? (g = 10 m/s²; friction is negligible)",
          "Die Winde in einem Hafen hat eine {R} m lange Kurbel und eine Kettentrommel mit dem Radius {r} m. Während die Kiste mit konstanter Geschwindigkeit hochgezogen wird und {ell} m Kette (Masse {lam} kg/m) hängen, misst man die senkrecht am Kurbelende angreifende Kraft zu {F} N. Welche Masse hat die Kiste, in kg? (g = 10 m/s²; Reibung ist vernachlässigbar)")) }),
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
