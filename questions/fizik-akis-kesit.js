// FİZİK · Akışkanlarda kesit alanı – sürat – basınç — Maarif 2026, 9. sınıf (FİZ.9.3.7):
//   1) sulama borusunun üç bölümünde akış sürati (A · v sabit; alan ya da çap verilir, şekilli, mc),
//   2) yatay borunun üç bölümüne takılı düşey tüplerdeki su seviyeleri (şekilli, order),
//   3) günlük hayatta sürat–basınç ilişkisi yargıları (statements).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// grade: 10 (eski programda akışkan basıncı 10. sınıftaydı; TYT kapsamında), Maarif sınıfı _mufredat.js'te 9.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "basinc", grade: 10, outcome: "FİZ.9.3.7", beceri: ["FBAB10"], ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  const oc = QB.MAARIF && QB.MAARIF.outcomes["FİZ.9.3.7"];
  if (oc && !oc.en) Object.assign(oc, {
    en: "Reasoning inductively about the relation between a pipe's cross-section and the speed of the fluid and its pressure on the walls",
    de: "Induktives Schlussfolgern zum Zusammenhang zwischen Rohrquerschnitt, Strömungsgeschwindigkeit und Druck auf die Rohrwand",
  });

  // Yatay boru çizimi: üç bölüm, yükseklikler h[] (piksel), orta çizgi yc
  const pipe = (f, s, xs, hs, yc) => {
    const top = [], bot = [];
    for (let i = 0; i < 3; i++) {
      const a = xs[i] + (i ? 8 : 0), b = xs[i + 1] - (i < 2 ? 8 : 0);
      top.push([a, yc - hs[i] / 2], [b, yc - hs[i] / 2]);
      bot.push([a, yc + hs[i] / 2], [b, yc + hs[i] / 2]);
    }
    s.add(f.poly(top.concat(bot.slice().reverse()), "liq"), f.polyline(top), f.polyline(bot));
  };

  // ---------- 1) Sulama borusu: A · v sabit (şekilli) ----------
  // g = 0: kesit alanları, g = 1: çaplar verilir (alan ∝ çap²). Çeldiriciler: ters orantıyı unutmak (v ∝ A),
  // çapı alan gibi kullanmak (doğrusal oran), süratin değişmediğini sanmak, yanlış bölümü kullanmak.
  const AREA = { values: [2, 3, 4, 5, 6, 8, 10, 12] }, DIAM = { values: [1, 2, 3, 4, 5, 6] };
  add({
    id: "fiz9-akis-sulama-borusu-kesit-surat", level: 2,
    vars: {
      g: { values: [0, 1] }, t: { values: [1, 2] },
      aK: AREA, aL: AREA, aM: AREA, cK: DIAM, cL: DIAM, cM: DIAM,
      vK: { values: [0.5, 1, 1.5, 2, 2.5, 3, 4] },
      AK: "if(g, cK^2, aK)", AL: "if(g, cL^2, aL)", AM: "if(g, cM^2, aM)",
      AT: "if(t == 1, AL, AM)", AO: "if(t == 1, AM, AL)",
      cT: "if(t == 1, cL, cM)",
      v: "vK * AK / AT",
      d1: "vK * AT / AK",
      d2: "if(g, vK * cK / cT, vK * sqrt(AK / AT))",
      d3: "vK",
      d4: "vK * AK / AO",
    },
    where: ["AK != AL", "AL != AM", "AK != AM", isInt("10 * v"), "v <= 30", "v >= 0.2", ...distinct(["v", "d1", "d2", "d3", "d4"], 1)],
    answer: "v", decimals: 1, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir sulama sisteminde su, şekildeki yatay borunun K, L ve M bölümlerinden kesintisiz ve kararlı biçimde akıyor; boru her yerde tamamen doludur. {if:g|Bölümlerin iç çapları|Bölümlerin kesit alanları} şekilde verilmiştir. Suyun K bölümündeki akış sürati {vK} m/s olduğuna göre {if:t == 1|L|M} bölümündeki akış sürati kaç m/s'dir? (Su sıkıştırılamaz kabul edilecektir.)",
      "In an irrigation system, water flows steadily and without interruption through sections K, L and M of the horizontal pipe in the figure; the pipe is completely full everywhere. The {if:g|inner diameters|cross-sectional areas} of the sections are given in the figure. If the water flows at {vK} m/s in section K, what is its speed in section {if:t == 1|L|M}, in m/s? (Water is taken to be incompressible.)",
      "In einer Bewässerungsanlage strömt Wasser gleichmäßig und ohne Unterbrechung durch die Abschnitte K, L und M des abgebildeten waagerechten Rohres; das Rohr ist überall vollständig gefüllt. Die {if:g|Innendurchmesser|Querschnittsflächen} der Abschnitte stehen in der Abbildung. Im Abschnitt K strömt das Wasser mit {vK} m/s. Wie schnell strömt es im Abschnitt {if:t == 1|L|M} (in m/s)? (Wasser gilt als inkompressibel.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 166);
      const xs = [16, 120, 220, 324], yc = 82;
      const Amax = Math.max(v.AK, v.AL, v.AM);
      const hs = [v.AK, v.AL, v.AM].map((A) => 70 * Math.sqrt(A / Amax));
      pipe(f, s, xs, hs, yc);
      const lab = (X, i) => (v.g ? "Ø " + f.n(v["c" + X]) + " cm" : "A_" + X + " = " + f.n(v["a" + X]) + " cm²");
      ["K", "L", "M"].forEach((X, i) => {
        const cx = (xs[i] + xs[i + 1]) / 2;
        s.add(f.text(cx, yc - 60, X, { cls: "b" }), f.text(cx, yc + 52, lab(X, i), { cls: "mut", size: 11 }));
      });
      s.add(f.arrow(30, yc, 66, yc, "acc"), f.text(48, yc - hs[0] / 2 - 15, "v_K", { cls: "acc", size: 11 }));
      return s;
    },
  });

  // ---------- 2) Düşey tüplerdeki su seviyeleri (şekilli, order) ----------
  // Kararlı akışta A · v sabittir: geniş bölümde sürat küçük, çeper basıncı büyük → tüpte su daha yüksek.
  // Yanılgılar: "dar yerde su sıkışır, basınç artar" (1 / A sırası) ve "basınç akış yönünde hep azalır" (konum sırası).
  const N = { values: [1, 2, 3, 4] };
  add({
    id: "fiz9-akis-dusey-tup-yukseklik-siralama", level: 2,
    vars: { nK: N, nL: N, nM: N, dir: { values: [1, 2] } },
    where: ["nK != nL or nL != nM", "nK != nL or nK != nM or nL != nM"],
    items: { K: "nK", L: "nL", M: "nM" },
    lures: [{ K: "1 / nK", L: "1 / nL", M: "1 / nM" }, { K: "if(dir == 1, 3, 1)", L: "2", M: "if(dir == 1, 1, 3)" }],
    symbol: "h",
    text: T(
      "Bir laboratuvarda su, bir pompa yardımıyla şekildeki yatay borunun içinden {if:dir == 1|soldan sağa (K'den M'ye)|sağdan sola (M'den K'ye)} kararlı biçimde akıtılıyor. Borunun K, L ve M bölümlerinin kesit alanları şekilde verilmiştir. Her bölümün üstüne, ağzı açık birer düşey cam tüp takılmıştır. Tüplerdeki su seviyeleri h<sub>K</sub>, h<sub>L</sub> ve h<sub>M</sub> arasındaki ilişki nedir? (Su sıkıştırılamaz, sürtünme önemsizdir.)",
      "In a laboratory, a pump drives water steadily through the horizontal pipe in the figure {if:dir == 1|from left to right (from K to M)|from right to left (from M to K)}. The cross-sectional areas of sections K, L and M are given in the figure. An open vertical glass tube is fitted on top of each section. How are the water levels h<sub>K</sub>, h<sub>L</sub> and h<sub>M</sub> in the tubes related? (Water is incompressible; friction is negligible.)",
      "In einem Labor wird Wasser mit einer Pumpe gleichmäßig durch das abgebildete waagerechte Rohr {if:dir == 1|von links nach rechts (von K nach M)|von rechts nach links (von M nach K)} gepumpt. Die Querschnittsflächen der Abschnitte K, L und M stehen in der Abbildung. Auf jedem Abschnitt sitzt ein oben offenes, senkrechtes Glasrohr. Wie verhalten sich die Wasserstände h<sub>K</sub>, h<sub>L</sub> und h<sub>M</sub> in den Röhren? (Wasser ist inkompressibel, Reibung ist vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 190);
      const xs = [16, 120, 220, 324], yc = 132;
      const hs = [v.nK, v.nL, v.nM].map((n) => 60 * Math.sqrt(n / 4));
      pipe(f, s, xs, hs, yc);
      ["K", "L", "M"].forEach((X, i) => {
        const cx = (xs[i] + xs[i + 1]) / 2, top = yc - hs[i] / 2, n = v["n" + X];
        s.add(f.line(cx - 6, top, cx - 6, 14), f.line(cx + 6, top, cx + 6, 14), f.rect(cx - 5, top - 2, 10, 4, "liq"));
        s.add(f.text(cx + 12, 22, X, { cls: "b", a: "start" }), f.text(cx, yc + hs[i] / 2 + 13, (n === 1 ? "" : f.n(n)) + "S", { cls: "mut", size: 11 }));
      });
      const ay = yc;
      if (v.dir === 1) s.add(f.arrow(24, ay, 58, ay, "acc"));
      else s.add(f.arrow(316, ay, 282, ay, "acc"));
      return s;
    },
  });

  // ---------- 3) Günlük hayatta sürat–basınç (statements) ----------
  // Yanılgılı öğrenci "hızlı akan akışkanın basıncı büyüktür" diye düşünür: sürat yargısında (I) doğru,
  // basınç yargılarında (II, III) ters karar verir.
  add({
    id: "fiz9-akis-gunluk-hayat-surat-basinc-yargi", level: 2,
    vars: {
      a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, a3: { min: 1, max: 2 },
      c1: { values: [1, 2] }, c2: { values: [1, 2] }, c3: { values: [1, 2] },
      t1: "c1 == pick(a1, 1, 2, 1)",
      t2: "c2 == pick(a2, 1, 2, 1)",
      t3: "c3 == pick(a3, 1, 2)",
    },
    statements: [
      {
        text: T(sel("a1", [
          "Bahçe hortumunun ucu parmakla kısmen kapatılınca (musluk aynı açıklıkta) suyun hortumdan çıkış sürati {if:c1 == 1|artar|azalır}.",
          "Bir dere, yatağının daraldığı bölümde (derinlik aynı kalırsa) geniş bölüme göre daha {if:c1 == 1|yavaş|hızlı} akar.",
          "Kesiti küçülen bir damardan geçen kanın sürati, damarın daralan bölümünde {if:c1 == 1|artar|azalır}.",
        ]), sel("a1", [
          "When the end of a garden hose is partly covered with a finger (the tap stays open the same amount), the water leaves the hose {if:c1 == 1|faster|more slowly}.",
          "Where its bed narrows (at the same depth), a stream flows {if:c1 == 1|more slowly|faster} than in the wide part.",
          "Blood passing through a narrowed section of a blood vessel moves {if:c1 == 1|faster|more slowly} in the narrowed part.",
        ]), sel("a1", [
          "Hält man das Ende eines Gartenschlauchs teilweise mit dem Finger zu (der Hahn bleibt gleich weit offen), tritt das Wasser {if:c1 == 1|schneller|langsamer} aus.",
          "Ein Bach fließt dort, wo sein Bett enger wird (bei gleicher Tiefe), {if:c1 == 1|langsamer|schneller} als im breiten Teil.",
          "Blut strömt im verengten Teil eines Blutgefäßes {if:c1 == 1|schneller|langsamer} als davor.",
        ])),
        truth: "t1",
      },
      {
        text: T(sel("a2", [
          "Şiddetli rüzgârda bir çatının üstünden hızla akan havanın basıncı, çatı altındaki durgun havanın basıncından {if:c2 == 1|küçük|büyük} olduğu için çatı yukarı doğru kalkabilir.",
          "Yan yana ve aynı yönde hızla ilerleyen iki teknenin birbirine yaklaşma eğiliminin nedeni, aralarında hızlı akan suyun basıncının dış taraftakinden {if:c2 == 1|büyük|küçük} olmasıdır.",
          "Hızla geçen bir trenin yakınındaki hafif bir kâğıdın trene doğru sürüklenmesinin nedeni, trenin yanındaki hızlı akan havanın basıncının {if:c2 == 1|azalmasıdır|artmasıdır}.",
        ]), sel("a2", [
          "In a strong wind a roof can lift off, because the pressure of the fast-moving air above the roof is {if:c2 == 1|lower|higher} than that of the still air beneath it.",
          "Two boats moving fast side by side in the same direction tend to come together because the pressure of the fast-flowing water between them is {if:c2 == 1|higher|lower} than on their outer sides.",
          "A light sheet of paper near a passing fast train is pulled towards the train because the pressure of the fast-moving air next to the train {if:c2 == 1|decreases|increases}.",
        ]), sel("a2", [
          "Bei starkem Wind kann ein Dach abheben, weil der Druck der schnell über das Dach strömenden Luft {if:c2 == 1|kleiner|größer} ist als der Druck der ruhenden Luft darunter.",
          "Zwei schnell nebeneinander in dieselbe Richtung fahrende Boote nähern sich, weil der Druck des schnell zwischen ihnen strömenden Wassers {if:c2 == 1|größer|kleiner} ist als auf ihren Außenseiten.",
          "Ein leichtes Blatt Papier neben einem schnell vorbeifahrenden Zug wird zum Zug hin gezogen, weil der Druck der schnell strömenden Luft neben dem Zug {if:c2 == 1|abnimmt|zunimmt}.",
        ])),
        truth: "t2",
      },
      {
        text: T(sel("a3", [
          "Daralan yatay bir borudan akan suyun, borunun dar bölümünde çeperlere uyguladığı basınç, geniş bölümdekinden {if:c3 == 1|küçüktür|büyüktür}.",
          "Bir pipetin açık ucunun hemen üzerinden yatay olarak hızla hava üflenirse, ucu suya daldırılmış düşey pipetteki su {if:c3 == 1|alçalır|yükselir}.",
        ]), sel("a3", [
          "Water flowing through a narrowing horizontal pipe exerts {if:c3 == 1|less|more} pressure on the walls in the narrow part than in the wide part.",
          "If air is blown fast and horizontally just over the open top of a vertical straw whose lower end is in water, the water in the straw {if:c3 == 1|falls|rises}.",
        ]), sel("a3", [
          "Wasser, das durch ein sich verengendes waagerechtes Rohr strömt, übt im engen Teil einen {if:c3 == 1|kleineren|größeren} Druck auf die Rohrwand aus als im weiten Teil.",
          "Bläst man schnell und waagerecht knapp über die obere Öffnung eines senkrechten Strohhalms, dessen unteres Ende im Wasser steht, so {if:c3 == 1|sinkt|steigt} das Wasser im Halm.",
        ])),
        truth: "t3",
      },
    ],
    lures: [["if(t2 + t3 == 2, 1, t1)", "1 - t2", "1 - t3"]],   // II ve III doğruyken yanılgı boş kalmasın
    text: T(
      "Akan bir akışkanın sürati ile basıncı arasındaki ilişki inceleniyor (akışlar kararlı, akışkanlar sıkıştırılamaz kabul edilecektir). Buna göre,",
      "Consider the relation between the speed and the pressure of a flowing fluid (flows are steady and fluids are taken to be incompressible).",
      "Betrachtet wird der Zusammenhang zwischen Geschwindigkeit und Druck eines strömenden Fluids (die Strömungen sind gleichmäßig, die Fluide gelten als inkompressibel).",
    ),
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-akis-sulama-borusu-kesit-surat": {
      tr: [
        "Boru dolu ve su sıkıştırılamaz olduğundan her bölümden birim zamanda geçen su hacmi (debi) aynıdır: A<sub>K</sub> · v<sub>K</sub> = A<sub>{if:t == 1|L|M}</sub> · v<sub>{if:t == 1|L|M}</sub>. Kesit küçülürse sürat aynı oranda artar.",
        "{if:g|Kesit alanı çapın karesiyle orantılıdır: A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = ({cK} / {cT})² = {AK} / {AT}.|A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = {AK} / {AT}.}",
        "v<sub>{if:t == 1|L|M}</sub> = v<sub>K</sub> · A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = {vK} · {AK} / {AT} = {v:1} m/s.",
        "(Sık hatalar: süratin kesitle doğru orantılı olduğunu sanmak{if:g|; çap oranını kare almadan kullanmak|}; aradaki bölümün kesitini kullanmak.)",
      ],
      en: [
        "The pipe is full and water is incompressible, so the same volume passes every section per unit time (the flow rate): A<sub>K</sub> · v<sub>K</sub> = A<sub>{if:t == 1|L|M}</sub> · v<sub>{if:t == 1|L|M}</sub>. If the cross-section gets smaller, the speed increases in the same ratio.",
        "{if:g|The cross-sectional area is proportional to the square of the diameter: A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = ({cK} / {cT})² = {AK} / {AT}.|A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = {AK} / {AT}.}",
        "v<sub>{if:t == 1|L|M}</sub> = v<sub>K</sub> · A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = {vK} · {AK} / {AT} = {v:1} m/s.",
        "(Common mistakes: thinking the speed is proportional to the cross-section{if:g|; using the diameter ratio without squaring it|}; using the cross-section of the other section.)",
      ],
      de: [
        "Das Rohr ist voll und Wasser inkompressibel, daher fließt durch jeden Abschnitt pro Zeit dasselbe Volumen (Volumenstrom): A<sub>K</sub> · v<sub>K</sub> = A<sub>{if:t == 1|L|M}</sub> · v<sub>{if:t == 1|L|M}</sub>. Wird der Querschnitt kleiner, steigt die Geschwindigkeit im selben Verhältnis.",
        "{if:g|Die Querschnittsfläche ist proportional zum Quadrat des Durchmessers: A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = ({cK} / {cT})² = {AK} / {AT}.|A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = {AK} / {AT}.}",
        "v<sub>{if:t == 1|L|M}</sub> = v<sub>K</sub> · A<sub>K</sub> / A<sub>{if:t == 1|L|M}</sub> = {vK} · {AK} / {AT} = {v:1} m/s.",
        "(Häufige Fehler: annehmen, die Geschwindigkeit sei proportional zum Querschnitt{if:g|; das Durchmesserverhältnis nicht quadrieren|}; den Querschnitt des anderen Abschnitts verwenden.)",
      ],
    },
    "fiz9-akis-dusey-tup-yukseklik-siralama": {
      tr: [
        "Kararlı akışta A · v sabittir: kesiti büyük bölümde su yavaş, kesiti küçük bölümde hızlı akar.",
        "Akış sürati büyük olan yerde akışkanın çeperlere uyguladığı basınç küçüktür. Bir bölümdeki basınç ne kadar büyükse o bölümün tüpündeki su seviyesi o kadar yüksek olur.",
        "Kesitler: K → {nK}S, L → {nL}S, M → {nM}S. En geniş bölümde basınç en büyük, su seviyesi en yüksek; en dar bölümde basınç en küçük, su seviyesi en alçaktır. Kesitleri eşit bölümlerde su seviyeleri eşittir.",
        "(Sık hatalar: \"dar yerde su sıkışır, basınç artar\" düşüncesi; sürtünme önemsiz olduğu hâlde basıncın akış yönünde hep azaldığını sanmak.)",
      ],
      en: [
        "In steady flow A · v is constant: water moves slowly where the cross-section is large and fast where it is small.",
        "Where the flow speed is high, the pressure of the fluid on the walls is low. The greater the pressure in a section, the higher the water level in its tube.",
        "Cross-sections: K → {nK}S, L → {nL}S, M → {nM}S. The pressure and the water level are highest in the widest section and lowest in the narrowest; sections with equal cross-sections have equal water levels.",
        "(Common mistakes: thinking \"water is squeezed in the narrow part, so the pressure rises\"; thinking the pressure always falls along the flow although friction is negligible.)",
      ],
      de: [
        "Bei gleichmäßiger Strömung ist A · v konstant: Wo der Querschnitt groß ist, strömt das Wasser langsam, wo er klein ist, schnell.",
        "Wo die Strömungsgeschwindigkeit groß ist, ist der Druck des Fluids auf die Wand klein. Je größer der Druck in einem Abschnitt, desto höher steht das Wasser in dessen Röhrchen.",
        "Querschnitte: K → {nK}S, L → {nL}S, M → {nM}S. Im weitesten Abschnitt sind Druck und Wasserstand am größten, im engsten am kleinsten; gleiche Querschnitte ergeben gleiche Wasserstände.",
        "(Häufige Fehler: \"im engen Teil wird das Wasser zusammengedrückt, der Druck steigt\"; annehmen, der Druck falle in Strömungsrichtung immer, obwohl die Reibung vernachlässigbar ist.)",
      ],
    },
    "fiz9-akis-gunluk-hayat-surat-basinc-yargi": {
      tr: [
        "Kararlı akışta A · v sabittir; kesit daraldıkça akış sürati artar. Akışkanın sürati arttıkça çeperlere ve çevresine uyguladığı basınç azalır.",
        "I. Kesit küçülen yerde sürat artar → I. yargı {if:t1|doğru|yanlış}.",
        "II. Hızlı akan akışkanın bulunduğu taraftaki basınç küçüktür; cisim basıncın büyük olduğu taraftan küçük olduğu tarafa doğru itilir → II. yargı {if:t2|doğru|yanlış}.",
        "III. " + sel("a3", ["Dar bölümde sürat büyük, basınç küçüktür", "Pipetin ucundaki hızlı akan havanın basıncı azalır; kaptaki su yüzeyine etki eden açık hava basıncı suyu pipette yukarı iter"]) + " → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "In steady flow A · v is constant; where the cross-section narrows, the speed rises. The faster a fluid moves, the lower the pressure it exerts on walls and its surroundings.",
        "I. Where the cross-section is smaller, the speed is greater → statement I is {if:t1|true|false}.",
        "II. The pressure is lower on the side where the fluid moves fast; an object is pushed from the high-pressure side towards the low-pressure side → statement II is {if:t2|true|false}.",
        "III. " + sel("a3", ["In the narrow part the speed is high and the pressure low", "The pressure of the fast air over the straw drops; atmospheric pressure on the water surface pushes the water up the straw"]) + " → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Bei gleichmäßiger Strömung ist A · v konstant; wo der Querschnitt enger wird, steigt die Geschwindigkeit. Je schneller ein Fluid strömt, desto kleiner ist der Druck auf Wände und Umgebung.",
        "I. Wo der Querschnitt kleiner ist, ist die Geschwindigkeit größer → Aussage I ist {if:t1|richtig|falsch}.",
        "II. Auf der Seite mit schnell strömendem Fluid ist der Druck kleiner; ein Körper wird von der Seite höheren Drucks zur Seite niedrigeren Drucks gedrückt → Aussage II ist {if:t2|richtig|falsch}.",
        "III. " + sel("a3", ["Im engen Teil ist die Geschwindigkeit groß und der Druck klein", "Der Druck der schnell strömenden Luft über dem Halm sinkt; der Luftdruck auf die Wasseroberfläche drückt das Wasser im Halm nach oben"]) + " → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
  });
})();
