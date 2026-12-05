// FİZİK · Termometreler ve sıcaklık ölçekleri — yalnız TYT (_mufredat.js → 0; 9. sınıf Maarif havuzuna bağlanmaz):
//   1) ev yapımı ölçeksiz alkol termometresinde sütun uzunluğu ↔ °C (mc),
//   2) X termometresi – Celsius grafiği: iki termometrenin aynı değeri gösterdiği sıcaklık / 100 °C'deki okuma (grafikli, mc),
//   3) °C, K ve °F arasında sıcaklık ve sıcaklık farkı dönüşümleri (statements).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Doğrusal ölçek: (X − X_donma) / (X_kaynama − X_donma) her termometrede aynıdır.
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

  // ---------- 1) Ev yapımı alkol termometresi (mc) ----------
  // q = 1: sütun uzunluğundan sıcaklık; q = 2: sıcaklıktan sütun uzunluğu.
  // Çeldiriciler: donma noktasındaki uzunluğu çıkarmamak, aralığa bölmemek, ölçeği tersten okumak.
  add({
    id: "fiz9-termometre-ev-yapimi-sutun", level: 2,
    vars: {
      q: { values: [1, 2] },
      a: { values: [2, 3, 4, 5, 6] }, w: { values: [10, 16, 20, 25, 40, 50] },
      t: { values: [-20, -15, -10, 15, 20, 25, 30, 35, 40, 45, 60, 70, 75, 80, 90] },
      b: "a + w", c: "a + w * t / 100",
      A: "if(q == 1, t, c)",
      d1: "if(q == 1, 100 * c / b, w * t / 100)",
      d2: "if(q == 1, c - a, b * t / 100)",
      d3: "if(q == 1, 100 * (c - a) / b, b - w * t / 100)",
      d4: "if(q == 1, 100 - t, a + b * t / 100)",
    },
    where: [isInt("10 * c"), "c >= 0.5", ...distinct(["A", "d1", "d2", "d3", "d4"], 1)],
    answer: "A", decimals: 1, unit: "",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir öğrenci, ince bir cam boruya renklendirilmiş alkol doldurarak üzerinde hiçbir çizgi olmayan bir termometre yapıyor. Termometreyi deniz seviyesinde buzlu suya daldırınca alkol sütununun haznenin üstünden itibaren uzunluğu {a} cm, kaynayan suya daldırınca {b} cm oluyor. Sütun uzunluğunun sıcaklıkla doğrusal değiştiği kabul edildiğine göre {if:q == 1|sütun uzunluğu {c} cm iken ortamın sıcaklığı kaç °C'dir?|ortamın sıcaklığı {t} °C iken sütun uzunluğu kaç cm olur?}",
      "A student fills a thin glass tube with coloured alcohol and makes a thermometer with no markings on it. At sea level, when the thermometer is put in ice water the alcohol column above the bulb is {a} cm long, and in boiling water it is {b} cm long. Assuming the column length changes linearly with temperature, {if:q == 1|what is the temperature, in °C, when the column is {c} cm long?|how long, in cm, is the column when the temperature is {t} °C?}",
      "Eine Schülerin füllt ein dünnes Glasrohr mit gefärbtem Alkohol und baut so ein Thermometer ohne Skala. Auf Meereshöhe ist die Alkoholsäule über dem Vorratsgefäß in Eiswasser {a} cm lang, in siedendem Wasser {b} cm. Angenommen, die Säulenlänge ändert sich linear mit der Temperatur: {if:q == 1|Welche Temperatur in °C herrscht, wenn die Säule {c} cm lang ist?|Wie lang ist die Säule in cm bei einer Temperatur von {t} °C?}",
    ),
  });

  // ---------- 2) X termometresi – Celsius grafiği (grafikli, mc) ----------
  // X = X0 + k · C (doğrusal). q = 1: X = C olan sıcaklık; q = 2: 100 °C'de X termometresinin okuması.
  add({
    id: "fiz9-termometre-x-celsius-grafik", level: 3,
    vars: {
      q: { values: [1, 2] },
      k: { values: [0.5, 1.5, 2, 2.5, 3, 4] },
      X0: { values: [-40, -30, -20, -10, 10, 20, 30, 40, 50, 60] },
      C2: { values: [20, 40, 50] },
      X2: "X0 + k * C2",
      Ce: "X0 / (1 - k)",
      A: "if(q == 1, Ce, X0 + 100 * k)",
      d1: "if(q == 1, X0 / (k - 1), 100 * k)",
      d2: "if(q == 1, X0 / k, X0 + 100 / k)",
      d3: "if(q == 1, -X0 * k, (X0 + 100) * k)",
      d4: "if(q == 1, X0 / (1 + k), X2 + 100)",
    },
    where: [isInt("X2"), isInt("10 * Ce"), "abs(Ce) <= 200", "X2 != 0", ...distinct(["A", "d1", "d2", "d3", "d4"], 1)],
    answer: "A", decimals: 1, unit: "",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir laboratuvarda ölçeği farklı olan bir X termometresi, bir Celsius termometresiyle karşılaştırılıyor. İki termometrenin aynı ortamlarda gösterdiği değerler arasındaki ilişki grafikteki gibi doğrusaldır. Buna göre {if:q == 1|iki termometre hangi sıcaklıkta aynı sayıyı gösterir? (Cevabı °C cinsinden veriniz.)|deniz seviyesinde kaynayan suyun sıcaklığını X termometresi kaç °X olarak gösterir?}",
      "In a laboratory, an X thermometer with a different scale is compared with a Celsius thermometer. The readings of the two thermometers in the same surroundings are related linearly as shown in the graph. {if:q == 1|At what temperature do the two thermometers show the same number? (Give the answer in °C.)|What does the X thermometer read, in °X, for water boiling at sea level?}",
      "In einem Labor wird ein X-Thermometer mit anderer Skala mit einem Celsius-Thermometer verglichen. Die Anzeigen beider Thermometer in derselben Umgebung hängen linear zusammen, wie das Diagramm zeigt. {if:q == 1|Bei welcher Temperatur zeigen beide Thermometer dieselbe Zahl an? (Antwort in °C.)|Was zeigt das X-Thermometer in °X für Wasser an, das auf Meereshöhe siedet?}",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 210);
      const ymin = Math.min(0, v.X0, v.X2), ymax = Math.max(0, v.X0, v.X2);
      const pad = (ymax - ymin) * 0.15;
      const o = { x: 60, y: 22, w: 200, h: 150, xmax: v.C2 * 1.25, ymin: ymin < 0 ? ymin - pad : 0, ymax: ymax + pad };
      s.add(f.graph({ ...o, xticks: [v.C2], yticks: [v.X0, v.X2].filter((y) => y !== 0), xLabel: "°C", yLabel: "°X",
        fx: (t) => f.n(t), fy: (y) => f.n(y), pts: [[0, v.X0], [v.C2, v.X2], [o.xmax, v.X0 + v.k * o.xmax]] }));
      const X = (t) => o.x + (t / o.xmax) * o.w, Y = (y) => o.y + o.h - ((y - o.ymin) / (o.ymax - o.ymin)) * o.h;
      s.add(f.dot(X(0), Y(v.X0), 3.5), f.dot(X(v.C2), Y(v.X2), 3.5));
      return s;
    },
  });

  // ---------- 3) °C, K ve °F dönüşümleri (statements) ----------
  // Yanılgılı öğrenci sıcaklık FARKINI dönüştürürken de ölçek sabitini (273 ya da 32) ekler: I'de ters karar.
  add({
    id: "fiz9-termometre-c-k-f-yargi", level: 2,
    vars: {
      a1: { values: [1, 2] }, a2: { values: [1, 2] },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      d: { values: [5, 10, 20, 25, 40, 50] },
      c: { values: [-45, -40, -20, -10, 10, 15, 25, 35, 40, 45, 60, 80, 90] },   // ±45 ve 90: 5c/9 + 32 (a2 = 2) tam sayı
      TK: { values: [250, 263, 288, 300, 310, 353] },
      F: "9 * c / 5 + 32", Fw: "if(a2 == 1, 9 * c / 5, 5 * c / 9 + 32)",
    },
    where: ["s2 == 1 or " + isInt("Fw")],                                      // Fw yalnız s2 = 0 iken yazılır
    statements: [
      { text: T("{if:a1 == 1|Bir cismin sıcaklığı {d} °C arttığında Kelvin ölçeğindeki artış {if:s1|{d}|{=d+273}} K olur.|Bir cismin sıcaklığı {d} °C arttığında Fahrenheit ölçeğindeki artış {if:s1|{=9*d/5}|{=9*d/5+32}} °F olur.}",
        "{if:a1 == 1|When the temperature of a body rises by {d} °C, the rise on the Kelvin scale is {if:s1|{d}|{=d+273}} K.|When the temperature of a body rises by {d} °C, the rise on the Fahrenheit scale is {if:s1|{=9*d/5}|{=9*d/5+32}} °F.}",
        "{if:a1 == 1|Steigt die Temperatur eines Körpers um {d} °C, so steigt sie auf der Kelvin-Skala um {if:s1|{d}|{=d+273}} K.|Steigt die Temperatur eines Körpers um {d} °C, so steigt sie auf der Fahrenheit-Skala um {if:s1|{=9*d/5}|{=9*d/5+32}} °F.}"), truth: "s1" },
      { text: T("{c} °C sıcaklığındaki bir ortamın sıcaklığı Fahrenheit ölçeğinde {if:s2|{F}|{Fw}} °F olarak okunur.",
        "A place at {c} °C has a temperature of {if:s2|{F}|{Fw}} °F on the Fahrenheit scale.",
        "Ein Ort mit {c} °C hat auf der Fahrenheit-Skala eine Temperatur von {if:s2|{F}|{Fw}} °F."), truth: "s2" },
      { text: T("Kelvin ölçeğinde {TK} K olan bir sıcaklık, Celsius ölçeğinde {if:s3|{=TK-273}|{=TK+273}} °C olarak okunur.",
        "A temperature of {TK} K reads {if:s3|{=TK-273}|{=TK+273}} °C on the Celsius scale.",
        "Eine Temperatur von {TK} K entspricht auf der Celsius-Skala {if:s3|{=TK-273}|{=TK+273}} °C."), truth: "s3" },
    ],
    lures: [["1 - s1", "if((1 - s1) + s2 + s3 == 0, 1, s2)", "s3"]],   // yalnız I doğruyken yanılgı boş kalmasın
    text: T(
      "Deniz seviyesinde suyun donma ve kaynama sıcaklıkları Celsius ölçeğinde 0 °C ve 100 °C, Kelvin ölçeğinde 273 K ve 373 K, Fahrenheit ölçeğinde 32 °F ve 212 °F'tir. Buna göre,",
      "At sea level, water freezes and boils at 0 °C and 100 °C on the Celsius scale, at 273 K and 373 K on the Kelvin scale, and at 32 °F and 212 °F on the Fahrenheit scale.",
      "Auf Meereshöhe gefriert und siedet Wasser bei 0 °C und 100 °C (Celsius), bei 273 K und 373 K (Kelvin) und bei 32 °F und 212 °F (Fahrenheit).",
    ),
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-termometre-ev-yapimi-sutun": {
      tr: [
        "Donma noktasında sütun {a} cm, kaynama noktasında {b} cm'dir; 100 °C'lik aralık {b} − {a} = {w} cm'lik uzamaya karşılık gelir.",
        "Doğrusal ölçek: (ℓ − {a}) / {w} = (t − 0) / 100.",
        "{if:q == 1|t = 100 · ({c} − {a}) / {w} = {t} °C.|ℓ = {a} + {w} · {t} / 100 = {c} cm.}",
        "(Sık hatalar: donma noktasındaki {a} cm'yi çıkarmamak ya da eklememek; uzunluğu 100'e değil toplam boya oranlamak.)",
      ],
      en: [
        "The column is {a} cm at the freezing point and {b} cm at the boiling point; the 100 °C interval corresponds to {b} − {a} = {w} cm.",
        "Linear scale: (ℓ − {a}) / {w} = (t − 0) / 100.",
        "{if:q == 1|t = 100 · ({c} − {a}) / {w} = {t} °C.|ℓ = {a} + {w} · {t} / 100 = {c} cm.}",
        "(Common mistakes: forgetting to subtract or add the {a} cm at the freezing point; scaling with the total length instead of the interval.)",
      ],
      de: [
        "Beim Gefrierpunkt ist die Säule {a} cm, beim Siedepunkt {b} cm lang; das Intervall von 100 °C entspricht {b} − {a} = {w} cm.",
        "Lineare Skala: (ℓ − {a}) / {w} = (t − 0) / 100.",
        "{if:q == 1|t = 100 · ({c} − {a}) / {w} = {t} °C.|ℓ = {a} + {w} · {t} / 100 = {c} cm.}",
        "(Häufige Fehler: die {a} cm am Gefrierpunkt nicht abziehen bzw. addieren; mit der Gesamtlänge statt mit dem Intervall rechnen.)",
      ],
    },
    "fiz9-termometre-x-celsius-grafik": {
      tr: [
        "Grafikten: C = 0 iken X = {X0}, C = {C2} iken X = {X2}. Eğim k = ({X2} − ({X0})) / {C2} = {k}; yani X = {X0} + {k} · C.",
        "{if:q == 1|İki termometrenin aynı sayıyı göstermesi için X = C olmalı: C = {X0} + {k} · C → C · (1 − {k}) = {X0} → C = {Ce:1} °C.|Kaynayan su 100 °C'dir: X = {X0} + {k} · 100 = {A:1} °X.}",
        "{if:q == 1|Kontrol: X = {X0} + {k} · ({Ce:1}) = {Ce:1}; iki termometre de aynı değeri gösterir.|(Sık hata: X'in C = 0'daki değerini ({X0}) eklemeyi unutmak.)}",
      ],
      en: [
        "From the graph: X = {X0} when C = 0 and X = {X2} when C = {C2}. Slope k = ({X2} − ({X0})) / {C2} = {k}; so X = {X0} + {k} · C.",
        "{if:q == 1|For both to show the same number, X = C: C = {X0} + {k} · C → C · (1 − {k}) = {X0} → C = {Ce:1} °C.|Boiling water is at 100 °C: X = {X0} + {k} · 100 = {A:1} °X.}",
        "{if:q == 1|Check: X = {X0} + {k} · ({Ce:1}) = {Ce:1}; both thermometers show the same value.|(Common mistake: forgetting to add the value of X at C = 0, i.e. {X0}.)}",
      ],
      de: [
        "Aus dem Diagramm: X = {X0} bei C = 0 und X = {X2} bei C = {C2}. Steigung k = ({X2} − ({X0})) / {C2} = {k}; also X = {X0} + {k} · C.",
        "{if:q == 1|Gleiche Zahl bedeutet X = C: C = {X0} + {k} · C → C · (1 − {k}) = {X0} → C = {Ce:1} °C.|Siedendes Wasser hat 100 °C: X = {X0} + {k} · 100 = {A:1} °X.}",
        "{if:q == 1|Probe: X = {X0} + {k} · ({Ce:1}) = {Ce:1}; beide Thermometer zeigen denselben Wert.|(Häufiger Fehler: den Wert von X bei C = 0, also {X0}, nicht addieren.)}",
      ],
    },
    "fiz9-termometre-c-k-f-yargi": {
      tr: [
        "Celsius ve Kelvin ölçeklerinde donma–kaynama arası 100 bölme, Fahrenheit ölçeğinde 180 bölmedir. Bu yüzden ΔT(K) = ΔT(°C) ve ΔT(°F) = 9/5 · ΔT(°C); sıcaklık farkı dönüştürülürken 273 ya da 32 eklenmez.",
        "I. {if:a1 == 1|ΔT = {d} K|ΔT = 9/5 · {d} = {=9*d/5} °F} → I. yargı {if:s1|doğru|yanlış}.",
        "II. T(°F) = 9/5 · T(°C) + 32 = 9/5 · ({c}) + 32 = {F} °F → II. yargı {if:s2|doğru|yanlış}.",
        "III. T(°C) = T(K) − 273 = {TK} − 273 = {=TK-273} °C → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Between freezing and boiling there are 100 divisions on the Celsius and Kelvin scales and 180 on the Fahrenheit scale. So ΔT(K) = ΔT(°C) and ΔT(°F) = 9/5 · ΔT(°C); when converting a temperature difference, 273 or 32 is not added.",
        "I. {if:a1 == 1|ΔT = {d} K|ΔT = 9/5 · {d} = {=9*d/5} °F} → statement I is {if:s1|true|false}.",
        "II. T(°F) = 9/5 · T(°C) + 32 = 9/5 · ({c}) + 32 = {F} °F → statement II is {if:s2|true|false}.",
        "III. T(°C) = T(K) − 273 = {TK} − 273 = {=TK-273} °C → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Zwischen Gefrier- und Siedepunkt liegen auf der Celsius- und der Kelvin-Skala 100 Teilstriche, auf der Fahrenheit-Skala 180. Also ΔT(K) = ΔT(°C) und ΔT(°F) = 9/5 · ΔT(°C); bei Temperaturdifferenzen wird weder 273 noch 32 addiert.",
        "I. {if:a1 == 1|ΔT = {d} K|ΔT = 9/5 · {d} = {=9*d/5} °F} → Aussage I ist {if:s1|richtig|falsch}.",
        "II. T(°F) = 9/5 · T(°C) + 32 = 9/5 · ({c}) + 32 = {F} °F → Aussage II ist {if:s2|richtig|falsch}.",
        "III. T(°C) = T(K) − 273 = {TK} − 273 = {=TK-273} °C → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
  });
})();
