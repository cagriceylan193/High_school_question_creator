// FİZİK · Modern fizik (fotoelektrik olay) — çeşitlendirme şablonları
// Maarif 2026, 12. sınıf Madde ve Doğası: FİZ.12.4.2 fotoelektrik etki ve foton, FİZ.12.4.3 uygulamaları.
//   dalga boyu değişince durdurma gerilimi (çok adımlı, zor; "gerilim de aynı oranda artar" tuzağı),
//   fotosel akım–gerilim grafiğinden ikinci ışığın dalga boyu (şekilli, zor), şiddet–enerji–eşik yargıları
//   (yanılgılı), üç deneyde durdurma gerilimi sıralaması (yanılgılı), fotoselli kapı (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.  h·c = 1240 eV·nm.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "modern", grade: 12, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  const LAMS = "200, 248, 310, 400, 496, 620";   // 1240/λ = 6,2; 5; 4; 3,1; 2,5; 2 eV

  // ---------- 1) Dalga boyu değişince durdurma gerilimi (çok adımlı, zor) ----------
  // E1 = 1240/λ1 ; W = E1 − e·V1 ; E2 = 1240/λ2 = c·E1 ; V2 = E2 − W.
  add({
    id: "fiz12-modern-dalgaboyu-durdurma-gerilimi", level: 3,
    vars: {
      lam1: { values: [200, 248, 310, 400, 496, 620] },
      E1: "1240 / lam1",
      W: { min: 1.8, max: 4.6, step: 0.1 },
      V1: "E1 - W",
      c: { values: [1.25, 1.5, 2, 2.5, 4] },
      lam2: "lam1 / c", E2: "c * E1",
      V2: "E2 - W",
      d1: "c * V1",          // durdurma geriliminin de aynı oranda arttığını sanmak
      d2: "V1",              // yalnız şiddetin önemli olduğunu sanmak
      d3: "E2",              // bağlanma enerjisini çıkarmamak
      d4: "V1 / c",          // dalga boyuyla doğru orantı kurmak
      d5: "E2 - E1",
    },
    where: ["V1 >= 0.3", "lam2 >= 120", exact("lam2", 0), exact("V2", 2), ...distinct(["V2", "d1", "d2", "d3", "d4"], 2)],
    answer: "V2", decimals: 2, unit: "V",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Bir metal yüzeye dalga boyu {lam1} nm olan ışık düşürüldüğünde sökülen elektronların durdurma (kesme) gerilimi {V1:1} V olarak ölçülüyor. Aynı metal yüzeye dalga boyu {lam2} nm olan ışık düşürülürse durdurma gerilimi kaç volt olur? (h·c = 1240 eV·nm)",
      "When light of wavelength {lam1} nm falls on a metal surface, the stopping voltage of the ejected electrons is measured as {V1:1} V. What will the stopping voltage be, in volts, if light of wavelength {lam2} nm falls on the same surface? (h·c = 1240 eV·nm)",
      "Fällt Licht der Wellenlänge {lam1} nm auf eine Metalloberfläche, beträgt die Gegenspannung (Bremsspannung) der herausgelösten Elektronen {V1:1} V. Wie groß ist die Gegenspannung in Volt, wenn Licht der Wellenlänge {lam2} nm auf dieselbe Oberfläche fällt? (h·c = 1240 eV·nm)",
    ),
    // Kurgular: 1 ana (λ₁, V₁ → V₂); 2 ters soru (λ₁, V₁, V₂ → λ₂); 3 iki ölçümden bağlanma enerjisi;
    // 4 durdurma gerilimleri oranı; 5 V₀–f grafiğinin iki noktasından bağlanma enerjisi (h bilinmiyor).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: λ₂'yi bul
        vars: {
          lam1: { values: [200, 248, 310, 400, 496, 620] }, E1: "1240 / lam1", W: { min: 1.8, max: 4.6, step: 0.1 }, V1: "E1 - W",
          c: { values: [1.25, 1.5, 2, 2.5, 4] }, lam2: "lam1 / c", E2: "c * E1", V2: "E2 - W",
          d1: "lam1 * c", d2: "lam1", d3: "1240 / V2", d4: "lam1 / (c * c)", d5: "1240 / (V2 + V1)",
        },
        where: ["V1 >= 0.3", "lam2 >= 120", exact("lam2", 0), exact("V2", 2), ...distinct(["lam2", "d1", "d2", "d3", "d4"], 0)],
        answer: "lam2", decimals: 0, unit: "nm",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir metal yüzeye dalga boyu {lam1} nm olan ışık düşürüldüğünde sökülen elektronların durdurma gerilimi {V1:1} V olarak ölçülüyor. Aynı yüzeye başka bir ışık düşürüldüğünde durdurma gerilimi {V2:2} V olarak ölçülüyor. İkinci ışığın dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)",
          "When light of wavelength {lam1} nm falls on a metal surface, the stopping voltage of the ejected electrons is measured as {V1:1} V. When another light falls on the same surface, the stopping voltage is measured as {V2:2} V. What is the wavelength of the second light, in nm? (h·c = 1240 eV·nm)",
          "Fällt Licht der Wellenlänge {lam1} nm auf eine Metalloberfläche, wird für die herausgelösten Elektronen eine Gegenspannung von {V1:1} V gemessen. Fällt anderes Licht auf dieselbe Oberfläche, beträgt die Gegenspannung {V2:2} V. Welche Wellenlänge in nm hat das zweite Licht? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["İlk ışıkla bağlanma enerjisi: W = 1240 / {lam1} − {V1:1} = {E1:2} − {V1:1} = {W:1} eV.", "İkinci ışığın foton enerjisi: E<sub>2</sub> = W + e·V<sub>2</sub> = {W:1} + {V2:2} = {E2:3} eV.", "λ<sub>2</sub> = 1240 / {E2:3} = {lam2:0} nm. (Sık hata: durdurma gerilimlerini dalga boyuyla orantılamak.)"],
          en: ["With the first light, the work function is W = 1240 / {lam1} − {V1:1} = {E1:2} − {V1:1} = {W:1} eV.", "Photon energy of the second light: E<sub>2</sub> = W + e·V<sub>2</sub> = {W:1} + {V2:2} = {E2:3} eV.", "λ<sub>2</sub> = 1240 / {E2:3} = {lam2:0} nm. (Common mistake: taking the stopping voltages proportional to the wavelengths.)"],
          de: ["Mit dem ersten Licht ist die Austrittsarbeit W = 1240 / {lam1} − {V1:1} = {E1:2} − {V1:1} = {W:1} eV.", "Photonenenergie des zweiten Lichts: E<sub>2</sub> = W + e·V<sub>2</sub> = {W:1} + {V2:2} = {E2:3} eV.", "λ<sub>2</sub> = 1240 / {E2:3} = {lam2:0} nm. (Häufiger Fehler: die Gegenspannungen proportional zu den Wellenlängen ansetzen.)"],
        } },
      { // 3: iki ölçümden bağlanma enerjisi
        vars: {
          lam1: { values: [200, 248, 310, 400, 496, 620] }, E1: "1240 / lam1", W: { min: 1.8, max: 4.6, step: 0.1 }, V1: "E1 - W",
          c: { values: [1.25, 1.5, 2, 2.5, 4] }, lam2: "lam1 / c", E2: "c * E1", V2: "E2 - W",
          d1: "E1 + V1", d2: "V1", d3: "E1", d4: "V2 - V1", d5: "E2 - V1",
        },
        where: ["V1 >= 0.3", "lam2 >= 120", exact("lam2", 0), exact("V2", 2), ...distinct(["W", "d1", "d2", "d3", "d4"], 1)],
        answer: "W", decimals: 1, unit: "eV",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir fotoelektrik deneyinde aynı metal yüzeye önce dalga boyu {lam1} nm olan ışık düşürülüyor ve durdurma gerilimi {V1:1} V ölçülüyor. Sonra dalga boyu {lam2:0} nm olan ışık düşürülüyor ve durdurma gerilimi {V2:2} V ölçülüyor. Metalin bağlanma enerjisi kaç eV'tur? (h·c = 1240 eV·nm)",
          "In a photoelectric experiment, light of wavelength {lam1} nm first falls on a metal surface and a stopping voltage of {V1:1} V is measured. Then light of wavelength {lam2:0} nm falls on it and a stopping voltage of {V2:2} V is measured. What is the work function of the metal, in eV? (h·c = 1240 eV·nm)",
          "Bei einem Photoeffekt-Versuch fällt zuerst Licht der Wellenlänge {lam1} nm auf eine Metalloberfläche, und es wird eine Gegenspannung von {V1:1} V gemessen. Dann fällt Licht der Wellenlänge {lam2:0} nm darauf, und die Gegenspannung beträgt {V2:2} V. Welche Austrittsarbeit in eV hat das Metall? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Einstein bağıntısı: W = E − e·V<sub>0</sub>; ölçümlerden biri yeterlidir, ikincisi doğrulama içindir.", "Birinci ölçüm: W = 1240 / {lam1} − {V1:1} = {E1:2} − {V1:1} = {W:1} eV.", "Doğrulama: 1240 / {lam2:0} − {V2:2} = {E2:2} − {V2:2} = {W:1} eV. (Sık hata: foton enerjisini bağlanma enerjisi sanmak.)"],
          en: ["Einstein's equation: W = E − e·V<sub>0</sub>; one of the measurements is enough, the second is a check.", "First measurement: W = 1240 / {lam1} − {V1:1} = {E1:2} − {V1:1} = {W:1} eV.", "Check: 1240 / {lam2:0} − {V2:2} = {E2:2} − {V2:2} = {W:1} eV. (Common mistake: taking the photon energy as the work function.)"],
          de: ["Einstein-Gleichung: W = E − e·V<sub>0</sub>; eine der Messungen genügt, die zweite dient der Kontrolle.", "Erste Messung: W = 1240 / {lam1} − {V1:1} = {E1:2} − {V1:1} = {W:1} eV.", "Kontrolle: 1240 / {lam2:0} − {V2:2} = {E2:2} − {V2:2} = {W:1} eV. (Häufiger Fehler: die Photonenenergie als Austrittsarbeit nehmen.)"],
        } },
      { // 4: durdurma gerilimleri oranı
        vars: {
          lam1: { values: [200, 248, 310, 400, 496, 620] }, E1: "1240 / lam1", W: { min: 1.8, max: 4.6, step: 0.1 }, V1: "E1 - W",
          c: { values: [1.25, 1.5, 2, 2.5, 4] }, lam2: "lam1 / c", E2: "c * E1", V2: "E2 - W", q: "V2 / V1",
          d1: "c", d2: "V1 / V2", d3: "c * c", d4: "E2 / V1", d5: "(V2 + W) / V1",
        },
        where: ["V1 >= 0.3", "lam2 >= 120", exact("lam2", 0), exact("V2", 2), ...distinct(["q", "d1", "d2", "d3", "d4"], 3)],
        answer: "q", decimals: 3, unit: "",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bağlanma enerjisi {W:1} eV olan bir metal yüzeye önce dalga boyu {lam1} nm, sonra dalga boyu {lam2:0} nm olan ışık düşürülüyor. İkinci durumdaki durdurma geriliminin birinci durumdakine oranı (V<sub>2</sub> / V<sub>1</sub>) kaçtır? (h·c = 1240 eV·nm)",
          "Light of wavelength {lam1} nm and then light of wavelength {lam2:0} nm falls on a metal surface with a work function of {W:1} eV. What is the ratio of the stopping voltage in the second case to that in the first (V<sub>2</sub> / V<sub>1</sub>)? (h·c = 1240 eV·nm)",
          "Auf eine Metalloberfläche mit der Austrittsarbeit {W:1} eV fällt zuerst Licht der Wellenlänge {lam1} nm, dann Licht der Wellenlänge {lam2:0} nm. Wie groß ist das Verhältnis der Gegenspannung im zweiten Fall zu der im ersten (V<sub>2</sub> / V<sub>1</sub>)? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Birinci durum: V<sub>1</sub> = 1240 / {lam1} − {W:1} = {E1:2} − {W:1} = {V1:2} V.", "İkinci durum: V<sub>2</sub> = 1240 / {lam2:0} − {W:1} = {E2:2} − {W:1} = {V2:2} V.", "V<sub>2</sub> / V<sub>1</sub> = {q:3}. (Sık hata: oranı foton enerjilerinin oranı gibi {c} bulmak; bağlanma enerjisi çıkarılmalıdır.)"],
          en: ["First case: V<sub>1</sub> = 1240 / {lam1} − {W:1} = {E1:2} − {W:1} = {V1:2} V.", "Second case: V<sub>2</sub> = 1240 / {lam2:0} − {W:1} = {E2:2} − {W:1} = {V2:2} V.", "V<sub>2</sub> / V<sub>1</sub> = {q:3}. (Common mistake: taking the ratio of the photon energies, {c}; the work function must be subtracted.)"],
          de: ["Erster Fall: V<sub>1</sub> = 1240 / {lam1} − {W:1} = {E1:2} − {W:1} = {V1:2} V.", "Zweiter Fall: V<sub>2</sub> = 1240 / {lam2:0} − {W:1} = {E2:2} − {W:1} = {V2:2} V.", "V<sub>2</sub> / V<sub>1</sub> = {q:3}. (Häufiger Fehler: das Verhältnis der Photonenenergien, {c}, nehmen; die Austrittsarbeit muss abgezogen werden.)"],
        } },
      { // 5: V₀–f grafiğinin iki noktasından bağlanma enerjisi (h bilinmiyor)
        vars: {
          f1: { values: [6, 8, 10] }, f2: { values: [12, 14, 16] }, W0: { values: [1.9, 2.1, 2.3, 2.5, 2.7] },
          V1: "0.414 * f1 - W0", V2: "0.414 * f2 - W0",
          d1: "V2 - V1", d2: "0.414 * f2 - V1", d3: "V1 + V2", d4: "V1 * f2 / f1", d5: "0.414 * f1",
        },
        where: ["V1 > 0.2", ...distinct(["W0", "d1", "d2", "d3", "d4"], 1)],
        answer: "W0", decimals: 1, unit: "eV",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir fotoelektrik deneyde bir metal için durdurma geriliminin ışığın frekansına göre grafiği çiziliyor. Frekansı {f1}·10¹⁴ Hz olan ışık için {V1:3} V, frekansı {f2}·10¹⁴ Hz olan ışık için {V2:3} V durdurma gerilimi okunuyor. Planck sabiti bilinmediğine göre metalin bağlanma enerjisi kaç eV'tur?",
          "In a photoelectric experiment the stopping voltage of a metal is plotted against the frequency of the light. A stopping voltage of {V1:3} V is read for light of frequency {f1}·10¹⁴ Hz and {V2:3} V for light of frequency {f2}·10¹⁴ Hz. Given that Planck's constant is not known, what is the work function of the metal, in eV?",
          "Bei einem Photoeffekt-Versuch wird die Gegenspannung eines Metalls gegen die Frequenz des Lichts aufgetragen. Für Licht der Frequenz {f1}·10¹⁴ Hz liest man {V1:3} V ab, für Licht der Frequenz {f2}·10¹⁴ Hz {V2:3} V. Wie groß ist die Austrittsarbeit des Metalls in eV, wenn die Planck-Konstante nicht bekannt ist?"),
        steps: {
          tr: ["e·V<sub>0</sub> = h·f − W doğrusu için eğim h/e = (V<sub>2</sub> − V<sub>1</sub>) / (f<sub>2</sub> − f<sub>1</sub>) = ({V2:3} − {V1:3}) / ({f2} − {f1})·10⁻¹⁴ = {=(V2-V1)/(f2-f1):3} V / 10¹⁴ Hz.", "Birinci noktadan: W = (h/e)·f<sub>1</sub> − V<sub>1</sub> = {=(V2-V1)/(f2-f1):3} · {f1} − {V1:3}.", "W = {W0:1} eV. (Sık hata: V<sub>2</sub> − V<sub>1</sub> farkını bağlanma enerjisi sanmak.)"],
          en: ["For the line e·V<sub>0</sub> = h·f − W the slope is h/e = (V<sub>2</sub> − V<sub>1</sub>) / (f<sub>2</sub> − f<sub>1</sub>) = ({V2:3} − {V1:3}) / ({f2} − {f1})·10⁻¹⁴ = {=(V2-V1)/(f2-f1):3} V per 10¹⁴ Hz.", "From the first point: W = (h/e)·f<sub>1</sub> − V<sub>1</sub> = {=(V2-V1)/(f2-f1):3} · {f1} − {V1:3}.", "W = {W0:1} eV. (Common mistake: taking the difference V<sub>2</sub> − V<sub>1</sub> as the work function.)"],
          de: ["Für die Gerade e·V<sub>0</sub> = h·f − W ist die Steigung h/e = (V<sub>2</sub> − V<sub>1</sub>) / (f<sub>2</sub> − f<sub>1</sub>) = ({V2:3} − {V1:3}) / ({f2} − {f1})·10⁻¹⁴ = {=(V2-V1)/(f2-f1):3} V pro 10¹⁴ Hz.", "Aus dem ersten Punkt: W = (h/e)·f<sub>1</sub> − V<sub>1</sub> = {=(V2-V1)/(f2-f1):3} · {f1} − {V1:3}.", "W = {W0:1} eV. (Häufiger Fehler: die Differenz V<sub>2</sub> − V<sub>1</sub> als Austrittsarbeit nehmen.)"],
        } },
    ],
  });

  // ---------- 2) Fotosel akım–gerilim grafiği: ikinci ışığın dalga boyu (şekilli, zor) ----------
  // Aynı katot: W = E_K − e·V_K ; E_L = W + e·V_L ; λ_L = 1240 / E_L. Doyma akımları (çizimde farklı yükseklik) yalnız ışık şiddetini gösterir.
  // Fotosel akım–gerilim grafiği (ters gerilim solda): curves [{ n, V0, I0 }]; o: { names (eğri adı), ival (doyma akımı değeri, µA), v0 (durdurma gerilimi etiketi) }
  function ivCiz(f, curves, o = {}) {
    const s = f.svg(340, 200);
    const ox = 190, oy = 160, vmax = Math.max(...curves.map((c) => c.V0)), sx = 140 / vmax / 1.1, sy = 110 / 6.5;
    const crv = (V0, I0) => {
      const p = [];
      for (let i = 0; i <= 40; i++) {
        const V = -V0 + ((V0 + 3) * i) / 40, I = I0 * Math.min(1, Math.pow((V + V0) / (V0 + 1), 0.7));
        p.push([ox + (V < 0 ? V * sx : V * 40), oy - I * sy]);
      }
      return p;
    };
    s.add(f.arrow(20, oy, 330, oy), f.arrow(ox, oy + 6, ox, 20), f.text(326, oy + 14, "V", { a: "end" }), f.text(ox + 6, 22, o.ylab || "I", { a: "start" }));
    curves.forEach((c, i) => {
      s.add(f.polyline(crv(c.V0, c.I0), i ? "track" : "plot"));
      const lab = (c.n || "") + (c.n && o.ival ? " = " : "") + (o.ival ? f.n(c.I0, 1) : "");
      if (lab) s.add(f.text(326, oy - c.I0 * sy - 10, lab, { cls: "b", a: "end", halo: true }));
    });
    const seen = [];
    if (o.v0) curves.forEach((c) => {
      if (seen.includes(c.V0)) return;
      seen.push(c.V0);
      const row = seen.length - 1;
      s.add(f.text(ox - c.V0 * sx, oy + 14 + 14 * row, "−" + f.n(c.V0, 1), { cls: "mut", halo: true }));
      if (row) s.add(f.dashed(ox - c.V0 * sx, oy, ox - c.V0 * sx, oy + 20));
    });
    return s;
  }

  add({
    id: "fiz12-modern-fotosel-iv-grafik-dalgaboyu", level: 3,
    vars: {
      lK: { values: [200, 248, 250, 310, 400, 496, 500, 620] },
      lL: { values: [200, 248, 250, 310, 400, 496, 500, 620] },
      EK: "1240 / lK", EL: "1240 / lL",
      W: { min: 1.8, max: 3.2, step: 0.1 },
      VK: "EK - W", VL: "EL - W",
      IK: { values: [2, 3, 4, 5, 6] }, IL: { values: [2, 3, 4, 5, 6] },
      d1: "lK * VK / VL",               // dalga boyunu durdurma gerilimiyle orantılı sanmak
      d2: "1240 / VL",                  // bağlanma enerjisini unutmak
      d3: "1240 / W",                   // eşik dalga boyu
      d4: "1240 / (EK + VL)",           // W yerine K fotonunun enerjisini eklemek
    },
    where: ["lK != lL", "VK >= 0.3", "VL >= 0.3", "abs(VK - VL) >= 0.3", "IK != IL", ...distinct(["lL", "d1", "d2", "d3", "d4"], 0)],
    answer: "lL", decimals: 0, unit: "nm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Aynı fotoselin katoduna önce K, sonra L ışığı düşürülüyor ve her biri için fotoelektrik akımın anot–katot gerilimine göre grafiği çiziliyor (şekil). K ışığının dalga boyu {lK} nm'dir. Grafiğe göre L ışığının dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)",
      "Light K and then light L fall on the cathode of the same photocell, and for each the photoelectric current is plotted against the anode–cathode voltage (figure). The wavelength of light K is {lK} nm. According to the graph, what is the wavelength of light L, in nm? (h·c = 1240 eV·nm)",
      "Auf die Kathode derselben Fotozelle fällt erst Licht K, dann Licht L; für beide wird der Fotostrom in Abhängigkeit von der Spannung zwischen Anode und Kathode aufgetragen (Abbildung). Licht K hat die Wellenlänge {lK} nm. Welche Wellenlänge in nm hat Licht L laut Diagramm? (h·c = 1240 eV·nm)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 200);
      const ox = 190, oy = 160, sx = 140 / Math.max(v.VK, v.VL) / 1.1, sy = 110 / 6.5;
      const curve = (V0, I0) => {
        const p = [];
        for (let i = 0; i <= 40; i++) {
          const V = -V0 + ((V0 + 3) * i) / 40;
          const I = I0 * Math.min(1, Math.pow((V + V0) / (V0 + 1), 0.7));
          p.push([ox + (V < 0 ? V * sx : V * 40), oy - I * sy]);   // pozitif gerilim tarafı ayrı ölçekte
        }
        return p;
      };
      s.add(
        f.arrow(20, oy, 330, oy), f.arrow(ox, oy + 6, ox, 20),
        f.text(326, oy + 14, "V", { a: "end" }), f.text(ox + 6, 22, "I", { a: "start" }),
        f.polyline(curve(v.VK, v.IK), "plot"), f.polyline(curve(v.VL, v.IL), "track"),
        f.text(ox - v.VK * sx, oy + 14, "−" + f.n(v.VK, 1), { cls: "mut" }),
        f.text(ox - v.VL * sx, oy + 28, "−" + f.n(v.VL, 1), { cls: "mut" }),
        f.dashed(ox - v.VL * sx, oy, ox - v.VL * sx, oy + 20),
        f.text(326, oy - v.IK * sy - 10, "K", { cls: "acc b", a: "end" }),
        f.text(326, oy - v.IL * sy - 10, "L", { cls: "b", a: "end" }),
      );
      return s;
    },
    // Kurgular: 1 ana (iki ışık, aynı katot: λ_L); 2 aynı V₀'lı iki ışık, doyma akımından güç; 3 aynı ışık, iki katot: B'nin eşik dalga boyu;
    // 4 tek eğri: elektronların en büyük sürati; 5 doyma akımından saniyedeki foton sayısı (verimli katot).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: aynı durdurma gerilimi, farklı doyma akımı → güç oranı
        vars: {
          V0: { values: [0.6, 0.8, 1, 1.2, 1.5, 2] }, IK: { values: [2, 3, 4, 5, 6] }, IL: { values: [2, 3, 4, 5, 6] }, q: { values: [1, 2, 3] },
          PK: "q * IK", PL: "q * IL",
          d1: "PK", d2: "PK * IK / IL", d3: "PK + IL - IK", d4: "PK * IL",
        },
        where: ["IK != IL", ...distinct(["PL", "d1", "d2", "d3", "d4"], 0), exact("d2", 0), exact("d3", 0)],
        answer: "PL", decimals: 0, unit: "mW",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir fotoselin katoduna K ve L ışıkları sırayla düşürülüyor ve her biri için fotoelektrik akımın anot–katot gerilimine göre grafiği çiziliyor (şekil; akım µA cinsindendir). K ışığının gücü {PK} mW'tır. Her iki ışıkta da gelen fotonların aynı yüzdesi elektron söküyorsa L ışığının gücü kaç mW'tır?",
          "Lights K and then L fall on the cathode of a photocell, and for each the photoelectric current is plotted against the anode–cathode voltage (figure; the current is in µA). The power of light K is {PK} mW. If the same percentage of the arriving photons ejects an electron in both lights, what is the power of light L, in mW?",
          "Auf die Kathode einer Fotozelle fällt erst Licht K, dann Licht L; für beide wird der Fotostrom in Abhängigkeit von der Spannung zwischen Anode und Kathode aufgetragen (Abbildung; Strom in µA). Licht K hat die Leistung {PK} mW. Wenn bei beiden Lichtern derselbe Prozentsatz der ankommenden Photonen ein Elektron auslöst, welche Leistung in mW hat Licht L?"),
        figure: (v, f) => ivCiz(f, [{ n: "K", V0: v.V0, I0: v.IK }, { n: "L", V0: v.V0, I0: v.IL }], { v0: true, ival: true, ylab: "I (µA)" }),
        steps: {
          tr: ["Grafikte iki ışığın durdurma gerilimleri aynıdır (−{V0} V): E<sub>k,maks</sub> aynı, dolayısıyla foton enerjisi ve dalga boyu aynıdır.", "Doyma akımı sökülen elektron sayısıyla, o da gelen foton sayısıyla orantılıdır (verim aynı): N ∝ I → N<sub>L</sub> / N<sub>K</sub> = {IL} / {IK}.", "Fotonların enerjisi aynı olduğundan P = N·E ∝ N: P<sub>L</sub> = P<sub>K</sub>·I<sub>L</sub> / I<sub>K</sub> = {PK}·{IL} / {IK} = {PL} mW."],
          en: ["In the graph both lights have the same stopping voltage (−{V0} V): the same E<sub>k,max</sub>, so the photon energy and wavelength are the same.", "The saturation current is proportional to the number of ejected electrons, which is proportional to the number of arriving photons (same efficiency): N ∝ I → N<sub>L</sub> / N<sub>K</sub> = {IL} / {IK}.", "With equal photon energies P = N·E ∝ N: P<sub>L</sub> = P<sub>K</sub>·I<sub>L</sub> / I<sub>K</sub> = {PK}·{IL} / {IK} = {PL} mW."],
          de: ["Im Diagramm haben beide Lichter dieselbe Gegenspannung (−{V0} V): gleiche E<sub>kin,max</sub>, also gleiche Photonenenergie und Wellenlänge.", "Der Sättigungsstrom ist proportional zur Zahl der herausgelösten Elektronen und damit zur Zahl der ankommenden Photonen (gleiche Effizienz): N ∝ I → N<sub>L</sub> / N<sub>K</sub> = {IL} / {IK}.", "Bei gleicher Photonenenergie gilt P = N·E ∝ N: P<sub>L</sub> = P<sub>K</sub>·I<sub>L</sub> / I<sub>K</sub> = {PK}·{IL} / {IK} = {PL} mW."],
        } },
      { // 3: aynı ışık, iki farklı katot: eşik dalga boyu
        vars: {
          lam: { values: [200, 248, 310, 400] }, E: "1240 / lam",
          WA: { values: [1.6, 2, 2.5, 3.1, 4] }, WB: { values: [1.6, 2, 2.5, 3.1, 4] },
          VA: "E - WA", VB: "E - WB", IA: { values: [2, 3, 4, 5, 6] }, IB: { values: [2, 3, 4, 5, 6] },
          z: "1240 / WB", d1: "1240 / VB", d2: "1240 / (E + VB)", d3: "lam * VA / VB", d4: "1240 / WA",
        },
        where: ["VA >= 0.3", "VB >= 0.3", "abs(VA - VB) >= 0.3", "IA != IB", ...distinct(["z", "d1", "d2", "d3", "d4"], 0)],
        answer: "z", decimals: 0, unit: "nm",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dalga boyu {lam} nm olan aynı ışık, katotları A ve B metallerinden yapılmış iki fotosele sırayla düşürülüyor ve fotoelektrik akımın anot–katot gerilimine göre grafikleri çiziliyor (şekil). Grafiğe göre B metalinin eşik dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)",
          "The same light of wavelength {lam} nm falls in turn on two photocells whose cathodes are made of metals A and B, and the photoelectric current is plotted against the anode–cathode voltage for each (figure). According to the graph, what is the threshold wavelength of metal B, in nm? (h·c = 1240 eV·nm)",
          "Dasselbe Licht der Wellenlänge {lam} nm fällt nacheinander auf zwei Fotozellen, deren Kathoden aus den Metallen A und B bestehen; für beide wird der Fotostrom in Abhängigkeit von der Spannung zwischen Anode und Kathode aufgetragen (Abbildung). Welche Grenzwellenlänge in nm hat Metall B laut Diagramm? (h·c = 1240 eV·nm)"),
        figure: (v, f) => ivCiz(f, [{ n: "A", V0: v.VA, I0: v.IA }, { n: "B", V0: v.VB, I0: v.IB }], { names: true, v0: true }),
        steps: {
          tr: ["Işığın foton enerjisi E = 1240 / {lam} = {E:2} eV. B için grafikteki durdurma gerilimi V<sub>B</sub> = {VB:1} V; e·V<sub>B</sub> = {VB:1} eV.", "W<sub>B</sub> = E − e·V<sub>B</sub> = {E:2} − {VB:1} = {WB} eV. (A eğrisi başka bir metalin eğrisidir; doyma akımları yalnız foton sayısıyla ilgilidir.)", "Eşik dalga boyu λ<sub>0</sub> = 1240 / W<sub>B</sub> = 1240 / {WB} = {z} nm."],
          en: ["The photon energy of the light is E = 1240 / {lam} = {E:2} eV. For B the graph gives the stopping voltage V<sub>B</sub> = {VB:1} V; e·V<sub>B</sub> = {VB:1} eV.", "W<sub>B</sub> = E − e·V<sub>B</sub> = {E:2} − {VB:1} = {WB} eV. (Curve A belongs to another metal; the saturation currents only reflect the number of photons.)", "Threshold wavelength λ<sub>0</sub> = 1240 / W<sub>B</sub> = 1240 / {WB} = {z} nm."],
          de: ["Die Photonenenergie des Lichts ist E = 1240 / {lam} = {E:2} eV. Für B liest man die Gegenspannung U<sub>B</sub> = {VB:1} V ab; e·U<sub>B</sub> = {VB:1} eV.", "W<sub>B</sub> = E − e·U<sub>B</sub> = {E:2} − {VB:1} = {WB} eV. (Kurve A gehört zu einem anderen Metall; die Sättigungsströme zeigen nur die Photonenzahl.)", "Grenzwellenlänge λ<sub>0</sub> = 1240 / W<sub>B</sub> = 1240 / {WB} = {z} nm."],
        } },
      { // 4: tek eğri: en büyük sürat
        vars: {
          V0: { values: [0.5, 1, 1.5, 2, 2.5, 3] }, I0: { values: [3, 4, 5, 6] },
          v: "10 * sqrt(3.2 * V0 / 9.1)",
          d1: "10 * sqrt(1.6 * V0 / 9.1)", d2: "10 * 3.2 * V0 / 9.1", d3: "100 * sqrt(3.2 * V0 / 9.1)", d4: "5 * sqrt(3.2 * V0 / 9.1)",
        },
        where: [...distinct(["v", "d1", "d2", "d3", "d4"], 2)],
        answer: "v", decimals: 2, unit: "×10⁵ m/s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir fotoselin katoduna ışık düşürülüyor ve fotoelektrik akımın anot–katot gerilimine göre grafiği şekildeki gibi elde ediliyor. Katottan kopan elektronların en büyük sürati kaç ×10⁵ m/s'dir? (m<sub>e</sub> = 9,1·10⁻³¹ kg, e = 1,6·10<sup>−19</sup> C; elektronlar ışık hızına göre çok yavaştır)",
          "Light falls on the cathode of a photocell, and the photoelectric current is plotted against the anode–cathode voltage as shown. What is the maximum speed of the electrons ejected from the cathode, in ×10⁵ m/s? (m<sub>e</sub> = 9.1·10⁻³¹ kg, e = 1.6·10<sup>−19</sup> C; the electrons are much slower than light)",
          "Licht fällt auf die Kathode einer Fotozelle, und der Fotostrom wird wie abgebildet gegen die Spannung zwischen Anode und Kathode aufgetragen. Welche maximale Geschwindigkeit in ×10⁵ m/s haben die aus der Kathode herausgelösten Elektronen? (m<sub>e</sub> = 9,1·10⁻³¹ kg, e = 1,6·10<sup>−19</sup> C; die Elektronen sind viel langsamer als das Licht)"),
        figure: (v, f) => ivCiz(f, [{ n: "", V0: v.V0, I0: v.I0 }], { v0: true }),
        steps: {
          tr: ["Akımın sıfır olduğu ters gerilim durdurma gerilimidir: V<sub>0</sub> = {V0} V; e·V<sub>0</sub> = E<sub>k,maks</sub> = {V0}·1,6·10<sup>−19</sup> J.", "½·m·v² = e·V<sub>0</sub> → v = √(2·e·V<sub>0</sub> / m) = √(2·1,6·10<sup>−19</sup>·{V0} / 9,1·10<sup>−31</sup>)", "v ≈ {v:2}·10<sup>5</sup> m/s. (Doyma akımının büyüklüğü sürati etkilemez.)"],
          en: ["The reverse voltage at which the current is zero is the stopping voltage: V<sub>0</sub> = {V0} V; e·V<sub>0</sub> = E<sub>k,max</sub> = {V0}·1.6·10<sup>−19</sup> J.", "½·m·v² = e·V<sub>0</sub> → v = √(2·e·V<sub>0</sub> / m) = √(2·1.6·10<sup>−19</sup>·{V0} / 9.1·10<sup>−31</sup>)", "v ≈ {v:2}·10<sup>5</sup> m/s. (The size of the saturation current does not affect the speed.)"],
          de: ["Die Gegenspannung, bei der der Strom null wird, ist die Bremsspannung: U<sub>0</sub> = {V0} V; e·U<sub>0</sub> = E<sub>kin,max</sub> = {V0}·1,6·10<sup>−19</sup> J.", "½·m·v² = e·U<sub>0</sub> → v = √(2·e·U<sub>0</sub> / m) = √(2·1,6·10<sup>−19</sup>·{V0} / 9,1·10<sup>−31</sup>)", "v ≈ {v:2}·10<sup>5</sup> m/s. (Die Größe des Sättigungsstroms beeinflusst die Geschwindigkeit nicht.)"],
        } },
      { // 5: doyma akımından saniyedeki foton sayısı
        vars: {
          V0: { values: [0.8, 1.2, 1.6, 2] }, Is: { values: [1.6, 3.2, 4.8, 6.4, 8] }, q: { values: [2, 5, 10] },
          N: "Is * 6.25 / q",
          d1: "Is * 6.25", d2: "Is * 6.25 * q", d3: "Is * 10 / q", d4: "Is * 6.25 / q / 10",
        },
        where: [...distinct(["N", "d1", "d2", "d3", "d4"], 1)],
        answer: "N", decimals: 1, unit: "×10¹⁴ s⁻¹",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir fotoselin katoduna sürekli ışık düşürülüyor ve fotoelektrik akımın anot–katot gerilimine göre grafiği şekildeki gibi elde ediliyor (akım µA cinsindendir). Katoda gelen her 100 fotonun {q} tanesi bir elektron söküyor ve yeterince büyük gerilimde sökülen elektronların tümü anoda ulaşıyor. Katoda saniyede kaç ×10¹⁴ foton düşmektedir? (e = 1,6·10<sup>−19</sup> C)",
          "Light falls continuously on the cathode of a photocell, and the photoelectric current is plotted against the anode–cathode voltage as shown (the current is in µA). Of every 100 photons arriving at the cathode, {q} eject an electron, and at a large enough voltage all ejected electrons reach the anode. How many ×10¹⁴ photons fall on the cathode per second? (e = 1.6·10<sup>−19</sup> C)",
          "Licht fällt dauerhaft auf die Kathode einer Fotozelle, und der Fotostrom wird wie abgebildet gegen die Spannung zwischen Anode und Kathode aufgetragen (Strom in µA). Von je 100 an der Kathode ankommenden Photonen löst {q} ein Elektron aus, und bei ausreichender Spannung erreichen alle herausgelösten Elektronen die Anode. Wie viele ×10¹⁴ Photonen fallen pro Sekunde auf die Kathode? (e = 1,6·10<sup>−19</sup> C)"),
        figure: (v, f) => ivCiz(f, [{ n: "", V0: v.V0, I0: v.Is }], { n: "", ival: true, ylab: "I (µA)" }),
        steps: {
          tr: ["Yeterince büyük gerilimde akım doyar: I<sub>doy</sub> = {Is:1} µA = {Is:1}·10<sup>−6</sup> A.", "Saniyede anoda ulaşan elektron sayısı N<sub>e</sub> = I / e = {Is:1}·10<sup>−6</sup> / 1,6·10<sup>−19</sup> = {=Is*6.25:2}·10<sup>12</sup> s<sup>−1</sup>.", "Her 100 fotonun {q} tanesi elektron söktüğüne göre foton sayısı N = N<sub>e</sub>·100 / {q} = {N:1}·10<sup>14</sup> s<sup>−1</sup>."],
          en: ["At a large enough voltage the current saturates: I<sub>sat</sub> = {Is:1} µA = {Is:1}·10<sup>−6</sup> A.", "The number of electrons reaching the anode per second is N<sub>e</sub> = I / e = {Is:1}·10<sup>−6</sup> / 1.6·10<sup>−19</sup> = {=Is*6.25:2}·10<sup>12</sup> s<sup>−1</sup>.", "Since {q} of every 100 photons eject an electron, the photon number is N = N<sub>e</sub>·100 / {q} = {N:1}·10<sup>14</sup> s<sup>−1</sup>."],
          de: ["Bei ausreichender Spannung sättigt der Strom: I<sub>Sätt</sub> = {Is:1} µA = {Is:1}·10<sup>−6</sup> A.", "Die Zahl der pro Sekunde an der Anode ankommenden Elektronen ist N<sub>e</sub> = I / e = {Is:1}·10<sup>−6</sup> / 1,6·10<sup>−19</sup> = {=Is*6.25:2}·10<sup>12</sup> s<sup>−1</sup>.", "Da {q} von je 100 Photonen ein Elektron auslösen, ist die Photonenzahl N = N<sub>e</sub>·100 / {q} = {N:1}·10<sup>14</sup> s<sup>−1</sup>."],
        } },
    ],
  });

  // ---------- 3) Şiddet, enerji ve eşik yargıları (yanılgılı) ----------
  add({
    id: "fiz12-modern-fotoelektrik-siddet-esik-yargi", level: 2,
    vars: {
      lam: { values: [310, 400, 496] },
      E: "1240 / lam",
      W: { min: 1.8, max: 4.6, step: 0.1 },
      K: "E - W",
      k: { values: [2, 3, 4] },
      lam2: { values: [200, 248, 310, 400, 620, 775, 1000] },
      E2: "1240 / lam2",
      s1: { values: [0, 1] }, s2: { values: [0, 1] },
    },
    where: ["K >= 0.3", "lam2 != lam", "abs(E2 - W) >= 0.2"],
    statements: [
      { text: T("Sökülen elektronların kinetik enerjisi en fazla {if:s1|{K:1}|{E:1}} eV'tur.", "The maximum kinetic energy of the ejected electrons is {if:s1|{K:1}|{E:1}} eV.", "Die maximale kinetische Energie der herausgelösten Elektronen beträgt {if:s1|{K:1}|{E:1}} eV."),
        truth: "s1" },
      { text: T("Işığın şiddeti {k} katına çıkarılırsa sökülen elektronların en büyük kinetik enerjisi {if:s2|değişmez|{k} katına çıkar}.", "If the intensity of the light is increased {k}-fold, the maximum kinetic energy of the ejected electrons {if:s2|does not change|becomes {k} times as large}.", "Wird die Lichtintensität ver-{k}-facht, {if:s2|ändert sich die maximale kinetische Energie der Elektronen nicht|wird die maximale kinetische Energie der Elektronen {k}-mal so groß}."),
        truth: "s2" },
      { text: T("Aynı metale dalga boyu {lam2} nm olan ışık düşürülürse de elektron sökülür.", "Electrons are also ejected if light of wavelength {lam2} nm falls on the same metal.", "Auch mit Licht der Wellenlänge {lam2} nm werden aus demselben Metall Elektronen herausgelöst."),
        truth: "E2 > W" },
    ],
    // L1: ışığın enerjisini doğrudan elektrona veren ve şiddeti enerjiyle karıştıran öğrenci
    // L2: dalga boyu büyük olan ışığı daha enerjik sanan öğrenci
    lures: [["if(s1 == 1 and s2 == 1 and not (E2 > W), 1, 1 - s1)", "1 - s2", "E2 > W"], ["if(s1 == 0 and s2 == 0 and E2 > W, 1, s1)", "s2", "lam2 > lam"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - s1", "1 - s2", "E2 > W"], ["s1", "s2", "lam2 > lam"]],
    },
    text: T(
      "Bağlanma enerjisi (eşik enerjisi) {W} eV olan bir metal yüzeye dalga boyu {lam} nm olan ışık düşürülüyor ve yüzeyden elektron sökülüyor. Buna göre (h·c = 1240 eV·nm),",
      "Light of wavelength {lam} nm falls on a metal surface with a work function of {W} eV, and electrons are ejected. Therefore (h·c = 1240 eV·nm),",
      "Licht der Wellenlänge {lam} nm fällt auf eine Metalloberfläche mit der Austrittsarbeit {W} eV, und es werden Elektronen herausgelöst. Damit gilt (h·c = 1240 eV·nm):",
    ),
    // Kurgular: 1 ana (E_k,maks, şiddet, başka dalga boyu); 2 fotosel: durdurma gerilimi, doyma akımı, dalga boyu değişimi;
    // 3 eşik dalga boyu verilmiş yüzey; 4 ölçülen durdurma gerilimi ve başka metal; 5 foton enerjisi yetersiz (elektron sökülmüyor).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: fotosel, durdurma gerilimi ve doyma akımı
        vars: {
          lam: { values: [310, 400, 496] }, E: "1240 / lam", W: { min: 1.8, max: 4.6, step: 0.1 }, K: "E - W",
          k: { values: [2, 3, 4] }, lam2: { values: [200, 248, 310, 400, 496, 620] }, E2: "1240 / lam2",
          s1: { values: [0, 1] }, s2: { values: [0, 1] },
        },
        where: ["K >= 0.3", "lam2 != lam", "E2 - W >= 0.2"],
        statements: [
          { text: T("Durdurma gerilimi {if:s1|{K:1}|{E:1}} V'tur.", "The stopping voltage is {if:s1|{K:1}|{E:1}} V.", "Die Gegenspannung beträgt {if:s1|{K:1}|{E:1}} V."), truth: "s1" },
          { text: T("Işığın şiddeti {k} katına çıkarılırsa doyma akımı {if:s2|{k} katına çıkar|değişmez}.", "If the intensity of the light is increased {k}-fold, the saturation current {if:s2|becomes {k} times as large|does not change}.", "Wird die Lichtintensität ver-{k}-facht, {if:s2|wird der Sättigungsstrom {k}-mal so groß|ändert sich der Sättigungsstrom nicht}."), truth: "s2" },
          { text: T("Işığın dalga boyu {lam2} nm yapılırsa durdurma gerilimi artar.", "If the wavelength of the light is changed to {lam2} nm, the stopping voltage increases.", "Wird die Wellenlänge des Lichts auf {lam2} nm geändert, nimmt die Gegenspannung zu."), truth: "lam2 < lam" },
        ],
        // yanılgılar: durdurma gerilimi foton enerjisine (V cinsinden) eşit sanılır; şiddet akımı değiştirmez / dalga boyu ile gerilim doğru orantılı sanılır
        lures: [["1 - s1", "s2", "lam2 < lam"], ["s1", "1 - s2", "lam2 > lam"]],
        text: T(
          "Katodunun bağlanma enerjisi {W} eV olan bir fotosele dalga boyu {lam} nm olan ışık düşürülüyor ve devrede fotoelektrik akım oluşuyor. Buna göre (h·c = 1240 eV·nm; yüzeyden çıkan her foton bir elektron söker, elektronların tümü anota ulaşır),",
          "Light of wavelength {lam} nm falls on a photocell whose cathode has a work function of {W} eV, and a photoelectric current flows in the circuit. Therefore (h·c = 1240 eV·nm; every photon ejects one electron and all electrons reach the anode),",
          "Licht der Wellenlänge {lam} nm fällt auf eine Fotozelle, deren Kathode die Austrittsarbeit {W} eV hat, und im Stromkreis fließt ein Fotostrom. Damit gilt (h·c = 1240 eV·nm; jedes Photon löst ein Elektron aus, alle Elektronen erreichen die Anode):"),
        steps: {
          tr: ["E = 1240 / {lam} = {E:2} eV; E<sub>k,maks</sub> = E − W = {K:1} eV; e·V<sub>0</sub> = E<sub>k,maks</sub> → V<sub>0</sub> = {K:1} V → I {if:s1|doğru|yanlış (bağlanma enerjisi çıkarılmamış)}.", "Şiddet artınca birim zamanda gelen foton, dolayısıyla sökülen elektron sayısı artar; doyma akımı şiddetle orantılı artar → II {if:s2|doğru|yanlış (akım değişmez sanılmış)}.", "Dalga boyu {lam2} nm → E<sub>2</sub> = {E2:2} eV, W = {W} eV'tan büyüktür. Foton enerjisi {if:lam2 < lam|artar|azalır} ({E:2} → {E2:2} eV), durdurma gerilimi {if:lam2 < lam|artar → III doğru.|azalır → III yanlış.}"],
          en: ["E = 1240 / {lam} = {E:2} eV; E<sub>k,max</sub> = E − W = {K:1} eV; e·V<sub>0</sub> = E<sub>k,max</sub> → V<sub>0</sub> = {K:1} V → I is {if:s1|true|false (the work function was not subtracted)}.", "A higher intensity means more photons, hence more ejected electrons, per second; the saturation current grows in proportion → II is {if:s2|true|false (the current was assumed unchanged)}.", "Wavelength {lam2} nm → E<sub>2</sub> = {E2:2} eV, which exceeds W = {W} eV. The photon energy {if:lam2 < lam|increases|decreases} ({E:2} → {E2:2} eV), so the stopping voltage {if:lam2 < lam|increases → III is true.|decreases → III is false.}"],
          de: ["E = 1240 / {lam} = {E:2} eV; E<sub>kin,max</sub> = E − W = {K:1} eV; e·U<sub>0</sub> = E<sub>kin,max</sub> → U<sub>0</sub> = {K:1} V → I ist {if:s1|richtig|falsch (die Austrittsarbeit wurde nicht abgezogen)}.", "Höhere Intensität bedeutet mehr Photonen und damit mehr herausgelöste Elektronen pro Sekunde; der Sättigungsstrom wächst proportional → II ist {if:s2|richtig|falsch (der Strom bleibe gleich)}.", "Wellenlänge {lam2} nm → E<sub>2</sub> = {E2:2} eV, größer als W = {W} eV. Die Photonenenergie {if:lam2 < lam|steigt|sinkt} ({E:2} → {E2:2} eV), die Gegenspannung {if:lam2 < lam|steigt → III ist richtig.|sinkt → III ist falsch.}"],
        } },
      { // 3: eşik dalga boyu verilmiş yüzey
        vars: {
          lam0: { values: [310, 400, 496, 620, 775] }, W: "1240 / lam0", lam: { values: [200, 248, 310, 400] }, E: "1240 / lam", K: "E - W",
          lam2: { values: [200, 248, 310, 400, 496, 620, 775, 1000] },
          s1: { values: [0, 1] }, s2: { values: [0, 1] },
        },
        where: ["K >= 0.3", "lam2 != lam0"],
        statements: [
          { text: T("Yüzeyin bağlanma enerjisi {if:s1|{W:2}|{E:2}} eV'tur.", "The work function of the surface is {if:s1|{W:2}|{E:2}} eV.", "Die Austrittsarbeit der Oberfläche beträgt {if:s1|{W:2}|{E:2}} eV."), truth: "s1" },
          { text: T("Lazer yerine dalga boyu tam {lam0} nm olan ışık kullanılsaydı fotoelektronlar {if:s2|kinetik enerjisiz (E<sub>k</sub> = 0) çıkardı|{W:2} eV kinetik enerjiyle çıkardı}.", "If light of exactly {lam0} nm were used instead of the laser, the photoelectrons would leave {if:s2|with no kinetic energy (E<sub>k</sub> = 0)|with a kinetic energy of {W:2} eV}.", "Würde statt des Lasers Licht von genau {lam0} nm verwendet, träten die Photoelektronen {if:s2|ohne kinetische Energie (E<sub>kin</sub> = 0)|mit einer kinetischen Energie von {W:2} eV} aus."), truth: "s2" },
          { text: T("Levhayı {lam2} nm dalga boylu ışıkla aydınlatmak da fotoelektron oluşturur.", "Illuminating the plate with light of {lam2} nm wavelength also produces photoelectrons.", "Auch eine Beleuchtung der Platte mit Licht der Wellenlänge {lam2} nm erzeugt Photoelektronen."), truth: "lam2 < lam0" },
        ],
        // yanılgılar: bağlanma enerjisi = gelen foton enerjisi; eşik dalga boyundan büyük dalga boyları da elektron sökerek sanılır
        lures: [["1 - s1", "s2", "lam2 < lam0"], ["s1", "1 - s2", "lam2 > lam0"]],
        text: T(
          "Bir laboratuvarda eşik dalga boyu {lam0} nm olarak belirlenen bir metal levha, dalga boyu {lam} nm olan bir lazerle aydınlatılıyor ve levhadan fotoelektronlar çıkıyor. Buna göre (h·c = 1240 eV·nm),",
          "In a laboratory a metal plate whose threshold wavelength has been determined as {lam0} nm is illuminated with a laser of wavelength {lam} nm, and photoelectrons leave the plate. Therefore (h·c = 1240 eV·nm),",
          "In einem Labor wird eine Metallplatte, deren Grenzwellenlänge zu {lam0} nm bestimmt wurde, mit einem Laser der Wellenlänge {lam} nm beleuchtet, und es treten Photoelektronen aus. Damit gilt (h·c = 1240 eV·nm):"),
        steps: {
          tr: ["W = 1240 / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV; gelen foton E = 1240 / {lam} = {E:2} eV → I {if:s1|doğru|yanlış ({E:2} eV fotonun enerjisidir, bağlanma enerjisi değildir)}.", "Eşik dalga boyundaki ışığın fotonu elektronu ancak yüzeyden koparır: E<sub>k,maks</sub> = W − W = 0 → II {if:s2|doğru|yanlış (W kadar kinetik enerji kalmaz)}.", "Elektron sökülmesi için λ ≤ λ<sub>0</sub> olmalıdır: {lam2} {if:lam2 < lam0|<|>} {lam0} → III {if:lam2 < lam0|doğru|yanlış} (dalga boyu eşikten büyükse foton enerjisi W'dan küçüktür)."],
          en: ["W = 1240 / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV; the incident photon has E = 1240 / {lam} = {E:2} eV → I is {if:s1|true|false ({E:2} eV is the photon energy, not the work function)}.", "A photon at the threshold wavelength only just frees the electron: E<sub>k,max</sub> = W − W = 0 → II is {if:s2|true|false (no kinetic energy of W remains)}.", "Ejection needs λ ≤ λ<sub>0</sub>: {lam2} {if:lam2 < lam0|<|>} {lam0} → III is {if:lam2 < lam0|true|false} (above the threshold wavelength the photon energy is less than W)."],
          de: ["W = 1240 / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV; das einfallende Photon hat E = 1240 / {lam} = {E:2} eV → I ist {if:s1|richtig|falsch ({E:2} eV ist die Photonenenergie, nicht die Austrittsarbeit)}.", "Ein Photon bei der Grenzwellenlänge befreit das Elektron gerade eben: E<sub>kin,max</sub> = W − W = 0 → II ist {if:s2|richtig|falsch (es bleibt keine kinetische Energie von W übrig)}.", "Zum Herauslösen muss λ ≤ λ<sub>0</sub> sein: {lam2} {if:lam2 < lam0|<|>} {lam0} → III ist {if:lam2 < lam0|richtig|falsch} (oberhalb der Grenzwellenlänge ist die Photonenenergie kleiner als W)."],
        } },
      { // 4: ölçülen durdurma gerilimi
        vars: {
          lam: { values: [200, 248, 310, 400] }, E: "1240 / lam", V0: { min: 0.4, max: 2, step: 0.2 }, W: "E - V0", W2: { min: 1.8, max: 5, step: 0.1 },
          s1: { values: [0, 1] }, s2: { values: [0, 1] },
        },
        where: ["W >= 1.6", "abs(E - W2) >= 0.2"],
        statements: [
          { text: T("Katodun bağlanma enerjisi {if:s1|{W:1}|{=E+V0:1}} eV'tur.", "The work function of the cathode is {if:s1|{W:1}|{=E+V0:1}} eV.", "Die Austrittsarbeit der Kathode beträgt {if:s1|{W:1}|{=E+V0:1}} eV."), truth: "s1" },
          { text: T("Işığın şiddeti artırılırsa durdurma gerilimi {if:s2|değişmez|artar}.", "If the intensity of the light is increased, the stopping voltage {if:s2|does not change|increases}.", "Wird die Lichtintensität erhöht, {if:s2|ändert sich die Gegenspannung nicht|nimmt die Gegenspannung zu}."), truth: "s2" },
          { text: T("Aynı ışık, bağlanma enerjisi {W2} eV olan başka bir metale düşürülürse elektron sökülür.", "If the same light falls on another metal with a work function of {W2} eV, electrons are ejected.", "Fällt dasselbe Licht auf ein anderes Metall mit der Austrittsarbeit {W2} eV, werden Elektronen herausgelöst."), truth: "E > W2" },
        ],
        // yanılgılar: W = E + V₀; şiddet gerilimi artırır / bağlanma enerjisi büyük olan metal daha kolay elektron verir
        lures: [["1 - s1", "s2", "E > W2"], ["s1", "1 - s2", "E < W2"]],
        text: T(
          "Bir fotoselin katoduna dalga boyu {lam} nm olan ışık düşürülüyor ve fotoelektrik akımı sıfırlayan durdurma gerilimi {V0} V olarak ölçülüyor. Buna göre (h·c = 1240 eV·nm),",
          "Light of wavelength {lam} nm falls on the cathode of a photocell, and the stopping voltage that brings the photocurrent to zero is measured as {V0} V. Therefore (h·c = 1240 eV·nm),",
          "Licht der Wellenlänge {lam} nm fällt auf die Kathode einer Fotozelle, und die Gegenspannung, die den Fotostrom auf null bringt, wird zu {V0} V gemessen. Damit gilt (h·c = 1240 eV·nm):"),
        steps: {
          tr: ["Foton enerjisi E = 1240 / {lam} = {E:2} eV; e·V<sub>0</sub> = E<sub>k,maks</sub> = {V0} eV. W = E − E<sub>k,maks</sub> = {E:2} − {V0} = {W:1} eV → I {if:s1|doğru|yanlış (W = E + V<sub>0</sub> yazılmış)}.", "Şiddet yalnız foton sayısını değiştirir; her fotonun enerjisi ve E<sub>k,maks</sub> aynı kalır, durdurma gerilimi değişmez → II {if:s2|doğru|yanlış}.", "Başka metal için W<sub>2</sub> = {W2} eV; foton enerjisi {E:2} eV, {if:E > W2|W<sub>2</sub>'den büyüktür: elektron sökülür → III doğru.|W<sub>2</sub>'den küçüktür: elektron sökülmez → III yanlış.}"],
          en: ["Photon energy E = 1240 / {lam} = {E:2} eV; e·V<sub>0</sub> = E<sub>k,max</sub> = {V0} eV. W = E − E<sub>k,max</sub> = {E:2} − {V0} = {W:1} eV → I is {if:s1|true|false (W = E + V<sub>0</sub> was used)}.", "The intensity changes only the number of photons; the energy of each photon and E<sub>k,max</sub> stay the same, so the stopping voltage does not change → II is {if:s2|true|false}.", "For the other metal W<sub>2</sub> = {W2} eV; the photon energy {E:2} eV is {if:E > W2|greater than W<sub>2</sub>: electrons are ejected → III is true.|less than W<sub>2</sub>: no electrons are ejected → III is false.}"],
          de: ["Photonenenergie E = 1240 / {lam} = {E:2} eV; e·U<sub>0</sub> = E<sub>kin,max</sub> = {V0} eV. W = E − E<sub>kin,max</sub> = {E:2} − {V0} = {W:1} eV → I ist {if:s1|richtig|falsch (es wurde W = E + U<sub>0</sub> verwendet)}.", "Die Intensität ändert nur die Photonenzahl; Photonenenergie und E<sub>kin,max</sub> bleiben gleich, die Gegenspannung ändert sich nicht → II ist {if:s2|richtig|falsch}.", "Beim anderen Metall ist W<sub>2</sub> = {W2} eV; die Photonenenergie {E:2} eV ist {if:E > W2|größer als W<sub>2</sub>: Elektronen werden herausgelöst → III ist richtig.|kleiner als W<sub>2</sub>: Es werden keine Elektronen herausgelöst → III ist falsch.}"],
        } },
      { // 5: foton enerjisi bağlanma enerjisinden küçük, elektron sökülmüyor
        vars: {
          lam: { values: [496, 620, 775, 1000] }, E: "1240 / lam", W: { min: 1.8, max: 4.6, step: 0.1 },
          k: { values: [2, 3, 5, 10] }, lam2: { values: [200, 248, 310, 400, 496, 620] }, E2: "1240 / lam2",
          s1: { values: [0, 1] }, s2: { values: [0, 1] },
        },
        where: ["W - E >= 0.2", "lam2 != lam", "abs(E2 - W) >= 0.2"],
        statements: [
          { text: T("Işığın şiddeti {k} katına çıkarılırsa {if:s1|yine elektron sökülmez|elektron sökülmeye başlar}.", "If the intensity of the light is increased {k}-fold, {if:s1|still no electrons are ejected|electrons start to be ejected}.", "Wird die Lichtintensität ver-{k}-facht, {if:s1|werden weiterhin keine Elektronen herausgelöst|beginnen Elektronen herausgelöst zu werden}."), truth: "s1" },
          { text: T("Işık yüzeye daha uzun süre düşürülürse {if:s2|yine elektron sökülmez|elektronlar enerji biriktirerek sökülür}.", "If the light falls on the surface for a longer time, {if:s2|still no electrons are ejected|electrons are ejected after they build up energy}.", "Fällt das Licht länger auf die Oberfläche, {if:s2|werden weiterhin keine Elektronen herausgelöst|werden Elektronen herausgelöst, nachdem sie Energie angesammelt haben}."), truth: "s2" },
          { text: T("Lazer {lam2} nm dalga boylu bir lazerle değiştirilirse devreden akım geçer.", "If the laser is replaced by one of wavelength {lam2} nm, a current flows in the circuit.", "Wird der Laser durch einen mit der Wellenlänge {lam2} nm ersetzt, fließt ein Strom im Stromkreis."), truth: "E2 > W" },
        ],
        // yanılgılar: yeterince şiddetli ya da uzun süre ışık eninde sonunda elektron sökerek sanılır
        lures: [["1 - s1", "1 - s2", "E2 > W"], ["1 - s1", "s2", "lam2 > lam"]],
        text: T(
          "Bir fotosel katodunun bağlanma enerjisi {W} eV'tur. Katot, {lam} nm dalga boylu bir diyot lazerle aydınlatılıyor ve devreden hiç akım geçmiyor. Buna göre (h·c = 1240 eV·nm),",
          "The cathode of a photocell has a work function of {W} eV. It is illuminated with a diode laser of wavelength {lam} nm, and no current at all flows in the circuit. Therefore (h·c = 1240 eV·nm),",
          "Die Kathode einer Fotozelle hat die Austrittsarbeit {W} eV. Sie wird mit einem Diodenlaser der Wellenlänge {lam} nm beleuchtet, und im Stromkreis fließt überhaupt kein Strom. Damit gilt (h·c = 1240 eV·nm):"),
        steps: {
          tr: ["Foton enerjisi E = 1240 / {lam} = {E:2} eV, W = {W} eV'tan küçüktür; bir elektron yalnız bir fotonun enerjisini alır, bu yetmez.", "Şiddet artınca yalnız foton sayısı artar, her fotonun enerjisi değişmez → I {if:s1|doğru|yanlış}. Süre uzayınca da fotonların enerjisi birikmez → II {if:s2|doğru|yanlış (enerji birikmesi olmaz)}.", "Dalga boyu {lam2} nm → E<sub>2</sub> = {E2:2} eV, W = {W} eV'tan {if:E2 > W|büyüktür: elektron sökülür → III doğru.|küçüktür: elektron sökülmez → III yanlış.}"],
          en: ["The photon energy E = 1240 / {lam} = {E:2} eV is less than W = {W} eV; an electron absorbs the energy of only one photon, and this is not enough.", "A higher intensity only means more photons; the energy of each photon stays the same → I is {if:s1|true|false}. A longer time does not let the photon energies add up → II is {if:s2|true|false (energy is not stored up)}.", "Wavelength {lam2} nm → E<sub>2</sub> = {E2:2} eV, which is {if:E2 > W|greater than W = {W} eV: electrons are ejected → III is true.|less than W = {W} eV: no electrons are ejected → III is false.}"],
          de: ["Die Photonenenergie E = 1240 / {lam} = {E:2} eV ist kleiner als W = {W} eV; ein Elektron nimmt die Energie nur eines Photons auf, das reicht nicht.", "Höhere Intensität bedeutet nur mehr Photonen; die Energie jedes Photons bleibt gleich → I ist {if:s1|richtig|falsch}. Auch mit längerer Zeit addieren sich die Photonenenergien nicht → II ist {if:s2|richtig|falsch (Energie wird nicht angesammelt)}.", "Wellenlänge {lam2} nm → E<sub>2</sub> = {E2:2} eV, das ist {if:E2 > W|größer als W = {W} eV: Elektronen werden herausgelöst → III ist richtig.|kleiner als W = {W} eV: Es werden keine Elektronen herausgelöst → III ist falsch.}"],
        } },
    ],
  });

  // ---------- 4) Üç deneyde durdurma gerilimi sıralaması (yanılgılı) ----------
  add({
    id: "fiz12-modern-durdurma-gerilimi-siralama", level: 2,
    vars: {
      lK: { values: [200, 248, 310, 400, 496, 620] }, lL: { values: [200, 248, 310, 400, 496, 620] }, lM: { values: [200, 248, 310, 400, 496, 620] },
      WK: { min: 1.8, max: 4.6, step: 0.1 }, WL: { min: 1.8, max: 4.6, step: 0.1 }, WM: { min: 1.8, max: 4.6, step: 0.1 },
      PK: { values: [1, 2, 3, 5, 10] }, PL: { values: [1, 2, 3, 5, 10] }, PM: { values: [1, 2, 3, 5, 10] },
      VK: "1240 / lK - WK", VL: "1240 / lL - WL", VM: "1240 / lM - WM",
    },
    where: ["VK >= 0.2 and VL >= 0.2 and VM >= 0.2", "PK != PL and PK != PM and PL != PM"],
    items: { K: "VK", L: "VL", M: "VM" },
    // yanılgılar: yalnız ışığın enerjisine bakmak; ışığın gücüne (şiddetine) bakmak
    lures: [{ K: "1 / lK", L: "1 / lL", M: "1 / lM" }, { K: "PK", L: "PL", M: "PM" }],
    symbol: "V",
    text: T(
      "Üç fotoelektrik deneyinde şu düzenekler kullanılıyor:<br>K: bağlanma enerjisi {WK} eV olan metale, gücü {PK} mW ve dalga boyu {lK} nm olan ışık;<br>L: bağlanma enerjisi {WL} eV olan metale, gücü {PL} mW ve dalga boyu {lL} nm olan ışık;<br>M: bağlanma enerjisi {WM} eV olan metale, gücü {PM} mW ve dalga boyu {lM} nm olan ışık düşürülüyor.<br>Sökülen elektronların durdurma gerilimleri V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm)",
      "Three photoelectric experiments use the following set-ups:<br>K: light of power {PK} mW and wavelength {lK} nm on a metal with a work function of {WK} eV;<br>L: light of power {PL} mW and wavelength {lL} nm on a metal with a work function of {WL} eV;<br>M: light of power {PM} mW and wavelength {lM} nm on a metal with a work function of {WM} eV.<br>How are the stopping voltages V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> of the ejected electrons related? (h·c = 1240 eV·nm)",
      "In drei Versuchen zum Photoeffekt fällt Licht auf Metalle:<br>K: Licht mit {PK} mW Leistung und {lK} nm Wellenlänge auf ein Metall mit {WK} eV Austrittsarbeit;<br>L: Licht mit {PL} mW Leistung und {lL} nm Wellenlänge auf ein Metall mit {WL} eV Austrittsarbeit;<br>M: Licht mit {PM} mW Leistung und {lM} nm Wellenlänge auf ein Metall mit {WM} eV Austrittsarbeit.<br>Wie verhalten sich die Gegenspannungen V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> zueinander? (h·c = 1240 eV·nm)",
    ),
    // Kurgular: 1 ana (her deneyde metal, güç, dalga boyu farklı); 2 aynı metal, üç ışık; 3 aynı ışık, üç metal (bağlanma enerjisi);
    // 4 doyma akımı sıralaması (güç ve dalga boyu); 5 aynı ışık, üç metal (eşik dalga boyları).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: aynı metal, üç farklı ışık
        vars: {
          W: { min: 1.8, max: 3.0, step: 0.1 },
          lK: { values: [200, 248, 310, 400, 496] }, lL: { values: [200, 248, 310, 400, 496] }, lM: { values: [200, 248, 310, 400, 496] },
          PK: { values: [1, 2, 3, 5, 10] }, PL: { values: [1, 2, 3, 5, 10] }, PM: { values: [1, 2, 3, 5, 10] },
          VK: "1240 / lK - W", VL: "1240 / lL - W", VM: "1240 / lM - W",
        },
        where: ["VK >= 0.2 and VL >= 0.2 and VM >= 0.2", "lK != lL and lL != lM and lK != lM", "PK != PL and PK != PM and PL != PM"],
        items: { K: "VK", L: "VL", M: "VM" },
        // yanılgılar: ışığın gücüne (şiddetine) bakmak; dalga boyu uzun olanın durdurma gerilimi büyüktür
        lures: [{ K: "PK", L: "PL", M: "PM" }, { K: "lK", L: "lL", M: "lM" }],
        symbol: "V",
        text: T(
          "Bağlanma enerjisi {W} eV olan aynı katot metaline üç ayrı deneyde ışık düşürülüyor: K deneyinde gücü {PK} mW ve dalga boyu {lK} nm; L deneyinde gücü {PL} mW ve dalga boyu {lL} nm; M deneyinde gücü {PM} mW ve dalga boyu {lM} nm olan ışık. Sökülen elektronların durdurma gerilimleri V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm)",
          "Light falls on the same cathode metal, with a work function of {W} eV, in three experiments: in K the power is {PK} mW and the wavelength {lK} nm; in L the power is {PL} mW and the wavelength {lL} nm; in M the power is {PM} mW and the wavelength {lM} nm. How are the stopping voltages V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> of the ejected electrons related? (h·c = 1240 eV·nm)",
          "In drei Versuchen fällt Licht auf dasselbe Kathodenmetall mit der Austrittsarbeit {W} eV: bei K mit {PK} mW Leistung und {lK} nm Wellenlänge, bei L mit {PL} mW und {lL} nm, bei M mit {PM} mW und {lM} nm. Wie verhalten sich die Gegenspannungen V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> der herausgelösten Elektronen? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["V<sub>0</sub> = 1240 / λ − W ve W ortak olduğundan sıralama yalnız dalga boyuna bağlıdır; güç sonucu etkilemez.", "Durdurma gerilimleri (V): K: {VK:2}, L: {VL:2}, M: {VM:2}.", "Dalga boyu küçük olanın durdurma gerilimi büyüktür. (Sık hata: gücü büyük olana büyük gerilim vermek.)"],
          en: ["V<sub>0</sub> = 1240 / λ − W and W is common, so the ranking depends only on the wavelength; the power does not matter.", "Stopping voltages (V): K: {VK:2}, L: {VL:2}, M: {VM:2}.", "The shorter the wavelength, the larger the stopping voltage. (Common mistake: giving the larger voltage to the more powerful light.)"],
          de: ["V<sub>0</sub> = 1240 / λ − W, und W ist gleich, also hängt die Reihenfolge nur von der Wellenlänge ab; die Leistung spielt keine Rolle.", "Gegenspannungen (V): K: {VK:2}, L: {VL:2}, M: {VM:2}.", "Je kürzer die Wellenlänge, desto größer die Gegenspannung. (Häufiger Fehler: der leistungsstärkeren Lichtquelle die größere Spannung zuordnen.)"],
        } },
      { // 3: aynı ışık, üç farklı metal
        vars: {
          lam: { values: [200, 248, 310, 400] }, E: "1240 / lam",
          WK: { min: 1.8, max: 4.6, step: 0.1 }, WL: { min: 1.8, max: 4.6, step: 0.1 }, WM: { min: 1.8, max: 4.6, step: 0.1 },
          VK: "E - WK", VL: "E - WL", VM: "E - WM",
        },
        where: ["VK >= 0.2 and VL >= 0.2 and VM >= 0.2", "WK != WL and WL != WM and WK != WM"],
        items: { K: "VK", L: "VL", M: "VM" },
        // yanılgı: bağlanma enerjisi büyük olan metalden çıkan elektronun enerjisi büyüktür
        lures: [{ K: "WK", L: "WL", M: "WM" }],
        symbol: "V",
        text: T(
          "Bağlanma enerjileri K için {WK} eV, L için {WL} eV, M için {WM} eV olan üç metal levhaya aynı kaynaktan çıkan, dalga boyu {lam} nm olan ışık düşürülüyor. Sökülen elektronların durdurma gerilimleri V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm)",
          "Light of wavelength {lam} nm from the same source falls on three metal plates with work functions of {WK} eV (K), {WL} eV (L) and {WM} eV (M). How are the stopping voltages V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> of the ejected electrons related? (h·c = 1240 eV·nm)",
          "Licht der Wellenlänge {lam} nm aus derselben Quelle fällt auf drei Metallplatten mit den Austrittsarbeiten {WK} eV (K), {WL} eV (L) und {WM} eV (M). Wie verhalten sich die Gegenspannungen V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> der herausgelösten Elektronen? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Fotonun enerjisi ortaktır: E = 1240 / {lam} = {E:2} eV.", "V<sub>0</sub> = E − W: K: {VK:2}, L: {VL:2}, M: {VM:2} V.", "Bağlanma enerjisi küçük olan metalin durdurma gerilimi büyüktür. (Sık hata: bağlanma enerjisi büyük olana büyük gerilim vermek.)"],
          en: ["The photon energy is common: E = 1240 / {lam} = {E:2} eV.", "V<sub>0</sub> = E − W: K: {VK:2}, L: {VL:2}, M: {VM:2} V.", "The metal with the smaller work function has the larger stopping voltage. (Common mistake: giving the larger voltage to the larger work function.)"],
          de: ["Die Photonenenergie ist gemeinsam: E = 1240 / {lam} = {E:2} eV.", "V<sub>0</sub> = E − W: K: {VK:2}, L: {VL:2}, M: {VM:2} V.", "Das Metall mit der kleineren Austrittsarbeit hat die größere Gegenspannung. (Häufiger Fehler: der größeren Austrittsarbeit die größere Spannung zuordnen.)"],
        } },
      { // 4: doyma akımı sıralaması
        vars: {
          W: { values: [1.8, 1.9] },
          lK: { values: [400, 496, 620] }, lL: { values: [400, 496, 620] }, lM: { values: [400, 496, 620] },
          PK: { values: [1, 2, 3, 5, 10] }, PL: { values: [1, 2, 3, 5, 10] }, PM: { values: [1, 2, 3, 5, 10] },
          IK: "PK * lK", IL: "PL * lL", IM: "PM * lM",
        },
        where: ["IK != IL and IL != IM and IK != IM"],
        items: { K: "IK", L: "IL", M: "IM" },
        // yanılgılar: yalnız güce bakmak; foton enerjisi büyük olanın akımı büyüktür
        lures: [{ K: "PK", L: "PL", M: "PM" }, { K: "1 / lK", L: "1 / lL", M: "1 / lM" }],
        symbol: "I",
        text: T(
          "Bağlanma enerjisi {W} eV olan bir katoda üç ayrı deneyde ışık düşürülüyor: K deneyinde gücü {PK} mW ve dalga boyu {lK} nm; L deneyinde gücü {PL} mW ve dalga boyu {lL} nm; M deneyinde gücü {PM} mW ve dalga boyu {lM} nm. Her deneyde gelen fotonların aynı yüzdesi elektron söküyor ve sökülen elektronların tümü anota ulaşıyor. Fotoelektrik akımları I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm)",
          "Light falls on a cathode with a work function of {W} eV in three experiments: in K the power is {PK} mW and the wavelength {lK} nm; in L the power is {PL} mW and the wavelength {lL} nm; in M the power is {PM} mW and the wavelength {lM} nm. In every experiment the same percentage of the arriving photons ejects an electron and all ejected electrons reach the anode. How are the photocurrents I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> related? (h·c = 1240 eV·nm)",
          "In drei Versuchen fällt Licht auf eine Kathode mit der Austrittsarbeit {W} eV: bei K mit {PK} mW Leistung und {lK} nm Wellenlänge, bei L mit {PL} mW und {lL} nm, bei M mit {PM} mW und {lM} nm. In jedem Versuch löst derselbe Prozentsatz der ankommenden Photonen ein Elektron aus, und alle Elektronen erreichen die Anode. Wie verhalten sich die Fotoströme I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub>? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Her deneyde fotonun enerjisi bağlanma enerjisinden büyüktür (≥ 2,0 eV), elektron sökülür; akım saniyedeki foton sayısıyla orantılıdır: I ∝ N.", "N = P / E = P·λ / (h·c) olduğundan I ∝ P·λ: K: {=PK*lK:0}, L: {=PL*lL:0}, M: {=PM*lM:0} (mW·nm).", "Çarpımı büyük olanın akımı büyüktür. (Sık hata: yalnız güce ya da foton enerjisine bakmak.)"],
          en: ["In every experiment the photon energy exceeds the work function (≥ 2.0 eV), so electrons are ejected; the current is proportional to the number of photons per second: I ∝ N.", "N = P / E = P·λ / (h·c), so I ∝ P·λ: K: {=PK*lK:0}, L: {=PL*lL:0}, M: {=PM*lM:0} (mW·nm).", "The larger the product, the larger the current. (Common mistake: looking only at the power or at the photon energy.)"],
          de: ["In jedem Versuch übersteigt die Photonenenergie die Austrittsarbeit (≥ 2,0 eV), es werden also Elektronen ausgelöst; die Stromstärke ist proportional zur Photonenzahl pro Sekunde: I ∝ N.", "N = P / E = P·λ / (h·c), also I ∝ P·λ: K: {=PK*lK:0}, L: {=PL*lL:0}, M: {=PM*lM:0} (mW·nm).", "Je größer das Produkt, desto größer der Strom. (Häufiger Fehler: nur auf die Leistung oder die Photonenenergie achten.)"],
        } },
      { // 5: aynı ışık, üç metal, eşik dalga boyları verilmiş
        vars: {
          lam: { values: [200, 248, 310, 400] }, E: "1240 / lam",
          zK: { values: [300, 350, 400, 450, 500, 550] }, zL: { values: [300, 350, 400, 450, 500, 550] }, zM: { values: [300, 350, 400, 450, 500, 550] },
          VK: "E - 1240 / zK", VL: "E - 1240 / zL", VM: "E - 1240 / zM",
        },
        where: ["zK != zL and zL != zM and zK != zM", "VK >= 0.2 and VL >= 0.2 and VM >= 0.2"],
        items: { K: "VK", L: "VL", M: "VM" },
        // yanılgı: eşik dalga boyu büyük olan metalin durdurma gerilimi küçüktür (eşik dalga boyunu bağlanma enerjisiyle doğru orantılı sanmak)
        lures: [{ K: "1 / zK", L: "1 / zL", M: "1 / zM" }],
        symbol: "V",
        text: T(
          "Eşik dalga boyları K için {zK} nm, L için {zL} nm, M için {zM} nm olan üç metal yüzeye dalga boyu {lam} nm olan ışık düşürülüyor. Sökülen elektronların durdurma gerilimleri V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm)",
          "Light of wavelength {lam} nm falls on three metal surfaces with threshold wavelengths of {zK} nm (K), {zL} nm (L) and {zM} nm (M). How are the stopping voltages V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> of the ejected electrons related? (h·c = 1240 eV·nm)",
          "Licht der Wellenlänge {lam} nm fällt auf drei Metalloberflächen mit den Grenzwellenlängen {zK} nm (K), {zL} nm (L) und {zM} nm (M). Wie verhalten sich die Gegenspannungen V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> der herausgelösten Elektronen? (h·c = 1240 eV·nm)"),
        steps: {
          tr: ["Bağlanma enerjisi W = 1240 / λ<sub>0</sub>; foton enerjisi E = 1240 / {lam} = {E:2} eV.", "V<sub>0</sub> = E − 1240 / λ<sub>0</sub>: K: {VK:2}, L: {VL:2}, M: {VM:2} V.", "Eşik dalga boyu büyük olan metalin bağlanma enerjisi küçüktür; durdurma gerilimi büyüktür. (Sık hata: eşik dalga boyu büyük olana küçük gerilim vermek.)"],
          en: ["The work function is W = 1240 / λ<sub>0</sub>; the photon energy is E = 1240 / {lam} = {E:2} eV.", "V<sub>0</sub> = E − 1240 / λ<sub>0</sub>: K: {VK:2}, L: {VL:2}, M: {VM:2} V.", "The metal with the longer threshold wavelength has the smaller work function and the larger stopping voltage. (Common mistake: giving the smaller voltage to the longer threshold wavelength.)"],
          de: ["Die Austrittsarbeit ist W = 1240 / λ<sub>0</sub>; die Photonenenergie ist E = 1240 / {lam} = {E:2} eV.", "V<sub>0</sub> = E − 1240 / λ<sub>0</sub>: K: {VK:2}, L: {VL:2}, M: {VM:2} V.", "Das Metall mit der größeren Grenzwellenlänge hat die kleinere Austrittsarbeit und die größere Gegenspannung. (Häufiger Fehler: der größeren Grenzwellenlänge die kleinere Spannung zuordnen.)"],
        } },
    ],
  });

  // ---------- 5) Yazılı: fotoselli kapı (MEB yazılı biçimi) ----------
  // Fotoselli kapı kurgularının ortak "yeni ışık elektron sökebilir mi" maddesi (cik: 1 evet, 2 hayır); wd: W'nin ondalık basamağı
  const fkSecim = (tr, en, de, wd) => ({
    kind: "select", points: 2,
    text: T(tr, en, de),
    options: [T("Evet, sökülür", "Yes, they are ejected", "Ja, sie werden herausgelöst"), T("Hayır, sökülmez", "No, they are not ejected", "Nein, sie werden nicht herausgelöst")],
    answer: "cik",
    solution: T(
      `E = 1240 / {lam2} ≈ {E2:2} eV; bu değer W = {W:${wd}} eV'tan {if:cik == 1|büyüktür: elektron sökülür.|küçüktür: ışık ne kadar güçlü olursa olsun elektron sökülmez.}`,
      `E = 1240 / {lam2} ≈ {E2:2} eV; this is {if:cik == 1|greater than W = {W:${wd}} eV: electrons are ejected.|less than W = {W:${wd}} eV: no electrons are ejected, however intense the light is.}`,
      `E = 1240 / {lam2} ≈ {E2:2} eV; das ist {if:cik == 1|größer als W = {W:${wd}} eV: Elektronen werden herausgelöst.|kleiner als W = {W:${wd}} eV: Es werden keine Elektronen herausgelöst, egal wie intensiv das Licht ist.}`),
  });

  QB.add({
    id: "yazili-modern-fotoselli-kapi",
    subject: "fizik", topic: "modern", grade: 12, level: 2,
    outcome: "FİZ.12.4.3",
    vars: {
      lam: { values: [248, 310, 400] },
      E: "1240 / lam",
      W: { min: 2.1, max: 2.9, step: 0.1 },
      K: "E - W",
      P: { values: [1, 2, 4, 5, 8] },
      N: "P * 10 / (E * 1.6)",            // ×10¹⁵ foton/s
      lam2: { values: [413, 496, 620, 700] },
      E2: "1240 / lam2",
      cik: "if(E2 > W, 1, 2)",
    },
    where: ["abs(E2 - W) >= 0.15"],
    text: T(
      "Bir mağazanın otomatik kapısında, kapının bir yanındaki kaynaktan çıkan ışık karşı yandaki fotosele düşmektedir. Işık yolu kesilince fotoselden geçen akım durur ve kapı açılır. Kaynak, gücü {P} mW ve dalga boyu {lam} nm olan ışık yaymaktadır; fotoselin katodundaki metalin bağlanma enerjisi {W} eV'tur. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)",
      "In the automatic door of a shop, light from a source on one side of the door falls on a photocell on the other side. When the light path is blocked, the current through the photocell stops and the door opens. The source emits light of power {P} mW and wavelength {lam} nm; the metal of the photocell's cathode has a work function of {W} eV. (h·c = 1240 eV·nm, 1 eV = 1.6·10<sup>−19</sup> J)",
      "Bei der automatischen Tür eines Geschäfts fällt Licht aus einer Quelle auf der einen Seite auf eine Fotozelle auf der anderen Seite. Wird der Lichtweg unterbrochen, hört der Strom durch die Fotozelle auf und die Tür öffnet sich. Die Quelle sendet Licht mit {P} mW Leistung und {lam} nm Wellenlänge aus; das Kathodenmetall der Fotozelle hat die Austrittsarbeit {W} eV. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "eV", answer: "E", decimals: 1,
        text: T("Kaynağın yaydığı bir fotonun enerjisi kaç eV'tur?", "What is the energy of one photon from the source, in eV?", "Welche Energie in eV hat ein Photon der Quelle?"),
        solution: T("E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV"),
      },
      {
        kind: "number", points: 2, unit: "eV", answer: "K", decimals: 1,
        text: T("Katottan sökülen elektronların kinetik enerjisi en fazla kaç eV'tur?", "What is the maximum kinetic energy of the electrons ejected from the cathode, in eV?", "Wie groß ist die maximale kinetische Energie der aus der Kathode gelösten Elektronen in eV?"),
        partial: [{ points: 1, text: T("Einstein bağıntısını yazar: E = W + E<sub>k,maks</sub>.", "Writes Einstein's equation: E = W + E<sub>k,max</sub>.", "Schreibt die Einstein-Gleichung: E = W + E<sub>k,max</sub>.") }],
        solution: T("E<sub>k,maks</sub> = E − W = {E:1} − {W} = {K:1} eV", "E<sub>k,max</sub> = E − W = {E:1} − {W} = {K:1} eV", "E<sub>k,max</sub> = E − W = {E:1} − {W} = {K:1} eV"),
      },
      {
        kind: "number", points: 2, unit: "× 10¹⁵", answer: "N", decimals: 2,
        text: T("Kaynak bir saniyede kaç foton yayar? (Cevabı 10¹⁵ cinsinden yazınız.)", "How many photons does the source emit per second? (Give the answer in units of 10¹⁵.)", "Wie viele Photonen sendet die Quelle pro Sekunde aus? (Antwort in Einheiten von 10¹⁵.)"),
        partial: [{ points: 1, text: T("Foton enerjisini joule cinsine çevirir.", "Converts the photon energy to joules.", "Rechnet die Photonenenergie in Joule um.") }],
        solution: T(
          "Bir fotonun enerjisi {E:1} · 1,6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:2}·10<sup>15</sup> foton/s",
          "Energy of one photon: {E:1} · 1.6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:2}·10<sup>15</sup> photons/s",
          "Energie eines Photons: {E:1} · 1,6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:2}·10<sup>15</sup> Photonen/s",
        ),
      },
      {
        kind: "select", points: 2,
        text: T("Kaynak, dalga boyu {lam2} nm olan ışık yayan bir lambayla değiştirilirse fotoselde elektron sökülür mü?", "If the source is replaced by a lamp emitting light of wavelength {lam2} nm, are electrons ejected in the photocell?", "Werden in der Fotozelle Elektronen herausgelöst, wenn die Quelle durch eine Lampe mit {lam2} nm Wellenlänge ersetzt wird?"),
        options: [T("Evet, sökülür", "Yes, they are ejected", "Ja, sie werden herausgelöst"), T("Hayır, sökülmez", "No, they are not ejected", "Nein, sie werden nicht herausgelöst")],
        answer: "cik",
        solution: T(
          "E = 1240 / {lam2} ≈ {E2:2} eV; bu değer W = {W} eV'tan {if:cik == 1|büyüktür: elektron sökülür.|küçüktür: lamba ne kadar güçlü olursa olsun elektron sökülmez.}",
          "E = 1240 / {lam2} ≈ {E2:2} eV; this is {if:cik == 1|greater than W = {W} eV: electrons are ejected.|less than W = {W} eV: no electrons are ejected, however bright the lamp is.}",
          "E = 1240 / {lam2} ≈ {E2:2} eV; das ist {if:cik == 1|größer als W = {W} eV: Elektronen werden herausgelöst.|kleiner als W = {W} eV: Es werden keine Elektronen herausgelöst, egal wie hell die Lampe ist.}",
        ),
      },
      {
        kind: "text",
        text: T(
          "Bir öğrenci “Kırmızı ışık veren lambanın gücünü çok artırırsak fotosel yine çalışır.” diyor. Bu fotoselin katodu için (W = {W} eV) bu görüşü değerlendiriniz. (Kırmızı ışığın dalga boyu yaklaşık 650 nm'dir.)",
          "A student says: “If we make the red lamp much more powerful, the photocell will work anyway.” Evaluate this claim for this cathode (W = {W} eV). (Red light has a wavelength of about 650 nm.)",
          "Ein Schüler sagt: „Wenn wir die rote Lampe viel stärker machen, funktioniert die Fotozelle trotzdem.“ Beurteile diese Aussage für diese Kathode (W = {W} eV). (Rotes Licht hat eine Wellenlänge von etwa 650 nm.)",
        ),
        model: T(
          "Katılmam. Kırmızı ışığın bir fotonunun enerjisi 1240 / 650 ≈ 1,9 eV'tur; bu, bağlanma enerjisinden ({W} eV) küçüktür. Bir elektron yalnız bir fotonun enerjisini alır; fotonların enerjisi birikmez. Gücü artırmak yalnız foton sayısını artırır, her fotonun enerjisi aynı kalır; bu yüzden hiç elektron sökülmez ve fotosel çalışmaz. Elektron sökmek için frekansı daha büyük (dalga boyu daha küçük) ışık gerekir.",
          "I disagree. One photon of red light has an energy of 1240 / 650 ≈ 1.9 eV, which is less than the work function ({W} eV). An electron absorbs the energy of a single photon; photon energies do not add up. More power only means more photons, each with the same energy, so no electrons are ejected and the photocell does not work. Light of higher frequency (shorter wavelength) is needed.",
          "Ich stimme nicht zu. Ein Photon roten Lichts hat die Energie 1240 / 650 ≈ 1,9 eV, weniger als die Austrittsarbeit ({W} eV). Ein Elektron nimmt die Energie eines einzelnen Photons auf; Photonenenergien addieren sich nicht. Mehr Leistung bedeutet nur mehr Photonen mit jeweils gleicher Energie, daher werden keine Elektronen herausgelöst und die Fotozelle arbeitet nicht. Nötig ist Licht höherer Frequenz (kleinerer Wellenlänge).",
        ),
        rubric: [
          { points: 1, text: T("Kırmızı fotonun enerjisini (≈ 1,9 eV) hesaplayıp W ile karşılaştırır.", "Calculates the red photon energy (≈ 1.9 eV) and compares it with W.", "Berechnet die Energie eines roten Photons (≈ 1,9 eV) und vergleicht sie mit W.") },
          { points: 2, text: T("Gücün yalnız foton sayısını artırdığını, bir elektronun tek bir fotonun enerjisini aldığını açıklar.", "Explains that more power only increases the number of photons and that an electron absorbs the energy of a single photon.", "Erklärt, dass mehr Leistung nur die Zahl der Photonen erhöht und ein Elektron die Energie eines einzelnen Photons aufnimmt.") },
          { points: 1, text: T("Elektron sökmek için daha büyük frekanslı ışık gerektiğini belirtir.", "States that light of a higher frequency is needed.", "Gibt an, dass Licht höherer Frequenz nötig ist.") },
        ],
      },
    ],
    // Kurgular: 1 ana (mağaza kapısı: E, E_k, foton sayısı); 2 müze hırsız alarmı (durdurma gerilimi, verimli fotosel akımı);
    // 3 sokak lambası fotoseli (eşik dalga boyundan W, elektron sürati); 4 konveyör ürün sayacı (ölçülen V₀'dan W ve eşik dalga boyu);
    // 5 UV alev dedektörü (µW düzeyinde güç, saniyedeki foton sayısı).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: müze hırsız alarmı
        vars: {
          lam: { values: [248, 310, 400] }, E: "1240 / lam", W: { min: 2.1, max: 2.9, step: 0.1 }, V0: "E - W",
          P: { values: [1, 2, 4, 5, 8] }, q: { values: [1, 2, 4, 5] }, I: "10 * P * q / E",
          lam2: { values: [413, 496, 620, 700] }, E2: "1240 / lam2", cik: "if(E2 > W, 1, 2)",
        },
        where: ["abs(E2 - W) >= 0.15", "V0 >= 0.2"],
        text: T(
          "Bir müzenin hırsız alarm sisteminde, salonun bir köşesindeki lazerden çıkan ışık karşı duvardaki fotosele düşmektedir. Işık demeti kesilince fotoselden geçen akım düşer ve alarm çalar. Lazerin gücü {P} mW, dalga boyu {lam} nm'dir; fotoselin katodundaki metalin bağlanma enerjisi {W} eV'tur. Fotosele gelen her 100 fotonun {q} tanesi bir elektron sökmekte ve sökülen elektronların tümü anoda ulaşmaktadır. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)",
          "In the burglar alarm of a museum, light from a laser in a corner of the hall falls on a photocell on the opposite wall. When the beam is blocked, the current through the photocell drops and the alarm sounds. The laser has a power of {P} mW and a wavelength of {lam} nm; the metal of the photocell's cathode has a work function of {W} eV. Of every 100 photons reaching the photocell, {q} eject an electron, and all ejected electrons reach the anode. (h·c = 1240 eV·nm, 1 eV = 1.6·10<sup>−19</sup> J)",
          "Bei der Alarmanlage eines Museums fällt Licht eines Lasers in einer Ecke des Saals auf eine Fotozelle an der gegenüberliegenden Wand. Wird der Strahl unterbrochen, sinkt der Strom durch die Fotozelle und der Alarm ertönt. Der Laser hat {P} mW Leistung und {lam} nm Wellenlänge; das Kathodenmetall der Fotozelle hat die Austrittsarbeit {W} eV. Von je 100 an der Fotozelle ankommenden Photonen löst {q} ein Elektron aus, und alle herausgelösten Elektronen erreichen die Anode. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)"),
        parts: [
          { kind: "number", points: 2, unit: "eV", answer: "E", decimals: 1,
            text: T("Lazerin yaydığı bir fotonun enerjisi kaç eV'tur?", "What is the energy of one photon of the laser, in eV?", "Welche Energie in eV hat ein Photon des Lasers?"),
            solution: T("E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV") },
          { kind: "number", points: 2, unit: "V", answer: "V0", decimals: 1,
            text: T("Sökülen elektronları durduran gerilim (durdurma gerilimi) kaç V'tur?", "What is the stopping voltage of the ejected electrons, in V?", "Wie groß ist die Gegenspannung, die die herausgelösten Elektronen stoppt, in V?"),
            partial: [{ points: 1, text: T("En büyük kinetik enerjiyi E − W ile bulur.", "Finds the maximum kinetic energy as E − W.", "Bestimmt die maximale kinetische Energie als E − W.") }],
            solution: T("E<sub>k,maks</sub> = E − W = {E:1} − {W} = {V0:1} eV; e·V<sub>0</sub> = E<sub>k,maks</sub> → V<sub>0</sub> = {V0:1} V", "E<sub>k,max</sub> = E − W = {E:1} − {W} = {V0:1} eV; e·V<sub>0</sub> = E<sub>k,max</sub> → V<sub>0</sub> = {V0:1} V", "E<sub>kin,max</sub> = E − W = {E:1} − {W} = {V0:1} eV; e·U<sub>0</sub> = E<sub>kin,max</sub> → U<sub>0</sub> = {V0:1} V") },
          { kind: "number", points: 2, unit: "µA", answer: "I", decimals: 1,
            text: T("Fotoselden geçen akım kaç µA'dır?", "What current flows through the photocell, in µA?", "Welcher Strom in µA fließt durch die Fotozelle?"),
            partial: [{ points: 1, text: T("Saniyede gelen foton sayısını P / E ile bulur.", "Finds the number of photons per second as P / E.", "Bestimmt die Photonenzahl pro Sekunde als P / E.") }],
            solution: T("Saniyede gelen foton: N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) = {=P*10/(E*1.6):2}·10<sup>15</sup>. Elektron sayısı N·{q}/100; I = (N·{q}/100)·e = {I:1} µA", "Photons per second: N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) = {=P*10/(E*1.6):2}·10<sup>15</sup>. Electrons: N·{q}/100; I = (N·{q}/100)·e = {I:1} µA", "Photonen pro Sekunde: N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) = {=P*10/(E*1.6):2}·10<sup>15</sup>. Elektronen: N·{q}/100; I = (N·{q}/100)·e = {I:1} µA") },
          fkSecim("Lazer, dalga boyu {lam2} nm olan bir lazerle değiştirilirse fotoselde elektron sökülür mü?", "If the laser is replaced by one of wavelength {lam2} nm, are electrons ejected in the photocell?", "Werden in der Fotozelle Elektronen herausgelöst, wenn der Laser durch einen mit {lam2} nm Wellenlänge ersetzt wird?", 1),
          { kind: "text",
            text: T("Bir teknisyen “Lazerin gücünü yarıya indirirsek fotosel elektron çıkarmayı bırakır ve alarm yanlışlıkla çalar.” diyor. Bu fotoselin katodu için (W = {W} eV) bu görüşü değerlendiriniz.", "A technician says: “If we halve the laser's power, the photocell stops ejecting electrons and the alarm goes off by mistake.” Evaluate this claim for this cathode (W = {W} eV).", "Ein Techniker sagt: „Halbieren wir die Laserleistung, löst die Fotozelle keine Elektronen mehr aus und der Alarm geht fälschlich los.“ Beurteile diese Aussage für diese Kathode (W = {W} eV)."),
            model: T("Katılmam. Foton enerjisi E = {E:1} eV, bağlanma enerjisi {W} eV'tan büyüktür; her foton elektron sökebilecek enerjiye sahiptir. Güç yarıya inince saniyedeki foton sayısı yarıya düşer, sökülen elektron sayısı da yarıya iner: akım {=I/2:1} µA olur, sıfır olmaz. Elektronların en büyük kinetik enerjisi ({V0:1} eV) değişmez, çünkü bu yalnız fotonun enerjisine ve W'ya bağlıdır.", "I disagree. The photon energy E = {E:1} eV exceeds the work function of {W} eV, so every photon can eject an electron. Halving the power halves the number of photons per second and so the number of ejected electrons: the current becomes {=I/2:1} µA, not zero. The maximum kinetic energy ({V0:1} eV) stays the same because it depends only on the photon energy and W.", "Ich stimme nicht zu. Die Photonenenergie E = {E:1} eV liegt über der Austrittsarbeit von {W} eV, jedes Photon kann also ein Elektron auslösen. Halbe Leistung heißt halb so viele Photonen pro Sekunde und damit halb so viele Elektronen: der Strom beträgt {=I/2:1} µA, nicht null. Die maximale kinetische Energie ({V0:1} eV) bleibt gleich, weil sie nur von der Photonenenergie und W abhängt."),
            rubric: [
              { points: 1, text: T("E > W olduğunu göstererek elektron sökülmeye devam ettiğini belirtir.", "Shows E > W, so electrons are still ejected.", "Zeigt E > W, also werden weiterhin Elektronen herausgelöst.") },
              { points: 2, text: T("Gücün yalnız foton sayısını, dolayısıyla akımı yarıya düşürdüğünü açıklar.", "Explains that the power only halves the number of photons and hence the current.", "Erklärt, dass die Leistung nur die Photonenzahl und damit den Strom halbiert.") },
              { points: 1, text: T("En büyük kinetik enerjinin değişmediğini söyler.", "States that the maximum kinetic energy does not change.", "Sagt, dass die maximale kinetische Energie unverändert bleibt.") },
            ] },
        ] },
      { // 3: sokak lambası fotoseli
        vars: {
          lam0: { values: [550, 620, 700, 775] }, W: "1240 / lam0", lam: { values: [400, 450, 496] }, E: "1240 / lam", K: "E - W",
          v: "10 * sqrt(3.2 * K / 9.1)",
          lam2: { values: [450, 589, 650, 700, 800, 900] }, E2: "1240 / lam2", cik: "if(E2 > W, 1, 2)",
        },
        where: ["abs(lam2 - lam0) >= 40", "lam2 != lam"],
        text: T(
          "Bir sokak lambasının otomatik açma sisteminde gün ışığı fotosele düşmektedir. Gün ışığı yeterliyken fotoselden akım geçer ve lamba söner; akım kesilince lamba yanar. Fotoselin katodundaki metalin eşik dalga boyu {lam0} nm'dir. Gün ışığının mavi bileşeninin dalga boyu {lam} nm alınacaktır. (h·c = 1240 eV·nm, m<sub>e</sub> = 9,1·10⁻³¹ kg, 1 eV = 1,6·10<sup>−19</sup> J)",
          "In the automatic switch-on system of a street lamp, daylight falls on a photocell. While there is enough daylight a current flows through the photocell and the lamp is off; when the current stops, the lamp turns on. The threshold wavelength of the metal of the photocell's cathode is {lam0} nm. Take the wavelength of the blue component of daylight as {lam} nm. (h·c = 1240 eV·nm, m<sub>e</sub> = 9.1·10⁻³¹ kg, 1 eV = 1.6·10<sup>−19</sup> J)",
          "Beim automatischen Einschalten einer Straßenlampe fällt Tageslicht auf eine Fotozelle. Bei genug Tageslicht fließt ein Strom durch die Fotozelle und die Lampe ist aus; fließt kein Strom mehr, geht die Lampe an. Die Grenzwellenlänge des Kathodenmetalls der Fotozelle beträgt {lam0} nm. Die Wellenlänge des blauen Anteils des Tageslichts sei {lam} nm. (h·c = 1240 eV·nm, m<sub>e</sub> = 9,1·10⁻³¹ kg, 1 eV = 1,6·10<sup>−19</sup> J)"),
        parts: [
          { kind: "number", points: 2, unit: "eV", answer: "W", decimals: 2,
            text: T("Katottaki metalin bağlanma enerjisi kaç eV'tur?", "What is the work function of the cathode metal, in eV?", "Wie groß ist die Austrittsarbeit des Kathodenmetalls in eV?"),
            solution: T("W = h·c / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV", "W = h·c / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV", "W = h·c / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV") },
          { kind: "number", points: 2, unit: "eV", answer: "K", decimals: 2,
            text: T("Mavi ışıkla sökülen elektronların kinetik enerjisi en fazla kaç eV'tur?", "What is the maximum kinetic energy of the electrons ejected by the blue light, in eV?", "Wie groß ist die maximale kinetische Energie der vom blauen Licht herausgelösten Elektronen in eV?"),
            partial: [{ points: 1, text: T("Mavi ışığın foton enerjisini 1240 / λ ile bulur.", "Finds the photon energy of the blue light as 1240 / λ.", "Bestimmt die Photonenenergie des blauen Lichts als 1240 / λ.") }],
            solution: T("E = 1240 / {lam} = {E:2} eV; E<sub>k,maks</sub> = E − W = {E:2} − {W:2} = {K:2} eV", "E = 1240 / {lam} = {E:2} eV; E<sub>k,max</sub> = E − W = {E:2} − {W:2} = {K:2} eV", "E = 1240 / {lam} = {E:2} eV; E<sub>kin,max</sub> = E − W = {E:2} − {W:2} = {K:2} eV") },
          { kind: "number", points: 2, unit: "× 10⁵ m/s", answer: "v", decimals: 2,
            text: T("Bu elektronların en büyük sürati kaç ×10⁵ m/s'dir?", "What is the maximum speed of these electrons, in ×10⁵ m/s?", "Welche maximale Geschwindigkeit in ×10⁵ m/s haben diese Elektronen?"),
            partial: [{ points: 1, text: T("Kinetik enerjiyi joule cinsine çevirir.", "Converts the kinetic energy to joules.", "Rechnet die kinetische Energie in Joule um.") }],
            solution: T("E<sub>k</sub> = {K:2}·1,6·10<sup>−19</sup> J; v = √(2·E<sub>k</sub> / m<sub>e</sub>) = √(2·{=K*1.6:3}·10<sup>−19</sup> / 9,1·10<sup>−31</sup>) ≈ {v:2}·10<sup>5</sup> m/s", "E<sub>k</sub> = {K:2}·1.6·10<sup>−19</sup> J; v = √(2·E<sub>k</sub> / m<sub>e</sub>) = √(2·{=K*1.6:3}·10<sup>−19</sup> / 9.1·10<sup>−31</sup>) ≈ {v:2}·10<sup>5</sup> m/s", "E<sub>kin</sub> = {K:2}·1,6·10<sup>−19</sup> J; v = √(2·E<sub>kin</sub> / m<sub>e</sub>) = √(2·{=K*1.6:3}·10<sup>−19</sup> / 9,1·10<sup>−31</sup>) ≈ {v:2}·10<sup>5</sup> m/s") },
          fkSecim("Akşam saatlerinde dalga boyu {lam2} nm olan ışık yayan bir yan sokak lambasının ışığı fotosele düşerse fotoselde elektron sökülür mü?", "If the light of a side-street lamp emitting light of wavelength {lam2} nm falls on the photocell in the evening, are electrons ejected?", "Werden in der Fotozelle Elektronen herausgelöst, wenn abends das Licht einer Nebenstraßenlampe mit {lam2} nm Wellenlänge auf sie fällt?", 2),
          { kind: "text",
            text: T("Bir öğrenci “Gün ışığı daha parlak olursa fotoselden çıkan elektronların hızı da artar.” diyor. Bu görüşü değerlendiriniz.", "A student says: “If the daylight is brighter, the speed of the electrons leaving the photocell also increases.” Evaluate this claim.", "Ein Schüler sagt: „Ist das Tageslicht heller, wird auch die Geschwindigkeit der aus der Fotozelle austretenden Elektronen größer.“ Beurteile diese Aussage."),
            model: T("Katılmam. Elektronların en büyük kinetik enerjisi E − W ile belirlenir; bu yalnız ışığın dalga boyuna (foton enerjisine) ve metale bağlıdır. Parlaklık (şiddet) yalnız saniyedeki foton sayısını artırır; böylece daha çok elektron sökülür ve akım büyür, ancak elektronların en büyük hızı ({v:2}·10⁵ m/s) değişmez. Hızı artırmak için dalga boyu daha küçük ışık gerekir.", "I disagree. The maximum kinetic energy of the electrons is set by E − W, which depends only on the wavelength (photon energy) of the light and on the metal. Brightness (intensity) only increases the number of photons per second, so more electrons are ejected and the current grows, but the maximum speed of the electrons ({v:2}·10⁵ m/s) does not change. Light of a shorter wavelength is needed to raise the speed.", "Ich stimme nicht zu. Die maximale kinetische Energie der Elektronen wird von E − W bestimmt, das nur von der Wellenlänge (Photonenenergie) des Lichts und vom Metall abhängt. Helligkeit (Intensität) erhöht nur die Zahl der Photonen pro Sekunde, es werden also mehr Elektronen herausgelöst und der Strom wächst, doch die maximale Geschwindigkeit ({v:2}·10⁵ m/s) bleibt gleich. Für eine höhere Geschwindigkeit braucht man Licht kürzerer Wellenlänge."),
            rubric: [
              { points: 1, text: T("En büyük kinetik enerjinin E − W ile belirlendiğini yazar.", "Writes that the maximum kinetic energy is set by E − W.", "Schreibt, dass die maximale kinetische Energie von E − W bestimmt wird.") },
              { points: 2, text: T("Şiddetin yalnız elektron sayısını (akımı) artırdığını, hızı değiştirmediğini açıklar.", "Explains that intensity only raises the number of electrons (the current) and does not change the speed.", "Erklärt, dass die Intensität nur die Elektronenzahl (den Strom) erhöht und die Geschwindigkeit nicht ändert.") },
              { points: 1, text: T("Hızı artırmak için daha küçük dalga boyu gerektiğini belirtir.", "States that a shorter wavelength is needed to raise the speed.", "Gibt an, dass eine kürzere Wellenlänge nötig ist.") },
            ] },
        ] },
      { // 4: konveyör ürün sayacı, ölçülen durdurma gerilimi
        vars: {
          lam: { values: [248, 310, 400] }, E: "1240 / lam", V0: { values: [0.4, 0.6, 0.8, 1, 1.2, 1.5] }, W: "E - V0", z: "1240 / W",
          lam2: { values: [310, 413, 496, 620, 700] }, E2: "1240 / lam2", cik: "if(E2 > W, 1, 2)",
        },
        where: ["W >= 1.6", "W <= 4.5", "abs(E2 - W) >= 0.15", "lam2 != lam"],
        text: T(
          "Bir fabrikada konveyör bandındaki ürünleri sayan sistemde, bandın bir yanındaki ışık kaynağı karşı yandaki fotosele ışık gönderir. Ürün ışığı kesince fotoselin akımı kesilir ve sayaç bir artar. Denemede ışığın dalga boyu {lam} nm iken fotoselin durdurma gerilimi voltmetreyle {V0} V ölçülüyor. (h·c = 1240 eV·nm)",
          "In a factory system that counts products on a conveyor belt, a light source on one side of the belt sends light to a photocell on the other side. When a product blocks the light, the photocell current stops and the counter goes up by one. In a trial, with light of wavelength {lam} nm, the stopping voltage of the photocell is measured with a voltmeter as {V0} V. (h·c = 1240 eV·nm)",
          "In einer Fabrik zählt ein System die Produkte auf einem Förderband: Eine Lichtquelle auf der einen Seite sendet Licht zu einer Fotozelle auf der anderen Seite. Unterbricht ein Produkt das Licht, fällt der Fotostrom aus und der Zähler steigt um eins. Bei einem Versuch mit Licht der Wellenlänge {lam} nm wird die Gegenspannung der Fotozelle mit einem Voltmeter zu {V0} V gemessen. (h·c = 1240 eV·nm)"),
        parts: [
          { kind: "number", points: 2, unit: "eV", answer: "E", decimals: 1,
            text: T("Işığın bir fotonunun enerjisi kaç eV'tur?", "What is the energy of one photon of the light, in eV?", "Welche Energie in eV hat ein Photon des Lichts?"),
            solution: T("E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV") },
          { kind: "number", points: 2, unit: "eV", answer: "W", decimals: 1,
            text: T("Katodun bağlanma enerjisi kaç eV'tur?", "What is the work function of the cathode, in eV?", "Wie groß ist die Austrittsarbeit der Kathode in eV?"),
            partial: [{ points: 1, text: T("e·V<sub>0</sub> = E<sub>k,maks</sub> eşitliğini yazar.", "Writes e·V<sub>0</sub> = E<sub>k,max</sub>.", "Schreibt e·U<sub>0</sub> = E<sub>kin,max</sub>.") }],
            solution: T("E<sub>k,maks</sub> = e·V<sub>0</sub> = {V0} eV; W = E − E<sub>k,maks</sub> = {E:1} − {V0} = {W:1} eV", "E<sub>k,max</sub> = e·V<sub>0</sub> = {V0} eV; W = E − E<sub>k,max</sub> = {E:1} − {V0} = {W:1} eV", "E<sub>kin,max</sub> = e·U<sub>0</sub> = {V0} eV; W = E − E<sub>kin,max</sub> = {E:1} − {V0} = {W:1} eV") },
          { kind: "number", points: 2, unit: "nm", answer: "z", decimals: 0,
            text: T("Katot metalinin eşik dalga boyu kaç nm'dir?", "What is the threshold wavelength of the cathode metal, in nm?", "Wie groß ist die Grenzwellenlänge des Kathodenmetalls in nm?"),
            partial: [{ points: 1, text: T("Eşikte foton enerjisinin W'ya eşit olduğunu (h·c / λ<sub>0</sub> = W) yazar.", "Writes that at threshold the photon energy equals W (h·c / λ<sub>0</sub> = W).", "Schreibt, dass an der Grenze die Photonenenergie gleich W ist (h·c / λ<sub>0</sub> = W).") }],
            solution: T("λ<sub>0</sub> = h·c / W = 1240 / {W:1} ≈ {z:0} nm", "λ<sub>0</sub> = h·c / W = 1240 / {W:1} ≈ {z:0} nm", "λ<sub>0</sub> = h·c / W = 1240 / {W:1} ≈ {z:0} nm") },
          fkSecim("Işık kaynağı, dalga boyu {lam2} nm olan bir kaynakla değiştirilirse fotoselde elektron sökülür mü?", "If the light source is replaced by one of wavelength {lam2} nm, are electrons ejected in the photocell?", "Werden in der Fotozelle Elektronen herausgelöst, wenn die Lichtquelle durch eine mit {lam2} nm Wellenlänge ersetzt wird?", 1),
          { kind: "text",
            text: T("Bir usta “Durdurma gerilimini iki katına çıkarmak için kaynağın gücünü iki katına çıkarmak yeterlidir.” diyor. Bu görüşü değerlendiriniz.", "A foreman says: “To double the stopping voltage it is enough to double the power of the source.” Evaluate this claim.", "Ein Vorarbeiter sagt: „Um die Gegenspannung zu verdoppeln, genügt es, die Leistung der Quelle zu verdoppeln.“ Beurteile diese Aussage."),
            model: T("Katılmam. Durdurma gerilimi e·V<sub>0</sub> = E − W ile belirlenir; yalnız foton enerjisine (dalga boyuna) ve metale bağlıdır. Güç iki katına çıkınca saniyedeki foton sayısı iki katına çıkar, akım büyür; ancak her fotonun enerjisi aynı kaldığından V<sub>0</sub> = {V0} V değişmez. V<sub>0</sub>'ı büyütmek için ışığın dalga boyu küçültülmelidir.", "I disagree. The stopping voltage is set by e·V<sub>0</sub> = E − W, which depends only on the photon energy (wavelength) and on the metal. Doubling the power doubles the number of photons per second and so the current, but each photon keeps its energy, so V<sub>0</sub> = {V0} V does not change. To raise V<sub>0</sub> the wavelength must be made shorter.", "Ich stimme nicht zu. Die Gegenspannung wird durch e·U<sub>0</sub> = E − W bestimmt und hängt nur von der Photonenenergie (Wellenlänge) und vom Metall ab. Doppelte Leistung verdoppelt die Photonenzahl pro Sekunde und damit den Strom, doch jedes Photon behält seine Energie, also bleibt U<sub>0</sub> = {V0} V gleich. Um U<sub>0</sub> zu erhöhen, muss die Wellenlänge verkürzt werden."),
            rubric: [
              { points: 1, text: T("Durdurma gerilimini e·V<sub>0</sub> = E − W ile ilişkilendirir.", "Relates the stopping voltage to e·V<sub>0</sub> = E − W.", "Verknüpft die Gegenspannung mit e·U<sub>0</sub> = E − W.") },
              { points: 2, text: T("Gücün yalnız foton sayısını (akımı) artırdığını, V<sub>0</sub>'ı değiştirmediğini açıklar.", "Explains that the power only raises the number of photons (the current) and does not change V<sub>0</sub>.", "Erklärt, dass die Leistung nur die Photonenzahl (den Strom) erhöht und U<sub>0</sub> nicht ändert.") },
              { points: 1, text: T("V<sub>0</sub>'ı artırmak için dalga boyunun küçültülmesi gerektiğini belirtir.", "States that the wavelength must be shortened to raise V<sub>0</sub>.", "Gibt an, dass die Wellenlänge verkürzt werden muss, um U<sub>0</sub> zu erhöhen.") },
            ] },
        ] },
      { // 5: UV alev dedektörü
        vars: {
          lam: { values: [200, 248, 310] }, E: "1240 / lam", W: { min: 3.4, max: 4.6, step: 0.1 }, K: "E - W",
          P: { values: [20, 50, 100, 200] }, N: "6.25 * P / E",
          lam2: { values: [248, 310, 400, 496, 589] }, E2: "1240 / lam2", cik: "if(E2 > W, 1, 2)",
        },
        where: ["K >= 0.2", "abs(E2 - W) >= 0.15", "lam2 != lam"],
        text: T(
          "Bir kazan dairesindeki alev dedektöründe, alevin yaydığı morötesi ışık fotosele düşer. Fotoselde akım oluşunca alevin yandığı anlaşılır. Fotoselin katodundaki metalin bağlanma enerjisi {W} eV'tur. Alevden gelen morötesi ışığın dalga boyu {lam} nm, fotosele ulaşan gücü {P} µW'tır. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)",
          "In the flame detector of a boiler room, the ultraviolet light emitted by the flame falls on a photocell. A current in the photocell shows that the flame is burning. The metal of the photocell's cathode has a work function of {W} eV. The ultraviolet light from the flame has a wavelength of {lam} nm and a power of {P} µW reaching the photocell. (h·c = 1240 eV·nm, 1 eV = 1.6·10<sup>−19</sup> J)",
          "Im Flammenmelder eines Heizraums fällt das ultraviolette Licht der Flamme auf eine Fotozelle. Ein Strom in der Fotozelle zeigt, dass die Flamme brennt. Das Kathodenmetall der Fotozelle hat die Austrittsarbeit {W} eV. Das ultraviolette Licht der Flamme hat die Wellenlänge {lam} nm und erreicht die Fotozelle mit einer Leistung von {P} µW. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)"),
        parts: [
          { kind: "number", points: 2, unit: "eV", answer: "E", decimals: 1,
            text: T("Morötesi ışığın bir fotonunun enerjisi kaç eV'tur?", "What is the energy of one photon of the ultraviolet light, in eV?", "Welche Energie in eV hat ein Photon des ultravioletten Lichts?"),
            solution: T("E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV") },
          { kind: "number", points: 2, unit: "eV", answer: "K", decimals: 1,
            text: T("Katottan sökülen elektronların kinetik enerjisi en fazla kaç eV'tur?", "What is the maximum kinetic energy of the electrons ejected from the cathode, in eV?", "Wie groß ist die maximale kinetische Energie der aus der Kathode gelösten Elektronen in eV?"),
            partial: [{ points: 1, text: T("Einstein bağıntısını yazar: E = W + E<sub>k,maks</sub>.", "Writes Einstein's equation: E = W + E<sub>k,max</sub>.", "Schreibt die Einstein-Gleichung: E = W + E<sub>kin,max</sub>.") }],
            solution: T("E<sub>k,maks</sub> = E − W = {E:1} − {W} = {K:1} eV", "E<sub>k,max</sub> = E − W = {E:1} − {W} = {K:1} eV", "E<sub>kin,max</sub> = E − W = {E:1} − {W} = {K:1} eV") },
          { kind: "number", points: 2, unit: "× 10¹²", answer: "N", decimals: 1,
            text: T("Fotosele saniyede kaç foton ulaşır? (Cevabı 10¹² cinsinden yazınız.)", "How many photons reach the photocell per second? (Give the answer in units of 10¹².)", "Wie viele Photonen erreichen die Fotozelle pro Sekunde? (Antwort in Einheiten von 10¹².)"),
            partial: [{ points: 1, text: T("Foton enerjisini joule cinsine çevirir.", "Converts the photon energy to joules.", "Rechnet die Photonenenergie in Joule um.") }],
            solution: T("Bir fotonun enerjisi {E:1} · 1,6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−6</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:1}·10<sup>12</sup> foton/s", "Energy of one photon: {E:1} · 1.6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−6</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:1}·10<sup>12</sup> photons/s", "Energie eines Photons: {E:1} · 1,6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−6</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:1}·10<sup>12</sup> Photonen/s") },
          fkSecim("Kazan dairesinde dalga boyu {lam2} nm olan ışık yayan bir lambanın ışığı fotosele düşerse fotoselde elektron sökülür mü?", "If the light of a lamp emitting light of wavelength {lam2} nm in the boiler room falls on the photocell, are electrons ejected?", "Werden in der Fotozelle Elektronen herausgelöst, wenn das Licht einer Lampe mit {lam2} nm Wellenlänge im Heizraum auf sie fällt?", 1),
          { kind: "text",
            text: T("Bir mühendis “Dedektör görünür ışıkta da çalışsın diye fotoselin anot gerilimini artıralım.” diyor. Bu fotoselin katodu için (W = {W} eV) bu görüşü değerlendiriniz. (Görünür ışığın en büyük foton enerjisi yaklaşık 3,1 eV'tur.)", "An engineer says: “To make the detector work in visible light too, let us raise the anode voltage of the photocell.” Evaluate this claim for this cathode (W = {W} eV). (The largest photon energy of visible light is about 3.1 eV.)", "Ein Ingenieur sagt: „Damit der Melder auch bei sichtbarem Licht arbeitet, erhöhen wir die Anodenspannung der Fotozelle.“ Beurteile diese Aussage für diese Kathode (W = {W} eV). (Die größte Photonenenergie sichtbaren Lichts beträgt etwa 3,1 eV.)"),
            model: T("Katılmam. Elektronun sökülmesi için tek bir fotonun enerjisi W'dan büyük olmalıdır. Görünür ışığın fotonu en çok yaklaşık 3,1 eV'tur ve bu, {W} eV'tan küçüktür; yani görünür ışıkta hiç elektron sökülmez. Anot gerilimi yalnız sökülmüş elektronları anoda çeker, elektron sökülmesini sağlamaz. Dedektörün görünür ışıkta çalışması için bağlanma enerjisi daha küçük bir katot metali gerekir.", "I disagree. For an electron to be ejected the energy of a single photon must exceed W. A photon of visible light has at most about 3.1 eV, which is less than {W} eV, so no electrons are ejected in visible light. The anode voltage only pulls already ejected electrons to the anode; it does not make electrons leave the metal. For the detector to work in visible light a cathode metal with a smaller work function is needed.", "Ich stimme nicht zu. Damit ein Elektron herausgelöst wird, muss die Energie eines einzelnen Photons größer als W sein. Ein Photon sichtbaren Lichts hat höchstens etwa 3,1 eV, weniger als {W} eV, also werden im sichtbaren Licht keine Elektronen herausgelöst. Die Anodenspannung zieht nur bereits herausgelöste Elektronen zur Anode; sie lässt keine Elektronen aus dem Metall austreten. Damit der Melder im sichtbaren Licht arbeitet, braucht man ein Kathodenmetall mit kleinerer Austrittsarbeit."),
            rubric: [
              { points: 1, text: T("Görünür ışığın foton enerjisini (≤ 3,1 eV) W ile karşılaştırır.", "Compares the photon energy of visible light (≤ 3.1 eV) with W.", "Vergleicht die Photonenenergie sichtbaren Lichts (≤ 3,1 eV) mit W.") },
              { points: 2, text: T("Anot geriliminin elektron sökmediğini, yalnız sökülenleri topladığını açıklar.", "Explains that the anode voltage does not eject electrons, it only collects the ejected ones.", "Erklärt, dass die Anodenspannung keine Elektronen auslöst, sondern nur die herausgelösten sammelt.") },
              { points: 1, text: T("Daha küçük bağlanma enerjili bir katot önerir.", "Suggests a cathode with a smaller work function.", "Schlägt eine Kathode mit kleinerer Austrittsarbeit vor.") },
            ] },
        ] },
    ],
  });

  QB.solve({
    "fiz12-modern-dalgaboyu-durdurma-gerilimi": {
      tr: [
        "İlk ışığın foton enerjisi: E<sub>1</sub> = 1240 / {lam1} = {E1:2} eV. Einstein: E<sub>1</sub> = W + e·V<sub>1</sub> → W = {E1:2} − {V1:1} = {W} eV.",
        "İkinci ışık: E<sub>2</sub> = 1240 / {lam2} = {E2:2} eV (dalga boyu {c} kat küçük → enerji {c} kat büyük).",
        "e·V<sub>2</sub> = E<sub>2</sub> − W = {E2:2} − {W} = {V2:2} eV → V<sub>2</sub> = {V2:2} V. (Sık hata: durdurma geriliminin de {c} katına çıktığını sanmak: bağlanma enerjisi değişmez, yalnız foton enerjisi artar.)",
      ],
      en: [
        "Photon energy of the first light: E<sub>1</sub> = 1240 / {lam1} = {E1:2} eV. Einstein: E<sub>1</sub> = W + e·V<sub>1</sub> → W = {E1:2} − {V1:1} = {W} eV.",
        "Second light: E<sub>2</sub> = 1240 / {lam2} = {E2:2} eV (wavelength {c} times smaller → energy {c} times larger).",
        "e·V<sub>2</sub> = E<sub>2</sub> − W = {E2:2} − {W} = {V2:2} eV → V<sub>2</sub> = {V2:2} V. (Common mistake: thinking the stopping voltage also becomes {c} times as large: the work function stays the same, only the photon energy grows.)",
      ],
      de: [
        "Photonenenergie des ersten Lichts: E<sub>1</sub> = 1240 / {lam1} = {E1:2} eV. Einstein: E<sub>1</sub> = W + e·V<sub>1</sub> → W = {E1:2} − {V1:1} = {W} eV.",
        "Zweites Licht: E<sub>2</sub> = 1240 / {lam2} = {E2:2} eV (Wellenlänge {c}-mal kleiner → Energie {c}-mal größer).",
        "e·V<sub>2</sub> = E<sub>2</sub> − W = {E2:2} − {W} = {V2:2} eV → V<sub>2</sub> = {V2:2} V. (Häufiger Fehler: annehmen, die Gegenspannung werde ebenfalls {c}-mal so groß: Die Austrittsarbeit bleibt gleich, nur die Photonenenergie wächst.)",
      ],
    },
    "fiz12-modern-fotosel-iv-grafik-dalgaboyu": {
      tr: [
        "Grafikte akımın sıfır olduğu ters gerilimler durdurma gerilimleridir: V<sub>K</sub> = {VK:1} V, V<sub>L</sub> = {VL:1} V. Doyma akımlarının farklı olması yalnız ışık şiddetlerinin farklı olduğunu gösterir; dalga boyunu belirlemez.",
        "K ışığı: E<sub>K</sub> = 1240 / {lK} = {EK:2} eV → katodun bağlanma enerjisi W = E<sub>K</sub> − e·V<sub>K</sub> = {EK:2} − {VK:1} = {W} eV.",
        "L ışığı: E<sub>L</sub> = W + e·V<sub>L</sub> = {W} + {VL:1} = {EL:2} eV → λ<sub>L</sub> = 1240 / {EL:2} = {lL} nm.",
      ],
      en: [
        "The reverse voltages at which the current drops to zero are the stopping voltages: V<sub>K</sub> = {VK:1} V, V<sub>L</sub> = {VL:1} V. The different saturation currents only show that the intensities differ; they do not determine the wavelength.",
        "Light K: E<sub>K</sub> = 1240 / {lK} = {EK:2} eV → work function of the cathode W = E<sub>K</sub> − e·V<sub>K</sub> = {EK:2} − {VK:1} = {W} eV.",
        "Light L: E<sub>L</sub> = W + e·V<sub>L</sub> = {W} + {VL:1} = {EL:2} eV → λ<sub>L</sub> = 1240 / {EL:2} = {lL} nm.",
      ],
      de: [
        "Die Gegenspannungen, bei denen der Strom null wird, sind die Bremsspannungen: V<sub>K</sub> = {VK:1} V, V<sub>L</sub> = {VL:1} V. Die unterschiedlichen Sättigungsströme zeigen nur verschiedene Intensitäten; sie bestimmen die Wellenlänge nicht.",
        "Licht K: E<sub>K</sub> = 1240 / {lK} = {EK:2} eV → Austrittsarbeit der Kathode W = E<sub>K</sub> − e·V<sub>K</sub> = {EK:2} − {VK:1} = {W} eV.",
        "Licht L: E<sub>L</sub> = W + e·V<sub>L</sub> = {W} + {VL:1} = {EL:2} eV → λ<sub>L</sub> = 1240 / {EL:2} = {lL} nm.",
      ],
    },
    "fiz12-modern-fotoelektrik-siddet-esik-yargi": {
      tr: [
        "Foton enerjisi: E = 1240 / {lam} = {E:2} eV. I. E<sub>k,maks</sub> = E − W = {E:2} − {W} = {K:1} eV → I {if:s1|doğru|yanlış} (bağlanma enerjisi çıkarılmalıdır).",
        "II. Şiddet artınca birim zamanda gelen foton sayısı artar, her fotonun enerjisi değişmez. Sökülen elektron sayısı artar, en büyük kinetik enerji değişmez → II {if:s2|doğru|yanlış}.",
        "III. 1240 / {lam2} = {E2:2} eV; bu değer W = {W} eV'tan {if:E2 > W|büyüktür: elektron sökülür → III doğru.|küçüktür: elektron sökülmez → III yanlış.} (Dalga boyu büyüdükçe foton enerjisi küçülür.)",
      ],
      en: [
        "Photon energy: E = 1240 / {lam} = {E:2} eV. I. E<sub>k,max</sub> = E − W = {E:2} − {W} = {K:1} eV → I is {if:s1|true|false} (the work function must be subtracted).",
        "II. A higher intensity means more photons per second; the energy of each photon stays the same. More electrons are ejected, but the maximum kinetic energy does not change → II is {if:s2|true|false}.",
        "III. 1240 / {lam2} = {E2:2} eV; this is {if:E2 > W|greater than W = {W} eV: electrons are ejected → III is true.|less than W = {W} eV: no electrons are ejected → III is false.} (A longer wavelength means a smaller photon energy.)",
      ],
      de: [
        "Photonenenergie: E = 1240 / {lam} = {E:2} eV. I. E<sub>k,max</sub> = E − W = {E:2} − {W} = {K:1} eV → I ist {if:s1|richtig|falsch} (die Austrittsarbeit muss abgezogen werden).",
        "II. Größere Intensität bedeutet mehr Photonen pro Sekunde; die Energie jedes Photons bleibt gleich. Es werden mehr Elektronen herausgelöst, die maximale kinetische Energie ändert sich nicht → II ist {if:s2|richtig|falsch}.",
        "III. 1240 / {lam2} = {E2:2} eV; das ist {if:E2 > W|größer als W = {W} eV: Elektronen werden herausgelöst → III ist richtig.|kleiner als W = {W} eV: Es werden keine Elektronen herausgelöst → III ist falsch.} (Größere Wellenlänge bedeutet kleinere Photonenenergie.)",
      ],
    },
    "fiz12-modern-durdurma-gerilimi-siralama": {
      tr: [
        "Durdurma gerilimi e·V = E<sub>foton</sub> − W ile bulunur; ışığın gücü (şiddeti) yalnız sökülen elektron sayısını değiştirir.",
        "K: 1240 / {lK} − {WK} = {VK:2} V, L: 1240 / {lL} − {WL} = {VL:2} V, M: 1240 / {lM} − {WM} = {VM:2} V.",
        "Gerilimler bu değerlere göre sıralanır. (Sık yanılgılar: yalnız ışığın enerjisine bakıp metali unutmak; gücü büyük ışığın daha enerjik elektron sökeceğini sanmak.)",
      ],
      en: [
        "The stopping voltage follows from e·V = E<sub>photon</sub> − W; the power (intensity) of the light only changes the number of ejected electrons.",
        "K: 1240 / {lK} − {WK} = {VK:2} V, L: 1240 / {lL} − {WL} = {VL:2} V, M: 1240 / {lM} − {WM} = {VM:2} V.",
        "The voltages are ordered by these values. (Common misconceptions: looking only at the light's energy and forgetting the metal; thinking more powerful light ejects more energetic electrons.)",
      ],
      de: [
        "Die Gegenspannung folgt aus e·V = E<sub>Photon</sub> − W; die Leistung (Intensität) des Lichts ändert nur die Zahl der herausgelösten Elektronen.",
        "K: 1240 / {lK} − {WK} = {VK:2} V, L: 1240 / {lL} − {WL} = {VL:2} V, M: 1240 / {lM} − {WM} = {VM:2} V.",
        "Die Spannungen sind nach diesen Werten geordnet. (Häufige Irrtümer: nur auf die Lichtenergie schauen und das Metall vergessen; meinen, stärkeres Licht löse energiereichere Elektronen heraus.)",
      ],
    },
  });
})();
