// FİZİK · enerji (11. sınıf, açık uçlu) — aile-28 (#40): sürtünmeyle durma mesafesi (iş–enerji teoremi)
// ve ipe bağlı salınan cisimde mekanik enerjinin korunumu.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile28.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  // Seçenek sırasını kurguya göre döndürür: rot = 0/1/2, doğru seçeneğin yeri ans değişkeninde.
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // ---------- ortak şekil: yatay zeminde yavaşlayan cisim ----------
  // o: {zem, ciz (sol x, zemin y → svg parçası, cismin ön x'ini döndürür), ppm (px/m), bilgi [satırlar]}
  const durFig = (f, v, o) => {
    const s = f.svg(340, 150), yz = 104, x0 = 22;
    s.add(f.zemin(o.zem, 8, 332, yz));
    const on = o.ciz(s, x0, yz);
    s.add(f.arrow(on + 6, yz - o.okY, on + 62, yz - o.okY, "ln", 8), f.text(on + 34, yz - o.okY - 13, "v = " + f.n(v.v) + " m/s", { halo: true }));
    s.add(f.line(on, yz + 4, on, yz + 22, "dash"), f.dimH(on, on + v.x * o.ppm, yz + 22, "x = " + f.n(v.x) + " m", true, true));
    o.bilgi.forEach((t, i) => s.add(f.text(326, 18 + i * 18, t, { a: "end", cls: "mut", halo: true })));
    return s;
  };

  // ---------- Aile "enerji-durma-mesafesi" (11 | enerji | açık uçlu) ----------
  const BIR = { tr: "{if:k == 1|J|kJ}", en: "{if:k == 1|J|kJ}", de: "{if:k == 1|J|kJ}" };
  QB.add({
    id: "fiz11-enerji-durma-mesafesi-acik", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-durma-mesafesi",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "J", answer: "E / k", decimals: 2,
        text: L3("Yavaşlama başladığı andaki kinetik enerjiyi " + BIR.tr + " biriminde bulunuz.", "What is the kinetic energy at the moment the slowing down starts, in " + BIR.en + "?", "Wie groß ist die kinetische Energie zu Beginn des Abbremsens in " + BIR.de + "?"),
        solution: L3("E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=E/k:2} " + BIR.tr + ".", "E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=E/k:2} " + BIR.en + ".", "E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=E/k:2} " + BIR.de + ".") },
      { kind: "number", points: 3, unit: "m", answer: "E / F", decimals: 1,
        text: L3("Durana kadar alınan yol kaç m'dir?", "How far does it travel before it stops, in m?", "Welchen Weg legt es bis zum Stillstand zurück, in m?"),
        partial: [{ points: 1, text: L3("İş–enerji teoremini F·d = E<sub>k</sub> biçiminde yazar.", "Writes the work–energy theorem as F·d = E<sub>k</sub>.", "Schreibt den Arbeit-Energie-Satz als F·d = E<sub>k</sub> auf.") }],
        solution: L3("Yavaşlatan kuvvet F = {=F:2} N sabittir; tüm kinetik enerjiyi bu kuvvetin işi tüketir: F·d = E<sub>k</sub> ⇒ d = {=E:2} / {=F:2} = {=E/F:1} m.",
          "The retarding force F = {=F:2} N is constant, and its work removes all the kinetic energy: F·d = E<sub>k</sub> ⇒ d = {=E:2} / {=F:2} = {=E/F:1} m.",
          "Die bremsende Kraft F = {=F:2} N ist konstant, ihre Arbeit verbraucht die gesamte kinetische Energie: F·d = E<sub>k</sub> ⇒ d = {=E:2} / {=F:2} = {=E/F:1} m.") },
      { kind: "number", points: 2, unit: "J", answer: "F * x / k", decimals: 2,
        text: L3("Hareketin ilk {x} m'sinde yavaşlatan kuvvetin ısıya dönüştürdüğü enerjiyi " + BIR.tr + " biriminde bulunuz.", "How much energy does the retarding force turn into heat over the first {x} m, in " + BIR.en + "?", "Wie viel Energie wandelt die bremsende Kraft auf den ersten {x} m in Wärme um, in " + BIR.de + "?"),
        solution: L3("Isıya dönüşen enerji, kuvvetin işinin büyüklüğüdür: F·x = {=F:2} · {x} = {=F*x/k:2} " + BIR.tr + ".", "The heat equals the magnitude of the force's work: F·x = {=F:2} · {x} = {=F*x/k:2} " + BIR.en + ".", "Die Wärme ist gleich dem Betrag der Arbeit der Kraft: F·x = {=F:2} · {x} = {=F*x/k:2} " + BIR.de + ".") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("İki katına çıkar", "It doubles", "Er verdoppelt sich"), L3("Dört katına çıkar", "It becomes four times as long", "Er vervierfacht sich"), L3("Değişmez", "It stays the same", "Er bleibt gleich")),
        text: L3("Yavaşlatan kuvvet aynı kalıp başlangıç hızı iki katına çıkarılsaydı durma yolu nasıl değişirdi?", "If the retarding force stayed the same but the initial speed were doubled, how would the stopping distance change?", "Wie würde sich der Anhalteweg ändern, wenn die bremsende Kraft gleich bliebe, die Anfangsgeschwindigkeit aber verdoppelt würde?"),
        solution: L3("d = ½·m·v² / F; hız iki katına çıkınca v² ve dolayısıyla d dört katına çıkar.", "d = ½·m·v² / F; doubling the speed makes v², and so d, four times as large.", "d = ½·m·v² / F; bei doppelter Geschwindigkeit werden v² und damit d viermal so groß.") },
    ],
    scenarios: [
      { // k1 otomobil, kuru asfalt, kilitli tekerlek
        vars: { rot: "0", ans: "2", k: "1000", m: { values: [1000, 1200, 1400, 1500] }, v: { values: [15, 20, 25] }, x: { values: [5, 10] },
          F: "7 * m", E: "0.5 * m * v * v" },
        where: "x < E / F",
        figure: (v, f) => durFig(f, v, { zem: "beton", ppm: 14, okY: 40, bilgi: ["μ = 0,7"],
          ciz: (s, x0, yz) => { s.add(f.car(x0, yz, 62)); return x0 + 62; } }),
        text: X((w) => w("{m} kg kütleli bir otomobil kuru asfalt yolda {v} m/s hızla giderken sürücü ani fren yapıyor; tekerlekler kilitlenip asfalt üzerinde kayıyor. Lastikle asfalt arasındaki kinetik sürtünme katsayısı 0,7'dir. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², hava direnci önemsiz)",
          "A car of mass {m} kg is travelling at {v} m/s on a dry asphalt road when the driver brakes hard; the wheels lock and skid on the asphalt. The coefficient of kinetic friction between tyre and asphalt is 0.7. Answer the questions below. (g = 10 m/s², air resistance negligible)",
          "Ein Auto der Masse {m} kg fährt mit {v} m/s auf trockenem Asphalt, als die Fahrerin eine Vollbremsung macht; die Räder blockieren und rutschen über den Asphalt. Die Gleitreibungszahl zwischen Reifen und Asphalt beträgt 0,7. Beantworte die folgenden Fragen. (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
      },
      { // k2 buz pistinde hokey diski
        vars: { rot: "1", ans: "1", k: "1", m: "0.17", v: { values: [6, 7, 8, 9, 10] }, x: { values: [4, 5, 8] }, F: "0.1 * m * 10", E: "0.5 * m * v * v" },
        where: "x < E / F",
        figure: (v, f) => durFig(f, v, { zem: "buz", ppm: 22, okY: 22, bilgi: ["m = 0,17 kg", "μ = 0,1"],
          ciz: (s, x0, yz) => { s.add(f.nesne("puck", x0, yz - 12, 26, 12)); return x0 + 26; } }),
        text: X((w) => w("Bir hokey oyuncusu 0,17 kg kütleli diske vurduktan sonra disk buz üzerinde {v} m/s hızla kaymaya başlıyor. Diskle buz arasındaki kinetik sürtünme katsayısı 0,1'dir ve diske başka yatay kuvvet etki etmiyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
          "After a hockey player strikes the 0.17 kg puck, it starts sliding over the ice at {v} m/s. The coefficient of kinetic friction between puck and ice is 0.1, and no other horizontal force acts on the puck. Answer the questions below. (g = 10 m/s²)",
          "Nachdem ein Eishockeyspieler den Puck der Masse 0,17 kg geschlagen hat, gleitet dieser mit {v} m/s über das Eis. Die Gleitreibungszahl zwischen Puck und Eis beträgt 0,1, und keine weitere waagerechte Kraft wirkt auf den Puck. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
      },
      { // k3 karda kızak (çocuk + kızak)
        vars: { rot: "2", ans: "3", k: "1", m: { values: [30, 35, 40, 45] }, v: { values: [4, 5, 6] }, x: { values: [2, 3, 4] }, F: "0.1 * m * 10", E: "0.5 * m * v * v" },
        where: "x < E / F",
        figure: (v, f) => durFig(f, v, { zem: "kar", ppm: 26, okY: 30, bilgi: ["m = " + f.n(v.m) + " kg", "μ = 0,1"],
          ciz: (s, x0, yz) => { s.add(f.nesne("sled", x0, yz - 22, 52, 22)); return x0 + 58; } }),
        text: X((w) => w("Bir çocuk kızağıyla karlı bir yokuştan inip düz ve yatay karlı alana {v} m/s hızla giriyor. Çocuk ile kızağın toplam kütlesi {m} kg, kızakla kar arasındaki kinetik sürtünme katsayısı 0,1'dir. Aşağıdaki soruları, kızağın düz alana girdiği andan başlayarak cevaplayınız. (g = 10 m/s²)",
          "A child slides down a snowy slope on a sled and enters a flat, level snowfield at {v} m/s. The child and sled together have a mass of {m} kg, and the coefficient of kinetic friction between sled and snow is 0.1. Answer the questions below, starting from the moment the sled enters the flat ground. (g = 10 m/s²)",
          "Ein Kind fährt mit dem Schlitten einen verschneiten Hang hinunter und erreicht mit {v} m/s eine ebene, waagerechte Schneefläche. Kind und Schlitten haben zusammen die Masse {m} kg, die Gleitreibungszahl zwischen Schlitten und Schnee beträgt 0,1. Beantworte die folgenden Fragen ab dem Moment, in dem der Schlitten die ebene Fläche erreicht. (g = 10 m/s²)")),
      },
      { // k4 depoda itilip bırakılan koli
        vars: { rot: "1", ans: "1", k: "1", m: { values: [10, 12, 15, 20] }, v: { values: [3, 4, 5] }, x: "0.5", F: "0.4 * m * 10", E: "0.5 * m * v * v" },
        figure: (v, f) => durFig(f, v, { zem: "parke", ppm: 70, okY: 30, bilgi: ["m = " + f.n(v.m) + " kg", "μ = 0,4"],
          ciz: (s, x0, yz) => { s.add(f.nesne("parcel", x0, yz - 30, 40, 30)); return x0 + 40; } }),
        text: X((w) => w("Bir depo görevlisi {m} kg kütleli bir koliyi ahşap zeminde iterek hızlandırıyor ve koli {v} m/s hıza ulaştığı anda elini çekiyor. Koliyle zemin arasındaki kinetik sürtünme katsayısı 0,4'tür. Aşağıdaki soruları, görevlinin elini çektiği andan başlayarak cevaplayınız. (g = 10 m/s²)",
          "A warehouse worker pushes a parcel of mass {m} kg across a wooden floor and lets go at the moment it reaches {v} m/s. The coefficient of kinetic friction between parcel and floor is 0.4. Answer the questions below, starting from the moment the worker lets go. (g = 10 m/s²)",
          "Ein Lagerarbeiter schiebt ein Paket der Masse {m} kg über einen Holzboden und lässt es los, sobald es {v} m/s erreicht. Die Gleitreibungszahl zwischen Paket und Boden beträgt 0,4. Beantworte die folgenden Fragen ab dem Moment des Loslassens. (g = 10 m/s²)")),
      },
      { // k5 tramvay: sabit fren kuvveti verilir (sürtünme katsayısı yok)
        vars: { rot: "2", ans: "3", k: "1000", m: { values: [30000, 36000, 40000] }, v: { values: [10, 12, 15] }, Fk: { values: [60, 72, 90] }, x: { values: [5, 10] },
          F: "Fk * 1000", E: "0.5 * m * v * v" },
        where: "x < E / F",
        figure: (v, f) => durFig(f, v, { zem: "ray", ppm: 7, okY: 48, bilgi: ["m = " + f.n(v.m / 1000) + " t", f.t({ tr: "F_{fren}", en: "F_{brake}", de: "F_{Brems}" }) + " = " + f.n(v.Fk) + " kN"],
          ciz: (s, x0, yz) => { s.add(f.nesne("wagon", x0, yz - 40, 96, 40), f.rect(x0 + 10, yz - 34, 16, 12, "thin"), f.rect(x0 + 40, yz - 34, 16, 12, "thin"), f.rect(x0 + 70, yz - 34, 16, 12, "thin")); return x0 + 96; } }),
        text: X((w) => w("{=m/1000:0} ton kütleli bir tramvay düz ve yatay rayda {v} m/s hızla giderken vatman fren yapıyor. Frenler tramvaya hareket yönüne zıt, büyüklüğü {Fk} kN olan sabit bir kuvvet uyguluyor; başka yatay kuvvetler önemsizdir. Aşağıdaki soruları cevaplayınız.",
          "A tram of mass {=m/1000:0} tonnes is moving at {v} m/s on a straight, level track when the driver applies the brakes. The brakes exert a constant force of {Fk} kN on the tram, opposite to its motion; other horizontal forces are negligible. Answer the questions below.",
          "Eine Straßenbahn der Masse {=m/1000:0} t fährt mit {v} m/s auf geradem, waagerechtem Gleis, als der Fahrer bremst. Die Bremsen üben eine konstante Kraft von {Fk} kN entgegen der Bewegungsrichtung aus; andere waagerechte Kräfte sind vernachlässigbar. Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- Aile "enerji-sarkac-acik" (11 | enerji | açık uçlu) ----------
  // c = cos θ (ders kitabı değerleri: cos 37° = 0,8, cos 53° = 0,6, cos 60° = 0,5); v0 = alt noktaya doğru ilk hız (yalnız k5).
  // ipli salınım şekli: tavan, askı noktası (px, py), düşey kesikli çizgi, ip (aci > 0 sağa, < 0 sola), açı yayı ve etiketler.
  // cisim(bx, by, ux, uy): ipin ucundaki cismi çizer (ux, uy: askıdan uca birim vektör). Döndürür: {s, bx, by}.
  const ipSalinim = (f, o) => {
    const a = (o.aci * Math.PI) / 180, sg = o.aci > 0 ? 1 : -1, ux = Math.sin(a), uy = Math.cos(a);
    const bx = o.px + o.Lp * ux, by = o.py + o.Lp * uy, R = o.R || 34, W = o.tavanW || 40, s = f.svg(o.W || 330, o.H);
    s.add(f.tavan(o.px - W, o.px + W, o.py), f.line(o.px, o.py, o.px, o.py + o.Lp + 10, "dash"), f.line(o.px, o.py, bx, by), f.dot(o.px, o.py, 2.5),
      f.path(`M${o.px},${o.py + R} A${R},${R} 0 0 ${sg > 0 ? 0 : 1} ${(o.px + R * ux).toFixed(1)},${(o.py + R * uy).toFixed(1)}`, "thin"),
      f.text(o.px - sg * 6, o.py + R + 6, "θ = " + o.aci * sg + "°", { a: sg > 0 ? "end" : "start", cls: "mut", halo: true }));
    const yL = o.py + 0.5 * o.Lp * uy;
    s.add(f.text(o.px + 0.5 * o.Lp * ux + sg * 14, yL, o.Let, { a: sg > 0 ? "start" : "end", halo: true }));
    s.add(...o.cisim(bx, by, ux, uy));
    return { s, bx, by };
  };
  QB.add({
    id: "fiz11-enerji-sarkac-ip-acik", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-sarkac-acik",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "m", answer: "L * (1 - c)", decimals: 2,
        text: L3("Başlangıç konumunun, yörüngenin en alt noktasına göre yüksekliği kaç m'dir?", "How high is the starting position above the lowest point of the path, in m?", "Wie hoch liegt die Startposition über dem tiefsten Punkt der Bahn, in m?"),
        solution: L3("Askı noktasından düşey uzaklık L·cos θ olduğundan h = L − L·cos θ = {L} · (1 − {c}) = {=L*(1-c):2} m.", "The vertical distance from the pivot is L·cos θ, so h = L − L·cos θ = {L} · (1 − {c}) = {=L*(1-c):2} m.", "Der senkrechte Abstand zum Aufhängepunkt ist L·cos θ, also h = L − L·cos θ = {L} · (1 − {c}) = {=L*(1-c):2} m.") },
      { kind: "number", points: 2, unit: "J", answer: "m * 10 * L * (1 - c) + 0.5 * m * v0 * v0", decimals: 0,
        text: L3("Cisim en alt noktadan geçerken kinetik enerjisi kaç J'dür?", "What is the kinetic energy as it passes through the lowest point, in J?", "Wie groß ist die kinetische Energie beim Durchgang durch den tiefsten Punkt, in J?"),
        partial: [{ points: 1, text: L3("Potansiyel enerji kaybının kinetik enerjiye dönüştüğünü yazar.", "States that the loss of potential energy becomes kinetic energy.", "Gibt an, dass der Verlust an potenzieller Energie zu kinetischer Energie wird.") }],
        solution: L3("Sürtünme yok; mekanik enerji korunur: E<sub>k</sub> = {if:v0 > 0|½·m·v₀² + |}m·g·h = {if:v0 > 0|{=0.5*m*v0*v0:1} + |}{m} · 10 · {=L*(1-c):2} = {=m*10*L*(1-c)+0.5*m*v0*v0:2} J.",
          "No friction, so mechanical energy is conserved: E<sub>k</sub> = {if:v0 > 0|½·m·v₀² + |}m·g·h = {if:v0 > 0|{=0.5*m*v0*v0:1} + |}{m} · 10 · {=L*(1-c):2} = {=m*10*L*(1-c)+0.5*m*v0*v0:2} J.",
          "Keine Reibung, die mechanische Energie bleibt erhalten: E<sub>k</sub> = {if:v0 > 0|½·m·v₀² + |}m·g·h = {if:v0 > 0|{=0.5*m*v0*v0:1} + |}{m} · 10 · {=L*(1-c):2} = {=m*10*L*(1-c)+0.5*m*v0*v0:2} J.") },
      { kind: "number", points: 2, unit: "m/s", answer: "sqrt(20 * L * (1 - c) + v0 * v0)", decimals: 2,
        text: L3("Cisim en alt noktadan kaç m/s hızla geçer?", "At what speed does it pass through the lowest point, in m/s?", "Mit welcher Geschwindigkeit durchläuft es den tiefsten Punkt, in m/s?"),
        solution: L3("½·m·v² = E<sub>k</sub> ⇒ v = √({if:v0 > 0|v₀² + |}2·g·h) = √({if:v0 > 0|{=v0*v0:0} + |}{=20*L*(1-c):1}) ≈ {=sqrt(20*L*(1-c)+v0*v0):2} m/s.",
          "½·m·v² = E<sub>k</sub> ⇒ v = √({if:v0 > 0|v₀² + |}2·g·h) = √({if:v0 > 0|{=v0*v0:0} + |}{=20*L*(1-c):1}) ≈ {=sqrt(20*L*(1-c)+v0*v0):2} m/s.",
          "½·m·v² = E<sub>k</sub> ⇒ v = √({if:v0 > 0|v₀² + |}2·g·h) = √({if:v0 > 0|{=v0*v0:0} + |}{=20*L*(1-c):1}) ≈ {=sqrt(20*L*(1-c)+v0*v0):2} m/s.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Artar", "It increases", "Sie nimmt zu"), L3("Azalır", "It decreases", "Sie nimmt ab"), L3("Değişmez", "It stays the same", "Sie bleibt gleich")),
        text: L3("Diğer her şey aynı kalıp yalnız salınan kütle iki katına çıkarılsaydı en alt noktadaki hız nasıl değişirdi?", "If everything else stayed the same and only the swinging mass were doubled, how would the speed at the lowest point change?", "Wie würde sich die Geschwindigkeit im tiefsten Punkt ändern, wenn alles andere gleich bliebe und nur die schwingende Masse verdoppelt würde?"),
        solution: L3("Enerji denkleminde m her terimde bulunur ve sadeleşir: v = √({if:v0 > 0|v₀² + |}2·g·h) kütleye bağlı değildir.", "m appears in every term of the energy equation and cancels: v = √({if:v0 > 0|v₀² + |}2·g·h) does not depend on the mass.", "m kommt in jedem Term der Energiegleichung vor und kürzt sich: v = √({if:v0 > 0|v₀² + |}2·g·h) hängt nicht von der Masse ab.") },
    ],
    scenarios: [
      { // k1 parkta salıncak
        vars: { rot: "0", ans: "3", c: "0.5", v0: "0", L: { values: [2.5, 3.6] }, m: { values: [25, 30, 35] } },
        figure: (v, f) => ipSalinim(f, { px: 110, py: 22, Lp: 54 * v.L, aci: 60, H: 54 * v.L + 44, tavanW: 50, Let: "L = " + f.n(v.L) + " m",
          cisim: (bx, by, ux, uy) => [f.rect(bx - 15, by - 3, 30, 7, "obj", 2), f.text(bx + 16, by + 18, "m = " + f.n(v.m) + " kg", { a: "start", halo: true })] }).s,
        text: X((w) => w("Parktaki bir salıncağın halatlarının boyu {L} m'dir. {m} kg kütleli bir çocuk salıncağa oturuyor; arkadaşı salıncağı halatlar düşeyle 60° açı yapana kadar geri çekip ilk hızsız bırakıyor. Sürtünme ve hava direnci önemsizdir; salıncak oturağının kütlesini ve boyutlarını ihmal ediniz. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², cos 60° = 0,5)",
          "The ropes of a playground swing are {L} m long. A child of mass {m} kg sits on the swing; a friend pulls it back until the ropes make 60° with the vertical and releases it from rest. Friction and air resistance are negligible; ignore the mass and size of the seat. Answer the questions below. (g = 10 m/s², cos 60° = 0.5)",
          "Die Seile einer Spielplatzschaukel sind {L} m lang. Ein Kind der Masse {m} kg setzt sich darauf; ein Freund zieht die Schaukel zurück, bis die Seile 60° mit der Senkrechten bilden, und lässt sie ohne Anfangsgeschwindigkeit los. Reibung und Luftwiderstand sind vernachlässigbar; Masse und Größe des Sitzes werden vernachlässigt. Beantworte die folgenden Fragen. (g = 10 m/s², cos 60° = 0,5)")),
      },
      { // k2 yıkım güllesi
        vars: { rot: "2", ans: "1", c: "0.8", v0: "0", L: { values: [4, 6.25, 9] }, m: { values: [500, 800, 1000] } },
        figure: (v, f) => ipSalinim(f, { px: 120, py: 22, Lp: 20 * v.L, aci: 37, H: 20 * v.L + 50, W: 310, Let: "L = " + f.n(v.L) + " m",
          cisim: (bx, by) => [f.circle(bx, by, 14, "obj"), f.text(bx + 22, by + 5, "m = " + f.n(v.m) + " kg", { a: "start", halo: true })] }).s,
        text: X((w) => w("Bir yıkım makinesinin vinç koluna {L} m uzunluğunda bir çelik halatla {m} kg kütleli bir yıkım güllesi asılıdır. Operatör gülleyi, halat düşeyle 37° açı yapacak biçimde yana çekip ilk hızsız bırakıyor. Halatın kütlesi, sürtünme ve hava direnci önemsizdir. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², cos 37° = 0,8)",
          "A wrecking ball of mass {m} kg hangs from the jib of a demolition crane on a steel cable {L} m long. The operator pulls the ball aside until the cable makes 37° with the vertical and releases it from rest. The cable's mass, friction and air resistance are negligible. Answer the questions below. (g = 10 m/s², cos 37° = 0.8)",
          "Am Ausleger eines Abrisskrans hängt an einem {L} m langen Stahlseil eine Abrissbirne der Masse {m} kg. Der Kranführer zieht sie zur Seite, bis das Seil 37° mit der Senkrechten bildet, und lässt sie ohne Anfangsgeschwindigkeit los. Seilmasse, Reibung und Luftwiderstand sind vernachlässigbar. Beantworte die folgenden Fragen. (g = 10 m/s², cos 37° = 0,8)")),
      },
      { // k3 laboratuvar sarkacı
        vars: { rot: "1", ans: "2", c: "0.6", v0: "0", L: { values: [0.5, 1.125, 2] }, m: { values: [0.2, 0.5, 1] } },
        parts: [{ decimals: 3 }, { decimals: 2 }, {}, {}],
        figure: (v, f) => ipSalinim(f, { px: 120, py: 22, Lp: Math.max(84, 70 * v.L), aci: 53, H: Math.max(84, 70 * v.L) * 0.6 + 70, W: 340, R: 28, Let: "L = " + f.n(v.L) + " m",
          cisim: (bx, by) => [f.circle(bx, by, 7, "obj"), f.text(bx, by + 24, "m = " + f.n(v.m) + " kg", { halo: true })] }).s,
        text: X((w) => w("Bir fizik laboratuvarında {m} kg kütleli küçük bir metal bilye, kütlesi önemsiz ve {L} m uzunluğundaki bir ipin ucuna bağlanıp sehpaya asılıyor. Öğrenci bilyeyi ip gergin kalacak ve düşeyle 53° açı yapacak biçimde yana çekip ilk hızsız bırakıyor. Hava direnci önemsizdir. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², cos 53° = 0,6)",
          "In a physics lab a small metal ball of mass {m} kg is tied to the end of a massless string {L} m long and hung from a stand. A student pulls the ball aside with the string taut at 53° to the vertical and releases it from rest. Air resistance is negligible. Answer the questions below. (g = 10 m/s², cos 53° = 0.6)",
          "Im Physiklabor wird eine kleine Metallkugel der Masse {m} kg an das Ende eines masselosen, {L} m langen Fadens gebunden und an einem Stativ aufgehängt. Ein Schüler lenkt die Kugel bei straffem Faden um 53° gegen die Senkrechte aus und lässt sie ohne Anfangsgeschwindigkeit los. Der Luftwiderstand ist vernachlässigbar. Beantworte die folgenden Fragen. (g = 10 m/s², cos 53° = 0,6)")),
      },
      { // k4 sirkte trapez akrobatı
        vars: { rot: "0", ans: "3", c: "0.5", v0: "0", L: { values: [4.9, 6.4] }, m: { values: [50, 55, 60, 65] } },
        figure: (v, f) => ipSalinim(f, { px: 90, py: 22, Lp: 20 * v.L, aci: 60, H: 20 * v.L * 0.5 + 100, Let: "L = " + f.n(v.L) + " m",
          cisim: (bx, by) => [f.circle(bx, by + 16, 4, "obj"), f.line(bx - 3, by, bx - 9, by + 24), f.line(bx + 3, by, bx + 9, by + 24), f.line(bx - 9, by + 24, bx + 9, by + 24),
            f.line(bx, by + 24, bx, by + 44), f.line(bx, by + 44, bx - 6, by + 60), f.line(bx, by + 44, bx + 6, by + 60), f.text(bx + 18, by + 34, "m = " + f.n(v.m) + " kg", { a: "start", halo: true })] }).s,
        text: X((w) => w("Bir sirk gösterisinde {m} kg kütleli bir akrobat, tavana bağlı {L} m uzunluğundaki bir ipin ucunu tutuyor. Platformdan, ip gergin ve düşeyle 60° açı yaparken ilk hızsız bırakıyor ve ipe asılı olarak salınıyor. İpin kütlesi, sürtünme ve hava direnci önemsizdir; akrobatı ipin ucundaki noktasal bir cisim kabul ediniz. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², cos 60° = 0,5)",
          "In a circus act an acrobat of mass {m} kg holds the end of a rope {L} m long tied to the ceiling. She leaves the platform from rest with the rope taut at 60° to the vertical and swings hanging from it. The rope's mass, friction and air resistance are negligible; treat the acrobat as a point mass at the end of the rope. Answer the questions below. (g = 10 m/s², cos 60° = 0.5)",
          "In einer Zirkusvorstellung hält eine Akrobatin der Masse {m} kg das Ende eines {L} m langen, an der Decke befestigten Seils. Sie verlässt die Plattform ohne Anfangsgeschwindigkeit bei straffem Seil unter 60° zur Senkrechten und schwingt daran. Seilmasse, Reibung und Luftwiderstand sind vernachlässigbar; die Akrobatin gilt als Massenpunkt am Seilende. Beantworte die folgenden Fragen. (g = 10 m/s², cos 60° = 0,5)")),
      },
      { // k5 göl kıyısında ip salıncağı: ilk hızla başlar (durum değişir)
        vars: { rot: "2", ans: "1", c: "0.8", L: { values: [5, 7.5, 10] }, v0: { values: [2, 3, 4] }, m: { values: [45, 55, 65] } },
        figure: (v, f) => { const Lp = 18 * v.L, o = ipSalinim(f, { px: 170, py: 22, Lp, aci: -37, H: Lp + 80, W: 340, tavanW: 50, Let: "L = " + f.n(v.L) + " m",
          cisim: (bx, by, ux, uy) => [f.circle(bx, by, 9, "obj"), f.arrow(bx + 11 * uy, by - 11 * ux, bx + 52 * uy, by - 52 * ux, "ln", 8),
            f.text(bx + 52 * uy + 4, by - 52 * ux + 20, "v₀ = " + f.n(v.v0) + " m/s", { a: "end", halo: true }), f.text(bx - 14, by - 6, "m = " + f.n(v.m) + " kg", { a: "end", halo: true })] });
          return o.s.add(f.su(14, 326, 22 + Lp + 50)); },
        text: X((w) => w("Göl kıyısındaki bir ağacın dalına {L} m uzunluğunda bir ip bağlanmıştır. {m} kg kütleli bir genç ipin ucunu tutup koşuyor ve ip düşeyle 37° açı yaparken ayakları yerden kesiliyor; o anda hızı {v0} m/s'dir ve ipe dik doğrultuda, en alt noktaya doğrudur. İpin kütlesi, sürtünme ve hava direnci önemsizdir; genci ipin ucundaki noktasal bir cisim kabul ediniz. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², cos 37° = 0,8)",
          "A rope {L} m long is tied to a branch of a tree on a lake shore. A young person of mass {m} kg holds its end and runs; their feet leave the ground when the rope makes 37° with the vertical, at which moment their speed is {v0} m/s, perpendicular to the rope and towards the lowest point. The rope's mass, friction and air resistance are negligible; treat the person as a point mass at the end of the rope. Answer the questions below. (g = 10 m/s², cos 37° = 0.8)",
          "An einem Ast eines Baumes am Seeufer ist ein {L} m langes Seil befestigt. Eine junge Person der Masse {m} kg hält das Seilende und läuft los; ihre Füße heben ab, als das Seil 37° mit der Senkrechten bildet, und in diesem Moment beträgt ihre Geschwindigkeit {v0} m/s, senkrecht zum Seil zum tiefsten Punkt hin. Seilmasse, Reibung und Luftwiderstand sind vernachlässigbar; die Person gilt als Massenpunkt am Seilende. Beantworte die folgenden Fragen. (g = 10 m/s², cos 37° = 0,8)")),
      },
    ],
  });
})();
