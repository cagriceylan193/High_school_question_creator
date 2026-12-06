// FİZİK · AYT mekanik (4. tur kalıplar).
//   Sürtünmeli yüzeyde itilen üç blokta temas kuvveti (Maarif 2026, 11. sınıf FİZ.11.1.5; şekilli);
//   eğik düzlemde kayan blokta kütle/sürtünme/açı/gezegen değişince ivme, sürtünme ve tepki kuvveti
//   (artar/azalır/değişmez; FİZ.11.1.7); eğik atılan topun duvara çarptığı yükseklik (şekilli; FİZ.11.1.3).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (her blok için ayrı serbest cisim denklemi, adım adım atış benzetimi).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Üç blokta temas kuvveti (şekilli) ----------
  // a = F/M − μ·g ; j. arayüzdeki temas kuvveti N = m_ön·(a + μ·g) = F·m_ön / M (μ sadeleşir).
  QB.add({
    id: "fiz11-newton-uc-blok-temas-kuvveti",
    subject: "fizik", topic: "kuvvet", grade: 11, level: 3,
    outcome: "FİZ.11.1.5", beceri: ["KB2.14"],
    vars: {
      m1: { values: [1, 2, 3, 4, 5] }, m2: { values: [1, 2, 3, 4, 5] }, m3: { values: [1, 2, 3, 4, 5] },
      mu: { values: [0.1, 0.2, 0.3] },
      F: { values: [24, 30, 36, 48, 60, 72] },
      j: { values: [1, 2] },
      M: "m1 + m2 + m3",
      mf: "if(j == 1, m2 + m3, m3)",       // arayüzün önündeki (itilen) kütle
      mb: "M - mf",                        // arayüzün arkasındaki kütle
      a: "F / M - mu * 10",
      N: "F * mf / M",
      d1: "F * mb / M",                    // arkadaki kütleyle oran
      d2: "mf * a",                        // öndeki blokların sürtünmesi unutuldu
      d3: "F / 3",                         // eşit paylaşım
      d4: "mf * (a + 2 * mu * 10)",        // sürtünme iki kez eklendi
    },
    where: ["a >= 1", exact("N", 1), exact("a", 2), ...distinct(["N", "d1", "d2", "d3", "d4"], 1)],
    answer: "N", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kütleleri m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg ve m<sub>3</sub> = {m3} kg olan üç blok yatay bir zeminde yan yana durmaktadır. Birinci bloğa yatay {F} N'luk kuvvet uygulanınca bloklar birlikte hızlanıyor. Her blok ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre {if:j == 1|1. ve 2.|2. ve 3.} bloklar arasındaki temas kuvveti kaç N'dur? (g = 10 m/s²)",
      "Three blocks with masses m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg and m<sub>3</sub> = {m3} kg stand side by side on a horizontal floor. When a horizontal force of {F} N is applied to the first block, the blocks accelerate together. If the coefficient of kinetic friction between each block and the floor is {mu}, what is the contact force between blocks {if:j == 1|1 and 2|2 and 3}, in N? (g = 10 m/s²)",
      "Drei Klötze mit den Massen m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg und m<sub>3</sub> = {m3} kg stehen nebeneinander auf einem waagerechten Boden. Wird auf den ersten Klotz eine waagerechte Kraft von {F} N ausgeübt, beschleunigen die Klötze gemeinsam. Die Gleitreibungszahl zwischen jedem Klotz und dem Boden beträgt {mu}. Wie groß ist die Kontaktkraft zwischen den Klötzen {if:j == 1|1 und 2|2 und 3} in N? (g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 130);
      const yg = 100, w = (m) => 34 + 8 * m, h = (m) => 26 + 6 * m;
      let x = 70;
      s.add(f.ground(10, 310, yg), f.arrow(16, yg - 22, x - 2, yg - 22, "acc", 9), f.text(f.dimHalo ? 10 : 30, yg - 38, "F = " + f.n(v.F) + " N", { cls: "mut", a: "start" }));
      [["1", v.m1], ["2", v.m2], ["3", v.m3]].forEach(([n, m]) => {
        s.add(f.box(x, yg - h(m), w(m), h(m), m + " kg"), f.text(x + w(m) / 2, yg + 14, n, { cls: "b" }));
        x += w(m);
      });
      s.add(f.text(306, yg + 26, "μ = " + f.n(v.mu), { cls: "mut", a: "end" }));
      return s;
    },
  });

  // ---------- 2) Eğik düzlemde kayan blok: ivme, sürtünme, tepki kuvveti ----------
  // a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ
  // sc 1: kütle 2 katı ; 2: daha pürüzlü yüzey (μ₂) ; 3: eğim 37° → 53° ; 4: aynı düzenek Ay'da (g/6) ; 5: daha kaygan yüzey (μ₂ < μ)
  QB.add({
    id: "fiz11-newton-egik-duzlem-kayan-blok-degisim",
    subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
    outcome: "FİZ.11.1.7", beceri: ["FBAB10"],
    vars: {
      sc: { min: 1, max: 5 },
      m: { values: [2, 4, 5, 10] },
      mu: { values: [0.2, 0.25, 0.3, 0.4] },
      mu2: "pick(sc, mu, mu + 0.2, mu, mu, mu - 0.1)",
      s1: 0.6, c1: 0.8,
      s2: "if(sc == 3, 0.8, 0.6)", c2: "if(sc == 3, 0.6, 0.8)",
      g2: "if(sc == 4, 10 / 6, 10)", m2: "if(sc == 1, 2 * m, m)",
      a1: "10 * (s1 - mu * c1)", a2: "g2 * (s2 - mu2 * c2)",
      f1: "mu * m * 10 * c1", f2: "mu2 * m2 * g2 * c2",
      N1: "m * 10 * c1", N2: "m2 * g2 * c2",
    },
    where: ["a2 > 0", "mu2 > 0"],
    changes: [
      { label: T("Bloğun ivmesi", "Acceleration of the block", "Beschleunigung des Klotzes"), before: "a1", after: "a2" },
      { label: T("Bloğa etki eden sürtünme kuvveti", "Friction force on the block", "Reibungskraft auf den Klotz"), before: "f1", after: "f2" },
      { label: T("Yüzeyin bloğa uyguladığı tepki kuvveti", "Normal force of the surface on the block", "Normalkraft der Fläche auf den Klotz"), before: "N1", after: "N2" },
    ],
    text: T(
      "Eğim açısı 37° olan bir eğik düzlemde {m} kg kütleli bir blok aşağı doğru kayarak hızlanıyor; blok ile düzlem arasındaki kinetik sürtünme katsayısı {mu}'{if:mu == 0.2|dir|{if:mu == 0.25|tir|{if:mu == 0.3|dur|tür}}}. " +
        "{if:sc == 1|Bloğun üstüne, kütlesi {m} kg olan ikinci bir blok yapıştırılıyor.|}{if:sc == 2|Düzlemin yüzeyi, sürtünme katsayısı {=mu+0.2} olan daha pürüzlü bir malzemeyle kaplanıyor.|}{if:sc == 3|Aynı yüzeyli düzlemin eğim açısı 53°'ye çıkarılıyor.|}{if:sc == 4|Aynı düzenek Ay'da kuruluyor (Ay'da g, Dünya'dakinin 1/6'sıdır).|}{if:sc == 5|Düzlemin yüzeyi, sürtünme katsayısı {=mu-0.1} olan daha kaygan bir malzemeyle kaplanıyor.|}" +
        " Blok yine aşağı kaydığına göre bloğun ivmesi, bloğa etki eden sürtünme kuvveti ve yüzeyin bloğa uyguladığı tepki kuvveti nasıl değişir? (sin 37° = 0,6; cos 37° = 0,8)",
      "A block of mass {m} kg slides down an incline of 37° and speeds up; the coefficient of kinetic friction between block and incline is {mu}. " +
        "{if:sc == 1|A second block of mass {m} kg is glued on top of the block.|}{if:sc == 2|The surface of the incline is covered with a rougher material with a coefficient of friction of {=mu+0.2}.|}{if:sc == 3|The angle of the same incline is increased to 53°.|}{if:sc == 4|The same setup is built on the Moon (g on the Moon is 1/6 of that on the Earth).|}{if:sc == 5|The surface of the incline is covered with a smoother material with a coefficient of friction of {=mu-0.1}.|}" +
        " The block still slides down. How do its acceleration, the friction force on it and the normal force of the surface on it change? (sin 37° = 0.6; cos 37° = 0.8)",
      "Ein Klotz der Masse {m} kg gleitet eine schiefe Ebene mit 37° Neigung beschleunigt hinab; die Gleitreibungszahl zwischen Klotz und Ebene beträgt {mu}. " +
        "{if:sc == 1|Auf den Klotz wird ein zweiter Klotz der Masse {m} kg geklebt.|}{if:sc == 2|Die Oberfläche der Ebene wird mit einem raueren Material der Reibungszahl {=mu+0.2} belegt.|}{if:sc == 3|Die Neigung derselben Ebene wird auf 53° erhöht.|}{if:sc == 4|Derselbe Aufbau wird auf dem Mond errichtet (g auf dem Mond ist 1/6 des Wertes auf der Erde).|}{if:sc == 5|Die Oberfläche der Ebene wird mit einem glatteren Material der Reibungszahl {=mu-0.1} belegt.|}" +
        " Der Klotz gleitet weiterhin hinab. Wie ändern sich seine Beschleunigung, die Reibungskraft auf ihn und die Normalkraft der Fläche? (sin 37° = 0,6; cos 37° = 0,8)",
    ),
  });

  // ---------- 3) Eğik atılan top duvara hangi yükseklikte çarpar? (şekilli) ----------
  // t = d / (υ₀·cosθ) ; h = υ₀·sinθ·t − ½·g·t²
  QB.add({
    id: "fiz11-atis-egik-duvar-carpma-yuksekligi",
    subject: "fizik", topic: "atis", grade: 11, level: 3,
    outcome: "FİZ.11.1.3", beceri: ["FBAB10"],
    vars: {
      v0: { values: [20, 25, 30, 40, 50] },
      th: { values: [37, 53] },
      sn: "if(th == 37, 0.6, 0.8)", cs: "if(th == 37, 0.8, 0.6)",
      d: { values: [10, 12, 15, 16, 20, 24, 30, 40] },
      t: "d / (v0 * cs)",
      h: "v0 * sn * t - 5 * t * t",
      tf: "2 * v0 * sn / 10",
      d1: "v0 * sn * t",                              // yer çekimi unutuldu
      d2: "v0 * v0 * sn * sn / 20",                   // tepe yüksekliği
      d3: "v0 * cs * (d / (v0 * sn)) - 5 * (d / (v0 * sn)) ^ 2", // sin–cos karıştırıldı
      d4: "v0 * sn * (d / v0) - 5 * (d / v0) ^ 2",    // süre d/υ₀ ile bulundu
    },
    where: ["t < tf", "h >= 1", exact("h", 2), "d3 > 0", "d4 > 0", ...distinct(["h", "d1", "d2", "d3", "d4"], 2)],
    answer: "h", decimals: 2, unit: "m",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Yatay zeminden bir top, yatayla {th}° açı yapacak biçimde {v0} m/s süratle, {d} m uzaklıktaki düşey bir duvara doğru atılıyor. Buna göre top duvara yerden kaç m yükseklikte çarpar? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; hava direnci önemsizdir.)",
      "A ball is thrown from level ground at {v0} m/s at an angle of {th}° above the horizontal towards a vertical wall {d} m away. At what height above the ground does the ball hit the wall, in m? (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8; air resistance is negligible.)",
      "Ein Ball wird vom waagerechten Boden mit {v0} m/s unter {th}° zur Waagerechten auf eine {d} m entfernte senkrechte Wand geworfen. In welcher Höhe in m trifft der Ball die Wand? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; Luftwiderstand vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 200);
      const yg = 160, x0 = 30, xw = 270, k = (xw - x0) / v.d;
      const hmax = (v.v0 * v.sn) ** 2 / 20, ky = Math.min(k, 120 / Math.max(hmax, v.h));
      const pts = [];
      for (let i = 0; i <= 60; i++) { const t = (v.t * i) / 60, x = v.v0 * v.cs * t, y = v.v0 * v.sn * t - 5 * t * t; pts.push([x0 + x * k, yg - y * ky]); }
      s.add(f.ground(10, xw, yg), f.line(xw, yg, xw, 14, "ln thick"), f.polyline(pts, "dash"));
      s.add(f.arrow(x0, yg, x0 + 42 * v.cs, yg - 42 * v.sn, "acc", 8), f.text(f.dimHalo ? x0 - 5 : x0 + 40, f.dimHalo ? yg - 8 : yg - 12, v.th + "°", { cls: "mut", a: f.dimHalo ? "end" : "start" }));
      s.add(f.dimHalo ? f.text(x0 - 6, yg - 64, f.n(v.v0) + " m/s", { cls: "mut", a: "start" }) : f.text(x0 + 46 * v.cs, yg - 52 * v.sn - 6, f.n(v.v0) + " m/s", { cls: "mut", a: "start" }));
      s.add(f.dimH(x0, xw, yg + 12, f.n(v.d) + " m", true), f.text(xw + 8, yg - v.h * ky, "?", { cls: "b", a: "start" }));
      return s;
    },
  });

  QB.solve({
    "fiz11-newton-uc-blok-temas-kuvveti": {
      tr: [
        "Tüm sistem: F − μ·M·g = M·a → a = {F} / {M} − {mu} · 10 = {a} m/s².",
        "Arayüzün önündeki kütle {mf} kg; bu kısmı yalnız temas kuvveti iter: N − μ·{mf}·10 = {mf} · a.",
        "N = {mf} · ({a} + {=mu*10}) = {N:1} N (= F · {mf} / {M}; sürtünme katsayısı sadeleşir).",
      ],
      en: [
        "Whole system: F − μ·M·g = M·a → a = {F} / {M} − {mu} · 10 = {a} m/s².",
        "The mass in front of the interface is {mf} kg; only the contact force pushes it: N − μ·{mf}·10 = {mf} · a.",
        "N = {mf} · ({a} + {=mu*10}) = {N:1} N (= F · {mf} / {M}; the friction coefficient cancels).",
      ],
      de: [
        "Gesamtsystem: F − μ·M·g = M·a → a = {F} / {M} − {mu} · 10 = {a} m/s².",
        "Vor der Kontaktfläche liegen {mf} kg; nur die Kontaktkraft schiebt sie: N − μ·{mf}·10 = {mf} · a.",
        "N = {mf} · ({a} + {=mu*10}) = {N:1} N (= F · {mf} / {M}; die Reibungszahl kürzt sich).",
      ],
    },
    "fiz11-newton-egik-duzlem-kayan-blok-degisim": {
      tr: [
        "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
        "Önce: a = {a1} m/s², f = {f1} N, N = {N1} N. Sonra: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
        "{if:sc == 1|İvme kütleye bağlı değildir.|}{if:sc == 3|Eğim artınca cosθ azalır: tepki ve sürtünme azalır, ivme artar.|}{if:sc == 4|g azalınca üç büyüklük de g ile orantılı olarak azalır.|}{if:sc == 2|μ artınca sürtünme artar, ivme azalır; tepki μ'ye bağlı değildir.|}{if:sc == 5|μ azalınca sürtünme azalır, ivme artar; tepki μ'ye bağlı değildir.|}",
      ],
      en: [
        "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
        "Before: a = {a1} m/s², f = {f1} N, N = {N1} N. After: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
        "{if:sc == 1|The acceleration does not depend on the mass.|}{if:sc == 3|A steeper incline lowers cosθ: normal force and friction decrease, the acceleration increases.|}{if:sc == 4|With a smaller g all three quantities decrease in proportion to g.|}{if:sc == 2|A larger μ increases friction and lowers the acceleration; the normal force does not depend on μ.|}{if:sc == 5|A smaller μ lowers friction and increases the acceleration; the normal force does not depend on μ.|}",
      ],
      de: [
        "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
        "Vorher: a = {a1} m/s², f = {f1} N, N = {N1} N. Nachher: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
        "{if:sc == 1|Die Beschleunigung hängt nicht von der Masse ab.|}{if:sc == 3|Bei größerer Neigung sinkt cosθ: Normalkraft und Reibung sinken, die Beschleunigung steigt.|}{if:sc == 4|Bei kleinerem g sinken alle drei Größen proportional zu g.|}{if:sc == 2|Größeres μ erhöht die Reibung und senkt die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}{if:sc == 5|Kleineres μ senkt die Reibung und erhöht die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}",
      ],
    },
    "fiz11-atis-egik-duvar-carpma-yuksekligi": {
      tr: [
        "Yatay hız sabittir: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → duvara varış süresi t = {d} / {=v0*cs} = {t:3} s.",
        "Düşey: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
        "h = {h:2} m. (Top {if:abs(t - tf / 2) < 0.000001|tam tepe noktasında|{if:t < tf / 2|henüz yükselirken|tepe noktasını geçmiş, inerken}} çarpar.)",
      ],
      en: [
        "The horizontal velocity is constant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → time to reach the wall t = {d} / {=v0*cs} = {t:3} s.",
        "Vertical: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
        "h = {h:2} m. (The ball hits the wall {if:abs(t - tf / 2) < 0.000001|exactly at the top|{if:t < tf / 2|while still rising|after passing the top, on the way down}}.)",
      ],
      de: [
        "Die waagerechte Geschwindigkeit ist konstant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → Zeit bis zur Wand t = {d} / {=v0*cs} = {t:3} s.",
        "Senkrecht: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
        "h = {h:2} m. (Der Ball trifft die Wand {if:abs(t - tf / 2) < 0.000001|genau im höchsten Punkt|{if:t < tf / 2|noch im Steigen|nach dem höchsten Punkt im Fallen}}.)",
      ],
    },
  });
})();
