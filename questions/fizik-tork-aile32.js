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
  const tasmaFig = (mod, sup, yuk, etYuk, solYuk) => (v, f) => {
    const s = f.svg(340, 196), zr = mod === "zor", ks = (zr ? 238 : 262) / v.L, x0 = zr ? 48 : 24, y = 80, th = 8;
    const sol = (mod === "orta" ? v.L - v.s : v.a) * ks, sag = v.L * ks - sol, cx = x0 + sol, yb = y + th / 2, yg = yb + 46;
    if (sup === "kat") s.add(f.rect(x0 - 6, yb, sol + 6, 7, "obj", 1), f.rect(x0 + 2, yb + 7, 8, yg - yb - 7, "obj", 1), f.rect(cx - 14, yb + 7, 8, yg - yb - 7, "obj", 1), f.ground(x0 - 22, cx + 14, yg));
    else if (sup === "blok") s.add(f.rect(x0 - 6, yb, sol + 6, yg - yb, "obj", 1), f.ground(x0 - 22, cx + 14, yg));
    else s.add(f.rect(x0 - 6, yb, sol + 6, 6, "obj", 1), f.line(x0 + 4, yb + 6, x0 + 4, yg), f.line(cx - 8, yb + 6, cx - 8, yg), f.ground(x0 - 22, cx + 14, yg));
    const yukler = [], oklar = [];
    if (mod === "orta") yukler.push({ a: sag - (yuk === "kisi" ? 8 : 12), tur: yuk, et: etYuk(v, f) });
    else {
      yukler.push({ a: -sol, tur: solYuk || "kutu", et: "m₁ = " + f.n(v.m1) + " kg", w: 86 });
    }
    s.add(f.kaldirac({ cx, y, sol, sag, th, dayanak: "yok", yukler, kol: [{ a: mod === "orta" ? sag : -sol, et: (mod === "orta" ? "s = " : "a = ") + f.n(mod === "orta" ? v.s : v.a) + " m" }] }));
    if (mod === "zor") {
      s.add(f.kisi(cx + 4, y - th / 2, 44, 1), f.text(cx - 6, y - 62, "m₂ = " + f.n(v.m2) + " kg", { halo: true }));
      s.add(f.arrow(cx + 26, y - 24, cx + 26 + Math.min(70, sag - 40), y - 24, "acc"), f.text(cx + 26 + Math.min(70, sag - 40) / 2, y - 36, "y = ?", { cls: "b", halo: true }));
    }
    s.add(f.text(8, 188, "L = " + f.n(v.L) + " m  ·  M = " + f.n(v.M) + " kg", { a: "start", halo: true }));
    return s;
  };
  const tOrta = (o) => ({ vars: o.vars, where: [ex("M * (L / 2 - s) / s", o.dec), "L / 2 > s", "M * (L / 2 - s) / s >= " + o.mn, "M * (L / 2 - s) / s <= " + o.mx], unit: "kg", decimals: o.dec, figure: tasmaFig("orta", o.sup, o.yuk, (v, f) => "m = ?"), text: o.text });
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
      tOrta({ dec: 1, mn: 40, mx: 130, sup: "blok", yuk: "kisi", vars: { L: { values: [4, 5, 6] }, M: { values: [60, 80, 100] }, s: { values: [1, 1.5, 2, 2.5, 3] } },
        text: X((w) => w("Bir uçurumun kayalık kenarından, {L} m uzunluğunda ve {M} kg kütleli homojen bir ağaç gövdesi {s} m dışarı sarkıtılmış. Gövdenin ucuna yürüyen bir kaya tırmanıcısı tam devrilme anında gövdeyi dengede tutuyor. Tırmanıcının kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform tree trunk of length {L} m and mass {M} kg is pushed {s} m out over the rocky edge of a cliff. A climber walks to its tip and just balances the trunk at the point of tipping. What is the climber's mass? (g = 10 m/s²)",
          "Ein homogener Baumstamm der Länge {L} m und der Masse {M} kg ragt {s} m über die felsige Kante einer Klippe hinaus. Ein Kletterer geht bis zur Spitze und hält den Stamm genau am Kipppunkt im Gleichgewicht. Welche Masse hat der Kletterer? (g = 10 m/s²)")) }),
      tOrta({ dec: 0, mn: 50, mx: 600, sup: "blok", yuk: "asili", vars: { L: { values: [6, 8] }, M: { values: [200, 300, 400] }, s: { values: [2, 2.5, 3] } },
        text: X((w) => w("Yarım kalmış bir yapının kenarından {s} m dışarı uzanan, {L} m uzunluğunda ve {M} kg kütleli homojen çelik profil, ucuna asılan beton kovasıyla devrilme sınırındadır. Kovanın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A uniform steel beam of length {L} m and mass {M} kg projects {s} m out from the edge of an unfinished structure. With a concrete bucket hung from its end it is at the limit of tipping. What is the mass of the bucket? (g = 10 m/s²)",
          "Ein homogener Stahlträger der Länge {L} m und der Masse {M} kg ragt {s} m über die Kante eines Rohbaus hinaus. Mit einem am Ende hängenden Betonkübel steht er an der Kippgrenze. Welche Masse hat der Kübel? (g = 10 m/s²)")) }),
    ],
  });

  const ZY = "(m1 * a + M * (a - L / 2)) / m2";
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
      tZor({ dec: 2, sup: "masa", solYuk: "top", vars: { L: { values: [2, 3] }, M: { values: [12, 15, 20] }, a: { values: [0.5, 0.8, 1] }, m1: { values: [20, 30, 40, 50] }, m2: { values: [20, 25, 40] } },
        text: X((w) => w("{L} m uzunluğunda, {M} kg kütleli homojen bir tahtanın {a} m'si ayaklı bir masanın üzerinde, kalanı dışarıda duruyor; masadaki ucuna {m1} kg'lık bir kutu konmuş. {m2} kg kütleli bir çocuk masa kenarından başlayıp tahtanın dışarıdaki kısmında yürüyor. Tahta devrilmeden çocuk kenardan en fazla kaç m ileri gidebilir? (g = 10 m/s²)",
          "{a} m of a uniform board of length {L} m and mass {M} kg lies on a table and the rest overhangs; a {m1} kg box sits on the table end. A child of mass {m2} kg walks from the table edge along the overhanging part. How far beyond the edge can the child go before the board tips? (g = 10 m/s²)",
          "Ein homogenes Brett der Länge {L} m und der Masse {M} kg liegt mit {a} m auf einem Tisch, der Rest ragt hinaus; am Ende auf dem Tisch steht eine Kiste von {m1} kg. Ein Kind der Masse {m2} kg geht von der Tischkante aus auf dem überstehenden Teil nach außen. Wie weit darf es über die Kante hinaus, bevor das Brett kippt? (g = 10 m/s²)")) }),
      tZor({ dec: 2, sup: "blok", solYuk: "top", vars: { L: { values: [6, 8] }, M: { values: [100, 150, 200] }, a: { values: [2, 2.5, 3] }, m1: { values: [200, 300, 400] }, m2: { values: [60, 80, 100] } },
        text: X((w) => w("Bir kayalık kenarına, {L} m uzunluğunda ve {M} kg kütleli homojen bir kütük köprü olarak yerleştirilmiş; {a} m'si kayada, kalanı boşluğa uzanıyor ve kayadaki ucuna {m1} kg'lık bir taş bağlanmış. {m2} kg kütleli bir yürüyüşçü kenardan başlayıp kütüğün boşluktaki kısmında ilerliyor. Kütük devrilmeden yürüyüşçü kenardan en fazla kaç m ileri gidebilir? (g = 10 m/s²)",
          "A uniform log of length {L} m and mass {M} kg is laid as a bridge at the edge of a rock ledge: {a} m of it is on the rock, the rest reaches over the gap, and a {m1} kg stone is tied to the rock end. A hiker of mass {m2} kg walks from the edge along the part over the gap. How far beyond the edge can the hiker go before the log tips? (g = 10 m/s²)",
          "Ein homogener Baumstamm der Länge {L} m und der Masse {M} kg liegt als Brücke an einer Felskante: {a} m liegen auf dem Fels, der Rest ragt über die Lücke, am Ende auf dem Fels ist ein Stein von {m1} kg festgebunden. Ein Wanderer der Masse {m2} kg geht von der Kante aus auf dem Teil über der Lücke nach außen. Wie weit darf er über die Kante hinaus, bevor der Stamm kippt? (g = 10 m/s²)")) }),
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
