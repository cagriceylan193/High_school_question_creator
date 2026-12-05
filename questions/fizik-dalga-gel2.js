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
  // Sonar yazılısı için kurgu üretici: aynı 6 maddelik yapı (derinlik, λ, T, λ değişimi, f değişimi, açıklama), farklı ortam/cihaz.
  const sonarSc = (c) => {
    const fk = `fk * ${c.ff}`, lamA = `${c.vA} / (${fk}) * ${c.lf}`, lamB = `${c.vB} / (${fk}) * ${c.lf}`;
    const fm = (n) => (c.lf === 1000 ? `{=${c.vA}/(fk*${c.ff})*1000:3}` : `{=${c.vA}/(fk*${c.ff})*100:3}`);
    const unitL = c.lu;
    const S = (tr, en, de) => ({ tr, en, de });
    return {
      vars: {
        fk: { values: c.fvals }, t: c.tvals,
        d: `${c.vA} * t * ${c.tf} / 2 * ${c.df}`, lw: lamA, Tus: `1e6 / (${fk})`, la: lamB,
      },
      text: c.ctx,
      parts: [
        { unit: c.du, decimals: 1, text: c.q0,
          partial: [{ points: 1, text: T("Sesin gidip dönerken 2d yol aldığını (2d = v·t) yazar.", "Writes that the sound travels a distance 2d there and back (2d = v·t).", "Schreibt, dass der Schall hin und zurück die Strecke 2d zurücklegt (2d = v·t).") }],
          solution: T(`Ses gidip geri döner: 2d = v·t → d = ${c.vA} · {t} · ${c.tf} / 2 = {d:1} ${c.du}`, `The sound goes there and back: 2d = v·t → d = ${c.vA} · {t} · ${c.tf} / 2 = {d:1} ${c.du}`, `Der Schall läuft hin und zurück: 2d = v·t → d = ${c.vA} · {t} · ${c.tf} / 2 = {d:1} ${c.du}`) },
        { unit: unitL, decimals: 2, text: c.q1,
          partial: [{ points: 1, text: T("λ = v / f bağıntısını yazar ve frekansı Hz'e çevirir.", "Writes λ = v / f and converts the frequency to Hz.", "Schreibt λ = v / f und rechnet die Frequenz in Hz um.") }],
          solution: T(`λ = v / f = ${c.vA} / ({fk} · ${c.ff}) = {lw:2} ${unitL}`, `λ = v / f = ${c.vA} / ({fk} · ${c.ff}) = {lw:2} ${unitL}`, `λ = v / f = ${c.vA} / ({fk} · ${c.ff}) = {lw:2} ${unitL}`) },
        { decimals: c.ff === 1e6 ? 3 : 0, text: c.q2, solution: T(`T = 1 / f = 1 / ({fk} · ${c.ff}) s = {Tus} μs`, `T = 1 / f = 1 / ({fk} · ${c.ff}) s = {Tus} μs`, `T = 1 / f = 1 / ({fk} · ${c.ff}) s = {Tus} μs`) },
        { text: c.q3,
          solution: T(`Frekans aynı kalır, sürat ${c.vA} m/s'den ${c.vB} m/s'ye ${c.vB < c.vA ? "düşer" : "çıkar"}: λ<sub>yeni</sub> = ${c.vB} / ({fk} · ${c.ff}) = {la:2} ${unitL} → ${c.vB < c.vA ? "azalır" : "artar"}.`,
            `The frequency stays the same and the speed ${c.vB < c.vA ? "drops" : "rises"} from ${c.vA} m/s to ${c.vB} m/s: λ<sub>new</sub> = ${c.vB} / ({fk} · ${c.ff}) = {la:2} ${unitL} → ${c.vB < c.vA ? "decreases" : "increases"}.`,
            `Die Frequenz bleibt gleich, die Geschwindigkeit ${c.vB < c.vA ? "sinkt" : "steigt"} von ${c.vA} m/s auf ${c.vB} m/s: λ<sub>neu</sub> = ${c.vB} / ({fk} · ${c.ff}) = {la:2} ${unitL} → ${c.vB < c.vA ? "nimmt ab" : "nimmt zu"}.`) },
        { text: c.q4, solution: T("Frekansı kaynak belirler; ortam değişince frekans değişmez.", "The frequency is set by the source; it does not change when the medium changes.", "Die Frequenz wird von der Quelle bestimmt; sie ändert sich beim Mediumwechsel nicht.") },
        { text: c.q5,
          model: T(`Sınırdaki her nokta gelen dalgayla aynı sıklıkta titreşir ve bu titreşimi yeni ortama aktarır; bu yüzden frekans kaynağa bağlıdır, ortam değişince değişmez ({fk} ${c.fu}). Yayılma sürati ise ortamın özelliklerine (esneklik, yoğunluk) bağlıdır: ses ${c.nameAL[0]} ${c.vA} m/s, ${c.nameB.tr} ${c.vB} m/s hızla yayılır. λ = v / f bağıntısında f sabit kaldığından sürat değişince dalga boyu da aynı oranda değişir ({lw:2} ${unitL}'den {la:2} ${unitL}'ye).`,
            `Each point on the boundary vibrates at the same rate as the incoming wave and passes this vibration on to the new medium; so the frequency depends on the source and does not change with the medium ({fk} ${c.fu}). The speed depends on the properties of the medium (elasticity, density): sound travels at ${c.vA} m/s ${c.nameAL[1]} and ${c.vB} m/s in ${c.nameB.en}. In λ = v / f, f is constant, so when the speed changes the wavelength changes in the same ratio (from {lw:2} ${unitL} to {la:2} ${unitL}).`,
            `Jeder Punkt der Grenzfläche schwingt im Takt der ankommenden Welle und gibt diese Schwingung an das neue Medium weiter; daher hängt die Frequenz von der Quelle ab und ändert sich beim Mediumwechsel nicht ({fk} ${c.fu}). Die Ausbreitungsgeschwindigkeit hängt von den Eigenschaften des Mediums (Elastizität, Dichte) ab: Schall breitet sich ${c.nameAL[2]} mit ${c.vA} m/s, in ${c.nameB.de} mit ${c.vB} m/s aus. In λ = v / f bleibt f konstant; ändert sich die Geschwindigkeit, ändert sich die Wellenlänge im selben Verhältnis (von {lw:2} ${unitL} auf {la:2} ${unitL}).`) },
      ],
      steps: undefined,
    };
  };
  // Rezonans yargı kurguları için ortak iskelet: o.v (vars), o.text, o.s1/o.s2/o.s3 = [tr, en, de] önekleri
  const rezSc = (o) => ({
    vars: Object.assign({ s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, res: { values: [2, 3] } }, o.v),
    where: o.where,
    text: o.text,
    statements: [
      { text: T(`${o.s1[0]} {if:s1|büyüktür|küçüktür}.`, `${o.s1[1]} {if:s1|greater|smaller} than ${o.s1[3]}.`, `${o.s1[2]} {if:s1|größer|kleiner} als ${o.s1[4]}.`),
        truth: "if(s1, fK > fd, fK < fd)" },
      { text: T(`${o.s2[0]} {if:s2|L|M} ${o.s2[3]}.`, `${o.s2[1]} {if:s2|L|M}${o.s2[4]}.`, `${o.s2[2]} {if:s2|L|M}${o.s2[5]}.`),
        truth: "if(s2, res == 2, res == 3)" },
      { text: T(`${o.s3[0]} {if:s3|değişmezdi|artardı}.`, `${o.s3[1]} {if:s3|not change|increase}.`, `${o.s3[2]} {if:s3|nicht ändern|erhöhen}.`), truth: "s3" },
    ],
    lures: [["if(s1, fK < fd, fK > fd)", "if(s2, fL > fM, fM > fL)", "s3"], ["if(s1, fK > fd, fK < fd)", "if(s2, res == 2, res == 3)", "1 - s3"]],
    steps: o.steps,
  });
  const rezS3 = (trWho, enWho, deWho) => [`${trWho} artırılsaydı sistemlerin doğal frekansları`, `If ${enWho} were increased, the natural frequencies of the systems would`, `Würde ${deWho} erhöht, würden sich die Eigenfrequenzen der Systeme`];
  // y–t grafiği (altta) + üstte düzeneğin küçük çizimi; o: { yl, xl, snap }
  const ytFig = (v, f, o) => {
    const s = f.svg(340, 250), sn = o.snap;
    if (sn === "boya") {
      const lp = 110, x0 = 40, ym = 36, am = 14;
      s.add(f.wave(x0, ym, lp, am, 270), f.line(x0, ym, x0 + 270, ym, "thin"));
      const c1 = x0 + lp / 4, c2 = x0 + lp / 4 + lp;
      for (const c of [c1, c2]) s.add(f.circle(c, ym - am - 6, 6), f.line(c, ym - am, c, ym - am - 0.1));
      s.add(f.dashed(c1, ym - am - 14, c1, 62), f.dashed(c2, ym - am - 14, c2, 62), f.dimH(c1, c2, 62, "L = " + f.$("L") + " m", true));
    } else if (sn === "ses" || sn === "ultraschall") {
      s.add(f.box(20, 20, 58, 40, sn === "ses" ? f.t({ tr: "hoparlör", en: "speaker", de: "Lautspr." }) : f.t({ tr: "prob", en: "probe", de: "Kopf" }), "obj"));
      for (let j = 1; j <= 4; j++) s.add(f.path(`M${90 + j * 22},${40 - 10 - j * 3} Q${90 + j * 22 + 8},40 ${90 + j * 22},${40 + 10 + j * 3}`, "thin"));
      s.add(sn === "ses" ? f.circle(250, 40, 8) + f.line(250, 48, 250, 60) + f.text(250, 72, f.t({ tr: "mikrofon", en: "microphone", de: "Mikrofon" }), { cls: "mut", halo: true })
        : f.rect(246, 24, 44, 32, "liq2") + f.text(268, 40, f.t({ tr: "doku", en: "tissue", de: "Gewebe" }), { cls: "mut" }));
    } else if (sn === "istasyon") {
      s.add(f.ground(20, 320, 50), f.poly([[160, 36], [172, 50], [148, 50]], "obj"), f.text(160, 24, f.t({ tr: "sismograf istasyonu", en: "seismograph station", de: "Seismografenstation" }), { cls: "mut", halo: true }));
    }
    const pts = [];
    for (let i = 0; i <= 90; i++) { const t = (1.5 * v.Tp * i) / 90; pts.push([t, v.A * Math.sin((2 * Math.PI * t) / v.Tp)]); }
    s.add(f.graph({ x: 60, y: 100, w: 220, h: 126, xmax: 1.5 * v.Tp, ymin: -v.A - 1, ymax: v.A + 1, xticks: [v.Tp / 2, v.Tp, 1.5 * v.Tp], yticks: [v.A, -v.A], fx: (x) => f.n(x), fy: (y) => f.n(y), xLabel: o.xl, yLabel: o.yl, pts }));
    return s;
  };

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
    scenarios: [
      {}, // 1: deprem istasyonu (P ve S dalgası, yer kabuğu)
      { // 2: şimşek ve gök gürültüsü, sıcaklığa bağlı ses sürati (ışık anlık)
        vars: {
          T: { values: [5, 10, 15, 20, 25, 30] }, dt: { min: 2, max: 15 },
          vs: "331 + 0.6 * T", d: "vs * dt",
          d1: "331 * dt", d2: "(331 + T) * dt", d3: "vs * dt / 2", d4: "vs * dt / 1000",
        },
        where: [isInt("d", 0), "d >= 700", "d <= 4500", ...distinct(["d", "d1", "d2", "d3", "d4"], 0)],
        answer: "d", decimals: 0, unit: "m",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Tarlada çalışan bir çiftçi, uzakta bir şimşek çaktığını görüyor ve gök gürültüsünü {dt} saniye sonra duyuyor. Hava sıcaklığı {T} °C'dir ve sesin havadaki sürati υ = 331 + 0,6 · T (m/s) bağıntısıyla bulunur (T, °C cinsinden). Şimşeğin ışığının çiftçiye ulaşma süresi ihmal edilirse şimşek çiftçiden kaç m uzakta çakmıştır?",
          "A farmer working in a field sees lightning flash far away and hears the thunder {dt} seconds later. The air temperature is {T} °C, and the speed of sound in air is given by υ = 331 + 0.6 · T (m/s), with T in °C. If the time light takes to reach the farmer is neglected, how far from the farmer, in m, did the lightning strike?",
          "Ein Landwirt auf dem Feld sieht in der Ferne einen Blitz und hört den Donner {dt} Sekunden später. Die Lufttemperatur beträgt {T} °C; die Schallgeschwindigkeit in Luft ergibt sich aus υ = 331 + 0,6 · T (m/s), T in °C. Wie weit (in m) vom Landwirt entfernt hat der Blitz eingeschlagen, wenn die Laufzeit des Lichts vernachlässigt wird?",
        ),
        steps: {
          tr: ["Işığın varış süresi ihmal edilir; Δt = {dt} s ses dalgasının şimşekten çiftçiye yolculuk süresidir.", "Sesin sürati: υ = 331 + 0,6 · {T} = {vs} m/s.", "d = υ · Δt = {vs} · {dt} = {d} m. (Sık hatalar: sıcaklığı hiç kullanmamak; yolu ikiye bölmek; sonucu km bırakmak.)"],
          en: ["The light's travel time is neglected; Δt = {dt} s is the time the sound takes to travel from the flash to the farmer.", "Speed of sound: υ = 331 + 0.6 · {T} = {vs} m/s.", "d = υ · Δt = {vs} · {dt} = {d} m. (Common mistakes: ignoring the temperature; halving the distance; leaving the result in km.)"],
          de: ["Die Laufzeit des Lichts wird vernachlässigt; Δt = {dt} s ist die Zeit, die der Schall vom Blitz zum Landwirt braucht.", "Schallgeschwindigkeit: υ = 331 + 0,6 · {T} = {vs} m/s.", "d = υ · Δt = {vs} · {dt} = {d} m. (Häufige Fehler: die Temperatur ignorieren; die Strecke halbieren; das Ergebnis in km stehen lassen.)"],
        },
      },
      { // 3: tsunami dalgası, derin su hızı √(g h)
        vars: {
          q: { values: [12, 14, 15, 16, 18, 20] }, D: { values: [900, 1080, 1350, 1440, 1800, 2160, 2700, 3240, 3600, 4500, 5400, 7200] },
          h: "10 * q * q", vv: "36 * q", t: "D / vv",
          d1: "D / (10 * q)", d2: "D / (36 * q * sqrt(2))", d3: "2 * D / vv", d4: "D / (3.6 * q)",
        },
        where: [isInt("t", 1), "t >= 1", "t <= 12", ...distinct(["t", "d1", "d2", "d3", "d4"], 1)],
        answer: "t", decimals: 1, unit: T("saat", "h", "h"),
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Okyanus tabanında olan bir depremin ürettiği tsunami dalgası, derinliği {h} m olan açık denizde ilerlerken derin su dalgası gibi davranır ve süratini υ = √(g · h) bağıntısıyla belirler (g = 10 m/s²). Depremin merkezi kıyıdan {D} km uzaktadır ve deniz derinliği yol boyunca sabit kabul edilecektir. Tsunami kıyıya kaç saat sonra ulaşır?",
          "A tsunami produced by an earthquake on the ocean floor travels through open sea of depth {h} m like a shallow-water wave, with speed υ = √(g · h) (g = 10 m/s²). The epicentre is {D} km from the coast, and the sea depth is taken as constant along the way. How many hours later does the tsunami reach the coast?",
          "Ein durch ein Beben am Meeresboden ausgelöster Tsunami läuft durch offenes Meer der Tiefe {h} m wie eine Flachwasserwelle und hat die Geschwindigkeit υ = √(g · h) (g = 10 m/s²). Das Epizentrum liegt {D} km von der Küste entfernt; die Wassertiefe gilt auf dem ganzen Weg als konstant. Wie viele Stunden später erreicht der Tsunami die Küste?",
        ),
        steps: {
          tr: ["Dalganın sürati: υ = √(g h) = √(10 · {h}) = √{=10*h} = {=10*q} m/s.", "Kilometre/saat'e çevir: {=10*q} · 3,6 = {vv} km/h.", "t = D / υ = {D} / {vv} = {t} saat. (Sık hatalar: m/s değerini km/h sanmak; √(h/g) yazmak; √(2gh) kullanmak.)"],
          en: ["Wave speed: υ = √(g h) = √(10 · {h}) = √{=10*h} = {=10*q} m/s.", "Convert to km/h: {=10*q} · 3.6 = {vv} km/h.", "t = D / υ = {D} / {vv} = {t} h. (Common mistakes: treating the m/s value as km/h; writing √(h/g); using √(2gh).)"],
          de: ["Wellengeschwindigkeit: υ = √(g h) = √(10 · {h}) = √{=10*h} = {=10*q} m/s.", "In km/h umrechnen: {=10*q} · 3,6 = {vv} km/h.", "t = D / υ = {D} / {vv} = {t} h. (Häufige Fehler: den m/s-Wert als km/h lesen; √(h/g) schreiben; √(2gh) verwenden.)"],
        },
      },
      { // 4: vadide iki yankı
        vars: {
          vs: { values: [340, 343] }, t1: { values: [1, 1.5, 2, 2.5] }, t2: { values: [3, 3.5, 4, 4.5, 5] },
          d: "vs * (t1 + t2) / 2",
          d1: "vs * (t1 + t2)", d2: "vs * t2 / 2", d3: "vs * (t2 - t1) / 2", d4: "vs * t2",
        },
        where: [isInt("d", 0), "d >= 700", "d <= 900", ...distinct(["d", "d1", "d2", "d3", "d4"], 0)],
        answer: "d", decimals: 0, unit: "m",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir vadide, birbirine bakan iki dik yamacın arasında bir noktada duran yürüyüşçü el çırpıyor. Yamaçlardan birinden gelen yankıyı {t1} s, ötekinden gelen yankıyı {t2} s sonra duyuyor. Havada ses {vs} m/s süratle yayıldığına göre iki yamaç arasındaki uzaklık kaç m'dir? (Yürüyüşçü iki yamacı birleştiren doğru üzerindedir.)",
          "In a valley, a hiker standing at some point between two steep slopes facing each other claps once. The echo from one slope arrives {t1} s later and the echo from the other {t2} s later. If sound travels at {vs} m/s in air, how far apart, in m, are the two slopes? (The hiker is on the straight line joining the slopes.)",
          "In einem Tal klatscht ein Wanderer an einer Stelle zwischen zwei einander zugewandten steilen Hängen einmal in die Hände. Das Echo des einen Hangs kommt nach {t1} s an, das des anderen nach {t2} s. Wie weit (in m) sind die beiden Hänge voneinander entfernt, wenn der Schall in Luft {vs} m/s schnell ist? (Der Wanderer steht auf der Verbindungsgeraden der Hänge.)",
        ),
        steps: {
          tr: ["Her yankıda ses, yamaca gider ve geri döner; yani yürüyüşçü–yamaç uzaklığının iki katını alır.", "Yakın yamaç: d₁ = υ t₁ / 2 = {vs} · {t1} / 2 = {=vs*t1/2} m. Uzak yamaç: d₂ = υ t₂ / 2 = {vs} · {t2} / 2 = {=vs*t2/2} m.", "Yamaçlar arası uzaklık d = d₁ + d₂ = {=vs*t1/2} + {=vs*t2/2} = {d} m. (Sık hatalar: ikiye bölmeyi unutmak; yalnız uzak yankıyı kullanmak; süreleri çıkarmak.)"],
          en: ["For each echo the sound goes to the slope and back, covering twice the hiker–slope distance.", "Near slope: d₁ = υ t₁ / 2 = {vs} · {t1} / 2 = {=vs*t1/2} m. Far slope: d₂ = υ t₂ / 2 = {vs} · {t2} / 2 = {=vs*t2/2} m.", "Distance between the slopes: d = d₁ + d₂ = {=vs*t1/2} + {=vs*t2/2} = {d} m. (Common mistakes: forgetting to halve; using only the far echo; subtracting the times.)"],
          de: ["Bei jedem Echo läuft der Schall zum Hang und zurück, legt also die doppelte Strecke Wanderer–Hang zurück.", "Naher Hang: d₁ = υ t₁ / 2 = {vs} · {t1} / 2 = {=vs*t1/2} m. Ferner Hang: d₂ = υ t₂ / 2 = {vs} · {t2} / 2 = {=vs*t2/2} m.", "Abstand der Hänge: d = d₁ + d₂ = {=vs*t1/2} + {=vs*t2/2} = {d} m. (Häufige Fehler: das Halbieren vergessen; nur das ferne Echo verwenden; die Zeiten subtrahieren.)"],
        },
      },
      { // 5: hava trafik radarı (elektromanyetik dalga, gidiş-dönüş)
        vars: {
          t: { values: [80, 120, 200, 260, 400, 600, 800] },
          d: "0.15 * t", d1: "0.3 * t", d2: "1.5 * t", d3: "0.015 * t", d4: "0.6 * t",
        },
        where: [isInt("d", 1), ...distinct(["d", "d1", "d2", "d3", "d4"], 1)],
        answer: "d", decimals: 1, unit: "km",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir havalimanındaki radar, yüksek frekanslı bir elektromanyetik dalga darbesi gönderiyor ve uçaktan yansıyan darbeyi {t} mikrosaniye sonra alıyor. Elektromanyetik dalgalar boşlukta ve havada 3 · 10⁸ m/s süratle ilerlediğine göre uçak radardan kaç km uzaktadır? (1 μs = 10⁻⁶ s)",
          "A radar at an airport sends a pulse of a high-frequency electromagnetic wave and receives the pulse reflected from an aircraft {t} microseconds later. If electromagnetic waves travel at 3 · 10⁸ m/s in vacuum and air, how far from the radar, in km, is the aircraft? (1 μs = 10⁻⁶ s)",
          "Ein Radar auf einem Flughafen sendet einen Impuls einer hochfrequenten elektromagnetischen Welle und empfängt den vom Flugzeug reflektierten Impuls {t} Mikrosekunden später. Wie weit (in km) ist das Flugzeug vom Radar entfernt, wenn elektromagnetische Wellen sich in Vakuum und Luft mit 3 · 10⁸ m/s ausbreiten? (1 μs = 10⁻⁶ s)",
        ),
        steps: {
          tr: ["Darbe uçağa gidip geri döner: toplam yol s = c · t = 3 · 10⁸ · {t} · 10⁻⁶ = {=300*t} m.", "Uçağa olan uzaklık bu yolun yarısıdır: d = s / 2 = {=150*t} m.", "Kilometreye çevir: d = {d} km. (Sık hatalar: ikiye bölmeyi unutmak; μs'yi yanlış çevirip 10'un kuvvetinde hata yapmak.)"],
          en: ["The pulse goes to the aircraft and back: total path s = c · t = 3 · 10⁸ · {t} · 10⁻⁶ = {=300*t} m.", "The distance to the aircraft is half of this: d = s / 2 = {=150*t} m.", "Convert to kilometres: d = {d} km. (Common mistakes: forgetting to halve; converting μs wrongly and being off by a power of ten.)"],
          de: ["Der Impuls läuft zum Flugzeug und zurück: Gesamtweg s = c · t = 3 · 10⁸ · {t} · 10⁻⁶ = {=300*t} m.", "Die Entfernung zum Flugzeug ist die Hälfte davon: d = s / 2 = {=150*t} m.", "In Kilometer umrechnen: d = {d} km. (Häufige Fehler: das Halbieren vergessen; μs falsch umrechnen und eine Zehnerpotenz daneben liegen.)"],
        },
      },
    ],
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
    scenarios: [
      {}, // 1: gergin ip (tepe–çukur uzaklığı → λ/2)
      { // 2: deniz şamandırası: ardışık iki tepe arası uzaklık verilir, hız sorulur
        vars: {
          Tp: { values: [4, 5, 6, 8, 10] }, A: { values: [1, 1.5, 2] }, L: { values: [20, 30, 40, 50, 60, 80] },
          v: "L / Tp", d1: "L / (2 * Tp)", d2: "L * Tp", d3: "2 * L / Tp", d4: "A / Tp",
        },
        where: [isInt("v", 1), "v >= 2", "v <= 15", ...distinct(["v", "d1", "d2", "d3", "d4"], 1)],
        answer: "v", decimals: 1, unit: "m/s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Açık denizde ilerleyen dalgaları incelemek için iki şamandıra, art arda gelen iki dalga tepesinde duracak biçimde yerleştiriliyor; aralarındaki uzaklık {L} m'dir (şekil). Şamandıralardan birinin dikey konumunun zamana bağlı grafiği şekildeki gibi kaydediliyor. Buna göre dalgaların yayılma sürati kaç m/s'dir?",
          "To study waves travelling over open sea, two buoys are placed at two successive wave crests, {L} m apart (figure). The vertical position of one buoy against time is recorded as in the graph. What is the speed of the waves in m/s?",
          "Um Wellen auf offener See zu untersuchen, werden zwei Bojen auf zwei aufeinanderfolgende Wellenberge gesetzt, die {L} m auseinander liegen (Abbildung). Die senkrechte Lage einer Boje in Abhängigkeit von der Zeit wird wie im Diagramm aufgezeichnet. Wie groß ist die Geschwindigkeit der Wellen in m/s?",
        ),
        figure: (v, f) => ytFig(v, f, { yl: "y (m)", xl: "t (s)", snap: "boya" }),
        steps: {
          tr: ["İki ardışık tepe arası bir dalga boyudur: λ = {L} m.", "Grafikte nokta {=Tp/2} s'de denge konumuna, {Tp} s'de başladığı duruma döner: T = {Tp} s.", "υ = λ / T = {L} / {Tp} = {v} m/s. (Sık hatalar: yarım periyodu periyot okumak; L'yi yarım dalga boyu saymak; λ ile T'yi çarpmak.)"],
          en: ["Two successive crests are one wavelength apart: λ = {L} m.", "On the graph the point is back at equilibrium at {=Tp/2} s and back to its start at {Tp} s: T = {Tp} s.", "υ = λ / T = {L} / {Tp} = {v} m/s. (Common mistakes: reading half a period as the period; taking L as half a wavelength; multiplying λ by T.)"],
          de: ["Zwei aufeinanderfolgende Berge sind eine Wellenlänge entfernt: λ = {L} m.", "Im Diagramm ist der Punkt bei {=Tp/2} s wieder in der Ruhelage und bei {Tp} s im Anfangszustand: T = {Tp} s.", "υ = λ / T = {L} / {Tp} = {v} m/s. (Häufige Fehler: eine halbe Periode als Periode ablesen; L als halbe Wellenlänge nehmen; λ mit T multiplizieren.)"],
        },
      },
      { // 3: ses dalgası, mikrofon grafiği: T → λ = υT
        vars: {
          Tp: { values: [1, 2, 2.5, 4, 5] }, A: { values: [2, 3, 4] }, vs: { values: [330, 340] },
          lam: "vs * Tp / 10", d1: "vs * Tp / 1000", d2: "vs * Tp", d3: "vs * Tp / 20", d4: "vs / Tp / 10",
        },
        where: [isInt("lam", 1), ...distinct(["lam", "d1", "d2", "d3", "d4"], 1)],
        answer: "lam", decimals: 1, unit: "cm",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir hoparlörün tek frekanslı bir ses yaydığı odada, mikrofona gelen basınç değişiminin zamana bağlı grafiği şekildeki gibi kaydediliyor (zaman ekseni milisaniye cinsindendir). Havada sesin sürati {vs} m/s olduğuna göre bu sesin dalga boyu kaç cm'dir?",
          "In a room where a loudspeaker emits a single-frequency sound, the pressure variation reaching a microphone is recorded against time as in the graph (time axis in milliseconds). If the speed of sound in air is {vs} m/s, what is the wavelength of this sound, in cm?",
          "In einem Raum, in dem ein Lautsprecher einen Ton einer einzigen Frequenz abstrahlt, wird die am Mikrofon ankommende Druckschwankung wie im Diagramm über der Zeit aufgezeichnet (Zeitachse in Millisekunden). Die Schallgeschwindigkeit in Luft beträgt {vs} m/s. Wie groß ist die Wellenlänge dieses Tons in cm?",
        ),
        figure: (v, f) => ytFig(v, f, { yl: "Δp (Pa)", xl: "t (ms)", snap: "ses" }),
        steps: {
          tr: ["Grafikte basınç {=Tp/2} ms'de denge değerine, {Tp} ms'de başladığı duruma döner: T = {Tp} ms = {=Tp/1000} s.", "Dalga boyu: λ = υ · T = {vs} · {=Tp/1000} = {=vs*Tp/1000} m.", "Santimetreye çevir: λ = {=vs*Tp/1000} · 100 = {lam} cm. (Sık hatalar: ms'yi s'ye çevirmemek; sonucu metrede bırakmak; υ'yu T'ye bölmek; yarım periyodu almak.)"],
          en: ["On the graph the pressure is back at its equilibrium value at {=Tp/2} ms and back to its start at {Tp} ms: T = {Tp} ms = {=Tp/1000} s.", "Wavelength: λ = υ · T = {vs} · {=Tp/1000} = {=vs*Tp/1000} m.", "Convert to centimetres: λ = {=vs*Tp/1000} · 100 = {lam} cm. (Common mistakes: not converting ms to s; leaving the result in metres; dividing υ by T; using half a period.)"],
          de: ["Im Diagramm ist der Druck bei {=Tp/2} ms wieder auf dem Gleichgewichtswert und bei {Tp} ms im Anfangszustand: T = {Tp} ms = {=Tp/1000} s.", "Wellenlänge: λ = υ · T = {vs} · {=Tp/1000} = {=vs*Tp/1000} m.", "In Zentimeter umrechnen: λ = {=vs*Tp/1000} · 100 = {lam} cm. (Häufige Fehler: ms nicht in s umrechnen; das Ergebnis in Metern lassen; υ durch T teilen; die halbe Periode nehmen.)"],
        },
      },
      { // 4: deprem yüzey dalgası, sismogram: T → λ = υT
        vars: {
          Tp: { values: [2, 4, 5, 8, 10] }, A: { values: [2, 3, 5] }, vs: { values: [3, 3.5, 4] },
          lam: "vs * Tp", d1: "vs * Tp / 2", d2: "vs / Tp", d3: "2 * vs * Tp", d4: "vs * Tp * 1000",
        },
        where: [isInt("lam", 1), ...distinct(["lam", "d1", "d2", "d3", "d4"], 1)],
        answer: "lam", decimals: 1, unit: "km",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sismograf istasyonu, uzak bir depremin yüzey dalgalarını kaydediyor; yer hareketinin zamana bağlı grafiği şekildeki gibidir. Bu dalgaların yer kabuğundaki sürati {vs} km/s olduğuna göre dalga boyu kaç km'dir?",
          "A seismograph station records the surface waves of a distant earthquake; the ground motion against time is shown in the graph. If these waves travel at {vs} km/s in the crust, what is their wavelength, in km?",
          "Eine Seismografenstation zeichnet die Oberflächenwellen eines fernen Erdbebens auf; die Bodenbewegung über der Zeit zeigt das Diagramm. Die Wellen laufen in der Kruste mit {vs} km/s. Wie groß ist ihre Wellenlänge in km?",
        ),
        figure: (v, f) => ytFig(v, f, { yl: "y (mm)", xl: "t (s)", snap: "istasyon" }),
        steps: {
          tr: ["Sismogramda yer hareketi {=Tp/2} s'de denge konumuna, {Tp} s'de başladığı duruma döner: T = {Tp} s.", "Frekansı değil periyodu okuduk; dalga boyu λ = υ · T = {vs} · {Tp} = {lam} km. (Sık hatalar: υ'yu T'ye bölmek; yarım periyodu almak; sonucu metreye çevirip bırakmak.)"],
          en: ["On the seismogram the ground is back at equilibrium at {=Tp/2} s and back to its start at {Tp} s: T = {Tp} s.", "We read the period, so the wavelength is λ = υ · T = {vs} · {Tp} = {lam} km. (Common mistakes: dividing υ by T; using half a period; converting to metres and leaving it there.)"],
          de: ["Im Seismogramm ist der Boden bei {=Tp/2} s wieder in der Ruhelage und bei {Tp} s im Anfangszustand: T = {Tp} s.", "Wir lesen die Periode ab, also ist λ = υ · T = {vs} · {Tp} = {lam} km. (Häufige Fehler: υ durch T teilen; die halbe Periode nehmen; in Meter umrechnen und so stehen lassen.)"],
        },
      },
      { // 5: ultrason (tıbbi), grafikten periyot → dalga boyu
        vars: {
          Tp: { values: [0.2, 0.25, 0.4, 0.5, 0.8] }, A: { values: [2, 3, 4] }, vs: { values: [1500, 1600] },
          lam: "vs * Tp / 1000", d1: "vs * Tp / 100", d2: "vs * Tp / 10000", d3: "vs * Tp / 500", d4: "vs / Tp / 1000",
        },
        where: [isInt("lam", 2), ...distinct(["lam", "d1", "d2", "d3", "d4"], 2)],
        answer: "lam", decimals: 2, unit: "mm",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ultrason cihazının probu, dokuya tek frekanslı bir ses dalgası gönderiyor; dalgadaki bir noktanın titreşimini gösteren grafik şekildeki gibidir (zaman ekseni mikrosaniye cinsindendir). Dokuda sesin sürati {vs} m/s olduğuna göre bu ultrason dalgasının dalga boyu kaç mm'dir? (1 μs = 10⁻⁶ s)",
          "The probe of an ultrasound scanner sends a single-frequency sound wave into tissue; the graph shows the vibration of one point of the wave (time axis in microseconds). If the speed of sound in the tissue is {vs} m/s, what is the wavelength of this ultrasound wave, in mm? (1 μs = 10⁻⁶ s)",
          "Der Schallkopf eines Ultraschallgeräts sendet eine Schallwelle einer einzigen Frequenz ins Gewebe; das Diagramm zeigt die Schwingung eines Punktes der Welle (Zeitachse in Mikrosekunden). Die Schallgeschwindigkeit im Gewebe beträgt {vs} m/s. Wie groß ist die Wellenlänge dieser Ultraschallwelle in mm? (1 μs = 10⁻⁶ s)",
        ),
        figure: (v, f) => ytFig(v, f, { yl: "y", xl: "t (μs)", snap: "ultraschall" }),
        steps: {
          tr: ["Grafikte nokta {=Tp/2} μs'de denge konumuna, {Tp} μs'de başladığı duruma döner: T = {Tp} μs = {=Tp/1000000} s.", "λ = υ · T = {vs} · {=Tp/1000000} = {=vs*Tp/1000000:5} m.", "Milimetreye çevir: λ = {lam} mm. (Sık hatalar: μs'yi yanlış çevirip 10'un kuvvetinde hata yapmak; υ'yu T'ye bölmek; yarım periyodu almak.)"],
          en: ["On the graph the point is back at equilibrium at {=Tp/2} μs and back to its start at {Tp} μs: T = {Tp} μs = {=Tp/1000000} s.", "λ = υ · T = {vs} · {=Tp/1000000} = {=vs*Tp/1000000:5} m.", "Convert to millimetres: λ = {lam} mm. (Common mistakes: converting μs wrongly and being off by a power of ten; dividing υ by T; using half a period.)"],
          de: ["Im Diagramm ist der Punkt bei {=Tp/2} μs wieder in der Ruhelage und bei {Tp} μs im Anfangszustand: T = {Tp} μs = {=Tp/1000000} s.", "λ = υ · T = {vs} · {=Tp/1000000} = {=vs*Tp/1000000:5} m.", "In Millimeter umrechnen: λ = {lam} mm. (Häufige Fehler: μs falsch umrechnen und eine Zehnerpotenz daneben liegen; υ durch T teilen; die halbe Periode nehmen.)"],
        },
      },
    ],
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
    scenarios: [
      {}, // 1: bölge binaları
      rezSc({ // 2: yaya köprüleri, doğrudan verilen doğal frekanslar
        v: { fK: { values: [0.5, 0.8, 1, 1.6, 2, 2.5] }, fL: { values: [0.5, 0.8, 1, 1.6, 2, 2.5] }, fM: { values: [0.5, 0.8, 1, 1.6, 2, 2.5] }, fd: "if(res == 2, fL, fM)" },
        where: ["fK != fL", "fK != fM", "fL != fM"],
        text: T(
          "Üç yaya köprüsünün (K, L ve M) yatay doğal titreşim frekansları ölçülmüş ve sırasıyla {fK} Hz, {fL} Hz ve {fM} Hz bulunmuştur. Bir festivalde kalabalık, köprüleri adım frekansı {fd} Hz olacak biçimde ritmik yürüyerek geçiyor. Buna göre,",
          "The horizontal natural frequencies of three footbridges (K, L and M) have been measured as {fK} Hz, {fL} Hz and {fM} Hz respectively. At a festival a crowd crosses the bridges walking rhythmically with a step frequency of {fd} Hz.",
          "Die horizontalen Eigenfrequenzen dreier Fußgängerbrücken (K, L und M) wurden zu {fK} Hz, {fL} Hz bzw. {fM} Hz gemessen. Bei einem Fest überquert eine Menge die Brücken im Gleichschritt mit einer Schrittfrequenz von {fd} Hz.",
        ),
        s1: ["K köprüsünün doğal frekansı, adım frekansından", "The natural frequency of bridge K is", "Die Eigenfrequenz von Brücke K ist", "the step frequency", "die Schrittfrequenz"],
        s2: ["Yürüyüş sırasında en büyük genlikle", "During the walk the bridge that oscillates with the largest amplitude is", "Beim Gehen schwingt mit der größten Amplitude Brücke", "köprüsü salınır", "", ""],
        s3: rezS3("yayaların adım frekansı", "the step frequency of the pedestrians", "die Schrittfrequenz der Fußgänger"),
        steps: {
          tr: ["Köprülerin doğal frekansları verilmiştir: f<sub>K</sub> = {fK} Hz, f<sub>L</sub> = {fL} Hz, f<sub>M</sub> = {fM} Hz; adım frekansı {fd} Hz.", "K'nin {fK} Hz değeri adım frekansından {if:fK > fd|büyük|küçük} → I. yargı {if:if(s1, fK > fd, fK < fd)|doğru|yanlış}.", "Doğal frekansı adım frekansına eşit olan köprü rezonansa girer ve en büyük genlikle sallanır: {if:res == 2|L|M} köprüsü → II. yargı {if:if(s2, res == 2, res == 3)|doğru|yanlış}.", "Doğal frekans köprünün yapısına bağlıdır; zorlayan frekans değişse de değişmez → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The natural frequencies are given: f<sub>K</sub> = {fK} Hz, f<sub>L</sub> = {fL} Hz, f<sub>M</sub> = {fM} Hz; the step frequency is {fd} Hz.", "The {fK} Hz of K is {if:fK > fd|greater|smaller} than the step frequency → statement I is {if:if(s1, fK > fd, fK < fd)|true|false}.", "The bridge whose natural frequency equals the step frequency resonates and oscillates with the largest amplitude: bridge {if:res == 2|L|M} → statement II is {if:if(s2, res == 2, res == 3)|true|false}.", "Natural frequency depends on the structure of the bridge; it does not change when the driving frequency changes → statement III is {if:s3|true|false}."],
          de: ["Die Eigenfrequenzen sind gegeben: f<sub>K</sub> = {fK} Hz, f<sub>L</sub> = {fL} Hz, f<sub>M</sub> = {fM} Hz; die Schrittfrequenz beträgt {fd} Hz.", "Die {fK} Hz von K sind {if:fK > fd|größer|kleiner} als die Schrittfrequenz → Aussage I ist {if:if(s1, fK > fd, fK < fd)|wahr|falsch}.", "Die Brücke, deren Eigenfrequenz der Schrittfrequenz entspricht, gerät in Resonanz und schwingt mit der größten Amplitude: Brücke {if:res == 2|L|M} → Aussage II ist {if:if(s2, res == 2, res == 3)|wahr|falsch}.", "Die Eigenfrequenz hängt von der Struktur der Brücke ab; sie ändert sich nicht, wenn sich die Anregungsfrequenz ändert → Aussage III ist {if:s3|wahr|falsch}."],
        },
      }),
      rezSc({ // 3: Barton sarkaçları, T = 2π√(L/g)
        v: { LK: { values: [0.1, 0.4, 0.9, 1.6, 2.5] }, LL: { values: [0.1, 0.4, 0.9, 1.6, 2.5] }, LM: { values: [0.1, 0.4, 0.9, 1.6, 2.5] },
          fK: "1 / (6 * sqrt(LK / 10))", fL: "1 / (6 * sqrt(LL / 10))", fM: "1 / (6 * sqrt(LM / 10))", Td: "6 * sqrt(if(res == 2, LL, LM) / 10)", fd: "1 / Td" },
        where: ["LK != LL", "LK != LM", "LL != LM"],
        text: T(
          "Yatay gergin bir ipe, boyları sırasıyla {LK} m, {LL} m ve {LM} m olan K, L ve M basit sarkaçları asılmıştır. İp, ucundaki bir motor tarafından {Td} s periyotla periyodik olarak sallanarak sarkaçları zorluyor. (Sarkacın periyodu T = 2π√(ℓ/g); π = 3 ve g = 10 m/s² alınız.) Buna göre,",
          "Simple pendulums K, L and M of lengths {LK} m, {LL} m and {LM} m hang from a horizontal taut string. A motor at the end of the string shakes it periodically with period {Td} s and so drives the pendulums. (The period of a pendulum is T = 2π√(ℓ/g); take π = 3 and g = 10 m/s².)",
          "An einer waagerecht gespannten Schnur hängen die einfachen Pendel K, L und M mit den Längen {LK} m, {LL} m und {LM} m. Ein Motor am Ende der Schnur schüttelt sie periodisch mit der Periode {Td} s und regt so die Pendel an. (Die Periode eines Pendels ist T = 2π√(ℓ/g); nimm π = 3 und g = 10 m/s².)",
        ),
        s1: ["K sarkacının doğal frekansı, motorun frekansından", "The natural frequency of pendulum K is", "Die Eigenfrequenz von Pendel K ist", "the motor frequency", "die Motorfrequenz"],
        s2: ["En büyük genlikle", "The pendulum that swings with the largest amplitude is", "Mit der größten Amplitude schwingt Pendel", "sarkacı salınır", "", ""],
        s3: rezS3("motorun frekansı", "the frequency of the motor", "die Motorfrequenz"),
        steps: {
          tr: ["Doğal periyotlar T = 2π√(ℓ/g) = 6√(ℓ/10): T<sub>K</sub> = {=6*sqrt(LK/10):2} s, T<sub>L</sub> = {=6*sqrt(LL/10):2} s, T<sub>M</sub> = {=6*sqrt(LM/10):2} s; motorun periyodu {Td} s.", "K'nin periyodu motorunkinden {if:fK > fd|küçük|büyük}; periyodu küçük olanın frekansı büyüktür → K'nin doğal frekansı {if:fK > fd|büyük|küçük} → I. yargı {if:if(s1, fK > fd, fK < fd)|doğru|yanlış}.", "Doğal periyodu motorunkine eşit olan sarkaç rezonansa girer: {if:res == 2|L|M} sarkacı → II. yargı {if:if(s2, res == 2, res == 3)|doğru|yanlış}.", "Sarkacın doğal frekansı yalnız ℓ ve g'ye bağlıdır; motorun frekansı değişse de değişmez → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Natural periods T = 2π√(ℓ/g) = 6√(ℓ/10): T<sub>K</sub> = {=6*sqrt(LK/10):2} s, T<sub>L</sub> = {=6*sqrt(LL/10):2} s, T<sub>M</sub> = {=6*sqrt(LM/10):2} s; the motor's period is {Td} s.", "K's period is {if:fK > fd|smaller|greater} than the motor's; a smaller period means a greater frequency → K's natural frequency is {if:fK > fd|greater|smaller} → statement I is {if:if(s1, fK > fd, fK < fd)|true|false}.", "The pendulum whose natural period equals the motor's resonates: pendulum {if:res == 2|L|M} → statement II is {if:if(s2, res == 2, res == 3)|true|false}.", "A pendulum's natural frequency depends only on ℓ and g; it does not change when the motor frequency changes → statement III is {if:s3|true|false}."],
          de: ["Eigenperioden T = 2π√(ℓ/g) = 6√(ℓ/10): T<sub>K</sub> = {=6*sqrt(LK/10):2} s, T<sub>L</sub> = {=6*sqrt(LL/10):2} s, T<sub>M</sub> = {=6*sqrt(LM/10):2} s; die Periode des Motors beträgt {Td} s.", "Die Periode von K ist {if:fK > fd|kleiner|größer} als die des Motors; kleinere Periode heißt größere Frequenz → die Eigenfrequenz von K ist {if:fK > fd|größer|kleiner} → Aussage I ist {if:if(s1, fK > fd, fK < fd)|wahr|falsch}.", "Das Pendel, dessen Eigenperiode der des Motors entspricht, gerät in Resonanz: Pendel {if:res == 2|L|M} → Aussage II ist {if:if(s2, res == 2, res == 3)|wahr|falsch}.", "Die Eigenfrequenz eines Pendels hängt nur von ℓ und g ab; sie ändert sich nicht, wenn sich die Motorfrequenz ändert → Aussage III ist {if:s3|wahr|falsch}."],
        },
      }),
      rezSc({ // 4: bir ucu kapalı hava sütunları, f = υ/4L
        v: { LK: { values: [17, 34, 42.5, 68, 85] }, LL: { values: [17, 34, 42.5, 68, 85] }, LM: { values: [17, 34, 42.5, 68, 85] },
          fK: "8500 / LK", fL: "8500 / LL", fM: "8500 / LM", fd: "if(res == 2, fL, fM)" },
        where: ["LK != LL", "LK != LM", "LL != LM"],
        text: T(
          "Bir ucu kapalı, hava sütunu uzunlukları sırasıyla {LK} cm, {LL} cm ve {LM} cm olan K, L ve M tüpleri vardır. Bir tüpün temel (en düşük) doğal frekansı f = υ / (4L) ile verilir; havada ses υ = 340 m/s süratle yayılır. Bu tüplerin ağzına, frekansı {fd} Hz olan bir diyapazon titreştirilerek tutuluyor. Buna göre,",
          "Tubes K, L and M are closed at one end and have air columns {LK} cm, {LL} cm and {LM} cm long. The lowest natural frequency of a tube is f = υ / (4L), and sound travels in air at υ = 340 m/s. A tuning fork of frequency {fd} Hz is struck and held at the mouth of the tubes.",
          "Die Rohre K, L und M sind an einem Ende geschlossen und haben Luftsäulen von {LK} cm, {LL} cm und {LM} cm Länge. Die tiefste Eigenfrequenz eines Rohres ist f = υ / (4L); Schall breitet sich in Luft mit υ = 340 m/s aus. Eine angeschlagene Stimmgabel der Frequenz {fd} Hz wird an die Rohröffnungen gehalten.",
        ),
        s1: ["K tüpünün temel doğal frekansı, diyapazonun frekansından", "The fundamental natural frequency of tube K is", "Die Grundfrequenz von Rohr K ist", "the frequency of the tuning fork", "die Frequenz der Stimmgabel"],
        s2: ["Diyapazonun sesi en çok", "The sound of the tuning fork is amplified most strongly in tube", "Der Ton der Stimmgabel wird am stärksten verstärkt in Rohr", "tüpünde güçlenir", "", ""],
        s3: rezS3("diyapazonun ses şiddeti", "the loudness of the tuning fork", "die Lautstärke der Stimmgabel"),
        steps: {
          tr: ["Temel frekanslar f = υ / 4L = 340 / (4 · L): f<sub>K</sub> = {=8500/LK:1} Hz, f<sub>L</sub> = {=8500/LL:1} Hz, f<sub>M</sub> = {=8500/LM:1} Hz; diyapazon {fd} Hz.", "K'nin {=8500/LK:1} Hz değeri diyapazonunkinden {if:fK > fd|büyük|küçük} → I. yargı {if:if(s1, fK > fd, fK < fd)|doğru|yanlış}.", "Doğal frekansı diyapazonunkine eşit olan tüp rezonansa girer: {if:res == 2|L|M} tüpü → II. yargı {if:if(s2, res == 2, res == 3)|doğru|yanlış}. (Kısa tüpün frekansı yüksektir; en kısa tüp otomatik olarak seçilmez.)", "Tüpün doğal frekansı hava sütununun uzunluğuna ve sesin süratine bağlıdır; diyapazonun şiddeti değişse de değişmez → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Fundamental frequencies f = υ / 4L = 340 / (4 · L): f<sub>K</sub> = {=8500/LK:1} Hz, f<sub>L</sub> = {=8500/LL:1} Hz, f<sub>M</sub> = {=8500/LM:1} Hz; the tuning fork is {fd} Hz.", "K's {=8500/LK:1} Hz is {if:fK > fd|greater|smaller} than the fork's → statement I is {if:if(s1, fK > fd, fK < fd)|true|false}.", "The tube whose natural frequency equals the fork's resonates: tube {if:res == 2|L|M} → statement II is {if:if(s2, res == 2, res == 3)|true|false}. (A short tube has a high frequency, but the shortest tube is not chosen automatically.)", "A tube's natural frequency depends on the length of the air column and the speed of sound; it does not change with the loudness of the fork → statement III is {if:s3|true|false}."],
          de: ["Grundfrequenzen f = υ / 4L = 340 / (4 · L): f<sub>K</sub> = {=8500/LK:1} Hz, f<sub>L</sub> = {=8500/LL:1} Hz, f<sub>M</sub> = {=8500/LM:1} Hz; die Stimmgabel hat {fd} Hz.", "Die {=8500/LK:1} Hz von K sind {if:fK > fd|größer|kleiner} als die der Gabel → Aussage I ist {if:if(s1, fK > fd, fK < fd)|wahr|falsch}.", "Das Rohr, dessen Eigenfrequenz der der Gabel entspricht, gerät in Resonanz: Rohr {if:res == 2|L|M} → Aussage II ist {if:if(s2, res == 2, res == 3)|wahr|falsch}. (Ein kurzes Rohr hat eine hohe Frequenz, doch das kürzeste wird nicht automatisch gewählt.)", "Die Eigenfrequenz eines Rohres hängt von der Länge der Luftsäule und der Schallgeschwindigkeit ab; sie ändert sich nicht mit der Lautstärke der Gabel → Aussage III ist {if:s3|wahr|falsch}."],
        },
      }),
      rezSc({ // 5: yay–kütle sistemleri, T = 2π√(m/k)
        v: { mK: { values: [1, 4, 16, 25] }, mL: { values: [1, 4, 16, 25] }, mM: { values: [1, 4, 16, 25] },
          fK: "1 / (2 * sqrt(mK))", fL: "1 / (2 * sqrt(mL))", fM: "1 / (2 * sqrt(mM))", Td: "2 * sqrt(if(res == 2, mL, mM))", fd: "1 / Td" },
        where: ["mK != mL", "mK != mM", "mL != mM"],
        text: T(
          "Yay sabiti 9 N/m olan özdeş üç yayın ucuna, sırasıyla {mK} kg, {mL} kg ve {mM} kg kütleli K, L ve M cisimleri asılmıştır. Yayların üst uçları ortak bir çubuğa bağlıdır ve çubuk bir motorla {Td} s periyotla düşey yönde titreştirilmektedir. (Yay–kütle sisteminin periyodu T = 2π√(m/k); π = 3 alınız.) Buna göre,",
          "Three identical springs with spring constant 9 N/m carry masses K, L and M of {mK} kg, {mL} kg and {mM} kg respectively. The upper ends of the springs are attached to a common rod, which a motor shakes vertically with period {Td} s. (The period of a spring–mass system is T = 2π√(m/k); take π = 3.)",
          "Drei gleiche Federn mit der Federkonstante 9 N/m tragen die Körper K, L und M mit {mK} kg, {mL} kg bzw. {mM} kg. Die oberen Federenden sind an einer gemeinsamen Stange befestigt, die ein Motor senkrecht mit der Periode {Td} s schüttelt. (Die Periode eines Feder-Masse-Systems ist T = 2π√(m/k); nimm π = 3.)",
        ),
        s1: ["K sisteminin doğal frekansı, motorun frekansından", "The natural frequency of system K is", "Die Eigenfrequenz von System K ist", "the motor frequency", "die Motorfrequenz"],
        s2: ["En büyük genlikle", "The system that oscillates with the largest amplitude is", "Mit der größten Amplitude schwingt System", "sistemi salınır", "", ""],
        s3: rezS3("motorun titreşim genliği", "the vibration amplitude of the motor", "die Schwingungsamplitude des Motors"),
        steps: {
          tr: ["Doğal periyotlar T = 2π√(m/k) = 6√(m/9) = 2√m: T<sub>K</sub> = {=2*sqrt(mK):1} s, T<sub>L</sub> = {=2*sqrt(mL):1} s, T<sub>M</sub> = {=2*sqrt(mM):1} s; motorun periyodu {Td} s.", "K'nin periyodu motorunkinden {if:fK > fd|küçük|büyük}; periyodu küçük olanın frekansı büyüktür → K'nin doğal frekansı {if:fK > fd|büyük|küçük} → I. yargı {if:if(s1, fK > fd, fK < fd)|doğru|yanlış}.", "Doğal periyodu motorunkine eşit olan sistem rezonansa girer: {if:res == 2|L|M} sistemi → II. yargı {if:if(s2, res == 2, res == 3)|doğru|yanlış}.", "Doğal frekans yalnız m ve k'ye bağlıdır; motorun genliği değişse de değişmez → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Natural periods T = 2π√(m/k) = 6√(m/9) = 2√m: T<sub>K</sub> = {=2*sqrt(mK):1} s, T<sub>L</sub> = {=2*sqrt(mL):1} s, T<sub>M</sub> = {=2*sqrt(mM):1} s; the motor's period is {Td} s.", "K's period is {if:fK > fd|smaller|greater} than the motor's; a smaller period means a greater frequency → K's natural frequency is {if:fK > fd|greater|smaller} → statement I is {if:if(s1, fK > fd, fK < fd)|true|false}.", "The system whose natural period equals the motor's resonates: system {if:res == 2|L|M} → statement II is {if:if(s2, res == 2, res == 3)|true|false}.", "The natural frequency depends only on m and k; it does not change with the motor's amplitude → statement III is {if:s3|true|false}."],
          de: ["Eigenperioden T = 2π√(m/k) = 6√(m/9) = 2√m: T<sub>K</sub> = {=2*sqrt(mK):1} s, T<sub>L</sub> = {=2*sqrt(mL):1} s, T<sub>M</sub> = {=2*sqrt(mM):1} s; die Periode des Motors beträgt {Td} s.", "Die Periode von K ist {if:fK > fd|kleiner|größer} als die des Motors; kleinere Periode heißt größere Frequenz → die Eigenfrequenz von K ist {if:fK > fd|größer|kleiner} → Aussage I ist {if:if(s1, fK > fd, fK < fd)|wahr|falsch}.", "Das System, dessen Eigenperiode der des Motors entspricht, gerät in Resonanz: System {if:res == 2|L|M} → Aussage II ist {if:if(s2, res == 2, res == 3)|wahr|falsch}.", "Die Eigenfrequenz hängt nur von m und k ab; sie ändert sich nicht mit der Amplitude des Motors → Aussage III ist {if:s3|wahr|falsch}."],
        },
      }),
    ],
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
    scenarios: [
      {}, // 1: iplerde dalga (F, μ, f)
      { // 2: farklı ortamlarda ses
        vars: {
          vK: { values: [340] }, vL: { values: [1500] }, vM: { values: [5000] },
          fK: { values: [250, 500, 1000, 2000, 4000] }, fL: { values: [250, 500, 1000, 2000, 4000] }, fM: { values: [250, 500, 1000, 2000, 4000] },
        },
        where: ["abs(vK / fK - vL / fL) > 0.03 * vK / fK", "abs(vK / fK - vM / fM) > 0.03 * vK / fK", "abs(vL / fL - vM / fM) > 0.03 * vL / fL"],
        items: { K: "vK / fK", L: "vL / fL", M: "vM / fM" },
        lures: [{ K: "vK", L: "vL", M: "vM" }, { K: "fK", L: "fL", M: "fM" }],
        symbol: "λ",
        text: T(
          "K, L ve M hoparlörleri, sırasıyla havada, suda ve çelik bir çubukta ses dalgası yayıyor; ortamlardaki ses süratleri v ve hoparlörlerin frekansları f tablodaki gibidir. Üç ortamdaki ses dalgalarının dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir?",
          "Sources K, L and M emit sound waves in air, in water and in a steel rod respectively; the speeds of sound v in the media and the source frequencies f are given in the table. How are the wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> of the sound waves in the three media related?",
          "Die Quellen K, L und M senden Schallwellen in Luft, in Wasser bzw. in einem Stahlstab aus; die Schallgeschwindigkeiten v in den Medien und die Quellenfrequenzen f stehen in der Tabelle. Wie verhalten sich die Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub> der Schallwellen in den drei Medien?",
        ),
        figure: (v, f) => {
          const s = f.svg(310, 120), med = (x) => f.t(x === 340 ? { tr: "hava", en: "air", de: "Luft" } : x === 1500 ? { tr: "su", en: "water", de: "Wasser" } : { tr: "çelik", en: "steel", de: "Stahl" });
          s.add(f.table(10, 8, [100, 62, 62, 62], 26, [[f.t({ tr: "Kaynak", en: "Source", de: "Quelle" }), "K", "L", "M"],
            [f.t({ tr: "Ortam", en: "Medium", de: "Medium" }), med(v.vK), med(v.vL), med(v.vM)], ["v (m/s)", f.$("vK"), f.$("vL"), f.$("vM")], ["f (Hz)", f.$("fK"), f.$("fL"), f.$("fM")]]));
          return s;
        },
        steps: {
          tr: ["Ses dalgasında da λ = v / f: λ<sub>K</sub> = {vK} / {fK} = {=vK/fK:3} m, λ<sub>L</sub> = {vL} / {fL} = {=vL/fL:3} m, λ<sub>M</sub> = {vM} / {fM} = {=vM/fM:3} m.", "Değerler karşılaştırılarak sıralama yapılır. (Sık hatalar: yalnız süratlere bakmak; yalnız frekansa bakıp yüksek frekanslı sesin dalga boyunu büyük sanmak.)"],
          en: ["For sound too, λ = v / f: λ<sub>K</sub> = {vK} / {fK} = {=vK/fK:3} m, λ<sub>L</sub> = {vL} / {fL} = {=vL/fL:3} m, λ<sub>M</sub> = {vM} / {fM} = {=vM/fM:3} m.", "Compare the values to get the order. (Common mistakes: looking only at the speeds; looking only at the frequency and thinking higher frequency means longer wavelength.)"],
          de: ["Auch für Schall gilt λ = v / f: λ<sub>K</sub> = {vK} / {fK} = {=vK/fK:3} m, λ<sub>L</sub> = {vL} / {fL} = {=vL/fL:3} m, λ<sub>M</sub> = {vM} / {fM} = {=vM/fM:3} m.", "Durch Vergleich der Werte ergibt sich die Reihenfolge. (Häufige Fehler: nur die Geschwindigkeiten vergleichen; nur auf die Frequenz schauen und höhere Frequenz mit größerer Wellenlänge verwechseln.)"],
        },
      },
      { // 3: elektromanyetik dalgalar, λ = c / f
        vars: { fK: { values: [1, 100, 900, 2400, 5000] }, fL: { values: [1, 100, 900, 2400, 5000] }, fM: { values: [1, 100, 900, 2400, 5000] } },
        where: ["fK != fL", "fK != fM", "fL != fM"],
        items: { K: "300 / fK", L: "300 / fL", M: "300 / fM" },
        lures: [{ K: "fK", L: "fL", M: "fM" }],
        symbol: "λ",
        text: T(
          "Bir şehirde K, L ve M vericileri, boşlukta ve havada aynı süratle (3 · 10⁸ m/s) ilerleyen elektromanyetik dalgalar yayıyor. Vericilerin frekansları tablodaki gibidir. Dalgaların dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir?",
          "Transmitters K, L and M in a city emit electromagnetic waves that all travel at the same speed (3 · 10⁸ m/s) in vacuum and air. The frequencies of the transmitters are given in the table. How are the wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> of the waves related?",
          "Die Sender K, L und M einer Stadt senden elektromagnetische Wellen aus, die sich in Vakuum und Luft alle mit derselben Geschwindigkeit (3 · 10⁸ m/s) ausbreiten. Die Frequenzen der Sender stehen in der Tabelle. Wie verhalten sich die Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub> der Wellen?",
        ),
        figure: (v, f) => {
          const s = f.svg(310, 100), nm = (x) => f.t(x === 1 ? { tr: "AM radyo", en: "AM radio", de: "AM-Radio" } : x === 100 ? { tr: "FM radyo", en: "FM radio", de: "UKW-Radio" } : x === 900 ? { tr: "cep tel.", en: "mobile", de: "Handy" } : x === 2400 ? { tr: "Wi-Fi", en: "Wi-Fi", de: "WLAN" } : { tr: "Wi-Fi 5", en: "Wi-Fi 5", de: "WLAN 5" });
          s.add(f.table(10, 8, [100, 62, 62, 62], 26, [[f.t({ tr: "Verici", en: "Transmitter", de: "Sender" }), "K", "L", "M"],
            [f.t({ tr: "Tür", en: "Type", de: "Art" }), nm(v.fK), nm(v.fL), nm(v.fM)], ["f (MHz)", f.$("fK"), f.$("fL"), f.$("fM")]]));
          return s;
        },
        steps: {
          tr: ["Dalga sürati hepsinde c = 3 · 10⁸ m/s'dir; λ = c / f. f MHz olduğundan λ(m) = 300 / f(MHz): λ<sub>K</sub> = {=300/fK:3} m, λ<sub>L</sub> = {=300/fL:3} m, λ<sub>M</sub> = {=300/fM:3} m.", "Sürat aynı olduğundan frekansı büyük olanın dalga boyu küçüktür; sıralama ters olur. (Sık hata: frekansı büyük olanın dalga boyunu da büyük sanmak.)"],
          en: ["All waves travel at c = 3 · 10⁸ m/s; λ = c / f. With f in MHz, λ(m) = 300 / f(MHz): λ<sub>K</sub> = {=300/fK:3} m, λ<sub>L</sub> = {=300/fL:3} m, λ<sub>M</sub> = {=300/fM:3} m.", "With equal speeds the wave of higher frequency has the shorter wavelength; the order is reversed. (Common mistake: thinking the higher frequency also has the longer wavelength.)"],
          de: ["Alle Wellen laufen mit c = 3 · 10⁸ m/s; λ = c / f. Mit f in MHz gilt λ(m) = 300 / f(MHz): λ<sub>K</sub> = {=300/fK:3} m, λ<sub>L</sub> = {=300/fL:3} m, λ<sub>M</sub> = {=300/fM:3} m.", "Bei gleicher Geschwindigkeit hat die Welle höherer Frequenz die kleinere Wellenlänge; die Reihenfolge kehrt sich um. (Häufiger Fehler: höhere Frequenz mit größerer Wellenlänge verwechseln.)"],
        },
      },
      { // 4: sığ su dalgası, v = √(g h)
        vars: { hK: { values: [0.1, 0.4, 0.9, 1.6, 2.5] }, hL: { values: [0.1, 0.4, 0.9, 1.6, 2.5] }, hM: { values: [0.1, 0.4, 0.9, 1.6, 2.5] },
          fK: { values: [1, 2, 2.5, 4, 5] }, fL: { values: [1, 2, 2.5, 4, 5] }, fM: { values: [1, 2, 2.5, 4, 5] } },
        where: ["abs(sqrt(hK) / fK - sqrt(hL) / fL) > 0.03 * sqrt(hK) / fK", "abs(sqrt(hK) / fK - sqrt(hM) / fM) > 0.03 * sqrt(hK) / fK", "abs(sqrt(hL) / fL - sqrt(hM) / fM) > 0.03 * sqrt(hL) / fL"],
        items: { K: "sqrt(10 * hK) / fK", L: "sqrt(10 * hL) / fL", M: "sqrt(10 * hM) / fM" },
        lures: [{ K: "hK", L: "hL", M: "hM" }, { K: "fK", L: "fL", M: "fM" }],
        symbol: "λ",
        text: T(
          "Bir plajın yakınındaki K, L ve M koylarında su derinlikleri h ve dalgaları üreten rüzgârın dalga frekansları f tablodaki gibidir. Derinliği dalga boyuna göre küçük olan sığ suda dalga sürati v = √(g h) bağıntısıyla bulunur (g = 10 m/s²). Koylardaki dalgaların dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir?",
          "In bays K, L and M near a beach the water depths h and the wave frequencies f are given in the table. In shallow water, where the depth is small compared with the wavelength, the wave speed is v = √(g h) (g = 10 m/s²). How are the wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> of the waves in the bays related?",
          "In den Buchten K, L und M nahe einem Strand stehen die Wassertiefen h und die Wellenfrequenzen f in der Tabelle. In flachem Wasser, wo die Tiefe gegenüber der Wellenlänge klein ist, gilt für die Wellengeschwindigkeit v = √(g h) (g = 10 m/s²). Wie verhalten sich die Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub> der Wellen in den Buchten?",
        ),
        figure: (v, f) => {
          const s = f.svg(310, 100);
          s.add(f.table(10, 8, [100, 62, 62, 62], 26, [[f.t({ tr: "Koy", en: "Bay", de: "Bucht" }), "K", "L", "M"], ["h (m)", f.$("hK"), f.$("hL"), f.$("hM")], ["f (Hz)", f.$("fK"), f.$("fL"), f.$("fM")]]));
          return s;
        },
        steps: {
          tr: ["Sığ su süratleri v = √(g h): v<sub>K</sub> = √(10 · {hK}) = {=sqrt(10*hK):2} m/s, v<sub>L</sub> = √(10 · {hL}) = {=sqrt(10*hL):2} m/s, v<sub>M</sub> = √(10 · {hM}) = {=sqrt(10*hM):2} m/s.", "λ = v / f: λ<sub>K</sub> = {=sqrt(10*hK)/fK:3} m, λ<sub>L</sub> = {=sqrt(10*hL)/fL:3} m, λ<sub>M</sub> = {=sqrt(10*hM)/fM:3} m.", "Değerler karşılaştırılarak sıralama yapılır. (Sık hatalar: yalnız derinliğe bakmak; yalnız frekansa bakmak; v'yi h ile orantılı sanmak — v, √h ile orantılıdır.)"],
          en: ["Shallow-water speeds v = √(g h): v<sub>K</sub> = √(10 · {hK}) = {=sqrt(10*hK):2} m/s, v<sub>L</sub> = √(10 · {hL}) = {=sqrt(10*hL):2} m/s, v<sub>M</sub> = √(10 · {hM}) = {=sqrt(10*hM):2} m/s.", "λ = v / f: λ<sub>K</sub> = {=sqrt(10*hK)/fK:3} m, λ<sub>L</sub> = {=sqrt(10*hL)/fL:3} m, λ<sub>M</sub> = {=sqrt(10*hM)/fM:3} m.", "Compare the values to get the order. (Common mistakes: looking only at the depth; looking only at the frequency; taking v proportional to h — v is proportional to √h.)"],
          de: ["Flachwassergeschwindigkeiten v = √(g h): v<sub>K</sub> = √(10 · {hK}) = {=sqrt(10*hK):2} m/s, v<sub>L</sub> = √(10 · {hL}) = {=sqrt(10*hL):2} m/s, v<sub>M</sub> = √(10 · {hM}) = {=sqrt(10*hM):2} m/s.", "λ = v / f: λ<sub>K</sub> = {=sqrt(10*hK)/fK:3} m, λ<sub>L</sub> = {=sqrt(10*hL)/fL:3} m, λ<sub>M</sub> = {=sqrt(10*hM)/fM:3} m.", "Durch Vergleich der Werte ergibt sich die Reihenfolge. (Häufige Fehler: nur die Tiefe betrachten; nur die Frequenz betrachten; v proportional zu h annehmen — v ist proportional zu √h.)"],
        },
      },
      { // 5: gitar telleri, temel mod λ = 2L (gerilmeden bağımsız)
        vars: { LK: { values: [32, 40, 50, 64, 65] }, LL: { values: [32, 40, 50, 64, 65] }, LM: { values: [32, 40, 50, 64, 65] },
          FK: { values: [40, 60, 80, 100] }, FL: { values: [40, 60, 80, 100] }, FM: { values: [40, 60, 80, 100] },
          mK: { values: [0.5, 1, 2, 4] }, mL: { values: [0.5, 1, 2, 4] }, mM: { values: [0.5, 1, 2, 4] } },
        where: ["LK != LL", "LK != LM", "LL != LM"],
        items: { K: "2 * LK", L: "2 * LL", M: "2 * LM" },
        lures: [{ K: "sqrt(FK / (mK / 1000))", L: "sqrt(FL / (mL / 1000))", M: "sqrt(FM / (mM / 1000))" }, { K: "sqrt(FK / (mK / 1000)) / (2 * LK / 100)", L: "sqrt(FL / (mL / 1000)) / (2 * LL / 100)", M: "sqrt(FM / (mM / 1000)) / (2 * LM / 100)" }],
        symbol: "λ",
        text: T(
          "Bir gitarın K, L ve M telleri iki ucundan sabitlenmiştir; tellerin boyları L, gerilme kuvvetleri F ve birim uzunluklarının kütleleri μ tablodaki gibidir. Her tel, temel modunda (tek bir yay biçiminde, uçlarda düğüm olacak biçimde) titreşiyor. Tellerde oluşan duran dalgaların dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir?",
          "The strings K, L and M of a guitar are fixed at both ends; their lengths L, tensions F and masses per unit length μ are given in the table. Each string vibrates in its fundamental mode (a single loop with a node at each end). How are the wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> of the standing waves on the strings related?",
          "Die Saiten K, L und M einer Gitarre sind an beiden Enden befestigt; Längen L, Spannkräfte F und Massen pro Längeneinheit μ stehen in der Tabelle. Jede Saite schwingt in ihrer Grundschwingung (eine einzige Schleife mit einem Knoten an jedem Ende). Wie verhalten sich die Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub> der stehenden Wellen auf den Saiten?",
        ),
        figure: (v, f) => {
          const s = f.svg(310, 120);
          s.add(f.table(10, 8, [100, 62, 62, 62], 26, [[f.t({ tr: "Tel", en: "String", de: "Saite" }), "K", "L", "M"], ["L (cm)", f.$("LK"), f.$("LL"), f.$("LM")], ["F (N)", f.$("FK"), f.$("FL"), f.$("FM")], ["μ (g/m)", f.$("mK"), f.$("mL"), f.$("mM")]]));
          return s;
        },
        steps: {
          tr: ["Temel modda tel boyunca yarım dalga boyu sığar (uçlarda düğüm, ortada tek karın): L = λ / 2 → λ = 2L.", "λ<sub>K</sub> = 2 · {LK} = {=2*LK} cm, λ<sub>L</sub> = {=2*LL} cm, λ<sub>M</sub> = {=2*LM} cm. Dalga boyu yalnız telin boyuna bağlıdır; F ve μ dalga süratini ve frekansı belirler, λ'yı değil.", "Sıralama boylara göre yapılır. (Sık hatalar: dalga süratine bakıp √(F/μ)'yu sıralamak; frekansa göre sıralamak.)"],
          en: ["In the fundamental mode half a wavelength fits along the string (a node at each end, one antinode): L = λ / 2 → λ = 2L.", "λ<sub>K</sub> = 2 · {LK} = {=2*LK} cm, λ<sub>L</sub> = {=2*LL} cm, λ<sub>M</sub> = {=2*LM} cm. The wavelength depends only on the length of the string; F and μ set the wave speed and the frequency, not λ.", "The order follows the lengths. (Common mistakes: ordering by the wave speed √(F/μ); ordering by frequency.)"],
          de: ["In der Grundschwingung passt eine halbe Wellenlänge auf die Saite (Knoten an beiden Enden, ein Bauch): L = λ / 2 → λ = 2L.", "λ<sub>K</sub> = 2 · {LK} = {=2*LK} cm, λ<sub>L</sub> = {=2*LL} cm, λ<sub>M</sub> = {=2*LM} cm. Die Wellenlänge hängt nur von der Saitenlänge ab; F und μ bestimmen Geschwindigkeit und Frequenz, nicht λ.", "Die Reihenfolge ergibt sich aus den Längen. (Häufige Fehler: nach der Wellengeschwindigkeit √(F/μ) ordnen; nach der Frequenz ordnen.)"],
        },
      },
    ],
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
    scenarios: [
      {}, // 1: araştırma gemisi
      sonarSc({ // 2: tıbbi ultrason, doku → hava
        vA: 1540, vB: 340, ff: 1e6, fu: "MHz", fvals: [2, 3, 5], tf: 1e-6, tu: "μs", tvals: { min: 20, max: 160, step: 10 }, df: 100, du: "cm", lf: 1000, lu: "mm",
        ctx: T(
          "Bir radyoloji uzmanı, karaciğerdeki bir kistin derinliğini ölçmek için ultrason probundan dokuya doğru frekansı {fk} MHz olan ses dalgaları gönderiyor. Dalgalar kistin yüzeyinden yansıyıp geri dönüyor ve cihaz yankıyı ses gönderildikten {t} μs sonra algılıyor. (Sesin yumuşak dokudaki sürati 1540 m/s, havadaki sürati 340 m/s'dir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "To measure the depth of a cyst in the liver, a radiologist sends sound waves of frequency {fk} MHz from an ultrasound probe into the tissue. The waves reflect from the surface of the cyst and return, and the device detects the echo {t} μs after the sound was sent. (The speed of sound in soft tissue is 1540 m/s and in air 340 m/s.) Answer the following questions.",
          "Um die Tiefe einer Zyste in der Leber zu messen, sendet ein Radiologe mit einem Ultraschallkopf Schallwellen der Frequenz {fk} MHz ins Gewebe. Die Wellen werden an der Zystenoberfläche reflektiert, und das Gerät empfängt das Echo {t} μs nach dem Aussenden. (Die Schallgeschwindigkeit beträgt in Weichgewebe 1540 m/s und in Luft 340 m/s.) Beantworte die folgenden Fragen."),
        q0: T("Kist probdan kaç cm derindedir?", "How deep, in cm, is the cyst below the probe?", "Wie tief (in cm) liegt die Zyste unter dem Schallkopf?"),
        q1: T("Ses dalgalarının dokudaki dalga boyu kaç mm'dir?", "What is the wavelength of the sound waves in the tissue, in mm?", "Wie groß ist die Wellenlänge der Schallwellen im Gewebe in mm?"),
        q2: T("Ses dalgalarının periyodu kaç mikrosaniyedir (μs)?", "What is the period of the sound waves, in microseconds (μs)?", "Wie groß ist die Periodendauer der Schallwellen in Mikrosekunden (μs)?"),
        q3: T("Aynı ses dalgası dokudan havaya geçseydi dalga boyu nasıl değişirdi?", "If the same sound wave passed from tissue into air, how would its wavelength change?", "Wie würde sich die Wellenlänge ändern, wenn dieselbe Schallwelle vom Gewebe in die Luft überginge?"),
        q4: T("Aynı ses dalgası dokudan havaya geçseydi frekansı nasıl değişirdi?", "If the same sound wave passed from tissue into air, how would its frequency change?", "Wie würde sich die Frequenz ändern, wenn dieselbe Schallwelle vom Gewebe in die Luft überginge?"),
        q5: T("Ses dalgası dokudan havaya geçerken frekansının neden değişmediğini, süratinin ve dalga boyunun neden değiştiğini açıklayınız.", "Explain why the frequency of the sound wave does not change when it passes from tissue into air, and why its speed and wavelength change.", "Erkläre, warum sich die Frequenz der Schallwelle beim Übergang vom Gewebe in die Luft nicht ändert und warum sich Geschwindigkeit und Wellenlänge ändern."),
        nameA: T("dokuda", "tissue", "Gewebe"), nameAL: ["dokuda", "in tissue", "im Gewebe"], nameB: T("havada", "air", "Luft"),
      }),
      sonarSc({ // 3: yarasa, hava → su
        vA: 340, vB: 1500, ff: 1e3, fu: "kHz", fvals: [20, 25, 40, 50], tf: 1e-3, tu: "ms", tvals: { min: 4, max: 60, step: 2 }, df: 100, du: "cm", lf: 100, lu: "cm", exp: true,
        ctx: T(
          "Bir yarasa, karanlıkta önündeki duvara olan uzaklığını bulmak için frekansı {fk} kHz olan ultrases dalgaları gönderiyor. Dalgalar duvardan yansıyıp geri dönüyor ve yarasa yankıyı ses gönderildikten {t} ms sonra algılıyor. (Sesin havadaki sürati 340 m/s, sudaki sürati 1500 m/s'dir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "To find its distance to the wall ahead in the dark, a bat sends ultrasound waves of frequency {fk} kHz. The waves reflect from the wall and return, and the bat detects the echo {t} ms after the sound was sent. (The speed of sound in air is 340 m/s and in water 1500 m/s.) Answer the following questions.",
          "Um im Dunkeln den Abstand zur Wand vor sich zu bestimmen, sendet eine Fledermaus Ultraschallwellen der Frequenz {fk} kHz aus. Die Wellen werden an der Wand reflektiert, und die Fledermaus nimmt das Echo {t} ms nach dem Aussenden wahr. (Die Schallgeschwindigkeit beträgt in Luft 340 m/s und in Wasser 1500 m/s.) Beantworte die folgenden Fragen."),
        q0: T("Duvar yarasadan kaç cm uzaktadır?", "How far, in cm, is the wall from the bat?", "Wie weit (in cm) ist die Wand von der Fledermaus entfernt?"),
        q1: T("Ultrases dalgalarının havadaki dalga boyu kaç cm'dir?", "What is the wavelength of the ultrasound waves in air, in cm?", "Wie groß ist die Wellenlänge der Ultraschallwellen in Luft in cm?"),
        q2: T("Ultrases dalgalarının periyodu kaç mikrosaniyedir (μs)?", "What is the period of the ultrasound waves, in microseconds (μs)?", "Wie groß ist die Periodendauer der Ultraschallwellen in Mikrosekunden (μs)?"),
        q3: T("Aynı ses dalgası havadan suya geçseydi dalga boyu nasıl değişirdi?", "If the same sound wave passed from air into water, how would its wavelength change?", "Wie würde sich die Wellenlänge ändern, wenn dieselbe Schallwelle von der Luft ins Wasser überginge?"),
        q4: T("Aynı ses dalgası havadan suya geçseydi frekansı nasıl değişirdi?", "If the same sound wave passed from air into water, how would its frequency change?", "Wie würde sich die Frequenz ändern, wenn dieselbe Schallwelle von der Luft ins Wasser überginge?"),
        q5: T("Ses dalgası havadan suya geçerken frekansının neden değişmediğini, süratinin ve dalga boyunun neden değiştiğini açıklayınız.", "Explain why the frequency of the sound wave does not change when it passes from air into water, and why its speed and wavelength change.", "Erkläre, warum sich die Frequenz der Schallwelle beim Übergang von der Luft ins Wasser nicht ändert und warum sich Geschwindigkeit und Wellenlänge ändern."),
        nameA: T("havada", "air", "Luft"), nameAL: ["havada", "in air", "in Luft"], nameB: T("suda", "water", "Wasser"),
      }),
      sonarSc({ // 4: çelikte ultrasonik kusur taraması, çelik → su
        vA: 5000, vB: 1500, ff: 1e6, fu: "MHz", fvals: [2, 2.5, 4, 5], tf: 1e-6, tu: "μs", tvals: { min: 10, max: 120, step: 10 }, df: 100, du: "cm", lf: 1000, lu: "mm",
        ctx: T(
          "Bir demiryolu bakım ekibi, bir rayın içindeki çatlağın derinliğini bulmak için ultrasonik probdan çeliğe doğru frekansı {fk} MHz olan ses dalgaları gönderiyor. Dalgalar çatlaktan yansıyıp geri dönüyor ve cihaz yankıyı ses gönderildikten {t} μs sonra algılıyor. (Sesin çelikteki sürati 5000 m/s, sudaki sürati 1500 m/s'dir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "To find the depth of a crack inside a rail, a railway maintenance crew sends sound waves of frequency {fk} MHz from an ultrasonic probe into the steel. The waves reflect from the crack and return, and the device detects the echo {t} μs after the sound was sent. (The speed of sound in steel is 5000 m/s and in water 1500 m/s.) Answer the following questions.",
          "Um die Tiefe eines Risses im Inneren einer Schiene zu finden, sendet ein Instandhaltungstrupp mit einem Ultraschallkopf Schallwellen der Frequenz {fk} MHz in den Stahl. Die Wellen werden am Riss reflektiert, und das Gerät empfängt das Echo {t} μs nach dem Aussenden. (Die Schallgeschwindigkeit beträgt in Stahl 5000 m/s und in Wasser 1500 m/s.) Beantworte die folgenden Fragen."),
        q0: T("Çatlak raydaki prob yüzeyinden kaç cm derindedir?", "How deep, in cm, is the crack below the probe surface?", "Wie tief (in cm) liegt der Riss unter der Sondenfläche?"),
        q1: T("Ses dalgalarının çelikteki dalga boyu kaç mm'dir?", "What is the wavelength of the sound waves in the steel, in mm?", "Wie groß ist die Wellenlänge der Schallwellen im Stahl in mm?"),
        q2: T("Ses dalgalarının periyodu kaç mikrosaniyedir (μs)?", "What is the period of the sound waves, in microseconds (μs)?", "Wie groß ist die Periodendauer der Schallwellen in Mikrosekunden (μs)?"),
        q3: T("Aynı ses dalgası çelikten suya geçseydi dalga boyu nasıl değişirdi?", "If the same sound wave passed from steel into water, how would its wavelength change?", "Wie würde sich die Wellenlänge ändern, wenn dieselbe Schallwelle vom Stahl ins Wasser überginge?"),
        q4: T("Aynı ses dalgası çelikten suya geçseydi frekansı nasıl değişirdi?", "If the same sound wave passed from steel into water, how would its frequency change?", "Wie würde sich die Frequenz ändern, wenn dieselbe Schallwelle vom Stahl ins Wasser überginge?"),
        q5: T("Ses dalgası çelikten suya geçerken frekansının neden değişmediğini, süratinin ve dalga boyunun neden değiştiğini açıklayınız.", "Explain why the frequency of the sound wave does not change when it passes from steel into water, and why its speed and wavelength change.", "Erkläre, warum sich die Frequenz der Schallwelle beim Übergang vom Stahl ins Wasser nicht ändert und warum sich Geschwindigkeit und Wellenlänge ändern."),
        nameA: T("çelikte", "steel", "Stahl"), nameAL: ["çelikte", "in steel", "im Stahl"], nameB: T("suda", "water", "Wasser"),
      }),
      sonarSc({ // 5: buzul kalınlığı, buz → hava
        vA: 3200, vB: 340, ff: 1e3, fu: "kHz", fvals: [20, 25, 40, 50], tf: 1e-3, tu: "ms", tvals: { min: 5, max: 90, step: 5 }, df: 1, du: "m", lf: 100, lu: "cm",
        ctx: T(
          "Bir glasiyolog, bir buzulun kalınlığını ölçmek için buz yüzeyine yerleştirdiği vericiden buza doğru frekansı {fk} kHz olan ses dalgaları gönderiyor. Dalgalar buzulun altındaki kayadan yansıyıp geri dönüyor ve alıcı yankıyı ses gönderildikten {t} ms sonra algılıyor. (Sesin buzdaki sürati 3200 m/s, havadaki sürati 340 m/s'dir.) Buna göre aşağıdaki soruları cevaplayınız.",
          "To measure the thickness of a glacier, a glaciologist sends sound waves of frequency {fk} kHz into the ice from a transmitter placed on the ice surface. The waves reflect from the rock beneath the glacier and return, and the receiver detects the echo {t} ms after the sound was sent. (The speed of sound in ice is 3200 m/s and in air 340 m/s.) Answer the following questions.",
          "Um die Dicke eines Gletschers zu messen, sendet ein Glaziologe von einem auf der Eisoberfläche stehenden Sender Schallwellen der Frequenz {fk} kHz ins Eis. Die Wellen werden am Fels unter dem Gletscher reflektiert, und der Empfänger registriert das Echo {t} ms nach dem Aussenden. (Die Schallgeschwindigkeit beträgt in Eis 3200 m/s und in Luft 340 m/s.) Beantworte die folgenden Fragen."),
        q0: T("Buzulun kalınlığı kaç m'dir?", "How thick, in m, is the glacier?", "Wie dick (in m) ist der Gletscher?"),
        q1: T("Ses dalgalarının buzdaki dalga boyu kaç cm'dir?", "What is the wavelength of the sound waves in the ice, in cm?", "Wie groß ist die Wellenlänge der Schallwellen im Eis in cm?"),
        q2: T("Ses dalgalarının periyodu kaç mikrosaniyedir (μs)?", "What is the period of the sound waves, in microseconds (μs)?", "Wie groß ist die Periodendauer der Schallwellen in Mikrosekunden (μs)?"),
        q3: T("Aynı ses dalgası buzdan havaya geçseydi dalga boyu nasıl değişirdi?", "If the same sound wave passed from ice into air, how would its wavelength change?", "Wie würde sich die Wellenlänge ändern, wenn dieselbe Schallwelle vom Eis in die Luft überginge?"),
        q4: T("Aynı ses dalgası buzdan havaya geçseydi frekansı nasıl değişirdi?", "If the same sound wave passed from ice into air, how would its frequency change?", "Wie würde sich die Frequenz ändern, wenn dieselbe Schallwelle vom Eis in die Luft überginge?"),
        q5: T("Ses dalgası buzdan havaya geçerken frekansının neden değişmediğini, süratinin ve dalga boyunun neden değiştiğini açıklayınız.", "Explain why the frequency of the sound wave does not change when it passes from ice into air, and why its speed and wavelength change.", "Erkläre, warum sich die Frequenz der Schallwelle beim Übergang vom Eis in die Luft nicht ändert und warum sich Geschwindigkeit und Wellenlänge ändern."),
        nameA: T("buzda", "ice", "Eis"), nameAL: ["buzda", "in ice", "im Eis"], nameB: T("havada", "air", "Luft"),
      }),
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
