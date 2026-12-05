// FİZİK · Katılarda genleşme — TYT (Maarif 2026 programında yok; _mufredat.js → 0):
//   1) iki çubuğun uçları arasındaki uzaklığı sıcaklıktan bağımsız tutan telafi düzeneği (şekilli, mc),
//   2) ΔL–ΔT grafiğinden boyca uzama katsayılarının sıralanması (grafikli, order),
//   3) ısıtıcı termostatındaki bimetal şeridin bükülme yönü (şekilli, statements).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Boyca uzama: ΔL = L0 · α · ΔT. grade: 9 (eski programda genleşme 9. sınıftaydı; TYT kapsamında).
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "isi", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

  // ---------- 1) Telafi düzeneği: uçlar arası uzaklık sabit (şekilli, mc) ----------
  // x = |L_K − L_L| sabit ⇔ ΔL_K = ΔL_L ⇔ α_K · L_K = α_L · L_L.
  // Çeldiriciler: oranı ters kurmak, boyları eşit sanmak, fark ile boyu karıştırmak.
  const AL = { values: [9, 12, 16, 18, 24, 27, 36] };
  add({
    id: "fiz9-genlesme-telafi-cubuk-boyu", level: 3,
    vars: {
      aK: AL, aL: AL, q: { values: [1, 2] },
      LK: { values: [30, 36, 40, 45, 48, 54, 60, 72, 80, 90, 96, 108, 120] },
      LL: "aK * LK / aL", x: "abs(LK - LL)",
      A: "if(q == 1, LL, x)",
      d1: "if(q == 1, aL * LK / aK, abs(LK - aL * LK / aK))",
      d2: "if(q == 1, x, LL)",
      d3: "if(q == 1, LK, LK + LL)",
      d4: "if(q == 1, LK * aK / (aK + aL), x / 2)",
    },
    where: ["aK != aL", isInt("10 * LL"), "LL >= 10", "LL <= 200", ...distinct(["A", "d1", "d2", "d3", "d4"], 1)],
    answer: "A", decimals: 1, unit: "cm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Hassas bir ölçüm düzeneğinde, iki ayar noktası arasındaki x uzaklığının oda sıcaklığı değişse de aynı kalması isteniyor. Bunun için K ve L metal çubuklarının sol uçları şekildeki gibi aynı duvara sabitleniyor; ayar noktaları çubukların sağ uçlarıdır. K çubuğunun boyu {LK} cm ve boyca uzama katsayısı α<sub>K</sub> = {aK}·10<sup>−6</sup> 1/°C, L çubuğunun boyca uzama katsayısı α<sub>L</sub> = {aL}·10<sup>−6</sup> 1/°C'tir. Buna göre {if:q == 1|L çubuğunun boyu kaç cm olmalıdır?|x uzaklığı kaç cm olmalıdır?} (Çubuklar yalnız boyca genleşir; duvarın genleşmesi önemsizdir. Şekil ölçekli değildir.)",
      "In a precision measuring set-up, the distance x between two adjustment points must stay the same even when the room temperature changes. For this, the left ends of metal rods K and L are fixed to the same wall as shown; the adjustment points are the right ends of the rods. Rod K is {LK} cm long with linear expansion coefficient α<sub>K</sub> = {aK}·10<sup>−6</sup> 1/°C; rod L has α<sub>L</sub> = {aL}·10<sup>−6</sup> 1/°C. {if:q == 1|How long, in cm, must rod L be?|What must the distance x be, in cm?} (The rods expand only along their length; the expansion of the wall is negligible. The figure is not to scale.)",
      "In einer Präzisionsmessvorrichtung soll der Abstand x zwischen zwei Justierpunkten gleich bleiben, auch wenn sich die Raumtemperatur ändert. Dazu werden die linken Enden der Metallstäbe K und L wie abgebildet an derselben Wand befestigt; die Justierpunkte sind die rechten Stabenden. Stab K ist {LK} cm lang und hat den Längenausdehnungskoeffizienten α<sub>K</sub> = {aK}·10<sup>−6</sup> 1/°C, Stab L hat α<sub>L</sub> = {aL}·10<sup>−6</sup> 1/°C. {if:q == 1|Wie lang (in cm) muss Stab L sein?|Wie groß (in cm) muss der Abstand x sein?} (Die Stäbe dehnen sich nur in der Länge aus; die Ausdehnung der Wand ist vernachlässigbar. Die Abbildung ist nicht maßstäblich.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 130);
      const wx = 30, wK = 210, wL = v.LL < v.LK ? 120 : 280, yK = 40, yL = 82;
      s.add(f.rect(wx - 12, 14, 12, 100, "ghost"), f.line(wx, 14, wx, 114));
      for (let y = 18; y < 114; y += 10) s.add(f.line(wx - 12, y + 8, wx, y, "thin"));
      s.add(f.rect(wx, yK - 7, wK, 14, "obj"), f.text(wx + wK / 2, yK, "K", { cls: "b", size: 11 }));
      s.add(f.rect(wx, yL - 7, wL, 14, "obj"), f.text(wx + wL / 2, yL, "L", { cls: "b", size: 11 }));
      const a = Math.min(wx + wK, wx + wL), b = Math.max(wx + wK, wx + wL);
      s.add(f.dashed(wx + wK, yK + 7, wx + wK, 108), f.dashed(wx + wL, yL + 7, wx + wL, 108));
      s.add(f.dimH(a, b, 112, "x", true));
      s.add(f.dimH(wx, wx + wK, 22, f.$("LK") + " cm"));
      return s;
    },
  });

  // ---------- 2) ΔL–ΔT grafiğinden uzama katsayısı sıralaması (grafikli, order) ----------
  // α = ΔL / (L0 · ΔT) = eğim / L0. Yanılgı: eğimi (uzamayı) doğrudan katsayı sanmak, ilk boyu unutmak.
  const G = { min: 1, max: 4 };
  add({
    id: "fiz9-genlesme-grafik-katsayi-siralama", level: 2,
    vars: {
      tK: G, yK: G, tL: G, yL: G, tM: G, yM: G,
      lK: { values: [1, 2, 3] }, lL: { values: [1, 2, 3] }, lM: { values: [1, 2, 3] },
    },
    where: ["yK * tL != yL * tK", "yL * tM != yM * tL", "yK * tM != yM * tK", "lK != lL or lL != lM",
      "gcd(tK, yK) == 1", "gcd(tL, yL) == 1", "gcd(tM, yM) == 1"],
    items: { K: "yK / tK / lK", L: "yL / tL / lL", M: "yM / tM / lM" },
    lures: [{ K: "yK / tK", L: "yL / tL", M: "yM / tM" }],
    symbol: "α",
    text: T(
      "Aynı sıcaklıktaki K, L ve M metal çubuklarının ilk boyları sırasıyla {if:lK == 1||{lK}}ℓ, {if:lL == 1||{lL}}ℓ ve {if:lM == 1||{lM}}ℓ'dir. Çubuklar ısıtıldığında boylarındaki uzama (ΔL) ile sıcaklık artışı (ΔT) arasındaki ilişki grafikte verilmiştir. Çubukların boyca uzama katsayıları α<sub>K</sub>, α<sub>L</sub> ve α<sub>M</sub> arasındaki ilişki nedir?",
      "Metal rods K, L and M are at the same temperature; their initial lengths are {if:lK == 1||{lK}}ℓ, {if:lL == 1||{lL}}ℓ and {if:lM == 1||{lM}}ℓ respectively. The graph shows how the increase in length (ΔL) depends on the rise in temperature (ΔT) when the rods are heated. How are the linear expansion coefficients α<sub>K</sub>, α<sub>L</sub> and α<sub>M</sub> related?",
      "Die Metallstäbe K, L und M haben dieselbe Temperatur; ihre Anfangslängen sind {if:lK == 1||{lK}}ℓ, {if:lL == 1||{lL}}ℓ und {if:lM == 1||{lM}}ℓ. Das Diagramm zeigt die Längenzunahme (ΔL) in Abhängigkeit von der Temperaturerhöhung (ΔT) beim Erwärmen. Wie verhalten sich die Längenausdehnungskoeffizienten α<sub>K</sub>, α<sub>L</sub> und α<sub>M</sub>?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 220);
      const o = { x: 50, y: 24, w: 220, h: 160, xmax: 4, ymax: 4 };
      const X = (t) => o.x + (t / o.xmax) * o.w, Y = (y) => o.y + o.h - (y / o.ymax) * o.h;
      const lines = [["K", v.tK, v.yK], ["L", v.tL, v.yL], ["M", v.tM, v.yM]];
      s.add(f.graph({ ...o, xticks: [1, 2, 3, 4], yticks: [1, 2, 3, 4], xLabel: "ΔT", yLabel: "ΔL",
        fx: (t) => (t === 1 ? "T" : t + "T"), fy: (y) => (y === 1 ? "d" : y + "d"), pts: [[0, 0], [0, 0]] }));
      lines.forEach(([n, t, y], i) => {
        const k = y / t, ex = Math.min(4, 4 / k), ey = k * ex;
        s.add(f.polyline([[X(0), Y(0)], [X(ex), Y(ey)]], "plot"), f.dot(X(t), Y(y), 3));
        s.add(f.text(X(ex) + (ex < 4 ? 0 : 10), Y(ey) - (ex < 4 ? 10 : 0), n, { cls: "b" }));
      });
      return s;
    },
  });

  // ---------- 3) Termostattaki bimetal şerit (şekilli, statements) ----------
  // Isıtılınca uzama katsayısı büyük olan metal daha çok uzar ve dış (dışbükey) yüzde kalır: şerit katsayısı
  // küçük olan metale doğru bükülür. Soğutulunca tersi. Yanılgı: şerit katsayısı büyük olana doğru bükülür.
  const AB = { values: [12, 14, 17, 19, 23] };
  add({
    id: "fiz9-genlesme-bimetal-termostat-yargi", level: 2,
    vars: {
      aX: AB, aY: AB,
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, c3: { values: [1, 2] }, a3: { values: [1, 2] },
      up1: "if(aX < aY, 1, 0)",
      c1: "if(s1, up1, 1 - up1)",
      c2: "if(s2, 1 - up1, up1)",
      t3: "c3 == 1",
    },
    where: ["aX != aY"],
    statements: [
      { text: T("Şerit ısıtılırsa {if:c1|yukarı (X tarafına)|aşağı (Y tarafına)} doğru bükülür.",
        "If the strip is heated, it bends {if:c1|upwards (towards X)|downwards (towards Y)}.",
        "Wird der Streifen erwärmt, biegt er sich {if:c1|nach oben (zu X hin)|nach unten (zu Y hin)}."), truth: "s1" },
      { text: T("Şerit oda sıcaklığının altına soğutulursa {if:c2|yukarı (X tarafına)|aşağı (Y tarafına)} doğru bükülür.",
        "If the strip is cooled below room temperature, it bends {if:c2|upwards (towards X)|downwards (towards Y)}.",
        "Wird der Streifen unter Raumtemperatur abgekühlt, biegt er sich {if:c2|nach oben (zu X hin)|nach unten (zu Y hin)}."), truth: "s2" },
      { text: T("{if:a3 == 1|Şeridin iki katmanının uzama katsayıları eşit olsaydı ısıtılan şerit {if:c3 == 1|bükülmeden yalnızca uzardı|yine aynı yöne bükülürdü}.|Isıtılan şerit büküldüğünde dış (dışbükey) yüzeyde, uzama katsayısı {if:c3 == 1|büyük|küçük} olan metal bulunur.}",
        "{if:a3 == 1|If both layers of the strip had the same expansion coefficient, the heated strip would {if:c3 == 1|just get longer without bending|still bend in the same direction}.|When the heated strip bends, the metal with the {if:c3 == 1|larger|smaller} expansion coefficient is on the outer (convex) side.}",
        "{if:a3 == 1|Hätten beide Schichten denselben Ausdehnungskoeffizienten, würde der erwärmte Streifen {if:c3 == 1|nur länger, ohne sich zu biegen|sich trotzdem in dieselbe Richtung biegen}.|Wenn sich der erwärmte Streifen biegt, liegt das Metall mit dem {if:c3 == 1|größeren|kleineren} Ausdehnungskoeffizienten auf der äußeren (gewölbten) Seite.}"), truth: "t3" },
    ],
    lures: [["1 - s1", "1 - s2", "if(a3 == 1, t3, 1 - t3)"]],
    text: T(
      "Bir elektrikli ısıtıcının termostatında, X ve Y metallerinden yapılmış iki şerit birbirine perçinlenerek tek bir bimetal şerit oluşturulmuştur. Şeridin sol ucu şekildeki gibi sabitlenmiştir; oda sıcaklığında şerit düzdür. X metalinin boyca uzama katsayısı {aX}·10<sup>−6</sup> 1/°C, Y metalininki {aY}·10<sup>−6</sup> 1/°C'tir. Buna göre,",
      "In the thermostat of an electric heater, two strips made of metals X and Y are riveted together to form a single bimetallic strip. The left end of the strip is fixed as shown; at room temperature the strip is straight. The linear expansion coefficient of metal X is {aX}·10<sup>−6</sup> 1/°C and that of metal Y is {aY}·10<sup>−6</sup> 1/°C. Accordingly,",
      "Im Thermostat eines elektrischen Heizgeräts sind zwei Streifen aus den Metallen X und Y zu einem Bimetallstreifen vernietet. Das linke Ende des Streifens ist wie abgebildet befestigt; bei Raumtemperatur ist der Streifen gerade. Der Längenausdehnungskoeffizient von X beträgt {aX}·10<sup>−6</sup> 1/°C, der von Y {aY}·10<sup>−6</sup> 1/°C.",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 120);
      const wx = 40, L = 220, y = 62, h = 16;
      s.add(f.rect(wx - 12, 22, 12, 80, "ghost"), f.line(wx, 22, wx, 102));
      for (let yy = 26; yy < 102; yy += 10) s.add(f.line(wx - 12, yy + 8, wx, yy, "thin"));
      s.add(f.rect(wx, y - h, L, h, "obj"), f.rect(wx, y, L, h, "liq2"), f.polyline([[wx, y], [wx, y + h], [wx + L, y + h], [wx + L, y]]));
      s.add(f.text(wx + L / 2, y - h / 2, "X", { cls: "b", size: 11 }), f.text(wx + L / 2, y + h / 2, "Y", { cls: "b", size: 11 }));
      s.add(f.text(wx + L + 8, y - h / 2, "α_X", { a: "start", cls: "mut" }), f.text(wx + L + 8, y + h / 2 + 2, "α_Y", { a: "start", cls: "mut" }));
      s.add(f.arrow(wx + L - 20, y - h - 6, wx + L - 20, y - h - 34, "thin"), f.text(wx + L - 26, y - h - 26, f.t({ tr: "yukarı", en: "up", de: "oben" }), { a: "end", cls: "mut", size: 10 }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-genlesme-telafi-cubuk-boyu": {
      tr: [
        "Sıcaklık ΔT kadar değişince çubukların uzaması ΔL = L<sub>0</sub> · α · ΔT olur. x = |L<sub>K</sub> − L<sub>L</sub>| uzaklığının değişmemesi için iki çubuk her sıcaklık değişiminde aynı miktar uzamalıdır: ΔL<sub>K</sub> = ΔL<sub>L</sub>.",
        "L<sub>K</sub> · α<sub>K</sub> · ΔT = L<sub>L</sub> · α<sub>L</sub> · ΔT → L<sub>L</sub> = L<sub>K</sub> · α<sub>K</sub> / α<sub>L</sub> = {LK} · {aK} / {aL} = {LL:1} cm.",
        "Uzama katsayısı {if:aL > aK|büyük olan L çubuğu daha kısa|küçük olan L çubuğu daha uzun} olmalıdır. x = |{LK} − {LL:1}| = {x:1} cm.",
        "{if:q == 1|Soru L çubuğunun boyunu istiyor: {LL:1} cm.|Soru x uzaklığını istiyor: {x:1} cm.} (Sık hata: oranı ters kurmak, L<sub>L</sub> = L<sub>K</sub> · α<sub>L</sub> / α<sub>K</sub> yazmak.)",
      ],
      en: [
        "When the temperature changes by ΔT, each rod lengthens by ΔL = L<sub>0</sub> · α · ΔT. For x = |L<sub>K</sub> − L<sub>L</sub>| to stay the same, both rods must lengthen by the same amount for every temperature change: ΔL<sub>K</sub> = ΔL<sub>L</sub>.",
        "L<sub>K</sub> · α<sub>K</sub> · ΔT = L<sub>L</sub> · α<sub>L</sub> · ΔT → L<sub>L</sub> = L<sub>K</sub> · α<sub>K</sub> / α<sub>L</sub> = {LK} · {aK} / {aL} = {LL:1} cm.",
        "Rod L, whose expansion coefficient is {if:aL > aK|larger, must be shorter|smaller, must be longer}. x = |{LK} − {LL:1}| = {x:1} cm.",
        "{if:q == 1|The question asks for the length of rod L: {LL:1} cm.|The question asks for the distance x: {x:1} cm.} (Common mistake: inverting the ratio, writing L<sub>L</sub> = L<sub>K</sub> · α<sub>L</sub> / α<sub>K</sub>.)",
      ],
      de: [
        "Ändert sich die Temperatur um ΔT, verlängert sich jeder Stab um ΔL = L<sub>0</sub> · α · ΔT. Damit x = |L<sub>K</sub> − L<sub>L</sub>| gleich bleibt, müssen sich beide Stäbe bei jeder Temperaturänderung gleich stark verlängern: ΔL<sub>K</sub> = ΔL<sub>L</sub>.",
        "L<sub>K</sub> · α<sub>K</sub> · ΔT = L<sub>L</sub> · α<sub>L</sub> · ΔT → L<sub>L</sub> = L<sub>K</sub> · α<sub>K</sub> / α<sub>L</sub> = {LK} · {aK} / {aL} = {LL:1} cm.",
        "Stab L mit dem {if:aL > aK|größeren Koeffizienten muss kürzer|kleineren Koeffizienten muss länger} sein. x = |{LK} − {LL:1}| = {x:1} cm.",
        "{if:q == 1|Gefragt ist die Länge von Stab L: {LL:1} cm.|Gefragt ist der Abstand x: {x:1} cm.} (Häufiger Fehler: das Verhältnis umdrehen, L<sub>L</sub> = L<sub>K</sub> · α<sub>L</sub> / α<sub>K</sub>.)",
      ],
    },
    "fiz9-genlesme-grafik-katsayi-siralama": {
      tr: [
        "ΔL = L<sub>0</sub> · α · ΔT olduğundan α = (ΔL / ΔT) / L<sub>0</sub>: grafiğin eğimi ilk boya bölünür.",
        "K: eğim {yK}d / {tK}T, ilk boy {lK}ℓ → α<sub>K</sub> ∝ {yK} / ({tK} · {lK}) = {=yK/tK/lK:3}",
        "L: eğim {yL}d / {tL}T, ilk boy {lL}ℓ → α<sub>L</sub> ∝ {yL} / ({tL} · {lL}) = {=yL/tL/lL:3}",
        "M: eğim {yM}d / {tM}T, ilk boy {lM}ℓ → α<sub>M</sub> ∝ {yM} / ({tM} · {lM}) = {=yM/tM/lM:3}",
        "(Sık hata: yalnız eğime bakmak; uzun çubuk aynı katsayıyla daha çok uzar, bu yüzden ilk boy hesaba katılmalıdır.)",
      ],
      en: [
        "Since ΔL = L<sub>0</sub> · α · ΔT, α = (ΔL / ΔT) / L<sub>0</sub>: divide the slope of the graph by the initial length.",
        "K: slope {yK}d / {tK}T, initial length {lK}ℓ → α<sub>K</sub> ∝ {yK} / ({tK} · {lK}) = {=yK/tK/lK:3}",
        "L: slope {yL}d / {tL}T, initial length {lL}ℓ → α<sub>L</sub> ∝ {yL} / ({tL} · {lL}) = {=yL/tL/lL:3}",
        "M: slope {yM}d / {tM}T, initial length {lM}ℓ → α<sub>M</sub> ∝ {yM} / ({tM} · {lM}) = {=yM/tM/lM:3}",
        "(Common mistake: looking only at the slope; a longer rod with the same coefficient lengthens more, so the initial length must be taken into account.)",
      ],
      de: [
        "Wegen ΔL = L<sub>0</sub> · α · ΔT gilt α = (ΔL / ΔT) / L<sub>0</sub>: Die Steigung wird durch die Anfangslänge geteilt.",
        "K: Steigung {yK}d / {tK}T, Anfangslänge {lK}ℓ → α<sub>K</sub> ∝ {yK} / ({tK} · {lK}) = {=yK/tK/lK:3}",
        "L: Steigung {yL}d / {tL}T, Anfangslänge {lL}ℓ → α<sub>L</sub> ∝ {yL} / ({tL} · {lL}) = {=yL/tL/lL:3}",
        "M: Steigung {yM}d / {tM}T, Anfangslänge {lM}ℓ → α<sub>M</sub> ∝ {yM} / ({tM} · {lM}) = {=yM/tM/lM:3}",
        "(Häufiger Fehler: nur auf die Steigung achten; ein längerer Stab mit gleichem Koeffizienten dehnt sich stärker aus, daher zählt die Anfangslänge.)",
      ],
    },
    "fiz9-genlesme-bimetal-termostat-yargi": {
      tr: [
        "Isıtılınca uzama katsayısı büyük olan metal daha çok uzar. Perçinli şeritte uzun kalan katman dış (dışbükey) yüzde kalır; şerit, katsayısı küçük olan metale doğru bükülür. Soğutulunca katsayısı büyük olan metal daha çok kısalır ve şerit ona doğru bükülür.",
        "Burada α<sub>X</sub> = {aX}, α<sub>Y</sub> = {aY} (×10<sup>−6</sup> 1/°C): katsayısı küçük olan {if:aX < aY|X|Y}. Isıtılınca şerit {if:aX < aY|yukarı (X tarafına)|aşağı (Y tarafına)}, soğutulunca {if:aX < aY|aşağı (Y tarafına)|yukarı (X tarafına)} bükülür → I. yargı {if:s1|doğru|yanlış}, II. yargı {if:s2|doğru|yanlış}.",
        "III. {if:a3 == 1|Katsayılar eşit olsaydı iki katman eşit uzar, şerit bükülmezdi|Dış yüzey daha uzun olan yüzeydir; orada katsayısı büyük olan metal bulunur} → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "On heating, the metal with the larger expansion coefficient lengthens more. In the riveted strip the longer layer ends up on the outer (convex) side, so the strip bends towards the metal with the smaller coefficient. On cooling, the metal with the larger coefficient shortens more and the strip bends towards it.",
        "Here α<sub>X</sub> = {aX}, α<sub>Y</sub> = {aY} (×10<sup>−6</sup> 1/°C): the smaller coefficient is {if:aX < aY|X|Y}'s. Heated, the strip bends {if:aX < aY|up (towards X)|down (towards Y)}; cooled, it bends {if:aX < aY|down (towards Y)|up (towards X)} → statement I is {if:s1|true|false}, statement II is {if:s2|true|false}.",
        "III. {if:a3 == 1|With equal coefficients both layers would lengthen equally and the strip would not bend|The outer surface is the longer one; the metal with the larger coefficient is there} → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Beim Erwärmen dehnt sich das Metall mit dem größeren Ausdehnungskoeffizienten stärker aus. Im vernieteten Streifen liegt die längere Schicht außen (gewölbte Seite); der Streifen biegt sich zum Metall mit dem kleineren Koeffizienten. Beim Abkühlen zieht sich das Metall mit dem größeren Koeffizienten stärker zusammen, und der Streifen biegt sich zu ihm hin.",
        "Hier ist α<sub>X</sub> = {aX}, α<sub>Y</sub> = {aY} (×10<sup>−6</sup> 1/°C): den kleineren Koeffizienten hat {if:aX < aY|X|Y}. Erwärmt biegt sich der Streifen {if:aX < aY|nach oben (zu X)|nach unten (zu Y)}, abgekühlt {if:aX < aY|nach unten (zu Y)|nach oben (zu X)} → Aussage I ist {if:s1|richtig|falsch}, Aussage II ist {if:s2|richtig|falsch}.",
        "III. {if:a3 == 1|Bei gleichen Koeffizienten würden sich beide Schichten gleich ausdehnen, der Streifen bliebe gerade|Die äußere Fläche ist die längere; dort liegt das Metall mit dem größeren Koeffizienten} → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
  });
})();
