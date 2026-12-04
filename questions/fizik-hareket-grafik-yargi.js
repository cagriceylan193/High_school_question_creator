// FİZİK · Sabit ivmeli hareket grafikleri — 3. tur kalıplar (Maarif 2026, 10. sınıf Kuvvet ve Hareket:
//   FİZ.10.1.2 ivme ve hız değişimi, FİZ.10.1.3 hareket grafiklerinden matematiksel model; eski programda 9. sınıf → TYT).
//   Dört aralıklı hız–zaman grafiğinde yön değiştirme, ivme büyüklüğü, hızlanma/yavaşlama ve yer değiştirme
//   yargıları (şekilli), ivme–zaman grafiğinden oyuncak arabanın son hızı (şekilli).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "hareket", grade: 9, ...t });
  const flat = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // ---------- 1) Hız–zaman grafiği yargıları (dört eşit aralık) ----------
  // Aralık i (0–3): [i·T, (i+1)·T]; uçlardaki hızlar k_i · u. k1…k4 sıfır değil (yön değişimi aralık içinde olur).
  const P = (i, xs) => `pick(${i} + 1, ${xs.join(", ")})`;
  const PROD = ["k0 * k1", "k1 * k2", "k2 * k3", "k3 * k4"];
  const DK = ["k1 - k0", "k2 - k1", "k3 - k2", "k4 - k3"];
  const AK = ["abs(k0)", "abs(k1)", "abs(k2)", "abs(k3)"], BK = ["abs(k1)", "abs(k2)", "abs(k3)", "abs(k4)"];
  const iv = (i) => `{=${i}*T}–{=(${i}+1)*T} s`;
  add({
    id: "fiz10-hareket-vt-dort-aralik-yargi", level: 2,
    outcome: "FİZ.10.1.3", beceri: ["KB2.14"],
    vars: {
      u: { values: [2, 4, 5, 10] }, T: { values: [2, 3, 4, 5, 10] },
      k0: { values: [-2, -1, 0, 1, 2, 3] },
      k1: { values: [-3, -2, -1, 1, 2, 3] }, k2: { values: [-3, -2, -1, 1, 2, 3] },
      k3: { values: [-3, -2, -1, 1, 2, 3] }, k4: { values: [-3, -2, -1, 1, 2, 3] },
      a1: { values: [1, 2] }, i1: { min: 0, max: 3 }, s1: { values: [0, 1] },
      i2: { min: 0, max: 2 }, j2: { min: "i2 + 1", max: 3 }, s2: { values: [0, 1] },
      a3: { values: [1, 2] }, i3: { min: 0, max: 3 }, s3: { values: [0, 1] },
      nc: "(k0 * k1 < 0) + (k1 * k2 < 0) + (k2 * k3 < 0) + (k3 * k4 < 0)",
      nshow: "if(s1, nc, nc + 1)",
      area: "k0 / 2 + k1 + k2 + k3 + k4 / 2",
      dA: `abs(${P("i2", DK)})`, dB: `abs(${P("j2", DK)})`,
      pr3: P("i3", PROD), A3: P("i3", AK), B3: P("i3", BK),
      kmin: "min(0, min(k0, min(k1, min(k2, min(k3, k4)))))", kmax: "max(0, max(k0, max(k1, max(k2, max(k3, k4)))))",
    },
    where: [
      "dA != dB",
      "if(a3 == 1, pr3 >= 0 and A3 != B3, area != 0)",
      "nc >= 1", "kmax > 0",
      "k1 != k2 or k2 != k3",
    ],
    statements: [
      {
        text: T(
          `{if:a1 == 1|Araç ${iv("i1")} aralığında hareket yönünü değiştirmiştir.|Araç 0–{=4*T} s aralığında hareket yönünü {nshow} kez değiştirmiştir.}`,
          `{if:a1 == 1|The car changes its direction of motion during ${iv("i1")}.|The car changes its direction of motion {nshow} time(s) between 0 and {=4*T} s.}`,
          `{if:a1 == 1|Das Auto ändert im Zeitraum ${iv("i1")} seine Bewegungsrichtung.|Das Auto ändert zwischen 0 und {=4*T} s {nshow}-mal seine Bewegungsrichtung.}`,
        ),
        truth: `if(a1 == 1, ${P("i1", PROD)} < 0, s1)`,
      },
      {
        text: T(
          `${iv("i2")} aralığındaki ivmenin büyüklüğü, ${iv("j2")} aralığındakinden {if:s2|büyüktür|küçüktür}.`,
          `The magnitude of the acceleration during ${iv("i2")} is {if:s2|greater|smaller} than during ${iv("j2")}.`,
          `Der Betrag der Beschleunigung im Zeitraum ${iv("i2")} ist {if:s2|größer|kleiner} als im Zeitraum ${iv("j2")}.`,
        ),
        truth: "if(s2, dA > dB, dA < dB)",
      },
      {
        text: T(
          `{if:a3 == 1|Araç ${iv("i3")} aralığında {if:s3|hızlanmıştır|yavaşlamıştır}.|Aracın 0–{=4*T} s aralığındaki yer değiştirmesi {if:s3|+x|−x} yönündedir.}`,
          `{if:a3 == 1|The car {if:s3|speeds up|slows down} during ${iv("i3")}.|The displacement of the car between 0 and {=4*T} s is in the {if:s3|+x|−x} direction.}`,
          `{if:a3 == 1|Das Auto wird im Zeitraum ${iv("i3")} {if:s3|schneller|langsamer}.|Die Verschiebung des Autos zwischen 0 und {=4*T} s zeigt in {if:s3|+x|−x}-Richtung.}`,
        ),
        truth: "if(a3 == 1, if(s3, B3 > A3, B3 < A3), if(s3, area > 0, area < 0))",
      },
    ],
    // yanılgı: "hız azalıyorsa yön değişmiştir / ivme negatifse yavaşlar" — hız değerinin işaretine değil, eğime bakmak
    lures: [[`if(a1 == 1, ${P("i1", DK)} < 0, 1 - s1)`, "if(s2, dA > dB, dA < dB)", `if(a3 == 1, if(s3, ${P("i3", DK)} > 0, ${P("i3", DK)} < 0), if(s3, area > 0, area < 0))`]],
    text: T(
      "Doğrusal bir yolda hareket eden bir aracın hız–zaman grafiği şekildeki gibidir (hızın pozitif değerleri +x yönünü gösterir). Buna göre,",
      "The graph shows the velocity of a car moving along a straight road as a function of time (positive velocities point in the +x direction). Accordingly,",
      "Das Diagramm zeigt die Geschwindigkeit eines Autos, das sich auf einer geraden Straße bewegt, in Abhängigkeit von der Zeit (positive Werte zeigen in +x-Richtung). Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 230);
      const ks = [v.k0, v.k1, v.k2, v.k3, v.k4];
      const lo = v.kmin * v.u, hi = v.kmax * v.u;
      const ticks = [...new Set(ks.filter((k) => k !== 0).map((k) => k * v.u))];
      s.add(f.graph({
        x: 58, y: 26, w: 230, h: 170, xmax: 4.3 * v.T, ymin: lo < 0 ? lo * 1.2 : 0, ymax: hi * 1.2,
        xticks: [v.T, 2 * v.T, 3 * v.T, 4 * v.T], yticks: ticks, fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "t (s)", yLabel: "v (m/s)",
        pts: ks.map((k, i) => [i * v.T, k * v.u]),
      }));
      return s;
    },
  });

  // ---------- 2) İvme–zaman grafiğinden son hız ----------
  add({
    id: "fiz10-hareket-at-grafik-son-hiz", level: 2,
    outcome: "FİZ.10.1.2", beceri: ["FBAB10"],
    vars: {
      v0: { values: [2, 3, 4, 5, 6, 8, 10] },
      a1: { values: [1, 2, 3, 4, 5] },
      t1: { values: [2, 3, 4, 5] }, g2: { values: [1, 2, 3, 4] }, g3: { values: [2, 3, 4, 5] },
      a3: { values: [-4, -3, -2, -1, 1, 2] },
      t2: "t1 + g2", t3: "t2 + g3",
      v: "v0 + a1 * t1 + a3 * g3",
      d1: "v0 + a1 * t1 - a3 * g3",          // son aralıktaki ivmenin işareti yok sayıldı
      d2: "a1 * t1 + a3 * g3",               // ilk hız unutuldu
      d3: "v0 + a1 * t1 + a3 * t3",          // son aralığın süresi yerine bitiş anı kullanıldı
      d4: "v0 + a1 * t2 + a3 * g3",          // ivme ara bölgede de sürüyor sanıldı
    },
    where: ["v > 0", "d1 > 0", "d2 > 0", "d3 > 0", "d4 > 0", ...distinct(["v", "d1", "d2", "d3", "d4"], 0)],
    answer: "v", decimals: 0, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Düz bir koridorda +x yönünde hareket eden uzaktan kumandalı bir oyuncak arabanın t = 0 anındaki hızı +{v0} m/s'dir. Arabanın ivme–zaman grafiği şekildeki gibidir. Buna göre arabanın t = {t3} s anındaki hızı kaç m/s'dir?",
      "A remote-controlled toy car moving in the +x direction along a straight corridor has a velocity of +{v0} m/s at t = 0. The graph shows its acceleration as a function of time. What is the velocity of the toy car at t = {t3} s, in m/s?",
      "Ein ferngesteuertes Spielzeugauto, das sich auf einem geraden Flur in +x-Richtung bewegt, hat zur Zeit t = 0 die Geschwindigkeit +{v0} m/s. Das Diagramm zeigt seine Beschleunigung in Abhängigkeit von der Zeit. Welche Geschwindigkeit in m/s hat das Auto zur Zeit t = {t3} s?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 210);
      const hi = Math.max(v.a1, v.a3, 0), lo = Math.min(v.a3, 0);
      s.add(f.graph({
        x: 58, y: 26, w: 230, h: lo < 0 ? 150 : 130, xmax: v.t3 * 1.1, ymin: lo < 0 ? lo * 1.35 : 0, ymax: hi * 1.3,
        xticks: [v.t1, v.t2, v.t3], yticks: v.a3 === v.a1 ? [v.a1] : [v.a1, v.a3], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "t (s)", yLabel: "a (m/s²)",
        pts: [[0, v.a1], [v.t1, v.a1], [v.t1, 0], [v.t2, 0], [v.t2, v.a3], [v.t3, v.a3], [v.t3, 0]],
      }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz10-hareket-vt-dort-aralik-yargi": {
      tr: [
        "Grafikten uç hızlar: t = 0, {T}, {=2*T}, {=3*T}, {=4*T} s anlarında v = {=k0*u}, {=k1*u}, {=k2*u}, {=k3*u}, {=k4*u} m/s.",
        "Yön değişimi hızın işaret değiştirmesidir (grafik zaman eksenini keser); hızın azalması tek başına yön değişimi değildir. Bu grafikte yön {nc} kez değişir.",
        "İvme, grafiğin eğimidir: aralıklardaki hız değişimleri {=(k1-k0)*u}, {=(k2-k1)*u}, {=(k3-k2)*u}, {=(k4-k3)*u} m/s, her biri {T} s'de. İvmenin büyüklüğü eğimin mutlak değeridir.",
        "Hızlanma/yavaşlama sürat (|v|) ile belirlenir: |v| artıyorsa hızlanır, azalıyorsa yavaşlar; ivmenin işareti tek başına belirlemez.",
        "Yer değiştirme, grafiğin altındaki işaretli alandır: Δx = {T} · {u} · ({k0}/2 + {k1} + {k2} + {k3} + {k4}/2) = {=T*u*area} m.",
        "I. {if:if(a1 == 1, " + P("i1", PROD) + " < 0, s1)|doğru|yanlış}; II. {if:if(s2, dA > dB, dA < dB)|doğru|yanlış}; III. {if:if(a3 == 1, if(s3, B3 > A3, B3 < A3), if(s3, area > 0, area < 0))|doğru|yanlış}.",
      ],
      en: [
        "From the graph: at t = 0, {T}, {=2*T}, {=3*T}, {=4*T} s the velocity is {=k0*u}, {=k1*u}, {=k2*u}, {=k3*u}, {=k4*u} m/s.",
        "A change of direction means the velocity changes sign (the graph crosses the time axis); a decreasing velocity alone is not a change of direction. Here the direction changes {nc} time(s).",
        "Acceleration is the slope of the graph: the changes of velocity in the intervals are {=(k1-k0)*u}, {=(k2-k1)*u}, {=(k3-k2)*u}, {=(k4-k3)*u} m/s, each in {T} s. Its magnitude is the absolute value of the slope.",
        "Speeding up or slowing down is decided by the speed |v|: if |v| increases the car speeds up, if it decreases the car slows down; the sign of the acceleration alone does not decide it.",
        "Displacement is the signed area under the graph: Δx = {T} · {u} · ({k0}/2 + {k1} + {k2} + {k3} + {k4}/2) = {=T*u*area} m.",
        "I. {if:if(a1 == 1, " + P("i1", PROD) + " < 0, s1)|true|false}; II. {if:if(s2, dA > dB, dA < dB)|true|false}; III. {if:if(a3 == 1, if(s3, B3 > A3, B3 < A3), if(s3, area > 0, area < 0))|true|false}.",
      ],
      de: [
        "Aus dem Diagramm: zu den Zeiten t = 0, {T}, {=2*T}, {=3*T}, {=4*T} s ist v = {=k0*u}, {=k1*u}, {=k2*u}, {=k3*u}, {=k4*u} m/s.",
        "Ein Richtungswechsel bedeutet einen Vorzeichenwechsel der Geschwindigkeit (der Graph schneidet die Zeitachse); eine abnehmende Geschwindigkeit allein ist kein Richtungswechsel. Hier wechselt die Richtung {nc}-mal.",
        "Die Beschleunigung ist die Steigung des Graphen: Geschwindigkeitsänderungen in den Zeiträumen {=(k1-k0)*u}, {=(k2-k1)*u}, {=(k3-k2)*u}, {=(k4-k3)*u} m/s, jeweils in {T} s. Ihr Betrag ist der Betrag der Steigung.",
        "Schneller oder langsamer wird das Auto je nach Betrag |v|: nimmt |v| zu, wird es schneller, nimmt |v| ab, wird es langsamer; das Vorzeichen der Beschleunigung allein entscheidet das nicht.",
        "Die Verschiebung ist die vorzeichenbehaftete Fläche unter dem Graphen: Δx = {T} · {u} · ({k0}/2 + {k1} + {k2} + {k3} + {k4}/2) = {=T*u*area} m.",
        "I. {if:if(a1 == 1, " + P("i1", PROD) + " < 0, s1)|richtig|falsch}; II. {if:if(s2, dA > dB, dA < dB)|richtig|falsch}; III. {if:if(a3 == 1, if(s3, B3 > A3, B3 < A3), if(s3, area > 0, area < 0))|richtig|falsch}.",
      ],
    },
    "fiz10-hareket-at-grafik-son-hiz": {
      tr: [
        "İvme–zaman grafiğinin altındaki alan hız değişimini verir: Δv = a · Δt (eksenin altındaki alan negatiftir).",
        "0–{t1} s: Δv<sub>1</sub> = {a1} · {t1} = {=a1*t1} m/s. {t1}–{t2} s: a = 0, hız değişmez (araba durmaz, sabit hızla gider).",
        "{t2}–{t3} s: Δv<sub>3</sub> = ({a3}) · {g3} = {=a3*g3} m/s.",
        "v = v<sub>0</sub> + Δv<sub>1</sub> + Δv<sub>3</sub> = {v0} + {=a1*t1} + ({=a3*g3}) = {v} m/s.",
      ],
      en: [
        "The area under the acceleration–time graph gives the change of velocity: Δv = a · Δt (area below the axis is negative).",
        "0–{t1} s: Δv<sub>1</sub> = {a1} · {t1} = {=a1*t1} m/s. {t1}–{t2} s: a = 0, the velocity does not change (the car does not stop, it moves at constant velocity).",
        "{t2}–{t3} s: Δv<sub>3</sub> = ({a3}) · {g3} = {=a3*g3} m/s.",
        "v = v<sub>0</sub> + Δv<sub>1</sub> + Δv<sub>3</sub> = {v0} + {=a1*t1} + ({=a3*g3}) = {v} m/s.",
      ],
      de: [
        "Die Fläche unter dem Beschleunigung-Zeit-Graphen ist die Geschwindigkeitsänderung: Δv = a · Δt (Fläche unter der Achse ist negativ).",
        "0–{t1} s: Δv<sub>1</sub> = {a1} · {t1} = {=a1*t1} m/s. {t1}–{t2} s: a = 0, die Geschwindigkeit ändert sich nicht (das Auto hält nicht an, es fährt gleichförmig).",
        "{t2}–{t3} s: Δv<sub>3</sub> = ({a3}) · {g3} = {=a3*g3} m/s.",
        "v = v<sub>0</sub> + Δv<sub>1</sub> + Δv<sub>3</sub> = {v0} + {=a1*t1} + ({=a3*g3}) = {v} m/s.",
      ],
    },
  });
})();
