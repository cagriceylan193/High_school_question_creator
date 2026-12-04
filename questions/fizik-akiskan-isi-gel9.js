// FİZİK · Açık hava basıncı ve hâl değişimi — Maarif 2026, 9. sınıf (FİZ.9.3.4, FİZ.9.4.3):
//   1) emme pompasıyla bir sıvının en fazla kaç metre yükseltilebileceği (açık hava basıncı, mc),
//   2) erime ve kaynama noktası tablosundan hâl belirleme ve ısıtınca hâl değişimi (tablolu, statements),
//   3) erime sıcaklığındaki üç katı örneği tamamen eritmek için gereken ısıların sıralaması (tablolu, order).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// g = 10 m/s². Adım adım çözümler dosyanın sonundadır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // ---------- 1) Emme pompası: açık hava basıncının yükseltebildiği sıvı sütunu (FİZ.9.3.4) ----------
  // Borunun üstünde tam boşluk: P0 = d · g · h → h = P0 / (d · g).
  // Çeldiriciler: g'yi unutmak, deniz seviyesi basıncını (100 kPa) kullanmak, sıvıyı su sanmak, ikisini birden.
  const SIVI = { tr: ["su", "zeytinyağı", "gliserin", "tuzlu su", "alkol"], en: ["water", "olive oil", "glycerine", "brine", "alcohol"], de: ["Wasser", "Olivenöl", "Glycerin", "Salzwasser", "Alkohol"] };
  QB.add({
    id: "fiz9-basinc-emme-pompasi-en-yuksek-sutun", subject: "fizik", topic: "basinc", grade: 9, level: 2,
    outcome: "FİZ.9.3.4", beceri: ["KB2.10"],
    vars: {
      P0: { values: [96, 90, 85, 84, 81, 80, 76, 75, 72, 70, 64, 60] }, k: { min: 1, max: 5 },
      d: "pick(k, 1000, 900, 1250, 1200, 800)",
      A: "P0 * 1000 / (d * 10)",
      e1: "10 * A", e2: "100000 / (d * 10)", e3: "P0 * 1000 / (1000 * 10)", e4: "100000 / d",
    },
    where: ["abs(10 * A - round(10 * A)) < 0.000001", ...distinct(["A", "e1", "e2", "e3", "e4"], 1)],
    answer: "A", decimals: 1, unit: "m",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Açık hava basıncının {P0} kPa olduğu bir yerde, bir depodaki {if:k == 1|suyu|{if:k == 2|zeytinyağını|{if:k == 3|gliserini|{if:k == 4|tuzlu suyu|alkolü}}}} düşey bir borudan yukarı çekmek için borunun üst ucuna bir emme pompası bağlanıyor. Pompa, borunun üst kısmındaki havayı tamamen boşaltabiliyor. Sıvının özkütlesi {d} kg/m³ olduğuna göre sıvı, depodaki sıvı yüzeyinden en fazla kaç metre yükseğe çıkabilir? (g = 10 m/s²; sıvının buharı önemsizdir.)",
      "At a place where the atmospheric pressure is {P0} kPa, a suction pump is attached to the top of a vertical pipe to draw {if:k == 1|water|{if:k == 2|olive oil|{if:k == 3|glycerine|{if:k == 4|brine|alcohol}}}} up from a tank. The pump can remove all the air from the top of the pipe. The liquid's density is {d} kg/m³. At most how many metres above the liquid surface in the tank can the liquid rise? (g = 10 m/s²; neglect the liquid's vapour.)",
      "An einem Ort mit dem Luftdruck {P0} kPa wird oben an ein senkrechtes Rohr eine Saugpumpe angeschlossen, um {if:k == 1|Wasser|{if:k == 2|Olivenöl|{if:k == 3|Glycerin|{if:k == 4|Salzwasser|Alkohol}}}} aus einem Tank hochzuziehen. Die Pumpe kann die Luft oben im Rohr vollständig entfernen. Die Dichte der Flüssigkeit ist {d} kg/m³. Wie viele Meter über die Flüssigkeitsoberfläche im Tank kann die Flüssigkeit höchstens steigen? (g = 10 m/s²; Dampf der Flüssigkeit vernachlässigen.)",
    ),
  });

  // ---------- 2) Erime / kaynama noktası tablosu (tablolu, FİZ.9.4.3) ----------
  // hâl: 1 katı (T < erime), 2 sıvı (erime < T < kaynama), 3 gaz (T > kaynama). III. yargı: T'den T + ΔT'ye ısıtılınca hâl değişir mi?
  const HAL = { tr: ["katı", "sıvı", "gaz"], en: ["solid", "liquid", "gas"], de: ["fest", "flüssig", "gasförmig"] };
  const hal = (a, t) => `if(${t} < pick(${a}, EX, EY, EZ), 1, if(${t} < pick(${a}, KX, KY, KZ), 2, 3))`;
  const adi = (a) => sel(a, ["X", "Y", "Z"]);
  QB.add({
    id: "fiz9-isi-erime-kaynama-tablo-hal-yargi", subject: "fizik", topic: "isi", grade: 9, level: 1,
    outcome: "FİZ.9.4.3", beceri: ["FBAB8"],
    vars: {
      eX: { min: -12, max: 7 }, eY: { min: -12, max: 7 }, eZ: { min: -12, max: 7 },
      gX: { min: 4, max: 24 }, gY: { min: 4, max: 24 }, gZ: { min: 4, max: 24 },
      Te: { values: [-30, -10, 5, 25, 45, 70] }, x: { values: [5, 10, 15] },
      EX: "10 * eX", EY: "10 * eY", EZ: "10 * eZ", KX: "EX + 10 * gX", KY: "EY + 10 * gY", KZ: "EZ + 10 * gZ",
      a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, a3: "if(a1 == a2, 1, 6 - a1 - a2)",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, o1: { values: [1, 2] }, o2: { values: [1, 2] },
      h1: hal("a1", "Te"), h2: hal("a2", "Te"), h3: hal("a3", "Te"),
      nx: "if(h3 == 1, pick(a3, EX, EY, EZ), pick(a3, KX, KY, KZ))",
      dT: "if(s3, nx - Te + x, if(h3 == 3, 20 + x, nx - Te - x))",
      h4: hal("a3", "(Te + dT)"),
      c1: "if(s1, h1, ((h1 - 1 + o1) % 3) + 1)", c2: "if(s2, h2, ((h2 - 1 + o2) % 3) + 1)",
    },
    where: ["a1 != a2", "abs(Te - EX) >= 5", "abs(Te - EY) >= 5", "abs(Te - EZ) >= 5", "abs(Te - KX) >= 5", "abs(Te - KY) >= 5", "abs(Te - KZ) >= 5",
      "abs(Te + dT - pick(a3, EX, EY, EZ)) >= 5", "abs(Te + dT - pick(a3, KX, KY, KZ)) >= 5", "EX != EY", "EY != EZ", "EX != EZ", "h1 != h2 or h2 != h3", "(h3 != h4) == (s3 == 1)", "dT >= 10", "dT <= 120"],
    statements: [
      { text: T(`${adi("a1")} maddesi {Te} °C sıcaklıkta ${sel("c1", HAL.tr)} hâldedir.`, `At {Te} °C, substance ${adi("a1")} is ${sel("c1", HAL.en)}.`, `Bei {Te} °C ist der Stoff ${adi("a1")} ${sel("c1", HAL.de)}.`), truth: "c1 == h1" },
      { text: T(`${adi("a2")} maddesi {Te} °C sıcaklıkta ${sel("c2", HAL.tr)} hâldedir.`, `At {Te} °C, substance ${adi("a2")} is ${sel("c2", HAL.en)}.`, `Bei {Te} °C ist der Stoff ${adi("a2")} ${sel("c2", HAL.de)}.`), truth: "c2 == h2" },
      { text: T(`${adi("a3")} maddesi {Te} °C sıcaklıktan {=Te+dT} °C sıcaklığa kadar ısıtılırsa hâl değiştirir.`, `If substance ${adi("a3")} is heated from {Te} °C to {=Te+dT} °C, it changes state.`, `Wird der Stoff ${adi("a3")} von {Te} °C auf {=Te+dT} °C erwärmt, ändert er seinen Aggregatzustand.`), truth: "h3 != h4" },
    ],
    text: T(
      "Bir laboratuvarda saf X, Y ve Z maddelerinin normal basınçtaki erime ve kaynama noktaları ölçülerek tabloya yazılmıştır. Üç madde de aynı ortamda {Te} °C sıcaklıkta bekletiliyor. Buna göre,",
      "In a laboratory, the melting and boiling points of the pure substances X, Y and Z at normal pressure were measured and entered in the table. All three are kept in the same room at {Te} °C. Accordingly,",
      "In einem Labor wurden Schmelz- und Siedepunkte der reinen Stoffe X, Y und Z bei Normaldruck gemessen und in die Tabelle eingetragen. Alle drei werden im selben Raum bei {Te} °C aufbewahrt. Demnach:",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 112);
      s.add(f.table(5, 4, [70, 120, 120], 26, [
        [f.t({ tr: "Madde", en: "Substance", de: "Stoff" }), f.t({ tr: "Erime n. (°C)", en: "Melting pt (°C)", de: "Schmelzpkt. (°C)" }), f.t({ tr: "Kaynama n. (°C)", en: "Boiling pt (°C)", de: "Siedepkt. (°C)" })],
        ["X", f.n(v.EX), f.n(v.KX)], ["Y", f.n(v.EY), f.n(v.KY)], ["Z", f.n(v.EZ), f.n(v.KZ)],
      ]));
      return s;
    },
  });

  // ---------- 3) Erime ısısı: üç katı örneği tamamen eritmek (tablolu, FİZ.9.4.3) ----------
  // Q = m · L_e. Yanılgılar: kütlesi büyük olan daha çok ısı ister; erime sıcaklığı yüksek olan daha çok ısı ister.
  const M = { values: [50, 100, 150, 200, 250, 300, 400] }, LE = { values: [60, 100, 150, 200, 250, 330, 400] }, TE = { values: [-40, 0, 80, 160, 230, 330, 660, 1080] };
  QB.add({
    id: "fiz9-isi-erime-isisi-uc-ornek-siralama", subject: "fizik", topic: "isi", grade: 9, level: 2,
    outcome: "FİZ.9.4.3", beceri: ["FBAB8"],
    vars: {
      mK: M, mL: M, mM: M, lK: LE, lL: LE, lM: LE, tK: TE, tL: TE, tM: TE,
      QK: "mK * lK", QL: "mL * lL", QM: "mM * lM",
    },
    where: ["mK != mL", "mL != mM", "mK != mM", "tK != tL", "tL != tM", "tK != tM", "lK != lL or lL != lM",
      "abs(QK - QL) > 0.02 * max(QK, QL)", "abs(QL - QM) > 0.02 * max(QL, QM)", "abs(QK - QM) > 0.02 * max(QK, QM)"],
    items: { K: "QK", L: "QL", M: "QM" },
    lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "tK", L: "tL", M: "tM" }],
    symbol: "Q",
    text: T(
      "Saf K, L ve M katılarından alınan örnekler, her biri kendi erime sıcaklığında ve tamamen katı hâlde bulunuyor. Örneklerin kütleleri, maddelerin erime sıcaklıkları ve erime ısıları tabloda verilmiştir. Her örneği tamamen eritmek için gereken ısı miktarları Q<sub>K</sub>, Q<sub>L</sub> ve Q<sub>M</sub> arasındaki ilişki nedir? (Isı kaybı yoktur.)",
      "Samples of the pure solids K, L and M are each at their own melting temperature and completely solid. The table gives the masses of the samples and the melting temperatures and latent heats of fusion of the substances. How are the amounts of heat Q<sub>K</sub>, Q<sub>L</sub> and Q<sub>M</sub> needed to melt each sample completely related? (No heat is lost.)",
      "Proben der reinen Feststoffe K, L und M befinden sich jeweils bei ihrer eigenen Schmelztemperatur und sind vollständig fest. Die Tabelle nennt die Massen der Proben sowie Schmelztemperaturen und spezifische Schmelzwärmen der Stoffe. Wie verhalten sich die Wärmemengen Q<sub>K</sub>, Q<sub>L</sub> und Q<sub>M</sub>, die zum vollständigen Schmelzen jeder Probe nötig sind? (Keine Wärmeverluste.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 112);
      s.add(f.table(4, 4, [56, 76, 98, 92], 26, [
        [f.t({ tr: "Örnek", en: "Sample", de: "Probe" }), f.t({ tr: "Kütle (g)", en: "Mass (g)", de: "Masse (g)" }), f.t({ tr: "Erime sıc. (°C)", en: "Melting (°C)", de: "Schmelzt. (°C)" }), f.t({ tr: "Erime ısısı", en: "L_f (J/g)", de: "L_f (J/g)" })],
        ["K", f.n(v.mK), f.n(v.tK), f.n(v.lK) + (f.lang === "tr" ? " J/g" : "")],
        ["L", f.n(v.mL), f.n(v.tL), f.n(v.lL) + (f.lang === "tr" ? " J/g" : "")],
        ["M", f.n(v.mM), f.n(v.tM), f.n(v.lM) + (f.lang === "tr" ? " J/g" : "")],
      ]));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  const halAdi = (l, k) => sel(k, HAL[l]);
  QB.solve({
    "fiz9-basinc-emme-pompasi-en-yuksek-sutun": {
      tr: [
        "Pompa borunun üstündeki havayı boşaltınca sıvıyı yukarı iten tek şey depodaki sıvı yüzeyine etki eden açık hava basıncıdır.",
        "Sıvı, sütununun tabana yaptığı basınç açık hava basıncına eşit olana kadar yükselir: P<sub>0</sub> = d · g · h.",
        "h = P<sub>0</sub> / (d · g) = {=P0*1000} / ({d} · 10) = {A} m. (Deniz seviyesindeki 100 kPa ya da suyun özkütlesi kullanılmamalı; verilen değerler kullanılır.)",
      ],
      en: [
        "Once the pump empties the top of the pipe, the only thing pushing the liquid up is the atmospheric pressure on the liquid surface in the tank.",
        "The liquid rises until the pressure of its column equals the atmospheric pressure: P<sub>0</sub> = d · g · h.",
        "h = P<sub>0</sub> / (d · g) = {=P0*1000} / ({d} · 10) = {A} m. (Use the given values, not 100 kPa at sea level or the density of water.)",
      ],
      de: [
        "Wenn die Pumpe das Rohr oben leer pumpt, drückt nur noch der Luftdruck auf die Flüssigkeitsoberfläche im Tank die Flüssigkeit nach oben.",
        "Die Flüssigkeit steigt, bis der Druck ihrer Säule gleich dem Luftdruck ist: P<sub>0</sub> = d · g · h.",
        "h = P<sub>0</sub> / (d · g) = {=P0*1000} / ({d} · 10) = {A} m. (Die gegebenen Werte verwenden, nicht 100 kPa auf Meereshöhe oder die Dichte von Wasser.)",
      ],
    },
    "fiz9-isi-erime-kaynama-tablo-hal-yargi": {
      tr: [
        "Sıcaklık erime noktasının altındaysa madde katı, erime ile kaynama noktası arasındaysa sıvı, kaynama noktasının üstündeyse gazdır.",
        `I. ${adi("a1")}: {Te} °C → ${halAdi("tr", "h1")}. Yargı {if:c1 == h1|doğru|yanlış}.`,
        `II. ${adi("a2")}: {Te} °C → ${halAdi("tr", "h2")}. Yargı {if:c2 == h2|doğru|yanlış}.`,
        `III. ${adi("a3")}: {Te} °C'de ${halAdi("tr", "h3")}, {=Te+dT} °C'de ${halAdi("tr", "h4")}. {if:h3 != h4|Arada erime ya da kaynama noktası olduğu için hâl değişir; yargı doğru.|Arada erime ya da kaynama noktası olmadığından hâl değişmez; yargı yanlış.}`,
      ],
      en: [
        "Below the melting point a substance is solid, between the melting and boiling points liquid, above the boiling point gas.",
        `I. ${adi("a1")}: {Te} °C → ${halAdi("en", "h1")}. Statement {if:c1 == h1|true|false}.`,
        `II. ${adi("a2")}: {Te} °C → ${halAdi("en", "h2")}. Statement {if:c2 == h2|true|false}.`,
        `III. ${adi("a3")}: ${halAdi("en", "h3")} at {Te} °C, ${halAdi("en", "h4")} at {=Te+dT} °C. {if:h3 != h4|A melting or boiling point lies in between, so it changes state; true.|No melting or boiling point lies in between, so no change of state; false.}`,
      ],
      de: [
        "Unter dem Schmelzpunkt ist ein Stoff fest, zwischen Schmelz- und Siedepunkt flüssig, über dem Siedepunkt gasförmig.",
        `I. ${adi("a1")}: {Te} °C → ${halAdi("de", "h1")}. Aussage {if:c1 == h1|richtig|falsch}.`,
        `II. ${adi("a2")}: {Te} °C → ${halAdi("de", "h2")}. Aussage {if:c2 == h2|richtig|falsch}.`,
        `III. ${adi("a3")}: bei {Te} °C ${halAdi("de", "h3")}, bei {=Te+dT} °C ${halAdi("de", "h4")}. {if:h3 != h4|Dazwischen liegt ein Schmelz- oder Siedepunkt, der Zustand ändert sich; richtig.|Dazwischen liegt kein Schmelz- oder Siedepunkt, keine Zustandsänderung; falsch.}`,
      ],
    },
    "fiz9-isi-erime-isisi-uc-ornek-siralama": {
      tr: [
        "Erime sıcaklığındaki bir katıyı tamamen eritmek için gereken ısı Q = m · L<sub>e</sub> bağıntısıyla bulunur; sıcaklık değişmediği için erime sıcaklığının değeri hesaba girmez.",
        "Q<sub>K</sub> = {mK} · {lK} = {QK} J, Q<sub>L</sub> = {mL} · {lL} = {QL} J, Q<sub>M</sub> = {mM} · {lM} = {QM} J.",
        "Isı miktarları büyükten küçüğe sıralanır. (Yalnız kütleye ya da erime sıcaklığına bakmak yanlış sonuç verebilir.)",
      ],
      en: [
        "The heat needed to melt a solid that is at its melting temperature is Q = m · L<sub>f</sub>; the temperature does not change, so the value of the melting temperature plays no part.",
        "Q<sub>K</sub> = {mK} · {lK} = {QK} J, Q<sub>L</sub> = {mL} · {lL} = {QL} J, Q<sub>M</sub> = {mM} · {lM} = {QM} J.",
        "Order the amounts of heat from largest to smallest. (Looking only at the mass or the melting temperature can give a wrong order.)",
      ],
      de: [
        "Die Wärme zum vollständigen Schmelzen eines Feststoffs bei seiner Schmelztemperatur ist Q = m · L<sub>f</sub>; die Temperatur ändert sich nicht, daher spielt der Wert der Schmelztemperatur keine Rolle.",
        "Q<sub>K</sub> = {mK} · {lK} = {QK} J, Q<sub>L</sub> = {mL} · {lL} = {QL} J, Q<sub>M</sub> = {mM} · {lM} = {QM} J.",
        "Die Wärmemengen der Größe nach ordnen. (Nur auf Masse oder Schmelztemperatur zu achten, kann eine falsche Reihenfolge ergeben.)",
      ],
    },
  });
})();
