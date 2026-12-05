// FİZİK · Dalgalar — kalıp çeşitlendirme 2 (Maarif 2026, 10. sınıf Dalgalar ünitesi, FİZ.10.4):
//   P ve S dalgalarının varış farkından depremin uzaklığı (çok adımlı, zor), ipteki bir noktanın
//   konum–zaman grafiğinden dalga sürati (grafikli), binalarda rezonans ve doğal frekans (yargı),
//   üç gergin ipte dalga boylarının sıralanması (tablo), gemide sonar ile derinlik ölçümü (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "dalga", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // ---------- 1) P–S varış farkından depremin uzaklığı (çok adımlı, zor) ----------
  // d / v_S − d / v_P = Δt → d = Δt · v_P · v_S / (v_P − v_S)
  add({
    id: "fiz10-dalga-deprem-ps-uzaklik", level: 3,
    vars: {
      vP: { values: [6, 6.5, 7, 7.5, 8] },
      vS: { values: [3.5, 4, 4.5] },
      dt: { min: 5, max: 70 },
      d: "dt * vP * vS / (vP - vS)",
      d1: "dt * (vP - vS)",                  // hız farkı × süre farkı
      d2: "dt * vP",                         // yalnız P dalgasının Δt'de aldığı yol
      d3: "dt * vS",                         // yalnız S dalgasının Δt'de aldığı yol
      d4: "dt * vP * vS / (vP + vS)",        // paydada fark yerine toplam
    },
    where: ["vP / vS >= 1.6", "vP / vS <= 2", isInt("d"), "d <= 700", ...distinct(["d", "d1", "d2", "d3", "d4"], 0)],
    answer: "d", decimals: 0, unit: "km",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir deprem istasyonundaki sismograf, bir depremin P dalgalarını kaydettikten {dt} saniye sonra aynı depremin S dalgalarını kaydediyor. Bu bölgede P dalgalarının yer kabuğundaki sürati {vP} km/s, S dalgalarınınki {vS} km/s olarak alınırsa depremin oluştuğu nokta istasyondan kaç km uzaktadır? (İki dalga aynı anda, aynı noktadan çıkmış ve aynı yolu sabit süratle izlemiştir.)",
      "A seismograph at an earthquake station records the S waves of an earthquake {dt} seconds after recording its P waves. Taking the speed of P waves in the crust in this region as {vP} km/s and that of S waves as {vS} km/s, how far from the station, in km, did the earthquake occur? (Both waves left the same point at the same moment and travelled along the same path at constant speed.)",
      "Ein Seismograf an einer Erdbebenstation zeichnet die S-Wellen eines Bebens {dt} Sekunden nach dessen P-Wellen auf. Wie weit (in km) ist der Entstehungsort des Bebens von der Station entfernt, wenn die P-Wellen in der Erdkruste dieser Region {vP} km/s und die S-Wellen {vS} km/s schnell sind? (Beide Wellen starteten gleichzeitig am selben Punkt und liefen auf demselben Weg mit konstanter Geschwindigkeit.)",
    ),
  });

  // ---------- 2) Konum–zaman grafiğinden dalga sürati (grafikli) ----------
  // Grafik ipteki bir noktanın y–t grafiği: periyot T okunur. Tepe ile en yakın çukur arası yatay uzaklık λ/2.
  add({
    id: "fiz10-dalga-yt-grafik-surat", level: 2,
    vars: {
      Tp: { values: [0.2, 0.4, 0.5, 0.8, 1, 2] },
      A: { values: [2, 3, 4, 5] },
      h: { values: [5, 10, 15, 20, 25, 30, 40, 50] },
      v: "2 * h / Tp",
      d1: "h / Tp",          // tepe–çukur uzaklığını dalga boyu sanmak
      d2: "4 * h / Tp",      // grafikte yarım periyodu periyot okumak
      d3: "2 * h * Tp",      // periyotla bölmek yerine çarpmak
      d4: "A / Tp",          // genliği dalga boyu sanmak
    },
    where: [isInt("v"), "v <= 400", ...distinct(["v", "d1", "d2", "d3", "d4"], 0), "d4 >= 1"],
    answer: "v", decimals: 0, unit: "cm/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Gergin bir ipte ilerleyen periyodik bir dalga oluşturuluyor. İp üzerindeki bir noktanın dik doğrultudaki konumunun zamana bağlı grafiği şekildeki gibidir. Aynı anda ipin fotoğrafı çekildiğinde bir dalga tepesi ile ona en yakın dalga çukuru arasındaki yatay uzaklığın {h} cm olduğu görülüyor. Buna göre dalganın yayılma sürati kaç cm/s'dir?",
      "A periodic travelling wave is produced on a taut rope. The graph shows the transverse position of a point on the rope against time. A photograph of the rope taken at one instant shows that the horizontal distance between a crest and the nearest trough is {h} cm. What is the speed of the wave in cm/s?",
      "Auf einem gespannten Seil wird eine fortlaufende periodische Welle erzeugt. Das Diagramm zeigt die Auslenkung eines Seilpunkts in Abhängigkeit von der Zeit. Ein Foto des Seils zu einem Zeitpunkt zeigt, dass der waagerechte Abstand zwischen einem Wellenberg und dem nächsten Wellental {h} cm beträgt. Wie groß ist die Ausbreitungsgeschwindigkeit der Welle in cm/s?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 200);
      const pts = [];
      for (let i = 0; i <= 90; i++) { const t = (1.5 * v.Tp * i) / 90; pts.push([t, v.A * Math.sin((2 * Math.PI * t) / v.Tp)]); }
      s.add(f.graph({
        x: 60, y: 26, w: 220, h: 140, xmax: 1.5 * v.Tp, ymin: -v.A - 1, ymax: v.A + 1,
        xticks: [v.Tp / 2, v.Tp, 1.5 * v.Tp], yticks: [v.A, -v.A], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "t (s)", yLabel: "y (cm)", pts,
      }));
      return s;
    },
  });

  // ---------- 3) Binalarda rezonans ve doğal frekans (yargı) ----------
  // Doğal periyot T = 0,1·N s → doğal frekans f = 10 / N Hz. Depremin baskın frekansı doğal frekansa eşit olan bina
  // rezonansa girer ve en büyük genlikle salınır. Doğal frekans yapıya bağlıdır; sarsıntının genliğine bağlı değildir.
  const NV = [4, 5, 8, 10, 20, 25];
  add({
    id: "fiz10-dalga-rezonans-bina-yargi", level: 2,
    vars: {
      NK: { values: NV }, NL: { values: NV }, NM: { values: NV },
      res: { values: [2, 3] },
      fd: "10 / if(res == 2, NL, NM)",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: ["NK != NL", "NK != NM", "NL != NM"],
    statements: [
      { text: T("K binasının doğal frekansı, depremin baskın frekansından {if:s1|büyüktür|küçüktür}.", "The natural frequency of building K is {if:s1|greater|smaller} than the dominant frequency of the earthquake.", "Die Eigenfrequenz von Gebäude K ist {if:s1|größer|kleiner} als die dominierende Frequenz des Bebens."),
        truth: "if(s1, 10 / NK > fd, 10 / NK < fd)" },
      { text: T("Deprem sırasında en büyük genlikle {if:s2|L|M} binası salınır.", "During the earthquake building {if:s2|L|M} oscillates with the largest amplitude.", "Während des Bebens schwingt Gebäude {if:s2|L|M} mit der größten Amplitude."),
        truth: "if(s2, res == 2, res == 3)" },
      { text: T("Sarsıntının genliği daha büyük olsaydı binaların doğal frekansları {if:s3|değişmezdi|artardı}.", "If the amplitude of the shaking were larger, the natural frequencies of the buildings would {if:s3|not change|increase}.", "Wäre die Amplitude der Erschütterung größer, würden sich die Eigenfrequenzen der Gebäude {if:s3|nicht ändern|erhöhen}."),
        truth: "s3" },
    ],
    // yanılgı 1: frekans ile periyodu karıştırmak (periyotları karşılaştırmak) ve en yüksek binanın en çok salındığını sanmak;
    // yanılgı 2: doğal frekansın sarsıntının şiddetiyle değiştiğini sanmak
    lures: [["if(s1, NK / 10 > 1 / fd, NK / 10 < 1 / fd)", "if(s2, NL > NM, NM > NL)", "s3"], ["if(not (if(s1, 10 / NK > fd, 10 / NK < fd)) and not (if(s2, res == 2, res == 3)) and s3 == 1, 1, if(s1, 10 / NK > fd, 10 / NK < fd))", "if(s2, res == 2, res == 3)", "1 - s3"]],
    text: T(
      "Mühendisler bir bölgedeki binaların doğal titreşim periyodunu yaklaşık T = 0,1·N saniye bağıntısıyla tahmin ediyor (N: binanın kat sayısı). K, L ve M binalarının kat sayıları sırasıyla {NK}, {NL} ve {NM} olarak verilmiştir. Bölgede olan bir depremde yer sarsıntısının baskın frekansı {fd} Hz olarak ölçülüyor. Buna göre,",
      "Engineers estimate the natural period of oscillation of buildings in a region as roughly T = 0.1·N seconds (N: number of storeys). Buildings K, L and M have {NK}, {NL} and {NM} storeys respectively. In an earthquake in the region the dominant frequency of the ground shaking is measured as {fd} Hz.",
      "Ingenieure schätzen die Eigenschwingungsdauer der Gebäude einer Region mit etwa T = 0,1·N Sekunden ab (N: Zahl der Stockwerke). Die Gebäude K, L und M haben {NK}, {NL} bzw. {NM} Stockwerke. Bei einem Erdbeben in der Region wird die dominierende Frequenz der Bodenerschütterung zu {fd} Hz gemessen.",
    ),
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["if(s1, NK / 10 > 1 / fd, NK / 10 < 1 / fd)", "if(s2, NL > NM, NM > NL)", "s3"], ["if(s1, 10 / NK > fd, 10 / NK < fd)", "if(s2, res == 2, res == 3)", "1 - s3"]],
    },
  });

  // ---------- 4) Üç gergin ipte dalga boylarının sıralanması (tablo) ----------
  // v = √(F / μ) (μ: birim uzunluğun kütlesi, kg/m), λ = v / f.
  const VV = [10, 15, 20, 25, 30, 40];
  const MV = [10, 20, 40, 50, 100];
  const FV = [2, 4, 5, 8, 10];
  add({
    id: "fiz10-dalga-ip-dalgaboyu-siralama", level: 2,
    vars: {
      vK: { values: VV }, vL: { values: VV }, vM: { values: VV },
      mK: { values: MV }, mL: { values: MV }, mM: { values: MV },
      fK: { values: FV }, fL: { values: FV }, fM: { values: FV },
      FK: "vK * vK * mK / 1000", FL: "vL * vL * mL / 1000", FM: "vM * vM * mM / 1000",
    },
    where: [isInt("FK", 2), isInt("FL", 2), isInt("FM", 2), "FK <= 160", "FL <= 160", "FM <= 160", "FK >= 1", "FL >= 1", "FM >= 1"],
    items: { K: "sqrt(FK / (mK / 1000)) / fK", L: "sqrt(FL / (mL / 1000)) / fL", M: "sqrt(FM / (mM / 1000)) / fM" },
    // yanılgılar: yalnız dalga süratine bakmak (frekansı yok saymak); frekansı büyük olanın dalga boyu büyük sanmak
    lures: [{ K: "vK", L: "vL", M: "vM" }, { K: "fK", L: "fL", M: "fM" }],
    symbol: "λ",
    text: T(
      "Gergin K, L ve M iplerinin her biri bir ucundan bir dalga üreteciyle titreştirilerek iplerde periyodik dalgalar oluşturuluyor. İplerin gerilme kuvvetleri F, birim uzunluklarının kütleleri μ ve üreteçlerin frekansları f tablodaki gibidir. İplerdeki dalgaların dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir? (Dalga sürati v = √(F / μ) bağıntısıyla bulunur; μ kg/m biriminde kullanılmalıdır.)",
      "Taut ropes K, L and M are each driven at one end by a wave generator, producing periodic waves on the ropes. The tension F, the mass per unit length μ and the generator frequency f are given in the table. How are the wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> of the waves related? (The wave speed is v = √(F / μ); μ must be used in kg/m.)",
      "Die gespannten Seile K, L und M werden jeweils an einem Ende von einem Wellengenerator angeregt, sodass periodische Wellen entstehen. Spannkraft F, Masse pro Längeneinheit μ und Generatorfrequenz f stehen in der Tabelle. Wie verhalten sich die Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub>? (Die Wellengeschwindigkeit ist v = √(F / μ); μ ist in kg/m einzusetzen.)",
    ),
    figure: (v, f) => {
      const s = f.svg(310, 120);
      const head = f.t({ tr: "İp", en: "Rope", de: "Seil" });
      s.add(f.table(10, 8, [100, 62, 62, 62], 26, [
        [head, "K", "L", "M"],
        ["F (N)", f.n(v.FK, 2), f.n(v.FL, 2), f.n(v.FM, 2)],
        ["μ (g/m)", f.$("mK"), f.$("mL"), f.$("mM")],
        ["f (Hz)", f.$("fK"), f.$("fL"), f.$("fM")],
      ]));
      return s;
    },
  });

  // ---------- 5) Yazılı: gemide sonar (MEB yazılı biçimi, kısmi puanlı, FİZ.10.4.4) ----------
  QB.add({
    id: "yazili-dalga-sonar-derinlik",
    subject: "fizik", topic: "dalga", grade: 10, level: 3,
    outcome: "FİZ.10.4.4",
    vars: {
      fk: { values: [20, 25, 40, 50] },              // kHz
      t: { min: 0.04, max: 0.8, step: 0.02 },
      d: "1500 * t / 2",
      lw: "150 / fk",                                // cm
      Tus: "1000 / fk",                              // μs
      la: "34 / fk",                                 // cm
    },
    text: T(
      "Bir araştırma gemisi, deniz tabanının derinliğini ölçmek için geminin altındaki sonar cihazından düşey aşağı doğru frekansı {fk} kHz olan ses dalgaları gönderiyor. Ses dalgaları deniz tabanından yansıyıp geri dönüyor ve cihaz yankıyı ses gönderildikten {t} s sonra algılıyor. (Sesin deniz suyundaki sürati 1500 m/s, havadaki sürati 340 m/s'dir.) Buna göre aşağıdaki soruları cevaplayınız.",
      "To measure the depth of the sea floor, a research ship sends sound waves of frequency {fk} kHz vertically downwards from the sonar device under its hull. The waves reflect from the sea floor and return, and the device detects the echo {t} s after the sound was sent. (The speed of sound in sea water is 1500 m/s and in air 340 m/s.) Answer the following questions.",
      "Um die Tiefe des Meeresbodens zu messen, sendet ein Forschungsschiff mit dem Sonargerät unter dem Rumpf Schallwellen der Frequenz {fk} kHz senkrecht nach unten. Die Wellen werden am Meeresboden reflektiert, und das Gerät empfängt das Echo {t} s nach dem Aussenden. (Die Schallgeschwindigkeit beträgt in Meerwasser 1500 m/s und in Luft 340 m/s.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "m", answer: "d", decimals: 1,
        text: T("Deniz tabanı sonar cihazından kaç m derindedir?", "How deep, in m, is the sea floor below the sonar device?", "Wie tief (in m) liegt der Meeresboden unter dem Sonargerät?"),
        partial: [{ points: 1, text: T("Sesin gidip dönerken 2d yol aldığını (2d = v·t) yazar.", "Writes that the sound travels a distance 2d there and back (2d = v·t).", "Schreibt, dass der Schall hin und zurück die Strecke 2d zurücklegt (2d = v·t).") }],
        solution: T("Ses tabana gidip geri döner: 2d = v·t → d = 1500 · {t} / 2 = {d:1} m", "The sound goes down and back: 2d = v·t → d = 1500 · {t} / 2 = {d:1} m", "Der Schall läuft hin und zurück: 2d = v·t → d = 1500 · {t} / 2 = {d:1} m"),
      },
      {
        kind: "number", points: 2, unit: "cm", answer: "lw", decimals: 2,
        text: T("Ses dalgalarının deniz suyundaki dalga boyu kaç cm'dir?", "What is the wavelength of the sound waves in sea water, in cm?", "Wie groß ist die Wellenlänge der Schallwellen im Meerwasser in cm?"),
        partial: [{ points: 1, text: T("λ = v / f bağıntısını yazar ve kHz'i Hz'e çevirir.", "Writes λ = v / f and converts kHz to Hz.", "Schreibt λ = v / f und rechnet kHz in Hz um.") }],
        solution: T("λ = v / f = 1500 / ({fk} · 1000) = {=1.5/fk:4} m = {lw:2} cm", "λ = v / f = 1500 / ({fk} · 1000) = {=1.5/fk:4} m = {lw:2} cm", "λ = v / f = 1500 / ({fk} · 1000) = {=1.5/fk:4} m = {lw:2} cm"),
      },
      {
        kind: "number", points: 2, unit: "μs", answer: "Tus", decimals: 0,
        text: T("Ses dalgalarının periyodu kaç mikrosaniyedir (μs)?", "What is the period of the sound waves, in microseconds (μs)?", "Wie groß ist die Periodendauer der Schallwellen in Mikrosekunden (μs)?"),
        solution: T("T = 1 / f = 1 / ({fk} · 1000) s = {Tus} μs", "T = 1 / f = 1 / ({fk} · 1000) s = {Tus} μs", "T = 1 / f = 1 / ({fk} · 1000) s = {Tus} μs"),
      },
      {
        kind: "select", points: 1,
        text: T("Aynı ses dalgası sudan havaya geçseydi dalga boyu nasıl değişirdi?", "If the same sound wave passed from water into air, how would its wavelength change?", "Wie würde sich die Wellenlänge ändern, wenn dieselbe Schallwelle vom Wasser in die Luft überginge?"),
        change: { before: "lw", after: "la" },
        solution: T("Frekans aynı kalır, sürat 1500 m/s'den 340 m/s'ye düşer: λ<sub>hava</sub> = 340 / ({fk} · 1000) m = {la:2} cm → azalır.", "The frequency stays the same and the speed drops from 1500 m/s to 340 m/s: λ<sub>air</sub> = 340 / ({fk} · 1000) m = {la:2} cm → decreases.", "Die Frequenz bleibt gleich, die Geschwindigkeit sinkt von 1500 m/s auf 340 m/s: λ<sub>Luft</sub> = 340 / ({fk} · 1000) m = {la:2} cm → nimmt ab."),
      },
      {
        kind: "select", points: 1,
        text: T("Aynı ses dalgası sudan havaya geçseydi frekansı nasıl değişirdi?", "If the same sound wave passed from water into air, how would its frequency change?", "Wie würde sich die Frequenz ändern, wenn dieselbe Schallwelle vom Wasser in die Luft überginge?"),
        change: { before: "fk", after: "fk" },
        solution: T("Frekansı kaynak belirler; ortam değişince frekans değişmez.", "The frequency is set by the source; it does not change when the medium changes.", "Die Frequenz wird von der Quelle bestimmt; sie ändert sich beim Mediumwechsel nicht."),
      },
      {
        kind: "text",
        text: T("Ses dalgası sudan havaya geçerken frekansının neden değişmediğini, süratinin ve dalga boyunun neden değiştiğini açıklayınız.", "Explain why the frequency of the sound wave does not change when it passes from water into air, and why its speed and wavelength change.", "Erkläre, warum sich die Frequenz der Schallwelle beim Übergang vom Wasser in die Luft nicht ändert und warum sich Geschwindigkeit und Wellenlänge ändern."),
        model: T(
          "Sınırdaki her nokta, gelen dalga ile aynı sıklıkta titreşir ve bu titreşimi yeni ortama aktarır; bu yüzden frekans kaynağa bağlıdır, ortam değişince değişmez ({fk} kHz). Yayılma sürati ise ortamın özelliklerine (esneklik, yoğunluk) bağlıdır: ses suda 1500 m/s, havada 340 m/s hızla yayılır. λ = v / f bağıntısında f sabit kaldığından sürat azalınca dalga boyu da aynı oranda azalır ({lw:2} cm'den {la:2} cm'ye).",
          "Each point on the boundary vibrates at the same rate as the incoming wave and passes this vibration on to the new medium; so the frequency depends on the source and does not change with the medium ({fk} kHz). The speed depends on the properties of the medium (elasticity, density): sound travels at 1500 m/s in water and 340 m/s in air. In λ = v / f, f is constant, so when the speed decreases the wavelength decreases in the same ratio (from {lw:2} cm to {la:2} cm).",
          "Jeder Punkt der Grenzfläche schwingt im Takt der ankommenden Welle und gibt diese Schwingung an das neue Medium weiter; daher hängt die Frequenz von der Quelle ab und ändert sich beim Mediumwechsel nicht ({fk} kHz). Die Ausbreitungsgeschwindigkeit hängt von den Eigenschaften des Mediums (Elastizität, Dichte) ab: Schall breitet sich in Wasser mit 1500 m/s, in Luft mit 340 m/s aus. In λ = v / f bleibt f konstant; sinkt die Geschwindigkeit, sinkt die Wellenlänge im selben Verhältnis (von {lw:2} cm auf {la:2} cm).",
        ),
        rubric: [
          { points: 2, text: T("Frekansın kaynak tarafından belirlendiğini, ortam değişince değişmediğini belirtir.", "States that the frequency is set by the source and does not change with the medium.", "Gibt an, dass die Frequenz von der Quelle bestimmt wird und sich beim Mediumwechsel nicht ändert.") },
          { points: 2, text: T("Süratin ortama bağlı olduğunu ve λ = v / f ile dalga boyunun süratle aynı oranda değiştiğini açıklar.", "Explains that the speed depends on the medium and, by λ = v / f, the wavelength changes in the same ratio as the speed.", "Erklärt, dass die Geschwindigkeit vom Medium abhängt und sich die Wellenlänge nach λ = v / f im selben Verhältnis ändert.") },
        ],
      },
    ],
  });

  QB.solve({
    "fiz10-dalga-deprem-ps-uzaklik": {
      tr: [
        "İki dalga aynı noktadan aynı anda çıkıp aynı d yolunu alıyor. P dalgasının varış süresi t<sub>P</sub> = d / {vP}, S dalgasınınki t<sub>S</sub> = d / {vS}.",
        "Varış farkı: t<sub>S</sub> − t<sub>P</sub> = d / {vS} − d / {vP} = {dt} s → d · ({vP} − {vS}) / ({vP} · {vS}) = {dt}.",
        "d = {dt} · {vP} · {vS} / ({vP} − {vS}) = {dt} · {=vP*vS:2} / {=vP-vS:1} = {d} km.",
        "Sağlama: t<sub>P</sub> = {d} / {vP} = {=d/vP:1} s, t<sub>S</sub> = {d} / {vS} = {=d/vS:1} s; fark {=d/vS-d/vP:1} s ✓. (Sık hatalar: Δt'yi hız farkıyla çarpmak; yalnız bir dalganın Δt sürede aldığı yolu bulmak.)",
      ],
      en: [
        "Both waves leave the same point at the same moment and travel the same distance d. The P wave arrives after t<sub>P</sub> = d / {vP}, the S wave after t<sub>S</sub> = d / {vS}.",
        "Arrival difference: t<sub>S</sub> − t<sub>P</sub> = d / {vS} − d / {vP} = {dt} s → d · ({vP} − {vS}) / ({vP} · {vS}) = {dt}.",
        "d = {dt} · {vP} · {vS} / ({vP} − {vS}) = {dt} · {=vP*vS:2} / {=vP-vS:1} = {d} km.",
        "Check: t<sub>P</sub> = {d} / {vP} = {=d/vP:1} s, t<sub>S</sub> = {d} / {vS} = {=d/vS:1} s; difference {=d/vS-d/vP:1} s ✓. (Common mistakes: multiplying Δt by the speed difference; finding only the distance one wave covers in Δt.)",
      ],
      de: [
        "Beide Wellen starten gleichzeitig am selben Punkt und legen dieselbe Strecke d zurück. Die P-Welle kommt nach t<sub>P</sub> = d / {vP} an, die S-Welle nach t<sub>S</sub> = d / {vS}.",
        "Laufzeitunterschied: t<sub>S</sub> − t<sub>P</sub> = d / {vS} − d / {vP} = {dt} s → d · ({vP} − {vS}) / ({vP} · {vS}) = {dt}.",
        "d = {dt} · {vP} · {vS} / ({vP} − {vS}) = {dt} · {=vP*vS:2} / {=vP-vS:1} = {d} km.",
        "Probe: t<sub>P</sub> = {d} / {vP} = {=d/vP:1} s, t<sub>S</sub> = {d} / {vS} = {=d/vS:1} s; Differenz {=d/vS-d/vP:1} s ✓. (Häufige Fehler: Δt mit der Geschwindigkeitsdifferenz multiplizieren; nur die Strecke einer Welle in Δt berechnen.)",
      ],
    },
    "fiz10-dalga-yt-grafik-surat": {
      tr: [
        "Grafik zamana bağlıdır: noktanın bir tam titreşimi (tepeden tepeye) bir periyottur. Grafikte nokta 0'dan başlayıp {=Tp/2} s'de yeniden denge konumuna, {Tp} s'de başladığı duruma döner → T = {Tp} s. ({=Tp/2} s yarım periyottur.)",
        "Dalga boyu, ardışık iki tepe arasındaki uzaklıktır; tepe ile en yakın çukur arası yarım dalga boyudur: λ = 2 · {h} = {=2*h} cm. (Genlik {A} cm, dalga boyuyla ilgisizdir.)",
        "v = λ / T = {=2*h} / {Tp} = {v} cm/s. (Sık hatalar: tepe–çukur uzaklığını λ almak; grafikteki yarım periyodu periyot okumak; λ ile T'yi çarpmak.)",
      ],
      en: [
        "The graph is against time: one full oscillation of the point (crest to crest) is one period. The point starts at 0, is back at equilibrium at {=Tp/2} s and back to its starting state at {Tp} s → T = {Tp} s. ({=Tp/2} s is half a period.)",
        "The wavelength is the distance between two successive crests; crest to nearest trough is half a wavelength: λ = 2 · {h} = {=2*h} cm. (The amplitude {A} cm has nothing to do with the wavelength.)",
        "v = λ / T = {=2*h} / {Tp} = {v} cm/s. (Common mistakes: taking crest-to-trough distance as λ; reading half a period as the period; multiplying λ by T.)",
      ],
      de: [
        "Das Diagramm ist zeitabhängig: Eine volle Schwingung des Punktes (Berg zu Berg) dauert eine Periode. Der Punkt startet bei 0, ist bei {=Tp/2} s wieder in der Ruhelage und bei {Tp} s wieder im Anfangszustand → T = {Tp} s. ({=Tp/2} s ist eine halbe Periode.)",
        "Die Wellenlänge ist der Abstand zweier aufeinanderfolgender Berge; Berg bis nächstes Tal ist eine halbe Wellenlänge: λ = 2 · {h} = {=2*h} cm. (Die Amplitude {A} cm hat mit der Wellenlänge nichts zu tun.)",
        "v = λ / T = {=2*h} / {Tp} = {v} cm/s. (Häufige Fehler: den Abstand Berg–Tal als λ nehmen; eine halbe Periode als Periode ablesen; λ mit T multiplizieren.)",
      ],
    },
    "fiz10-dalga-rezonans-bina-yargi": {
      tr: [
        "Doğal periyotlar: T<sub>K</sub> = 0,1 · {NK} = {=NK/10} s, T<sub>L</sub> = {=NL/10} s, T<sub>M</sub> = {=NM/10} s. Doğal frekanslar f = 1 / T: f<sub>K</sub> = {=10/NK:2} Hz, f<sub>L</sub> = {=10/NL:2} Hz, f<sub>M</sub> = {=10/NM:2} Hz.",
        "f<sub>K</sub> = {=10/NK:2} Hz, depremin baskın frekansı {fd} Hz → K'ninki {if:10 / NK > fd|büyüktür|küçüktür} → I. yargı {if:if(s1, 10 / NK > fd, 10 / NK < fd)|doğru|yanlış}. (Periyotları karşılaştırmak ters sonuç verir: periyodu büyük olanın frekansı küçüktür.)",
        "Doğal frekansı sarsıntının frekansına eşit olan bina rezonansa girer ve en büyük genlikle salınır: {if:res == 2|L|M} binası ({fd} Hz) → II. yargı {if:if(s2, res == 2, res == 3)|doğru|yanlış}.",
        "Doğal frekans binanın yapısına (kütle, yükseklik, esneklik) bağlıdır; sarsıntının genliği değişse de değişmez → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Natural periods: T<sub>K</sub> = 0.1 · {NK} = {=NK/10} s, T<sub>L</sub> = {=NL/10} s, T<sub>M</sub> = {=NM/10} s. Natural frequencies f = 1 / T: f<sub>K</sub> = {=10/NK:2} Hz, f<sub>L</sub> = {=10/NL:2} Hz, f<sub>M</sub> = {=10/NM:2} Hz.",
        "f<sub>K</sub> = {=10/NK:2} Hz, dominant frequency of the earthquake {fd} Hz → K's is {if:10 / NK > fd|greater|smaller} → statement I is {if:if(s1, 10 / NK > fd, 10 / NK < fd)|true|false}. (Comparing periods gives the opposite: the larger period means the smaller frequency.)",
        "The building whose natural frequency equals the frequency of the shaking resonates and oscillates with the largest amplitude: building {if:res == 2|L|M} ({fd} Hz) → statement II is {if:if(s2, res == 2, res == 3)|true|false}.",
        "The natural frequency depends on the structure of the building (mass, height, stiffness); it does not change when the amplitude of the shaking changes → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Eigenschwingungsdauern: T<sub>K</sub> = 0,1 · {NK} = {=NK/10} s, T<sub>L</sub> = {=NL/10} s, T<sub>M</sub> = {=NM/10} s. Eigenfrequenzen f = 1 / T: f<sub>K</sub> = {=10/NK:2} Hz, f<sub>L</sub> = {=10/NL:2} Hz, f<sub>M</sub> = {=10/NM:2} Hz.",
        "f<sub>K</sub> = {=10/NK:2} Hz, dominierende Frequenz des Bebens {fd} Hz → die von K ist {if:10 / NK > fd|größer|kleiner} → Aussage I ist {if:if(s1, 10 / NK > fd, 10 / NK < fd)|richtig|falsch}. (Ein Vergleich der Perioden liefert das Gegenteil: größere Periode heißt kleinere Frequenz.)",
        "Das Gebäude, dessen Eigenfrequenz gleich der Frequenz der Erschütterung ist, gerät in Resonanz und schwingt mit der größten Amplitude: Gebäude {if:res == 2|L|M} ({fd} Hz) → Aussage II ist {if:if(s2, res == 2, res == 3)|richtig|falsch}.",
        "Die Eigenfrequenz hängt vom Aufbau des Gebäudes ab (Masse, Höhe, Steifigkeit); sie ändert sich nicht mit der Amplitude der Erschütterung → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz10-dalga-ip-dalgaboyu-siralama": {
      tr: [
        "Önce μ'yü kg/m'ye çevirip süratleri bulalım: v = √(F / μ). v<sub>K</sub> = √({=FK:2} / {=mK/1000:3}) = {vK} m/s, v<sub>L</sub> = √({=FL:2} / {=mL/1000:3}) = {vL} m/s, v<sub>M</sub> = √({=FM:2} / {=mM/1000:3}) = {vM} m/s.",
        "Dalga boyu λ = v / f: λ<sub>K</sub> = {vK} / {fK} = {=vK/fK:2} m, λ<sub>L</sub> = {vL} / {fL} = {=vL/fL:2} m, λ<sub>M</sub> = {vM} / {fM} = {=vM/fM:2} m.",
        "Değerler karşılaştırılarak sıralama yapılır. (Sık hatalar: frekansı yok sayıp yalnız süratlere bakmak; frekansı büyük olanın dalga boyunu büyük sanmak — oysa λ frekansla ters orantılıdır.)",
      ],
      en: [
        "First convert μ to kg/m and find the speeds: v = √(F / μ). v<sub>K</sub> = √({=FK:2} / {=mK/1000:3}) = {vK} m/s, v<sub>L</sub> = √({=FL:2} / {=mL/1000:3}) = {vL} m/s, v<sub>M</sub> = √({=FM:2} / {=mM/1000:3}) = {vM} m/s.",
        "Wavelength λ = v / f: λ<sub>K</sub> = {vK} / {fK} = {=vK/fK:2} m, λ<sub>L</sub> = {vL} / {fL} = {=vL/fL:2} m, λ<sub>M</sub> = {vM} / {fM} = {=vM/fM:2} m.",
        "Compare the values to get the order. (Common mistakes: ignoring the frequency and looking only at the speeds; thinking the higher frequency gives the longer wavelength — λ is inversely proportional to f.)",
      ],
      de: [
        "Zuerst μ in kg/m umrechnen und die Geschwindigkeiten bestimmen: v = √(F / μ). v<sub>K</sub> = √({=FK:2} / {=mK/1000:3}) = {vK} m/s, v<sub>L</sub> = √({=FL:2} / {=mL/1000:3}) = {vL} m/s, v<sub>M</sub> = √({=FM:2} / {=mM/1000:3}) = {vM} m/s.",
        "Wellenlänge λ = v / f: λ<sub>K</sub> = {vK} / {fK} = {=vK/fK:2} m, λ<sub>L</sub> = {vL} / {fL} = {=vL/fL:2} m, λ<sub>M</sub> = {vM} / {fM} = {=vM/fM:2} m.",
        "Durch Vergleich der Werte ergibt sich die Reihenfolge. (Häufige Fehler: die Frequenz ignorieren und nur die Geschwindigkeiten vergleichen; glauben, höhere Frequenz bedeute größere Wellenlänge — λ ist umgekehrt proportional zu f.)",
      ],
    },
  });
})();
