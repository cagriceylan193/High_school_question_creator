// MATEMATİK · 10. sınıf: dik üçgende trigonometri (açık uçlu ve kolay) ve grafikten fonksiyon okuma (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-trig-fonksiyon-acik.js açıları ve noktaları koordinatla ölçer.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = 36, y0 = 24, w = o.w || 248, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 61 }, (_, i) => { const x = a + ((b - a) * i) / 60; return [X(x), Y(fn(x))]; }), cls || "ln thick");
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 4, bos ? "obj" : "dot"));
  const sec = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (t1, truth1, t2, truth2, t3, truth3) => [{ text: t1, truth: truth1 }, { text: t2, truth: truth2 }, { text: t3, truth: truth3 }];
  // açık uçlu bölümler
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // açı yayı: köşe (x,y), iki yön noktası
  const yay = (f, s, x, y, p, q, r, ad) => {
    let a = Math.atan2(p[1] - y, p[0] - x), b = Math.atan2(q[1] - y, q[0] - x);
    let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const P = (t, k) => [x + k * Math.cos(t), y + k * Math.sin(t)];
    s.add(f.polyline(Array.from({ length: 13 }, (_, i) => P(a + (d * i) / 12, r)), "thin"));
    if (ad) { const [tx, ty] = P(a + d / 2, r + 10); s.add(et(f, tx, ty, ad, { size: 11 })); }
  };
  const dik = (f, s, x, y, dx, dy) => s.add(f.polyline([[x + dx * 9, y], [x + dx * 9, y + dy * 9], [x, y + dy * 9]], "thin"));
  const TRI = (t, a, b, c) => `pick(${t}, ${a}, ${b}, ${c})`;

  // ---------- 1) Açık uçlu: dik üçgende trigonometri ----------
  const AC = [
    // --- yükleme rampası ---
    {
      vars: { t: { min: 1, max: 3 }, k: { min: 1, max: 5 }, g: { values: [10, 12, 15] }, a: "pick(t, 5, 8, 7)", b: "pick(t, 12, 15, 24)", c: "pick(t, 13, 17, 25)" },
      where: [],
      text: gir("Bir deponun yükleme rampasının yüksekliği {=a*k} dm, yerde kapladığı yatay uzaklık {=b*k} dm'dir. Rampanın yerle yaptığı açı α, genişliği {g} dm'dir (şekil).",
        "A loading ramp at a warehouse rises {=a*k} dm and covers {=b*k} dm horizontally. It makes the angle α with the ground and is {g} dm wide.",
        "Eine Laderampe an einem Lager ist {=a*k} dm hoch und überbrückt waagerecht {=b*k} dm. Sie bildet mit dem Boden den Winkel α und ist {g} dm breit."),
      figure: (v, f) => {
        const s = f.svg(320, 150), q = 230 / v.b, H = v.a * q, W = 230, x0 = 30, y0 = 118;
        const Hs = H, P = [[x0, y0], [x0 + W, y0], [x0 + W, y0 - Hs]];
        s.add(f.ground(14, 306, y0), f.poly(P, "liq"), f.polyline([...P, P[0]], "ln"));
        dik(f, s, x0 + W, y0, -1, -1); yay(f, s, x0, y0, P[1], P[2], 30, "α");
        s.add(f.dimV(x0 + W + 12, y0 - Hs, y0, v.a * v.k + " dm"), f.dimH(x0, x0 + W, y0 + 18, v.b * v.k + " dm", true));
        return s;
      },
      parts: [
        say(2, "c * k", ["Rampanın eğik yüzünün uzunluğu kaç dm'dir?", "How long is the sloping surface in dm?", "Wie lang ist die schräge Fläche in dm?"], ["√({=a*k}² + {=b*k}²) = {=c*k} dm.", "√({=a*k}² + {=b*k}²) = {=c*k} dm.", "√({=a*k}² + {=b*k}²) = {=c*k} dm."]),
        say(2, "a / c", ["sin α kaçtır? (Kesir olarak yazabilirsiniz.)", "What is sin α? (You may give a fraction.)", "Wie groß ist sin α? (Bruch möglich.)"], ["sin α = karşı / hipotenüs = {=a*k} / {=c*k} = {=a/c:k}.", "sin α = opposite / hypotenuse = {=a*k} / {=c*k} = {=a/c:k}.", "sin α = Gegenkathete / Hypotenuse = {=a*k} / {=c*k} = {=a/c:k}."], { kesir: true }),
        say(2, "100 * a / b", ["Rampanın eğimi yüzde kaçtır? (Eğim = 100 · tan α; kesir olarak yazabilirsiniz.)", "What is the slope in percent? (slope = 100 · tan α; a fraction is allowed.)", "Wie groß ist die Steigung in Prozent? (Steigung = 100 · tan α; Bruch möglich.)"], ["100 · {=a*k} / {=b*k} = {=100*a/b:k}.", "100 · {=a*k} / {=b*k} = {=100*a/b:k}.", "100 · {=a*k} / {=b*k} = {=100*a/b:k}."], { kesir: true }),
        say(2, "c * k * g", ["Eğik yüzün tamamı kaymaz kaplama ile kaplanacaktır. Kaç dm² kaplama gerekir?", "The whole sloping surface gets a non-slip coating. How many dm² are needed?", "Die ganze schräge Fläche wird rutschfest beschichtet. Wie viele dm² sind nötig?"], ["{=c*k} · {g} = {=c*k*g} dm².", "{=c*k} · {g} = {=c*k*g} dm².", "{=c*k} · {g} = {=c*k*g} dm²."]),
        yazi(["Yükseklik aynı kalmak koşuluyla rampanın daha az dik olması isteniyor. Yatay uzaklık ve rampa uzunluğu nasıl değişmelidir? tan α ile gerekçelendiriniz.", "The ramp should be less steep with the same height. How must the horizontal distance and the ramp length change? Justify with tan α.", "Die Rampe soll bei gleicher Höhe flacher werden. Wie müssen waagerechte Strecke und Rampenlänge sich ändern? Begründe mit tan α."],
          ["Açı küçülünce tan α küçülür. tan α = yükseklik / yatay uzaklık olduğundan yükseklik sabitken yatay uzaklık artmalıdır; Pisagor bağıntısına göre rampa da uzar. Yani rampa daha uzun yer kaplar.", "A smaller angle means a smaller tan α. Since tan α = height / horizontal distance, with fixed height the horizontal distance must grow, and by Pythagoras the ramp gets longer too. It takes more space.", "Ein kleinerer Winkel bedeutet kleineres tan α. Wegen tan α = Höhe / waagerechte Strecke muss diese bei fester Höhe wachsen; nach Pythagoras wird auch die Rampe länger. Sie braucht mehr Platz."],
          [["Açı küçülünce tan α küçülür der.", "States that a smaller angle gives a smaller tan α.", "Sagt, kleinerer Winkel, kleineres tan α."], ["Yatay uzaklığın artması gerektiğini belirtir.", "States the horizontal distance must grow.", "Nennt die wachsende waagerechte Strecke."], ["Rampa uzunluğunun da arttığını belirtir.", "States the ramp gets longer.", "Nennt die längere Rampe."]]),
      ],
    },
    // --- bayrak direği telleri ---
    {
      vars: { k: { min: 1, max: 5 }, fz: { values: [20, 25, 30, 35, 40, 45] } },
      where: [],
      text: gir("Bir bayrak direği, aynı noktasına bağlanan iki telle iki yanından sabitleniyor. Birinci tel {=8*k} m uzunluğundadır ve yerle 30° açı yapar. İkinci telin yerle yaptığı açı β için sin β = 4/5'tir (şekil).",
        "A flagpole is held on both sides by two wires fixed at the same point of the pole. The first wire is {=8*k} m long and makes 30° with the ground. For the angle β of the second wire with the ground, sin β = 4/5.",
        "Ein Fahnenmast wird von zwei Seilen gehalten, die am selben Punkt befestigt sind. Das erste Seil ist {=8*k} m lang und bildet 30° mit dem Boden. Für den Winkel β des zweiten Seils gilt sin β = 4/5."),
      figure: (v, f) => {
        const s = f.svg(320, 160), h = 80, T = [150, 48], A = [150 - h * Math.sqrt(3), 128], B = [150 + h * 0.75, 128];
        s.add(f.ground(4, 312, 128), f.line(150, 128, 150, 28, "ln thick"), f.poly([[150, 28], [178, 36], [150, 44]], "liq2"), f.line(T[0], T[1], A[0], A[1], "ln"), f.line(T[0], T[1], B[0], B[1], "ln"));
        dik(f, s, 150, 128, -1, -1); yay(f, s, A[0], A[1], [150, 128], T, 30, "30°"); yay(f, s, B[0], B[1], [150, 128], T, 18, "β");
        s.add(et(f, (T[0] + A[0]) / 2 - 8, (T[1] + A[1]) / 2 - 10, 8 * v.k + " m", { size: 11 }));
        return s;
      },
      parts: [
        say(2, "4 * k", ["Tellerin bağlandığı nokta yerden kaç m yüksektedir?", "How high above the ground are the wires fixed (in m)?", "In welcher Höhe sind die Seile befestigt (in m)?"], ["30° karşısındaki kenar hipotenüsün yarısıdır: {=8*k} / 2 = {=4*k} m.", "The side opposite 30° is half the hypotenuse: {=8*k} / 2 = {=4*k} m.", "Die Gegenkathete zu 30° ist halb so lang wie die Hypotenuse: {=8*k} / 2 = {=4*k} m."]),
        say(2, "5 * k", ["İkinci telin uzunluğu kaç m'dir?", "How long is the second wire in m?", "Wie lang ist das zweite Seil in m?"], ["sin β = {=4*k} / tel = 4/5: tel = {=5*k} m.", "sin β = {=4*k} / wire = 4/5: wire = {=5*k} m.", "sin β = {=4*k} / Seil = 4/5: Seil = {=5*k} m."]),
        say(2, "3 * k", ["İkinci telin yere bağlandığı nokta direğin dibinden kaç m uzaktadır?", "How far from the foot of the pole is the second wire anchored (in m)?", "Wie weit vom Mastfuß ist das zweite Seil verankert (in m)?"], ["√({=5*k}² − {=4*k}²) = {=3*k} m.", "√({=5*k}² − {=4*k}²) = {=3*k} m.", "√({=5*k}² − {=4*k}²) = {=3*k} m."]),
        say(2, "13 * k * fz", ["Telin metresi {fz} TL ise iki tel için toplam kaç TL ödenir?", "Wire costs {fz} TL per metre. What do both wires cost in TL?", "Ein Meter Seil kostet {fz} TL. Was kosten beide Seile in TL?"], ["({=8*k} + {=5*k}) · {fz} = {=13*k*fz} TL.", "({=8*k} + {=5*k}) · {fz} = {=13*k*fz} TL.", "({=8*k} + {=5*k}) · {fz} = {=13*k*fz} TL."]),
        yazi(["Aynı yüksekliğe bağlanan iki telden yerle daha küçük açı yapanın neden daha uzun olduğunu sinüs oranıyla açıklayınız.", "Explain with the sine ratio why, for the same height, the wire with the smaller angle is longer.", "Erkläre mit dem Sinus, warum bei gleicher Höhe das Seil mit dem kleineren Winkel länger ist."],
          ["Tel uzunluğu = yükseklik / sin(açı) olur. 30° için sin = 1/2, β için sin = 4/5'tir; 1/2 daha küçük olduğundan aynı yükseklik daha küçük sayıya bölünür ve birinci tel daha uzun çıkar.", "Wire length = height / sin(angle). For 30° the sine is 1/2, for β it is 4/5; since 1/2 is smaller, the same height is divided by a smaller number, so the first wire is longer.", "Seillänge = Höhe / sin(Winkel). Für 30° ist der Sinus 1/2, für β 4/5; da 1/2 kleiner ist, teilt man die gleiche Höhe durch eine kleinere Zahl, das erste Seil ist länger."],
          [["Uzunluk = yükseklik / sin bağıntısını kurar.", "Writes length = height / sine.", "Stellt Länge = Höhe / Sinus auf."], ["İki sinüs değerini karşılaştırır.", "Compares the two sine values.", "Vergleicht die beiden Sinuswerte."], ["Küçük sinüsün daha uzun tel verdiğini sonuçlandırır.", "Concludes smaller sine gives longer wire.", "Folgert: kleinerer Sinus, längeres Seil."]]),
      ],
    },
    // --- beşik çatı ---
    {
      vars: { k: { min: 1, max: 3 }, boy: { min: 10, max: 18 }, fz: { values: [150, 200, 250] } },
      where: [],
      text: gir("Genişliği {=8*k} m olan bir binanın simetrik beşik çatısında her iki eğik yüzün yatayla yaptığı açı α ve tan α = 3/4'tür (şekil). Çatının boyu {boy} m'dir.",
        "A building {=8*k} m wide has a symmetrical gable roof; both slopes make the angle α with the horizontal, where tan α = 3/4. The roof is {boy} m long.",
        "Ein {=8*k} m breites Gebäude hat ein symmetrisches Satteldach; beide Dachflächen bilden mit der Waagerechten den Winkel α mit tan α = 3/4. Das Dach ist {boy} m lang."),
      figure: (v, f) => {
        const s = f.svg(320, 160);
        s.add(f.rect(70, 92, 180, 50, "liq"), f.rect(70, 92, 180, 50, "ln"), f.poly([[70, 92], [250, 92], [160, 24.5]], "liq2"), f.polyline([[70, 92], [160, 24.5], [250, 92]], "ln thick"), f.line(160, 24.5, 160, 92, "dash"), f.ground(40, 280, 142));
        dik(f, s, 160, 92, -1, -1); yay(f, s, 70, 92, [160, 92], [160, 24.5], 30, "α"); yay(f, s, 250, 92, [160, 92], [160, 24.5], 30, "α");
        s.add(f.dimH(70, 250, 108, 8 * v.k + " m", true));
        return s;
      },
      parts: [
        say(2, "3 * k", ["Çatının tepesi duvar üstünden kaç m yüksektedir?", "How high is the ridge above the top of the walls (in m)?", "Wie hoch liegt der First über den Mauern (in m)?"], ["Yarı genişlik {=4*k} m; yükseklik = {=4*k} · 3/4 = {=3*k} m.", "Half width {=4*k} m; height = {=4*k} · 3/4 = {=3*k} m.", "Halbe Breite {=4*k} m; Höhe = {=4*k} · 3/4 = {=3*k} m."]),
        say(2, "5 * k", ["Bir eğik yüzün eğim doğrultusundaki uzunluğu kaç m'dir?", "What is the length of one slope from wall to ridge (in m)?", "Wie lang ist eine Dachschräge von der Mauer zum First (in m)?"], ["√({=4*k}² + {=3*k}²) = {=5*k} m.", "√({=4*k}² + {=3*k}²) = {=5*k} m.", "√({=4*k}² + {=3*k}²) = {=5*k} m."]),
        say(2, "10 * k * boy", ["İki eğik yüzün toplam alanı kaç m²'dir?", "What is the total area of both slopes in m²?", "Wie groß ist die Gesamtfläche beider Dachflächen in m²?"], ["2 · {=5*k} · {boy} = {=10*k*boy} m².", "2 · {=5*k} · {boy} = {=10*k*boy} m².", "2 · {=5*k} · {boy} = {=10*k*boy} m²."]),
        say(2, "10 * k * boy * fz", ["Kaplamanın m²'si {fz} TL ise çatı kaplaması kaç TL tutar?", "The covering costs {fz} TL per m². What is the total cost in TL?", "Die Eindeckung kostet {fz} TL pro m². Was kostet sie insgesamt in TL?"], ["{=10*k*boy} · {fz} = {=10*k*boy*fz} TL.", "{=10*k*boy} · {fz} = {=10*k*boy*fz} TL.", "{=10*k*boy} · {fz} = {=10*k*boy*fz} TL."]),
        yazi(["α yerine 45° seçilseydi aynı bina için çatı kaplaması alanı artar mıydı, azalır mıydı? Gerekçenizi yazınız.", "If 45° were chosen instead of α, would the covering area for the same building increase or decrease? Justify.", "Würde bei 45° statt α die Dachfläche desselben Gebäudes größer oder kleiner? Begründe."],
          ["Artar. 45° için eğik yüzün uzunluğu {=4*k} · √2 m olur; bu {=5*k} m'den büyüktür (√2 ≈ 1,41 ve 4 · 1,41 &gt; 5). Yatay genişlik aynı kalırken açı büyüyünce eğik kenar uzar.", "It increases. With 45° one slope is {=4*k} · √2 m long, which exceeds {=5*k} m (√2 ≈ 1.41 and 4 · 1.41 &gt; 5). With the same width, a larger angle gives a longer slope.", "Sie wird größer. Bei 45° ist eine Schräge {=4*k} · √2 m lang, also mehr als {=5*k} m (√2 ≈ 1,41 und 4 · 1,41 &gt; 5). Bei gleicher Breite ergibt ein größerer Winkel eine längere Schräge."],
          [["Alanın artacağını söyler.", "States the area increases.", "Sagt, die Fläche wächst."], ["45° için eğik uzunluğu {=4*k}√2 olarak bulur.", "Finds the slope {=4*k}√2 for 45°.", "Findet die Schräge {=4*k}√2."], ["{=5*k} ile karşılaştırır.", "Compares it with {=5*k}.", "Vergleicht mit {=5*k}."]]),
      ],
    },
    // --- alçalan uçak ---
    {
      vars: { n: { values: [16, 20, 24] }, h: { values: [720, 900, 1080, 1440, 1800] }, v: { values: [80, 90, 100] } },
      where: [],
      text: gir("Bir uçak {h} m yükseklikteyken sabit bir açıyla alçalmaya başlıyor ve piste doğrusal bir yoldan iniyor. Alçalma açısı α için tan α = 1/{n} eşitliği sağlanır (şekil). Uçağın yatay hızı saniyede {v} m'dir.",
        "An aircraft at a height of {h} m starts descending at a constant angle and lands along a straight path. For the angle of descent α, tan α = 1/{n}. Its horizontal speed is {v} m per second.",
        "Ein Flugzeug beginnt in {h} m Höhe mit konstantem Winkel zu sinken und landet auf gerader Bahn. Für den Sinkwinkel α gilt tan α = 1/{n}. Die waagerechte Geschwindigkeit ist {v} m je Sekunde."),
      figure: (v, f) => {
        const s = f.svg(320, 140), A = [34, 36], P = [276, 110];
        s.add(f.ground(16, 306, 110), f.line(A[0], A[1], P[0], P[1], "dash"), f.line(A[0], A[1], A[0], 110, "thin"));
        s.add(f.poly([[A[0] - 16, A[1] - 6], [A[0] + 18, A[1] + 3], [A[0] - 14, A[1] + 5]], "liq2"), f.rect(P[0], 110, 24, 6, "obj"));
        dik(f, s, A[0], 110, 1, -1); yay(f, s, P[0], P[1], [A[0], 110], A, 46, "α");
        s.add(f.dimV(16, A[1], 110, "", true), et(f, 40, 76, v.h + " m", { a: "start", size: 11 }), f.text(276, 128, L(f, "pist", "runway", "Piste"), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "n * h", ["Uçak piste inene kadar yatayda kaç m yol alır?", "How far does the aircraft travel horizontally until touchdown (in m)?", "Wie weit fliegt das Flugzeug waagerecht bis zum Aufsetzen (in m)?"], ["tan α = {h} / yatay = 1/{n}: yatay = {=n*h} m.", "tan α = {h} / horizontal = 1/{n}: horizontal = {=n*h} m.", "tan α = {h} / waagerecht = 1/{n}: waagerecht = {=n*h} m."]),
        say(2, "n * h / v", ["İniş kaç saniye sürer? (Kesir olarak yazabilirsiniz.)", "How many seconds does the descent take? (A fraction is allowed.)", "Wie viele Sekunden dauert der Sinkflug? (Bruch möglich.)"], ["{=n*h} / {v} = {=n*h/v:k} s.", "{=n*h} / {v} = {=n*h/v:k} s.", "{=n*h} / {v} = {=n*h/v:k} s."], { kesir: true }),
        say(2, "v / n", ["Uçak saniyede kaç m alçalır? (Kesir olarak yazabilirsiniz.)", "How many metres does the aircraft sink per second? (A fraction is allowed.)", "Wie viele Meter sinkt das Flugzeug je Sekunde? (Bruch möglich.)"], ["Alçalma / yatay = 1/{n}: {v} / {n} = {=v/n:k} m.", "Sink / horizontal = 1/{n}: {v} / {n} = {=v/n:k} m.", "Sinken / waagerecht = 1/{n}: {v} / {n} = {=v/n:k} m."], { kesir: true }),
        say(2, "n * h / 4", ["Uçak başlangıç yüksekliğinin dörtte üçünü indiğinde piste yatay uzaklığı kaç m kalır?", "When the aircraft has lost three quarters of its height, how far (horizontally, in m) is it from the runway?", "Wenn das Flugzeug drei Viertel der Höhe verloren hat, wie weit (waagerecht, in m) ist es noch von der Piste entfernt?"], ["Kalan yükseklik {=h/4} m; yatay = {n} · {=h/4} = {=n*h/4} m.", "Remaining height {=h/4} m; horizontal = {n} · {=h/4} = {=n*h/4} m.", "Resthöhe {=h/4} m; waagerecht = {n} · {=h/4} = {=n*h/4} m."]),
        yazi(["Pilot aynı yükseklikten daha büyük bir alçalma açısıyla inseydi yatay yol ve iniş süresi nasıl değişirdi? tan oranıyla açıklayınız.", "If the pilot descended from the same height at a larger angle, how would the horizontal distance and time change? Explain with tan.", "Würde man aus gleicher Höhe steiler sinken, wie änderten sich Strecke und Zeit? Erkläre mit dem Tangens."],
          ["Açı büyüyünce tan α büyür; yükseklik sabit olduğundan yatay yol = yükseklik / tan α kısalır. Yatay hız aynıysa iniş süresi de kısalır.", "A larger angle means a larger tan α; with fixed height the horizontal distance = height / tan α becomes shorter. With the same horizontal speed, the time is shorter too.", "Ein größerer Winkel ergibt größeres tan α; bei fester Höhe wird die waagerechte Strecke = Höhe / tan α kürzer. Bei gleicher Geschwindigkeit auch die Zeit."],
          [["tan α değerinin büyüdüğünü belirtir.", "States tan α increases.", "Nennt das größere tan α."], ["Yatay yolun kısaldığını yazar.", "States the distance gets shorter.", "Nennt die kürzere Strecke."], ["Sürenin de kısaldığını belirtir.", "States the time gets shorter.", "Nennt die kürzere Zeit."]]),
      ],
    },
    // --- merdiven güvenliği ---
    {
      vars: { k: { min: 1, max: 4 }, fz: { values: [40, 50, 60, 70, 80, 90, 100] } },
      where: [],
      text: gir("Uzunluğu {=25*k} dm olan bir merdiven düşey bir duvara yaslanıyor. Merdivenin yerle yaptığı açı α için cos α = 7/25'tir (şekil). Güvenlik kuralına göre merdivenin ayağının duvara uzaklığı, duvarda ulaştığı yüksekliğin dörtte biri olmalıdır.",
        "A ladder {=25*k} dm long leans against a vertical wall. For its angle α with the ground, cos α = 7/25. A safety rule says the foot of the ladder should be a quarter of the reached height away from the wall.",
        "Eine {=25*k} dm lange Leiter lehnt an einer senkrechten Wand. Für ihren Winkel α mit dem Boden gilt cos α = 7/25. Nach einer Sicherheitsregel soll der Fuß ein Viertel der erreichten Höhe von der Wand entfernt stehen."),
      figure: (v, f) => {
        const s = f.svg(320, 196), x = 210, y = 176, h = 150, w = 44, A = [x - w, y], B = [x, y - h];
        s.add(f.rect(x, 12, 14, 164, "liq"), f.rect(x, 12, 14, 164, "ln"), f.ground(60, 260, y), f.line(A[0], A[1], B[0], B[1], "ln thick"), f.line(A[0] + 12, A[1], B[0], B[1] + 41, "thin"));
        for (let i = 1; i < 9; i++) { const t = i / 9, px = A[0] + t * (B[0] - A[0]), py = A[1] + t * (B[1] - A[1]); s.add(f.line(px - 1, py, px + 9, py, "thin")); }
        dik(f, s, x, y, -1, -1); yay(f, s, A[0], A[1], [x, y], B, 16, "α");
        s.add(et(f, A[0] - 8, (A[1] + B[1]) / 2 + 20, 25 * v.k + " dm", { a: "end", size: 11 }));
        return s;
      },
      parts: [
        say(2, "7 * k", ["Merdivenin ayağı duvara kaç dm uzaktadır?", "How far from the wall is the foot of the ladder (in dm)?", "Wie weit steht der Leiterfuß von der Wand (in dm)?"], ["cos α = uzaklık / {=25*k} = 7/25: uzaklık {=7*k} dm.", "cos α = distance / {=25*k} = 7/25: distance {=7*k} dm.", "cos α = Abstand / {=25*k} = 7/25: Abstand {=7*k} dm."]),
        say(2, "24 * k", ["Merdiven duvarda kaç dm yüksekliğe ulaşır?", "What height on the wall does the ladder reach (in dm)?", "Welche Höhe erreicht die Leiter an der Wand (in dm)?"], ["√({=25*k}² − {=7*k}²) = {=24*k} dm.", "√({=25*k}² − {=7*k}²) = {=24*k} dm.", "√({=25*k}² − {=7*k}²) = {=24*k} dm."]),
        say(2, "k", ["Üst uç aynı yükseklikte kalacak biçimde kurala uyulursa ayak duvara kaç dm daha yaklaşır?", "If the rule is met with the top at the same height, how many dm closer to the wall is the foot?", "Wird die Regel bei gleicher Höhe des oberen Endes eingehalten, um wie viele dm rückt der Fuß näher?"], ["Kural: {=24*k} / 4 = {=6*k} dm. Fark {=7*k} − {=6*k} = {k} dm.", "Rule: {=24*k} / 4 = {=6*k} dm. Difference {=7*k} − {=6*k} = {k} dm.", "Regel: {=24*k} / 4 = {=6*k} dm. Unterschied {=7*k} − {=6*k} = {k} dm."]),
        say(2, "25 * k * fz / 10", ["Merdivenin metresi {fz} TL ise merdiven kaç TL'dir?", "The ladder costs {fz} TL per metre. What is its price in TL?", "Die Leiter kostet {fz} TL pro Meter. Wie teuer ist sie in TL?"], ["{=25*k} dm = {=25*k/10} m; {=25*k/10} · {fz} = {=25*k*fz/10} TL.", "{=25*k} dm = {=25*k/10} m; {=25*k/10} · {fz} = {=25*k*fz/10} TL.", "{=25*k} dm = {=25*k/10} m; {=25*k/10} · {fz} = {=25*k*fz/10} TL."]),
        yazi(["Ayak kurala uygun yere çekildiğinde aynı yüksekliğe ulaşmak için {=25*k} dm'lik merdiven gerekli midir, yoksa fazla mı gelir? Hesaba dayanarak açıklayınız.", "With the foot placed according to the rule, is a {=25*k} dm ladder needed to reach the same height, or is it too long? Explain with a calculation.", "Steht der Fuß regelgemäß, braucht man für dieselbe Höhe eine {=25*k} dm lange Leiter, oder ist sie zu lang? Erkläre rechnerisch."],
          ["Gerekmez: yeni uzunluğun karesi ({=24*k})² + ({=6*k})² = {=612*k*k} olur ve {=625*k*k} sayısından küçüktür. Daha kısa bir merdiven yeter; aynı merdivenle bu konumda daha yükseğe ulaşılır.", "No: the square of the new length is ({=24*k})² + ({=6*k})² = {=612*k*k}, less than {=625*k*k}. A shorter ladder suffices; with the same ladder one reaches higher.", "Nein: Das Quadrat der neuen Länge ist ({=24*k})² + ({=6*k})² = {=612*k*k}, kleiner als {=625*k*k}. Eine kürzere Leiter genügt; mit derselben Leiter kommt man höher."],
          [["({=24*k})² + ({=6*k})² hesabını yapar.", "Computes ({=24*k})² + ({=6*k})².", "Berechnet ({=24*k})² + ({=6*k})²."], ["{=625*k*k} ile karşılaştırır.", "Compares it with {=625*k*k}.", "Vergleicht mit {=625*k*k}."], ["Daha kısa merdivenin yettiğini söyler.", "Concludes a shorter ladder suffices.", "Folgert, dass eine kürzere Leiter genügt."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-trig-kule", topic: "mat-trigonometri", level: 2, type: "yazili", ...AC[0], scenarios: [{}, ...AC.slice(1)] });

  // ---------- 2) Trigonometrik oran (kolay) ----------
  const yanlis = (n) => n;
  const OR = [
    // --- kareli zemin ---
    K({ p: { min: 2, max: 7 }, q: { min: 2, max: 8 }, x: "p / q", d1: "q / p", d2: "p / (p + q)", d3: "q / (p + q)", d4: "p / (q + 1)" }, ["p != q", "5 * p >= 2 * q"],
      T("Birim kareli zeminde verilen dik üçgende α açısı işaretlenmiştir (şekil). tan α kaçtır?", "A right triangle is drawn on a unit grid and angle α is marked. What is tan α?", "Ein rechtwinkliges Dreieck liegt auf einem Einheitsgitter, α ist markiert. Wie groß ist tan α?"),
      L3(["Karşı dik kenar {p} birim, komşu dik kenar {q} birimdir.", "tan α = {p} / {q} = {=p/q:k}."], ["The opposite leg is {p}, the adjacent leg {q} units.", "tan α = {p} / {q} = {=p/q:k}."], ["Gegenkathete {p}, Ankathete {q} Einheiten.", "tan α = {p} / {q} = {=p/q:k}."]),
      { figure: (v, f) => {
        const c = Math.min(26, 250 / v.q, 150 / v.p), x0 = 40, y0 = 14 + v.p * c, s = f.svg(320, v.p * c + 30);
        for (let i = 0; i <= v.q + 1; i++) s.add(f.line(x0 + (i - 1) * c, y0 - v.p * c, x0 + (i - 1) * c, y0, "grid"));
        for (let j = 0; j <= v.p; j++) s.add(f.line(x0 - c, y0 - j * c, x0 + (v.q + 1) * c, y0 - j * c, "grid"));
        const P = [[x0, y0], [x0 + v.q * c, y0], [x0 + v.q * c, y0 - v.p * c]];
        s.add(f.polyline([...P, P[0]], "ln thick"));
        dik(f, s, P[1][0], y0, -1, -1); yay(f, s, x0, y0, P[1], P[2], Math.min(22, c * 1.2), "α");
        return s;
      } }),
    // --- dikdörtgenin köşegeni ---
    K({ a: { min: 5, max: 15 }, b: { min: 2, max: 9 }, x: "a / b", d1: "b / a", d2: "a / (a + b)", d3: "(a + b) / b", d4: "b / (a + b)" }, ["a > b + 1"],
      T("ABCD dikdörtgeninde |AB| = {a} cm, |BC| = {b} cm'dir. [AC] köşegeninin [AB] ile yaptığı açı α ise cot α kaçtır?", "In rectangle ABCD, |AB| = {a} cm and |BC| = {b} cm. The diagonal [AC] makes angle α with [AB]. What is cot α?", "Im Rechteck ABCD ist |AB| = {a} cm und |BC| = {b} cm. Die Diagonale [AC] bildet mit [AB] den Winkel α. Wie groß ist cot α?"),
      L3(["ABC dik üçgeninde α açısına komşu kenar {a}, karşı kenar {b} cm'dir.", "cot α = {a} / {b} = {=a/b:k}."], ["In right triangle ABC the adjacent side of α is {a} cm, the opposite {b} cm.", "cot α = {a} / {b} = {=a/b:k}."], ["Im Dreieck ABC ist die Ankathete zu α {a} cm, die Gegenkathete {b} cm.", "cot α = {a} / {b} = {=a/b:k}."]),
      { figure: (v, f) => {
        const k = Math.min(230 / v.a, 130 / v.b), W = v.a * k, H = v.b * k, x = 160 - W / 2, y = 30, s = f.svg(320, H + 68);
        s.add(f.rect(x, y, W, H, "liq"), f.rect(x, y, W, H, "ln"), f.line(x, y + H, x + W, y, "ln thick"));
        yay(f, s, x, y + H, [x + W, y + H], [x + W, y], 28, "α");
        s.add(et(f, x - 9, y + H + 11, "A"), et(f, x + W + 9, y + H + 11, "B"), et(f, x + W + 9, y - 9, "C"), et(f, x - 9, y - 9, "D"), f.text(160, y + H + 14, v.a + " cm", { size: 11 }), f.text(x + W + 8, y + H / 2, v.b + " cm", { size: 11, a: "start" }));
        return s;
      } }),
    // --- tümler açılar ---
    K({ q: { min: 3, max: 25 }, p: { min: 1, max: 24 }, x: "2 * p / q", d1: "1", d2: "p / q", d3: "q / p", d4: "p * p / (q * q)" }, ["p < q", "2 * p != q", "p % 2 + q % 2 > 0"],
      T("Bir dik üçgenin dar açıları α ve β'dır (şekil). sin α = {=p/q:k} olduğuna göre sin α + cos β kaçtır?", "The acute angles of a right triangle are α and β. Given sin α = {=p/q:k}, what is sin α + cos β?", "Die spitzen Winkel eines rechtwinkligen Dreiecks sind α und β. Für sin α = {=p/q:k}: wie groß ist sin α + cos β?"),
      L3(["α + β = 90° olduğundan α açısının karşısındaki kenar β açısının komşusudur: cos β = sin α.", "sin α + cos β = 2 · {=p/q:k} = {=2*p/q:k}."], ["Since α + β = 90°, the side opposite α is adjacent to β: cos β = sin α.", "sin α + cos β = 2 · {=p/q:k} = {=2*p/q:k}."], ["Wegen α + β = 90° ist die Gegenkathete von α die Ankathete von β: cos β = sin α.", "sin α + cos β = 2 · {=p/q:k} = {=2*p/q:k}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 160), P = [[50, 138], [270, 138], [270, 26]];
        s.add(f.poly(P, "liq"), f.polyline([...P, P[0]], "ln"));
        dik(f, s, 270, 138, -1, -1); yay(f, s, 50, 138, P[1], P[2], 34, "α"); yay(f, s, 270, 26, P[1], P[0], 24, "β");
        return s;
      } }),
    // --- eşkenar dörtgenin köşegenleri ---
    K({ a: { min: 3, max: 12 }, b: { min: 2, max: 9 }, x: "b / a", d1: "a / b", d2: "2 * b / a", d3: "b / (2 * a)", d4: "b / (a + b)" }, ["a > b", "a != 2 * b"],
      T("Köşegenleri |AC| = {=2*a} cm ve |BD| = {=2*b} cm olan ABCD eşkenar dörtgeninde m(BAC) = α'dır (şekil). tan α kaçtır?", "In the rhombus ABCD with diagonals |AC| = {=2*a} cm and |BD| = {=2*b} cm, let m(BAC) = α. What is tan α?", "Im Rhombus ABCD mit den Diagonalen |AC| = {=2*a} cm und |BD| = {=2*b} cm sei m(BAC) = α. Wie groß ist tan α?"),
      L3(["Köşegenler dik olarak birbirini ortalar: yarı uzunluklar {a} cm ve {b} cm.", "tan α = {b} / {a} = {=b/a:k}."], ["The diagonals bisect each other at right angles: halves {a} cm and {b} cm.", "tan α = {b} / {a} = {=b/a:k}."], ["Die Diagonalen halbieren sich rechtwinklig: Hälften {a} cm und {b} cm.", "tan α = {b} / {a} = {=b/a:k}."]),
      { figure: (v, f) => {
        const k = Math.min(130 / v.a, 64 / v.b), a = v.a * k, b = v.b * k, cx = 160, cy = b + 26, s = f.svg(320, 2 * b + 70);
        const A = [cx - a, cy], B = [cx, cy + b], C = [cx + a, cy], D = [cx, cy - b];
        s.add(f.poly([A, B, C, D], "liq"), f.polyline([A, B, C, D, A], "ln"), f.line(A[0], A[1], C[0], C[1], "dash"), f.line(B[0], B[1], D[0], D[1], "dash"));
        dik(f, s, cx, cy, 1, -1); yay(f, s, A[0], A[1], [cx, cy], B, 30, "α");
        s.add(et(f, A[0] - 9, cy, "A"), et(f, cx, B[1] + 10, "B"), et(f, C[0] + 9, cy, "C"), et(f, cx, D[1] - 10, "D"), f.text(cx, 2 * b + 62, "|AC| = " + 2 * v.a + " cm,  |BD| = " + 2 * v.b + " cm", { size: 11 }));
        return s;
      } }),
    // --- ikizkenar üçgenin taban açısı ---
    K({ a: { min: 3, max: 12 }, c: { min: 5, max: 20 }, x: "a / c", d1: "2 * a / c", d2: "a / (2 * c)", d3: "c / a", d4: "(c - a) / c" }, ["c > a + 1", "c != 2 * a"],
      T("|AB| = |AC| = {c} cm ve |BC| = {=2*a} cm olan ABC üçgeninde taban açısı α ise cos α kaçtır?", "In triangle ABC with |AB| = |AC| = {c} cm and |BC| = {=2*a} cm, let α be a base angle. What is cos α?", "Im Dreieck ABC mit |AB| = |AC| = {c} cm und |BC| = {=2*a} cm sei α ein Basiswinkel. Wie groß ist cos α?"),
      L3(["A köşesinden tabana inen yükseklik tabanı ortalar: yarısı {a} cm.", "cos α = {a} / {c} = {=a/c:k}."], ["The height from A bisects the base: half is {a} cm.", "cos α = {a} / {c} = {=a/c:k}."], ["Die Höhe von A halbiert die Basis: Hälfte {a} cm.", "cos α = {a} / {c} = {=a/c:k}."]),
      { figure: (v, f) => {
        const h = Math.sqrt(v.c * v.c - v.a * v.a), k = Math.min(120 / v.a, 140 / h), a = v.a * k, H = h * k, cx = 160, y = H + 22, s = f.svg(320, H + 60);
        const A = [cx, 22], B = [cx - a, y], C = [cx + a, y];
        s.add(f.poly([A, B, C], "liq"), f.polyline([A, B, C, A], "ln"));
        yay(f, s, B[0], B[1], C, A, 22, "α");
        s.add(et(f, cx, 10, "A"), et(f, B[0] - 9, y + 4, "B"), et(f, C[0] + 9, y + 4, "C"), f.dimH(B[0], C[0], y + 16, 2 * v.a + " cm", true), f.text((A[0] + C[0]) / 2 + 9, (A[1] + y) / 2, v.c + " cm", { size: 11, a: "start" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-trig-oran-kolay", topic: "mat-trigonometri", level: 1, kesir: true, ...OR[0], scenarios: [{}, ...OR.slice(1)] });

  // ---------- 3) Grafikten fonksiyon okuma (kolay) ----------
  // tam sayı ızgaralı koordinat düzlemi (eksen sayıları yazılı)
  const izgara = (f, s, xa, xb, ya, yb) => {
    const k = Math.min(264 / (xb - xa), 176 / (yb - ya)), x0 = 160 - (k * (xb - xa)) / 2, y0 = 20;
    const X = (x) => x0 + (x - xa) * k, Y = (y) => y0 + (yb - y) * k;
    for (let x = xa; x <= xb; x++) { s.add(f.line(X(x), Y(ya), X(x), Y(yb), "grid")); if (xb - xa <= 12 || x % 2 === 0) s.add(f.text(X(x), Y(ya) + 11, eksi(x), { size: 10, cls: "mut" })); }
    for (let y = ya; y <= yb; y++) { s.add(f.line(X(xa), Y(y), X(xb), Y(y), "grid")); if (yb - ya <= 12 || y % 2 === 0) s.add(f.text(X(xa) - 5, Y(y), eksi(y), { size: 10, cls: "mut", a: "end" })); }
    s.add(f.arrow(X(xa) - 4, Y(0), X(xb) + 14, Y(0), "ln", 6), f.arrow(X(0), Y(ya) + 4, X(0), Y(yb) - 12, "ln", 6), f.text(X(xb) + 14, Y(0) - 10, "x", { size: 11 }), f.text(X(0) + 9, Y(yb) - 12, "y", { size: 11 }));
    return { X, Y, h: (yb - ya) * k + 34, egri: (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "plot") };
  };
  const kutulu = (f, xa, xb, ya, yb, ciz) => { const k = Math.min(264 / (xb - xa), 176 / (yb - ya)), s = f.svg(320, (yb - ya) * k + 42); const g = izgara(f, s, xa, xb, ya, yb); ciz(s, g); return s; };
  const FN = [
    // --- köklerin çarpımı ---
    K({ r: { min: 1, max: 5 }, n: { values: [2, 4, 6] }, sa: { values: [-1, 1] }, q: "r + n", x: "r * q", d1: "r + q", d2: "n", d3: "(r + q) / 2", d4: "2 * (r + q)" }, [],
      T("Şekilde grafiği verilen f fonksiyonu için f(x) = 0 denkleminin köklerinin çarpımı kaçtır? (Grafik x eksenini ızgara çizgilerinde keser.)", "For the function f whose graph is shown, what is the product of the roots of f(x) = 0? (The graph meets the x-axis on grid lines.)", "Wie groß ist das Produkt der Lösungen von f(x) = 0 für die abgebildete Funktion f? (Der Graph schneidet die x-Achse auf Gitterlinien.)"),
      L3(["Grafik x eksenini x = {r} ve x = {q} noktalarında keser.", "Çarpım {r} · {q} = {x}."], ["The graph meets the x-axis at x = {r} and x = {q}.", "Product {r} · {q} = {x}."], ["Der Graph schneidet die x-Achse bei x = {r} und x = {q}.", "Produkt {r} · {q} = {x}."]),
      { figure: (v, f) => {
        const h = v.n / 2, m = (v.r + v.q) / 2, a = 4 / (h * h), F = (x) => v.sa * a * (x - v.r) * (x - v.q);
        const ya = v.sa > 0 ? -5 : -3, yb = v.sa > 0 ? 3 : 5;
        const w = Math.sqrt((v.sa > 0 ? yb : -ya) / a + h * h);
        return kutulu(f, -1, v.q + 2, ya, yb, (s, g) => { s.add(g.egri(F, m - w, m + w)); });
      } }),
    // --- en büyük değer ---
    K({ h: { min: 1, max: 4 }, k: { min: 2, max: 8 }, x: "k", d1: "h", d2: "h + k", d3: "k + h * h", d4: "h * k" }, ["h != 1"],
      T("Şekilde grafiği verilen f ikinci derece fonksiyonunun alabileceği en büyük değer kaçtır?", "What is the largest value of the quadratic function f whose graph is shown?", "Welchen größten Wert nimmt die abgebildete quadratische Funktion f an?"),
      L3(["Parabolün kolları aşağıya doğrudur; en büyük değer tepe noktasının ordinatıdır.", "Tepe noktası ({h}, {k}); en büyük değer {k}."], ["The parabola opens downwards; the maximum is the y-coordinate of the vertex.", "Vertex ({h}, {k}); maximum {k}."], ["Die Parabel ist nach unten geöffnet; das Maximum ist die y-Koordinate des Scheitels.", "Scheitel ({h}, {k}); Maximum {k}."]),
      { figure: (v, f) => {
        const F = (x) => v.k - (x - v.h) * (x - v.h), w = Math.sqrt(v.k + 3);
        return kutulu(f, Math.floor(v.h - w - 0.5), Math.ceil(v.h + w + 0.5), -3, v.k + 1, (s, g) => { s.add(g.egri(F, v.h - w, v.h + w)); nokta(f, s, [g.X(v.h), g.Y(v.k)]); });
      } }),
    // --- karekök grafiğinin başlangıç noktası ---
    K({ a: { min: 2, max: 7 }, b: { min: 1, max: 6 }, x: "a + b", d1: "a * b", d2: "abs(a - b)", d3: "a", d4: "b" }, ["a != b", "a * b != a + b"],
      T("Şekilde f(x) = √(x − m) + n fonksiyonunun grafiği verilmiştir. m + n kaçtır?", "The figure shows the graph of f(x) = √(x − m) + n. What is m + n?", "Die Abbildung zeigt den Graphen von f(x) = √(x − m) + n. Wie groß ist m + n?"),
      L3(["Grafik ({a}, {b}) noktasında başlar: m = {a}, n = {b}.", "m + n = {x}."], ["The graph starts at ({a}, {b}): m = {a}, n = {b}.", "m + n = {x}."], ["Der Graph beginnt in ({a}, {b}): m = {a}, n = {b}.", "m + n = {x}."]),
      { figure: (v, f) => kutulu(f, -1, v.a + 6, -1, v.b + 4, (s, g) => { s.add(g.egri((x) => Math.sqrt(x - v.a) + v.b, v.a, v.a + 5.6)); nokta(f, s, [g.X(v.a), g.Y(v.b)]); }) }),
    // --- asimptotların sınırladığı dikdörtgen ---
    K({ a: { min: 2, max: 7 }, b: { min: 2, max: 6 }, c: { values: [1, 2] }, x: "a * b", d1: "a + b", d2: "2 * (a + b)", d3: "a * b / 2", d4: "a * a" }, ["a != b", "a * b != 2 * (a + b)", "a * b != a + b"],
      T("Şekildeki rasyonel fonksiyon grafiğinin asimptotları kesikli çizgilerle gösterilmiştir. Bu iki asimptot ile koordinat eksenlerinin sınırladığı dikdörtgenin alanı kaç birimkaredir?", "The asymptotes of the rational function in the figure are drawn dashed. What is the area of the rectangle bounded by these asymptotes and the coordinate axes?", "Die Asymptoten der abgebildeten rationalen Funktion sind gestrichelt. Wie groß ist der Inhalt des Rechtecks aus diesen Asymptoten und den Koordinatenachsen?"),
      L3(["Düşey asimptot x = {a}, yatay asimptot y = {b}.", "Alan {a} · {b} = {x}."], ["Vertical asymptote x = {a}, horizontal y = {b}.", "Area {a} · {b} = {x}."], ["Senkrechte Asymptote x = {a}, waagerechte y = {b}.", "Fläche {a} · {b} = {x}."]),
      { figure: (v, f) => {
        const xb = v.a + 5, yb = v.b + 5, F = (x) => v.b + v.c / (x - v.a);
        return kutulu(f, -1, xb, -1, yb, (s, g) => {
          s.add(f.line(g.X(v.a), g.Y(-1), g.X(v.a), g.Y(yb), "dash"), f.line(g.X(-1), g.Y(v.b), g.X(xb), g.Y(v.b), "dash"));
          s.add(g.egri(F, v.a + v.c / 4.5, xb), g.egri(F, -1, v.a - v.c / (v.b + 1)));
        });
      } }),
    // --- doğrusal fonksiyonun tersi ---
    K({ a: { values: [1, 2, 3] }, c: { min: 1, max: 3 }, m: { min: 2, max: 5 }, k: "a * m + c", x: "m", d1: "k", d2: "k - c", d3: "a * k + c", d4: "k + c" }, ["a > 1"],
      T("Şekilde f doğrusal fonksiyonunun grafiği ve grafik üzerindeki iki nokta verilmiştir. f⁻¹({k}) kaçtır?", "The figure shows the graph of the linear function f with two marked points. What is f⁻¹({k})?", "Die Abbildung zeigt den Graphen der linearen Funktion f mit zwei markierten Punkten. Wie groß ist f⁻¹({k})?"),
      L3(["f(0) = {c} ve f(1) = {=a+c}: f(x) = {if:a == 1||{a}}x + {c}.", "f(x) = {k} olan x = {m}; f⁻¹({k}) = {x}."], ["f(0) = {c} and f(1) = {=a+c}: f(x) = {if:a == 1||{a}}x + {c}.", "f(x) = {k} for x = {m}; f⁻¹({k}) = {x}."], ["f(0) = {c} und f(1) = {=a+c}: f(x) = {if:a == 1||{a}}x + {c}.", "f(x) = {k} für x = {m}; f⁻¹({k}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 210), d = duzlem(f, s, -1, 2.4, -1, 2 * v.a + v.c + 1, { h: 150 });
        s.add(d.egri((x) => v.a * x + v.c, -0.3, 2.1));
        nokta(f, s, d.P(0, v.c)); nokta(f, s, d.P(1, v.a + v.c));
        s.add(et(f, d.X(0) - 7, d.Y(v.c) - 6, "(0, " + v.c + ")", { a: "end", size: 11 }), et(f, d.X(1) + 8, d.Y(v.a + v.c) + 6, "(1, " + (v.a + v.c) + ")", { a: "start", size: 11 }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-fonksiyon-kolay", topic: "mat-fonksiyon", level: 1, ...FN[0], scenarios: [{}, ...FN.slice(1)] });
})();
