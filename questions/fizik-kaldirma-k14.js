// FİZİK · kaldırma kuvveti (Maarif 9) — K14 parti 14, aile-17 (2026-12-07): 3 kolay + 3 zor test kalıbı.
//   kolay: taşan sıvı (Arşimet), dinamometre farkından hacim, kaldırma kuvvetinin neye bağlı olduğu (derinlik/sıvı/hacim/g)
//   zor:   içi boş cisim (boşluk hacmi), serbest bırakılan cismin ivmesi, dinamometre–derinlik grafiği
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-kaldirma-k14.js) yeniden hesaplar. g = 10 N/kg; su 1 g/cm³.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tab = (sat) => (i) => "pick(p, " + sat.map((r) => r[i]).join(", ") + ")";

  // ---------- 1) fiz9-kaldirma-tasan-sivi-kutlesi (kolay): taşırma kabı; batan cisim kendi hacmi kadar, yüzen cisim kendi kütlesi kadar sıvı taşırır ----------
  const tasmaFig = (f, o) => {
    const s = f.svg(340, 172), x = 40, y = 30, w = 100, h = 110, sy = y + h * 0.22;
    s.add(f.tasmaKabi(x, y, w, h, { damla: true, cls: o.cls }), o.yuzen ? f.cisimSekli(90, sy + (o.fr - 0.5) * 28, 58, 28, o.kind) : (o.ip ? f.line(90, 22, 90, 62, "ln") + f.cisimSekli(90, 78, 36, 32, o.kind) : f.cisimSekli(90, 118, 36, 32, o.kind)));
    s.add(f.kapSivi(165, 104, 44, 36, 14, { kind: "tup", cls: o.cls }), f.text(187, 152, FC(f, "taşan sıvı", "overflow", "Überlauf"), { cls: "mut", size: 10 }));
    s.add(f.text(90, 14, o.ad, { cls: "mut" }));
    o.et.forEach((t, i) => s.add(f.text(228, 56 + i * 20, t, { a: "start", halo: true })));
    return s;
  };
  QB.add({
    id: "fiz9-kaldirma-tasan-sivi-kutlesi", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "kaldirma-tasma", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 0, unit: "g",
    scenarios: [
      { // k1 batan taş, alkol: taşan kütle = d·V
        vars: { d: { values: [0.8] }, V: { values: [20, 30, 40, 50, 60, 70, 80, 90] }, m: "2.5 * V" }, unit: "g",
        answer: "d * V", distractors: ["m", "V", "V / d", "m * d"],
        figure: (v, f) => tasmaFig(f, { cls: "liq2", kind: "tas", ad: FC(f, "alkol", "alcohol", "Alkohol"), et: ["V = " + f.n(v.V) + " cm³", "m = " + f.n(v.m) + " g", "d = " + f.n(v.d) + " g/cm³"] }),
        text: X((w) => w("Ağzına kadar özkütlesi {d} g/cm³ olan alkolle dolu bir taşırma kabına, hacmi {V} cm³ ve kütlesi {m} g olan bir taş bırakılıyor; taş dibe batıyor ve taşan alkol bir ölçü kabında toplanıyor. Taşan alkolün kütlesi kaç g'dır?",
          "A stone of volume {V} cm³ and mass {m} g is dropped into an overflow can filled to the brim with alcohol of density {d} g/cm³; the stone sinks and the overflowing alcohol is collected in a measuring cup. What is the mass of the overflowed alcohol, in g?",
          "In eine bis zum Rand mit Alkohol der Dichte {d} g/cm³ gefüllte Überlaufdose wird ein Stein mit {V} cm³ Volumen und {m} g Masse fallen gelassen; er sinkt, und der überlaufende Alkohol wird in einem Messbecher gesammelt. Wie groß ist die Masse des übergelaufenen Alkohols in g?")),
        steps: X((w) => [w("Taş batar; taşan sıvının hacmi taşın hacmine eşittir: {V} cm³.", "The stone sinks, so the volume of overflowed liquid equals the stone's volume: {V} cm³.", "Der Stein sinkt, das übergelaufene Volumen ist gleich dem Steinvolumen: {V} cm³."),
          w("Taşan alkolün kütlesi = d · V = {d} · {V} = {=d*V} g (taşın kütlesi sorunun cevabı değildir).", "Mass of overflow = d · V = {d} · {V} = {=d*V} g (the stone's mass is not the answer).", "Masse des Überlaufs = d · V = {d} · {V} = {=d*V} g (die Masse des Steins ist nicht gefragt).")]) },
      { // k2 yüzen tahta blok, tuzlu su: taşan kütle = cismin kütlesi
        vars: { d: { values: [1.2] }, m: { values: [30, 45, 60, 75, 90, 105, 120] }, V: "m / 0.6" }, unit: "g",
        answer: "m", distractors: ["d * V", "d * m", "m / d", "V"],
        figure: (v, f) => tasmaFig(f, { cls: "liq", kind: "tahta", yuzen: true, fr: v.m / v.V / v.d, ad: FC(f, "tuzlu su", "salt water", "Salzwasser"), et: ["V = " + f.n(v.V) + " cm³", "m = " + f.n(v.m) + " g", "d = " + f.n(v.d) + " g/cm³"] }),
        text: X((w) => w("Ağzına kadar özkütlesi {d} g/cm³ olan tuzlu suyla dolu bir taşırma kabına, kütlesi {m} g ve hacmi {V} cm³ olan bir tahta blok bırakılıyor; blok yüzüyor. Kaptan taşan tuzlu suyun kütlesi kaç g'dır?",
          "A wooden block of mass {m} g and volume {V} cm³ is placed in an overflow can filled to the brim with salt water of density {d} g/cm³; the block floats. What is the mass of the salt water that overflows, in g?",
          "In eine bis zum Rand mit Salzwasser der Dichte {d} g/cm³ gefüllte Überlaufdose wird ein Holzblock der Masse {m} g und des Volumens {V} cm³ gelegt; er schwimmt. Wie groß ist die Masse des übergelaufenen Salzwassers in g?")),
        steps: X((w) => [w("Cisim yüzdüğünden kaldırma kuvveti ağırlığa eşittir: F_k = G.", "The body floats, so the buoyant force equals its weight: F_b = G.", "Der Körper schwimmt, also ist die Auftriebskraft gleich seiner Gewichtskraft: F_A = G."),
          w("Kaldırma kuvveti taşan sıvının ağırlığına eşittir; bu nedenle taşan sıvının kütlesi cismin kütlesine eşittir: {m} g (blok hacminin yalnız bir kısmı batar).", "The buoyant force equals the weight of the displaced liquid, so the mass of the overflow equals the body's mass: {m} g (only part of the block is submerged).", "Die Auftriebskraft ist gleich der Gewichtskraft der verdrängten Flüssigkeit, die Masse des Überlaufs ist also gleich der Masse des Körpers: {m} g (nur ein Teil des Blocks taucht ein).")]) },
      { // k3 batan metal, zeytinyağı: V = m/rc, taşan = d·V
        vars: { d: { values: [0.9] }, m: { values: [150, 300, 450] }, rc: { values: [3, 5] }, V: "m / rc" }, unit: "g",
        answer: "d * m / rc", distractors: ["m", "d * m", "m / rc", "m - d * m / rc"],
        figure: (v, f) => tasmaFig(f, { cls: "liq2", kind: "silindir", ad: FC(f, "zeytinyağı", "olive oil", "Olivenöl"), et: ["m = " + f.n(v.m) + " g", FC(f, "özkütle", "density", "Dichte") + ": " + f.n(v.rc) + " g/cm³", "d = " + f.n(v.d) + " g/cm³"] }),
        text: X((w) => w("Ağzına kadar özkütlesi {d} g/cm³ olan zeytinyağıyla dolu bir taşırma kabına, kütlesi {m} g ve özkütlesi {rc} g/cm³ olan metal bir silindir bırakılıyor ve silindir dibe batıyor. Taşan zeytinyağının kütlesi kaç g'dır?",
          "A metal cylinder of mass {m} g and density {rc} g/cm³ is dropped into an overflow can filled to the brim with olive oil of density {d} g/cm³ and sinks to the bottom. What is the mass of the olive oil that overflows, in g?",
          "In eine bis zum Rand mit Olivenöl der Dichte {d} g/cm³ gefüllte Überlaufdose wird ein Metallzylinder der Masse {m} g und der Dichte {rc} g/cm³ fallen gelassen; er sinkt zu Boden. Wie groß ist die Masse des übergelaufenen Olivenöls in g?")),
        steps: X((w) => [w("Silindirin hacmi V = m/ρ = {m}/{rc} = {V} cm³; batık olduğundan taşan hacim de {V} cm³'tür.", "Volume of the cylinder V = m/ρ = {m}/{rc} = {V} cm³; since it is fully submerged the overflow volume is also {V} cm³.", "Volumen des Zylinders V = m/ρ = {m}/{rc} = {V} cm³; da er ganz eintaucht, ist auch das Überlaufvolumen {V} cm³."),
          w("Taşan yağın kütlesi = d · V = {d} · {V} = {=d*V} g.", "Mass of oil that overflows = d · V = {d} · {V} = {=d*V} g.", "Masse des übergelaufenen Öls = d · V = {d} · {V} = {=d*V} g.")]) },
      { // k4 yüzen kütük, alkol: taşan hacim = m/d
        vars: { d: { values: [0.8] }, m: { values: [40, 60, 80, 100, 120, 160, 200] }, V: "2 * m" }, unit: "cm³",
        answer: "m / d", distractors: ["m", "m * d", "V", "V * d"],
        figure: (v, f) => tasmaFig(f, { cls: "liq2", kind: "kutuk", yuzen: true, fr: v.m / v.V / v.d, ad: FC(f, "alkol", "alcohol", "Alkohol"), et: ["m = " + f.n(v.m) + " g", "V = " + f.n(v.V) + " cm³", "d = " + f.n(v.d) + " g/cm³"] }),
        text: X((w) => w("Ağzına kadar özkütlesi {d} g/cm³ olan alkolle dolu bir taşırma kabına, kütlesi {m} g ve hacmi {V} cm³ olan küçük bir kütük bırakılıyor; kütük yüzüyor. Kaptan taşan alkolün hacmi kaç cm³'tür?",
          "A small log of mass {m} g and volume {V} cm³ is placed in an overflow can filled to the brim with alcohol of density {d} g/cm³; the log floats. What is the volume of the alcohol that overflows, in cm³?",
          "In eine bis zum Rand mit Alkohol der Dichte {d} g/cm³ gefüllte Überlaufdose wird ein kleiner Holzstamm der Masse {m} g und des Volumens {V} cm³ gelegt; er schwimmt. Wie groß ist das Volumen des übergelaufenen Alkohols in cm³?")),
        steps: X((w) => [w("Yüzen cismin ağırlığı taşan sıvının ağırlığına eşittir: taşan alkolün kütlesi {m} g.", "The weight of a floating body equals the weight of the displaced liquid: the overflow has a mass of {m} g.", "Die Gewichtskraft eines schwimmenden Körpers ist gleich der der verdrängten Flüssigkeit: Der Überlauf hat eine Masse von {m} g."),
          w("Taşan hacim = kütle / özkütle = {m} / {d} = {=m/d} cm³ (kütüğün tüm hacmi {V} cm³ batmaz).", "Overflow volume = mass / density = {m} / {d} = {=m/d} cm³ (the log's whole volume of {V} cm³ is not submerged).", "Überlaufvolumen = Masse / Dichte = {m} / {d} = {=m/d} cm³ (nicht das ganze Volumen von {V} cm³ taucht ein).")]) },
      { // k5 batan taş, gliserin: taşan sıvının ağırlığı (N)
        vars: { d: { values: [1.25] }, V: { values: [80, 100, 160, 200, 240, 300, 400] } }, unit: "N", decimals: 2,
        answer: "d * V / 100", distractors: ["V / 100", "d * V / 10", "d * V", "V / 10"],
        figure: (v, f) => tasmaFig(f, { cls: "liq3", kind: "tas", ip: true, ad: FC(f, "gliserin", "glycerine", "Glyzerin"), et: ["V = " + f.n(v.V) + " cm³", "d = " + f.n(v.d) + " g/cm³", "g = 10 N/kg"] }),
        text: X((w) => w("Ağzına kadar özkütlesi {d} g/cm³ olan gliserinle dolu bir taşırma kabına hacmi {V} cm³ olan bir taş, bir ipe bağlanıp tamamen daldırılarak askıda tutuluyor. Taşan gliserinin ağırlığı kaç N'dur? (g = 10 N/kg)",
          "A stone of volume {V} cm³, tied to a string, is held completely immersed and at rest in an overflow can filled to the brim with glycerine of density {d} g/cm³. What is the weight of the glycerine that overflows, in N? (g = 10 N/kg)",
          "Ein Stein mit {V} cm³ Volumen wird an einem Faden hängend vollständig und in Ruhe in eine bis zum Rand mit Glyzerin der Dichte {d} g/cm³ gefüllte Überlaufdose getaucht. Wie groß ist die Gewichtskraft des übergelaufenen Glyzerins in N? (g = 10 N/kg)")),
        steps: X((w) => [w("Taşan gliserinin hacmi taşın hacmine eşittir; kütlesi m = d · V = {d} · {V} = {=d*V} g = {=d*V/1000} kg.", "The overflow volume equals the stone's volume; its mass is m = d · V = {d} · {V} = {=d*V} g = {=d*V/1000} kg.", "Das Überlaufvolumen ist gleich dem Steinvolumen; seine Masse ist m = d · V = {d} · {V} = {=d*V} g = {=d*V/1000} kg."),
          w("Ağırlığı G = m · g = {=d*V/1000} · 10 = {=d*V/100} N (bu aynı zamanda taşın üzerindeki kaldırma kuvvetidir).", "Its weight is G = m · g = {=d*V/1000} · 10 = {=d*V/100} N (this is also the buoyant force on the stone).", "Seine Gewichtskraft ist G = m · g = {=d*V/1000} · 10 = {=d*V/100} N (das ist zugleich die Auftriebskraft auf den Stein).")]) },
    ],
  });

  // ---------- 2) fiz9-kaldirma-dinamometre-hacim (kolay): G − G′ = ρ·V·g → V ----------
  const dinFig = (f, o) => {
    const s = f.svg(340, 180), xl = 62, xr = 252;
    s.add(f.dinamometre(xl, 10, "", {}), f.line(xl, 84, xl, 92), f.cisimSekli(xl, 108, 30, 30, o.kind), f.text(xl, 150, FC(f, "havada", "in air", "in Luft"), { cls: "mut", size: 10 }), f.text(xl + 20, 46, o.G + " N", { a: "start", halo: true }));
    s.add(f.kapSivi(190, 76, 124, 84, 62, { kind: o.kap, cls: o.cls }), f.dinamometre(xr, 10, "", {}), f.line(xr, 84, xr, 112), f.cisimSekli(xr, 126, 30, 30, o.kind), f.text(xr + 20, 46, o.G2 + " N", { a: "start", halo: true }), f.text(xr, 172, o.ad, { cls: "mut", size: 10 }));
    return s;
  };
  const dvars = (rc, rs, Vs) => ({ rc: { values: [rc] }, rs: { values: [rs] }, V: { values: Vs }, G: "rc * V / 100", G2: "rc * V / 100 - rs * V / 100" });
  const dd = { answer: "(G - G2) * 100 / rs", distractors: ["G * 100 / rs", "(G - G2) * 10 / rs", "G2 * 100 / rs", "(G - G2) * 1000 / rs"], unit: "cm³", decimals: 0 };
  const dsteps = X((w) => [
    w("Kaldırma kuvveti dinamometre farkıdır: F_k = G − G′ = {=G} − {=G2} = {=G-G2} N.", "The buoyant force is the difference of the readings: F_b = G − G′ = {=G} − {=G2} = {=G-G2} N.", "Die Auftriebskraft ist die Differenz der Anzeigen: F_A = G − G′ = {=G} − {=G2} = {=G-G2} N."),
    w("F_k = ρ_sıvı · V · g → V = F_k / (ρ_sıvı · g) = {=G-G2} / ({rs} · 10 / 1000) = {=(G-G2)*100/rs} cm³ (ρ g/cm³ → kg/m³ ve V cm³ → m³ çevrilince).", "F_b = ρ_liquid · V · g → V = F_b / (ρ_liquid · g) = {=G-G2} / ({rs} · 10 / 1000) = {=(G-G2)*100/rs} cm³ (after converting g/cm³ and cm³).", "F_A = ρ_Fl · V · g → V = F_A / (ρ_Fl · g) = {=G-G2} / ({rs} · 10 / 1000) = {=(G-G2)*100/rs} cm³ (nach Umrechnung von g/cm³ und cm³).")]);
  // taşırma kabı + taşan sıvı kabı: cisim dinamometrede tamamen batık (okuma bilinmiyor), taşan sıvı ölçü kabında
  const dinTasFig = (f, o) => {
    const s = f.svg(340, 214), x = 40, y = 80, w = 100, h = 110, sy = y + h * 0.22;
    s.add(f.tasmaKabi(x, y, w, h, { damla: true, cls: o.cls }), f.dinamometre(90, 4, ""), f.line(90, 78, 90, 138), f.cisimSekli(90, 150, 32, 32, o.kind));
    s.add(f.text(112, 40, "? N", { a: "start", cls: "b", halo: true }), f.kapSivi(190, 154, 44, 36, 14, { kind: "tup", cls: o.cls }), f.text(212, 197, FC(f, "taşan sıvı", "overflow", "Überlauf"), { cls: "mut", size: 10 }));
    s.add(f.text(252, 150, o.et, { a: "start", halo: true }), f.text(84, 72, o.ad, { cls: "mut", a: "end" }));
    return s;
  };
  // terazi üstünde beher: ipte asılı cisim sıvıya daldırılınca terazi okuması artar (önce / sonra)
  const terFig = (f, o) => {
    const s = f.svg(340, 190), yt = 140, w = 80;
    const panel = (x, lh, ok, cisim) => {
      s.add(f.kapSivi(x, 56, w, 84, lh, { kind: "beher", cls: o.cls }), f.terazi(x, yt, w, ok));
      if (cisim) s.add(f.line(x + w / 2, 14, x + w / 2, 96), f.cisimSekli(x + w / 2, 108, 26, 26, o.kind), f.text(x + w / 2, 8, FC(f, "ip elde tutuluyor", "string held by hand", "Faden wird gehalten"), { cls: "mut", size: 10 }));
    };
    panel(30, 44, o.m1 + " g", false);
    panel(200, 44 + o.rise, o.m2 + " g", true);
    s.add(f.text(70, 180, FC(f, "önce", "before", "vorher"), { cls: "mut" }), f.text(240, 180, FC(f, "sonra", "after", "nachher"), { cls: "mut" }));
    return s;
  };
  QB.add({
    id: "fiz9-kaldirma-dinamometre-hacim", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "kaldirma-dinamometre-hacim", outcome: "FİZ.9.3.5", beceri: ["FBAB7"],
    where: ["rc != rs", "rc != 2 * rs", "rc > rs"], steps: dsteps, ...dd,
    scenarios: [
      { vars: dvars(7.8, 1, [20, 30, 40, 50, 80, 100, 150, 200]),
        figure: (v, f) => dinFig(f, { kind: "kure", kap: "beher", cls: "liq", ad: FC(f, "su", "water", "Wasser"), G: f.n(v.G), G2: f.n(v.G2) }),
        text: X((w) => w("Demir bir bilye, bir dinamometreye asılınca havada {G} N gösteriyor; bilye özkütlesi {rs} g/cm³ olan suya tamamen daldırılınca dinamometre {G2} N gösteriyor. Bilyenin hacmi kaç cm³'tür? (g = 10 N/kg)",
          "An iron ball hung from a dynamometer reads {G} N in air; when it is completely immersed in water of density {rs} g/cm³ the dynamometer reads {G2} N. What is the volume of the ball, in cm³? (g = 10 N/kg)",
          "Eine Eisenkugel an einem Kraftmesser zeigt in Luft {G} N; vollständig in Wasser der Dichte {rs} g/cm³ getaucht, zeigt er {G2} N. Wie groß ist das Volumen der Kugel in cm³? (g = 10 N/kg)")) },
      { vars: { ...dvars(2.7, 1.2, [40, 60, 80, 100, 120, 160, 200]), mt: "1.2 * V" }, unit: "N", decimals: 2,
        answer: "G2", distractors: ["G", "G - mt / 10", "mt / 100", "G + mt / 100"],
        steps: X((w) => [
          w("Taşan sıvı, cismin hacmi kadardır ve ağırlığı kaldırma kuvvetine eşittir: F_k = m·g = {=mt} g · 10 N/kg = {=mt/100} N.", "The overflow has the volume of the body and its weight equals the buoyant force: F_b = m·g = {=mt} g · 10 N/kg = {=mt/100} N.", "Der Überlauf hat das Volumen des Körpers und seine Gewichtskraft entspricht dem Auftrieb: F_A = m·g = {=mt} g · 10 N/kg = {=mt/100} N."),
          w("Dinamometre okuması = G − F_k = {=G} − {=mt/100} = {=G2} N.", "Dynamometer reading = G − F_b = {=G} − {=mt/100} = {=G2} N.", "Anzeige des Kraftmessers = G − F_A = {=G} − {=mt/100} = {=G2} N."),
        ]),
        figure: (v, f) => dinTasFig(f, { kind: "blok", cls: "liq", ad: FC(f, "tuzlu su", "salt water", "Salzwasser"), et: ["m = " + f.n(v.mt) + " g"] }),
        text: X((w) => w("Ağzına kadar tuzlu suyla dolu bir taşırma kabının üstünde, havada {G} N gösteren alüminyum bir blok dinamometreyle tamamen kabın içine daldırılıyor; taşan tuzlu su bir ölçü kabında toplanıyor ve kütlesi {mt} g çıkıyor. Blok tamamen batıkken dinamometre kaç N gösterir? (g = 10 N/kg)",
          "An aluminium block that reads {G} N in air on a dynamometer is lowered completely into an overflow can filled to the brim with salt water; the overflow is collected in a measuring cup and has a mass of {mt} g. What does the dynamometer read with the block fully immersed, in N? (g = 10 N/kg)",
          "Ein Aluminiumblock, der in Luft {G} N am Kraftmesser anzeigt, wird vollständig in eine randvoll mit Salzwasser gefüllte Überlaufdose getaucht; der Überlauf wird in einem Messbecher aufgefangen und hat eine Masse von {mt} g. Was zeigt der Kraftmesser bei vollständig eingetauchtem Block an, in N? (g = 10 N/kg)")) },
      { vars: { rc: { values: [7.1, 7.8, 8.5, 8.9, 10.5, 11.3] }, rs: { values: [0.9] }, V: { values: [20, 50, 100] }, G: "rc * V / 100", G2: "rc * V / 100 - rs * V / 100" }, unit: "g/cm³", decimals: 1,
        answer: "G * rs / (G - G2)", distractors: ["(G - G2) * rs / G", "G * rs / G2", "G2 * rs / (G - G2)", "G / (G - G2)"],
        steps: X((w) => [
          w("Kaldırma kuvveti dinamometre farkıdır: F_k = G − G′ = {=G} − {=G2} = {=G-G2} N.", "The buoyant force is the difference of the readings: F_b = G − G′ = {=G} − {=G2} = {=G-G2} N.", "Die Auftriebskraft ist die Differenz der Anzeigen: F_A = G − G′ = {=G} − {=G2} = {=G-G2} N."),
          w("Hacim V = F_k / (ρ_sıvı · g) = {=(G-G2)*100/rs} cm³; kütle m = G/g = {=G*100} g.", "Volume V = F_b / (ρ_liquid · g) = {=(G-G2)*100/rs} cm³; mass m = G/g = {=G*100} g.", "Volumen V = F_A / (ρ_Fl · g) = {=(G-G2)*100/rs} cm³; Masse m = G/g = {=G*100} g."),
          w("Özkütle ρ = m / V = {=G*100} / {=(G-G2)*100/rs} = {=G*rs/(G-G2):1} g/cm³.", "Density ρ = m / V = {=G*100} / {=(G-G2)*100/rs} = {=G*rs/(G-G2):1} g/cm³.", "Dichte ρ = m / V = {=G*100} / {=(G-G2)*100/rs} = {=G*rs/(G-G2):1} g/cm³."),
        ]),
        figure: (v, f) => dinFig(f, { kind: "silindir", kap: "kova", cls: "liq2", ad: FC(f, "zeytinyağı", "olive oil", "Olivenöl"), G: f.n(v.G), G2: f.n(v.G2) }),
        text: X((w) => w("Bir kuyumcu, saf olup olmadığını anlamak için bir metal silindiri dinamometreyle tartıyor: havada {G} N, özkütlesi {rs} g/cm³ olan zeytinyağında tamamen batıkken {G2} N okuyor. Silindirin özkütlesi kaç g/cm³'tür? (g = 10 N/kg)",
          "To check whether it is pure, a jeweller weighs a metal cylinder with a dynamometer: it reads {G} N in air and {G2} N when completely immersed in olive oil of density {rs} g/cm³. What is the density of the cylinder, in g/cm³? (g = 10 N/kg)",
          "Um zu prüfen, ob er rein ist, wiegt ein Juwelier einen Metallzylinder mit einem Kraftmesser: in Luft {G} N und, vollständig in Olivenöl der Dichte {rs} g/cm³ getaucht, {G2} N. Wie groß ist die Dichte des Zylinders in g/cm³? (g = 10 N/kg)")) },
      { vars: { p: { min: 1, max: 3 }, rs: { values: [0.8, 1, 1.25] }, V: { values: [40, 60, 80, 100, 120, 160, 200] }, M1: { values: [400, 500, 600] }, M2: "M1 + rs * V" }, unit: "cm³", decimals: 0,
        answer: "(M2 - M1) / rs", distractors: ["(M2 - M1) * rs", "M2 - M1", "M2 / rs", "(M2 - M1) / (rs * 10)"], where: ["rs * V != V"],
        steps: X((w) => [
          w("Cisim ipte asılı olduğundan terazinin gösterdiği artış, cismin sıvıya uyguladığı tepki kuvvetinin (kaldırma kuvvetinin tepkisi) kütle karşılığıdır: {=M2} − {=M1} = {=M2-M1} g.", "Because the body hangs from a string, the increase in the balance reading is the mass equivalent of the reaction to the buoyant force: {=M2} − {=M1} = {=M2-M1} g.", "Da der Körper an einem Faden hängt, entspricht die Zunahme der Waagenanzeige der Masse des verdrängten Wassers (Reaktion auf den Auftrieb): {=M2} − {=M1} = {=M2-M1} g."),
          w("Bu, cismin yer değiştirdiği sıvının kütlesidir: m = ρ·V → V = {=M2-M1} / {rs} = {=(M2-M1)/rs} cm³.", "This is the mass of the displaced liquid: m = ρ·V → V = {=M2-M1} / {rs} = {=(M2-M1)/rs} cm³.", "Das ist die Masse der verdrängten Flüssigkeit: m = ρ·V → V = {=M2-M1} / {rs} = {=(M2-M1)/rs} cm³."),
        ]),
        figure: (v, f) => terFig(f, { kind: "tas", cls: v.rs > 1 ? "liq3" : "liq2", m1: f.n(v.M1), m2: f.n(v.M2), rise: 8 }),
        text: X((w) => w("Bir terazinin üstündeki, özkütlesi {rs} g/cm³ olan sıvı dolu bir beher {M1} g gösteriyor. Eliyle tuttuğu ipe bağlı bir taşı, beherin dibine ve kenarlarına değmeden tamamen sıvıya daldıran bir öğrenci, terazide {M2} g okuyor (sıvı taşmıyor). Taşın hacmi kaç cm³'tür?",
          "A beaker of liquid of density {rs} g/cm³ on a balance reads {M1} g. A student holds a stone on a string and lowers it completely into the liquid without touching the bottom or the sides, and the balance now reads {M2} g (no liquid spills). What is the volume of the stone, in cm³?",
          "Ein Becherglas mit Flüssigkeit der Dichte {rs} g/cm³ auf einer Waage zeigt {M1} g. Ein Schüler hält einen Stein an einem Faden und taucht ihn vollständig ein, ohne Boden oder Wand zu berühren; die Waage zeigt nun {M2} g (nichts läuft über). Wie groß ist das Volumen des Steins in cm³?")) },
      { vars: dvars(1.5, 1.25, [80, 100, 160, 200, 240, 300, 400]),
        figure: (v, f) => dinFig(f, { kind: "kure", kap: "kova", cls: "liq3", ad: FC(f, "gliserin", "glycerine", "Glyzerin"), G: f.n(v.G), G2: f.n(v.G2) }),
        text: X((w) => w("Plastik bir küre dinamometreyle tartılıyor: havada {G} N, özkütlesi {rs} g/cm³ olan gliserine tamamen batırıldığında {G2} N gösteriyor. Kürenin hacmi kaç cm³'tür? (g = 10 N/kg)",
          "A plastic sphere is weighed with a dynamometer: it reads {G} N in air and {G2} N when completely immersed in glycerine of density {rs} g/cm³. What is the volume of the sphere, in cm³? (g = 10 N/kg)",
          "Eine Kunststoffkugel wird mit einem Kraftmesser gewogen: in Luft {G} N und, vollständig in Glyzerin der Dichte {rs} g/cm³ getaucht, {G2} N. Wie groß ist das Volumen der Kugel in cm³? (g = 10 N/kg)")) },
    ],
  });

  // ---------- 3) fiz9-kaldirma-batik-hacim-degisim (kolay): kaldırma kuvveti ρ_sıvı, V_batık ve g'ye bağlıdır; derinliğe bağlı değildir ----------
  const kap1 = (f, x, y, w, h, lh, kind, cls) => f.kapSivi(x, y, w, h, lh, { kind, cls });
  QB.add({
    id: "fiz9-kaldirma-batik-hacim-degisim", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "kaldirma-degisim", outcome: "FİZ.9.3.5", beceri: ["FBAB7"], decimals: 1, unit: "N",
    scenarios: [
      { // k1 derinlik: aynı kuvvet
        vars: { F1: { values: [6, 8, 10, 12, 15, 18, 20] }, k: { values: [2, 3] }, d1: { values: [10, 20, 30] }, d2: "k * d1" },
        answer: "F1", distractors: ["F1 * k", "F1 / k", "F1 * k * k", "F1 * (k + 1)"],
        figure: (v, f) => {
          const s = f.svg(340, 175), top = 38, kk = 1.1;
          s.add(kap1(f, 90, 20, 150, 140, 120, "akvaryum", "liq"), f.line(130, 20, 130, top + v.d1 * kk - 14), f.cisimSekli(130, top + v.d1 * kk, 30, 28, "silindir"), f.line(200, 20, 200, top + v.d2 * kk - 14, "dash"), f.cisimSekli(200, top + v.d2 * kk, 30, 28, "silindir", { cls: "ghost" }));
          s.add(f.dimV(82, top, top + v.d1 * kk, f.n(v.d1) + " cm", true), f.dimV(250, top, top + v.d2 * kk, f.n(v.d2) + " cm", false), f.text(130, top + v.d1 * kk + 24, "F_1 = " + f.n(v.F1) + " N", { halo: true }), f.text(200, top + v.d2 * kk + 24, "F_2 = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir deniz bilimci, tamamen suya batırdığı silindir biçimli bir ölçüm cihazını su yüzeyinin {d1} cm altında tutarken cihaza etki eden kaldırma kuvvetini F₁ = {F1} N buluyor. Cihazı dikey olarak daha da indirip yüzeyin {d2} cm altına getirirse (cihaz hâlâ tamamen suyun içindedir, hareketsizdir) kaldırma kuvveti F₂ kaç N olur?",
          "A marine scientist holds a cylindrical instrument completely under water {d1} cm below the surface and finds the buoyant force on it to be F₁ = {F1} N. If the instrument is lowered vertically to {d2} cm below the surface (still completely submerged and at rest), what is the buoyant force F₂, in N?",
          "Eine Meeresforscherin hält ein zylindrisches Messgerät vollständig unter Wasser {d1} cm unter der Oberfläche und bestimmt die Auftriebskraft zu F₁ = {F1} N. Wird das Gerät senkrecht bis {d2} cm unter die Oberfläche abgesenkt (weiter ganz eingetaucht, in Ruhe), wie groß ist dann die Auftriebskraft F₂ in N?")),
        steps: X((w) => [w("Kaldırma kuvveti F_k = ρ_sıvı · V_batık · g'dir; cihaz tamamen batık olduğundan V_batık değişmez, sıvı da aynıdır.", "The buoyant force is F_b = ρ_liquid · V_submerged · g; the instrument is fully submerged so V_submerged is unchanged and so is the liquid.", "Die Auftriebskraft ist F_A = ρ_Fl · V_eingetaucht · g; das Gerät ist ganz eingetaucht, V bleibt gleich, ebenso die Flüssigkeit."),
          w("Derinlik formülde yoktur: F₂ = F₁ = {F1} N.", "Depth does not appear in the formula: F₂ = F₁ = {F1} N.", "Die Tiefe kommt in der Formel nicht vor: F₂ = F₁ = {F1} N.")]) },
      { // k2 sıvı değişir: F2 = F1 · d2 / d1 (d1 = 1)
        vars: { F1: { values: [5, 10, 20, 25] }, d2: { values: [0.8, 1.2] } },
        answer: "F1 * d2", distractors: ["F1", "F1 / d2", "F1 * 2", "F1 * d2 * 10"],
        figure: (v, f) => {
          const s = f.svg(340, 175);
          s.add(kap1(f, 20, 40, 120, 100, 70, "beher", "liq"), f.dinamometre(80, 4, ""), f.line(80, 78, 80, 86), f.cisimSekli(80, 100, 28, 28, "kure"), f.text(80, 156, FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³"), { cls: "mut", size: 10 }), f.text(62, 30, "F_1 = " + f.n(v.F1) + " N", { halo: true, a: "end" }));
          s.add(kap1(f, 200, 40, 120, 100, 70, "beher", v.d2 > 1 ? "liq" : "liq2"), f.dinamometre(260, 4, ""), f.line(260, 78, 260, 86), f.cisimSekli(260, 100, 28, 28, "kure"), f.text(260, 156, (v.d2 > 1 ? FC(f, "tuzlu su: ", "salt water: ", "Salzwasser: ") : FC(f, "alkol: ", "alcohol: ", "Alkohol: ")) + f.n(v.d2) + " g/cm³", { cls: "mut", size: 10 }), f.text(242, 30, "F_2 = ?", { cls: "b", halo: true, a: "end" }));
          return s;
        },
        text: X((w) => w("Bir öğrenci dinamometreye astığı metal bir küreyi önce özkütlesi 1 g/cm³ olan suya tamamen daldırıyor ve küreye etki eden kaldırma kuvvetini F₁ = {F1} N buluyor. Aynı küreyi aynı biçimde, özkütlesi {d2} g/cm³ olan başka bir sıvıya tamamen daldırırsa kaldırma kuvveti F₂ kaç N olur?",
          "A student hangs a metal sphere from a dynamometer, immerses it completely in water of density 1 g/cm³ and finds the buoyant force F₁ = {F1} N. If the same sphere is completely immersed in the same way in another liquid of density {d2} g/cm³, what is the buoyant force F₂, in N?",
          "Ein Schüler hängt eine Metallkugel an einen Kraftmesser, taucht sie vollständig in Wasser der Dichte 1 g/cm³ und findet die Auftriebskraft F₁ = {F1} N. Wird dieselbe Kugel ebenso vollständig in eine andere Flüssigkeit der Dichte {d2} g/cm³ getaucht, wie groß ist dann die Auftriebskraft F₂ in N?")),
        steps: X((w) => [w("Cisim aynı ve tamamen batık: V_batık değişmez; kaldırma kuvveti sıvının özkütlesiyle doğru orantılıdır.", "The body is the same and fully submerged: V_submerged is unchanged; the buoyant force is proportional to the liquid's density.", "Der Körper ist derselbe und ganz eingetaucht: V bleibt gleich; die Auftriebskraft ist proportional zur Dichte der Flüssigkeit."),
          w("F₂ / F₁ = {d2} / 1 → F₂ = {F1} · {d2} = {=F1*d2} N.", "F₂ / F₁ = {d2} / 1 → F₂ = {F1} · {d2} = {=F1*d2} N.", "F₂ / F₁ = {d2} / 1 → F₂ = {F1} · {d2} = {=F1*d2} N.")]) },
      { // k3 hacim 1/k'ya iner: kaldırma 1/k
        vars: { k: { values: [2, 4] }, F1: { values: [8, 12, 16, 24] } },
        answer: "F1 / k", distractors: ["F1", "F1 * k", "F1 - k", "F1 + k"],
        figure: (v, f) => {
          const s = f.svg(340, 175);
          s.add(kap1(f, 20, 30, 300, 120, 90, "havuz", "liq"), f.cisimSekli(95, 100, 60, 46, "buz"), f.cisimSekli(235, 100, 60 / v.k, 46, "buz"), f.text(95, 14, FC(f, "önce", "before", "vorher"), { cls: "mut" }), f.text(235, 14, FC(f, "sonra", "after", "nachher"), { cls: "mut" }));
          s.add(f.text(95, 137, "F_1 = " + f.n(v.F1) + " N", { halo: true }), f.text(235, 137, "F_2 = ?", { cls: "b", halo: true }), f.line(95, 30, 95, 77), f.line(235, 30, 235, 77));
          return s;
        },
        text: X((w) => w("İple tavandan sarkıtılarak tamamen suya batırılan düzgün bir buz bloğuna etki eden kaldırma kuvveti F₁ = {F1} N'dur. Blok boyutlarının yalnızca birinde {k} eşit parçaya bölünüyor ve parçalardan biri aynı biçimde tamamen suya batırılıyor (parçalar su içinde erimiyor kabul edilir). Bu parçaya etki eden kaldırma kuvveti F₂ kaç N olur?",
          "The buoyant force on a uniform block of ice hung by a rope from the ceiling and completely immersed in water is F₁ = {F1} N. The block is cut into {k} equal parts along one dimension, and one part is immersed completely in the same way (assume it does not melt). What is the buoyant force F₂ on this part, in N?",
          "Auf einen gleichmäßigen Eisblock, der an einem Seil von der Decke hängt und vollständig in Wasser getaucht ist, wirkt die Auftriebskraft F₁ = {F1} N. Der Block wird entlang einer Abmessung in {k} gleiche Teile zerschnitten, und ein Teil wird ebenso vollständig eingetaucht (Schmelzen wird vernachlässigt). Wie groß ist die Auftriebskraft F₂ auf dieses Teil in N?")),
        steps: X((w) => [w("Parçanın hacmi, bloğun hacminin 1/{k} oranındadır; sıvı aynı ve parça tamamen batık olduğundan kaldırma kuvveti hacimle doğru orantılıdır.", "The part's volume is 1/{k} of the block's; the liquid is the same and the part is fully submerged, so the buoyant force is proportional to volume.", "Das Teil hat 1/{k} des Blockvolumens; die Flüssigkeit ist gleich und das Teil ganz eingetaucht, die Auftriebskraft ist also proportional zum Volumen."),
          w("F₂ = F₁ / {k} = {F1} / {k} = {=F1/k} N.", "F₂ = F₁ / {k} = {F1} / {k} = {=F1/k} N.", "F₂ = F₁ / {k} = {F1} / {k} = {=F1/k} N.")]) },
      { // k4 eşit hacimli, farklı kütleli iki cisim: kaldırma eşit
        vars: { F1: { values: [6, 9, 12, 15, 18, 24, 30] }, mK: { values: [600, 900] }, mL: { values: [200, 300] } },
        where: ["mK == 3 * mL"],
        answer: "F1", distractors: ["F1 * mL / mK", "F1 * mK / mL", "F1 + 1", "F1 - 1"],
        figure: (v, f) => {
          const s = f.svg(340, 175);
          s.add(kap1(f, 40, 50, 260, 100, 70, "akvaryum", "liq"), f.line(60, 20, 280, 20, "ln thick"), f.line(110, 20, 110, 86), f.line(230, 20, 230, 86), f.cisimSekli(110, 100, 34, 34, "blok", { et: "K" }), f.cisimSekli(230, 100, 34, 34, "blok", { et: "L" }));
          s.add(f.text(110, 138, "m_K = " + f.n(v.mK) + " g", { halo: true }), f.text(230, 138, "m_L = " + f.n(v.mL) + " g", { halo: true }), f.text(110, 36, "F_K = " + f.n(v.F1) + " N", { halo: true }), f.text(230, 36, "F_L = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Hacimleri eşit olan K ve L bloklarının kütleleri sırasıyla {mK} g ve {mL} g'dır; bloklar iplerle bir çubuktan asılıp birlikte suya tamamen batırılıyor. K bloğuna etki eden kaldırma kuvveti {F1} N olduğuna göre L bloğuna etki eden kaldırma kuvveti kaç N'dur?",
          "Blocks K and L have equal volumes and masses m_K = {mK} g and m_L = {mL} g. They are hung from a bar on strings and immersed together completely in water. If the buoyant force on K is F_K = {F1} N, what is the buoyant force on L, in N?",
          "Die Blöcke K und L haben gleiches Volumen und die Massen m_K = {mK} g und m_L = {mL} g. Sie hängen an Fäden an einer Stange und werden zusammen vollständig in Wasser getaucht. Ist die Auftriebskraft auf K gleich F_K = {F1} N, wie groß ist die Auftriebskraft auf L in N?")),
        steps: X((w) => [w("Kaldırma kuvveti yalnız sıvının özkütlesine, batan hacme ve g'ye bağlıdır; cismin kütlesine ya da maddesine bağlı değildir.", "The buoyant force depends only on the liquid's density, the submerged volume and g, not on the mass or material of the body.", "Die Auftriebskraft hängt nur von der Dichte der Flüssigkeit, dem eingetauchten Volumen und g ab, nicht von Masse oder Material des Körpers."),
          w("Hacimler eşit ve ikisi de tamamen batık olduğundan F_L = F_K = {F1} N.", "The volumes are equal and both are fully submerged, so F_L = F_K = {F1} N.", "Die Volumina sind gleich und beide ganz eingetaucht, also F_L = F_K = {F1} N.")]) },
      { // k5 Ay'da: g değişir
        vars: { F1: { values: [10, 15, 20, 25, 30, 40, 50, 75] } },
        answer: "F1 * 0.16", distractors: ["F1", "F1 / 10", "F1 * 6", "F1 * 1.6"],
        figure: (v, f) => {
          const s = f.svg(340, 175);
          s.add(kap1(f, 20, 44, 110, 90, 60, "beher", "liq"), f.dinamometre(75, 6, ""), f.line(75, 80, 75, 88), f.cisimSekli(75, 100, 26, 26, "kure"), f.text(75, 150, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut" }), f.text(96, 34, "F_1 = " + f.n(v.F1) + " N", { halo: true, a: "start" }));
          s.add(kap1(f, 200, 44, 110, 90, 60, "beher", "liq"), f.dinamometre(255, 6, ""), f.line(255, 80, 255, 88), f.cisimSekli(255, 100, 26, 26, "kure"), f.text(255, 150, FC(f, "Ay: g = 1,6 N/kg", "Moon: g = 1.6 N/kg", "Mond: g = 1,6 N/kg"), { cls: "mut", size: 10 }), f.text(276, 34, "F_2 = ?", { cls: "b", halo: true, a: "start" }), f.zemin("plain", 190, 320, 134));
          return s;
        },
        text: X((w) => w("Dünya'da bir kapta suya tamamen batırılan metal bir küreye etki eden kaldırma kuvveti F₁ = {F1} N'dur. Aynı deney, aynı su ve aynı küreyle Ay üssündeki bir laboratuvarda tekrarlanıyor (Dünya'da g = 10 N/kg, Ay'da g = 1,6 N/kg). Küreye etki eden kaldırma kuvveti F₂ kaç N olur?",
          "On Earth the buoyant force on a metal sphere completely immersed in water in a vessel is F₁ = {F1} N. The same experiment, with the same water and sphere, is repeated in a laboratory on a Moon base (g = 10 N/kg on Earth, g = 1.6 N/kg on the Moon). What is the buoyant force F₂ on the sphere, in N?",
          "Auf der Erde beträgt die Auftriebskraft auf eine in einem Gefäß vollständig in Wasser getauchte Metallkugel F₁ = {F1} N. Derselbe Versuch mit demselben Wasser und derselben Kugel wird in einem Labor auf einer Mondbasis wiederholt (Erde: g = 10 N/kg, Mond: g = 1,6 N/kg). Wie groß ist die Auftriebskraft F₂ auf die Kugel in N?")),
        steps: X((w) => [w("F_k = ρ_sıvı · V_batık · g; su, küre ve batık hacim aynıdır, yalnız g değişir: F₂/F₁ = g_Ay / g_Dünya = 1,6/10.", "F_b = ρ_liquid · V_submerged · g; water, sphere and submerged volume are the same, only g changes: F₂/F₁ = g_Moon / g_Earth = 1.6/10.", "F_A = ρ_Fl · V_eingetaucht · g; Wasser, Kugel und Volumen sind gleich, nur g ändert sich: F₂/F₁ = g_Mond / g_Erde = 1,6/10."),
          w("F₂ = {F1} · 0,16 = {=F1*0.16:1} N.", "F₂ = {F1} · 0.16 = {=F1*0.16:1} N.", "F₂ = {F1} · 0,16 = {=F1*0.16:1} N.")]) },
    ],
  });

  // ---------- 4) fiz9-kaldirma-ici-bos-cisim (zor): içi boş cisim; ortalama özkütle ve boşluk hacmi ----------
  // V_toplam = m / (ρ_sıvı · q) (q: batık hacim oranı; askıda q = 1), V_metal = m / ρ_metal, boşluk = V_toplam − V_metal.
  const bosAns = "m / (rs * q) - m / rm";
  const bosD = ["m / (rs * q)", "m / rm", "m / (rs * q) + m / rm", "m / (rs * q) - m / (2 * rm)"];
  const bosSteps = X((w) => [
    w("Cisim dengede: kaldırma kuvveti ağırlığa eşit → ρ_sıvı · V_batık = m. Batık hacim V_batık = m/ρ_sıvı = {=m/rs} cm³ ve bu, cismin toplam hacminin {q} katıdır: V_toplam = {=m/(rs*q)} cm³.",
      "The body is in equilibrium: buoyant force equals weight → ρ_liquid · V_submerged = m. V_submerged = m/ρ_liquid = {=m/rs} cm³, which is {q} of the total volume: V_total = {=m/(rs*q)} cm³.",
      "Der Körper ist im Gleichgewicht: Auftrieb gleich Gewichtskraft → ρ_Fl · V_eingetaucht = m. V_eingetaucht = m/ρ_Fl = {=m/rs} cm³, das ist das {q}-fache des Gesamtvolumens: V_gesamt = {=m/(rs*q)} cm³."),
    w("Metalin hacmi V_metal = m/ρ_metal = {m}/{rm} = {=m/rm} cm³. Boşluk hacmi = {=m/(rs*q)} − {=m/rm} = {=m/(rs*q)-m/rm} cm³.",
      "Volume of the metal V_metal = m/ρ_metal = {m}/{rm} = {=m/rm} cm³. Cavity volume = {=m/(rs*q)} − {=m/rm} = {=m/(rs*q)-m/rm} cm³.",
      "Volumen des Metalls V_Metall = m/ρ_Metall = {m}/{rm} = {=m/rm} cm³. Hohlraumvolumen = {=m/(rs*q)} − {=m/rm} = {=m/(rs*q)-m/rm} cm³."),
  ]);
  const bosFig = (f, o) => {
    const s = f.svg(340, 175), cx = 100, lh = 100, yb = 160, ys = yb - lh;
    s.add(f.kapSivi(30, 30, 140, 130, lh, { kind: o.kap, cls: o.cls }));
    const cy = ys + (o.q === 1 ? 46 : 0) + (o.q === 0.75 ? 12 : 0) + (o.q === 0.5 ? 0 : 0);
    s.add(o.cizim(f, cx, cy), f.text(cx, 18, o.ad, { cls: "mut" }));
    o.et.forEach((t, i) => s.add(f.text(200, 60 + i * 22, t, { a: "start", halo: true })));
    return s;
  };
  const kure = (f, cx, cy) => f.cisimSekli(cx, cy, 44, 44, "kure") + f.circle(cx, cy, 14, "thin");
  const kapsul = (f, cx, cy) => f.cisimSekli(cx, cy, 56, 30, "silindir") + f.rect(cx - 16, cy - 8, 32, 16, "thin", 3);
  const sise = (f, cx, cy) => f.rect(cx - 16, cy - 22, 32, 44, "obj", 4) + f.rect(cx - 6, cy - 34, 12, 12, "obj", 2);
  const samandira = (f, cx, cy) => f.circle(cx, cy, 24, "obj") + f.circle(cx, cy, 10, "thin") + f.line(cx, cy - 24, cx, cy - 36);
  const duba = (f, cx, cy) => f.rect(cx - 38, cy - 22, 76, 40, "obj", 4) + f.rect(cx - 26, cy - 12, 52, 20, "thin", 2);
  QB.add({
    id: "fiz9-kaldirma-ici-bos-cisim", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "kaldirma-bosluk", outcome: "FİZ.9.3.5", beceri: ["FBAB7"], unit: "cm³", decimals: 0,
    answer: bosAns, distractors: bosD, steps: bosSteps,
    scenarios: [
      { // k1 çelik küre suda askıda
        vars: { m: { values: [80, 160, 240, 320, 400, 480, 560] }, rm: { values: [8] }, rs: { values: [1] }, q: { values: [1] } },
        figure: (v, f) => bosFig(f, { kap: "beher", cls: "liq", q: 1, cizim: kure, ad: FC(f, "su", "water", "Wasser"), et: ["m = " + f.n(v.m) + " g", FC(f, "çelik: ", "steel: ", "Stahl: ") + f.n(v.rm) + " g/cm³"] }),
        text: X((w) => w("İçi hava dolu kapalı bir boşluk bulunan çelik (özkütlesi {rm} g/cm³) bir küre, özkütlesi {rs} g/cm³ olan suyun içinde tamamen batmış ve askıda dengededir. Kürenin kütlesi {m} g olduğuna göre içindeki boşluğun hacmi kaç cm³'tür? (Havanın kütlesi ihmal edilir.)",
          "A steel sphere (density {rm} g/cm³) with a sealed air-filled cavity hangs in equilibrium, completely submerged in water of density {rs} g/cm³. Its mass is {m} g. What is the volume of the cavity, in cm³? (Neglect the mass of the air.)",
          "Eine Stahlkugel (Dichte {rm} g/cm³) mit einem geschlossenen luftgefüllten Hohlraum schwebt vollständig eingetaucht im Gleichgewicht in Wasser der Dichte {rs} g/cm³. Ihre Masse beträgt {m} g. Wie groß ist das Volumen des Hohlraums in cm³? (Die Masse der Luft wird vernachlässigt.)")) },
      { // k2 alüminyum kapsül zeytinyağında askıda
        vars: { m: { values: [135, 270, 405, 540, 675, 810, 945] }, rm: { values: [2.7] }, rs: { values: [0.9] }, q: { values: [1] } },
        figure: (v, f) => bosFig(f, { kap: "akvaryum", cls: "liq2", q: 1, cizim: kapsul, ad: FC(f, "zeytinyağı", "olive oil", "Olivenöl"), et: ["m = " + f.n(v.m) + " g", FC(f, "alüminyum: ", "aluminium: ", "Aluminium: ") + f.n(v.rm) + " g/cm³", FC(f, "yağ: ", "oil: ", "Öl: ") + f.n(v.rs) + " g/cm³"] }),
        text: X((w) => w("Bir mühendis, içi boş alüminyum (özkütlesi {rm} g/cm³) bir kapsülün özkütlesi {rs} g/cm³ olan zeytinyağında tamamen batık biçimde askıda kalmasını sağlıyor. Kapsülün kütlesi {m} g olduğuna göre kapsülün içindeki boşluğun hacmi kaç cm³'tür?",
          "An engineer makes a hollow aluminium capsule (density {rm} g/cm³) hang completely submerged in olive oil of density {rs} g/cm³. The capsule has a mass of {m} g. What is the volume of the empty space inside the capsule, in cm³?",
          "Ein Ingenieur sorgt dafür, dass eine hohle Aluminiumkapsel (Dichte {rm} g/cm³) vollständig eingetaucht in Olivenöl der Dichte {rs} g/cm³ schwebt. Die Kapsel hat eine Masse von {m} g. Wie groß ist das Volumen des leeren Raums in der Kapsel in cm³?")) },
      { // k3 yarısı batık yüzen çelik şamandıra (q = 1/2)
        vars: { m: { values: [80, 160, 240, 320, 400, 480, 560] }, rm: { values: [8] }, rs: { values: [1] }, q: { values: [0.5] } },
        figure: (v, f) => bosFig(f, { kap: "havuz", cls: "liq", q: 0.5, cizim: samandira, ad: FC(f, "su", "water", "Wasser"), et: ["m = " + f.n(v.m) + " g", FC(f, "çelik: ", "steel: ", "Stahl: ") + f.n(v.rm) + " g/cm³", FC(f, "yarısı batık", "half submerged", "halb eingetaucht")] }),
        text: X((w) => w("Çelikten (özkütlesi {rm} g/cm³) yapılmış, içi hava dolu kapalı küresel bir şamandıra, özkütlesi {rs} g/cm³ olan suda hacminin tam yarısı batık olarak yüzüyor. Şamandıranın kütlesi {m} g olduğuna göre içindeki boşluğun hacmi kaç cm³'tür?",
          "A closed spherical buoy made of steel (density {rm} g/cm³) with an air-filled interior floats in water of density {rs} g/cm³ with exactly half of its volume submerged. The buoy's mass is {m} g. What is the volume of the cavity inside, in cm³?",
          "Eine geschlossene kugelförmige Boje aus Stahl (Dichte {rm} g/cm³) mit luftgefülltem Innenraum schwimmt in Wasser der Dichte {rs} g/cm³ genau zur Hälfte ihres Volumens eingetaucht. Die Masse der Boje beträgt {m} g. Wie groß ist das Volumen des Hohlraums im Inneren in cm³?")) },
      { // k4 cam şişe tuzlu suda askıda
        vars: { m: { values: [90, 150, 300, 450, 600, 750, 900] }, rm: { values: [2.5] }, rs: { values: [1.2] }, q: { values: [1] } },
        figure: (v, f) => bosFig(f, { kap: "kova", cls: "liq", q: 1, cizim: sise, ad: FC(f, "tuzlu su", "salt water", "Salzwasser"), et: ["m = " + f.n(v.m) + " g", FC(f, "cam: ", "glass: ", "Glas: ") + f.n(v.rm) + " g/cm³", FC(f, "tuzlu su: ", "salt water: ", "Salzwasser: ") + f.n(v.rs) + " g/cm³"] }),
        text: X((w) => w("Kapağı sıkıca kapatılmış boş bir cam şişe (cam özkütlesi {rm} g/cm³), özkütlesi {rs} g/cm³ olan tuzlu suda tamamen batık hâlde askıda duruyor. Şişenin kütlesi {m} g olduğuna göre şişenin içindeki boşluğun hacmi kaç cm³'tür?",
          "An empty glass bottle with a tightly closed cap (glass density {rm} g/cm³) hangs completely submerged in salt water of density {rs} g/cm³. The bottle has a mass of {m} g. What is the volume of the empty space inside the bottle, in cm³?",
          "Eine leere, fest verschlossene Glasflasche (Glasdichte {rm} g/cm³) schwebt vollständig eingetaucht in Salzwasser der Dichte {rs} g/cm³. Die Flasche hat eine Masse von {m} g. Wie groß ist das Volumen des leeren Raums in der Flasche in cm³?")) },
      { // k5 betondan yüzen duba, hacminin 3/4'ü batık
        vars: { m: { values: [150, 300, 450, 600, 750, 900, 1050] }, rm: { values: [2.5] }, rs: { values: [1] }, q: { values: [0.75] } },
        figure: (v, f) => bosFig(f, { kap: "havuz", cls: "liq", q: 0.75, cizim: duba, ad: FC(f, "su", "water", "Wasser"), et: ["m = " + f.n(v.m) + " g", FC(f, "beton: ", "concrete: ", "Beton: ") + f.n(v.rm) + " g/cm³", FC(f, "3/4'ü batık", "3/4 submerged", "3/4 eingetaucht")] }),
        text: X((w) => w("Küçük bir model duba, içi boş olacak biçimde betondan (özkütlesi {rm} g/cm³) yapılmıştır ve özkütlesi {rs} g/cm³ olan suda hacminin 3/4'ü batık olarak yüzmektedir. Dubanın kütlesi {m} g olduğuna göre içindeki boşluğun hacmi kaç cm³'tür?",
          "A small model pontoon is made of concrete (density {rm} g/cm³) with a hollow interior and floats in water of density {rs} g/cm³ with 3/4 of its volume submerged. The pontoon has a mass of {m} g. What is the volume of the hollow inside, in cm³?",
          "Ein kleines Modellponton ist aus Beton (Dichte {rm} g/cm³) mit hohlem Innenraum gebaut und schwimmt in Wasser der Dichte {rs} g/cm³ zu 3/4 seines Volumens eingetaucht. Das Ponton hat eine Masse von {m} g. Wie groß ist das Volumen des Hohlraums im Inneren in cm³?")) },
    ],
  });

  // ---------- 5) fiz9-kaldirma-serbest-birakilan-ivme (zor): net kuvvet = |F_k − G|, a = net / m ----------
  const sbSteps = (kisa) => kisa;
  const topFig = (f, o) => {
    const s = f.svg(340, 175);
    s.add(f.kapSivi(30, 20, 130, 140, 118, { kind: o.kap, cls: o.cls }), o.cizim(f), f.text(95, 12, o.ad, { cls: "mut" }));
    o.et.forEach((t, i) => s.add(f.text(180, 50 + i * 22, t, { a: "start", halo: true })));
    return s;
  };
  const SB1 = [[0.5, 1, 10], [0.4, 1, 15], [0.8, 1, 2.5], [0.6, 1.2, 10], [0.5, 0.8, 6], [0.8, 1.2, 5], [0.4, 1.2, 20], [0.5, 0.9, 8], [0.75, 0.9, 2], [0.5, 1.1, 12], [0.5, 1.25, 15]]; // ρ_cisim, ρ_sıvı → a_yukarı = 10(ρs − ρc)/ρc
  const SB2 = [[4, 1, 7.5], [2.5, 1, 6], [2, 1, 5], [5, 1, 8], [8, 0.8, 9], [2.5, 0.8, 6.8]]; // ρ_cisim, ρ_sıvı → a_aşağı = 10(ρc − ρs)/ρc
  QB.add({
    id: "fiz9-kaldirma-serbest-birakilan-ivme", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "kaldirma-ivme", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 1, unit: "m/s²",
    scenarios: [
      { // k1 dibe bağlı top, ip kesilir → yukarı ivme
        vars: { p: { min: 1, max: 11 }, rc: tab(SB1)(0), rs: tab(SB1)(1) }, unit: "m/s²",
        answer: "10 * (rs - rc) / rc", distractors: ["10 * (rs - rc)", "10 * rs / rc", "10 * rc / rs", "10 * (rs - rc) / rs"],
        figure: (v, f) => topFig(f, { kap: "akvaryum", cls: v.rs > 1 ? "liq" : "liq2", ad: v.rs > 1 ? FC(f, "tuzlu su", "salt water", "Salzwasser") : FC(f, "sıvı", "liquid", "Flüssigkeit"), cizim: (f2) => f2.line(95, 138, 95, 160) + f2.cisimSekli(95, 126, 24, 24, "top") + f2.text(104, 148, FC(f, "ip", "string", "Faden"), { cls: "mut", size: 10, a: "start" }), et: ["ρ_t = " + f.n(v.rc) + " g/cm³", "ρ_s = " + f.n(v.rs) + " g/cm³"] }),
        text: X((w) => w("Özkütlesi {rc} g/cm³ olan, içi dolu küçük bir top, özkütlesi {rs} g/cm³ olan bir sıvının dolu olduğu kabın tabanına ince bir iple bağlanmıştır ve top tamamen sıvının içindedir. İp kesilirse topun ilk andaki ivmesi kaç m/s² olur? (g = 10 m/s²; sıvı direnci ve ipin kütlesi ihmal edilir.)",
          "A small solid ball of density {rc} g/cm³ is tied by a thin string to the bottom of a vessel filled with a liquid of density {rs} g/cm³, completely inside the liquid. If the string is cut, what is the initial acceleration of the ball, in m/s²? (g = 10 m/s²; neglect fluid drag and the string's mass.)",
          "Ein kleiner massiver Ball der Dichte {rc} g/cm³ ist mit einem dünnen Faden am Boden eines mit einer Flüssigkeit der Dichte {rs} g/cm³ gefüllten Gefäßes festgebunden und liegt ganz in der Flüssigkeit. Wird der Faden durchtrennt, wie groß ist die anfängliche Beschleunigung des Balls in m/s²? (g = 10 m/s²; Flüssigkeitswiderstand und Fadenmasse werden vernachlässigt.)")),
        steps: X((w) => [w("Cismin hacmi V olsun. Kaldırma kuvveti F_k = ρ_sıvı·V·g, ağırlık G = ρ_cisim·V·g; ρ_sıvı > ρ_cisim olduğundan net kuvvet yukarı yönlüdür.", "Let the volume be V. Buoyant force F_b = ρ_liquid·V·g, weight G = ρ_body·V·g; since ρ_liquid > ρ_body the net force points upward.", "Das Volumen sei V. Auftrieb F_A = ρ_Fl·V·g, Gewichtskraft G = ρ_Körper·V·g; wegen ρ_Fl > ρ_Körper zeigt die Nettokraft nach oben."),
          w("a = (F_k − G)/m = (ρ_sıvı − ρ_cisim)·V·g / (ρ_cisim·V) = 10 · ({rs} − {rc}) / {rc} = {=10*(rs-rc)/rc:1} m/s².", "a = (F_b − G)/m = (ρ_liquid − ρ_body)·V·g / (ρ_body·V) = 10 · ({rs} − {rc}) / {rc} = {=10*(rs-rc)/rc:1} m/s².", "a = (F_A − G)/m = (ρ_Fl − ρ_Körper)·V·g / (ρ_Körper·V) = 10 · ({rs} − {rc}) / {rc} = {=10*(rs-rc)/rc:1} m/s².")]) },
      { // k2 yağa bırakılan çelik bilye → aşağı ivme
        vars: { p: { min: 1, max: 6 }, rc: tab(SB2)(0), rs: tab(SB2)(1) }, unit: "m/s²",
        answer: "10 * (rc - rs) / rc", distractors: ["10 * (rc - rs)", "10 * rc / rs", "10 * rs / rc", "10 * (rc - rs) / rs"],
        figure: (v, f) => topFig(f, { kap: "kova", cls: "liq2", ad: FC(f, "sıvı", "liquid", "Flüssigkeit"), cizim: (f2) => f2.cisimSekli(95, 56, 22, 22, "kure") + f2.text(95, 36, FC(f, "bırakılıyor", "released", "losgelassen"), { cls: "mut", size: 10 }), et: ["ρ_b = " + f.n(v.rc) + " g/cm³", "ρ_s = " + f.n(v.rs) + " g/cm³"] }),
        text: X((w) => w("Özkütlesi {rc} g/cm³ olan içi dolu bir metal bilye, özkütlesi {rs} g/cm³ olan bir sıvının içinde yüzeyin hemen altından serbest bırakılıyor ve batmaya başlıyor. Bilyenin ilk andaki ivmesi kaç m/s²'dir? (g = 10 m/s²; sıvı direnci ihmal edilir.)",
          "A solid metal ball of density {rc} g/cm³ is released just below the surface of a liquid of density {rs} g/cm³ and starts to sink. What is the initial acceleration of the ball, in m/s²? (g = 10 m/s²; neglect fluid drag.)",
          "Eine massive Metallkugel der Dichte {rc} g/cm³ wird knapp unter der Oberfläche einer Flüssigkeit der Dichte {rs} g/cm³ losgelassen und beginnt zu sinken. Wie groß ist die anfängliche Beschleunigung der Kugel in m/s²? (g = 10 m/s²; Flüssigkeitswiderstand wird vernachlässigt.)")),
        steps: X((w) => [w("Ağırlık G = ρ_cisim·V·g, kaldırma kuvveti F_k = ρ_sıvı·V·g; ρ_cisim > ρ_sıvı olduğundan net kuvvet aşağı yönlüdür.", "Weight G = ρ_body·V·g, buoyant force F_b = ρ_liquid·V·g; since ρ_body > ρ_liquid the net force points downward.", "Gewichtskraft G = ρ_Körper·V·g, Auftrieb F_A = ρ_Fl·V·g; wegen ρ_Körper > ρ_Fl zeigt die Nettokraft nach unten."),
          w("a = (G − F_k)/m = 10 · ({rc} − {rs}) / {rc} = {=10*(rc-rs)/rc:1} m/s².", "a = (G − F_b)/m = 10 · ({rc} − {rs}) / {rc} = {=10*(rc-rs)/rc:1} m/s².", "a = (G − F_A)/m = 10 · ({rc} − {rs}) / {rc} = {=10*(rc-rs)/rc:1} m/s².")]) },
      { // k3 ters: ivmeden sıvının özkütlesi
        vars: { p: { min: 1, max: 11 }, rc: tab(SB1)(0), rs: tab(SB1)(1), a: tab(SB1)(2) }, unit: "g/cm³", decimals: 2,
        answer: "rs", distractors: ["rc * a / 10", "rc * (1 - a / 10)", "rc + a / 10", "a / 10"],
        where: ["rs != rc * a / 10", "rs != a / 10"],
        figure: (v, f) => topFig(f, { kap: "beher", cls: "liq3", ad: FC(f, "bilinmeyen sıvı", "unknown liquid", "unbekannte Flüssigkeit"), cizim: (f2) => f2.cisimSekli(95, 100, 26, 26, "top") + f2.line(95, 113, 95, 138, "dash"), et: ["ρ_t = " + f.n(v.rc) + " g/cm³", "a = " + f.n(v.a) + " m/s²", "ρ_s = ?"] }),
        text: X((w) => w("Özkütlesi {rc} g/cm³ olan içi dolu bir top, bilinmeyen bir sıvının içinde tamamen batık hâlde tutulurken bırakılıyor ve ilk anda yukarı yönde {a} m/s² ivmeyle hareket ediyor. Sıvının özkütlesi kaç g/cm³'tür? (g = 10 m/s²; sıvı direnci ihmal edilir.)",
          "A solid ball of density {rc} g/cm³ is released while held completely submerged in an unknown liquid and initially accelerates upward at {a} m/s². What is the density of the liquid, in g/cm³? (g = 10 m/s²; neglect fluid drag.)",
          "Ein massiver Ball der Dichte {rc} g/cm³ wird, vollständig in einer unbekannten Flüssigkeit eingetaucht gehalten, losgelassen und beschleunigt anfangs mit {a} m/s² nach oben. Wie groß ist die Dichte der Flüssigkeit in g/cm³? (g = 10 m/s²; Flüssigkeitswiderstand wird vernachlässigt.)")),
        steps: X((w) => [w("Net kuvvet yukarı: ρ_sıvı·V·g − ρ_cisim·V·g = ρ_cisim·V·a → ρ_sıvı − ρ_cisim = ρ_cisim·a/g.", "Net force upward: ρ_liquid·V·g − ρ_body·V·g = ρ_body·V·a → ρ_liquid − ρ_body = ρ_body·a/g.", "Nettokraft nach oben: ρ_Fl·V·g − ρ_Körper·V·g = ρ_Körper·V·a → ρ_Fl − ρ_Körper = ρ_Körper·a/g."),
          w("ρ_sıvı = ρ_cisim·(1 + a/g) = {rc} · (1 + {a}/10) = {=rc*(1+a/10):2} g/cm³.", "ρ_liquid = ρ_body·(1 + a/g) = {rc} · (1 + {a}/10) = {=rc*(1+a/10):2} g/cm³.", "ρ_Fl = ρ_Körper·(1 + a/g) = {rc} · (1 + {a}/10) = {=rc*(1+a/10):2} g/cm³.")]) },
      { // k4 süre: derinlikten yüzeye çıkma
        vars: { p: { min: 1, max: 11 }, rc: tab(SB1)(0), rs: tab(SB1)(1), a: tab(SB1)(2), t: { values: [1, 1.5, 2, 2.5, 3, 4] }, h: "a * t * t / 2" }, unit: "s", decimals: 1,
        answer: "sqrt(2 * h / (10 * (rs - rc) / rc))", distractors: ["sqrt(h / 10)", "sqrt(h / (10 * (rs - rc) / rc))", "2 * t", "3 * t"],
        where: ["h <= 30", "h >= 2", "abs(h * 100 - round(h * 100)) < 0.000001"],
        figure: (v, f) => { const s = f.svg(340, 175); s.add(f.kapSivi(30, 20, 150, 140, 125, { kind: "havuz", cls: "liq" }), f.cisimSekli(105, 140, 24, 24, "top"), f.dimV(40, 35, 128, "h = " + f.n(v.h) + " m", false)); s.add(f.text(200, 70, "ρ_t = " + f.n(v.rc) + " g/cm³", { a: "start", halo: true }), f.text(200, 92, "ρ_s = " + f.n(v.rs) + " g/cm³", { a: "start", halo: true }), f.text(200, 114, "t = ?", { a: "start", cls: "b", halo: true })); return s; },
        text: X((w) => w("Özkütlesi {rc} g/cm³ olan içi dolu bir top, özkütlesi {rs} g/cm³ olan sıvıyla dolu bir havuzun tabanından, yüzeyin {h} m altından serbest bırakılıyor. Top sabit ivmeyle yukarı çıktığına göre yüzeye kaç saniyede ulaşır? (g = 10 m/s²; sıvı direnci ihmal edilir.)",
          "A solid ball of density {rc} g/cm³ is released from the bottom of a pool filled with liquid of density {rs} g/cm³, {h} m below the surface. If it rises with constant acceleration, how many seconds does it take to reach the surface? (g = 10 m/s²; neglect fluid drag.)",
          "Ein massiver Ball der Dichte {rc} g/cm³ wird am Boden eines mit Flüssigkeit der Dichte {rs} g/cm³ gefüllten Beckens, {h} m unter der Oberfläche, losgelassen. Steigt er mit konstanter Beschleunigung auf, nach wie vielen Sekunden erreicht er die Oberfläche? (g = 10 m/s²; Flüssigkeitswiderstand wird vernachlässigt.)")),
        steps: X((w) => [w("İvme: a = 10·(ρ_sıvı − ρ_cisim)/ρ_cisim = 10 · ({rs} − {rc}) / {rc} = {=10*(rs-rc)/rc:1} m/s².", "Acceleration: a = 10·(ρ_liquid − ρ_body)/ρ_body = 10 · ({rs} − {rc}) / {rc} = {=10*(rs-rc)/rc:1} m/s².", "Beschleunigung: a = 10·(ρ_Fl − ρ_Körper)/ρ_Körper = 10 · ({rs} − {rc}) / {rc} = {=10*(rs-rc)/rc:1} m/s²."),
          w("Durgun halden sabit ivmeli hareket: h = ½·a·t² → t = √(2h/a) = √(2 · {h} / {=10*(rs-rc)/rc:1}) = {=sqrt(2*h/(10*(rs-rc)/rc)):1} s.", "Constant acceleration from rest: h = ½·a·t² → t = √(2h/a) = √(2 · {h} / {=10*(rs-rc)/rc:1}) = {=sqrt(2*h/(10*(rs-rc)/rc)):1} s.", "Konstante Beschleunigung aus der Ruhe: h = ½·a·t² → t = √(2h/a) = √(2 · {h} / {=10*(rs-rc)/rc:1}) = {=sqrt(2*h/(10*(rs-rc)/rc)):1} s.")]) },
      { // k5 kütle ve hacim verilir
        vars: { p: { min: 1, max: 7 }, m: tab([[50], [80], [50], [80], [40], [50], [100]])(0), V: tab([[100], [100], [100], [100], [100], [100], [200]])(0), rs: tab([[1], [1], [0.8], [1.2], [1], [1.2], [0.9]])(0) }, unit: "m/s²",
        answer: "10 * (rs * V / m - 1)", distractors: ["10 * rs * V / m", "10 * (m / (rs * V) - 1)", "10 * (rs * V - m)", "10 * (1 - rs * V / m)"],
        figure: (v, f) => topFig(f, { kap: "beher", cls: v.rs > 1 ? "liq" : "liq2", ad: FC(f, "sıvı", "liquid", "Flüssigkeit"), cizim: (f2) => f2.cisimSekli(95, 136, 40, 24, "tahta"), et: ["m = " + f.n(v.m) + " g", "V = " + f.n(v.V) + " cm³", "ρ_s = " + f.n(v.rs) + " g/cm³"] }),
        text: X((w) => w("Kütlesi {m} g ve hacmi {V} cm³ olan bir tahta blok, özkütlesi {rs} g/cm³ olan bir sıvının içinde, kabın tabanında bir çıtayla tutulup bırakılıyor; blok tamamen sıvının içindeyken yukarı doğru hareket ediyor. Bloğun bu andaki ivmesi kaç m/s²'dir? (g = 10 m/s²; sıvı direnci ihmal edilir.)",
          "A wooden block of mass {m} g and volume {V} cm³ is held at the bottom of a vessel by a stick inside a liquid of density {rs} g/cm³ and released; while completely inside the liquid it moves upward. What is the acceleration of the block at this moment, in m/s²? (g = 10 m/s²; neglect fluid drag.)",
          "Ein Holzblock der Masse {m} g und des Volumens {V} cm³ wird in einer Flüssigkeit der Dichte {rs} g/cm³ am Gefäßboden mit einem Stab festgehalten und losgelassen; solange er ganz in der Flüssigkeit ist, bewegt er sich nach oben. Wie groß ist die Beschleunigung des Blocks in diesem Moment in m/s²? (g = 10 m/s²; Flüssigkeitswiderstand wird vernachlässigt.)")),
        steps: X((w) => [w("Kaldırma kuvveti F_k = ρ_sıvı·V·g = {rs} · {V} · 10 / 1000 = {=rs*V/100} N; ağırlık G = m·g = {m} · 10 / 1000 = {=m/100} N.", "Buoyant force F_b = ρ_liquid·V·g = {rs} · {V} · 10 / 1000 = {=rs*V/100} N; weight G = m·g = {m} · 10 / 1000 = {=m/100} N.", "Auftrieb F_A = ρ_Fl·V·g = {rs} · {V} · 10 / 1000 = {=rs*V/100} N; Gewichtskraft G = m·g = {m} · 10 / 1000 = {=m/100} N."),
          w("Net kuvvet = {=rs*V/100} − {=m/100} = {=(rs*V-m)/100} N; kütle {=m/1000} kg → a = {=(rs*V-m)/100} / {=m/1000} = {=10*(rs*V/m-1):1} m/s².", "Net force = {=rs*V/100} − {=m/100} = {=(rs*V-m)/100} N; mass {=m/1000} kg → a = {=(rs*V-m)/100} / {=m/1000} = {=10*(rs*V/m-1):1} m/s².", "Nettokraft = {=rs*V/100} − {=m/100} = {=(rs*V-m)/100} N; Masse {=m/1000} kg → a = {=(rs*V-m)/100} / {=m/1000} = {=10*(rs*V/m-1):1} m/s².")]) },
    ],
  });

  // ---------- 6) fiz9-kaldirma-dinamometre-derinlik-grafigi (zor): daldırılan silindirde okuma / kaldırma grafiği; her kurguda farklı düzenek ve grafik ----------
  // o: kap, cls (+cls2, lh2: ikinci katman), lh (px), ad, cy: [silindir üst y, boy px], pts, xmax, ymax, xticks, yticks, yLab, xLab, vet (hız yazısı: cisim sıvının üstünde iner)
  const grFig = (f, o) => {
    const s = f.svg(340, 202), gx = 164, gw = 150, gy = 26, gh = 112;
    s.add(f.kapSivi(14, 70, 88, 100, o.lh, { kind: o.kap, cls: o.cls, cls2: o.cls2, lh2: o.lh2 }), f.dinamometre(58, 4, ""), f.text(58, 190, o.ad, { cls: "mut", size: 10 }));
    s.add(f.line(58, 78, 58, o.cy[0]), f.cisimSekli(58, o.cy[0] + o.cy[1] / 2, 30, o.cy[1], "silindir"));
    if (o.vet) s.add(f.arrow(81, o.cy[0] - 28, 81, o.cy[0] - 4, "ln", 7), f.text(86, o.cy[0] - 15, o.vet, { a: "start", size: 10, halo: true }));
    s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.xmax, ymax: o.ymax, xticks: o.xticks, yticks: o.yticks, fx: (t) => f.n(t), fy: (t) => f.n(t), pts: o.pts }));
    s.add(f.text(168, 12, o.yLab, { a: "start", cls: "mut", size: 10 }), f.text(240, 186, o.xLab, { cls: "mut", size: 10 }));
    return s;
  };
  const gSteps = (a, b) => ({ tr: [a.tr, b.tr], en: [a.en, b.en], de: [a.de, b.de] });
  const yOku = (f) => FC(f, "dinamometre okuması (N)", "dynamometer reading (N)", "Kraftmesseranzeige (N)");
  const xDer = (f) => FC(f, "daldırma derinliği (cm)", "immersion depth (cm)", "Eintauchtiefe (cm)");
  // k1: cisim kaptaki sıvıdan uzun (A cm², H cm, D cm sıvı derinliği, ρ_cisim); su
  const GK1 = [[20, 8, 4, 2.7], [25, 8, 5, 2.5], [10, 10, 6, 2.7], [20, 10, 7, 2.5], [40, 6, 3, 2.7], [25, 10, 6, 2.7], [20, 6, 3, 2.5], [50, 6, 4, 2.7], [30, 10, 5, 2.5]];
  // k2: iki katmanlı sıvı (A, ρ_cisim); H = 6 cm, yağ (0,8) 3 cm, altında su (1)
  const GK2 = [[25, 2.7], [20, 1.5], [40, 2.5], [30, 2], [25, 1.2], [20, 3], [30, 7.8]];
  // k3: yüzen cisim (ρ_sıvı, d0 = okumanın sıfırlandığı derinlik, H)
  const GK3 = [[1.2, 5, 10], [1, 4, 10], [0.8, 5, 8], [1.25, 4, 10], [1, 7, 10], [1.2, 6, 10], [1.25, 6, 10], [1, 3, 10]];
  // k4: kaldırma kuvveti grafiği (ρ_sıvı, A, H, ρ_cisim)
  const GK4 = [[0.8, 25, 8, 2], [1, 20, 10, 2.7], [1.2, 25, 10, 2.5], [1.25, 20, 8, 2.5], [1, 20, 10, 7.8], [0.8, 25, 8, 8.9], [1.25, 20, 8, 3], [1, 25, 10, 1.5]];
  // k5: zaman grafiği (v cm/s, t1, t2, A, ρ_cisim); su
  const GK5 = [[2, 3, 6, 20, 2.7], [2, 2, 5, 25, 2.5], [1, 3, 8, 20, 7.8], [2, 4, 9, 40, 2.7], [2, 2, 5, 30, 2.7], [1, 2, 6, 50, 7.8], [2, 3, 7, 15, 2.5], [1, 3, 8, 35, 2.7]];
  QB.add({
    id: "fiz9-kaldirma-dinamometre-derinlik-grafigi", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "kaldirma-derinlik-grafik", outcome: "FİZ.9.3.5", beceri: ["FBAB7"], unit: "N",
    scenarios: [
      { // k1 cisim sıvıdan uzun: grafik tam batmadan biter
        vars: { p: { min: 1, max: 9 }, A: tab(GK1)(0), H: tab(GK1)(1), D: tab(GK1)(2), rc: tab(GK1)(3), G: "rc * A * H / 100", Gd: "rc * A * H / 100 - A * D / 100" },
        unit: "N", decimals: 2, answer: "G - (G - Gd) * H / D", distractors: ["Gd", "G - Gd", "G - (G - Gd) * D / H", "G - (G - Gd) * H"],
        figure: (v, f) => grFig(f, { kap: "kova", cls: "liq", lh: 5 * v.D, ad: FC(f, "su", "water", "Wasser"), cy: [170 - 5 * v.H, 5 * v.H], pts: [[0, v.G], [v.D, v.Gd]], xmax: v.D * 1.4, ymax: v.G * 1.15, xticks: [v.D], yticks: [v.G, v.Gd], yLab: yOku(f), xLab: xDer(f) }),
        text: X((w) => w("Yüksekliği {H} cm olan düzgün silindir biçimli bir cisim dinamometreye asılıp su dolu bir kaba taban yüzeyinden başlayarak yavaşça indiriliyor; kaptaki suyun derinliği silindirin yüksekliğinden küçüktür ve silindir kabın dibine değince daldırma durduruluyor. Dinamometre okumasının daldırma derinliğiyle değişimi grafikteki gibidir. Silindir, daha derin bir kapta tamamen suya batırılsaydı dinamometre kaç N gösterirdi?",
          "A uniform cylindrical body of height {H} cm hung from a dynamometer is lowered slowly, base first, into a container of water; the water is shallower than the cylinder is tall and lowering stops when the cylinder touches the bottom. The reading versus immersion depth is shown in the graph. What would the dynamometer read if the cylinder were fully immersed in water in a deeper container, in N?",
          "Ein gleichmäßiger zylindrischer Körper der Höhe {H} cm an einem Kraftmesser wird mit der Grundfläche voran langsam in ein Gefäß mit Wasser gesenkt; das Wasser ist niedriger als der Zylinder hoch ist, und beim Aufsetzen auf den Boden wird das Senken gestoppt. Die Anzeige in Abhängigkeit von der Eintauchtiefe zeigt das Diagramm. Was würde der Kraftmesser anzeigen, wenn der Zylinder in einem tieferen Gefäß vollständig in Wasser getaucht wäre, in N?")),
        steps: gSteps(
          { tr: "Okuma {D} cm derinlikte {=G} N'dan {=Gd} N'a düşmüş: her cm daldırmada kaldırma kuvveti {=(G-Gd)/D} N artar (batan hacim derinlikle orantılıdır).", en: "Over {D} cm the reading falls from {=G} N to {=Gd} N: each cm of immersion adds {=(G-Gd)/D} N of buoyant force (submerged volume is proportional to depth).", de: "Auf {D} cm fällt die Anzeige von {=G} N auf {=Gd} N: jeder cm Eintauchtiefe bringt {=(G-Gd)/D} N Auftrieb (das eingetauchte Volumen ist proportional zur Tiefe)." },
          { tr: "Tamamen batınca derinlik {H} cm: F_k = {=(G-Gd)/D} · {H} = {=(G-Gd)*H/D} N → okuma = {=G} − {=(G-Gd)*H/D} = {=G-(G-Gd)*H/D} N.", en: "Fully immersed the depth is {H} cm: F_b = {=(G-Gd)/D} · {H} = {=(G-Gd)*H/D} N → reading = {=G} − {=(G-Gd)*H/D} = {=G-(G-Gd)*H/D} N.", de: "Ganz eingetaucht beträgt die Tiefe {H} cm: F_A = {=(G-Gd)/D} · {H} = {=(G-Gd)*H/D} N → Anzeige = {=G} − {=(G-Gd)*H/D} = {=G-(G-Gd)*H/D} N." }) },
      { // k2 iki katmanlı sıvı (yağ üstte, su altta): iki eğimli kırılma
        vars: { p: { min: 1, max: 7 }, A: tab(GK2)(0), rc: tab(GK2)(1), G: "rc * A * 6 / 100", G1: "rc * A * 6 / 100 - 0.8 * A * 3 / 100", G2: "rc * A * 6 / 100 - 0.8 * A * 3 / 100 - A * 3 / 100" },
        unit: "g/cm³", decimals: 1, answer: "3 * G / (6 * (G1 - G2))", distractors: ["G / (G1 - G2)", "G / G2", "3 * G2 / (6 * (G1 - G2))", "3 * G / (6 * (G - G2))"],
        figure: (v, f) => grFig(f, { kap: "akvaryum", cls: "liq", lh: 40, cls2: "liq2", lh2: 24, ad: FC(f, "yağ (üstte) + su", "oil (on top) + water", "Öl (oben) + Wasser"), cy: [116, 48], pts: [[0, v.G], [3, v.G1], [6, v.G2], [9, v.G2]], xmax: 9, ymax: v.G * 1.15, xticks: [3, 6], yticks: [v.G, v.G1, v.G2], yLab: yOku(f), xLab: xDer(f) }),
        text: X((w) => w("Yüksekliği 6 cm olan düzgün silindir biçimli bir cisim dinamometreye asılıp bir kaba taban yüzeyinden başlayarak yavaşça indiriliyor. Kapta üstte kalınlığı 3 cm olan, özkütlesi 0,8 g/cm³ olan bir yağ katmanı, altında ise özkütlesi 1 g/cm³ olan su vardır. Dinamometre okumasının daldırma derinliğiyle değişimi grafikteki gibidir. Cismin özkütlesi kaç g/cm³'tür? (g = 10 N/kg)",
          "A uniform cylindrical body of height 6 cm hung from a dynamometer is lowered slowly, base first, into a container holding a 3 cm layer of oil (density 0.8 g/cm³) on top of water (density 1 g/cm³). The reading versus immersion depth is shown in the graph. What is the density of the body, in g/cm³? (g = 10 N/kg)",
          "Ein gleichmäßiger zylindrischer Körper der Höhe 6 cm an einem Kraftmesser wird mit der Grundfläche voran langsam in ein Gefäß gesenkt, das oben eine 3 cm dicke Ölschicht (Dichte 0,8 g/cm³) über Wasser (Dichte 1 g/cm³) enthält. Die Anzeige in Abhängigkeit von der Eintauchtiefe zeigt das Diagramm. Wie groß ist die Dichte des Körpers in g/cm³? (g = 10 N/kg)")),
        steps: gSteps(
          { tr: "Okuma 3 cm'den 6 cm'e kadar (suda batan 3 cm'lik kısım) {=G1} N'dan {=G2} N'a düşüyor: bu 3 cm'de ek kaldırma kuvveti {=G1-G2} N. Su için 1 g/cm³ → kesit alanı A = {=(G1-G2)*100/3} cm² (F = ρ·A·x·g).", en: "From 3 cm to 6 cm (the extra 3 cm that enters water) the reading falls from {=G1} N to {=G2} N: extra buoyancy {=G1-G2} N. For water (1 g/cm³) the base area is A = {=(G1-G2)*100/3} cm² (F = ρ·A·x·g).", de: "Von 3 cm bis 6 cm (die zusätzlichen 3 cm im Wasser) fällt die Anzeige von {=G1} N auf {=G2} N: zusätzlicher Auftrieb {=G1-G2} N. Für Wasser (1 g/cm³) ist die Grundfläche A = {=(G1-G2)*100/3} cm² (F = ρ·A·x·g)." },
          { tr: "V = A · 6 = {=(G1-G2)*100/3*6} cm³; G = {=G} N → m = {=G*100} g. ρ = m/V = {=3*G/(6*(G1-G2)):1} g/cm³.", en: "V = A · 6 = {=(G1-G2)*100/3*6} cm³; G = {=G} N → m = {=G*100} g. ρ = m/V = {=3*G/(6*(G1-G2)):1} g/cm³.", de: "V = A · 6 = {=(G1-G2)*100/3*6} cm³; G = {=G} N → m = {=G*100} g. ρ = m/V = {=3*G/(6*(G1-G2)):1} g/cm³." }) },
      { // k3 yüzen cisim: okuma sıfırlanıp sıfırda kalır
        vars: { p: { min: 1, max: 8 }, rs: tab(GK3)(0), d0: tab(GK3)(1), H: tab(GK3)(2), rc: "rs * d0 / H", G: "rs * d0 / H * 20 * H / 100" },
        unit: "g/cm³", decimals: 2, answer: "rs * d0 / H", distractors: ["rs * H / d0", "d0 / H", "rs * (H - d0) / H", "rs + d0 / H"],
        figure: (v, f) => grFig(f, { kap: "beher", cls: "liq", lh: 64, ad: FC(f, "sıvı", "liquid", "Flüssigkeit"), cy: [106 + 5 * v.d0 - 5 * v.H, 5 * v.H], pts: [[0, v.G], [v.d0, 0], [v.d0 * 2, 0]], xmax: v.d0 * 2, ymax: v.G * 1.15, xticks: [v.d0], yticks: [v.G], yLab: yOku(f), xLab: xDer(f) }),
        text: X((w) => w("Yüksekliği {H} cm olan düzgün silindir biçimli bir cisim dinamometreye asılıp özkütlesi {rs} g/cm³ olan bir sıvıya taban yüzeyinden başlayarak yavaşça indiriliyor. Dinamometre okuması grafikteki gibi değişiyor: belli bir derinlikte okuma sıfıra iniyor (ip gevşiyor) ve cisim yüzmeye başlıyor. Cismin özkütlesi kaç g/cm³'tür?",
          "A uniform cylindrical body of height {H} cm hung from a dynamometer is lowered slowly, base first, into a liquid of density {rs} g/cm³. The reading changes as in the graph: at a certain depth it reaches zero (the string goes slack) and the body starts to float. What is the density of the body, in g/cm³?",
          "Ein gleichmäßiger zylindrischer Körper der Höhe {H} cm an einem Kraftmesser wird mit der Grundfläche voran langsam in eine Flüssigkeit der Dichte {rs} g/cm³ gesenkt. Die Anzeige ändert sich wie im Diagramm: Bei einer bestimmten Tiefe erreicht sie null (das Seil wird schlaff) und der Körper beginnt zu schwimmen. Wie groß ist die Dichte des Körpers in g/cm³?")),
        steps: gSteps(
          { tr: "Okuma {d0} cm derinlikte sıfır oluyor: cisim yüzüyor, kaldırma kuvveti ağırlığa eşit ve batan kısmın yüksekliği {d0} cm.", en: "The reading reaches zero at a depth of {d0} cm: the body floats, the buoyant force equals the weight, and the submerged height is {d0} cm.", de: "Die Anzeige erreicht bei {d0} cm Tiefe null: Der Körper schwimmt, der Auftrieb gleicht der Gewichtskraft und die eingetauchte Höhe beträgt {d0} cm." },
          { tr: "ρ_cisim · A · {H} · g = ρ_sıvı · A · {d0} · g → ρ_cisim = {rs} · {d0} / {H} = {=rs*d0/H:2} g/cm³.", en: "ρ_body · A · {H} · g = ρ_liquid · A · {d0} · g → ρ_body = {rs} · {d0} / {H} = {=rs*d0/H:2} g/cm³.", de: "ρ_Körper · A · {H} · g = ρ_Fl · A · {d0} · g → ρ_Körper = {rs} · {d0} / {H} = {=rs*d0/H:2} g/cm³." }) },
      { // k4 y ekseni kaldırma kuvveti (yükselen grafik)
        vars: { p: { min: 1, max: 8 }, rs: tab(GK4)(0), A: tab(GK4)(1), H: tab(GK4)(2), rc: tab(GK4)(3), Fm: "rs * A * H / 100", G: "rc * A * H / 100" },
        unit: "g/cm³", decimals: 2, answer: "rs * G / Fm", distractors: ["rs * Fm / G", "G / Fm", "rs * (G - Fm) / Fm", "rs * G / (G - Fm)"],
        figure: (v, f) => grFig(f, { kap: "akvaryum", cls: "liq3", lh: 64, ad: FC(f, "sıvı", "liquid", "Flüssigkeit"), cy: [76, 5 * v.H], pts: [[0, 0], [v.H, v.Fm], [v.H * 1.6, v.Fm]], xmax: v.H * 1.6, ymax: v.Fm * 1.3, xticks: [v.H], yticks: [v.Fm], yLab: FC(f, "kaldırma kuvveti (N)", "buoyant force (N)", "Auftriebskraft (N)"), xLab: xDer(f) }),
        text: X((w) => w("Ağırlığı {G} N olan düzgün silindir biçimli bir cisim dinamometreye asılıp özkütlesi {rs} g/cm³ olan bir sıvıya taban yüzeyinden başlayarak yavaşça daldırılıyor. Cisme etki eden kaldırma kuvvetinin daldırma derinliğiyle değişimi grafikteki gibidir. Cismin özkütlesi kaç g/cm³'tür?",
          "A uniform cylindrical body of weight {G} N hung from a dynamometer is lowered slowly, base first, into a liquid of density {rs} g/cm³. The buoyant force on the body versus immersion depth is shown in the graph. What is the density of the body, in g/cm³?",
          "Ein gleichmäßiger zylindrischer Körper der Gewichtskraft {G} N an einem Kraftmesser wird mit der Grundfläche voran langsam in eine Flüssigkeit der Dichte {rs} g/cm³ getaucht. Die Auftriebskraft in Abhängigkeit von der Eintauchtiefe zeigt das Diagramm. Wie groß ist die Dichte des Körpers in g/cm³?")),
        steps: gSteps(
          { tr: "Kaldırma kuvveti derinlikle artıp cisim tamamen batınca ({H} cm'den sonra) sabitleniyor: F_k = {=Fm} N.", en: "The buoyant force increases with depth and becomes constant once the body is fully submerged (after {H} cm): F_b = {=Fm} N.", de: "Die Auftriebskraft nimmt mit der Tiefe zu und bleibt konstant, sobald der Körper ganz eingetaucht ist (ab {H} cm): F_A = {=Fm} N." },
          { tr: "G/F_k = ρ_cisim/ρ_sıvı → ρ_cisim = {rs} · {=G} / {=Fm} = {=rs*G/Fm:2} g/cm³.", en: "G/F_b = ρ_body/ρ_liquid → ρ_body = {rs} · {=G} / {=Fm} = {=rs*G/Fm:2} g/cm³.", de: "G/F_A = ρ_Körper/ρ_Fl → ρ_Körper = {rs} · {=G} / {=Fm} = {=rs*G/Fm:2} g/cm³." }) },
      { // k5 x ekseni zaman: cisim sabit hızla iniyor
        vars: { p: { min: 1, max: 8 }, v: tab(GK5)(0), t1: tab(GK5)(1), t2: tab(GK5)(2), A: tab(GK5)(3), rc: tab(GK5)(4), G: "rc * A * v * (t2 - t1) / 100", G2: "rc * A * v * (t2 - t1) / 100 - A * v * (t2 - t1) / 100" },
        unit: "cm²", decimals: 0, answer: "(G - G2) * 100 / (v * (t2 - t1))", distractors: ["(G - G2) * 100 / (t2 - t1)", "(G - G2) * 100 / v", "(G - G2) * 10 / (v * (t2 - t1))", "G * 100 / (v * (t2 - t1))"],
        figure: (v, f) => grFig(f, { kap: "havuz", cls: "liq", lh: 64, ad: FC(f, "su", "water", "Wasser"), cy: [60, 5 * v.v * (v.t2 - v.t1)], vet: f.n(v.v) + " cm/s", pts: [[0, v.G], [v.t1, v.G], [v.t2, v.G2], [v.t2 * 1.4, v.G2]], xmax: v.t2 * 1.4, ymax: v.G * 1.15, xticks: [v.t1, v.t2], yticks: [v.G, v.G2], yLab: yOku(f), xLab: FC(f, "zaman (s)", "time (s)", "Zeit (s)") }),
        text: X((w) => w("Düzgün silindir biçimli bir cisim dinamometreye asılıp su dolu bir kabın üstünden sabit {v} cm/s hızla aşağı indiriliyor (taban yüzeyi önde). Dinamometre okumasının zamanla değişimi grafikteki gibidir. Silindirin taban alanı kaç cm²'dir? (suyun özkütlesi 1 g/cm³, g = 10 N/kg)",
          "A uniform cylindrical body hung from a dynamometer is lowered at a constant {v} cm/s into a container of water from above (base first). The reading versus time is shown in the graph. What is the base area of the cylinder, in cm²? (density of water 1 g/cm³, g = 10 N/kg)",
          "Ein gleichmäßiger zylindrischer Körper an einem Kraftmesser wird mit konstant {v} cm/s von oben in ein Gefäß mit Wasser gesenkt (Grundfläche voran). Die Anzeige in Abhängigkeit von der Zeit zeigt das Diagramm. Wie groß ist die Grundfläche des Zylinders in cm²? (Dichte von Wasser 1 g/cm³, g = 10 N/kg)")),
        steps: gSteps(
          { tr: "Okuma {t1} s'de düşmeye başlıyor (cisim suya değiyor), {t2} s'de sabitleniyor (tamamen batık): daldırma süresi {=t2-t1} s → yükseklik H = {v} · {=t2-t1} = {=v*(t2-t1)} cm.", en: "The reading starts to fall at {t1} s (the body touches the water) and becomes constant at {t2} s (fully submerged): immersion time {=t2-t1} s → height H = {v} · {=t2-t1} = {=v*(t2-t1)} cm.", de: "Die Anzeige beginnt bei {t1} s zu fallen (Körper berührt das Wasser) und wird bei {t2} s konstant (ganz eingetaucht): Eintauchzeit {=t2-t1} s → Höhe H = {v} · {=t2-t1} = {=v*(t2-t1)} cm." },
          { tr: "F_k = {=G} − {=G2} = {=G-G2} N = ρ·A·H·g → A = {=G-G2} / (1000 · {=v*(t2-t1)/100} · 10) m² → A = {=(G-G2)*100/(v*(t2-t1))} cm².", en: "F_b = {=G} − {=G2} = {=G-G2} N = ρ·A·H·g → A = {=(G-G2)*100/(v*(t2-t1))} cm².", de: "F_A = {=G} − {=G2} = {=G-G2} N = ρ·A·H·g → A = {=(G-G2)*100/(v*(t2-t1))} cm²." }) },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
